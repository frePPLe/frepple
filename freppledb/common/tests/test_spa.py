#
# Copyright (C) 2026 by frePPLe bv
#
# Permission is hereby granted, free of charge, to any person obtaining
# a copy of this software and associated documentation files (the
# "Software"), to deal in the Software without restriction, including
# without limitation the rights to use, copy, modify, merge, publish,
# distribute, sublicense, and/or sell copies of the Software, and to
# permit persons to whom the Software is furnished to do so, subject to
# the following conditions:
#
# The above copyright notice and this permission notice shall be
# included in all copies or substantial portions of the Software.
#
# THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
# EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
# MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
# NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
# LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
# OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
# WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
#

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]

from asgiref.sync import async_to_sync
from django.db import DEFAULT_DB_ALIAS
from django.db.models.signals import post_save
from django.test import TestCase

from freppledb.common.spamenus import (
    MENU_VERSION_HEADER,
    get_menu_models,
    get_menu_version,
    mark_menu_stale,
    populated_tables_key,
)
from django.core.cache import cache

from freppledb.common.models import User


def ensure_admin():
    """The Playwright (TransactionTestCase) suite flushes the database, which
    can remove the migration-created admin user in a --keepdb run."""
    if not User.objects.using(DEFAULT_DB_ALIAS).filter(username="admin").exists():
        User.objects.create_superuser("admin", "your@company.com", "admin")


def read_streaming_content(response):
    """Drain a streaming response whether or not middleware wrapped it in an
    async iterator for the ASGI server."""
    content = response.streaming_content
    if hasattr(content, "__aiter__"):

        async def _collect():
            chunks = []
            async for rec in content:
                chunks.append(
                    rec if isinstance(rec, (bytes, bytearray)) else str(rec).encode()
                )
            return b"".join(bytes(c) for c in chunks)

        return async_to_sync(_collect)()
    return b"".join(content)


class SpaBootstrapTest(TestCase):
    """Contract tests for the SPA bootstrap endpoint."""

    def setUp(self):
        ensure_admin()

    def test_login_required(self):
        response = self.client.get("/spa/api/bootstrap/")
        self.assertIn(response.status_code, (302, 401))

    def test_xhr_unauthorized_carries_login_url(self):
        # XHR callers must not get a silently-followed 302 to HTML:
        # the backend answers 401 with the owned login URL in a header.
        response = self.client.get(
            "/spa/api/bootstrap/", HTTP_X_REQUESTED_WITH="XMLHttpRequest"
        )
        self.assertEqual(response.status_code, 401)
        login_url = response.get("X-Login-URL", "")
        self.assertIn("/data/login/", login_url)

    def test_plain_unauthorized_redirects_to_login(self):
        response = self.client.get("/spa/api/bootstrap/")
        self.assertEqual(response.status_code, 302)
        self.assertIn("/data/login/", response["Location"])

    def test_bootstrap_payload(self):
        self.assertTrue(self.client.login(username="admin", password="admin"))
        response = self.client.get("/spa/api/bootstrap/")
        self.assertEqual(response.status_code, 200)
        self.assertIn("application/json", response["Content-Type"])
        self.assertIn(MENU_VERSION_HEADER, response)
        payload = json.loads(response.content.decode())
        for key in (
            "user",
            "scenario",
            "ui",
            "menu",
            "menu_version",
            "prefix",
            "database",
            "webservice",
            "horizon",
            "unread_messages",
        ):
            self.assertIn(key, payload, "missing bootstrap key %r" % key)

    def test_bootstrap_user_and_ui(self):
        self.client.login(username="admin", password="admin")
        payload = self.client.get("/spa/api/bootstrap/").json()
        self.assertEqual(payload["user"]["username"], "admin")
        self.assertIn("themes", payload["ui"])
        self.assertIn("language", payload["ui"])
        self.assertTrue(payload["ui"]["version"])
        self.assertIn("dateformat", payload["ui"])

    def test_menu_shape(self):
        self.client.login(username="admin", password="admin")
        payload = self.client.get("/spa/api/bootstrap/").json()
        self.assertIsInstance(payload["menu"], list)
        for group in payload["menu"]:
            # [group_label, items, has_visible_item]
            self.assertEqual(len(group), 3)
            self.assertIsInstance(group[1], list)
            self.assertIsInstance(group[2], bool)
            for item in group[1]:
                # [label, meta, can_add, emptytable, ok]
                self.assertEqual(len(item), 5)
                self.assertIsInstance(item[1], dict)
                self.assertIn("url", item[1])
                self.assertIn("prefix", item[1])

    def test_webservice_and_horizon(self):
        self.client.login(username="admin", password="admin")
        payload = self.client.get("/spa/api/bootstrap/").json()
        self.assertIn("proxied", payload["webservice"])
        self.assertIn("buckets", payload["horizon"])
        self.assertIn("user", payload["horizon"])

    def test_bootstrap_spa_apps(self):
        from django.conf import settings

        self.client.login(username="admin", password="admin")
        payload = self.client.get("/spa/api/bootstrap/").json()
        self.assertIn("spa_apps", payload)
        apps = payload["spa_apps"]
        self.assertIsInstance(apps, list)
        for app in apps:
            self.assertIn("label", app)
            self.assertIn("entry", app)
            self.assertTrue(app["entry"].endswith("/spa/router.js"))
            # The shell uses this to skip probing for per-app stylesheets
            # that do not exist.
            self.assertIn("has_style", app)
            self.assertIsInstance(app["has_style"], bool)
        labels = {app["label"] for app in apps}
        # Only installed Django apps are advertised: an uninstalled
        # optional app has no static files and its router.js would 404
        # as HTML (MIME-type import error in the shell).
        #
        # The expected set is discovered the same way as the server: every
        # installed freppledb.* app shipping a spa.py descriptor. Each
        # advertised entry must have a matching source router.
        from importlib import import_module

        expected = {}
        for django_app in settings.INSTALLED_APPS:
            if not django_app.startswith("freppledb."):
                continue
            try:
                mod = import_module("%s.spa" % django_app)
            except ImportError:
                continue
            if getattr(mod, "SPA_ENTRY", None):
                expected[mod.SPA_ENTRY.strip("/").split("/")[1]] = django_app
        for app in apps:
            self.assertIn(app["label"], expected)
            self.assertIn(expected[app["label"]], settings.INSTALLED_APPS)
            self.assertTrue(
                (ROOT / expected[app["label"]].replace(".", "/")
                 / "frontend/src/router.js").exists(),
                "missing source router for %s" % app["label"],
            )
        if "freppledb.executesql" not in settings.INSTALLED_APPS:
            self.assertNotIn("executesql", labels)


