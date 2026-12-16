/*
 * Copyright (C) 2025 by frePPLe bv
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
 */

import { createApp } from 'vue';
import App from './App.vue';
import { createPinia } from 'pinia';
import { i18n } from '@/i18n/i18n.js';
import { tooltip } from '@common/directives/tooltip.js';
import {
  OP_MOUNT,
  OP_MOUNTED,
  OP_UNMOUNT,
  OP_UNMOUNTED,
} from './operationplan/protocol.js';

let vueApp = null;
let mountedEl = null;

// Single live-instance invariant: mounting a new container unmounts the
// previous one first. Callers may pass the element to mount or omit it to
// use the #app node that legacy pages render.
function mountWidget(target) {
  const el =
    target instanceof HTMLElement ? target : document.getElementById('app');
  if (!el) throw new Error('operationplan widget host "#app" not found');

  // Re-mounting the exact same (still live) element is a no-op so we never
  // bind two Vue instances to one DOM node during back-to-back navigation.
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

// SPA contract: mount/unmount are request/response CustomEvents. Nothing is
// published on `window` — the Vue instance stays module-private.
function onMountRequest(e) {
  const detail = e && e.detail ? e.detail : {};
  const requestId = detail.requestId;
  const target = detail.target;
  let ok = true;
  let error = '';
  try {
    mountWidget(target);
  } catch (err) {
    ok = false;
    error = (err && err.message) || String(err);
  }
  document.dispatchEvent(
    new CustomEvent(OP_MOUNTED, { detail: { requestId, ok, error } }),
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
    new CustomEvent(OP_UNMOUNTED, { detail: { requestId, ok } }),
  );
}

document.addEventListener(OP_MOUNT, onMountRequest);
document.addEventListener(OP_UNMOUNT, onUnmountRequest);

const mountOnReady = () => {
  try {
    mountWidget();
  } catch {
    /* Legacy pages fall through to the no-widget state; no crash. */
  }
};
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountOnReady);
} else {
  mountOnReady();
}

/* Routes of the input app (single main.js entry). */
import OperationPlanReportView from './views/OperationPlanReportView.vue';
import CalendarDetailReportView from './views/CalendarDetailReportView.vue';
import PathReportView from './views/PathReportView.vue';
import DemandListView from './views/DemandListView.vue';
import DeliveryOrderListView from './views/DeliveryOrderListView.vue';
import InputGridReportView from './views/InputGridReportView.vue';
import { defineRouteTitle, t as ttt } from '@spa';

/*
 * Route table of the input app.
 *
 * Every Django report of this app that the SPA renders natively has an
 * explicit route here. A URL that is not listed does not exist in the SPA:
 * the shell answers with a 404 page.
 *
 * The path patterns mirror the Django url patterns of freppledb/input/urls.py
 * (a test asserts that both stay in sync).
 */

// Plain routes: each names the view for its report (path, name, view,
// report key). Family views import their own renderers; plain grids use
// the app-owned InputGridReportView seam over the generic grid.
// The optional 4th argument carries route-level extras such as the title
// function (alongside reportKey).
const report = (component) => (path, name, reportKey, metaExt) => ({
  path,
  name,
  component,
  meta: { app: 'input', reportKey, ...(metaExt || {}) },
});
const grid = report(InputGridReportView);
const demandGrid = report(DemandListView);
const deliveryGrid = report(DeliveryOrderListView);
const operationplan = (path, name, reportKey) => ({
  path,
  name,
  component: OperationPlanReportView,
  meta: { app: 'input', reportKey },
});
const tree = report(PathReportView);

