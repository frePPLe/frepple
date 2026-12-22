# SPDX-FileCopyrightText: 2016 frePPLe bv
# SPDX-License-Identifier: MIT

from django.urls import path

from freppledb import mode

# Automatically add these URLs when the application is installed
autodiscover = True

if mode == "webserver":
    from . import views

    urlpatterns = [
        path("erp/upload/", views.Upload, name="erp_upload"),
        path("odoo/submit/", views.SubmittedFromOdoo, name="odoo_submitted"),
        path("odoo/context/", views.Context, name="odoo_context"),
    ]
