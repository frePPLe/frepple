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
    ./frepplectl.py test freppledb.common.tests.test_playwright_spa --keepdb -v 2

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
from freppledb.common.tests.playwrightpages.spapage import SpaPage


@unittest.skipIf(noPlaywright, "Playwright tests are disabled")
class VueSpaBaseTest(PlaywrightTest):
    fixtures = ["manufacturing_demo"]

    # Console errors a screen is expected to log in this fixture. Empty by
    # default: a console error fails the test unless it is listed here.
    ALLOWED_CONSOLE_ERRORS = ()

    def _record_console(self, msg):
        if msg.type != "error":
            return
        if any(allowed in msg.text for allowed in self.ALLOWED_CONSOLE_ERRORS):
            return
        super()._record_console(msg)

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
        expect(self.page.locator(".tooltip.show .tooltip-inner").first).to_be_visible(
            timeout=10000
        )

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
        self.assertIn("/data/input/item/", self.page.url)

    def test_menu_links_follow_the_route_table(self):
        self.spa.boot("/")
        # A report with a route stays in the shell...
        report = self.page.locator(
            '#nav-menu-header .dropdown-menu a.dropdown-item[href*="/data/input/item/"]'
        ).first
        self.assertIn("/data/input/item/", report.get_attribute("href"))
        # ... a screen without a route (the REST API browser) is opened on
        # the server, where Django renders it.
        api = self.page.locator(
            '#nav-menu-header .dropdown-menu a.dropdown-item[href$="/api/"]'
        ).first
        self.assertNotIn("/spa/", api.get_attribute("href"))
        self.assertTrue(api.get_attribute("href").endswith("/api/"))

    def test_menu_syncs_after_completed_task(self):
        """A completed data task bumps the menu version; the next navigation
        syncs the shell menu with the data, no extra request, no reload."""
        from datetime import datetime

        from django.db import DEFAULT_DB_ALIAS

        from freppledb.execute.models import Task

        self.spa.boot("/")
        before = self.page.evaluate("""() => {
                const el = document.getElementById('spa-app');
                const pinia = el && el.__vue_app__
                    && el.__vue_app__.config.globalProperties.$pinia;
                const spa = pinia && pinia.state.value.spa;
                return (spa && spa.menuVersion) || 0;
            }""")
        # A finished runplan is exactly what the engine leaves behind; it is
        # committed to the shared test database, so the live server sees it
        # through the version endpoint with no stubbing involved.
        now = datetime.now()
        Task.objects.using(DEFAULT_DB_ALIAS).create(
            name="runplan", status="Done", submitted=now, finished=now
        )
        # Navigate to a grid: its data fetch carries the menu along.
        self.spa.boot("/data/input/item/")
        self.page.wait_for_function(
            """(before) => {
                const el = document.getElementById('spa-app');
                const pinia = el && el.__vue_app__
                    && el.__vue_app__.config.globalProperties.$pinia;
                const spa = pinia && pinia.state.value.spa;
                return !!spa && spa.menuVersion > before;
            }""",
            arg=before,
            timeout=60000,
        )
        self.assertIn("/data/input/item/", self.page.url)


