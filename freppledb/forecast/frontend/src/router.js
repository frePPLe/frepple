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

import PathReportView from '../../../input/frontend/src/views/PathReportView.vue';
import ProblemReportView from '../../../output/frontend/src/views/ProblemReportView.vue';
import ForecastEditorView from './views/ForecastEditorView.vue';
import ForecastPivotView from './views/ForecastPivotView.vue';
import ForecastPeggingView from './views/ForecastPeggingView.vue';
import ForecastGridReportView from './views/ForecastGridReportView.vue';

/*
 * Route table of the forecast app.
 *
 * Every Django report of this app that the SPA renders natively has an
 * explicit route here. A URL that is not listed does not exist in the SPA:
 * the shell answers with a 404 page.
 *
 * The path patterns mirror the Django url patterns of freppledb/forecast/urls.py
 * (a test asserts that both stay in sync).
 *
 * Routes are purely declarative: each names the view for its report
 * (path, name, view, report key). Family views import their own renderers.
 * Cross-app reuse (input's supply path view, output's problem view and
 * pegging renderer) follows the sanctioned explicit-import pattern: the
 * report key on the route keeps preferences and titles correct.
 */

// (path, name, reportKey) => route.
const report = (component) => (path, name, reportKey) => ({
  path,
  name,
  component,
  meta: { app: 'forecast', reportKey },
});

const pivot = report(ForecastPivotView);
const grid = report(ForecastGridReportView);

export const routes = [
  // The forecast report. ForecastPivotView imports the D3 pivot renderer.
  pivot('/forecast/', 'forecast-overview', 'freppledb.forecast.views.OverviewReport'),
  pivot(
    '/forecast/:name(.+)/',
    'forecast-overview-detail',
    'freppledb.forecast.views.OverviewReport'
  ),

  // The forecast editor. These are static routes, so they win over the
  // forecast report route above (exactly like the url patterns of
  // freppledb/forecast/urls.py, where forecast/editor/ comes first).
  {
    path: '/forecast/editor/',
    name: 'forecast-editor',
    component: ForecastEditorView,
    meta: { app: 'forecast' },
  },
  {
    path: '/forecast/editor/:item(.+)/',
    name: 'forecast-editor-item',
    component: ForecastEditorView,
    meta: { app: 'forecast' },
  },

  // Forecast master data and the demand forecast.
  grid('/data/forecast/forecast/', 'forecast-list', 'freppledb.forecast.views.ForecastList'),
  grid('/data/forecast/measure/', 'forecast-measure-list', 'freppledb.forecast.views.MeasureList'),
  grid('/forecast/demand/', 'forecast-demand-list', 'freppledb.forecast.views.OrderReport'),

  // The forecast constraint report inherits output's constraint rows.
  // Output's ProblemReportView installs the probfmt globals it needs.
  {
    path: '/constraintforecast/:name(.+)/',
    name: 'forecast-constraint',
    component: ProblemReportView,
    meta: { app: 'forecast', reportKey: 'freppledb.forecast.views.ConstraintReport' },
  },

  // The pegging tree of a forecast.
  {
    path: '/demandpegging/forecast/:name(.+)/',
    name: 'forecast-demandpegging',
    component: ForecastPeggingView,
    meta: { app: 'forecast', reportKey: 'freppledb.forecast.views.PeggingReport' },
  },

  // The supply path of a forecast. Owned by the input app, which owns the
  // tree renderer; the forecast app reuses the view for its supply path.
  {
    path: '/supplypath/forecast/:name(.+)/',
    name: 'forecast-supplypath',
    component: PathReportView,
    meta: { app: 'forecast', reportKey: 'freppledb.forecast.views.UpstreamForecastPath' },
  },
];

export const contextPath = '/spa/api/forecast/context/';
export default { app: 'forecast', routes, contextPath };
