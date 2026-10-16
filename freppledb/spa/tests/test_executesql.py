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


class ExecuteSqlApiTest(TestCase):
    """The Vue SQL console uses /executesql/ (POST) and /spa/api/executesql/."""

    def setUp(self):
        ensure_admin()
        self.assertTrue(self.client.login(username="admin", password="admin"))

    def test_get_redirects_to_spa(self):
        response = self.client.get("/executesql/")
        self.assertEqual(response.status_code, 302)
        self.assertIn("/spa/executesql/", response["Location"])

    def test_prefs_endpoint(self):
        response = self.client.get("/spa/api/executesql/")
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content.decode())
        self.assertIn("sql", data)
        self.assertIn("height", data)

    def test_run_query(self):
        response = self.client.post(
            "/executesql/",
            data="select 1 as one",
            content_type="text/plain",
            HTTP_X_REQUESTED_WITH="XMLHttpRequest",
        )
        self.assertEqual(response.status_code, 200)
        payload = json.loads(b"".join(response.streaming_content).decode())
        self.assertEqual(payload["status"], "ok")
        self.assertEqual(payload["columns"], ["one"])
        self.assertEqual(payload["data"][0]["0"], "1")

    def test_run_query_requires_ajax_header(self):
        # Without the ajax marker the view raises Http404, which this project's
        # custom 404 handler turns into a redirect home (no query executed).
        response = self.client.post(
            "/executesql/", data="select 1", content_type="text/plain"
        )
        self.assertEqual(response.status_code, 302)
        self.assertEqual(response["Location"], "/")
