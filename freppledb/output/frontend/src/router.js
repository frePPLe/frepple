import { GridReportView, PivotReportView } from '@spa'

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

const pivot = (path, name, reportKey) => ({
  path,
  name,
  component: PivotReportView,
  meta: { app: 'output', reportKey },
})
const grid = (path, name, reportKey) => ({
  path,
  name,
  component: GridReportView,
  meta: { app: 'output', reportKey },
})

export const routes = [
  // Cross-tabulation reports.
  pivot('/buffer/', 'output-buffer-list', 'freppledb.output.views.buffer.OverviewReport'),
  pivot('/buffer/:name(.+)/', 'output-buffer-detail', 'freppledb.output.views.buffer.OverviewReport'),
  pivot('/buffer/item/:name(.+)/', 'output-buffer-item', 'freppledb.output.views.buffer.OverviewReport'),
  pivot('/demand/', 'output-demand-list', 'freppledb.output.views.demand.OverviewReport'),
  pivot('/distribution/', 'output-distribution-list', 'freppledb.output.views.operation.DistributionReport'),
  pivot('/operation/', 'output-operation-list', 'freppledb.output.views.operation.OverviewReport'),
  pivot('/operation/:name(.+)/', 'output-operation-detail', 'freppledb.output.views.operation.OverviewReport'),
  pivot('/purchase/', 'output-purchase-list', 'freppledb.output.views.operation.PurchaseReport'),

  // The resource report.
  pivot('/resource/', 'output-resource', 'freppledb.output.views.resource.OverviewReport'),
  pivot('/resource/:name(.+)/', 'output-resource-detail', 'freppledb.output.views.resource.OverviewReport'),

  // Problem and constraint reports.
  grid('/problem/', 'output-problem-list', 'freppledb.output.views.problem.Report'),
  grid('/constraint/', 'output-constraint-list', 'freppledb.output.views.constraint.BaseReport'),
  grid('/constraintbuffer/:name(.+)/', 'output-constraint-buffer', 'freppledb.output.views.constraint.ReportByBuffer'),
  grid('/constraintdemand/:name(.+)/', 'output-constraint-demand', 'freppledb.output.views.constraint.ReportByDemand'),
  grid('/constraintoperation/:name(.+)/', 'output-constraint-operation', 'freppledb.output.views.constraint.ReportByOperation'),
  grid('/constraintresource/:name(.+)/', 'output-constraint-resource', 'freppledb.output.views.constraint.ReportByResource'),

  // The pegging tree.
  grid('/demandpegging/:name(.+)/', 'output-demandpegging', 'freppledb.output.views.pegging.ReportByDemand'),
]

export const contextPath = '/spa/api/output/context/'
export default { app: 'output', routes, contextPath }
