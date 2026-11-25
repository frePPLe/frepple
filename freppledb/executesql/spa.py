# SPA frontend descriptor for the executesql app.
# Aggregated by freppledb.common.spa_views.get_spa_apps(); the shell loads
# the entry dynamically, so common never names individual apps.
SPA_ENTRY = "/static/executesql/spa/router.js"
SPA_ORDER = 500


def spa_visible_to_user(user):
    # The SQL console is a superuser-only screen.
    return bool(getattr(user, "is_superuser", False))
