import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import { createSpaRouter } from './router'
import { useSpaStore } from './stores/spaStore'
import { onJsonResponse } from './api/client'
import { installRequestRewriter } from './interceptRequests'
import { tooltip } from '@common/directives/tooltip.js'
import './assets/spa.css'

installRequestRewriter()

const app = createApp(App)
app.directive('tooltip', tooltip)
const pinia = createPinia()
app.use(pinia)

const spa = useSpaStore()
spa.seedFromWindow(window.__SPA__)

// Keep the navbar in sync with data responses: the backend attaches a fresh
// menu (and spa apps) whenever our version is stale, so every navigation
// that fetches data can also update the menu — no extra requests, no polling.
onJsonResponse((payload, store) => {
  const target = store || spa
  if (target && typeof target.syncMenu === 'function') target.syncMenu(payload)
})

// Load the bootstrap payload before mounting so the router base, theme and
// menu are known. A failure still mounts the app: the login redirect (401)
// or an error banner is handled by the client wrapper.
async function start() {
  try {
    await spa.load()
  } catch (error) {
    console.error('SPA bootstrap failed', error)
  }

  createSpaRouter(spa).then((router) => {
    app.use(router)
    router.isReady().then(() => app.mount('#spa-app')).catch((e) => console.error('router ready failed', e))
  }).catch((e) => console.error('createSpaRouter failed', e))
}

start()
