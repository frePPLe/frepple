<template>
  <!--
    Output pivot screens (buffer, demand, operation, purchase,
    distribution, resource). Thin wrapper owned by the output app:
    routes declare their D3 renderer factory here, so future
    output-specific customization lands in this tree, never in common.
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
  // Forwarded to the generic pivot screen; owned by the output routes.
  rendererFactory: { type: Function, default: null },
})
</script>
