<template>
  <div>
    <div v-if="loading" class="text-center mt-5">
      <div class="spinner-border" role="status" aria-hidden="true"></div>
    </div>
    <not-found v-else-if="isNotFound" />
    <div v-else-if="error" class="alert alert-danger m-3" role="alert">
      {{ t('Failed to load this report.') }}
      <a href="" class="text-decoration-underline ms-2" @click.prevent="reload">{{ t('Retry') }}</a>
    </div>
    <frepple-pivot-grid v-else-if="meta" :meta="meta" :origin="origin" :search="search" />
  </div>
</template>

<script setup>
import FrepplePivotGrid from '../components/grid/FrepplePivotGrid.vue'
import NotFound from './NotFound.vue'
import { useReportScreen } from '../composables/useReportScreen'
import { t } from '../i18n'

// Cross-tabulation reports, rendered with the D3 chart renderers.
const { meta, loading, error, isNotFound, reload, origin, search } = useReportScreen(['pivot'])
</script>
