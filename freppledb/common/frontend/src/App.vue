<template>
  <div>
    <div
      v-if="isLoading"
      class="progress rounded-0"
      style="position: fixed; top: 0; left: 0; width: 100%; height: 3px; z-index: 10500"
      role="progressbar"
      aria-label="Loading"
    >
      <div class="progress-bar progress-bar-striped progress-bar-animated w-100"></div>
    </div>

    <nav-bar v-if="!isPublicRoute"></nav-bar>
    <breadcrumbs-bar v-if="!isPublicRoute"></breadcrumbs-bar>

    <div class="container-fluid" id="workarea">
      <div v-if="store.error && !isPublicRoute" class="alert alert-danger m-3" role="alert">
        {{ t('Failed to load application state.') }}
        <a href="" class="text-decoration-underline ms-2" @click.prevent="reload">{{ t('Retry') }}</a>
      </div>
      <router-view></router-view>
    </div>

    <time-buckets-modal v-if="!isPublicRoute"></time-buckets-modal>
    <div id="popup" class="modal fade" role="dialog" tabindex="-1"></div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import NavBar from './components/NavBar.vue'
import BreadcrumbsBar from './components/BreadcrumbsBar.vue'
import TimeBucketsModal from './components/TimeBucketsModal.vue'
import { useSpaStore } from './stores/spaStore'
import { t } from './i18n'

const store = useSpaStore()
const route = useRoute()
const isLoading = computed(() => store.loading)
const isPublicRoute = computed(() => !!route.meta?.public)

function reload() {
  window.location.reload()
}
</script>
