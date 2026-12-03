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

from freppledb import __version__, edition
from freppledb.common.dashboard import Dashboard
from freppledb.common.models import Bucket, Notification, User
from freppledb.common.spamenus import (
    MENU_VERSION_HEADER,
    build_menu_data,
    get_menu_version,
    menu_sync_payload,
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
    from freppledb.common.models import UserPreference

    db = getattr(request, "database", DEFAULT_DB_ALIAS)
    u = request.user
    prefs = {}
    for p in UserPreference.objects.using(db).filter(user__isnull=True):
        prefs[p.property] = dict(p.value) if isinstance(p.value, dict) else (p.value or {})
    for p in UserPreference.objects.using(db).filter(user=u):
        if p.property in prefs and isinstance(prefs[p.property], dict) and isinstance(p.value, dict):
            prefs[p.property].update(p.value)
        else:
            prefs[p.property] = dict(p.value) if isinstance(p.value, dict) else (p.value or {})
    return prefs


# SPA frontends are contributed by each Django app through a ``spa.py``
# descriptor (``SPA_ENTRY`` + ``SPA_ORDER`` next to the app's
# ``frontend/vite.config.js`` ``base`` + ``outDir``). The shell dynamically
# imports the ``entry`` module to register the app's routes. Common never
# names individual apps: get_spa_apps() below aggregates every installed
# app that ships such a descriptor.
def _spa_descriptor(django_app):
    try:
        from importlib import import_module as _import_module

        return _import_module("%s.spa" % django_app)
    except ImportError:
        return None


def _spa_style_exists(entry):
    """Whether the app ships a stylesheet next to its router entry.

    The shell injects ``style.css`` next to each app router; advertising
    the answer avoids a guaranteed-404 probe for apps without styles.
    Fail open (assume present) so unusual static file storages keep
    today's probe-everything behavior.
    """
    try:
        from django.conf import settings as _settings
        from django.contrib.staticfiles import finders as _finders

        base = str(entry or "")
        static_url = str(getattr(_settings, "STATIC_URL", "/static/") or "/static/")
        rel = base[len(static_url) :] if base.startswith(static_url) else base.lstrip("/")
        if not rel.endswith("router.js"):
            return True
        return bool(_finders.find(rel[: -len("router.js")] + "style.css"))
    except Exception:
        return True


def get_spa_apps(request=None):
    """SPA apps the shell should load, filtered by installed Django apps.

    Uninstalled (optional and not enabled) apps have no static files, so
    requesting their ``router.js`` 404s as HTML and dynamic ``import()``
    fails with a MIME-type error. Filtering here prevents the request.
    Per-app visibility (e.g. executesql is superuser-only) is decided by
    the app's own ``spa_visible_to_user`` hook, not here.
    """
    installed = set(getattr(settings, "INSTALLED_APPS", []))
    apps = []
    for django_app in sorted(installed):
        if not django_app.startswith("freppledb."):
            continue
        mod = _spa_descriptor(django_app)
        if mod is None:
            continue
        entry = getattr(mod, "SPA_ENTRY", None)
        if not entry:
            continue
        label = entry.strip("/").split("/")[1] if "/" in entry.strip("/") else django_app.rsplit(".", 1)[-1]
        apps.append(
            {
                "label": label,
                "django_app": getattr(mod, "SPA_DJANGO_APP", django_app),
                "entry": entry,
                "order": getattr(mod, "SPA_ORDER", 0),
                "has_style": _spa_style_exists(entry),
            }
        )
    if request is not None:
        try:
            user = getattr(request, "user", None)
            filtered = []
            for a in apps:
                mod = _spa_descriptor(a["django_app"])
                visible = getattr(mod, "spa_visible_to_user", None) if mod else None
                if visible is None or visible(user):
                    filtered.append(a)
            apps = filtered
        except Exception:
            pass
    apps.sort(key=lambda a: (a["order"], a["label"]))
    return apps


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
            "webservice": {"proxied": True, "port": None, "token": None, "database": db},
            "horizon": {"buckets": [], "user": {}},
            "unread_messages": 0,
            "messages": _flash_messages(request),
            "preferences": {},
            "spa_apps": [],
            "public": True,
        }
        response = JsonResponse(payload)
        response[MENU_VERSION_HEADER] = str(payload["menu_version"])
        return response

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
        "preferences": _preferences_payload(request),
        "spa_apps": get_spa_apps(request),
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
    try:
        repeat_interval = int(
            _widget_attr(
                w,
                "repeat_interval",
                getattr(settings, "DASHBOARD_REFRESH_INTERVAL", 5000),
            )
        )
    except (TypeError, ValueError):
        repeat_interval = 5000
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
        "repeat_interval": repeat_interval,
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
def execute_view(request):
    # Thin dispatcher: the payload is owned by the execute app.
    from freppledb.execute import spa as execute_spa

    payload = execute_spa.execute_payload(request)
    payload.update(menu_sync_payload(request))
    return JsonResponse(payload)


