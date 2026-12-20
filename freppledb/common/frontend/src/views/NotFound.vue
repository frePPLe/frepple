<!--
  SPDX-FileCopyrightText: 2026 frePPLe bv
  SPDX-License-Identifier: MIT
-->

<template>
  <div class="alert alert-warning mt-4" role="alert">
    {{ ttt('Page not found:') }} {{ $route.path }}.
    <a :href="base + '/'" class="text-decoration-underline ms-2">{{
      ttt('Back to dashboard')
    }}</a>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useSpaStore } from '../stores/spaStore';
import { ttt } from '../i18n';

const store = useSpaStore();
const base = computed(() => store.base);
</script>
