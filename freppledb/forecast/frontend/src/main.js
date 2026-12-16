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

import { createApp } from 'vue';
import App from './App.vue';
import { createPinia } from 'pinia';
import { i18n } from '@/i18n/i18n.js';
import { tooltip } from '@common/directives/tooltip.js';

/*
 * The forecast editor is mounted by the SPA shell
 * (freppledb/forecast/frontend/src/views/ForecastEditorView.vue).
 *
 * The SPA contract is request/response CustomEvents, because the bundle is
 * loaded only once while the #app node is recreated on every visit:
 * mount/unmount and reply with the requestId. Nothing is published on
 * window.
 */

let vueApp = null;
let mountedEl = null;

function mountWidget(target) {
  const el =
    target instanceof HTMLElement ? target : document.getElementById('app');
  if (!el) throw new Error('forecast editor host "#app" not found');

  // Re-mounting the exact same (still live) element is a no-op.
  if (vueApp && mountedEl === el) return vueApp;

  unmountWidget();
  const instance = createApp(App);
  instance.use(i18n);
  instance.use(createPinia());
  instance.directive('tooltip', tooltip);
  if (import.meta.env.DEV) {
    instance.config.devtools = true;
    instance.config.performance = true;
  }
  instance.mount(el);
  vueApp = instance;
  mountedEl = el;
  return instance;
}

function unmountWidget() {
  if (vueApp) {
    try {
      vueApp.unmount();
    } catch {
      /* best effort: keep app stale-free below */
    }
    vueApp = null;
    mountedEl = null;
  }
}

function onMountRequest(e) {
  const detail = e && e.detail ? e.detail : {};
  const requestId = detail.requestId;
  let ok = true;
  let error = '';
  try {
    mountWidget(detail.target);
  } catch (err) {
    ok = false;
    error = (err && err.message) || String(err);
  }
  document.dispatchEvent(
    new CustomEvent('forecast:mounted', { detail: { requestId, ok, error } }),
  );
}

function onUnmountRequest(e) {
  const detail = e && e.detail ? e.detail : {};
  const requestId = detail.requestId;
  let ok = true;
  try {
    unmountWidget();
  } catch {
    ok = false;
  }
  document.dispatchEvent(
    new CustomEvent('forecast:unmounted', { detail: { requestId, ok } }),
  );
}

document.addEventListener('forecast:mount-request', onMountRequest);
document.addEventListener('forecast:unmount-request', onUnmountRequest);

const mountOnReady = () => {
  try {
    mountWidget();
  } catch {
    /* The classic page renders no editor if the host is missing. */
  }
};
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountOnReady);
} else {
  mountOnReady();
}

/* Routes of the forecast app (single main.js entry). */
import PathReportView from '../../../input/frontend/src/views/PathReportView.vue';
import ProblemReportView from '../../../output/frontend/src/views/ProblemReportView.vue';
import ForecastEditorView from './views/ForecastEditorView.vue';
import ForecastPivotView from './views/ForecastPivotView.vue';
import ForecastPeggingView from './views/ForecastPeggingView.vue';
import ForecastGridReportView from './views/ForecastGridReportView.vue';
import { defineRouteTitle, t as ttt } from '@spa';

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

// (path, name, reportKey, metaExt?) => route. metaExt carries optional
// route-level extras such as the title function (alongside reportKey).
const report = (component) => (path, name, reportKey, metaExt) => ({
  path,
  name,
  component,
  meta: { app: 'forecast', reportKey, ...(metaExt || {}) },
});

const pivot = report(ForecastPivotView);
const grid = report(ForecastGridReportView);

export const routes = [
  // The forecast report. ForecastPivotView imports the D3 pivot renderer.
  pivot(
    '/forecast/',
    'forecast-overview',
    'freppledb.forecast.views.OverviewReport',
  ),
  pivot(
    '/forecast/:name(.+)/',
    'forecast-overview-detail',
    'freppledb.forecast.views.OverviewReport',
    {
      // Legacy: generic "<title> for <entity>" (report.py context).
      title: defineRouteTitle('forecast report', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} for ${name}` : ttt(s);
      }),
    },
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
  grid(
    '/data/forecast/forecast/',
    'forecast-list',
    'freppledb.forecast.views.ForecastList',
  ),
  grid(
    '/data/forecast/measure/',
    'forecast-measure-list',
    'freppledb.forecast.views.MeasureList',
  ),
  grid(
    '/forecast/demand/',
    'forecast-demand-list',
    'freppledb.forecast.views.OrderReport',
    {
      // Legacy OrderReport.extra_context: "sales orders - <forecast>" or
      // "sales orders[ - <item> @ <location>][ @ <customer>]".
      title: defineRouteTitle('sales orders', (s, { query }) => {
        const base = ttt(s);
        const q = query || {};
        const first = (prefix) => {
          for (const k of Object.keys(q)) {
            if (k === prefix || k.startsWith(prefix)) {
              const v = q[k];
              const val = Array.isArray(v) ? v[0] : v;
              if (val !== undefined && val !== null && String(val) !== '')
                return String(val);
            }
          }
          return null;
        };
        if (
          q.forecast !== undefined &&
          q.forecast !== null &&
          String(q.forecast) !== ''
        )
          return `${base} - ${Array.isArray(q.forecast) ? q.forecast[0] : q.forecast}`;
        const item = first('item');
        const location = first('location');
        const customer = first('customer');
        let suffix = '';
        if (item && location) suffix = ` - ${item} @ ${location}`;
        else if (item) suffix = ` - ${item}`;
        else if (location) suffix = ` - ${location}`;
        if (customer) suffix += ` @ ${customer}`;
        return base + suffix;
      }),
    },
  ),

  // The forecast constraint report inherits output's constraint rows.
  // Output's ProblemReportView installs the probfmt globals it needs.
  {
    path: '/constraintforecast/:name(.+)/',
    name: 'forecast-constraint',
    component: ProblemReportView,
    meta: {
      app: 'forecast',
      reportKey: 'freppledb.forecast.views.ConstraintReport',
      // Legacy constraint.BaseReport.extra_context: "<verbose_name> <name>".
      title: defineRouteTitle('forecast', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} ${name}` : ttt(s);
      }),
    },
  },

  // The pegging tree of a forecast.
  {
    path: '/demandpegging/forecast/:name(.+)/',
    name: 'forecast-demandpegging',
    component: ForecastPeggingView,
    meta: {
      app: 'forecast',
      reportKey: 'freppledb.forecast.views.PeggingReport',
      // Legacy pegging ReportByDemand.extra_context: "<verbose_name> <name>".
      title: defineRouteTitle('demand', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} ${name}` : ttt(s);
      }),
    },
  },

  // The supply path of a forecast. Owned by the input app, which owns the
  // tree renderer; the forecast app reuses the view for its supply path.
  {
    path: '/supplypath/forecast/:name(.+)/',
    name: 'forecast-supplypath',
    component: PathReportView,
    meta: {
      app: 'forecast',
      reportKey: 'freppledb.forecast.views.UpstreamForecastPath',
      title: defineRouteTitle('forecast', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} ${name}` : ttt(s);
      }),
    },
  },
];

export const app = 'forecast';
export const order = 300;
export default { app, order, routes };

export { mountWidget, unmountWidget };
