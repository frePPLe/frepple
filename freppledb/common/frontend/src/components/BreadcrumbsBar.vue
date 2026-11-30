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
  <nav
    id="nav-breadcrumb-header"
    class="navbar navbar-expand-lg d-none d-lg-block navbar-light bg-light pt-0"
  >
    <div class="container-fluid">
      <div class="breadcrumbrow row align-items-center" aria-label="breadcrumb">
        <div class="col flex-grow-1">
          <ol class="breadcrumb mb-0" id="breadcrumbs">
            <li id="cockpitcrumb" class="breadcrumb-item">
              <a :href="base + '/'" @click.prevent="go('/')">{{
                capfirst(t('home'))
              }}</a>
            </li>
            <li
              v-for="(crumb, idx) in breadcrumbs"
              :key="idx"
              :class="{
                'breadcrumb-item': true,
                active: idx === breadcrumbs.length - 1,
              }"
              :aria-current="
                idx === breadcrumbs.length - 1 ? 'page' : undefined
              "
            >
              <a
                v-if="idx < breadcrumbs.length - 1"
                :href="base + normalize(crumb.url)"
                @click.prevent="go(crumb.url)"
                >{{ crumb.title }}</a
              >
              <template v-else>{{ crumb.title }}</template>
            </li>
          </ol>
        </div>

        <ul v-if="scenarios.length > 1" class="nav navbar-nav ms-auto selectdb">
          <li class="navbar-item dropdown">
            <a
              href="#"
              class="dropdown-toggle form-control pe-3"
              data-bs-toggle="dropdown"
              role="button"
              aria-haspopup="true"
              aria-expanded="false"
              id="database"
              :name="currentScenario.name"
            >
              <span
                data-bs-delay='{"show":2000, "hide":4000}'
                data-bs-placement="left"
                v-tooltip="scenarioTooltip"
                data-bs-html="true"
                >{{ currentScenario.tag }}</span
              >
            </a>
            <ul class="dropdown-menu dropdown-menu-end">
              <li v-for="sc in scenarios" :key="sc.name">
                <a
                  class="dropdown-item"
                  href="#"
                  :data-database="sc.name"
                  @click.prevent="selectDatabase(sc.name)"
                >
                  {{ sc.tag }}
                  <span
                    v-if="sc.help_url"
                    @click.stop.prevent="openHelp(sc.help_url)"
                    style="float: right"
                    class="fa fa-question-circle"
                  ></span>
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed, onMounted, nextTick } from 'vue';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';
import { useSpaStore } from '../stores/spaStore';
import { t, capfirst } from '../i18n';

const store = useSpaStore();
const router = useRouter();
const { breadcrumbs, scenarios, currentScenario, base, prefix } =
  storeToRefs(store);

const scenarioTooltip = computed(() =>
  t(
    "Select a what-if scenario.<br>Click <a class='text-decoration-underline' href='/execute/#scenario_copy'>here</a> to manage scenarios.",
  ),
);

function normalize(url) {
  if (!url) return '/';
  return url.startsWith('/') ? url : '/' + url;
}

/** Strip the scenario prefix to get a router path. */
function spaPath(url) {
  let path = normalize(url);
  if (
    prefix.value &&
    (path === prefix.value || path.startsWith(prefix.value + '/'))
  ) {
    path = path.slice(prefix.value.length) || '/';
  }
  // Backward compat for old /spa/* bookmarks.
  if (path === '/spa' || path.startsWith('/spa/')) {
    path = path.slice('/spa'.length) || '/';
  }
  return path;
}

function go(shellPath) {
  router.push(spaPath(shellPath));
}

function selectDatabase(dbName) {
  if (!dbName || dbName === currentScenario.value.name) return;
  const targetPrefix = dbName === 'default' ? '' : `/${dbName}`;
  window.location.href = `${targetPrefix}/`;
}

function openHelp(url) {
  if (url) window.open(url, '_blank', 'noopener');
}

onMounted(() => {
  nextTick(() => {
    if (typeof window.breadcrumbs_reflow === 'function')
      window.breadcrumbs_reflow();
  });
});
</script>
