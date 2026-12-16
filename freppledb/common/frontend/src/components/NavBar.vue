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
    <!-- Main navigation bar -->
    <nav
      id="nav-menu-header"
      class="navbar navbar-expand-lg navbar-light bg-light"
    >
      <div class="container-fluid">
        <!-- Branding -->
        <slot name="branding">
          <a :href="base + '/'" class="navbar-brand">
            <img
              class="img-fluid"
              style="
                max-height: 3rem;
                height: auto;
                width: auto;
                max-width: 12rem;
              "
              :src="
                theme === 'dark'
                  ? '/static/img/frepple.dark.svg'
                  : '/static/img/frepple.svg'
              "
              :alt="'frePPLe ' + version"
            />
          </a>
        </slot>

        <!-- Mobile toggler -->
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nav-menu"
          aria-controls="nav-menu"
          aria-expanded="false"
          :aria-label="ttt('Toggle navigation')"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div id="nav-menu" class="collapse navbar-collapse">
          <!-- Mobile user menu -->
          <div class="float-end ms-3 d-lg-none">
            <div class="d-flex justify-content-around align-items-center mt-3">
              <div>
                <a
                  class="position-relative nav-link"
                  :href="prefix + '/inbox/'"
                >
                  <i
                    style="font-size: 1.5em"
                    class="fa fa-envelope-open-o"
                    aria-hidden="true"
                  ></i>
                  <span
                    class="position-absolute top-20 start-50 translate-middle badge rounded-pill bg-danger"
                    aria-hidden="true"
                    >{{ unread > 0 ? unread : '' }}</span
                  >
                </a>
              </div>
              <div>
                <a
                  :href="preferencesHref"
                  class="nav-link"
                  @click.prevent="goPreferences"
                >
                  <img
                    v-if="user.avatar"
                    :src="user.avatar"
                    class="avatar-sm"
                  />
                  <i
                    v-else
                    style="font-size: 1.5em"
                    class="fa fa-user-circle-o"
                  ></i>
                </a>
              </div>
              <div>
                <form method="post" action="/data/logout/" class="d-inline">
                  <input
                    type="hidden"
                    name="csrfmiddlewaretoken"
                    :value="csrfToken"
                  />
                  <button
                    type="submit"
                    class="nav-link border-0 bg-transparent p-0"
                  >
                    <i style="font-size: 1.5em" class="fa fa-sign-out"></i>
                  </button>
                </form>
              </div>
            </div>
            <form
              class="navbar-form me-start mt-3 mb-3"
              role="search"
              @submit.prevent
            >
              <div class="form-group" style="width: 12em">
                <input
                  class="form-control typeahead search-input"
                  type="text"
                  :placeholder="'\uf002 ' + ttt('Search')"
                />
              </div>
            </form>
            <ul
              v-if="scenarios.length > 1"
              class="nav navbar-nav ms-auto selectdb"
            >
              <li class="navbar-item dropdown">
                <a
                  href="#"
                  class="dropdown-toggle form-control pe-3"
                  data-bs-toggle="dropdown"
                  role="button"
                  aria-haspopup="true"
                  aria-expanded="false"
                  :name="currentScenario.name"
                >
                  <span
                    data-bs-delay='{"show":2000, "hide":4000}'
                    data-bs-placement="left"
                    v-tooltip="scenarioTooltip"
                    data-bs-html="true"
                    >{{
                      currentScenario.description || currentScenario.tag
                    }}</span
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

          <!-- Main menu groups -->
          <ul class="navbar-nav">
            <template v-for="(group, gIdx) in menu" :key="gIdx">
              <li v-if="group[2]" class="nav-item dropdown">
                <a
                  class="nav-link text-nowrap"
                  :id="'nav-' + group[0]"
                  data-bs-toggle="dropdown"
                  role="button"
                  aria-expanded="false"
                  >{{ group[0] }}</a
                >
                <ul class="dropdown-menu" :aria-labelledby="'nav-' + group[0]">
                  <template v-for="(item, iIdx) in group[1]" :key="iIdx">
                    <li
                      v-if="item[4] && item[1].separator"
                      role="separator"
                      class="dropdown-divider"
                    ></li>
                    <li v-else-if="item[4]">
                      <a
                        class="dropdown-item text-nowrap"
                        :id="item[1].identifier || undefined"
                        :target="item[1].window ? '_blank' : undefined"
                        :rel="item[1].window ? 'noopener' : undefined"
                        :href="itemHref(item)"
                        :data-populated="item[3]"
                        @click.prevent="menuGo(item)"
                        >{{ item[0] }}</a
                      >
                    </li>
                  </template>
                </ul>
              </li>
            </template>
          </ul>

          <!-- Desktop search -->
          <form
            class="navbar-form me-start mt-3 mb-3 d-none d-lg-block"
            role="search"
            @submit.prevent
          >
            <div class="form-group" style="width: 12em">
              <input
                class="form-control typeahead search-input"
                type="text"
                :placeholder="'\uf002 ' + ttt('Search')"
              />
            </div>
          </form>

          <!-- User menu -->
          <div
            v-if="isStaff"
            id="nav-menu-end"
            class="collapse navbar-collapse"
          >
            <ul class="nav navbar-nav ms-auto">
              <slot name="extra_user_context"></slot>
              <li
                class="navbar-item"
                data-bs-html="true"
                data-bs-placement="bottom"
                style="position: relative"
                v-tooltip="
                  unread > 0
                    ? interpolate(ttt('%s unread messages'), [unread])
                    : ttt('No unread messages')
                "
                data-bs-offset="0,7"
              >
                <a class="nav-link" :href="prefix + '/inbox/'">
                  <i
                    id="messages"
                    style="font-size: 1.5em"
                    class="fa fa-envelope-open-o"
                    aria-hidden="true"
                  ></i>
                  <span
                    class="position-absolute top-20 start-50 translate-middle badge rounded-pill bg-danger"
                    aria-hidden="true"
                    >{{ unread > 0 ? unread : '' }}</span
                  >
                  &nbsp;&nbsp;
                </a>
              </li>
              <slot name="license"></slot>
              <li class="navbar-item dropdown">
                <a
                  href="#"
                  class="nav-link dropdown-toggle pe-3"
                  data-bs-toggle="dropdown"
                  role="button"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  <img
                    v-if="user.avatar"
                    :src="user.avatar"
                    class="avatar-sm"
                  />
                  <i
                    v-else
                    style="font-size: 1.5em"
                    class="fa fa-user-circle-o"
                  ></i>
                  {{ user.first_name || user.username }}
                </a>
                <ul
                  class="dropdown-menu dropdown-menu-end"
                  style="right: 0 !important; left: auto !important"
                >
                  <li>
                    <a
                      class="dropdown-item"
                      :href="preferencesHref"
                      @click.prevent="goPreferences"
                      >{{ capfirst(ttt('preferences')) }}</a
                    >
                  </li>
                  <li>
                    <form method="post" action="/data/logout/" class="m-0">
                      <input
                        type="hidden"
                        name="csrfmiddlewaretoken"
                        :value="csrfToken"
                      />
                      <button type="submit" class="dropdown-item">
                        {{ capfirst(ttt('Log out')) }}
                      </button>
                    </form>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';