class VueSpaExecuteTest(VueSpaBaseTest):
    """Phase 7c - execute screen: task grid plus launch-task commands."""

    def test_empty_select_all_cascades_and_erase_state(self):
        self.spa.boot("/execute/")
        self.spa.wait_for_grid_init()
        empty = self.page.locator("#commandlist [data-widget='empty']")
        expect(empty).to_have_count(1)
        empty.locator(".card-header").click()
        erase = empty.locator("#erase")
        expect(erase).to_be_visible(timeout=20000)
        data_entities = empty.locator(".empty_entity[data-tables='data']")
        expect(data_entities.first).to_be_checked()
        expect(erase).to_be_enabled()
        # Unchecking one entity unchecks its select-all, erase stays on.
        data_entities.first.click()
        expect(empty.locator(".empty_all[name='alldata']")).not_to_be_checked()
        expect(erase).to_be_enabled()
        # Select-all re-checks every entity in its group.
        empty.locator(".empty_all[name='alldata']").click()
        expect(data_entities.first).to_be_checked()
        # Clearing every group disables the erase button.
        for name in ("alldata", "alladmin", "allhistory"):
            box = empty.locator(f".empty_all[name='{name}']")
            if box.count() and box.is_checked():
                box.click()
        expect(erase).to_be_disabled()
        # Re-checking one group re-enables it.
        empty.locator(".empty_all[name='alldata']").click()
        expect(erase).to_be_enabled()

    def test_loaddata_dropdown_selects_dataset_and_launches(self):
        from urllib.parse import parse_qs

        self.spa.boot("/execute/")
        self.spa.wait_for_grid_init()
        loaddata = self.page.locator("#commandlist [data-widget='loaddata']")
        expect(loaddata).to_have_count(1)
        # The card starts collapsed; expand it like a user would.
        loaddata.locator(".card-header").click()
        entity = self.page.locator("#entity")
        expect(entity).to_be_visible(timeout=20000)
        entity.click()
        option = self.page.locator(
            "#entityul .dropdown-item", has_text="manufacturing_demo"
        )
        expect(option.first).to_be_visible()
        option.first.click()
        # Vue delegation (ReportManagerView pattern) updates the button label
        # and the hidden input, replacing the legacy jQuery handler.
        expect(entity).to_contain_text("manufacturing_demo")
        self.assertEqual(
            self.page.locator("#loaddatafile").input_value(), "manufacturing_demo"
        )
        # Clicking launch submits the same form POST as the Django page, but
        # stays in the SPA: no navigation, the grid and cards refresh in
        # place. Fulfill locally: the parity under test is the request
        # contract, without running the real load (which would wipe the
        # test database).
        captured = {}

        def fulfill(route):
            request = route.request
            captured["url"] = request.url
            captured["method"] = request.method
            try:
                captured["data"] = request.post_data_buffer.decode("utf-8", "ignore")
            except Exception:
                captured["data"] = request.post_data or ""
            route.fulfill(status=200, content_type="text/plain", body="OK")

        self.page.route("**/execute/launch/loaddata/", fulfill)
        try:
            url_before = self.page.url
            with self.page.expect_request("**/execute/launch/loaddata/"):
                self.page.locator("#load").click()
        finally:
            self.page.unroute("**/execute/launch/loaddata/")
        self.assertEqual(
            self.page.url, url_before, "launch must not navigate away (SPA)"
        )
        self.assertTrue(
            captured.get("url", "").endswith("/execute/launch/loaddata/"),
            "launch must POST to the same URL as the Django page",
        )
        self.assertEqual(captured.get("method"), "POST")
        data = captured.get("data", "")
        self.assertIn('name="fixture"', data)
        self.assertIn("manufacturing_demo", data)
        self.assertIn("csrfmiddlewaretoken", data)

    def test_execute_renders_grid_and_commands(self):
        meta = self.meta("/execute/")
        self.assertEqual(meta["report_type"], "grid")
        self.assertEqual(meta["spa_renderer"], "execute")
        self.spa.boot("/execute/")
        self.spa.wait_for_grid_init()
        self.assertIn("/execute/", self.page.url)
        # Launch-task cards come from /spa/api/execute/ and embed the forms.
        # They load asynchronously after the grid, so wait for them.
        expect(self.page.locator("#commandlist .card.widget").first).to_be_visible(
            timeout=20000
        )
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
        self.assertIn("/executesql/", self.page.url)


class VueSpaDetailTest(VueSpaBaseTest):
    """Phase 9 - object detail pages.

    Admin tabs have no native SPA renderer: the shell boots at the /detail/
    URL and DetailView embeds the classic page in an iframe, so navigation
    never leaves the shell and never 404s.
    """

    def test_item_detail_is_embedded_in_shell(self):
        from urllib.parse import quote
        from freppledb.input.models import Item

        raw = Item.objects.using("default").values_list("name", flat=True).first()
        if not raw:
            self.skipTest("no item in the fixture")
        name = quote(raw)
        # The shell boots at the detail URL; admin content is embedded.
        self.spa.boot(f"/detail/input/item/{name}/")
        expect(self.page.locator("iframe.legacy-page-frame")).to_be_attached(
            timeout=20000
        )
        embedded = self.page.frame_locator("iframe.legacy-page-frame")
        embedded.locator("form").first.wait_for(state="attached", timeout=20000)
        self.assertEqual(self.page.locator("#spa-app").count(), 1)


class VueSpaNotFoundTest(VueSpaBaseTest):
    """A URL without a route does not exist in the SPA."""

    def test_unknown_url_shows_not_found(self):
        self.spa.boot("/this-url-does-not-exist/")
        expect(self.page.locator(".alert-warning")).to_contain_text("Page not found")
        # The shell keeps serving the page: the SPA does not hand the URL
        # over to the server.
        self.assertIn("/this-url-does-not-exist/", self.page.url)
        self.assertNotIn("_server=1", self.page.url)

    def test_admin_form_is_embedded_in_shell(self):
        # The add form of an item is a legacy admin screen: the shell boots
        # at the /data/ URL and LegacyPageView embeds the Django form in an
        # iframe with ?_server=1&_embedded=1, preserving Django behavior.
        self.spa.boot("/data/input/item/add/")
        frame = self.page.locator("iframe.legacy-page-frame")
        expect(frame).to_be_attached(timeout=20000)
        embedded = self.page.frame_locator("iframe.legacy-page-frame")
        embedded.locator("form").first.wait_for(state="attached", timeout=20000)
        self.assertEqual(self.page.locator("#spa-app").count(), 1)
        self.assertIn("/data/input/item/add/", self.page.url)
        self.assertNotIn("_server=1", self.page.url)


