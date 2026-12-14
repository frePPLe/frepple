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
from functools import update_wrapper

from django.conf import settings
from django.contrib.admin.sites import AdminSite, AlreadyRegistered
from django.contrib.admin.forms import AuthenticationForm
from django.forms import ValidationError
from django.http import HttpResponse
from django.utils.translation import gettext_lazy as _


class freppleAuthenticationForm(AuthenticationForm):
    error_messages = {
        "invalid_login": _(
            "Please enter a correct %(username)s and password. Note that both fields may be case-sensitive."
        ),
        "inactive": _("This user is inactive."),
    }

    def confirm_login_allowed(self, user):
        if not getattr(user, "databases", None):
            raise ValidationError(_("This account is inactive."), code="inactive")


class freppleAdminSite(AdminSite):
    login_form = freppleAuthenticationForm

    @staticmethod
    def _is_embedded_request(request):
        if request.GET.get("_embedded") == "1":
            return True
        # Iframe navigations inside the SPA shell should render embedded content.
        return request.headers.get("Sec-Fetch-Dest") == "iframe"

    @staticmethod
    def _wants_spa_shell(request):
        if request.method not in ("GET", "HEAD"):
            return False
        if request.GET.get("_server") == "1" or request.GET.get("_embedded") == "1":
            return False
        if request.headers.get("x-requested-with") == "XMLHttpRequest":
            return False
        accept = request.headers.get("Accept", "")
        if accept and "text/html" not in accept and "*/*" not in accept:
            return False
        # Let iframe navigations get embedded content, not a shell-in-shell.
        if request.headers.get("Sec-Fetch-Dest") == "iframe":
            return False
        return True

    def each_context(self, request):
        context = super().each_context(request)
        context["is_embedded"] = getattr(
            request, "is_embedded", False
        ) or self._is_embedded_request(request)
        return context

    def admin_view(self, view, cacheable=False):
        inner = super().admin_view(view, cacheable=cacheable)

        def wrapped(request, *args, **kwargs):
            request.is_embedded = self._is_embedded_request(request)
            if self._wants_spa_shell(request):
                if request.user.is_authenticated and request.user.is_staff:
                    from freppledb.common.spa_views import shell_view

                    return shell_view(request)
                # Let Django admin enforce auth/permissions and redirect to login.
            response = inner(request, *args, **kwargs)
            if getattr(request, "is_embedded", False) and isinstance(
                response, HttpResponse
            ):
                # Allow same-origin embedding inside the SPA shell.
                response["X-Frame-Options"] = "SAMEORIGIN"
                csp = response.get("Content-Security-Policy")
                if (
                    csp
                    and "frame-ancestors" in csp
                    and "frame-ancestors 'self'" not in csp
                ):
                    # Keep existing CSP; don't loosen broadly. SPA shell is same-origin.
                    pass
                response.xframe_options_exempt = False
            return response

        wrapped.admin_site = self
        return update_wrapper(wrapped, view)

    def register(self, model_or_iterable, admin_class=None, force=False, **options):
        try:
            super().register(model_or_iterable, admin_class, **options)
        except AlreadyRegistered:
            # Ignore exception if the model is already registered. It indicates that
            # another app has already registered it.
            if force:
                # Unregister the previous one and register ourselves
                self.unregister(model_or_iterable)
                super().register(model_or_iterable, admin_class, **options)


# Create a single admin site where all our apps will register their models
data_site = freppleAdminSite(name="data")

# Adding the admin modules of each installed application.
for app in settings.INSTALLED_APPS:
    try:
        mod = import_module("%s.admin" % app)
    except ImportError as e:
        # Silently ignore if its the admin module which isn't found
        if str(e) not in (
            "No module named %s.admin" % app,
            "No module named '%s.admin'" % app,
        ):
            raise e
