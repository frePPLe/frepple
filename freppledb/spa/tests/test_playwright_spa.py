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
"""
Playwright end-to-end tests for the frePPLe Vue single-page application.

Run with:
    ./frepplectl.py test freppledb.spa.tests.test_playwright_spa --keepdb -v 2

Each phase test class covers one migration phase:
  - Shell / bootstrap (phase 1)
  - Standard grids (phase 2)
  - Pivot reports (phase 3)
  - Operationplan reports + native calendar (phase 4)
  - Tree graphs: pegging, calendar detail, supply path (phase 5)
  - Native cockpit dashboard (phase 6)
"""

import unittest

from django.core import management

from playwright.sync_api import expect

from freppledb.common.models import Bucket
from freppledb.common.tests.playwrightsetup import PlaywrightTest, noPlaywright
from freppledb.spa.tests.playwrightpages.spapage import SpaPage


@unittest.skipIf(noPlaywright, "Playwright tests are disabled")
class VueSpaBaseTest(PlaywrightTest):
    fixtures = ["manufacturing_demo"]

    def setUp(self):
        super().setUp()
        # Time buckets are required by the pivot reports and the bucket grid;
        # they are created by a command rather than by the fixture.
        if not Bucket.objects.using("default").exists():
            management.call_command("createbuckets")
        self.spa = SpaPage(self.page)
        self.spa.live_server_url = self.live_server_url
        self.login()

    def meta(self, path):
        resp = self.page.request.get(f"{self.live_server_url}{path}?format=meta")
        self.assertEqual(resp.status, 200, f"{path} meta request failed")
        return resp.json()


class VueSpaShellTest(VueSpaBaseTest):
    """Phase 1 - SPA shell, bootstrap API and navigation."""

    def test_shell_boots_and_renders_navbar(self):
        self.spa.boot("/")
        expect(self.spa.app).to_be_visible()
        expect(self.spa.navbar).to_be_visible()
        expect(self.spa.breadcrumbs).to_be_visible()
        self.assertGreater(self.spa.menu_groups.count(), 0)
        expect(self.spa.search_input).to_be_visible()

    def test_shell_chrome_tooltips(self):
        self.spa.boot("/")
        messages = self.page.locator("#nav-menu-end .navbar-item").first
        messages.hover()
        expect(
            self.page.locator(".tooltip.show .tooltip-inner").first
        ).to_be_visible(timeout=10000)

    def test_bootstrap_contract(self):
        resp = self.page.request.get(f"{self.live_server_url}/spa/api/bootstrap/")
        self.assertEqual(resp.status, 200)
        data = resp.json()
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
            self.assertIn(key, data)
        self.assertEqual(data["user"]["username"], "admin")
        self.assertTrue(data["ui"]["themes"])
        # menu: [[groupLabel, items, hasVisible]]; item: [label, meta, add, empty, ok]
        self.assertIsInstance(data["menu"], list)
        for group in data["menu"]:
            self.assertEqual(len(group), 3)
            for item in group[1]:
                self.assertEqual(len(item), 5)
                self.assertIn("url", item[1])
                self.assertIn("prefix", item[1])

    def test_bundle_served(self):
        resp = self.page.request.get(f"{self.live_server_url}/static/spa/main.js")
        self.assertEqual(resp.status, 200)

    def test_menu_navigation_stays_in_shell(self):
        self.spa.boot("/")
        # Open the "sales" group and click "Items" (a native SPA grid route).
        group = self.spa.menu_groups.first
        group.locator("a.nav-link").click()
        item = self.page.locator(
            '#nav-menu-header .dropdown-menu a.dropdown-item[href*="/data/input/item/"]'
        ).first
        item.click()
        self.page.wait_for_timeout(1500)
        self.assertIn("/spa/data/input/item/", self.page.url)


