/*
 * SPDX-FileCopyrightText: 2026 frePPLe bv
 * SPDX-License-Identifier: MIT
 */

import ExecuteSqlView from './views/ExecuteSqlView.vue';
export const routes = [
  {
    path: '/executesql/',
    name: 'executesql',
    component: ExecuteSqlView,
    // The backend dispatch (executesql/views.py) only serves superusers:
    // the global route guard keeps everyone else on permission-denied,
    // like the legacy 403 page. Non-superusers never even register this
    // route (requiresSuperuser above), this is defense in depth.
    meta: { app: 'executesql', requiresSuperuser: true },
  },
];
export const app = 'executesql';
export const order = 500;
export const requiresSuperuser = true;
export default { app, order, routes, requiresSuperuser };
