<template>
  <div class="container-fluid">
    <div v-if="loading" class="text-center mt-5">
      <div class="spinner-border" role="status" aria-hidden="true"></div>
    </div>
    <div v-else-if="error" class="alert alert-danger m-3" role="alert">
      {{ t('Failed to load the dashboard.') }}
      <a href="" class="text-decoration-underline ms-2" @click.prevent="load">{{ t('Retry') }}</a>
    </div>
    <div v-else id="dashboard" class="mb-3">
      <div
        v-for="(row, ri) in rows"
        :key="row.rowname + ri"
        :data-cockpit-row="row.rowname"
      >
        <div class="row mt-3">
          <div class="col-auto">
            <h1 class="widget-title float-start text-capitalize">{{ capfirst(row.rowname) }}</h1>
          </div>
          <div class="col-auto ms-auto">
            <h1 class="mb-0">
              <button
                v-if="ri === 0"
                class="btn btn-sm btn-primary"
                type="button"
                v-tooltip="capfirst(t('set time horizon'))"
                @click="showBucket"
              >
                <span class="fa fa-clock-o"></span>
              </button>
              <button
                class="btn btn-sm btn-primary ms-1"
                type="button"
                v-tooltip="capfirst(t('customize'))"
                @click="customizeOpen = ri"
              >
                <span class="fa fa-wrench"></span>
              </button>
              <a
                v-if="ri === 0"
                href="/static/doc/user-interface/cockpit.html"
                target="_blank"
                class="ms-2"
                v-tooltip="capfirst(t('help'))"
              >
                <span class="fa fa-question"></span>
              </a>
            </h1>
          </div>
        </div>

        <div class="row cockpitcolumn widget-list g-3">
          <div
            v-for="(col, ci) in row.cols"
            :key="ci"
            :class="colClass(col.width)"
          >
            <div class="row g-3">
              <div
                v-for="(w, wi) in col.widgets"
                :key="w.name"
                :class="widgetClass(w.size)"
              >
                <div class="card widget h-100" :data-cockpit-widget="w.name">
                  <div class="card-header d-flex align-items-center" v-tooltip="w.tooltip">
                    <a
                      v-if="w.url"
                      class="text-decoration-underline card-header-color"
                      :href="w.url"
                      >{{ w.title.toUpperCase() }}&nbsp;<span class="fa fa-caret-right"></span
                    ></a>
                    <span v-else class="cursor-default">{{ w.title.toUpperCase() }}</span>
                    <a
                      v-if="w.exporturl"
                      class="fa fa-arrow-down d-inline-block ms-auto"
                      :href="w.export_url"
                    ></a>
                    <span
                      class="fa fa-times ms-2 panel-close"
                      role="button"
                      :aria-label="t('close')"
                      @click="closeWidget(row, col, wi)"
                    ></span>
                  </div>
                  <div class="card-body" v-html="w.html"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-if="customizeOpen === ri" class="card my-2">
          <div class="card-body">
            <div class="d-flex align-items-center mb-2">
              <strong>{{ capfirst(t('customize')) }}</strong>
              <button type="button" class="btn-close ms-auto" @click="customizeOpen = -1"></button>
            </div>
            <p v-if="hidden.length === 0" class="text-muted mb-0">
              {{ t('All widgets are already displayed.') }}
            </p>
            <ul v-else class="list-group">
              <li
                v-for="h in hidden"
                :key="h.name"
                class="list-group-item d-flex align-items-center"
              >
                {{ capfirst(h.title) }}
                <button
                  type="button"
                  class="btn btn-sm btn-primary ms-auto"
                  @click="addWidget(row, h)"
                >
                  <span class="fa fa-plus"></span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useBootstrapStore } from '../stores/bootstrap'
import { apiFetch, apiGet, apiPost } from '../api/client'
import { t, capfirst } from '../i18n'

const store = useBootstrapStore()
const rows = ref([])
const hidden = ref([])
const loading = ref(true)
const error = ref(null)
const customizeOpen = ref(-1)
const timers = []
let alive = true

function colClass(width) {
  return `col-12 col-md-${width || 12}`
}

