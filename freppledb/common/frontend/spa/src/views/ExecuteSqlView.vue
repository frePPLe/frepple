<template>
  <div>
    <div class="row mb-3 form-group">
      <div class="col">
        <button class="btn btn-primary" :disabled="running" @click="run">
          {{ capfirst(t('launch')) }}
        </button>
        <button class="btn btn-primary" :disabled="!running" @click="cancel">
          {{ capfirst(t('Cancel')) }}
        </button>
      </div>
    </div>

    <div class="row mb-3 formgroup">
      <div class="col">
        <textarea
          ref="statements"
          v-model="sql"
          rows="10"
          class="w-100 form-control font-monospace"
          :style="textareaStyle"
          spellcheck="false"
        ></textarea>
      </div>
      <span
        class="fa fa-bars handle"
        style="display: inline-block; touch-action: none"
      ></span>
    </div>

    <div class="row mb-3 form-group">
      <div class="col">
        <div v-if="message" class="alert" :class="ok ? 'alert-success' : 'alert-danger'">
          {{ message }}
        </div>
        <div v-if="columns.length" style="padding-right: 10px; width: 100%; overflow-x: auto">
          <table class="table table-striped" style="background-color: white">
            <thead>
              <tr>
                <th>#</th>
                <th v-for="(c, i) in columns" :key="i">{{ c }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, r) in data" :key="r">
                <td>{{ r + 1 }}</td>
                <td v-for="(c, i) in columns" :key="i">{{ row[String(i)] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useBootstrapStore } from '../stores/bootstrap'
import { apiFetch, apiGet } from '../api/client'
import { t, capfirst } from '../i18n'

const store = useBootstrapStore()
const sql = ref('')
const height = ref(null)
const columns = ref([])
const data = ref([])
const message = ref('')
const ok = ref(true)
const running = ref(false)
const statements = ref(null)
let controller = null
let saveTimeout = null

const textareaStyle = computed(() => ({
  height: height.value ? `${height.value}px` : null,
  resize: 'none',
  fontSize: '1.25em',
  fontFamily: 'courier',
}))

async function load() {
  try {
    const prefs = await apiGet('/spa/api/executesql/', store)
    sql.value = prefs.sql || ''
    height.value = prefs.height || null
  } catch (e) {
    /* ignore: start with an empty editor */
  }
}

function scheduleSave() {
  if (saveTimeout) clearTimeout(saveTimeout)
  saveTimeout = setTimeout(() => {
    const value = { sql: sql.value }
    if (height.value) value.height = height.value
    apiFetch(
      '/settings/',
      {
        method: 'POST',
        body: JSON.stringify({ 'executesql.executesql': value }),
      },
      store,
    ).catch(() => {})
  }, 2000)
}

function render(result) {
  running.value = false
  if (result && result.status === 'ok') {
    ok.value = true
    message.value = ''
    columns.value = result.columns || []
    data.value = result.data || []
  } else {
    ok.value = false
    message.value = (result && result.status) || t('Error')
    columns.value = []
    data.value = []
  }
}

async function run() {
  if (running.value) return
  running.value = true
  controller = new AbortController()
  try {
    const result = await apiFetch(
      '/executesql/',
      { method: 'POST', body: sql.value, signal: controller.signal },
      store,
    )
    render(typeof result === 'string' ? JSON.parse(result) : result)
  } catch (e) {
    if (e && e.name === 'AbortError') running.value = false
    else render({ status: (e && e.detail) || String(e) })
  } finally {
    controller = null
  }
}

function cancel() {
  if (controller) controller.abort()
  running.value = false
}

function onKeydown(e) {
  if (e.code === 'F5') {
    e.preventDefault()
    run()
  }
}

onMounted(() => {
  load()
  window.addEventListener('keydown', onKeydown)
})

watch([sql, height], scheduleSave)

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  if (controller) controller.abort()
})
</script>
