# SPDX-FileCopyrightText: 2026 frePPLe bv
# SPDX-License-Identifier: MIT

import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("input", "0084_parameter_plan_solver"),
    ]

    operations = [
        migrations.RemoveField(
            model_name="operationplanmaterial",
            name="status",
        ),
        migrations.RemoveField(
            model_name="operationplanresource",
            name="status",
        ),
        migrations.RemoveField(
            model_name="supplier",
            name="lft",
        ),
        migrations.RemoveField(
            model_name="supplier",
            name="lvl",
        ),
        migrations.RemoveField(
            model_name="supplier",
            name="owner",
        ),
        migrations.RemoveField(
            model_name="supplier",
            name="rght",
        ),
        migrations.RemoveField(
            model_name="operationmaterial",
            name="transferbatch",
        ),
        migrations.DeleteModel(
            name="SubOperation",
        ),
    ]