class VueSpaInboxTest(VueSpaBaseTest):
    """Phase 8 - native inbox screen."""

    def test_inbox_renders(self):
        self.spa.boot("/inbox/")
        self.page.locator("#content-main").wait_for(state="attached", timeout=20000)
        self.assertIn("/inbox/", self.page.url)
        # The All/Unread filter is always shown.
        self.assertEqual(self.page.locator("button:has-text('Unread')").count(), 1)


class VueSpaReportManagerTest(VueSpaBaseTest):
    """Phase 7e - native SQL report editor."""

    def test_editor_renders(self):
        self.spa.boot("/reportmanager/")
        self.page.locator("#id_name").wait_for(state="visible", timeout=20000)
        self.assertIn("/reportmanager/", self.page.url)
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
        self.assertIn("/apps/", self.page.url)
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

    def _wait_for_sortable(self):
        """Wait until the cockpit drag handlers are attached."""
        self.page.wait_for_function(
            """() => {
                const list = document.querySelector('#dashboard .widget-list');
                return !!list && Object.keys(list).some((key) =>
                    key.toLowerCase().includes('sortable'));
            }""",
            timeout=20000,
        )

    def _drag_widget(self, source_slot, target_slot):
        """Drag a widget slot onto the bottom half of another slot."""
        box = target_slot.bounding_box()
        self.assertIsNotNone(box, "the drag target should be visible")
        source_slot.locator(".widget-handle").hover()
        self.page.mouse.down()
        self.page.mouse.move(
            box["x"] + box["width"] / 2,
            box["y"] + box["height"] * 0.8,
            steps=10,
        )
        self.page.mouse.up()
        self.page.wait_for_timeout(300)

    def _widget_names(self):
        return self.page.locator("#dashboard [data-cockpit-widget]").evaluate_all(
            "els => els.map((el) => el.getAttribute('data-cockpit-widget'))"
        )

    def _first_row_with_widgets(self, minimum=1):
        rows = self.page.locator("#dashboard [data-cockpit-row]")
        for index in range(rows.count()):
            row = rows.nth(index)
            if row.locator(".widget-slot").count() >= minimum:
                return row
        return None

    def _expect_cockpit_save(self):
        return self.page.expect_response(
            lambda response: "/spa/api/cockpit/" in response.url
            and response.request.method == "POST",
            timeout=10000,
        )

    def test_cockpit_drag_reorders_without_duplicating(self):
        self.spa.boot("/")
        expect(self.page.locator("#dashboard")).to_be_visible(timeout=20000)
        self._wait_for_sortable()
        row = self._first_row_with_widgets(2)
        if row is None:
            self.skipTest("no cockpit row with two widgets")
        rowname = row.get_attribute("data-cockpit-row")
        slots = row.locator(".widget-slot")
        names_before = row.locator("[data-cockpit-widget]").evaluate_all(
            "els => els.map((el) => el.getAttribute('data-cockpit-widget'))"
        )
        total_before = self.page.locator("#dashboard [data-cockpit-widget]").count()
        with self._expect_cockpit_save():
            self._drag_widget(slots.nth(0), slots.nth(1))
        names_after = row.locator("[data-cockpit-widget]").evaluate_all(
            "els => els.map((el) => el.getAttribute('data-cockpit-widget'))"
        )
        self.assertEqual(
            self.page.locator("#dashboard [data-cockpit-widget]").count(),
            total_before,
            "the drag must not duplicate widgets",
        )
        self.assertEqual(sorted(names_after), sorted(names_before))
        self.assertNotEqual(
            names_after, names_before, "the drag should reorder widgets"
        )

        # The new order of the row survives a reload.
        self.page.reload()
        expect(self.page.locator("#dashboard")).to_be_visible(timeout=20000)
        reloaded_row = self.page.locator(
            f'#dashboard [data-cockpit-row="{rowname}"]'
        ).first
        reloaded = reloaded_row.locator("[data-cockpit-widget]").evaluate_all(
            "els => els.map((el) => el.getAttribute('data-cockpit-widget'))"
        )
        self.assertEqual(reloaded, names_after)

    def test_cockpit_drag_across_rows_does_not_duplicate(self):
        self.spa.boot("/")
        expect(self.page.locator("#dashboard")).to_be_visible(timeout=20000)
        self._wait_for_sortable()
        rows = self.page.locator("#dashboard [data-cockpit-row]")
        source_index = next(
            (
                index
                for index in range(rows.count())
                if rows.nth(index).locator(".widget-slot").count() > 0
            ),
            None,
        )
        if source_index is None:
            self.skipTest("the dashboard needs a row with a widget")
        target_index = next(
            (
                index
                for index in range(rows.count())
                if index != source_index
                and rows.nth(index).locator(".widget-slot").count() > 0
            ),
            None,
        )
        if target_index is None:
            self.skipTest("the dashboard needs two rows with widgets")
        source_row = rows.nth(source_index)
        target_row = rows.nth(target_index)
        names_before = self._widget_names()
        with self._expect_cockpit_save():
            self._drag_widget(
                source_row.locator(".widget-slot").first,
                target_row.locator(".widget-slot").first,
            )
        names_after = self._widget_names()
        self.assertEqual(
            len(names_after), len(names_before), "the drag must not duplicate widgets"
        )
        self.assertEqual(
            len(set(names_after)), len(names_after), "a widget may not appear twice"
        )
        self.assertEqual(sorted(names_after), sorted(names_before))

        self.page.reload()
        expect(self.page.locator("#dashboard")).to_be_visible(timeout=20000)
        self.assertEqual(self._widget_names(), names_after)

    def test_cockpit_add_widget_hydrates_definition(self):
        self.spa.boot("/")
        expect(self.page.locator("#dashboard")).to_be_visible(timeout=20000)
        self._wait_for_sortable()
        row = self.page.locator("#dashboard [data-cockpit-row]").first
        row.locator(".fa-wrench").click()
        dialog = self.page.locator(".modal.show")
        dialog.wait_for(state="visible")
        dialog.locator(".widget-dropdown > button").click()
        items = dialog.locator(".widget-dropdown .dropdown-item")
        if items.count() == 0:
            self.skipTest("no hidden widget to add")
        items.first.click()
        names_before = set(self._widget_names())
        with self.page.expect_response(
            lambda response: "/spa/api/cockpit/widget/" in response.url,
            timeout=10000,
        ) as response_info:
            dialog.get_by_role("button", name="Save").click()
        self.assertEqual(response_info.value.status, 200)
        added = set(self._widget_names()) - names_before
        self.assertEqual(len(added), 1, "exactly one widget should be added")
        card = self.page.locator('#dashboard [data-cockpit-widget="%s"]' % added.pop())
        expect(card).to_be_visible()
        # The definition from the endpoint replaced the stub, so the body is
        # populated instead of staying empty.
        expect(card.locator(".card-body")).not_to_have_text("", timeout=20000)

    def test_cockpit_customize_dialog_is_visible_for_every_row(self):
        self.page.set_viewport_size({"width": 1280, "height": 800})
        self.spa.boot("/")
        expect(self.page.locator("#dashboard")).to_be_visible(timeout=20000)
        self._wait_for_sortable()
        rows = self.page.locator("#dashboard [data-cockpit-row]")
        self.assertGreater(rows.count(), 0)
        for index in range(rows.count()):
            rows.nth(index).locator(".fa-wrench").click()
            dialog = self.page.locator(".modal.show")
            dialog.wait_for(state="visible")
            # Let the fade/slide-in transition finish before measuring.
            self.page.wait_for_timeout(450)
            self.assertEqual(self.page.locator(".modal.show").count(), 1)
            box = dialog.locator(".modal-dialog").bounding_box()
            self.assertIsNotNone(box)
            viewport = self.page.evaluate("window.innerHeight")
            self.assertGreaterEqual(box["y"], 0)
            self.assertLessEqual(
                box["y"] + box["height"],
                viewport + 1,
                "the customize dialog must open inside the viewport",
            )
            self.assertLess(
                box["y"], 100, "the customize dialog should open near the top"
            )
            self.assertLess(
                box["height"],
                viewport * 0.75,
                "the dialog should size to its content, not fill the viewport",
            )
            dialog.locator(".btn-close").click()
            expect(self.page.locator(".modal.show")).to_have_count(0)

    def test_cockpit_timebuckets_modal_opens(self):
        self.spa.boot("/")
        expect(self.page.locator("#dashboard")).to_be_visible(timeout=20000)
        row = self.page.locator("#dashboard [data-cockpit-row]").first
        row.locator(".fa-clock-o").click()
        dialog = self.page.locator(".modal.show")
        dialog.wait_for(state="visible")
        self.assertIn(
            "time buckets", dialog.locator(".modal-title").inner_text().lower()
        )
        # It is the Vue dialog now, not the legacy Bootstrap #timebuckets node.
        self.assertEqual(self.page.locator("#timebuckets").count(), 0)
        self.page.wait_for_timeout(450)
        box = dialog.locator(".modal-dialog").bounding_box()
        self.assertIsNotNone(box)
        self.assertLess(box["y"], 100, "the time-buckets dialog should be near the top")
        dialog.get_by_role("button", name="Cancel").click()
        expect(self.page.locator(".modal.show")).to_have_count(0)

    def test_cockpit_timebuckets_saves(self):
        self.spa.boot("/")
        expect(self.page.locator("#dashboard")).to_be_visible(timeout=20000)
        self.page.locator("#dashboard [data-cockpit-row]").first.locator(
            ".fa-clock-o"
        ).click()
        dialog = self.page.locator(".modal.show")
        dialog.wait_for(state="visible")
        before = dialog.locator("input[name='horizonbefore']")
        value = int(before.input_value() or 0)
        before.fill(str(1 if value == 0 else value - 1))
        with self.page.expect_response(
            lambda response: "/horizon/" in response.url,
            timeout=15000,
        ) as response_info:
            dialog.get_by_role("button", name="OK").click()
        self.assertEqual(response_info.value.status, 200)

    def test_cockpit_closed_repeat_widget_stops_polling(self):
        self.spa.boot("/")
        expect(self.page.locator("#dashboard")).to_be_visible(timeout=20000)
        widget = self.page.locator("#dashboard [data-cockpit-widget='execute']")
        if widget.count() == 0:
            self.skipTest("the execute widget is not on the dashboard")
        with self._expect_cockpit_save():
            widget.locator(".panel-close").click()
        urls = []
        self.page.on(
            "request",
            lambda request: (
                urls.append(request.url) if "/widget/execute/" in request.url else None
            ),
        )
        self.page.wait_for_timeout(6000)
        self.assertEqual(urls, [], "a removed repeat widget must stop polling")

    def test_cockpit_repeat_widgets_refresh_without_reload(self):
        self.spa.boot("/")
        expect(self.page.locator("#dashboard")).to_be_visible(timeout=20000)
        if self.page.locator("#dashboard [data-cockpit-widget='execute']").count() == 0:
            self.skipTest("the execute widget is not on the dashboard")
        self.page.evaluate("window.__noReloadMarker = 'kept'")
        urls = []
        self.page.on(
            "request",
            lambda request: (
                urls.append(request.url) if "/widget/" in request.url else None
            ),
        )
        boxes = self.page.locator(
            "#dashboard [data-cockpit-widget='execute'] .card-body input[type='checkbox']"
        )
        if boxes.count():
            boxes.first.evaluate("el => { el.checked = true }")
        # The legacy cockpit polls repeat widgets every 5 seconds.
        self.page.wait_for_timeout(6500)
        self.assertGreaterEqual(
            len([url for url in urls if "/widget/execute/" in url]),
            1,
            "the execute widget should poll the server",
        )
        self.assertEqual(
            self.page.evaluate("window.__noReloadMarker"),
            "kept",
            "the refresh must not reload the page",
        )
        if self.page.locator(
            "#dashboard [data-cockpit-widget='execute'] .card-body input[type='checkbox']"
        ).count():
            self.assertTrue(
                self.page.locator(
                    "#dashboard [data-cockpit-widget='execute'] .card-body input[type='checkbox']"
                ).first.is_checked(),
                "checkbox state should survive a repeat refresh",
            )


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
            self.page.locator(".tooltip.show .tooltip-inner", has_text="Customize")
        ).to_be_visible(timeout=10000)
        # Save starts disabled, so its tooltip lives on the wrapper span.
        self.page.locator("#save_undo span.d-inline-block").first.hover()
        expect(
            self.page.locator(".tooltip.show .tooltip-inner", has_text="Save changes")
        ).to_be_visible(timeout=10000)

    def test_custom_template_report_renders_natively(self):
        # /data/input/demand/ overrides the grid template, but the report
        # declares a native formatter: it renders in the shell.
        self.spa.boot("/data/input/demand/")
        self.spa.wait_for_grid_init()
        self.assertIn("/data/input/demand/", self.page.url)
        self.assertNotIn("_server=1", self.page.url)


