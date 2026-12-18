#
# Copyright (C) 2026 by frePPLe bv
#
# Permission is hereby granted, free of charge, to any person obtaining
# a copy of this software and associated documentation files (the
# "Software"), to deal in the Software without restriction, including
# without limitation the rights to use, copy, modify, merge, publish,
# distribute, sublicense, and/or sell copies of the Software, and to
# permit persons to whom the Software is furnished to do so, subject to
# the following conditions:
#
# The above copyright notice and this permission notice shall be
# included in all copies or substantial portions of the Software.
#
# THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
# EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
# MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
# NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
# LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
# OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
# WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
#

"""
SPA shell views.
"""

from django.conf import settings
from django.contrib import messages as django_messages
from django.contrib.auth.decorators import login_required
from django.contrib.admin.views.decorators import staff_member_required
from django.db import DEFAULT_DB_ALIAS
from django.http import HttpResponseNotAllowed, HttpResponseRedirect, JsonResponse
from django.shortcuts import render
from django.utils.translation import gettext_lazy as _

import json
import logging

logger = logging.getLogger(__name__)

from freppledb import __version__, edition
from freppledb.common.dashboard import Dashboard
from freppledb.common.models import Bucket, Notification, User
from freppledb.common.spamenus import (
    MENU_VERSION_HEADER,
    build_menu_data,
    get_menu_version,
    menu_sync_payload,
)
from freppledb.common.preferences_sync import (
    cache_preference_document,
    preference_sync_payload,
    remember_preferences,
)
from freppledb.common.spa_apps import get_app_context, get_spa_apps
from freppledb.common.spa_breadcrumbs import (
    breadcrumbs_for_request,
    breadcrumbs_json_for_request,
    store_breadcrumbs,
)
from freppledb.webservice.utils import getWebServiceContext

COCKPIT_PREFERENCE_KEY = "freppledb.common.cockpit"


def _user_payload(request):
    u = request.user
    avatar = ""
    try:
        if getattr(u, "avatar", None):
            avatar = u.avatar.url
    except Exception:
        avatar = ""
    try:
        permissions = sorted(u.get_all_permissions()) if u.is_authenticated else []
    except Exception:
        permissions = []
    return {
        "id": u.id,
        "username": u.username,
        "first_name": u.first_name or "",
        "last_name": u.last_name or "",
        "email": u.email or "",
        "avatar": avatar,
        "is_staff": bool(u.is_staff),
        "is_superuser": bool(getattr(u, "is_superuser", False)),
        "permissions": permissions,
        "language": getattr(u, "language", "auto"),
        "theme": getattr(u, "theme", settings.DEFAULT_THEME),
        "pagesize": getattr(u, "pagesize", settings.DEFAULT_PAGESIZE),
        "default_scenario": getattr(u, "default_scenario", None),
    }


def _scenario_payload(request):
    scenarios = []
    try:
        for sc in request.user.scenarios.all():
            scenarios.append(
                {
                    "name": sc.name,
                    "tag": sc.tag,
                    "description": sc.description or sc.name,
                    "help_url": sc.help_url or "",
                }
            )
    except Exception:
        pass

    current = {}
    sc = getattr(request, "scenario", None)
    if sc is not None:
        current = {
            "name": sc.name,
            "tag": sc.tag,
            "description": sc.description or sc.name,
            "help_url": sc.help_url or "",
        }
    return {"current": current, "available": scenarios}


def _languages():
    return [{"code": code, "name": name} for code, name in User.languageList]


def _unread_messages(request):
    try:
        return (
            Notification.objects.using(request.database or DEFAULT_DB_ALIAS)
            .filter(user_id=request.user.id, status="U")
            .count()
        )
    except Exception:
        return 0


def _webservice_payload(request):
    try:
        ctx = getWebServiceContext(request)
    except Exception:
        return {"proxied": True, "port": None, "token": None}
    return {
        "proxied": bool(ctx.get("proxied")),
        "port": ctx.get("port"),
        "token": ctx.get("token"),
        "database": request.database,
    }


