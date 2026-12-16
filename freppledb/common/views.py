#
# Copyright (C) 2007-2013 by frePPLe bv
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

from importlib import import_module
import json
from mimetypes import guess_type
import multiprocessing
import os.path
from pathlib import Path
import re

from django.db.models import Case, When, Value, IntegerField
from django.contrib.auth.password_validation import (
    get_password_validators,
    validate_password,
)
from django.db.models.functions import Cast, Substr, Length
from django.conf import settings
from django.core import management
from django.core.paginator import Paginator
from django.http import (
    JsonResponse,
    HttpResponseNotAllowed,
    HttpResponseForbidden,
    HttpResponseNotFound,
    Http404,
    HttpResponseRedirect,
    HttpResponse,
    HttpResponseServerError,
)
from django.shortcuts import render
from django.contrib import messages
from django.contrib.auth import update_session_auth_hash
from django.contrib.auth.password_validation import (
    validate_password,
    get_password_validators,
    password_validators_help_text_html,
)
from django.contrib.auth.decorators import login_required
from django.contrib.admin.views.decorators import staff_member_required
from django.contrib.contenttypes.models import ContentType
from django.db import DEFAULT_DB_ALIAS
from django.db.models.expressions import RawSQL
from django.urls import reverse, resolve
from django import forms
from django.template import Template
from django.utils.decorators import method_decorator
from django.utils.encoding import force_str
from django.utils.translation import gettext_lazy as _
from django.utils.text import capfirst
from django.contrib.auth.models import Group
from django.utils import translation

from django.shortcuts import render
from django.views import static
from django.views.decorators.csrf import csrf_protect
from django.views.decorators.debug import sensitive_variables
from django.views.generic.base import View

from .models import (
    Attribute,
    User,
    Parameter,
    Scenario,
    Comment,
    Bucket,
    BucketDetail,
    Notification,
    Follower,
    APIKey,
)
from .report import (
    GridReport,
    GridFieldLastModified,
    GridFieldText,
    GridFieldBool,
    GridFieldLocalDateTime,
    sizeof_fmt,
)
from .report import (
    GridFieldDateTime,
    GridFieldInteger,
    GridFieldChoice,
    GridFieldJSON,
)
from .utils import getStorageUsage, forceWsgiReload, get_databases
from .spa_views import _languages
from .spamenus import menu_sync_payload

from freppledb.admin import data_site
from freppledb.common.models import Scenario
from freppledb.common.utils import get_databases
from freppledb import edition, __version__, runCommand

import logging
from freppledb.common.models import NotificationFactory

logger = logging.getLogger(__name__)


@staff_member_required
def AboutView(request):
    from freppledb.input.utils import countItemLocations

    maxstorage = getattr(settings, "MAXSTORAGE", 0) or 0
    usedstorage = getStorageUsage()
    apps = []
    for i in settings.INSTALLED_APPS:
        if i in settings.INSTALLABLE_APPS:
            apps.append(i)
        else:
            try:
                m = getattr(import_module(i), "frepple_app", None)
                if m and m.get("display_in_list", False):
                    apps.append(i)
            except Exception as e:
                pass
    return JsonResponse(
        {
            "version": __version__,
            "edition": edition,
            "storage_used": sizeof_fmt(usedstorage),
            "storage_allocation": (
                sizeof_fmt(maxstorage * 1024 * 1024) if maxstorage else None
            ),
            "storage_exceeded": maxstorage and usedstorage > maxstorage,
            "itemlocations": {
                sc.name: countItemLocations(sc.name)
                for sc in Scenario.objects.using(DEFAULT_DB_ALIAS)
                .filter(status="In use")
                .annotate(
                    sort_key=Case(
                        When(name="default", then=Value(0)),
                        When(
                            name__startswith="scenario",
                            then=Cast(
                                Substr("name", 9, Length("name")), IntegerField()
                            ),
                        ),
                        default=Value(9999),
                        output_field=IntegerField(),
                    )
                )
                .order_by("sort_key", "name")
            },
            "apps": apps,
        }
    )