class VueSpaPreferencesTest(VueSpaBaseTest):
    """The preferences of a report are fetched with a request of their own."""

    REPORT_KEY = "freppledb.input.views.sales.ItemList"

    def test_preferences_are_a_separate_request(self):
        requests = []
        self.page.on("request", lambda r: requests.append(r.url))
        self.spa.boot("/data/input/item/")
        self.spa.wait_for_grid_init()
        self.assertTrue(
            any("format=meta" in url for url in requests),
            "the report metadata is not requested",
        )
        self.assertTrue(
            any("/settings/?reportkey=" in url for url in requests),
            "the preferences are not requested",
        )

    def test_favorites_are_loaded(self):
        from freppledb.common.models import User

        user = User.objects.using("default").get(username="admin")
        user.setPreference(
            self.REPORT_KEY,
            {"favorites": {"my favorite": {"sidx": "name"}}},
            database="default",
        )
        try:
            self.spa.boot("/data/input/item/")
            self.spa.wait_for_grid_init()
            # The favorite comes from the preferences request.
            self.assertIn(
                "my favorite", self.page.locator("#favoritelist").inner_text()
            )
        finally:
            user.setPreference(self.REPORT_KEY, None, database="default")

    def test_favorites_and_preferences_share_one_object(self):
        # The favorites are part of the preference document: a preference
        # write must not drop a favorite.
        self.spa.boot("/data/input/item/")
        self.spa.wait_for_grid_init()
        self.assertTrue(
            self.page.evaluate(
                "() => window.preferences.favorites === window.favorites"
            )
        )