class SpaMenuSyncTest(TestCase):
    """The menu rides along with data responses (no polling, no extra calls)."""

    def setUp(self):
        ensure_admin()
        self.assertTrue(self.client.login(username="admin", password="admin"))

    def test_menu_version_echo_when_fresh(self):
        first = self.client.get("/spa/api/apps/").json()
        version = first["menu_version"]
        self.assertIn("menu", first)
        again = self.client.get(
            "/spa/api/apps/", HTTP_X_MENU_VERSION=str(version)
        ).json()
        self.assertEqual(again["menu_version"], version)
        self.assertNotIn("menu", again)

    def test_menu_attached_when_stale_or_unknown(self):
        stale = self.client.get("/spa/api/apps/", HTTP_X_MENU_VERSION="1").json()
        self.assertIn("menu", stale)
        self.assertIn("spa_apps", stale)
        self.assertIsInstance(stale["menu"], list)

    def test_completed_task_bumps_version(self):
        from datetime import datetime

        from freppledb.execute.models import Task

        before = self.client.get("/spa/api/apps/").json()["menu_version"]
        now = datetime.now()
        Task.objects.using(DEFAULT_DB_ALIAS).create(
            name="runplan", status="Done", submitted=now, finished=now
        )
        after = self.client.get("/spa/api/apps/").json()
        self.assertGreaterEqual(after["menu_version"], before)
        self.assertGreaterEqual(after["menu_version"], int(now.timestamp() * 1000))
        # A client holding the pre-task version is stale: menu re-attached.
        stale = self.client.get(
            "/spa/api/apps/", HTTP_X_MENU_VERSION=str(before)
        ).json()
        self.assertIn("menu", stale)

    def test_grid_stream_carries_menu_version(self):
        response = self.client.get("/data/common/bucket/?format=json")
        self.assertEqual(response.status_code, 200)
        data = json.loads(read_streaming_content(response).decode())
        self.assertIn("menu_version", data)
        self.assertIn("menu", data)
        fresh = self.client.get(
            "/data/common/bucket/?format=json",
            HTTP_X_MENU_VERSION=str(data["menu_version"]),
        )
        fresh_data = json.loads(read_streaming_content(fresh).decode())
        self.assertEqual(fresh_data["menu_version"], data["menu_version"])
        self.assertNotIn("menu", fresh_data)


class SpaShellTest(TestCase):
    """The SPA shell document boots the Vue bundle."""

    def test_shell_anonymous_reachable(self):
        # The shell view is staff-gated like the old cockpit view.
        response = self.client.get("/")
        self.assertEqual(response.status_code, 302)
        self.assertIn("/data/login/", response["Location"])

    def test_shell_contents(self):
        ensure_admin()
        self.assertTrue(self.client.login(username="admin", password="admin"))
        response = self.client.get("/")
        body = response.content.decode()
        self.assertIn("window.__SPA__", body)
        self.assertIn("spa/main.js", body)
        self.assertIn("spa-theme-bootstrap", body)

    def test_shell_deep_link(self):
        # A report url serves the shell document for a browser navigation.
        # The report view itself stays login protected.
        ensure_admin()
        self.assertTrue(self.client.login(username="admin", password="admin"))
        response = self.client.get("/data/input/item/")
        self.assertEqual(response.status_code, 200)
        self.assertIn("window.__SPA__", response.content.decode())

    def test_old_spa_urls_redirect(self):
        response = self.client.get("/spa/")
        self.assertEqual(response.status_code, 302)
        self.assertTrue(response["Location"].endswith("/"))
        response = self.client.get("/spa/data/input/item/")
        self.assertEqual(response.status_code, 302)
        self.assertTrue(response["Location"].endswith("/data/input/item/"))


class SpaMenuSignalsTest(TestCase):
    """Menu staleness signals bump the version and invalidate the cache."""

    def test_mark_menu_stale_bumps_version(self):
        before = get_menu_version(DEFAULT_DB_ALIAS)
        mark_menu_stale(DEFAULT_DB_ALIAS)
        after = get_menu_version(DEFAULT_DB_ALIAS)
        self.assertNotEqual(before, after)
        self.assertIsNone(cache.get(populated_tables_key(DEFAULT_DB_ALIAS)))

    def test_signals_connected(self):
        # The signals are wired by the app config at startup: do not connect
        # them here or a missing startup wiring would go unnoticed.
        models = get_menu_models()
        self.assertTrue(models)
        model = sorted(models, key=lambda m: m._meta.label)[0]
        before = get_menu_version(DEFAULT_DB_ALIAS)
        post_save.send(sender=model, instance=None, using=DEFAULT_DB_ALIAS)
        after = get_menu_version(DEFAULT_DB_ALIAS)
        self.assertNotEqual(before, after)