class AppsView(View):
    reportkey = "common.apps"

    @classmethod
    def build_app_list(cls):
        """Metadata of installable/installed extension apps, sorted by summary."""

        def _has_spa(appname):
            try:
                label = appname.rsplit(".", 1)[-1]
                from django.contrib.staticfiles import finders as _finders

                return bool(_finders.find("%s/spa/main.js" % label))
            except Exception:
                return False

        apps = {}
        for a in getattr(settings, "INSTALLABLE_APPS", []):
            try:
                if isinstance(a, Path):
                    for d in a.iterdir():
                        if d.is_dir():
                            try:
                                appname = d.parts[-1]
                                m = getattr(import_module(appname), "frepple_app", None)
                                if m:
                                    apps[appname] = {
                                        "name": appname,
                                        "installed": appname in settings.INSTALLED_APPS,
                                        "summary": m.get("summary", appname),
                                        "version": m.get("version", None),
                                        "description": m.get("description", None),
                                        "documentation_url": m.get(
                                            "documentation_url", None
                                        ),
                                        "has_spa": _has_spa(appname),
                                    }
                            except Exception:
                                pass
                else:
                    m = getattr(import_module(a), "frepple_app", None)
                    if m:
                        apps[a] = {
                            "name": a,
                            "installed": a in settings.INSTALLED_APPS,
                            "summary": m.get("summary", a),
                            "version": m.get("version", None),
                            "description": m.get("description", None),
                            "documentation_url": m.get("documentation_url", None),
                            "has_spa": _has_spa(a),
                        }
            except Exception:
                pass
        return sorted(apps.values(), key=lambda x: x.get("summary", "").lower())

    @classmethod
    @method_decorator(staff_member_required)
    def get(cls, request, *args, **kwargs):
        if not request.user.is_superuser:
            return HttpResponseForbidden("<h1>%s</h1>" % _("Permission denied"))
        # The SPA renders this screen natively at the same URL.
        return shell_view(request)

    @classmethod
    @method_decorator(staff_member_required)
    def post(reportclass, request, *args, **kwargs):
        if request.headers.get("x-requested-with") != "XMLHttpRequest":
            return HttpResponseNotFound("Only ajax post requests allowed")
        if request.database != DEFAULT_DB_ALIAS:
            return HttpResponseForbidden(
                "Apps are global and can only be updated in the main database"
            )
        if not request.user.is_superuser:
            return HttpResponseForbidden("Only superusers can update apps")
        try:
            data = json.loads(
                request.body.decode(request.encoding or settings.DEFAULT_CHARSET)
            )
            reportclass.updateApp(**data)
            return HttpResponse(content="OK")
        except Exception as e:
            logger.error("Error updating app: %s" % e)
            return HttpResponseServerError("Error updating app")

    @classmethod
    def updateApp(reportclass, app=None, action=None, **kwargs):
        if not app or action not in ("install", "uninstall"):
            raise Exception("Missing action or app")

        metadata = None
        try:
            metadata = getattr(import_module(app), "frepple_app", None)
        except Exception:
            pass
        if not metadata:
            raise Exception("Can't install or uninstall this app")

        appname = app.rsplit(".", 1)[-1]

        # Update installed_apps parameter
        optional_apps_param = (
            Parameter.objects.using(DEFAULT_DB_ALIAS)
            .only("value")
            .get_or_create(pk="optional_apps")[0]
        )
        if action == "install":
            # Validate
            if app in settings.INSTALLED_APPS:
                raise Exception("This app is already installed")

            # Update djangosettings by saving the parameter
            optional_apps_param.value = ",".join(
                [
                    a["name"]
                    for a in settings.APPS
                    if (a["name"] == app or a["name"] in settings.INSTALLED_APPS)
                    and a["status"] in ("optional", "optional_and_default")
                ]
            )
            optional_apps_param.save(update_fields=["value"])

            # Migrate (after updating djangosettings)
            child = multiprocessing.get_context("spawn").Process(
                target=runCommand,
                args=("migrate", appname),
            )
            child.start()
            child.join()

        elif action == "uninstall":
            # Validate
            if app not in settings.INSTALLED_APPS:
                raise Exception("This app isn't installed")

            # Unmigrate (before updating djangosettings)
            management.call_command("migrate", appname, "zero")

            # Update djangosettings by saving the parameter
            optional_apps_param.value = ",".join(
                [
                    a["name"]
                    for a in settings.APPS
                    if (a["name"] != app and a["name"] in settings.INSTALLED_APPS)
                    and a["status"] in ("optional", "optional_and_default")
                ]
            )
            optional_apps_param.save(update_fields=["value"])

        # Trigger reloading of the WSGI app
        forceWsgiReload()


@login_required
def ScenarioView(request):
    if request.method != "GET":
        raise Http404("Only get requests allowed")
    return JsonResponse(
        [
            sc
            for sc in Scenario.objects.all()
            .using(DEFAULT_DB_ALIAS)
            .values("name", "status", "description")
        ],
        safe=False,
    )


@staff_member_required
def cockpit(request):
    return render(
        request,
        "index.html",
        context={
            "title": _("home"),
            "bucketnames": Bucket.objects.order_by("-level").values_list(
                "name", flat=True
            ),
            "currency": settings.CURRENCY,
        },
    )