def _flash_messages(request):
    out = []
    try:
        for m in django_messages.get_messages(request):
            out.append({"level": m.level_tag, "message": str(m)})
    except Exception:
        pass
    return out


def _horizon_payload(request):
    db = getattr(request, "database", DEFAULT_DB_ALIAS)
    u = request.user
    try:
        buckets = list(
            Bucket.objects.using(db).order_by("-level").values_list("name", flat=True)
        )
    except Exception:
        buckets = []
    return {
        "buckets": buckets,
        "user": {
            "horizonbuckets": getattr(u, "horizonbuckets", None),
            "horizonstart": (
                u.horizonstart.date().isoformat()
                if getattr(u, "horizonstart", None)
                else None
            ),
            "horizonend": (
                u.horizonend.date().isoformat()
                if getattr(u, "horizonend", None)
                else None
            ),
            "horizontype": bool(getattr(u, "horizontype", False)),
            "horizonbefore": getattr(u, "horizonbefore", None),
            "horizonlength": getattr(u, "horizonlength", None),
            "horizonunit": getattr(u, "horizonunit", "day"),
        },
    }


def _preferences_payload(request):
    from freppledb.common.models import UserPreference

    db = getattr(request, "database", DEFAULT_DB_ALIAS)
    u = request.user
    prefs = {}
    for p in UserPreference.objects.using(db).filter(user__isnull=True):
        prefs[p.property] = (
            dict(p.value) if isinstance(p.value, dict) else (p.value or {})
        )
    for p in UserPreference.objects.using(db).filter(user=u):
        if (
            p.property in prefs
            and isinstance(prefs[p.property], dict)
            and isinstance(p.value, dict)
        ):
            prefs[p.property].update(p.value)
        else:
            prefs[p.property] = (
                dict(p.value) if isinstance(p.value, dict) else (p.value or {})
            )
    return prefs


# SPA frontends are contributed by each Django app by convention: the app
# ships a built entry at ``static/<label>/spa/main.js`` (see
# ``freppledb/common/spa_apps.py``). The shell dynamically imports the
# entry to register the app's routes. Common never names individual apps.


