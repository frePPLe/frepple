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
from freppledb.reportmanager.models import SQLReport


def ensure_admin():
    """The Playwright suite flushes the database; recreate admin if absent."""
    if not User.objects.using(DEFAULT_DB_ALIAS).filter(username="admin").exists():
        User.objects.create_superuser("admin", "your@company.com", "admin")


class ReportManagerApiTest(TestCase):
    """The Vue SQL report editor uses /spa/api/reportmanager/."""

    def setUp(self):
        ensure_admin()
        self.assertTrue(self.client.login(username="admin", password="admin"))

    def test_get_serves_shell(self):
        response = self.client.get("/reportmanager/")
        self.assertEqual(response.status_code, 200)
        self.assertIn("window.__SPA__", response.content.decode())

    def test_new_report_endpoint(self):
        response = self.client.get("/spa/api/reportmanager/")
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content.decode())
        self.assertIsNone(data["report"])
        self.assertTrue(data["can_edit"])

    def test_saved_report_endpoint(self):
        from freppledb.common.middleware import _db_ctxvar

        admin = User.objects.using(DEFAULT_DB_ALIAS).get(username="admin")
        # SQLReport.save() refreshes its columns, which needs the database
        # context var that the request middleware normally sets.
        token = _db_ctxvar.set(DEFAULT_DB_ALIAS)
        try:
            report = SQLReport.objects.using(DEFAULT_DB_ALIAS).create(
                name="My report",
                sql="select 1",
                description="demo",
                public=False,
                user=admin,
            )
        finally:
            _db_ctxvar.reset(token)
        response = self.client.get("/spa/api/reportmanager/?id=%s" % report.id)
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content.decode())
        self.assertEqual(data["report"]["name"], "My report")
        self.assertEqual(data["report"]["sql"], "select 1")
        self.assertEqual(data["report"]["user"]["username"], "admin")

    def test_missing_report_endpoint(self):
        response = self.client.get("/spa/api/reportmanager/?id=999999")
        self.assertEqual(response.status_code, 404)
