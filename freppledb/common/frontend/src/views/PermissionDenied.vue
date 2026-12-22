<!--
  SPDX-FileCopyrightText: 2026 frePPLe bv
  SPDX-License-Identifier: MIT
-->

<!--
  In-shell equivalent of the legacy 403 "Permission denied" page.
  Route guards redirect here when the user lacks the permission or the
  superuser flag a screen requires; the backend still enforces every
  action server-side.
-->
<template>
  <div class="alert alert-danger mt-4" role="alert">
    <h2>{{ capfirst(ttt('Permission denied')) }}</h2>
    <a :href="base + '/'" class="text-decoration-underline">{{
      ttt('Back to dashboard')
    }}</a>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useSpaStore } from '../stores/spaStore';
import { ttt, capfirst } from '../i18n';

const store = useSpaStore();
const base = computed(() => store.base);
</script>
