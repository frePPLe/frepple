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
    Problem and constraint grid screens: /problem/, /constraint*/.
    Owned by the output app: the shared cell formatters are imported here
    (also used by the forecast constraint report) and the grid installs
    them as globals. UI customization uses slots
    (e.g. <template #toolicons-extra>), exactly like Django blocks.
  -->
  <grid-report-view :title="title" :post-title="postTitle" :help-url="helpUrl">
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
    <template #empty-message="scope"
      ><slot name="empty-message" v-bind="scope"
    /></template>
  </grid-report-view>
</template>

<script setup>
import { provide } from 'vue';
import { GridReportView, FormatterCreatorKey } from '@spa';

// Frontend-owned header overrides (static per-view content); null falls
// back to backend meta. Values arrive as route props (see main.js),
// which lets one view serve multiple reports with different headers.
defineProps({
  title: { type: String, default: null },
  postTitle: { type: String, default: null },
  helpUrl: { type: String, default: null },
});
import { adminEscape, escapeHtml } from '@common/utils.js';

function createProblemFormatters({ prefix = '' } = {}) {
  function probfmt(cellvalue, options, row) {
    let role;
    if (row.entity === 'material') role = 'input/buffer';
    else if (row.entity === 'capacity') role = 'input/resource';
    else if (row.entity === 'forecast') {
      const forecast = row.owner.substring(0, row.owner.lastIndexOf(' - '));
      return (
        escapeHtml(cellvalue) +
        '<a href="' +
        prefix +
        '/detail/forecast/forecast/' +
        adminEscape(forecast) +
        '/"><span class="ps-1 context fa fa-caret-right"></span></a>'
      );
    } else if (row.entity === 'demand') role = 'input/demand';
    else role = 'input/operation';
    return (
      escapeHtml(cellvalue) +
      '<a href="' +
      prefix +
      '/detail/' +
      role +
      '/' +
      adminEscape(cellvalue) +
      '/"><span class="ps-2 context fa fa-caret-right"></span></a>'
    );
  }

  return { globals: { probfmt } };
}

provide(FormatterCreatorKey, createProblemFormatters);
</script>