def handler404(request, exception):
    """
    Custom error handler which redirects to the main page rather than displaying the 404 page.
    """
    messages.add_message(
        request,
        messages.ERROR,
        force_str(
            _("Page not found") + ": " + request.prefix + request.get_full_path()
        ),
    )
    return HttpResponseRedirect(request.prefix + "/")


def handler500(request):
    """
    Custom handler for "HTTP 500 - server error"
    """
    try:
        response = render(request, "500.html", content_type="text/html")
        response.status_code = 500
        return response
    except Exception as e:
        logger.error("Error generating 500 page: %s" % e)
        return HttpResponseServerError(
            "<h1>Server Error (500)</h1>", content_type="text/html"
        )


@login_required
def preferences(request):
    """
    Three kind of requests come to this view:
    - GET: redirects to the shell
    - GET ajax: SPA context request, returning the current preferences payload
    - POST: Update preferences
    """

    db = request.database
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
        if request.headers.get("X-Requested-With") != "XMLHttpRequest":
            # The SPA renders this screen natively at the same URL.
            print("Rendering shell view for non-AJAX GET request")
            return shell_view(request)
        else:
            print("Loading preferences payload", current_payload())
            return JsonResponse(current_payload())

    if request.method != "POST":
        return HttpResponseNotAllowed(["GET", "POST"])

    is_multipart = bool(getattr(request, "FILES", None))
    if is_multipart:
        data = dict(request.POST)
        # Flatten single-value lists for convenience.
        data = {
            k: (v[0] if isinstance(v, list) and len(v) == 1 else v)
            for k, v in data.items()
        }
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
            valid = User.objects.using(DEFAULT_DB_ALIAS).filter(username=arg).exists()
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
    password_fields = {"cur_password", "new_password1", "new_password2"} & set(
        data.keys()
    )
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
                    new1,
                    user,
                    get_password_validators(settings.AUTH_PASSWORD_VALIDATORS),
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

    # Keep the session alive after a password change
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




class HorizonForm(forms.Form):
    horizonbuckets = forms.ModelChoiceField(
        queryset=Bucket.objects.all().values_list("name", flat=True)
    )
    horizonstart = forms.DateField(required=False, input_formats=["%Y-%m-%d"])
    horizonend = forms.DateField(required=False, input_formats=["%Y-%m-%d"])
    horizontype = forms.ChoiceField(choices=(("1", "1"), ("0", "0")))
    horizonbefore = forms.IntegerField(required=False, min_value=0)
    horizonlength = forms.IntegerField(required=False, min_value=1)
    horizonunit = forms.ChoiceField(
        choices=(("day", "day"), ("week", "week"), ("month", "month"))
    )


@login_required
@csrf_protect
def horizon(request):
    if request.method != "POST":
        return HttpResponseServerError("Only post requests allowed")
    form = HorizonForm(request.POST)
    if not form.is_valid():
        return HttpResponseServerError("Invalid form data")
    try:
        request.user.horizonbuckets = form.cleaned_data["horizonbuckets"]
        request.user.horizonstart = form.cleaned_data["horizonstart"]
        request.user.horizonend = form.cleaned_data["horizonend"]
        request.user.horizontype = form.cleaned_data["horizontype"] == "1"
        request.user.horizonbefore = form.cleaned_data["horizonbefore"]
        request.user.horizonlength = form.cleaned_data["horizonlength"]
        request.user.horizonunit = form.cleaned_data["horizonunit"]
        request.user.save(
            update_fields=[
                "horizonbuckets",
                "horizonstart",
                "horizonend",
                "horizontype",
                "horizonbefore",
                "horizonlength",
                "horizonunit",
            ]
        )
        return HttpResponse(content="OK")
    except Exception as e:
        logger.error("Error saving horizon settings: %s" % e)
        raise Http404("Error saving horizon settings")


@login_required
@csrf_protect
def userSettings(request):
    if request.method == "GET":
        # Read the preference document of a report. The server-rendered pages
        # publish it as window.preferences (admin/base_site_grid.html); the
        # SPA fetches it with its own request, so that the report metadata
        # and the preferences of the user stay separate.
        key = request.GET.get("reportkey")
        if not key:
            raise Http404("No reportkey given")
        return JsonResponse(
            request.user.getPreference(key, database=request.database) or {}
        )
    if (
        request.method != "POST"
        or request.headers.get("x-requested-with") != "XMLHttpRequest"
    ):
        raise Http404("Only ajax post requests allowed")
    try:
        data = json.loads(
            request.body.decode(request.encoding or settings.DEFAULT_CHARSET)
        )
        for key, value in data.items():
            request.user.setPreference(key, value, database=request.database)
        return HttpResponse(content="OK")
    except Exception as e:
        logger.error("Error saving report settings: %s" % e)
        return HttpResponseServerError("Error saving report settings")


