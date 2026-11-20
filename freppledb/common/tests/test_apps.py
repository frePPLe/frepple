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
import os

from django.db import DEFAULT_DB_ALIAS
from django.test import TestCase, override_settings

from freppledb.common.models import Parameter, User
from freppledb.common.views import AppsView


def ensure_admin():
    """The Playwright suite flushes the database; recreate admin if absent."""
    if not User.objects.using(DEFAULT_DB_ALIAS).filter(username="admin").exists():
        User.objects.create_superuser("admin", "your@company.com", "admin")


class AppsApiTest(TestCase):
    """The Vue apps screen uses /spa/api/apps/ and serves /apps/ in the SPA."""

    def setUp(self):
        ensure_admin()
        self.assertTrue(self.client.login(username="admin", password="admin"))

    def test_get_serves_shell(self):
        response = self.client.get("/apps/")
        self.assertEqual(response.status_code, 200)
        self.assertIn("window.__SPA__", response.content.decode())

    def test_apps_endpoint(self):
        response = self.client.get("/spa/api/apps/")
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content.decode())
        self.assertIn("title", data)
        self.assertIn("edition", data)
        self.assertIn("apps", data)
        self.assertIsInstance(data["apps"], list)
        self.assertTrue(data["superuser"])
        for app in data["apps"]:
            self.assertIn("name", app)
            self.assertIn("installed", app)
            self.assertIn("summary", app)


class AppsUpdateTest(TestCase):
    """Real install/uninstall bookkeeping (real migrate, real reload touch).

    Install spawns a real migrate subprocess and touches asgi_webserver.py
    (mtime only); uninstall runs a real in-process migrate to zero.
    executesql is used because it ships no migrations, so both are fast.
    """

    def _optional_apps(self):
        try:
            return (
                Parameter.objects.using(DEFAULT_DB_ALIAS)
                .get(pk="optional_apps")
                .value
                or ""
            )
        except Parameter.DoesNotExist:
            return ""

    def _run_with_test_env(self, func, *args, **kwargs):
        """runCommand redirects spawned children to the test databases only
        when FREPPLE_TEST is set: guarantee it around the real call."""
        sentinel = object()
        previous = os.environ.get("FREPPLE_TEST", sentinel)
        os.environ["FREPPLE_TEST"] = "YES"
        try:
            return func(*args, **kwargs)
        finally:
            if previous is sentinel:
                del os.environ["FREPPLE_TEST"]
            else:
                os.environ["FREPPLE_TEST"] = previous

    def test_install_updates_optional_apps(self):
        self.assertNotIn("freppledb.executesql", self._optional_apps())
        self._run_with_test_env(
            AppsView.updateApp, app="freppledb.executesql", action="install"
        )
        self.assertIn("freppledb.executesql", self._optional_apps())

    def test_install_already_installed_rejected(self):
        from django.conf import settings

        with override_settings(
            INSTALLED_APPS=list(settings.INSTALLED_APPS) + ["freppledb.executesql"]
        ):
            with self.assertRaises(Exception):
                AppsView.updateApp(app="freppledb.executesql", action="install")

    def test_uninstall_updates_optional_apps(self):
        from django.conf import settings

        Parameter.objects.using(DEFAULT_DB_ALIAS).update_or_create(
            pk="optional_apps", defaults={"value": "freppledb.executesql"}
        )
        with override_settings(
            INSTALLED_APPS=list(settings.INSTALLED_APPS) + ["freppledb.executesql"]
        ):
            AppsView.updateApp(app="freppledb.executesql", action="uninstall")
        self.assertNotIn("freppledb.executesql", self._optional_apps())

    def test_uninstall_not_installed_rejected(self):
        with self.assertRaises(Exception):
            AppsView.updateApp(app="freppledb.executesql", action="uninstall")

    def test_unknown_app_rejected(self):
        with self.assertRaises(Exception):
            AppsView.updateApp(app="freppledb.does_not_exist", action="install")

    def test_advertised_state_follows_installed_apps(self):
        from django.conf import settings
        from freppledb.common.spa_views import get_spa_apps

        without = [a for a in AppsView.build_app_list()]
        by_name = {a["name"]: a for a in without}
        self.assertIn("freppledb.executesql", by_name)
        self.assertFalse(by_name["freppledb.executesql"]["installed"])
        self.assertNotIn(
            "executesql", [a["label"] for a in get_spa_apps(request=None)]
        )
        with override_settings(
            INSTALLED_APPS=list(settings.INSTALLED_APPS) + ["freppledb.executesql"]
        ):
            by_name = {a["name"]: a for a in AppsView.build_app_list()}
            self.assertTrue(by_name["freppledb.executesql"]["installed"])
            self.assertIn("executesql", [a["label"] for a in get_spa_apps(request=None)])
