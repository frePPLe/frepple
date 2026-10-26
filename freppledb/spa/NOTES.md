# frePPLe SPA conversion notes

Architecture boundary and per-screen status for the Vue single-page
application (`freppledb/spa`).

## Boundary: admin forms stay in Django

Django admin/CRUD forms are **never** rendered in Vue. The Vue SPA renders
reports, dashboards, consoles and editors; all form-based screens stay
server-rendered and are opened on the server (the navigation bar only keeps a
URL in the shell when the SPA has a route for it).

**Intentionally server-rendered (do not port to Vue):**

- `/detail/<app>/<model>/<id>/` — admin tab views; the first tab is the admin
  change form (e.g. `admin:input_item_change`).
- Admin add/change/delete under `/data/`.
- `data/login/`, password reset/confirm/change.
- `/preferences/`.
- Gantt mode, REST API browser, `uploads/`, `jsi18n/`, `svc/`.

## Routes: explicit, no dispatcher

The SPA has **no catch-all dispatcher**. Every screen it serves has an
explicit route in the route table of the Django app that owns the report:

- `freppledb/spa/frontend/src/apps/common/router.js` — shell screens and the
  common grids.
- `freppledb/<app>/frontend/src/router.js` — the routes of that app, loaded
  dynamically by `freppledb/spa/frontend/src/router/apps.js`.

A URL without a route does not exist in the SPA: the shell answers with the
`NotFound` page. The route tables mirror the Django url patterns, and
`freppledb/spa/tests/test_routes.py` fails when they drift apart (a new
Django report without a route, or a route without a server URL).

The screens themselves are rendered by five reusable views: `GridReportView`
and `PivotReportView` in the shell, `OperationPlanReportView`,
`CalendarDetailReportView` and `PathReportView` in the input app. They
resolve `?format=meta` of the current route and show the 404 page when the
backend answers with another kind of report.

## Preferences: a document of their own

The report metadata (`?format=meta`) and the preferences of the user are two
separate requests, like the server rendered page (which publishes the
preferences as `window.preferences`) and its data request:

- `?format=meta` — the metadata of the report: the columns, the title, the
  permissions, the time buckets, ...
- `GET /settings/?reportkey=<key>` — the preference document of the report:
  the column layout, the filter, the page, the favorites. The report key is
  declared by the route (`meta.reportKey`), so that both requests can be
  fired in parallel.

`freppledb/spa/frontend/src/composables/useReportScreen.js` merges both into
the metadata the screens consume. The favorites are part of the preference
document: `window.preferences.favorites` and `window.favorites` point at the
same object, so that a preference write does not drop a favorite.

## Native in the SPA

| Screen | Status |
| --- | --- |
| Shell / bootstrap | native |
| Cockpit dashboard (async widgets, repeat) | native |
| Standard grids | native |
| Formatter grids: problem, constraint, demand, deliveryorder, userlist, commentlist, follower, reportlist | native |
| Pivots (8 renderers) | native |
| Operationplan (table / kanban / calendar) | native (not gantt) |
| Pegging | native |
| Calendar detail (auto-refresh) | native |
| Supply path (collapse / level controls) | native |
| Execute (launch tasks) | native |
| Execute SQL | native |
| Forecast editor (hosted widget) | native |
| Report manager (SQL editor) | native |
| Apps | native |
| Inbox | native |

## Hosted widgets

Two screens host a prebuilt app bundle instead of reimplementing it: the
operationplan detail panel (`/static/input/main.js`) and the forecast editor
(`/static/forecast/main.js`, wrapped by
`freppledb/forecast/frontend/src/views/ForecastEditorView.vue`).

The bundle is loaded once, so it owns a request/response protocol over
CustomEvents: the SPA dispatches `mount-request` with the host element and
waits for `mounted`, and `unmount-request` on navigation. The classical pages
that embed the same bundle keep their own mount-on-ready path.

The forecast editor needs globals that the classic page publishes inline in
`freppledb/forecast/templates/forecast.html`: the SPA view fetches the same
context from `/forecast/editor/?format=json` and its preferences from
`/settings/?reportkey=freppledb.forecast.planning`. Its stylesheet lives in
`freppledb/forecast/frontend/src/assets/editor.css` and is linked by both
pages (`/static/forecast/main.css`).

A browser navigation to `/forecast/editor/` serves the shell (like the
reports and the report manager); `?_server=1` keeps the classic widget page
reachable, and `?format=json` returns the context.

D3 is a module dependency: the pnpm package `d3@3.5.17`, imported once in
`d3/client.js` and imported from there by every screen (relatively inside the
spa frontend, `import { d3 } from '@spa'` in the app packages). There is no
provide/inject seam: a module import is already shared and testable. The
header/tooltip helper that used to be a global in frepple.js lives in
`d3/graph.js`; its data-dependent parts (time buckets, number formatter) are
configured per screen with `configureGraph()`, so no Vue code reads
`window.timebuckets` or `window.grid`.

