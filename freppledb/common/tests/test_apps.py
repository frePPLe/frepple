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
from django.test import TestCase

from freppledb.common.models import User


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
