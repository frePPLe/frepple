#
# Copyright (C) 2024 by frePPLe bv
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
"""Native reports redirect plain HTML visits to the in-shell SPA URL."""

import re
from pathlib import Path

from django.db import DEFAULT_DB_ALIAS
from django.test import TestCase

from freppledb.common.models import User
from freppledb.common.report import SPA_PIVOT_RENDERERS, SPA_GRID_RENDERERS
from freppledb.input.views.utils import (
    UpstreamItemPath,
    UpstreamBufferPath,
    UpstreamResourcePath,
)
from freppledb.input.views.manufacturing import CalendarDetail
from freppledb.output.views.pegging import ReportByDemand
from freppledb.output.views import buffer as buffer_views
from freppledb.output.views import resource as resource_views


def ensure_admin():
    if not User.objects.using(DEFAULT_DB_ALIAS).filter(username="admin").exists():
        User.objects.create_superuser("admin", "your@company.com", "admin")


class SpaRendererRegistrySyncTest(TestCase):
    """The backend renderer allowlist must match the JS registry."""

    def test_renderer_ids_match_js_registry(self):
        registry = (
            Path(__file__).resolve().parents[3]
            / "freppledb/common/frontend/spa/src/charts/pivot/registry.js"
        )
        text = registry.read_text()
        block = text.split("const RENDERERS = {", 1)[1].split("\n}", 1)[0]
        keys = set(re.findall(r"^\s*([a-z_]+):", block, re.MULTILINE))
        self.assertEqual(keys, set(SPA_PIVOT_RENDERERS))

    def test_grid_renderer_ids_match_js_registry(self):
        registry = (
            Path(__file__).resolve().parents[3]
            / "freppledb/common/frontend/spa/src/charts/grid/registry.js"
        )
        text = registry.read_text()
        block = text.split("const RENDERERS = {", 1)[1].split("\n}", 1)[0]
        keys = set(re.findall(r"^\s*([a-z_]+):", block, re.MULTILINE))
        self.assertEqual(keys, set(SPA_GRID_RENDERERS))


class SpaNativePredicateTest(TestCase):
    """is_spa_native() classifies each report family correctly."""

    def test_grid_is_native(self):
        from freppledb.input.views.sales import ItemList

        self.assertTrue(ItemList.is_spa_native())

    def test_custom_template_grid_is_not_native(self):
        from freppledb.reportmanager.views import ReportManager

        self.assertFalse(ReportManager.is_spa_native())

    def test_reportlist_is_native(self):
        from freppledb.reportmanager.views import ReportList

        self.assertTrue(ReportList.is_spa_native())

    def test_formatter_grids_are_native(self):
        from freppledb.input.views.sales import DemandList, DeliveryOrderList
        from freppledb.common.views import UserList, CommentList, FollowerList

        for cls in (DemandList, DeliveryOrderList, UserList, CommentList, FollowerList):
            self.assertTrue(cls.is_spa_native(), cls.__name__)

    def test_problem_and_constraint_are_native(self):
        from freppledb.output.views.problem import Report as ProblemReport
        from freppledb.output.views import constraint as constraint_views

        self.assertTrue(ProblemReport.is_spa_native())
        self.assertTrue(constraint_views.BaseReport.is_spa_native())
        self.assertTrue(constraint_views.ReportByDemand.is_spa_native())
        self.assertTrue(constraint_views.ReportByBuffer.is_spa_native())
        self.assertTrue(constraint_views.ReportByOperation.is_spa_native())
        self.assertTrue(constraint_views.ReportByResource.is_spa_native())

    def test_pivot_with_renderer_is_native(self):
        self.assertEqual(buffer_views.OverviewReport.renderer, "buffer")
        self.assertTrue(buffer_views.OverviewReport.is_spa_native())
        self.assertTrue(resource_views.OverviewReport.is_spa_native())

    def test_operationplan_modes(self):
        from freppledb.input.views.purchasing import PurchaseOrderList

        self.assertTrue(PurchaseOrderList.is_spa_native("table"))
        self.assertTrue(PurchaseOrderList.is_spa_native("kanban"))
        # Calendar modes stay server-rendered (AngularJS template) on plain
        # paths; the SPA shell consumes ?format=meta instead.
        self.assertFalse(PurchaseOrderList.is_spa_native("calendarmonth"))
        self.assertFalse(PurchaseOrderList.is_spa_native("calendarweek"))
        self.assertFalse(PurchaseOrderList.is_spa_native("calendarday"))
        # Gantt mode was removed: explicit ?mode=gantt requests are rejected
        # with Http404("Invalid mode") before reaching this classification.

    def test_path_is_native(self):
        self.assertTrue(UpstreamItemPath.is_spa_native())
        self.assertTrue(UpstreamBufferPath.is_spa_native())
        self.assertTrue(UpstreamResourcePath.is_spa_native())

    def test_pegging_is_native(self):
        self.assertTrue(ReportByDemand.is_spa_native())

    def test_calendardetail_is_native(self):
        self.assertTrue(CalendarDetail.is_spa_native())


