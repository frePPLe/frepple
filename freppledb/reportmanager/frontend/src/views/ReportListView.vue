<template>
  <!--
    Saved-SQL-reports list screen. Thin wrapper owned by the
    reportmanager app: the route declares its cell formatter factory
    here, so future reportmanager-specific customization lands in this
    tree, never in common.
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
  // Forwarded to the generic grid screen; owned by the reportmanager routes.
  formatterFactory: { type: Function, default: null },
  treeFactory: { type: Function, default: null },
})
</script>
