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
# NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHOR OR COPYRIGHT HOLDERS BE
# LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
# OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
# WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
#
"""The SPA route tables stay in sync with the Django url patterns.

The SPA has no catch-all dispatcher: every screen it serves has an explicit
route in the route table of the Django app that owns the report. These tests
pin that contract in both directions:

- every Django report that the SPA renders natively has a route,
- every route points at a URL that exists on the server.

They also pin the renderer registries: the backend decides which reports are
native (SPA_PIVOT_RENDERERS, SPA_GRID_RENDERERS), the frontend decides which
renderers it has. When the two drift apart, a report is announced as native
but cannot be rendered.
"""

import re
from pathlib import Path

from django.test import TestCase
from django.urls import get_resolver, resolve
from django.urls.resolvers import RegexPattern, URLPattern, URLResolver

from freppledb.common.report import (
    GridReport,
    SPA_GRID_RENDERERS,
    SPA_NATIVE_REPORT_TYPES,
    SPA_PIVOT_RENDERERS,
)

ROOT = Path(__file__).resolve().parents[3]

# The route table of every Django app that owns a Vue frontend.
ROUTE_TABLES = [
    "freppledb/common/frontend/src/apps/common/router.js",
    "freppledb/input/frontend/src/router.js",
    "freppledb/output/frontend/src/router.js",
    "freppledb/forecast/frontend/src/router.js",
    "freppledb/execute/frontend/src/router.js",
    "freppledb/executesql/frontend/src/router.js",
    "freppledb/reportmanager/frontend/src/router.js",
]

# A vue-router path parameter: ":name", ":name(regex)" and ":name(regex)?".
PARAM_RE = re.compile(r":[A-Za-z_][A-Za-z0-9_]*(\([^)]*\))?(\?)?")
# A quoted path in a route table.
QUOTED_RE = re.compile(r"['\"](/[^'\"]*)['\"]")
# A route declared as a helper call: grid('/path/', 'name', 'reportkey')
HELPER_RE = re.compile(r"\w+\(\s*'([^']*)'\s*,\s*'([^']*)'\s*,\s*'([^']*)'\s*\)")
OBJECT_RE = re.compile(r"path:\s*'([^']*)'.*?reportKey:\s*'([^']*)'")


def route_report_keys():
    """The report key declared by every route of the route tables."""
    keys = {}
    for table in ROUTE_TABLES:
        source = (ROOT / table).read_text()
        # Routes declared as a helper call: grid('/path/', 'name', 'reportkey')
        for match in HELPER_RE.finditer(source):
            keys[match.group(1)] = match.group(3)
        # Routes declared as an object literal: { path: '/path/', ... }
        for chunk in re.split(r"path:\s*'", source)[1:]:
            path, _, rest = chunk.partition("'")
            match = re.search(r"reportKey:\s*'([^']*)'", rest)
            if match:
                keys[path] = match.group(1)
    return keys


def route_paths():
    """All the paths declared by the route tables of the apps."""
    paths = set()
    for table in ROUTE_TABLES:
        source = (ROOT / table).read_text()
        for match in QUOTED_RE.finditer(source):
            path = match.group(1)
            # The context path of the app is not a route.
            if path.startswith("/spa/api/"):
                continue
            paths.add(path)
    return paths


def path_to_regex(path):
    """The regular expression a vue-router path matches."""
    parts = []
    position = 0
    for match in PARAM_RE.finditer(path):
        parts.append(re.escape(path[position : match.start()]))
        custom, optional = match.group(1), match.group(2)
        if custom:
            parts.append(custom)
        else:
            parts.append("[^/]+")
        if optional:
            parts[-1] = "(?:%s)?" % parts[-1]
        position = match.end()
    parts.append(re.escape(path[position:]))
    return "^" + "".join(parts) + "$"


def path_to_sample(path):
    """A concrete URL matching a vue-router path."""
    def replace(match):
        if match.group(2):
            # An optional parameter: leave it out.
            return ""
        return "X"

    return PARAM_RE.sub(replace, path)


def django_pattern_to_regex(pattern):
    """Normalize a Django url pattern into a regular expression.

    The resolver returns the route of a path() ("data/input/item/") and the
    regular expression of a re_path() ("^data/input/item/(.+)/$"). Both are
    turned into an anchored expression on the full path.
    """
    if isinstance(pattern, RegexPattern):
        regex = pattern.regex.pattern
        regex = "^/" + regex[1:] if regex.startswith("^") else "^/" + regex
        return regex if regex.endswith("$") else regex + "$"
    return "^/" + str(pattern) + "$"


def django_report_patterns():
    """The url patterns of the reports that the SPA renders natively."""
    patterns = {}

    def walk(resolver, prefix=""):
        for entry in resolver.url_patterns:
            if isinstance(entry, URLResolver):
                walk(entry, prefix + str(entry.pattern))
            elif isinstance(entry, URLPattern):
                view = getattr(entry.callback, "view_class", None)
                if view is None or not issubclass(view, GridReport):
                    continue
                if not view.is_spa_native():
                    continue
                pattern = django_pattern_to_regex(entry.pattern)
                patterns[pattern] = view

    walk(get_resolver())
    return patterns


