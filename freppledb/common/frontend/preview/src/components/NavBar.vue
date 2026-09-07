<template>
  <div>
    <!-- Main navigation bar -->
    <nav id="nav-menu-header" class="navbar navbar-expand-lg navbar-light bg-light">
      <div class="container-fluid">

        <!-- Branding -->
        <a href="/" class="navbar-brand">
          <img :src="'/static/img/frepple.svg'" alt="frePPLe">
        </a>

        <!-- Mobile toggler -->
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#nav-menu" aria-controls="nav-menu" aria-expanded="false"
                aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Collapsible menu -->
        <div id="nav-menu" class="collapse navbar-collapse">
          <!-- Mobile user menu -->
          <div class="float-end ms-3 d-lg-none">
            <div class="d-flex justify-content-around align-items-center mt-3">
              <div>
                <a class="position-relative nav-link" href="/inbox/">
                  <i id="messages" style="font-size: 1.5em" class="fa fa-envelope-open-o" aria-hidden="true"></i>
                  <span class="position-absolute top-20 start-50 translate-middle badge rounded-pill bg-danger" aria-hidden="true"></span>
                </a>
              </div>
              <div>
                <a href="/preferences/" class="nav-link">
                  <i style="font-size: 1.5em" class="fa fa-user-circle-o"></i>
                </a>
              </div>
              <div>
                <form method="post" action="/data/logout/" class="d-inline">
                  <button type="submit" class="nav-link border-0 bg-transparent p-0">
                    <i style="font-size: 1.5em" class="fa fa-sign-out"></i>
                  </button>
                </form>
              </div>
            </div>
          </div>

          <!-- Mobile search -->
          <form class="navbar-form me-start mt-3 mb-3" role="search">
            <div class="form-group" style="width: 12em">
              <input class="form-control typeahead search-input" type="text" placeholder="&#xf002; Search">
            </div>
          </form>

          <!-- Scenario selector -->
          <ul v-if="user.scenarios && user.scenarios.length > 1" class="nav navbar-nav ms-auto" style="width: 200px;">
            <li class="navbar-item dropdown">
              <a href="#" class="dropdown-toggle form-control pe-3" data-bs-toggle="dropdown"
                 role="button" aria-haspopup="true" aria-expanded="false" id="database" :name="user.scenario.name">
                <span data-bs-toggle="tooltip" data-bs-delay='{"show":2000, "hide":4000}' data-bs-placement="left" data-bs-html="true">
                  {{ user.scenario.description }}
                </span>
              </a>
              <ul class="dropdown-menu dropdown-menu-end">
                <li v-for="sc in user.scenarios" :key="sc.name">
                  <a class="dropdown-item" :data-database="sc.name" @click="selectDatabase(sc.name)">
                    {{ sc.tag }}
                    <span v-if="sc.help_url" @click.stop="openHelp(sc.help_url)" style="float:right" class="fa fa-question-circle"></span>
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
              <a class="nav-link text-nowrap" :id="'nav-' + group[0]" data-bs-toggle="dropdown" role="button" aria-expanded="false">{{ group[0] }}</a>
              <ul class="dropdown-menu" :aria-labelledby="'nav-' + group[0]">
                <template v-for="(item, iIdx) in group[1]" :key="iIdx">
                  <li v-if="item[4] && item[1].separator"><hr class="dropdown-divider"></li>
                  <li v-else-if="item[4]">
                    <a class="dropdown-item text-nowrap"
                       :id="item[1].identifier"
                       :target="item[1].window ? '_blank' : '_self'"
                       :href="menuHref(item)"
                       :data-populated="item[3]"
                       @click.prevent="menuGo(item)">
                      {{ item[0] }}
                    </a>
                  </li>
                </template>
              </ul>
            </li>
          </template>
        </ul>

        <!-- Prototype pages (Vue shell demo) -->
        <ul class="navbar-nav ms-2" id="preview-pages">
          <li class="nav-item">
            <a :href="BASE + '/'" @click.prevent="goPreview('/')"
               :class="{ 'nav-link': true, 'text-nowrap': true, 'active': route.path === '/' }">Dashboard</a>
          </li>
          <li class="nav-item">
            <a :href="BASE + '/inventory-detail'" @click.prevent="goPreview('/inventory-detail')"
               :class="{ 'nav-link': true, 'text-nowrap': true, 'active': route.path === '/inventory-detail' }">Inventory detail</a>
          </li>
          <li class="nav-item">
            <a :href="BASE + '/forecast/editor/'" @click.prevent="goPreview('/forecast/editor/')"
               :class="{ 'nav-link': true, 'text-nowrap': true, 'active': route.path === '/forecast/editor/' }">Forecast editor</a>
          </li>
        </ul>

        <!-- Desktop search -->
        <form class="navbar-form me-start mt-3 mb-3 d-none d-lg-block" role="search">
          <div class="form-group" style="width: 12em">
            <input class="form-control typeahead search-input" type="text" placeholder="&#xf002; Search">
          </div>
        </form>

        <!-- Staff user menu -->
        <div v-if="user.is_staff" id="nav-menu-end" class="collapse navbar-collapse">
          <ul class="nav navbar-nav ms-auto">
            <li class="navbar-item" data-bs-toggle="tooltip" data-bs-html="true" data-bs-placement="bottom"
                style="position:relative" data-bs-title="No unread messages" data-bs-offset="0,7">
              <a class="nav-link" href="/inbox/">
                <i id="messages" style="font-size: 1.5em" class="fa fa-envelope-open-o" aria-hidden="true"></i>
                <span class="position-absolute top-20 start-50 translate-middle badge rounded-pill bg-danger" aria-hidden="true"></span>
                &nbsp;&nbsp;
              </a>
            </li>
            <li class="navbar-item dropdown">
              <a href="#" class="nav-link dropdown-toggle pe-3" data-bs-toggle="dropdown"
                 role="button" aria-haspopup="true" aria-expanded="false">
                <img v-if="user.avatar" :src="user.avatar" class="avatar-sm">
                <i v-else style="font-size: 1.5em" class="fa fa-user-circle-o"></i>
                {{ user.first_name || user.username }}
              </a>
              <ul class="dropdown-menu dropdown-menu-end" style="right: 0 !important; left: auto !important">
                <li><a class="dropdown-item" href="/preferences/">Preferences</a></li>
                <li>
                  <form method="post" action="/data/logout/" class="m-0">
                    <button type="submit" class="dropdown-item">Log out</button>
                  </form>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Breadcrumb navigation -->
    <nav id="nav-breadcrumb-header" class="navbar navbar-expand-lg d-none d-lg-block navbar-light bg-light pt-0">
      <div class="container-fluid">
        <div class="breadcrumbrow row align-items-center" aria-label="breadcrumb">
          <div class="col flex-grow-1">
            <ol class="breadcrumb mb-0" id="breadcrumbs">
              <li id="cockpitcrumb" class="breadcrumb-item"><a href="/">Home</a></li>
              <li v-for="(crumb, idx) in breadcrumbs" :key="idx"
                  :class="{'breadcrumb-item': true, 'active': idx === breadcrumbs.length - 1}"
                  :aria-current="idx === breadcrumbs.length - 1 ? 'page' : undefined">
                {{ crumb.title }}
              </li>
            </ol>
          </div>

          <!-- Scenario selector in breadcrumbs -->
          <ul v-if="user.scenarios && user.scenarios.length > 1" class="nav navbar-nav ms-auto" style="width: 200px;">
            <li class="navbar-item dropdown">
              <a href="#" class="dropdown-toggle form-control pe-3" data-bs-toggle="dropdown"
                 role="button" aria-haspopup="true" aria-expanded="false" id="database" :name="user.scenario.name">
                <span data-bs-toggle="tooltip" data-bs-delay='{"show":2000, "hide":4000}' data-bs-placement="left" data-bs-html="true">
                  {{ user.scenario.tag }}
                </span>
              </a>
              <ul class="dropdown-menu dropdown-menu-end">
                <li v-for="sc in user.scenarios" :key="sc.name">
                  <a class="dropdown-item" :data-database="sc.name" @click="selectDatabase(sc.name)">
                    {{ sc.tag }}
                    <span v-if="sc.help_url" @click.stop="openHelp(sc.help_url)" style="float:right" class="fa fa-question-circle"></span>
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { breadcrumbs, setBreadcrumbs } from '../store'
import { BASE, PREFIX, mirrorUrlFor, menuNav } from '../shellNet'