class SpaRedirectTest(TestCase):
    """Plain HTML visits to native reports redirect to the /spa/ mirror."""

    fixtures = ["manufacturing_demo"]

    def setUp(self):
        ensure_admin()
        self.assertTrue(self.client.login(username="admin", password="admin"))

    def test_grid_redirect(self):
        resp = self.client.get("/data/input/item/")
        self.assertEqual(resp.status_code, 302)
        self.assertTrue(resp["Location"].endswith("/spa/data/input/item/"))

    def test_grid_redirect_preserves_query(self):
        resp = self.client.get("/data/input/item/?noautofilter&item__name__ico=X")
        self.assertEqual(resp.status_code, 302)
        self.assertIn("/spa/data/input/item/?", resp["Location"])
        self.assertIn("noautofilter", resp["Location"])

    def test_pivot_redirect(self):
        resp = self.client.get("/buffer/")
        self.assertEqual(resp.status_code, 302)
        self.assertTrue(resp["Location"].endswith("/spa/buffer/"))

    def test_operationplan_calendar_not_redirected(self):
        # Calendar modes render server-side with the AngularJS template.
        resp = self.client.get("/data/input/purchaseorder/?mode=calendarmonth")
        self.assertEqual(resp.status_code, 200)
        content = resp.content.decode()
        self.assertIn("operationplandetailapp", content)
        self.assertIn('id="calendarmode"', content)
        self.assertNotIn("ganttmode", content)
        self.assertNotIn("mode=gantt", content)
        # Week and day modes elect the same AngularJS template.
        for mode in ("calendarweek", "calendarday"):
            week_resp = self.client.get(f"/data/input/purchaseorder/?mode={mode}")
            self.assertEqual(week_resp.status_code, 200)
            self.assertIn("operationplandetailapp", week_resp.content.decode())

    def test_operationplan_table_redirect(self):
        # Table mode still renders natively in the SPA.
        resp = self.client.get("/data/input/purchaseorder/?mode=table")
        self.assertEqual(resp.status_code, 302)
        self.assertIn("/spa/data/input/purchaseorder/", resp["Location"])
        self.assertIn("mode=table", resp["Location"])

    def test_operationplan_gantt_invalid(self):
        # Gantt mode was removed from operationplan reports. The project-wide
        # handler404 redirects all 404s to the main page with an error message.
        resp = self.client.get("/data/input/purchaseorder/?mode=gantt")
        self.assertEqual(resp.status_code, 302)
        self.assertTrue(resp["Location"].endswith("/"))
        self.assertNotIn("/spa/", resp["Location"])

    def test_operationplan_gantt_meta_invalid(self):
        resp = self.client.get("/data/input/purchaseorder/?mode=gantt&format=meta")
        self.assertEqual(resp.status_code, 302)
        self.assertTrue(resp["Location"].endswith("/"))
        self.assertNotIn("/spa/", resp["Location"])

    def test_operationplan_stale_gantt_preference_purged(self):
        from freppledb.input.views.purchasing import PurchaseOrderList

        # Store a stale Gantt mode preference, then load the report without an
        # explicit mode: the stale value must be removed, not rendered.
        from django.contrib.auth import get_user_model

        admin = get_user_model().objects.get(username="admin")
        prefs_key = "%s.%s" % (
            PurchaseOrderList.__module__,
            PurchaseOrderList.__name__,
        )
        admin.setPreference(
            prefs_key, {"mode": "gantt"}, database="default"
        )
        try:
            resp = self.client.get("/data/input/purchaseorder/")
            self.assertEqual(resp.status_code, 302)
            self.assertIn("/spa/data/input/purchaseorder/", resp["Location"])
            self.assertNotIn("mode=gantt", resp["Location"])
            purged = admin.getPreference(prefs_key, database="default") or {}
            self.assertNotEqual(purged.get("mode"), "gantt")
        finally:
            admin.setPreference(prefs_key, None, database="default")

    def test_format_meta_not_redirected(self):
        resp = self.client.get("/data/input/item/?format=meta")
        self.assertEqual(resp.status_code, 200)
        self.assertIn("application/json", resp["Content-Type"])

    def test_format_json_not_redirected(self):
        resp = self.client.get("/data/input/item/?format=json")
        self.assertEqual(resp.status_code, 200)

    def test_popup_not_redirected(self):
        resp = self.client.get("/data/input/item/?_popup=1")
        self.assertEqual(resp.status_code, 200)

    def test_custom_template_not_redirected(self):
        # The user preferences page is still server-rendered.
        resp = self.client.get("/preferences/")
        self.assertEqual(resp.status_code, 200)

    def test_admin_add_form_stays_server_rendered(self):
        # Django admin forms are never rendered in Vue; the add page must stay
        # a server-rendered HTML form (the SPA falls back to it).
        resp = self.client.get("/data/input/item/add/")
        self.assertEqual(resp.status_code, 200)
        self.assertIn("text/html", resp["Content-Type"])
        body = resp.content.decode()
        self.assertIn("<form", body)
        self.assertIn("csrfmiddlewaretoken", body)

    def test_password_reset_stays_server_rendered(self):
        resp = self.client.get("/reset_password/")
        self.assertEqual(resp.status_code, 200)
        self.assertIn("text/html", resp["Content-Type"])
        self.assertIn("<form", resp.content.decode())

    def test_reportmanager_redirect(self):
        # The SQL report editor is now served by the SPA.
        resp = self.client.get("/reportmanager/")
        self.assertEqual(resp.status_code, 302)
        self.assertIn("/spa/reportmanager/", resp["Location"])

    def test_formatter_grid_redirect(self):
        # The input demand report is now a native grid.
        resp = self.client.get("/data/input/demand/")
        self.assertEqual(resp.status_code, 302)
        self.assertIn("/spa/data/input/demand/", resp["Location"])

    def test_pegging_redirect(self):
        from urllib.parse import quote
        from freppledb.input.models import Demand

        name = (
            Demand.objects.using(DEFAULT_DB_ALIAS)
            .values_list("name", flat=True)
            .first()
        )
        if not name:
            self.skipTest("no demand in the fixture")
        resp = self.client.get(f"/demandpegging/{quote(name)}/")
        self.assertEqual(resp.status_code, 302)
        self.assertIn(f"/spa/demandpegging/{quote(name)}/", resp["Location"])

    def test_calendardetail_redirect(self):
        from urllib.parse import quote
        from freppledb.input.models import Calendar

        name = (
            Calendar.objects.using(DEFAULT_DB_ALIAS)
            .values_list("name", flat=True)
            .first()
        )
        if not name:
            self.skipTest("no calendar in the fixture")
        resp = self.client.get(f"/data/input/calendardetail/{quote(name)}/")
        self.assertEqual(resp.status_code, 302)
        self.assertIn("/spa/data/input/calendardetail/", resp["Location"])

    def test_path_redirect(self):
        from urllib.parse import quote
        from freppledb.input.models import Item

        name = Item.objects.using(DEFAULT_DB_ALIAS).values_list("name", flat=True).first()
        if not name:
            self.skipTest("no item in the fixture")
        resp = self.client.get(f"/supplypath/item/{quote(name)}/")
        self.assertEqual(resp.status_code, 302)
        self.assertIn(f"/spa/supplypath/item/{quote(name)}/", resp["Location"])
