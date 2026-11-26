import { createRouter, createWebHistory } from 'vue-router'
import NotFound from '../views/NotFound.vue'
import { loadAppRoutes } from './apps'
import commonApp from '../apps/common/router.js'

export { NotFound }

/*
 * Route table: the screens of the common app plus the routes every Django
 * app contributes. A URL that no app declares does not exist in the SPA and
 * is answered with a 404 page.
 */
export async function createSpaRouter(store) {
  const configured = (store && (store.spaApps || store.spa_apps)) || []
  const debug = !!(store && store.ui && (store.ui.debug || store.ui.debug_js))
  const appRoutes = await loadAppRoutes(configured, { debug })
  const commonRoutes = (commonApp && (commonApp.routes || (commonApp.default && commonApp.default.routes))) || []
  const commonFallbackRoutes = (commonApp && (commonApp.fallbackRoutes || (commonApp.default && commonApp.default.fallbackRoutes))) || []
  const routes = [
    ...commonRoutes,
    ...appRoutes,
    ...commonFallbackRoutes,
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
  ]
  return createRouter({
    history: createWebHistory(store.base || '/'),
    routes,
  })
}
