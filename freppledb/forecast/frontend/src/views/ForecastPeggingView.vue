<!--
  Copyright (C) 2026 by frePPLe bv

  Permission is hereby granted, free of charge, to any person obtaining
  a copy of this software and associated documentation files (the
  "Software"), to deal in the Software without restriction, including
  without limitation the rights to use, copy, modify, merge, publish,
  distribute, sublicense, and/or sell copies of the Software, and to
  permit persons to whom the Software is furnished to do so, subject to
  the following conditions:

  The above copyright notice and this permission notice shall be
  included in all copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
  EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
  MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
  NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
  LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
  OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
  WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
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