def bootstrap_view(request):
    db = getattr(request, "database", DEFAULT_DB_ALIAS)
    user = getattr(request, "user", None)
    authenticated = bool(user and user.is_authenticated)
    if not authenticated:
        payload = {
            "user": {
                "id": None,
                "username": "",
                "first_name": "",
                "last_name": "",
                "email": "",
                "avatar": "",
                "is_staff": False,
                "is_superuser": False,
                "is_authenticated": False,
                "permissions": [],
                "language": "auto",
                "theme": getattr(request, "theme", settings.DEFAULT_THEME),
                "pagesize": getattr(request, "pagesize", settings.DEFAULT_PAGESIZE),
                "default_scenario": None,
            },
            "scenario": {"current": {}, "available": []},
            "ui": {
                "theme": getattr(request, "theme", settings.DEFAULT_THEME),
                "themes": list(settings.THEMES),
                "language": getattr(request, "LANGUAGE_CODE", settings.LANGUAGE_CODE),
                "languages": _languages(),
                "version": __version__,
                "branding": settings.BRANDING,
                "dateformat": getattr(settings, "DATE_FORMAT_JS", "yy-mm-dd"),
                "datetimeformat": getattr(
                    settings, "DATETIME_FORMAT_JS", "yy-mm-dd HH:MM:SS"
                ),
                "pagesize": getattr(request, "pagesize", settings.DEFAULT_PAGESIZE),
                "debug": bool(settings.DEBUG),
                "debug_js": bool(getattr(request, "debug_js", False)),
            },
            "menu": [],
            "menu_version": get_menu_version(db),
            "prefix": getattr(request, "prefix", "") or "",
            "database": db,
            "webservice": {
                "proxied": True,
                "port": None,
                "token": None,
                "database": db,
            },
            "horizon": {"buckets": [], "user": {}},
            "unread_messages": 0,
            "messages": _flash_messages(request),
            "preferences": {},
            "preferences_versions": {},
            "spa_apps": [],
            "app_context": {},
            "breadcrumbs": [],
            "public": True,
        }
        response = JsonResponse(payload)
        response[MENU_VERSION_HEADER] = str(payload["menu_version"])
        return response

    preferences = _preferences_payload(request)
    payload = {
        "user": {**_user_payload(request), "is_authenticated": True},
        "scenario": _scenario_payload(request),
        "ui": {
            "theme": getattr(request, "theme", settings.DEFAULT_THEME),
            "themes": list(settings.THEMES),
            "language": getattr(request, "LANGUAGE_CODE", settings.LANGUAGE_CODE),
            "languages": _languages(),
            "version": __version__,
            "branding": settings.BRANDING,
            "dateformat": getattr(settings, "DATE_FORMAT_JS", "yy-mm-dd"),
            "datetimeformat": getattr(
                settings, "DATETIME_FORMAT_JS", "yy-mm-dd HH:MM:SS"
            ),
            "pagesize": getattr(request, "pagesize", settings.DEFAULT_PAGESIZE),
            "debug": bool(settings.DEBUG),
            "debug_js": bool(getattr(request, "debug_js", False)),
        },
        "menu": build_menu_data(request),
        "menu_version": get_menu_version(db),
        "prefix": getattr(request, "prefix", "") or "",
        "database": db,
        "webservice": _webservice_payload(request),
        "horizon": _horizon_payload(request),
        "unread_messages": _unread_messages(request),
        "messages": _flash_messages(request),
        "preferences": preferences,
        "preferences_versions": remember_preferences(request, preferences),
        "spa_apps": get_spa_apps(request),
        "app_context": get_app_context(request),
        "breadcrumbs": breadcrumbs_for_request(request),
        "public": False,
    }
    response = JsonResponse(payload)
    response[MENU_VERSION_HEADER] = str(payload["menu_version"])
    return response


def _widget_attr(w, name, default=""):
    value = getattr(w, name, default)
    if callable(value):
        try:
            value = value()
        except TypeError:
            value = default
    return default if value is None else value


def _widget_payload(request, w):
    prefix = getattr(request, "prefix", "") or ""
    title = str(w.title) if getattr(w, "title", None) is not None else ""
    args = str(_widget_attr(w, "args"))
    url = _widget_attr(w, "url", None)
    html = ""
    if not w.asynchronous:
        try:
            html = str(w.render(request))
        except Exception:
            html = ""
    widget_url = "%s/widget/%s/%s" % (prefix, w.name, args)
    export_url = None
    if url:
        url = str(url)
        export_url = "%s%s%s" % (
            prefix,
            url,
            "&format=spreadsheet" if "?" in url else "?format=spreadsheet",
        )
    return {
        "name": w.name,
        "title": title,
        "tooltip": str(_widget_attr(w, "tooltip") or title),
        "size": str(_widget_attr(w, "size", "md")),
        "url": ("%s%s" % (prefix, url)) if url else None,
        "exporturl": bool(getattr(w, "exporturl", False)),
        "export_url": export_url,
        "asynchronous": bool(w.asynchronous),
        "repeat": bool(getattr(w, "repeat", False)),
        "args": args,
        "javascript": str(_widget_attr(w, "javascript")),
        "javascript_before_repeat": str(_widget_attr(w, "javascript_before_repeat")),
        "javascript_after_repeat": str(_widget_attr(w, "javascript_after_repeat")),
        "linebreak": bool(getattr(w, "linebreak", False)),
        "options": getattr(w, "_options", {}) or {},
        "widget_url": widget_url,
        "html": html,
    }