@login_required
def executesql_view(request):
    # Thin dispatcher: the payload is owned by the executesql app.
    from django.core.exceptions import PermissionDenied

    from freppledb.executesql import spa as executesql_spa

    try:
        payload = executesql_spa.executesql_payload(request)
    except PermissionDenied:
        return JsonResponse({"error": "forbidden"}, status=403)
    payload.update(menu_sync_payload(request))
    return JsonResponse(payload)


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
def reportmanager_view(request):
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
    payload = {"report": report, "can_edit": bool(can_edit)}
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

    payload = {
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
    payload.update(menu_sync_payload(request))
    return JsonResponse(payload)


@login_required
def preferences_view(request):
    """JSON preferences document for the SPA preferences screen.

    GET returns the current values plus the option lists. POST applies a
    partial update without a full page reload and returns the updated
    state, so the shell can swap theme, language, page size, avatar and
    scenario in place.
    """
    from django.contrib.auth.password_validation import (
        get_password_validators,
        validate_password,
    )

    from freppledb.common.models import Scenario
    from freppledb.common.utils import get_databases

    db = getattr(request, "database", DEFAULT_DB_ALIAS)
    user = request.user

    def current_payload(errors=None):
        try:
            scenarios = [
                {
                    "name": sc.name,
                    "description": sc.description or sc.name,
                }
                for sc in Scenario.objects.using(DEFAULT_DB_ALIAS)
                .filter(status="In use", name__in=user.databases)
                .order_by("name")
            ]
        except Exception:
            scenarios = []
        try:
            users = [
                u.username
                for u in User.objects.using(DEFAULT_DB_ALIAS)
                .order_by("username")
                .exclude(username=user.username)
                .only("username")
            ]
        except Exception:
            users = []
        avatar = ""
        try:
            if getattr(user, "avatar", None):
                avatar = user.avatar.url
        except Exception:
            avatar = ""
        payload = {
            "user": {
                "username": user.username,
                "language": getattr(user, "language", "auto"),
                "theme": getattr(user, "theme", settings.DEFAULT_THEME),
                "pagesize": getattr(user, "pagesize", settings.DEFAULT_PAGESIZE),
                "default_scenario": getattr(user, "default_scenario", None),
                "avatar": avatar,
            },
            "languages": _languages(),
            "themes": list(settings.THEMES),
            "theme_overridden": bool(
                getattr(user, "scenario_themes", None)
                and db in (user.scenario_themes or {})
            ),
            "scenarios": scenarios,
            "users": users,
        }
        if errors:
            payload["errors"] = errors
        payload.update(menu_sync_payload(request))
        return payload

    if request.method == "GET":
        return JsonResponse(current_payload())

    if request.method != "POST":
        return HttpResponseNotAllowed(["GET", "POST"])

    is_multipart = bool(getattr(request, "FILES", None))
    if is_multipart:
        data = dict(request.POST)
        # Flatten single-value lists for convenience.
        data = {k: (v[0] if isinstance(v, list) and len(v) == 1 else v) for k, v in data.items()}
        files = request.FILES
    else:
        try:
            data = json.loads(request.body.decode("utf-8") or "{}")
        except Exception:
            return JsonResponse({"error": "invalid JSON"}, status=400)
        files = {}
    if not isinstance(data, dict):
        return JsonResponse({"error": "invalid payload"}, status=400)

    errors = {}
    changed = []

    # Language, theme, page size, default scenario and personalization are
    # independent: each is validated and applied on its own.
    if "language" in data and data["language"] is not None:
        codes = {code for code, _name in User.languageList}
        if data["language"] not in codes:
            errors["language"] = "invalid language"
        else:
            user.language = data["language"]
            changed.append("language")

    if "theme" in data and data["theme"] not in (None, ""):
        if data["theme"] not in list(settings.THEMES):
            errors["theme"] = "invalid theme"
        else:
            user.theme = data["theme"]
            changed.append("theme")

    if "pagesize" in data and data["pagesize"] not in (None, ""):
        try:
            pagesize = int(data["pagesize"])
            if pagesize < 25 or pagesize > 10000:
                raise ValueError
            user.pagesize = pagesize
            changed.append("pagesize")
        except (TypeError, ValueError):
            errors["pagesize"] = "page size must be between 25 and 10000"

    if "default_scenario" in data and data["default_scenario"] not in (None, ""):
        try:
            allowed = set(get_databases().keys())
        except Exception:
            allowed = set()
        if data["default_scenario"] not in allowed:
            errors["default_scenario"] = "invalid scenario"
        else:
            user.default_scenario = data["default_scenario"]
            changed.append("default_scenario")

    if "personalization" in data and data["personalization"] not in (None, ""):
        tmp = str(data["personalization"]).split("-", 1)
        action = tmp[0] if tmp else ""
        arg = tmp[1] if len(tmp) > 1 else ""
        valid = False
        if action in ("nochange", "resetall"):
            valid = True
        elif action == "scenario":
            valid = (
                Scenario.objects.using(DEFAULT_DB_ALIAS)
                .filter(name=arg, status="In use")
                .exists()
            )
        elif action == "user":
            valid = (
                User.objects.using(DEFAULT_DB_ALIAS).filter(username=arg).exists()
            )
        if not valid:
            errors["personalization"] = "invalid personalization argument"
        else:
            try:
                user.intializePersonalization(action, arg)
                changed.append("personalization")
            except Exception:
                errors["personalization"] = "could not apply personalization"

    avatar = files.get("avatar") if files else None
    if avatar is not None:
        try:
            if avatar.size > 102400:
                errors["avatar"] = "avatars are limited to 100kB"
            else:
                user.avatar = avatar
                changed.append("avatar")
        except Exception:
            errors["avatar"] = "invalid avatar"

    # Password change is a separate concern with its own validation, but it
    # shares the same endpoint so the screen stays a single form.
    password_fields = {"cur_password", "new_password1", "new_password2"} & set(data.keys())
    if password_fields:
        cur = data.get("cur_password") or ""
        new1 = data.get("new_password1") or ""
        new2 = data.get("new_password2") or ""
        if not cur or not user.check_password(cur):
            errors["cur_password"] = "your old password was entered incorrectly"
        elif not new1:
            errors["new_password1"] = "enter a new password"
        elif new1 != new2:
            errors["new_password2"] = "the two password fields didn't match"
        else:
            try:
                validate_password(
                    new1, user, get_password_validators(settings.AUTH_PASSWORD_VALIDATORS)
                )
                user.set_password(new1)
                changed.append("password")
            except Exception as exc:
                errors["new_password1"] = "; ".join(
                    getattr(exc, "messages", [str(exc)])
                )

    if errors and not changed:
        payload = current_payload(errors=errors)
        return JsonResponse(payload, status=400)

    try:
        user.save()
    except Exception:
        payload = current_payload(errors={"__all__": "could not save preferences"})
        return JsonResponse(payload, status=500)

    # Keep the session alive after a password change, like the legacy view.
    if "password" in changed:
        try:
            from django.contrib.auth import update_session_auth_hash

            update_session_auth_hash(request, user)
        except Exception:
            pass

    payload = current_payload(errors=errors or None)
    payload["changed"] = changed
    # The shell applies theme/language/pagesize/avatar from this document
    # without reloading the page.
    return JsonResponse(payload)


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
