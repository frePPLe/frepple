import { createRouter, createWebHistory } from 'vue-router'
import NotFound from '../views/NotFound.vue'
import ServerFallback from '../views/ServerFallback.vue'
import { loadAppRoutes } from './apps'
import commonApp from '../apps/common/router.js'

export { NotFound }

export async function createSpaRouter(store) {
  const appRoutes = await loadAppRoutes()
  const commonRoutes = (commonApp && (commonApp.routes || (commonApp.default && commonApp.default.routes))) || []
  const routes = [
    ...commonRoutes,
    ...appRoutes,
    { path: '/:pathMatch(.*)*', name: 'fallback', component: ServerFallback },
  ]
  return createRouter({
    history: createWebHistory(store.base || '/spa'),
    routes,
  })
}
