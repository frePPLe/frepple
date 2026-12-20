# SPDX-FileCopyrightText: 2023 frePPLe bv
# SPDX-License-Identifier: MIT

from django.utils.translation import gettext_lazy as _
from freppledb.menu import menu
from freppledb.forecast.models import Forecast, ForecastPlan, Measure
from freppledb.forecast.views import OverviewReport, ForecastList, MeasureList
from freppledb.input.models import Item, Location, Customer

# Adding reports. We use an index value to keep the same order of the entries in all languages.
menu.addItem(
    "sales",
    "forecast report",
    url="/forecast/",
    report=OverviewReport,
    model=ForecastPlan,
    index=110,
    dependencies=[Forecast],
)
menu.addItem(
    "sales",
    "forecast editor",
    url="/forecast/editor/",
    label=_("Forecast editor"),
    index=111,
    permission="auth.view_forecast_report",
    dependencies=[Forecast],
)
menu.addItem(
    "sales",
    "forecast",
    url="/data/forecast/forecast/",
    report=ForecastList,
    index=1210,
    model=Forecast,
    dependencies=[Item, Location, Customer],
)
menu.addItem(
    "sales",
    "measure",
    url="/data/forecast/measure/",
    report=MeasureList,
    index=1220,
    model=Measure,
    dependencies=[Item, Location, Customer],
    admin=True,
)
