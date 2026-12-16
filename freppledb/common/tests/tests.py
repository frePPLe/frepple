#
# Copyright (C) 2007-2026 by frePPLe bv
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

import os
from asgiref.sync import async_to_sync

from django.http.response import StreamingHttpResponse
from django.test import TestCase

from freppledb.common.models import User, Scenario


@async_to_sync
async def checkResponse(testcase, response, contains=None):
    ok = False
    if isinstance(response, StreamingHttpResponse):

        async for rec in response.streaming_content:
            if contains and contains in rec:
                ok = True
    elif contains:
        if contains in response.content:
            ok = True
    if contains and not ok:
        testcase.fail(f"Response does not contain '{contains}'")
    testcase.assertEqual(response.status_code, 200)


class DataLoadTest(TestCase):
    def setUp(self):
        # Login
        self.client.login(username="admin", password="admin")

    def test_common_parameter(self):
        response = self.client.get("/data/common/parameter/?format=json")
        if not isinstance(response, StreamingHttpResponse):
            raise Exception("expected a streaming response")
        checkResponse(self, response, contains=b'"records":')


class UserPreferenceTest(TestCase):
    def test_get_set_preferences(self):
        user = User.objects.all().get(username="admin")
        before = user.getPreference("test")
        self.assertIsNone(before)
        user.setPreference("test", {"a": 1, "b": "c"})
        after = user.getPreference("test")
        self.assertEqual(after, {"a": 1, "b": "c"})


class AppsAndAboutTest(TestCase):
    def setUp(self):
        os.environ["FREPPLE_TEST"] = "YES"
        Scenario.syncWithSettings()
        self.client.login(username="admin", password="admin")
        super().setUp()

    def tearDown(self):
        del os.environ["FREPPLE_TEST"]
        super().tearDown()

    def test_app_and_about_screen(self):
        response = self.client.get("/apps/")
        self.assertEqual(response.status_code, 200)
        response = self.client.get("/about/")
        self.assertEqual(response.status_code, 200)


class ScenariosPayloadTest(TestCase):
    databases = {"default", "scenario1"}

    def setUp(self):
        super().setUp()
        Scenario.syncWithSettings()
        Scenario.objects.using("default").filter(name="scenario1").update(
            status="In use"
        )
        # The shared test database carries no users, so each test creates
        # its own. Creation replicates the user to all scenario databases.
        self.admin = User.objects.db_manager("default").create_user(
            username="scenarios_admin", password="scenarios_pw_123"
        )
        self.admin.databases = ["default", "scenario1"]
        self.admin.is_superuser = True
        self.admin.is_active = True
        self.admin.save(using="default")
        self.client.login(username="scenarios_admin", password="scenarios_pw_123")

    def test_scenarios_endpoint_contract(self):
        response = self.client.get("/spa/api/scenarios/")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("scenarios", data)
        self.assertIsInstance(data["scenarios"], dict)
        self.assertGreaterEqual(len(data["scenarios"]), 1)
        for name, entry in data["scenarios"].items():
            for key in (
                "database",
                "prefix",
                "user",
                "preferences",
                "horizon",
                "menu",
                "menu_version",
                "spa_apps",
                "app_context",
                "webservice",
                "theme",
            ):
                self.assertIn(key, entry, f"{name} missing {key}")
            self.assertIsInstance(entry["app_context"], dict)
            self.assertEqual(entry["database"], name)
            self.assertIsInstance(entry["user"]["permissions"], list)
            self.assertEqual(
                entry["user"]["permissions"], sorted(entry["user"]["permissions"])
            )
        bootstrap = self.client.get("/spa/api/bootstrap/").json()
        self.assertIn("app_context", bootstrap)
        self.assertIsInstance(bootstrap["app_context"], dict)

    def test_scenarios_permission_isolation(self):
        """Permissions are scenario-specific: the payload must not leak one
        scenario's rights into another (get_all_permissions caches
        database-agnostically, so the view busts the caches per scenario)."""
        from django.contrib.auth.models import Permission

        user = User.objects.db_manager("default").create_user(
            username="iso_user", password="iso_pw_123"
        )
        user.databases = ["default", "scenario1"]
        user.is_superuser = True
        user.is_active = True
        user.save(using="default")
        # Creation replicates the user to all in-use scenario databases, so
        # the peer row exists: give it scenario-local rights instead.
        peer = User.objects.using("scenario1").get(pk=user.pk)
        peer.is_superuser = False
        peer.is_active = True
        peer.save(using="scenario1")
        perm = Permission.objects.using("scenario1").get(codename="view_user")
        peer.user_permissions.add(perm)

        self.client.login(username="iso_user", password="iso_pw_123")
        data = self.client.get("/spa/api/scenarios/").json()["scenarios"]
        self.assertTrue(data["default"]["user"]["is_superuser"])
        self.assertGreater(len(data["default"]["user"]["permissions"]), 100)
        self.assertFalse(data["scenario1"]["user"]["is_superuser"])
        self.assertEqual(
            data["scenario1"]["user"]["permissions"], ["common.view_user"]
        )