def login(request, extra_context=None):
    is_xhr = request.headers.get("x-requested-with") == "XMLHttpRequest"
    is_embedded = (
        request.GET.get("_embedded") == "1"
        or request.headers.get("Sec-Fetch-Dest") == "iframe"
    )
    if request.method == "GET" and not is_xhr and not is_embedded:
        from freppledb.common.spa_views import public_shell_view

        return public_shell_view(request)
    if is_embedded:
        # Classic login form inside the SPA iframe: mark embedded so the
        # template hides the nav, and let LegacyPageView break out to the
        # outer SPA login route on load.
        request.is_embedded = True
    if request.method == "GET" and is_xhr:
        recommend_reset = False
        try:
            from freppledb.common.templatetags import checkPassword

            recommend_reset = bool(checkPassword("admin", "admin"))
        except Exception:
            pass
        return JsonResponse(
            {
                "next": request.GET.get("next", "/"),
                "session_cookie_age": bool(settings.SESSION_COOKIE_AGE),
                "recommend_reset": recommend_reset,
            }
        )
    response = data_site.login(request, extra_context)
    if "remember_me" in request.POST and settings.SESSION_COOKIE_AGE:
        request.session.set_expiry(settings.SESSION_COOKIE_AGE)
    if (
        request.path == "/data/login/"
        and isinstance(response, HttpResponseRedirect)
        and response.url in ("/", "/data/")
    ):
        sc = getattr(request.user, "default_scenario", None)
        if sc not in get_databases() or (
            request.user.databases and sc not in request.user.databases
        ):
            sc = None
        if not sc and request.user.databases:
            sc = (
                "default"
                if "default" in request.user.databases
                else sorted(request.user.databases)[0]
            )
        if sc:
            # Automatically switch to a non-default scenario
            response = HttpResponseRedirect(
                f"/{sc}/" if sc != DEFAULT_DB_ALIAS else "/"
            )
    if is_xhr:
        if isinstance(response, HttpResponseRedirect):
            return JsonResponse({"ok": True, "redirect": response.url})
        # Try to extract form errors from rendered login page? Best-effort.
        return JsonResponse(
            {"ok": False, "errors": ["Invalid username or password"]}, status=400
        )
    return response


class UserList(GridReport):
    title = _("users")
    spa_renderer = "userlist"
    basequeryset = User.objects.all().annotate(
        group_dict=RawSQL(
            "select json_agg(json_build_array(auth_group.id::text, auth_group.name)) "
            "from common_user_groups "
            "inner join auth_group on common_user_groups.group_id = auth_group.id "
            "where common_user_groups.user_id = common_user.id",
            (),
        )
    )
    model = User
    frozenColumns = 2
    permissions = (("change_user", "Can change user"),)
    help_url = "user-interface/getting-around/user-permissions-and-roles.html"
    canDuplicate = False

    @classmethod
    def initialize(reportclass, request):
        if request.database != DEFAULT_DB_ALIAS:
            User.synchronize(database=request.database)

    rows = (
        GridFieldInteger(
            "id",
            title=_("id"),
            key=True,
            formatter="admin",
            extra='"role":"common/user"',
        ),
        GridFieldText(
            "avatar",
            width=50,
            editable=False,
            field_name="avatar",
            title=_("avatar"),
            formatter="image",
        ),
        GridFieldText("username", title=_("username")),
        GridFieldText("email", title=_("email address"), formatter="email", width=200),
        GridFieldText("first_name", title=_("first name")),
        GridFieldText("last_name", title=_("last name")),
        GridFieldBool("is_active", title=_("active")),
        GridFieldBool("is_superuser", title=_("superuser status"), width=120),
        GridFieldChoice("language", title=_("language"), choices=User.languageList),
        GridFieldJSON(
            "group_dict",
            title=_("groups"),
            formatter="listdetail",
            extra='"formatter": grouplistformatter',
            width=120,
            editable=False,
            sortable=False,
        ),
        GridFieldDateTime("date_joined", title=_("date joined"), editable=False),
        GridFieldDateTime("last_login", title=_("last login"), editable=False),
    )


