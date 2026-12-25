<!--
  SPDX-FileCopyrightText: 2026 Frepple bv
  SPDX-License-Identifier: MIT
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
