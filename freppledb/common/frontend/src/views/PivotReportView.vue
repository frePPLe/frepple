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

<!-- Forwards PivotReportView/FrepplePivotGrid slots with scope: `toolicons`, `toolicons-extra`. Override with <template #name="scope"> in the parent. -->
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
    <frepple-pivot-grid
      v-else-if="meta"
      :meta="meta"
      :origin="origin"
      :search="search"
      :title="effectiveTitle"
      :post-title="postTitle"
      :help-url="helpUrl"
    >
      <template #toolicons="scope"
        ><slot name="toolicons" v-bind="scope"
      /></template>
      <template #toolicons-extra="scope"
        ><slot name="toolicons-extra" v-bind="scope"
      /></template>
    </frepple-pivot-grid>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import FrepplePivotGrid from '../components/grid/FrepplePivotGrid.vue';
import NotFound from './NotFound.vue';
import { useReportScreen } from '../composables/useReportScreen';
import { t as ttt } from '../i18n';

// Cross-tabulation reports, rendered with the D3 chart renderers.
// Frontend-owned header overrides (static per-view content); null falls
// back to the route title function, then to backend meta so unmigrated
// reports keep working.
const props = defineProps({
  title: { type: String, default: null },
  postTitle: { type: String, default: null },
  helpUrl: { type: String, default: null },
});
const {
  meta,
  loading,
  error,
  isNotFound,
  reload,
  origin,
  search,
  title: routeTitle,
} = useReportScreen(['pivot']);
// Route title function wins (header/crumb/tab stay consistent); otherwise
// keep the legacy props.title override.
const effectiveTitle = computed(() => routeTitle.value ?? props.title ?? null);
</script>
