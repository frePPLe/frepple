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
  <div class="legacy-page-wrapper">
    <div v-if="loading" class="legacy-page-loading text-center text-muted py-4">
      <i class="fa fa-spinner fa-spin me-2"></i>Loading...
    </div>
    <div v-else-if="frameFailed" class="alert alert-danger m-3" role="alert">
      {{ ttt('This page failed to load.') }}
      <a
        href=""
        class="text-decoration-underline ms-2"
        @click.prevent="retryFrame"
        >{{ ttt('Retry') }}</a
      >
    </div>
    <iframe
      ref="frame"
      :src="iframeSrc"
      class="legacy-page-frame"
      title="Legacy page"
      @load="onLoad"
    ></iframe>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useSpaStore, getBranding, setDocumentTitle, t as ttt } from '@spa';
import { routeUrl } from '@spa/router/routeTitle.js';
import {
  bindEmbeddedTabNavigation,
  getEmbeddedCrumbTitle,
  handleLegacyFrameLoad,
} from './useLegacyFrame.js';

const route = useRoute();
const router = useRouter();
const store = useSpaStore();
const frame = ref(null);
const loading = ref(true);
// Shell-in-shell retries: one recovery reload, then an error box.
const shellReloads = ref(0);
const frameFailed = ref(false);

const iframeSrc = computed(() => {
  const q = new URLSearchParams(route.query);
  q.set('_server', '1');
  q.set('_embedded', '1');
  const qs = q.toString();
  return route.path + (qs ? '?' + qs : '');
});

watch(
  () => route.fullPath,
  () => {
    loading.value = true;
    shellReloads.value = 0;
    frameFailed.value = false;
    // Deliberately no title reset here: the async iframe title arrives in
    // onLoad while the new entry is current. Resetting now would only flash
    // branding into the new entry if the user leaves before the load.
  },
);

function retryFrame() {
  frameFailed.value = false;
  shellReloads.value = 0;
  loading.value = true;
  if (frame.value) frame.value.src = iframeSrc.value;
}

function onLoad() {
  loading.value = false;
  try {
    const doc = frame.value?.contentDocument;
    if (!doc) return;
    const outcome = handleLegacyFrameLoad(doc, {
      reloadIframe: () => {
        if (frame.value) frame.value.src = iframeSrc.value;
      },
      canReload: shellReloads.value < 1,
    });
    if (outcome === 'reloaded') {
      shellReloads.value += 1;
      return;
    }
    if (outcome === 'shell-loop') {
      frameFailed.value = true;
      return;
    }
    if (outcome === 'outer-login') {
      router.replace(routeUrl('/data/login/', store.prefix));
      return;
    }
    if (outcome === 'outer-denied') {
      router.replace(routeUrl('/permission-denied/', store.prefix));
      return;
    }
    shellReloads.value = 0;
    frameFailed.value = false;
    // Tab-bar clicks navigate the outer SPA router instead of reloading the
    // whole document; unresolvable links keep the target="_top" fallback.
    bindEmbeddedTabNavigation(doc, {
      router,
      prefix: store.prefix || '',
      allowLegacy: true,
    });
    // Native SPA convention: the heading may carry ": post_title"
    // ("Resource Antonio: Edit"), but the breadcrumb and the browser tab
    // use the main title only ("Resource Antonio").
    const crumbTitle = getEmbeddedCrumbTitle(doc, getBranding(store));
    if (crumbTitle) {
      store.pushCrumb(crumbTitle, route.fullPath);
      setDocumentTitle(crumbTitle, store);
    }
  } catch {
    // Cross-origin or inaccessible frame; ignore.
  }
}
</script>
