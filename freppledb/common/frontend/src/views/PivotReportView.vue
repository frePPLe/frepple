<!--
  SPDX-FileCopyrightText: 2026 Frepple bv
  SPDX-License-Identifier: MIT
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
import { ttt } from '../i18n';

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
// Frontend-owned static header props win; otherwise the canonical title
// derived from backend meta.
const effectiveTitle = computed(() => props.title ?? routeTitle.value ?? null);
</script>
