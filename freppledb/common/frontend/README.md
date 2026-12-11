# freppledb/common frontend SPA

Shared, app-agnostic Vue SPA shell.

The normative rule lives in `/AGENTS.md` (app ownership); this file
documents the resulting frontend convention.

## Ownership rule

All code that belongs to a specific app lives in that app's
`freppledb/<app>/frontend/src/` tree. `common` holds only code that is
genuinely shared by multiple apps: reusable components (`FreppleGrid`,
`FrepplePivotGrid`, `DetailHeader`, `D3Chart`, dialogs), directives
(`tooltip`), composables (`useReportScreen`, `useReportMeta`, ...), the
shell router, the stores, and the `common` app's own screens under
`src/apps/common/`.

## Routes are the registry

There is no central renderer registry. Each app router declares its
reports with factory props on the generic views:

- pivot reports: `rendererFactory` prop on `PivotReportView`
  (e.g. `pivot('/resource/', ..., (o) => createResourceRenderer(o))`)
- grid cell formatters: `formatterFactory` prop on `GridReportView`
  or directly on `<FreppleGrid>` (e.g. the execute screen)
- tree renderers: `treeFactory` prop on `GridReportView` / `PathReportView`

The factories live next to the reports that own them
(`<app>/frontend/src/charts/...`, `<app>/frontend/src/apps/common/...`
for the common app's own screens). `FreppleGrid`/`FrepplePivotGrid` install
the resulting globals before the colmodel is evaluated.

The backend mirrors this with per-app `register_spa_renderer()` calls in
each app's views package (`common` itself registers nothing); the route
tables mirror the Django url patterns (no catch-all dispatcher: a URL no
app declares gets the shell 404 page).

## Styling convention: no `<style>` blocks in Vue pages

Vue SFCs must not contain `<style>` blocks. Static styling has two homes:

- One-off rules on a single element go inline in the template
  (e.g. `style="cursor: default"`).
- Everything else lives in Django CSS: shared rules in
  `freppledb/common/static/css/frepple.scss` (compiled into every theme),
  app-specific rules in a plain file under that app's `static/` tree
  (e.g. `freppledb/forecast/static/forecast/editor.css`, linked by the
  classic template and injected into the SPA shell where needed).

Rationale: component `<style>` blocks bundle into per-app `style.css`
files that only some consumers load (the classic pages and the SPA shell
load different bundles), which silently drops rules. Django CSS is served
as-is to every consumer.

## Per-app static assets

Each app build emits `main.js` (+ `style.css` when the build produces
styles) under `freppledb/<app>/static/<app>/spa/` (see the app's
`frontend/vite.config.js` `assetFileNames`). The shell injects each loaded
app's `style.css` next to its main entry (`router/apps.js`). Only genuinely
shared tweaks belong in `common/frontend/src/assets/`. Do not put
app-specific styles in `common/frontend/src/assets/`.

## App loading

The server is the source of truth for which SPA apps exist: an installed
app shipping a built entry at `static/<label>/spa/main.js` is advertised
by `common.spa_apps.get_spa_apps()` into the bootstrap payload (no
descriptor module; adding an app is just installing it with its built
entry). The shell dynamically imports each entry (`router/apps.js`) and
sorts by the `order` each `main.js` exports; a `requiresSuperuser` export
hides superuser-only entries. Common never names individual apps.
