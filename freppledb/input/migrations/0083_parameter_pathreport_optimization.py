# SPDX-FileCopyrightText: 2026 Frepple bv
# SPDX-License-Identifier: MIT

from django.db import migrations


class Migration(migrations.Migration):
    dependencies = [("input", "0082_operation_batchwindow")]

    operations = [
        migrations.RunSQL(
            """
            insert into common_parameter (name, value, lastmodified, description)
            values (
              'pathreport_optimization', 'false', now(),
              'Activates a fast version of the supply path report, suitable for deep bill of materials with many components. Default: false.'
              )
            on conflict (name) do nothing
            """,
            """
            delete from common_parameter where name = 'pathreport_optimization'
            """,
        )
    ]