class VueSpaForecastEditorTest(VueSpaBaseTest):
    """The forecast editor is hosted inside the SPA shell.

    The fixture ships no plan, so the editor reports that it cannot fetch
    forecast data (the hierarchical roots are generated by the planning
    engine). That console error is expected here; the hosting, the routing
    and the mount lifecycle are what this class verifies.
    """

    ALLOWED_CONSOLE_ERRORS = (
        "Batch API Error",
        # The browser logs the failed response and the axios interceptor
        # logs its message; both are the same expected 404.
        "Failed to load resource",
        "Not Found: The requested resource",
    )

    def test_editor_renders_natively(self):
        self.spa.boot("/forecast/editor/")
        expect(self.page.locator("#forecasttable")).to_be_visible(timeout=30000)
        # The editor runs inside the shell: the URL and the shell stay.
        self.assertIn("/forecast/editor/", self.page.url)
        self.assertNotIn("_server=1", self.page.url)
        self.assertEqual(self.page.locator("#spa-app").count(), 1)
        # The screen is not the 404 page.
        self.assertEqual(self.page.locator(".alert-warning").count(), 0)

    def test_editor_with_item(self):
        from urllib.parse import quote

        from freppledb.input.models import Item

        name = (
            Item.objects.using("default")
            .exclude(name="All items")
            .values_list("name", flat=True)
            .first()
        )
        if not name:
            self.skipTest("no item in the fixture")
        self.spa.boot("/forecast/editor/%s/" % quote(name))
        expect(self.page.locator("#forecasttable")).to_be_visible(timeout=30000)
        self.assertIn("/forecast/editor/", self.page.url)

    def test_editor_remounts_after_navigation(self):
        # The widget bundle loads only once: leaving the screen and coming
        # back must mount the editor again on its new host node.
        self.spa.boot("/forecast/editor/")
        expect(self.page.locator("#forecasttable")).to_be_visible(timeout=30000)
        self.spa.boot("/data/input/item/")
        self.spa.wait_for_grid_init()
        self.spa.boot("/forecast/editor/")
        expect(self.page.locator("#forecasttable")).to_be_visible(timeout=30000)
        self.assertIn("/forecast/editor/", self.page.url)

    def test_in_app_navigation_from_operationplan(self):
        # d3 is a module dependency, not a global: neither the shell nor a
        # hosted widget may publish window.d3. This used to be the cause of a
        # crash when navigating from the operationplan screen (whose widget
        # leaked a helper named "d3") to the forecast editor.
        self.spa.boot("/data/input/manufacturingorder/")
        self.spa.wait_for_grid_init()
        self.assertEqual(self.page.evaluate("() => typeof window.d3"), "undefined")
        # Navigate in the shell (no page reload) to the forecast editor.
        group = self.spa.menu_groups.first
        group.locator("a.nav-link").click()
        item = self.page.locator(
            '#nav-menu-header .dropdown-menu a.dropdown-item[href*="/forecast/editor/"]'
        ).first
        item.click()
        expect(self.page.locator("#forecasttable")).to_be_visible(timeout=30000)
        self.assertIn("/forecast/editor/", self.page.url)
        self.assertEqual(self.page.evaluate("() => typeof window.d3"), "undefined")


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

    def test_pivot_timebuckets_modal_opens(self):
        self.spa.boot("/buffer/")
        self.spa.wait_for_grid_init()
        button = self.page.locator("#bucketconfig")
        expect(button).to_be_visible(timeout=20000)
        button.click()
        dialog = self.page.locator(".modal.show")
        dialog.wait_for(state="visible")
        self.assertIn(
            "time buckets", dialog.locator(".modal-title").inner_text().lower()
        )
        dialog.get_by_role("button", name="Cancel").click()
        expect(self.page.locator(".modal.show")).to_have_count(0)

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
        self.assertIn("/supplypath/item/", self.page.url)
        # When the item has a supply path, the force graph must be drawn.
        if self.page.locator("#grid tr.jqgrow").count() > 0:
            self.page.locator("#svggraph svg").first.wait_for(
                state="attached", timeout=20000
            )

    def test_supplypath_level_collapse_controls(self):
        from urllib.parse import quote
        from freppledb.input.models import Item

        names = list(Item.objects.using("default").values_list("name", flat=True)[:40])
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

    def _boot_first_path_with_graph(
        self, require_controls=False, require_operation=False
    ):
        """Boot the supply path of the first item that draws a graph."""
        from urllib.parse import quote
        from freppledb.input.models import Item

        names = list(Item.objects.using("default").values_list("name", flat=True)[:40])
        if not names:
            self.skipTest("no item in the fixture")
        for raw in names:
            self.spa.boot(f"/supplypath/item/{quote(raw)}/")
            try:
                self.page.locator("#svggraph svg").first.wait_for(
                    state="attached", timeout=10000
                )
            except Exception:
                continue
            if self.page.locator("#grid tr.jqgrow").count() == 0:
                continue
            if (
                require_controls
                and self.page.locator(".level-upstream:visible").count() == 0
            ):
                continue
            if require_operation:
                has_operation = self.page.evaluate(
                    """() => [...document.querySelectorAll('#svggraph g.path-node')]
                        .some((n) => n.__data__ && String(n.__data__.type).startsWith('operation'))"""
                )
                if not has_operation:
                    continue
            return raw
        self.skipTest("no suitable supply path in the fixture")

    def test_supplypath_graph_fits_viewport(self):
        self._boot_first_path_with_graph(require_controls=True)
        svg = self.page.locator("#svggraph svg").first
        view_box = svg.get_attribute("viewBox")
        self.assertTrue(view_box, "the supply path graph needs a viewBox")
        self.assertEqual(len(view_box.split()), 4)
        # The +/- strokes of the collapse buttons are drawn.
        self.assertGreater(self.page.locator(".level-upstream-horizontal").count(), 0)
        self.assertGreater(self.page.locator(".level-downstream-horizontal").count(), 0)
        # All visible collapse controls fit inside the graph host.
        host = self.page.locator("#svggraph").bounding_box()
        controls = self.page.locator(".level-upstream, .level-downstream")
        visible = 0
        for i in range(controls.count()):
            control = controls.nth(i)
            if not control.is_visible():
                continue
            box = control.bounding_box()
            if not box:
                continue
            visible += 1
            self.assertGreaterEqual(box["x"], host["x"] - 1)
            self.assertLessEqual(box["x"] + box["width"], host["x"] + host["width"] + 1)
            self.assertGreaterEqual(box["y"], host["y"] - 1)
            self.assertLessEqual(
                box["y"] + box["height"], host["y"] + host["height"] + 1
            )
        self.assertGreater(visible, 0, "no visible collapse control")

    def test_supplypath_graph_panel_is_resizable(self):
        self._boot_first_path_with_graph()
        host = self.page.locator("#svggraph")
        before = host.bounding_box()["height"]
        handle = self.page.locator("#graph-resize-handle")
        handle.wait_for(state="visible", timeout=10000)
        box = handle.bounding_box()
        x = box["x"] + box["width"] / 2
        y = box["y"] + box["height"] / 2
        self.page.mouse.move(x, y)
        self.page.mouse.down()
        self.page.mouse.move(x, y + 120, steps=6)
        self.page.mouse.up()
        self.page.wait_for_timeout(600)
        after = host.bounding_box()["height"]
        self.assertGreaterEqual(after, before + 100)
        svg = self.page.locator("#svggraph svg").first
        self.assertGreater(float(svg.get_attribute("height")), 0)
        self.assertTrue(svg.get_attribute("viewBox"))

    def test_supplypath_node_tooltip_and_row_highlight(self):
        self._boot_first_path_with_graph(require_operation=True)
        index = self.page.evaluate(
            """() => [...document.querySelectorAll('#svggraph g.path-node')]
                .findIndex(
                    (n) => n.__data__ && String(n.__data__.type).startsWith('operation')
                )"""
        )
        if index < 0:
            self.skipTest("no operation node in the graph")
        self.page.locator("#svggraph g.path-node").nth(index).hover()
        self.page.wait_for_timeout(500)
        tooltip = self.page.locator("#buffer-tooltip")
        self.assertTrue(tooltip.is_visible(), "the node tooltip is not shown")
        self.assertGreater(len(tooltip.inner_text()), 0)
        self.assertGreater(
            self.page.locator("#grid tr.table-success").count(),
            0,
            "hovering a node must highlight its grid rows",
        )
        self.page.mouse.move(5, 5)
        self.page.wait_for_timeout(400)
        self.assertFalse(tooltip.is_visible())
        self.assertEqual(self.page.locator("#grid tr.table-success").count(), 0)

    def test_supplypath_row_hover_highlights_node(self):
        self._boot_first_path_with_graph()
        indexes = self.page.evaluate("""() => {
                const jq = window.jQuery;
                const grid = jq ? jq('#grid') : null;
                if (!grid || !grid.length) return [];
                let ids = [];
                try {
                    ids = grid.jqGrid('getDataIDs') || [];
                } catch (e) {
                    return [];
                }
                const result = [];
                for (let i = 0; i < ids.length; i++) {
                    const data = grid.jqGrid('getRowData', ids[i]);
                    if (data && data.operation && data.operation.trim())
                        result.push(i);
                }
                return result.slice(0, 12);
            }""")
        if not indexes:
            self.skipTest("no operation row in the supply path grid")
        rows = self.page.locator("#grid tr.jqgrow")
        highlighted = False
        for index in indexes:
            row = rows.nth(index)
            try:
                row.hover()
            except Exception:
                continue
            self.page.wait_for_timeout(1400)
            if self.page.locator("#svggraph g.path-node-highlight").count() > 0:
                highlighted = True
                break
        self.assertTrue(
            highlighted, "hovering a grid row must highlight its graph node"
        )
        self.page.mouse.move(5, 5)
        self.page.wait_for_timeout(400)
        self.assertEqual(
            self.page.locator("#svggraph g.path-node-highlight").count(), 0
        )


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
        self.page.locator("#contextgraph svg").first.wait_for(
            state="attached", timeout=20000
        )
        self.page.locator("#focusgraph svg").first.wait_for(
            state="attached", timeout=20000
        )
        self.assertIn("/data/input/calendardetail/", self.page.url)

    def test_calendardetail_add_refreshes_without_reload(self):
        from urllib.parse import quote
        from freppledb.input.models import Calendar

        raw = Calendar.objects.using("default").values_list("name", flat=True).first()
        if not raw:
            self.skipTest("no calendar in the fixture")
        name = quote(raw)
        self.spa.boot(f"/data/input/calendardetail/{name}/")
        self.page.locator("#contextgraph svg").first.wait_for(
            state="attached", timeout=20000
        )
        url_before = self.page.url
        self.page.fill("#add_value", "1")
        self.page.click("#add_button")
        self.page.wait_for_timeout(2500)
        # No full navigation: the SPA refreshed data in place.
        self.assertEqual(self.page.url, url_before)
        self.assertIn("/data/input/calendardetail/", self.page.url)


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
        self.assertIn("/demandpegging/", self.page.url)


