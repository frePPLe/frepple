/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

import ReportManagerView from './views/ReportManagerView.vue';
import ReportListView from './views/ReportListView.vue';
const editor = (path, name, reportKey) => ({
  path,
  name,
  component: ReportManagerView,
  meta: { app: 'reportmanager', reportKey },
});

export const routes = [
  // The SQL editor: a new report, an existing report, and the classic
  // "add report" url (which opens the same editor on a blank report).
  editor(
    '/reportmanager/',
    'reportmanager',
    'freppledb.reportmanager.views.ReportManager',
  ),
  editor(
    '/reportmanager/:id(.+)/',
    'reportmanager-detail',
    'freppledb.reportmanager.views.ReportManager',
  ),
  editor(
    '/data/reportmanager/sqlreport/add/',
    'reportmanager-add',
    'freppledb.reportmanager.views.ReportManager',
  ),
  // The list of saved SQL reports. ReportListView owns its formatters.
  {
    path: '/data/reportmanager/sqlreport/',
    name: 'reportmanager-sqlreport-list',
    component: ReportListView,
    meta: {
      app: 'reportmanager',
      reportKey: 'freppledb.reportmanager.views.ReportList',
    },
  },
];
export const app = 'reportmanager';
export const order = 600;
export default { app, order, routes };
