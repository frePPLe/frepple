#
# Copyright (C) 2020 by frePPLe bv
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

from asgiref.sync import async_to_sync
import json
from urllib.parse import quote
from unittest import skipUnless

from django.conf import settings
from django.db import DEFAULT_DB_ALIAS
from django.test import TestCase

from freppledb.common.models import User
from freppledb.common.tests import checkResponse, TransactionTestCaseWithReportDatabases
from .models import SQLReport, SQLColumn


@skipUnless("freppledb.reportmanager" in settings.INSTALLED_APPS, "App not activated")
class ReportManagerTest(TransactionTestCaseWithReportDatabases):
    fixtures = ["demo"]

    def setUp(self):
        # Login
        if not User.objects.filter(username="admin").count():
            User.objects.create_superuser("admin", "your@company.com", "admin")
        self.client.login(username="admin", password="admin")
        super()._remove_databases_failures()

    def test_create_and_edit(self):
        with self._allow_report_databases():
            # Create a report
            self.assertEqual(SQLReport.objects.all().count(), 0)
            response = self.client.get("/reportmanager/schema/")
            checkResponse(self, response)
            response = self.client.post(
                "/reportmanager/",
                {
                    "sql": "select name, cost, description from item",
                    "save": "true",
                    "name": "test report",
                    "public": "false",
                    "description": "my description",
                },
                HTTP_X_REQUESTED_WITH="XMLHttpRequest",
            )
            checkResponse(self, response)
            self.assertEqual(SQLReport.objects.all().count(), 1)
            self.assertEqual(SQLColumn.objects.all().count(), 3)
            report = SQLReport.objects.all()[0]
            self.assertEqual(report.name, "test report")
            self.assertEqual(report.sql, "select name, cost, description from item")
            self.assertEqual(report.description, "my description")
            self.assertEqual(report.public, False)

            # Retrieve report data
            response = self.client.get("/reportmanager/%s/" % report.id)
            checkResponse(self, response)
            response = self.client.get("/reportmanager/%s/?format=json" % report.id)
            checkResponse(self, response, contains=b'"records":7,')
            response = self.client.get("/reportmanager/%s/?format=csv" % report.id)
            checkResponse(self, response)
            response = self.client.get(
                "/reportmanager/%s/?format=spreadsheet" % report.id
            )
            checkResponse(self, response)

            # Retrieve filtered and sorted report data
            response = self.client.get("/reportmanager/%s/" % report.id)
            checkResponse(self, response)
            fltr = quote(
                json.dumps(
                    {
                        "groupOp": "AND",
                        "rules": [{"field": "name", "op": "cn", "data": "e"}],
                    }
                )
            )
            response = self.client.get(
                "/reportmanager/%s/?format=json&_search=true&filters=%s&searchField=&searchString=&searchOper="
                % (report.id, fltr)
            )
            checkResponse(self, response, contains=b'"records":1,')
            response = self.client.get(
                "/reportmanager/%s/?format=csv&name__cn=a" % (report.id)
            )

            @async_to_sync
            async def count(response):
                cnt = 0
                async for _ in response:
                    cnt += 1
                return cnt

            self.assertEqual(count(response), 5)

            # Edit report
            response = self.client.post(
                "/reportmanager/%s/" % report.id,
                {
                    "id": report.id,
                    "save": "true",
                    "sql": "select name, category, subcategory, cost, description from item",
                    "name": report.name,
                    "public": report.public,
                },
                HTTP_X_REQUESTED_WITH="XMLHttpRequest",
            )
            answer = json.loads(response.content.decode("utf-8"))
            self.assertEqual(answer["status"], "ok")
            response = self.client.post(
                "/reportmanager/%s/" % report.id,
                {
                    "id": report.id,
                    "save": "true",
                    "sql": "a very bad SQL statement",
                    "name": report.name,
                    "public": report.public,
                },
                HTTP_X_REQUESTED_WITH="XMLHttpRequest",
            )
            answer = json.loads(response.content.decode("utf-8"))
            self.assertNotEqual(answer["status"], "ok")

            # Delete a report
            response = self.client.post(
                "/reportmanager/",
                {"id": report.id, "delete": "true"},
                HTTP_X_REQUESTED_WITH="XMLHttpRequest",
            )
            checkResponse(self, response)
            self.assertEqual(SQLReport.objects.all().count(), 0)
            self.assertEqual(SQLColumn.objects.all().count(), 0)

    def tearDown(self):
        super()._add_databases_failures()
        super().tearDown()


def ensure_admin():
    if not User.objects.using(DEFAULT_DB_ALIAS).filter(username="admin").exists():
        User.objects.create_superuser("admin", "your@company.com", "admin")


class ReportManagerApiTest(TestCase):
    """The Vue SQL report editor uses /spa/api/reportmanager/."""

    # SQLReport.save() refreshes its columns through the "<db>_report"
    # connection. Allow queries on all databases like the other
    # reportmanager tests do through TransactionTestCaseWithReportDatabases.
    databases = "__all__"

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
