# SPDX-FileCopyrightText: 2026 Frepple bv
# SPDX-License-Identifier: MIT

# SPA per-scenario context contributed by the odoo app.
#

from django.db import DEFAULT_DB_ALIAS


ODOO_CONTEXT_PARAMETERS = [
    "odoo.company",
    "odoo.db",
    "odoo.url",
    "odoo.singlecompany",
]


def context_for_database(db):
    """Odoo connection parameters stored in a single scenario database."""
    from freppledb.common.models import Parameter

    try:
        return {
            p.name: p.value
            for p in (
                Parameter.objects.using(db)
                .filter(name__in=ODOO_CONTEXT_PARAMETERS)
                .only("name", "value")
            )
        }
    except Exception:
        return {}


def get_context(request):
    """Per-scenario Odoo context for the SPA shell payload.

    Called by ``freppledb.common.spa_apps.get_app_context`` once per
    scenario with ``request.database`` already pointing at the scenario
    being built. Returns a plain JSON-serializable dict.
    """
    db = getattr(request, "database", None) or DEFAULT_DB_ALIAS
    return context_for_database(db)
