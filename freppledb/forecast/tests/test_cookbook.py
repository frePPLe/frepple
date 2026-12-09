#
# Copyright (C) 2023 by frePPLe bv
#
# All information contained herein is, and remains the property of frePPLe.
# You are allowed to use and modify the source code, as long as the software is used
# within your company.
# You are not allowed to distribute the software, either in the form of source code
# or in the form of compiled binaries.
#

import unittest

from django.conf import settings
from django.core import management

from freppledb.execute.tests import cookbooktest


class cookbook_forecast(cookbooktest):
    @unittest.skipUnless(
        "freppledb.forecast" in settings.INSTALLED_APPS, "App not activated"
    )
    def test_forecast_netting(self):
        self.loadExcel(
            settings.FREPPLE_HOME,
            "..",
            "doc",
            "examples",
            "forecasting",
            "forecast-netting.xlsx",
            webservice=True,
        )
        management.call_command(
            "runplan",
            plantype=1,
            constraint="capa,mfg_lt,po_lt",
            env="fcst,supply,nowebservice",
        )
        self.assertOperationplans(
            settings.FREPPLE_HOME,
            "..",
            "doc",
            "examples",
            "forecasting",
            "forecast-netting.expect",
        )

    @unittest.skipUnless(
        "freppledb.forecast" in settings.INSTALLED_APPS, "App not activated"
    )
    def test_middle_out_forecast(self):
        self.loadExcel(
            settings.FREPPLE_HOME,
            "..",
            "doc",
            "examples",
            "forecasting",
            "middle-out-forecast.xlsx",
            webservice=True,
        )
        management.call_command(
            "runplan",
            plantype=1,
            constraint="capa,mfg_lt,po_lt",
            env="fcst,supply,nowebservice",
        )
        self.assertOperationplans(
            settings.FREPPLE_HOME,
            "..",
            "doc",
            "examples",
            "forecasting",
            "middle-out-forecast.expect",
        )

    @unittest.skipUnless(
        "freppledb.forecast" in settings.INSTALLED_APPS, "App not activated"
    )
    def test_forecast_method(self):
        # Expected results are different between Community and Enterprise Edition
        # because the Enterprise Edition uses the distribution solver.
        self.loadExcel(
            settings.FREPPLE_HOME,
            "..",
            "doc",
            "examples",
            "forecasting",
            "forecast-method.xlsx",
            webservice=True,
        )
        management.call_command(
            "runplan",
            plantype=1,
            constraint="capa,mfg_lt,po_lt",
            env="fcst,supply,nowebservice",
        )
        self.assertOperationplans(
            settings.FREPPLE_HOME,
            "..",
            "doc",
            "examples",
            "forecasting",
            "forecast-method.expect",
        )

    @unittest.skip("Temporarily disabled - intermittent failures")
    def test_forecast_with_missing_data(self):
        self.loadExcel(
            settings.FREPPLE_HOME,
            "..",
            "doc",
            "examples",
            "forecasting",
            "forecast-with-missing-data.xlsx",
            webservice=True,
        )
        management.call_command(
            "runplan",
            plantype=1,
            constraint="capa,mfg_lt,po_lt",
            env="fcst,supply,nowebservice",
        )
        self.assertOperationplans(
            settings.FREPPLE_HOME,
            "..",
            "doc",
            "examples",
            "forecasting",
            "forecast-with-missing-data.expect",
        )