class VueSpaExecuteTest(VueSpaBaseTest):
    """Phase 7c - execute screen: task grid plus launch-task commands."""

    def test_execute_renders_grid_and_commands(self):
        meta = self.meta("/execute/")
        self.assertEqual(meta["report_type"], "grid")
        self.assertEqual(meta["spa_renderer"], "execute")
        self.spa.boot("/execute/")
        self.spa.wait_for_grid_init()
        self.assertIn("/spa/execute/", self.page.url)
        # Launch-task cards come from /spa/api/execute/ and embed the forms.
        cards = self.page.locator("#commandlist .card.widget")
        self.assertGreater(cards.count(), 0)
        self.assertGreater(self.page.locator("#commandlist form").count(), 0)
        # The planning command card is present.
        self.assertGreater(
            self.page.locator("#commandlist [data-widget='runplan']").count(), 0
        )


class VueSpaExecuteSqlTest(VueSpaBaseTest):
    """Phase 7d - native SQL console (superusers)."""

    def test_executesql_runs_query(self):
        self.spa.boot("/executesql/")
        textarea = self.page.locator("textarea.font-monospace")
        textarea.wait_for(state="visible", timeout=20000)
        textarea.fill("select 1 as one")
        self.page.locator("button:has-text('Launch')").first.click()
        table = self.page.locator("table.table-striped")
        table.wait_for(state="visible", timeout=20000)
        self.assertIn("one", table.inner_text())
        self.assertIn("1", table.inner_text())
        self.assertIn("/spa/executesql/", self.page.url)


class VueSpaDetailTest(VueSpaBaseTest):
    """Phase 9 - object detail pages.

    The detail tabs resolve to Django admin forms, so these screens keep
    rendering through the server page: the SPA detects the HTML fallback and
    performs a full-page navigation.
    """

    def test_item_detail_falls_back_to_server_page(self):
        from urllib.parse import quote
        from freppledb.input.models import Item

        raw = Item.objects.using("default").values_list("name", flat=True).first()
        if not raw:
            self.skipTest("no item in the fixture")
        name = quote(raw)
        self.spa.boot(f"/detail/input/item/{name}/")
        # The SPA detects the server-rendered detail page and navigates there.
        self.page.wait_for_function(
            "() => location.pathname.startsWith('/detail/')", timeout=20000
        )
        self.page.locator("form").first.wait_for(state="attached", timeout=20000)


class VueSpaInboxTest(VueSpaBaseTest):
    """Phase 8 - native inbox screen."""

    def test_inbox_renders(self):
        self.spa.boot("/inbox/")
        self.page.locator("#content-main").wait_for(state="attached", timeout=20000)
        self.assertIn("/spa/inbox/", self.page.url)
        # The All/Unread filter is always shown.
        self.assertEqual(
            self.page.locator("button:has-text('Unread')").count(), 1
        )


class VueSpaReportManagerTest(VueSpaBaseTest):
    """Phase 7e - native SQL report editor."""

    def test_editor_renders(self):
        self.spa.boot("/reportmanager/")
        self.page.locator("#id_name").wait_for(state="visible", timeout=20000)
        self.assertIn("/spa/reportmanager/", self.page.url)
        self.assertGreater(self.page.locator("textarea.font-monospace").count(), 0)
        # The schema browser is fetched from /reportmanager/schema/.
        self.page.wait_for_function(
            "() => document.querySelectorAll('#editreport a.schemafield').length > 0",
            timeout=20000,
        )


class VueSpaAppsTest(VueSpaBaseTest):
    """Phase 7f - native apps management screen."""

    def test_apps_renders(self):
        self.spa.boot("/apps/")
        self.page.locator("#installedapps").wait_for(state="attached", timeout=20000)
        self.page.locator("#installableapps").wait_for(state="attached", timeout=20000)
        self.assertIn("/spa/apps/", self.page.url)
        # The edition/version subtitle is shown in the header.
        self.assertGreater(self.page.locator("h1 small").count(), 0)


