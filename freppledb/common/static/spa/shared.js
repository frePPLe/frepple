import { defineStore as zf } from "pinia";
import { ref as ce, shallowRef as ii, onMounted as No, nextTick as To, watch as nr, toValue as ni, onBeforeUnmount as Ro, computed as kt, inject as ai, resolveDirective as si, openBlock as tt, createElementBlock as rt, Fragment as De, createElementVNode as K, createTextVNode as ye, toDisplayString as Zt, renderSlot as jt, withDirectives as Tt, unref as B, createCommentVNode as Dt, renderList as ms, normalizeClass as xo, createVNode as vs, withCtx as Oe, withModifiers as Po, vShow as Nf, normalizeStyle as ys, createStaticVNode as Tf, createBlock as ui, normalizeProps as cn, guardReactiveProps as fn } from "vue";
import { useRoute as Rf, useRouter as _s } from "vue-router";
function Pf() {
  const d = "csrftoken=", l = decodeURIComponent(document.cookie);
  for (let w of l.split(";"))
    if (w = w.trim(), w.indexOf(d) === 0) return w.substring(d.length);
  return "";
}
const oi = [];
function xd(d) {
  return typeof d == "function" && oi.push(d), () => {
    const l = oi.indexOf(d);
    l !== -1 && oi.splice(l, 1);
  };
}
function Lf(d, l) {
  if (!(!d || typeof d != "object"))
    for (const w of oi.slice())
      try {
        w(d, l);
      } catch {
      }
}
async function Xe(d, l = {}, w = null) {
  const E = w && w.prefix || "", z = E && !(d === E || d.startsWith(E + "/")) ? E + (d.startsWith("/") ? d : "/" + d) : d, O = (l.method || "GET").toUpperCase(), F = {
    "X-Requested-With": "XMLHttpRequest",
    ...l.headers || {}
  };
  w && w.menuVersion != null && !F["X-Menu-Version"] && (F["X-Menu-Version"] = String(w.menuVersion)), l.body && !F["Content-Type"] && typeof l.body == "string" && (F["Content-Type"] = "application/json"), O !== "GET" && O !== "HEAD" && O !== "OPTIONS" && (F["X-CSRFToken"] = Pf());
  const $ = await fetch(z, {
    credentials: "same-origin",
    ...l,
    method: O,
    headers: F
  });
  if ($.status === 401) {
    const X = $.headers.get("X-Login-URL"), it = window.location.pathname + window.location.search, W = (nt) => (nt || "").startsWith("/data/login/"), ot = X ? new URL(X, window.location.origin) : null, ct = ot ? ot.pathname + ot.search : null;
    throw W(window.location.pathname) && (!ct || W(ot.pathname)) ? new Error("Session expired") : ct && ct === it ? new Error("Session expired") : (X ? window.location.href = X : window.location.reload(), new Error("Session expired"));
  }
  if ($.redirected && ($.headers.get("content-type") || "").toLowerCase().includes("text/html"))
    throw window.location.reload(), new Error("Session expired");
  if (!$.ok) {
    const X = await $.text().catch(() => ""), it = new Error(`Request failed (${$.status})`);
    it.status = $.status, it.detail = X;
    try {
      it.data = JSON.parse(X);
    } catch {
    }
    throw it;
  }
  if (($.headers.get("content-type") || "").includes("application/json")) {
    const X = await $.json();
    return Lf(X, w), X;
  }
  return $.text();
}
function Sd(d, l = null, w = {}) {
  return Xe(d, { ...w, method: "GET" }, l);
}
function qf(d, l, w = null, E = {}) {
  return Xe(
    d,
    {
      ...E,
      method: "POST",
      body: typeof l == "string" ? l : JSON.stringify(l)
    },
    w
  );
}
const ls = "spa-theme-bootstrap", cs = "spa-theme-fonts";
function fs(d) {
  return `/static/${d.replace(/^\/+/, "")}`;
}
function hs(d) {
  if (!d || typeof document > "u") return;
  let l = document.getElementById(ls);
  l || (l = document.createElement("link"), l.id = ls, l.rel = "stylesheet", document.head.appendChild(l)), l.href = fs(`css/${d}/bootstrap.min.css`);
  let w = document.getElementById(cs);
  w || (w = document.createElement("link"), w.id = cs, w.rel = "stylesheet", document.head.appendChild(w)), w.href = fs(`css/${d}/fonts.css`);
}
const Df = "frepple-spa-bootstrap";
let ri = null;
function So() {
  if (ri) return ri;
  if (typeof document > "u") return {};
  let d = {};
  try {
    const l = document.getElementById(Df);
    if (l) {
      const w = JSON.parse(l.textContent || "{}");
      w && typeof w == "object" && !Array.isArray(w) && (d = w);
    }
  } catch {
  }
  return ri = d, ri;
}
function Of(d, l) {
  typeof window > "u" || (window.reportkey = void 0, window.preferences = {}, window.favorites = {}, window.initialfilter = void 0, window.default_sort = "", window.currency = "", window.actions = {}, window.mode = void 0, typeof d < "u" && (window.database = d || "default"), typeof l < "u" && (window.url_prefix = l || ""));
}
function Lo(d) {
  const l = d && d.preferences || {}, w = l.favorites || d && d.favorites || {};
  return l.favorites = w, window.preferences = l, window.favorites = l.favorites, { preferences: l, favorites: l.favorites };
}
function tr(d) {
  return !!d && typeof d == "object" && !Array.isArray(d);
}
function ds(d, l) {
  const w = d && typeof d == "object" ? d : {};
  if (!l || typeof l != "object") return w;
  for (const E of Object.keys(l)) {
    const z = l[E];
    if (z === null)
      delete w[E];
    else if (E === "favorites" && tr(z) && w.favorites && typeof w.favorites == "object") {
      const O = w.favorites;
      for (const F of Object.keys(O))
        Object.prototype.hasOwnProperty.call(z, F) || delete O[F];
      for (const F of Object.keys(z))
        O[F] = z[F];
      w.favorites = O;
    } else
      w[E] = z;
  }
  return w;
}
function kd(d, l) {
  const w = {};
  if (!d || !l) return w;
  const E = typeof d.getPreferenceVersion == "function" && d.getPreferenceVersion(l) || d.preferenceVersions && d.preferenceVersions[l];
  return E && (w["X-Preferences-Version"] = String(E)), w;
}
function Ff(d, l, w, E = {}) {
  if (!l || !w || typeof w != "object") return null;
  const z = Object.prototype.hasOwnProperty.call(w, "preferences"), O = z ? w.preferences : void 0;
  let F = d && d.preferences ? d.preferences[l] : void 0;
  if (z && d) {
    const $ = d.preferences || {};
    if (O === null) {
      const U = { ...$ };
      delete U[l], d.preferences = U, F = void 0;
    } else E.replace === !0 || !tr(O) || !tr($[l]) ? (tr(O) && tr($[l]) ? F = ds($[l], O) : F = O, d.preferences = { ...$, [l]: F }) : (F = ds($[l], O), d.preferences = { ...$, [l]: F });
  }
  if (d && w.preferences_version && (typeof d.setPreferenceVersion == "function" ? d.setPreferenceVersion(l, w.preferences_version) : d.preferenceVersions = {
    ...d.preferenceVersions || {},
    [l]: w.preferences_version
  }), z && typeof globalThis.document < "u" && typeof CustomEvent < "u")
    try {
      globalThis.document.dispatchEvent(
        new CustomEvent("preferences:synced", {
          detail: {
            preferenceKey: l,
            patch: O,
            document: F
          }
        })
      );
    } catch {
    }
  return F;
}
function ko(d, l, w, E) {
  if (!l) return null;
  const z = {};
  w !== void 0 && (z.preferences = w), E && (z.preferences_version = E);
  const O = Ff(d, l, z);
  if (w != null && (Lo({
    preferences: O || {},
    favorites: O && O.favorites || {}
  }), Object.prototype.hasOwnProperty.call(w, "favorites") && typeof globalThis.document < "u" && typeof CustomEvent < "u"))
    try {
      globalThis.document.dispatchEvent(new CustomEvent("favorites:refresh"));
    } catch {
    }
  return O;
}
function If(d) {
  if (!d || typeof d != "object") return {};
  try {
    return JSON.parse(JSON.stringify(d));
  } catch {
    return { ...d };
  }
}
const ws = 10, bs = "frepple:crumbs:v1:";
function Ms(d) {
  return `${bs}${encodeURIComponent(d || "default")}`;
}
function qo() {
  try {
    return typeof window < "u" ? window.sessionStorage : null;
  } catch {
    return null;
  }
}
function xs(d, l) {
  return (Array.isArray(d) ? d : []).filter(
    (w) => w && typeof w.title == "string" && w.title && typeof w.url == "string" && w.url.startsWith("/") && !w.url.startsWith("//") && !0
  ).map((w) => ({ title: w.title, url: w.url })).slice(-ws);
}
function Co(d, l) {
  const w = qo();
  if (!w) return null;
  try {
    const E = w.getItem(Ms(d));
    if (!E) return null;
    const z = JSON.parse(E);
    return !z || typeof z != "object" || z.v !== 1 ? null : {
      username: typeof z.username == "string" ? z.username : "",
      crumbs: xs(z.breadcrumbs, l)
    };
  } catch {
    return null;
  }
}
function $f(d, l, w) {
  const E = qo();
  if (E)
    try {
      E.setItem(
        Ms(d),
        JSON.stringify({
          v: 1,
          username: l || "",
          breadcrumbs: xs(w)
        })
      );
    } catch {
    }
}
function jf() {
  const d = qo();
  if (d)
    try {
      const l = [];
      for (let w = 0; w < d.length; w += 1) {
        const E = d.key(w);
        E && E.startsWith(bs) && l.push(E);
      }
      l.forEach((w) => d.removeItem(w));
    } catch {
    }
}
function Bf() {
  const d = So().base;
  return (typeof d == "string" ? d.replace(/^\/+|\/+$/g, "") : "") || "default";
}
function Uf() {
  const d = Co(Bf());
  return d ? d.crumbs : [];
}
const Ln = zf("spa", {
  state: () => ({
    base: (() => {
      const d = So().base;
      return typeof d == "string" ? d : "/";
    })(),
    prefix: "",
    database: "default",
    user: {},
    scenario: { current: {}, available: [] },
    ui: {},
    menu: [],
    menuVersion: So().menu_version || 0,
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
    breadcrumbs: Uf(),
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
    themes: (d) => d.ui.themes || [],
    theme: (d) => d.ui.theme || "earth",
    language: (d) => d.ui.language || "en",
    isStaff: (d) => !!(d.user && d.user.is_staff),
    isSuperuser: (d) => !!(d.user && d.user.is_superuser),
    isAuthenticated: (d) => !!(d.user && d.user.username),
    scenarios: (d) => d.scenario && d.scenario.available || [],
    currentScenario: (d) => d.scenario && d.scenario.current || {},
    /** Absolute base URL used to reach the frePPLe C++ planning engine. */
    serviceUrl: (d) => d.webservice.proxied ? `${d.prefix}/svc/${d.database}/` : `${location.protocol}//${d.webservice.port}/`
  },
  actions: {
    seedFromBootstrap(d) {
      if (d) {
        if (typeof d.base == "string") {
          this.base = d.base;
          const l = d.base.endsWith("/") && d.base.length > 1 ? d.base.slice(0, -1) : d.base;
          this.prefix = l === "/" ? "" : l;
        }
        typeof d.menu_version < "u" && (this.menuVersion = d.menu_version), d.version && (this.ui = { ...this.ui, version: d.version }), typeof d.branding == "string" && d.branding && (this.ui = { ...this.ui, branding: d.branding });
      }
    },
    apply(d) {
      const l = this.ui && this.ui.language;
      this.prefix = d.prefix || "", this.database = d.database || "default", this.user = d.user || {}, this.scenario = d.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...d.ui || {} }, l && this.ui.language && l !== this.ui.language && (this.reportMeta = {}), this.menu = d.menu || [], this.menuVersion = d.menu_version || 0, this.webservice = d.webservice || this.webservice, this.horizon = d.horizon || this.horizon, this.unreadMessages = d.unread_messages || 0, this.messages = d.messages || [], this.preferences = d.preferences || this.preferences || {}, this.preferenceVersions = d.preferences_versions || this.preferenceVersions || {}, this.spaApps = d.spa_apps || d.spaApps || this.spaApps || [], this.appContext = d.app_context || d.appContext || this.appContext || {};
      const w = d.user && d.user.username || "", E = Co(d.database);
      E && E.username && E.username !== w ? (jf(), this.breadcrumbs = []) : E && (!this.breadcrumbs || this.breadcrumbs.length === 0) && (this.breadcrumbs = E.crumbs.filter(
        (z) => this._crumbBelongsHere(z.url)
      )), hs(this.ui.theme), this.breadcrumbsByScenario = {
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
        const d = await Xe("/spa/api/bootstrap/", {}, this);
        if (this.apply(d), this.loaded = !0, this.isAuthenticated)
          try {
            await this.loadScenarios();
          } catch {
          }
        return d;
      } catch (d) {
        if (d && d.status === 401)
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
        throw this.error = d, d;
      } finally {
        this.loading = !1;
      }
    },
    async refreshMenu(d) {
      try {
        const l = await Xe(
          "/spa/api/bootstrap/",
          d ? { signal: d } : {},
          this
        );
        return this.menu = l.menu || this.menu, this.menuVersion = l.menu_version || this.menuVersion, this.unreadMessages = l.unread_messages ?? this.unreadMessages, (l.spa_apps || l.spaApps) && (this.spaApps = l.spa_apps || l.spaApps), (l.app_context || l.appContext) && (this.appContext = l.app_context || l.appContext), l;
      } catch (l) {
        throw console.warn("Failed to refresh the navigation menu", l), l;
      }
    },
    async refreshUnread() {
      try {
        const d = await Xe("/inbox/", {}, this);
        d && typeof d.unread == "number" && (this.unreadMessages = d.unread);
      } catch {
      }
    },
    setTheme(d) {
      this.ui = { ...this.ui, theme: d }, hs(d);
    },
    /**
     * Apply a menu pushed together with a data response (same mechanism as
     * the per-report preferences sync). Returns true when the shell state
     * changed. Best-effort: never throws.
     */
    syncMenu(d) {
      try {
        if (!d || typeof d != "object") return !1;
        const l = d.menu_version != null ? d.menu_version : d.menuVersion;
        if (typeof l != "number" || !(l > (this.menuVersion || 0)))
          return !1;
        d.menu && (this.menu = d.menu), this.menuVersion = l;
        const w = d.spa_apps || d.spaApps;
        return w && (this.spaApps = w), !0;
      } catch {
        return !1;
      }
    },
    pushCrumb(d, l) {
      if (!d || !this._crumbBelongsHere(l)) return;
      const w = d.charAt(0).toUpperCase() + d.slice(1), E = this.breadcrumbs.slice(), z = E.findIndex((F) => F.url === l);
      z !== -1 && E.splice(z, 1);
      const O = E.findIndex(
        (F) => F.title.toLowerCase() === w.toLowerCase()
      );
      if (O !== -1)
        E.splice(O, 1), E.push({ title: w, url: l });
      else
        for (E.push({ title: w, url: l }); E.length > ws; ) E.shift();
      this.breadcrumbs = E, this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: E
      }, this._persistCrumbs();
    },
    setBreadcrumbs(d) {
      const l = Array.isArray(d) ? d.filter((w) => w && this._crumbBelongsHere(w.url)) : [];
      this.breadcrumbs = l, this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: this.breadcrumbs
      }, this._persistCrumbs();
    },
    /** Store the current scenario's trail in this tab's sessionStorage. */
    _persistCrumbs() {
      this.isAuthenticated && $f(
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
    _crumbBelongsHere(d) {
      if (typeof d != "string" || !d.startsWith("/")) return !1;
      const l = this.prefix || "";
      return l ? d === l || d.startsWith(l + "/") : !(this.scenario && this.scenario.available || []).map(
        (E) => E && E.name
      ).some(
        (E) => E && E !== "default" && (d === `/${E}` || d.startsWith(`/${E}/`))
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
      const d = await Xe("/spa/api/scenarios/", {}, this);
      return this.scenarioData = d && d.scenarios || {}, this.scenarioData;
    },
    /**
     * Swap the whole shell state to another scenario, using the
     * prefetched data. Returns the navigation target: the scenario's
     * last breadcrumb, or its cockpit page when it has no trail yet.
     * Returns null when the switch is impossible (unknown scenario).
     */
    async switchScenario(d) {
      if (!d || d === this.database) return null;
      const l = (this.scenarioData || {})[d];
      if (!l) return null;
      this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: [...this.breadcrumbs]
      }, this._persistCrumbs(), this.prefix = l.prefix || "", this.base = l.prefix || "";
      try {
        this.prefix;
      } catch {
      }
      this.database = l.database || d;
      try {
        Of(this.database, this.prefix);
      } catch {
      }
      this.user = l.user || this.user, this.preferences = If(l.preferences), this.preferenceVersions = { ...l.preferences_versions || {} }, this.horizon = l.horizon || this.horizon, this.menu = l.menu || [], this.menuVersion = l.menu_version || 0, this.spaApps = l.spa_apps || [], this.appContext = l.app_context || l.appContext || {}, this.webservice = l.webservice || this.webservice, l.theme && this.setTheme(l.theme);
      const w = this.scenario && this.scenario.available || [];
      this.scenario = {
        ...this.scenario || {},
        current: w.find(($) => $.name === d) || {
          name: d,
          tag: d
        }
      }, this.reportMeta = {};
      const E = [
        ...(this.breadcrumbsByScenario || {})[d] || []
      ];
      let z = [];
      if (!E.length) {
        const $ = Co(l.database || d), U = l.user && l.user.username || "";
        $ && (!$.username || $.username === U) && (z = $.crumbs);
      }
      const O = E.length ? E : z;
      this.breadcrumbs = O, this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [d]: O
      };
      try {
        await this.refreshUnread();
      } catch {
      }
      const F = O.length ? O[O.length - 1] : null;
      return { target: F && F.url || `${this.prefix || ""}/` || "/" };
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
    async saveHorizon(d) {
      const l = new URLSearchParams(d).toString();
      await Xe(
        "/horizon/",
        {
          method: "POST",
          body: l,
          headers: { "Content-Type": "application/x-www-form-urlencoded" }
        },
        this
      ), this.horizon = {
        ...this.horizon,
        user: { ...this.horizon.user, ...d }
      };
    },
    getReportMeta(d) {
      return this.reportMeta && this.reportMeta[d] || null;
    },
    setReportMeta(d, l) {
      !d || !l || (this.reportMeta = { ...this.reportMeta || {}, [d]: l });
    },
    getPreferenceVersion(d) {
      return d && this.preferenceVersions && this.preferenceVersions[d] || "";
    },
    setPreferenceVersion(d, l) {
      !d || !l || (this.preferenceVersions = {
        ...this.preferenceVersions || {},
        [d]: l
      });
    },
    async saveSettings(d) {
      const l = await qf("/settings/", d, this);
      if (d && typeof d == "object") {
        const w = { ...this.preferences || {} };
        for (const E of Object.keys(d))
          w[E] = { ...w[E] || {}, ...d[E] || {} };
        this.preferences = w;
      }
      return l;
    }
  }
}), li = ce(0);
function ut(d) {
  return d ? (li.value, typeof window < "u" && typeof window.gettext == "function" ? window.gettext(d) : d) : "";
}
function Cd(d, l) {
  return li.value, typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(d, l) : d;
}
function wt(d) {
  return d ? d.charAt(0).toUpperCase() + d.slice(1) : "";
}
async function Ed() {
  typeof window > "u" || typeof document > "u" || (await new Promise((d, l) => {
    const w = document.createElement("script");
    w.src = `/data/jsi18n/?_=${Date.now()}`, w.async = !0, w.onload = () => {
      w.remove(), d();
    }, w.onerror = () => {
      w.remove(), l(new Error("catalog reload failed"));
    }, document.head.appendChild(w);
  }), li.value += 1);
}
const Ss = "frePPLe";
function ks(d) {
  try {
    const l = d && d.ui && typeof d.ui.branding == "string" ? d.ui.branding.trim() : "";
    if (l) return l;
  } catch {
  }
  return Ss;
}
function Do(d, l = "") {
  const w = typeof d == "string" ? d.replace(/\s+/g, " ").trim().replace(/\/+$/, "").trim() : "", E = typeof l == "string" ? l.replace(/\s+/g, " ").trim() : "", z = w ? wt(w) : "", O = E ? wt(E) : "", F = z && O ? `${z}: ${O}` : z || O || "";
  return { mainTitle: z, headingTitle: F };
}
function Hf(d, l) {
  const w = typeof l == "string" && l.trim() ? l.trim() : Ss, E = typeof d == "string" ? d.trim() : "";
  return E ? `${wt(E)} - ${w}` : w;
}
function Vf(d, l) {
  const w = Hf(d, ks(l));
  try {
    typeof document < "u" && document.title !== w && (document.title = w);
  } catch {
  }
  return w;
}
function Ad(d, l) {
  const E = (typeof d == "string" ? d.trim() : "") || ks(l);
  try {
    typeof document < "u" && document.title !== E && (document.title = E);
  } catch {
  }
  return E;
}
function Gf(d) {
  return d && d.__esModule && Object.prototype.hasOwnProperty.call(d, "default") ? d.default : d;
}
var Mo = { exports: {} }, ps;
function Yf() {
  return ps || (ps = 1, (function(d) {
    (function() {
      var l = {
        version: "3.5.17"
      }, w = [].slice, E = function(t) {
        return w.call(t);
      }, z = this.document;
      function O(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function F(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (z)
        try {
          E(z.documentElement.childNodes)[0].nodeType;
        } catch {
          E = function(e) {
            for (var n = e.length, r = new Array(n); n--; ) r[n] = e[n];
            return r;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), z)
        try {
          z.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var $ = this.Element.prototype, U = $.setAttribute, X = $.setAttributeNS, it = this.CSSStyleDeclaration.prototype, W = it.setProperty;
          $.setAttribute = function(e, n) {
            U.call(this, e, n + "");
          }, $.setAttributeNS = function(e, n, r) {
            X.call(this, e, n, r + "");
          }, it.setProperty = function(e, n, r) {
            W.call(this, e, n + "", r);
          };
        }
      l.ascending = ot;
      function ot(t, e) {
        return t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
      }
      l.descending = function(t, e) {
        return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
      }, l.min = function(t, e) {
        var n = -1, r = t.length, i, o;
        if (arguments.length === 1) {
          for (; ++n < r; ) if ((o = t[n]) != null && o >= o) {
            i = o;
            break;
          }
          for (; ++n < r; ) (o = t[n]) != null && i > o && (i = o);
        } else {
          for (; ++n < r; ) if ((o = e.call(t, t[n], n)) != null && o >= o) {
            i = o;
            break;
          }
          for (; ++n < r; ) (o = e.call(t, t[n], n)) != null && i > o && (i = o);
        }
        return i;
      }, l.max = function(t, e) {
        var n = -1, r = t.length, i, o;
        if (arguments.length === 1) {
          for (; ++n < r; ) if ((o = t[n]) != null && o >= o) {
            i = o;
            break;
          }
          for (; ++n < r; ) (o = t[n]) != null && o > i && (i = o);
        } else {
          for (; ++n < r; ) if ((o = e.call(t, t[n], n)) != null && o >= o) {
            i = o;
            break;
          }
          for (; ++n < r; ) (o = e.call(t, t[n], n)) != null && o > i && (i = o);
        }
        return i;
      }, l.extent = function(t, e) {
        var n = -1, r = t.length, i, o, u;
        if (arguments.length === 1) {
          for (; ++n < r; ) if ((o = t[n]) != null && o >= o) {
            i = u = o;
            break;
          }
          for (; ++n < r; ) (o = t[n]) != null && (i > o && (i = o), u < o && (u = o));
        } else {
          for (; ++n < r; ) if ((o = e.call(t, t[n], n)) != null && o >= o) {
            i = u = o;
            break;
          }
          for (; ++n < r; ) (o = e.call(t, t[n], n)) != null && (i > o && (i = o), u < o && (u = o));
        }
        return [i, u];
      };
      function ct(t) {
        return t === null ? NaN : +t;
      }
      function nt(t) {
        return !isNaN(t);
      }
      l.sum = function(t, e) {
        var n = 0, r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) nt(i = +t[o]) && (n += i);
        else
          for (; ++o < r; ) nt(i = +e.call(t, t[o], o)) && (n += i);
        return n;
      }, l.mean = function(t, e) {
        var n = 0, r = t.length, i, o = -1, u = r;
        if (arguments.length === 1)
          for (; ++o < r; ) nt(i = ct(t[o])) ? n += i : --u;
        else
          for (; ++o < r; ) nt(i = ct(e.call(t, t[o], o))) ? n += i : --u;
        if (u) return n / u;
      }, l.quantile = function(t, e) {
        var n = (t.length - 1) * e + 1, r = Math.floor(n), i = +t[r - 1], o = n - r;
        return o ? i + o * (t[r] - i) : i;
      }, l.median = function(t, e) {
        var n = [], r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) nt(i = ct(t[o])) && n.push(i);
        else
          for (; ++o < r; ) nt(i = ct(e.call(t, t[o], o))) && n.push(i);
        if (n.length) return l.quantile(n.sort(ot), 0.5);
      }, l.variance = function(t, e) {
        var n = t.length, r = 0, i, o, u = 0, a = -1, s = 0;
        if (arguments.length === 1)
          for (; ++a < n; )
            nt(i = ct(t[a])) && (o = i - r, r += o / ++s, u += o * (i - r));
        else
          for (; ++a < n; )
            nt(i = ct(e.call(t, t[a], a))) && (o = i - r, r += o / ++s, u += o * (i - r));
        if (s > 1) return u / (s - 1);
      }, l.deviation = function() {
        var t = l.variance.apply(this, arguments);
        return t && Math.sqrt(t);
      };
      function bt(t) {
        return {
          left: function(e, n, r, i) {
            for (arguments.length < 3 && (r = 0), arguments.length < 4 && (i = e.length); r < i; ) {
              var o = r + i >>> 1;
              t(e[o], n) < 0 ? r = o + 1 : i = o;
            }
            return r;
          },
          right: function(e, n, r, i) {
            for (arguments.length < 3 && (r = 0), arguments.length < 4 && (i = e.length); r < i; ) {
              var o = r + i >>> 1;
              t(e[o], n) > 0 ? i = o : r = o + 1;
            }
            return r;
          }
        };
      }
      var mt = bt(ot);
      l.bisectLeft = mt.left, l.bisect = l.bisectRight = mt.right, l.bisector = function(t) {
        return bt(t.length === 1 ? function(e, n) {
          return ot(t(e), n);
        } : t);
      }, l.shuffle = function(t, e, n) {
        (r = arguments.length) < 3 && (n = t.length, r < 2 && (e = 0));
        for (var r = n - e, i, o; r; )
          o = Math.random() * r-- | 0, i = t[r + e], t[r + e] = t[o + e], t[o + e] = i;
        return t;
      }, l.permute = function(t, e) {
        for (var n = e.length, r = new Array(n); n--; ) r[n] = t[e[n]];
        return r;
      }, l.pairs = function(t) {
        for (var e = 0, n = t.length - 1, r = t[0], i = new Array(n < 0 ? 0 : n); e < n; ) i[e] = [r, r = t[++e]];
        return i;
      }, l.transpose = function(t) {
        if (!(o = t.length)) return [];
        for (var e = -1, n = l.min(t, _t), r = new Array(n); ++e < n; )
          for (var i = -1, o, u = r[e] = new Array(o); ++i < o; )
            u[i] = t[i][e];
        return r;
      };
      function _t(t) {
        return t.length;
      }
      l.zip = function() {
        return l.transpose(arguments);
      }, l.keys = function(t) {
        var e = [];
        for (var n in t) e.push(n);
        return e;
      }, l.values = function(t) {
        var e = [];
        for (var n in t) e.push(t[n]);
        return e;
      }, l.entries = function(t) {
        var e = [];
        for (var n in t) e.push({
          key: n,
          value: t[n]
        });
        return e;
      }, l.merge = function(t) {
        for (var e = t.length, n, r = -1, i = 0, o, u; ++r < e; ) i += t[r].length;
        for (o = new Array(i); --e >= 0; )
          for (u = t[e], n = u.length; --n >= 0; )
            o[--i] = u[n];
        return o;
      };
      var Y = Math.abs;
      l.range = function(t, e, n) {
        if (arguments.length < 3 && (n = 1, arguments.length < 2 && (e = t, t = 0)), (e - t) / n === 1 / 0) throw new Error("infinite range");
        var r = [], i = Bt(Y(n)), o = -1, u;
        if (t *= i, e *= i, n *= i, n < 0) for (; (u = t + n * ++o) > e; ) r.push(u / i);
        else for (; (u = t + n * ++o) < e; ) r.push(u / i);
        return r;
      };
      function Bt(t) {
        for (var e = 1; t * e % 1; ) e *= 10;
        return e;
      }
      function It(t, e) {
        for (var n in e)
          Object.defineProperty(t.prototype, n, {
            value: e[n],
            enumerable: !1
          });
      }
      l.map = function(t, e) {
        var n = new At();
        if (t instanceof At)
          t.forEach(function(a, s) {
            n.set(a, s);
          });
        else if (Array.isArray(t)) {
          var r = -1, i = t.length, o;
          if (arguments.length === 1) for (; ++r < i; ) n.set(r, t[r]);
          else for (; ++r < i; ) n.set(e.call(t, o = t[r], r), o);
        } else
          for (var u in t) n.set(u, t[u]);
        return n;
      };
      function At() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var _e = "__proto__", we = "\0";
      It(At, {
        has: Vt,
        get: function(t) {
          return this._[fe(t)];
        },
        set: function(t, e) {
          return this._[fe(t)] = e;
        },
        remove: Xt,
        keys: dn,
        values: function() {
          var t = [];
          for (var e in this._) t.push(this._[e]);
          return t;
        },
        entries: function() {
          var t = [];
          for (var e in this._) t.push({
            key: be(e),
            value: this._[e]
          });
          return t;
        },
        size: pn,
        empty: gn,
        forEach: function(t) {
          for (var e in this._) t.call(this, be(e), this._[e]);
        }
      });
      function fe(t) {
        return (t += "") === _e || t[0] === we ? we + t : t;
      }
      function be(t) {
        return (t += "")[0] === we ? t.slice(1) : t;
      }
      function Vt(t) {
        return fe(t) in this._;
      }
      function Xt(t) {
        return (t = fe(t)) in this._ && delete this._[t];
      }
      function dn() {
        var t = [];
        for (var e in this._) t.push(be(e));
        return t;
      }
      function pn() {
        var t = 0;
        for (var e in this._) ++t;
        return t;
      }
      function gn() {
        for (var t in this._) return !1;
        return !0;
      }
      l.nest = function() {
        var t = {}, e = [], n = [], r, i;
        function o(a, s, c) {
          if (c >= e.length) return i ? i.call(t, s) : r ? s.sort(r) : s;
          for (var f = -1, h = s.length, p = e[c++], v, M, g, m = new At(), y; ++f < h; )
            (y = m.get(v = p(M = s[f]))) ? y.push(M) : m.set(v, [M]);
          return a ? (M = a(), g = function(x, _) {
            M.set(x, o(a, _, c));
          }) : (M = {}, g = function(x, _) {
            M[x] = o(a, _, c);
          }), m.forEach(g), M;
        }
        function u(a, s) {
          if (s >= e.length) return a;
          var c = [], f = n[s++];
          return a.forEach(function(h, p) {
            c.push({
              key: h,
              values: u(p, s)
            });
          }), f ? c.sort(function(h, p) {
            return f(h.key, p.key);
          }) : c;
        }
        return t.map = function(a, s) {
          return o(s, a, 0);
        }, t.entries = function(a) {
          return u(o(l.map, a, 0), 0);
        }, t.key = function(a) {
          return e.push(a), t;
        }, t.sortKeys = function(a) {
          return n[e.length - 1] = a, t;
        }, t.sortValues = function(a) {
          return r = a, t;
        }, t.rollup = function(a) {
          return i = a, t;
        }, t;
      }, l.set = function(t) {
        var e = new Fe();
        if (t) for (var n = 0, r = t.length; n < r; ++n) e.add(t[n]);
        return e;
      };
      function Fe() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      It(Fe, {
        has: Vt,
        add: function(t) {
          return this._[fe(t += "")] = !0, t;
        },
        remove: Xt,
        values: dn,
        size: pn,
        empty: gn,
        forEach: function(t) {
          for (var e in this._) t.call(this, be(e));
        }
      }), l.behavior = {};
      function Pt(t) {
        return t;
      }
      l.rebind = function(t, e) {
        for (var n = 1, r = arguments.length, i; ++n < r; ) t[i = arguments[n]] = at(t, e, e[i]);
        return t;
      };
      function at(t, e, n) {
        return function() {
          var r = n.apply(e, arguments);
          return r === e ? t : r;
        };
      }
      function lt(t, e) {
        if (e in t) return e;
        e = e.charAt(0).toUpperCase() + e.slice(1);
        for (var n = 0, r = Ct.length; n < r; ++n) {
          var i = Ct[n] + e;
          if (i in t) return i;
        }
      }
      var Ct = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function ft() {
      }
      l.dispatch = function() {
        for (var t = new et(), e = -1, n = arguments.length; ++e < n; ) t[arguments[e]] = Et(t);
        return t;
      };
      function et() {
      }
      et.prototype.on = function(t, e) {
        var n = t.indexOf("."), r = "";
        if (n >= 0 && (r = t.slice(n + 1), t = t.slice(0, n)), t) return arguments.length < 2 ? this[t].on(r) : this[t].on(r, e);
        if (arguments.length === 2) {
          if (e == null) for (t in this)
            this.hasOwnProperty(t) && this[t].on(r, null);
          return this;
        }
      };
      function Et(t) {
        var e = [], n = new At();
        function r() {
          for (var i = e, o = -1, u = i.length, a; ++o < u; ) (a = i[o].on) && a.apply(this, arguments);
          return t;
        }
        return r.on = function(i, o) {
          var u = n.get(i), a;
          return arguments.length < 2 ? u && u.on : (u && (u.on = null, e = e.slice(0, a = e.indexOf(u)).concat(e.slice(a + 1)), n.remove(i)), o && e.push(n.set(i, {
            on: o
          })), t);
        }, r;
      }
      l.event = null;
      function Ft() {
        l.event.preventDefault();
      }
      function re() {
        for (var t = l.event, e; e = t.sourceEvent; ) t = e;
        return t;
      }
      function Ee(t) {
        for (var e = new et(), n = 0, r = arguments.length; ++n < r; ) e[arguments[n]] = Et(e);
        return e.of = function(i, o) {
          return function(u) {
            try {
              var a = u.sourceEvent = l.event;
              u.target = t, l.event = u, e[u.type].apply(i, o);
            } finally {
              l.event = a;
            }
          };
        }, e;
      }
      l.requote = function(t) {
        return t.replace(ci, "\\$&");
      };
      var ci = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, mn = {}.__proto__ ? function(t, e) {
        t.__proto__ = e;
      } : function(t, e) {
        for (var n in e) t[n] = e[n];
      };
      function Me(t) {
        return mn(t, Mt), t;
      }
      var qn = function(t, e) {
        return e.querySelector(t);
      }, Dn = function(t, e) {
        return e.querySelectorAll(t);
      }, vn = function(t, e) {
        var n = t.matches || t[lt(t, "matchesSelector")];
        return vn = function(r, i) {
          return n.call(r, i);
        }, vn(t, e);
      };
      typeof Sizzle == "function" && (qn = function(t, e) {
        return Sizzle(t, e)[0] || null;
      }, Dn = Sizzle, vn = Sizzle.matchesSelector), l.selection = function() {
        return l.select(z.documentElement);
      };
      var Mt = l.selection.prototype = [];
      Mt.select = function(t) {
        var e = [], n, r, i, o;
        t = yn(t);
        for (var u = -1, a = this.length; ++u < a; ) {
          e.push(n = []), n.parentNode = (i = this[u]).parentNode;
          for (var s = -1, c = i.length; ++s < c; )
            (o = i[s]) ? (n.push(r = t.call(o, o.__data__, s, u)), r && "__data__" in o && (r.__data__ = o.__data__)) : n.push(null);
        }
        return Me(e);
      };
      function yn(t) {
        return typeof t == "function" ? t : function() {
          return qn(t, this);
        };
      }
      Mt.selectAll = function(t) {
        var e = [], n, r;
        t = rr(t);
        for (var i = -1, o = this.length; ++i < o; )
          for (var u = this[i], a = -1, s = u.length; ++a < s; )
            (r = u[a]) && (e.push(n = E(t.call(r, r.__data__, a, i))), n.parentNode = r);
        return Me(e);
      };
      function rr(t) {
        return typeof t == "function" ? t : function() {
          return Dn(t, this);
        };
      }
      var Q = "http://www.w3.org/1999/xhtml", V = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: Q,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      l.ns = {
        prefix: V,
        qualify: function(t) {
          var e = t.indexOf(":"), n = t;
          return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), V.hasOwnProperty(n) ? {
            space: V[n],
            local: t
          } : t;
        }
      }, Mt.attr = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node();
            return t = l.ns.qualify(t), t.local ? n.getAttributeNS(t.space, t.local) : n.getAttribute(t);
          }
          for (e in t) this.each(vt(e, t[e]));
          return this;
        }
        return this.each(vt(t, e));
      };
      function vt(t, e) {
        t = l.ns.qualify(t);
        function n() {
          this.removeAttribute(t);
        }
        function r() {
          this.removeAttributeNS(t.space, t.local);
        }
        function i() {
          this.setAttribute(t, e);
        }
        function o() {
          this.setAttributeNS(t.space, t.local, e);
        }
        function u() {
          var s = e.apply(this, arguments);
          s == null ? this.removeAttribute(t) : this.setAttribute(t, s);
        }
        function a() {
          var s = e.apply(this, arguments);
          s == null ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, s);
        }
        return e == null ? t.local ? r : n : typeof e == "function" ? t.local ? a : u : t.local ? o : i;
      }
      function xt(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      Mt.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node(), r = (t = gt(t)).length, i = -1;
            if (e = n.classList) {
              for (; ++i < r; ) if (!e.contains(t[i])) return !1;
            } else
              for (e = n.getAttribute("class"); ++i < r; ) if (!Ie(t[i]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(yt(e, t[e]));
          return this;
        }
        return this.each(yt(t, e));
      };
      function Ie(t) {
        return new RegExp("(?:^|\\s+)" + l.requote(t) + "(?:\\s+|$)", "g");
      }
      function gt(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function yt(t, e) {
        t = gt(t).map(Ae);
        var n = t.length;
        function r() {
          for (var o = -1; ++o < n; ) t[o](this, e);
        }
        function i() {
          for (var o = -1, u = e.apply(this, arguments); ++o < n; ) t[o](this, u);
        }
        return typeof e == "function" ? i : r;
      }
      function Ae(t) {
        var e = Ie(t);
        return function(n, r) {
          if (i = n.classList) return r ? i.add(t) : i.remove(t);
          var i = n.getAttribute("class") || "";
          r ? (e.lastIndex = 0, e.test(i) || n.setAttribute("class", xt(i + " " + t))) : n.setAttribute("class", xt(i.replace(e, " ")));
        };
      }
      Mt.style = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = "");
            for (n in t) this.each(Jt(n, t[n], e));
            return this;
          }
          if (r < 2) {
            var i = this.node();
            return F(i).getComputedStyle(i, null).getPropertyValue(t);
          }
          n = "";
        }
        return this.each(Jt(t, e, n));
      };
      function Jt(t, e, n) {
        function r() {
          this.style.removeProperty(t);
        }
        function i() {
          this.style.setProperty(t, e, n);
        }
        function o() {
          var u = e.apply(this, arguments);
          u == null ? this.style.removeProperty(t) : this.style.setProperty(t, u, n);
        }
        return e == null ? r : typeof e == "function" ? o : i;
      }
      Mt.property = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (e in t) this.each(ze(e, t[e]));
          return this;
        }
        return this.each(ze(t, e));
      };
      function ze(t, e) {
        function n() {
          delete this[t];
        }
        function r() {
          this[t] = e;
        }
        function i() {
          var o = e.apply(this, arguments);
          o == null ? delete this[t] : this[t] = o;
        }
        return e == null ? n : typeof e == "function" ? i : r;
      }
      Mt.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.textContent = e ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, Mt.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.innerHTML = e ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, Mt.append = function(t) {
        return t = Kt(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function Kt(t) {
        function e() {
          var r = this.ownerDocument, i = this.namespaceURI;
          return i === Q && r.documentElement.namespaceURI === Q ? r.createElement(t) : r.createElementNS(i, t);
        }
        function n() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = l.ns.qualify(t)).local ? n : e;
      }
      Mt.insert = function(t, e) {
        return t = Kt(t), e = yn(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, Mt.remove = function() {
        return this.each(_n);
      };
      function _n() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      Mt.data = function(t, e) {
        var n = -1, r = this.length, i, o;
        if (!arguments.length) {
          for (t = new Array(r = (i = this[0]).length); ++n < r; )
            (o = i[n]) && (t[n] = o.__data__);
          return t;
        }
        function u(f, h) {
          var p, v = f.length, M = h.length, g = Math.min(v, M), m = new Array(M), y = new Array(M), x = new Array(v), _, b;
          if (e) {
            var A = new At(), C = new Array(v), k;
            for (p = -1; ++p < v; )
              (_ = f[p]) && (A.has(k = e.call(_, _.__data__, p)) ? x[p] = _ : A.set(k, _), C[p] = k);
            for (p = -1; ++p < M; )
              (_ = A.get(k = e.call(h, b = h[p], p))) ? _ !== !0 && (m[p] = _, _.__data__ = b) : y[p] = On(b), A.set(k, !0);
            for (p = -1; ++p < v; )
              p in C && A.get(C[p]) !== !0 && (x[p] = f[p]);
          } else {
            for (p = -1; ++p < g; )
              _ = f[p], b = h[p], _ ? (_.__data__ = b, m[p] = _) : y[p] = On(b);
            for (; p < M; ++p)
              y[p] = On(h[p]);
            for (; p < v; ++p)
              x[p] = f[p];
          }
          y.update = m, y.parentNode = m.parentNode = x.parentNode = f.parentNode, a.push(y), s.push(m), c.push(x);
        }
        var a = Bo([]), s = Me([]), c = Me([]);
        if (typeof t == "function")
          for (; ++n < r; )
            u(i = this[n], t.call(i, i.parentNode.__data__, n));
        else
          for (; ++n < r; )
            u(i = this[n], t);
        return s.enter = function() {
          return a;
        }, s.exit = function() {
          return c;
        }, s;
      };
      function On(t) {
        return {
          __data__: t
        };
      }
      Mt.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, Mt.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = Fn(t));
        for (var o = 0, u = this.length; o < u; o++) {
          e.push(n = []), n.parentNode = (r = this[o]).parentNode;
          for (var a = 0, s = r.length; a < s; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return Me(e);
      };
      function Fn(t) {
        return function() {
          return vn(this, t);
        };
      }
      Mt.order = function() {
        for (var t = -1, e = this.length; ++t < e; )
          for (var n = this[t], r = n.length - 1, i = n[r], o; --r >= 0; )
            (o = n[r]) && (i && i !== o.nextSibling && i.parentNode.insertBefore(o, i), i = o);
        return this;
      }, Mt.sort = function(t) {
        t = Rs.apply(this, arguments);
        for (var e = -1, n = this.length; ++e < n; ) this[e].sort(t);
        return this.order();
      };
      function Rs(t) {
        return arguments.length || (t = ot), function(e, n) {
          return e && n ? t(e.__data__, n.__data__) : !e - !n;
        };
      }
      Mt.each = function(t) {
        return Ne(this, function(e, n, r) {
          t.call(e, e.__data__, n, r);
        });
      };
      function Ne(t, e) {
        for (var n = 0, r = t.length; n < r; n++)
          for (var i = t[n], o = 0, u = i.length, a; o < u; o++)
            (a = i[o]) && e(a, o, n);
        return t;
      }
      Mt.call = function(t) {
        var e = E(arguments);
        return t.apply(e[0] = this, e), this;
      }, Mt.empty = function() {
        return !this.node();
      }, Mt.node = function() {
        for (var t = 0, e = this.length; t < e; t++)
          for (var n = this[t], r = 0, i = n.length; r < i; r++) {
            var o = n[r];
            if (o) return o;
          }
        return null;
      }, Mt.size = function() {
        var t = 0;
        return Ne(this, function() {
          ++t;
        }), t;
      };
      function Bo(t) {
        return mn(t, Te), t;
      }
      var Te = [];
      l.selection.enter = Bo, l.selection.enter.prototype = Te, Te.append = Mt.append, Te.empty = Mt.empty, Te.node = Mt.node, Te.call = Mt.call, Te.size = Mt.size, Te.select = function(t) {
        for (var e = [], n, r, i, o, u, a = -1, s = this.length; ++a < s; ) {
          i = (o = this[a]).update, e.push(n = []), n.parentNode = o.parentNode;
          for (var c = -1, f = o.length; ++c < f; )
            (u = o[c]) ? (n.push(i[c] = r = t.call(o.parentNode, u.__data__, c, a)), r.__data__ = u.__data__) : n.push(null);
        }
        return Me(e);
      }, Te.insert = function(t, e) {
        return arguments.length < 2 && (e = Ps(this)), Mt.insert.call(this, t, e);
      };
      function Ps(t) {
        var e, n;
        return function(r, i, o) {
          var u = t[o].update, a = u.length, s;
          for (o != n && (n = o, e = 0), i >= e && (e = i + 1); !(s = u[e]) && ++e < a; ) ;
          return s;
        };
      }
      l.select = function(t) {
        var e;
        return typeof t == "string" ? (e = [qn(t, z)], e.parentNode = z.documentElement) : (e = [t], e.parentNode = O(t)), Me([e]);
      }, l.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = E(Dn(t, z)), e.parentNode = z.documentElement) : (e = E(t), e.parentNode = null), Me([e]);
      }, Mt.on = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = !1);
            for (n in t) this.each(Uo(n, t[n], e));
            return this;
          }
          if (r < 2) return (r = this.node()["__on" + t]) && r._;
          n = !1;
        }
        return this.each(Uo(t, e, n));
      };
      function Uo(t, e, n) {
        var r = "__on" + t, i = t.indexOf("."), o = Ho;
        i > 0 && (t = t.slice(0, i));
        var u = fi.get(t);
        u && (t = u, o = Ls);
        function a() {
          var f = this[r];
          f && (this.removeEventListener(t, f, f.$), delete this[r]);
        }
        function s() {
          var f = o(e, E(arguments));
          a.call(this), this.addEventListener(t, this[r] = f, f.$ = n), f._ = e;
        }
        function c() {
          var f = new RegExp("^__on([^.]+)" + l.requote(t) + "$"), h;
          for (var p in this)
            if (h = p.match(f)) {
              var v = this[p];
              this.removeEventListener(h[1], v, v.$), delete this[p];
            }
        }
        return i ? e ? s : a : e ? ft : c;
      }
      var fi = l.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      z && fi.forEach(function(t) {
        "on" + t in z && fi.remove(t);
      });
      function Ho(t, e) {
        return function(n) {
          var r = l.event;
          l.event = n, e[0] = this.__data__;
          try {
            t.apply(this, e);
          } finally {
            l.event = r;
          }
        };
      }
      function Ls(t, e) {
        var n = Ho(t, e);
        return function(r) {
          var i = this, o = r.relatedTarget;
          (!o || o !== i && !(o.compareDocumentPosition(i) & 8)) && n.call(i, r);
        };
      }
      var We, qs = 0;
      function ir(t) {
        var e = ".dragsuppress-" + ++qs, n = "click" + e, r = l.select(F(t)).on("touchmove" + e, Ft).on("dragstart" + e, Ft).on("selectstart" + e, Ft);
        if (We == null && (We = "onselectstart" in t ? !1 : lt(t.style, "userSelect")), We) {
          var i = O(t).style, o = i[We];
          i[We] = "none";
        }
        return function(u) {
          if (r.on(e, null), We && (i[We] = o), u) {
            var a = function() {
              r.on(n, null);
            };
            r.on(n, function() {
              Ft(), a();
            }, !0), setTimeout(a, 0);
          }
        };
      }
      l.mouse = function(t) {
        return di(t, re());
      };
      var hi = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function di(t, e) {
        e.changedTouches && (e = e.changedTouches[0]);
        var n = t.ownerSVGElement || t;
        if (n.createSVGPoint) {
          var r = n.createSVGPoint();
          if (hi < 0) {
            var i = F(t);
            if (i.scrollX || i.scrollY) {
              n = l.select("body").append("svg").style({
                position: "absolute",
                top: 0,
                left: 0,
                margin: 0,
                padding: 0,
                border: "none"
              }, "important");
              var o = n[0][0].getScreenCTM();
              hi = !(o.f || o.e), n.remove();
            }
          }
          return hi ? (r.x = e.pageX, r.y = e.pageY) : (r.x = e.clientX, r.y = e.clientY), r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
        }
        var u = t.getBoundingClientRect();
        return [e.clientX - u.left - t.clientLeft, e.clientY - u.top - t.clientTop];
      }
      l.touch = function(t, e, n) {
        if (arguments.length < 3 && (n = e, e = re().changedTouches), e) {
          for (var r = 0, i = e.length, o; r < i; ++r)
            if ((o = e[r]).identifier === n)
              return di(t, o);
        }
      }, l.behavior.drag = function() {
        var t = Ee(i, "drag", "dragstart", "dragend"), e = null, n = o(ft, l.mouse, F, "mousemove", "mouseup"), r = o(Ds, l.touch, Pt, "touchmove", "touchend");
        function i() {
          this.on("mousedown.drag", n).on("touchstart.drag", r);
        }
        function o(u, a, s, c, f) {
          return function() {
            var h = this, p = l.event.target.correspondingElement || l.event.target, v = h.parentNode, M = t.of(h, arguments), g = 0, m = u(), y = ".drag" + (m == null ? "" : "-" + m), x, _ = l.select(s(p)).on(c + y, C).on(f + y, k), b = ir(p), A = a(v, m);
            e ? (x = e.apply(h, arguments), x = [x.x - A[0], x.y - A[1]]) : x = [0, 0], M({
              type: "dragstart"
            });
            function C() {
              var S = a(v, m), R, L;
              S && (R = S[0] - A[0], L = S[1] - A[1], g |= R | L, A = S, M({
                type: "drag",
                x: S[0] + x[0],
                y: S[1] + x[1],
                dx: R,
                dy: L
              }));
            }
            function k() {
              a(v, m) && (_.on(c + y, null).on(f + y, null), b(g), M({
                type: "dragend"
              }));
            }
          };
        }
        return i.origin = function(u) {
          return arguments.length ? (e = u, i) : e;
        }, l.rebind(i, t, "on");
      };
      function Ds() {
        return l.event.changedTouches[0].identifier;
      }
      l.touches = function(t, e) {
        return arguments.length < 2 && (e = re().touches), e ? E(e).map(function(n) {
          var r = di(t, n);
          return r.identifier = n.identifier, r;
        }) : [];
      };
      var G = 1e-6, or = G * G, dt = Math.PI, ie = 2 * dt, Os = ie - G, Lt = dt / 2, ht = dt / 180, Rt = 180 / dt;
      function Vo(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function pi(t, e, n) {
        return (e[0] - t[0]) * (n[1] - t[1]) - (e[1] - t[1]) * (n[0] - t[0]);
      }
      function Go(t) {
        return t > 1 ? 0 : t < -1 ? dt : Math.acos(t);
      }
      function $e(t) {
        return t > 1 ? Lt : t < -1 ? -Lt : Math.asin(t);
      }
      function Fs(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function Yo(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function Is(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function Xo(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var In = Math.SQRT2, gi = 2, Wo = 4;
      l.interpolateZoom = function(t, e) {
        var n = t[0], r = t[1], i = t[2], o = e[0], u = e[1], a = e[2], s = o - n, c = u - r, f = s * s + c * c, h, p;
        if (f < or)
          p = Math.log(a / i) / In, h = function(x) {
            return [n + x * s, r + x * c, i * Math.exp(In * x * p)];
          };
        else {
          var v = Math.sqrt(f), M = (a * a - i * i + Wo * f) / (2 * i * gi * v), g = (a * a - i * i - Wo * f) / (2 * a * gi * v), m = Math.log(Math.sqrt(M * M + 1) - M), y = Math.log(Math.sqrt(g * g + 1) - g);
          p = (y - m) / In, h = function(x) {
            var _ = x * p, b = Yo(m), A = i / (gi * v) * (b * Is(In * _ + m) - Fs(m));
            return [n + A * s, r + A * c, i * b / Yo(In * _ + m)];
          };
        }
        return h.duration = p * 1e3, h;
      }, l.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, r, i = [960, 500], o = Qo, u = 250, a = 0, s = "mousedown.zoom", c = "mousemove.zoom", f = "mouseup.zoom", h, p = "touchstart.zoom", v, M = Ee(_, "zoomstart", "zoom", "zoomend"), g, m, y, x;
        mi || (mi = "onwheel" in z ? (ar = function() {
          return -l.event.deltaY * (l.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in z ? (ar = function() {
          return l.event.wheelDelta;
        }, "mousewheel") : (ar = function() {
          return -l.event.detail;
        }, "MozMousePixelScroll"));
        function _(T) {
          T.on(s, j).on(mi + ".zoom", P).on("dblclick.zoom", D).on(p, N);
        }
        _.event = function(T) {
          T.each(function() {
            var q = M.of(this, arguments), Z = t;
            an ? l.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, L(q);
            }).tween("zoom:zoom", function() {
              var st = i[0], pt = i[1], St = n ? n[0] : st / 2, Nt = n ? n[1] : pt / 2, Gt = l.interpolateZoom([(St - t.x) / t.k, (Nt - t.y) / t.k, st / t.k], [(St - Z.x) / Z.k, (Nt - Z.y) / Z.k, st / Z.k]);
              return function(Qt) {
                var Yt = Gt(Qt), ee = st / Yt[2];
                this.__chart__ = t = {
                  x: St - Yt[0] * ee,
                  y: Nt - Yt[1] * ee,
                  k: ee
                }, H(q);
              };
            }).each("interrupt.zoom", function() {
              I(q);
            }).each("end.zoom", function() {
              I(q);
            }) : (this.__chart__ = t, L(q), H(q), I(q));
          });
        }, _.translate = function(T) {
          return arguments.length ? (t = {
            x: +T[0],
            y: +T[1],
            k: t.k
          }, R(), _) : [t.x, t.y];
        }, _.scale = function(T) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, C(+T), R(), _) : t.k;
        }, _.scaleExtent = function(T) {
          return arguments.length ? (o = T == null ? Qo : [+T[0], +T[1]], _) : o;
        }, _.center = function(T) {
          return arguments.length ? (r = T && [+T[0], +T[1]], _) : r;
        }, _.size = function(T) {
          return arguments.length ? (i = T && [+T[0], +T[1]], _) : i;
        }, _.duration = function(T) {
          return arguments.length ? (u = +T, _) : u;
        }, _.x = function(T) {
          return arguments.length ? (m = T, g = T.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, _) : m;
        }, _.y = function(T) {
          return arguments.length ? (x = T, y = T.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, _) : x;
        };
        function b(T) {
          return [(T[0] - t.x) / t.k, (T[1] - t.y) / t.k];
        }
        function A(T) {
          return [T[0] * t.k + t.x, T[1] * t.k + t.y];
        }
        function C(T) {
          t.k = Math.max(o[0], Math.min(o[1], T));
        }
        function k(T, q) {
          q = A(q), t.x += T[0] - q[0], t.y += T[1] - q[1];
        }
        function S(T, q, Z, st) {
          T.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, C(Math.pow(2, st)), k(n = q, Z), T = l.select(T), u > 0 && (T = T.transition().duration(u)), T.call(_.event);
        }
        function R() {
          m && m.domain(g.range().map(function(T) {
            return (T - t.x) / t.k;
          }).map(g.invert)), x && x.domain(y.range().map(function(T) {
            return (T - t.y) / t.k;
          }).map(y.invert));
        }
        function L(T) {
          a++ || T({
            type: "zoomstart"
          });
        }
        function H(T) {
          R(), T({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function I(T) {
          --a || (T({
            type: "zoomend"
          }), n = null);
        }
        function j() {
          var T = this, q = M.of(T, arguments), Z = 0, st = l.select(F(T)).on(c, Nt).on(f, Gt), pt = b(l.mouse(T)), St = ir(T);
          Zr.call(T), L(q);
          function Nt() {
            Z = 1, k(l.mouse(T), pt), H(q);
          }
          function Gt() {
            st.on(c, null).on(f, null), St(Z), I(q);
          }
        }
        function N() {
          var T = this, q = M.of(T, arguments), Z = {}, st = 0, pt, St = ".zoom-" + l.event.changedTouches[0].identifier, Nt = "touchmove" + St, Gt = "touchend" + St, Qt = [], Yt = l.select(T), ee = ir(T);
          ne(), L(q), Yt.on(s, null).on(p, ne);
          function Ht() {
            var ve = l.touches(T);
            return pt = t.k, ve.forEach(function($t) {
              $t.identifier in Z && (Z[$t.identifier] = b($t));
            }), ve;
          }
          function ne() {
            var ve = l.event.target;
            l.select(ve).on(Nt, sn).on(Gt, Af), Qt.push(ve);
            for (var $t = l.event.changedTouches, se = 0, Ce = $t.length; se < Ce; ++se)
              Z[$t[se].identifier] = null;
            var le = Ht(), Pn = Date.now();
            if (le.length === 1) {
              if (Pn - v < 500) {
                var ln = le[0];
                S(T, ln, Z[ln.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), Ft();
              }
              v = Pn;
            } else if (le.length > 1) {
              var ln = le[0], Ye = le[1], ei = ln[0] - Ye[0], ss = ln[1] - Ye[1];
              st = ei * ei + ss * ss;
            }
          }
          function sn() {
            var ve = l.touches(T), $t, se, Ce, le;
            Zr.call(T);
            for (var Pn = 0, ln = ve.length; Pn < ln; ++Pn, le = null)
              if (Ce = ve[Pn], le = Z[Ce.identifier]) {
                if (se) break;
                $t = Ce, se = le;
              }
            if (le) {
              var Ye = (Ye = Ce[0] - $t[0]) * Ye + (Ye = Ce[1] - $t[1]) * Ye, ei = st && Math.sqrt(Ye / st);
              $t = [($t[0] + Ce[0]) / 2, ($t[1] + Ce[1]) / 2], se = [(se[0] + le[0]) / 2, (se[1] + le[1]) / 2], C(ei * pt);
            }
            v = null, k($t, se), H(q);
          }
          function Af() {
            if (l.event.touches.length) {
              for (var ve = l.event.changedTouches, $t = 0, se = ve.length; $t < se; ++$t)
                delete Z[ve[$t].identifier];
              for (var Ce in Z)
                return void Ht();
            }
            l.selectAll(Qt).on(St, null), Yt.on(s, j).on(p, N), ee(), I(q);
          }
        }
        function P() {
          var T = M.of(this, arguments);
          h ? clearTimeout(h) : (Zr.call(this), e = b(n = r || l.mouse(this)), L(T)), h = setTimeout(function() {
            h = null, I(T);
          }, 50), Ft(), C(Math.pow(2, ar() * 2e-3) * t.k), k(n, e), H(T);
        }
        function D() {
          var T = l.mouse(this), q = Math.log(t.k) / Math.LN2;
          S(this, T, b(T), l.event.shiftKey ? Math.ceil(q) - 1 : Math.floor(q) + 1);
        }
        return l.rebind(_, M, "on");
      };
      var Qo = [0, 1 / 0], ar, mi;
      l.color = Qe;
      function Qe() {
      }
      Qe.prototype.toString = function() {
        return this.rgb() + "";
      }, l.hsl = xe;
      function xe(t, e, n) {
        return this instanceof xe ? (this.h = +t, this.s = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof xe ? new xe(t.h, t.s, t.l) : ra("" + t, ia, xe) : new xe(t, e, n);
      }
      var vi = xe.prototype = new Qe();
      vi.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new xe(this.h, this.s, this.l / t);
      }, vi.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new xe(this.h, this.s, t * this.l);
      }, vi.rgb = function() {
        return yi(this.h, this.s, this.l);
      };
      function yi(t, e, n) {
        var r, i;
        t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, e = isNaN(e) || e < 0 ? 0 : e > 1 ? 1 : e, n = n < 0 ? 0 : n > 1 ? 1 : n, i = n <= 0.5 ? n * (1 + e) : n + e - n * e, r = 2 * n - i;
        function o(a) {
          return a > 360 ? a -= 360 : a < 0 && (a += 360), a < 60 ? r + (i - r) * a / 60 : a < 180 ? i : a < 240 ? r + (i - r) * (240 - a) / 60 : r;
        }
        function u(a) {
          return Math.round(o(a) * 255);
        }
        return new te(u(t + 120), u(t), u(t - 120));
      }
      l.hcl = he;
      function he(t, e, n) {
        return this instanceof he ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof he ? new he(t.h, t.c, t.l) : t instanceof de ? ea(t.l, t.a, t.b) : ea((t = oa((t = l.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new he(t, e, n);
      }
      var _i = he.prototype = new Qe();
      _i.brighter = function(t) {
        return new he(this.h, this.c, Math.min(100, this.l + ur * (arguments.length ? t : 1)));
      }, _i.darker = function(t) {
        return new he(this.h, this.c, Math.max(0, this.l - ur * (arguments.length ? t : 1)));
      }, _i.rgb = function() {
        return wi(this.h, this.c, this.l).rgb();
      };
      function wi(t, e, n) {
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new de(n, Math.cos(t *= ht) * e, Math.sin(t) * e);
      }
      l.lab = de;
      function de(t, e, n) {
        return this instanceof de ? (this.l = +t, this.a = +e, void (this.b = +n)) : arguments.length < 2 ? t instanceof de ? new de(t.l, t.a, t.b) : t instanceof he ? wi(t.h, t.c, t.l) : oa((t = te(t)).r, t.g, t.b) : new de(t, e, n);
      }
      var ur = 18, Zo = 0.95047, Jo = 1, Ko = 1.08883, bi = de.prototype = new Qe();
      bi.brighter = function(t) {
        return new de(Math.min(100, this.l + ur * (arguments.length ? t : 1)), this.a, this.b);
      }, bi.darker = function(t) {
        return new de(Math.max(0, this.l - ur * (arguments.length ? t : 1)), this.a, this.b);
      }, bi.rgb = function() {
        return ta(this.l, this.a, this.b);
      };
      function ta(t, e, n) {
        var r = (t + 16) / 116, i = r + e / 500, o = r - n / 200;
        return i = Mi(i) * Zo, r = Mi(r) * Jo, o = Mi(o) * Ko, new te(Si(3.2404542 * i - 1.5371385 * r - 0.4985314 * o), Si(-0.969266 * i + 1.8760108 * r + 0.041556 * o), Si(0.0556434 * i - 0.2040259 * r + 1.0572252 * o));
      }
      function ea(t, e, n) {
        return t > 0 ? new he(Math.atan2(n, e) * Rt, Math.sqrt(e * e + n * n), t) : new he(NaN, NaN, t);
      }
      function Mi(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function xi(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function Si(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      l.rgb = te;
      function te(t, e, n) {
        return this instanceof te ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~n)) : arguments.length < 2 ? t instanceof te ? new te(t.r, t.g, t.b) : ra("" + t, te, yi) : new te(t, e, n);
      }
      function na(t) {
        return new te(t >> 16, t >> 8 & 255, t & 255);
      }
      function sr(t) {
        return na(t) + "";
      }
      var lr = te.prototype = new Qe();
      lr.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, n = this.g, r = this.b, i = 30;
        return !e && !n && !r ? new te(i, i, i) : (e && e < i && (e = i), n && n < i && (n = i), r && r < i && (r = i), new te(Math.min(255, e / t), Math.min(255, n / t), Math.min(255, r / t)));
      }, lr.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new te(t * this.r, t * this.g, t * this.b);
      }, lr.hsl = function() {
        return ia(this.r, this.g, this.b);
      }, lr.toString = function() {
        return "#" + wn(this.r) + wn(this.g) + wn(this.b);
      };
      function wn(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function ra(t, e, n) {
        var r = 0, i = 0, o = 0, u, a, s;
        if (u = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), u)
          switch (a = u[2].split(","), u[1]) {
            case "hsl":
              return n(parseFloat(a[0]), parseFloat(a[1]) / 100, parseFloat(a[2]) / 100);
            case "rgb":
              return e(Ci(a[0]), Ci(a[1]), Ci(a[2]));
          }
        return (s = cr.get(t)) ? e(s.r, s.g, s.b) : (t != null && t.charAt(0) === "#" && !isNaN(s = parseInt(t.slice(1), 16)) && (t.length === 4 ? (r = (s & 3840) >> 4, r = r >> 4 | r, i = s & 240, i = i >> 4 | i, o = s & 15, o = o << 4 | o) : t.length === 7 && (r = (s & 16711680) >> 16, i = (s & 65280) >> 8, o = s & 255)), e(r, i, o));
      }
      function ia(t, e, n) {
        var r = Math.min(t /= 255, e /= 255, n /= 255), i = Math.max(t, e, n), o = i - r, u, a, s = (i + r) / 2;
        return o ? (a = s < 0.5 ? o / (i + r) : o / (2 - i - r), t == i ? u = (e - n) / o + (e < n ? 6 : 0) : e == i ? u = (n - t) / o + 2 : u = (t - e) / o + 4, u *= 60) : (u = NaN, a = s > 0 && s < 1 ? 0 : u), new xe(u, a, s);
      }
      function oa(t, e, n) {
        t = ki(t), e = ki(e), n = ki(n);
        var r = xi((0.4124564 * t + 0.3575761 * e + 0.1804375 * n) / Zo), i = xi((0.2126729 * t + 0.7151522 * e + 0.072175 * n) / Jo), o = xi((0.0193339 * t + 0.119192 * e + 0.9503041 * n) / Ko);
        return de(116 * i - 16, 500 * (r - i), 200 * (i - o));
      }
      function ki(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function Ci(t) {
        var e = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(e * 2.55) : e;
      }
      var cr = l.map({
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
      cr.forEach(function(t, e) {
        cr.set(t, na(e));
      });
      function zt(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      l.functor = zt, l.xhr = Ei(Pt);
      function Ei(t) {
        return function(e, n, r) {
          return arguments.length === 2 && typeof n == "function" && (r = n, n = null), fr(e, n, t, r);
        };
      }
      function fr(t, e, n, r) {
        var i = {}, o = l.dispatch("beforesend", "progress", "load", "error"), u = {}, a = new XMLHttpRequest(), s = null;
        this.XDomainRequest && !("withCredentials" in a) && /^(http(s)?:)?\/\//.test(t) && (a = new XDomainRequest()), "onload" in a ? a.onload = a.onerror = c : a.onreadystatechange = function() {
          a.readyState > 3 && c();
        };
        function c() {
          var f = a.status, h;
          if (!f && js(a) || f >= 200 && f < 300 || f === 304) {
            try {
              h = n.call(i, a);
            } catch (p) {
              o.error.call(i, p);
              return;
            }
            o.load.call(i, h);
          } else
            o.error.call(i, a);
        }
        return a.onprogress = function(f) {
          var h = l.event;
          l.event = f;
          try {
            o.progress.call(i, a);
          } finally {
            l.event = h;
          }
        }, i.header = function(f, h) {
          return f = (f + "").toLowerCase(), arguments.length < 2 ? u[f] : (h == null ? delete u[f] : u[f] = h + "", i);
        }, i.mimeType = function(f) {
          return arguments.length ? (e = f == null ? null : f + "", i) : e;
        }, i.responseType = function(f) {
          return arguments.length ? (s = f, i) : s;
        }, i.response = function(f) {
          return n = f, i;
        }, ["get", "post"].forEach(function(f) {
          i[f] = function() {
            return i.send.apply(i, [f].concat(E(arguments)));
          };
        }), i.send = function(f, h, p) {
          if (arguments.length === 2 && typeof h == "function" && (p = h, h = null), a.open(f, t, !0), e != null && !("accept" in u) && (u.accept = e + ",*/*"), a.setRequestHeader) for (var v in u) a.setRequestHeader(v, u[v]);
          return e != null && a.overrideMimeType && a.overrideMimeType(e), s != null && (a.responseType = s), p != null && i.on("error", p).on("load", function(M) {
            p(null, M);
          }), o.beforesend.call(i, a), a.send(h ?? null), i;
        }, i.abort = function() {
          return a.abort(), i;
        }, l.rebind(i, o, "on"), r == null ? i : i.get($s(r));
      }
      function $s(t) {
        return t.length === 1 ? function(e, n) {
          t(e == null ? n : null);
        } : t;
      }
      function js(t) {
        var e = t.responseType;
        return e && e !== "text" ? t.response : t.responseText;
      }
      l.dsv = function(t, e) {
        var n = new RegExp('["' + t + `
]`), r = t.charCodeAt(0);
        function i(c, f, h) {
          arguments.length < 3 && (h = f, f = null);
          var p = fr(c, e, f == null ? o : u(f), h);
          return p.row = function(v) {
            return arguments.length ? p.response((f = v) == null ? o : u(v)) : f;
          }, p;
        }
        function o(c) {
          return i.parse(c.responseText);
        }
        function u(c) {
          return function(f) {
            return i.parse(f.responseText, c);
          };
        }
        i.parse = function(c, f) {
          var h;
          return i.parseRows(c, function(p, v) {
            if (h) return h(p, v - 1);
            var M = new Function("d", "return {" + p.map(function(g, m) {
              return JSON.stringify(g) + ": d[" + m + "]";
            }).join(",") + "}");
            h = f ? function(g, m) {
              return f(M(g), m);
            } : M;
          });
        }, i.parseRows = function(c, f) {
          var h = {}, p = {}, v = [], M = c.length, g = 0, m = 0, y, x;
          function _() {
            if (g >= M) return p;
            if (x) return x = !1, h;
            var A = g;
            if (c.charCodeAt(A) === 34) {
              for (var C = A; C++ < M; )
                if (c.charCodeAt(C) === 34) {
                  if (c.charCodeAt(C + 1) !== 34) break;
                  ++C;
                }
              g = C + 2;
              var k = c.charCodeAt(C + 1);
              return k === 13 ? (x = !0, c.charCodeAt(C + 2) === 10 && ++g) : k === 10 && (x = !0), c.slice(A + 1, C).replace(/""/g, '"');
            }
            for (; g < M; ) {
              var k = c.charCodeAt(g++), S = 1;
              if (k === 10) x = !0;
              else if (k === 13)
                x = !0, c.charCodeAt(g) === 10 && (++g, ++S);
              else if (k !== r) continue;
              return c.slice(A, g - S);
            }
            return c.slice(A);
          }
          for (; (y = _()) !== p; ) {
            for (var b = []; y !== h && y !== p; )
              b.push(y), y = _();
            f && (b = f(b, m++)) == null || v.push(b);
          }
          return v;
        }, i.format = function(c) {
          if (Array.isArray(c[0])) return i.formatRows(c);
          var f = new Fe(), h = [];
          return c.forEach(function(p) {
            for (var v in p)
              f.has(v) || h.push(f.add(v));
          }), [h.map(s).join(t)].concat(c.map(function(p) {
            return h.map(function(v) {
              return s(p[v]);
            }).join(t);
          })).join(`
`);
        }, i.formatRows = function(c) {
          return c.map(a).join(`
`);
        };
        function a(c) {
          return c.map(s).join(t);
        }
        function s(c) {
          return n.test(c) ? '"' + c.replace(/\"/g, '""') + '"' : c;
        }
        return i;
      }, l.csv = l.dsv(",", "text/csv"), l.tsv = l.dsv("	", "text/tab-separated-values");
      var hr, dr, pr, gr, aa = this[lt(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      l.timer = function() {
        mr.apply(this, arguments);
      };
      function mr(t, e, n) {
        var r = arguments.length;
        r < 2 && (e = 0), r < 3 && (n = Date.now());
        var i = n + e, o = {
          c: t,
          t: i,
          n: null
        };
        return dr ? dr.n = o : hr = o, dr = o, pr || (gr = clearTimeout(gr), pr = 1, aa(Ai)), o;
      }
      function Ai() {
        var t = ua(), e = sa() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(gr), gr = setTimeout(Ai, e)), pr = 0) : (pr = 1, aa(Ai));
      }
      l.timer.flush = function() {
        ua(), sa();
      };
      function ua() {
        for (var t = Date.now(), e = hr; e; )
          t >= e.t && e.c(t - e.t) && (e.c = null), e = e.n;
        return t;
      }
      function sa() {
        for (var t, e = hr, n = 1 / 0; e; )
          e.c ? (e.t < n && (n = e.t), e = (t = e).n) : e = t ? t.n = e.n : hr = e.n;
        return dr = t, n;
      }
      function zi(t, e) {
        return e - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      l.round = function(t, e) {
        return e ? Math.round(t * (e = Math.pow(10, e))) / e : Math.round(t);
      };
      var Bs = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Us);
      l.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = l.round(t, zi(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), Bs[8 + n / 3];
      };
      function Us(t, e) {
        var n = Math.pow(10, Y(8 - e) * 3);
        return {
          scale: e > 8 ? function(r) {
            return r / n;
          } : function(r) {
            return r * n;
          },
          symbol: t
        };
      }
      function Hs(t) {
        var e = t.decimal, n = t.thousands, r = t.grouping, i = t.currency, o = r && n ? function(u, a) {
          for (var s = u.length, c = [], f = 0, h = r[0], p = 0; s > 0 && h > 0 && (p + h + 1 > a && (h = Math.max(1, a - p)), c.push(u.substring(s -= h, s + h)), !((p += h + 1) > a)); )
            h = r[f = (f + 1) % r.length];
          return c.reverse().join(n);
        } : Pt;
        return function(u) {
          var a = la.exec(u), s = a[1] || " ", c = a[2] || ">", f = a[3] || "-", h = a[4] || "", p = a[5], v = +a[6], M = a[7], g = a[8], m = a[9], y = 1, x = "", _ = "", b = !1, A = !0;
          switch (g && (g = +g.substring(1)), (p || s === "0" && c === "=") && (p = s = "0", c = "="), m) {
            case "n":
              M = !0, m = "g";
              break;
            case "%":
              y = 100, _ = "%", m = "f";
              break;
            case "p":
              y = 100, _ = "%", m = "r";
              break;
            case "b":
            case "o":
            case "x":
            case "X":
              h === "#" && (x = "0" + m.toLowerCase());
            case "c":
              A = !1;
            case "d":
              b = !0, g = 0;
              break;
            case "s":
              y = -1, m = "r";
              break;
          }
          h === "$" && (x = i[0], _ = i[1]), m == "r" && !g && (m = "g"), g != null && (m == "g" ? g = Math.max(1, Math.min(21, g)) : (m == "e" || m == "f") && (g = Math.max(0, Math.min(20, g)))), m = Vs.get(m) || Gs;
          var C = p && M;
          return function(k) {
            var S = _;
            if (b && k % 1) return "";
            var R = k < 0 || k === 0 && 1 / k < 0 ? (k = -k, "-") : f === "-" ? "" : f;
            if (y < 0) {
              var L = l.formatPrefix(k, g);
              k = L.scale(k), S = L.symbol + _;
            } else
              k *= y;
            k = m(k, g);
            var H = k.lastIndexOf("."), I, j;
            if (H < 0) {
              var N = A ? k.lastIndexOf("e") : -1;
              N < 0 ? (I = k, j = "") : (I = k.substring(0, N), j = k.substring(N));
            } else
              I = k.substring(0, H), j = e + k.substring(H + 1);
            !p && M && (I = o(I, 1 / 0));
            var P = x.length + I.length + j.length + (C ? 0 : R.length), D = P < v ? new Array(P = v - P + 1).join(s) : "";
            return C && (I = o(D + I, D.length ? v - j.length : 1 / 0)), R += x, k = I + j, (c === "<" ? R + k + D : c === ">" ? D + R + k : c === "^" ? D.substring(0, P >>= 1) + R + k + D.substring(P) : R + (C ? k : D + k)) + S;
          };
        };
      }
      var la = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Vs = l.map({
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
          return (t = l.round(t, zi(t, e))).toFixed(Math.max(0, Math.min(20, zi(t * (1 + 1e-15), e))));
        }
      });
      function Gs(t) {
        return t + "";
      }
      var J = l.time = {}, Ut = Date;
      function Re() {
        this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
      }
      Re.prototype = {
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
          Pe.setUTCDate.apply(this._, arguments);
        },
        setDay: function() {
          Pe.setUTCDay.apply(this._, arguments);
        },
        setFullYear: function() {
          Pe.setUTCFullYear.apply(this._, arguments);
        },
        setHours: function() {
          Pe.setUTCHours.apply(this._, arguments);
        },
        setMilliseconds: function() {
          Pe.setUTCMilliseconds.apply(this._, arguments);
        },
        setMinutes: function() {
          Pe.setUTCMinutes.apply(this._, arguments);
        },
        setMonth: function() {
          Pe.setUTCMonth.apply(this._, arguments);
        },
        setSeconds: function() {
          Pe.setUTCSeconds.apply(this._, arguments);
        },
        setTime: function() {
          Pe.setTime.apply(this._, arguments);
        }
      };
      var Pe = Date.prototype;
      function Ze(t, e, n) {
        function r(c) {
          var f = t(c), h = o(f, 1);
          return c - f < h - c ? f : h;
        }
        function i(c) {
          return e(c = t(new Ut(c - 1)), 1), c;
        }
        function o(c, f) {
          return e(c = new Ut(+c), f), c;
        }
        function u(c, f, h) {
          var p = i(c), v = [];
          if (h > 1)
            for (; p < f; )
              n(p) % h || v.push(/* @__PURE__ */ new Date(+p)), e(p, 1);
          else
            for (; p < f; ) v.push(/* @__PURE__ */ new Date(+p)), e(p, 1);
          return v;
        }
        function a(c, f, h) {
          try {
            Ut = Re;
            var p = new Re();
            return p._ = c, u(p, f, h);
          } finally {
            Ut = Date;
          }
        }
        t.floor = t, t.round = r, t.ceil = i, t.offset = o, t.range = u;
        var s = t.utc = vr(t);
        return s.floor = s, s.round = vr(r), s.ceil = vr(i), s.offset = vr(o), s.range = a, t;
      }
      function vr(t) {
        return function(e, n) {
          try {
            Ut = Re;
            var r = new Re();
            return r._ = e, t(r, n)._;
          } finally {
            Ut = Date;
          }
        };
      }
      J.year = Ze(function(t) {
        return t = J.day(t), t.setMonth(0, 1), t;
      }, function(t, e) {
        t.setFullYear(t.getFullYear() + e);
      }, function(t) {
        return t.getFullYear();
      }), J.years = J.year.range, J.years.utc = J.year.utc.range, J.day = Ze(function(t) {
        var e = new Ut(2e3, 0);
        return e.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), e;
      }, function(t, e) {
        t.setDate(t.getDate() + e);
      }, function(t) {
        return t.getDate() - 1;
      }), J.days = J.day.range, J.days.utc = J.day.utc.range, J.dayOfYear = function(t) {
        var e = J.year(t);
        return Math.floor((t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, e) {
        e = 7 - e;
        var n = J[t] = Ze(function(r) {
          return (r = J.day(r)).setDate(r.getDate() - (r.getDay() + e) % 7), r;
        }, function(r, i) {
          r.setDate(r.getDate() + Math.floor(i) * 7);
        }, function(r) {
          var i = J.year(r).getDay();
          return Math.floor((J.dayOfYear(r) + (i + e) % 7) / 7) - (i !== e);
        });
        J[t + "s"] = n.range, J[t + "s"].utc = n.utc.range, J[t + "OfYear"] = function(r) {
          var i = J.year(r).getDay();
          return Math.floor((J.dayOfYear(r) + (i + e) % 7) / 7);
        };
      }), J.week = J.sunday, J.weeks = J.sunday.range, J.weeks.utc = J.sunday.utc.range, J.weekOfYear = J.sundayOfYear;
      function Ys(t) {
        var e = t.dateTime, n = t.date, r = t.time, i = t.periods, o = t.days, u = t.shortDays, a = t.months, s = t.shortMonths;
        function c(N) {
          var P = N.length;
          function D(T) {
            for (var q = [], Z = -1, st = 0, pt, St, Nt; ++Z < P; )
              N.charCodeAt(Z) === 37 && (q.push(N.slice(st, Z)), (St = ca[pt = N.charAt(++Z)]) != null && (pt = N.charAt(++Z)), (Nt = b[pt]) && (pt = Nt(T, St ?? (pt === "e" ? " " : "0"))), q.push(pt), st = Z + 1);
            return q.push(N.slice(st, Z)), q.join("");
          }
          return D.parse = function(T) {
            var q = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, Z = f(q, N, T, 0);
            if (Z != T.length) return null;
            "p" in q && (q.H = q.H % 12 + q.p * 12);
            var st = q.Z != null && Ut !== Re, pt = new (st ? Re : Ut)();
            return "j" in q ? pt.setFullYear(q.y, 0, q.j) : "W" in q || "U" in q ? ("w" in q || (q.w = "W" in q ? 1 : 0), pt.setFullYear(q.y, 0, 1), pt.setFullYear(q.y, 0, "W" in q ? (q.w + 6) % 7 + q.W * 7 - (pt.getDay() + 5) % 7 : q.w + q.U * 7 - (pt.getDay() + 6) % 7)) : pt.setFullYear(q.y, q.m, q.d), pt.setHours(q.H + (q.Z / 100 | 0), q.M + q.Z % 100, q.S, q.L), st ? pt._ : pt;
          }, D.toString = function() {
            return N;
          }, D;
        }
        function f(N, P, D, T) {
          for (var q, Z, st, pt = 0, St = P.length, Nt = D.length; pt < St; ) {
            if (T >= Nt) return -1;
            if (q = P.charCodeAt(pt++), q === 37) {
              if (st = P.charAt(pt++), Z = A[st in ca ? P.charAt(pt++) : st], !Z || (T = Z(N, D, T)) < 0) return -1;
            } else if (q != D.charCodeAt(T++))
              return -1;
          }
          return T;
        }
        c.utc = function(N) {
          var P = c(N);
          function D(T) {
            try {
              Ut = Re;
              var q = new Ut();
              return q._ = T, P(q);
            } finally {
              Ut = Date;
            }
          }
          return D.parse = function(T) {
            try {
              Ut = Re;
              var q = P.parse(T);
              return q && q._;
            } finally {
              Ut = Date;
            }
          }, D.toString = P.toString, D;
        }, c.multi = c.utc.multi = sl;
        var h = l.map(), p = yr(o), v = _r(o), M = yr(u), g = _r(u), m = yr(a), y = _r(a), x = yr(s), _ = _r(s);
        i.forEach(function(N, P) {
          h.set(N.toLowerCase(), P);
        });
        var b = {
          a: function(N) {
            return u[N.getDay()];
          },
          A: function(N) {
            return o[N.getDay()];
          },
          b: function(N) {
            return s[N.getMonth()];
          },
          B: function(N) {
            return a[N.getMonth()];
          },
          c: c(e),
          d: function(N, P) {
            return Wt(N.getDate(), P, 2);
          },
          e: function(N, P) {
            return Wt(N.getDate(), P, 2);
          },
          H: function(N, P) {
            return Wt(N.getHours(), P, 2);
          },
          I: function(N, P) {
            return Wt(N.getHours() % 12 || 12, P, 2);
          },
          j: function(N, P) {
            return Wt(1 + J.dayOfYear(N), P, 3);
          },
          L: function(N, P) {
            return Wt(N.getMilliseconds(), P, 3);
          },
          m: function(N, P) {
            return Wt(N.getMonth() + 1, P, 2);
          },
          M: function(N, P) {
            return Wt(N.getMinutes(), P, 2);
          },
          p: function(N) {
            return i[+(N.getHours() >= 12)];
          },
          S: function(N, P) {
            return Wt(N.getSeconds(), P, 2);
          },
          U: function(N, P) {
            return Wt(J.sundayOfYear(N), P, 2);
          },
          w: function(N) {
            return N.getDay();
          },
          W: function(N, P) {
            return Wt(J.mondayOfYear(N), P, 2);
          },
          x: c(n),
          X: c(r),
          y: function(N, P) {
            return Wt(N.getFullYear() % 100, P, 2);
          },
          Y: function(N, P) {
            return Wt(N.getFullYear() % 1e4, P, 4);
          },
          Z: al,
          "%": function() {
            return "%";
          }
        }, A = {
          a: C,
          A: k,
          b: S,
          B: R,
          c: L,
          d: ha,
          e: ha,
          H: da,
          I: da,
          j: nl,
          L: ol,
          m: el,
          M: rl,
          p: j,
          S: il,
          U: Ws,
          w: Xs,
          W: Qs,
          x: H,
          X: I,
          y: Js,
          Y: Zs,
          Z: Ks,
          "%": ul
        };
        function C(N, P, D) {
          M.lastIndex = 0;
          var T = M.exec(P.slice(D));
          return T ? (N.w = g.get(T[0].toLowerCase()), D + T[0].length) : -1;
        }
        function k(N, P, D) {
          p.lastIndex = 0;
          var T = p.exec(P.slice(D));
          return T ? (N.w = v.get(T[0].toLowerCase()), D + T[0].length) : -1;
        }
        function S(N, P, D) {
          x.lastIndex = 0;
          var T = x.exec(P.slice(D));
          return T ? (N.m = _.get(T[0].toLowerCase()), D + T[0].length) : -1;
        }
        function R(N, P, D) {
          m.lastIndex = 0;
          var T = m.exec(P.slice(D));
          return T ? (N.m = y.get(T[0].toLowerCase()), D + T[0].length) : -1;
        }
        function L(N, P, D) {
          return f(N, b.c.toString(), P, D);
        }
        function H(N, P, D) {
          return f(N, b.x.toString(), P, D);
        }
        function I(N, P, D) {
          return f(N, b.X.toString(), P, D);
        }
        function j(N, P, D) {
          var T = h.get(P.slice(D, D += 2).toLowerCase());
          return T == null ? -1 : (N.p = T, D);
        }
        return c;
      }
      var ca = {
        "-": "",
        _: " ",
        0: "0"
      }, qt = /^\s*\d+/, fa = /^%/;
      function Wt(t, e, n) {
        var r = t < 0 ? "-" : "", i = (r ? -t : t) + "", o = i.length;
        return r + (o < n ? new Array(n - o + 1).join(e) + i : i);
      }
      function yr(t) {
        return new RegExp("^(?:" + t.map(l.requote).join("|") + ")", "i");
      }
      function _r(t) {
        for (var e = new At(), n = -1, r = t.length; ++n < r; ) e.set(t[n].toLowerCase(), n);
        return e;
      }
      function Xs(t, e, n) {
        qt.lastIndex = 0;
        var r = qt.exec(e.slice(n, n + 1));
        return r ? (t.w = +r[0], n + r[0].length) : -1;
      }
      function Ws(t, e, n) {
        qt.lastIndex = 0;
        var r = qt.exec(e.slice(n));
        return r ? (t.U = +r[0], n + r[0].length) : -1;
      }
      function Qs(t, e, n) {
        qt.lastIndex = 0;
        var r = qt.exec(e.slice(n));
        return r ? (t.W = +r[0], n + r[0].length) : -1;
      }
      function Zs(t, e, n) {
        qt.lastIndex = 0;
        var r = qt.exec(e.slice(n, n + 4));
        return r ? (t.y = +r[0], n + r[0].length) : -1;
      }
      function Js(t, e, n) {
        qt.lastIndex = 0;
        var r = qt.exec(e.slice(n, n + 2));
        return r ? (t.y = tl(+r[0]), n + r[0].length) : -1;
      }
      function Ks(t, e, n) {
        return /^[+-]\d{4}$/.test(e = e.slice(n, n + 5)) ? (t.Z = -e, n + 5) : -1;
      }
      function tl(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function el(t, e, n) {
        qt.lastIndex = 0;
        var r = qt.exec(e.slice(n, n + 2));
        return r ? (t.m = r[0] - 1, n + r[0].length) : -1;
      }
      function ha(t, e, n) {
        qt.lastIndex = 0;
        var r = qt.exec(e.slice(n, n + 2));
        return r ? (t.d = +r[0], n + r[0].length) : -1;
      }
      function nl(t, e, n) {
        qt.lastIndex = 0;
        var r = qt.exec(e.slice(n, n + 3));
        return r ? (t.j = +r[0], n + r[0].length) : -1;
      }
      function da(t, e, n) {
        qt.lastIndex = 0;
        var r = qt.exec(e.slice(n, n + 2));
        return r ? (t.H = +r[0], n + r[0].length) : -1;
      }
      function rl(t, e, n) {
        qt.lastIndex = 0;
        var r = qt.exec(e.slice(n, n + 2));
        return r ? (t.M = +r[0], n + r[0].length) : -1;
      }
      function il(t, e, n) {
        qt.lastIndex = 0;
        var r = qt.exec(e.slice(n, n + 2));
        return r ? (t.S = +r[0], n + r[0].length) : -1;
      }
      function ol(t, e, n) {
        qt.lastIndex = 0;
        var r = qt.exec(e.slice(n, n + 3));
        return r ? (t.L = +r[0], n + r[0].length) : -1;
      }
      function al(t) {
        var e = t.getTimezoneOffset(), n = e > 0 ? "-" : "+", r = Y(e) / 60 | 0, i = Y(e) % 60;
        return n + Wt(r, "0", 2) + Wt(i, "0", 2);
      }
      function ul(t, e, n) {
        fa.lastIndex = 0;
        var r = fa.exec(e.slice(n, n + 1));
        return r ? n + r[0].length : -1;
      }
      function sl(t) {
        for (var e = t.length, n = -1; ++n < e; ) t[n][0] = this(t[n][0]);
        return function(r) {
          for (var i = 0, o = t[i]; !o[1](r); ) o = t[++i];
          return o[0](r);
        };
      }
      l.locale = function(t) {
        return {
          numberFormat: Hs(t),
          timeFormat: Ys(t)
        };
      };
      var pa = l.locale({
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
      l.format = pa.numberFormat, l.geo = {};
      function Ni() {
      }
      Ni.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          ga(t, this.t, wr), ga(wr.s, this.s, this), this.s ? this.t += wr.t : this.s = wr.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var wr = new Ni();
      function ga(t, e, n) {
        var r = n.s = t + e, i = r - t, o = r - i;
        n.t = t - o + (e - i);
      }
      l.geo.stream = function(t, e) {
        t && ma.hasOwnProperty(t.type) ? ma[t.type](t, e) : br(t, e);
      };
      function br(t, e) {
        t && va.hasOwnProperty(t.type) && va[t.type](t, e);
      }
      var ma = {
        Feature: function(t, e) {
          br(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var n = t.features, r = -1, i = n.length; ++r < i; ) br(n[r].geometry, e);
        }
      }, va = {
        Sphere: function(t, e) {
          e.sphere();
        },
        Point: function(t, e) {
          t = t.coordinates, e.point(t[0], t[1], t[2]);
        },
        MultiPoint: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) t = n[r], e.point(t[0], t[1], t[2]);
        },
        LineString: function(t, e) {
          Ti(t.coordinates, e, 0);
        },
        MultiLineString: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) Ti(n[r], e, 0);
        },
        Polygon: function(t, e) {
          ya(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) ya(n[r], e);
        },
        GeometryCollection: function(t, e) {
          for (var n = t.geometries, r = -1, i = n.length; ++r < i; ) br(n[r], e);
        }
      };
      function Ti(t, e, n) {
        var r = -1, i = t.length - n, o;
        for (e.lineStart(); ++r < i; ) o = t[r], e.point(o[0], o[1], o[2]);
        e.lineEnd();
      }
      function ya(t, e) {
        var n = -1, r = t.length;
        for (e.polygonStart(); ++n < r; ) Ti(t[n], e, 1);
        e.polygonEnd();
      }
      l.geo.area = function(t) {
        return Mr = 0, l.geo.stream(t, oe), Mr;
      };
      var Mr, Je = new Ni(), oe = {
        sphere: function() {
          Mr += 4 * dt;
        },
        point: ft,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: function() {
          Je.reset(), oe.lineStart = ll;
        },
        polygonEnd: function() {
          var t = 2 * Je;
          Mr += t < 0 ? 4 * dt + t : t, oe.lineStart = oe.lineEnd = oe.point = ft;
        }
      };
      function ll() {
        var t, e, n, r, i;
        oe.point = function(u, a) {
          oe.point = o, n = (t = u) * ht, r = Math.cos(a = (e = a) * ht / 2 + dt / 4), i = Math.sin(a);
        };
        function o(u, a) {
          u *= ht, a = a * ht / 2 + dt / 4;
          var s = u - n, c = s >= 0 ? 1 : -1, f = c * s, h = Math.cos(a), p = Math.sin(a), v = i * p, M = r * h + v * Math.cos(f), g = v * c * Math.sin(f);
          Je.add(Math.atan2(g, M)), n = u, r = h, i = p;
        }
        oe.lineEnd = function() {
          o(t, e);
        };
      }
      function Ke(t) {
        var e = t[0], n = t[1], r = Math.cos(n);
        return [r * Math.cos(e), r * Math.sin(e), Math.sin(n)];
      }
      function xr(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
      }
      function bn(t, e) {
        return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
      }
      function Ri(t, e) {
        t[0] += e[0], t[1] += e[1], t[2] += e[2];
      }
      function Sr(t, e) {
        return [t[0] * e, t[1] * e, t[2] * e];
      }
      function kr(t) {
        var e = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= e, t[1] /= e, t[2] /= e;
      }
      function Cr(t) {
        return [Math.atan2(t[1], t[0]), $e(t[2])];
      }
      function Er(t, e) {
        return Y(t[0] - e[0]) < G && Y(t[1] - e[1]) < G;
      }
      l.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, n, r, i, o, u, a, s, c, f, h = {
          point: p,
          lineStart: M,
          lineEnd: g,
          polygonStart: function() {
            h.point = m, h.lineStart = y, h.lineEnd = x, s = 0, oe.polygonStart();
          },
          polygonEnd: function() {
            oe.polygonEnd(), h.point = p, h.lineStart = M, h.lineEnd = g, Je < 0 ? (t = -(n = 180), e = -(r = 90)) : s > G ? r = 90 : s < -G && (e = -90), f[0] = t, f[1] = n;
          }
        };
        function p(C, k) {
          c.push(f = [t = C, n = C]), k < e && (e = k), k > r && (r = k);
        }
        function v(C, k) {
          var S = Ke([C * ht, k * ht]);
          if (a) {
            var R = bn(a, S), L = [R[1], -R[0], 0], H = bn(L, R);
            kr(H), H = Cr(H);
            var I = C - i, j = I > 0 ? 1 : -1, N = H[0] * Rt * j, P = Y(I) > 180;
            if (P ^ (j * i < N && N < j * C)) {
              var D = H[1] * Rt;
              D > r && (r = D);
            } else if (N = (N + 360) % 360 - 180, P ^ (j * i < N && N < j * C)) {
              var D = -H[1] * Rt;
              D < e && (e = D);
            } else
              k < e && (e = k), k > r && (r = k);
            P ? C < i ? _(t, C) > _(t, n) && (n = C) : _(C, n) > _(t, n) && (t = C) : n >= t ? (C < t && (t = C), C > n && (n = C)) : C > i ? _(t, C) > _(t, n) && (n = C) : _(C, n) > _(t, n) && (t = C);
          } else
            p(C, k);
          a = S, i = C;
        }
        function M() {
          h.point = v;
        }
        function g() {
          f[0] = t, f[1] = n, h.point = p, a = null;
        }
        function m(C, k) {
          if (a) {
            var S = C - i;
            s += Y(S) > 180 ? S + (S > 0 ? 360 : -360) : S;
          } else o = C, u = k;
          oe.point(C, k), v(C, k);
        }
        function y() {
          oe.lineStart();
        }
        function x() {
          m(o, u), oe.lineEnd(), Y(s) > G && (t = -(n = 180)), f[0] = t, f[1] = n, a = null;
        }
        function _(C, k) {
          return (k -= C) < 0 ? k + 360 : k;
        }
        function b(C, k) {
          return C[0] - k[0];
        }
        function A(C, k) {
          return k[0] <= k[1] ? k[0] <= C && C <= k[1] : C < k[0] || k[1] < C;
        }
        return function(C) {
          r = n = -(t = e = 1 / 0), c = [], l.geo.stream(C, h);
          var k = c.length;
          if (k) {
            c.sort(b);
            for (var S = 1, R = c[0], L, H = [R]; S < k; ++S)
              L = c[S], A(L[0], R) || A(L[1], R) ? (_(R[0], L[1]) > _(R[0], R[1]) && (R[1] = L[1]), _(L[0], R[1]) > _(R[0], R[1]) && (R[0] = L[0])) : H.push(R = L);
            for (var I = -1 / 0, j, k = H.length - 1, S = 0, R = H[k], L; S <= k; R = L, ++S)
              L = H[S], (j = _(R[1], L[0])) > I && (I = j, t = L[0], n = R[1]);
          }
          return c = f = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, r]];
        };
      })(), l.geo.centroid = function(t) {
        $n = Ar = tn = en = Le = je = Be = Se = Mn = xn = Ue = 0, l.geo.stream(t, pe);
        var e = Mn, n = xn, r = Ue, i = e * e + n * n + r * r;
        return i < or && (e = je, n = Be, r = Se, Ar < G && (e = tn, n = en, r = Le), i = e * e + n * n + r * r, i < or) ? [NaN, NaN] : [Math.atan2(n, e) * Rt, $e(r / Math.sqrt(i)) * Rt];
      };
      var $n, Ar, tn, en, Le, je, Be, Se, Mn, xn, Ue, pe = {
        sphere: ft,
        point: Pi,
        lineStart: _a,
        lineEnd: wa,
        polygonStart: function() {
          pe.lineStart = cl;
        },
        polygonEnd: function() {
          pe.lineStart = _a;
        }
      };
      function Pi(t, e) {
        t *= ht;
        var n = Math.cos(e *= ht);
        jn(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function jn(t, e, n) {
        ++$n, tn += (t - tn) / $n, en += (e - en) / $n, Le += (n - Le) / $n;
      }
      function _a() {
        var t, e, n;
        pe.point = function(i, o) {
          i *= ht;
          var u = Math.cos(o *= ht);
          t = u * Math.cos(i), e = u * Math.sin(i), n = Math.sin(o), pe.point = r, jn(t, e, n);
        };
        function r(i, o) {
          i *= ht;
          var u = Math.cos(o *= ht), a = u * Math.cos(i), s = u * Math.sin(i), c = Math.sin(o), f = Math.atan2(Math.sqrt((f = e * c - n * s) * f + (f = n * a - t * c) * f + (f = t * s - e * a) * f), t * a + e * s + n * c);
          Ar += f, je += f * (t + (t = a)), Be += f * (e + (e = s)), Se += f * (n + (n = c)), jn(t, e, n);
        }
      }
      function wa() {
        pe.point = Pi;
      }
      function cl() {
        var t, e, n, r, i;
        pe.point = function(u, a) {
          t = u, e = a, pe.point = o, u *= ht;
          var s = Math.cos(a *= ht);
          n = s * Math.cos(u), r = s * Math.sin(u), i = Math.sin(a), jn(n, r, i);
        }, pe.lineEnd = function() {
          o(t, e), pe.lineEnd = wa, pe.point = Pi;
        };
        function o(u, a) {
          u *= ht;
          var s = Math.cos(a *= ht), c = s * Math.cos(u), f = s * Math.sin(u), h = Math.sin(a), p = r * h - i * f, v = i * c - n * h, M = n * f - r * c, g = Math.sqrt(p * p + v * v + M * M), m = n * c + r * f + i * h, y = g && -Go(m) / g, x = Math.atan2(g, m);
          Mn += y * p, xn += y * v, Ue += y * M, Ar += x, je += x * (n + (n = c)), Be += x * (r + (r = f)), Se += x * (i + (i = h)), jn(n, r, i);
        }
      }
      function ba(t, e) {
        function n(r, i) {
          return r = t(r, i), e(r[0], r[1]);
        }
        return t.invert && e.invert && (n.invert = function(r, i) {
          return r = e.invert(r, i), r && t.invert(r[0], r[1]);
        }), n;
      }
      function Bn() {
        return !0;
      }
      function Ma(t, e, n, r, i) {
        var o = [], u = [];
        if (t.forEach(function(g) {
          if (!((m = g.length - 1) <= 0)) {
            var m, y = g[0], x = g[m];
            if (Er(y, x)) {
              i.lineStart();
              for (var _ = 0; _ < m; ++_) i.point((y = g[_])[0], y[1]);
              i.lineEnd();
              return;
            }
            var b = new zr(y, g, null, !0), A = new zr(y, null, b, !1);
            b.o = A, o.push(b), u.push(A), b = new zr(x, g, null, !1), A = new zr(x, null, b, !0), b.o = A, o.push(b), u.push(A);
          }
        }), u.sort(e), xa(o), xa(u), !!o.length) {
          for (var a = 0, s = n, c = u.length; a < c; ++a)
            u[a].e = s = !s;
          for (var f = o[0], h, p; ; ) {
            for (var v = f, M = !0; v.v; ) if ((v = v.n) === f) return;
            h = v.z, i.lineStart();
            do {
              if (v.v = v.o.v = !0, v.e) {
                if (M)
                  for (var a = 0, c = h.length; a < c; ++a) i.point((p = h[a])[0], p[1]);
                else
                  r(v.x, v.n.x, 1, i);
                v = v.n;
              } else {
                if (M) {
                  h = v.p.z;
                  for (var a = h.length - 1; a >= 0; --a) i.point((p = h[a])[0], p[1]);
                } else
                  r(v.x, v.p.x, -1, i);
                v = v.p;
              }
              v = v.o, h = v.z, M = !M;
            } while (!v.v);
            i.lineEnd();
          }
        }
      }
      function xa(t) {
        if (e = t.length) {
          for (var e, n = 0, r = t[0], i; ++n < e; )
            r.n = i = t[n], i.p = r, r = i;
          r.n = i = t[0], i.p = r;
        }
      }
      function zr(t, e, n, r) {
        this.x = t, this.z = e, this.o = n, this.e = r, this.v = !1, this.n = this.p = null;
      }
      function Sa(t, e, n, r) {
        return function(i, o) {
          var u = e(o), a = i.invert(r[0], r[1]), s = {
            point: c,
            lineStart: h,
            lineEnd: p,
            polygonStart: function() {
              s.point = _, s.lineStart = b, s.lineEnd = A, v = [], y = [];
            },
            polygonEnd: function() {
              s.point = c, s.lineStart = h, s.lineEnd = p, v = l.merge(v);
              var C = ml(a, y);
              v.length ? (m || (o.polygonStart(), m = !0), Ma(v, hl, C, n, o)) : C && (m || (o.polygonStart(), m = !0), o.lineStart(), n(null, null, 1, o), o.lineEnd()), m && (o.polygonEnd(), m = !1), v = y = null;
            },
            sphere: function() {
              o.polygonStart(), o.lineStart(), n(null, null, 1, o), o.lineEnd(), o.polygonEnd();
            }
          };
          function c(C, k) {
            var S = i(C, k);
            t(C = S[0], k = S[1]) && o.point(C, k);
          }
          function f(C, k) {
            var S = i(C, k);
            u.point(S[0], S[1]);
          }
          function h() {
            s.point = f, u.lineStart();
          }
          function p() {
            s.point = c, u.lineEnd();
          }
          var v, M = ka(), g = e(M), m = !1, y, x;
          function _(C, k) {
            x.push([C, k]);
            var S = i(C, k);
            g.point(S[0], S[1]);
          }
          function b() {
            g.lineStart(), x = [];
          }
          function A() {
            _(x[0][0], x[0][1]), g.lineEnd();
            var C = g.clean(), k = M.buffer(), S, R = k.length;
            if (x.pop(), y.push(x), x = null, !!R) {
              if (C & 1) {
                S = k[0];
                var R = S.length - 1, L = -1, H;
                if (R > 0) {
                  for (m || (o.polygonStart(), m = !0), o.lineStart(); ++L < R; ) o.point((H = S[L])[0], H[1]);
                  o.lineEnd();
                }
                return;
              }
              R > 1 && C & 2 && k.push(k.pop().concat(k.shift())), v.push(k.filter(fl));
            }
          }
          return s;
        };
      }
      function fl(t) {
        return t.length > 1;
      }
      function ka() {
        var t = [], e;
        return {
          lineStart: function() {
            t.push(e = []);
          },
          point: function(n, r) {
            e.push([n, r]);
          },
          lineEnd: ft,
          buffer: function() {
            var n = t;
            return t = [], e = null, n;
          },
          rejoin: function() {
            t.length > 1 && t.push(t.pop().concat(t.shift()));
          }
        };
      }
      function hl(t, e) {
        return ((t = t.x)[0] < 0 ? t[1] - Lt - G : Lt - t[1]) - ((e = e.x)[0] < 0 ? e[1] - Lt - G : Lt - e[1]);
      }
      var Ca = Sa(Bn, dl, gl, [-dt, -dt / 2]);
      function dl(t) {
        var e = NaN, n = NaN, r = NaN, i;
        return {
          lineStart: function() {
            t.lineStart(), i = 1;
          },
          point: function(o, u) {
            var a = o > 0 ? dt : -dt, s = Y(o - e);
            Y(s - dt) < G ? (t.point(e, n = (n + u) / 2 > 0 ? Lt : -Lt), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), t.point(o, n), i = 0) : r !== a && s >= dt && (Y(e - r) < G && (e -= r * G), Y(o - a) < G && (o -= a * G), n = pl(e, n, o, u), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), i = 0), t.point(e = o, n = u), r = a;
          },
          lineEnd: function() {
            t.lineEnd(), e = n = NaN;
          },
          clean: function() {
            return 2 - i;
          }
        };
      }
      function pl(t, e, n, r) {
        var i, o, u = Math.sin(t - n);
        return Y(u) > G ? Math.atan((Math.sin(e) * (o = Math.cos(r)) * Math.sin(n) - Math.sin(r) * (i = Math.cos(e)) * Math.sin(t)) / (i * o * u)) : (e + r) / 2;
      }
      function gl(t, e, n, r) {
        var i;
        if (t == null)
          i = n * Lt, r.point(-dt, i), r.point(0, i), r.point(dt, i), r.point(dt, 0), r.point(dt, -i), r.point(0, -i), r.point(-dt, -i), r.point(-dt, 0), r.point(-dt, i);
        else if (Y(t[0] - e[0]) > G) {
          var o = t[0] < e[0] ? dt : -dt;
          i = n * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
        } else
          r.point(e[0], e[1]);
      }
      function ml(t, e) {
        var n = t[0], r = t[1], i = [Math.sin(n), -Math.cos(n), 0], o = 0, u = 0;
        Je.reset();
        for (var a = 0, s = e.length; a < s; ++a) {
          var c = e[a], f = c.length;
          if (f)
            for (var h = c[0], p = h[0], v = h[1] / 2 + dt / 4, M = Math.sin(v), g = Math.cos(v), m = 1; ; ) {
              m === f && (m = 0), t = c[m];
              var y = t[0], x = t[1] / 2 + dt / 4, _ = Math.sin(x), b = Math.cos(x), A = y - p, C = A >= 0 ? 1 : -1, k = C * A, S = k > dt, R = M * _;
              if (Je.add(Math.atan2(R * C * Math.sin(k), g * b + R * Math.cos(k))), o += S ? A + C * ie : A, S ^ p >= n ^ y >= n) {
                var L = bn(Ke(h), Ke(t));
                kr(L);
                var H = bn(i, L);
                kr(H);
                var I = (S ^ A >= 0 ? -1 : 1) * $e(H[2]);
                (r > I || r === I && (L[0] || L[1])) && (u += S ^ A >= 0 ? 1 : -1);
              }
              if (!m++) break;
              p = y, M = _, g = b, h = t;
            }
        }
        return (o < -G || o < G && Je < -G) ^ u & 1;
      }
      function vl(t) {
        var e = Math.cos(t), n = e > 0, r = Y(e) > G, i = Ii(t, 6 * ht);
        return Sa(o, u, i, n ? [0, -t] : [-dt, t - dt]);
        function o(c, f) {
          return Math.cos(c) * Math.cos(f) > e;
        }
        function u(c) {
          var f, h, p, v, M;
          return {
            lineStart: function() {
              v = p = !1, M = 1;
            },
            point: function(g, m) {
              var y = [g, m], x, _ = o(g, m), b = n ? _ ? 0 : s(g, m) : _ ? s(g + (g < 0 ? dt : -dt), m) : 0;
              if (!f && (v = p = _) && c.lineStart(), _ !== p && (x = a(f, y), (Er(f, x) || Er(y, x)) && (y[0] += G, y[1] += G, _ = o(y[0], y[1]))), _ !== p)
                M = 0, _ ? (c.lineStart(), x = a(y, f), c.point(x[0], x[1])) : (x = a(f, y), c.point(x[0], x[1]), c.lineEnd()), f = x;
              else if (r && f && n ^ _) {
                var A;
                !(b & h) && (A = a(y, f, !0)) && (M = 0, n ? (c.lineStart(), c.point(A[0][0], A[0][1]), c.point(A[1][0], A[1][1]), c.lineEnd()) : (c.point(A[1][0], A[1][1]), c.lineEnd(), c.lineStart(), c.point(A[0][0], A[0][1])));
              }
              _ && (!f || !Er(f, y)) && c.point(y[0], y[1]), f = y, p = _, h = b;
            },
            lineEnd: function() {
              p && c.lineEnd(), f = null;
            },
            clean: function() {
              return M | (v && p) << 1;
            }
          };
        }
        function a(c, f, h) {
          var p = Ke(c), v = Ke(f), M = [1, 0, 0], g = bn(p, v), m = xr(g, g), y = g[0], x = m - y * y;
          if (!x) return !h && c;
          var _ = e * m / x, b = -e * y / x, A = bn(M, g), C = Sr(M, _), k = Sr(g, b);
          Ri(C, k);
          var S = A, R = xr(C, S), L = xr(S, S), H = R * R - L * (xr(C, C) - 1);
          if (!(H < 0)) {
            var I = Math.sqrt(H), j = Sr(S, (-R - I) / L);
            if (Ri(j, C), j = Cr(j), !h) return j;
            var N = c[0], P = f[0], D = c[1], T = f[1], q;
            P < N && (q = N, N = P, P = q);
            var Z = P - N, st = Y(Z - dt) < G, pt = st || Z < G;
            if (!st && T < D && (q = D, D = T, T = q), pt ? st ? D + T > 0 ^ j[1] < (Y(j[0] - N) < G ? D : T) : D <= j[1] && j[1] <= T : Z > dt ^ (N <= j[0] && j[0] <= P)) {
              var St = Sr(S, (-R + I) / L);
              return Ri(St, C), [j, Cr(St)];
            }
          }
        }
        function s(c, f) {
          var h = n ? t : dt - t, p = 0;
          return c < -h ? p |= 1 : c > h && (p |= 2), f < -h ? p |= 4 : f > h && (p |= 8), p;
        }
      }
      function Ea(t, e, n, r) {
        return function(i) {
          var o = i.a, u = i.b, a = o.x, s = o.y, c = u.x, f = u.y, h = 0, p = 1, v = c - a, M = f - s, g;
          if (g = t - a, !(!v && g > 0)) {
            if (g /= v, v < 0) {
              if (g < h) return;
              g < p && (p = g);
            } else if (v > 0) {
              if (g > p) return;
              g > h && (h = g);
            }
            if (g = n - a, !(!v && g < 0)) {
              if (g /= v, v < 0) {
                if (g > p) return;
                g > h && (h = g);
              } else if (v > 0) {
                if (g < h) return;
                g < p && (p = g);
              }
              if (g = e - s, !(!M && g > 0)) {
                if (g /= M, M < 0) {
                  if (g < h) return;
                  g < p && (p = g);
                } else if (M > 0) {
                  if (g > p) return;
                  g > h && (h = g);
                }
                if (g = r - s, !(!M && g < 0)) {
                  if (g /= M, M < 0) {
                    if (g > p) return;
                    g > h && (h = g);
                  } else if (M > 0) {
                    if (g < h) return;
                    g < p && (p = g);
                  }
                  return h > 0 && (i.a = {
                    x: a + h * v,
                    y: s + h * M
                  }), p < 1 && (i.b = {
                    x: a + p * v,
                    y: s + p * M
                  }), i;
                }
              }
            }
          }
        };
      }
      var Nr = 1e9;
      l.geo.clipExtent = function() {
        var t, e, n, r, i, o, u = {
          stream: function(a) {
            return i && (i.valid = !1), i = o(a), i.valid = !0, i;
          },
          extent: function(a) {
            return arguments.length ? (o = Aa(t = +a[0][0], e = +a[0][1], n = +a[1][0], r = +a[1][1]), i && (i.valid = !1, i = null), u) : [[t, e], [n, r]];
          }
        };
        return u.extent([[0, 0], [960, 500]]);
      };
      function Aa(t, e, n, r) {
        return function(a) {
          var s = a, c = ka(), f = Ea(t, e, n, r), h, p, v, M = {
            point: x,
            lineStart: H,
            lineEnd: I,
            polygonStart: function() {
              a = c, h = [], p = [], L = !0;
            },
            polygonEnd: function() {
              a = s, h = l.merge(h);
              var N = g([t, r]), P = L && N, D = h.length;
              (P || D) && (a.polygonStart(), P && (a.lineStart(), m(null, null, 1, a), a.lineEnd()), D && Ma(h, o, N, m, a), a.polygonEnd()), h = p = v = null;
            }
          };
          function g(N) {
            for (var P = 0, D = p.length, T = N[1], q = 0; q < D; ++q)
              for (var Z = 1, st = p[q], pt = st.length, St = st[0], Nt; Z < pt; ++Z)
                Nt = st[Z], St[1] <= T ? Nt[1] > T && pi(St, Nt, N) > 0 && ++P : Nt[1] <= T && pi(St, Nt, N) < 0 && --P, St = Nt;
            return P !== 0;
          }
          function m(N, P, D, T) {
            var q = 0, Z = 0;
            if (N == null || (q = i(N, D)) !== (Z = i(P, D)) || u(N, P) < 0 ^ D > 0)
              do
                T.point(q === 0 || q === 3 ? t : n, q > 1 ? r : e);
              while ((q = (q + D + 4) % 4) !== Z);
            else
              T.point(P[0], P[1]);
          }
          function y(N, P) {
            return t <= N && N <= n && e <= P && P <= r;
          }
          function x(N, P) {
            y(N, P) && a.point(N, P);
          }
          var _, b, A, C, k, S, R, L;
          function H() {
            M.point = j, p && p.push(v = []), R = !0, S = !1, C = k = NaN;
          }
          function I() {
            h && (j(_, b), A && S && c.rejoin(), h.push(c.buffer())), M.point = x, S && a.lineEnd();
          }
          function j(N, P) {
            N = Math.max(-Nr, Math.min(Nr, N)), P = Math.max(-Nr, Math.min(Nr, P));
            var D = y(N, P);
            if (p && v.push([N, P]), R)
              _ = N, b = P, A = D, R = !1, D && (a.lineStart(), a.point(N, P));
            else if (D && S) a.point(N, P);
            else {
              var T = {
                a: {
                  x: C,
                  y: k
                },
                b: {
                  x: N,
                  y: P
                }
              };
              f(T) ? (S || (a.lineStart(), a.point(T.a.x, T.a.y)), a.point(T.b.x, T.b.y), D || a.lineEnd(), L = !1) : D && (a.lineStart(), a.point(N, P), L = !1);
            }
            C = N, k = P, S = D;
          }
          return M;
        };
        function i(a, s) {
          return Y(a[0] - t) < G ? s > 0 ? 0 : 3 : Y(a[0] - n) < G ? s > 0 ? 2 : 1 : Y(a[1] - e) < G ? s > 0 ? 1 : 0 : s > 0 ? 3 : 2;
        }
        function o(a, s) {
          return u(a.x, s.x);
        }
        function u(a, s) {
          var c = i(a, 1), f = i(s, 1);
          return c !== f ? c - f : c === 0 ? s[1] - a[1] : c === 1 ? a[0] - s[0] : c === 2 ? a[1] - s[1] : s[0] - a[0];
        }
      }
      function Li(t) {
        var e = 0, n = dt / 3, r = Oi(t), i = r(e, n);
        return i.parallels = function(o) {
          return arguments.length ? r(e = o[0] * dt / 180, n = o[1] * dt / 180) : [e / dt * 180, n / dt * 180];
        }, i;
      }
      function za(t, e) {
        var n = Math.sin(t), r = (n + Math.sin(e)) / 2, i = 1 + n * (2 * r - n), o = Math.sqrt(i) / r;
        function u(a, s) {
          var c = Math.sqrt(i - 2 * r * Math.sin(s)) / r;
          return [c * Math.sin(a *= r), o - c * Math.cos(a)];
        }
        return u.invert = function(a, s) {
          var c = o - s;
          return [Math.atan2(a, c) / r, $e((i - (a * a + c * c) * r * r) / (2 * r))];
        }, u;
      }
      (l.geo.conicEqualArea = function() {
        return Li(za);
      }).raw = za, l.geo.albers = function() {
        return l.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
      }, l.geo.albersUsa = function() {
        var t = l.geo.albers(), e = l.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), n = l.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), r, i = {
          point: function(c, f) {
            r = [c, f];
          }
        }, o, u, a;
        function s(c) {
          var f = c[0], h = c[1];
          return r = null, o(f, h), r || (u(f, h), r) || a(f, h), r;
        }
        return s.invert = function(c) {
          var f = t.scale(), h = t.translate(), p = (c[0] - h[0]) / f, v = (c[1] - h[1]) / f;
          return (v >= 0.12 && v < 0.234 && p >= -0.425 && p < -0.214 ? e : v >= 0.166 && v < 0.234 && p >= -0.214 && p < -0.115 ? n : t).invert(c);
        }, s.stream = function(c) {
          var f = t.stream(c), h = e.stream(c), p = n.stream(c);
          return {
            point: function(v, M) {
              f.point(v, M), h.point(v, M), p.point(v, M);
            },
            sphere: function() {
              f.sphere(), h.sphere(), p.sphere();
            },
            lineStart: function() {
              f.lineStart(), h.lineStart(), p.lineStart();
            },
            lineEnd: function() {
              f.lineEnd(), h.lineEnd(), p.lineEnd();
            },
            polygonStart: function() {
              f.polygonStart(), h.polygonStart(), p.polygonStart();
            },
            polygonEnd: function() {
              f.polygonEnd(), h.polygonEnd(), p.polygonEnd();
            }
          };
        }, s.precision = function(c) {
          return arguments.length ? (t.precision(c), e.precision(c), n.precision(c), s) : t.precision();
        }, s.scale = function(c) {
          return arguments.length ? (t.scale(c), e.scale(c * 0.35), n.scale(c), s.translate(t.translate())) : t.scale();
        }, s.translate = function(c) {
          if (!arguments.length) return t.translate();
          var f = t.scale(), h = +c[0], p = +c[1];
          return o = t.translate(c).clipExtent([[h - 0.455 * f, p - 0.238 * f], [h + 0.455 * f, p + 0.238 * f]]).stream(i).point, u = e.translate([h - 0.307 * f, p + 0.201 * f]).clipExtent([[h - 0.425 * f + G, p + 0.12 * f + G], [h - 0.214 * f - G, p + 0.234 * f - G]]).stream(i).point, a = n.translate([h - 0.205 * f, p + 0.212 * f]).clipExtent([[h - 0.214 * f + G, p + 0.166 * f + G], [h - 0.115 * f - G, p + 0.234 * f - G]]).stream(i).point, s;
        }, s.scale(1070);
      };
      var qi, Di, He = {
        point: ft,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: function() {
          Di = 0, He.lineStart = yl;
        },
        polygonEnd: function() {
          He.lineStart = He.lineEnd = He.point = ft, qi += Y(Di / 2);
        }
      };
      function yl() {
        var t, e, n, r;
        He.point = function(o, u) {
          He.point = i, t = n = o, e = r = u;
        };
        function i(o, u) {
          Di += r * o - n * u, n = o, r = u;
        }
        He.lineEnd = function() {
          i(t, e);
        };
      }
      var Tr, Rr, Pr, Lr, _l = {
        point: wl,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: ft,
        polygonEnd: ft
      };
      function wl(t, e) {
        t < Tr && (Tr = t), t > Pr && (Pr = t), e < Rr && (Rr = e), e > Lr && (Lr = e);
      }
      function bl() {
        var t = Na(4.5), e = [], n = {
          point: r,
          lineStart: function() {
            n.point = i;
          },
          lineEnd: u,
          polygonStart: function() {
            n.lineEnd = a;
          },
          polygonEnd: function() {
            n.lineEnd = u, n.point = r;
          },
          pointRadius: function(s) {
            return t = Na(s), n;
          },
          result: function() {
            if (e.length) {
              var s = e.join("");
              return e = [], s;
            }
          }
        };
        function r(s, c) {
          e.push("M", s, ",", c, t);
        }
        function i(s, c) {
          e.push("M", s, ",", c), n.point = o;
        }
        function o(s, c) {
          e.push("L", s, ",", c);
        }
        function u() {
          n.point = r;
        }
        function a() {
          e.push("Z");
        }
        return n;
      }
      function Na(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var ge = {
        point: nn,
        lineStart: Ta,
        lineEnd: Ra,
        polygonStart: function() {
          ge.lineStart = Ml;
        },
        polygonEnd: function() {
          ge.point = nn, ge.lineStart = Ta, ge.lineEnd = Ra;
        }
      };
      function nn(t, e) {
        tn += t, en += e, ++Le;
      }
      function Ta() {
        var t, e;
        ge.point = function(r, i) {
          ge.point = n, nn(t = r, e = i);
        };
        function n(r, i) {
          var o = r - t, u = i - e, a = Math.sqrt(o * o + u * u);
          je += a * (t + r) / 2, Be += a * (e + i) / 2, Se += a, nn(t = r, e = i);
        }
      }
      function Ra() {
        ge.point = nn;
      }
      function Ml() {
        var t, e, n, r;
        ge.point = function(o, u) {
          ge.point = i, nn(t = n = o, e = r = u);
        };
        function i(o, u) {
          var a = o - n, s = u - r, c = Math.sqrt(a * a + s * s);
          je += c * (n + o) / 2, Be += c * (r + u) / 2, Se += c, c = r * o - n * u, Mn += c * (n + o), xn += c * (r + u), Ue += c * 3, nn(n = o, r = u);
        }
        ge.lineEnd = function() {
          i(t, e);
        };
      }
      function xl(t) {
        var e = 4.5, n = {
          point: r,
          lineStart: function() {
            n.point = i;
          },
          lineEnd: u,
          polygonStart: function() {
            n.lineEnd = a;
          },
          polygonEnd: function() {
            n.lineEnd = u, n.point = r;
          },
          pointRadius: function(s) {
            return e = s, n;
          },
          result: ft
        };
        function r(s, c) {
          t.moveTo(s + e, c), t.arc(s, c, e, 0, ie);
        }
        function i(s, c) {
          t.moveTo(s, c), n.point = o;
        }
        function o(s, c) {
          t.lineTo(s, c);
        }
        function u() {
          n.point = r;
        }
        function a() {
          t.closePath();
        }
        return n;
      }
      function Pa(t) {
        var e = 0.5, n = Math.cos(30 * ht), r = 16;
        function i(s) {
          return (r ? u : o)(s);
        }
        function o(s) {
          return qa(s, function(c, f) {
            c = t(c, f), s.point(c[0], c[1]);
          });
        }
        function u(s) {
          var c, f, h, p, v, M, g, m, y, x, _, b, A = {
            point: C,
            lineStart: k,
            lineEnd: R,
            polygonStart: function() {
              s.polygonStart(), A.lineStart = L;
            },
            polygonEnd: function() {
              s.polygonEnd(), A.lineStart = k;
            }
          };
          function C(j, N) {
            j = t(j, N), s.point(j[0], j[1]);
          }
          function k() {
            m = NaN, A.point = S, s.lineStart();
          }
          function S(j, N) {
            var P = Ke([j, N]), D = t(j, N);
            a(m, y, g, x, _, b, m = D[0], y = D[1], g = j, x = P[0], _ = P[1], b = P[2], r, s), s.point(m, y);
          }
          function R() {
            A.point = C, s.lineEnd();
          }
          function L() {
            k(), A.point = H, A.lineEnd = I;
          }
          function H(j, N) {
            S(c = j, N), f = m, h = y, p = x, v = _, M = b, A.point = S;
          }
          function I() {
            a(m, y, g, x, _, b, f, h, c, p, v, M, r, s), A.lineEnd = R, R();
          }
          return A;
        }
        function a(s, c, f, h, p, v, M, g, m, y, x, _, b, A) {
          var C = M - s, k = g - c, S = C * C + k * k;
          if (S > 4 * e && b--) {
            var R = h + y, L = p + x, H = v + _, I = Math.sqrt(R * R + L * L + H * H), j = Math.asin(H /= I), N = Y(Y(H) - 1) < G || Y(f - m) < G ? (f + m) / 2 : Math.atan2(L, R), P = t(N, j), D = P[0], T = P[1], q = D - s, Z = T - c, st = k * q - C * Z;
            (st * st / S > e || Y((C * q + k * Z) / S - 0.5) > 0.3 || h * y + p * x + v * _ < n) && (a(s, c, f, h, p, v, D, T, N, R /= I, L /= I, H, b, A), A.point(D, T), a(D, T, N, R, L, H, M, g, m, y, x, _, b, A));
          }
        }
        return i.precision = function(s) {
          return arguments.length ? (r = (e = s * s) > 0 && 16, i) : Math.sqrt(e);
        }, i;
      }
      l.geo.path = function() {
        var t = 4.5, e, n, r, i, o;
        function u(s) {
          return s && (typeof t == "function" && i.pointRadius(+t.apply(this, arguments)), (!o || !o.valid) && (o = r(i)), l.geo.stream(s, o)), i.result();
        }
        u.area = function(s) {
          return qi = 0, l.geo.stream(s, r(He)), qi;
        }, u.centroid = function(s) {
          return tn = en = Le = je = Be = Se = Mn = xn = Ue = 0, l.geo.stream(s, r(ge)), Ue ? [Mn / Ue, xn / Ue] : Se ? [je / Se, Be / Se] : Le ? [tn / Le, en / Le] : [NaN, NaN];
        }, u.bounds = function(s) {
          return Pr = Lr = -(Tr = Rr = 1 / 0), l.geo.stream(s, r(_l)), [[Tr, Rr], [Pr, Lr]];
        }, u.projection = function(s) {
          return arguments.length ? (r = (e = s) ? s.stream || Sl(s) : Pt, a()) : e;
        }, u.context = function(s) {
          return arguments.length ? (i = (n = s) == null ? new bl() : new xl(s), typeof t != "function" && i.pointRadius(t), a()) : n;
        }, u.pointRadius = function(s) {
          return arguments.length ? (t = typeof s == "function" ? s : (i.pointRadius(+s), +s), u) : t;
        };
        function a() {
          return o = null, u;
        }
        return u.projection(l.geo.albersUsa()).context(null);
      };
      function Sl(t) {
        var e = Pa(function(n, r) {
          return t([n * Rt, r * Rt]);
        });
        return function(n) {
          return Da(e(n));
        };
      }
      l.geo.transform = function(t) {
        return {
          stream: function(e) {
            var n = new La(e);
            for (var r in t) n[r] = t[r];
            return n;
          }
        };
      };
      function La(t) {
        this.stream = t;
      }
      La.prototype = {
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
      function qa(t, e) {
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
      l.geo.projection = Ve, l.geo.projectionMutator = Oi;
      function Ve(t) {
        return Oi(function() {
          return t;
        })();
      }
      function Oi(t) {
        var e, n, r, i = Pa(function(S, R) {
          return S = e(S, R), [S[0] * o + v, M - S[1] * o];
        }), o = 150, u = 480, a = 250, s = 0, c = 0, f = 0, h = 0, p = 0, v, M, g = Ca, m = Pt, y = null, x = null, _;
        function b(S) {
          return S = r(S[0] * ht, S[1] * ht), [S[0] * o + v, M - S[1] * o];
        }
        function A(S) {
          return S = r.invert((S[0] - v) / o, (M - S[1]) / o), S && [S[0] * Rt, S[1] * Rt];
        }
        b.stream = function(S) {
          return _ && (_.valid = !1), _ = Da(g(n, i(m(S)))), _.valid = !0, _;
        }, b.clipAngle = function(S) {
          return arguments.length ? (g = S == null ? (y = S, Ca) : vl((y = +S) * ht), k()) : y;
        }, b.clipExtent = function(S) {
          return arguments.length ? (x = S, m = S ? Aa(S[0][0], S[0][1], S[1][0], S[1][1]) : Pt, k()) : x;
        }, b.scale = function(S) {
          return arguments.length ? (o = +S, C()) : o;
        }, b.translate = function(S) {
          return arguments.length ? (u = +S[0], a = +S[1], C()) : [u, a];
        }, b.center = function(S) {
          return arguments.length ? (s = S[0] % 360 * ht, c = S[1] % 360 * ht, C()) : [s * Rt, c * Rt];
        }, b.rotate = function(S) {
          return arguments.length ? (f = S[0] % 360 * ht, h = S[1] % 360 * ht, p = S.length > 2 ? S[2] % 360 * ht : 0, C()) : [f * Rt, h * Rt, p * Rt];
        }, l.rebind(b, i, "precision");
        function C() {
          r = ba(n = Fi(f, h, p), e);
          var S = e(s, c);
          return v = u - S[0] * o, M = a + S[1] * o, k();
        }
        function k() {
          return _ && (_.valid = !1, _ = null), b;
        }
        return function() {
          return e = t.apply(this, arguments), b.invert = e.invert && A, C();
        };
      }
      function Da(t) {
        return qa(t, function(e, n) {
          t.point(e * ht, n * ht);
        });
      }
      function Un(t, e) {
        return [t, e];
      }
      (l.geo.equirectangular = function() {
        return Ve(Un);
      }).raw = Un.invert = Un, l.geo.rotation = function(t) {
        t = Fi(t[0] % 360 * ht, t[1] * ht, t.length > 2 ? t[2] * ht : 0);
        function e(n) {
          return n = t(n[0] * ht, n[1] * ht), n[0] *= Rt, n[1] *= Rt, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * ht, n[1] * ht), n[0] *= Rt, n[1] *= Rt, n;
        }, e;
      };
      function Oa(t, e) {
        return [t > dt ? t - ie : t < -dt ? t + ie : t, e];
      }
      Oa.invert = Un;
      function Fi(t, e, n) {
        return t ? e || n ? ba(Ia(t), $a(e, n)) : Ia(t) : e || n ? $a(e, n) : Oa;
      }
      function Fa(t) {
        return function(e, n) {
          return e += t, [e > dt ? e - ie : e < -dt ? e + ie : e, n];
        };
      }
      function Ia(t) {
        var e = Fa(t);
        return e.invert = Fa(-t), e;
      }
      function $a(t, e) {
        var n = Math.cos(t), r = Math.sin(t), i = Math.cos(e), o = Math.sin(e);
        function u(a, s) {
          var c = Math.cos(s), f = Math.cos(a) * c, h = Math.sin(a) * c, p = Math.sin(s), v = p * n + f * r;
          return [Math.atan2(h * i - v * o, f * n - p * r), $e(v * i + h * o)];
        }
        return u.invert = function(a, s) {
          var c = Math.cos(s), f = Math.cos(a) * c, h = Math.sin(a) * c, p = Math.sin(s), v = p * i - h * o;
          return [Math.atan2(h * i + p * o, f * n + v * r), $e(v * n - f * r)];
        }, u;
      }
      l.geo.circle = function() {
        var t = [0, 0], e, n = 6, r;
        function i() {
          var o = typeof t == "function" ? t.apply(this, arguments) : t, u = Fi(-o[0] * ht, -o[1] * ht, 0).invert, a = [];
          return r(null, null, 1, {
            point: function(s, c) {
              a.push(s = u(s, c)), s[0] *= Rt, s[1] *= Rt;
            }
          }), {
            type: "Polygon",
            coordinates: [a]
          };
        }
        return i.origin = function(o) {
          return arguments.length ? (t = o, i) : t;
        }, i.angle = function(o) {
          return arguments.length ? (r = Ii((e = +o) * ht, n * ht), i) : e;
        }, i.precision = function(o) {
          return arguments.length ? (r = Ii(e * ht, (n = +o) * ht), i) : n;
        }, i.angle(90);
      };
      function Ii(t, e) {
        var n = Math.cos(t), r = Math.sin(t);
        return function(i, o, u, a) {
          var s = u * e;
          i != null ? (i = ja(n, i), o = ja(n, o), (u > 0 ? i < o : i > o) && (i += u * ie)) : (i = t + u * ie, o = t - 0.5 * s);
          for (var c, f = i; u > 0 ? f > o : f < o; f -= s)
            a.point((c = Cr([n, -r * Math.cos(f), -r * Math.sin(f)]))[0], c[1]);
        };
      }
      function ja(t, e) {
        var n = Ke(e);
        n[0] -= t, kr(n);
        var r = Go(-n[1]);
        return ((-n[2] < 0 ? -r : r) + 2 * Math.PI - G) % (2 * Math.PI);
      }
      l.geo.distance = function(t, e) {
        var n = (e[0] - t[0]) * ht, r = t[1] * ht, i = e[1] * ht, o = Math.sin(n), u = Math.cos(n), a = Math.sin(r), s = Math.cos(r), c = Math.sin(i), f = Math.cos(i), h;
        return Math.atan2(Math.sqrt((h = f * o) * h + (h = s * c - a * f * u) * h), a * c + s * f * u);
      }, l.geo.graticule = function() {
        var t, e, n, r, i, o, u, a, s = 10, c = s, f = 90, h = 360, p, v, M, g, m = 2.5;
        function y() {
          return {
            type: "MultiLineString",
            coordinates: x()
          };
        }
        function x() {
          return l.range(Math.ceil(r / f) * f, n, f).map(M).concat(l.range(Math.ceil(a / h) * h, u, h).map(g)).concat(l.range(Math.ceil(e / s) * s, t, s).filter(function(_) {
            return Y(_ % f) > G;
          }).map(p)).concat(l.range(Math.ceil(o / c) * c, i, c).filter(function(_) {
            return Y(_ % h) > G;
          }).map(v));
        }
        return y.lines = function() {
          return x().map(function(_) {
            return {
              type: "LineString",
              coordinates: _
            };
          });
        }, y.outline = function() {
          return {
            type: "Polygon",
            coordinates: [M(r).concat(g(u).slice(1), M(n).reverse().slice(1), g(a).reverse().slice(1))]
          };
        }, y.extent = function(_) {
          return arguments.length ? y.majorExtent(_).minorExtent(_) : y.minorExtent();
        }, y.majorExtent = function(_) {
          return arguments.length ? (r = +_[0][0], n = +_[1][0], a = +_[0][1], u = +_[1][1], r > n && (_ = r, r = n, n = _), a > u && (_ = a, a = u, u = _), y.precision(m)) : [[r, a], [n, u]];
        }, y.minorExtent = function(_) {
          return arguments.length ? (e = +_[0][0], t = +_[1][0], o = +_[0][1], i = +_[1][1], e > t && (_ = e, e = t, t = _), o > i && (_ = o, o = i, i = _), y.precision(m)) : [[e, o], [t, i]];
        }, y.step = function(_) {
          return arguments.length ? y.majorStep(_).minorStep(_) : y.minorStep();
        }, y.majorStep = function(_) {
          return arguments.length ? (f = +_[0], h = +_[1], y) : [f, h];
        }, y.minorStep = function(_) {
          return arguments.length ? (s = +_[0], c = +_[1], y) : [s, c];
        }, y.precision = function(_) {
          return arguments.length ? (m = +_, p = Ba(o, i, 90), v = Ua(e, t, m), M = Ba(a, u, 90), g = Ua(r, n, m), y) : m;
        }, y.majorExtent([[-180, -90 + G], [180, 90 - G]]).minorExtent([[-180, -80 - G], [180, 80 + G]]);
      };
      function Ba(t, e, n) {
        var r = l.range(t, e - G, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [i, o];
          });
        };
      }
      function Ua(t, e, n) {
        var r = l.range(t, e - G, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [o, i];
          });
        };
      }
      function $i(t) {
        return t.source;
      }
      function ji(t) {
        return t.target;
      }
      l.geo.greatArc = function() {
        var t = $i, e, n = ji, r;
        function i() {
          return {
            type: "LineString",
            coordinates: [e || t.apply(this, arguments), r || n.apply(this, arguments)]
          };
        }
        return i.distance = function() {
          return l.geo.distance(e || t.apply(this, arguments), r || n.apply(this, arguments));
        }, i.source = function(o) {
          return arguments.length ? (t = o, e = typeof o == "function" ? null : o, i) : t;
        }, i.target = function(o) {
          return arguments.length ? (n = o, r = typeof o == "function" ? null : o, i) : n;
        }, i.precision = function() {
          return arguments.length ? i : 0;
        }, i;
      }, l.geo.interpolate = function(t, e) {
        return kl(t[0] * ht, t[1] * ht, e[0] * ht, e[1] * ht);
      };
      function kl(t, e, n, r) {
        var i = Math.cos(e), o = Math.sin(e), u = Math.cos(r), a = Math.sin(r), s = i * Math.cos(t), c = i * Math.sin(t), f = u * Math.cos(n), h = u * Math.sin(n), p = 2 * Math.asin(Math.sqrt(Xo(r - e) + i * u * Xo(n - t))), v = 1 / Math.sin(p), M = p ? function(g) {
          var m = Math.sin(g *= p) * v, y = Math.sin(p - g) * v, x = y * s + m * f, _ = y * c + m * h, b = y * o + m * a;
          return [Math.atan2(_, x) * Rt, Math.atan2(b, Math.sqrt(x * x + _ * _)) * Rt];
        } : function() {
          return [t * Rt, e * Rt];
        };
        return M.distance = p, M;
      }
      l.geo.length = function(t) {
        return Bi = 0, l.geo.stream(t, Sn), Bi;
      };
      var Bi, Sn = {
        sphere: ft,
        point: ft,
        lineStart: Cl,
        lineEnd: ft,
        polygonStart: ft,
        polygonEnd: ft
      };
      function Cl() {
        var t, e, n;
        Sn.point = function(i, o) {
          t = i * ht, e = Math.sin(o *= ht), n = Math.cos(o), Sn.point = r;
        }, Sn.lineEnd = function() {
          Sn.point = Sn.lineEnd = ft;
        };
        function r(i, o) {
          var u = Math.sin(o *= ht), a = Math.cos(o), s = Y((i *= ht) - t), c = Math.cos(s);
          Bi += Math.atan2(Math.sqrt((s = a * Math.sin(s)) * s + (s = n * u - e * a * c) * s), e * u + n * a * c), t = i, e = u, n = a;
        }
      }
      function Hn(t, e) {
        function n(r, i) {
          var o = Math.cos(r), u = Math.cos(i), a = t(o * u);
          return [a * u * Math.sin(r), a * Math.sin(i)];
        }
        return n.invert = function(r, i) {
          var o = Math.sqrt(r * r + i * i), u = e(o), a = Math.sin(u), s = Math.cos(u);
          return [Math.atan2(r * a, o * s), Math.asin(o && i * a / o)];
        }, n;
      }
      var Ha = Hn(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (l.geo.azimuthalEqualArea = function() {
        return Ve(Ha);
      }).raw = Ha;
      var Va = Hn(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, Pt);
      (l.geo.azimuthalEquidistant = function() {
        return Ve(Va);
      }).raw = Va;
      function Ga(t, e) {
        var n = Math.cos(t), r = function(a) {
          return Math.tan(dt / 4 + a / 2);
        }, i = t === e ? Math.sin(t) : Math.log(n / Math.cos(e)) / Math.log(r(e) / r(t)), o = n * Math.pow(r(t), i) / i;
        if (!i) return qr;
        function u(a, s) {
          o > 0 ? s < -Lt + G && (s = -Lt + G) : s > Lt - G && (s = Lt - G);
          var c = o / Math.pow(r(s), i);
          return [c * Math.sin(i * a), o - c * Math.cos(i * a)];
        }
        return u.invert = function(a, s) {
          var c = o - s, f = Vo(i) * Math.sqrt(a * a + c * c);
          return [Math.atan2(a, c) / i, 2 * Math.atan(Math.pow(o / f, 1 / i)) - Lt];
        }, u;
      }
      (l.geo.conicConformal = function() {
        return Li(Ga);
      }).raw = Ga;
      function Ya(t, e) {
        var n = Math.cos(t), r = t === e ? Math.sin(t) : (n - Math.cos(e)) / (e - t), i = n / r + t;
        if (Y(r) < G) return Un;
        function o(u, a) {
          var s = i - a;
          return [s * Math.sin(r * u), i - s * Math.cos(r * u)];
        }
        return o.invert = function(u, a) {
          var s = i - a;
          return [Math.atan2(u, s) / r, i - Vo(r) * Math.sqrt(u * u + s * s)];
        }, o;
      }
      (l.geo.conicEquidistant = function() {
        return Li(Ya);
      }).raw = Ya;
      var Xa = Hn(function(t) {
        return 1 / t;
      }, Math.atan);
      (l.geo.gnomonic = function() {
        return Ve(Xa);
      }).raw = Xa;
      function qr(t, e) {
        return [t, Math.log(Math.tan(dt / 4 + e / 2))];
      }
      qr.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - Lt];
      };
      function Wa(t) {
        var e = Ve(t), n = e.scale, r = e.translate, i = e.clipExtent, o;
        return e.scale = function() {
          var u = n.apply(e, arguments);
          return u === e ? o ? e.clipExtent(null) : e : u;
        }, e.translate = function() {
          var u = r.apply(e, arguments);
          return u === e ? o ? e.clipExtent(null) : e : u;
        }, e.clipExtent = function(u) {
          var a = i.apply(e, arguments);
          if (a === e) {
            if (o = u == null) {
              var s = dt * n(), c = r();
              i([[c[0] - s, c[1] - s], [c[0] + s, c[1] + s]]);
            }
          } else o && (a = null);
          return a;
        }, e.clipExtent(null);
      }
      (l.geo.mercator = function() {
        return Wa(qr);
      }).raw = qr;
      var Qa = Hn(function() {
        return 1;
      }, Math.asin);
      (l.geo.orthographic = function() {
        return Ve(Qa);
      }).raw = Qa;
      var Za = Hn(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (l.geo.stereographic = function() {
        return Ve(Za);
      }).raw = Za;
      function Ui(t, e) {
        return [Math.log(Math.tan(dt / 4 + e / 2)), -t];
      }
      Ui.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - Lt];
      }, (l.geo.transverseMercator = function() {
        var t = Wa(Ui), e = t.center, n = t.rotate;
        return t.center = function(r) {
          return r ? e([-r[1], r[0]]) : (r = e(), [r[1], -r[0]]);
        }, t.rotate = function(r) {
          return r ? n([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = n(), [r[0], r[1], r[2] - 90]);
        }, n([0, 0, 90]);
      }).raw = Ui, l.geom = {};
      function kn(t) {
        return t[0];
      }
      function Vn(t) {
        return t[1];
      }
      l.geom.hull = function(t) {
        var e = kn, n = Vn;
        if (arguments.length) return r(t);
        function r(i) {
          if (i.length < 3) return [];
          var o = zt(e), u = zt(n), a, s = i.length, c = [], f = [];
          for (a = 0; a < s; a++)
            c.push([+o.call(this, i[a], a), +u.call(this, i[a], a), a]);
          for (c.sort(El), a = 0; a < s; a++) f.push([c[a][0], -c[a][1]]);
          var h = Ja(c), p = Ja(f), v = p[0] === h[0], M = p[p.length - 1] === h[h.length - 1], g = [];
          for (a = h.length - 1; a >= 0; --a) g.push(i[c[h[a]][2]]);
          for (a = +v; a < p.length - M; ++a) g.push(i[c[p[a]][2]]);
          return g;
        }
        return r.x = function(i) {
          return arguments.length ? (e = i, r) : e;
        }, r.y = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r;
      };
      function Ja(t) {
        for (var e = t.length, n = [0, 1], r = 2, i = 2; i < e; i++) {
          for (; r > 1 && pi(t[n[r - 2]], t[n[r - 1]], t[i]) <= 0; ) --r;
          n[r++] = i;
        }
        return n.slice(0, r);
      }
      function El(t, e) {
        return t[0] - e[0] || t[1] - e[1];
      }
      l.geom.polygon = function(t) {
        return mn(t, Dr), t;
      };
      var Dr = l.geom.polygon.prototype = [];
      Dr.area = function() {
        for (var t = -1, e = this.length, n, r = this[e - 1], i = 0; ++t < e; )
          n = r, r = this[t], i += n[1] * r[0] - n[0] * r[1];
        return i * 0.5;
      }, Dr.centroid = function(t) {
        var e = -1, n = this.length, r = 0, i = 0, o, u = this[n - 1], a;
        for (arguments.length || (t = -1 / (6 * this.area())); ++e < n; )
          o = u, u = this[e], a = o[0] * u[1] - u[0] * o[1], r += (o[0] + u[0]) * a, i += (o[1] + u[1]) * a;
        return [r * t, i * t];
      }, Dr.clip = function(t) {
        for (var e, n = Ka(t), r = -1, i = this.length - Ka(this), o, u, a = this[i - 1], s, c, f; ++r < i; ) {
          for (e = t.slice(), t.length = 0, s = this[r], c = e[(u = e.length - n) - 1], o = -1; ++o < u; )
            f = e[o], Hi(f, a, s) ? (Hi(c, a, s) || t.push(Vi(c, f, a, s)), t.push(f)) : Hi(c, a, s) && t.push(Vi(c, f, a, s)), c = f;
          n && t.push(t[0]), a = s;
        }
        return t;
      };
      function Hi(t, e, n) {
        return (n[0] - e[0]) * (t[1] - e[1]) < (n[1] - e[1]) * (t[0] - e[0]);
      }
      function Vi(t, e, n, r) {
        var i = t[0], o = n[0], u = e[0] - i, a = r[0] - o, s = t[1], c = n[1], f = e[1] - s, h = r[1] - c, p = (a * (s - c) - h * (i - o)) / (h * u - a * f);
        return [i + p * u, s + p * f];
      }
      function Ka(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var Cn, rn, En, tu = [], Gi, Gn, eu = [];
      function Al() {
        Ir(this), this.edge = this.site = this.circle = null;
      }
      function nu(t) {
        var e = tu.pop() || new Al();
        return e.site = t, e;
      }
      function Yi(t) {
        zn(t), En.remove(t), tu.push(t), Ir(t);
      }
      function zl(t) {
        var e = t.circle, n = e.x, r = e.cy, i = {
          x: n,
          y: r
        }, o = t.P, u = t.N, a = [t];
        Yi(t);
        for (var s = o; s.circle && Y(n - s.circle.x) < G && Y(r - s.circle.cy) < G; )
          o = s.P, a.unshift(s), Yi(s), s = o;
        a.unshift(s), zn(s);
        for (var c = u; c.circle && Y(n - c.circle.x) < G && Y(r - c.circle.cy) < G; )
          u = c.N, a.push(c), Yi(c), c = u;
        a.push(c), zn(c);
        var f = a.length, h;
        for (h = 1; h < f; ++h)
          c = a[h], s = a[h - 1], Or(c.edge, s.site, c.site, i);
        s = a[0], c = a[f - 1], c.edge = Yn(s.site, c.site, null, i), An(s), An(c);
      }
      function Nl(t) {
        for (var e = t.x, n = t.y, r, i, o, u, a = En._; a; )
          if (o = ru(a, n) - e, o > G) a = a.L;
          else if (u = e - Tl(a, n), u > G) {
            if (!a.R) {
              r = a;
              break;
            }
            a = a.R;
          } else {
            o > -G ? (r = a.P, i = a) : u > -G ? (r = a, i = a.N) : r = i = a;
            break;
          }
        var s = nu(t);
        if (En.insert(r, s), !(!r && !i)) {
          if (r === i) {
            zn(r), i = nu(r.site), En.insert(s, i), s.edge = i.edge = Yn(r.site, s.site), An(r), An(i);
            return;
          }
          if (!i) {
            s.edge = Yn(r.site, s.site);
            return;
          }
          zn(r), zn(i);
          var c = r.site, f = c.x, h = c.y, p = t.x - f, v = t.y - h, M = i.site, g = M.x - f, m = M.y - h, y = 2 * (p * m - v * g), x = p * p + v * v, _ = g * g + m * m, b = {
            x: (m * x - v * _) / y + f,
            y: (p * _ - g * x) / y + h
          };
          Or(i.edge, c, M, b), s.edge = Yn(c, t, null, b), i.edge = Yn(t, M, null, b), An(r), An(i);
        }
      }
      function ru(t, e) {
        var n = t.site, r = n.x, i = n.y, o = i - e;
        if (!o) return r;
        var u = t.P;
        if (!u) return -1 / 0;
        n = u.site;
        var a = n.x, s = n.y, c = s - e;
        if (!c) return a;
        var f = a - r, h = 1 / o - 1 / c, p = f / c;
        return h ? (-p + Math.sqrt(p * p - 2 * h * (f * f / (-2 * c) - s + c / 2 + i - o / 2))) / h + r : (r + a) / 2;
      }
      function Tl(t, e) {
        var n = t.N;
        if (n) return ru(n, e);
        var r = t.site;
        return r.y === e ? r.x : 1 / 0;
      }
      function iu(t) {
        this.site = t, this.edges = [];
      }
      iu.prototype.prepare = function() {
        for (var t = this.edges, e = t.length, n; e--; )
          n = t[e].edge, (!n.b || !n.a) && t.splice(e, 1);
        return t.sort(ou), t.length;
      };
      function Rl(t) {
        for (var e = t[0][0], n = t[1][0], r = t[0][1], i = t[1][1], o, u, a, s, c = rn, f = c.length, h, p, v, M, g, m; f--; )
          if (h = c[f], !(!h || !h.prepare()))
            for (v = h.edges, M = v.length, p = 0; p < M; )
              m = v[p].end(), a = m.x, s = m.y, g = v[++p % M].start(), o = g.x, u = g.y, (Y(a - o) > G || Y(s - u) > G) && (v.splice(p, 0, new Fr(Dl(h.site, m, Y(a - e) < G && i - s > G ? {
                x: e,
                y: Y(o - e) < G ? u : i
              } : Y(s - i) < G && n - a > G ? {
                x: Y(u - i) < G ? o : n,
                y: i
              } : Y(a - n) < G && s - r > G ? {
                x: n,
                y: Y(o - n) < G ? u : r
              } : Y(s - r) < G && a - e > G ? {
                x: Y(u - r) < G ? o : e,
                y: r
              } : null), h.site, null)), ++M);
      }
      function ou(t, e) {
        return e.angle - t.angle;
      }
      function Pl() {
        Ir(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function An(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var r = e.site, i = t.site, o = n.site;
          if (r !== o) {
            var u = i.x, a = i.y, s = r.x - u, c = r.y - a, f = o.x - u, m = o.y - a, h = 2 * (s * m - c * f);
            if (!(h >= -or)) {
              var p = s * s + c * c, v = f * f + m * m, M = (m * p - c * v) / h, g = (s * v - f * p) / h, m = g + a, y = eu.pop() || new Pl();
              y.arc = t, y.site = i, y.x = M + u, y.y = m + Math.sqrt(M * M + g * g), y.cy = m, t.circle = y;
              for (var x = null, _ = Gn._; _; )
                if (y.y < _.y || y.y === _.y && y.x <= _.x)
                  if (_.L) _ = _.L;
                  else {
                    x = _.P;
                    break;
                  }
                else if (_.R) _ = _.R;
                else {
                  x = _;
                  break;
                }
              Gn.insert(x, y), x || (Gi = y);
            }
          }
        }
      }
      function zn(t) {
        var e = t.circle;
        e && (e.P || (Gi = e.N), Gn.remove(e), eu.push(e), Ir(e), t.circle = null);
      }
      function Ll(t) {
        for (var e = Cn, n = Ea(t[0][0], t[0][1], t[1][0], t[1][1]), r = e.length, i; r--; )
          i = e[r], (!ql(i, t) || !n(i) || Y(i.a.x - i.b.x) < G && Y(i.a.y - i.b.y) < G) && (i.a = i.b = null, e.splice(r, 1));
      }
      function ql(t, e) {
        var n = t.b;
        if (n) return !0;
        var r = t.a, i = e[0][0], o = e[1][0], u = e[0][1], a = e[1][1], s = t.l, c = t.r, f = s.x, h = s.y, p = c.x, v = c.y, M = (f + p) / 2, g = (h + v) / 2, m, y;
        if (v === h) {
          if (M < i || M >= o) return;
          if (f > p) {
            if (!r) r = {
              x: M,
              y: u
            };
            else if (r.y >= a) return;
            n = {
              x: M,
              y: a
            };
          } else {
            if (!r) r = {
              x: M,
              y: a
            };
            else if (r.y < u) return;
            n = {
              x: M,
              y: u
            };
          }
        } else if (m = (f - p) / (v - h), y = g - m * M, m < -1 || m > 1)
          if (f > p) {
            if (!r) r = {
              x: (u - y) / m,
              y: u
            };
            else if (r.y >= a) return;
            n = {
              x: (a - y) / m,
              y: a
            };
          } else {
            if (!r) r = {
              x: (a - y) / m,
              y: a
            };
            else if (r.y < u) return;
            n = {
              x: (u - y) / m,
              y: u
            };
          }
        else if (h < v) {
          if (!r) r = {
            x: i,
            y: m * i + y
          };
          else if (r.x >= o) return;
          n = {
            x: o,
            y: m * o + y
          };
        } else {
          if (!r) r = {
            x: o,
            y: m * o + y
          };
          else if (r.x < i) return;
          n = {
            x: i,
            y: m * i + y
          };
        }
        return t.a = r, t.b = n, !0;
      }
      function au(t, e) {
        this.l = t, this.r = e, this.a = this.b = null;
      }
      function Yn(t, e, n, r) {
        var i = new au(t, e);
        return Cn.push(i), n && Or(i, t, e, n), r && Or(i, e, t, r), rn[t.i].edges.push(new Fr(i, t, e)), rn[e.i].edges.push(new Fr(i, e, t)), i;
      }
      function Dl(t, e, n) {
        var r = new au(t, null);
        return r.a = e, r.b = n, Cn.push(r), r;
      }
      function Or(t, e, n, r) {
        !t.a && !t.b ? (t.a = r, t.l = e, t.r = n) : t.l === n ? t.b = r : t.a = r;
      }
      function Fr(t, e, n) {
        var r = t.a, i = t.b;
        this.edge = t, this.site = e, this.angle = n ? Math.atan2(n.y - e.y, n.x - e.x) : t.l === e ? Math.atan2(i.x - r.x, r.y - i.y) : Math.atan2(r.x - i.x, i.y - r.y);
      }
      Fr.prototype = {
        start: function() {
          return this.edge.l === this.site ? this.edge.a : this.edge.b;
        },
        end: function() {
          return this.edge.l === this.site ? this.edge.b : this.edge.a;
        }
      };
      function Xi() {
        this._ = null;
      }
      function Ir(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      Xi.prototype = {
        insert: function(t, e) {
          var n, r, i;
          if (t) {
            if (e.P = t, e.N = t.N, t.N && (t.N.P = e), t.N = e, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = e;
            } else
              t.R = e;
            n = t;
          } else this._ ? (t = uu(this._), e.P = null, e.N = t, t.P = t.L = e, n = t) : (e.P = e.N = null, this._ = e, n = null);
          for (e.L = e.R = null, e.U = n, e.C = !0, t = e; n && n.C; )
            r = n.U, n === r.L ? (i = r.R, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.R && (Xn(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Wn(this, r))) : (i = r.L, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.L && (Wn(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Xn(this, r))), n = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var e = t.U, n, r = t.L, i = t.R, o, u;
          if (r ? i ? o = uu(i) : o = r : o = i, e ? e.L === t ? e.L = o : e.R = o : this._ = o, r && i ? (u = o.C, o.C = t.C, o.L = r, r.U = o, o !== i ? (e = o.U, o.U = t.U, t = o.R, e.L = t, o.R = i, i.U = o) : (o.U = e, e = o, t = o.R)) : (u = t.C, t = o), t && (t.U = e), !u) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === e.L) {
                if (n = e.R, n.C && (n.C = !1, e.C = !0, Xn(this, e), n = e.R), n.L && n.L.C || n.R && n.R.C) {
                  (!n.R || !n.R.C) && (n.L.C = !1, n.C = !0, Wn(this, n), n = e.R), n.C = e.C, e.C = n.R.C = !1, Xn(this, e), t = this._;
                  break;
                }
              } else if (n = e.L, n.C && (n.C = !1, e.C = !0, Wn(this, e), n = e.L), n.L && n.L.C || n.R && n.R.C) {
                (!n.L || !n.L.C) && (n.R.C = !1, n.C = !0, Xn(this, n), n = e.L), n.C = e.C, e.C = n.L.C = !1, Wn(this, e), t = this._;
                break;
              }
              n.C = !0, t = e, e = e.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function Xn(t, e) {
        var n = e, r = e.R, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.R = r.L, n.R && (n.R.U = n), r.L = n;
      }
      function Wn(t, e) {
        var n = e, r = e.L, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.L = r.R, n.L && (n.L.U = n), r.R = n;
      }
      function uu(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function Wi(t, e) {
        var n = t.sort(Ol).pop(), r, i, o;
        for (Cn = [], rn = new Array(t.length), En = new Xi(), Gn = new Xi(); ; )
          if (o = Gi, n && (!o || n.y < o.y || n.y === o.y && n.x < o.x))
            (n.x !== r || n.y !== i) && (rn[n.i] = new iu(n), Nl(n), r = n.x, i = n.y), n = t.pop();
          else if (o)
            zl(o.arc);
          else
            break;
        e && (Ll(e), Rl(e));
        var u = {
          cells: rn,
          edges: Cn
        };
        return En = Gn = Cn = rn = null, u;
      }
      function Ol(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      l.geom.voronoi = function(t) {
        var e = kn, n = Vn, r = e, i = n, o = $r;
        if (t) return u(t);
        function u(s) {
          var c = new Array(s.length), f = o[0][0], h = o[0][1], p = o[1][0], v = o[1][1];
          return Wi(a(s), o).cells.forEach(function(M, g) {
            var m = M.edges, y = M.site, x = c[g] = m.length ? m.map(function(_) {
              var b = _.start();
              return [b.x, b.y];
            }) : y.x >= f && y.x <= p && y.y >= h && y.y <= v ? [[f, v], [p, v], [p, h], [f, h]] : [];
            x.point = s[g];
          }), c;
        }
        function a(s) {
          return s.map(function(c, f) {
            return {
              x: Math.round(r(c, f) / G) * G,
              y: Math.round(i(c, f) / G) * G,
              i: f
            };
          });
        }
        return u.links = function(s) {
          return Wi(a(s)).edges.filter(function(c) {
            return c.l && c.r;
          }).map(function(c) {
            return {
              source: s[c.l.i],
              target: s[c.r.i]
            };
          });
        }, u.triangles = function(s) {
          var c = [];
          return Wi(a(s)).cells.forEach(function(f, h) {
            for (var p = f.site, v = f.edges.sort(ou), M = -1, g = v.length, m, y = v[g - 1].edge, x = y.l === p ? y.r : y.l; ++M < g; )
              m = x, y = v[M].edge, x = y.l === p ? y.r : y.l, h < m.i && h < x.i && Fl(p, m, x) < 0 && c.push([s[h], s[m.i], s[x.i]]);
          }), c;
        }, u.x = function(s) {
          return arguments.length ? (r = zt(e = s), u) : e;
        }, u.y = function(s) {
          return arguments.length ? (i = zt(n = s), u) : n;
        }, u.clipExtent = function(s) {
          return arguments.length ? (o = s ?? $r, u) : o === $r ? null : o;
        }, u.size = function(s) {
          return arguments.length ? u.clipExtent(s && [[0, 0], s]) : o === $r ? null : o && o[1];
        }, u;
      };
      var $r = [[-1e6, -1e6], [1e6, 1e6]];
      function Fl(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      l.geom.delaunay = function(t) {
        return l.geom.voronoi().triangles(t);
      }, l.geom.quadtree = function(t, e, n, r, i) {
        var o = kn, u = Vn, a;
        if (a = arguments.length)
          return o = Il, u = $l, a === 3 && (i = n, r = e, n = e = 0), s(t);
        function s(c) {
          var f, h = zt(o), p = zt(u), v, M, g, m, y, x, _, b;
          if (e != null)
            y = e, x = n, _ = r, b = i;
          else if (_ = b = -(y = x = 1 / 0), v = [], M = [], m = c.length, a) for (g = 0; g < m; ++g)
            f = c[g], f.x < y && (y = f.x), f.y < x && (x = f.y), f.x > _ && (_ = f.x), f.y > b && (b = f.y), v.push(f.x), M.push(f.y);
          else for (g = 0; g < m; ++g) {
            var A = +h(f = c[g], g), C = +p(f, g);
            A < y && (y = A), C < x && (x = C), A > _ && (_ = A), C > b && (b = C), v.push(A), M.push(C);
          }
          var k = _ - y, S = b - x;
          k > S ? b = x + k : _ = y + S;
          function R(I, j, N, P, D, T, q, Z) {
            if (!(isNaN(N) || isNaN(P)))
              if (I.leaf) {
                var st = I.x, pt = I.y;
                if (st != null)
                  if (Y(st - N) + Y(pt - P) < 0.01)
                    L(I, j, N, P, D, T, q, Z);
                  else {
                    var St = I.point;
                    I.x = I.y = I.point = null, L(I, St, st, pt, D, T, q, Z), L(I, j, N, P, D, T, q, Z);
                  }
                else
                  I.x = N, I.y = P, I.point = j;
              } else
                L(I, j, N, P, D, T, q, Z);
          }
          function L(I, j, N, P, D, T, q, Z) {
            var st = (D + q) * 0.5, pt = (T + Z) * 0.5, St = N >= st, Nt = P >= pt, Gt = Nt << 1 | St;
            I.leaf = !1, I = I.nodes[Gt] || (I.nodes[Gt] = su()), St ? D = st : q = st, Nt ? T = pt : Z = pt, R(I, j, N, P, D, T, q, Z);
          }
          var H = su();
          if (H.add = function(I) {
            R(H, I, +h(I, ++g), +p(I, g), y, x, _, b);
          }, H.visit = function(I) {
            Qn(I, H, y, x, _, b);
          }, H.find = function(I) {
            return jl(H, I[0], I[1], y, x, _, b);
          }, g = -1, e == null) {
            for (; ++g < m; )
              R(H, c[g], v[g], M[g], y, x, _, b);
            --g;
          } else c.forEach(H.add);
          return v = M = c = f = null, H;
        }
        return s.x = function(c) {
          return arguments.length ? (o = c, s) : o;
        }, s.y = function(c) {
          return arguments.length ? (u = c, s) : u;
        }, s.extent = function(c) {
          return arguments.length ? (c == null ? e = n = r = i = null : (e = +c[0][0], n = +c[0][1], r = +c[1][0], i = +c[1][1]), s) : e == null ? null : [[e, n], [r, i]];
        }, s.size = function(c) {
          return arguments.length ? (c == null ? e = n = r = i = null : (e = n = 0, r = +c[0], i = +c[1]), s) : e == null ? null : [r - e, i - n];
        }, s;
      };
      function Il(t) {
        return t.x;
      }
      function $l(t) {
        return t.y;
      }
      function su() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function Qn(t, e, n, r, i, o) {
        if (!t(e, n, r, i, o)) {
          var u = (n + i) * 0.5, a = (r + o) * 0.5, s = e.nodes;
          s[0] && Qn(t, s[0], n, r, u, a), s[1] && Qn(t, s[1], u, r, i, a), s[2] && Qn(t, s[2], n, a, u, o), s[3] && Qn(t, s[3], u, a, i, o);
        }
      }
      function jl(t, e, n, r, i, o, u) {
        var a = 1 / 0, s;
        return (function c(f, h, p, v, M) {
          if (!(h > o || p > u || v < r || M < i)) {
            if (g = f.point) {
              var g, m = e - f.x, y = n - f.y, x = m * m + y * y;
              if (x < a) {
                var _ = Math.sqrt(a = x);
                r = e - _, i = n - _, o = e + _, u = n + _, s = g;
              }
            }
            for (var b = f.nodes, A = (h + v) * 0.5, C = (p + M) * 0.5, k = e >= A, S = n >= C, R = S << 1 | k, L = R + 4; R < L; ++R)
              if (f = b[R & 3]) switch (R & 3) {
                case 0:
                  c(f, h, p, A, C);
                  break;
                case 1:
                  c(f, A, p, v, C);
                  break;
                case 2:
                  c(f, h, C, A, M);
                  break;
                case 3:
                  c(f, A, C, v, M);
                  break;
              }
          }
        })(t, r, i, o, u), s;
      }
      l.interpolateRgb = Qi;
      function Qi(t, e) {
        t = l.rgb(t), e = l.rgb(e);
        var n = t.r, r = t.g, i = t.b, o = e.r - n, u = e.g - r, a = e.b - i;
        return function(s) {
          return "#" + wn(Math.round(n + o * s)) + wn(Math.round(r + u * s)) + wn(Math.round(i + a * s));
        };
      }
      l.interpolateObject = lu;
      function lu(t, e) {
        var n = {}, r = {}, i;
        for (i in t)
          i in e ? n[i] = on(t[i], e[i]) : r[i] = t[i];
        for (i in e)
          i in t || (r[i] = e[i]);
        return function(o) {
          for (i in n) r[i] = n[i](o);
          return r;
        };
      }
      l.interpolateNumber = qe;
      function qe(t, e) {
        return t = +t, e = +e, function(n) {
          return t * (1 - n) + e * n;
        };
      }
      l.interpolateString = cu;
      function cu(t, e) {
        var n = Zi.lastIndex = Ji.lastIndex = 0, r, i, o, u = -1, a = [], s = [];
        for (t = t + "", e = e + ""; (r = Zi.exec(t)) && (i = Ji.exec(e)); )
          (o = i.index) > n && (o = e.slice(n, o), a[u] ? a[u] += o : a[++u] = o), (r = r[0]) === (i = i[0]) ? a[u] ? a[u] += i : a[++u] = i : (a[++u] = null, s.push({
            i: u,
            x: qe(r, i)
          })), n = Ji.lastIndex;
        return n < e.length && (o = e.slice(n), a[u] ? a[u] += o : a[++u] = o), a.length < 2 ? s[0] ? (e = s[0].x, function(c) {
          return e(c) + "";
        }) : function() {
          return e;
        } : (e = s.length, function(c) {
          for (var f = 0, h; f < e; ++f) a[(h = s[f]).i] = h.x(c);
          return a.join("");
        });
      }
      var Zi = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Ji = new RegExp(Zi.source, "g");
      l.interpolate = on;
      function on(t, e) {
        for (var n = l.interpolators.length, r; --n >= 0 && !(r = l.interpolators[n](t, e)); ) ;
        return r;
      }
      l.interpolators = [function(t, e) {
        var n = typeof e;
        return (n === "string" ? cr.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? Qi : cu : e instanceof Qe ? Qi : Array.isArray(e) ? jr : n === "object" && isNaN(e) ? lu : qe)(t, e);
      }], l.interpolateArray = jr;
      function jr(t, e) {
        var n = [], r = [], i = t.length, o = e.length, u = Math.min(t.length, e.length), a;
        for (a = 0; a < u; ++a) n.push(on(t[a], e[a]));
        for (; a < i; ++a) r[a] = t[a];
        for (; a < o; ++a) r[a] = e[a];
        return function(s) {
          for (a = 0; a < u; ++a) r[a] = n[a](s);
          return r;
        };
      }
      var fu = function() {
        return Pt;
      }, Bl = l.map({
        linear: fu,
        poly: Xl,
        quad: function() {
          return Vl;
        },
        cubic: function() {
          return Gl;
        },
        sin: function() {
          return Wl;
        },
        exp: function() {
          return Ql;
        },
        circle: function() {
          return Zl;
        },
        elastic: Jl,
        back: Kl,
        bounce: function() {
          return tc;
        }
      }), Ul = l.map({
        in: Pt,
        out: hu,
        "in-out": du,
        "out-in": function(t) {
          return du(hu(t));
        }
      });
      l.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, r = e >= 0 ? t.slice(e + 1) : "in";
        return n = Bl.get(n) || fu, r = Ul.get(r) || Pt, Hl(r(n.apply(null, w.call(arguments, 1))));
      };
      function Hl(t) {
        return function(e) {
          return e <= 0 ? 0 : e >= 1 ? 1 : t(e);
        };
      }
      function hu(t) {
        return function(e) {
          return 1 - t(1 - e);
        };
      }
      function du(t) {
        return function(e) {
          return 0.5 * (e < 0.5 ? t(2 * e) : 2 - t(2 - 2 * e));
        };
      }
      function Vl(t) {
        return t * t;
      }
      function Gl(t) {
        return t * t * t;
      }
      function Yl(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var e = t * t, n = e * t;
        return 4 * (t < 0.5 ? n : 3 * (t - e) + n - 0.75);
      }
      function Xl(t) {
        return function(e) {
          return Math.pow(e, t);
        };
      }
      function Wl(t) {
        return 1 - Math.cos(t * Lt);
      }
      function Ql(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function Zl(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function Jl(t, e) {
        var n;
        return arguments.length < 2 && (e = 0.45), arguments.length ? n = e / ie * Math.asin(1 / t) : (t = 1, n = e / 4), function(r) {
          return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - n) * ie / e);
        };
      }
      function Kl(t) {
        return t || (t = 1.70158), function(e) {
          return e * e * ((t + 1) * e - t);
        };
      }
      function tc(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      l.interpolateHcl = ec;
      function ec(t, e) {
        t = l.hcl(t), e = l.hcl(e);
        var n = t.h, r = t.c, i = t.l, o = e.h - n, u = e.c - r, a = e.l - i;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.c : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return wi(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      l.interpolateHsl = nc;
      function nc(t, e) {
        t = l.hsl(t), e = l.hsl(e);
        var n = t.h, r = t.s, i = t.l, o = e.h - n, u = e.s - r, a = e.l - i;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.s : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return yi(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      l.interpolateLab = rc;
      function rc(t, e) {
        t = l.lab(t), e = l.lab(e);
        var n = t.l, r = t.a, i = t.b, o = e.l - n, u = e.a - r, a = e.b - i;
        return function(s) {
          return ta(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      l.interpolateRound = pu;
      function pu(t, e) {
        return e -= t, function(n) {
          return Math.round(t + e * n);
        };
      }
      l.transform = function(t) {
        var e = z.createElementNS(l.ns.prefix.svg, "g");
        return (l.transform = function(n) {
          if (n != null) {
            e.setAttribute("transform", n);
            var r = e.transform.baseVal.consolidate();
          }
          return new gu(r ? r.matrix : oc);
        })(t);
      };
      function gu(t) {
        var e = [t.a, t.b], n = [t.c, t.d], r = vu(e), i = mu(e, n), o = vu(ic(n, e, -i)) || 0;
        e[0] * n[1] < n[0] * e[1] && (e[0] *= -1, e[1] *= -1, r *= -1, i *= -1), this.rotate = (r ? Math.atan2(e[1], e[0]) : Math.atan2(-n[0], n[1])) * Rt, this.translate = [t.e, t.f], this.scale = [r, o], this.skew = o ? Math.atan2(i, o) * Rt : 0;
      }
      gu.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function mu(t, e) {
        return t[0] * e[0] + t[1] * e[1];
      }
      function vu(t) {
        var e = Math.sqrt(mu(t, t));
        return e && (t[0] /= e, t[1] /= e), e;
      }
      function ic(t, e, n) {
        return t[0] += n * e[0], t[1] += n * e[1], t;
      }
      var oc = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      l.interpolateTransform = yu;
      function Nn(t) {
        return t.length ? t.pop() + "," : "";
      }
      function ac(t, e, n, r) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var i = n.push("translate(", null, ",", null, ")");
          r.push({
            i: i - 4,
            x: qe(t[0], e[0])
          }, {
            i: i - 2,
            x: qe(t[1], e[1])
          });
        } else (e[0] || e[1]) && n.push("translate(" + e + ")");
      }
      function uc(t, e, n, r) {
        t !== e ? (t - e > 180 ? e += 360 : e - t > 180 && (t += 360), r.push({
          i: n.push(Nn(n) + "rotate(", null, ")") - 2,
          x: qe(t, e)
        })) : e && n.push(Nn(n) + "rotate(" + e + ")");
      }
      function sc(t, e, n, r) {
        t !== e ? r.push({
          i: n.push(Nn(n) + "skewX(", null, ")") - 2,
          x: qe(t, e)
        }) : e && n.push(Nn(n) + "skewX(" + e + ")");
      }
      function lc(t, e, n, r) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var i = n.push(Nn(n) + "scale(", null, ",", null, ")");
          r.push({
            i: i - 4,
            x: qe(t[0], e[0])
          }, {
            i: i - 2,
            x: qe(t[1], e[1])
          });
        } else (e[0] !== 1 || e[1] !== 1) && n.push(Nn(n) + "scale(" + e + ")");
      }
      function yu(t, e) {
        var n = [], r = [];
        return t = l.transform(t), e = l.transform(e), ac(t.translate, e.translate, n, r), uc(t.rotate, e.rotate, n, r), sc(t.skew, e.skew, n, r), lc(t.scale, e.scale, n, r), t = e = null, function(i) {
          for (var o = -1, u = r.length, a; ++o < u; ) n[(a = r[o]).i] = a.x(i);
          return n.join("");
        };
      }
      function cc(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return (n - t) / e;
        };
      }
      function fc(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return Math.max(0, Math.min(1, (n - t) / e));
        };
      }
      l.layout = {}, l.layout.bundle = function() {
        return function(t) {
          for (var e = [], n = -1, r = t.length; ++n < r; ) e.push(hc(t[n]));
          return e;
        };
      };
      function hc(t) {
        for (var e = t.source, n = t.target, r = dc(e, n), i = [e]; e !== r; )
          e = e.parent, i.push(e);
        for (var o = i.length; n !== r; )
          i.splice(o, 0, n), n = n.parent;
        return i;
      }
      function _u(t) {
        for (var e = [], n = t.parent; n != null; )
          e.push(t), t = n, n = n.parent;
        return e.push(t), e;
      }
      function dc(t, e) {
        if (t === e) return t;
        for (var n = _u(t), r = _u(e), i = n.pop(), o = r.pop(), u = null; i === o; )
          u = i, i = n.pop(), o = r.pop();
        return u;
      }
      l.layout.chord = function() {
        var t = {}, e, n, r, i, o = 0, u, a, s;
        function c() {
          var h = {}, p = [], v = l.range(i), M = [], g, m, y, x, _;
          for (e = [], n = [], g = 0, x = -1; ++x < i; ) {
            for (m = 0, _ = -1; ++_ < i; )
              m += r[x][_];
            p.push(m), M.push(l.range(i)), g += m;
          }
          for (u && v.sort(function(H, I) {
            return u(p[H], p[I]);
          }), a && M.forEach(function(H, I) {
            H.sort(function(j, N) {
              return a(r[I][j], r[I][N]);
            });
          }), g = (ie - o * i) / g, m = 0, x = -1; ++x < i; ) {
            for (y = m, _ = -1; ++_ < i; ) {
              var b = v[x], A = M[b][_], C = r[b][A], k = m, S = m += C * g;
              h[b + "-" + A] = {
                index: b,
                subindex: A,
                startAngle: k,
                endAngle: S,
                value: C
              };
            }
            n[b] = {
              index: b,
              startAngle: y,
              endAngle: m,
              value: p[b]
            }, m += o;
          }
          for (x = -1; ++x < i; )
            for (_ = x - 1; ++_ < i; ) {
              var R = h[x + "-" + _], L = h[_ + "-" + x];
              (R.value || L.value) && e.push(R.value < L.value ? {
                source: L,
                target: R
              } : {
                source: R,
                target: L
              });
            }
          s && f();
        }
        function f() {
          e.sort(function(h, p) {
            return s((h.source.value + h.target.value) / 2, (p.source.value + p.target.value) / 2);
          });
        }
        return t.matrix = function(h) {
          return arguments.length ? (i = (r = h) && r.length, e = n = null, t) : r;
        }, t.padding = function(h) {
          return arguments.length ? (o = h, e = n = null, t) : o;
        }, t.sortGroups = function(h) {
          return arguments.length ? (u = h, e = n = null, t) : u;
        }, t.sortSubgroups = function(h) {
          return arguments.length ? (a = h, e = null, t) : a;
        }, t.sortChords = function(h) {
          return arguments.length ? (s = h, e && f(), t) : s;
        }, t.chords = function() {
          return e || c(), e;
        }, t.groups = function() {
          return n || c(), n;
        }, t;
      }, l.layout.force = function() {
        var t = {}, e = l.dispatch("start", "tick", "end"), n, r = [1, 1], i, o, u = 0.9, a = yc, s = _c, c = -30, f = wc, h = 0.1, p = 0.64, v = [], M = [], g, m, y;
        function x(b) {
          return function(A, C, k, S) {
            if (A.point !== b) {
              var R = A.cx - b.x, L = A.cy - b.y, H = S - C, I = R * R + L * L;
              if (H * H / p < I) {
                if (I < f) {
                  var j = A.charge / I;
                  b.px -= R * j, b.py -= L * j;
                }
                return !0;
              }
              if (A.point && I && I < f) {
                var j = A.pointCharge / I;
                b.px -= R * j, b.py -= L * j;
              }
            }
            return !A.charge;
          };
        }
        t.tick = function() {
          if ((o *= 0.99) < 5e-3)
            return n = null, e.end({
              type: "end",
              alpha: o = 0
            }), !0;
          var b = v.length, A = M.length, C, k, S, R, L, H, I, j, N;
          for (k = 0; k < A; ++k)
            S = M[k], R = S.source, L = S.target, j = L.x - R.x, N = L.y - R.y, (H = j * j + N * N) && (H = o * m[k] * ((H = Math.sqrt(H)) - g[k]) / H, j *= H, N *= H, L.x -= j * (I = R.weight + L.weight ? R.weight / (R.weight + L.weight) : 0.5), L.y -= N * I, R.x += j * (I = 1 - I), R.y += N * I);
          if ((I = o * h) && (j = r[0] / 2, N = r[1] / 2, k = -1, I))
            for (; ++k < b; )
              S = v[k], S.x += (j - S.x) * I, S.y += (N - S.y) * I;
          if (c)
            for (wu(C = l.geom.quadtree(v), o, y), k = -1; ++k < b; )
              (S = v[k]).fixed || C.visit(x(S));
          for (k = -1; ++k < b; )
            S = v[k], S.fixed ? (S.x = S.px, S.y = S.py) : (S.x -= (S.px - (S.px = S.x)) * u, S.y -= (S.py - (S.py = S.y)) * u);
          e.tick({
            type: "tick",
            alpha: o
          });
        }, t.nodes = function(b) {
          return arguments.length ? (v = b, t) : v;
        }, t.links = function(b) {
          return arguments.length ? (M = b, t) : M;
        }, t.size = function(b) {
          return arguments.length ? (r = b, t) : r;
        }, t.linkDistance = function(b) {
          return arguments.length ? (a = typeof b == "function" ? b : +b, t) : a;
        }, t.distance = t.linkDistance, t.linkStrength = function(b) {
          return arguments.length ? (s = typeof b == "function" ? b : +b, t) : s;
        }, t.friction = function(b) {
          return arguments.length ? (u = +b, t) : u;
        }, t.charge = function(b) {
          return arguments.length ? (c = typeof b == "function" ? b : +b, t) : c;
        }, t.chargeDistance = function(b) {
          return arguments.length ? (f = b * b, t) : Math.sqrt(f);
        }, t.gravity = function(b) {
          return arguments.length ? (h = +b, t) : h;
        }, t.theta = function(b) {
          return arguments.length ? (p = b * b, t) : Math.sqrt(p);
        }, t.alpha = function(b) {
          return arguments.length ? (b = +b, o ? b > 0 ? o = b : (n.c = null, n.t = NaN, n = null, e.end({
            type: "end",
            alpha: o = 0
          })) : b > 0 && (e.start({
            type: "start",
            alpha: o = b
          }), n = mr(t.tick)), t) : o;
        }, t.start = function() {
          var b, A = v.length, C = M.length, k = r[0], S = r[1], R, L;
          for (b = 0; b < A; ++b)
            (L = v[b]).index = b, L.weight = 0;
          for (b = 0; b < C; ++b)
            L = M[b], typeof L.source == "number" && (L.source = v[L.source]), typeof L.target == "number" && (L.target = v[L.target]), ++L.source.weight, ++L.target.weight;
          for (b = 0; b < A; ++b)
            L = v[b], isNaN(L.x) && (L.x = H("x", k)), isNaN(L.y) && (L.y = H("y", S)), isNaN(L.px) && (L.px = L.x), isNaN(L.py) && (L.py = L.y);
          if (g = [], typeof a == "function") for (b = 0; b < C; ++b) g[b] = +a.call(this, M[b], b);
          else for (b = 0; b < C; ++b) g[b] = a;
          if (m = [], typeof s == "function") for (b = 0; b < C; ++b) m[b] = +s.call(this, M[b], b);
          else for (b = 0; b < C; ++b) m[b] = s;
          if (y = [], typeof c == "function") for (b = 0; b < A; ++b) y[b] = +c.call(this, v[b], b);
          else for (b = 0; b < A; ++b) y[b] = c;
          function H(I, j) {
            if (!R) {
              for (R = new Array(A), D = 0; D < A; ++D)
                R[D] = [];
              for (D = 0; D < C; ++D) {
                var N = M[D];
                R[N.source.index].push(N.target), R[N.target.index].push(N.source);
              }
            }
            for (var P = R[b], D = -1, T = P.length, q; ++D < T; ) if (!isNaN(q = P[D][I])) return q;
            return Math.random() * j;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (i || (i = l.behavior.drag().origin(Pt).on("dragstart.force", pc).on("drag.force", _).on("dragend.force", gc)), !arguments.length) return i;
          this.on("mouseover.force", mc).on("mouseout.force", vc).call(i);
        };
        function _(b) {
          b.px = l.event.x, b.py = l.event.y, t.resume();
        }
        return l.rebind(t, e, "on");
      };
      function pc(t) {
        t.fixed |= 2;
      }
      function gc(t) {
        t.fixed &= -7;
      }
      function mc(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function vc(t) {
        t.fixed &= -5;
      }
      function wu(t, e, n) {
        var r = 0, i = 0;
        if (t.charge = 0, !t.leaf)
          for (var o = t.nodes, u = o.length, a = -1, s; ++a < u; )
            s = o[a], s != null && (wu(s, e, n), t.charge += s.charge, r += s.charge * s.cx, i += s.charge * s.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var c = e * n[t.point.index];
          t.charge += t.pointCharge = c, r += c * t.point.x, i += c * t.point.y;
        }
        t.cx = r / t.charge, t.cy = i / t.charge;
      }
      var yc = 20, _c = 1, wc = 1 / 0;
      l.layout.hierarchy = function() {
        var t = xc, e = bc, n = Mc;
        function r(i) {
          var o = [i], u = [], a;
          for (i.depth = 0; (a = o.pop()) != null; )
            if (u.push(a), (c = e.call(r, a, a.depth)) && (s = c.length)) {
              for (var s, c, f; --s >= 0; )
                o.push(f = c[s]), f.parent = a, f.depth = a.depth + 1;
              n && (a.value = 0), a.children = c;
            } else
              n && (a.value = +n.call(r, a, a.depth) || 0), delete a.children;
          return ke(i, function(h) {
            var p, v;
            t && (p = h.children) && p.sort(t), n && (v = h.parent) && (v.value += h.value);
          }), u;
        }
        return r.sort = function(i) {
          return arguments.length ? (t = i, r) : t;
        }, r.children = function(i) {
          return arguments.length ? (e = i, r) : e;
        }, r.value = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r.revalue = function(i) {
          return n && (Jn(i, function(o) {
            o.children && (o.value = 0);
          }), ke(i, function(o) {
            var u;
            o.children || (o.value = +n.call(r, o, o.depth) || 0), (u = o.parent) && (u.value += o.value);
          })), i;
        }, r;
      };
      function Zn(t, e) {
        return l.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = Sc, t;
      }
      function Jn(t, e) {
        for (var n = [t]; (t = n.pop()) != null; )
          if (e(t), (i = t.children) && (r = i.length))
            for (var r, i; --r >= 0; ) n.push(i[r]);
      }
      function ke(t, e) {
        for (var n = [t], r = []; (t = n.pop()) != null; )
          if (r.push(t), (u = t.children) && (o = u.length))
            for (var i = -1, o, u; ++i < o; ) n.push(u[i]);
        for (; (t = r.pop()) != null; )
          e(t);
      }
      function bc(t) {
        return t.children;
      }
      function Mc(t) {
        return t.value;
      }
      function xc(t, e) {
        return e.value - t.value;
      }
      function Sc(t) {
        return l.merge(t.map(function(e) {
          return (e.children || []).map(function(n) {
            return {
              source: e,
              target: n
            };
          });
        }));
      }
      l.layout.partition = function() {
        var t = l.layout.hierarchy(), e = [1, 1];
        function n(o, u, a, s) {
          var c = o.children;
          if (o.x = u, o.y = o.depth * s, o.dx = a, o.dy = s, c && (h = c.length)) {
            var f = -1, h, p, v;
            for (a = o.value ? a / o.value : 0; ++f < h; )
              n(p = c[f], u, v = p.value * a, s), u += v;
          }
        }
        function r(o) {
          var u = o.children, a = 0;
          if (u && (c = u.length))
            for (var s = -1, c; ++s < c; ) a = Math.max(a, r(u[s]));
          return 1 + a;
        }
        function i(o, u) {
          var a = t.call(this, o, u);
          return n(a[0], 0, e[0], e[1] / r(a[0])), a;
        }
        return i.size = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, Zn(i, t);
      }, l.layout.pie = function() {
        var t = Number, e = bu, n = 0, r = ie, i = 0;
        function o(u) {
          var a = u.length, s = u.map(function(x, _) {
            return +t.call(o, x, _);
          }), c = +(typeof n == "function" ? n.apply(this, arguments) : n), f = (typeof r == "function" ? r.apply(this, arguments) : r) - c, h = Math.min(Math.abs(f) / a, +(typeof i == "function" ? i.apply(this, arguments) : i)), p = h * (f < 0 ? -1 : 1), v = l.sum(s), M = v ? (f - a * p) / v : 0, g = l.range(a), m = [], y;
          return e != null && g.sort(e === bu ? function(x, _) {
            return s[_] - s[x];
          } : function(x, _) {
            return e(u[x], u[_]);
          }), g.forEach(function(x) {
            m[x] = {
              data: u[x],
              value: y = s[x],
              startAngle: c,
              endAngle: c += y * M + p,
              padAngle: h
            };
          }), m;
        }
        return o.value = function(u) {
          return arguments.length ? (t = u, o) : t;
        }, o.sort = function(u) {
          return arguments.length ? (e = u, o) : e;
        }, o.startAngle = function(u) {
          return arguments.length ? (n = u, o) : n;
        }, o.endAngle = function(u) {
          return arguments.length ? (r = u, o) : r;
        }, o.padAngle = function(u) {
          return arguments.length ? (i = u, o) : i;
        }, o;
      };
      var bu = {};
      l.layout.stack = function() {
        var t = Pt, e = Ki, n = to, r = Ec, i = kc, o = Cc;
        function u(a, s) {
          if (!(M = a.length)) return a;
          var c = a.map(function(x, _) {
            return t.call(u, x, _);
          }), f = c.map(function(x) {
            return x.map(function(_, b) {
              return [i.call(u, _, b), o.call(u, _, b)];
            });
          }), h = e.call(u, f, s);
          c = l.permute(c, h), f = l.permute(f, h);
          var p = n.call(u, f, s), v = c[0].length, M, g, m, y;
          for (m = 0; m < v; ++m)
            for (r.call(u, c[0][m], y = p[m], f[0][m][1]), g = 1; g < M; ++g)
              r.call(u, c[g][m], y += f[g - 1][m][1], f[g][m][1]);
          return a;
        }
        return u.values = function(a) {
          return arguments.length ? (t = a, u) : t;
        }, u.order = function(a) {
          return arguments.length ? (e = typeof a == "function" ? a : Ac.get(a) || Ki, u) : e;
        }, u.offset = function(a) {
          return arguments.length ? (n = typeof a == "function" ? a : zc.get(a) || to, u) : n;
        }, u.x = function(a) {
          return arguments.length ? (i = a, u) : i;
        }, u.y = function(a) {
          return arguments.length ? (o = a, u) : o;
        }, u.out = function(a) {
          return arguments.length ? (r = a, u) : r;
        }, u;
      };
      function kc(t) {
        return t.x;
      }
      function Cc(t) {
        return t.y;
      }
      function Ec(t, e, n) {
        t.y0 = e, t.y = n;
      }
      var Ac = l.map({
        "inside-out": function(t) {
          var e = t.length, n, r, i = t.map(Nc), o = t.map(Tc), u = l.range(e).sort(function(h, p) {
            return i[h] - i[p];
          }), a = 0, s = 0, c = [], f = [];
          for (n = 0; n < e; ++n)
            r = u[n], a < s ? (a += o[r], c.push(r)) : (s += o[r], f.push(r));
          return f.reverse().concat(c);
        },
        reverse: function(t) {
          return l.range(t.length).reverse();
        },
        default: Ki
      }), zc = l.map({
        silhouette: function(t) {
          var e = t.length, n = t[0].length, r = [], i = 0, o, u, a, s = [];
          for (u = 0; u < n; ++u) {
            for (o = 0, a = 0; o < e; o++) a += t[o][u][1];
            a > i && (i = a), r.push(a);
          }
          for (u = 0; u < n; ++u)
            s[u] = (i - r[u]) / 2;
          return s;
        },
        wiggle: function(t) {
          var e = t.length, n = t[0], r = n.length, i, o, u, a, s, c, f, h, p, v = [];
          for (v[0] = h = p = 0, o = 1; o < r; ++o) {
            for (i = 0, a = 0; i < e; ++i) a += t[i][o][1];
            for (i = 0, s = 0, f = n[o][0] - n[o - 1][0]; i < e; ++i) {
              for (u = 0, c = (t[i][o][1] - t[i][o - 1][1]) / (2 * f); u < i; ++u)
                c += (t[u][o][1] - t[u][o - 1][1]) / f;
              s += c * t[i][o][1];
            }
            v[o] = h -= a ? s / a * f : 0, h < p && (p = h);
          }
          for (o = 0; o < r; ++o) v[o] -= p;
          return v;
        },
        expand: function(t) {
          var e = t.length, n = t[0].length, r = 1 / e, i, o, u, a = [];
          for (o = 0; o < n; ++o) {
            for (i = 0, u = 0; i < e; i++) u += t[i][o][1];
            if (u) for (i = 0; i < e; i++) t[i][o][1] /= u;
            else for (i = 0; i < e; i++) t[i][o][1] = r;
          }
          for (o = 0; o < n; ++o) a[o] = 0;
          return a;
        },
        zero: to
      });
      function Ki(t) {
        return l.range(t.length);
      }
      function to(t) {
        for (var e = -1, n = t[0].length, r = []; ++e < n; ) r[e] = 0;
        return r;
      }
      function Nc(t) {
        for (var e = 1, n = 0, r = t[0][1], i, o = t.length; e < o; ++e)
          (i = t[e][1]) > r && (n = e, r = i);
        return n;
      }
      function Tc(t) {
        return t.reduce(Rc, 0);
      }
      function Rc(t, e) {
        return t + e[1];
      }
      l.layout.histogram = function() {
        var t = !0, e = Number, n = Lc, r = Pc;
        function i(o, p) {
          for (var a = [], s = o.map(e, this), c = n.call(this, s, p), f = r.call(this, c, s, p), h, p = -1, v = s.length, M = f.length - 1, g = t ? 1 : 1 / v, m; ++p < M; )
            h = a[p] = [], h.dx = f[p + 1] - (h.x = f[p]), h.y = 0;
          if (M > 0)
            for (p = -1; ++p < v; )
              m = s[p], m >= c[0] && m <= c[1] && (h = a[l.bisect(f, m, 1, M) - 1], h.y += g, h.push(o[p]));
          return a;
        }
        return i.value = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, i.range = function(o) {
          return arguments.length ? (n = zt(o), i) : n;
        }, i.bins = function(o) {
          return arguments.length ? (r = typeof o == "number" ? function(u) {
            return Mu(u, o);
          } : zt(o), i) : r;
        }, i.frequency = function(o) {
          return arguments.length ? (t = !!o, i) : t;
        }, i;
      };
      function Pc(t, e) {
        return Mu(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function Mu(t, e) {
        for (var n = -1, r = +t[0], i = (t[1] - r) / e, o = []; ++n <= e; ) o[n] = i * n + r;
        return o;
      }
      function Lc(t) {
        return [l.min(t), l.max(t)];
      }
      l.layout.pack = function() {
        var t = l.layout.hierarchy().sort(qc), e = 0, n = [1, 1], r;
        function i(o, u) {
          var a = t.call(this, o, u), s = a[0], c = n[0], f = n[1], h = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
            return r;
          };
          if (s.x = s.y = 0, ke(s, function(v) {
            v.r = +h(v.value);
          }), ke(s, ku), e) {
            var p = e * (r ? 1 : Math.max(2 * s.r / c, 2 * s.r / f)) / 2;
            ke(s, function(v) {
              v.r += p;
            }), ke(s, ku), ke(s, function(v) {
              v.r -= p;
            });
          }
          return Cu(s, c / 2, f / 2, r ? 1 : 1 / Math.max(2 * s.r / c, 2 * s.r / f)), a;
        }
        return i.size = function(o) {
          return arguments.length ? (n = o, i) : n;
        }, i.radius = function(o) {
          return arguments.length ? (r = o == null || typeof o == "function" ? o : +o, i) : r;
        }, i.padding = function(o) {
          return arguments.length ? (e = +o, i) : e;
        }, Zn(i, t);
      };
      function qc(t, e) {
        return t.value - e.value;
      }
      function eo(t, e) {
        var n = t._pack_next;
        t._pack_next = e, e._pack_prev = t, e._pack_next = n, n._pack_prev = e;
      }
      function xu(t, e) {
        t._pack_next = e, e._pack_prev = t;
      }
      function Su(t, e) {
        var n = e.x - t.x, r = e.y - t.y, i = t.r + e.r;
        return 0.999 * i * i > n * n + r * r;
      }
      function ku(t) {
        if (!(e = t.children) || !(p = e.length)) return;
        var e, n = 1 / 0, r = -1 / 0, i = 1 / 0, o = -1 / 0, u, a, s, c, f, h, p;
        function v(b) {
          n = Math.min(b.x - b.r, n), r = Math.max(b.x + b.r, r), i = Math.min(b.y - b.r, i), o = Math.max(b.y + b.r, o);
        }
        if (e.forEach(Dc), u = e[0], u.x = -u.r, u.y = 0, v(u), p > 1 && (a = e[1], a.x = a.r, a.y = 0, v(a), p > 2))
          for (s = e[2], Eu(u, a, s), v(s), eo(u, s), u._pack_prev = s, eo(s, a), a = u._pack_next, c = 3; c < p; c++) {
            Eu(u, a, s = e[c]);
            var M = 0, g = 1, m = 1;
            for (f = a._pack_next; f !== a; f = f._pack_next, g++)
              if (Su(f, s)) {
                M = 1;
                break;
              }
            if (M == 1)
              for (h = u._pack_prev; h !== f._pack_prev && !Su(h, s); h = h._pack_prev, m++)
                ;
            M ? (g < m || g == m && a.r < u.r ? xu(u, a = f) : xu(u = h, a), c--) : (eo(u, s), a = s, v(s));
          }
        var y = (n + r) / 2, x = (i + o) / 2, _ = 0;
        for (c = 0; c < p; c++)
          s = e[c], s.x -= y, s.y -= x, _ = Math.max(_, s.r + Math.sqrt(s.x * s.x + s.y * s.y));
        t.r = _, e.forEach(Oc);
      }
      function Dc(t) {
        t._pack_next = t._pack_prev = t;
      }
      function Oc(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function Cu(t, e, n, r) {
        var i = t.children;
        if (t.x = e += r * t.x, t.y = n += r * t.y, t.r *= r, i)
          for (var o = -1, u = i.length; ++o < u; ) Cu(i[o], e, n, r);
      }
      function Eu(t, e, n) {
        var r = t.r + n.r, i = e.x - t.x, o = e.y - t.y;
        if (r && (i || o)) {
          var u = e.r + n.r, a = i * i + o * o;
          u *= u, r *= r;
          var s = 0.5 + (r - u) / (2 * a), c = Math.sqrt(Math.max(0, 2 * u * (r + a) - (r -= a) * r - u * u)) / (2 * a);
          n.x = t.x + s * i + c * o, n.y = t.y + s * o - c * i;
        } else
          n.x = t.x + r, n.y = t.y;
      }
      l.layout.tree = function() {
        var t = l.layout.hierarchy().sort(null).value(null), e = Au, n = [1, 1], r = null;
        function i(f, h) {
          var p = t.call(this, f, h), v = p[0], M = o(v);
          if (ke(M, u), M.parent.m = -M.z, Jn(M, a), r) Jn(v, c);
          else {
            var g = v, m = v, y = v;
            Jn(v, function(A) {
              A.x < g.x && (g = A), A.x > m.x && (m = A), A.depth > y.depth && (y = A);
            });
            var x = e(g, m) / 2 - g.x, _ = n[0] / (m.x + e(m, g) / 2 + x), b = n[1] / (y.depth || 1);
            Jn(v, function(A) {
              A.x = (A.x + x) * _, A.y = A.depth * b;
            });
          }
          return p;
        }
        function o(f) {
          for (var h = {
            A: null,
            children: [f]
          }, p = [h], v; (v = p.pop()) != null; )
            for (var M = v.children, g, m = 0, y = M.length; m < y; ++m)
              p.push((M[m] = g = {
                _: M[m],
                parent: v,
                children: (g = M[m].children) && g.slice() || [],
                A: null,
                a: null,
                z: 0,
                m: 0,
                c: 0,
                s: 0,
                t: null,
                i: m
              }).a = g);
          return h.children[0];
        }
        function u(f) {
          var h = f.children, p = f.parent.children, v = f.i ? p[f.i - 1] : null;
          if (h.length) {
            Ic(f);
            var M = (h[0].z + h[h.length - 1].z) / 2;
            v ? (f.z = v.z + e(f._, v._), f.m = f.z - M) : f.z = M;
          } else v && (f.z = v.z + e(f._, v._));
          f.parent.A = s(f, v, f.parent.A || p[0]);
        }
        function a(f) {
          f._.x = f.z + f.parent.m, f.m += f.parent.m;
        }
        function s(f, h, p) {
          if (h) {
            for (var v = f, M = f, g = h, m = v.parent.children[0], y = v.m, x = M.m, _ = g.m, b = m.m, A; g = ro(g), v = no(v), g && v; )
              m = no(m), M = ro(M), M.a = f, A = g.z + _ - v.z - y + e(g._, v._), A > 0 && (Fc($c(g, f, p), f, A), y += A, x += A), _ += g.m, y += v.m, b += m.m, x += M.m;
            g && !ro(M) && (M.t = g, M.m += _ - x), v && !no(m) && (m.t = v, m.m += y - b, p = f);
          }
          return p;
        }
        function c(f) {
          f.x *= n[0], f.y = f.depth * n[1];
        }
        return i.separation = function(f) {
          return arguments.length ? (e = f, i) : e;
        }, i.size = function(f) {
          return arguments.length ? (r = (n = f) == null ? c : null, i) : r ? null : n;
        }, i.nodeSize = function(f) {
          return arguments.length ? (r = (n = f) == null ? null : c, i) : r ? n : null;
        }, Zn(i, t);
      };
      function Au(t, e) {
        return t.parent == e.parent ? 1 : 2;
      }
      function no(t) {
        var e = t.children;
        return e.length ? e[0] : t.t;
      }
      function ro(t) {
        var e = t.children, n;
        return (n = e.length) ? e[n - 1] : t.t;
      }
      function Fc(t, e, n) {
        var r = n / (e.i - t.i);
        e.c -= r, e.s += n, t.c += r, e.z += n, e.m += n;
      }
      function Ic(t) {
        for (var e = 0, n = 0, r = t.children, i = r.length, o; --i >= 0; )
          o = r[i], o.z += e, o.m += e, e += o.s + (n += o.c);
      }
      function $c(t, e, n) {
        return t.a.parent === e.parent ? t.a : n;
      }
      l.layout.cluster = function() {
        var t = l.layout.hierarchy().sort(null).value(null), e = Au, n = [1, 1], r = !1;
        function i(o, u) {
          var a = t.call(this, o, u), s = a[0], c, f = 0;
          ke(s, function(g) {
            var m = g.children;
            m && m.length ? (g.x = Bc(m), g.y = jc(m)) : (g.x = c ? f += e(g, c) : 0, g.y = 0, c = g);
          });
          var h = zu(s), p = Nu(s), v = h.x - e(h, p) / 2, M = p.x + e(p, h) / 2;
          return ke(s, r ? function(g) {
            g.x = (g.x - s.x) * n[0], g.y = (s.y - g.y) * n[1];
          } : function(g) {
            g.x = (g.x - v) / (M - v) * n[0], g.y = (1 - (s.y ? g.y / s.y : 1)) * n[1];
          }), a;
        }
        return i.separation = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, i.size = function(o) {
          return arguments.length ? (r = (n = o) == null, i) : r ? null : n;
        }, i.nodeSize = function(o) {
          return arguments.length ? (r = (n = o) != null, i) : r ? n : null;
        }, Zn(i, t);
      };
      function jc(t) {
        return 1 + l.max(t, function(e) {
          return e.y;
        });
      }
      function Bc(t) {
        return t.reduce(function(e, n) {
          return e + n.x;
        }, 0) / t.length;
      }
      function zu(t) {
        var e = t.children;
        return e && e.length ? zu(e[0]) : t;
      }
      function Nu(t) {
        var e = t.children, n;
        return e && (n = e.length) ? Nu(e[n - 1]) : t;
      }
      l.layout.treemap = function() {
        var t = l.layout.hierarchy(), e = Math.round, n = [1, 1], r = null, i = io, o = !1, u, a = "squarify", s = 0.5 * (1 + Math.sqrt(5));
        function c(g, m) {
          for (var y = -1, x = g.length, _, b; ++y < x; )
            b = (_ = g[y]).value * (m < 0 ? 0 : m), _.area = isNaN(b) || b <= 0 ? 0 : b;
        }
        function f(g) {
          var m = g.children;
          if (m && m.length) {
            var y = i(g), x = [], _ = m.slice(), b, A = 1 / 0, C, k = a === "slice" ? y.dx : a === "dice" ? y.dy : a === "slice-dice" ? g.depth & 1 ? y.dy : y.dx : Math.min(y.dx, y.dy), S;
            for (c(_, y.dx * y.dy / g.value), x.area = 0; (S = _.length) > 0; )
              x.push(b = _[S - 1]), x.area += b.area, a !== "squarify" || (C = p(x, k)) <= A ? (_.pop(), A = C) : (x.area -= x.pop().area, v(x, k, y, !1), k = Math.min(y.dx, y.dy), x.length = x.area = 0, A = 1 / 0);
            x.length && (v(x, k, y, !0), x.length = x.area = 0), m.forEach(f);
          }
        }
        function h(g) {
          var m = g.children;
          if (m && m.length) {
            var y = i(g), x = m.slice(), _, b = [];
            for (c(x, y.dx * y.dy / g.value), b.area = 0; _ = x.pop(); )
              b.push(_), b.area += _.area, _.z != null && (v(b, _.z ? y.dx : y.dy, y, !x.length), b.length = b.area = 0);
            m.forEach(h);
          }
        }
        function p(g, m) {
          for (var y = g.area, x, _ = 0, b = 1 / 0, A = -1, C = g.length; ++A < C; )
            (x = g[A].area) && (x < b && (b = x), x > _ && (_ = x));
          return y *= y, m *= m, y ? Math.max(m * _ * s / y, y / (m * b * s)) : 1 / 0;
        }
        function v(g, m, y, x) {
          var _ = -1, b = g.length, A = y.x, C = y.y, k = m ? e(g.area / m) : 0, S;
          if (m == y.dx) {
            for ((x || k > y.dy) && (k = y.dy); ++_ < b; )
              S = g[_], S.x = A, S.y = C, S.dy = k, A += S.dx = Math.min(y.x + y.dx - A, k ? e(S.area / k) : 0);
            S.z = !0, S.dx += y.x + y.dx - A, y.y += k, y.dy -= k;
          } else {
            for ((x || k > y.dx) && (k = y.dx); ++_ < b; )
              S = g[_], S.x = A, S.y = C, S.dx = k, C += S.dy = Math.min(y.y + y.dy - C, k ? e(S.area / k) : 0);
            S.z = !1, S.dy += y.y + y.dy - C, y.x += k, y.dx -= k;
          }
        }
        function M(g) {
          var m = u || t(g), y = m[0];
          return y.x = y.y = 0, y.value ? (y.dx = n[0], y.dy = n[1]) : y.dx = y.dy = 0, u && t.revalue(y), c([y], y.dx * y.dy / y.value), (u ? h : f)(y), o && (u = m), m;
        }
        return M.size = function(g) {
          return arguments.length ? (n = g, M) : n;
        }, M.padding = function(g) {
          if (!arguments.length) return r;
          function m(_) {
            var b = g.call(M, _, _.depth);
            return b == null ? io(_) : Tu(_, typeof b == "number" ? [b, b, b, b] : b);
          }
          function y(_) {
            return Tu(_, g);
          }
          var x;
          return i = (r = g) == null ? io : (x = typeof g) == "function" ? m : (x === "number" && (g = [g, g, g, g]), y), M;
        }, M.round = function(g) {
          return arguments.length ? (e = g ? Math.round : Number, M) : e != Number;
        }, M.sticky = function(g) {
          return arguments.length ? (o = g, u = null, M) : o;
        }, M.ratio = function(g) {
          return arguments.length ? (s = g, M) : s;
        }, M.mode = function(g) {
          return arguments.length ? (a = g + "", M) : a;
        }, Zn(M, t);
      };
      function io(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function Tu(t, e) {
        var n = t.x + e[3], r = t.y + e[0], i = t.dx - e[1] - e[3], o = t.dy - e[0] - e[2];
        return i < 0 && (n += i / 2, i = 0), o < 0 && (r += o / 2, o = 0), {
          x: n,
          y: r,
          dx: i,
          dy: o
        };
      }
      l.random = {
        normal: function(t, e) {
          var n = arguments.length;
          return n < 2 && (e = 1), n < 1 && (t = 0), function() {
            var r, i, o;
            do
              r = Math.random() * 2 - 1, i = Math.random() * 2 - 1, o = r * r + i * i;
            while (!o || o > 1);
            return t + e * r * Math.sqrt(-2 * Math.log(o) / o);
          };
        },
        logNormal: function() {
          var t = l.random.normal.apply(l, arguments);
          return function() {
            return Math.exp(t());
          };
        },
        bates: function(t) {
          var e = l.random.irwinHall(t);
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
      }, l.scale = {};
      function Tn(t) {
        var e = t[0], n = t[t.length - 1];
        return e < n ? [e, n] : [n, e];
      }
      function Br(t) {
        return t.rangeExtent ? t.rangeExtent() : Tn(t.range());
      }
      function Uc(t, e, n, r) {
        var i = n(t[0], t[1]), o = r(e[0], e[1]);
        return function(u) {
          return o(i(u));
        };
      }
      function Ur(t, e) {
        var n = 0, r = t.length - 1, i = t[n], o = t[r], u;
        return o < i && (u = n, n = r, r = u, u = i, i = o, o = u), t[n] = e.floor(i), t[r] = e.ceil(o), t;
      }
      function Ru(t) {
        return t ? {
          floor: function(e) {
            return Math.floor(e / t) * t;
          },
          ceil: function(e) {
            return Math.ceil(e / t) * t;
          }
        } : Hc;
      }
      var Hc = {
        floor: Pt,
        ceil: Pt
      };
      function Vc(t, e, n, r) {
        var i = [], o = [], u = 0, a = Math.min(t.length, e.length) - 1;
        for (t[a] < t[0] && (t = t.slice().reverse(), e = e.slice().reverse()); ++u <= a; )
          i.push(n(t[u - 1], t[u])), o.push(r(e[u - 1], e[u]));
        return function(s) {
          var c = l.bisect(t, s, 1, a) - 1;
          return o[c](i[c](s));
        };
      }
      l.scale.linear = function() {
        return Pu([0, 1], [0, 1], on, !1);
      };
      function Pu(t, e, n, r) {
        var i, o;
        function u() {
          var s = Math.min(t.length, e.length) > 2 ? Vc : Uc, c = r ? fc : cc;
          return i = s(t, e, c, n), o = s(e, t, c, on), a;
        }
        function a(s) {
          return i(s);
        }
        return a.invert = function(s) {
          return o(s);
        }, a.domain = function(s) {
          return arguments.length ? (t = s.map(Number), u()) : t;
        }, a.range = function(s) {
          return arguments.length ? (e = s, u()) : e;
        }, a.rangeRound = function(s) {
          return a.range(s).interpolate(pu);
        }, a.clamp = function(s) {
          return arguments.length ? (r = s, u()) : r;
        }, a.interpolate = function(s) {
          return arguments.length ? (n = s, u()) : n;
        }, a.ticks = function(s) {
          return ao(t, s);
        }, a.tickFormat = function(s, c) {
          return uo(t, s, c);
        }, a.nice = function(s) {
          return Lu(t, s), u();
        }, a.copy = function() {
          return Pu(t, e, n, r);
        }, u();
      }
      function oo(t, e) {
        return l.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function Lu(t, e) {
        return Ur(t, Ru(Rn(t, e)[2])), Ur(t, Ru(Rn(t, e)[2])), t;
      }
      function Rn(t, e) {
        e == null && (e = 10);
        var n = Tn(t), r = n[1] - n[0], i = Math.pow(10, Math.floor(Math.log(r / e) / Math.LN10)), o = e / r * i;
        return o <= 0.15 ? i *= 10 : o <= 0.35 ? i *= 5 : o <= 0.75 && (i *= 2), n[0] = Math.ceil(n[0] / i) * i, n[1] = Math.floor(n[1] / i) * i + i * 0.5, n[2] = i, n;
      }
      function ao(t, e) {
        return l.range.apply(l, Rn(t, e));
      }
      function uo(t, e, n) {
        var r = Rn(t, e);
        if (n) {
          var i = la.exec(n);
          if (i.shift(), i[8] === "s") {
            var o = l.formatPrefix(Math.max(Y(r[0]), Y(r[1])));
            return i[7] || (i[7] = "." + Hr(o.scale(r[2]))), i[8] = "f", n = l.format(i.join("")), function(u) {
              return n(o.scale(u)) + o.symbol;
            };
          }
          i[7] || (i[7] = "." + Yc(i[8], r)), n = i.join("");
        } else
          n = ",." + Hr(r[2]) + "f";
        return l.format(n);
      }
      var Gc = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function Hr(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Yc(t, e) {
        var n = Hr(e[2]);
        return t in Gc ? Math.abs(n - Hr(Math.max(Y(e[0]), Y(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
      }
      l.scale.log = function() {
        return qu(l.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function qu(t, e, n, r) {
        function i(a) {
          return (n ? Math.log(a < 0 ? 0 : a) : -Math.log(a > 0 ? 0 : -a)) / Math.log(e);
        }
        function o(a) {
          return n ? Math.pow(e, a) : -Math.pow(e, -a);
        }
        function u(a) {
          return t(i(a));
        }
        return u.invert = function(a) {
          return o(t.invert(a));
        }, u.domain = function(a) {
          return arguments.length ? (n = a[0] >= 0, t.domain((r = a.map(Number)).map(i)), u) : r;
        }, u.base = function(a) {
          return arguments.length ? (e = +a, t.domain(r.map(i)), u) : e;
        }, u.nice = function() {
          var a = Ur(r.map(i), n ? Math : Xc);
          return t.domain(a), r = a.map(o), u;
        }, u.ticks = function() {
          var a = Tn(r), s = [], c = a[0], f = a[1], h = Math.floor(i(c)), p = Math.ceil(i(f)), v = e % 1 ? 2 : e;
          if (isFinite(p - h)) {
            if (n) {
              for (; h < p; h++) for (var M = 1; M < v; M++) s.push(o(h) * M);
              s.push(o(h));
            } else
              for (s.push(o(h)); h++ < p; ) for (var M = v - 1; M > 0; M--) s.push(o(h) * M);
            for (h = 0; s[h] < c; h++)
              ;
            for (p = s.length; s[p - 1] > f; p--)
              ;
            s = s.slice(h, p);
          }
          return s;
        }, u.tickFormat = function(a, s) {
          if (!arguments.length) return Du;
          arguments.length < 2 ? s = Du : typeof s != "function" && (s = l.format(s));
          var c = Math.max(1, e * a / u.ticks().length);
          return function(f) {
            var h = f / o(Math.round(i(f)));
            return h * e < e - 0.5 && (h *= e), h <= c ? s(f) : "";
          };
        }, u.copy = function() {
          return qu(t.copy(), e, n, r);
        }, oo(u, t);
      }
      var Du = l.format(".0e"), Xc = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      l.scale.pow = function() {
        return Ou(l.scale.linear(), 1, [0, 1]);
      };
      function Ou(t, e, n) {
        var r = Vr(e), i = Vr(1 / e);
        function o(u) {
          return t(r(u));
        }
        return o.invert = function(u) {
          return i(t.invert(u));
        }, o.domain = function(u) {
          return arguments.length ? (t.domain((n = u.map(Number)).map(r)), o) : n;
        }, o.ticks = function(u) {
          return ao(n, u);
        }, o.tickFormat = function(u, a) {
          return uo(n, u, a);
        }, o.nice = function(u) {
          return o.domain(Lu(n, u));
        }, o.exponent = function(u) {
          return arguments.length ? (r = Vr(e = u), i = Vr(1 / e), t.domain(n.map(r)), o) : e;
        }, o.copy = function() {
          return Ou(t.copy(), e, n);
        }, oo(o, t);
      }
      function Vr(t) {
        return function(e) {
          return e < 0 ? -Math.pow(-e, t) : Math.pow(e, t);
        };
      }
      l.scale.sqrt = function() {
        return l.scale.pow().exponent(0.5);
      }, l.scale.ordinal = function() {
        return Fu([], {
          t: "range",
          a: [[]]
        });
      };
      function Fu(t, e) {
        var n, r, i;
        function o(a) {
          return r[((n.get(a) || (e.t === "range" ? n.set(a, t.push(a)) : NaN)) - 1) % r.length];
        }
        function u(a, s) {
          return l.range(t.length).map(function(c) {
            return a + s * c;
          });
        }
        return o.domain = function(a) {
          if (!arguments.length) return t;
          t = [], n = new At();
          for (var s = -1, c = a.length, f; ++s < c; ) n.has(f = a[s]) || n.set(f, t.push(f));
          return o[e.t].apply(o, e.a);
        }, o.range = function(a) {
          return arguments.length ? (r = a, i = 0, e = {
            t: "range",
            a: arguments
          }, o) : r;
        }, o.rangePoints = function(a, s) {
          arguments.length < 2 && (s = 0);
          var c = a[0], f = a[1], h = t.length < 2 ? (c = (c + f) / 2, 0) : (f - c) / (t.length - 1 + s);
          return r = u(c + h * s / 2, h), i = 0, e = {
            t: "rangePoints",
            a: arguments
          }, o;
        }, o.rangeRoundPoints = function(a, s) {
          arguments.length < 2 && (s = 0);
          var c = a[0], f = a[1], h = t.length < 2 ? (c = f = Math.round((c + f) / 2), 0) : (f - c) / (t.length - 1 + s) | 0;
          return r = u(c + Math.round(h * s / 2 + (f - c - (t.length - 1 + s) * h) / 2), h), i = 0, e = {
            t: "rangeRoundPoints",
            a: arguments
          }, o;
        }, o.rangeBands = function(a, s, c) {
          arguments.length < 2 && (s = 0), arguments.length < 3 && (c = s);
          var f = a[1] < a[0], h = a[f - 0], p = a[1 - f], v = (p - h) / (t.length - s + 2 * c);
          return r = u(h + v * c, v), f && r.reverse(), i = v * (1 - s), e = {
            t: "rangeBands",
            a: arguments
          }, o;
        }, o.rangeRoundBands = function(a, s, c) {
          arguments.length < 2 && (s = 0), arguments.length < 3 && (c = s);
          var f = a[1] < a[0], h = a[f - 0], p = a[1 - f], v = Math.floor((p - h) / (t.length - s + 2 * c));
          return r = u(h + Math.round((p - h - (t.length - s) * v) / 2), v), f && r.reverse(), i = Math.round(v * (1 - s)), e = {
            t: "rangeRoundBands",
            a: arguments
          }, o;
        }, o.rangeBand = function() {
          return i;
        }, o.rangeExtent = function() {
          return Tn(e.a[0]);
        }, o.copy = function() {
          return Fu(t, e);
        }, o.domain(t);
      }
      l.scale.category10 = function() {
        return l.scale.ordinal().range(Wc);
      }, l.scale.category20 = function() {
        return l.scale.ordinal().range(Qc);
      }, l.scale.category20b = function() {
        return l.scale.ordinal().range(Zc);
      }, l.scale.category20c = function() {
        return l.scale.ordinal().range(Jc);
      };
      var Wc = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(sr), Qc = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(sr), Zc = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(sr), Jc = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(sr);
      l.scale.quantile = function() {
        return Iu([], []);
      };
      function Iu(t, e) {
        var n;
        function r() {
          var o = 0, u = e.length;
          for (n = []; ++o < u; ) n[o - 1] = l.quantile(t, o / u);
          return i;
        }
        function i(o) {
          if (!isNaN(o = +o)) return e[l.bisect(n, o)];
        }
        return i.domain = function(o) {
          return arguments.length ? (t = o.map(ct).filter(nt).sort(ot), r()) : t;
        }, i.range = function(o) {
          return arguments.length ? (e = o, r()) : e;
        }, i.quantiles = function() {
          return n;
        }, i.invertExtent = function(o) {
          return o = e.indexOf(o), o < 0 ? [NaN, NaN] : [o > 0 ? n[o - 1] : t[0], o < n.length ? n[o] : t[t.length - 1]];
        }, i.copy = function() {
          return Iu(t, e);
        }, r();
      }
      l.scale.quantize = function() {
        return $u(0, 1, [0, 1]);
      };
      function $u(t, e, n) {
        var r, i;
        function o(a) {
          return n[Math.max(0, Math.min(i, Math.floor(r * (a - t))))];
        }
        function u() {
          return r = n.length / (e - t), i = n.length - 1, o;
        }
        return o.domain = function(a) {
          return arguments.length ? (t = +a[0], e = +a[a.length - 1], u()) : [t, e];
        }, o.range = function(a) {
          return arguments.length ? (n = a, u()) : n;
        }, o.invertExtent = function(a) {
          return a = n.indexOf(a), a = a < 0 ? NaN : a / r + t, [a, a + 1 / r];
        }, o.copy = function() {
          return $u(t, e, n);
        }, u();
      }
      l.scale.threshold = function() {
        return ju([0.5], [0, 1]);
      };
      function ju(t, e) {
        function n(r) {
          if (r <= r) return e[l.bisect(t, r)];
        }
        return n.domain = function(r) {
          return arguments.length ? (t = r, n) : t;
        }, n.range = function(r) {
          return arguments.length ? (e = r, n) : e;
        }, n.invertExtent = function(r) {
          return r = e.indexOf(r), [t[r - 1], t[r]];
        }, n.copy = function() {
          return ju(t, e);
        }, n;
      }
      l.scale.identity = function() {
        return Bu([0, 1]);
      };
      function Bu(t) {
        function e(n) {
          return +n;
        }
        return e.invert = e, e.domain = e.range = function(n) {
          return arguments.length ? (t = n.map(e), e) : t;
        }, e.ticks = function(n) {
          return ao(t, n);
        }, e.tickFormat = function(n, r) {
          return uo(t, n, r);
        }, e.copy = function() {
          return Bu(t);
        }, e;
      }
      l.svg = {};
      function Kc() {
        return 0;
      }
      l.svg.arc = function() {
        var t = tf, e = ef, n = Kc, r = Gr, i = Uu, o = Hu, u = nf;
        function a() {
          var c = Math.max(0, +t.apply(this, arguments)), f = Math.max(0, +e.apply(this, arguments)), h = i.apply(this, arguments) - Lt, p = o.apply(this, arguments) - Lt, v = Math.abs(p - h), M = h > p ? 0 : 1;
          if (f < c && (g = f, f = c, c = g), v >= Os) return s(f, M) + (c ? s(c, 1 - M) : "") + "Z";
          var g, m, y, x, _ = 0, b = 0, A, C, k, S, R, L, H, I, j = [];
          if ((x = (+u.apply(this, arguments) || 0) / 2) && (y = r === Gr ? Math.sqrt(c * c + f * f) : +r.apply(this, arguments), M || (b *= -1), f && (b = $e(y / f * Math.sin(x))), c && (_ = $e(y / c * Math.sin(x)))), f) {
            A = f * Math.cos(h + b), C = f * Math.sin(h + b), k = f * Math.cos(p - b), S = f * Math.sin(p - b);
            var N = Math.abs(p - h - 2 * b) <= dt ? 0 : 1;
            if (b && Yr(A, C, k, S) === M ^ N) {
              var P = (h + p) / 2;
              A = f * Math.cos(P), C = f * Math.sin(P), k = S = null;
            }
          } else
            A = C = 0;
          if (c) {
            R = c * Math.cos(p - _), L = c * Math.sin(p - _), H = c * Math.cos(h + _), I = c * Math.sin(h + _);
            var D = Math.abs(h - p + 2 * _) <= dt ? 0 : 1;
            if (_ && Yr(R, L, H, I) === 1 - M ^ D) {
              var T = (h + p) / 2;
              R = c * Math.cos(T), L = c * Math.sin(T), H = I = null;
            }
          } else
            R = L = 0;
          if (v > G && (g = Math.min(Math.abs(f - c) / 2, +n.apply(this, arguments))) > 1e-3) {
            m = c < f ^ M ? 0 : 1;
            var q = g, Z = g;
            if (v < dt) {
              var st = H == null ? [R, L] : k == null ? [A, C] : Vi([A, C], [H, I], [k, S], [R, L]), pt = A - st[0], St = C - st[1], Nt = k - st[0], Gt = S - st[1], Qt = 1 / Math.sin(Math.acos((pt * Nt + St * Gt) / (Math.sqrt(pt * pt + St * St) * Math.sqrt(Nt * Nt + Gt * Gt))) / 2), Yt = Math.sqrt(st[0] * st[0] + st[1] * st[1]);
              Z = Math.min(g, (c - Yt) / (Qt - 1)), q = Math.min(g, (f - Yt) / (Qt + 1));
            }
            if (k != null) {
              var ee = Xr(H == null ? [R, L] : [H, I], [A, C], f, q, M), Ht = Xr([k, S], [R, L], f, q, M);
              g === q ? j.push("M", ee[0], "A", q, ",", q, " 0 0,", m, " ", ee[1], "A", f, ",", f, " 0 ", 1 - M ^ Yr(ee[1][0], ee[1][1], Ht[1][0], Ht[1][1]), ",", M, " ", Ht[1], "A", q, ",", q, " 0 0,", m, " ", Ht[0]) : j.push("M", ee[0], "A", q, ",", q, " 0 1,", m, " ", Ht[0]);
            } else
              j.push("M", A, ",", C);
            if (H != null) {
              var ne = Xr([A, C], [H, I], c, -Z, M), sn = Xr([R, L], k == null ? [A, C] : [k, S], c, -Z, M);
              g === Z ? j.push("L", sn[0], "A", Z, ",", Z, " 0 0,", m, " ", sn[1], "A", c, ",", c, " 0 ", M ^ Yr(sn[1][0], sn[1][1], ne[1][0], ne[1][1]), ",", 1 - M, " ", ne[1], "A", Z, ",", Z, " 0 0,", m, " ", ne[0]) : j.push("L", sn[0], "A", Z, ",", Z, " 0 0,", m, " ", ne[0]);
            } else
              j.push("L", R, ",", L);
          } else
            j.push("M", A, ",", C), k != null && j.push("A", f, ",", f, " 0 ", N, ",", M, " ", k, ",", S), j.push("L", R, ",", L), H != null && j.push("A", c, ",", c, " 0 ", D, ",", 1 - M, " ", H, ",", I);
          return j.push("Z"), j.join("");
        }
        function s(c, f) {
          return "M0," + c + "A" + c + "," + c + " 0 1," + f + " 0," + -c + "A" + c + "," + c + " 0 1," + f + " 0," + c;
        }
        return a.innerRadius = function(c) {
          return arguments.length ? (t = zt(c), a) : t;
        }, a.outerRadius = function(c) {
          return arguments.length ? (e = zt(c), a) : e;
        }, a.cornerRadius = function(c) {
          return arguments.length ? (n = zt(c), a) : n;
        }, a.padRadius = function(c) {
          return arguments.length ? (r = c == Gr ? Gr : zt(c), a) : r;
        }, a.startAngle = function(c) {
          return arguments.length ? (i = zt(c), a) : i;
        }, a.endAngle = function(c) {
          return arguments.length ? (o = zt(c), a) : o;
        }, a.padAngle = function(c) {
          return arguments.length ? (u = zt(c), a) : u;
        }, a.centroid = function() {
          var c = (+t.apply(this, arguments) + +e.apply(this, arguments)) / 2, f = (+i.apply(this, arguments) + +o.apply(this, arguments)) / 2 - Lt;
          return [Math.cos(f) * c, Math.sin(f) * c];
        }, a;
      };
      var Gr = "auto";
      function tf(t) {
        return t.innerRadius;
      }
      function ef(t) {
        return t.outerRadius;
      }
      function Uu(t) {
        return t.startAngle;
      }
      function Hu(t) {
        return t.endAngle;
      }
      function nf(t) {
        return t && t.padAngle;
      }
      function Yr(t, e, n, r) {
        return (t - n) * e - (e - r) * t > 0 ? 0 : 1;
      }
      function Xr(t, e, n, r, i) {
        var o = t[0] - e[0], u = t[1] - e[1], a = (i ? r : -r) / Math.sqrt(o * o + u * u), s = a * u, c = -a * o, f = t[0] + s, h = t[1] + c, p = e[0] + s, v = e[1] + c, M = (f + p) / 2, g = (h + v) / 2, m = p - f, y = v - h, x = m * m + y * y, _ = n - r, b = f * v - p * h, A = (y < 0 ? -1 : 1) * Math.sqrt(Math.max(0, _ * _ * x - b * b)), C = (b * y - m * A) / x, k = (-b * m - y * A) / x, S = (b * y + m * A) / x, R = (-b * m + y * A) / x, L = C - M, H = k - g, I = S - M, j = R - g;
        return L * L + H * H > I * I + j * j && (C = S, k = R), [[C - s, k - c], [C * n / _, k * n / _]];
      }
      function Vu(t) {
        var e = kn, n = Vn, r = Bn, i = me, o = i.key, u = 0.7;
        function a(s) {
          var c = [], f = [], h = -1, p = s.length, v, M = zt(e), g = zt(n);
          function m() {
            c.push("M", i(t(f), u));
          }
          for (; ++h < p; )
            r.call(this, v = s[h], h) ? f.push([+M.call(this, v, h), +g.call(this, v, h)]) : f.length && (m(), f = []);
          return f.length && m(), c.length ? c.join("") : null;
        }
        return a.x = function(s) {
          return arguments.length ? (e = s, a) : e;
        }, a.y = function(s) {
          return arguments.length ? (n = s, a) : n;
        }, a.defined = function(s) {
          return arguments.length ? (r = s, a) : r;
        }, a.interpolate = function(s) {
          return arguments.length ? (typeof s == "function" ? o = i = s : o = (i = so.get(s) || me).key, a) : o;
        }, a.tension = function(s) {
          return arguments.length ? (u = s, a) : u;
        }, a;
      }
      l.svg.line = function() {
        return Vu(Pt);
      };
      var so = l.map({
        linear: me,
        "linear-closed": Gu,
        step: rf,
        "step-before": lo,
        "step-after": co,
        basis: Yu,
        "basis-open": sf,
        "basis-closed": lf,
        bundle: cf,
        cardinal: uf,
        "cardinal-open": of,
        "cardinal-closed": af,
        monotone: df
      });
      so.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function me(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function Gu(t) {
        return t.join("L") + "Z";
      }
      function rf(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r[0] + (r = t[e])[0]) / 2, "V", r[1]);
        return n > 1 && i.push("H", r[0]), i.join("");
      }
      function lo(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("V", (r = t[e])[1], "H", r[0]);
        return i.join("");
      }
      function co(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r = t[e])[0], "V", r[1]);
        return i.join("");
      }
      function of(t, e) {
        return t.length < 4 ? me(t) : t[1] + Wr(t.slice(1, -1), fo(t, e));
      }
      function af(t, e) {
        return t.length < 3 ? Gu(t) : t[0] + Wr((t.push(t[0]), t), fo([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function uf(t, e) {
        return t.length < 3 ? me(t) : t[0] + Wr(t, fo(t, e));
      }
      function Wr(t, e) {
        if (e.length < 1 || t.length != e.length && t.length != e.length + 2)
          return me(t);
        var n = t.length != e.length, r = "", i = t[0], o = t[1], u = e[0], a = u, s = 1;
        if (n && (r += "Q" + (o[0] - u[0] * 2 / 3) + "," + (o[1] - u[1] * 2 / 3) + "," + o[0] + "," + o[1], i = t[1], s = 2), e.length > 1) {
          a = e[1], o = t[s], s++, r += "C" + (i[0] + u[0]) + "," + (i[1] + u[1]) + "," + (o[0] - a[0]) + "," + (o[1] - a[1]) + "," + o[0] + "," + o[1];
          for (var c = 2; c < e.length; c++, s++)
            o = t[s], a = e[c], r += "S" + (o[0] - a[0]) + "," + (o[1] - a[1]) + "," + o[0] + "," + o[1];
        }
        if (n) {
          var f = t[s];
          r += "Q" + (o[0] + a[0] * 2 / 3) + "," + (o[1] + a[1] * 2 / 3) + "," + f[0] + "," + f[1];
        }
        return r;
      }
      function fo(t, e) {
        for (var n = [], r = (1 - e) / 2, i, o = t[0], u = t[1], a = 1, s = t.length; ++a < s; )
          i = o, o = u, u = t[a], n.push([r * (u[0] - i[0]), r * (u[1] - i[1])]);
        return n;
      }
      function Yu(t) {
        if (t.length < 3) return me(t);
        var e = 1, n = t.length, r = t[0], i = r[0], o = r[1], u = [i, i, i, (r = t[1])[0]], a = [o, o, o, r[1]], s = [i, ",", o, "L", ue(Ge, u), ",", ue(Ge, a)];
        for (t.push(t[n - 1]); ++e <= n; )
          r = t[e], u.shift(), u.push(r[0]), a.shift(), a.push(r[1]), ho(s, u, a);
        return t.pop(), s.push("L", r), s.join("");
      }
      function sf(t) {
        if (t.length < 4) return me(t);
        for (var e = [], n = -1, r = t.length, i, o = [0], u = [0]; ++n < 3; )
          i = t[n], o.push(i[0]), u.push(i[1]);
        for (e.push(ue(Ge, o) + "," + ue(Ge, u)), --n; ++n < r; )
          i = t[n], o.shift(), o.push(i[0]), u.shift(), u.push(i[1]), ho(e, o, u);
        return e.join("");
      }
      function lf(t) {
        for (var e, n = -1, r = t.length, i = r + 4, o, u = [], a = []; ++n < 4; )
          o = t[n % r], u.push(o[0]), a.push(o[1]);
        for (e = [ue(Ge, u), ",", ue(Ge, a)], --n; ++n < i; )
          o = t[n % r], u.shift(), u.push(o[0]), a.shift(), a.push(o[1]), ho(e, u, a);
        return e.join("");
      }
      function cf(t, e) {
        var n = t.length - 1;
        if (n)
          for (var r = t[0][0], i = t[0][1], o = t[n][0] - r, u = t[n][1] - i, a = -1, s, c; ++a <= n; )
            s = t[a], c = a / n, s[0] = e * s[0] + (1 - e) * (r + c * o), s[1] = e * s[1] + (1 - e) * (i + c * u);
        return Yu(t);
      }
      function ue(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var Xu = [0, 2 / 3, 1 / 3, 0], Wu = [0, 1 / 3, 2 / 3, 0], Ge = [0, 1 / 6, 2 / 3, 1 / 6];
      function ho(t, e, n) {
        t.push("C", ue(Xu, e), ",", ue(Xu, n), ",", ue(Wu, e), ",", ue(Wu, n), ",", ue(Ge, e), ",", ue(Ge, n));
      }
      function po(t, e) {
        return (e[1] - t[1]) / (e[0] - t[0]);
      }
      function ff(t) {
        for (var e = 0, n = t.length - 1, r = [], i = t[0], o = t[1], u = r[0] = po(i, o); ++e < n; )
          r[e] = (u + (u = po(i = o, o = t[e + 1]))) / 2;
        return r[e] = u, r;
      }
      function hf(t) {
        for (var e = [], n, r, i, o, u = ff(t), a = -1, s = t.length - 1; ++a < s; )
          n = po(t[a], t[a + 1]), Y(n) < G ? u[a] = u[a + 1] = 0 : (r = u[a] / n, i = u[a + 1] / n, o = r * r + i * i, o > 9 && (o = n * 3 / Math.sqrt(o), u[a] = o * r, u[a + 1] = o * i));
        for (a = -1; ++a <= s; )
          o = (t[Math.min(s, a + 1)][0] - t[Math.max(0, a - 1)][0]) / (6 * (1 + u[a] * u[a])), e.push([o || 0, u[a] * o || 0]);
        return e;
      }
      function df(t) {
        return t.length < 3 ? me(t) : t[0] + Wr(t, hf(t));
      }
      l.svg.line.radial = function() {
        var t = Vu(Qu);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function Qu(t) {
        for (var e, n = -1, r = t.length, i, o; ++n < r; )
          e = t[n], i = e[0], o = e[1] - Lt, e[0] = i * Math.cos(o), e[1] = i * Math.sin(o);
        return t;
      }
      function Zu(t) {
        var e = kn, n = kn, r = 0, i = Vn, o = Bn, u = me, a = u.key, s = u, c = "L", f = 0.7;
        function h(p) {
          var v = [], M = [], g = [], m = -1, y = p.length, x, _ = zt(e), b = zt(r), A = e === n ? function() {
            return k;
          } : zt(n), C = r === i ? function() {
            return S;
          } : zt(i), k, S;
          function R() {
            v.push("M", u(t(g), f), c, s(t(M.reverse()), f), "Z");
          }
          for (; ++m < y; )
            o.call(this, x = p[m], m) ? (M.push([k = +_.call(this, x, m), S = +b.call(this, x, m)]), g.push([+A.call(this, x, m), +C.call(this, x, m)])) : M.length && (R(), M = [], g = []);
          return M.length && R(), v.length ? v.join("") : null;
        }
        return h.x = function(p) {
          return arguments.length ? (e = n = p, h) : n;
        }, h.x0 = function(p) {
          return arguments.length ? (e = p, h) : e;
        }, h.x1 = function(p) {
          return arguments.length ? (n = p, h) : n;
        }, h.y = function(p) {
          return arguments.length ? (r = i = p, h) : i;
        }, h.y0 = function(p) {
          return arguments.length ? (r = p, h) : r;
        }, h.y1 = function(p) {
          return arguments.length ? (i = p, h) : i;
        }, h.defined = function(p) {
          return arguments.length ? (o = p, h) : o;
        }, h.interpolate = function(p) {
          return arguments.length ? (typeof p == "function" ? a = u = p : a = (u = so.get(p) || me).key, s = u.reverse || u, c = u.closed ? "M" : "L", h) : a;
        }, h.tension = function(p) {
          return arguments.length ? (f = p, h) : f;
        }, h;
      }
      lo.reverse = co, co.reverse = lo, l.svg.area = function() {
        return Zu(Pt);
      }, l.svg.area.radial = function() {
        var t = Zu(Qu);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, l.svg.chord = function() {
        var t = $i, e = ji, n = pf, r = Uu, i = Hu;
        function o(f, h) {
          var p = u(this, t, f, h), v = u(this, e, f, h);
          return "M" + p.p0 + s(p.r, p.p1, p.a1 - p.a0) + (a(p, v) ? c(p.r, p.p1, p.r, p.p0) : c(p.r, p.p1, v.r, v.p0) + s(v.r, v.p1, v.a1 - v.a0) + c(v.r, v.p1, p.r, p.p0)) + "Z";
        }
        function u(f, h, p, v) {
          var M = h.call(f, p, v), g = n.call(f, M, v), m = r.call(f, M, v) - Lt, y = i.call(f, M, v) - Lt;
          return {
            r: g,
            a0: m,
            a1: y,
            p0: [g * Math.cos(m), g * Math.sin(m)],
            p1: [g * Math.cos(y), g * Math.sin(y)]
          };
        }
        function a(f, h) {
          return f.a0 == h.a0 && f.a1 == h.a1;
        }
        function s(f, h, p) {
          return "A" + f + "," + f + " 0 " + +(p > dt) + ",1 " + h;
        }
        function c(f, h, p, v) {
          return "Q 0,0 " + v;
        }
        return o.radius = function(f) {
          return arguments.length ? (n = zt(f), o) : n;
        }, o.source = function(f) {
          return arguments.length ? (t = zt(f), o) : t;
        }, o.target = function(f) {
          return arguments.length ? (e = zt(f), o) : e;
        }, o.startAngle = function(f) {
          return arguments.length ? (r = zt(f), o) : r;
        }, o.endAngle = function(f) {
          return arguments.length ? (i = zt(f), o) : i;
        }, o;
      };
      function pf(t) {
        return t.radius;
      }
      l.svg.diagonal = function() {
        var t = $i, e = ji, n = Ju;
        function r(i, o) {
          var u = t.call(this, i, o), a = e.call(this, i, o), s = (u.y + a.y) / 2, c = [u, {
            x: u.x,
            y: s
          }, {
            x: a.x,
            y: s
          }, a];
          return c = c.map(n), "M" + c[0] + "C" + c[1] + " " + c[2] + " " + c[3];
        }
        return r.source = function(i) {
          return arguments.length ? (t = zt(i), r) : t;
        }, r.target = function(i) {
          return arguments.length ? (e = zt(i), r) : e;
        }, r.projection = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r;
      };
      function Ju(t) {
        return [t.x, t.y];
      }
      l.svg.diagonal.radial = function() {
        var t = l.svg.diagonal(), e = Ju, n = t.projection;
        return t.projection = function(r) {
          return arguments.length ? n(gf(e = r)) : e;
        }, t;
      };
      function gf(t) {
        return function() {
          var e = t.apply(this, arguments), n = e[0], r = e[1] - Lt;
          return [n * Math.cos(r), n * Math.sin(r)];
        };
      }
      l.svg.symbol = function() {
        var t = vf, e = mf;
        function n(r, i) {
          return (ts.get(t.call(this, r, i)) || Ku)(e.call(this, r, i));
        }
        return n.type = function(r) {
          return arguments.length ? (t = zt(r), n) : t;
        }, n.size = function(r) {
          return arguments.length ? (e = zt(r), n) : e;
        }, n;
      };
      function mf() {
        return 64;
      }
      function vf() {
        return "circle";
      }
      function Ku(t) {
        var e = Math.sqrt(t / dt);
        return "M0," + e + "A" + e + "," + e + " 0 1,1 0," + -e + "A" + e + "," + e + " 0 1,1 0," + e + "Z";
      }
      var ts = l.map({
        circle: Ku,
        cross: function(t) {
          var e = Math.sqrt(t / 5) / 2;
          return "M" + -3 * e + "," + -e + "H" + -e + "V" + -3 * e + "H" + e + "V" + -e + "H" + 3 * e + "V" + e + "H" + e + "V" + 3 * e + "H" + -e + "V" + e + "H" + -3 * e + "Z";
        },
        diamond: function(t) {
          var e = Math.sqrt(t / (2 * es)), n = e * es;
          return "M0," + -e + "L" + n + ",0 0," + e + " " + -n + ",0Z";
        },
        square: function(t) {
          var e = Math.sqrt(t) / 2;
          return "M" + -e + "," + -e + "L" + e + "," + -e + " " + e + "," + e + " " + -e + "," + e + "Z";
        },
        "triangle-down": function(t) {
          var e = Math.sqrt(t / Qr), n = e * Qr / 2;
          return "M0," + n + "L" + e + "," + -n + " " + -e + "," + -n + "Z";
        },
        "triangle-up": function(t) {
          var e = Math.sqrt(t / Qr), n = e * Qr / 2;
          return "M0," + -n + "L" + e + "," + n + " " + -e + "," + n + "Z";
        }
      });
      l.svg.symbolTypes = ts.keys();
      var Qr = Math.sqrt(3), es = Math.tan(30 * ht);
      Mt.transition = function(t) {
        for (var e = an || ++rs, n = mo(t), r = [], i, o, u = Jr || {
          time: Date.now(),
          ease: Yl,
          delay: 0,
          duration: 250
        }, a = -1, s = this.length; ++a < s; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, h = c.length; ++f < h; )
            (o = c[f]) && Kr(o, f, n, e, u), i.push(o);
        }
        return Kn(r, n, e);
      }, Mt.interrupt = function(t) {
        return this.each(t == null ? Zr : ns(mo(t)));
      };
      var Zr = ns(mo());
      function ns(t) {
        return function() {
          var e, n, r;
          (e = this[t]) && (r = e[n = e.active]) && (r.timer.c = null, r.timer.t = NaN, --e.count ? delete e[n] : delete this[t], e.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
        };
      }
      function Kn(t, e, n) {
        return mn(t, Ot), t.namespace = e, t.id = n, t;
      }
      var Ot = [], rs = 0, an, Jr;
      Ot.call = Mt.call, Ot.empty = Mt.empty, Ot.node = Mt.node, Ot.size = Mt.size, l.transition = function(t, e) {
        return t && t.transition ? an ? t.transition(e) : t : l.selection().transition(t);
      }, l.transition.prototype = Ot, Ot.select = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, u;
        t = yn(t);
        for (var a = -1, s = this.length; ++a < s; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, h = c.length; ++f < h; )
            (u = c[f]) && (o = t.call(u, u.__data__, f, a)) ? ("__data__" in u && (o.__data__ = u.__data__), Kr(o, f, n, e, u[n][e]), i.push(o)) : i.push(null);
        }
        return Kn(r, n, e);
      }, Ot.selectAll = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, u, a, s;
        t = rr(t);
        for (var c = -1, f = this.length; ++c < f; )
          for (var h = this[c], p = -1, v = h.length; ++p < v; )
            if (u = h[p]) {
              s = u[n][e], o = t.call(u, u.__data__, p, c), r.push(i = []);
              for (var M = -1, g = o.length; ++M < g; )
                (a = o[M]) && Kr(a, M, n, e, s), i.push(a);
            }
        return Kn(r, n, e);
      }, Ot.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = Fn(t));
        for (var o = 0, u = this.length; o < u; o++) {
          e.push(n = []);
          for (var r = this[o], a = 0, s = r.length; a < s; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return Kn(e, this.namespace, this.id);
      }, Ot.tween = function(t, e) {
        var n = this.id, r = this.namespace;
        return arguments.length < 2 ? this.node()[r][n].tween.get(t) : Ne(this, e == null ? function(i) {
          i[r][n].tween.remove(t);
        } : function(i) {
          i[r][n].tween.set(t, e);
        });
      };
      function go(t, e, n, r) {
        var i = t.id, o = t.namespace;
        return Ne(t, typeof n == "function" ? function(u, a, s) {
          u[o][i].tween.set(e, r(n.call(u, u.__data__, a, s)));
        } : (n = r(n), function(u) {
          u[o][i].tween.set(e, n);
        }));
      }
      Ot.attr = function(t, e) {
        if (arguments.length < 2) {
          for (e in t) this.attr(e, t[e]);
          return this;
        }
        var n = t == "transform" ? yu : on, r = l.ns.qualify(t);
        function i() {
          this.removeAttribute(r);
        }
        function o() {
          this.removeAttributeNS(r.space, r.local);
        }
        function u(s) {
          return s == null ? i : (s += "", function() {
            var c = this.getAttribute(r), f;
            return c !== s && (f = n(c, s), function(h) {
              this.setAttribute(r, f(h));
            });
          });
        }
        function a(s) {
          return s == null ? o : (s += "", function() {
            var c = this.getAttributeNS(r.space, r.local), f;
            return c !== s && (f = n(c, s), function(h) {
              this.setAttributeNS(r.space, r.local, f(h));
            });
          });
        }
        return go(this, "attr." + t, e, r.local ? a : u);
      }, Ot.attrTween = function(t, e) {
        var n = l.ns.qualify(t);
        function r(o, u) {
          var a = e.call(this, o, u, this.getAttribute(n));
          return a && function(s) {
            this.setAttribute(n, a(s));
          };
        }
        function i(o, u) {
          var a = e.call(this, o, u, this.getAttributeNS(n.space, n.local));
          return a && function(s) {
            this.setAttributeNS(n.space, n.local, a(s));
          };
        }
        return this.tween("attr." + t, n.local ? i : r);
      }, Ot.style = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = "");
            for (n in t) this.style(n, t[n], e);
            return this;
          }
          n = "";
        }
        function i() {
          this.style.removeProperty(t);
        }
        function o(u) {
          return u == null ? i : (u += "", function() {
            var a = F(this).getComputedStyle(this, null).getPropertyValue(t), s;
            return a !== u && (s = on(a, u), function(c) {
              this.style.setProperty(t, s(c), n);
            });
          });
        }
        return go(this, "style." + t, e, o);
      }, Ot.styleTween = function(t, e, n) {
        arguments.length < 3 && (n = "");
        function r(i, o) {
          var u = e.call(this, i, o, F(this).getComputedStyle(this, null).getPropertyValue(t));
          return u && function(a) {
            this.style.setProperty(t, u(a), n);
          };
        }
        return this.tween("style." + t, r);
      }, Ot.text = function(t) {
        return go(this, "text", t, yf);
      };
      function yf(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      Ot.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var e;
          this[t].count < 2 && (e = this.parentNode) && e.removeChild(this);
        });
      }, Ot.ease = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].ease : (typeof t != "function" && (t = l.ease.apply(l, arguments)), Ne(this, function(r) {
          r[n][e].ease = t;
        }));
      }, Ot.delay = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].delay : Ne(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].delay = +t.call(r, r.__data__, i, o);
        } : (t = +t, function(r) {
          r[n][e].delay = t;
        }));
      }, Ot.duration = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].duration : Ne(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].duration = Math.max(1, t.call(r, r.__data__, i, o));
        } : (t = Math.max(1, t), function(r) {
          r[n][e].duration = t;
        }));
      }, Ot.each = function(t, e) {
        var n = this.id, r = this.namespace;
        if (arguments.length < 2) {
          var i = Jr, o = an;
          try {
            an = n, Ne(this, function(u, a, s) {
              Jr = u[r][n], t.call(u, u.__data__, a, s);
            });
          } finally {
            Jr = i, an = o;
          }
        } else
          Ne(this, function(u) {
            var a = u[r][n];
            (a.event || (a.event = l.dispatch("start", "end", "interrupt"))).on(t, e);
          });
        return this;
      }, Ot.transition = function() {
        for (var t = this.id, e = ++rs, n = this.namespace, r = [], i, o, u, a, s = 0, c = this.length; s < c; s++) {
          r.push(i = []);
          for (var o = this[s], f = 0, h = o.length; f < h; f++)
            (u = o[f]) && (a = u[n][t], Kr(u, f, n, e, {
              time: a.time,
              ease: a.ease,
              delay: a.delay + a.duration,
              duration: a.duration
            })), i.push(u);
        }
        return Kn(r, n, e);
      };
      function mo(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function Kr(t, e, n, r, i) {
        var o = t[n] || (t[n] = {
          active: 0,
          count: 0
        }), u = o[r], a, s, c, f, h;
        function p(g) {
          var m = u.delay;
          if (s.t = m + a, m <= g) return v(g - m);
          s.c = v;
        }
        function v(g) {
          var m = o.active, y = o[m];
          y && (y.timer.c = null, y.timer.t = NaN, --o.count, delete o[m], y.event && y.event.interrupt.call(t, t.__data__, y.index));
          for (var x in o)
            if (+x < r) {
              var _ = o[x];
              _.timer.c = null, _.timer.t = NaN, --o.count, delete o[x];
            }
          s.c = M, mr(function() {
            return s.c && M(g || 1) && (s.c = null, s.t = NaN), 1;
          }, 0, a), o.active = r, u.event && u.event.start.call(t, t.__data__, e), h = [], u.tween.forEach(function(b, A) {
            (A = A.call(t, t.__data__, e)) && h.push(A);
          }), f = u.ease, c = u.duration;
        }
        function M(g) {
          for (var m = g / c, y = f(m), x = h.length; x > 0; )
            h[--x].call(t, y);
          if (m >= 1)
            return u.event && u.event.end.call(t, t.__data__, e), --o.count ? delete o[r] : delete t[n], 1;
        }
        u || (a = i.time, s = mr(p, 0, a), u = o[r] = {
          tween: new At(),
          time: a,
          timer: s,
          delay: i.delay,
          duration: i.duration,
          ease: i.ease,
          index: e
        }, i = null, ++o.count);
      }
      l.svg.axis = function() {
        var t = l.scale.linear(), e = is, n = 6, r = 6, i = 3, o = [10], u = null, a;
        function s(c) {
          c.each(function() {
            var f = l.select(this), h = this.__chart__ || t, p = this.__chart__ = t.copy(), v = u ?? (p.ticks ? p.ticks.apply(p, o) : p.domain()), M = a ?? (p.tickFormat ? p.tickFormat.apply(p, o) : Pt), g = f.selectAll(".tick").data(v, p), m = g.enter().insert("g", ".domain").attr("class", "tick").style("opacity", G), y = l.transition(g.exit()).style("opacity", G).remove(), x = l.transition(g.order()).style("opacity", 1), _ = Math.max(n, 0) + i, b, A = Br(p), C = f.selectAll(".domain").data([0]), k = (C.enter().append("path").attr("class", "domain"), l.transition(C));
            m.append("line"), m.append("text");
            var S = m.select("line"), R = x.select("line"), L = g.select("text").text(M), H = m.select("text"), I = x.select("text"), j = e === "top" || e === "left" ? -1 : 1, N, P, D, T;
            if (e === "bottom" || e === "top" ? (b = wf, N = "x", D = "y", P = "x2", T = "y2", L.attr("dy", j < 0 ? "0em" : ".71em").style("text-anchor", "middle"), k.attr("d", "M" + A[0] + "," + j * r + "V0H" + A[1] + "V" + j * r)) : (b = bf, N = "y", D = "x", P = "y2", T = "x2", L.attr("dy", ".32em").style("text-anchor", j < 0 ? "end" : "start"), k.attr("d", "M" + j * r + "," + A[0] + "H0V" + A[1] + "H" + j * r)), S.attr(T, j * n), H.attr(D, j * _), R.attr(P, 0).attr(T, j * n), I.attr(N, 0).attr(D, j * _), p.rangeBand) {
              var q = p, Z = q.rangeBand() / 2;
              h = p = function(st) {
                return q(st) + Z;
              };
            } else h.rangeBand ? h = p : y.call(b, p, h);
            m.call(b, h, p), x.call(b, p, p);
          });
        }
        return s.scale = function(c) {
          return arguments.length ? (t = c, s) : t;
        }, s.orient = function(c) {
          return arguments.length ? (e = c in _f ? c + "" : is, s) : e;
        }, s.ticks = function() {
          return arguments.length ? (o = E(arguments), s) : o;
        }, s.tickValues = function(c) {
          return arguments.length ? (u = c, s) : u;
        }, s.tickFormat = function(c) {
          return arguments.length ? (a = c, s) : a;
        }, s.tickSize = function(c) {
          var f = arguments.length;
          return f ? (n = +c, r = +arguments[f - 1], s) : n;
        }, s.innerTickSize = function(c) {
          return arguments.length ? (n = +c, s) : n;
        }, s.outerTickSize = function(c) {
          return arguments.length ? (r = +c, s) : r;
        }, s.tickPadding = function(c) {
          return arguments.length ? (i = +c, s) : i;
        }, s.tickSubdivide = function() {
          return arguments.length && s;
        }, s;
      };
      var is = "bottom", _f = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function wf(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(" + (isFinite(i) ? i : n(r)) + ",0)";
        });
      }
      function bf(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(0," + (isFinite(i) ? i : n(r)) + ")";
        });
      }
      l.svg.brush = function() {
        var t = Ee(f, "brushstart", "brush", "brushend"), e = null, n = null, r = [0, 0], i = [0, 0], o, u, a = !0, s = !0, c = vo[0];
        function f(g) {
          g.each(function() {
            var m = l.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", M).on("touchstart.brush", M), y = m.selectAll(".background").data([0]);
            y.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), m.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var x = m.selectAll(".resize").data(c, Pt);
            x.exit().remove(), x.enter().append("g").attr("class", function(C) {
              return "resize " + C;
            }).style("cursor", function(C) {
              return Mf[C];
            }).append("rect").attr("x", function(C) {
              return /[ew]$/.test(C) ? -3 : null;
            }).attr("y", function(C) {
              return /^[ns]/.test(C) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), x.style("display", f.empty() ? "none" : null);
            var _ = l.transition(m), b = l.transition(y), A;
            e && (A = Br(e), b.attr("x", A[0]).attr("width", A[1] - A[0]), p(_)), n && (A = Br(n), b.attr("y", A[0]).attr("height", A[1] - A[0]), v(_)), h(_);
          });
        }
        f.event = function(g) {
          g.each(function() {
            var m = t.of(this, arguments), y = {
              x: r,
              y: i,
              i: o,
              j: u
            }, x = this.__chart__ || y;
            this.__chart__ = y, an ? l.select(this).transition().each("start.brush", function() {
              o = x.i, u = x.j, r = x.x, i = x.y, m({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var _ = jr(r, y.x), b = jr(i, y.y);
              return o = u = null, function(A) {
                r = y.x = _(A), i = y.y = b(A), m({
                  type: "brush",
                  mode: "resize"
                });
              };
            }).each("end.brush", function() {
              o = y.i, u = y.j, m({
                type: "brush",
                mode: "resize"
              }), m({
                type: "brushend"
              });
            }) : (m({
              type: "brushstart"
            }), m({
              type: "brush",
              mode: "resize"
            }), m({
              type: "brushend"
            }));
          });
        };
        function h(g) {
          g.selectAll(".resize").attr("transform", function(m) {
            return "translate(" + r[+/e$/.test(m)] + "," + i[+/^s/.test(m)] + ")";
          });
        }
        function p(g) {
          g.select(".extent").attr("x", r[0]), g.selectAll(".extent,.n>rect,.s>rect").attr("width", r[1] - r[0]);
        }
        function v(g) {
          g.select(".extent").attr("y", i[0]), g.selectAll(".extent,.e>rect,.w>rect").attr("height", i[1] - i[0]);
        }
        function M() {
          var g = this, m = l.select(l.event.target), y = t.of(g, arguments), x = l.select(g), _ = m.datum(), b = !/^(n|s)$/.test(_) && e, A = !/^(e|w)$/.test(_) && n, C = m.classed("extent"), k = ir(g), S, R = l.mouse(g), L, H = l.select(F(g)).on("keydown.brush", N).on("keyup.brush", P);
          if (l.event.changedTouches ? H.on("touchmove.brush", D).on("touchend.brush", q) : H.on("mousemove.brush", D).on("mouseup.brush", q), x.interrupt().selectAll("*").interrupt(), C)
            R[0] = r[0] - R[0], R[1] = i[0] - R[1];
          else if (_) {
            var I = +/w$/.test(_), j = +/^n/.test(_);
            L = [r[1 - I] - R[0], i[1 - j] - R[1]], R[0] = r[I], R[1] = i[j];
          } else l.event.altKey && (S = R.slice());
          x.style("pointer-events", "none").selectAll(".resize").style("display", null), l.select("body").style("cursor", m.style("cursor")), y({
            type: "brushstart"
          }), D();
          function N() {
            l.event.keyCode == 32 && (C || (S = null, R[0] -= r[1], R[1] -= i[1], C = 2), Ft());
          }
          function P() {
            l.event.keyCode == 32 && C == 2 && (R[0] += r[1], R[1] += i[1], C = 0, Ft());
          }
          function D() {
            var Z = l.mouse(g), st = !1;
            L && (Z[0] += L[0], Z[1] += L[1]), C || (l.event.altKey ? (S || (S = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), R[0] = r[+(Z[0] < S[0])], R[1] = i[+(Z[1] < S[1])]) : S = null), b && T(Z, e, 0) && (p(x), st = !0), A && T(Z, n, 1) && (v(x), st = !0), st && (h(x), y({
              type: "brush",
              mode: C ? "move" : "resize"
            }));
          }
          function T(Z, st, pt) {
            var St = Br(st), Nt = St[0], Gt = St[1], Qt = R[pt], Yt = pt ? i : r, ee = Yt[1] - Yt[0], Ht, ne;
            if (C && (Nt -= Qt, Gt -= ee + Qt), Ht = (pt ? s : a) ? Math.max(Nt, Math.min(Gt, Z[pt])) : Z[pt], C ? ne = (Ht += Qt) + ee : (S && (Qt = Math.max(Nt, Math.min(Gt, 2 * S[pt] - Ht))), Qt < Ht ? (ne = Ht, Ht = Qt) : ne = Qt), Yt[0] != Ht || Yt[1] != ne)
              return pt ? u = null : o = null, Yt[0] = Ht, Yt[1] = ne, !0;
          }
          function q() {
            D(), x.style("pointer-events", "all").selectAll(".resize").style("display", f.empty() ? "none" : null), l.select("body").style("cursor", null), H.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), k(), y({
              type: "brushend"
            });
          }
        }
        return f.x = function(g) {
          return arguments.length ? (e = g, c = vo[!e << 1 | !n], f) : e;
        }, f.y = function(g) {
          return arguments.length ? (n = g, c = vo[!e << 1 | !n], f) : n;
        }, f.clamp = function(g) {
          return arguments.length ? (e && n ? (a = !!g[0], s = !!g[1]) : e ? a = !!g : n && (s = !!g), f) : e && n ? [a, s] : e ? a : n ? s : null;
        }, f.extent = function(g) {
          var m, y, x, _, b;
          return arguments.length ? (e && (m = g[0], y = g[1], n && (m = m[0], y = y[0]), o = [m, y], e.invert && (m = e(m), y = e(y)), y < m && (b = m, m = y, y = b), (m != r[0] || y != r[1]) && (r = [m, y])), n && (x = g[0], _ = g[1], e && (x = x[1], _ = _[1]), u = [x, _], n.invert && (x = n(x), _ = n(_)), _ < x && (b = x, x = _, _ = b), (x != i[0] || _ != i[1]) && (i = [x, _])), f) : (e && (o ? (m = o[0], y = o[1]) : (m = r[0], y = r[1], e.invert && (m = e.invert(m), y = e.invert(y)), y < m && (b = m, m = y, y = b))), n && (u ? (x = u[0], _ = u[1]) : (x = i[0], _ = i[1], n.invert && (x = n.invert(x), _ = n.invert(_)), _ < x && (b = x, x = _, _ = b))), e && n ? [[m, x], [y, _]] : e ? [m, y] : n && [x, _]);
        }, f.clear = function() {
          return f.empty() || (r = [0, 0], i = [0, 0], o = u = null), f;
        }, f.empty = function() {
          return !!e && r[0] == r[1] || !!n && i[0] == i[1];
        }, l.rebind(f, t, "on");
      };
      var Mf = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, vo = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], yo = J.format = pa.timeFormat, os = yo.utc, as = os("%Y-%m-%dT%H:%M:%S.%LZ");
      yo.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? _o : as;
      function _o(t) {
        return t.toISOString();
      }
      _o.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, _o.toString = as.toString, J.second = Ze(function(t) {
        return new Ut(Math.floor(t / 1e3) * 1e3);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), J.seconds = J.second.range, J.seconds.utc = J.second.utc.range, J.minute = Ze(function(t) {
        return new Ut(Math.floor(t / 6e4) * 6e4);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), J.minutes = J.minute.range, J.minutes.utc = J.minute.utc.range, J.hour = Ze(function(t) {
        var e = t.getTimezoneOffset() / 60;
        return new Ut((Math.floor(t / 36e5 - e) + e) * 36e5);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 36e5);
      }, function(t) {
        return t.getHours();
      }), J.hours = J.hour.range, J.hours.utc = J.hour.utc.range, J.month = Ze(function(t) {
        return t = J.day(t), t.setDate(1), t;
      }, function(t, e) {
        t.setMonth(t.getMonth() + e);
      }, function(t) {
        return t.getMonth();
      }), J.months = J.month.range, J.months.utc = J.month.utc.range;
      function wo(t, e, n) {
        function r(o) {
          return t(o);
        }
        r.invert = function(o) {
          return un(t.invert(o));
        }, r.domain = function(o) {
          return arguments.length ? (t.domain(o), r) : t.domain().map(un);
        };
        function i(o, u) {
          var a = o[1] - o[0], s = a / u, c = l.bisect(ti, s);
          return c == ti.length ? [e.year, Rn(o.map(function(f) {
            return f / 31536e6;
          }), u)[2]] : c ? e[s / ti[c - 1] < ti[c] / s ? c - 1 : c] : [Sf, Rn(o, u)[2]];
        }
        return r.nice = function(o, u) {
          var a = r.domain(), s = Tn(a), c = o == null ? i(s, 10) : typeof o == "number" && i(s, o);
          c && (o = c[0], u = c[1]);
          function f(h) {
            return !isNaN(h) && !o.range(h, un(+h + 1), u).length;
          }
          return r.domain(Ur(a, u > 1 ? {
            floor: function(h) {
              for (; f(h = o.floor(h)); ) h = un(h - 1);
              return h;
            },
            ceil: function(h) {
              for (; f(h = o.ceil(h)); ) h = un(+h + 1);
              return h;
            }
          } : o));
        }, r.ticks = function(o, u) {
          var a = Tn(r.domain()), s = o == null ? i(a, 10) : typeof o == "number" ? i(a, o) : !o.range && [{
            range: o
          }, u];
          return s && (o = s[0], u = s[1]), o.range(a[0], un(+a[1] + 1), u < 1 ? 1 : u);
        }, r.tickFormat = function() {
          return n;
        }, r.copy = function() {
          return wo(t.copy(), e, n);
        }, oo(r, t);
      }
      function un(t) {
        return new Date(t);
      }
      var ti = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], bo = [[J.second, 1], [J.second, 5], [J.second, 15], [J.second, 30], [J.minute, 1], [J.minute, 5], [J.minute, 15], [J.minute, 30], [J.hour, 1], [J.hour, 3], [J.hour, 6], [J.hour, 12], [J.day, 1], [J.day, 2], [J.week, 1], [J.month, 1], [J.month, 3], [J.year, 1]], xf = yo.multi([[".%L", function(t) {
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
      }], ["%Y", Bn]]), Sf = {
        range: function(t, e, n) {
          return l.range(Math.ceil(t / n) * n, +e, n).map(un);
        },
        floor: Pt,
        ceil: Pt
      };
      bo.year = J.year, J.scale = function() {
        return wo(l.scale.linear(), bo, xf);
      };
      var us = bo.map(function(t) {
        return [t[0].utc, t[1]];
      }), kf = os.multi([[".%L", function(t) {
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
      }], ["%Y", Bn]]);
      us.year = J.year.utc, J.scale.utc = function() {
        return wo(l.scale.linear(), us, kf);
      }, l.text = Ei(function(t) {
        return t.responseText;
      }), l.json = function(t, e) {
        return fr(t, "application/json", Cf, e);
      };
      function Cf(t) {
        return JSON.parse(t.responseText);
      }
      l.html = function(t, e) {
        return fr(t, "text/html", Ef, e);
      };
      function Ef(t) {
        var e = z.createRange();
        return e.selectNode(z.body), e.createContextualFragment(t.responseText);
      }
      l.xml = Ei(function(t) {
        return t.responseXML;
      }), d.exports ? d.exports = l : this.d3 = l;
    }).call(globalThis);
  })(Mo)), Mo.exports;
}
var Xf = Yf();
const ae = /* @__PURE__ */ Gf(Xf);
let Oo = { timebuckets: [], formatNumber: (d) => d };
function Eo({ timebuckets: d = [], formatNumber: l = null } = {}) {
  Oo = {
    timebuckets: d,
    formatNumber: typeof l == "function" ? l : (w) => w
  };
}
function gs() {
  return typeof window < "u" ? window.jQuery : null;
}
const hn = {
  header(d, l) {
    const w = gs();
    if (!w) return;
    const E = w("#grid_graph");
    E.html("");
    const z = l.range(), O = l.rangeBand(), F = ae.select(E.get(0)).append("svg");
    F.attr("height", "15px"), F.attr("width", Math.max(E.width(), 0));
    const $ = Oo.timebuckets;
    let U = 0;
    for (const X in $) {
      const it = d + z[X] + O / 2;
      if (U <= it) {
        const W = F.append("text").attr(
          "class",
          $[X].history ? "svgheaderhistory" : "svgheadertext"
        ).attr("x", it).attr("y", "12").attr("data-bucket", X).text($[X].name).on("mouseenter", function() {
          const ot = parseInt(w(this).attr("data-bucket")), ct = "&nbsp;" + $[ot].startdate + " - " + $[ot].enddate + "&nbsp;";
          hn.showTooltip(
            ct.replaceAll(" 00:00:00", ""),
            ae.event
          );
        }).on("mouseleave", function() {
          hn.hideTooltip(ae.event);
        }).on("mousemove", function() {
          hn.moveTooltip(ae.event);
        });
        U = it + W.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(d, l) {
    let w = ae.select("#tooltip");
    w.empty() && (w = ae.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), w.html("" + d).style("display", "block"), hn.moveTooltip(l);
  },
  hideTooltip(d) {
    ae.select("#tooltip").style("display", "none");
    const l = d || ae.event;
    if (l && typeof l.stopPropagation == "function")
      try {
        l.stopPropagation();
      } catch {
      }
  },
  moveTooltip(d) {
    const l = gs();
    if (!l) return;
    const w = d || ae.event || (typeof window < "u" ? window.event : null);
    if (!w) return;
    const E = w.pageX != null ? w.pageX : 0, z = w.pageY != null ? w.pageY : 0;
    let O = E + 5, F = z - 28;
    const $ = l(window).width() - l("#tooltip").width() - 20, U = l(window).height() - l("#tooltip").height() - 20;
    if (O > $ && (O = $, F = z + 5), F > U && (F = z - l("#tooltip").height() - 25), ae.select("#tooltip").style("left", O + "px").style("top", F + "px"), typeof w.stopPropagation == "function")
      try {
        w.stopPropagation();
      } catch {
      }
  },
  miniAxis(d) {
    const l = this.scale().range(), w = this.scale().domain();
    d.append("path").attr("class", "domain").attr("d", "M-10 0 H0 V" + (l[0] - 2) + " H-10"), d.append("text").attr("x", -2).attr("y", 13).attr("text-anchor", "end").text(Wf(Math.round(w[1]))), d.append("text").attr("x", -2).attr("y", l[0] - 5).attr("text-anchor", "end").text(Math.round(w[0], 0));
  }
};
function Wf(d) {
  return Oo.formatNumber(d);
}
function Cs(d, l) {
  return d(l);
}
function Fo(d, l, w = null, E = null) {
  return !d || !l ? !1 : typeof d.mount == "function" ? (d.mount(l, w, E), !0) : w && typeof d.update == "function" ? (d.update(w), !0) : !1;
}
function Es(d, l) {
  return !d || typeof d.update != "function" ? !1 : (d.update(l), !0);
}
function Io(d, l = null) {
  return !d || typeof d.destroy != "function" ? !1 : (d.destroy(l), !0);
}
function Qf({
  factory: d,
  rendererOptions: l = {},
  data: w = null,
  mountArgs: E = null,
  el: z = null,
  autoResize: O = !0,
  enabled: F = !0,
  prepare: $ = null,
  onMount: U = null,
  onUpdate: X = null
} = {}) {
  const it = z || ii(null), W = ii(null), ot = ii(null);
  let ct = null, nt = null, bt = !1;
  const mt = () => ni(w), _t = () => ni(E), Y = () => ({ el: it.value, renderer: W.value });
  function Bt(Vt, Xt) {
    return console.error(Vt, Xt), ot.value = Xt, !1;
  }
  function It() {
    try {
      return Cs(d, {
        ...ni(l),
        d3: ae,
        graph: hn
      });
    } catch (Vt) {
      return Bt("Failed to create D3 renderer", Vt), null;
    }
  }
  function At(Vt) {
    if (!it.value || !W.value && (W.value = It(), !W.value))
      return !1;
    ot.value = null;
    try {
      Fo(
        W.value,
        it.value,
        mt(),
        Vt ?? _t()
      );
    } catch (Xt) {
      return Bt("Failed to mount D3 chart", Xt);
    }
    if (!bt && (bt = !0, typeof $ == "function"))
      try {
        $(W.value, it.value);
      } catch (Xt) {
        Bt("Failed to prepare D3 chart", Xt);
      }
    return typeof U == "function" && U(Y()), !0;
  }
  function _e(Vt) {
    if (!W.value) return !1;
    try {
      if (!Es(W.value, Vt ?? mt())) return !1;
    } catch (Xt) {
      return Bt("Failed to update D3 chart", Xt);
    }
    return typeof X == "function" && X(Y()), !0;
  }
  function we() {
    try {
      Io(W.value, it.value);
    } catch {
    }
    W.value = null, bt = !1;
  }
  function fe() {
    return we(), At();
  }
  function be() {
    !O || typeof ResizeObserver > "u" || !it.value || (ct = new ResizeObserver(() => {
      clearTimeout(nt), nt = setTimeout(() => _e(), 150);
    }), ct.observe(it.value));
  }
  return No(async () => {
    await To(), F && At(), be();
  }), nr(
    () => ni(w),
    (Vt) => {
      W.value && _e(Vt);
    }
  ), Ro(() => {
    clearTimeout(nt), ct && (ct.disconnect(), ct = null), we();
  }), { el: it, renderer: W, error: ot, mount: At, update: _e, remount: fe };
}
let er = null, Ao = !1;
function $o() {
  if (Ao) return null;
  if (er !== null) return er;
  if (typeof document > "u") return null;
  const d = document.getElementById("frepple-report-bootstrap");
  if (!d)
    return null;
  try {
    const l = d.textContent || d.innerText || "";
    return l ? (er = JSON.parse(l), er) : null;
  } catch {
    return null;
  }
}
function Zf() {
  if (Ao || typeof document > "u") return;
  const d = document.getElementById("frepple-report-bootstrap");
  if (d)
    try {
      d.remove();
    } catch {
    }
  Ao = !0, er = null;
}
function Jf(d, l) {
  const w = ce(null), E = ce(!1), z = ce(null), O = ce(null);
  let F = 0;
  function $(X) {
    return X || "";
  }
  async function U() {
    const X = l.value, it = $(X), W = ++F;
    if (!X || X === "/") {
      O.value = X || "/";
      return;
    }
    E.value = !0, z.value = null, O.value = null, w.value = null;
    const ot = $o();
    if (ot && ot.meta) {
      w.value = ot.meta;
      try {
        d.setReportMeta(it, ot.meta);
      } catch {
      }
      E.value = !1;
      return;
    }
    try {
      const nt = d.getReportMeta ? d.getReportMeta(it) : (d.reportMeta || {})[it];
      if (nt) {
        w.value = nt, E.value = !1;
        return;
      }
    } catch {
    }
    const ct = X.includes("?") ? "&" : "?";
    try {
      const nt = await Xe(X + ct + "format=meta", {}, d);
      if (W !== F) return;
      if (typeof nt == "string") {
        O.value = X;
        return;
      }
      w.value = nt;
      try {
        d.setReportMeta(it, nt);
      } catch {
      }
    } catch (nt) {
      if (W !== F) return;
      nt && nt.status === 404 ? O.value = X : z.value = nt;
    } finally {
      W === F && (E.value = !1);
    }
  }
  return nr(l, U, { immediate: !0 }), { meta: w, loading: E, error: z, htmlFallback: O, reload: U };
}
async function Kf(d, l) {
  if (!l) return {};
  if (d && d.preferences && d.preferences[l])
    return d.preferences[l];
  try {
    const w = $o();
    if (w && w.preferences && typeof w.preferences == "object")
      return w.preferences;
  } catch {
  }
  return {};
}
function As(d) {
  const l = Rf(), w = Ln(), E = kt(() => l.fullPath), {
    meta: z,
    loading: O,
    error: F,
    htmlFallback: $,
    reload: U
  } = Jf(w, E), X = ii(null), it = ce(!1);
  async function W() {
    const _t = l.meta.reportKey;
    if (!_t) {
      X.value = null;
      return;
    }
    const Y = $o();
    if (Y && Object.prototype.hasOwnProperty.call(Y, "preferences")) {
      X.value = Y.preferences || {}, Y.preferences_version && w && (typeof w.setPreferenceVersion == "function" ? w.setPreferenceVersion(
        _t,
        Y.preferences_version
      ) : w.preferenceVersions = {
        ...w.preferenceVersions || {},
        [_t]: Y.preferences_version
      }), it.value = !1;
      try {
        Zf();
      } catch {
      }
      return;
    }
    it.value = !0;
    try {
      X.value = await Kf(w, _t);
    } finally {
      it.value = !1;
    }
  }
  nr(E, W, { immediate: !0 });
  const ot = kt(() => l.path), ct = kt(() => l.fullPath.slice(l.path.length)), nt = kt(() => {
    const _t = z.value;
    if (!_t || it.value) return null;
    const Y = X.value || {};
    return { ..._t, preferences: Y, favorites: Y.favorites || {} };
  }), bt = kt(
    () => !!$.value || !!nt.value && !d.includes(nt.value.report_type)
  ), mt = kt(() => {
    if (li.value, !z.value) return null;
    const { mainTitle: _t } = Do(
      z.value.title,
      z.value.post_title
    );
    return _t || null;
  });
  return nr(
    [mt, () => l.fullPath],
    ([_t]) => {
      _t && (w.pushCrumb(_t, l.fullPath), Vf(_t, w));
    },
    { immediate: !0 }
  ), {
    meta: nt,
    loading: O,
    error: F,
    isNotFound: bt,
    reload: U,
    origin: ot,
    search: ct,
    route: l,
    title: mt
  };
}
function th(d) {
  if (typeof d != "string") return null;
  const l = d.trim();
  return !l || !l.includes(".") ? null : l;
}
function zd(d = null) {
  const l = d || Ln(), w = kt(
    () => {
      var U;
      return Array.isArray((U = l.user) == null ? void 0 : U.permissions) ? l.user.permissions : [];
    }
  ), E = kt(() => {
    var U;
    return !!((U = l.user) != null && U.is_superuser);
  }), z = kt(() => new Set(w.value));
  function O(U) {
    if (E.value) return !0;
    const X = th(U);
    return X ? z.value.has(X) : !1;
  }
  function F(U) {
    return E.value ? !0 : Array.isArray(U) ? U.some((X) => O(X)) : O(U);
  }
  function $(U) {
    return E.value ? !0 : Array.isArray(U) ? U.every((X) => O(X)) : O(U);
  }
  return { hasPerm: O, hasAnyPerm: F, hasAllPerms: $, isSuperuser: E, permissions: w };
}
const eh = Symbol("frepple.pivotRenderer"), nh = Symbol("frepple.formatterCreator"), rh = Symbol("frepple.treeCreator");
function Nd(d) {
  return ai(d, null) ?? null;
}
function Td(d, l) {
  if (typeof d == "function" && l === void 0)
    return d;
  if (typeof l != "function") {
    const E = typeof d == "string" ? d : "", z = () => E;
    return z.staticPart = E, z;
  }
  const w = (E, z) => l(E, z);
  return w.staticPart = typeof d == "string" ? d : "", w;
}
function Rd(d) {
  try {
    const l = d && d.meta;
    if (l && typeof l.title == "function") return l.title;
    const w = d && d.matched;
    if (Array.isArray(w))
      for (let E = w.length - 1; E >= 0; E--) {
        const z = w[E] && w[E].meta;
        if (z && typeof z.title == "function") return z.title;
      }
  } catch {
  }
  return null;
}
function Pd(d, l = "") {
  const w = l || "";
  return d ? w + (d.startsWith("/") ? d : "/" + d) || "/" : w || "/";
}
function zs(d) {
  return typeof d == "string" ? d.replace(/\/+$/, "") : Array.isArray(d) ? d.map(zs) : d;
}
function ih(d) {
  const l = {};
  for (const w of Object.keys(d || {}))
    l[w] = zs(d[w]);
  return l;
}
function Ld(d, l, w) {
  let E = null;
  try {
    if (E = d && d.meta ? d.meta.title : null, typeof E != "function") {
      const $ = d && d.matched;
      if (Array.isArray($))
        for (let U = $.length - 1; U >= 0; U--) {
          const X = $[U] && $[U].meta;
          if (X && typeof X.title == "function") {
            E = X.title;
            break;
          }
        }
    }
  } catch {
    E = null;
  }
  if (typeof E == "string" && E) return E;
  if (typeof E != "function") return null;
  let z = "";
  try {
    typeof E.staticPart == "string" && E.staticPart ? z = E.staticPart : d && d.meta && typeof d.meta.staticTitle == "string" && d.meta.staticTitle ? z = d.meta.staticTitle : typeof l == "string" && (z = l);
  } catch {
    z = typeof l == "string" ? l : "";
  }
  let O = {}, F = {};
  try {
    d && d.params && typeof d.params == "object" && (O = ih(d.params)), d && d.query && typeof d.query == "object" && (F = d.query);
  } catch {
  }
  try {
    const $ = E(z, { params: O, query: F, route: d, store: w || null });
    if (typeof $ == "string" && $.trim()) return $;
  } catch {
  }
  return z || (typeof l == "string" && l ? l : null);
}
function qd(d) {
  if (d)
    try {
      if (typeof d.matches == "function" && d.matches("#graph,[data-d3-single]"))
        return d;
      if (typeof d.querySelector == "function") {
        const l = d.querySelector("#graph,[data-d3-single]");
        if (l) return l;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function jo() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Dd(d, l, w) {
  const E = jo();
  let z = 0, O = 0;
  if (d && (z = d.clientWidth || 0, O = d.clientHeight || 0), (!z || !O) && E)
    try {
      !z && l && (z = E(l).width() || 0), !O && w && (O = E(w).height() || 0);
    } catch {
    }
  return { width: z, height: O };
}
function Od(d, l) {
  if (d && typeof d.querySelector == "function") {
    const E = d.querySelector(l);
    if (E && E.clientWidth) return E.clientWidth;
    if (d.clientWidth) return d.clientWidth;
  }
  const w = jo();
  if (w)
    try {
      const E = w(l).width();
      if (E) return E;
    } catch {
    }
  return 0;
}
function Fd({ hostEl: d, singleEl: l, single: w }) {
  if (w) return l ? [l] : [];
  const E = jo(), z = d || (typeof document < "u" ? document : null);
  if (E && z)
    try {
      if (z === document) return E("#grid").find(".graph").toArray();
      const O = E(z).find(".graph").toArray();
      if (O.length) return O;
    } catch {
    }
  return z && typeof z.querySelectorAll == "function" ? Array.from(z.querySelectorAll(".graph")) : [];
}
function Id(d) {
  const l = d || (typeof document < "u" ? document : null);
  if (!(!l || typeof l.querySelectorAll != "function"))
    try {
      l.querySelectorAll("svg").forEach((w) => w.remove());
    } catch {
    }
}
function oh(d) {
  return d.filter(
    (l) => l.name !== "rn" && l.name !== "cb" && l.name !== "graph" && l.name !== "columns" && !l.alwayshidden && !l.hidden
  ).map((l) => l.name);
}
function ah(d, l, w) {
  if (!d || !l || !l.length || !w) return !1;
  const E = Array.isArray(w.rows) ? w.rows : null;
  if (!E || !E.length) return !1;
  let z;
  try {
    z = l.jqGrid("getGridParam");
  } catch {
    return !1;
  }
  const O = z && z.colModel || [];
  if (!O.length) return !1;
  const F = new Set(O.map((nt) => nt.name)), $ = E.filter(
    (nt) => Array.isArray(nt) && typeof nt[0] == "string" && F.has(nt[0])
  );
  if (!$.length) return !1;
  const U = O.some((nt) => nt.name === "graph"), X = O.some((nt) => nt.name === "columns"), it = oh(O), W = $.filter((nt) => !nt[1]).map((nt) => nt[0]).filter((nt) => it.includes(nt));
  let ot = !1;
  try {
    U || l.jqGrid("destroyFrozenColumns");
  } catch {
  }
  for (const [nt, bt, mt] of $) {
    const _t = O.find((Y) => Y.name === nt);
    if (_t)
      try {
        bt ? _t.hidden || (l.jqGrid("hideCol", nt), ot = !0) : _t.hidden && (l.jqGrid("showCol", nt), ot = !0), typeof mt == "number" && mt > 0 && _t.width !== mt && (l.jqGrid("setColWidth", nt, mt), ot = !0);
      } catch {
      }
  }
  if (W.length > 0 && (W.length !== it.length || W.some((nt, bt) => nt !== it[bt]))) {
    const nt = [...W];
    if (X)
      for (const bt of O)
        !("counter" in bt) && !nt.includes(bt.name) && nt.push(bt.name);
    for (const bt of O)
      !nt.includes(bt.name) && bt.name !== "cb" && nt.push(bt.name);
    try {
      l.jqGrid("remapColumnsByName", nt, !0, !1), ot = !0;
    } catch {
    }
  }
  if (!U)
    try {
      l.jqGrid("setFrozenColumns");
    } catch {
    }
  return ot;
}
function uh(d, l, w, E) {
  try {
    const z = l.jqGrid("getGridParam");
    if (!z || !z.colModel) return;
    for (const F of z.colModel) {
      const $ = d("#" + z.id + "_" + F.name);
      $.find("span.s-ico").css("display", "none"), $.find("span.ui-grid-ico-sort").addClass("disabled"), $.find("span.ui-jqgrid-sort-order").html("&nbsp;"), F.lso = "";
    }
    String(w || "").split(",").map((F) => F.trim()).filter(Boolean).forEach((F, $) => {
      var it;
      const U = d("#" + z.id + "_" + F);
      if (U.find("span.s-ico").css("display", ""), ((it = String(E || "asc").split(",")[$]) == null ? void 0 : it.trim().toLowerCase()) === "desc") {
        U.find("span.ui-icon-desc").removeClass("disabled");
        const W = z.iColByName && z.iColByName[F];
        W !== void 0 && z.colModel[W] && (z.colModel[W].lso = "desc-asc");
      } else {
        U.find("span.ui-icon-asc").removeClass("disabled");
        const W = z.iColByName && z.iColByName[F];
        W !== void 0 && z.colModel[W] && (z.colModel[W].lso = "asc-desc");
      }
      U.find("span.ui-jqgrid-sort-order").html($ + 1);
    });
  } catch {
  }
}
function zo(d, l, w, E) {
  var O;
  const z = { changed: !1, reload: !1 };
  if (!d || !l || !l.length || !w || !E) return z;
  if ((Object.prototype.hasOwnProperty.call(E, "rows") || Object.prototype.hasOwnProperty.call(E, "frozen")) && ah(d, l, w) && (z.changed = !0), Object.prototype.hasOwnProperty.call(E, "filter"))
    try {
      const F = w.filter;
      if (F && F !== "") {
        const $ = typeof F == "string" ? F : JSON.stringify(F);
        l.setGridParam({ postData: { filters: $ }, search: !0 }), typeof ((O = window.grid) == null ? void 0 : O.getFilterGroup) == "function" && window.grid.getFilterGroup(
          l,
          typeof F == "string" ? JSON.parse(F) : F,
          !0,
          d("#curfilter")
        );
      } else
        l.setGridParam({ postData: { filters: "" }, search: !0 }), d("#curfilter").html("");
      z.changed = !0, z.reload = !0;
    } catch {
    }
  if (Object.prototype.hasOwnProperty.call(E, "sidx") || Object.prototype.hasOwnProperty.call(E, "sord"))
    try {
      const F = w.sidx || "", $ = w.sord || "asc";
      l.setGridParam({ sortname: F, sortorder: $ }), uh(d, l, F, $), z.changed = !0, z.reload = !0;
    } catch {
    }
  if (Object.prototype.hasOwnProperty.call(E, "page"))
    try {
      const F = parseInt(w.page, 10);
      F > 0 && l.setGridParam({ page: F }), z.changed = !0, z.reload = !0;
    } catch {
    }
  return z;
}
function $d(d, l, w = {}, E = 8e3) {
  return new Promise((z, O) => {
    const F = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let $ = null;
    function U(X) {
      const it = X && X.detail ? X.detail : {};
      it.requestId === F && ($ && clearTimeout($), document.removeEventListener(l, U), it.ok ? z(it) : O(new Error(it.error || `widget ${d} failed`)));
    }
    document.addEventListener(l, U), $ = setTimeout(() => {
      document.removeEventListener(l, U), O(new Error(`widget ${d} timed out`));
    }, E), document.dispatchEvent(
      new CustomEvent(d, { detail: { ...w, requestId: F } })
    );
  });
}
const sh = { class: "row mt-3" }, lh = { class: "col" }, ch = { style: { position: "relative" } }, fh = { class: "col-auto d-flex ms-auto" }, hh = { key: 0 }, dh = ["data-pk", "data-model"], ph = { key: 1 }, gh = ["href"], mh = {
  key: 0,
  class: "row"
}, vh = {
  id: "tabs",
  class: "col-auto form-inline ms-auto mb-1"
}, yh = { class: "nav nav-tabs" }, _h = ["href", "target", "onClick"], Ns = {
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
  setup(d) {
    const l = d, w = _s(), E = Ln(), z = kt(() => {
      const bt = l.title != null ? ut(l.title) : l.meta ? l.meta.title ?? "" : "", mt = l.postTitle != null ? ut(l.postTitle) : l.meta ? l.meta.post_title ?? "" : "";
      return Do(bt, mt).headingTitle;
    }), O = kt(() => l.helpUrl ?? l.meta.help_url), F = kt(() => l.meta.tabs || []), $ = kt(
      () => Array.isArray(l.meta.args) && l.meta.args.length > 0
    ), U = kt(
      () => l.meta.model ? `${l.meta.model.app_label}.${l.meta.model.model_name}` : ""
    ), X = kt(() => l.meta.object_id || ""), it = kt(
      () => $.value && !!X.value && !!U.value
    ), W = kt(() => l.meta.following === !0);
    function ot(bt) {
      return !!bt;
    }
    function ct(bt) {
      if (!bt) return null;
      try {
        let mt = bt;
        const _t = mt.indexOf("?"), Y = _t >= 0 ? mt.slice(_t) : "";
        mt = _t >= 0 ? mt.slice(0, _t) : mt;
        const Bt = E.prefix || "";
        if (Bt && !(mt === Bt || mt.startsWith(Bt + "/")))
          return null;
        mt.startsWith("/") || (mt = "/" + mt);
        const It = w.resolve(mt);
        return !It || !It.matched || !It.matched.length || It.name === "not-found" ? null : mt + Y;
      } catch {
        return null;
      }
    }
    function nt(bt, mt) {
      if (!ot(mt)) return;
      const _t = ct(mt.url);
      _t && (bt.preventDefault(), w.push(_t));
    }
    return (bt, mt) => {
      const _t = si("tooltip");
      return tt(), rt(De, null, [
        K("div", sh, [
          K("div", lh, [
            K("h1", ch, [
              ye(Zt(z.value), 1),
              K("small", null, [
                jt(bt.$slots, "filter"),
                mt[0] || (mt[0] = ye("   ", -1)),
                mt[1] || (mt[1] = K("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          K("div", fh, [
            it.value ? (tt(), rt("h1", hh, [
              Tt((tt(), rt("button", {
                class: "btn btn-sm btn-primary text-capitalize",
                "data-pk": X.value,
                "data-model": U.value,
                onclick: "window.follow && window.follow.get(event, this)",
                "data-bs-placement": "left"
              }, [
                ye(Zt(W.value ? B(wt)(B(ut)("Following")) : B(wt)(B(ut)("Follow"))), 1)
              ], 8, dh)), [
                [
                  _t,
                  B(wt)(
                    B(ut)("Get a notification in your inbox when there is activity")
                  )
                ]
              ])
            ])) : Dt("", !0),
            O.value ? (tt(), rt("h1", ph, [
              Tt((tt(), rt("a", {
                class: "ms-1",
                href: "/static/doc/" + O.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...mt[2] || (mt[2] = [
                K("span", { class: "fa fa-question" }, null, -1)
              ])], 8, gh)), [
                [_t, B(wt)(B(ut)("help"))]
              ])
            ])) : Dt("", !0)
          ])
        ]),
        F.value.length ? (tt(), rt("div", mh, [
          K("div", vh, [
            K("ul", yh, [
              (tt(!0), rt(De, null, ms(F.value, (Y) => (tt(), rt("li", {
                key: Y.name,
                class: "nav-item"
              }, [
                K("a", {
                  class: xo(["nav-link text-reset", { active: Y.active }]),
                  href: Y.url,
                  target: ot(Y) ? void 0 : "_self",
                  onClick: (Bt) => nt(Bt, Y)
                }, Zt(B(wt)(Y.label)), 11, _h)
              ]))), 128))
            ])
          ])
        ])) : Dt("", !0)
      ], 64);
    };
  }
}, wh = {
  key: 0,
  id: "filterform"
}, bh = { class: "input-group d-inline-flex w-auto" }, Mh = ["placeholder"], xh = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, Sh = ["innerHTML"], kh = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Ch = { class: "row" }, Eh = {
  id: "save_undo",
  class: "col-auto"
}, Ah = { class: "d-inline-block me-1" }, zh = ["innerHTML"], Nh = { class: "d-inline-block me-1" }, Th = ["innerHTML"], Rh = ["value"], Ph = ["name"], Lh = { class: "dropdown d-inline" }, qh = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, Dh = {
  class: "dropdown-menu",
  id: "actionsul"
}, Oh = ["name", "onClick"], Fh = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, Ih = { class: "d-inline-block" }, $h = { class: "d-inline-block" }, jh = { class: "d-inline-block" }, Bh = {
  class: "row",
  id: "main-row",
  style: { "text-align": "center" }
}, Uh = {
  id: "content-main",
  class: "col",
  style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
}, Hh = {
  key: 0,
  id: "grid_empty_message",
  style: { "text-align": "center", "margin-top": "5em" }
}, Vh = ["innerHTML"], Gh = { style: { "text-align": "center" } }, Yh = {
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
  setup(d, { emit: l }) {
    const w = d, E = l, z = Ln(), O = ai(rh, null), F = ai(nh, null), $ = ce(null), U = kt(() => w.meta.report || {}), X = kt(() => w.meta.preferences || {}), it = kt(() => U.value.variableheight !== !1), W = kt(
      () => !!U.value.height && (!it.value || !X.value.details || X.value.details === "bottom")
    ), ot = kt(() => w.meta.permissions || {}), ct = kt(() => w.meta.actions || []), nt = kt(() => {
      const Q = z.preferences && z.preferences[w.meta.reportkey] && z.preferences[w.meta.reportkey].favorites || w.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(Q).sort().map(
        (vt) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${vt}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${wt(ut("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let bt = null, mt = null;
    const _t = ce(!1);
    let Y = 0, Bt = 0, It = null;
    const At = ce(null), _e = ce(!1), we = kt(
      () => !!(At.value && At.value.zoom)
    );
    function fe() {
      const Q = w.search && w.search.length > 0;
      return w.origin + (Q ? w.search + "&format=json" : "?format=json");
    }
    function be() {
      const Q = w.meta.colmodel || "";
      return Q.trim() ? new Function("return [" + Q + "];")() : [];
    }
    function Vt() {
      var Q;
      window.reportkey = w.meta.reportkey, Eo({
        timebuckets: w.meta.timebuckets || [],
        formatNumber: (Q = window.grid) == null ? void 0 : Q.formatNumber
      }), Lo(w.meta), window.initialfilter = w.meta.filters || void 0, window.default_sort = w.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const V of ct.value)
        try {
          window.actions[V.name] = new Function(V.function);
        } catch (vt) {
          console.error("Invalid action function for", V.name, vt);
        }
      if (w.meta.report_startdate && w.meta.report_enddate) {
        const V = (vt) => new Date(String(vt).replace(" ", "T"));
        window.horizonstart = V(w.meta.report_startdate), window.horizonend = V(w.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (U.value.isTreeView && typeof O == "function" && (At.value = O({
        prefix: z.prefix,
        t: ut,
        d3: ae,
        graph: hn
      }), At.value && At.value.globals && Object.assign(window, At.value.globals)), typeof F == "function") {
        const V = F({
          prefix: z.prefix,
          t: ut
        });
        V && V.globals && Object.assign(window, V.globals);
      }
    }
    function Xt() {
      const Q = window.jQuery, V = U.value.editable && ot.value.haschangeperm, vt = U.value.editable && U.value.multiselect && !w.meta.is_popup && ot.value.hasaddperm, xt = {
        url: fe(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(gt) {
          try {
            gt && z.menuVersion != null && gt.setRequestHeader("X-Menu-Version", String(z.menuVersion));
            const yt = z.getPreferenceVersion && z.getPreferenceVersion(w.meta.reportkey);
            gt && yt && gt.setRequestHeader("X-Preferences-Version", String(yt));
          } catch {
          }
        },
        colModel: be(),
        rowNum: w.meta.pagesize,
        rowList: [
          `${w.meta.pagesize}:${w.meta.pagesize}`,
          `${5 * w.meta.pagesize}:${5 * w.meta.pagesize}`,
          `${10 * w.meta.pagesize}:${10 * w.meta.pagesize}`,
          `9999999:${ut("All")}`
        ],
        autoencode: !0,
        pager: U.value.isTreeView ? null : "#gridpager",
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
        sortorder: w.meta.sord,
        sortname: w.meta.sidx,
        page: w.meta.page,
        hidegrid: !1,
        resizeStop: () => {
          U.value.isTreeView && window.gantt && window.gantt.redraw && window.gantt.redraw(), window.grid.saveColumnConfiguration();
        },
        scrollRows: !0,
        onSortCol: () => window.grid.saveColumnConfiguration(),
        onPaging: (gt) => window.grid.saveColumnConfiguration(gt),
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
            for (const yt of window.gridTooltipList)
              yt && typeof yt.dispose == "function" && yt.dispose();
          window.gridTooltipList = [];
          for (const yt of document.querySelectorAll("#grid td"))
            !yt.hasAttribute("data-bs-toggle") && yt.scrollWidth > yt.clientWidth && (yt.setAttribute("data-bs-toggle", "tooltip"), yt.setAttribute("data-bs-title", yt.textContent), yt.setAttribute("data-bs-placement", "left"));
          const gt = document.querySelectorAll(
            '#grid [data-bs-toggle="tooltip"]'
          );
          window.gridTooltipList = [...gt].map(
            (yt) => new window.bootstrap.Tooltip(yt, {
              container: "body",
              trigger: "hover",
              delay: yt.hasAttribute("data-bs-delay") ? JSON.parse(yt.getAttribute("data-bs-delay")) : {
                show: 500,
                hide: 1e3
              }
            })
          );
        },
        loadError: function(gt) {
          if (gt.status === 401) {
            window.location.reload();
            return;
          }
          gt.status === 200 ? (Q("#curerror").html(ut("Warning: no data found")), Q("#grid").clearGridData()) : Q("#curerror").html(
            ut("Error") + ":&nbsp;" + gt.status + "&nbsp;" + gt.statusText
          );
        },
        loadComplete: function(gt) {
          try {
            gt && gt.meta && z.setReportMeta(w.origin + w.search, gt.meta);
          } catch {
          }
          let yt = null, Ae = null;
          try {
            gt && (gt.preferences || gt.preferences_version) && (Ae = ko(
              z,
              w.meta.reportkey,
              gt.preferences,
              gt.preferences_version
            ), gt.preferences && typeof gt.preferences == "object" && (yt = gt.preferences));
          } catch {
          }
          if (yt)
            try {
              const Jt = z.preferences && z.preferences[w.meta.reportkey] || Ae || {}, ze = zo(
                window.jQuery,
                window.jQuery("#grid"),
                Jt,
                yt
              );
              if (Object.prototype.hasOwnProperty.call(yt, "height")) {
                const Kt = window.jQuery, _n = Jt, On = U.value.variableheight !== !1, Fn = U.value.height && (!On || !_n.details || _n.details === "bottom") ? _n.height ? Math.max(150, _n.height) : U.value.height : Math.max(
                  150,
                  Kt(window).height() - Kt("#grid").offset().top - (U.value.heightmargin || 85)
                );
                Fn && Kt("#grid").jqGrid("setGridHeight", Fn);
              }
              ze.reload && setTimeout(() => {
                try {
                  window.jQuery("#grid").trigger("reloadGrid");
                } catch {
                }
              }, 0);
            } catch {
            }
          try {
            z.syncMenu && z.syncMenu(gt);
          } catch {
          }
          _e.value = gt.records === 0 && Q(this).getGridParam("postData").filters === void 0;
          try {
            const Jt = document.getElementById("grid_empty_message");
            Jt && Jt.parentElement !== Q(this).parent()[0] && Q(this).parent().append(Jt);
          } catch {
          }
          Q("#curerror").html(""), At.value && Es(At.value, gt), window.upload.restoreSelection(), E("grid-data", gt || null);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (gt) => {
              const yt = gt.item[gt.cmName];
              return yt == null || yt === "";
            }
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (gt) => {
              const yt = gt.item[gt.cmName];
              return yt == null || yt === "";
            }
          },
          isnull: {
            operand: "is null",
            text: "is null",
            filter: (gt) => {
              const yt = gt.item[gt.cmName];
              return yt == null || yt === "";
            }
          }
        },
        height: U.value.height && (!it.value || !X.value.details || X.value.details === "bottom") ? X.value.height ? Math.max(150, X.value.height) : U.value.height : Math.max(
          150,
          Q(window).height() - Q("#grid").offset().top - (U.value.heightmargin || 85)
        )
      };
      w.meta.is_popup ? xt.onSelectRow = window.grid.setSelectedRow : V ? (xt.cellEdit = !0, xt.cellsubmit = "clientArray", xt.editurl = w.origin, xt.afterEditCell = window.grid.afterEditCell, xt.beforeSaveCell = window.upload.select) : (xt.onSelectRow = null, xt.singleSelectClickMode = "toggle", xt.multiselect = !1), vt && (xt.multiselect = !0, xt.multiboxonly = !1, xt.noCellSelection = !0, xt.onSelectRow = function() {
        const gt = Q(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(gt.length), E("row-selected", gt);
      }, xt.onSelectAll = function(gt, yt) {
        E("row-selected", yt ? gt || [] : []);
      }, xt.formatCell = function(gt, yt, Ae, Jt, ze) {
        return window.editrow = Jt, window.editcol = ze, Ae;
      }, xt.beforeSelectRow = dn), w.meta.filters && (xt.postData = { filters: JSON.stringify(w.meta.filters) }), U.value.isTreeView && Object.assign(xt, {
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
      }), Q("#grid").jqGrid(xt), U.value.frozenColumns > 0 && Q("#grid").jqGrid("setFrozenColumns"), U.value.multiselect && !w.meta.is_popup && Q("#cb_grid.cbox").click(window.grid.markAllRows), V && Q("th").bindFirst("click", window.upload.validateSort);
      const Ie = Q("#curfilter");
      window.grid.getFilterGroup(Q("#grid"), window.initialfilter, !0, Ie);
    }
    function dn(Q, V) {
      const vt = window.jQuery(this), xt = this.rows, Ie = vt.jqGrid("getGridParam", "selrow");
      if (!V.shiftKey && !V.ctrlKey && !V.target.matches('[type="checkbox"]') && vt.jqGrid("resetSelection"), !V.shiftKey || !Ie) return !0;
      const gt = xt.namedItem(Ie), yt = xt.namedItem(Q), Ae = vt.jqGrid("getGridParam", "selarrrow"), Jt = gt.rowIndex, ze = yt.rowIndex;
      for (let Kt = Math.min(Jt, ze); Kt <= Math.max(Jt, ze); Kt++)
        Kt !== yt.rowIndex ? window.jQuery.inArray(xt[Kt].id, Ae) < 0 && vt.jqGrid("setSelection", xt[Kt].id, !1) : window.jQuery.inArray(xt[Kt].id, Ae) >= 0 && vt.jqGrid("setSelection", xt[Kt].id, !1);
      return !0;
    }
    function pn() {
      window.upload.save(w.saveCallback || void 0);
    }
    function gn() {
      window.upload.undo();
    }
    function Fe(Q) {
      window.jQuery("#actions").val(Q), window.jQuery("#actions1 span").text(Q), window.grid.runAction(Q);
    }
    function Pt() {
      window.grid.showCopy();
    }
    function at() {
      window.grid.showUpdate(w.origin);
    }
    function lt() {
      window.grid.showDelete(w.origin);
    }
    function Ct() {
      z.showTimeBuckets();
    }
    function ft() {
      window.grid.showExport(!0, w.meta.scenario_permissions);
    }
    function et() {
      window.grid.showCustomize(!1);
    }
    function Et() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(0.5);
    }
    function Ft() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function re() {
      window.import_show("", void 0, !0);
    }
    function Ee() {
      window.grid.resetFilter();
    }
    function ci() {
      window.grid.showFilter();
    }
    function mn(Q) {
      window.grid.showFieldList(Q.target);
    }
    function Me(Q) {
      window.grid.keyDownSearch(Q);
    }
    function qn() {
      const Q = w.meta.model;
      Q && (window.location.href = `${z.prefix}/data/${Q.app_label}/${Q.model_name}/add/`);
    }
    function Dn() {
      const Q = window.jQuery, V = document.getElementById("content-main");
      V && (bt = new ResizeObserver(() => {
        Q("#grid").setGridWidth(Q("#content-main").width());
      }), bt.observe(V), mt = () => {
        let vt = Q(window).height() - Q("#grid").offset().top - 63;
        vt < 150 && (vt = 150), Q("#grid").setGridWidth(Q("#content-main").width()), U.value.height || Q("#grid").setGridHeight(vt);
      }, Q(window).bind("resize", mt));
    }
    function vn(Q) {
      if (W.value) {
        _t.value = !0, Y = Q.clientY, It = document.getElementById("content-main"), Bt = It ? It.getBoundingClientRect().height : 0;
        try {
          Q.target.setPointerCapture(Q.pointerId);
        } catch {
        }
      }
    }
    function Mt(Q) {
      var xt;
      if (!_t.value || !It) return;
      const V = Math.max(
        150,
        Bt + (Q.clientY - Y)
      );
      It.style.height = V + "px";
      const vt = (xt = window.jQuery) == null ? void 0 : xt.call(window, "#grid");
      vt && typeof vt.setGridHeight == "function" && vt.setGridHeight(V - 52);
    }
    function yn() {
      var Q, V;
      if (_t.value) {
        _t.value = !1, It = null;
        try {
          (V = (Q = window.grid) == null ? void 0 : Q.saveColumnConfiguration) == null || V.call(Q);
        } catch {
        }
      }
    }
    function rr() {
      if (!ot.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable())
        return;
      const Q = window.jQuery;
      Q("#content-main").on("dragover", function(V) {
        if (V.originalEvent.dataTransfer.types)
          for (const vt of V.originalEvent.dataTransfer.types)
            vt === "Files" && (Q("#content-main").addClass("dropfile"), V.stopPropagation(), V.preventDefault());
      }).on("dragleave", function(V) {
        Q("#content-main").removeClass("dropfile"), V.stopPropagation(), V.preventDefault();
      }).on("drop", function(V) {
        V.originalEvent.dataTransfer.files.length > 0 && (window.import_show(
          "",
          void 0,
          !0,
          void 0,
          V.originalEvent.dataTransfer.files
        ), V.preventDefault());
      });
    }
    return No(async () => {
      if (await To(), Vt(), Xt(), At.value && At.value.init && At.value.init(), At.value && $.value)
        try {
          Fo(At.value, $.value);
        } catch {
        }
      Dn(), rr(), window.addEventListener("pointermove", Mt), window.addEventListener("pointerup", yn), E("grid-ready");
    }), Ro(() => {
      const Q = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const V of window.gridTooltipList)
          V && typeof V.dispose == "function" && V.dispose();
        window.gridTooltipList = [];
      }
      try {
        Io(At.value, $.value);
      } catch {
      }
      At.value = null, bt && (bt.disconnect(), bt = null), window.removeEventListener("pointermove", Mt), window.removeEventListener("pointerup", yn), mt && (Q(window).unbind("resize", mt), mt = null);
      try {
        const V = document.getElementById("grid_empty_message"), vt = document.getElementById("content-main");
        V && vt && V.parentElement !== vt && vt.appendChild(V), Q("#grid").data("jqGrid") && Q("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (Q, V) => {
      const vt = si("tooltip");
      return tt(), rt("div", {
        ref_key: "rootEl",
        ref: $
      }, [
        vs(Ns, {
          meta: d.meta,
          title: d.title,
          "post-title": d.postTitle,
          "help-url": d.helpUrl
        }, {
          filter: Oe(() => [
            V[3] || (V[3] = ye(" ", -1)),
            U.value.filterable ? (tt(), rt("span", wh, [
              V[1] || (V[1] = K("span", { id: "curfilter" }, null, -1)),
              V[2] || (V[2] = ye("   ", -1)),
              K("div", bh, [
                K("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: B(ut)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: mn,
                  onKeydown: Me
                }, null, 40, Mh),
                Tt((tt(), rt("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: ci
                }, [...V[0] || (V[0] = [
                  K("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [vt, B(ut)("Filter editor")]
                ]),
                Tt((tt(), rt("span", xh, [
                  K("span", { innerHTML: nt.value }, null, 8, Sh)
                ])), [
                  [
                    vt,
                    B(wt)(B(ut)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              Tt((tt(), rt("div", kh, [
                K("div", { class: "ms-1" }, [
                  K("i", {
                    id: "resetfilter",
                    onClick: Ee,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [vt, B(wt)(B(ut)("clear filters"))]
              ])
            ])) : Dt("", !0)
          ]),
          _: 1
        }, 8, ["meta", "title", "post-title", "help-url"]),
        K("div", Ch, [
          K("div", Eh, [
            jt(Q.$slots, "save_undo_buttons", {}, () => [
              !U.value.is_popup && U.value.editable && ot.value.haschangeperm ? (tt(), rt(De, { key: 0 }, [
                Tt((tt(), rt("span", Ah, [
                  K("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "save",
                    onClick: pn,
                    innerHTML: B(wt)(B(ut)("Save"))
                  }, null, 8, zh)
                ])), [
                  [vt, B(wt)(B(ut)("save changes"))]
                ]),
                Tt((tt(), rt("span", Nh, [
                  K("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "undo",
                    onClick: gn,
                    innerHTML: B(wt)(B(ut)("Undo"))
                  }, null, 8, Th)
                ])), [
                  [vt, B(wt)(B(ut)("undo changes"))]
                ]),
                ct.value.length ? (tt(), rt(De, { key: 0 }, [
                  ct.value.length === 1 ? (tt(), rt(De, { key: 0 }, [
                    K("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: ct.value[0].name
                    }, null, 8, Rh),
                    K("button", {
                      class: "btn btn-primary me-1",
                      disabled: "",
                      id: "actions1",
                      name: ct.value[0].name
                    }, Zt(B(wt)(ct.value[0].label)), 9, Ph)
                  ], 64)) : (tt(), rt(De, { key: 1 }, [
                    V[4] || (V[4] = K("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: ""
                    }, null, -1)),
                    K("div", Lh, [
                      K("button", qh, [
                        K("span", null, Zt(B(wt)(B(ut)("select action"))), 1)
                      ]),
                      K("ul", Dh, [
                        (tt(!0), rt(De, null, ms(ct.value, (xt) => (tt(), rt("li", {
                          key: xt.name
                        }, [
                          K("a", {
                            class: "dropdown-item",
                            name: xt.name,
                            onClick: Po((Ie) => Fe(xt.name), ["prevent"])
                          }, Zt(B(wt)(xt.label)), 9, Oh)
                        ]))), 128))
                      ])
                    ])
                  ], 64))
                ], 64)) : Dt("", !0)
              ], 64)) : Dt("", !0)
            ])
          ]),
          K("div", Fh, [
            jt(Q.$slots, "toolicons", {}, () => [
              ot.value.hasaddperm ? Tt((tt(), rt("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                onClick: qn,
                "data-bs-placement": "top"
              }, [...V[5] || (V[5] = [
                K("span", { class: "fa fa-plus" }, null, -1)
              ])])), [
                [vt, B(ut)("Create new object")]
              ]) : Dt("", !0),
              Tt((tt(), rt("span", Ih, [
                ot.value.hasaddperm && !U.value.is_popup && U.value.canDuplicate ? (tt(), rt("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  disabled: "",
                  id: "copy_selected",
                  onClick: Pt,
                  "data-bs-placement": "top"
                }, [...V[6] || (V[6] = [
                  K("span", { class: "fa fa-copy" }, null, -1)
                ])])) : Dt("", !0)
              ])), [
                [vt, B(wt)(B(ut)("Copy selected objects"))]
              ]),
              Tt((tt(), rt("span", $h, [
                ot.value.haschangeperm && !U.value.is_popup ? (tt(), rt("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "edit_selected",
                  disabled: "",
                  onClick: at,
                  "data-bs-placement": "top"
                }, [...V[7] || (V[7] = [
                  K("span", { class: "fa fa-edit" }, null, -1)
                ])])) : Dt("", !0)
              ])), [
                [vt, B(ut)("Update objects")]
              ]),
              Tt((tt(), rt("span", jh, [
                ot.value.hasdeleteperm && !U.value.is_popup ? (tt(), rt("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "delete_selected",
                  disabled: "",
                  "data-bs-placement": "top",
                  onClick: lt
                }, [...V[8] || (V[8] = [
                  K("span", { class: "fa fa-minus" }, null, -1)
                ])])) : Dt("", !0)
              ])), [
                [vt, B(wt)(B(ut)("Delete selected objects"))]
              ]),
              U.value.hasTimeBuckets ? Tt((tt(), rt("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: Ct,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...V[9] || (V[9] = [
                K("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [vt, B(wt)(B(ut)("set time horizon"))]
              ]) : Dt("", !0),
              ot.value.hasaddperm ? Tt((tt(), rt("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                id: "csvimport",
                "data-bs-placement": "top",
                onClick: re
              }, [...V[10] || (V[10] = [
                K("span", { class: "fa fa-arrow-up" }, null, -1)
              ])])), [
                [vt, B(wt)(B(ut)("Import CSV or Excel file"))]
              ]) : Dt("", !0),
              Tt((tt(), rt("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: ft,
                "data-bs-placement": "top"
              }, [...V[11] || (V[11] = [
                K("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [vt, B(wt)(B(ut)("export as CSV or Excel file"))]
              ]),
              Tt((tt(), rt("button", {
                id: "customize",
                class: "btn btn-sm btn-primary me-1",
                onClick: et,
                "data-bs-placement": "top"
              }, [...V[12] || (V[12] = [
                K("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [vt, B(wt)(B(ut)("customize"))]
              ]),
              we.value ? (tt(), rt(De, { key: 3 }, [
                Tt((tt(), rt("button", {
                  id: "zoomin",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: Et,
                  "data-bs-placement": "top"
                }, [...V[13] || (V[13] = [
                  K("span", { class: "fa fa-search-plus" }, null, -1)
                ])])), [
                  [vt, B(wt)(B(ut)("zoom in"))]
                ]),
                Tt((tt(), rt("button", {
                  id: "zoomout",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: Ft,
                  "data-bs-placement": "top"
                }, [...V[14] || (V[14] = [
                  K("span", { class: "fa fa-search-minus" }, null, -1)
                ])])), [
                  [vt, B(wt)(B(ut)("zoom out"))]
                ])
              ], 64)) : Dt("", !0)
            ]),
            jt(Q.$slots, "toolicons-extra")
          ])
        ]),
        jt(Q.$slots, "before-table"),
        K("div", Bh, [
          K("div", Uh, [
            V[15] || (V[15] = K("table", {
              id: "grid",
              class: "table table-striped",
              style: { "background-color": "white" }
            }, null, -1)),
            V[16] || (V[16] = K("div", { id: "gridpager" }, null, -1)),
            Q.$slots["empty-message"] || d.meta.message_when_empty ? Tt((tt(), rt("div", Hh, [
              jt(Q.$slots, "empty-message", {}, () => [
                K("span", {
                  innerHTML: d.meta.message_when_empty
                }, null, 8, Vh)
              ])
            ], 512)), [
              [Nf, _e.value]
            ]) : Dt("", !0)
          ])
        ]),
        jt(Q.$slots, "after_table"),
        K("div", Gh, [
          K("span", {
            id: "resize-handle",
            class: "fa fa-bars handle",
            style: ys({
              display: W.value ? "inline-block" : "none",
              touchAction: "none",
              cursor: "ns-resize"
            }),
            onPointerdown: vn
          }, null, 36)
        ])
      ], 512);
    };
  }
}, Xh = {
  key: 0,
  id: "filterform"
}, Wh = { class: "input-group d-inline-flex w-auto" }, Qh = ["placeholder"], Zh = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, Jh = ["innerHTML"], Kh = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, td = { class: "row" }, ed = {
  id: "save_undo",
  class: "col-auto"
}, nd = { class: "d-inline-block me-1" }, rd = ["innerHTML"], id = { class: "d-inline-block me-1" }, od = ["innerHTML"], ad = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, ud = {
  key: 0,
  class: "btn-group me-1",
  role: "group"
}, sd = {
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
  setup(d) {
    const l = d, w = Ln(), E = _s(), z = ai(eh, null), O = ce(null), F = ce(null), $ = kt(() => l.meta.report || {}), U = kt(() => l.meta.permissions || {}), X = kt(() => l.meta.mode || "table"), it = kt(
      () => Array.isArray(l.meta.args) && l.meta.args.length > 0
    );
    let W = null, ot = null;
    const ct = kt(() => {
      const at = w.preferences && w.preferences[l.meta.reportkey] && w.preferences[l.meta.reportkey].favorites || l.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(at).sort().map(
        (Ct) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${Ct}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${wt(ut("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function nt() {
      const at = l.search && l.search.length > 0;
      return l.origin + (at ? l.search + "&format=json" : "?format=json");
    }
    function bt(at, lt) {
      return !at || !at.trim() ? lt : new Function("return [" + at + "];")();
    }
    function mt(at, lt) {
      return !at || !at.trim() ? lt : new Function("return (" + at + ");")();
    }
    function _t() {
      const at = bt(l.meta.colmodel, []), lt = l.meta.preferences || {};
      if (X.value === "graph")
        return [
          ...at,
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
      const Ct = [
        ...at,
        {
          name: "columns",
          label: " ",
          sortable: !1,
          width: lt.label_width || 150,
          align: "left",
          formatter: window.grid.pivotcolumns,
          search: !1,
          frozen: !0,
          title: !1
        }
      ];
      for (const ft of l.meta.timebuckets || [])
        Ct.push({
          name: ft.name,
          label: ft.history ? `<i style="font-weight:normal">${ft.name}</i>` : ft.name,
          history: !!ft.history,
          startdate: ft.startdate,
          enddate: ft.enddate,
          sortable: !1,
          width: 90,
          align: "center",
          // A missing renderer (misconfigured route) renders the raw value
          // instead of crashing the whole grid.
          formatter: (et, Et, Ft) => W ? W.crosses(et, Et, Ft) : et,
          search: !1,
          title: !1,
          headerTitle: ft.header
        });
      return Ct;
    }
    function Y() {
      var et;
      window.reportkey = l.meta.reportkey, Lo(l.meta), window.initialfilter = l.meta.filters || void 0, window.default_sort = l.meta.default_sort || "", window.currency = "";
      const at = mt(
        l.meta.cross_list ? "[" + l.meta.cross_list + "]" : "",
        []
      ), lt = mt(l.meta.cross_idx, []), Ct = l.meta.timebuckets || [];
      window.cross = at, window.cross_idx = lt, window.timebuckets = Ct, Eo({
        timebuckets: Ct,
        formatNumber: (et = window.grid) == null ? void 0 : et.formatNumber
      });
      const ft = {
        prefix: w.prefix,
        t: ut,
        dateStyleWithHours: !!l.meta.date_style_with_hours,
        mode: l.meta.mode || "table",
        store: w,
        extra: l.meta.extra || {},
        d3: ae,
        graph: hn
      };
      W = Cs(
        (Et) => z ? z(Et, l.meta) : null,
        ft
      ), W && (W.init(at, lt, Ct), typeof W.installGlobals == "function" && W.installGlobals());
    }
    function Bt() {
      const at = window.jQuery, lt = $.value.editable && U.value.haschangeperm, Ct = it.value || X.value === "graph", ft = {
        url: nt(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        beforeProcessing() {
          W && W.init(window.cross, window.cross_idx, window.timebuckets);
        },
        loadBeforeSend: function(et) {
          try {
            et && w.menuVersion != null && et.setRequestHeader("X-Menu-Version", String(w.menuVersion));
            const Et = w.getPreferenceVersion && w.getPreferenceVersion(l.meta.reportkey);
            et && Et && et.setRequestHeader("X-Preferences-Version", String(Et));
          } catch {
          }
        },
        colModel: _t(),
        rowNum: l.meta.pagesize,
        rowList: [
          `${l.meta.pagesize}:${l.meta.pagesize}`,
          `${5 * l.meta.pagesize}:${5 * l.meta.pagesize}`,
          `${10 * l.meta.pagesize}:${10 * l.meta.pagesize}`,
          `9999999:${ut("All")}`
        ],
        pager: "#gridpager",
        viewrecords: !0,
        pagingDuringEditing: "cancel",
        sortingDuringEditing: "cancel",
        reloadingDuringEditing: "cancel",
        sortorder: l.meta.sord,
        sortname: l.meta.sidx,
        iconSet: "fontAwesome",
        guiStyle: "bootstrap5Primary",
        hidegrid: !1,
        gridComplete: function() {
          if (at("#tooltip").css("display", "none"), window.bootstrap && window.bootstrap.Tooltip) {
            if (window.pivotTooltipList && window.pivotTooltipList.length)
              for (const Et of window.pivotTooltipList)
                Et && typeof Et.dispose == "function" && Et.dispose();
            window.pivotTooltipList = [];
            const et = document.querySelectorAll(
              '#grid .fa-warning[data-bs-toggle="tooltip"]'
            );
            window.pivotTooltipList = [...et].map(
              (Et) => window.bootstrap.Tooltip.getOrCreateInstance(Et, {
                container: "body",
                trigger: "hover",
                placement: Et.getAttribute("data-bs-placement") || "left",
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
        onPaging: (et) => window.grid.saveColumnConfiguration(et),
        autowidth: !0,
        shrinkToFit: X.value !== "table",
        searching: {
          multipleSearch: !0,
          multipleGroup: !0,
          closeOnEscape: !0,
          searchOnEnter: !0,
          searchOperators: !0,
          zIndex: 5e3,
          width: 700
        },
        loadError: function(et) {
          if (et.status === 401) {
            window.location.reload();
            return;
          }
          at("#load_grid").show(), et.status === 200 ? (at("#curerror").html(ut("Warning: no data found")), at("#grid").clearGridData()) : at("#curerror").html(
            ut("Error") + ":&nbsp;" + et.status + "&nbsp;" + et.statusText
          );
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (et) => et.item[et.cmName] === void 0 || et.item[et.cmName] === null || et.item[et.cmName] === ""
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (et) => et.item[et.cmName] === void 0 || et.item[et.cmName] === null || et.item[et.cmName] === ""
          }
        },
        height: $.value.height ? $.value.height : Math.max(
          150,
          at(window).height() - at("#grid").offset().top - $.value.heightmargin
        )
      };
      lt ? (ft.cellsubmit = "clientArray", ft.editurl = l.origin, ft.beforeSaveCell = window.upload.select) : (ft.onSelectRow = function() {
        at(this).resetSelection();
      }, ft.formatCell = function(et, Et, Ft, re, Ee) {
        return window.editrow = re, window.editcol = Ee, Ft;
      }), l.meta.filters && (ft.postData = { filters: JSON.stringify(l.meta.filters) }, ft.search = !0), Ct && W ? ft.loadComplete = (et) => {
        try {
          et && et.meta && w.setReportMeta(l.origin + l.search, et.meta);
        } catch {
        }
        let Et = null, Ft = null;
        try {
          et && (et.preferences || et.preferences_version) && (Ft = ko(
            w,
            l.meta.reportkey,
            et.preferences,
            et.preferences_version
          ), et.preferences && typeof et.preferences == "object" && (Et = et.preferences));
        } catch {
        }
        if (Et)
          try {
            const re = w.preferences && w.preferences[l.meta.reportkey] || Ft || {};
            zo(
              window.jQuery,
              window.jQuery("#grid"),
              re,
              Et
            ).reload && setTimeout(() => {
              try {
                window.jQuery("#grid").trigger("reloadGrid");
              } catch {
              }
            }, 0);
          } catch {
          }
        try {
          w.syncMenu && w.syncMenu(et);
        } catch {
        }
        try {
          Fo(W, O.value, et);
        } catch (re) {
          console.error("Failed to draw pivot graphs", re);
        }
      } : ft.loadComplete = (et) => {
        let Et = null, Ft = null;
        try {
          et && (et.preferences || et.preferences_version) && (Ft = ko(
            w,
            l.meta.reportkey,
            et.preferences,
            et.preferences_version
          ), et.preferences && typeof et.preferences == "object" && (Et = et.preferences));
        } catch {
        }
        if (Et)
          try {
            const re = w.preferences && w.preferences[l.meta.reportkey] || Ft || {};
            zo(
              window.jQuery,
              window.jQuery("#grid"),
              re,
              Et
            ).reload && setTimeout(() => {
              try {
                window.jQuery("#grid").trigger("reloadGrid");
              } catch {
              }
            }, 0);
          } catch {
          }
        try {
          w.syncMenu && w.syncMenu(et);
        } catch {
        }
      }, at("#grid").jqGrid(ft), X.value === "table" && at("#grid").jqGrid("setFrozenColumns"), l.meta.filters && window.grid.getFilterGroup(
        at("#grid"),
        l.meta.filters,
        !0,
        at("#curfilter")
      ), lt && at("th").bindFirst("click", window.upload.validateSort);
    }
    function It(at) {
      const lt = (l.search || "").replace(/[?&]mode=(table|graph)/, ""), Ct = `${lt}${lt.length ? "&" : "?"}mode=${at}`;
      E.push(E.currentRoute.value.path + Ct);
    }
    function At() {
      window.upload.save();
    }
    function _e() {
      window.upload.undo();
    }
    function we() {
      w.showTimeBuckets();
    }
    function fe() {
      window.grid.showExport(!1, l.meta.scenario_permissions);
    }
    function be() {
      window.grid.showCustomize(!0);
    }
    function Vt() {
      window.import_show("", void 0, !0);
    }
    function Xt() {
      window.grid.resetFilter();
    }
    function dn() {
      window.grid.showFilter();
    }
    function pn(at) {
      window.grid.showFieldList(at.target);
    }
    function gn(at) {
      window.grid.keyDownSearch(at);
    }
    No(async () => {
      if (await To(), Y(), it.value && Fe(), Bt(), $.value.height) {
        const at = window.jQuery;
        at("#grid").gridResize({
          handles: "s",
          minHeight: $.value.height,
          resize: () => {
            clearTimeout(ot), ot = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", Pt);
    });
    function Fe() {
      var ft, et;
      const at = window.jQuery, lt = F.value || (((et = (ft = O.value) == null ? void 0 : ft.querySelector) == null ? void 0 : et.call(ft, "#graph")) ?? document.getElementById("graph"));
      if (!lt) return;
      try {
        if (W && typeof W.singleSize == "function") {
          const Et = W.singleSize(lt, { mode: X.value });
          if (Et && Et.width > 0 && Et.height > 0) {
            at(lt).width(Et.width).height(Et.height);
            return;
          }
        }
      } catch {
      }
      const Ct = at(window).height();
      at(lt).width(at(window).width() - 60).height(
        Ct > 800 || Ct < 550 ? X.value === "graph" ? 360 : 400 : Ct - 450
      );
    }
    function Pt() {
      const at = window.jQuery;
      (it.value || X.value === "graph") && at("#grid").jqGrid("getGridParam", "width") !== at("#content-main").width() && (Fe(), clearTimeout(ot), ot = setTimeout(() => at("#grid").trigger("reloadGrid"), 200)), at("#grid").setGridWidth(at("#content-main").width());
    }
    return Ro(() => {
      const at = window.jQuery;
      if (window.removeEventListener("resize", Pt), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const lt of window.pivotTooltipList)
          lt && typeof lt.dispose == "function" && lt.dispose();
        window.pivotTooltipList = [];
      }
      try {
        Io(W, O.value);
      } catch {
      }
      W = null, Eo();
      try {
        at("#grid").data("jqGrid") && at("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (at, lt) => {
      const Ct = si("tooltip");
      return tt(), rt("div", {
        ref_key: "rootEl",
        ref: O
      }, [
        vs(Ns, {
          meta: d.meta,
          title: d.title,
          "post-title": d.postTitle,
          "help-url": d.helpUrl
        }, {
          filter: Oe(() => [
            $.value.filterable && !it.value ? (tt(), rt("span", Xh, [
              lt[3] || (lt[3] = K("span", { id: "curfilter" }, null, -1)),
              lt[4] || (lt[4] = ye("   ", -1)),
              K("div", Wh, [
                K("input", {
                  id: "addsearch",
                  class: "form-control",
                  placeholder: B(ut)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: pn,
                  onKeydown: gn
                }, null, 40, Qh),
                Tt((tt(), rt("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: dn
                }, [...lt[2] || (lt[2] = [
                  K("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [Ct, B(ut)("Filter editor")]
                ]),
                Tt((tt(), rt("span", Zh, [
                  K("span", { innerHTML: ct.value }, null, 8, Jh)
                ])), [
                  [
                    Ct,
                    B(wt)(B(ut)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              Tt((tt(), rt("div", Kh, [
                K("div", { class: "ms-1" }, [
                  K("i", {
                    id: "resetfilter",
                    onClick: Xt,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [Ct, B(wt)(B(ut)("clear filters"))]
              ])
            ])) : Dt("", !0)
          ]),
          _: 1
        }, 8, ["meta", "title", "post-title", "help-url"]),
        K("div", td, [
          K("div", ed, [
            !d.meta.is_popup && $.value.editable && U.value.haschangeperm ? (tt(), rt(De, { key: 0 }, [
              Tt((tt(), rt("span", nd, [
                K("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: At,
                  innerHTML: B(wt)(B(ut)("Save"))
                }, null, 8, rd)
              ])), [
                [Ct, B(wt)(B(ut)("save changes"))]
              ]),
              Tt((tt(), rt("span", id, [
                K("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: _e,
                  innerHTML: B(wt)(B(ut)("Undo"))
                }, null, 8, od)
              ])), [
                [Ct, B(wt)(B(ut)("undo changes"))]
              ])
            ], 64)) : Dt("", !0)
          ]),
          K("div", ad, [
            jt(at.$slots, "toolicons", {}, () => [
              $.value.hasTimeBuckets && !it.value ? (tt(), rt("div", ud, [
                Tt((tt(), rt("button", {
                  "data-bs-placement": "top",
                  class: xo([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    X.value === "table" ? "active" : ""
                  ]),
                  type: "button",
                  id: "gridmode",
                  name: "mode",
                  onClick: lt[0] || (lt[0] = (ft) => It("table"))
                }, [...lt[5] || (lt[5] = [
                  K("span", {
                    class: "fa fa-table fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [Ct, B(wt)(B(ut)("display table"))]
                ]),
                Tt((tt(), rt("button", {
                  "data-bs-placement": "top",
                  class: xo([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    X.value === "graph" ? "active" : ""
                  ]),
                  type: "button",
                  id: "graphmode",
                  name: "mode",
                  onClick: lt[1] || (lt[1] = (ft) => It("graph"))
                }, [...lt[6] || (lt[6] = [
                  K("span", {
                    class: "fa fa-picture-o fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [Ct, B(wt)(B(ut)("display graph"))]
                ])
              ])) : Dt("", !0),
              $.value.hasTimeBuckets ? Tt((tt(), rt("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: we,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...lt[7] || (lt[7] = [
                K("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [Ct, B(wt)(B(ut)("set time horizon"))]
              ]) : Dt("", !0),
              $.value.editable && U.value.haschangeperm ? Tt((tt(), rt("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                onClick: Vt,
                "data-bs-placement": "top"
              }, [...lt[8] || (lt[8] = [
                K("span", {
                  id: "csvimport",
                  class: "fa fa-arrow-up"
                }, null, -1)
              ])])), [
                [Ct, B(wt)(B(ut)("Import CSV or Excel file"))]
              ]) : Dt("", !0),
              Tt((tt(), rt("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: fe,
                "data-bs-placement": "top"
              }, [...lt[9] || (lt[9] = [
                K("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [Ct, B(wt)(B(ut)("export as CSV or Excel file"))]
              ]),
              Tt((tt(), rt("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: be,
                "data-bs-placement": "top"
              }, [...lt[10] || (lt[10] = [
                K("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [Ct, B(wt)(B(ut)("customize"))]
              ])
            ]),
            jt(at.$slots, "toolicons-extra")
          ])
        ]),
        it.value ? (tt(), rt("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: F,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : Dt("", !0),
        lt[11] || (lt[11] = Tf('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ], 512);
    };
  }
}, ld = { class: "row mt-3" }, cd = { class: "col" }, fd = {
  key: 0,
  class: "col-auto d-flex ms-auto align-items-top"
}, hd = ["href"], jd = {
  __name: "TitleRow",
  props: {
    title: { type: String, required: !0 },
    post_title: { type: String, default: "" },
    helpUrl: { type: String, default: "" }
  },
  setup(d) {
    const l = d, w = kt(
      () => Do(ut(l.title), ut(l.post_title)).headingTitle
    );
    return (E, z) => {
      const O = si("tooltip");
      return tt(), rt("div", ld, [
        K("div", cd, [
          K("h1", null, [
            ye(Zt(w.value) + " ", 1),
            K("small", null, [
              jt(E.$slots, "filter"),
              z[0] || (z[0] = ye("   ", -1)),
              z[1] || (z[1] = K("span", { id: "curerror" }, null, -1))
            ])
          ])
        ]),
        d.helpUrl ? (tt(), rt("div", fd, [
          K("h1", null, [
            Tt((tt(), rt("a", {
              class: "ms-1",
              href: `/static/doc/${d.helpUrl}`,
              target: "_blank",
              "data-bs-placement": "top",
              "data-bs-offset": "0,7"
            }, [...z[2] || (z[2] = [
              K("span", { class: "fa fa-question" }, null, -1)
            ])], 8, hd)), [
              [O, B(wt)(B(ut)("Help"))]
            ])
          ])
        ])) : Dt("", !0)
      ]);
    };
  }
}, dd = {
  key: 0,
  class: "alert alert-warning m-2",
  role: "alert"
}, Bd = {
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
  setup(d, { expose: l, emit: w }) {
    const E = d, z = w, { el: O, renderer: F, error: $, mount: U, update: X, remount: it } = Qf({
      factory: (W) => E.factory(W),
      rendererOptions: () => E.rendererOptions,
      data: () => E.data,
      mountArgs: () => E.mountArgs,
      autoResize: E.autoResize,
      onMount: (W) => {
        z("mounted", W), z("ready", W);
      },
      onUpdate: (W) => z("updated", W)
    });
    return nr($, (W) => {
      W && z("error", W);
    }), l({ el: O, renderer: F, mount: U, update: X, remount: it }), (W, ot) => (tt(), rt("div", {
      ref_key: "el",
      ref: O,
      class: "d3-chart",
      style: ys(d.style)
    }, [
      jt(W.$slots, "default"),
      B($) ? (tt(), rt("div", dd, Zt(B(ut)("Chart could not be rendered.")), 1)) : Dt("", !0)
    ], 4));
  }
}, pd = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, gd = ["href"], Ts = {
  __name: "NotFound",
  setup(d) {
    const l = Ln(), w = kt(() => l.base);
    return (E, z) => (tt(), rt("div", pd, [
      ye(Zt(B(ut)("Page not found:")) + " " + Zt(E.$route.path) + ". ", 1),
      K("a", {
        href: w.value + "/",
        class: "text-decoration-underline ms-2"
      }, Zt(B(ut)("Back to dashboard")), 9, gd)
    ]));
  }
}, md = {
  key: 0,
  class: "text-center mt-5"
}, vd = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Ud = {
  __name: "GridReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(d) {
    const l = d, {
      meta: w,
      loading: E,
      error: z,
      isNotFound: O,
      reload: F,
      origin: $,
      search: U,
      title: X
    } = As(["grid", "pegging"]), it = kt(() => l.title ?? X.value ?? null);
    return (W, ot) => (tt(), rt("div", null, [
      B(E) ? (tt(), rt("div", md, [...ot[1] || (ot[1] = [
        K("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : B(O) ? (tt(), ui(Ts, { key: 1 })) : B(z) ? (tt(), rt("div", vd, [
        ye(Zt(B(ut)("Failed to load this report.")) + " ", 1),
        K("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: ot[0] || (ot[0] = Po((...ct) => B(F) && B(F)(...ct), ["prevent"]))
        }, Zt(B(ut)("Retry")), 1)
      ])) : B(w) ? (tt(), ui(Yh, {
        key: 3,
        meta: B(w),
        origin: B($),
        search: B(U),
        title: it.value,
        "post-title": d.postTitle,
        "help-url": d.helpUrl
      }, {
        save_undo_buttons: Oe((ct) => [
          jt(W.$slots, "save_undo_buttons", cn(fn(ct)))
        ]),
        toolicons: Oe((ct) => [
          jt(W.$slots, "toolicons", cn(fn(ct)))
        ]),
        "toolicons-extra": Oe((ct) => [
          jt(W.$slots, "toolicons-extra", cn(fn(ct)))
        ]),
        after_table: Oe((ct) => [
          jt(W.$slots, "after_table", cn(fn(ct)))
        ]),
        "empty-message": Oe((ct) => [
          jt(W.$slots, "empty-message", cn(fn(ct)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search", "title", "post-title", "help-url"])) : Dt("", !0)
    ]));
  }
}, yd = {
  key: 0,
  class: "text-center mt-5"
}, _d = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Hd = {
  __name: "PivotReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(d) {
    const l = d, {
      meta: w,
      loading: E,
      error: z,
      isNotFound: O,
      reload: F,
      origin: $,
      search: U,
      title: X
    } = As(["pivot"]), it = kt(() => l.title ?? X.value ?? null);
    return (W, ot) => (tt(), rt("div", null, [
      B(E) ? (tt(), rt("div", yd, [...ot[1] || (ot[1] = [
        K("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : B(O) ? (tt(), ui(Ts, { key: 1 })) : B(z) ? (tt(), rt("div", _d, [
        ye(Zt(B(ut)("Failed to load this report.")) + " ", 1),
        K("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: ot[0] || (ot[0] = Po((...ct) => B(F) && B(F)(...ct), ["prevent"]))
        }, Zt(B(ut)("Retry")), 1)
      ])) : B(w) ? (tt(), ui(sd, {
        key: 3,
        meta: B(w),
        origin: B($),
        search: B(U),
        title: it.value,
        "post-title": d.postTitle,
        "help-url": d.helpUrl
      }, {
        toolicons: Oe((ct) => [
          jt(W.$slots, "toolicons", cn(fn(ct)))
        ]),
        "toolicons-extra": Oe((ct) => [
          jt(W.$slots, "toolicons-extra", cn(fn(ct)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search", "title", "post-title", "help-url"])) : Dt("", !0)
    ]));
  }
};
export {
  Bd as D3Chart,
  Ns as DetailHeader,
  nh as FormatterCreatorKey,
  Yh as FreppleGrid,
  sd as FrepplePivotGrid,
  Ud as GridReportView,
  Ts as NotFound,
  eh as PivotRendererKey,
  Hd as PivotReportView,
  ls as THEME_BOOTSTRAP_ID,
  cs as THEME_FONTS_ID,
  jd as TitleRow,
  rh as TreeCreatorKey,
  Xe as apiFetch,
  Sd as apiGet,
  qf as apiPost,
  ah as applyGridColumnPreferences,
  zo as applyGridPreferenceChanges,
  Ff as applyPreferenceEnvelope,
  ds as applyPreferencesPatch,
  ko as applyPreferencesResponse,
  hs as applyTheme,
  $d as callWidget,
  wt as capfirst,
  zs as cleanRouteParam,
  ih as cleanRouteParams,
  Id as clearScopedSvgs,
  Zf as consumeEmbeddedBootstrap,
  ae as d3,
  Td as defineRouteTitle,
  Kf as fetchReportPreferences,
  Hf as formatTitle,
  ks as getBranding,
  Pf as getCsrfToken,
  $o as getEmbeddedBootstrap,
  Rd as getRouteTitleFn,
  hn as graph,
  li as i18nVersion,
  Cd as interpolate,
  Dd as measureSingle,
  Od as measureWidth,
  th as normalizePermission,
  xd as onJsonResponse,
  kd as preferenceVersionHeaders,
  Lo as publishPreferences,
  So as readSpaBootstrap,
  Ed as reloadCatalog,
  Of as resetReportGlobals,
  Do as resolveCanonicalTitle,
  Ld as resolveRouteTitle,
  qd as resolveSingleElement,
  Fd as resolveTargets,
  Pd as routeUrl,
  Vf as setDocumentTitle,
  Ad as setExactTitle,
  ut as t,
  Qf as useD3Chart,
  zd as usePermissions,
  Nd as useProvidedCreator,
  Jf as useReportMeta,
  As as useReportScreen,
  Ln as useSpaStore
};
