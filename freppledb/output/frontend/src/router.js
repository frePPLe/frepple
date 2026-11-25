import { GridReportView, PivotReportView } from '@spa'
import { createBufferRenderer } from './charts/pivot/buffer.js'
import { createResourceRenderer } from './charts/pivot/resource.js'
import { createDemandRenderer } from './charts/pivot/demand.js'
import { createDemandForecastRenderer } from './charts/pivot/demandForecast.js'
import { createOperationRenderer } from './charts/pivot/operation.js'
import { createOrderSummaryRenderer } from './charts/pivot/orderSummary.js'
import './assets/pivot.css'

/*
 * Route table of the output app.
 *
 * Every Django report of this app that the SPA renders natively has an
 * explicit route here. A URL that is not listed does not exist in the SPA:
 * the shell answers with a 404 page.
 *
 * The path patterns mirror the Django url patterns of freppledb/output/urls.py
 * (a test asserts that both stay in sync).
 */

const pivot = (path, name, reportKey, rendererFactory) => ({
  path,
  name,
  component: PivotReportView,
  props: { rendererFactory },
  meta: { app: 'output', reportKey },
})
import { createProblemFormatters } from './charts/grid/formatters.js'
import { createPeggingRenderer } from './charts/tree/pegging.js'

const grid = (path, name, reportKey, formatterFactory, treeFactory) => ({
  path,
  name,
  component: GridReportView,
  props: { formatterFactory, treeFactory },
  meta: { app: 'output', reportKey },
})

export const routes = [
  // Cross-tabulation reports. Each route owns its D3 pivot renderer via
  // rendererFactory (the routes are the registry); the generic
  // PivotReportView only forwards it to <FrepplePivotGrid>.
  pivot('/buffer/', 'output-buffer-list', 'freppledb.output.views.buffer.OverviewReport', (o) => createBufferRenderer(o)),
  pivot('/buffer/:name(.+)/', 'output-buffer-detail', 'freppledb.output.views.buffer.OverviewReport', (o) => createBufferRenderer(o)),
  pivot('/buffer/item/:name(.+)/', 'output-buffer-item', 'freppledb.output.views.buffer.OverviewReport', (o) => createBufferRenderer(o)),
  // The demand report serves two Django renderers (with/without forecast);
  // the server picks via meta.renderer and the route honors it.
  pivot('/demand/', 'output-demand-list', 'freppledb.output.views.demand.OverviewReport', (o, m) =>
    m && m.renderer === 'demand_forecast' ? createDemandForecastRenderer(o) : createDemandRenderer(o)
  ),
  pivot('/distribution/', 'output-distribution-list', 'freppledb.output.views.operation.DistributionReport', (o) => createOrderSummaryRenderer({ ...o, kind: 'distribution' })),
  pivot('/operation/', 'output-operation-list', 'freppledb.output.views.operation.OverviewReport', (o) => createOperationRenderer(o)),
  pivot('/operation/:name(.+)/', 'output-operation-detail', 'freppledb.output.views.operation.OverviewReport', (o) => createOperationRenderer(o)),
  pivot('/purchase/', 'output-purchase-list', 'freppledb.output.views.operation.PurchaseReport', (o) => createOrderSummaryRenderer({ ...o, kind: 'purchase' })),

  // The resource report.
  pivot('/resource/', 'output-resource', 'freppledb.output.views.resource.OverviewReport', (o) => createResourceRenderer(o)),
  pivot('/resource/:name(.+)/', 'output-resource-detail', 'freppledb.output.views.resource.OverviewReport', (o) => createResourceRenderer(o)),

  // Problem and constraint reports. The routes own their cell formatters
  // via formatterFactory (the routes are the registry).
  grid('/problem/', 'output-problem-list', 'freppledb.output.views.problem.Report', () => createProblemFormatters()),
  grid('/constraint/', 'output-constraint-list', 'freppledb.output.views.constraint.BaseReport', () => createProblemFormatters()),
  grid('/constraintbuffer/:name(.+)/', 'output-constraint-buffer', 'freppledb.output.views.constraint.ReportByBuffer', () => createProblemFormatters()),
  grid('/constraintdemand/:name(.+)/', 'output-constraint-demand', 'freppledb.output.views.constraint.ReportByDemand', () => createProblemFormatters()),
  grid('/constraintoperation/:name(.+)/', 'output-constraint-operation', 'freppledb.output.views.constraint.ReportByOperation', () => createProblemFormatters()),
  grid('/constraintresource/:name(.+)/', 'output-constraint-resource', 'freppledb.output.views.constraint.ReportByResource', () => createProblemFormatters()),

  // The pegging tree. The route owns its tree renderer via treeFactory.
  grid('/demandpegging/:name(.+)/', 'output-demandpegging', 'freppledb.output.views.pegging.ReportByDemand', null, (o) => createPeggingRenderer(o)),
]

export const contextPath = '/spa/api/output/context/'
export default { app: 'output', routes, contextPath }
