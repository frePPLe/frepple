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

import BufferReportView from './views/BufferReportView.vue';
import DemandReportView from './views/DemandReportView.vue';
import OperationReportView from './views/OperationReportView.vue';
import OrderSummaryReportView from './views/OrderSummaryReportView.vue';
import ResourceReportView from './views/ResourceReportView.vue';
import ProblemReportView from './views/ProblemReportView.vue';
import PeggingReportView from './views/PeggingReportView.vue';
import { defineRouteTitle, t as ttt } from '@spa';

/*
 * Route table of the output app.
 *
 * Every Django report of this app that the SPA renders natively has an
 * explicit route here. A URL that is not listed does not exist in the SPA:
 * the shell answers with a 404 page.
 *
 * The path patterns mirror the Django url patterns of freppledb/output/urls.py
 * (a test asserts that both stay in sync).
 *
 * Routes are purely declarative: each names the app-owned view component
 * for its report (path, name, view, report key). The views import their
 * own D3 renderers and cell formatters — no factory props.
 */

// (path, name, reportKey, staticProps?, metaExt?) => route. staticProps is
// plain data (e.g. { kind: 'purchase' } or frontend-owned header content
// such as { title, postTitle, helpUrl }), never a function. Static props
// let one view serve multiple reports with different headers. Route-level
// dynamic titles live in metaExt.title alongside reportKey: a function
// created with defineRouteTitle(staticLiteral, (s, ctx) => ...) that
// drives the header, breadcrumb and tab title.
const report =
  (component, app = 'output') =>
  (path, name, reportKey, props, metaExt) => ({
    path,
    name,
    component,
    ...(props !== undefined ? { props } : {}),
    meta: { app, reportKey, ...(metaExt || {}) },
  });

const pivotBuffer = report(BufferReportView);
const pivotDemand = report(DemandReportView);
const pivotOperation = report(OperationReportView);
const pivotOrderSummary = report(OrderSummaryReportView);
const pivotResource = report(ResourceReportView);
const gridProblem = report(ProblemReportView);
const treePegging = report(PeggingReportView);

export const routes = [
  // Cross-tabulation reports. Each view imports its own D3 pivot renderer.
  pivotBuffer(
    '/buffer/',
    'output-buffer-list',
    'freppledb.output.views.buffer.OverviewReport',
    {
      title: ttt('Inventory report'),
      helpUrl: 'user-interface/plan-analysis/inventory-report.html',
    },
  ),
  pivotBuffer(
    '/buffer/:name(.+)/',
    'output-buffer-detail',
    'freppledb.output.views.buffer.OverviewReport',
    undefined,
    {
      // Legacy generic: "<title> for <entity>".
      title: defineRouteTitle('Inventory report', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} for ${name}` : ttt(s);
      }),
    },
  ),
  pivotBuffer(
    '/buffer/item/:name(.+)/',
    'output-buffer-item',
    'freppledb.output.views.buffer.OverviewReport',
    undefined,
    {
      title: defineRouteTitle('Inventory report', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} for ${name}` : ttt(s);
      }),
    },
  ),
  // The demand report serves two Django renderers (with/without forecast);
  // DemandReportView honors the server's meta.renderer choice.
  pivotDemand(
    '/demand/',
    'output-demand-list',
    'freppledb.output.views.demand.OverviewReport',
    {
      title: ttt('Demand report'),
      postTitle: ttt('plan'),
      helpUrl: 'user-interface/plan-analysis/demand-report.html',
    },
  ),
  pivotOrderSummary(
    '/distribution/',
    'output-distribution-list',
    'freppledb.output.views.operation.DistributionReport',
    {
      kind: 'distribution',
      title: ttt('Distribution order summary'),
      helpUrl: 'user-interface/plan-analysis/distribution-order-summary.html',
    },
  ),
  pivotOperation(
    '/operation/',
    'output-operation-list',
    'freppledb.output.views.operation.OverviewReport',
    {
      title: ttt('Manufacturing order summary'),
      helpUrl: 'user-interface/plan-analysis/manufacturing-order-summary.html',
    },
  ),
  pivotOperation(
    '/operation/:name(.+)/',
    'output-operation-detail',
    'freppledb.output.views.operation.OverviewReport',
    undefined,
    {
      title: defineRouteTitle(
        'Manufacturing order summary',
        (s, { params }) => {
          const name = params && params.name ? String(params.name) : '';
          return name ? `${ttt(s)} for ${name}` : ttt(s);
        },
      ),
    },
  ),
  pivotOrderSummary(
    '/purchase/',
    'output-purchase-list',
    'freppledb.output.views.operation.PurchaseReport',
    {
      kind: 'purchase',
      title: ttt('Purchase order summary'),
      helpUrl: 'user-interface/plan-analysis/purchase-order-summary.html',
    },
  ),

  // The resource report.
  pivotResource(
    '/resource/',
    'output-resource',
    'freppledb.output.views.resource.OverviewReport',
    {
      title: ttt('Resource report'),
      helpUrl: 'user-interface/plan-analysis/resource-report.html',
    },
  ),
  pivotResource(
    '/resource/:name(.+)/',
    'output-resource-detail',
    'freppledb.output.views.resource.OverviewReport',
    undefined,
    {
      title: defineRouteTitle('Resource report', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} for ${name}` : ttt(s);
      }),
    },
  ),

  // Problem and constraint reports. ProblemReportView imports the cell
  // formatters shared by all of them.
  gridProblem(
    '/problem/',
    'output-problem-list',
    'freppledb.output.views.problem.Report',
    {
      title: ttt('Problem report'),
      helpUrl: 'user-interface/plan-analysis/problem-report.html',
    },
  ),
  gridProblem(
    '/constraint/',
    'output-constraint-list',
    'freppledb.output.views.constraint.BaseReport',
    {
      title: ttt('Constraint report'),
      helpUrl: 'user-interface/plan-analysis/constraint-report.html',
    },
  ),
  gridProblem(
    '/constraintbuffer/:name(.+)/',
    'output-constraint-buffer',
    'freppledb.output.views.constraint.ReportByBuffer',
    undefined,
    {
      // Legacy: "<verbose_name> <name>" (buffer resolves to "item @ location").
      title: defineRouteTitle('buffer', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} ${name}` : ttt(s);
      }),
    },
  ),
  gridProblem(
    '/constraintdemand/:name(.+)/',
    'output-constraint-demand',
    'freppledb.output.views.constraint.ReportByDemand',
    undefined,
    {
      title: defineRouteTitle('demand', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} ${name}` : ttt(s);
      }),
    },
  ),
  gridProblem(
    '/constraintoperation/:name(.+)/',
    'output-constraint-operation',
    'freppledb.output.views.constraint.ReportByOperation',
    undefined,
    {
      title: defineRouteTitle('operation', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} ${name}` : ttt(s);
      }),
    },
  ),
  gridProblem(
    '/constraintresource/:name(.+)/',
    'output-constraint-resource',
    'freppledb.output.views.constraint.ReportByResource',
    undefined,
    {
      title: defineRouteTitle('resource', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} ${name}` : ttt(s);
      }),
    },
  ),

  // The pegging tree. PeggingReportView imports the tree renderer.
  treePegging(
    '/demandpegging/:name(.+)/',
    'output-demandpegging',
    'freppledb.output.views.pegging.ReportByDemand',
    undefined,
    {
      // Legacy pegging ReportByDemand.extra_context: "<verbose_name> <name>".
      title: defineRouteTitle('demand', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} ${name}` : ttt(s);
      }),
    },
  ),
];

export const app = 'output';
export const order = 200;
export default { app, order, routes };
