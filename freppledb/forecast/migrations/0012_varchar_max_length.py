# SPDX-FileCopyrightText: 2025 frePPLe bv
# SPDX-License-Identifier: MIT

from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("input", "0079_varchar_max_length"),
        ("forecast", "0011_varchar_max_length"),
    ]

    operations = [
        migrations.RunSQL(
            sql="alter table operationplan alter column forecast type varchar",
            reverse_sql="alter table operationplan alter column forecast type varchar(300)",
        ),
    ]
