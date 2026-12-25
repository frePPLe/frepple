# SPDX-FileCopyrightText: 2026 Frepple bv
# SPDX-License-Identifier: MIT

from django.db import migrations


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
