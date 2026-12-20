# SPDX-FileCopyrightText: 2026 frePPLe bv
# SPDX-License-Identifier: MIT

from freppledb.boot import registerAttribute

from django.utils.translation import gettext_lazy as _

registerAttribute(
    "freppledb.input.models.OperationPlan",
    [
        ("odoo_date", _("odoo date"), "datetime", False, False),
        ("odoo_delta", _("odoo delta"), "duration", False, False),
    ],
)
registerAttribute(
    "freppledb.input.models.ItemDistribution",
    [
        ("route_id", _("route id"), "integer", True, False),
    ],
)
