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
    <frepple-grid v-else-if="meta" :meta="meta" :origin="origin" :search="search" :formatter-factory="formatterFactory" :tree-factory="treeFactory" />
  </div>
</template>

<script setup>
import FreppleGrid from '../components/grid/FreppleGrid.vue'
import NotFound from './NotFound.vue'
import { useReportScreen } from '../composables/useReportScreen'
import { t } from '../i18n'

defineProps({
  // Owned by the app route that declares this screen (the routes are the
  // registry): a factory returning cell-formatter globals for the colmodel.
  formatterFactory: { type: Function, default: null },
  // Same for tree renderers (pegging / supply path force graphs).
  treeFactory: { type: Function, default: null },
})

// Grid reports, including the tree variants (pegging).
const { meta, loading, error, isNotFound, reload, origin, search } = useReportScreen(['grid', 'pegging'])
</script>
