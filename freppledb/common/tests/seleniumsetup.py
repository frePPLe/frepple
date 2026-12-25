# SPDX-FileCopyrightText: 2013 Frepple bv
# SPDX-License-Identifier: MIT

import os
import time
import unittest
from selenium import webdriver

from django.conf import settings
from django.contrib.staticfiles.testing import StaticLiveServerTestCase
from django.test import tag

from freppledb.common.models import User
from freppledb.common.utils import get_databases

FRONTEND_TESTS = getattr(settings, "FRONTEND_TESTS", None)
FRONTEND_TESTS_HEADLESS = getattr(settings, "FRONTEND_TESTS_HEADLESS", True)
noSelenium = FRONTEND_TESTS is None


@tag("selenium")
class SeleniumTest(StaticLiveServerTestCase):
    def setUp(self):
        # Login
        if not User.objects.filter(username="admin").count():
            User.objects.create_superuser("admin", "your@company.com", "admin")
        super().setUp()

    @classmethod
    def setUpClass(cls):
        if noSelenium:
            raise unittest.SkipTest(
                "Selenium is not configured (settings.FRONTEND_TESTS)"
            )
        for db in get_databases():
            # Avoid leaking persistent connections
            get_databases()[db]["CONN_MAX_AGE"] = 0
        os.environ["FREPPLE_TEST"] = "YES"
        super().setUpClass()
        if FRONTEND_TESTS == "firefox":
            firefox_options = webdriver.FirefoxOptions()
            if FRONTEND_TESTS_HEADLESS:
                firefox_options.add_argument("--headless")
            cls.driver = webdriver.Firefox(options=firefox_options)
        elif FRONTEND_TESTS == "chrome":
            import chromedriver_autoinstaller

            chromedriver_autoinstaller.install()
            options = webdriver.ChromeOptions()
            options.add_argument("--silent")
            if FRONTEND_TESTS_HEADLESS:
                options.add_argument("--headless")
            cls.driver = webdriver.Chrome(options=options)
        elif FRONTEND_TESTS == "edge":
            from msedge.selenium_tools import Edge, EdgeOptions

            options = EdgeOptions()
            options.use_chromium = True
            options.add_argument("--silent")
            if FRONTEND_TESTS_HEADLESS:
                options.add_argument("--headless")
            cls.driver = Edge(options=options)
        else:
            raise Exception("Invalid setting FRONTEND_TESTS")
        cls.driver.set_window_size(1920, 1480)
        cls.driver.implicitly_wait(10)

    @classmethod
    def tearDownClass(cls):
        browser_log = cls.driver.get_log("browser")
        if browser_log:
            print("Browser console:")
            for l in browser_log:
                print(l["message"])
        cls.driver.quit()
        time.sleep(2)
        del os.environ["FREPPLE_TEST"]
        super().tearDownClass()

    @classmethod
    def saveScreenshot(cls, name="screenshot.png"):
        cls.driver.save_screenshot(name)
