import { defineStore as Pf } from "pinia";
import { ref as he, shallowRef as oi, onMounted as Po, nextTick as Ro, watch as rr, toValue as ri, onBeforeUnmount as Lo, computed as xt, inject as ui, resolveDirective as li, openBlock as tt, createElementBlock as rt, Fragment as De, createElementVNode as K, createTextVNode as we, toDisplayString as Wt, renderSlot as Bt, withDirectives as Tt, unref as j, createCommentVNode as Ot, renderList as ys, normalizeClass as So, createVNode as _s, withCtx as Oe, withModifiers as qo, vShow as Rf, normalizeStyle as ws, createStaticVNode as Lf, createBlock as si, normalizeProps as cn, guardReactiveProps as fn } from "vue";
import { useRoute as bs, useRouter as Ms } from "vue-router";
function xs() {
  const d = "csrftoken=", l = decodeURIComponent(document.cookie);
  for (let b of l.split(";"))
    if (b = b.trim(), b.indexOf(d) === 0) return b.substring(d.length);
  return "";
}
const ai = [];
function Md(d) {
  return typeof d == "function" && ai.push(d), () => {
    const l = ai.indexOf(d);
    l !== -1 && ai.splice(l, 1);
  };
}
function qf(d, l) {
  if (!(!d || typeof d != "object"))
    for (const b of ai.slice())
      try {
        b(d, l);
      } catch {
      }
}
async function Xe(d, l = {}, b = null) {
  const A = b && b.prefix || "", T = A && !(d === A || d.startsWith(A + "/")) ? A + (d.startsWith("/") ? d : "/" + d) : d, B = (l.method || "GET").toUpperCase(), $ = {
    "X-Requested-With": "XMLHttpRequest",
    ...l.headers || {}
  };
  b && b.menuVersion != null && !$["X-Menu-Version"] && ($["X-Menu-Version"] = String(b.menuVersion)), l.body && !$["Content-Type"] && typeof l.body == "string" && ($["Content-Type"] = "application/json"), B !== "GET" && B !== "HEAD" && B !== "OPTIONS" && ($["X-CSRFToken"] = xs());
  const I = await fetch(T, {
    credentials: "same-origin",
    ...l,
    method: B,
    headers: $
  });
  if (I.status === 401) {
    const X = I.headers.get("X-Login-URL"), it = window.location.pathname + window.location.search, Y = (nt) => (nt || "").startsWith("/data/login/"), at = X ? new URL(X, window.location.origin) : null, ct = at ? at.pathname + at.search : null;
    throw Y(window.location.pathname) && (!ct || Y(at.pathname)) ? new Error("Session expired") : ct && ct === it ? new Error("Session expired") : (X ? window.location.href = X : window.location.reload(), new Error("Session expired"));
  }
  if (I.redirected && (I.headers.get("content-type") || "").toLowerCase().includes("text/html"))
    throw window.location.reload(), new Error("Session expired");
  if (!I.ok) {
    const X = await I.text().catch(() => ""), it = new Error(`Request failed (${I.status})`);
    it.status = I.status, it.detail = X;
    try {
      it.data = JSON.parse(X);
    } catch {
    }
    throw it;
  }
  if ((I.headers.get("content-type") || "").includes("application/json")) {
    const X = await I.json();
    return qf(X, b), X;
  }
  return I.text();
}
function xd(d, l = null, b = {}) {
  return Xe(d, { ...b, method: "GET" }, l);
}
function Ss(d, l, b = null, A = {}) {
  return Xe(
    d,
    {
      ...A,
      method: "POST",
      body: typeof l == "string" ? l : JSON.stringify(l)
    },
    b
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
  let b = document.getElementById(cs);
  b || (b = document.createElement("link"), b.id = cs, b.rel = "stylesheet", document.head.appendChild(b)), b.href = fs(`css/${d}/fonts.css`);
}
const Df = "frepple-spa-bootstrap";
let ii = null;
function ko() {
  if (ii) return ii;
  if (typeof document > "u") return {};
  let d = {};
  try {
    const l = document.getElementById(Df);
    if (l) {
      const b = JSON.parse(l.textContent || "{}");
      b && typeof b == "object" && !Array.isArray(b) && (d = b);
    }
  } catch {
  }
  return ii = d, ii;
}
function Of(d, l) {
  typeof window > "u" || (window.reportkey = void 0, window.preferences = {}, window.favorites = {}, window.initialfilter = void 0, window.default_sort = "", window.currency = "", window.actions = {}, window.mode = void 0, typeof d < "u" && (window.database = d || "default"), typeof l < "u" && (window.url_prefix = l || ""));
}
function Do(d) {
  const l = d && d.preferences || {}, b = l.favorites || d && d.favorites || {};
  return l.favorites = b, window.preferences = l, window.favorites = l.favorites, { preferences: l, favorites: l.favorites };
}
function er(d) {
  return !!d && typeof d == "object" && !Array.isArray(d);
}
function ds(d, l) {
  const b = d && typeof d == "object" ? d : {};
  if (!l || typeof l != "object") return b;
  for (const A of Object.keys(l)) {
    const T = l[A];
    if (T === null)
      delete b[A];
    else if (A === "favorites" && er(T) && b.favorites && typeof b.favorites == "object") {
      const B = b.favorites;
      for (const $ of Object.keys(B))
        Object.prototype.hasOwnProperty.call(T, $) || delete B[$];
      for (const $ of Object.keys(T))
        B[$] = T[$];
      b.favorites = B;
    } else
      b[A] = T;
  }
  return b;
}
function Sd(d, l) {
  const b = {};
  if (!d || !l) return b;
  const A = typeof d.getPreferenceVersion == "function" && d.getPreferenceVersion(l) || d.preferenceVersions && d.preferenceVersions[l];
  return A && (b["X-Preferences-Version"] = String(A)), b;
}
function Ff(d, l, b, A = {}) {
  if (!l || !b || typeof b != "object") return null;
  const T = Object.prototype.hasOwnProperty.call(b, "preferences"), B = T ? b.preferences : void 0;
  let $ = d && d.preferences ? d.preferences[l] : void 0;
  if (T && d) {
    const I = d.preferences || {};
    if (B === null) {
      const U = { ...I };
      delete U[l], d.preferences = U, $ = void 0;
    } else A.replace === !0 || !er(B) || !er(I[l]) ? (er(B) && er(I[l]) ? $ = ds(I[l], B) : $ = B, d.preferences = { ...I, [l]: $ }) : ($ = ds(I[l], B), d.preferences = { ...I, [l]: $ });
  }
  if (d && b.preferences_version && (typeof d.setPreferenceVersion == "function" ? d.setPreferenceVersion(l, b.preferences_version) : d.preferenceVersions = {
    ...d.preferenceVersions || {},
    [l]: b.preferences_version
  }), T && typeof globalThis.document < "u" && typeof CustomEvent < "u")
    try {
      globalThis.document.dispatchEvent(
        new CustomEvent("preferences:synced", {
          detail: {
            preferenceKey: l,
            patch: B,
            document: $
          }
        })
      );
    } catch {
    }
  return $;
}
function Co(d, l, b, A) {
  if (!l) return null;
  const T = {};
  b !== void 0 && (T.preferences = b), A && (T.preferences_version = A);
  const B = Ff(d, l, T);
  if (b != null && (Do({
    preferences: B || {},
    favorites: B && B.favorites || {}
  }), Object.prototype.hasOwnProperty.call(b, "favorites") && typeof globalThis.document < "u" && typeof CustomEvent < "u"))
    try {
      globalThis.document.dispatchEvent(new CustomEvent("favorites:refresh"));
    } catch {
    }
  return B;
}
function jf(d) {
  if (!d || typeof d != "object") return {};
  try {
    return JSON.parse(JSON.stringify(d));
  } catch {
    return { ...d };
  }
}
const $f = 10;
function If() {
  const d = ko().breadcrumbs || [];
  return Array.isArray(d) ? d : [];
}
let Ln = null, Eo = null, ps = !1;
function Bf(d) {
  return (Array.isArray(d) ? d : []).filter(
    (l) => l && typeof l.title == "string" && typeof l.url == "string"
  ).map((l) => ({ title: l.title, url: l.url }));
}
function ks() {
  Ln && (clearTimeout(Ln), Ln = null);
  const d = Eo;
  return Eo = null, d;
}
async function Ao(d) {
  if (!d) return !0;
  try {
    return await Ss(
      "/spa/api/breadcrumbs/",
      { breadcrumbs: d.breadcrumbs },
      { prefix: d.prefix, menuVersion: d.menuVersion }
    ), !0;
  } catch {
    return !1;
  }
}
async function Cs() {
  return Ao(ks());
}
function Uf() {
  const d = ks();
  if (d)
    try {
      if (typeof navigator > "u" || !navigator.sendBeacon) {
        Ao(d);
        return;
      }
      const l = new FormData();
      l.append("csrfmiddlewaretoken", xs()), l.append("data", JSON.stringify({ breadcrumbs: d.breadcrumbs })), navigator.sendBeacon(`${d.prefix || ""}/spa/api/breadcrumbs/`, l);
    } catch {
      Ao(d);
    }
}
function gs(d) {
  try {
    if (!d || !d.isAuthenticated) return;
    Eo = {
      prefix: d.prefix || "",
      menuVersion: d.menuVersion || 0,
      breadcrumbs: Bf(d.breadcrumbs)
    }, Ln && clearTimeout(Ln), Ln = setTimeout(() => {
      Cs();
    }, 200), !ps && typeof window < "u" && (ps = !0, window.addEventListener("pagehide", Uf));
  } catch {
  }
}
const qn = Pf("spa", {
  state: () => ({
    base: (() => {
      const d = ko().base;
      return typeof d == "string" ? d : "/";
    })(),
    prefix: "",
    database: "default",
    user: {},
    scenario: { current: {}, available: [] },
    ui: {},
    menu: [],
    menuVersion: ko().menu_version || 0,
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
    breadcrumbs: If(),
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
      this.prefix = d.prefix || "", this.database = d.database || "default", this.user = d.user || {}, this.scenario = d.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...d.ui || {} }, this.menu = d.menu || [], this.menuVersion = d.menu_version || 0, this.webservice = d.webservice || this.webservice, this.horizon = d.horizon || this.horizon, this.unreadMessages = d.unread_messages || 0, this.messages = d.messages || [], this.preferences = d.preferences || this.preferences || {}, this.preferenceVersions = d.preferences_versions || this.preferenceVersions || {}, this.spaApps = d.spa_apps || d.spaApps || this.spaApps || [], this.appContext = d.app_context || d.appContext || this.appContext || {}, Array.isArray(d.breadcrumbs) && (!this.breadcrumbs || this.breadcrumbs.length === 0) && (this.breadcrumbs = d.breadcrumbs.filter(
        (l) => l && typeof l.title == "string" && typeof l.url == "string" && l.title && l.url
      ).map((l) => ({ title: l.title, url: l.url }))), hs(this.ui.theme), this.breadcrumbsByScenario = {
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
        const b = d.spa_apps || d.spaApps;
        return b && (this.spaApps = b), !0;
      } catch {
        return !1;
      }
    },
    pushCrumb(d, l) {
      if (!d || !this._crumbBelongsHere(l)) return;
      const b = d.charAt(0).toUpperCase() + d.slice(1), A = this.breadcrumbs.slice(), T = A.findIndex(
        (B) => B.title.toLowerCase() === b.toLowerCase()
      );
      if (T !== -1)
        A.splice(T, 1), A.push({ title: b, url: l });
      else
        for (A.push({ title: b, url: l }); A.length > $f; ) A.shift();
      this.breadcrumbs = A, this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: A
      }, gs(this);
    },
    setBreadcrumbs(d) {
      const l = Array.isArray(d) ? d.filter((b) => b && this._crumbBelongsHere(b.url)) : [];
      this.breadcrumbs = l, this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: this.breadcrumbs
      }, gs(this);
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
        (A) => A && A.name
      ).some(
        (A) => A && A !== "default" && (d === `/${A}` || d.startsWith(`/${A}/`))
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
      try {
        await Cs();
      } catch {
      }
      this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: [...this.breadcrumbs]
      }, this.prefix = l.prefix || "", this.base = l.prefix || "";
      try {
        this.prefix;
      } catch {
      }
      this.database = l.database || d;
      try {
        Of(this.database, this.prefix);
      } catch {
      }
      this.user = l.user || this.user, this.preferences = jf(l.preferences), this.preferenceVersions = { ...l.preferences_versions || {} }, this.horizon = l.horizon || this.horizon, this.menu = l.menu || [], this.menuVersion = l.menu_version || 0, this.spaApps = l.spa_apps || [], this.appContext = l.app_context || l.appContext || {}, this.webservice = l.webservice || this.webservice, l.theme && this.setTheme(l.theme);
      const b = this.scenario && this.scenario.available || [];
      this.scenario = {
        ...this.scenario || {},
        current: b.find(($) => $.name === d) || {
          name: d,
          tag: d
        }
      }, this.reportMeta = {};
      const A = [
        ...(this.breadcrumbsByScenario || {})[d] || []
      ], T = A.length ? A : [...Array.isArray(l.breadcrumbs) ? l.breadcrumbs : []];
      this.breadcrumbs = T, this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [d]: T
      };
      try {
        await this.refreshUnread();
      } catch {
      }
      const B = T.length ? T[T.length - 1] : null;
      return { target: B && B.url || `${this.prefix || ""}/` || "/" };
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
      const l = await Ss("/settings/", d, this);
      if (d && typeof d == "object") {
        const b = { ...this.preferences || {} };
        for (const A of Object.keys(d))
          b[A] = { ...b[A] || {}, ...d[A] || {} };
        this.preferences = b;
      }
      return l;
    }
  }
}), ci = he(0);
function st(d) {
  return d ? (ci.value, typeof window < "u" && typeof window.gettext == "function" ? window.gettext(d) : d) : "";
}
function kd(d, l) {
  return ci.value, typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(d, l) : d;
}
function _t(d) {
  return d ? d.charAt(0).toUpperCase() + d.slice(1) : "";
}
async function Cd() {
  typeof window > "u" || typeof document > "u" || (await new Promise((d, l) => {
    const b = document.createElement("script");
    b.src = `/data/jsi18n/?_=${Date.now()}`, b.async = !0, b.onload = () => {
      b.remove(), d();
    }, b.onerror = () => {
      b.remove(), l(new Error("catalog reload failed"));
    }, document.head.appendChild(b);
  }), ci.value += 1);
}
const Es = "frePPLe";
function As(d) {
  try {
    const l = d && d.ui && typeof d.ui.branding == "string" ? d.ui.branding.trim() : "";
    if (l) return l;
  } catch {
  }
  return Es;
}
function Vf(d, l) {
  const b = typeof l == "string" && l.trim() ? l.trim() : Es, A = typeof d == "string" ? d.trim() : "";
  return A ? `${_t(A)} - ${b}` : b;
}
function Hf(d, l) {
  const b = Vf(d, As(l));
  try {
    typeof document < "u" && document.title !== b && (document.title = b);
  } catch {
  }
  return b;
}
function Ed(d, l) {
  const A = (typeof d == "string" ? d.trim() : "") || As(l);
  try {
    typeof document < "u" && document.title !== A && (document.title = A);
  } catch {
  }
  return A;
}
function Gf(d) {
  return d && d.__esModule && Object.prototype.hasOwnProperty.call(d, "default") ? d.default : d;
}
var xo = { exports: {} }, ms;
function Yf() {
  return ms || (ms = 1, (function(d) {
    (function() {
      var l = {
        version: "3.5.17"
      }, b = [].slice, A = function(t) {
        return b.call(t);
      }, T = this.document;
      function B(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function $(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (T)
        try {
          A(T.documentElement.childNodes)[0].nodeType;
        } catch {
          A = function(e) {
            for (var n = e.length, r = new Array(n); n--; ) r[n] = e[n];
            return r;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), T)
        try {
          T.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var I = this.Element.prototype, U = I.setAttribute, X = I.setAttributeNS, it = this.CSSStyleDeclaration.prototype, Y = it.setProperty;
          I.setAttribute = function(e, n) {
            U.call(this, e, n + "");
          }, I.setAttributeNS = function(e, n, r) {
            X.call(this, e, n, r + "");
          }, it.setProperty = function(e, n, r) {
            Y.call(this, e, n + "", r);
          };
        }
      l.ascending = at;
      function at(t, e) {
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
        if (n.length) return l.quantile(n.sort(at), 0.5);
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
      function At(t) {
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
      var Lt = At(at);
      l.bisectLeft = Lt.left, l.bisect = l.bisectRight = Lt.right, l.bisector = function(t) {
        return At(t.length === 1 ? function(e, n) {
          return at(t(e), n);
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
        for (var e = -1, n = l.min(t, jt), r = new Array(n); ++e < n; )
          for (var i = -1, o, u = r[e] = new Array(o); ++i < o; )
            u[i] = t[i][e];
        return r;
      };
      function jt(t) {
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
      var Q = Math.abs;
      l.range = function(t, e, n) {
        if (arguments.length < 3 && (n = 1, arguments.length < 2 && (e = t, t = 0)), (e - t) / n === 1 / 0) throw new Error("infinite range");
        var r = [], i = gt(Q(n)), o = -1, u;
        if (t *= i, e *= i, n *= i, n < 0) for (; (u = t + n * ++o) > e; ) r.push(u / i);
        else for (; (u = t + n * ++o) < e; ) r.push(u / i);
        return r;
      };
      function gt(t) {
        for (var e = 1; t * e % 1; ) e *= 10;
        return e;
      }
      function St(t, e) {
        for (var n in e)
          Object.defineProperty(t.prototype, n, {
            value: e[n],
            enumerable: !1
          });
      }
      l.map = function(t, e) {
        var n = new wt();
        if (t instanceof wt)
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
      function wt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var Ht = "__proto__", Qt = "\0";
      St(wt, {
        has: Gt,
        get: function(t) {
          return this._[de(t)];
        },
        set: function(t, e) {
          return this._[de(t)] = e;
        },
        remove: Zt,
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
      function de(t) {
        return (t += "") === Ht || t[0] === Qt ? Qt + t : t;
      }
      function be(t) {
        return (t += "")[0] === Qt ? t.slice(1) : t;
      }
      function Gt(t) {
        return de(t) in this._;
      }
      function Zt(t) {
        return (t = de(t)) in this._ && delete this._[t];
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
          for (var f = -1, h = s.length, p = e[c++], v, M, g, m = new wt(), y; ++f < h; )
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
      St(Fe, {
        has: Gt,
        add: function(t) {
          return this._[de(t += "")] = !0, t;
        },
        remove: Zt,
        values: dn,
        size: pn,
        empty: gn,
        forEach: function(t) {
          for (var e in this._) t.call(this, be(e));
        }
      }), l.behavior = {};
      function Rt(t) {
        return t;
      }
      l.rebind = function(t, e) {
        for (var n = 1, r = arguments.length, i; ++n < r; ) t[i = arguments[n]] = ot(t, e, e[i]);
        return t;
      };
      function ot(t, e, n) {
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
        var e = [], n = new wt();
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
      function $t() {
        l.event.preventDefault();
      }
      function oe() {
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
        return t.replace(fi, "\\$&");
      };
      var fi = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, mn = {}.__proto__ ? function(t, e) {
        t.__proto__ = e;
      } : function(t, e) {
        for (var n in e) t[n] = e[n];
      };
      function Me(t) {
        return mn(t, bt), t;
      }
      var Dn = function(t, e) {
        return e.querySelector(t);
      }, On = function(t, e) {
        return e.querySelectorAll(t);
      }, vn = function(t, e) {
        var n = t.matches || t[lt(t, "matchesSelector")];
        return vn = function(r, i) {
          return n.call(r, i);
        }, vn(t, e);
      };
      typeof Sizzle == "function" && (Dn = function(t, e) {
        return Sizzle(t, e)[0] || null;
      }, On = Sizzle, vn = Sizzle.matchesSelector), l.selection = function() {
        return l.select(T.documentElement);
      };
      var bt = l.selection.prototype = [];
      bt.select = function(t) {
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
          return Dn(t, this);
        };
      }
      bt.selectAll = function(t) {
        var e = [], n, r;
        t = ir(t);
        for (var i = -1, o = this.length; ++i < o; )
          for (var u = this[i], a = -1, s = u.length; ++a < s; )
            (r = u[a]) && (e.push(n = A(t.call(r, r.__data__, a, i))), n.parentNode = r);
        return Me(e);
      };
      function ir(t) {
        return typeof t == "function" ? t : function() {
          return On(t, this);
        };
      }
      var W = "http://www.w3.org/1999/xhtml", H = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: W,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      l.ns = {
        prefix: H,
        qualify: function(t) {
          var e = t.indexOf(":"), n = t;
          return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), H.hasOwnProperty(n) ? {
            space: H[n],
            local: t
          } : t;
        }
      }, bt.attr = function(t, e) {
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
      function Mt(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      bt.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node(), r = (t = mt(t)).length, i = -1;
            if (e = n.classList) {
              for (; ++i < r; ) if (!e.contains(t[i])) return !1;
            } else
              for (e = n.getAttribute("class"); ++i < r; ) if (!je(t[i]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(yt(e, t[e]));
          return this;
        }
        return this.each(yt(t, e));
      };
      function je(t) {
        return new RegExp("(?:^|\\s+)" + l.requote(t) + "(?:\\s+|$)", "g");
      }
      function mt(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function yt(t, e) {
        t = mt(t).map(Ae);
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
        var e = je(t);
        return function(n, r) {
          if (i = n.classList) return r ? i.add(t) : i.remove(t);
          var i = n.getAttribute("class") || "";
          r ? (e.lastIndex = 0, e.test(i) || n.setAttribute("class", Mt(i + " " + t))) : n.setAttribute("class", Mt(i.replace(e, " ")));
        };
      }
      bt.style = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = "");
            for (n in t) this.each(te(n, t[n], e));
            return this;
          }
          if (r < 2) {
            var i = this.node();
            return $(i).getComputedStyle(i, null).getPropertyValue(t);
          }
          n = "";
        }
        return this.each(te(t, e, n));
      };
      function te(t, e, n) {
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
      bt.property = function(t, e) {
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
      bt.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.textContent = e ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, bt.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.innerHTML = e ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, bt.append = function(t) {
        return t = ee(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function ee(t) {
        function e() {
          var r = this.ownerDocument, i = this.namespaceURI;
          return i === W && r.documentElement.namespaceURI === W ? r.createElement(t) : r.createElementNS(i, t);
        }
        function n() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = l.ns.qualify(t)).local ? n : e;
      }
      bt.insert = function(t, e) {
        return t = ee(t), e = yn(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, bt.remove = function() {
        return this.each(_n);
      };
      function _n() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      bt.data = function(t, e) {
        var n = -1, r = this.length, i, o;
        if (!arguments.length) {
          for (t = new Array(r = (i = this[0]).length); ++n < r; )
            (o = i[n]) && (t[n] = o.__data__);
          return t;
        }
        function u(f, h) {
          var p, v = f.length, M = h.length, g = Math.min(v, M), m = new Array(M), y = new Array(M), x = new Array(v), _, w;
          if (e) {
            var E = new wt(), C = new Array(v), k;
            for (p = -1; ++p < v; )
              (_ = f[p]) && (E.has(k = e.call(_, _.__data__, p)) ? x[p] = _ : E.set(k, _), C[p] = k);
            for (p = -1; ++p < M; )
              (_ = E.get(k = e.call(h, w = h[p], p))) ? _ !== !0 && (m[p] = _, _.__data__ = w) : y[p] = Fn(w), E.set(k, !0);
            for (p = -1; ++p < v; )
              p in C && E.get(C[p]) !== !0 && (x[p] = f[p]);
          } else {
            for (p = -1; ++p < g; )
              _ = f[p], w = h[p], _ ? (_.__data__ = w, m[p] = _) : y[p] = Fn(w);
            for (; p < M; ++p)
              y[p] = Fn(h[p]);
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
      function Fn(t) {
        return {
          __data__: t
        };
      }
      bt.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, bt.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = jn(t));
        for (var o = 0, u = this.length; o < u; o++) {
          e.push(n = []), n.parentNode = (r = this[o]).parentNode;
          for (var a = 0, s = r.length; a < s; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return Me(e);
      };
      function jn(t) {
        return function() {
          return vn(this, t);
        };
      }
      bt.order = function() {
        for (var t = -1, e = this.length; ++t < e; )
          for (var n = this[t], r = n.length - 1, i = n[r], o; --r >= 0; )
            (o = n[r]) && (i && i !== o.nextSibling && i.parentNode.insertBefore(o, i), i = o);
        return this;
      }, bt.sort = function(t) {
        t = qs.apply(this, arguments);
        for (var e = -1, n = this.length; ++e < n; ) this[e].sort(t);
        return this.order();
      };
      function qs(t) {
        return arguments.length || (t = at), function(e, n) {
          return e && n ? t(e.__data__, n.__data__) : !e - !n;
        };
      }
      bt.each = function(t) {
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
      bt.call = function(t) {
        var e = A(arguments);
        return t.apply(e[0] = this, e), this;
      }, bt.empty = function() {
        return !this.node();
      }, bt.node = function() {
        for (var t = 0, e = this.length; t < e; t++)
          for (var n = this[t], r = 0, i = n.length; r < i; r++) {
            var o = n[r];
            if (o) return o;
          }
        return null;
      }, bt.size = function() {
        var t = 0;
        return Ne(this, function() {
          ++t;
        }), t;
      };
      function Bo(t) {
        return mn(t, Te), t;
      }
      var Te = [];
      l.selection.enter = Bo, l.selection.enter.prototype = Te, Te.append = bt.append, Te.empty = bt.empty, Te.node = bt.node, Te.call = bt.call, Te.size = bt.size, Te.select = function(t) {
        for (var e = [], n, r, i, o, u, a = -1, s = this.length; ++a < s; ) {
          i = (o = this[a]).update, e.push(n = []), n.parentNode = o.parentNode;
          for (var c = -1, f = o.length; ++c < f; )
            (u = o[c]) ? (n.push(i[c] = r = t.call(o.parentNode, u.__data__, c, a)), r.__data__ = u.__data__) : n.push(null);
        }
        return Me(e);
      }, Te.insert = function(t, e) {
        return arguments.length < 2 && (e = Ds(this)), bt.insert.call(this, t, e);
      };
      function Ds(t) {
        var e, n;
        return function(r, i, o) {
          var u = t[o].update, a = u.length, s;
          for (o != n && (n = o, e = 0), i >= e && (e = i + 1); !(s = u[e]) && ++e < a; ) ;
          return s;
        };
      }
      l.select = function(t) {
        var e;
        return typeof t == "string" ? (e = [Dn(t, T)], e.parentNode = T.documentElement) : (e = [t], e.parentNode = B(t)), Me([e]);
      }, l.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = A(On(t, T)), e.parentNode = T.documentElement) : (e = A(t), e.parentNode = null), Me([e]);
      }, bt.on = function(t, e, n) {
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
        var r = "__on" + t, i = t.indexOf("."), o = Vo;
        i > 0 && (t = t.slice(0, i));
        var u = hi.get(t);
        u && (t = u, o = Os);
        function a() {
          var f = this[r];
          f && (this.removeEventListener(t, f, f.$), delete this[r]);
        }
        function s() {
          var f = o(e, A(arguments));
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
      var hi = l.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      T && hi.forEach(function(t) {
        "on" + t in T && hi.remove(t);
      });
      function Vo(t, e) {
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
      function Os(t, e) {
        var n = Vo(t, e);
        return function(r) {
          var i = this, o = r.relatedTarget;
          (!o || o !== i && !(o.compareDocumentPosition(i) & 8)) && n.call(i, r);
        };
      }
      var We, Fs = 0;
      function or(t) {
        var e = ".dragsuppress-" + ++Fs, n = "click" + e, r = l.select($(t)).on("touchmove" + e, $t).on("dragstart" + e, $t).on("selectstart" + e, $t);
        if (We == null && (We = "onselectstart" in t ? !1 : lt(t.style, "userSelect")), We) {
          var i = B(t).style, o = i[We];
          i[We] = "none";
        }
        return function(u) {
          if (r.on(e, null), We && (i[We] = o), u) {
            var a = function() {
              r.on(n, null);
            };
            r.on(n, function() {
              $t(), a();
            }, !0), setTimeout(a, 0);
          }
        };
      }
      l.mouse = function(t) {
        return pi(t, oe());
      };
      var di = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function pi(t, e) {
        e.changedTouches && (e = e.changedTouches[0]);
        var n = t.ownerSVGElement || t;
        if (n.createSVGPoint) {
          var r = n.createSVGPoint();
          if (di < 0) {
            var i = $(t);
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
              di = !(o.f || o.e), n.remove();
            }
          }
          return di ? (r.x = e.pageX, r.y = e.pageY) : (r.x = e.clientX, r.y = e.clientY), r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
        }
        var u = t.getBoundingClientRect();
        return [e.clientX - u.left - t.clientLeft, e.clientY - u.top - t.clientTop];
      }
      l.touch = function(t, e, n) {
        if (arguments.length < 3 && (n = e, e = oe().changedTouches), e) {
          for (var r = 0, i = e.length, o; r < i; ++r)
            if ((o = e[r]).identifier === n)
              return pi(t, o);
        }
      }, l.behavior.drag = function() {
        var t = Ee(i, "drag", "dragstart", "dragend"), e = null, n = o(ft, l.mouse, $, "mousemove", "mouseup"), r = o(js, l.touch, Rt, "touchmove", "touchend");
        function i() {
          this.on("mousedown.drag", n).on("touchstart.drag", r);
        }
        function o(u, a, s, c, f) {
          return function() {
            var h = this, p = l.event.target.correspondingElement || l.event.target, v = h.parentNode, M = t.of(h, arguments), g = 0, m = u(), y = ".drag" + (m == null ? "" : "-" + m), x, _ = l.select(s(p)).on(c + y, C).on(f + y, k), w = or(p), E = a(v, m);
            e ? (x = e.apply(h, arguments), x = [x.x - E[0], x.y - E[1]]) : x = [0, 0], M({
              type: "dragstart"
            });
            function C() {
              var S = a(v, m), P, L;
              S && (P = S[0] - E[0], L = S[1] - E[1], g |= P | L, E = S, M({
                type: "drag",
                x: S[0] + x[0],
                y: S[1] + x[1],
                dx: P,
                dy: L
              }));
            }
            function k() {
              a(v, m) && (_.on(c + y, null).on(f + y, null), w(g), M({
                type: "dragend"
              }));
            }
          };
        }
        return i.origin = function(u) {
          return arguments.length ? (e = u, i) : e;
        }, l.rebind(i, t, "on");
      };
      function js() {
        return l.event.changedTouches[0].identifier;
      }
      l.touches = function(t, e) {
        return arguments.length < 2 && (e = oe().touches), e ? A(e).map(function(n) {
          var r = pi(t, n);
          return r.identifier = n.identifier, r;
        }) : [];
      };
      var G = 1e-6, ar = G * G, dt = Math.PI, ae = 2 * dt, $s = ae - G, qt = dt / 2, ht = dt / 180, Pt = 180 / dt;
      function Ho(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function gi(t, e, n) {
        return (e[0] - t[0]) * (n[1] - t[1]) - (e[1] - t[1]) * (n[0] - t[0]);
      }
      function Go(t) {
        return t > 1 ? 0 : t < -1 ? dt : Math.acos(t);
      }
      function $e(t) {
        return t > 1 ? qt : t < -1 ? -qt : Math.asin(t);
      }
      function Is(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function Yo(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function Bs(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function Xo(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var $n = Math.SQRT2, mi = 2, Wo = 4;
      l.interpolateZoom = function(t, e) {
        var n = t[0], r = t[1], i = t[2], o = e[0], u = e[1], a = e[2], s = o - n, c = u - r, f = s * s + c * c, h, p;
        if (f < ar)
          p = Math.log(a / i) / $n, h = function(x) {
            return [n + x * s, r + x * c, i * Math.exp($n * x * p)];
          };
        else {
          var v = Math.sqrt(f), M = (a * a - i * i + Wo * f) / (2 * i * mi * v), g = (a * a - i * i - Wo * f) / (2 * a * mi * v), m = Math.log(Math.sqrt(M * M + 1) - M), y = Math.log(Math.sqrt(g * g + 1) - g);
          p = (y - m) / $n, h = function(x) {
            var _ = x * p, w = Yo(m), E = i / (mi * v) * (w * Bs($n * _ + m) - Is(m));
            return [n + E * s, r + E * c, i * w / Yo($n * _ + m)];
          };
        }
        return h.duration = p * 1e3, h;
      }, l.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, r, i = [960, 500], o = Qo, u = 250, a = 0, s = "mousedown.zoom", c = "mousemove.zoom", f = "mouseup.zoom", h, p = "touchstart.zoom", v, M = Ee(_, "zoomstart", "zoom", "zoomend"), g, m, y, x;
        vi || (vi = "onwheel" in T ? (ur = function() {
          return -l.event.deltaY * (l.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in T ? (ur = function() {
          return l.event.wheelDelta;
        }, "mousewheel") : (ur = function() {
          return -l.event.detail;
        }, "MozMousePixelScroll"));
        function _(N) {
          N.on(s, F).on(vi + ".zoom", R).on("dblclick.zoom", D).on(p, z);
        }
        _.event = function(N) {
          N.each(function() {
            var q = M.of(this, arguments), Z = t;
            an ? l.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, L(q);
            }).tween("zoom:zoom", function() {
              var ut = i[0], pt = i[1], kt = n ? n[0] : ut / 2, Nt = n ? n[1] : pt / 2, Yt = l.interpolateZoom([(kt - t.x) / t.k, (Nt - t.y) / t.k, ut / t.k], [(kt - Z.x) / Z.k, (Nt - Z.y) / Z.k, ut / Z.k]);
              return function(Kt) {
                var Xt = Yt(Kt), re = ut / Xt[2];
                this.__chart__ = t = {
                  x: kt - Xt[0] * re,
                  y: Nt - Xt[1] * re,
                  k: re
                }, V(q);
              };
            }).each("interrupt.zoom", function() {
              O(q);
            }).each("end.zoom", function() {
              O(q);
            }) : (this.__chart__ = t, L(q), V(q), O(q));
          });
        }, _.translate = function(N) {
          return arguments.length ? (t = {
            x: +N[0],
            y: +N[1],
            k: t.k
          }, P(), _) : [t.x, t.y];
        }, _.scale = function(N) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, C(+N), P(), _) : t.k;
        }, _.scaleExtent = function(N) {
          return arguments.length ? (o = N == null ? Qo : [+N[0], +N[1]], _) : o;
        }, _.center = function(N) {
          return arguments.length ? (r = N && [+N[0], +N[1]], _) : r;
        }, _.size = function(N) {
          return arguments.length ? (i = N && [+N[0], +N[1]], _) : i;
        }, _.duration = function(N) {
          return arguments.length ? (u = +N, _) : u;
        }, _.x = function(N) {
          return arguments.length ? (m = N, g = N.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, _) : m;
        }, _.y = function(N) {
          return arguments.length ? (x = N, y = N.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, _) : x;
        };
        function w(N) {
          return [(N[0] - t.x) / t.k, (N[1] - t.y) / t.k];
        }
        function E(N) {
          return [N[0] * t.k + t.x, N[1] * t.k + t.y];
        }
        function C(N) {
          t.k = Math.max(o[0], Math.min(o[1], N));
        }
        function k(N, q) {
          q = E(q), t.x += N[0] - q[0], t.y += N[1] - q[1];
        }
        function S(N, q, Z, ut) {
          N.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, C(Math.pow(2, ut)), k(n = q, Z), N = l.select(N), u > 0 && (N = N.transition().duration(u)), N.call(_.event);
        }
        function P() {
          m && m.domain(g.range().map(function(N) {
            return (N - t.x) / t.k;
          }).map(g.invert)), x && x.domain(y.range().map(function(N) {
            return (N - t.y) / t.k;
          }).map(y.invert));
        }
        function L(N) {
          a++ || N({
            type: "zoomstart"
          });
        }
        function V(N) {
          P(), N({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function O(N) {
          --a || (N({
            type: "zoomend"
          }), n = null);
        }
        function F() {
          var N = this, q = M.of(N, arguments), Z = 0, ut = l.select($(N)).on(c, Nt).on(f, Yt), pt = w(l.mouse(N)), kt = or(N);
          Jr.call(N), L(q);
          function Nt() {
            Z = 1, k(l.mouse(N), pt), V(q);
          }
          function Yt() {
            ut.on(c, null).on(f, null), kt(Z), O(q);
          }
        }
        function z() {
          var N = this, q = M.of(N, arguments), Z = {}, ut = 0, pt, kt = ".zoom-" + l.event.changedTouches[0].identifier, Nt = "touchmove" + kt, Yt = "touchend" + kt, Kt = [], Xt = l.select(N), re = or(N);
          ie(), L(q), Xt.on(s, null).on(p, ie);
          function Vt() {
            var _e = l.touches(N);
            return pt = t.k, _e.forEach(function(It) {
              It.identifier in Z && (Z[It.identifier] = w(It));
            }), _e;
          }
          function ie() {
            var _e = l.event.target;
            l.select(_e).on(Nt, sn).on(Yt, Tf), Kt.push(_e);
            for (var It = l.event.changedTouches, ce = 0, Ce = It.length; ce < Ce; ++ce)
              Z[It[ce].identifier] = null;
            var fe = Vt(), Rn = Date.now();
            if (fe.length === 1) {
              if (Rn - v < 500) {
                var ln = fe[0];
                S(N, ln, Z[ln.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), $t();
              }
              v = Rn;
            } else if (fe.length > 1) {
              var ln = fe[0], Ye = fe[1], ni = ln[0] - Ye[0], ss = ln[1] - Ye[1];
              ut = ni * ni + ss * ss;
            }
          }
          function sn() {
            var _e = l.touches(N), It, ce, Ce, fe;
            Jr.call(N);
            for (var Rn = 0, ln = _e.length; Rn < ln; ++Rn, fe = null)
              if (Ce = _e[Rn], fe = Z[Ce.identifier]) {
                if (ce) break;
                It = Ce, ce = fe;
              }
            if (fe) {
              var Ye = (Ye = Ce[0] - It[0]) * Ye + (Ye = Ce[1] - It[1]) * Ye, ni = ut && Math.sqrt(Ye / ut);
              It = [(It[0] + Ce[0]) / 2, (It[1] + Ce[1]) / 2], ce = [(ce[0] + fe[0]) / 2, (ce[1] + fe[1]) / 2], C(ni * pt);
            }
            v = null, k(It, ce), V(q);
          }
          function Tf() {
            if (l.event.touches.length) {
              for (var _e = l.event.changedTouches, It = 0, ce = _e.length; It < ce; ++It)
                delete Z[_e[It].identifier];
              for (var Ce in Z)
                return void Vt();
            }
            l.selectAll(Kt).on(kt, null), Xt.on(s, F).on(p, z), re(), O(q);
          }
        }
        function R() {
          var N = M.of(this, arguments);
          h ? clearTimeout(h) : (Jr.call(this), e = w(n = r || l.mouse(this)), L(N)), h = setTimeout(function() {
            h = null, O(N);
          }, 50), $t(), C(Math.pow(2, ur() * 2e-3) * t.k), k(n, e), V(N);
        }
        function D() {
          var N = l.mouse(this), q = Math.log(t.k) / Math.LN2;
          S(this, N, w(N), l.event.shiftKey ? Math.ceil(q) - 1 : Math.floor(q) + 1);
        }
        return l.rebind(_, M, "on");
      };
      var Qo = [0, 1 / 0], ur, vi;
      l.color = Qe;
      function Qe() {
      }
      Qe.prototype.toString = function() {
        return this.rgb() + "";
      }, l.hsl = xe;
      function xe(t, e, n) {
        return this instanceof xe ? (this.h = +t, this.s = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof xe ? new xe(t.h, t.s, t.l) : ra("" + t, ia, xe) : new xe(t, e, n);
      }
      var yi = xe.prototype = new Qe();
      yi.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new xe(this.h, this.s, this.l / t);
      }, yi.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new xe(this.h, this.s, t * this.l);
      }, yi.rgb = function() {
        return _i(this.h, this.s, this.l);
      };
      function _i(t, e, n) {
        var r, i;
        t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, e = isNaN(e) || e < 0 ? 0 : e > 1 ? 1 : e, n = n < 0 ? 0 : n > 1 ? 1 : n, i = n <= 0.5 ? n * (1 + e) : n + e - n * e, r = 2 * n - i;
        function o(a) {
          return a > 360 ? a -= 360 : a < 0 && (a += 360), a < 60 ? r + (i - r) * a / 60 : a < 180 ? i : a < 240 ? r + (i - r) * (240 - a) / 60 : r;
        }
        function u(a) {
          return Math.round(o(a) * 255);
        }
        return new ne(u(t + 120), u(t), u(t - 120));
      }
      l.hcl = pe;
      function pe(t, e, n) {
        return this instanceof pe ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof pe ? new pe(t.h, t.c, t.l) : t instanceof ge ? ea(t.l, t.a, t.b) : ea((t = oa((t = l.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new pe(t, e, n);
      }
      var wi = pe.prototype = new Qe();
      wi.brighter = function(t) {
        return new pe(this.h, this.c, Math.min(100, this.l + sr * (arguments.length ? t : 1)));
      }, wi.darker = function(t) {
        return new pe(this.h, this.c, Math.max(0, this.l - sr * (arguments.length ? t : 1)));
      }, wi.rgb = function() {
        return bi(this.h, this.c, this.l).rgb();
      };
      function bi(t, e, n) {
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new ge(n, Math.cos(t *= ht) * e, Math.sin(t) * e);
      }
      l.lab = ge;
      function ge(t, e, n) {
        return this instanceof ge ? (this.l = +t, this.a = +e, void (this.b = +n)) : arguments.length < 2 ? t instanceof ge ? new ge(t.l, t.a, t.b) : t instanceof pe ? bi(t.h, t.c, t.l) : oa((t = ne(t)).r, t.g, t.b) : new ge(t, e, n);
      }
      var sr = 18, Zo = 0.95047, Jo = 1, Ko = 1.08883, Mi = ge.prototype = new Qe();
      Mi.brighter = function(t) {
        return new ge(Math.min(100, this.l + sr * (arguments.length ? t : 1)), this.a, this.b);
      }, Mi.darker = function(t) {
        return new ge(Math.max(0, this.l - sr * (arguments.length ? t : 1)), this.a, this.b);
      }, Mi.rgb = function() {
        return ta(this.l, this.a, this.b);
      };
      function ta(t, e, n) {
        var r = (t + 16) / 116, i = r + e / 500, o = r - n / 200;
        return i = xi(i) * Zo, r = xi(r) * Jo, o = xi(o) * Ko, new ne(ki(3.2404542 * i - 1.5371385 * r - 0.4985314 * o), ki(-0.969266 * i + 1.8760108 * r + 0.041556 * o), ki(0.0556434 * i - 0.2040259 * r + 1.0572252 * o));
      }
      function ea(t, e, n) {
        return t > 0 ? new pe(Math.atan2(n, e) * Pt, Math.sqrt(e * e + n * n), t) : new pe(NaN, NaN, t);
      }
      function xi(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function Si(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function ki(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      l.rgb = ne;
      function ne(t, e, n) {
        return this instanceof ne ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~n)) : arguments.length < 2 ? t instanceof ne ? new ne(t.r, t.g, t.b) : ra("" + t, ne, _i) : new ne(t, e, n);
      }
      function na(t) {
        return new ne(t >> 16, t >> 8 & 255, t & 255);
      }
      function lr(t) {
        return na(t) + "";
      }
      var cr = ne.prototype = new Qe();
      cr.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, n = this.g, r = this.b, i = 30;
        return !e && !n && !r ? new ne(i, i, i) : (e && e < i && (e = i), n && n < i && (n = i), r && r < i && (r = i), new ne(Math.min(255, e / t), Math.min(255, n / t), Math.min(255, r / t)));
      }, cr.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new ne(t * this.r, t * this.g, t * this.b);
      }, cr.hsl = function() {
        return ia(this.r, this.g, this.b);
      }, cr.toString = function() {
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
              return e(Ei(a[0]), Ei(a[1]), Ei(a[2]));
          }
        return (s = fr.get(t)) ? e(s.r, s.g, s.b) : (t != null && t.charAt(0) === "#" && !isNaN(s = parseInt(t.slice(1), 16)) && (t.length === 4 ? (r = (s & 3840) >> 4, r = r >> 4 | r, i = s & 240, i = i >> 4 | i, o = s & 15, o = o << 4 | o) : t.length === 7 && (r = (s & 16711680) >> 16, i = (s & 65280) >> 8, o = s & 255)), e(r, i, o));
      }
      function ia(t, e, n) {
        var r = Math.min(t /= 255, e /= 255, n /= 255), i = Math.max(t, e, n), o = i - r, u, a, s = (i + r) / 2;
        return o ? (a = s < 0.5 ? o / (i + r) : o / (2 - i - r), t == i ? u = (e - n) / o + (e < n ? 6 : 0) : e == i ? u = (n - t) / o + 2 : u = (t - e) / o + 4, u *= 60) : (u = NaN, a = s > 0 && s < 1 ? 0 : u), new xe(u, a, s);
      }
      function oa(t, e, n) {
        t = Ci(t), e = Ci(e), n = Ci(n);
        var r = Si((0.4124564 * t + 0.3575761 * e + 0.1804375 * n) / Zo), i = Si((0.2126729 * t + 0.7151522 * e + 0.072175 * n) / Jo), o = Si((0.0193339 * t + 0.119192 * e + 0.9503041 * n) / Ko);
        return ge(116 * i - 16, 500 * (r - i), 200 * (i - o));
      }
      function Ci(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function Ei(t) {
        var e = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(e * 2.55) : e;
      }
      var fr = l.map({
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
      fr.forEach(function(t, e) {
        fr.set(t, na(e));
      });
      function zt(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      l.functor = zt, l.xhr = Ai(Rt);
      function Ai(t) {
        return function(e, n, r) {
          return arguments.length === 2 && typeof n == "function" && (r = n, n = null), hr(e, n, t, r);
        };
      }
      function hr(t, e, n, r) {
        var i = {}, o = l.dispatch("beforesend", "progress", "load", "error"), u = {}, a = new XMLHttpRequest(), s = null;
        this.XDomainRequest && !("withCredentials" in a) && /^(http(s)?:)?\/\//.test(t) && (a = new XDomainRequest()), "onload" in a ? a.onload = a.onerror = c : a.onreadystatechange = function() {
          a.readyState > 3 && c();
        };
        function c() {
          var f = a.status, h;
          if (!f && Vs(a) || f >= 200 && f < 300 || f === 304) {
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
            return i.send.apply(i, [f].concat(A(arguments)));
          };
        }), i.send = function(f, h, p) {
          if (arguments.length === 2 && typeof h == "function" && (p = h, h = null), a.open(f, t, !0), e != null && !("accept" in u) && (u.accept = e + ",*/*"), a.setRequestHeader) for (var v in u) a.setRequestHeader(v, u[v]);
          return e != null && a.overrideMimeType && a.overrideMimeType(e), s != null && (a.responseType = s), p != null && i.on("error", p).on("load", function(M) {
            p(null, M);
          }), o.beforesend.call(i, a), a.send(h ?? null), i;
        }, i.abort = function() {
          return a.abort(), i;
        }, l.rebind(i, o, "on"), r == null ? i : i.get(Us(r));
      }
      function Us(t) {
        return t.length === 1 ? function(e, n) {
          t(e == null ? n : null);
        } : t;
      }
      function Vs(t) {
        var e = t.responseType;
        return e && e !== "text" ? t.response : t.responseText;
      }
      l.dsv = function(t, e) {
        var n = new RegExp('["' + t + `
]`), r = t.charCodeAt(0);
        function i(c, f, h) {
          arguments.length < 3 && (h = f, f = null);
          var p = hr(c, e, f == null ? o : u(f), h);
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
            var E = g;
            if (c.charCodeAt(E) === 34) {
              for (var C = E; C++ < M; )
                if (c.charCodeAt(C) === 34) {
                  if (c.charCodeAt(C + 1) !== 34) break;
                  ++C;
                }
              g = C + 2;
              var k = c.charCodeAt(C + 1);
              return k === 13 ? (x = !0, c.charCodeAt(C + 2) === 10 && ++g) : k === 10 && (x = !0), c.slice(E + 1, C).replace(/""/g, '"');
            }
            for (; g < M; ) {
              var k = c.charCodeAt(g++), S = 1;
              if (k === 10) x = !0;
              else if (k === 13)
                x = !0, c.charCodeAt(g) === 10 && (++g, ++S);
              else if (k !== r) continue;
              return c.slice(E, g - S);
            }
            return c.slice(E);
          }
          for (; (y = _()) !== p; ) {
            for (var w = []; y !== h && y !== p; )
              w.push(y), y = _();
            f && (w = f(w, m++)) == null || v.push(w);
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
      var dr, pr, gr, mr, aa = this[lt(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      l.timer = function() {
        vr.apply(this, arguments);
      };
      function vr(t, e, n) {
        var r = arguments.length;
        r < 2 && (e = 0), r < 3 && (n = Date.now());
        var i = n + e, o = {
          c: t,
          t: i,
          n: null
        };
        return pr ? pr.n = o : dr = o, pr = o, gr || (mr = clearTimeout(mr), gr = 1, aa(zi)), o;
      }
      function zi() {
        var t = ua(), e = sa() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(mr), mr = setTimeout(zi, e)), gr = 0) : (gr = 1, aa(zi));
      }
      l.timer.flush = function() {
        ua(), sa();
      };
      function ua() {
        for (var t = Date.now(), e = dr; e; )
          t >= e.t && e.c(t - e.t) && (e.c = null), e = e.n;
        return t;
      }
      function sa() {
        for (var t, e = dr, n = 1 / 0; e; )
          e.c ? (e.t < n && (n = e.t), e = (t = e).n) : e = t ? t.n = e.n : dr = e.n;
        return pr = t, n;
      }
      function Ni(t, e) {
        return e - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      l.round = function(t, e) {
        return e ? Math.round(t * (e = Math.pow(10, e))) / e : Math.round(t);
      };
      var Hs = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Gs);
      l.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = l.round(t, Ni(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), Hs[8 + n / 3];
      };
      function Gs(t, e) {
        var n = Math.pow(10, Q(8 - e) * 3);
        return {
          scale: e > 8 ? function(r) {
            return r / n;
          } : function(r) {
            return r * n;
          },
          symbol: t
        };
      }
      function Ys(t) {
        var e = t.decimal, n = t.thousands, r = t.grouping, i = t.currency, o = r && n ? function(u, a) {
          for (var s = u.length, c = [], f = 0, h = r[0], p = 0; s > 0 && h > 0 && (p + h + 1 > a && (h = Math.max(1, a - p)), c.push(u.substring(s -= h, s + h)), !((p += h + 1) > a)); )
            h = r[f = (f + 1) % r.length];
          return c.reverse().join(n);
        } : Rt;
        return function(u) {
          var a = la.exec(u), s = a[1] || " ", c = a[2] || ">", f = a[3] || "-", h = a[4] || "", p = a[5], v = +a[6], M = a[7], g = a[8], m = a[9], y = 1, x = "", _ = "", w = !1, E = !0;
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
              E = !1;
            case "d":
              w = !0, g = 0;
              break;
            case "s":
              y = -1, m = "r";
              break;
          }
          h === "$" && (x = i[0], _ = i[1]), m == "r" && !g && (m = "g"), g != null && (m == "g" ? g = Math.max(1, Math.min(21, g)) : (m == "e" || m == "f") && (g = Math.max(0, Math.min(20, g)))), m = Xs.get(m) || Ws;
          var C = p && M;
          return function(k) {
            var S = _;
            if (w && k % 1) return "";
            var P = k < 0 || k === 0 && 1 / k < 0 ? (k = -k, "-") : f === "-" ? "" : f;
            if (y < 0) {
              var L = l.formatPrefix(k, g);
              k = L.scale(k), S = L.symbol + _;
            } else
              k *= y;
            k = m(k, g);
            var V = k.lastIndexOf("."), O, F;
            if (V < 0) {
              var z = E ? k.lastIndexOf("e") : -1;
              z < 0 ? (O = k, F = "") : (O = k.substring(0, z), F = k.substring(z));
            } else
              O = k.substring(0, V), F = e + k.substring(V + 1);
            !p && M && (O = o(O, 1 / 0));
            var R = x.length + O.length + F.length + (C ? 0 : P.length), D = R < v ? new Array(R = v - R + 1).join(s) : "";
            return C && (O = o(D + O, D.length ? v - F.length : 1 / 0)), P += x, k = O + F, (c === "<" ? P + k + D : c === ">" ? D + P + k : c === "^" ? D.substring(0, R >>= 1) + P + k + D.substring(R) : P + (C ? k : D + k)) + S;
          };
        };
      }
      var la = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Xs = l.map({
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
          return (t = l.round(t, Ni(t, e))).toFixed(Math.max(0, Math.min(20, Ni(t * (1 + 1e-15), e))));
        }
      });
      function Ws(t) {
        return t + "";
      }
      var J = l.time = {}, Ut = Date;
      function Pe() {
        this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
      }
      Pe.prototype = {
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
          Re.setUTCDate.apply(this._, arguments);
        },
        setDay: function() {
          Re.setUTCDay.apply(this._, arguments);
        },
        setFullYear: function() {
          Re.setUTCFullYear.apply(this._, arguments);
        },
        setHours: function() {
          Re.setUTCHours.apply(this._, arguments);
        },
        setMilliseconds: function() {
          Re.setUTCMilliseconds.apply(this._, arguments);
        },
        setMinutes: function() {
          Re.setUTCMinutes.apply(this._, arguments);
        },
        setMonth: function() {
          Re.setUTCMonth.apply(this._, arguments);
        },
        setSeconds: function() {
          Re.setUTCSeconds.apply(this._, arguments);
        },
        setTime: function() {
          Re.setTime.apply(this._, arguments);
        }
      };
      var Re = Date.prototype;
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
            Ut = Pe;
            var p = new Pe();
            return p._ = c, u(p, f, h);
          } finally {
            Ut = Date;
          }
        }
        t.floor = t, t.round = r, t.ceil = i, t.offset = o, t.range = u;
        var s = t.utc = yr(t);
        return s.floor = s, s.round = yr(r), s.ceil = yr(i), s.offset = yr(o), s.range = a, t;
      }
      function yr(t) {
        return function(e, n) {
          try {
            Ut = Pe;
            var r = new Pe();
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
      function Qs(t) {
        var e = t.dateTime, n = t.date, r = t.time, i = t.periods, o = t.days, u = t.shortDays, a = t.months, s = t.shortMonths;
        function c(z) {
          var R = z.length;
          function D(N) {
            for (var q = [], Z = -1, ut = 0, pt, kt, Nt; ++Z < R; )
              z.charCodeAt(Z) === 37 && (q.push(z.slice(ut, Z)), (kt = ca[pt = z.charAt(++Z)]) != null && (pt = z.charAt(++Z)), (Nt = w[pt]) && (pt = Nt(N, kt ?? (pt === "e" ? " " : "0"))), q.push(pt), ut = Z + 1);
            return q.push(z.slice(ut, Z)), q.join("");
          }
          return D.parse = function(N) {
            var q = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, Z = f(q, z, N, 0);
            if (Z != N.length) return null;
            "p" in q && (q.H = q.H % 12 + q.p * 12);
            var ut = q.Z != null && Ut !== Pe, pt = new (ut ? Pe : Ut)();
            return "j" in q ? pt.setFullYear(q.y, 0, q.j) : "W" in q || "U" in q ? ("w" in q || (q.w = "W" in q ? 1 : 0), pt.setFullYear(q.y, 0, 1), pt.setFullYear(q.y, 0, "W" in q ? (q.w + 6) % 7 + q.W * 7 - (pt.getDay() + 5) % 7 : q.w + q.U * 7 - (pt.getDay() + 6) % 7)) : pt.setFullYear(q.y, q.m, q.d), pt.setHours(q.H + (q.Z / 100 | 0), q.M + q.Z % 100, q.S, q.L), ut ? pt._ : pt;
          }, D.toString = function() {
            return z;
          }, D;
        }
        function f(z, R, D, N) {
          for (var q, Z, ut, pt = 0, kt = R.length, Nt = D.length; pt < kt; ) {
            if (N >= Nt) return -1;
            if (q = R.charCodeAt(pt++), q === 37) {
              if (ut = R.charAt(pt++), Z = E[ut in ca ? R.charAt(pt++) : ut], !Z || (N = Z(z, D, N)) < 0) return -1;
            } else if (q != D.charCodeAt(N++))
              return -1;
          }
          return N;
        }
        c.utc = function(z) {
          var R = c(z);
          function D(N) {
            try {
              Ut = Pe;
              var q = new Ut();
              return q._ = N, R(q);
            } finally {
              Ut = Date;
            }
          }
          return D.parse = function(N) {
            try {
              Ut = Pe;
              var q = R.parse(N);
              return q && q._;
            } finally {
              Ut = Date;
            }
          }, D.toString = R.toString, D;
        }, c.multi = c.utc.multi = fl;
        var h = l.map(), p = _r(o), v = wr(o), M = _r(u), g = wr(u), m = _r(a), y = wr(a), x = _r(s), _ = wr(s);
        i.forEach(function(z, R) {
          h.set(z.toLowerCase(), R);
        });
        var w = {
          a: function(z) {
            return u[z.getDay()];
          },
          A: function(z) {
            return o[z.getDay()];
          },
          b: function(z) {
            return s[z.getMonth()];
          },
          B: function(z) {
            return a[z.getMonth()];
          },
          c: c(e),
          d: function(z, R) {
            return Jt(z.getDate(), R, 2);
          },
          e: function(z, R) {
            return Jt(z.getDate(), R, 2);
          },
          H: function(z, R) {
            return Jt(z.getHours(), R, 2);
          },
          I: function(z, R) {
            return Jt(z.getHours() % 12 || 12, R, 2);
          },
          j: function(z, R) {
            return Jt(1 + J.dayOfYear(z), R, 3);
          },
          L: function(z, R) {
            return Jt(z.getMilliseconds(), R, 3);
          },
          m: function(z, R) {
            return Jt(z.getMonth() + 1, R, 2);
          },
          M: function(z, R) {
            return Jt(z.getMinutes(), R, 2);
          },
          p: function(z) {
            return i[+(z.getHours() >= 12)];
          },
          S: function(z, R) {
            return Jt(z.getSeconds(), R, 2);
          },
          U: function(z, R) {
            return Jt(J.sundayOfYear(z), R, 2);
          },
          w: function(z) {
            return z.getDay();
          },
          W: function(z, R) {
            return Jt(J.mondayOfYear(z), R, 2);
          },
          x: c(n),
          X: c(r),
          y: function(z, R) {
            return Jt(z.getFullYear() % 100, R, 2);
          },
          Y: function(z, R) {
            return Jt(z.getFullYear() % 1e4, R, 4);
          },
          Z: ll,
          "%": function() {
            return "%";
          }
        }, E = {
          a: C,
          A: k,
          b: S,
          B: P,
          c: L,
          d: ha,
          e: ha,
          H: da,
          I: da,
          j: ol,
          L: sl,
          m: il,
          M: al,
          p: F,
          S: ul,
          U: Js,
          w: Zs,
          W: Ks,
          x: V,
          X: O,
          y: el,
          Y: tl,
          Z: nl,
          "%": cl
        };
        function C(z, R, D) {
          M.lastIndex = 0;
          var N = M.exec(R.slice(D));
          return N ? (z.w = g.get(N[0].toLowerCase()), D + N[0].length) : -1;
        }
        function k(z, R, D) {
          p.lastIndex = 0;
          var N = p.exec(R.slice(D));
          return N ? (z.w = v.get(N[0].toLowerCase()), D + N[0].length) : -1;
        }
        function S(z, R, D) {
          x.lastIndex = 0;
          var N = x.exec(R.slice(D));
          return N ? (z.m = _.get(N[0].toLowerCase()), D + N[0].length) : -1;
        }
        function P(z, R, D) {
          m.lastIndex = 0;
          var N = m.exec(R.slice(D));
          return N ? (z.m = y.get(N[0].toLowerCase()), D + N[0].length) : -1;
        }
        function L(z, R, D) {
          return f(z, w.c.toString(), R, D);
        }
        function V(z, R, D) {
          return f(z, w.x.toString(), R, D);
        }
        function O(z, R, D) {
          return f(z, w.X.toString(), R, D);
        }
        function F(z, R, D) {
          var N = h.get(R.slice(D, D += 2).toLowerCase());
          return N == null ? -1 : (z.p = N, D);
        }
        return c;
      }
      var ca = {
        "-": "",
        _: " ",
        0: "0"
      }, Dt = /^\s*\d+/, fa = /^%/;
      function Jt(t, e, n) {
        var r = t < 0 ? "-" : "", i = (r ? -t : t) + "", o = i.length;
        return r + (o < n ? new Array(n - o + 1).join(e) + i : i);
      }
      function _r(t) {
        return new RegExp("^(?:" + t.map(l.requote).join("|") + ")", "i");
      }
      function wr(t) {
        for (var e = new wt(), n = -1, r = t.length; ++n < r; ) e.set(t[n].toLowerCase(), n);
        return e;
      }
      function Zs(t, e, n) {
        Dt.lastIndex = 0;
        var r = Dt.exec(e.slice(n, n + 1));
        return r ? (t.w = +r[0], n + r[0].length) : -1;
      }
      function Js(t, e, n) {
        Dt.lastIndex = 0;
        var r = Dt.exec(e.slice(n));
        return r ? (t.U = +r[0], n + r[0].length) : -1;
      }
      function Ks(t, e, n) {
        Dt.lastIndex = 0;
        var r = Dt.exec(e.slice(n));
        return r ? (t.W = +r[0], n + r[0].length) : -1;
      }
      function tl(t, e, n) {
        Dt.lastIndex = 0;
        var r = Dt.exec(e.slice(n, n + 4));
        return r ? (t.y = +r[0], n + r[0].length) : -1;
      }
      function el(t, e, n) {
        Dt.lastIndex = 0;
        var r = Dt.exec(e.slice(n, n + 2));
        return r ? (t.y = rl(+r[0]), n + r[0].length) : -1;
      }
      function nl(t, e, n) {
        return /^[+-]\d{4}$/.test(e = e.slice(n, n + 5)) ? (t.Z = -e, n + 5) : -1;
      }
      function rl(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function il(t, e, n) {
        Dt.lastIndex = 0;
        var r = Dt.exec(e.slice(n, n + 2));
        return r ? (t.m = r[0] - 1, n + r[0].length) : -1;
      }
      function ha(t, e, n) {
        Dt.lastIndex = 0;
        var r = Dt.exec(e.slice(n, n + 2));
        return r ? (t.d = +r[0], n + r[0].length) : -1;
      }
      function ol(t, e, n) {
        Dt.lastIndex = 0;
        var r = Dt.exec(e.slice(n, n + 3));
        return r ? (t.j = +r[0], n + r[0].length) : -1;
      }
      function da(t, e, n) {
        Dt.lastIndex = 0;
        var r = Dt.exec(e.slice(n, n + 2));
        return r ? (t.H = +r[0], n + r[0].length) : -1;
      }
      function al(t, e, n) {
        Dt.lastIndex = 0;
        var r = Dt.exec(e.slice(n, n + 2));
        return r ? (t.M = +r[0], n + r[0].length) : -1;
      }
      function ul(t, e, n) {
        Dt.lastIndex = 0;
        var r = Dt.exec(e.slice(n, n + 2));
        return r ? (t.S = +r[0], n + r[0].length) : -1;
      }
      function sl(t, e, n) {
        Dt.lastIndex = 0;
        var r = Dt.exec(e.slice(n, n + 3));
        return r ? (t.L = +r[0], n + r[0].length) : -1;
      }
      function ll(t) {
        var e = t.getTimezoneOffset(), n = e > 0 ? "-" : "+", r = Q(e) / 60 | 0, i = Q(e) % 60;
        return n + Jt(r, "0", 2) + Jt(i, "0", 2);
      }
      function cl(t, e, n) {
        fa.lastIndex = 0;
        var r = fa.exec(e.slice(n, n + 1));
        return r ? n + r[0].length : -1;
      }
      function fl(t) {
        for (var e = t.length, n = -1; ++n < e; ) t[n][0] = this(t[n][0]);
        return function(r) {
          for (var i = 0, o = t[i]; !o[1](r); ) o = t[++i];
          return o[0](r);
        };
      }
      l.locale = function(t) {
        return {
          numberFormat: Ys(t),
          timeFormat: Qs(t)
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
      function Ti() {
      }
      Ti.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          ga(t, this.t, br), ga(br.s, this.s, this), this.s ? this.t += br.t : this.s = br.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var br = new Ti();
      function ga(t, e, n) {
        var r = n.s = t + e, i = r - t, o = r - i;
        n.t = t - o + (e - i);
      }
      l.geo.stream = function(t, e) {
        t && ma.hasOwnProperty(t.type) ? ma[t.type](t, e) : Mr(t, e);
      };
      function Mr(t, e) {
        t && va.hasOwnProperty(t.type) && va[t.type](t, e);
      }
      var ma = {
        Feature: function(t, e) {
          Mr(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var n = t.features, r = -1, i = n.length; ++r < i; ) Mr(n[r].geometry, e);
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
          Pi(t.coordinates, e, 0);
        },
        MultiLineString: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) Pi(n[r], e, 0);
        },
        Polygon: function(t, e) {
          ya(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) ya(n[r], e);
        },
        GeometryCollection: function(t, e) {
          for (var n = t.geometries, r = -1, i = n.length; ++r < i; ) Mr(n[r], e);
        }
      };
      function Pi(t, e, n) {
        var r = -1, i = t.length - n, o;
        for (e.lineStart(); ++r < i; ) o = t[r], e.point(o[0], o[1], o[2]);
        e.lineEnd();
      }
      function ya(t, e) {
        var n = -1, r = t.length;
        for (e.polygonStart(); ++n < r; ) Pi(t[n], e, 1);
        e.polygonEnd();
      }
      l.geo.area = function(t) {
        return xr = 0, l.geo.stream(t, ue), xr;
      };
      var xr, Je = new Ti(), ue = {
        sphere: function() {
          xr += 4 * dt;
        },
        point: ft,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: function() {
          Je.reset(), ue.lineStart = hl;
        },
        polygonEnd: function() {
          var t = 2 * Je;
          xr += t < 0 ? 4 * dt + t : t, ue.lineStart = ue.lineEnd = ue.point = ft;
        }
      };
      function hl() {
        var t, e, n, r, i;
        ue.point = function(u, a) {
          ue.point = o, n = (t = u) * ht, r = Math.cos(a = (e = a) * ht / 2 + dt / 4), i = Math.sin(a);
        };
        function o(u, a) {
          u *= ht, a = a * ht / 2 + dt / 4;
          var s = u - n, c = s >= 0 ? 1 : -1, f = c * s, h = Math.cos(a), p = Math.sin(a), v = i * p, M = r * h + v * Math.cos(f), g = v * c * Math.sin(f);
          Je.add(Math.atan2(g, M)), n = u, r = h, i = p;
        }
        ue.lineEnd = function() {
          o(t, e);
        };
      }
      function Ke(t) {
        var e = t[0], n = t[1], r = Math.cos(n);
        return [r * Math.cos(e), r * Math.sin(e), Math.sin(n)];
      }
      function Sr(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
      }
      function bn(t, e) {
        return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
      }
      function Ri(t, e) {
        t[0] += e[0], t[1] += e[1], t[2] += e[2];
      }
      function kr(t, e) {
        return [t[0] * e, t[1] * e, t[2] * e];
      }
      function Cr(t) {
        var e = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= e, t[1] /= e, t[2] /= e;
      }
      function Er(t) {
        return [Math.atan2(t[1], t[0]), $e(t[2])];
      }
      function Ar(t, e) {
        return Q(t[0] - e[0]) < G && Q(t[1] - e[1]) < G;
      }
      l.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, n, r, i, o, u, a, s, c, f, h = {
          point: p,
          lineStart: M,
          lineEnd: g,
          polygonStart: function() {
            h.point = m, h.lineStart = y, h.lineEnd = x, s = 0, ue.polygonStart();
          },
          polygonEnd: function() {
            ue.polygonEnd(), h.point = p, h.lineStart = M, h.lineEnd = g, Je < 0 ? (t = -(n = 180), e = -(r = 90)) : s > G ? r = 90 : s < -G && (e = -90), f[0] = t, f[1] = n;
          }
        };
        function p(C, k) {
          c.push(f = [t = C, n = C]), k < e && (e = k), k > r && (r = k);
        }
        function v(C, k) {
          var S = Ke([C * ht, k * ht]);
          if (a) {
            var P = bn(a, S), L = [P[1], -P[0], 0], V = bn(L, P);
            Cr(V), V = Er(V);
            var O = C - i, F = O > 0 ? 1 : -1, z = V[0] * Pt * F, R = Q(O) > 180;
            if (R ^ (F * i < z && z < F * C)) {
              var D = V[1] * Pt;
              D > r && (r = D);
            } else if (z = (z + 360) % 360 - 180, R ^ (F * i < z && z < F * C)) {
              var D = -V[1] * Pt;
              D < e && (e = D);
            } else
              k < e && (e = k), k > r && (r = k);
            R ? C < i ? _(t, C) > _(t, n) && (n = C) : _(C, n) > _(t, n) && (t = C) : n >= t ? (C < t && (t = C), C > n && (n = C)) : C > i ? _(t, C) > _(t, n) && (n = C) : _(C, n) > _(t, n) && (t = C);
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
            s += Q(S) > 180 ? S + (S > 0 ? 360 : -360) : S;
          } else o = C, u = k;
          ue.point(C, k), v(C, k);
        }
        function y() {
          ue.lineStart();
        }
        function x() {
          m(o, u), ue.lineEnd(), Q(s) > G && (t = -(n = 180)), f[0] = t, f[1] = n, a = null;
        }
        function _(C, k) {
          return (k -= C) < 0 ? k + 360 : k;
        }
        function w(C, k) {
          return C[0] - k[0];
        }
        function E(C, k) {
          return k[0] <= k[1] ? k[0] <= C && C <= k[1] : C < k[0] || k[1] < C;
        }
        return function(C) {
          r = n = -(t = e = 1 / 0), c = [], l.geo.stream(C, h);
          var k = c.length;
          if (k) {
            c.sort(w);
            for (var S = 1, P = c[0], L, V = [P]; S < k; ++S)
              L = c[S], E(L[0], P) || E(L[1], P) ? (_(P[0], L[1]) > _(P[0], P[1]) && (P[1] = L[1]), _(L[0], P[1]) > _(P[0], P[1]) && (P[0] = L[0])) : V.push(P = L);
            for (var O = -1 / 0, F, k = V.length - 1, S = 0, P = V[k], L; S <= k; P = L, ++S)
              L = V[S], (F = _(P[1], L[0])) > O && (O = F, t = L[0], n = P[1]);
          }
          return c = f = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, r]];
        };
      })(), l.geo.centroid = function(t) {
        In = zr = tn = en = Le = Ie = Be = Se = Mn = xn = Ue = 0, l.geo.stream(t, me);
        var e = Mn, n = xn, r = Ue, i = e * e + n * n + r * r;
        return i < ar && (e = Ie, n = Be, r = Se, zr < G && (e = tn, n = en, r = Le), i = e * e + n * n + r * r, i < ar) ? [NaN, NaN] : [Math.atan2(n, e) * Pt, $e(r / Math.sqrt(i)) * Pt];
      };
      var In, zr, tn, en, Le, Ie, Be, Se, Mn, xn, Ue, me = {
        sphere: ft,
        point: Li,
        lineStart: _a,
        lineEnd: wa,
        polygonStart: function() {
          me.lineStart = dl;
        },
        polygonEnd: function() {
          me.lineStart = _a;
        }
      };
      function Li(t, e) {
        t *= ht;
        var n = Math.cos(e *= ht);
        Bn(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function Bn(t, e, n) {
        ++In, tn += (t - tn) / In, en += (e - en) / In, Le += (n - Le) / In;
      }
      function _a() {
        var t, e, n;
        me.point = function(i, o) {
          i *= ht;
          var u = Math.cos(o *= ht);
          t = u * Math.cos(i), e = u * Math.sin(i), n = Math.sin(o), me.point = r, Bn(t, e, n);
        };
        function r(i, o) {
          i *= ht;
          var u = Math.cos(o *= ht), a = u * Math.cos(i), s = u * Math.sin(i), c = Math.sin(o), f = Math.atan2(Math.sqrt((f = e * c - n * s) * f + (f = n * a - t * c) * f + (f = t * s - e * a) * f), t * a + e * s + n * c);
          zr += f, Ie += f * (t + (t = a)), Be += f * (e + (e = s)), Se += f * (n + (n = c)), Bn(t, e, n);
        }
      }
      function wa() {
        me.point = Li;
      }
      function dl() {
        var t, e, n, r, i;
        me.point = function(u, a) {
          t = u, e = a, me.point = o, u *= ht;
          var s = Math.cos(a *= ht);
          n = s * Math.cos(u), r = s * Math.sin(u), i = Math.sin(a), Bn(n, r, i);
        }, me.lineEnd = function() {
          o(t, e), me.lineEnd = wa, me.point = Li;
        };
        function o(u, a) {
          u *= ht;
          var s = Math.cos(a *= ht), c = s * Math.cos(u), f = s * Math.sin(u), h = Math.sin(a), p = r * h - i * f, v = i * c - n * h, M = n * f - r * c, g = Math.sqrt(p * p + v * v + M * M), m = n * c + r * f + i * h, y = g && -Go(m) / g, x = Math.atan2(g, m);
          Mn += y * p, xn += y * v, Ue += y * M, zr += x, Ie += x * (n + (n = c)), Be += x * (r + (r = f)), Se += x * (i + (i = h)), Bn(n, r, i);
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
      function Un() {
        return !0;
      }
      function Ma(t, e, n, r, i) {
        var o = [], u = [];
        if (t.forEach(function(g) {
          if (!((m = g.length - 1) <= 0)) {
            var m, y = g[0], x = g[m];
            if (Ar(y, x)) {
              i.lineStart();
              for (var _ = 0; _ < m; ++_) i.point((y = g[_])[0], y[1]);
              i.lineEnd();
              return;
            }
            var w = new Nr(y, g, null, !0), E = new Nr(y, null, w, !1);
            w.o = E, o.push(w), u.push(E), w = new Nr(x, g, null, !1), E = new Nr(x, null, w, !0), w.o = E, o.push(w), u.push(E);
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
      function Nr(t, e, n, r) {
        this.x = t, this.z = e, this.o = n, this.e = r, this.v = !1, this.n = this.p = null;
      }
      function Sa(t, e, n, r) {
        return function(i, o) {
          var u = e(o), a = i.invert(r[0], r[1]), s = {
            point: c,
            lineStart: h,
            lineEnd: p,
            polygonStart: function() {
              s.point = _, s.lineStart = w, s.lineEnd = E, v = [], y = [];
            },
            polygonEnd: function() {
              s.point = c, s.lineStart = h, s.lineEnd = p, v = l.merge(v);
              var C = _l(a, y);
              v.length ? (m || (o.polygonStart(), m = !0), Ma(v, gl, C, n, o)) : C && (m || (o.polygonStart(), m = !0), o.lineStart(), n(null, null, 1, o), o.lineEnd()), m && (o.polygonEnd(), m = !1), v = y = null;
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
          function w() {
            g.lineStart(), x = [];
          }
          function E() {
            _(x[0][0], x[0][1]), g.lineEnd();
            var C = g.clean(), k = M.buffer(), S, P = k.length;
            if (x.pop(), y.push(x), x = null, !!P) {
              if (C & 1) {
                S = k[0];
                var P = S.length - 1, L = -1, V;
                if (P > 0) {
                  for (m || (o.polygonStart(), m = !0), o.lineStart(); ++L < P; ) o.point((V = S[L])[0], V[1]);
                  o.lineEnd();
                }
                return;
              }
              P > 1 && C & 2 && k.push(k.pop().concat(k.shift())), v.push(k.filter(pl));
            }
          }
          return s;
        };
      }
      function pl(t) {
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
      function gl(t, e) {
        return ((t = t.x)[0] < 0 ? t[1] - qt - G : qt - t[1]) - ((e = e.x)[0] < 0 ? e[1] - qt - G : qt - e[1]);
      }
      var Ca = Sa(Un, ml, yl, [-dt, -dt / 2]);
      function ml(t) {
        var e = NaN, n = NaN, r = NaN, i;
        return {
          lineStart: function() {
            t.lineStart(), i = 1;
          },
          point: function(o, u) {
            var a = o > 0 ? dt : -dt, s = Q(o - e);
            Q(s - dt) < G ? (t.point(e, n = (n + u) / 2 > 0 ? qt : -qt), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), t.point(o, n), i = 0) : r !== a && s >= dt && (Q(e - r) < G && (e -= r * G), Q(o - a) < G && (o -= a * G), n = vl(e, n, o, u), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), i = 0), t.point(e = o, n = u), r = a;
          },
          lineEnd: function() {
            t.lineEnd(), e = n = NaN;
          },
          clean: function() {
            return 2 - i;
          }
        };
      }
      function vl(t, e, n, r) {
        var i, o, u = Math.sin(t - n);
        return Q(u) > G ? Math.atan((Math.sin(e) * (o = Math.cos(r)) * Math.sin(n) - Math.sin(r) * (i = Math.cos(e)) * Math.sin(t)) / (i * o * u)) : (e + r) / 2;
      }
      function yl(t, e, n, r) {
        var i;
        if (t == null)
          i = n * qt, r.point(-dt, i), r.point(0, i), r.point(dt, i), r.point(dt, 0), r.point(dt, -i), r.point(0, -i), r.point(-dt, -i), r.point(-dt, 0), r.point(-dt, i);
        else if (Q(t[0] - e[0]) > G) {
          var o = t[0] < e[0] ? dt : -dt;
          i = n * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
        } else
          r.point(e[0], e[1]);
      }
      function _l(t, e) {
        var n = t[0], r = t[1], i = [Math.sin(n), -Math.cos(n), 0], o = 0, u = 0;
        Je.reset();
        for (var a = 0, s = e.length; a < s; ++a) {
          var c = e[a], f = c.length;
          if (f)
            for (var h = c[0], p = h[0], v = h[1] / 2 + dt / 4, M = Math.sin(v), g = Math.cos(v), m = 1; ; ) {
              m === f && (m = 0), t = c[m];
              var y = t[0], x = t[1] / 2 + dt / 4, _ = Math.sin(x), w = Math.cos(x), E = y - p, C = E >= 0 ? 1 : -1, k = C * E, S = k > dt, P = M * _;
              if (Je.add(Math.atan2(P * C * Math.sin(k), g * w + P * Math.cos(k))), o += S ? E + C * ae : E, S ^ p >= n ^ y >= n) {
                var L = bn(Ke(h), Ke(t));
                Cr(L);
                var V = bn(i, L);
                Cr(V);
                var O = (S ^ E >= 0 ? -1 : 1) * $e(V[2]);
                (r > O || r === O && (L[0] || L[1])) && (u += S ^ E >= 0 ? 1 : -1);
              }
              if (!m++) break;
              p = y, M = _, g = w, h = t;
            }
        }
        return (o < -G || o < G && Je < -G) ^ u & 1;
      }
      function wl(t) {
        var e = Math.cos(t), n = e > 0, r = Q(e) > G, i = $i(t, 6 * ht);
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
              var y = [g, m], x, _ = o(g, m), w = n ? _ ? 0 : s(g, m) : _ ? s(g + (g < 0 ? dt : -dt), m) : 0;
              if (!f && (v = p = _) && c.lineStart(), _ !== p && (x = a(f, y), (Ar(f, x) || Ar(y, x)) && (y[0] += G, y[1] += G, _ = o(y[0], y[1]))), _ !== p)
                M = 0, _ ? (c.lineStart(), x = a(y, f), c.point(x[0], x[1])) : (x = a(f, y), c.point(x[0], x[1]), c.lineEnd()), f = x;
              else if (r && f && n ^ _) {
                var E;
                !(w & h) && (E = a(y, f, !0)) && (M = 0, n ? (c.lineStart(), c.point(E[0][0], E[0][1]), c.point(E[1][0], E[1][1]), c.lineEnd()) : (c.point(E[1][0], E[1][1]), c.lineEnd(), c.lineStart(), c.point(E[0][0], E[0][1])));
              }
              _ && (!f || !Ar(f, y)) && c.point(y[0], y[1]), f = y, p = _, h = w;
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
          var p = Ke(c), v = Ke(f), M = [1, 0, 0], g = bn(p, v), m = Sr(g, g), y = g[0], x = m - y * y;
          if (!x) return !h && c;
          var _ = e * m / x, w = -e * y / x, E = bn(M, g), C = kr(M, _), k = kr(g, w);
          Ri(C, k);
          var S = E, P = Sr(C, S), L = Sr(S, S), V = P * P - L * (Sr(C, C) - 1);
          if (!(V < 0)) {
            var O = Math.sqrt(V), F = kr(S, (-P - O) / L);
            if (Ri(F, C), F = Er(F), !h) return F;
            var z = c[0], R = f[0], D = c[1], N = f[1], q;
            R < z && (q = z, z = R, R = q);
            var Z = R - z, ut = Q(Z - dt) < G, pt = ut || Z < G;
            if (!ut && N < D && (q = D, D = N, N = q), pt ? ut ? D + N > 0 ^ F[1] < (Q(F[0] - z) < G ? D : N) : D <= F[1] && F[1] <= N : Z > dt ^ (z <= F[0] && F[0] <= R)) {
              var kt = kr(S, (-P + O) / L);
              return Ri(kt, C), [F, Er(kt)];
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
      var Tr = 1e9;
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
            lineStart: V,
            lineEnd: O,
            polygonStart: function() {
              a = c, h = [], p = [], L = !0;
            },
            polygonEnd: function() {
              a = s, h = l.merge(h);
              var z = g([t, r]), R = L && z, D = h.length;
              (R || D) && (a.polygonStart(), R && (a.lineStart(), m(null, null, 1, a), a.lineEnd()), D && Ma(h, o, z, m, a), a.polygonEnd()), h = p = v = null;
            }
          };
          function g(z) {
            for (var R = 0, D = p.length, N = z[1], q = 0; q < D; ++q)
              for (var Z = 1, ut = p[q], pt = ut.length, kt = ut[0], Nt; Z < pt; ++Z)
                Nt = ut[Z], kt[1] <= N ? Nt[1] > N && gi(kt, Nt, z) > 0 && ++R : Nt[1] <= N && gi(kt, Nt, z) < 0 && --R, kt = Nt;
            return R !== 0;
          }
          function m(z, R, D, N) {
            var q = 0, Z = 0;
            if (z == null || (q = i(z, D)) !== (Z = i(R, D)) || u(z, R) < 0 ^ D > 0)
              do
                N.point(q === 0 || q === 3 ? t : n, q > 1 ? r : e);
              while ((q = (q + D + 4) % 4) !== Z);
            else
              N.point(R[0], R[1]);
          }
          function y(z, R) {
            return t <= z && z <= n && e <= R && R <= r;
          }
          function x(z, R) {
            y(z, R) && a.point(z, R);
          }
          var _, w, E, C, k, S, P, L;
          function V() {
            M.point = F, p && p.push(v = []), P = !0, S = !1, C = k = NaN;
          }
          function O() {
            h && (F(_, w), E && S && c.rejoin(), h.push(c.buffer())), M.point = x, S && a.lineEnd();
          }
          function F(z, R) {
            z = Math.max(-Tr, Math.min(Tr, z)), R = Math.max(-Tr, Math.min(Tr, R));
            var D = y(z, R);
            if (p && v.push([z, R]), P)
              _ = z, w = R, E = D, P = !1, D && (a.lineStart(), a.point(z, R));
            else if (D && S) a.point(z, R);
            else {
              var N = {
                a: {
                  x: C,
                  y: k
                },
                b: {
                  x: z,
                  y: R
                }
              };
              f(N) ? (S || (a.lineStart(), a.point(N.a.x, N.a.y)), a.point(N.b.x, N.b.y), D || a.lineEnd(), L = !1) : D && (a.lineStart(), a.point(z, R), L = !1);
            }
            C = z, k = R, S = D;
          }
          return M;
        };
        function i(a, s) {
          return Q(a[0] - t) < G ? s > 0 ? 0 : 3 : Q(a[0] - n) < G ? s > 0 ? 2 : 1 : Q(a[1] - e) < G ? s > 0 ? 1 : 0 : s > 0 ? 3 : 2;
        }
        function o(a, s) {
          return u(a.x, s.x);
        }
        function u(a, s) {
          var c = i(a, 1), f = i(s, 1);
          return c !== f ? c - f : c === 0 ? s[1] - a[1] : c === 1 ? a[0] - s[0] : c === 2 ? a[1] - s[1] : s[0] - a[0];
        }
      }
      function qi(t) {
        var e = 0, n = dt / 3, r = Fi(t), i = r(e, n);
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
        return qi(za);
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
      var Di, Oi, Ve = {
        point: ft,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: function() {
          Oi = 0, Ve.lineStart = bl;
        },
        polygonEnd: function() {
          Ve.lineStart = Ve.lineEnd = Ve.point = ft, Di += Q(Oi / 2);
        }
      };
      function bl() {
        var t, e, n, r;
        Ve.point = function(o, u) {
          Ve.point = i, t = n = o, e = r = u;
        };
        function i(o, u) {
          Oi += r * o - n * u, n = o, r = u;
        }
        Ve.lineEnd = function() {
          i(t, e);
        };
      }
      var Pr, Rr, Lr, qr, Ml = {
        point: xl,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: ft,
        polygonEnd: ft
      };
      function xl(t, e) {
        t < Pr && (Pr = t), t > Lr && (Lr = t), e < Rr && (Rr = e), e > qr && (qr = e);
      }
      function Sl() {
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
      var ve = {
        point: nn,
        lineStart: Ta,
        lineEnd: Pa,
        polygonStart: function() {
          ve.lineStart = kl;
        },
        polygonEnd: function() {
          ve.point = nn, ve.lineStart = Ta, ve.lineEnd = Pa;
        }
      };
      function nn(t, e) {
        tn += t, en += e, ++Le;
      }
      function Ta() {
        var t, e;
        ve.point = function(r, i) {
          ve.point = n, nn(t = r, e = i);
        };
        function n(r, i) {
          var o = r - t, u = i - e, a = Math.sqrt(o * o + u * u);
          Ie += a * (t + r) / 2, Be += a * (e + i) / 2, Se += a, nn(t = r, e = i);
        }
      }
      function Pa() {
        ve.point = nn;
      }
      function kl() {
        var t, e, n, r;
        ve.point = function(o, u) {
          ve.point = i, nn(t = n = o, e = r = u);
        };
        function i(o, u) {
          var a = o - n, s = u - r, c = Math.sqrt(a * a + s * s);
          Ie += c * (n + o) / 2, Be += c * (r + u) / 2, Se += c, c = r * o - n * u, Mn += c * (n + o), xn += c * (r + u), Ue += c * 3, nn(n = o, r = u);
        }
        ve.lineEnd = function() {
          i(t, e);
        };
      }
      function Cl(t) {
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
          t.moveTo(s + e, c), t.arc(s, c, e, 0, ae);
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
      function Ra(t) {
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
          var c, f, h, p, v, M, g, m, y, x, _, w, E = {
            point: C,
            lineStart: k,
            lineEnd: P,
            polygonStart: function() {
              s.polygonStart(), E.lineStart = L;
            },
            polygonEnd: function() {
              s.polygonEnd(), E.lineStart = k;
            }
          };
          function C(F, z) {
            F = t(F, z), s.point(F[0], F[1]);
          }
          function k() {
            m = NaN, E.point = S, s.lineStart();
          }
          function S(F, z) {
            var R = Ke([F, z]), D = t(F, z);
            a(m, y, g, x, _, w, m = D[0], y = D[1], g = F, x = R[0], _ = R[1], w = R[2], r, s), s.point(m, y);
          }
          function P() {
            E.point = C, s.lineEnd();
          }
          function L() {
            k(), E.point = V, E.lineEnd = O;
          }
          function V(F, z) {
            S(c = F, z), f = m, h = y, p = x, v = _, M = w, E.point = S;
          }
          function O() {
            a(m, y, g, x, _, w, f, h, c, p, v, M, r, s), E.lineEnd = P, P();
          }
          return E;
        }
        function a(s, c, f, h, p, v, M, g, m, y, x, _, w, E) {
          var C = M - s, k = g - c, S = C * C + k * k;
          if (S > 4 * e && w--) {
            var P = h + y, L = p + x, V = v + _, O = Math.sqrt(P * P + L * L + V * V), F = Math.asin(V /= O), z = Q(Q(V) - 1) < G || Q(f - m) < G ? (f + m) / 2 : Math.atan2(L, P), R = t(z, F), D = R[0], N = R[1], q = D - s, Z = N - c, ut = k * q - C * Z;
            (ut * ut / S > e || Q((C * q + k * Z) / S - 0.5) > 0.3 || h * y + p * x + v * _ < n) && (a(s, c, f, h, p, v, D, N, z, P /= O, L /= O, V, w, E), E.point(D, N), a(D, N, z, P, L, V, M, g, m, y, x, _, w, E));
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
          return Di = 0, l.geo.stream(s, r(Ve)), Di;
        }, u.centroid = function(s) {
          return tn = en = Le = Ie = Be = Se = Mn = xn = Ue = 0, l.geo.stream(s, r(ve)), Ue ? [Mn / Ue, xn / Ue] : Se ? [Ie / Se, Be / Se] : Le ? [tn / Le, en / Le] : [NaN, NaN];
        }, u.bounds = function(s) {
          return Lr = qr = -(Pr = Rr = 1 / 0), l.geo.stream(s, r(Ml)), [[Pr, Rr], [Lr, qr]];
        }, u.projection = function(s) {
          return arguments.length ? (r = (e = s) ? s.stream || El(s) : Rt, a()) : e;
        }, u.context = function(s) {
          return arguments.length ? (i = (n = s) == null ? new Sl() : new Cl(s), typeof t != "function" && i.pointRadius(t), a()) : n;
        }, u.pointRadius = function(s) {
          return arguments.length ? (t = typeof s == "function" ? s : (i.pointRadius(+s), +s), u) : t;
        };
        function a() {
          return o = null, u;
        }
        return u.projection(l.geo.albersUsa()).context(null);
      };
      function El(t) {
        var e = Ra(function(n, r) {
          return t([n * Pt, r * Pt]);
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
      l.geo.projection = He, l.geo.projectionMutator = Fi;
      function He(t) {
        return Fi(function() {
          return t;
        })();
      }
      function Fi(t) {
        var e, n, r, i = Ra(function(S, P) {
          return S = e(S, P), [S[0] * o + v, M - S[1] * o];
        }), o = 150, u = 480, a = 250, s = 0, c = 0, f = 0, h = 0, p = 0, v, M, g = Ca, m = Rt, y = null, x = null, _;
        function w(S) {
          return S = r(S[0] * ht, S[1] * ht), [S[0] * o + v, M - S[1] * o];
        }
        function E(S) {
          return S = r.invert((S[0] - v) / o, (M - S[1]) / o), S && [S[0] * Pt, S[1] * Pt];
        }
        w.stream = function(S) {
          return _ && (_.valid = !1), _ = Da(g(n, i(m(S)))), _.valid = !0, _;
        }, w.clipAngle = function(S) {
          return arguments.length ? (g = S == null ? (y = S, Ca) : wl((y = +S) * ht), k()) : y;
        }, w.clipExtent = function(S) {
          return arguments.length ? (x = S, m = S ? Aa(S[0][0], S[0][1], S[1][0], S[1][1]) : Rt, k()) : x;
        }, w.scale = function(S) {
          return arguments.length ? (o = +S, C()) : o;
        }, w.translate = function(S) {
          return arguments.length ? (u = +S[0], a = +S[1], C()) : [u, a];
        }, w.center = function(S) {
          return arguments.length ? (s = S[0] % 360 * ht, c = S[1] % 360 * ht, C()) : [s * Pt, c * Pt];
        }, w.rotate = function(S) {
          return arguments.length ? (f = S[0] % 360 * ht, h = S[1] % 360 * ht, p = S.length > 2 ? S[2] % 360 * ht : 0, C()) : [f * Pt, h * Pt, p * Pt];
        }, l.rebind(w, i, "precision");
        function C() {
          r = ba(n = ji(f, h, p), e);
          var S = e(s, c);
          return v = u - S[0] * o, M = a + S[1] * o, k();
        }
        function k() {
          return _ && (_.valid = !1, _ = null), w;
        }
        return function() {
          return e = t.apply(this, arguments), w.invert = e.invert && E, C();
        };
      }
      function Da(t) {
        return qa(t, function(e, n) {
          t.point(e * ht, n * ht);
        });
      }
      function Vn(t, e) {
        return [t, e];
      }
      (l.geo.equirectangular = function() {
        return He(Vn);
      }).raw = Vn.invert = Vn, l.geo.rotation = function(t) {
        t = ji(t[0] % 360 * ht, t[1] * ht, t.length > 2 ? t[2] * ht : 0);
        function e(n) {
          return n = t(n[0] * ht, n[1] * ht), n[0] *= Pt, n[1] *= Pt, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * ht, n[1] * ht), n[0] *= Pt, n[1] *= Pt, n;
        }, e;
      };
      function Oa(t, e) {
        return [t > dt ? t - ae : t < -dt ? t + ae : t, e];
      }
      Oa.invert = Vn;
      function ji(t, e, n) {
        return t ? e || n ? ba(ja(t), $a(e, n)) : ja(t) : e || n ? $a(e, n) : Oa;
      }
      function Fa(t) {
        return function(e, n) {
          return e += t, [e > dt ? e - ae : e < -dt ? e + ae : e, n];
        };
      }
      function ja(t) {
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
          var o = typeof t == "function" ? t.apply(this, arguments) : t, u = ji(-o[0] * ht, -o[1] * ht, 0).invert, a = [];
          return r(null, null, 1, {
            point: function(s, c) {
              a.push(s = u(s, c)), s[0] *= Pt, s[1] *= Pt;
            }
          }), {
            type: "Polygon",
            coordinates: [a]
          };
        }
        return i.origin = function(o) {
          return arguments.length ? (t = o, i) : t;
        }, i.angle = function(o) {
          return arguments.length ? (r = $i((e = +o) * ht, n * ht), i) : e;
        }, i.precision = function(o) {
          return arguments.length ? (r = $i(e * ht, (n = +o) * ht), i) : n;
        }, i.angle(90);
      };
      function $i(t, e) {
        var n = Math.cos(t), r = Math.sin(t);
        return function(i, o, u, a) {
          var s = u * e;
          i != null ? (i = Ia(n, i), o = Ia(n, o), (u > 0 ? i < o : i > o) && (i += u * ae)) : (i = t + u * ae, o = t - 0.5 * s);
          for (var c, f = i; u > 0 ? f > o : f < o; f -= s)
            a.point((c = Er([n, -r * Math.cos(f), -r * Math.sin(f)]))[0], c[1]);
        };
      }
      function Ia(t, e) {
        var n = Ke(e);
        n[0] -= t, Cr(n);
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
            return Q(_ % f) > G;
          }).map(p)).concat(l.range(Math.ceil(o / c) * c, i, c).filter(function(_) {
            return Q(_ % h) > G;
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
      function Ii(t) {
        return t.source;
      }
      function Bi(t) {
        return t.target;
      }
      l.geo.greatArc = function() {
        var t = Ii, e, n = Bi, r;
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
        return Al(t[0] * ht, t[1] * ht, e[0] * ht, e[1] * ht);
      };
      function Al(t, e, n, r) {
        var i = Math.cos(e), o = Math.sin(e), u = Math.cos(r), a = Math.sin(r), s = i * Math.cos(t), c = i * Math.sin(t), f = u * Math.cos(n), h = u * Math.sin(n), p = 2 * Math.asin(Math.sqrt(Xo(r - e) + i * u * Xo(n - t))), v = 1 / Math.sin(p), M = p ? function(g) {
          var m = Math.sin(g *= p) * v, y = Math.sin(p - g) * v, x = y * s + m * f, _ = y * c + m * h, w = y * o + m * a;
          return [Math.atan2(_, x) * Pt, Math.atan2(w, Math.sqrt(x * x + _ * _)) * Pt];
        } : function() {
          return [t * Pt, e * Pt];
        };
        return M.distance = p, M;
      }
      l.geo.length = function(t) {
        return Ui = 0, l.geo.stream(t, Sn), Ui;
      };
      var Ui, Sn = {
        sphere: ft,
        point: ft,
        lineStart: zl,
        lineEnd: ft,
        polygonStart: ft,
        polygonEnd: ft
      };
      function zl() {
        var t, e, n;
        Sn.point = function(i, o) {
          t = i * ht, e = Math.sin(o *= ht), n = Math.cos(o), Sn.point = r;
        }, Sn.lineEnd = function() {
          Sn.point = Sn.lineEnd = ft;
        };
        function r(i, o) {
          var u = Math.sin(o *= ht), a = Math.cos(o), s = Q((i *= ht) - t), c = Math.cos(s);
          Ui += Math.atan2(Math.sqrt((s = a * Math.sin(s)) * s + (s = n * u - e * a * c) * s), e * u + n * a * c), t = i, e = u, n = a;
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
      var Va = Hn(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (l.geo.azimuthalEqualArea = function() {
        return He(Va);
      }).raw = Va;
      var Ha = Hn(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, Rt);
      (l.geo.azimuthalEquidistant = function() {
        return He(Ha);
      }).raw = Ha;
      function Ga(t, e) {
        var n = Math.cos(t), r = function(a) {
          return Math.tan(dt / 4 + a / 2);
        }, i = t === e ? Math.sin(t) : Math.log(n / Math.cos(e)) / Math.log(r(e) / r(t)), o = n * Math.pow(r(t), i) / i;
        if (!i) return Dr;
        function u(a, s) {
          o > 0 ? s < -qt + G && (s = -qt + G) : s > qt - G && (s = qt - G);
          var c = o / Math.pow(r(s), i);
          return [c * Math.sin(i * a), o - c * Math.cos(i * a)];
        }
        return u.invert = function(a, s) {
          var c = o - s, f = Ho(i) * Math.sqrt(a * a + c * c);
          return [Math.atan2(a, c) / i, 2 * Math.atan(Math.pow(o / f, 1 / i)) - qt];
        }, u;
      }
      (l.geo.conicConformal = function() {
        return qi(Ga);
      }).raw = Ga;
      function Ya(t, e) {
        var n = Math.cos(t), r = t === e ? Math.sin(t) : (n - Math.cos(e)) / (e - t), i = n / r + t;
        if (Q(r) < G) return Vn;
        function o(u, a) {
          var s = i - a;
          return [s * Math.sin(r * u), i - s * Math.cos(r * u)];
        }
        return o.invert = function(u, a) {
          var s = i - a;
          return [Math.atan2(u, s) / r, i - Ho(r) * Math.sqrt(u * u + s * s)];
        }, o;
      }
      (l.geo.conicEquidistant = function() {
        return qi(Ya);
      }).raw = Ya;
      var Xa = Hn(function(t) {
        return 1 / t;
      }, Math.atan);
      (l.geo.gnomonic = function() {
        return He(Xa);
      }).raw = Xa;
      function Dr(t, e) {
        return [t, Math.log(Math.tan(dt / 4 + e / 2))];
      }
      Dr.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - qt];
      };
      function Wa(t) {
        var e = He(t), n = e.scale, r = e.translate, i = e.clipExtent, o;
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
        return Wa(Dr);
      }).raw = Dr;
      var Qa = Hn(function() {
        return 1;
      }, Math.asin);
      (l.geo.orthographic = function() {
        return He(Qa);
      }).raw = Qa;
      var Za = Hn(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (l.geo.stereographic = function() {
        return He(Za);
      }).raw = Za;
      function Vi(t, e) {
        return [Math.log(Math.tan(dt / 4 + e / 2)), -t];
      }
      Vi.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - qt];
      }, (l.geo.transverseMercator = function() {
        var t = Wa(Vi), e = t.center, n = t.rotate;
        return t.center = function(r) {
          return r ? e([-r[1], r[0]]) : (r = e(), [r[1], -r[0]]);
        }, t.rotate = function(r) {
          return r ? n([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = n(), [r[0], r[1], r[2] - 90]);
        }, n([0, 0, 90]);
      }).raw = Vi, l.geom = {};
      function kn(t) {
        return t[0];
      }
      function Gn(t) {
        return t[1];
      }
      l.geom.hull = function(t) {
        var e = kn, n = Gn;
        if (arguments.length) return r(t);
        function r(i) {
          if (i.length < 3) return [];
          var o = zt(e), u = zt(n), a, s = i.length, c = [], f = [];
          for (a = 0; a < s; a++)
            c.push([+o.call(this, i[a], a), +u.call(this, i[a], a), a]);
          for (c.sort(Nl), a = 0; a < s; a++) f.push([c[a][0], -c[a][1]]);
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
          for (; r > 1 && gi(t[n[r - 2]], t[n[r - 1]], t[i]) <= 0; ) --r;
          n[r++] = i;
        }
        return n.slice(0, r);
      }
      function Nl(t, e) {
        return t[0] - e[0] || t[1] - e[1];
      }
      l.geom.polygon = function(t) {
        return mn(t, Or), t;
      };
      var Or = l.geom.polygon.prototype = [];
      Or.area = function() {
        for (var t = -1, e = this.length, n, r = this[e - 1], i = 0; ++t < e; )
          n = r, r = this[t], i += n[1] * r[0] - n[0] * r[1];
        return i * 0.5;
      }, Or.centroid = function(t) {
        var e = -1, n = this.length, r = 0, i = 0, o, u = this[n - 1], a;
        for (arguments.length || (t = -1 / (6 * this.area())); ++e < n; )
          o = u, u = this[e], a = o[0] * u[1] - u[0] * o[1], r += (o[0] + u[0]) * a, i += (o[1] + u[1]) * a;
        return [r * t, i * t];
      }, Or.clip = function(t) {
        for (var e, n = Ka(t), r = -1, i = this.length - Ka(this), o, u, a = this[i - 1], s, c, f; ++r < i; ) {
          for (e = t.slice(), t.length = 0, s = this[r], c = e[(u = e.length - n) - 1], o = -1; ++o < u; )
            f = e[o], Hi(f, a, s) ? (Hi(c, a, s) || t.push(Gi(c, f, a, s)), t.push(f)) : Hi(c, a, s) && t.push(Gi(c, f, a, s)), c = f;
          n && t.push(t[0]), a = s;
        }
        return t;
      };
      function Hi(t, e, n) {
        return (n[0] - e[0]) * (t[1] - e[1]) < (n[1] - e[1]) * (t[0] - e[0]);
      }
      function Gi(t, e, n, r) {
        var i = t[0], o = n[0], u = e[0] - i, a = r[0] - o, s = t[1], c = n[1], f = e[1] - s, h = r[1] - c, p = (a * (s - c) - h * (i - o)) / (h * u - a * f);
        return [i + p * u, s + p * f];
      }
      function Ka(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var Cn, rn, En, tu = [], Yi, Yn, eu = [];
      function Tl() {
        $r(this), this.edge = this.site = this.circle = null;
      }
      function nu(t) {
        var e = tu.pop() || new Tl();
        return e.site = t, e;
      }
      function Xi(t) {
        zn(t), En.remove(t), tu.push(t), $r(t);
      }
      function Pl(t) {
        var e = t.circle, n = e.x, r = e.cy, i = {
          x: n,
          y: r
        }, o = t.P, u = t.N, a = [t];
        Xi(t);
        for (var s = o; s.circle && Q(n - s.circle.x) < G && Q(r - s.circle.cy) < G; )
          o = s.P, a.unshift(s), Xi(s), s = o;
        a.unshift(s), zn(s);
        for (var c = u; c.circle && Q(n - c.circle.x) < G && Q(r - c.circle.cy) < G; )
          u = c.N, a.push(c), Xi(c), c = u;
        a.push(c), zn(c);
        var f = a.length, h;
        for (h = 1; h < f; ++h)
          c = a[h], s = a[h - 1], Fr(c.edge, s.site, c.site, i);
        s = a[0], c = a[f - 1], c.edge = Xn(s.site, c.site, null, i), An(s), An(c);
      }
      function Rl(t) {
        for (var e = t.x, n = t.y, r, i, o, u, a = En._; a; )
          if (o = ru(a, n) - e, o > G) a = a.L;
          else if (u = e - Ll(a, n), u > G) {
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
            zn(r), i = nu(r.site), En.insert(s, i), s.edge = i.edge = Xn(r.site, s.site), An(r), An(i);
            return;
          }
          if (!i) {
            s.edge = Xn(r.site, s.site);
            return;
          }
          zn(r), zn(i);
          var c = r.site, f = c.x, h = c.y, p = t.x - f, v = t.y - h, M = i.site, g = M.x - f, m = M.y - h, y = 2 * (p * m - v * g), x = p * p + v * v, _ = g * g + m * m, w = {
            x: (m * x - v * _) / y + f,
            y: (p * _ - g * x) / y + h
          };
          Fr(i.edge, c, M, w), s.edge = Xn(c, t, null, w), i.edge = Xn(t, M, null, w), An(r), An(i);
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
      function Ll(t, e) {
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
      function ql(t) {
        for (var e = t[0][0], n = t[1][0], r = t[0][1], i = t[1][1], o, u, a, s, c = rn, f = c.length, h, p, v, M, g, m; f--; )
          if (h = c[f], !(!h || !h.prepare()))
            for (v = h.edges, M = v.length, p = 0; p < M; )
              m = v[p].end(), a = m.x, s = m.y, g = v[++p % M].start(), o = g.x, u = g.y, (Q(a - o) > G || Q(s - u) > G) && (v.splice(p, 0, new jr(jl(h.site, m, Q(a - e) < G && i - s > G ? {
                x: e,
                y: Q(o - e) < G ? u : i
              } : Q(s - i) < G && n - a > G ? {
                x: Q(u - i) < G ? o : n,
                y: i
              } : Q(a - n) < G && s - r > G ? {
                x: n,
                y: Q(o - n) < G ? u : r
              } : Q(s - r) < G && a - e > G ? {
                x: Q(u - r) < G ? o : e,
                y: r
              } : null), h.site, null)), ++M);
      }
      function ou(t, e) {
        return e.angle - t.angle;
      }
      function Dl() {
        $r(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function An(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var r = e.site, i = t.site, o = n.site;
          if (r !== o) {
            var u = i.x, a = i.y, s = r.x - u, c = r.y - a, f = o.x - u, m = o.y - a, h = 2 * (s * m - c * f);
            if (!(h >= -ar)) {
              var p = s * s + c * c, v = f * f + m * m, M = (m * p - c * v) / h, g = (s * v - f * p) / h, m = g + a, y = eu.pop() || new Dl();
              y.arc = t, y.site = i, y.x = M + u, y.y = m + Math.sqrt(M * M + g * g), y.cy = m, t.circle = y;
              for (var x = null, _ = Yn._; _; )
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
              Yn.insert(x, y), x || (Yi = y);
            }
          }
        }
      }
      function zn(t) {
        var e = t.circle;
        e && (e.P || (Yi = e.N), Yn.remove(e), eu.push(e), $r(e), t.circle = null);
      }
      function Ol(t) {
        for (var e = Cn, n = Ea(t[0][0], t[0][1], t[1][0], t[1][1]), r = e.length, i; r--; )
          i = e[r], (!Fl(i, t) || !n(i) || Q(i.a.x - i.b.x) < G && Q(i.a.y - i.b.y) < G) && (i.a = i.b = null, e.splice(r, 1));
      }
      function Fl(t, e) {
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
      function Xn(t, e, n, r) {
        var i = new au(t, e);
        return Cn.push(i), n && Fr(i, t, e, n), r && Fr(i, e, t, r), rn[t.i].edges.push(new jr(i, t, e)), rn[e.i].edges.push(new jr(i, e, t)), i;
      }
      function jl(t, e, n) {
        var r = new au(t, null);
        return r.a = e, r.b = n, Cn.push(r), r;
      }
      function Fr(t, e, n, r) {
        !t.a && !t.b ? (t.a = r, t.l = e, t.r = n) : t.l === n ? t.b = r : t.a = r;
      }
      function jr(t, e, n) {
        var r = t.a, i = t.b;
        this.edge = t, this.site = e, this.angle = n ? Math.atan2(n.y - e.y, n.x - e.x) : t.l === e ? Math.atan2(i.x - r.x, r.y - i.y) : Math.atan2(r.x - i.x, i.y - r.y);
      }
      jr.prototype = {
        start: function() {
          return this.edge.l === this.site ? this.edge.a : this.edge.b;
        },
        end: function() {
          return this.edge.l === this.site ? this.edge.b : this.edge.a;
        }
      };
      function Wi() {
        this._ = null;
      }
      function $r(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      Wi.prototype = {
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
            r = n.U, n === r.L ? (i = r.R, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.R && (Wn(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Qn(this, r))) : (i = r.L, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.L && (Qn(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Wn(this, r))), n = t.U;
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
                if (n = e.R, n.C && (n.C = !1, e.C = !0, Wn(this, e), n = e.R), n.L && n.L.C || n.R && n.R.C) {
                  (!n.R || !n.R.C) && (n.L.C = !1, n.C = !0, Qn(this, n), n = e.R), n.C = e.C, e.C = n.R.C = !1, Wn(this, e), t = this._;
                  break;
                }
              } else if (n = e.L, n.C && (n.C = !1, e.C = !0, Qn(this, e), n = e.L), n.L && n.L.C || n.R && n.R.C) {
                (!n.L || !n.L.C) && (n.R.C = !1, n.C = !0, Wn(this, n), n = e.L), n.C = e.C, e.C = n.L.C = !1, Qn(this, e), t = this._;
                break;
              }
              n.C = !0, t = e, e = e.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function Wn(t, e) {
        var n = e, r = e.R, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.R = r.L, n.R && (n.R.U = n), r.L = n;
      }
      function Qn(t, e) {
        var n = e, r = e.L, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.L = r.R, n.L && (n.L.U = n), r.R = n;
      }
      function uu(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function Qi(t, e) {
        var n = t.sort($l).pop(), r, i, o;
        for (Cn = [], rn = new Array(t.length), En = new Wi(), Yn = new Wi(); ; )
          if (o = Yi, n && (!o || n.y < o.y || n.y === o.y && n.x < o.x))
            (n.x !== r || n.y !== i) && (rn[n.i] = new iu(n), Rl(n), r = n.x, i = n.y), n = t.pop();
          else if (o)
            Pl(o.arc);
          else
            break;
        e && (Ol(e), ql(e));
        var u = {
          cells: rn,
          edges: Cn
        };
        return En = Yn = Cn = rn = null, u;
      }
      function $l(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      l.geom.voronoi = function(t) {
        var e = kn, n = Gn, r = e, i = n, o = Ir;
        if (t) return u(t);
        function u(s) {
          var c = new Array(s.length), f = o[0][0], h = o[0][1], p = o[1][0], v = o[1][1];
          return Qi(a(s), o).cells.forEach(function(M, g) {
            var m = M.edges, y = M.site, x = c[g] = m.length ? m.map(function(_) {
              var w = _.start();
              return [w.x, w.y];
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
          return Qi(a(s)).edges.filter(function(c) {
            return c.l && c.r;
          }).map(function(c) {
            return {
              source: s[c.l.i],
              target: s[c.r.i]
            };
          });
        }, u.triangles = function(s) {
          var c = [];
          return Qi(a(s)).cells.forEach(function(f, h) {
            for (var p = f.site, v = f.edges.sort(ou), M = -1, g = v.length, m, y = v[g - 1].edge, x = y.l === p ? y.r : y.l; ++M < g; )
              m = x, y = v[M].edge, x = y.l === p ? y.r : y.l, h < m.i && h < x.i && Il(p, m, x) < 0 && c.push([s[h], s[m.i], s[x.i]]);
          }), c;
        }, u.x = function(s) {
          return arguments.length ? (r = zt(e = s), u) : e;
        }, u.y = function(s) {
          return arguments.length ? (i = zt(n = s), u) : n;
        }, u.clipExtent = function(s) {
          return arguments.length ? (o = s ?? Ir, u) : o === Ir ? null : o;
        }, u.size = function(s) {
          return arguments.length ? u.clipExtent(s && [[0, 0], s]) : o === Ir ? null : o && o[1];
        }, u;
      };
      var Ir = [[-1e6, -1e6], [1e6, 1e6]];
      function Il(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      l.geom.delaunay = function(t) {
        return l.geom.voronoi().triangles(t);
      }, l.geom.quadtree = function(t, e, n, r, i) {
        var o = kn, u = Gn, a;
        if (a = arguments.length)
          return o = Bl, u = Ul, a === 3 && (i = n, r = e, n = e = 0), s(t);
        function s(c) {
          var f, h = zt(o), p = zt(u), v, M, g, m, y, x, _, w;
          if (e != null)
            y = e, x = n, _ = r, w = i;
          else if (_ = w = -(y = x = 1 / 0), v = [], M = [], m = c.length, a) for (g = 0; g < m; ++g)
            f = c[g], f.x < y && (y = f.x), f.y < x && (x = f.y), f.x > _ && (_ = f.x), f.y > w && (w = f.y), v.push(f.x), M.push(f.y);
          else for (g = 0; g < m; ++g) {
            var E = +h(f = c[g], g), C = +p(f, g);
            E < y && (y = E), C < x && (x = C), E > _ && (_ = E), C > w && (w = C), v.push(E), M.push(C);
          }
          var k = _ - y, S = w - x;
          k > S ? w = x + k : _ = y + S;
          function P(O, F, z, R, D, N, q, Z) {
            if (!(isNaN(z) || isNaN(R)))
              if (O.leaf) {
                var ut = O.x, pt = O.y;
                if (ut != null)
                  if (Q(ut - z) + Q(pt - R) < 0.01)
                    L(O, F, z, R, D, N, q, Z);
                  else {
                    var kt = O.point;
                    O.x = O.y = O.point = null, L(O, kt, ut, pt, D, N, q, Z), L(O, F, z, R, D, N, q, Z);
                  }
                else
                  O.x = z, O.y = R, O.point = F;
              } else
                L(O, F, z, R, D, N, q, Z);
          }
          function L(O, F, z, R, D, N, q, Z) {
            var ut = (D + q) * 0.5, pt = (N + Z) * 0.5, kt = z >= ut, Nt = R >= pt, Yt = Nt << 1 | kt;
            O.leaf = !1, O = O.nodes[Yt] || (O.nodes[Yt] = su()), kt ? D = ut : q = ut, Nt ? N = pt : Z = pt, P(O, F, z, R, D, N, q, Z);
          }
          var V = su();
          if (V.add = function(O) {
            P(V, O, +h(O, ++g), +p(O, g), y, x, _, w);
          }, V.visit = function(O) {
            Zn(O, V, y, x, _, w);
          }, V.find = function(O) {
            return Vl(V, O[0], O[1], y, x, _, w);
          }, g = -1, e == null) {
            for (; ++g < m; )
              P(V, c[g], v[g], M[g], y, x, _, w);
            --g;
          } else c.forEach(V.add);
          return v = M = c = f = null, V;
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
      function Bl(t) {
        return t.x;
      }
      function Ul(t) {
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
      function Zn(t, e, n, r, i, o) {
        if (!t(e, n, r, i, o)) {
          var u = (n + i) * 0.5, a = (r + o) * 0.5, s = e.nodes;
          s[0] && Zn(t, s[0], n, r, u, a), s[1] && Zn(t, s[1], u, r, i, a), s[2] && Zn(t, s[2], n, a, u, o), s[3] && Zn(t, s[3], u, a, i, o);
        }
      }
      function Vl(t, e, n, r, i, o, u) {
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
            for (var w = f.nodes, E = (h + v) * 0.5, C = (p + M) * 0.5, k = e >= E, S = n >= C, P = S << 1 | k, L = P + 4; P < L; ++P)
              if (f = w[P & 3]) switch (P & 3) {
                case 0:
                  c(f, h, p, E, C);
                  break;
                case 1:
                  c(f, E, p, v, C);
                  break;
                case 2:
                  c(f, h, C, E, M);
                  break;
                case 3:
                  c(f, E, C, v, M);
                  break;
              }
          }
        })(t, r, i, o, u), s;
      }
      l.interpolateRgb = Zi;
      function Zi(t, e) {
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
        var n = Ji.lastIndex = Ki.lastIndex = 0, r, i, o, u = -1, a = [], s = [];
        for (t = t + "", e = e + ""; (r = Ji.exec(t)) && (i = Ki.exec(e)); )
          (o = i.index) > n && (o = e.slice(n, o), a[u] ? a[u] += o : a[++u] = o), (r = r[0]) === (i = i[0]) ? a[u] ? a[u] += i : a[++u] = i : (a[++u] = null, s.push({
            i: u,
            x: qe(r, i)
          })), n = Ki.lastIndex;
        return n < e.length && (o = e.slice(n), a[u] ? a[u] += o : a[++u] = o), a.length < 2 ? s[0] ? (e = s[0].x, function(c) {
          return e(c) + "";
        }) : function() {
          return e;
        } : (e = s.length, function(c) {
          for (var f = 0, h; f < e; ++f) a[(h = s[f]).i] = h.x(c);
          return a.join("");
        });
      }
      var Ji = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Ki = new RegExp(Ji.source, "g");
      l.interpolate = on;
      function on(t, e) {
        for (var n = l.interpolators.length, r; --n >= 0 && !(r = l.interpolators[n](t, e)); ) ;
        return r;
      }
      l.interpolators = [function(t, e) {
        var n = typeof e;
        return (n === "string" ? fr.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? Zi : cu : e instanceof Qe ? Zi : Array.isArray(e) ? Br : n === "object" && isNaN(e) ? lu : qe)(t, e);
      }], l.interpolateArray = Br;
      function Br(t, e) {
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
        return Rt;
      }, Hl = l.map({
        linear: fu,
        poly: Zl,
        quad: function() {
          return Xl;
        },
        cubic: function() {
          return Wl;
        },
        sin: function() {
          return Jl;
        },
        exp: function() {
          return Kl;
        },
        circle: function() {
          return tc;
        },
        elastic: ec,
        back: nc,
        bounce: function() {
          return rc;
        }
      }), Gl = l.map({
        in: Rt,
        out: hu,
        "in-out": du,
        "out-in": function(t) {
          return du(hu(t));
        }
      });
      l.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, r = e >= 0 ? t.slice(e + 1) : "in";
        return n = Hl.get(n) || fu, r = Gl.get(r) || Rt, Yl(r(n.apply(null, b.call(arguments, 1))));
      };
      function Yl(t) {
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
      function Xl(t) {
        return t * t;
      }
      function Wl(t) {
        return t * t * t;
      }
      function Ql(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var e = t * t, n = e * t;
        return 4 * (t < 0.5 ? n : 3 * (t - e) + n - 0.75);
      }
      function Zl(t) {
        return function(e) {
          return Math.pow(e, t);
        };
      }
      function Jl(t) {
        return 1 - Math.cos(t * qt);
      }
      function Kl(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function tc(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function ec(t, e) {
        var n;
        return arguments.length < 2 && (e = 0.45), arguments.length ? n = e / ae * Math.asin(1 / t) : (t = 1, n = e / 4), function(r) {
          return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - n) * ae / e);
        };
      }
      function nc(t) {
        return t || (t = 1.70158), function(e) {
          return e * e * ((t + 1) * e - t);
        };
      }
      function rc(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      l.interpolateHcl = ic;
      function ic(t, e) {
        t = l.hcl(t), e = l.hcl(e);
        var n = t.h, r = t.c, i = t.l, o = e.h - n, u = e.c - r, a = e.l - i;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.c : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return bi(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      l.interpolateHsl = oc;
      function oc(t, e) {
        t = l.hsl(t), e = l.hsl(e);
        var n = t.h, r = t.s, i = t.l, o = e.h - n, u = e.s - r, a = e.l - i;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.s : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return _i(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      l.interpolateLab = ac;
      function ac(t, e) {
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
        var e = T.createElementNS(l.ns.prefix.svg, "g");
        return (l.transform = function(n) {
          if (n != null) {
            e.setAttribute("transform", n);
            var r = e.transform.baseVal.consolidate();
          }
          return new gu(r ? r.matrix : sc);
        })(t);
      };
      function gu(t) {
        var e = [t.a, t.b], n = [t.c, t.d], r = vu(e), i = mu(e, n), o = vu(uc(n, e, -i)) || 0;
        e[0] * n[1] < n[0] * e[1] && (e[0] *= -1, e[1] *= -1, r *= -1, i *= -1), this.rotate = (r ? Math.atan2(e[1], e[0]) : Math.atan2(-n[0], n[1])) * Pt, this.translate = [t.e, t.f], this.scale = [r, o], this.skew = o ? Math.atan2(i, o) * Pt : 0;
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
      function uc(t, e, n) {
        return t[0] += n * e[0], t[1] += n * e[1], t;
      }
      var sc = {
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
      function lc(t, e, n, r) {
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
      function cc(t, e, n, r) {
        t !== e ? (t - e > 180 ? e += 360 : e - t > 180 && (t += 360), r.push({
          i: n.push(Nn(n) + "rotate(", null, ")") - 2,
          x: qe(t, e)
        })) : e && n.push(Nn(n) + "rotate(" + e + ")");
      }
      function fc(t, e, n, r) {
        t !== e ? r.push({
          i: n.push(Nn(n) + "skewX(", null, ")") - 2,
          x: qe(t, e)
        }) : e && n.push(Nn(n) + "skewX(" + e + ")");
      }
      function hc(t, e, n, r) {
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
        return t = l.transform(t), e = l.transform(e), lc(t.translate, e.translate, n, r), cc(t.rotate, e.rotate, n, r), fc(t.skew, e.skew, n, r), hc(t.scale, e.scale, n, r), t = e = null, function(i) {
          for (var o = -1, u = r.length, a; ++o < u; ) n[(a = r[o]).i] = a.x(i);
          return n.join("");
        };
      }
      function dc(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return (n - t) / e;
        };
      }
      function pc(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return Math.max(0, Math.min(1, (n - t) / e));
        };
      }
      l.layout = {}, l.layout.bundle = function() {
        return function(t) {
          for (var e = [], n = -1, r = t.length; ++n < r; ) e.push(gc(t[n]));
          return e;
        };
      };
      function gc(t) {
        for (var e = t.source, n = t.target, r = mc(e, n), i = [e]; e !== r; )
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
      function mc(t, e) {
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
          for (u && v.sort(function(V, O) {
            return u(p[V], p[O]);
          }), a && M.forEach(function(V, O) {
            V.sort(function(F, z) {
              return a(r[O][F], r[O][z]);
            });
          }), g = (ae - o * i) / g, m = 0, x = -1; ++x < i; ) {
            for (y = m, _ = -1; ++_ < i; ) {
              var w = v[x], E = M[w][_], C = r[w][E], k = m, S = m += C * g;
              h[w + "-" + E] = {
                index: w,
                subindex: E,
                startAngle: k,
                endAngle: S,
                value: C
              };
            }
            n[w] = {
              index: w,
              startAngle: y,
              endAngle: m,
              value: p[w]
            }, m += o;
          }
          for (x = -1; ++x < i; )
            for (_ = x - 1; ++_ < i; ) {
              var P = h[x + "-" + _], L = h[_ + "-" + x];
              (P.value || L.value) && e.push(P.value < L.value ? {
                source: L,
                target: P
              } : {
                source: P,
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
        var t = {}, e = l.dispatch("start", "tick", "end"), n, r = [1, 1], i, o, u = 0.9, a = bc, s = Mc, c = -30, f = xc, h = 0.1, p = 0.64, v = [], M = [], g, m, y;
        function x(w) {
          return function(E, C, k, S) {
            if (E.point !== w) {
              var P = E.cx - w.x, L = E.cy - w.y, V = S - C, O = P * P + L * L;
              if (V * V / p < O) {
                if (O < f) {
                  var F = E.charge / O;
                  w.px -= P * F, w.py -= L * F;
                }
                return !0;
              }
              if (E.point && O && O < f) {
                var F = E.pointCharge / O;
                w.px -= P * F, w.py -= L * F;
              }
            }
            return !E.charge;
          };
        }
        t.tick = function() {
          if ((o *= 0.99) < 5e-3)
            return n = null, e.end({
              type: "end",
              alpha: o = 0
            }), !0;
          var w = v.length, E = M.length, C, k, S, P, L, V, O, F, z;
          for (k = 0; k < E; ++k)
            S = M[k], P = S.source, L = S.target, F = L.x - P.x, z = L.y - P.y, (V = F * F + z * z) && (V = o * m[k] * ((V = Math.sqrt(V)) - g[k]) / V, F *= V, z *= V, L.x -= F * (O = P.weight + L.weight ? P.weight / (P.weight + L.weight) : 0.5), L.y -= z * O, P.x += F * (O = 1 - O), P.y += z * O);
          if ((O = o * h) && (F = r[0] / 2, z = r[1] / 2, k = -1, O))
            for (; ++k < w; )
              S = v[k], S.x += (F - S.x) * O, S.y += (z - S.y) * O;
          if (c)
            for (wu(C = l.geom.quadtree(v), o, y), k = -1; ++k < w; )
              (S = v[k]).fixed || C.visit(x(S));
          for (k = -1; ++k < w; )
            S = v[k], S.fixed ? (S.x = S.px, S.y = S.py) : (S.x -= (S.px - (S.px = S.x)) * u, S.y -= (S.py - (S.py = S.y)) * u);
          e.tick({
            type: "tick",
            alpha: o
          });
        }, t.nodes = function(w) {
          return arguments.length ? (v = w, t) : v;
        }, t.links = function(w) {
          return arguments.length ? (M = w, t) : M;
        }, t.size = function(w) {
          return arguments.length ? (r = w, t) : r;
        }, t.linkDistance = function(w) {
          return arguments.length ? (a = typeof w == "function" ? w : +w, t) : a;
        }, t.distance = t.linkDistance, t.linkStrength = function(w) {
          return arguments.length ? (s = typeof w == "function" ? w : +w, t) : s;
        }, t.friction = function(w) {
          return arguments.length ? (u = +w, t) : u;
        }, t.charge = function(w) {
          return arguments.length ? (c = typeof w == "function" ? w : +w, t) : c;
        }, t.chargeDistance = function(w) {
          return arguments.length ? (f = w * w, t) : Math.sqrt(f);
        }, t.gravity = function(w) {
          return arguments.length ? (h = +w, t) : h;
        }, t.theta = function(w) {
          return arguments.length ? (p = w * w, t) : Math.sqrt(p);
        }, t.alpha = function(w) {
          return arguments.length ? (w = +w, o ? w > 0 ? o = w : (n.c = null, n.t = NaN, n = null, e.end({
            type: "end",
            alpha: o = 0
          })) : w > 0 && (e.start({
            type: "start",
            alpha: o = w
          }), n = vr(t.tick)), t) : o;
        }, t.start = function() {
          var w, E = v.length, C = M.length, k = r[0], S = r[1], P, L;
          for (w = 0; w < E; ++w)
            (L = v[w]).index = w, L.weight = 0;
          for (w = 0; w < C; ++w)
            L = M[w], typeof L.source == "number" && (L.source = v[L.source]), typeof L.target == "number" && (L.target = v[L.target]), ++L.source.weight, ++L.target.weight;
          for (w = 0; w < E; ++w)
            L = v[w], isNaN(L.x) && (L.x = V("x", k)), isNaN(L.y) && (L.y = V("y", S)), isNaN(L.px) && (L.px = L.x), isNaN(L.py) && (L.py = L.y);
          if (g = [], typeof a == "function") for (w = 0; w < C; ++w) g[w] = +a.call(this, M[w], w);
          else for (w = 0; w < C; ++w) g[w] = a;
          if (m = [], typeof s == "function") for (w = 0; w < C; ++w) m[w] = +s.call(this, M[w], w);
          else for (w = 0; w < C; ++w) m[w] = s;
          if (y = [], typeof c == "function") for (w = 0; w < E; ++w) y[w] = +c.call(this, v[w], w);
          else for (w = 0; w < E; ++w) y[w] = c;
          function V(O, F) {
            if (!P) {
              for (P = new Array(E), D = 0; D < E; ++D)
                P[D] = [];
              for (D = 0; D < C; ++D) {
                var z = M[D];
                P[z.source.index].push(z.target), P[z.target.index].push(z.source);
              }
            }
            for (var R = P[w], D = -1, N = R.length, q; ++D < N; ) if (!isNaN(q = R[D][O])) return q;
            return Math.random() * F;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (i || (i = l.behavior.drag().origin(Rt).on("dragstart.force", vc).on("drag.force", _).on("dragend.force", yc)), !arguments.length) return i;
          this.on("mouseover.force", _c).on("mouseout.force", wc).call(i);
        };
        function _(w) {
          w.px = l.event.x, w.py = l.event.y, t.resume();
        }
        return l.rebind(t, e, "on");
      };
      function vc(t) {
        t.fixed |= 2;
      }
      function yc(t) {
        t.fixed &= -7;
      }
      function _c(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function wc(t) {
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
      var bc = 20, Mc = 1, xc = 1 / 0;
      l.layout.hierarchy = function() {
        var t = Cc, e = Sc, n = kc;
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
          return n && (Kn(i, function(o) {
            o.children && (o.value = 0);
          }), ke(i, function(o) {
            var u;
            o.children || (o.value = +n.call(r, o, o.depth) || 0), (u = o.parent) && (u.value += o.value);
          })), i;
        }, r;
      };
      function Jn(t, e) {
        return l.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = Ec, t;
      }
      function Kn(t, e) {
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
      function Sc(t) {
        return t.children;
      }
      function kc(t) {
        return t.value;
      }
      function Cc(t, e) {
        return e.value - t.value;
      }
      function Ec(t) {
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
        }, Jn(i, t);
      }, l.layout.pie = function() {
        var t = Number, e = bu, n = 0, r = ae, i = 0;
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
        var t = Rt, e = to, n = eo, r = Nc, i = Ac, o = zc;
        function u(a, s) {
          if (!(M = a.length)) return a;
          var c = a.map(function(x, _) {
            return t.call(u, x, _);
          }), f = c.map(function(x) {
            return x.map(function(_, w) {
              return [i.call(u, _, w), o.call(u, _, w)];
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
          return arguments.length ? (e = typeof a == "function" ? a : Tc.get(a) || to, u) : e;
        }, u.offset = function(a) {
          return arguments.length ? (n = typeof a == "function" ? a : Pc.get(a) || eo, u) : n;
        }, u.x = function(a) {
          return arguments.length ? (i = a, u) : i;
        }, u.y = function(a) {
          return arguments.length ? (o = a, u) : o;
        }, u.out = function(a) {
          return arguments.length ? (r = a, u) : r;
        }, u;
      };
      function Ac(t) {
        return t.x;
      }
      function zc(t) {
        return t.y;
      }
      function Nc(t, e, n) {
        t.y0 = e, t.y = n;
      }
      var Tc = l.map({
        "inside-out": function(t) {
          var e = t.length, n, r, i = t.map(Rc), o = t.map(Lc), u = l.range(e).sort(function(h, p) {
            return i[h] - i[p];
          }), a = 0, s = 0, c = [], f = [];
          for (n = 0; n < e; ++n)
            r = u[n], a < s ? (a += o[r], c.push(r)) : (s += o[r], f.push(r));
          return f.reverse().concat(c);
        },
        reverse: function(t) {
          return l.range(t.length).reverse();
        },
        default: to
      }), Pc = l.map({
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
        zero: eo
      });
      function to(t) {
        return l.range(t.length);
      }
      function eo(t) {
        for (var e = -1, n = t[0].length, r = []; ++e < n; ) r[e] = 0;
        return r;
      }
      function Rc(t) {
        for (var e = 1, n = 0, r = t[0][1], i, o = t.length; e < o; ++e)
          (i = t[e][1]) > r && (n = e, r = i);
        return n;
      }
      function Lc(t) {
        return t.reduce(qc, 0);
      }
      function qc(t, e) {
        return t + e[1];
      }
      l.layout.histogram = function() {
        var t = !0, e = Number, n = Oc, r = Dc;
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
      function Dc(t, e) {
        return Mu(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function Mu(t, e) {
        for (var n = -1, r = +t[0], i = (t[1] - r) / e, o = []; ++n <= e; ) o[n] = i * n + r;
        return o;
      }
      function Oc(t) {
        return [l.min(t), l.max(t)];
      }
      l.layout.pack = function() {
        var t = l.layout.hierarchy().sort(Fc), e = 0, n = [1, 1], r;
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
        }, Jn(i, t);
      };
      function Fc(t, e) {
        return t.value - e.value;
      }
      function no(t, e) {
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
        function v(w) {
          n = Math.min(w.x - w.r, n), r = Math.max(w.x + w.r, r), i = Math.min(w.y - w.r, i), o = Math.max(w.y + w.r, o);
        }
        if (e.forEach(jc), u = e[0], u.x = -u.r, u.y = 0, v(u), p > 1 && (a = e[1], a.x = a.r, a.y = 0, v(a), p > 2))
          for (s = e[2], Eu(u, a, s), v(s), no(u, s), u._pack_prev = s, no(s, a), a = u._pack_next, c = 3; c < p; c++) {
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
            M ? (g < m || g == m && a.r < u.r ? xu(u, a = f) : xu(u = h, a), c--) : (no(u, s), a = s, v(s));
          }
        var y = (n + r) / 2, x = (i + o) / 2, _ = 0;
        for (c = 0; c < p; c++)
          s = e[c], s.x -= y, s.y -= x, _ = Math.max(_, s.r + Math.sqrt(s.x * s.x + s.y * s.y));
        t.r = _, e.forEach($c);
      }
      function jc(t) {
        t._pack_next = t._pack_prev = t;
      }
      function $c(t) {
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
          if (ke(M, u), M.parent.m = -M.z, Kn(M, a), r) Kn(v, c);
          else {
            var g = v, m = v, y = v;
            Kn(v, function(E) {
              E.x < g.x && (g = E), E.x > m.x && (m = E), E.depth > y.depth && (y = E);
            });
            var x = e(g, m) / 2 - g.x, _ = n[0] / (m.x + e(m, g) / 2 + x), w = n[1] / (y.depth || 1);
            Kn(v, function(E) {
              E.x = (E.x + x) * _, E.y = E.depth * w;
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
            Bc(f);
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
            for (var v = f, M = f, g = h, m = v.parent.children[0], y = v.m, x = M.m, _ = g.m, w = m.m, E; g = io(g), v = ro(v), g && v; )
              m = ro(m), M = io(M), M.a = f, E = g.z + _ - v.z - y + e(g._, v._), E > 0 && (Ic(Uc(g, f, p), f, E), y += E, x += E), _ += g.m, y += v.m, w += m.m, x += M.m;
            g && !io(M) && (M.t = g, M.m += _ - x), v && !ro(m) && (m.t = v, m.m += y - w, p = f);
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
        }, Jn(i, t);
      };
      function Au(t, e) {
        return t.parent == e.parent ? 1 : 2;
      }
      function ro(t) {
        var e = t.children;
        return e.length ? e[0] : t.t;
      }
      function io(t) {
        var e = t.children, n;
        return (n = e.length) ? e[n - 1] : t.t;
      }
      function Ic(t, e, n) {
        var r = n / (e.i - t.i);
        e.c -= r, e.s += n, t.c += r, e.z += n, e.m += n;
      }
      function Bc(t) {
        for (var e = 0, n = 0, r = t.children, i = r.length, o; --i >= 0; )
          o = r[i], o.z += e, o.m += e, e += o.s + (n += o.c);
      }
      function Uc(t, e, n) {
        return t.a.parent === e.parent ? t.a : n;
      }
      l.layout.cluster = function() {
        var t = l.layout.hierarchy().sort(null).value(null), e = Au, n = [1, 1], r = !1;
        function i(o, u) {
          var a = t.call(this, o, u), s = a[0], c, f = 0;
          ke(s, function(g) {
            var m = g.children;
            m && m.length ? (g.x = Hc(m), g.y = Vc(m)) : (g.x = c ? f += e(g, c) : 0, g.y = 0, c = g);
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
        }, Jn(i, t);
      };
      function Vc(t) {
        return 1 + l.max(t, function(e) {
          return e.y;
        });
      }
      function Hc(t) {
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
        var t = l.layout.hierarchy(), e = Math.round, n = [1, 1], r = null, i = oo, o = !1, u, a = "squarify", s = 0.5 * (1 + Math.sqrt(5));
        function c(g, m) {
          for (var y = -1, x = g.length, _, w; ++y < x; )
            w = (_ = g[y]).value * (m < 0 ? 0 : m), _.area = isNaN(w) || w <= 0 ? 0 : w;
        }
        function f(g) {
          var m = g.children;
          if (m && m.length) {
            var y = i(g), x = [], _ = m.slice(), w, E = 1 / 0, C, k = a === "slice" ? y.dx : a === "dice" ? y.dy : a === "slice-dice" ? g.depth & 1 ? y.dy : y.dx : Math.min(y.dx, y.dy), S;
            for (c(_, y.dx * y.dy / g.value), x.area = 0; (S = _.length) > 0; )
              x.push(w = _[S - 1]), x.area += w.area, a !== "squarify" || (C = p(x, k)) <= E ? (_.pop(), E = C) : (x.area -= x.pop().area, v(x, k, y, !1), k = Math.min(y.dx, y.dy), x.length = x.area = 0, E = 1 / 0);
            x.length && (v(x, k, y, !0), x.length = x.area = 0), m.forEach(f);
          }
        }
        function h(g) {
          var m = g.children;
          if (m && m.length) {
            var y = i(g), x = m.slice(), _, w = [];
            for (c(x, y.dx * y.dy / g.value), w.area = 0; _ = x.pop(); )
              w.push(_), w.area += _.area, _.z != null && (v(w, _.z ? y.dx : y.dy, y, !x.length), w.length = w.area = 0);
            m.forEach(h);
          }
        }
        function p(g, m) {
          for (var y = g.area, x, _ = 0, w = 1 / 0, E = -1, C = g.length; ++E < C; )
            (x = g[E].area) && (x < w && (w = x), x > _ && (_ = x));
          return y *= y, m *= m, y ? Math.max(m * _ * s / y, y / (m * w * s)) : 1 / 0;
        }
        function v(g, m, y, x) {
          var _ = -1, w = g.length, E = y.x, C = y.y, k = m ? e(g.area / m) : 0, S;
          if (m == y.dx) {
            for ((x || k > y.dy) && (k = y.dy); ++_ < w; )
              S = g[_], S.x = E, S.y = C, S.dy = k, E += S.dx = Math.min(y.x + y.dx - E, k ? e(S.area / k) : 0);
            S.z = !0, S.dx += y.x + y.dx - E, y.y += k, y.dy -= k;
          } else {
            for ((x || k > y.dx) && (k = y.dx); ++_ < w; )
              S = g[_], S.x = E, S.y = C, S.dx = k, C += S.dy = Math.min(y.y + y.dy - C, k ? e(S.area / k) : 0);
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
            var w = g.call(M, _, _.depth);
            return w == null ? oo(_) : Tu(_, typeof w == "number" ? [w, w, w, w] : w);
          }
          function y(_) {
            return Tu(_, g);
          }
          var x;
          return i = (r = g) == null ? oo : (x = typeof g) == "function" ? m : (x === "number" && (g = [g, g, g, g]), y), M;
        }, M.round = function(g) {
          return arguments.length ? (e = g ? Math.round : Number, M) : e != Number;
        }, M.sticky = function(g) {
          return arguments.length ? (o = g, u = null, M) : o;
        }, M.ratio = function(g) {
          return arguments.length ? (s = g, M) : s;
        }, M.mode = function(g) {
          return arguments.length ? (a = g + "", M) : a;
        }, Jn(M, t);
      };
      function oo(t) {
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
      function Ur(t) {
        return t.rangeExtent ? t.rangeExtent() : Tn(t.range());
      }
      function Gc(t, e, n, r) {
        var i = n(t[0], t[1]), o = r(e[0], e[1]);
        return function(u) {
          return o(i(u));
        };
      }
      function Vr(t, e) {
        var n = 0, r = t.length - 1, i = t[n], o = t[r], u;
        return o < i && (u = n, n = r, r = u, u = i, i = o, o = u), t[n] = e.floor(i), t[r] = e.ceil(o), t;
      }
      function Pu(t) {
        return t ? {
          floor: function(e) {
            return Math.floor(e / t) * t;
          },
          ceil: function(e) {
            return Math.ceil(e / t) * t;
          }
        } : Yc;
      }
      var Yc = {
        floor: Rt,
        ceil: Rt
      };
      function Xc(t, e, n, r) {
        var i = [], o = [], u = 0, a = Math.min(t.length, e.length) - 1;
        for (t[a] < t[0] && (t = t.slice().reverse(), e = e.slice().reverse()); ++u <= a; )
          i.push(n(t[u - 1], t[u])), o.push(r(e[u - 1], e[u]));
        return function(s) {
          var c = l.bisect(t, s, 1, a) - 1;
          return o[c](i[c](s));
        };
      }
      l.scale.linear = function() {
        return Ru([0, 1], [0, 1], on, !1);
      };
      function Ru(t, e, n, r) {
        var i, o;
        function u() {
          var s = Math.min(t.length, e.length) > 2 ? Xc : Gc, c = r ? pc : dc;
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
          return uo(t, s);
        }, a.tickFormat = function(s, c) {
          return so(t, s, c);
        }, a.nice = function(s) {
          return Lu(t, s), u();
        }, a.copy = function() {
          return Ru(t, e, n, r);
        }, u();
      }
      function ao(t, e) {
        return l.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function Lu(t, e) {
        return Vr(t, Pu(Pn(t, e)[2])), Vr(t, Pu(Pn(t, e)[2])), t;
      }
      function Pn(t, e) {
        e == null && (e = 10);
        var n = Tn(t), r = n[1] - n[0], i = Math.pow(10, Math.floor(Math.log(r / e) / Math.LN10)), o = e / r * i;
        return o <= 0.15 ? i *= 10 : o <= 0.35 ? i *= 5 : o <= 0.75 && (i *= 2), n[0] = Math.ceil(n[0] / i) * i, n[1] = Math.floor(n[1] / i) * i + i * 0.5, n[2] = i, n;
      }
      function uo(t, e) {
        return l.range.apply(l, Pn(t, e));
      }
      function so(t, e, n) {
        var r = Pn(t, e);
        if (n) {
          var i = la.exec(n);
          if (i.shift(), i[8] === "s") {
            var o = l.formatPrefix(Math.max(Q(r[0]), Q(r[1])));
            return i[7] || (i[7] = "." + Hr(o.scale(r[2]))), i[8] = "f", n = l.format(i.join("")), function(u) {
              return n(o.scale(u)) + o.symbol;
            };
          }
          i[7] || (i[7] = "." + Qc(i[8], r)), n = i.join("");
        } else
          n = ",." + Hr(r[2]) + "f";
        return l.format(n);
      }
      var Wc = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function Hr(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Qc(t, e) {
        var n = Hr(e[2]);
        return t in Wc ? Math.abs(n - Hr(Math.max(Q(e[0]), Q(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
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
          var a = Vr(r.map(i), n ? Math : Zc);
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
        }, ao(u, t);
      }
      var Du = l.format(".0e"), Zc = {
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
        var r = Gr(e), i = Gr(1 / e);
        function o(u) {
          return t(r(u));
        }
        return o.invert = function(u) {
          return i(t.invert(u));
        }, o.domain = function(u) {
          return arguments.length ? (t.domain((n = u.map(Number)).map(r)), o) : n;
        }, o.ticks = function(u) {
          return uo(n, u);
        }, o.tickFormat = function(u, a) {
          return so(n, u, a);
        }, o.nice = function(u) {
          return o.domain(Lu(n, u));
        }, o.exponent = function(u) {
          return arguments.length ? (r = Gr(e = u), i = Gr(1 / e), t.domain(n.map(r)), o) : e;
        }, o.copy = function() {
          return Ou(t.copy(), e, n);
        }, ao(o, t);
      }
      function Gr(t) {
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
          t = [], n = new wt();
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
        return l.scale.ordinal().range(Jc);
      }, l.scale.category20 = function() {
        return l.scale.ordinal().range(Kc);
      }, l.scale.category20b = function() {
        return l.scale.ordinal().range(tf);
      }, l.scale.category20c = function() {
        return l.scale.ordinal().range(ef);
      };
      var Jc = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(lr), Kc = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(lr), tf = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(lr), ef = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(lr);
      l.scale.quantile = function() {
        return ju([], []);
      };
      function ju(t, e) {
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
          return arguments.length ? (t = o.map(ct).filter(nt).sort(at), r()) : t;
        }, i.range = function(o) {
          return arguments.length ? (e = o, r()) : e;
        }, i.quantiles = function() {
          return n;
        }, i.invertExtent = function(o) {
          return o = e.indexOf(o), o < 0 ? [NaN, NaN] : [o > 0 ? n[o - 1] : t[0], o < n.length ? n[o] : t[t.length - 1]];
        }, i.copy = function() {
          return ju(t, e);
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
        return Iu([0.5], [0, 1]);
      };
      function Iu(t, e) {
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
          return Iu(t, e);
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
          return uo(t, n);
        }, e.tickFormat = function(n, r) {
          return so(t, n, r);
        }, e.copy = function() {
          return Bu(t);
        }, e;
      }
      l.svg = {};
      function nf() {
        return 0;
      }
      l.svg.arc = function() {
        var t = rf, e = of, n = nf, r = Yr, i = Uu, o = Vu, u = af;
        function a() {
          var c = Math.max(0, +t.apply(this, arguments)), f = Math.max(0, +e.apply(this, arguments)), h = i.apply(this, arguments) - qt, p = o.apply(this, arguments) - qt, v = Math.abs(p - h), M = h > p ? 0 : 1;
          if (f < c && (g = f, f = c, c = g), v >= $s) return s(f, M) + (c ? s(c, 1 - M) : "") + "Z";
          var g, m, y, x, _ = 0, w = 0, E, C, k, S, P, L, V, O, F = [];
          if ((x = (+u.apply(this, arguments) || 0) / 2) && (y = r === Yr ? Math.sqrt(c * c + f * f) : +r.apply(this, arguments), M || (w *= -1), f && (w = $e(y / f * Math.sin(x))), c && (_ = $e(y / c * Math.sin(x)))), f) {
            E = f * Math.cos(h + w), C = f * Math.sin(h + w), k = f * Math.cos(p - w), S = f * Math.sin(p - w);
            var z = Math.abs(p - h - 2 * w) <= dt ? 0 : 1;
            if (w && Xr(E, C, k, S) === M ^ z) {
              var R = (h + p) / 2;
              E = f * Math.cos(R), C = f * Math.sin(R), k = S = null;
            }
          } else
            E = C = 0;
          if (c) {
            P = c * Math.cos(p - _), L = c * Math.sin(p - _), V = c * Math.cos(h + _), O = c * Math.sin(h + _);
            var D = Math.abs(h - p + 2 * _) <= dt ? 0 : 1;
            if (_ && Xr(P, L, V, O) === 1 - M ^ D) {
              var N = (h + p) / 2;
              P = c * Math.cos(N), L = c * Math.sin(N), V = O = null;
            }
          } else
            P = L = 0;
          if (v > G && (g = Math.min(Math.abs(f - c) / 2, +n.apply(this, arguments))) > 1e-3) {
            m = c < f ^ M ? 0 : 1;
            var q = g, Z = g;
            if (v < dt) {
              var ut = V == null ? [P, L] : k == null ? [E, C] : Gi([E, C], [V, O], [k, S], [P, L]), pt = E - ut[0], kt = C - ut[1], Nt = k - ut[0], Yt = S - ut[1], Kt = 1 / Math.sin(Math.acos((pt * Nt + kt * Yt) / (Math.sqrt(pt * pt + kt * kt) * Math.sqrt(Nt * Nt + Yt * Yt))) / 2), Xt = Math.sqrt(ut[0] * ut[0] + ut[1] * ut[1]);
              Z = Math.min(g, (c - Xt) / (Kt - 1)), q = Math.min(g, (f - Xt) / (Kt + 1));
            }
            if (k != null) {
              var re = Wr(V == null ? [P, L] : [V, O], [E, C], f, q, M), Vt = Wr([k, S], [P, L], f, q, M);
              g === q ? F.push("M", re[0], "A", q, ",", q, " 0 0,", m, " ", re[1], "A", f, ",", f, " 0 ", 1 - M ^ Xr(re[1][0], re[1][1], Vt[1][0], Vt[1][1]), ",", M, " ", Vt[1], "A", q, ",", q, " 0 0,", m, " ", Vt[0]) : F.push("M", re[0], "A", q, ",", q, " 0 1,", m, " ", Vt[0]);
            } else
              F.push("M", E, ",", C);
            if (V != null) {
              var ie = Wr([E, C], [V, O], c, -Z, M), sn = Wr([P, L], k == null ? [E, C] : [k, S], c, -Z, M);
              g === Z ? F.push("L", sn[0], "A", Z, ",", Z, " 0 0,", m, " ", sn[1], "A", c, ",", c, " 0 ", M ^ Xr(sn[1][0], sn[1][1], ie[1][0], ie[1][1]), ",", 1 - M, " ", ie[1], "A", Z, ",", Z, " 0 0,", m, " ", ie[0]) : F.push("L", sn[0], "A", Z, ",", Z, " 0 0,", m, " ", ie[0]);
            } else
              F.push("L", P, ",", L);
          } else
            F.push("M", E, ",", C), k != null && F.push("A", f, ",", f, " 0 ", z, ",", M, " ", k, ",", S), F.push("L", P, ",", L), V != null && F.push("A", c, ",", c, " 0 ", D, ",", 1 - M, " ", V, ",", O);
          return F.push("Z"), F.join("");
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
          return arguments.length ? (r = c == Yr ? Yr : zt(c), a) : r;
        }, a.startAngle = function(c) {
          return arguments.length ? (i = zt(c), a) : i;
        }, a.endAngle = function(c) {
          return arguments.length ? (o = zt(c), a) : o;
        }, a.padAngle = function(c) {
          return arguments.length ? (u = zt(c), a) : u;
        }, a.centroid = function() {
          var c = (+t.apply(this, arguments) + +e.apply(this, arguments)) / 2, f = (+i.apply(this, arguments) + +o.apply(this, arguments)) / 2 - qt;
          return [Math.cos(f) * c, Math.sin(f) * c];
        }, a;
      };
      var Yr = "auto";
      function rf(t) {
        return t.innerRadius;
      }
      function of(t) {
        return t.outerRadius;
      }
      function Uu(t) {
        return t.startAngle;
      }
      function Vu(t) {
        return t.endAngle;
      }
      function af(t) {
        return t && t.padAngle;
      }
      function Xr(t, e, n, r) {
        return (t - n) * e - (e - r) * t > 0 ? 0 : 1;
      }
      function Wr(t, e, n, r, i) {
        var o = t[0] - e[0], u = t[1] - e[1], a = (i ? r : -r) / Math.sqrt(o * o + u * u), s = a * u, c = -a * o, f = t[0] + s, h = t[1] + c, p = e[0] + s, v = e[1] + c, M = (f + p) / 2, g = (h + v) / 2, m = p - f, y = v - h, x = m * m + y * y, _ = n - r, w = f * v - p * h, E = (y < 0 ? -1 : 1) * Math.sqrt(Math.max(0, _ * _ * x - w * w)), C = (w * y - m * E) / x, k = (-w * m - y * E) / x, S = (w * y + m * E) / x, P = (-w * m + y * E) / x, L = C - M, V = k - g, O = S - M, F = P - g;
        return L * L + V * V > O * O + F * F && (C = S, k = P), [[C - s, k - c], [C * n / _, k * n / _]];
      }
      function Hu(t) {
        var e = kn, n = Gn, r = Un, i = ye, o = i.key, u = 0.7;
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
          return arguments.length ? (typeof s == "function" ? o = i = s : o = (i = lo.get(s) || ye).key, a) : o;
        }, a.tension = function(s) {
          return arguments.length ? (u = s, a) : u;
        }, a;
      }
      l.svg.line = function() {
        return Hu(Rt);
      };
      var lo = l.map({
        linear: ye,
        "linear-closed": Gu,
        step: uf,
        "step-before": co,
        "step-after": fo,
        basis: Yu,
        "basis-open": ff,
        "basis-closed": hf,
        bundle: df,
        cardinal: cf,
        "cardinal-open": sf,
        "cardinal-closed": lf,
        monotone: mf
      });
      lo.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function ye(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function Gu(t) {
        return t.join("L") + "Z";
      }
      function uf(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r[0] + (r = t[e])[0]) / 2, "V", r[1]);
        return n > 1 && i.push("H", r[0]), i.join("");
      }
      function co(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("V", (r = t[e])[1], "H", r[0]);
        return i.join("");
      }
      function fo(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r = t[e])[0], "V", r[1]);
        return i.join("");
      }
      function sf(t, e) {
        return t.length < 4 ? ye(t) : t[1] + Qr(t.slice(1, -1), ho(t, e));
      }
      function lf(t, e) {
        return t.length < 3 ? Gu(t) : t[0] + Qr((t.push(t[0]), t), ho([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function cf(t, e) {
        return t.length < 3 ? ye(t) : t[0] + Qr(t, ho(t, e));
      }
      function Qr(t, e) {
        if (e.length < 1 || t.length != e.length && t.length != e.length + 2)
          return ye(t);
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
      function ho(t, e) {
        for (var n = [], r = (1 - e) / 2, i, o = t[0], u = t[1], a = 1, s = t.length; ++a < s; )
          i = o, o = u, u = t[a], n.push([r * (u[0] - i[0]), r * (u[1] - i[1])]);
        return n;
      }
      function Yu(t) {
        if (t.length < 3) return ye(t);
        var e = 1, n = t.length, r = t[0], i = r[0], o = r[1], u = [i, i, i, (r = t[1])[0]], a = [o, o, o, r[1]], s = [i, ",", o, "L", le(Ge, u), ",", le(Ge, a)];
        for (t.push(t[n - 1]); ++e <= n; )
          r = t[e], u.shift(), u.push(r[0]), a.shift(), a.push(r[1]), po(s, u, a);
        return t.pop(), s.push("L", r), s.join("");
      }
      function ff(t) {
        if (t.length < 4) return ye(t);
        for (var e = [], n = -1, r = t.length, i, o = [0], u = [0]; ++n < 3; )
          i = t[n], o.push(i[0]), u.push(i[1]);
        for (e.push(le(Ge, o) + "," + le(Ge, u)), --n; ++n < r; )
          i = t[n], o.shift(), o.push(i[0]), u.shift(), u.push(i[1]), po(e, o, u);
        return e.join("");
      }
      function hf(t) {
        for (var e, n = -1, r = t.length, i = r + 4, o, u = [], a = []; ++n < 4; )
          o = t[n % r], u.push(o[0]), a.push(o[1]);
        for (e = [le(Ge, u), ",", le(Ge, a)], --n; ++n < i; )
          o = t[n % r], u.shift(), u.push(o[0]), a.shift(), a.push(o[1]), po(e, u, a);
        return e.join("");
      }
      function df(t, e) {
        var n = t.length - 1;
        if (n)
          for (var r = t[0][0], i = t[0][1], o = t[n][0] - r, u = t[n][1] - i, a = -1, s, c; ++a <= n; )
            s = t[a], c = a / n, s[0] = e * s[0] + (1 - e) * (r + c * o), s[1] = e * s[1] + (1 - e) * (i + c * u);
        return Yu(t);
      }
      function le(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var Xu = [0, 2 / 3, 1 / 3, 0], Wu = [0, 1 / 3, 2 / 3, 0], Ge = [0, 1 / 6, 2 / 3, 1 / 6];
      function po(t, e, n) {
        t.push("C", le(Xu, e), ",", le(Xu, n), ",", le(Wu, e), ",", le(Wu, n), ",", le(Ge, e), ",", le(Ge, n));
      }
      function go(t, e) {
        return (e[1] - t[1]) / (e[0] - t[0]);
      }
      function pf(t) {
        for (var e = 0, n = t.length - 1, r = [], i = t[0], o = t[1], u = r[0] = go(i, o); ++e < n; )
          r[e] = (u + (u = go(i = o, o = t[e + 1]))) / 2;
        return r[e] = u, r;
      }
      function gf(t) {
        for (var e = [], n, r, i, o, u = pf(t), a = -1, s = t.length - 1; ++a < s; )
          n = go(t[a], t[a + 1]), Q(n) < G ? u[a] = u[a + 1] = 0 : (r = u[a] / n, i = u[a + 1] / n, o = r * r + i * i, o > 9 && (o = n * 3 / Math.sqrt(o), u[a] = o * r, u[a + 1] = o * i));
        for (a = -1; ++a <= s; )
          o = (t[Math.min(s, a + 1)][0] - t[Math.max(0, a - 1)][0]) / (6 * (1 + u[a] * u[a])), e.push([o || 0, u[a] * o || 0]);
        return e;
      }
      function mf(t) {
        return t.length < 3 ? ye(t) : t[0] + Qr(t, gf(t));
      }
      l.svg.line.radial = function() {
        var t = Hu(Qu);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function Qu(t) {
        for (var e, n = -1, r = t.length, i, o; ++n < r; )
          e = t[n], i = e[0], o = e[1] - qt, e[0] = i * Math.cos(o), e[1] = i * Math.sin(o);
        return t;
      }
      function Zu(t) {
        var e = kn, n = kn, r = 0, i = Gn, o = Un, u = ye, a = u.key, s = u, c = "L", f = 0.7;
        function h(p) {
          var v = [], M = [], g = [], m = -1, y = p.length, x, _ = zt(e), w = zt(r), E = e === n ? function() {
            return k;
          } : zt(n), C = r === i ? function() {
            return S;
          } : zt(i), k, S;
          function P() {
            v.push("M", u(t(g), f), c, s(t(M.reverse()), f), "Z");
          }
          for (; ++m < y; )
            o.call(this, x = p[m], m) ? (M.push([k = +_.call(this, x, m), S = +w.call(this, x, m)]), g.push([+E.call(this, x, m), +C.call(this, x, m)])) : M.length && (P(), M = [], g = []);
          return M.length && P(), v.length ? v.join("") : null;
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
          return arguments.length ? (typeof p == "function" ? a = u = p : a = (u = lo.get(p) || ye).key, s = u.reverse || u, c = u.closed ? "M" : "L", h) : a;
        }, h.tension = function(p) {
          return arguments.length ? (f = p, h) : f;
        }, h;
      }
      co.reverse = fo, fo.reverse = co, l.svg.area = function() {
        return Zu(Rt);
      }, l.svg.area.radial = function() {
        var t = Zu(Qu);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, l.svg.chord = function() {
        var t = Ii, e = Bi, n = vf, r = Uu, i = Vu;
        function o(f, h) {
          var p = u(this, t, f, h), v = u(this, e, f, h);
          return "M" + p.p0 + s(p.r, p.p1, p.a1 - p.a0) + (a(p, v) ? c(p.r, p.p1, p.r, p.p0) : c(p.r, p.p1, v.r, v.p0) + s(v.r, v.p1, v.a1 - v.a0) + c(v.r, v.p1, p.r, p.p0)) + "Z";
        }
        function u(f, h, p, v) {
          var M = h.call(f, p, v), g = n.call(f, M, v), m = r.call(f, M, v) - qt, y = i.call(f, M, v) - qt;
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
      function vf(t) {
        return t.radius;
      }
      l.svg.diagonal = function() {
        var t = Ii, e = Bi, n = Ju;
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
          return arguments.length ? n(yf(e = r)) : e;
        }, t;
      };
      function yf(t) {
        return function() {
          var e = t.apply(this, arguments), n = e[0], r = e[1] - qt;
          return [n * Math.cos(r), n * Math.sin(r)];
        };
      }
      l.svg.symbol = function() {
        var t = wf, e = _f;
        function n(r, i) {
          return (ts.get(t.call(this, r, i)) || Ku)(e.call(this, r, i));
        }
        return n.type = function(r) {
          return arguments.length ? (t = zt(r), n) : t;
        }, n.size = function(r) {
          return arguments.length ? (e = zt(r), n) : e;
        }, n;
      };
      function _f() {
        return 64;
      }
      function wf() {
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
          var e = Math.sqrt(t / Zr), n = e * Zr / 2;
          return "M0," + n + "L" + e + "," + -n + " " + -e + "," + -n + "Z";
        },
        "triangle-up": function(t) {
          var e = Math.sqrt(t / Zr), n = e * Zr / 2;
          return "M0," + -n + "L" + e + "," + n + " " + -e + "," + n + "Z";
        }
      });
      l.svg.symbolTypes = ts.keys();
      var Zr = Math.sqrt(3), es = Math.tan(30 * ht);
      bt.transition = function(t) {
        for (var e = an || ++rs, n = vo(t), r = [], i, o, u = Kr || {
          time: Date.now(),
          ease: Ql,
          delay: 0,
          duration: 250
        }, a = -1, s = this.length; ++a < s; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, h = c.length; ++f < h; )
            (o = c[f]) && ti(o, f, n, e, u), i.push(o);
        }
        return tr(r, n, e);
      }, bt.interrupt = function(t) {
        return this.each(t == null ? Jr : ns(vo(t)));
      };
      var Jr = ns(vo());
      function ns(t) {
        return function() {
          var e, n, r;
          (e = this[t]) && (r = e[n = e.active]) && (r.timer.c = null, r.timer.t = NaN, --e.count ? delete e[n] : delete this[t], e.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
        };
      }
      function tr(t, e, n) {
        return mn(t, Ft), t.namespace = e, t.id = n, t;
      }
      var Ft = [], rs = 0, an, Kr;
      Ft.call = bt.call, Ft.empty = bt.empty, Ft.node = bt.node, Ft.size = bt.size, l.transition = function(t, e) {
        return t && t.transition ? an ? t.transition(e) : t : l.selection().transition(t);
      }, l.transition.prototype = Ft, Ft.select = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, u;
        t = yn(t);
        for (var a = -1, s = this.length; ++a < s; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, h = c.length; ++f < h; )
            (u = c[f]) && (o = t.call(u, u.__data__, f, a)) ? ("__data__" in u && (o.__data__ = u.__data__), ti(o, f, n, e, u[n][e]), i.push(o)) : i.push(null);
        }
        return tr(r, n, e);
      }, Ft.selectAll = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, u, a, s;
        t = ir(t);
        for (var c = -1, f = this.length; ++c < f; )
          for (var h = this[c], p = -1, v = h.length; ++p < v; )
            if (u = h[p]) {
              s = u[n][e], o = t.call(u, u.__data__, p, c), r.push(i = []);
              for (var M = -1, g = o.length; ++M < g; )
                (a = o[M]) && ti(a, M, n, e, s), i.push(a);
            }
        return tr(r, n, e);
      }, Ft.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = jn(t));
        for (var o = 0, u = this.length; o < u; o++) {
          e.push(n = []);
          for (var r = this[o], a = 0, s = r.length; a < s; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return tr(e, this.namespace, this.id);
      }, Ft.tween = function(t, e) {
        var n = this.id, r = this.namespace;
        return arguments.length < 2 ? this.node()[r][n].tween.get(t) : Ne(this, e == null ? function(i) {
          i[r][n].tween.remove(t);
        } : function(i) {
          i[r][n].tween.set(t, e);
        });
      };
      function mo(t, e, n, r) {
        var i = t.id, o = t.namespace;
        return Ne(t, typeof n == "function" ? function(u, a, s) {
          u[o][i].tween.set(e, r(n.call(u, u.__data__, a, s)));
        } : (n = r(n), function(u) {
          u[o][i].tween.set(e, n);
        }));
      }
      Ft.attr = function(t, e) {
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
        return mo(this, "attr." + t, e, r.local ? a : u);
      }, Ft.attrTween = function(t, e) {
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
      }, Ft.style = function(t, e, n) {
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
            var a = $(this).getComputedStyle(this, null).getPropertyValue(t), s;
            return a !== u && (s = on(a, u), function(c) {
              this.style.setProperty(t, s(c), n);
            });
          });
        }
        return mo(this, "style." + t, e, o);
      }, Ft.styleTween = function(t, e, n) {
        arguments.length < 3 && (n = "");
        function r(i, o) {
          var u = e.call(this, i, o, $(this).getComputedStyle(this, null).getPropertyValue(t));
          return u && function(a) {
            this.style.setProperty(t, u(a), n);
          };
        }
        return this.tween("style." + t, r);
      }, Ft.text = function(t) {
        return mo(this, "text", t, bf);
      };
      function bf(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      Ft.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var e;
          this[t].count < 2 && (e = this.parentNode) && e.removeChild(this);
        });
      }, Ft.ease = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].ease : (typeof t != "function" && (t = l.ease.apply(l, arguments)), Ne(this, function(r) {
          r[n][e].ease = t;
        }));
      }, Ft.delay = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].delay : Ne(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].delay = +t.call(r, r.__data__, i, o);
        } : (t = +t, function(r) {
          r[n][e].delay = t;
        }));
      }, Ft.duration = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].duration : Ne(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].duration = Math.max(1, t.call(r, r.__data__, i, o));
        } : (t = Math.max(1, t), function(r) {
          r[n][e].duration = t;
        }));
      }, Ft.each = function(t, e) {
        var n = this.id, r = this.namespace;
        if (arguments.length < 2) {
          var i = Kr, o = an;
          try {
            an = n, Ne(this, function(u, a, s) {
              Kr = u[r][n], t.call(u, u.__data__, a, s);
            });
          } finally {
            Kr = i, an = o;
          }
        } else
          Ne(this, function(u) {
            var a = u[r][n];
            (a.event || (a.event = l.dispatch("start", "end", "interrupt"))).on(t, e);
          });
        return this;
      }, Ft.transition = function() {
        for (var t = this.id, e = ++rs, n = this.namespace, r = [], i, o, u, a, s = 0, c = this.length; s < c; s++) {
          r.push(i = []);
          for (var o = this[s], f = 0, h = o.length; f < h; f++)
            (u = o[f]) && (a = u[n][t], ti(u, f, n, e, {
              time: a.time,
              ease: a.ease,
              delay: a.delay + a.duration,
              duration: a.duration
            })), i.push(u);
        }
        return tr(r, n, e);
      };
      function vo(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function ti(t, e, n, r, i) {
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
          s.c = M, vr(function() {
            return s.c && M(g || 1) && (s.c = null, s.t = NaN), 1;
          }, 0, a), o.active = r, u.event && u.event.start.call(t, t.__data__, e), h = [], u.tween.forEach(function(w, E) {
            (E = E.call(t, t.__data__, e)) && h.push(E);
          }), f = u.ease, c = u.duration;
        }
        function M(g) {
          for (var m = g / c, y = f(m), x = h.length; x > 0; )
            h[--x].call(t, y);
          if (m >= 1)
            return u.event && u.event.end.call(t, t.__data__, e), --o.count ? delete o[r] : delete t[n], 1;
        }
        u || (a = i.time, s = vr(p, 0, a), u = o[r] = {
          tween: new wt(),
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
            var f = l.select(this), h = this.__chart__ || t, p = this.__chart__ = t.copy(), v = u ?? (p.ticks ? p.ticks.apply(p, o) : p.domain()), M = a ?? (p.tickFormat ? p.tickFormat.apply(p, o) : Rt), g = f.selectAll(".tick").data(v, p), m = g.enter().insert("g", ".domain").attr("class", "tick").style("opacity", G), y = l.transition(g.exit()).style("opacity", G).remove(), x = l.transition(g.order()).style("opacity", 1), _ = Math.max(n, 0) + i, w, E = Ur(p), C = f.selectAll(".domain").data([0]), k = (C.enter().append("path").attr("class", "domain"), l.transition(C));
            m.append("line"), m.append("text");
            var S = m.select("line"), P = x.select("line"), L = g.select("text").text(M), V = m.select("text"), O = x.select("text"), F = e === "top" || e === "left" ? -1 : 1, z, R, D, N;
            if (e === "bottom" || e === "top" ? (w = xf, z = "x", D = "y", R = "x2", N = "y2", L.attr("dy", F < 0 ? "0em" : ".71em").style("text-anchor", "middle"), k.attr("d", "M" + E[0] + "," + F * r + "V0H" + E[1] + "V" + F * r)) : (w = Sf, z = "y", D = "x", R = "y2", N = "x2", L.attr("dy", ".32em").style("text-anchor", F < 0 ? "end" : "start"), k.attr("d", "M" + F * r + "," + E[0] + "H0V" + E[1] + "H" + F * r)), S.attr(N, F * n), V.attr(D, F * _), P.attr(R, 0).attr(N, F * n), O.attr(z, 0).attr(D, F * _), p.rangeBand) {
              var q = p, Z = q.rangeBand() / 2;
              h = p = function(ut) {
                return q(ut) + Z;
              };
            } else h.rangeBand ? h = p : y.call(w, p, h);
            m.call(w, h, p), x.call(w, p, p);
          });
        }
        return s.scale = function(c) {
          return arguments.length ? (t = c, s) : t;
        }, s.orient = function(c) {
          return arguments.length ? (e = c in Mf ? c + "" : is, s) : e;
        }, s.ticks = function() {
          return arguments.length ? (o = A(arguments), s) : o;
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
      var is = "bottom", Mf = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function xf(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(" + (isFinite(i) ? i : n(r)) + ",0)";
        });
      }
      function Sf(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(0," + (isFinite(i) ? i : n(r)) + ")";
        });
      }
      l.svg.brush = function() {
        var t = Ee(f, "brushstart", "brush", "brushend"), e = null, n = null, r = [0, 0], i = [0, 0], o, u, a = !0, s = !0, c = yo[0];
        function f(g) {
          g.each(function() {
            var m = l.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", M).on("touchstart.brush", M), y = m.selectAll(".background").data([0]);
            y.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), m.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var x = m.selectAll(".resize").data(c, Rt);
            x.exit().remove(), x.enter().append("g").attr("class", function(C) {
              return "resize " + C;
            }).style("cursor", function(C) {
              return kf[C];
            }).append("rect").attr("x", function(C) {
              return /[ew]$/.test(C) ? -3 : null;
            }).attr("y", function(C) {
              return /^[ns]/.test(C) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), x.style("display", f.empty() ? "none" : null);
            var _ = l.transition(m), w = l.transition(y), E;
            e && (E = Ur(e), w.attr("x", E[0]).attr("width", E[1] - E[0]), p(_)), n && (E = Ur(n), w.attr("y", E[0]).attr("height", E[1] - E[0]), v(_)), h(_);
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
              var _ = Br(r, y.x), w = Br(i, y.y);
              return o = u = null, function(E) {
                r = y.x = _(E), i = y.y = w(E), m({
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
          var g = this, m = l.select(l.event.target), y = t.of(g, arguments), x = l.select(g), _ = m.datum(), w = !/^(n|s)$/.test(_) && e, E = !/^(e|w)$/.test(_) && n, C = m.classed("extent"), k = or(g), S, P = l.mouse(g), L, V = l.select($(g)).on("keydown.brush", z).on("keyup.brush", R);
          if (l.event.changedTouches ? V.on("touchmove.brush", D).on("touchend.brush", q) : V.on("mousemove.brush", D).on("mouseup.brush", q), x.interrupt().selectAll("*").interrupt(), C)
            P[0] = r[0] - P[0], P[1] = i[0] - P[1];
          else if (_) {
            var O = +/w$/.test(_), F = +/^n/.test(_);
            L = [r[1 - O] - P[0], i[1 - F] - P[1]], P[0] = r[O], P[1] = i[F];
          } else l.event.altKey && (S = P.slice());
          x.style("pointer-events", "none").selectAll(".resize").style("display", null), l.select("body").style("cursor", m.style("cursor")), y({
            type: "brushstart"
          }), D();
          function z() {
            l.event.keyCode == 32 && (C || (S = null, P[0] -= r[1], P[1] -= i[1], C = 2), $t());
          }
          function R() {
            l.event.keyCode == 32 && C == 2 && (P[0] += r[1], P[1] += i[1], C = 0, $t());
          }
          function D() {
            var Z = l.mouse(g), ut = !1;
            L && (Z[0] += L[0], Z[1] += L[1]), C || (l.event.altKey ? (S || (S = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), P[0] = r[+(Z[0] < S[0])], P[1] = i[+(Z[1] < S[1])]) : S = null), w && N(Z, e, 0) && (p(x), ut = !0), E && N(Z, n, 1) && (v(x), ut = !0), ut && (h(x), y({
              type: "brush",
              mode: C ? "move" : "resize"
            }));
          }
          function N(Z, ut, pt) {
            var kt = Ur(ut), Nt = kt[0], Yt = kt[1], Kt = P[pt], Xt = pt ? i : r, re = Xt[1] - Xt[0], Vt, ie;
            if (C && (Nt -= Kt, Yt -= re + Kt), Vt = (pt ? s : a) ? Math.max(Nt, Math.min(Yt, Z[pt])) : Z[pt], C ? ie = (Vt += Kt) + re : (S && (Kt = Math.max(Nt, Math.min(Yt, 2 * S[pt] - Vt))), Kt < Vt ? (ie = Vt, Vt = Kt) : ie = Kt), Xt[0] != Vt || Xt[1] != ie)
              return pt ? u = null : o = null, Xt[0] = Vt, Xt[1] = ie, !0;
          }
          function q() {
            D(), x.style("pointer-events", "all").selectAll(".resize").style("display", f.empty() ? "none" : null), l.select("body").style("cursor", null), V.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), k(), y({
              type: "brushend"
            });
          }
        }
        return f.x = function(g) {
          return arguments.length ? (e = g, c = yo[!e << 1 | !n], f) : e;
        }, f.y = function(g) {
          return arguments.length ? (n = g, c = yo[!e << 1 | !n], f) : n;
        }, f.clamp = function(g) {
          return arguments.length ? (e && n ? (a = !!g[0], s = !!g[1]) : e ? a = !!g : n && (s = !!g), f) : e && n ? [a, s] : e ? a : n ? s : null;
        }, f.extent = function(g) {
          var m, y, x, _, w;
          return arguments.length ? (e && (m = g[0], y = g[1], n && (m = m[0], y = y[0]), o = [m, y], e.invert && (m = e(m), y = e(y)), y < m && (w = m, m = y, y = w), (m != r[0] || y != r[1]) && (r = [m, y])), n && (x = g[0], _ = g[1], e && (x = x[1], _ = _[1]), u = [x, _], n.invert && (x = n(x), _ = n(_)), _ < x && (w = x, x = _, _ = w), (x != i[0] || _ != i[1]) && (i = [x, _])), f) : (e && (o ? (m = o[0], y = o[1]) : (m = r[0], y = r[1], e.invert && (m = e.invert(m), y = e.invert(y)), y < m && (w = m, m = y, y = w))), n && (u ? (x = u[0], _ = u[1]) : (x = i[0], _ = i[1], n.invert && (x = n.invert(x), _ = n.invert(_)), _ < x && (w = x, x = _, _ = w))), e && n ? [[m, x], [y, _]] : e ? [m, y] : n && [x, _]);
        }, f.clear = function() {
          return f.empty() || (r = [0, 0], i = [0, 0], o = u = null), f;
        }, f.empty = function() {
          return !!e && r[0] == r[1] || !!n && i[0] == i[1];
        }, l.rebind(f, t, "on");
      };
      var kf = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, yo = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], _o = J.format = pa.timeFormat, os = _o.utc, as = os("%Y-%m-%dT%H:%M:%S.%LZ");
      _o.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? wo : as;
      function wo(t) {
        return t.toISOString();
      }
      wo.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, wo.toString = as.toString, J.second = Ze(function(t) {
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
      function bo(t, e, n) {
        function r(o) {
          return t(o);
        }
        r.invert = function(o) {
          return un(t.invert(o));
        }, r.domain = function(o) {
          return arguments.length ? (t.domain(o), r) : t.domain().map(un);
        };
        function i(o, u) {
          var a = o[1] - o[0], s = a / u, c = l.bisect(ei, s);
          return c == ei.length ? [e.year, Pn(o.map(function(f) {
            return f / 31536e6;
          }), u)[2]] : c ? e[s / ei[c - 1] < ei[c] / s ? c - 1 : c] : [Ef, Pn(o, u)[2]];
        }
        return r.nice = function(o, u) {
          var a = r.domain(), s = Tn(a), c = o == null ? i(s, 10) : typeof o == "number" && i(s, o);
          c && (o = c[0], u = c[1]);
          function f(h) {
            return !isNaN(h) && !o.range(h, un(+h + 1), u).length;
          }
          return r.domain(Vr(a, u > 1 ? {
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
          return bo(t.copy(), e, n);
        }, ao(r, t);
      }
      function un(t) {
        return new Date(t);
      }
      var ei = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], Mo = [[J.second, 1], [J.second, 5], [J.second, 15], [J.second, 30], [J.minute, 1], [J.minute, 5], [J.minute, 15], [J.minute, 30], [J.hour, 1], [J.hour, 3], [J.hour, 6], [J.hour, 12], [J.day, 1], [J.day, 2], [J.week, 1], [J.month, 1], [J.month, 3], [J.year, 1]], Cf = _o.multi([[".%L", function(t) {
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
      }], ["%Y", Un]]), Ef = {
        range: function(t, e, n) {
          return l.range(Math.ceil(t / n) * n, +e, n).map(un);
        },
        floor: Rt,
        ceil: Rt
      };
      Mo.year = J.year, J.scale = function() {
        return bo(l.scale.linear(), Mo, Cf);
      };
      var us = Mo.map(function(t) {
        return [t[0].utc, t[1]];
      }), Af = os.multi([[".%L", function(t) {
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
      }], ["%Y", Un]]);
      us.year = J.year.utc, J.scale.utc = function() {
        return bo(l.scale.linear(), us, Af);
      }, l.text = Ai(function(t) {
        return t.responseText;
      }), l.json = function(t, e) {
        return hr(t, "application/json", zf, e);
      };
      function zf(t) {
        return JSON.parse(t.responseText);
      }
      l.html = function(t, e) {
        return hr(t, "text/html", Nf, e);
      };
      function Nf(t) {
        var e = T.createRange();
        return e.selectNode(T.body), e.createContextualFragment(t.responseText);
      }
      l.xml = Ai(function(t) {
        return t.responseXML;
      }), d.exports ? d.exports = l : this.d3 = l;
    }).call(globalThis);
  })(xo)), xo.exports;
}
var Xf = Yf();
const se = /* @__PURE__ */ Gf(Xf);
let Oo = { timebuckets: [], formatNumber: (d) => d };
function zo({ timebuckets: d = [], formatNumber: l = null } = {}) {
  Oo = {
    timebuckets: d,
    formatNumber: typeof l == "function" ? l : (b) => b
  };
}
function vs() {
  return typeof window < "u" ? window.jQuery : null;
}
const hn = {
  header(d, l) {
    const b = vs();
    if (!b) return;
    const A = b("#grid_graph");
    A.html("");
    const T = l.range(), B = l.rangeBand(), $ = se.select(A.get(0)).append("svg");
    $.attr("height", "15px"), $.attr("width", Math.max(A.width(), 0));
    const I = Oo.timebuckets;
    let U = 0;
    for (const X in I) {
      const it = d + T[X] + B / 2;
      if (U <= it) {
        const Y = $.append("text").attr(
          "class",
          I[X].history ? "svgheaderhistory" : "svgheadertext"
        ).attr("x", it).attr("y", "12").attr("data-bucket", X).text(I[X].name).on("mouseenter", function() {
          const at = parseInt(b(this).attr("data-bucket")), ct = "&nbsp;" + I[at].startdate + " - " + I[at].enddate + "&nbsp;";
          hn.showTooltip(
            ct.replaceAll(" 00:00:00", ""),
            se.event
          );
        }).on("mouseleave", function() {
          hn.hideTooltip(se.event);
        }).on("mousemove", function() {
          hn.moveTooltip(se.event);
        });
        U = it + Y.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(d, l) {
    let b = se.select("#tooltip");
    b.empty() && (b = se.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), b.html("" + d).style("display", "block"), hn.moveTooltip(l);
  },
  hideTooltip(d) {
    se.select("#tooltip").style("display", "none");
    const l = d || se.event;
    if (l && typeof l.stopPropagation == "function")
      try {
        l.stopPropagation();
      } catch {
      }
  },
  moveTooltip(d) {
    const l = vs();
    if (!l) return;
    const b = d || se.event || (typeof window < "u" ? window.event : null);
    if (!b) return;
    const A = b.pageX != null ? b.pageX : 0, T = b.pageY != null ? b.pageY : 0;
    let B = A + 5, $ = T - 28;
    const I = l(window).width() - l("#tooltip").width() - 20, U = l(window).height() - l("#tooltip").height() - 20;
    if (B > I && (B = I, $ = T + 5), $ > U && ($ = T - l("#tooltip").height() - 25), se.select("#tooltip").style("left", B + "px").style("top", $ + "px"), typeof b.stopPropagation == "function")
      try {
        b.stopPropagation();
      } catch {
      }
  },
  miniAxis(d) {
    const l = this.scale().range(), b = this.scale().domain();
    d.append("path").attr("class", "domain").attr("d", "M-10 0 H0 V" + (l[0] - 2) + " H-10"), d.append("text").attr("x", -2).attr("y", 13).attr("text-anchor", "end").text(Wf(Math.round(b[1]))), d.append("text").attr("x", -2).attr("y", l[0] - 5).attr("text-anchor", "end").text(Math.round(b[0], 0));
  }
};
function Wf(d) {
  return Oo.formatNumber(d);
}
function zs(d, l) {
  return d(l);
}
function Fo(d, l, b = null, A = null) {
  return !d || !l ? !1 : typeof d.mount == "function" ? (d.mount(l, b, A), !0) : b && typeof d.update == "function" ? (d.update(b), !0) : !1;
}
function Ns(d, l) {
  return !d || typeof d.update != "function" ? !1 : (d.update(l), !0);
}
function jo(d, l = null) {
  return !d || typeof d.destroy != "function" ? !1 : (d.destroy(l), !0);
}
function Qf({
  factory: d,
  rendererOptions: l = {},
  data: b = null,
  mountArgs: A = null,
  el: T = null,
  autoResize: B = !0,
  enabled: $ = !0,
  prepare: I = null,
  onMount: U = null,
  onUpdate: X = null
} = {}) {
  const it = T || oi(null), Y = oi(null), at = oi(null);
  let ct = null, nt = null, At = !1;
  const Lt = () => ri(b), jt = () => ri(A), Q = () => ({ el: it.value, renderer: Y.value });
  function gt(Gt, Zt) {
    return console.error(Gt, Zt), at.value = Zt, !1;
  }
  function St() {
    try {
      return zs(d, {
        ...ri(l),
        d3: se,
        graph: hn
      });
    } catch (Gt) {
      return gt("Failed to create D3 renderer", Gt), null;
    }
  }
  function wt(Gt) {
    if (!it.value || !Y.value && (Y.value = St(), !Y.value))
      return !1;
    at.value = null;
    try {
      Fo(
        Y.value,
        it.value,
        Lt(),
        Gt ?? jt()
      );
    } catch (Zt) {
      return gt("Failed to mount D3 chart", Zt);
    }
    if (!At && (At = !0, typeof I == "function"))
      try {
        I(Y.value, it.value);
      } catch (Zt) {
        gt("Failed to prepare D3 chart", Zt);
      }
    return typeof U == "function" && U(Q()), !0;
  }
  function Ht(Gt) {
    if (!Y.value) return !1;
    try {
      if (!Ns(Y.value, Gt ?? Lt())) return !1;
    } catch (Zt) {
      return gt("Failed to update D3 chart", Zt);
    }
    return typeof X == "function" && X(Q()), !0;
  }
  function Qt() {
    try {
      jo(Y.value, it.value);
    } catch {
    }
    Y.value = null, At = !1;
  }
  function de() {
    return Qt(), wt();
  }
  function be() {
    !B || typeof ResizeObserver > "u" || !it.value || (ct = new ResizeObserver(() => {
      clearTimeout(nt), nt = setTimeout(() => Ht(), 150);
    }), ct.observe(it.value));
  }
  return Po(async () => {
    await Ro(), $ && wt(), be();
  }), rr(
    () => ri(b),
    (Gt) => {
      Y.value && Ht(Gt);
    }
  ), Lo(() => {
    clearTimeout(nt), ct && (ct.disconnect(), ct = null), Qt();
  }), { el: it, renderer: Y, error: at, mount: wt, update: Ht, remount: de };
}
let nr = null, No = !1;
function $o() {
  if (No) return null;
  if (nr !== null) return nr;
  if (typeof document > "u") return null;
  const d = document.getElementById("frepple-report-bootstrap");
  if (!d)
    return null;
  try {
    const l = d.textContent || d.innerText || "";
    return l ? (nr = JSON.parse(l), nr) : null;
  } catch {
    return null;
  }
}
function Zf() {
  if (No || typeof document > "u") return;
  const d = document.getElementById("frepple-report-bootstrap");
  if (d)
    try {
      d.remove();
    } catch {
    }
  No = !0, nr = null;
}
function Jf(d, l) {
  const b = he(null), A = he(!1), T = he(null), B = he(null);
  let $ = 0;
  function I(X) {
    return X || "";
  }
  async function U() {
    const X = l.value, it = I(X), Y = ++$;
    if (!X || X === "/") {
      B.value = X || "/";
      return;
    }
    A.value = !0, T.value = null, B.value = null, b.value = null;
    const at = $o();
    if (at && at.meta) {
      b.value = at.meta;
      try {
        d.setReportMeta(it, at.meta);
      } catch {
      }
      A.value = !1;
      return;
    }
    try {
      const nt = d.getReportMeta ? d.getReportMeta(it) : (d.reportMeta || {})[it];
      if (nt) {
        b.value = nt, A.value = !1;
        return;
      }
    } catch {
    }
    const ct = X.includes("?") ? "&" : "?";
    try {
      const nt = await Xe(X + ct + "format=meta", {}, d);
      if (Y !== $) return;
      if (typeof nt == "string") {
        B.value = X;
        return;
      }
      b.value = nt;
      try {
        d.setReportMeta(it, nt);
      } catch {
      }
    } catch (nt) {
      if (Y !== $) return;
      nt && nt.status === 404 ? B.value = X : T.value = nt;
    } finally {
      Y === $ && (A.value = !1);
    }
  }
  return rr(l, U, { immediate: !0 }), { meta: b, loading: A, error: T, htmlFallback: B, reload: U };
}
function Ad(d, l) {
  if (typeof d == "function" && l === void 0)
    return d;
  if (typeof l != "function") {
    const A = typeof d == "string" ? d : "", T = () => A;
    return T.staticPart = A, T;
  }
  const b = (A, T) => l(A, T);
  return b.staticPart = typeof d == "string" ? d : "", b;
}
function zd(d) {
  try {
    const l = d && d.meta;
    if (l && typeof l.title == "function") return l.title;
    const b = d && d.matched;
    if (Array.isArray(b))
      for (let A = b.length - 1; A >= 0; A--) {
        const T = b[A] && b[A].meta;
        if (T && typeof T.title == "function") return T.title;
      }
  } catch {
  }
  return null;
}
function Nd(d, l = "") {
  const b = l || "";
  return d ? b + (d.startsWith("/") ? d : "/" + d) || "/" : b || "/";
}
function Ts(d, l, b) {
  let A = null;
  try {
    if (A = d && d.meta ? d.meta.title : null, typeof A != "function") {
      const I = d && d.matched;
      if (Array.isArray(I))
        for (let U = I.length - 1; U >= 0; U--) {
          const X = I[U] && I[U].meta;
          if (X && typeof X.title == "function") {
            A = X.title;
            break;
          }
        }
    }
  } catch {
    A = null;
  }
  if (typeof A == "string" && A) return A;
  if (typeof A != "function") return null;
  let T = "";
  try {
    typeof A.staticPart == "string" && A.staticPart ? T = A.staticPart : d && d.meta && typeof d.meta.staticTitle == "string" && d.meta.staticTitle ? T = d.meta.staticTitle : typeof l == "string" && (T = l);
  } catch {
    T = typeof l == "string" ? l : "";
  }
  let B = {}, $ = {};
  try {
    d && d.params && typeof d.params == "object" && (B = d.params), d && d.query && typeof d.query == "object" && ($ = d.query);
  } catch {
  }
  try {
    const I = A(T, { params: B, query: $, route: d, store: b || null });
    if (typeof I == "string" && I.trim()) return I;
  } catch {
  }
  return T || (typeof l == "string" && l ? l : null);
}
async function Kf(d, l) {
  if (!l) return {};
  if (d && d.preferences && d.preferences[l])
    return d.preferences[l];
  try {
    const b = $o();
    if (b && b.preferences && typeof b.preferences == "object")
      return b.preferences;
  } catch {
  }
  return {};
}
function Ps(d) {
  const l = bs(), b = qn(), A = xt(() => l.fullPath), {
    meta: T,
    loading: B,
    error: $,
    htmlFallback: I,
    reload: U
  } = Jf(b, A), X = oi(null), it = he(!1);
  async function Y() {
    const gt = l.meta.reportKey;
    if (!gt) {
      X.value = null;
      return;
    }
    const St = $o();
    if (St && Object.prototype.hasOwnProperty.call(St, "preferences")) {
      X.value = St.preferences || {}, St.preferences_version && b && (typeof b.setPreferenceVersion == "function" ? b.setPreferenceVersion(
        gt,
        St.preferences_version
      ) : b.preferenceVersions = {
        ...b.preferenceVersions || {},
        [gt]: St.preferences_version
      }), it.value = !1;
      try {
        Zf();
      } catch {
      }
      return;
    }
    it.value = !0;
    try {
      X.value = await Kf(b, gt);
    } finally {
      it.value = !1;
    }
  }
  rr(A, Y, { immediate: !0 });
  const at = xt(() => l.path), ct = xt(() => l.fullPath.slice(l.path.length)), nt = xt(() => {
    const gt = T.value;
    if (!gt || it.value) return null;
    const St = X.value || {};
    return { ...gt, preferences: St, favorites: St.favorites || {} };
  }), At = xt(
    () => !!I.value || !!nt.value && !d.includes(nt.value.report_type)
  ), Lt = xt(() => (ci.value, Ts(
    l,
    T.value ? T.value.title : null,
    b
  ))), jt = xt(
    () => Lt.value ?? (T.value ? T.value.title : null) ?? null
  ), Q = xt(() => Lt.value != null);
  return rr(
    [jt, () => l.fullPath],
    ([gt]) => {
      gt && (b.pushCrumb(gt, l.fullPath), Hf(gt, b));
    },
    { immediate: !0 }
  ), {
    meta: nt,
    loading: B,
    error: $,
    isNotFound: At,
    reload: U,
    origin: at,
    search: ct,
    route: l,
    title: jt,
    hasRouteTitle: Q
  };
}
function th(d) {
  if (typeof d != "string") return null;
  const l = d.trim();
  return !l || !l.includes(".") ? null : l;
}
function Td(d = null) {
  const l = d || qn(), b = xt(
    () => {
      var U;
      return Array.isArray((U = l.user) == null ? void 0 : U.permissions) ? l.user.permissions : [];
    }
  ), A = xt(() => {
    var U;
    return !!((U = l.user) != null && U.is_superuser);
  }), T = xt(() => new Set(b.value));
  function B(U) {
    if (A.value) return !0;
    const X = th(U);
    return X ? T.value.has(X) : !1;
  }
  function $(U) {
    return A.value ? !0 : Array.isArray(U) ? U.some((X) => B(X)) : B(U);
  }
  function I(U) {
    return A.value ? !0 : Array.isArray(U) ? U.every((X) => B(X)) : B(U);
  }
  return { hasPerm: B, hasAnyPerm: $, hasAllPerms: I, isSuperuser: A, permissions: b };
}
const eh = Symbol("frepple.pivotRenderer"), nh = Symbol("frepple.formatterCreator"), rh = Symbol("frepple.treeCreator");
function Pd(d) {
  return ui(d, null) ?? null;
}
function Rd(d) {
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
function Io() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Ld(d, l, b) {
  const A = Io();
  let T = 0, B = 0;
  if (d && (T = d.clientWidth || 0, B = d.clientHeight || 0), (!T || !B) && A)
    try {
      !T && l && (T = A(l).width() || 0), !B && b && (B = A(b).height() || 0);
    } catch {
    }
  return { width: T, height: B };
}
function qd(d, l) {
  if (d && typeof d.querySelector == "function") {
    const A = d.querySelector(l);
    if (A && A.clientWidth) return A.clientWidth;
    if (d.clientWidth) return d.clientWidth;
  }
  const b = Io();
  if (b)
    try {
      const A = b(l).width();
      if (A) return A;
    } catch {
    }
  return 0;
}
function Dd({ hostEl: d, singleEl: l, single: b }) {
  if (b) return l ? [l] : [];
  const A = Io(), T = d || (typeof document < "u" ? document : null);
  if (A && T)
    try {
      if (T === document) return A("#grid").find(".graph").toArray();
      const B = A(T).find(".graph").toArray();
      if (B.length) return B;
    } catch {
    }
  return T && typeof T.querySelectorAll == "function" ? Array.from(T.querySelectorAll(".graph")) : [];
}
function Od(d) {
  const l = d || (typeof document < "u" ? document : null);
  if (!(!l || typeof l.querySelectorAll != "function"))
    try {
      l.querySelectorAll("svg").forEach((b) => b.remove());
    } catch {
    }
}
function ih(d) {
  return d.filter(
    (l) => l.name !== "rn" && l.name !== "cb" && l.name !== "graph" && l.name !== "columns" && !l.alwayshidden && !l.hidden
  ).map((l) => l.name);
}
function oh(d, l, b) {
  if (!d || !l || !l.length || !b) return !1;
  const A = Array.isArray(b.rows) ? b.rows : null;
  if (!A || !A.length) return !1;
  let T;
  try {
    T = l.jqGrid("getGridParam");
  } catch {
    return !1;
  }
  const B = T && T.colModel || [];
  if (!B.length) return !1;
  const $ = new Set(B.map((nt) => nt.name)), I = A.filter(
    (nt) => Array.isArray(nt) && typeof nt[0] == "string" && $.has(nt[0])
  );
  if (!I.length) return !1;
  const U = B.some((nt) => nt.name === "graph"), X = B.some((nt) => nt.name === "columns"), it = ih(B), Y = I.filter((nt) => !nt[1]).map((nt) => nt[0]).filter((nt) => it.includes(nt));
  let at = !1;
  try {
    U || l.jqGrid("destroyFrozenColumns");
  } catch {
  }
  for (const [nt, At, Lt] of I) {
    const jt = B.find((Q) => Q.name === nt);
    if (jt)
      try {
        At ? jt.hidden || (l.jqGrid("hideCol", nt), at = !0) : jt.hidden && (l.jqGrid("showCol", nt), at = !0), typeof Lt == "number" && Lt > 0 && jt.width !== Lt && (l.jqGrid("setColWidth", nt, Lt), at = !0);
      } catch {
      }
  }
  if (Y.length > 0 && (Y.length !== it.length || Y.some((nt, At) => nt !== it[At]))) {
    const nt = [...Y];
    if (X)
      for (const At of B)
        !("counter" in At) && !nt.includes(At.name) && nt.push(At.name);
    for (const At of B)
      !nt.includes(At.name) && At.name !== "cb" && nt.push(At.name);
    try {
      l.jqGrid("remapColumnsByName", nt, !0, !1), at = !0;
    } catch {
    }
  }
  if (!U)
    try {
      l.jqGrid("setFrozenColumns");
    } catch {
    }
  return at;
}
function ah(d, l, b, A) {
  try {
    const T = l.jqGrid("getGridParam");
    if (!T || !T.colModel) return;
    for (const $ of T.colModel) {
      const I = d("#" + T.id + "_" + $.name);
      I.find("span.s-ico").css("display", "none"), I.find("span.ui-grid-ico-sort").addClass("disabled"), I.find("span.ui-jqgrid-sort-order").html("&nbsp;"), $.lso = "";
    }
    String(b || "").split(",").map(($) => $.trim()).filter(Boolean).forEach(($, I) => {
      var it;
      const U = d("#" + T.id + "_" + $);
      if (U.find("span.s-ico").css("display", ""), ((it = String(A || "asc").split(",")[I]) == null ? void 0 : it.trim().toLowerCase()) === "desc") {
        U.find("span.ui-icon-desc").removeClass("disabled");
        const Y = T.iColByName && T.iColByName[$];
        Y !== void 0 && T.colModel[Y] && (T.colModel[Y].lso = "desc-asc");
      } else {
        U.find("span.ui-icon-asc").removeClass("disabled");
        const Y = T.iColByName && T.iColByName[$];
        Y !== void 0 && T.colModel[Y] && (T.colModel[Y].lso = "asc-desc");
      }
      U.find("span.ui-jqgrid-sort-order").html(I + 1);
    });
  } catch {
  }
}
function To(d, l, b, A) {
  var B;
  const T = { changed: !1, reload: !1 };
  if (!d || !l || !l.length || !b || !A) return T;
  if ((Object.prototype.hasOwnProperty.call(A, "rows") || Object.prototype.hasOwnProperty.call(A, "frozen")) && oh(d, l, b) && (T.changed = !0), Object.prototype.hasOwnProperty.call(A, "filter"))
    try {
      const $ = b.filter;
      if ($ && $ !== "") {
        const I = typeof $ == "string" ? $ : JSON.stringify($);
        l.setGridParam({ postData: { filters: I }, search: !0 }), typeof ((B = window.grid) == null ? void 0 : B.getFilterGroup) == "function" && window.grid.getFilterGroup(
          l,
          typeof $ == "string" ? JSON.parse($) : $,
          !0,
          d("#curfilter")
        );
      } else
        l.setGridParam({ postData: { filters: "" }, search: !0 }), d("#curfilter").html("");
      T.changed = !0, T.reload = !0;
    } catch {
    }
  if (Object.prototype.hasOwnProperty.call(A, "sidx") || Object.prototype.hasOwnProperty.call(A, "sord"))
    try {
      const $ = b.sidx || "", I = b.sord || "asc";
      l.setGridParam({ sortname: $, sortorder: I }), ah(d, l, $, I), T.changed = !0, T.reload = !0;
    } catch {
    }
  if (Object.prototype.hasOwnProperty.call(A, "page"))
    try {
      const $ = parseInt(b.page, 10);
      $ > 0 && l.setGridParam({ page: $ }), T.changed = !0, T.reload = !0;
    } catch {
    }
  return T;
}
function Fd(d, l, b = {}, A = 8e3) {
  return new Promise((T, B) => {
    const $ = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let I = null;
    function U(X) {
      const it = X && X.detail ? X.detail : {};
      it.requestId === $ && (I && clearTimeout(I), document.removeEventListener(l, U), it.ok ? T(it) : B(new Error(it.error || `widget ${d} failed`)));
    }
    document.addEventListener(l, U), I = setTimeout(() => {
      document.removeEventListener(l, U), B(new Error(`widget ${d} timed out`));
    }, A), document.dispatchEvent(
      new CustomEvent(d, { detail: { ...b, requestId: $ } })
    );
  });
}
const uh = { class: "row mt-3" }, sh = { class: "col" }, lh = { style: { position: "relative" } }, ch = { class: "col-auto d-flex ms-auto" }, fh = { key: 0 }, hh = ["data-pk", "data-model"], dh = { key: 1 }, ph = ["href"], gh = {
  key: 0,
  class: "row"
}, mh = {
  id: "tabs",
  class: "col-auto form-inline ms-auto mb-1"
}, vh = { class: "nav nav-tabs" }, yh = ["href", "target", "onClick"], Rs = {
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
    const l = d, b = Ms(), A = bs(), T = qn(), B = xt(
      () => Ts(A, l.meta ? l.meta.title : null, T)
    ), $ = xt(() => {
      const Q = _t(B.value ?? l.title ?? l.meta.title ?? ""), gt = _t(l.postTitle ?? l.meta.post_title ?? "");
      return Q && gt ? `${Q}: ${gt}` : gt || Q || "";
    }), I = xt(() => l.helpUrl ?? l.meta.help_url), U = xt(() => l.meta.tabs || []), X = xt(
      () => Array.isArray(l.meta.args) && l.meta.args.length > 0
    ), it = xt(
      () => l.meta.model ? `${l.meta.model.app_label}.${l.meta.model.model_name}` : ""
    ), Y = xt(() => l.meta.object_id || ""), at = xt(
      () => X.value && !!Y.value && !!it.value
    ), ct = xt(() => l.meta.following === !0), nt = /* @__PURE__ */ new Set(["edit", "messages"]);
    function At(Q) {
      return !(!Q || nt.has(Q.name));
    }
    function Lt(Q) {
      if (!Q) return null;
      try {
        let gt = Q;
        const St = gt.indexOf("?"), wt = St >= 0 ? gt.slice(St) : "";
        gt = St >= 0 ? gt.slice(0, St) : gt;
        const Ht = T.prefix || "";
        if (Ht && !(gt === Ht || gt.startsWith(Ht + "/")))
          return null;
        gt.startsWith("/") || (gt = "/" + gt);
        const Qt = b.resolve(gt);
        return !Qt || !Qt.matched || !Qt.matched.length || Qt.name === "not-found" ? null : gt + wt;
      } catch {
        return null;
      }
    }
    function jt(Q, gt) {
      if (!At(gt)) return;
      const St = Lt(gt.url);
      St && (Q.preventDefault(), b.push(St));
    }
    return (Q, gt) => {
      const St = li("tooltip");
      return tt(), rt(De, null, [
        K("div", uh, [
          K("div", sh, [
            K("h1", lh, [
              we(Wt($.value), 1),
              K("small", null, [
                Bt(Q.$slots, "filter"),
                gt[0] || (gt[0] = we("   ", -1)),
                gt[1] || (gt[1] = K("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          K("div", ch, [
            at.value ? (tt(), rt("h1", fh, [
              Tt((tt(), rt("button", {
                class: "btn btn-sm btn-primary text-capitalize",
                "data-pk": Y.value,
                "data-model": it.value,
                onclick: "window.follow && window.follow.get(event, this)",
                "data-bs-placement": "left"
              }, [
                we(Wt(ct.value ? j(_t)(j(st)("Following")) : j(_t)(j(st)("Follow"))), 1)
              ], 8, hh)), [
                [
                  St,
                  j(_t)(
                    j(st)("Get a notification in your inbox when there is activity")
                  )
                ]
              ])
            ])) : Ot("", !0),
            I.value ? (tt(), rt("h1", dh, [
              Tt((tt(), rt("a", {
                class: "ms-1",
                href: "/static/doc/" + I.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...gt[2] || (gt[2] = [
                K("span", { class: "fa fa-question" }, null, -1)
              ])], 8, ph)), [
                [St, j(_t)(j(st)("help"))]
              ])
            ])) : Ot("", !0)
          ])
        ]),
        U.value.length ? (tt(), rt("div", gh, [
          K("div", mh, [
            K("ul", vh, [
              (tt(!0), rt(De, null, ys(U.value, (wt) => (tt(), rt("li", {
                key: wt.name,
                class: "nav-item"
              }, [
                K("a", {
                  class: So(["nav-link text-reset", { active: wt.active }]),
                  href: wt.url,
                  target: At(wt) ? void 0 : "_self",
                  onClick: (Ht) => jt(Ht, wt)
                }, Wt(j(_t)(wt.label)), 11, yh)
              ]))), 128))
            ])
          ])
        ])) : Ot("", !0)
      ], 64);
    };
  }
}, _h = {
  key: 0,
  id: "filterform"
}, wh = { class: "input-group d-inline-flex w-auto" }, bh = ["placeholder"], Mh = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, xh = ["innerHTML"], Sh = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, kh = { class: "row" }, Ch = {
  id: "save_undo",
  class: "col-auto"
}, Eh = { class: "d-inline-block me-1" }, Ah = ["innerHTML"], zh = { class: "d-inline-block me-1" }, Nh = ["innerHTML"], Th = ["value"], Ph = ["name"], Rh = { class: "dropdown d-inline" }, Lh = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, qh = {
  class: "dropdown-menu",
  id: "actionsul"
}, Dh = ["name", "onClick"], Oh = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, Fh = { class: "d-inline-block" }, jh = { class: "d-inline-block" }, $h = { class: "d-inline-block" }, Ih = {
  class: "row",
  id: "main-row",
  style: { "text-align": "center" }
}, Bh = {
  id: "content-main",
  class: "col",
  style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
}, Uh = {
  key: 0,
  id: "grid_empty_message",
  style: { "text-align": "center", "margin-top": "5em" }
}, Vh = ["innerHTML"], Hh = { style: { "text-align": "center" } }, Gh = {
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
    const b = d, A = l, T = qn(), B = ui(rh, null), $ = ui(nh, null), I = he(null), U = xt(() => b.meta.report || {}), X = xt(() => b.meta.preferences || {}), it = xt(() => U.value.variableheight !== !1), Y = xt(
      () => !!U.value.height && (!it.value || !X.value.details || X.value.details === "bottom")
    ), at = xt(() => b.meta.permissions || {}), ct = xt(() => b.meta.actions || []), nt = xt(() => {
      const W = T.preferences && T.preferences[b.meta.reportkey] && T.preferences[b.meta.reportkey].favorites || b.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(W).sort().map(
        (vt) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${vt}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${_t(st("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let At = null, Lt = null;
    const jt = he(!1);
    let Q = 0, gt = 0, St = null;
    const wt = he(null), Ht = he(!1), Qt = xt(
      () => !!(wt.value && wt.value.zoom)
    );
    function de() {
      const W = b.search && b.search.length > 0;
      return b.origin + (W ? b.search + "&format=json" : "?format=json");
    }
    function be() {
      const W = b.meta.colmodel || "";
      return W.trim() ? new Function("return [" + W + "];")() : [];
    }
    function Gt() {
      var W;
      window.reportkey = b.meta.reportkey, zo({
        timebuckets: b.meta.timebuckets || [],
        formatNumber: (W = window.grid) == null ? void 0 : W.formatNumber
      }), Do(b.meta), window.initialfilter = b.meta.filters || void 0, window.default_sort = b.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const H of ct.value)
        try {
          window.actions[H.name] = new Function(H.function);
        } catch (vt) {
          console.error("Invalid action function for", H.name, vt);
        }
      if (b.meta.report_startdate && b.meta.report_enddate) {
        const H = (vt) => new Date(String(vt).replace(" ", "T"));
        window.horizonstart = H(b.meta.report_startdate), window.horizonend = H(b.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (U.value.isTreeView && typeof B == "function" && (wt.value = B({
        prefix: T.prefix,
        t: st,
        d3: se,
        graph: hn
      }), wt.value && wt.value.globals && Object.assign(window, wt.value.globals)), typeof $ == "function") {
        const H = $({
          prefix: T.prefix,
          t: st
        });
        H && H.globals && Object.assign(window, H.globals);
      }
    }
    function Zt() {
      const W = window.jQuery, H = U.value.editable && at.value.haschangeperm, vt = U.value.editable && U.value.multiselect && !b.meta.is_popup && at.value.hasaddperm, Mt = {
        url: de(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(mt) {
          try {
            mt && T.menuVersion != null && mt.setRequestHeader("X-Menu-Version", String(T.menuVersion));
            const yt = T.getPreferenceVersion && T.getPreferenceVersion(b.meta.reportkey);
            mt && yt && mt.setRequestHeader("X-Preferences-Version", String(yt));
          } catch {
          }
        },
        colModel: be(),
        rowNum: b.meta.pagesize,
        rowList: [
          `${b.meta.pagesize}:${b.meta.pagesize}`,
          `${5 * b.meta.pagesize}:${5 * b.meta.pagesize}`,
          `${10 * b.meta.pagesize}:${10 * b.meta.pagesize}`,
          `9999999:${st("All")}`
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
        sortorder: b.meta.sord,
        sortname: b.meta.sidx,
        page: b.meta.page,
        hidegrid: !1,
        resizeStop: () => {
          U.value.isTreeView && window.gantt && window.gantt.redraw && window.gantt.redraw(), window.grid.saveColumnConfiguration();
        },
        scrollRows: !0,
        onSortCol: () => window.grid.saveColumnConfiguration(),
        onPaging: (mt) => window.grid.saveColumnConfiguration(mt),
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
          const mt = document.querySelectorAll(
            '#grid [data-bs-toggle="tooltip"]'
          );
          window.gridTooltipList = [...mt].map(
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
        loadError: function(mt) {
          if (mt.status === 401) {
            window.location.reload();
            return;
          }
          mt.status === 200 ? (W("#curerror").html(st("Warning: no data found")), W("#grid").clearGridData()) : W("#curerror").html(
            st("Error") + ":&nbsp;" + mt.status + "&nbsp;" + mt.statusText
          );
        },
        loadComplete: function(mt) {
          try {
            mt && mt.meta && T.setReportMeta(b.origin + b.search, mt.meta);
          } catch {
          }
          let yt = null, Ae = null;
          try {
            mt && (mt.preferences || mt.preferences_version) && (Ae = Co(
              T,
              b.meta.reportkey,
              mt.preferences,
              mt.preferences_version
            ), mt.preferences && typeof mt.preferences == "object" && (yt = mt.preferences));
          } catch {
          }
          if (yt)
            try {
              const te = T.preferences && T.preferences[b.meta.reportkey] || Ae || {}, ze = To(
                window.jQuery,
                window.jQuery("#grid"),
                te,
                yt
              );
              if (Object.prototype.hasOwnProperty.call(yt, "height")) {
                const ee = window.jQuery, _n = te, Fn = U.value.variableheight !== !1, jn = U.value.height && (!Fn || !_n.details || _n.details === "bottom") ? _n.height ? Math.max(150, _n.height) : U.value.height : Math.max(
                  150,
                  ee(window).height() - ee("#grid").offset().top - (U.value.heightmargin || 85)
                );
                jn && ee("#grid").jqGrid("setGridHeight", jn);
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
            T.syncMenu && T.syncMenu(mt);
          } catch {
          }
          Ht.value = mt.records === 0 && W(this).getGridParam("postData").filters === void 0;
          try {
            const te = document.getElementById("grid_empty_message");
            te && te.parentElement !== W(this).parent()[0] && W(this).parent().append(te);
          } catch {
          }
          W("#curerror").html(""), wt.value && Ns(wt.value, mt), window.upload.restoreSelection(), A("grid-data", mt || null);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (mt) => {
              const yt = mt.item[mt.cmName];
              return yt == null || yt === "";
            }
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (mt) => {
              const yt = mt.item[mt.cmName];
              return yt == null || yt === "";
            }
          },
          isnull: {
            operand: "is null",
            text: "is null",
            filter: (mt) => {
              const yt = mt.item[mt.cmName];
              return yt == null || yt === "";
            }
          }
        },
        height: U.value.height && (!it.value || !X.value.details || X.value.details === "bottom") ? X.value.height ? Math.max(150, X.value.height) : U.value.height : Math.max(
          150,
          W(window).height() - W("#grid").offset().top - (U.value.heightmargin || 85)
        )
      };
      b.meta.is_popup ? Mt.onSelectRow = window.grid.setSelectedRow : H ? (Mt.cellEdit = !0, Mt.cellsubmit = "clientArray", Mt.editurl = b.origin, Mt.afterEditCell = window.grid.afterEditCell, Mt.beforeSaveCell = window.upload.select) : (Mt.onSelectRow = null, Mt.singleSelectClickMode = "toggle", Mt.multiselect = !1), vt && (Mt.multiselect = !0, Mt.multiboxonly = !1, Mt.noCellSelection = !0, Mt.onSelectRow = function() {
        const mt = W(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(mt.length), A("row-selected", mt);
      }, Mt.onSelectAll = function(mt, yt) {
        A("row-selected", yt ? mt || [] : []);
      }, Mt.formatCell = function(mt, yt, Ae, te, ze) {
        return window.editrow = te, window.editcol = ze, Ae;
      }, Mt.beforeSelectRow = dn), b.meta.filters && (Mt.postData = { filters: JSON.stringify(b.meta.filters) }), U.value.isTreeView && Object.assign(Mt, {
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
      }), W("#grid").jqGrid(Mt), U.value.frozenColumns > 0 && W("#grid").jqGrid("setFrozenColumns"), U.value.multiselect && !b.meta.is_popup && W("#cb_grid.cbox").click(window.grid.markAllRows), H && W("th").bindFirst("click", window.upload.validateSort);
      const je = W("#curfilter");
      window.grid.getFilterGroup(W("#grid"), window.initialfilter, !0, je);
    }
    function dn(W, H) {
      const vt = window.jQuery(this), Mt = this.rows, je = vt.jqGrid("getGridParam", "selrow");
      if (!H.shiftKey && !H.ctrlKey && !H.target.matches('[type="checkbox"]') && vt.jqGrid("resetSelection"), !H.shiftKey || !je) return !0;
      const mt = Mt.namedItem(je), yt = Mt.namedItem(W), Ae = vt.jqGrid("getGridParam", "selarrrow"), te = mt.rowIndex, ze = yt.rowIndex;
      for (let ee = Math.min(te, ze); ee <= Math.max(te, ze); ee++)
        ee !== yt.rowIndex ? window.jQuery.inArray(Mt[ee].id, Ae) < 0 && vt.jqGrid("setSelection", Mt[ee].id, !1) : window.jQuery.inArray(Mt[ee].id, Ae) >= 0 && vt.jqGrid("setSelection", Mt[ee].id, !1);
      return !0;
    }
    function pn() {
      window.upload.save(b.saveCallback || void 0);
    }
    function gn() {
      window.upload.undo();
    }
    function Fe(W) {
      window.jQuery("#actions").val(W), window.jQuery("#actions1 span").text(W), window.grid.runAction(W);
    }
    function Rt() {
      window.grid.showCopy();
    }
    function ot() {
      window.grid.showUpdate(b.origin);
    }
    function lt() {
      window.grid.showDelete(b.origin);
    }
    function Ct() {
      T.showTimeBuckets();
    }
    function ft() {
      window.grid.showExport(!0, b.meta.scenario_permissions);
    }
    function et() {
      window.grid.showCustomize(!1);
    }
    function Et() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(0.5);
    }
    function $t() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function oe() {
      window.import_show("", void 0, !0);
    }
    function Ee() {
      window.grid.resetFilter();
    }
    function fi() {
      window.grid.showFilter();
    }
    function mn(W) {
      window.grid.showFieldList(W.target);
    }
    function Me(W) {
      window.grid.keyDownSearch(W);
    }
    function Dn() {
      const W = b.meta.model;
      W && (window.location.href = `${T.prefix}/data/${W.app_label}/${W.model_name}/add/`);
    }
    function On() {
      const W = window.jQuery, H = document.getElementById("content-main");
      H && (At = new ResizeObserver(() => {
        W("#grid").setGridWidth(W("#content-main").width());
      }), At.observe(H), Lt = () => {
        let vt = W(window).height() - W("#grid").offset().top - 63;
        vt < 150 && (vt = 150), W("#grid").setGridWidth(W("#content-main").width()), U.value.height || W("#grid").setGridHeight(vt);
      }, W(window).bind("resize", Lt));
    }
    function vn(W) {
      if (Y.value) {
        jt.value = !0, Q = W.clientY, St = document.getElementById("content-main"), gt = St ? St.getBoundingClientRect().height : 0;
        try {
          W.target.setPointerCapture(W.pointerId);
        } catch {
        }
      }
    }
    function bt(W) {
      var Mt;
      if (!jt.value || !St) return;
      const H = Math.max(
        150,
        gt + (W.clientY - Q)
      );
      St.style.height = H + "px";
      const vt = (Mt = window.jQuery) == null ? void 0 : Mt.call(window, "#grid");
      vt && typeof vt.setGridHeight == "function" && vt.setGridHeight(H - 52);
    }
    function yn() {
      var W, H;
      if (jt.value) {
        jt.value = !1, St = null;
        try {
          (H = (W = window.grid) == null ? void 0 : W.saveColumnConfiguration) == null || H.call(W);
        } catch {
        }
      }
    }
    function ir() {
      if (!at.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable())
        return;
      const W = window.jQuery;
      W("#content-main").on("dragover", function(H) {
        if (H.originalEvent.dataTransfer.types)
          for (const vt of H.originalEvent.dataTransfer.types)
            vt === "Files" && (W("#content-main").addClass("dropfile"), H.stopPropagation(), H.preventDefault());
      }).on("dragleave", function(H) {
        W("#content-main").removeClass("dropfile"), H.stopPropagation(), H.preventDefault();
      }).on("drop", function(H) {
        H.originalEvent.dataTransfer.files.length > 0 && (window.import_show(
          "",
          void 0,
          !0,
          void 0,
          H.originalEvent.dataTransfer.files
        ), H.preventDefault());
      });
    }
    return Po(async () => {
      if (await Ro(), Gt(), Zt(), wt.value && wt.value.init && wt.value.init(), wt.value && I.value)
        try {
          Fo(wt.value, I.value);
        } catch {
        }
      On(), ir(), window.addEventListener("pointermove", bt), window.addEventListener("pointerup", yn), A("grid-ready");
    }), Lo(() => {
      const W = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const H of window.gridTooltipList)
          H && typeof H.dispose == "function" && H.dispose();
        window.gridTooltipList = [];
      }
      try {
        jo(wt.value, I.value);
      } catch {
      }
      wt.value = null, At && (At.disconnect(), At = null), window.removeEventListener("pointermove", bt), window.removeEventListener("pointerup", yn), Lt && (W(window).unbind("resize", Lt), Lt = null);
      try {
        const H = document.getElementById("grid_empty_message"), vt = document.getElementById("content-main");
        H && vt && H.parentElement !== vt && vt.appendChild(H), W("#grid").data("jqGrid") && W("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (W, H) => {
      const vt = li("tooltip");
      return tt(), rt("div", {
        ref_key: "rootEl",
        ref: I
      }, [
        _s(Rs, {
          meta: d.meta,
          title: d.title,
          "post-title": d.postTitle,
          "help-url": d.helpUrl
        }, {
          filter: Oe(() => [
            H[3] || (H[3] = we(" ", -1)),
            U.value.filterable ? (tt(), rt("span", _h, [
              H[1] || (H[1] = K("span", { id: "curfilter" }, null, -1)),
              H[2] || (H[2] = we("   ", -1)),
              K("div", wh, [
                K("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: j(st)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: mn,
                  onKeydown: Me
                }, null, 40, bh),
                Tt((tt(), rt("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: fi
                }, [...H[0] || (H[0] = [
                  K("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [vt, j(st)("Filter editor")]
                ]),
                Tt((tt(), rt("span", Mh, [
                  K("span", { innerHTML: nt.value }, null, 8, xh)
                ])), [
                  [
                    vt,
                    j(_t)(j(st)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              Tt((tt(), rt("div", Sh, [
                K("div", { class: "ms-1" }, [
                  K("i", {
                    id: "resetfilter",
                    onClick: Ee,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [vt, j(_t)(j(st)("clear filters"))]
              ])
            ])) : Ot("", !0)
          ]),
          _: 1
        }, 8, ["meta", "title", "post-title", "help-url"]),
        K("div", kh, [
          K("div", Ch, [
            Bt(W.$slots, "save_undo_buttons", {}, () => [
              !U.value.is_popup && U.value.editable && at.value.haschangeperm ? (tt(), rt(De, { key: 0 }, [
                Tt((tt(), rt("span", Eh, [
                  K("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "save",
                    onClick: pn,
                    innerHTML: j(_t)(j(st)("Save"))
                  }, null, 8, Ah)
                ])), [
                  [vt, j(_t)(j(st)("save changes"))]
                ]),
                Tt((tt(), rt("span", zh, [
                  K("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "undo",
                    onClick: gn,
                    innerHTML: j(_t)(j(st)("Undo"))
                  }, null, 8, Nh)
                ])), [
                  [vt, j(_t)(j(st)("undo changes"))]
                ]),
                ct.value.length ? (tt(), rt(De, { key: 0 }, [
                  ct.value.length === 1 ? (tt(), rt(De, { key: 0 }, [
                    K("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: ct.value[0].name
                    }, null, 8, Th),
                    K("button", {
                      class: "btn btn-primary me-1",
                      disabled: "",
                      id: "actions1",
                      name: ct.value[0].name
                    }, Wt(j(_t)(ct.value[0].label)), 9, Ph)
                  ], 64)) : (tt(), rt(De, { key: 1 }, [
                    H[4] || (H[4] = K("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: ""
                    }, null, -1)),
                    K("div", Rh, [
                      K("button", Lh, [
                        K("span", null, Wt(j(_t)(j(st)("select action"))), 1)
                      ]),
                      K("ul", qh, [
                        (tt(!0), rt(De, null, ys(ct.value, (Mt) => (tt(), rt("li", {
                          key: Mt.name
                        }, [
                          K("a", {
                            class: "dropdown-item",
                            name: Mt.name,
                            onClick: qo((je) => Fe(Mt.name), ["prevent"])
                          }, Wt(j(_t)(Mt.label)), 9, Dh)
                        ]))), 128))
                      ])
                    ])
                  ], 64))
                ], 64)) : Ot("", !0)
              ], 64)) : Ot("", !0)
            ])
          ]),
          K("div", Oh, [
            Bt(W.$slots, "toolicons", {}, () => [
              at.value.hasaddperm ? Tt((tt(), rt("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                onClick: Dn,
                "data-bs-placement": "top"
              }, [...H[5] || (H[5] = [
                K("span", { class: "fa fa-plus" }, null, -1)
              ])])), [
                [vt, j(st)("Create new object")]
              ]) : Ot("", !0),
              Tt((tt(), rt("span", Fh, [
                at.value.hasaddperm && !U.value.is_popup && U.value.canDuplicate ? (tt(), rt("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  disabled: "",
                  id: "copy_selected",
                  onClick: Rt,
                  "data-bs-placement": "top"
                }, [...H[6] || (H[6] = [
                  K("span", { class: "fa fa-copy" }, null, -1)
                ])])) : Ot("", !0)
              ])), [
                [vt, j(_t)(j(st)("Copy selected objects"))]
              ]),
              Tt((tt(), rt("span", jh, [
                at.value.haschangeperm && !U.value.is_popup ? (tt(), rt("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "edit_selected",
                  disabled: "",
                  onClick: ot,
                  "data-bs-placement": "top"
                }, [...H[7] || (H[7] = [
                  K("span", { class: "fa fa-edit" }, null, -1)
                ])])) : Ot("", !0)
              ])), [
                [vt, j(st)("Update objects")]
              ]),
              Tt((tt(), rt("span", $h, [
                at.value.hasdeleteperm && !U.value.is_popup ? (tt(), rt("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "delete_selected",
                  disabled: "",
                  "data-bs-placement": "top",
                  onClick: lt
                }, [...H[8] || (H[8] = [
                  K("span", { class: "fa fa-minus" }, null, -1)
                ])])) : Ot("", !0)
              ])), [
                [vt, j(_t)(j(st)("Delete selected objects"))]
              ]),
              U.value.hasTimeBuckets ? Tt((tt(), rt("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: Ct,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...H[9] || (H[9] = [
                K("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [vt, j(_t)(j(st)("set time horizon"))]
              ]) : Ot("", !0),
              at.value.hasaddperm ? Tt((tt(), rt("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                id: "csvimport",
                "data-bs-placement": "top",
                onClick: oe
              }, [...H[10] || (H[10] = [
                K("span", { class: "fa fa-arrow-up" }, null, -1)
              ])])), [
                [vt, j(_t)(j(st)("Import CSV or Excel file"))]
              ]) : Ot("", !0),
              Tt((tt(), rt("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: ft,
                "data-bs-placement": "top"
              }, [...H[11] || (H[11] = [
                K("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [vt, j(_t)(j(st)("export as CSV or Excel file"))]
              ]),
              Tt((tt(), rt("button", {
                id: "customize",
                class: "btn btn-sm btn-primary me-1",
                onClick: et,
                "data-bs-placement": "top"
              }, [...H[12] || (H[12] = [
                K("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [vt, j(_t)(j(st)("customize"))]
              ]),
              Qt.value ? (tt(), rt(De, { key: 3 }, [
                Tt((tt(), rt("button", {
                  id: "zoomin",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: Et,
                  "data-bs-placement": "top"
                }, [...H[13] || (H[13] = [
                  K("span", { class: "fa fa-search-plus" }, null, -1)
                ])])), [
                  [vt, j(_t)(j(st)("zoom in"))]
                ]),
                Tt((tt(), rt("button", {
                  id: "zoomout",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: $t,
                  "data-bs-placement": "top"
                }, [...H[14] || (H[14] = [
                  K("span", { class: "fa fa-search-minus" }, null, -1)
                ])])), [
                  [vt, j(_t)(j(st)("zoom out"))]
                ])
              ], 64)) : Ot("", !0)
            ]),
            Bt(W.$slots, "toolicons-extra")
          ])
        ]),
        Bt(W.$slots, "before-table"),
        K("div", Ih, [
          K("div", Bh, [
            H[15] || (H[15] = K("table", {
              id: "grid",
              class: "table table-striped",
              style: { "background-color": "white" }
            }, null, -1)),
            H[16] || (H[16] = K("div", { id: "gridpager" }, null, -1)),
            W.$slots["empty-message"] || d.meta.message_when_empty ? Tt((tt(), rt("div", Uh, [
              Bt(W.$slots, "empty-message", {}, () => [
                K("span", {
                  innerHTML: d.meta.message_when_empty
                }, null, 8, Vh)
              ])
            ], 512)), [
              [Rf, Ht.value]
            ]) : Ot("", !0)
          ])
        ]),
        Bt(W.$slots, "after_table"),
        K("div", Hh, [
          K("span", {
            id: "resize-handle",
            class: "fa fa-bars handle",
            style: ws({
              display: Y.value ? "inline-block" : "none",
              touchAction: "none",
              cursor: "ns-resize"
            }),
            onPointerdown: vn
          }, null, 36)
        ])
      ], 512);
    };
  }
}, Yh = {
  key: 0,
  id: "filterform"
}, Xh = { class: "input-group d-inline-flex w-auto" }, Wh = ["placeholder"], Qh = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, Zh = ["innerHTML"], Jh = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Kh = { class: "row" }, td = {
  id: "save_undo",
  class: "col-auto"
}, ed = { class: "d-inline-block me-1" }, nd = ["innerHTML"], rd = { class: "d-inline-block me-1" }, id = ["innerHTML"], od = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, ad = {
  key: 0,
  class: "btn-group me-1",
  role: "group"
}, ud = {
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
    const l = d, b = qn(), A = Ms(), T = ui(eh, null), B = he(null), $ = he(null), I = xt(() => l.meta.report || {}), U = xt(() => l.meta.permissions || {}), X = xt(() => l.meta.mode || "table"), it = xt(
      () => Array.isArray(l.meta.args) && l.meta.args.length > 0
    );
    let Y = null, at = null;
    const ct = xt(() => {
      const ot = b.preferences && b.preferences[l.meta.reportkey] && b.preferences[l.meta.reportkey].favorites || l.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(ot).sort().map(
        (Ct) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${Ct}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${_t(st("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function nt() {
      const ot = l.search && l.search.length > 0;
      return l.origin + (ot ? l.search + "&format=json" : "?format=json");
    }
    function At(ot, lt) {
      return !ot || !ot.trim() ? lt : new Function("return [" + ot + "];")();
    }
    function Lt(ot, lt) {
      return !ot || !ot.trim() ? lt : new Function("return (" + ot + ");")();
    }
    function jt() {
      const ot = At(l.meta.colmodel, []), lt = l.meta.preferences || {};
      if (X.value === "graph")
        return [
          ...ot,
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
        ...ot,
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
          formatter: (et, Et, $t) => Y ? Y.crosses(et, Et, $t) : et,
          search: !1,
          title: !1,
          headerTitle: ft.header
        });
      return Ct;
    }
    function Q() {
      var et;
      window.reportkey = l.meta.reportkey, Do(l.meta), window.initialfilter = l.meta.filters || void 0, window.default_sort = l.meta.default_sort || "", window.currency = "";
      const ot = Lt(
        l.meta.cross_list ? "[" + l.meta.cross_list + "]" : "",
        []
      ), lt = Lt(l.meta.cross_idx, []), Ct = l.meta.timebuckets || [];
      window.cross = ot, window.cross_idx = lt, window.timebuckets = Ct, zo({
        timebuckets: Ct,
        formatNumber: (et = window.grid) == null ? void 0 : et.formatNumber
      });
      const ft = {
        prefix: b.prefix,
        t: st,
        dateStyleWithHours: !!l.meta.date_style_with_hours,
        mode: l.meta.mode || "table",
        store: b,
        extra: l.meta.extra || {},
        d3: se,
        graph: hn
      };
      Y = zs(
        (Et) => T ? T(Et, l.meta) : null,
        ft
      ), Y && (Y.init(ot, lt, Ct), typeof Y.installGlobals == "function" && Y.installGlobals());
    }
    function gt() {
      const ot = window.jQuery, lt = I.value.editable && U.value.haschangeperm, Ct = it.value || X.value === "graph", ft = {
        url: nt(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        beforeProcessing() {
          Y && Y.init(window.cross, window.cross_idx, window.timebuckets);
        },
        loadBeforeSend: function(et) {
          try {
            et && b.menuVersion != null && et.setRequestHeader("X-Menu-Version", String(b.menuVersion));
            const Et = b.getPreferenceVersion && b.getPreferenceVersion(l.meta.reportkey);
            et && Et && et.setRequestHeader("X-Preferences-Version", String(Et));
          } catch {
          }
        },
        colModel: jt(),
        rowNum: l.meta.pagesize,
        rowList: [
          `${l.meta.pagesize}:${l.meta.pagesize}`,
          `${5 * l.meta.pagesize}:${5 * l.meta.pagesize}`,
          `${10 * l.meta.pagesize}:${10 * l.meta.pagesize}`,
          `9999999:${st("All")}`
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
          if (ot("#tooltip").css("display", "none"), window.bootstrap && window.bootstrap.Tooltip) {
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
          ot("#load_grid").show(), et.status === 200 ? (ot("#curerror").html(st("Warning: no data found")), ot("#grid").clearGridData()) : ot("#curerror").html(
            st("Error") + ":&nbsp;" + et.status + "&nbsp;" + et.statusText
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
        height: I.value.height ? I.value.height : Math.max(
          150,
          ot(window).height() - ot("#grid").offset().top - I.value.heightmargin
        )
      };
      lt ? (ft.cellsubmit = "clientArray", ft.editurl = l.origin, ft.beforeSaveCell = window.upload.select) : (ft.onSelectRow = function() {
        ot(this).resetSelection();
      }, ft.formatCell = function(et, Et, $t, oe, Ee) {
        return window.editrow = oe, window.editcol = Ee, $t;
      }), l.meta.filters && (ft.postData = { filters: JSON.stringify(l.meta.filters) }, ft.search = !0), Ct && Y ? ft.loadComplete = (et) => {
        try {
          et && et.meta && b.setReportMeta(l.origin + l.search, et.meta);
        } catch {
        }
        let Et = null, $t = null;
        try {
          et && (et.preferences || et.preferences_version) && ($t = Co(
            b,
            l.meta.reportkey,
            et.preferences,
            et.preferences_version
          ), et.preferences && typeof et.preferences == "object" && (Et = et.preferences));
        } catch {
        }
        if (Et)
          try {
            const oe = b.preferences && b.preferences[l.meta.reportkey] || $t || {};
            To(
              window.jQuery,
              window.jQuery("#grid"),
              oe,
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
          b.syncMenu && b.syncMenu(et);
        } catch {
        }
        try {
          Fo(Y, B.value, et);
        } catch (oe) {
          console.error("Failed to draw pivot graphs", oe);
        }
      } : ft.loadComplete = (et) => {
        let Et = null, $t = null;
        try {
          et && (et.preferences || et.preferences_version) && ($t = Co(
            b,
            l.meta.reportkey,
            et.preferences,
            et.preferences_version
          ), et.preferences && typeof et.preferences == "object" && (Et = et.preferences));
        } catch {
        }
        if (Et)
          try {
            const oe = b.preferences && b.preferences[l.meta.reportkey] || $t || {};
            To(
              window.jQuery,
              window.jQuery("#grid"),
              oe,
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
          b.syncMenu && b.syncMenu(et);
        } catch {
        }
      }, ot("#grid").jqGrid(ft), X.value === "table" && ot("#grid").jqGrid("setFrozenColumns"), l.meta.filters && window.grid.getFilterGroup(
        ot("#grid"),
        l.meta.filters,
        !0,
        ot("#curfilter")
      ), lt && ot("th").bindFirst("click", window.upload.validateSort);
    }
    function St(ot) {
      const lt = (l.search || "").replace(/[?&]mode=(table|graph)/, ""), Ct = `${lt}${lt.length ? "&" : "?"}mode=${ot}`;
      A.push(A.currentRoute.value.path + Ct);
    }
    function wt() {
      window.upload.save();
    }
    function Ht() {
      window.upload.undo();
    }
    function Qt() {
      b.showTimeBuckets();
    }
    function de() {
      window.grid.showExport(!1, l.meta.scenario_permissions);
    }
    function be() {
      window.grid.showCustomize(!0);
    }
    function Gt() {
      window.import_show("", void 0, !0);
    }
    function Zt() {
      window.grid.resetFilter();
    }
    function dn() {
      window.grid.showFilter();
    }
    function pn(ot) {
      window.grid.showFieldList(ot.target);
    }
    function gn(ot) {
      window.grid.keyDownSearch(ot);
    }
    Po(async () => {
      if (await Ro(), Q(), it.value && Fe(), gt(), I.value.height) {
        const ot = window.jQuery;
        ot("#grid").gridResize({
          handles: "s",
          minHeight: I.value.height,
          resize: () => {
            clearTimeout(at), at = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", Rt);
    });
    function Fe() {
      var ft, et;
      const ot = window.jQuery, lt = $.value || (((et = (ft = B.value) == null ? void 0 : ft.querySelector) == null ? void 0 : et.call(ft, "#graph")) ?? document.getElementById("graph"));
      if (!lt) return;
      try {
        if (Y && typeof Y.singleSize == "function") {
          const Et = Y.singleSize(lt, { mode: X.value });
          if (Et && Et.width > 0 && Et.height > 0) {
            ot(lt).width(Et.width).height(Et.height);
            return;
          }
        }
      } catch {
      }
      const Ct = ot(window).height();
      ot(lt).width(ot(window).width() - 60).height(
        Ct > 800 || Ct < 550 ? X.value === "graph" ? 360 : 400 : Ct - 450
      );
    }
    function Rt() {
      const ot = window.jQuery;
      (it.value || X.value === "graph") && ot("#grid").jqGrid("getGridParam", "width") !== ot("#content-main").width() && (Fe(), clearTimeout(at), at = setTimeout(() => ot("#grid").trigger("reloadGrid"), 200)), ot("#grid").setGridWidth(ot("#content-main").width());
    }
    return Lo(() => {
      const ot = window.jQuery;
      if (window.removeEventListener("resize", Rt), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const lt of window.pivotTooltipList)
          lt && typeof lt.dispose == "function" && lt.dispose();
        window.pivotTooltipList = [];
      }
      try {
        jo(Y, B.value);
      } catch {
      }
      Y = null, zo();
      try {
        ot("#grid").data("jqGrid") && ot("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (ot, lt) => {
      const Ct = li("tooltip");
      return tt(), rt("div", {
        ref_key: "rootEl",
        ref: B
      }, [
        _s(Rs, {
          meta: d.meta,
          title: d.title,
          "post-title": d.postTitle,
          "help-url": d.helpUrl
        }, {
          filter: Oe(() => [
            I.value.filterable && !it.value ? (tt(), rt("span", Yh, [
              lt[3] || (lt[3] = K("span", { id: "curfilter" }, null, -1)),
              lt[4] || (lt[4] = we("   ", -1)),
              K("div", Xh, [
                K("input", {
                  id: "addsearch",
                  class: "form-control",
                  placeholder: j(st)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: pn,
                  onKeydown: gn
                }, null, 40, Wh),
                Tt((tt(), rt("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: dn
                }, [...lt[2] || (lt[2] = [
                  K("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [Ct, j(st)("Filter editor")]
                ]),
                Tt((tt(), rt("span", Qh, [
                  K("span", { innerHTML: ct.value }, null, 8, Zh)
                ])), [
                  [
                    Ct,
                    j(_t)(j(st)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              Tt((tt(), rt("div", Jh, [
                K("div", { class: "ms-1" }, [
                  K("i", {
                    id: "resetfilter",
                    onClick: Zt,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [Ct, j(_t)(j(st)("clear filters"))]
              ])
            ])) : Ot("", !0)
          ]),
          _: 1
        }, 8, ["meta", "title", "post-title", "help-url"]),
        K("div", Kh, [
          K("div", td, [
            !d.meta.is_popup && I.value.editable && U.value.haschangeperm ? (tt(), rt(De, { key: 0 }, [
              Tt((tt(), rt("span", ed, [
                K("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: wt,
                  innerHTML: j(_t)(j(st)("Save"))
                }, null, 8, nd)
              ])), [
                [Ct, j(_t)(j(st)("save changes"))]
              ]),
              Tt((tt(), rt("span", rd, [
                K("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: Ht,
                  innerHTML: j(_t)(j(st)("Undo"))
                }, null, 8, id)
              ])), [
                [Ct, j(_t)(j(st)("undo changes"))]
              ])
            ], 64)) : Ot("", !0)
          ]),
          K("div", od, [
            Bt(ot.$slots, "toolicons", {}, () => [
              I.value.hasTimeBuckets && !it.value ? (tt(), rt("div", ad, [
                Tt((tt(), rt("button", {
                  "data-bs-placement": "top",
                  class: So([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    X.value === "table" ? "active" : ""
                  ]),
                  type: "button",
                  id: "gridmode",
                  name: "mode",
                  onClick: lt[0] || (lt[0] = (ft) => St("table"))
                }, [...lt[5] || (lt[5] = [
                  K("span", {
                    class: "fa fa-table fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [Ct, j(_t)(j(st)("display table"))]
                ]),
                Tt((tt(), rt("button", {
                  "data-bs-placement": "top",
                  class: So([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    X.value === "graph" ? "active" : ""
                  ]),
                  type: "button",
                  id: "graphmode",
                  name: "mode",
                  onClick: lt[1] || (lt[1] = (ft) => St("graph"))
                }, [...lt[6] || (lt[6] = [
                  K("span", {
                    class: "fa fa-picture-o fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [Ct, j(_t)(j(st)("display graph"))]
                ])
              ])) : Ot("", !0),
              I.value.hasTimeBuckets ? Tt((tt(), rt("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: Qt,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...lt[7] || (lt[7] = [
                K("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [Ct, j(_t)(j(st)("set time horizon"))]
              ]) : Ot("", !0),
              I.value.editable && U.value.haschangeperm ? Tt((tt(), rt("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                onClick: Gt,
                "data-bs-placement": "top"
              }, [...lt[8] || (lt[8] = [
                K("span", {
                  id: "csvimport",
                  class: "fa fa-arrow-up"
                }, null, -1)
              ])])), [
                [Ct, j(_t)(j(st)("Import CSV or Excel file"))]
              ]) : Ot("", !0),
              Tt((tt(), rt("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: de,
                "data-bs-placement": "top"
              }, [...lt[9] || (lt[9] = [
                K("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [Ct, j(_t)(j(st)("export as CSV or Excel file"))]
              ]),
              Tt((tt(), rt("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: be,
                "data-bs-placement": "top"
              }, [...lt[10] || (lt[10] = [
                K("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [Ct, j(_t)(j(st)("customize"))]
              ])
            ]),
            Bt(ot.$slots, "toolicons-extra")
          ])
        ]),
        it.value ? (tt(), rt("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: $,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : Ot("", !0),
        lt[11] || (lt[11] = Lf('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ], 512);
    };
  }
}, sd = { class: "row mt-3" }, ld = { class: "col" }, cd = {
  key: 0,
  class: "col-auto d-flex ms-auto align-items-top"
}, fd = ["href"], jd = {
  __name: "TitleRow",
  props: {
    title: { type: String, required: !0 },
    post_title: { type: String, default: "" },
    helpUrl: { type: String, default: "" }
  },
  setup(d) {
    return (l, b) => {
      const A = li("tooltip");
      return tt(), rt("div", sd, [
        K("div", ld, [
          K("h1", null, [
            we(Wt(j(_t)(d.title)) + " " + Wt(d.post_title ? ": " + j(_t)(d.post_title) : "") + " ", 1),
            K("small", null, [
              Bt(l.$slots, "filter"),
              b[0] || (b[0] = we("   ", -1)),
              b[1] || (b[1] = K("span", { id: "curerror" }, null, -1))
            ])
          ])
        ]),
        d.helpUrl ? (tt(), rt("div", cd, [
          K("h1", null, [
            Tt((tt(), rt("a", {
              class: "ms-1",
              href: `/static/doc/${d.helpUrl}`,
              target: "_blank",
              "data-bs-placement": "top",
              "data-bs-offset": "0,7"
            }, [...b[2] || (b[2] = [
              K("span", { class: "fa fa-question" }, null, -1)
            ])], 8, fd)), [
              [A, j(_t)(j(st)("Help"))]
            ])
          ])
        ])) : Ot("", !0)
      ]);
    };
  }
}, hd = {
  key: 0,
  class: "alert alert-warning m-2",
  role: "alert"
}, $d = {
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
  setup(d, { expose: l, emit: b }) {
    const A = d, T = b, { el: B, renderer: $, error: I, mount: U, update: X, remount: it } = Qf({
      factory: (Y) => A.factory(Y),
      rendererOptions: () => A.rendererOptions,
      data: () => A.data,
      mountArgs: () => A.mountArgs,
      autoResize: A.autoResize,
      onMount: (Y) => {
        T("mounted", Y), T("ready", Y);
      },
      onUpdate: (Y) => T("updated", Y)
    });
    return rr(I, (Y) => {
      Y && T("error", Y);
    }), l({ el: B, renderer: $, mount: U, update: X, remount: it }), (Y, at) => (tt(), rt("div", {
      ref_key: "el",
      ref: B,
      class: "d3-chart",
      style: ws(d.style)
    }, [
      Bt(Y.$slots, "default"),
      j(I) ? (tt(), rt("div", hd, Wt(j(st)("Chart could not be rendered.")), 1)) : Ot("", !0)
    ], 4));
  }
}, dd = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, pd = ["href"], Ls = {
  __name: "NotFound",
  setup(d) {
    const l = qn(), b = xt(() => l.base);
    return (A, T) => (tt(), rt("div", dd, [
      we(Wt(j(st)("Page not found:")) + " " + Wt(A.$route.path) + ". ", 1),
      K("a", {
        href: b.value + "/",
        class: "text-decoration-underline ms-2"
      }, Wt(j(st)("Back to dashboard")), 9, pd)
    ]));
  }
}, gd = {
  key: 0,
  class: "text-center mt-5"
}, md = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Id = {
  __name: "GridReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(d) {
    const l = d, {
      meta: b,
      loading: A,
      error: T,
      isNotFound: B,
      reload: $,
      origin: I,
      search: U,
      title: X
    } = Ps(["grid", "pegging"]), it = xt(() => X.value ?? l.title ?? null);
    return (Y, at) => (tt(), rt("div", null, [
      j(A) ? (tt(), rt("div", gd, [...at[1] || (at[1] = [
        K("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : j(B) ? (tt(), si(Ls, { key: 1 })) : j(T) ? (tt(), rt("div", md, [
        we(Wt(j(st)("Failed to load this report.")) + " ", 1),
        K("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: at[0] || (at[0] = qo((...ct) => j($) && j($)(...ct), ["prevent"]))
        }, Wt(j(st)("Retry")), 1)
      ])) : j(b) ? (tt(), si(Gh, {
        key: 3,
        meta: j(b),
        origin: j(I),
        search: j(U),
        title: it.value,
        "post-title": d.postTitle,
        "help-url": d.helpUrl
      }, {
        save_undo_buttons: Oe((ct) => [
          Bt(Y.$slots, "save_undo_buttons", cn(fn(ct)))
        ]),
        toolicons: Oe((ct) => [
          Bt(Y.$slots, "toolicons", cn(fn(ct)))
        ]),
        "toolicons-extra": Oe((ct) => [
          Bt(Y.$slots, "toolicons-extra", cn(fn(ct)))
        ]),
        after_table: Oe((ct) => [
          Bt(Y.$slots, "after_table", cn(fn(ct)))
        ]),
        "empty-message": Oe((ct) => [
          Bt(Y.$slots, "empty-message", cn(fn(ct)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search", "title", "post-title", "help-url"])) : Ot("", !0)
    ]));
  }
}, vd = {
  key: 0,
  class: "text-center mt-5"
}, yd = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Bd = {
  __name: "PivotReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(d) {
    const l = d, {
      meta: b,
      loading: A,
      error: T,
      isNotFound: B,
      reload: $,
      origin: I,
      search: U,
      title: X
    } = Ps(["pivot"]), it = xt(() => X.value ?? l.title ?? null);
    return (Y, at) => (tt(), rt("div", null, [
      j(A) ? (tt(), rt("div", vd, [...at[1] || (at[1] = [
        K("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : j(B) ? (tt(), si(Ls, { key: 1 })) : j(T) ? (tt(), rt("div", yd, [
        we(Wt(j(st)("Failed to load this report.")) + " ", 1),
        K("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: at[0] || (at[0] = qo((...ct) => j($) && j($)(...ct), ["prevent"]))
        }, Wt(j(st)("Retry")), 1)
      ])) : j(b) ? (tt(), si(ud, {
        key: 3,
        meta: j(b),
        origin: j(I),
        search: j(U),
        title: it.value,
        "post-title": d.postTitle,
        "help-url": d.helpUrl
      }, {
        toolicons: Oe((ct) => [
          Bt(Y.$slots, "toolicons", cn(fn(ct)))
        ]),
        "toolicons-extra": Oe((ct) => [
          Bt(Y.$slots, "toolicons-extra", cn(fn(ct)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search", "title", "post-title", "help-url"])) : Ot("", !0)
    ]));
  }
};
export {
  $d as D3Chart,
  Rs as DetailHeader,
  nh as FormatterCreatorKey,
  Gh as FreppleGrid,
  ud as FrepplePivotGrid,
  Id as GridReportView,
  Ls as NotFound,
  eh as PivotRendererKey,
  Bd as PivotReportView,
  ls as THEME_BOOTSTRAP_ID,
  cs as THEME_FONTS_ID,
  jd as TitleRow,
  rh as TreeCreatorKey,
  Xe as apiFetch,
  xd as apiGet,
  Ss as apiPost,
  oh as applyGridColumnPreferences,
  To as applyGridPreferenceChanges,
  Ff as applyPreferenceEnvelope,
  ds as applyPreferencesPatch,
  Co as applyPreferencesResponse,
  hs as applyTheme,
  Fd as callWidget,
  _t as capfirst,
  Od as clearScopedSvgs,
  Zf as consumeEmbeddedBootstrap,
  se as d3,
  Ad as defineRouteTitle,
  Kf as fetchReportPreferences,
  Vf as formatTitle,
  As as getBranding,
  xs as getCsrfToken,
  $o as getEmbeddedBootstrap,
  zd as getRouteTitleFn,
  hn as graph,
  ci as i18nVersion,
  kd as interpolate,
  Ld as measureSingle,
  qd as measureWidth,
  th as normalizePermission,
  Md as onJsonResponse,
  Sd as preferenceVersionHeaders,
  Do as publishPreferences,
  ko as readSpaBootstrap,
  Cd as reloadCatalog,
  Of as resetReportGlobals,
  Ts as resolveRouteTitle,
  Rd as resolveSingleElement,
  Dd as resolveTargets,
  Nd as routeUrl,
  Hf as setDocumentTitle,
  Ed as setExactTitle,
  st as t,
  Qf as useD3Chart,
  Td as usePermissions,
  Pd as useProvidedCreator,
  Jf as useReportMeta,
  Ps as useReportScreen,
  qn as useSpaStore
};
