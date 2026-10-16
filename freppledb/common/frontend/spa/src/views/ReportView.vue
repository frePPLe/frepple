<template>
  <div>
    <div v-if="loading" class="text-center mt-5">
      <div class="spinner-border" role="status" aria-hidden="true"></div>
    </div>
    <div v-else-if="error" class="alert alert-danger m-3" role="alert">
      {{ t('Failed to load this report.') }}
      <a href="" class="text-decoration-underline ms-2" @click.prevent="reload">{{ t('Retry') }}</a>
    </div>
    <component
      v-else-if="activeComponent"
      :is="activeComponent"
      :meta="meta"
      :origin="origin"
      :search="search"
    />
    <div v-else class="text-center mt-5">
      <div class="spinner-border text-secondary" role="status" aria-hidden="true"></div>
    </div>
  </div>
</template>

<script setup>
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useBootstrapStore } from '../stores/bootstrap'
import { useReportMeta } from '../composables/useReportMeta'
import { hasPivotRenderer } from '../charts/pivot/registry'
import { getReportComponent } from '../reports/registry'
import { hasTreeRenderer } from '../charts/tree/registry'
import { t } from '../i18n'

const route = useRoute()
const store = useBootstrapStore()

const pathRef = computed(() => route.fullPath)
const { meta, loading, error, htmlFallback, reload } = useReportMeta(store, pathRef)

const origin = computed(() => store.prefix + route.path)
const search = computed(() => route.fullPath.slice(route.path.length))
const hasNativePivot = computed(
  () => meta.value && meta.value.report_type === 'pivot' && hasPivotRenderer(meta.value.renderer)
)
const activeReportType = computed(() => {
  const m = meta.value
  if (!m) return null
  if (m.report_type === 'grid') return 'grid'
  if (m.report_type === 'pegging' && hasTreeRenderer('pegging')) return 'grid'
  if (m.report_type === 'pivot' && hasNativePivot.value) return 'pivot'
  if (m.report_type === 'operationplan' && nativeOperationPlan.value) return 'operationplan'
  if (m.report_type === 'calendardetail') return 'calendardetail'
  if (m.report_type === 'path' && hasTreeRenderer('path')) return 'path'
  return null
})
const activeComponent = computed(() =>
  activeReportType.value ? getReportComponent(activeReportType.value) : null
)
// The Gantt operationplan mode was removed; explicit ?mode=gantt requests are
// rejected by the backend with Http404("Invalid mode"). All operationplan
// modes reaching the SPA therefore render natively.
const nativeOperationPlan = computed(() => !!meta.value)

/**
 * Any screen the SPA does not render natively yet is served by the existing
 * Django view through a full-page navigation — no fragment machinery.
 */
function fullPageNavigate() {
  window.location.href = store.prefix + route.fullPath
}

watch(
  () => [htmlFallback.value, meta.value],
  () => {
    if (htmlFallback.value) {
      fullPageNavigate()
      return
    }
    if (!meta.value) return
    const native =
      meta.value.report_type === 'grid' ||
      (meta.value.report_type === 'pegging' && hasTreeRenderer('pegging')) ||
      (meta.value.report_type === 'path' && hasTreeRenderer('path')) ||
      meta.value.report_type === 'calendardetail' ||
      (meta.value.report_type === 'pivot' && hasPivotRenderer(meta.value.renderer)) ||
      (meta.value.report_type === 'operationplan')
    if (!native) {
      fullPageNavigate()
      return
    }
    if (meta.value.title) store.pushCrumb(meta.value.title, route.fullPath)
  },
)
</script>
