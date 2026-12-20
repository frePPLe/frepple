# SPDX-FileCopyrightText: 2023 frePPLe bv
# SPDX-License-Identifier: MIT

from django.apps import AppConfig
from django.conf import settings
from django.core.exceptions import ImproperlyConfigured


class ForecastConfig(AppConfig):
    name = "freppledb.forecast"
    verbose_name = "forecasting"

    def ready(self):
        if "freppledb.webservice" not in settings.INSTALLED_APPS:
            raise ImproperlyConfigured(
                "Missing dependency: freppledb.forecast depends on freppledb.webservice"
            )
