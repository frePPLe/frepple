# Copyright (C) 2026 by frePPLe bv
#
# Permission is hereby granted, free of charge, to any person obtaining
# a copy of this software and associated documentation files (the
# "Software"), to deal in the Software without restriction, including
# without limitation the rights to use, copy, modify, merge, publish,
# distribute, sublicense, and/or sell copies of the Software, and to
# permit persons to whom the Software is furnished to do so, subject to
# the following conditions:
#
# The above copyright notice and this permission notice shall be
# included in all copies or substantial portions of the Software.
#
# THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
# EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
# MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
# NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
# LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
# OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
# WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
#

import datetime

from django.conf import settings
import django.db.models.deletion
import django.utils.timezone
from django.core.management import call_command
from django.db import connections
import freppledb.input.models.operationplan
from django.db import migrations, models


def loadParameters(apps, schema_editor):
    from django.core.management.commands.loaddata import Command

    call_command(
        Command(),
        "parameters.json",
        app_label="forecast",
        verbosity=0,
        database=schema_editor.connection.alias,
    )


def grant_read_access(apps, schema_editor):
    db = schema_editor.connection.alias
    role = settings.DATABASES[db].get("SQL_ROLE", "report_role")
    if role:
        with connections[db].cursor() as cursor:
            cursor.execute(
                "select count(*) from pg_roles where rolname = lower(%s)", (role,)
            )
            if not cursor.fetchone()[0]:
                cursor.execute(
                    "create role %s with nologin noinherit role current_user" % (role,)
                )
            cursor.execute("grant select on table buffer to %s" % (role,))
            cursor.execute("grant select on table calendar to %s" % (role,))
            cursor.execute("grant select on table calendar to %s" % (role,))
            cursor.execute("grant select on table calendarbucket to %s" % (role,))
            cursor.execute("grant select on table common_bucket to %s" % (role,))
            cursor.execute("grant select on table common_bucketdetail to %s" % (role,))
            cursor.execute("grant select on table common_comment to %s" % (role,))
            cursor.execute("grant select on table common_parameter to %s" % (role,))
            cursor.execute("grant select on table common_user to %s" % (role,))
            cursor.execute("grant select on table customer to %s" % (role,))
            cursor.execute("grant select on table demand to %s" % (role,))
            cursor.execute("grant select on table item to %s" % (role,))
            cursor.execute("grant select on table itemdistribution to %s" % (role,))
            cursor.execute("grant select on table itemsupplier to %s" % (role,))
            cursor.execute("grant select on table location to %s" % (role,))
            cursor.execute("grant select on table operation to %s" % (role,))
            cursor.execute("grant select on table operationmaterial to %s" % (role,))
            cursor.execute("grant select on table operationplan to %s" % (role,))
            cursor.execute(
                "grant select on table operationplanmaterial to %s" % (role,)
            )
            cursor.execute(
                "grant select on table operationplanresource to %s" % (role,)
            )
            cursor.execute("grant select on table operationresource to %s" % (role,))
            cursor.execute("grant select on table resource to %s" % (role,))
            cursor.execute("grant select on table resourceskill to %s" % (role,))
            cursor.execute("grant select on table setupmatrix to %s" % (role,))
            cursor.execute("grant select on table setuprule to %s" % (role,))
            cursor.execute("grant select on table skill to %s" % (role,))
            cursor.execute("grant select on table operation_dependency to %s" % (role,))
            cursor.execute("grant select on table supplier to %s" % (role,))


def SkipIndexLike(apps, schema_editor):
    schema_editor.deferred_sql[:] = [
        sql
        for sql in schema_editor.deferred_sql
        if not (
            (sql_text := str(sql)).startswith("CREATE INDEX")
            and "_like" in sql_text
            and any(
                substr in sql_text
                for substr in (
                    "buffer_item",
                    "buffer_location",
                    "buffer_maximum_calendar",
                    "buffer_minimum_calendar",
                    "calendarbucket_calendar",
                    "customer_owner",
                    "demand_item",
                    "demand_location",
                    "demand_operation",
                    "demand_customer",
                    "item_owner",
                    "item_operation",
                    "itemdistribution_item",
                    "itemdistribution_location",
                    "itemdistribution_origin",
                    "itemdistribution_resource",
                    "itemsupplier_item",
                    "itemsupplier_supplier",
                    "itemsupplier_resource",
                    "location_owner",
                    "location_available",
                    "operation_owner",
                    "operation_item",
                    "operation_location",
                    "operation_available",
                    "operationmaterial_operation",
                    "operationmaterial_location",
                    "operationmaterial_item",
                    "operationplan_origin",
                    "operationplan_destination",
                    "operationplan_operation",
                    "operationplan_location",
                    "operationplan_owner",
                    "operationplan_supplier",
                    "operationplan_demand",
                    "operationplan_item",
                    "operationplanmateria_operationplan",  # Not a typo
                    "operationplanmaterial_item",
                    "operationplanmaterial_location",
                    "operationplanresourc_operationplan",  # Not a typo
                    "operationplanresource_resource",
                    "operationresource_resource",
                    "operationresource_operation",
                    "operationresource_skill",
                    "resource_location",
                    "resource_setupmatrix",
                    "resource_available",
                    "resource_maximum_calendar",
                    "resource_owner",
                    "resource_efficiency_calendar",
                    "resourceskill_resource",
                    "resourceskill_skill",
                    "setuprule_setupmatrix",
                    "setuprule_resource",
                    "supplier_available",
                )
            )
            and not (
                "operationplanresource" in sql_text
                and "ADD CONSTRAINT" in sql_text
                and "operationplan_id" in sql_text
            )
            and not (
                "operationplanmaterial" in sql_text
                and "ADD CONSTRAINT" in sql_text
                and "operationplan_id" in sql_text
            )
        )
    ] + [
        """
        alter table operationplanresource
        ADD FOREIGN KEY (operationplan_id)
        REFERENCES public.operationplan (reference) MATCH SIMPLE
        ON UPDATE NO ACTION
        ON DELETE CASCADE
        DEFERRABLE INITIALLY DEFERRED
        """,
        """
        alter table operationplanmaterial
        ADD FOREIGN KEY (operationplan_id)
        REFERENCES public.operationplan (reference) MATCH SIMPLE
        ON UPDATE NO ACTION
        ON DELETE CASCADE
        DEFERRABLE INITIALLY DEFERRED
        """,
    ]


