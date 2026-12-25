# SPDX-FileCopyrightText: 2026 Frepple bv
# SPDX-License-Identifier: MIT

from django.db import models, migrations

from freppledb.common.migrate import AttributeMigration


class Migration(AttributeMigration):
    dependencies = [("odoo", "0007_parameter_delta")]

    extends_app_label = "input"
    operations = [
        migrations.AddField(
            model_name="operationplan",
            name="odoo_date",
            field=models.DateTimeField(
                db_index=True,
                verbose_name="odoo date",
                null=True,
                blank=True,
            ),
        ),
        migrations.AddField(
            model_name="operationplan",
            name="odoo_delta",
            field=models.DurationField(
                db_index=True,
                verbose_name="odoo delta",
                null=True,
                blank=True,
            ),
        ),
    ]
