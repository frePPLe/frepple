import { ref, watch } from 'vue'
import { apiFetch } from '../api/client'

let embeddedBootstrap = null
let embeddedConsumed = false

function getEmbeddedBootstrap() {
  if (embeddedConsumed) return null
  if (embeddedBootstrap !== null) return embeddedBootstrap
  if (typeof document === 'undefined') return null
  const el = document.getElementById('frepple-report-bootstrap')
  if (!el) {
    // Don't cache failure — DOM may not be ready yet; retry later.
    return null
  }
  try {
    const text = el.textContent || el.innerText || ''
    if (!text) {
      return null
    }
    embeddedBootstrap = JSON.parse(text)
    return embeddedBootstrap
  } catch (e) {
    return null
  }
}

function consumeEmbeddedBootstrap() {
  if (embeddedConsumed) return
  if (typeof document === 'undefined') return
  const el = document.getElementById('frepple-report-bootstrap')
  if (el) {
    try {
      el.remove()
    } catch (e) {
      // ignore
    }
  }
  embeddedConsumed = true
  embeddedBootstrap = null
}

export function useReportMeta(store, pathRef) {
  const meta = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const htmlFallback = ref(null)

  function cacheKey(p) { return (p || '').split('?')[0] }
  async function fetchMeta() {
    const routePath = pathRef.value
    const key = cacheKey(routePath)
    if (!routePath || routePath === '/') {
      htmlFallback.value = routePath || '/'
      return
    }
    loading.value = true
    error.value = null
    htmlFallback.value = null
    meta.value = null
    // Read embedded bootstrap lazily — DOM may not have been ready at setup.
    const bootstrap = getEmbeddedBootstrap()
    if (bootstrap && bootstrap.meta) {
      meta.value = bootstrap.meta
      try { store.setReportMeta(key, bootstrap.meta) } catch (e) { /* ignore */ }
      loading.value = false
      return
    }
    // Check store cache (populated from previous data responses).
    try {
      const cached = store.getReportMeta ? store.getReportMeta(key) : (store.reportMeta || {})[key]
      if (cached) {
        meta.value = cached
        loading.value = false
        return
      }
    } catch (e) { /* ignore */ }
    const sep = routePath.includes('?') ? '&' : '?'
    try {
      const data = await apiFetch(routePath + sep + 'format=meta', {}, store)
      if (typeof data === 'string') {
        htmlFallback.value = routePath
        return
      }
      meta.value = data
      try { store.setReportMeta(key, data) } catch (e) { /* ignore */ }
    } catch (err) {
      if (err && err.status === 404) {
        htmlFallback.value = routePath
      } else {
        error.value = err
      }
    } finally {
      loading.value = false
    }
  }

  watch(pathRef, fetchMeta, { immediate: true })

  return { meta, loading, error, htmlFallback, reload: fetchMeta }
}

export { getEmbeddedBootstrap, consumeEmbeddedBootstrap }
