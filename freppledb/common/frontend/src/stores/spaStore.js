3; /*
 * Copyright (C) 2026 by frePPLe bv
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
 */

import { defineStore } from 'pinia';
import { apiFetch, apiPost, getCsrfToken } from '../api/client';
import { applyTheme } from '../theme';
import { setLivePrefix } from '../interceptRequests';
import { resetReportGlobals } from '../common/preferences';
import { readSpaBootstrap } from '../bootstrap';

function clonePreferenceMap(value) {
  if (!value || typeof value !== 'object') return {};
  try {
    return JSON.parse(JSON.stringify(value));
  } catch {
    return { ...value };
  }
}

/** Max breadcrumb trail length, matching MAX_CRUMBS in common/templatetags.py. */
const MAX_CRUMBS = 10;

function initialBreadcrumbs() {
  const seed = readSpaBootstrap().breadcrumbs || [];
  return Array.isArray(seed) ? seed : [];
}

/*
 * Session write-back for the breadcrumb trail.
 *
 * The legacy Django UI keeps the trail in the server session
 * (session["crumbs"][prefix] in common/templatetags.py), which is shared
 * across tabs and survives refreshes. The SPA mirrors every trail change
 * to /spa/api/breadcrumbs/ (full-trail replace, last-writer-wins) so a
 * reload or a new tab seeds the same trail. Syncs are coalesced (200 ms
 * debounce: rapid pushes from several screens collapse into one request
 * carrying the latest snapshot, tagged with the scenario prefix captured
 * at push time), best-effort (a failed sync retries on the next push,
 * which carries the full trail), and flushed on pagehide via
 * sendBeacon so an immediate refresh cannot lose the last navigation.
 */
let _crumbSyncTimer = null;
let _crumbPending = null;
let _crumbBeaconBound = false;

function _crumbSnapshot(crumbs) {
  return (Array.isArray(crumbs) ? crumbs : [])
    .filter(
      (c) => c && typeof c.title === 'string' && typeof c.url === 'string',
    )
    .map((c) => ({ title: c.title, url: c.url }));
}

function _takeCrumbJob() {
  if (_crumbSyncTimer) {
    clearTimeout(_crumbSyncTimer);
    _crumbSyncTimer = null;
  }
  const job = _crumbPending;
  _crumbPending = null;
  return job;
}

async function _sendCrumbJob(job) {
  if (!job) return true;
  try {
    await apiPost(
      '/spa/api/breadcrumbs/',
      { breadcrumbs: job.breadcrumbs },
      { prefix: job.prefix, menuVersion: job.menuVersion },
    );
    return true;
  } catch {
    return false;
  }
}

async function flushCrumbSync() {
  return _sendCrumbJob(_takeCrumbJob());
}

function _flushCrumbSyncBeacon() {
  const job = _takeCrumbJob();
  if (!job) return;
  try {
    if (typeof navigator === 'undefined' || !navigator.sendBeacon) {
      void _sendCrumbJob(job);
      return;
    }
    const form = new FormData();
    form.append('csrfmiddlewaretoken', getCsrfToken());
    form.append('data', JSON.stringify({ breadcrumbs: job.breadcrumbs }));
    navigator.sendBeacon(`${job.prefix || ''}/spa/api/breadcrumbs/`, form);
  } catch {
    void _sendCrumbJob(job);
  }
}

function scheduleCrumbSync(store) {
  try {
    if (!store || !store.isAuthenticated) return;
    _crumbPending = {
      prefix: store.prefix || '',
      menuVersion: store.menuVersion || 0,
      breadcrumbs: _crumbSnapshot(store.breadcrumbs),
    };
    if (_crumbSyncTimer) clearTimeout(_crumbSyncTimer);
    _crumbSyncTimer = setTimeout(() => {
      void flushCrumbSync();
    }, 200);
    if (!_crumbBeaconBound && typeof window !== 'undefined') {
      _crumbBeaconBound = true;
      window.addEventListener('pagehide', _flushCrumbSyncBeacon);
    }
  } catch {
    /* breadcrumb sync is best-effort */
  }
}

