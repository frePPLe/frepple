# Repository instructions for coding agents

## App ownership rule (normative)

Code that belongs to a Django app lives in that app's own tree.
`freppledb/common` holds only code that is genuinely shared by multiple
apps (generic shells, infra, directives, stores). This applies to both
the Python backend and the Vue frontend.

Concretely:

- Frontend: app code lives in `freppledb/<app>/frontend/src/`. Per-app
  D3 renderers, cell formatters, views, routers, styles and the app's
  `spa.py` descriptor all live there. Shared shells (`FreppleGrid`,
  `FrepplePivotGrid`, `DetailHeader`, `D3Chart`), generic views
  (`GridReportView`, `PivotReportView`), composables, the shell router,
  stores, `i18n` and directives live in
  `freppledb/common/frontend/src/`. The common app's own screens live
  under `common/frontend/src/apps/common/` (that *is* app code, just for
  the common app).
- Backend: each app registers what it owns. Renderer ids are registered
  via `GridReport.register_spa_renderer()` called from the owning app's
  views package (`common` registers nothing). SPA apps are advertised via
  each app's `freppledb/<app>/spa.py` descriptor (`SPA_ENTRY`,
  `SPA_ORDER`, optional `spa_visible_to_user`), aggregated by
  `common.spa_views.get_spa_apps()`.
- Routes are the registry: there are no central renderer registries.
  Each app router wires its reports with `rendererFactory` /
  `formatterFactory` / `treeFactory` props on the generic views. Never
  reintroduce `common/frontend/src/charts/*/registry.js` or hardcoded
  per-app lists (`SPA_APPS`, `FALLBACK_SPA_APPS`) in common.
- Per-app styles ship with the app: `freppledb/<app>/frontend/src/assets/`
  built to `<app>/static/<app>/spa/style.css` (vite `assetFileNames`),
  injected by the shell loader next to the app's `router.js`. Never put
  app-specific styles in `common/frontend/src/assets/`.
- Import aliases: app → common source imports use `@spa/…`
  (bundled copy; `@spa` bare is the shared runtime, never a source path).
  Common utils via `@common/…`, same-app deep imports via `@/…`,
  siblings via `./`/`../`. Cross-app imports (`forecast` → `input`/`output`
  renderers and views) stay explicit relative paths — sanctioned,
  documented exceptions. Never import common sources via deep relative
  paths (`.../common/frontend/src/...`); never invent `@input`/`@output`
  aliases.

## References

- `freppledb/common/frontend/README.md` — the full frontend convention.
- `doc/developer-guide/pivot-parity-checklist.rst` — report parity method.
- `freppledb/common/tests/test_app_boundaries.py` — CI enforcement of
  this rule. If your change trips one of its assertions, restructure the
  change (move the code to the owning app) instead of weakening the test.

## Working method

Read an existing module before writing it: never overwrite a file without
checking its current content first, and keep unrelated existing code
(byte-identical where possible) when appending to a file.
