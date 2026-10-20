import CockpitView from './views/CockpitView.vue'
import AppsView from './views/AppsView.vue'
import InboxView from './views/InboxView.vue'
export const routes = [
  { path: '/', name: 'cockpit', component: CockpitView, meta: { app: 'common', crumb: 'Home' } },
  { path: '/apps/', name: 'apps', component: AppsView, meta: { app: 'common' } },
  { path: '/inbox/', name: 'inbox', component: InboxView, meta: { app: 'common' } },
]
export const contextPath = '/spa/api/common/context/'
export default { app: 'common', routes, contextPath }
