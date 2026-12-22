# SPDX-FileCopyrightText: 2007-2013 frePPLe bv
# SPDX-License-Identifier: MIT

from .utils import (
    search,
    PathReport,
    DownstreamDemandPath,
    DownstreamBufferPath,
    DownstreamItemPath,
    DownstreamOperationPath,
    DownstreamResourcePath,
    UpstreamDemandPath,
    UpstreamBufferPath,
    UpstreamItemPath,
    UpstreamOperationPath,
    UpstreamResourcePath,
    OperationPlanDetail,
    OperationPlanMixin,
)
from .sales import LocationList, CustomerList, ItemList, DemandList, DeliveryOrderList
from .inventory import (
    CreateOrEditBuffer,
    BufferList,
    ItemDistributionList,
    DistributionOrderList,
    InventoryDetail,
)
from .capacity import (
    ResourceList,
    ResourceSkillList,
    ResourceDetail,
    SkillList,
    SetupMatrixList,
    SetupRuleList,
)
from .purchasing import SupplierList, ItemSupplierList, PurchaseOrderList
from .manufacturing import (
    OperationList,
    OperationDependencyList,
    OperationMaterialList,
    OperationResourceList,
    CalendarList,
    CalendarBucketList,
    ManufacturingOrderList,
    WorkOrderList,
)

# Native SPA renderers owned by the input app (the routes are the registry;
# see freppledb/input/frontend/src/main.js factory props).
from freppledb.common.report import GridReport as _GridReport

_GridReport.register_spa_renderer("grid", "demand", "deliveryorder")
_GridReport.register_spa_renderer("native", "path", "calendardetail")
