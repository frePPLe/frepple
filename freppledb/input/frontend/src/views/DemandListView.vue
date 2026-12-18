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
    Demand list screens: /data/input/demand/, /data/input/demand/... .
    Owned by the input app: the cell formatters are imported here (engine
    interop lives in the input-owned charts module) and the grid installs
    them as globals. The static header content (title, help url,
    empty-state message) lives here too — not in backend meta.
    UI customization uses slots
    (e.g. <template #toolicons-extra>), exactly like Django blocks.
  -->
  <grid-report-view
    :title="ttt('sales orders')"
    help-url="modeling-wizard/master-data/sales-orders.html"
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
      <h3>{{ ttt('Define sales orders') }}</h3>
      <br />
      {{
        ttt(
          'The sales orders table contains all the orders placed by your customers.',
        )
      }}<br /><br />
      {{
        ttt(
          'Orders in the status "open" are still be delivered and will be planned.',
        )
      }}<br /><br />
      {{
        ttt(
          'Orders in the status "closed" represent the sales history, and are used to compute a statistical sales forecast for the future.',
        )
      }}<br /><br />
      <br /><br />
      <div role="group" class="btn-group btn-group-justified">
        <a :href="prefix + '/data/input/demand/add/'" class="btn btn-primary"
          >{{ ttt('Create a single sales order') }}<br />{{
            ttt('in a form')
          }}</a
        >
        <a
          :href="prefix + '/wizard/load/production/?currentstep=2'"
          class="btn btn-primary"
          >{{ ttt('Wizard to upload sale orders') }}<br />{{
            ttt('from a spreadsheet')
          }}</a
        >
      </div>
      <br />
    </template>
  </grid-report-view>
</template>

<script setup>
import { provide } from 'vue';
import { GridReportView, FormatterCreatorKey, useSpaStore } from '@spa';
import { ttt } from '@spa/common/vueI18n.js';
import { createDemandFormatters } from '../charts/grid/formatters.js';

const store = useSpaStore();
const prefix = store.prefix || '';

provide(FormatterCreatorKey, createDemandFormatters);
</script>