function widgetClass(size) {
  const map = { xl: 12, lg: 6, md: 4, sm: 3 }
  return `col-12 col-md-${map[size] || 4}`
}

/**
 * Execute a widget's javascript snippet (legacy parity).
 *
 * The snippets are written for classic inline <script> tags where multiple
 * widgets would collide on top-level `const`/`let`. Running them through
 * `new Function` gives each its own scope while leaving undeclared
 * assignments global, exactly like the original inline scripts.
 */
function runScript(code) {
  if (!code) return
  new Function(code)()
}

async function loadWidget(w) {
  if (w.asynchronous) {
    try {
      w.html = await apiGet(`/widget/${w.name}/${w.args || ''}`, store)
    } catch (e) {
      w.html = capfirst(t('failed'))
    }
  }
  if (!alive) return
  await nextTick()
  // The dashboard may have been unmounted (e.g. navigation) while the widget
  // body was loading; running the script then would target missing elements.
  if (!alive) return
  try {
    runScript(w.javascript)
  } catch (e) {
    console.error(`widget ${w.name} script failed`, e)
  }
  if (w.asynchronous && w.repeat) {
    const timer = setInterval(async () => {
      if (!alive) return
      try {
        const data = await apiGet(`/widget/${w.name}/${w.args || ''}`, store)
        if (!alive) return
        runScript(w.javascript_before_repeat)
        w.html = data
        await nextTick()
        if (!alive) return
        runScript(w.javascript_after_repeat)
      } catch (e) {
        /* keep the previous body on a transient failure */
      }
    }, 5000)
    timers.push(timer)
  }
}

async function loadWidgets() {
  const all = rows.value.flatMap((r) => r.cols.flatMap((c) => c.widgets))
  await Promise.all(all.map((w) => loadWidget(w)))
}

async function load() {
  loading.value = true
  error.value = null
  try {
    const data = await apiFetch('/spa/api/cockpit/', {}, store)
    if (!alive) return
    rows.value = data.rows || []
    hidden.value = data.hidden || []
    if (typeof data.currency !== 'undefined') window.currency = data.currency
    loading.value = false
    await nextTick()
    await loadWidgets()
  } catch (e) {
    error.value = e
    loading.value = false
  }
}

function layoutPayload() {
  return {
    rows: rows.value.map((r) => ({
      rowname: r.rowname,
      cols: r.cols.map((c) => ({
        width: c.width,
        widgets: c.widgets.map((w) => [w.name, w.options || {}]),
      })),
    })),
  }
}

async function persist() {
  try {
    await apiPost('/spa/api/cockpit/', layoutPayload(), store)
  } catch (e) {
    /* best-effort: keep the local layout even if persistence fails */
  }
}

async function closeWidget(row, col, index) {
  const [w] = col.widgets.splice(index, 1)
  if (w) {
    hidden.value.push({ name: w.name, title: w.title })
    hidden.value.sort((a, b) => capfirst(a.title).localeCompare(capfirst(b.title)))
  }
  await persist()
}

async function addWidget(row, h) {
  // Append the widget in a fresh full-width column at the end of the row.
  const widget = { ...h, title: h.title, size: 'md', options: {}, html: '', asynchronous: true }
  row.cols.push({ width: 12, widgets: [widget] })
  hidden.value = hidden.value.filter((x) => x.name !== h.name)
  customizeOpen.value = -1
  // Fetch the real definition so the body renders correctly.
  try {
    const data = await apiFetch('/spa/api/cockpit/', {}, store)
    const found = data.rows
      .flatMap((r) => r.cols.flatMap((c) => c.widgets))
      .find((x) => x.name === h.name)
    if (found) {
      Object.assign(widget, found)
      await nextTick()
      await loadWidget(widget)
    }
  } catch (e) {
    /* ignore */
  }
  await persist()
}

function showBucket() {
  if (window.grid && typeof window.grid.showBucket === 'function') window.grid.showBucket()
}

onMounted(load)

onBeforeUnmount(() => {
  alive = false
  while (timers.length) clearInterval(timers.pop())
})
</script>

<style scoped>
.cursor-default {
  cursor: default;
}
</style>
