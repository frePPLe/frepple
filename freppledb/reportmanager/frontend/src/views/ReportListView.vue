<!--
  SPDX-FileCopyrightText: 2026 frePPLe bv
  SPDX-License-Identifier: MIT
-->

<!-- Forwards GridReportView/FreppleGrid slots with scope: `save_undo_buttons`, `toolicons`, `toolicons-extra`, `after_table`, `empty-message`. Override with <template #name="scope"> in the parent. -->
<template>
  <!--
    Saved-SQL-reports list screen.
    Owned by the reportmanager app: the cell formatters are defined here
    (used only by this view), and the static header content (title, help
    url, empty-state message) lives here too — not in backend meta.
    UI customization uses slots
    (e.g. <template #toolicons-extra>), exactly like Django blocks.
  -->
  <grid-report-view
    :title="ttt('my reports')"
    help-url="user-interface/report-manager.html"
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
    <template #empty-message>
      <h3>
        {{ ttt("You didn't find the exact report you need? Do not despair!") }}
      </h3>
      <br />
      {{ ttt('You can add custom reports by writing a SQL query.') }}<br />
      <br />
      {{ ttt('Your custom report will show up in the navigation menu.') }}<br />
      {{
        ttt(
          'It will have the same filter, sort and export functionalities as all other reports.',
        )
      }}<br />
      {{
        ttt(
          'You can choose to keep the report private or share it with other users.',
        )
      }}<br />
      <br /><br />
      <router-link
        class="btn btn-primary"
        :to="routeUrl('/data/reportmanager/sqlreport/add/', store.prefix)"
        >{{ ttt('Add custom report') }}</router-link
      >
      <br />
    </template>
  </grid-report-view>
</template>

<script setup>
import { provide } from 'vue';
import {
  GridReportView,
  FormatterCreatorKey,
  useSpaStore,
} from '@spa';
import { ttt } from '@spa/common/vueI18n.js';
import { routeUrl } from '@spa/router/routeTitle.js';
import { escapeHtml } from '@common/utils.js';

const store = useSpaStore();
const prefix = store.prefix || '';

function reportlink(cellvalue, options, row) {
  return (
    '<a href="' +
    prefix +
    '/reportmanager/' +
    row.id +
    '/">' +
    escapeHtml(cellvalue) +
    '<span class="ps-2 fa fa-caret-right"></span></a><br>'
  );
}

function createReportFormatters() {
  return {
    globals: { reportlink, dont_show_related_objects_for_deletion: true },
  };
}

provide(FormatterCreatorKey, createReportFormatters);
</script>