@login_required
def cockpit_view(request):
    if request.method == "POST":
        try:
            body = json.loads(request.body.decode("utf-8") or "{}")
            rows = body.get("rows")
            if not isinstance(rows, list):
                raise ValueError("rows must be a list")
            normalized = []
            for row in rows:
                cols = []
                for col in row.get("cols", []):
                    widgets = []
                    for wid in col.get("widgets", []):
                        if isinstance(wid, list) and len(wid) == 2:
                            widgets.append([wid[0], wid[1] or {}])
                        else:
                            widgets.append([wid, {}])
                    cols.append({"width": col.get("width", 12), "widgets": widgets})
                normalized.append({"rowname": row.get("rowname", ""), "cols": cols})
        except Exception:
            return JsonResponse({"error": "invalid layout"}, status=400)
        request.user.setPreference(
            COCKPIT_PREFERENCE_KEY, normalized, database=request.database
        )
        version = cache_preference_document(
            request, COCKPIT_PREFERENCE_KEY, normalized, database=request.database
        )
        return JsonResponse({"ok": True, "preferences_version": version})

    if request.method != "GET":
        return HttpResponseNotAllowed(["GET", "POST"])

    rows, hidden = Dashboard.getLayout(request)
    stored_layout = request.user.getPreference(
        COCKPIT_PREFERENCE_KEY, database=request.database
    )
    payload = {
        "rows": [
            {
                "rowname": r["rowname"],
                "cols": [
                    {
                        "width": c["width"],
                        "widgets": [_widget_payload(request, w) for w in c["widgets"]],
                    }
                    for c in r["cols"]
                ],
            }
            for r in rows
        ],
        "hidden": [
            {"name": k, "title": str(getattr(v, "title", k))} for k, v in hidden.items()
        ],
        "currency": settings.CURRENCY,
    }
    payload.update(
        preference_sync_payload(
            request, COCKPIT_PREFERENCE_KEY, stored_layout, database=request.database
        )
    )
    payload.update(menu_sync_payload(request))
    return JsonResponse(payload)


@login_required
def cockpit_widget_view(request):
    """Definition of one widget, used when adding it to the cockpit layout.

    The cockpit GET only returns the displayed widgets together with the
    name/title of the hidden ones. Adding a hidden widget needs its full
    definition (size, asynchronous flag, javascript, arguments) without
    waiting for the layout to be persisted first.
    """
    if request.method != "GET":
        return HttpResponseNotAllowed(["GET"])
    name = request.GET.get("name")
    widget = Dashboard.buildList().get(name)
    if not widget or not widget.has_permission(request.user, request.database):
        return JsonResponse({"error": "not found"}, status=404)
    return JsonResponse(_widget_payload(request, widget()))


@login_required
def apps_view(request):
    from freppledb.common.views import AppsView

    payload = {
        "title": str(_("apps")),
        "edition": "%s %s" % (edition, __version__),
        "superuser": bool(request.user.is_superuser),
        "apps": AppsView.build_app_list(),
    }
    payload.update(menu_sync_payload(request))
    return JsonResponse(payload)


