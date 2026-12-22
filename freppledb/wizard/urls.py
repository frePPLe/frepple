# SPDX-FileCopyrightText: 2019 frePPLe bv
# SPDX-License-Identifier: MIT

from django.urls import path

from freppledb import mode

# Automatically add these URLs when the application is installed
autodiscover = True

if mode == "webserver":
    from . import views

    urlpatterns = [
        path("spa/api/wizard/load/", views.wizard_load_api, name="wizard_load_api"),
        path(
            "spa/api/wizard/load/<str:mode>/",
            views.wizard_load_api,
            name="wizard_load_mode_api",
        ),
        path(r"wizard/quickstart/forecast/", views.QuickStartForecast.as_view()),
        path(r"wizard/quickstart/production/", views.QuickStartProduction.as_view()),
        path(r"wizard/supplypath/", views.CheckSupplyPath),
        path(r"wizard/load/", views.WizardLoad),
        path(r"wizard/load/<str:mode>/", views.WizardLoad),
        path(r"wizard/sendsurveymail/", views.SendSurveyMail.action),
        path(r"wizard/features/", views.FeatureDashboard.as_view()),
    ]
