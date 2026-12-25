# SPDX-FileCopyrightText: 2024 Frepple bv
# SPDX-License-Identifier: MIT

from django.db import migrations, connections, transaction, DatabaseError

from freppledb.common.utils import get_databases


class Migration(migrations.Migration):
    dependencies = [("common", "0040_add_delete_scenario_permissions")]

    def alterRoleSetLogin(apps, schema_editor):
        db = schema_editor.connection.alias
        if get_databases()[db].get("SQL_ROLE"):
            try:
                with transaction.atomic(using=db):
                    with connections[db].cursor() as cursor:
                        cursor.execute(
                            f"alter role {get_databases()[db].get('SQL_ROLE')} with login password '{get_databases()[db].get('PASSWORD')}'"
                        )
            except DatabaseError:
                pass

    def alterRoleSetNoLogin(apps, schema_editor):
        db = schema_editor.connection.alias
        if get_databases()[db].get("SQL_ROLE"):
            try:
                with transaction.atomic(using=db):
                    with connections[db].cursor() as cursor:
                        cursor.execute(
                            f"alter role {get_databases()[db].get('SQL_ROLE')} with nologin"
                        )
            except DatabaseError:
                pass

    operations = [
        migrations.RunPython(code=alterRoleSetLogin, reverse_code=alterRoleSetNoLogin),
    ]
