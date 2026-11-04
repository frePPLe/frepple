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

The SPA is served as a single minimal HTML document that boots the Vue 3
application. All state the shell needs (user, scenario, theme, language,
menu, time-bucket horizon, C++ webservice context, unread messages) is
provided by the JSON bootstrap endpoint so the backend stays a pure data
provider.
"""

from django.conf import settings
from django.contrib import messages as django_messages
from django.contrib.auth.decorators import login_required
from django.db import DEFAULT_DB_ALIAS
from django.http import HttpResponseNotAllowed, HttpResponseRedirect, JsonResponse
from django.shortcuts import render
from django.utils.translation import gettext_lazy as _

import json

from freppledb import __version__, edition
from freppledb.common.dashboard import Dashboard
from freppledb.common.models import Bucket, Notification, User
from freppledb.common.spamenus import (
    MENU_VERSION_HEADER,
    build_menu_data,
    get_menu_version,
)
from freppledb.webservice.utils import getWebServiceContext


def _user_payload(request):
    u = request.user
    avatar = ""
    try:
        if getattr(u, "avatar", None):
            avatar = u.avatar.url
    except Exception:
        avatar = ""
    return {
        "id": u.id,
        "username": u.username,
        "first_name": u.first_name or "",
        "last_name": u.last_name or "",
        "email": u.email or "",
        "avatar": avatar,
        "is_staff": bool(u.is_staff),
        "is_superuser": bool(getattr(u, "is_superuser", False)),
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
    try:
        return [{"code": code, "name": name} for code, name in User.languageList]
    except Exception:
        return [{"code": code, "name": name} for code, name in settings.LANGUAGES]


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
                u.horizonstart.isoformat() if getattr(u, "horizonstart", None) else None
            ),
            "horizonend": (
                u.horizonend.isoformat() if getattr(u, "horizonend", None) else None
            ),
            "horizontype": bool(getattr(u, "horizontype", False)),
            "horizonbefore": getattr(u, "horizonbefore", None),
            "horizonlength": getattr(u, "horizonlength", None),
            "horizonunit": getattr(u, "horizonunit", "day"),
        },
    }


def _preferences_payload(request):
    """All report preference documents for the current user and database.

    Returns a mapping of report key -> preference document, merging global
    (user is null) preferences with the personal ones of the user.
    """
    from freppledb.common.models import UserPreference

    db = getattr(request, "database", DEFAULT_DB_ALIAS)
    u = request.user
    prefs = {}
    # Global preferences first.
    for p in UserPreference.objects.using(db).filter(user__isnull=True):
        prefs[p.property] = dict(p.value) if isinstance(p.value, dict) else (p.value or {})
    # User-specific override.
    for p in UserPreference.objects.using(db).filter(user=u):
        if p.property in prefs and isinstance(prefs[p.property], dict) and isinstance(p.value, dict):
            prefs[p.property].update(p.value)
        else:
            prefs[p.property] = dict(p.value) if isinstance(p.value, dict) else (p.value or {})
    return prefs


@login_required
def bootstrap_view(request):
    """Everything the SPA shell needs on first load / scenario switch."""
    db = getattr(request, "database", DEFAULT_DB_ALIAS)
    payload = {
        "user": _user_payload(request),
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
        "preferences": _preferences_payload(request),
    }
    response = JsonResponse(payload)
    response[MENU_VERSION_HEADER] = str(payload["menu_version"])
    return response


def _widget_attr(w, name, default=""):
    """Read a widget attribute, calling it when it is a method (templates do)."""
    value = getattr(w, name, default)
    if callable(value):
        try:
            value = value()
        except TypeError:
            value = default
    return default if value is None else value


def _widget_payload(request, w):
    """Serialize one dashboard widget for the Vue cockpit."""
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
    """Dashboard layout for the Vue cockpit.

    GET  -> rows/cols/widgets plus the hidden widgets for the "customize"
            picker and the currency used by the charts.
    POST -> persist a reordered/edited layout back to the user preference.
    """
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
            "freppledb.common.cockpit", normalized, database=request.database
        )
        return JsonResponse({"ok": True})

    if request.method != "GET":
        return HttpResponseNotAllowed(["GET", "POST"])

    rows, hidden = Dashboard.getLayout(request)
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
            {"name": k, "title": str(getattr(v, "title", k))}
            for k, v in hidden.items()
        ],
        "currency": settings.CURRENCY,
    }
    return JsonResponse(payload)


@login_required
def execute_view(request):
    """Launch-task commands for the Vue execute screen.

    The management-command forms are trusted, server-rendered HTML fragments;
    the SPA injects them and runs their inline scripts, mirroring the legacy
    template. Only commands the user is allowed to run are returned (their
    getHTML() yields an empty string otherwise).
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
    return JsonResponse(
        {
            "column1": serialize(ctx.get("commandlist1", [])),
            "column2": serialize(ctx.get("commandlist2", [])),
        }
    )