class GroupList(GridReport):
    title = _("groups")
    basequeryset = Group.objects.all()
    model = Group
    frozenColumns = 1
    permissions = (("change_group", "Can change group"),)
    help_url = "user-interface/getting-around/user-permissions-and-roles.html"
    canDuplicate = False

    rows = (
        GridFieldInteger(
            "id",
            title=_("identifier"),
            key=True,
            formatter="detail",
            extra='"role":"auth/group"',
        ),
        GridFieldText("name", title=_("name"), width=200),
    )


class ParameterList(GridReport):
    title = _("parameters")
    basequeryset = Parameter.objects.all().exclude(
        pk__in=["optional_apps", "Worker alive", "scenarios"]
    )
    model = Parameter
    adminsite = "admin"
    frozenColumns = 1
    help_url = "model-reference/parameters.html"

    rows = (
        GridFieldText(
            "name",
            title=_("name"),
            key=True,
            formatter="detail",
            extra='"role":"common/parameter"',
        ),
        GridFieldText("value", title=_("value")),
        GridFieldText("description", title=_("description"), formatter="longstring"),
        GridFieldText("source", title=_("source"), initially_hidden=True),
        GridFieldLastModified("lastmodified"),
    )


class CommentList(GridReport):
    spa_renderer = "commentlist"
    title = _("messages")
    basequeryset = Comment.objects.all()
    model = Comment
    editable = False
    multiselect = False
    frozenColumns = 0
    default_sort = (0, "desc")
    help_url = "user-interface/getting-around/messages.html"

    rows = (
        GridFieldInteger("id", title=_("identifier"), key=True),
        GridFieldLastModified("lastmodified"),
        GridFieldText(
            "user",
            title=_("user"),
            field_name="user__username",
            editable=False,
            align="center",
            width=80,
        ),
        GridFieldChoice("type", title=_("type"), choices=Comment.type_list),
        GridFieldText(
            "model",
            title=_("model"),
            field_name="content_type__model",
            editable=False,
            align="center",
        ),
        GridFieldText(
            "object_pk",
            title=_("object id"),
            field_name="object_pk",
            editable=False,
            align="center",
            extra='"formatter": objectfmt',
        ),
        GridFieldText(
            "attachment",
            title=_("attachment"),
            width=50,
            editable=False,
            align="center",
            extra='"formatter": attachment',
        ),
        GridFieldText("comment", title=_("comment"), width=400, editable=False),
        GridFieldText(
            "app", title="app", hidden=True, field_name="content_type__app_label"
        ),
    )


class FollowerList(GridReport):
    title = _("following")
    model = Follower
    frozenColumns = 0
    spa_renderer = "follower"
    message_when_empty = Template("""
        <h3>You are not following any objects yet</h3>
        <br>
        All reports where you edit or review an object have a follow button in the upper right corner.<br>
        <br>
        You will get messages in your inbox when there is any activity on objects you follow.<br>
        <br>
        <img style="border-radius: 10px; max-width: 180px" src="/static/img/inbox_and_following.png">
        <br>
        """)

    @classmethod
    def basequeryset(reportclass, request, *args, **kwargs):
        return (
            Follower.objects.all()
            .filter(user=request.user)
            .annotate(
                following=RawSQL(
                    "select string_agg(value#>>'{}', ', ') from jsonb_array_elements(common_follower.args->'sub')",
                    [],
                )
            )
        )

    @classmethod
    def query(reportclass, request, basequery, sortsql="1 asc"):
        for row in basequery:
            sub = []
            if row.following:
                for x in row.following.split(","):
                    app_label, model = x.split(".", 2)
                    try:
                        sub.append(
                            force_str(
                                ContentType.objects.get_by_natural_key(
                                    app_label.strip(), model.strip()
                                )
                                .model_class()
                                ._meta.verbose_name
                            )
                        )
                    except Exception:
                        pass
            yield {
                "id": row.id,
                "content_type__model": force_str(
                    row.content_type.model_class()._meta.verbose_name
                ),
                "object_pk": row.object_pk,
                "type": row.type,
                "following": ", ".join(sub),
                "model": row.content_type.model,
                "app": row.content_type.app_label,
            }

    @classmethod
    def rows(request, *args, **kwargs):
        return (
            GridFieldInteger(
                "id",
                title=_("identifier"),
                key=True,
                formatter="detail",
                extra='"role":"common/follower"',
                initially_hidden=True,
            ),
            GridFieldChoice(
                "content_type",
                field_name="content_type__model",
                title=_("model name"),
                choices=[(str(x.id), x.name) for x in ContentType.objects.all()],
            ),
            GridFieldText(
                "object_pk",
                field_name="object_pk",
                title=_("object name"),
                extra='"formatter": objectfmt',
            ),
            GridFieldChoice("type", title=_("type"), choices=Follower.type_list),
            GridFieldChoice("following", title=_("following"), editable=False),
            GridFieldText("model", title="model", hidden=True, field_name="model"),
            GridFieldText("app", title="app", hidden=True, field_name="app"),
        )


