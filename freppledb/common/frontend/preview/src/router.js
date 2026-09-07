import { createRouter, createWebHistory } from 'vue-router'
import DashboardContent from './components/DashboardContent.vue'
import InventoryDetailContent from './components/InventoryDetailContent.vue'
import ForecastEditorContent from './components/ForecastEditorContent.vue'
import GenericContent from './components/GenericContent.vue'
import { setBreadcrumbs } from './store'
import { BASE } from './shellNet'

const routes = [
  { path: '/', component: DashboardContent, meta: { crumb: 'Dashboard' } },
  { path: '/inventory-detail', component: InventoryDetailContent, meta: { crumb: 'Inventory detail' } },
  // Trailing slash is significant (see SHELL_TO_BACKEND): the bundle
  // parses location.pathname for an item argument after /editor/.
  { path: '/forecast/editor/', component: ForecastEditorContent, meta: { crumb: 'Forecast editor' } },
  { path: '/forecast/editor', redirect: '/forecast/editor/' },
  // Any other backend page renders through the generic fragment loader.
  { path: '/:pathMatch(.*)*', component: GenericContent },
]

const router = createRouter({
  history: createWebHistory(BASE),
  routes,
})

function titleFor(route) {
  if (route.meta && route.meta.crumb) return route.meta.crumb
  const segs = route.path.split('/').filter(Boolean)
  const last = segs.length ? segs[segs.length - 1] : 'Home'
  return last.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

router.afterEach((to) => {
  setBreadcrumbs([{ title: titleFor(to), url: to.fullPath }])
})

export default router