@login_required
def inbox_view(request):
    from django.core.paginator import Paginator

    from freppledb.common.models import Follower, Notification

    db = getattr(request, "database", DEFAULT_DB_ALIAS)
    msgs = (
        Notification.objects.using(db)
        .filter(user=request.user)
        .order_by("-id")
        .select_related("comment", "user")
    )
    empty = not msgs.exists()
    if empty and Follower.objects.using(db).filter(user=request.user).exists():
        empty = False
    unread = request.GET.get("unread", "false") != "false"
    if unread:
        msgs = msgs.filter(status="U")
    paginator = Paginator(msgs, getattr(request.user, "pagesize", 100) or 100)
    page = paginator.get_page(request.GET.get("page", 1))

    prefix = getattr(request, "prefix", "") or ""
    messages_payload = []
    for notif in page.object_list:
        c = notif.comment
        attachment = getattr(c, "attachment", None)
        user = c.user if c else None
        avatar = ""
        if user is not None:
            try:
                avatar = user.avatar.url if getattr(user, "avatar", None) else ""
            except Exception:
                avatar = ""
        url = ""
        try:
            url = prefix + c.getURL()
        except Exception:
            url = ""
        messages_payload.append(
            {
                "id": notif.id,
                "status": notif.status,
                "type": c.type if c else "comment",
                "model_name": c.content_type.name if c else "",
                "object_repr": c.object_repr if c else "",
                "url": url,
                "comment": c.comment if c else "",
                "attachment_url": (
                    attachment.url
                    if attachment and getattr(attachment, "name", "")
                    else None
                ),
                "attachment_name": (
                    attachment.name
                    if attachment and getattr(attachment, "name", "")
                    else None
                ),
                "username": user.username if user else "",
                "full_name": user.get_full_name() if user else "",
                "avatar": avatar,
                "lastmodified": c.lastmodified.isoformat() if c else None,
            }
        )

    payload = {
        "unread": unread,
        "empty": empty,
        "page": page.number,
        "num_pages": paginator.num_pages,
        "has_previous": page.has_previous(),
        "has_next": page.has_next(),
        "previous_page_number": (
            page.previous_page_number() if page.has_previous() else 1
        ),
        "next_page_number": (
            page.next_page_number() if page.has_next() else paginator.num_pages
        ),
        "page_range": list(paginator.page_range),
        "messages": messages_payload,
    }
    payload.update(menu_sync_payload(request))
    return JsonResponse(payload)


@login_required
def scenarios_view(request):
    """Per-scenario shell data for every scenario accessible to the user.

    The SPA fetches this once at boot so switching scenario is an in-place
    transition without a full page reload: permissions, preferences, menu,
    apps, per-app context, horizon and webservice context are all
    restored from this cache.

    Only scenarios the user may access are included. Permissions are
    scenario-specific: each scenario database carries its own user, group
    and permission rows, and ``get_all_permissions()`` caches
    database-agnostically, so the perm caches are busted for every
    scenario iteration. Anything less would leak one scenario's
    permissions into another.
    """
    from freppledb.common.utils import get_databases

    orig_db = getattr(request, "database", DEFAULT_DB_ALIAS)
    u = request.user
    try:
        allowed = [sc.name for sc in u.scenarios.all()]
    except Exception:
        logger.exception(
            "scenarios_view: failed to list scenarios for user %s",
            getattr(u, "pk", None),
        )
        allowed = []
    try:
        known = set(get_databases().keys())
        allowed = [name for name in allowed if name in known]
    except Exception:
        logger.warning("scenarios_view: failed to list databases", exc_info=True)

    out = {}
    try:
        for name in allowed:
            try:
                u.switchDatabase(name)
            except Exception:
                logger.warning(
                    "scenarios_view: switching user %s to scenario %s failed",
                    getattr(u, "pk", None),
                    name,
                    exc_info=True,
                )
                continue
            # Bust the database-agnostic permission caches before
            # collecting this scenario's rights.
            for attr in [a for a in vars(u) if "perm_cache" in a]:
                try:
                    delattr(u, attr)
                except Exception:
                    pass
            request.database = name
            try:
                theme = getattr(u, "theme", settings.DEFAULT_THEME)
                try:
                    theme = (getattr(u, "scenario_themes", None) or {}).get(name, theme)
                except Exception:
                    pass
                if not theme or theme not in settings.THEMES:
                    theme = settings.DEFAULT_THEME
                scenario_preferences = _preferences_payload(request)
                scenario_prefix = "" if name == DEFAULT_DB_ALIAS else "/%s" % name
                out[name] = {
                    "database": name,
                    "prefix": scenario_prefix,
                    "user": _user_payload(request),
                    "preferences": scenario_preferences,
                    "preferences_versions": remember_preferences(
                        request, scenario_preferences, database=name
                    ),
                    "horizon": _horizon_payload(request),
                    "menu": build_menu_data(request),
                    "menu_version": get_menu_version(name),
                    "spa_apps": get_spa_apps(request),
                    "app_context": get_app_context(request),
                    "breadcrumbs": breadcrumbs_for_request(request, scenario_prefix),
                    "webservice": _webservice_payload(request),
                    "theme": theme,
                }
            except Exception:
                logger.exception(
                    "scenarios_view: failed to build shell payload for scenario %s",
                    name,
                )
                continue
    finally:
        request.database = orig_db
        try:
            u.switchDatabase(orig_db)
        except Exception:
            logger.warning(
                "scenarios_view: failed to restore user %s to database %s",
                getattr(u, "pk", None),
                orig_db,
                exc_info=True,
            )
        for attr in [a for a in vars(u) if "perm_cache" in a]:
            try:
                delattr(u, attr)
            except Exception:
                logger.warning(
                    "scenarios_view: failed to clear permission cache %s",
                    attr,
                    exc_info=True,
                )

    return JsonResponse({"scenarios": out})


