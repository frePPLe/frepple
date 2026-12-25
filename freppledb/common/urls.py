# SPDX-FileCopyrightText: 2007-2017 Frepple bv
# SPDX-License-Identifier: MIT

from django.urls import path, re_path
from django.views.generic.base import RedirectView

from freppledb import mode

# Automatically add these URLs when the application is installed
autodiscover = True

if mode == "webserver":
    from . import views, serializers, dashboard
    from freppledb.common.api.router import rest_api_router

    from freppledb.common.api.views import APIIndexView
    from freppledb.common.registration.views import (
        ResetPasswordRequestView,
        PasswordResetConfirmView,
    )

    urlpatterns = [
        re_path(r"^uploads/(.+)$", views.uploads, name="uploads"),
        path("inbox/", views.inbox, name="inbox"),
        path("follow/", views.follow, name="follow"),
        path("", views.cockpit, name="cockpit"),
        path("preferences/", views.preferences, name="preferences"),
        path("horizon/", views.horizon, name="horizon"),
        path("settings/", views.userSettings),
        re_path(
            r"^widget/(.+)/",
            dashboard.Dashboard.dispatch,
            name="dashboard",
        ),
        # Model list reports, which override standard admin screens
        path("data/login/", views.login),
        path(
            "data/auth/group/",
            views.GroupList.as_view(),
            name="auth_group_changelist",
        ),
        path(
            "data/common/user/",
            views.UserList.as_view(),
            name="common_user_changelist",
        ),
        path(
            "data/common/follower/",
            views.FollowerList.as_view(),
            name="common_follower_changelist",
        ),
        path(
            "data/common/bucket/",
            views.BucketList.as_view(),
            name="common_bucket_changelist",
        ),
        path(
            "data/common/bucketdetail/",
            views.BucketDetailList.as_view(),
            name="common_bucketdetail_changelist",
        ),
        path(
            "data/common/parameter/",
            views.ParameterList.as_view(),
            name="common_parameter_changelist",
        ),
        path(
            "data/common/attribute/",
            views.AttributeList.as_view(),
            name="common_attribute_changelist",
        ),
        path(
            "data/common/apikey/",
            views.APIKeyList.as_view(),
            name="common_apikey_changelist",
        ),
        path(
            "data/common/comment/",
            views.CommentList.as_view(),
            name="common_comment_changelist",
        ),
        # Special case of the next line for user password changes in the user edit screen
        path(
            "detail/common/user/<path:id>/password/",
            RedirectView.as_view(url="/data/common/user/%(id)s/password/"),
        ),
        # Detail URL for an object, which internally redirects to the view for the last opened tab
        re_path(r"^detail/([^/]+)/([^/]+)/(.+)/$", views.detail),
        path("api/", APIIndexView),
        path("apps/", views.AppsView.as_view(), name="apps"),
        path("about/", views.AboutView, name="about"),
        path("scenarios/", views.ScenarioView, name="scenarios"),
        # Forgotten password
        re_path(
            r"^reset_password_confirm/(?P<uidb64>[0-9A-Za-z]+)-(?P<token>.+)/$",
            PasswordResetConfirmView.as_view(),
            name="reset_password_confirm",
        ),
        path(
            "reset_password/",
            ResetPasswordRequestView.as_view(),
            name="reset_password",
        ),
        # SPA API endpoints (shell-generic only; app payloads live in
        # the owning app's urls.py)
        path("spa/api/bootstrap/", views.bootstrap_view, name="spa_bootstrap"),
        path("spa/api/scenarios/", views.scenarios_view, name="spa_scenarios"),
        path("spa/api/cockpit/", views.cockpit_view, name="spa_cockpit"),
        path(
            "spa/api/cockpit/widget/",
            views.cockpit_widget_view,
            name="spa_cockpit_widget",
        ),
        path("spa/api/apps/", views.apps_view, name="spa_apps"),
        path("spa/api/inbox/", views.inbox_view, name="spa_inbox"),
    ]

    rest_api_router.register(
        "common", "bucket", serializers.BucketAPI, serializers.BucketdetailAPI
    )
    rest_api_router.register(
        "common",
        "bucketdetail",
        serializers.BucketDetailAPI,
        serializers.BucketDetaildetailAPI,
    )
    rest_api_router.register(
        "common",
        "parameter",
        serializers.ParameterAPI,
        serializers.ParameterdetailAPI,
    )
    rest_api_router.register(
        "common",
        "attribute",
        serializers.AttributeAPI,
        serializers.AttributedetailAPI,
    )
    rest_api_router.register(
        "common", "comment", serializers.CommentAPI, serializers.CommentdetailAPI
    )