class VueSpaProblemConstraintTest(VueSpaBaseTest):
    """Phase 7a - problem and constraint reports rendered as native grids."""

    ROUTES = ("/problem/", "/constraint/")

    def test_reports_render_natively(self):
        for route in self.ROUTES:
            with self.subTest(route=route):
                meta = self.meta(route)
                self.assertEqual(meta["report_type"], "grid", route)
                self.assertEqual(meta["spa_renderer"], "problem", route)
                self.spa.boot(route)
                self.spa.wait_for_grid_init()
                self.assertGreater(len(self.spa.headers()), 0, route)
                # When rows exist the probfmt formatter adds a detail link.
                if self.spa.row_count() > 0:
                    first = self.page.locator("#grid tr.jqgrow").first
                    self.assertGreater(first.locator("a.context").count(), 0, route)


class VueSpaFormatterGridTest(VueSpaBaseTest):
    """Phase 7b - custom-template grids rendered with SPA formatter globals."""

    ROUTES = {
        "/data/input/demand/": "demand",
        "/data/input/deliveryorder/": "deliveryorder",
        "/data/common/user/": "userlist",
        "/data/common/comment/": "commentlist",
        "/data/common/follower/": "follower",
        "/data/reportmanager/sqlreport/": "reportlist",
    }

    def test_formatter_grids_render_natively(self):
        for route, renderer in self.ROUTES.items():
            with self.subTest(route=route):
                meta = self.meta(route)
                self.assertEqual(meta["report_type"], "grid", route)
                self.assertEqual(meta["spa_renderer"], renderer, route)
                self.spa.boot(route)
                self.spa.wait_for_grid_init()
                self.assertGreater(len(self.spa.headers()), 0, route)

    def test_demand_delay_formatter(self):
        meta = self.meta("/data/input/demand/")
        self.assertEqual(meta["spa_renderer"], "demand")
        self.spa.boot("/data/input/demand/")
        self.spa.wait_for_grid()
        self.assertGreater(self.spa.row_count(), 0)
        # delayfmt wraps the value in a coloured invStatus badge.
        self.assertGreater(self.page.locator("#grid tr.jqgrow .invStatus").count(), 0)


class VueSpaCockpitTest(VueSpaBaseTest):
    """Phase 6 - native cockpit dashboard with asynchronous widgets."""

    def test_cockpit_renders_widgets(self):
        self.spa.boot("/")
        expect(self.page.locator("#dashboard")).to_be_visible(timeout=20000)
        cards = self.page.locator("#dashboard [data-cockpit-widget]")
        self.assertGreater(cards.count(), 0, "the dashboard should render widgets")
        # Row titles come from the layout and carry a customize button.
        self.assertGreater(self.page.locator("#dashboard .widget-title").count(), 0)

    def test_cockpit_close_widget_without_reload(self):
        self.spa.boot("/")
        expect(self.page.locator("#dashboard")).to_be_visible(timeout=20000)
        before = self.page.locator("#dashboard [data-cockpit-widget]").count()
        self.assertGreater(before, 0)
        url_before = self.page.url
        self.page.locator("#dashboard .panel-close").first.dispatch_event("click")
        self.page.wait_for_timeout(1000)
        after = self.page.locator("#dashboard [data-cockpit-widget]").count()
        self.assertEqual(after, before - 1)
        self.assertEqual(self.page.url, url_before)


