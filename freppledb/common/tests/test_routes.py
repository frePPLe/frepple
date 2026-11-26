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

They also pin the route-owned renderers: the backend decides which reports
are native while each app route owns its renderer factories
(rendererFactory / formatterFactory / treeFactory props). When the two drift
apart, a report is announced as native but cannot be rendered.
"""

import re
from pathlib import Path

from django.test import TestCase
from django.urls import get_resolver, resolve
from django.urls.resolvers import RegexPattern, URLPattern, URLResolver

from freppledb.common.report import GridReport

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
    "freppledb/wizard/frontend/src/router.js",
]

# A vue-router path parameter: ":name", ":name(regex)" and ":name(regex)?".
PARAM_RE = re.compile(r":[A-Za-z_][A-Za-z0-9_]*(\([^)]*\))?(\?)?")
# A quoted path in a route table.
QUOTED_RE = re.compile(r"['\"](/[^'\"]*)['\"]")
# A route declared as a helper call: grid('/path/', 'name', 'reportkey', ...)
HELPER_RE = re.compile(r"\w+\(\s*'([^']*)'\s*,\s*'([^']*)'\s*,\s*'([^']*)'")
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
            # Legacy admin fallback routes are generic catch-alls bridged into
            # the SPA; they do not map 1:1 to a single Django URL sample.
            if path.startswith("/data/:app/:model") or path == "/data/:pathMatch(.*)*":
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
    """Every native report has a route-owned renderer (routes are the registry).

    Pivot renderers, grid formatters and tree renderers live in the app that
    owns the report and are wired via the route's ``rendererFactory`` /
    ``formatterFactory`` / ``treeFactory`` props; there is no central
    registry. The backend sets (populated by per-app
    ``register_spa_renderer`` calls) declare which ids render natively.
    """

    def test_no_central_pivot_registry(self):
        self.assertFalse(
            (
                ROOT / "freppledb/common/frontend/src/charts/pivot/registry.js"
            ).exists(),
            "pivot renderers must be owned by app routes, not a central registry",
        )

    def test_pivot_routes_declare_factories(self):
        for table in (
            "freppledb/output/frontend/src/router.js",
            "freppledb/forecast/frontend/src/router.js",
        ):
            source = (ROOT / table).read_text()
            self.assertIn("rendererFactory", source, table)
        for factory in (
            "freppledb/output/frontend/src/charts/pivot/resource.js",
            "freppledb/output/frontend/src/charts/pivot/buffer.js",
            "freppledb/output/frontend/src/charts/pivot/demand.js",
            "freppledb/output/frontend/src/charts/pivot/demandForecast.js",
            "freppledb/output/frontend/src/charts/pivot/operation.js",
            "freppledb/output/frontend/src/charts/pivot/orderSummary.js",
            "freppledb/forecast/frontend/src/charts/pivot/forecast.js",
        ):
            self.assertTrue(
                (ROOT / factory).exists(), "missing pivot renderer %s" % factory
            )

    def test_no_central_grid_registry(self):
        self.assertFalse(
            (
                ROOT / "freppledb/common/frontend/src/charts/grid/registry.js"
            ).exists(),
            "grid formatters must be owned by app routes, not a central registry",
        )

    def test_grid_routes_declare_factories(self):
        for table, factory in (
            (
                "freppledb/output/frontend/src/router.js",
                "createProblemFormatters",
            ),
            (
                "freppledb/input/frontend/src/router.js",
                "createDemandFormatters",
            ),
            (
                "freppledb/common/frontend/src/apps/common/router.js",
                "createUserFormatters",
            ),
            (
                "freppledb/reportmanager/frontend/src/router.js",
                "createReportFormatters",
            ),
        ):
            source = (ROOT / table).read_text()
            self.assertTrue(
                "formatterFactory" in source or "gridRoute" in source,
                table,
            )
            self.assertIn(factory, source, table)
        for module in (
            "freppledb/output/frontend/src/charts/grid/formatters.js",
            "freppledb/input/frontend/src/charts/grid/formatters.js",
            "freppledb/common/frontend/src/apps/common/formatters.js",
            "freppledb/execute/frontend/src/charts/grid/formatters.js",
            "freppledb/reportmanager/frontend/src/charts/grid/formatters.js",
        ):
            self.assertTrue(
                (ROOT / module).exists(), "missing grid formatters %s" % module
            )

    def test_backend_registrations_match_contract(self):
        # The backend declaration of native renderers is populated by
        # per-app register_spa_renderer calls (common starts empty). This
        # pins the contract: adding/removing a native report updates both
        # the owning app's registration and its route factory.
        import freppledb.common.views
        import freppledb.execute.views
        import freppledb.forecast.views
        import freppledb.input.views
        import freppledb.output.views
        import freppledb.reportmanager.views
        from freppledb.common import report as report_module

        self.assertEqual(
            set(report_module.SPA_PIVOT_RENDERERS),
            {
                "buffer",
                "resource",
                "demand",
                "demand_forecast",
                "operation",
                "purchase_order_summary",
                "distribution_order_summary",
                "forecast",
            },
        )
        self.assertEqual(
            set(report_module.SPA_GRID_RENDERERS),
            {
                "problem",
                "demand",
                "deliveryorder",
                "userlist",
                "commentlist",
                "follower",
                "execute",
                "reportlist",
            },
        )
        self.assertEqual(
            set(report_module.SPA_NATIVE_REPORT_TYPES),
            {"pegging", "calendardetail", "path"},
        )

    def test_every_app_registers_its_own_renderers(self):
        # Common must not name other apps' renderer ids: each registration
        # call lives in the owning app's views package.
        ownership = {
            "freppledb/output/views/__init__.py": [
                '"pivot"',
                '"buffer"',
                '"problem"',
                '"native"',
                '"pegging"',
            ],
            "freppledb/input/views/__init__.py": [
                '"grid"',
                '"demand"',
                '"native"',
                '"path"',
            ],
            "freppledb/forecast/views.py": ['"pivot"', '"forecast"'],
            "freppledb/execute/views.py": ['"grid"', '"execute"'],
            "freppledb/reportmanager/views.py": ['"grid"', '"reportlist"'],
            "freppledb/common/views.py": ['"grid"', '"userlist"'],
        }
        for relpath, markers in ownership.items():
            source = (ROOT / relpath).read_text()
            self.assertIn("register_spa_renderer", source, relpath)
            for marker in markers:
                self.assertIn(marker, source, "%s: %s" % (relpath, marker))

    def test_no_central_tree_registry(self):
        self.assertFalse(
            (
                ROOT / "freppledb/common/frontend/src/charts/tree/registry.js"
            ).exists(),
            "tree renderers must be owned by app routes, not a central registry",
        )

    def test_tree_routes_declare_factories(self):
        for table, factory in (
            (
                "freppledb/input/frontend/src/router.js",
                "createPathRenderer",
            ),
            (
                "freppledb/output/frontend/src/router.js",
                "createPeggingRenderer",
            ),
            (
                "freppledb/forecast/frontend/src/router.js",
                "createPeggingRenderer",
            ),
        ):
            source = (ROOT / table).read_text()
            self.assertIn("treeFactory", source, table)
            self.assertIn(factory, source, table)
        for module in (
            "freppledb/input/frontend/src/charts/tree/path.js",
            "freppledb/output/frontend/src/charts/tree/pegging.js",
        ):
            self.assertTrue(
                (ROOT / module).exists(), "missing tree renderer %s" % module
            )
