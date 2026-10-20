from django.contrib.auth.decorators import login_required
from django.http import JsonResponse

from freppledb.common.report import report_classes_for_app


@login_required
def context(request):
    preferences = {}
    reports = {}
    for cls in report_classes_for_app("common"):
        key = cls.getKey(request)
        preferences[key] = request.user.getPreference(key, database=request.database)
        reports[key] = {
            "permissions": cls.spa_permissions(request),
            "model": cls._model_info(cls.model) if hasattr(cls, "_model_info") else None,
        }
    return JsonResponse({"app": "common", "preferences": preferences, "reports": reports})
