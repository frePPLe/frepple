# SPDX-FileCopyrightText: 2023 frePPLe bv
# SPDX-License-Identifier: MIT

from django.urls import path

from freppledb import mode

autodiscover = True

if mode == "service":
    from . import services

    svcpatterns = [
        path("stop/", services.StopService.as_asgi()),
        path("stop/force/", services.StopService.as_asgi()),  # No difference
        path("ping/", services.PingService.as_asgi()),
    ]
