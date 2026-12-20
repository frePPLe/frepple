# SPDX-FileCopyrightText: 2026 frePPLe bv
# SPDX-License-Identifier: MIT

from django.db import migrations


class Migration(migrations.Migration):
    dependencies = [("input", "0083_parameter_pathreport_optimization")]

    operations = [
        migrations.RunSQL(
            """
            insert into common_parameter (name, value, lastmodified, description)
            values (
              'plan.solver', 'heuristic', now(),
              'Selects the algorithm to use for generating the plan. Possible choices are "heuristic" (default), "heuristic_2" (an emerging evolution of the heuristic algorithm).'
              )
            on conflict (name) do nothing
            """,
            """
            delete from common_parameter where name = 'plan.solver'
            """,
        )
    ]