class BucketList(GridReport):
    title = _("buckets")
    basequeryset = Bucket.objects.all()
    model = Bucket
    frozenColumns = 1
    help_url = "model-reference/buckets.html"
    rows = (
        GridFieldText(
            "name",
            title=_("name"),
            key=True,
            formatter="detail",
            extra='"role":"common/bucket"',
        ),
        GridFieldText("description", title=_("description")),
        GridFieldInteger("level", title=_("level")),
        GridFieldText("source", title=_("source"), initially_hidden=True),
        GridFieldLastModified("lastmodified"),
    )


class BucketDetailList(GridReport):
    title = _("bucket dates")
    basequeryset = BucketDetail.objects.all()
    model = BucketDetail
    frozenColumns = 2
    help_url = "model-reference/bucket-dates.html"
    default_sort = (2, "asc", 1, "asc")
    rows = (
        GridFieldInteger(
            "id",
            title=_("identifier"),
            key=True,
            formatter="detail",
            extra='"role":"common/bucketdetail"',
            initially_hidden=True,
        ),
        GridFieldText(
            "bucket",
            title=_("bucket"),
            field_name="bucket__name",
            formatter="detail",
            extra='"role":"common/bucket"',
        ),
        GridFieldDateTime("startdate", title=_("start date")),
        GridFieldDateTime("enddate", title=_("end date")),
        GridFieldText("name", title=_("name")),
        GridFieldText("source", title=_("source"), initially_hidden=True),
        GridFieldLastModified("lastmodified"),
    )


class AttributeList(GridReport):
    title = _("attributes")
    basequeryset = Attribute.objects.all()
    model = Attribute
    frozenColumns = 1
    help_url = "model-reference/attributes.html"
    message_when_empty = Template("""
        <h3>Extend frePPLe with your own attributes</h3>
        <br>
        Every business uses specific attributes on items, sales orders, suppliers...<br>
        You can edit, filter, sort, import and export your attribute fields like all other fields.<br>
        <br><br>
        <a href="{{request.prefix}}/data/common/attribute/add/" class="btn btn-primary">Add attribute</a>
        <br>
        """)

    rows = (
        GridFieldInteger(
            "id",
            title=_("identifier"),
            key=True,
            formatter="detail",
            extra='"role":"common/attribute"',
            initially_hidden=True,
        ),
        GridFieldChoice(
            "model",
            title=_("model"),
            field_name="model",
            choices=Attribute._getContentTypeChoices(),
        ),
        GridFieldText(
            "name",
            title=_("name"),
        ),
        GridFieldText(
            "label",
            title=_("label"),
        ),
        GridFieldChoice("type", title=_("type"), choices=Attribute.types),
        GridFieldBool(
            "editable",
            title=_("editable"),
        ),
        GridFieldBool(
            "initially_hidden",
            title=_("initially hidden"),
        ),
        GridFieldText("source", title=_("source"), initially_hidden=True),
        GridFieldLastModified("lastmodified"),
    )


@staff_member_required
def detail(request, app, model, object_id):
    # Plain browser navigations boot the SPA shell at the /detail/ URL itself.
    # The SPA DetailView then resolves the active tab client-side: native
    # report tabs redirect to their canonical SPA route (which owns the
    # renderer factories), admin tabs embed in the page. Data requests
    # (?format=...), XHR and embedded (?_server=1 / ?_embedded=1) requests
    # keep the legacy dispatch below.
    # Iframe navigations that lost their embed flags through a form
    # redirect (Sec-Fetch-Dest: iframe) also keep the classic page, so the
    # shell is never nested inside its own iframe.
    if (
        request.method == "GET"
        and not request.GET.get("format")
        and request.headers.get("x-requested-with") != "XMLHttpRequest"
        and request.GET.get("_server") != "1"
        and request.GET.get("_embedded") != "1"
        and request.headers.get("Sec-Fetch-Dest") != "iframe"
    ):
        return shell_view(request)
    # Find the object type
    ct = ContentType.objects.get(app_label=app, model=model)
    admn = data_site._registry[ct.model_class()]
    if not hasattr(admn, "tabs"):
        url = reverse("admin:%s_%s_change" % (ct.app_label, ct.model), args=("dummy",))
        return resolve(url).func(request, object_id)

    # Find the tab we need to open
    lasttab = request.session.get("lasttab")
    newtab = None
    for tab in admn.tabs:
        if lasttab == tab["name"] or not lasttab:
            perms = tab.get("permissions")
            if perms:
                if isinstance(perms, str):
                    # A single permission is given
                    if not request.user.has_perm(perms):
                        continue
                else:
                    # A list or tuple of permissions is given
                    ok = True
                    for p in perms:
                        if not request.user.has_perm(p):
                            ok = False
                            break
                    if not ok:
                        continue
            newtab = tab
            break
    if not newtab:
        newtab = admn.tabs[0]

    # Convert a view name into a function when accessed the first time
    viewfunc = newtab.get("viewfunc", None)
    if not viewfunc:
        url = reverse(newtab["view"], args=("dummy",))
        newtab["viewfunc"] = resolve(url).func
        viewfunc = newtab["viewfunc"]

    # No canonical redirect: the SPA DetailView resolves the active tab
    # client-side (native report tabs navigate to their canonical SPA route
    # in the router, admin tabs embed in the page). Meta (?format=meta) and
    # data (?format=json) requests are served directly by the tab view here.

    # Open the tab, enforcing the noautofilter behavior
    request.GET = request.GET.copy()
    request.GET["noautofilter"] = True
    return viewfunc(request, object_id)