class VueSpaOperationplanTest(VueSpaBaseTest):
    """Phase 4 - operationplan reports and the native Vue calendar."""

    # The manufacturing_demo fixture ships purchase + distribution orders
    # (no manufacturing orders), and all use the same operationplan report.
    OPP = "/data/input/purchaseorder/"
    # The work order report is a sibling of the purchase order report.
    WOP = "/data/input/workorder/"

    def test_workorder_renders_natively(self):
        # The work order screen has a route of its own: the SPA renders it
        # instead of handing the URL over to the server.
        self.spa.boot(self.WOP)
        self.spa.wait_for_grid_init()
        self.assertIn("/data/input/workorder/", self.page.url)
        self.assertNotIn("_server=1", self.page.url)
        expect(self.spa.table_mode_button).to_be_visible()
        expect(self.spa.kanban_mode_button).to_be_visible()

    def test_workorder_detail_route_renders_natively(self):
        from urllib.parse import quote
        from freppledb.input.models import Item

        raw = Item.objects.using("default").values_list("name", flat=True).first()
        if not raw:
            self.skipTest("no item in the fixture")
        self.spa.boot(f"/data/input/workorder/item/{quote(raw)}/")
        self.spa.wait_for_grid_init()
        self.assertIn("/data/input/workorder/item/", self.page.url)
        self.assertNotIn("_server=1", self.page.url)

    def test_meta_report_type(self):
        meta = self.meta(self.OPP)
        self.assertEqual(meta["report_type"], "operationplan")
        self.assertTrue(meta["colmodel"])
        self.assertIn("token", meta["extra"])

    def test_no_angularjs_artifacts(self):
        # A plain visit serves the SPA shell; it must be AngularJS-free.
        resp = self.page.request.get(f"{self.live_server_url}{self.OPP}")
        self.assertEqual(resp.status, 200)
        html = resp.text()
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
        self.assertIn(self.OPP, self.page.url)
        self.assertNotIn("/spa/", self.page.url)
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
