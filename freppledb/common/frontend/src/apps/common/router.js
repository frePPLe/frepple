/*
 * Copyright (C) 2026 by frePPLe bv
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
 */

import CockpitView from './views/CockpitView.vue';
import AppsView from './views/AppsView.vue';
import InboxView from './views/InboxView.vue';
import PreferencesView from './views/PreferencesView.vue';
import DetailView from './views/DetailView.vue';
import UserListView from './views/UserListView.vue';
import CommentListView from './views/CommentListView.vue';
import FollowerListView from './views/FollowerListView.vue';
import LoginView from './views/LoginView.vue';
import ForgotPasswordView from './views/ForgotPasswordView.vue';
import ResetPasswordConfirmView from './views/ResetPasswordConfirmView.vue';
import LegacyPageView from './views/LegacyPageView.vue';
import { GridReportView } from '@spa';

/*
 * Route table of the common app.
 *
 * Every Django report of this app that the SPA renders natively has an
 * explicit route here. A URL that is not listed does not exist in the SPA:
 * the shell answers with a 404 page.
 *
 * The path patterns mirror the Django url patterns of freppledb/common/urls.py
 * (a test asserts that both stay in sync).
 */

// Plain local helper: path, name, report key. No factory props —
// views own their creators via provide/inject.
const grid = (path, name, reportKey) => ({
  path,
  name,
  component: GridReportView,
  meta: { app: 'common', reportKey },
});

export const routes = [
  {
    path: '/',
    name: 'cockpit',
    component: CockpitView,
    meta: { app: 'common', crumb: 'Home' },
  },
  {
    path: '/apps/',
    name: 'apps',
    component: AppsView,
    meta: { app: 'common', crumb: 'apps' },
  },
  {
    path: '/inbox/',
    name: 'inbox',
    component: InboxView,
    meta: { app: 'common', crumb: 'inbox' },
  },
  {
    path: '/preferences/',
    name: 'preferences',
    component: PreferencesView,
    meta: { app: 'common', crumb: 'My preferences' },
  },
  {
    path: '/detail/:app/:model/:id/',
    name: 'detail',
    component: DetailView,
    meta: { app: 'common' },
  },
  {
    path: '/data/login/',
    name: 'login',
    component: LoginView,
    meta: { app: 'common', public: true },
  },
  {
    path: '/reset_password/',
    name: 'reset-password',
    component: ForgotPasswordView,
    meta: { app: 'common', public: true },
  },
  {
    path: '/reset_password_confirm/:uidb64-:token/',
    name: 'reset-password-confirm',
    component: ResetPasswordConfirmView,
    meta: { app: 'common', public: true },
  },

  // Common master data grids. Each view imports its own cell formatters.
  grid(
    '/data/auth/group/',
    'common-group-list',
    'freppledb.common.views.GroupList',
  ),
  grid(
    '/data/common/apikey/',
    'common-apikey-list',
    'freppledb.common.views.APIKeyList',
  ),
  grid(
    '/data/common/attribute/',
    'common-attribute-list',
    'freppledb.common.views.AttributeList',
  ),
  grid(
    '/data/common/bucket/',
    'common-bucket-list',
    'freppledb.common.views.BucketList',
  ),
  grid(
    '/data/common/bucketdetail/',
    'common-bucketdetail-list',
    'freppledb.common.views.BucketDetailList',
  ),
  {
    path: '/data/common/comment/',
    name: 'common-comment-list',
    component: CommentListView,
    meta: { app: 'common', reportKey: 'freppledb.common.views.CommentList' },
  },
  {
    path: '/data/common/follower/',
    name: 'common-follower-list',
    component: FollowerListView,
    meta: { app: 'common', reportKey: 'freppledb.common.views.FollowerList' },
  },
  grid(
    '/data/common/parameter/',
    'common-parameter-list',
    'freppledb.common.views.ParameterList',
  ),
  {
    path: '/data/common/user/',
    name: 'common-user-list',
    component: UserListView,
    meta: { app: 'common', reportKey: 'freppledb.common.views.UserList' },
  },
];

// Legacy Django admin/form pages that are not yet SPA-native. Served inside
// an iframe to preserve Django behavior while keeping SPA shell/navigation.
export const fallbackRoutes = [
  {
    path: '/data/:app/:model/add/',
    name: 'legacy-admin-add',
    component: LegacyPageView,
    meta: { app: 'common', legacy: true },
  },
  {
    path: '/data/:app/:model/:id/change/',
    name: 'legacy-admin-change',
    component: LegacyPageView,
    meta: { app: 'common', legacy: true },
  },
  {
    path: '/data/:app/:model/:id/delete/',
    name: 'legacy-admin-delete',
    component: LegacyPageView,
    meta: { app: 'common', legacy: true },
  },
  {
    path: '/data/:app/:model/:id/history/',
    name: 'legacy-admin-history',
    component: LegacyPageView,
    meta: { app: 'common', legacy: true },
  },
  {
    path: '/data/:app/:model/:id/password/',
    name: 'legacy-admin-password',
    component: LegacyPageView,
    meta: { app: 'common', legacy: true },
  },
  // Generic fallback for any /data/ page not covered by SPA-native routes.
  {
    path: '/data/:pathMatch(.*)*',
    name: 'legacy-data-fallback',
    component: LegacyPageView,
    meta: { app: 'common', legacy: true },
  },
  // Generic fallback for detail pages; render as menuless embedded admin page.
  {
    path: '/detail/:pathMatch(.*)*',
    name: 'legacy-detail-fallback',
    component: LegacyPageView,
    meta: { app: 'common', legacy: true },
  },
];

export const contextPath = '/spa/api/common/context/';
export default { app: 'common', routes, fallbackRoutes, contextPath };
