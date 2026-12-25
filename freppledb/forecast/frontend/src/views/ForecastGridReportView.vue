<!--
  SPDX-FileCopyrightText: 2026 Frepple bv
  SPDX-License-Identifier: MIT
-->

<!-- Forwards GridReportView/FreppleGrid slots with scope: `save_undo_buttons`, `toolicons`, `toolicons-extra`, `after_table`. Override with <template #name="scope"> in the parent. -->
<template>
  <!--
    Plain forecast master-data grids: /data/forecast/..., /forecast/demand/.
    Owned by the forecast app: a thin seam over the generic grid so future
    per-report customization (slots, blocks) has an app-owned home.
    UI customization uses slots (e.g. <template #toolicons-extra>),
    exactly like Django blocks.
  -->
  <grid-report-view>
    <template #save_undo_buttons="scope"
      ><slot name="save_undo_buttons" v-bind="scope"
    /></template>
    <template #toolicons="scope"
      ><slot name="toolicons" v-bind="scope"
    /></template>
    <template #toolicons-extra="scope"
      ><slot name="toolicons-extra" v-bind="scope"
    /></template>
    <template #after_table="scope"
      ><slot name="after_table" v-bind="scope"
    /></template>
  </grid-report-view>
</template>

<script setup>
import { GridReportView } from '@spa';
</script>