@login_required
def breadcrumbs_view(request):
    """
    Persist the SPA breadcrumb trail in the Django session.

    The legacy pages already keep their trail in
    ``session["crumbs"][prefix]`` (see common/templatetags.py), shared
    across tabs and surviving refreshes. The SPA mirrors every trail
    change here (full-trail replace, last-writer-wins) so a reload or a
    new tab seeds the same trail the legacy UI would have shown.
    Accepts a JSON body ``{"breadcrumbs": [...]}`` or, for the
    ``navigator.sendBeacon`` flush on pagehide, a form field ``data``
    containing that JSON.
    """
    if request.method != "POST":
        return JsonResponse({"error": "Method not allowed"}, status=405)
    data = {}
    try:
        raw = request.POST.get("data") if hasattr(request, "POST") else None
        if raw:
            data = json.loads(raw)
        elif request.body:
            data = json.loads(request.body.decode("utf-8") or "{}")
    except Exception:
        return JsonResponse({"error": "Invalid JSON"}, status=400)
    crumbs = data.get("breadcrumbs") if isinstance(data, dict) else None
    prefix = getattr(request, "prefix", "") or ""
    session = getattr(request, "session", None)
    if session is None:
        return JsonResponse({"breadcrumbs": []})
    payload = store_breadcrumbs(
        session, prefix, crumbs if isinstance(crumbs, list) else []
    )
    try:
        session.modified = True
    except Exception:
        pass
    return JsonResponse({"breadcrumbs": payload})


@staff_member_required
def shell_view(request, subpath=None):
    db = getattr(request, "database", DEFAULT_DB_ALIAS)
    return render(
        request,
        "spa/shell.html",
        {
            "theme": getattr(request, "theme", settings.DEFAULT_THEME),
            "shell_base": f"{getattr(request, 'prefix', '') or ''}",
            "debug": bool(settings.DEBUG),
            "version": __version__,
            "branding": settings.BRANDING,
            "breadcrumbs_json": breadcrumbs_json_for_request(request),
            "menu_version": get_menu_version(db),
            "public_shell": False,
        },
    )


def public_shell_view(request, subpath=None):
    db = getattr(request, "database", DEFAULT_DB_ALIAS)
    return render(
        request,
        "spa/shell.html",
        {
            "theme": getattr(request, "theme", settings.DEFAULT_THEME),
            "shell_base": f"{getattr(request, 'prefix', '') or ''}",
            "debug": bool(settings.DEBUG),
            "version": __version__,
            "branding": settings.BRANDING,
            "breadcrumbs_json": "[]",
            "menu_version": get_menu_version(db),
            "public_shell": True,
        },
    )


def spa_redirect_view(request, subpath=None):
    prefix = getattr(request, "prefix", "") or ""
    target = "%s/%s" % (prefix, (subpath or "").lstrip("/"))
    qs = request.META.get("QUERY_STRING", "")
    if qs:
        target += "?%s" % qs
    return HttpResponseRedirect(target)
