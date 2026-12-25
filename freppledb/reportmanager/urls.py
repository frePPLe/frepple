# SPDX-FileCopyrightText: 2019 Frepple bv
# SPDX-License-Identifier: MIT

from django.urls import path, re_path

from freppledb import mode

# Automatically add these URLs when the application is installed
autodiscover = True

if mode == "webserver":
    from . import views

    urlpatterns = [
        path(
            "reportmanager/schema/",
            views.getSchema,
            name="reportmanager_schema",
        ),
        re_path(
            r"^reportmanager/(.+)/$",
            views.ReportManager.as_view(),
            name="reportmanager_id",
        ),
        path(
            "reportmanager/",
            views.ReportManager.as_view(),
        ),
        path(
            "data/reportmanager/sqlreport/add/",
            views.ReportManager.as_view(),
        ),
        path(
            "data/reportmanager/sqlreport/",
            views.ReportList.as_view(),
        ),
        path(
            "spa/api/reportmanager/",
            views.reportmanager_api,
            name="spa_reportmanager",
        ),
    ]
