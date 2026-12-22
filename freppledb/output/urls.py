# SPDX-FileCopyrightText: 2007-2013 frePPLe bv
# SPDX-License-Identifier: MIT

from django.urls import path, re_path

from freppledb import mode

# Automatically add these URLs when the application is installed
autodiscover = True

if mode == "webserver":
    import freppledb.output.views.buffer
    import freppledb.output.views.demand
    import freppledb.output.views.problem
    import freppledb.output.views.constraint
    import freppledb.output.views.resource
    import freppledb.output.views.operation
    import freppledb.output.views.pegging

    urlpatterns = [
        re_path(
            r"^buffer/item/(.+)/$",
            freppledb.output.views.buffer.OverviewReport.as_view(),
            name="output_buffer_plandetail_by_item",
        ),
        re_path(
            r"^buffer/(.+)/$",
            freppledb.output.views.buffer.OverviewReport.as_view(),
            name="output_buffer_plandetail",
        ),
        path(
            "buffer/",
            freppledb.output.views.buffer.OverviewReport.as_view(),
            name="output_buffer_plan",
        ),
        path(
            "demand/operationplans/",
            freppledb.output.views.demand.OperationPlans,
            name="output_demand_operationplans",
        ),
        path(
            "demand/",
            freppledb.output.views.demand.OverviewReport.as_view(),
            name="output_demand_plan",
        ),
        re_path(
            r"^resource/(.+)/$",
            freppledb.output.views.resource.OverviewReport.as_view(),
            name="output_resource_plandetail",
        ),
        path(
            "resource/",
            freppledb.output.views.resource.OverviewReport.as_view(),
            name="output_resource_plan",
        ),
        re_path(
            r"^operation/(.+)/$",
            freppledb.output.views.operation.OverviewReport.as_view(),
            name="output_operation_plandetail",
        ),
        path(
            "operation/",
            freppledb.output.views.operation.OverviewReport.as_view(),
            name="output_operation_plan",
        ),
        path(
            "purchase/",
            freppledb.output.views.operation.PurchaseReport.as_view(),
            name="output_purchase",
        ),
        path(
            "distribution/",
            freppledb.output.views.operation.DistributionReport.as_view(),
            name="output_distribution",
        ),
        re_path(
            r"^demandpegging/(.+)/$",
            freppledb.output.views.pegging.ReportByDemand.as_view(),
            name="output_demand_pegging",
        ),
        path(
            "problem/",
            freppledb.output.views.problem.Report.as_view(),
            name="output_problem",
        ),
        path(
            "constraint/",
            freppledb.output.views.constraint.BaseReport.as_view(),
            name="output_constraint",
        ),
        re_path(
            r"^constraintoperation/(.+)/$",
            freppledb.output.views.constraint.ReportByOperation.as_view(),
            name="output_constraint_operation",
        ),
        re_path(
            r"^constraintdemand/(.+)/$",
            freppledb.output.views.constraint.ReportByDemand.as_view(),
            name="output_constraint_demand",
        ),
        re_path(
            r"^constraintbuffer/(.+)/$",
            freppledb.output.views.constraint.ReportByBuffer.as_view(),
            name="output_constraint_buffer",
        ),
        re_path(
            r"^constraintresource/(.+)/$",
            freppledb.output.views.constraint.ReportByResource.as_view(),
            name="output_constraint_resource",
        ),
    ]