def csrf_failure(request, reason):
    # Redirect to login page
    logger.error("CSRF failure detected")
    return HttpResponseRedirect(request.prefix + "/")


def sendStaticFile(request, *args, headers=None):
    if getattr(settings, "DEBUG", False):
        # Debug mode: use Django's static file server
        response = static.serve(
            request, args[-1], document_root=os.path.join(*args[:-1])
        )
    else:
        # Forward to the web sever
        # Code inspired on https://github.com/johnsensible/django-sendfile/
        response = HttpResponse()
        guessed_mimetype = guess_type(args[-1], strict=False)[0]
        if guessed_mimetype:
            response["Content-Type"] = guessed_mimetype
        else:
            response["Content-Type"] = "application/octet-stream"
        response["X-Accel-Redirect"] = os.path.join(*args)
    if response.headers.get("Content-Encoding", None) == "gzip":
        # Avoid that gzipped files are decompressed automatically by browsers
        del response.headers["Content-Encoding"]
        response.headers["Content-Type"] = "application/gzip"
    if headers:
        for k, v in headers.items():
            response[k] = v
    return response


@login_required
def uploads(request, filename):
    return sendStaticFile(
        request,
        settings.FREPPLE_LOGDIR,
        "uploads",
        filename,
        headers={"Cache-Control": "max-age=%s" % settings.MEDIA_MAX_AGE},
    )


@login_required
def inbox(request):
    if request.headers.get("x-requested-with") == "XMLHttpRequest":
        if request.method == "GET":
            # Return summary json to ajax requests
            return JsonResponse(
                {
                    "unread": Notification.objects.using(request.database)
                    .filter(user_id=request.user.id, status="U")
                    .count()
                }
            )
        else:
            # Updating messages posted in the format
            # [{"id": 123, "action": "read / delete"},...]
            response = {"errors": 0}
            try:
                for rec in json.JSONDecoder().decode(
                    request.read().decode(request.encoding or settings.DEFAULT_CHARSET)
                ):
                    try:
                        pk = rec.get("id", None)
                        status = rec.get("status", None)
                        if id and status:
                            notif = Notification.objects.using(request.database).get(
                                pk=pk, user=request.user
                            )
                            if status == "D":
                                notif.delete(using=request.database)
                            else:
                                notif.status = status
                                notif.save(using=request.database)
                    except Exception as e:
                        logger.error("Error processing notification %s: %s" % (pk, e))
                        response["errors"] += 1
            except Exception as e:
                logger.error("Error parsing notifcation update: %s" % e)
                response["errors"] += 1
            return JsonResponse(response)
    else:
        # The SPA renders this screen natively at the same URL.
        return shell_view(request)


