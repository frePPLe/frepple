# SPDX-FileCopyrightText: 2026 Frepple bv
# SPDX-License-Identifier: MIT

from django.db import models, migrations

from freppledb.common.migrate import AttributeMigration


class Migration(AttributeMigration):
    dependencies = [("odoo", "0008_operationplan")]

    extends_app_label = "input"
    operations = [
        migrations.AddField(
            model_name="itemdistribution",
            name="route_id",
            field=models.IntegerField(
                db_index=False,
                verbose_name="route id",
                null=True,
                blank=True,
            ),
        ),
    ]
