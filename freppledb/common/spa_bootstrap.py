# SPDX-FileCopyrightText: 2026 Frepple bv
# SPDX-License-Identifier: MIT

"""
Server-rendered bootstrap configuration for the SPA shell.

The payload is embedded as a JSON script node in ``spa/shell.html`` and
consumed once by the frontend bootstrap, so the shell no longer needs a
public ``window.__SPA__`` global.
"""

import json

from django.conf import settings
from django.db import DEFAULT_DB_ALIAS

from freppledb import __version__
from freppledb.common.spamenus import get_menu_version


def shell_bootstrap_payload(request):
    """Values the SPA needs before its first API request."""
    db = getattr(request, "database", DEFAULT_DB_ALIAS)
    return {
        "base": getattr(request, "prefix", "") or "",
        "version": __version__,
        "branding": settings.BRANDING,
        "menu_version": get_menu_version(db),
        "debug": bool(settings.DEBUG),
    }


def shell_bootstrap_json(request):
    """JSON encoding of the shell bootstrap, safe to inline in the template."""
    return json.dumps(shell_bootstrap_payload(request)).replace("<", "\\u003c")
