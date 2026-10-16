<template>
  <div>
    <div v-if="loading" class="text-center mt-5">
      <div class="spinner-border" role="status" aria-hidden="true"></div>
    </div>
    <div v-else-if="error" class="alert alert-danger m-3" role="alert">
      {{ t('Failed to load this report.') }}
      <a href="" class="text-decoration-underline ms-2" @click.prevent="reload">{{ t('Retry') }}</a>
    </div>
    <template v-else-if="meta">
      <div class="d-flex justify-content-end mb-1">
        <button
          class="btn btn-sm btn-primary"
          id="autorefresh"
          type="button"
          v-tooltip="capfirst(t('autorefresh'))"
          @click="toggleRefresh"
        >
          <span class="fa" :class="refreshing ? 'fa-pause' : 'fa-refresh'"></span>
        </button>
      </div>

      <frepple-grid :meta="meta" :origin="origin" :search="search" />

      <div class="row" id="tasks">
        <div class="col"><h1>{{ capfirst(t('launch tasks')) }}</h1></div>
      </div>
      <div v-if="noPermissions" class="row mb-2" id="commandlist">
        <div class="col-12">
          {{ t("Sorry, You don't have any execute permissions...") }}
        </div>
      </div>
      <div v-else class="row mb-2" id="commandlist">
        <div
          v-for="col in ['column1', 'column2']"
          :key="col"
          class="col-lg-6 col-12 widget-list"
        >
          <div
            v-for="cmd in commands[col]"
            :key="cmd.name"
            class="card mb-2 widget"
            :data-widget="cmd.name"
          >
            <div
              class="card-header d-flex align-items-center"
              role="button"
              @click="toggleCmd(cmd)"
            >
              <h5 class="fs-5 me-auto card-title">{{ capfirst(cmd.title) }}</h5>
              <span
                v-if="cmd.help_url"
                class="fa fa-question align-middle w-auto me-2"
                @click.stop="openHelp(cmd.help_url)"
              ></span>
            </div>
            <div
              v-show="!cmdCollapsed[cmd.name]"
              class="card-body collapse show"
              :data-task="'#' + cmd.name"
              v-html="cmd.html"
            ></div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useBootstrapStore } from '../stores/bootstrap'
import { useReportMeta } from '../composables/useReportMeta'
import { apiFetch } from '../api/client'
import FreppleGrid from '../components/grid/FreppleGrid.vue'
import { t, capfirst } from '../i18n'

const route = useRoute()
const store = useBootstrapStore()

const pathRef = computed(() => route.fullPath)
const { meta, loading, error, htmlFallback, reload } = useReportMeta(store, pathRef)

const origin = computed(() => store.prefix + route.path)
const search = computed(() => route.fullPath.slice(route.path.length))

const commands = ref({ column1: [], column2: [] })
const cmdCollapsed = reactive({})
const refreshing = ref(true)
const noPermissions = ref(false)
let timer = null

async function loadCommands() {
  try {
    const data = await apiFetch('/spa/api/execute/', {}, store)
    commands.value = { column1: data.column1 || [], column2: data.column2 || [] }
    noPermissions.value =
      commands.value.column1.length === 0 && commands.value.column2.length === 0
    for (const col of ['column1', 'column2'])
      for (const cmd of commands.value[col]) cmdCollapsed[cmd.name] = !!cmd.collapsed
  } catch (e) {
    /* the launch-task section is best-effort */
  }
}

function toggleCmd(cmd) {
  cmdCollapsed[cmd.name] = !cmdCollapsed[cmd.name]
}

function openHelp(helpUrl) {
  window.open('/static/doc/' + helpUrl)
}

function refreshGrid() {
  if (window.jQuery('#grid').length) window.jQuery('#grid').trigger('reloadGrid', [{ current: true }])
}

function startRefresh() {
  stopRefresh()
  timer = setInterval(refreshGrid, 5000)
  refreshing.value = true
}

function stopRefresh() {
  if (timer) clearInterval(timer)
  timer = null
  refreshing.value = false
}

function toggleRefresh() {
  if (refreshing.value) stopRefresh()
  else startRefresh()
}

onMounted(async () => {
  await loadCommands()
  startRefresh()
})

watch(htmlFallback, (value) => {
  if (value) window.location.href = store.prefix + value
})

onBeforeUnmount(stopRefresh)
</script>