@login_required
def executesql_view(request):
    """Saved SQL console state for the Vue execute-sql screen (superusers)."""
    if not request.user.is_superuser:
        return JsonResponse({"error": "forbidden"}, status=403)
    prefs = (
        request.user.getPreference("executesql.executesql", database=request.database)
        or {}
    )
    return JsonResponse(
        {
            "sql": prefs.get("sql", "") or "",
            "height": prefs.get("height") or None,
        }
    )


@login_required
def apps_view(request):
    """Installed/installable extension apps for the Vue apps screen."""
    from freppledb.common.views import AppsView

    return JsonResponse(
        {
            "title": str(_("apps")),
            "edition": "%s %s" % (edition, __version__),
            "superuser": bool(request.user.is_superuser),
            "apps": AppsView.build_app_list(),
        }
    )


@login_required
def reportmanager_view(request):
    """Saved SQL report fields for the Vue report-manager editor."""
    from freppledb.reportmanager.models import SQLReport

    rid = request.GET.get("id")
    report = None
    if rid:
        try:
            m = SQLReport.objects.using(request.database).get(pk=rid)
        except (SQLReport.DoesNotExist, ValueError):
            return JsonResponse({"error": "not found"}, status=404)
        report = {
            "id": m.id,
            "name": m.name,
            "description": m.description or "",
            "public": bool(m.public),
            "sql": m.sql or "",
            "user": (
                {"id": m.user.id, "username": m.user.username} if m.user else None
            ),
        }
    can_edit = request.user.has_perm(
        "reportmanager.add_sqlreport"
    ) or request.user.has_perm("reportmanager.change_sqlreport")
    return JsonResponse({"report": report, "can_edit": bool(can_edit)})


@login_required
def inbox_view(request):
    """Messages for the Vue inbox screen."""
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
                    attachment.url if attachment and getattr(attachment, "name", "") else None
                ),
                "attachment_name": (
                    attachment.name if attachment and getattr(attachment, "name", "") else None
                ),
                "username": user.username if user else "",
                "full_name": user.get_full_name() if user else "",
                "avatar": avatar,
                "lastmodified": c.lastmodified.isoformat() if c else None,
            }
        )

    return JsonResponse(
        {
            "unread": unread,
            "empty": empty,
            "page": page.number,
            "num_pages": paginator.num_pages,
            "has_previous": page.has_previous(),
            "has_next": page.has_next(),
            "previous_page_number": page.previous_page_number()
            if page.has_previous()
            else 1,
            "next_page_number": page.next_page_number()
            if page.has_next()
            else paginator.num_pages,
            "page_range": list(paginator.page_range),
            "messages": messages_payload,
        }
    )


def shell_view(request, subpath=None):
    """Serve the minimal SPA document; Vue Router renders the actual screen."""
    db = getattr(request, "database", DEFAULT_DB_ALIAS)
    return render(
        request,
        "spa/shell.html",
        {
            "theme": getattr(request, "theme", settings.DEFAULT_THEME),
            "shell_base": f"{getattr(request, 'prefix', '') or ''}",
            "debug": bool(settings.DEBUG),
            "version": __version__,
            "menu_version": get_menu_version(db),
        },
    )


def spa_redirect_view(request, subpath=None):
    """Redirect old /spa/* URLs to the same path without the prefix."""
    prefix = getattr(request, "prefix", "") or ""
    target = "%s/%s" % (prefix, (subpath or "").lstrip("/"))
    qs = request.META.get("QUERY_STRING", "")
    if qs:
        target += "?%s" % qs
    return HttpResponseRedirect(target)
