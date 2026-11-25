import OperationPlanReportView from './views/OperationPlanReportView.vue'
import CalendarDetailReportView from './views/CalendarDetailReportView.vue'
import PathReportView from './views/PathReportView.vue'
import { GridReportView } from '@spa'
import { createDemandFormatters, createDeliveryOrderFormatters } from './charts/grid/formatters.js'
import { createPathRenderer } from './charts/tree/path.js'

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

const grid = (path, name, reportKey, formatterFactory, treeFactory) => ({
  path,
  name,
  component: GridReportView,
  props: { formatterFactory, treeFactory },
  meta: { app: 'input', reportKey },
})
const operationplan = (path, name, reportKey) => ({
  path,
  name,
  component: OperationPlanReportView,
  meta: { app: 'input', reportKey },
})
const tree = (path, name, reportKey, treeFactory) => ({
  path,
  name,
  component: PathReportView,
  props: { treeFactory },
  meta: { app: 'input', reportKey },
})

export const routes = [
  // Master data grids.
  grid('/data/input/buffer/', 'input-buffer-list', 'freppledb.input.views.inventory.BufferList'),
  grid('/data/input/calendar/', 'input-calendar-list', 'freppledb.input.views.manufacturing.CalendarList'),
  grid('/data/input/calendarbucket/', 'input-calendarbucket-list', 'freppledb.input.views.manufacturing.CalendarBucketList'),
  grid('/data/input/customer/', 'input-customer-list', 'freppledb.input.views.sales.CustomerList'),
  grid('/data/input/deliveryorder/', 'input-deliveryorder-list', 'freppledb.input.views.sales.DeliveryOrderList', () => createDeliveryOrderFormatters()),
  grid('/data/input/demand/', 'input-demand-list', 'freppledb.input.views.sales.DemandList', () => createDemandFormatters()),
  grid('/data/input/item/', 'input-item-list', 'freppledb.input.views.sales.ItemList'),
  grid('/data/input/itemdistribution/', 'input-itemdistribution-list', 'freppledb.input.views.inventory.ItemDistributionList'),
  grid('/data/input/itemsupplier/', 'input-itemsupplier-list', 'freppledb.input.views.purchasing.ItemSupplierList'),
  grid('/data/input/location/', 'input-location-list', 'freppledb.input.views.sales.LocationList'),
  grid('/data/input/operation/', 'input-operation-list', 'freppledb.input.views.manufacturing.OperationList'),
  grid('/data/input/operationdependency/', 'input-operationdependency-list', 'freppledb.input.views.manufacturing.OperationDependencyList'),
  grid('/data/input/operationmaterial/', 'input-operationmaterial-list', 'freppledb.input.views.manufacturing.OperationMaterialList'),
  grid('/data/input/operationresource/', 'input-operationresource-list', 'freppledb.input.views.manufacturing.OperationResourceList'),
  grid('/data/input/resourceskill/', 'input-resourceskill-list', 'freppledb.input.views.capacity.ResourceSkillList'),
  grid('/data/input/setupmatrix/', 'input-setupmatrix-list', 'freppledb.input.views.capacity.SetupMatrixList'),
  grid('/data/input/setuprule/', 'input-setuprule-list', 'freppledb.input.views.capacity.SetupRuleList'),
  grid('/data/input/skill/', 'input-skill-list', 'freppledb.input.views.capacity.SkillList'),
  grid('/data/input/supplier/', 'input-supplier-list', 'freppledb.input.views.purchasing.SupplierList'),
  grid('/data/input/deliveryorder/item/:name(.+)/', 'input-deliveryorder-item', 'freppledb.input.views.sales.DeliveryOrderList', () => createDeliveryOrderFormatters()),
  grid('/data/input/deliveryorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/', 'input-deliveryorder-consumed', 'freppledb.input.views.sales.DeliveryOrderList', () => createDeliveryOrderFormatters()),

  grid('/data/input/resource/', 'input-resource-list', 'freppledb.input.views.capacity.ResourceList'),

  // Work orders.
  operationplan('/data/input/workorder/', 'input-workorder-list', 'freppledb.input.views.manufacturing.WorkOrderList'),
  operationplan('/data/input/workorder/item/:name(.+)/', 'input-workorder-item', 'freppledb.input.views.manufacturing.WorkOrderList'),
  operationplan('/data/input/workorder/location/:name(.+)/', 'input-workorder-location', 'freppledb.input.views.manufacturing.WorkOrderList'),
  operationplan('/data/input/workorder/operation/:name(.+)/', 'input-workorder-operation', 'freppledb.input.views.manufacturing.WorkOrderList'),
  operationplan('/data/input/workorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/', 'input-workorder-consumed', 'freppledb.input.views.manufacturing.WorkOrderList'),
  operationplan('/data/input/workorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/', 'input-workorder-produced', 'freppledb.input.views.manufacturing.WorkOrderList'),
  operationplan('/data/input/workorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/', 'input-workorder-operationplanmaterial', 'freppledb.input.views.manufacturing.WorkOrderList'),

  // Purchase orders.
  operationplan('/data/input/purchaseorder/', 'input-purchaseorder-list', 'freppledb.input.views.purchasing.PurchaseOrderList'),
  operationplan('/data/input/purchaseorder/item/:name(.+)/', 'input-purchaseorder-item', 'freppledb.input.views.purchasing.PurchaseOrderList'),
  operationplan('/data/input/purchaseorder/location/:name(.+)/', 'input-purchaseorder-location', 'freppledb.input.views.purchasing.PurchaseOrderList'),
  operationplan('/data/input/purchaseorder/supplier/:name(.+)/', 'input-purchaseorder-supplier', 'freppledb.input.views.purchasing.PurchaseOrderList'),
  operationplan('/data/input/purchaseorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/', 'input-purchaseorder-produced', 'freppledb.input.views.purchasing.PurchaseOrderList'),
  operationplan('/data/input/purchaseorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/', 'input-purchaseorder-operationplanmaterial', 'freppledb.input.views.purchasing.PurchaseOrderList'),

  // Manufacturing orders.
  operationplan('/data/input/manufacturingorder/', 'input-manufacturingorder-list', 'freppledb.input.views.manufacturing.ManufacturingOrderList'),
  operationplan('/data/input/manufacturingorder/item/:name(.+)/', 'input-manufacturingorder-item', 'freppledb.input.views.manufacturing.ManufacturingOrderList'),
  operationplan('/data/input/manufacturingorder/location/:name(.+)/', 'input-manufacturingorder-location', 'freppledb.input.views.manufacturing.ManufacturingOrderList'),
  operationplan('/data/input/manufacturingorder/operation/:name(.+)/', 'input-manufacturingorder-operation', 'freppledb.input.views.manufacturing.ManufacturingOrderList'),
  operationplan('/data/input/manufacturingorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/', 'input-manufacturingorder-consumed', 'freppledb.input.views.manufacturing.ManufacturingOrderList'),
  operationplan('/data/input/manufacturingorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/', 'input-manufacturingorder-produced', 'freppledb.input.views.manufacturing.ManufacturingOrderList'),
  operationplan('/data/input/manufacturingorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/', 'input-manufacturingorder-operationplanmaterial', 'freppledb.input.views.manufacturing.ManufacturingOrderList'),

  // Distribution orders.
  operationplan('/data/input/distributionorder/', 'input-distributionorder-list', 'freppledb.input.views.inventory.DistributionOrderList'),
  operationplan('/data/input/distributionorder/item/:name(.+)/', 'input-distributionorder-item', 'freppledb.input.views.inventory.DistributionOrderList'),
  operationplan('/data/input/distributionorder/location/:name(.+)/in/', 'input-distributionorder-location-in', 'freppledb.input.views.inventory.DistributionOrderList'),
  operationplan('/data/input/distributionorder/location/:name(.+)/out/', 'input-distributionorder-location-out', 'freppledb.input.views.inventory.DistributionOrderList'),
  operationplan('/data/input/distributionorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/', 'input-distributionorder-consumed', 'freppledb.input.views.inventory.DistributionOrderList'),
  operationplan('/data/input/distributionorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/', 'input-distributionorder-produced', 'freppledb.input.views.inventory.DistributionOrderList'),
  operationplan('/data/input/distributionorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/', 'input-distributionorder-operationplanmaterial', 'freppledb.input.views.inventory.DistributionOrderList'),

  // Operationplan detail screens.
  operationplan('/data/input/operationplanmaterial/', 'input-operationplanmaterial-list', 'freppledb.input.views.inventory.InventoryDetail'),
  operationplan('/data/input/operationplanmaterial/buffer/:name(.+)/', 'input-operationplanmaterial-buffer', 'freppledb.input.views.inventory.InventoryDetail'),
  operationplan('/data/input/operationplanmaterial/item/:name(.+)/', 'input-operationplanmaterial-item', 'freppledb.input.views.inventory.InventoryDetail'),
  operationplan('/data/input/operationplanresource/', 'input-operationplanresource-list', 'freppledb.input.views.capacity.ResourceDetail'),
  operationplan('/data/input/operationplanresource/resource/:name(.+)/', 'input-operationplanresource-resource', 'freppledb.input.views.capacity.ResourceDetail'),

  // The calendar detail screen.
  {
    path: '/data/input/calendardetail/:name(.+)/',
    name: 'input-calendardetail',
    component: CalendarDetailReportView,
    meta: { app: 'input', reportKey: 'freppledb.input.views.manufacturing.CalendarDetail' },
  },

  // Supply path (upstream) and where-used (downstream) trees. The routes own
  // their tree renderer via treeFactory (the routes are the registry).
  tree('/supplypath/buffer/:name(.+)/', 'input-supplypath-buffer', 'freppledb.input.views.utils.UpstreamBufferPath', (o) => createPathRenderer(o)),
  tree('/supplypath/demand/:name(.+)/', 'input-supplypath-demand', 'freppledb.input.views.utils.UpstreamDemandPath', (o) => createPathRenderer(o)),
  tree('/supplypath/item/:name(.+)/', 'input-supplypath-item', 'freppledb.input.views.utils.UpstreamItemPath', (o) => createPathRenderer(o)),
  tree('/supplypath/operation/:name(.+)/', 'input-supplypath-operation', 'freppledb.input.views.utils.UpstreamOperationPath', (o) => createPathRenderer(o)),
  tree('/supplypath/resource/:name(.+)/', 'input-supplypath-resource', 'freppledb.input.views.utils.UpstreamResourcePath', (o) => createPathRenderer(o)),
  tree('/whereused/buffer/:name(.+)/', 'input-whereused-buffer', 'freppledb.input.views.utils.DownstreamBufferPath', (o) => createPathRenderer(o)),
  tree('/whereused/item/:name(.+)/', 'input-whereused-item', 'freppledb.input.views.utils.DownstreamItemPath', (o) => createPathRenderer(o)),
  tree('/whereused/operation/:name(.+)/', 'input-whereused-operation', 'freppledb.input.views.utils.DownstreamOperationPath', (o) => createPathRenderer(o)),
  tree('/whereused/resource/:name(.+)/', 'input-whereused-resource', 'freppledb.input.views.utils.DownstreamResourcePath', (o) => createPathRenderer(o)),
]

export const contextPath = '/spa/api/input/context/'
export default { app: 'input', routes, contextPath }
