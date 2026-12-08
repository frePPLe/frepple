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

## Per-app static assets

Each app build emits `main.js` + `style.css` under
`freppledb/<app>/static/<app>/spa/` (see the app's
`frontend/vite.config.js` `assetFileNames`). The shell injects each loaded
app's `style.css` next to its main entry (`router/apps.js`), so
app-specific styles (e.g. output's pivot cell colors in the
`ResourceReportView.vue` `<style>` block) ship with the app. A style used
by only one Vue component lives in that component's file; only genuinely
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