/**
 * Global shell state: user, scenario, theme, language, menu, horizon,
 * C++ webservice context and the breadcrumb trail.
 */
export const useSpaStore = defineStore('spa', {
  state: () => ({
    base: (() => {
      const base = readSpaBootstrap().base;
      return typeof base === 'string' ? base : '/';
    })(),
    prefix: '',
    database: 'default',
    user: {},
    scenario: { current: {}, available: [] },
    ui: {},
    menu: [],
    menuVersion: readSpaBootstrap().menu_version || 0,
    webservice: { proxied: true, port: null, token: null, database: null },
    horizon: { buckets: [], user: {} },
    timeBucketsVisible: false,
    unreadMessages: 0,
    messages: [],
    preferences: {},
    preferenceVersions: {},
    spaApps: [],
    // Per-app per-scenario context (e.g. { odoo: {...} }), keyed by app
    // label. Prefetched with bootstrap/scenarios so app widgets never
    // fetch per-scenario context themselves.
    appContext: {},
    reportMeta: {},
    breadcrumbs: initialBreadcrumbs(),
    // Per-scenario shell data (see /spa/api/scenarios/), prefetched once
    // at boot so switching scenario never needs a page reload.
    scenarioData: {},
    // Breadcrumb trail per scenario database. The live `breadcrumbs`
    // array always mirrors the current scenario's trail.
    breadcrumbsByScenario: {},
    loaded: false,
    loading: false,
    error: null,
    navbarSlots: {
      branding: null,
      extra_user_context: null,
      license: null,
    },
  }),

  getters: {
    themes: (s) => s.ui.themes || [],
    theme: (s) => s.ui.theme || 'earth',
    language: (s) => s.ui.language || 'en',
    isStaff: (s) => !!(s.user && s.user.is_staff),
    isSuperuser: (s) => !!(s.user && s.user.is_superuser),
    isAuthenticated: (s) => !!(s.user && s.user.username),
    scenarios: (s) => (s.scenario && s.scenario.available) || [],
    currentScenario: (s) => (s.scenario && s.scenario.current) || {},
    /** Absolute base URL used to reach the frePPLe C++ planning engine. */
    serviceUrl: (s) =>
      s.webservice.proxied
        ? `${s.prefix}/svc/${s.database}/`
        : `${location.protocol}//${s.webservice.port}/`,
  },

  actions: {
    seedFromBootstrap(w) {
      if (!w) return;
      if (typeof w.base === 'string') {
        this.base = w.base;
        // base is "<prefix>" ("" or "/<db>"): it is also the scenario prefix
        // so the very first bootstrap fetch already targets the right scenario.
        const b =
          w.base.endsWith('/') && w.base.length > 1
            ? w.base.slice(0, -1)
            : w.base;
        this.prefix = b === '/' ? '' : b;
      }
      if (typeof w.menu_version !== 'undefined')
        this.menuVersion = w.menu_version;
      if (w.version) this.ui = { ...this.ui, version: w.version };
      if (typeof w.branding === 'string' && w.branding)
        this.ui = { ...this.ui, branding: w.branding };
    },

    apply(data) {
      this.prefix = data.prefix || '';
      this.database = data.database || 'default';
      this.user = data.user || {};
      this.scenario = data.scenario || { current: {}, available: [] };
      this.ui = { ...(this.ui || {}), ...(data.ui || {}) };
      this.menu = data.menu || [];
      this.menuVersion = data.menu_version || 0;
      this.webservice = data.webservice || this.webservice;
      this.horizon = data.horizon || this.horizon;
      this.unreadMessages = data.unread_messages || 0;
      this.messages = data.messages || [];
      this.preferences = data.preferences || this.preferences || {};
      this.preferenceVersions =
        data.preferences_versions || this.preferenceVersions || {};
      this.spaApps = data.spa_apps || data.spaApps || this.spaApps || [];
      this.appContext =
        data.app_context || data.appContext || this.appContext || {};
      // Adopt the session trail from the bootstrap payload only when the
      // live trail is still empty (fresh load before the shell seed, or a
      // shell render that carried no seed). A non-empty live trail is
      // ahead of the server copy (write-back pending) and must win; the
      // shell.html seed normally populates it before bootstrap returns.
      if (
        Array.isArray(data.breadcrumbs) &&
        (!this.breadcrumbs || this.breadcrumbs.length === 0)
      ) {
        this.breadcrumbs = data.breadcrumbs
          .filter(
            (c) =>
              c &&
              typeof c.title === 'string' &&
              typeof c.url === 'string' &&
              c.title &&
              c.url,
          )
          .map((c) => ({ title: c.title, url: c.url }));
      }
      applyTheme(this.ui.theme);
      // The live trail belongs to this scenario from here on.
      this.breadcrumbsByScenario = {
        ...(this.breadcrumbsByScenario || {}),
        [this.database]: this.breadcrumbs,
      };
      try {
        setLivePrefix(this.prefix);
      } catch {
        /* request rewriter is optional */
      }
      try {
        // Legacy frepple.js widgets read the scenario prefix from this
        // global (published by shell.html at boot). Keep it on the
        // current scenario so in-place switches post to the right one.
        window.url_prefix = this.prefix || '';
        window.database = this.database || 'default';
      } catch {
        /* non-browser context */
      }
    },

    async load() {
      this.loading = true;
      this.error = null;
      try {
        const data = await apiFetch('/spa/api/bootstrap/', {}, this);
        this.apply(data);
        this.loaded = true;
        // Prefetch every scenario's shell data (permissions, preferences,
        // menu, apps, ...) so switching scenario never needs a reload.
        // Best-effort: the current scenario already works without it.
        if (this.isAuthenticated) {
          try {
            await this.loadScenarios();
          } catch {
            /* ignore: in-place switching just stays unavailable */
          }
        }
        return data;
      } catch (error) {
        if (error && error.status === 401) {
          this.apply({
            user: {
              is_authenticated: false,
              is_staff: false,
              is_superuser: false,
              permissions: [],
            },
            scenario: { current: {}, available: [] },
            ui: this.ui || {},
            menu: [],
            menu_version: 0,
            prefix: this.prefix || '',
            database: this.database || 'default',
            webservice: { proxied: true, port: null, token: null },
            horizon: { buckets: [], user: {} },
            unread_messages: 0,
            messages: [],
            preferences: {},
            preferences_versions: {},
            spa_apps: [],
            app_context: {},
            public: true,
          });
          this.loaded = true;
          return null;
        }
        this.error = error;
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async refreshMenu(signal) {
      try {
        const data = await apiFetch(
          '/spa/api/bootstrap/',
          signal ? { signal } : {},
          this,
        );
        this.menu = data.menu || this.menu;
        this.menuVersion = data.menu_version || this.menuVersion;
        this.unreadMessages = data.unread_messages ?? this.unreadMessages;
        if (data.spa_apps || data.spaApps) {
          this.spaApps = data.spa_apps || data.spaApps;
        }
        if (data.app_context || data.appContext) {
          this.appContext = data.app_context || data.appContext;
        }
        return data;
      } catch (error) {
        console.warn('Failed to refresh the navigation menu', error);
        throw error;
      }
    },

    async refreshUnread() {
      try {
        const data = await apiFetch('/inbox/', {}, this);
        if (data && typeof data.unread === 'number')
          this.unreadMessages = data.unread;
      } catch {
        /* ignore: badge is best-effort */
      }
    },

    setTheme(theme) {
      this.ui = { ...this.ui, theme };
      applyTheme(theme);
    },

    /**
     * Apply a menu pushed together with a data response (same mechanism as
     * the per-report preferences sync). Returns true when the shell state
     * changed. Best-effort: never throws.
     */
    syncMenu(payload) {
      try {
        if (!payload || typeof payload !== 'object') return false;
        const version =
          payload.menu_version != null
            ? payload.menu_version
            : payload.menuVersion;
        if (
          typeof version !== 'number' ||
          !(version > (this.menuVersion || 0))
        ) {
          return false;
        }
        if (payload.menu) this.menu = payload.menu;
        this.menuVersion = version;
        const apps = payload.spa_apps || payload.spaApps;
        if (apps) this.spaApps = apps;
        return true;
      } catch {
        return false;
      }
    },

    pushCrumb(title, url) {
      if (!title) return;
      if (!this._crumbBelongsHere(url)) return;
      const normalized = title.charAt(0).toUpperCase() + title.slice(1);
      const crumbs = this.breadcrumbs.slice();
      const idx = crumbs.findIndex(
        (c) => c.title.toLowerCase() === normalized.toLowerCase(),
      );
      if (idx !== -1) {
        crumbs.splice(idx, 1);
        crumbs.push({ title: normalized, url });
      } else {
        crumbs.push({ title: normalized, url });
        while (crumbs.length > MAX_CRUMBS) crumbs.shift();
      }
      this.breadcrumbs = crumbs;
      this.breadcrumbsByScenario = {
        ...(this.breadcrumbsByScenario || {}),
        [this.database]: crumbs,
      };
      scheduleCrumbSync(this);
    },

    setBreadcrumbs(crumbs) {
      const kept = Array.isArray(crumbs)
        ? crumbs.filter((c) => c && this._crumbBelongsHere(c.url))
        : [];
      this.breadcrumbs = kept;
      this.breadcrumbsByScenario = {
        ...(this.breadcrumbsByScenario || {}),
        [this.database]: this.breadcrumbs,
      };
      scheduleCrumbSync(this);
    },

    /**
     * A crumb only belongs to the current scenario's trail when its URL
     * carries the current scenario prefix. This drops stale pushes from a
     * screen that is tearing down: after an in-place scenario switch the
     * outgoing screen remounts once under the new database and its
     * asynchronous metadata resolves with the previous path still in
     * the address bar. Without this guard that path would pollute the
     * new scenario's trail (and a later restore would navigate to a
     * URL that does not exist in that scenario).
     */
    _crumbBelongsHere(url) {
      if (typeof url !== 'string' || !url.startsWith('/')) return false;
      const p = this.prefix || '';
      if (p) return url === p || url.startsWith(p + '/');
      const names = ((this.scenario && this.scenario.available) || []).map(
        (s) => s && s.name,
      );
      return !names.some(
        (n) =>
          n && n !== 'default' && (url === `/${n}` || url.startsWith(`/${n}/`)),
      );
    },

    /**
     * Fetch every accessible scenario's shell data (permissions,
     * preferences, menu, apps, app context, horizon, webservice
     * context) once, so switching scenario is an in-place transition
     * without a reload.
     */
    async loadScenarios() {
      if (!this.isAuthenticated) return null;
      const data = await apiFetch('/spa/api/scenarios/', {}, this);
      this.scenarioData = (data && data.scenarios) || {};
      return this.scenarioData;
    },

    /**
     * Swap the whole shell state to another scenario, using the
     * prefetched data. Returns the navigation target: the scenario's
     * last breadcrumb, or its cockpit page when it has no trail yet.
     * Returns null when the switch is impossible (unknown scenario).
     */
    async switchScenario(dbName) {
      if (!dbName || dbName === this.database) return null;
      const entry = (this.scenarioData || {})[dbName];
      if (!entry) return null;
      // Flush any pending trail sync while the old prefix is still live,
      // so the outgoing scenario's session trail is complete before the
      // switch. Best-effort: the in-memory map below still holds it.
      try {
        await flushCrumbSync();
      } catch {
        /* ignore: session sync is best-effort */
      }
      // Persist the live trail (also written through to the session).
      this.breadcrumbsByScenario = {
        ...(this.breadcrumbsByScenario || {}),
        [this.database]: [...this.breadcrumbs],
      };
      this.prefix = entry.prefix || '';
      // `base` feeds brand/back/menu links; keep it on the new scenario.
      this.base = entry.prefix || '';
      try {
        setLivePrefix(this.prefix);
      } catch {
        /* request rewriter is optional */
      }
      this.database = entry.database || dbName;
      // Drop per-report globals from the previous scenario. The newly
      // mounted screen publishes the target scenario's report document.
      try {
        resetReportGlobals(this.database, this.prefix);
      } catch {
        /* non-browser context */
      }
      this.user = entry.user || this.user;
      this.preferences = clonePreferenceMap(entry.preferences);
      this.preferenceVersions = { ...(entry.preferences_versions || {}) };
      this.horizon = entry.horizon || this.horizon;
      this.menu = entry.menu || [];
      this.menuVersion = entry.menu_version || 0;
      this.spaApps = entry.spa_apps || [];
      this.appContext = entry.app_context || entry.appContext || {};
      this.webservice = entry.webservice || this.webservice;
      if (entry.theme) this.setTheme(entry.theme);
      const available = (this.scenario && this.scenario.available) || [];
      this.scenario = {
        ...(this.scenario || {}),
        current: available.find((s) => s.name === dbName) || {
          name: dbName,
          tag: dbName,
        },
      };
      // Per-report metadata (including per-report permissions) belongs
      // to the previous scenario: drop it so screens refetch format=meta.
      this.reportMeta = {};
      // Prefer the trail built up in this tab; fall back to the session
      // trail prefetched with the scenarios payload (fresh tab that has
      // not visited this scenario yet). Restored trails are deliberately
      // not re-synced: the prefetched copy may be older than another
      // tab's later writes, and echoing it back would resurrect them.
      const inMemoryTrail = [
        ...((this.breadcrumbsByScenario || {})[dbName] || []),
      ];
      const trail = inMemoryTrail.length
        ? inMemoryTrail
        : [...(Array.isArray(entry.breadcrumbs) ? entry.breadcrumbs : [])];
      this.breadcrumbs = trail;
      this.breadcrumbsByScenario = {
        ...(this.breadcrumbsByScenario || {}),
        [dbName]: trail,
      };
      try {
        await this.refreshUnread();
      } catch {
        /* badge is best-effort */
      }
      const last = trail.length ? trail[trail.length - 1] : null;
      return { target: (last && last.url) || `${this.prefix || ''}/` || '/' };
    },

    showTimeBuckets() {
      this.timeBucketsVisible = true;
    },

    hideTimeBuckets() {
      this.timeBucketsVisible = false;
    },

    /**
     * Persist the time-bucket horizon for the current user (same endpoint
     * the legacy subtemplate_timebuckets.html posts to).
     */
    async saveHorizon(formValues) {
      const body = new URLSearchParams(formValues).toString();
      await apiFetch(
        '/horizon/',
        {
          method: 'POST',
          body,
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        },
        this,
      );
      this.horizon = {
        ...this.horizon,
        user: { ...this.horizon.user, ...formValues },
      };
    },

    getReportMeta(path) {
      return (this.reportMeta && this.reportMeta[path]) || null;
    },
    setReportMeta(path, meta) {
      if (!path || !meta) return;
      this.reportMeta = { ...(this.reportMeta || {}), [path]: meta };
    },
    getPreferenceVersion(reportKey) {
      return (
        (reportKey &&
          this.preferenceVersions &&
          this.preferenceVersions[reportKey]) ||
        ''
      );
    },
    setPreferenceVersion(reportKey, version) {
      if (!reportKey || !version) return;
      this.preferenceVersions = {
        ...(this.preferenceVersions || {}),
        [reportKey]: version,
      };
    },
    async saveSettings(payload) {
      const result = await apiPost('/settings/', payload, this);
      // Keep the local cache in sync with what was just saved.
      if (payload && typeof payload === 'object') {
        const prefs = { ...(this.preferences || {}) };
        for (const key of Object.keys(payload)) {
          prefs[key] = { ...(prefs[key] || {}), ...(payload[key] || {}) };
        }
        this.preferences = prefs;
      }
      return result;
    },
  },
});
