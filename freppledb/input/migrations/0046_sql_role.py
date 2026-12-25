# SPDX-FileCopyrightText: 2020 Frepple bv
# SPDX-License-Identifier: MIT

from django.conf import settings
from django.db import migrations, connections


def grant_read_access(apps, schema_editor):
    db = schema_editor.connection.alias
    role = settings.DATABASES[db].get("SQL_ROLE", "report_role")
    if role:
        with connections[db].cursor() as cursor:
            cursor.execute(
                "select count(*) from pg_roles where rolname = lower(%s)", (role,)
            )
            if not cursor.fetchone()[0]:
                cursor.execute(
                    "create role %s with nologin noinherit role current_user" % (role,)
                )
            for table in [
                "calendar",
                "calendarbucket",
                "item",
                "location",
                "customer",
                "item",
                "operation",
                "suboperation",
                "buffer",
                "setupmatrix",
                "setuprule",
                "resource",
                "skill",
                "resourceskill",
                "operationmaterial",
                "operationresource",
                "supplier",
                "itemsupplier",
                "itemdistribution",
                "demand",
                "operationplan",
                "operationplanmaterial",
                "operationplanresource",
            ]:
                cursor.execute("grant select on table %s to %s" % (table, role))


class Migration(migrations.Migration):
    dependencies = [("input", "0045_opplan_cascade_delete")]
    operations = [migrations.RunPython(grant_read_access)]
