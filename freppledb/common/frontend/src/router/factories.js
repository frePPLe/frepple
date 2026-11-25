/*
 * Shared route-table helpers (routes are the registry).
 *
 * Each app router keeps its explicit route table, but the 5-line
 * `(path, name, reportKey, factory...) => ({...})` lambdas were identical
 * across apps. These factories live in common because they are genuinely
 * shared; app code (reportKeys, renderer/formatter/tree factories) stays
 * in the owning app's router.
 */

export const gridRoute = (component, app) =>
  (path, name, reportKey, formatterFactory, treeFactory) => ({
    path,
    name,
    component,
    props: { formatterFactory, treeFactory },
    meta: { app, reportKey },
  })

export const pivotRoute = (component, app) =>
  (path, name, reportKey, rendererFactory) => ({
    path,
    name,
    component,
    props: { rendererFactory },
    meta: { app, reportKey },
  })

export const treeRoute = (component, app) =>
  (path, name, reportKey, treeFactory) => ({
    path,
    name,
    component,
    props: { treeFactory },
    meta: { app, reportKey },
  })
