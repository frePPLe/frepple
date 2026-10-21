<template>
  <frepple-grid :meta="meta" :origin="origin" :search="search">
    <template #before-table>
      <!-- Force-graph host: owned by Vue via template ref. The path renderer
           scopes to this element (mountRoot) instead of getElementById. -->
      <div
        ref="graphHost"
        data-d3-path
        id="svggraph"
        style="clear: both; height: 400px; padding: 10px; overflow: auto"
      ></div>
    </template>
  </frepple-grid>
</template>

<script setup>
import { ref } from 'vue'
import { FreppleGrid } from '@spa'

defineProps({
  meta: { type: Object, required: true },
  origin: { type: String, required: true },
  search: { type: String, default: '' },
})

// Template ref owns the D3 force-graph container. FreppleGrid passes its own
// root to the tree renderer; this ref documents ownership and keeps the
// legacy id for classic CSS compat.
const graphHost = ref(null)
</script>