const route = useRoute()
const menu = ref([])
const user = ref({
  scenarios: [],
  scenario: {},
  is_staff: false,
  messages: 0,
  first_name: '',
  username: '',
  avatar: null
})
const theme = ref('earth')

onMounted(() => {
  menu.value = window.__NAV_DATA__ || []
  if (window.__PREVIEW_DATA__) {
    user.value = window.__PREVIEW_DATA__.user || user.value
    if (window.__PREVIEW_DATA__.breadcrumbs?.length) {
      setBreadcrumbs(window.__PREVIEW_DATA__.breadcrumbs)
    }
    if (window.__PREVIEW_DATA__.theme) {
      theme.value = window.__PREVIEW_DATA__.theme
      loadThemeCSS(theme.value)
    }
  }
  // Refresh the menu when a fragment response advertises a data change
  // (X-Menu-Changed header -> preview-menu-changed event).
  document.addEventListener('preview-menu-changed', refreshMenu)
})

onUnmounted(() => {
  document.removeEventListener('preview-menu-changed', refreshMenu)
})

async function refreshMenu() {
  try {
    const resp = await fetch(`${BASE}/fragments/menu-data/`, { credentials: 'same-origin' })
    if (resp.ok) {
      menu.value = await resp.json()
    }
  } catch (e) {
    console.warn('Failed to refresh the menu:', e)
  }
}

