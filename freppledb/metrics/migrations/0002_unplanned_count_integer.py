# SPDX-FileCopyrightText: 2019 frePPLe bv
# SPDX-License-Identifier: MIT

from django.db import migrations, models

from freppledb.common.migrate import AttributeMigration


class Migration(AttributeMigration):
    dependencies = [("metrics", "0001_item_resource_attributes")]

    operations = [
        migrations.AlterField(
            model_name="item",
            name="unplanneddemandcount",
            field=models.IntegerField(
                blank=True,
                db_index=True,
                null=True,
                verbose_name="count of unplanned demands",
            ),
        )
    ]
