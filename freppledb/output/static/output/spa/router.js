import { PivotReportView as u, GridReportView as i } from "@spa";
const t = (o, p, r) => ({
  path: o,
  name: p,
  component: u,
  meta: { app: "output", reportKey: r }
}), e = (o, p, r) => ({
  path: o,
  name: p,
  component: i,
  meta: { app: "output", reportKey: r }
}), n = [
  // Cross-tabulation reports.
  t("/buffer/", "output-buffer-list", "freppledb.output.views.buffer.OverviewReport"),
  t("/buffer/:name(.+)/", "output-buffer-detail", "freppledb.output.views.buffer.OverviewReport"),
  t("/buffer/item/:name(.+)/", "output-buffer-item", "freppledb.output.views.buffer.OverviewReport"),
  t("/demand/", "output-demand-list", "freppledb.output.views.demand.OverviewReport"),
  t("/distribution/", "output-distribution-list", "freppledb.output.views.operation.DistributionReport"),
  t("/operation/", "output-operation-list", "freppledb.output.views.operation.OverviewReport"),
  t("/operation/:name(.+)/", "output-operation-detail", "freppledb.output.views.operation.OverviewReport"),
  t("/purchase/", "output-purchase-list", "freppledb.output.views.operation.PurchaseReport"),
  // The resource report.
  t("/resource/", "output-resource", "freppledb.output.views.resource.OverviewReport"),
  t("/resource/:name(.+)/", "output-resource-detail", "freppledb.output.views.resource.OverviewReport"),
  // Problem and constraint reports.
  e("/problem/", "output-problem-list", "freppledb.output.views.problem.Report"),
  e("/constraint/", "output-constraint-list", "freppledb.output.views.constraint.BaseReport"),
  e("/constraintbuffer/:name(.+)/", "output-constraint-buffer", "freppledb.output.views.constraint.ReportByBuffer"),
  e("/constraintdemand/:name(.+)/", "output-constraint-demand", "freppledb.output.views.constraint.ReportByDemand"),
  e("/constraintoperation/:name(.+)/", "output-constraint-operation", "freppledb.output.views.constraint.ReportByOperation"),
  e("/constraintresource/:name(.+)/", "output-constraint-resource", "freppledb.output.views.constraint.ReportByResource"),
  // The pegging tree.
  e("/demandpegging/:name(.+)/", "output-demandpegging", "freppledb.output.views.pegging.ReportByDemand")
], s = "/spa/api/output/context/", f = { app: "output", routes: n, contextPath: s };
export {
  s as contextPath,
  f as default,
  n as routes
};
