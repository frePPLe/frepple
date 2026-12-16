#
# Copyright (C) 2026 by frePPLe bv
#
# SPA app discovery by convention: an installed freppledb.* app
# participates when it ships a built frontend entry at
# ``static/<label>/spa/main.js``. No per-app registry, no spa.py.
#

import importlib
import logging

from django.conf import settings


logger = logging.getLogger(__name__)


def _static_url():
    try:
        return str(getattr(settings, "STATIC_URL", "/static/") or "/static/")
    except Exception:
        return "/static/"


def _entry_exists(label):
    """Whether the built SPA entry for the app label exists."""
    rel = "%s/spa/main.js" % label
    try:
        from django.contrib.staticfiles import finders as _finders

        if _finders.find(rel):
            return True
    except Exception:
        pass
    if getattr(settings, "DEBUG", False):
        # Vite dev server: no built file on disk, but the source entry
        # existing means the app will be servable in dev.
        try:
            from pathlib import Path

            for base in Path(__file__).resolve().parents[2:3]:
                candidate = base / ("freppledb/%s/frontend/src/main.js" % label)
                if candidate.exists():
                    return True
        except Exception:
            pass
    return False


def _style_exists(label):
    rel = "%s/spa/style.css" % label
    try:
        from django.contrib.staticfiles import finders as _finders

        return bool(_finders.find(rel))
    except Exception:
        return True


def get_spa_apps(request=None):
    """Advertised SPA apps, derived from built frontend entries.

    New apps are discovered automatically: install the Django app and
    ship ``static/<label>/spa/main.js``. Order and visibility live in
    the frontend (``main.js`` exports ``order``; the shell hides
    superuser-only routes); the only server-side gate kept here is
    executesql, which is never advertised to non-superusers.
    """
    installed = set(getattr(settings, "INSTALLED_APPS", []))
    static_url = _static_url()
    if not static_url.endswith("/"):
        static_url += "/"
    apps = []
    for django_app in sorted(installed):
        if not django_app.startswith("freppledb."):
            continue
        label = django_app.rsplit(".", 1)[-1]
        if label == "common":
            # Common routes are statically imported by the shell.
            continue
        if not _entry_exists(label):
            continue
        apps.append(
            {
                "label": label,
                "django_app": django_app,
                "entry": "%s%s/spa/main.js" % (static_url, label),
                "has_style": _style_exists(label),
            }
        )
    if request is not None:
        try:
            user = getattr(request, "user", None)
            if not bool(getattr(user, "is_superuser", False)):
                apps = [a for a in apps if a["label"] != "executesql"]
        except Exception:
            pass
    apps.sort(key=lambda a: a["label"])
    return apps


def get_app_context(request):
    """Per-scenario context contributed by each installed app.

    Convention: an app opts in by shipping ``freppledb.<label>.spa`` with
    a ``get_context(request)`` function returning a JSON-serializable dict
    for the scenario ``request.database`` points at. Results are keyed by
    app label (e.g. ``{"odoo": {...}}``) and bundled into the bootstrap
    and per-scenario payloads, so the shell prefetches them once at boot.
    A failing app is skipped so it can never break the shell payload.
    """
    installed = set(getattr(settings, "INSTALLED_APPS", []))
    out = {}
    for django_app in sorted(installed):
        if not django_app.startswith("freppledb."):
            continue
        label = django_app.rsplit(".", 1)[-1]
        if label == "common":
            continue
        try:
            mod = importlib.import_module("%s.spa" % django_app)
        except ImportError:
            continue
        except Exception:
            logger.warning(
                "get_app_context: failed to import %s.spa", django_app,
                exc_info=True,
            )
            continue
        get_context = getattr(mod, "get_context", None)
        if not callable(get_context):
            continue
        try:
            ctx = get_context(request)
        except Exception:
            logger.warning(
                "get_app_context: %s.spa.get_context failed", django_app,
                exc_info=True,
            )
            continue
        if isinstance(ctx, dict):
            out[label] = ctx
    return out
