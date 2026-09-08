/**
 * Shell networking + navigation layer for the Vue preview shell.
 *
 * Backend pages render from their canonical origin URLs, but execute
 * inside the shell. This module keeps the two worlds consistent:
 *  - BASE: shell base URL, "<prefix>/preview" ("/preview" or "/<db>/preview")
 *  - loadFragment(): fetch a fragment endpoint with 401/409 handling
 *  - __previewNav(): route any navigation (same-tab in-shell or new tab)
 *  - click interceptor: same-origin backend links stay in the shell
 *  - ajaxPrefilter: shell-scope library requests aimed at the shell page
 *    itself (e.g. upload.save POSTing to location.pathname) are rewritten
 *    to the current fragment origin
 *  - lib wraps: shell-scope frepple.js navigations that must stay in-shell
 */

const PREVIEW_DATA = window.__PREVIEW_DATA__ || {};

export const BASE = PREVIEW_DATA.base || '/preview';

// Scenario prefix: BASE without the trailing "/preview" ("" or "/<db>").
export const PREFIX = BASE.endsWith('/preview')
  ? BASE.slice(0, -'/preview'.length)
  : '';

// Pretty shell routes and the backend origins they render.
// NOTE: the forecast route keeps its trailing slash on purpose: the
// forecast bundle parses window.location.pathname.split('/editor/')[1]
// to detect an item argument, and only the trailing-slash form yields
// "" (no item) exactly like the backend origin /forecast/editor/.
const SHELL_TO_BACKEND = {
  '/': '/',
  '/inventory-detail': '/data/input/operationplanmaterial/',
  '/forecast/editor/': '/forecast/editor/',
};
const BACKEND_TO_SHELL = Object.fromEntries(
  Object.entries(SHELL_TO_BACKEND).map(([shell, backend]) => [backend, shell])
);

export function backendForShell(shellPath) {
  return SHELL_TO_BACKEND[shellPath] ?? shellPath;
}

export function shellForBackend(backendPath) {
  return BACKEND_TO_SHELL[backendPath] ?? backendPath;
}

/** Absolute backend origin rendered by the currently displayed page. */
export function currentOrigin() {
  const sub = location.pathname.startsWith(BASE)
    ? location.pathname.slice(BASE.length) || '/'
    : '/';
  return PREFIX + backendForShell(sub);
}

// Fragment-owned timers (e.g. dashboard widget 5s refresh) must be
// torn down when the shell navigates away, otherwise the global
// interval keeps firing against the next page's DOM.
let activeFragmentIntervals = [];
let activeFragmentTimeouts = [];

function clearFragmentTimers() {
  for (const id of activeFragmentIntervals) {
    try { clearInterval(id); } catch (e) { /* ignore */ }
  }
  for (const id of activeFragmentTimeouts) {
    try { clearTimeout(id); } catch (e) { /* ignore */ }
  }
  activeFragmentIntervals = [];
  activeFragmentTimeouts = [];
}

/** Fragment endpoint URL fetching `backendPath` (absolute, e.g. "/buffer/"). */
export function fragmentUrlForBackend(backendPath, search = '') {
  // Defensive: callers may (incorrectly) pass a prefixed path such as
  // "/scenario1/execute/" while BASE already contains PREFIX. Strip a
  // leading PREFIX once so the result is always BASE + "/fragments" +
  // unprefixed path, i.e. idempotent for both prefixed and unprefixed
  // callers. No cross-scenario handling — that stays per current BASE.
  if (PREFIX && backendPath.startsWith(PREFIX + '/')) {
    backendPath = backendPath.slice(PREFIX.length);
    if (!backendPath.startsWith('/')) backendPath = '/' + backendPath;
  } else if (PREFIX && backendPath === PREFIX) {
    backendPath = '/';
  }
  if (backendPath === '/') return `${BASE}/fragments/dashboard/${search}`;
  if (backendPath === '/data/input/operationplanmaterial/') {
    return `${BASE}/fragments/inventory-detail/${search}`;
  }
  if (backendPath === '/forecast/editor/') {
    return `${BASE}/fragments/forecast/editor/${search}`;
  }
  return `${BASE}/fragments${backendPath}${search}`;
}

