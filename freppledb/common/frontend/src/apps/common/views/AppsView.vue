<template>
  <div>
    <div class="row mt-3">
      <div class="col">
        <h1>
          {{ capfirst(title) }}&nbsp;&nbsp;<small>{{ capfirst(edition) }}</small>
        </h1>
      </div>
      <div class="col-auto d-flex ms-auto align-items-center">
        <h1>
          <a
            href="/static/doc/user-interface/getting-around/apps.html"
            target="_blank"
            v-tooltip="capfirst(t('help'))"
          >
            <span class="fa fa-question"></span>
          </a>
        </h1>
      </div>
    </div>

    <div class="row mb-2">
      <div class="col">
        {{ t('From this screen you can install and uninstall extension apps.') }}<br />
        {{ t('Extensions can be provided by the frepple team, the frepple user community or developed by yourself.') }}
      </div>
    </div>

    <div v-if="actionError" class="row mb-2">
      <div class="col">
        <div class="alert alert-danger mb-0" role="alert">{{ actionError }}</div>
      </div>
    </div>

    <div class="row mb-2">
      <div class="col"><h1>{{ capfirst(t('installed apps')) }}</h1></div>
    </div>
    <div
      class="row mb-3 row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 row-cols-xxl-5 g-4"
      id="installedapps"
    >
      <app-card
        v-for="app in installedApps"
        :key="app.name"
        :app="app"
        action="uninstall"
        :superuser="superuser"
        :busy="busyApp === app.name"
        @run="updateApp"
      />
    </div>

    <div class="row mb-2">
      <div class="col"><h1>{{ capfirst(t('optional extra apps')) }}</h1></div>
    </div>
    <div
      class="row mb-2 row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 row-cols-xxl-5 g-4"
      id="installableapps"
    >
      <app-card
        v-for="app in installableApps"
        :key="app.name"
        :app="app"
        action="install"
        :superuser="superuser"
        :busy="busyApp === app.name"
        @run="updateApp"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSpaStore } from '@spa'
import { apiFetch, apiGet } from '@spa'
import { t, capfirst } from '@spa'
import AppCard from '../../../components/AppCard.vue'
import { FALLBACK_SPA_APPS, loadAppRoutes } from '../../../router/apps.js'

const store = useSpaStore()
const router = useRouter()
const route = useRoute()
const title = ref('apps')
const edition = ref('')
const apps = ref([])
const superuser = ref(false)
const busyApp = ref(null)
const actionError = ref('')

const installedApps = computed(() => apps.value.filter((a) => a.installed))
const installableApps = computed(() => apps.value.filter((a) => !a.installed))

// Labels of apps shipping an SPA frontend (a dynamically imported router.js).
// Other extension apps only affect the navbar menu, never the route table.
const KNOWN_SPA_LABELS = new Set(FALLBACK_SPA_APPS.map((a) => a.label))

function spaLabel(appName) {
  return String(appName || '').split('.').pop()
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Retry an async probe until it returns truthy. Backend WSGI reloads and
// migrations can make requests fail transiently (502/404); those are
// swallowed and retried until the timeout expires.
async function pollUntil(probe, { timeout = 60000, interval = 1500 } = {}) {
  const deadline = Date.now() + timeout
  let lastError = null
  for (;;) {
    try {
      const result = await probe()
      if (result) return result
    } catch (e) {
      lastError = e
    }
    if (Date.now() >= deadline) {
      throw lastError || new Error('Timed out waiting for the server')
    }
    await sleep(interval)
  }
}

async function load() {
  try {
    const data = await apiGet('/spa/api/apps/', store)
    title.value = data.title || 'apps'
    edition.value = data.edition || ''
    apps.value = data.apps || []
    superuser.value = !!data.superuser
  } catch (e) {
    /* best-effort */
  }
}

async function addAppRoutes(label) {
  const entry = (store.spaApps || []).find((a) => a.label === label)
  if (!entry || !entry.entry) return
  const existing = new Set(router.getRoutes().map((r) => r.name))
  const debug = !!(store.ui && (store.ui.debug || store.ui.debug_js))
  const newRoutes = await loadAppRoutes([entry], { debug })
  for (const r of newRoutes) {
    if (r.name && existing.has(r.name)) continue
    router.addRoute(r)
  }
}

function removeAppRoutes(label) {
  for (const r of router.getRoutes()) {
    if (r.meta && r.meta.app === label && r.name) {
      try {
        router.removeRoute(r.name)
      } catch {
        /* already gone */
      }
    }
  }
}

async function updateApp(app, action) {
  if (busyApp.value) return
  busyApp.value = app.name
  actionError.value = ''
  const wantInstalled = action === 'install'
  const label = spaLabel(app.name)
  const hasSpaFrontend = KNOWN_SPA_LABELS.has(label)
  try {
    await apiFetch(
      '/apps/',
      { method: 'POST', body: JSON.stringify({ app: app.name, action }) },
      store,
    )
    // Stage 1: wait until the apps endpoint reflects the change. This
    // survives the transient failures of the backend reload/migrate.
    // Two consecutive confirmations are required: a worker that has not
    // reloaded yet can still serve the old state once.
    let confirmed = 0
    const data = await pollUntil(async () => {
      const d = await apiGet('/spa/api/apps/', store)
      const current = (d.apps || []).find((a) => a.name === app.name)
      if (!current || !!current.installed !== wantInstalled) {
        confirmed = 0
        return null
      }
      confirmed += 1
      return confirmed >= 2 ? d : null
    })
    apps.value = data.apps || []
    title.value = data.title || title.value
    edition.value = data.edition || edition.value
    superuser.value = !!data.superuser
    // Stage 2: refresh the navbar menu and the known SPA apps.
    await pollUntil(
      async () => {
        await store.refreshMenu()
        return true
      },
      { interval: 1500, timeout: 60000 },
    )
    // Stage 3: sync the client-side route table for SPA apps, without a
    // full page reload.
    if (hasSpaFrontend) {
      if (wantInstalled) {
        await pollUntil(
          async () => {
            const known = (store.spaApps || []).some((a) => a.label === label)
            if (!known) {
              await store.refreshMenu()
              return null
            }
            return true
          },
          { interval: 1500, timeout: 60000 },
        )
        await addAppRoutes(label)
      } else {
        removeAppRoutes(label)
        if (route.meta && route.meta.app === label) {
          await router.replace('/apps/')
        }
      }
    } else if (!wantInstalled && route.meta && route.meta.app === label) {
      await router.replace('/apps/')
    }
  } catch (e) {
    // Never regress confirmed UI state here: re-fetching can hit a worker
    // that has not reloaded yet and would move the card back. The confirmed
    // list and menu stay as they are; the banner explains the sync died.
    actionError.value = String(
      (e && e.detail) || (e && e.message) || 'Failed to update the app',
    )
  } finally {
    busyApp.value = null
  }
}

onMounted(load)
</script>