export const routes = [
  // Master data grids.
  grid(
    '/data/input/buffer/',
    'input-buffer-list',
    'freppledb.input.views.inventory.BufferList',
  ),
  grid(
    '/data/input/calendar/',
    'input-calendar-list',
    'freppledb.input.views.manufacturing.CalendarList',
  ),
  grid(
    '/data/input/calendarbucket/',
    'input-calendarbucket-list',
    'freppledb.input.views.manufacturing.CalendarBucketList',
  ),
  grid(
    '/data/input/customer/',
    'input-customer-list',
    'freppledb.input.views.sales.CustomerList',
  ),
  deliveryGrid(
    '/data/input/deliveryorder/',
    'input-deliveryorder-list',
    'freppledb.input.views.sales.DeliveryOrderList',
  ),
  demandGrid(
    '/data/input/demand/',
    'input-demand-list',
    'freppledb.input.views.sales.DemandList',
  ),
  grid(
    '/data/input/item/',
    'input-item-list',
    'freppledb.input.views.sales.ItemList',
  ),
  grid(
    '/data/input/itemdistribution/',
    'input-itemdistribution-list',
    'freppledb.input.views.inventory.ItemDistributionList',
  ),
  grid(
    '/data/input/itemsupplier/',
    'input-itemsupplier-list',
    'freppledb.input.views.purchasing.ItemSupplierList',
  ),
  grid(
    '/data/input/location/',
    'input-location-list',
    'freppledb.input.views.sales.LocationList',
  ),
  grid(
    '/data/input/operation/',
    'input-operation-list',
    'freppledb.input.views.manufacturing.OperationList',
  ),
  grid(
    '/data/input/operationdependency/',
    'input-operationdependency-list',
    'freppledb.input.views.manufacturing.OperationDependencyList',
  ),
  grid(
    '/data/input/operationmaterial/',
    'input-operationmaterial-list',
    'freppledb.input.views.manufacturing.OperationMaterialList',
  ),
  grid(
    '/data/input/operationresource/',
    'input-operationresource-list',
    'freppledb.input.views.manufacturing.OperationResourceList',
  ),
  grid(
    '/data/input/resourceskill/',
    'input-resourceskill-list',
    'freppledb.input.views.capacity.ResourceSkillList',
  ),
  grid(
    '/data/input/setupmatrix/',
    'input-setupmatrix-list',
    'freppledb.input.views.capacity.SetupMatrixList',
  ),
  grid(
    '/data/input/setuprule/',
    'input-setuprule-list',
    'freppledb.input.views.capacity.SetupRuleList',
  ),
  grid(
    '/data/input/skill/',
    'input-skill-list',
    'freppledb.input.views.capacity.SkillList',
  ),
  grid(
    '/data/input/supplier/',
    'input-supplier-list',
    'freppledb.input.views.purchasing.SupplierList',
  ),
  deliveryGrid(
    '/data/input/deliveryorder/item/:name(.+)/',
    'input-deliveryorder-item',
    'freppledb.input.views.sales.DeliveryOrderList',
  ),
  deliveryGrid(
    '/data/input/deliveryorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/',
    'input-deliveryorder-consumed',
    'freppledb.input.views.sales.DeliveryOrderList',
  ),

  grid(
    '/data/input/resource/',
    'input-resource-list',
    'freppledb.input.views.capacity.ResourceList',
  ),

  // Work orders.
  operationplan(
    '/data/input/workorder/',
    'input-workorder-list',
    'freppledb.input.views.manufacturing.WorkOrderList',
  ),
  operationplan(
    '/data/input/workorder/item/:name(.+)/',
    'input-workorder-item',
    'freppledb.input.views.manufacturing.WorkOrderList',
  ),
  operationplan(
    '/data/input/workorder/location/:name(.+)/',
    'input-workorder-location',
    'freppledb.input.views.manufacturing.WorkOrderList',
  ),
  operationplan(
    '/data/input/workorder/operation/:name(.+)/',
    'input-workorder-operation',
    'freppledb.input.views.manufacturing.WorkOrderList',
  ),
  operationplan(
    '/data/input/workorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/',
    'input-workorder-consumed',
    'freppledb.input.views.manufacturing.WorkOrderList',
  ),
  operationplan(
    '/data/input/workorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/',
    'input-workorder-produced',
    'freppledb.input.views.manufacturing.WorkOrderList',
  ),
  operationplan(
    '/data/input/workorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/',
    'input-workorder-operationplanmaterial',
    'freppledb.input.views.manufacturing.WorkOrderList',
  ),

  // Purchase orders.
  operationplan(
    '/data/input/purchaseorder/',
    'input-purchaseorder-list',
    'freppledb.input.views.purchasing.PurchaseOrderList',
  ),
  operationplan(
    '/data/input/purchaseorder/item/:name(.+)/',
    'input-purchaseorder-item',
    'freppledb.input.views.purchasing.PurchaseOrderList',
  ),
  operationplan(
    '/data/input/purchaseorder/location/:name(.+)/',
    'input-purchaseorder-location',
    'freppledb.input.views.purchasing.PurchaseOrderList',
  ),
  operationplan(
    '/data/input/purchaseorder/supplier/:name(.+)/',
    'input-purchaseorder-supplier',
    'freppledb.input.views.purchasing.PurchaseOrderList',
  ),
  operationplan(
    '/data/input/purchaseorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/',
    'input-purchaseorder-produced',
    'freppledb.input.views.purchasing.PurchaseOrderList',
  ),
  operationplan(
    '/data/input/purchaseorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/',
    'input-purchaseorder-operationplanmaterial',
    'freppledb.input.views.purchasing.PurchaseOrderList',
  ),

  // Manufacturing orders.
  operationplan(
    '/data/input/manufacturingorder/',
    'input-manufacturingorder-list',
    'freppledb.input.views.manufacturing.ManufacturingOrderList',
  ),
  operationplan(
    '/data/input/manufacturingorder/item/:name(.+)/',
    'input-manufacturingorder-item',
    'freppledb.input.views.manufacturing.ManufacturingOrderList',
  ),
  operationplan(
    '/data/input/manufacturingorder/location/:name(.+)/',
    'input-manufacturingorder-location',
    'freppledb.input.views.manufacturing.ManufacturingOrderList',
  ),
  operationplan(
    '/data/input/manufacturingorder/operation/:name(.+)/',
    'input-manufacturingorder-operation',
    'freppledb.input.views.manufacturing.ManufacturingOrderList',
  ),
  operationplan(
    '/data/input/manufacturingorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/',
    'input-manufacturingorder-consumed',
    'freppledb.input.views.manufacturing.ManufacturingOrderList',
  ),
  operationplan(
    '/data/input/manufacturingorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/',
    'input-manufacturingorder-produced',
    'freppledb.input.views.manufacturing.ManufacturingOrderList',
  ),
  operationplan(
    '/data/input/manufacturingorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/',
    'input-manufacturingorder-operationplanmaterial',
    'freppledb.input.views.manufacturing.ManufacturingOrderList',
  ),

  // Distribution orders.
  operationplan(
    '/data/input/distributionorder/',
    'input-distributionorder-list',
    'freppledb.input.views.inventory.DistributionOrderList',
  ),
  operationplan(
    '/data/input/distributionorder/item/:name(.+)/',
    'input-distributionorder-item',
    'freppledb.input.views.inventory.DistributionOrderList',
  ),
  operationplan(
    '/data/input/distributionorder/location/:name(.+)/in/',
    'input-distributionorder-location-in',
    'freppledb.input.views.inventory.DistributionOrderList',
  ),
  operationplan(
    '/data/input/distributionorder/location/:name(.+)/out/',
    'input-distributionorder-location-out',
    'freppledb.input.views.inventory.DistributionOrderList',
  ),
  operationplan(
    '/data/input/distributionorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/',
    'input-distributionorder-consumed',
    'freppledb.input.views.inventory.DistributionOrderList',
  ),
  operationplan(
    '/data/input/distributionorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/',
    'input-distributionorder-produced',
    'freppledb.input.views.inventory.DistributionOrderList',
  ),
  operationplan(
    '/data/input/distributionorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/',
    'input-distributionorder-operationplanmaterial',
    'freppledb.input.views.inventory.DistributionOrderList',
  ),

  // Operationplan detail screens.
  operationplan(
    '/data/input/operationplanmaterial/',
    'input-operationplanmaterial-list',
    'freppledb.input.views.inventory.InventoryDetail',
  ),
  operationplan(
    '/data/input/operationplanmaterial/buffer/:name(.+)/',
    'input-operationplanmaterial-buffer',
    'freppledb.input.views.inventory.InventoryDetail',
  ),
  operationplan(
    '/data/input/operationplanmaterial/item/:name(.+)/',
    'input-operationplanmaterial-item',
    'freppledb.input.views.inventory.InventoryDetail',
  ),
  operationplan(
    '/data/input/operationplanresource/',
    'input-operationplanresource-list',
    'freppledb.input.views.capacity.ResourceDetail',
  ),
  operationplan(
    '/data/input/operationplanresource/resource/:name(.+)/',
    'input-operationplanresource-resource',
    'freppledb.input.views.capacity.ResourceDetail',
  ),

  // The calendar detail screen.
  {
    path: '/data/input/calendardetail/:name(.+)/',
    name: 'input-calendardetail',
    component: CalendarDetailReportView,
    meta: {
      app: 'input',
      reportKey: 'freppledb.input.views.manufacturing.CalendarDetail',
      // Legacy generic: "<title> for <entity>".
      title: defineRouteTitle('calendar', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} for ${name}` : ttt(s);
      }),
    },
  },

  // Supply path (upstream) and where-used (downstream) trees.
  // PathReportView imports the D3 path renderer.
  tree(
    '/supplypath/buffer/:name(.+)/',
    'input-supplypath-buffer',
    'freppledb.input.views.utils.UpstreamBufferPath',
    {
      title: defineRouteTitle('buffer', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} ${name}` : ttt(s);
      }),
    },
  ),
  tree(
    '/supplypath/demand/:name(.+)/',
    'input-supplypath-demand',
    'freppledb.input.views.utils.UpstreamDemandPath',
    {
      title: defineRouteTitle('demand', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} ${name}` : ttt(s);
      }),
    },
  ),
  tree(
    '/supplypath/item/:name(.+)/',
    'input-supplypath-item',
    'freppledb.input.views.utils.UpstreamItemPath',
    {
      title: defineRouteTitle('item', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} ${name}` : ttt(s);
      }),
    },
  ),
  tree(
    '/supplypath/operation/:name(.+)/',
    'input-supplypath-operation',
    'freppledb.input.views.utils.UpstreamOperationPath',
    {
      title: defineRouteTitle('operation', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} ${name}` : ttt(s);
      }),
    },
  ),
  tree(
    '/supplypath/resource/:name(.+)/',
    'input-supplypath-resource',
    'freppledb.input.views.utils.UpstreamResourcePath',
    {
      title: defineRouteTitle('resource', (s, { params }) => {
        const name = params && params.name ? String(params.name) : '';
        return name ? `${ttt(s)} ${name}` : ttt(s);
      }),
    },
  ),
  tree(
    '/whereused/buffer/:name(.+)/',
    'input-whereused-buffer',
    'freppledb.input.views.utils.DownstreamBufferPath',
  ),
  tree(
    '/whereused/item/:name(.+)/',
    'input-whereused-item',
    'freppledb.input.views.utils.DownstreamItemPath',
  ),
  tree(
    '/whereused/operation/:name(.+)/',
    'input-whereused-operation',
    'freppledb.input.views.utils.DownstreamOperationPath',
  ),
  tree(
    '/whereused/resource/:name(.+)/',
    'input-whereused-resource',
    'freppledb.input.views.utils.DownstreamResourcePath',
  ),
];

export const app = 'input';
export const order = 100;
export default { app, order, routes };

export { mountWidget, unmountWidget };
