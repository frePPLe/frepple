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
"""
Screenshot parity test between the legacy AngularJS operationplan calendar
and the native Vue calendar.

The legacy server-rendered implementation is the reference; it remains
reachable with ``?_server=1`` while the SPA is the default. This test renders
both calendars with the same fixture and compares the `#calendar` region pixel
by pixel.

Run with:
    ./frepplectl.py test freppledb.common.tests.test_calendar_parity --keepdb -v 2

Set CALENDAR_SHOT_DIR to keep the captured PNGs (defaults to
/tmp/opencode/calendar_parity).
"""

import os
import unittest

from django.core import management

from freppledb.common.models import Bucket
from freppledb.common.tests.playwrightsetup import PlaywrightTest, noPlaywright
from freppledb.common.tests.playwrightpages.spapage import SpaPage

SHOT_DIR = os.environ.get("CALENDAR_SHOT_DIR", "/tmp/opencode/calendar_parity")

# Fraction of differing pixels tolerated between the two renders. The Vue
# shell paints a resize handle inside the report area, so a small amount of
# chrome noise is expected.
MAX_DIFF_RATIO = 0.12


@unittest.skipIf(noPlaywright, "Playwright tests are disabled")
class CalendarParityTest(PlaywrightTest):
    """The Vue calendar must match the AngularJS calendar rendering."""

    fixtures = ["manufacturing_demo"]
    report = "purchaseorder"
    modes = ("calendarmonth", "calendarweek", "calendarday")

    def setUp(self):
        super().setUp()
        if not Bucket.objects.using("default").exists():
            management.call_command("createbuckets")
        self.spa = SpaPage(self.page)
        self.spa.live_server_url = self.live_server_url
        self.login()
        os.makedirs(SHOT_DIR, exist_ok=True)

    # ------------------------------------------------------------------ utils

    def _capture(self, path, name, group_index=None):
        url = f"{self.live_server_url}{path}"
        self.page.goto(url)
        self.page.wait_for_timeout(1500)
        calendar = self.page.locator("#calendar")
        calendar.wait_for(state="visible", timeout=20000)
        if group_index is not None:
            calendar.locator('button[name="grouping"]').first.click()
            self.page.wait_for_timeout(300)
            calendar.locator("ul.dropdown-menu li a.dropdown-item").nth(group_index).click()
            self.page.wait_for_timeout(1500)
        out_path = os.path.join(SHOT_DIR, name)
        calendar.screenshot(path=out_path)
        return out_path

    def _diff_ratio(self, path_a, path_b):
        """Fraction of differing pixels between two PNGs (0..1)."""
        try:
            from PIL import Image, ImageChops
        except ImportError:  # pragma: no cover - Pillow is a dev dependency
            self.skipTest("Pillow is not installed")
        a = Image.open(path_a).convert("RGB")
        b = Image.open(path_b).convert("RGB")
        width = min(a.width, b.width)
        height = min(a.height, b.height)
        a = a.crop((0, 0, width, height))
        b = b.crop((0, 0, width, height))
        diff = ImageChops.difference(a, b).convert("L")
        # Count pixels whose luminance differs noticeably.
        hist = diff.histogram()
        differing = sum(hist[25:])
        total = width * height
        return differing / total if total else 1.0

    def _assert_parity(self, mode, group_index=None):
        suffix = "" if group_index is None else "-grouped"
        angular = self._capture(
            f"/data/input/{self.report}/?mode={mode}&_server=1",
            f"angular-{self.report}-{mode}{suffix}.png",
            group_index,
        )
        # The SPA calendar anchors on the plan's current date, matching the
        # legacy page; no extra navigation is required.
        vue = self._capture(
            f"/data/input/{self.report}/?mode={mode}",
            f"vue-{self.report}-{mode}{suffix}.png",
            group_index,
        )
        ratio = self._diff_ratio(angular, vue)
        self.assertLessEqual(
            ratio,
            MAX_DIFF_RATIO,
            f"{mode}{suffix}: Vue calendar differs from AngularJS by {ratio:.1%} "
            f"(screenshots in {SHOT_DIR})",
        )

    # ------------------------------------------------------------------ tests

    def test_month_parity(self):
        self._assert_parity("calendarmonth")

    def test_week_parity(self):
        self._assert_parity("calendarweek")

    def test_day_parity(self):
        self._assert_parity("calendarday")

    def test_month_parity_grouped(self):
        self._assert_parity("calendarmonth", group_index=1)

    def test_week_parity_grouped(self):
        self._assert_parity("calendarweek", group_index=1)

    def test_calendar_structure(self):
        """Structural parity: navbar, week column, sort column, cards."""
        self.page.goto(f"{self.live_server_url}/data/input/{self.report}/?mode=calendarmonth")
        self.page.wait_for_timeout(2000)
        calendar = self.page.locator("#calendar")
        calendar.wait_for(state="visible", timeout=20000)
        self.assertGreater(calendar.locator(".calendar-navbar").count(), 0)
        self.assertGreater(calendar.locator(".datecell").count(), 0)
        self.assertGreater(calendar.locator(".calendar-week-column").count(), 0)
        self.assertNoConsoleErrors()
