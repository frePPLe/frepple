# SPDX-FileCopyrightText: 2024 frePPLe bv
# SPDX-License-Identifier: MIT

from django.conf import settings
from django.urls import path, include
from django.views.generic.base import RedirectView

from freppledb import mode

from .views import login

autodiscover = True

if mode == "webserver":

    if "allauth" in settings.INSTALLED_APPS:
        urlpatterns = [
            path("data/logout/", RedirectView.as_view(url="/accounts/logout/")),
            path("data/login/", login, name="user_login"),
            path("accounts/", include("allauth.urls")),
        ]