class Migration(migrations.Migration):

    initial = True

    dependencies = [("common", "0044_parameters")]

    replaces = [
        ("input", "0044_squashed_60"),
        ("input", "0045_opplan_cascade_delete"),
        ("input", "0046_sql_role"),
        ("input", "0047_mto"),
        ("input", "0048_setuprule_resource"),
        ("input", "0049_parameter_completed"),
        ("input", "0050_operationmaterial_offset"),
        ("input", "0051_item_weight_volume"),
        ("input", "0052_item_periodofcover"),
        ("input", "0053_operationplan_quantitycompleted"),
        ("input", "0054_itemsupplier_batchwindow"),
        ("input", "0055_itemdistribution_batchwindow"),
        ("input", "0056_parameter_wipproducefullquantity"),
        ("input", "0057_itemsupplier_extra_safety_lt"),
        ("input", "0058_nullable_unique_fields"),
        ("input", "0059_item_uom"),
        ("input", "0060_remove_like_indexes"),
        ("input", "0061_itemsupplier_uniqueness"),
        ("input", "0062_parameter_fix_supply_path"),
        ("input", "0063_itemsupplier_hard_safety_leadtime"),
        ("input", "0064_opm_opr_sequence_cycle"),
        ("input", "0065_demand_owner"),
        ("input", "0066_demand_index"),
        ("input", "0067_itemdistribution_location"),
        ("input", "0069_operation_dependency"),
        ("input", "0070_operationplanresource"),
        ("input", "0071_operation_dependency_access"),
        ("input", "0073_operation_dependency"),
        ("input", "0074_buffer_maximum"),
        ("input", "0075_operationmaterial_location"),
        ("input", "0076_operationplan_remark"),
        ("input", "0077_operationresource_quantity"),
        ("input", "0078_parameter_deliveryduration"),
        ("input", "0079_varchar_max_length"),
        ("input", "0080_parameter_move_approved_early"),
        ("input", "0081_work_orders"),
        ("input", "0082_operation_batchwindow"),
        ("input", "0083_parameter_pathreport_optimization"),
        ("input", "0084_parameter_plan_solver"),
        ("input", "0085_remove_deprecated_fields"),
        ("input", "0086_infinitefuturedate"),
    ]

    operations = [
        migrations.CreateModel(
            name="Calendar",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "name",
                    models.CharField(
                        primary_key=True, serialize=False, verbose_name="name"
                    ),
                ),
                (
                    "description",
                    models.CharField(blank=True, null=True, verbose_name="description"),
                ),
                (
                    "category",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="category"
                    ),
                ),
                (
                    "subcategory",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="subcategory"
                    ),
                ),
                (
                    "defaultvalue",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        default="0.00",
                        help_text="Value to be used when no entry is effective",
                        max_digits=20,
                        null=True,
                        verbose_name="default value",
                    ),
                ),
            ],
            options={
                "verbose_name": "calendar",
                "verbose_name_plural": "calendars",
                "db_table": "calendar",
                "ordering": ["name"],
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="SetupMatrix",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "name",
                    models.CharField(
                        primary_key=True, serialize=False, verbose_name="name"
                    ),
                ),
            ],
            options={
                "verbose_name": "setup matrix",
                "verbose_name_plural": "setup matrices",
                "db_table": "setupmatrix",
                "ordering": ["name"],
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="Skill",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "name",
                    models.CharField(
                        help_text="Unique identifier",
                        primary_key=True,
                        serialize=False,
                        verbose_name="name",
                    ),
                ),
            ],
            options={
                "verbose_name": "skill",
                "verbose_name_plural": "skills",
                "db_table": "skill",
                "ordering": ["name"],
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="Customer",
            fields=[
                (
                    "lft",
                    models.PositiveIntegerField(
                        blank=True, db_index=True, editable=False, null=True
                    ),
                ),
                (
                    "rght",
                    models.PositiveIntegerField(blank=True, editable=False, null=True),
                ),
                (
                    "lvl",
                    models.PositiveIntegerField(blank=True, editable=False, null=True),
                ),
                (
                    "name",
                    models.CharField(
                        help_text="Unique identifier",
                        primary_key=True,
                        serialize=False,
                        verbose_name="name",
                    ),
                ),
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "description",
                    models.CharField(blank=True, null=True, verbose_name="description"),
                ),
                (
                    "category",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="category"
                    ),
                ),
                (
                    "subcategory",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="subcategory"
                    ),
                ),
                (
                    "owner",
                    models.ForeignKey(
                        blank=True,
                        help_text="Hierarchical parent",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="xchildren",
                        to="input.customer",
                        verbose_name="owner",
                    ),
                ),
            ],
            options={
                "verbose_name": "customer",
                "verbose_name_plural": "customers",
                "db_table": "customer",
                "ordering": ["name"],
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="Item",
            fields=[
                (
                    "lft",
                    models.PositiveIntegerField(
                        blank=True, db_index=True, editable=False, null=True
                    ),
                ),
                (
                    "rght",
                    models.PositiveIntegerField(blank=True, editable=False, null=True),
                ),
                (
                    "lvl",
                    models.PositiveIntegerField(blank=True, editable=False, null=True),
                ),
                (
                    "name",
                    models.CharField(
                        help_text="Unique identifier",
                        primary_key=True,
                        serialize=False,
                        verbose_name="name",
                    ),
                ),
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "description",
                    models.CharField(blank=True, null=True, verbose_name="description"),
                ),
                (
                    "category",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="category"
                    ),
                ),
                (
                    "subcategory",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="subcategory"
                    ),
                ),
                (
                    "cost",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="Cost of the item",
                        max_digits=20,
                        null=True,
                        verbose_name="cost",
                    ),
                ),
                (
                    "type",
                    models.CharField(
                        blank=True,
                        choices=[
                            ("make to stock", "make to stock"),
                            ("make to order", "make to order"),
                        ],
                        null=True,
                        verbose_name="type",
                    ),
                ),
                (
                    "weight",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="Weight of the item",
                        max_digits=20,
                        null=True,
                        verbose_name="weight",
                    ),
                ),
                (
                    "volume",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="Volume of the item",
                        max_digits=20,
                        null=True,
                        verbose_name="volume",
                    ),
                ),
                (
                    "periodofcover",
                    models.IntegerField(
                        blank=True,
                        editable=False,
                        help_text="Period of cover in days",
                        null=True,
                        verbose_name="period of cover",
                    ),
                ),
                (
                    "uom",
                    models.CharField(
                        blank=True, null=True, verbose_name="unit of measure"
                    ),
                ),
                (
                    "owner",
                    models.ForeignKey(
                        blank=True,
                        help_text="Hierarchical parent",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="xchildren",
                        to="input.item",
                        verbose_name="owner",
                    ),
                ),
            ],
            options={
                "verbose_name": "item",
                "verbose_name_plural": "items",
                "db_table": "item",
                "ordering": ["name"],
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="Location",
            fields=[
                (
                    "lft",
                    models.PositiveIntegerField(
                        blank=True, db_index=True, editable=False, null=True
                    ),
                ),
                (
                    "rght",
                    models.PositiveIntegerField(blank=True, editable=False, null=True),
                ),
                (
                    "lvl",
                    models.PositiveIntegerField(blank=True, editable=False, null=True),
                ),
                (
                    "name",
                    models.CharField(
                        help_text="Unique identifier",
                        primary_key=True,
                        serialize=False,
                        verbose_name="name",
                    ),
                ),
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "description",
                    models.CharField(blank=True, null=True, verbose_name="description"),
                ),
                (
                    "category",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="category"
                    ),
                ),
                (
                    "subcategory",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="subcategory"
                    ),
                ),
                (
                    "available",
                    models.ForeignKey(
                        blank=True,
                        help_text="Calendar defining the working hours and holidays",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        to="input.calendar",
                        verbose_name="available",
                    ),
                ),
                (
                    "owner",
                    models.ForeignKey(
                        blank=True,
                        help_text="Hierarchical parent",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="xchildren",
                        to="input.location",
                        verbose_name="owner",
                    ),
                ),
            ],
            options={
                "verbose_name": "location",
                "verbose_name_plural": "locations",
                "db_table": "location",
                "ordering": ["name"],
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="Operation",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "name",
                    models.CharField(
                        primary_key=True, serialize=False, verbose_name="name"
                    ),
                ),
                (
                    "type",
                    models.CharField(
                        blank=True,
                        choices=[
                            ("fixed_time", "fixed_time"),
                            ("time_per", "time_per"),
                            ("routing", "routing"),
                            ("alternate", "alternate"),
                            ("split", "split"),
                        ],
                        default="fixed_time",
                        null=True,
                        verbose_name="type",
                    ),
                ),
                (
                    "description",
                    models.CharField(blank=True, null=True, verbose_name="description"),
                ),
                (
                    "category",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="category"
                    ),
                ),
                (
                    "subcategory",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="subcategory"
                    ),
                ),
                (
                    "priority",
                    models.IntegerField(
                        blank=True,
                        default=1,
                        help_text="Priority among all alternates",
                        null=True,
                        verbose_name="priority",
                    ),
                ),
                (
                    "effective_start",
                    models.DateTimeField(
                        blank=True,
                        help_text="Validity start date",
                        null=True,
                        verbose_name="effective start",
                    ),
                ),
                (
                    "effective_end",
                    models.DateTimeField(
                        blank=True,
                        help_text="Validity end date",
                        null=True,
                        verbose_name="effective end",
                    ),
                ),
                (
                    "fence",
                    models.DurationField(
                        blank=True,
                        help_text="Operationplans within this time window from the current day are expected to be released to production ERP",
                        null=True,
                        verbose_name="release fence",
                    ),
                ),
                (
                    "posttime",
                    models.DurationField(
                        blank=True,
                        help_text="A delay time to be respected as a soft constraint after ending the operation",
                        null=True,
                        verbose_name="post-op time",
                    ),
                ),
                (
                    "sizeminimum",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        default="1.0",
                        help_text="Minimum production quantity",
                        max_digits=20,
                        null=True,
                        verbose_name="size minimum",
                    ),
                ),
                (
                    "sizemultiple",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="Multiple production quantity",
                        max_digits=20,
                        null=True,
                        verbose_name="size multiple",
                    ),
                ),
                (
                    "sizemaximum",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="Maximum production quantity",
                        max_digits=20,
                        null=True,
                        verbose_name="size maximum",
                    ),
                ),
                (
                    "cost",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="Cost per produced unit",
                        max_digits=20,
                        null=True,
                        verbose_name="cost",
                    ),
                ),
                (
                    "duration",
                    models.DurationField(
                        blank=True,
                        help_text="Fixed production time for setup and overhead",
                        null=True,
                        verbose_name="duration",
                    ),
                ),
                (
                    "duration_per",
                    models.DurationField(
                        blank=True,
                        help_text="Production time per produced piece",
                        null=True,
                        verbose_name="duration per unit",
                    ),
                ),
                (
                    "search",
                    models.CharField(
                        blank=True,
                        choices=[
                            ("PRIORITY", "priority"),
                            ("MINCOST", "minimum cost"),
                            ("MINPENALTY", "minimum penalty"),
                            ("MINCOSTPENALTY", "minimum cost plus penalty"),
                        ],
                        help_text="Method to select preferred alternate",
                        null=True,
                        verbose_name="search mode",
                    ),
                ),
                (
                    "batchwindow",
                    models.DurationField(
                        blank=True,
                        help_text="The solver algorithm will scan for opportunities to create batches within this time window before and after the requirement date",
                        null=True,
                        verbose_name="batching window",
                    ),
                ),
                (
                    "available",
                    models.ForeignKey(
                        blank=True,
                        help_text="Calendar defining the working hours and holidays",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        to="input.calendar",
                        verbose_name="available",
                    ),
                ),
                (
                    "item",
                    models.ForeignKey(
                        blank=True,
                        help_text="Item produced by this operation",
                        null=True,
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="operations",
                        to="input.item",
                        verbose_name="item",
                    ),
                ),
                (
                    "location",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        to="input.location",
                        verbose_name="location",
                    ),
                ),
                (
                    "owner",
                    models.ForeignKey(
                        blank=True,
                        help_text="Parent operation (which must be of type routing, alternate or split)",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="childoperations",
                        to="input.operation",
                        verbose_name="owner",
                    ),
                ),
            ],
            options={
                "verbose_name": "operation",
                "verbose_name_plural": "operations",
                "db_table": "operation",
                "ordering": ["name"],
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="Demand",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "name",
                    models.CharField(
                        help_text="Unique identifier",
                        primary_key=True,
                        serialize=False,
                        verbose_name="name",
                    ),
                ),
                (
                    "owner",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="owner"
                    ),
                ),
                (
                    "description",
                    models.CharField(blank=True, null=True, verbose_name="description"),
                ),
                (
                    "category",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="category"
                    ),
                ),
                (
                    "subcategory",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="subcategory"
                    ),
                ),
                (
                    "due",
                    models.DateTimeField(
                        db_index=True,
                        help_text="Due date of the sales order",
                        verbose_name="due",
                    ),
                ),
                (
                    "status",
                    models.CharField(
                        blank=True,
                        choices=[
                            ("inquiry", "inquiry"),
                            ("quote", "quote"),
                            ("open", "open"),
                            ("closed", "closed"),
                            ("canceled", "canceled"),
                        ],
                        default="open",
                        help_text='Status of the demand. Only "open" and "quote" demands are planned',
                        null=True,
                        verbose_name="status",
                    ),
                ),
                (
                    "quantity",
                    models.DecimalField(
                        decimal_places=8, max_digits=20, verbose_name="quantity"
                    ),
                ),
                (
                    "priority",
                    models.IntegerField(
                        default=10,
                        help_text="Priority of the demand (lower numbers indicate more important demands)",
                        verbose_name="priority",
                    ),
                ),
                (
                    "minshipment",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="Minimum shipment quantity when planning this demand",
                        max_digits=20,
                        null=True,
                        verbose_name="minimum shipment",
                    ),
                ),
                (
                    "maxlateness",
                    models.DurationField(
                        blank=True,
                        help_text="Maximum lateness allowed when planning this demand",
                        null=True,
                        verbose_name="maximum lateness",
                    ),
                ),
                (
                    "policy",
                    models.CharField(
                        blank=True,
                        choices=[
                            ("independent", "independent"),
                            ("alltogether", "all together"),
                            ("inratio", "in ratio"),
                        ],
                        default="independent",
                        help_text="Defines how sales orders are shipped together",
                        null=True,
                        verbose_name="policy",
                    ),
                ),
                (
                    "batch",
                    models.CharField(
                        blank=True,
                        db_index=True,
                        help_text="MTO batch name",
                        null=True,
                        verbose_name="batch",
                    ),
                ),
                (
                    "delay",
                    models.DurationField(
                        blank=True, editable=False, null=True, verbose_name="delay"
                    ),
                ),
                (
                    "plannedquantity",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        editable=False,
                        help_text="Quantity planned for delivery",
                        max_digits=20,
                        null=True,
                        verbose_name="planned quantity",
                    ),
                ),
                (
                    "deliverydate",
                    models.DateTimeField(
                        blank=True,
                        editable=False,
                        help_text="Delivery date of the demand",
                        null=True,
                        verbose_name="delivery date",
                    ),
                ),
                (
                    "plan",
                    models.JSONField(
                        blank=True, default=dict, editable=False, null=True
                    ),
                ),
                (
                    "customer",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        to="input.customer",
                        verbose_name="customer",
                    ),
                ),
                (
                    "item",
                    models.ForeignKey(
                        db_index=False,
                        on_delete=django.db.models.deletion.CASCADE,
                        to="input.item",
                        verbose_name="item",
                    ),
                ),
                (
                    "location",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        to="input.location",
                        verbose_name="location",
                    ),
                ),
                (
                    "operation",
                    models.ForeignKey(
                        blank=True,
                        help_text="Operation used to satisfy this demand",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="used_demand",
                        to="input.operation",
                        verbose_name="delivery operation",
                    ),
                ),
            ],
            options={
                "verbose_name": "sales order",
                "verbose_name_plural": "sales orders",
                "db_table": "demand",
                "ordering": ["name"],
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="OperationDependency",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "id",
                    models.AutoField(
                        primary_key=True, serialize=False, verbose_name="identifier"
                    ),
                ),
                (
                    "quantity",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        default="1.0",
                        help_text="Quantity relation between the operations",
                        max_digits=20,
                        null=True,
                        verbose_name="quantity",
                    ),
                ),
                (
                    "safety_leadtime",
                    models.DurationField(
                        blank=True,
                        help_text="soft safety lead time",
                        null=True,
                        verbose_name="soft safety lead time",
                    ),
                ),
                (
                    "hard_safety_leadtime",
                    models.DurationField(
                        blank=True,
                        help_text="hard safety lead time",
                        null=True,
                        verbose_name="hard safety lead time",
                    ),
                ),
                (
                    "blockedby",
                    models.ForeignKey(
                        help_text="blocked by operation",
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="dependents",
                        to="input.operation",
                        verbose_name="blocked by operation",
                    ),
                ),
                (
                    "operation",
                    models.ForeignKey(
                        help_text="operation",
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="dependencies",
                        to="input.operation",
                        verbose_name="operation",
                    ),
                ),
            ],
            options={
                "verbose_name": "operation dependency",
                "verbose_name_plural": "operation dependencies",
                "db_table": "operation_dependency",
                "ordering": ["operation", "blockedby"],
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="OperationMaterial",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "id",
                    models.AutoField(
                        primary_key=True, serialize=False, verbose_name="identifier"
                    ),
                ),
                (
                    "quantity",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        default="1.00",
                        help_text="Quantity to consume or produce per piece",
                        max_digits=20,
                        null=True,
                        verbose_name="quantity",
                    ),
                ),
                (
                    "quantity_fixed",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="Fixed quantity to consume or produce",
                        max_digits=20,
                        null=True,
                        verbose_name="fixed quantity",
                    ),
                ),
                (
                    "type",
                    models.CharField(
                        blank=True,
                        choices=[("start", "Start"), ("end", "End")],
                        default="start",
                        help_text="Consume/produce material at the start or the end of the operationplan",
                        null=True,
                        verbose_name="type",
                    ),
                ),
                (
                    "effective_start",
                    models.DateTimeField(
                        blank=True,
                        default=datetime.datetime(1971, 1, 1, 0, 0),
                        help_text="Validity start date",
                        null=True,
                        verbose_name="effective start",
                    ),
                ),
                (
                    "effective_end",
                    models.DateTimeField(
                        blank=True,
                        default=datetime.datetime(2100, 12, 31, 0, 0),
                        help_text="Validity end date",
                        null=True,
                        verbose_name="effective end",
                    ),
                ),
                (
                    "name",
                    models.CharField(
                        blank=True,
                        help_text="Name of this operation material to identify alternates",
                        null=True,
                        verbose_name="name",
                    ),
                ),
                (
                    "priority",
                    models.IntegerField(
                        blank=True,
                        default=1,
                        help_text="Priority of this operation material in a group of alternates",
                        null=True,
                        verbose_name="priority",
                    ),
                ),
                (
                    "search",
                    models.CharField(
                        blank=True,
                        choices=[
                            ("PRIORITY", "priority"),
                            ("MINCOST", "minimum cost"),
                            ("MINPENALTY", "minimum penalty"),
                            ("MINCOSTPENALTY", "minimum cost plus penalty"),
                        ],
                        help_text="Method to select preferred alternate",
                        null=True,
                        verbose_name="search mode",
                    ),
                ),
                (
                    "offset",
                    models.DurationField(
                        blank=True,
                        help_text="Time offset from the start or end to consume or produce material",
                        null=True,
                        verbose_name="offset",
                    ),
                ),
                (
                    "item",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="operationmaterials",
                        to="input.item",
                        verbose_name="item",
                    ),
                ),
                (
                    "location",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="operationmaterials",
                        to="input.location",
                        verbose_name="location",
                    ),
                ),
                (
                    "operation",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="operationmaterials",
                        to="input.operation",
                        verbose_name="operation",
                    ),
                ),
            ],
            options={
                "verbose_name": "operation material",
                "verbose_name_plural": "operation materials",
                "db_table": "operationmaterial",
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="OperationPlan",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "reference",
                    models.CharField(
                        help_text="Unique identifier",
                        primary_key=True,
                        serialize=False,
                        verbose_name="reference",
                    ),
                ),
                (
                    "status",
                    models.CharField(
                        blank=True,
                        choices=[
                            ("proposed", "proposed"),
                            ("approved", "approved"),
                            ("confirmed", "confirmed"),
                            ("completed", "completed"),
                            ("closed", "closed"),
                        ],
                        help_text="Status of the order",
                        null=True,
                        verbose_name="status",
                    ),
                ),
                (
                    "type",
                    models.CharField(
                        choices=[
                            ("STCK", "inventory"),
                            ("MO", "manufacturing order"),
                            ("WO", "work order"),
                            ("PO", "purchase order"),
                            ("DO", "distribution order"),
                            ("DLVR", "delivery order"),
                        ],
                        db_index=True,
                        default="MO",
                        help_text="Order type",
                        verbose_name="type",
                    ),
                ),
                (
                    "quantity",
                    models.DecimalField(
                        decimal_places=8,
                        default="1.00",
                        max_digits=20,
                        verbose_name="quantity",
                    ),
                ),
                (
                    "quantity_completed",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        max_digits=20,
                        null=True,
                        verbose_name="completed quantity",
                    ),
                ),
                (
                    "color",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        default="0.00",
                        max_digits=20,
                        null=True,
                        verbose_name="color",
                    ),
                ),
                (
                    "startdate",
                    models.DateTimeField(
                        blank=True,
                        db_index=True,
                        help_text="start date",
                        null=True,
                        verbose_name="start date",
                    ),
                ),
                (
                    "enddate",
                    models.DateTimeField(
                        blank=True,
                        db_index=True,
                        help_text="end date",
                        null=True,
                        verbose_name="end date",
                    ),
                ),
                (
                    "remark",
                    models.CharField(
                        blank=True, help_text="remark", null=True, verbose_name="remark"
                    ),
                ),
                (
                    "criticality",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        editable=False,
                        max_digits=20,
                        null=True,
                        verbose_name="criticality",
                    ),
                ),
                (
                    "delay",
                    models.DurationField(
                        blank=True, editable=False, null=True, verbose_name="delay"
                    ),
                ),
                (
                    "plan",
                    models.JSONField(
                        blank=True, default=dict, editable=False, null=True
                    ),
                ),
                (
                    "batch",
                    models.CharField(
                        blank=True,
                        db_index=True,
                        help_text="MTO batch name",
                        null=True,
                        verbose_name="batch",
                    ),
                ),
                (
                    "due",
                    models.DateTimeField(
                        blank=True,
                        editable=False,
                        help_text="Due date of the demand/forecast",
                        null=True,
                        verbose_name="due",
                    ),
                ),
                (
                    "name",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="name"
                    ),
                ),
                (
                    "demand",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.CASCADE,
                        to="input.demand",
                        verbose_name="demand",
                    ),
                ),
                (
                    "destination",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="destinations",
                        to="input.location",
                        verbose_name="destination",
                    ),
                ),
                (
                    "item",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.CASCADE,
                        to="input.item",
                        verbose_name="item",
                    ),
                ),
                (
                    "location",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.CASCADE,
                        to="input.location",
                        verbose_name="location",
                    ),
                ),
                (
                    "operation",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.CASCADE,
                        to="input.operation",
                        verbose_name="operation",
                    ),
                ),
                (
                    "origin",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="origins",
                        to="input.location",
                        verbose_name="origin",
                    ),
                ),
                (
                    "owner",
                    models.ForeignKey(
                        blank=True,
                        help_text="Hierarchical parent",
                        null=True,
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="xchildren",
                        to="input.operationplan",
                        verbose_name="owner",
                    ),
                ),
            ],
            options={
                "verbose_name": "operationplan",
                "verbose_name_plural": "operationplans",
                "db_table": "operationplan",
                "ordering": ["reference"],
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="DeliveryOrder",
            fields=[],
            options={
                "verbose_name": "delivery order",
                "verbose_name_plural": "delivery orders",
                "proxy": True,
                "indexes": [],
                "constraints": [],
            },
            bases=("input.operationplan",),
        ),
        migrations.CreateModel(
            name="DistributionOrder",
            fields=[],
            options={
                "verbose_name": "distribution order",
                "verbose_name_plural": "distribution orders",
                "proxy": True,
                "indexes": [],
                "constraints": [],
            },
            bases=("input.operationplan",),
        ),
        migrations.CreateModel(
            name="ManufacturingOrder",
            fields=[],
            options={
                "verbose_name": "manufacturing order",
                "verbose_name_plural": "manufacturing orders",
                "proxy": True,
                "indexes": [],
                "constraints": [],
            },
            bases=("input.operationplan",),
        ),
        migrations.CreateModel(
            name="PurchaseOrder",
            fields=[],
            options={
                "verbose_name": "purchase order",
                "verbose_name_plural": "purchase orders",
                "proxy": True,
                "indexes": [],
                "constraints": [],
            },
            bases=("input.operationplan",),
        ),
        migrations.CreateModel(
            name="WorkOrder",
            fields=[],
            options={
                "verbose_name": "work order",
                "verbose_name_plural": "work orders",
                "proxy": True,
                "indexes": [],
                "constraints": [],
            },
            bases=("input.operationplan",),
        ),
        migrations.CreateModel(
            name="OperationPlanMaterial",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "id",
                    models.AutoField(
                        primary_key=True, serialize=False, verbose_name="identifier"
                    ),
                ),
                (
                    "quantity",
                    models.DecimalField(
                        decimal_places=8, max_digits=20, verbose_name="quantity"
                    ),
                ),
                ("flowdate", models.DateTimeField(db_index=True, verbose_name="date")),
                (
                    "onhand",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        max_digits=20,
                        null=True,
                        verbose_name="onhand",
                    ),
                ),
                (
                    "minimum",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        max_digits=20,
                        null=True,
                        verbose_name="minimum",
                    ),
                ),
                (
                    "periodofcover",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        max_digits=20,
                        null=True,
                        verbose_name="period of cover",
                    ),
                ),
                (
                    "item",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="operationplanmaterials",
                        to="input.item",
                        verbose_name="item",
                    ),
                ),
                (
                    "location",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="operationplanmaterials",
                        to="input.location",
                        verbose_name="location",
                    ),
                ),
                (
                    "operationplan",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="materials",
                        to="input.operationplan",
                        verbose_name="reference",
                    ),
                ),
            ],
            options={
                "verbose_name": "inventory detail",
                "verbose_name_plural": "inventory detail",
                "db_table": "operationplanmaterial",
                "ordering": ["item", "location", "flowdate"],
            },
            bases=(
                models.Model,
                freppledb.input.models.operationplan.OperationPlanRelatedMixin,
            ),
        ),
        migrations.CreateModel(
            name="Resource",
            fields=[
                (
                    "lft",
                    models.PositiveIntegerField(
                        blank=True, db_index=True, editable=False, null=True
                    ),
                ),
                (
                    "rght",
                    models.PositiveIntegerField(blank=True, editable=False, null=True),
                ),
                (
                    "lvl",
                    models.PositiveIntegerField(blank=True, editable=False, null=True),
                ),
                (
                    "name",
                    models.CharField(
                        help_text="Unique identifier",
                        primary_key=True,
                        serialize=False,
                        verbose_name="name",
                    ),
                ),
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "description",
                    models.CharField(blank=True, null=True, verbose_name="description"),
                ),
                (
                    "category",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="category"
                    ),
                ),
                (
                    "subcategory",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="subcategory"
                    ),
                ),
                (
                    "type",
                    models.CharField(
                        blank=True,
                        choices=[
                            ("default", "default"),
                            ("buckets", "buckets"),
                            ("buckets_day", "buckets_day"),
                            ("buckets_week", "buckets_week"),
                            ("buckets_month", "buckets_month"),
                            ("infinite", "infinite"),
                        ],
                        default="default",
                        null=True,
                        verbose_name="type",
                    ),
                ),
                (
                    "constrained",
                    models.BooleanField(
                        blank=True,
                        help_text="controls whether or not this resource is planned in finite capacity mode",
                        null=True,
                        verbose_name="constrained",
                    ),
                ),
                (
                    "maximum",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        default="1.00",
                        help_text="Size of the resource",
                        max_digits=20,
                        null=True,
                        verbose_name="maximum",
                    ),
                ),
                (
                    "cost",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="Cost for using 1 unit of the resource for 1 hour",
                        max_digits=20,
                        null=True,
                        verbose_name="cost",
                    ),
                ),
                (
                    "maxearly",
                    models.DurationField(
                        blank=True,
                        help_text="Time window before the ask date where we look for available capacity",
                        null=True,
                        verbose_name="max early",
                    ),
                ),
                (
                    "setup",
                    models.CharField(
                        blank=True,
                        help_text="Setup of the resource at the start of the plan",
                        null=True,
                        verbose_name="setup",
                    ),
                ),
                (
                    "efficiency",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="Efficiency percentage.  Operations will take longer on resources with efficiency less than 100%.",
                        max_digits=20,
                        null=True,
                        verbose_name="efficiency %",
                    ),
                ),
                (
                    "available",
                    models.ForeignKey(
                        blank=True,
                        help_text="Calendar defining the working hours and holidays",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to="input.calendar",
                        verbose_name="available",
                    ),
                ),
                (
                    "efficiency_calendar",
                    models.ForeignKey(
                        blank=True,
                        help_text="Calendar defining the efficiency percentage varying over time",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to="input.calendar",
                        verbose_name="efficiency % calendar",
                    ),
                ),
                (
                    "location",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.CASCADE,
                        to="input.location",
                        verbose_name="location",
                    ),
                ),
                (
                    "maximum_calendar",
                    models.ForeignKey(
                        blank=True,
                        help_text="Calendar defining the resource size varying over time",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to="input.calendar",
                        verbose_name="maximum calendar",
                    ),
                ),
                (
                    "owner",
                    models.ForeignKey(
                        blank=True,
                        help_text="Hierarchical parent",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="xchildren",
                        to="input.resource",
                        verbose_name="owner",
                    ),
                ),
                (
                    "setupmatrix",
                    models.ForeignKey(
                        blank=True,
                        help_text="Setup matrix defining the conversion time and cost",
                        null=True,
                        on_delete=django.db.models.deletion.CASCADE,
                        to="input.setupmatrix",
                        verbose_name="setup matrix",
                    ),
                ),
            ],
            options={
                "verbose_name": "resource",
                "verbose_name_plural": "resources",
                "db_table": "resource",
                "ordering": ["name"],
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="OperationPlanResource",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "id",
                    models.AutoField(
                        primary_key=True, serialize=False, verbose_name="identifier"
                    ),
                ),
                (
                    "quantity",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        default=1.0,
                        max_digits=20,
                        null=True,
                        verbose_name="quantity",
                    ),
                ),
                (
                    "setup",
                    models.CharField(blank=True, null=True, verbose_name="setup"),
                ),
                (
                    "operationplan",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="resources",
                        to="input.operationplan",
                        verbose_name="reference",
                    ),
                ),
                (
                    "resource",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="operationplanresources",
                        to="input.resource",
                        verbose_name="resource",
                    ),
                ),
            ],
            options={
                "verbose_name": "resource detail",
                "verbose_name_plural": "resource detail",
                "db_table": "operationplanresource",
                "ordering": ["resource", "operationplan"],
            },
            bases=(
                models.Model,
                freppledb.input.models.operationplan.OperationPlanRelatedMixin,
            ),
        ),
        migrations.CreateModel(
            name="ItemDistribution",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "id",
                    models.AutoField(
                        primary_key=True, serialize=False, verbose_name="identifier"
                    ),
                ),
                (
                    "leadtime",
                    models.DurationField(
                        blank=True,
                        help_text="Transport lead time",
                        null=True,
                        verbose_name="lead time",
                    ),
                ),
                (
                    "sizeminimum",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        default="1.0",
                        help_text="A minimum shipping quantity",
                        max_digits=20,
                        null=True,
                        verbose_name="size minimum",
                    ),
                ),
                (
                    "sizemultiple",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="A multiple shipping quantity",
                        max_digits=20,
                        null=True,
                        verbose_name="size multiple",
                    ),
                ),
                (
                    "sizemaximum",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="A maximum shipping quantity",
                        max_digits=20,
                        null=True,
                        verbose_name="size maximum",
                    ),
                ),
                (
                    "batchwindow",
                    models.DurationField(
                        blank=True,
                        default=datetime.timedelta(days=7),
                        help_text="Proposed distribution orders within this window will be grouped together",
                        null=True,
                        verbose_name="batching window",
                    ),
                ),
                (
                    "cost",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="Shipping cost per unit",
                        max_digits=20,
                        null=True,
                        verbose_name="cost",
                    ),
                ),
                (
                    "priority",
                    models.IntegerField(
                        blank=True,
                        default=1,
                        help_text="Priority among all alternates",
                        null=True,
                        verbose_name="priority",
                    ),
                ),
                (
                    "effective_start",
                    models.DateTimeField(
                        blank=True,
                        default=datetime.datetime(1971, 1, 1, 0, 0),
                        help_text="Validity start date",
                        null=True,
                        verbose_name="effective start",
                    ),
                ),
                (
                    "effective_end",
                    models.DateTimeField(
                        blank=True,
                        default=datetime.datetime(2100, 12, 31, 0, 0),
                        help_text="Validity end date",
                        null=True,
                        verbose_name="effective end",
                    ),
                ),
                (
                    "resource_qty",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        default="1.0",
                        help_text="Resource capacity consumed per distributed unit",
                        max_digits=20,
                        null=True,
                        verbose_name="resource quantity",
                    ),
                ),
                (
                    "fence",
                    models.DurationField(
                        blank=True,
                        help_text="Frozen fence for creating new shipments",
                        null=True,
                        verbose_name="fence",
                    ),
                ),
                (
                    "item",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="distributions",
                        to="input.item",
                        verbose_name="item",
                    ),
                ),
                (
                    "location",
                    models.ForeignKey(
                        help_text="Destination location to be replenished",
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="itemdistributions_destination",
                        to="input.location",
                        verbose_name="location",
                    ),
                ),
                (
                    "origin",
                    models.ForeignKey(
                        help_text="Source location shipping the item",
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="itemdistributions_origin",
                        to="input.location",
                        verbose_name="origin",
                    ),
                ),
                (
                    "resource",
                    models.ForeignKey(
                        blank=True,
                        help_text="Resource to model the distribution capacity",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="itemdistributions",
                        to="input.resource",
                        verbose_name="resource",
                    ),
                ),
            ],
            options={
                "verbose_name": "item distribution",
                "verbose_name_plural": "item distributions",
                "db_table": "itemdistribution",
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="SetupRule",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "id",
                    models.AutoField(
                        primary_key=True, serialize=False, verbose_name="identifier"
                    ),
                ),
                ("priority", models.IntegerField(verbose_name="priority")),
                (
                    "fromsetup",
                    models.CharField(
                        blank=True,
                        help_text="Name of the old setup (wildcard characters are supported)",
                        null=True,
                        verbose_name="from setup",
                    ),
                ),
                (
                    "tosetup",
                    models.CharField(
                        blank=True,
                        help_text="Name of the new setup (wildcard characters are supported)",
                        null=True,
                        verbose_name="to setup",
                    ),
                ),
                (
                    "duration",
                    models.DurationField(
                        blank=True,
                        help_text="Duration of the changeover",
                        null=True,
                        verbose_name="duration",
                    ),
                ),
                (
                    "cost",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="Cost of the conversion",
                        max_digits=20,
                        null=True,
                        verbose_name="cost",
                    ),
                ),
                (
                    "resource",
                    models.ForeignKey(
                        blank=True,
                        help_text="Extra resource used during this changeover",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="setuprules",
                        to="input.resource",
                        verbose_name="resource",
                    ),
                ),
                (
                    "setupmatrix",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="rules",
                        to="input.setupmatrix",
                        verbose_name="setup matrix",
                    ),
                ),
            ],
            options={
                "verbose_name": "setup matrix rule",
                "verbose_name_plural": "setup matrix rules",
                "db_table": "setuprule",
                "ordering": ["priority"],
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="ResourceSkill",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "id",
                    models.AutoField(
                        primary_key=True, serialize=False, verbose_name="identifier"
                    ),
                ),
                (
                    "effective_start",
                    models.DateTimeField(
                        blank=True,
                        help_text="Validity start date",
                        null=True,
                        verbose_name="effective start",
                    ),
                ),
                (
                    "effective_end",
                    models.DateTimeField(
                        blank=True,
                        help_text="Validity end date",
                        null=True,
                        verbose_name="effective end",
                    ),
                ),
                (
                    "priority",
                    models.IntegerField(
                        blank=True,
                        default=1,
                        help_text="Priority of this skill in a group of alternates",
                        null=True,
                        verbose_name="priority",
                    ),
                ),
                (
                    "resource",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="skills",
                        to="input.resource",
                        verbose_name="resource",
                    ),
                ),
                (
                    "skill",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="resources",
                        to="input.skill",
                        verbose_name="skill",
                    ),
                ),
            ],
            options={
                "verbose_name": "resource skill",
                "verbose_name_plural": "resource skills",
                "db_table": "resourceskill",
                "ordering": ["resource", "skill"],
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="OperationResource",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "id",
                    models.AutoField(
                        primary_key=True, serialize=False, verbose_name="identifier"
                    ),
                ),
                (
                    "quantity",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        default="1.00",
                        help_text="Required quantity of the resource",
                        max_digits=20,
                        null=True,
                        verbose_name="quantity",
                    ),
                ),
                (
                    "quantity_fixed",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="Constant part of the capacity consumption (bucketized resources only)",
                        max_digits=20,
                        null=True,
                        verbose_name="quantity fixed",
                    ),
                ),
                (
                    "effective_start",
                    models.DateTimeField(
                        blank=True,
                        default=datetime.datetime(1971, 1, 1, 0, 0),
                        help_text="Validity start date",
                        null=True,
                        verbose_name="effective start",
                    ),
                ),
                (
                    "effective_end",
                    models.DateTimeField(
                        blank=True,
                        default=datetime.datetime(2100, 12, 31, 0, 0),
                        help_text="Validity end date",
                        null=True,
                        verbose_name="effective end",
                    ),
                ),
                (
                    "name",
                    models.CharField(
                        blank=True,
                        help_text="Name of this operation resource to identify alternates",
                        null=True,
                        verbose_name="name",
                    ),
                ),
                (
                    "priority",
                    models.IntegerField(
                        blank=True,
                        default=1,
                        help_text="Priority of this operation resource in a group of alternates",
                        null=True,
                        verbose_name="priority",
                    ),
                ),
                (
                    "setup",
                    models.CharField(
                        blank=True,
                        help_text="Setup required on the resource for this operation",
                        null=True,
                        verbose_name="setup",
                    ),
                ),
                (
                    "search",
                    models.CharField(
                        blank=True,
                        choices=[
                            ("PRIORITY", "priority"),
                            ("MINCOST", "minimum cost"),
                            ("MINPENALTY", "minimum penalty"),
                            ("MINCOSTPENALTY", "minimum cost plus penalty"),
                        ],
                        help_text="Method to select preferred alternate",
                        null=True,
                        verbose_name="search mode",
                    ),
                ),
                (
                    "operation",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="operationresources",
                        to="input.operation",
                        verbose_name="operation",
                    ),
                ),
                (
                    "resource",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="operationresources",
                        to="input.resource",
                        verbose_name="resource",
                    ),
                ),
                (
                    "skill",
                    models.ForeignKey(
                        blank=True,
                        help_text="Required skill to perform the operation",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="operationresources",
                        to="input.skill",
                        verbose_name="skill",
                    ),
                ),
            ],
            options={
                "verbose_name": "operation resource",
                "verbose_name_plural": "operation resources",
                "db_table": "operationresource",
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="Supplier",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "name",
                    models.CharField(
                        help_text="Unique identifier",
                        primary_key=True,
                        serialize=False,
                        verbose_name="name",
                    ),
                ),
                (
                    "description",
                    models.CharField(blank=True, null=True, verbose_name="description"),
                ),
                (
                    "category",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="category"
                    ),
                ),
                (
                    "subcategory",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="subcategory"
                    ),
                ),
                (
                    "available",
                    models.ForeignKey(
                        blank=True,
                        help_text="Calendar defining the working hours and holidays",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        to="input.calendar",
                        verbose_name="available",
                    ),
                ),
            ],
            options={
                "verbose_name": "supplier",
                "verbose_name_plural": "suppliers",
                "db_table": "supplier",
                "ordering": ["name"],
                "abstract": False,
            },
        ),
        migrations.AddField(
            model_name="operationplan",
            name="supplier",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.CASCADE,
                to="input.supplier",
                verbose_name="supplier",
            ),
        ),
        migrations.CreateModel(
            name="ItemSupplier",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "id",
                    models.AutoField(
                        primary_key=True, serialize=False, verbose_name="identifier"
                    ),
                ),
                (
                    "leadtime",
                    models.DurationField(
                        blank=True,
                        help_text="Purchasing lead time",
                        null=True,
                        verbose_name="lead time",
                    ),
                ),
                (
                    "extra_safety_leadtime",
                    models.DurationField(
                        blank=True,
                        help_text="soft safety lead time",
                        null=True,
                        verbose_name="soft safety lead time",
                    ),
                ),
                (
                    "hard_safety_leadtime",
                    models.DurationField(
                        blank=True,
                        help_text="hard safety lead time",
                        null=True,
                        verbose_name="hard safety lead time",
                    ),
                ),
                (
                    "sizeminimum",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        default="1.0",
                        help_text="A minimum purchasing quantity",
                        max_digits=20,
                        null=True,
                        verbose_name="size minimum",
                    ),
                ),
                (
                    "sizemultiple",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="A multiple purchasing quantity",
                        max_digits=20,
                        null=True,
                        verbose_name="size multiple",
                    ),
                ),
                (
                    "sizemaximum",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="A maximum purchasing quantity",
                        max_digits=20,
                        null=True,
                        verbose_name="size maximum",
                    ),
                ),
                (
                    "batchwindow",
                    models.DurationField(
                        blank=True,
                        default=datetime.timedelta(days=7),
                        help_text="Proposed purchase orders within this window will be grouped together",
                        null=True,
                        verbose_name="batching window",
                    ),
                ),
                (
                    "cost",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        help_text="Purchasing cost per unit",
                        max_digits=20,
                        null=True,
                        verbose_name="cost",
                    ),
                ),
                (
                    "priority",
                    models.IntegerField(
                        blank=True,
                        default=1,
                        help_text="Priority among all alternates",
                        null=True,
                        verbose_name="priority",
                    ),
                ),
                (
                    "effective_start",
                    models.DateTimeField(
                        blank=True,
                        default=datetime.datetime(1971, 1, 1, 0, 0),
                        help_text="Validity start date",
                        null=True,
                        verbose_name="effective start",
                    ),
                ),
                (
                    "effective_end",
                    models.DateTimeField(
                        blank=True,
                        default=datetime.datetime(2100, 12, 31, 0, 0),
                        help_text="Validity end date",
                        null=True,
                        verbose_name="effective end",
                    ),
                ),
                (
                    "resource_qty",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        default="1.0",
                        help_text="Resource capacity consumed per purchased unit",
                        max_digits=20,
                        null=True,
                        verbose_name="resource quantity",
                    ),
                ),
                (
                    "fence",
                    models.DurationField(
                        blank=True,
                        help_text="Frozen fence for creating new procurements",
                        null=True,
                        verbose_name="fence",
                    ),
                ),
                (
                    "item",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="itemsuppliers",
                        to="input.item",
                        verbose_name="item",
                    ),
                ),
                (
                    "location",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="itemsuppliers",
                        to="input.location",
                        verbose_name="location",
                    ),
                ),
                (
                    "resource",
                    models.ForeignKey(
                        blank=True,
                        help_text="Resource to model the supplier capacity",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="itemsuppliers",
                        to="input.resource",
                        verbose_name="resource",
                    ),
                ),
                (
                    "supplier",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="suppliers",
                        to="input.supplier",
                        verbose_name="supplier",
                    ),
                ),
            ],
            options={
                "verbose_name": "item supplier",
                "verbose_name_plural": "item suppliers",
                "db_table": "itemsupplier",
                "abstract": False,
            },
        ),
        migrations.CreateModel(
            name="CalendarBucket",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "id",
                    models.AutoField(
                        primary_key=True, serialize=False, verbose_name="identifier"
                    ),
                ),
                (
                    "startdate",
                    models.DateTimeField(
                        blank=True,
                        default=datetime.datetime(1971, 1, 1, 0, 0),
                        null=True,
                        verbose_name="start date",
                    ),
                ),
                (
                    "enddate",
                    models.DateTimeField(
                        blank=True,
                        default=datetime.datetime(2100, 12, 31, 0, 0),
                        null=True,
                        verbose_name="end date",
                    ),
                ),
                (
                    "value",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        default="0.00",
                        max_digits=20,
                        verbose_name="value",
                    ),
                ),
                (
                    "priority",
                    models.IntegerField(
                        blank=True, default=0, null=True, verbose_name="priority"
                    ),
                ),
                (
                    "monday",
                    models.BooleanField(
                        blank=True, default=True, verbose_name="Monday"
                    ),
                ),
                (
                    "tuesday",
                    models.BooleanField(
                        blank=True, default=True, verbose_name="Tuesday"
                    ),
                ),
                (
                    "wednesday",
                    models.BooleanField(
                        blank=True, default=True, verbose_name="Wednesday"
                    ),
                ),
                (
                    "thursday",
                    models.BooleanField(
                        blank=True, default=True, verbose_name="Thursday"
                    ),
                ),
                (
                    "friday",
                    models.BooleanField(
                        blank=True, default=True, verbose_name="Friday"
                    ),
                ),
                (
                    "saturday",
                    models.BooleanField(
                        blank=True, default=True, verbose_name="Saturday"
                    ),
                ),
                (
                    "sunday",
                    models.BooleanField(
                        blank=True, default=True, verbose_name="Sunday"
                    ),
                ),
                (
                    "starttime",
                    models.TimeField(
                        blank=True,
                        default=datetime.time(0, 0),
                        null=True,
                        verbose_name="start time",
                    ),
                ),
                (
                    "endtime",
                    models.TimeField(
                        blank=True,
                        default=datetime.time(23, 59, 59),
                        null=True,
                        verbose_name="end time",
                    ),
                ),
                (
                    "calendar",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="buckets",
                        to="input.calendar",
                        verbose_name="calendar",
                    ),
                ),
            ],
            options={
                "verbose_name": "calendar bucket",
                "verbose_name_plural": "calendar buckets",
                "db_table": "calendarbucket",
                "ordering": ["calendar", "id"],
                "abstract": False,
                "unique_together": {("calendar", "startdate", "enddate", "priority")},
            },
        ),
        migrations.CreateModel(
            name="Buffer",
            fields=[
                (
                    "source",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="source"
                    ),
                ),
                (
                    "lastmodified",
                    models.DateTimeField(
                        db_index=True,
                        default=django.utils.timezone.now,
                        editable=False,
                        verbose_name="last modified",
                    ),
                ),
                (
                    "id",
                    models.AutoField(
                        primary_key=True, serialize=False, verbose_name="identifier"
                    ),
                ),
                (
                    "description",
                    models.CharField(blank=True, null=True, verbose_name="description"),
                ),
                (
                    "category",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="category"
                    ),
                ),
                (
                    "subcategory",
                    models.CharField(
                        blank=True, db_index=True, null=True, verbose_name="subcategory"
                    ),
                ),
                (
                    "type",
                    models.CharField(
                        blank=True,
                        choices=[("default", "default"), ("infinite", "infinite")],
                        default="default",
                        null=True,
                        verbose_name="type",
                    ),
                ),
                (
                    "batch",
                    models.CharField(
                        blank=True, default="", null=True, verbose_name="batch"
                    ),
                ),
                (
                    "onhand",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        default="0.00",
                        help_text="current inventory",
                        max_digits=20,
                        null=True,
                        verbose_name="onhand",
                    ),
                ),
                (
                    "minimum",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        default="0.00",
                        help_text="safety stock",
                        max_digits=20,
                        null=True,
                        verbose_name="minimum",
                    ),
                ),
                (
                    "min_interval",
                    models.DurationField(
                        blank=True,
                        help_text="Batching window for grouping replenishments in batches",
                        null=True,
                        verbose_name="min_interval",
                    ),
                ),
                (
                    "maximum",
                    models.DecimalField(
                        blank=True,
                        decimal_places=8,
                        default="0.00",
                        help_text="maximum stock",
                        max_digits=20,
                        null=True,
                        verbose_name="maximum",
                    ),
                ),
                (
                    "maximum_calendar",
                    models.ForeignKey(
                        blank=True,
                        help_text="Calendar storing a time-dependent maximum stock profile",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="buffermaxima",
                        to="input.calendar",
                        verbose_name="maximum calendar",
                    ),
                ),
                (
                    "minimum_calendar",
                    models.ForeignKey(
                        blank=True,
                        help_text="Calendar storing a time-dependent safety stock profile",
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="bufferminima",
                        to="input.calendar",
                        verbose_name="minimum calendar",
                    ),
                ),
                (
                    "item",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        to="input.item",
                        verbose_name="item",
                    ),
                ),
                (
                    "location",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        to="input.location",
                        verbose_name="location",
                    ),
                ),
            ],
            options={
                "verbose_name": "buffer",
                "verbose_name_plural": "buffers",
                "db_table": "buffer",
                "ordering": ["item", "location", "batch"],
                "abstract": False,
                "unique_together": {("item", "location", "batch")},
            },
        ),
        migrations.AddIndex(
            model_name="demand",
            index=models.Index(
                fields=["item", "location", "customer", "due"], name="demand_sorted"
            ),
        ),
        migrations.AlterUniqueTogether(
            name="operationdependency",
            unique_together={("operation", "blockedby")},
        ),
        migrations.AlterUniqueTogether(
            name="operationmaterial",
            unique_together={("operation", "item", "effective_start")},
        ),
        migrations.AddIndex(
            model_name="operationplanmaterial",
            index=models.Index(fields=["item", "location"], name="opplanmat_itemloc"),
        ),
        migrations.AlterUniqueTogether(
            name="operationplanresource",
            unique_together={("resource", "operationplan")},
        ),
        migrations.AlterUniqueTogether(
            name="itemdistribution",
            unique_together={("item", "location", "origin", "effective_start")},
        ),
        migrations.AlterUniqueTogether(
            name="setuprule",
            unique_together={("setupmatrix", "priority")},
        ),
        migrations.AlterUniqueTogether(
            name="resourceskill",
            unique_together={("resource", "skill")},
        ),
        migrations.AlterUniqueTogether(
            name="operationresource",
            unique_together={("operation", "resource", "effective_start")},
        ),
        migrations.AddConstraint(
            model_name="itemsupplier",
            constraint=models.UniqueConstraint(
                condition=models.Q(("location__isnull", True)),
                fields=("item", "supplier", "effective_start"),
                name="itemsupplier_partial2",
            ),
        ),
        migrations.AlterUniqueTogether(
            name="itemsupplier",
            unique_together={("item", "location", "supplier", "effective_start")},
        ),
        migrations.RunSQL(
            """
            alter sequence operationplanmaterial_id_seq cycle;
            alter sequence operationplanresource_id_seq cycle;
            """,
        ),
        migrations.RunSQL("""
            alter table buffer alter column batch set default '';
            alter table calendarbucket alter column startdate set default '1971-01-01'::timestamp;
            alter table calendarbucket alter column enddate set default '2100-12-31'::timestamp;
            alter table calendarbucket alter column priority set default 0;
            alter table operationmaterial alter column effective_start set default '1971-01-01'::timestamp;
            alter table operationresource alter column effective_start set default '1971-01-01'::timestamp;
            alter table itemsupplier alter column effective_start set default '1971-01-01'::timestamp;
            alter table itemdistribution alter column effective_start set default '1971-01-01'::timestamp;
            """),
        migrations.RunSQL(sql="""
            alter table buffer alter column lastmodified set default now();
            alter table calendar alter column lastmodified set default now();
            alter table calendarbucket alter column lastmodified set default now();
            alter table common_bucket alter column lastmodified set default now();
            alter table common_bucketdetail alter column lastmodified set default now();
            alter table common_comment alter column lastmodified set default now();
            alter table common_parameter alter column lastmodified set default now();
            alter table common_user alter column lastmodified set default now();
            alter table customer alter column lastmodified set default now();
            alter table demand alter column lastmodified set default now();
            alter table item alter column lastmodified set default now();
            alter table itemdistribution alter column lastmodified set default now();
            alter table itemsupplier alter column lastmodified set default now();
            alter table location alter column lastmodified set default now();
            alter table operation alter column lastmodified set default now();
            alter table operationmaterial alter column lastmodified set default now();
            alter table operationplan alter column lastmodified set default now();
            alter table operationplanmaterial alter column lastmodified set default now();
            alter table operationplanresource alter column lastmodified set default now();
            alter table operationresource alter column lastmodified set default now();
            alter table resource alter column lastmodified set default now();
            alter table resourceskill alter column lastmodified set default now();
            alter table setupmatrix alter column lastmodified set default now();
            alter table setuprule alter column lastmodified set default now();
            alter table skill alter column lastmodified set default now();
            alter table operation_dependency alter column lastmodified set default now();
            alter table supplier alter column lastmodified set default now();
            """),
        migrations.RunPython(code=loadParameters),
        migrations.RunPython(code=grant_read_access),
        migrations.RunPython(code=SkipIndexLike),
    ]
