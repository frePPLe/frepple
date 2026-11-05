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
"""Locators for the Vue SPA screens."""


class SpaLocators:
    """Selectors used across the SPA tests."""

    def __init__(self, page):
        self.page = page

    # Shell
    @property
    def app(self):
        return self.page.locator("#spa-app")

    @property
    def navbar(self):
        return self.page.locator("#nav-menu-header")

    @property
    def breadcrumbs(self):
        return self.page.locator("#nav-breadcrumb-header #breadcrumbs")

    @property
    def menu_groups(self):
        return self.page.locator("#nav-menu-header .navbar-nav .nav-item.dropdown")

    @property
    def search_input(self):
        return self.page.locator(
            "#nav-menu-header form.d-lg-block input.search-input:not(.tt-hint)"
        )

    # Grids / pivots
    @property
    def grid(self):
        return self.page.locator("#grid")

    @property
    def grid_rows(self):
        return self.page.locator("#grid tr.jqgrow")

    @property
    def grid_headers(self):
        return self.page.locator(".ui-jqgrid-htable th")

    @property
    def pivot_graph(self):
        return self.page.locator("#grid .graphcell svg, #graph svg")

    @property
    def curerror(self):
        return self.page.locator("#curerror")

    @property
    def save_button(self):
        return self.page.locator("#save")

    @property
    def undo_button(self):
        return self.page.locator("#undo")

    @property
    def customize_button(self):
        return self.page.locator("#customize")

    @property
    def table_mode_button(self):
        return self.page.locator("#gridmode")

    @property
    def graph_mode_button(self):
        return self.page.locator("#graphmode")

    # Operationplan report
    @property
    def kanban_mode_button(self):
        return self.page.locator("#kanbanmode")

    @property
    def calendar_mode_button(self):
        return self.page.locator("#calendarmode")

    @property
    def calendar_month_item(self):
        return self.page.locator("#calendarmonth")

    @property
    def detail_host(self):
        return self.page.locator("#app")

    @property
    def calendar_navbar(self):
        return self.page.locator("#calendar .calendar-navbar")

    @property
    def calendar_cells(self):
        return self.page.locator("#calendar .datecell")

    @property
    def calendar_cards(self):
        # The native Vue calendar reproduces the legacy markup: a `.card-month`
        # wrapper containing a Bootstrap `.card` inside each day cell.
        return self.page.locator("#calendar .datecell .card-month .card")
