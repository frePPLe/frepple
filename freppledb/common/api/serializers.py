# SPDX-FileCopyrightText: 2015-2017 frePPLe bv
# SPDX-License-Identifier: MIT

from rest_framework.serializers import ModelSerializer as DefaultModelSerializer
from rest_framework.validators import UniqueValidator, UniqueTogetherValidator

from freppledb.boot import getAttributes


def getAttributeAPIFilterDefinition(cls):
    flt = {}
    for fld in getAttributes(cls):
        if fld[2] in (
            "number",
            "integer",
            "date",
            "datetime",
            "duration",
            "time",
        ):
            flt[fld[0]] = ["exact", "in", "gt", "gte", "lt", "lte"]
        elif fld[2] == "string":
            flt[fld[0]] = ["exact", "in", "contains"]
        elif fld[2] == "boolean":
            flt[fld[0]] = [
                "exact",
            ]
    return flt


def getAttributeAPIFields(cls):
    return tuple(i[0] for i in getAttributes(cls))


def getAttributeAPIReadOnlyFields(cls):
    return tuple(i[0] for i in getAttributes(cls) if not i[3])
