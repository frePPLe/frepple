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
        :busy="busy"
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
        :busy="busy"
        @run="updateApp"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useBootstrapStore } from '../stores/bootstrap'
import { apiFetch, apiGet } from '../api/client'
import { t, capfirst } from '../i18n'
import AppCard from '../components/AppCard.vue'

const store = useBootstrapStore()
const title = ref('apps')
const edition = ref('')
const apps = ref([])
const superuser = ref(false)
const busy = ref(false)

const installedApps = computed(() => apps.value.filter((a) => a.installed))
const installableApps = computed(() => apps.value.filter((a) => !a.installed))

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

async function updateApp(app, action) {
  if (busy.value) return
  busy.value = true
  try {
    await apiFetch(
      '/apps/',
      { method: 'POST', body: JSON.stringify({ app: app.name, action }) },
      store,
    )
    // Wait for the web server to pick up the change before reloading.
    setTimeout(() => window.location.reload(), 2000)
  } catch (e) {
    busy.value = false
  }
}

onMounted(load)
</script>
