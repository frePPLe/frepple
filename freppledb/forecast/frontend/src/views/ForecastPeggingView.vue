<!--
  SPDX-FileCopyrightText: 2026 Frepple bv
  SPDX-License-Identifier: MIT
-->

<!-- Forwards GridReportView/FreppleGrid slots with scope: `save_undo_buttons`, `toolicons`, `toolicons-extra`, `after_table`. Override with <template #name="scope"> in the parent. -->
<template>
  <!--
    Forecast demand pegging tree screen: /demandpegging/forecast/:name/.
    Owned by the forecast app: the tree renderer is imported here, so the
    route table only names this view. The static header content (help url,
    post title) lives here too — not in backend meta. The title stays on
    backend meta: it is dynamic ("demand <name>") on this detail route.
    UI customization uses slots (e.g. <template #toolicons-extra>),
    exactly like Django blocks.
  -->
  <grid-report-view
    help-url="user-interface/plan-analysis/demand-gantt-report.html"
    :post-title="ttt('plan')"
  >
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
import { provide } from 'vue';
import { GridReportView, TreeCreatorKey } from '@spa';
import { ttt } from '@spa/common/vueI18n.js';
import { createPeggingRenderer } from '../../../../output/frontend/src/charts/tree/pegging.js';

// Sanctioned cross-app reuse: the pegging tree renderer is owned by the
// output app (also used by output's own pegging report).
provide(TreeCreatorKey, createPeggingRenderer);
</script>
