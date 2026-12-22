<!--
  SPDX-FileCopyrightText: 2026 frePPLe bv
  SPDX-License-Identifier: MIT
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
                capfirst(ttt('home'))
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
                :href="crumb.url"
                @click.prevent="go(crumb.url)"
                >{{ crumb.title }}</a
              >
              <template v-else>{{ crumb.title }}</template>
            </li>
          </ol>
        </div>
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
  </nav>
</template>

<script setup>
import { computed, onMounted, nextTick } from 'vue';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';
import { useSpaStore } from '../stores/spaStore';
import { routeUrl } from '@spa/router/routeTitle.js';
import { switchScenarioAndNavigate } from '../router/scenario.js';
import { ttt, capfirst } from '../i18n';

const store = useSpaStore();
const router = useRouter();
const { breadcrumbs, scenarios, currentScenario, base, prefix } =
  storeToRefs(store);

const scenarioTooltip = computed(() =>
  ttt(
    "Select a what-if scenario.<br>Click <a class='text-decoration-underline' href='/execute/#scenario_copy'>here</a> to manage scenarios.",
  ),
);

function normalize(url) {
  if (!url) return '/';
  return url.startsWith('/') ? url : '/' + url;
}

/**
 * Navigate to a stored shell URL. Trails are stored with the scenario
 * prefix baked in (route fullPaths), so they push as-is; bare paths
 * (e.g. the cockpit link) gain the current prefix.
 */
function go(shellPath) {
  let url = normalize(shellPath);
  if (url === '/spa' || url.startsWith('/spa/')) {
    url = routeUrl(url.slice('/spa'.length) || '/', store.prefix);
  } else {
    const p = prefix.value || '';
    if (p && url !== p && !url.startsWith(p + '/')) {
      url = routeUrl(url, store.prefix);
    }
  }
  router.push(url);
}

function selectDatabase(dbName) {
  if (!dbName || dbName === currentScenario.value.name) return;
  // In-place scenario switch (no page reload): restores the scenario's
  // breadcrumb trail (or its cockpit page) once its data is applied.
  switchScenarioAndNavigate(router, store, dbName);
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
