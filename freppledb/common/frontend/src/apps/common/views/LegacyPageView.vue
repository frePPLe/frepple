<template>
  <div class="legacy-page-wrapper">
    <div v-if="loading" class="legacy-page-loading text-center text-muted py-4">
      <i class="fa fa-spinner fa-spin me-2"></i>Loading...
    </div>
    <iframe
      ref="frame"
      :src="iframeSrc"
      class="legacy-page-frame"
      title="Legacy page"
      @load="onLoad"
    ></iframe>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const frame = ref(null)
const loading = ref(true)

const iframeSrc = computed(() => {
  const q = new URLSearchParams(route.query)
  q.set('_server', '1')
  q.set('_embedded', '1')
  const qs = q.toString()
  return route.path + (qs ? '?' + qs : '')
})

watch(() => route.fullPath, () => { loading.value = true })

function onLoad() {
  loading.value = false
  try {
    const doc = frame.value?.contentDocument
    if (!doc) return
    // Keep embedded navigation inside the iframe. Links/forms may lose query flags.
    doc.querySelectorAll('a[href]').forEach((a) => {
      const href = a.getAttribute('href')
      if (!href || href.startsWith('#') || href.startsWith('javascript:') || href.startsWith('mailto:')) return
      try {
        const url = new URL(href, doc.baseURI)
        if (url.origin !== window.location.origin) return
        if (!url.searchParams.has('_embedded')) url.searchParams.set('_embedded', '1')
        if (!url.searchParams.has('_server')) url.searchParams.set('_server', '1')
        a.setAttribute('href', url.pathname + url.search + url.hash)
      } catch (e) { /* ignore */ }
    })
    doc.querySelectorAll('form').forEach((form) => {
      try {
        const action = form.getAttribute('action') || doc.location.pathname
        const url = new URL(action, doc.baseURI)
        if (url.origin !== window.location.origin) return
        if (!url.searchParams.has('_embedded')) url.searchParams.set('_embedded', '1')
        if (!url.searchParams.has('_server')) url.searchParams.set('_server', '1')
        form.setAttribute('action', url.pathname + url.search + url.hash)
      } catch (e) { /* ignore */ }
    })
  } catch (e) {
    // Cross-origin or inaccessible frame; ignore.
  }
}
</script>

<style scoped>
.legacy-page-wrapper {
  width: 100%;
  min-height: calc(100vh - 140px);
}
.legacy-page-frame {
  width: 100%;
  min-height: calc(100vh - 140px);
  border: 0;
  display: block;
}
</style>
