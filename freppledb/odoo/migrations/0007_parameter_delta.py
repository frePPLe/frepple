# SPDX-FileCopyrightText: 2020 frePPLe bv
# SPDX-License-Identifier: MIT

from django.db import migrations


class Migration(migrations.Migration):
    dependencies = [("odoo", "0006_squash_70")]

    operations = [
        migrations.RunSQL(
            """
            insert into common_parameter
            (name, value, description, lastmodified)
            values
            ('odoo.delta','999','Odoo connector: Only sales order lines with a write date greater than current date minus odoo.delta days will be pulled. Default:999 (Pull entire demand history)', now())
            on conflict(name) do nothing
            """,
            "delete from common_parameter where name = 'odoo.delta'",
        ),
    ]
