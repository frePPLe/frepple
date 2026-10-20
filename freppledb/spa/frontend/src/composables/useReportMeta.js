import { ref, watch } from 'vue'
import { apiFetch } from '../api/client'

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
