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
"""The forecast editor context for the SPA.

The classic page (freppledb/forecast/templates/forecast.html) publishes the
context of the editor inline. The SPA fetches the same context with
?format=json and mounts the same Vue app (freppledb/forecast/frontend) in
its shell.
"""


from django.core import management
from django.db import DEFAULT_DB_ALIAS
from django.test import TestCase

from freppledb.common.models import Bucket, User


class ForecastEditorContextTest(TestCase):
    fixtures = ["manufacturing_demo"]

    def setUp(self):
        if not User.objects.using(DEFAULT_DB_ALIAS).filter(username="admin").exists():
            User.objects.create_superuser("admin", "your@company.com", "admin")
        if not Bucket.objects.using(DEFAULT_DB_ALIAS).exists():
            management.call_command("createbuckets")
        self.assertTrue(self.client.login(username="admin", password="admin"))

    def test_context_is_json(self):
        response = self.client.get("/forecast/editor/?format=json")
        self.assertEqual(response.status_code, 200)
        self.assertIn("application/json", response["Content-Type"])
        data = response.json()
        for key in (
            "title",
            "bucketnames",
            "bucketsperyear",
            "currentbucket",
            "currentdate",
            "measures",
            "token",
        ):
            self.assertIn(key, data, "missing context key %r" % key)
        # The measures are the object the widget expects, not a JSON string.
        self.assertIsInstance(data["measures"], dict)
        self.assertIn("forecasttotal", data["measures"])
        self.assertIsInstance(data["bucketsperyear"], list)
        self.assertIsInstance(data["bucketnames"], list)
        # The preferences are a document of their own (the settings endpoint).
        self.assertNotIn("preferences", data)

    def test_context_with_item(self):
        response = self.client.get("/forecast/editor/chair/?format=json")
        self.assertEqual(response.status_code, 200)
        self.assertIn("chair", response.json()["title"])

    def test_plain_navigation_serves_the_shell(self):
        response = self.client.get("/forecast/editor/")
        self.assertEqual(response.status_code, 200)
        self.assertIn("text/html", response["Content-Type"])
        self.assertIn('id="spa-app"', response.content.decode())

    def test_classic_page_still_renders(self):
        # The classic page remains available as a fallback.
        response = self.client.get("/forecast/editor/?_server=1")
        self.assertEqual(response.status_code, 200)
        self.assertIn("text/html", response["Content-Type"])
        body = response.content.decode()
        self.assertIn('id="app"', body)
        self.assertIn("forecast/main.js", body)
        self.assertIn("forecast/main.css", body)
