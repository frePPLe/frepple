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
import { useRoute } from 'vue-router';
import { useSpaStore, setExactTitle } from '@spa';

const route = useRoute();
const store = useSpaStore();
const frame = ref(null);
const loading = ref(true);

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
    // Deliberately no title reset here: the async iframe title arrives in
    // onLoad while the new entry is current. Resetting now would only flash
    // branding into the new entry if the user leaves before the load.
  },
);

function onLoad() {
  loading.value = false;
  try {
    const doc = frame.value?.contentDocument;
    if (!doc) return;
    const docTitle = (doc.title || '').trim();
    if (docTitle) {
      store.pushCrumb(docTitle, route.fullPath);
      // The classic page already renders "Title - Branding".
      setExactTitle(docTitle, store);
    }
    // Keep embedded navigation inside the iframe. Links/forms may lose query
    // flags. Detail tab-bar links are the exception: they must navigate the
    // outer SPA shell (target _top), not the iframe, so report tabs open
    // their native SPA route instead of a classic page inside the frame.
    doc.querySelectorAll('a[href]').forEach((a) => {
      const href = a.getAttribute('href');
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('javascript:') ||
        href.startsWith('mailto:')
      )
        return;
      try {
        const url = new URL(href, doc.baseURI);
        if (url.origin !== window.location.origin) return;
        if (a.closest('#tabs')) {
          url.searchParams.delete('_server');
          url.searchParams.delete('_embedded');
          a.setAttribute('href', url.pathname + url.search + url.hash);
          a.setAttribute('target', '_top');
          return;
        }
        if (!url.searchParams.has('_embedded'))
          url.searchParams.set('_embedded', '1');
        if (!url.searchParams.has('_server'))
          url.searchParams.set('_server', '1');
        a.setAttribute('href', url.pathname + url.search + url.hash);
      } catch {
        /* ignore */
      }
    });
    doc.querySelectorAll('form').forEach((form) => {
      try {
        const action = form.getAttribute('action') || doc.location.pathname;
        const url = new URL(action, doc.baseURI);
        if (url.origin !== window.location.origin) return;
        if (!url.searchParams.has('_embedded'))
          url.searchParams.set('_embedded', '1');
        if (!url.searchParams.has('_server'))
          url.searchParams.set('_server', '1');
        form.setAttribute('action', url.pathname + url.search + url.hash);
      } catch {
        /* ignore */
      }
    });
  } catch {
    // Cross-origin or inaccessible frame; ignore.
  }
}
</script>