import { useSpaStore } from '../stores/spaStore';
import { getCsrfToken } from '../api/client';
import { t as ttt, interpolate, capfirst } from '../i18n';
import { routeUrl } from '@spa/router/routeTitle.js';
import { switchScenarioAndNavigate } from '../router/scenario.js';

const store = useSpaStore();
const router = useRouter();
const {
  user,
  menu,
  unreadMessages: unread,
  scenarios,
  currentScenario,
  prefix,
  base,
} = storeToRefs(store);

const theme = computed(() => store.theme);
const version = computed(() => store.ui.version || '');
const isStaff = computed(() => store.isStaff);
const csrfToken = ref(getCsrfToken());

const scenarioTooltip = computed(() =>
  ttt(
    "Select a what-if scenario.<br>Click <a class='text-decoration-underline' href='/execute/#scenario_copy'>here</a> to manage scenarios.",
  ),
);

const preferencesHref = computed(() => `${prefix.value}/preferences/`);

function goPreferences() {
  // Stay inside the SPA shell: the shell owns the /preferences/ route, so
  // changing preferences never triggers a full page reload. Fall back to a
  // plain navigation if the route is unknown (e.g. stale route table).
  try {
    const target = routeUrl('/preferences/', store.prefix);
    const resolved = router.resolve(target);
    if (resolved.matched.length > 0 && resolved.name !== 'not-found') {
      router.push(target);
      return;
    }
  } catch {
    /* fall through to a plain navigation */
  }
  window.location.href = preferencesHref.value;
}

