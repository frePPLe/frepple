# frePPLe SPA conversion notes

Architecture boundary and per-screen status for the Vue single-page
application (`freppledb/spa`, `freppledb/common/frontend/spa`).

## Boundary: admin forms stay in Django

Django admin/CRUD forms are **never** rendered in Vue. The Vue SPA renders
reports, dashboards, consoles and editors; all form-based screens stay
server-rendered and the SPA bridges to them via `useReportMeta`
`htmlFallback` → `ReportView` full-page navigation.

**Intentionally server-rendered (do not port to Vue):**

- `/detail/<app>/<model>/<id>/` — admin tab views; the first tab is the admin
  change form (e.g. `admin:input_item_change`).
- Admin add/change/delete under `/data/`.
- `data/login/`, password reset/confirm/change.
- `/preferences/`.
- Gantt mode, REST API browser, `uploads/`, `jsi18n/`, `svc/`.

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
| Report manager (SQL editor) | native |
| Apps | native |
| Inbox | native |

## Tests

`./frepplectl.py test freppledb.spa --noinput` → 101 tests OK.

The boundary is pinned by:

- `freppledb/spa/tests/test_redirect.py`
  - `test_admin_add_form_stays_server_rendered` (`/data/input/item/add/` → 200, `<form>`)
  - `test_password_reset_stays_server_rendered` (`/reset_password/` → 200, `<form>`)
  - `test_custom_template_not_redirected` (`/preferences/` → 200)
- `freppledb/spa/tests/test_playwright_spa.py` `VueSpaDetailTest`
  (SPA → legacy `/detail/…` + admin `<form>`, console gate clean)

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
