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
from freppledb.common.spa_breadcrumbs import breadcrumbs_for_request


def shell_bootstrap_payload(request, breadcrumbs=None):
    """Values the SPA needs before its first API request."""
    db = getattr(request, "database", DEFAULT_DB_ALIAS)
    if breadcrumbs is None:
        breadcrumbs = breadcrumbs_for_request(request)
    return {
        "base": getattr(request, "prefix", "") or "",
        "version": __version__,
        "branding": settings.BRANDING,
        "breadcrumbs": breadcrumbs,
        "menu_version": get_menu_version(db),
        "debug": bool(settings.DEBUG),
    }


def shell_bootstrap_json(request, breadcrumbs=None):
    """JSON encoding of the shell bootstrap, safe to inline in the template."""
    return json.dumps(
        shell_bootstrap_payload(request, breadcrumbs=breadcrumbs)
    ).replace("<", "\\u003c")