function loginUrl() {
  return '/data/login/?next=' + encodeURIComponent(location.pathname + location.search);
}

/**
 * Fetch a fragment endpoint into a container and execute its scripts.
 * 401 -> session expired, whole-window login redirect (like original pages).
 * 409 -> non-HTML target (exports/downloads), native navigation (page stays).
 */
export async function loadFragment(fetchUrl, container, notFoundHtml = null) {
  // Tear down timers from the previous fragment immediately on
  // navigation start so leaked intervals don't hit the next page.
  clearFragmentTimers();

  let response;
  try {
    response = await fetch(fetchUrl, { credentials: 'same-origin' });
  } catch (error) {
    console.error('Failed to load preview content:', fetchUrl, error);
    container.innerHTML =
      '<div class="alert alert-danger">Failed to load preview content</div>';
    return false;
  }
  // Check for the menu-staleness header on every fragment response so
  // the flag set by the backend is consumed even if this fragment fails.
  if (response.headers.get('X-Menu-Changed') === '1') {
    document.dispatchEvent(new Event('preview-menu-changed'));
  }
  if (response.status === 401) {
    let login = loginUrl();
    try {
      const data = await response.json();
      if (data && data.login) login = data.login;
    } catch (e) { /* keep default */ }
    window.location.href = login;
    return false;
  }
  if (response.status === 409) {
    try {
      const data = await response.json();
      if (data && data.url) {
        window.location.href = data.url;
        return false;
      }
    } catch (e) { /* fall through to error */ }
  }
  if (response.status === 404) {
    container.innerHTML =
      notFoundHtml ||
      `<div class="alert alert-warning mt-4">Page not found. <a href="${BASE}/">Back to dashboard</a></div>`;
    return false;
  }
  if (!response.ok) {
    console.error('Failed to load preview content:', fetchUrl, response.status);
    container.innerHTML =
      '<div class="alert alert-danger">Failed to load preview content</div>';
    return false;
  }
  const html = await response.text();
  unmountFragmentApps(container);
  container.innerHTML = html;
  const { executeScripts } = await import('./utils/ScriptRunner');
  await executeScripts(container);
  // Adopt timers created by this fragment so the next navigation clears them.
  try {
    const { consumeTrackedTimers } = await import('./utils/ScriptRunner');
    const tracked = consumeTrackedTimers();
    activeFragmentIntervals = tracked.intervals || [];
    activeFragmentTimeouts = tracked.timeouts || [];
  } catch (e) { /* ignore */ }
  attachLegacyBridgeForFragment(container);
  await bootstrapAngularApps(container);
  // Late upgrade pass: module bundles mount asynchronously after their
  // fetch; if a production app arrived since, it takes over the bridge
  // from our fallback so mode callbacks run exactly once.
  setTimeout(() => attachLegacyBridgeForFragment(container), 1500);
  return true;
}

/**
 * Unmount production Vue apps hosted by the outgoing fragment before
 * its DOM is wiped, so a revisit starts clean (no stray reactivity
 * or "already mounted" warnings when the bundle re-evaluates).
 */
export function unmountFragmentApps(container) {
  try {
    const roots = [];
    if (container && container.id === 'app') roots.push(container);
    if (container && container.querySelectorAll) {
      for (const el of container.querySelectorAll('#app')) roots.push(el);
    }
    for (const root of roots) {
      try {
        if (root.__vue_app__ && typeof root.__vue_app__.unmount === 'function') {
          root.__vue_app__.unmount();
        }
      } catch (e) { /* best effort */ }
      delete root.__vue_app__;
      delete root.__previewBridge;
      delete root.__previewBridgeHandler;
    }
  } catch (e) { /* never break navigation */ }
}