Vue owns the chart lifecycle. Renderers implement `mount(el, data?, args?)`,
`update(data)` and `destroy(el?)`; `d3/lifecycle.js` is the single seam that
calls them, and `useD3Chart()` (with `D3Chart.vue` as its declarative
wrapper) adds the template ref, `ResizeObserver`, data watching and
unmount cleanup. Feature methods (`init`, `crosses`, `setEvents`,
`drawFocus`, `installGlobals`, `globals`) stay with the screen that owns the
renderer.

The supply path / where-used graph (`input/frontend/src/charts/tree/path.js`)
keeps classic parity beyond drawing: it fits the visible nodes into the graph
panel through a computed `viewBox`, draws the per-level +/- collapse controls
(hover/click/zoom) and lets the user resize the panel with the bottom drag
handle. Node hover shows the instant `#buffer-tooltip` and highlights the
matching grid rows; hovering a grid row pans to the node and plays the shake
highlight after the classic one-second delay. The graph styles from
`input/path.html` are injected once by the renderer (`#frepple-path-styles`),
because the app router bundles are built in library mode and carry no CSS.

Remaining window globals (`reportkey`, `initialfilter`, `default_sort`,
`currency`, `cross`/`cross_idx`/`timebuckets`, `actions`, the horizon/view
dates, `grid.pivotcolumns`, the tree formatters) are the classic
frepple.js/jqGrid contract: frepple.js reads them by identifier. They are
published by `installGlobals()` in `FreppleGrid`/`FrepplePivotGrid` and by
`useOperationPlanReport`, and are not used by the d3 renderers.

d3 v3 is a UMD bundle that reads the global `this` at module level;
`freppledb/spa/frontend/d3Interop.js` binds its wrapper call to `globalThis`
at build time (shell, shared and both widget builds). The legacy dashboard
widget snippets run through `useWidgetSnippet()` and receive `d3`/`graph` as
parameters of their `new Function` scope. The two standalone widget pages
(`ForecastGraph.vue`, `InventoryGraphCard.vue`) keep their own d3 import:
their bundles are not part of the SPA. The widget bundles carry their own
d3, so the classic pages that embed them no longer load
`static/js/d3.min.js`. Tests pin that `window.d3` stays undefined and that
only `d3/client.js` names the package on the SPA side.

## Tests

`./frepplectl.py test freppledb.spa --noinput` → 150 tests OK.

The boundary is pinned by:

- `freppledb/spa/tests/test_routes.py`
  - `test_every_native_report_has_a_route` (every native report has a route)
  - `test_every_route_exists_on_the_server` (every route is a real URL)
  - `test_report_keys_match_the_server` (the report key of a route is the key
    of the Django report it serves)
  - `test_pivot_renderers_match` / `test_grid_renderers_match` (the frontend
    registries match `SPA_PIVOT_RENDERERS` / `SPA_GRID_RENDERERS`)
- `freppledb/spa/tests/test_preferences.py`
  - the metadata carries no preferences, the settings endpoint returns the
    preference document of a report
- `freppledb/spa/tests/test_redirect.py`
  - `test_admin_add_form_stays_server_rendered` (`/data/input/item/add/` → 200, `<form>`)
  - `test_password_reset_stays_server_rendered` (`/reset_password/` → 200, `<form>`)
  - `test_custom_template_not_redirected` (`/preferences/` → 200)
- `freppledb/spa/tests/test_playwright_spa.py` `VueSpaNotFoundTest`
  (a URL without a route shows the 404 page, the SPA does not hand it over
  to the server) and `VueSpaDetailTest` (the detail pages are server screens)

## Cleanup rule

Dead static assets only, each batch gated by a review list; never delete
templates without a zero-reference grep.

Deleted (provably dead; minified counterparts exist and are what templates
load):

- `static/chunks/index-DcNlVx-A.js` (leftover preview build chunk)
- `static/js/bootstrap.js`, `static/js/d3.js`, `static/js/jquery-3.6.0.js`,
  `static/js/typeahead.bundle.js`, `static/js/bootstrap.min.js.map`
- `static/css/font-awesome.css`

Keep (dynamic or admin-critical): `js/i18n/grid.locale-*.js`,
`common/static/admin/**`, wizard images, admin widget templates.

## Known flake

Intermittent Postgres flush deadlock at Playwright teardown; mitigated by
`time.sleep(1.0)` after the page is closed and before `super().tearDown()` in
`freppledb/common/tests/playwrightsetup.py`.
