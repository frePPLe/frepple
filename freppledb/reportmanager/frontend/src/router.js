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
export const contextPath = '/spa/api/reportmanager/context/';
export default { app: 'reportmanager', routes, contextPath };