// Paths that must never render in-shell: admin/form flows (Q2: new tab),
// APIs, static files. Everything else same-origin goes through the shell.
function openInNewTab(path) {
  return (
    path.startsWith('/admin/') ||
    path.startsWith('/api/') ||
    path.startsWith('/static/') ||
    /\.\w{2,5}($|[?#])/.test(path) ||
    /(^|\/)(add|change|delete)\/?($|[?#])/.test(path)
  );
}

let navigate = null;
export function setNavigator(fn) {
  navigate = fn;
}

/**
 * Route any navigation: in-shell via the router when possible,
 * new tab for external/form/static targets. Same URL -> no-op.
 */
export function previewNav(target) {
  try {
    const url = new URL(target, location.href);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      window.open(target, '_blank');
      return;
    }
    if (url.host !== location.host) {
      window.open(url.href, '_blank');
      return;
    }
    if (openInNewTab(url.pathname)) {
      window.open(url.pathname + url.search + url.hash, '_blank');
      return;
    }
    let shellPath;
    if (url.pathname === BASE || url.pathname.startsWith(BASE + '/')) {
      shellPath = url.pathname.slice(BASE.length) || '/';
    } else {
      // Backend path -> shell mirror path.
      const backend = url.pathname;
      shellPath = shellForBackend(
        backend.startsWith(PREFIX) ? backend.slice(PREFIX.length) || '/' : backend
      );
    }
    const to = shellPath + url.search + url.hash;
    const currentSub = location.pathname.startsWith(BASE)
      ? location.pathname.slice(BASE.length) || '/'
      : '/';
    if (to === currentSub + location.search + location.hash) {
      return; // already there
    }
    if (navigate) {
      // router.push() resolves against the history base itself.
      navigate(to);
    } else {
      window.location.href = BASE + (to.startsWith('/') ? to : '/' + to);
    }
  } catch (e) {
    window.open(target, '_blank');
  }
}

/**
 * Translate a backend menu URL to its shell mirror (for href hover and
 * middle-click), keeping window:true / external targets untouched.
 */
export function mirrorUrlFor(backendUrl, newWindow) {
  if (!backendUrl) return '#';
  if (newWindow || /^(https?:)?\/\//.test(backendUrl)) return backendUrl;
  const path = backendUrl.startsWith(PREFIX) || PREFIX === ''
    ? backendUrl.slice(PREFIX.length) || '/'
    : backendUrl;
  return BASE + shellForBackend(path);
}

/** Menu/form navigation handler: in-shell or new tab. */
export function menuNav(backendUrl, newWindow) {
  if (!backendUrl) return;
  // backendUrl is already correctly prefixed by backendUrlFor (NavBar.vue)
  // when item.prefix is true, and unprefixed when false (default DB).
  if (newWindow || /^(https?:)?\/\//.test(backendUrl)) {
    window.open(backendUrl, '_blank');
    return;
  }
  previewNav(backendUrl);
}

/**
 * Delegated click interceptor: same-origin backend links inside the
 * document stay in the shell. Skips modified clicks, _blank, downloads,
 * anchors and non-http(s) schemes. Router-agnostic: all shell links are
 * plain anchors, so this is the single navigation path (no double-push).
 */
export function installClickInterceptor() {
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target.closest ? event.target.closest('a[href]') : null;
    if (!anchor) return;
    if (anchor.target === '_blank' || anchor.hasAttribute('download')) return;
    const href = anchor.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('javascript:')) return;
    event.preventDefault();
    previewNav(href);
  });
}

/**
 * Shell-scope libraries (frepple.js) address the live page URL. Requests
 * aimed at the shell page itself (upload.save POSTing to location.pathname,
 * copy-selected posts) are rewritten to the current fragment origin.
 */
export function installAjaxPrefilter() {
  const jq = window.jQuery;
  if (!jq || !jq.ajaxPrefilter) return;
  jq.ajaxPrefilter(function (options) {
    try {
      const reqUrl = new URL(options.url, location.href);
      if (reqUrl.origin === location.origin && reqUrl.pathname === location.pathname) {
        options.url = currentOrigin() + reqUrl.search;
      }
    } catch (e) { /* leave untouched */ }
  });
}

/**
 * Legacy bridge: backend templates dispatch mode/kanban events at the
 * fragment's inner #app expecting the production Vue host
 * (useLegacyBridge.js). The shell root is #preview-app, so the inner
 * #app stays free for the production bundle to mount.
 *
 * Per-fragment attach (called from loadFragment after scripts run):
 * - if the production app mounted here (root.__vue_app__ set by Vue 3),
 *   its own useLegacyBridge owns the handshake: skip ours so the mode
 *   callback runs exactly once.
 * - otherwise (bundle missing/failed, or a page with inline events but
 *   no bundle) attach our fallback: clean grid -> run the switch
 *   immediately, dirty grid -> confirm first (same decision, native
 *   dialog). Other events (detail panels, kanban store ops) have no
 *   shell counterpart and stay silent no-ops.
 */
export function attachLegacyBridgeForFragment(container) {
  const roots = [];
  if (container && container.id === 'app') roots.push(container);
  if (container && container.querySelectorAll) {
    for (const el of container.querySelectorAll('#app')) roots.push(el);
  }
  if (!roots.length) return;
  for (const root of roots) {
    if (root.__vue_app__) {
      // Production app owns the bridge: withdraw our fallback if it
      // was attached before the bundle finished mounting, so the mode
      // callback runs exactly once.
      if (root.__previewBridgeHandler) {
        try {
          root.removeEventListener(
            'attemptModeChange', root.__previewBridgeHandler);
        } catch (e) { /* best effort */ }
        delete root.__previewBridge;
        delete root.__previewBridgeHandler;
      }
      continue;
    }
    if (root.__previewBridge) continue;
    installLegacyBridgeOn(root);
  }
}

/** Attach the fallback attemptModeChange handler to a single root. */
export function installLegacyBridgeOn(root) {
  if (!root || root.__previewBridge) return;
  const handler = (event) => {
    const detail = (event && event.detail) || {};
    if (!detail.mode || typeof detail.modeChangeFunction !== 'function') return;
    try {
      const saveBtn = document.querySelector('#save');
      const dirty = !!saveBtn && !saveBtn.disabled;
      if (!dirty) {
        detail.modeChangeFunction();
        return;
      }
      const msg = window.gettext
        ? window.gettext('There are unsaved changes on this page.')
        : 'There are unsaved changes on this page.';
      if (window.confirm(`${msg} Switch mode without saving?`)) {
        detail.modeChangeFunction();
      }
    } catch (e) {
      console.error('attemptModeChange handler failed:', e);
    }
  };
  root.__previewBridge = true;
  root.__previewBridgeHandler = handler;
  root.addEventListener('attemptModeChange', handler);
}
/**
 * Mirror data requests aimed at shell-mirror paths back to their backend
 * origin. Production bundles build data URLs from location.pathname,
 * which in-shell points at the mirror (e.g. /preview/inventory-detail)
 * instead of the origin (/data/input/operationplanmaterial/). The
 * fragment endpoints (/preview/fragments/...) are the shell's own and
 * stay untouched, as do external URLs.
 *
 * Covers fetch and XMLHttpRequest (axios rides on XHR); the jQuery
 * prefilter stays as a compatible second layer (same result).
 */
export function mirrorDataUrl(url) {
  try {
    const parsed = new URL(url, location.href);
    if (parsed.origin !== location.origin) return null;
    const p = parsed.pathname;
    if (p !== BASE && !p.startsWith(BASE + '/')) return null;
    const sub = p.slice(BASE.length) || '/';
    if (sub === '/fragments/' || sub.startsWith('/fragments/')) return null;
    return PREFIX + backendForShell(sub) + parsed.search + parsed.hash;
  } catch (e) {
    return null;
  }
}

export function installFetchRewriter() {
  if (window.__previewFetchRewritten) return;
  window.__previewFetchRewritten = true;
  try {
    const origFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      try {
        const url = typeof input === 'string' ? input : (input && input.url);
        const to = url && mirrorDataUrl(url);
        if (to) {
          input = typeof input === 'string' ? to : new Request(to, input);
        }
      } catch (e) { /* leave untouched */ }
      return origFetch(input, init);
    };
  } catch (e) { /* leave original */ }
  try {
    const origOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url, ...rest) {
      try {
        const to = mirrorDataUrl(url);
        if (to) url = to;
      } catch (e) { /* leave untouched */ }
      return origOpen.call(this, method, url, ...rest);
    };
  } catch (e) { /* leave original */ }
}

