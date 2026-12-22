# SPDX-FileCopyrightText: 2007-2026 frePPLe bv
# SPDX-License-Identifier: MIT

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
                "report_meta",
                "webservice",
                "theme",
            ):
                self.assertIn(key, entry, f"{name} missing {key}")
            self.assertIsInstance(entry["app_context"], dict)
            self.assertIsInstance(entry["report_meta"], dict)
            self.assertTrue(entry["report_meta"], f"{name} has no report meta")
            self.assertEqual(entry["database"], name)
            self.assertIsInstance(entry["user"]["permissions"], list)
            self.assertEqual(
                entry["user"]["permissions"], sorted(entry["user"]["permissions"])
            )
        bootstrap = self.client.get("/spa/api/bootstrap/").json()
        self.assertIn("app_context", bootstrap)
        self.assertIsInstance(bootstrap["app_context"], dict)
        self.assertIn("report_meta", bootstrap)
        self.assertIsInstance(bootstrap["report_meta"], dict)
        self.assertTrue(bootstrap["report_meta"])
        # The boot payload embeds every scenario's shell data, including
        # its own navigation menu and report metadata catalog.
        self.assertIn("scenarios", bootstrap)
        self.assertIsInstance(bootstrap["scenarios"], dict)
        self.assertEqual(
            set(bootstrap["scenarios"].keys()), set(data["scenarios"].keys())
        )
        for name, entry in bootstrap["scenarios"].items():
            for key in (
                "database",
                "prefix",
                "user",
                "preferences",
                "menu",
                "menu_version",
                "spa_apps",
                "app_context",
                "report_meta",
                "webservice",
                "theme",
            ):
                self.assertIn(key, entry, f"{name} missing {key}")
            self.assertIsInstance(entry["menu"], list)
            self.assertIsInstance(entry["report_meta"], dict)
            self.assertTrue(entry["report_meta"])

    def test_bootstrap_menu_refresh_query_is_lightweight(self):
        response = self.client.get("/spa/api/bootstrap/?menu=1")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        for key in (
            "scenario",
            "menu",
            "menu_version",
            "prefix",
            "database",
            "spa_apps",
            "app_context",
            "unread_messages",
        ):
            self.assertIn(key, data)
        for key in (
            "scenarios",
            "preferences",
            "preferences_versions",
            "report_meta",
            "user",
            "horizon",
            "messages",
            "ui",
        ):
            self.assertNotIn(key, data)
        self.assertIsInstance(data["menu"], list)
        self.assertIn("current", data["scenario"])
        self.assertIn("available", data["scenario"])
        # The scenario is selected by the URL prefix.
        scenario_response = self.client.get("/scenario1/spa/api/bootstrap/?menu=1")
        self.assertEqual(scenario_response.status_code, 200)
        scenario_data = scenario_response.json()
        self.assertEqual(scenario_data["database"], "scenario1")
        self.assertEqual(scenario_data["prefix"], "/scenario1")
        self.assertIsInstance(scenario_data["menu"], list)
        # Anonymous callers get an empty, safe payload.
        from django.test import Client

        anonymous = Client()
        public = anonymous.get("/spa/api/bootstrap/?menu=1")
        self.assertEqual(public.status_code, 200)
        public_data = public.json()
        self.assertEqual(public_data["menu"], [])
        self.assertEqual(public_data["scenario"], {"current": {}, "available": []})

    def test_report_meta_catalog_is_static_and_prefetched(self):
        """Static report metadata, permissions and actions are prefetched for
        every scenario, without the route-specific fields of ?format=meta."""
        data = self.client.get("/spa/api/scenarios/").json()["scenarios"]
        meta = data["default"]["report_meta"]
        demand = meta["freppledb.input.views.sales.DemandList"]
        self.assertEqual(demand["reportkey"], "freppledb.input.views.sales.DemandList")
        self.assertEqual(demand["report_type"], "grid")
        from freppledb.input.views.sales import DemandList

        self.assertEqual(demand["model"]["model_name"], "demand")
        self.assertEqual(demand["title"], str(DemandList.title))
        self.assertIsInstance(demand["report"], dict)
        self.assertIn("hasTimeBuckets", demand["report"])
        self.assertIn("canDuplicate", demand["report"])
        self.assertEqual(
            demand["permissions"],
            {"hasaddperm": True, "haschangeperm": True, "hasdeleteperm": True},
        )
        self.assertTrue(demand["actions"])
        for action in demand["actions"]:
            self.assertIn("name", action)
            self.assertIn("label", action)
            self.assertIn("function", action)
        # Route-specific metadata stays on ?format=meta.
        for dynamic_key in (
            "colmodel",
            "cross_idx",
            "cross_list",
            "default_sort",
            "sidx",
            "sord",
            "page",
            "pagesize",
            "is_popup",
            "mode",
            "active_tab",
            "object_id",
            "tabs",
            "following",
            "args",
            "filters",
            "bucketnames",
            "scenario_permissions",
            "timebuckets",
            "current_date",
            "report_startdate",
            "report_enddate",
            "message_when_empty",
            "extra",
        ):
            self.assertNotIn(dynamic_key, demand)
        # Every scenario carries its own catalog (filtered by its rights).
        for name, entry in data.items():
            self.assertIsInstance(entry["report_meta"], dict)
        # The bootstrap embeds the current scenario's catalog.
        bootstrap = self.client.get("/spa/api/bootstrap/").json()
        self.assertIn(
            "freppledb.input.views.sales.DemandList", bootstrap["report_meta"]
        )

    def test_public_bootstrap_has_empty_report_meta(self):
        from django.test import Client

        anonymous = Client()
        data = anonymous.get("/spa/api/bootstrap/").json()
        self.assertEqual(data["report_meta"], {})
        self.assertEqual(data["scenarios"], {})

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
        self.assertEqual(data["scenario1"]["user"]["permissions"], ["common.view_user"])
        # The prefetched report catalog is filtered by each scenario's rights.
        default_meta = data["default"]["report_meta"]
        scenario_meta = data["scenario1"]["report_meta"]
        self.assertIn("freppledb.input.views.sales.DemandList", default_meta)
        self.assertIn("freppledb.common.views.UserList", default_meta)
        self.assertNotIn("freppledb.input.views.sales.DemandList", scenario_meta)
        self.assertNotIn("freppledb.common.views.UserList", scenario_meta)
        self.assertNotIn("freppledb.reportmanager.views.ReportManager", scenario_meta)
        self.assertTrue(scenario_meta)
        self.assertEqual(
            default_meta["freppledb.input.views.sales.DemandList"]["permissions"],
            {"hasaddperm": True, "haschangeperm": True, "hasdeleteperm": True},
        )
        # A read-only report accessible in the restricted scenario has no
        # edit rights in that scenario.
        key = "freppledb.output.views.pegging.ReportByDemand"
        self.assertIn(key, scenario_meta)
        self.assertEqual(
            scenario_meta[key]["permissions"],
            {"hasaddperm": False, "haschangeperm": False, "hasdeleteperm": False},
        )