/** Absolute backend URL of a menu item (scenario prefix honored). */
function backendUrlFor(item) {
  if (!item[1] || !item[1].url) return null;
  return (item[1].prefix ? prefix.value : '') + item[1].url;
}

function itemHref(item) {
  if (item[1] && item[1].javascript) return 'javascript:void(0);';
  const backend = backendUrlFor(item);
  if (!backend) return '#';
  // Hover/middle-click should resolve to the in-shell URL, like menuGo.
  // The backend URL already carries the scenario prefix the routes are
  // registered with.
  return backend;
}

/**
 * True when the SPA serves this backend path itself.
 *
 * Only the URLs that have a route in the SPA stay in the shell. Everything
 * else (admin forms, the forecast editor, the API browser, ...) is opened
 * on the server, where Django renders it. Paths carry the scenario prefix
 * the routes are registered with.
 */
function hasSpaRoute(backendPath) {
  try {
    const resolved = router.resolve(backendPath);
    // The catch-all route matches every path: it means "not found".
    return resolved.matched.length > 0 && resolved.name !== 'not-found';
  } catch {
    return false;
  }
}

function menuGo(item) {
  if (item[1] && item[1].javascript) {
    try {
      if (
        item[1].javascript === 'about_show()' &&
        typeof window.about_show === 'function'
      ) {
        window.about_show();
      } else {
        new Function(item[1].javascript)();
      }
    } catch (error) {
      console.error('Failed to execute menu javascript:', error);
    }
    return;
  }
  const url = backendUrlFor(item);
  if (!url) return;
  if (item[1].window || /^(https?:)?\/\//.test(url)) {
    window.open(url, '_blank', 'noopener');
    return;
  }
  if (hasSpaRoute(url)) router.push(url);
  else window.location.href = url;
}

function selectDatabase(dbName) {
  if (!dbName || dbName === currentScenario.value.name) return;
  // In-place scenario switch (no page reload): the store swaps in the
  // prefetched per-scenario data, routes re-register under the new
  // prefix, and we land on the scenario's last breadcrumb or cockpit.
  switchScenarioAndNavigate(router, store, dbName);
}

function openHelp(url) {
  if (url) window.open(url, '_blank', 'noopener');
}

function initSearchTypeahead() {
  const $ = window.jQuery;
  if (!$ || !window.Bloodhound || typeof $.fn.typeahead !== 'function') return;
  const source = new window.Bloodhound({
    datumTokenizer: window.Bloodhound.tokenizers.obj.whitespace('value'),
    queryTokenizer: window.Bloodhound.tokenizers.whitespace,
    remote: {
      url: '/search/',
      // Resolve the scenario prefix at query time: the NavBar lives
      // outside the keyed router-view, so a prefix baked in at mount
      // would keep querying the previous scenario after a switch.
      replace: (_url, query) =>
        `${prefix.value}/search/?term=${encodeURIComponent(query)}`,
    },
  });
  $('.search-input').typeahead(
    { minLength: 2 },
    {
      limit: 1000,
      highlight: true,
      name: 'search',
      display: 'value',
      source,
      templates: {
        suggestion: (data) => {
          if (data.value === null) {
            return (
              '<span><p style="margin-top: 5px; margin-bottom: 1px;">' +
              window.$.jgrid.htmlEncode(data.label) +
              '</p><li role="separator" class="divider"></li></span>'
            );
          }
          let href = prefix.value + data.url;
          if (!data.removeTrailingSlash)
            href += window.admin_escape(data.value) + '/?noautofilter';
          else href += encodeURIComponent(data.value);
          return (
            '<li><a href="' +
            href +
            '" >' +
            window.$.jgrid.htmlEncode(data.display) +
            '</a><div class="tt-external"><a target="_blank" href="' +
            href +
            '">' +
            '<i class="fa fa-external-link" aria-hidden="true"></i></a></div></li>'
          );
        },
      },
    },
  );
}

onMounted(() => {
  csrfToken.value = getCsrfToken();
  initSearchTypeahead();
  store.refreshUnread();
  if (typeof window.breadcrumbs_reflow === 'function')
    window.breadcrumbs_reflow();
});

// Reset the typeahead widget on scenario change: in-flight suggestions and
// the Bloodhound instance belong to the previous scenario's database.
watch(
  () => store.database,
  () => {
    const $ = window.jQuery;
    if (!$ || typeof $.fn.typeahead !== 'function') return;
    try {
      $('.search-input').typeahead('destroy');
    } catch {
      /* already torn down */
    }
    initSearchTypeahead();
  },
);
</script>
