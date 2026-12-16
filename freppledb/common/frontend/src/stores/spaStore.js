/*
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
import { apiFetch, apiPost } from '../api/client';
import { applyTheme } from '../theme';

/** Max breadcrumb trail length, matching MAX_CRUMBS in common/templatetags.py. */
const MAX_CRUMBS = 10;

function initialBreadcrumbs() {
  const seed = (window.__SPA__ && window.__SPA__.breadcrumbs) || [];
  return Array.isArray(seed) ? seed : [];
}

/**
 * Global shell state: user, scenario, theme, language, menu, horizon,
 * C++ webservice context and the breadcrumb trail.
 */
export const useSpaStore = defineStore('spa', {
  state: () => ({
    base:
      window.__SPA__ && typeof window.__SPA__.base === 'string'
        ? window.__SPA__.base
        : '/',
    prefix: '',
    database: 'default',
    user: {},
    scenario: { current: {}, available: [] },
    ui: {},
    menu: [],
    menuVersion: (window.__SPA__ && window.__SPA__.menu_version) || 0,
    webservice: { proxied: true, port: null, token: null, database: null },
    horizon: { buckets: [], user: {} },
    timeBucketsVisible: false,
    unreadMessages: 0,
    messages: [],
    preferences: {},
    spaApps: [],
    reportMeta: {},
    breadcrumbs: initialBreadcrumbs(),
    loaded: false,
    loading: false,
    error: null,
    navbarSlots: {
      branding: null,
      extra_user_context: null,
      license: null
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
    seedFromWindow(w) {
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
      this.spaApps = data.spa_apps || data.spaApps || this.spaApps || [];
      applyTheme(this.ui.theme);
    },

    async load() {
      this.loading = true;
      this.error = null;
      try {
        const data = await apiFetch('/spa/api/bootstrap/', {}, this);
        this.apply(data);
        this.loaded = true;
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
            spa_apps: [],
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
    },

    setBreadcrumbs(crumbs) {
      this.breadcrumbs = Array.isArray(crumbs) ? crumbs : [];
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
