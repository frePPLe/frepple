<!--
  SPDX-FileCopyrightText: 2026 Frepple bv
  SPDX-License-Identifier: MIT
-->

<!-- Forwards GridReportView/FreppleGrid slots with scope: `save_undo_buttons`, `toolicons`, `toolicons-extra`, `after_table`. Override with <template #name="scope"> in the parent. -->
<template>
  <!--
    Demand pegging tree screen: /demandpegging/:name/.
    Owned by the output app: the tree renderer is imported here, so the
    route table only names this view. The static header content (help url,
    post title) lives here too — not in backend meta. The title stays on
    the backend meta fallback: it is args-dependent ("Demand <name>").
  -->
  <grid-report-view
    :post-title="ttt('plan')"
    help-url="user-interface/plan-analysis/demand-gantt-report.html"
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
import { createPeggingRenderer } from '../charts/tree/pegging.js';

provide(TreeCreatorKey, createPeggingRenderer);
</script>
