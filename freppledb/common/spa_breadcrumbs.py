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
Session-backed breadcrumb trail shared by the legacy Django pages and
the SPA shell.

The legacy UI keeps the trail in the Django session
(``common/templatetags.py``: ``session["crumbs"][prefix]`` is a list of
``(title, html, path)`` tuples, per scenario prefix). The session cookie
is shared across browser tabs and survives a page refresh, which is
exactly the behavior the SPA must replicate: its in-memory Pinia trail
alone resets on every reload and every new tab.

This module is the bridge between the two representations:

- :func:`crumbs_payload` converts the stored legacy tuples into the
  ``[{"title": ..., "url": ...}]`` shape the SPA store seeds from.
- :func:`store_breadcrumbs` converts a SPA trail back into legacy tuples
  (same HTML generation and path-only third element the template tag and
  ``adminforms`` delete-pop logic expect) and replaces the session entry
  wholesale. Cross-tab policy is last-writer-wins, matching the old
  session races.
"""

import json
import re
from urllib.parse import parse_qs, quote, unquote, urlsplit

from django.utils.encoding import iri_to_uri
from django.utils.html import escape
from django.utils.text import capfirst

# Matches MAX_CRUMBS in common/templatetags.py (kept local to avoid
# importing the template-tag library, with its bootstrap3 dependency,
# from the SPA views).
MAX_CRUMBS = 10

_HREF_RE = re.compile(r'href="([^"]*)"')


def _strip_prefix(path, prefix):
    if prefix and (path == prefix or path.startswith(prefix + "/")):
        return path[len(prefix) :] or "/"
    return path


def _url_from_tuple(prefix, html, path):
    """
    Reconstruct the SPA-internal URL for one stored legacy tuple.

    SPA trails store the scenario prefix baked into the URL (route
    fullPaths; see BreadcrumbsBar.go and _crumbBelongsHere), and the
    legacy href already carries it, so keep it. The path-only fallback
    (tuple[2], prefix-less by construction) gains the prefix.
    """
    match = _HREF_RE.search(html or "")
    if match:
        parsed = urlsplit(match.group(1))
        p = unquote(parsed.path)
        if parsed.query:
            return "%s?%s" % (p, parsed.query)
        return p
    if isinstance(path, str) and path.startswith("/"):
        return "%s%s" % (prefix, path)
    return ""


def crumbs_payload(session, prefix):
    """Session trail for ``prefix`` as ``[{"title": ..., "url": ...}]``."""
    try:
        by_prefix = session.get("crumbs") if hasattr(session, "get") else None
    except Exception:
        by_prefix = None
    if not isinstance(by_prefix, dict):
        return []
    cur = by_prefix.get(prefix) or []
    if not isinstance(cur, (list, tuple)):
        return []
    out = []
    for entry in cur:
        try:
            title = str(entry[0]).strip()
            html = entry[1] if len(entry) > 1 else ""
            path = entry[2] if len(entry) > 2 else ""
        except Exception:
            continue
        if not title or title.lower() == "home":
            continue
        url = _url_from_tuple(prefix, html, path)
        if not url.startswith("/"):
            continue
        out.append({"title": capfirst(title), "url": url})
    return out[-MAX_CRUMBS:]


def _legacy_tuple(prefix, title, path, query):
    # Mirror CrumbsNode: a bare ?noautofilter (without parentreference,
    # the MO-search special case) is dropped from the crumb URL.
    args = ""
    if query:
        # keep_blank_values: a bare "?noautofilter" has no "=", and plain
        # parse_qs drops blank-valued keys (the legacy req.GET keeps them).
        keys = parse_qs(query, keep_blank_values=True)
        if not ("noautofilter" in keys and "parentreference" not in keys):
            args = "?%s" % iri_to_uri(query)
    html = '<li class="breadcrumb-item"><a href="%s%s%s">%s</a></li>' % (
        prefix,
        quote(path, safe="/"),
        args,
        str(escape(capfirst(title))),
    )
    return (title, html, path)


def _clean_crumbs(prefix, crumbs):
    """Validate/normalize a SPA trail into (title, path, query) triples."""
    cleaned = []
    if not isinstance(crumbs, (list, tuple)):
        return cleaned
    for crumb in crumbs:
        if not isinstance(crumb, dict):
            continue
        title = crumb.get("title")
        url = crumb.get("url")
        if not isinstance(title, str) or not isinstance(url, str):
            continue
        title = title.strip()
        if not title or title.lower() == "home":
            continue
        if not url.startswith("/"):
            continue
        parts = urlsplit(url)
        if parts.scheme or parts.netloc:
            continue
        path = _strip_prefix(unquote(parts.path), prefix)
        if not path.startswith("/") or path == "/":
            continue
        # Dedup by title (case-insensitive), move to end: same rule as
        # the SPA store and the legacy template tag.
        cleaned = [c for c in cleaned if c[0].lower() != title.lower()]
        cleaned.append((title, path, parts.query))
    return cleaned[-MAX_CRUMBS:]


def store_breadcrumbs(session, prefix, crumbs):
    """
    Replace the session trail for ``prefix`` with a SPA trail.

    Mutates the ``session`` mapping (a Django session or a plain dict in
    tests) and returns the canonical payload for the stored trail.
    """
    cleaned = _clean_crumbs(prefix, crumbs)
    tuples = [_legacy_tuple(prefix, t, p, q) for t, p, q in cleaned]
    try:
        by_prefix = session.get("crumbs")
    except Exception:
        by_prefix = None
    if not isinstance(by_prefix, dict):
        by_prefix = {}
    by_prefix = dict(by_prefix)
    by_prefix[prefix] = tuples
    session["crumbs"] = by_prefix
    return crumbs_payload(session, prefix)


def breadcrumbs_for_request(request, prefix=None):
    """Payload for a request's session; prefix defaults to the request's."""
    if prefix is None:
        prefix = getattr(request, "prefix", "") or ""
    session = getattr(request, "session", None)
    if session is None:
        return []
    return crumbs_payload(session, prefix)


def breadcrumbs_json_for_request(request, prefix=None):
    """JSON encoding of the session trail, safe to inline in shell.html."""
    payload = breadcrumbs_for_request(request, prefix)
    return json.dumps(payload).replace("<", "\\u003c")
