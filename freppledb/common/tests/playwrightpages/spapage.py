# SPDX-FileCopyrightText: 2024 frePPLe bv
# SPDX-License-Identifier: MIT

"""Page object for the Vue single-page application shell and its reports."""

from freppledb.common.tests.playwrightpages.spalocators import SpaLocators


class SpaPage(SpaLocators):
    """Actions and waits for the SPA."""

    def boot(self, path="/"):
        """Navigate to an in-shell SPA route and wait for the shell to boot."""
        self.page.goto(f"{self.live_server_url}{path}")
        self.app.wait_for(state="attached")
        self.navbar.wait_for(state="visible")
        self.page.wait_for_function(
            "() => !!document.getElementById('frepple-spa-bootstrap')"
        )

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
