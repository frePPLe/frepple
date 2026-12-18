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

<!--
  Slots available for override (each renders default content unless replaced):
  - `filter`: Custom filter UI inside the detail header.
  Slot props: none are bound today; views forward `scope` empty for future use.
-->
<template>
  <!-- Report title + tools (mirrors admin/base.html content_title/tools) -->
  <div class="row mt-3">
    <div class="col">
      <h1 style="position: relative">
        {{ title
        }}<small>
          <slot name="filter"></slot>
          &nbsp;&nbsp;<span id="curerror"></span>
        </small>
      </h1>
    </div>
    <div class="col-auto d-flex ms-auto">
      <h1 v-if="showFollow">
        <button
          class="btn btn-sm btn-primary text-capitalize"
          :data-pk="followPk"
          :data-model="followModel"
          onclick="window.follow && window.follow.get(event, this)"
          data-bs-placement="left"
          v-tooltip="
            capfirst(
              ttt('Get a notification in your inbox when there is activity'),
            )
          "
        >
          {{ following ? capfirst(ttt('Following')) : capfirst(ttt('Follow')) }}
        </button>
      </h1>
      <h1 v-if="help_url">
        <a
          class="ms-1"
          :href="'/static/doc/' + help_url"
          target="_blank"
          data-bs-placement="top"
          data-bs-offset="0,7"
          v-tooltip="capfirst(ttt('help'))"
        >
          <span class="fa fa-question"></span>
        </a>
      </h1>
    </div>
  </div>

  <!-- Object tabs on detail pages (mirrors {% tabs %} tag).
       SPA tabs navigate via the router so this header persists;
       admin tabs (edit/messages) stay plain full-page links. -->
  <div v-if="tabs.length" class="row">
    <div id="tabs" class="col-auto form-inline ms-auto mb-1">
      <ul class="nav nav-tabs">
        <li v-for="tab in tabs" :key="tab.name" class="nav-item">
          <a
            class="nav-link text-reset"
            :class="{ active: tab.active }"
            :href="tab.url"
            :target="isSpaTab(tab) ? undefined : '_self'"
            @click="onTabClick($event, tab)"
            >{{ capfirst(tab.label) }}</a
          >
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useSpaStore } from '../../stores/spaStore';
import { capfirst, t as ttt } from '../../i18n';
import { resolveRouteTitle } from '../../router/routeTitle';

const props = defineProps({
  meta: { type: Object, required: true },
  // Frontend-owned overrides (static per-view content lives in the view,
  // not in backend meta). Null falls back to the meta value so unmigrated
  // reports keep working during the migration.
  title: { type: String, default: null },
  postTitle: { type: String, default: null },
  helpUrl: { type: String, default: null },
});

const router = useRouter();
const route = useRoute();
const store = useSpaStore();

// Route-level title function (alongside reportKey) wins so the header
// matches the breadcrumb and tab title; then frontend-owned props;
// then backend meta.
const routeTitle = computed(() =>
  resolveRouteTitle(route, props.meta ? props.meta.title : null, store),
);
// Mirrors admin/base.html: "{{title}}: {{post_title}}" (both capfirst).
// Frontend-owned props win over backend meta when provided.
const title = computed(() => {
  // A greedy route parameter can leak the URL's trailing slash into the
  // title ("Resource Antonio/"); never join that with ": post_title".
  const t = capfirst(
    routeTitle.value ?? props.title ?? props.meta.title ?? '',
  ).replace(/\/+$/, '');
  const p = capfirst(props.postTitle ?? props.meta.post_title ?? '');
  if (t && p) return `${t}: ${p}`;
  return p || t || '';
});
const help_url = computed(() => props.helpUrl ?? props.meta.help_url);
const tabs = computed(() => props.meta.tabs || []);
const single = computed(
  () => Array.isArray(props.meta.args) && props.meta.args.length > 0,
);
const followModel = computed(() =>
  props.meta.model
    ? `${props.meta.model.app_label}.${props.meta.model.model_name}`
    : '',
);
const followPk = computed(() => props.meta.object_id || '');
const showFollow = computed(
  () => single.value && !!followPk.value && !!followModel.value,
);
const following = computed(() => props.meta.following === true);

// Every tab, including admin tabs (edit/messages), is resolved in-shell:
// native reports mount their SPA route, admin tabs mount the iframe-legacy
// route, so tab switches never reload the whole document.
function isSpaTab(tab) {
  return !!tab;
}

function stripToSpaPath(url) {
  if (!url) return null;
  try {
    let path = url;
    // Tab urls are built as prefix + reverse(view); drop query for resolve.
    const q = path.indexOf('?');
    const query = q >= 0 ? path.slice(q) : '';
    path = q >= 0 ? path.slice(0, q) : path;
    // Routes are registered with the scenario prefix baked in: only
    // same-scenario urls resolve in-shell. The catch-all route matches
    // every path: it means "not found", so fall back to a full-page load
    // for those (mirrors NavBar.hasSpaRoute).
    const prefix = store.prefix || '';
    if (prefix && !(path === prefix || path.startsWith(prefix + '/')))
      return null;
    if (!path.startsWith('/')) path = '/' + path;
    const resolved = router.resolve(path);
    if (!resolved || !resolved.matched || !resolved.matched.length) return null;
    if (resolved.name === 'not-found') return null;
    return path + query;
  } catch {
    return null;
  }
}

function onTabClick(event, tab) {
  if (!isSpaTab(tab)) return; // let the browser do a full-page load
  const target = stripToSpaPath(tab.url);
  if (!target) return; // unknown route: fall back to full-page load
  event.preventDefault();
  router.push(target);
}
</script>
