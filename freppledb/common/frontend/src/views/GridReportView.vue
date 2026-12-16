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
  <div>
    <div v-if="loading" class="text-center mt-5">
      <div class="spinner-border" role="status" aria-hidden="true"></div>
    </div>
    <not-found v-else-if="isNotFound" />
    <div v-else-if="error" class="alert alert-danger m-3" role="alert">
      {{ ttt('Failed to load this report.') }}
      <a
        href=""
        class="text-decoration-underline ms-2"
        @click.prevent="reload"
        >{{ ttt('Retry') }}</a
      >
    </div>
    <frepple-grid
      v-else-if="meta"
      :meta="meta"
      :origin="origin"
      :search="search"
      :title="effectiveTitle"
      :post-title="postTitle"
      :help-url="helpUrl"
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
      <template #empty-message="scope"
        ><slot name="empty-message" v-bind="scope"
      /></template>
    </frepple-grid>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import FreppleGrid from '../components/grid/FreppleGrid.vue';
import NotFound from './NotFound.vue';
import { useReportScreen } from '../composables/useReportScreen';
import { t as ttt } from '../i18n';

// Frontend-owned header overrides (static per-view content); null falls
// back to the route title function, then to backend meta so unmigrated
// reports keep working.
const props = defineProps({
  title: { type: String, default: null },
  postTitle: { type: String, default: null },
  helpUrl: { type: String, default: null },
});

// Grid reports, including the tree variants (pegging).
const {
  meta,
  loading,
  error,
  isNotFound,
  reload,
  origin,
  search,
  title: routeTitle,
} = useReportScreen(['grid', 'pegging']);
// Route title function wins (header/crumb/tab stay consistent); otherwise
// keep the legacy props.title override.
const effectiveTitle = computed(() => routeTitle.value ?? props.title ?? null);
</script>
