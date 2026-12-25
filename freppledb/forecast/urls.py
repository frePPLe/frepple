# SPDX-FileCopyrightText: 2023 Frepple bv
# SPDX-License-Identifier: MIT

from django.urls import re_path, path

from freppledb import mode

# Automatically add these URLs when the application is installed
autodiscover = True

if mode == "service":
    from . import services

    svcpatterns = [
        path("forecast/detail/", services.ForecastService.as_asgi()),
        path("flush/manual/", services.FlushService.as_asgi()),
        path("flush/auto/", services.FlushService.as_asgi()),
    ]

else:
    from . import views
    from . import serializers
    from freppledb.common.api.router import rest_api_router

    urlpatterns = [
        # Forecast editor screen
        path("forecast/editor/", views.ForecastEditor.planning),
        path("forecast/editor/<str:item>/", views.ForecastEditor.planning),
        path("forecast/detail/", views.ForecastEditor.detail),
        path("forecast/itemtree/", views.ForecastEditor.itemtree),
        path("forecast/locationtree/", views.ForecastEditor.locationtree),
        path("forecast/customertree/", views.ForecastEditor.customertree),
        path("data/forecast/forecast/", views.ForecastList.as_view()),
        path("data/forecast/measure/", views.MeasureList.as_view()),
        path("forecast/demand/", views.OrderReport.as_view()),
        re_path(
            "forecast/(.+)/$", views.OverviewReport.as_view(), name="forecast_plan"
        ),
        path(r"forecast/", views.OverviewReport.as_view()),
        re_path(
            r"^constraintforecast/(.+)/$",
            views.ConstraintReport.as_view(),
            name="forecast_constraint",
        ),
        re_path(
            r"^supplypath/forecast/(.+)/$",
            views.UpstreamForecastPath.as_view(),
            name="supplypath_forecast",
        ),
        re_path(
            r"^demandpegging/forecast/(.+)/$",
            views.PeggingReport.as_view(),
            name="forecast_plandetail",
        ),
    ]

    rest_api_router.register(
        "forecast", "forecast", serializers.ForecastAPI, serializers.ForecastdetailAPI
    )
    rest_api_router.register(
        "forecast",
        "forecastplan",
        serializers.ForecastPlanAPI,
        serializers.ForecastPlanAPI,
    )
    rest_api_router.register(
        "forecast", "measure", serializers.MeasureAPI, serializers.MeasuredetailAPI
    )
