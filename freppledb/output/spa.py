from django.contrib.auth.decorators import login_required
from django.http import JsonResponse

from freppledb.common.report import report_classes_for_app, GridReport
from freppledb.output.views.resource import OverviewReport


@login_required
def context(request):
    preferences = {}
    reports = {}
    for cls in report_classes_for_app("output"):
        key = cls.getKey(request)
        preferences[key] = request.user.getPreference(key, database=request.database)
        reports[key] = {
            "permissions": cls.spa_permissions(request),
            "model": cls._model_info(cls.model) if hasattr(cls, "_model_info") else None,
        }
    try:
        OverviewReport.getBuckets(request)
        timebuckets = GridReport._pivot_timebuckets(request)
        horizon = {
            "timebuckets": timebuckets,
            "current_date": getattr(request, "current_date", None),
            "report_startdate": request.report_startdate.isoformat() if getattr(request, "report_startdate", None) else None,
            "report_enddate": request.report_enddate.isoformat() if getattr(request, "report_enddate", None) else None,
            "date_style_with_hours": bool(getattr(request, "DATE_STYLE_WITH_HOURS", False)),
        }
    except Exception:
        horizon = {"timebuckets": [], "current_date": None, "report_startdate": None, "report_enddate": None, "date_style_with_hours": False}
    payload = {"app": "output", "preferences": preferences, "reports": reports, "horizon": horizon}
    return JsonResponse(payload)


# SPA frontend descriptor for the output app.
# Aggregated by freppledb.common.spa_views.get_spa_apps(); the shell loads
# the entry dynamically, so common never names individual apps.
SPA_ENTRY = "/static/output/spa/router.js"
SPA_ORDER = 200
