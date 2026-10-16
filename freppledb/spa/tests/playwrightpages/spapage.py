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
"""Page object for the Vue single-page application shell and its reports."""

from freppledb.spa.tests.playwrightpages.spalocators import SpaLocators


class SpaPage(SpaLocators):
    """Actions and waits for the SPA."""

    def boot(self, path="/"):
        """Navigate to an in-shell SPA route and wait for the shell to boot."""
        self.page.goto(f"{self.live_server_url}/spa{path}")
        self.app.wait_for(state="attached")
        self.navbar.wait_for(state="visible")
        self.page.wait_for_function("() => typeof window.__SPA__ !== 'undefined'")

    def boot_abs(self, url):
        self.page.goto(url)
        self.app.wait_for(state="attached")
        self.navbar.wait_for(state="visible")

    def wait_for_grid(self):
        self.grid.wait_for(state="attached")
        self.page.wait_for_function(
            """() => {
                const rows = document.querySelectorAll('#grid tr.jqgrow');
                const err = document.querySelector('#curerror');
                return rows.length > 0 || (err && err.textContent.trim().length > 0);
            }""",
            timeout=30000,
        )

    def wait_for_grid_init(self):
        """Wait until a grid is initialised (columns rendered), even if empty."""
        self.grid.wait_for(state="attached")
        self.page.wait_for_function(
            "() => document.querySelectorAll('.ui-jqgrid-htable th').length > 0",
            timeout=30000,
        )

    def row_count(self):
        return self.grid_rows.count()

    def headers(self):
        texts = self.grid_headers.all_inner_texts()
        return [t.strip() for t in texts if t.strip()]

    def error_text(self):
        try:
            return (self.curerror.inner_text() or "").strip()
        except Exception:
            return ""
