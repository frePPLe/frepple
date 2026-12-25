<!--
  SPDX-FileCopyrightText: 2026 Frepple bv
  SPDX-License-Identifier: MIT
-->

<!-- Forwards GridReportView/FreppleGrid slots with scope: `save_undo_buttons`, `toolicons`, `toolicons-extra`, `after_table`, `empty-message`. Override with <template #name="scope"> in the parent. -->
<template>
  <!--
    Follower list screen: /data/common/follower/.
    Owned by the common app: the shared object formatter comes from the
    common formatters module (also used by the comment list), and the
    static header content (title, empty-state message) lives here too —
    not in backend meta.
    UI customization uses slots (e.g. <template #toolicons-extra>),
    exactly like Django blocks.
  -->
  <grid-report-view :title="ttt('following')">
    <template #empty-message>
      <h3>{{ ttt('You are not following any objects yet') }}</h3>
      <br />
      {{
        ttt(
          'All reports where you edit or review an object have a follow button in the upper right corner.',
        )
      }}<br />
      <br />
      {{
        ttt(
          'You will get messages in your inbox when there is any activity on objects you follow.',
        )
      }}<br />
      <br />
      <img
        style="border-radius: 10px; max-width: 180px"
        :src="'/static/img/inbox_and_following.png'"
      />
      <br />
    </template>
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

provide(FormatterCreatorKey, createObjectGlobals);
</script>
