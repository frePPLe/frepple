<!--
  SPDX-FileCopyrightText: 2026 Frepple bv
  SPDX-License-Identifier: MIT
-->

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
    <calendar-detail-view
      v-else-if="meta"
      :meta="meta"
      :origin="origin"
      :search="search"
    />
  </div>
</template>

<script setup>
import CalendarDetailView from './CalendarDetailView.vue';
import { useReportScreen, NotFound } from '@spa';
import { ttt } from '@spa/common/vueI18n.js';

// The calendar detail screen, showing the buckets of a single calendar.
const { meta, loading, error, isNotFound, reload, origin, search } =
  useReportScreen(['calendardetail']);
</script>