/** Legacy entry point: attach the fallback bridge to any inner #app
 *  currently in the document (kept for backward compatibility). */
export function installLegacyBridge() {
  attachLegacyBridgeForFragment(document);
}

/**
 * Bootstrap AngularJS apps inside injected fragments.
 *
 * Some backend pages (calendar/gantt/kanban modes) render an AngularJS
 * app (data-ng-app). Angular only auto-bootstraps at DOMContentLoaded,
 * which long passed by injection time, so the shell bootstraps each
 * not-yet-bootstrapped app root manually after fragment scripts run.
 */
export function bootstrapAngularApps(container) {
  try {
    if (typeof window.angular === 'undefined' || !window.angular.bootstrap) return;
    const roots = container.querySelectorAll
      ? Array.from(container.querySelectorAll('[data-ng-app]'))
      : [];
    if (container.hasAttribute && container.hasAttribute('data-ng-app')) {
      roots.unshift(container);
    }
    for (const root of roots) {
      try {
        if (root.dataset.ngBootstrapped === 'true') continue;
        if (window.angular.element(root).injector()) {
          root.dataset.ngBootstrapped = 'true';
          continue;
        }
      } catch (e) { /* no injector yet: bootstrap below */ }
      const appName = root.getAttribute('data-ng-app');
      if (!appName) continue;
      window.angular.bootstrap(root, [appName]);
      root.dataset.ngBootstrapped = 'true';
    }
  } catch (e) {
    console.error('AngularJS bootstrap failed:', e);
  }
}

