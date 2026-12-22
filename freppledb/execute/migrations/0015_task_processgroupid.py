# SPDX-FileCopyrightText: 2025 frePPLe bv
# SPDX-License-Identifier: MIT

import zoneinfo

from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [("execute", "0014_varchar_max_length")]

    operations = [
        migrations.AddField(
            model_name="task",
            name="processgroupid",
            field=models.IntegerField(
                db_index=False,
                null=True,
                blank=True,
            ),
        )
    ]
