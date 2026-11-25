<template>
  <!--
    Forecast pivot screen. Thin wrapper owned by the forecast app:
    routes declare their D3 renderer factory here, so future
    forecast-specific customization lands in this tree, never in common.
  -->
  <pivot-report-view :renderer-factory="rendererFactory">
    <template v-for="(_, slot) in $slots" #[slot]="scope">
      <slot :name="slot" v-bind="scope" />
    </template>
  </pivot-report-view>
</template>

<script setup>
import { PivotReportView } from '@spa'

defineProps({
  // Forwarded to the generic pivot screen; owned by the forecast routes.
  rendererFactory: { type: Function, default: null },
})
</script>
