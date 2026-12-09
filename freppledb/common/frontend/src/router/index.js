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
 */
export async function createSpaRouter(store) {
  const configured = (store && (store.spaApps || store.spa_apps)) || [];
  const debug = !!(store && store.ui && (store.ui.debug || store.ui.debug_js));
  const user = (store && store.user) || null;
  const appRoutes = await loadAppRoutes(configured, { debug, user });
  const commonRoutes =
    (commonApp &&
      (commonApp.routes || (commonApp.default && commonApp.default.routes))) ||
    [];
  const commonFallbackRoutes =
    (commonApp &&
      (commonApp.fallbackRoutes ||
        (commonApp.default && commonApp.default.fallbackRoutes))) ||
    [];
  const routes = [
    ...commonRoutes,
    ...appRoutes,
    ...commonFallbackRoutes,
    {
      path: '/permission-denied/',
      name: 'permission-denied',
      component: PermissionDenied,
    },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
  ];
  const router = createRouter({
    history: createWebHistory(store.base || '/'),
    routes,
  });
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
