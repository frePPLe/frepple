import PathReportView from '../../../input/frontend/src/views/PathReportView.vue'
import ForecastEditorView from './views/ForecastEditorView.vue'
import { GridReportView, PivotReportView } from '@spa'
import { createForecastRenderer } from './charts/pivot/forecast.js'
import { createPathRenderer } from '../../../input/frontend/src/charts/tree/path.js'
import { createPeggingRenderer } from '../../../output/frontend/src/charts/tree/pegging.js'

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
 * The supply path screen is owned by the input app, which owns the tree
 * renderer; the forecast app reuses it for the forecast supply path.
 */

const pivot = (path, name, reportKey, rendererFactory) => ({
  path,
  name,
  component: PivotReportView,
  props: { rendererFactory },
  meta: { app: 'forecast', reportKey },
})
const grid = (path, name, reportKey, formatterFactory, treeFactory) => ({
  path,
  name,
  component: GridReportView,
  props: { formatterFactory, treeFactory },
  meta: { app: 'forecast', reportKey },
})

export const routes = [
  // The forecast report. Each route owns its D3 pivot renderer via
  // rendererFactory (the routes are the registry).
  pivot('/forecast/', 'forecast-overview', 'freppledb.forecast.views.OverviewReport', (o) => createForecastRenderer(o)),
  pivot('/forecast/:name(.+)/', 'forecast-overview-detail', 'freppledb.forecast.views.OverviewReport', (o) => createForecastRenderer(o)),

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

  // The forecast constraint report.
  grid('/constraintforecast/:name(.+)/', 'forecast-constraint', 'freppledb.forecast.views.ConstraintReport'),

  // The pegging tree of a forecast.
  grid('/demandpegging/forecast/:name(.+)/', 'forecast-demandpegging', 'freppledb.forecast.views.PeggingReport', null, (o) => createPeggingRenderer(o)),

  // The supply path of a forecast.
  {
    path: '/supplypath/forecast/:name(.+)/',
    name: 'forecast-supplypath',
    component: PathReportView,
    props: { treeFactory: (o) => createPathRenderer(o) },
    meta: { app: 'forecast', reportKey: 'freppledb.forecast.views.UpstreamForecastPath' },
  },
]

export const contextPath = '/spa/api/forecast/context/'
export default { app: 'forecast', routes, contextPath }
