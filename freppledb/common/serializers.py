# SPDX-FileCopyrightText: 2015 Frepple bv
# SPDX-License-Identifier: MIT

from django_bulk_drf import BulkModelSerializer
from rest_framework import serializers

from freppledb.common.api.filters import FilterSet
from freppledb.common.api.serializers import (
    getAttributeAPIFields,
    getAttributeAPIReadOnlyFields,
)
from freppledb.common.api.views import (
    frePPleBulkModelViewSet,
    frePPleRetrieveUpdateDestroyAPIView,
)

from . import models


class BucketFilter(FilterSet):
    class Meta:
        model = models.Bucket
        fields = {
            "name": ["exact", "in", "contains"],
            "description": ["exact", "contains"],
            "level": ["exact", "in", "gt", "gte", "lt", "lte"],
            "source": ["exact", "in"],
            "lastmodified": ["exact", "in", "gt", "gte", "lt", "lte"],
        }


class BucketSerializer(BulkModelSerializer):
    class Meta:
        model = models.Bucket
        fields = (
            "name",
            "description",
            "level",
            "source",
            "lastmodified",
        ) + getAttributeAPIFields(models.Bucket)
        read_only_fields = ("lastmodified",) + getAttributeAPIReadOnlyFields(
            models.Bucket
        )


class BucketAPI(frePPleBulkModelViewSet):
    def get_queryset(self):
        return models.Bucket.objects.using(self.request.database).all()

    serializer_class = BucketSerializer
    filterset_class = BucketFilter

    unique_fields = ["name"]


class BucketDetailFilter(FilterSet):
    class Meta:
        model = models.BucketDetail
        fields = {
            "bucket": ["exact", "in"],
            "name": ["exact", "in", "contains"],
            "startdate": ["exact", "in", "gt", "gte", "lt", "lte"],
            "enddate": ["exact", "in", "gt", "gte", "lt", "lte"],
            "source": ["exact", "in"],
            "lastmodified": ["exact", "in", "gt", "gte", "lt", "lte"],
        }


class BucketdetailAPI(frePPleRetrieveUpdateDestroyAPIView):
    def get_queryset(self):
        return models.Bucket.objects.using(self.request.database).all()

    serializer_class = BucketSerializer
    filterset_class = BucketFilter


class BucketDetailSerializer(BulkModelSerializer):
    class Meta:
        model = models.BucketDetail
        fields = (
            "bucket",
            "name",
            "startdate",
            "enddate",
            "source",
            "lastmodified",
        ) + getAttributeAPIFields(models.BucketDetail)
        read_only_fields = ("lastmodified",) + getAttributeAPIReadOnlyFields(
            models.BucketDetail
        )


class BucketDetailAPI(frePPleBulkModelViewSet):
    def get_queryset(self):
        return models.BucketDetail.objects.using(self.request.database).all()

    serializer_class = BucketDetailSerializer
    filterset_class = BucketDetailFilter


class BucketDetaildetailAPI(frePPleRetrieveUpdateDestroyAPIView):
    def get_queryset(self):
        return models.BucketDetail.objects.using(self.request.database).all()

    serializer_class = BucketDetailSerializer
    filterset_class = BucketDetailFilter


class AttributeFilter(FilterSet):
    class Meta:
        model = models.Attribute
        fields = {
            "model": ["exact", "in"],
            "name": ["exact", "in", "contains"],
            "type": ["exact", "in", "contains"],
            "editable": [
                "exact",
            ],
            "initially_hidden": [
                "exact",
            ],
            "source": ["exact", "in"],
            "lastmodified": ["exact", "in", "gt", "gte", "lt", "lte"],
        }


class AttributeSerializer(BulkModelSerializer):
    def validate_name(self, value):
        models.Attribute.validate_name(value)
        return value

    class Meta:
        model = models.Attribute
        fields = (
            "model",
            "name",
            "label",
            "type",
            "editable",
            "initially_hidden",
            "source",
            "lastmodified",
        )
        read_only_fields = ("lastmodified",)


class AttributeAPI(frePPleBulkModelViewSet):
    def get_queryset(self):
        return models.Attribute.objects.all()

    serializer_class = AttributeSerializer
    filterset_class = AttributeFilter


class AttributedetailAPI(frePPleRetrieveUpdateDestroyAPIView):
    def get_queryset(self):
        return models.Attribute.objects.all()

    serializer_class = AttributeSerializer
    filterset_class = AttributeFilter


class CommentFilter(FilterSet):
    class Meta:
        model = models.Comment
        fields = {
            "id": ["exact", "in", "gt", "gte", "lt", "lte"],
            "object_pk": ["exact", "in", "contains"],
            "comment": ["exact", "contains"],
            "type": ["exact", "in", "contains"],
            "user": ["exact", "gt", "gte", "lt", "lte"],
            "content_type": ["exact", "gt", "gte", "lt", "lte"],
            "lastmodified": ["exact", "in", "gt", "gte", "lt", "lte"],
        }


class CommentSerializer(BulkModelSerializer):
    user = serializers.PrimaryKeyRelatedField(read_only=True)

    class Meta:
        model = models.Comment
        fields = (
            "id",
            "object_pk",
            "comment",
            "lastmodified",
            "content_type",
            "user",
            "type",
        )
        read_only_fields = ("lastmodified",)


class CommentAPI(frePPleBulkModelViewSet):
    def get_queryset(self):
        return models.Comment.objects.using(self.request.database).all()

    serializer_class = CommentSerializer
    filterset_class = CommentFilter

    unique_fields = ["id"]


class CommentdetailAPI(frePPleRetrieveUpdateDestroyAPIView):
    def get_queryset(self):
        return models.Comment.objects.using(self.request.database).all()

    serializer_class = CommentSerializer
    filterset_class = CommentFilter


class ParameterFilter(FilterSet):
    class Meta:
        model = models.Parameter
        fields = {
            "name": ["exact", "in", "contains"],
            "description": ["exact", "contains"],
            "value": ["exact", "in", "contains"],
            "source": ["exact", "in"],
            "lastmodified": ["exact", "in", "gt", "gte", "lt", "lte"],
        }


class ParameterSerializer(BulkModelSerializer):
    class Meta:
        model = models.Parameter
        fields = ("name", "source", "lastmodified", "value", "description")
        read_only_fields = ("lastmodified",)


class ParameterAPI(frePPleBulkModelViewSet):
    def get_queryset(self):
        return models.Parameter.objects.using(self.request.database).all()

    serializer_class = ParameterSerializer
    filterset_class = ParameterFilter

    unique_fields = ["name"]


class ParameterdetailAPI(frePPleRetrieveUpdateDestroyAPIView):
    def get_queryset(self):
        return models.Parameter.objects.using(self.request.database).all()

    serializer_class = ParameterSerializer
    filterset_class = ParameterFilter
