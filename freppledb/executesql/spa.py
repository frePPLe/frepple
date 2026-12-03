# SPA frontend descriptor for the executesql app.
# Aggregated by freppledb.common.spa_views.get_spa_apps(); the shell loads
# the entry dynamically, so common never names individual apps.
SPA_ENTRY = "/static/executesql/spa/router.js"
SPA_ORDER = 500


def spa_visible_to_user(user):
    # The SQL console is a superuser-only screen.
    return bool(getattr(user, "is_superuser", False))


def executesql_payload(request):
    """SQL console payload, owned by the executesql app.

    Lives here (not in common) so common/spa_views.py stays a thin
    dispatcher. Raises PermissionDenied for non-superusers; the
    dispatcher maps it to the 403 response. The shell API shape is
    unchanged.
    """
    from django.core.exceptions import PermissionDenied

    if not request.user.is_superuser:
        raise PermissionDenied
    prefs = (
        request.user.getPreference("executesql.executesql", database=request.database)
        or {}
    )
    return {
        "sql": prefs.get("sql", "") or "",
        "height": prefs.get("height") or None,
    }
