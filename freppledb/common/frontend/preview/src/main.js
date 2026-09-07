import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import {
  installAjaxPrefilter,
  installClickInterceptor,
  installFetchRewriter,
  installLibWraps,
  previewNav,
  setNavigator,
} from './shellNet'

const app = createApp(App)
app.use(createPinia())
app.use(router)

setNavigator((to) => router.push(to))
window.__previewNav = previewNav

installClickInterceptor()
installAjaxPrefilter()
installFetchRewriter()
installLibWraps()

if (import.meta.env.DEV) {
  app.config.devtools = true
  app.config.performance = true
}

app.mount('#preview-app')
