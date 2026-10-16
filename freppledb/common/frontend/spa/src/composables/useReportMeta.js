import { ref, watch } from 'vue'
import { apiFetch } from '../api/client'

/**
 * Fetch the ?format=meta payload for a backend report path.
 *
 * Returns { meta, loading, error, htmlFallback }. `htmlFallback` is set to
 * the backend path when the target is not (yet) an SPA report — a normal
 * server-rendered Django page — so the caller can fall back to a full-page
 * navigation without any fragment machinery.
 */
export function useReportMeta(store, pathRef) {
  const meta = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const htmlFallback = ref(null)

  async function fetchMeta() {
    const routePath = pathRef.value
    if (!routePath || routePath === '/') {
      htmlFallback.value = routePath || '/'
      return
    }
    loading.value = true
    error.value = null
    htmlFallback.value = null
    meta.value = null
    const sep = routePath.includes('?') ? '&' : '?'
    try {
      const data = await apiFetch(routePath + sep + 'format=meta', {}, store)
      if (typeof data === 'string') {
        // server-rendered HTML page (non-report or report type not migrated)
        htmlFallback.value = routePath
        return
      }
      meta.value = data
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
