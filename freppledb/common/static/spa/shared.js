import { defineStore as Fp } from "pinia";
import { effectScope as Op, computed as It, watch as xn, isRef as Rp, ref as ze, shallowRef as jr, defineComponent as ta, h as eo, getCurrentInstance as Ip, getCurrentScope as zp, onScopeDispose as Fc, Fragment as Ze, inject as Vr, onMounted as ao, createVNode as ea, Text as Dp, nextTick as na, toValue as qi, onBeforeUnmount as ra, resolveDirective as lo, openBlock as yt, createElementBlock as St, createElementVNode as bt, createTextVNode as tn, toDisplayString as Te, renderSlot as be, withDirectives as Wt, unref as ot, createCommentVNode as oe, renderList as Oc, normalizeClass as Rs, withCtx as yn, withModifiers as ia, vShow as jp, normalizeStyle as Rc, createStaticVNode as Up, createBlock as no, normalizeProps as tr, guardReactiveProps as er } from "vue";
import { useRoute as Vp, useRouter as Ic } from "vue-router";
/*!
 * Copyright (c) 2007-2026 frepple bv
 * MIT license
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
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */
function $p() {
  const i = "csrftoken=", o = decodeURIComponent(document.cookie);
  for (let f of o.split(";"))
    if (f = f.trim(), f.indexOf(i) === 0) return f.substring(i.length);
  return "";
}
const Ji = [];
function g3(i) {
  return typeof i == "function" && Ji.push(i), () => {
    const o = Ji.indexOf(i);
    o !== -1 && Ji.splice(o, 1);
  };
}
function Bp(i, o) {
  if (!(!i || typeof i != "object"))
    for (const f of Ji.slice())
      try {
        f(i, o);
      } catch {
      }
}
async function Fn(i, o = {}, f = null) {
  const p = f && f.prefix || "", b = p && !(i === p || i.startsWith(p + "/")) ? p + (i.startsWith("/") ? i : "/" + i) : i, y = (o.method || "GET").toUpperCase(), C = {
    "X-Requested-With": "XMLHttpRequest",
    ...o.headers || {}
  };
  f && f.menuVersion != null && !C["X-Menu-Version"] && (C["X-Menu-Version"] = String(f.menuVersion)), o.body && !C["Content-Type"] && typeof o.body == "string" && (C["Content-Type"] = "application/json"), y !== "GET" && y !== "HEAD" && y !== "OPTIONS" && (C["X-CSRFToken"] = $p());
  const E = await fetch(b, {
    credentials: "same-origin",
    ...o,
    method: y,
    headers: C
  });
  if (E.status === 401) {
    const P = E.headers.get("X-Login-URL"), U = window.location.pathname + window.location.search, z = (K) => (K || "").startsWith("/data/login/"), B = P ? new URL(P, window.location.origin) : null, q = B ? B.pathname + B.search : null;
    throw z(window.location.pathname) && (!q || z(B.pathname)) ? new Error("Session expired") : q && q === U ? new Error("Session expired") : (P ? window.location.href = P : window.location.reload(), new Error("Session expired"));
  }
  if (E.redirected && (E.headers.get("content-type") || "").toLowerCase().includes("text/html"))
    throw window.location.reload(), new Error("Session expired");
  if (!E.ok) {
    const P = await E.text().catch(() => ""), U = new Error(`Request failed (${E.status})`);
    U.status = E.status, U.detail = P;
    try {
      U.data = JSON.parse(P);
    } catch {
    }
    throw U;
  }
  if ((E.headers.get("content-type") || "").includes("application/json")) {
    const P = await E.json();
    return Bp(P, f), P;
  }
  return E.text();
}
function m3(i, o = null, f = {}) {
  return Fn(i, { ...f, method: "GET" }, o);
}
function Yp(i, o, f = null, p = {}) {
  return Fn(
    i,
    {
      ...p,
      method: "POST",
      body: typeof o == "string" ? o : JSON.stringify(o)
    },
    f
  );
}
const Uu = "spa-theme-bootstrap", Vu = "spa-theme-fonts";
function $u(i) {
  return `/static/${i.replace(/^\/+/, "")}`;
}
function Bu(i) {
  if (!i || typeof document > "u") return;
  let o = document.getElementById(Uu);
  o || (o = document.createElement("link"), o.id = Uu, o.rel = "stylesheet", document.head.appendChild(o)), o.href = $u(`css/${i}/bootstrap.min.css`);
  let f = document.getElementById(Vu);
  f || (f = document.createElement("link"), f.id = Vu, f.rel = "stylesheet", document.head.appendChild(f)), f.href = $u(`css/${i}/fonts.css`);
}
const Gp = "frepple-spa-bootstrap";
let Wi = null;
function Is() {
  if (Wi) return Wi;
  if (typeof document > "u") return {};
  let i = {};
  try {
    const o = document.getElementById(Gp);
    if (o) {
      const f = JSON.parse(o.textContent || "{}");
      f && typeof f == "object" && !Array.isArray(f) && (i = f);
    }
  } catch {
  }
  return Wi = i, Wi;
}
function qp(i, o) {
  typeof window > "u" || (window.reportkey = void 0, window.preferences = {}, window.favorites = {}, window.initialfilter = void 0, window.default_sort = "", window.currency = "", window.actions = {}, window.mode = void 0, typeof i < "u" && (window.database = i || "default"), typeof o < "u" && (window.url_prefix = o || ""));
}
function oa(i) {
  const o = i && i.preferences || {}, f = o.favorites || i && i.favorites || {};
  return o.favorites = f, window.preferences = o, window.favorites = o.favorites, { preferences: o, favorites: o.favorites };
}
function zr(i) {
  return !!i && typeof i == "object" && !Array.isArray(i);
}
function Yu(i, o) {
  const f = i && typeof i == "object" ? i : {};
  if (!o || typeof o != "object") return f;
  for (const p of Object.keys(o)) {
    const b = o[p];
    if (b === null)
      delete f[p];
    else if (p === "favorites" && zr(b) && f.favorites && typeof f.favorites == "object") {
      const y = f.favorites;
      for (const C of Object.keys(y))
        Object.prototype.hasOwnProperty.call(b, C) || delete y[C];
      for (const C of Object.keys(b))
        y[C] = b[C];
      f.favorites = y;
    } else
      f[p] = b;
  }
  return f;
}
function b3(i, o) {
  const f = {};
  if (!i || !o) return f;
  const p = typeof i.getPreferenceVersion == "function" && i.getPreferenceVersion(o) || i.preferenceVersions && i.preferenceVersions[o];
  return p && (f["X-Preferences-Version"] = String(p)), f;
}
function Wp(i, o, f, p = {}) {
  if (!o || !f || typeof f != "object") return null;
  const b = Object.prototype.hasOwnProperty.call(f, "preferences"), y = b ? f.preferences : void 0;
  let C = i && i.preferences ? i.preferences[o] : void 0;
  if (b && i) {
    const E = i.preferences || {};
    if (y === null) {
      const N = { ...E };
      delete N[o], i.preferences = N, C = void 0;
    } else p.replace === !0 || !zr(y) || !zr(E[o]) ? (zr(y) && zr(E[o]) ? C = Yu(E[o], y) : C = y, i.preferences = { ...E, [o]: C }) : (C = Yu(E[o], y), i.preferences = { ...E, [o]: C });
  }
  if (i && f.preferences_version && (typeof i.setPreferenceVersion == "function" ? i.setPreferenceVersion(o, f.preferences_version) : i.preferenceVersions = {
    ...i.preferenceVersions || {},
    [o]: f.preferences_version
  }), b && typeof globalThis.document < "u" && typeof CustomEvent < "u")
    try {
      globalThis.document.dispatchEvent(
        new CustomEvent("preferences:synced", {
          detail: {
            preferenceKey: o,
            patch: y,
            document: C
          }
        })
      );
    } catch {
    }
  return C;
}
function zs(i, o, f, p) {
  if (!o) return null;
  const b = {};
  f !== void 0 && (b.preferences = f), p && (b.preferences_version = p);
  const y = Wp(i, o, b);
  if (f != null && (oa({
    preferences: y || {},
    favorites: y && y.favorites || {}
  }), Object.prototype.hasOwnProperty.call(f, "favorites") && typeof globalThis.document < "u" && typeof CustomEvent < "u"))
    try {
      globalThis.document.dispatchEvent(new CustomEvent("favorites:refresh"));
    } catch {
    }
  return y;
}
function Hp(i) {
  if (!i || typeof i != "object") return {};
  try {
    return JSON.parse(JSON.stringify(i));
  } catch {
    return { ...i };
  }
}
const zc = 10, Dc = "frepple:crumbs:v1:";
function jc(i) {
  return `${Dc}${encodeURIComponent(i || "default")}`;
}
function sa() {
  try {
    return typeof window < "u" ? window.sessionStorage : null;
  } catch {
    return null;
  }
}
function Uc(i, o) {
  return (Array.isArray(i) ? i : []).filter(
    (f) => f && typeof f.title == "string" && f.title && typeof f.url == "string" && f.url.startsWith("/") && !f.url.startsWith("//") && !0
  ).map((f) => ({ title: f.title, url: f.url })).slice(-zc);
}
function Ds(i, o) {
  const f = sa();
  if (!f) return null;
  try {
    const p = f.getItem(jc(i));
    if (!p) return null;
    const b = JSON.parse(p);
    return !b || typeof b != "object" || b.v !== 1 ? null : {
      username: typeof b.username == "string" ? b.username : "",
      crumbs: Uc(b.breadcrumbs, o)
    };
  } catch {
    return null;
  }
}
function Xp(i, o, f) {
  const p = sa();
  if (p)
    try {
      p.setItem(
        jc(i),
        JSON.stringify({
          v: 1,
          username: o || "",
          breadcrumbs: Uc(f)
        })
      );
    } catch {
    }
}
function Kp() {
  const i = sa();
  if (i)
    try {
      const o = [];
      for (let f = 0; f < i.length; f += 1) {
        const p = i.key(f);
        p && p.startsWith(Dc) && o.push(p);
      }
      o.forEach((f) => i.removeItem(f));
    } catch {
    }
}
function Qp() {
  const i = Is().base;
  return (typeof i == "string" ? i.replace(/^\/+|\/+$/g, "") : "") || "default";
}
function Zp() {
  const i = Ds(Qp());
  return i ? i.crumbs : [];
}
const wr = Fp("spa", {
  state: () => ({
    base: (() => {
      const i = Is().base;
      return typeof i == "string" ? i : "/";
    })(),
    prefix: "",
    database: "default",
    user: {},
    scenario: { current: {}, available: [] },
    ui: {},
    menu: [],
    menuVersion: Is().menu_version || 0,
    webservice: { proxied: !0, port: null, token: null, database: null },
    horizon: { buckets: [], user: {} },
    timeBucketsVisible: !1,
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
    breadcrumbs: Zp(),
    // Per-scenario shell data (see /spa/api/scenarios/), prefetched once
    // at boot so switching scenario never needs a page reload.
    scenarioData: {},
    // Breadcrumb trail per scenario database. The live `breadcrumbs`
    // array always mirrors the current scenario's trail.
    breadcrumbsByScenario: {},
    loaded: !1,
    loading: !1,
    error: null,
    navbarSlots: {
      branding: null,
      extra_user_context: null,
      license: null
    }
  }),
  getters: {
    themes: (i) => i.ui.themes || [],
    theme: (i) => i.ui.theme || "earth",
    language: (i) => i.ui.language || "en",
    isStaff: (i) => !!(i.user && i.user.is_staff),
    isSuperuser: (i) => !!(i.user && i.user.is_superuser),
    isAuthenticated: (i) => !!(i.user && i.user.username),
    scenarios: (i) => i.scenario && i.scenario.available || [],
    currentScenario: (i) => i.scenario && i.scenario.current || {},
    /** Absolute base URL used to reach the frePPLe C++ planning engine. */
    serviceUrl: (i) => i.webservice.proxied ? `${i.prefix}/svc/${i.database}/` : `${location.protocol}//${i.webservice.port}/`
  },
  actions: {
    seedFromBootstrap(i) {
      if (i) {
        if (typeof i.base == "string") {
          this.base = i.base;
          const o = i.base.endsWith("/") && i.base.length > 1 ? i.base.slice(0, -1) : i.base;
          this.prefix = o === "/" ? "" : o;
        }
        typeof i.menu_version < "u" && (this.menuVersion = i.menu_version), i.version && (this.ui = { ...this.ui, version: i.version }), typeof i.branding == "string" && i.branding && (this.ui = { ...this.ui, branding: i.branding });
      }
    },
    apply(i) {
      const o = this.ui && this.ui.language;
      this.prefix = i.prefix || "", this.database = i.database || "default", this.user = i.user || {}, this.scenario = i.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...i.ui || {} }, o && this.ui.language && o !== this.ui.language && (this.reportMeta = {}), this.menu = i.menu || [], this.menuVersion = i.menu_version || 0, this.webservice = i.webservice || this.webservice, this.horizon = i.horizon || this.horizon, this.unreadMessages = i.unread_messages || 0, this.messages = i.messages || [], this.preferences = i.preferences || this.preferences || {}, this.preferenceVersions = i.preferences_versions || this.preferenceVersions || {}, this.spaApps = i.spa_apps || i.spaApps || this.spaApps || [], this.appContext = i.app_context || i.appContext || this.appContext || {};
      const f = i.user && i.user.username || "", p = Ds(i.database);
      p && p.username && p.username !== f ? (Kp(), this.breadcrumbs = []) : p && (!this.breadcrumbs || this.breadcrumbs.length === 0) && (this.breadcrumbs = p.crumbs.filter(
        (b) => this._crumbBelongsHere(b.url)
      )), Bu(this.ui.theme), this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: this.breadcrumbs
      };
      try {
        this.prefix;
      } catch {
      }
      try {
        window.url_prefix = this.prefix || "", window.database = this.database || "default";
      } catch {
      }
    },
    async load() {
      this.loading = !0, this.error = null;
      try {
        const i = await Fn("/spa/api/bootstrap/", {}, this);
        if (this.apply(i), this.loaded = !0, this.isAuthenticated)
          try {
            await this.loadScenarios();
          } catch {
          }
        return i;
      } catch (i) {
        if (i && i.status === 401)
          return this.apply({
            user: {
              is_authenticated: !1,
              is_staff: !1,
              is_superuser: !1,
              permissions: []
            },
            scenario: { current: {}, available: [] },
            ui: this.ui || {},
            menu: [],
            menu_version: 0,
            prefix: this.prefix || "",
            database: this.database || "default",
            webservice: { proxied: !0, port: null, token: null },
            horizon: { buckets: [], user: {} },
            unread_messages: 0,
            messages: [],
            preferences: {},
            preferences_versions: {},
            spa_apps: [],
            app_context: {},
            public: !0
          }), this.loaded = !0, null;
        throw this.error = i, i;
      } finally {
        this.loading = !1;
      }
    },
    async refreshMenu(i) {
      try {
        const o = await Fn(
          "/spa/api/bootstrap/",
          i ? { signal: i } : {},
          this
        );
        return this.menu = o.menu || this.menu, this.menuVersion = o.menu_version || this.menuVersion, this.unreadMessages = o.unread_messages ?? this.unreadMessages, (o.spa_apps || o.spaApps) && (this.spaApps = o.spa_apps || o.spaApps), (o.app_context || o.appContext) && (this.appContext = o.app_context || o.appContext), o;
      } catch (o) {
        throw console.warn("Failed to refresh the navigation menu", o), o;
      }
    },
    async refreshUnread() {
      try {
        const i = await Fn("/inbox/", {}, this);
        i && typeof i.unread == "number" && (this.unreadMessages = i.unread);
      } catch {
      }
    },
    setTheme(i) {
      this.ui = { ...this.ui, theme: i }, Bu(i);
    },
    /**
     * Apply a menu pushed together with a data response (same mechanism as
     * the per-report preferences sync). Returns true when the shell state
     * changed. Best-effort: never throws.
     */
    syncMenu(i) {
      try {
        if (!i || typeof i != "object") return !1;
        const o = i.menu_version != null ? i.menu_version : i.menuVersion;
        if (typeof o != "number" || !(o > (this.menuVersion || 0)))
          return !1;
        i.menu && (this.menu = i.menu), this.menuVersion = o;
        const f = i.spa_apps || i.spaApps;
        return f && (this.spaApps = f), !0;
      } catch {
        return !1;
      }
    },
    pushCrumb(i, o) {
      if (!i || !this._crumbBelongsHere(o)) return;
      const f = i.charAt(0).toUpperCase() + i.slice(1), p = this.breadcrumbs.slice(), b = p.findIndex((C) => C.url === o);
      b !== -1 && p.splice(b, 1);
      const y = p.findIndex(
        (C) => C.title.toLowerCase() === f.toLowerCase()
      );
      if (y !== -1)
        p.splice(y, 1), p.push({ title: f, url: o });
      else
        for (p.push({ title: f, url: o }); p.length > zc; ) p.shift();
      this.breadcrumbs = p, this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: p
      }, this._persistCrumbs();
    },
    setBreadcrumbs(i) {
      const o = Array.isArray(i) ? i.filter((f) => f && this._crumbBelongsHere(f.url)) : [];
      this.breadcrumbs = o, this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: this.breadcrumbs
      }, this._persistCrumbs();
    },
    /** Store the current scenario's trail in this tab's sessionStorage. */
    _persistCrumbs() {
      this.isAuthenticated && Xp(
        this.database,
        this.user && this.user.username || "",
        this.breadcrumbs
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
    _crumbBelongsHere(i) {
      if (typeof i != "string" || !i.startsWith("/")) return !1;
      const o = this.prefix || "";
      return o ? i === o || i.startsWith(o + "/") : !(this.scenario && this.scenario.available || []).map(
        (p) => p && p.name
      ).some(
        (p) => p && p !== "default" && (i === `/${p}` || i.startsWith(`/${p}/`))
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
      const i = await Fn("/spa/api/scenarios/", {}, this);
      return this.scenarioData = i && i.scenarios || {}, this.scenarioData;
    },
    /**
     * Swap the whole shell state to another scenario, using the
     * prefetched data. When a current URL is provided, retain that page
     * in the new scenario and append its breadcrumb to the target trail.
     * Otherwise, return the target scenario's last breadcrumb or cockpit.
     * Returns null when the switch is impossible (unknown scenario).
     */
    async switchScenario(i, o) {
      if (!i || i === this.database) return null;
      const f = (this.scenarioData || {})[i];
      if (!f) return null;
      const p = this.prefix || "", b = typeof o == "string" && o.startsWith("/") && !o.startsWith("//") && (!p || o === p || o.startsWith(`${p}/`) || o.startsWith(`${p}?`) || o.startsWith(`${p}#`)), y = b ? this.breadcrumbs.find((B) => B.url === o) : null, C = b ? o.slice(p.length) || "/" : null;
      this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: [...this.breadcrumbs]
      }, this._persistCrumbs(), this.prefix = f.prefix || "", this.base = f.prefix || "";
      try {
        this.prefix;
      } catch {
      }
      this.database = f.database || i;
      try {
        qp(this.database, this.prefix);
      } catch {
      }
      this.user = f.user || this.user, this.preferences = Hp(f.preferences), this.preferenceVersions = { ...f.preferences_versions || {} }, this.horizon = f.horizon || this.horizon, this.menu = f.menu || [], this.menuVersion = f.menu_version || 0, this.spaApps = f.spa_apps || [], this.appContext = f.app_context || f.appContext || {}, this.webservice = f.webservice || this.webservice, f.theme && this.setTheme(f.theme);
      const E = this.scenario && this.scenario.available || [];
      this.scenario = {
        ...this.scenario || {},
        current: E.find((B) => B.name === i) || {
          name: i,
          tag: i
        }
      }, this.reportMeta = {};
      const N = [
        ...(this.breadcrumbsByScenario || {})[i] || []
      ];
      let P = [];
      if (!N.length) {
        const B = Ds(f.database || i), q = f.user && f.user.username || "";
        B && (!B.username || B.username === q) && (P = B.crumbs);
      }
      const U = N.length ? N : P;
      this.breadcrumbs = U, this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [i]: U
      };
      const z = C ? `${this.prefix}${C.startsWith("/") ? "" : "/"}${C}` : U.length && U[U.length - 1].url || `${this.prefix || ""}/`;
      y && this.pushCrumb(y.title, z);
      try {
        await this.refreshUnread();
      } catch {
      }
      return { target: z };
    },
    showTimeBuckets() {
      this.timeBucketsVisible = !0;
    },
    hideTimeBuckets() {
      this.timeBucketsVisible = !1;
    },
    /**
     * Persist the time-bucket horizon for the current user (same endpoint
     * the legacy subtemplate_timebuckets.html posts to).
     */
    async saveHorizon(i) {
      const o = new URLSearchParams(i).toString();
      await Fn(
        "/horizon/",
        {
          method: "POST",
          body: o,
          headers: { "Content-Type": "application/x-www-form-urlencoded" }
        },
        this
      ), this.horizon = {
        ...this.horizon,
        user: { ...this.horizon.user, ...i }
      };
    },
    getReportMeta(i) {
      return this.reportMeta && this.reportMeta[i] || null;
    },
    setReportMeta(i, o) {
      !i || !o || (this.reportMeta = { ...this.reportMeta || {}, [i]: o });
    },
    getPreferenceVersion(i) {
      return i && this.preferenceVersions && this.preferenceVersions[i] || "";
    },
    setPreferenceVersion(i, o) {
      !i || !o || (this.preferenceVersions = {
        ...this.preferenceVersions || {},
        [i]: o
      });
    },
    async saveSettings(i) {
      const o = await Yp("/settings/", i, this);
      if (i && typeof i == "object") {
        const f = { ...this.preferences || {} };
        for (const p of Object.keys(i))
          f[p] = { ...f[p] || {}, ...i[p] || {} };
        this.preferences = f;
      }
      return o;
    }
  }
}), ks = (i) => i && typeof i == "object" && !Array.isArray(i), js = (i, ...o) => {
  if (!o.length) return i;
  const f = o.shift();
  if (ks(i) && ks(f))
    for (const p in f)
      ks(f[p]) ? (i[p] || Object.assign(i, { [p]: {} }), js(i[p], f[p])) : Object.assign(i, { [p]: f[p] });
  return js(i, ...o);
}, Jp = js(
  {},
  { de: {
    "Failed to load application state.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load application state." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Zugriff verweigert" } },
    "Back to dashboard": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Back to dashboard" } },
    "Page not found:": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Page not found:" } },
    Help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Hilfe" } },
    "time buckets": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Zeitraster" } },
    "bucket size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Raster Größe" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "von" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bis" } },
    "before till": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "von bis" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tage" } },
    weeks: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Wochen" } },
    months: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Monate" } },
    "after current date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nach dem aktuellen Datum" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Abbruch" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "Toggle navigation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toggle navigation" } },
    Search: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Suche" } },
    "%s unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s ungelesene Nachrichten" } },
    "No unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Keine ungelesenen Nachrichten" } },
    preferences: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Einstellungen" } },
    "Log out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Abmelden" } },
    home: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Startseite" } },
    install: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "install" } },
    uninstall: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "uninstall" } },
    documentation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "documentation" } },
    Filter: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filter" } },
    "Filter editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filter-Editor" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Lesezeichen für bevorzugte Berichtskonfigurationen" } },
    "clear filters": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "clear filters" } },
    "save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Änderungen speichern" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Speichern" } },
    "undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Änderungen rückgängig machen" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Rückgängig" } },
    "display table": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tabelle anzeigen" } },
    "display graph": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Grafik anzeigen" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "CSV oder Excel-Datei importieren" } },
    "export as CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "CSV oder Excel-Datei exportieren" } },
    customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "anpassen" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "speichern" } },
    All: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Alle" } },
    "Warning: no data found": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Achtung: keine Daten gefunden" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Fehler" } },
    "select action": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Aktion auswählen" } },
    "Create new object": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Neues Objekt erstellen" } },
    "Copy selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ausgewählte Objekte kopieren" } },
    "Update objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update objects" } },
    "Delete selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ausgewählte Objekte löschen" } },
    "zoom in": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vergrößern" } },
    "zoom out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "verkleinern" } },
    "Get a notification in your inbox when there is activity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Benachrichtigung im Posteingang, wenn eine Aktivität vorliegt" } },
    Following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Folgen" } },
    Follow: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Folgen" } },
    help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "hilfe" } },
    "Chart could not be rendered.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Chart could not be rendered." } },
    users: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Benutzer" } },
    "My preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Meine persönlichen Einstellungen" } },
    "Failed to load preferences.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load preferences." } },
    language: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sprache" } },
    "Number of records per page (between 25 and 10000)": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Number of records per page (between 25 and 10000)" } },
    "Page size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Seitengröße" } },
    theme: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Thema" } },
    "This choice has been overridden in this scenario.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This choice has been overridden in this scenario." } },
    "After login you will be directed to the selected scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "After login you will be directed to the selected scenario" } },
    "default scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Szenario" } },
    "Give your user name a face": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Give your user name a face" } },
    avatar: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Avatar" } },
    "Change password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Passwort ändern" } },
    "Old password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Altes Passwort" } },
    "New password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Neues Passwort" } },
    "New password confirmation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Neues Passwort bestätigen" } },
    "Saving…": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving…" } },
    "Save password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Save password" } },
    "Successfully updated your password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Successfully updated your password" } },
    "reset personalizations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset personalizations" } },
    "no change": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no change" } },
    "reset all": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset all" } },
    "copy from scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from scenario" } },
    "copy from user": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from user" } },
    "This page failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This page failed to load." } },
    Unread: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ungelesen" } },
    inbox: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Eingang" } },
    following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Folgen" } },
    "Your inbox is empty": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your inbox is empty" } },
    "Congrats!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Congrats!" } },
    "You read all messages.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You read all messages." } },
    "You are not following any objects yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are not following any objects yet" } },
    "Failed to load this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this page." } },
    messages: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Nachrichten" } },
    "Failed to load the dashboard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load the dashboard." } },
    close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "close" } },
    "Customize a dashboard row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Dashboard-Zeile anpassen" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Name" } },
    "Add widget": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Widget hinzufügen" } },
    "Add new below": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Füge neue unterhalb hinzu" } },
    "Add new above": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Füge neue oberhalb hinzu" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Entfernen" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fehlgeschlagen" } },
    "New row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "New row" } },
    "From this screen you can install and uninstall extension apps.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "From this screen you can install and uninstall extension apps." } },
    "installed apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "installed apps" } },
    "optional extra apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "optional extra apps" } },
    "This report failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This report failed to load." } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Änderungen speichern" } }
  } },
  { es: {
    "Failed to load application state.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load application state." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permiso denegado" } },
    "Back to dashboard": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Back to dashboard" } },
    "Page not found:": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Page not found:" } },
    Help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ayuda" } },
    "time buckets": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "intervalos de tiempo" } },
    "bucket size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tamaño del intervalo" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "desde" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "hasta" } },
    "before till": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "antes de actual" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "días" } },
    weeks: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "semanas" } },
    months: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "meses" } },
    "after current date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "después de la fecha actual" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancelar" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "Toggle navigation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toggle navigation" } },
    Search: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Búsqueda" } },
    "%s unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s mensajes sin leer" } },
    "No unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No hay mensajes sin leer" } },
    preferences: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "preferencias" } },
    "Log out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Terminar sesión" } },
    home: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inicio" } },
    install: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "install" } },
    uninstall: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "uninstall" } },
    documentation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "documentation" } },
    Filter: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filtro" } },
    "Filter editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Editor de filtros" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Guarda como marcadores tus configuraciones de informes favoritas" } },
    "clear filters": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "clear filters" } },
    "save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "guardar cambios" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Guardar" } },
    "undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "deshacer cambios" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deshacer" } },
    "display table": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "mostrar la tabla" } },
    "display graph": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "mostrar gráfico" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importar archivo CSV o Excel" } },
    "export as CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "exportar como CSV o archivo de Excel" } },
    customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "personalizar" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "guardar" } },
    All: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Todo" } },
    "Warning: no data found": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Aviso: No se encontraron datos" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error" } },
    "select action": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "seleccionar acción" } },
    "Create new object": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Crear nuevo objeto" } },
    "Copy selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Copiar objetos seleccionados" } },
    "Update objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update objects" } },
    "Delete selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Eliminar objetos seleccionados" } },
    "zoom in": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "hacer zoom" } },
    "zoom out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reducir zoom" } },
    "Get a notification in your inbox when there is activity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Recibe una notificación en tu bandeja de entrada cuando hay actividad" } },
    Following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Siguiendo" } },
    Follow: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Seguir" } },
    help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ayuda" } },
    "Chart could not be rendered.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Chart could not be rendered." } },
    users: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "usuarios" } },
    "My preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Mis preferencias" } },
    "Failed to load preferences.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load preferences." } },
    language: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "idioma" } },
    "Number of records per page (between 25 and 10000)": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Number of records per page (between 25 and 10000)" } },
    "Page size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tamaño de página" } },
    theme: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tema" } },
    "This choice has been overridden in this scenario.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This choice has been overridden in this scenario." } },
    "After login you will be directed to the selected scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "After login you will be directed to the selected scenario" } },
    "default scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "escenario por defecto" } },
    "Give your user name a face": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Give your user name a face" } },
    avatar: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "avatar" } },
    "Change password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cambiar contraseña" } },
    "Old password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Contraseña antigua" } },
    "New password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Contraseña nueva" } },
    "New password confirmation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Contraseña nueva (confirmación)" } },
    "Saving…": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving…" } },
    "Save password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Save password" } },
    "Successfully updated your password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Successfully updated your password" } },
    "reset personalizations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset personalizations" } },
    "no change": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no change" } },
    "reset all": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset all" } },
    "copy from scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from scenario" } },
    "copy from user": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from user" } },
    "This page failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This page failed to load." } },
    Unread: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No leído" } },
    inbox: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bandeja de entrada" } },
    following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "siguiendo" } },
    "Your inbox is empty": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your inbox is empty" } },
    "Congrats!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Congrats!" } },
    "You read all messages.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You read all messages." } },
    "You are not following any objects yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are not following any objects yet" } },
    "Failed to load this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this page." } },
    messages: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "mensajes" } },
    "Failed to load the dashboard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load the dashboard." } },
    close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "close" } },
    "Customize a dashboard row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Personalizar linea de panel de control" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nombre" } },
    "Add widget": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Añadir widget" } },
    "Add new below": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Añadir nueva sección abajo" } },
    "Add new above": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Añadir nueva sección arriba" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Eliminar" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ha fallado" } },
    "New row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "New row" } },
    "From this screen you can install and uninstall extension apps.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "From this screen you can install and uninstall extension apps." } },
    "installed apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "installed apps" } },
    "optional extra apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "optional extra apps" } },
    "This report failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This report failed to load." } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "guardar cambios" } }
  } },
  { fr: {
    "Failed to load application state.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load application state." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission refusée" } },
    "Back to dashboard": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Back to dashboard" } },
    "Page not found:": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Page not found:" } },
    Help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Aide" } },
    "time buckets": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "période temporelle" } },
    "bucket size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "taille de la maille temporelle" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "de" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "jusqu'à" } },
    "before till": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "avant jusqu'a" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "jours" } },
    weeks: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "semaines" } },
    months: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "mois" } },
    "after current date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "après la date actuelle" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Annuler" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "Toggle navigation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toggle navigation" } },
    Search: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Rechercher" } },
    "%s unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s messages non lus" } },
    "No unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Aucun message à lire" } },
    preferences: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "préférences" } },
    "Log out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Déconnexion" } },
    home: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "accueil" } },
    install: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "install" } },
    uninstall: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "uninstall" } },
    documentation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "documentation" } },
    Filter: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filtre" } },
    "Filter editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Éditeur de filtres" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ajoutez vos configurations de rapports préférées à vos favoris" } },
    "clear filters": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "clear filters" } },
    "save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "enregistrer les modifications" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Enregistrer" } },
    "undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "annuler les modifications" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Annuler" } },
    "display table": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "afficher la table" } },
    "display graph": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "afficher le graphique" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Régler l'horizon de temps" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importer un fichier CSV ou Excel" } },
    "export as CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "exporter comme fichier CSV ou Excel" } },
    customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "personnaliser" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sauvegarder" } },
    All: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tout" } },
    "Warning: no data found": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Avertissement: Aucune donnée trouvée" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erreur" } },
    "select action": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sélectionner une action" } },
    "Create new object": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Créer un nouvel objet" } },
    "Copy selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Copier les objets sélectionnés" } },
    "Update objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update objects" } },
    "Delete selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Supprimer les objets sélectionnés" } },
    "zoom in": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "zoom avant" } },
    "zoom out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "zoom arrière" } },
    "Get a notification in your inbox when there is activity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Get a notification in your inbox when there is activity" } },
    Following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Suivant" } },
    Follow: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Suivre" } },
    help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "aide" } },
    "Chart could not be rendered.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Chart could not be rendered." } },
    users: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "utilisateurs" } },
    "My preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Mes préférences" } },
    "Failed to load preferences.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load preferences." } },
    language: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "langue" } },
    "Number of records per page (between 25 and 10000)": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Number of records per page (between 25 and 10000)" } },
    "Page size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Taille de page" } },
    theme: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "thème" } },
    "This choice has been overridden in this scenario.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This choice has been overridden in this scenario." } },
    "After login you will be directed to the selected scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "After login you will be directed to the selected scenario" } },
    "default scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "scenario par défaut" } },
    "Give your user name a face": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Give your user name a face" } },
    avatar: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "avatar" } },
    "Change password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Modifier le mot de passe" } },
    "Old password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ancien mot de passe" } },
    "New password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Nouveau mot de passe" } },
    "New password confirmation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Confirmation du nouveau mot de passe" } },
    "Saving…": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving…" } },
    "Save password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Save password" } },
    "Successfully updated your password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Successfully updated your password" } },
    "reset personalizations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset personalizations" } },
    "no change": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no change" } },
    "reset all": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset all" } },
    "copy from scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from scenario" } },
    "copy from user": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from user" } },
    "This page failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This page failed to load." } },
    Unread: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Non lu" } },
    inbox: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "boîte de réception" } },
    following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "suivi" } },
    "Your inbox is empty": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your inbox is empty" } },
    "Congrats!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Congrats!" } },
    "You read all messages.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You read all messages." } },
    "You are not following any objects yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are not following any objects yet" } },
    "Failed to load this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this page." } },
    messages: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "messages" } },
    "Failed to load the dashboard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load the dashboard." } },
    close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "close" } },
    "Customize a dashboard row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Personnaliser une rangée du tableau de bord" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nom" } },
    "Add widget": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ajouter un gadget" } },
    "Add new below": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ajouter un nouveau en dessous" } },
    "Add new above": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ajouter un nouveau au dessus" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Effacer" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "échoué" } },
    "New row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "New row" } },
    "From this screen you can install and uninstall extension apps.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "From this screen you can install and uninstall extension apps." } },
    "installed apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "installed apps" } },
    "optional extra apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "optional extra apps" } },
    "This report failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This report failed to load." } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Enregistrer les modifications" } }
  } },
  { he: {
    "Failed to load application state.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load application state." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    "Back to dashboard": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Back to dashboard" } },
    "Page not found:": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Page not found:" } },
    Help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "עזרה" } },
    "time buckets": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "משך זמן" } },
    "bucket size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "גודל משך זמן" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "-מ" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "before till": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "before till" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ימים" } },
    weeks: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "weeks" } },
    months: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "months" } },
    "after current date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "after current date" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בטל" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "Toggle navigation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toggle navigation" } },
    Search: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "חיפוש" } },
    "%s unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s הודעות שלא נקראו" } },
    "No unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No unread messages" } },
    preferences: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "העדפות" } },
    "Log out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "יציאה" } },
    home: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "home" } },
    install: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "install" } },
    uninstall: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "uninstall" } },
    documentation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "documentation" } },
    Filter: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סינון" } },
    "Filter editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filter editor" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    "clear filters": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "clear filters" } },
    "save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שמור שינויים" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שמור" } },
    "undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בטל שינויים" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בטל" } },
    "display table": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הצג טבלה" } },
    "display graph": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הצג גרף" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ייבא קובץ CSV או Excel" } },
    "export as CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "export as CSV or Excel file" } },
    customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "customize" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    All: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הכל" } },
    "Warning: no data found": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אזהרה: נתונים לא נמצאו" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שגיאה" } },
    "select action": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בחר פעולה" } },
    "Create new object": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "צור אובייקט חדש" } },
    "Copy selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "העתק אובייקטים שנבחרו" } },
    "Update objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update objects" } },
    "Delete selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מחק אובייקטים שנבחרו" } },
    "zoom in": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הגדל" } },
    "zoom out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הקטן" } },
    "Get a notification in your inbox when there is activity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Get a notification in your inbox when there is activity" } },
    Following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Following" } },
    Follow: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Follow" } },
    help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "עזרה" } },
    "Chart could not be rendered.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Chart could not be rendered." } },
    users: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "משתמשים" } },
    "My preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "המועדפים שלי" } },
    "Failed to load preferences.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load preferences." } },
    language: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שפה" } },
    "Number of records per page (between 25 and 10000)": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Number of records per page (between 25 and 10000)" } },
    "Page size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "גודל עמוד" } },
    theme: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "נושא" } },
    "This choice has been overridden in this scenario.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This choice has been overridden in this scenario." } },
    "After login you will be directed to the selected scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "After login you will be directed to the selected scenario" } },
    "default scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "default scenario" } },
    "Give your user name a face": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Give your user name a face" } },
    avatar: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "גלגול" } },
    "Change password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שינוי סיסמה" } },
    "Old password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סיסמה ישנה" } },
    "New password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סיסמה חדשה" } },
    "New password confirmation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אימות סיסמה חדשה" } },
    "Saving…": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving…" } },
    "Save password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Save password" } },
    "Successfully updated your password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Successfully updated your password" } },
    "reset personalizations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset personalizations" } },
    "no change": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no change" } },
    "reset all": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset all" } },
    "copy from scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from scenario" } },
    "copy from user": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from user" } },
    "This page failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This page failed to load." } },
    Unread: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "לא נקרא" } },
    inbox: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inbox" } },
    following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "following" } },
    "Your inbox is empty": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your inbox is empty" } },
    "Congrats!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Congrats!" } },
    "You read all messages.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You read all messages." } },
    "You are not following any objects yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are not following any objects yet" } },
    "Failed to load this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this page." } },
    messages: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הודעות" } },
    "Failed to load the dashboard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load the dashboard." } },
    close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "close" } },
    "Customize a dashboard row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "התאם אישית שורת לוח מחוונים" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שם" } },
    "Add widget": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הוסף יישומון" } },
    "Add new below": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הוסף חדש מתחת" } },
    "Add new above": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הוסף חדש מעלה" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מחק" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "נכשל" } },
    "New row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "New row" } },
    "From this screen you can install and uninstall extension apps.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "From this screen you can install and uninstall extension apps." } },
    "installed apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "installed apps" } },
    "optional extra apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "optional extra apps" } },
    "This report failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This report failed to load." } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שמור שינויים" } }
  } },
  { hr: {
    "Failed to load application state.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load application state." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    "Back to dashboard": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Back to dashboard" } },
    "Page not found:": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Page not found:" } },
    Help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Pomoć" } },
    "time buckets": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vremenski skupovi" } },
    "bucket size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "veličina skupa" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "od" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "before till": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "before till" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dana" } },
    weeks: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tjedana" } },
    months: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Mjeseci" } },
    "after current date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "after current date" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odustani" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "Toggle navigation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toggle navigation" } },
    Search: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Pretraga" } },
    "%s unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s unread messages" } },
    "No unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No unread messages" } },
    preferences: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "postavke" } },
    "Log out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odjava" } },
    home: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "home" } },
    install: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "install" } },
    uninstall: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "uninstall" } },
    documentation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "documentation" } },
    Filter: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filter" } },
    "Filter editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filter editor" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    "clear filters": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "clear filters" } },
    "save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "spremite promjene" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Spremi" } },
    "undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Poništavanje promjena" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Poništi" } },
    "display table": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prikaži tablicu" } },
    "display graph": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prikaži grafiku" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uvezi CSV ili Excel datoteku" } },
    "export as CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Izvezi CSV ili Excel datoteku" } },
    customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prilagodi" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    All: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Svi" } },
    "Warning: no data found": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Upozorenje: podaci nisu pronađeni" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error" } },
    "select action": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odaberite radnju" } },
    "Create new object": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Kreiraj novi objekt" } },
    "Copy selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Kopiraj odabrane objekte" } },
    "Update objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update objects" } },
    "Delete selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Izbriši odabrane objekte" } },
    "zoom in": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "povećaj" } },
    "zoom out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "smanje" } },
    "Get a notification in your inbox when there is activity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Get a notification in your inbox when there is activity" } },
    Following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Following" } },
    Follow: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Follow" } },
    help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pomoć" } },
    "Chart could not be rendered.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Chart could not be rendered." } },
    users: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "korisnici" } },
    "My preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Moje postavke" } },
    "Failed to load preferences.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load preferences." } },
    language: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "jezik" } },
    "Number of records per page (between 25 and 10000)": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Number of records per page (between 25 and 10000)" } },
    "Page size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Veličina stranice" } },
    theme: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tema" } },
    "This choice has been overridden in this scenario.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This choice has been overridden in this scenario." } },
    "After login you will be directed to the selected scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "After login you will be directed to the selected scenario" } },
    "default scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "default scenario" } },
    "Give your user name a face": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Give your user name a face" } },
    avatar: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "avatar" } },
    "Change password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Promijeni lozinku" } },
    "Old password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Stara lozinka" } },
    "New password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Nova lozinka" } },
    "New password confirmation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Potvrda nove lozinke" } },
    "Saving…": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving…" } },
    "Save password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Save password" } },
    "Successfully updated your password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Successfully updated your password" } },
    "reset personalizations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset personalizations" } },
    "no change": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no change" } },
    "reset all": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset all" } },
    "copy from scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from scenario" } },
    "copy from user": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from user" } },
    "This page failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This page failed to load." } },
    Unread: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Nepročitane" } },
    inbox: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inbox" } },
    following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "following" } },
    "Your inbox is empty": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your inbox is empty" } },
    "Congrats!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Congrats!" } },
    "You read all messages.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You read all messages." } },
    "You are not following any objects yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are not following any objects yet" } },
    "Failed to load this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this page." } },
    messages: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "messages" } },
    "Failed to load the dashboard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load the dashboard." } },
    close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "close" } },
    "Customize a dashboard row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prilagodite red na nadzornoj ploči" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ime" } },
    "Add widget": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Widget dodaj" } },
    "Add new below": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dodaj nove ispod" } },
    "Add new above": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Dodaj novi iznad" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ukloni" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nije uspjelo" } },
    "New row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "New row" } },
    "From this screen you can install and uninstall extension apps.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "From this screen you can install and uninstall extension apps." } },
    "installed apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "installed apps" } },
    "optional extra apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "optional extra apps" } },
    "This report failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This report failed to load." } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "spremite promjene" } }
  } },
  { it: {
    "Failed to load application state.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load application state." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permesso negato" } },
    "Back to dashboard": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Back to dashboard" } },
    "Page not found:": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Page not found:" } },
    Help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Aiuto" } },
    "time buckets": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "periodo di pianificazione" } },
    "bucket size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dimensione del bucket" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "da" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "a" } },
    "before till": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prima, a" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "giorni" } },
    weeks: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "settimane" } },
    months: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "mesi" } },
    "after current date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dopo la data attuale" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancella" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "Toggle navigation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toggle navigation" } },
    Search: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cerca" } },
    "%s unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s messaggi non letti" } },
    "No unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No unread messages" } },
    preferences: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "preferenze" } },
    "Log out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Esci" } },
    home: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "home" } },
    install: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "install" } },
    uninstall: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "uninstall" } },
    documentation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "documentation" } },
    Filter: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filtra" } },
    "Filter editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filter editor" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Salva la visualizzazione del report" } },
    "clear filters": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "clear filters" } },
    "save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "salvare le modifiche" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Salva" } },
    "undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "annulla le modifiche" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Annulla" } },
    "display table": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "visualizza tabella" } },
    "display graph": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "visualizza grafico" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importa file CSV o Excel" } },
    "export as CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "esporta file CSV o Excel" } },
    customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "personalizzare" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "salva" } },
    All: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tutti" } },
    "Warning: no data found": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Avvertimento: nessun dato trovato" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Errore" } },
    "select action": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "seleziona azione" } },
    "Create new object": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Crea un nuovo oggetto" } },
    "Copy selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Copia gli oggetti selezionati" } },
    "Update objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update objects" } },
    "Delete selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancella gli oggetti selezionati" } },
    "zoom in": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "zoom in avanti" } },
    "zoom out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "zoom all'indietro" } },
    "Get a notification in your inbox when there is activity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ricevi una notifica nella inbox quando ci sono attività" } },
    Following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Seguiti" } },
    Follow: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Segui" } },
    help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "aiuto" } },
    "Chart could not be rendered.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Chart could not be rendered." } },
    users: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "utenti" } },
    "My preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Mie preferenze" } },
    "Failed to load preferences.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load preferences." } },
    language: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lingua" } },
    "Number of records per page (between 25 and 10000)": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Number of records per page (between 25 and 10000)" } },
    "Page size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Dimensione della pagina" } },
    theme: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tema" } },
    "This choice has been overridden in this scenario.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This choice has been overridden in this scenario." } },
    "After login you will be directed to the selected scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "After login you will be directed to the selected scenario" } },
    "default scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "scenario predefinito" } },
    "Give your user name a face": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Give your user name a face" } },
    avatar: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "avatar" } },
    "Change password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Modifica password" } },
    "Old password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Password attuale" } },
    "New password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Nuova password" } },
    "New password confirmation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Conferma nuova password" } },
    "Saving…": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving…" } },
    "Save password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Save password" } },
    "Successfully updated your password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Successfully updated your password" } },
    "reset personalizations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset personalizations" } },
    "no change": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no change" } },
    "reset all": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset all" } },
    "copy from scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from scenario" } },
    "copy from user": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from user" } },
    "This page failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This page failed to load." } },
    Unread: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Non letti" } },
    inbox: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inbox" } },
    following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stai seguendo" } },
    "Your inbox is empty": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your inbox is empty" } },
    "Congrats!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Congrats!" } },
    "You read all messages.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You read all messages." } },
    "You are not following any objects yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are not following any objects yet" } },
    "Failed to load this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this page." } },
    messages: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "messaggi" } },
    "Failed to load the dashboard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load the dashboard." } },
    close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "close" } },
    "Customize a dashboard row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Personalizza una riga del cruscotto" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nome" } },
    "Add widget": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Aggiungi widget" } },
    "Add new below": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Aggiungi nuovo sotto" } },
    "Add new above": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Aggiungi nuovo sopra" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancella" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fallito" } },
    "New row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "New row" } },
    "From this screen you can install and uninstall extension apps.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "From this screen you can install and uninstall extension apps." } },
    "installed apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "installed apps" } },
    "optional extra apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "optional extra apps" } },
    "This report failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This report failed to load." } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "salvare le modifiche" } }
  } },
  { ja: {
    "Failed to load application state.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load application state." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "アクセス拒否" } },
    "Back to dashboard": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Back to dashboard" } },
    "Page not found:": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Page not found:" } },
    Help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ヘルプ" } },
    "time buckets": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "タイムバケット" } },
    "bucket size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "バケットサイズ" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "から" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "before till": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "before till" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "日" } },
    weeks: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "週" } },
    months: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "月" } },
    "after current date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "after current date" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "キャンセル" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "Toggle navigation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toggle navigation" } },
    Search: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "検索" } },
    "%s unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s unread messages" } },
    "No unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "未読メッセージはありません" } },
    preferences: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "設定" } },
    "Log out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ログアウト" } },
    home: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ホーム" } },
    install: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "install" } },
    uninstall: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "uninstall" } },
    documentation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "documentation" } },
    Filter: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "フィルター" } },
    "Filter editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filter editor" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    "clear filters": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "clear filters" } },
    "save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "変更を保存" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存" } },
    "undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "変更を元に戻す" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "元に戻す" } },
    "display table": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "テーブルを表示" } },
    "display graph": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "グラフを表示" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "CSVまたはExcelファイルのインポート" } },
    "export as CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "CSVまたはExcelファイルとしてエクスポート" } },
    customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "カスタマイズ" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存" } },
    All: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "全て" } },
    "Warning: no data found": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "警告: データがありません" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "エラー" } },
    "select action": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "アクションを選択" } },
    "Create new object": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新しいオブジェクトを作成" } },
    "Copy selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "選択したオブジェクトを複製" } },
    "Update objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update objects" } },
    "Delete selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "選択したオブジェクトを削除" } },
    "zoom in": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ズームイン" } },
    "zoom out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ズームアウト" } },
    "Get a notification in your inbox when there is activity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Get a notification in your inbox when there is activity" } },
    Following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "フォロー中" } },
    Follow: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "フォロー" } },
    help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ヘルプ" } },
    "Chart could not be rendered.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Chart could not be rendered." } },
    users: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ユーザー" } },
    "My preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ユーザー設定" } },
    "Failed to load preferences.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load preferences." } },
    language: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "言語" } },
    "Number of records per page (between 25 and 10000)": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Number of records per page (between 25 and 10000)" } },
    "Page size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ページサイズ" } },
    theme: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "テーマ" } },
    "This choice has been overridden in this scenario.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This choice has been overridden in this scenario." } },
    "After login you will be directed to the selected scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "After login you will be directed to the selected scenario" } },
    "default scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "default scenario" } },
    "Give your user name a face": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Give your user name a face" } },
    avatar: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "アバター" } },
    "Change password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "パスワードの変更" } },
    "Old password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "元のパスワード" } },
    "New password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新しいパスワード" } },
    "New password confirmation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新しいパスワード(確認用)" } },
    "Saving…": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving…" } },
    "Save password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Save password" } },
    "Successfully updated your password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Successfully updated your password" } },
    "reset personalizations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset personalizations" } },
    "no change": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no change" } },
    "reset all": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset all" } },
    "copy from scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from scenario" } },
    "copy from user": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from user" } },
    "This page failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This page failed to load." } },
    Unread: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "未読" } },
    inbox: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "受信Box" } },
    following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "フォローしている" } },
    "Your inbox is empty": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your inbox is empty" } },
    "Congrats!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Congrats!" } },
    "You read all messages.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You read all messages." } },
    "You are not following any objects yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are not following any objects yet" } },
    "Failed to load this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this page." } },
    messages: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "messages" } },
    "Failed to load the dashboard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load the dashboard." } },
    close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "close" } },
    "Customize a dashboard row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ダッシュボードをカスタマイズしています" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "名前" } },
    "Add widget": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ウィジェットを追加" } },
    "Add new below": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "下部に新規追加" } },
    "Add new above": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "上部に新規追加" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "削除" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "失敗" } },
    "New row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "New row" } },
    "From this screen you can install and uninstall extension apps.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "From this screen you can install and uninstall extension apps." } },
    "installed apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "installed apps" } },
    "optional extra apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "optional extra apps" } },
    "This report failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This report failed to load." } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "変更を保存" } }
  } },
  { nl: {
    "Failed to load application state.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load application state." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toegang geweigerd" } },
    "Back to dashboard": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Back to dashboard" } },
    "Page not found:": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Page not found:" } },
    Help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Help" } },
    "time buckets": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tijdsbuckets" } },
    "bucket size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bucketgrootte" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "van" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tot" } },
    "before till": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "voor tot" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dagen" } },
    weeks: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "weken" } },
    months: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "maanden" } },
    "after current date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "na huidige datum" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Annuleer" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "Toggle navigation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toggle navigation" } },
    Search: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Zoek" } },
    "%s unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s ongelezen berichten" } },
    "No unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Geen ongelezen berichten" } },
    preferences: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "instellingen" } },
    "Log out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Afmelden" } },
    home: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "home" } },
    install: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "install" } },
    uninstall: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "uninstall" } },
    documentation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "documentation" } },
    Filter: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filter" } },
    "Filter editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filter editor" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark je favoriete rapport configuraties" } },
    "clear filters": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "clear filters" } },
    "save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sla wijzigingen op" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bewaar" } },
    "undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "undo wijzigingen" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Undo" } },
    "display table": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "toon tabel" } },
    "display graph": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "toon grafiek" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "instellen tijdshorizon" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importeer CSV of Excel bestand" } },
    "export as CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "exporteer CSV of Excel bestand" } },
    customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "personaliseer" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    All: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Alle" } },
    "Warning: no data found": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Warning: geen data gevonden" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Fout" } },
    "select action": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "selecteer actie" } },
    "Create new object": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Creeer nieuw object" } },
    "Copy selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Kopieer geselecteerde objecten" } },
    "Update objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update objects" } },
    "Delete selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Verwijder geselecteerde objecten" } },
    "zoom in": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inzoemen" } },
    "zoom out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "uitzoemen" } },
    "Get a notification in your inbox when there is activity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ontvang een melding in je postvak IN wanneer er activiteit is" } },
    Following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Volgend" } },
    Follow: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Volg" } },
    help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "help" } },
    "Chart could not be rendered.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Chart could not be rendered." } },
    users: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "gebruikers" } },
    "My preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Mijn instellingen" } },
    "Failed to load preferences.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load preferences." } },
    language: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "taal" } },
    "Number of records per page (between 25 and 10000)": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Number of records per page (between 25 and 10000)" } },
    "Page size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Paginagrootte" } },
    theme: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "thema" } },
    "This choice has been overridden in this scenario.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This choice has been overridden in this scenario." } },
    "After login you will be directed to the selected scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "After login you will be directed to the selected scenario" } },
    "default scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "standaardscenario" } },
    "Give your user name a face": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Give your user name a face" } },
    avatar: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "avatar" } },
    "Change password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Wachtwoord wijzigen" } },
    "Old password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Oud wachtwoord" } },
    "New password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Nieuw wachtwoord" } },
    "New password confirmation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Nieuw wachtwoord bevestigen" } },
    "Saving…": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving…" } },
    "Save password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Save password" } },
    "Successfully updated your password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Successfully updated your password" } },
    "reset personalizations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset personalizations" } },
    "no change": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no change" } },
    "reset all": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset all" } },
    "copy from scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from scenario" } },
    "copy from user": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from user" } },
    "This page failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This page failed to load." } },
    Unread: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ongelezen" } },
    inbox: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inbox" } },
    following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "volgend" } },
    "Your inbox is empty": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your inbox is empty" } },
    "Congrats!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Congrats!" } },
    "You read all messages.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You read all messages." } },
    "You are not following any objects yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are not following any objects yet" } },
    "Failed to load this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this page." } },
    messages: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bericht" } },
    "Failed to load the dashboard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load the dashboard." } },
    close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "close" } },
    "Customize a dashboard row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Personaliseer een dashboardrij" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "naam" } },
    "Add widget": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Voeg widget toe" } },
    "Add new below": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Voeg onderaan toe" } },
    "Add new above": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Voeg bovenaan toe" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Verwijder" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fout" } },
    "New row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "New row" } },
    "From this screen you can install and uninstall extension apps.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "From this screen you can install and uninstall extension apps." } },
    "installed apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "installed apps" } },
    "optional extra apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "optional extra apps" } },
    "This report failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This report failed to load." } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sla wijzigingen op" } }
  } },
  { "pt-br": {
    "Failed to load application state.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load application state." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permissão negada" } },
    "Back to dashboard": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Back to dashboard" } },
    "Page not found:": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Page not found:" } },
    Help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ajuda" } },
    "time buckets": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "intervalos de tempo" } },
    "bucket size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tamanho do intervalo" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "de" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "até" } },
    "before till": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "antes de" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dias" } },
    weeks: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "semanas" } },
    months: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "meses" } },
    "after current date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "depois da data atual" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancelar" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "Toggle navigation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toggle navigation" } },
    Search: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Procurar" } },
    "%s unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s mensagens não lidas" } },
    "No unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Não existem mensagens não lidas" } },
    preferences: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "preferências" } },
    "Log out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Encerrar sessão" } },
    home: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "página principal" } },
    install: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "install" } },
    uninstall: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "uninstall" } },
    documentation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "documentation" } },
    Filter: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filtro" } },
    "Filter editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Editor de filtros" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    "clear filters": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "clear filters" } },
    "save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "guardar alterações" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Guardar" } },
    "undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "desfazer alterações" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Desfazer" } },
    "display table": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "mostrar tabela" } },
    "display graph": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "mostrar gráfico" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importar ficheiro Excel ou CSV" } },
    "export as CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "exportar ficheiro CSV ou Excel" } },
    customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "personalizar" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "salvar" } },
    All: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Todos" } },
    "Warning: no data found": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Aviso: dados não encontrados" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erro" } },
    "select action": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "selecionar ação" } },
    "Create new object": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Criar novo objecto" } },
    "Copy selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Copiar objectos selecionados" } },
    "Update objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update objects" } },
    "Delete selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apagar objectos selecionados" } },
    "zoom in": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "aumentar zoom" } },
    "zoom out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "diminuir zoom" } },
    "Get a notification in your inbox when there is activity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Receba uma notificação em sua caixa de entrada quando houver atividade" } },
    Following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Seguindo" } },
    Follow: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Seguir" } },
    help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ajuda" } },
    "Chart could not be rendered.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Chart could not be rendered." } },
    users: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "usuários" } },
    "My preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Minhas preferências" } },
    "Failed to load preferences.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load preferences." } },
    language: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "idioma" } },
    "Number of records per page (between 25 and 10000)": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Number of records per page (between 25 and 10000)" } },
    "Page size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tamanho de página" } },
    theme: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tema" } },
    "This choice has been overridden in this scenario.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This choice has been overridden in this scenario." } },
    "After login you will be directed to the selected scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "After login you will be directed to the selected scenario" } },
    "default scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "default scenario" } },
    "Give your user name a face": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Give your user name a face" } },
    avatar: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "avatar" } },
    "Change password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Alterar senha" } },
    "Old password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Senha antiga" } },
    "New password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Nova senha" } },
    "New password confirmation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Confirmação da nova senha" } },
    "Saving…": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving…" } },
    "Save password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Save password" } },
    "Successfully updated your password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Successfully updated your password" } },
    "reset personalizations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset personalizations" } },
    "no change": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no change" } },
    "reset all": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset all" } },
    "copy from scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from scenario" } },
    "copy from user": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from user" } },
    "This page failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This page failed to load." } },
    Unread: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Não lida" } },
    inbox: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inbox" } },
    following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "seguindo" } },
    "Your inbox is empty": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your inbox is empty" } },
    "Congrats!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Congrats!" } },
    "You read all messages.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You read all messages." } },
    "You are not following any objects yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are not following any objects yet" } },
    "Failed to load this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this page." } },
    messages: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "mensagens" } },
    "Failed to load the dashboard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load the dashboard." } },
    close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "close" } },
    "Customize a dashboard row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Personalizar uma secção" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nome" } },
    "Add widget": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Adicionar widget" } },
    "Add new below": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Adicionar secção em baixo" } },
    "Add new above": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Adicionar secção acima" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apagar" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "falhado" } },
    "New row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "New row" } },
    "From this screen you can install and uninstall extension apps.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "From this screen you can install and uninstall extension apps." } },
    "installed apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "installed apps" } },
    "optional extra apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "optional extra apps" } },
    "This report failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This report failed to load." } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "guardar alterações" } }
  } },
  { pt: {
    "Failed to load application state.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load application state." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    "Back to dashboard": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Back to dashboard" } },
    "Page not found:": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Page not found:" } },
    Help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ajuda" } },
    "time buckets": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "intervalos de tempo" } },
    "bucket size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tamanho do intervalo" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "de" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "before till": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "before till" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dias" } },
    weeks: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "semanas" } },
    months: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "meses" } },
    "after current date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "after current date" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancelar" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "Toggle navigation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toggle navigation" } },
    Search: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Procurar" } },
    "%s unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s mensagens não lidas" } },
    "No unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No unread messages" } },
    preferences: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "preferências" } },
    "Log out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sair" } },
    home: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "home" } },
    install: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "install" } },
    uninstall: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "uninstall" } },
    documentation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "documentation" } },
    Filter: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filtro" } },
    "Filter editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filter editor" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    "clear filters": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "clear filters" } },
    "save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "guardar alterações" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Guardar" } },
    "undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "desfazer alterações" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Desfazer" } },
    "display table": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "mostrar tabela" } },
    "display graph": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "mostrar gráfico" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importar ficheiro Excel ou CSV" } },
    "export as CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "exportar ficheiro CSV ou Excel" } },
    customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "personalizar" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    All: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Todos" } },
    "Warning: no data found": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Aviso: dados não encontrados" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erro" } },
    "select action": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "selecionar acção" } },
    "Create new object": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Criar novo objecto" } },
    "Copy selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Copiar objectos seleccionados" } },
    "Update objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update objects" } },
    "Delete selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apagar objectos seleccionados" } },
    "zoom in": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "aumentar zoom" } },
    "zoom out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "diminuir zoom" } },
    "Get a notification in your inbox when there is activity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Get a notification in your inbox when there is activity" } },
    Following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Following" } },
    Follow: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Follow" } },
    help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ajuda" } },
    "Chart could not be rendered.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Chart could not be rendered." } },
    users: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "utilizadores" } },
    "My preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Minhas preferências" } },
    "Failed to load preferences.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load preferences." } },
    language: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "idioma" } },
    "Number of records per page (between 25 and 10000)": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Number of records per page (between 25 and 10000)" } },
    "Page size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tamanho de página" } },
    theme: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tema" } },
    "This choice has been overridden in this scenario.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This choice has been overridden in this scenario." } },
    "After login you will be directed to the selected scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "After login you will be directed to the selected scenario" } },
    "default scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "default scenario" } },
    "Give your user name a face": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Give your user name a face" } },
    avatar: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "avatar" } },
    "Change password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Modificar palavra-passe" } },
    "Old password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Palavra-passe antiga" } },
    "New password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Nova palavra-passe" } },
    "New password confirmation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Confirmação da nova palavra-passe" } },
    "Saving…": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving…" } },
    "Save password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Save password" } },
    "Successfully updated your password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Successfully updated your password" } },
    "reset personalizations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset personalizations" } },
    "no change": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no change" } },
    "reset all": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset all" } },
    "copy from scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from scenario" } },
    "copy from user": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from user" } },
    "This page failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This page failed to load." } },
    Unread: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unread" } },
    inbox: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inbox" } },
    following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "following" } },
    "Your inbox is empty": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your inbox is empty" } },
    "Congrats!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Congrats!" } },
    "You read all messages.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You read all messages." } },
    "You are not following any objects yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are not following any objects yet" } },
    "Failed to load this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this page." } },
    messages: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "mensagens" } },
    "Failed to load the dashboard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load the dashboard." } },
    close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "close" } },
    "Customize a dashboard row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Personalizar uma secção" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nome" } },
    "Add widget": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Adicionar widget" } },
    "Add new below": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Adicionar secção em baixo" } },
    "Add new above": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Adicionar secção acima" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apagar" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "falhado" } },
    "New row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "New row" } },
    "From this screen you can install and uninstall extension apps.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "From this screen you can install and uninstall extension apps." } },
    "installed apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "installed apps" } },
    "optional extra apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "optional extra apps" } },
    "This report failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This report failed to load." } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "guardar alterações" } }
  } },
  { ru: {
    "Failed to load application state.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load application state." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    "Back to dashboard": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Back to dashboard" } },
    "Page not found:": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Page not found:" } },
    Help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Справка" } },
    "time buckets": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "время периода" } },
    "bucket size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "размер периода" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "из" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "before till": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "before till" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дней" } },
    weeks: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "недель" } },
    months: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "месяцев" } },
    "after current date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "after current date" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Отмена" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "Toggle navigation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toggle navigation" } },
    Search: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Поиск" } },
    "%s unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s unread messages" } },
    "No unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No unread messages" } },
    preferences: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "настройки" } },
    "Log out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Выйти" } },
    home: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "home" } },
    install: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "install" } },
    uninstall: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "uninstall" } },
    documentation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "documentation" } },
    Filter: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Фильтр" } },
    "Filter editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filter editor" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    "clear filters": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "clear filters" } },
    "save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "сохранить изменения" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Сохранить" } },
    "undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "отменить изменения" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Отменить" } },
    "display table": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "показать таблицу" } },
    "display graph": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "показать график" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "импорт из CSV или Excel" } },
    "export as CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "экспорт CSV или Excel" } },
    customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "настроить" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "сохранить" } },
    All: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Все" } },
    "Warning: no data found": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Данные не найдены" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ошибка" } },
    "select action": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "выберите действие" } },
    "Create new object": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Создать новый объект" } },
    "Copy selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Копировать выбранные объекты" } },
    "Update objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update objects" } },
    "Delete selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Удалить выбранные объекты" } },
    "zoom in": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "увеличить" } },
    "zoom out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "уменьшить" } },
    "Get a notification in your inbox when there is activity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Get a notification in your inbox when there is activity" } },
    Following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Following" } },
    Follow: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Follow" } },
    help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "справка" } },
    "Chart could not be rendered.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Chart could not be rendered." } },
    users: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "пользователи" } },
    "My preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Настройки профиля" } },
    "Failed to load preferences.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load preferences." } },
    language: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "язык" } },
    "Number of records per page (between 25 and 10000)": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Number of records per page (between 25 and 10000)" } },
    "Page size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Размер страницы" } },
    theme: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "тема" } },
    "This choice has been overridden in this scenario.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This choice has been overridden in this scenario." } },
    "After login you will be directed to the selected scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "After login you will be directed to the selected scenario" } },
    "default scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "default scenario" } },
    "Give your user name a face": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Give your user name a face" } },
    avatar: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "avatar" } },
    "Change password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Изменить пароль" } },
    "Old password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Старый пароль" } },
    "New password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Новый пароль" } },
    "New password confirmation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Подтверждение нового пароля" } },
    "Saving…": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving…" } },
    "Save password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Save password" } },
    "Successfully updated your password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Successfully updated your password" } },
    "reset personalizations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset personalizations" } },
    "no change": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no change" } },
    "reset all": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset all" } },
    "copy from scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from scenario" } },
    "copy from user": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from user" } },
    "This page failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This page failed to load." } },
    Unread: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unread" } },
    inbox: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inbox" } },
    following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "following" } },
    "Your inbox is empty": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your inbox is empty" } },
    "Congrats!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Congrats!" } },
    "You read all messages.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You read all messages." } },
    "You are not following any objects yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are not following any objects yet" } },
    "Failed to load this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this page." } },
    messages: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "сообщения" } },
    "Failed to load the dashboard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load the dashboard." } },
    close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "close" } },
    "Customize a dashboard row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Настройка строки панели инструментов" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "наименование" } },
    "Add widget": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Добавить виджет" } },
    "Add new below": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Добавить ниже" } },
    "Add new above": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Добавить выше" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Удалить" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "не удалось" } },
    "New row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "New row" } },
    "From this screen you can install and uninstall extension apps.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "From this screen you can install and uninstall extension apps." } },
    "installed apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "installed apps" } },
    "optional extra apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "optional extra apps" } },
    "This report failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This report failed to load." } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "сохранить изменения" } }
  } },
  { uk: {
    "Failed to load application state.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load application state." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "У дозволі відмовлено" } },
    "Back to dashboard": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Back to dashboard" } },
    "Page not found:": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Page not found:" } },
    Help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Допомога" } },
    "time buckets": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "час періоду" } },
    "bucket size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "розмір періоду" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "з" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "before till": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "before till" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "днів" } },
    weeks: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "тижнів" } },
    months: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "місяців" } },
    "after current date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "after current date" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Скасувати" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "Toggle navigation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toggle navigation" } },
    Search: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Пошук" } },
    "%s unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s unread messages" } },
    "No unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No unread messages" } },
    preferences: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "уподобання" } },
    "Log out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Вийти" } },
    home: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "home" } },
    install: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "install" } },
    uninstall: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "uninstall" } },
    documentation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "documentation" } },
    Filter: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Відфільтрувати" } },
    "Filter editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filter editor" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    "clear filters": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "clear filters" } },
    "save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "зберегти зміни" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Збережіть" } },
    "undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "скасувати зміни" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Скасувати" } },
    "display table": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "показати таблицю" } },
    "display graph": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "графік відображення" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Імпорт файлу CSV або Excel" } },
    "export as CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "експортувати у форматі CSV або Excel" } },
    customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "налаштувати" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "збережіть" } },
    All: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Всі" } },
    "Warning: no data found": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Попередження: даних не знайдено" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "помилка" } },
    "select action": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "выберите действие" } },
    "Create new object": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Створіть новий об’єкт" } },
    "Copy selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Скопіюйте вибрані об'єкти" } },
    "Update objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update objects" } },
    "Delete selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Видалити вибрані об'єкти" } },
    "zoom in": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "збільшувати" } },
    "zoom out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "зменшення" } },
    "Get a notification in your inbox when there is activity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Get a notification in your inbox when there is activity" } },
    Following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Following" } },
    Follow: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Follow" } },
    help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "допомога" } },
    "Chart could not be rendered.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Chart could not be rendered." } },
    users: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "користувачі" } },
    "My preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Мої уподобання" } },
    "Failed to load preferences.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load preferences." } },
    language: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "мова" } },
    "Number of records per page (between 25 and 10000)": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Number of records per page (between 25 and 10000)" } },
    "Page size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Розмір сторінки" } },
    theme: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "тема" } },
    "This choice has been overridden in this scenario.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This choice has been overridden in this scenario." } },
    "After login you will be directed to the selected scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "After login you will be directed to the selected scenario" } },
    "default scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "default scenario" } },
    "Give your user name a face": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Give your user name a face" } },
    avatar: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "avatar" } },
    "Change password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Змінити пароль" } },
    "Old password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Старий пароль" } },
    "New password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Новий пароль" } },
    "New password confirmation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Підтвердження нового пароля" } },
    "Saving…": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving…" } },
    "Save password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Save password" } },
    "Successfully updated your password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Successfully updated your password" } },
    "reset personalizations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset personalizations" } },
    "no change": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no change" } },
    "reset all": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset all" } },
    "copy from scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from scenario" } },
    "copy from user": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from user" } },
    "This page failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This page failed to load." } },
    Unread: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unread" } },
    inbox: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inbox" } },
    following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "following" } },
    "Your inbox is empty": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your inbox is empty" } },
    "Congrats!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Congrats!" } },
    "You read all messages.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You read all messages." } },
    "You are not following any objects yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are not following any objects yet" } },
    "Failed to load this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this page." } },
    messages: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "messages" } },
    "Failed to load the dashboard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load the dashboard." } },
    close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "close" } },
    "Customize a dashboard row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Налаштуйте рядок інформаційної панелі" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "назва" } },
    "Add widget": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Додати віджет" } },
    "Add new below": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Додайте нове нижче" } },
    "Add new above": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Додайте нове вище" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Видалити" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "не вдалося" } },
    "New row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "New row" } },
    "From this screen you can install and uninstall extension apps.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "From this screen you can install and uninstall extension apps." } },
    "installed apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "installed apps" } },
    "optional extra apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "optional extra apps" } },
    "This report failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This report failed to load." } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "зберегти зміни" } }
  } },
  { "zh-hans": {
    "Failed to load application state.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load application state." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    "Back to dashboard": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Back to dashboard" } },
    "Page not found:": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Page not found:" } },
    Help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "帮助" } },
    "time buckets": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "时间表" } },
    "bucket size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "日期范围" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "从" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "直至" } },
    "before till": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "before till" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "天" } },
    weeks: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "周" } },
    months: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "月" } },
    "after current date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "于当前日期之后" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "取消" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "确定" } },
    "Toggle navigation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toggle navigation" } },
    Search: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "搜索" } },
    "%s unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s 条未读消息" } },
    "No unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No unread messages" } },
    preferences: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "首选项" } },
    "Log out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "注销" } },
    home: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "home" } },
    install: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "install" } },
    uninstall: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "uninstall" } },
    documentation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "documentation" } },
    Filter: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "过滤器" } },
    "Filter editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "过滤编辑器" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "为您喜爱的报告配置添加书签" } },
    "clear filters": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "clear filters" } },
    "save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存更改" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存" } },
    "undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "撤销更改" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "撤销" } },
    "display table": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "显示表" } },
    "display graph": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "显示图标" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "设置时间范围" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "导入CSV或Excel文件" } },
    "export as CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "导出为CSV或Excel文件" } },
    customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "定制用户界面" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存" } },
    All: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "全部" } },
    "Warning: no data found": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "警告: 找不到数据" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "错误" } },
    "select action": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "选择动作" } },
    "Create new object": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "创建新对象" } },
    "Copy selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "复制所选的对象" } },
    "Update objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update objects" } },
    "Delete selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "删除所选的对象" } },
    "zoom in": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "放大" } },
    "zoom out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "缩小" } },
    "Get a notification in your inbox when there is activity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "如有活动将在您的收件箱通知" } },
    Following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Following" } },
    Follow: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Follow" } },
    help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "帮助" } },
    "Chart could not be rendered.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Chart could not be rendered." } },
    users: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "用户" } },
    "My preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "我的首选项" } },
    "Failed to load preferences.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load preferences." } },
    language: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "语言" } },
    "Number of records per page (between 25 and 10000)": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Number of records per page (between 25 and 10000)" } },
    "Page size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "页面大小" } },
    theme: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "主题" } },
    "This choice has been overridden in this scenario.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This choice has been overridden in this scenario." } },
    "After login you will be directed to the selected scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "After login you will be directed to the selected scenario" } },
    "default scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "默认情况" } },
    "Give your user name a face": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Give your user name a face" } },
    avatar: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "avatar" } },
    "Change password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "修改密码" } },
    "Old password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "旧密码" } },
    "New password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新密码" } },
    "New password confirmation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "确认新密码" } },
    "Saving…": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving…" } },
    "Save password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Save password" } },
    "Successfully updated your password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Successfully updated your password" } },
    "reset personalizations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset personalizations" } },
    "no change": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no change" } },
    "reset all": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset all" } },
    "copy from scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from scenario" } },
    "copy from user": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from user" } },
    "This page failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This page failed to load." } },
    Unread: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unread" } },
    inbox: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inbox" } },
    following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "following" } },
    "Your inbox is empty": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your inbox is empty" } },
    "Congrats!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Congrats!" } },
    "You read all messages.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You read all messages." } },
    "You are not following any objects yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are not following any objects yet" } },
    "Failed to load this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this page." } },
    messages: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "消息" } },
    "Failed to load the dashboard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load the dashboard." } },
    close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "close" } },
    "Customize a dashboard row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "自定义一个仪表盘行" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "名称" } },
    "Add widget": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "添加插件" } },
    "Add new below": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "在下面添加新记录" } },
    "Add new above": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "在上面添加新记录" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "删除" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "失败" } },
    "New row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "New row" } },
    "From this screen you can install and uninstall extension apps.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "From this screen you can install and uninstall extension apps." } },
    "installed apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "installed apps" } },
    "optional extra apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "optional extra apps" } },
    "This report failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This report failed to load." } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存更改" } }
  } },
  { "zh-hant": {
    "Failed to load application state.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load application state." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    "Failed to load this report.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this report." } },
    "Permission denied": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Permission denied" } },
    "Back to dashboard": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Back to dashboard" } },
    "Page not found:": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Page not found:" } },
    Help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "幫助" } },
    "time buckets": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "時間單位段" } },
    "bucket size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "存儲段容量" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "從" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "before till": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "before till" } },
    days: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "天" } },
    weeks: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "周" } },
    months: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "月" } },
    "after current date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "after current date" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "取消" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "確定" } },
    "Toggle navigation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toggle navigation" } },
    Search: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "搜索" } },
    "%s unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s unread messages" } },
    "No unread messages": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No unread messages" } },
    preferences: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "首選項" } },
    "Log out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "登出" } },
    home: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "home" } },
    install: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "install" } },
    uninstall: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "uninstall" } },
    documentation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "documentation" } },
    Filter: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "過濾器" } },
    "Filter editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Filter editor" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    "clear filters": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "clear filters" } },
    "save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存更改" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存" } },
    "undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "取消更改" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "撤銷" } },
    "display table": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "顯示表" } },
    "display graph": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "顯示圖示" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "導入CSV或Excel文件" } },
    "export as CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "導出為CSV或Excel文件" } },
    customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "定制使用者介面" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    All: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "全部" } },
    "Warning: no data found": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "警告: 找不到數據" } },
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "錯誤" } },
    "select action": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "選擇動作" } },
    "Create new object": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "創建新對象" } },
    "Copy selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "複製所選的對象" } },
    "Update objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update objects" } },
    "Delete selected objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "刪除所選的對象" } },
    "zoom in": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "放大" } },
    "zoom out": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "縮小" } },
    "Get a notification in your inbox when there is activity": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Get a notification in your inbox when there is activity" } },
    Following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Following" } },
    Follow: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Follow" } },
    help: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "幫助" } },
    "Chart could not be rendered.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Chart could not be rendered." } },
    users: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "使用者" } },
    "My preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "我的首選項" } },
    "Failed to load preferences.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load preferences." } },
    language: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "語言" } },
    "Number of records per page (between 25 and 10000)": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Number of records per page (between 25 and 10000)" } },
    "Page size": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "頁面大小" } },
    theme: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "主題" } },
    "This choice has been overridden in this scenario.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This choice has been overridden in this scenario." } },
    "After login you will be directed to the selected scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "After login you will be directed to the selected scenario" } },
    "default scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "default scenario" } },
    "Give your user name a face": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Give your user name a face" } },
    avatar: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "avatar" } },
    "Change password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "變更密碼" } },
    "Old password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "舊密碼" } },
    "New password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新密碼" } },
    "New password confirmation": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新密碼確認" } },
    "Saving…": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saving…" } },
    "Save password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Save password" } },
    "Successfully updated your password": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Successfully updated your password" } },
    "reset personalizations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset personalizations" } },
    "no change": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no change" } },
    "reset all": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reset all" } },
    "copy from scenario": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from scenario" } },
    "copy from user": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "copy from user" } },
    "This page failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This page failed to load." } },
    Unread: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unread" } },
    inbox: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inbox" } },
    following: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "following" } },
    "Your inbox is empty": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Your inbox is empty" } },
    "Congrats!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Congrats!" } },
    "You read all messages.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You read all messages." } },
    "You are not following any objects yet": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are not following any objects yet" } },
    "Failed to load this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load this page." } },
    messages: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "消息" } },
    "Failed to load the dashboard.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Failed to load the dashboard." } },
    close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "close" } },
    "Customize a dashboard row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "自定義儀表板行" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "名稱" } },
    "Add widget": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "添加小工" } },
    "Add new below": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "添加新在下面" } },
    "Add new above": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "添加新在上面" } },
    Delete: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "刪除" } },
    failed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "不及格" } },
    "New row": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "New row" } },
    "From this screen you can install and uninstall extension apps.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "From this screen you can install and uninstall extension apps." } },
    "installed apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "installed apps" } },
    "optional extra apps": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "optional extra apps" } },
    "This report failed to load.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "This report failed to load." } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存更改" } }
  } }
);
/*!
  * shared v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const ro = typeof window < "u", On = (i, o = !1) => o ? Symbol.for(i) : Symbol(i), tg = (i, o, f) => eg({ l: i, k: o, s: f }), eg = (i) => JSON.stringify(i).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), he = (i) => typeof i == "number" && isFinite(i), Vc = (i) => la(i) === "[object Date]", io = (i) => la(i) === "[object RegExp]", aa = (i) => le(i) && Object.keys(i).length === 0, pe = Object.assign, ng = Object.create, Xt = (i = null) => ng(i);
let Gu;
const uo = () => Gu || (Gu = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : Xt()), rg = Object.prototype.hasOwnProperty;
function Je(i, o) {
  return rg.call(i, o);
}
function de(i, o) {
  const f = i[o];
  return Je(i, o) ? f : void 0;
}
function $c(i) {
  return Je(Object.prototype, i);
}
const ae = Array.isArray, te = (i) => typeof i == "function", _t = (i) => typeof i == "string", se = (i) => typeof i == "boolean", Yt = (i) => i !== null && typeof i == "object", ig = (i) => Yt(i) && te(i.then) && te(i.catch), Bc = Object.prototype.toString, la = (i) => Bc.call(i), le = (i) => la(i) === "[object Object]", Yc = (i) => i == null ? "" : ae(i) || le(i) && i.toString === Bc ? JSON.stringify(i, null, 2) : String(i);
function ua(i, o = "") {
  return i.reduce((f, p, b) => b === 0 ? f + p : f + o + p, "");
}
function og(i, o) {
  typeof console < "u" && (console.warn("[intlify] " + i), o && console.warn(o.stack));
}
function co(i) {
  return i.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function sg(i) {
  return i.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const Gc = /^javascript:/i, ag = /^data:/i, lg = /^(?:href|xlink:href|src|data|action|formaction)$/i, ug = /^use$/i, cg = /^(?:href|xlink:href)$/i, qc = /&#(?:x([0-9a-f]+)|(\d+));?/gi, fg = /&(?:Tab|NewLine);/g, dg = /&colon;?/gi, hg = /[\u0000-\u0020\u007f-\u009f]/g, pg = /^on\w/i, gg = /^srcdoc$/i, mg = /^(?:base|animate|set|script|plaintext)$/i, bg = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, Ms = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, Ts = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, Hi = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function Wc(i, o, f) {
  const p = o || f;
  if (!p)
    return i;
  const b = Number.parseInt(p, o ? 16 : 10);
  return b <= 127 ? String.fromCharCode(b) : i;
}
function Hc(i) {
  return i.replace(qc, Wc).replace(fg, "").replace(dg, ":").replace(hg, "");
}
function vg(i) {
  return Gc.test(Hc(i));
}
function yg(i) {
  const o = /url\s*\(/gi;
  let f = "", p = 0, b;
  for (; (b = o.exec(i)) !== null; ) {
    const y = b.index, C = o.lastIndex - 1;
    let E = C + 1, N = 1, P = null;
    for (; E < i.length; E++) {
      const B = i[E];
      if (P) {
        B === P && (P = null);
        continue;
      }
      if (B === '"' || B === "'")
        P = B;
      else if (B === "(")
        N++;
      else if (B === ")" && (N--, N === 0))
        break;
    }
    if (N !== 0)
      break;
    const U = i.slice(C + 1, E).trim(), z = U.startsWith('"') && U.endsWith('"') || U.startsWith("'") && U.endsWith("'") ? U.slice(1, -1).trim() : U;
    f += i.slice(p, y), f += vg(z) ? "url(about:blank)" : i.slice(y, E + 1), p = E + 1;
  }
  return f + i.slice(p);
}
function Xc(i, o, f = "") {
  if (lg.test(i)) {
    const b = Hc(o);
    if (Gc.test(b) || ag.test(b) && cg.test(i) && ug.test(f))
      return "about:blank";
  }
  const p = i.toLowerCase() === "style" ? yg(o) : o;
  return sg(p);
}
function Zn(i) {
  return i.replace(/</g, "&lt;");
}
function _g(i, o, f, p, b) {
  let y = o;
  if (pg.test(o) ? (b.eventHandler = !0, y = `&#111;n${o.slice(2)}`) : gg.test(o) && (b.srcdoc = !0, y = `&#115;${o.slice(1)}`), f === void 0)
    return y;
  const C = p || "";
  return `${y}=${C}${Xc(o, f, i)}${C}`;
}
const cn = 0, qu = 1, Wu = 2, wg = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, Sg = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, xg = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, Cg = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, Eg = /^(?:foreignobject|desc|title)$/, kg = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, Kc = /^(?:mi|mo|mn|ms|mtext)$/, Mg = /^(?:text\/html|application\/xhtml\+xml)$/i;
function Us(i) {
  return i.replace(/[A-Z]+/g, (o) => o.toLowerCase());
}
function Tg(i, o) {
  return !!i && i.namespace !== cn && (!i.integration || Kc.test(i.name) && (o === "mglyph" || o === "malignmark")) && !(i.name === "annotation-xml" && o === "svg");
}
function Ng(i, o) {
  return Sg.test(i) || i === "font" && (o.has("color") || o.has("face") || o.has("size"));
}
function ca(i, o, f) {
  let p = "";
  for (let b = i.length - 1; b >= o; b--) {
    const y = i[b];
    y.namespace === cn && y.name === "form" ? f[y.part] = Zn(f[y.part]) : p += `</${y.name}>`;
  }
  return i.length = o, p;
}
function Qc(i, o) {
  let f = i.length;
  for (; f > 0 && i[f - 1].namespace !== cn && !i[f - 1].integration; )
    f--;
  return ca(i, f, o);
}
function Ag(i, o, f, p, b, y) {
  const C = o.length + 1;
  let E = "";
  const N = i[i.length - 1];
  if (Tg(N, f)) {
    if (!Ng(f, p)) {
      const P = N.namespace === Wu && f === "annotation-xml" ? Xc("encoding", p.get("encoding") || "").replace(qc, Wc) : "";
      if (P.includes("&")) {
        y.encoding = !0;
        return;
      }
      return b || i.push({
        name: f,
        namespace: N.namespace,
        integration: N.namespace === qu ? Eg.test(f) : Kc.test(f) || Mg.test(P),
        part: C
      }), E;
    }
    E = Qc(i, o);
  }
  if (xg.test(f))
    for (let P = i.length - 1; P >= 0; P--) {
      const U = i[P];
      if (U.namespace === cn ? Cg.test(U.name) : U.integration)
        break;
      if (U.namespace === cn && U.name === "p") {
        E += ca(i, P, o);
        break;
      }
    }
  if (!kg.test(f))
    return f === "svg" || f === "math" ? b || i.push({
      name: f,
      namespace: f === "svg" ? qu : Wu,
      integration: !1,
      part: C
    }) : wg.test(f) || i.push({ name: f, namespace: cn, integration: !1, part: C }), E;
}
function Pg(i, o, f) {
  let p = "";
  (f === "p" || f === "br") && (p = Qc(i, o));
  let b = i.length - 1;
  for (; b >= 0 && i[b].namespace !== cn && i[b].name !== f; )
    b--;
  if (!(b >= 0 && i[b].namespace !== cn)) for (; b >= 0 && !(i[b].namespace === cn && i[b].name === f); )
    b--;
  return b < 0 ? f === "br" || f === "p" ? p : void 0 : (p += ca(i, b + 1, o), i.length = b, p);
}
function Zc(i, o, f) {
  Ms.lastIndex = o;
  const p = Ms.exec(i);
  if (!p)
    return;
  const [, b, y] = p;
  let C = p[0];
  const E = /* @__PURE__ */ new Map();
  let N;
  for (Ts.lastIndex = Ms.lastIndex; N = Ts.exec(i); ) {
    const [P, U, z, B, q, K, nt, tt] = N;
    if (z) {
      const j = Ts.lastIndex;
      return [
        b ? i.slice(o, j) : C + P,
        y,
        j,
        !b && U.endsWith("/"),
        E
      ];
    }
    if (q && !nt)
      break;
    if (!b) {
      const j = q ? K : tt, D = Us(B);
      E.has(D) || E.set(D, j || ""), C += U + _g(y, B, j, q, f);
    }
  }
  return [C, y, -1, !1, E];
}
function Lg(i, o, f) {
  for (let p = i.indexOf("</", o); p !== -1; p = i.indexOf("</", p + 2)) {
    const b = Zc(i, p, {});
    if (b && b[1].toLowerCase() === f.toLowerCase())
      return b[2] === -1 ? -1 : p;
  }
  return -1;
}
function Fg(i) {
  const o = {}, f = [], p = [];
  let b = 0, y;
  for (; (y = i.indexOf("<", b)) !== -1; ) {
    f.push(i.slice(b, y)), b = y + 1;
    const C = Zc(i, y, o);
    if (C) {
      const [E, N, P, U, z] = C;
      if (P === -1) {
        o.unclosed = !0, f.push(Zn(i.slice(y))), b = i.length;
        break;
      }
      if (b = P, E[1] === "/") {
        const B = Pg(p, f, Us(N));
        B === void 0 ? o.closed = !0 : (B && (o.closed = !0), f.push(B + E));
      } else if (mg.test(N))
        o.element = !0, f.push(Zn(E));
      else {
        let B = "", q = E, K = U;
        if (bg.test(N)) {
          const tt = Lg(i, P, N);
          if (tt === -1) {
            o.unclosed = !0, f.push(Zn(E));
            continue;
          }
          B = Zn(i.slice(P, tt)), b = tt, U && (o.selfClosing = !0, q = E.replace(/\/+>$/, ">"), K = !1);
        }
        const nt = Ag(p, f, Us(N), z, K, o);
        nt === void 0 ? (o.closed = !0, f.push(Zn(E) + B)) : f.push(nt, q + B);
      }
      continue;
    }
    if (Hi.lastIndex = y, Hi.test(i)) {
      f.push(i.slice(y, Hi.lastIndex)), b = Hi.lastIndex;
      continue;
    }
    i.startsWith("<!--", y) && (o.unclosed = !0), f.push("&lt;");
  }
  f.push(i.slice(b));
  for (let C = p.length - 1; C >= 0; C--) {
    const E = p[C];
    o.closed = !0, E.namespace === cn && E.name === "form" ? f[E.part] = Zn(f[E.part]) : f.push(`</${E.name}>`);
  }
  return f.join("");
}
const Hu = (i) => !Yt(i) || ae(i);
function to(i, o) {
  if (Hu(i) || Hu(o) || o === Object.prototype)
    throw new Error("Invalid value");
  const f = [{ src: i, des: o }];
  for (; f.length; ) {
    const { src: p, des: b } = f.pop();
    Object.keys(p).forEach((y) => {
      if (y === "__proto__")
        return;
      const C = p[y];
      if (ae(C)) {
        const E = [];
        E.length = C.length, b[y] = E, f.push({ src: C, des: E });
      } else Yt(C) ? ((!Yt(b[y]) || ae(b[y])) && (b[y] = Xt()), f.push({ src: C, des: b[y] })) : b[y] = C;
    });
  }
}
/*!
  * message-compiler v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function Og(i, o, f) {
  return { line: i, column: o, offset: f };
}
function Vs(i, o, f) {
  return { start: i, end: o };
}
const Ht = {
  // tokenizer error codes
  EXPECTED_TOKEN: 1,
  INVALID_TOKEN_IN_PLACEHOLDER: 2,
  UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER: 3,
  UNKNOWN_ESCAPE_SEQUENCE: 4,
  INVALID_UNICODE_ESCAPE_SEQUENCE: 5,
  UNBALANCED_CLOSING_BRACE: 6,
  UNTERMINATED_CLOSING_BRACE: 7,
  EMPTY_PLACEHOLDER: 8,
  NOT_ALLOW_NEST_PLACEHOLDER: 9,
  INVALID_LINKED_FORMAT: 10,
  // parser error codes
  MUST_HAVE_MESSAGES_IN_PLURAL: 11,
  UNEXPECTED_EMPTY_LINKED_MODIFIER: 12,
  UNEXPECTED_EMPTY_LINKED_KEY: 13,
  UNEXPECTED_LEXICAL_ANALYSIS: 14
}, Rg = 17;
function fo(i, o, f = {}) {
  const { domain: p, messages: b, args: y } = f, C = i, E = new SyntaxError(String(C));
  return E.code = i, o && (E.location = o), E.domain = p, E;
}
function Ig(i) {
  throw i;
}
const bn = " ", zg = "\r", Me = `
`, Dg = "\u2028", jg = "\u2029";
function Ug(i) {
  const o = i;
  let f = 0, p = 1, b = 1, y = 0;
  const C = (it) => o[it] === zg && o[it + 1] === Me, E = (it) => o[it] === Me, N = (it) => o[it] === jg, P = (it) => o[it] === Dg, U = (it) => C(it) || E(it) || N(it) || P(it), z = () => f, B = () => p, q = () => b, K = () => y, nt = (it) => C(it) || N(it) || P(it) ? Me : o[it], tt = () => nt(f), j = () => nt(f + y);
  function D() {
    return y = 0, U(f) && (p++, b = 0), C(f) && f++, f++, b++, o[f];
  }
  function ft() {
    return C(f + y) && y++, y++, o[f + y];
  }
  function J() {
    f = 0, p = 1, b = 1, y = 0;
  }
  function dt(it = 0) {
    y = it;
  }
  function ht() {
    const it = f + y;
    for (; it !== f; )
      D();
    y = 0;
  }
  return {
    index: z,
    line: B,
    column: q,
    peekOffset: K,
    charAt: nt,
    currentChar: tt,
    currentPeek: j,
    next: D,
    peek: ft,
    reset: J,
    resetPeek: dt,
    skipToPeek: ht
  };
}
const vn = void 0, Xu = "	", Ku = "'", Vg = "tokenizer";
function $g(i, o = {}) {
  const f = o.location !== !1, p = Ug(i), b = () => p.index(), y = () => Og(p.line(), p.column(), p.index()), C = y(), E = b(), N = {
    currentType: 13,
    offset: E,
    startLoc: C,
    endLoc: C,
    lastType: 13,
    lastOffset: E,
    lastStartLoc: C,
    lastEndLoc: C,
    braceNest: 0,
    inLinked: !1,
    text: ""
  }, P = () => N, { onError: U } = o;
  function z(L, A, Y, ...vt) {
    const Ot = P();
    if (A.column += Y, A.offset += Y, U) {
      const Zt = f ? Vs(Ot.startLoc, A) : null, ce = fo(L, Zt, {
        domain: Vg,
        args: vt
      });
      U(ce);
    }
  }
  function B(L, A, Y) {
    L.endLoc = y(), L.currentType = A;
    const vt = { type: A };
    return f && (vt.loc = Vs(L.startLoc, L.endLoc)), Y != null && (vt.value = Y), vt;
  }
  const q = (L) => B(
    L,
    13
    /* TokenTypes.EOF */
  );
  function K(L, A) {
    return L.currentChar() === A ? (L.next(), A) : (z(Ht.EXPECTED_TOKEN, y(), 0, A), "");
  }
  function nt(L) {
    let A = "";
    for (; L.currentPeek() === bn || L.currentPeek() === Me; )
      A += L.currentPeek(), L.peek();
    return A;
  }
  function tt(L) {
    const A = nt(L);
    return L.skipToPeek(), A;
  }
  function j(L) {
    if (L === vn)
      return !1;
    const A = L.charCodeAt(0);
    return A >= 97 && A <= 122 || // a-z
    A >= 65 && A <= 90 || // A-Z
    A === 95;
  }
  function D(L) {
    if (L === vn)
      return !1;
    const A = L.charCodeAt(0);
    return A >= 48 && A <= 57;
  }
  function ft(L, A) {
    const { currentType: Y } = A;
    if (Y !== 2)
      return !1;
    nt(L);
    const vt = j(L.currentPeek());
    return L.resetPeek(), vt;
  }
  function J(L, A) {
    const { currentType: Y } = A;
    if (Y !== 2)
      return !1;
    nt(L);
    const vt = L.currentPeek() === "-" ? L.peek() : L.currentPeek(), Ot = D(vt);
    return L.resetPeek(), Ot;
  }
  function dt(L, A) {
    const { currentType: Y } = A;
    if (Y !== 2)
      return !1;
    nt(L);
    const vt = L.currentPeek() === Ku;
    return L.resetPeek(), vt;
  }
  function ht(L, A) {
    const { currentType: Y } = A;
    if (Y !== 7)
      return !1;
    nt(L);
    const vt = L.currentPeek() === ".";
    return L.resetPeek(), vt;
  }
  function it(L, A) {
    const { currentType: Y } = A;
    if (Y !== 8)
      return !1;
    nt(L);
    const vt = j(L.currentPeek());
    return L.resetPeek(), vt;
  }
  function Pt(L, A) {
    const { currentType: Y } = A;
    if (!(Y === 7 || Y === 11))
      return !1;
    nt(L);
    const vt = L.currentPeek() === ":";
    return L.resetPeek(), vt;
  }
  function Vt(L, A) {
    const { currentType: Y } = A;
    if (Y !== 9)
      return !1;
    const Ot = (() => {
      for (; L.currentPeek() === Me; )
        L.peek();
      const Zt = L.currentPeek();
      return Zt === "{" ? j(L.peek()) : Zt === "@" || Zt === "|" || Zt === ":" || Zt === "." || Zt === bn || !Zt ? !1 : Dt(L, !1);
    })();
    return L.resetPeek(), Ot;
  }
  function zt(L) {
    nt(L);
    const A = L.currentPeek() === "|";
    return L.resetPeek(), A;
  }
  function Dt(L, A = !0) {
    let Y = !1, vt = L.currentPeek();
    for (; vt === bn || vt === Me; )
      Y = !0, L.peek(), vt = L.currentPeek();
    let Ot = !0;
    return vt === "{" || vt === "@" || !vt ? Ot = Y : vt === "|" && (Ot = !Y), A && L.resetPeek(), Ot;
  }
  function Bt(L, A) {
    const Y = L.currentChar();
    return Y === vn ? vn : A(Y) ? (L.next(), Y) : null;
  }
  function ge(L) {
    const A = L.charCodeAt(0);
    return A >= 97 && A <= 122 || // a-z
    A >= 65 && A <= 90 || // A-Z
    A >= 48 && A <= 57 || // 0-9
    A === 95 || // _
    A === 36;
  }
  function Ne(L) {
    return Bt(L, ge);
  }
  function xe(L) {
    const A = L.charCodeAt(0);
    return A >= 97 && A <= 122 || // a-z
    A >= 65 && A <= 90 || // A-Z
    A >= 48 && A <= 57 || // 0-9
    A === 95 || // _
    A === 36 || // $
    A === 45;
  }
  function Kt(L) {
    return Bt(L, xe);
  }
  function wt(L) {
    const A = L.charCodeAt(0);
    return A >= 48 && A <= 57;
  }
  function xt(L) {
    return Bt(L, wt);
  }
  function Ut(L) {
    const A = L.charCodeAt(0);
    return A >= 48 && A <= 57 || // 0-9
    A >= 65 && A <= 70 || // A-F
    A >= 97 && A <= 102;
  }
  function Et(L) {
    return Bt(L, Ut);
  }
  function pt(L) {
    let A = "", Y = "";
    for (; A = xt(L); )
      Y += A;
    return Y;
  }
  function jt(L) {
    let A = "";
    for (; ; ) {
      const Y = L.currentChar();
      if (Y === "\\") {
        const vt = L.peek();
        vt === "{" || vt === "}" || vt === "@" || vt === "|" || vt === "\\" ? (A += Y + vt, L.next(), L.next()) : (L.resetPeek(), A += Y, L.next());
      } else {
        if (Y === "{" || Y === "}" || Y === "@" || Y === "|" || !Y)
          break;
        if (Y === bn || Y === Me)
          if (Dt(L)) {
            let vt = Y;
            do
              A += vt, L.next(), vt = L.currentChar();
            while (vt === bn || vt === Me);
          } else {
            if (zt(L))
              break;
            A += Y, L.next();
          }
        else
          A += Y, L.next();
      }
    }
    return A;
  }
  function ne(L) {
    tt(L);
    let A = "", Y = "";
    for (; A = Kt(L); )
      Y += A;
    const vt = L.currentChar();
    if (vt && vt !== "}" && vt !== vn && vt !== bn && vt !== Me && vt !== "　") {
      const Ot = en(L);
      return z(Ht.INVALID_TOKEN_IN_PLACEHOLDER, y(), 0, Y + Ot), Y + Ot;
    }
    return L.currentChar() === vn && z(Ht.UNTERMINATED_CLOSING_BRACE, y(), 0), Y;
  }
  function ve(L) {
    tt(L);
    let A = "";
    return L.currentChar() === "-" ? (L.next(), A += `-${pt(L)}`) : A += pt(L), L.currentChar() === vn && z(Ht.UNTERMINATED_CLOSING_BRACE, y(), 0), A;
  }
  function Fe(L) {
    return L !== Ku && L !== Me;
  }
  function zn(L) {
    tt(L), K(L, "'");
    let A = "", Y = "";
    for (; A = Bt(L, Fe); )
      A === "\\" ? Y += fn(L) : Y += A;
    const vt = L.currentChar();
    return vt === Me || vt === vn ? (z(Ht.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, y(), 0), vt === Me && (L.next(), K(L, "'")), Y) : (K(L, "'"), Y);
  }
  function fn(L) {
    const A = L.currentChar();
    switch (A) {
      case "\\":
      case "'":
        return L.next(), `\\${A}`;
      case "u":
        return Ce(L, A, 4);
      case "U":
        return Ce(L, A, 6);
      default:
        return z(Ht.UNKNOWN_ESCAPE_SEQUENCE, y(), 0, A), "";
    }
  }
  function Ce(L, A, Y) {
    K(L, A);
    let vt = "";
    for (let Ot = 0; Ot < Y; Ot++) {
      const Zt = Et(L);
      if (!Zt) {
        z(Ht.INVALID_UNICODE_ESCAPE_SEQUENCE, y(), 0, `\\${A}${vt}${L.currentChar()}`);
        break;
      }
      vt += Zt;
    }
    return `\\${A}${vt}`;
  }
  function dn(L) {
    return L !== "{" && L !== "}" && L !== bn && L !== Me;
  }
  function en(L) {
    tt(L);
    let A = "", Y = "";
    for (; A = Bt(L, dn); )
      Y += A;
    return Y;
  }
  function nn(L) {
    let A = "", Y = "";
    for (; A = Ne(L); )
      Y += A;
    return Y;
  }
  function Lt(L) {
    return !(L === "{" || L === "@" || L === "|" || L === "(" || L === ")" || L === bn || L === Xu || L === Me);
  }
  function Be(L) {
    for (; L.currentChar() === Xu; )
      L.next();
    let A = "", Y;
    for (; (Y = L.currentChar()) && Lt(Y); )
      A += Y, L.next();
    return A;
  }
  function rn(L) {
    tt(L);
    const A = K(
      L,
      "|"
      /* TokenChars.Pipe */
    );
    return tt(L), A;
  }
  function ut(L, A) {
    let Y = null;
    switch (L.currentChar()) {
      case "{":
        return A.braceNest >= 1 && z(Ht.NOT_ALLOW_NEST_PLACEHOLDER, y(), 0), L.next(), Y = B(
          A,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), tt(L), A.braceNest++, Y;
      case "}":
        return A.braceNest > 0 && A.currentType === 2 && z(Ht.EMPTY_PLACEHOLDER, y(), 0), L.next(), Y = B(
          A,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), A.braceNest--, A.braceNest > 0 && tt(L), A.inLinked && A.braceNest === 0 && (A.inLinked = !1), Y;
      case "@":
        return A.braceNest > 0 && z(Ht.UNTERMINATED_CLOSING_BRACE, y(), 0), Y = at(L, A) || q(A), A.braceNest = 0, Y;
      default: {
        let Ot = !0, Zt = !0, ce = !0;
        if (zt(L))
          return A.braceNest > 0 && z(Ht.UNTERMINATED_CLOSING_BRACE, y(), 0), Y = B(A, 1, rn(L)), A.braceNest = 0, A.inLinked = !1, Y;
        if (A.braceNest > 0 && (A.currentType === 4 || A.currentType === 5 || A.currentType === 6))
          return z(Ht.UNTERMINATED_CLOSING_BRACE, y(), 0), A.braceNest = 0, Tt(L, A);
        if (Ot = ft(L, A))
          return Y = B(A, 4, ne(L)), tt(L), Y;
        if (Zt = J(L, A))
          return Y = B(A, 5, ve(L)), tt(L), Y;
        if (ce = dt(L, A))
          return Y = B(A, 6, zn(L)), tt(L), Y;
        if (!Ot && !Zt && !ce)
          return Y = B(A, 12, en(L)), z(Ht.INVALID_TOKEN_IN_PLACEHOLDER, y(), 0, Y.value), tt(L), Y;
        break;
      }
    }
    return Y;
  }
  function at(L, A) {
    const { currentType: Y } = A;
    let vt = null;
    const Ot = L.currentChar();
    switch ((Y === 7 || Y === 8 || Y === 11 || Y === 9) && (Ot === Me || Ot === bn) && z(Ht.INVALID_LINKED_FORMAT, y(), 0), Ot) {
      case "@":
        return L.next(), vt = B(
          A,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), A.inLinked = !0, vt;
      case ".":
        return tt(L), L.next(), B(
          A,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return tt(L), L.next(), B(
          A,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return zt(L) ? (vt = B(A, 1, rn(L)), A.braceNest = 0, A.inLinked = !1, vt) : ht(L, A) || Pt(L, A) ? (tt(L), at(L, A)) : it(L, A) ? (tt(L), B(A, 11, nn(L))) : Vt(L, A) ? (tt(L), Ot === "{" ? ut(L, A) || vt : B(A, 10, Be(L))) : (Y === 7 && z(Ht.INVALID_LINKED_FORMAT, y(), 0), A.braceNest = 0, A.inLinked = !1, Tt(L, A));
    }
  }
  function Tt(L, A) {
    let Y = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (A.braceNest > 0)
      return ut(L, A) || q(A);
    if (A.inLinked)
      return at(L, A) || q(A);
    switch (L.currentChar()) {
      case "{":
        return ut(L, A) || q(A);
      case "}":
        return z(Ht.UNBALANCED_CLOSING_BRACE, y(), 0), L.next(), B(
          A,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return at(L, A) || q(A);
      default: {
        if (zt(L))
          return Y = B(A, 1, rn(L)), A.braceNest = 0, A.inLinked = !1, Y;
        if (Dt(L))
          return B(A, 0, jt(L));
        break;
      }
    }
    return Y;
  }
  function Ft() {
    const { currentType: L, offset: A, startLoc: Y, endLoc: vt } = N;
    return N.lastType = L, N.lastOffset = A, N.lastStartLoc = Y, N.lastEndLoc = vt, N.offset = b(), N.startLoc = y(), p.currentChar() === vn ? B(
      N,
      13
      /* TokenTypes.EOF */
    ) : Tt(p, N);
  }
  return {
    nextToken: Ft,
    currentOffset: b,
    currentPosition: y,
    context: P
  };
}
const Bg = "parser", Yg = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, Gg = /\\([\\@{}|])/g;
function qg(i, o) {
  return o;
}
function Wg(i, o, f) {
  switch (i) {
    case "\\\\":
      return "\\";
    // eslint-disable-next-line no-useless-escape
    case "\\'":
      return "'";
    default: {
      const p = parseInt(o || f, 16);
      return p <= 55295 || p >= 57344 ? String.fromCodePoint(p) : "�";
    }
  }
}
function Hg(i = {}) {
  const o = i.location !== !1, { onError: f } = i;
  function p(j, D, ft, J, ...dt) {
    const ht = j.currentPosition();
    if (ht.offset += J, ht.column += J, f) {
      const it = o ? Vs(ft, ht) : null, Pt = fo(D, it, {
        domain: Bg,
        args: dt
      });
      f(Pt);
    }
  }
  function b(j, D, ft) {
    const J = { type: j };
    return o && (J.start = D, J.end = D, J.loc = { start: ft, end: ft }), J;
  }
  function y(j, D, ft, J) {
    o && (j.end = D, j.loc && (j.loc.end = ft));
  }
  function C(j, D) {
    const ft = j.context(), J = b(3, ft.offset, ft.startLoc);
    return J.value = D.replace(Gg, qg), y(J, j.currentOffset(), j.currentPosition()), J;
  }
  function E(j, D) {
    const ft = j.context(), { lastOffset: J, lastStartLoc: dt } = ft, ht = b(5, J, dt);
    return ht.index = parseInt(D, 10), j.nextToken(), y(ht, j.currentOffset(), j.currentPosition()), ht;
  }
  function N(j, D) {
    const ft = j.context(), { lastOffset: J, lastStartLoc: dt } = ft, ht = b(4, J, dt);
    return ht.key = D, j.nextToken(), y(ht, j.currentOffset(), j.currentPosition()), ht;
  }
  function P(j, D) {
    const ft = j.context(), { lastOffset: J, lastStartLoc: dt } = ft, ht = b(9, J, dt);
    return ht.value = D.replace(Yg, Wg), j.nextToken(), y(ht, j.currentOffset(), j.currentPosition()), ht;
  }
  function U(j) {
    const D = j.nextToken(), ft = j.context(), { lastOffset: J, lastStartLoc: dt } = ft, ht = b(8, J, dt);
    return D.type !== 11 ? (p(j, Ht.UNEXPECTED_EMPTY_LINKED_MODIFIER, ft.lastStartLoc, 0), ht.value = "", y(ht, J, dt), {
      nextConsumeToken: D,
      node: ht
    }) : (D.value == null && p(j, Ht.UNEXPECTED_LEXICAL_ANALYSIS, ft.lastStartLoc, 0, un(D)), ht.value = D.value || "", y(ht, j.currentOffset(), j.currentPosition()), {
      node: ht
    });
  }
  function z(j, D) {
    const ft = j.context(), J = b(7, ft.offset, ft.startLoc);
    return J.value = D, y(J, j.currentOffset(), j.currentPosition()), J;
  }
  function B(j) {
    const D = j.context(), ft = b(6, D.offset, D.startLoc);
    let J = j.nextToken();
    if (J.type === 8) {
      const dt = U(j);
      ft.modifier = dt.node, J = dt.nextConsumeToken || j.nextToken();
    }
    switch (J.type !== 9 && p(j, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(J)), J = j.nextToken(), J.type === 2 && (J = j.nextToken()), J.type) {
      case 10:
        J.value == null && p(j, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(J)), ft.key = z(j, J.value || "");
        break;
      case 4:
        J.value == null && p(j, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(J)), ft.key = N(j, J.value || "");
        break;
      case 5:
        J.value == null && p(j, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(J)), ft.key = E(j, J.value || "");
        break;
      case 6:
        J.value == null && p(j, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(J)), ft.key = P(j, J.value || "");
        break;
      default: {
        p(j, Ht.UNEXPECTED_EMPTY_LINKED_KEY, D.lastStartLoc, 0);
        const dt = j.context(), ht = b(7, dt.offset, dt.startLoc);
        return ht.value = "", y(ht, dt.offset, dt.startLoc), ft.key = ht, y(ft, dt.offset, dt.startLoc), {
          nextConsumeToken: J,
          node: ft
        };
      }
    }
    return y(ft, j.currentOffset(), j.currentPosition()), {
      node: ft
    };
  }
  function q(j) {
    const D = j.context(), ft = D.currentType === 1 ? j.currentOffset() : D.offset, J = D.currentType === 1 ? D.endLoc : D.startLoc, dt = b(2, ft, J);
    dt.items = [];
    let ht = null;
    do {
      const Vt = ht || j.nextToken();
      switch (ht = null, Vt.type) {
        case 0:
          Vt.value == null && p(j, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(Vt)), dt.items.push(C(j, Vt.value || ""));
          break;
        case 5:
          Vt.value == null && p(j, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(Vt)), dt.items.push(E(j, Vt.value || ""));
          break;
        case 4:
          Vt.value == null && p(j, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(Vt)), dt.items.push(N(j, Vt.value || ""));
          break;
        case 6:
          Vt.value == null && p(j, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(Vt)), dt.items.push(P(j, Vt.value || ""));
          break;
        case 7: {
          const zt = B(j);
          dt.items.push(zt.node), ht = zt.nextConsumeToken || null;
          break;
        }
      }
    } while (D.currentType !== 13 && D.currentType !== 1);
    const it = D.currentType === 1 ? D.lastOffset : j.currentOffset(), Pt = D.currentType === 1 ? D.lastEndLoc : j.currentPosition();
    return y(dt, it, Pt), dt;
  }
  function K(j, D, ft, J) {
    const dt = j.context();
    let ht = J.items.length === 0;
    const it = b(1, D, ft);
    it.cases = [], it.cases.push(J);
    do {
      const Pt = q(j);
      ht || (ht = Pt.items.length === 0), it.cases.push(Pt);
    } while (dt.currentType !== 13);
    return ht && p(j, Ht.MUST_HAVE_MESSAGES_IN_PLURAL, ft, 0), y(it, j.currentOffset(), j.currentPosition()), it;
  }
  function nt(j) {
    const D = j.context(), { offset: ft, startLoc: J } = D, dt = q(j);
    return D.currentType === 13 ? dt : K(j, ft, J, dt);
  }
  function tt(j) {
    const D = $g(j, pe({}, i)), ft = D.context(), J = b(0, ft.offset, ft.startLoc);
    return o && J.loc && (J.loc.source = j), J.body = nt(D), i.onCacheKey && (J.cacheKey = i.onCacheKey(j)), ft.currentType !== 13 && p(D, Ht.UNEXPECTED_LEXICAL_ANALYSIS, ft.lastStartLoc, 0, j[ft.offset] || ""), y(J, D.currentOffset(), D.currentPosition()), J;
  }
  return { parse: tt };
}
function un(i) {
  if (i.type === 13)
    return "EOF";
  const o = (i.value || "").replace(/\r?\n/gu, "\\n");
  return o.length > 10 ? o.slice(0, 9) + "…" : o;
}
function Xg(i, o = {}) {
  const f = {
    ast: i,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => f, helper: (y) => (f.helpers.add(y), y) };
}
function Qu(i, o) {
  for (let f = 0; f < i.length; f++)
    fa(i[f], o);
}
function fa(i, o) {
  switch (i.type) {
    case 1:
      Qu(i.cases, o), o.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      Qu(i.items, o);
      break;
    case 6: {
      fa(i.key, o), o.helper(
        "linked"
        /* HelperNameMap.LINKED */
      ), o.helper(
        "type"
        /* HelperNameMap.TYPE */
      );
      break;
    }
    case 5:
      o.helper(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      ), o.helper(
        "list"
        /* HelperNameMap.LIST */
      );
      break;
    case 4:
      o.helper(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      ), o.helper(
        "named"
        /* HelperNameMap.NAMED */
      );
      break;
  }
}
function Kg(i, o = {}) {
  const f = Xg(i);
  f.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), i.body && fa(i.body, f);
  const p = f.context();
  i.helpers = Array.from(p.helpers);
}
function Qg(i) {
  const o = i.body;
  return o.type === 2 ? Zu(o) : o.cases.forEach((f) => Zu(f)), i;
}
function Zu(i) {
  if (i.items.length === 1) {
    const o = i.items[0];
    (o.type === 3 || o.type === 9) && (i.static = o.value, delete o.value);
  } else {
    const o = [];
    for (let f = 0; f < i.items.length; f++) {
      const p = i.items[f];
      if (!(p.type === 3 || p.type === 9) || p.value == null)
        break;
      o.push(p.value);
    }
    if (o.length === i.items.length) {
      i.static = ua(o);
      for (let f = 0; f < i.items.length; f++) {
        const p = i.items[f];
        (p.type === 3 || p.type === 9) && delete p.value;
      }
    }
  }
}
function vr(i) {
  switch (i.t = i.type, i.type) {
    case 0: {
      const o = i;
      vr(o.body), o.b = o.body, delete o.body;
      break;
    }
    case 1: {
      const o = i, f = o.cases;
      for (let p = 0; p < f.length; p++)
        vr(f[p]);
      o.c = f, delete o.cases;
      break;
    }
    case 2: {
      const o = i, f = o.items;
      for (let p = 0; p < f.length; p++)
        vr(f[p]);
      o.i = f, delete o.items, o.static && (o.s = o.static, delete o.static);
      break;
    }
    case 3:
    case 9:
    case 8:
    case 7: {
      const o = i;
      o.value && (o.v = o.value, delete o.value);
      break;
    }
    case 6: {
      const o = i;
      vr(o.key), o.k = o.key, delete o.key, o.modifier && (vr(o.modifier), o.m = o.modifier, delete o.modifier);
      break;
    }
    case 5: {
      const o = i;
      o.i = o.index, delete o.index;
      break;
    }
    case 4: {
      const o = i;
      o.k = o.key, delete o.key;
      break;
    }
  }
  delete i.type;
}
function Zg(i, o) {
  const { filename: f, breakLineCode: p, needIndent: b } = o, y = o.location !== !1, C = {
    filename: f,
    code: "",
    column: 1,
    line: 1,
    offset: 0,
    map: void 0,
    breakLineCode: p,
    needIndent: b,
    indentLevel: 0
  };
  y && i.loc && (C.source = i.loc.source);
  const E = () => C;
  function N(nt, tt) {
    C.code += nt;
  }
  function P(nt, tt = !0) {
    const j = tt ? p : "";
    N(b ? j + "  ".repeat(nt) : j);
  }
  function U(nt = !0) {
    const tt = ++C.indentLevel;
    nt && P(tt);
  }
  function z(nt = !0) {
    const tt = --C.indentLevel;
    nt && P(tt);
  }
  function B() {
    P(C.indentLevel);
  }
  return {
    context: E,
    push: N,
    indent: U,
    deindent: z,
    newline: B,
    helper: (nt) => `_${nt}`,
    needIndent: () => C.needIndent
  };
}
function Jg(i, o) {
  const { helper: f } = i;
  i.push(`${f(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), _r(i, o.key), o.modifier ? (i.push(", "), _r(i, o.modifier), i.push(", _type")) : i.push(", undefined, _type"), i.push(")");
}
function t0(i, o) {
  const { helper: f, needIndent: p } = i;
  i.push(`${f(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), i.indent(p());
  const b = o.items.length;
  for (let y = 0; y < b && (_r(i, o.items[y]), y !== b - 1); y++)
    i.push(", ");
  i.deindent(p()), i.push("])");
}
function e0(i, o) {
  const { helper: f, needIndent: p } = i;
  if (o.cases.length > 1) {
    i.push(`${f(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), i.indent(p());
    const b = o.cases.length;
    for (let y = 0; y < b && (_r(i, o.cases[y]), y !== b - 1); y++)
      i.push(", ");
    i.deindent(p()), i.push("])");
  }
}
function n0(i, o) {
  o.body ? _r(i, o.body) : i.push("null");
}
function _r(i, o) {
  const { helper: f } = i;
  switch (o.type) {
    case 0:
      n0(i, o);
      break;
    case 1:
      e0(i, o);
      break;
    case 2:
      t0(i, o);
      break;
    case 6:
      Jg(i, o);
      break;
    case 8:
      i.push(JSON.stringify(o.value), o);
      break;
    case 7:
      i.push(JSON.stringify(o.value), o);
      break;
    case 5:
      i.push(`${f(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${f(
        "list"
        /* HelperNameMap.LIST */
      )}(${o.index}))`, o);
      break;
    case 4:
      i.push(`${f(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${f(
        "named"
        /* HelperNameMap.NAMED */
      )}(${JSON.stringify(o.key)}))`, o);
      break;
    case 9:
      i.push(JSON.stringify(o.value), o);
      break;
    case 3:
      i.push(JSON.stringify(o.value), o);
      break;
  }
}
const r0 = (i, o = {}) => {
  const f = _t(o.mode) ? o.mode : "normal", p = _t(o.filename) ? o.filename : "message.intl";
  o.sourceMap;
  const b = o.breakLineCode != null ? o.breakLineCode : f === "arrow" ? ";" : `
`, y = o.needIndent ? o.needIndent : f !== "arrow", C = i.helpers || [], E = Zg(i, {
    filename: p,
    breakLineCode: b,
    needIndent: y
  });
  E.push(f === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), E.indent(y), C.length > 0 && (E.push(`const { ${ua(C.map((U) => `${U}: _${U}`), ", ")} } = ctx`), E.newline()), E.push("return "), _r(E, i), E.deindent(y), E.push("}"), delete i.helpers;
  const { code: N, map: P } = E.context();
  return {
    ast: i,
    code: N,
    map: P ? P.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function i0(i, o = {}) {
  const f = pe({}, o), p = !!f.jit, b = !!f.minify, y = f.optimize == null ? !0 : f.optimize, E = Hg(f).parse(i);
  return p ? (y && Qg(E), b && vr(E), { ast: E, code: "" }) : (Kg(E, f), r0(E, f));
}
/*!
  * core-base v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function o0() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (uo().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function rr(i) {
  return Yt(i) && ho(i) === 0 && (Je(i, "b") || Je(i, "body"));
}
const Jc = ["b", "body"];
function tf(i) {
  return Rn(i, Jc);
}
const ef = ["c", "cases"];
function s0(i) {
  return Rn(i, ef, []);
}
const nf = ["s", "static"];
function rf(i) {
  return Rn(i, nf);
}
const of = ["i", "items"];
function a0(i) {
  return Rn(i, of, []);
}
const sf = ["t", "type"];
function ho(i) {
  return Rn(i, sf);
}
const af = ["v", "value"];
function Xi(i, o) {
  const f = Rn(i, af);
  if (f != null)
    return f;
  throw $r(o);
}
const lf = ["m", "modifier"];
function l0(i) {
  return Rn(i, lf);
}
const uf = ["k", "key"];
function u0(i) {
  const o = Rn(i, uf);
  if (o)
    return o;
  throw $r(
    6
    /* NodeTypes.Linked */
  );
}
function Rn(i, o, f) {
  for (let p = 0; p < o.length; p++) {
    const b = o[p];
    if (Je(i, b) && i[b] != null)
      return i[b];
  }
  return f;
}
const cf = [
  ...Jc,
  ...ef,
  ...nf,
  ...of,
  ...uf,
  ...lf,
  ...af,
  ...sf,
  // the props that a message AST can have besides those for the evaluation: the locations of an AST
  // compiled with `location` (such as in development), and the key to cache the compiled message
  "start",
  "end",
  "loc",
  "cacheKey"
];
function $r(i) {
  return new Error(`unhandled node type: ${i}`);
}
function Ns(i) {
  return (f) => c0(f, i);
}
function c0(i, o) {
  const f = tf(o);
  if (f == null)
    throw $r(
      0
      /* NodeTypes.Resource */
    );
  if (ho(f) === 1) {
    const y = s0(f);
    return i.plural(y.reduce((C, E) => [
      ...C,
      Ju(i, E)
    ], []));
  } else
    return Ju(i, f);
}
function Ju(i, o) {
  const f = rf(o);
  if (f != null)
    return i.type === "text" ? f : i.normalize([f]);
  {
    const p = a0(o).reduce((b, y) => [...b, $s(i, y)], []);
    return i.normalize(p);
  }
}
function $s(i, o) {
  const f = ho(o);
  switch (f) {
    case 3:
      return Xi(o, f);
    case 9:
      return Xi(o, f);
    case 4: {
      const p = o;
      if (Je(p, "k") && p.k)
        return i.interpolate(i.named(p.k));
      if (Je(p, "key") && p.key)
        return i.interpolate(i.named(p.key));
      throw $r(f);
    }
    case 5: {
      const p = o;
      if (Je(p, "i") && he(p.i))
        return i.interpolate(i.list(p.i));
      if (Je(p, "index") && he(p.index))
        return i.interpolate(i.list(p.index));
      throw $r(f);
    }
    case 6: {
      const p = o, b = l0(p), y = u0(p);
      return i.linked($s(i, y), b ? $s(i, b) : void 0, i.type);
    }
    case 7:
      return Xi(o, f);
    case 8:
      return Xi(o, f);
    default:
      throw new Error(`unhandled node on format message part: ${f}`);
  }
}
const ff = /* @__PURE__ */ Symbol("__staticMessage");
let tc = Xt(), ec = /* @__PURE__ */ new Map(), As = /* @__PURE__ */ new Map(), nc = [], Ki = 0;
const f0 = 1e4, d0 = 256;
function rc(i, o) {
  const f = tf(o);
  if (f != null && ho(f) !== 1) {
    const p = rf(f);
    _t(p) && (i[ff] = p);
  }
  return i;
}
function h0(i, o = {}) {
  let f = !1;
  const p = o.onError || Ig;
  return o.onError = (b) => {
    f = !0, p(b);
  }, { ...i0(i, o), detectError: f };
}
// @__NO_SIDE_EFFECTS__
function p0(i, o) {
  if (_t(i)) {
    se(o.warnHtmlMessage) && o.warnHtmlMessage;
    const f = o.key === i, b = (f ? As : ec).get(i);
    if (b)
      return b;
    const { ast: y, detectError: C } = h0(i, {
      ...o,
      location: !1,
      jit: !0
    }), E = Ns(y);
    if (!C) {
      const N = rc(E, y);
      if (!f)
        ec.set(i, N);
      else if (i.length <= d0) {
        const P = nc[Ki];
        P !== void 0 && As.delete(P), As.set(i, N), nc[Ki] = i, Ki = (Ki + 1) % f0;
      }
    }
    return E;
  } else {
    if (!rr(i))
      return (() => i);
    const f = i.cacheKey;
    if (f) {
      const p = tc[f];
      return p || (tc[f] = rc(Ns(i), i));
    } else
      return Ns(i);
  }
}
let Br = null;
function g0(i) {
  Br = i;
}
function m0(i, o, f) {
  Br && Br.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: i,
    version: o,
    meta: f
  });
}
const b0 = /* @__PURE__ */ v0("function:translate");
function v0(i) {
  return (o) => Br && Br.emit(i, o);
}
const _n = {
  INVALID_ARGUMENT: Rg,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, y0 = 24;
function wn(i) {
  return fo(i, null, void 0);
}
function da(i, o) {
  return o.locale != null ? oc(o.locale) : oc(i.locale);
}
const ic = /* @__PURE__ */ new WeakMap();
function oc(i) {
  if (_t(i))
    return i;
  if (te(i)) {
    const o = i.resolvedOnce ? ic.get(i) : void 0;
    if (o != null)
      return o;
    if (i.constructor.name === "Function") {
      const f = i();
      if (ig(f))
        throw wn(_n.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return i.resolvedOnce && ic.set(i, f), f;
    } else
      throw wn(_n.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw wn(_n.NOT_SUPPORT_LOCALE_TYPE);
}
function _0(i, o, f) {
  return [.../* @__PURE__ */ new Set([
    f,
    ...ae(o) ? o : Yt(o) ? Object.keys(o).filter((p) => p !== "default") : _t(o) ? [o] : [f]
  ])];
}
function w0(i, o, f) {
  const p = _t(f) ? f : oo, b = i;
  let y;
  Yt(o) ? (b.__localeChainObjectCache || (b.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), y = b.__localeChainObjectCache.get(o), y || (y = /* @__PURE__ */ new Map(), b.__localeChainObjectCache.set(o, y))) : (b.__localeChainCache || (b.__localeChainCache = /* @__PURE__ */ new Map()), y = b.__localeChainCache.get(o), y || (y = /* @__PURE__ */ new Map(), b.__localeChainCache.set(o, y)));
  const C = y.get(p);
  if (C)
    return C;
  const E = [];
  let N = [f];
  for (; ae(N); )
    N = sc(E, N, o);
  const P = ae(o) || !le(o) ? o : o.default ? o.default : null;
  return N = _t(P) ? [P] : P, ae(N) && sc(E, N, !1), y.set(p, E), E;
}
function sc(i, o, f) {
  let p = !0;
  for (let b = 0; b < o.length && se(p); b++) {
    const y = o[b];
    _t(y) && (p = S0(i, o[b], f));
  }
  return p;
}
function S0(i, o, f) {
  let p;
  const b = o.split("-");
  do {
    const y = b.join("-");
    p = x0(i, y, f), b.splice(-1, 1);
  } while (b.length && p === !0);
  return p;
}
function x0(i, o, f) {
  let p = !1;
  if (!i.includes(o) && (p = !0, o)) {
    p = o[o.length - 1] !== "!";
    const b = o.replace(/!/g, "");
    i.push(b), (ae(f) || le(f)) && f[b] && (p = f[b]);
  }
  return p;
}
const ac = /* @__PURE__ */ new Set(cf), In = [];
In[
  0
  /* States.BEFORE_PATH */
] = {
  w: [
    0
    /* States.BEFORE_PATH */
  ],
  i: [
    3,
    0
    /* Actions.APPEND */
  ],
  "[": [
    4
    /* States.IN_SUB_PATH */
  ],
  o: [
    7
    /* States.AFTER_PATH */
  ]
};
In[
  1
  /* States.IN_PATH */
] = {
  w: [
    1
    /* States.IN_PATH */
  ],
  ".": [
    2
    /* States.BEFORE_IDENT */
  ],
  "[": [
    4
    /* States.IN_SUB_PATH */
  ],
  o: [
    7
    /* States.AFTER_PATH */
  ]
};
In[
  2
  /* States.BEFORE_IDENT */
] = {
  w: [
    2
    /* States.BEFORE_IDENT */
  ],
  i: [
    3,
    0
    /* Actions.APPEND */
  ],
  0: [
    3,
    0
    /* Actions.APPEND */
  ]
};
In[
  3
  /* States.IN_IDENT */
] = {
  i: [
    3,
    0
    /* Actions.APPEND */
  ],
  0: [
    3,
    0
    /* Actions.APPEND */
  ],
  w: [
    1,
    1
    /* Actions.PUSH */
  ],
  ".": [
    2,
    1
    /* Actions.PUSH */
  ],
  "[": [
    4,
    1
    /* Actions.PUSH */
  ],
  o: [
    7,
    1
    /* Actions.PUSH */
  ]
};
In[
  4
  /* States.IN_SUB_PATH */
] = {
  "'": [
    5,
    0
    /* Actions.APPEND */
  ],
  '"': [
    6,
    0
    /* Actions.APPEND */
  ],
  "[": [
    4,
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ],
  "]": [
    1,
    3
    /* Actions.PUSH_SUB_PATH */
  ],
  o: 8,
  l: [
    4,
    0
    /* Actions.APPEND */
  ]
};
In[
  5
  /* States.IN_SINGLE_QUOTE */
] = {
  "'": [
    4,
    0
    /* Actions.APPEND */
  ],
  o: 8,
  l: [
    5,
    0
    /* Actions.APPEND */
  ]
};
In[
  6
  /* States.IN_DOUBLE_QUOTE */
] = {
  '"': [
    4,
    0
    /* Actions.APPEND */
  ],
  o: 8,
  l: [
    6,
    0
    /* Actions.APPEND */
  ]
};
const C0 = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function E0(i) {
  return C0.test(i);
}
function k0(i) {
  const o = i.charCodeAt(0), f = i.charCodeAt(i.length - 1);
  return o === f && (o === 34 || o === 39) ? i.slice(1, -1) : i;
}
function M0(i) {
  if (i == null)
    return "o";
  switch (i.charCodeAt(0)) {
    case 91:
    // [
    case 93:
    // ]
    case 46:
    // .
    case 34:
    // "
    case 39:
      return i;
    case 95:
    // _
    case 36:
    // $
    case 45:
      return "i";
    case 9:
    // Tab (HT)
    case 10:
    // Newline (LF)
    case 13:
    // Return (CR)
    case 160:
    // No-break space (NBSP)
    case 65279:
    // Byte Order Mark (BOM)
    case 8232:
    // Line Separator (LS)
    case 8233:
      return "w";
  }
  return "i";
}
function T0(i) {
  const o = i.trim();
  return i.charAt(0) === "0" && isNaN(parseInt(i)) ? !1 : E0(o) ? k0(o) : "*" + o;
}
function N0(i) {
  const o = [];
  let f = -1, p = 0, b = 0, y, C, E, N, P, U, z, B = 0;
  const q = [];
  q[
    0
    /* Actions.APPEND */
  ] = () => {
    C === void 0 ? C = E : C += E;
  }, q[
    1
    /* Actions.PUSH */
  ] = () => {
    C !== void 0 && (o.push(C), C = void 0);
  }, q[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    q[
      0
      /* Actions.APPEND */
    ](), b++;
  }, q[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (b > 0)
      b--, p = 4, q[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (b = 0, C === void 0 || (C = T0(C), C === !1))
        return !1;
      q[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function K() {
    const nt = i[f + 1];
    if (p === 5 && nt === "'" || p === 6 && nt === '"')
      return f++, E = "\\" + nt, q[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; p !== null; ) {
    if (f++, y = i[f], y === "\\" && K())
      continue;
    if (N = M0(y), z = In[p], P = z[N] || z.l || 8, P === 8)
      return;
    const nt = p;
    if (p = P[0], p === 3 && nt !== 3 && (B = f), P[1] !== void 0 && (U = q[P[1]], U)) {
      if (E = y, U() === !1)
        return;
      P[1] === 1 && nt === 3 && (o[o.length - 1] = i.slice(B, f));
    }
    if (p === 7)
      return o;
  }
}
const Ps = /* @__PURE__ */ new Map(), A0 = 1e4, P0 = 1e3, lc = [];
let Qi = 0;
function L0(i, o) {
  return Yt(i) ? de(i, o) : null;
}
function F0(i, o) {
  if (!Yt(i))
    return null;
  let f = Ps.get(o);
  if (!f) {
    const N = N0(o);
    if (N && (f = { keys: N, ast: N.some((P) => ac.has(P)) }, o.length <= P0)) {
      const P = lc[Qi];
      P !== void 0 && Ps.delete(P), Ps.set(o, f), lc[Qi] = o, Qi = (Qi + 1) % A0;
    }
  }
  if (!f)
    return null;
  const { keys: p, ast: b } = f, y = p.length;
  let C = i, E = 0;
  for (; E < y; ) {
    const N = p[E];
    if (b && ac.has(N) && rr(C) || !Yt(C))
      return null;
    const P = de(C, N);
    if (P === void 0 || te(C))
      return null;
    C = P, E++;
  }
  return C;
}
const O0 = "11.4.27", po = -1, oo = "en-US", so = "", uc = (i) => `${i.charAt(0).toLocaleUpperCase()}${i.substr(1)}`;
function R0() {
  return {
    upper: (i, o) => o === "text" && _t(i) ? i.toUpperCase() : o === "vnode" && Yt(i) && "__v_isVNode" in i ? i.children.toUpperCase() : i,
    lower: (i, o) => o === "text" && _t(i) ? i.toLowerCase() : o === "vnode" && Yt(i) && "__v_isVNode" in i ? i.children.toLowerCase() : i,
    capitalize: (i, o) => o === "text" && _t(i) ? uc(i) : o === "vnode" && Yt(i) && "__v_isVNode" in i ? uc(i.children) : i
  };
}
let df;
function I0(i) {
  df = i;
}
let hf;
function z0(i) {
  hf = i;
}
let pf;
function D0(i) {
  pf = i;
}
let gf = null;
const j0 = /* @__NO_SIDE_EFFECTS__ */ (i) => {
  gf = i;
}, U0 = /* @__NO_SIDE_EFFECTS__ */ () => gf;
let mf = null;
const cc = (i) => {
  mf = i;
}, V0 = () => mf;
let fc = 0;
function $0(i = {}) {
  const o = te(i.onWarn) ? i.onWarn : og, f = _t(i.version) ? i.version : O0, p = _t(i.locale) || te(i.locale) ? i.locale : oo, b = te(p) ? oo : p, y = ae(i.fallbackLocale) || le(i.fallbackLocale) || _t(i.fallbackLocale) || i.fallbackLocale === !1 ? i.fallbackLocale : b, C = le(i.messages) ? i.messages : Ls(b), E = le(i.datetimeFormats) ? i.datetimeFormats : Ls(b), N = le(i.numberFormats) ? i.numberFormats : Ls(b), P = pe(Xt(), i.modifiers, R0()), U = i.pluralRules || Xt(), z = te(i.missing) ? i.missing : null, B = se(i.missingWarn) || io(i.missingWarn) ? i.missingWarn : !0, q = se(i.fallbackWarn) || io(i.fallbackWarn) ? i.fallbackWarn : !0, K = !!i.fallbackFormat, nt = !!i.unresolving, tt = te(i.postTranslation) ? i.postTranslation : null, j = le(i.processor) ? i.processor : null, D = se(i.warnHtmlMessage) ? i.warnHtmlMessage : !0, ft = !!i.escapeParameter, J = te(i.messageCompiler) ? i.messageCompiler : df, dt = te(i.messageResolver) ? i.messageResolver : hf || L0, ht = te(i.localeFallbacker) ? i.localeFallbacker : pf || _0, it = Yt(i.fallbackContext) ? i.fallbackContext : void 0, Pt = i, Vt = Yt(Pt.__datetimeFormatters) ? Pt.__datetimeFormatters : /* @__PURE__ */ new Map(), zt = Yt(Pt.__numberFormatters) ? Pt.__numberFormatters : /* @__PURE__ */ new Map(), Dt = Yt(Pt.__meta) ? Pt.__meta : {};
  fc++;
  const Bt = {
    version: f,
    cid: fc,
    locale: p,
    fallbackLocale: y,
    messages: C,
    modifiers: P,
    pluralRules: U,
    missing: z,
    missingWarn: B,
    fallbackWarn: q,
    fallbackFormat: K,
    unresolving: nt,
    postTranslation: tt,
    processor: j,
    warnHtmlMessage: D,
    escapeParameter: ft,
    messageCompiler: J,
    messageResolver: dt,
    localeFallbacker: ht,
    fallbackContext: it,
    onWarn: o,
    __meta: Dt
  };
  return Bt.datetimeFormats = E, Bt.numberFormats = N, Bt.__datetimeFormatters = Vt, Bt.__numberFormatters = zt, __INTLIFY_PROD_DEVTOOLS__ && m0(Bt, f, Dt), Bt;
}
const Ls = (i) => ({ [i]: Xt() });
function bf(i, o, f, p, b) {
  const { missing: y, onWarn: C } = i;
  if (y !== null) {
    const E = y(i, f, o, b);
    return _t(E) ? E : o;
  } else
    return o;
}
function dc(i, o) {
  var p, b;
  const f = i;
  Yt(o) ? (p = f.__localeChainObjectCache) == null || p.delete(o) : (b = f.__localeChainCache) == null || b.delete(o);
}
function Zi(i, o, f) {
  dc(i, f), i.fallbackContext && dc(i.fallbackContext, f), i.localeFallbacker(i, f, o);
}
function B0(i, o) {
  return i === o ? !1 : i.split("-")[0] === o.split("-")[0];
}
function Y0(i, o) {
  const f = o.indexOf(i);
  if (f === -1)
    return !1;
  for (let p = f + 1; p < o.length; p++)
    if (B0(i, o[p]))
      return !0;
  return !1;
}
function vf(i, o, f, p, b, y, C) {
  const { fallbackLocale: E, localeFallbacker: N, onWarn: P } = i, U = N(
    i,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    E,
    f
  );
  for (let z = 0; z < U.length; z++) {
    const B = U[z], q = de(de(p, B) || {}, o);
    if (le(q) && _t(B))
      return B;
    bf(i, o, B, b, C);
  }
  return null;
}
function yf(i, o, f) {
  let p = `${i}__${o}`;
  return le(f) && !aa(f) && (p = `${p}__${JSON.stringify(f)}`), p;
}
function _f(i, o, f) {
  for (const p in f) {
    const b = `${o}__${p}`;
    for (const y of i.keys())
      (y === b || y.startsWith(`${b}__`)) && i.delete(y);
  }
}
function wf(i, o, f, p) {
  const [, b, y, C] = i;
  let E = f;
  return _t(b) ? o.key = b : le(b) && Object.keys(b).forEach((N) => {
    p.includes(N) ? E[N] = b[N] : o[N] = b[N];
  }), _t(y) ? o.locale = y : le(y) && (E = y), le(C) && (E = C), E;
}
function hc(i, ...o) {
  const { datetimeFormats: f, unresolving: p, onWarn: b } = i, { __datetimeFormatters: y } = i;
  if (!_t(o[0]) && !Vc(o[0]) && !he(o[0]))
    return so;
  const [C, E, N, P] = Bs(...o), U = se(N.missingWarn) ? N.missingWarn : i.missingWarn, z = se(N.fallbackWarn) ? N.fallbackWarn : i.fallbackWarn, B = !!N.part, q = da(i, N);
  if (!_t(C) || C === "") {
    const D = new Intl.DateTimeFormat(q.replace(/!/g, ""), P);
    return B ? D.formatToParts(E) : D.format(E);
  }
  const K = vf(i, C, q, f, U, z, "datetime format");
  if (!_t(K))
    return p ? po : C;
  const nt = f[K][C], tt = yf(K, C, P);
  let j = y.get(tt);
  return j || (j = new Intl.DateTimeFormat(K, pe({}, nt, P)), y.set(tt, j)), B ? j.formatToParts(E) : j.format(E);
}
const Sf = [
  "localeMatcher",
  "weekday",
  "era",
  "year",
  "month",
  "day",
  "hour",
  "minute",
  "second",
  "timeZoneName",
  "formatMatcher",
  "hour12",
  "timeZone",
  "dateStyle",
  "timeStyle",
  "calendar",
  "dayPeriod",
  "numberingSystem",
  "hourCycle",
  "fractionalSecondDigits"
];
function Bs(...i) {
  const [o] = i, f = Xt(), p = Xt();
  let b;
  if (_t(o)) {
    const C = o.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!C)
      throw wn(_n.INVALID_ISO_DATE_ARGUMENT);
    const E = C[3] ? C[3].trim().startsWith("T") ? `${C[1].trim()}${C[3].trim()}` : `${C[1].trim()}T${C[3].trim()}` : C[1].trim();
    b = new Date(E);
    try {
      b.toISOString();
    } catch {
      throw wn(_n.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (Vc(o)) {
    if (isNaN(o.getTime()))
      throw wn(_n.INVALID_DATE_ARGUMENT);
    b = o;
  } else if (he(o))
    b = o;
  else
    throw wn(_n.INVALID_ARGUMENT);
  const y = wf(i, f, p, Sf);
  return [f.key || "", b, f, y];
}
function pc(i, o, f) {
  _f(i.__datetimeFormatters, o, f);
}
function gc(i, ...o) {
  const { numberFormats: f, unresolving: p, onWarn: b } = i, { __numberFormatters: y } = i;
  if (!he(o[0]))
    return so;
  const [C, E, N, P] = Ys(...o), U = se(N.missingWarn) ? N.missingWarn : i.missingWarn, z = se(N.fallbackWarn) ? N.fallbackWarn : i.fallbackWarn, B = !!N.part, q = da(i, N);
  if (!_t(C) || C === "") {
    const D = new Intl.NumberFormat(q.replace(/!/g, ""), P);
    return B ? D.formatToParts(E) : D.format(E);
  }
  const K = vf(i, C, q, f, U, z, "number format");
  if (!_t(K))
    return p ? po : C;
  const nt = f[K][C], tt = yf(K, C, P);
  let j = y.get(tt);
  return j || (j = new Intl.NumberFormat(K, pe({}, nt, P)), y.set(tt, j)), B ? j.formatToParts(E) : j.format(E);
}
const xf = [
  "localeMatcher",
  "style",
  "currency",
  "currencyDisplay",
  "currencySign",
  "useGrouping",
  "minimumIntegerDigits",
  "minimumFractionDigits",
  "maximumFractionDigits",
  "minimumSignificantDigits",
  "maximumSignificantDigits",
  "compactDisplay",
  "notation",
  "signDisplay",
  "unit",
  "unitDisplay",
  "roundingMode",
  "roundingPriority",
  "roundingIncrement",
  "trailingZeroDisplay"
];
function Ys(...i) {
  const [o] = i, f = Xt(), p = Xt();
  if (!he(o))
    throw wn(_n.INVALID_ARGUMENT);
  const b = o, y = wf(i, f, p, xf);
  return [f.key || "", b, f, y];
}
function mc(i, o, f) {
  _f(i.__numberFormatters, o, f);
}
const G0 = (i) => i, q0 = (i) => "", W0 = "text", H0 = (i) => i.length === 0 ? "" : ua(i), X0 = Yc;
function Fs(i, o) {
  return i = Math.abs(i), o === 2 ? i === 1 ? 0 : 1 : Math.min(i, 2);
}
function K0(i) {
  var f, p;
  const o = he(i.pluralIndex) ? i.pluralIndex : -1;
  return he((f = i.named) == null ? void 0 : f.count) ? i.named.count : he((p = i.named) == null ? void 0 : p.n) ? i.named.n : o;
}
function Q0(i) {
  const o = Xt();
  for (const f of Object.keys(i)) {
    const p = i[f];
    o[f] = _t(p) ? co(p) : p;
  }
  return o;
}
function Z0(i = {}) {
  var ft, J, dt;
  const o = i.locale, f = K0(i), p = _t(o) && i.pluralRules && te(de(i.pluralRules, o)) ? i.pluralRules[o] : Fs, b = p === Fs ? void 0 : Fs, y = (ht) => ht[p(f, ht.length, b)], C = i.list || [], E = (ht) => C[ht], N = i.named || Xt(), P = he(i.pluralIndex), U = i.escapeNamed ? Q0(N) : null, z = (ht) => {
    let it;
    return U && ht in U ? it = U[ht] : (it = $c(ht) ? de(N, ht) : N[ht], U && _t(it) && (it = co(it))), P && !it && (ht === "count" || ht === "n") ? i.pluralIndex : it;
  };
  function B(ht, it) {
    const Pt = te(i.messages) ? i.messages(ht, !!it) : Yt(i.messages) ? i.messages[ht] : !1;
    return Pt || (i.parent ? i.parent.message(ht) : q0);
  }
  const q = (ht) => i.modifiers ? de(i.modifiers, ht) : G0, K = te((ft = i.processor) == null ? void 0 : ft.normalize) ? i.processor.normalize : H0, nt = te((J = i.processor) == null ? void 0 : J.interpolate) ? i.processor.interpolate : X0, tt = _t((dt = i.processor) == null ? void 0 : dt.type) ? i.processor.type : W0, D = {
    list: E,
    named: z,
    plural: y,
    linked: (ht, ...it) => {
      const [Pt, Vt] = it;
      let zt = "text", Dt = "";
      it.length === 1 ? Yt(Pt) ? (Dt = Pt.modifier || Dt, zt = Pt.type || zt) : _t(Pt) && (Dt = Pt || Dt) : it.length === 2 && (_t(Pt) && (Dt = Pt || Dt), _t(Vt) && (zt = Vt || zt));
      const Bt = B(ht, !0)(D), ge = Bt === "" || Bt === void 0 ? ht : Bt, Ne = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        zt === "vnode" && ae(ge) && Dt ? ge[0] : ge
      );
      if (!Dt)
        return Ne;
      const xe = q(Dt);
      return te(xe) ? xe(Ne, zt) : Ne;
    },
    message: B,
    type: tt,
    interpolate: nt,
    normalize: K,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: pe(Xt(), C, U || N, P ? { count: z("count"), n: z("n") } : {})
  };
  return D;
}
const bc = () => "", J0 = Object.freeze(Xt()), Sn = (i) => te(i), Yr = (i) => _t(i) || rr(i) || Sn(i);
function vc(i, ...o) {
  const { fallbackFormat: f, postTranslation: p, unresolving: b, messageCompiler: y, fallbackLocale: C, messages: E } = i, [N, P] = qs(...o), U = se(P.missingWarn) ? P.missingWarn : i.missingWarn, z = se(P.fallbackWarn) ? P.fallbackWarn : i.fallbackWarn, B = se(P.escapeParameter) ? P.escapeParameter : i.escapeParameter, q = !!P.resolvedMessage, K = _t(P.default) ? P.default : (se(P.default) ? P.default : f) ? y ? N : () => N : null, nt = K != null && (_t(K) || te(K)), tt = da(i, P);
  B && tm(P);
  let [j, D, ft] = q ? [N, tt, de(E, tt) || Xt()] : Gs(i, N, tt, C, z, U), J = j, dt = N;
  if (!q && !Yr(J) && nt && (J = K, dt = J), !q && (!Yr(J) || !_t(D)))
    return b ? po : N;
  let ht = !1;
  const it = () => {
    ht = !0;
  }, Pt = Sn(J) ? J : Cf(i, N, D, J, dt, it);
  if (ht)
    return J;
  const Vt = i.processor == null ? Pt[ff] : void 0, zt = Vt === void 0 ? Z0(am(i, D, ft, P, B)) : void 0, Dt = rm(i, Pt, zt, Vt);
  let Bt = p ? p(Dt, N) : Dt;
  if (B && _t(Bt) && (Bt = Fg(Bt)), __INTLIFY_PROD_DEVTOOLS__) {
    const ge = {
      timestamp: Date.now(),
      key: _t(N) ? N : Sn(J) ? J.key : "",
      locale: D || (Sn(J) ? J.locale : ""),
      format: _t(J) ? J : Sn(J) ? J.source : "",
      message: Bt
    };
    ge.meta = pe({}, i.__meta, /* @__PURE__ */ U0() || {}), b0(ge);
  }
  return Bt;
}
function tm(i) {
  ae(i.list) && (i.list = i.list.map((o) => _t(o) ? co(o) : o));
}
function em(i) {
  return _t(i) ? i : co(Yc(i));
}
function nm(i, o) {
  return !o || te(i == null ? void 0 : i.interpolate) ? i : pe({}, i, {
    interpolate: em
  });
}
function Gs(i, o, f, p, b, y) {
  const { messages: C, onWarn: E, messageResolver: N, localeFallbacker: P } = i, U = P(i, p, f);
  let z = Xt(), B, q = null;
  const K = "translate";
  for (let nt = 0; nt < U.length && (B = U[nt], z = de(C, B) || Xt(), (q = N(z, o)) === null && (q = de(z, o)), !Yr(q)); nt++)
    if (!Y0(B, U)) {
      const tt = bf(
        i,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        o,
        B,
        y,
        K
      );
      tt !== o && (q = tt);
    }
  return [q, B, z];
}
function Cf(i, o, f, p, b, y) {
  const { messageCompiler: C, warnHtmlMessage: E } = i;
  if (Sn(p)) {
    const P = p;
    return P.locale = P.locale || f, P.key = P.key || o, P;
  }
  if (C == null) {
    const P = (() => p);
    return P.locale = f, P.key = o, P;
  }
  const N = C(p, om(i, f, b, p, E, y));
  return N.locale = f, N.key = o, N.source = p, N;
}
function rm(i, o, f, p) {
  return f ? o(f) : p;
}
function im(i) {
  const o = Object.getPrototypeOf(i);
  return o === Object.prototype || o === null;
}
function qs(...i) {
  const [o, f, p] = i;
  if (!_t(o) && !he(o) && !Sn(o) && !rr(o))
    throw wn(_n.INVALID_ARGUMENT);
  const b = he(o) ? String(o) : (Sn(o), o);
  if (f === void 0 && p === void 0)
    return [b, J0];
  const y = Xt();
  return he(f) ? y.plural = f : _t(f) ? y.default = f : le(f) && !(aa(f) && im(f)) ? y.named = f : ae(f) && (y.list = f), he(p) ? y.plural = p : _t(p) ? y.default = p : le(p) && pe(y, p), [b, y];
}
function om(i, o, f, p, b, y) {
  return {
    locale: o,
    key: f,
    warnHtmlMessage: b,
    onError: (C) => {
      throw y && y(C), C;
    },
    onCacheKey: (C) => tg(o, f, C)
  };
}
function sm(i, o, f, p, b) {
  const { messages: y, messageResolver: C, localeFallbacker: E } = i, N = E(i, p, f);
  for (let P = 0; P < N.length; P++) {
    const U = de(y, N[P]);
    if (U == null)
      continue;
    let z = U === b ? null : C(U, o);
    if (z === null && (z = de(U, o)), Yr(z))
      return z;
  }
  return null;
}
function am(i, o, f, p, b) {
  const { modifiers: y, pluralRules: C, messageResolver: E, fallbackLocale: N, fallbackContext: P } = i, U = se(p.fallbackWarn) ? p.fallbackWarn : i.fallbackWarn, z = se(p.missingWarn) ? p.missingWarn : i.missingWarn, q = {
    locale: o,
    modifiers: y,
    pluralRules: C,
    messages: (nt, tt) => {
      let j = E(f, nt);
      if (j == null && tt && P && sm(i, nt, o, N, f) != null && (j = Gs(i, nt, o, N, U, z)[0]), j == null && (P || tt)) {
        const [D, , ft] = Gs(
          P || i,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          nt,
          o,
          N,
          U,
          z
        );
        j = D ?? E(ft, nt);
      }
      if (_t(j) || rr(j)) {
        let D = !1;
        const J = Cf(i, nt, o, j, nt, () => {
          D = !0;
        });
        return D ? bc : J;
      } else return Sn(j) ? j : bc;
    }
  }, K = nm(i.processor, b);
  return K && (q.processor = K), p.list && (q.list = p.list), p.named && (q.named = p.named, b && (q.escapeNamed = !0)), he(p.plural) && (q.pluralIndex = p.plural), q;
}
o0();
/*!
  * vue-i18n v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const lm = "11.4.27";
function um() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (uo().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const De = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: y0,
  // 24
  // legacy module errors
  INVALID_ARGUMENT: 25,
  // i18n module errors
  MUST_BE_CALL_SETUP_TOP: 26,
  NOT_INSTALLED: 27,
  // directive module errors
  REQUIRED_VALUE: 28,
  INVALID_VALUE: 29,
  NOT_INSTALLED_WITH_PROVIDE: 31,
  // unexpected error
  UNEXPECTED_ERROR: 32,
  // Not available Compostion API in Legacy API mode. Please make sure that the legacy API mode is working properly
  NOT_AVAILABLE_COMPOSITION_IN_LEGACY: 34
};
function $e(i, ...o) {
  return fo(i, null, void 0);
}
const Ws = /* @__PURE__ */ On("__translateVNode"), Hs = /* @__PURE__ */ On("__datetimeParts"), Xs = /* @__PURE__ */ On("__numberParts"), cm = On("__setPluralRules"), fm = /* @__PURE__ */ On("__injectWithOption"), yr = /* @__PURE__ */ On("__dispose");
let Ef = null;
{
  const i = uo().__VUE_INSTANCE_SETTERS__;
  ae(i) && i.push((o) => {
    Ef = o;
  });
}
function Jn(i) {
  return !!$c(i);
}
function Gr(i) {
  if (!Yt(i) || rr(i))
    return i;
  for (const o in i)
    if (Je(i, o))
      if (!o.includes("."))
        Yt(i[o]) && Gr(i[o]);
      else {
        const f = o.split("."), p = f.length - 1;
        let b = i, y = !1;
        for (let E = 0; E < p; E++) {
          if (f[E] === "__proto__")
            throw new Error(`unsafe key: ${f[E]}`);
          if (f[E] in b || (b[f[E]] = Xt()), !Yt(b[f[E]])) {
            y = !0;
            break;
          }
          if (rr(b[f[E]]) && cf.includes(f[E + 1])) {
            y = !0;
            break;
          }
          b = b[f[E]];
        }
        y || (b[f[p]] = i[o], delete i[o]);
        const C = b[f[p]];
        Yt(C) && Gr(C);
      }
  return i;
}
function kf(i, o) {
  const { messages: f, __i18n: p, messageResolver: b, flatJson: y } = o, C = le(f) ? f : ae(p) ? Xt() : { [i]: Xt() };
  if (ae(p) && p.forEach((E) => {
    if ("locale" in E && "resource" in E) {
      const { locale: N, resource: P } = E;
      if (N) {
        if (Jn(N))
          return;
        C[N] = de(C, N) || Xt(), to(P, C[N]);
      } else
        to(P, C);
    } else
      _t(E) && to(JSON.parse(E), C);
  }), b == null && y)
    for (const E in C)
      Je(C, E) && Gr(C[E]);
  return C;
}
function Mf(i) {
  return i.type;
}
function dm(i, o, f) {
  let p = Yt(o.messages) ? o.messages : Xt();
  "__i18nGlobal" in f && (p = kf(i.locale.value, {
    messages: p,
    __i18n: f.__i18nGlobal
  }));
  const b = Object.keys(p);
  b.length && b.forEach((y) => {
    i.mergeLocaleMessage(y, p[y]);
  });
  {
    if (Yt(o.datetimeFormats)) {
      const y = Object.keys(o.datetimeFormats);
      y.length && y.forEach((C) => {
        i.mergeDateTimeFormat(C, o.datetimeFormats[C]);
      });
    }
    if (Yt(o.numberFormats)) {
      const y = Object.keys(o.numberFormats);
      y.length && y.forEach((C) => {
        i.mergeNumberFormat(C, o.numberFormats[C]);
      });
    }
  }
}
function yc(i) {
  return ea(Dp, null, i, 0);
}
function ha() {
  return Ef ?? Ip();
}
function Tf(i) {
  return i.scope;
}
function hm(i, o) {
  const f = Tf(i);
  f.active ? f.run(() => Fc(o)) : o();
}
const _c = "__INTLIFY_META__", wc = () => [], pm = () => !1;
let Sc = 0;
function xc(i) {
  return ((o, f, p, b) => i(f, p, ha() || void 0, b));
}
const gm = /* @__NO_SIDE_EFFECTS__ */ () => {
  const i = ha();
  let o = null;
  return i && (o = Mf(i)[_c]) ? { [_c]: o } : null;
};
function Ks(i = {}) {
  const { __root: o, __injectWithOption: f } = i, p = o === void 0, b = i.flatJson, y = ro ? ze : jr;
  let C = se(i.inheritLocale) ? i.inheritLocale : !0;
  const E = y(
    // prettier-ignore
    o && C ? o.locale.value : _t(i.locale) ? i.locale : oo
  ), N = y(
    // prettier-ignore
    o && C ? o.fallbackLocale.value : _t(i.fallbackLocale) || ae(i.fallbackLocale) || le(i.fallbackLocale) || i.fallbackLocale === !1 ? i.fallbackLocale : E.value
  ), P = y(kf(E.value, i)), U = y(le(i.datetimeFormats) ? i.datetimeFormats : { [E.value]: {} }), z = y(le(i.numberFormats) ? i.numberFormats : { [E.value]: {} });
  let B = o ? o.missingWarn : se(i.missingWarn) || io(i.missingWarn) ? i.missingWarn : !0, q = o ? o.fallbackWarn : se(i.fallbackWarn) || io(i.fallbackWarn) ? i.fallbackWarn : !0, K = o ? o.fallbackRoot : se(i.fallbackRoot) ? i.fallbackRoot : !0, nt = !!i.fallbackFormat, tt = te(i.missing) ? i.missing : null, j = te(i.missing) ? xc(i.missing) : null, D = te(i.postTranslation) ? i.postTranslation : null, ft = o ? o.warnHtmlMessage : se(i.warnHtmlMessage) ? i.warnHtmlMessage : !0, J = !!i.escapeParameter;
  const dt = o ? o.modifiers : le(i.modifiers) ? i.modifiers : {};
  let ht = i.pluralRules || o && o.pluralRules, it;
  it = (() => {
    p && cc(null);
    const H = {
      version: lm,
      locale: E.value,
      fallbackLocale: N.value,
      messages: P.value,
      modifiers: dt,
      pluralRules: ht,
      missing: j === null ? void 0 : j,
      missingWarn: B,
      fallbackWarn: q,
      fallbackFormat: nt,
      unresolving: !0,
      postTranslation: D === null ? void 0 : D,
      warnHtmlMessage: ft,
      escapeParameter: J,
      messageResolver: i.messageResolver,
      messageCompiler: i.messageCompiler,
      __meta: { framework: "vue" }
    };
    H.datetimeFormats = U.value, H.numberFormats = z.value;
    const st = $0(H);
    return p && cc(st), st;
  })(), Zi(it, E.value, N.value);
  function Vt() {
    return [
      E.value,
      N.value,
      P.value,
      U.value,
      z.value
    ];
  }
  const zt = It({
    get: () => E.value,
    set: (H) => {
      it.locale = H, E.value = H;
    }
  });
  function Dt(H) {
    p || (it.fallbackContext = V0());
    try {
      return H();
    } finally {
      p || (it.fallbackContext = void 0);
    }
  }
  function Bt(H) {
    Dt(() => Zi(it, E.value, H));
  }
  const ge = It({
    get: () => N.value,
    set: (H) => {
      N.value = H, it.fallbackLocale = N.value, Bt(N.value);
    }
  }), Ne = It(() => P.value), xe = /* @__PURE__ */ It(() => U.value), Kt = /* @__PURE__ */ It(() => z.value);
  function wt() {
    return te(D) ? D : null;
  }
  function xt(H) {
    D = H, it.postTranslation = H;
  }
  function Ut() {
    return tt;
  }
  function Et(H) {
    j = te(H) ? xc(H) : null, tt = te(H) ? H : null, it.missing = j;
  }
  const pt = (H, st, ue, Qt, Ye, Ge) => {
    Vt();
    let Cn;
    try {
      __INTLIFY_PROD_DEVTOOLS__, Cn = Dt(() => H(it));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (ue !== "translate exists" && // for not `te` (e.g `t`)
    he(Cn) && Cn === po || ue === "translate exists" && !Cn) {
      const [qr, Wr, mo] = st();
      return o && K ? Qt(o) : Ye(qr);
    } else {
      if (Ge(Cn))
        return Cn;
      throw $e(De.UNEXPECTED_RETURN_TYPE);
    }
  };
  function jt(...H) {
    return pt((st) => Reflect.apply(vc, null, [st, ...H]), () => qs(...H), "translate", (st) => Reflect.apply(st.t, st, [...H]), (st) => st, (st) => _t(st));
  }
  function ne(...H) {
    const [st, ue, Qt] = H;
    if (Qt && !Yt(Qt))
      throw $e(De.INVALID_ARGUMENT);
    return jt(st, ue, pe({ resolvedMessage: !0 }, Qt || {}));
  }
  function ve(...H) {
    return pt((st) => Reflect.apply(hc, null, [st, ...H]), () => Bs(...H), "datetime format", (st) => Reflect.apply(st.d, st, [...H]), () => so, (st) => _t(st) || ae(st));
  }
  function Fe(...H) {
    return pt((st) => Reflect.apply(gc, null, [st, ...H]), () => Ys(...H), "number format", (st) => Reflect.apply(st.n, st, [...H]), () => so, (st) => _t(st) || ae(st));
  }
  function zn(H) {
    return H.map((st) => _t(st) || he(st) || se(st) ? yc(String(st)) : st);
  }
  const Ce = {
    normalize: zn,
    interpolate: (H) => H,
    type: "vnode"
  };
  function dn(...H) {
    return pt((st) => {
      let ue;
      const Qt = st;
      try {
        Qt.processor = Ce, ue = Reflect.apply(vc, null, [Qt, ...H]);
      } finally {
        Qt.processor = null;
      }
      return ue;
    }, () => qs(...H), "translate", (st) => st[Ws](...H), (st) => [yc(st)], (st) => ae(st));
  }
  function en(...H) {
    return pt((st) => Reflect.apply(gc, null, [st, ...H]), () => Ys(...H), "number format", (st) => st[Xs](...H), wc, (st) => _t(st) || ae(st));
  }
  function nn(...H) {
    return pt((st) => Reflect.apply(hc, null, [st, ...H]), () => Bs(...H), "datetime format", (st) => st[Hs](...H), wc, (st) => _t(st) || ae(st));
  }
  function Lt(H) {
    ht = H, it.pluralRules = ht;
  }
  function Be(H, st) {
    const ue = Tt(H), Qt = it.messageResolver(ue, st);
    return Qt === null ? de(ue, st) : Qt;
  }
  function rn(H, st) {
    return pt(() => {
      if (!H)
        return !1;
      const ue = _t(st) ? st : E.value, Qt = _t(st) ? [ue] : it.localeFallbacker(it, N.value, ue);
      for (let Ye = 0; Ye < Qt.length; Ye++)
        if (Yr(Be(Qt[Ye], H)))
          return !0;
      return !1;
    }, () => [H], "translate exists", (ue) => Reflect.apply(ue.te, ue, [H, st]), pm, (ue) => se(ue));
  }
  function ut(H) {
    let st = null;
    const ue = it.localeFallbacker(it, N.value, E.value);
    for (let Qt = 0; Qt < ue.length; Qt++) {
      const Ye = Be(ue[Qt], H);
      if (Ye != null) {
        st = Ye;
        break;
      }
    }
    return st;
  }
  function at(H) {
    const st = ut(H);
    return st ?? (o && K ? o.tm(H) || {} : {});
  }
  function Tt(H) {
    return de(P.value, H) || {};
  }
  function Ft(H, st) {
    Jn(H) || (b && Gr(st), P.value[H] = st, it.messages = P.value);
  }
  function L(H, st) {
    Jn(H) || (P.value[H] = de(P.value, H) || {}, b && Gr(st), to(st, P.value[H]), it.messages = P.value);
  }
  function A(H) {
    return de(U.value, H) || {};
  }
  function Y(H, st) {
    Jn(H) || (U.value[H] = st, it.datetimeFormats = U.value, pc(it, H, st));
  }
  function vt(H, st) {
    Jn(H) || (U.value[H] = pe(de(U.value, H) || {}, st), it.datetimeFormats = U.value, pc(it, H, st));
  }
  function Ot(H) {
    return de(z.value, H) || {};
  }
  function Zt(H, st) {
    Jn(H) || (z.value[H] = st, it.numberFormats = z.value, mc(it, H, st));
  }
  function ce(H, st) {
    Jn(H) || (z.value[H] = pe(de(z.value, H) || {}, st), it.numberFormats = z.value, mc(it, H, st));
  }
  Sc++, xn(N, () => Bt(N.value), { deep: !0, flush: "sync" }), o && ro && (xn(o.locale, (H) => {
    C && (E.value = H, it.locale = H, Zi(it, E.value, N.value));
  }), xn(o.fallbackLocale, (H) => {
    C && (N.value = H, it.fallbackLocale = N.value, Zi(it, E.value, N.value));
  }));
  const ee = {
    id: Sc,
    locale: zt,
    fallbackLocale: ge,
    get inheritLocale() {
      return C;
    },
    set inheritLocale(H) {
      C = H, H && o && (zt.value = o.locale.value, ge.value = o.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(P.value).sort();
    },
    messages: Ne,
    get modifiers() {
      return dt;
    },
    get pluralRules() {
      return ht || {};
    },
    get isGlobal() {
      return p;
    },
    get missingWarn() {
      return B;
    },
    set missingWarn(H) {
      B = H, it.missingWarn = B;
    },
    get fallbackWarn() {
      return q;
    },
    set fallbackWarn(H) {
      q = H, it.fallbackWarn = q;
    },
    get fallbackRoot() {
      return K;
    },
    set fallbackRoot(H) {
      K = H;
    },
    get fallbackFormat() {
      return nt;
    },
    set fallbackFormat(H) {
      nt = H, it.fallbackFormat = nt;
    },
    get warnHtmlMessage() {
      return ft;
    },
    set warnHtmlMessage(H) {
      ft = H, it.warnHtmlMessage = H;
    },
    get escapeParameter() {
      return J;
    },
    set escapeParameter(H) {
      J = H, it.escapeParameter = H;
    },
    t: jt,
    getLocaleMessage: Tt,
    setLocaleMessage: Ft,
    mergeLocaleMessage: L,
    getPostTranslationHandler: wt,
    setPostTranslationHandler: xt,
    getMissingHandler: Ut,
    setMissingHandler: Et,
    [cm]: Lt
  };
  return ee.datetimeFormats = xe, ee.numberFormats = Kt, ee.rt = ne, ee.te = rn, ee.tm = at, ee.d = ve, ee.n = Fe, ee.getDateTimeFormat = A, ee.setDateTimeFormat = Y, ee.mergeDateTimeFormat = vt, ee.getNumberFormat = Ot, ee.setNumberFormat = Zt, ee.mergeNumberFormat = ce, ee[fm] = f, ee[Ws] = dn, ee[Hs] = nn, ee[Xs] = en, ee;
}
const pa = {
  tag: {
    type: [String, Object]
  },
  locale: {
    type: String
  },
  scope: {
    type: String,
    // NOTE: avoid https://github.com/microsoft/rushstack/issues/1050
    validator: (i) => i === "parent" || i === "global",
    default: "parent"
    /* ComponentI18nScope */
  },
  i18n: {
    type: Object
  }
};
function mm({ slots: i }, o) {
  return o.length === 1 && o[0] === "default" ? (i.default ? i.default() : []).reduce((p, b) => [
    ...p,
    // prettier-ignore
    ...b.type === Ze ? b.children : [b]
  ], []) : o.reduce((f, p) => {
    const b = i[p];
    return b && (f[p] = b()), f;
  }, Xt());
}
function Nf() {
  return Ze;
}
const bm = /* @__PURE__ */ ta({
  /* eslint-disable */
  name: "i18n-t",
  props: pe({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (i) => he(i) || !isNaN(i)
    }
  }, pa),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(i, o) {
    const { slots: f, attrs: p } = o, b = i.i18n || ga({
      useScope: i.scope,
      __useComponent: !0
    });
    return () => {
      const y = () => {
        const N = Object.keys(f).filter((z) => z[0] !== "_"), P = Xt();
        i.locale && (P.locale = i.locale), i.plural !== void 0 && (P.plural = _t(i.plural) ? +i.plural : i.plural);
        const U = mm(o, N);
        return b[Ws](i.keypath, U, P);
      }, C = pe(Xt(), p), E = _t(i.tag) || Yt(i.tag) ? i.tag : Nf();
      return Yt(E) ? eo(E, C, { default: y }) : eo(E, C, y());
    };
  }
}), Cc = bm;
function vm(i) {
  return ae(i) && !_t(i[0]);
}
function Af(i, o, f, p) {
  const { slots: b, attrs: y } = o;
  return () => {
    const C = () => {
      const P = { part: !0 };
      let U = Xt();
      i.locale && (P.locale = i.locale), _t(i.format) ? P.key = i.format : Yt(i.format) && (_t(i.format.key) && (P.key = i.format.key), U = Object.keys(i.format).reduce((q, K) => f.includes(K) ? pe(Xt(), q, { [K]: i.format[K] }) : q, Xt()));
      const z = p(i.value, P, U);
      let B = [P.key];
      return ae(z) ? B = z.map((q, K) => {
        const nt = b[q.type], tt = nt ? nt({ [q.type]: q.value, index: K, parts: z }) : [q.value];
        return vm(tt) && (tt[0].key = `${q.type}-${K}`), tt;
      }) : _t(z) && (B = [z]), B;
    }, E = pe(Xt(), y), N = _t(i.tag) || Yt(i.tag) ? i.tag : Nf();
    return Yt(N) ? eo(N, E, { default: C }) : eo(N, E, C());
  };
}
const ym = /* @__PURE__ */ ta({
  /* eslint-disable */
  name: "i18n-n",
  props: pe({
    value: {
      type: Number,
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, pa),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(i, o) {
    const f = i.i18n || ga({
      useScope: i.scope,
      __useComponent: !0
    });
    return Af(i, o, xf, (...p) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      f[Xs](...p)
    ));
  }
}), Ec = ym;
function _m(i, o) {
  const f = i;
  if (i.mode === "composition")
    return f.__getInstance(o) || i.global;
  {
    const p = f.__getInstance(o);
    return p != null ? p.__composer : i.global.__composer;
  }
}
function wm(i) {
  const o = (C) => {
    const { instance: E, value: N } = C;
    if (!E || !E.$)
      throw $e(De.UNEXPECTED_ERROR);
    const P = _m(i, E.$), U = kc(N);
    return [
      Reflect.apply(P.t, P, [...Mc(U)]),
      P
    ];
  };
  return {
    created: (C, E) => {
      const [N, P] = o(E);
      if (ro) {
        const U = Tf(E.instance.$);
        U.active && (C.__i18nWatcher = U.run(() => xn(P.locale, () => {
          E.instance && E.instance.$forceUpdate();
        })));
      }
      C.__composer = P, C.textContent = N;
    },
    unmounted: (C) => {
      ro && C.__i18nWatcher && (C.__i18nWatcher(), C.__i18nWatcher = void 0, delete C.__i18nWatcher), C.__composer && (C.__composer = void 0, delete C.__composer);
    },
    beforeUpdate: (C, { value: E }) => {
      if (C.__composer) {
        const N = C.__composer, P = kc(E);
        C.textContent = Reflect.apply(N.t, N, [
          ...Mc(P)
        ]);
      }
    },
    getSSRProps: (C) => {
      const [E] = o(C);
      return { textContent: E };
    }
  };
}
function kc(i) {
  if (_t(i))
    return { path: i };
  if (le(i)) {
    if (!("path" in i))
      throw $e(De.REQUIRED_VALUE, "path");
    return i;
  } else
    throw $e(De.INVALID_VALUE);
}
function Mc(i) {
  const { path: o, locale: f, args: p, choice: b, plural: y } = i, C = {}, E = p || {};
  return _t(f) && (C.locale = f), he(b) && (C.plural = b), he(y) && (C.plural = y), [o, E, C];
}
function Sm(i, o, ...f) {
  const p = le(f[0]) ? f[0] : {};
  (se(p.globalInstall) ? p.globalInstall : !0) && ([Cc.name, "I18nT"].forEach((y) => i.component(y, Cc)), [Ec.name, "I18nN"].forEach((y) => i.component(y, Ec)), [Ac.name, "I18nD"].forEach((y) => i.component(y, Ac))), i.directive("t", wm(o));
}
const xm = /* @__PURE__ */ On("global-vue-i18n");
function Cm(i = {}) {
  const o = se(i.globalInjection) ? i.globalInjection : !0, f = /* @__PURE__ */ new Map(), [p, b] = Em(i), y = /* @__PURE__ */ On("");
  function C(U) {
    return f.get(U) || null;
  }
  function E(U, z) {
    f.set(U, z);
  }
  function N(U) {
    f.delete(U);
  }
  const P = {
    // mode
    get mode() {
      return "composition";
    },
    // install plugin
    install(U, ...z) {
      if (U.__VUE_I18N_SYMBOL__ = y, U.provide(U.__VUE_I18N_SYMBOL__, P), le(z[0])) {
        const K = z[0];
        P.__composerExtend = K.__composerExtend, P.__vueI18nExtend = K.__vueI18nExtend;
      }
      let B = null;
      o && (B = Lm(U, P.global)), Sm(U, P, ...z);
      const q = U.unmount;
      U.unmount = () => {
        B && B(), P.dispose(), q();
      };
    },
    // global accessor
    get global() {
      return b;
    },
    dispose() {
      p.stop();
    },
    // @internal
    __instances: f,
    // @internal
    __getInstance: C,
    // @internal
    __setInstance: E,
    // @internal
    __deleteInstance: N
  };
  return P;
}
function ga(i = {}) {
  const o = ha();
  if (o == null)
    throw $e(De.MUST_BE_CALL_SETUP_TOP);
  if (!o.isCE && o.appContext.app != null && !o.appContext.app.__VUE_I18N_SYMBOL__)
    throw $e(De.NOT_INSTALLED);
  const f = km(o), p = Tm(f), b = Mf(o), y = Mm(i, b);
  if (y === "global")
    return dm(p, i, b), p;
  if (y === "parent") {
    let N = Tc(f, o, i.__useComponent);
    return N == null && (N = p), N;
  }
  if (y === "isolated") {
    if (f.mode !== "composition")
      throw $e(De.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const N = f, P = pe({}, i), U = Tc(f, o);
    P.__root = U || p;
    const z = Ks(P);
    return N.__composerExtend && (z[yr] = N.__composerExtend(z)), zp() && Fc(() => {
      const q = z[yr];
      q && (q(), delete z[yr]);
    }), z;
  }
  const C = f;
  let E = C.__getInstance(o);
  if (E == null) {
    const N = pe({}, i);
    "__i18n" in b && (N.__i18n = b.__i18n), p && (N.__root = p), E = Ks(N), C.__composerExtend && (E[yr] = C.__composerExtend(E)), C.__setInstance(o, E), Am(C, o, E);
  }
  return E;
}
function Em(i, o) {
  const f = Op(), p = f.run(() => Ks(i));
  if (p == null)
    throw $e(De.UNEXPECTED_ERROR);
  return [f, p];
}
function km(i) {
  const o = Vr(i.isCE ? xm : i.appContext.app.__VUE_I18N_SYMBOL__);
  if (!o)
    throw $e(i.isCE ? De.NOT_INSTALLED_WITH_PROVIDE : De.UNEXPECTED_ERROR);
  return o;
}
function Mm(i, o) {
  return aa(i) ? "__i18n" in o ? "local" : "global" : i.useScope ? i.useScope : "local";
}
function Tm(i) {
  return i.mode === "composition" ? i.global : i.global.__composer;
}
function Tc(i, o, f = !1) {
  let p = null;
  const b = o.root;
  let y = Nm(o, f);
  for (; y != null; ) {
    const C = i;
    if (i.mode === "composition" && (p = C.__getInstance(y)), p != null || b === y)
      break;
    y = y.parent;
  }
  return p;
}
function Nm(i, o = !1) {
  return i == null ? null : o && i.vnode.ctx || i.parent;
}
function Am(i, o, f) {
  ao(() => {
  }, o), hm(o, () => {
    const p = f;
    i.__deleteInstance(o);
    const b = p[yr];
    b && (b(), delete p[yr]);
  });
}
const Pm = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], Nc = ["t", "rt", "d", "n", "tm", "te"];
function Lm(i, o) {
  const f = /* @__PURE__ */ Object.create(null);
  return Pm.forEach((b) => {
    const y = Object.getOwnPropertyDescriptor(o, b);
    if (!y)
      throw $e(De.UNEXPECTED_ERROR);
    const C = Rp(y.value) ? {
      get() {
        return y.value.value;
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      set(E) {
        y.value.value = E;
      }
    } : {
      get() {
        return y.get && y.get();
      }
    };
    Object.defineProperty(f, b, C);
  }), i.config.globalProperties.$i18n = f, Nc.forEach((b) => {
    const y = Object.getOwnPropertyDescriptor(o, b);
    if (!y || !y.value)
      throw $e(De.UNEXPECTED_ERROR);
    Object.defineProperty(i.config.globalProperties, `$${b}`, y);
  }), () => {
    delete i.config.globalProperties.$i18n, Nc.forEach((b) => {
      delete i.config.globalProperties[`$${b}`];
    });
  };
}
const Fm = /* @__PURE__ */ ta({
  /* eslint-disable */
  name: "i18n-d",
  props: pe({
    value: {
      type: [Number, Date],
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, pa),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(i, o) {
    const f = i.i18n || ga({
      useScope: i.scope,
      __useComponent: !0
    });
    return Af(i, o, Sf, (...p) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      f[Hs](...p)
    ));
  }
}), Ac = Fm;
um();
I0(p0);
z0(F0);
D0(w0);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const i = uo();
  i.__INTLIFY__ = !0, g0(i.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const Ur = Cm({
  globalInjection: !0,
  locale: typeof document > "u" ? "en" : document.documentElement.lang || "en",
  fallbackLocale: "en",
  messages: Jp,
  missingWarn: !1,
  fallbackWarn: !1
});
function Om(i, ...o) {
  if (!i) return "";
  const f = typeof document > "u" ? "" : document.documentElement.lang;
  f && Ur.global.locale.value !== f && (Ur.global.locale.value = f);
  const p = Ur.global.t(i, ...o);
  return p !== i ? p : typeof window < "u" && typeof window.gettext == "function" ? window.gettext(i) : i;
}
function Rm(i, o) {
  return typeof window > "u" || typeof window.interpolate != "function" || o == null ? i : window.interpolate(i, o, !Array.isArray(o));
}
const go = ze(0);
function kt(i) {
  if (!i) return "";
  go.value;
  const o = typeof document > "u" ? "" : document.documentElement.lang;
  return o && Ur.global.locale.value !== o && (Ur.global.locale.value = o), Om(i);
}
function v3(i, o) {
  return go.value, Rm(i, o);
}
function Rt(i) {
  return i ? i.charAt(0).toUpperCase() + i.slice(1) : "";
}
async function y3() {
  typeof window > "u" || typeof document > "u" || (await new Promise((i, o) => {
    const f = document.createElement("script");
    f.src = `/data/jsi18n/?_=${Date.now()}`, f.async = !0, f.onload = () => {
      f.remove(), i();
    }, f.onerror = () => {
      f.remove(), o(new Error("catalog reload failed"));
    }, document.head.appendChild(f);
  }), go.value += 1);
}
const Pf = "frePPLe";
function Lf(i) {
  try {
    const o = i && i.ui && typeof i.ui.branding == "string" ? i.ui.branding.trim() : "";
    if (o) return o;
  } catch {
  }
  return Pf;
}
function ma(i, o = "") {
  const f = typeof i == "string" ? i.replace(/\s+/g, " ").trim().replace(/\/+$/, "").trim() : "", p = typeof o == "string" ? o.replace(/\s+/g, " ").trim() : "", b = f ? Rt(f) : "", y = p ? Rt(p) : "", C = b && y ? `${b}: ${y}` : b || y || "";
  return { mainTitle: b, headingTitle: C };
}
function Im(i, o) {
  const f = typeof o == "string" && o.trim() ? o.trim() : Pf, p = typeof i == "string" ? i.trim() : "";
  return p ? `${Rt(p)} - ${f}` : f;
}
function zm(i, o) {
  const f = Im(i, Lf(o));
  try {
    typeof document < "u" && document.title !== f && (document.title = f);
  } catch {
  }
  return f;
}
function _3(i, o) {
  const p = (typeof i == "string" ? i.trim() : "") || Lf(o);
  try {
    typeof document < "u" && document.title !== p && (document.title = p);
  } catch {
  }
  return p;
}
function Dm(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var Os = { exports: {} }, Pc;
function jm() {
  return Pc || (Pc = 1, (function(i) {
    (function() {
      var o = {
        version: "3.5.17"
      }, f = [].slice, p = function(t) {
        return f.call(t);
      }, b = this.document;
      function y(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function C(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (b)
        try {
          p(b.documentElement.childNodes)[0].nodeType;
        } catch {
          p = function(e) {
            for (var n = e.length, r = new Array(n); n--; ) r[n] = e[n];
            return r;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), b)
        try {
          b.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var E = this.Element.prototype, N = E.setAttribute, P = E.setAttributeNS, U = this.CSSStyleDeclaration.prototype, z = U.setProperty;
          E.setAttribute = function(e, n) {
            N.call(this, e, n + "");
          }, E.setAttributeNS = function(e, n, r) {
            P.call(this, e, n, r + "");
          }, U.setProperty = function(e, n, r) {
            z.call(this, e, n + "", r);
          };
        }
      o.ascending = B;
      function B(t, e) {
        return t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
      }
      o.descending = function(t, e) {
        return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
      }, o.min = function(t, e) {
        var n = -1, r = t.length, s, a;
        if (arguments.length === 1) {
          for (; ++n < r; ) if ((a = t[n]) != null && a >= a) {
            s = a;
            break;
          }
          for (; ++n < r; ) (a = t[n]) != null && s > a && (s = a);
        } else {
          for (; ++n < r; ) if ((a = e.call(t, t[n], n)) != null && a >= a) {
            s = a;
            break;
          }
          for (; ++n < r; ) (a = e.call(t, t[n], n)) != null && s > a && (s = a);
        }
        return s;
      }, o.max = function(t, e) {
        var n = -1, r = t.length, s, a;
        if (arguments.length === 1) {
          for (; ++n < r; ) if ((a = t[n]) != null && a >= a) {
            s = a;
            break;
          }
          for (; ++n < r; ) (a = t[n]) != null && a > s && (s = a);
        } else {
          for (; ++n < r; ) if ((a = e.call(t, t[n], n)) != null && a >= a) {
            s = a;
            break;
          }
          for (; ++n < r; ) (a = e.call(t, t[n], n)) != null && a > s && (s = a);
        }
        return s;
      }, o.extent = function(t, e) {
        var n = -1, r = t.length, s, a, u;
        if (arguments.length === 1) {
          for (; ++n < r; ) if ((a = t[n]) != null && a >= a) {
            s = u = a;
            break;
          }
          for (; ++n < r; ) (a = t[n]) != null && (s > a && (s = a), u < a && (u = a));
        } else {
          for (; ++n < r; ) if ((a = e.call(t, t[n], n)) != null && a >= a) {
            s = u = a;
            break;
          }
          for (; ++n < r; ) (a = e.call(t, t[n], n)) != null && (s > a && (s = a), u < a && (u = a));
        }
        return [s, u];
      };
      function q(t) {
        return t === null ? NaN : +t;
      }
      function K(t) {
        return !isNaN(t);
      }
      o.sum = function(t, e) {
        var n = 0, r = t.length, s, a = -1;
        if (arguments.length === 1)
          for (; ++a < r; ) K(s = +t[a]) && (n += s);
        else
          for (; ++a < r; ) K(s = +e.call(t, t[a], a)) && (n += s);
        return n;
      }, o.mean = function(t, e) {
        var n = 0, r = t.length, s, a = -1, u = r;
        if (arguments.length === 1)
          for (; ++a < r; ) K(s = q(t[a])) ? n += s : --u;
        else
          for (; ++a < r; ) K(s = q(e.call(t, t[a], a))) ? n += s : --u;
        if (u) return n / u;
      }, o.quantile = function(t, e) {
        var n = (t.length - 1) * e + 1, r = Math.floor(n), s = +t[r - 1], a = n - r;
        return a ? s + a * (t[r] - s) : s;
      }, o.median = function(t, e) {
        var n = [], r = t.length, s, a = -1;
        if (arguments.length === 1)
          for (; ++a < r; ) K(s = q(t[a])) && n.push(s);
        else
          for (; ++a < r; ) K(s = q(e.call(t, t[a], a))) && n.push(s);
        if (n.length) return o.quantile(n.sort(B), 0.5);
      }, o.variance = function(t, e) {
        var n = t.length, r = 0, s, a, u = 0, l = -1, c = 0;
        if (arguments.length === 1)
          for (; ++l < n; )
            K(s = q(t[l])) && (a = s - r, r += a / ++c, u += a * (s - r));
        else
          for (; ++l < n; )
            K(s = q(e.call(t, t[l], l))) && (a = s - r, r += a / ++c, u += a * (s - r));
        if (c > 1) return u / (c - 1);
      }, o.deviation = function() {
        var t = o.variance.apply(this, arguments);
        return t && Math.sqrt(t);
      };
      function nt(t) {
        return {
          left: function(e, n, r, s) {
            for (arguments.length < 3 && (r = 0), arguments.length < 4 && (s = e.length); r < s; ) {
              var a = r + s >>> 1;
              t(e[a], n) < 0 ? r = a + 1 : s = a;
            }
            return r;
          },
          right: function(e, n, r, s) {
            for (arguments.length < 3 && (r = 0), arguments.length < 4 && (s = e.length); r < s; ) {
              var a = r + s >>> 1;
              t(e[a], n) > 0 ? s = a : r = a + 1;
            }
            return r;
          }
        };
      }
      var tt = nt(B);
      o.bisectLeft = tt.left, o.bisect = o.bisectRight = tt.right, o.bisector = function(t) {
        return nt(t.length === 1 ? function(e, n) {
          return B(t(e), n);
        } : t);
      }, o.shuffle = function(t, e, n) {
        (r = arguments.length) < 3 && (n = t.length, r < 2 && (e = 0));
        for (var r = n - e, s, a; r; )
          a = Math.random() * r-- | 0, s = t[r + e], t[r + e] = t[a + e], t[a + e] = s;
        return t;
      }, o.permute = function(t, e) {
        for (var n = e.length, r = new Array(n); n--; ) r[n] = t[e[n]];
        return r;
      }, o.pairs = function(t) {
        for (var e = 0, n = t.length - 1, r = t[0], s = new Array(n < 0 ? 0 : n); e < n; ) s[e] = [r, r = t[++e]];
        return s;
      }, o.transpose = function(t) {
        if (!(a = t.length)) return [];
        for (var e = -1, n = o.min(t, j), r = new Array(n); ++e < n; )
          for (var s = -1, a, u = r[e] = new Array(a); ++s < a; )
            u[s] = t[s][e];
        return r;
      };
      function j(t) {
        return t.length;
      }
      o.zip = function() {
        return o.transpose(arguments);
      }, o.keys = function(t) {
        var e = [];
        for (var n in t) e.push(n);
        return e;
      }, o.values = function(t) {
        var e = [];
        for (var n in t) e.push(t[n]);
        return e;
      }, o.entries = function(t) {
        var e = [];
        for (var n in t) e.push({
          key: n,
          value: t[n]
        });
        return e;
      }, o.merge = function(t) {
        for (var e = t.length, n, r = -1, s = 0, a, u; ++r < e; ) s += t[r].length;
        for (a = new Array(s); --e >= 0; )
          for (u = t[e], n = u.length; --n >= 0; )
            a[--s] = u[n];
        return a;
      };
      var D = Math.abs;
      o.range = function(t, e, n) {
        if (arguments.length < 3 && (n = 1, arguments.length < 2 && (e = t, t = 0)), (e - t) / n === 1 / 0) throw new Error("infinite range");
        var r = [], s = ft(D(n)), a = -1, u;
        if (t *= s, e *= s, n *= s, n < 0) for (; (u = t + n * ++a) > e; ) r.push(u / s);
        else for (; (u = t + n * ++a) < e; ) r.push(u / s);
        return r;
      };
      function ft(t) {
        for (var e = 1; t * e % 1; ) e *= 10;
        return e;
      }
      function J(t, e) {
        for (var n in e)
          Object.defineProperty(t.prototype, n, {
            value: e[n],
            enumerable: !1
          });
      }
      o.map = function(t, e) {
        var n = new dt();
        if (t instanceof dt)
          t.forEach(function(l, c) {
            n.set(l, c);
          });
        else if (Array.isArray(t)) {
          var r = -1, s = t.length, a;
          if (arguments.length === 1) for (; ++r < s; ) n.set(r, t[r]);
          else for (; ++r < s; ) n.set(e.call(t, a = t[r], r), a);
        } else
          for (var u in t) n.set(u, t[u]);
        return n;
      };
      function dt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var ht = "__proto__", it = "\0";
      J(dt, {
        has: zt,
        get: function(t) {
          return this._[Pt(t)];
        },
        set: function(t, e) {
          return this._[Pt(t)] = e;
        },
        remove: Dt,
        keys: Bt,
        values: function() {
          var t = [];
          for (var e in this._) t.push(this._[e]);
          return t;
        },
        entries: function() {
          var t = [];
          for (var e in this._) t.push({
            key: Vt(e),
            value: this._[e]
          });
          return t;
        },
        size: ge,
        empty: Ne,
        forEach: function(t) {
          for (var e in this._) t.call(this, Vt(e), this._[e]);
        }
      });
      function Pt(t) {
        return (t += "") === ht || t[0] === it ? it + t : t;
      }
      function Vt(t) {
        return (t += "")[0] === it ? t.slice(1) : t;
      }
      function zt(t) {
        return Pt(t) in this._;
      }
      function Dt(t) {
        return (t = Pt(t)) in this._ && delete this._[t];
      }
      function Bt() {
        var t = [];
        for (var e in this._) t.push(Vt(e));
        return t;
      }
      function ge() {
        var t = 0;
        for (var e in this._) ++t;
        return t;
      }
      function Ne() {
        for (var t in this._) return !1;
        return !0;
      }
      o.nest = function() {
        var t = {}, e = [], n = [], r, s;
        function a(l, c, d) {
          if (d >= e.length) return s ? s.call(t, c) : r ? c.sort(r) : c;
          for (var h = -1, g = c.length, m = e[d++], w, M, v, _ = new dt(), S; ++h < g; )
            (S = _.get(w = m(M = c[h]))) ? S.push(M) : _.set(w, [M]);
          return l ? (M = l(), v = function(T, x) {
            M.set(T, a(l, x, d));
          }) : (M = {}, v = function(T, x) {
            M[T] = a(l, x, d);
          }), _.forEach(v), M;
        }
        function u(l, c) {
          if (c >= e.length) return l;
          var d = [], h = n[c++];
          return l.forEach(function(g, m) {
            d.push({
              key: g,
              values: u(m, c)
            });
          }), h ? d.sort(function(g, m) {
            return h(g.key, m.key);
          }) : d;
        }
        return t.map = function(l, c) {
          return a(c, l, 0);
        }, t.entries = function(l) {
          return u(a(o.map, l, 0), 0);
        }, t.key = function(l) {
          return e.push(l), t;
        }, t.sortKeys = function(l) {
          return n[e.length - 1] = l, t;
        }, t.sortValues = function(l) {
          return r = l, t;
        }, t.rollup = function(l) {
          return s = l, t;
        }, t;
      }, o.set = function(t) {
        var e = new xe();
        if (t) for (var n = 0, r = t.length; n < r; ++n) e.add(t[n]);
        return e;
      };
      function xe() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      J(xe, {
        has: zt,
        add: function(t) {
          return this._[Pt(t += "")] = !0, t;
        },
        remove: Dt,
        values: Bt,
        size: ge,
        empty: Ne,
        forEach: function(t) {
          for (var e in this._) t.call(this, Vt(e));
        }
      }), o.behavior = {};
      function Kt(t) {
        return t;
      }
      o.rebind = function(t, e) {
        for (var n = 1, r = arguments.length, s; ++n < r; ) t[s = arguments[n]] = wt(t, e, e[s]);
        return t;
      };
      function wt(t, e, n) {
        return function() {
          var r = n.apply(e, arguments);
          return r === e ? t : r;
        };
      }
      function xt(t, e) {
        if (e in t) return e;
        e = e.charAt(0).toUpperCase() + e.slice(1);
        for (var n = 0, r = Ut.length; n < r; ++n) {
          var s = Ut[n] + e;
          if (s in t) return s;
        }
      }
      var Ut = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function Et() {
      }
      o.dispatch = function() {
        for (var t = new pt(), e = -1, n = arguments.length; ++e < n; ) t[arguments[e]] = jt(t);
        return t;
      };
      function pt() {
      }
      pt.prototype.on = function(t, e) {
        var n = t.indexOf("."), r = "";
        if (n >= 0 && (r = t.slice(n + 1), t = t.slice(0, n)), t) return arguments.length < 2 ? this[t].on(r) : this[t].on(r, e);
        if (arguments.length === 2) {
          if (e == null) for (t in this)
            this.hasOwnProperty(t) && this[t].on(r, null);
          return this;
        }
      };
      function jt(t) {
        var e = [], n = new dt();
        function r() {
          for (var s = e, a = -1, u = s.length, l; ++a < u; ) (l = s[a].on) && l.apply(this, arguments);
          return t;
        }
        return r.on = function(s, a) {
          var u = n.get(s), l;
          return arguments.length < 2 ? u && u.on : (u && (u.on = null, e = e.slice(0, l = e.indexOf(u)).concat(e.slice(l + 1)), n.remove(s)), a && e.push(n.set(s, {
            on: a
          })), t);
        }, r;
      }
      o.event = null;
      function ne() {
        o.event.preventDefault();
      }
      function ve() {
        for (var t = o.event, e; e = t.sourceEvent; ) t = e;
        return t;
      }
      function Fe(t) {
        for (var e = new pt(), n = 0, r = arguments.length; ++n < r; ) e[arguments[n]] = jt(e);
        return e.of = function(s, a) {
          return function(u) {
            try {
              var l = u.sourceEvent = o.event;
              u.target = t, o.event = u, e[u.type].apply(s, a);
            } finally {
              o.event = l;
            }
          };
        }, e;
      }
      o.requote = function(t) {
        return t.replace(zn, "\\$&");
      };
      var zn = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, fn = {}.__proto__ ? function(t, e) {
        t.__proto__ = e;
      } : function(t, e) {
        for (var n in e) t[n] = e[n];
      };
      function Ce(t) {
        return fn(t, Lt), t;
      }
      var dn = function(t, e) {
        return e.querySelector(t);
      }, en = function(t, e) {
        return e.querySelectorAll(t);
      }, nn = function(t, e) {
        var n = t.matches || t[xt(t, "matchesSelector")];
        return nn = function(r, s) {
          return n.call(r, s);
        }, nn(t, e);
      };
      typeof Sizzle == "function" && (dn = function(t, e) {
        return Sizzle(t, e)[0] || null;
      }, en = Sizzle, nn = Sizzle.matchesSelector), o.selection = function() {
        return o.select(b.documentElement);
      };
      var Lt = o.selection.prototype = [];
      Lt.select = function(t) {
        var e = [], n, r, s, a;
        t = Be(t);
        for (var u = -1, l = this.length; ++u < l; ) {
          e.push(n = []), n.parentNode = (s = this[u]).parentNode;
          for (var c = -1, d = s.length; ++c < d; )
            (a = s[c]) ? (n.push(r = t.call(a, a.__data__, c, u)), r && "__data__" in a && (r.__data__ = a.__data__)) : n.push(null);
        }
        return Ce(e);
      };
      function Be(t) {
        return typeof t == "function" ? t : function() {
          return dn(t, this);
        };
      }
      Lt.selectAll = function(t) {
        var e = [], n, r;
        t = rn(t);
        for (var s = -1, a = this.length; ++s < a; )
          for (var u = this[s], l = -1, c = u.length; ++l < c; )
            (r = u[l]) && (e.push(n = p(t.call(r, r.__data__, l, s))), n.parentNode = r);
        return Ce(e);
      };
      function rn(t) {
        return typeof t == "function" ? t : function() {
          return en(t, this);
        };
      }
      var ut = "http://www.w3.org/1999/xhtml", at = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: ut,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      o.ns = {
        prefix: at,
        qualify: function(t) {
          var e = t.indexOf(":"), n = t;
          return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), at.hasOwnProperty(n) ? {
            space: at[n],
            local: t
          } : t;
        }
      }, Lt.attr = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node();
            return t = o.ns.qualify(t), t.local ? n.getAttributeNS(t.space, t.local) : n.getAttribute(t);
          }
          for (e in t) this.each(Tt(e, t[e]));
          return this;
        }
        return this.each(Tt(t, e));
      };
      function Tt(t, e) {
        t = o.ns.qualify(t);
        function n() {
          this.removeAttribute(t);
        }
        function r() {
          this.removeAttributeNS(t.space, t.local);
        }
        function s() {
          this.setAttribute(t, e);
        }
        function a() {
          this.setAttributeNS(t.space, t.local, e);
        }
        function u() {
          var c = e.apply(this, arguments);
          c == null ? this.removeAttribute(t) : this.setAttribute(t, c);
        }
        function l() {
          var c = e.apply(this, arguments);
          c == null ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, c);
        }
        return e == null ? t.local ? r : n : typeof e == "function" ? t.local ? l : u : t.local ? a : s;
      }
      function Ft(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      Lt.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node(), r = (t = A(t)).length, s = -1;
            if (e = n.classList) {
              for (; ++s < r; ) if (!e.contains(t[s])) return !1;
            } else
              for (e = n.getAttribute("class"); ++s < r; ) if (!L(t[s]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(Y(e, t[e]));
          return this;
        }
        return this.each(Y(t, e));
      };
      function L(t) {
        return new RegExp("(?:^|\\s+)" + o.requote(t) + "(?:\\s+|$)", "g");
      }
      function A(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function Y(t, e) {
        t = A(t).map(vt);
        var n = t.length;
        function r() {
          for (var a = -1; ++a < n; ) t[a](this, e);
        }
        function s() {
          for (var a = -1, u = e.apply(this, arguments); ++a < n; ) t[a](this, u);
        }
        return typeof e == "function" ? s : r;
      }
      function vt(t) {
        var e = L(t);
        return function(n, r) {
          if (s = n.classList) return r ? s.add(t) : s.remove(t);
          var s = n.getAttribute("class") || "";
          r ? (e.lastIndex = 0, e.test(s) || n.setAttribute("class", Ft(s + " " + t))) : n.setAttribute("class", Ft(s.replace(e, " ")));
        };
      }
      Lt.style = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = "");
            for (n in t) this.each(Ot(n, t[n], e));
            return this;
          }
          if (r < 2) {
            var s = this.node();
            return C(s).getComputedStyle(s, null).getPropertyValue(t);
          }
          n = "";
        }
        return this.each(Ot(t, e, n));
      };
      function Ot(t, e, n) {
        function r() {
          this.style.removeProperty(t);
        }
        function s() {
          this.style.setProperty(t, e, n);
        }
        function a() {
          var u = e.apply(this, arguments);
          u == null ? this.style.removeProperty(t) : this.style.setProperty(t, u, n);
        }
        return e == null ? r : typeof e == "function" ? a : s;
      }
      Lt.property = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (e in t) this.each(Zt(e, t[e]));
          return this;
        }
        return this.each(Zt(t, e));
      };
      function Zt(t, e) {
        function n() {
          delete this[t];
        }
        function r() {
          this[t] = e;
        }
        function s() {
          var a = e.apply(this, arguments);
          a == null ? delete this[t] : this[t] = a;
        }
        return e == null ? n : typeof e == "function" ? s : r;
      }
      Lt.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.textContent = e ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, Lt.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.innerHTML = e ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, Lt.append = function(t) {
        return t = ce(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function ce(t) {
        function e() {
          var r = this.ownerDocument, s = this.namespaceURI;
          return s === ut && r.documentElement.namespaceURI === ut ? r.createElement(t) : r.createElementNS(s, t);
        }
        function n() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = o.ns.qualify(t)).local ? n : e;
      }
      Lt.insert = function(t, e) {
        return t = ce(t), e = Be(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, Lt.remove = function() {
        return this.each(ee);
      };
      function ee() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      Lt.data = function(t, e) {
        var n = -1, r = this.length, s, a;
        if (!arguments.length) {
          for (t = new Array(r = (s = this[0]).length); ++n < r; )
            (a = s[n]) && (t[n] = a.__data__);
          return t;
        }
        function u(h, g) {
          var m, w = h.length, M = g.length, v = Math.min(w, M), _ = new Array(M), S = new Array(M), T = new Array(w), x, k;
          if (e) {
            var I = new dt(), R = new Array(w), O;
            for (m = -1; ++m < w; )
              (x = h[m]) && (I.has(O = e.call(x, x.__data__, m)) ? T[m] = x : I.set(O, x), R[m] = O);
            for (m = -1; ++m < M; )
              (x = I.get(O = e.call(g, k = g[m], m))) ? x !== !0 && (_[m] = x, x.__data__ = k) : S[m] = H(k), I.set(O, !0);
            for (m = -1; ++m < w; )
              m in R && I.get(R[m]) !== !0 && (T[m] = h[m]);
          } else {
            for (m = -1; ++m < v; )
              x = h[m], k = g[m], x ? (x.__data__ = k, _[m] = x) : S[m] = H(k);
            for (; m < M; ++m)
              S[m] = H(g[m]);
            for (; m < w; ++m)
              T[m] = h[m];
          }
          S.update = _, S.parentNode = _.parentNode = T.parentNode = h.parentNode, l.push(S), c.push(_), d.push(T);
        }
        var l = Ye([]), c = Ce([]), d = Ce([]);
        if (typeof t == "function")
          for (; ++n < r; )
            u(s = this[n], t.call(s, s.parentNode.__data__, n));
        else
          for (; ++n < r; )
            u(s = this[n], t);
        return c.enter = function() {
          return l;
        }, c.exit = function() {
          return d;
        }, c;
      };
      function H(t) {
        return {
          __data__: t
        };
      }
      Lt.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, Lt.filter = function(t) {
        var e = [], n, r, s;
        typeof t != "function" && (t = st(t));
        for (var a = 0, u = this.length; a < u; a++) {
          e.push(n = []), n.parentNode = (r = this[a]).parentNode;
          for (var l = 0, c = r.length; l < c; l++)
            (s = r[l]) && t.call(s, s.__data__, l, a) && n.push(s);
        }
        return Ce(e);
      };
      function st(t) {
        return function() {
          return nn(this, t);
        };
      }
      Lt.order = function() {
        for (var t = -1, e = this.length; ++t < e; )
          for (var n = this[t], r = n.length - 1, s = n[r], a; --r >= 0; )
            (a = n[r]) && (s && s !== a.nextSibling && s.parentNode.insertBefore(a, s), s = a);
        return this;
      }, Lt.sort = function(t) {
        t = ue.apply(this, arguments);
        for (var e = -1, n = this.length; ++e < n; ) this[e].sort(t);
        return this.order();
      };
      function ue(t) {
        return arguments.length || (t = B), function(e, n) {
          return e && n ? t(e.__data__, n.__data__) : !e - !n;
        };
      }
      Lt.each = function(t) {
        return Qt(this, function(e, n, r) {
          t.call(e, e.__data__, n, r);
        });
      };
      function Qt(t, e) {
        for (var n = 0, r = t.length; n < r; n++)
          for (var s = t[n], a = 0, u = s.length, l; a < u; a++)
            (l = s[a]) && e(l, a, n);
        return t;
      }
      Lt.call = function(t) {
        var e = p(arguments);
        return t.apply(e[0] = this, e), this;
      }, Lt.empty = function() {
        return !this.node();
      }, Lt.node = function() {
        for (var t = 0, e = this.length; t < e; t++)
          for (var n = this[t], r = 0, s = n.length; r < s; r++) {
            var a = n[r];
            if (a) return a;
          }
        return null;
      }, Lt.size = function() {
        var t = 0;
        return Qt(this, function() {
          ++t;
        }), t;
      };
      function Ye(t) {
        return fn(t, Ge), t;
      }
      var Ge = [];
      o.selection.enter = Ye, o.selection.enter.prototype = Ge, Ge.append = Lt.append, Ge.empty = Lt.empty, Ge.node = Lt.node, Ge.call = Lt.call, Ge.size = Lt.size, Ge.select = function(t) {
        for (var e = [], n, r, s, a, u, l = -1, c = this.length; ++l < c; ) {
          s = (a = this[l]).update, e.push(n = []), n.parentNode = a.parentNode;
          for (var d = -1, h = a.length; ++d < h; )
            (u = a[d]) ? (n.push(s[d] = r = t.call(a.parentNode, u.__data__, d, l)), r.__data__ = u.__data__) : n.push(null);
        }
        return Ce(e);
      }, Ge.insert = function(t, e) {
        return arguments.length < 2 && (e = Cn(this)), Lt.insert.call(this, t, e);
      };
      function Cn(t) {
        var e, n;
        return function(r, s, a) {
          var u = t[a].update, l = u.length, c;
          for (a != n && (n = a, e = 0), s >= e && (e = s + 1); !(c = u[e]) && ++e < l; ) ;
          return c;
        };
      }
      o.select = function(t) {
        var e;
        return typeof t == "string" ? (e = [dn(t, b)], e.parentNode = b.documentElement) : (e = [t], e.parentNode = y(t)), Ce([e]);
      }, o.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = p(en(t, b)), e.parentNode = b.documentElement) : (e = p(t), e.parentNode = null), Ce([e]);
      }, Lt.on = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = !1);
            for (n in t) this.each(qr(n, t[n], e));
            return this;
          }
          if (r < 2) return (r = this.node()["__on" + t]) && r._;
          n = !1;
        }
        return this.each(qr(t, e, n));
      };
      function qr(t, e, n) {
        var r = "__on" + t, s = t.indexOf("."), a = mo;
        s > 0 && (t = t.slice(0, s));
        var u = Wr.get(t);
        u && (t = u, a = jf);
        function l() {
          var h = this[r];
          h && (this.removeEventListener(t, h, h.$), delete this[r]);
        }
        function c() {
          var h = a(e, p(arguments));
          l.call(this), this.addEventListener(t, this[r] = h, h.$ = n), h._ = e;
        }
        function d() {
          var h = new RegExp("^__on([^.]+)" + o.requote(t) + "$"), g;
          for (var m in this)
            if (g = m.match(h)) {
              var w = this[m];
              this.removeEventListener(g[1], w, w.$), delete this[m];
            }
        }
        return s ? e ? c : l : e ? Et : d;
      }
      var Wr = o.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      b && Wr.forEach(function(t) {
        "on" + t in b && Wr.remove(t);
      });
      function mo(t, e) {
        return function(n) {
          var r = o.event;
          o.event = n, e[0] = this.__data__;
          try {
            t.apply(this, e);
          } finally {
            o.event = r;
          }
        };
      }
      function jf(t, e) {
        var n = mo(t, e);
        return function(r) {
          var s = this, a = r.relatedTarget;
          (!a || a !== s && !(a.compareDocumentPosition(s) & 8)) && n.call(s, r);
        };
      }
      var Dn, Uf = 0;
      function Hr(t) {
        var e = ".dragsuppress-" + ++Uf, n = "click" + e, r = o.select(C(t)).on("touchmove" + e, ne).on("dragstart" + e, ne).on("selectstart" + e, ne);
        if (Dn == null && (Dn = "onselectstart" in t ? !1 : xt(t.style, "userSelect")), Dn) {
          var s = y(t).style, a = s[Dn];
          s[Dn] = "none";
        }
        return function(u) {
          if (r.on(e, null), Dn && (s[Dn] = a), u) {
            var l = function() {
              r.on(n, null);
            };
            r.on(n, function() {
              ne(), l();
            }, !0), setTimeout(l, 0);
          }
        };
      }
      o.mouse = function(t) {
        return vo(t, ve());
      };
      var bo = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function vo(t, e) {
        e.changedTouches && (e = e.changedTouches[0]);
        var n = t.ownerSVGElement || t;
        if (n.createSVGPoint) {
          var r = n.createSVGPoint();
          if (bo < 0) {
            var s = C(t);
            if (s.scrollX || s.scrollY) {
              n = o.select("body").append("svg").style({
                position: "absolute",
                top: 0,
                left: 0,
                margin: 0,
                padding: 0,
                border: "none"
              }, "important");
              var a = n[0][0].getScreenCTM();
              bo = !(a.f || a.e), n.remove();
            }
          }
          return bo ? (r.x = e.pageX, r.y = e.pageY) : (r.x = e.clientX, r.y = e.clientY), r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
        }
        var u = t.getBoundingClientRect();
        return [e.clientX - u.left - t.clientLeft, e.clientY - u.top - t.clientTop];
      }
      o.touch = function(t, e, n) {
        if (arguments.length < 3 && (n = e, e = ve().changedTouches), e) {
          for (var r = 0, s = e.length, a; r < s; ++r)
            if ((a = e[r]).identifier === n)
              return vo(t, a);
        }
      }, o.behavior.drag = function() {
        var t = Fe(s, "drag", "dragstart", "dragend"), e = null, n = a(Et, o.mouse, C, "mousemove", "mouseup"), r = a(Vf, o.touch, Kt, "touchmove", "touchend");
        function s() {
          this.on("mousedown.drag", n).on("touchstart.drag", r);
        }
        function a(u, l, c, d, h) {
          return function() {
            var g = this, m = o.event.target.correspondingElement || o.event.target, w = g.parentNode, M = t.of(g, arguments), v = 0, _ = u(), S = ".drag" + (_ == null ? "" : "-" + _), T, x = o.select(c(m)).on(d + S, R).on(h + S, O), k = Hr(m), I = l(w, _);
            e ? (T = e.apply(g, arguments), T = [T.x - I[0], T.y - I[1]]) : T = [0, 0], M({
              type: "dragstart"
            });
            function R() {
              var F = l(w, _), G, X;
              F && (G = F[0] - I[0], X = F[1] - I[1], v |= G | X, I = F, M({
                type: "drag",
                x: F[0] + T[0],
                y: F[1] + T[1],
                dx: G,
                dy: X
              }));
            }
            function O() {
              l(w, _) && (x.on(d + S, null).on(h + S, null), k(v), M({
                type: "dragend"
              }));
            }
          };
        }
        return s.origin = function(u) {
          return arguments.length ? (e = u, s) : e;
        }, o.rebind(s, t, "on");
      };
      function Vf() {
        return o.event.changedTouches[0].identifier;
      }
      o.touches = function(t, e) {
        return arguments.length < 2 && (e = ve().touches), e ? p(e).map(function(n) {
          var r = vo(t, n);
          return r.identifier = n.identifier, r;
        }) : [];
      };
      var ct = 1e-6, Xr = ct * ct, Nt = Math.PI, Oe = 2 * Nt, $f = Oe - ct, re = Nt / 2, Mt = Nt / 180, Jt = 180 / Nt;
      function Sa(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function yo(t, e, n) {
        return (e[0] - t[0]) * (n[1] - t[1]) - (e[1] - t[1]) * (n[0] - t[0]);
      }
      function xa(t) {
        return t > 1 ? 0 : t < -1 ? Nt : Math.acos(t);
      }
      function En(t) {
        return t > 1 ? re : t < -1 ? -re : Math.asin(t);
      }
      function Bf(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function Ca(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function Yf(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function Ea(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var Sr = Math.SQRT2, _o = 2, ka = 4;
      o.interpolateZoom = function(t, e) {
        var n = t[0], r = t[1], s = t[2], a = e[0], u = e[1], l = e[2], c = a - n, d = u - r, h = c * c + d * d, g, m;
        if (h < Xr)
          m = Math.log(l / s) / Sr, g = function(T) {
            return [n + T * c, r + T * d, s * Math.exp(Sr * T * m)];
          };
        else {
          var w = Math.sqrt(h), M = (l * l - s * s + ka * h) / (2 * s * _o * w), v = (l * l - s * s - ka * h) / (2 * l * _o * w), _ = Math.log(Math.sqrt(M * M + 1) - M), S = Math.log(Math.sqrt(v * v + 1) - v);
          m = (S - _) / Sr, g = function(T) {
            var x = T * m, k = Ca(_), I = s / (_o * w) * (k * Yf(Sr * x + _) - Bf(_));
            return [n + I * c, r + I * d, s * k / Ca(Sr * x + _)];
          };
        }
        return g.duration = m * 1e3, g;
      }, o.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, r, s = [960, 500], a = Ma, u = 250, l = 0, c = "mousedown.zoom", d = "mousemove.zoom", h = "mouseup.zoom", g, m = "touchstart.zoom", w, M = Fe(x, "zoomstart", "zoom", "zoomend"), v, _, S, T;
        wo || (wo = "onwheel" in b ? (Kr = function() {
          return -o.event.deltaY * (o.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in b ? (Kr = function() {
          return o.event.wheelDelta;
        }, "mousewheel") : (Kr = function() {
          return -o.event.detail;
        }, "MozMousePixelScroll"));
        function x($) {
          $.on(c, rt).on(wo + ".zoom", W).on("dblclick.zoom", Z).on(m, V);
        }
        x.event = function($) {
          $.each(function() {
            var Q = M.of(this, arguments), gt = t;
            Hn ? o.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, X(Q);
            }).tween("zoom:zoom", function() {
              var Ct = s[0], At = s[1], $t = n ? n[0] : Ct / 2, qt = n ? n[1] : At / 2, we = o.interpolateZoom([($t - t.x) / t.k, (qt - t.y) / t.k, Ct / t.k], [($t - gt.x) / gt.k, (qt - gt.y) / gt.k, Ct / gt.k]);
              return function(ke) {
                var Se = we(ke), Pe = Ct / Se[2];
                this.__chart__ = t = {
                  x: $t - Se[0] * Pe,
                  y: qt - Se[1] * Pe,
                  k: Pe
                }, lt(Q);
              };
            }).each("interrupt.zoom", function() {
              et(Q);
            }).each("end.zoom", function() {
              et(Q);
            }) : (this.__chart__ = t, X(Q), lt(Q), et(Q));
          });
        }, x.translate = function($) {
          return arguments.length ? (t = {
            x: +$[0],
            y: +$[1],
            k: t.k
          }, G(), x) : [t.x, t.y];
        }, x.scale = function($) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, R(+$), G(), x) : t.k;
        }, x.scaleExtent = function($) {
          return arguments.length ? (a = $ == null ? Ma : [+$[0], +$[1]], x) : a;
        }, x.center = function($) {
          return arguments.length ? (r = $ && [+$[0], +$[1]], x) : r;
        }, x.size = function($) {
          return arguments.length ? (s = $ && [+$[0], +$[1]], x) : s;
        }, x.duration = function($) {
          return arguments.length ? (u = +$, x) : u;
        }, x.x = function($) {
          return arguments.length ? (_ = $, v = $.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, x) : _;
        }, x.y = function($) {
          return arguments.length ? (T = $, S = $.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, x) : T;
        };
        function k($) {
          return [($[0] - t.x) / t.k, ($[1] - t.y) / t.k];
        }
        function I($) {
          return [$[0] * t.k + t.x, $[1] * t.k + t.y];
        }
        function R($) {
          t.k = Math.max(a[0], Math.min(a[1], $));
        }
        function O($, Q) {
          Q = I(Q), t.x += $[0] - Q[0], t.y += $[1] - Q[1];
        }
        function F($, Q, gt, Ct) {
          $.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, R(Math.pow(2, Ct)), O(n = Q, gt), $ = o.select($), u > 0 && ($ = $.transition().duration(u)), $.call(x.event);
        }
        function G() {
          _ && _.domain(v.range().map(function($) {
            return ($ - t.x) / t.k;
          }).map(v.invert)), T && T.domain(S.range().map(function($) {
            return ($ - t.y) / t.k;
          }).map(S.invert));
        }
        function X($) {
          l++ || $({
            type: "zoomstart"
          });
        }
        function lt($) {
          G(), $({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function et($) {
          --l || ($({
            type: "zoomend"
          }), n = null);
        }
        function rt() {
          var $ = this, Q = M.of($, arguments), gt = 0, Ct = o.select(C($)).on(d, qt).on(h, we), At = k(o.mouse($)), $t = Hr($);
          Vi.call($), X(Q);
          function qt() {
            gt = 1, O(o.mouse($), At), lt(Q);
          }
          function we() {
            Ct.on(d, null).on(h, null), $t(gt), et(Q);
          }
        }
        function V() {
          var $ = this, Q = M.of($, arguments), gt = {}, Ct = 0, At, $t = ".zoom-" + o.event.changedTouches[0].identifier, qt = "touchmove" + $t, we = "touchend" + $t, ke = [], Se = o.select($), Pe = Hr($);
          Le(), X(Q), Se.on(c, null).on(m, Le);
          function _e() {
            var Qe = o.touches($);
            return At = t.k, Qe.forEach(function(me) {
              me.identifier in gt && (gt[me.identifier] = k(me));
            }), Qe;
          }
          function Le() {
            var Qe = o.event.target;
            o.select(Qe).on(qt, Kn).on(we, Lp), ke.push(Qe);
            for (var me = o.event.changedTouches, Ue = 0, ln = me.length; Ue < ln; ++Ue)
              gt[me[Ue].identifier] = null;
            var Ve = _e(), br = Date.now();
            if (Ve.length === 1) {
              if (br - w < 500) {
                var Qn = Ve[0];
                F($, Qn, gt[Qn.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), ne();
              }
              w = br;
            } else if (Ve.length > 1) {
              var Qn = Ve[0], Ln = Ve[1], Gi = Qn[0] - Ln[0], ju = Qn[1] - Ln[1];
              Ct = Gi * Gi + ju * ju;
            }
          }
          function Kn() {
            var Qe = o.touches($), me, Ue, ln, Ve;
            Vi.call($);
            for (var br = 0, Qn = Qe.length; br < Qn; ++br, Ve = null)
              if (ln = Qe[br], Ve = gt[ln.identifier]) {
                if (Ue) break;
                me = ln, Ue = Ve;
              }
            if (Ve) {
              var Ln = (Ln = ln[0] - me[0]) * Ln + (Ln = ln[1] - me[1]) * Ln, Gi = Ct && Math.sqrt(Ln / Ct);
              me = [(me[0] + ln[0]) / 2, (me[1] + ln[1]) / 2], Ue = [(Ue[0] + Ve[0]) / 2, (Ue[1] + Ve[1]) / 2], R(Gi * At);
            }
            w = null, O(me, Ue), lt(Q);
          }
          function Lp() {
            if (o.event.touches.length) {
              for (var Qe = o.event.changedTouches, me = 0, Ue = Qe.length; me < Ue; ++me)
                delete gt[Qe[me].identifier];
              for (var ln in gt)
                return void _e();
            }
            o.selectAll(ke).on($t, null), Se.on(c, rt).on(m, V), Pe(), et(Q);
          }
        }
        function W() {
          var $ = M.of(this, arguments);
          g ? clearTimeout(g) : (Vi.call(this), e = k(n = r || o.mouse(this)), X($)), g = setTimeout(function() {
            g = null, et($);
          }, 50), ne(), R(Math.pow(2, Kr() * 2e-3) * t.k), O(n, e), lt($);
        }
        function Z() {
          var $ = o.mouse(this), Q = Math.log(t.k) / Math.LN2;
          F(this, $, k($), o.event.shiftKey ? Math.ceil(Q) - 1 : Math.floor(Q) + 1);
        }
        return o.rebind(x, M, "on");
      };
      var Ma = [0, 1 / 0], Kr, wo;
      o.color = jn;
      function jn() {
      }
      jn.prototype.toString = function() {
        return this.rgb() + "";
      }, o.hsl = on;
      function on(t, e, n) {
        return this instanceof on ? (this.h = +t, this.s = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof on ? new on(t.h, t.s, t.l) : Oa("" + t, Ra, on) : new on(t, e, n);
      }
      var So = on.prototype = new jn();
      So.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new on(this.h, this.s, this.l / t);
      }, So.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new on(this.h, this.s, t * this.l);
      }, So.rgb = function() {
        return xo(this.h, this.s, this.l);
      };
      function xo(t, e, n) {
        var r, s;
        t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, e = isNaN(e) || e < 0 ? 0 : e > 1 ? 1 : e, n = n < 0 ? 0 : n > 1 ? 1 : n, s = n <= 0.5 ? n * (1 + e) : n + e - n * e, r = 2 * n - s;
        function a(l) {
          return l > 360 ? l -= 360 : l < 0 && (l += 360), l < 60 ? r + (s - r) * l / 60 : l < 180 ? s : l < 240 ? r + (s - r) * (240 - l) / 60 : r;
        }
        function u(l) {
          return Math.round(a(l) * 255);
        }
        return new Ae(u(t + 120), u(t), u(t - 120));
      }
      o.hcl = qe;
      function qe(t, e, n) {
        return this instanceof qe ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof qe ? new qe(t.h, t.c, t.l) : t instanceof We ? La(t.l, t.a, t.b) : La((t = Ia((t = o.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new qe(t, e, n);
      }
      var Co = qe.prototype = new jn();
      Co.brighter = function(t) {
        return new qe(this.h, this.c, Math.min(100, this.l + Qr * (arguments.length ? t : 1)));
      }, Co.darker = function(t) {
        return new qe(this.h, this.c, Math.max(0, this.l - Qr * (arguments.length ? t : 1)));
      }, Co.rgb = function() {
        return Eo(this.h, this.c, this.l).rgb();
      };
      function Eo(t, e, n) {
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new We(n, Math.cos(t *= Mt) * e, Math.sin(t) * e);
      }
      o.lab = We;
      function We(t, e, n) {
        return this instanceof We ? (this.l = +t, this.a = +e, void (this.b = +n)) : arguments.length < 2 ? t instanceof We ? new We(t.l, t.a, t.b) : t instanceof qe ? Eo(t.h, t.c, t.l) : Ia((t = Ae(t)).r, t.g, t.b) : new We(t, e, n);
      }
      var Qr = 18, Ta = 0.95047, Na = 1, Aa = 1.08883, ko = We.prototype = new jn();
      ko.brighter = function(t) {
        return new We(Math.min(100, this.l + Qr * (arguments.length ? t : 1)), this.a, this.b);
      }, ko.darker = function(t) {
        return new We(Math.max(0, this.l - Qr * (arguments.length ? t : 1)), this.a, this.b);
      }, ko.rgb = function() {
        return Pa(this.l, this.a, this.b);
      };
      function Pa(t, e, n) {
        var r = (t + 16) / 116, s = r + e / 500, a = r - n / 200;
        return s = Mo(s) * Ta, r = Mo(r) * Na, a = Mo(a) * Aa, new Ae(No(3.2404542 * s - 1.5371385 * r - 0.4985314 * a), No(-0.969266 * s + 1.8760108 * r + 0.041556 * a), No(0.0556434 * s - 0.2040259 * r + 1.0572252 * a));
      }
      function La(t, e, n) {
        return t > 0 ? new qe(Math.atan2(n, e) * Jt, Math.sqrt(e * e + n * n), t) : new qe(NaN, NaN, t);
      }
      function Mo(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function To(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function No(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      o.rgb = Ae;
      function Ae(t, e, n) {
        return this instanceof Ae ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~n)) : arguments.length < 2 ? t instanceof Ae ? new Ae(t.r, t.g, t.b) : Oa("" + t, Ae, xo) : new Ae(t, e, n);
      }
      function Fa(t) {
        return new Ae(t >> 16, t >> 8 & 255, t & 255);
      }
      function Zr(t) {
        return Fa(t) + "";
      }
      var Jr = Ae.prototype = new jn();
      Jr.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, n = this.g, r = this.b, s = 30;
        return !e && !n && !r ? new Ae(s, s, s) : (e && e < s && (e = s), n && n < s && (n = s), r && r < s && (r = s), new Ae(Math.min(255, e / t), Math.min(255, n / t), Math.min(255, r / t)));
      }, Jr.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Ae(t * this.r, t * this.g, t * this.b);
      }, Jr.hsl = function() {
        return Ra(this.r, this.g, this.b);
      }, Jr.toString = function() {
        return "#" + ir(this.r) + ir(this.g) + ir(this.b);
      };
      function ir(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function Oa(t, e, n) {
        var r = 0, s = 0, a = 0, u, l, c;
        if (u = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), u)
          switch (l = u[2].split(","), u[1]) {
            case "hsl":
              return n(parseFloat(l[0]), parseFloat(l[1]) / 100, parseFloat(l[2]) / 100);
            case "rgb":
              return e(Po(l[0]), Po(l[1]), Po(l[2]));
          }
        return (c = ti.get(t)) ? e(c.r, c.g, c.b) : (t != null && t.charAt(0) === "#" && !isNaN(c = parseInt(t.slice(1), 16)) && (t.length === 4 ? (r = (c & 3840) >> 4, r = r >> 4 | r, s = c & 240, s = s >> 4 | s, a = c & 15, a = a << 4 | a) : t.length === 7 && (r = (c & 16711680) >> 16, s = (c & 65280) >> 8, a = c & 255)), e(r, s, a));
      }
      function Ra(t, e, n) {
        var r = Math.min(t /= 255, e /= 255, n /= 255), s = Math.max(t, e, n), a = s - r, u, l, c = (s + r) / 2;
        return a ? (l = c < 0.5 ? a / (s + r) : a / (2 - s - r), t == s ? u = (e - n) / a + (e < n ? 6 : 0) : e == s ? u = (n - t) / a + 2 : u = (t - e) / a + 4, u *= 60) : (u = NaN, l = c > 0 && c < 1 ? 0 : u), new on(u, l, c);
      }
      function Ia(t, e, n) {
        t = Ao(t), e = Ao(e), n = Ao(n);
        var r = To((0.4124564 * t + 0.3575761 * e + 0.1804375 * n) / Ta), s = To((0.2126729 * t + 0.7151522 * e + 0.072175 * n) / Na), a = To((0.0193339 * t + 0.119192 * e + 0.9503041 * n) / Aa);
        return We(116 * s - 16, 500 * (r - s), 200 * (s - a));
      }
      function Ao(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function Po(t) {
        var e = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(e * 2.55) : e;
      }
      var ti = o.map({
        aliceblue: 15792383,
        antiquewhite: 16444375,
        aqua: 65535,
        aquamarine: 8388564,
        azure: 15794175,
        beige: 16119260,
        bisque: 16770244,
        black: 0,
        blanchedalmond: 16772045,
        blue: 255,
        blueviolet: 9055202,
        brown: 10824234,
        burlywood: 14596231,
        cadetblue: 6266528,
        chartreuse: 8388352,
        chocolate: 13789470,
        coral: 16744272,
        cornflowerblue: 6591981,
        cornsilk: 16775388,
        crimson: 14423100,
        cyan: 65535,
        darkblue: 139,
        darkcyan: 35723,
        darkgoldenrod: 12092939,
        darkgray: 11119017,
        darkgreen: 25600,
        darkgrey: 11119017,
        darkkhaki: 12433259,
        darkmagenta: 9109643,
        darkolivegreen: 5597999,
        darkorange: 16747520,
        darkorchid: 10040012,
        darkred: 9109504,
        darksalmon: 15308410,
        darkseagreen: 9419919,
        darkslateblue: 4734347,
        darkslategray: 3100495,
        darkslategrey: 3100495,
        darkturquoise: 52945,
        darkviolet: 9699539,
        deeppink: 16716947,
        deepskyblue: 49151,
        dimgray: 6908265,
        dimgrey: 6908265,
        dodgerblue: 2003199,
        firebrick: 11674146,
        floralwhite: 16775920,
        forestgreen: 2263842,
        fuchsia: 16711935,
        gainsboro: 14474460,
        ghostwhite: 16316671,
        gold: 16766720,
        goldenrod: 14329120,
        gray: 8421504,
        green: 32768,
        greenyellow: 11403055,
        grey: 8421504,
        honeydew: 15794160,
        hotpink: 16738740,
        indianred: 13458524,
        indigo: 4915330,
        ivory: 16777200,
        khaki: 15787660,
        lavender: 15132410,
        lavenderblush: 16773365,
        lawngreen: 8190976,
        lemonchiffon: 16775885,
        lightblue: 11393254,
        lightcoral: 15761536,
        lightcyan: 14745599,
        lightgoldenrodyellow: 16448210,
        lightgray: 13882323,
        lightgreen: 9498256,
        lightgrey: 13882323,
        lightpink: 16758465,
        lightsalmon: 16752762,
        lightseagreen: 2142890,
        lightskyblue: 8900346,
        lightslategray: 7833753,
        lightslategrey: 7833753,
        lightsteelblue: 11584734,
        lightyellow: 16777184,
        lime: 65280,
        limegreen: 3329330,
        linen: 16445670,
        magenta: 16711935,
        maroon: 8388608,
        mediumaquamarine: 6737322,
        mediumblue: 205,
        mediumorchid: 12211667,
        mediumpurple: 9662683,
        mediumseagreen: 3978097,
        mediumslateblue: 8087790,
        mediumspringgreen: 64154,
        mediumturquoise: 4772300,
        mediumvioletred: 13047173,
        midnightblue: 1644912,
        mintcream: 16121850,
        mistyrose: 16770273,
        moccasin: 16770229,
        navajowhite: 16768685,
        navy: 128,
        oldlace: 16643558,
        olive: 8421376,
        olivedrab: 7048739,
        orange: 16753920,
        orangered: 16729344,
        orchid: 14315734,
        palegoldenrod: 15657130,
        palegreen: 10025880,
        paleturquoise: 11529966,
        palevioletred: 14381203,
        papayawhip: 16773077,
        peachpuff: 16767673,
        peru: 13468991,
        pink: 16761035,
        plum: 14524637,
        powderblue: 11591910,
        purple: 8388736,
        rebeccapurple: 6697881,
        red: 16711680,
        rosybrown: 12357519,
        royalblue: 4286945,
        saddlebrown: 9127187,
        salmon: 16416882,
        sandybrown: 16032864,
        seagreen: 3050327,
        seashell: 16774638,
        sienna: 10506797,
        silver: 12632256,
        skyblue: 8900331,
        slateblue: 6970061,
        slategray: 7372944,
        slategrey: 7372944,
        snow: 16775930,
        springgreen: 65407,
        steelblue: 4620980,
        tan: 13808780,
        teal: 32896,
        thistle: 14204888,
        tomato: 16737095,
        turquoise: 4251856,
        violet: 15631086,
        wheat: 16113331,
        white: 16777215,
        whitesmoke: 16119285,
        yellow: 16776960,
        yellowgreen: 10145074
      });
      ti.forEach(function(t, e) {
        ti.set(t, Fa(e));
      });
      function Gt(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      o.functor = Gt, o.xhr = Lo(Kt);
      function Lo(t) {
        return function(e, n, r) {
          return arguments.length === 2 && typeof n == "function" && (r = n, n = null), ei(e, n, t, r);
        };
      }
      function ei(t, e, n, r) {
        var s = {}, a = o.dispatch("beforesend", "progress", "load", "error"), u = {}, l = new XMLHttpRequest(), c = null;
        this.XDomainRequest && !("withCredentials" in l) && /^(http(s)?:)?\/\//.test(t) && (l = new XDomainRequest()), "onload" in l ? l.onload = l.onerror = d : l.onreadystatechange = function() {
          l.readyState > 3 && d();
        };
        function d() {
          var h = l.status, g;
          if (!h && qf(l) || h >= 200 && h < 300 || h === 304) {
            try {
              g = n.call(s, l);
            } catch (m) {
              a.error.call(s, m);
              return;
            }
            a.load.call(s, g);
          } else
            a.error.call(s, l);
        }
        return l.onprogress = function(h) {
          var g = o.event;
          o.event = h;
          try {
            a.progress.call(s, l);
          } finally {
            o.event = g;
          }
        }, s.header = function(h, g) {
          return h = (h + "").toLowerCase(), arguments.length < 2 ? u[h] : (g == null ? delete u[h] : u[h] = g + "", s);
        }, s.mimeType = function(h) {
          return arguments.length ? (e = h == null ? null : h + "", s) : e;
        }, s.responseType = function(h) {
          return arguments.length ? (c = h, s) : c;
        }, s.response = function(h) {
          return n = h, s;
        }, ["get", "post"].forEach(function(h) {
          s[h] = function() {
            return s.send.apply(s, [h].concat(p(arguments)));
          };
        }), s.send = function(h, g, m) {
          if (arguments.length === 2 && typeof g == "function" && (m = g, g = null), l.open(h, t, !0), e != null && !("accept" in u) && (u.accept = e + ",*/*"), l.setRequestHeader) for (var w in u) l.setRequestHeader(w, u[w]);
          return e != null && l.overrideMimeType && l.overrideMimeType(e), c != null && (l.responseType = c), m != null && s.on("error", m).on("load", function(M) {
            m(null, M);
          }), a.beforesend.call(s, l), l.send(g ?? null), s;
        }, s.abort = function() {
          return l.abort(), s;
        }, o.rebind(s, a, "on"), r == null ? s : s.get(Gf(r));
      }
      function Gf(t) {
        return t.length === 1 ? function(e, n) {
          t(e == null ? n : null);
        } : t;
      }
      function qf(t) {
        var e = t.responseType;
        return e && e !== "text" ? t.response : t.responseText;
      }
      o.dsv = function(t, e) {
        var n = new RegExp('["' + t + `
]`), r = t.charCodeAt(0);
        function s(d, h, g) {
          arguments.length < 3 && (g = h, h = null);
          var m = ei(d, e, h == null ? a : u(h), g);
          return m.row = function(w) {
            return arguments.length ? m.response((h = w) == null ? a : u(w)) : h;
          }, m;
        }
        function a(d) {
          return s.parse(d.responseText);
        }
        function u(d) {
          return function(h) {
            return s.parse(h.responseText, d);
          };
        }
        s.parse = function(d, h) {
          var g;
          return s.parseRows(d, function(m, w) {
            if (g) return g(m, w - 1);
            var M = new Function("d", "return {" + m.map(function(v, _) {
              return JSON.stringify(v) + ": d[" + _ + "]";
            }).join(",") + "}");
            g = h ? function(v, _) {
              return h(M(v), _);
            } : M;
          });
        }, s.parseRows = function(d, h) {
          var g = {}, m = {}, w = [], M = d.length, v = 0, _ = 0, S, T;
          function x() {
            if (v >= M) return m;
            if (T) return T = !1, g;
            var I = v;
            if (d.charCodeAt(I) === 34) {
              for (var R = I; R++ < M; )
                if (d.charCodeAt(R) === 34) {
                  if (d.charCodeAt(R + 1) !== 34) break;
                  ++R;
                }
              v = R + 2;
              var O = d.charCodeAt(R + 1);
              return O === 13 ? (T = !0, d.charCodeAt(R + 2) === 10 && ++v) : O === 10 && (T = !0), d.slice(I + 1, R).replace(/""/g, '"');
            }
            for (; v < M; ) {
              var O = d.charCodeAt(v++), F = 1;
              if (O === 10) T = !0;
              else if (O === 13)
                T = !0, d.charCodeAt(v) === 10 && (++v, ++F);
              else if (O !== r) continue;
              return d.slice(I, v - F);
            }
            return d.slice(I);
          }
          for (; (S = x()) !== m; ) {
            for (var k = []; S !== g && S !== m; )
              k.push(S), S = x();
            h && (k = h(k, _++)) == null || w.push(k);
          }
          return w;
        }, s.format = function(d) {
          if (Array.isArray(d[0])) return s.formatRows(d);
          var h = new xe(), g = [];
          return d.forEach(function(m) {
            for (var w in m)
              h.has(w) || g.push(h.add(w));
          }), [g.map(c).join(t)].concat(d.map(function(m) {
            return g.map(function(w) {
              return c(m[w]);
            }).join(t);
          })).join(`
`);
        }, s.formatRows = function(d) {
          return d.map(l).join(`
`);
        };
        function l(d) {
          return d.map(c).join(t);
        }
        function c(d) {
          return n.test(d) ? '"' + d.replace(/\"/g, '""') + '"' : d;
        }
        return s;
      }, o.csv = o.dsv(",", "text/csv"), o.tsv = o.dsv("	", "text/tab-separated-values");
      var ni, ri, ii, oi, za = this[xt(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      o.timer = function() {
        si.apply(this, arguments);
      };
      function si(t, e, n) {
        var r = arguments.length;
        r < 2 && (e = 0), r < 3 && (n = Date.now());
        var s = n + e, a = {
          c: t,
          t: s,
          n: null
        };
        return ri ? ri.n = a : ni = a, ri = a, ii || (oi = clearTimeout(oi), ii = 1, za(Fo)), a;
      }
      function Fo() {
        var t = Da(), e = ja() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(oi), oi = setTimeout(Fo, e)), ii = 0) : (ii = 1, za(Fo));
      }
      o.timer.flush = function() {
        Da(), ja();
      };
      function Da() {
        for (var t = Date.now(), e = ni; e; )
          t >= e.t && e.c(t - e.t) && (e.c = null), e = e.n;
        return t;
      }
      function ja() {
        for (var t, e = ni, n = 1 / 0; e; )
          e.c ? (e.t < n && (n = e.t), e = (t = e).n) : e = t ? t.n = e.n : ni = e.n;
        return ri = t, n;
      }
      function Oo(t, e) {
        return e - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      o.round = function(t, e) {
        return e ? Math.round(t * (e = Math.pow(10, e))) / e : Math.round(t);
      };
      var Wf = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Hf);
      o.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = o.round(t, Oo(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), Wf[8 + n / 3];
      };
      function Hf(t, e) {
        var n = Math.pow(10, D(8 - e) * 3);
        return {
          scale: e > 8 ? function(r) {
            return r / n;
          } : function(r) {
            return r * n;
          },
          symbol: t
        };
      }
      function Xf(t) {
        var e = t.decimal, n = t.thousands, r = t.grouping, s = t.currency, a = r && n ? function(u, l) {
          for (var c = u.length, d = [], h = 0, g = r[0], m = 0; c > 0 && g > 0 && (m + g + 1 > l && (g = Math.max(1, l - m)), d.push(u.substring(c -= g, c + g)), !((m += g + 1) > l)); )
            g = r[h = (h + 1) % r.length];
          return d.reverse().join(n);
        } : Kt;
        return function(u) {
          var l = Ua.exec(u), c = l[1] || " ", d = l[2] || ">", h = l[3] || "-", g = l[4] || "", m = l[5], w = +l[6], M = l[7], v = l[8], _ = l[9], S = 1, T = "", x = "", k = !1, I = !0;
          switch (v && (v = +v.substring(1)), (m || c === "0" && d === "=") && (m = c = "0", d = "="), _) {
            case "n":
              M = !0, _ = "g";
              break;
            case "%":
              S = 100, x = "%", _ = "f";
              break;
            case "p":
              S = 100, x = "%", _ = "r";
              break;
            case "b":
            case "o":
            case "x":
            case "X":
              g === "#" && (T = "0" + _.toLowerCase());
            case "c":
              I = !1;
            case "d":
              k = !0, v = 0;
              break;
            case "s":
              S = -1, _ = "r";
              break;
          }
          g === "$" && (T = s[0], x = s[1]), _ == "r" && !v && (_ = "g"), v != null && (_ == "g" ? v = Math.max(1, Math.min(21, v)) : (_ == "e" || _ == "f") && (v = Math.max(0, Math.min(20, v)))), _ = Kf.get(_) || Qf;
          var R = m && M;
          return function(O) {
            var F = x;
            if (k && O % 1) return "";
            var G = O < 0 || O === 0 && 1 / O < 0 ? (O = -O, "-") : h === "-" ? "" : h;
            if (S < 0) {
              var X = o.formatPrefix(O, v);
              O = X.scale(O), F = X.symbol + x;
            } else
              O *= S;
            O = _(O, v);
            var lt = O.lastIndexOf("."), et, rt;
            if (lt < 0) {
              var V = I ? O.lastIndexOf("e") : -1;
              V < 0 ? (et = O, rt = "") : (et = O.substring(0, V), rt = O.substring(V));
            } else
              et = O.substring(0, lt), rt = e + O.substring(lt + 1);
            !m && M && (et = a(et, 1 / 0));
            var W = T.length + et.length + rt.length + (R ? 0 : G.length), Z = W < w ? new Array(W = w - W + 1).join(c) : "";
            return R && (et = a(Z + et, Z.length ? w - rt.length : 1 / 0)), G += T, O = et + rt, (d === "<" ? G + O + Z : d === ">" ? Z + G + O : d === "^" ? Z.substring(0, W >>= 1) + G + O + Z.substring(W) : G + (R ? O : Z + O)) + F;
          };
        };
      }
      var Ua = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Kf = o.map({
        b: function(t) {
          return t.toString(2);
        },
        c: function(t) {
          return String.fromCharCode(t);
        },
        o: function(t) {
          return t.toString(8);
        },
        x: function(t) {
          return t.toString(16);
        },
        X: function(t) {
          return t.toString(16).toUpperCase();
        },
        g: function(t, e) {
          return t.toPrecision(e);
        },
        e: function(t, e) {
          return t.toExponential(e);
        },
        f: function(t, e) {
          return t.toFixed(e);
        },
        r: function(t, e) {
          return (t = o.round(t, Oo(t, e))).toFixed(Math.max(0, Math.min(20, Oo(t * (1 + 1e-15), e))));
        }
      });
      function Qf(t) {
        return t + "";
      }
      var mt = o.time = {}, ye = Date;
      function hn() {
        this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
      }
      hn.prototype = {
        getDate: function() {
          return this._.getUTCDate();
        },
        getDay: function() {
          return this._.getUTCDay();
        },
        getFullYear: function() {
          return this._.getUTCFullYear();
        },
        getHours: function() {
          return this._.getUTCHours();
        },
        getMilliseconds: function() {
          return this._.getUTCMilliseconds();
        },
        getMinutes: function() {
          return this._.getUTCMinutes();
        },
        getMonth: function() {
          return this._.getUTCMonth();
        },
        getSeconds: function() {
          return this._.getUTCSeconds();
        },
        getTime: function() {
          return this._.getTime();
        },
        getTimezoneOffset: function() {
          return 0;
        },
        valueOf: function() {
          return this._.valueOf();
        },
        setDate: function() {
          pn.setUTCDate.apply(this._, arguments);
        },
        setDay: function() {
          pn.setUTCDay.apply(this._, arguments);
        },
        setFullYear: function() {
          pn.setUTCFullYear.apply(this._, arguments);
        },
        setHours: function() {
          pn.setUTCHours.apply(this._, arguments);
        },
        setMilliseconds: function() {
          pn.setUTCMilliseconds.apply(this._, arguments);
        },
        setMinutes: function() {
          pn.setUTCMinutes.apply(this._, arguments);
        },
        setMonth: function() {
          pn.setUTCMonth.apply(this._, arguments);
        },
        setSeconds: function() {
          pn.setUTCSeconds.apply(this._, arguments);
        },
        setTime: function() {
          pn.setTime.apply(this._, arguments);
        }
      };
      var pn = Date.prototype;
      function Un(t, e, n) {
        function r(d) {
          var h = t(d), g = a(h, 1);
          return d - h < g - d ? h : g;
        }
        function s(d) {
          return e(d = t(new ye(d - 1)), 1), d;
        }
        function a(d, h) {
          return e(d = new ye(+d), h), d;
        }
        function u(d, h, g) {
          var m = s(d), w = [];
          if (g > 1)
            for (; m < h; )
              n(m) % g || w.push(/* @__PURE__ */ new Date(+m)), e(m, 1);
          else
            for (; m < h; ) w.push(/* @__PURE__ */ new Date(+m)), e(m, 1);
          return w;
        }
        function l(d, h, g) {
          try {
            ye = hn;
            var m = new hn();
            return m._ = d, u(m, h, g);
          } finally {
            ye = Date;
          }
        }
        t.floor = t, t.round = r, t.ceil = s, t.offset = a, t.range = u;
        var c = t.utc = ai(t);
        return c.floor = c, c.round = ai(r), c.ceil = ai(s), c.offset = ai(a), c.range = l, t;
      }
      function ai(t) {
        return function(e, n) {
          try {
            ye = hn;
            var r = new hn();
            return r._ = e, t(r, n)._;
          } finally {
            ye = Date;
          }
        };
      }
      mt.year = Un(function(t) {
        return t = mt.day(t), t.setMonth(0, 1), t;
      }, function(t, e) {
        t.setFullYear(t.getFullYear() + e);
      }, function(t) {
        return t.getFullYear();
      }), mt.years = mt.year.range, mt.years.utc = mt.year.utc.range, mt.day = Un(function(t) {
        var e = new ye(2e3, 0);
        return e.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), e;
      }, function(t, e) {
        t.setDate(t.getDate() + e);
      }, function(t) {
        return t.getDate() - 1;
      }), mt.days = mt.day.range, mt.days.utc = mt.day.utc.range, mt.dayOfYear = function(t) {
        var e = mt.year(t);
        return Math.floor((t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, e) {
        e = 7 - e;
        var n = mt[t] = Un(function(r) {
          return (r = mt.day(r)).setDate(r.getDate() - (r.getDay() + e) % 7), r;
        }, function(r, s) {
          r.setDate(r.getDate() + Math.floor(s) * 7);
        }, function(r) {
          var s = mt.year(r).getDay();
          return Math.floor((mt.dayOfYear(r) + (s + e) % 7) / 7) - (s !== e);
        });
        mt[t + "s"] = n.range, mt[t + "s"].utc = n.utc.range, mt[t + "OfYear"] = function(r) {
          var s = mt.year(r).getDay();
          return Math.floor((mt.dayOfYear(r) + (s + e) % 7) / 7);
        };
      }), mt.week = mt.sunday, mt.weeks = mt.sunday.range, mt.weeks.utc = mt.sunday.utc.range, mt.weekOfYear = mt.sundayOfYear;
      function Zf(t) {
        var e = t.dateTime, n = t.date, r = t.time, s = t.periods, a = t.days, u = t.shortDays, l = t.months, c = t.shortMonths;
        function d(V) {
          var W = V.length;
          function Z($) {
            for (var Q = [], gt = -1, Ct = 0, At, $t, qt; ++gt < W; )
              V.charCodeAt(gt) === 37 && (Q.push(V.slice(Ct, gt)), ($t = Va[At = V.charAt(++gt)]) != null && (At = V.charAt(++gt)), (qt = k[At]) && (At = qt($, $t ?? (At === "e" ? " " : "0"))), Q.push(At), Ct = gt + 1);
            return Q.push(V.slice(Ct, gt)), Q.join("");
          }
          return Z.parse = function($) {
            var Q = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, gt = h(Q, V, $, 0);
            if (gt != $.length) return null;
            "p" in Q && (Q.H = Q.H % 12 + Q.p * 12);
            var Ct = Q.Z != null && ye !== hn, At = new (Ct ? hn : ye)();
            return "j" in Q ? At.setFullYear(Q.y, 0, Q.j) : "W" in Q || "U" in Q ? ("w" in Q || (Q.w = "W" in Q ? 1 : 0), At.setFullYear(Q.y, 0, 1), At.setFullYear(Q.y, 0, "W" in Q ? (Q.w + 6) % 7 + Q.W * 7 - (At.getDay() + 5) % 7 : Q.w + Q.U * 7 - (At.getDay() + 6) % 7)) : At.setFullYear(Q.y, Q.m, Q.d), At.setHours(Q.H + (Q.Z / 100 | 0), Q.M + Q.Z % 100, Q.S, Q.L), Ct ? At._ : At;
          }, Z.toString = function() {
            return V;
          }, Z;
        }
        function h(V, W, Z, $) {
          for (var Q, gt, Ct, At = 0, $t = W.length, qt = Z.length; At < $t; ) {
            if ($ >= qt) return -1;
            if (Q = W.charCodeAt(At++), Q === 37) {
              if (Ct = W.charAt(At++), gt = I[Ct in Va ? W.charAt(At++) : Ct], !gt || ($ = gt(V, Z, $)) < 0) return -1;
            } else if (Q != Z.charCodeAt($++))
              return -1;
          }
          return $;
        }
        d.utc = function(V) {
          var W = d(V);
          function Z($) {
            try {
              ye = hn;
              var Q = new ye();
              return Q._ = $, W(Q);
            } finally {
              ye = Date;
            }
          }
          return Z.parse = function($) {
            try {
              ye = hn;
              var Q = W.parse($);
              return Q && Q._;
            } finally {
              ye = Date;
            }
          }, Z.toString = W.toString, Z;
        }, d.multi = d.utc.multi = hd;
        var g = o.map(), m = li(a), w = ui(a), M = li(u), v = ui(u), _ = li(l), S = ui(l), T = li(c), x = ui(c);
        s.forEach(function(V, W) {
          g.set(V.toLowerCase(), W);
        });
        var k = {
          a: function(V) {
            return u[V.getDay()];
          },
          A: function(V) {
            return a[V.getDay()];
          },
          b: function(V) {
            return c[V.getMonth()];
          },
          B: function(V) {
            return l[V.getMonth()];
          },
          c: d(e),
          d: function(V, W) {
            return Ee(V.getDate(), W, 2);
          },
          e: function(V, W) {
            return Ee(V.getDate(), W, 2);
          },
          H: function(V, W) {
            return Ee(V.getHours(), W, 2);
          },
          I: function(V, W) {
            return Ee(V.getHours() % 12 || 12, W, 2);
          },
          j: function(V, W) {
            return Ee(1 + mt.dayOfYear(V), W, 3);
          },
          L: function(V, W) {
            return Ee(V.getMilliseconds(), W, 3);
          },
          m: function(V, W) {
            return Ee(V.getMonth() + 1, W, 2);
          },
          M: function(V, W) {
            return Ee(V.getMinutes(), W, 2);
          },
          p: function(V) {
            return s[+(V.getHours() >= 12)];
          },
          S: function(V, W) {
            return Ee(V.getSeconds(), W, 2);
          },
          U: function(V, W) {
            return Ee(mt.sundayOfYear(V), W, 2);
          },
          w: function(V) {
            return V.getDay();
          },
          W: function(V, W) {
            return Ee(mt.mondayOfYear(V), W, 2);
          },
          x: d(n),
          X: d(r),
          y: function(V, W) {
            return Ee(V.getFullYear() % 100, W, 2);
          },
          Y: function(V, W) {
            return Ee(V.getFullYear() % 1e4, W, 4);
          },
          Z: fd,
          "%": function() {
            return "%";
          }
        }, I = {
          a: R,
          A: O,
          b: F,
          B: G,
          c: X,
          d: Ba,
          e: Ba,
          H: Ya,
          I: Ya,
          j: ad,
          L: cd,
          m: sd,
          M: ld,
          p: rt,
          S: ud,
          U: td,
          w: Jf,
          W: ed,
          x: lt,
          X: et,
          y: rd,
          Y: nd,
          Z: id,
          "%": dd
        };
        function R(V, W, Z) {
          M.lastIndex = 0;
          var $ = M.exec(W.slice(Z));
          return $ ? (V.w = v.get($[0].toLowerCase()), Z + $[0].length) : -1;
        }
        function O(V, W, Z) {
          m.lastIndex = 0;
          var $ = m.exec(W.slice(Z));
          return $ ? (V.w = w.get($[0].toLowerCase()), Z + $[0].length) : -1;
        }
        function F(V, W, Z) {
          T.lastIndex = 0;
          var $ = T.exec(W.slice(Z));
          return $ ? (V.m = x.get($[0].toLowerCase()), Z + $[0].length) : -1;
        }
        function G(V, W, Z) {
          _.lastIndex = 0;
          var $ = _.exec(W.slice(Z));
          return $ ? (V.m = S.get($[0].toLowerCase()), Z + $[0].length) : -1;
        }
        function X(V, W, Z) {
          return h(V, k.c.toString(), W, Z);
        }
        function lt(V, W, Z) {
          return h(V, k.x.toString(), W, Z);
        }
        function et(V, W, Z) {
          return h(V, k.X.toString(), W, Z);
        }
        function rt(V, W, Z) {
          var $ = g.get(W.slice(Z, Z += 2).toLowerCase());
          return $ == null ? -1 : (V.p = $, Z);
        }
        return d;
      }
      var Va = {
        "-": "",
        _: " ",
        0: "0"
      }, ie = /^\s*\d+/, $a = /^%/;
      function Ee(t, e, n) {
        var r = t < 0 ? "-" : "", s = (r ? -t : t) + "", a = s.length;
        return r + (a < n ? new Array(n - a + 1).join(e) + s : s);
      }
      function li(t) {
        return new RegExp("^(?:" + t.map(o.requote).join("|") + ")", "i");
      }
      function ui(t) {
        for (var e = new dt(), n = -1, r = t.length; ++n < r; ) e.set(t[n].toLowerCase(), n);
        return e;
      }
      function Jf(t, e, n) {
        ie.lastIndex = 0;
        var r = ie.exec(e.slice(n, n + 1));
        return r ? (t.w = +r[0], n + r[0].length) : -1;
      }
      function td(t, e, n) {
        ie.lastIndex = 0;
        var r = ie.exec(e.slice(n));
        return r ? (t.U = +r[0], n + r[0].length) : -1;
      }
      function ed(t, e, n) {
        ie.lastIndex = 0;
        var r = ie.exec(e.slice(n));
        return r ? (t.W = +r[0], n + r[0].length) : -1;
      }
      function nd(t, e, n) {
        ie.lastIndex = 0;
        var r = ie.exec(e.slice(n, n + 4));
        return r ? (t.y = +r[0], n + r[0].length) : -1;
      }
      function rd(t, e, n) {
        ie.lastIndex = 0;
        var r = ie.exec(e.slice(n, n + 2));
        return r ? (t.y = od(+r[0]), n + r[0].length) : -1;
      }
      function id(t, e, n) {
        return /^[+-]\d{4}$/.test(e = e.slice(n, n + 5)) ? (t.Z = -e, n + 5) : -1;
      }
      function od(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function sd(t, e, n) {
        ie.lastIndex = 0;
        var r = ie.exec(e.slice(n, n + 2));
        return r ? (t.m = r[0] - 1, n + r[0].length) : -1;
      }
      function Ba(t, e, n) {
        ie.lastIndex = 0;
        var r = ie.exec(e.slice(n, n + 2));
        return r ? (t.d = +r[0], n + r[0].length) : -1;
      }
      function ad(t, e, n) {
        ie.lastIndex = 0;
        var r = ie.exec(e.slice(n, n + 3));
        return r ? (t.j = +r[0], n + r[0].length) : -1;
      }
      function Ya(t, e, n) {
        ie.lastIndex = 0;
        var r = ie.exec(e.slice(n, n + 2));
        return r ? (t.H = +r[0], n + r[0].length) : -1;
      }
      function ld(t, e, n) {
        ie.lastIndex = 0;
        var r = ie.exec(e.slice(n, n + 2));
        return r ? (t.M = +r[0], n + r[0].length) : -1;
      }
      function ud(t, e, n) {
        ie.lastIndex = 0;
        var r = ie.exec(e.slice(n, n + 2));
        return r ? (t.S = +r[0], n + r[0].length) : -1;
      }
      function cd(t, e, n) {
        ie.lastIndex = 0;
        var r = ie.exec(e.slice(n, n + 3));
        return r ? (t.L = +r[0], n + r[0].length) : -1;
      }
      function fd(t) {
        var e = t.getTimezoneOffset(), n = e > 0 ? "-" : "+", r = D(e) / 60 | 0, s = D(e) % 60;
        return n + Ee(r, "0", 2) + Ee(s, "0", 2);
      }
      function dd(t, e, n) {
        $a.lastIndex = 0;
        var r = $a.exec(e.slice(n, n + 1));
        return r ? n + r[0].length : -1;
      }
      function hd(t) {
        for (var e = t.length, n = -1; ++n < e; ) t[n][0] = this(t[n][0]);
        return function(r) {
          for (var s = 0, a = t[s]; !a[1](r); ) a = t[++s];
          return a[0](r);
        };
      }
      o.locale = function(t) {
        return {
          numberFormat: Xf(t),
          timeFormat: Zf(t)
        };
      };
      var Ga = o.locale({
        decimal: ".",
        thousands: ",",
        grouping: [3],
        currency: ["$", ""],
        dateTime: "%a %b %e %X %Y",
        date: "%m/%d/%Y",
        time: "%H:%M:%S",
        periods: ["AM", "PM"],
        days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
        shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
      });
      o.format = Ga.numberFormat, o.geo = {};
      function Ro() {
      }
      Ro.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          qa(t, this.t, ci), qa(ci.s, this.s, this), this.s ? this.t += ci.t : this.s = ci.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var ci = new Ro();
      function qa(t, e, n) {
        var r = n.s = t + e, s = r - t, a = r - s;
        n.t = t - a + (e - s);
      }
      o.geo.stream = function(t, e) {
        t && Wa.hasOwnProperty(t.type) ? Wa[t.type](t, e) : fi(t, e);
      };
      function fi(t, e) {
        t && Ha.hasOwnProperty(t.type) && Ha[t.type](t, e);
      }
      var Wa = {
        Feature: function(t, e) {
          fi(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var n = t.features, r = -1, s = n.length; ++r < s; ) fi(n[r].geometry, e);
        }
      }, Ha = {
        Sphere: function(t, e) {
          e.sphere();
        },
        Point: function(t, e) {
          t = t.coordinates, e.point(t[0], t[1], t[2]);
        },
        MultiPoint: function(t, e) {
          for (var n = t.coordinates, r = -1, s = n.length; ++r < s; ) t = n[r], e.point(t[0], t[1], t[2]);
        },
        LineString: function(t, e) {
          Io(t.coordinates, e, 0);
        },
        MultiLineString: function(t, e) {
          for (var n = t.coordinates, r = -1, s = n.length; ++r < s; ) Io(n[r], e, 0);
        },
        Polygon: function(t, e) {
          Xa(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var n = t.coordinates, r = -1, s = n.length; ++r < s; ) Xa(n[r], e);
        },
        GeometryCollection: function(t, e) {
          for (var n = t.geometries, r = -1, s = n.length; ++r < s; ) fi(n[r], e);
        }
      };
      function Io(t, e, n) {
        var r = -1, s = t.length - n, a;
        for (e.lineStart(); ++r < s; ) a = t[r], e.point(a[0], a[1], a[2]);
        e.lineEnd();
      }
      function Xa(t, e) {
        var n = -1, r = t.length;
        for (e.polygonStart(); ++n < r; ) Io(t[n], e, 1);
        e.polygonEnd();
      }
      o.geo.area = function(t) {
        return di = 0, o.geo.stream(t, Re), di;
      };
      var di, Vn = new Ro(), Re = {
        sphere: function() {
          di += 4 * Nt;
        },
        point: Et,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: function() {
          Vn.reset(), Re.lineStart = pd;
        },
        polygonEnd: function() {
          var t = 2 * Vn;
          di += t < 0 ? 4 * Nt + t : t, Re.lineStart = Re.lineEnd = Re.point = Et;
        }
      };
      function pd() {
        var t, e, n, r, s;
        Re.point = function(u, l) {
          Re.point = a, n = (t = u) * Mt, r = Math.cos(l = (e = l) * Mt / 2 + Nt / 4), s = Math.sin(l);
        };
        function a(u, l) {
          u *= Mt, l = l * Mt / 2 + Nt / 4;
          var c = u - n, d = c >= 0 ? 1 : -1, h = d * c, g = Math.cos(l), m = Math.sin(l), w = s * m, M = r * g + w * Math.cos(h), v = w * d * Math.sin(h);
          Vn.add(Math.atan2(v, M)), n = u, r = g, s = m;
        }
        Re.lineEnd = function() {
          a(t, e);
        };
      }
      function $n(t) {
        var e = t[0], n = t[1], r = Math.cos(n);
        return [r * Math.cos(e), r * Math.sin(e), Math.sin(n)];
      }
      function hi(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
      }
      function or(t, e) {
        return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
      }
      function zo(t, e) {
        t[0] += e[0], t[1] += e[1], t[2] += e[2];
      }
      function pi(t, e) {
        return [t[0] * e, t[1] * e, t[2] * e];
      }
      function gi(t) {
        var e = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= e, t[1] /= e, t[2] /= e;
      }
      function mi(t) {
        return [Math.atan2(t[1], t[0]), En(t[2])];
      }
      function bi(t, e) {
        return D(t[0] - e[0]) < ct && D(t[1] - e[1]) < ct;
      }
      o.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, n, r, s, a, u, l, c, d, h, g = {
          point: m,
          lineStart: M,
          lineEnd: v,
          polygonStart: function() {
            g.point = _, g.lineStart = S, g.lineEnd = T, c = 0, Re.polygonStart();
          },
          polygonEnd: function() {
            Re.polygonEnd(), g.point = m, g.lineStart = M, g.lineEnd = v, Vn < 0 ? (t = -(n = 180), e = -(r = 90)) : c > ct ? r = 90 : c < -ct && (e = -90), h[0] = t, h[1] = n;
          }
        };
        function m(R, O) {
          d.push(h = [t = R, n = R]), O < e && (e = O), O > r && (r = O);
        }
        function w(R, O) {
          var F = $n([R * Mt, O * Mt]);
          if (l) {
            var G = or(l, F), X = [G[1], -G[0], 0], lt = or(X, G);
            gi(lt), lt = mi(lt);
            var et = R - s, rt = et > 0 ? 1 : -1, V = lt[0] * Jt * rt, W = D(et) > 180;
            if (W ^ (rt * s < V && V < rt * R)) {
              var Z = lt[1] * Jt;
              Z > r && (r = Z);
            } else if (V = (V + 360) % 360 - 180, W ^ (rt * s < V && V < rt * R)) {
              var Z = -lt[1] * Jt;
              Z < e && (e = Z);
            } else
              O < e && (e = O), O > r && (r = O);
            W ? R < s ? x(t, R) > x(t, n) && (n = R) : x(R, n) > x(t, n) && (t = R) : n >= t ? (R < t && (t = R), R > n && (n = R)) : R > s ? x(t, R) > x(t, n) && (n = R) : x(R, n) > x(t, n) && (t = R);
          } else
            m(R, O);
          l = F, s = R;
        }
        function M() {
          g.point = w;
        }
        function v() {
          h[0] = t, h[1] = n, g.point = m, l = null;
        }
        function _(R, O) {
          if (l) {
            var F = R - s;
            c += D(F) > 180 ? F + (F > 0 ? 360 : -360) : F;
          } else a = R, u = O;
          Re.point(R, O), w(R, O);
        }
        function S() {
          Re.lineStart();
        }
        function T() {
          _(a, u), Re.lineEnd(), D(c) > ct && (t = -(n = 180)), h[0] = t, h[1] = n, l = null;
        }
        function x(R, O) {
          return (O -= R) < 0 ? O + 360 : O;
        }
        function k(R, O) {
          return R[0] - O[0];
        }
        function I(R, O) {
          return O[0] <= O[1] ? O[0] <= R && R <= O[1] : R < O[0] || O[1] < R;
        }
        return function(R) {
          r = n = -(t = e = 1 / 0), d = [], o.geo.stream(R, g);
          var O = d.length;
          if (O) {
            d.sort(k);
            for (var F = 1, G = d[0], X, lt = [G]; F < O; ++F)
              X = d[F], I(X[0], G) || I(X[1], G) ? (x(G[0], X[1]) > x(G[0], G[1]) && (G[1] = X[1]), x(X[0], G[1]) > x(G[0], G[1]) && (G[0] = X[0])) : lt.push(G = X);
            for (var et = -1 / 0, rt, O = lt.length - 1, F = 0, G = lt[O], X; F <= O; G = X, ++F)
              X = lt[F], (rt = x(G[1], X[0])) > et && (et = rt, t = X[0], n = G[1]);
          }
          return d = h = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, r]];
        };
      })(), o.geo.centroid = function(t) {
        xr = vi = Bn = Yn = gn = kn = Mn = sn = sr = ar = Tn = 0, o.geo.stream(t, He);
        var e = sr, n = ar, r = Tn, s = e * e + n * n + r * r;
        return s < Xr && (e = kn, n = Mn, r = sn, vi < ct && (e = Bn, n = Yn, r = gn), s = e * e + n * n + r * r, s < Xr) ? [NaN, NaN] : [Math.atan2(n, e) * Jt, En(r / Math.sqrt(s)) * Jt];
      };
      var xr, vi, Bn, Yn, gn, kn, Mn, sn, sr, ar, Tn, He = {
        sphere: Et,
        point: Do,
        lineStart: Ka,
        lineEnd: Qa,
        polygonStart: function() {
          He.lineStart = gd;
        },
        polygonEnd: function() {
          He.lineStart = Ka;
        }
      };
      function Do(t, e) {
        t *= Mt;
        var n = Math.cos(e *= Mt);
        Cr(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function Cr(t, e, n) {
        ++xr, Bn += (t - Bn) / xr, Yn += (e - Yn) / xr, gn += (n - gn) / xr;
      }
      function Ka() {
        var t, e, n;
        He.point = function(s, a) {
          s *= Mt;
          var u = Math.cos(a *= Mt);
          t = u * Math.cos(s), e = u * Math.sin(s), n = Math.sin(a), He.point = r, Cr(t, e, n);
        };
        function r(s, a) {
          s *= Mt;
          var u = Math.cos(a *= Mt), l = u * Math.cos(s), c = u * Math.sin(s), d = Math.sin(a), h = Math.atan2(Math.sqrt((h = e * d - n * c) * h + (h = n * l - t * d) * h + (h = t * c - e * l) * h), t * l + e * c + n * d);
          vi += h, kn += h * (t + (t = l)), Mn += h * (e + (e = c)), sn += h * (n + (n = d)), Cr(t, e, n);
        }
      }
      function Qa() {
        He.point = Do;
      }
      function gd() {
        var t, e, n, r, s;
        He.point = function(u, l) {
          t = u, e = l, He.point = a, u *= Mt;
          var c = Math.cos(l *= Mt);
          n = c * Math.cos(u), r = c * Math.sin(u), s = Math.sin(l), Cr(n, r, s);
        }, He.lineEnd = function() {
          a(t, e), He.lineEnd = Qa, He.point = Do;
        };
        function a(u, l) {
          u *= Mt;
          var c = Math.cos(l *= Mt), d = c * Math.cos(u), h = c * Math.sin(u), g = Math.sin(l), m = r * g - s * h, w = s * d - n * g, M = n * h - r * d, v = Math.sqrt(m * m + w * w + M * M), _ = n * d + r * h + s * g, S = v && -xa(_) / v, T = Math.atan2(v, _);
          sr += S * m, ar += S * w, Tn += S * M, vi += T, kn += T * (n + (n = d)), Mn += T * (r + (r = h)), sn += T * (s + (s = g)), Cr(n, r, s);
        }
      }
      function Za(t, e) {
        function n(r, s) {
          return r = t(r, s), e(r[0], r[1]);
        }
        return t.invert && e.invert && (n.invert = function(r, s) {
          return r = e.invert(r, s), r && t.invert(r[0], r[1]);
        }), n;
      }
      function Er() {
        return !0;
      }
      function Ja(t, e, n, r, s) {
        var a = [], u = [];
        if (t.forEach(function(v) {
          if (!((_ = v.length - 1) <= 0)) {
            var _, S = v[0], T = v[_];
            if (bi(S, T)) {
              s.lineStart();
              for (var x = 0; x < _; ++x) s.point((S = v[x])[0], S[1]);
              s.lineEnd();
              return;
            }
            var k = new yi(S, v, null, !0), I = new yi(S, null, k, !1);
            k.o = I, a.push(k), u.push(I), k = new yi(T, v, null, !1), I = new yi(T, null, k, !0), k.o = I, a.push(k), u.push(I);
          }
        }), u.sort(e), tl(a), tl(u), !!a.length) {
          for (var l = 0, c = n, d = u.length; l < d; ++l)
            u[l].e = c = !c;
          for (var h = a[0], g, m; ; ) {
            for (var w = h, M = !0; w.v; ) if ((w = w.n) === h) return;
            g = w.z, s.lineStart();
            do {
              if (w.v = w.o.v = !0, w.e) {
                if (M)
                  for (var l = 0, d = g.length; l < d; ++l) s.point((m = g[l])[0], m[1]);
                else
                  r(w.x, w.n.x, 1, s);
                w = w.n;
              } else {
                if (M) {
                  g = w.p.z;
                  for (var l = g.length - 1; l >= 0; --l) s.point((m = g[l])[0], m[1]);
                } else
                  r(w.x, w.p.x, -1, s);
                w = w.p;
              }
              w = w.o, g = w.z, M = !M;
            } while (!w.v);
            s.lineEnd();
          }
        }
      }
      function tl(t) {
        if (e = t.length) {
          for (var e, n = 0, r = t[0], s; ++n < e; )
            r.n = s = t[n], s.p = r, r = s;
          r.n = s = t[0], s.p = r;
        }
      }
      function yi(t, e, n, r) {
        this.x = t, this.z = e, this.o = n, this.e = r, this.v = !1, this.n = this.p = null;
      }
      function el(t, e, n, r) {
        return function(s, a) {
          var u = e(a), l = s.invert(r[0], r[1]), c = {
            point: d,
            lineStart: g,
            lineEnd: m,
            polygonStart: function() {
              c.point = x, c.lineStart = k, c.lineEnd = I, w = [], S = [];
            },
            polygonEnd: function() {
              c.point = d, c.lineStart = g, c.lineEnd = m, w = o.merge(w);
              var R = wd(l, S);
              w.length ? (_ || (a.polygonStart(), _ = !0), Ja(w, bd, R, n, a)) : R && (_ || (a.polygonStart(), _ = !0), a.lineStart(), n(null, null, 1, a), a.lineEnd()), _ && (a.polygonEnd(), _ = !1), w = S = null;
            },
            sphere: function() {
              a.polygonStart(), a.lineStart(), n(null, null, 1, a), a.lineEnd(), a.polygonEnd();
            }
          };
          function d(R, O) {
            var F = s(R, O);
            t(R = F[0], O = F[1]) && a.point(R, O);
          }
          function h(R, O) {
            var F = s(R, O);
            u.point(F[0], F[1]);
          }
          function g() {
            c.point = h, u.lineStart();
          }
          function m() {
            c.point = d, u.lineEnd();
          }
          var w, M = nl(), v = e(M), _ = !1, S, T;
          function x(R, O) {
            T.push([R, O]);
            var F = s(R, O);
            v.point(F[0], F[1]);
          }
          function k() {
            v.lineStart(), T = [];
          }
          function I() {
            x(T[0][0], T[0][1]), v.lineEnd();
            var R = v.clean(), O = M.buffer(), F, G = O.length;
            if (T.pop(), S.push(T), T = null, !!G) {
              if (R & 1) {
                F = O[0];
                var G = F.length - 1, X = -1, lt;
                if (G > 0) {
                  for (_ || (a.polygonStart(), _ = !0), a.lineStart(); ++X < G; ) a.point((lt = F[X])[0], lt[1]);
                  a.lineEnd();
                }
                return;
              }
              G > 1 && R & 2 && O.push(O.pop().concat(O.shift())), w.push(O.filter(md));
            }
          }
          return c;
        };
      }
      function md(t) {
        return t.length > 1;
      }
      function nl() {
        var t = [], e;
        return {
          lineStart: function() {
            t.push(e = []);
          },
          point: function(n, r) {
            e.push([n, r]);
          },
          lineEnd: Et,
          buffer: function() {
            var n = t;
            return t = [], e = null, n;
          },
          rejoin: function() {
            t.length > 1 && t.push(t.pop().concat(t.shift()));
          }
        };
      }
      function bd(t, e) {
        return ((t = t.x)[0] < 0 ? t[1] - re - ct : re - t[1]) - ((e = e.x)[0] < 0 ? e[1] - re - ct : re - e[1]);
      }
      var rl = el(Er, vd, _d, [-Nt, -Nt / 2]);
      function vd(t) {
        var e = NaN, n = NaN, r = NaN, s;
        return {
          lineStart: function() {
            t.lineStart(), s = 1;
          },
          point: function(a, u) {
            var l = a > 0 ? Nt : -Nt, c = D(a - e);
            D(c - Nt) < ct ? (t.point(e, n = (n + u) / 2 > 0 ? re : -re), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(l, n), t.point(a, n), s = 0) : r !== l && c >= Nt && (D(e - r) < ct && (e -= r * ct), D(a - l) < ct && (a -= l * ct), n = yd(e, n, a, u), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(l, n), s = 0), t.point(e = a, n = u), r = l;
          },
          lineEnd: function() {
            t.lineEnd(), e = n = NaN;
          },
          clean: function() {
            return 2 - s;
          }
        };
      }
      function yd(t, e, n, r) {
        var s, a, u = Math.sin(t - n);
        return D(u) > ct ? Math.atan((Math.sin(e) * (a = Math.cos(r)) * Math.sin(n) - Math.sin(r) * (s = Math.cos(e)) * Math.sin(t)) / (s * a * u)) : (e + r) / 2;
      }
      function _d(t, e, n, r) {
        var s;
        if (t == null)
          s = n * re, r.point(-Nt, s), r.point(0, s), r.point(Nt, s), r.point(Nt, 0), r.point(Nt, -s), r.point(0, -s), r.point(-Nt, -s), r.point(-Nt, 0), r.point(-Nt, s);
        else if (D(t[0] - e[0]) > ct) {
          var a = t[0] < e[0] ? Nt : -Nt;
          s = n * a / 2, r.point(-a, s), r.point(0, s), r.point(a, s);
        } else
          r.point(e[0], e[1]);
      }
      function wd(t, e) {
        var n = t[0], r = t[1], s = [Math.sin(n), -Math.cos(n), 0], a = 0, u = 0;
        Vn.reset();
        for (var l = 0, c = e.length; l < c; ++l) {
          var d = e[l], h = d.length;
          if (h)
            for (var g = d[0], m = g[0], w = g[1] / 2 + Nt / 4, M = Math.sin(w), v = Math.cos(w), _ = 1; ; ) {
              _ === h && (_ = 0), t = d[_];
              var S = t[0], T = t[1] / 2 + Nt / 4, x = Math.sin(T), k = Math.cos(T), I = S - m, R = I >= 0 ? 1 : -1, O = R * I, F = O > Nt, G = M * x;
              if (Vn.add(Math.atan2(G * R * Math.sin(O), v * k + G * Math.cos(O))), a += F ? I + R * Oe : I, F ^ m >= n ^ S >= n) {
                var X = or($n(g), $n(t));
                gi(X);
                var lt = or(s, X);
                gi(lt);
                var et = (F ^ I >= 0 ? -1 : 1) * En(lt[2]);
                (r > et || r === et && (X[0] || X[1])) && (u += F ^ I >= 0 ? 1 : -1);
              }
              if (!_++) break;
              m = S, M = x, v = k, g = t;
            }
        }
        return (a < -ct || a < ct && Vn < -ct) ^ u & 1;
      }
      function Sd(t) {
        var e = Math.cos(t), n = e > 0, r = D(e) > ct, s = Yo(t, 6 * Mt);
        return el(a, u, s, n ? [0, -t] : [-Nt, t - Nt]);
        function a(d, h) {
          return Math.cos(d) * Math.cos(h) > e;
        }
        function u(d) {
          var h, g, m, w, M;
          return {
            lineStart: function() {
              w = m = !1, M = 1;
            },
            point: function(v, _) {
              var S = [v, _], T, x = a(v, _), k = n ? x ? 0 : c(v, _) : x ? c(v + (v < 0 ? Nt : -Nt), _) : 0;
              if (!h && (w = m = x) && d.lineStart(), x !== m && (T = l(h, S), (bi(h, T) || bi(S, T)) && (S[0] += ct, S[1] += ct, x = a(S[0], S[1]))), x !== m)
                M = 0, x ? (d.lineStart(), T = l(S, h), d.point(T[0], T[1])) : (T = l(h, S), d.point(T[0], T[1]), d.lineEnd()), h = T;
              else if (r && h && n ^ x) {
                var I;
                !(k & g) && (I = l(S, h, !0)) && (M = 0, n ? (d.lineStart(), d.point(I[0][0], I[0][1]), d.point(I[1][0], I[1][1]), d.lineEnd()) : (d.point(I[1][0], I[1][1]), d.lineEnd(), d.lineStart(), d.point(I[0][0], I[0][1])));
              }
              x && (!h || !bi(h, S)) && d.point(S[0], S[1]), h = S, m = x, g = k;
            },
            lineEnd: function() {
              m && d.lineEnd(), h = null;
            },
            clean: function() {
              return M | (w && m) << 1;
            }
          };
        }
        function l(d, h, g) {
          var m = $n(d), w = $n(h), M = [1, 0, 0], v = or(m, w), _ = hi(v, v), S = v[0], T = _ - S * S;
          if (!T) return !g && d;
          var x = e * _ / T, k = -e * S / T, I = or(M, v), R = pi(M, x), O = pi(v, k);
          zo(R, O);
          var F = I, G = hi(R, F), X = hi(F, F), lt = G * G - X * (hi(R, R) - 1);
          if (!(lt < 0)) {
            var et = Math.sqrt(lt), rt = pi(F, (-G - et) / X);
            if (zo(rt, R), rt = mi(rt), !g) return rt;
            var V = d[0], W = h[0], Z = d[1], $ = h[1], Q;
            W < V && (Q = V, V = W, W = Q);
            var gt = W - V, Ct = D(gt - Nt) < ct, At = Ct || gt < ct;
            if (!Ct && $ < Z && (Q = Z, Z = $, $ = Q), At ? Ct ? Z + $ > 0 ^ rt[1] < (D(rt[0] - V) < ct ? Z : $) : Z <= rt[1] && rt[1] <= $ : gt > Nt ^ (V <= rt[0] && rt[0] <= W)) {
              var $t = pi(F, (-G + et) / X);
              return zo($t, R), [rt, mi($t)];
            }
          }
        }
        function c(d, h) {
          var g = n ? t : Nt - t, m = 0;
          return d < -g ? m |= 1 : d > g && (m |= 2), h < -g ? m |= 4 : h > g && (m |= 8), m;
        }
      }
      function il(t, e, n, r) {
        return function(s) {
          var a = s.a, u = s.b, l = a.x, c = a.y, d = u.x, h = u.y, g = 0, m = 1, w = d - l, M = h - c, v;
          if (v = t - l, !(!w && v > 0)) {
            if (v /= w, w < 0) {
              if (v < g) return;
              v < m && (m = v);
            } else if (w > 0) {
              if (v > m) return;
              v > g && (g = v);
            }
            if (v = n - l, !(!w && v < 0)) {
              if (v /= w, w < 0) {
                if (v > m) return;
                v > g && (g = v);
              } else if (w > 0) {
                if (v < g) return;
                v < m && (m = v);
              }
              if (v = e - c, !(!M && v > 0)) {
                if (v /= M, M < 0) {
                  if (v < g) return;
                  v < m && (m = v);
                } else if (M > 0) {
                  if (v > m) return;
                  v > g && (g = v);
                }
                if (v = r - c, !(!M && v < 0)) {
                  if (v /= M, M < 0) {
                    if (v > m) return;
                    v > g && (g = v);
                  } else if (M > 0) {
                    if (v < g) return;
                    v < m && (m = v);
                  }
                  return g > 0 && (s.a = {
                    x: l + g * w,
                    y: c + g * M
                  }), m < 1 && (s.b = {
                    x: l + m * w,
                    y: c + m * M
                  }), s;
                }
              }
            }
          }
        };
      }
      var _i = 1e9;
      o.geo.clipExtent = function() {
        var t, e, n, r, s, a, u = {
          stream: function(l) {
            return s && (s.valid = !1), s = a(l), s.valid = !0, s;
          },
          extent: function(l) {
            return arguments.length ? (a = ol(t = +l[0][0], e = +l[0][1], n = +l[1][0], r = +l[1][1]), s && (s.valid = !1, s = null), u) : [[t, e], [n, r]];
          }
        };
        return u.extent([[0, 0], [960, 500]]);
      };
      function ol(t, e, n, r) {
        return function(l) {
          var c = l, d = nl(), h = il(t, e, n, r), g, m, w, M = {
            point: T,
            lineStart: lt,
            lineEnd: et,
            polygonStart: function() {
              l = d, g = [], m = [], X = !0;
            },
            polygonEnd: function() {
              l = c, g = o.merge(g);
              var V = v([t, r]), W = X && V, Z = g.length;
              (W || Z) && (l.polygonStart(), W && (l.lineStart(), _(null, null, 1, l), l.lineEnd()), Z && Ja(g, a, V, _, l), l.polygonEnd()), g = m = w = null;
            }
          };
          function v(V) {
            for (var W = 0, Z = m.length, $ = V[1], Q = 0; Q < Z; ++Q)
              for (var gt = 1, Ct = m[Q], At = Ct.length, $t = Ct[0], qt; gt < At; ++gt)
                qt = Ct[gt], $t[1] <= $ ? qt[1] > $ && yo($t, qt, V) > 0 && ++W : qt[1] <= $ && yo($t, qt, V) < 0 && --W, $t = qt;
            return W !== 0;
          }
          function _(V, W, Z, $) {
            var Q = 0, gt = 0;
            if (V == null || (Q = s(V, Z)) !== (gt = s(W, Z)) || u(V, W) < 0 ^ Z > 0)
              do
                $.point(Q === 0 || Q === 3 ? t : n, Q > 1 ? r : e);
              while ((Q = (Q + Z + 4) % 4) !== gt);
            else
              $.point(W[0], W[1]);
          }
          function S(V, W) {
            return t <= V && V <= n && e <= W && W <= r;
          }
          function T(V, W) {
            S(V, W) && l.point(V, W);
          }
          var x, k, I, R, O, F, G, X;
          function lt() {
            M.point = rt, m && m.push(w = []), G = !0, F = !1, R = O = NaN;
          }
          function et() {
            g && (rt(x, k), I && F && d.rejoin(), g.push(d.buffer())), M.point = T, F && l.lineEnd();
          }
          function rt(V, W) {
            V = Math.max(-_i, Math.min(_i, V)), W = Math.max(-_i, Math.min(_i, W));
            var Z = S(V, W);
            if (m && w.push([V, W]), G)
              x = V, k = W, I = Z, G = !1, Z && (l.lineStart(), l.point(V, W));
            else if (Z && F) l.point(V, W);
            else {
              var $ = {
                a: {
                  x: R,
                  y: O
                },
                b: {
                  x: V,
                  y: W
                }
              };
              h($) ? (F || (l.lineStart(), l.point($.a.x, $.a.y)), l.point($.b.x, $.b.y), Z || l.lineEnd(), X = !1) : Z && (l.lineStart(), l.point(V, W), X = !1);
            }
            R = V, O = W, F = Z;
          }
          return M;
        };
        function s(l, c) {
          return D(l[0] - t) < ct ? c > 0 ? 0 : 3 : D(l[0] - n) < ct ? c > 0 ? 2 : 1 : D(l[1] - e) < ct ? c > 0 ? 1 : 0 : c > 0 ? 3 : 2;
        }
        function a(l, c) {
          return u(l.x, c.x);
        }
        function u(l, c) {
          var d = s(l, 1), h = s(c, 1);
          return d !== h ? d - h : d === 0 ? c[1] - l[1] : d === 1 ? l[0] - c[0] : d === 2 ? l[1] - c[1] : c[0] - l[0];
        }
      }
      function jo(t) {
        var e = 0, n = Nt / 3, r = $o(t), s = r(e, n);
        return s.parallels = function(a) {
          return arguments.length ? r(e = a[0] * Nt / 180, n = a[1] * Nt / 180) : [e / Nt * 180, n / Nt * 180];
        }, s;
      }
      function sl(t, e) {
        var n = Math.sin(t), r = (n + Math.sin(e)) / 2, s = 1 + n * (2 * r - n), a = Math.sqrt(s) / r;
        function u(l, c) {
          var d = Math.sqrt(s - 2 * r * Math.sin(c)) / r;
          return [d * Math.sin(l *= r), a - d * Math.cos(l)];
        }
        return u.invert = function(l, c) {
          var d = a - c;
          return [Math.atan2(l, d) / r, En((s - (l * l + d * d) * r * r) / (2 * r))];
        }, u;
      }
      (o.geo.conicEqualArea = function() {
        return jo(sl);
      }).raw = sl, o.geo.albers = function() {
        return o.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
      }, o.geo.albersUsa = function() {
        var t = o.geo.albers(), e = o.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), n = o.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), r, s = {
          point: function(d, h) {
            r = [d, h];
          }
        }, a, u, l;
        function c(d) {
          var h = d[0], g = d[1];
          return r = null, a(h, g), r || (u(h, g), r) || l(h, g), r;
        }
        return c.invert = function(d) {
          var h = t.scale(), g = t.translate(), m = (d[0] - g[0]) / h, w = (d[1] - g[1]) / h;
          return (w >= 0.12 && w < 0.234 && m >= -0.425 && m < -0.214 ? e : w >= 0.166 && w < 0.234 && m >= -0.214 && m < -0.115 ? n : t).invert(d);
        }, c.stream = function(d) {
          var h = t.stream(d), g = e.stream(d), m = n.stream(d);
          return {
            point: function(w, M) {
              h.point(w, M), g.point(w, M), m.point(w, M);
            },
            sphere: function() {
              h.sphere(), g.sphere(), m.sphere();
            },
            lineStart: function() {
              h.lineStart(), g.lineStart(), m.lineStart();
            },
            lineEnd: function() {
              h.lineEnd(), g.lineEnd(), m.lineEnd();
            },
            polygonStart: function() {
              h.polygonStart(), g.polygonStart(), m.polygonStart();
            },
            polygonEnd: function() {
              h.polygonEnd(), g.polygonEnd(), m.polygonEnd();
            }
          };
        }, c.precision = function(d) {
          return arguments.length ? (t.precision(d), e.precision(d), n.precision(d), c) : t.precision();
        }, c.scale = function(d) {
          return arguments.length ? (t.scale(d), e.scale(d * 0.35), n.scale(d), c.translate(t.translate())) : t.scale();
        }, c.translate = function(d) {
          if (!arguments.length) return t.translate();
          var h = t.scale(), g = +d[0], m = +d[1];
          return a = t.translate(d).clipExtent([[g - 0.455 * h, m - 0.238 * h], [g + 0.455 * h, m + 0.238 * h]]).stream(s).point, u = e.translate([g - 0.307 * h, m + 0.201 * h]).clipExtent([[g - 0.425 * h + ct, m + 0.12 * h + ct], [g - 0.214 * h - ct, m + 0.234 * h - ct]]).stream(s).point, l = n.translate([g - 0.205 * h, m + 0.212 * h]).clipExtent([[g - 0.214 * h + ct, m + 0.166 * h + ct], [g - 0.115 * h - ct, m + 0.234 * h - ct]]).stream(s).point, c;
        }, c.scale(1070);
      };
      var Uo, Vo, Nn = {
        point: Et,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: function() {
          Vo = 0, Nn.lineStart = xd;
        },
        polygonEnd: function() {
          Nn.lineStart = Nn.lineEnd = Nn.point = Et, Uo += D(Vo / 2);
        }
      };
      function xd() {
        var t, e, n, r;
        Nn.point = function(a, u) {
          Nn.point = s, t = n = a, e = r = u;
        };
        function s(a, u) {
          Vo += r * a - n * u, n = a, r = u;
        }
        Nn.lineEnd = function() {
          s(t, e);
        };
      }
      var wi, Si, xi, Ci, Cd = {
        point: Ed,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: Et,
        polygonEnd: Et
      };
      function Ed(t, e) {
        t < wi && (wi = t), t > xi && (xi = t), e < Si && (Si = e), e > Ci && (Ci = e);
      }
      function kd() {
        var t = al(4.5), e = [], n = {
          point: r,
          lineStart: function() {
            n.point = s;
          },
          lineEnd: u,
          polygonStart: function() {
            n.lineEnd = l;
          },
          polygonEnd: function() {
            n.lineEnd = u, n.point = r;
          },
          pointRadius: function(c) {
            return t = al(c), n;
          },
          result: function() {
            if (e.length) {
              var c = e.join("");
              return e = [], c;
            }
          }
        };
        function r(c, d) {
          e.push("M", c, ",", d, t);
        }
        function s(c, d) {
          e.push("M", c, ",", d), n.point = a;
        }
        function a(c, d) {
          e.push("L", c, ",", d);
        }
        function u() {
          n.point = r;
        }
        function l() {
          e.push("Z");
        }
        return n;
      }
      function al(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var Xe = {
        point: Gn,
        lineStart: ll,
        lineEnd: ul,
        polygonStart: function() {
          Xe.lineStart = Md;
        },
        polygonEnd: function() {
          Xe.point = Gn, Xe.lineStart = ll, Xe.lineEnd = ul;
        }
      };
      function Gn(t, e) {
        Bn += t, Yn += e, ++gn;
      }
      function ll() {
        var t, e;
        Xe.point = function(r, s) {
          Xe.point = n, Gn(t = r, e = s);
        };
        function n(r, s) {
          var a = r - t, u = s - e, l = Math.sqrt(a * a + u * u);
          kn += l * (t + r) / 2, Mn += l * (e + s) / 2, sn += l, Gn(t = r, e = s);
        }
      }
      function ul() {
        Xe.point = Gn;
      }
      function Md() {
        var t, e, n, r;
        Xe.point = function(a, u) {
          Xe.point = s, Gn(t = n = a, e = r = u);
        };
        function s(a, u) {
          var l = a - n, c = u - r, d = Math.sqrt(l * l + c * c);
          kn += d * (n + a) / 2, Mn += d * (r + u) / 2, sn += d, d = r * a - n * u, sr += d * (n + a), ar += d * (r + u), Tn += d * 3, Gn(n = a, r = u);
        }
        Xe.lineEnd = function() {
          s(t, e);
        };
      }
      function Td(t) {
        var e = 4.5, n = {
          point: r,
          lineStart: function() {
            n.point = s;
          },
          lineEnd: u,
          polygonStart: function() {
            n.lineEnd = l;
          },
          polygonEnd: function() {
            n.lineEnd = u, n.point = r;
          },
          pointRadius: function(c) {
            return e = c, n;
          },
          result: Et
        };
        function r(c, d) {
          t.moveTo(c + e, d), t.arc(c, d, e, 0, Oe);
        }
        function s(c, d) {
          t.moveTo(c, d), n.point = a;
        }
        function a(c, d) {
          t.lineTo(c, d);
        }
        function u() {
          n.point = r;
        }
        function l() {
          t.closePath();
        }
        return n;
      }
      function cl(t) {
        var e = 0.5, n = Math.cos(30 * Mt), r = 16;
        function s(c) {
          return (r ? u : a)(c);
        }
        function a(c) {
          return dl(c, function(d, h) {
            d = t(d, h), c.point(d[0], d[1]);
          });
        }
        function u(c) {
          var d, h, g, m, w, M, v, _, S, T, x, k, I = {
            point: R,
            lineStart: O,
            lineEnd: G,
            polygonStart: function() {
              c.polygonStart(), I.lineStart = X;
            },
            polygonEnd: function() {
              c.polygonEnd(), I.lineStart = O;
            }
          };
          function R(rt, V) {
            rt = t(rt, V), c.point(rt[0], rt[1]);
          }
          function O() {
            _ = NaN, I.point = F, c.lineStart();
          }
          function F(rt, V) {
            var W = $n([rt, V]), Z = t(rt, V);
            l(_, S, v, T, x, k, _ = Z[0], S = Z[1], v = rt, T = W[0], x = W[1], k = W[2], r, c), c.point(_, S);
          }
          function G() {
            I.point = R, c.lineEnd();
          }
          function X() {
            O(), I.point = lt, I.lineEnd = et;
          }
          function lt(rt, V) {
            F(d = rt, V), h = _, g = S, m = T, w = x, M = k, I.point = F;
          }
          function et() {
            l(_, S, v, T, x, k, h, g, d, m, w, M, r, c), I.lineEnd = G, G();
          }
          return I;
        }
        function l(c, d, h, g, m, w, M, v, _, S, T, x, k, I) {
          var R = M - c, O = v - d, F = R * R + O * O;
          if (F > 4 * e && k--) {
            var G = g + S, X = m + T, lt = w + x, et = Math.sqrt(G * G + X * X + lt * lt), rt = Math.asin(lt /= et), V = D(D(lt) - 1) < ct || D(h - _) < ct ? (h + _) / 2 : Math.atan2(X, G), W = t(V, rt), Z = W[0], $ = W[1], Q = Z - c, gt = $ - d, Ct = O * Q - R * gt;
            (Ct * Ct / F > e || D((R * Q + O * gt) / F - 0.5) > 0.3 || g * S + m * T + w * x < n) && (l(c, d, h, g, m, w, Z, $, V, G /= et, X /= et, lt, k, I), I.point(Z, $), l(Z, $, V, G, X, lt, M, v, _, S, T, x, k, I));
          }
        }
        return s.precision = function(c) {
          return arguments.length ? (r = (e = c * c) > 0 && 16, s) : Math.sqrt(e);
        }, s;
      }
      o.geo.path = function() {
        var t = 4.5, e, n, r, s, a;
        function u(c) {
          return c && (typeof t == "function" && s.pointRadius(+t.apply(this, arguments)), (!a || !a.valid) && (a = r(s)), o.geo.stream(c, a)), s.result();
        }
        u.area = function(c) {
          return Uo = 0, o.geo.stream(c, r(Nn)), Uo;
        }, u.centroid = function(c) {
          return Bn = Yn = gn = kn = Mn = sn = sr = ar = Tn = 0, o.geo.stream(c, r(Xe)), Tn ? [sr / Tn, ar / Tn] : sn ? [kn / sn, Mn / sn] : gn ? [Bn / gn, Yn / gn] : [NaN, NaN];
        }, u.bounds = function(c) {
          return xi = Ci = -(wi = Si = 1 / 0), o.geo.stream(c, r(Cd)), [[wi, Si], [xi, Ci]];
        }, u.projection = function(c) {
          return arguments.length ? (r = (e = c) ? c.stream || Nd(c) : Kt, l()) : e;
        }, u.context = function(c) {
          return arguments.length ? (s = (n = c) == null ? new kd() : new Td(c), typeof t != "function" && s.pointRadius(t), l()) : n;
        }, u.pointRadius = function(c) {
          return arguments.length ? (t = typeof c == "function" ? c : (s.pointRadius(+c), +c), u) : t;
        };
        function l() {
          return a = null, u;
        }
        return u.projection(o.geo.albersUsa()).context(null);
      };
      function Nd(t) {
        var e = cl(function(n, r) {
          return t([n * Jt, r * Jt]);
        });
        return function(n) {
          return hl(e(n));
        };
      }
      o.geo.transform = function(t) {
        return {
          stream: function(e) {
            var n = new fl(e);
            for (var r in t) n[r] = t[r];
            return n;
          }
        };
      };
      function fl(t) {
        this.stream = t;
      }
      fl.prototype = {
        point: function(t, e) {
          this.stream.point(t, e);
        },
        sphere: function() {
          this.stream.sphere();
        },
        lineStart: function() {
          this.stream.lineStart();
        },
        lineEnd: function() {
          this.stream.lineEnd();
        },
        polygonStart: function() {
          this.stream.polygonStart();
        },
        polygonEnd: function() {
          this.stream.polygonEnd();
        }
      };
      function dl(t, e) {
        return {
          point: e,
          sphere: function() {
            t.sphere();
          },
          lineStart: function() {
            t.lineStart();
          },
          lineEnd: function() {
            t.lineEnd();
          },
          polygonStart: function() {
            t.polygonStart();
          },
          polygonEnd: function() {
            t.polygonEnd();
          }
        };
      }
      o.geo.projection = An, o.geo.projectionMutator = $o;
      function An(t) {
        return $o(function() {
          return t;
        })();
      }
      function $o(t) {
        var e, n, r, s = cl(function(F, G) {
          return F = e(F, G), [F[0] * a + w, M - F[1] * a];
        }), a = 150, u = 480, l = 250, c = 0, d = 0, h = 0, g = 0, m = 0, w, M, v = rl, _ = Kt, S = null, T = null, x;
        function k(F) {
          return F = r(F[0] * Mt, F[1] * Mt), [F[0] * a + w, M - F[1] * a];
        }
        function I(F) {
          return F = r.invert((F[0] - w) / a, (M - F[1]) / a), F && [F[0] * Jt, F[1] * Jt];
        }
        k.stream = function(F) {
          return x && (x.valid = !1), x = hl(v(n, s(_(F)))), x.valid = !0, x;
        }, k.clipAngle = function(F) {
          return arguments.length ? (v = F == null ? (S = F, rl) : Sd((S = +F) * Mt), O()) : S;
        }, k.clipExtent = function(F) {
          return arguments.length ? (T = F, _ = F ? ol(F[0][0], F[0][1], F[1][0], F[1][1]) : Kt, O()) : T;
        }, k.scale = function(F) {
          return arguments.length ? (a = +F, R()) : a;
        }, k.translate = function(F) {
          return arguments.length ? (u = +F[0], l = +F[1], R()) : [u, l];
        }, k.center = function(F) {
          return arguments.length ? (c = F[0] % 360 * Mt, d = F[1] % 360 * Mt, R()) : [c * Jt, d * Jt];
        }, k.rotate = function(F) {
          return arguments.length ? (h = F[0] % 360 * Mt, g = F[1] % 360 * Mt, m = F.length > 2 ? F[2] % 360 * Mt : 0, R()) : [h * Jt, g * Jt, m * Jt];
        }, o.rebind(k, s, "precision");
        function R() {
          r = Za(n = Bo(h, g, m), e);
          var F = e(c, d);
          return w = u - F[0] * a, M = l + F[1] * a, O();
        }
        function O() {
          return x && (x.valid = !1, x = null), k;
        }
        return function() {
          return e = t.apply(this, arguments), k.invert = e.invert && I, R();
        };
      }
      function hl(t) {
        return dl(t, function(e, n) {
          t.point(e * Mt, n * Mt);
        });
      }
      function kr(t, e) {
        return [t, e];
      }
      (o.geo.equirectangular = function() {
        return An(kr);
      }).raw = kr.invert = kr, o.geo.rotation = function(t) {
        t = Bo(t[0] % 360 * Mt, t[1] * Mt, t.length > 2 ? t[2] * Mt : 0);
        function e(n) {
          return n = t(n[0] * Mt, n[1] * Mt), n[0] *= Jt, n[1] *= Jt, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * Mt, n[1] * Mt), n[0] *= Jt, n[1] *= Jt, n;
        }, e;
      };
      function pl(t, e) {
        return [t > Nt ? t - Oe : t < -Nt ? t + Oe : t, e];
      }
      pl.invert = kr;
      function Bo(t, e, n) {
        return t ? e || n ? Za(ml(t), bl(e, n)) : ml(t) : e || n ? bl(e, n) : pl;
      }
      function gl(t) {
        return function(e, n) {
          return e += t, [e > Nt ? e - Oe : e < -Nt ? e + Oe : e, n];
        };
      }
      function ml(t) {
        var e = gl(t);
        return e.invert = gl(-t), e;
      }
      function bl(t, e) {
        var n = Math.cos(t), r = Math.sin(t), s = Math.cos(e), a = Math.sin(e);
        function u(l, c) {
          var d = Math.cos(c), h = Math.cos(l) * d, g = Math.sin(l) * d, m = Math.sin(c), w = m * n + h * r;
          return [Math.atan2(g * s - w * a, h * n - m * r), En(w * s + g * a)];
        }
        return u.invert = function(l, c) {
          var d = Math.cos(c), h = Math.cos(l) * d, g = Math.sin(l) * d, m = Math.sin(c), w = m * s - g * a;
          return [Math.atan2(g * s + m * a, h * n + w * r), En(w * n - h * r)];
        }, u;
      }
      o.geo.circle = function() {
        var t = [0, 0], e, n = 6, r;
        function s() {
          var a = typeof t == "function" ? t.apply(this, arguments) : t, u = Bo(-a[0] * Mt, -a[1] * Mt, 0).invert, l = [];
          return r(null, null, 1, {
            point: function(c, d) {
              l.push(c = u(c, d)), c[0] *= Jt, c[1] *= Jt;
            }
          }), {
            type: "Polygon",
            coordinates: [l]
          };
        }
        return s.origin = function(a) {
          return arguments.length ? (t = a, s) : t;
        }, s.angle = function(a) {
          return arguments.length ? (r = Yo((e = +a) * Mt, n * Mt), s) : e;
        }, s.precision = function(a) {
          return arguments.length ? (r = Yo(e * Mt, (n = +a) * Mt), s) : n;
        }, s.angle(90);
      };
      function Yo(t, e) {
        var n = Math.cos(t), r = Math.sin(t);
        return function(s, a, u, l) {
          var c = u * e;
          s != null ? (s = vl(n, s), a = vl(n, a), (u > 0 ? s < a : s > a) && (s += u * Oe)) : (s = t + u * Oe, a = t - 0.5 * c);
          for (var d, h = s; u > 0 ? h > a : h < a; h -= c)
            l.point((d = mi([n, -r * Math.cos(h), -r * Math.sin(h)]))[0], d[1]);
        };
      }
      function vl(t, e) {
        var n = $n(e);
        n[0] -= t, gi(n);
        var r = xa(-n[1]);
        return ((-n[2] < 0 ? -r : r) + 2 * Math.PI - ct) % (2 * Math.PI);
      }
      o.geo.distance = function(t, e) {
        var n = (e[0] - t[0]) * Mt, r = t[1] * Mt, s = e[1] * Mt, a = Math.sin(n), u = Math.cos(n), l = Math.sin(r), c = Math.cos(r), d = Math.sin(s), h = Math.cos(s), g;
        return Math.atan2(Math.sqrt((g = h * a) * g + (g = c * d - l * h * u) * g), l * d + c * h * u);
      }, o.geo.graticule = function() {
        var t, e, n, r, s, a, u, l, c = 10, d = c, h = 90, g = 360, m, w, M, v, _ = 2.5;
        function S() {
          return {
            type: "MultiLineString",
            coordinates: T()
          };
        }
        function T() {
          return o.range(Math.ceil(r / h) * h, n, h).map(M).concat(o.range(Math.ceil(l / g) * g, u, g).map(v)).concat(o.range(Math.ceil(e / c) * c, t, c).filter(function(x) {
            return D(x % h) > ct;
          }).map(m)).concat(o.range(Math.ceil(a / d) * d, s, d).filter(function(x) {
            return D(x % g) > ct;
          }).map(w));
        }
        return S.lines = function() {
          return T().map(function(x) {
            return {
              type: "LineString",
              coordinates: x
            };
          });
        }, S.outline = function() {
          return {
            type: "Polygon",
            coordinates: [M(r).concat(v(u).slice(1), M(n).reverse().slice(1), v(l).reverse().slice(1))]
          };
        }, S.extent = function(x) {
          return arguments.length ? S.majorExtent(x).minorExtent(x) : S.minorExtent();
        }, S.majorExtent = function(x) {
          return arguments.length ? (r = +x[0][0], n = +x[1][0], l = +x[0][1], u = +x[1][1], r > n && (x = r, r = n, n = x), l > u && (x = l, l = u, u = x), S.precision(_)) : [[r, l], [n, u]];
        }, S.minorExtent = function(x) {
          return arguments.length ? (e = +x[0][0], t = +x[1][0], a = +x[0][1], s = +x[1][1], e > t && (x = e, e = t, t = x), a > s && (x = a, a = s, s = x), S.precision(_)) : [[e, a], [t, s]];
        }, S.step = function(x) {
          return arguments.length ? S.majorStep(x).minorStep(x) : S.minorStep();
        }, S.majorStep = function(x) {
          return arguments.length ? (h = +x[0], g = +x[1], S) : [h, g];
        }, S.minorStep = function(x) {
          return arguments.length ? (c = +x[0], d = +x[1], S) : [c, d];
        }, S.precision = function(x) {
          return arguments.length ? (_ = +x, m = yl(a, s, 90), w = _l(e, t, _), M = yl(l, u, 90), v = _l(r, n, _), S) : _;
        }, S.majorExtent([[-180, -90 + ct], [180, 90 - ct]]).minorExtent([[-180, -80 - ct], [180, 80 + ct]]);
      };
      function yl(t, e, n) {
        var r = o.range(t, e - ct, n).concat(e);
        return function(s) {
          return r.map(function(a) {
            return [s, a];
          });
        };
      }
      function _l(t, e, n) {
        var r = o.range(t, e - ct, n).concat(e);
        return function(s) {
          return r.map(function(a) {
            return [a, s];
          });
        };
      }
      function Go(t) {
        return t.source;
      }
      function qo(t) {
        return t.target;
      }
      o.geo.greatArc = function() {
        var t = Go, e, n = qo, r;
        function s() {
          return {
            type: "LineString",
            coordinates: [e || t.apply(this, arguments), r || n.apply(this, arguments)]
          };
        }
        return s.distance = function() {
          return o.geo.distance(e || t.apply(this, arguments), r || n.apply(this, arguments));
        }, s.source = function(a) {
          return arguments.length ? (t = a, e = typeof a == "function" ? null : a, s) : t;
        }, s.target = function(a) {
          return arguments.length ? (n = a, r = typeof a == "function" ? null : a, s) : n;
        }, s.precision = function() {
          return arguments.length ? s : 0;
        }, s;
      }, o.geo.interpolate = function(t, e) {
        return Ad(t[0] * Mt, t[1] * Mt, e[0] * Mt, e[1] * Mt);
      };
      function Ad(t, e, n, r) {
        var s = Math.cos(e), a = Math.sin(e), u = Math.cos(r), l = Math.sin(r), c = s * Math.cos(t), d = s * Math.sin(t), h = u * Math.cos(n), g = u * Math.sin(n), m = 2 * Math.asin(Math.sqrt(Ea(r - e) + s * u * Ea(n - t))), w = 1 / Math.sin(m), M = m ? function(v) {
          var _ = Math.sin(v *= m) * w, S = Math.sin(m - v) * w, T = S * c + _ * h, x = S * d + _ * g, k = S * a + _ * l;
          return [Math.atan2(x, T) * Jt, Math.atan2(k, Math.sqrt(T * T + x * x)) * Jt];
        } : function() {
          return [t * Jt, e * Jt];
        };
        return M.distance = m, M;
      }
      o.geo.length = function(t) {
        return Wo = 0, o.geo.stream(t, lr), Wo;
      };
      var Wo, lr = {
        sphere: Et,
        point: Et,
        lineStart: Pd,
        lineEnd: Et,
        polygonStart: Et,
        polygonEnd: Et
      };
      function Pd() {
        var t, e, n;
        lr.point = function(s, a) {
          t = s * Mt, e = Math.sin(a *= Mt), n = Math.cos(a), lr.point = r;
        }, lr.lineEnd = function() {
          lr.point = lr.lineEnd = Et;
        };
        function r(s, a) {
          var u = Math.sin(a *= Mt), l = Math.cos(a), c = D((s *= Mt) - t), d = Math.cos(c);
          Wo += Math.atan2(Math.sqrt((c = l * Math.sin(c)) * c + (c = n * u - e * l * d) * c), e * u + n * l * d), t = s, e = u, n = l;
        }
      }
      function Mr(t, e) {
        function n(r, s) {
          var a = Math.cos(r), u = Math.cos(s), l = t(a * u);
          return [l * u * Math.sin(r), l * Math.sin(s)];
        }
        return n.invert = function(r, s) {
          var a = Math.sqrt(r * r + s * s), u = e(a), l = Math.sin(u), c = Math.cos(u);
          return [Math.atan2(r * l, a * c), Math.asin(a && s * l / a)];
        }, n;
      }
      var wl = Mr(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (o.geo.azimuthalEqualArea = function() {
        return An(wl);
      }).raw = wl;
      var Sl = Mr(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, Kt);
      (o.geo.azimuthalEquidistant = function() {
        return An(Sl);
      }).raw = Sl;
      function xl(t, e) {
        var n = Math.cos(t), r = function(l) {
          return Math.tan(Nt / 4 + l / 2);
        }, s = t === e ? Math.sin(t) : Math.log(n / Math.cos(e)) / Math.log(r(e) / r(t)), a = n * Math.pow(r(t), s) / s;
        if (!s) return Ei;
        function u(l, c) {
          a > 0 ? c < -re + ct && (c = -re + ct) : c > re - ct && (c = re - ct);
          var d = a / Math.pow(r(c), s);
          return [d * Math.sin(s * l), a - d * Math.cos(s * l)];
        }
        return u.invert = function(l, c) {
          var d = a - c, h = Sa(s) * Math.sqrt(l * l + d * d);
          return [Math.atan2(l, d) / s, 2 * Math.atan(Math.pow(a / h, 1 / s)) - re];
        }, u;
      }
      (o.geo.conicConformal = function() {
        return jo(xl);
      }).raw = xl;
      function Cl(t, e) {
        var n = Math.cos(t), r = t === e ? Math.sin(t) : (n - Math.cos(e)) / (e - t), s = n / r + t;
        if (D(r) < ct) return kr;
        function a(u, l) {
          var c = s - l;
          return [c * Math.sin(r * u), s - c * Math.cos(r * u)];
        }
        return a.invert = function(u, l) {
          var c = s - l;
          return [Math.atan2(u, c) / r, s - Sa(r) * Math.sqrt(u * u + c * c)];
        }, a;
      }
      (o.geo.conicEquidistant = function() {
        return jo(Cl);
      }).raw = Cl;
      var El = Mr(function(t) {
        return 1 / t;
      }, Math.atan);
      (o.geo.gnomonic = function() {
        return An(El);
      }).raw = El;
      function Ei(t, e) {
        return [t, Math.log(Math.tan(Nt / 4 + e / 2))];
      }
      Ei.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - re];
      };
      function kl(t) {
        var e = An(t), n = e.scale, r = e.translate, s = e.clipExtent, a;
        return e.scale = function() {
          var u = n.apply(e, arguments);
          return u === e ? a ? e.clipExtent(null) : e : u;
        }, e.translate = function() {
          var u = r.apply(e, arguments);
          return u === e ? a ? e.clipExtent(null) : e : u;
        }, e.clipExtent = function(u) {
          var l = s.apply(e, arguments);
          if (l === e) {
            if (a = u == null) {
              var c = Nt * n(), d = r();
              s([[d[0] - c, d[1] - c], [d[0] + c, d[1] + c]]);
            }
          } else a && (l = null);
          return l;
        }, e.clipExtent(null);
      }
      (o.geo.mercator = function() {
        return kl(Ei);
      }).raw = Ei;
      var Ml = Mr(function() {
        return 1;
      }, Math.asin);
      (o.geo.orthographic = function() {
        return An(Ml);
      }).raw = Ml;
      var Tl = Mr(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (o.geo.stereographic = function() {
        return An(Tl);
      }).raw = Tl;
      function Ho(t, e) {
        return [Math.log(Math.tan(Nt / 4 + e / 2)), -t];
      }
      Ho.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - re];
      }, (o.geo.transverseMercator = function() {
        var t = kl(Ho), e = t.center, n = t.rotate;
        return t.center = function(r) {
          return r ? e([-r[1], r[0]]) : (r = e(), [r[1], -r[0]]);
        }, t.rotate = function(r) {
          return r ? n([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = n(), [r[0], r[1], r[2] - 90]);
        }, n([0, 0, 90]);
      }).raw = Ho, o.geom = {};
      function ur(t) {
        return t[0];
      }
      function Tr(t) {
        return t[1];
      }
      o.geom.hull = function(t) {
        var e = ur, n = Tr;
        if (arguments.length) return r(t);
        function r(s) {
          if (s.length < 3) return [];
          var a = Gt(e), u = Gt(n), l, c = s.length, d = [], h = [];
          for (l = 0; l < c; l++)
            d.push([+a.call(this, s[l], l), +u.call(this, s[l], l), l]);
          for (d.sort(Ld), l = 0; l < c; l++) h.push([d[l][0], -d[l][1]]);
          var g = Nl(d), m = Nl(h), w = m[0] === g[0], M = m[m.length - 1] === g[g.length - 1], v = [];
          for (l = g.length - 1; l >= 0; --l) v.push(s[d[g[l]][2]]);
          for (l = +w; l < m.length - M; ++l) v.push(s[d[m[l]][2]]);
          return v;
        }
        return r.x = function(s) {
          return arguments.length ? (e = s, r) : e;
        }, r.y = function(s) {
          return arguments.length ? (n = s, r) : n;
        }, r;
      };
      function Nl(t) {
        for (var e = t.length, n = [0, 1], r = 2, s = 2; s < e; s++) {
          for (; r > 1 && yo(t[n[r - 2]], t[n[r - 1]], t[s]) <= 0; ) --r;
          n[r++] = s;
        }
        return n.slice(0, r);
      }
      function Ld(t, e) {
        return t[0] - e[0] || t[1] - e[1];
      }
      o.geom.polygon = function(t) {
        return fn(t, ki), t;
      };
      var ki = o.geom.polygon.prototype = [];
      ki.area = function() {
        for (var t = -1, e = this.length, n, r = this[e - 1], s = 0; ++t < e; )
          n = r, r = this[t], s += n[1] * r[0] - n[0] * r[1];
        return s * 0.5;
      }, ki.centroid = function(t) {
        var e = -1, n = this.length, r = 0, s = 0, a, u = this[n - 1], l;
        for (arguments.length || (t = -1 / (6 * this.area())); ++e < n; )
          a = u, u = this[e], l = a[0] * u[1] - u[0] * a[1], r += (a[0] + u[0]) * l, s += (a[1] + u[1]) * l;
        return [r * t, s * t];
      }, ki.clip = function(t) {
        for (var e, n = Al(t), r = -1, s = this.length - Al(this), a, u, l = this[s - 1], c, d, h; ++r < s; ) {
          for (e = t.slice(), t.length = 0, c = this[r], d = e[(u = e.length - n) - 1], a = -1; ++a < u; )
            h = e[a], Xo(h, l, c) ? (Xo(d, l, c) || t.push(Ko(d, h, l, c)), t.push(h)) : Xo(d, l, c) && t.push(Ko(d, h, l, c)), d = h;
          n && t.push(t[0]), l = c;
        }
        return t;
      };
      function Xo(t, e, n) {
        return (n[0] - e[0]) * (t[1] - e[1]) < (n[1] - e[1]) * (t[0] - e[0]);
      }
      function Ko(t, e, n, r) {
        var s = t[0], a = n[0], u = e[0] - s, l = r[0] - a, c = t[1], d = n[1], h = e[1] - c, g = r[1] - d, m = (l * (c - d) - g * (s - a)) / (g * u - l * h);
        return [s + m * u, c + m * h];
      }
      function Al(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var cr, qn, fr, Pl = [], Qo, Nr, Ll = [];
      function Fd() {
        Ni(this), this.edge = this.site = this.circle = null;
      }
      function Fl(t) {
        var e = Pl.pop() || new Fd();
        return e.site = t, e;
      }
      function Zo(t) {
        hr(t), fr.remove(t), Pl.push(t), Ni(t);
      }
      function Od(t) {
        var e = t.circle, n = e.x, r = e.cy, s = {
          x: n,
          y: r
        }, a = t.P, u = t.N, l = [t];
        Zo(t);
        for (var c = a; c.circle && D(n - c.circle.x) < ct && D(r - c.circle.cy) < ct; )
          a = c.P, l.unshift(c), Zo(c), c = a;
        l.unshift(c), hr(c);
        for (var d = u; d.circle && D(n - d.circle.x) < ct && D(r - d.circle.cy) < ct; )
          u = d.N, l.push(d), Zo(d), d = u;
        l.push(d), hr(d);
        var h = l.length, g;
        for (g = 1; g < h; ++g)
          d = l[g], c = l[g - 1], Mi(d.edge, c.site, d.site, s);
        c = l[0], d = l[h - 1], d.edge = Ar(c.site, d.site, null, s), dr(c), dr(d);
      }
      function Rd(t) {
        for (var e = t.x, n = t.y, r, s, a, u, l = fr._; l; )
          if (a = Ol(l, n) - e, a > ct) l = l.L;
          else if (u = e - Id(l, n), u > ct) {
            if (!l.R) {
              r = l;
              break;
            }
            l = l.R;
          } else {
            a > -ct ? (r = l.P, s = l) : u > -ct ? (r = l, s = l.N) : r = s = l;
            break;
          }
        var c = Fl(t);
        if (fr.insert(r, c), !(!r && !s)) {
          if (r === s) {
            hr(r), s = Fl(r.site), fr.insert(c, s), c.edge = s.edge = Ar(r.site, c.site), dr(r), dr(s);
            return;
          }
          if (!s) {
            c.edge = Ar(r.site, c.site);
            return;
          }
          hr(r), hr(s);
          var d = r.site, h = d.x, g = d.y, m = t.x - h, w = t.y - g, M = s.site, v = M.x - h, _ = M.y - g, S = 2 * (m * _ - w * v), T = m * m + w * w, x = v * v + _ * _, k = {
            x: (_ * T - w * x) / S + h,
            y: (m * x - v * T) / S + g
          };
          Mi(s.edge, d, M, k), c.edge = Ar(d, t, null, k), s.edge = Ar(t, M, null, k), dr(r), dr(s);
        }
      }
      function Ol(t, e) {
        var n = t.site, r = n.x, s = n.y, a = s - e;
        if (!a) return r;
        var u = t.P;
        if (!u) return -1 / 0;
        n = u.site;
        var l = n.x, c = n.y, d = c - e;
        if (!d) return l;
        var h = l - r, g = 1 / a - 1 / d, m = h / d;
        return g ? (-m + Math.sqrt(m * m - 2 * g * (h * h / (-2 * d) - c + d / 2 + s - a / 2))) / g + r : (r + l) / 2;
      }
      function Id(t, e) {
        var n = t.N;
        if (n) return Ol(n, e);
        var r = t.site;
        return r.y === e ? r.x : 1 / 0;
      }
      function Rl(t) {
        this.site = t, this.edges = [];
      }
      Rl.prototype.prepare = function() {
        for (var t = this.edges, e = t.length, n; e--; )
          n = t[e].edge, (!n.b || !n.a) && t.splice(e, 1);
        return t.sort(Il), t.length;
      };
      function zd(t) {
        for (var e = t[0][0], n = t[1][0], r = t[0][1], s = t[1][1], a, u, l, c, d = qn, h = d.length, g, m, w, M, v, _; h--; )
          if (g = d[h], !(!g || !g.prepare()))
            for (w = g.edges, M = w.length, m = 0; m < M; )
              _ = w[m].end(), l = _.x, c = _.y, v = w[++m % M].start(), a = v.x, u = v.y, (D(l - a) > ct || D(c - u) > ct) && (w.splice(m, 0, new Ti(Vd(g.site, _, D(l - e) < ct && s - c > ct ? {
                x: e,
                y: D(a - e) < ct ? u : s
              } : D(c - s) < ct && n - l > ct ? {
                x: D(u - s) < ct ? a : n,
                y: s
              } : D(l - n) < ct && c - r > ct ? {
                x: n,
                y: D(a - n) < ct ? u : r
              } : D(c - r) < ct && l - e > ct ? {
                x: D(u - r) < ct ? a : e,
                y: r
              } : null), g.site, null)), ++M);
      }
      function Il(t, e) {
        return e.angle - t.angle;
      }
      function Dd() {
        Ni(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function dr(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var r = e.site, s = t.site, a = n.site;
          if (r !== a) {
            var u = s.x, l = s.y, c = r.x - u, d = r.y - l, h = a.x - u, _ = a.y - l, g = 2 * (c * _ - d * h);
            if (!(g >= -Xr)) {
              var m = c * c + d * d, w = h * h + _ * _, M = (_ * m - d * w) / g, v = (c * w - h * m) / g, _ = v + l, S = Ll.pop() || new Dd();
              S.arc = t, S.site = s, S.x = M + u, S.y = _ + Math.sqrt(M * M + v * v), S.cy = _, t.circle = S;
              for (var T = null, x = Nr._; x; )
                if (S.y < x.y || S.y === x.y && S.x <= x.x)
                  if (x.L) x = x.L;
                  else {
                    T = x.P;
                    break;
                  }
                else if (x.R) x = x.R;
                else {
                  T = x;
                  break;
                }
              Nr.insert(T, S), T || (Qo = S);
            }
          }
        }
      }
      function hr(t) {
        var e = t.circle;
        e && (e.P || (Qo = e.N), Nr.remove(e), Ll.push(e), Ni(e), t.circle = null);
      }
      function jd(t) {
        for (var e = cr, n = il(t[0][0], t[0][1], t[1][0], t[1][1]), r = e.length, s; r--; )
          s = e[r], (!Ud(s, t) || !n(s) || D(s.a.x - s.b.x) < ct && D(s.a.y - s.b.y) < ct) && (s.a = s.b = null, e.splice(r, 1));
      }
      function Ud(t, e) {
        var n = t.b;
        if (n) return !0;
        var r = t.a, s = e[0][0], a = e[1][0], u = e[0][1], l = e[1][1], c = t.l, d = t.r, h = c.x, g = c.y, m = d.x, w = d.y, M = (h + m) / 2, v = (g + w) / 2, _, S;
        if (w === g) {
          if (M < s || M >= a) return;
          if (h > m) {
            if (!r) r = {
              x: M,
              y: u
            };
            else if (r.y >= l) return;
            n = {
              x: M,
              y: l
            };
          } else {
            if (!r) r = {
              x: M,
              y: l
            };
            else if (r.y < u) return;
            n = {
              x: M,
              y: u
            };
          }
        } else if (_ = (h - m) / (w - g), S = v - _ * M, _ < -1 || _ > 1)
          if (h > m) {
            if (!r) r = {
              x: (u - S) / _,
              y: u
            };
            else if (r.y >= l) return;
            n = {
              x: (l - S) / _,
              y: l
            };
          } else {
            if (!r) r = {
              x: (l - S) / _,
              y: l
            };
            else if (r.y < u) return;
            n = {
              x: (u - S) / _,
              y: u
            };
          }
        else if (g < w) {
          if (!r) r = {
            x: s,
            y: _ * s + S
          };
          else if (r.x >= a) return;
          n = {
            x: a,
            y: _ * a + S
          };
        } else {
          if (!r) r = {
            x: a,
            y: _ * a + S
          };
          else if (r.x < s) return;
          n = {
            x: s,
            y: _ * s + S
          };
        }
        return t.a = r, t.b = n, !0;
      }
      function zl(t, e) {
        this.l = t, this.r = e, this.a = this.b = null;
      }
      function Ar(t, e, n, r) {
        var s = new zl(t, e);
        return cr.push(s), n && Mi(s, t, e, n), r && Mi(s, e, t, r), qn[t.i].edges.push(new Ti(s, t, e)), qn[e.i].edges.push(new Ti(s, e, t)), s;
      }
      function Vd(t, e, n) {
        var r = new zl(t, null);
        return r.a = e, r.b = n, cr.push(r), r;
      }
      function Mi(t, e, n, r) {
        !t.a && !t.b ? (t.a = r, t.l = e, t.r = n) : t.l === n ? t.b = r : t.a = r;
      }
      function Ti(t, e, n) {
        var r = t.a, s = t.b;
        this.edge = t, this.site = e, this.angle = n ? Math.atan2(n.y - e.y, n.x - e.x) : t.l === e ? Math.atan2(s.x - r.x, r.y - s.y) : Math.atan2(r.x - s.x, s.y - r.y);
      }
      Ti.prototype = {
        start: function() {
          return this.edge.l === this.site ? this.edge.a : this.edge.b;
        },
        end: function() {
          return this.edge.l === this.site ? this.edge.b : this.edge.a;
        }
      };
      function Jo() {
        this._ = null;
      }
      function Ni(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      Jo.prototype = {
        insert: function(t, e) {
          var n, r, s;
          if (t) {
            if (e.P = t, e.N = t.N, t.N && (t.N.P = e), t.N = e, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = e;
            } else
              t.R = e;
            n = t;
          } else this._ ? (t = Dl(this._), e.P = null, e.N = t, t.P = t.L = e, n = t) : (e.P = e.N = null, this._ = e, n = null);
          for (e.L = e.R = null, e.U = n, e.C = !0, t = e; n && n.C; )
            r = n.U, n === r.L ? (s = r.R, s && s.C ? (n.C = s.C = !1, r.C = !0, t = r) : (t === n.R && (Pr(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Lr(this, r))) : (s = r.L, s && s.C ? (n.C = s.C = !1, r.C = !0, t = r) : (t === n.L && (Lr(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Pr(this, r))), n = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var e = t.U, n, r = t.L, s = t.R, a, u;
          if (r ? s ? a = Dl(s) : a = r : a = s, e ? e.L === t ? e.L = a : e.R = a : this._ = a, r && s ? (u = a.C, a.C = t.C, a.L = r, r.U = a, a !== s ? (e = a.U, a.U = t.U, t = a.R, e.L = t, a.R = s, s.U = a) : (a.U = e, e = a, t = a.R)) : (u = t.C, t = a), t && (t.U = e), !u) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === e.L) {
                if (n = e.R, n.C && (n.C = !1, e.C = !0, Pr(this, e), n = e.R), n.L && n.L.C || n.R && n.R.C) {
                  (!n.R || !n.R.C) && (n.L.C = !1, n.C = !0, Lr(this, n), n = e.R), n.C = e.C, e.C = n.R.C = !1, Pr(this, e), t = this._;
                  break;
                }
              } else if (n = e.L, n.C && (n.C = !1, e.C = !0, Lr(this, e), n = e.L), n.L && n.L.C || n.R && n.R.C) {
                (!n.L || !n.L.C) && (n.R.C = !1, n.C = !0, Pr(this, n), n = e.L), n.C = e.C, e.C = n.L.C = !1, Lr(this, e), t = this._;
                break;
              }
              n.C = !0, t = e, e = e.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function Pr(t, e) {
        var n = e, r = e.R, s = n.U;
        s ? s.L === n ? s.L = r : s.R = r : t._ = r, r.U = s, n.U = r, n.R = r.L, n.R && (n.R.U = n), r.L = n;
      }
      function Lr(t, e) {
        var n = e, r = e.L, s = n.U;
        s ? s.L === n ? s.L = r : s.R = r : t._ = r, r.U = s, n.U = r, n.L = r.R, n.L && (n.L.U = n), r.R = n;
      }
      function Dl(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function ts(t, e) {
        var n = t.sort($d).pop(), r, s, a;
        for (cr = [], qn = new Array(t.length), fr = new Jo(), Nr = new Jo(); ; )
          if (a = Qo, n && (!a || n.y < a.y || n.y === a.y && n.x < a.x))
            (n.x !== r || n.y !== s) && (qn[n.i] = new Rl(n), Rd(n), r = n.x, s = n.y), n = t.pop();
          else if (a)
            Od(a.arc);
          else
            break;
        e && (jd(e), zd(e));
        var u = {
          cells: qn,
          edges: cr
        };
        return fr = Nr = cr = qn = null, u;
      }
      function $d(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      o.geom.voronoi = function(t) {
        var e = ur, n = Tr, r = e, s = n, a = Ai;
        if (t) return u(t);
        function u(c) {
          var d = new Array(c.length), h = a[0][0], g = a[0][1], m = a[1][0], w = a[1][1];
          return ts(l(c), a).cells.forEach(function(M, v) {
            var _ = M.edges, S = M.site, T = d[v] = _.length ? _.map(function(x) {
              var k = x.start();
              return [k.x, k.y];
            }) : S.x >= h && S.x <= m && S.y >= g && S.y <= w ? [[h, w], [m, w], [m, g], [h, g]] : [];
            T.point = c[v];
          }), d;
        }
        function l(c) {
          return c.map(function(d, h) {
            return {
              x: Math.round(r(d, h) / ct) * ct,
              y: Math.round(s(d, h) / ct) * ct,
              i: h
            };
          });
        }
        return u.links = function(c) {
          return ts(l(c)).edges.filter(function(d) {
            return d.l && d.r;
          }).map(function(d) {
            return {
              source: c[d.l.i],
              target: c[d.r.i]
            };
          });
        }, u.triangles = function(c) {
          var d = [];
          return ts(l(c)).cells.forEach(function(h, g) {
            for (var m = h.site, w = h.edges.sort(Il), M = -1, v = w.length, _, S = w[v - 1].edge, T = S.l === m ? S.r : S.l; ++M < v; )
              _ = T, S = w[M].edge, T = S.l === m ? S.r : S.l, g < _.i && g < T.i && Bd(m, _, T) < 0 && d.push([c[g], c[_.i], c[T.i]]);
          }), d;
        }, u.x = function(c) {
          return arguments.length ? (r = Gt(e = c), u) : e;
        }, u.y = function(c) {
          return arguments.length ? (s = Gt(n = c), u) : n;
        }, u.clipExtent = function(c) {
          return arguments.length ? (a = c ?? Ai, u) : a === Ai ? null : a;
        }, u.size = function(c) {
          return arguments.length ? u.clipExtent(c && [[0, 0], c]) : a === Ai ? null : a && a[1];
        }, u;
      };
      var Ai = [[-1e6, -1e6], [1e6, 1e6]];
      function Bd(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      o.geom.delaunay = function(t) {
        return o.geom.voronoi().triangles(t);
      }, o.geom.quadtree = function(t, e, n, r, s) {
        var a = ur, u = Tr, l;
        if (l = arguments.length)
          return a = Yd, u = Gd, l === 3 && (s = n, r = e, n = e = 0), c(t);
        function c(d) {
          var h, g = Gt(a), m = Gt(u), w, M, v, _, S, T, x, k;
          if (e != null)
            S = e, T = n, x = r, k = s;
          else if (x = k = -(S = T = 1 / 0), w = [], M = [], _ = d.length, l) for (v = 0; v < _; ++v)
            h = d[v], h.x < S && (S = h.x), h.y < T && (T = h.y), h.x > x && (x = h.x), h.y > k && (k = h.y), w.push(h.x), M.push(h.y);
          else for (v = 0; v < _; ++v) {
            var I = +g(h = d[v], v), R = +m(h, v);
            I < S && (S = I), R < T && (T = R), I > x && (x = I), R > k && (k = R), w.push(I), M.push(R);
          }
          var O = x - S, F = k - T;
          O > F ? k = T + O : x = S + F;
          function G(et, rt, V, W, Z, $, Q, gt) {
            if (!(isNaN(V) || isNaN(W)))
              if (et.leaf) {
                var Ct = et.x, At = et.y;
                if (Ct != null)
                  if (D(Ct - V) + D(At - W) < 0.01)
                    X(et, rt, V, W, Z, $, Q, gt);
                  else {
                    var $t = et.point;
                    et.x = et.y = et.point = null, X(et, $t, Ct, At, Z, $, Q, gt), X(et, rt, V, W, Z, $, Q, gt);
                  }
                else
                  et.x = V, et.y = W, et.point = rt;
              } else
                X(et, rt, V, W, Z, $, Q, gt);
          }
          function X(et, rt, V, W, Z, $, Q, gt) {
            var Ct = (Z + Q) * 0.5, At = ($ + gt) * 0.5, $t = V >= Ct, qt = W >= At, we = qt << 1 | $t;
            et.leaf = !1, et = et.nodes[we] || (et.nodes[we] = jl()), $t ? Z = Ct : Q = Ct, qt ? $ = At : gt = At, G(et, rt, V, W, Z, $, Q, gt);
          }
          var lt = jl();
          if (lt.add = function(et) {
            G(lt, et, +g(et, ++v), +m(et, v), S, T, x, k);
          }, lt.visit = function(et) {
            Fr(et, lt, S, T, x, k);
          }, lt.find = function(et) {
            return qd(lt, et[0], et[1], S, T, x, k);
          }, v = -1, e == null) {
            for (; ++v < _; )
              G(lt, d[v], w[v], M[v], S, T, x, k);
            --v;
          } else d.forEach(lt.add);
          return w = M = d = h = null, lt;
        }
        return c.x = function(d) {
          return arguments.length ? (a = d, c) : a;
        }, c.y = function(d) {
          return arguments.length ? (u = d, c) : u;
        }, c.extent = function(d) {
          return arguments.length ? (d == null ? e = n = r = s = null : (e = +d[0][0], n = +d[0][1], r = +d[1][0], s = +d[1][1]), c) : e == null ? null : [[e, n], [r, s]];
        }, c.size = function(d) {
          return arguments.length ? (d == null ? e = n = r = s = null : (e = n = 0, r = +d[0], s = +d[1]), c) : e == null ? null : [r - e, s - n];
        }, c;
      };
      function Yd(t) {
        return t.x;
      }
      function Gd(t) {
        return t.y;
      }
      function jl() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function Fr(t, e, n, r, s, a) {
        if (!t(e, n, r, s, a)) {
          var u = (n + s) * 0.5, l = (r + a) * 0.5, c = e.nodes;
          c[0] && Fr(t, c[0], n, r, u, l), c[1] && Fr(t, c[1], u, r, s, l), c[2] && Fr(t, c[2], n, l, u, a), c[3] && Fr(t, c[3], u, l, s, a);
        }
      }
      function qd(t, e, n, r, s, a, u) {
        var l = 1 / 0, c;
        return (function d(h, g, m, w, M) {
          if (!(g > a || m > u || w < r || M < s)) {
            if (v = h.point) {
              var v, _ = e - h.x, S = n - h.y, T = _ * _ + S * S;
              if (T < l) {
                var x = Math.sqrt(l = T);
                r = e - x, s = n - x, a = e + x, u = n + x, c = v;
              }
            }
            for (var k = h.nodes, I = (g + w) * 0.5, R = (m + M) * 0.5, O = e >= I, F = n >= R, G = F << 1 | O, X = G + 4; G < X; ++G)
              if (h = k[G & 3]) switch (G & 3) {
                case 0:
                  d(h, g, m, I, R);
                  break;
                case 1:
                  d(h, I, m, w, R);
                  break;
                case 2:
                  d(h, g, R, I, M);
                  break;
                case 3:
                  d(h, I, R, w, M);
                  break;
              }
          }
        })(t, r, s, a, u), c;
      }
      o.interpolateRgb = es;
      function es(t, e) {
        t = o.rgb(t), e = o.rgb(e);
        var n = t.r, r = t.g, s = t.b, a = e.r - n, u = e.g - r, l = e.b - s;
        return function(c) {
          return "#" + ir(Math.round(n + a * c)) + ir(Math.round(r + u * c)) + ir(Math.round(s + l * c));
        };
      }
      o.interpolateObject = Ul;
      function Ul(t, e) {
        var n = {}, r = {}, s;
        for (s in t)
          s in e ? n[s] = Wn(t[s], e[s]) : r[s] = t[s];
        for (s in e)
          s in t || (r[s] = e[s]);
        return function(a) {
          for (s in n) r[s] = n[s](a);
          return r;
        };
      }
      o.interpolateNumber = mn;
      function mn(t, e) {
        return t = +t, e = +e, function(n) {
          return t * (1 - n) + e * n;
        };
      }
      o.interpolateString = Vl;
      function Vl(t, e) {
        var n = ns.lastIndex = rs.lastIndex = 0, r, s, a, u = -1, l = [], c = [];
        for (t = t + "", e = e + ""; (r = ns.exec(t)) && (s = rs.exec(e)); )
          (a = s.index) > n && (a = e.slice(n, a), l[u] ? l[u] += a : l[++u] = a), (r = r[0]) === (s = s[0]) ? l[u] ? l[u] += s : l[++u] = s : (l[++u] = null, c.push({
            i: u,
            x: mn(r, s)
          })), n = rs.lastIndex;
        return n < e.length && (a = e.slice(n), l[u] ? l[u] += a : l[++u] = a), l.length < 2 ? c[0] ? (e = c[0].x, function(d) {
          return e(d) + "";
        }) : function() {
          return e;
        } : (e = c.length, function(d) {
          for (var h = 0, g; h < e; ++h) l[(g = c[h]).i] = g.x(d);
          return l.join("");
        });
      }
      var ns = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, rs = new RegExp(ns.source, "g");
      o.interpolate = Wn;
      function Wn(t, e) {
        for (var n = o.interpolators.length, r; --n >= 0 && !(r = o.interpolators[n](t, e)); ) ;
        return r;
      }
      o.interpolators = [function(t, e) {
        var n = typeof e;
        return (n === "string" ? ti.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? es : Vl : e instanceof jn ? es : Array.isArray(e) ? Pi : n === "object" && isNaN(e) ? Ul : mn)(t, e);
      }], o.interpolateArray = Pi;
      function Pi(t, e) {
        var n = [], r = [], s = t.length, a = e.length, u = Math.min(t.length, e.length), l;
        for (l = 0; l < u; ++l) n.push(Wn(t[l], e[l]));
        for (; l < s; ++l) r[l] = t[l];
        for (; l < a; ++l) r[l] = e[l];
        return function(c) {
          for (l = 0; l < u; ++l) r[l] = n[l](c);
          return r;
        };
      }
      var $l = function() {
        return Kt;
      }, Wd = o.map({
        linear: $l,
        poly: Jd,
        quad: function() {
          return Kd;
        },
        cubic: function() {
          return Qd;
        },
        sin: function() {
          return th;
        },
        exp: function() {
          return eh;
        },
        circle: function() {
          return nh;
        },
        elastic: rh,
        back: ih,
        bounce: function() {
          return oh;
        }
      }), Hd = o.map({
        in: Kt,
        out: Bl,
        "in-out": Yl,
        "out-in": function(t) {
          return Yl(Bl(t));
        }
      });
      o.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, r = e >= 0 ? t.slice(e + 1) : "in";
        return n = Wd.get(n) || $l, r = Hd.get(r) || Kt, Xd(r(n.apply(null, f.call(arguments, 1))));
      };
      function Xd(t) {
        return function(e) {
          return e <= 0 ? 0 : e >= 1 ? 1 : t(e);
        };
      }
      function Bl(t) {
        return function(e) {
          return 1 - t(1 - e);
        };
      }
      function Yl(t) {
        return function(e) {
          return 0.5 * (e < 0.5 ? t(2 * e) : 2 - t(2 - 2 * e));
        };
      }
      function Kd(t) {
        return t * t;
      }
      function Qd(t) {
        return t * t * t;
      }
      function Zd(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var e = t * t, n = e * t;
        return 4 * (t < 0.5 ? n : 3 * (t - e) + n - 0.75);
      }
      function Jd(t) {
        return function(e) {
          return Math.pow(e, t);
        };
      }
      function th(t) {
        return 1 - Math.cos(t * re);
      }
      function eh(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function nh(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function rh(t, e) {
        var n;
        return arguments.length < 2 && (e = 0.45), arguments.length ? n = e / Oe * Math.asin(1 / t) : (t = 1, n = e / 4), function(r) {
          return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - n) * Oe / e);
        };
      }
      function ih(t) {
        return t || (t = 1.70158), function(e) {
          return e * e * ((t + 1) * e - t);
        };
      }
      function oh(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      o.interpolateHcl = sh;
      function sh(t, e) {
        t = o.hcl(t), e = o.hcl(e);
        var n = t.h, r = t.c, s = t.l, a = e.h - n, u = e.c - r, l = e.l - s;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.c : r), isNaN(a) ? (a = 0, n = isNaN(n) ? e.h : n) : a > 180 ? a -= 360 : a < -180 && (a += 360), function(c) {
          return Eo(n + a * c, r + u * c, s + l * c) + "";
        };
      }
      o.interpolateHsl = ah;
      function ah(t, e) {
        t = o.hsl(t), e = o.hsl(e);
        var n = t.h, r = t.s, s = t.l, a = e.h - n, u = e.s - r, l = e.l - s;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.s : r), isNaN(a) ? (a = 0, n = isNaN(n) ? e.h : n) : a > 180 ? a -= 360 : a < -180 && (a += 360), function(c) {
          return xo(n + a * c, r + u * c, s + l * c) + "";
        };
      }
      o.interpolateLab = lh;
      function lh(t, e) {
        t = o.lab(t), e = o.lab(e);
        var n = t.l, r = t.a, s = t.b, a = e.l - n, u = e.a - r, l = e.b - s;
        return function(c) {
          return Pa(n + a * c, r + u * c, s + l * c) + "";
        };
      }
      o.interpolateRound = Gl;
      function Gl(t, e) {
        return e -= t, function(n) {
          return Math.round(t + e * n);
        };
      }
      o.transform = function(t) {
        var e = b.createElementNS(o.ns.prefix.svg, "g");
        return (o.transform = function(n) {
          if (n != null) {
            e.setAttribute("transform", n);
            var r = e.transform.baseVal.consolidate();
          }
          return new ql(r ? r.matrix : ch);
        })(t);
      };
      function ql(t) {
        var e = [t.a, t.b], n = [t.c, t.d], r = Hl(e), s = Wl(e, n), a = Hl(uh(n, e, -s)) || 0;
        e[0] * n[1] < n[0] * e[1] && (e[0] *= -1, e[1] *= -1, r *= -1, s *= -1), this.rotate = (r ? Math.atan2(e[1], e[0]) : Math.atan2(-n[0], n[1])) * Jt, this.translate = [t.e, t.f], this.scale = [r, a], this.skew = a ? Math.atan2(s, a) * Jt : 0;
      }
      ql.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function Wl(t, e) {
        return t[0] * e[0] + t[1] * e[1];
      }
      function Hl(t) {
        var e = Math.sqrt(Wl(t, t));
        return e && (t[0] /= e, t[1] /= e), e;
      }
      function uh(t, e, n) {
        return t[0] += n * e[0], t[1] += n * e[1], t;
      }
      var ch = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      o.interpolateTransform = Xl;
      function pr(t) {
        return t.length ? t.pop() + "," : "";
      }
      function fh(t, e, n, r) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var s = n.push("translate(", null, ",", null, ")");
          r.push({
            i: s - 4,
            x: mn(t[0], e[0])
          }, {
            i: s - 2,
            x: mn(t[1], e[1])
          });
        } else (e[0] || e[1]) && n.push("translate(" + e + ")");
      }
      function dh(t, e, n, r) {
        t !== e ? (t - e > 180 ? e += 360 : e - t > 180 && (t += 360), r.push({
          i: n.push(pr(n) + "rotate(", null, ")") - 2,
          x: mn(t, e)
        })) : e && n.push(pr(n) + "rotate(" + e + ")");
      }
      function hh(t, e, n, r) {
        t !== e ? r.push({
          i: n.push(pr(n) + "skewX(", null, ")") - 2,
          x: mn(t, e)
        }) : e && n.push(pr(n) + "skewX(" + e + ")");
      }
      function ph(t, e, n, r) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var s = n.push(pr(n) + "scale(", null, ",", null, ")");
          r.push({
            i: s - 4,
            x: mn(t[0], e[0])
          }, {
            i: s - 2,
            x: mn(t[1], e[1])
          });
        } else (e[0] !== 1 || e[1] !== 1) && n.push(pr(n) + "scale(" + e + ")");
      }
      function Xl(t, e) {
        var n = [], r = [];
        return t = o.transform(t), e = o.transform(e), fh(t.translate, e.translate, n, r), dh(t.rotate, e.rotate, n, r), hh(t.skew, e.skew, n, r), ph(t.scale, e.scale, n, r), t = e = null, function(s) {
          for (var a = -1, u = r.length, l; ++a < u; ) n[(l = r[a]).i] = l.x(s);
          return n.join("");
        };
      }
      function gh(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return (n - t) / e;
        };
      }
      function mh(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return Math.max(0, Math.min(1, (n - t) / e));
        };
      }
      o.layout = {}, o.layout.bundle = function() {
        return function(t) {
          for (var e = [], n = -1, r = t.length; ++n < r; ) e.push(bh(t[n]));
          return e;
        };
      };
      function bh(t) {
        for (var e = t.source, n = t.target, r = vh(e, n), s = [e]; e !== r; )
          e = e.parent, s.push(e);
        for (var a = s.length; n !== r; )
          s.splice(a, 0, n), n = n.parent;
        return s;
      }
      function Kl(t) {
        for (var e = [], n = t.parent; n != null; )
          e.push(t), t = n, n = n.parent;
        return e.push(t), e;
      }
      function vh(t, e) {
        if (t === e) return t;
        for (var n = Kl(t), r = Kl(e), s = n.pop(), a = r.pop(), u = null; s === a; )
          u = s, s = n.pop(), a = r.pop();
        return u;
      }
      o.layout.chord = function() {
        var t = {}, e, n, r, s, a = 0, u, l, c;
        function d() {
          var g = {}, m = [], w = o.range(s), M = [], v, _, S, T, x;
          for (e = [], n = [], v = 0, T = -1; ++T < s; ) {
            for (_ = 0, x = -1; ++x < s; )
              _ += r[T][x];
            m.push(_), M.push(o.range(s)), v += _;
          }
          for (u && w.sort(function(lt, et) {
            return u(m[lt], m[et]);
          }), l && M.forEach(function(lt, et) {
            lt.sort(function(rt, V) {
              return l(r[et][rt], r[et][V]);
            });
          }), v = (Oe - a * s) / v, _ = 0, T = -1; ++T < s; ) {
            for (S = _, x = -1; ++x < s; ) {
              var k = w[T], I = M[k][x], R = r[k][I], O = _, F = _ += R * v;
              g[k + "-" + I] = {
                index: k,
                subindex: I,
                startAngle: O,
                endAngle: F,
                value: R
              };
            }
            n[k] = {
              index: k,
              startAngle: S,
              endAngle: _,
              value: m[k]
            }, _ += a;
          }
          for (T = -1; ++T < s; )
            for (x = T - 1; ++x < s; ) {
              var G = g[T + "-" + x], X = g[x + "-" + T];
              (G.value || X.value) && e.push(G.value < X.value ? {
                source: X,
                target: G
              } : {
                source: G,
                target: X
              });
            }
          c && h();
        }
        function h() {
          e.sort(function(g, m) {
            return c((g.source.value + g.target.value) / 2, (m.source.value + m.target.value) / 2);
          });
        }
        return t.matrix = function(g) {
          return arguments.length ? (s = (r = g) && r.length, e = n = null, t) : r;
        }, t.padding = function(g) {
          return arguments.length ? (a = g, e = n = null, t) : a;
        }, t.sortGroups = function(g) {
          return arguments.length ? (u = g, e = n = null, t) : u;
        }, t.sortSubgroups = function(g) {
          return arguments.length ? (l = g, e = null, t) : l;
        }, t.sortChords = function(g) {
          return arguments.length ? (c = g, e && h(), t) : c;
        }, t.chords = function() {
          return e || d(), e;
        }, t.groups = function() {
          return n || d(), n;
        }, t;
      }, o.layout.force = function() {
        var t = {}, e = o.dispatch("start", "tick", "end"), n, r = [1, 1], s, a, u = 0.9, l = xh, c = Ch, d = -30, h = Eh, g = 0.1, m = 0.64, w = [], M = [], v, _, S;
        function T(k) {
          return function(I, R, O, F) {
            if (I.point !== k) {
              var G = I.cx - k.x, X = I.cy - k.y, lt = F - R, et = G * G + X * X;
              if (lt * lt / m < et) {
                if (et < h) {
                  var rt = I.charge / et;
                  k.px -= G * rt, k.py -= X * rt;
                }
                return !0;
              }
              if (I.point && et && et < h) {
                var rt = I.pointCharge / et;
                k.px -= G * rt, k.py -= X * rt;
              }
            }
            return !I.charge;
          };
        }
        t.tick = function() {
          if ((a *= 0.99) < 5e-3)
            return n = null, e.end({
              type: "end",
              alpha: a = 0
            }), !0;
          var k = w.length, I = M.length, R, O, F, G, X, lt, et, rt, V;
          for (O = 0; O < I; ++O)
            F = M[O], G = F.source, X = F.target, rt = X.x - G.x, V = X.y - G.y, (lt = rt * rt + V * V) && (lt = a * _[O] * ((lt = Math.sqrt(lt)) - v[O]) / lt, rt *= lt, V *= lt, X.x -= rt * (et = G.weight + X.weight ? G.weight / (G.weight + X.weight) : 0.5), X.y -= V * et, G.x += rt * (et = 1 - et), G.y += V * et);
          if ((et = a * g) && (rt = r[0] / 2, V = r[1] / 2, O = -1, et))
            for (; ++O < k; )
              F = w[O], F.x += (rt - F.x) * et, F.y += (V - F.y) * et;
          if (d)
            for (Ql(R = o.geom.quadtree(w), a, S), O = -1; ++O < k; )
              (F = w[O]).fixed || R.visit(T(F));
          for (O = -1; ++O < k; )
            F = w[O], F.fixed ? (F.x = F.px, F.y = F.py) : (F.x -= (F.px - (F.px = F.x)) * u, F.y -= (F.py - (F.py = F.y)) * u);
          e.tick({
            type: "tick",
            alpha: a
          });
        }, t.nodes = function(k) {
          return arguments.length ? (w = k, t) : w;
        }, t.links = function(k) {
          return arguments.length ? (M = k, t) : M;
        }, t.size = function(k) {
          return arguments.length ? (r = k, t) : r;
        }, t.linkDistance = function(k) {
          return arguments.length ? (l = typeof k == "function" ? k : +k, t) : l;
        }, t.distance = t.linkDistance, t.linkStrength = function(k) {
          return arguments.length ? (c = typeof k == "function" ? k : +k, t) : c;
        }, t.friction = function(k) {
          return arguments.length ? (u = +k, t) : u;
        }, t.charge = function(k) {
          return arguments.length ? (d = typeof k == "function" ? k : +k, t) : d;
        }, t.chargeDistance = function(k) {
          return arguments.length ? (h = k * k, t) : Math.sqrt(h);
        }, t.gravity = function(k) {
          return arguments.length ? (g = +k, t) : g;
        }, t.theta = function(k) {
          return arguments.length ? (m = k * k, t) : Math.sqrt(m);
        }, t.alpha = function(k) {
          return arguments.length ? (k = +k, a ? k > 0 ? a = k : (n.c = null, n.t = NaN, n = null, e.end({
            type: "end",
            alpha: a = 0
          })) : k > 0 && (e.start({
            type: "start",
            alpha: a = k
          }), n = si(t.tick)), t) : a;
        }, t.start = function() {
          var k, I = w.length, R = M.length, O = r[0], F = r[1], G, X;
          for (k = 0; k < I; ++k)
            (X = w[k]).index = k, X.weight = 0;
          for (k = 0; k < R; ++k)
            X = M[k], typeof X.source == "number" && (X.source = w[X.source]), typeof X.target == "number" && (X.target = w[X.target]), ++X.source.weight, ++X.target.weight;
          for (k = 0; k < I; ++k)
            X = w[k], isNaN(X.x) && (X.x = lt("x", O)), isNaN(X.y) && (X.y = lt("y", F)), isNaN(X.px) && (X.px = X.x), isNaN(X.py) && (X.py = X.y);
          if (v = [], typeof l == "function") for (k = 0; k < R; ++k) v[k] = +l.call(this, M[k], k);
          else for (k = 0; k < R; ++k) v[k] = l;
          if (_ = [], typeof c == "function") for (k = 0; k < R; ++k) _[k] = +c.call(this, M[k], k);
          else for (k = 0; k < R; ++k) _[k] = c;
          if (S = [], typeof d == "function") for (k = 0; k < I; ++k) S[k] = +d.call(this, w[k], k);
          else for (k = 0; k < I; ++k) S[k] = d;
          function lt(et, rt) {
            if (!G) {
              for (G = new Array(I), Z = 0; Z < I; ++Z)
                G[Z] = [];
              for (Z = 0; Z < R; ++Z) {
                var V = M[Z];
                G[V.source.index].push(V.target), G[V.target.index].push(V.source);
              }
            }
            for (var W = G[k], Z = -1, $ = W.length, Q; ++Z < $; ) if (!isNaN(Q = W[Z][et])) return Q;
            return Math.random() * rt;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (s || (s = o.behavior.drag().origin(Kt).on("dragstart.force", yh).on("drag.force", x).on("dragend.force", _h)), !arguments.length) return s;
          this.on("mouseover.force", wh).on("mouseout.force", Sh).call(s);
        };
        function x(k) {
          k.px = o.event.x, k.py = o.event.y, t.resume();
        }
        return o.rebind(t, e, "on");
      };
      function yh(t) {
        t.fixed |= 2;
      }
      function _h(t) {
        t.fixed &= -7;
      }
      function wh(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function Sh(t) {
        t.fixed &= -5;
      }
      function Ql(t, e, n) {
        var r = 0, s = 0;
        if (t.charge = 0, !t.leaf)
          for (var a = t.nodes, u = a.length, l = -1, c; ++l < u; )
            c = a[l], c != null && (Ql(c, e, n), t.charge += c.charge, r += c.charge * c.cx, s += c.charge * c.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var d = e * n[t.point.index];
          t.charge += t.pointCharge = d, r += d * t.point.x, s += d * t.point.y;
        }
        t.cx = r / t.charge, t.cy = s / t.charge;
      }
      var xh = 20, Ch = 1, Eh = 1 / 0;
      o.layout.hierarchy = function() {
        var t = Th, e = kh, n = Mh;
        function r(s) {
          var a = [s], u = [], l;
          for (s.depth = 0; (l = a.pop()) != null; )
            if (u.push(l), (d = e.call(r, l, l.depth)) && (c = d.length)) {
              for (var c, d, h; --c >= 0; )
                a.push(h = d[c]), h.parent = l, h.depth = l.depth + 1;
              n && (l.value = 0), l.children = d;
            } else
              n && (l.value = +n.call(r, l, l.depth) || 0), delete l.children;
          return an(s, function(g) {
            var m, w;
            t && (m = g.children) && m.sort(t), n && (w = g.parent) && (w.value += g.value);
          }), u;
        }
        return r.sort = function(s) {
          return arguments.length ? (t = s, r) : t;
        }, r.children = function(s) {
          return arguments.length ? (e = s, r) : e;
        }, r.value = function(s) {
          return arguments.length ? (n = s, r) : n;
        }, r.revalue = function(s) {
          return n && (Rr(s, function(a) {
            a.children && (a.value = 0);
          }), an(s, function(a) {
            var u;
            a.children || (a.value = +n.call(r, a, a.depth) || 0), (u = a.parent) && (u.value += a.value);
          })), s;
        }, r;
      };
      function Or(t, e) {
        return o.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = Nh, t;
      }
      function Rr(t, e) {
        for (var n = [t]; (t = n.pop()) != null; )
          if (e(t), (s = t.children) && (r = s.length))
            for (var r, s; --r >= 0; ) n.push(s[r]);
      }
      function an(t, e) {
        for (var n = [t], r = []; (t = n.pop()) != null; )
          if (r.push(t), (u = t.children) && (a = u.length))
            for (var s = -1, a, u; ++s < a; ) n.push(u[s]);
        for (; (t = r.pop()) != null; )
          e(t);
      }
      function kh(t) {
        return t.children;
      }
      function Mh(t) {
        return t.value;
      }
      function Th(t, e) {
        return e.value - t.value;
      }
      function Nh(t) {
        return o.merge(t.map(function(e) {
          return (e.children || []).map(function(n) {
            return {
              source: e,
              target: n
            };
          });
        }));
      }
      o.layout.partition = function() {
        var t = o.layout.hierarchy(), e = [1, 1];
        function n(a, u, l, c) {
          var d = a.children;
          if (a.x = u, a.y = a.depth * c, a.dx = l, a.dy = c, d && (g = d.length)) {
            var h = -1, g, m, w;
            for (l = a.value ? l / a.value : 0; ++h < g; )
              n(m = d[h], u, w = m.value * l, c), u += w;
          }
        }
        function r(a) {
          var u = a.children, l = 0;
          if (u && (d = u.length))
            for (var c = -1, d; ++c < d; ) l = Math.max(l, r(u[c]));
          return 1 + l;
        }
        function s(a, u) {
          var l = t.call(this, a, u);
          return n(l[0], 0, e[0], e[1] / r(l[0])), l;
        }
        return s.size = function(a) {
          return arguments.length ? (e = a, s) : e;
        }, Or(s, t);
      }, o.layout.pie = function() {
        var t = Number, e = Zl, n = 0, r = Oe, s = 0;
        function a(u) {
          var l = u.length, c = u.map(function(T, x) {
            return +t.call(a, T, x);
          }), d = +(typeof n == "function" ? n.apply(this, arguments) : n), h = (typeof r == "function" ? r.apply(this, arguments) : r) - d, g = Math.min(Math.abs(h) / l, +(typeof s == "function" ? s.apply(this, arguments) : s)), m = g * (h < 0 ? -1 : 1), w = o.sum(c), M = w ? (h - l * m) / w : 0, v = o.range(l), _ = [], S;
          return e != null && v.sort(e === Zl ? function(T, x) {
            return c[x] - c[T];
          } : function(T, x) {
            return e(u[T], u[x]);
          }), v.forEach(function(T) {
            _[T] = {
              data: u[T],
              value: S = c[T],
              startAngle: d,
              endAngle: d += S * M + m,
              padAngle: g
            };
          }), _;
        }
        return a.value = function(u) {
          return arguments.length ? (t = u, a) : t;
        }, a.sort = function(u) {
          return arguments.length ? (e = u, a) : e;
        }, a.startAngle = function(u) {
          return arguments.length ? (n = u, a) : n;
        }, a.endAngle = function(u) {
          return arguments.length ? (r = u, a) : r;
        }, a.padAngle = function(u) {
          return arguments.length ? (s = u, a) : s;
        }, a;
      };
      var Zl = {};
      o.layout.stack = function() {
        var t = Kt, e = is, n = os, r = Lh, s = Ah, a = Ph;
        function u(l, c) {
          if (!(M = l.length)) return l;
          var d = l.map(function(T, x) {
            return t.call(u, T, x);
          }), h = d.map(function(T) {
            return T.map(function(x, k) {
              return [s.call(u, x, k), a.call(u, x, k)];
            });
          }), g = e.call(u, h, c);
          d = o.permute(d, g), h = o.permute(h, g);
          var m = n.call(u, h, c), w = d[0].length, M, v, _, S;
          for (_ = 0; _ < w; ++_)
            for (r.call(u, d[0][_], S = m[_], h[0][_][1]), v = 1; v < M; ++v)
              r.call(u, d[v][_], S += h[v - 1][_][1], h[v][_][1]);
          return l;
        }
        return u.values = function(l) {
          return arguments.length ? (t = l, u) : t;
        }, u.order = function(l) {
          return arguments.length ? (e = typeof l == "function" ? l : Fh.get(l) || is, u) : e;
        }, u.offset = function(l) {
          return arguments.length ? (n = typeof l == "function" ? l : Oh.get(l) || os, u) : n;
        }, u.x = function(l) {
          return arguments.length ? (s = l, u) : s;
        }, u.y = function(l) {
          return arguments.length ? (a = l, u) : a;
        }, u.out = function(l) {
          return arguments.length ? (r = l, u) : r;
        }, u;
      };
      function Ah(t) {
        return t.x;
      }
      function Ph(t) {
        return t.y;
      }
      function Lh(t, e, n) {
        t.y0 = e, t.y = n;
      }
      var Fh = o.map({
        "inside-out": function(t) {
          var e = t.length, n, r, s = t.map(Rh), a = t.map(Ih), u = o.range(e).sort(function(g, m) {
            return s[g] - s[m];
          }), l = 0, c = 0, d = [], h = [];
          for (n = 0; n < e; ++n)
            r = u[n], l < c ? (l += a[r], d.push(r)) : (c += a[r], h.push(r));
          return h.reverse().concat(d);
        },
        reverse: function(t) {
          return o.range(t.length).reverse();
        },
        default: is
      }), Oh = o.map({
        silhouette: function(t) {
          var e = t.length, n = t[0].length, r = [], s = 0, a, u, l, c = [];
          for (u = 0; u < n; ++u) {
            for (a = 0, l = 0; a < e; a++) l += t[a][u][1];
            l > s && (s = l), r.push(l);
          }
          for (u = 0; u < n; ++u)
            c[u] = (s - r[u]) / 2;
          return c;
        },
        wiggle: function(t) {
          var e = t.length, n = t[0], r = n.length, s, a, u, l, c, d, h, g, m, w = [];
          for (w[0] = g = m = 0, a = 1; a < r; ++a) {
            for (s = 0, l = 0; s < e; ++s) l += t[s][a][1];
            for (s = 0, c = 0, h = n[a][0] - n[a - 1][0]; s < e; ++s) {
              for (u = 0, d = (t[s][a][1] - t[s][a - 1][1]) / (2 * h); u < s; ++u)
                d += (t[u][a][1] - t[u][a - 1][1]) / h;
              c += d * t[s][a][1];
            }
            w[a] = g -= l ? c / l * h : 0, g < m && (m = g);
          }
          for (a = 0; a < r; ++a) w[a] -= m;
          return w;
        },
        expand: function(t) {
          var e = t.length, n = t[0].length, r = 1 / e, s, a, u, l = [];
          for (a = 0; a < n; ++a) {
            for (s = 0, u = 0; s < e; s++) u += t[s][a][1];
            if (u) for (s = 0; s < e; s++) t[s][a][1] /= u;
            else for (s = 0; s < e; s++) t[s][a][1] = r;
          }
          for (a = 0; a < n; ++a) l[a] = 0;
          return l;
        },
        zero: os
      });
      function is(t) {
        return o.range(t.length);
      }
      function os(t) {
        for (var e = -1, n = t[0].length, r = []; ++e < n; ) r[e] = 0;
        return r;
      }
      function Rh(t) {
        for (var e = 1, n = 0, r = t[0][1], s, a = t.length; e < a; ++e)
          (s = t[e][1]) > r && (n = e, r = s);
        return n;
      }
      function Ih(t) {
        return t.reduce(zh, 0);
      }
      function zh(t, e) {
        return t + e[1];
      }
      o.layout.histogram = function() {
        var t = !0, e = Number, n = jh, r = Dh;
        function s(a, m) {
          for (var l = [], c = a.map(e, this), d = n.call(this, c, m), h = r.call(this, d, c, m), g, m = -1, w = c.length, M = h.length - 1, v = t ? 1 : 1 / w, _; ++m < M; )
            g = l[m] = [], g.dx = h[m + 1] - (g.x = h[m]), g.y = 0;
          if (M > 0)
            for (m = -1; ++m < w; )
              _ = c[m], _ >= d[0] && _ <= d[1] && (g = l[o.bisect(h, _, 1, M) - 1], g.y += v, g.push(a[m]));
          return l;
        }
        return s.value = function(a) {
          return arguments.length ? (e = a, s) : e;
        }, s.range = function(a) {
          return arguments.length ? (n = Gt(a), s) : n;
        }, s.bins = function(a) {
          return arguments.length ? (r = typeof a == "number" ? function(u) {
            return Jl(u, a);
          } : Gt(a), s) : r;
        }, s.frequency = function(a) {
          return arguments.length ? (t = !!a, s) : t;
        }, s;
      };
      function Dh(t, e) {
        return Jl(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function Jl(t, e) {
        for (var n = -1, r = +t[0], s = (t[1] - r) / e, a = []; ++n <= e; ) a[n] = s * n + r;
        return a;
      }
      function jh(t) {
        return [o.min(t), o.max(t)];
      }
      o.layout.pack = function() {
        var t = o.layout.hierarchy().sort(Uh), e = 0, n = [1, 1], r;
        function s(a, u) {
          var l = t.call(this, a, u), c = l[0], d = n[0], h = n[1], g = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
            return r;
          };
          if (c.x = c.y = 0, an(c, function(w) {
            w.r = +g(w.value);
          }), an(c, nu), e) {
            var m = e * (r ? 1 : Math.max(2 * c.r / d, 2 * c.r / h)) / 2;
            an(c, function(w) {
              w.r += m;
            }), an(c, nu), an(c, function(w) {
              w.r -= m;
            });
          }
          return ru(c, d / 2, h / 2, r ? 1 : 1 / Math.max(2 * c.r / d, 2 * c.r / h)), l;
        }
        return s.size = function(a) {
          return arguments.length ? (n = a, s) : n;
        }, s.radius = function(a) {
          return arguments.length ? (r = a == null || typeof a == "function" ? a : +a, s) : r;
        }, s.padding = function(a) {
          return arguments.length ? (e = +a, s) : e;
        }, Or(s, t);
      };
      function Uh(t, e) {
        return t.value - e.value;
      }
      function ss(t, e) {
        var n = t._pack_next;
        t._pack_next = e, e._pack_prev = t, e._pack_next = n, n._pack_prev = e;
      }
      function tu(t, e) {
        t._pack_next = e, e._pack_prev = t;
      }
      function eu(t, e) {
        var n = e.x - t.x, r = e.y - t.y, s = t.r + e.r;
        return 0.999 * s * s > n * n + r * r;
      }
      function nu(t) {
        if (!(e = t.children) || !(m = e.length)) return;
        var e, n = 1 / 0, r = -1 / 0, s = 1 / 0, a = -1 / 0, u, l, c, d, h, g, m;
        function w(k) {
          n = Math.min(k.x - k.r, n), r = Math.max(k.x + k.r, r), s = Math.min(k.y - k.r, s), a = Math.max(k.y + k.r, a);
        }
        if (e.forEach(Vh), u = e[0], u.x = -u.r, u.y = 0, w(u), m > 1 && (l = e[1], l.x = l.r, l.y = 0, w(l), m > 2))
          for (c = e[2], iu(u, l, c), w(c), ss(u, c), u._pack_prev = c, ss(c, l), l = u._pack_next, d = 3; d < m; d++) {
            iu(u, l, c = e[d]);
            var M = 0, v = 1, _ = 1;
            for (h = l._pack_next; h !== l; h = h._pack_next, v++)
              if (eu(h, c)) {
                M = 1;
                break;
              }
            if (M == 1)
              for (g = u._pack_prev; g !== h._pack_prev && !eu(g, c); g = g._pack_prev, _++)
                ;
            M ? (v < _ || v == _ && l.r < u.r ? tu(u, l = h) : tu(u = g, l), d--) : (ss(u, c), l = c, w(c));
          }
        var S = (n + r) / 2, T = (s + a) / 2, x = 0;
        for (d = 0; d < m; d++)
          c = e[d], c.x -= S, c.y -= T, x = Math.max(x, c.r + Math.sqrt(c.x * c.x + c.y * c.y));
        t.r = x, e.forEach($h);
      }
      function Vh(t) {
        t._pack_next = t._pack_prev = t;
      }
      function $h(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function ru(t, e, n, r) {
        var s = t.children;
        if (t.x = e += r * t.x, t.y = n += r * t.y, t.r *= r, s)
          for (var a = -1, u = s.length; ++a < u; ) ru(s[a], e, n, r);
      }
      function iu(t, e, n) {
        var r = t.r + n.r, s = e.x - t.x, a = e.y - t.y;
        if (r && (s || a)) {
          var u = e.r + n.r, l = s * s + a * a;
          u *= u, r *= r;
          var c = 0.5 + (r - u) / (2 * l), d = Math.sqrt(Math.max(0, 2 * u * (r + l) - (r -= l) * r - u * u)) / (2 * l);
          n.x = t.x + c * s + d * a, n.y = t.y + c * a - d * s;
        } else
          n.x = t.x + r, n.y = t.y;
      }
      o.layout.tree = function() {
        var t = o.layout.hierarchy().sort(null).value(null), e = ou, n = [1, 1], r = null;
        function s(h, g) {
          var m = t.call(this, h, g), w = m[0], M = a(w);
          if (an(M, u), M.parent.m = -M.z, Rr(M, l), r) Rr(w, d);
          else {
            var v = w, _ = w, S = w;
            Rr(w, function(I) {
              I.x < v.x && (v = I), I.x > _.x && (_ = I), I.depth > S.depth && (S = I);
            });
            var T = e(v, _) / 2 - v.x, x = n[0] / (_.x + e(_, v) / 2 + T), k = n[1] / (S.depth || 1);
            Rr(w, function(I) {
              I.x = (I.x + T) * x, I.y = I.depth * k;
            });
          }
          return m;
        }
        function a(h) {
          for (var g = {
            A: null,
            children: [h]
          }, m = [g], w; (w = m.pop()) != null; )
            for (var M = w.children, v, _ = 0, S = M.length; _ < S; ++_)
              m.push((M[_] = v = {
                _: M[_],
                parent: w,
                children: (v = M[_].children) && v.slice() || [],
                A: null,
                a: null,
                z: 0,
                m: 0,
                c: 0,
                s: 0,
                t: null,
                i: _
              }).a = v);
          return g.children[0];
        }
        function u(h) {
          var g = h.children, m = h.parent.children, w = h.i ? m[h.i - 1] : null;
          if (g.length) {
            Yh(h);
            var M = (g[0].z + g[g.length - 1].z) / 2;
            w ? (h.z = w.z + e(h._, w._), h.m = h.z - M) : h.z = M;
          } else w && (h.z = w.z + e(h._, w._));
          h.parent.A = c(h, w, h.parent.A || m[0]);
        }
        function l(h) {
          h._.x = h.z + h.parent.m, h.m += h.parent.m;
        }
        function c(h, g, m) {
          if (g) {
            for (var w = h, M = h, v = g, _ = w.parent.children[0], S = w.m, T = M.m, x = v.m, k = _.m, I; v = ls(v), w = as(w), v && w; )
              _ = as(_), M = ls(M), M.a = h, I = v.z + x - w.z - S + e(v._, w._), I > 0 && (Bh(Gh(v, h, m), h, I), S += I, T += I), x += v.m, S += w.m, k += _.m, T += M.m;
            v && !ls(M) && (M.t = v, M.m += x - T), w && !as(_) && (_.t = w, _.m += S - k, m = h);
          }
          return m;
        }
        function d(h) {
          h.x *= n[0], h.y = h.depth * n[1];
        }
        return s.separation = function(h) {
          return arguments.length ? (e = h, s) : e;
        }, s.size = function(h) {
          return arguments.length ? (r = (n = h) == null ? d : null, s) : r ? null : n;
        }, s.nodeSize = function(h) {
          return arguments.length ? (r = (n = h) == null ? null : d, s) : r ? n : null;
        }, Or(s, t);
      };
      function ou(t, e) {
        return t.parent == e.parent ? 1 : 2;
      }
      function as(t) {
        var e = t.children;
        return e.length ? e[0] : t.t;
      }
      function ls(t) {
        var e = t.children, n;
        return (n = e.length) ? e[n - 1] : t.t;
      }
      function Bh(t, e, n) {
        var r = n / (e.i - t.i);
        e.c -= r, e.s += n, t.c += r, e.z += n, e.m += n;
      }
      function Yh(t) {
        for (var e = 0, n = 0, r = t.children, s = r.length, a; --s >= 0; )
          a = r[s], a.z += e, a.m += e, e += a.s + (n += a.c);
      }
      function Gh(t, e, n) {
        return t.a.parent === e.parent ? t.a : n;
      }
      o.layout.cluster = function() {
        var t = o.layout.hierarchy().sort(null).value(null), e = ou, n = [1, 1], r = !1;
        function s(a, u) {
          var l = t.call(this, a, u), c = l[0], d, h = 0;
          an(c, function(v) {
            var _ = v.children;
            _ && _.length ? (v.x = Wh(_), v.y = qh(_)) : (v.x = d ? h += e(v, d) : 0, v.y = 0, d = v);
          });
          var g = su(c), m = au(c), w = g.x - e(g, m) / 2, M = m.x + e(m, g) / 2;
          return an(c, r ? function(v) {
            v.x = (v.x - c.x) * n[0], v.y = (c.y - v.y) * n[1];
          } : function(v) {
            v.x = (v.x - w) / (M - w) * n[0], v.y = (1 - (c.y ? v.y / c.y : 1)) * n[1];
          }), l;
        }
        return s.separation = function(a) {
          return arguments.length ? (e = a, s) : e;
        }, s.size = function(a) {
          return arguments.length ? (r = (n = a) == null, s) : r ? null : n;
        }, s.nodeSize = function(a) {
          return arguments.length ? (r = (n = a) != null, s) : r ? n : null;
        }, Or(s, t);
      };
      function qh(t) {
        return 1 + o.max(t, function(e) {
          return e.y;
        });
      }
      function Wh(t) {
        return t.reduce(function(e, n) {
          return e + n.x;
        }, 0) / t.length;
      }
      function su(t) {
        var e = t.children;
        return e && e.length ? su(e[0]) : t;
      }
      function au(t) {
        var e = t.children, n;
        return e && (n = e.length) ? au(e[n - 1]) : t;
      }
      o.layout.treemap = function() {
        var t = o.layout.hierarchy(), e = Math.round, n = [1, 1], r = null, s = us, a = !1, u, l = "squarify", c = 0.5 * (1 + Math.sqrt(5));
        function d(v, _) {
          for (var S = -1, T = v.length, x, k; ++S < T; )
            k = (x = v[S]).value * (_ < 0 ? 0 : _), x.area = isNaN(k) || k <= 0 ? 0 : k;
        }
        function h(v) {
          var _ = v.children;
          if (_ && _.length) {
            var S = s(v), T = [], x = _.slice(), k, I = 1 / 0, R, O = l === "slice" ? S.dx : l === "dice" ? S.dy : l === "slice-dice" ? v.depth & 1 ? S.dy : S.dx : Math.min(S.dx, S.dy), F;
            for (d(x, S.dx * S.dy / v.value), T.area = 0; (F = x.length) > 0; )
              T.push(k = x[F - 1]), T.area += k.area, l !== "squarify" || (R = m(T, O)) <= I ? (x.pop(), I = R) : (T.area -= T.pop().area, w(T, O, S, !1), O = Math.min(S.dx, S.dy), T.length = T.area = 0, I = 1 / 0);
            T.length && (w(T, O, S, !0), T.length = T.area = 0), _.forEach(h);
          }
        }
        function g(v) {
          var _ = v.children;
          if (_ && _.length) {
            var S = s(v), T = _.slice(), x, k = [];
            for (d(T, S.dx * S.dy / v.value), k.area = 0; x = T.pop(); )
              k.push(x), k.area += x.area, x.z != null && (w(k, x.z ? S.dx : S.dy, S, !T.length), k.length = k.area = 0);
            _.forEach(g);
          }
        }
        function m(v, _) {
          for (var S = v.area, T, x = 0, k = 1 / 0, I = -1, R = v.length; ++I < R; )
            (T = v[I].area) && (T < k && (k = T), T > x && (x = T));
          return S *= S, _ *= _, S ? Math.max(_ * x * c / S, S / (_ * k * c)) : 1 / 0;
        }
        function w(v, _, S, T) {
          var x = -1, k = v.length, I = S.x, R = S.y, O = _ ? e(v.area / _) : 0, F;
          if (_ == S.dx) {
            for ((T || O > S.dy) && (O = S.dy); ++x < k; )
              F = v[x], F.x = I, F.y = R, F.dy = O, I += F.dx = Math.min(S.x + S.dx - I, O ? e(F.area / O) : 0);
            F.z = !0, F.dx += S.x + S.dx - I, S.y += O, S.dy -= O;
          } else {
            for ((T || O > S.dx) && (O = S.dx); ++x < k; )
              F = v[x], F.x = I, F.y = R, F.dx = O, R += F.dy = Math.min(S.y + S.dy - R, O ? e(F.area / O) : 0);
            F.z = !1, F.dy += S.y + S.dy - R, S.x += O, S.dx -= O;
          }
        }
        function M(v) {
          var _ = u || t(v), S = _[0];
          return S.x = S.y = 0, S.value ? (S.dx = n[0], S.dy = n[1]) : S.dx = S.dy = 0, u && t.revalue(S), d([S], S.dx * S.dy / S.value), (u ? g : h)(S), a && (u = _), _;
        }
        return M.size = function(v) {
          return arguments.length ? (n = v, M) : n;
        }, M.padding = function(v) {
          if (!arguments.length) return r;
          function _(x) {
            var k = v.call(M, x, x.depth);
            return k == null ? us(x) : lu(x, typeof k == "number" ? [k, k, k, k] : k);
          }
          function S(x) {
            return lu(x, v);
          }
          var T;
          return s = (r = v) == null ? us : (T = typeof v) == "function" ? _ : (T === "number" && (v = [v, v, v, v]), S), M;
        }, M.round = function(v) {
          return arguments.length ? (e = v ? Math.round : Number, M) : e != Number;
        }, M.sticky = function(v) {
          return arguments.length ? (a = v, u = null, M) : a;
        }, M.ratio = function(v) {
          return arguments.length ? (c = v, M) : c;
        }, M.mode = function(v) {
          return arguments.length ? (l = v + "", M) : l;
        }, Or(M, t);
      };
      function us(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function lu(t, e) {
        var n = t.x + e[3], r = t.y + e[0], s = t.dx - e[1] - e[3], a = t.dy - e[0] - e[2];
        return s < 0 && (n += s / 2, s = 0), a < 0 && (r += a / 2, a = 0), {
          x: n,
          y: r,
          dx: s,
          dy: a
        };
      }
      o.random = {
        normal: function(t, e) {
          var n = arguments.length;
          return n < 2 && (e = 1), n < 1 && (t = 0), function() {
            var r, s, a;
            do
              r = Math.random() * 2 - 1, s = Math.random() * 2 - 1, a = r * r + s * s;
            while (!a || a > 1);
            return t + e * r * Math.sqrt(-2 * Math.log(a) / a);
          };
        },
        logNormal: function() {
          var t = o.random.normal.apply(o, arguments);
          return function() {
            return Math.exp(t());
          };
        },
        bates: function(t) {
          var e = o.random.irwinHall(t);
          return function() {
            return e() / t;
          };
        },
        irwinHall: function(t) {
          return function() {
            for (var e = 0, n = 0; n < t; n++) e += Math.random();
            return e;
          };
        }
      }, o.scale = {};
      function gr(t) {
        var e = t[0], n = t[t.length - 1];
        return e < n ? [e, n] : [n, e];
      }
      function Li(t) {
        return t.rangeExtent ? t.rangeExtent() : gr(t.range());
      }
      function Hh(t, e, n, r) {
        var s = n(t[0], t[1]), a = r(e[0], e[1]);
        return function(u) {
          return a(s(u));
        };
      }
      function Fi(t, e) {
        var n = 0, r = t.length - 1, s = t[n], a = t[r], u;
        return a < s && (u = n, n = r, r = u, u = s, s = a, a = u), t[n] = e.floor(s), t[r] = e.ceil(a), t;
      }
      function uu(t) {
        return t ? {
          floor: function(e) {
            return Math.floor(e / t) * t;
          },
          ceil: function(e) {
            return Math.ceil(e / t) * t;
          }
        } : Xh;
      }
      var Xh = {
        floor: Kt,
        ceil: Kt
      };
      function Kh(t, e, n, r) {
        var s = [], a = [], u = 0, l = Math.min(t.length, e.length) - 1;
        for (t[l] < t[0] && (t = t.slice().reverse(), e = e.slice().reverse()); ++u <= l; )
          s.push(n(t[u - 1], t[u])), a.push(r(e[u - 1], e[u]));
        return function(c) {
          var d = o.bisect(t, c, 1, l) - 1;
          return a[d](s[d](c));
        };
      }
      o.scale.linear = function() {
        return cu([0, 1], [0, 1], Wn, !1);
      };
      function cu(t, e, n, r) {
        var s, a;
        function u() {
          var c = Math.min(t.length, e.length) > 2 ? Kh : Hh, d = r ? mh : gh;
          return s = c(t, e, d, n), a = c(e, t, d, Wn), l;
        }
        function l(c) {
          return s(c);
        }
        return l.invert = function(c) {
          return a(c);
        }, l.domain = function(c) {
          return arguments.length ? (t = c.map(Number), u()) : t;
        }, l.range = function(c) {
          return arguments.length ? (e = c, u()) : e;
        }, l.rangeRound = function(c) {
          return l.range(c).interpolate(Gl);
        }, l.clamp = function(c) {
          return arguments.length ? (r = c, u()) : r;
        }, l.interpolate = function(c) {
          return arguments.length ? (n = c, u()) : n;
        }, l.ticks = function(c) {
          return fs(t, c);
        }, l.tickFormat = function(c, d) {
          return ds(t, c, d);
        }, l.nice = function(c) {
          return fu(t, c), u();
        }, l.copy = function() {
          return cu(t, e, n, r);
        }, u();
      }
      function cs(t, e) {
        return o.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function fu(t, e) {
        return Fi(t, uu(mr(t, e)[2])), Fi(t, uu(mr(t, e)[2])), t;
      }
      function mr(t, e) {
        e == null && (e = 10);
        var n = gr(t), r = n[1] - n[0], s = Math.pow(10, Math.floor(Math.log(r / e) / Math.LN10)), a = e / r * s;
        return a <= 0.15 ? s *= 10 : a <= 0.35 ? s *= 5 : a <= 0.75 && (s *= 2), n[0] = Math.ceil(n[0] / s) * s, n[1] = Math.floor(n[1] / s) * s + s * 0.5, n[2] = s, n;
      }
      function fs(t, e) {
        return o.range.apply(o, mr(t, e));
      }
      function ds(t, e, n) {
        var r = mr(t, e);
        if (n) {
          var s = Ua.exec(n);
          if (s.shift(), s[8] === "s") {
            var a = o.formatPrefix(Math.max(D(r[0]), D(r[1])));
            return s[7] || (s[7] = "." + Oi(a.scale(r[2]))), s[8] = "f", n = o.format(s.join("")), function(u) {
              return n(a.scale(u)) + a.symbol;
            };
          }
          s[7] || (s[7] = "." + Zh(s[8], r)), n = s.join("");
        } else
          n = ",." + Oi(r[2]) + "f";
        return o.format(n);
      }
      var Qh = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function Oi(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Zh(t, e) {
        var n = Oi(e[2]);
        return t in Qh ? Math.abs(n - Oi(Math.max(D(e[0]), D(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
      }
      o.scale.log = function() {
        return du(o.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function du(t, e, n, r) {
        function s(l) {
          return (n ? Math.log(l < 0 ? 0 : l) : -Math.log(l > 0 ? 0 : -l)) / Math.log(e);
        }
        function a(l) {
          return n ? Math.pow(e, l) : -Math.pow(e, -l);
        }
        function u(l) {
          return t(s(l));
        }
        return u.invert = function(l) {
          return a(t.invert(l));
        }, u.domain = function(l) {
          return arguments.length ? (n = l[0] >= 0, t.domain((r = l.map(Number)).map(s)), u) : r;
        }, u.base = function(l) {
          return arguments.length ? (e = +l, t.domain(r.map(s)), u) : e;
        }, u.nice = function() {
          var l = Fi(r.map(s), n ? Math : Jh);
          return t.domain(l), r = l.map(a), u;
        }, u.ticks = function() {
          var l = gr(r), c = [], d = l[0], h = l[1], g = Math.floor(s(d)), m = Math.ceil(s(h)), w = e % 1 ? 2 : e;
          if (isFinite(m - g)) {
            if (n) {
              for (; g < m; g++) for (var M = 1; M < w; M++) c.push(a(g) * M);
              c.push(a(g));
            } else
              for (c.push(a(g)); g++ < m; ) for (var M = w - 1; M > 0; M--) c.push(a(g) * M);
            for (g = 0; c[g] < d; g++)
              ;
            for (m = c.length; c[m - 1] > h; m--)
              ;
            c = c.slice(g, m);
          }
          return c;
        }, u.tickFormat = function(l, c) {
          if (!arguments.length) return hu;
          arguments.length < 2 ? c = hu : typeof c != "function" && (c = o.format(c));
          var d = Math.max(1, e * l / u.ticks().length);
          return function(h) {
            var g = h / a(Math.round(s(h)));
            return g * e < e - 0.5 && (g *= e), g <= d ? c(h) : "";
          };
        }, u.copy = function() {
          return du(t.copy(), e, n, r);
        }, cs(u, t);
      }
      var hu = o.format(".0e"), Jh = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      o.scale.pow = function() {
        return pu(o.scale.linear(), 1, [0, 1]);
      };
      function pu(t, e, n) {
        var r = Ri(e), s = Ri(1 / e);
        function a(u) {
          return t(r(u));
        }
        return a.invert = function(u) {
          return s(t.invert(u));
        }, a.domain = function(u) {
          return arguments.length ? (t.domain((n = u.map(Number)).map(r)), a) : n;
        }, a.ticks = function(u) {
          return fs(n, u);
        }, a.tickFormat = function(u, l) {
          return ds(n, u, l);
        }, a.nice = function(u) {
          return a.domain(fu(n, u));
        }, a.exponent = function(u) {
          return arguments.length ? (r = Ri(e = u), s = Ri(1 / e), t.domain(n.map(r)), a) : e;
        }, a.copy = function() {
          return pu(t.copy(), e, n);
        }, cs(a, t);
      }
      function Ri(t) {
        return function(e) {
          return e < 0 ? -Math.pow(-e, t) : Math.pow(e, t);
        };
      }
      o.scale.sqrt = function() {
        return o.scale.pow().exponent(0.5);
      }, o.scale.ordinal = function() {
        return gu([], {
          t: "range",
          a: [[]]
        });
      };
      function gu(t, e) {
        var n, r, s;
        function a(l) {
          return r[((n.get(l) || (e.t === "range" ? n.set(l, t.push(l)) : NaN)) - 1) % r.length];
        }
        function u(l, c) {
          return o.range(t.length).map(function(d) {
            return l + c * d;
          });
        }
        return a.domain = function(l) {
          if (!arguments.length) return t;
          t = [], n = new dt();
          for (var c = -1, d = l.length, h; ++c < d; ) n.has(h = l[c]) || n.set(h, t.push(h));
          return a[e.t].apply(a, e.a);
        }, a.range = function(l) {
          return arguments.length ? (r = l, s = 0, e = {
            t: "range",
            a: arguments
          }, a) : r;
        }, a.rangePoints = function(l, c) {
          arguments.length < 2 && (c = 0);
          var d = l[0], h = l[1], g = t.length < 2 ? (d = (d + h) / 2, 0) : (h - d) / (t.length - 1 + c);
          return r = u(d + g * c / 2, g), s = 0, e = {
            t: "rangePoints",
            a: arguments
          }, a;
        }, a.rangeRoundPoints = function(l, c) {
          arguments.length < 2 && (c = 0);
          var d = l[0], h = l[1], g = t.length < 2 ? (d = h = Math.round((d + h) / 2), 0) : (h - d) / (t.length - 1 + c) | 0;
          return r = u(d + Math.round(g * c / 2 + (h - d - (t.length - 1 + c) * g) / 2), g), s = 0, e = {
            t: "rangeRoundPoints",
            a: arguments
          }, a;
        }, a.rangeBands = function(l, c, d) {
          arguments.length < 2 && (c = 0), arguments.length < 3 && (d = c);
          var h = l[1] < l[0], g = l[h - 0], m = l[1 - h], w = (m - g) / (t.length - c + 2 * d);
          return r = u(g + w * d, w), h && r.reverse(), s = w * (1 - c), e = {
            t: "rangeBands",
            a: arguments
          }, a;
        }, a.rangeRoundBands = function(l, c, d) {
          arguments.length < 2 && (c = 0), arguments.length < 3 && (d = c);
          var h = l[1] < l[0], g = l[h - 0], m = l[1 - h], w = Math.floor((m - g) / (t.length - c + 2 * d));
          return r = u(g + Math.round((m - g - (t.length - c) * w) / 2), w), h && r.reverse(), s = Math.round(w * (1 - c)), e = {
            t: "rangeRoundBands",
            a: arguments
          }, a;
        }, a.rangeBand = function() {
          return s;
        }, a.rangeExtent = function() {
          return gr(e.a[0]);
        }, a.copy = function() {
          return gu(t, e);
        }, a.domain(t);
      }
      o.scale.category10 = function() {
        return o.scale.ordinal().range(tp);
      }, o.scale.category20 = function() {
        return o.scale.ordinal().range(ep);
      }, o.scale.category20b = function() {
        return o.scale.ordinal().range(np);
      }, o.scale.category20c = function() {
        return o.scale.ordinal().range(rp);
      };
      var tp = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(Zr), ep = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(Zr), np = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(Zr), rp = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(Zr);
      o.scale.quantile = function() {
        return mu([], []);
      };
      function mu(t, e) {
        var n;
        function r() {
          var a = 0, u = e.length;
          for (n = []; ++a < u; ) n[a - 1] = o.quantile(t, a / u);
          return s;
        }
        function s(a) {
          if (!isNaN(a = +a)) return e[o.bisect(n, a)];
        }
        return s.domain = function(a) {
          return arguments.length ? (t = a.map(q).filter(K).sort(B), r()) : t;
        }, s.range = function(a) {
          return arguments.length ? (e = a, r()) : e;
        }, s.quantiles = function() {
          return n;
        }, s.invertExtent = function(a) {
          return a = e.indexOf(a), a < 0 ? [NaN, NaN] : [a > 0 ? n[a - 1] : t[0], a < n.length ? n[a] : t[t.length - 1]];
        }, s.copy = function() {
          return mu(t, e);
        }, r();
      }
      o.scale.quantize = function() {
        return bu(0, 1, [0, 1]);
      };
      function bu(t, e, n) {
        var r, s;
        function a(l) {
          return n[Math.max(0, Math.min(s, Math.floor(r * (l - t))))];
        }
        function u() {
          return r = n.length / (e - t), s = n.length - 1, a;
        }
        return a.domain = function(l) {
          return arguments.length ? (t = +l[0], e = +l[l.length - 1], u()) : [t, e];
        }, a.range = function(l) {
          return arguments.length ? (n = l, u()) : n;
        }, a.invertExtent = function(l) {
          return l = n.indexOf(l), l = l < 0 ? NaN : l / r + t, [l, l + 1 / r];
        }, a.copy = function() {
          return bu(t, e, n);
        }, u();
      }
      o.scale.threshold = function() {
        return vu([0.5], [0, 1]);
      };
      function vu(t, e) {
        function n(r) {
          if (r <= r) return e[o.bisect(t, r)];
        }
        return n.domain = function(r) {
          return arguments.length ? (t = r, n) : t;
        }, n.range = function(r) {
          return arguments.length ? (e = r, n) : e;
        }, n.invertExtent = function(r) {
          return r = e.indexOf(r), [t[r - 1], t[r]];
        }, n.copy = function() {
          return vu(t, e);
        }, n;
      }
      o.scale.identity = function() {
        return yu([0, 1]);
      };
      function yu(t) {
        function e(n) {
          return +n;
        }
        return e.invert = e, e.domain = e.range = function(n) {
          return arguments.length ? (t = n.map(e), e) : t;
        }, e.ticks = function(n) {
          return fs(t, n);
        }, e.tickFormat = function(n, r) {
          return ds(t, n, r);
        }, e.copy = function() {
          return yu(t);
        }, e;
      }
      o.svg = {};
      function ip() {
        return 0;
      }
      o.svg.arc = function() {
        var t = op, e = sp, n = ip, r = Ii, s = _u, a = wu, u = ap;
        function l() {
          var d = Math.max(0, +t.apply(this, arguments)), h = Math.max(0, +e.apply(this, arguments)), g = s.apply(this, arguments) - re, m = a.apply(this, arguments) - re, w = Math.abs(m - g), M = g > m ? 0 : 1;
          if (h < d && (v = h, h = d, d = v), w >= $f) return c(h, M) + (d ? c(d, 1 - M) : "") + "Z";
          var v, _, S, T, x = 0, k = 0, I, R, O, F, G, X, lt, et, rt = [];
          if ((T = (+u.apply(this, arguments) || 0) / 2) && (S = r === Ii ? Math.sqrt(d * d + h * h) : +r.apply(this, arguments), M || (k *= -1), h && (k = En(S / h * Math.sin(T))), d && (x = En(S / d * Math.sin(T)))), h) {
            I = h * Math.cos(g + k), R = h * Math.sin(g + k), O = h * Math.cos(m - k), F = h * Math.sin(m - k);
            var V = Math.abs(m - g - 2 * k) <= Nt ? 0 : 1;
            if (k && zi(I, R, O, F) === M ^ V) {
              var W = (g + m) / 2;
              I = h * Math.cos(W), R = h * Math.sin(W), O = F = null;
            }
          } else
            I = R = 0;
          if (d) {
            G = d * Math.cos(m - x), X = d * Math.sin(m - x), lt = d * Math.cos(g + x), et = d * Math.sin(g + x);
            var Z = Math.abs(g - m + 2 * x) <= Nt ? 0 : 1;
            if (x && zi(G, X, lt, et) === 1 - M ^ Z) {
              var $ = (g + m) / 2;
              G = d * Math.cos($), X = d * Math.sin($), lt = et = null;
            }
          } else
            G = X = 0;
          if (w > ct && (v = Math.min(Math.abs(h - d) / 2, +n.apply(this, arguments))) > 1e-3) {
            _ = d < h ^ M ? 0 : 1;
            var Q = v, gt = v;
            if (w < Nt) {
              var Ct = lt == null ? [G, X] : O == null ? [I, R] : Ko([I, R], [lt, et], [O, F], [G, X]), At = I - Ct[0], $t = R - Ct[1], qt = O - Ct[0], we = F - Ct[1], ke = 1 / Math.sin(Math.acos((At * qt + $t * we) / (Math.sqrt(At * At + $t * $t) * Math.sqrt(qt * qt + we * we))) / 2), Se = Math.sqrt(Ct[0] * Ct[0] + Ct[1] * Ct[1]);
              gt = Math.min(v, (d - Se) / (ke - 1)), Q = Math.min(v, (h - Se) / (ke + 1));
            }
            if (O != null) {
              var Pe = Di(lt == null ? [G, X] : [lt, et], [I, R], h, Q, M), _e = Di([O, F], [G, X], h, Q, M);
              v === Q ? rt.push("M", Pe[0], "A", Q, ",", Q, " 0 0,", _, " ", Pe[1], "A", h, ",", h, " 0 ", 1 - M ^ zi(Pe[1][0], Pe[1][1], _e[1][0], _e[1][1]), ",", M, " ", _e[1], "A", Q, ",", Q, " 0 0,", _, " ", _e[0]) : rt.push("M", Pe[0], "A", Q, ",", Q, " 0 1,", _, " ", _e[0]);
            } else
              rt.push("M", I, ",", R);
            if (lt != null) {
              var Le = Di([I, R], [lt, et], d, -gt, M), Kn = Di([G, X], O == null ? [I, R] : [O, F], d, -gt, M);
              v === gt ? rt.push("L", Kn[0], "A", gt, ",", gt, " 0 0,", _, " ", Kn[1], "A", d, ",", d, " 0 ", M ^ zi(Kn[1][0], Kn[1][1], Le[1][0], Le[1][1]), ",", 1 - M, " ", Le[1], "A", gt, ",", gt, " 0 0,", _, " ", Le[0]) : rt.push("L", Kn[0], "A", gt, ",", gt, " 0 0,", _, " ", Le[0]);
            } else
              rt.push("L", G, ",", X);
          } else
            rt.push("M", I, ",", R), O != null && rt.push("A", h, ",", h, " 0 ", V, ",", M, " ", O, ",", F), rt.push("L", G, ",", X), lt != null && rt.push("A", d, ",", d, " 0 ", Z, ",", 1 - M, " ", lt, ",", et);
          return rt.push("Z"), rt.join("");
        }
        function c(d, h) {
          return "M0," + d + "A" + d + "," + d + " 0 1," + h + " 0," + -d + "A" + d + "," + d + " 0 1," + h + " 0," + d;
        }
        return l.innerRadius = function(d) {
          return arguments.length ? (t = Gt(d), l) : t;
        }, l.outerRadius = function(d) {
          return arguments.length ? (e = Gt(d), l) : e;
        }, l.cornerRadius = function(d) {
          return arguments.length ? (n = Gt(d), l) : n;
        }, l.padRadius = function(d) {
          return arguments.length ? (r = d == Ii ? Ii : Gt(d), l) : r;
        }, l.startAngle = function(d) {
          return arguments.length ? (s = Gt(d), l) : s;
        }, l.endAngle = function(d) {
          return arguments.length ? (a = Gt(d), l) : a;
        }, l.padAngle = function(d) {
          return arguments.length ? (u = Gt(d), l) : u;
        }, l.centroid = function() {
          var d = (+t.apply(this, arguments) + +e.apply(this, arguments)) / 2, h = (+s.apply(this, arguments) + +a.apply(this, arguments)) / 2 - re;
          return [Math.cos(h) * d, Math.sin(h) * d];
        }, l;
      };
      var Ii = "auto";
      function op(t) {
        return t.innerRadius;
      }
      function sp(t) {
        return t.outerRadius;
      }
      function _u(t) {
        return t.startAngle;
      }
      function wu(t) {
        return t.endAngle;
      }
      function ap(t) {
        return t && t.padAngle;
      }
      function zi(t, e, n, r) {
        return (t - n) * e - (e - r) * t > 0 ? 0 : 1;
      }
      function Di(t, e, n, r, s) {
        var a = t[0] - e[0], u = t[1] - e[1], l = (s ? r : -r) / Math.sqrt(a * a + u * u), c = l * u, d = -l * a, h = t[0] + c, g = t[1] + d, m = e[0] + c, w = e[1] + d, M = (h + m) / 2, v = (g + w) / 2, _ = m - h, S = w - g, T = _ * _ + S * S, x = n - r, k = h * w - m * g, I = (S < 0 ? -1 : 1) * Math.sqrt(Math.max(0, x * x * T - k * k)), R = (k * S - _ * I) / T, O = (-k * _ - S * I) / T, F = (k * S + _ * I) / T, G = (-k * _ + S * I) / T, X = R - M, lt = O - v, et = F - M, rt = G - v;
        return X * X + lt * lt > et * et + rt * rt && (R = F, O = G), [[R - c, O - d], [R * n / x, O * n / x]];
      }
      function Su(t) {
        var e = ur, n = Tr, r = Er, s = Ke, a = s.key, u = 0.7;
        function l(c) {
          var d = [], h = [], g = -1, m = c.length, w, M = Gt(e), v = Gt(n);
          function _() {
            d.push("M", s(t(h), u));
          }
          for (; ++g < m; )
            r.call(this, w = c[g], g) ? h.push([+M.call(this, w, g), +v.call(this, w, g)]) : h.length && (_(), h = []);
          return h.length && _(), d.length ? d.join("") : null;
        }
        return l.x = function(c) {
          return arguments.length ? (e = c, l) : e;
        }, l.y = function(c) {
          return arguments.length ? (n = c, l) : n;
        }, l.defined = function(c) {
          return arguments.length ? (r = c, l) : r;
        }, l.interpolate = function(c) {
          return arguments.length ? (typeof c == "function" ? a = s = c : a = (s = hs.get(c) || Ke).key, l) : a;
        }, l.tension = function(c) {
          return arguments.length ? (u = c, l) : u;
        }, l;
      }
      o.svg.line = function() {
        return Su(Kt);
      };
      var hs = o.map({
        linear: Ke,
        "linear-closed": xu,
        step: lp,
        "step-before": ps,
        "step-after": gs,
        basis: Cu,
        "basis-open": dp,
        "basis-closed": hp,
        bundle: pp,
        cardinal: fp,
        "cardinal-open": up,
        "cardinal-closed": cp,
        monotone: bp
      });
      hs.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function Ke(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function xu(t) {
        return t.join("L") + "Z";
      }
      function lp(t) {
        for (var e = 0, n = t.length, r = t[0], s = [r[0], ",", r[1]]; ++e < n; ) s.push("H", (r[0] + (r = t[e])[0]) / 2, "V", r[1]);
        return n > 1 && s.push("H", r[0]), s.join("");
      }
      function ps(t) {
        for (var e = 0, n = t.length, r = t[0], s = [r[0], ",", r[1]]; ++e < n; ) s.push("V", (r = t[e])[1], "H", r[0]);
        return s.join("");
      }
      function gs(t) {
        for (var e = 0, n = t.length, r = t[0], s = [r[0], ",", r[1]]; ++e < n; ) s.push("H", (r = t[e])[0], "V", r[1]);
        return s.join("");
      }
      function up(t, e) {
        return t.length < 4 ? Ke(t) : t[1] + ji(t.slice(1, -1), ms(t, e));
      }
      function cp(t, e) {
        return t.length < 3 ? xu(t) : t[0] + ji((t.push(t[0]), t), ms([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function fp(t, e) {
        return t.length < 3 ? Ke(t) : t[0] + ji(t, ms(t, e));
      }
      function ji(t, e) {
        if (e.length < 1 || t.length != e.length && t.length != e.length + 2)
          return Ke(t);
        var n = t.length != e.length, r = "", s = t[0], a = t[1], u = e[0], l = u, c = 1;
        if (n && (r += "Q" + (a[0] - u[0] * 2 / 3) + "," + (a[1] - u[1] * 2 / 3) + "," + a[0] + "," + a[1], s = t[1], c = 2), e.length > 1) {
          l = e[1], a = t[c], c++, r += "C" + (s[0] + u[0]) + "," + (s[1] + u[1]) + "," + (a[0] - l[0]) + "," + (a[1] - l[1]) + "," + a[0] + "," + a[1];
          for (var d = 2; d < e.length; d++, c++)
            a = t[c], l = e[d], r += "S" + (a[0] - l[0]) + "," + (a[1] - l[1]) + "," + a[0] + "," + a[1];
        }
        if (n) {
          var h = t[c];
          r += "Q" + (a[0] + l[0] * 2 / 3) + "," + (a[1] + l[1] * 2 / 3) + "," + h[0] + "," + h[1];
        }
        return r;
      }
      function ms(t, e) {
        for (var n = [], r = (1 - e) / 2, s, a = t[0], u = t[1], l = 1, c = t.length; ++l < c; )
          s = a, a = u, u = t[l], n.push([r * (u[0] - s[0]), r * (u[1] - s[1])]);
        return n;
      }
      function Cu(t) {
        if (t.length < 3) return Ke(t);
        var e = 1, n = t.length, r = t[0], s = r[0], a = r[1], u = [s, s, s, (r = t[1])[0]], l = [a, a, a, r[1]], c = [s, ",", a, "L", je(Pn, u), ",", je(Pn, l)];
        for (t.push(t[n - 1]); ++e <= n; )
          r = t[e], u.shift(), u.push(r[0]), l.shift(), l.push(r[1]), bs(c, u, l);
        return t.pop(), c.push("L", r), c.join("");
      }
      function dp(t) {
        if (t.length < 4) return Ke(t);
        for (var e = [], n = -1, r = t.length, s, a = [0], u = [0]; ++n < 3; )
          s = t[n], a.push(s[0]), u.push(s[1]);
        for (e.push(je(Pn, a) + "," + je(Pn, u)), --n; ++n < r; )
          s = t[n], a.shift(), a.push(s[0]), u.shift(), u.push(s[1]), bs(e, a, u);
        return e.join("");
      }
      function hp(t) {
        for (var e, n = -1, r = t.length, s = r + 4, a, u = [], l = []; ++n < 4; )
          a = t[n % r], u.push(a[0]), l.push(a[1]);
        for (e = [je(Pn, u), ",", je(Pn, l)], --n; ++n < s; )
          a = t[n % r], u.shift(), u.push(a[0]), l.shift(), l.push(a[1]), bs(e, u, l);
        return e.join("");
      }
      function pp(t, e) {
        var n = t.length - 1;
        if (n)
          for (var r = t[0][0], s = t[0][1], a = t[n][0] - r, u = t[n][1] - s, l = -1, c, d; ++l <= n; )
            c = t[l], d = l / n, c[0] = e * c[0] + (1 - e) * (r + d * a), c[1] = e * c[1] + (1 - e) * (s + d * u);
        return Cu(t);
      }
      function je(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var Eu = [0, 2 / 3, 1 / 3, 0], ku = [0, 1 / 3, 2 / 3, 0], Pn = [0, 1 / 6, 2 / 3, 1 / 6];
      function bs(t, e, n) {
        t.push("C", je(Eu, e), ",", je(Eu, n), ",", je(ku, e), ",", je(ku, n), ",", je(Pn, e), ",", je(Pn, n));
      }
      function vs(t, e) {
        return (e[1] - t[1]) / (e[0] - t[0]);
      }
      function gp(t) {
        for (var e = 0, n = t.length - 1, r = [], s = t[0], a = t[1], u = r[0] = vs(s, a); ++e < n; )
          r[e] = (u + (u = vs(s = a, a = t[e + 1]))) / 2;
        return r[e] = u, r;
      }
      function mp(t) {
        for (var e = [], n, r, s, a, u = gp(t), l = -1, c = t.length - 1; ++l < c; )
          n = vs(t[l], t[l + 1]), D(n) < ct ? u[l] = u[l + 1] = 0 : (r = u[l] / n, s = u[l + 1] / n, a = r * r + s * s, a > 9 && (a = n * 3 / Math.sqrt(a), u[l] = a * r, u[l + 1] = a * s));
        for (l = -1; ++l <= c; )
          a = (t[Math.min(c, l + 1)][0] - t[Math.max(0, l - 1)][0]) / (6 * (1 + u[l] * u[l])), e.push([a || 0, u[l] * a || 0]);
        return e;
      }
      function bp(t) {
        return t.length < 3 ? Ke(t) : t[0] + ji(t, mp(t));
      }
      o.svg.line.radial = function() {
        var t = Su(Mu);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function Mu(t) {
        for (var e, n = -1, r = t.length, s, a; ++n < r; )
          e = t[n], s = e[0], a = e[1] - re, e[0] = s * Math.cos(a), e[1] = s * Math.sin(a);
        return t;
      }
      function Tu(t) {
        var e = ur, n = ur, r = 0, s = Tr, a = Er, u = Ke, l = u.key, c = u, d = "L", h = 0.7;
        function g(m) {
          var w = [], M = [], v = [], _ = -1, S = m.length, T, x = Gt(e), k = Gt(r), I = e === n ? function() {
            return O;
          } : Gt(n), R = r === s ? function() {
            return F;
          } : Gt(s), O, F;
          function G() {
            w.push("M", u(t(v), h), d, c(t(M.reverse()), h), "Z");
          }
          for (; ++_ < S; )
            a.call(this, T = m[_], _) ? (M.push([O = +x.call(this, T, _), F = +k.call(this, T, _)]), v.push([+I.call(this, T, _), +R.call(this, T, _)])) : M.length && (G(), M = [], v = []);
          return M.length && G(), w.length ? w.join("") : null;
        }
        return g.x = function(m) {
          return arguments.length ? (e = n = m, g) : n;
        }, g.x0 = function(m) {
          return arguments.length ? (e = m, g) : e;
        }, g.x1 = function(m) {
          return arguments.length ? (n = m, g) : n;
        }, g.y = function(m) {
          return arguments.length ? (r = s = m, g) : s;
        }, g.y0 = function(m) {
          return arguments.length ? (r = m, g) : r;
        }, g.y1 = function(m) {
          return arguments.length ? (s = m, g) : s;
        }, g.defined = function(m) {
          return arguments.length ? (a = m, g) : a;
        }, g.interpolate = function(m) {
          return arguments.length ? (typeof m == "function" ? l = u = m : l = (u = hs.get(m) || Ke).key, c = u.reverse || u, d = u.closed ? "M" : "L", g) : l;
        }, g.tension = function(m) {
          return arguments.length ? (h = m, g) : h;
        }, g;
      }
      ps.reverse = gs, gs.reverse = ps, o.svg.area = function() {
        return Tu(Kt);
      }, o.svg.area.radial = function() {
        var t = Tu(Mu);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, o.svg.chord = function() {
        var t = Go, e = qo, n = vp, r = _u, s = wu;
        function a(h, g) {
          var m = u(this, t, h, g), w = u(this, e, h, g);
          return "M" + m.p0 + c(m.r, m.p1, m.a1 - m.a0) + (l(m, w) ? d(m.r, m.p1, m.r, m.p0) : d(m.r, m.p1, w.r, w.p0) + c(w.r, w.p1, w.a1 - w.a0) + d(w.r, w.p1, m.r, m.p0)) + "Z";
        }
        function u(h, g, m, w) {
          var M = g.call(h, m, w), v = n.call(h, M, w), _ = r.call(h, M, w) - re, S = s.call(h, M, w) - re;
          return {
            r: v,
            a0: _,
            a1: S,
            p0: [v * Math.cos(_), v * Math.sin(_)],
            p1: [v * Math.cos(S), v * Math.sin(S)]
          };
        }
        function l(h, g) {
          return h.a0 == g.a0 && h.a1 == g.a1;
        }
        function c(h, g, m) {
          return "A" + h + "," + h + " 0 " + +(m > Nt) + ",1 " + g;
        }
        function d(h, g, m, w) {
          return "Q 0,0 " + w;
        }
        return a.radius = function(h) {
          return arguments.length ? (n = Gt(h), a) : n;
        }, a.source = function(h) {
          return arguments.length ? (t = Gt(h), a) : t;
        }, a.target = function(h) {
          return arguments.length ? (e = Gt(h), a) : e;
        }, a.startAngle = function(h) {
          return arguments.length ? (r = Gt(h), a) : r;
        }, a.endAngle = function(h) {
          return arguments.length ? (s = Gt(h), a) : s;
        }, a;
      };
      function vp(t) {
        return t.radius;
      }
      o.svg.diagonal = function() {
        var t = Go, e = qo, n = Nu;
        function r(s, a) {
          var u = t.call(this, s, a), l = e.call(this, s, a), c = (u.y + l.y) / 2, d = [u, {
            x: u.x,
            y: c
          }, {
            x: l.x,
            y: c
          }, l];
          return d = d.map(n), "M" + d[0] + "C" + d[1] + " " + d[2] + " " + d[3];
        }
        return r.source = function(s) {
          return arguments.length ? (t = Gt(s), r) : t;
        }, r.target = function(s) {
          return arguments.length ? (e = Gt(s), r) : e;
        }, r.projection = function(s) {
          return arguments.length ? (n = s, r) : n;
        }, r;
      };
      function Nu(t) {
        return [t.x, t.y];
      }
      o.svg.diagonal.radial = function() {
        var t = o.svg.diagonal(), e = Nu, n = t.projection;
        return t.projection = function(r) {
          return arguments.length ? n(yp(e = r)) : e;
        }, t;
      };
      function yp(t) {
        return function() {
          var e = t.apply(this, arguments), n = e[0], r = e[1] - re;
          return [n * Math.cos(r), n * Math.sin(r)];
        };
      }
      o.svg.symbol = function() {
        var t = wp, e = _p;
        function n(r, s) {
          return (Pu.get(t.call(this, r, s)) || Au)(e.call(this, r, s));
        }
        return n.type = function(r) {
          return arguments.length ? (t = Gt(r), n) : t;
        }, n.size = function(r) {
          return arguments.length ? (e = Gt(r), n) : e;
        }, n;
      };
      function _p() {
        return 64;
      }
      function wp() {
        return "circle";
      }
      function Au(t) {
        var e = Math.sqrt(t / Nt);
        return "M0," + e + "A" + e + "," + e + " 0 1,1 0," + -e + "A" + e + "," + e + " 0 1,1 0," + e + "Z";
      }
      var Pu = o.map({
        circle: Au,
        cross: function(t) {
          var e = Math.sqrt(t / 5) / 2;
          return "M" + -3 * e + "," + -e + "H" + -e + "V" + -3 * e + "H" + e + "V" + -e + "H" + 3 * e + "V" + e + "H" + e + "V" + 3 * e + "H" + -e + "V" + e + "H" + -3 * e + "Z";
        },
        diamond: function(t) {
          var e = Math.sqrt(t / (2 * Lu)), n = e * Lu;
          return "M0," + -e + "L" + n + ",0 0," + e + " " + -n + ",0Z";
        },
        square: function(t) {
          var e = Math.sqrt(t) / 2;
          return "M" + -e + "," + -e + "L" + e + "," + -e + " " + e + "," + e + " " + -e + "," + e + "Z";
        },
        "triangle-down": function(t) {
          var e = Math.sqrt(t / Ui), n = e * Ui / 2;
          return "M0," + n + "L" + e + "," + -n + " " + -e + "," + -n + "Z";
        },
        "triangle-up": function(t) {
          var e = Math.sqrt(t / Ui), n = e * Ui / 2;
          return "M0," + -n + "L" + e + "," + n + " " + -e + "," + n + "Z";
        }
      });
      o.svg.symbolTypes = Pu.keys();
      var Ui = Math.sqrt(3), Lu = Math.tan(30 * Mt);
      Lt.transition = function(t) {
        for (var e = Hn || ++Ou, n = _s(t), r = [], s, a, u = $i || {
          time: Date.now(),
          ease: Zd,
          delay: 0,
          duration: 250
        }, l = -1, c = this.length; ++l < c; ) {
          r.push(s = []);
          for (var d = this[l], h = -1, g = d.length; ++h < g; )
            (a = d[h]) && Bi(a, h, n, e, u), s.push(a);
        }
        return Ir(r, n, e);
      }, Lt.interrupt = function(t) {
        return this.each(t == null ? Vi : Fu(_s(t)));
      };
      var Vi = Fu(_s());
      function Fu(t) {
        return function() {
          var e, n, r;
          (e = this[t]) && (r = e[n = e.active]) && (r.timer.c = null, r.timer.t = NaN, --e.count ? delete e[n] : delete this[t], e.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
        };
      }
      function Ir(t, e, n) {
        return fn(t, fe), t.namespace = e, t.id = n, t;
      }
      var fe = [], Ou = 0, Hn, $i;
      fe.call = Lt.call, fe.empty = Lt.empty, fe.node = Lt.node, fe.size = Lt.size, o.transition = function(t, e) {
        return t && t.transition ? Hn ? t.transition(e) : t : o.selection().transition(t);
      }, o.transition.prototype = fe, fe.select = function(t) {
        var e = this.id, n = this.namespace, r = [], s, a, u;
        t = Be(t);
        for (var l = -1, c = this.length; ++l < c; ) {
          r.push(s = []);
          for (var d = this[l], h = -1, g = d.length; ++h < g; )
            (u = d[h]) && (a = t.call(u, u.__data__, h, l)) ? ("__data__" in u && (a.__data__ = u.__data__), Bi(a, h, n, e, u[n][e]), s.push(a)) : s.push(null);
        }
        return Ir(r, n, e);
      }, fe.selectAll = function(t) {
        var e = this.id, n = this.namespace, r = [], s, a, u, l, c;
        t = rn(t);
        for (var d = -1, h = this.length; ++d < h; )
          for (var g = this[d], m = -1, w = g.length; ++m < w; )
            if (u = g[m]) {
              c = u[n][e], a = t.call(u, u.__data__, m, d), r.push(s = []);
              for (var M = -1, v = a.length; ++M < v; )
                (l = a[M]) && Bi(l, M, n, e, c), s.push(l);
            }
        return Ir(r, n, e);
      }, fe.filter = function(t) {
        var e = [], n, r, s;
        typeof t != "function" && (t = st(t));
        for (var a = 0, u = this.length; a < u; a++) {
          e.push(n = []);
          for (var r = this[a], l = 0, c = r.length; l < c; l++)
            (s = r[l]) && t.call(s, s.__data__, l, a) && n.push(s);
        }
        return Ir(e, this.namespace, this.id);
      }, fe.tween = function(t, e) {
        var n = this.id, r = this.namespace;
        return arguments.length < 2 ? this.node()[r][n].tween.get(t) : Qt(this, e == null ? function(s) {
          s[r][n].tween.remove(t);
        } : function(s) {
          s[r][n].tween.set(t, e);
        });
      };
      function ys(t, e, n, r) {
        var s = t.id, a = t.namespace;
        return Qt(t, typeof n == "function" ? function(u, l, c) {
          u[a][s].tween.set(e, r(n.call(u, u.__data__, l, c)));
        } : (n = r(n), function(u) {
          u[a][s].tween.set(e, n);
        }));
      }
      fe.attr = function(t, e) {
        if (arguments.length < 2) {
          for (e in t) this.attr(e, t[e]);
          return this;
        }
        var n = t == "transform" ? Xl : Wn, r = o.ns.qualify(t);
        function s() {
          this.removeAttribute(r);
        }
        function a() {
          this.removeAttributeNS(r.space, r.local);
        }
        function u(c) {
          return c == null ? s : (c += "", function() {
            var d = this.getAttribute(r), h;
            return d !== c && (h = n(d, c), function(g) {
              this.setAttribute(r, h(g));
            });
          });
        }
        function l(c) {
          return c == null ? a : (c += "", function() {
            var d = this.getAttributeNS(r.space, r.local), h;
            return d !== c && (h = n(d, c), function(g) {
              this.setAttributeNS(r.space, r.local, h(g));
            });
          });
        }
        return ys(this, "attr." + t, e, r.local ? l : u);
      }, fe.attrTween = function(t, e) {
        var n = o.ns.qualify(t);
        function r(a, u) {
          var l = e.call(this, a, u, this.getAttribute(n));
          return l && function(c) {
            this.setAttribute(n, l(c));
          };
        }
        function s(a, u) {
          var l = e.call(this, a, u, this.getAttributeNS(n.space, n.local));
          return l && function(c) {
            this.setAttributeNS(n.space, n.local, l(c));
          };
        }
        return this.tween("attr." + t, n.local ? s : r);
      }, fe.style = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = "");
            for (n in t) this.style(n, t[n], e);
            return this;
          }
          n = "";
        }
        function s() {
          this.style.removeProperty(t);
        }
        function a(u) {
          return u == null ? s : (u += "", function() {
            var l = C(this).getComputedStyle(this, null).getPropertyValue(t), c;
            return l !== u && (c = Wn(l, u), function(d) {
              this.style.setProperty(t, c(d), n);
            });
          });
        }
        return ys(this, "style." + t, e, a);
      }, fe.styleTween = function(t, e, n) {
        arguments.length < 3 && (n = "");
        function r(s, a) {
          var u = e.call(this, s, a, C(this).getComputedStyle(this, null).getPropertyValue(t));
          return u && function(l) {
            this.style.setProperty(t, u(l), n);
          };
        }
        return this.tween("style." + t, r);
      }, fe.text = function(t) {
        return ys(this, "text", t, Sp);
      };
      function Sp(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      fe.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var e;
          this[t].count < 2 && (e = this.parentNode) && e.removeChild(this);
        });
      }, fe.ease = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].ease : (typeof t != "function" && (t = o.ease.apply(o, arguments)), Qt(this, function(r) {
          r[n][e].ease = t;
        }));
      }, fe.delay = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].delay : Qt(this, typeof t == "function" ? function(r, s, a) {
          r[n][e].delay = +t.call(r, r.__data__, s, a);
        } : (t = +t, function(r) {
          r[n][e].delay = t;
        }));
      }, fe.duration = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].duration : Qt(this, typeof t == "function" ? function(r, s, a) {
          r[n][e].duration = Math.max(1, t.call(r, r.__data__, s, a));
        } : (t = Math.max(1, t), function(r) {
          r[n][e].duration = t;
        }));
      }, fe.each = function(t, e) {
        var n = this.id, r = this.namespace;
        if (arguments.length < 2) {
          var s = $i, a = Hn;
          try {
            Hn = n, Qt(this, function(u, l, c) {
              $i = u[r][n], t.call(u, u.__data__, l, c);
            });
          } finally {
            $i = s, Hn = a;
          }
        } else
          Qt(this, function(u) {
            var l = u[r][n];
            (l.event || (l.event = o.dispatch("start", "end", "interrupt"))).on(t, e);
          });
        return this;
      }, fe.transition = function() {
        for (var t = this.id, e = ++Ou, n = this.namespace, r = [], s, a, u, l, c = 0, d = this.length; c < d; c++) {
          r.push(s = []);
          for (var a = this[c], h = 0, g = a.length; h < g; h++)
            (u = a[h]) && (l = u[n][t], Bi(u, h, n, e, {
              time: l.time,
              ease: l.ease,
              delay: l.delay + l.duration,
              duration: l.duration
            })), s.push(u);
        }
        return Ir(r, n, e);
      };
      function _s(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function Bi(t, e, n, r, s) {
        var a = t[n] || (t[n] = {
          active: 0,
          count: 0
        }), u = a[r], l, c, d, h, g;
        function m(v) {
          var _ = u.delay;
          if (c.t = _ + l, _ <= v) return w(v - _);
          c.c = w;
        }
        function w(v) {
          var _ = a.active, S = a[_];
          S && (S.timer.c = null, S.timer.t = NaN, --a.count, delete a[_], S.event && S.event.interrupt.call(t, t.__data__, S.index));
          for (var T in a)
            if (+T < r) {
              var x = a[T];
              x.timer.c = null, x.timer.t = NaN, --a.count, delete a[T];
            }
          c.c = M, si(function() {
            return c.c && M(v || 1) && (c.c = null, c.t = NaN), 1;
          }, 0, l), a.active = r, u.event && u.event.start.call(t, t.__data__, e), g = [], u.tween.forEach(function(k, I) {
            (I = I.call(t, t.__data__, e)) && g.push(I);
          }), h = u.ease, d = u.duration;
        }
        function M(v) {
          for (var _ = v / d, S = h(_), T = g.length; T > 0; )
            g[--T].call(t, S);
          if (_ >= 1)
            return u.event && u.event.end.call(t, t.__data__, e), --a.count ? delete a[r] : delete t[n], 1;
        }
        u || (l = s.time, c = si(m, 0, l), u = a[r] = {
          tween: new dt(),
          time: l,
          timer: c,
          delay: s.delay,
          duration: s.duration,
          ease: s.ease,
          index: e
        }, s = null, ++a.count);
      }
      o.svg.axis = function() {
        var t = o.scale.linear(), e = Ru, n = 6, r = 6, s = 3, a = [10], u = null, l;
        function c(d) {
          d.each(function() {
            var h = o.select(this), g = this.__chart__ || t, m = this.__chart__ = t.copy(), w = u ?? (m.ticks ? m.ticks.apply(m, a) : m.domain()), M = l ?? (m.tickFormat ? m.tickFormat.apply(m, a) : Kt), v = h.selectAll(".tick").data(w, m), _ = v.enter().insert("g", ".domain").attr("class", "tick").style("opacity", ct), S = o.transition(v.exit()).style("opacity", ct).remove(), T = o.transition(v.order()).style("opacity", 1), x = Math.max(n, 0) + s, k, I = Li(m), R = h.selectAll(".domain").data([0]), O = (R.enter().append("path").attr("class", "domain"), o.transition(R));
            _.append("line"), _.append("text");
            var F = _.select("line"), G = T.select("line"), X = v.select("text").text(M), lt = _.select("text"), et = T.select("text"), rt = e === "top" || e === "left" ? -1 : 1, V, W, Z, $;
            if (e === "bottom" || e === "top" ? (k = Cp, V = "x", Z = "y", W = "x2", $ = "y2", X.attr("dy", rt < 0 ? "0em" : ".71em").style("text-anchor", "middle"), O.attr("d", "M" + I[0] + "," + rt * r + "V0H" + I[1] + "V" + rt * r)) : (k = Ep, V = "y", Z = "x", W = "y2", $ = "x2", X.attr("dy", ".32em").style("text-anchor", rt < 0 ? "end" : "start"), O.attr("d", "M" + rt * r + "," + I[0] + "H0V" + I[1] + "H" + rt * r)), F.attr($, rt * n), lt.attr(Z, rt * x), G.attr(W, 0).attr($, rt * n), et.attr(V, 0).attr(Z, rt * x), m.rangeBand) {
              var Q = m, gt = Q.rangeBand() / 2;
              g = m = function(Ct) {
                return Q(Ct) + gt;
              };
            } else g.rangeBand ? g = m : S.call(k, m, g);
            _.call(k, g, m), T.call(k, m, m);
          });
        }
        return c.scale = function(d) {
          return arguments.length ? (t = d, c) : t;
        }, c.orient = function(d) {
          return arguments.length ? (e = d in xp ? d + "" : Ru, c) : e;
        }, c.ticks = function() {
          return arguments.length ? (a = p(arguments), c) : a;
        }, c.tickValues = function(d) {
          return arguments.length ? (u = d, c) : u;
        }, c.tickFormat = function(d) {
          return arguments.length ? (l = d, c) : l;
        }, c.tickSize = function(d) {
          var h = arguments.length;
          return h ? (n = +d, r = +arguments[h - 1], c) : n;
        }, c.innerTickSize = function(d) {
          return arguments.length ? (n = +d, c) : n;
        }, c.outerTickSize = function(d) {
          return arguments.length ? (r = +d, c) : r;
        }, c.tickPadding = function(d) {
          return arguments.length ? (s = +d, c) : s;
        }, c.tickSubdivide = function() {
          return arguments.length && c;
        }, c;
      };
      var Ru = "bottom", xp = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function Cp(t, e, n) {
        t.attr("transform", function(r) {
          var s = e(r);
          return "translate(" + (isFinite(s) ? s : n(r)) + ",0)";
        });
      }
      function Ep(t, e, n) {
        t.attr("transform", function(r) {
          var s = e(r);
          return "translate(0," + (isFinite(s) ? s : n(r)) + ")";
        });
      }
      o.svg.brush = function() {
        var t = Fe(h, "brushstart", "brush", "brushend"), e = null, n = null, r = [0, 0], s = [0, 0], a, u, l = !0, c = !0, d = ws[0];
        function h(v) {
          v.each(function() {
            var _ = o.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", M).on("touchstart.brush", M), S = _.selectAll(".background").data([0]);
            S.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), _.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var T = _.selectAll(".resize").data(d, Kt);
            T.exit().remove(), T.enter().append("g").attr("class", function(R) {
              return "resize " + R;
            }).style("cursor", function(R) {
              return kp[R];
            }).append("rect").attr("x", function(R) {
              return /[ew]$/.test(R) ? -3 : null;
            }).attr("y", function(R) {
              return /^[ns]/.test(R) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), T.style("display", h.empty() ? "none" : null);
            var x = o.transition(_), k = o.transition(S), I;
            e && (I = Li(e), k.attr("x", I[0]).attr("width", I[1] - I[0]), m(x)), n && (I = Li(n), k.attr("y", I[0]).attr("height", I[1] - I[0]), w(x)), g(x);
          });
        }
        h.event = function(v) {
          v.each(function() {
            var _ = t.of(this, arguments), S = {
              x: r,
              y: s,
              i: a,
              j: u
            }, T = this.__chart__ || S;
            this.__chart__ = S, Hn ? o.select(this).transition().each("start.brush", function() {
              a = T.i, u = T.j, r = T.x, s = T.y, _({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var x = Pi(r, S.x), k = Pi(s, S.y);
              return a = u = null, function(I) {
                r = S.x = x(I), s = S.y = k(I), _({
                  type: "brush",
                  mode: "resize"
                });
              };
            }).each("end.brush", function() {
              a = S.i, u = S.j, _({
                type: "brush",
                mode: "resize"
              }), _({
                type: "brushend"
              });
            }) : (_({
              type: "brushstart"
            }), _({
              type: "brush",
              mode: "resize"
            }), _({
              type: "brushend"
            }));
          });
        };
        function g(v) {
          v.selectAll(".resize").attr("transform", function(_) {
            return "translate(" + r[+/e$/.test(_)] + "," + s[+/^s/.test(_)] + ")";
          });
        }
        function m(v) {
          v.select(".extent").attr("x", r[0]), v.selectAll(".extent,.n>rect,.s>rect").attr("width", r[1] - r[0]);
        }
        function w(v) {
          v.select(".extent").attr("y", s[0]), v.selectAll(".extent,.e>rect,.w>rect").attr("height", s[1] - s[0]);
        }
        function M() {
          var v = this, _ = o.select(o.event.target), S = t.of(v, arguments), T = o.select(v), x = _.datum(), k = !/^(n|s)$/.test(x) && e, I = !/^(e|w)$/.test(x) && n, R = _.classed("extent"), O = Hr(v), F, G = o.mouse(v), X, lt = o.select(C(v)).on("keydown.brush", V).on("keyup.brush", W);
          if (o.event.changedTouches ? lt.on("touchmove.brush", Z).on("touchend.brush", Q) : lt.on("mousemove.brush", Z).on("mouseup.brush", Q), T.interrupt().selectAll("*").interrupt(), R)
            G[0] = r[0] - G[0], G[1] = s[0] - G[1];
          else if (x) {
            var et = +/w$/.test(x), rt = +/^n/.test(x);
            X = [r[1 - et] - G[0], s[1 - rt] - G[1]], G[0] = r[et], G[1] = s[rt];
          } else o.event.altKey && (F = G.slice());
          T.style("pointer-events", "none").selectAll(".resize").style("display", null), o.select("body").style("cursor", _.style("cursor")), S({
            type: "brushstart"
          }), Z();
          function V() {
            o.event.keyCode == 32 && (R || (F = null, G[0] -= r[1], G[1] -= s[1], R = 2), ne());
          }
          function W() {
            o.event.keyCode == 32 && R == 2 && (G[0] += r[1], G[1] += s[1], R = 0, ne());
          }
          function Z() {
            var gt = o.mouse(v), Ct = !1;
            X && (gt[0] += X[0], gt[1] += X[1]), R || (o.event.altKey ? (F || (F = [(r[0] + r[1]) / 2, (s[0] + s[1]) / 2]), G[0] = r[+(gt[0] < F[0])], G[1] = s[+(gt[1] < F[1])]) : F = null), k && $(gt, e, 0) && (m(T), Ct = !0), I && $(gt, n, 1) && (w(T), Ct = !0), Ct && (g(T), S({
              type: "brush",
              mode: R ? "move" : "resize"
            }));
          }
          function $(gt, Ct, At) {
            var $t = Li(Ct), qt = $t[0], we = $t[1], ke = G[At], Se = At ? s : r, Pe = Se[1] - Se[0], _e, Le;
            if (R && (qt -= ke, we -= Pe + ke), _e = (At ? c : l) ? Math.max(qt, Math.min(we, gt[At])) : gt[At], R ? Le = (_e += ke) + Pe : (F && (ke = Math.max(qt, Math.min(we, 2 * F[At] - _e))), ke < _e ? (Le = _e, _e = ke) : Le = ke), Se[0] != _e || Se[1] != Le)
              return At ? u = null : a = null, Se[0] = _e, Se[1] = Le, !0;
          }
          function Q() {
            Z(), T.style("pointer-events", "all").selectAll(".resize").style("display", h.empty() ? "none" : null), o.select("body").style("cursor", null), lt.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), O(), S({
              type: "brushend"
            });
          }
        }
        return h.x = function(v) {
          return arguments.length ? (e = v, d = ws[!e << 1 | !n], h) : e;
        }, h.y = function(v) {
          return arguments.length ? (n = v, d = ws[!e << 1 | !n], h) : n;
        }, h.clamp = function(v) {
          return arguments.length ? (e && n ? (l = !!v[0], c = !!v[1]) : e ? l = !!v : n && (c = !!v), h) : e && n ? [l, c] : e ? l : n ? c : null;
        }, h.extent = function(v) {
          var _, S, T, x, k;
          return arguments.length ? (e && (_ = v[0], S = v[1], n && (_ = _[0], S = S[0]), a = [_, S], e.invert && (_ = e(_), S = e(S)), S < _ && (k = _, _ = S, S = k), (_ != r[0] || S != r[1]) && (r = [_, S])), n && (T = v[0], x = v[1], e && (T = T[1], x = x[1]), u = [T, x], n.invert && (T = n(T), x = n(x)), x < T && (k = T, T = x, x = k), (T != s[0] || x != s[1]) && (s = [T, x])), h) : (e && (a ? (_ = a[0], S = a[1]) : (_ = r[0], S = r[1], e.invert && (_ = e.invert(_), S = e.invert(S)), S < _ && (k = _, _ = S, S = k))), n && (u ? (T = u[0], x = u[1]) : (T = s[0], x = s[1], n.invert && (T = n.invert(T), x = n.invert(x)), x < T && (k = T, T = x, x = k))), e && n ? [[_, T], [S, x]] : e ? [_, S] : n && [T, x]);
        }, h.clear = function() {
          return h.empty() || (r = [0, 0], s = [0, 0], a = u = null), h;
        }, h.empty = function() {
          return !!e && r[0] == r[1] || !!n && s[0] == s[1];
        }, o.rebind(h, t, "on");
      };
      var kp = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, ws = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], Ss = mt.format = Ga.timeFormat, Iu = Ss.utc, zu = Iu("%Y-%m-%dT%H:%M:%S.%LZ");
      Ss.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? xs : zu;
      function xs(t) {
        return t.toISOString();
      }
      xs.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, xs.toString = zu.toString, mt.second = Un(function(t) {
        return new ye(Math.floor(t / 1e3) * 1e3);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), mt.seconds = mt.second.range, mt.seconds.utc = mt.second.utc.range, mt.minute = Un(function(t) {
        return new ye(Math.floor(t / 6e4) * 6e4);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), mt.minutes = mt.minute.range, mt.minutes.utc = mt.minute.utc.range, mt.hour = Un(function(t) {
        var e = t.getTimezoneOffset() / 60;
        return new ye((Math.floor(t / 36e5 - e) + e) * 36e5);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 36e5);
      }, function(t) {
        return t.getHours();
      }), mt.hours = mt.hour.range, mt.hours.utc = mt.hour.utc.range, mt.month = Un(function(t) {
        return t = mt.day(t), t.setDate(1), t;
      }, function(t, e) {
        t.setMonth(t.getMonth() + e);
      }, function(t) {
        return t.getMonth();
      }), mt.months = mt.month.range, mt.months.utc = mt.month.utc.range;
      function Cs(t, e, n) {
        function r(a) {
          return t(a);
        }
        r.invert = function(a) {
          return Xn(t.invert(a));
        }, r.domain = function(a) {
          return arguments.length ? (t.domain(a), r) : t.domain().map(Xn);
        };
        function s(a, u) {
          var l = a[1] - a[0], c = l / u, d = o.bisect(Yi, c);
          return d == Yi.length ? [e.year, mr(a.map(function(h) {
            return h / 31536e6;
          }), u)[2]] : d ? e[c / Yi[d - 1] < Yi[d] / c ? d - 1 : d] : [Tp, mr(a, u)[2]];
        }
        return r.nice = function(a, u) {
          var l = r.domain(), c = gr(l), d = a == null ? s(c, 10) : typeof a == "number" && s(c, a);
          d && (a = d[0], u = d[1]);
          function h(g) {
            return !isNaN(g) && !a.range(g, Xn(+g + 1), u).length;
          }
          return r.domain(Fi(l, u > 1 ? {
            floor: function(g) {
              for (; h(g = a.floor(g)); ) g = Xn(g - 1);
              return g;
            },
            ceil: function(g) {
              for (; h(g = a.ceil(g)); ) g = Xn(+g + 1);
              return g;
            }
          } : a));
        }, r.ticks = function(a, u) {
          var l = gr(r.domain()), c = a == null ? s(l, 10) : typeof a == "number" ? s(l, a) : !a.range && [{
            range: a
          }, u];
          return c && (a = c[0], u = c[1]), a.range(l[0], Xn(+l[1] + 1), u < 1 ? 1 : u);
        }, r.tickFormat = function() {
          return n;
        }, r.copy = function() {
          return Cs(t.copy(), e, n);
        }, cs(r, t);
      }
      function Xn(t) {
        return new Date(t);
      }
      var Yi = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], Es = [[mt.second, 1], [mt.second, 5], [mt.second, 15], [mt.second, 30], [mt.minute, 1], [mt.minute, 5], [mt.minute, 15], [mt.minute, 30], [mt.hour, 1], [mt.hour, 3], [mt.hour, 6], [mt.hour, 12], [mt.day, 1], [mt.day, 2], [mt.week, 1], [mt.month, 1], [mt.month, 3], [mt.year, 1]], Mp = Ss.multi([[".%L", function(t) {
        return t.getMilliseconds();
      }], [":%S", function(t) {
        return t.getSeconds();
      }], ["%I:%M", function(t) {
        return t.getMinutes();
      }], ["%I %p", function(t) {
        return t.getHours();
      }], ["%a %d", function(t) {
        return t.getDay() && t.getDate() != 1;
      }], ["%b %d", function(t) {
        return t.getDate() != 1;
      }], ["%B", function(t) {
        return t.getMonth();
      }], ["%Y", Er]]), Tp = {
        range: function(t, e, n) {
          return o.range(Math.ceil(t / n) * n, +e, n).map(Xn);
        },
        floor: Kt,
        ceil: Kt
      };
      Es.year = mt.year, mt.scale = function() {
        return Cs(o.scale.linear(), Es, Mp);
      };
      var Du = Es.map(function(t) {
        return [t[0].utc, t[1]];
      }), Np = Iu.multi([[".%L", function(t) {
        return t.getUTCMilliseconds();
      }], [":%S", function(t) {
        return t.getUTCSeconds();
      }], ["%I:%M", function(t) {
        return t.getUTCMinutes();
      }], ["%I %p", function(t) {
        return t.getUTCHours();
      }], ["%a %d", function(t) {
        return t.getUTCDay() && t.getUTCDate() != 1;
      }], ["%b %d", function(t) {
        return t.getUTCDate() != 1;
      }], ["%B", function(t) {
        return t.getUTCMonth();
      }], ["%Y", Er]]);
      Du.year = mt.year.utc, mt.scale.utc = function() {
        return Cs(o.scale.linear(), Du, Np);
      }, o.text = Lo(function(t) {
        return t.responseText;
      }), o.json = function(t, e) {
        return ei(t, "application/json", Ap, e);
      };
      function Ap(t) {
        return JSON.parse(t.responseText);
      }
      o.html = function(t, e) {
        return ei(t, "text/html", Pp, e);
      };
      function Pp(t) {
        var e = b.createRange();
        return e.selectNode(b.body), e.createContextualFragment(t.responseText);
      }
      o.xml = Lo(function(t) {
        return t.responseXML;
      }), i.exports ? i.exports = o : this.d3 = o;
    }).call(globalThis);
  })(Os)), Os.exports;
}
var Um = jm();
const Ie = /* @__PURE__ */ Dm(Um);
let ba = { timebuckets: [], formatNumber: (i) => i };
function Qs({ timebuckets: i = [], formatNumber: o = null } = {}) {
  ba = {
    timebuckets: i,
    formatNumber: typeof o == "function" ? o : (f) => f
  };
}
function Lc() {
  return typeof window < "u" ? window.jQuery : null;
}
const nr = {
  header(i, o) {
    const f = Lc();
    if (!f) return;
    const p = f("#grid_graph");
    p.html("");
    const b = o.range(), y = o.rangeBand(), C = Ie.select(p.get(0)).append("svg");
    C.attr("height", "15px"), C.attr("width", Math.max(p.width(), 0));
    const E = ba.timebuckets;
    let N = 0;
    for (const P in E) {
      const U = i + b[P] + y / 2;
      if (N <= U) {
        const z = C.append("text").attr(
          "class",
          E[P].history ? "svgheaderhistory" : "svgheadertext"
        ).attr("x", U).attr("y", "12").attr("data-bucket", P).text(E[P].name).on("mouseenter", function() {
          const B = parseInt(f(this).attr("data-bucket")), q = "&nbsp;" + E[B].startdate + " - " + E[B].enddate + "&nbsp;";
          nr.showTooltip(
            q.replaceAll(" 00:00:00", ""),
            Ie.event
          );
        }).on("mouseleave", function() {
          nr.hideTooltip(Ie.event);
        }).on("mousemove", function() {
          nr.moveTooltip(Ie.event);
        });
        N = U + z.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(i, o) {
    let f = Ie.select("#tooltip");
    f.empty() && (f = Ie.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), f.html("" + i).style("display", "block"), nr.moveTooltip(o);
  },
  hideTooltip(i) {
    Ie.select("#tooltip").style("display", "none");
    const o = i || Ie.event;
    if (o && typeof o.stopPropagation == "function")
      try {
        o.stopPropagation();
      } catch {
      }
  },
  moveTooltip(i) {
    const o = Lc();
    if (!o) return;
    const f = i || Ie.event || (typeof window < "u" ? window.event : null);
    if (!f) return;
    const p = f.pageX != null ? f.pageX : 0, b = f.pageY != null ? f.pageY : 0;
    let y = p + 5, C = b - 28;
    const E = o(window).width() - o("#tooltip").width() - 20, N = o(window).height() - o("#tooltip").height() - 20;
    if (y > E && (y = E, C = b + 5), C > N && (C = b - o("#tooltip").height() - 25), Ie.select("#tooltip").style("left", y + "px").style("top", C + "px"), typeof f.stopPropagation == "function")
      try {
        f.stopPropagation();
      } catch {
      }
  },
  miniAxis(i) {
    const o = this.scale().range(), f = this.scale().domain();
    i.append("path").attr("class", "domain").attr("d", "M-10 0 H0 V" + (o[0] - 2) + " H-10"), i.append("text").attr("x", -2).attr("y", 13).attr("text-anchor", "end").text(Vm(Math.round(f[1]))), i.append("text").attr("x", -2).attr("y", o[0] - 5).attr("text-anchor", "end").text(Math.round(f[0], 0));
  }
};
function Vm(i) {
  return ba.formatNumber(i);
}
function Ff(i, o) {
  return i(o);
}
function va(i, o, f = null, p = null) {
  return !i || !o ? !1 : typeof i.mount == "function" ? (i.mount(o, f, p), !0) : f && typeof i.update == "function" ? (i.update(f), !0) : !1;
}
function Of(i, o) {
  return !i || typeof i.update != "function" ? !1 : (i.update(o), !0);
}
function ya(i, o = null) {
  return !i || typeof i.destroy != "function" ? !1 : (i.destroy(o), !0);
}
function $m({
  factory: i,
  rendererOptions: o = {},
  data: f = null,
  mountArgs: p = null,
  el: b = null,
  autoResize: y = !0,
  enabled: C = !0,
  prepare: E = null,
  onMount: N = null,
  onUpdate: P = null
} = {}) {
  const U = b || jr(null), z = jr(null), B = jr(null);
  let q = null, K = null, nt = !1;
  const tt = () => qi(f), j = () => qi(p), D = () => ({ el: U.value, renderer: z.value });
  function ft(zt, Dt) {
    return console.error(zt, Dt), B.value = Dt, !1;
  }
  function J() {
    try {
      return Ff(i, {
        ...qi(o),
        d3: Ie,
        graph: nr
      });
    } catch (zt) {
      return ft("Failed to create D3 renderer", zt), null;
    }
  }
  function dt(zt) {
    if (!U.value || !z.value && (z.value = J(), !z.value))
      return !1;
    B.value = null;
    try {
      va(
        z.value,
        U.value,
        tt(),
        zt ?? j()
      );
    } catch (Dt) {
      return ft("Failed to mount D3 chart", Dt);
    }
    if (!nt && (nt = !0, typeof E == "function"))
      try {
        E(z.value, U.value);
      } catch (Dt) {
        ft("Failed to prepare D3 chart", Dt);
      }
    return typeof N == "function" && N(D()), !0;
  }
  function ht(zt) {
    if (!z.value) return !1;
    try {
      if (!Of(z.value, zt ?? tt())) return !1;
    } catch (Dt) {
      return ft("Failed to update D3 chart", Dt);
    }
    return typeof P == "function" && P(D()), !0;
  }
  function it() {
    try {
      ya(z.value, U.value);
    } catch {
    }
    z.value = null, nt = !1;
  }
  function Pt() {
    return it(), dt();
  }
  function Vt() {
    !y || typeof ResizeObserver > "u" || !U.value || (q = new ResizeObserver(() => {
      clearTimeout(K), K = setTimeout(() => ht(), 150);
    }), q.observe(U.value));
  }
  return ao(async () => {
    await na(), C && dt(), Vt();
  }), xn(
    () => qi(f),
    (zt) => {
      z.value && ht(zt);
    }
  ), ra(() => {
    clearTimeout(K), q && (q.disconnect(), q = null), it();
  }), { el: U, renderer: z, error: B, mount: dt, update: ht, remount: Pt };
}
let Dr = null, Zs = !1;
function _a() {
  if (Zs) return null;
  if (Dr !== null) return Dr;
  if (typeof document > "u") return null;
  const i = document.getElementById("frepple-report-bootstrap");
  if (!i)
    return null;
  try {
    const o = i.textContent || i.innerText || "";
    return o ? (Dr = JSON.parse(o), Dr) : null;
  } catch {
    return null;
  }
}
function Bm() {
  if (Zs || typeof document > "u") return;
  const i = document.getElementById("frepple-report-bootstrap");
  if (i)
    try {
      i.remove();
    } catch {
    }
  Zs = !0, Dr = null;
}
function Ym(i, o) {
  const f = ze(null), p = ze(!1), b = ze(null), y = ze(null);
  let C = 0;
  function E(P) {
    return P || "";
  }
  async function N() {
    const P = o.value, U = E(P), z = ++C;
    if (!P || P === "/") {
      y.value = P || "/";
      return;
    }
    p.value = !0, b.value = null, y.value = null, f.value = null;
    const B = _a();
    if (B && B.meta) {
      f.value = B.meta;
      try {
        i.setReportMeta(U, B.meta);
      } catch {
      }
      p.value = !1;
      return;
    }
    try {
      const K = i.getReportMeta ? i.getReportMeta(U) : (i.reportMeta || {})[U];
      if (K) {
        f.value = K, p.value = !1;
        return;
      }
    } catch {
    }
    const q = P.includes("?") ? "&" : "?";
    try {
      const K = await Fn(P + q + "format=meta", {}, i);
      if (z !== C) return;
      if (typeof K == "string") {
        y.value = P;
        return;
      }
      f.value = K;
      try {
        i.setReportMeta(U, K);
      } catch {
      }
    } catch (K) {
      if (z !== C) return;
      K && K.status === 404 ? y.value = P : b.value = K;
    } finally {
      z === C && (p.value = !1);
    }
  }
  return xn(o, N, { immediate: !0 }), { meta: f, loading: p, error: b, htmlFallback: y, reload: N };
}
async function Gm(i, o) {
  if (!o) return {};
  if (i && i.preferences && i.preferences[o])
    return i.preferences[o];
  try {
    const f = _a();
    if (f && f.preferences && typeof f.preferences == "object")
      return f.preferences;
  } catch {
  }
  return {};
}
function Rf(i) {
  const o = Vp(), f = wr(), p = It(() => o.fullPath), {
    meta: b,
    loading: y,
    error: C,
    htmlFallback: E,
    reload: N
  } = Ym(f, p), P = jr(null), U = ze(!1);
  async function z() {
    const j = o.meta.reportKey;
    if (!j) {
      P.value = null;
      return;
    }
    const D = _a();
    if (D && Object.prototype.hasOwnProperty.call(D, "preferences")) {
      P.value = D.preferences || {}, D.preferences_version && f && (typeof f.setPreferenceVersion == "function" ? f.setPreferenceVersion(
        j,
        D.preferences_version
      ) : f.preferenceVersions = {
        ...f.preferenceVersions || {},
        [j]: D.preferences_version
      }), U.value = !1;
      try {
        Bm();
      } catch {
      }
      return;
    }
    U.value = !0;
    try {
      P.value = await Gm(f, j);
    } finally {
      U.value = !1;
    }
  }
  xn(p, z, { immediate: !0 });
  const B = It(() => o.path), q = It(() => o.fullPath.slice(o.path.length)), K = It(() => {
    const j = b.value;
    if (!j || U.value) return null;
    const D = P.value || {};
    return { ...j, preferences: D, favorites: D.favorites || {} };
  }), nt = It(
    () => !!E.value || !!K.value && !i.includes(K.value.report_type)
  ), tt = It(() => {
    if (go.value, !b.value) return null;
    const { mainTitle: j } = ma(
      b.value.title,
      b.value.post_title
    );
    return j || null;
  });
  return xn(
    [tt, () => o.fullPath],
    ([j]) => {
      j && (f.pushCrumb(j, o.fullPath), zm(j, f));
    },
    { immediate: !0 }
  ), {
    meta: K,
    loading: y,
    error: C,
    isNotFound: nt,
    reload: N,
    origin: B,
    search: q,
    route: o,
    title: tt
  };
}
function qm(i) {
  if (typeof i != "string") return null;
  const o = i.trim();
  return !o || !o.includes(".") ? null : o;
}
function w3(i = null) {
  const o = i || wr(), f = It(
    () => {
      var N;
      return Array.isArray((N = o.user) == null ? void 0 : N.permissions) ? o.user.permissions : [];
    }
  ), p = It(() => {
    var N;
    return !!((N = o.user) != null && N.is_superuser);
  }), b = It(() => new Set(f.value));
  function y(N) {
    if (p.value) return !0;
    const P = qm(N);
    return P ? b.value.has(P) : !1;
  }
  function C(N) {
    return p.value ? !0 : Array.isArray(N) ? N.some((P) => y(P)) : y(N);
  }
  function E(N) {
    return p.value ? !0 : Array.isArray(N) ? N.every((P) => y(P)) : y(N);
  }
  return { hasPerm: y, hasAnyPerm: C, hasAllPerms: E, isSuperuser: p, permissions: f };
}
const Wm = Symbol("frepple.pivotRenderer"), Hm = Symbol("frepple.formatterCreator"), Xm = Symbol("frepple.treeCreator");
function S3(i) {
  return Vr(i, null) ?? null;
}
function x3(i, o) {
  if (typeof i == "function" && o === void 0)
    return i;
  if (typeof o != "function") {
    const p = typeof i == "string" ? i : "", b = () => p;
    return b.staticPart = p, b;
  }
  const f = (p, b) => o(p, b);
  return f.staticPart = typeof i == "string" ? i : "", f;
}
function C3(i) {
  try {
    const o = i && i.meta;
    if (o && typeof o.title == "function") return o.title;
    const f = i && i.matched;
    if (Array.isArray(f))
      for (let p = f.length - 1; p >= 0; p--) {
        const b = f[p] && f[p].meta;
        if (b && typeof b.title == "function") return b.title;
      }
  } catch {
  }
  return null;
}
function E3(i, o = "") {
  const f = o || "";
  return i ? f + (i.startsWith("/") ? i : "/" + i) || "/" : f || "/";
}
function If(i) {
  return typeof i == "string" ? i.replace(/\/+$/, "") : Array.isArray(i) ? i.map(If) : i;
}
function Km(i) {
  const o = {};
  for (const f of Object.keys(i || {}))
    o[f] = If(i[f]);
  return o;
}
function k3(i, o, f) {
  let p = null;
  try {
    if (p = i && i.meta ? i.meta.title : null, typeof p != "function") {
      const E = i && i.matched;
      if (Array.isArray(E))
        for (let N = E.length - 1; N >= 0; N--) {
          const P = E[N] && E[N].meta;
          if (P && typeof P.title == "function") {
            p = P.title;
            break;
          }
        }
    }
  } catch {
    p = null;
  }
  if (typeof p == "string" && p) return p;
  if (typeof p != "function") return null;
  let b = "";
  try {
    typeof p.staticPart == "string" && p.staticPart ? b = p.staticPart : i && i.meta && typeof i.meta.staticTitle == "string" && i.meta.staticTitle ? b = i.meta.staticTitle : typeof o == "string" && (b = o);
  } catch {
    b = typeof o == "string" ? o : "";
  }
  let y = {}, C = {};
  try {
    i && i.params && typeof i.params == "object" && (y = Km(i.params)), i && i.query && typeof i.query == "object" && (C = i.query);
  } catch {
  }
  try {
    const E = p(b, { params: y, query: C, route: i, store: f || null });
    if (typeof E == "string" && E.trim()) return E;
  } catch {
  }
  return b || (typeof o == "string" && o ? o : null);
}
function M3(i) {
  if (i)
    try {
      if (typeof i.matches == "function" && i.matches("#graph,[data-d3-single]"))
        return i;
      if (typeof i.querySelector == "function") {
        const o = i.querySelector("#graph,[data-d3-single]");
        if (o) return o;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function wa() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function T3(i, o, f) {
  const p = wa();
  let b = 0, y = 0;
  if (i && (b = i.clientWidth || 0, y = i.clientHeight || 0), (!b || !y) && p)
    try {
      !b && o && (b = p(o).width() || 0), !y && f && (y = p(f).height() || 0);
    } catch {
    }
  return { width: b, height: y };
}
function N3(i, o) {
  if (i && typeof i.querySelector == "function") {
    const p = i.querySelector(o);
    if (p && p.clientWidth) return p.clientWidth;
    if (i.clientWidth) return i.clientWidth;
  }
  const f = wa();
  if (f)
    try {
      const p = f(o).width();
      if (p) return p;
    } catch {
    }
  return 0;
}
function A3({ hostEl: i, singleEl: o, single: f }) {
  if (f) return o ? [o] : [];
  const p = wa(), b = i || (typeof document < "u" ? document : null);
  if (p && b)
    try {
      if (b === document) return p("#grid").find(".graph").toArray();
      const y = p(b).find(".graph").toArray();
      if (y.length) return y;
    } catch {
    }
  return b && typeof b.querySelectorAll == "function" ? Array.from(b.querySelectorAll(".graph")) : [];
}
function P3(i) {
  const o = i || (typeof document < "u" ? document : null);
  if (!(!o || typeof o.querySelectorAll != "function"))
    try {
      o.querySelectorAll("svg").forEach((f) => f.remove());
    } catch {
    }
}
function Qm(i) {
  return i.filter(
    (o) => o.name !== "rn" && o.name !== "cb" && o.name !== "graph" && o.name !== "columns" && !o.alwayshidden && !o.hidden
  ).map((o) => o.name);
}
function Zm(i, o, f) {
  if (!i || !o || !o.length || !f) return !1;
  const p = Array.isArray(f.rows) ? f.rows : null;
  if (!p || !p.length) return !1;
  let b;
  try {
    b = o.jqGrid("getGridParam");
  } catch {
    return !1;
  }
  const y = b && b.colModel || [];
  if (!y.length) return !1;
  const C = new Set(y.map((K) => K.name)), E = p.filter(
    (K) => Array.isArray(K) && typeof K[0] == "string" && C.has(K[0])
  );
  if (!E.length) return !1;
  const N = y.some((K) => K.name === "graph"), P = y.some((K) => K.name === "columns"), U = Qm(y), z = E.filter((K) => !K[1]).map((K) => K[0]).filter((K) => U.includes(K));
  let B = !1;
  try {
    N || o.jqGrid("destroyFrozenColumns");
  } catch {
  }
  for (const [K, nt, tt] of E) {
    const j = y.find((D) => D.name === K);
    if (j)
      try {
        nt ? j.hidden || (o.jqGrid("hideCol", K), B = !0) : j.hidden && (o.jqGrid("showCol", K), B = !0), typeof tt == "number" && tt > 0 && j.width !== tt && (o.jqGrid("setColWidth", K, tt), B = !0);
      } catch {
      }
  }
  if (z.length > 0 && (z.length !== U.length || z.some((K, nt) => K !== U[nt]))) {
    const K = [...z];
    if (P)
      for (const nt of y)
        !("counter" in nt) && !K.includes(nt.name) && K.push(nt.name);
    for (const nt of y)
      !K.includes(nt.name) && nt.name !== "cb" && K.push(nt.name);
    try {
      o.jqGrid("remapColumnsByName", K, !0, !1), B = !0;
    } catch {
    }
  }
  if (!N)
    try {
      o.jqGrid("setFrozenColumns");
    } catch {
    }
  return B;
}
function Jm(i, o, f, p) {
  try {
    const b = o.jqGrid("getGridParam");
    if (!b || !b.colModel) return;
    for (const C of b.colModel) {
      const E = i("#" + b.id + "_" + C.name);
      E.find("span.s-ico").css("display", "none"), E.find("span.ui-grid-ico-sort").addClass("disabled"), E.find("span.ui-jqgrid-sort-order").html("&nbsp;"), C.lso = "";
    }
    String(f || "").split(",").map((C) => C.trim()).filter(Boolean).forEach((C, E) => {
      var U;
      const N = i("#" + b.id + "_" + C);
      if (N.find("span.s-ico").css("display", ""), ((U = String(p || "asc").split(",")[E]) == null ? void 0 : U.trim().toLowerCase()) === "desc") {
        N.find("span.ui-icon-desc").removeClass("disabled");
        const z = b.iColByName && b.iColByName[C];
        z !== void 0 && b.colModel[z] && (b.colModel[z].lso = "desc-asc");
      } else {
        N.find("span.ui-icon-asc").removeClass("disabled");
        const z = b.iColByName && b.iColByName[C];
        z !== void 0 && b.colModel[z] && (b.colModel[z].lso = "asc-desc");
      }
      N.find("span.ui-jqgrid-sort-order").html(E + 1);
    });
  } catch {
  }
}
function Js(i, o, f, p) {
  var y;
  const b = { changed: !1, reload: !1 };
  if (!i || !o || !o.length || !f || !p) return b;
  if ((Object.prototype.hasOwnProperty.call(p, "rows") || Object.prototype.hasOwnProperty.call(p, "frozen")) && Zm(i, o, f) && (b.changed = !0), Object.prototype.hasOwnProperty.call(p, "filter"))
    try {
      const C = f.filter;
      if (C && C !== "") {
        const E = typeof C == "string" ? C : JSON.stringify(C);
        o.setGridParam({ postData: { filters: E }, search: !0 }), typeof ((y = window.grid) == null ? void 0 : y.getFilterGroup) == "function" && window.grid.getFilterGroup(
          o,
          typeof C == "string" ? JSON.parse(C) : C,
          !0,
          i("#curfilter")
        );
      } else
        o.setGridParam({ postData: { filters: "" }, search: !0 }), i("#curfilter").html("");
      b.changed = !0, b.reload = !0;
    } catch {
    }
  if (Object.prototype.hasOwnProperty.call(p, "sidx") || Object.prototype.hasOwnProperty.call(p, "sord"))
    try {
      const C = f.sidx || "", E = f.sord || "asc";
      o.setGridParam({ sortname: C, sortorder: E }), Jm(i, o, C, E), b.changed = !0, b.reload = !0;
    } catch {
    }
  if (Object.prototype.hasOwnProperty.call(p, "page"))
    try {
      const C = parseInt(f.page, 10);
      C > 0 && o.setGridParam({ page: C }), b.changed = !0, b.reload = !0;
    } catch {
    }
  return b;
}
function L3(i, o, f = {}, p = 8e3) {
  return new Promise((b, y) => {
    const C = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let E = null;
    function N(P) {
      const U = P && P.detail ? P.detail : {};
      U.requestId === C && (E && clearTimeout(E), document.removeEventListener(o, N), U.ok ? b(U) : y(new Error(U.error || `widget ${i} failed`)));
    }
    document.addEventListener(o, N), E = setTimeout(() => {
      document.removeEventListener(o, N), y(new Error(`widget ${i} timed out`));
    }, p), document.dispatchEvent(
      new CustomEvent(i, { detail: { ...f, requestId: C } })
    );
  });
}
const tb = { class: "row mt-3" }, eb = { class: "col" }, nb = { style: { position: "relative" } }, rb = { class: "col-auto d-flex ms-auto" }, ib = { key: 0 }, ob = ["data-pk", "data-model"], sb = { key: 1 }, ab = ["href"], lb = {
  key: 0,
  class: "row"
}, ub = {
  id: "tabs",
  class: "col-auto form-inline ms-auto mb-1"
}, cb = { class: "nav nav-tabs" }, fb = ["href", "target", "onClick"], zf = {
  __name: "DetailHeader",
  props: {
    meta: { type: Object, required: !0 },
    // Frontend-owned overrides (static per-view content lives in the view,
    // not in backend meta). Null falls back to the meta value so unmigrated
    // reports keep working during the migration.
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(i) {
    const o = i, f = Ic(), p = wr(), b = It(() => {
      const nt = o.title != null ? kt(o.title) : o.meta ? o.meta.title ?? "" : "", tt = o.postTitle != null ? kt(o.postTitle) : o.meta ? o.meta.post_title ?? "" : "";
      return ma(nt, tt).headingTitle;
    }), y = It(() => o.helpUrl ?? o.meta.help_url), C = It(() => o.meta.tabs || []), E = It(
      () => Array.isArray(o.meta.args) && o.meta.args.length > 0
    ), N = It(
      () => o.meta.model ? `${o.meta.model.app_label}.${o.meta.model.model_name}` : ""
    ), P = It(() => o.meta.object_id || ""), U = It(
      () => E.value && !!P.value && !!N.value
    ), z = It(() => o.meta.following === !0);
    function B(nt) {
      return !!nt;
    }
    function q(nt) {
      if (!nt) return null;
      try {
        let tt = nt;
        const j = tt.indexOf("?"), D = j >= 0 ? tt.slice(j) : "";
        tt = j >= 0 ? tt.slice(0, j) : tt;
        const ft = p.prefix || "";
        if (ft && !(tt === ft || tt.startsWith(ft + "/")))
          return null;
        tt.startsWith("/") || (tt = "/" + tt);
        const J = f.resolve(tt);
        return !J || !J.matched || !J.matched.length || J.name === "not-found" ? null : tt + D;
      } catch {
        return null;
      }
    }
    function K(nt, tt) {
      if (!B(tt)) return;
      const j = q(tt.url);
      j && (nt.preventDefault(), f.push(j));
    }
    return (nt, tt) => {
      const j = lo("tooltip");
      return yt(), St(Ze, null, [
        bt("div", tb, [
          bt("div", eb, [
            bt("h1", nb, [
              tn(Te(b.value), 1),
              bt("small", null, [
                be(nt.$slots, "filter"),
                tt[0] || (tt[0] = tn("   ", -1)),
                tt[1] || (tt[1] = bt("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          bt("div", rb, [
            U.value ? (yt(), St("h1", ib, [
              Wt((yt(), St("button", {
                class: "btn btn-sm btn-primary text-capitalize",
                "data-pk": P.value,
                "data-model": N.value,
                onclick: "window.follow && window.follow.get(event, this)",
                "data-bs-placement": "left"
              }, [
                tn(Te(z.value ? ot(Rt)(ot(kt)("Following")) : ot(Rt)(ot(kt)("Follow"))), 1)
              ], 8, ob)), [
                [
                  j,
                  ot(Rt)(
                    ot(kt)("Get a notification in your inbox when there is activity")
                  )
                ]
              ])
            ])) : oe("", !0),
            y.value ? (yt(), St("h1", sb, [
              Wt((yt(), St("a", {
                class: "ms-1",
                href: "/static/doc/" + y.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...tt[2] || (tt[2] = [
                bt("span", { class: "fa fa-question" }, null, -1)
              ])], 8, ab)), [
                [j, ot(Rt)(ot(kt)("help"))]
              ])
            ])) : oe("", !0)
          ])
        ]),
        C.value.length ? (yt(), St("div", lb, [
          bt("div", ub, [
            bt("ul", cb, [
              (yt(!0), St(Ze, null, Oc(C.value, (D) => (yt(), St("li", {
                key: D.name,
                class: "nav-item"
              }, [
                bt("a", {
                  class: Rs(["nav-link text-reset", { active: D.active }]),
                  href: D.url,
                  target: B(D) ? void 0 : "_self",
                  onClick: (ft) => K(ft, D)
                }, Te(ot(Rt)(D.label)), 11, fb)
              ]))), 128))
            ])
          ])
        ])) : oe("", !0)
      ], 64);
    };
  }
}, db = {
  key: 0,
  id: "filterform"
}, hb = { class: "input-group d-inline-flex w-auto" }, pb = ["placeholder"], gb = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, mb = ["innerHTML"], bb = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, vb = { class: "row" }, yb = {
  id: "save_undo",
  class: "col-auto"
}, _b = { class: "d-inline-block me-1" }, wb = ["innerHTML"], Sb = { class: "d-inline-block me-1" }, xb = ["innerHTML"], Cb = ["value"], Eb = ["name"], kb = { class: "dropdown d-inline" }, Mb = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, Tb = {
  class: "dropdown-menu",
  id: "actionsul"
}, Nb = ["name", "onClick"], Ab = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, Pb = { class: "d-inline-block" }, Lb = { class: "d-inline-block" }, Fb = { class: "d-inline-block" }, Ob = {
  class: "row",
  id: "main-row",
  style: { "text-align": "center" }
}, Rb = {
  id: "content-main",
  class: "col",
  style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
}, Ib = {
  key: 0,
  id: "grid_empty_message",
  style: { "text-align": "center", "margin-top": "5em" }
}, zb = ["innerHTML"], Db = { style: { "text-align": "center" } }, jb = {
  __name: "FreppleGrid",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    // Optional callback invoked after a successful grid save (frepple.js
    // upload.save accepts an ok_callback).
    saveCallback: { type: Function, default: null },
    // Frontend-owned header overrides (static per-view content). Null falls
    // back to the backend meta values.
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  emits: ["row-selected", "grid-ready", "grid-data"],
  setup(i, { emit: o }) {
    const f = i, p = o, b = wr(), y = Vr(Xm, null), C = Vr(Hm, null), E = ze(null), N = It(() => f.meta.report || {}), P = It(() => f.meta.preferences || {}), U = It(() => N.value.variableheight !== !1), z = It(
      () => !!N.value.height && (!U.value || !P.value.details || P.value.details === "bottom")
    ), B = It(() => f.meta.permissions || {}), q = It(() => f.meta.actions || []), K = It(() => {
      const ut = b.preferences && b.preferences[f.meta.reportkey] && b.preferences[f.meta.reportkey].favorites || f.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(ut).sort().map(
        (Tt) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${Tt}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${Rt(kt("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let nt = null, tt = null;
    const j = ze(!1);
    let D = 0, ft = 0, J = null;
    const dt = ze(null), ht = ze(!1), it = It(
      () => !!(dt.value && dt.value.zoom)
    );
    function Pt() {
      const ut = f.search && f.search.length > 0;
      return f.origin + (ut ? f.search + "&format=json" : "?format=json");
    }
    function Vt() {
      const ut = f.meta.colmodel || "";
      return ut.trim() ? new Function("return [" + ut + "];")() : [];
    }
    function zt() {
      var ut;
      window.reportkey = f.meta.reportkey, Qs({
        timebuckets: f.meta.timebuckets || [],
        formatNumber: (ut = window.grid) == null ? void 0 : ut.formatNumber
      }), oa(f.meta), window.initialfilter = f.meta.filters || void 0, window.default_sort = f.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const at of q.value)
        try {
          window.actions[at.name] = new Function(at.function);
        } catch (Tt) {
          console.error("Invalid action function for", at.name, Tt);
        }
      if (f.meta.report_startdate && f.meta.report_enddate) {
        const at = (Tt) => new Date(String(Tt).replace(" ", "T"));
        window.horizonstart = at(f.meta.report_startdate), window.horizonend = at(f.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (N.value.isTreeView && typeof y == "function" && (dt.value = y({
        prefix: b.prefix,
        d3: Ie,
        graph: nr
      }), dt.value && dt.value.globals && Object.assign(window, dt.value.globals)), typeof C == "function") {
        const at = C({
          prefix: b.prefix
        });
        at && at.globals && Object.assign(window, at.globals);
      }
    }
    function Dt() {
      const ut = window.jQuery, at = N.value.editable && B.value.haschangeperm, Tt = N.value.editable && N.value.multiselect && !f.meta.is_popup && B.value.hasaddperm, Ft = {
        url: Pt(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(A) {
          try {
            A && b.menuVersion != null && A.setRequestHeader("X-Menu-Version", String(b.menuVersion));
            const Y = b.getPreferenceVersion && b.getPreferenceVersion(f.meta.reportkey);
            A && Y && A.setRequestHeader("X-Preferences-Version", String(Y));
          } catch {
          }
        },
        colModel: Vt(),
        rowNum: f.meta.pagesize,
        rowList: [
          `${f.meta.pagesize}:${f.meta.pagesize}`,
          `${5 * f.meta.pagesize}:${5 * f.meta.pagesize}`,
          `${10 * f.meta.pagesize}:${10 * f.meta.pagesize}`,
          `9999999:${kt("All")}`
        ],
        autoencode: !0,
        pager: N.value.isTreeView ? null : "#gridpager",
        iconSet: "fontAwesome",
        guiStyle: "bootstrap5Primary",
        viewrecords: !0,
        pagingDuringEditing: "cancel",
        sortingDuringEditing: "cancel",
        reloadingDuringEditing: "cancel",
        multiSort: !0,
        headertitles: !0,
        maxSortColumns: 3,
        viewSort: !0,
        sortorder: f.meta.sord,
        sortname: f.meta.sidx,
        page: f.meta.page,
        hidegrid: !1,
        resizeStop: () => {
          N.value.isTreeView && window.gantt && window.gantt.redraw && window.gantt.redraw(), window.grid.saveColumnConfiguration();
        },
        scrollRows: !0,
        onSortCol: () => window.grid.saveColumnConfiguration(),
        onPaging: (A) => window.grid.saveColumnConfiguration(A),
        onRemapColumns: () => window.grid.saveColumnConfiguration(),
        sortable: !0,
        autowidth: !0,
        shrinkToFit: !1,
        search: !0,
        searching: {
          multipleSearch: !0,
          multipleGroup: !0,
          closeOnEscape: !0,
          searchOnEnter: !0,
          searchOperators: !0,
          zIndex: 5e3,
          width: 700
        },
        gridComplete: function() {
          if (window.gridTooltipList && window.gridTooltipList.length)
            for (const Y of window.gridTooltipList)
              Y && typeof Y.dispose == "function" && Y.dispose();
          window.gridTooltipList = [];
          for (const Y of document.querySelectorAll("#grid td"))
            !Y.hasAttribute("data-bs-toggle") && Y.scrollWidth > Y.clientWidth && (Y.setAttribute("data-bs-toggle", "tooltip"), Y.setAttribute("data-bs-title", Y.textContent), Y.setAttribute("data-bs-placement", "left"));
          const A = document.querySelectorAll(
            '#grid [data-bs-toggle="tooltip"]'
          );
          window.gridTooltipList = [...A].map(
            (Y) => new window.bootstrap.Tooltip(Y, {
              container: "body",
              trigger: "hover",
              delay: Y.hasAttribute("data-bs-delay") ? JSON.parse(Y.getAttribute("data-bs-delay")) : {
                show: 500,
                hide: 1e3
              }
            })
          );
        },
        loadError: function(A) {
          if (A.status === 401) {
            window.location.reload();
            return;
          }
          A.status === 200 ? (ut("#curerror").html(kt("Warning: no data found")), ut("#grid").clearGridData()) : ut("#curerror").html(
            kt("Error") + ":&nbsp;" + A.status + "&nbsp;" + A.statusText
          );
        },
        loadComplete: function(A) {
          try {
            A && A.meta && b.setReportMeta(f.origin + f.search, A.meta);
          } catch {
          }
          let Y = null, vt = null;
          try {
            A && (A.preferences || A.preferences_version) && (vt = zs(
              b,
              f.meta.reportkey,
              A.preferences,
              A.preferences_version
            ), A.preferences && typeof A.preferences == "object" && (Y = A.preferences));
          } catch {
          }
          if (Y)
            try {
              const Ot = b.preferences && b.preferences[f.meta.reportkey] || vt || {}, Zt = Js(
                window.jQuery,
                window.jQuery("#grid"),
                Ot,
                Y
              );
              if (Object.prototype.hasOwnProperty.call(Y, "height")) {
                const ce = window.jQuery, ee = Ot, H = N.value.variableheight !== !1, st = N.value.height && (!H || !ee.details || ee.details === "bottom") ? ee.height ? Math.max(150, ee.height) : N.value.height : Math.max(
                  150,
                  ce(window).height() - ce("#grid").offset().top - (N.value.heightmargin || 85)
                );
                st && ce("#grid").jqGrid("setGridHeight", st);
              }
              Zt.reload && setTimeout(() => {
                try {
                  window.jQuery("#grid").trigger("reloadGrid");
                } catch {
                }
              }, 0);
            } catch {
            }
          try {
            b.syncMenu && b.syncMenu(A);
          } catch {
          }
          ht.value = A.records === 0 && ut(this).getGridParam("postData").filters === void 0;
          try {
            const Ot = document.getElementById("grid_empty_message");
            Ot && Ot.parentElement !== ut(this).parent()[0] && ut(this).parent().append(Ot);
          } catch {
          }
          ut("#curerror").html(""), dt.value && Of(dt.value, A), window.upload.restoreSelection(), p("grid-data", A || null);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (A) => {
              const Y = A.item[A.cmName];
              return Y == null || Y === "";
            }
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (A) => {
              const Y = A.item[A.cmName];
              return Y == null || Y === "";
            }
          },
          isnull: {
            operand: "is null",
            text: "is null",
            filter: (A) => {
              const Y = A.item[A.cmName];
              return Y == null || Y === "";
            }
          }
        },
        height: N.value.height && (!U.value || !P.value.details || P.value.details === "bottom") ? P.value.height ? Math.max(150, P.value.height) : N.value.height : Math.max(
          150,
          ut(window).height() - ut("#grid").offset().top - (N.value.heightmargin || 85)
        )
      };
      f.meta.is_popup ? Ft.onSelectRow = window.grid.setSelectedRow : at ? (Ft.cellEdit = !0, Ft.cellsubmit = "clientArray", Ft.editurl = f.origin, Ft.afterEditCell = window.grid.afterEditCell, Ft.beforeSaveCell = window.upload.select) : (Ft.onSelectRow = null, Ft.singleSelectClickMode = "toggle", Ft.multiselect = !1), Tt && (Ft.multiselect = !0, Ft.multiboxonly = !1, Ft.noCellSelection = !0, Ft.onSelectRow = function() {
        const A = ut(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(A.length), p("row-selected", A);
      }, Ft.onSelectAll = function(A, Y) {
        p("row-selected", Y ? A || [] : []);
      }, Ft.formatCell = function(A, Y, vt, Ot, Zt) {
        return window.editrow = Ot, window.editcol = Zt, vt;
      }, Ft.beforeSelectRow = Bt), f.meta.filters && (Ft.postData = { filters: JSON.stringify(f.meta.filters) }), N.value.isTreeView && Object.assign(Ft, {
        pager: null,
        treeGrid: !0,
        treeGridModel: "adjacency",
        ExpandColumn: "depth",
        treeIcons: {
          plus: "fa-caret-right",
          minus: "fa-caret-down",
          leaf: "fa-genderless"
        },
        tree_root_level: 0,
        treeReader: {
          level_field: "depth",
          parent_id_field: "parent",
          leaf_field: "leaf",
          expanded_field: "expanded"
        },
        ExpandColClick: !0,
        shrinkToFit: !0
      }), ut("#grid").jqGrid(Ft), N.value.frozenColumns > 0 && ut("#grid").jqGrid("setFrozenColumns"), N.value.multiselect && !f.meta.is_popup && ut("#cb_grid.cbox").click(window.grid.markAllRows), at && ut("th").bindFirst("click", window.upload.validateSort);
      const L = ut("#curfilter");
      window.grid.getFilterGroup(ut("#grid"), window.initialfilter, !0, L);
    }
    function Bt(ut, at) {
      const Tt = window.jQuery(this), Ft = this.rows, L = Tt.jqGrid("getGridParam", "selrow");
      if (!at.shiftKey && !at.ctrlKey && !at.target.matches('[type="checkbox"]') && Tt.jqGrid("resetSelection"), !at.shiftKey || !L) return !0;
      const A = Ft.namedItem(L), Y = Ft.namedItem(ut), vt = Tt.jqGrid("getGridParam", "selarrrow"), Ot = A.rowIndex, Zt = Y.rowIndex;
      for (let ce = Math.min(Ot, Zt); ce <= Math.max(Ot, Zt); ce++)
        ce !== Y.rowIndex ? window.jQuery.inArray(Ft[ce].id, vt) < 0 && Tt.jqGrid("setSelection", Ft[ce].id, !1) : window.jQuery.inArray(Ft[ce].id, vt) >= 0 && Tt.jqGrid("setSelection", Ft[ce].id, !1);
      return !0;
    }
    function ge() {
      window.upload.save(f.saveCallback || void 0);
    }
    function Ne() {
      window.upload.undo();
    }
    function xe(ut) {
      window.jQuery("#actions").val(ut), window.jQuery("#actions1 span").text(ut), window.grid.runAction(ut);
    }
    function Kt() {
      window.grid.showCopy();
    }
    function wt() {
      window.grid.showUpdate(f.origin);
    }
    function xt() {
      window.grid.showDelete(f.origin);
    }
    function Ut() {
      b.showTimeBuckets();
    }
    function Et() {
      window.grid.showExport(!0, f.meta.scenario_permissions);
    }
    function pt() {
      window.grid.showCustomize(!1);
    }
    function jt() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(0.5);
    }
    function ne() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function ve() {
      window.import_show("", void 0, !0);
    }
    function Fe() {
      window.grid.resetFilter();
    }
    function zn() {
      window.grid.showFilter();
    }
    function fn(ut) {
      window.grid.showFieldList(ut.target);
    }
    function Ce(ut) {
      window.grid.keyDownSearch(ut);
    }
    function dn() {
      const ut = f.meta.model;
      ut && (window.location.href = `${b.prefix}/data/${ut.app_label}/${ut.model_name}/add/`);
    }
    function en() {
      const ut = window.jQuery, at = document.getElementById("content-main");
      at && (nt = new ResizeObserver(() => {
        ut("#grid").setGridWidth(ut("#content-main").width());
      }), nt.observe(at), tt = () => {
        let Tt = ut(window).height() - ut("#grid").offset().top - 63;
        Tt < 150 && (Tt = 150), ut("#grid").setGridWidth(ut("#content-main").width()), N.value.height || ut("#grid").setGridHeight(Tt);
      }, ut(window).bind("resize", tt));
    }
    function nn(ut) {
      if (z.value) {
        j.value = !0, D = ut.clientY, J = document.getElementById("content-main"), ft = J ? J.getBoundingClientRect().height : 0;
        try {
          ut.target.setPointerCapture(ut.pointerId);
        } catch {
        }
      }
    }
    function Lt(ut) {
      var Ft;
      if (!j.value || !J) return;
      const at = Math.max(
        150,
        ft + (ut.clientY - D)
      );
      J.style.height = at + "px";
      const Tt = (Ft = window.jQuery) == null ? void 0 : Ft.call(window, "#grid");
      Tt && typeof Tt.setGridHeight == "function" && Tt.setGridHeight(at - 52);
    }
    function Be() {
      var ut, at;
      if (j.value) {
        j.value = !1, J = null;
        try {
          (at = (ut = window.grid) == null ? void 0 : ut.saveColumnConfiguration) == null || at.call(ut);
        } catch {
        }
      }
    }
    function rn() {
      if (!B.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable())
        return;
      const ut = window.jQuery;
      ut("#content-main").on("dragover", function(at) {
        if (at.originalEvent.dataTransfer.types)
          for (const Tt of at.originalEvent.dataTransfer.types)
            Tt === "Files" && (ut("#content-main").addClass("dropfile"), at.stopPropagation(), at.preventDefault());
      }).on("dragleave", function(at) {
        ut("#content-main").removeClass("dropfile"), at.stopPropagation(), at.preventDefault();
      }).on("drop", function(at) {
        at.originalEvent.dataTransfer.files.length > 0 && (window.import_show(
          "",
          void 0,
          !0,
          void 0,
          at.originalEvent.dataTransfer.files
        ), at.preventDefault());
      });
    }
    return ao(async () => {
      if (await na(), zt(), Dt(), dt.value && dt.value.init && dt.value.init(), dt.value && E.value)
        try {
          va(dt.value, E.value);
        } catch {
        }
      en(), rn(), window.addEventListener("pointermove", Lt), window.addEventListener("pointerup", Be), p("grid-ready");
    }), ra(() => {
      const ut = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const at of window.gridTooltipList)
          at && typeof at.dispose == "function" && at.dispose();
        window.gridTooltipList = [];
      }
      try {
        ya(dt.value, E.value);
      } catch {
      }
      dt.value = null, nt && (nt.disconnect(), nt = null), window.removeEventListener("pointermove", Lt), window.removeEventListener("pointerup", Be), tt && (ut(window).unbind("resize", tt), tt = null);
      try {
        const at = document.getElementById("grid_empty_message"), Tt = document.getElementById("content-main");
        at && Tt && at.parentElement !== Tt && Tt.appendChild(at), ut("#grid").data("jqGrid") && ut("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (ut, at) => {
      const Tt = lo("tooltip");
      return yt(), St("div", {
        ref_key: "rootEl",
        ref: E
      }, [
        ea(zf, {
          meta: i.meta,
          title: i.title,
          "post-title": i.postTitle,
          "help-url": i.helpUrl
        }, {
          filter: yn(() => [
            at[3] || (at[3] = tn(" ", -1)),
            N.value.filterable ? (yt(), St("span", db, [
              at[1] || (at[1] = bt("span", { id: "curfilter" }, null, -1)),
              at[2] || (at[2] = tn("   ", -1)),
              bt("div", hb, [
                bt("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: ot(kt)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: fn,
                  onKeydown: Ce
                }, null, 40, pb),
                Wt((yt(), St("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: zn
                }, [...at[0] || (at[0] = [
                  bt("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [Tt, ot(kt)("Filter editor")]
                ]),
                Wt((yt(), St("span", gb, [
                  bt("span", { innerHTML: K.value }, null, 8, mb)
                ])), [
                  [
                    Tt,
                    ot(Rt)(ot(kt)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              Wt((yt(), St("div", bb, [
                bt("div", { class: "ms-1" }, [
                  bt("i", {
                    id: "resetfilter",
                    onClick: Fe,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [Tt, ot(Rt)(ot(kt)("clear filters"))]
              ])
            ])) : oe("", !0)
          ]),
          _: 1
        }, 8, ["meta", "title", "post-title", "help-url"]),
        be(ut.$slots, "before-table"),
        bt("div", vb, [
          bt("div", yb, [
            be(ut.$slots, "save_undo_buttons", {}, () => [
              !N.value.is_popup && N.value.editable && B.value.haschangeperm ? (yt(), St(Ze, { key: 0 }, [
                Wt((yt(), St("span", _b, [
                  bt("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "save",
                    onClick: ge,
                    innerHTML: ot(Rt)(ot(kt)("Save"))
                  }, null, 8, wb)
                ])), [
                  [Tt, ot(Rt)(ot(kt)("save changes"))]
                ]),
                Wt((yt(), St("span", Sb, [
                  bt("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "undo",
                    onClick: Ne,
                    innerHTML: ot(Rt)(ot(kt)("Undo"))
                  }, null, 8, xb)
                ])), [
                  [Tt, ot(Rt)(ot(kt)("undo changes"))]
                ]),
                q.value.length ? (yt(), St(Ze, { key: 0 }, [
                  q.value.length === 1 ? (yt(), St(Ze, { key: 0 }, [
                    bt("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: q.value[0].name
                    }, null, 8, Cb),
                    bt("button", {
                      class: "btn btn-primary me-1",
                      disabled: "",
                      id: "actions1",
                      name: q.value[0].name
                    }, Te(ot(Rt)(q.value[0].label)), 9, Eb)
                  ], 64)) : (yt(), St(Ze, { key: 1 }, [
                    at[4] || (at[4] = bt("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: ""
                    }, null, -1)),
                    bt("div", kb, [
                      bt("button", Mb, [
                        bt("span", null, Te(ot(Rt)(ot(kt)("select action"))), 1)
                      ]),
                      bt("ul", Tb, [
                        (yt(!0), St(Ze, null, Oc(q.value, (Ft) => (yt(), St("li", {
                          key: Ft.name
                        }, [
                          bt("a", {
                            class: "dropdown-item",
                            name: Ft.name,
                            onClick: ia((L) => xe(Ft.name), ["prevent"])
                          }, Te(ot(Rt)(Ft.label)), 9, Nb)
                        ]))), 128))
                      ])
                    ])
                  ], 64))
                ], 64)) : oe("", !0)
              ], 64)) : oe("", !0)
            ])
          ]),
          bt("div", Ab, [
            be(ut.$slots, "toolicons-extra"),
            be(ut.$slots, "toolicons", {}, () => [
              B.value.hasaddperm ? Wt((yt(), St("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                onClick: dn,
                "data-bs-placement": "top"
              }, [...at[5] || (at[5] = [
                bt("span", { class: "fa fa-plus" }, null, -1)
              ])])), [
                [Tt, ot(kt)("Create new object")]
              ]) : oe("", !0),
              Wt((yt(), St("span", Pb, [
                B.value.hasaddperm && !N.value.is_popup && N.value.canDuplicate ? (yt(), St("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  disabled: "",
                  id: "copy_selected",
                  onClick: Kt,
                  "data-bs-placement": "top"
                }, [...at[6] || (at[6] = [
                  bt("span", { class: "fa fa-copy" }, null, -1)
                ])])) : oe("", !0)
              ])), [
                [Tt, ot(Rt)(ot(kt)("Copy selected objects"))]
              ]),
              Wt((yt(), St("span", Lb, [
                B.value.haschangeperm && !N.value.is_popup ? (yt(), St("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "edit_selected",
                  disabled: "",
                  onClick: wt,
                  "data-bs-placement": "top"
                }, [...at[7] || (at[7] = [
                  bt("span", { class: "fa fa-edit" }, null, -1)
                ])])) : oe("", !0)
              ])), [
                [Tt, ot(kt)("Update objects")]
              ]),
              Wt((yt(), St("span", Fb, [
                B.value.hasdeleteperm && !N.value.is_popup ? (yt(), St("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "delete_selected",
                  disabled: "",
                  "data-bs-placement": "top",
                  onClick: xt
                }, [...at[8] || (at[8] = [
                  bt("span", { class: "fa fa-minus" }, null, -1)
                ])])) : oe("", !0)
              ])), [
                [Tt, ot(Rt)(ot(kt)("Delete selected objects"))]
              ]),
              N.value.hasTimeBuckets ? Wt((yt(), St("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: Ut,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...at[9] || (at[9] = [
                bt("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [Tt, ot(Rt)(ot(kt)("set time horizon"))]
              ]) : oe("", !0),
              B.value.hasaddperm ? Wt((yt(), St("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                id: "csvimport",
                "data-bs-placement": "top",
                onClick: ve
              }, [...at[10] || (at[10] = [
                bt("span", { class: "fa fa-arrow-up" }, null, -1)
              ])])), [
                [Tt, ot(Rt)(ot(kt)("Import CSV or Excel file"))]
              ]) : oe("", !0),
              Wt((yt(), St("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: Et,
                "data-bs-placement": "top"
              }, [...at[11] || (at[11] = [
                bt("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [Tt, ot(Rt)(ot(kt)("export as CSV or Excel file"))]
              ]),
              Wt((yt(), St("button", {
                id: "customize",
                class: "btn btn-sm btn-primary me-1",
                onClick: pt,
                "data-bs-placement": "top"
              }, [...at[12] || (at[12] = [
                bt("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [Tt, ot(Rt)(ot(kt)("customize"))]
              ]),
              it.value ? (yt(), St(Ze, { key: 3 }, [
                Wt((yt(), St("button", {
                  id: "zoomin",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: jt,
                  "data-bs-placement": "top"
                }, [...at[13] || (at[13] = [
                  bt("span", { class: "fa fa-search-plus" }, null, -1)
                ])])), [
                  [Tt, ot(Rt)(ot(kt)("zoom in"))]
                ]),
                Wt((yt(), St("button", {
                  id: "zoomout",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: ne,
                  "data-bs-placement": "top"
                }, [...at[14] || (at[14] = [
                  bt("span", { class: "fa fa-search-minus" }, null, -1)
                ])])), [
                  [Tt, ot(Rt)(ot(kt)("zoom out"))]
                ])
              ], 64)) : oe("", !0)
            ])
          ])
        ]),
        bt("div", Ob, [
          bt("div", Rb, [
            at[15] || (at[15] = bt("table", {
              id: "grid",
              class: "table table-striped",
              style: { "background-color": "white" }
            }, null, -1)),
            at[16] || (at[16] = bt("div", { id: "gridpager" }, null, -1)),
            ut.$slots["empty-message"] || i.meta.message_when_empty ? Wt((yt(), St("div", Ib, [
              be(ut.$slots, "empty-message", {}, () => [
                bt("span", {
                  innerHTML: i.meta.message_when_empty
                }, null, 8, zb)
              ])
            ], 512)), [
              [jp, ht.value]
            ]) : oe("", !0)
          ])
        ]),
        bt("div", Db, [
          bt("span", {
            id: "resize-handle",
            class: "fa fa-bars handle",
            style: Rc({
              display: z.value ? "inline-block" : "none",
              touchAction: "none",
              cursor: "ns-resize"
            }),
            onPointerdown: nn
          }, null, 36)
        ]),
        be(ut.$slots, "after_table")
      ], 512);
    };
  }
}, Ub = {
  key: 0,
  id: "filterform"
}, Vb = { class: "input-group d-inline-flex w-auto" }, $b = ["placeholder"], Bb = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, Yb = ["innerHTML"], Gb = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, qb = { class: "row" }, Wb = {
  id: "save_undo",
  class: "col-auto"
}, Hb = { class: "d-inline-block me-1" }, Xb = ["innerHTML"], Kb = { class: "d-inline-block me-1" }, Qb = ["innerHTML"], Zb = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, Jb = {
  key: 0,
  class: "btn-group me-1",
  role: "group"
}, t3 = {
  __name: "FrepplePivotGrid",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    // Frontend-owned header overrides (static per-view content). Null falls
    // back to the backend meta values.
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(i) {
    const o = i, f = wr(), p = Ic(), b = Vr(Wm, null), y = ze(null), C = ze(null), E = It(() => o.meta.report || {}), N = It(() => o.meta.permissions || {}), P = It(() => o.meta.mode || "table"), U = It(
      () => Array.isArray(o.meta.args) && o.meta.args.length > 0
    );
    let z = null, B = null;
    const q = It(() => {
      const wt = f.preferences && f.preferences[o.meta.reportkey] && f.preferences[o.meta.reportkey].favorites || o.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(wt).sort().map(
        (Ut) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${Ut}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${Rt(kt("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function K() {
      const wt = o.search && o.search.length > 0;
      return o.origin + (wt ? o.search + "&format=json" : "?format=json");
    }
    function nt(wt, xt) {
      return !wt || !wt.trim() ? xt : new Function("return [" + wt + "];")();
    }
    function tt(wt, xt) {
      return !wt || !wt.trim() ? xt : new Function("return (" + wt + ");")();
    }
    function j() {
      const wt = nt(o.meta.colmodel, []), xt = o.meta.preferences || {};
      if (P.value === "graph")
        return [
          ...wt,
          {
            name: "graph",
            index: "graph",
            editable: !1,
            label: " ",
            title: !1,
            sortable: !1,
            formatter: "graph",
            searchoptions: { searchhidden: !0 },
            fixed: !1
          }
        ];
      const Ut = [
        ...wt,
        {
          name: "columns",
          label: " ",
          sortable: !1,
          width: xt.label_width || 150,
          align: "left",
          formatter: window.grid.pivotcolumns,
          search: !1,
          frozen: !0,
          title: !1
        }
      ];
      for (const Et of o.meta.timebuckets || [])
        Ut.push({
          name: Et.name,
          label: Et.history ? `<i style="font-weight:normal">${Et.name}</i>` : Et.name,
          history: !!Et.history,
          startdate: Et.startdate,
          enddate: Et.enddate,
          sortable: !1,
          width: 90,
          align: "center",
          // A missing renderer (misconfigured route) renders the raw value
          // instead of crashing the whole grid.
          formatter: (pt, jt, ne) => z ? z.crosses(pt, jt, ne) : pt,
          search: !1,
          title: !1,
          headerTitle: Et.header
        });
      return Ut;
    }
    function D() {
      var pt;
      window.reportkey = o.meta.reportkey, oa(o.meta), window.initialfilter = o.meta.filters || void 0, window.default_sort = o.meta.default_sort || "", window.currency = "";
      const wt = tt(
        o.meta.cross_list ? "[" + o.meta.cross_list + "]" : "",
        []
      ), xt = tt(o.meta.cross_idx, []), Ut = o.meta.timebuckets || [];
      window.cross = wt, window.cross_idx = xt, window.timebuckets = Ut, Qs({
        timebuckets: Ut,
        formatNumber: (pt = window.grid) == null ? void 0 : pt.formatNumber
      });
      const Et = {
        prefix: f.prefix,
        dateStyleWithHours: !!o.meta.date_style_with_hours,
        mode: o.meta.mode || "table",
        store: f,
        extra: o.meta.extra || {},
        d3: Ie,
        graph: nr
      };
      z = Ff(
        (jt) => b ? b(jt, o.meta) : null,
        Et
      ), z && (z.init(wt, xt, Ut), typeof z.installGlobals == "function" && z.installGlobals());
    }
    function ft() {
      const wt = window.jQuery, xt = E.value.editable && N.value.haschangeperm, Ut = U.value || P.value === "graph", Et = {
        url: K(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        beforeProcessing() {
          z && z.init(window.cross, window.cross_idx, window.timebuckets);
        },
        loadBeforeSend: function(pt) {
          try {
            pt && f.menuVersion != null && pt.setRequestHeader("X-Menu-Version", String(f.menuVersion));
            const jt = f.getPreferenceVersion && f.getPreferenceVersion(o.meta.reportkey);
            pt && jt && pt.setRequestHeader("X-Preferences-Version", String(jt));
          } catch {
          }
        },
        colModel: j(),
        rowNum: o.meta.pagesize,
        rowList: [
          `${o.meta.pagesize}:${o.meta.pagesize}`,
          `${5 * o.meta.pagesize}:${5 * o.meta.pagesize}`,
          `${10 * o.meta.pagesize}:${10 * o.meta.pagesize}`,
          `9999999:${kt("All")}`
        ],
        pager: "#gridpager",
        viewrecords: !0,
        pagingDuringEditing: "cancel",
        sortingDuringEditing: "cancel",
        reloadingDuringEditing: "cancel",
        sortorder: o.meta.sord,
        sortname: o.meta.sidx,
        iconSet: "fontAwesome",
        guiStyle: "bootstrap5Primary",
        hidegrid: !1,
        gridComplete: function() {
          if (wt("#tooltip").css("display", "none"), window.bootstrap && window.bootstrap.Tooltip) {
            if (window.pivotTooltipList && window.pivotTooltipList.length)
              for (const jt of window.pivotTooltipList)
                jt && typeof jt.dispose == "function" && jt.dispose();
            window.pivotTooltipList = [];
            const pt = document.querySelectorAll(
              '#grid .fa-warning[data-bs-toggle="tooltip"]'
            );
            window.pivotTooltipList = [...pt].map(
              (jt) => window.bootstrap.Tooltip.getOrCreateInstance(jt, {
                container: "body",
                trigger: "hover",
                placement: jt.getAttribute("data-bs-placement") || "left",
                delay: { show: 500, hide: 100 }
              })
            );
          }
        },
        resizeStop: () => window.grid.saveColumnConfiguration(),
        scrollRows: !0,
        multiSort: !0,
        headertitles: !0,
        maxSortColumns: 3,
        viewSort: !0,
        onSortCol: () => window.grid.saveColumnConfiguration(),
        onPaging: (pt) => window.grid.saveColumnConfiguration(pt),
        autowidth: !0,
        shrinkToFit: P.value !== "table",
        searching: {
          multipleSearch: !0,
          multipleGroup: !0,
          closeOnEscape: !0,
          searchOnEnter: !0,
          searchOperators: !0,
          zIndex: 5e3,
          width: 700
        },
        loadError: function(pt) {
          if (pt.status === 401) {
            window.location.reload();
            return;
          }
          wt("#load_grid").show(), pt.status === 200 ? (wt("#curerror").html(kt("Warning: no data found")), wt("#grid").clearGridData()) : wt("#curerror").html(
            kt("Error") + ":&nbsp;" + pt.status + "&nbsp;" + pt.statusText
          );
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (pt) => pt.item[pt.cmName] === void 0 || pt.item[pt.cmName] === null || pt.item[pt.cmName] === ""
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (pt) => pt.item[pt.cmName] === void 0 || pt.item[pt.cmName] === null || pt.item[pt.cmName] === ""
          }
        },
        height: E.value.height ? E.value.height : Math.max(
          150,
          wt(window).height() - wt("#grid").offset().top - E.value.heightmargin
        )
      };
      xt ? (Et.cellsubmit = "clientArray", Et.editurl = o.origin, Et.beforeSaveCell = window.upload.select) : (Et.onSelectRow = function() {
        wt(this).resetSelection();
      }, Et.formatCell = function(pt, jt, ne, ve, Fe) {
        return window.editrow = ve, window.editcol = Fe, ne;
      }), o.meta.filters && (Et.postData = { filters: JSON.stringify(o.meta.filters) }, Et.search = !0), Ut && z ? Et.loadComplete = (pt) => {
        try {
          pt && pt.meta && f.setReportMeta(o.origin + o.search, pt.meta);
        } catch {
        }
        let jt = null, ne = null;
        try {
          pt && (pt.preferences || pt.preferences_version) && (ne = zs(
            f,
            o.meta.reportkey,
            pt.preferences,
            pt.preferences_version
          ), pt.preferences && typeof pt.preferences == "object" && (jt = pt.preferences));
        } catch {
        }
        if (jt)
          try {
            const ve = f.preferences && f.preferences[o.meta.reportkey] || ne || {};
            Js(
              window.jQuery,
              window.jQuery("#grid"),
              ve,
              jt
            ).reload && setTimeout(() => {
              try {
                window.jQuery("#grid").trigger("reloadGrid");
              } catch {
              }
            }, 0);
          } catch {
          }
        try {
          f.syncMenu && f.syncMenu(pt);
        } catch {
        }
        try {
          va(z, y.value, pt);
        } catch (ve) {
          console.error("Failed to draw pivot graphs", ve);
        }
      } : Et.loadComplete = (pt) => {
        let jt = null, ne = null;
        try {
          pt && (pt.preferences || pt.preferences_version) && (ne = zs(
            f,
            o.meta.reportkey,
            pt.preferences,
            pt.preferences_version
          ), pt.preferences && typeof pt.preferences == "object" && (jt = pt.preferences));
        } catch {
        }
        if (jt)
          try {
            const ve = f.preferences && f.preferences[o.meta.reportkey] || ne || {};
            Js(
              window.jQuery,
              window.jQuery("#grid"),
              ve,
              jt
            ).reload && setTimeout(() => {
              try {
                window.jQuery("#grid").trigger("reloadGrid");
              } catch {
              }
            }, 0);
          } catch {
          }
        try {
          f.syncMenu && f.syncMenu(pt);
        } catch {
        }
      }, wt("#grid").jqGrid(Et), P.value === "table" && wt("#grid").jqGrid("setFrozenColumns"), o.meta.filters && window.grid.getFilterGroup(
        wt("#grid"),
        o.meta.filters,
        !0,
        wt("#curfilter")
      ), xt && wt("th").bindFirst("click", window.upload.validateSort);
    }
    function J(wt) {
      const xt = (o.search || "").replace(/[?&]mode=(table|graph)/, ""), Ut = `${xt}${xt.length ? "&" : "?"}mode=${wt}`;
      p.push(p.currentRoute.value.path + Ut);
    }
    function dt() {
      window.upload.save();
    }
    function ht() {
      window.upload.undo();
    }
    function it() {
      f.showTimeBuckets();
    }
    function Pt() {
      window.grid.showExport(!1, o.meta.scenario_permissions);
    }
    function Vt() {
      window.grid.showCustomize(!0);
    }
    function zt() {
      window.import_show("", void 0, !0);
    }
    function Dt() {
      window.grid.resetFilter();
    }
    function Bt() {
      window.grid.showFilter();
    }
    function ge(wt) {
      window.grid.showFieldList(wt.target);
    }
    function Ne(wt) {
      window.grid.keyDownSearch(wt);
    }
    ao(async () => {
      if (await na(), D(), U.value && xe(), ft(), E.value.height) {
        const wt = window.jQuery;
        wt("#grid").gridResize({
          handles: "s",
          minHeight: E.value.height,
          resize: () => {
            clearTimeout(B), B = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", Kt);
    });
    function xe() {
      var Et, pt;
      const wt = window.jQuery, xt = C.value || (((pt = (Et = y.value) == null ? void 0 : Et.querySelector) == null ? void 0 : pt.call(Et, "#graph")) ?? document.getElementById("graph"));
      if (!xt) return;
      try {
        if (z && typeof z.singleSize == "function") {
          const jt = z.singleSize(xt, { mode: P.value });
          if (jt && jt.width > 0 && jt.height > 0) {
            wt(xt).width(jt.width).height(jt.height);
            return;
          }
        }
      } catch {
      }
      const Ut = wt(window).height();
      wt(xt).width(wt(window).width() - 60).height(
        Ut > 800 || Ut < 550 ? P.value === "graph" ? 360 : 400 : Ut - 450
      );
    }
    function Kt() {
      const wt = window.jQuery;
      (U.value || P.value === "graph") && wt("#grid").jqGrid("getGridParam", "width") !== wt("#content-main").width() && (xe(), clearTimeout(B), B = setTimeout(() => wt("#grid").trigger("reloadGrid"), 200)), wt("#grid").setGridWidth(wt("#content-main").width());
    }
    return ra(() => {
      const wt = window.jQuery;
      if (window.removeEventListener("resize", Kt), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const xt of window.pivotTooltipList)
          xt && typeof xt.dispose == "function" && xt.dispose();
        window.pivotTooltipList = [];
      }
      try {
        ya(z, y.value);
      } catch {
      }
      z = null, Qs();
      try {
        wt("#grid").data("jqGrid") && wt("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (wt, xt) => {
      const Ut = lo("tooltip");
      return yt(), St("div", {
        ref_key: "rootEl",
        ref: y
      }, [
        ea(zf, {
          meta: i.meta,
          title: i.title,
          "post-title": i.postTitle,
          "help-url": i.helpUrl
        }, {
          filter: yn(() => [
            E.value.filterable && !U.value ? (yt(), St("span", Ub, [
              xt[3] || (xt[3] = bt("span", { id: "curfilter" }, null, -1)),
              xt[4] || (xt[4] = tn("   ", -1)),
              bt("div", Vb, [
                bt("input", {
                  id: "addsearch",
                  class: "form-control",
                  placeholder: ot(kt)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: ge,
                  onKeydown: Ne
                }, null, 40, $b),
                Wt((yt(), St("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: Bt
                }, [...xt[2] || (xt[2] = [
                  bt("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [Ut, ot(kt)("Filter editor")]
                ]),
                Wt((yt(), St("span", Bb, [
                  bt("span", { innerHTML: q.value }, null, 8, Yb)
                ])), [
                  [
                    Ut,
                    ot(Rt)(ot(kt)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              Wt((yt(), St("div", Gb, [
                bt("div", { class: "ms-1" }, [
                  bt("i", {
                    id: "resetfilter",
                    onClick: Dt,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [Ut, ot(Rt)(ot(kt)("clear filters"))]
              ])
            ])) : oe("", !0)
          ]),
          _: 1
        }, 8, ["meta", "title", "post-title", "help-url"]),
        bt("div", qb, [
          bt("div", Wb, [
            !i.meta.is_popup && E.value.editable && N.value.haschangeperm ? (yt(), St(Ze, { key: 0 }, [
              Wt((yt(), St("span", Hb, [
                bt("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: dt,
                  innerHTML: ot(Rt)(ot(kt)("Save"))
                }, null, 8, Xb)
              ])), [
                [Ut, ot(Rt)(ot(kt)("save changes"))]
              ]),
              Wt((yt(), St("span", Kb, [
                bt("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: ht,
                  innerHTML: ot(Rt)(ot(kt)("Undo"))
                }, null, 8, Qb)
              ])), [
                [Ut, ot(Rt)(ot(kt)("undo changes"))]
              ])
            ], 64)) : oe("", !0)
          ]),
          bt("div", Zb, [
            be(wt.$slots, "toolicons", {}, () => [
              E.value.hasTimeBuckets && !U.value ? (yt(), St("div", Jb, [
                Wt((yt(), St("button", {
                  "data-bs-placement": "top",
                  class: Rs([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    P.value === "table" ? "active" : ""
                  ]),
                  type: "button",
                  id: "gridmode",
                  name: "mode",
                  onClick: xt[0] || (xt[0] = (Et) => J("table"))
                }, [...xt[5] || (xt[5] = [
                  bt("span", {
                    class: "fa fa-table fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [Ut, ot(Rt)(ot(kt)("display table"))]
                ]),
                Wt((yt(), St("button", {
                  "data-bs-placement": "top",
                  class: Rs([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    P.value === "graph" ? "active" : ""
                  ]),
                  type: "button",
                  id: "graphmode",
                  name: "mode",
                  onClick: xt[1] || (xt[1] = (Et) => J("graph"))
                }, [...xt[6] || (xt[6] = [
                  bt("span", {
                    class: "fa fa-picture-o fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [Ut, ot(Rt)(ot(kt)("display graph"))]
                ])
              ])) : oe("", !0),
              E.value.hasTimeBuckets ? Wt((yt(), St("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: it,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...xt[7] || (xt[7] = [
                bt("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [Ut, ot(Rt)(ot(kt)("set time horizon"))]
              ]) : oe("", !0),
              E.value.editable && N.value.haschangeperm ? Wt((yt(), St("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                onClick: zt,
                "data-bs-placement": "top"
              }, [...xt[8] || (xt[8] = [
                bt("span", {
                  id: "csvimport",
                  class: "fa fa-arrow-up"
                }, null, -1)
              ])])), [
                [Ut, ot(Rt)(ot(kt)("Import CSV or Excel file"))]
              ]) : oe("", !0),
              Wt((yt(), St("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: Pt,
                "data-bs-placement": "top"
              }, [...xt[9] || (xt[9] = [
                bt("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [Ut, ot(Rt)(ot(kt)("export as CSV or Excel file"))]
              ]),
              Wt((yt(), St("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: Vt,
                "data-bs-placement": "top"
              }, [...xt[10] || (xt[10] = [
                bt("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [Ut, ot(Rt)(ot(kt)("customize"))]
              ])
            ]),
            be(wt.$slots, "toolicons-extra")
          ])
        ]),
        U.value ? (yt(), St("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: C,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : oe("", !0),
        xt[11] || (xt[11] = Up('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ], 512);
    };
  }
}, e3 = { class: "row mt-3" }, n3 = { class: "col" }, r3 = {
  key: 0,
  class: "col-auto d-flex ms-auto align-items-top"
}, i3 = ["href"], F3 = {
  __name: "TitleRow",
  props: {
    title: { type: String, required: !0 },
    post_title: { type: String, default: "" },
    helpUrl: { type: String, default: "" }
  },
  setup(i) {
    const o = i, f = It(
      () => ma(kt(o.title), kt(o.post_title)).headingTitle
    );
    return (p, b) => {
      const y = lo("tooltip");
      return yt(), St("div", e3, [
        bt("div", n3, [
          bt("h1", null, [
            tn(Te(f.value) + " ", 1),
            bt("small", null, [
              be(p.$slots, "filter"),
              b[0] || (b[0] = tn("   ", -1)),
              b[1] || (b[1] = bt("span", { id: "curerror" }, null, -1))
            ])
          ])
        ]),
        i.helpUrl ? (yt(), St("div", r3, [
          bt("h1", null, [
            Wt((yt(), St("a", {
              class: "ms-1",
              href: `/static/doc/${i.helpUrl}`,
              target: "_blank",
              "data-bs-placement": "top",
              "data-bs-offset": "0,7"
            }, [...b[2] || (b[2] = [
              bt("span", { class: "fa fa-question" }, null, -1)
            ])], 8, i3)), [
              [y, ot(Rt)(ot(kt)("Help"))]
            ])
          ])
        ])) : oe("", !0)
      ]);
    };
  }
}, o3 = {
  key: 0,
  class: "alert alert-warning m-2",
  role: "alert"
}, O3 = {
  __name: "D3Chart",
  props: {
    // Factory receiving injected { d3, graph } plus rendererOptions.
    factory: { type: Function, required: !0 },
    rendererOptions: { type: Object, default: () => ({}) },
    data: { type: null, default: null },
    autoResize: { type: Boolean, default: !0 },
    style: { type: [Object, String], default: void 0 },
    // Optional context passed to mount() for multi-root charts (e.g. calendar).
    mountArgs: { type: null, default: null }
  },
  emits: ["mounted", "updated", "error", "ready"],
  setup(i, { expose: o, emit: f }) {
    const p = i, b = f, { el: y, renderer: C, error: E, mount: N, update: P, remount: U } = $m({
      factory: (z) => p.factory(z),
      rendererOptions: () => p.rendererOptions,
      data: () => p.data,
      mountArgs: () => p.mountArgs,
      autoResize: p.autoResize,
      onMount: (z) => {
        b("mounted", z), b("ready", z);
      },
      onUpdate: (z) => b("updated", z)
    });
    return xn(E, (z) => {
      z && b("error", z);
    }), o({ el: y, renderer: C, mount: N, update: P, remount: U }), (z, B) => (yt(), St("div", {
      ref_key: "el",
      ref: y,
      class: "d3-chart",
      style: Rc(i.style)
    }, [
      be(z.$slots, "default"),
      ot(E) ? (yt(), St("div", o3, Te(ot(kt)("Chart could not be rendered.")), 1)) : oe("", !0)
    ], 4));
  }
}, s3 = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, a3 = ["href"], Df = {
  __name: "NotFound",
  setup(i) {
    const o = wr(), f = It(() => o.base);
    return (p, b) => (yt(), St("div", s3, [
      tn(Te(ot(kt)("Page not found:")) + " " + Te(p.$route.path) + ". ", 1),
      bt("a", {
        href: f.value + "/",
        class: "text-decoration-underline ms-2"
      }, Te(ot(kt)("Back to dashboard")), 9, a3)
    ]));
  }
}, l3 = {
  key: 0,
  class: "text-center mt-5"
}, u3 = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, R3 = {
  __name: "GridReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(i) {
    const o = i, {
      meta: f,
      loading: p,
      error: b,
      isNotFound: y,
      reload: C,
      origin: E,
      search: N,
      title: P
    } = Rf(["grid", "pegging"]), U = It(() => o.title ?? P.value ?? null);
    return (z, B) => (yt(), St("div", null, [
      ot(p) ? (yt(), St("div", l3, [...B[1] || (B[1] = [
        bt("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : ot(y) ? (yt(), no(Df, { key: 1 })) : ot(b) ? (yt(), St("div", u3, [
        tn(Te(ot(kt)("Failed to load this report.")) + " ", 1),
        bt("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: B[0] || (B[0] = ia((...q) => ot(C) && ot(C)(...q), ["prevent"]))
        }, Te(ot(kt)("Retry")), 1)
      ])) : ot(f) ? (yt(), no(jb, {
        key: 3,
        meta: ot(f),
        origin: ot(E),
        search: ot(N),
        title: U.value,
        "post-title": i.postTitle,
        "help-url": i.helpUrl
      }, {
        save_undo_buttons: yn((q) => [
          be(z.$slots, "save_undo_buttons", tr(er(q)))
        ]),
        toolicons: yn((q) => [
          be(z.$slots, "toolicons", tr(er(q)))
        ]),
        "toolicons-extra": yn((q) => [
          be(z.$slots, "toolicons-extra", tr(er(q)))
        ]),
        after_table: yn((q) => [
          be(z.$slots, "after_table", tr(er(q)))
        ]),
        "empty-message": yn((q) => [
          be(z.$slots, "empty-message", tr(er(q)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search", "title", "post-title", "help-url"])) : oe("", !0)
    ]));
  }
}, c3 = {
  key: 0,
  class: "text-center mt-5"
}, f3 = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, I3 = {
  __name: "PivotReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(i) {
    const o = i, {
      meta: f,
      loading: p,
      error: b,
      isNotFound: y,
      reload: C,
      origin: E,
      search: N,
      title: P
    } = Rf(["pivot"]), U = It(() => o.title ?? P.value ?? null);
    return (z, B) => (yt(), St("div", null, [
      ot(p) ? (yt(), St("div", c3, [...B[1] || (B[1] = [
        bt("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : ot(y) ? (yt(), no(Df, { key: 1 })) : ot(b) ? (yt(), St("div", f3, [
        tn(Te(ot(kt)("Failed to load this report.")) + " ", 1),
        bt("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: B[0] || (B[0] = ia((...q) => ot(C) && ot(C)(...q), ["prevent"]))
        }, Te(ot(kt)("Retry")), 1)
      ])) : ot(f) ? (yt(), no(t3, {
        key: 3,
        meta: ot(f),
        origin: ot(E),
        search: ot(N),
        title: U.value,
        "post-title": i.postTitle,
        "help-url": i.helpUrl
      }, {
        toolicons: yn((q) => [
          be(z.$slots, "toolicons", tr(er(q)))
        ]),
        "toolicons-extra": yn((q) => [
          be(z.$slots, "toolicons-extra", tr(er(q)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search", "title", "post-title", "help-url"])) : oe("", !0)
    ]));
  }
};
export {
  O3 as D3Chart,
  zf as DetailHeader,
  Hm as FormatterCreatorKey,
  jb as FreppleGrid,
  t3 as FrepplePivotGrid,
  R3 as GridReportView,
  Df as NotFound,
  Wm as PivotRendererKey,
  I3 as PivotReportView,
  Uu as THEME_BOOTSTRAP_ID,
  Vu as THEME_FONTS_ID,
  F3 as TitleRow,
  Xm as TreeCreatorKey,
  Fn as apiFetch,
  m3 as apiGet,
  Yp as apiPost,
  Zm as applyGridColumnPreferences,
  Js as applyGridPreferenceChanges,
  Wp as applyPreferenceEnvelope,
  Yu as applyPreferencesPatch,
  zs as applyPreferencesResponse,
  Bu as applyTheme,
  L3 as callWidget,
  Rt as capfirst,
  If as cleanRouteParam,
  Km as cleanRouteParams,
  P3 as clearScopedSvgs,
  Bm as consumeEmbeddedBootstrap,
  Ie as d3,
  x3 as defineRouteTitle,
  Gm as fetchReportPreferences,
  Im as formatTitle,
  Lf as getBranding,
  $p as getCsrfToken,
  _a as getEmbeddedBootstrap,
  C3 as getRouteTitleFn,
  nr as graph,
  go as i18nVersion,
  v3 as interpolate,
  T3 as measureSingle,
  N3 as measureWidth,
  qm as normalizePermission,
  g3 as onJsonResponse,
  b3 as preferenceVersionHeaders,
  oa as publishPreferences,
  Is as readSpaBootstrap,
  y3 as reloadCatalog,
  qp as resetReportGlobals,
  ma as resolveCanonicalTitle,
  k3 as resolveRouteTitle,
  M3 as resolveSingleElement,
  A3 as resolveTargets,
  E3 as routeUrl,
  zm as setDocumentTitle,
  _3 as setExactTitle,
  kt as ttt,
  $m as useD3Chart,
  w3 as usePermissions,
  S3 as useProvidedCreator,
  Ym as useReportMeta,
  Rf as useReportScreen,
  wr as useSpaStore
};
