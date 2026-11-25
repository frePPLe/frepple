<template>
  <!--
    Output grid screens (problem, constraint, pegging tree).
    Thin wrapper owned by the output app: routes declare their cell and
    tree formatter factories here, so future output-specific customization
    (columns, toolbar, slots) lands in this tree, never in common.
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
  // Forwarded to the generic grid screen; owned by the output routes.
  formatterFactory: { type: Function, default: null },
  treeFactory: { type: Function, default: null },
})
</script>
