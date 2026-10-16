<template>
  <frepple-grid :meta="meta" :origin="origin" :search="search">
    <template #before-table>
      <div id="svggraph" style="clear: both; height: 400px; padding: 10px; overflow: auto"></div>
    </template>
  </frepple-grid>
</template>

<script setup>
import FreppleGrid from '../components/grid/FreppleGrid.vue'

defineProps({
  meta: { type: Object, required: true },
  origin: { type: String, required: true },
  search: { type: String, default: '' },
})
</script>