/**
 * Wrap shell-scope frepple.js navigations so they stay in-shell.
 * Every wrap is guarded and never breaks the shell if lib shapes differ.
 */
export function installLibWraps() {
  try {
    // Grid cell drill-down links (e.g. DRP links in inventory rows).
    if (typeof window.opendetail === 'function' && !window.opendetail.__previewWrapped) {
      window.opendetail = function (event) {
        try {
          const el = window.jQuery(event.target).parent();
          const curlink = el.attr('href');
          let objectid = el.attr('objectid');
          if (objectid === undefined || objectid == false) {
            objectid = el.parent().text().trim();
          }
          event.preventDefault();
          event.stopImmediatePropagation();
          window.__previewNav((window.url_prefix || '') + curlink.replace('key', admin_escape(objectid)));
        } catch (e) {
          console.error('opendetail wrapper failed:', e);
        }
      };
      window.opendetail.__previewWrapped = true;
    }
  } catch (e) { /* leave original */ }
  try {
    // Single-record delete opens the confirmation form: new tab (Q2),
    // multi-select keeps the native in-shell modal + AJAX flow.
    const grid = window.grid;
    if (grid && typeof grid.showDelete === 'function' && !grid.showDelete.__previewWrapped) {
      const orig = grid.showDelete;
      grid.showDelete = function (url) {
        try {
          const sel = window.jQuery('#grid').jqGrid('getGridParam', 'selarrrow') || [];
          if (sel.length === 1 && typeof dont_show_related_objects_for_deletion === 'undefined') {
            window.open(url + admin_escape(sel[0]) + '/delete/', '_blank');
            return;
          }
        } catch (e) { /* fall through to original */ }
        return orig.call(this, url);
      };
      grid.showDelete.__previewWrapped = true;
    }
  } catch (e) { /* leave original */ }
  try {
    // Table/graph mode toggle navigates with a mode param: keep in-shell
    // on the same page so the router refetches the fragment with it.
    const grid = window.grid;
    if (grid && typeof grid.displayMode === 'function' && !grid.displayMode.__previewWrapped) {
      grid.displayMode = function (m) {
        try {
          let url = currentOrigin() + location.search;
          if (url.indexOf('mode=table') !== -1 || url.indexOf('mode=graph') !== -1) {
            url = url.replace('&mode=table', '').replace('&mode=graph', '')
              .replace('mode=table', '').replace('mode=graph', '') + '&mode=' + m;
          } else if (url.charAt(url.length - 1) === '?') {
            url += 'mode=' + m;
          } else if (url.indexOf('?') !== -1) {
            url += '&mode=' + m;
          } else {
            url += '?mode=' + m;
          }
          window.__previewNav(url);
          return;
        } catch (e) { /* fall through */ }
        const url = location.href;
        window.__previewNav(url);
      };
      grid.displayMode.__previewWrapped = true;
    }
  } catch (e) { /* leave original */ }
}