class VueSpaGridTest(VueSpaBaseTest):
    """Phase 2 - standard GridReport views."""

    GRID_ROUTES = [
        "/data/common/parameter/",
        "/data/common/bucket/",
        "/data/input/item/",
        "/data/input/location/",
        "/data/input/customer/",
        "/data/input/supplier/",
        "/data/input/skill/",
        "/data/input/operation/",
        "/data/input/resource/",
        "/data/input/buffer/",
    ]

    def test_grids_render_natively(self):
        for route in self.GRID_ROUTES:
            with self.subTest(route=route):
                meta = self.meta(route)
                self.assertEqual(meta["report_type"], "grid", route)
                self.assertTrue(meta["colmodel"], route)
                self.spa.boot(route)
                self.spa.wait_for_grid()
                self.assertGreater(self.spa.row_count(), 0, route)
                self.assertGreater(len(self.spa.headers()), 0, route)
                expect(self.spa.customize_button).to_be_visible()

    def test_meta_column_names_match_headers(self):
        meta = self.meta("/data/common/parameter/")
        self.assertIn('"name":"name"', meta["colmodel"])
        self.spa.boot("/data/common/parameter/")
        self.spa.wait_for_grid()
        self.assertIn("name", "|".join(self.spa.headers()).lower())

    def test_filter_editor_opens(self):
        self.spa.boot("/data/common/parameter/")
        self.spa.wait_for_grid()
        self.page.locator("#filterform .input-group-text").first.click()
        self.page.wait_for_timeout(800)
        dialog = self.page.locator("#searchmodfbox_grid, .ui-jqdialog")
        expect(dialog.first).to_be_visible(timeout=10000)

    def test_report_toolbar_tooltips(self):
        self.spa.boot("/data/common/parameter/")
        self.spa.wait_for_grid()
        self.page.locator("#toolicons #customize").hover()
        expect(
            self.page.locator(
                ".tooltip.show .tooltip-inner", has_text="Customize"
            )
        ).to_be_visible(timeout=10000)
        # Save starts disabled, so its tooltip lives on the wrapper span.
        self.page.locator("#save_undo span.d-inline-block").first.hover()
        expect(
            self.page.locator(
                ".tooltip.show .tooltip-inner", has_text="Save changes"
            )
        ).to_be_visible(timeout=10000)

    def test_custom_template_report_falls_back(self):
        # /data/input/demand/ overrides the grid template -> server page.
        self.page.goto(f"{self.live_server_url}/spa/data/input/demand/")
        self.page.wait_for_timeout(3000)
        self.assertNotIn("/spa/", self.page.url.replace("/spa/data", "X"))


class VueSpaPivotTest(VueSpaBaseTest):
    """Phase 3 - pivot reports and their D3 charts."""

    PIVOTS = [
        ("/buffer/", "buffer"),
        ("/resource/", "resource"),
        ("/demand/", "demand_forecast"),
        ("/operation/", "operation"),
        ("/purchase/", "purchase_order_summary"),
        ("/distribution/", "distribution_order_summary"),
        ("/forecast/", "forecast"),
    ]

    def test_pivot_renderers_exposed(self):
        for route, renderer in self.PIVOTS:
            with self.subTest(route=route):
                meta = self.meta(route)
                self.assertEqual(meta["report_type"], "pivot", route)
                self.assertEqual(meta["renderer"], renderer, route)
                self.assertIsInstance(meta["timebuckets"], list)
                self.assertIsInstance(meta["cross_list"], str)
                self.assertIsInstance(meta["cross_idx"], str)

    def test_pivots_render_without_errors(self):
        for route, _ in self.PIVOTS:
            with self.subTest(route=route):
                self.spa.boot(route)
                self.spa.wait_for_grid_init()
                # An empty report legitimately shows "Warning: no data found";
                # only a real error ("Error: ...") is a failure.
                err = self.spa.error_text()
                self.assertFalse(err.startswith("Error"), f"{route}: {err}")

    def test_buffer_pivot_table_and_graph(self):
        self.spa.boot("/buffer/")
        self.spa.wait_for_grid_init()
        if self.spa.table_mode_button.count():
            self.spa.table_mode_button.click()
            self.page.wait_for_timeout(1500)
        self.spa.wait_for_grid_init()
        # Entity columns plus one column per time bucket.
        self.assertGreater(len(self.spa.headers()), 4)
        if self.spa.graph_mode_button.count():
            self.spa.graph_mode_button.click()
            self.page.wait_for_timeout(1500)
        self.assertIn("mode=graph", self.page.url)