function loadThemeCSS(themeName) {
  const cssPath = `/static/css/${themeName}/bootstrap.min.css`
  const fontsPath = `/static/css/${themeName}/fonts.css`

  const bootstrapLink = document.createElement('link')
  bootstrapLink.rel = 'stylesheet'
  bootstrapLink.href = cssPath

  const fontsLink = document.createElement('link')
  fontsLink.rel = 'stylesheet'
  fontsLink.href = fontsPath

  document.head.appendChild(bootstrapLink)
  document.head.appendChild(fontsLink)
}

function selectDatabase(dbName) {
  // Same page in the new scenario: full reload so all embedded
  // data and fragments re-render under the new scenario prefix.
  const sub = location.pathname.startsWith(BASE)
    ? location.pathname.slice(BASE.length) || '/'
    : '/'
  window.location.href = `/${dbName}/preview` + sub + location.search
}

/** Absolute backend URL of a menu item (scenario prefix honored). */
function backendUrlFor(item) {
  if (!item[1].url) return null
  return (item[1].prefix ? PREFIX : '') + item[1].url
}

/** Shell mirror URL for hover/middle-click (plain anchors + interceptor
 *  keep left-clicks to a single router push). */
function menuHref(item) {
  const backend = backendUrlFor(item)
  if (!backend) return '#'
  return mirrorUrlFor(backend, item[1].window)
}

function menuGo(item) {
  const backend = backendUrlFor(item)
  if (!backend) return
  menuNav(backend, item[1].window)
}

function goPreview(shellPath) {
  // Pretty shell subpaths mirror 1:1 ("/", "/inventory-detail",
  // "/forecast/editor/" with its significant trailing slash).
  menuNav(shellPath, false)
}

function openHelp(url) {
  window.open(url, '_blank')
}
</script>
