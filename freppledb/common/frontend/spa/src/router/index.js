import { createRouter, createWebHistory } from 'vue-router'
import CockpitView from '../views/CockpitView.vue'
import ExecuteView from '../views/ExecuteView.vue'
import ExecuteSqlView from '../views/ExecuteSqlView.vue'
import AppsView from '../views/AppsView.vue'
import InboxView from '../views/InboxView.vue'
import ReportManagerView from '../views/ReportManagerView.vue'
import ReportView from '../views/ReportView.vue'
import NotFound from '../views/NotFound.vue'

/*
 * Route table: the native cockpit dashboard, the execute (launch tasks)
 * screen, plus a catch-all report dispatcher. The report dispatcher fetches
 * ?format=meta and renders the native Vue grid for grid-type reports;
 * anything not migrated yet falls back to a full-page navigation of the
 * existing Django view.
 */
const routes = [
  {
    path: '/',
    name: 'cockpit',
    component: CockpitView,
    meta: { crumb: 'Home' },
  },
  { path: '/execute/', name: 'execute', component: ExecuteView },
  { path: '/executesql/', name: 'executesql', component: ExecuteSqlView },
  { path: '/apps/', name: 'apps', component: AppsView },
  { path: '/inbox/', name: 'inbox', component: InboxView },
  { path: '/reportmanager/:id?', name: 'reportmanager', component: ReportManagerView },
  { path: '/:pathMatch(.*)*', name: 'report', component: ReportView },
]

export { NotFound }

export function createSpaRouter(store) {
  // Breadcrumbs are pushed by each migrated view (which knows the real
  // server-side title once ?format=meta resolves), so no generic afterEach
  // hook is installed here.
  return createRouter({
    history: createWebHistory(store.base || '/spa'),
    routes,
  })
}

export default routes
