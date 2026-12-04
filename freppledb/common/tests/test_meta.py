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


class CalendarDetailEventsTest(TestCase):
    """?format=events exposes the calendar timeline for the SPA charts."""

    fixtures = ["manufacturing_demo"]

    def setUp(self):
        ensure_admin()
        self.assertTrue(self.client.login(username="admin", password="admin"))

    def test_events_endpoint_shape(self):
        from urllib.parse import quote
        from freppledb.input.models import Calendar

        cal = Calendar.objects.using(DEFAULT_DB_ALIAS).first()
        if not cal:
            self.skipTest("no calendar in the fixture")
        resp = self.client.get(
            f"/data/input/calendardetail/{quote(cal.name)}/?format=events"
        )
        self.assertEqual(resp.status_code, 200)
        self.assertIn("application/json", resp["Content-Type"])
        data = resp.json()
        self.assertIn("events", data)
        self.assertIn("minpriority", data)
        self.assertIsInstance(data["events"], list)
        for ev in data["events"]:
            self.assertEqual(len(ev), 6)


class GridReportMetaTest(TestCase):
    """?format=meta returns the JSON metadata the SPA grid wrapper needs."""

    def setUp(self):
        ensure_admin()
        self.assertTrue(self.client.login(username="admin", password="admin"))

    def _meta(self, url):
        response = self.client.get(url + "?format=meta")
        self.assertEqual(response.status_code, 200, url)
        self.assertIn("application/json", response["Content-Type"])
        return json.loads(response.content.decode())

    def test_parameter_meta(self):
        data = self._meta("/data/common/parameter/")
        for key in (
            "reportkey",
            "report_type",
            "title",
            "model",
            "colmodel",
            "report",
            "permissions",
            "actions",
            "extra",
        ):
            self.assertIn(key, data, "missing meta key %r" % key)
        self.assertEqual(data["report_type"], "grid")
        self.assertIsInstance(data["actions"], list)
        self.assertEqual(data["model"]["app_label"], "common")
        self.assertIn("hasTimeBuckets", data["report"])
        self.assertIn("hasaddperm", data["permissions"])
        # The preferences of the user are a document of their own: they are
        # fetched from the settings endpoint, not from the metadata.
        self.assertNotIn("preferences", data)
        self.assertNotIn("favorites", data)

    def test_item_meta(self):
        data = self._meta("/data/input/item/")
        self.assertEqual(data["report_type"], "grid")
        self.assertEqual(data["model"]["app_label"], "input")
        self.assertEqual(data["model"]["model_name"], "item")
        # colmodel is a trusted JS literal (may be empty for a zero-column report)
        self.assertIsInstance(data["colmodel"], str)
        # pagesize is present and an int
        self.assertIsInstance(data["pagesize"], int)

    def test_meta_matches_html_columns(self):
        # The meta column-model must reference the same field names the grid
        # renders. A plain visit to a native grid now serves the SPA shell.
        meta = self._meta("/data/common/parameter/")
        self.assertIn('"name":"name"', meta["colmodel"])
        resp = self.client.get("/data/common/parameter/")
        self.assertEqual(resp.status_code, 200)
        self.assertIn("window.__SPA__", resp.content.decode())

    def test_reportmanager_is_native(self):
        # The SQL editor is served by the SPA shell, and its report uses the
        # base grid template, so it is classified as a native grid.
        from freppledb.reportmanager.views import ReportManager

        self.assertEqual(ReportManager.spa_report_type(), "grid")
        self.assertTrue(ReportManager.is_spa_native())
        # A plain browser navigation serves the shell document directly.
        resp = self.client.get("/reportmanager/")
        self.assertEqual(resp.status_code, 200)
        self.assertIn("window.__SPA__", resp.content.decode())

    def test_formatter_grid_meta(self):
        # A custom-template grid with a ported formatter renderer is native.
        data = self._meta("/data/input/demand/")
        self.assertEqual(data["report_type"], "grid")
        self.assertEqual(data["spa_renderer"], "demand")

    def test_pivot_meta(self):
        data = self._meta("/buffer/")
        self.assertEqual(data["report_type"], "pivot")
        self.assertEqual(data["renderer"], "buffer")
        self.assertIsInstance(data["timebuckets"], list)
        self.assertIsInstance(data["cross_idx"], str)
        self.assertIsInstance(data["cross_list"], str)
        self.assertIn("current_date", data)
        self.assertIn("hasTimeBuckets", data["report"])
        self.assertTrue(data["report"]["hasTimeBuckets"])
        # Cross literals are trusted JS arrays the SPA evaluates.
        self.assertTrue(data["cross_list"].lstrip().startswith("{"))

    def test_pivot_renderer_hints(self):
        self.assertEqual(self._meta("/resource/")["renderer"], "resource")
        self.assertEqual(self._meta("/operation/")["renderer"], "operation")
        self.assertEqual(self._meta("/purchase/")["renderer"], "purchase_order_summary")
        self.assertEqual(
            self._meta("/distribution/")["renderer"], "distribution_order_summary"
        )

    def test_forecast_pivots(self):
        # With forecast installed the demand report uses the forecast variant.
        demand = self._meta("/demand/")
        self.assertEqual(demand["report_type"], "pivot")
        self.assertEqual(demand["renderer"], "demand_forecast")
        forecast = self._meta("/forecast/")
        self.assertEqual(forecast["report_type"], "pivot")
        self.assertEqual(forecast["renderer"], "forecast")
        # The forecast pivot needs the currency formatter from extra_context.
        self.assertIn("currency", forecast["extra"])

    def test_operationplan_meta(self):
        data = self._meta("/data/input/manufacturingorder/")
        self.assertEqual(data["report_type"], "operationplan")
        self.assertIn("colmodel", data)
        self.assertIn("mode", data)
        self.assertIsInstance(data["extra"], dict)
        # The service context for the C++ engine is part of extra.
        self.assertIn("token", data["extra"])

    def test_operationplan_html_retired_angularjs(self):
        # A plain visit to the native operationplan report serves the
        # SPA, whose shell must not pull in AngularJS artifacts or bundles.
        html = self.client.get("/data/input/manufacturingorder/").content.decode()
        for token in (
            "angular.min.js",
            "angular-cookies",
            "angular-gettext",
            "operationplandetailapp",
            "data-ng-",
            "frepple-operationplandetail",
            "frepple-input.min",
            "frepple-common.min",
        ):
            self.assertNotIn(token, html)
        self.assertIn("spa/main.js", html)
        # The AngularJS card template and its route are gone; the Vue
        # kanban card template (runtime-customizable) is kept as is.
        self.assertEqual(self.client.get("/input/card.html/").status_code, 404)
        kanban = self.client.get("/input/kanbancard.html/")
        self.assertEqual(kanban.status_code, 200)
        self.assertIn("v-tooltip", kanban.content.decode())
