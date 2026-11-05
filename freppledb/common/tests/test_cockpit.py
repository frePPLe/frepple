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


class CockpitApiTest(TestCase):
    """The Vue cockpit is fed by the /spa/api/cockpit/ JSON endpoint."""

    def setUp(self):
        ensure_admin()
        self.assertTrue(self.client.login(username="admin", password="admin"))

    def _get(self):
        response = self.client.get("/spa/api/cockpit/")
        self.assertEqual(response.status_code, 200)
        self.assertIn("application/json", response["Content-Type"])
        return json.loads(response.content.decode())

    def test_layout_shape(self):
        data = self._get()
        self.assertIn("rows", data)
        self.assertIn("hidden", data)
        self.assertIsInstance(data["rows"], list)
        self.assertIsInstance(data["hidden"], list)
        widgets = [
            w for row in data["rows"] for col in row["cols"] for w in col["widgets"]
        ]
        self.assertTrue(widgets, "the default dashboard should expose widgets")
        for w in widgets:
            self.assertIn("name", w)
            self.assertIn("title", w)
            self.assertIn("size", w)
            self.assertIn("asynchronous", w)
            self.assertIn("widget_url", w)
        # Every row/col carries a bootstrap width.
        for row in data["rows"]:
            for col in row["cols"]:
                self.assertIn("width", col)

    def test_widget_payload_exposes_repeat_interval(self):
        data = self._get()
        widgets = {
            w["name"]: w
            for row in data["rows"]
            for col in row["cols"]
            for w in col["widgets"]
        }
        for widget in widgets.values():
            self.assertIn("repeat", widget)
            self.assertIn("repeat_interval", widget)
        if "execute" in widgets:
            self.assertTrue(widgets["execute"]["repeat"])
            self.assertEqual(widgets["execute"]["repeat_interval"], 5000)
        if "forecast" in widgets:
            self.assertFalse(widgets["forecast"]["repeat"])

    def test_widget_definition_endpoint(self):
        response = self.client.get("/spa/api/cockpit/widget/?name=forecast")
        self.assertEqual(response.status_code, 200)
        widget = json.loads(response.content.decode())
        self.assertEqual(widget["name"], "forecast")
        for field in (
            "size",
            "asynchronous",
            "repeat",
            "repeat_interval",
            "javascript",
        ):
            self.assertIn(field, widget)
        self.assertFalse(widget["repeat"])

        response = self.client.get("/spa/api/cockpit/widget/?name=does_not_exist")
        self.assertEqual(response.status_code, 404)

    def test_post_persists_layout(self):
        layout = {
            "rows": [
                {
                    "rowname": "Test row",
                    "cols": [
                        {
                            "width": 12,
                            "widgets": [["forecast", {"history": 6}]],
                        }
                    ],
                }
            ]
        }
        response = self.client.post(
            "/spa/api/cockpit/",
            data=json.dumps(layout),
            content_type="application/json",
        )
        self.assertEqual(response.status_code, 200)
        self.assertTrue(json.loads(response.content.decode())["ok"])

        user = User.objects.using(DEFAULT_DB_ALIAS).get(username="admin")
        saved = user.getPreference(
            "freppledb.common.cockpit", database=DEFAULT_DB_ALIAS
        )
        self.assertEqual(saved[0]["rowname"], "Test row")
        self.assertEqual(saved[0]["cols"][0]["widgets"], [["forecast", {"history": 6}]])

        # A subsequent GET reflects the persisted layout.
        data = self._get()
        names = [
            w["name"]
            for row in data["rows"]
            for col in row["cols"]
            for w in col["widgets"]
        ]
        self.assertEqual(names, ["forecast"])

    def test_post_rejects_invalid_body(self):
        response = self.client.post(
            "/spa/api/cockpit/", data="not json", content_type="application/json"
        )
        self.assertEqual(response.status_code, 400)
