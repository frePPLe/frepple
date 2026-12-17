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

"""Sync report preference documents with data GET responses.

The client sends the version of the preference document it already holds
as X-Preferences-Version. A matching version needs no preference payload;
a stale version gets only the changed top-level keys.
"""

from copy import deepcopy
from hashlib import sha1, sha256
import json

from django.core.cache import cache
from django.db import DEFAULT_DB_ALIAS

PREFERENCES_VERSION_HEADER = "X-Preferences-Version"
DOCUMENT_CACHE_TIMEOUT = 60 * 60 * 24 * 3


def preference_version(prefs):
    if isinstance(prefs, dict) or isinstance(prefs, list):
        value = prefs
    elif prefs is None:
        value = {}
    else:
        value = prefs
    raw = json.dumps(value, sort_keys=True, separators=(",", ":"), default=str)
    return sha256(raw.encode("utf-8")).hexdigest()


def _document_key(request, report_key, version, database=None):
    user_id = getattr(getattr(request, "user", None), "pk", None) or ""
    db = database or getattr(request, "database", DEFAULT_DB_ALIAS)
    raw = "%s|%s|%s|%s" % (user_id, db, report_key, version)
    return "spa_preferences_doc_" + sha1(raw.encode("utf-8")).hexdigest()


def cache_preference_document(request, report_key, prefs, database=None):
    version = preference_version(prefs)
    if report_key:
        cache.set(
            _document_key(request, report_key, version, database),
            deepcopy(prefs if prefs is not None else {}),
            DOCUMENT_CACHE_TIMEOUT,
        )
    return version


def remember_preferences(request, prefs, database=None):
    versions = {}
    if isinstance(prefs, dict):
        for report_key, document in prefs.items():
            versions[report_key] = cache_preference_document(
                request, report_key, document, database
            )
    return versions


def diff_preferences(old, new):
    old = old if isinstance(old, dict) else {}
    new = new if isinstance(new, dict) else {}
    changes = {}
    for key in old:
        if key not in new:
            changes[key] = None
        elif old[key] != new[key]:
            changes[key] = new[key]
    for key in new:
        if key not in old:
            changes[key] = new[key]
    return changes


def _sync_result(request, report_key, prefs, database=None):
    current_version = cache_preference_document(request, report_key, prefs, database)
    client_version = request.headers.get(PREFERENCES_VERSION_HEADER) or ""
    if client_version and client_version == current_version:
        return None, current_version, False
    if client_version:
        old = cache.get(_document_key(request, report_key, client_version, database))
        if old is not None:
            if isinstance(old, dict) and (prefs is None or isinstance(prefs, dict)):
                changes = diff_preferences(old, prefs or {})
                return changes, current_version, bool(changes)
            if old != prefs:
                return prefs, current_version, True
            return None, current_version, False
    # Unknown or missing version: fall back to the complete document.
    if prefs is not None and prefs != {}:
        return prefs, current_version, True
    return None, current_version, False


def preference_changes(request, report_key, prefs, database=None):
    """Return (delta, current_version) for a data response."""
    delta, current_version, changed = _sync_result(request, report_key, prefs, database)
    return (delta if changed else None), current_version


def preference_sync_payload(request, report_key, prefs, database=None):
    """Return the version/delta fields for a JSON response."""
    delta, current_version, changed = _sync_result(request, report_key, prefs, database)
    payload = {"preferences_version": current_version}
    if changed:
        payload["preferences"] = delta
    return payload