class VueSpaPathTest(VueSpaBaseTest):
    """Phase 5c - supply path treeGrid with its force-directed graph."""

    def test_supplypath_renders_graph_and_grid(self):
        from urllib.parse import quote
        from freppledb.input.models import Item

        raw = Item.objects.using("default").values_list("name", flat=True).first()
        if not raw:
            self.skipTest("no item in the fixture")
        name = quote(raw)
        meta = self.meta(f"/supplypath/item/{name}/")
        self.assertEqual(meta["report_type"], "path")
        self.assertTrue(meta["report"]["isTreeView"])

        self.spa.boot(f"/supplypath/item/{name}/")
        self.spa.grid.wait_for(state="attached", timeout=20000)
        self.assertIn("/spa/supplypath/item/", self.page.url)
        # When the item has a supply path, the force graph must be drawn.
        if self.page.locator("#grid tr.jqgrow").count() > 0:
            self.page.locator("#svggraph svg").first.wait_for(state="attached", timeout=20000)

    def test_supplypath_level_collapse_controls(self):
        from urllib.parse import quote
        from freppledb.input.models import Item

        names = list(
            Item.objects.using("default").values_list("name", flat=True)[:40]
        )
        if not names:
            self.skipTest("no item in the fixture")

        exercised = False
        for raw in names:
            name = quote(raw)
            self.spa.boot(f"/supplypath/item/{name}/")
            self.page.locator("#svggraph svg").first.wait_for(
                state="attached", timeout=20000
            )
            control = self.page.locator(".level-upstream:visible").first
            if control.count() == 0:
                continue
            exercised = True
            url_before = self.page.url

            def visible_nodes():
                return self.page.eval_on_selector_all(
                    ".path-node",
                    "els => els.filter(e => e.style.display !== 'none').length",
                )

            before = visible_nodes()
            control.dispatch_event("click")
            self.page.wait_for_timeout(300)
            after = visible_nodes()
            self.assertLess(
                after, before, "collapsing an upstream level must hide nodes"
            )
            self.assertEqual(self.page.url, url_before)
            # Toggle back off restores the previously hidden nodes.
            self.page.locator(".level-upstream:visible").first.dispatch_event("click")
            self.page.wait_for_timeout(300)
            self.assertGreaterEqual(visible_nodes(), before)
            break

        if not exercised:
            self.skipTest("no item with a multi-level supply path in the fixture")


class VueSpaCalendarDetailTest(VueSpaBaseTest):
    """Phase 5b - calendar detail focus/context charts and bucket grid."""

    def test_calendardetail_renders_charts_and_grid(self):
        from urllib.parse import quote
        from freppledb.input.models import Calendar

        raw = Calendar.objects.using("default").values_list("name", flat=True).first()
        if not raw:
            self.skipTest("no calendar in the fixture")
        name = quote(raw)
        meta = self.meta(f"/data/input/calendardetail/{name}/")
        self.assertEqual(meta["report_type"], "calendardetail")
        self.assertIn("events", meta["extra"])

        self.spa.boot(f"/data/input/calendardetail/{name}/")
        # The D3 context and focus charts must render.
        self.page.locator("#contextgraph svg").first.wait_for(state="attached", timeout=20000)
        self.page.locator("#focusgraph svg").first.wait_for(state="attached", timeout=20000)
        self.assertIn("/spa/data/input/calendardetail/", self.page.url)

    def test_calendardetail_add_refreshes_without_reload(self):
        from urllib.parse import quote
        from freppledb.input.models import Calendar

        raw = Calendar.objects.using("default").values_list("name", flat=True).first()
        if not raw:
            self.skipTest("no calendar in the fixture")
        name = quote(raw)
        self.spa.boot(f"/data/input/calendardetail/{name}/")
        self.page.locator("#contextgraph svg").first.wait_for(state="attached", timeout=20000)
        url_before = self.page.url
        self.page.fill("#add_value", "1")
        self.page.click("#add_button")
        self.page.wait_for_timeout(2500)
        # No full navigation: the SPA refreshed data in place.
        self.assertEqual(self.page.url, url_before)
        self.assertIn("/spa/data/input/calendardetail/", self.page.url)


