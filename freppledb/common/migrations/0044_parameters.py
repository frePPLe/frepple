# SPDX-FileCopyrightText: 2015 frePPLe bv
# SPDX-License-Identifier: MIT

from django.core.management import call_command
from django.db import migrations, connections


def loadParameters(apps, schema_editor):
    from django.core.management.commands.loaddata import Command

    call_command(
        Command(),
        "parameters.json",
        app_label="common",
        verbosity=0,
        database=schema_editor.connection.alias,
    )


def removeParameters(apps, schema_editor):
    db = schema_editor.connection.alias
    with connections[db].cursor() as cursor:
        cursor.execute(
            "delete from common_parameter where name in ('scenarios', 'optional_apps')"
        )


class Migration(migrations.Migration):
    dependencies = [("common", "0043_apikey")]

    operations = [migrations.RunPython(loadParameters, removeParameters)]
