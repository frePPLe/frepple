3; /*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

import { defineStore } from 'pinia';
import { apiFetch, apiPost } from '../api/client';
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

/*
 * Breadcrumb trail persistence.
 *
 * The trail is a pure frontend concern: it lives in sessionStorage, keyed
 * per scenario database, so it survives reloads and in-place scenario
 * switches within a tab without any backend round-trip. The legacy Django
 * pages keep their own server-side trail; the SPA no longer mirrors into
 * it.
 *
 * sessionStorage is tab-scoped and dies with the tab, matching the old
 * session-cookie lifetime and leaving less navigation history behind on
 * shared machines. The username is stored with the trail so a
 * logout/login as another user in the same tab discards the previous
 * user's history instead of showing it.
 */
const CRUMBS_STORAGE_PREFIX = 'frepple:crumbs:v1:';

function crumbsStorageKey(database) {
  return `${CRUMBS_STORAGE_PREFIX}${encodeURIComponent(database || 'default')}`;
}

function crumbsStorage() {
  try {
    return typeof window !== 'undefined' ? window.sessionStorage : null;
  } catch {
    return null;
  }
}

function sanitizeCrumbs(value, belongsHere) {
  return (Array.isArray(value) ? value : [])
    .filter(
      (c) =>
        c &&
        typeof c.title === 'string' &&
        c.title &&
        typeof c.url === 'string' &&
        c.url.startsWith('/') &&
        !c.url.startsWith('//') &&
        (!belongsHere || belongsHere(c.url)),
    )
    .map((c) => ({ title: c.title, url: c.url }))
    .slice(-MAX_CRUMBS);
}

function readStoredCrumbs(database, belongsHere) {
  const storage = crumbsStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(crumbsStorageKey(database));
    if (!raw) return null;
    const value = JSON.parse(raw);
    if (!value || typeof value !== 'object' || value.v !== 1) return null;
    return {
      username: typeof value.username === 'string' ? value.username : '',
      crumbs: sanitizeCrumbs(value.breadcrumbs, belongsHere),
    };
  } catch {
    return null;
  }
}

function writeStoredCrumbs(database, username, crumbs) {
  const storage = crumbsStorage();
  if (!storage) return;
  try {
    storage.setItem(
      crumbsStorageKey(database),
      JSON.stringify({
        v: 1,
        username: username || '',
        breadcrumbs: sanitizeCrumbs(crumbs),
      }),
    );
  } catch {
    /* storage unavailable or full: keep the in-memory trail only */
  }
}

function clearAllStoredCrumbs() {
  const storage = crumbsStorage();
  if (!storage) return;
  try {
    const keys = [];
    for (let i = 0; i < storage.length; i += 1) {
      const key = storage.key(i);
      if (key && key.startsWith(CRUMBS_STORAGE_PREFIX)) keys.push(key);
    }
    keys.forEach((key) => storage.removeItem(key));
  } catch {
    /* ignore */
  }
}

/** Database alias for the scenario the shell booted into. */
function bootstrapDatabase() {
  const base = readSpaBootstrap().base;
  const raw = typeof base === 'string' ? base.replace(/^\/+|\/+$/g, '') : '';
  return raw || 'default';
}

