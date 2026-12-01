#
# Copyright (C) 2013 by frePPLe bv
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
import logging

from django.conf import settings
from django.contrib.auth.models import Permission
from django.contrib.contenttypes.models import ContentType
from django.http import (
    HttpResponseNotAllowed,
    HttpResponseForbidden,
    HttpResponseServerError,
)
from django.utils.text import capfirst

logger = logging.getLogger(__name__)


class Dashboard:
    """
    Widgets are UI components that can be added to the dashboard.
    Subclasses need to follow these conventions:
        - They can only be defined in a file "widget.py" in an application module.
        - In the file widget.py each widget needs to register itself by calling
        the method Widget.register().
        - We don't expect widgets to be instantiated.
        - Class attribute "name" needs to provide a short, unique identifier
        for the widget. This string is also used for the URL to access the
        widget, so keep it short and avoid special characters.
        - Class attribute 'title' needs to a translatable title string for
        the title bar of the widget.
        - Class attribute 'asynchronous' is a boolean specifying whether the widget
        is immediately rendered in the page, or asynchronously with an
        Ajax request.
        - Class method render(request) is called to render the widget to the
        client browser.
        It should return HTML content for synchronous widgets.
        It should return a Django response object for asynchronous widgets.
    """

    __registry__ = {}
    __ready__ = False

    @classmethod
    def register(cls, w):
        cls.__registry__[w.name] = w

    @classmethod
    def buildList(cls):
        if not cls.__ready__:
            # Adding the widget modules of each installed application.
            # Note that the application list is processed in reverse order.
            # This is required to allow the first apps to override the entries
            # of the later ones.
            for app in reversed(settings.INSTALLED_APPS):
                try:
                    import_module("%s.widget" % app)
                except ImportError as e:
                    # Silently ignore if it's the widget module which isn't found
                    if str(e) not in (
                        "No module named %s.widget" % app,
                        "No module named '%s.widget'" % app,
                    ):
                        raise e
            cls.__ready__ = True
        return cls.__registry__

    @classmethod
    def dispatch(cls, request, name):
        try:
            if request.method != "GET":
                return HttpResponseNotAllowed(["get"])
            w = cls.buildList().get(name, None)
            if not w:
                return HttpResponseServerError("Unknown widget")
            if not w.asynchronous:
                return HttpResponseServerError("This widget is synchronous")
            if not w.has_permission(request.user, request.database):
                return HttpResponseForbidden()
            return w.render(request)
        except Exception as e:
            logger.error("Exception rendering widget %s: %s" % (w.name, e))
            return HttpResponseServerError("Server error")

    @classmethod
    def getLayout(cls, request, dashboard=None):
        """Return (rows, hidden) describing the dashboard for a request.

        ``rows`` is a JSON-serializable list of ``{"rowname", "cols"}`` where
        each col is ``{"width", "widgets"}`` and each widget an object with its
        name, title, size, options and (for asynchronous widgets) the URL from
        which the SPA fetches its body. ``hidden`` maps the remaining
        registered widget names to their titles, for the "customize" picker.

        This mirrors DashboardNode.render() in common.templatetags but returns
        data instead of HTML so the Vue cockpit can render it natively.
        """
        reg = cls.buildList()
        if dashboard is None:
            dashboard = request.user.getPreference(
                "freppledb.common.cockpit", database=request.database
            )
        if not dashboard:
            dashboard = settings.DEFAULT_DASHBOARD
        hidden = dict(
            sorted(
                {i: j for i, j in reg.items()}.items(),
                key=lambda k: capfirst(k[1].title),
            )
        )
        rows = []
        for i in dashboard:
            cols = []
            width = 0
            for j in i["cols"]:
                widgets = []
                for k in j["widgets"]:
                    if k[0] in reg and reg[k[0]].has_permission(
                        request.user, request.database
                    ):
                        w = reg[k[0]](**k[1])
                        sz = {"xl": 12, "lg": 6, "md": 4, "sm": 3}[w.size]
                        width += sz
                        if width > 12:
                            width = sz
                            w.linebreak = True
                        else:
                            w.linebreak = False
                        w._options = k[1]
                        widgets.append(w)
                        hidden.pop(k[0], None)
                cols.append({"width": j["width"], "widgets": widgets})
            rows.append({"rowname": i["rowname"], "cols": cols})
        return rows, hidden

    @classmethod
    def createWidgetPermissions(cls, app):
        content_type = None
        for widget in cls.buildList().values():
            if widget.__module__.startswith(app):
                # Loop over all permissions of the widget class
                for k in widget.permissions:
                    if isinstance(k, str):
                        continue
                    if content_type is None:
                        # Create a dummy contenttype in the app
                        content_type = ContentType.objects.get_or_create(
                            model="permission", app_label="auth"
                        )[0]
                    # Create the permission object
                    p = Permission.objects.get_or_create(
                        codename=k[0], content_type=content_type
                    )[0]
                    p.name = k[1]
                    p.save()


