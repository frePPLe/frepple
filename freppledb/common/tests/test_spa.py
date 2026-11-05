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


class SpaBootstrapTest(TestCase):
    """Contract tests for the SPA bootstrap endpoint."""

    def setUp(self):
        ensure_admin()

    def test_login_required(self):
        response = self.client.get("/spa/api/bootstrap/")
        self.assertIn(response.status_code, (302, 401))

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


class SpaShellTest(TestCase):
    """The SPA shell document boots the Vue bundle."""

    def test_shell_anonymous_reachable(self):
        # The shell view itself is not login-gated; middleware handles auth.
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)

    def test_shell_contents(self):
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
