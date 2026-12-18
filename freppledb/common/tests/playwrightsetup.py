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
Shared Playwright test base class.

Mirrors the setup used by the enterprise planning board tests: a Django
StaticLiveServerTestCase (fresh test database per run) driving a real
Google Chrome browser session through the Playwright Python API.
"""

import os
import time

from django.conf import settings
from django.contrib.staticfiles.testing import StaticLiveServerTestCase

from freppledb.common.models import User
from freppledb.common.utils import get_databases

noPlaywright = not getattr(settings, "PLAYWRIGHT_TESTS", False)


class PlaywrightTest(StaticLiveServerTestCase):
    playwright = None
    browser = None
    context = None
    page = None

    @classmethod
    def setUpClass(cls):
        for db in get_databases():
            get_databases()[db]["CONN_MAX_AGE"] = 0
        # Let the async Playwright driver perform synchronous DB work.
        os.environ.setdefault("DJANGO_ALLOW_ASYNC_UNSAFE", "true")
        os.environ["FREPPLE_TEST"] = "YES"
        super().setUpClass()

        from playwright.sync_api import sync_playwright

        cls.playwright = sync_playwright().start()

        chrome_args = [
            "--no-sandbox",
            "--disable-setuid-sandbox",
            "--disable-dev-shm-usage",
        ]
        if os.environ.get("WAYLAND_DISPLAY"):
            chrome_args.append("--ozone-platform=wayland")
        else:
            chrome_args += [
                "--disable-gpu",
                "--disable-gpu-compositing",
                "--use-gl=swiftshader",
                "--in-process-gpu",
            ]
        # Headed mode needs a display; fall back to headless otherwise.
        headless = not getattr(settings, "PLAYWRIGHT_HEADFUL", False)
        if not headless and not (
            os.environ.get("DISPLAY") or os.environ.get("WAYLAND_DISPLAY")
        ):
            headless = True
        cls.browser = cls.playwright.chromium.launch(
            headless=headless,
            channel="chrome",
            args=chrome_args,
        )
        cls.context = cls.browser.new_context(viewport={"width": 1920, "height": 1480})

    @classmethod
    def tearDownClass(cls):
        if cls.context:
            cls.context.close()
        if cls.browser:
            cls.browser.close()
        if cls.playwright:
            cls.playwright.stop()
        del os.environ["FREPPLE_TEST"]
        super().tearDownClass()

    def setUp(self):
        if not User.objects.filter(username="admin").count():
            User.objects.create_superuser("admin", "your@company.com", "admin")
        # A fresh page per test isolates navigation state between tests.
        self.page = self.__class__.context.new_page()
        self.page.set_default_timeout(20000)
        # Any console error or uncaught page error fails the test.
        self._console_errors = []
        self.page.on("console", self._record_console)
        self.page.on("pageerror", self._record_page_error)
        super().setUp()

    def _record_console(self, msg):
        if msg.type == "error":
            self._console_errors.append("console.error: %s" % msg.text)

    def _record_page_error(self, exc):
        stack = getattr(exc, "stack", None) or str(exc)
        self._console_errors.append("pageerror: %s" % stack)

    @property
    def console_errors(self):
        return list(self._console_errors)

    def assertNoConsoleErrors(self):
        """Fail with the collected browser console errors, if any."""
        if self._console_errors:
            self.fail(
                "Browser console reported errors:\n  - "
                + "\n  - ".join(self._console_errors)
            )

    def tearDown(self):
        console_error = None
        if self._console_errors:
            console_error = "Browser console reported errors:\n  - " + "\n  - ".join(
                self._console_errors
            )
        try:
            # Stop the page before the test database is flushed: lingering
            # live-server requests during the flush can deadlock on Postgres.
            self.page.goto("about:blank")
            self.page.close()
        except Exception:
            pass
        finally:
            # Give any in-flight live-server request a moment to finish before
            # the flush grabs table locks (avoids intermittent deadlocks).
            time.sleep(1.0)
            super().tearDown()
        if console_error is not None:
            self.fail(console_error)

    def login(self):
        """Log in through the UI form when the session is not authenticated.

        Redirect to the SPA shell (not the legacy cockpit) so the tests never
        touch the not-yet-migrated dashboard.
        """
        self.page.goto(f"{self.live_server_url}/data/login/")
        username = self.page.locator('input[name="username"]')
        try:
            username.wait_for(state="visible", timeout=5000)
        except Exception:
            pass
        else:
            if self.page.locator('input[name="next"]').count():
                self.page.eval_on_selector(
                    'input[name="next"]', "el => { el.value = '/'; }"
                )
            username.fill("admin")
            self.page.fill('input[name="password"]', "admin")
            self.page.click('[type="submit"]')
            self.page.wait_for_url(lambda url: "/data/login/" not in url, timeout=20000)
            self.page.wait_for_load_state("domcontentloaded")
            self.page.wait_for_selector(
                "#nav-menu-header", state="visible", timeout=20000
            )

    @classmethod
    def saveScreenshot(cls, name="screenshot.png"):
        cls.page.screenshot(path=name)
