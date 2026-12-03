#
# Copyright (C) 2019 by frePPLe bv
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

from django.urls import path

from freppledb import mode

# Automatically add these URLs when the application is installed
autodiscover = True

if mode == "webserver":
    from . import views
    from . import spa as spa_views
    views.spa_context = spa_views.context

    urlpatterns = [
        path("spa/api/wizard/context/", views.spa_context, name="wizard_spa_context"),
        path("spa/api/wizard/load/", views.wizard_load_api, name="wizard_load_api"),
        path("spa/api/wizard/load/<str:mode>/", views.wizard_load_api, name="wizard_load_mode_api"),
        path(r"wizard/quickstart/forecast/", views.QuickStartForecast.as_view()),
        path(r"wizard/quickstart/production/", views.QuickStartProduction.as_view()),
        path(r"wizard/supplypath/", views.CheckSupplyPath),
        path(r"wizard/load/", views.WizardLoad),
        path(r"wizard/load/<str:mode>/", views.WizardLoad),
        path(r"wizard/sendsurveymail/", views.SendSurveyMail.action),
        path(r"wizard/features/", views.FeatureDashboard.as_view()),
    ]
