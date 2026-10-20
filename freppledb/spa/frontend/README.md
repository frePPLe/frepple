# freppledb/common frontend SPA

Shared, app-agnostic Vue SPA shell.

- Imports from `@input` are allowed ONLY in `src/reports/registry.js`.
- Reports specific to the `input` app live under `freppledb/input/frontend/src/spa/`.
- Do not add app-specific code here; register it via the report registry.
