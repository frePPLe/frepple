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

<!-- Forwards GridReportView/FreppleGrid slots with scope: `save_undo_buttons`, `toolicons`, `toolicons-extra`, `after_table`, `empty-message`. Override with <template #name="scope"> in the parent. -->
<template>
  <!--
    User list screen: /data/common/user/.
    Owned by the common app: the cell formatters are defined here (used
    only by this view), and the static header content (title, help
    url) lives here too — not in backend meta.
    UI customization uses slots
    (e.g. <template #toolicons-extra>), exactly like Django blocks.
  -->
  <grid-report-view
    :title="ttt('users')"
    help-url="user-interface/getting-around/user-permissions-and-roles.html"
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
import { GridReportView, FormatterCreatorKey, useSpaStore, ttt } from '@spa';
import { escapeHtml } from '@common/utils.js';

const store = useSpaStore();
const prefix = store.prefix || '';

function grouplistformatter(cellvalue, options) {
  if (cellvalue === undefined || cellvalue === '') return '';
  if (options.colModel.popup) return cellvalue;
  let result = '';
  const count = cellvalue.length;
  for (let i = 0; i < count; i++) {
    if (result !== '') result += '&nbsp;&nbsp;';
    result +=
      '<span><span class="listdetailkey">' +
      escapeHtml(cellvalue[i][1]) +
      '</span><a href="' +
      prefix +
      '/detail/auth/group/' +
      cellvalue[i][0] +
      '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="auth/group"></span></a></span>&nbsp;';
  }
  return result;
}

function createUserFormatters() {
  return { globals: { grouplistformatter } };
}

provide(FormatterCreatorKey, createUserFormatters);
</script>
