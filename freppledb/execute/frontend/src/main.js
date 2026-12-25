/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

import ExecuteView from './views/ExecuteView.vue';
export const routes = [
  {
    path: '/execute/',
    name: 'execute',
    component: ExecuteView,
    meta: { app: 'execute', reportKey: 'freppledb.execute.views.TaskReport' },
  },
];
export const app = 'execute';
export const order = 400;
export default { app, order, routes };
