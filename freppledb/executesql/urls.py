# SPDX-FileCopyrightText: 2019 Frepple bv
# SPDX-License-Identifier: MIT

from django.urls import path

from freppledb import mode

# Automatically add these URLs when the application is installed
autodiscover = True

if mode == "webserver":
    from . import views

    urlpatterns = [
        path("executesql/", views.ExecuteSQL.as_view(), name="executesql"),
        path("spa/api/executesql/", views.executesql_api, name="spa_executesql"),
    ]
