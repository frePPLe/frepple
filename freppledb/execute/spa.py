# SPA frontend descriptor for the execute app.
# Aggregated by freppledb.common.spa_views.get_spa_apps(); the shell loads
# the entry dynamically, so common never names individual apps.
SPA_ENTRY = "/static/execute/spa/router.js"
SPA_ORDER = 400


def execute_payload(request):
    """Task launcher payload, owned by the execute app.

    Lives here (not in common) so common/spa_views.py stays a thin
    dispatcher. The shell API shape is unchanged.
    """
    from freppledb.execute.views import TaskReport

    def serialize(commands):
        out = []
        for item in commands:
            cmd = item["command"]
            title = getattr(cmd, "title", None) or cmd.name
            out.append(
                {
                    "name": cmd.name,
                    "title": str(title),
                    "help_url": getattr(cmd, "help_url", "") or "",
                    "collapsed": bool(item.get("options", {}).get("collapsed", True)),
                    "html": str(item.get("html") or ""),
                }
            )
        return out

    ctx = TaskReport.extra_context(request)
    payload = {
        "column1": serialize(ctx.get("commandlist1", [])),
        "column2": serialize(ctx.get("commandlist2", [])),
    }
    try:
        from freppledb.common.templatetags import get_model_dependencies

        payload["models"] = get_model_dependencies()
    except Exception:
        payload["models"] = {}
    return payload
