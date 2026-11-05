<template>
  <div class="alert alert-warning mt-4" role="alert">
    {{ t('Page not found:') }} {{ $route.path }}.
    <a :href="base + '/'" class="text-decoration-underline ms-2">{{ t('Back to dashboard') }}</a>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useSpaStore } from '../stores/spaStore'
import { t } from '../i18n'

const store = useSpaStore()
const base = computed(() => store.base)
</script>
