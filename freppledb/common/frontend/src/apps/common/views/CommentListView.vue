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
    Comment list screen: /data/common/comment/.
    Owned by the common app: the attachment formatter is defined here
    (used only by this view); the shared object formatter comes from the
    common formatters module (also used by the follower list), and the
    static header content (title, help url) lives here too — not in
    backend meta.
    UI customization uses slots (e.g. <template #toolicons-extra>),
    exactly like Django blocks.
  -->
  <grid-report-view
    :title="ttt('messages')"
    help-url="user-interface/getting-around/messages.html"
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
import { GridReportView, FormatterCreatorKey, ttt } from '@spa';
import { createObjectGlobals } from '../formatters.js';
import { escapeHtml } from '@common/utils.js';

function attachment(cellvalue) {
  return cellvalue
    ? '<a class="text-decoration-underline" href="/uploads/' +
        escapeHtml(cellvalue) +
        '" target="_blank">.' +
        escapeHtml(cellvalue.split('.').pop().toLowerCase()) +
        '&nbsp;<i class="fa fa-paperclip"></i></a>'
    : '';
}

function createCommentFormatters(options) {
  const shared = createObjectGlobals(options);
  return { globals: { ...shared.globals, attachment } };
}

provide(FormatterCreatorKey, createCommentFormatters);
</script>
