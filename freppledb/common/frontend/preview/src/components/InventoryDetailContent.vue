<template>
  <div class="container-fluid mt-4" ref="contentRef"></div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { loadFragment, fragmentUrlForBackend } from '../shellNet'

const contentRef = ref(null)
const route = useRoute()

async function load() {
  const query = route.fullPath.includes('?')
    ? route.fullPath.slice(route.fullPath.indexOf('?'))
    : ''
  await loadFragment(
    fragmentUrlForBackend('/data/input/operationplanmaterial/', query),
    contentRef.value
  )
}

onMounted(load)
watch(() => route.fullPath, load)
</script>
