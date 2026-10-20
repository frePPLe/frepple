<template>
  <div class="text-center mt-5">
    <div class="spinner-border" role="status" aria-hidden="true"></div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useBootstrapStore } from '@spa'

const route = useRoute()
const store = useBootstrapStore()

onMounted(() => {
  const prefix = store.prefix || ''
  const path = route.fullPath || '/'
  const sep = path.includes('?') ? '&' : '?'
  window.location.replace(prefix + path + sep + '_server=1')
})
</script>