function initialBreadcrumbs() {
  const stored = readStoredCrumbs(bootstrapDatabase());
  return stored ? stored.crumbs : [];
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
    /** Absolute base URL used to reach the Frepple C++ planning engine. */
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
      const previousLanguage = this.ui && this.ui.language;
      this.prefix = data.prefix || '';
      this.database = data.database || 'default';
      this.user = data.user || {};
      this.scenario = data.scenario || { current: {}, available: [] };
      this.ui = { ...(this.ui || {}), ...(data.ui || {}) };
      // Per-report meta carries server-translated titles and labels: drop it
      // on a language change so screens refetch format=meta in the new
      // language (same rule as a scenario switch).
      if (
        previousLanguage &&
        this.ui.language &&
        previousLanguage !== this.ui.language
      ) {
        this.reportMeta = {};
      }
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
      // The breadcrumb trail is frontend-only. Adopt the tab's stored trail
      // for this scenario when it belongs to the current user; a trail left
      // by another user (logout/login in the same tab, restored tab) is
      // discarded instead of displayed.
      const username = (data.user && data.user.username) || '';
      const stored = readStoredCrumbs(data.database);
      if (stored && stored.username && stored.username !== username) {
        clearAllStoredCrumbs();
        this.breadcrumbs = [];
      } else if (
        stored &&
        (!this.breadcrumbs || this.breadcrumbs.length === 0)
      ) {
        this.breadcrumbs = stored.crumbs.filter((c) =>
          this._crumbBelongsHere(c.url),
        );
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
      // Revisiting the same URL replaces its entry (e.g. after a language
      // switch the crumb updates to the translated title instead of
      // accumulating a second entry for the same page).
      const sameUrl = crumbs.findIndex((c) => c.url === url);
      if (sameUrl !== -1) crumbs.splice(sameUrl, 1);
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
      this._persistCrumbs();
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
      this._persistCrumbs();
    },

    /** Store the current scenario's trail in this tab's sessionStorage. */
    _persistCrumbs() {
      if (!this.isAuthenticated) return;
      writeStoredCrumbs(
        this.database,
        (this.user && this.user.username) || '',
        this.breadcrumbs,
      );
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
     * Fetch every accessible scenario's shell data. Compatibility fallback:
     * the bootstrap payload normally embeds the same map already.
     */
    async loadScenarios() {
      if (!this.isAuthenticated) return null;
      const data = await apiFetch('/spa/api/scenarios/', {}, this);
      this.scenarioData = (data && data.scenarios) || {};
      return this.scenarioData;
    },

    /**
     * Keep the outgoing scenario's latest preferences (including favorites)
     * and their versions in the prefetched cache, so switching back to it
     * restores in-session changes rather than the boot-time snapshot.
     */
    rememberScenarioPreferences(database = this.database) {
      const db = database || this.database || 'default';
      const entry = (this.scenarioData || {})[db];
      if (!entry) return;
      this.scenarioData = {
        ...this.scenarioData,
        [db]: {
          ...entry,
          preferences: clonePreferenceMap(this.preferences),
          preferences_versions: { ...(this.preferenceVersions || {}) },
        },
      };
    },

    /**
     * Swap the whole shell state to another scenario, using the
     * prefetched data. When a current URL is provided, retain that page
     * in the new scenario and append its breadcrumb to the target trail.
     * Otherwise, return the target scenario's last breadcrumb or cockpit.
     * Returns null when the switch is impossible (unknown scenario).
     */
    async switchScenario(dbName, currentUrl) {
      if (!dbName || dbName === this.database) return null;
      const entry = (this.scenarioData || {})[dbName];
      if (!entry) return null;
      // Persist the outgoing scenario's preferences and versions before
      // swapping the database so a later switch back restores them.
      this.rememberScenarioPreferences(this.database);
      const oldPrefix = this.prefix || '';
      const isCurrentScenarioUrl =
        typeof currentUrl === 'string' &&
        currentUrl.startsWith('/') &&
        !currentUrl.startsWith('//') &&
        (!oldPrefix ||
          currentUrl === oldPrefix ||
          currentUrl.startsWith(`${oldPrefix}/`) ||
          currentUrl.startsWith(`${oldPrefix}?`) ||
          currentUrl.startsWith(`${oldPrefix}#`));
      const currentCrumb = isCurrentScenarioUrl
        ? this.breadcrumbs.find((crumb) => crumb.url === currentUrl)
        : null;
      const pagePath = isCurrentScenarioUrl
        ? currentUrl.slice(oldPrefix.length) || '/'
        : null;
      // Persist the outgoing scenario's trail under its own key before the
      // switch swaps the database.
      this.breadcrumbsByScenario = {
        ...(this.breadcrumbsByScenario || {}),
        [this.database]: [...this.breadcrumbs],
      };
      this._persistCrumbs();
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
      this.reportCatalog = entry.report_meta || {};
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
      // Route-specific report metadata belongs to the previous scenario:
      // drop the per-path cache so screens refetch format=meta. The static
      // catalog was swapped to the target scenario above.
      this.reportMeta = {};
      // Prefer the trail built up in this tab; fall back to this tab's
      // stored trail for the target scenario (fresh navigation in a tab
      // that has not visited it yet).
      const inMemoryTrail = [
        ...((this.breadcrumbsByScenario || {})[dbName] || []),
      ];
      let storedTrail = [];
      if (!inMemoryTrail.length) {
        const stored = readStoredCrumbs(entry.database || dbName);
        const username = (entry.user && entry.user.username) || '';
        if (stored && (!stored.username || stored.username === username)) {
          storedTrail = stored.crumbs;
        }
      }
      const trail = inMemoryTrail.length ? inMemoryTrail : storedTrail;
      this.breadcrumbs = trail;
      this.breadcrumbsByScenario = {
        ...(this.breadcrumbsByScenario || {}),
        [dbName]: trail,
      };
      const target = pagePath
        ? `${this.prefix}${pagePath.startsWith('/') ? '' : '/'}${pagePath}`
        : (trail.length && trail[trail.length - 1].url) ||
          `${this.prefix || ''}/`;
      if (currentCrumb) this.pushCrumb(currentCrumb.title, target);
      try {
        await this.refreshUnread();
      } catch {
        /* badge is best-effort */
      }
      return { target };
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
    /** Static metadata (incl. permissions/actions) of a report in the
     * current scenario, from the prefetched catalog. */
    getStaticReportMeta(reportKey) {
      if (!reportKey) return null;
      return (this.reportCatalog && this.reportCatalog[reportKey]) || null;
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
