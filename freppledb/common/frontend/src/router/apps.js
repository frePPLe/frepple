/*
 * Copyright (C) 2026 by frePPLe bv
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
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

// Per-app stylesheets: each app build that has styles emits a style.css
// next to its main.js (see the app's frontend/vite.config.js). Inject
// it once so app specific styles (e.g. output's pivot cell colors) load
// with the app and common never bundles them. The backend advertises
// has_style per app, so apps without styles are skipped without a
// guaranteed-404 probe; probe only when the flag is absent (older
// bootstrap payloads, e.g. a cached bootstrap).
async function ensureAppStyles(app, debug) {
  const url = app && styleUrlFor(app.entry);
  if (!url || injectedStyles.has(url)) return;
  try {
    let exists = app.has_style;
    if (exists !== true && exists !== false) {
      exists = await entryExists(url);
    }
    if (!exists) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = url;
    link.dataset.spaApp = app.label || '';
    document.head.appendChild(link);
    injectedStyles.add(url);
  } catch (e) {
    if (debug)
      console.debug('Skipping unloadable SPA app styles', app.label, e);
  }
}

export async function loadAppRoutes(apps, options = {}) {
  const routes = [];
  const list = Array.isArray(apps) ? apps : [];
  const debug = !!options.debug;
  const user = options.user || null;
  const loaded = [];
  for (const app of list) {
    if (!app || !app.entry) continue;
    try {
      const exists = await entryExists(app.entry);
      if (exists === false) {
        if (debug)
          console.debug(
            'Skipping missing SPA app entry',
            app.label,
            app.entry,
          );
        continue;
      }
      await ensureAppStyles(app, debug);
      const mod = await import(/* @vite-ignore */ app.entry);
      if (mod && mod.requiresSuperuser) {
        if (!user || !user.is_superuser) {
          if (debug)
            console.debug(
              'Skipping superuser-only SPA app entry',
              app.label,
            );
          continue;
        }
      }
      if (
        mod &&
        mod.default &&
        mod.default.requiresSuperuser &&
        !mod.requiresSuperuser
      ) {
        if (!user || !user.is_superuser) continue;
      }
      const appRoutes =
        (mod && (mod.routes || (mod.default && mod.default.routes))) || [];
      const order =
        (mod && (mod.order ?? (mod.default && mod.default.order))) || 0;
      loaded.push({ app, appRoutes, order });
    } catch (e) {
      // Disabled/uninstalled apps, stale collectstatic output or a login
      // redirect all surface here as a failed import (MIME-type mismatch,
      // NS_ERROR_CORRUPTED_CONTENT, ...). Skip quietly; a missing optional
      // app is not an error for the shell.
      if (debug)
        console.debug('Skipping unloadable SPA app entry', app.label, e);
    }
  }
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
