<!--
  SPDX-FileCopyrightText: 2026 frePPLe bv
  SPDX-License-Identifier: MIT
-->

<!-- Forwards GridReportView/FreppleGrid slots with scope: `save_undo_buttons`, `toolicons`, `toolicons-extra`, `after_table`. Override with <template #name="scope"> in the parent. -->
<template>
  <!--
    Delivery order list screens: /data/input/deliveryorder/, ... .
    Owned by the input app: the cell formatters are imported here (engine
    interop lives in the input-owned charts module) and the grid installs
    them as globals. The help url is static and lives here; the title and
    post_title stay on backend meta because the item/consumed drilldowns
    report dynamic titles (see DeliveryOrderList.extra_context).
    UI customization uses slots
    (e.g. <template #toolicons-extra>), exactly like Django blocks.
  -->
  <grid-report-view help-url="model-reference/delivery-orders.html">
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
import { GridReportView, FormatterCreatorKey } from '@spa';
import { createDeliveryOrderFormatters } from '../charts/grid/formatters.js';

provide(FormatterCreatorKey, createDeliveryOrderFormatters);
</script>
