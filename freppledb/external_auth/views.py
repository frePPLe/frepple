# SPDX-FileCopyrightText: 2024 Frepple bv
# SPDX-License-Identifier: MIT

from django.conf import settings
from django.core.exceptions import ImproperlyConfigured
from django.http import HttpResponseRedirect


def login(request, extra_context=None):
    next = request.GET.get("next", None)
    if next:
        request.session["next"] = next
    for provider in settings.SOCIALACCOUNT_PROVIDERS.keys():
        # We expect to find only 1 provider
        return HttpResponseRedirect("/accounts/%s/login/?process=login" % provider)
    raise ImproperlyConfigured("No external authentication provider is configured")
