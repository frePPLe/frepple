
# Native SPA renderers owned by the output app (the routes are the registry;
# see freppledb/output/frontend/src/router.js factory props).
from freppledb.common.report import GridReport as _GridReport

_GridReport.register_spa_renderer(
    "pivot",
    "buffer",
    "resource",
    "demand",
    "demand_forecast",
    "operation",
    "purchase_order_summary",
    "distribution_order_summary",
)
_GridReport.register_spa_renderer("grid", "problem")
_GridReport.register_spa_renderer("native", "pegging")
