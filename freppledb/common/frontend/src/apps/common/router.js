import CockpitView from './views/CockpitView.vue'
import AppsView from './views/AppsView.vue'
import InboxView from './views/InboxView.vue'
import PreferencesView from './views/PreferencesView.vue'
import { GridReportView } from '@spa'
import {
  createUserFormatters,
  createCommentFormatters,
  createFollowerFormatters,
} from './formatters.js'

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

const grid = (path, name, reportKey, formatterFactory) => ({
  path,
  name,
  component: GridReportView,
  props: { formatterFactory },
  meta: { app: 'common', reportKey },
})

export const routes = [
  { path: '/', name: 'cockpit', component: CockpitView, meta: { app: 'common', crumb: 'Home' } },
  { path: '/apps/', name: 'apps', component: AppsView, meta: { app: 'common' } },
  { path: '/inbox/', name: 'inbox', component: InboxView, meta: { app: 'common' } },
  { path: '/preferences/', name: 'preferences', component: PreferencesView, meta: { app: 'common' } },

  // Common master data grids.
  grid('/data/auth/group/', 'common-group-list', 'freppledb.common.views.GroupList'),
  grid('/data/common/apikey/', 'common-apikey-list', 'freppledb.common.views.APIKeyList'),
  grid('/data/common/attribute/', 'common-attribute-list', 'freppledb.common.views.AttributeList'),
  grid('/data/common/bucket/', 'common-bucket-list', 'freppledb.common.views.BucketList'),
  grid('/data/common/bucketdetail/', 'common-bucketdetail-list', 'freppledb.common.views.BucketDetailList'),
  grid('/data/common/comment/', 'common-comment-list', 'freppledb.common.views.CommentList', () => createCommentFormatters()),
  grid('/data/common/follower/', 'common-follower-list', 'freppledb.common.views.FollowerList', () => createFollowerFormatters()),
  grid('/data/common/parameter/', 'common-parameter-list', 'freppledb.common.views.ParameterList'),
  grid('/data/common/user/', 'common-user-list', 'freppledb.common.views.UserList', () => createUserFormatters()),
]

export const contextPath = '/spa/api/common/context/'
export default { app: 'common', routes, contextPath }
