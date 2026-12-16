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

import { createRouter, createWebHistory } from 'vue-router';
import NotFound from '../views/NotFound.vue';
import PermissionDenied from '../views/PermissionDenied.vue';
import { loadAppRoutes } from './apps';
import commonApp from '../apps/common/router.js';

export { NotFound };

/*
 * Route table: the screens of the common app plus the routes every Django
 * app contributes. A URL that no app declares does not exist in the SPA and
 * is answered with a 404 page.
 *
 * The history base is always '/': every route is registered with the
 * current scenario prefix baked into its path (e.g. '/scenario1/data/...',
 * or bare '/data/...' for the default scenario). Switching scenario
 * re-registers the same route records under the new prefix
 * (syncScenarioRoutes), so in-place navigation never needs a page reload.
 * Use routeUrl(path, store.prefix) for every programmatic navigation.
 */

/* Route paths are scenario-scoped; the canonical routeUrl helper lives in
 * ./routeTitle.js (zero dependencies) so every app bundle shares one
 * definition (pure helper: it takes the prefix string, not the store). */

function prefixRoutes(routes, prefix) {
  const p = prefix || '';
  return (routes || []).map((r) => ({ ...r, path: p + r.path }));
}

function commonRouteSets() {
  const commonRoutes =
    (commonApp &&
      (commonApp.routes || (commonApp.default && commonApp.default.routes))) ||
    [];
  const commonFallbackRoutes =
    (commonApp &&
      (commonApp.fallbackRoutes ||
        (commonApp.default && commonApp.default.fallbackRoutes))) ||
    [];
  return { commonRoutes, commonFallbackRoutes };
}

async function buildScenarioRoutes(store) {
  const configured = (store && (store.spaApps || store.spa_apps)) || [];
  const debug = !!(store && store.ui && (store.ui.debug || store.ui.debug_js));
  const user = (store && store.user) || null;
  const appRoutes = await loadAppRoutes(configured, { debug, user });
  const { commonRoutes, commonFallbackRoutes } = commonRouteSets();
  return prefixRoutes(
    [
      ...commonRoutes,
      ...appRoutes,
      ...commonFallbackRoutes,
      {
        path: '/permission-denied/',
        name: 'permission-denied',
        component: PermissionDenied,
      },
    ],
    store && store.prefix,
  );
}

/**
 * Resolve a backend path to the scenario database that owns it, using the
 * prefetched scenario map when available and the scenario list otherwise.
 * The default scenario owns the bare '/' prefix; any path under a
 * '<name>/' prefix belongs to that scenario. Returns null when it cannot
 * be determined.
 */
export function scenarioForPath(store, pathname) {
  const path = typeof pathname === 'string' ? pathname : '';
  if (!path.startsWith('/')) return null;
  const pairs = [];
  const data = (store && store.scenarioData) || {};
  for (const [name, entry] of Object.entries(data)) {
    pairs.push({
      name,
      prefix: (entry && entry.prefix) || (name === 'default' ? '' : `/${name}`),
    });
  }
  if (!pairs.length) {
    const available =
      (store && store.scenario && store.scenario.available) || [];
    for (const s of available) {
      const name = s && s.name;
      if (!name) continue;
      pairs.push({ name, prefix: name === 'default' ? '' : `/${name}` });
    }
  }
  // Longest non-empty prefix wins so '/scenario1/...' beats '/'.
  pairs.sort((a, b) => b.prefix.length - a.prefix.length);
  for (const { name, prefix } of pairs) {
    if (!prefix) continue;
    if (path === prefix || path.startsWith(prefix + '/')) return name;
  }
  if (pairs.some(({ name }) => name === 'default')) return 'default';
  return (store && store.database) || null;
}

/**
 * Reload when browser history traversal lands on a URL owned by another
 * scenario. Only the matching scenario's routes are registered, so letting
 * the router resolve a foreign-prefix URL would render the not-found page
 * with a mismatched store state. A reload boots the correct scenario shell
 * for the URL, mirroring the scenario-switch fallback.
 */
export function installScenarioPopstateSync(store) {
  try {
    if (typeof window === 'undefined' || window.__spaPopstateSync) return;
    window.__spaPopstateSync = true;
    window.addEventListener('popstate', () => {
      try {
        const target = scenarioForPath(
          store,
          window.location && window.location.pathname,
        );
        if (target && store && target !== store.database)
          window.location.reload();
      } catch {
        /* best-effort: keep the router's own handling */
      }
    });
  } catch {
    /* non-browser context */
  }
}

/**
 * Replace the scenario-scoped routes with the ones for the store's
 * current prefix/user/apps. The permission-denied screen and the
 * catch-all are static and stay registered.
 */
export async function syncScenarioRoutes(router, store) {
  const added = router.__scenarioRouteNames || new Set();
  for (const name of added) {
    try {
      if (name && router.hasRoute(name)) router.removeRoute(name);
    } catch {
      /* already gone */
    }
  }
  added.clear();
  const routes = await buildScenarioRoutes(store);
  for (const r of routes) {
    try {
      router.addRoute(r);
      if (r.name) added.add(r.name);
    } catch {
      /* a stale duplicate: skip */
    }
  }
  router.__scenarioRouteNames = added;
  return router;
}

export async function createSpaRouter(store) {
  const router = createRouter({
    history: createWebHistory('/'),
    routes: [
      { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
    ],
  });
  await syncScenarioRoutes(router, store);
  // Route-level permission gates, mirroring the per-view checks Django
  // runs before serving a page (e.g. executesql's superuser-only
  // dispatch). Guests fall through to the regular login/401 handling;
  // authenticated users without the required permission or superuser
  // flag land on the in-shell permission-denied screen, like the
  // legacy 403 page. Every action stays enforced server-side.
  router.beforeEach((to) => {
    const meta = to.meta || {};
    const needsSuperuser = !!meta.requiresSuperuser;
    const needed = Array.isArray(meta.permission)
      ? meta.permission
      : meta.permission
        ? [meta.permission]
        : [];
    if (!needsSuperuser && needed.length === 0) return true;
    const user = (store && store.user) || {};
    if (!user.username) return true;
    if (needsSuperuser && !user.is_superuser)
      return { name: 'permission-denied' };
    if (needed.length > 0 && !user.is_superuser) {
      const granted = Array.isArray(user.permissions) ? user.permissions : [];
      if (!needed.every((p) => granted.includes(p)))
        return { name: 'permission-denied' };
    }
    return true;
  });
  return router;
}
