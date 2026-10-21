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


class ExecuteApiTest(TestCase):
    """The Vue execute screen is fed by /spa/api/execute/ and the grid meta."""

    def setUp(self):
        ensure_admin()
        self.assertTrue(self.client.login(username="admin", password="admin"))

    def test_native_and_meta(self):
        from freppledb.execute.views import TaskReport

        self.assertTrue(TaskReport.is_spa_native())
        response = self.client.get("/execute/?format=meta")
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content.decode())
        self.assertEqual(data["report_type"], "grid")
        self.assertEqual(data["spa_renderer"], "execute")

    def test_commands_endpoint(self):
        response = self.client.get("/spa/api/execute/")
        self.assertEqual(response.status_code, 200)
        self.assertIn("application/json", response["Content-Type"])
        data = json.loads(response.content.decode())
        self.assertIn("column1", data)
        self.assertIn("column2", data)
        commands = data["column1"] + data["column2"]
        self.assertTrue(commands, "a superuser should see launch commands")
        for cmd in commands:
            self.assertIn("name", cmd)
            self.assertIn("title", cmd)
            self.assertIn("html", cmd)
            self.assertIn("collapsed", cmd)
        # The planning command is always present for a superuser.
        self.assertIn("runplan", [c["name"] for c in commands])

    def test_serves_shell(self):
        response = self.client.get("/execute/")
        self.assertEqual(response.status_code, 200)
        self.assertIn("window.__SPA__", response.content.decode())