@login_required
def follow(request):
    if (
        request.headers.get("x-requested-with") == "XMLHttpRequest"
        and request.method == "POST"
    ):
        # Updating followers posted in the format:
        # [{
        #  'object_pk': "my product", 'model': 'input.item',
        #  'users': ['me', 'you'],
        #  'models': ['input.item', 'input.distributionorder', 'input.itemdistribution']
        # }]
        errors = False
        for rec in json.JSONDecoder().decode(
            request.body.decode(request.encoding or settings.DEFAULT_CHARSET)
        ):
            try:
                object_pk = rec.get("object_pk", None)
                model = rec.get("model", None)
                if not object_pk or not model:
                    continue
                app_and_model = model.split(".")
                ct = ContentType.objects.get(
                    app_label=app_and_model[0], model=app_and_model[1]
                )
                followers = {
                    f.user.username: f
                    for f in Follower.objects.using(request.database).filter(
                        content_type=ct.pk, object_pk=object_pk
                    )
                }
                for username, type in rec.get("users", {}).items():
                    user = User.objects.using(request.database).get(username=username)
                    if username not in followers:
                        # New follower
                        Follower(
                            content_type_id=ct.pk,
                            object_pk=object_pk,
                            user=user,
                            type="M" if type == "email" else "O",
                        ).save(using=request.database)
                        Comment(
                            user_id=request.user.id,
                            content_type_id=ct.pk,
                            object_pk=object_pk,
                            object_repr=object_pk,
                            type="follower",
                            comment="Added follower %s" % username,
                        ).save(using=request.database)
                    else:
                        # Update follower
                        followers[username].type = "M" if type == "email" else "O"
                        followers[username].save(using=request.database)
                for username, flw in followers.items():
                    if (
                        username not in rec.get("users", {})
                        and username != request.user.username
                    ):
                        # Delete a follower
                        flw.delete(using=request.database)
                        Comment(
                            user_id=request.user.id,
                            content_type_id=ct.pk,
                            object_pk=object_pk,
                            object_repr=object_pk,
                            type="follower",
                            comment="Deleted follower %s" % username,
                        ).save(using=request.database)
                myfollow = followers.get(request.user.username)
                models = rec.get("models", None)
                if myfollow:
                    if models:
                        # Update existing follower
                        myfollow.args["sub"] = models
                        if "type" in rec:
                            myfollow.type = "M" if rec.get("type") == "email" else "O"
                        myfollow.save(using=request.database)
                    else:
                        # Delete follower
                        myfollow.delete(using=request.database)
                elif models:
                    # New follower
                    Follower(
                        content_type_id=ct.pk,
                        object_pk=object_pk,
                        user=request.user,
                        type="M" if rec.get("type") == "email" else "O",
                        args={"sub": models},
                    ).save(using=request.database)
            except Exception as e:
                logger.error("Error processing follower POST %s: %s" % (rec, e))
                errors = True
        if errors:
            return HttpResponse(content="NOT OK", status=400)
        else:
            return HttpResponse(content="OK")
    elif (
        request.headers.get("x-requested-with") == "XMLHttpRequest"
        and request.method == "GET"
    ):
        # Return follower information for an object
        try:
            object_pk = request.GET.get("object_pk", None)
            model = request.GET.get("model", None)
            if object_pk and model:
                app_and_model = model.split(".")
                ct = ContentType.objects.get(
                    app_label=app_and_model[0], model=app_and_model[1]
                )
                return JsonResponse(
                    NotificationFactory.getAllFollowers(
                        content_type=ct,
                        object_pk=object_pk,
                        user=request.user,
                        database=request.database,
                    )
                )
        except Exception as e:
            logger.error("Error processing follower GET: %s" % e)
            return HttpResponse(content="NOT OK", status=400)
    else:
        return HttpResponseNotAllowed(
            ["post", "get"], content="Only ajax GET and POST requests are allowed"
        )


class APIKeyList(GridReport):
    title = _("my API keys")
    model = APIKey
    frozenColumns = 1
    help_url = "model-reference/apikeys.html"
    message_when_empty = Template("""
        <h3>API Keys</h3>
        <br>
        API Keys are used to connect to frepple from external applications.<br>
        They replace passwords, and facilitate managing access to the application.<br>
        <br><br>
        <a href="{{request.prefix}}/data/common/apikey/add/" class="btn btn-primary">Add API key</a>
        <br>
        """)

    @classmethod
    def basequeryset(reportclass, request, *args, **kwargs):
        return APIKey.objects.filter(user=request.user)

    rows = (
        GridFieldInteger(
            "id",
            title=_("identifier"),
            key=True,
            formatter="detail",
            extra='"role":"common/apikey"',
        ),
        GridFieldText(
            "name",
            title=_("name"),
            width="500",
        ),
        GridFieldLocalDateTime(
            "created",
            editable=False,
        ),
        GridFieldLocalDateTime(
            "expiry_date",
            editable=False,
        ),
    )


# SPA views
from freppledb.common.spa_views import *  # noqa

# Native SPA renderers owned by the common app (the routes are the registry;
# see freppledb/common/frontend/src/apps/common/formatters.js).
GridReport.register_spa_renderer("grid", "userlist", "commentlist", "follower")