def django_static_urls():
    """The static (non-regex) Django urls and the views they resolve to.

    A route pattern with converters ("/forecast/editor/<str:item>/") is
    sampled by replacing the converters with a value.
    """
    urls = {}

    def walk(resolver):
        for entry in resolver.url_patterns:
            if isinstance(entry, URLResolver):
                walk(entry)
            elif isinstance(entry, URLPattern) and not isinstance(
                entry.pattern, RegexPattern
            ):
                url = re.sub(r"<[^>]+>", "X", "/" + str(entry.pattern))
                view = getattr(entry.callback, "view_class", None)
                urls.setdefault(url, set()).add(view)

    walk(get_resolver())
    return urls


def report_key_of(view):
    if view is None or not issubclass(view, GridReport):
        return None
    return "%s.%s" % (view.__module__, view.__name__)


class SpaRouteTableTest(TestCase):
    """The route tables mirror the Django url patterns."""

    # Endpoints of the forecast editor. They are requested over XHR by the
    # editor widget and are never navigated to, so they need no route.
    XHR_ONLY_URLS = {
        "/forecast/detail/",
        "/forecast/itemtree/",
        "/forecast/locationtree/",
        "/forecast/customertree/",
        # The schema browser of the SQL report editor.
        "/reportmanager/schema/",
    }

    def test_every_native_report_has_a_route(self):
        patterns = django_report_patterns()
        self.assertTrue(patterns, "no native report found")
        routes = {path_to_regex(path) for path in route_paths()}
        missing = sorted(
            "%s (%s)" % (pattern, view.__name__)
            for pattern, view in patterns.items()
            if pattern not in routes
        )
        self.assertEqual(
            missing, [], "these native reports have no route in the SPA"
        )

    def test_every_route_exists_on_the_server(self):
        for path in sorted(route_paths()):
            sample = path_to_sample(path)
            try:
                resolve(sample)
            except Exception as error:
                self.fail("the route %s does not exist on the server: %s" % (path, error))

    def test_route_tables_are_unique(self):
        # Two apps declaring the same path would make the winner depend on
        # the order in which the app bundles are loaded.
        seen = {}
        for path in sorted(route_paths()):
            regex = path_to_regex(path)
            self.assertNotIn(
                regex, seen, "the route %s is declared twice" % path
            )
            seen[regex] = path

    def test_report_keys_match_the_server(self):
        # The report key of a route is the key of the Django report it
        # serves: the SPA fetches the preferences of the report with it.
        keys = route_report_keys()
        self.assertTrue(keys, "no route declares a report key")
        for path, report_key in sorted(keys.items()):
            match = resolve(path_to_sample(path))
            view = getattr(match.func, "view_class", None)
            self.assertIsNotNone(view, "the route %s has no view" % path)
            self.assertEqual(
                report_key,
                "%s.%s" % (view.__module__, view.__name__),
                "the route %s declares the wrong report key" % path,
            )

    def test_every_report_route_declares_a_report_key(self):
        keys = route_report_keys()
        for path in sorted(route_paths()):
            match = resolve(path_to_sample(path))
            view = getattr(match.func, "view_class", None)
            if view is None or not issubclass(view, GridReport):
                continue
            self.assertIn(
                path, keys, "the route %s does not declare a report key" % path
            )

    def test_no_server_url_is_swallowed_by_a_report_route(self):
        # A report route with a parameter (e.g. "/forecast/:name(.+)/")
        # matches every URL under its prefix. A static Django URL that is
        # served by another view must be declared explicitly, or the SPA
        # claims a page it cannot render (the forecast editor regression).
        keys = route_report_keys()
        report_routes = [
            (path, path_to_regex(path)) for path in keys
        ]
        other_routes = [
            path_to_regex(path) for path in route_paths() if path not in keys
        ]
        swallowed = []
        for url, views in sorted(django_static_urls().items()):
            if url in self.XHR_ONLY_URLS:
                continue
            matching = [
                path for path, regex in report_routes if re.match(regex, url)
            ]
            if not matching:
                continue
            # A declared non-report route (a screen or a server page) wins.
            if any(re.match(regex, url) for regex in other_routes):
                continue
            # Or the report route serves exactly this report.
            served = {report_key_of(view) for view in views}
            if any(keys[path] in served for path in matching):
                continue
            swallowed.append("%s (declared as %s)" % (url, matching[0]))
        self.assertEqual(
            swallowed,
            [],
            "these server URLs are only reachable through a parameterized "
            "report route: declare an exact route for them",
        )


class SpaRendererRegistryTest(TestCase):
    """The frontend renderer registries match the backend classification."""

    def renderer_keys(self, table):
        source = (ROOT / table).read_text()
        body = source.split("const RENDERERS = {", 1)[1]
        return set(re.findall(r"^\s{2}([A-Za-z_][A-Za-z0-9_]*):", body, re.M))

    def test_pivot_renderers_match(self):
        keys = self.renderer_keys(
            "freppledb/common/frontend/src/charts/pivot/registry.js"
        )
        self.assertEqual(keys, set(SPA_PIVOT_RENDERERS))

    def test_grid_renderers_match(self):
        keys = self.renderer_keys(
            "freppledb/common/frontend/src/charts/grid/registry.js"
        )
        self.assertEqual(keys, set(SPA_GRID_RENDERERS))

    def test_tree_renderers_cover_the_native_tree_reports(self):
        keys = self.renderer_keys(
            "freppledb/common/frontend/src/charts/tree/registry.js"
        )
        # The calendardetail report has its own screen, the other native
        # report types are rendered as a tree grid.
        self.assertEqual(keys, set(SPA_NATIVE_REPORT_TYPES) - {"calendardetail"})