class Widget:
    """
    Widgets are UI components that can be added to the dashboard.
    Subclasses need to follow these conventions:
     - They can only be defined in a file "widget.py" in an application module.
     - In the file widget.py each widget needs to register itself by calling
        the method Widget.register().
     - Class attribute 'name' defines a unique identifier for the widget.
        This string is also used for the URL to access the widget, so keep it
        short and avoid special characters.
      - Class attribute 'title' defines a translatable title string for the widget.
      - Class attribute 'asynchronous' needs to be set to true for asynchronous widgets.
        Such widgets are rendered in 2 steps: initially the dashboard displays a
        loading icon, and next an ajax request is launched to populate the widget
        content.
      - Class attribute 'permissions' contains either (codename, name) pairs for
        widget permissions, or "app_label.codename" strings for existing permissions.
      - Class method render(request) is called to render the widget to the
        client browser.
        It returns a string for synchronous widgets.
        It returns a HTTPResponse object for asynchronous widgets.
      - Class attribute "repeat" enables periodic refreshing of asynchronous
        widgets. The refresh period is controlled by the class attribute
        'repeat_interval', in milliseconds (default 5000).
      - Class attribute 'url' optionally defines a url to a report with a more
        complete content than can be displayed in the dashboard widget.
      - Class attribute "size" specifies the desired size of the widget.
           - "xl": fits 1 per line
           - "lg": 2 fit on a line
           - "md": 3 fit on a line, default
           - "sm": 4 fit on a line
    """

    name = "Undefined"
    title = "Undefined"
    permissions = ()
    asynchronous = False  # Asynchroneous widget
    repeat = False  # Asynchronous widgets can be set to automatically refresh
    repeat_interval = 5000  # Refresh period in milliseconds for repeat widgets
    url = None  # URL opened when the header is clicked
    size = "md"
    exporturl = False  # Enable or disable a download icon
    args = ""  # Arguments passed in the url for asynchronous widgets
    javascript = ""  # Javascript called for rendering the widget
    javascript_before_repeat = ""  # Javascript called before a refresh in repeat mode
    javascript_after_repeat = ""  # Javascript called after a refresh in repeat mode

    def __init__(self, **options):
        # Store all options as attributes on the instance
        for k, v in options.items():
            setattr(self, k, v)

    def render(self, request):
        return "Not implemented"

    @classmethod
    def has_permission(cls, user, database):
        for perm in cls.permissions:
            if not user.has_perm(
                perm if isinstance(perm, str) else "auth.%s" % perm[0]
            ):
                return False
        return True

    @classmethod
    def getAppLabel(cls):
        """
        Return the name of the Django application which defines this widget.
        """
        if hasattr(cls, "app_label"):
            return cls.app_label
        s = cls.__module__.split(".")
        for i in range(len(s), 0, -1):
            x = ".".join(s[0:i])
            if x in settings.INSTALLED_APPS:
                cls.app_label = s[i - 1]
                return cls.app_label
        raise Exception("Can't identify app of widget %s" % cls)
