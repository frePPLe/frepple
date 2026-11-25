<template>
  <!--
    Forecast grid screens (master data, demand, constraint, pegging).
    Thin wrapper owned by the forecast app: routes declare their cell
    and tree formatter factories here, so future forecast-specific
    customization lands in this tree, never in common.
  -->
  <grid-report-view :formatter-factory="formatterFactory" :tree-factory="treeFactory">
    <template v-for="(_, slot) in $slots" #[slot]="scope">
      <slot :name="slot" v-bind="scope" />
    </template>
  </grid-report-view>
</template>

<script setup>
import { GridReportView } from '@spa'

defineProps({
  // Forwarded to the generic grid screen; owned by the forecast routes.
  formatterFactory: { type: Function, default: null },
  treeFactory: { type: Function, default: null },
})
</script>
