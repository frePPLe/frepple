import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import { createSpaRouter } from './router'
import { useBootstrapStore } from './stores/bootstrap'
import { installRequestRewriter } from './interceptRequests'
import { tooltip } from '@common/directives/tooltip.js'
import './assets/spa.css'

installRequestRewriter()

const app = createApp(App)
app.directive('tooltip', tooltip)
const pinia = createPinia()
app.use(pinia)

const bootstrap = useBootstrapStore()
bootstrap.seedFromWindow(window.__SPA__)

// Load the bootstrap payload before mounting so the router base, theme and
// menu are known. A failure still mounts the app: the login redirect (401)
// or an error banner is handled by the client wrapper.
async function start() {
  try {
    await bootstrap.load()
  } catch (error) {
    console.error('SPA bootstrap failed', error)
  }

  createSpaRouter(bootstrap).then((router) => {
    app.use(router)
    router.isReady().then(() => app.mount('#spa-app')).catch((e) => console.error('router ready failed', e))
  }).catch((e) => console.error('createSpaRouter failed', e))
}

start()
