# SPDX-FileCopyrightText: 2017 frePPLe bv
# SPDX-License-Identifier: MIT

from django.urls import path

from freppledb import mode

# Automatically add these URLs when the application is installed
autodiscover = True

if mode == "webserver":
    from . import views

    rlpatterns = [
        # Model list reports, which override standard admin screens
        path("erp/upload/", views.Upload, name="erp_upload")
    ]
