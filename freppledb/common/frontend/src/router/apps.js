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

async function entryExists(entry) {
  try {
    const res = await fetch(entry, {
      method: 'HEAD',
      credentials: 'same-origin',
    });
    if (!res.ok) return false;
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    // A missing static file 404s as an HTML page (shell/404 handler).
    // Importing HTML as a JS module fails with a MIME-type error, so skip it.
    if (contentType.includes('text/html')) return false;
    return true;
  } catch {
    // Some servers/proxies reject HEAD: fall through and try the import.
    return null;
  }
}

const injectedStyles = new Set();

function styleUrlFor(entry) {
  return typeof entry === 'string' && entry.endsWith('/main.js')
    ? entry.slice(0, -'main.js'.length) + 'style.css'
    : null;
}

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