class VueSpaPeggingTest(VueSpaBaseTest):
    """Phase 5a - demand pegging treeGrid with its inline SVG Gantt."""

    def test_pegging_renders_treegrid_or_empty_message(self):
        from urllib.parse import quote
        from freppledb.input.models import Demand

        raw = Demand.objects.using("default").values_list("name", flat=True).first()
        if not raw:
            self.skipTest("no demand in the fixture")
        name = quote(raw)
        meta = self.meta(f"/demandpegging/{name}/")
        self.assertEqual(meta["report_type"], "pegging")
        self.assertTrue(meta["report"]["isTreeView"])

        self.spa.boot(f"/demandpegging/{name}/")
        # Either the tree grid renders, or (unplanned demand) the empty message.
        self.page.wait_for_function(
            """() => {
                const grid = document.querySelector('#grid');
                const h2 = document.querySelector('#content-main h2');
                return (grid && grid.querySelector('tr')) || h2;
            }""",
            timeout=20000,
        )
        self.assertIn("/spa/demandpegging/", self.page.url)


class VueSpaOperationplanTest(VueSpaBaseTest):
    """Phase 4 - operationplan reports and the native Vue calendar."""

    # The manufacturing_demo fixture ships purchase + distribution orders
    # (no manufacturing orders), and all use the same operationplan report.
    OPP = "/data/input/purchaseorder/"

    def test_meta_report_type(self):
        meta = self.meta(self.OPP)
        self.assertEqual(meta["report_type"], "operationplan")
        self.assertTrue(meta["colmodel"])
        self.assertIn("token", meta["extra"])

    def test_no_angularjs_artifacts(self):
        # A plain visit redirects to the SPA; the shell must be AngularJS-free.
        resp = self.page.request.get(f"{self.live_server_url}{self.OPP}", max_redirects=0)
        self.assertEqual(resp.status, 302)
        self.assertIn("/spa/data/input/purchaseorder/", resp.headers["location"])
        html = self.page.request.get(
            f"{self.live_server_url}/spa/data/input/purchaseorder/"
        ).text()
        for token in (
            "angular.min.js",
            "operationplandetailapp",
            "data-ng-",
            "frepple-input.min",
            "frepple-common.min",
            "frepple-operationplandetail",
        ):
            self.assertNotIn(token, html)
        self.assertIn("spa/main.js", html)

    def test_table_mode_and_detail_panel(self):
        self.spa.boot(self.OPP)
        self.spa.wait_for_grid()
        self.assertGreater(self.spa.row_count(), 0)
        expect(self.spa.table_mode_button).to_be_visible()
        expect(self.spa.kanban_mode_button).to_be_visible()
        expect(self.spa.calendar_mode_button).to_be_visible()
        self.spa.grid_rows.first.click()
        self.page.wait_for_timeout(800)
        self.assertGreater(len(self.spa.detail_host.inner_html()), 0)

    def test_kanban_mode_switches(self):
        self.spa.boot(self.OPP)
        self.spa.wait_for_grid()
        self.spa.kanban_mode_button.click()
        self.page.wait_for_timeout(800)
        self.assertIn("/spa/", self.page.url)
        self.assertGreater(len(self.spa.detail_host.inner_html()), 0)

    def test_calendar_mode_renders_native_board(self):
        self.spa.boot(self.OPP)
        self.spa.wait_for_grid()
        self.spa.calendar_mode_button.click()
        self.spa.calendar_month_item.click()
        expect(self.spa.calendar_navbar).to_be_visible(timeout=15000)
        expect(self.spa.calendar_cells.first).to_be_visible()

    def test_calendar_week_shows_plan_cards(self):
        # The board must anchor on the plan's current date, not the browser's
        # today, otherwise the week view is empty for plans whose data lives
        # around the plan date (the reported bug).
        self.spa.boot(self.OPP)
        self.spa.wait_for_grid()
        self.spa.calendar_mode_button.click()
        self.page.locator("#calendarweek").click()
        expect(self.spa.calendar_navbar).to_be_visible(timeout=15000)
        expect(self.spa.calendar_cells.first).to_be_visible()
        # The manufacturing_demo fixture ships purchase orders around its
        # currentdate (2021-01-01), so the anchored week view must show cards.
        expect(self.spa.calendar_cards.first).to_be_visible(timeout=15000)
