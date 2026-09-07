<template>
  <div class="container-fluid mt-2" ref="contentRef"></div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { loadFragment, backendForShell, fragmentUrlForBackend } from '../shellNet'

const contentRef = ref(null)
const route = useRoute()

async function load() {
  const backend = backendForShell(route.path)
  const query = route.fullPath.includes('?')
    ? route.fullPath.slice(route.fullPath.indexOf('?'))
    : ''
  await loadFragment(
    fragmentUrlForBackend(backend, query),
    contentRef.value,
    `<div class="alert alert-warning mt-4">Page not found: ${route.path}. ` +
      `<a href="#" onclick="window.__previewNav('/');return false;">Back to dashboard</a></div>`
  )
}

onMounted(load)
watch(() => route.fullPath, load)
</script>
