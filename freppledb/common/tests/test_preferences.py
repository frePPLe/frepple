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
# NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHOR OR COPYRIGHT HOLDERS BE
# LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
# OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
# WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
#
"""The preferences of a report are a document of their own.

The server rendered pages publish the preferences of the report as
window.preferences (admin/base_site_grid.html), the SPA fetches them from
the settings endpoint. The report metadata that the SPA requests stays free
of preferences, so that both documents can be refreshed independently.
"""

import json

from django.db import DEFAULT_DB_ALIAS
from django.test import TestCase

from freppledb.common.models import User

REPORT_KEY = "freppledb.input.views.sales.ItemList"


class SpaPreferencesTest(TestCase):
    """The contract of the settings endpoint."""

    fixtures = ["manufacturing_demo"]

    def setUp(self):
        if not User.objects.using(DEFAULT_DB_ALIAS).filter(username="admin").exists():
            User.objects.create_superuser("admin", "your@company.com", "admin")
        self.assertTrue(self.client.login(username="admin", password="admin"))
        self.user = User.objects.using(DEFAULT_DB_ALIAS).get(username="admin")

    def tearDown(self):
        self.user.setPreference(REPORT_KEY, None, database=DEFAULT_DB_ALIAS)

    def test_meta_does_not_carry_the_preferences(self):
        response = self.client.get("/data/input/item/?format=meta")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertNotIn("preferences", data)
        self.assertNotIn("favorites", data)
        # The metadata itself is still there.
        self.assertEqual(data["reportkey"], REPORT_KEY)
        self.assertTrue(data["colmodel"])

    def test_settings_returns_the_preference_document(self):
        self.user.setPreference(
            REPORT_KEY,
            {"sidx": "name", "sord": "asc", "favorites": {"my favorite": {}}},
            database=DEFAULT_DB_ALIAS,
        )
        response = self.client.get("/settings/?reportkey=%s" % REPORT_KEY)
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data["sidx"], "name")
        self.assertIn("my favorite", data["favorites"])

    def test_settings_without_preferences_is_an_empty_document(self):
        response = self.client.get("/settings/?reportkey=%s" % REPORT_KEY)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {})

    def test_settings_without_reportkey_is_not_found(self):
        # The project wide handler404 redirects to the main page.
        response = self.client.get("/settings/")
        self.assertEqual(response.status_code, 302)
        self.assertTrue(response["Location"].endswith("/"))

    def test_settings_requires_a_login(self):
        self.client.logout()
        response = self.client.get("/settings/?reportkey=%s" % REPORT_KEY)
        self.assertEqual(response.status_code, 302)
        self.assertIn("login", response["Location"])

    def test_settings_still_saves_the_preferences(self):
        response = self.client.post(
            "/settings/",
            data=json.dumps({REPORT_KEY: {"sidx": "description"}}),
            content_type="application/json",
            headers={"x-requested-with": "XMLHttpRequest"},
        )
        self.assertEqual(response.status_code, 200)
        stored = self.user.getPreference(REPORT_KEY, database=DEFAULT_DB_ALIAS)
        self.assertEqual(stored["sidx"], "description")
