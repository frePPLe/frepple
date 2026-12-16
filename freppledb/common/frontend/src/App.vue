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

<template>
  <div>
    <div
      v-if="isLoading"
      class="progress rounded-0"
      style="
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 3px;
        z-index: 10500;
      "
      role="progressbar"
      aria-label="Loading"
    >
      <div
        class="progress-bar progress-bar-striped progress-bar-animated w-100"
      ></div>
    </div>

    <nav-bar v-if="!isPublicRoute">
      <template v-if="store.navbarSlots.branding" #branding>
        <component :is="store.navbarSlots.branding" />
      </template>
      <template v-if="store.navbarSlots.extra_user_context" #extra_user_context>
        <component :is="store.navbarSlots.extra_user_context" />
      </template>
      <template v-if="store.navbarSlots.license" #license>
        <component :is="store.navbarSlots.license" />
      </template>
    </nav-bar>
    <breadcrumbs-bar v-if="!isPublicRoute"></breadcrumbs-bar>

    <div class="container-fluid" id="workarea">
      <div
        v-if="store.error && !isPublicRoute"
        class="alert alert-danger m-3"
        role="alert"
      >
        {{ ttt('Failed to load application state.') }}
        <a
          href=""
          class="text-decoration-underline ms-2"
          @click.prevent="reload"
          >{{ ttt('Retry') }}</a
        >
      </div>
      <!-- Keyed by scenario so an in-place scenario switch tears every
        screen down and remounts it with the new scenario's data,
        exactly like a page reload would. Path/query changes reuse
        components exactly as before. -->
      <router-view :key="store.database"></router-view>
    </div>

    <time-buckets-modal v-if="!isPublicRoute"></time-buckets-modal>
    <div id="popup" class="modal fade" role="dialog" tabindex="-1"></div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import NavBar from './components/NavBar.vue';
import BreadcrumbsBar from './components/BreadcrumbsBar.vue';
import TimeBucketsModal from './components/TimeBucketsModal.vue';
import { useSpaStore } from './stores/spaStore';
import { t as ttt } from './i18n';

const store = useSpaStore();
const route = useRoute();
const isLoading = computed(() => store.loading);
const isPublicRoute = computed(() => !!route.meta?.public);

function reload() {
  window.location.reload();
}
</script>
