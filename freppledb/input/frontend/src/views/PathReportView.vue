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
    <path-view v-else-if="meta" :meta="meta" :origin="origin" :search="search" :tree-factory="treeFactory" />
  </div>
</template>

<script setup>
import PathView from './PathView.vue'
import { useReportScreen, NotFound, t } from '@spa'

defineProps({
  // Owned by the app route that declares this screen (the routes are the
  // registry): a factory turning options into the D3 path renderer.
  treeFactory: { type: Function, default: null },
})

// The supply path (upstream) and where-used (downstream) tree screens.
const { meta, loading, error, isNotFound, reload, origin, search } = useReportScreen(['path'])
</script>
