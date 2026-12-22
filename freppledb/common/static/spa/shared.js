import { defineStore as Rp } from "pinia";
import { effectScope as Ip, computed as It, watch as xn, isRef as zp, ref as ze, shallowRef as jr, defineComponent as ea, h as eo, getCurrentInstance as Dp, getCurrentScope as jp, onScopeDispose as Rc, Fragment as Ze, inject as Vr, onMounted as ao, createVNode as na, Text as Up, nextTick as ra, toValue as qi, onBeforeUnmount as ia, resolveDirective as lo, openBlock as yt, createElementBlock as St, createElementVNode as bt, createTextVNode as tn, toDisplayString as Te, renderSlot as be, withDirectives as Wt, unref as ot, createCommentVNode as oe, renderList as Ic, normalizeClass as Is, withCtx as yn, withModifiers as oa, vShow as Vp, normalizeStyle as zc, createStaticVNode as $p, createBlock as no, normalizeProps as tr, guardReactiveProps as er } from "vue";
import { useRoute as Bp, useRouter as Dc } from "vue-router";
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
function Yp() {
  const r = "csrftoken=", i = decodeURIComponent(document.cookie);
  for (let f of i.split(";"))
    if (f = f.trim(), f.indexOf(r) === 0) return f.substring(r.length);
  return "";
}
const Ji = [];
function v3(r) {
  return typeof r == "function" && Ji.push(r), () => {
    const i = Ji.indexOf(r);
    i !== -1 && Ji.splice(i, 1);
  };
}
function Gp(r, i) {
  if (!(!r || typeof r != "object"))
    for (const f of Ji.slice())
      try {
        f(r, i);
      } catch {
      }
}
async function Fn(r, i = {}, f = null) {
  const p = f && f.prefix || "", b = p && !(r === p || r.startsWith(p + "/")) ? p + (r.startsWith("/") ? r : "/" + r) : r, y = (i.method || "GET").toUpperCase(), x = {
    "X-Requested-With": "XMLHttpRequest",
    ...i.headers || {}
  };
  f && f.menuVersion != null && !x["X-Menu-Version"] && (x["X-Menu-Version"] = String(f.menuVersion)), i.body && !x["Content-Type"] && typeof i.body == "string" && (x["Content-Type"] = "application/json"), y !== "GET" && y !== "HEAD" && y !== "OPTIONS" && (x["X-CSRFToken"] = Yp());
  const E = await fetch(b, {
    credentials: "same-origin",
    ...i,
    method: y,
    headers: x
  });
  if (E.status === 401) {
    const L = E.headers.get("X-Login-URL"), j = window.location.pathname + window.location.search, z = (J) => (J || "").startsWith("/data/login/"), B = L ? new URL(L, window.location.origin) : null, q = B ? B.pathname + B.search : null;
    throw z(window.location.pathname) && (!q || z(B.pathname)) ? new Error("Session expired") : q && q === j ? new Error("Session expired") : (L ? window.location.href = L : window.location.reload(), new Error("Session expired"));
  }
  if (E.redirected && (E.headers.get("content-type") || "").toLowerCase().includes("text/html"))
    throw window.location.reload(), new Error("Session expired");
  if (!E.ok) {
    const L = await E.text().catch(() => ""), j = new Error(`Request failed (${E.status})`);
    j.status = E.status, j.detail = L;
    try {
      j.data = JSON.parse(L);
    } catch {
    }
    throw j;
  }
  if ((E.headers.get("content-type") || "").includes("application/json")) {
    const L = await E.json();
    return Gp(L, f), L;
  }
  return E.text();
}
function y3(r, i = null, f = {}) {
  return Fn(r, { ...f, method: "GET" }, i);
}
function qp(r, i, f = null, p = {}) {
  return Fn(
    r,
    {
      ...p,
      method: "POST",
      body: typeof i == "string" ? i : JSON.stringify(i)
    },
    f
  );
}
const Vu = "spa-theme-bootstrap", $u = "spa-theme-fonts";
function Bu(r) {
  return `/static/${r.replace(/^\/+/, "")}`;
}
function Yu(r) {
  if (!r || typeof document > "u") return;
  let i = document.getElementById(Vu);
  i || (i = document.createElement("link"), i.id = Vu, i.rel = "stylesheet", document.head.appendChild(i)), i.href = Bu(`css/${r}/bootstrap.min.css`);
  let f = document.getElementById($u);
  f || (f = document.createElement("link"), f.id = $u, f.rel = "stylesheet", document.head.appendChild(f)), f.href = Bu(`css/${r}/fonts.css`);
}
const Wp = "frepple-spa-bootstrap";
let Wi = null;
function zs() {
  if (Wi) return Wi;
  if (typeof document > "u") return {};
  let r = {};
  try {
    const i = document.getElementById(Wp);
    if (i) {
      const f = JSON.parse(i.textContent || "{}");
      f && typeof f == "object" && !Array.isArray(f) && (r = f);
    }
  } catch {
  }
  return Wi = r, Wi;
}
function Hp(r, i) {
  typeof window > "u" || (window.reportkey = void 0, window.preferences = {}, window.favorites = {}, window.initialfilter = void 0, window.default_sort = "", window.currency = "", window.actions = {}, window.mode = void 0, typeof r < "u" && (window.database = r || "default"), typeof i < "u" && (window.url_prefix = i || ""));
}
function sa(r) {
  const i = r && r.preferences || {}, f = i.favorites || r && r.favorites || {};
  return i.favorites = f, window.preferences = i, window.favorites = i.favorites, { preferences: i, favorites: i.favorites };
}
function zr(r) {
  return !!r && typeof r == "object" && !Array.isArray(r);
}
function Gu(r, i) {
  const f = r && typeof r == "object" ? r : {};
  if (!i || typeof i != "object") return f;
  for (const p of Object.keys(i)) {
    const b = i[p];
    if (b === null)
      delete f[p];
    else if (p === "favorites" && zr(b) && f.favorites && typeof f.favorites == "object") {
      const y = f.favorites;
      for (const x of Object.keys(y))
        Object.prototype.hasOwnProperty.call(b, x) || delete y[x];
      for (const x of Object.keys(b))
        y[x] = b[x];
      f.favorites = y;
    } else
      f[p] = b;
  }
  return f;
}
function _3(r, i) {
  const f = {};
  if (!r || !i) return f;
  const p = typeof r.getPreferenceVersion == "function" && r.getPreferenceVersion(i) || r.preferenceVersions && r.preferenceVersions[i];
  return p && (f["X-Preferences-Version"] = String(p)), f;
}
function Xp(r, i, f, p = {}) {
  if (!i || !f || typeof f != "object") return null;
  const b = Object.prototype.hasOwnProperty.call(f, "preferences"), y = b ? f.preferences : void 0;
  let x = r && r.preferences ? r.preferences[i] : void 0;
  if (b && r) {
    const E = r.preferences || {};
    if (y === null) {
      const N = { ...E };
      delete N[i], r.preferences = N, x = void 0;
    } else p.replace === !0 || !zr(y) || !zr(E[i]) ? (zr(y) && zr(E[i]) ? x = Gu(E[i], y) : x = y, r.preferences = { ...E, [i]: x }) : (x = Gu(E[i], y), r.preferences = { ...E, [i]: x });
  }
  if (r && f.preferences_version && (typeof r.setPreferenceVersion == "function" ? r.setPreferenceVersion(i, f.preferences_version) : r.preferenceVersions = {
    ...r.preferenceVersions || {},
    [i]: f.preferences_version
  }), b && typeof globalThis.document < "u" && typeof CustomEvent < "u")
    try {
      globalThis.document.dispatchEvent(
        new CustomEvent("preferences:synced", {
          detail: {
            preferenceKey: i,
            patch: y,
            document: x
          }
        })
      );
    } catch {
    }
  return x;
}
function Ds(r, i, f, p) {
  if (!i) return null;
  const b = {};
  f !== void 0 && (b.preferences = f), p && (b.preferences_version = p);
  const y = Xp(r, i, b);
  if (f != null && (sa({
    preferences: y || {},
    favorites: y && y.favorites || {}
  }), Object.prototype.hasOwnProperty.call(f, "favorites") && typeof globalThis.document < "u" && typeof CustomEvent < "u"))
    try {
      globalThis.document.dispatchEvent(new CustomEvent("favorites:refresh"));
    } catch {
    }
  return y;
}
function qu(r) {
  if (!r || typeof r != "object") return {};
  try {
    return JSON.parse(JSON.stringify(r));
  } catch {
    return { ...r };
  }
}
const jc = 10, Uc = "frepple:crumbs:v1:";
function Vc(r) {
  return `${Uc}${encodeURIComponent(r || "default")}`;
}
function aa() {
  try {
    return typeof window < "u" ? window.sessionStorage : null;
  } catch {
    return null;
  }
}
function $c(r, i) {
  return (Array.isArray(r) ? r : []).filter(
    (f) => f && typeof f.title == "string" && f.title && typeof f.url == "string" && f.url.startsWith("/") && !f.url.startsWith("//") && !0
  ).map((f) => ({ title: f.title, url: f.url })).slice(-jc);
}
function js(r, i) {
  const f = aa();
  if (!f) return null;
  try {
    const p = f.getItem(Vc(r));
    if (!p) return null;
    const b = JSON.parse(p);
    return !b || typeof b != "object" || b.v !== 1 ? null : {
      username: typeof b.username == "string" ? b.username : "",
      crumbs: $c(b.breadcrumbs, i)
    };
  } catch {
    return null;
  }
}
function Kp(r, i, f) {
  const p = aa();
  if (p)
    try {
      p.setItem(
        Vc(r),
        JSON.stringify({
          v: 1,
          username: i || "",
          breadcrumbs: $c(f)
        })
      );
    } catch {
    }
}
function Qp() {
  const r = aa();
  if (r)
    try {
      const i = [];
      for (let f = 0; f < r.length; f += 1) {
        const p = r.key(f);
        p && p.startsWith(Uc) && i.push(p);
      }
      i.forEach((f) => r.removeItem(f));
    } catch {
    }
}
function Zp() {
  const r = zs().base;
  return (typeof r == "string" ? r.replace(/^\/+|\/+$/g, "") : "") || "default";
}
function Jp() {
  const r = js(Zp());
  return r ? r.crumbs : [];
}
const wr = Rp("spa", {
  state: () => ({
    base: (() => {
      const r = zs().base;
      return typeof r == "string" ? r : "/";
    })(),
    prefix: "",
    database: "default",
    user: {},
    scenario: { current: {}, available: [] },
    ui: {},
    menu: [],
    menuVersion: zs().menu_version || 0,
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
    breadcrumbs: Jp(),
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
    themes: (r) => r.ui.themes || [],
    theme: (r) => r.ui.theme || "earth",
    language: (r) => r.ui.language || "en",
    isStaff: (r) => !!(r.user && r.user.is_staff),
    isSuperuser: (r) => !!(r.user && r.user.is_superuser),
    isAuthenticated: (r) => !!(r.user && r.user.username),
    scenarios: (r) => r.scenario && r.scenario.available || [],
    currentScenario: (r) => r.scenario && r.scenario.current || {},
    /** Absolute base URL used to reach the frePPLe C++ planning engine. */
    serviceUrl: (r) => r.webservice.proxied ? `${r.prefix}/svc/${r.database}/` : `${location.protocol}//${r.webservice.port}/`
  },
  actions: {
    seedFromBootstrap(r) {
      if (r) {
        if (typeof r.base == "string") {
          this.base = r.base;
          const i = r.base.endsWith("/") && r.base.length > 1 ? r.base.slice(0, -1) : r.base;
          this.prefix = i === "/" ? "" : i;
        }
        typeof r.menu_version < "u" && (this.menuVersion = r.menu_version), r.version && (this.ui = { ...this.ui, version: r.version }), typeof r.branding == "string" && r.branding && (this.ui = { ...this.ui, branding: r.branding });
      }
    },
    apply(r) {
      const i = this.ui && this.ui.language;
      this.prefix = r.prefix || "", this.database = r.database || "default", this.user = r.user || {}, this.scenario = r.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...r.ui || {} }, i && this.ui.language && i !== this.ui.language && (this.reportMeta = {}), this.menu = r.menu || [], this.menuVersion = r.menu_version || 0, this.webservice = r.webservice || this.webservice, this.horizon = r.horizon || this.horizon, this.unreadMessages = r.unread_messages || 0, this.messages = r.messages || [], this.preferences = r.preferences || this.preferences || {}, this.preferenceVersions = r.preferences_versions || this.preferenceVersions || {}, this.spaApps = r.spa_apps || r.spaApps || this.spaApps || [], this.appContext = r.app_context || r.appContext || this.appContext || {};
      const f = r.user && r.user.username || "", p = js(r.database);
      p && p.username && p.username !== f ? (Qp(), this.breadcrumbs = []) : p && (!this.breadcrumbs || this.breadcrumbs.length === 0) && (this.breadcrumbs = p.crumbs.filter(
        (b) => this._crumbBelongsHere(b.url)
      )), Yu(this.ui.theme), this.breadcrumbsByScenario = {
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
        const r = await Fn("/spa/api/bootstrap/", {}, this);
        if (this.apply(r), this.loaded = !0, this.isAuthenticated)
          try {
            await this.loadScenarios();
          } catch {
          }
        return r;
      } catch (r) {
        if (r && r.status === 401)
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
        throw this.error = r, r;
      } finally {
        this.loading = !1;
      }
    },
    async refreshMenu(r) {
      try {
        const i = await Fn(
          "/spa/api/bootstrap/",
          r ? { signal: r } : {},
          this
        );
        return this.menu = i.menu || this.menu, this.menuVersion = i.menu_version || this.menuVersion, this.unreadMessages = i.unread_messages ?? this.unreadMessages, (i.spa_apps || i.spaApps) && (this.spaApps = i.spa_apps || i.spaApps), (i.app_context || i.appContext) && (this.appContext = i.app_context || i.appContext), i;
      } catch (i) {
        throw console.warn("Failed to refresh the navigation menu", i), i;
      }
    },
    async refreshUnread() {
      try {
        const r = await Fn("/inbox/", {}, this);
        r && typeof r.unread == "number" && (this.unreadMessages = r.unread);
      } catch {
      }
    },
    setTheme(r) {
      this.ui = { ...this.ui, theme: r }, Yu(r);
    },
    /**
     * Apply a menu pushed together with a data response (same mechanism as
     * the per-report preferences sync). Returns true when the shell state
     * changed. Best-effort: never throws.
     */
    syncMenu(r) {
      try {
        if (!r || typeof r != "object") return !1;
        const i = r.menu_version != null ? r.menu_version : r.menuVersion;
        if (typeof i != "number" || !(i > (this.menuVersion || 0)))
          return !1;
        r.menu && (this.menu = r.menu), this.menuVersion = i;
        const f = r.spa_apps || r.spaApps;
        return f && (this.spaApps = f), !0;
      } catch {
        return !1;
      }
    },
    pushCrumb(r, i) {
      if (!r || !this._crumbBelongsHere(i)) return;
      const f = r.charAt(0).toUpperCase() + r.slice(1), p = this.breadcrumbs.slice(), b = p.findIndex((x) => x.url === i);
      b !== -1 && p.splice(b, 1);
      const y = p.findIndex(
        (x) => x.title.toLowerCase() === f.toLowerCase()
      );
      if (y !== -1)
        p.splice(y, 1), p.push({ title: f, url: i });
      else
        for (p.push({ title: f, url: i }); p.length > jc; ) p.shift();
      this.breadcrumbs = p, this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: p
      }, this._persistCrumbs();
    },
    setBreadcrumbs(r) {
      const i = Array.isArray(r) ? r.filter((f) => f && this._crumbBelongsHere(f.url)) : [];
      this.breadcrumbs = i, this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: this.breadcrumbs
      }, this._persistCrumbs();
    },
    /** Store the current scenario's trail in this tab's sessionStorage. */
    _persistCrumbs() {
      this.isAuthenticated && Kp(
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
    _crumbBelongsHere(r) {
      if (typeof r != "string" || !r.startsWith("/")) return !1;
      const i = this.prefix || "";
      return i ? r === i || r.startsWith(i + "/") : !(this.scenario && this.scenario.available || []).map(
        (p) => p && p.name
      ).some(
        (p) => p && p !== "default" && (r === `/${p}` || r.startsWith(`/${p}/`))
      );
    },
    /**
     * Fetch every accessible scenario's shell data. Compatibility fallback:
     * the bootstrap payload normally embeds the same map already.
     */
    async loadScenarios() {
      if (!this.isAuthenticated) return null;
      const r = await Fn("/spa/api/scenarios/", {}, this);
      return this.scenarioData = r && r.scenarios || {}, this.scenarioData;
    },
    /**
     * Keep the outgoing scenario's latest preferences (including favorites)
     * and their versions in the prefetched cache, so switching back to it
     * restores in-session changes rather than the boot-time snapshot.
     */
    rememberScenarioPreferences(r = this.database) {
      const i = r || this.database || "default", f = (this.scenarioData || {})[i];
      f && (this.scenarioData = {
        ...this.scenarioData,
        [i]: {
          ...f,
          preferences: qu(this.preferences),
          preferences_versions: { ...this.preferenceVersions || {} }
        }
      });
    },
    /**
     * Swap the whole shell state to another scenario, using the
     * prefetched data. When a current URL is provided, retain that page
     * in the new scenario and append its breadcrumb to the target trail.
     * Otherwise, return the target scenario's last breadcrumb or cockpit.
     * Returns null when the switch is impossible (unknown scenario).
     */
    async switchScenario(r, i) {
      if (!r || r === this.database) return null;
      const f = (this.scenarioData || {})[r];
      if (!f) return null;
      this.rememberScenarioPreferences(this.database);
      const p = this.prefix || "", b = typeof i == "string" && i.startsWith("/") && !i.startsWith("//") && (!p || i === p || i.startsWith(`${p}/`) || i.startsWith(`${p}?`) || i.startsWith(`${p}#`)), y = b ? this.breadcrumbs.find((B) => B.url === i) : null, x = b ? i.slice(p.length) || "/" : null;
      this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: [...this.breadcrumbs]
      }, this._persistCrumbs(), this.prefix = f.prefix || "", this.base = f.prefix || "";
      try {
        this.prefix;
      } catch {
      }
      this.database = f.database || r;
      try {
        Hp(this.database, this.prefix);
      } catch {
      }
      this.user = f.user || this.user, this.preferences = qu(f.preferences), this.preferenceVersions = { ...f.preferences_versions || {} }, this.horizon = f.horizon || this.horizon, this.menu = f.menu || [], this.menuVersion = f.menu_version || 0, this.spaApps = f.spa_apps || [], this.appContext = f.app_context || f.appContext || {}, this.reportCatalog = f.report_meta || {}, this.webservice = f.webservice || this.webservice, f.theme && this.setTheme(f.theme);
      const E = this.scenario && this.scenario.available || [];
      this.scenario = {
        ...this.scenario || {},
        current: E.find((B) => B.name === r) || {
          name: r,
          tag: r
        }
      }, this.reportMeta = {};
      const N = [
        ...(this.breadcrumbsByScenario || {})[r] || []
      ];
      let L = [];
      if (!N.length) {
        const B = js(f.database || r), q = f.user && f.user.username || "";
        B && (!B.username || B.username === q) && (L = B.crumbs);
      }
      const j = N.length ? N : L;
      this.breadcrumbs = j, this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [r]: j
      };
      const z = x ? `${this.prefix}${x.startsWith("/") ? "" : "/"}${x}` : j.length && j[j.length - 1].url || `${this.prefix || ""}/`;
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
    async saveHorizon(r) {
      const i = new URLSearchParams(r).toString();
      await Fn(
        "/horizon/",
        {
          method: "POST",
          body: i,
          headers: { "Content-Type": "application/x-www-form-urlencoded" }
        },
        this
      ), this.horizon = {
        ...this.horizon,
        user: { ...this.horizon.user, ...r }
      };
    },
    getReportMeta(r) {
      return this.reportMeta && this.reportMeta[r] || null;
    },
    setReportMeta(r, i) {
      !r || !i || (this.reportMeta = { ...this.reportMeta || {}, [r]: i });
    },
    /** Static metadata (incl. permissions/actions) of a report in the
     * current scenario, from the prefetched catalog. */
    getStaticReportMeta(r) {
      return r && this.reportCatalog && this.reportCatalog[r] || null;
    },
    getPreferenceVersion(r) {
      return r && this.preferenceVersions && this.preferenceVersions[r] || "";
    },
    setPreferenceVersion(r, i) {
      !r || !i || (this.preferenceVersions = {
        ...this.preferenceVersions || {},
        [r]: i
      });
    },
    async saveSettings(r) {
      const i = await qp("/settings/", r, this);
      if (r && typeof r == "object") {
        const f = { ...this.preferences || {} };
        for (const p of Object.keys(r))
          f[p] = { ...f[p] || {}, ...r[p] || {} };
        this.preferences = f;
      }
      return i;
    }
  }
}), Ms = (r) => r && typeof r == "object" && !Array.isArray(r), Us = (r, ...i) => {
  if (!i.length) return r;
  const f = i.shift();
  if (Ms(r) && Ms(f))
    for (const p in f)
      Ms(f[p]) ? (r[p] || Object.assign(r, { [p]: {} }), Us(r[p], f[p])) : Object.assign(r, { [p]: f[p] });
  return Us(r, ...i);
}, tg = Us(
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
const ro = typeof window < "u", On = (r, i = !1) => i ? Symbol.for(r) : Symbol(r), eg = (r, i, f) => ng({ l: r, k: i, s: f }), ng = (r) => JSON.stringify(r).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), he = (r) => typeof r == "number" && isFinite(r), Bc = (r) => ua(r) === "[object Date]", io = (r) => ua(r) === "[object RegExp]", la = (r) => le(r) && Object.keys(r).length === 0, pe = Object.assign, rg = Object.create, Xt = (r = null) => rg(r);
let Wu;
const uo = () => Wu || (Wu = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : Xt()), ig = Object.prototype.hasOwnProperty;
function Je(r, i) {
  return ig.call(r, i);
}
function de(r, i) {
  const f = r[i];
  return Je(r, i) ? f : void 0;
}
function Yc(r) {
  return Je(Object.prototype, r);
}
const ae = Array.isArray, te = (r) => typeof r == "function", _t = (r) => typeof r == "string", se = (r) => typeof r == "boolean", Yt = (r) => r !== null && typeof r == "object", og = (r) => Yt(r) && te(r.then) && te(r.catch), Gc = Object.prototype.toString, ua = (r) => Gc.call(r), le = (r) => ua(r) === "[object Object]", qc = (r) => r == null ? "" : ae(r) || le(r) && r.toString === Gc ? JSON.stringify(r, null, 2) : String(r);
function ca(r, i = "") {
  return r.reduce((f, p, b) => b === 0 ? f + p : f + i + p, "");
}
function sg(r, i) {
  typeof console < "u" && (console.warn("[intlify] " + r), i && console.warn(i.stack));
}
function co(r) {
  return r.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function ag(r) {
  return r.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const Wc = /^javascript:/i, lg = /^data:/i, ug = /^(?:href|xlink:href|src|data|action|formaction)$/i, cg = /^use$/i, fg = /^(?:href|xlink:href)$/i, Hc = /&#(?:x([0-9a-f]+)|(\d+));?/gi, dg = /&(?:Tab|NewLine);/g, hg = /&colon;?/gi, pg = /[\u0000-\u0020\u007f-\u009f]/g, gg = /^on\w/i, mg = /^srcdoc$/i, bg = /^(?:base|animate|set|script|plaintext)$/i, vg = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, ks = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, Ts = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, Hi = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function Xc(r, i, f) {
  const p = i || f;
  if (!p)
    return r;
  const b = Number.parseInt(p, i ? 16 : 10);
  return b <= 127 ? String.fromCharCode(b) : r;
}
function Kc(r) {
  return r.replace(Hc, Xc).replace(dg, "").replace(hg, ":").replace(pg, "");
}
function yg(r) {
  return Wc.test(Kc(r));
}
function _g(r) {
  const i = /url\s*\(/gi;
  let f = "", p = 0, b;
  for (; (b = i.exec(r)) !== null; ) {
    const y = b.index, x = i.lastIndex - 1;
    let E = x + 1, N = 1, L = null;
    for (; E < r.length; E++) {
      const B = r[E];
      if (L) {
        B === L && (L = null);
        continue;
      }
      if (B === '"' || B === "'")
        L = B;
      else if (B === "(")
        N++;
      else if (B === ")" && (N--, N === 0))
        break;
    }
    if (N !== 0)
      break;
    const j = r.slice(x + 1, E).trim(), z = j.startsWith('"') && j.endsWith('"') || j.startsWith("'") && j.endsWith("'") ? j.slice(1, -1).trim() : j;
    f += r.slice(p, y), f += yg(z) ? "url(about:blank)" : r.slice(y, E + 1), p = E + 1;
  }
  return f + r.slice(p);
}
function Qc(r, i, f = "") {
  if (ug.test(r)) {
    const b = Kc(i);
    if (Wc.test(b) || lg.test(b) && fg.test(r) && cg.test(f))
      return "about:blank";
  }
  const p = r.toLowerCase() === "style" ? _g(i) : i;
  return ag(p);
}
function Zn(r) {
  return r.replace(/</g, "&lt;");
}
function wg(r, i, f, p, b) {
  let y = i;
  if (gg.test(i) ? (b.eventHandler = !0, y = `&#111;n${i.slice(2)}`) : mg.test(i) && (b.srcdoc = !0, y = `&#115;${i.slice(1)}`), f === void 0)
    return y;
  const x = p || "";
  return `${y}=${x}${Qc(i, f, r)}${x}`;
}
const cn = 0, Hu = 1, Xu = 2, Sg = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, xg = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, Cg = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, Eg = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, Mg = /^(?:foreignobject|desc|title)$/, kg = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, Zc = /^(?:mi|mo|mn|ms|mtext)$/, Tg = /^(?:text\/html|application\/xhtml\+xml)$/i;
function Vs(r) {
  return r.replace(/[A-Z]+/g, (i) => i.toLowerCase());
}
function Ng(r, i) {
  return !!r && r.namespace !== cn && (!r.integration || Zc.test(r.name) && (i === "mglyph" || i === "malignmark")) && !(r.name === "annotation-xml" && i === "svg");
}
function Ag(r, i) {
  return xg.test(r) || r === "font" && (i.has("color") || i.has("face") || i.has("size"));
}
function fa(r, i, f) {
  let p = "";
  for (let b = r.length - 1; b >= i; b--) {
    const y = r[b];
    y.namespace === cn && y.name === "form" ? f[y.part] = Zn(f[y.part]) : p += `</${y.name}>`;
  }
  return r.length = i, p;
}
function Jc(r, i) {
  let f = r.length;
  for (; f > 0 && r[f - 1].namespace !== cn && !r[f - 1].integration; )
    f--;
  return fa(r, f, i);
}
function Pg(r, i, f, p, b, y) {
  const x = i.length + 1;
  let E = "";
  const N = r[r.length - 1];
  if (Ng(N, f)) {
    if (!Ag(f, p)) {
      const L = N.namespace === Xu && f === "annotation-xml" ? Qc("encoding", p.get("encoding") || "").replace(Hc, Xc) : "";
      if (L.includes("&")) {
        y.encoding = !0;
        return;
      }
      return b || r.push({
        name: f,
        namespace: N.namespace,
        integration: N.namespace === Hu ? Mg.test(f) : Zc.test(f) || Tg.test(L),
        part: x
      }), E;
    }
    E = Jc(r, i);
  }
  if (Cg.test(f))
    for (let L = r.length - 1; L >= 0; L--) {
      const j = r[L];
      if (j.namespace === cn ? Eg.test(j.name) : j.integration)
        break;
      if (j.namespace === cn && j.name === "p") {
        E += fa(r, L, i);
        break;
      }
    }
  if (!kg.test(f))
    return f === "svg" || f === "math" ? b || r.push({
      name: f,
      namespace: f === "svg" ? Hu : Xu,
      integration: !1,
      part: x
    }) : Sg.test(f) || r.push({ name: f, namespace: cn, integration: !1, part: x }), E;
}
function Lg(r, i, f) {
  let p = "";
  (f === "p" || f === "br") && (p = Jc(r, i));
  let b = r.length - 1;
  for (; b >= 0 && r[b].namespace !== cn && r[b].name !== f; )
    b--;
  if (!(b >= 0 && r[b].namespace !== cn)) for (; b >= 0 && !(r[b].namespace === cn && r[b].name === f); )
    b--;
  return b < 0 ? f === "br" || f === "p" ? p : void 0 : (p += fa(r, b + 1, i), r.length = b, p);
}
function tf(r, i, f) {
  ks.lastIndex = i;
  const p = ks.exec(r);
  if (!p)
    return;
  const [, b, y] = p;
  let x = p[0];
  const E = /* @__PURE__ */ new Map();
  let N;
  for (Ts.lastIndex = ks.lastIndex; N = Ts.exec(r); ) {
    const [L, j, z, B, q, J, et, K] = N;
    if (z) {
      const U = Ts.lastIndex;
      return [
        b ? r.slice(i, U) : x + L,
        y,
        U,
        !b && j.endsWith("/"),
        E
      ];
    }
    if (q && !et)
      break;
    if (!b) {
      const U = q ? J : K, D = Vs(B);
      E.has(D) || E.set(D, U || ""), x += j + wg(y, B, U, q, f);
    }
  }
  return [x, y, -1, !1, E];
}
function Fg(r, i, f) {
  for (let p = r.indexOf("</", i); p !== -1; p = r.indexOf("</", p + 2)) {
    const b = tf(r, p, {});
    if (b && b[1].toLowerCase() === f.toLowerCase())
      return b[2] === -1 ? -1 : p;
  }
  return -1;
}
function Og(r) {
  const i = {}, f = [], p = [];
  let b = 0, y;
  for (; (y = r.indexOf("<", b)) !== -1; ) {
    f.push(r.slice(b, y)), b = y + 1;
    const x = tf(r, y, i);
    if (x) {
      const [E, N, L, j, z] = x;
      if (L === -1) {
        i.unclosed = !0, f.push(Zn(r.slice(y))), b = r.length;
        break;
      }
      if (b = L, E[1] === "/") {
        const B = Lg(p, f, Vs(N));
        B === void 0 ? i.closed = !0 : (B && (i.closed = !0), f.push(B + E));
      } else if (bg.test(N))
        i.element = !0, f.push(Zn(E));
      else {
        let B = "", q = E, J = j;
        if (vg.test(N)) {
          const K = Fg(r, L, N);
          if (K === -1) {
            i.unclosed = !0, f.push(Zn(E));
            continue;
          }
          B = Zn(r.slice(L, K)), b = K, j && (i.selfClosing = !0, q = E.replace(/\/+>$/, ">"), J = !1);
        }
        const et = Pg(p, f, Vs(N), z, J, i);
        et === void 0 ? (i.closed = !0, f.push(Zn(E) + B)) : f.push(et, q + B);
      }
      continue;
    }
    if (Hi.lastIndex = y, Hi.test(r)) {
      f.push(r.slice(y, Hi.lastIndex)), b = Hi.lastIndex;
      continue;
    }
    r.startsWith("<!--", y) && (i.unclosed = !0), f.push("&lt;");
  }
  f.push(r.slice(b));
  for (let x = p.length - 1; x >= 0; x--) {
    const E = p[x];
    i.closed = !0, E.namespace === cn && E.name === "form" ? f[E.part] = Zn(f[E.part]) : f.push(`</${E.name}>`);
  }
  return f.join("");
}
const Ku = (r) => !Yt(r) || ae(r);
function to(r, i) {
  if (Ku(r) || Ku(i) || i === Object.prototype)
    throw new Error("Invalid value");
  const f = [{ src: r, des: i }];
  for (; f.length; ) {
    const { src: p, des: b } = f.pop();
    Object.keys(p).forEach((y) => {
      if (y === "__proto__")
        return;
      const x = p[y];
      if (ae(x)) {
        const E = [];
        E.length = x.length, b[y] = E, f.push({ src: x, des: E });
      } else Yt(x) ? ((!Yt(b[y]) || ae(b[y])) && (b[y] = Xt()), f.push({ src: x, des: b[y] })) : b[y] = x;
    });
  }
}
/*!
  * message-compiler v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function Rg(r, i, f) {
  return { line: r, column: i, offset: f };
}
function $s(r, i, f) {
  return { start: r, end: i };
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
}, Ig = 17;
function fo(r, i, f = {}) {
  const { domain: p, messages: b, args: y } = f, x = r, E = new SyntaxError(String(x));
  return E.code = r, i && (E.location = i), E.domain = p, E;
}
function zg(r) {
  throw r;
}
const bn = " ", Dg = "\r", ke = `
`, jg = "\u2028", Ug = "\u2029";
function Vg(r) {
  const i = r;
  let f = 0, p = 1, b = 1, y = 0;
  const x = (it) => i[it] === Dg && i[it + 1] === ke, E = (it) => i[it] === ke, N = (it) => i[it] === Ug, L = (it) => i[it] === jg, j = (it) => x(it) || E(it) || N(it) || L(it), z = () => f, B = () => p, q = () => b, J = () => y, et = (it) => x(it) || N(it) || L(it) ? ke : i[it], K = () => et(f), U = () => et(f + y);
  function D() {
    return y = 0, j(f) && (p++, b = 0), x(f) && f++, f++, b++, i[f];
  }
  function lt() {
    return x(f + y) && y++, y++, i[f + y];
  }
  function tt() {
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
    peekOffset: J,
    charAt: et,
    currentChar: K,
    currentPeek: U,
    next: D,
    peek: lt,
    reset: tt,
    resetPeek: dt,
    skipToPeek: ht
  };
}
const vn = void 0, Qu = "	", Zu = "'", $g = "tokenizer";
function Bg(r, i = {}) {
  const f = i.location !== !1, p = Vg(r), b = () => p.index(), y = () => Rg(p.line(), p.column(), p.index()), x = y(), E = b(), N = {
    currentType: 13,
    offset: E,
    startLoc: x,
    endLoc: x,
    lastType: 13,
    lastOffset: E,
    lastStartLoc: x,
    lastEndLoc: x,
    braceNest: 0,
    inLinked: !1,
    text: ""
  }, L = () => N, { onError: j } = i;
  function z(P, A, Y, ...vt) {
    const Ot = L();
    if (A.column += Y, A.offset += Y, j) {
      const Zt = f ? $s(Ot.startLoc, A) : null, ce = fo(P, Zt, {
        domain: $g,
        args: vt
      });
      j(ce);
    }
  }
  function B(P, A, Y) {
    P.endLoc = y(), P.currentType = A;
    const vt = { type: A };
    return f && (vt.loc = $s(P.startLoc, P.endLoc)), Y != null && (vt.value = Y), vt;
  }
  const q = (P) => B(
    P,
    13
    /* TokenTypes.EOF */
  );
  function J(P, A) {
    return P.currentChar() === A ? (P.next(), A) : (z(Ht.EXPECTED_TOKEN, y(), 0, A), "");
  }
  function et(P) {
    let A = "";
    for (; P.currentPeek() === bn || P.currentPeek() === ke; )
      A += P.currentPeek(), P.peek();
    return A;
  }
  function K(P) {
    const A = et(P);
    return P.skipToPeek(), A;
  }
  function U(P) {
    if (P === vn)
      return !1;
    const A = P.charCodeAt(0);
    return A >= 97 && A <= 122 || // a-z
    A >= 65 && A <= 90 || // A-Z
    A === 95;
  }
  function D(P) {
    if (P === vn)
      return !1;
    const A = P.charCodeAt(0);
    return A >= 48 && A <= 57;
  }
  function lt(P, A) {
    const { currentType: Y } = A;
    if (Y !== 2)
      return !1;
    et(P);
    const vt = U(P.currentPeek());
    return P.resetPeek(), vt;
  }
  function tt(P, A) {
    const { currentType: Y } = A;
    if (Y !== 2)
      return !1;
    et(P);
    const vt = P.currentPeek() === "-" ? P.peek() : P.currentPeek(), Ot = D(vt);
    return P.resetPeek(), Ot;
  }
  function dt(P, A) {
    const { currentType: Y } = A;
    if (Y !== 2)
      return !1;
    et(P);
    const vt = P.currentPeek() === Zu;
    return P.resetPeek(), vt;
  }
  function ht(P, A) {
    const { currentType: Y } = A;
    if (Y !== 7)
      return !1;
    et(P);
    const vt = P.currentPeek() === ".";
    return P.resetPeek(), vt;
  }
  function it(P, A) {
    const { currentType: Y } = A;
    if (Y !== 8)
      return !1;
    et(P);
    const vt = U(P.currentPeek());
    return P.resetPeek(), vt;
  }
  function Pt(P, A) {
    const { currentType: Y } = A;
    if (!(Y === 7 || Y === 11))
      return !1;
    et(P);
    const vt = P.currentPeek() === ":";
    return P.resetPeek(), vt;
  }
  function Vt(P, A) {
    const { currentType: Y } = A;
    if (Y !== 9)
      return !1;
    const Ot = (() => {
      for (; P.currentPeek() === ke; )
        P.peek();
      const Zt = P.currentPeek();
      return Zt === "{" ? U(P.peek()) : Zt === "@" || Zt === "|" || Zt === ":" || Zt === "." || Zt === bn || !Zt ? !1 : Dt(P, !1);
    })();
    return P.resetPeek(), Ot;
  }
  function zt(P) {
    et(P);
    const A = P.currentPeek() === "|";
    return P.resetPeek(), A;
  }
  function Dt(P, A = !0) {
    let Y = !1, vt = P.currentPeek();
    for (; vt === bn || vt === ke; )
      Y = !0, P.peek(), vt = P.currentPeek();
    let Ot = !0;
    return vt === "{" || vt === "@" || !vt ? Ot = Y : vt === "|" && (Ot = !Y), A && P.resetPeek(), Ot;
  }
  function Bt(P, A) {
    const Y = P.currentChar();
    return Y === vn ? vn : A(Y) ? (P.next(), Y) : null;
  }
  function ge(P) {
    const A = P.charCodeAt(0);
    return A >= 97 && A <= 122 || // a-z
    A >= 65 && A <= 90 || // A-Z
    A >= 48 && A <= 57 || // 0-9
    A === 95 || // _
    A === 36;
  }
  function Ne(P) {
    return Bt(P, ge);
  }
  function xe(P) {
    const A = P.charCodeAt(0);
    return A >= 97 && A <= 122 || // a-z
    A >= 65 && A <= 90 || // A-Z
    A >= 48 && A <= 57 || // 0-9
    A === 95 || // _
    A === 36 || // $
    A === 45;
  }
  function Kt(P) {
    return Bt(P, xe);
  }
  function wt(P) {
    const A = P.charCodeAt(0);
    return A >= 48 && A <= 57;
  }
  function xt(P) {
    return Bt(P, wt);
  }
  function Ut(P) {
    const A = P.charCodeAt(0);
    return A >= 48 && A <= 57 || // 0-9
    A >= 65 && A <= 70 || // A-F
    A >= 97 && A <= 102;
  }
  function Et(P) {
    return Bt(P, Ut);
  }
  function pt(P) {
    let A = "", Y = "";
    for (; A = xt(P); )
      Y += A;
    return Y;
  }
  function jt(P) {
    let A = "";
    for (; ; ) {
      const Y = P.currentChar();
      if (Y === "\\") {
        const vt = P.peek();
        vt === "{" || vt === "}" || vt === "@" || vt === "|" || vt === "\\" ? (A += Y + vt, P.next(), P.next()) : (P.resetPeek(), A += Y, P.next());
      } else {
        if (Y === "{" || Y === "}" || Y === "@" || Y === "|" || !Y)
          break;
        if (Y === bn || Y === ke)
          if (Dt(P)) {
            let vt = Y;
            do
              A += vt, P.next(), vt = P.currentChar();
            while (vt === bn || vt === ke);
          } else {
            if (zt(P))
              break;
            A += Y, P.next();
          }
        else
          A += Y, P.next();
      }
    }
    return A;
  }
  function ne(P) {
    K(P);
    let A = "", Y = "";
    for (; A = Kt(P); )
      Y += A;
    const vt = P.currentChar();
    if (vt && vt !== "}" && vt !== vn && vt !== bn && vt !== ke && vt !== "　") {
      const Ot = en(P);
      return z(Ht.INVALID_TOKEN_IN_PLACEHOLDER, y(), 0, Y + Ot), Y + Ot;
    }
    return P.currentChar() === vn && z(Ht.UNTERMINATED_CLOSING_BRACE, y(), 0), Y;
  }
  function ve(P) {
    K(P);
    let A = "";
    return P.currentChar() === "-" ? (P.next(), A += `-${pt(P)}`) : A += pt(P), P.currentChar() === vn && z(Ht.UNTERMINATED_CLOSING_BRACE, y(), 0), A;
  }
  function Fe(P) {
    return P !== Zu && P !== ke;
  }
  function zn(P) {
    K(P), J(P, "'");
    let A = "", Y = "";
    for (; A = Bt(P, Fe); )
      A === "\\" ? Y += fn(P) : Y += A;
    const vt = P.currentChar();
    return vt === ke || vt === vn ? (z(Ht.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, y(), 0), vt === ke && (P.next(), J(P, "'")), Y) : (J(P, "'"), Y);
  }
  function fn(P) {
    const A = P.currentChar();
    switch (A) {
      case "\\":
      case "'":
        return P.next(), `\\${A}`;
      case "u":
        return Ce(P, A, 4);
      case "U":
        return Ce(P, A, 6);
      default:
        return z(Ht.UNKNOWN_ESCAPE_SEQUENCE, y(), 0, A), "";
    }
  }
  function Ce(P, A, Y) {
    J(P, A);
    let vt = "";
    for (let Ot = 0; Ot < Y; Ot++) {
      const Zt = Et(P);
      if (!Zt) {
        z(Ht.INVALID_UNICODE_ESCAPE_SEQUENCE, y(), 0, `\\${A}${vt}${P.currentChar()}`);
        break;
      }
      vt += Zt;
    }
    return `\\${A}${vt}`;
  }
  function dn(P) {
    return P !== "{" && P !== "}" && P !== bn && P !== ke;
  }
  function en(P) {
    K(P);
    let A = "", Y = "";
    for (; A = Bt(P, dn); )
      Y += A;
    return Y;
  }
  function nn(P) {
    let A = "", Y = "";
    for (; A = Ne(P); )
      Y += A;
    return Y;
  }
  function Lt(P) {
    return !(P === "{" || P === "@" || P === "|" || P === "(" || P === ")" || P === bn || P === Qu || P === ke);
  }
  function Be(P) {
    for (; P.currentChar() === Qu; )
      P.next();
    let A = "", Y;
    for (; (Y = P.currentChar()) && Lt(Y); )
      A += Y, P.next();
    return A;
  }
  function rn(P) {
    K(P);
    const A = J(
      P,
      "|"
      /* TokenChars.Pipe */
    );
    return K(P), A;
  }
  function ct(P, A) {
    let Y = null;
    switch (P.currentChar()) {
      case "{":
        return A.braceNest >= 1 && z(Ht.NOT_ALLOW_NEST_PLACEHOLDER, y(), 0), P.next(), Y = B(
          A,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), K(P), A.braceNest++, Y;
      case "}":
        return A.braceNest > 0 && A.currentType === 2 && z(Ht.EMPTY_PLACEHOLDER, y(), 0), P.next(), Y = B(
          A,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), A.braceNest--, A.braceNest > 0 && K(P), A.inLinked && A.braceNest === 0 && (A.inLinked = !1), Y;
      case "@":
        return A.braceNest > 0 && z(Ht.UNTERMINATED_CLOSING_BRACE, y(), 0), Y = at(P, A) || q(A), A.braceNest = 0, Y;
      default: {
        let Ot = !0, Zt = !0, ce = !0;
        if (zt(P))
          return A.braceNest > 0 && z(Ht.UNTERMINATED_CLOSING_BRACE, y(), 0), Y = B(A, 1, rn(P)), A.braceNest = 0, A.inLinked = !1, Y;
        if (A.braceNest > 0 && (A.currentType === 4 || A.currentType === 5 || A.currentType === 6))
          return z(Ht.UNTERMINATED_CLOSING_BRACE, y(), 0), A.braceNest = 0, Tt(P, A);
        if (Ot = lt(P, A))
          return Y = B(A, 4, ne(P)), K(P), Y;
        if (Zt = tt(P, A))
          return Y = B(A, 5, ve(P)), K(P), Y;
        if (ce = dt(P, A))
          return Y = B(A, 6, zn(P)), K(P), Y;
        if (!Ot && !Zt && !ce)
          return Y = B(A, 12, en(P)), z(Ht.INVALID_TOKEN_IN_PLACEHOLDER, y(), 0, Y.value), K(P), Y;
        break;
      }
    }
    return Y;
  }
  function at(P, A) {
    const { currentType: Y } = A;
    let vt = null;
    const Ot = P.currentChar();
    switch ((Y === 7 || Y === 8 || Y === 11 || Y === 9) && (Ot === ke || Ot === bn) && z(Ht.INVALID_LINKED_FORMAT, y(), 0), Ot) {
      case "@":
        return P.next(), vt = B(
          A,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), A.inLinked = !0, vt;
      case ".":
        return K(P), P.next(), B(
          A,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return K(P), P.next(), B(
          A,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return zt(P) ? (vt = B(A, 1, rn(P)), A.braceNest = 0, A.inLinked = !1, vt) : ht(P, A) || Pt(P, A) ? (K(P), at(P, A)) : it(P, A) ? (K(P), B(A, 11, nn(P))) : Vt(P, A) ? (K(P), Ot === "{" ? ct(P, A) || vt : B(A, 10, Be(P))) : (Y === 7 && z(Ht.INVALID_LINKED_FORMAT, y(), 0), A.braceNest = 0, A.inLinked = !1, Tt(P, A));
    }
  }
  function Tt(P, A) {
    let Y = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (A.braceNest > 0)
      return ct(P, A) || q(A);
    if (A.inLinked)
      return at(P, A) || q(A);
    switch (P.currentChar()) {
      case "{":
        return ct(P, A) || q(A);
      case "}":
        return z(Ht.UNBALANCED_CLOSING_BRACE, y(), 0), P.next(), B(
          A,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return at(P, A) || q(A);
      default: {
        if (zt(P))
          return Y = B(A, 1, rn(P)), A.braceNest = 0, A.inLinked = !1, Y;
        if (Dt(P))
          return B(A, 0, jt(P));
        break;
      }
    }
    return Y;
  }
  function Ft() {
    const { currentType: P, offset: A, startLoc: Y, endLoc: vt } = N;
    return N.lastType = P, N.lastOffset = A, N.lastStartLoc = Y, N.lastEndLoc = vt, N.offset = b(), N.startLoc = y(), p.currentChar() === vn ? B(
      N,
      13
      /* TokenTypes.EOF */
    ) : Tt(p, N);
  }
  return {
    nextToken: Ft,
    currentOffset: b,
    currentPosition: y,
    context: L
  };
}
const Yg = "parser", Gg = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, qg = /\\([\\@{}|])/g;
function Wg(r, i) {
  return i;
}
function Hg(r, i, f) {
  switch (r) {
    case "\\\\":
      return "\\";
    // eslint-disable-next-line no-useless-escape
    case "\\'":
      return "'";
    default: {
      const p = parseInt(i || f, 16);
      return p <= 55295 || p >= 57344 ? String.fromCodePoint(p) : "�";
    }
  }
}
function Xg(r = {}) {
  const i = r.location !== !1, { onError: f } = r;
  function p(U, D, lt, tt, ...dt) {
    const ht = U.currentPosition();
    if (ht.offset += tt, ht.column += tt, f) {
      const it = i ? $s(lt, ht) : null, Pt = fo(D, it, {
        domain: Yg,
        args: dt
      });
      f(Pt);
    }
  }
  function b(U, D, lt) {
    const tt = { type: U };
    return i && (tt.start = D, tt.end = D, tt.loc = { start: lt, end: lt }), tt;
  }
  function y(U, D, lt, tt) {
    i && (U.end = D, U.loc && (U.loc.end = lt));
  }
  function x(U, D) {
    const lt = U.context(), tt = b(3, lt.offset, lt.startLoc);
    return tt.value = D.replace(qg, Wg), y(tt, U.currentOffset(), U.currentPosition()), tt;
  }
  function E(U, D) {
    const lt = U.context(), { lastOffset: tt, lastStartLoc: dt } = lt, ht = b(5, tt, dt);
    return ht.index = parseInt(D, 10), U.nextToken(), y(ht, U.currentOffset(), U.currentPosition()), ht;
  }
  function N(U, D) {
    const lt = U.context(), { lastOffset: tt, lastStartLoc: dt } = lt, ht = b(4, tt, dt);
    return ht.key = D, U.nextToken(), y(ht, U.currentOffset(), U.currentPosition()), ht;
  }
  function L(U, D) {
    const lt = U.context(), { lastOffset: tt, lastStartLoc: dt } = lt, ht = b(9, tt, dt);
    return ht.value = D.replace(Gg, Hg), U.nextToken(), y(ht, U.currentOffset(), U.currentPosition()), ht;
  }
  function j(U) {
    const D = U.nextToken(), lt = U.context(), { lastOffset: tt, lastStartLoc: dt } = lt, ht = b(8, tt, dt);
    return D.type !== 11 ? (p(U, Ht.UNEXPECTED_EMPTY_LINKED_MODIFIER, lt.lastStartLoc, 0), ht.value = "", y(ht, tt, dt), {
      nextConsumeToken: D,
      node: ht
    }) : (D.value == null && p(U, Ht.UNEXPECTED_LEXICAL_ANALYSIS, lt.lastStartLoc, 0, un(D)), ht.value = D.value || "", y(ht, U.currentOffset(), U.currentPosition()), {
      node: ht
    });
  }
  function z(U, D) {
    const lt = U.context(), tt = b(7, lt.offset, lt.startLoc);
    return tt.value = D, y(tt, U.currentOffset(), U.currentPosition()), tt;
  }
  function B(U) {
    const D = U.context(), lt = b(6, D.offset, D.startLoc);
    let tt = U.nextToken();
    if (tt.type === 8) {
      const dt = j(U);
      lt.modifier = dt.node, tt = dt.nextConsumeToken || U.nextToken();
    }
    switch (tt.type !== 9 && p(U, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(tt)), tt = U.nextToken(), tt.type === 2 && (tt = U.nextToken()), tt.type) {
      case 10:
        tt.value == null && p(U, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(tt)), lt.key = z(U, tt.value || "");
        break;
      case 4:
        tt.value == null && p(U, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(tt)), lt.key = N(U, tt.value || "");
        break;
      case 5:
        tt.value == null && p(U, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(tt)), lt.key = E(U, tt.value || "");
        break;
      case 6:
        tt.value == null && p(U, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(tt)), lt.key = L(U, tt.value || "");
        break;
      default: {
        p(U, Ht.UNEXPECTED_EMPTY_LINKED_KEY, D.lastStartLoc, 0);
        const dt = U.context(), ht = b(7, dt.offset, dt.startLoc);
        return ht.value = "", y(ht, dt.offset, dt.startLoc), lt.key = ht, y(lt, dt.offset, dt.startLoc), {
          nextConsumeToken: tt,
          node: lt
        };
      }
    }
    return y(lt, U.currentOffset(), U.currentPosition()), {
      node: lt
    };
  }
  function q(U) {
    const D = U.context(), lt = D.currentType === 1 ? U.currentOffset() : D.offset, tt = D.currentType === 1 ? D.endLoc : D.startLoc, dt = b(2, lt, tt);
    dt.items = [];
    let ht = null;
    do {
      const Vt = ht || U.nextToken();
      switch (ht = null, Vt.type) {
        case 0:
          Vt.value == null && p(U, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(Vt)), dt.items.push(x(U, Vt.value || ""));
          break;
        case 5:
          Vt.value == null && p(U, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(Vt)), dt.items.push(E(U, Vt.value || ""));
          break;
        case 4:
          Vt.value == null && p(U, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(Vt)), dt.items.push(N(U, Vt.value || ""));
          break;
        case 6:
          Vt.value == null && p(U, Ht.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, un(Vt)), dt.items.push(L(U, Vt.value || ""));
          break;
        case 7: {
          const zt = B(U);
          dt.items.push(zt.node), ht = zt.nextConsumeToken || null;
          break;
        }
      }
    } while (D.currentType !== 13 && D.currentType !== 1);
    const it = D.currentType === 1 ? D.lastOffset : U.currentOffset(), Pt = D.currentType === 1 ? D.lastEndLoc : U.currentPosition();
    return y(dt, it, Pt), dt;
  }
  function J(U, D, lt, tt) {
    const dt = U.context();
    let ht = tt.items.length === 0;
    const it = b(1, D, lt);
    it.cases = [], it.cases.push(tt);
    do {
      const Pt = q(U);
      ht || (ht = Pt.items.length === 0), it.cases.push(Pt);
    } while (dt.currentType !== 13);
    return ht && p(U, Ht.MUST_HAVE_MESSAGES_IN_PLURAL, lt, 0), y(it, U.currentOffset(), U.currentPosition()), it;
  }
  function et(U) {
    const D = U.context(), { offset: lt, startLoc: tt } = D, dt = q(U);
    return D.currentType === 13 ? dt : J(U, lt, tt, dt);
  }
  function K(U) {
    const D = Bg(U, pe({}, r)), lt = D.context(), tt = b(0, lt.offset, lt.startLoc);
    return i && tt.loc && (tt.loc.source = U), tt.body = et(D), r.onCacheKey && (tt.cacheKey = r.onCacheKey(U)), lt.currentType !== 13 && p(D, Ht.UNEXPECTED_LEXICAL_ANALYSIS, lt.lastStartLoc, 0, U[lt.offset] || ""), y(tt, D.currentOffset(), D.currentPosition()), tt;
  }
  return { parse: K };
}
function un(r) {
  if (r.type === 13)
    return "EOF";
  const i = (r.value || "").replace(/\r?\n/gu, "\\n");
  return i.length > 10 ? i.slice(0, 9) + "…" : i;
}
function Kg(r, i = {}) {
  const f = {
    ast: r,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => f, helper: (y) => (f.helpers.add(y), y) };
}
function Ju(r, i) {
  for (let f = 0; f < r.length; f++)
    da(r[f], i);
}
function da(r, i) {
  switch (r.type) {
    case 1:
      Ju(r.cases, i), i.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      Ju(r.items, i);
      break;
    case 6: {
      da(r.key, i), i.helper(
        "linked"
        /* HelperNameMap.LINKED */
      ), i.helper(
        "type"
        /* HelperNameMap.TYPE */
      );
      break;
    }
    case 5:
      i.helper(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      ), i.helper(
        "list"
        /* HelperNameMap.LIST */
      );
      break;
    case 4:
      i.helper(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      ), i.helper(
        "named"
        /* HelperNameMap.NAMED */
      );
      break;
  }
}
function Qg(r, i = {}) {
  const f = Kg(r);
  f.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), r.body && da(r.body, f);
  const p = f.context();
  r.helpers = Array.from(p.helpers);
}
function Zg(r) {
  const i = r.body;
  return i.type === 2 ? tc(i) : i.cases.forEach((f) => tc(f)), r;
}
function tc(r) {
  if (r.items.length === 1) {
    const i = r.items[0];
    (i.type === 3 || i.type === 9) && (r.static = i.value, delete i.value);
  } else {
    const i = [];
    for (let f = 0; f < r.items.length; f++) {
      const p = r.items[f];
      if (!(p.type === 3 || p.type === 9) || p.value == null)
        break;
      i.push(p.value);
    }
    if (i.length === r.items.length) {
      r.static = ca(i);
      for (let f = 0; f < r.items.length; f++) {
        const p = r.items[f];
        (p.type === 3 || p.type === 9) && delete p.value;
      }
    }
  }
}
function vr(r) {
  switch (r.t = r.type, r.type) {
    case 0: {
      const i = r;
      vr(i.body), i.b = i.body, delete i.body;
      break;
    }
    case 1: {
      const i = r, f = i.cases;
      for (let p = 0; p < f.length; p++)
        vr(f[p]);
      i.c = f, delete i.cases;
      break;
    }
    case 2: {
      const i = r, f = i.items;
      for (let p = 0; p < f.length; p++)
        vr(f[p]);
      i.i = f, delete i.items, i.static && (i.s = i.static, delete i.static);
      break;
    }
    case 3:
    case 9:
    case 8:
    case 7: {
      const i = r;
      i.value && (i.v = i.value, delete i.value);
      break;
    }
    case 6: {
      const i = r;
      vr(i.key), i.k = i.key, delete i.key, i.modifier && (vr(i.modifier), i.m = i.modifier, delete i.modifier);
      break;
    }
    case 5: {
      const i = r;
      i.i = i.index, delete i.index;
      break;
    }
    case 4: {
      const i = r;
      i.k = i.key, delete i.key;
      break;
    }
  }
  delete r.type;
}
function Jg(r, i) {
  const { filename: f, breakLineCode: p, needIndent: b } = i, y = i.location !== !1, x = {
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
  y && r.loc && (x.source = r.loc.source);
  const E = () => x;
  function N(et, K) {
    x.code += et;
  }
  function L(et, K = !0) {
    const U = K ? p : "";
    N(b ? U + "  ".repeat(et) : U);
  }
  function j(et = !0) {
    const K = ++x.indentLevel;
    et && L(K);
  }
  function z(et = !0) {
    const K = --x.indentLevel;
    et && L(K);
  }
  function B() {
    L(x.indentLevel);
  }
  return {
    context: E,
    push: N,
    indent: j,
    deindent: z,
    newline: B,
    helper: (et) => `_${et}`,
    needIndent: () => x.needIndent
  };
}
function t0(r, i) {
  const { helper: f } = r;
  r.push(`${f(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), _r(r, i.key), i.modifier ? (r.push(", "), _r(r, i.modifier), r.push(", _type")) : r.push(", undefined, _type"), r.push(")");
}
function e0(r, i) {
  const { helper: f, needIndent: p } = r;
  r.push(`${f(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), r.indent(p());
  const b = i.items.length;
  for (let y = 0; y < b && (_r(r, i.items[y]), y !== b - 1); y++)
    r.push(", ");
  r.deindent(p()), r.push("])");
}
function n0(r, i) {
  const { helper: f, needIndent: p } = r;
  if (i.cases.length > 1) {
    r.push(`${f(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), r.indent(p());
    const b = i.cases.length;
    for (let y = 0; y < b && (_r(r, i.cases[y]), y !== b - 1); y++)
      r.push(", ");
    r.deindent(p()), r.push("])");
  }
}
function r0(r, i) {
  i.body ? _r(r, i.body) : r.push("null");
}
function _r(r, i) {
  const { helper: f } = r;
  switch (i.type) {
    case 0:
      r0(r, i);
      break;
    case 1:
      n0(r, i);
      break;
    case 2:
      e0(r, i);
      break;
    case 6:
      t0(r, i);
      break;
    case 8:
      r.push(JSON.stringify(i.value), i);
      break;
    case 7:
      r.push(JSON.stringify(i.value), i);
      break;
    case 5:
      r.push(`${f(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${f(
        "list"
        /* HelperNameMap.LIST */
      )}(${i.index}))`, i);
      break;
    case 4:
      r.push(`${f(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${f(
        "named"
        /* HelperNameMap.NAMED */
      )}(${JSON.stringify(i.key)}))`, i);
      break;
    case 9:
      r.push(JSON.stringify(i.value), i);
      break;
    case 3:
      r.push(JSON.stringify(i.value), i);
      break;
  }
}
const i0 = (r, i = {}) => {
  const f = _t(i.mode) ? i.mode : "normal", p = _t(i.filename) ? i.filename : "message.intl";
  i.sourceMap;
  const b = i.breakLineCode != null ? i.breakLineCode : f === "arrow" ? ";" : `
`, y = i.needIndent ? i.needIndent : f !== "arrow", x = r.helpers || [], E = Jg(r, {
    filename: p,
    breakLineCode: b,
    needIndent: y
  });
  E.push(f === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), E.indent(y), x.length > 0 && (E.push(`const { ${ca(x.map((j) => `${j}: _${j}`), ", ")} } = ctx`), E.newline()), E.push("return "), _r(E, r), E.deindent(y), E.push("}"), delete r.helpers;
  const { code: N, map: L } = E.context();
  return {
    ast: r,
    code: N,
    map: L ? L.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function o0(r, i = {}) {
  const f = pe({}, i), p = !!f.jit, b = !!f.minify, y = f.optimize == null ? !0 : f.optimize, E = Xg(f).parse(r);
  return p ? (y && Zg(E), b && vr(E), { ast: E, code: "" }) : (Qg(E, f), i0(E, f));
}
/*!
  * core-base v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function s0() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (uo().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function rr(r) {
  return Yt(r) && ho(r) === 0 && (Je(r, "b") || Je(r, "body"));
}
const ef = ["b", "body"];
function nf(r) {
  return Rn(r, ef);
}
const rf = ["c", "cases"];
function a0(r) {
  return Rn(r, rf, []);
}
const of = ["s", "static"];
function sf(r) {
  return Rn(r, of);
}
const af = ["i", "items"];
function l0(r) {
  return Rn(r, af, []);
}
const lf = ["t", "type"];
function ho(r) {
  return Rn(r, lf);
}
const uf = ["v", "value"];
function Xi(r, i) {
  const f = Rn(r, uf);
  if (f != null)
    return f;
  throw $r(i);
}
const cf = ["m", "modifier"];
function u0(r) {
  return Rn(r, cf);
}
const ff = ["k", "key"];
function c0(r) {
  const i = Rn(r, ff);
  if (i)
    return i;
  throw $r(
    6
    /* NodeTypes.Linked */
  );
}
function Rn(r, i, f) {
  for (let p = 0; p < i.length; p++) {
    const b = i[p];
    if (Je(r, b) && r[b] != null)
      return r[b];
  }
  return f;
}
const df = [
  ...ef,
  ...rf,
  ...of,
  ...af,
  ...ff,
  ...cf,
  ...uf,
  ...lf,
  // the props that a message AST can have besides those for the evaluation: the locations of an AST
  // compiled with `location` (such as in development), and the key to cache the compiled message
  "start",
  "end",
  "loc",
  "cacheKey"
];
function $r(r) {
  return new Error(`unhandled node type: ${r}`);
}
function Ns(r) {
  return (f) => f0(f, r);
}
function f0(r, i) {
  const f = nf(i);
  if (f == null)
    throw $r(
      0
      /* NodeTypes.Resource */
    );
  if (ho(f) === 1) {
    const y = a0(f);
    return r.plural(y.reduce((x, E) => [
      ...x,
      ec(r, E)
    ], []));
  } else
    return ec(r, f);
}
function ec(r, i) {
  const f = sf(i);
  if (f != null)
    return r.type === "text" ? f : r.normalize([f]);
  {
    const p = l0(i).reduce((b, y) => [...b, Bs(r, y)], []);
    return r.normalize(p);
  }
}
function Bs(r, i) {
  const f = ho(i);
  switch (f) {
    case 3:
      return Xi(i, f);
    case 9:
      return Xi(i, f);
    case 4: {
      const p = i;
      if (Je(p, "k") && p.k)
        return r.interpolate(r.named(p.k));
      if (Je(p, "key") && p.key)
        return r.interpolate(r.named(p.key));
      throw $r(f);
    }
    case 5: {
      const p = i;
      if (Je(p, "i") && he(p.i))
        return r.interpolate(r.list(p.i));
      if (Je(p, "index") && he(p.index))
        return r.interpolate(r.list(p.index));
      throw $r(f);
    }
    case 6: {
      const p = i, b = u0(p), y = c0(p);
      return r.linked(Bs(r, y), b ? Bs(r, b) : void 0, r.type);
    }
    case 7:
      return Xi(i, f);
    case 8:
      return Xi(i, f);
    default:
      throw new Error(`unhandled node on format message part: ${f}`);
  }
}
const hf = /* @__PURE__ */ Symbol("__staticMessage");
let nc = Xt(), rc = /* @__PURE__ */ new Map(), As = /* @__PURE__ */ new Map(), ic = [], Ki = 0;
const d0 = 1e4, h0 = 256;
function oc(r, i) {
  const f = nf(i);
  if (f != null && ho(f) !== 1) {
    const p = sf(f);
    _t(p) && (r[hf] = p);
  }
  return r;
}
function p0(r, i = {}) {
  let f = !1;
  const p = i.onError || zg;
  return i.onError = (b) => {
    f = !0, p(b);
  }, { ...o0(r, i), detectError: f };
}
// @__NO_SIDE_EFFECTS__
function g0(r, i) {
  if (_t(r)) {
    se(i.warnHtmlMessage) && i.warnHtmlMessage;
    const f = i.key === r, b = (f ? As : rc).get(r);
    if (b)
      return b;
    const { ast: y, detectError: x } = p0(r, {
      ...i,
      location: !1,
      jit: !0
    }), E = Ns(y);
    if (!x) {
      const N = oc(E, y);
      if (!f)
        rc.set(r, N);
      else if (r.length <= h0) {
        const L = ic[Ki];
        L !== void 0 && As.delete(L), As.set(r, N), ic[Ki] = r, Ki = (Ki + 1) % d0;
      }
    }
    return E;
  } else {
    if (!rr(r))
      return (() => r);
    const f = r.cacheKey;
    if (f) {
      const p = nc[f];
      return p || (nc[f] = oc(Ns(r), r));
    } else
      return Ns(r);
  }
}
let Br = null;
function m0(r) {
  Br = r;
}
function b0(r, i, f) {
  Br && Br.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: r,
    version: i,
    meta: f
  });
}
const v0 = /* @__PURE__ */ y0("function:translate");
function y0(r) {
  return (i) => Br && Br.emit(r, i);
}
const _n = {
  INVALID_ARGUMENT: Ig,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, _0 = 24;
function wn(r) {
  return fo(r, null, void 0);
}
function ha(r, i) {
  return i.locale != null ? ac(i.locale) : ac(r.locale);
}
const sc = /* @__PURE__ */ new WeakMap();
function ac(r) {
  if (_t(r))
    return r;
  if (te(r)) {
    const i = r.resolvedOnce ? sc.get(r) : void 0;
    if (i != null)
      return i;
    if (r.constructor.name === "Function") {
      const f = r();
      if (og(f))
        throw wn(_n.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return r.resolvedOnce && sc.set(r, f), f;
    } else
      throw wn(_n.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw wn(_n.NOT_SUPPORT_LOCALE_TYPE);
}
function w0(r, i, f) {
  return [.../* @__PURE__ */ new Set([
    f,
    ...ae(i) ? i : Yt(i) ? Object.keys(i).filter((p) => p !== "default") : _t(i) ? [i] : [f]
  ])];
}
function S0(r, i, f) {
  const p = _t(f) ? f : oo, b = r;
  let y;
  Yt(i) ? (b.__localeChainObjectCache || (b.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), y = b.__localeChainObjectCache.get(i), y || (y = /* @__PURE__ */ new Map(), b.__localeChainObjectCache.set(i, y))) : (b.__localeChainCache || (b.__localeChainCache = /* @__PURE__ */ new Map()), y = b.__localeChainCache.get(i), y || (y = /* @__PURE__ */ new Map(), b.__localeChainCache.set(i, y)));
  const x = y.get(p);
  if (x)
    return x;
  const E = [];
  let N = [f];
  for (; ae(N); )
    N = lc(E, N, i);
  const L = ae(i) || !le(i) ? i : i.default ? i.default : null;
  return N = _t(L) ? [L] : L, ae(N) && lc(E, N, !1), y.set(p, E), E;
}
function lc(r, i, f) {
  let p = !0;
  for (let b = 0; b < i.length && se(p); b++) {
    const y = i[b];
    _t(y) && (p = x0(r, i[b], f));
  }
  return p;
}
function x0(r, i, f) {
  let p;
  const b = i.split("-");
  do {
    const y = b.join("-");
    p = C0(r, y, f), b.splice(-1, 1);
  } while (b.length && p === !0);
  return p;
}
function C0(r, i, f) {
  let p = !1;
  if (!r.includes(i) && (p = !0, i)) {
    p = i[i.length - 1] !== "!";
    const b = i.replace(/!/g, "");
    r.push(b), (ae(f) || le(f)) && f[b] && (p = f[b]);
  }
  return p;
}
const uc = /* @__PURE__ */ new Set(df), In = [];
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
const E0 = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function M0(r) {
  return E0.test(r);
}
function k0(r) {
  const i = r.charCodeAt(0), f = r.charCodeAt(r.length - 1);
  return i === f && (i === 34 || i === 39) ? r.slice(1, -1) : r;
}
function T0(r) {
  if (r == null)
    return "o";
  switch (r.charCodeAt(0)) {
    case 91:
    // [
    case 93:
    // ]
    case 46:
    // .
    case 34:
    // "
    case 39:
      return r;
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
function N0(r) {
  const i = r.trim();
  return r.charAt(0) === "0" && isNaN(parseInt(r)) ? !1 : M0(i) ? k0(i) : "*" + i;
}
function A0(r) {
  const i = [];
  let f = -1, p = 0, b = 0, y, x, E, N, L, j, z, B = 0;
  const q = [];
  q[
    0
    /* Actions.APPEND */
  ] = () => {
    x === void 0 ? x = E : x += E;
  }, q[
    1
    /* Actions.PUSH */
  ] = () => {
    x !== void 0 && (i.push(x), x = void 0);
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
      if (b = 0, x === void 0 || (x = N0(x), x === !1))
        return !1;
      q[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function J() {
    const et = r[f + 1];
    if (p === 5 && et === "'" || p === 6 && et === '"')
      return f++, E = "\\" + et, q[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; p !== null; ) {
    if (f++, y = r[f], y === "\\" && J())
      continue;
    if (N = T0(y), z = In[p], L = z[N] || z.l || 8, L === 8)
      return;
    const et = p;
    if (p = L[0], p === 3 && et !== 3 && (B = f), L[1] !== void 0 && (j = q[L[1]], j)) {
      if (E = y, j() === !1)
        return;
      L[1] === 1 && et === 3 && (i[i.length - 1] = r.slice(B, f));
    }
    if (p === 7)
      return i;
  }
}
const Ps = /* @__PURE__ */ new Map(), P0 = 1e4, L0 = 1e3, cc = [];
let Qi = 0;
function F0(r, i) {
  return Yt(r) ? de(r, i) : null;
}
function O0(r, i) {
  if (!Yt(r))
    return null;
  let f = Ps.get(i);
  if (!f) {
    const N = A0(i);
    if (N && (f = { keys: N, ast: N.some((L) => uc.has(L)) }, i.length <= L0)) {
      const L = cc[Qi];
      L !== void 0 && Ps.delete(L), Ps.set(i, f), cc[Qi] = i, Qi = (Qi + 1) % P0;
    }
  }
  if (!f)
    return null;
  const { keys: p, ast: b } = f, y = p.length;
  let x = r, E = 0;
  for (; E < y; ) {
    const N = p[E];
    if (b && uc.has(N) && rr(x) || !Yt(x))
      return null;
    const L = de(x, N);
    if (L === void 0 || te(x))
      return null;
    x = L, E++;
  }
  return x;
}
const R0 = "11.4.27", po = -1, oo = "en-US", so = "", fc = (r) => `${r.charAt(0).toLocaleUpperCase()}${r.substr(1)}`;
function I0() {
  return {
    upper: (r, i) => i === "text" && _t(r) ? r.toUpperCase() : i === "vnode" && Yt(r) && "__v_isVNode" in r ? r.children.toUpperCase() : r,
    lower: (r, i) => i === "text" && _t(r) ? r.toLowerCase() : i === "vnode" && Yt(r) && "__v_isVNode" in r ? r.children.toLowerCase() : r,
    capitalize: (r, i) => i === "text" && _t(r) ? fc(r) : i === "vnode" && Yt(r) && "__v_isVNode" in r ? fc(r.children) : r
  };
}
let pf;
function z0(r) {
  pf = r;
}
let gf;
function D0(r) {
  gf = r;
}
let mf;
function j0(r) {
  mf = r;
}
let bf = null;
const U0 = /* @__NO_SIDE_EFFECTS__ */ (r) => {
  bf = r;
}, V0 = /* @__NO_SIDE_EFFECTS__ */ () => bf;
let vf = null;
const dc = (r) => {
  vf = r;
}, $0 = () => vf;
let hc = 0;
function B0(r = {}) {
  const i = te(r.onWarn) ? r.onWarn : sg, f = _t(r.version) ? r.version : R0, p = _t(r.locale) || te(r.locale) ? r.locale : oo, b = te(p) ? oo : p, y = ae(r.fallbackLocale) || le(r.fallbackLocale) || _t(r.fallbackLocale) || r.fallbackLocale === !1 ? r.fallbackLocale : b, x = le(r.messages) ? r.messages : Ls(b), E = le(r.datetimeFormats) ? r.datetimeFormats : Ls(b), N = le(r.numberFormats) ? r.numberFormats : Ls(b), L = pe(Xt(), r.modifiers, I0()), j = r.pluralRules || Xt(), z = te(r.missing) ? r.missing : null, B = se(r.missingWarn) || io(r.missingWarn) ? r.missingWarn : !0, q = se(r.fallbackWarn) || io(r.fallbackWarn) ? r.fallbackWarn : !0, J = !!r.fallbackFormat, et = !!r.unresolving, K = te(r.postTranslation) ? r.postTranslation : null, U = le(r.processor) ? r.processor : null, D = se(r.warnHtmlMessage) ? r.warnHtmlMessage : !0, lt = !!r.escapeParameter, tt = te(r.messageCompiler) ? r.messageCompiler : pf, dt = te(r.messageResolver) ? r.messageResolver : gf || F0, ht = te(r.localeFallbacker) ? r.localeFallbacker : mf || w0, it = Yt(r.fallbackContext) ? r.fallbackContext : void 0, Pt = r, Vt = Yt(Pt.__datetimeFormatters) ? Pt.__datetimeFormatters : /* @__PURE__ */ new Map(), zt = Yt(Pt.__numberFormatters) ? Pt.__numberFormatters : /* @__PURE__ */ new Map(), Dt = Yt(Pt.__meta) ? Pt.__meta : {};
  hc++;
  const Bt = {
    version: f,
    cid: hc,
    locale: p,
    fallbackLocale: y,
    messages: x,
    modifiers: L,
    pluralRules: j,
    missing: z,
    missingWarn: B,
    fallbackWarn: q,
    fallbackFormat: J,
    unresolving: et,
    postTranslation: K,
    processor: U,
    warnHtmlMessage: D,
    escapeParameter: lt,
    messageCompiler: tt,
    messageResolver: dt,
    localeFallbacker: ht,
    fallbackContext: it,
    onWarn: i,
    __meta: Dt
  };
  return Bt.datetimeFormats = E, Bt.numberFormats = N, Bt.__datetimeFormatters = Vt, Bt.__numberFormatters = zt, __INTLIFY_PROD_DEVTOOLS__ && b0(Bt, f, Dt), Bt;
}
const Ls = (r) => ({ [r]: Xt() });
function yf(r, i, f, p, b) {
  const { missing: y, onWarn: x } = r;
  if (y !== null) {
    const E = y(r, f, i, b);
    return _t(E) ? E : i;
  } else
    return i;
}
function pc(r, i) {
  var p, b;
  const f = r;
  Yt(i) ? (p = f.__localeChainObjectCache) == null || p.delete(i) : (b = f.__localeChainCache) == null || b.delete(i);
}
function Zi(r, i, f) {
  pc(r, f), r.fallbackContext && pc(r.fallbackContext, f), r.localeFallbacker(r, f, i);
}
function Y0(r, i) {
  return r === i ? !1 : r.split("-")[0] === i.split("-")[0];
}
function G0(r, i) {
  const f = i.indexOf(r);
  if (f === -1)
    return !1;
  for (let p = f + 1; p < i.length; p++)
    if (Y0(r, i[p]))
      return !0;
  return !1;
}
function _f(r, i, f, p, b, y, x) {
  const { fallbackLocale: E, localeFallbacker: N, onWarn: L } = r, j = N(
    r,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    E,
    f
  );
  for (let z = 0; z < j.length; z++) {
    const B = j[z], q = de(de(p, B) || {}, i);
    if (le(q) && _t(B))
      return B;
    yf(r, i, B, b, x);
  }
  return null;
}
function wf(r, i, f) {
  let p = `${r}__${i}`;
  return le(f) && !la(f) && (p = `${p}__${JSON.stringify(f)}`), p;
}
function Sf(r, i, f) {
  for (const p in f) {
    const b = `${i}__${p}`;
    for (const y of r.keys())
      (y === b || y.startsWith(`${b}__`)) && r.delete(y);
  }
}
function xf(r, i, f, p) {
  const [, b, y, x] = r;
  let E = f;
  return _t(b) ? i.key = b : le(b) && Object.keys(b).forEach((N) => {
    p.includes(N) ? E[N] = b[N] : i[N] = b[N];
  }), _t(y) ? i.locale = y : le(y) && (E = y), le(x) && (E = x), E;
}
function gc(r, ...i) {
  const { datetimeFormats: f, unresolving: p, onWarn: b } = r, { __datetimeFormatters: y } = r;
  if (!_t(i[0]) && !Bc(i[0]) && !he(i[0]))
    return so;
  const [x, E, N, L] = Ys(...i), j = se(N.missingWarn) ? N.missingWarn : r.missingWarn, z = se(N.fallbackWarn) ? N.fallbackWarn : r.fallbackWarn, B = !!N.part, q = ha(r, N);
  if (!_t(x) || x === "") {
    const D = new Intl.DateTimeFormat(q.replace(/!/g, ""), L);
    return B ? D.formatToParts(E) : D.format(E);
  }
  const J = _f(r, x, q, f, j, z, "datetime format");
  if (!_t(J))
    return p ? po : x;
  const et = f[J][x], K = wf(J, x, L);
  let U = y.get(K);
  return U || (U = new Intl.DateTimeFormat(J, pe({}, et, L)), y.set(K, U)), B ? U.formatToParts(E) : U.format(E);
}
const Cf = [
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
function Ys(...r) {
  const [i] = r, f = Xt(), p = Xt();
  let b;
  if (_t(i)) {
    const x = i.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!x)
      throw wn(_n.INVALID_ISO_DATE_ARGUMENT);
    const E = x[3] ? x[3].trim().startsWith("T") ? `${x[1].trim()}${x[3].trim()}` : `${x[1].trim()}T${x[3].trim()}` : x[1].trim();
    b = new Date(E);
    try {
      b.toISOString();
    } catch {
      throw wn(_n.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (Bc(i)) {
    if (isNaN(i.getTime()))
      throw wn(_n.INVALID_DATE_ARGUMENT);
    b = i;
  } else if (he(i))
    b = i;
  else
    throw wn(_n.INVALID_ARGUMENT);
  const y = xf(r, f, p, Cf);
  return [f.key || "", b, f, y];
}
function mc(r, i, f) {
  Sf(r.__datetimeFormatters, i, f);
}
function bc(r, ...i) {
  const { numberFormats: f, unresolving: p, onWarn: b } = r, { __numberFormatters: y } = r;
  if (!he(i[0]))
    return so;
  const [x, E, N, L] = Gs(...i), j = se(N.missingWarn) ? N.missingWarn : r.missingWarn, z = se(N.fallbackWarn) ? N.fallbackWarn : r.fallbackWarn, B = !!N.part, q = ha(r, N);
  if (!_t(x) || x === "") {
    const D = new Intl.NumberFormat(q.replace(/!/g, ""), L);
    return B ? D.formatToParts(E) : D.format(E);
  }
  const J = _f(r, x, q, f, j, z, "number format");
  if (!_t(J))
    return p ? po : x;
  const et = f[J][x], K = wf(J, x, L);
  let U = y.get(K);
  return U || (U = new Intl.NumberFormat(J, pe({}, et, L)), y.set(K, U)), B ? U.formatToParts(E) : U.format(E);
}
const Ef = [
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
function Gs(...r) {
  const [i] = r, f = Xt(), p = Xt();
  if (!he(i))
    throw wn(_n.INVALID_ARGUMENT);
  const b = i, y = xf(r, f, p, Ef);
  return [f.key || "", b, f, y];
}
function vc(r, i, f) {
  Sf(r.__numberFormatters, i, f);
}
const q0 = (r) => r, W0 = (r) => "", H0 = "text", X0 = (r) => r.length === 0 ? "" : ca(r), K0 = qc;
function Fs(r, i) {
  return r = Math.abs(r), i === 2 ? r === 1 ? 0 : 1 : Math.min(r, 2);
}
function Q0(r) {
  var f, p;
  const i = he(r.pluralIndex) ? r.pluralIndex : -1;
  return he((f = r.named) == null ? void 0 : f.count) ? r.named.count : he((p = r.named) == null ? void 0 : p.n) ? r.named.n : i;
}
function Z0(r) {
  const i = Xt();
  for (const f of Object.keys(r)) {
    const p = r[f];
    i[f] = _t(p) ? co(p) : p;
  }
  return i;
}
function J0(r = {}) {
  var lt, tt, dt;
  const i = r.locale, f = Q0(r), p = _t(i) && r.pluralRules && te(de(r.pluralRules, i)) ? r.pluralRules[i] : Fs, b = p === Fs ? void 0 : Fs, y = (ht) => ht[p(f, ht.length, b)], x = r.list || [], E = (ht) => x[ht], N = r.named || Xt(), L = he(r.pluralIndex), j = r.escapeNamed ? Z0(N) : null, z = (ht) => {
    let it;
    return j && ht in j ? it = j[ht] : (it = Yc(ht) ? de(N, ht) : N[ht], j && _t(it) && (it = co(it))), L && !it && (ht === "count" || ht === "n") ? r.pluralIndex : it;
  };
  function B(ht, it) {
    const Pt = te(r.messages) ? r.messages(ht, !!it) : Yt(r.messages) ? r.messages[ht] : !1;
    return Pt || (r.parent ? r.parent.message(ht) : W0);
  }
  const q = (ht) => r.modifiers ? de(r.modifiers, ht) : q0, J = te((lt = r.processor) == null ? void 0 : lt.normalize) ? r.processor.normalize : X0, et = te((tt = r.processor) == null ? void 0 : tt.interpolate) ? r.processor.interpolate : K0, K = _t((dt = r.processor) == null ? void 0 : dt.type) ? r.processor.type : H0, D = {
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
    type: K,
    interpolate: et,
    normalize: J,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: pe(Xt(), x, j || N, L ? { count: z("count"), n: z("n") } : {})
  };
  return D;
}
const yc = () => "", tm = Object.freeze(Xt()), Sn = (r) => te(r), Yr = (r) => _t(r) || rr(r) || Sn(r);
function _c(r, ...i) {
  const { fallbackFormat: f, postTranslation: p, unresolving: b, messageCompiler: y, fallbackLocale: x, messages: E } = r, [N, L] = Ws(...i), j = se(L.missingWarn) ? L.missingWarn : r.missingWarn, z = se(L.fallbackWarn) ? L.fallbackWarn : r.fallbackWarn, B = se(L.escapeParameter) ? L.escapeParameter : r.escapeParameter, q = !!L.resolvedMessage, J = _t(L.default) ? L.default : (se(L.default) ? L.default : f) ? y ? N : () => N : null, et = J != null && (_t(J) || te(J)), K = ha(r, L);
  B && em(L);
  let [U, D, lt] = q ? [N, K, de(E, K) || Xt()] : qs(r, N, K, x, z, j), tt = U, dt = N;
  if (!q && !Yr(tt) && et && (tt = J, dt = tt), !q && (!Yr(tt) || !_t(D)))
    return b ? po : N;
  let ht = !1;
  const it = () => {
    ht = !0;
  }, Pt = Sn(tt) ? tt : Mf(r, N, D, tt, dt, it);
  if (ht)
    return tt;
  const Vt = r.processor == null ? Pt[hf] : void 0, zt = Vt === void 0 ? J0(lm(r, D, lt, L, B)) : void 0, Dt = im(r, Pt, zt, Vt);
  let Bt = p ? p(Dt, N) : Dt;
  if (B && _t(Bt) && (Bt = Og(Bt)), __INTLIFY_PROD_DEVTOOLS__) {
    const ge = {
      timestamp: Date.now(),
      key: _t(N) ? N : Sn(tt) ? tt.key : "",
      locale: D || (Sn(tt) ? tt.locale : ""),
      format: _t(tt) ? tt : Sn(tt) ? tt.source : "",
      message: Bt
    };
    ge.meta = pe({}, r.__meta, /* @__PURE__ */ V0() || {}), v0(ge);
  }
  return Bt;
}
function em(r) {
  ae(r.list) && (r.list = r.list.map((i) => _t(i) ? co(i) : i));
}
function nm(r) {
  return _t(r) ? r : co(qc(r));
}
function rm(r, i) {
  return !i || te(r == null ? void 0 : r.interpolate) ? r : pe({}, r, {
    interpolate: nm
  });
}
function qs(r, i, f, p, b, y) {
  const { messages: x, onWarn: E, messageResolver: N, localeFallbacker: L } = r, j = L(r, p, f);
  let z = Xt(), B, q = null;
  const J = "translate";
  for (let et = 0; et < j.length && (B = j[et], z = de(x, B) || Xt(), (q = N(z, i)) === null && (q = de(z, i)), !Yr(q)); et++)
    if (!G0(B, j)) {
      const K = yf(
        r,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        i,
        B,
        y,
        J
      );
      K !== i && (q = K);
    }
  return [q, B, z];
}
function Mf(r, i, f, p, b, y) {
  const { messageCompiler: x, warnHtmlMessage: E } = r;
  if (Sn(p)) {
    const L = p;
    return L.locale = L.locale || f, L.key = L.key || i, L;
  }
  if (x == null) {
    const L = (() => p);
    return L.locale = f, L.key = i, L;
  }
  const N = x(p, sm(r, f, b, p, E, y));
  return N.locale = f, N.key = i, N.source = p, N;
}
function im(r, i, f, p) {
  return f ? i(f) : p;
}
function om(r) {
  const i = Object.getPrototypeOf(r);
  return i === Object.prototype || i === null;
}
function Ws(...r) {
  const [i, f, p] = r;
  if (!_t(i) && !he(i) && !Sn(i) && !rr(i))
    throw wn(_n.INVALID_ARGUMENT);
  const b = he(i) ? String(i) : (Sn(i), i);
  if (f === void 0 && p === void 0)
    return [b, tm];
  const y = Xt();
  return he(f) ? y.plural = f : _t(f) ? y.default = f : le(f) && !(la(f) && om(f)) ? y.named = f : ae(f) && (y.list = f), he(p) ? y.plural = p : _t(p) ? y.default = p : le(p) && pe(y, p), [b, y];
}
function sm(r, i, f, p, b, y) {
  return {
    locale: i,
    key: f,
    warnHtmlMessage: b,
    onError: (x) => {
      throw y && y(x), x;
    },
    onCacheKey: (x) => eg(i, f, x)
  };
}
function am(r, i, f, p, b) {
  const { messages: y, messageResolver: x, localeFallbacker: E } = r, N = E(r, p, f);
  for (let L = 0; L < N.length; L++) {
    const j = de(y, N[L]);
    if (j == null)
      continue;
    let z = j === b ? null : x(j, i);
    if (z === null && (z = de(j, i)), Yr(z))
      return z;
  }
  return null;
}
function lm(r, i, f, p, b) {
  const { modifiers: y, pluralRules: x, messageResolver: E, fallbackLocale: N, fallbackContext: L } = r, j = se(p.fallbackWarn) ? p.fallbackWarn : r.fallbackWarn, z = se(p.missingWarn) ? p.missingWarn : r.missingWarn, q = {
    locale: i,
    modifiers: y,
    pluralRules: x,
    messages: (et, K) => {
      let U = E(f, et);
      if (U == null && K && L && am(r, et, i, N, f) != null && (U = qs(r, et, i, N, j, z)[0]), U == null && (L || K)) {
        const [D, , lt] = qs(
          L || r,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          et,
          i,
          N,
          j,
          z
        );
        U = D ?? E(lt, et);
      }
      if (_t(U) || rr(U)) {
        let D = !1;
        const tt = Mf(r, et, i, U, et, () => {
          D = !0;
        });
        return D ? yc : tt;
      } else return Sn(U) ? U : yc;
    }
  }, J = rm(r.processor, b);
  return J && (q.processor = J), p.list && (q.list = p.list), p.named && (q.named = p.named, b && (q.escapeNamed = !0)), he(p.plural) && (q.pluralIndex = p.plural), q;
}
s0();
/*!
  * vue-i18n v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const um = "11.4.27";
function cm() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (uo().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const De = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: _0,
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
function $e(r, ...i) {
  return fo(r, null, void 0);
}
const Hs = /* @__PURE__ */ On("__translateVNode"), Xs = /* @__PURE__ */ On("__datetimeParts"), Ks = /* @__PURE__ */ On("__numberParts"), fm = On("__setPluralRules"), dm = /* @__PURE__ */ On("__injectWithOption"), yr = /* @__PURE__ */ On("__dispose");
let kf = null;
{
  const r = uo().__VUE_INSTANCE_SETTERS__;
  ae(r) && r.push((i) => {
    kf = i;
  });
}
function Jn(r) {
  return !!Yc(r);
}
function Gr(r) {
  if (!Yt(r) || rr(r))
    return r;
  for (const i in r)
    if (Je(r, i))
      if (!i.includes("."))
        Yt(r[i]) && Gr(r[i]);
      else {
        const f = i.split("."), p = f.length - 1;
        let b = r, y = !1;
        for (let E = 0; E < p; E++) {
          if (f[E] === "__proto__")
            throw new Error(`unsafe key: ${f[E]}`);
          if (f[E] in b || (b[f[E]] = Xt()), !Yt(b[f[E]])) {
            y = !0;
            break;
          }
          if (rr(b[f[E]]) && df.includes(f[E + 1])) {
            y = !0;
            break;
          }
          b = b[f[E]];
        }
        y || (b[f[p]] = r[i], delete r[i]);
        const x = b[f[p]];
        Yt(x) && Gr(x);
      }
  return r;
}
function Tf(r, i) {
  const { messages: f, __i18n: p, messageResolver: b, flatJson: y } = i, x = le(f) ? f : ae(p) ? Xt() : { [r]: Xt() };
  if (ae(p) && p.forEach((E) => {
    if ("locale" in E && "resource" in E) {
      const { locale: N, resource: L } = E;
      if (N) {
        if (Jn(N))
          return;
        x[N] = de(x, N) || Xt(), to(L, x[N]);
      } else
        to(L, x);
    } else
      _t(E) && to(JSON.parse(E), x);
  }), b == null && y)
    for (const E in x)
      Je(x, E) && Gr(x[E]);
  return x;
}
function Nf(r) {
  return r.type;
}
function hm(r, i, f) {
  let p = Yt(i.messages) ? i.messages : Xt();
  "__i18nGlobal" in f && (p = Tf(r.locale.value, {
    messages: p,
    __i18n: f.__i18nGlobal
  }));
  const b = Object.keys(p);
  b.length && b.forEach((y) => {
    r.mergeLocaleMessage(y, p[y]);
  });
  {
    if (Yt(i.datetimeFormats)) {
      const y = Object.keys(i.datetimeFormats);
      y.length && y.forEach((x) => {
        r.mergeDateTimeFormat(x, i.datetimeFormats[x]);
      });
    }
    if (Yt(i.numberFormats)) {
      const y = Object.keys(i.numberFormats);
      y.length && y.forEach((x) => {
        r.mergeNumberFormat(x, i.numberFormats[x]);
      });
    }
  }
}
function wc(r) {
  return na(Up, null, r, 0);
}
function pa() {
  return kf ?? Dp();
}
function Af(r) {
  return r.scope;
}
function pm(r, i) {
  const f = Af(r);
  f.active ? f.run(() => Rc(i)) : i();
}
const Sc = "__INTLIFY_META__", xc = () => [], gm = () => !1;
let Cc = 0;
function Ec(r) {
  return ((i, f, p, b) => r(f, p, pa() || void 0, b));
}
const mm = /* @__NO_SIDE_EFFECTS__ */ () => {
  const r = pa();
  let i = null;
  return r && (i = Nf(r)[Sc]) ? { [Sc]: i } : null;
};
function Qs(r = {}) {
  const { __root: i, __injectWithOption: f } = r, p = i === void 0, b = r.flatJson, y = ro ? ze : jr;
  let x = se(r.inheritLocale) ? r.inheritLocale : !0;
  const E = y(
    // prettier-ignore
    i && x ? i.locale.value : _t(r.locale) ? r.locale : oo
  ), N = y(
    // prettier-ignore
    i && x ? i.fallbackLocale.value : _t(r.fallbackLocale) || ae(r.fallbackLocale) || le(r.fallbackLocale) || r.fallbackLocale === !1 ? r.fallbackLocale : E.value
  ), L = y(Tf(E.value, r)), j = y(le(r.datetimeFormats) ? r.datetimeFormats : { [E.value]: {} }), z = y(le(r.numberFormats) ? r.numberFormats : { [E.value]: {} });
  let B = i ? i.missingWarn : se(r.missingWarn) || io(r.missingWarn) ? r.missingWarn : !0, q = i ? i.fallbackWarn : se(r.fallbackWarn) || io(r.fallbackWarn) ? r.fallbackWarn : !0, J = i ? i.fallbackRoot : se(r.fallbackRoot) ? r.fallbackRoot : !0, et = !!r.fallbackFormat, K = te(r.missing) ? r.missing : null, U = te(r.missing) ? Ec(r.missing) : null, D = te(r.postTranslation) ? r.postTranslation : null, lt = i ? i.warnHtmlMessage : se(r.warnHtmlMessage) ? r.warnHtmlMessage : !0, tt = !!r.escapeParameter;
  const dt = i ? i.modifiers : le(r.modifiers) ? r.modifiers : {};
  let ht = r.pluralRules || i && i.pluralRules, it;
  it = (() => {
    p && dc(null);
    const H = {
      version: um,
      locale: E.value,
      fallbackLocale: N.value,
      messages: L.value,
      modifiers: dt,
      pluralRules: ht,
      missing: U === null ? void 0 : U,
      missingWarn: B,
      fallbackWarn: q,
      fallbackFormat: et,
      unresolving: !0,
      postTranslation: D === null ? void 0 : D,
      warnHtmlMessage: lt,
      escapeParameter: tt,
      messageResolver: r.messageResolver,
      messageCompiler: r.messageCompiler,
      __meta: { framework: "vue" }
    };
    H.datetimeFormats = j.value, H.numberFormats = z.value;
    const st = B0(H);
    return p && dc(st), st;
  })(), Zi(it, E.value, N.value);
  function Vt() {
    return [
      E.value,
      N.value,
      L.value,
      j.value,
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
    p || (it.fallbackContext = $0());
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
  }), Ne = It(() => L.value), xe = /* @__PURE__ */ It(() => j.value), Kt = /* @__PURE__ */ It(() => z.value);
  function wt() {
    return te(D) ? D : null;
  }
  function xt(H) {
    D = H, it.postTranslation = H;
  }
  function Ut() {
    return K;
  }
  function Et(H) {
    U = te(H) ? Ec(H) : null, K = te(H) ? H : null, it.missing = U;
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
      return i && J ? Qt(i) : Ye(qr);
    } else {
      if (Ge(Cn))
        return Cn;
      throw $e(De.UNEXPECTED_RETURN_TYPE);
    }
  };
  function jt(...H) {
    return pt((st) => Reflect.apply(_c, null, [st, ...H]), () => Ws(...H), "translate", (st) => Reflect.apply(st.t, st, [...H]), (st) => st, (st) => _t(st));
  }
  function ne(...H) {
    const [st, ue, Qt] = H;
    if (Qt && !Yt(Qt))
      throw $e(De.INVALID_ARGUMENT);
    return jt(st, ue, pe({ resolvedMessage: !0 }, Qt || {}));
  }
  function ve(...H) {
    return pt((st) => Reflect.apply(gc, null, [st, ...H]), () => Ys(...H), "datetime format", (st) => Reflect.apply(st.d, st, [...H]), () => so, (st) => _t(st) || ae(st));
  }
  function Fe(...H) {
    return pt((st) => Reflect.apply(bc, null, [st, ...H]), () => Gs(...H), "number format", (st) => Reflect.apply(st.n, st, [...H]), () => so, (st) => _t(st) || ae(st));
  }
  function zn(H) {
    return H.map((st) => _t(st) || he(st) || se(st) ? wc(String(st)) : st);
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
        Qt.processor = Ce, ue = Reflect.apply(_c, null, [Qt, ...H]);
      } finally {
        Qt.processor = null;
      }
      return ue;
    }, () => Ws(...H), "translate", (st) => st[Hs](...H), (st) => [wc(st)], (st) => ae(st));
  }
  function en(...H) {
    return pt((st) => Reflect.apply(bc, null, [st, ...H]), () => Gs(...H), "number format", (st) => st[Ks](...H), xc, (st) => _t(st) || ae(st));
  }
  function nn(...H) {
    return pt((st) => Reflect.apply(gc, null, [st, ...H]), () => Ys(...H), "datetime format", (st) => st[Xs](...H), xc, (st) => _t(st) || ae(st));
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
    }, () => [H], "translate exists", (ue) => Reflect.apply(ue.te, ue, [H, st]), gm, (ue) => se(ue));
  }
  function ct(H) {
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
    const st = ct(H);
    return st ?? (i && J ? i.tm(H) || {} : {});
  }
  function Tt(H) {
    return de(L.value, H) || {};
  }
  function Ft(H, st) {
    Jn(H) || (b && Gr(st), L.value[H] = st, it.messages = L.value);
  }
  function P(H, st) {
    Jn(H) || (L.value[H] = de(L.value, H) || {}, b && Gr(st), to(st, L.value[H]), it.messages = L.value);
  }
  function A(H) {
    return de(j.value, H) || {};
  }
  function Y(H, st) {
    Jn(H) || (j.value[H] = st, it.datetimeFormats = j.value, mc(it, H, st));
  }
  function vt(H, st) {
    Jn(H) || (j.value[H] = pe(de(j.value, H) || {}, st), it.datetimeFormats = j.value, mc(it, H, st));
  }
  function Ot(H) {
    return de(z.value, H) || {};
  }
  function Zt(H, st) {
    Jn(H) || (z.value[H] = st, it.numberFormats = z.value, vc(it, H, st));
  }
  function ce(H, st) {
    Jn(H) || (z.value[H] = pe(de(z.value, H) || {}, st), it.numberFormats = z.value, vc(it, H, st));
  }
  Cc++, xn(N, () => Bt(N.value), { deep: !0, flush: "sync" }), i && ro && (xn(i.locale, (H) => {
    x && (E.value = H, it.locale = H, Zi(it, E.value, N.value));
  }), xn(i.fallbackLocale, (H) => {
    x && (N.value = H, it.fallbackLocale = N.value, Zi(it, E.value, N.value));
  }));
  const ee = {
    id: Cc,
    locale: zt,
    fallbackLocale: ge,
    get inheritLocale() {
      return x;
    },
    set inheritLocale(H) {
      x = H, H && i && (zt.value = i.locale.value, ge.value = i.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(L.value).sort();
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
      return J;
    },
    set fallbackRoot(H) {
      J = H;
    },
    get fallbackFormat() {
      return et;
    },
    set fallbackFormat(H) {
      et = H, it.fallbackFormat = et;
    },
    get warnHtmlMessage() {
      return lt;
    },
    set warnHtmlMessage(H) {
      lt = H, it.warnHtmlMessage = H;
    },
    get escapeParameter() {
      return tt;
    },
    set escapeParameter(H) {
      tt = H, it.escapeParameter = H;
    },
    t: jt,
    getLocaleMessage: Tt,
    setLocaleMessage: Ft,
    mergeLocaleMessage: P,
    getPostTranslationHandler: wt,
    setPostTranslationHandler: xt,
    getMissingHandler: Ut,
    setMissingHandler: Et,
    [fm]: Lt
  };
  return ee.datetimeFormats = xe, ee.numberFormats = Kt, ee.rt = ne, ee.te = rn, ee.tm = at, ee.d = ve, ee.n = Fe, ee.getDateTimeFormat = A, ee.setDateTimeFormat = Y, ee.mergeDateTimeFormat = vt, ee.getNumberFormat = Ot, ee.setNumberFormat = Zt, ee.mergeNumberFormat = ce, ee[dm] = f, ee[Hs] = dn, ee[Xs] = nn, ee[Ks] = en, ee;
}
const ga = {
  tag: {
    type: [String, Object]
  },
  locale: {
    type: String
  },
  scope: {
    type: String,
    // NOTE: avoid https://github.com/microsoft/rushstack/issues/1050
    validator: (r) => r === "parent" || r === "global",
    default: "parent"
    /* ComponentI18nScope */
  },
  i18n: {
    type: Object
  }
};
function bm({ slots: r }, i) {
  return i.length === 1 && i[0] === "default" ? (r.default ? r.default() : []).reduce((p, b) => [
    ...p,
    // prettier-ignore
    ...b.type === Ze ? b.children : [b]
  ], []) : i.reduce((f, p) => {
    const b = r[p];
    return b && (f[p] = b()), f;
  }, Xt());
}
function Pf() {
  return Ze;
}
const vm = /* @__PURE__ */ ea({
  /* eslint-disable */
  name: "i18n-t",
  props: pe({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (r) => he(r) || !isNaN(r)
    }
  }, ga),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(r, i) {
    const { slots: f, attrs: p } = i, b = r.i18n || ma({
      useScope: r.scope,
      __useComponent: !0
    });
    return () => {
      const y = () => {
        const N = Object.keys(f).filter((z) => z[0] !== "_"), L = Xt();
        r.locale && (L.locale = r.locale), r.plural !== void 0 && (L.plural = _t(r.plural) ? +r.plural : r.plural);
        const j = bm(i, N);
        return b[Hs](r.keypath, j, L);
      }, x = pe(Xt(), p), E = _t(r.tag) || Yt(r.tag) ? r.tag : Pf();
      return Yt(E) ? eo(E, x, { default: y }) : eo(E, x, y());
    };
  }
}), Mc = vm;
function ym(r) {
  return ae(r) && !_t(r[0]);
}
function Lf(r, i, f, p) {
  const { slots: b, attrs: y } = i;
  return () => {
    const x = () => {
      const L = { part: !0 };
      let j = Xt();
      r.locale && (L.locale = r.locale), _t(r.format) ? L.key = r.format : Yt(r.format) && (_t(r.format.key) && (L.key = r.format.key), j = Object.keys(r.format).reduce((q, J) => f.includes(J) ? pe(Xt(), q, { [J]: r.format[J] }) : q, Xt()));
      const z = p(r.value, L, j);
      let B = [L.key];
      return ae(z) ? B = z.map((q, J) => {
        const et = b[q.type], K = et ? et({ [q.type]: q.value, index: J, parts: z }) : [q.value];
        return ym(K) && (K[0].key = `${q.type}-${J}`), K;
      }) : _t(z) && (B = [z]), B;
    }, E = pe(Xt(), y), N = _t(r.tag) || Yt(r.tag) ? r.tag : Pf();
    return Yt(N) ? eo(N, E, { default: x }) : eo(N, E, x());
  };
}
const _m = /* @__PURE__ */ ea({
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
  }, ga),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(r, i) {
    const f = r.i18n || ma({
      useScope: r.scope,
      __useComponent: !0
    });
    return Lf(r, i, Ef, (...p) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      f[Ks](...p)
    ));
  }
}), kc = _m;
function wm(r, i) {
  const f = r;
  if (r.mode === "composition")
    return f.__getInstance(i) || r.global;
  {
    const p = f.__getInstance(i);
    return p != null ? p.__composer : r.global.__composer;
  }
}
function Sm(r) {
  const i = (x) => {
    const { instance: E, value: N } = x;
    if (!E || !E.$)
      throw $e(De.UNEXPECTED_ERROR);
    const L = wm(r, E.$), j = Tc(N);
    return [
      Reflect.apply(L.t, L, [...Nc(j)]),
      L
    ];
  };
  return {
    created: (x, E) => {
      const [N, L] = i(E);
      if (ro) {
        const j = Af(E.instance.$);
        j.active && (x.__i18nWatcher = j.run(() => xn(L.locale, () => {
          E.instance && E.instance.$forceUpdate();
        })));
      }
      x.__composer = L, x.textContent = N;
    },
    unmounted: (x) => {
      ro && x.__i18nWatcher && (x.__i18nWatcher(), x.__i18nWatcher = void 0, delete x.__i18nWatcher), x.__composer && (x.__composer = void 0, delete x.__composer);
    },
    beforeUpdate: (x, { value: E }) => {
      if (x.__composer) {
        const N = x.__composer, L = Tc(E);
        x.textContent = Reflect.apply(N.t, N, [
          ...Nc(L)
        ]);
      }
    },
    getSSRProps: (x) => {
      const [E] = i(x);
      return { textContent: E };
    }
  };
}
function Tc(r) {
  if (_t(r))
    return { path: r };
  if (le(r)) {
    if (!("path" in r))
      throw $e(De.REQUIRED_VALUE, "path");
    return r;
  } else
    throw $e(De.INVALID_VALUE);
}
function Nc(r) {
  const { path: i, locale: f, args: p, choice: b, plural: y } = r, x = {}, E = p || {};
  return _t(f) && (x.locale = f), he(b) && (x.plural = b), he(y) && (x.plural = y), [i, E, x];
}
function xm(r, i, ...f) {
  const p = le(f[0]) ? f[0] : {};
  (se(p.globalInstall) ? p.globalInstall : !0) && ([Mc.name, "I18nT"].forEach((y) => r.component(y, Mc)), [kc.name, "I18nN"].forEach((y) => r.component(y, kc)), [Lc.name, "I18nD"].forEach((y) => r.component(y, Lc))), r.directive("t", Sm(i));
}
const Cm = /* @__PURE__ */ On("global-vue-i18n");
function Em(r = {}) {
  const i = se(r.globalInjection) ? r.globalInjection : !0, f = /* @__PURE__ */ new Map(), [p, b] = Mm(r), y = /* @__PURE__ */ On("");
  function x(j) {
    return f.get(j) || null;
  }
  function E(j, z) {
    f.set(j, z);
  }
  function N(j) {
    f.delete(j);
  }
  const L = {
    // mode
    get mode() {
      return "composition";
    },
    // install plugin
    install(j, ...z) {
      if (j.__VUE_I18N_SYMBOL__ = y, j.provide(j.__VUE_I18N_SYMBOL__, L), le(z[0])) {
        const J = z[0];
        L.__composerExtend = J.__composerExtend, L.__vueI18nExtend = J.__vueI18nExtend;
      }
      let B = null;
      i && (B = Fm(j, L.global)), xm(j, L, ...z);
      const q = j.unmount;
      j.unmount = () => {
        B && B(), L.dispose(), q();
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
    __getInstance: x,
    // @internal
    __setInstance: E,
    // @internal
    __deleteInstance: N
  };
  return L;
}
function ma(r = {}) {
  const i = pa();
  if (i == null)
    throw $e(De.MUST_BE_CALL_SETUP_TOP);
  if (!i.isCE && i.appContext.app != null && !i.appContext.app.__VUE_I18N_SYMBOL__)
    throw $e(De.NOT_INSTALLED);
  const f = km(i), p = Nm(f), b = Nf(i), y = Tm(r, b);
  if (y === "global")
    return hm(p, r, b), p;
  if (y === "parent") {
    let N = Ac(f, i, r.__useComponent);
    return N == null && (N = p), N;
  }
  if (y === "isolated") {
    if (f.mode !== "composition")
      throw $e(De.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const N = f, L = pe({}, r), j = Ac(f, i);
    L.__root = j || p;
    const z = Qs(L);
    return N.__composerExtend && (z[yr] = N.__composerExtend(z)), jp() && Rc(() => {
      const q = z[yr];
      q && (q(), delete z[yr]);
    }), z;
  }
  const x = f;
  let E = x.__getInstance(i);
  if (E == null) {
    const N = pe({}, r);
    "__i18n" in b && (N.__i18n = b.__i18n), p && (N.__root = p), E = Qs(N), x.__composerExtend && (E[yr] = x.__composerExtend(E)), x.__setInstance(i, E), Pm(x, i, E);
  }
  return E;
}
function Mm(r, i) {
  const f = Ip(), p = f.run(() => Qs(r));
  if (p == null)
    throw $e(De.UNEXPECTED_ERROR);
  return [f, p];
}
function km(r) {
  const i = Vr(r.isCE ? Cm : r.appContext.app.__VUE_I18N_SYMBOL__);
  if (!i)
    throw $e(r.isCE ? De.NOT_INSTALLED_WITH_PROVIDE : De.UNEXPECTED_ERROR);
  return i;
}
function Tm(r, i) {
  return la(r) ? "__i18n" in i ? "local" : "global" : r.useScope ? r.useScope : "local";
}
function Nm(r) {
  return r.mode === "composition" ? r.global : r.global.__composer;
}
function Ac(r, i, f = !1) {
  let p = null;
  const b = i.root;
  let y = Am(i, f);
  for (; y != null; ) {
    const x = r;
    if (r.mode === "composition" && (p = x.__getInstance(y)), p != null || b === y)
      break;
    y = y.parent;
  }
  return p;
}
function Am(r, i = !1) {
  return r == null ? null : i && r.vnode.ctx || r.parent;
}
function Pm(r, i, f) {
  ao(() => {
  }, i), pm(i, () => {
    const p = f;
    r.__deleteInstance(i);
    const b = p[yr];
    b && (b(), delete p[yr]);
  });
}
const Lm = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], Pc = ["t", "rt", "d", "n", "tm", "te"];
function Fm(r, i) {
  const f = /* @__PURE__ */ Object.create(null);
  return Lm.forEach((b) => {
    const y = Object.getOwnPropertyDescriptor(i, b);
    if (!y)
      throw $e(De.UNEXPECTED_ERROR);
    const x = zp(y.value) ? {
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
    Object.defineProperty(f, b, x);
  }), r.config.globalProperties.$i18n = f, Pc.forEach((b) => {
    const y = Object.getOwnPropertyDescriptor(i, b);
    if (!y || !y.value)
      throw $e(De.UNEXPECTED_ERROR);
    Object.defineProperty(r.config.globalProperties, `$${b}`, y);
  }), () => {
    delete r.config.globalProperties.$i18n, Pc.forEach((b) => {
      delete r.config.globalProperties[`$${b}`];
    });
  };
}
const Om = /* @__PURE__ */ ea({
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
  }, ga),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(r, i) {
    const f = r.i18n || ma({
      useScope: r.scope,
      __useComponent: !0
    });
    return Lf(r, i, Cf, (...p) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      f[Xs](...p)
    ));
  }
}), Lc = Om;
cm();
z0(g0);
D0(O0);
j0(S0);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const r = uo();
  r.__INTLIFY__ = !0, m0(r.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const Ur = Em({
  globalInjection: !0,
  locale: typeof document > "u" ? "en" : document.documentElement.lang || "en",
  fallbackLocale: "en",
  messages: tg,
  missingWarn: !1,
  fallbackWarn: !1
});
function Rm(r, ...i) {
  if (!r) return "";
  const f = typeof document > "u" ? "" : document.documentElement.lang;
  f && Ur.global.locale.value !== f && (Ur.global.locale.value = f);
  const p = Ur.global.t(r, ...i);
  return p !== r ? p : typeof window < "u" && typeof window.gettext == "function" ? window.gettext(r) : r;
}
function Im(r, i) {
  return typeof window > "u" || typeof window.interpolate != "function" || i == null ? r : window.interpolate(r, i, !Array.isArray(i));
}
const go = ze(0);
function Mt(r) {
  if (!r) return "";
  go.value;
  const i = typeof document > "u" ? "" : document.documentElement.lang;
  return i && Ur.global.locale.value !== i && (Ur.global.locale.value = i), Rm(r);
}
function w3(r, i) {
  return go.value, Im(r, i);
}
function Rt(r) {
  return r ? r.charAt(0).toUpperCase() + r.slice(1) : "";
}
async function S3() {
  typeof window > "u" || typeof document > "u" || (await new Promise((r, i) => {
    const f = document.createElement("script");
    f.src = `/data/jsi18n/?_=${Date.now()}`, f.async = !0, f.onload = () => {
      f.remove(), r();
    }, f.onerror = () => {
      f.remove(), i(new Error("catalog reload failed"));
    }, document.head.appendChild(f);
  }), go.value += 1);
}
const Ff = "frePPLe";
function Of(r) {
  try {
    const i = r && r.ui && typeof r.ui.branding == "string" ? r.ui.branding.trim() : "";
    if (i) return i;
  } catch {
  }
  return Ff;
}
function ba(r, i = "") {
  const f = typeof r == "string" ? r.replace(/\s+/g, " ").trim().replace(/\/+$/, "").trim() : "", p = typeof i == "string" ? i.replace(/\s+/g, " ").trim() : "", b = f ? Rt(f) : "", y = p ? Rt(p) : "", x = b && y ? `${b}: ${y}` : b || y || "";
  return { mainTitle: b, headingTitle: x };
}
function zm(r, i) {
  const f = typeof i == "string" && i.trim() ? i.trim() : Ff, p = typeof r == "string" ? r.trim() : "";
  return p ? `${Rt(p)} - ${f}` : f;
}
function Dm(r, i) {
  const f = zm(r, Of(i));
  try {
    typeof document < "u" && document.title !== f && (document.title = f);
  } catch {
  }
  return f;
}
function x3(r, i) {
  const p = (typeof r == "string" ? r.trim() : "") || Of(i);
  try {
    typeof document < "u" && document.title !== p && (document.title = p);
  } catch {
  }
  return p;
}
function jm(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Os = { exports: {} }, Fc;
function Um() {
  return Fc || (Fc = 1, (function(r) {
    (function() {
      var i = {
        version: "3.5.17"
      }, f = [].slice, p = function(t) {
        return f.call(t);
      }, b = this.document;
      function y(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function x(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (b)
        try {
          p(b.documentElement.childNodes)[0].nodeType;
        } catch {
          p = function(e) {
            for (var n = e.length, o = new Array(n); n--; ) o[n] = e[n];
            return o;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), b)
        try {
          b.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var E = this.Element.prototype, N = E.setAttribute, L = E.setAttributeNS, j = this.CSSStyleDeclaration.prototype, z = j.setProperty;
          E.setAttribute = function(e, n) {
            N.call(this, e, n + "");
          }, E.setAttributeNS = function(e, n, o) {
            L.call(this, e, n, o + "");
          }, j.setProperty = function(e, n, o) {
            z.call(this, e, n + "", o);
          };
        }
      i.ascending = B;
      function B(t, e) {
        return t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
      }
      i.descending = function(t, e) {
        return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
      }, i.min = function(t, e) {
        var n = -1, o = t.length, s, a;
        if (arguments.length === 1) {
          for (; ++n < o; ) if ((a = t[n]) != null && a >= a) {
            s = a;
            break;
          }
          for (; ++n < o; ) (a = t[n]) != null && s > a && (s = a);
        } else {
          for (; ++n < o; ) if ((a = e.call(t, t[n], n)) != null && a >= a) {
            s = a;
            break;
          }
          for (; ++n < o; ) (a = e.call(t, t[n], n)) != null && s > a && (s = a);
        }
        return s;
      }, i.max = function(t, e) {
        var n = -1, o = t.length, s, a;
        if (arguments.length === 1) {
          for (; ++n < o; ) if ((a = t[n]) != null && a >= a) {
            s = a;
            break;
          }
          for (; ++n < o; ) (a = t[n]) != null && a > s && (s = a);
        } else {
          for (; ++n < o; ) if ((a = e.call(t, t[n], n)) != null && a >= a) {
            s = a;
            break;
          }
          for (; ++n < o; ) (a = e.call(t, t[n], n)) != null && a > s && (s = a);
        }
        return s;
      }, i.extent = function(t, e) {
        var n = -1, o = t.length, s, a, u;
        if (arguments.length === 1) {
          for (; ++n < o; ) if ((a = t[n]) != null && a >= a) {
            s = u = a;
            break;
          }
          for (; ++n < o; ) (a = t[n]) != null && (s > a && (s = a), u < a && (u = a));
        } else {
          for (; ++n < o; ) if ((a = e.call(t, t[n], n)) != null && a >= a) {
            s = u = a;
            break;
          }
          for (; ++n < o; ) (a = e.call(t, t[n], n)) != null && (s > a && (s = a), u < a && (u = a));
        }
        return [s, u];
      };
      function q(t) {
        return t === null ? NaN : +t;
      }
      function J(t) {
        return !isNaN(t);
      }
      i.sum = function(t, e) {
        var n = 0, o = t.length, s, a = -1;
        if (arguments.length === 1)
          for (; ++a < o; ) J(s = +t[a]) && (n += s);
        else
          for (; ++a < o; ) J(s = +e.call(t, t[a], a)) && (n += s);
        return n;
      }, i.mean = function(t, e) {
        var n = 0, o = t.length, s, a = -1, u = o;
        if (arguments.length === 1)
          for (; ++a < o; ) J(s = q(t[a])) ? n += s : --u;
        else
          for (; ++a < o; ) J(s = q(e.call(t, t[a], a))) ? n += s : --u;
        if (u) return n / u;
      }, i.quantile = function(t, e) {
        var n = (t.length - 1) * e + 1, o = Math.floor(n), s = +t[o - 1], a = n - o;
        return a ? s + a * (t[o] - s) : s;
      }, i.median = function(t, e) {
        var n = [], o = t.length, s, a = -1;
        if (arguments.length === 1)
          for (; ++a < o; ) J(s = q(t[a])) && n.push(s);
        else
          for (; ++a < o; ) J(s = q(e.call(t, t[a], a))) && n.push(s);
        if (n.length) return i.quantile(n.sort(B), 0.5);
      }, i.variance = function(t, e) {
        var n = t.length, o = 0, s, a, u = 0, l = -1, c = 0;
        if (arguments.length === 1)
          for (; ++l < n; )
            J(s = q(t[l])) && (a = s - o, o += a / ++c, u += a * (s - o));
        else
          for (; ++l < n; )
            J(s = q(e.call(t, t[l], l))) && (a = s - o, o += a / ++c, u += a * (s - o));
        if (c > 1) return u / (c - 1);
      }, i.deviation = function() {
        var t = i.variance.apply(this, arguments);
        return t && Math.sqrt(t);
      };
      function et(t) {
        return {
          left: function(e, n, o, s) {
            for (arguments.length < 3 && (o = 0), arguments.length < 4 && (s = e.length); o < s; ) {
              var a = o + s >>> 1;
              t(e[a], n) < 0 ? o = a + 1 : s = a;
            }
            return o;
          },
          right: function(e, n, o, s) {
            for (arguments.length < 3 && (o = 0), arguments.length < 4 && (s = e.length); o < s; ) {
              var a = o + s >>> 1;
              t(e[a], n) > 0 ? s = a : o = a + 1;
            }
            return o;
          }
        };
      }
      var K = et(B);
      i.bisectLeft = K.left, i.bisect = i.bisectRight = K.right, i.bisector = function(t) {
        return et(t.length === 1 ? function(e, n) {
          return B(t(e), n);
        } : t);
      }, i.shuffle = function(t, e, n) {
        (o = arguments.length) < 3 && (n = t.length, o < 2 && (e = 0));
        for (var o = n - e, s, a; o; )
          a = Math.random() * o-- | 0, s = t[o + e], t[o + e] = t[a + e], t[a + e] = s;
        return t;
      }, i.permute = function(t, e) {
        for (var n = e.length, o = new Array(n); n--; ) o[n] = t[e[n]];
        return o;
      }, i.pairs = function(t) {
        for (var e = 0, n = t.length - 1, o = t[0], s = new Array(n < 0 ? 0 : n); e < n; ) s[e] = [o, o = t[++e]];
        return s;
      }, i.transpose = function(t) {
        if (!(a = t.length)) return [];
        for (var e = -1, n = i.min(t, U), o = new Array(n); ++e < n; )
          for (var s = -1, a, u = o[e] = new Array(a); ++s < a; )
            u[s] = t[s][e];
        return o;
      };
      function U(t) {
        return t.length;
      }
      i.zip = function() {
        return i.transpose(arguments);
      }, i.keys = function(t) {
        var e = [];
        for (var n in t) e.push(n);
        return e;
      }, i.values = function(t) {
        var e = [];
        for (var n in t) e.push(t[n]);
        return e;
      }, i.entries = function(t) {
        var e = [];
        for (var n in t) e.push({
          key: n,
          value: t[n]
        });
        return e;
      }, i.merge = function(t) {
        for (var e = t.length, n, o = -1, s = 0, a, u; ++o < e; ) s += t[o].length;
        for (a = new Array(s); --e >= 0; )
          for (u = t[e], n = u.length; --n >= 0; )
            a[--s] = u[n];
        return a;
      };
      var D = Math.abs;
      i.range = function(t, e, n) {
        if (arguments.length < 3 && (n = 1, arguments.length < 2 && (e = t, t = 0)), (e - t) / n === 1 / 0) throw new Error("infinite range");
        var o = [], s = lt(D(n)), a = -1, u;
        if (t *= s, e *= s, n *= s, n < 0) for (; (u = t + n * ++a) > e; ) o.push(u / s);
        else for (; (u = t + n * ++a) < e; ) o.push(u / s);
        return o;
      };
      function lt(t) {
        for (var e = 1; t * e % 1; ) e *= 10;
        return e;
      }
      function tt(t, e) {
        for (var n in e)
          Object.defineProperty(t.prototype, n, {
            value: e[n],
            enumerable: !1
          });
      }
      i.map = function(t, e) {
        var n = new dt();
        if (t instanceof dt)
          t.forEach(function(l, c) {
            n.set(l, c);
          });
        else if (Array.isArray(t)) {
          var o = -1, s = t.length, a;
          if (arguments.length === 1) for (; ++o < s; ) n.set(o, t[o]);
          else for (; ++o < s; ) n.set(e.call(t, a = t[o], o), a);
        } else
          for (var u in t) n.set(u, t[u]);
        return n;
      };
      function dt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var ht = "__proto__", it = "\0";
      tt(dt, {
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
      i.nest = function() {
        var t = {}, e = [], n = [], o, s;
        function a(l, c, d) {
          if (d >= e.length) return s ? s.call(t, c) : o ? c.sort(o) : c;
          for (var h = -1, g = c.length, m = e[d++], w, k, v, _ = new dt(), S; ++h < g; )
            (S = _.get(w = m(k = c[h]))) ? S.push(k) : _.set(w, [k]);
          return l ? (k = l(), v = function(T, C) {
            k.set(T, a(l, C, d));
          }) : (k = {}, v = function(T, C) {
            k[T] = a(l, C, d);
          }), _.forEach(v), k;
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
          return u(a(i.map, l, 0), 0);
        }, t.key = function(l) {
          return e.push(l), t;
        }, t.sortKeys = function(l) {
          return n[e.length - 1] = l, t;
        }, t.sortValues = function(l) {
          return o = l, t;
        }, t.rollup = function(l) {
          return s = l, t;
        }, t;
      }, i.set = function(t) {
        var e = new xe();
        if (t) for (var n = 0, o = t.length; n < o; ++n) e.add(t[n]);
        return e;
      };
      function xe() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      tt(xe, {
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
      }), i.behavior = {};
      function Kt(t) {
        return t;
      }
      i.rebind = function(t, e) {
        for (var n = 1, o = arguments.length, s; ++n < o; ) t[s = arguments[n]] = wt(t, e, e[s]);
        return t;
      };
      function wt(t, e, n) {
        return function() {
          var o = n.apply(e, arguments);
          return o === e ? t : o;
        };
      }
      function xt(t, e) {
        if (e in t) return e;
        e = e.charAt(0).toUpperCase() + e.slice(1);
        for (var n = 0, o = Ut.length; n < o; ++n) {
          var s = Ut[n] + e;
          if (s in t) return s;
        }
      }
      var Ut = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function Et() {
      }
      i.dispatch = function() {
        for (var t = new pt(), e = -1, n = arguments.length; ++e < n; ) t[arguments[e]] = jt(t);
        return t;
      };
      function pt() {
      }
      pt.prototype.on = function(t, e) {
        var n = t.indexOf("."), o = "";
        if (n >= 0 && (o = t.slice(n + 1), t = t.slice(0, n)), t) return arguments.length < 2 ? this[t].on(o) : this[t].on(o, e);
        if (arguments.length === 2) {
          if (e == null) for (t in this)
            this.hasOwnProperty(t) && this[t].on(o, null);
          return this;
        }
      };
      function jt(t) {
        var e = [], n = new dt();
        function o() {
          for (var s = e, a = -1, u = s.length, l; ++a < u; ) (l = s[a].on) && l.apply(this, arguments);
          return t;
        }
        return o.on = function(s, a) {
          var u = n.get(s), l;
          return arguments.length < 2 ? u && u.on : (u && (u.on = null, e = e.slice(0, l = e.indexOf(u)).concat(e.slice(l + 1)), n.remove(s)), a && e.push(n.set(s, {
            on: a
          })), t);
        }, o;
      }
      i.event = null;
      function ne() {
        i.event.preventDefault();
      }
      function ve() {
        for (var t = i.event, e; e = t.sourceEvent; ) t = e;
        return t;
      }
      function Fe(t) {
        for (var e = new pt(), n = 0, o = arguments.length; ++n < o; ) e[arguments[n]] = jt(e);
        return e.of = function(s, a) {
          return function(u) {
            try {
              var l = u.sourceEvent = i.event;
              u.target = t, i.event = u, e[u.type].apply(s, a);
            } finally {
              i.event = l;
            }
          };
        }, e;
      }
      i.requote = function(t) {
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
        return nn = function(o, s) {
          return n.call(o, s);
        }, nn(t, e);
      };
      typeof Sizzle == "function" && (dn = function(t, e) {
        return Sizzle(t, e)[0] || null;
      }, en = Sizzle, nn = Sizzle.matchesSelector), i.selection = function() {
        return i.select(b.documentElement);
      };
      var Lt = i.selection.prototype = [];
      Lt.select = function(t) {
        var e = [], n, o, s, a;
        t = Be(t);
        for (var u = -1, l = this.length; ++u < l; ) {
          e.push(n = []), n.parentNode = (s = this[u]).parentNode;
          for (var c = -1, d = s.length; ++c < d; )
            (a = s[c]) ? (n.push(o = t.call(a, a.__data__, c, u)), o && "__data__" in a && (o.__data__ = a.__data__)) : n.push(null);
        }
        return Ce(e);
      };
      function Be(t) {
        return typeof t == "function" ? t : function() {
          return dn(t, this);
        };
      }
      Lt.selectAll = function(t) {
        var e = [], n, o;
        t = rn(t);
        for (var s = -1, a = this.length; ++s < a; )
          for (var u = this[s], l = -1, c = u.length; ++l < c; )
            (o = u[l]) && (e.push(n = p(t.call(o, o.__data__, l, s))), n.parentNode = o);
        return Ce(e);
      };
      function rn(t) {
        return typeof t == "function" ? t : function() {
          return en(t, this);
        };
      }
      var ct = "http://www.w3.org/1999/xhtml", at = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: ct,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      i.ns = {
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
            return t = i.ns.qualify(t), t.local ? n.getAttributeNS(t.space, t.local) : n.getAttribute(t);
          }
          for (e in t) this.each(Tt(e, t[e]));
          return this;
        }
        return this.each(Tt(t, e));
      };
      function Tt(t, e) {
        t = i.ns.qualify(t);
        function n() {
          this.removeAttribute(t);
        }
        function o() {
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
        return e == null ? t.local ? o : n : typeof e == "function" ? t.local ? l : u : t.local ? a : s;
      }
      function Ft(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      Lt.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node(), o = (t = A(t)).length, s = -1;
            if (e = n.classList) {
              for (; ++s < o; ) if (!e.contains(t[s])) return !1;
            } else
              for (e = n.getAttribute("class"); ++s < o; ) if (!P(t[s]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(Y(e, t[e]));
          return this;
        }
        return this.each(Y(t, e));
      };
      function P(t) {
        return new RegExp("(?:^|\\s+)" + i.requote(t) + "(?:\\s+|$)", "g");
      }
      function A(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function Y(t, e) {
        t = A(t).map(vt);
        var n = t.length;
        function o() {
          for (var a = -1; ++a < n; ) t[a](this, e);
        }
        function s() {
          for (var a = -1, u = e.apply(this, arguments); ++a < n; ) t[a](this, u);
        }
        return typeof e == "function" ? s : o;
      }
      function vt(t) {
        var e = P(t);
        return function(n, o) {
          if (s = n.classList) return o ? s.add(t) : s.remove(t);
          var s = n.getAttribute("class") || "";
          o ? (e.lastIndex = 0, e.test(s) || n.setAttribute("class", Ft(s + " " + t))) : n.setAttribute("class", Ft(s.replace(e, " ")));
        };
      }
      Lt.style = function(t, e, n) {
        var o = arguments.length;
        if (o < 3) {
          if (typeof t != "string") {
            o < 2 && (e = "");
            for (n in t) this.each(Ot(n, t[n], e));
            return this;
          }
          if (o < 2) {
            var s = this.node();
            return x(s).getComputedStyle(s, null).getPropertyValue(t);
          }
          n = "";
        }
        return this.each(Ot(t, e, n));
      };
      function Ot(t, e, n) {
        function o() {
          this.style.removeProperty(t);
        }
        function s() {
          this.style.setProperty(t, e, n);
        }
        function a() {
          var u = e.apply(this, arguments);
          u == null ? this.style.removeProperty(t) : this.style.setProperty(t, u, n);
        }
        return e == null ? o : typeof e == "function" ? a : s;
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
        function o() {
          this[t] = e;
        }
        function s() {
          var a = e.apply(this, arguments);
          a == null ? delete this[t] : this[t] = a;
        }
        return e == null ? n : typeof e == "function" ? s : o;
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
          var o = this.ownerDocument, s = this.namespaceURI;
          return s === ct && o.documentElement.namespaceURI === ct ? o.createElement(t) : o.createElementNS(s, t);
        }
        function n() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = i.ns.qualify(t)).local ? n : e;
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
        var n = -1, o = this.length, s, a;
        if (!arguments.length) {
          for (t = new Array(o = (s = this[0]).length); ++n < o; )
            (a = s[n]) && (t[n] = a.__data__);
          return t;
        }
        function u(h, g) {
          var m, w = h.length, k = g.length, v = Math.min(w, k), _ = new Array(k), S = new Array(k), T = new Array(w), C, M;
          if (e) {
            var I = new dt(), R = new Array(w), O;
            for (m = -1; ++m < w; )
              (C = h[m]) && (I.has(O = e.call(C, C.__data__, m)) ? T[m] = C : I.set(O, C), R[m] = O);
            for (m = -1; ++m < k; )
              (C = I.get(O = e.call(g, M = g[m], m))) ? C !== !0 && (_[m] = C, C.__data__ = M) : S[m] = H(M), I.set(O, !0);
            for (m = -1; ++m < w; )
              m in R && I.get(R[m]) !== !0 && (T[m] = h[m]);
          } else {
            for (m = -1; ++m < v; )
              C = h[m], M = g[m], C ? (C.__data__ = M, _[m] = C) : S[m] = H(M);
            for (; m < k; ++m)
              S[m] = H(g[m]);
            for (; m < w; ++m)
              T[m] = h[m];
          }
          S.update = _, S.parentNode = _.parentNode = T.parentNode = h.parentNode, l.push(S), c.push(_), d.push(T);
        }
        var l = Ye([]), c = Ce([]), d = Ce([]);
        if (typeof t == "function")
          for (; ++n < o; )
            u(s = this[n], t.call(s, s.parentNode.__data__, n));
        else
          for (; ++n < o; )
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
        var e = [], n, o, s;
        typeof t != "function" && (t = st(t));
        for (var a = 0, u = this.length; a < u; a++) {
          e.push(n = []), n.parentNode = (o = this[a]).parentNode;
          for (var l = 0, c = o.length; l < c; l++)
            (s = o[l]) && t.call(s, s.__data__, l, a) && n.push(s);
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
          for (var n = this[t], o = n.length - 1, s = n[o], a; --o >= 0; )
            (a = n[o]) && (s && s !== a.nextSibling && s.parentNode.insertBefore(a, s), s = a);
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
        return Qt(this, function(e, n, o) {
          t.call(e, e.__data__, n, o);
        });
      };
      function Qt(t, e) {
        for (var n = 0, o = t.length; n < o; n++)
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
          for (var n = this[t], o = 0, s = n.length; o < s; o++) {
            var a = n[o];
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
      i.selection.enter = Ye, i.selection.enter.prototype = Ge, Ge.append = Lt.append, Ge.empty = Lt.empty, Ge.node = Lt.node, Ge.call = Lt.call, Ge.size = Lt.size, Ge.select = function(t) {
        for (var e = [], n, o, s, a, u, l = -1, c = this.length; ++l < c; ) {
          s = (a = this[l]).update, e.push(n = []), n.parentNode = a.parentNode;
          for (var d = -1, h = a.length; ++d < h; )
            (u = a[d]) ? (n.push(s[d] = o = t.call(a.parentNode, u.__data__, d, l)), o.__data__ = u.__data__) : n.push(null);
        }
        return Ce(e);
      }, Ge.insert = function(t, e) {
        return arguments.length < 2 && (e = Cn(this)), Lt.insert.call(this, t, e);
      };
      function Cn(t) {
        var e, n;
        return function(o, s, a) {
          var u = t[a].update, l = u.length, c;
          for (a != n && (n = a, e = 0), s >= e && (e = s + 1); !(c = u[e]) && ++e < l; ) ;
          return c;
        };
      }
      i.select = function(t) {
        var e;
        return typeof t == "string" ? (e = [dn(t, b)], e.parentNode = b.documentElement) : (e = [t], e.parentNode = y(t)), Ce([e]);
      }, i.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = p(en(t, b)), e.parentNode = b.documentElement) : (e = p(t), e.parentNode = null), Ce([e]);
      }, Lt.on = function(t, e, n) {
        var o = arguments.length;
        if (o < 3) {
          if (typeof t != "string") {
            o < 2 && (e = !1);
            for (n in t) this.each(qr(n, t[n], e));
            return this;
          }
          if (o < 2) return (o = this.node()["__on" + t]) && o._;
          n = !1;
        }
        return this.each(qr(t, e, n));
      };
      function qr(t, e, n) {
        var o = "__on" + t, s = t.indexOf("."), a = mo;
        s > 0 && (t = t.slice(0, s));
        var u = Wr.get(t);
        u && (t = u, a = Vf);
        function l() {
          var h = this[o];
          h && (this.removeEventListener(t, h, h.$), delete this[o]);
        }
        function c() {
          var h = a(e, p(arguments));
          l.call(this), this.addEventListener(t, this[o] = h, h.$ = n), h._ = e;
        }
        function d() {
          var h = new RegExp("^__on([^.]+)" + i.requote(t) + "$"), g;
          for (var m in this)
            if (g = m.match(h)) {
              var w = this[m];
              this.removeEventListener(g[1], w, w.$), delete this[m];
            }
        }
        return s ? e ? c : l : e ? Et : d;
      }
      var Wr = i.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      b && Wr.forEach(function(t) {
        "on" + t in b && Wr.remove(t);
      });
      function mo(t, e) {
        return function(n) {
          var o = i.event;
          i.event = n, e[0] = this.__data__;
          try {
            t.apply(this, e);
          } finally {
            i.event = o;
          }
        };
      }
      function Vf(t, e) {
        var n = mo(t, e);
        return function(o) {
          var s = this, a = o.relatedTarget;
          (!a || a !== s && !(a.compareDocumentPosition(s) & 8)) && n.call(s, o);
        };
      }
      var Dn, $f = 0;
      function Hr(t) {
        var e = ".dragsuppress-" + ++$f, n = "click" + e, o = i.select(x(t)).on("touchmove" + e, ne).on("dragstart" + e, ne).on("selectstart" + e, ne);
        if (Dn == null && (Dn = "onselectstart" in t ? !1 : xt(t.style, "userSelect")), Dn) {
          var s = y(t).style, a = s[Dn];
          s[Dn] = "none";
        }
        return function(u) {
          if (o.on(e, null), Dn && (s[Dn] = a), u) {
            var l = function() {
              o.on(n, null);
            };
            o.on(n, function() {
              ne(), l();
            }, !0), setTimeout(l, 0);
          }
        };
      }
      i.mouse = function(t) {
        return vo(t, ve());
      };
      var bo = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function vo(t, e) {
        e.changedTouches && (e = e.changedTouches[0]);
        var n = t.ownerSVGElement || t;
        if (n.createSVGPoint) {
          var o = n.createSVGPoint();
          if (bo < 0) {
            var s = x(t);
            if (s.scrollX || s.scrollY) {
              n = i.select("body").append("svg").style({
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
          return bo ? (o.x = e.pageX, o.y = e.pageY) : (o.x = e.clientX, o.y = e.clientY), o = o.matrixTransform(t.getScreenCTM().inverse()), [o.x, o.y];
        }
        var u = t.getBoundingClientRect();
        return [e.clientX - u.left - t.clientLeft, e.clientY - u.top - t.clientTop];
      }
      i.touch = function(t, e, n) {
        if (arguments.length < 3 && (n = e, e = ve().changedTouches), e) {
          for (var o = 0, s = e.length, a; o < s; ++o)
            if ((a = e[o]).identifier === n)
              return vo(t, a);
        }
      }, i.behavior.drag = function() {
        var t = Fe(s, "drag", "dragstart", "dragend"), e = null, n = a(Et, i.mouse, x, "mousemove", "mouseup"), o = a(Bf, i.touch, Kt, "touchmove", "touchend");
        function s() {
          this.on("mousedown.drag", n).on("touchstart.drag", o);
        }
        function a(u, l, c, d, h) {
          return function() {
            var g = this, m = i.event.target.correspondingElement || i.event.target, w = g.parentNode, k = t.of(g, arguments), v = 0, _ = u(), S = ".drag" + (_ == null ? "" : "-" + _), T, C = i.select(c(m)).on(d + S, R).on(h + S, O), M = Hr(m), I = l(w, _);
            e ? (T = e.apply(g, arguments), T = [T.x - I[0], T.y - I[1]]) : T = [0, 0], k({
              type: "dragstart"
            });
            function R() {
              var F = l(w, _), G, X;
              F && (G = F[0] - I[0], X = F[1] - I[1], v |= G | X, I = F, k({
                type: "drag",
                x: F[0] + T[0],
                y: F[1] + T[1],
                dx: G,
                dy: X
              }));
            }
            function O() {
              l(w, _) && (C.on(d + S, null).on(h + S, null), M(v), k({
                type: "dragend"
              }));
            }
          };
        }
        return s.origin = function(u) {
          return arguments.length ? (e = u, s) : e;
        }, i.rebind(s, t, "on");
      };
      function Bf() {
        return i.event.changedTouches[0].identifier;
      }
      i.touches = function(t, e) {
        return arguments.length < 2 && (e = ve().touches), e ? p(e).map(function(n) {
          var o = vo(t, n);
          return o.identifier = n.identifier, o;
        }) : [];
      };
      var ft = 1e-6, Xr = ft * ft, Nt = Math.PI, Oe = 2 * Nt, Yf = Oe - ft, re = Nt / 2, kt = Nt / 180, Jt = 180 / Nt;
      function xa(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function yo(t, e, n) {
        return (e[0] - t[0]) * (n[1] - t[1]) - (e[1] - t[1]) * (n[0] - t[0]);
      }
      function Ca(t) {
        return t > 1 ? 0 : t < -1 ? Nt : Math.acos(t);
      }
      function En(t) {
        return t > 1 ? re : t < -1 ? -re : Math.asin(t);
      }
      function Gf(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function Ea(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function qf(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function Ma(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var Sr = Math.SQRT2, _o = 2, ka = 4;
      i.interpolateZoom = function(t, e) {
        var n = t[0], o = t[1], s = t[2], a = e[0], u = e[1], l = e[2], c = a - n, d = u - o, h = c * c + d * d, g, m;
        if (h < Xr)
          m = Math.log(l / s) / Sr, g = function(T) {
            return [n + T * c, o + T * d, s * Math.exp(Sr * T * m)];
          };
        else {
          var w = Math.sqrt(h), k = (l * l - s * s + ka * h) / (2 * s * _o * w), v = (l * l - s * s - ka * h) / (2 * l * _o * w), _ = Math.log(Math.sqrt(k * k + 1) - k), S = Math.log(Math.sqrt(v * v + 1) - v);
          m = (S - _) / Sr, g = function(T) {
            var C = T * m, M = Ea(_), I = s / (_o * w) * (M * qf(Sr * C + _) - Gf(_));
            return [n + I * c, o + I * d, s * M / Ea(Sr * C + _)];
          };
        }
        return g.duration = m * 1e3, g;
      }, i.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, o, s = [960, 500], a = Ta, u = 250, l = 0, c = "mousedown.zoom", d = "mousemove.zoom", h = "mouseup.zoom", g, m = "touchstart.zoom", w, k = Fe(C, "zoomstart", "zoom", "zoomend"), v, _, S, T;
        wo || (wo = "onwheel" in b ? (Kr = function() {
          return -i.event.deltaY * (i.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in b ? (Kr = function() {
          return i.event.wheelDelta;
        }, "mousewheel") : (Kr = function() {
          return -i.event.detail;
        }, "MozMousePixelScroll"));
        function C($) {
          $.on(c, rt).on(wo + ".zoom", W).on("dblclick.zoom", Z).on(m, V);
        }
        C.event = function($) {
          $.each(function() {
            var Q = k.of(this, arguments), gt = t;
            Hn ? i.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, X(Q);
            }).tween("zoom:zoom", function() {
              var Ct = s[0], At = s[1], $t = n ? n[0] : Ct / 2, qt = n ? n[1] : At / 2, we = i.interpolateZoom([($t - t.x) / t.k, (qt - t.y) / t.k, Ct / t.k], [($t - gt.x) / gt.k, (qt - gt.y) / gt.k, Ct / gt.k]);
              return function(Me) {
                var Se = we(Me), Pe = Ct / Se[2];
                this.__chart__ = t = {
                  x: $t - Se[0] * Pe,
                  y: qt - Se[1] * Pe,
                  k: Pe
                }, ut(Q);
              };
            }).each("interrupt.zoom", function() {
              nt(Q);
            }).each("end.zoom", function() {
              nt(Q);
            }) : (this.__chart__ = t, X(Q), ut(Q), nt(Q));
          });
        }, C.translate = function($) {
          return arguments.length ? (t = {
            x: +$[0],
            y: +$[1],
            k: t.k
          }, G(), C) : [t.x, t.y];
        }, C.scale = function($) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, R(+$), G(), C) : t.k;
        }, C.scaleExtent = function($) {
          return arguments.length ? (a = $ == null ? Ta : [+$[0], +$[1]], C) : a;
        }, C.center = function($) {
          return arguments.length ? (o = $ && [+$[0], +$[1]], C) : o;
        }, C.size = function($) {
          return arguments.length ? (s = $ && [+$[0], +$[1]], C) : s;
        }, C.duration = function($) {
          return arguments.length ? (u = +$, C) : u;
        }, C.x = function($) {
          return arguments.length ? (_ = $, v = $.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, C) : _;
        }, C.y = function($) {
          return arguments.length ? (T = $, S = $.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, C) : T;
        };
        function M($) {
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
          }, R(Math.pow(2, Ct)), O(n = Q, gt), $ = i.select($), u > 0 && ($ = $.transition().duration(u)), $.call(C.event);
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
        function ut($) {
          G(), $({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function nt($) {
          --l || ($({
            type: "zoomend"
          }), n = null);
        }
        function rt() {
          var $ = this, Q = k.of($, arguments), gt = 0, Ct = i.select(x($)).on(d, qt).on(h, we), At = M(i.mouse($)), $t = Hr($);
          Vi.call($), X(Q);
          function qt() {
            gt = 1, O(i.mouse($), At), ut(Q);
          }
          function we() {
            Ct.on(d, null).on(h, null), $t(gt), nt(Q);
          }
        }
        function V() {
          var $ = this, Q = k.of($, arguments), gt = {}, Ct = 0, At, $t = ".zoom-" + i.event.changedTouches[0].identifier, qt = "touchmove" + $t, we = "touchend" + $t, Me = [], Se = i.select($), Pe = Hr($);
          Le(), X(Q), Se.on(c, null).on(m, Le);
          function _e() {
            var Qe = i.touches($);
            return At = t.k, Qe.forEach(function(me) {
              me.identifier in gt && (gt[me.identifier] = M(me));
            }), Qe;
          }
          function Le() {
            var Qe = i.event.target;
            i.select(Qe).on(qt, Kn).on(we, Op), Me.push(Qe);
            for (var me = i.event.changedTouches, Ue = 0, ln = me.length; Ue < ln; ++Ue)
              gt[me[Ue].identifier] = null;
            var Ve = _e(), br = Date.now();
            if (Ve.length === 1) {
              if (br - w < 500) {
                var Qn = Ve[0];
                F($, Qn, gt[Qn.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), ne();
              }
              w = br;
            } else if (Ve.length > 1) {
              var Qn = Ve[0], Ln = Ve[1], Gi = Qn[0] - Ln[0], Uu = Qn[1] - Ln[1];
              Ct = Gi * Gi + Uu * Uu;
            }
          }
          function Kn() {
            var Qe = i.touches($), me, Ue, ln, Ve;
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
            w = null, O(me, Ue), ut(Q);
          }
          function Op() {
            if (i.event.touches.length) {
              for (var Qe = i.event.changedTouches, me = 0, Ue = Qe.length; me < Ue; ++me)
                delete gt[Qe[me].identifier];
              for (var ln in gt)
                return void _e();
            }
            i.selectAll(Me).on($t, null), Se.on(c, rt).on(m, V), Pe(), nt(Q);
          }
        }
        function W() {
          var $ = k.of(this, arguments);
          g ? clearTimeout(g) : (Vi.call(this), e = M(n = o || i.mouse(this)), X($)), g = setTimeout(function() {
            g = null, nt($);
          }, 50), ne(), R(Math.pow(2, Kr() * 2e-3) * t.k), O(n, e), ut($);
        }
        function Z() {
          var $ = i.mouse(this), Q = Math.log(t.k) / Math.LN2;
          F(this, $, M($), i.event.shiftKey ? Math.ceil(Q) - 1 : Math.floor(Q) + 1);
        }
        return i.rebind(C, k, "on");
      };
      var Ta = [0, 1 / 0], Kr, wo;
      i.color = jn;
      function jn() {
      }
      jn.prototype.toString = function() {
        return this.rgb() + "";
      }, i.hsl = on;
      function on(t, e, n) {
        return this instanceof on ? (this.h = +t, this.s = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof on ? new on(t.h, t.s, t.l) : Ra("" + t, Ia, on) : new on(t, e, n);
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
        var o, s;
        t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, e = isNaN(e) || e < 0 ? 0 : e > 1 ? 1 : e, n = n < 0 ? 0 : n > 1 ? 1 : n, s = n <= 0.5 ? n * (1 + e) : n + e - n * e, o = 2 * n - s;
        function a(l) {
          return l > 360 ? l -= 360 : l < 0 && (l += 360), l < 60 ? o + (s - o) * l / 60 : l < 180 ? s : l < 240 ? o + (s - o) * (240 - l) / 60 : o;
        }
        function u(l) {
          return Math.round(a(l) * 255);
        }
        return new Ae(u(t + 120), u(t), u(t - 120));
      }
      i.hcl = qe;
      function qe(t, e, n) {
        return this instanceof qe ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof qe ? new qe(t.h, t.c, t.l) : t instanceof We ? Fa(t.l, t.a, t.b) : Fa((t = za((t = i.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new qe(t, e, n);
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
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new We(n, Math.cos(t *= kt) * e, Math.sin(t) * e);
      }
      i.lab = We;
      function We(t, e, n) {
        return this instanceof We ? (this.l = +t, this.a = +e, void (this.b = +n)) : arguments.length < 2 ? t instanceof We ? new We(t.l, t.a, t.b) : t instanceof qe ? Eo(t.h, t.c, t.l) : za((t = Ae(t)).r, t.g, t.b) : new We(t, e, n);
      }
      var Qr = 18, Na = 0.95047, Aa = 1, Pa = 1.08883, Mo = We.prototype = new jn();
      Mo.brighter = function(t) {
        return new We(Math.min(100, this.l + Qr * (arguments.length ? t : 1)), this.a, this.b);
      }, Mo.darker = function(t) {
        return new We(Math.max(0, this.l - Qr * (arguments.length ? t : 1)), this.a, this.b);
      }, Mo.rgb = function() {
        return La(this.l, this.a, this.b);
      };
      function La(t, e, n) {
        var o = (t + 16) / 116, s = o + e / 500, a = o - n / 200;
        return s = ko(s) * Na, o = ko(o) * Aa, a = ko(a) * Pa, new Ae(No(3.2404542 * s - 1.5371385 * o - 0.4985314 * a), No(-0.969266 * s + 1.8760108 * o + 0.041556 * a), No(0.0556434 * s - 0.2040259 * o + 1.0572252 * a));
      }
      function Fa(t, e, n) {
        return t > 0 ? new qe(Math.atan2(n, e) * Jt, Math.sqrt(e * e + n * n), t) : new qe(NaN, NaN, t);
      }
      function ko(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function To(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function No(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      i.rgb = Ae;
      function Ae(t, e, n) {
        return this instanceof Ae ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~n)) : arguments.length < 2 ? t instanceof Ae ? new Ae(t.r, t.g, t.b) : Ra("" + t, Ae, xo) : new Ae(t, e, n);
      }
      function Oa(t) {
        return new Ae(t >> 16, t >> 8 & 255, t & 255);
      }
      function Zr(t) {
        return Oa(t) + "";
      }
      var Jr = Ae.prototype = new jn();
      Jr.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, n = this.g, o = this.b, s = 30;
        return !e && !n && !o ? new Ae(s, s, s) : (e && e < s && (e = s), n && n < s && (n = s), o && o < s && (o = s), new Ae(Math.min(255, e / t), Math.min(255, n / t), Math.min(255, o / t)));
      }, Jr.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Ae(t * this.r, t * this.g, t * this.b);
      }, Jr.hsl = function() {
        return Ia(this.r, this.g, this.b);
      }, Jr.toString = function() {
        return "#" + ir(this.r) + ir(this.g) + ir(this.b);
      };
      function ir(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function Ra(t, e, n) {
        var o = 0, s = 0, a = 0, u, l, c;
        if (u = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), u)
          switch (l = u[2].split(","), u[1]) {
            case "hsl":
              return n(parseFloat(l[0]), parseFloat(l[1]) / 100, parseFloat(l[2]) / 100);
            case "rgb":
              return e(Po(l[0]), Po(l[1]), Po(l[2]));
          }
        return (c = ti.get(t)) ? e(c.r, c.g, c.b) : (t != null && t.charAt(0) === "#" && !isNaN(c = parseInt(t.slice(1), 16)) && (t.length === 4 ? (o = (c & 3840) >> 4, o = o >> 4 | o, s = c & 240, s = s >> 4 | s, a = c & 15, a = a << 4 | a) : t.length === 7 && (o = (c & 16711680) >> 16, s = (c & 65280) >> 8, a = c & 255)), e(o, s, a));
      }
      function Ia(t, e, n) {
        var o = Math.min(t /= 255, e /= 255, n /= 255), s = Math.max(t, e, n), a = s - o, u, l, c = (s + o) / 2;
        return a ? (l = c < 0.5 ? a / (s + o) : a / (2 - s - o), t == s ? u = (e - n) / a + (e < n ? 6 : 0) : e == s ? u = (n - t) / a + 2 : u = (t - e) / a + 4, u *= 60) : (u = NaN, l = c > 0 && c < 1 ? 0 : u), new on(u, l, c);
      }
      function za(t, e, n) {
        t = Ao(t), e = Ao(e), n = Ao(n);
        var o = To((0.4124564 * t + 0.3575761 * e + 0.1804375 * n) / Na), s = To((0.2126729 * t + 0.7151522 * e + 0.072175 * n) / Aa), a = To((0.0193339 * t + 0.119192 * e + 0.9503041 * n) / Pa);
        return We(116 * s - 16, 500 * (o - s), 200 * (s - a));
      }
      function Ao(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function Po(t) {
        var e = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(e * 2.55) : e;
      }
      var ti = i.map({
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
        ti.set(t, Oa(e));
      });
      function Gt(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      i.functor = Gt, i.xhr = Lo(Kt);
      function Lo(t) {
        return function(e, n, o) {
          return arguments.length === 2 && typeof n == "function" && (o = n, n = null), ei(e, n, t, o);
        };
      }
      function ei(t, e, n, o) {
        var s = {}, a = i.dispatch("beforesend", "progress", "load", "error"), u = {}, l = new XMLHttpRequest(), c = null;
        this.XDomainRequest && !("withCredentials" in l) && /^(http(s)?:)?\/\//.test(t) && (l = new XDomainRequest()), "onload" in l ? l.onload = l.onerror = d : l.onreadystatechange = function() {
          l.readyState > 3 && d();
        };
        function d() {
          var h = l.status, g;
          if (!h && Hf(l) || h >= 200 && h < 300 || h === 304) {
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
          var g = i.event;
          i.event = h;
          try {
            a.progress.call(s, l);
          } finally {
            i.event = g;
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
          return e != null && l.overrideMimeType && l.overrideMimeType(e), c != null && (l.responseType = c), m != null && s.on("error", m).on("load", function(k) {
            m(null, k);
          }), a.beforesend.call(s, l), l.send(g ?? null), s;
        }, s.abort = function() {
          return l.abort(), s;
        }, i.rebind(s, a, "on"), o == null ? s : s.get(Wf(o));
      }
      function Wf(t) {
        return t.length === 1 ? function(e, n) {
          t(e == null ? n : null);
        } : t;
      }
      function Hf(t) {
        var e = t.responseType;
        return e && e !== "text" ? t.response : t.responseText;
      }
      i.dsv = function(t, e) {
        var n = new RegExp('["' + t + `
]`), o = t.charCodeAt(0);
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
            var k = new Function("d", "return {" + m.map(function(v, _) {
              return JSON.stringify(v) + ": d[" + _ + "]";
            }).join(",") + "}");
            g = h ? function(v, _) {
              return h(k(v), _);
            } : k;
          });
        }, s.parseRows = function(d, h) {
          var g = {}, m = {}, w = [], k = d.length, v = 0, _ = 0, S, T;
          function C() {
            if (v >= k) return m;
            if (T) return T = !1, g;
            var I = v;
            if (d.charCodeAt(I) === 34) {
              for (var R = I; R++ < k; )
                if (d.charCodeAt(R) === 34) {
                  if (d.charCodeAt(R + 1) !== 34) break;
                  ++R;
                }
              v = R + 2;
              var O = d.charCodeAt(R + 1);
              return O === 13 ? (T = !0, d.charCodeAt(R + 2) === 10 && ++v) : O === 10 && (T = !0), d.slice(I + 1, R).replace(/""/g, '"');
            }
            for (; v < k; ) {
              var O = d.charCodeAt(v++), F = 1;
              if (O === 10) T = !0;
              else if (O === 13)
                T = !0, d.charCodeAt(v) === 10 && (++v, ++F);
              else if (O !== o) continue;
              return d.slice(I, v - F);
            }
            return d.slice(I);
          }
          for (; (S = C()) !== m; ) {
            for (var M = []; S !== g && S !== m; )
              M.push(S), S = C();
            h && (M = h(M, _++)) == null || w.push(M);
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
      }, i.csv = i.dsv(",", "text/csv"), i.tsv = i.dsv("	", "text/tab-separated-values");
      var ni, ri, ii, oi, Da = this[xt(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      i.timer = function() {
        si.apply(this, arguments);
      };
      function si(t, e, n) {
        var o = arguments.length;
        o < 2 && (e = 0), o < 3 && (n = Date.now());
        var s = n + e, a = {
          c: t,
          t: s,
          n: null
        };
        return ri ? ri.n = a : ni = a, ri = a, ii || (oi = clearTimeout(oi), ii = 1, Da(Fo)), a;
      }
      function Fo() {
        var t = ja(), e = Ua() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(oi), oi = setTimeout(Fo, e)), ii = 0) : (ii = 1, Da(Fo));
      }
      i.timer.flush = function() {
        ja(), Ua();
      };
      function ja() {
        for (var t = Date.now(), e = ni; e; )
          t >= e.t && e.c(t - e.t) && (e.c = null), e = e.n;
        return t;
      }
      function Ua() {
        for (var t, e = ni, n = 1 / 0; e; )
          e.c ? (e.t < n && (n = e.t), e = (t = e).n) : e = t ? t.n = e.n : ni = e.n;
        return ri = t, n;
      }
      function Oo(t, e) {
        return e - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      i.round = function(t, e) {
        return e ? Math.round(t * (e = Math.pow(10, e))) / e : Math.round(t);
      };
      var Xf = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Kf);
      i.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = i.round(t, Oo(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), Xf[8 + n / 3];
      };
      function Kf(t, e) {
        var n = Math.pow(10, D(8 - e) * 3);
        return {
          scale: e > 8 ? function(o) {
            return o / n;
          } : function(o) {
            return o * n;
          },
          symbol: t
        };
      }
      function Qf(t) {
        var e = t.decimal, n = t.thousands, o = t.grouping, s = t.currency, a = o && n ? function(u, l) {
          for (var c = u.length, d = [], h = 0, g = o[0], m = 0; c > 0 && g > 0 && (m + g + 1 > l && (g = Math.max(1, l - m)), d.push(u.substring(c -= g, c + g)), !((m += g + 1) > l)); )
            g = o[h = (h + 1) % o.length];
          return d.reverse().join(n);
        } : Kt;
        return function(u) {
          var l = Va.exec(u), c = l[1] || " ", d = l[2] || ">", h = l[3] || "-", g = l[4] || "", m = l[5], w = +l[6], k = l[7], v = l[8], _ = l[9], S = 1, T = "", C = "", M = !1, I = !0;
          switch (v && (v = +v.substring(1)), (m || c === "0" && d === "=") && (m = c = "0", d = "="), _) {
            case "n":
              k = !0, _ = "g";
              break;
            case "%":
              S = 100, C = "%", _ = "f";
              break;
            case "p":
              S = 100, C = "%", _ = "r";
              break;
            case "b":
            case "o":
            case "x":
            case "X":
              g === "#" && (T = "0" + _.toLowerCase());
            case "c":
              I = !1;
            case "d":
              M = !0, v = 0;
              break;
            case "s":
              S = -1, _ = "r";
              break;
          }
          g === "$" && (T = s[0], C = s[1]), _ == "r" && !v && (_ = "g"), v != null && (_ == "g" ? v = Math.max(1, Math.min(21, v)) : (_ == "e" || _ == "f") && (v = Math.max(0, Math.min(20, v)))), _ = Zf.get(_) || Jf;
          var R = m && k;
          return function(O) {
            var F = C;
            if (M && O % 1) return "";
            var G = O < 0 || O === 0 && 1 / O < 0 ? (O = -O, "-") : h === "-" ? "" : h;
            if (S < 0) {
              var X = i.formatPrefix(O, v);
              O = X.scale(O), F = X.symbol + C;
            } else
              O *= S;
            O = _(O, v);
            var ut = O.lastIndexOf("."), nt, rt;
            if (ut < 0) {
              var V = I ? O.lastIndexOf("e") : -1;
              V < 0 ? (nt = O, rt = "") : (nt = O.substring(0, V), rt = O.substring(V));
            } else
              nt = O.substring(0, ut), rt = e + O.substring(ut + 1);
            !m && k && (nt = a(nt, 1 / 0));
            var W = T.length + nt.length + rt.length + (R ? 0 : G.length), Z = W < w ? new Array(W = w - W + 1).join(c) : "";
            return R && (nt = a(Z + nt, Z.length ? w - rt.length : 1 / 0)), G += T, O = nt + rt, (d === "<" ? G + O + Z : d === ">" ? Z + G + O : d === "^" ? Z.substring(0, W >>= 1) + G + O + Z.substring(W) : G + (R ? O : Z + O)) + F;
          };
        };
      }
      var Va = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Zf = i.map({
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
          return (t = i.round(t, Oo(t, e))).toFixed(Math.max(0, Math.min(20, Oo(t * (1 + 1e-15), e))));
        }
      });
      function Jf(t) {
        return t + "";
      }
      var mt = i.time = {}, ye = Date;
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
        function o(d) {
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
        t.floor = t, t.round = o, t.ceil = s, t.offset = a, t.range = u;
        var c = t.utc = ai(t);
        return c.floor = c, c.round = ai(o), c.ceil = ai(s), c.offset = ai(a), c.range = l, t;
      }
      function ai(t) {
        return function(e, n) {
          try {
            ye = hn;
            var o = new hn();
            return o._ = e, t(o, n)._;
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
        var n = mt[t] = Un(function(o) {
          return (o = mt.day(o)).setDate(o.getDate() - (o.getDay() + e) % 7), o;
        }, function(o, s) {
          o.setDate(o.getDate() + Math.floor(s) * 7);
        }, function(o) {
          var s = mt.year(o).getDay();
          return Math.floor((mt.dayOfYear(o) + (s + e) % 7) / 7) - (s !== e);
        });
        mt[t + "s"] = n.range, mt[t + "s"].utc = n.utc.range, mt[t + "OfYear"] = function(o) {
          var s = mt.year(o).getDay();
          return Math.floor((mt.dayOfYear(o) + (s + e) % 7) / 7);
        };
      }), mt.week = mt.sunday, mt.weeks = mt.sunday.range, mt.weeks.utc = mt.sunday.utc.range, mt.weekOfYear = mt.sundayOfYear;
      function td(t) {
        var e = t.dateTime, n = t.date, o = t.time, s = t.periods, a = t.days, u = t.shortDays, l = t.months, c = t.shortMonths;
        function d(V) {
          var W = V.length;
          function Z($) {
            for (var Q = [], gt = -1, Ct = 0, At, $t, qt; ++gt < W; )
              V.charCodeAt(gt) === 37 && (Q.push(V.slice(Ct, gt)), ($t = $a[At = V.charAt(++gt)]) != null && (At = V.charAt(++gt)), (qt = M[At]) && (At = qt($, $t ?? (At === "e" ? " " : "0"))), Q.push(At), Ct = gt + 1);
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
              if (Ct = W.charAt(At++), gt = I[Ct in $a ? W.charAt(At++) : Ct], !gt || ($ = gt(V, Z, $)) < 0) return -1;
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
        }, d.multi = d.utc.multi = gd;
        var g = i.map(), m = li(a), w = ui(a), k = li(u), v = ui(u), _ = li(l), S = ui(l), T = li(c), C = ui(c);
        s.forEach(function(V, W) {
          g.set(V.toLowerCase(), W);
        });
        var M = {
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
          X: d(o),
          y: function(V, W) {
            return Ee(V.getFullYear() % 100, W, 2);
          },
          Y: function(V, W) {
            return Ee(V.getFullYear() % 1e4, W, 4);
          },
          Z: hd,
          "%": function() {
            return "%";
          }
        }, I = {
          a: R,
          A: O,
          b: F,
          B: G,
          c: X,
          d: Ya,
          e: Ya,
          H: Ga,
          I: Ga,
          j: ud,
          L: dd,
          m: ld,
          M: cd,
          p: rt,
          S: fd,
          U: nd,
          w: ed,
          W: rd,
          x: ut,
          X: nt,
          y: od,
          Y: id,
          Z: sd,
          "%": pd
        };
        function R(V, W, Z) {
          k.lastIndex = 0;
          var $ = k.exec(W.slice(Z));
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
          return $ ? (V.m = C.get($[0].toLowerCase()), Z + $[0].length) : -1;
        }
        function G(V, W, Z) {
          _.lastIndex = 0;
          var $ = _.exec(W.slice(Z));
          return $ ? (V.m = S.get($[0].toLowerCase()), Z + $[0].length) : -1;
        }
        function X(V, W, Z) {
          return h(V, M.c.toString(), W, Z);
        }
        function ut(V, W, Z) {
          return h(V, M.x.toString(), W, Z);
        }
        function nt(V, W, Z) {
          return h(V, M.X.toString(), W, Z);
        }
        function rt(V, W, Z) {
          var $ = g.get(W.slice(Z, Z += 2).toLowerCase());
          return $ == null ? -1 : (V.p = $, Z);
        }
        return d;
      }
      var $a = {
        "-": "",
        _: " ",
        0: "0"
      }, ie = /^\s*\d+/, Ba = /^%/;
      function Ee(t, e, n) {
        var o = t < 0 ? "-" : "", s = (o ? -t : t) + "", a = s.length;
        return o + (a < n ? new Array(n - a + 1).join(e) + s : s);
      }
      function li(t) {
        return new RegExp("^(?:" + t.map(i.requote).join("|") + ")", "i");
      }
      function ui(t) {
        for (var e = new dt(), n = -1, o = t.length; ++n < o; ) e.set(t[n].toLowerCase(), n);
        return e;
      }
      function ed(t, e, n) {
        ie.lastIndex = 0;
        var o = ie.exec(e.slice(n, n + 1));
        return o ? (t.w = +o[0], n + o[0].length) : -1;
      }
      function nd(t, e, n) {
        ie.lastIndex = 0;
        var o = ie.exec(e.slice(n));
        return o ? (t.U = +o[0], n + o[0].length) : -1;
      }
      function rd(t, e, n) {
        ie.lastIndex = 0;
        var o = ie.exec(e.slice(n));
        return o ? (t.W = +o[0], n + o[0].length) : -1;
      }
      function id(t, e, n) {
        ie.lastIndex = 0;
        var o = ie.exec(e.slice(n, n + 4));
        return o ? (t.y = +o[0], n + o[0].length) : -1;
      }
      function od(t, e, n) {
        ie.lastIndex = 0;
        var o = ie.exec(e.slice(n, n + 2));
        return o ? (t.y = ad(+o[0]), n + o[0].length) : -1;
      }
      function sd(t, e, n) {
        return /^[+-]\d{4}$/.test(e = e.slice(n, n + 5)) ? (t.Z = -e, n + 5) : -1;
      }
      function ad(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function ld(t, e, n) {
        ie.lastIndex = 0;
        var o = ie.exec(e.slice(n, n + 2));
        return o ? (t.m = o[0] - 1, n + o[0].length) : -1;
      }
      function Ya(t, e, n) {
        ie.lastIndex = 0;
        var o = ie.exec(e.slice(n, n + 2));
        return o ? (t.d = +o[0], n + o[0].length) : -1;
      }
      function ud(t, e, n) {
        ie.lastIndex = 0;
        var o = ie.exec(e.slice(n, n + 3));
        return o ? (t.j = +o[0], n + o[0].length) : -1;
      }
      function Ga(t, e, n) {
        ie.lastIndex = 0;
        var o = ie.exec(e.slice(n, n + 2));
        return o ? (t.H = +o[0], n + o[0].length) : -1;
      }
      function cd(t, e, n) {
        ie.lastIndex = 0;
        var o = ie.exec(e.slice(n, n + 2));
        return o ? (t.M = +o[0], n + o[0].length) : -1;
      }
      function fd(t, e, n) {
        ie.lastIndex = 0;
        var o = ie.exec(e.slice(n, n + 2));
        return o ? (t.S = +o[0], n + o[0].length) : -1;
      }
      function dd(t, e, n) {
        ie.lastIndex = 0;
        var o = ie.exec(e.slice(n, n + 3));
        return o ? (t.L = +o[0], n + o[0].length) : -1;
      }
      function hd(t) {
        var e = t.getTimezoneOffset(), n = e > 0 ? "-" : "+", o = D(e) / 60 | 0, s = D(e) % 60;
        return n + Ee(o, "0", 2) + Ee(s, "0", 2);
      }
      function pd(t, e, n) {
        Ba.lastIndex = 0;
        var o = Ba.exec(e.slice(n, n + 1));
        return o ? n + o[0].length : -1;
      }
      function gd(t) {
        for (var e = t.length, n = -1; ++n < e; ) t[n][0] = this(t[n][0]);
        return function(o) {
          for (var s = 0, a = t[s]; !a[1](o); ) a = t[++s];
          return a[0](o);
        };
      }
      i.locale = function(t) {
        return {
          numberFormat: Qf(t),
          timeFormat: td(t)
        };
      };
      var qa = i.locale({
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
      i.format = qa.numberFormat, i.geo = {};
      function Ro() {
      }
      Ro.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          Wa(t, this.t, ci), Wa(ci.s, this.s, this), this.s ? this.t += ci.t : this.s = ci.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var ci = new Ro();
      function Wa(t, e, n) {
        var o = n.s = t + e, s = o - t, a = o - s;
        n.t = t - a + (e - s);
      }
      i.geo.stream = function(t, e) {
        t && Ha.hasOwnProperty(t.type) ? Ha[t.type](t, e) : fi(t, e);
      };
      function fi(t, e) {
        t && Xa.hasOwnProperty(t.type) && Xa[t.type](t, e);
      }
      var Ha = {
        Feature: function(t, e) {
          fi(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var n = t.features, o = -1, s = n.length; ++o < s; ) fi(n[o].geometry, e);
        }
      }, Xa = {
        Sphere: function(t, e) {
          e.sphere();
        },
        Point: function(t, e) {
          t = t.coordinates, e.point(t[0], t[1], t[2]);
        },
        MultiPoint: function(t, e) {
          for (var n = t.coordinates, o = -1, s = n.length; ++o < s; ) t = n[o], e.point(t[0], t[1], t[2]);
        },
        LineString: function(t, e) {
          Io(t.coordinates, e, 0);
        },
        MultiLineString: function(t, e) {
          for (var n = t.coordinates, o = -1, s = n.length; ++o < s; ) Io(n[o], e, 0);
        },
        Polygon: function(t, e) {
          Ka(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var n = t.coordinates, o = -1, s = n.length; ++o < s; ) Ka(n[o], e);
        },
        GeometryCollection: function(t, e) {
          for (var n = t.geometries, o = -1, s = n.length; ++o < s; ) fi(n[o], e);
        }
      };
      function Io(t, e, n) {
        var o = -1, s = t.length - n, a;
        for (e.lineStart(); ++o < s; ) a = t[o], e.point(a[0], a[1], a[2]);
        e.lineEnd();
      }
      function Ka(t, e) {
        var n = -1, o = t.length;
        for (e.polygonStart(); ++n < o; ) Io(t[n], e, 1);
        e.polygonEnd();
      }
      i.geo.area = function(t) {
        return di = 0, i.geo.stream(t, Re), di;
      };
      var di, Vn = new Ro(), Re = {
        sphere: function() {
          di += 4 * Nt;
        },
        point: Et,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: function() {
          Vn.reset(), Re.lineStart = md;
        },
        polygonEnd: function() {
          var t = 2 * Vn;
          di += t < 0 ? 4 * Nt + t : t, Re.lineStart = Re.lineEnd = Re.point = Et;
        }
      };
      function md() {
        var t, e, n, o, s;
        Re.point = function(u, l) {
          Re.point = a, n = (t = u) * kt, o = Math.cos(l = (e = l) * kt / 2 + Nt / 4), s = Math.sin(l);
        };
        function a(u, l) {
          u *= kt, l = l * kt / 2 + Nt / 4;
          var c = u - n, d = c >= 0 ? 1 : -1, h = d * c, g = Math.cos(l), m = Math.sin(l), w = s * m, k = o * g + w * Math.cos(h), v = w * d * Math.sin(h);
          Vn.add(Math.atan2(v, k)), n = u, o = g, s = m;
        }
        Re.lineEnd = function() {
          a(t, e);
        };
      }
      function $n(t) {
        var e = t[0], n = t[1], o = Math.cos(n);
        return [o * Math.cos(e), o * Math.sin(e), Math.sin(n)];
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
        return D(t[0] - e[0]) < ft && D(t[1] - e[1]) < ft;
      }
      i.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, n, o, s, a, u, l, c, d, h, g = {
          point: m,
          lineStart: k,
          lineEnd: v,
          polygonStart: function() {
            g.point = _, g.lineStart = S, g.lineEnd = T, c = 0, Re.polygonStart();
          },
          polygonEnd: function() {
            Re.polygonEnd(), g.point = m, g.lineStart = k, g.lineEnd = v, Vn < 0 ? (t = -(n = 180), e = -(o = 90)) : c > ft ? o = 90 : c < -ft && (e = -90), h[0] = t, h[1] = n;
          }
        };
        function m(R, O) {
          d.push(h = [t = R, n = R]), O < e && (e = O), O > o && (o = O);
        }
        function w(R, O) {
          var F = $n([R * kt, O * kt]);
          if (l) {
            var G = or(l, F), X = [G[1], -G[0], 0], ut = or(X, G);
            gi(ut), ut = mi(ut);
            var nt = R - s, rt = nt > 0 ? 1 : -1, V = ut[0] * Jt * rt, W = D(nt) > 180;
            if (W ^ (rt * s < V && V < rt * R)) {
              var Z = ut[1] * Jt;
              Z > o && (o = Z);
            } else if (V = (V + 360) % 360 - 180, W ^ (rt * s < V && V < rt * R)) {
              var Z = -ut[1] * Jt;
              Z < e && (e = Z);
            } else
              O < e && (e = O), O > o && (o = O);
            W ? R < s ? C(t, R) > C(t, n) && (n = R) : C(R, n) > C(t, n) && (t = R) : n >= t ? (R < t && (t = R), R > n && (n = R)) : R > s ? C(t, R) > C(t, n) && (n = R) : C(R, n) > C(t, n) && (t = R);
          } else
            m(R, O);
          l = F, s = R;
        }
        function k() {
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
          _(a, u), Re.lineEnd(), D(c) > ft && (t = -(n = 180)), h[0] = t, h[1] = n, l = null;
        }
        function C(R, O) {
          return (O -= R) < 0 ? O + 360 : O;
        }
        function M(R, O) {
          return R[0] - O[0];
        }
        function I(R, O) {
          return O[0] <= O[1] ? O[0] <= R && R <= O[1] : R < O[0] || O[1] < R;
        }
        return function(R) {
          o = n = -(t = e = 1 / 0), d = [], i.geo.stream(R, g);
          var O = d.length;
          if (O) {
            d.sort(M);
            for (var F = 1, G = d[0], X, ut = [G]; F < O; ++F)
              X = d[F], I(X[0], G) || I(X[1], G) ? (C(G[0], X[1]) > C(G[0], G[1]) && (G[1] = X[1]), C(X[0], G[1]) > C(G[0], G[1]) && (G[0] = X[0])) : ut.push(G = X);
            for (var nt = -1 / 0, rt, O = ut.length - 1, F = 0, G = ut[O], X; F <= O; G = X, ++F)
              X = ut[F], (rt = C(G[1], X[0])) > nt && (nt = rt, t = X[0], n = G[1]);
          }
          return d = h = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, o]];
        };
      })(), i.geo.centroid = function(t) {
        xr = vi = Bn = Yn = gn = Mn = kn = sn = sr = ar = Tn = 0, i.geo.stream(t, He);
        var e = sr, n = ar, o = Tn, s = e * e + n * n + o * o;
        return s < Xr && (e = Mn, n = kn, o = sn, vi < ft && (e = Bn, n = Yn, o = gn), s = e * e + n * n + o * o, s < Xr) ? [NaN, NaN] : [Math.atan2(n, e) * Jt, En(o / Math.sqrt(s)) * Jt];
      };
      var xr, vi, Bn, Yn, gn, Mn, kn, sn, sr, ar, Tn, He = {
        sphere: Et,
        point: Do,
        lineStart: Qa,
        lineEnd: Za,
        polygonStart: function() {
          He.lineStart = bd;
        },
        polygonEnd: function() {
          He.lineStart = Qa;
        }
      };
      function Do(t, e) {
        t *= kt;
        var n = Math.cos(e *= kt);
        Cr(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function Cr(t, e, n) {
        ++xr, Bn += (t - Bn) / xr, Yn += (e - Yn) / xr, gn += (n - gn) / xr;
      }
      function Qa() {
        var t, e, n;
        He.point = function(s, a) {
          s *= kt;
          var u = Math.cos(a *= kt);
          t = u * Math.cos(s), e = u * Math.sin(s), n = Math.sin(a), He.point = o, Cr(t, e, n);
        };
        function o(s, a) {
          s *= kt;
          var u = Math.cos(a *= kt), l = u * Math.cos(s), c = u * Math.sin(s), d = Math.sin(a), h = Math.atan2(Math.sqrt((h = e * d - n * c) * h + (h = n * l - t * d) * h + (h = t * c - e * l) * h), t * l + e * c + n * d);
          vi += h, Mn += h * (t + (t = l)), kn += h * (e + (e = c)), sn += h * (n + (n = d)), Cr(t, e, n);
        }
      }
      function Za() {
        He.point = Do;
      }
      function bd() {
        var t, e, n, o, s;
        He.point = function(u, l) {
          t = u, e = l, He.point = a, u *= kt;
          var c = Math.cos(l *= kt);
          n = c * Math.cos(u), o = c * Math.sin(u), s = Math.sin(l), Cr(n, o, s);
        }, He.lineEnd = function() {
          a(t, e), He.lineEnd = Za, He.point = Do;
        };
        function a(u, l) {
          u *= kt;
          var c = Math.cos(l *= kt), d = c * Math.cos(u), h = c * Math.sin(u), g = Math.sin(l), m = o * g - s * h, w = s * d - n * g, k = n * h - o * d, v = Math.sqrt(m * m + w * w + k * k), _ = n * d + o * h + s * g, S = v && -Ca(_) / v, T = Math.atan2(v, _);
          sr += S * m, ar += S * w, Tn += S * k, vi += T, Mn += T * (n + (n = d)), kn += T * (o + (o = h)), sn += T * (s + (s = g)), Cr(n, o, s);
        }
      }
      function Ja(t, e) {
        function n(o, s) {
          return o = t(o, s), e(o[0], o[1]);
        }
        return t.invert && e.invert && (n.invert = function(o, s) {
          return o = e.invert(o, s), o && t.invert(o[0], o[1]);
        }), n;
      }
      function Er() {
        return !0;
      }
      function tl(t, e, n, o, s) {
        var a = [], u = [];
        if (t.forEach(function(v) {
          if (!((_ = v.length - 1) <= 0)) {
            var _, S = v[0], T = v[_];
            if (bi(S, T)) {
              s.lineStart();
              for (var C = 0; C < _; ++C) s.point((S = v[C])[0], S[1]);
              s.lineEnd();
              return;
            }
            var M = new yi(S, v, null, !0), I = new yi(S, null, M, !1);
            M.o = I, a.push(M), u.push(I), M = new yi(T, v, null, !1), I = new yi(T, null, M, !0), M.o = I, a.push(M), u.push(I);
          }
        }), u.sort(e), el(a), el(u), !!a.length) {
          for (var l = 0, c = n, d = u.length; l < d; ++l)
            u[l].e = c = !c;
          for (var h = a[0], g, m; ; ) {
            for (var w = h, k = !0; w.v; ) if ((w = w.n) === h) return;
            g = w.z, s.lineStart();
            do {
              if (w.v = w.o.v = !0, w.e) {
                if (k)
                  for (var l = 0, d = g.length; l < d; ++l) s.point((m = g[l])[0], m[1]);
                else
                  o(w.x, w.n.x, 1, s);
                w = w.n;
              } else {
                if (k) {
                  g = w.p.z;
                  for (var l = g.length - 1; l >= 0; --l) s.point((m = g[l])[0], m[1]);
                } else
                  o(w.x, w.p.x, -1, s);
                w = w.p;
              }
              w = w.o, g = w.z, k = !k;
            } while (!w.v);
            s.lineEnd();
          }
        }
      }
      function el(t) {
        if (e = t.length) {
          for (var e, n = 0, o = t[0], s; ++n < e; )
            o.n = s = t[n], s.p = o, o = s;
          o.n = s = t[0], s.p = o;
        }
      }
      function yi(t, e, n, o) {
        this.x = t, this.z = e, this.o = n, this.e = o, this.v = !1, this.n = this.p = null;
      }
      function nl(t, e, n, o) {
        return function(s, a) {
          var u = e(a), l = s.invert(o[0], o[1]), c = {
            point: d,
            lineStart: g,
            lineEnd: m,
            polygonStart: function() {
              c.point = C, c.lineStart = M, c.lineEnd = I, w = [], S = [];
            },
            polygonEnd: function() {
              c.point = d, c.lineStart = g, c.lineEnd = m, w = i.merge(w);
              var R = xd(l, S);
              w.length ? (_ || (a.polygonStart(), _ = !0), tl(w, yd, R, n, a)) : R && (_ || (a.polygonStart(), _ = !0), a.lineStart(), n(null, null, 1, a), a.lineEnd()), _ && (a.polygonEnd(), _ = !1), w = S = null;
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
          var w, k = rl(), v = e(k), _ = !1, S, T;
          function C(R, O) {
            T.push([R, O]);
            var F = s(R, O);
            v.point(F[0], F[1]);
          }
          function M() {
            v.lineStart(), T = [];
          }
          function I() {
            C(T[0][0], T[0][1]), v.lineEnd();
            var R = v.clean(), O = k.buffer(), F, G = O.length;
            if (T.pop(), S.push(T), T = null, !!G) {
              if (R & 1) {
                F = O[0];
                var G = F.length - 1, X = -1, ut;
                if (G > 0) {
                  for (_ || (a.polygonStart(), _ = !0), a.lineStart(); ++X < G; ) a.point((ut = F[X])[0], ut[1]);
                  a.lineEnd();
                }
                return;
              }
              G > 1 && R & 2 && O.push(O.pop().concat(O.shift())), w.push(O.filter(vd));
            }
          }
          return c;
        };
      }
      function vd(t) {
        return t.length > 1;
      }
      function rl() {
        var t = [], e;
        return {
          lineStart: function() {
            t.push(e = []);
          },
          point: function(n, o) {
            e.push([n, o]);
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
      function yd(t, e) {
        return ((t = t.x)[0] < 0 ? t[1] - re - ft : re - t[1]) - ((e = e.x)[0] < 0 ? e[1] - re - ft : re - e[1]);
      }
      var il = nl(Er, _d, Sd, [-Nt, -Nt / 2]);
      function _d(t) {
        var e = NaN, n = NaN, o = NaN, s;
        return {
          lineStart: function() {
            t.lineStart(), s = 1;
          },
          point: function(a, u) {
            var l = a > 0 ? Nt : -Nt, c = D(a - e);
            D(c - Nt) < ft ? (t.point(e, n = (n + u) / 2 > 0 ? re : -re), t.point(o, n), t.lineEnd(), t.lineStart(), t.point(l, n), t.point(a, n), s = 0) : o !== l && c >= Nt && (D(e - o) < ft && (e -= o * ft), D(a - l) < ft && (a -= l * ft), n = wd(e, n, a, u), t.point(o, n), t.lineEnd(), t.lineStart(), t.point(l, n), s = 0), t.point(e = a, n = u), o = l;
          },
          lineEnd: function() {
            t.lineEnd(), e = n = NaN;
          },
          clean: function() {
            return 2 - s;
          }
        };
      }
      function wd(t, e, n, o) {
        var s, a, u = Math.sin(t - n);
        return D(u) > ft ? Math.atan((Math.sin(e) * (a = Math.cos(o)) * Math.sin(n) - Math.sin(o) * (s = Math.cos(e)) * Math.sin(t)) / (s * a * u)) : (e + o) / 2;
      }
      function Sd(t, e, n, o) {
        var s;
        if (t == null)
          s = n * re, o.point(-Nt, s), o.point(0, s), o.point(Nt, s), o.point(Nt, 0), o.point(Nt, -s), o.point(0, -s), o.point(-Nt, -s), o.point(-Nt, 0), o.point(-Nt, s);
        else if (D(t[0] - e[0]) > ft) {
          var a = t[0] < e[0] ? Nt : -Nt;
          s = n * a / 2, o.point(-a, s), o.point(0, s), o.point(a, s);
        } else
          o.point(e[0], e[1]);
      }
      function xd(t, e) {
        var n = t[0], o = t[1], s = [Math.sin(n), -Math.cos(n), 0], a = 0, u = 0;
        Vn.reset();
        for (var l = 0, c = e.length; l < c; ++l) {
          var d = e[l], h = d.length;
          if (h)
            for (var g = d[0], m = g[0], w = g[1] / 2 + Nt / 4, k = Math.sin(w), v = Math.cos(w), _ = 1; ; ) {
              _ === h && (_ = 0), t = d[_];
              var S = t[0], T = t[1] / 2 + Nt / 4, C = Math.sin(T), M = Math.cos(T), I = S - m, R = I >= 0 ? 1 : -1, O = R * I, F = O > Nt, G = k * C;
              if (Vn.add(Math.atan2(G * R * Math.sin(O), v * M + G * Math.cos(O))), a += F ? I + R * Oe : I, F ^ m >= n ^ S >= n) {
                var X = or($n(g), $n(t));
                gi(X);
                var ut = or(s, X);
                gi(ut);
                var nt = (F ^ I >= 0 ? -1 : 1) * En(ut[2]);
                (o > nt || o === nt && (X[0] || X[1])) && (u += F ^ I >= 0 ? 1 : -1);
              }
              if (!_++) break;
              m = S, k = C, v = M, g = t;
            }
        }
        return (a < -ft || a < ft && Vn < -ft) ^ u & 1;
      }
      function Cd(t) {
        var e = Math.cos(t), n = e > 0, o = D(e) > ft, s = Yo(t, 6 * kt);
        return nl(a, u, s, n ? [0, -t] : [-Nt, t - Nt]);
        function a(d, h) {
          return Math.cos(d) * Math.cos(h) > e;
        }
        function u(d) {
          var h, g, m, w, k;
          return {
            lineStart: function() {
              w = m = !1, k = 1;
            },
            point: function(v, _) {
              var S = [v, _], T, C = a(v, _), M = n ? C ? 0 : c(v, _) : C ? c(v + (v < 0 ? Nt : -Nt), _) : 0;
              if (!h && (w = m = C) && d.lineStart(), C !== m && (T = l(h, S), (bi(h, T) || bi(S, T)) && (S[0] += ft, S[1] += ft, C = a(S[0], S[1]))), C !== m)
                k = 0, C ? (d.lineStart(), T = l(S, h), d.point(T[0], T[1])) : (T = l(h, S), d.point(T[0], T[1]), d.lineEnd()), h = T;
              else if (o && h && n ^ C) {
                var I;
                !(M & g) && (I = l(S, h, !0)) && (k = 0, n ? (d.lineStart(), d.point(I[0][0], I[0][1]), d.point(I[1][0], I[1][1]), d.lineEnd()) : (d.point(I[1][0], I[1][1]), d.lineEnd(), d.lineStart(), d.point(I[0][0], I[0][1])));
              }
              C && (!h || !bi(h, S)) && d.point(S[0], S[1]), h = S, m = C, g = M;
            },
            lineEnd: function() {
              m && d.lineEnd(), h = null;
            },
            clean: function() {
              return k | (w && m) << 1;
            }
          };
        }
        function l(d, h, g) {
          var m = $n(d), w = $n(h), k = [1, 0, 0], v = or(m, w), _ = hi(v, v), S = v[0], T = _ - S * S;
          if (!T) return !g && d;
          var C = e * _ / T, M = -e * S / T, I = or(k, v), R = pi(k, C), O = pi(v, M);
          zo(R, O);
          var F = I, G = hi(R, F), X = hi(F, F), ut = G * G - X * (hi(R, R) - 1);
          if (!(ut < 0)) {
            var nt = Math.sqrt(ut), rt = pi(F, (-G - nt) / X);
            if (zo(rt, R), rt = mi(rt), !g) return rt;
            var V = d[0], W = h[0], Z = d[1], $ = h[1], Q;
            W < V && (Q = V, V = W, W = Q);
            var gt = W - V, Ct = D(gt - Nt) < ft, At = Ct || gt < ft;
            if (!Ct && $ < Z && (Q = Z, Z = $, $ = Q), At ? Ct ? Z + $ > 0 ^ rt[1] < (D(rt[0] - V) < ft ? Z : $) : Z <= rt[1] && rt[1] <= $ : gt > Nt ^ (V <= rt[0] && rt[0] <= W)) {
              var $t = pi(F, (-G + nt) / X);
              return zo($t, R), [rt, mi($t)];
            }
          }
        }
        function c(d, h) {
          var g = n ? t : Nt - t, m = 0;
          return d < -g ? m |= 1 : d > g && (m |= 2), h < -g ? m |= 4 : h > g && (m |= 8), m;
        }
      }
      function ol(t, e, n, o) {
        return function(s) {
          var a = s.a, u = s.b, l = a.x, c = a.y, d = u.x, h = u.y, g = 0, m = 1, w = d - l, k = h - c, v;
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
              if (v = e - c, !(!k && v > 0)) {
                if (v /= k, k < 0) {
                  if (v < g) return;
                  v < m && (m = v);
                } else if (k > 0) {
                  if (v > m) return;
                  v > g && (g = v);
                }
                if (v = o - c, !(!k && v < 0)) {
                  if (v /= k, k < 0) {
                    if (v > m) return;
                    v > g && (g = v);
                  } else if (k > 0) {
                    if (v < g) return;
                    v < m && (m = v);
                  }
                  return g > 0 && (s.a = {
                    x: l + g * w,
                    y: c + g * k
                  }), m < 1 && (s.b = {
                    x: l + m * w,
                    y: c + m * k
                  }), s;
                }
              }
            }
          }
        };
      }
      var _i = 1e9;
      i.geo.clipExtent = function() {
        var t, e, n, o, s, a, u = {
          stream: function(l) {
            return s && (s.valid = !1), s = a(l), s.valid = !0, s;
          },
          extent: function(l) {
            return arguments.length ? (a = sl(t = +l[0][0], e = +l[0][1], n = +l[1][0], o = +l[1][1]), s && (s.valid = !1, s = null), u) : [[t, e], [n, o]];
          }
        };
        return u.extent([[0, 0], [960, 500]]);
      };
      function sl(t, e, n, o) {
        return function(l) {
          var c = l, d = rl(), h = ol(t, e, n, o), g, m, w, k = {
            point: T,
            lineStart: ut,
            lineEnd: nt,
            polygonStart: function() {
              l = d, g = [], m = [], X = !0;
            },
            polygonEnd: function() {
              l = c, g = i.merge(g);
              var V = v([t, o]), W = X && V, Z = g.length;
              (W || Z) && (l.polygonStart(), W && (l.lineStart(), _(null, null, 1, l), l.lineEnd()), Z && tl(g, a, V, _, l), l.polygonEnd()), g = m = w = null;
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
                $.point(Q === 0 || Q === 3 ? t : n, Q > 1 ? o : e);
              while ((Q = (Q + Z + 4) % 4) !== gt);
            else
              $.point(W[0], W[1]);
          }
          function S(V, W) {
            return t <= V && V <= n && e <= W && W <= o;
          }
          function T(V, W) {
            S(V, W) && l.point(V, W);
          }
          var C, M, I, R, O, F, G, X;
          function ut() {
            k.point = rt, m && m.push(w = []), G = !0, F = !1, R = O = NaN;
          }
          function nt() {
            g && (rt(C, M), I && F && d.rejoin(), g.push(d.buffer())), k.point = T, F && l.lineEnd();
          }
          function rt(V, W) {
            V = Math.max(-_i, Math.min(_i, V)), W = Math.max(-_i, Math.min(_i, W));
            var Z = S(V, W);
            if (m && w.push([V, W]), G)
              C = V, M = W, I = Z, G = !1, Z && (l.lineStart(), l.point(V, W));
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
          return k;
        };
        function s(l, c) {
          return D(l[0] - t) < ft ? c > 0 ? 0 : 3 : D(l[0] - n) < ft ? c > 0 ? 2 : 1 : D(l[1] - e) < ft ? c > 0 ? 1 : 0 : c > 0 ? 3 : 2;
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
        var e = 0, n = Nt / 3, o = $o(t), s = o(e, n);
        return s.parallels = function(a) {
          return arguments.length ? o(e = a[0] * Nt / 180, n = a[1] * Nt / 180) : [e / Nt * 180, n / Nt * 180];
        }, s;
      }
      function al(t, e) {
        var n = Math.sin(t), o = (n + Math.sin(e)) / 2, s = 1 + n * (2 * o - n), a = Math.sqrt(s) / o;
        function u(l, c) {
          var d = Math.sqrt(s - 2 * o * Math.sin(c)) / o;
          return [d * Math.sin(l *= o), a - d * Math.cos(l)];
        }
        return u.invert = function(l, c) {
          var d = a - c;
          return [Math.atan2(l, d) / o, En((s - (l * l + d * d) * o * o) / (2 * o))];
        }, u;
      }
      (i.geo.conicEqualArea = function() {
        return jo(al);
      }).raw = al, i.geo.albers = function() {
        return i.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
      }, i.geo.albersUsa = function() {
        var t = i.geo.albers(), e = i.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), n = i.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), o, s = {
          point: function(d, h) {
            o = [d, h];
          }
        }, a, u, l;
        function c(d) {
          var h = d[0], g = d[1];
          return o = null, a(h, g), o || (u(h, g), o) || l(h, g), o;
        }
        return c.invert = function(d) {
          var h = t.scale(), g = t.translate(), m = (d[0] - g[0]) / h, w = (d[1] - g[1]) / h;
          return (w >= 0.12 && w < 0.234 && m >= -0.425 && m < -0.214 ? e : w >= 0.166 && w < 0.234 && m >= -0.214 && m < -0.115 ? n : t).invert(d);
        }, c.stream = function(d) {
          var h = t.stream(d), g = e.stream(d), m = n.stream(d);
          return {
            point: function(w, k) {
              h.point(w, k), g.point(w, k), m.point(w, k);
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
          return a = t.translate(d).clipExtent([[g - 0.455 * h, m - 0.238 * h], [g + 0.455 * h, m + 0.238 * h]]).stream(s).point, u = e.translate([g - 0.307 * h, m + 0.201 * h]).clipExtent([[g - 0.425 * h + ft, m + 0.12 * h + ft], [g - 0.214 * h - ft, m + 0.234 * h - ft]]).stream(s).point, l = n.translate([g - 0.205 * h, m + 0.212 * h]).clipExtent([[g - 0.214 * h + ft, m + 0.166 * h + ft], [g - 0.115 * h - ft, m + 0.234 * h - ft]]).stream(s).point, c;
        }, c.scale(1070);
      };
      var Uo, Vo, Nn = {
        point: Et,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: function() {
          Vo = 0, Nn.lineStart = Ed;
        },
        polygonEnd: function() {
          Nn.lineStart = Nn.lineEnd = Nn.point = Et, Uo += D(Vo / 2);
        }
      };
      function Ed() {
        var t, e, n, o;
        Nn.point = function(a, u) {
          Nn.point = s, t = n = a, e = o = u;
        };
        function s(a, u) {
          Vo += o * a - n * u, n = a, o = u;
        }
        Nn.lineEnd = function() {
          s(t, e);
        };
      }
      var wi, Si, xi, Ci, Md = {
        point: kd,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: Et,
        polygonEnd: Et
      };
      function kd(t, e) {
        t < wi && (wi = t), t > xi && (xi = t), e < Si && (Si = e), e > Ci && (Ci = e);
      }
      function Td() {
        var t = ll(4.5), e = [], n = {
          point: o,
          lineStart: function() {
            n.point = s;
          },
          lineEnd: u,
          polygonStart: function() {
            n.lineEnd = l;
          },
          polygonEnd: function() {
            n.lineEnd = u, n.point = o;
          },
          pointRadius: function(c) {
            return t = ll(c), n;
          },
          result: function() {
            if (e.length) {
              var c = e.join("");
              return e = [], c;
            }
          }
        };
        function o(c, d) {
          e.push("M", c, ",", d, t);
        }
        function s(c, d) {
          e.push("M", c, ",", d), n.point = a;
        }
        function a(c, d) {
          e.push("L", c, ",", d);
        }
        function u() {
          n.point = o;
        }
        function l() {
          e.push("Z");
        }
        return n;
      }
      function ll(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var Xe = {
        point: Gn,
        lineStart: ul,
        lineEnd: cl,
        polygonStart: function() {
          Xe.lineStart = Nd;
        },
        polygonEnd: function() {
          Xe.point = Gn, Xe.lineStart = ul, Xe.lineEnd = cl;
        }
      };
      function Gn(t, e) {
        Bn += t, Yn += e, ++gn;
      }
      function ul() {
        var t, e;
        Xe.point = function(o, s) {
          Xe.point = n, Gn(t = o, e = s);
        };
        function n(o, s) {
          var a = o - t, u = s - e, l = Math.sqrt(a * a + u * u);
          Mn += l * (t + o) / 2, kn += l * (e + s) / 2, sn += l, Gn(t = o, e = s);
        }
      }
      function cl() {
        Xe.point = Gn;
      }
      function Nd() {
        var t, e, n, o;
        Xe.point = function(a, u) {
          Xe.point = s, Gn(t = n = a, e = o = u);
        };
        function s(a, u) {
          var l = a - n, c = u - o, d = Math.sqrt(l * l + c * c);
          Mn += d * (n + a) / 2, kn += d * (o + u) / 2, sn += d, d = o * a - n * u, sr += d * (n + a), ar += d * (o + u), Tn += d * 3, Gn(n = a, o = u);
        }
        Xe.lineEnd = function() {
          s(t, e);
        };
      }
      function Ad(t) {
        var e = 4.5, n = {
          point: o,
          lineStart: function() {
            n.point = s;
          },
          lineEnd: u,
          polygonStart: function() {
            n.lineEnd = l;
          },
          polygonEnd: function() {
            n.lineEnd = u, n.point = o;
          },
          pointRadius: function(c) {
            return e = c, n;
          },
          result: Et
        };
        function o(c, d) {
          t.moveTo(c + e, d), t.arc(c, d, e, 0, Oe);
        }
        function s(c, d) {
          t.moveTo(c, d), n.point = a;
        }
        function a(c, d) {
          t.lineTo(c, d);
        }
        function u() {
          n.point = o;
        }
        function l() {
          t.closePath();
        }
        return n;
      }
      function fl(t) {
        var e = 0.5, n = Math.cos(30 * kt), o = 16;
        function s(c) {
          return (o ? u : a)(c);
        }
        function a(c) {
          return hl(c, function(d, h) {
            d = t(d, h), c.point(d[0], d[1]);
          });
        }
        function u(c) {
          var d, h, g, m, w, k, v, _, S, T, C, M, I = {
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
            l(_, S, v, T, C, M, _ = Z[0], S = Z[1], v = rt, T = W[0], C = W[1], M = W[2], o, c), c.point(_, S);
          }
          function G() {
            I.point = R, c.lineEnd();
          }
          function X() {
            O(), I.point = ut, I.lineEnd = nt;
          }
          function ut(rt, V) {
            F(d = rt, V), h = _, g = S, m = T, w = C, k = M, I.point = F;
          }
          function nt() {
            l(_, S, v, T, C, M, h, g, d, m, w, k, o, c), I.lineEnd = G, G();
          }
          return I;
        }
        function l(c, d, h, g, m, w, k, v, _, S, T, C, M, I) {
          var R = k - c, O = v - d, F = R * R + O * O;
          if (F > 4 * e && M--) {
            var G = g + S, X = m + T, ut = w + C, nt = Math.sqrt(G * G + X * X + ut * ut), rt = Math.asin(ut /= nt), V = D(D(ut) - 1) < ft || D(h - _) < ft ? (h + _) / 2 : Math.atan2(X, G), W = t(V, rt), Z = W[0], $ = W[1], Q = Z - c, gt = $ - d, Ct = O * Q - R * gt;
            (Ct * Ct / F > e || D((R * Q + O * gt) / F - 0.5) > 0.3 || g * S + m * T + w * C < n) && (l(c, d, h, g, m, w, Z, $, V, G /= nt, X /= nt, ut, M, I), I.point(Z, $), l(Z, $, V, G, X, ut, k, v, _, S, T, C, M, I));
          }
        }
        return s.precision = function(c) {
          return arguments.length ? (o = (e = c * c) > 0 && 16, s) : Math.sqrt(e);
        }, s;
      }
      i.geo.path = function() {
        var t = 4.5, e, n, o, s, a;
        function u(c) {
          return c && (typeof t == "function" && s.pointRadius(+t.apply(this, arguments)), (!a || !a.valid) && (a = o(s)), i.geo.stream(c, a)), s.result();
        }
        u.area = function(c) {
          return Uo = 0, i.geo.stream(c, o(Nn)), Uo;
        }, u.centroid = function(c) {
          return Bn = Yn = gn = Mn = kn = sn = sr = ar = Tn = 0, i.geo.stream(c, o(Xe)), Tn ? [sr / Tn, ar / Tn] : sn ? [Mn / sn, kn / sn] : gn ? [Bn / gn, Yn / gn] : [NaN, NaN];
        }, u.bounds = function(c) {
          return xi = Ci = -(wi = Si = 1 / 0), i.geo.stream(c, o(Md)), [[wi, Si], [xi, Ci]];
        }, u.projection = function(c) {
          return arguments.length ? (o = (e = c) ? c.stream || Pd(c) : Kt, l()) : e;
        }, u.context = function(c) {
          return arguments.length ? (s = (n = c) == null ? new Td() : new Ad(c), typeof t != "function" && s.pointRadius(t), l()) : n;
        }, u.pointRadius = function(c) {
          return arguments.length ? (t = typeof c == "function" ? c : (s.pointRadius(+c), +c), u) : t;
        };
        function l() {
          return a = null, u;
        }
        return u.projection(i.geo.albersUsa()).context(null);
      };
      function Pd(t) {
        var e = fl(function(n, o) {
          return t([n * Jt, o * Jt]);
        });
        return function(n) {
          return pl(e(n));
        };
      }
      i.geo.transform = function(t) {
        return {
          stream: function(e) {
            var n = new dl(e);
            for (var o in t) n[o] = t[o];
            return n;
          }
        };
      };
      function dl(t) {
        this.stream = t;
      }
      dl.prototype = {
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
      function hl(t, e) {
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
      i.geo.projection = An, i.geo.projectionMutator = $o;
      function An(t) {
        return $o(function() {
          return t;
        })();
      }
      function $o(t) {
        var e, n, o, s = fl(function(F, G) {
          return F = e(F, G), [F[0] * a + w, k - F[1] * a];
        }), a = 150, u = 480, l = 250, c = 0, d = 0, h = 0, g = 0, m = 0, w, k, v = il, _ = Kt, S = null, T = null, C;
        function M(F) {
          return F = o(F[0] * kt, F[1] * kt), [F[0] * a + w, k - F[1] * a];
        }
        function I(F) {
          return F = o.invert((F[0] - w) / a, (k - F[1]) / a), F && [F[0] * Jt, F[1] * Jt];
        }
        M.stream = function(F) {
          return C && (C.valid = !1), C = pl(v(n, s(_(F)))), C.valid = !0, C;
        }, M.clipAngle = function(F) {
          return arguments.length ? (v = F == null ? (S = F, il) : Cd((S = +F) * kt), O()) : S;
        }, M.clipExtent = function(F) {
          return arguments.length ? (T = F, _ = F ? sl(F[0][0], F[0][1], F[1][0], F[1][1]) : Kt, O()) : T;
        }, M.scale = function(F) {
          return arguments.length ? (a = +F, R()) : a;
        }, M.translate = function(F) {
          return arguments.length ? (u = +F[0], l = +F[1], R()) : [u, l];
        }, M.center = function(F) {
          return arguments.length ? (c = F[0] % 360 * kt, d = F[1] % 360 * kt, R()) : [c * Jt, d * Jt];
        }, M.rotate = function(F) {
          return arguments.length ? (h = F[0] % 360 * kt, g = F[1] % 360 * kt, m = F.length > 2 ? F[2] % 360 * kt : 0, R()) : [h * Jt, g * Jt, m * Jt];
        }, i.rebind(M, s, "precision");
        function R() {
          o = Ja(n = Bo(h, g, m), e);
          var F = e(c, d);
          return w = u - F[0] * a, k = l + F[1] * a, O();
        }
        function O() {
          return C && (C.valid = !1, C = null), M;
        }
        return function() {
          return e = t.apply(this, arguments), M.invert = e.invert && I, R();
        };
      }
      function pl(t) {
        return hl(t, function(e, n) {
          t.point(e * kt, n * kt);
        });
      }
      function Mr(t, e) {
        return [t, e];
      }
      (i.geo.equirectangular = function() {
        return An(Mr);
      }).raw = Mr.invert = Mr, i.geo.rotation = function(t) {
        t = Bo(t[0] % 360 * kt, t[1] * kt, t.length > 2 ? t[2] * kt : 0);
        function e(n) {
          return n = t(n[0] * kt, n[1] * kt), n[0] *= Jt, n[1] *= Jt, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * kt, n[1] * kt), n[0] *= Jt, n[1] *= Jt, n;
        }, e;
      };
      function gl(t, e) {
        return [t > Nt ? t - Oe : t < -Nt ? t + Oe : t, e];
      }
      gl.invert = Mr;
      function Bo(t, e, n) {
        return t ? e || n ? Ja(bl(t), vl(e, n)) : bl(t) : e || n ? vl(e, n) : gl;
      }
      function ml(t) {
        return function(e, n) {
          return e += t, [e > Nt ? e - Oe : e < -Nt ? e + Oe : e, n];
        };
      }
      function bl(t) {
        var e = ml(t);
        return e.invert = ml(-t), e;
      }
      function vl(t, e) {
        var n = Math.cos(t), o = Math.sin(t), s = Math.cos(e), a = Math.sin(e);
        function u(l, c) {
          var d = Math.cos(c), h = Math.cos(l) * d, g = Math.sin(l) * d, m = Math.sin(c), w = m * n + h * o;
          return [Math.atan2(g * s - w * a, h * n - m * o), En(w * s + g * a)];
        }
        return u.invert = function(l, c) {
          var d = Math.cos(c), h = Math.cos(l) * d, g = Math.sin(l) * d, m = Math.sin(c), w = m * s - g * a;
          return [Math.atan2(g * s + m * a, h * n + w * o), En(w * n - h * o)];
        }, u;
      }
      i.geo.circle = function() {
        var t = [0, 0], e, n = 6, o;
        function s() {
          var a = typeof t == "function" ? t.apply(this, arguments) : t, u = Bo(-a[0] * kt, -a[1] * kt, 0).invert, l = [];
          return o(null, null, 1, {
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
          return arguments.length ? (o = Yo((e = +a) * kt, n * kt), s) : e;
        }, s.precision = function(a) {
          return arguments.length ? (o = Yo(e * kt, (n = +a) * kt), s) : n;
        }, s.angle(90);
      };
      function Yo(t, e) {
        var n = Math.cos(t), o = Math.sin(t);
        return function(s, a, u, l) {
          var c = u * e;
          s != null ? (s = yl(n, s), a = yl(n, a), (u > 0 ? s < a : s > a) && (s += u * Oe)) : (s = t + u * Oe, a = t - 0.5 * c);
          for (var d, h = s; u > 0 ? h > a : h < a; h -= c)
            l.point((d = mi([n, -o * Math.cos(h), -o * Math.sin(h)]))[0], d[1]);
        };
      }
      function yl(t, e) {
        var n = $n(e);
        n[0] -= t, gi(n);
        var o = Ca(-n[1]);
        return ((-n[2] < 0 ? -o : o) + 2 * Math.PI - ft) % (2 * Math.PI);
      }
      i.geo.distance = function(t, e) {
        var n = (e[0] - t[0]) * kt, o = t[1] * kt, s = e[1] * kt, a = Math.sin(n), u = Math.cos(n), l = Math.sin(o), c = Math.cos(o), d = Math.sin(s), h = Math.cos(s), g;
        return Math.atan2(Math.sqrt((g = h * a) * g + (g = c * d - l * h * u) * g), l * d + c * h * u);
      }, i.geo.graticule = function() {
        var t, e, n, o, s, a, u, l, c = 10, d = c, h = 90, g = 360, m, w, k, v, _ = 2.5;
        function S() {
          return {
            type: "MultiLineString",
            coordinates: T()
          };
        }
        function T() {
          return i.range(Math.ceil(o / h) * h, n, h).map(k).concat(i.range(Math.ceil(l / g) * g, u, g).map(v)).concat(i.range(Math.ceil(e / c) * c, t, c).filter(function(C) {
            return D(C % h) > ft;
          }).map(m)).concat(i.range(Math.ceil(a / d) * d, s, d).filter(function(C) {
            return D(C % g) > ft;
          }).map(w));
        }
        return S.lines = function() {
          return T().map(function(C) {
            return {
              type: "LineString",
              coordinates: C
            };
          });
        }, S.outline = function() {
          return {
            type: "Polygon",
            coordinates: [k(o).concat(v(u).slice(1), k(n).reverse().slice(1), v(l).reverse().slice(1))]
          };
        }, S.extent = function(C) {
          return arguments.length ? S.majorExtent(C).minorExtent(C) : S.minorExtent();
        }, S.majorExtent = function(C) {
          return arguments.length ? (o = +C[0][0], n = +C[1][0], l = +C[0][1], u = +C[1][1], o > n && (C = o, o = n, n = C), l > u && (C = l, l = u, u = C), S.precision(_)) : [[o, l], [n, u]];
        }, S.minorExtent = function(C) {
          return arguments.length ? (e = +C[0][0], t = +C[1][0], a = +C[0][1], s = +C[1][1], e > t && (C = e, e = t, t = C), a > s && (C = a, a = s, s = C), S.precision(_)) : [[e, a], [t, s]];
        }, S.step = function(C) {
          return arguments.length ? S.majorStep(C).minorStep(C) : S.minorStep();
        }, S.majorStep = function(C) {
          return arguments.length ? (h = +C[0], g = +C[1], S) : [h, g];
        }, S.minorStep = function(C) {
          return arguments.length ? (c = +C[0], d = +C[1], S) : [c, d];
        }, S.precision = function(C) {
          return arguments.length ? (_ = +C, m = _l(a, s, 90), w = wl(e, t, _), k = _l(l, u, 90), v = wl(o, n, _), S) : _;
        }, S.majorExtent([[-180, -90 + ft], [180, 90 - ft]]).minorExtent([[-180, -80 - ft], [180, 80 + ft]]);
      };
      function _l(t, e, n) {
        var o = i.range(t, e - ft, n).concat(e);
        return function(s) {
          return o.map(function(a) {
            return [s, a];
          });
        };
      }
      function wl(t, e, n) {
        var o = i.range(t, e - ft, n).concat(e);
        return function(s) {
          return o.map(function(a) {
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
      i.geo.greatArc = function() {
        var t = Go, e, n = qo, o;
        function s() {
          return {
            type: "LineString",
            coordinates: [e || t.apply(this, arguments), o || n.apply(this, arguments)]
          };
        }
        return s.distance = function() {
          return i.geo.distance(e || t.apply(this, arguments), o || n.apply(this, arguments));
        }, s.source = function(a) {
          return arguments.length ? (t = a, e = typeof a == "function" ? null : a, s) : t;
        }, s.target = function(a) {
          return arguments.length ? (n = a, o = typeof a == "function" ? null : a, s) : n;
        }, s.precision = function() {
          return arguments.length ? s : 0;
        }, s;
      }, i.geo.interpolate = function(t, e) {
        return Ld(t[0] * kt, t[1] * kt, e[0] * kt, e[1] * kt);
      };
      function Ld(t, e, n, o) {
        var s = Math.cos(e), a = Math.sin(e), u = Math.cos(o), l = Math.sin(o), c = s * Math.cos(t), d = s * Math.sin(t), h = u * Math.cos(n), g = u * Math.sin(n), m = 2 * Math.asin(Math.sqrt(Ma(o - e) + s * u * Ma(n - t))), w = 1 / Math.sin(m), k = m ? function(v) {
          var _ = Math.sin(v *= m) * w, S = Math.sin(m - v) * w, T = S * c + _ * h, C = S * d + _ * g, M = S * a + _ * l;
          return [Math.atan2(C, T) * Jt, Math.atan2(M, Math.sqrt(T * T + C * C)) * Jt];
        } : function() {
          return [t * Jt, e * Jt];
        };
        return k.distance = m, k;
      }
      i.geo.length = function(t) {
        return Wo = 0, i.geo.stream(t, lr), Wo;
      };
      var Wo, lr = {
        sphere: Et,
        point: Et,
        lineStart: Fd,
        lineEnd: Et,
        polygonStart: Et,
        polygonEnd: Et
      };
      function Fd() {
        var t, e, n;
        lr.point = function(s, a) {
          t = s * kt, e = Math.sin(a *= kt), n = Math.cos(a), lr.point = o;
        }, lr.lineEnd = function() {
          lr.point = lr.lineEnd = Et;
        };
        function o(s, a) {
          var u = Math.sin(a *= kt), l = Math.cos(a), c = D((s *= kt) - t), d = Math.cos(c);
          Wo += Math.atan2(Math.sqrt((c = l * Math.sin(c)) * c + (c = n * u - e * l * d) * c), e * u + n * l * d), t = s, e = u, n = l;
        }
      }
      function kr(t, e) {
        function n(o, s) {
          var a = Math.cos(o), u = Math.cos(s), l = t(a * u);
          return [l * u * Math.sin(o), l * Math.sin(s)];
        }
        return n.invert = function(o, s) {
          var a = Math.sqrt(o * o + s * s), u = e(a), l = Math.sin(u), c = Math.cos(u);
          return [Math.atan2(o * l, a * c), Math.asin(a && s * l / a)];
        }, n;
      }
      var Sl = kr(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (i.geo.azimuthalEqualArea = function() {
        return An(Sl);
      }).raw = Sl;
      var xl = kr(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, Kt);
      (i.geo.azimuthalEquidistant = function() {
        return An(xl);
      }).raw = xl;
      function Cl(t, e) {
        var n = Math.cos(t), o = function(l) {
          return Math.tan(Nt / 4 + l / 2);
        }, s = t === e ? Math.sin(t) : Math.log(n / Math.cos(e)) / Math.log(o(e) / o(t)), a = n * Math.pow(o(t), s) / s;
        if (!s) return Ei;
        function u(l, c) {
          a > 0 ? c < -re + ft && (c = -re + ft) : c > re - ft && (c = re - ft);
          var d = a / Math.pow(o(c), s);
          return [d * Math.sin(s * l), a - d * Math.cos(s * l)];
        }
        return u.invert = function(l, c) {
          var d = a - c, h = xa(s) * Math.sqrt(l * l + d * d);
          return [Math.atan2(l, d) / s, 2 * Math.atan(Math.pow(a / h, 1 / s)) - re];
        }, u;
      }
      (i.geo.conicConformal = function() {
        return jo(Cl);
      }).raw = Cl;
      function El(t, e) {
        var n = Math.cos(t), o = t === e ? Math.sin(t) : (n - Math.cos(e)) / (e - t), s = n / o + t;
        if (D(o) < ft) return Mr;
        function a(u, l) {
          var c = s - l;
          return [c * Math.sin(o * u), s - c * Math.cos(o * u)];
        }
        return a.invert = function(u, l) {
          var c = s - l;
          return [Math.atan2(u, c) / o, s - xa(o) * Math.sqrt(u * u + c * c)];
        }, a;
      }
      (i.geo.conicEquidistant = function() {
        return jo(El);
      }).raw = El;
      var Ml = kr(function(t) {
        return 1 / t;
      }, Math.atan);
      (i.geo.gnomonic = function() {
        return An(Ml);
      }).raw = Ml;
      function Ei(t, e) {
        return [t, Math.log(Math.tan(Nt / 4 + e / 2))];
      }
      Ei.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - re];
      };
      function kl(t) {
        var e = An(t), n = e.scale, o = e.translate, s = e.clipExtent, a;
        return e.scale = function() {
          var u = n.apply(e, arguments);
          return u === e ? a ? e.clipExtent(null) : e : u;
        }, e.translate = function() {
          var u = o.apply(e, arguments);
          return u === e ? a ? e.clipExtent(null) : e : u;
        }, e.clipExtent = function(u) {
          var l = s.apply(e, arguments);
          if (l === e) {
            if (a = u == null) {
              var c = Nt * n(), d = o();
              s([[d[0] - c, d[1] - c], [d[0] + c, d[1] + c]]);
            }
          } else a && (l = null);
          return l;
        }, e.clipExtent(null);
      }
      (i.geo.mercator = function() {
        return kl(Ei);
      }).raw = Ei;
      var Tl = kr(function() {
        return 1;
      }, Math.asin);
      (i.geo.orthographic = function() {
        return An(Tl);
      }).raw = Tl;
      var Nl = kr(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (i.geo.stereographic = function() {
        return An(Nl);
      }).raw = Nl;
      function Ho(t, e) {
        return [Math.log(Math.tan(Nt / 4 + e / 2)), -t];
      }
      Ho.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - re];
      }, (i.geo.transverseMercator = function() {
        var t = kl(Ho), e = t.center, n = t.rotate;
        return t.center = function(o) {
          return o ? e([-o[1], o[0]]) : (o = e(), [o[1], -o[0]]);
        }, t.rotate = function(o) {
          return o ? n([o[0], o[1], o.length > 2 ? o[2] + 90 : 90]) : (o = n(), [o[0], o[1], o[2] - 90]);
        }, n([0, 0, 90]);
      }).raw = Ho, i.geom = {};
      function ur(t) {
        return t[0];
      }
      function Tr(t) {
        return t[1];
      }
      i.geom.hull = function(t) {
        var e = ur, n = Tr;
        if (arguments.length) return o(t);
        function o(s) {
          if (s.length < 3) return [];
          var a = Gt(e), u = Gt(n), l, c = s.length, d = [], h = [];
          for (l = 0; l < c; l++)
            d.push([+a.call(this, s[l], l), +u.call(this, s[l], l), l]);
          for (d.sort(Od), l = 0; l < c; l++) h.push([d[l][0], -d[l][1]]);
          var g = Al(d), m = Al(h), w = m[0] === g[0], k = m[m.length - 1] === g[g.length - 1], v = [];
          for (l = g.length - 1; l >= 0; --l) v.push(s[d[g[l]][2]]);
          for (l = +w; l < m.length - k; ++l) v.push(s[d[m[l]][2]]);
          return v;
        }
        return o.x = function(s) {
          return arguments.length ? (e = s, o) : e;
        }, o.y = function(s) {
          return arguments.length ? (n = s, o) : n;
        }, o;
      };
      function Al(t) {
        for (var e = t.length, n = [0, 1], o = 2, s = 2; s < e; s++) {
          for (; o > 1 && yo(t[n[o - 2]], t[n[o - 1]], t[s]) <= 0; ) --o;
          n[o++] = s;
        }
        return n.slice(0, o);
      }
      function Od(t, e) {
        return t[0] - e[0] || t[1] - e[1];
      }
      i.geom.polygon = function(t) {
        return fn(t, Mi), t;
      };
      var Mi = i.geom.polygon.prototype = [];
      Mi.area = function() {
        for (var t = -1, e = this.length, n, o = this[e - 1], s = 0; ++t < e; )
          n = o, o = this[t], s += n[1] * o[0] - n[0] * o[1];
        return s * 0.5;
      }, Mi.centroid = function(t) {
        var e = -1, n = this.length, o = 0, s = 0, a, u = this[n - 1], l;
        for (arguments.length || (t = -1 / (6 * this.area())); ++e < n; )
          a = u, u = this[e], l = a[0] * u[1] - u[0] * a[1], o += (a[0] + u[0]) * l, s += (a[1] + u[1]) * l;
        return [o * t, s * t];
      }, Mi.clip = function(t) {
        for (var e, n = Pl(t), o = -1, s = this.length - Pl(this), a, u, l = this[s - 1], c, d, h; ++o < s; ) {
          for (e = t.slice(), t.length = 0, c = this[o], d = e[(u = e.length - n) - 1], a = -1; ++a < u; )
            h = e[a], Xo(h, l, c) ? (Xo(d, l, c) || t.push(Ko(d, h, l, c)), t.push(h)) : Xo(d, l, c) && t.push(Ko(d, h, l, c)), d = h;
          n && t.push(t[0]), l = c;
        }
        return t;
      };
      function Xo(t, e, n) {
        return (n[0] - e[0]) * (t[1] - e[1]) < (n[1] - e[1]) * (t[0] - e[0]);
      }
      function Ko(t, e, n, o) {
        var s = t[0], a = n[0], u = e[0] - s, l = o[0] - a, c = t[1], d = n[1], h = e[1] - c, g = o[1] - d, m = (l * (c - d) - g * (s - a)) / (g * u - l * h);
        return [s + m * u, c + m * h];
      }
      function Pl(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var cr, qn, fr, Ll = [], Qo, Nr, Fl = [];
      function Rd() {
        Ni(this), this.edge = this.site = this.circle = null;
      }
      function Ol(t) {
        var e = Ll.pop() || new Rd();
        return e.site = t, e;
      }
      function Zo(t) {
        hr(t), fr.remove(t), Ll.push(t), Ni(t);
      }
      function Id(t) {
        var e = t.circle, n = e.x, o = e.cy, s = {
          x: n,
          y: o
        }, a = t.P, u = t.N, l = [t];
        Zo(t);
        for (var c = a; c.circle && D(n - c.circle.x) < ft && D(o - c.circle.cy) < ft; )
          a = c.P, l.unshift(c), Zo(c), c = a;
        l.unshift(c), hr(c);
        for (var d = u; d.circle && D(n - d.circle.x) < ft && D(o - d.circle.cy) < ft; )
          u = d.N, l.push(d), Zo(d), d = u;
        l.push(d), hr(d);
        var h = l.length, g;
        for (g = 1; g < h; ++g)
          d = l[g], c = l[g - 1], ki(d.edge, c.site, d.site, s);
        c = l[0], d = l[h - 1], d.edge = Ar(c.site, d.site, null, s), dr(c), dr(d);
      }
      function zd(t) {
        for (var e = t.x, n = t.y, o, s, a, u, l = fr._; l; )
          if (a = Rl(l, n) - e, a > ft) l = l.L;
          else if (u = e - Dd(l, n), u > ft) {
            if (!l.R) {
              o = l;
              break;
            }
            l = l.R;
          } else {
            a > -ft ? (o = l.P, s = l) : u > -ft ? (o = l, s = l.N) : o = s = l;
            break;
          }
        var c = Ol(t);
        if (fr.insert(o, c), !(!o && !s)) {
          if (o === s) {
            hr(o), s = Ol(o.site), fr.insert(c, s), c.edge = s.edge = Ar(o.site, c.site), dr(o), dr(s);
            return;
          }
          if (!s) {
            c.edge = Ar(o.site, c.site);
            return;
          }
          hr(o), hr(s);
          var d = o.site, h = d.x, g = d.y, m = t.x - h, w = t.y - g, k = s.site, v = k.x - h, _ = k.y - g, S = 2 * (m * _ - w * v), T = m * m + w * w, C = v * v + _ * _, M = {
            x: (_ * T - w * C) / S + h,
            y: (m * C - v * T) / S + g
          };
          ki(s.edge, d, k, M), c.edge = Ar(d, t, null, M), s.edge = Ar(t, k, null, M), dr(o), dr(s);
        }
      }
      function Rl(t, e) {
        var n = t.site, o = n.x, s = n.y, a = s - e;
        if (!a) return o;
        var u = t.P;
        if (!u) return -1 / 0;
        n = u.site;
        var l = n.x, c = n.y, d = c - e;
        if (!d) return l;
        var h = l - o, g = 1 / a - 1 / d, m = h / d;
        return g ? (-m + Math.sqrt(m * m - 2 * g * (h * h / (-2 * d) - c + d / 2 + s - a / 2))) / g + o : (o + l) / 2;
      }
      function Dd(t, e) {
        var n = t.N;
        if (n) return Rl(n, e);
        var o = t.site;
        return o.y === e ? o.x : 1 / 0;
      }
      function Il(t) {
        this.site = t, this.edges = [];
      }
      Il.prototype.prepare = function() {
        for (var t = this.edges, e = t.length, n; e--; )
          n = t[e].edge, (!n.b || !n.a) && t.splice(e, 1);
        return t.sort(zl), t.length;
      };
      function jd(t) {
        for (var e = t[0][0], n = t[1][0], o = t[0][1], s = t[1][1], a, u, l, c, d = qn, h = d.length, g, m, w, k, v, _; h--; )
          if (g = d[h], !(!g || !g.prepare()))
            for (w = g.edges, k = w.length, m = 0; m < k; )
              _ = w[m].end(), l = _.x, c = _.y, v = w[++m % k].start(), a = v.x, u = v.y, (D(l - a) > ft || D(c - u) > ft) && (w.splice(m, 0, new Ti(Bd(g.site, _, D(l - e) < ft && s - c > ft ? {
                x: e,
                y: D(a - e) < ft ? u : s
              } : D(c - s) < ft && n - l > ft ? {
                x: D(u - s) < ft ? a : n,
                y: s
              } : D(l - n) < ft && c - o > ft ? {
                x: n,
                y: D(a - n) < ft ? u : o
              } : D(c - o) < ft && l - e > ft ? {
                x: D(u - o) < ft ? a : e,
                y: o
              } : null), g.site, null)), ++k);
      }
      function zl(t, e) {
        return e.angle - t.angle;
      }
      function Ud() {
        Ni(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function dr(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var o = e.site, s = t.site, a = n.site;
          if (o !== a) {
            var u = s.x, l = s.y, c = o.x - u, d = o.y - l, h = a.x - u, _ = a.y - l, g = 2 * (c * _ - d * h);
            if (!(g >= -Xr)) {
              var m = c * c + d * d, w = h * h + _ * _, k = (_ * m - d * w) / g, v = (c * w - h * m) / g, _ = v + l, S = Fl.pop() || new Ud();
              S.arc = t, S.site = s, S.x = k + u, S.y = _ + Math.sqrt(k * k + v * v), S.cy = _, t.circle = S;
              for (var T = null, C = Nr._; C; )
                if (S.y < C.y || S.y === C.y && S.x <= C.x)
                  if (C.L) C = C.L;
                  else {
                    T = C.P;
                    break;
                  }
                else if (C.R) C = C.R;
                else {
                  T = C;
                  break;
                }
              Nr.insert(T, S), T || (Qo = S);
            }
          }
        }
      }
      function hr(t) {
        var e = t.circle;
        e && (e.P || (Qo = e.N), Nr.remove(e), Fl.push(e), Ni(e), t.circle = null);
      }
      function Vd(t) {
        for (var e = cr, n = ol(t[0][0], t[0][1], t[1][0], t[1][1]), o = e.length, s; o--; )
          s = e[o], (!$d(s, t) || !n(s) || D(s.a.x - s.b.x) < ft && D(s.a.y - s.b.y) < ft) && (s.a = s.b = null, e.splice(o, 1));
      }
      function $d(t, e) {
        var n = t.b;
        if (n) return !0;
        var o = t.a, s = e[0][0], a = e[1][0], u = e[0][1], l = e[1][1], c = t.l, d = t.r, h = c.x, g = c.y, m = d.x, w = d.y, k = (h + m) / 2, v = (g + w) / 2, _, S;
        if (w === g) {
          if (k < s || k >= a) return;
          if (h > m) {
            if (!o) o = {
              x: k,
              y: u
            };
            else if (o.y >= l) return;
            n = {
              x: k,
              y: l
            };
          } else {
            if (!o) o = {
              x: k,
              y: l
            };
            else if (o.y < u) return;
            n = {
              x: k,
              y: u
            };
          }
        } else if (_ = (h - m) / (w - g), S = v - _ * k, _ < -1 || _ > 1)
          if (h > m) {
            if (!o) o = {
              x: (u - S) / _,
              y: u
            };
            else if (o.y >= l) return;
            n = {
              x: (l - S) / _,
              y: l
            };
          } else {
            if (!o) o = {
              x: (l - S) / _,
              y: l
            };
            else if (o.y < u) return;
            n = {
              x: (u - S) / _,
              y: u
            };
          }
        else if (g < w) {
          if (!o) o = {
            x: s,
            y: _ * s + S
          };
          else if (o.x >= a) return;
          n = {
            x: a,
            y: _ * a + S
          };
        } else {
          if (!o) o = {
            x: a,
            y: _ * a + S
          };
          else if (o.x < s) return;
          n = {
            x: s,
            y: _ * s + S
          };
        }
        return t.a = o, t.b = n, !0;
      }
      function Dl(t, e) {
        this.l = t, this.r = e, this.a = this.b = null;
      }
      function Ar(t, e, n, o) {
        var s = new Dl(t, e);
        return cr.push(s), n && ki(s, t, e, n), o && ki(s, e, t, o), qn[t.i].edges.push(new Ti(s, t, e)), qn[e.i].edges.push(new Ti(s, e, t)), s;
      }
      function Bd(t, e, n) {
        var o = new Dl(t, null);
        return o.a = e, o.b = n, cr.push(o), o;
      }
      function ki(t, e, n, o) {
        !t.a && !t.b ? (t.a = o, t.l = e, t.r = n) : t.l === n ? t.b = o : t.a = o;
      }
      function Ti(t, e, n) {
        var o = t.a, s = t.b;
        this.edge = t, this.site = e, this.angle = n ? Math.atan2(n.y - e.y, n.x - e.x) : t.l === e ? Math.atan2(s.x - o.x, o.y - s.y) : Math.atan2(o.x - s.x, s.y - o.y);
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
          var n, o, s;
          if (t) {
            if (e.P = t, e.N = t.N, t.N && (t.N.P = e), t.N = e, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = e;
            } else
              t.R = e;
            n = t;
          } else this._ ? (t = jl(this._), e.P = null, e.N = t, t.P = t.L = e, n = t) : (e.P = e.N = null, this._ = e, n = null);
          for (e.L = e.R = null, e.U = n, e.C = !0, t = e; n && n.C; )
            o = n.U, n === o.L ? (s = o.R, s && s.C ? (n.C = s.C = !1, o.C = !0, t = o) : (t === n.R && (Pr(this, n), t = n, n = t.U), n.C = !1, o.C = !0, Lr(this, o))) : (s = o.L, s && s.C ? (n.C = s.C = !1, o.C = !0, t = o) : (t === n.L && (Lr(this, n), t = n, n = t.U), n.C = !1, o.C = !0, Pr(this, o))), n = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var e = t.U, n, o = t.L, s = t.R, a, u;
          if (o ? s ? a = jl(s) : a = o : a = s, e ? e.L === t ? e.L = a : e.R = a : this._ = a, o && s ? (u = a.C, a.C = t.C, a.L = o, o.U = a, a !== s ? (e = a.U, a.U = t.U, t = a.R, e.L = t, a.R = s, s.U = a) : (a.U = e, e = a, t = a.R)) : (u = t.C, t = a), t && (t.U = e), !u) {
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
        var n = e, o = e.R, s = n.U;
        s ? s.L === n ? s.L = o : s.R = o : t._ = o, o.U = s, n.U = o, n.R = o.L, n.R && (n.R.U = n), o.L = n;
      }
      function Lr(t, e) {
        var n = e, o = e.L, s = n.U;
        s ? s.L === n ? s.L = o : s.R = o : t._ = o, o.U = s, n.U = o, n.L = o.R, n.L && (n.L.U = n), o.R = n;
      }
      function jl(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function ts(t, e) {
        var n = t.sort(Yd).pop(), o, s, a;
        for (cr = [], qn = new Array(t.length), fr = new Jo(), Nr = new Jo(); ; )
          if (a = Qo, n && (!a || n.y < a.y || n.y === a.y && n.x < a.x))
            (n.x !== o || n.y !== s) && (qn[n.i] = new Il(n), zd(n), o = n.x, s = n.y), n = t.pop();
          else if (a)
            Id(a.arc);
          else
            break;
        e && (Vd(e), jd(e));
        var u = {
          cells: qn,
          edges: cr
        };
        return fr = Nr = cr = qn = null, u;
      }
      function Yd(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      i.geom.voronoi = function(t) {
        var e = ur, n = Tr, o = e, s = n, a = Ai;
        if (t) return u(t);
        function u(c) {
          var d = new Array(c.length), h = a[0][0], g = a[0][1], m = a[1][0], w = a[1][1];
          return ts(l(c), a).cells.forEach(function(k, v) {
            var _ = k.edges, S = k.site, T = d[v] = _.length ? _.map(function(C) {
              var M = C.start();
              return [M.x, M.y];
            }) : S.x >= h && S.x <= m && S.y >= g && S.y <= w ? [[h, w], [m, w], [m, g], [h, g]] : [];
            T.point = c[v];
          }), d;
        }
        function l(c) {
          return c.map(function(d, h) {
            return {
              x: Math.round(o(d, h) / ft) * ft,
              y: Math.round(s(d, h) / ft) * ft,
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
            for (var m = h.site, w = h.edges.sort(zl), k = -1, v = w.length, _, S = w[v - 1].edge, T = S.l === m ? S.r : S.l; ++k < v; )
              _ = T, S = w[k].edge, T = S.l === m ? S.r : S.l, g < _.i && g < T.i && Gd(m, _, T) < 0 && d.push([c[g], c[_.i], c[T.i]]);
          }), d;
        }, u.x = function(c) {
          return arguments.length ? (o = Gt(e = c), u) : e;
        }, u.y = function(c) {
          return arguments.length ? (s = Gt(n = c), u) : n;
        }, u.clipExtent = function(c) {
          return arguments.length ? (a = c ?? Ai, u) : a === Ai ? null : a;
        }, u.size = function(c) {
          return arguments.length ? u.clipExtent(c && [[0, 0], c]) : a === Ai ? null : a && a[1];
        }, u;
      };
      var Ai = [[-1e6, -1e6], [1e6, 1e6]];
      function Gd(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      i.geom.delaunay = function(t) {
        return i.geom.voronoi().triangles(t);
      }, i.geom.quadtree = function(t, e, n, o, s) {
        var a = ur, u = Tr, l;
        if (l = arguments.length)
          return a = qd, u = Wd, l === 3 && (s = n, o = e, n = e = 0), c(t);
        function c(d) {
          var h, g = Gt(a), m = Gt(u), w, k, v, _, S, T, C, M;
          if (e != null)
            S = e, T = n, C = o, M = s;
          else if (C = M = -(S = T = 1 / 0), w = [], k = [], _ = d.length, l) for (v = 0; v < _; ++v)
            h = d[v], h.x < S && (S = h.x), h.y < T && (T = h.y), h.x > C && (C = h.x), h.y > M && (M = h.y), w.push(h.x), k.push(h.y);
          else for (v = 0; v < _; ++v) {
            var I = +g(h = d[v], v), R = +m(h, v);
            I < S && (S = I), R < T && (T = R), I > C && (C = I), R > M && (M = R), w.push(I), k.push(R);
          }
          var O = C - S, F = M - T;
          O > F ? M = T + O : C = S + F;
          function G(nt, rt, V, W, Z, $, Q, gt) {
            if (!(isNaN(V) || isNaN(W)))
              if (nt.leaf) {
                var Ct = nt.x, At = nt.y;
                if (Ct != null)
                  if (D(Ct - V) + D(At - W) < 0.01)
                    X(nt, rt, V, W, Z, $, Q, gt);
                  else {
                    var $t = nt.point;
                    nt.x = nt.y = nt.point = null, X(nt, $t, Ct, At, Z, $, Q, gt), X(nt, rt, V, W, Z, $, Q, gt);
                  }
                else
                  nt.x = V, nt.y = W, nt.point = rt;
              } else
                X(nt, rt, V, W, Z, $, Q, gt);
          }
          function X(nt, rt, V, W, Z, $, Q, gt) {
            var Ct = (Z + Q) * 0.5, At = ($ + gt) * 0.5, $t = V >= Ct, qt = W >= At, we = qt << 1 | $t;
            nt.leaf = !1, nt = nt.nodes[we] || (nt.nodes[we] = Ul()), $t ? Z = Ct : Q = Ct, qt ? $ = At : gt = At, G(nt, rt, V, W, Z, $, Q, gt);
          }
          var ut = Ul();
          if (ut.add = function(nt) {
            G(ut, nt, +g(nt, ++v), +m(nt, v), S, T, C, M);
          }, ut.visit = function(nt) {
            Fr(nt, ut, S, T, C, M);
          }, ut.find = function(nt) {
            return Hd(ut, nt[0], nt[1], S, T, C, M);
          }, v = -1, e == null) {
            for (; ++v < _; )
              G(ut, d[v], w[v], k[v], S, T, C, M);
            --v;
          } else d.forEach(ut.add);
          return w = k = d = h = null, ut;
        }
        return c.x = function(d) {
          return arguments.length ? (a = d, c) : a;
        }, c.y = function(d) {
          return arguments.length ? (u = d, c) : u;
        }, c.extent = function(d) {
          return arguments.length ? (d == null ? e = n = o = s = null : (e = +d[0][0], n = +d[0][1], o = +d[1][0], s = +d[1][1]), c) : e == null ? null : [[e, n], [o, s]];
        }, c.size = function(d) {
          return arguments.length ? (d == null ? e = n = o = s = null : (e = n = 0, o = +d[0], s = +d[1]), c) : e == null ? null : [o - e, s - n];
        }, c;
      };
      function qd(t) {
        return t.x;
      }
      function Wd(t) {
        return t.y;
      }
      function Ul() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function Fr(t, e, n, o, s, a) {
        if (!t(e, n, o, s, a)) {
          var u = (n + s) * 0.5, l = (o + a) * 0.5, c = e.nodes;
          c[0] && Fr(t, c[0], n, o, u, l), c[1] && Fr(t, c[1], u, o, s, l), c[2] && Fr(t, c[2], n, l, u, a), c[3] && Fr(t, c[3], u, l, s, a);
        }
      }
      function Hd(t, e, n, o, s, a, u) {
        var l = 1 / 0, c;
        return (function d(h, g, m, w, k) {
          if (!(g > a || m > u || w < o || k < s)) {
            if (v = h.point) {
              var v, _ = e - h.x, S = n - h.y, T = _ * _ + S * S;
              if (T < l) {
                var C = Math.sqrt(l = T);
                o = e - C, s = n - C, a = e + C, u = n + C, c = v;
              }
            }
            for (var M = h.nodes, I = (g + w) * 0.5, R = (m + k) * 0.5, O = e >= I, F = n >= R, G = F << 1 | O, X = G + 4; G < X; ++G)
              if (h = M[G & 3]) switch (G & 3) {
                case 0:
                  d(h, g, m, I, R);
                  break;
                case 1:
                  d(h, I, m, w, R);
                  break;
                case 2:
                  d(h, g, R, I, k);
                  break;
                case 3:
                  d(h, I, R, w, k);
                  break;
              }
          }
        })(t, o, s, a, u), c;
      }
      i.interpolateRgb = es;
      function es(t, e) {
        t = i.rgb(t), e = i.rgb(e);
        var n = t.r, o = t.g, s = t.b, a = e.r - n, u = e.g - o, l = e.b - s;
        return function(c) {
          return "#" + ir(Math.round(n + a * c)) + ir(Math.round(o + u * c)) + ir(Math.round(s + l * c));
        };
      }
      i.interpolateObject = Vl;
      function Vl(t, e) {
        var n = {}, o = {}, s;
        for (s in t)
          s in e ? n[s] = Wn(t[s], e[s]) : o[s] = t[s];
        for (s in e)
          s in t || (o[s] = e[s]);
        return function(a) {
          for (s in n) o[s] = n[s](a);
          return o;
        };
      }
      i.interpolateNumber = mn;
      function mn(t, e) {
        return t = +t, e = +e, function(n) {
          return t * (1 - n) + e * n;
        };
      }
      i.interpolateString = $l;
      function $l(t, e) {
        var n = ns.lastIndex = rs.lastIndex = 0, o, s, a, u = -1, l = [], c = [];
        for (t = t + "", e = e + ""; (o = ns.exec(t)) && (s = rs.exec(e)); )
          (a = s.index) > n && (a = e.slice(n, a), l[u] ? l[u] += a : l[++u] = a), (o = o[0]) === (s = s[0]) ? l[u] ? l[u] += s : l[++u] = s : (l[++u] = null, c.push({
            i: u,
            x: mn(o, s)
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
      i.interpolate = Wn;
      function Wn(t, e) {
        for (var n = i.interpolators.length, o; --n >= 0 && !(o = i.interpolators[n](t, e)); ) ;
        return o;
      }
      i.interpolators = [function(t, e) {
        var n = typeof e;
        return (n === "string" ? ti.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? es : $l : e instanceof jn ? es : Array.isArray(e) ? Pi : n === "object" && isNaN(e) ? Vl : mn)(t, e);
      }], i.interpolateArray = Pi;
      function Pi(t, e) {
        var n = [], o = [], s = t.length, a = e.length, u = Math.min(t.length, e.length), l;
        for (l = 0; l < u; ++l) n.push(Wn(t[l], e[l]));
        for (; l < s; ++l) o[l] = t[l];
        for (; l < a; ++l) o[l] = e[l];
        return function(c) {
          for (l = 0; l < u; ++l) o[l] = n[l](c);
          return o;
        };
      }
      var Bl = function() {
        return Kt;
      }, Xd = i.map({
        linear: Bl,
        poly: eh,
        quad: function() {
          return Zd;
        },
        cubic: function() {
          return Jd;
        },
        sin: function() {
          return nh;
        },
        exp: function() {
          return rh;
        },
        circle: function() {
          return ih;
        },
        elastic: oh,
        back: sh,
        bounce: function() {
          return ah;
        }
      }), Kd = i.map({
        in: Kt,
        out: Yl,
        "in-out": Gl,
        "out-in": function(t) {
          return Gl(Yl(t));
        }
      });
      i.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, o = e >= 0 ? t.slice(e + 1) : "in";
        return n = Xd.get(n) || Bl, o = Kd.get(o) || Kt, Qd(o(n.apply(null, f.call(arguments, 1))));
      };
      function Qd(t) {
        return function(e) {
          return e <= 0 ? 0 : e >= 1 ? 1 : t(e);
        };
      }
      function Yl(t) {
        return function(e) {
          return 1 - t(1 - e);
        };
      }
      function Gl(t) {
        return function(e) {
          return 0.5 * (e < 0.5 ? t(2 * e) : 2 - t(2 - 2 * e));
        };
      }
      function Zd(t) {
        return t * t;
      }
      function Jd(t) {
        return t * t * t;
      }
      function th(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var e = t * t, n = e * t;
        return 4 * (t < 0.5 ? n : 3 * (t - e) + n - 0.75);
      }
      function eh(t) {
        return function(e) {
          return Math.pow(e, t);
        };
      }
      function nh(t) {
        return 1 - Math.cos(t * re);
      }
      function rh(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function ih(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function oh(t, e) {
        var n;
        return arguments.length < 2 && (e = 0.45), arguments.length ? n = e / Oe * Math.asin(1 / t) : (t = 1, n = e / 4), function(o) {
          return 1 + t * Math.pow(2, -10 * o) * Math.sin((o - n) * Oe / e);
        };
      }
      function sh(t) {
        return t || (t = 1.70158), function(e) {
          return e * e * ((t + 1) * e - t);
        };
      }
      function ah(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      i.interpolateHcl = lh;
      function lh(t, e) {
        t = i.hcl(t), e = i.hcl(e);
        var n = t.h, o = t.c, s = t.l, a = e.h - n, u = e.c - o, l = e.l - s;
        return isNaN(u) && (u = 0, o = isNaN(o) ? e.c : o), isNaN(a) ? (a = 0, n = isNaN(n) ? e.h : n) : a > 180 ? a -= 360 : a < -180 && (a += 360), function(c) {
          return Eo(n + a * c, o + u * c, s + l * c) + "";
        };
      }
      i.interpolateHsl = uh;
      function uh(t, e) {
        t = i.hsl(t), e = i.hsl(e);
        var n = t.h, o = t.s, s = t.l, a = e.h - n, u = e.s - o, l = e.l - s;
        return isNaN(u) && (u = 0, o = isNaN(o) ? e.s : o), isNaN(a) ? (a = 0, n = isNaN(n) ? e.h : n) : a > 180 ? a -= 360 : a < -180 && (a += 360), function(c) {
          return xo(n + a * c, o + u * c, s + l * c) + "";
        };
      }
      i.interpolateLab = ch;
      function ch(t, e) {
        t = i.lab(t), e = i.lab(e);
        var n = t.l, o = t.a, s = t.b, a = e.l - n, u = e.a - o, l = e.b - s;
        return function(c) {
          return La(n + a * c, o + u * c, s + l * c) + "";
        };
      }
      i.interpolateRound = ql;
      function ql(t, e) {
        return e -= t, function(n) {
          return Math.round(t + e * n);
        };
      }
      i.transform = function(t) {
        var e = b.createElementNS(i.ns.prefix.svg, "g");
        return (i.transform = function(n) {
          if (n != null) {
            e.setAttribute("transform", n);
            var o = e.transform.baseVal.consolidate();
          }
          return new Wl(o ? o.matrix : dh);
        })(t);
      };
      function Wl(t) {
        var e = [t.a, t.b], n = [t.c, t.d], o = Xl(e), s = Hl(e, n), a = Xl(fh(n, e, -s)) || 0;
        e[0] * n[1] < n[0] * e[1] && (e[0] *= -1, e[1] *= -1, o *= -1, s *= -1), this.rotate = (o ? Math.atan2(e[1], e[0]) : Math.atan2(-n[0], n[1])) * Jt, this.translate = [t.e, t.f], this.scale = [o, a], this.skew = a ? Math.atan2(s, a) * Jt : 0;
      }
      Wl.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function Hl(t, e) {
        return t[0] * e[0] + t[1] * e[1];
      }
      function Xl(t) {
        var e = Math.sqrt(Hl(t, t));
        return e && (t[0] /= e, t[1] /= e), e;
      }
      function fh(t, e, n) {
        return t[0] += n * e[0], t[1] += n * e[1], t;
      }
      var dh = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      i.interpolateTransform = Kl;
      function pr(t) {
        return t.length ? t.pop() + "," : "";
      }
      function hh(t, e, n, o) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var s = n.push("translate(", null, ",", null, ")");
          o.push({
            i: s - 4,
            x: mn(t[0], e[0])
          }, {
            i: s - 2,
            x: mn(t[1], e[1])
          });
        } else (e[0] || e[1]) && n.push("translate(" + e + ")");
      }
      function ph(t, e, n, o) {
        t !== e ? (t - e > 180 ? e += 360 : e - t > 180 && (t += 360), o.push({
          i: n.push(pr(n) + "rotate(", null, ")") - 2,
          x: mn(t, e)
        })) : e && n.push(pr(n) + "rotate(" + e + ")");
      }
      function gh(t, e, n, o) {
        t !== e ? o.push({
          i: n.push(pr(n) + "skewX(", null, ")") - 2,
          x: mn(t, e)
        }) : e && n.push(pr(n) + "skewX(" + e + ")");
      }
      function mh(t, e, n, o) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var s = n.push(pr(n) + "scale(", null, ",", null, ")");
          o.push({
            i: s - 4,
            x: mn(t[0], e[0])
          }, {
            i: s - 2,
            x: mn(t[1], e[1])
          });
        } else (e[0] !== 1 || e[1] !== 1) && n.push(pr(n) + "scale(" + e + ")");
      }
      function Kl(t, e) {
        var n = [], o = [];
        return t = i.transform(t), e = i.transform(e), hh(t.translate, e.translate, n, o), ph(t.rotate, e.rotate, n, o), gh(t.skew, e.skew, n, o), mh(t.scale, e.scale, n, o), t = e = null, function(s) {
          for (var a = -1, u = o.length, l; ++a < u; ) n[(l = o[a]).i] = l.x(s);
          return n.join("");
        };
      }
      function bh(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return (n - t) / e;
        };
      }
      function vh(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return Math.max(0, Math.min(1, (n - t) / e));
        };
      }
      i.layout = {}, i.layout.bundle = function() {
        return function(t) {
          for (var e = [], n = -1, o = t.length; ++n < o; ) e.push(yh(t[n]));
          return e;
        };
      };
      function yh(t) {
        for (var e = t.source, n = t.target, o = _h(e, n), s = [e]; e !== o; )
          e = e.parent, s.push(e);
        for (var a = s.length; n !== o; )
          s.splice(a, 0, n), n = n.parent;
        return s;
      }
      function Ql(t) {
        for (var e = [], n = t.parent; n != null; )
          e.push(t), t = n, n = n.parent;
        return e.push(t), e;
      }
      function _h(t, e) {
        if (t === e) return t;
        for (var n = Ql(t), o = Ql(e), s = n.pop(), a = o.pop(), u = null; s === a; )
          u = s, s = n.pop(), a = o.pop();
        return u;
      }
      i.layout.chord = function() {
        var t = {}, e, n, o, s, a = 0, u, l, c;
        function d() {
          var g = {}, m = [], w = i.range(s), k = [], v, _, S, T, C;
          for (e = [], n = [], v = 0, T = -1; ++T < s; ) {
            for (_ = 0, C = -1; ++C < s; )
              _ += o[T][C];
            m.push(_), k.push(i.range(s)), v += _;
          }
          for (u && w.sort(function(ut, nt) {
            return u(m[ut], m[nt]);
          }), l && k.forEach(function(ut, nt) {
            ut.sort(function(rt, V) {
              return l(o[nt][rt], o[nt][V]);
            });
          }), v = (Oe - a * s) / v, _ = 0, T = -1; ++T < s; ) {
            for (S = _, C = -1; ++C < s; ) {
              var M = w[T], I = k[M][C], R = o[M][I], O = _, F = _ += R * v;
              g[M + "-" + I] = {
                index: M,
                subindex: I,
                startAngle: O,
                endAngle: F,
                value: R
              };
            }
            n[M] = {
              index: M,
              startAngle: S,
              endAngle: _,
              value: m[M]
            }, _ += a;
          }
          for (T = -1; ++T < s; )
            for (C = T - 1; ++C < s; ) {
              var G = g[T + "-" + C], X = g[C + "-" + T];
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
          return arguments.length ? (s = (o = g) && o.length, e = n = null, t) : o;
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
      }, i.layout.force = function() {
        var t = {}, e = i.dispatch("start", "tick", "end"), n, o = [1, 1], s, a, u = 0.9, l = Eh, c = Mh, d = -30, h = kh, g = 0.1, m = 0.64, w = [], k = [], v, _, S;
        function T(M) {
          return function(I, R, O, F) {
            if (I.point !== M) {
              var G = I.cx - M.x, X = I.cy - M.y, ut = F - R, nt = G * G + X * X;
              if (ut * ut / m < nt) {
                if (nt < h) {
                  var rt = I.charge / nt;
                  M.px -= G * rt, M.py -= X * rt;
                }
                return !0;
              }
              if (I.point && nt && nt < h) {
                var rt = I.pointCharge / nt;
                M.px -= G * rt, M.py -= X * rt;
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
          var M = w.length, I = k.length, R, O, F, G, X, ut, nt, rt, V;
          for (O = 0; O < I; ++O)
            F = k[O], G = F.source, X = F.target, rt = X.x - G.x, V = X.y - G.y, (ut = rt * rt + V * V) && (ut = a * _[O] * ((ut = Math.sqrt(ut)) - v[O]) / ut, rt *= ut, V *= ut, X.x -= rt * (nt = G.weight + X.weight ? G.weight / (G.weight + X.weight) : 0.5), X.y -= V * nt, G.x += rt * (nt = 1 - nt), G.y += V * nt);
          if ((nt = a * g) && (rt = o[0] / 2, V = o[1] / 2, O = -1, nt))
            for (; ++O < M; )
              F = w[O], F.x += (rt - F.x) * nt, F.y += (V - F.y) * nt;
          if (d)
            for (Zl(R = i.geom.quadtree(w), a, S), O = -1; ++O < M; )
              (F = w[O]).fixed || R.visit(T(F));
          for (O = -1; ++O < M; )
            F = w[O], F.fixed ? (F.x = F.px, F.y = F.py) : (F.x -= (F.px - (F.px = F.x)) * u, F.y -= (F.py - (F.py = F.y)) * u);
          e.tick({
            type: "tick",
            alpha: a
          });
        }, t.nodes = function(M) {
          return arguments.length ? (w = M, t) : w;
        }, t.links = function(M) {
          return arguments.length ? (k = M, t) : k;
        }, t.size = function(M) {
          return arguments.length ? (o = M, t) : o;
        }, t.linkDistance = function(M) {
          return arguments.length ? (l = typeof M == "function" ? M : +M, t) : l;
        }, t.distance = t.linkDistance, t.linkStrength = function(M) {
          return arguments.length ? (c = typeof M == "function" ? M : +M, t) : c;
        }, t.friction = function(M) {
          return arguments.length ? (u = +M, t) : u;
        }, t.charge = function(M) {
          return arguments.length ? (d = typeof M == "function" ? M : +M, t) : d;
        }, t.chargeDistance = function(M) {
          return arguments.length ? (h = M * M, t) : Math.sqrt(h);
        }, t.gravity = function(M) {
          return arguments.length ? (g = +M, t) : g;
        }, t.theta = function(M) {
          return arguments.length ? (m = M * M, t) : Math.sqrt(m);
        }, t.alpha = function(M) {
          return arguments.length ? (M = +M, a ? M > 0 ? a = M : (n.c = null, n.t = NaN, n = null, e.end({
            type: "end",
            alpha: a = 0
          })) : M > 0 && (e.start({
            type: "start",
            alpha: a = M
          }), n = si(t.tick)), t) : a;
        }, t.start = function() {
          var M, I = w.length, R = k.length, O = o[0], F = o[1], G, X;
          for (M = 0; M < I; ++M)
            (X = w[M]).index = M, X.weight = 0;
          for (M = 0; M < R; ++M)
            X = k[M], typeof X.source == "number" && (X.source = w[X.source]), typeof X.target == "number" && (X.target = w[X.target]), ++X.source.weight, ++X.target.weight;
          for (M = 0; M < I; ++M)
            X = w[M], isNaN(X.x) && (X.x = ut("x", O)), isNaN(X.y) && (X.y = ut("y", F)), isNaN(X.px) && (X.px = X.x), isNaN(X.py) && (X.py = X.y);
          if (v = [], typeof l == "function") for (M = 0; M < R; ++M) v[M] = +l.call(this, k[M], M);
          else for (M = 0; M < R; ++M) v[M] = l;
          if (_ = [], typeof c == "function") for (M = 0; M < R; ++M) _[M] = +c.call(this, k[M], M);
          else for (M = 0; M < R; ++M) _[M] = c;
          if (S = [], typeof d == "function") for (M = 0; M < I; ++M) S[M] = +d.call(this, w[M], M);
          else for (M = 0; M < I; ++M) S[M] = d;
          function ut(nt, rt) {
            if (!G) {
              for (G = new Array(I), Z = 0; Z < I; ++Z)
                G[Z] = [];
              for (Z = 0; Z < R; ++Z) {
                var V = k[Z];
                G[V.source.index].push(V.target), G[V.target.index].push(V.source);
              }
            }
            for (var W = G[M], Z = -1, $ = W.length, Q; ++Z < $; ) if (!isNaN(Q = W[Z][nt])) return Q;
            return Math.random() * rt;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (s || (s = i.behavior.drag().origin(Kt).on("dragstart.force", wh).on("drag.force", C).on("dragend.force", Sh)), !arguments.length) return s;
          this.on("mouseover.force", xh).on("mouseout.force", Ch).call(s);
        };
        function C(M) {
          M.px = i.event.x, M.py = i.event.y, t.resume();
        }
        return i.rebind(t, e, "on");
      };
      function wh(t) {
        t.fixed |= 2;
      }
      function Sh(t) {
        t.fixed &= -7;
      }
      function xh(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function Ch(t) {
        t.fixed &= -5;
      }
      function Zl(t, e, n) {
        var o = 0, s = 0;
        if (t.charge = 0, !t.leaf)
          for (var a = t.nodes, u = a.length, l = -1, c; ++l < u; )
            c = a[l], c != null && (Zl(c, e, n), t.charge += c.charge, o += c.charge * c.cx, s += c.charge * c.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var d = e * n[t.point.index];
          t.charge += t.pointCharge = d, o += d * t.point.x, s += d * t.point.y;
        }
        t.cx = o / t.charge, t.cy = s / t.charge;
      }
      var Eh = 20, Mh = 1, kh = 1 / 0;
      i.layout.hierarchy = function() {
        var t = Ah, e = Th, n = Nh;
        function o(s) {
          var a = [s], u = [], l;
          for (s.depth = 0; (l = a.pop()) != null; )
            if (u.push(l), (d = e.call(o, l, l.depth)) && (c = d.length)) {
              for (var c, d, h; --c >= 0; )
                a.push(h = d[c]), h.parent = l, h.depth = l.depth + 1;
              n && (l.value = 0), l.children = d;
            } else
              n && (l.value = +n.call(o, l, l.depth) || 0), delete l.children;
          return an(s, function(g) {
            var m, w;
            t && (m = g.children) && m.sort(t), n && (w = g.parent) && (w.value += g.value);
          }), u;
        }
        return o.sort = function(s) {
          return arguments.length ? (t = s, o) : t;
        }, o.children = function(s) {
          return arguments.length ? (e = s, o) : e;
        }, o.value = function(s) {
          return arguments.length ? (n = s, o) : n;
        }, o.revalue = function(s) {
          return n && (Rr(s, function(a) {
            a.children && (a.value = 0);
          }), an(s, function(a) {
            var u;
            a.children || (a.value = +n.call(o, a, a.depth) || 0), (u = a.parent) && (u.value += a.value);
          })), s;
        }, o;
      };
      function Or(t, e) {
        return i.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = Ph, t;
      }
      function Rr(t, e) {
        for (var n = [t]; (t = n.pop()) != null; )
          if (e(t), (s = t.children) && (o = s.length))
            for (var o, s; --o >= 0; ) n.push(s[o]);
      }
      function an(t, e) {
        for (var n = [t], o = []; (t = n.pop()) != null; )
          if (o.push(t), (u = t.children) && (a = u.length))
            for (var s = -1, a, u; ++s < a; ) n.push(u[s]);
        for (; (t = o.pop()) != null; )
          e(t);
      }
      function Th(t) {
        return t.children;
      }
      function Nh(t) {
        return t.value;
      }
      function Ah(t, e) {
        return e.value - t.value;
      }
      function Ph(t) {
        return i.merge(t.map(function(e) {
          return (e.children || []).map(function(n) {
            return {
              source: e,
              target: n
            };
          });
        }));
      }
      i.layout.partition = function() {
        var t = i.layout.hierarchy(), e = [1, 1];
        function n(a, u, l, c) {
          var d = a.children;
          if (a.x = u, a.y = a.depth * c, a.dx = l, a.dy = c, d && (g = d.length)) {
            var h = -1, g, m, w;
            for (l = a.value ? l / a.value : 0; ++h < g; )
              n(m = d[h], u, w = m.value * l, c), u += w;
          }
        }
        function o(a) {
          var u = a.children, l = 0;
          if (u && (d = u.length))
            for (var c = -1, d; ++c < d; ) l = Math.max(l, o(u[c]));
          return 1 + l;
        }
        function s(a, u) {
          var l = t.call(this, a, u);
          return n(l[0], 0, e[0], e[1] / o(l[0])), l;
        }
        return s.size = function(a) {
          return arguments.length ? (e = a, s) : e;
        }, Or(s, t);
      }, i.layout.pie = function() {
        var t = Number, e = Jl, n = 0, o = Oe, s = 0;
        function a(u) {
          var l = u.length, c = u.map(function(T, C) {
            return +t.call(a, T, C);
          }), d = +(typeof n == "function" ? n.apply(this, arguments) : n), h = (typeof o == "function" ? o.apply(this, arguments) : o) - d, g = Math.min(Math.abs(h) / l, +(typeof s == "function" ? s.apply(this, arguments) : s)), m = g * (h < 0 ? -1 : 1), w = i.sum(c), k = w ? (h - l * m) / w : 0, v = i.range(l), _ = [], S;
          return e != null && v.sort(e === Jl ? function(T, C) {
            return c[C] - c[T];
          } : function(T, C) {
            return e(u[T], u[C]);
          }), v.forEach(function(T) {
            _[T] = {
              data: u[T],
              value: S = c[T],
              startAngle: d,
              endAngle: d += S * k + m,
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
          return arguments.length ? (o = u, a) : o;
        }, a.padAngle = function(u) {
          return arguments.length ? (s = u, a) : s;
        }, a;
      };
      var Jl = {};
      i.layout.stack = function() {
        var t = Kt, e = is, n = os, o = Oh, s = Lh, a = Fh;
        function u(l, c) {
          if (!(k = l.length)) return l;
          var d = l.map(function(T, C) {
            return t.call(u, T, C);
          }), h = d.map(function(T) {
            return T.map(function(C, M) {
              return [s.call(u, C, M), a.call(u, C, M)];
            });
          }), g = e.call(u, h, c);
          d = i.permute(d, g), h = i.permute(h, g);
          var m = n.call(u, h, c), w = d[0].length, k, v, _, S;
          for (_ = 0; _ < w; ++_)
            for (o.call(u, d[0][_], S = m[_], h[0][_][1]), v = 1; v < k; ++v)
              o.call(u, d[v][_], S += h[v - 1][_][1], h[v][_][1]);
          return l;
        }
        return u.values = function(l) {
          return arguments.length ? (t = l, u) : t;
        }, u.order = function(l) {
          return arguments.length ? (e = typeof l == "function" ? l : Rh.get(l) || is, u) : e;
        }, u.offset = function(l) {
          return arguments.length ? (n = typeof l == "function" ? l : Ih.get(l) || os, u) : n;
        }, u.x = function(l) {
          return arguments.length ? (s = l, u) : s;
        }, u.y = function(l) {
          return arguments.length ? (a = l, u) : a;
        }, u.out = function(l) {
          return arguments.length ? (o = l, u) : o;
        }, u;
      };
      function Lh(t) {
        return t.x;
      }
      function Fh(t) {
        return t.y;
      }
      function Oh(t, e, n) {
        t.y0 = e, t.y = n;
      }
      var Rh = i.map({
        "inside-out": function(t) {
          var e = t.length, n, o, s = t.map(zh), a = t.map(Dh), u = i.range(e).sort(function(g, m) {
            return s[g] - s[m];
          }), l = 0, c = 0, d = [], h = [];
          for (n = 0; n < e; ++n)
            o = u[n], l < c ? (l += a[o], d.push(o)) : (c += a[o], h.push(o));
          return h.reverse().concat(d);
        },
        reverse: function(t) {
          return i.range(t.length).reverse();
        },
        default: is
      }), Ih = i.map({
        silhouette: function(t) {
          var e = t.length, n = t[0].length, o = [], s = 0, a, u, l, c = [];
          for (u = 0; u < n; ++u) {
            for (a = 0, l = 0; a < e; a++) l += t[a][u][1];
            l > s && (s = l), o.push(l);
          }
          for (u = 0; u < n; ++u)
            c[u] = (s - o[u]) / 2;
          return c;
        },
        wiggle: function(t) {
          var e = t.length, n = t[0], o = n.length, s, a, u, l, c, d, h, g, m, w = [];
          for (w[0] = g = m = 0, a = 1; a < o; ++a) {
            for (s = 0, l = 0; s < e; ++s) l += t[s][a][1];
            for (s = 0, c = 0, h = n[a][0] - n[a - 1][0]; s < e; ++s) {
              for (u = 0, d = (t[s][a][1] - t[s][a - 1][1]) / (2 * h); u < s; ++u)
                d += (t[u][a][1] - t[u][a - 1][1]) / h;
              c += d * t[s][a][1];
            }
            w[a] = g -= l ? c / l * h : 0, g < m && (m = g);
          }
          for (a = 0; a < o; ++a) w[a] -= m;
          return w;
        },
        expand: function(t) {
          var e = t.length, n = t[0].length, o = 1 / e, s, a, u, l = [];
          for (a = 0; a < n; ++a) {
            for (s = 0, u = 0; s < e; s++) u += t[s][a][1];
            if (u) for (s = 0; s < e; s++) t[s][a][1] /= u;
            else for (s = 0; s < e; s++) t[s][a][1] = o;
          }
          for (a = 0; a < n; ++a) l[a] = 0;
          return l;
        },
        zero: os
      });
      function is(t) {
        return i.range(t.length);
      }
      function os(t) {
        for (var e = -1, n = t[0].length, o = []; ++e < n; ) o[e] = 0;
        return o;
      }
      function zh(t) {
        for (var e = 1, n = 0, o = t[0][1], s, a = t.length; e < a; ++e)
          (s = t[e][1]) > o && (n = e, o = s);
        return n;
      }
      function Dh(t) {
        return t.reduce(jh, 0);
      }
      function jh(t, e) {
        return t + e[1];
      }
      i.layout.histogram = function() {
        var t = !0, e = Number, n = Vh, o = Uh;
        function s(a, m) {
          for (var l = [], c = a.map(e, this), d = n.call(this, c, m), h = o.call(this, d, c, m), g, m = -1, w = c.length, k = h.length - 1, v = t ? 1 : 1 / w, _; ++m < k; )
            g = l[m] = [], g.dx = h[m + 1] - (g.x = h[m]), g.y = 0;
          if (k > 0)
            for (m = -1; ++m < w; )
              _ = c[m], _ >= d[0] && _ <= d[1] && (g = l[i.bisect(h, _, 1, k) - 1], g.y += v, g.push(a[m]));
          return l;
        }
        return s.value = function(a) {
          return arguments.length ? (e = a, s) : e;
        }, s.range = function(a) {
          return arguments.length ? (n = Gt(a), s) : n;
        }, s.bins = function(a) {
          return arguments.length ? (o = typeof a == "number" ? function(u) {
            return tu(u, a);
          } : Gt(a), s) : o;
        }, s.frequency = function(a) {
          return arguments.length ? (t = !!a, s) : t;
        }, s;
      };
      function Uh(t, e) {
        return tu(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function tu(t, e) {
        for (var n = -1, o = +t[0], s = (t[1] - o) / e, a = []; ++n <= e; ) a[n] = s * n + o;
        return a;
      }
      function Vh(t) {
        return [i.min(t), i.max(t)];
      }
      i.layout.pack = function() {
        var t = i.layout.hierarchy().sort($h), e = 0, n = [1, 1], o;
        function s(a, u) {
          var l = t.call(this, a, u), c = l[0], d = n[0], h = n[1], g = o == null ? Math.sqrt : typeof o == "function" ? o : function() {
            return o;
          };
          if (c.x = c.y = 0, an(c, function(w) {
            w.r = +g(w.value);
          }), an(c, ru), e) {
            var m = e * (o ? 1 : Math.max(2 * c.r / d, 2 * c.r / h)) / 2;
            an(c, function(w) {
              w.r += m;
            }), an(c, ru), an(c, function(w) {
              w.r -= m;
            });
          }
          return iu(c, d / 2, h / 2, o ? 1 : 1 / Math.max(2 * c.r / d, 2 * c.r / h)), l;
        }
        return s.size = function(a) {
          return arguments.length ? (n = a, s) : n;
        }, s.radius = function(a) {
          return arguments.length ? (o = a == null || typeof a == "function" ? a : +a, s) : o;
        }, s.padding = function(a) {
          return arguments.length ? (e = +a, s) : e;
        }, Or(s, t);
      };
      function $h(t, e) {
        return t.value - e.value;
      }
      function ss(t, e) {
        var n = t._pack_next;
        t._pack_next = e, e._pack_prev = t, e._pack_next = n, n._pack_prev = e;
      }
      function eu(t, e) {
        t._pack_next = e, e._pack_prev = t;
      }
      function nu(t, e) {
        var n = e.x - t.x, o = e.y - t.y, s = t.r + e.r;
        return 0.999 * s * s > n * n + o * o;
      }
      function ru(t) {
        if (!(e = t.children) || !(m = e.length)) return;
        var e, n = 1 / 0, o = -1 / 0, s = 1 / 0, a = -1 / 0, u, l, c, d, h, g, m;
        function w(M) {
          n = Math.min(M.x - M.r, n), o = Math.max(M.x + M.r, o), s = Math.min(M.y - M.r, s), a = Math.max(M.y + M.r, a);
        }
        if (e.forEach(Bh), u = e[0], u.x = -u.r, u.y = 0, w(u), m > 1 && (l = e[1], l.x = l.r, l.y = 0, w(l), m > 2))
          for (c = e[2], ou(u, l, c), w(c), ss(u, c), u._pack_prev = c, ss(c, l), l = u._pack_next, d = 3; d < m; d++) {
            ou(u, l, c = e[d]);
            var k = 0, v = 1, _ = 1;
            for (h = l._pack_next; h !== l; h = h._pack_next, v++)
              if (nu(h, c)) {
                k = 1;
                break;
              }
            if (k == 1)
              for (g = u._pack_prev; g !== h._pack_prev && !nu(g, c); g = g._pack_prev, _++)
                ;
            k ? (v < _ || v == _ && l.r < u.r ? eu(u, l = h) : eu(u = g, l), d--) : (ss(u, c), l = c, w(c));
          }
        var S = (n + o) / 2, T = (s + a) / 2, C = 0;
        for (d = 0; d < m; d++)
          c = e[d], c.x -= S, c.y -= T, C = Math.max(C, c.r + Math.sqrt(c.x * c.x + c.y * c.y));
        t.r = C, e.forEach(Yh);
      }
      function Bh(t) {
        t._pack_next = t._pack_prev = t;
      }
      function Yh(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function iu(t, e, n, o) {
        var s = t.children;
        if (t.x = e += o * t.x, t.y = n += o * t.y, t.r *= o, s)
          for (var a = -1, u = s.length; ++a < u; ) iu(s[a], e, n, o);
      }
      function ou(t, e, n) {
        var o = t.r + n.r, s = e.x - t.x, a = e.y - t.y;
        if (o && (s || a)) {
          var u = e.r + n.r, l = s * s + a * a;
          u *= u, o *= o;
          var c = 0.5 + (o - u) / (2 * l), d = Math.sqrt(Math.max(0, 2 * u * (o + l) - (o -= l) * o - u * u)) / (2 * l);
          n.x = t.x + c * s + d * a, n.y = t.y + c * a - d * s;
        } else
          n.x = t.x + o, n.y = t.y;
      }
      i.layout.tree = function() {
        var t = i.layout.hierarchy().sort(null).value(null), e = su, n = [1, 1], o = null;
        function s(h, g) {
          var m = t.call(this, h, g), w = m[0], k = a(w);
          if (an(k, u), k.parent.m = -k.z, Rr(k, l), o) Rr(w, d);
          else {
            var v = w, _ = w, S = w;
            Rr(w, function(I) {
              I.x < v.x && (v = I), I.x > _.x && (_ = I), I.depth > S.depth && (S = I);
            });
            var T = e(v, _) / 2 - v.x, C = n[0] / (_.x + e(_, v) / 2 + T), M = n[1] / (S.depth || 1);
            Rr(w, function(I) {
              I.x = (I.x + T) * C, I.y = I.depth * M;
            });
          }
          return m;
        }
        function a(h) {
          for (var g = {
            A: null,
            children: [h]
          }, m = [g], w; (w = m.pop()) != null; )
            for (var k = w.children, v, _ = 0, S = k.length; _ < S; ++_)
              m.push((k[_] = v = {
                _: k[_],
                parent: w,
                children: (v = k[_].children) && v.slice() || [],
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
            qh(h);
            var k = (g[0].z + g[g.length - 1].z) / 2;
            w ? (h.z = w.z + e(h._, w._), h.m = h.z - k) : h.z = k;
          } else w && (h.z = w.z + e(h._, w._));
          h.parent.A = c(h, w, h.parent.A || m[0]);
        }
        function l(h) {
          h._.x = h.z + h.parent.m, h.m += h.parent.m;
        }
        function c(h, g, m) {
          if (g) {
            for (var w = h, k = h, v = g, _ = w.parent.children[0], S = w.m, T = k.m, C = v.m, M = _.m, I; v = ls(v), w = as(w), v && w; )
              _ = as(_), k = ls(k), k.a = h, I = v.z + C - w.z - S + e(v._, w._), I > 0 && (Gh(Wh(v, h, m), h, I), S += I, T += I), C += v.m, S += w.m, M += _.m, T += k.m;
            v && !ls(k) && (k.t = v, k.m += C - T), w && !as(_) && (_.t = w, _.m += S - M, m = h);
          }
          return m;
        }
        function d(h) {
          h.x *= n[0], h.y = h.depth * n[1];
        }
        return s.separation = function(h) {
          return arguments.length ? (e = h, s) : e;
        }, s.size = function(h) {
          return arguments.length ? (o = (n = h) == null ? d : null, s) : o ? null : n;
        }, s.nodeSize = function(h) {
          return arguments.length ? (o = (n = h) == null ? null : d, s) : o ? n : null;
        }, Or(s, t);
      };
      function su(t, e) {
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
      function Gh(t, e, n) {
        var o = n / (e.i - t.i);
        e.c -= o, e.s += n, t.c += o, e.z += n, e.m += n;
      }
      function qh(t) {
        for (var e = 0, n = 0, o = t.children, s = o.length, a; --s >= 0; )
          a = o[s], a.z += e, a.m += e, e += a.s + (n += a.c);
      }
      function Wh(t, e, n) {
        return t.a.parent === e.parent ? t.a : n;
      }
      i.layout.cluster = function() {
        var t = i.layout.hierarchy().sort(null).value(null), e = su, n = [1, 1], o = !1;
        function s(a, u) {
          var l = t.call(this, a, u), c = l[0], d, h = 0;
          an(c, function(v) {
            var _ = v.children;
            _ && _.length ? (v.x = Xh(_), v.y = Hh(_)) : (v.x = d ? h += e(v, d) : 0, v.y = 0, d = v);
          });
          var g = au(c), m = lu(c), w = g.x - e(g, m) / 2, k = m.x + e(m, g) / 2;
          return an(c, o ? function(v) {
            v.x = (v.x - c.x) * n[0], v.y = (c.y - v.y) * n[1];
          } : function(v) {
            v.x = (v.x - w) / (k - w) * n[0], v.y = (1 - (c.y ? v.y / c.y : 1)) * n[1];
          }), l;
        }
        return s.separation = function(a) {
          return arguments.length ? (e = a, s) : e;
        }, s.size = function(a) {
          return arguments.length ? (o = (n = a) == null, s) : o ? null : n;
        }, s.nodeSize = function(a) {
          return arguments.length ? (o = (n = a) != null, s) : o ? n : null;
        }, Or(s, t);
      };
      function Hh(t) {
        return 1 + i.max(t, function(e) {
          return e.y;
        });
      }
      function Xh(t) {
        return t.reduce(function(e, n) {
          return e + n.x;
        }, 0) / t.length;
      }
      function au(t) {
        var e = t.children;
        return e && e.length ? au(e[0]) : t;
      }
      function lu(t) {
        var e = t.children, n;
        return e && (n = e.length) ? lu(e[n - 1]) : t;
      }
      i.layout.treemap = function() {
        var t = i.layout.hierarchy(), e = Math.round, n = [1, 1], o = null, s = us, a = !1, u, l = "squarify", c = 0.5 * (1 + Math.sqrt(5));
        function d(v, _) {
          for (var S = -1, T = v.length, C, M; ++S < T; )
            M = (C = v[S]).value * (_ < 0 ? 0 : _), C.area = isNaN(M) || M <= 0 ? 0 : M;
        }
        function h(v) {
          var _ = v.children;
          if (_ && _.length) {
            var S = s(v), T = [], C = _.slice(), M, I = 1 / 0, R, O = l === "slice" ? S.dx : l === "dice" ? S.dy : l === "slice-dice" ? v.depth & 1 ? S.dy : S.dx : Math.min(S.dx, S.dy), F;
            for (d(C, S.dx * S.dy / v.value), T.area = 0; (F = C.length) > 0; )
              T.push(M = C[F - 1]), T.area += M.area, l !== "squarify" || (R = m(T, O)) <= I ? (C.pop(), I = R) : (T.area -= T.pop().area, w(T, O, S, !1), O = Math.min(S.dx, S.dy), T.length = T.area = 0, I = 1 / 0);
            T.length && (w(T, O, S, !0), T.length = T.area = 0), _.forEach(h);
          }
        }
        function g(v) {
          var _ = v.children;
          if (_ && _.length) {
            var S = s(v), T = _.slice(), C, M = [];
            for (d(T, S.dx * S.dy / v.value), M.area = 0; C = T.pop(); )
              M.push(C), M.area += C.area, C.z != null && (w(M, C.z ? S.dx : S.dy, S, !T.length), M.length = M.area = 0);
            _.forEach(g);
          }
        }
        function m(v, _) {
          for (var S = v.area, T, C = 0, M = 1 / 0, I = -1, R = v.length; ++I < R; )
            (T = v[I].area) && (T < M && (M = T), T > C && (C = T));
          return S *= S, _ *= _, S ? Math.max(_ * C * c / S, S / (_ * M * c)) : 1 / 0;
        }
        function w(v, _, S, T) {
          var C = -1, M = v.length, I = S.x, R = S.y, O = _ ? e(v.area / _) : 0, F;
          if (_ == S.dx) {
            for ((T || O > S.dy) && (O = S.dy); ++C < M; )
              F = v[C], F.x = I, F.y = R, F.dy = O, I += F.dx = Math.min(S.x + S.dx - I, O ? e(F.area / O) : 0);
            F.z = !0, F.dx += S.x + S.dx - I, S.y += O, S.dy -= O;
          } else {
            for ((T || O > S.dx) && (O = S.dx); ++C < M; )
              F = v[C], F.x = I, F.y = R, F.dx = O, R += F.dy = Math.min(S.y + S.dy - R, O ? e(F.area / O) : 0);
            F.z = !1, F.dy += S.y + S.dy - R, S.x += O, S.dx -= O;
          }
        }
        function k(v) {
          var _ = u || t(v), S = _[0];
          return S.x = S.y = 0, S.value ? (S.dx = n[0], S.dy = n[1]) : S.dx = S.dy = 0, u && t.revalue(S), d([S], S.dx * S.dy / S.value), (u ? g : h)(S), a && (u = _), _;
        }
        return k.size = function(v) {
          return arguments.length ? (n = v, k) : n;
        }, k.padding = function(v) {
          if (!arguments.length) return o;
          function _(C) {
            var M = v.call(k, C, C.depth);
            return M == null ? us(C) : uu(C, typeof M == "number" ? [M, M, M, M] : M);
          }
          function S(C) {
            return uu(C, v);
          }
          var T;
          return s = (o = v) == null ? us : (T = typeof v) == "function" ? _ : (T === "number" && (v = [v, v, v, v]), S), k;
        }, k.round = function(v) {
          return arguments.length ? (e = v ? Math.round : Number, k) : e != Number;
        }, k.sticky = function(v) {
          return arguments.length ? (a = v, u = null, k) : a;
        }, k.ratio = function(v) {
          return arguments.length ? (c = v, k) : c;
        }, k.mode = function(v) {
          return arguments.length ? (l = v + "", k) : l;
        }, Or(k, t);
      };
      function us(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function uu(t, e) {
        var n = t.x + e[3], o = t.y + e[0], s = t.dx - e[1] - e[3], a = t.dy - e[0] - e[2];
        return s < 0 && (n += s / 2, s = 0), a < 0 && (o += a / 2, a = 0), {
          x: n,
          y: o,
          dx: s,
          dy: a
        };
      }
      i.random = {
        normal: function(t, e) {
          var n = arguments.length;
          return n < 2 && (e = 1), n < 1 && (t = 0), function() {
            var o, s, a;
            do
              o = Math.random() * 2 - 1, s = Math.random() * 2 - 1, a = o * o + s * s;
            while (!a || a > 1);
            return t + e * o * Math.sqrt(-2 * Math.log(a) / a);
          };
        },
        logNormal: function() {
          var t = i.random.normal.apply(i, arguments);
          return function() {
            return Math.exp(t());
          };
        },
        bates: function(t) {
          var e = i.random.irwinHall(t);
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
      }, i.scale = {};
      function gr(t) {
        var e = t[0], n = t[t.length - 1];
        return e < n ? [e, n] : [n, e];
      }
      function Li(t) {
        return t.rangeExtent ? t.rangeExtent() : gr(t.range());
      }
      function Kh(t, e, n, o) {
        var s = n(t[0], t[1]), a = o(e[0], e[1]);
        return function(u) {
          return a(s(u));
        };
      }
      function Fi(t, e) {
        var n = 0, o = t.length - 1, s = t[n], a = t[o], u;
        return a < s && (u = n, n = o, o = u, u = s, s = a, a = u), t[n] = e.floor(s), t[o] = e.ceil(a), t;
      }
      function cu(t) {
        return t ? {
          floor: function(e) {
            return Math.floor(e / t) * t;
          },
          ceil: function(e) {
            return Math.ceil(e / t) * t;
          }
        } : Qh;
      }
      var Qh = {
        floor: Kt,
        ceil: Kt
      };
      function Zh(t, e, n, o) {
        var s = [], a = [], u = 0, l = Math.min(t.length, e.length) - 1;
        for (t[l] < t[0] && (t = t.slice().reverse(), e = e.slice().reverse()); ++u <= l; )
          s.push(n(t[u - 1], t[u])), a.push(o(e[u - 1], e[u]));
        return function(c) {
          var d = i.bisect(t, c, 1, l) - 1;
          return a[d](s[d](c));
        };
      }
      i.scale.linear = function() {
        return fu([0, 1], [0, 1], Wn, !1);
      };
      function fu(t, e, n, o) {
        var s, a;
        function u() {
          var c = Math.min(t.length, e.length) > 2 ? Zh : Kh, d = o ? vh : bh;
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
          return l.range(c).interpolate(ql);
        }, l.clamp = function(c) {
          return arguments.length ? (o = c, u()) : o;
        }, l.interpolate = function(c) {
          return arguments.length ? (n = c, u()) : n;
        }, l.ticks = function(c) {
          return fs(t, c);
        }, l.tickFormat = function(c, d) {
          return ds(t, c, d);
        }, l.nice = function(c) {
          return du(t, c), u();
        }, l.copy = function() {
          return fu(t, e, n, o);
        }, u();
      }
      function cs(t, e) {
        return i.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function du(t, e) {
        return Fi(t, cu(mr(t, e)[2])), Fi(t, cu(mr(t, e)[2])), t;
      }
      function mr(t, e) {
        e == null && (e = 10);
        var n = gr(t), o = n[1] - n[0], s = Math.pow(10, Math.floor(Math.log(o / e) / Math.LN10)), a = e / o * s;
        return a <= 0.15 ? s *= 10 : a <= 0.35 ? s *= 5 : a <= 0.75 && (s *= 2), n[0] = Math.ceil(n[0] / s) * s, n[1] = Math.floor(n[1] / s) * s + s * 0.5, n[2] = s, n;
      }
      function fs(t, e) {
        return i.range.apply(i, mr(t, e));
      }
      function ds(t, e, n) {
        var o = mr(t, e);
        if (n) {
          var s = Va.exec(n);
          if (s.shift(), s[8] === "s") {
            var a = i.formatPrefix(Math.max(D(o[0]), D(o[1])));
            return s[7] || (s[7] = "." + Oi(a.scale(o[2]))), s[8] = "f", n = i.format(s.join("")), function(u) {
              return n(a.scale(u)) + a.symbol;
            };
          }
          s[7] || (s[7] = "." + tp(s[8], o)), n = s.join("");
        } else
          n = ",." + Oi(o[2]) + "f";
        return i.format(n);
      }
      var Jh = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function Oi(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function tp(t, e) {
        var n = Oi(e[2]);
        return t in Jh ? Math.abs(n - Oi(Math.max(D(e[0]), D(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
      }
      i.scale.log = function() {
        return hu(i.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function hu(t, e, n, o) {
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
          return arguments.length ? (n = l[0] >= 0, t.domain((o = l.map(Number)).map(s)), u) : o;
        }, u.base = function(l) {
          return arguments.length ? (e = +l, t.domain(o.map(s)), u) : e;
        }, u.nice = function() {
          var l = Fi(o.map(s), n ? Math : ep);
          return t.domain(l), o = l.map(a), u;
        }, u.ticks = function() {
          var l = gr(o), c = [], d = l[0], h = l[1], g = Math.floor(s(d)), m = Math.ceil(s(h)), w = e % 1 ? 2 : e;
          if (isFinite(m - g)) {
            if (n) {
              for (; g < m; g++) for (var k = 1; k < w; k++) c.push(a(g) * k);
              c.push(a(g));
            } else
              for (c.push(a(g)); g++ < m; ) for (var k = w - 1; k > 0; k--) c.push(a(g) * k);
            for (g = 0; c[g] < d; g++)
              ;
            for (m = c.length; c[m - 1] > h; m--)
              ;
            c = c.slice(g, m);
          }
          return c;
        }, u.tickFormat = function(l, c) {
          if (!arguments.length) return pu;
          arguments.length < 2 ? c = pu : typeof c != "function" && (c = i.format(c));
          var d = Math.max(1, e * l / u.ticks().length);
          return function(h) {
            var g = h / a(Math.round(s(h)));
            return g * e < e - 0.5 && (g *= e), g <= d ? c(h) : "";
          };
        }, u.copy = function() {
          return hu(t.copy(), e, n, o);
        }, cs(u, t);
      }
      var pu = i.format(".0e"), ep = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      i.scale.pow = function() {
        return gu(i.scale.linear(), 1, [0, 1]);
      };
      function gu(t, e, n) {
        var o = Ri(e), s = Ri(1 / e);
        function a(u) {
          return t(o(u));
        }
        return a.invert = function(u) {
          return s(t.invert(u));
        }, a.domain = function(u) {
          return arguments.length ? (t.domain((n = u.map(Number)).map(o)), a) : n;
        }, a.ticks = function(u) {
          return fs(n, u);
        }, a.tickFormat = function(u, l) {
          return ds(n, u, l);
        }, a.nice = function(u) {
          return a.domain(du(n, u));
        }, a.exponent = function(u) {
          return arguments.length ? (o = Ri(e = u), s = Ri(1 / e), t.domain(n.map(o)), a) : e;
        }, a.copy = function() {
          return gu(t.copy(), e, n);
        }, cs(a, t);
      }
      function Ri(t) {
        return function(e) {
          return e < 0 ? -Math.pow(-e, t) : Math.pow(e, t);
        };
      }
      i.scale.sqrt = function() {
        return i.scale.pow().exponent(0.5);
      }, i.scale.ordinal = function() {
        return mu([], {
          t: "range",
          a: [[]]
        });
      };
      function mu(t, e) {
        var n, o, s;
        function a(l) {
          return o[((n.get(l) || (e.t === "range" ? n.set(l, t.push(l)) : NaN)) - 1) % o.length];
        }
        function u(l, c) {
          return i.range(t.length).map(function(d) {
            return l + c * d;
          });
        }
        return a.domain = function(l) {
          if (!arguments.length) return t;
          t = [], n = new dt();
          for (var c = -1, d = l.length, h; ++c < d; ) n.has(h = l[c]) || n.set(h, t.push(h));
          return a[e.t].apply(a, e.a);
        }, a.range = function(l) {
          return arguments.length ? (o = l, s = 0, e = {
            t: "range",
            a: arguments
          }, a) : o;
        }, a.rangePoints = function(l, c) {
          arguments.length < 2 && (c = 0);
          var d = l[0], h = l[1], g = t.length < 2 ? (d = (d + h) / 2, 0) : (h - d) / (t.length - 1 + c);
          return o = u(d + g * c / 2, g), s = 0, e = {
            t: "rangePoints",
            a: arguments
          }, a;
        }, a.rangeRoundPoints = function(l, c) {
          arguments.length < 2 && (c = 0);
          var d = l[0], h = l[1], g = t.length < 2 ? (d = h = Math.round((d + h) / 2), 0) : (h - d) / (t.length - 1 + c) | 0;
          return o = u(d + Math.round(g * c / 2 + (h - d - (t.length - 1 + c) * g) / 2), g), s = 0, e = {
            t: "rangeRoundPoints",
            a: arguments
          }, a;
        }, a.rangeBands = function(l, c, d) {
          arguments.length < 2 && (c = 0), arguments.length < 3 && (d = c);
          var h = l[1] < l[0], g = l[h - 0], m = l[1 - h], w = (m - g) / (t.length - c + 2 * d);
          return o = u(g + w * d, w), h && o.reverse(), s = w * (1 - c), e = {
            t: "rangeBands",
            a: arguments
          }, a;
        }, a.rangeRoundBands = function(l, c, d) {
          arguments.length < 2 && (c = 0), arguments.length < 3 && (d = c);
          var h = l[1] < l[0], g = l[h - 0], m = l[1 - h], w = Math.floor((m - g) / (t.length - c + 2 * d));
          return o = u(g + Math.round((m - g - (t.length - c) * w) / 2), w), h && o.reverse(), s = Math.round(w * (1 - c)), e = {
            t: "rangeRoundBands",
            a: arguments
          }, a;
        }, a.rangeBand = function() {
          return s;
        }, a.rangeExtent = function() {
          return gr(e.a[0]);
        }, a.copy = function() {
          return mu(t, e);
        }, a.domain(t);
      }
      i.scale.category10 = function() {
        return i.scale.ordinal().range(np);
      }, i.scale.category20 = function() {
        return i.scale.ordinal().range(rp);
      }, i.scale.category20b = function() {
        return i.scale.ordinal().range(ip);
      }, i.scale.category20c = function() {
        return i.scale.ordinal().range(op);
      };
      var np = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(Zr), rp = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(Zr), ip = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(Zr), op = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(Zr);
      i.scale.quantile = function() {
        return bu([], []);
      };
      function bu(t, e) {
        var n;
        function o() {
          var a = 0, u = e.length;
          for (n = []; ++a < u; ) n[a - 1] = i.quantile(t, a / u);
          return s;
        }
        function s(a) {
          if (!isNaN(a = +a)) return e[i.bisect(n, a)];
        }
        return s.domain = function(a) {
          return arguments.length ? (t = a.map(q).filter(J).sort(B), o()) : t;
        }, s.range = function(a) {
          return arguments.length ? (e = a, o()) : e;
        }, s.quantiles = function() {
          return n;
        }, s.invertExtent = function(a) {
          return a = e.indexOf(a), a < 0 ? [NaN, NaN] : [a > 0 ? n[a - 1] : t[0], a < n.length ? n[a] : t[t.length - 1]];
        }, s.copy = function() {
          return bu(t, e);
        }, o();
      }
      i.scale.quantize = function() {
        return vu(0, 1, [0, 1]);
      };
      function vu(t, e, n) {
        var o, s;
        function a(l) {
          return n[Math.max(0, Math.min(s, Math.floor(o * (l - t))))];
        }
        function u() {
          return o = n.length / (e - t), s = n.length - 1, a;
        }
        return a.domain = function(l) {
          return arguments.length ? (t = +l[0], e = +l[l.length - 1], u()) : [t, e];
        }, a.range = function(l) {
          return arguments.length ? (n = l, u()) : n;
        }, a.invertExtent = function(l) {
          return l = n.indexOf(l), l = l < 0 ? NaN : l / o + t, [l, l + 1 / o];
        }, a.copy = function() {
          return vu(t, e, n);
        }, u();
      }
      i.scale.threshold = function() {
        return yu([0.5], [0, 1]);
      };
      function yu(t, e) {
        function n(o) {
          if (o <= o) return e[i.bisect(t, o)];
        }
        return n.domain = function(o) {
          return arguments.length ? (t = o, n) : t;
        }, n.range = function(o) {
          return arguments.length ? (e = o, n) : e;
        }, n.invertExtent = function(o) {
          return o = e.indexOf(o), [t[o - 1], t[o]];
        }, n.copy = function() {
          return yu(t, e);
        }, n;
      }
      i.scale.identity = function() {
        return _u([0, 1]);
      };
      function _u(t) {
        function e(n) {
          return +n;
        }
        return e.invert = e, e.domain = e.range = function(n) {
          return arguments.length ? (t = n.map(e), e) : t;
        }, e.ticks = function(n) {
          return fs(t, n);
        }, e.tickFormat = function(n, o) {
          return ds(t, n, o);
        }, e.copy = function() {
          return _u(t);
        }, e;
      }
      i.svg = {};
      function sp() {
        return 0;
      }
      i.svg.arc = function() {
        var t = ap, e = lp, n = sp, o = Ii, s = wu, a = Su, u = up;
        function l() {
          var d = Math.max(0, +t.apply(this, arguments)), h = Math.max(0, +e.apply(this, arguments)), g = s.apply(this, arguments) - re, m = a.apply(this, arguments) - re, w = Math.abs(m - g), k = g > m ? 0 : 1;
          if (h < d && (v = h, h = d, d = v), w >= Yf) return c(h, k) + (d ? c(d, 1 - k) : "") + "Z";
          var v, _, S, T, C = 0, M = 0, I, R, O, F, G, X, ut, nt, rt = [];
          if ((T = (+u.apply(this, arguments) || 0) / 2) && (S = o === Ii ? Math.sqrt(d * d + h * h) : +o.apply(this, arguments), k || (M *= -1), h && (M = En(S / h * Math.sin(T))), d && (C = En(S / d * Math.sin(T)))), h) {
            I = h * Math.cos(g + M), R = h * Math.sin(g + M), O = h * Math.cos(m - M), F = h * Math.sin(m - M);
            var V = Math.abs(m - g - 2 * M) <= Nt ? 0 : 1;
            if (M && zi(I, R, O, F) === k ^ V) {
              var W = (g + m) / 2;
              I = h * Math.cos(W), R = h * Math.sin(W), O = F = null;
            }
          } else
            I = R = 0;
          if (d) {
            G = d * Math.cos(m - C), X = d * Math.sin(m - C), ut = d * Math.cos(g + C), nt = d * Math.sin(g + C);
            var Z = Math.abs(g - m + 2 * C) <= Nt ? 0 : 1;
            if (C && zi(G, X, ut, nt) === 1 - k ^ Z) {
              var $ = (g + m) / 2;
              G = d * Math.cos($), X = d * Math.sin($), ut = nt = null;
            }
          } else
            G = X = 0;
          if (w > ft && (v = Math.min(Math.abs(h - d) / 2, +n.apply(this, arguments))) > 1e-3) {
            _ = d < h ^ k ? 0 : 1;
            var Q = v, gt = v;
            if (w < Nt) {
              var Ct = ut == null ? [G, X] : O == null ? [I, R] : Ko([I, R], [ut, nt], [O, F], [G, X]), At = I - Ct[0], $t = R - Ct[1], qt = O - Ct[0], we = F - Ct[1], Me = 1 / Math.sin(Math.acos((At * qt + $t * we) / (Math.sqrt(At * At + $t * $t) * Math.sqrt(qt * qt + we * we))) / 2), Se = Math.sqrt(Ct[0] * Ct[0] + Ct[1] * Ct[1]);
              gt = Math.min(v, (d - Se) / (Me - 1)), Q = Math.min(v, (h - Se) / (Me + 1));
            }
            if (O != null) {
              var Pe = Di(ut == null ? [G, X] : [ut, nt], [I, R], h, Q, k), _e = Di([O, F], [G, X], h, Q, k);
              v === Q ? rt.push("M", Pe[0], "A", Q, ",", Q, " 0 0,", _, " ", Pe[1], "A", h, ",", h, " 0 ", 1 - k ^ zi(Pe[1][0], Pe[1][1], _e[1][0], _e[1][1]), ",", k, " ", _e[1], "A", Q, ",", Q, " 0 0,", _, " ", _e[0]) : rt.push("M", Pe[0], "A", Q, ",", Q, " 0 1,", _, " ", _e[0]);
            } else
              rt.push("M", I, ",", R);
            if (ut != null) {
              var Le = Di([I, R], [ut, nt], d, -gt, k), Kn = Di([G, X], O == null ? [I, R] : [O, F], d, -gt, k);
              v === gt ? rt.push("L", Kn[0], "A", gt, ",", gt, " 0 0,", _, " ", Kn[1], "A", d, ",", d, " 0 ", k ^ zi(Kn[1][0], Kn[1][1], Le[1][0], Le[1][1]), ",", 1 - k, " ", Le[1], "A", gt, ",", gt, " 0 0,", _, " ", Le[0]) : rt.push("L", Kn[0], "A", gt, ",", gt, " 0 0,", _, " ", Le[0]);
            } else
              rt.push("L", G, ",", X);
          } else
            rt.push("M", I, ",", R), O != null && rt.push("A", h, ",", h, " 0 ", V, ",", k, " ", O, ",", F), rt.push("L", G, ",", X), ut != null && rt.push("A", d, ",", d, " 0 ", Z, ",", 1 - k, " ", ut, ",", nt);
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
          return arguments.length ? (o = d == Ii ? Ii : Gt(d), l) : o;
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
      function ap(t) {
        return t.innerRadius;
      }
      function lp(t) {
        return t.outerRadius;
      }
      function wu(t) {
        return t.startAngle;
      }
      function Su(t) {
        return t.endAngle;
      }
      function up(t) {
        return t && t.padAngle;
      }
      function zi(t, e, n, o) {
        return (t - n) * e - (e - o) * t > 0 ? 0 : 1;
      }
      function Di(t, e, n, o, s) {
        var a = t[0] - e[0], u = t[1] - e[1], l = (s ? o : -o) / Math.sqrt(a * a + u * u), c = l * u, d = -l * a, h = t[0] + c, g = t[1] + d, m = e[0] + c, w = e[1] + d, k = (h + m) / 2, v = (g + w) / 2, _ = m - h, S = w - g, T = _ * _ + S * S, C = n - o, M = h * w - m * g, I = (S < 0 ? -1 : 1) * Math.sqrt(Math.max(0, C * C * T - M * M)), R = (M * S - _ * I) / T, O = (-M * _ - S * I) / T, F = (M * S + _ * I) / T, G = (-M * _ + S * I) / T, X = R - k, ut = O - v, nt = F - k, rt = G - v;
        return X * X + ut * ut > nt * nt + rt * rt && (R = F, O = G), [[R - c, O - d], [R * n / C, O * n / C]];
      }
      function xu(t) {
        var e = ur, n = Tr, o = Er, s = Ke, a = s.key, u = 0.7;
        function l(c) {
          var d = [], h = [], g = -1, m = c.length, w, k = Gt(e), v = Gt(n);
          function _() {
            d.push("M", s(t(h), u));
          }
          for (; ++g < m; )
            o.call(this, w = c[g], g) ? h.push([+k.call(this, w, g), +v.call(this, w, g)]) : h.length && (_(), h = []);
          return h.length && _(), d.length ? d.join("") : null;
        }
        return l.x = function(c) {
          return arguments.length ? (e = c, l) : e;
        }, l.y = function(c) {
          return arguments.length ? (n = c, l) : n;
        }, l.defined = function(c) {
          return arguments.length ? (o = c, l) : o;
        }, l.interpolate = function(c) {
          return arguments.length ? (typeof c == "function" ? a = s = c : a = (s = hs.get(c) || Ke).key, l) : a;
        }, l.tension = function(c) {
          return arguments.length ? (u = c, l) : u;
        }, l;
      }
      i.svg.line = function() {
        return xu(Kt);
      };
      var hs = i.map({
        linear: Ke,
        "linear-closed": Cu,
        step: cp,
        "step-before": ps,
        "step-after": gs,
        basis: Eu,
        "basis-open": pp,
        "basis-closed": gp,
        bundle: mp,
        cardinal: hp,
        "cardinal-open": fp,
        "cardinal-closed": dp,
        monotone: yp
      });
      hs.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function Ke(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function Cu(t) {
        return t.join("L") + "Z";
      }
      function cp(t) {
        for (var e = 0, n = t.length, o = t[0], s = [o[0], ",", o[1]]; ++e < n; ) s.push("H", (o[0] + (o = t[e])[0]) / 2, "V", o[1]);
        return n > 1 && s.push("H", o[0]), s.join("");
      }
      function ps(t) {
        for (var e = 0, n = t.length, o = t[0], s = [o[0], ",", o[1]]; ++e < n; ) s.push("V", (o = t[e])[1], "H", o[0]);
        return s.join("");
      }
      function gs(t) {
        for (var e = 0, n = t.length, o = t[0], s = [o[0], ",", o[1]]; ++e < n; ) s.push("H", (o = t[e])[0], "V", o[1]);
        return s.join("");
      }
      function fp(t, e) {
        return t.length < 4 ? Ke(t) : t[1] + ji(t.slice(1, -1), ms(t, e));
      }
      function dp(t, e) {
        return t.length < 3 ? Cu(t) : t[0] + ji((t.push(t[0]), t), ms([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function hp(t, e) {
        return t.length < 3 ? Ke(t) : t[0] + ji(t, ms(t, e));
      }
      function ji(t, e) {
        if (e.length < 1 || t.length != e.length && t.length != e.length + 2)
          return Ke(t);
        var n = t.length != e.length, o = "", s = t[0], a = t[1], u = e[0], l = u, c = 1;
        if (n && (o += "Q" + (a[0] - u[0] * 2 / 3) + "," + (a[1] - u[1] * 2 / 3) + "," + a[0] + "," + a[1], s = t[1], c = 2), e.length > 1) {
          l = e[1], a = t[c], c++, o += "C" + (s[0] + u[0]) + "," + (s[1] + u[1]) + "," + (a[0] - l[0]) + "," + (a[1] - l[1]) + "," + a[0] + "," + a[1];
          for (var d = 2; d < e.length; d++, c++)
            a = t[c], l = e[d], o += "S" + (a[0] - l[0]) + "," + (a[1] - l[1]) + "," + a[0] + "," + a[1];
        }
        if (n) {
          var h = t[c];
          o += "Q" + (a[0] + l[0] * 2 / 3) + "," + (a[1] + l[1] * 2 / 3) + "," + h[0] + "," + h[1];
        }
        return o;
      }
      function ms(t, e) {
        for (var n = [], o = (1 - e) / 2, s, a = t[0], u = t[1], l = 1, c = t.length; ++l < c; )
          s = a, a = u, u = t[l], n.push([o * (u[0] - s[0]), o * (u[1] - s[1])]);
        return n;
      }
      function Eu(t) {
        if (t.length < 3) return Ke(t);
        var e = 1, n = t.length, o = t[0], s = o[0], a = o[1], u = [s, s, s, (o = t[1])[0]], l = [a, a, a, o[1]], c = [s, ",", a, "L", je(Pn, u), ",", je(Pn, l)];
        for (t.push(t[n - 1]); ++e <= n; )
          o = t[e], u.shift(), u.push(o[0]), l.shift(), l.push(o[1]), bs(c, u, l);
        return t.pop(), c.push("L", o), c.join("");
      }
      function pp(t) {
        if (t.length < 4) return Ke(t);
        for (var e = [], n = -1, o = t.length, s, a = [0], u = [0]; ++n < 3; )
          s = t[n], a.push(s[0]), u.push(s[1]);
        for (e.push(je(Pn, a) + "," + je(Pn, u)), --n; ++n < o; )
          s = t[n], a.shift(), a.push(s[0]), u.shift(), u.push(s[1]), bs(e, a, u);
        return e.join("");
      }
      function gp(t) {
        for (var e, n = -1, o = t.length, s = o + 4, a, u = [], l = []; ++n < 4; )
          a = t[n % o], u.push(a[0]), l.push(a[1]);
        for (e = [je(Pn, u), ",", je(Pn, l)], --n; ++n < s; )
          a = t[n % o], u.shift(), u.push(a[0]), l.shift(), l.push(a[1]), bs(e, u, l);
        return e.join("");
      }
      function mp(t, e) {
        var n = t.length - 1;
        if (n)
          for (var o = t[0][0], s = t[0][1], a = t[n][0] - o, u = t[n][1] - s, l = -1, c, d; ++l <= n; )
            c = t[l], d = l / n, c[0] = e * c[0] + (1 - e) * (o + d * a), c[1] = e * c[1] + (1 - e) * (s + d * u);
        return Eu(t);
      }
      function je(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var Mu = [0, 2 / 3, 1 / 3, 0], ku = [0, 1 / 3, 2 / 3, 0], Pn = [0, 1 / 6, 2 / 3, 1 / 6];
      function bs(t, e, n) {
        t.push("C", je(Mu, e), ",", je(Mu, n), ",", je(ku, e), ",", je(ku, n), ",", je(Pn, e), ",", je(Pn, n));
      }
      function vs(t, e) {
        return (e[1] - t[1]) / (e[0] - t[0]);
      }
      function bp(t) {
        for (var e = 0, n = t.length - 1, o = [], s = t[0], a = t[1], u = o[0] = vs(s, a); ++e < n; )
          o[e] = (u + (u = vs(s = a, a = t[e + 1]))) / 2;
        return o[e] = u, o;
      }
      function vp(t) {
        for (var e = [], n, o, s, a, u = bp(t), l = -1, c = t.length - 1; ++l < c; )
          n = vs(t[l], t[l + 1]), D(n) < ft ? u[l] = u[l + 1] = 0 : (o = u[l] / n, s = u[l + 1] / n, a = o * o + s * s, a > 9 && (a = n * 3 / Math.sqrt(a), u[l] = a * o, u[l + 1] = a * s));
        for (l = -1; ++l <= c; )
          a = (t[Math.min(c, l + 1)][0] - t[Math.max(0, l - 1)][0]) / (6 * (1 + u[l] * u[l])), e.push([a || 0, u[l] * a || 0]);
        return e;
      }
      function yp(t) {
        return t.length < 3 ? Ke(t) : t[0] + ji(t, vp(t));
      }
      i.svg.line.radial = function() {
        var t = xu(Tu);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function Tu(t) {
        for (var e, n = -1, o = t.length, s, a; ++n < o; )
          e = t[n], s = e[0], a = e[1] - re, e[0] = s * Math.cos(a), e[1] = s * Math.sin(a);
        return t;
      }
      function Nu(t) {
        var e = ur, n = ur, o = 0, s = Tr, a = Er, u = Ke, l = u.key, c = u, d = "L", h = 0.7;
        function g(m) {
          var w = [], k = [], v = [], _ = -1, S = m.length, T, C = Gt(e), M = Gt(o), I = e === n ? function() {
            return O;
          } : Gt(n), R = o === s ? function() {
            return F;
          } : Gt(s), O, F;
          function G() {
            w.push("M", u(t(v), h), d, c(t(k.reverse()), h), "Z");
          }
          for (; ++_ < S; )
            a.call(this, T = m[_], _) ? (k.push([O = +C.call(this, T, _), F = +M.call(this, T, _)]), v.push([+I.call(this, T, _), +R.call(this, T, _)])) : k.length && (G(), k = [], v = []);
          return k.length && G(), w.length ? w.join("") : null;
        }
        return g.x = function(m) {
          return arguments.length ? (e = n = m, g) : n;
        }, g.x0 = function(m) {
          return arguments.length ? (e = m, g) : e;
        }, g.x1 = function(m) {
          return arguments.length ? (n = m, g) : n;
        }, g.y = function(m) {
          return arguments.length ? (o = s = m, g) : s;
        }, g.y0 = function(m) {
          return arguments.length ? (o = m, g) : o;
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
      ps.reverse = gs, gs.reverse = ps, i.svg.area = function() {
        return Nu(Kt);
      }, i.svg.area.radial = function() {
        var t = Nu(Tu);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, i.svg.chord = function() {
        var t = Go, e = qo, n = _p, o = wu, s = Su;
        function a(h, g) {
          var m = u(this, t, h, g), w = u(this, e, h, g);
          return "M" + m.p0 + c(m.r, m.p1, m.a1 - m.a0) + (l(m, w) ? d(m.r, m.p1, m.r, m.p0) : d(m.r, m.p1, w.r, w.p0) + c(w.r, w.p1, w.a1 - w.a0) + d(w.r, w.p1, m.r, m.p0)) + "Z";
        }
        function u(h, g, m, w) {
          var k = g.call(h, m, w), v = n.call(h, k, w), _ = o.call(h, k, w) - re, S = s.call(h, k, w) - re;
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
          return arguments.length ? (o = Gt(h), a) : o;
        }, a.endAngle = function(h) {
          return arguments.length ? (s = Gt(h), a) : s;
        }, a;
      };
      function _p(t) {
        return t.radius;
      }
      i.svg.diagonal = function() {
        var t = Go, e = qo, n = Au;
        function o(s, a) {
          var u = t.call(this, s, a), l = e.call(this, s, a), c = (u.y + l.y) / 2, d = [u, {
            x: u.x,
            y: c
          }, {
            x: l.x,
            y: c
          }, l];
          return d = d.map(n), "M" + d[0] + "C" + d[1] + " " + d[2] + " " + d[3];
        }
        return o.source = function(s) {
          return arguments.length ? (t = Gt(s), o) : t;
        }, o.target = function(s) {
          return arguments.length ? (e = Gt(s), o) : e;
        }, o.projection = function(s) {
          return arguments.length ? (n = s, o) : n;
        }, o;
      };
      function Au(t) {
        return [t.x, t.y];
      }
      i.svg.diagonal.radial = function() {
        var t = i.svg.diagonal(), e = Au, n = t.projection;
        return t.projection = function(o) {
          return arguments.length ? n(wp(e = o)) : e;
        }, t;
      };
      function wp(t) {
        return function() {
          var e = t.apply(this, arguments), n = e[0], o = e[1] - re;
          return [n * Math.cos(o), n * Math.sin(o)];
        };
      }
      i.svg.symbol = function() {
        var t = xp, e = Sp;
        function n(o, s) {
          return (Lu.get(t.call(this, o, s)) || Pu)(e.call(this, o, s));
        }
        return n.type = function(o) {
          return arguments.length ? (t = Gt(o), n) : t;
        }, n.size = function(o) {
          return arguments.length ? (e = Gt(o), n) : e;
        }, n;
      };
      function Sp() {
        return 64;
      }
      function xp() {
        return "circle";
      }
      function Pu(t) {
        var e = Math.sqrt(t / Nt);
        return "M0," + e + "A" + e + "," + e + " 0 1,1 0," + -e + "A" + e + "," + e + " 0 1,1 0," + e + "Z";
      }
      var Lu = i.map({
        circle: Pu,
        cross: function(t) {
          var e = Math.sqrt(t / 5) / 2;
          return "M" + -3 * e + "," + -e + "H" + -e + "V" + -3 * e + "H" + e + "V" + -e + "H" + 3 * e + "V" + e + "H" + e + "V" + 3 * e + "H" + -e + "V" + e + "H" + -3 * e + "Z";
        },
        diamond: function(t) {
          var e = Math.sqrt(t / (2 * Fu)), n = e * Fu;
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
      i.svg.symbolTypes = Lu.keys();
      var Ui = Math.sqrt(3), Fu = Math.tan(30 * kt);
      Lt.transition = function(t) {
        for (var e = Hn || ++Ru, n = _s(t), o = [], s, a, u = $i || {
          time: Date.now(),
          ease: th,
          delay: 0,
          duration: 250
        }, l = -1, c = this.length; ++l < c; ) {
          o.push(s = []);
          for (var d = this[l], h = -1, g = d.length; ++h < g; )
            (a = d[h]) && Bi(a, h, n, e, u), s.push(a);
        }
        return Ir(o, n, e);
      }, Lt.interrupt = function(t) {
        return this.each(t == null ? Vi : Ou(_s(t)));
      };
      var Vi = Ou(_s());
      function Ou(t) {
        return function() {
          var e, n, o;
          (e = this[t]) && (o = e[n = e.active]) && (o.timer.c = null, o.timer.t = NaN, --e.count ? delete e[n] : delete this[t], e.active += 0.5, o.event && o.event.interrupt.call(this, this.__data__, o.index));
        };
      }
      function Ir(t, e, n) {
        return fn(t, fe), t.namespace = e, t.id = n, t;
      }
      var fe = [], Ru = 0, Hn, $i;
      fe.call = Lt.call, fe.empty = Lt.empty, fe.node = Lt.node, fe.size = Lt.size, i.transition = function(t, e) {
        return t && t.transition ? Hn ? t.transition(e) : t : i.selection().transition(t);
      }, i.transition.prototype = fe, fe.select = function(t) {
        var e = this.id, n = this.namespace, o = [], s, a, u;
        t = Be(t);
        for (var l = -1, c = this.length; ++l < c; ) {
          o.push(s = []);
          for (var d = this[l], h = -1, g = d.length; ++h < g; )
            (u = d[h]) && (a = t.call(u, u.__data__, h, l)) ? ("__data__" in u && (a.__data__ = u.__data__), Bi(a, h, n, e, u[n][e]), s.push(a)) : s.push(null);
        }
        return Ir(o, n, e);
      }, fe.selectAll = function(t) {
        var e = this.id, n = this.namespace, o = [], s, a, u, l, c;
        t = rn(t);
        for (var d = -1, h = this.length; ++d < h; )
          for (var g = this[d], m = -1, w = g.length; ++m < w; )
            if (u = g[m]) {
              c = u[n][e], a = t.call(u, u.__data__, m, d), o.push(s = []);
              for (var k = -1, v = a.length; ++k < v; )
                (l = a[k]) && Bi(l, k, n, e, c), s.push(l);
            }
        return Ir(o, n, e);
      }, fe.filter = function(t) {
        var e = [], n, o, s;
        typeof t != "function" && (t = st(t));
        for (var a = 0, u = this.length; a < u; a++) {
          e.push(n = []);
          for (var o = this[a], l = 0, c = o.length; l < c; l++)
            (s = o[l]) && t.call(s, s.__data__, l, a) && n.push(s);
        }
        return Ir(e, this.namespace, this.id);
      }, fe.tween = function(t, e) {
        var n = this.id, o = this.namespace;
        return arguments.length < 2 ? this.node()[o][n].tween.get(t) : Qt(this, e == null ? function(s) {
          s[o][n].tween.remove(t);
        } : function(s) {
          s[o][n].tween.set(t, e);
        });
      };
      function ys(t, e, n, o) {
        var s = t.id, a = t.namespace;
        return Qt(t, typeof n == "function" ? function(u, l, c) {
          u[a][s].tween.set(e, o(n.call(u, u.__data__, l, c)));
        } : (n = o(n), function(u) {
          u[a][s].tween.set(e, n);
        }));
      }
      fe.attr = function(t, e) {
        if (arguments.length < 2) {
          for (e in t) this.attr(e, t[e]);
          return this;
        }
        var n = t == "transform" ? Kl : Wn, o = i.ns.qualify(t);
        function s() {
          this.removeAttribute(o);
        }
        function a() {
          this.removeAttributeNS(o.space, o.local);
        }
        function u(c) {
          return c == null ? s : (c += "", function() {
            var d = this.getAttribute(o), h;
            return d !== c && (h = n(d, c), function(g) {
              this.setAttribute(o, h(g));
            });
          });
        }
        function l(c) {
          return c == null ? a : (c += "", function() {
            var d = this.getAttributeNS(o.space, o.local), h;
            return d !== c && (h = n(d, c), function(g) {
              this.setAttributeNS(o.space, o.local, h(g));
            });
          });
        }
        return ys(this, "attr." + t, e, o.local ? l : u);
      }, fe.attrTween = function(t, e) {
        var n = i.ns.qualify(t);
        function o(a, u) {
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
        return this.tween("attr." + t, n.local ? s : o);
      }, fe.style = function(t, e, n) {
        var o = arguments.length;
        if (o < 3) {
          if (typeof t != "string") {
            o < 2 && (e = "");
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
            var l = x(this).getComputedStyle(this, null).getPropertyValue(t), c;
            return l !== u && (c = Wn(l, u), function(d) {
              this.style.setProperty(t, c(d), n);
            });
          });
        }
        return ys(this, "style." + t, e, a);
      }, fe.styleTween = function(t, e, n) {
        arguments.length < 3 && (n = "");
        function o(s, a) {
          var u = e.call(this, s, a, x(this).getComputedStyle(this, null).getPropertyValue(t));
          return u && function(l) {
            this.style.setProperty(t, u(l), n);
          };
        }
        return this.tween("style." + t, o);
      }, fe.text = function(t) {
        return ys(this, "text", t, Cp);
      };
      function Cp(t) {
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
        return arguments.length < 1 ? this.node()[n][e].ease : (typeof t != "function" && (t = i.ease.apply(i, arguments)), Qt(this, function(o) {
          o[n][e].ease = t;
        }));
      }, fe.delay = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].delay : Qt(this, typeof t == "function" ? function(o, s, a) {
          o[n][e].delay = +t.call(o, o.__data__, s, a);
        } : (t = +t, function(o) {
          o[n][e].delay = t;
        }));
      }, fe.duration = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].duration : Qt(this, typeof t == "function" ? function(o, s, a) {
          o[n][e].duration = Math.max(1, t.call(o, o.__data__, s, a));
        } : (t = Math.max(1, t), function(o) {
          o[n][e].duration = t;
        }));
      }, fe.each = function(t, e) {
        var n = this.id, o = this.namespace;
        if (arguments.length < 2) {
          var s = $i, a = Hn;
          try {
            Hn = n, Qt(this, function(u, l, c) {
              $i = u[o][n], t.call(u, u.__data__, l, c);
            });
          } finally {
            $i = s, Hn = a;
          }
        } else
          Qt(this, function(u) {
            var l = u[o][n];
            (l.event || (l.event = i.dispatch("start", "end", "interrupt"))).on(t, e);
          });
        return this;
      }, fe.transition = function() {
        for (var t = this.id, e = ++Ru, n = this.namespace, o = [], s, a, u, l, c = 0, d = this.length; c < d; c++) {
          o.push(s = []);
          for (var a = this[c], h = 0, g = a.length; h < g; h++)
            (u = a[h]) && (l = u[n][t], Bi(u, h, n, e, {
              time: l.time,
              ease: l.ease,
              delay: l.delay + l.duration,
              duration: l.duration
            })), s.push(u);
        }
        return Ir(o, n, e);
      };
      function _s(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function Bi(t, e, n, o, s) {
        var a = t[n] || (t[n] = {
          active: 0,
          count: 0
        }), u = a[o], l, c, d, h, g;
        function m(v) {
          var _ = u.delay;
          if (c.t = _ + l, _ <= v) return w(v - _);
          c.c = w;
        }
        function w(v) {
          var _ = a.active, S = a[_];
          S && (S.timer.c = null, S.timer.t = NaN, --a.count, delete a[_], S.event && S.event.interrupt.call(t, t.__data__, S.index));
          for (var T in a)
            if (+T < o) {
              var C = a[T];
              C.timer.c = null, C.timer.t = NaN, --a.count, delete a[T];
            }
          c.c = k, si(function() {
            return c.c && k(v || 1) && (c.c = null, c.t = NaN), 1;
          }, 0, l), a.active = o, u.event && u.event.start.call(t, t.__data__, e), g = [], u.tween.forEach(function(M, I) {
            (I = I.call(t, t.__data__, e)) && g.push(I);
          }), h = u.ease, d = u.duration;
        }
        function k(v) {
          for (var _ = v / d, S = h(_), T = g.length; T > 0; )
            g[--T].call(t, S);
          if (_ >= 1)
            return u.event && u.event.end.call(t, t.__data__, e), --a.count ? delete a[o] : delete t[n], 1;
        }
        u || (l = s.time, c = si(m, 0, l), u = a[o] = {
          tween: new dt(),
          time: l,
          timer: c,
          delay: s.delay,
          duration: s.duration,
          ease: s.ease,
          index: e
        }, s = null, ++a.count);
      }
      i.svg.axis = function() {
        var t = i.scale.linear(), e = Iu, n = 6, o = 6, s = 3, a = [10], u = null, l;
        function c(d) {
          d.each(function() {
            var h = i.select(this), g = this.__chart__ || t, m = this.__chart__ = t.copy(), w = u ?? (m.ticks ? m.ticks.apply(m, a) : m.domain()), k = l ?? (m.tickFormat ? m.tickFormat.apply(m, a) : Kt), v = h.selectAll(".tick").data(w, m), _ = v.enter().insert("g", ".domain").attr("class", "tick").style("opacity", ft), S = i.transition(v.exit()).style("opacity", ft).remove(), T = i.transition(v.order()).style("opacity", 1), C = Math.max(n, 0) + s, M, I = Li(m), R = h.selectAll(".domain").data([0]), O = (R.enter().append("path").attr("class", "domain"), i.transition(R));
            _.append("line"), _.append("text");
            var F = _.select("line"), G = T.select("line"), X = v.select("text").text(k), ut = _.select("text"), nt = T.select("text"), rt = e === "top" || e === "left" ? -1 : 1, V, W, Z, $;
            if (e === "bottom" || e === "top" ? (M = Mp, V = "x", Z = "y", W = "x2", $ = "y2", X.attr("dy", rt < 0 ? "0em" : ".71em").style("text-anchor", "middle"), O.attr("d", "M" + I[0] + "," + rt * o + "V0H" + I[1] + "V" + rt * o)) : (M = kp, V = "y", Z = "x", W = "y2", $ = "x2", X.attr("dy", ".32em").style("text-anchor", rt < 0 ? "end" : "start"), O.attr("d", "M" + rt * o + "," + I[0] + "H0V" + I[1] + "H" + rt * o)), F.attr($, rt * n), ut.attr(Z, rt * C), G.attr(W, 0).attr($, rt * n), nt.attr(V, 0).attr(Z, rt * C), m.rangeBand) {
              var Q = m, gt = Q.rangeBand() / 2;
              g = m = function(Ct) {
                return Q(Ct) + gt;
              };
            } else g.rangeBand ? g = m : S.call(M, m, g);
            _.call(M, g, m), T.call(M, m, m);
          });
        }
        return c.scale = function(d) {
          return arguments.length ? (t = d, c) : t;
        }, c.orient = function(d) {
          return arguments.length ? (e = d in Ep ? d + "" : Iu, c) : e;
        }, c.ticks = function() {
          return arguments.length ? (a = p(arguments), c) : a;
        }, c.tickValues = function(d) {
          return arguments.length ? (u = d, c) : u;
        }, c.tickFormat = function(d) {
          return arguments.length ? (l = d, c) : l;
        }, c.tickSize = function(d) {
          var h = arguments.length;
          return h ? (n = +d, o = +arguments[h - 1], c) : n;
        }, c.innerTickSize = function(d) {
          return arguments.length ? (n = +d, c) : n;
        }, c.outerTickSize = function(d) {
          return arguments.length ? (o = +d, c) : o;
        }, c.tickPadding = function(d) {
          return arguments.length ? (s = +d, c) : s;
        }, c.tickSubdivide = function() {
          return arguments.length && c;
        }, c;
      };
      var Iu = "bottom", Ep = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function Mp(t, e, n) {
        t.attr("transform", function(o) {
          var s = e(o);
          return "translate(" + (isFinite(s) ? s : n(o)) + ",0)";
        });
      }
      function kp(t, e, n) {
        t.attr("transform", function(o) {
          var s = e(o);
          return "translate(0," + (isFinite(s) ? s : n(o)) + ")";
        });
      }
      i.svg.brush = function() {
        var t = Fe(h, "brushstart", "brush", "brushend"), e = null, n = null, o = [0, 0], s = [0, 0], a, u, l = !0, c = !0, d = ws[0];
        function h(v) {
          v.each(function() {
            var _ = i.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", k).on("touchstart.brush", k), S = _.selectAll(".background").data([0]);
            S.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), _.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var T = _.selectAll(".resize").data(d, Kt);
            T.exit().remove(), T.enter().append("g").attr("class", function(R) {
              return "resize " + R;
            }).style("cursor", function(R) {
              return Tp[R];
            }).append("rect").attr("x", function(R) {
              return /[ew]$/.test(R) ? -3 : null;
            }).attr("y", function(R) {
              return /^[ns]/.test(R) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), T.style("display", h.empty() ? "none" : null);
            var C = i.transition(_), M = i.transition(S), I;
            e && (I = Li(e), M.attr("x", I[0]).attr("width", I[1] - I[0]), m(C)), n && (I = Li(n), M.attr("y", I[0]).attr("height", I[1] - I[0]), w(C)), g(C);
          });
        }
        h.event = function(v) {
          v.each(function() {
            var _ = t.of(this, arguments), S = {
              x: o,
              y: s,
              i: a,
              j: u
            }, T = this.__chart__ || S;
            this.__chart__ = S, Hn ? i.select(this).transition().each("start.brush", function() {
              a = T.i, u = T.j, o = T.x, s = T.y, _({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var C = Pi(o, S.x), M = Pi(s, S.y);
              return a = u = null, function(I) {
                o = S.x = C(I), s = S.y = M(I), _({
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
            return "translate(" + o[+/e$/.test(_)] + "," + s[+/^s/.test(_)] + ")";
          });
        }
        function m(v) {
          v.select(".extent").attr("x", o[0]), v.selectAll(".extent,.n>rect,.s>rect").attr("width", o[1] - o[0]);
        }
        function w(v) {
          v.select(".extent").attr("y", s[0]), v.selectAll(".extent,.e>rect,.w>rect").attr("height", s[1] - s[0]);
        }
        function k() {
          var v = this, _ = i.select(i.event.target), S = t.of(v, arguments), T = i.select(v), C = _.datum(), M = !/^(n|s)$/.test(C) && e, I = !/^(e|w)$/.test(C) && n, R = _.classed("extent"), O = Hr(v), F, G = i.mouse(v), X, ut = i.select(x(v)).on("keydown.brush", V).on("keyup.brush", W);
          if (i.event.changedTouches ? ut.on("touchmove.brush", Z).on("touchend.brush", Q) : ut.on("mousemove.brush", Z).on("mouseup.brush", Q), T.interrupt().selectAll("*").interrupt(), R)
            G[0] = o[0] - G[0], G[1] = s[0] - G[1];
          else if (C) {
            var nt = +/w$/.test(C), rt = +/^n/.test(C);
            X = [o[1 - nt] - G[0], s[1 - rt] - G[1]], G[0] = o[nt], G[1] = s[rt];
          } else i.event.altKey && (F = G.slice());
          T.style("pointer-events", "none").selectAll(".resize").style("display", null), i.select("body").style("cursor", _.style("cursor")), S({
            type: "brushstart"
          }), Z();
          function V() {
            i.event.keyCode == 32 && (R || (F = null, G[0] -= o[1], G[1] -= s[1], R = 2), ne());
          }
          function W() {
            i.event.keyCode == 32 && R == 2 && (G[0] += o[1], G[1] += s[1], R = 0, ne());
          }
          function Z() {
            var gt = i.mouse(v), Ct = !1;
            X && (gt[0] += X[0], gt[1] += X[1]), R || (i.event.altKey ? (F || (F = [(o[0] + o[1]) / 2, (s[0] + s[1]) / 2]), G[0] = o[+(gt[0] < F[0])], G[1] = s[+(gt[1] < F[1])]) : F = null), M && $(gt, e, 0) && (m(T), Ct = !0), I && $(gt, n, 1) && (w(T), Ct = !0), Ct && (g(T), S({
              type: "brush",
              mode: R ? "move" : "resize"
            }));
          }
          function $(gt, Ct, At) {
            var $t = Li(Ct), qt = $t[0], we = $t[1], Me = G[At], Se = At ? s : o, Pe = Se[1] - Se[0], _e, Le;
            if (R && (qt -= Me, we -= Pe + Me), _e = (At ? c : l) ? Math.max(qt, Math.min(we, gt[At])) : gt[At], R ? Le = (_e += Me) + Pe : (F && (Me = Math.max(qt, Math.min(we, 2 * F[At] - _e))), Me < _e ? (Le = _e, _e = Me) : Le = Me), Se[0] != _e || Se[1] != Le)
              return At ? u = null : a = null, Se[0] = _e, Se[1] = Le, !0;
          }
          function Q() {
            Z(), T.style("pointer-events", "all").selectAll(".resize").style("display", h.empty() ? "none" : null), i.select("body").style("cursor", null), ut.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), O(), S({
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
          var _, S, T, C, M;
          return arguments.length ? (e && (_ = v[0], S = v[1], n && (_ = _[0], S = S[0]), a = [_, S], e.invert && (_ = e(_), S = e(S)), S < _ && (M = _, _ = S, S = M), (_ != o[0] || S != o[1]) && (o = [_, S])), n && (T = v[0], C = v[1], e && (T = T[1], C = C[1]), u = [T, C], n.invert && (T = n(T), C = n(C)), C < T && (M = T, T = C, C = M), (T != s[0] || C != s[1]) && (s = [T, C])), h) : (e && (a ? (_ = a[0], S = a[1]) : (_ = o[0], S = o[1], e.invert && (_ = e.invert(_), S = e.invert(S)), S < _ && (M = _, _ = S, S = M))), n && (u ? (T = u[0], C = u[1]) : (T = s[0], C = s[1], n.invert && (T = n.invert(T), C = n.invert(C)), C < T && (M = T, T = C, C = M))), e && n ? [[_, T], [S, C]] : e ? [_, S] : n && [T, C]);
        }, h.clear = function() {
          return h.empty() || (o = [0, 0], s = [0, 0], a = u = null), h;
        }, h.empty = function() {
          return !!e && o[0] == o[1] || !!n && s[0] == s[1];
        }, i.rebind(h, t, "on");
      };
      var Tp = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, ws = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], Ss = mt.format = qa.timeFormat, zu = Ss.utc, Du = zu("%Y-%m-%dT%H:%M:%S.%LZ");
      Ss.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? xs : Du;
      function xs(t) {
        return t.toISOString();
      }
      xs.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, xs.toString = Du.toString, mt.second = Un(function(t) {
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
        function o(a) {
          return t(a);
        }
        o.invert = function(a) {
          return Xn(t.invert(a));
        }, o.domain = function(a) {
          return arguments.length ? (t.domain(a), o) : t.domain().map(Xn);
        };
        function s(a, u) {
          var l = a[1] - a[0], c = l / u, d = i.bisect(Yi, c);
          return d == Yi.length ? [e.year, mr(a.map(function(h) {
            return h / 31536e6;
          }), u)[2]] : d ? e[c / Yi[d - 1] < Yi[d] / c ? d - 1 : d] : [Ap, mr(a, u)[2]];
        }
        return o.nice = function(a, u) {
          var l = o.domain(), c = gr(l), d = a == null ? s(c, 10) : typeof a == "number" && s(c, a);
          d && (a = d[0], u = d[1]);
          function h(g) {
            return !isNaN(g) && !a.range(g, Xn(+g + 1), u).length;
          }
          return o.domain(Fi(l, u > 1 ? {
            floor: function(g) {
              for (; h(g = a.floor(g)); ) g = Xn(g - 1);
              return g;
            },
            ceil: function(g) {
              for (; h(g = a.ceil(g)); ) g = Xn(+g + 1);
              return g;
            }
          } : a));
        }, o.ticks = function(a, u) {
          var l = gr(o.domain()), c = a == null ? s(l, 10) : typeof a == "number" ? s(l, a) : !a.range && [{
            range: a
          }, u];
          return c && (a = c[0], u = c[1]), a.range(l[0], Xn(+l[1] + 1), u < 1 ? 1 : u);
        }, o.tickFormat = function() {
          return n;
        }, o.copy = function() {
          return Cs(t.copy(), e, n);
        }, cs(o, t);
      }
      function Xn(t) {
        return new Date(t);
      }
      var Yi = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], Es = [[mt.second, 1], [mt.second, 5], [mt.second, 15], [mt.second, 30], [mt.minute, 1], [mt.minute, 5], [mt.minute, 15], [mt.minute, 30], [mt.hour, 1], [mt.hour, 3], [mt.hour, 6], [mt.hour, 12], [mt.day, 1], [mt.day, 2], [mt.week, 1], [mt.month, 1], [mt.month, 3], [mt.year, 1]], Np = Ss.multi([[".%L", function(t) {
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
      }], ["%Y", Er]]), Ap = {
        range: function(t, e, n) {
          return i.range(Math.ceil(t / n) * n, +e, n).map(Xn);
        },
        floor: Kt,
        ceil: Kt
      };
      Es.year = mt.year, mt.scale = function() {
        return Cs(i.scale.linear(), Es, Np);
      };
      var ju = Es.map(function(t) {
        return [t[0].utc, t[1]];
      }), Pp = zu.multi([[".%L", function(t) {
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
      ju.year = mt.year.utc, mt.scale.utc = function() {
        return Cs(i.scale.linear(), ju, Pp);
      }, i.text = Lo(function(t) {
        return t.responseText;
      }), i.json = function(t, e) {
        return ei(t, "application/json", Lp, e);
      };
      function Lp(t) {
        return JSON.parse(t.responseText);
      }
      i.html = function(t, e) {
        return ei(t, "text/html", Fp, e);
      };
      function Fp(t) {
        var e = b.createRange();
        return e.selectNode(b.body), e.createContextualFragment(t.responseText);
      }
      i.xml = Lo(function(t) {
        return t.responseXML;
      }), r.exports ? r.exports = i : this.d3 = i;
    }).call(globalThis);
  })(Os)), Os.exports;
}
var Vm = Um();
const Ie = /* @__PURE__ */ jm(Vm);
let va = { timebuckets: [], formatNumber: (r) => r };
function Zs({ timebuckets: r = [], formatNumber: i = null } = {}) {
  va = {
    timebuckets: r,
    formatNumber: typeof i == "function" ? i : (f) => f
  };
}
function Oc() {
  return typeof window < "u" ? window.jQuery : null;
}
const nr = {
  header(r, i) {
    const f = Oc();
    if (!f) return;
    const p = f("#grid_graph");
    p.html("");
    const b = i.range(), y = i.rangeBand(), x = Ie.select(p.get(0)).append("svg");
    x.attr("height", "15px"), x.attr("width", Math.max(p.width(), 0));
    const E = va.timebuckets;
    let N = 0;
    for (const L in E) {
      const j = r + b[L] + y / 2;
      if (N <= j) {
        const z = x.append("text").attr(
          "class",
          E[L].history ? "svgheaderhistory" : "svgheadertext"
        ).attr("x", j).attr("y", "12").attr("data-bucket", L).text(E[L].name).on("mouseenter", function() {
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
        N = j + z.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(r, i) {
    let f = Ie.select("#tooltip");
    f.empty() && (f = Ie.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), f.html("" + r).style("display", "block"), nr.moveTooltip(i);
  },
  hideTooltip(r) {
    Ie.select("#tooltip").style("display", "none");
    const i = r || Ie.event;
    if (i && typeof i.stopPropagation == "function")
      try {
        i.stopPropagation();
      } catch {
      }
  },
  moveTooltip(r) {
    const i = Oc();
    if (!i) return;
    const f = r || Ie.event || (typeof window < "u" ? window.event : null);
    if (!f) return;
    const p = f.pageX != null ? f.pageX : 0, b = f.pageY != null ? f.pageY : 0;
    let y = p + 5, x = b - 28;
    const E = i(window).width() - i("#tooltip").width() - 20, N = i(window).height() - i("#tooltip").height() - 20;
    if (y > E && (y = E, x = b + 5), x > N && (x = b - i("#tooltip").height() - 25), Ie.select("#tooltip").style("left", y + "px").style("top", x + "px"), typeof f.stopPropagation == "function")
      try {
        f.stopPropagation();
      } catch {
      }
  },
  miniAxis(r) {
    const i = this.scale().range(), f = this.scale().domain();
    r.append("path").attr("class", "domain").attr("d", "M-10 0 H0 V" + (i[0] - 2) + " H-10"), r.append("text").attr("x", -2).attr("y", 13).attr("text-anchor", "end").text($m(Math.round(f[1]))), r.append("text").attr("x", -2).attr("y", i[0] - 5).attr("text-anchor", "end").text(Math.round(f[0], 0));
  }
};
function $m(r) {
  return va.formatNumber(r);
}
function Rf(r, i) {
  return r(i);
}
function ya(r, i, f = null, p = null) {
  return !r || !i ? !1 : typeof r.mount == "function" ? (r.mount(i, f, p), !0) : f && typeof r.update == "function" ? (r.update(f), !0) : !1;
}
function If(r, i) {
  return !r || typeof r.update != "function" ? !1 : (r.update(i), !0);
}
function _a(r, i = null) {
  return !r || typeof r.destroy != "function" ? !1 : (r.destroy(i), !0);
}
function Bm({
  factory: r,
  rendererOptions: i = {},
  data: f = null,
  mountArgs: p = null,
  el: b = null,
  autoResize: y = !0,
  enabled: x = !0,
  prepare: E = null,
  onMount: N = null,
  onUpdate: L = null
} = {}) {
  const j = b || jr(null), z = jr(null), B = jr(null);
  let q = null, J = null, et = !1;
  const K = () => qi(f), U = () => qi(p), D = () => ({ el: j.value, renderer: z.value });
  function lt(zt, Dt) {
    return console.error(zt, Dt), B.value = Dt, !1;
  }
  function tt() {
    try {
      return Rf(r, {
        ...qi(i),
        d3: Ie,
        graph: nr
      });
    } catch (zt) {
      return lt("Failed to create D3 renderer", zt), null;
    }
  }
  function dt(zt) {
    if (!j.value || !z.value && (z.value = tt(), !z.value))
      return !1;
    B.value = null;
    try {
      ya(
        z.value,
        j.value,
        K(),
        zt ?? U()
      );
    } catch (Dt) {
      return lt("Failed to mount D3 chart", Dt);
    }
    if (!et && (et = !0, typeof E == "function"))
      try {
        E(z.value, j.value);
      } catch (Dt) {
        lt("Failed to prepare D3 chart", Dt);
      }
    return typeof N == "function" && N(D()), !0;
  }
  function ht(zt) {
    if (!z.value) return !1;
    try {
      if (!If(z.value, zt ?? K())) return !1;
    } catch (Dt) {
      return lt("Failed to update D3 chart", Dt);
    }
    return typeof L == "function" && L(D()), !0;
  }
  function it() {
    try {
      _a(z.value, j.value);
    } catch {
    }
    z.value = null, et = !1;
  }
  function Pt() {
    return it(), dt();
  }
  function Vt() {
    !y || typeof ResizeObserver > "u" || !j.value || (q = new ResizeObserver(() => {
      clearTimeout(J), J = setTimeout(() => ht(), 150);
    }), q.observe(j.value));
  }
  return ao(async () => {
    await ra(), x && dt(), Vt();
  }), xn(
    () => qi(f),
    (zt) => {
      z.value && ht(zt);
    }
  ), ia(() => {
    clearTimeout(J), q && (q.disconnect(), q = null), it();
  }), { el: j, renderer: z, error: B, mount: dt, update: ht, remount: Pt };
}
let Dr = null, Js = !1;
function wa() {
  if (Js) return null;
  if (Dr !== null) return Dr;
  if (typeof document > "u") return null;
  const r = document.getElementById("frepple-report-bootstrap");
  if (!r)
    return null;
  try {
    const i = r.textContent || r.innerText || "";
    return i ? (Dr = JSON.parse(i), Dr) : null;
  } catch {
    return null;
  }
}
function Ym() {
  if (Js || typeof document > "u") return;
  const r = document.getElementById("frepple-report-bootstrap");
  if (r)
    try {
      r.remove();
    } catch {
    }
  Js = !0, Dr = null;
}
function Gm(r) {
  if (!r) return null;
  try {
    if (typeof r == "function") return r();
    if (typeof r == "string") return r;
    if (typeof r == "object" && "value" in r) return r.value;
  } catch {
  }
  return null;
}
function qm(r, i) {
  const f = Gm(i);
  if (!f || !r) return null;
  try {
    return typeof r.getStaticReportMeta == "function" ? r.getStaticReportMeta(f) : (r.reportCatalog || {})[f] || null;
  } catch {
    return null;
  }
}
function Rs(r, i) {
  return !i || !r ? i : { ...r, ...i };
}
function Wm(r, i, f = null) {
  const p = ze(null), b = ze(!1), y = ze(null), x = ze(null);
  let E = 0;
  function N(j) {
    return j || "";
  }
  async function L() {
    const j = i.value, z = N(j), B = ++E;
    if (!j || j === "/") {
      x.value = j || "/";
      return;
    }
    b.value = !0, y.value = null, x.value = null, p.value = null;
    const q = qm(r, f), J = wa();
    if (J && J.meta) {
      const K = Rs(q, J.meta);
      p.value = K;
      try {
        r.setReportMeta(z, K);
      } catch {
      }
      b.value = !1;
      return;
    }
    try {
      const K = r.getReportMeta ? r.getReportMeta(z) : (r.reportMeta || {})[z];
      if (K) {
        p.value = Rs(q, K), b.value = !1;
        return;
      }
    } catch {
    }
    const et = j.includes("?") ? "&" : "?";
    try {
      const K = await Fn(j + et + "format=meta", {}, r);
      if (B !== E) return;
      if (typeof K == "string") {
        x.value = j;
        return;
      }
      const U = Rs(q, K);
      p.value = U;
      try {
        r.setReportMeta(z, U);
      } catch {
      }
    } catch (K) {
      if (B !== E) return;
      K && K.status === 404 ? x.value = j : y.value = K;
    } finally {
      B === E && (b.value = !1);
    }
  }
  return xn(i, L, { immediate: !0 }), { meta: p, loading: b, error: y, htmlFallback: x, reload: L };
}
async function Hm(r, i) {
  if (!i) return {};
  if (r && r.preferences && r.preferences[i])
    return r.preferences[i];
  try {
    const f = wa();
    if (f && f.preferences && typeof f.preferences == "object")
      return f.preferences;
  } catch {
  }
  return {};
}
function zf(r) {
  const i = Bp(), f = wr(), p = It(() => i.fullPath), b = It(() => i.meta && i.meta.reportKey), {
    meta: y,
    loading: x,
    error: E,
    htmlFallback: N,
    reload: L
  } = Wm(f, p, b), j = jr(null), z = ze(!1);
  async function B() {
    const D = i.meta.reportKey;
    if (!D) {
      j.value = null;
      return;
    }
    const lt = wa();
    if (lt && Object.prototype.hasOwnProperty.call(lt, "preferences")) {
      j.value = lt.preferences || {}, lt.preferences_version && f && (typeof f.setPreferenceVersion == "function" ? f.setPreferenceVersion(
        D,
        lt.preferences_version
      ) : f.preferenceVersions = {
        ...f.preferenceVersions || {},
        [D]: lt.preferences_version
      }), z.value = !1;
      try {
        Ym();
      } catch {
      }
      return;
    }
    z.value = !0;
    try {
      j.value = await Hm(f, D);
    } finally {
      z.value = !1;
    }
  }
  xn(p, B, { immediate: !0 });
  const q = It(() => i.path), J = It(() => i.fullPath.slice(i.path.length)), et = It(() => {
    const D = y.value;
    if (!D || z.value) return null;
    const lt = j.value || {};
    return { ...D, preferences: lt, favorites: lt.favorites || {} };
  }), K = It(
    () => !!N.value || !!et.value && !r.includes(et.value.report_type)
  ), U = It(() => {
    if (go.value, !y.value) return null;
    const { mainTitle: D } = ba(
      y.value.title,
      y.value.post_title
    );
    return D || null;
  });
  return xn(
    [U, () => i.fullPath],
    ([D]) => {
      D && (f.pushCrumb(D, i.fullPath), Dm(D, f));
    },
    { immediate: !0 }
  ), {
    meta: et,
    loading: x,
    error: E,
    isNotFound: K,
    reload: L,
    origin: q,
    search: J,
    route: i,
    title: U
  };
}
function Xm(r) {
  if (typeof r != "string") return null;
  const i = r.trim();
  return !i || !i.includes(".") ? null : i;
}
function C3(r = null) {
  const i = r || wr(), f = It(
    () => {
      var N;
      return Array.isArray((N = i.user) == null ? void 0 : N.permissions) ? i.user.permissions : [];
    }
  ), p = It(() => {
    var N;
    return !!((N = i.user) != null && N.is_superuser);
  }), b = It(() => new Set(f.value));
  function y(N) {
    if (p.value) return !0;
    const L = Xm(N);
    return L ? b.value.has(L) : !1;
  }
  function x(N) {
    return p.value ? !0 : Array.isArray(N) ? N.some((L) => y(L)) : y(N);
  }
  function E(N) {
    return p.value ? !0 : Array.isArray(N) ? N.every((L) => y(L)) : y(N);
  }
  return { hasPerm: y, hasAnyPerm: x, hasAllPerms: E, isSuperuser: p, permissions: f };
}
const Km = Symbol("frepple.pivotRenderer"), Qm = Symbol("frepple.formatterCreator"), Zm = Symbol("frepple.treeCreator");
function E3(r) {
  return Vr(r, null) ?? null;
}
function M3(r, i) {
  if (typeof r == "function" && i === void 0)
    return r;
  if (typeof i != "function") {
    const p = typeof r == "string" ? r : "", b = () => p;
    return b.staticPart = p, b;
  }
  const f = (p, b) => i(p, b);
  return f.staticPart = typeof r == "string" ? r : "", f;
}
function k3(r) {
  try {
    const i = r && r.meta;
    if (i && typeof i.title == "function") return i.title;
    const f = r && r.matched;
    if (Array.isArray(f))
      for (let p = f.length - 1; p >= 0; p--) {
        const b = f[p] && f[p].meta;
        if (b && typeof b.title == "function") return b.title;
      }
  } catch {
  }
  return null;
}
function T3(r, i = "") {
  const f = i || "";
  return r ? f + (r.startsWith("/") ? r : "/" + r) || "/" : f || "/";
}
function Df(r) {
  return typeof r == "string" ? r.replace(/\/+$/, "") : Array.isArray(r) ? r.map(Df) : r;
}
function Jm(r) {
  const i = {};
  for (const f of Object.keys(r || {}))
    i[f] = Df(r[f]);
  return i;
}
function N3(r, i, f) {
  let p = null;
  try {
    if (p = r && r.meta ? r.meta.title : null, typeof p != "function") {
      const E = r && r.matched;
      if (Array.isArray(E))
        for (let N = E.length - 1; N >= 0; N--) {
          const L = E[N] && E[N].meta;
          if (L && typeof L.title == "function") {
            p = L.title;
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
    typeof p.staticPart == "string" && p.staticPart ? b = p.staticPart : r && r.meta && typeof r.meta.staticTitle == "string" && r.meta.staticTitle ? b = r.meta.staticTitle : typeof i == "string" && (b = i);
  } catch {
    b = typeof i == "string" ? i : "";
  }
  let y = {}, x = {};
  try {
    r && r.params && typeof r.params == "object" && (y = Jm(r.params)), r && r.query && typeof r.query == "object" && (x = r.query);
  } catch {
  }
  try {
    const E = p(b, { params: y, query: x, route: r, store: f || null });
    if (typeof E == "string" && E.trim()) return E;
  } catch {
  }
  return b || (typeof i == "string" && i ? i : null);
}
function A3(r) {
  if (r)
    try {
      if (typeof r.matches == "function" && r.matches("#graph,[data-d3-single]"))
        return r;
      if (typeof r.querySelector == "function") {
        const i = r.querySelector("#graph,[data-d3-single]");
        if (i) return i;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function Sa() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function P3(r, i, f) {
  const p = Sa();
  let b = 0, y = 0;
  if (r && (b = r.clientWidth || 0, y = r.clientHeight || 0), (!b || !y) && p)
    try {
      !b && i && (b = p(i).width() || 0), !y && f && (y = p(f).height() || 0);
    } catch {
    }
  return { width: b, height: y };
}
function L3(r, i) {
  if (r && typeof r.querySelector == "function") {
    const p = r.querySelector(i);
    if (p && p.clientWidth) return p.clientWidth;
    if (r.clientWidth) return r.clientWidth;
  }
  const f = Sa();
  if (f)
    try {
      const p = f(i).width();
      if (p) return p;
    } catch {
    }
  return 0;
}
function F3({ hostEl: r, singleEl: i, single: f }) {
  if (f) return i ? [i] : [];
  const p = Sa(), b = r || (typeof document < "u" ? document : null);
  if (p && b)
    try {
      if (b === document) return p("#grid").find(".graph").toArray();
      const y = p(b).find(".graph").toArray();
      if (y.length) return y;
    } catch {
    }
  return b && typeof b.querySelectorAll == "function" ? Array.from(b.querySelectorAll(".graph")) : [];
}
function O3(r) {
  const i = r || (typeof document < "u" ? document : null);
  if (!(!i || typeof i.querySelectorAll != "function"))
    try {
      i.querySelectorAll("svg").forEach((f) => f.remove());
    } catch {
    }
}
function tb(r) {
  return r.filter(
    (i) => i.name !== "rn" && i.name !== "cb" && i.name !== "graph" && i.name !== "columns" && !i.alwayshidden && !i.hidden
  ).map((i) => i.name);
}
function eb(r, i, f) {
  if (!r || !i || !i.length || !f) return !1;
  const p = Array.isArray(f.rows) ? f.rows : null;
  if (!p || !p.length) return !1;
  let b;
  try {
    b = i.jqGrid("getGridParam");
  } catch {
    return !1;
  }
  const y = b && b.colModel || [];
  if (!y.length) return !1;
  const x = new Set(y.map((J) => J.name)), E = p.filter(
    (J) => Array.isArray(J) && typeof J[0] == "string" && x.has(J[0])
  );
  if (!E.length) return !1;
  const N = y.some((J) => J.name === "graph"), L = y.some((J) => J.name === "columns"), j = tb(y), z = E.filter((J) => !J[1]).map((J) => J[0]).filter((J) => j.includes(J));
  let B = !1;
  try {
    N || i.jqGrid("destroyFrozenColumns");
  } catch {
  }
  for (const [J, et, K] of E) {
    const U = y.find((D) => D.name === J);
    if (U)
      try {
        et ? U.hidden || (i.jqGrid("hideCol", J), B = !0) : U.hidden && (i.jqGrid("showCol", J), B = !0), typeof K == "number" && K > 0 && U.width !== K && (i.jqGrid("setColWidth", J, K), B = !0);
      } catch {
      }
  }
  if (z.length > 0 && (z.length !== j.length || z.some((J, et) => J !== j[et]))) {
    const J = [...z];
    if (L)
      for (const et of y)
        !("counter" in et) && !J.includes(et.name) && J.push(et.name);
    for (const et of y)
      !J.includes(et.name) && et.name !== "cb" && J.push(et.name);
    try {
      i.jqGrid("remapColumnsByName", J, !0, !1), B = !0;
    } catch {
    }
  }
  if (!N)
    try {
      i.jqGrid("setFrozenColumns");
    } catch {
    }
  return B;
}
function nb(r, i, f, p) {
  try {
    const b = i.jqGrid("getGridParam");
    if (!b || !b.colModel) return;
    for (const x of b.colModel) {
      const E = r("#" + b.id + "_" + x.name);
      E.find("span.s-ico").css("display", "none"), E.find("span.ui-grid-ico-sort").addClass("disabled"), E.find("span.ui-jqgrid-sort-order").html("&nbsp;"), x.lso = "";
    }
    String(f || "").split(",").map((x) => x.trim()).filter(Boolean).forEach((x, E) => {
      var j;
      const N = r("#" + b.id + "_" + x);
      if (N.find("span.s-ico").css("display", ""), ((j = String(p || "asc").split(",")[E]) == null ? void 0 : j.trim().toLowerCase()) === "desc") {
        N.find("span.ui-icon-desc").removeClass("disabled");
        const z = b.iColByName && b.iColByName[x];
        z !== void 0 && b.colModel[z] && (b.colModel[z].lso = "desc-asc");
      } else {
        N.find("span.ui-icon-asc").removeClass("disabled");
        const z = b.iColByName && b.iColByName[x];
        z !== void 0 && b.colModel[z] && (b.colModel[z].lso = "asc-desc");
      }
      N.find("span.ui-jqgrid-sort-order").html(E + 1);
    });
  } catch {
  }
}
function ta(r, i, f, p) {
  var y;
  const b = { changed: !1, reload: !1 };
  if (!r || !i || !i.length || !f || !p) return b;
  if ((Object.prototype.hasOwnProperty.call(p, "rows") || Object.prototype.hasOwnProperty.call(p, "frozen")) && eb(r, i, f) && (b.changed = !0), Object.prototype.hasOwnProperty.call(p, "filter"))
    try {
      const x = f.filter;
      if (x && x !== "") {
        const E = typeof x == "string" ? x : JSON.stringify(x);
        i.setGridParam({ postData: { filters: E }, search: !0 }), typeof ((y = window.grid) == null ? void 0 : y.getFilterGroup) == "function" && window.grid.getFilterGroup(
          i,
          typeof x == "string" ? JSON.parse(x) : x,
          !0,
          r("#curfilter")
        );
      } else
        i.setGridParam({ postData: { filters: "" }, search: !0 }), r("#curfilter").html("");
      b.changed = !0, b.reload = !0;
    } catch {
    }
  if (Object.prototype.hasOwnProperty.call(p, "sidx") || Object.prototype.hasOwnProperty.call(p, "sord"))
    try {
      const x = f.sidx || "", E = f.sord || "asc";
      i.setGridParam({ sortname: x, sortorder: E }), nb(r, i, x, E), b.changed = !0, b.reload = !0;
    } catch {
    }
  if (Object.prototype.hasOwnProperty.call(p, "page"))
    try {
      const x = parseInt(f.page, 10);
      x > 0 && i.setGridParam({ page: x }), b.changed = !0, b.reload = !0;
    } catch {
    }
  return b;
}
function R3(r, i, f = {}, p = 8e3) {
  return new Promise((b, y) => {
    const x = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let E = null;
    function N(L) {
      const j = L && L.detail ? L.detail : {};
      j.requestId === x && (E && clearTimeout(E), document.removeEventListener(i, N), j.ok ? b(j) : y(new Error(j.error || `widget ${r} failed`)));
    }
    document.addEventListener(i, N), E = setTimeout(() => {
      document.removeEventListener(i, N), y(new Error(`widget ${r} timed out`));
    }, p), document.dispatchEvent(
      new CustomEvent(r, { detail: { ...f, requestId: x } })
    );
  });
}
const rb = { class: "row mt-3" }, ib = { class: "col" }, ob = { style: { position: "relative" } }, sb = { class: "col-auto d-flex ms-auto" }, ab = { key: 0 }, lb = ["data-pk", "data-model"], ub = { key: 1 }, cb = ["href"], fb = {
  key: 0,
  class: "row"
}, db = {
  id: "tabs",
  class: "col-auto form-inline ms-auto mb-1"
}, hb = { class: "nav nav-tabs" }, pb = ["href", "target", "onClick"], jf = {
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
  setup(r) {
    const i = r, f = Dc(), p = wr(), b = It(() => {
      const et = i.title != null ? Mt(i.title) : i.meta ? i.meta.title ?? "" : "", K = i.postTitle != null ? Mt(i.postTitle) : i.meta ? i.meta.post_title ?? "" : "";
      return ba(et, K).headingTitle;
    }), y = It(() => i.helpUrl ?? i.meta.help_url), x = It(() => i.meta.tabs || []), E = It(
      () => Array.isArray(i.meta.args) && i.meta.args.length > 0
    ), N = It(
      () => i.meta.model ? `${i.meta.model.app_label}.${i.meta.model.model_name}` : ""
    ), L = It(() => i.meta.object_id || ""), j = It(
      () => E.value && !!L.value && !!N.value
    ), z = It(() => i.meta.following === !0);
    function B(et) {
      return !!et;
    }
    function q(et) {
      if (!et) return null;
      try {
        let K = et;
        const U = K.indexOf("?"), D = U >= 0 ? K.slice(U) : "";
        K = U >= 0 ? K.slice(0, U) : K;
        const lt = p.prefix || "";
        if (lt && !(K === lt || K.startsWith(lt + "/")))
          return null;
        K.startsWith("/") || (K = "/" + K);
        const tt = f.resolve(K);
        return !tt || !tt.matched || !tt.matched.length || tt.name === "not-found" ? null : K + D;
      } catch {
        return null;
      }
    }
    function J(et, K) {
      if (!B(K)) return;
      const U = q(K.url);
      U && (et.preventDefault(), f.push(U));
    }
    return (et, K) => {
      const U = lo("tooltip");
      return yt(), St(Ze, null, [
        bt("div", rb, [
          bt("div", ib, [
            bt("h1", ob, [
              tn(Te(b.value), 1),
              bt("small", null, [
                be(et.$slots, "filter"),
                K[0] || (K[0] = tn("   ", -1)),
                K[1] || (K[1] = bt("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          bt("div", sb, [
            j.value ? (yt(), St("h1", ab, [
              Wt((yt(), St("button", {
                class: "btn btn-sm btn-primary text-capitalize",
                "data-pk": L.value,
                "data-model": N.value,
                onclick: "window.follow && window.follow.get(event, this)",
                "data-bs-placement": "left"
              }, [
                tn(Te(z.value ? ot(Rt)(ot(Mt)("Following")) : ot(Rt)(ot(Mt)("Follow"))), 1)
              ], 8, lb)), [
                [
                  U,
                  ot(Rt)(
                    ot(Mt)("Get a notification in your inbox when there is activity")
                  )
                ]
              ])
            ])) : oe("", !0),
            y.value ? (yt(), St("h1", ub, [
              Wt((yt(), St("a", {
                class: "ms-1",
                href: "/static/doc/" + y.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...K[2] || (K[2] = [
                bt("span", { class: "fa fa-question" }, null, -1)
              ])], 8, cb)), [
                [U, ot(Rt)(ot(Mt)("help"))]
              ])
            ])) : oe("", !0)
          ])
        ]),
        x.value.length ? (yt(), St("div", fb, [
          bt("div", db, [
            bt("ul", hb, [
              (yt(!0), St(Ze, null, Ic(x.value, (D) => (yt(), St("li", {
                key: D.name,
                class: "nav-item"
              }, [
                bt("a", {
                  class: Is(["nav-link text-reset", { active: D.active }]),
                  href: D.url,
                  target: B(D) ? void 0 : "_self",
                  onClick: (lt) => J(lt, D)
                }, Te(ot(Rt)(D.label)), 11, pb)
              ]))), 128))
            ])
          ])
        ])) : oe("", !0)
      ], 64);
    };
  }
}, gb = {
  key: 0,
  id: "filterform"
}, mb = { class: "input-group d-inline-flex w-auto" }, bb = ["placeholder"], vb = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, yb = ["innerHTML"], _b = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, wb = { class: "row" }, Sb = {
  id: "save_undo",
  class: "col-auto"
}, xb = { class: "d-inline-block me-1" }, Cb = ["innerHTML"], Eb = { class: "d-inline-block me-1" }, Mb = ["innerHTML"], kb = ["value"], Tb = ["name"], Nb = { class: "dropdown d-inline" }, Ab = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, Pb = {
  class: "dropdown-menu",
  id: "actionsul"
}, Lb = ["name", "onClick"], Fb = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, Ob = { class: "d-inline-block" }, Rb = { class: "d-inline-block" }, Ib = { class: "d-inline-block" }, zb = {
  class: "row",
  id: "main-row",
  style: { "text-align": "center" }
}, Db = {
  id: "content-main",
  class: "col",
  style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
}, jb = {
  key: 0,
  id: "grid_empty_message",
  style: { "text-align": "center", "margin-top": "5em" }
}, Ub = ["innerHTML"], Vb = { style: { "text-align": "center" } }, $b = {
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
  setup(r, { emit: i }) {
    const f = r, p = i, b = wr(), y = Vr(Zm, null), x = Vr(Qm, null), E = ze(null), N = It(() => f.meta.report || {}), L = It(() => f.meta.preferences || {}), j = It(() => N.value.variableheight !== !1), z = It(
      () => !!N.value.height && (!j.value || !L.value.details || L.value.details === "bottom")
    ), B = It(() => f.meta.permissions || {}), q = It(() => f.meta.actions || []), J = It(() => {
      const ct = b.preferences && b.preferences[f.meta.reportkey] && b.preferences[f.meta.reportkey].favorites || f.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(ct).sort().map(
        (Tt) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${Tt}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${Rt(Mt("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let et = null, K = null;
    const U = ze(!1);
    let D = 0, lt = 0, tt = null;
    const dt = ze(null), ht = ze(!1), it = It(
      () => !!(dt.value && dt.value.zoom)
    );
    function Pt() {
      const ct = f.search && f.search.length > 0;
      return f.origin + (ct ? f.search + "&format=json" : "?format=json");
    }
    function Vt() {
      const ct = f.meta.colmodel || "";
      return ct.trim() ? new Function("return [" + ct + "];")() : [];
    }
    function zt() {
      var ct;
      window.reportkey = f.meta.reportkey, Zs({
        timebuckets: f.meta.timebuckets || [],
        formatNumber: (ct = window.grid) == null ? void 0 : ct.formatNumber
      }), sa(f.meta), window.initialfilter = f.meta.filters || void 0, window.default_sort = f.meta.default_sort || "", window.currency = "", window.actions = {};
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
      }), dt.value && dt.value.globals && Object.assign(window, dt.value.globals)), typeof x == "function") {
        const at = x({
          prefix: b.prefix
        });
        at && at.globals && Object.assign(window, at.globals);
      }
    }
    function Dt() {
      const ct = window.jQuery, at = N.value.editable && B.value.haschangeperm, Tt = N.value.editable && N.value.multiselect && !f.meta.is_popup && B.value.hasaddperm, Ft = {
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
          `9999999:${Mt("All")}`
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
          A.status === 200 ? (ct("#curerror").html(Mt("Warning: no data found")), ct("#grid").clearGridData()) : ct("#curerror").html(
            Mt("Error") + ":&nbsp;" + A.status + "&nbsp;" + A.statusText
          );
        },
        loadComplete: function(A) {
          try {
            A && A.meta && b.setReportMeta(f.origin + f.search, A.meta);
          } catch {
          }
          let Y = null, vt = null;
          try {
            A && (A.preferences || A.preferences_version) && (vt = Ds(
              b,
              f.meta.reportkey,
              A.preferences,
              A.preferences_version
            ), A.preferences && typeof A.preferences == "object" && (Y = A.preferences));
          } catch {
          }
          if (Y)
            try {
              const Ot = b.preferences && b.preferences[f.meta.reportkey] || vt || {}, Zt = ta(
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
          ht.value = A.records === 0 && ct(this).getGridParam("postData").filters === void 0;
          try {
            const Ot = document.getElementById("grid_empty_message");
            Ot && Ot.parentElement !== ct(this).parent()[0] && ct(this).parent().append(Ot);
          } catch {
          }
          ct("#curerror").html(""), dt.value && If(dt.value, A), window.upload.restoreSelection(), p("grid-data", A || null);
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
        height: N.value.height && (!j.value || !L.value.details || L.value.details === "bottom") ? L.value.height ? Math.max(150, L.value.height) : N.value.height : Math.max(
          150,
          ct(window).height() - ct("#grid").offset().top - (N.value.heightmargin || 85)
        )
      };
      f.meta.is_popup ? Ft.onSelectRow = window.grid.setSelectedRow : at ? (Ft.cellEdit = !0, Ft.cellsubmit = "clientArray", Ft.editurl = f.origin, Ft.afterEditCell = window.grid.afterEditCell, Ft.beforeSaveCell = window.upload.select) : (Ft.onSelectRow = null, Ft.singleSelectClickMode = "toggle", Ft.multiselect = !1), Tt && (Ft.multiselect = !0, Ft.multiboxonly = !1, Ft.noCellSelection = !0, Ft.onSelectRow = function() {
        const A = ct(this).jqGrid("getGridParam", "selarrrow").slice();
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
      }), ct("#grid").jqGrid(Ft), N.value.frozenColumns > 0 && ct("#grid").jqGrid("setFrozenColumns"), N.value.multiselect && !f.meta.is_popup && ct("#cb_grid.cbox").click(window.grid.markAllRows), at && ct("th").bindFirst("click", window.upload.validateSort);
      const P = ct("#curfilter");
      window.grid.getFilterGroup(ct("#grid"), window.initialfilter, !0, P);
    }
    function Bt(ct, at) {
      const Tt = window.jQuery(this), Ft = this.rows, P = Tt.jqGrid("getGridParam", "selrow");
      if (!at.shiftKey && !at.ctrlKey && !at.target.matches('[type="checkbox"]') && Tt.jqGrid("resetSelection"), !at.shiftKey || !P) return !0;
      const A = Ft.namedItem(P), Y = Ft.namedItem(ct), vt = Tt.jqGrid("getGridParam", "selarrrow"), Ot = A.rowIndex, Zt = Y.rowIndex;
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
    function xe(ct) {
      window.jQuery("#actions").val(ct), window.jQuery("#actions1 span").text(ct), window.grid.runAction(ct);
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
    function fn(ct) {
      window.grid.showFieldList(ct.target);
    }
    function Ce(ct) {
      window.grid.keyDownSearch(ct);
    }
    function dn() {
      const ct = f.meta.model;
      ct && (window.location.href = `${b.prefix}/data/${ct.app_label}/${ct.model_name}/add/`);
    }
    function en() {
      const ct = window.jQuery, at = document.getElementById("content-main");
      at && (et = new ResizeObserver(() => {
        ct("#grid").setGridWidth(ct("#content-main").width());
      }), et.observe(at), K = () => {
        let Tt = ct(window).height() - ct("#grid").offset().top - 63;
        Tt < 150 && (Tt = 150), ct("#grid").setGridWidth(ct("#content-main").width()), N.value.height || ct("#grid").setGridHeight(Tt);
      }, ct(window).bind("resize", K));
    }
    function nn(ct) {
      if (z.value) {
        U.value = !0, D = ct.clientY, tt = document.getElementById("content-main"), lt = tt ? tt.getBoundingClientRect().height : 0;
        try {
          ct.target.setPointerCapture(ct.pointerId);
        } catch {
        }
      }
    }
    function Lt(ct) {
      var Ft;
      if (!U.value || !tt) return;
      const at = Math.max(
        150,
        lt + (ct.clientY - D)
      );
      tt.style.height = at + "px";
      const Tt = (Ft = window.jQuery) == null ? void 0 : Ft.call(window, "#grid");
      Tt && typeof Tt.setGridHeight == "function" && Tt.setGridHeight(at - 52);
    }
    function Be() {
      var ct, at;
      if (U.value) {
        U.value = !1, tt = null;
        try {
          (at = (ct = window.grid) == null ? void 0 : ct.saveColumnConfiguration) == null || at.call(ct);
        } catch {
        }
      }
    }
    function rn() {
      if (!B.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable())
        return;
      const ct = window.jQuery;
      ct("#content-main").on("dragover", function(at) {
        if (at.originalEvent.dataTransfer.types)
          for (const Tt of at.originalEvent.dataTransfer.types)
            Tt === "Files" && (ct("#content-main").addClass("dropfile"), at.stopPropagation(), at.preventDefault());
      }).on("dragleave", function(at) {
        ct("#content-main").removeClass("dropfile"), at.stopPropagation(), at.preventDefault();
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
      if (await ra(), zt(), Dt(), dt.value && dt.value.init && dt.value.init(), dt.value && E.value)
        try {
          ya(dt.value, E.value);
        } catch {
        }
      en(), rn(), window.addEventListener("pointermove", Lt), window.addEventListener("pointerup", Be), p("grid-ready");
    }), ia(() => {
      const ct = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const at of window.gridTooltipList)
          at && typeof at.dispose == "function" && at.dispose();
        window.gridTooltipList = [];
      }
      try {
        _a(dt.value, E.value);
      } catch {
      }
      dt.value = null, et && (et.disconnect(), et = null), window.removeEventListener("pointermove", Lt), window.removeEventListener("pointerup", Be), K && (ct(window).unbind("resize", K), K = null);
      try {
        const at = document.getElementById("grid_empty_message"), Tt = document.getElementById("content-main");
        at && Tt && at.parentElement !== Tt && Tt.appendChild(at), ct("#grid").data("jqGrid") && ct("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (ct, at) => {
      const Tt = lo("tooltip");
      return yt(), St("div", {
        ref_key: "rootEl",
        ref: E
      }, [
        na(jf, {
          meta: r.meta,
          title: r.title,
          "post-title": r.postTitle,
          "help-url": r.helpUrl
        }, {
          filter: yn(() => [
            at[3] || (at[3] = tn(" ", -1)),
            N.value.filterable ? (yt(), St("span", gb, [
              at[1] || (at[1] = bt("span", { id: "curfilter" }, null, -1)),
              at[2] || (at[2] = tn("   ", -1)),
              bt("div", mb, [
                bt("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: ot(Mt)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: fn,
                  onKeydown: Ce
                }, null, 40, bb),
                Wt((yt(), St("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: zn
                }, [...at[0] || (at[0] = [
                  bt("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [Tt, ot(Mt)("Filter editor")]
                ]),
                Wt((yt(), St("span", vb, [
                  bt("span", { innerHTML: J.value }, null, 8, yb)
                ])), [
                  [
                    Tt,
                    ot(Rt)(ot(Mt)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              Wt((yt(), St("div", _b, [
                bt("div", { class: "ms-1" }, [
                  bt("i", {
                    id: "resetfilter",
                    onClick: Fe,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [Tt, ot(Rt)(ot(Mt)("clear filters"))]
              ])
            ])) : oe("", !0)
          ]),
          _: 1
        }, 8, ["meta", "title", "post-title", "help-url"]),
        be(ct.$slots, "before-table"),
        bt("div", wb, [
          bt("div", Sb, [
            be(ct.$slots, "save_undo_buttons", {}, () => [
              !N.value.is_popup && N.value.editable && B.value.haschangeperm ? (yt(), St(Ze, { key: 0 }, [
                Wt((yt(), St("span", xb, [
                  bt("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "save",
                    onClick: ge,
                    innerHTML: ot(Rt)(ot(Mt)("Save"))
                  }, null, 8, Cb)
                ])), [
                  [Tt, ot(Rt)(ot(Mt)("save changes"))]
                ]),
                Wt((yt(), St("span", Eb, [
                  bt("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "undo",
                    onClick: Ne,
                    innerHTML: ot(Rt)(ot(Mt)("Undo"))
                  }, null, 8, Mb)
                ])), [
                  [Tt, ot(Rt)(ot(Mt)("undo changes"))]
                ]),
                q.value.length ? (yt(), St(Ze, { key: 0 }, [
                  q.value.length === 1 ? (yt(), St(Ze, { key: 0 }, [
                    bt("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: q.value[0].name
                    }, null, 8, kb),
                    bt("button", {
                      class: "btn btn-primary me-1",
                      disabled: "",
                      id: "actions1",
                      name: q.value[0].name
                    }, Te(ot(Rt)(q.value[0].label)), 9, Tb)
                  ], 64)) : (yt(), St(Ze, { key: 1 }, [
                    at[4] || (at[4] = bt("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: ""
                    }, null, -1)),
                    bt("div", Nb, [
                      bt("button", Ab, [
                        bt("span", null, Te(ot(Rt)(ot(Mt)("select action"))), 1)
                      ]),
                      bt("ul", Pb, [
                        (yt(!0), St(Ze, null, Ic(q.value, (Ft) => (yt(), St("li", {
                          key: Ft.name
                        }, [
                          bt("a", {
                            class: "dropdown-item",
                            name: Ft.name,
                            onClick: oa((P) => xe(Ft.name), ["prevent"])
                          }, Te(ot(Rt)(Ft.label)), 9, Lb)
                        ]))), 128))
                      ])
                    ])
                  ], 64))
                ], 64)) : oe("", !0)
              ], 64)) : oe("", !0)
            ])
          ]),
          bt("div", Fb, [
            be(ct.$slots, "toolicons-extra"),
            be(ct.$slots, "toolicons", {}, () => [
              B.value.hasaddperm ? Wt((yt(), St("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                onClick: dn,
                "data-bs-placement": "top"
              }, [...at[5] || (at[5] = [
                bt("span", { class: "fa fa-plus" }, null, -1)
              ])])), [
                [Tt, ot(Mt)("Create new object")]
              ]) : oe("", !0),
              Wt((yt(), St("span", Ob, [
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
                [Tt, ot(Rt)(ot(Mt)("Copy selected objects"))]
              ]),
              Wt((yt(), St("span", Rb, [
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
                [Tt, ot(Mt)("Update objects")]
              ]),
              Wt((yt(), St("span", Ib, [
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
                [Tt, ot(Rt)(ot(Mt)("Delete selected objects"))]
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
                [Tt, ot(Rt)(ot(Mt)("set time horizon"))]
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
                [Tt, ot(Rt)(ot(Mt)("Import CSV or Excel file"))]
              ]) : oe("", !0),
              Wt((yt(), St("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: Et,
                "data-bs-placement": "top"
              }, [...at[11] || (at[11] = [
                bt("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [Tt, ot(Rt)(ot(Mt)("export as CSV or Excel file"))]
              ]),
              Wt((yt(), St("button", {
                id: "customize",
                class: "btn btn-sm btn-primary me-1",
                onClick: pt,
                "data-bs-placement": "top"
              }, [...at[12] || (at[12] = [
                bt("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [Tt, ot(Rt)(ot(Mt)("customize"))]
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
                  [Tt, ot(Rt)(ot(Mt)("zoom in"))]
                ]),
                Wt((yt(), St("button", {
                  id: "zoomout",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: ne,
                  "data-bs-placement": "top"
                }, [...at[14] || (at[14] = [
                  bt("span", { class: "fa fa-search-minus" }, null, -1)
                ])])), [
                  [Tt, ot(Rt)(ot(Mt)("zoom out"))]
                ])
              ], 64)) : oe("", !0)
            ])
          ])
        ]),
        bt("div", zb, [
          bt("div", Db, [
            at[15] || (at[15] = bt("table", {
              id: "grid",
              class: "table table-striped",
              style: { "background-color": "white" }
            }, null, -1)),
            at[16] || (at[16] = bt("div", { id: "gridpager" }, null, -1)),
            ct.$slots["empty-message"] || r.meta.message_when_empty ? Wt((yt(), St("div", jb, [
              be(ct.$slots, "empty-message", {}, () => [
                bt("span", {
                  innerHTML: r.meta.message_when_empty
                }, null, 8, Ub)
              ])
            ], 512)), [
              [Vp, ht.value]
            ]) : oe("", !0)
          ])
        ]),
        bt("div", Vb, [
          bt("span", {
            id: "resize-handle",
            class: "fa fa-bars handle",
            style: zc({
              display: z.value ? "inline-block" : "none",
              touchAction: "none",
              cursor: "ns-resize"
            }),
            onPointerdown: nn
          }, null, 36)
        ]),
        be(ct.$slots, "after_table")
      ], 512);
    };
  }
}, Bb = {
  key: 0,
  id: "filterform"
}, Yb = { class: "input-group d-inline-flex w-auto" }, Gb = ["placeholder"], qb = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, Wb = ["innerHTML"], Hb = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Xb = { class: "row" }, Kb = {
  id: "save_undo",
  class: "col-auto"
}, Qb = { class: "d-inline-block me-1" }, Zb = ["innerHTML"], Jb = { class: "d-inline-block me-1" }, t3 = ["innerHTML"], e3 = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, n3 = {
  key: 0,
  class: "btn-group me-1",
  role: "group"
}, r3 = {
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
  setup(r) {
    const i = r, f = wr(), p = Dc(), b = Vr(Km, null), y = ze(null), x = ze(null), E = It(() => i.meta.report || {}), N = It(() => i.meta.permissions || {}), L = It(() => i.meta.mode || "table"), j = It(
      () => Array.isArray(i.meta.args) && i.meta.args.length > 0
    );
    let z = null, B = null;
    const q = It(() => {
      const wt = f.preferences && f.preferences[i.meta.reportkey] && f.preferences[i.meta.reportkey].favorites || i.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(wt).sort().map(
        (Ut) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${Ut}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${Rt(Mt("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function J() {
      const wt = i.search && i.search.length > 0;
      return i.origin + (wt ? i.search + "&format=json" : "?format=json");
    }
    function et(wt, xt) {
      return !wt || !wt.trim() ? xt : new Function("return [" + wt + "];")();
    }
    function K(wt, xt) {
      return !wt || !wt.trim() ? xt : new Function("return (" + wt + ");")();
    }
    function U() {
      const wt = et(i.meta.colmodel, []), xt = i.meta.preferences || {};
      if (L.value === "graph")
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
      for (const Et of i.meta.timebuckets || [])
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
      window.reportkey = i.meta.reportkey, sa(i.meta), window.initialfilter = i.meta.filters || void 0, window.default_sort = i.meta.default_sort || "", window.currency = "";
      const wt = K(
        i.meta.cross_list ? "[" + i.meta.cross_list + "]" : "",
        []
      ), xt = K(i.meta.cross_idx, []), Ut = i.meta.timebuckets || [];
      window.cross = wt, window.cross_idx = xt, window.timebuckets = Ut, Zs({
        timebuckets: Ut,
        formatNumber: (pt = window.grid) == null ? void 0 : pt.formatNumber
      });
      const Et = {
        prefix: f.prefix,
        dateStyleWithHours: !!i.meta.date_style_with_hours,
        mode: i.meta.mode || "table",
        store: f,
        extra: i.meta.extra || {},
        d3: Ie,
        graph: nr
      };
      z = Rf(
        (jt) => b ? b(jt, i.meta) : null,
        Et
      ), z && (z.init(wt, xt, Ut), typeof z.installGlobals == "function" && z.installGlobals());
    }
    function lt() {
      const wt = window.jQuery, xt = E.value.editable && N.value.haschangeperm, Ut = j.value || L.value === "graph", Et = {
        url: J(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        beforeProcessing() {
          z && z.init(window.cross, window.cross_idx, window.timebuckets);
        },
        loadBeforeSend: function(pt) {
          try {
            pt && f.menuVersion != null && pt.setRequestHeader("X-Menu-Version", String(f.menuVersion));
            const jt = f.getPreferenceVersion && f.getPreferenceVersion(i.meta.reportkey);
            pt && jt && pt.setRequestHeader("X-Preferences-Version", String(jt));
          } catch {
          }
        },
        colModel: U(),
        rowNum: i.meta.pagesize,
        rowList: [
          `${i.meta.pagesize}:${i.meta.pagesize}`,
          `${5 * i.meta.pagesize}:${5 * i.meta.pagesize}`,
          `${10 * i.meta.pagesize}:${10 * i.meta.pagesize}`,
          `9999999:${Mt("All")}`
        ],
        pager: "#gridpager",
        viewrecords: !0,
        pagingDuringEditing: "cancel",
        sortingDuringEditing: "cancel",
        reloadingDuringEditing: "cancel",
        sortorder: i.meta.sord,
        sortname: i.meta.sidx,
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
        shrinkToFit: L.value !== "table",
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
          wt("#load_grid").show(), pt.status === 200 ? (wt("#curerror").html(Mt("Warning: no data found")), wt("#grid").clearGridData()) : wt("#curerror").html(
            Mt("Error") + ":&nbsp;" + pt.status + "&nbsp;" + pt.statusText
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
      xt ? (Et.cellsubmit = "clientArray", Et.editurl = i.origin, Et.beforeSaveCell = window.upload.select) : (Et.onSelectRow = function() {
        wt(this).resetSelection();
      }, Et.formatCell = function(pt, jt, ne, ve, Fe) {
        return window.editrow = ve, window.editcol = Fe, ne;
      }), i.meta.filters && (Et.postData = { filters: JSON.stringify(i.meta.filters) }, Et.search = !0), Ut && z ? Et.loadComplete = (pt) => {
        try {
          pt && pt.meta && f.setReportMeta(i.origin + i.search, pt.meta);
        } catch {
        }
        let jt = null, ne = null;
        try {
          pt && (pt.preferences || pt.preferences_version) && (ne = Ds(
            f,
            i.meta.reportkey,
            pt.preferences,
            pt.preferences_version
          ), pt.preferences && typeof pt.preferences == "object" && (jt = pt.preferences));
        } catch {
        }
        if (jt)
          try {
            const ve = f.preferences && f.preferences[i.meta.reportkey] || ne || {};
            ta(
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
          ya(z, y.value, pt);
        } catch (ve) {
          console.error("Failed to draw pivot graphs", ve);
        }
      } : Et.loadComplete = (pt) => {
        let jt = null, ne = null;
        try {
          pt && (pt.preferences || pt.preferences_version) && (ne = Ds(
            f,
            i.meta.reportkey,
            pt.preferences,
            pt.preferences_version
          ), pt.preferences && typeof pt.preferences == "object" && (jt = pt.preferences));
        } catch {
        }
        if (jt)
          try {
            const ve = f.preferences && f.preferences[i.meta.reportkey] || ne || {};
            ta(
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
      }, wt("#grid").jqGrid(Et), L.value === "table" && wt("#grid").jqGrid("setFrozenColumns"), i.meta.filters && window.grid.getFilterGroup(
        wt("#grid"),
        i.meta.filters,
        !0,
        wt("#curfilter")
      ), xt && wt("th").bindFirst("click", window.upload.validateSort);
    }
    function tt(wt) {
      const xt = (i.search || "").replace(/[?&]mode=(table|graph)/, ""), Ut = `${xt}${xt.length ? "&" : "?"}mode=${wt}`;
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
      window.grid.showExport(!1, i.meta.scenario_permissions);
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
      if (await ra(), D(), j.value && xe(), lt(), E.value.height) {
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
      const wt = window.jQuery, xt = x.value || (((pt = (Et = y.value) == null ? void 0 : Et.querySelector) == null ? void 0 : pt.call(Et, "#graph")) ?? document.getElementById("graph"));
      if (!xt) return;
      try {
        if (z && typeof z.singleSize == "function") {
          const jt = z.singleSize(xt, { mode: L.value });
          if (jt && jt.width > 0 && jt.height > 0) {
            wt(xt).width(jt.width).height(jt.height);
            return;
          }
        }
      } catch {
      }
      const Ut = wt(window).height();
      wt(xt).width(wt(window).width() - 60).height(
        Ut > 800 || Ut < 550 ? L.value === "graph" ? 360 : 400 : Ut - 450
      );
    }
    function Kt() {
      const wt = window.jQuery;
      (j.value || L.value === "graph") && wt("#grid").jqGrid("getGridParam", "width") !== wt("#content-main").width() && (xe(), clearTimeout(B), B = setTimeout(() => wt("#grid").trigger("reloadGrid"), 200)), wt("#grid").setGridWidth(wt("#content-main").width());
    }
    return ia(() => {
      const wt = window.jQuery;
      if (window.removeEventListener("resize", Kt), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const xt of window.pivotTooltipList)
          xt && typeof xt.dispose == "function" && xt.dispose();
        window.pivotTooltipList = [];
      }
      try {
        _a(z, y.value);
      } catch {
      }
      z = null, Zs();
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
        na(jf, {
          meta: r.meta,
          title: r.title,
          "post-title": r.postTitle,
          "help-url": r.helpUrl
        }, {
          filter: yn(() => [
            E.value.filterable && !j.value ? (yt(), St("span", Bb, [
              xt[3] || (xt[3] = bt("span", { id: "curfilter" }, null, -1)),
              xt[4] || (xt[4] = tn("   ", -1)),
              bt("div", Yb, [
                bt("input", {
                  id: "addsearch",
                  class: "form-control",
                  placeholder: ot(Mt)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: ge,
                  onKeydown: Ne
                }, null, 40, Gb),
                Wt((yt(), St("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: Bt
                }, [...xt[2] || (xt[2] = [
                  bt("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [Ut, ot(Mt)("Filter editor")]
                ]),
                Wt((yt(), St("span", qb, [
                  bt("span", { innerHTML: q.value }, null, 8, Wb)
                ])), [
                  [
                    Ut,
                    ot(Rt)(ot(Mt)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              Wt((yt(), St("div", Hb, [
                bt("div", { class: "ms-1" }, [
                  bt("i", {
                    id: "resetfilter",
                    onClick: Dt,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [Ut, ot(Rt)(ot(Mt)("clear filters"))]
              ])
            ])) : oe("", !0)
          ]),
          _: 1
        }, 8, ["meta", "title", "post-title", "help-url"]),
        bt("div", Xb, [
          bt("div", Kb, [
            !r.meta.is_popup && E.value.editable && N.value.haschangeperm ? (yt(), St(Ze, { key: 0 }, [
              Wt((yt(), St("span", Qb, [
                bt("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: dt,
                  innerHTML: ot(Rt)(ot(Mt)("Save"))
                }, null, 8, Zb)
              ])), [
                [Ut, ot(Rt)(ot(Mt)("save changes"))]
              ]),
              Wt((yt(), St("span", Jb, [
                bt("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: ht,
                  innerHTML: ot(Rt)(ot(Mt)("Undo"))
                }, null, 8, t3)
              ])), [
                [Ut, ot(Rt)(ot(Mt)("undo changes"))]
              ])
            ], 64)) : oe("", !0)
          ]),
          bt("div", e3, [
            be(wt.$slots, "toolicons", {}, () => [
              E.value.hasTimeBuckets && !j.value ? (yt(), St("div", n3, [
                Wt((yt(), St("button", {
                  "data-bs-placement": "top",
                  class: Is([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    L.value === "table" ? "active" : ""
                  ]),
                  type: "button",
                  id: "gridmode",
                  name: "mode",
                  onClick: xt[0] || (xt[0] = (Et) => tt("table"))
                }, [...xt[5] || (xt[5] = [
                  bt("span", {
                    class: "fa fa-table fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [Ut, ot(Rt)(ot(Mt)("display table"))]
                ]),
                Wt((yt(), St("button", {
                  "data-bs-placement": "top",
                  class: Is([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    L.value === "graph" ? "active" : ""
                  ]),
                  type: "button",
                  id: "graphmode",
                  name: "mode",
                  onClick: xt[1] || (xt[1] = (Et) => tt("graph"))
                }, [...xt[6] || (xt[6] = [
                  bt("span", {
                    class: "fa fa-picture-o fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [Ut, ot(Rt)(ot(Mt)("display graph"))]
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
                [Ut, ot(Rt)(ot(Mt)("set time horizon"))]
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
                [Ut, ot(Rt)(ot(Mt)("Import CSV or Excel file"))]
              ]) : oe("", !0),
              Wt((yt(), St("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: Pt,
                "data-bs-placement": "top"
              }, [...xt[9] || (xt[9] = [
                bt("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [Ut, ot(Rt)(ot(Mt)("export as CSV or Excel file"))]
              ]),
              Wt((yt(), St("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: Vt,
                "data-bs-placement": "top"
              }, [...xt[10] || (xt[10] = [
                bt("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [Ut, ot(Rt)(ot(Mt)("customize"))]
              ])
            ]),
            be(wt.$slots, "toolicons-extra")
          ])
        ]),
        j.value ? (yt(), St("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: x,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : oe("", !0),
        xt[11] || (xt[11] = $p('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ], 512);
    };
  }
}, i3 = { class: "row mt-3" }, o3 = { class: "col" }, s3 = {
  key: 0,
  class: "col-auto d-flex ms-auto align-items-top"
}, a3 = ["href"], I3 = {
  __name: "TitleRow",
  props: {
    title: { type: String, required: !0 },
    post_title: { type: String, default: "" },
    helpUrl: { type: String, default: "" }
  },
  setup(r) {
    const i = r, f = It(
      () => ba(Mt(i.title), Mt(i.post_title)).headingTitle
    );
    return (p, b) => {
      const y = lo("tooltip");
      return yt(), St("div", i3, [
        bt("div", o3, [
          bt("h1", null, [
            tn(Te(f.value) + " ", 1),
            bt("small", null, [
              be(p.$slots, "filter"),
              b[0] || (b[0] = tn("   ", -1)),
              b[1] || (b[1] = bt("span", { id: "curerror" }, null, -1))
            ])
          ])
        ]),
        r.helpUrl ? (yt(), St("div", s3, [
          bt("h1", null, [
            Wt((yt(), St("a", {
              class: "ms-1",
              href: `/static/doc/${r.helpUrl}`,
              target: "_blank",
              "data-bs-placement": "top",
              "data-bs-offset": "0,7"
            }, [...b[2] || (b[2] = [
              bt("span", { class: "fa fa-question" }, null, -1)
            ])], 8, a3)), [
              [y, ot(Rt)(ot(Mt)("Help"))]
            ])
          ])
        ])) : oe("", !0)
      ]);
    };
  }
}, l3 = {
  key: 0,
  class: "alert alert-warning m-2",
  role: "alert"
}, z3 = {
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
  setup(r, { expose: i, emit: f }) {
    const p = r, b = f, { el: y, renderer: x, error: E, mount: N, update: L, remount: j } = Bm({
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
    }), i({ el: y, renderer: x, mount: N, update: L, remount: j }), (z, B) => (yt(), St("div", {
      ref_key: "el",
      ref: y,
      class: "d3-chart",
      style: zc(r.style)
    }, [
      be(z.$slots, "default"),
      ot(E) ? (yt(), St("div", l3, Te(ot(Mt)("Chart could not be rendered.")), 1)) : oe("", !0)
    ], 4));
  }
}, u3 = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, c3 = ["href"], Uf = {
  __name: "NotFound",
  setup(r) {
    const i = wr(), f = It(() => i.base);
    return (p, b) => (yt(), St("div", u3, [
      tn(Te(ot(Mt)("Page not found:")) + " " + Te(p.$route.path) + ". ", 1),
      bt("a", {
        href: f.value + "/",
        class: "text-decoration-underline ms-2"
      }, Te(ot(Mt)("Back to dashboard")), 9, c3)
    ]));
  }
}, f3 = {
  key: 0,
  class: "text-center mt-5"
}, d3 = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, D3 = {
  __name: "GridReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(r) {
    const i = r, {
      meta: f,
      loading: p,
      error: b,
      isNotFound: y,
      reload: x,
      origin: E,
      search: N,
      title: L
    } = zf(["grid", "pegging"]), j = It(() => i.title ?? L.value ?? null);
    return (z, B) => (yt(), St("div", null, [
      ot(p) ? (yt(), St("div", f3, [...B[1] || (B[1] = [
        bt("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : ot(y) ? (yt(), no(Uf, { key: 1 })) : ot(b) ? (yt(), St("div", d3, [
        tn(Te(ot(Mt)("Failed to load this report.")) + " ", 1),
        bt("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: B[0] || (B[0] = oa((...q) => ot(x) && ot(x)(...q), ["prevent"]))
        }, Te(ot(Mt)("Retry")), 1)
      ])) : ot(f) ? (yt(), no($b, {
        key: 3,
        meta: ot(f),
        origin: ot(E),
        search: ot(N),
        title: j.value,
        "post-title": r.postTitle,
        "help-url": r.helpUrl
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
}, h3 = {
  key: 0,
  class: "text-center mt-5"
}, p3 = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, j3 = {
  __name: "PivotReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(r) {
    const i = r, {
      meta: f,
      loading: p,
      error: b,
      isNotFound: y,
      reload: x,
      origin: E,
      search: N,
      title: L
    } = zf(["pivot"]), j = It(() => i.title ?? L.value ?? null);
    return (z, B) => (yt(), St("div", null, [
      ot(p) ? (yt(), St("div", h3, [...B[1] || (B[1] = [
        bt("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : ot(y) ? (yt(), no(Uf, { key: 1 })) : ot(b) ? (yt(), St("div", p3, [
        tn(Te(ot(Mt)("Failed to load this report.")) + " ", 1),
        bt("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: B[0] || (B[0] = oa((...q) => ot(x) && ot(x)(...q), ["prevent"]))
        }, Te(ot(Mt)("Retry")), 1)
      ])) : ot(f) ? (yt(), no(r3, {
        key: 3,
        meta: ot(f),
        origin: ot(E),
        search: ot(N),
        title: j.value,
        "post-title": r.postTitle,
        "help-url": r.helpUrl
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
  z3 as D3Chart,
  jf as DetailHeader,
  Qm as FormatterCreatorKey,
  $b as FreppleGrid,
  r3 as FrepplePivotGrid,
  D3 as GridReportView,
  Uf as NotFound,
  Km as PivotRendererKey,
  j3 as PivotReportView,
  Vu as THEME_BOOTSTRAP_ID,
  $u as THEME_FONTS_ID,
  I3 as TitleRow,
  Zm as TreeCreatorKey,
  Fn as apiFetch,
  y3 as apiGet,
  qp as apiPost,
  eb as applyGridColumnPreferences,
  ta as applyGridPreferenceChanges,
  Xp as applyPreferenceEnvelope,
  Gu as applyPreferencesPatch,
  Ds as applyPreferencesResponse,
  Yu as applyTheme,
  R3 as callWidget,
  Rt as capfirst,
  Df as cleanRouteParam,
  Jm as cleanRouteParams,
  O3 as clearScopedSvgs,
  Ym as consumeEmbeddedBootstrap,
  Ie as d3,
  M3 as defineRouteTitle,
  Hm as fetchReportPreferences,
  zm as formatTitle,
  Of as getBranding,
  Yp as getCsrfToken,
  wa as getEmbeddedBootstrap,
  k3 as getRouteTitleFn,
  nr as graph,
  go as i18nVersion,
  w3 as interpolate,
  P3 as measureSingle,
  L3 as measureWidth,
  Xm as normalizePermission,
  v3 as onJsonResponse,
  _3 as preferenceVersionHeaders,
  sa as publishPreferences,
  zs as readSpaBootstrap,
  S3 as reloadCatalog,
  Hp as resetReportGlobals,
  ba as resolveCanonicalTitle,
  N3 as resolveRouteTitle,
  A3 as resolveSingleElement,
  F3 as resolveTargets,
  T3 as routeUrl,
  Dm as setDocumentTitle,
  x3 as setExactTitle,
  Mt as ttt,
  Bm as useD3Chart,
  C3 as usePermissions,
  E3 as useProvidedCreator,
  Wm as useReportMeta,
  zf as useReportScreen,
  wr as useSpaStore
};
