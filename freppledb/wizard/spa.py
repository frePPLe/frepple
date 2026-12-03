from django.contrib.auth.decorators import login_required
from django.http import JsonResponse

from freppledb.common.report import report_classes_for_app


@login_required
def context(request):
    preferences = {}
    reports = {}
    for cls in report_classes_for_app("wizard"):
        key = cls.getKey(request)
        preferences[key] = request.user.getPreference(key, database=request.database)
        reports[key] = {
            "permissions": cls.spa_permissions(request),
            "model": cls._model_info(cls.model) if hasattr(cls, "_model_info") else None,
        }
    return JsonResponse({"app": "wizard", "preferences": preferences, "reports": reports})


def wizard_payload(request, mode=None):
    """Payload for the wizard load screen."""
    from freppledb.wizard.views import getWizardSteps

    steps = getWizardSteps(request, mode)
    return {
        "mode": mode,
        "currentstep": int(request.GET.get("currentstep", 0)),
        "wizard": steps or {},
    }


# SPA frontend descriptor for the wizard app.
SPA_ENTRY = "/static/wizard/spa/router.js"
SPA_ORDER = 450
