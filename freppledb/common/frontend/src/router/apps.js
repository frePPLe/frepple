/*
 * SPDX-FileCopyrightText: 2026 frePPLe bv
 * SPDX-License-Identifier: MIT
 */

/*
 * Dynamically imported per-app route tables.
 *
 * The server is the source of truth: bootstrap advertises every installed
 * app that ships a built SPA entry (static/<label>/spa/main.js, see
 * freppledb/common/spa_apps.py). Common never names individual apps here.
 * Order and visibility live in the frontend: each main.js exports
 * `order` (and optionally `requiresSuperuser`). A URL that no app
 * declares does not exist in the SPA and is answered with a 404 page.
 */

export async function loadAppRoutes(apps, options = {}) {
  const routes = [];
  const list = Array.isArray(apps) ? apps : [];
  const debug = !!options.debug;
  const user = options.user || null;
  const loaded = (
    await Promise.all(
      list.map(async (app) => {
        if (!app || !app.entry) return null;
        try {
          const mod = await import(/* @vite-ignore */ app.entry);
          const requiresSuperuser =
            mod && (mod.requiresSuperuser || mod.default?.requiresSuperuser);
          if (requiresSuperuser && (!user || !user.is_superuser)) {
            if (debug)
              console.debug('Skipping superuser-only SPA app entry', app.label);
            return null;
          }
          const appRoutes =
            (mod && (mod.routes || (mod.default && mod.default.routes))) || [];
          const order =
            (mod && (mod.order ?? (mod.default && mod.default.order))) || 0;
          return { app, appRoutes, order };
        } catch (e) {
          if (debug)
            console.debug('Skipping unloadable SPA app entry', app.label, e);
          return null;
        }
      }),
    )
  ).filter((app) => app !== null);
  for (const { app, appRoutes } of loaded.sort((a, b) => a.order - b.order)) {
    for (const r of appRoutes) {
      r.meta = {
        ...(r.meta || {}),
        app: (r.meta && r.meta.app) || app.label,
      };
      routes.push(r);
    }
  }
  return routes;
}
