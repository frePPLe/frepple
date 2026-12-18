import { defineStore as Nf } from "pinia";
import { ref as fe, shallowRef as ii, onMounted as No, nextTick as To, watch as nr, toValue as ni, onBeforeUnmount as Ro, computed as Mt, inject as ai, resolveDirective as si, openBlock as tt, createElementBlock as rt, Fragment as De, createElementVNode as K, createTextVNode as _e, toDisplayString as Xt, renderSlot as Bt, withDirectives as Rt, unref as I, createCommentVNode as Ft, renderList as gs, normalizeClass as xo, createVNode as ms, withCtx as Oe, withModifiers as Po, vShow as Tf, normalizeStyle as vs, createStaticVNode as Rf, createBlock as ui, normalizeProps as cn, guardReactiveProps as fn } from "vue";
import { useRoute as ys, useRouter as _s } from "vue-router";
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
  const A = w && w.prefix || "", N = A && !(d === A || d.startsWith(A + "/")) ? A + (d.startsWith("/") ? d : "/" + d) : d, B = (l.method || "GET").toUpperCase(), j = {
    "X-Requested-With": "XMLHttpRequest",
    ...l.headers || {}
  };
  w && w.menuVersion != null && !j["X-Menu-Version"] && (j["X-Menu-Version"] = String(w.menuVersion)), l.body && !j["Content-Type"] && typeof l.body == "string" && (j["Content-Type"] = "application/json"), B !== "GET" && B !== "HEAD" && B !== "OPTIONS" && (j["X-CSRFToken"] = Pf());
  const F = await fetch(N, {
    credentials: "same-origin",
    ...l,
    method: B,
    headers: j
  });
  if (F.status === 401) {
    const W = F.headers.get("X-Login-URL"), it = window.location.pathname + window.location.search, X = (nt) => (nt || "").startsWith("/data/login/"), at = W ? new URL(W, window.location.origin) : null, ct = at ? at.pathname + at.search : null;
    throw X(window.location.pathname) && (!ct || X(at.pathname)) ? new Error("Session expired") : ct && ct === it ? new Error("Session expired") : (W ? window.location.href = W : window.location.reload(), new Error("Session expired"));
  }
  if (F.redirected && (F.headers.get("content-type") || "").toLowerCase().includes("text/html"))
    throw window.location.reload(), new Error("Session expired");
  if (!F.ok) {
    const W = await F.text().catch(() => ""), it = new Error(`Request failed (${F.status})`);
    it.status = F.status, it.detail = W;
    try {
      it.data = JSON.parse(W);
    } catch {
    }
    throw it;
  }
  if ((F.headers.get("content-type") || "").includes("application/json")) {
    const W = await F.json();
    return Lf(W, w), W;
  }
  return F.text();
}
function Sd(d, l = null, w = {}) {
  return Xe(d, { ...w, method: "GET" }, l);
}
function qf(d, l, w = null, A = {}) {
  return Xe(
    d,
    {
      ...A,
      method: "POST",
      body: typeof l == "string" ? l : JSON.stringify(l)
    },
    w
  );
}
const ss = "spa-theme-bootstrap", ls = "spa-theme-fonts";
function cs(d) {
  return `/static/${d.replace(/^\/+/, "")}`;
}
function fs(d) {
  if (!d || typeof document > "u") return;
  let l = document.getElementById(ss);
  l || (l = document.createElement("link"), l.id = ss, l.rel = "stylesheet", document.head.appendChild(l)), l.href = cs(`css/${d}/bootstrap.min.css`);
  let w = document.getElementById(ls);
  w || (w = document.createElement("link"), w.id = ls, w.rel = "stylesheet", document.head.appendChild(w)), w.href = cs(`css/${d}/fonts.css`);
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
function hs(d, l) {
  const w = d && typeof d == "object" ? d : {};
  if (!l || typeof l != "object") return w;
  for (const A of Object.keys(l)) {
    const N = l[A];
    if (N === null)
      delete w[A];
    else if (A === "favorites" && tr(N) && w.favorites && typeof w.favorites == "object") {
      const B = w.favorites;
      for (const j of Object.keys(B))
        Object.prototype.hasOwnProperty.call(N, j) || delete B[j];
      for (const j of Object.keys(N))
        B[j] = N[j];
      w.favorites = B;
    } else
      w[A] = N;
  }
  return w;
}
function kd(d, l) {
  const w = {};
  if (!d || !l) return w;
  const A = typeof d.getPreferenceVersion == "function" && d.getPreferenceVersion(l) || d.preferenceVersions && d.preferenceVersions[l];
  return A && (w["X-Preferences-Version"] = String(A)), w;
}
function Ff(d, l, w, A = {}) {
  if (!l || !w || typeof w != "object") return null;
  const N = Object.prototype.hasOwnProperty.call(w, "preferences"), B = N ? w.preferences : void 0;
  let j = d && d.preferences ? d.preferences[l] : void 0;
  if (N && d) {
    const F = d.preferences || {};
    if (B === null) {
      const U = { ...F };
      delete U[l], d.preferences = U, j = void 0;
    } else A.replace === !0 || !tr(B) || !tr(F[l]) ? (tr(B) && tr(F[l]) ? j = hs(F[l], B) : j = B, d.preferences = { ...F, [l]: j }) : (j = hs(F[l], B), d.preferences = { ...F, [l]: j });
  }
  if (d && w.preferences_version && (typeof d.setPreferenceVersion == "function" ? d.setPreferenceVersion(l, w.preferences_version) : d.preferenceVersions = {
    ...d.preferenceVersions || {},
    [l]: w.preferences_version
  }), N && typeof globalThis.document < "u" && typeof CustomEvent < "u")
    try {
      globalThis.document.dispatchEvent(
        new CustomEvent("preferences:synced", {
          detail: {
            preferenceKey: l,
            patch: B,
            document: j
          }
        })
      );
    } catch {
    }
  return j;
}
function ko(d, l, w, A) {
  if (!l) return null;
  const N = {};
  w !== void 0 && (N.preferences = w), A && (N.preferences_version = A);
  const B = Ff(d, l, N);
  if (w != null && (Lo({
    preferences: B || {},
    favorites: B && B.favorites || {}
  }), Object.prototype.hasOwnProperty.call(w, "favorites") && typeof globalThis.document < "u" && typeof CustomEvent < "u"))
    try {
      globalThis.document.dispatchEvent(new CustomEvent("favorites:refresh"));
    } catch {
    }
  return B;
}
function $f(d) {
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
    const A = w.getItem(Ms(d));
    if (!A) return null;
    const N = JSON.parse(A);
    return !N || typeof N != "object" || N.v !== 1 ? null : {
      username: typeof N.username == "string" ? N.username : "",
      crumbs: xs(N.breadcrumbs, l)
    };
  } catch {
    return null;
  }
}
function jf(d, l, w) {
  const A = qo();
  if (A)
    try {
      A.setItem(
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
function If() {
  const d = qo();
  if (d)
    try {
      const l = [];
      for (let w = 0; w < d.length; w += 1) {
        const A = d.key(w);
        A && A.startsWith(bs) && l.push(A);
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
const Ln = Nf("spa", {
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
      this.prefix = d.prefix || "", this.database = d.database || "default", this.user = d.user || {}, this.scenario = d.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...d.ui || {} }, this.menu = d.menu || [], this.menuVersion = d.menu_version || 0, this.webservice = d.webservice || this.webservice, this.horizon = d.horizon || this.horizon, this.unreadMessages = d.unread_messages || 0, this.messages = d.messages || [], this.preferences = d.preferences || this.preferences || {}, this.preferenceVersions = d.preferences_versions || this.preferenceVersions || {}, this.spaApps = d.spa_apps || d.spaApps || this.spaApps || [], this.appContext = d.app_context || d.appContext || this.appContext || {};
      const l = d.user && d.user.username || "", w = Co(d.database);
      w && w.username && w.username !== l ? (If(), this.breadcrumbs = []) : w && (!this.breadcrumbs || this.breadcrumbs.length === 0) && (this.breadcrumbs = w.crumbs.filter(
        (A) => this._crumbBelongsHere(A.url)
      )), fs(this.ui.theme), this.breadcrumbsByScenario = {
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
      this.ui = { ...this.ui, theme: d }, fs(d);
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
      const w = d.charAt(0).toUpperCase() + d.slice(1), A = this.breadcrumbs.slice(), N = A.findIndex(
        (B) => B.title.toLowerCase() === w.toLowerCase()
      );
      if (N !== -1)
        A.splice(N, 1), A.push({ title: w, url: l });
      else
        for (A.push({ title: w, url: l }); A.length > ws; ) A.shift();
      this.breadcrumbs = A, this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: A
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
      this.isAuthenticated && jf(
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
      this.user = l.user || this.user, this.preferences = $f(l.preferences), this.preferenceVersions = { ...l.preferences_versions || {} }, this.horizon = l.horizon || this.horizon, this.menu = l.menu || [], this.menuVersion = l.menu_version || 0, this.spaApps = l.spa_apps || [], this.appContext = l.app_context || l.appContext || {}, this.webservice = l.webservice || this.webservice, l.theme && this.setTheme(l.theme);
      const w = this.scenario && this.scenario.available || [];
      this.scenario = {
        ...this.scenario || {},
        current: w.find((F) => F.name === d) || {
          name: d,
          tag: d
        }
      }, this.reportMeta = {};
      const A = [
        ...(this.breadcrumbsByScenario || {})[d] || []
      ];
      let N = [];
      if (!A.length) {
        const F = Co(l.database || d), U = l.user && l.user.username || "";
        F && (!F.username || F.username === U) && (N = F.crumbs);
      }
      const B = A.length ? A : N;
      this.breadcrumbs = B, this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [d]: B
      };
      try {
        await this.refreshUnread();
      } catch {
      }
      const j = B.length ? B[B.length - 1] : null;
      return { target: j && j.url || `${this.prefix || ""}/` || "/" };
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
        for (const A of Object.keys(d))
          w[A] = { ...w[A] || {}, ...d[A] || {} };
        this.preferences = w;
      }
      return l;
    }
  }
}), li = fe(0);
function st(d) {
  return d ? (li.value, typeof window < "u" && typeof window.gettext == "function" ? window.gettext(d) : d) : "";
}
function Cd(d, l) {
  return li.value, typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(d, l) : d;
}
function yt(d) {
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
function Hf(d, l) {
  const w = typeof l == "string" && l.trim() ? l.trim() : Ss, A = typeof d == "string" ? d.trim() : "";
  return A ? `${yt(A)} - ${w}` : w;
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
  const A = (typeof d == "string" ? d.trim() : "") || ks(l);
  try {
    typeof document < "u" && document.title !== A && (document.title = A);
  } catch {
  }
  return A;
}
function Gf(d) {
  return d && d.__esModule && Object.prototype.hasOwnProperty.call(d, "default") ? d.default : d;
}
var Mo = { exports: {} }, ds;
function Yf() {
  return ds || (ds = 1, (function(d) {
    (function() {
      var l = {
        version: "3.5.17"
      }, w = [].slice, A = function(t) {
        return w.call(t);
      }, N = this.document;
      function B(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function j(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (N)
        try {
          A(N.documentElement.childNodes)[0].nodeType;
        } catch {
          A = function(e) {
            for (var n = e.length, r = new Array(n); n--; ) r[n] = e[n];
            return r;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), N)
        try {
          N.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var F = this.Element.prototype, U = F.setAttribute, W = F.setAttributeNS, it = this.CSSStyleDeclaration.prototype, X = it.setProperty;
          F.setAttribute = function(e, n) {
            U.call(this, e, n + "");
          }, F.setAttributeNS = function(e, n, r) {
            W.call(this, e, n, r + "");
          }, it.setProperty = function(e, n, r) {
            X.call(this, e, n + "", r);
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
      function Nt(t) {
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
      var qt = Nt(at);
      l.bisectLeft = qt.left, l.bisect = l.bisectRight = qt.right, l.bisector = function(t) {
        return Nt(t.length === 1 ? function(e, n) {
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
        for (var e = -1, n = l.min(t, At), r = new Array(n); ++e < n; )
          for (var i = -1, o, u = r[e] = new Array(o); ++i < o; )
            u[i] = t[i][e];
        return r;
      };
      function At(t) {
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
      var H = Math.abs;
      l.range = function(t, e, n) {
        if (arguments.length < 3 && (n = 1, arguments.length < 2 && (e = t, t = 0)), (e - t) / n === 1 / 0) throw new Error("infinite range");
        var r = [], i = St(H(n)), o = -1, u;
        if (t *= i, e *= i, n *= i, n < 0) for (; (u = t + n * ++o) > e; ) r.push(u / i);
        else for (; (u = t + n * ++o) < e; ) r.push(u / i);
        return r;
      };
      function St(t) {
        for (var e = 1; t * e % 1; ) e *= 10;
        return e;
      }
      function kt(t, e) {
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
      var Wt = "__proto__", we = "\0";
      kt(wt, {
        has: Vt,
        get: function(t) {
          return this._[he(t)];
        },
        set: function(t, e) {
          return this._[he(t)] = e;
        },
        remove: Qt,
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
      function he(t) {
        return (t += "") === Wt || t[0] === we ? we + t : t;
      }
      function be(t) {
        return (t += "")[0] === we ? t.slice(1) : t;
      }
      function Vt(t) {
        return he(t) in this._;
      }
      function Qt(t) {
        return (t = he(t)) in this._ && delete this._[t];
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
      kt(Fe, {
        has: Vt,
        add: function(t) {
          return this._[he(t += "")] = !0, t;
        },
        remove: Qt,
        values: dn,
        size: pn,
        empty: gn,
        forEach: function(t) {
          for (var e in this._) t.call(this, be(e));
        }
      }), l.behavior = {};
      function Lt(t) {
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
      function jt() {
        l.event.preventDefault();
      }
      function ie() {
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
        return mn(t, _t), t;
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
        return l.select(N.documentElement);
      };
      var _t = l.selection.prototype = [];
      _t.select = function(t) {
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
      _t.selectAll = function(t) {
        var e = [], n, r;
        t = rr(t);
        for (var i = -1, o = this.length; ++i < o; )
          for (var u = this[i], a = -1, s = u.length; ++a < s; )
            (r = u[a]) && (e.push(n = A(t.call(r, r.__data__, a, i))), n.parentNode = r);
        return Me(e);
      };
      function rr(t) {
        return typeof t == "function" ? t : function() {
          return Dn(t, this);
        };
      }
      var Q = "http://www.w3.org/1999/xhtml", G = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: Q,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      l.ns = {
        prefix: G,
        qualify: function(t) {
          var e = t.indexOf(":"), n = t;
          return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), G.hasOwnProperty(n) ? {
            space: G[n],
            local: t
          } : t;
        }
      }, _t.attr = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node();
            return t = l.ns.qualify(t), t.local ? n.getAttributeNS(t.space, t.local) : n.getAttribute(t);
          }
          for (e in t) this.each(mt(e, t[e]));
          return this;
        }
        return this.each(mt(t, e));
      };
      function mt(t, e) {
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
      function bt(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      _t.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node(), r = (t = gt(t)).length, i = -1;
            if (e = n.classList) {
              for (; ++i < r; ) if (!e.contains(t[i])) return !1;
            } else
              for (e = n.getAttribute("class"); ++i < r; ) if (!$e(t[i]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(vt(e, t[e]));
          return this;
        }
        return this.each(vt(t, e));
      };
      function $e(t) {
        return new RegExp("(?:^|\\s+)" + l.requote(t) + "(?:\\s+|$)", "g");
      }
      function gt(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function vt(t, e) {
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
        var e = $e(t);
        return function(n, r) {
          if (i = n.classList) return r ? i.add(t) : i.remove(t);
          var i = n.getAttribute("class") || "";
          r ? (e.lastIndex = 0, e.test(i) || n.setAttribute("class", bt(i + " " + t))) : n.setAttribute("class", bt(i.replace(e, " ")));
        };
      }
      _t.style = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = "");
            for (n in t) this.each(Kt(n, t[n], e));
            return this;
          }
          if (r < 2) {
            var i = this.node();
            return j(i).getComputedStyle(i, null).getPropertyValue(t);
          }
          n = "";
        }
        return this.each(Kt(t, e, n));
      };
      function Kt(t, e, n) {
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
      _t.property = function(t, e) {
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
      _t.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.textContent = e ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, _t.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.innerHTML = e ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, _t.append = function(t) {
        return t = te(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function te(t) {
        function e() {
          var r = this.ownerDocument, i = this.namespaceURI;
          return i === Q && r.documentElement.namespaceURI === Q ? r.createElement(t) : r.createElementNS(i, t);
        }
        function n() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = l.ns.qualify(t)).local ? n : e;
      }
      _t.insert = function(t, e) {
        return t = te(t), e = yn(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, _t.remove = function() {
        return this.each(_n);
      };
      function _n() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      _t.data = function(t, e) {
        var n = -1, r = this.length, i, o;
        if (!arguments.length) {
          for (t = new Array(r = (i = this[0]).length); ++n < r; )
            (o = i[n]) && (t[n] = o.__data__);
          return t;
        }
        function u(f, h) {
          var p, v = f.length, M = h.length, g = Math.min(v, M), m = new Array(M), y = new Array(M), x = new Array(v), _, b;
          if (e) {
            var E = new wt(), C = new Array(v), k;
            for (p = -1; ++p < v; )
              (_ = f[p]) && (E.has(k = e.call(_, _.__data__, p)) ? x[p] = _ : E.set(k, _), C[p] = k);
            for (p = -1; ++p < M; )
              (_ = E.get(k = e.call(h, b = h[p], p))) ? _ !== !0 && (m[p] = _, _.__data__ = b) : y[p] = On(b), E.set(k, !0);
            for (p = -1; ++p < v; )
              p in C && E.get(C[p]) !== !0 && (x[p] = f[p]);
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
        var a = Io([]), s = Me([]), c = Me([]);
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
      _t.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, _t.filter = function(t) {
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
      _t.order = function() {
        for (var t = -1, e = this.length; ++t < e; )
          for (var n = this[t], r = n.length - 1, i = n[r], o; --r >= 0; )
            (o = n[r]) && (i && i !== o.nextSibling && i.parentNode.insertBefore(o, i), i = o);
        return this;
      }, _t.sort = function(t) {
        t = Ps.apply(this, arguments);
        for (var e = -1, n = this.length; ++e < n; ) this[e].sort(t);
        return this.order();
      };
      function Ps(t) {
        return arguments.length || (t = at), function(e, n) {
          return e && n ? t(e.__data__, n.__data__) : !e - !n;
        };
      }
      _t.each = function(t) {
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
      _t.call = function(t) {
        var e = A(arguments);
        return t.apply(e[0] = this, e), this;
      }, _t.empty = function() {
        return !this.node();
      }, _t.node = function() {
        for (var t = 0, e = this.length; t < e; t++)
          for (var n = this[t], r = 0, i = n.length; r < i; r++) {
            var o = n[r];
            if (o) return o;
          }
        return null;
      }, _t.size = function() {
        var t = 0;
        return Ne(this, function() {
          ++t;
        }), t;
      };
      function Io(t) {
        return mn(t, Te), t;
      }
      var Te = [];
      l.selection.enter = Io, l.selection.enter.prototype = Te, Te.append = _t.append, Te.empty = _t.empty, Te.node = _t.node, Te.call = _t.call, Te.size = _t.size, Te.select = function(t) {
        for (var e = [], n, r, i, o, u, a = -1, s = this.length; ++a < s; ) {
          i = (o = this[a]).update, e.push(n = []), n.parentNode = o.parentNode;
          for (var c = -1, f = o.length; ++c < f; )
            (u = o[c]) ? (n.push(i[c] = r = t.call(o.parentNode, u.__data__, c, a)), r.__data__ = u.__data__) : n.push(null);
        }
        return Me(e);
      }, Te.insert = function(t, e) {
        return arguments.length < 2 && (e = Ls(this)), _t.insert.call(this, t, e);
      };
      function Ls(t) {
        var e, n;
        return function(r, i, o) {
          var u = t[o].update, a = u.length, s;
          for (o != n && (n = o, e = 0), i >= e && (e = i + 1); !(s = u[e]) && ++e < a; ) ;
          return s;
        };
      }
      l.select = function(t) {
        var e;
        return typeof t == "string" ? (e = [qn(t, N)], e.parentNode = N.documentElement) : (e = [t], e.parentNode = B(t)), Me([e]);
      }, l.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = A(Dn(t, N)), e.parentNode = N.documentElement) : (e = A(t), e.parentNode = null), Me([e]);
      }, _t.on = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = !1);
            for (n in t) this.each(Bo(n, t[n], e));
            return this;
          }
          if (r < 2) return (r = this.node()["__on" + t]) && r._;
          n = !1;
        }
        return this.each(Bo(t, e, n));
      };
      function Bo(t, e, n) {
        var r = "__on" + t, i = t.indexOf("."), o = Uo;
        i > 0 && (t = t.slice(0, i));
        var u = fi.get(t);
        u && (t = u, o = qs);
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
      var fi = l.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      N && fi.forEach(function(t) {
        "on" + t in N && fi.remove(t);
      });
      function Uo(t, e) {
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
      function qs(t, e) {
        var n = Uo(t, e);
        return function(r) {
          var i = this, o = r.relatedTarget;
          (!o || o !== i && !(o.compareDocumentPosition(i) & 8)) && n.call(i, r);
        };
      }
      var We, Ds = 0;
      function ir(t) {
        var e = ".dragsuppress-" + ++Ds, n = "click" + e, r = l.select(j(t)).on("touchmove" + e, jt).on("dragstart" + e, jt).on("selectstart" + e, jt);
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
              jt(), a();
            }, !0), setTimeout(a, 0);
          }
        };
      }
      l.mouse = function(t) {
        return di(t, ie());
      };
      var hi = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function di(t, e) {
        e.changedTouches && (e = e.changedTouches[0]);
        var n = t.ownerSVGElement || t;
        if (n.createSVGPoint) {
          var r = n.createSVGPoint();
          if (hi < 0) {
            var i = j(t);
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
        if (arguments.length < 3 && (n = e, e = ie().changedTouches), e) {
          for (var r = 0, i = e.length, o; r < i; ++r)
            if ((o = e[r]).identifier === n)
              return di(t, o);
        }
      }, l.behavior.drag = function() {
        var t = Ee(i, "drag", "dragstart", "dragend"), e = null, n = o(ft, l.mouse, j, "mousemove", "mouseup"), r = o(Os, l.touch, Lt, "touchmove", "touchend");
        function i() {
          this.on("mousedown.drag", n).on("touchstart.drag", r);
        }
        function o(u, a, s, c, f) {
          return function() {
            var h = this, p = l.event.target.correspondingElement || l.event.target, v = h.parentNode, M = t.of(h, arguments), g = 0, m = u(), y = ".drag" + (m == null ? "" : "-" + m), x, _ = l.select(s(p)).on(c + y, C).on(f + y, k), b = ir(p), E = a(v, m);
            e ? (x = e.apply(h, arguments), x = [x.x - E[0], x.y - E[1]]) : x = [0, 0], M({
              type: "dragstart"
            });
            function C() {
              var S = a(v, m), R, L;
              S && (R = S[0] - E[0], L = S[1] - E[1], g |= R | L, E = S, M({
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
      function Os() {
        return l.event.changedTouches[0].identifier;
      }
      l.touches = function(t, e) {
        return arguments.length < 2 && (e = ie().touches), e ? A(e).map(function(n) {
          var r = di(t, n);
          return r.identifier = n.identifier, r;
        }) : [];
      };
      var Y = 1e-6, or = Y * Y, dt = Math.PI, oe = 2 * dt, Fs = oe - Y, Dt = dt / 2, ht = dt / 180, Pt = 180 / dt;
      function Ho(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function pi(t, e, n) {
        return (e[0] - t[0]) * (n[1] - t[1]) - (e[1] - t[1]) * (n[0] - t[0]);
      }
      function Vo(t) {
        return t > 1 ? 0 : t < -1 ? dt : Math.acos(t);
      }
      function je(t) {
        return t > 1 ? Dt : t < -1 ? -Dt : Math.asin(t);
      }
      function $s(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function Go(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function js(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function Yo(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var $n = Math.SQRT2, gi = 2, Xo = 4;
      l.interpolateZoom = function(t, e) {
        var n = t[0], r = t[1], i = t[2], o = e[0], u = e[1], a = e[2], s = o - n, c = u - r, f = s * s + c * c, h, p;
        if (f < or)
          p = Math.log(a / i) / $n, h = function(x) {
            return [n + x * s, r + x * c, i * Math.exp($n * x * p)];
          };
        else {
          var v = Math.sqrt(f), M = (a * a - i * i + Xo * f) / (2 * i * gi * v), g = (a * a - i * i - Xo * f) / (2 * a * gi * v), m = Math.log(Math.sqrt(M * M + 1) - M), y = Math.log(Math.sqrt(g * g + 1) - g);
          p = (y - m) / $n, h = function(x) {
            var _ = x * p, b = Go(m), E = i / (gi * v) * (b * js($n * _ + m) - $s(m));
            return [n + E * s, r + E * c, i * b / Go($n * _ + m)];
          };
        }
        return h.duration = p * 1e3, h;
      }, l.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, r, i = [960, 500], o = Wo, u = 250, a = 0, s = "mousedown.zoom", c = "mousemove.zoom", f = "mouseup.zoom", h, p = "touchstart.zoom", v, M = Ee(_, "zoomstart", "zoom", "zoomend"), g, m, y, x;
        mi || (mi = "onwheel" in N ? (ar = function() {
          return -l.event.deltaY * (l.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in N ? (ar = function() {
          return l.event.wheelDelta;
        }, "mousewheel") : (ar = function() {
          return -l.event.detail;
        }, "MozMousePixelScroll"));
        function _(T) {
          T.on(s, $).on(mi + ".zoom", P).on("dblclick.zoom", D).on(p, z);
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
              var ut = i[0], pt = i[1], xt = n ? n[0] : ut / 2, Tt = n ? n[1] : pt / 2, Gt = l.interpolateZoom([(xt - t.x) / t.k, (Tt - t.y) / t.k, ut / t.k], [(xt - Z.x) / Z.k, (Tt - Z.y) / Z.k, ut / Z.k]);
              return function(Jt) {
                var Yt = Gt(Jt), ne = ut / Yt[2];
                this.__chart__ = t = {
                  x: xt - Yt[0] * ne,
                  y: Tt - Yt[1] * ne,
                  k: ne
                }, V(q);
              };
            }).each("interrupt.zoom", function() {
              O(q);
            }).each("end.zoom", function() {
              O(q);
            }) : (this.__chart__ = t, L(q), V(q), O(q));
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
          return arguments.length ? (o = T == null ? Wo : [+T[0], +T[1]], _) : o;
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
        function E(T) {
          return [T[0] * t.k + t.x, T[1] * t.k + t.y];
        }
        function C(T) {
          t.k = Math.max(o[0], Math.min(o[1], T));
        }
        function k(T, q) {
          q = E(q), t.x += T[0] - q[0], t.y += T[1] - q[1];
        }
        function S(T, q, Z, ut) {
          T.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, C(Math.pow(2, ut)), k(n = q, Z), T = l.select(T), u > 0 && (T = T.transition().duration(u)), T.call(_.event);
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
        function V(T) {
          R(), T({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function O(T) {
          --a || (T({
            type: "zoomend"
          }), n = null);
        }
        function $() {
          var T = this, q = M.of(T, arguments), Z = 0, ut = l.select(j(T)).on(c, Tt).on(f, Gt), pt = b(l.mouse(T)), xt = ir(T);
          Zr.call(T), L(q);
          function Tt() {
            Z = 1, k(l.mouse(T), pt), V(q);
          }
          function Gt() {
            ut.on(c, null).on(f, null), xt(Z), O(q);
          }
        }
        function z() {
          var T = this, q = M.of(T, arguments), Z = {}, ut = 0, pt, xt = ".zoom-" + l.event.changedTouches[0].identifier, Tt = "touchmove" + xt, Gt = "touchend" + xt, Jt = [], Yt = l.select(T), ne = ir(T);
          re(), L(q), Yt.on(s, null).on(p, re);
          function Ht() {
            var ye = l.touches(T);
            return pt = t.k, ye.forEach(function(It) {
              It.identifier in Z && (Z[It.identifier] = b(It));
            }), ye;
          }
          function re() {
            var ye = l.event.target;
            l.select(ye).on(Tt, sn).on(Gt, zf), Jt.push(ye);
            for (var It = l.event.changedTouches, le = 0, Ce = It.length; le < Ce; ++le)
              Z[It[le].identifier] = null;
            var ce = Ht(), Pn = Date.now();
            if (ce.length === 1) {
              if (Pn - v < 500) {
                var ln = ce[0];
                S(T, ln, Z[ln.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), jt();
              }
              v = Pn;
            } else if (ce.length > 1) {
              var ln = ce[0], Ye = ce[1], ei = ln[0] - Ye[0], us = ln[1] - Ye[1];
              ut = ei * ei + us * us;
            }
          }
          function sn() {
            var ye = l.touches(T), It, le, Ce, ce;
            Zr.call(T);
            for (var Pn = 0, ln = ye.length; Pn < ln; ++Pn, ce = null)
              if (Ce = ye[Pn], ce = Z[Ce.identifier]) {
                if (le) break;
                It = Ce, le = ce;
              }
            if (ce) {
              var Ye = (Ye = Ce[0] - It[0]) * Ye + (Ye = Ce[1] - It[1]) * Ye, ei = ut && Math.sqrt(Ye / ut);
              It = [(It[0] + Ce[0]) / 2, (It[1] + Ce[1]) / 2], le = [(le[0] + ce[0]) / 2, (le[1] + ce[1]) / 2], C(ei * pt);
            }
            v = null, k(It, le), V(q);
          }
          function zf() {
            if (l.event.touches.length) {
              for (var ye = l.event.changedTouches, It = 0, le = ye.length; It < le; ++It)
                delete Z[ye[It].identifier];
              for (var Ce in Z)
                return void Ht();
            }
            l.selectAll(Jt).on(xt, null), Yt.on(s, $).on(p, z), ne(), O(q);
          }
        }
        function P() {
          var T = M.of(this, arguments);
          h ? clearTimeout(h) : (Zr.call(this), e = b(n = r || l.mouse(this)), L(T)), h = setTimeout(function() {
            h = null, O(T);
          }, 50), jt(), C(Math.pow(2, ar() * 2e-3) * t.k), k(n, e), V(T);
        }
        function D() {
          var T = l.mouse(this), q = Math.log(t.k) / Math.LN2;
          S(this, T, b(T), l.event.shiftKey ? Math.ceil(q) - 1 : Math.floor(q) + 1);
        }
        return l.rebind(_, M, "on");
      };
      var Wo = [0, 1 / 0], ar, mi;
      l.color = Qe;
      function Qe() {
      }
      Qe.prototype.toString = function() {
        return this.rgb() + "";
      }, l.hsl = xe;
      function xe(t, e, n) {
        return this instanceof xe ? (this.h = +t, this.s = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof xe ? new xe(t.h, t.s, t.l) : na("" + t, ra, xe) : new xe(t, e, n);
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
        return new ee(u(t + 120), u(t), u(t - 120));
      }
      l.hcl = de;
      function de(t, e, n) {
        return this instanceof de ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof de ? new de(t.h, t.c, t.l) : t instanceof pe ? ta(t.l, t.a, t.b) : ta((t = ia((t = l.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new de(t, e, n);
      }
      var _i = de.prototype = new Qe();
      _i.brighter = function(t) {
        return new de(this.h, this.c, Math.min(100, this.l + ur * (arguments.length ? t : 1)));
      }, _i.darker = function(t) {
        return new de(this.h, this.c, Math.max(0, this.l - ur * (arguments.length ? t : 1)));
      }, _i.rgb = function() {
        return wi(this.h, this.c, this.l).rgb();
      };
      function wi(t, e, n) {
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new pe(n, Math.cos(t *= ht) * e, Math.sin(t) * e);
      }
      l.lab = pe;
      function pe(t, e, n) {
        return this instanceof pe ? (this.l = +t, this.a = +e, void (this.b = +n)) : arguments.length < 2 ? t instanceof pe ? new pe(t.l, t.a, t.b) : t instanceof de ? wi(t.h, t.c, t.l) : ia((t = ee(t)).r, t.g, t.b) : new pe(t, e, n);
      }
      var ur = 18, Qo = 0.95047, Zo = 1, Jo = 1.08883, bi = pe.prototype = new Qe();
      bi.brighter = function(t) {
        return new pe(Math.min(100, this.l + ur * (arguments.length ? t : 1)), this.a, this.b);
      }, bi.darker = function(t) {
        return new pe(Math.max(0, this.l - ur * (arguments.length ? t : 1)), this.a, this.b);
      }, bi.rgb = function() {
        return Ko(this.l, this.a, this.b);
      };
      function Ko(t, e, n) {
        var r = (t + 16) / 116, i = r + e / 500, o = r - n / 200;
        return i = Mi(i) * Qo, r = Mi(r) * Zo, o = Mi(o) * Jo, new ee(Si(3.2404542 * i - 1.5371385 * r - 0.4985314 * o), Si(-0.969266 * i + 1.8760108 * r + 0.041556 * o), Si(0.0556434 * i - 0.2040259 * r + 1.0572252 * o));
      }
      function ta(t, e, n) {
        return t > 0 ? new de(Math.atan2(n, e) * Pt, Math.sqrt(e * e + n * n), t) : new de(NaN, NaN, t);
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
      l.rgb = ee;
      function ee(t, e, n) {
        return this instanceof ee ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~n)) : arguments.length < 2 ? t instanceof ee ? new ee(t.r, t.g, t.b) : na("" + t, ee, yi) : new ee(t, e, n);
      }
      function ea(t) {
        return new ee(t >> 16, t >> 8 & 255, t & 255);
      }
      function sr(t) {
        return ea(t) + "";
      }
      var lr = ee.prototype = new Qe();
      lr.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, n = this.g, r = this.b, i = 30;
        return !e && !n && !r ? new ee(i, i, i) : (e && e < i && (e = i), n && n < i && (n = i), r && r < i && (r = i), new ee(Math.min(255, e / t), Math.min(255, n / t), Math.min(255, r / t)));
      }, lr.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new ee(t * this.r, t * this.g, t * this.b);
      }, lr.hsl = function() {
        return ra(this.r, this.g, this.b);
      }, lr.toString = function() {
        return "#" + wn(this.r) + wn(this.g) + wn(this.b);
      };
      function wn(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function na(t, e, n) {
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
      function ra(t, e, n) {
        var r = Math.min(t /= 255, e /= 255, n /= 255), i = Math.max(t, e, n), o = i - r, u, a, s = (i + r) / 2;
        return o ? (a = s < 0.5 ? o / (i + r) : o / (2 - i - r), t == i ? u = (e - n) / o + (e < n ? 6 : 0) : e == i ? u = (n - t) / o + 2 : u = (t - e) / o + 4, u *= 60) : (u = NaN, a = s > 0 && s < 1 ? 0 : u), new xe(u, a, s);
      }
      function ia(t, e, n) {
        t = ki(t), e = ki(e), n = ki(n);
        var r = xi((0.4124564 * t + 0.3575761 * e + 0.1804375 * n) / Qo), i = xi((0.2126729 * t + 0.7151522 * e + 0.072175 * n) / Zo), o = xi((0.0193339 * t + 0.119192 * e + 0.9503041 * n) / Jo);
        return pe(116 * i - 16, 500 * (r - i), 200 * (i - o));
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
        cr.set(t, ea(e));
      });
      function zt(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      l.functor = zt, l.xhr = Ei(Lt);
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
          if (!f && Bs(a) || f >= 200 && f < 300 || f === 304) {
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
        }, l.rebind(i, o, "on"), r == null ? i : i.get(Is(r));
      }
      function Is(t) {
        return t.length === 1 ? function(e, n) {
          t(e == null ? n : null);
        } : t;
      }
      function Bs(t) {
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
      var hr, dr, pr, gr, oa = this[lt(this, "requestAnimationFrame")] || function(t) {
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
        return dr ? dr.n = o : hr = o, dr = o, pr || (gr = clearTimeout(gr), pr = 1, oa(Ai)), o;
      }
      function Ai() {
        var t = aa(), e = ua() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(gr), gr = setTimeout(Ai, e)), pr = 0) : (pr = 1, oa(Ai));
      }
      l.timer.flush = function() {
        aa(), ua();
      };
      function aa() {
        for (var t = Date.now(), e = hr; e; )
          t >= e.t && e.c(t - e.t) && (e.c = null), e = e.n;
        return t;
      }
      function ua() {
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
      var Us = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Hs);
      l.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = l.round(t, zi(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), Us[8 + n / 3];
      };
      function Hs(t, e) {
        var n = Math.pow(10, H(8 - e) * 3);
        return {
          scale: e > 8 ? function(r) {
            return r / n;
          } : function(r) {
            return r * n;
          },
          symbol: t
        };
      }
      function Vs(t) {
        var e = t.decimal, n = t.thousands, r = t.grouping, i = t.currency, o = r && n ? function(u, a) {
          for (var s = u.length, c = [], f = 0, h = r[0], p = 0; s > 0 && h > 0 && (p + h + 1 > a && (h = Math.max(1, a - p)), c.push(u.substring(s -= h, s + h)), !((p += h + 1) > a)); )
            h = r[f = (f + 1) % r.length];
          return c.reverse().join(n);
        } : Lt;
        return function(u) {
          var a = sa.exec(u), s = a[1] || " ", c = a[2] || ">", f = a[3] || "-", h = a[4] || "", p = a[5], v = +a[6], M = a[7], g = a[8], m = a[9], y = 1, x = "", _ = "", b = !1, E = !0;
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
              b = !0, g = 0;
              break;
            case "s":
              y = -1, m = "r";
              break;
          }
          h === "$" && (x = i[0], _ = i[1]), m == "r" && !g && (m = "g"), g != null && (m == "g" ? g = Math.max(1, Math.min(21, g)) : (m == "e" || m == "f") && (g = Math.max(0, Math.min(20, g)))), m = Gs.get(m) || Ys;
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
            var V = k.lastIndexOf("."), O, $;
            if (V < 0) {
              var z = E ? k.lastIndexOf("e") : -1;
              z < 0 ? (O = k, $ = "") : (O = k.substring(0, z), $ = k.substring(z));
            } else
              O = k.substring(0, V), $ = e + k.substring(V + 1);
            !p && M && (O = o(O, 1 / 0));
            var P = x.length + O.length + $.length + (C ? 0 : R.length), D = P < v ? new Array(P = v - P + 1).join(s) : "";
            return C && (O = o(D + O, D.length ? v - $.length : 1 / 0)), R += x, k = O + $, (c === "<" ? R + k + D : c === ">" ? D + R + k : c === "^" ? D.substring(0, P >>= 1) + R + k + D.substring(P) : R + (C ? k : D + k)) + S;
          };
        };
      }
      var sa = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Gs = l.map({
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
      function Ys(t) {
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
      function Xs(t) {
        var e = t.dateTime, n = t.date, r = t.time, i = t.periods, o = t.days, u = t.shortDays, a = t.months, s = t.shortMonths;
        function c(z) {
          var P = z.length;
          function D(T) {
            for (var q = [], Z = -1, ut = 0, pt, xt, Tt; ++Z < P; )
              z.charCodeAt(Z) === 37 && (q.push(z.slice(ut, Z)), (xt = la[pt = z.charAt(++Z)]) != null && (pt = z.charAt(++Z)), (Tt = b[pt]) && (pt = Tt(T, xt ?? (pt === "e" ? " " : "0"))), q.push(pt), ut = Z + 1);
            return q.push(z.slice(ut, Z)), q.join("");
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
            }, Z = f(q, z, T, 0);
            if (Z != T.length) return null;
            "p" in q && (q.H = q.H % 12 + q.p * 12);
            var ut = q.Z != null && Ut !== Re, pt = new (ut ? Re : Ut)();
            return "j" in q ? pt.setFullYear(q.y, 0, q.j) : "W" in q || "U" in q ? ("w" in q || (q.w = "W" in q ? 1 : 0), pt.setFullYear(q.y, 0, 1), pt.setFullYear(q.y, 0, "W" in q ? (q.w + 6) % 7 + q.W * 7 - (pt.getDay() + 5) % 7 : q.w + q.U * 7 - (pt.getDay() + 6) % 7)) : pt.setFullYear(q.y, q.m, q.d), pt.setHours(q.H + (q.Z / 100 | 0), q.M + q.Z % 100, q.S, q.L), ut ? pt._ : pt;
          }, D.toString = function() {
            return z;
          }, D;
        }
        function f(z, P, D, T) {
          for (var q, Z, ut, pt = 0, xt = P.length, Tt = D.length; pt < xt; ) {
            if (T >= Tt) return -1;
            if (q = P.charCodeAt(pt++), q === 37) {
              if (ut = P.charAt(pt++), Z = E[ut in la ? P.charAt(pt++) : ut], !Z || (T = Z(z, D, T)) < 0) return -1;
            } else if (q != D.charCodeAt(T++))
              return -1;
          }
          return T;
        }
        c.utc = function(z) {
          var P = c(z);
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
        }, c.multi = c.utc.multi = ll;
        var h = l.map(), p = yr(o), v = _r(o), M = yr(u), g = _r(u), m = yr(a), y = _r(a), x = yr(s), _ = _r(s);
        i.forEach(function(z, P) {
          h.set(z.toLowerCase(), P);
        });
        var b = {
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
          d: function(z, P) {
            return Zt(z.getDate(), P, 2);
          },
          e: function(z, P) {
            return Zt(z.getDate(), P, 2);
          },
          H: function(z, P) {
            return Zt(z.getHours(), P, 2);
          },
          I: function(z, P) {
            return Zt(z.getHours() % 12 || 12, P, 2);
          },
          j: function(z, P) {
            return Zt(1 + J.dayOfYear(z), P, 3);
          },
          L: function(z, P) {
            return Zt(z.getMilliseconds(), P, 3);
          },
          m: function(z, P) {
            return Zt(z.getMonth() + 1, P, 2);
          },
          M: function(z, P) {
            return Zt(z.getMinutes(), P, 2);
          },
          p: function(z) {
            return i[+(z.getHours() >= 12)];
          },
          S: function(z, P) {
            return Zt(z.getSeconds(), P, 2);
          },
          U: function(z, P) {
            return Zt(J.sundayOfYear(z), P, 2);
          },
          w: function(z) {
            return z.getDay();
          },
          W: function(z, P) {
            return Zt(J.mondayOfYear(z), P, 2);
          },
          x: c(n),
          X: c(r),
          y: function(z, P) {
            return Zt(z.getFullYear() % 100, P, 2);
          },
          Y: function(z, P) {
            return Zt(z.getFullYear() % 1e4, P, 4);
          },
          Z: ul,
          "%": function() {
            return "%";
          }
        }, E = {
          a: C,
          A: k,
          b: S,
          B: R,
          c: L,
          d: fa,
          e: fa,
          H: ha,
          I: ha,
          j: rl,
          L: al,
          m: nl,
          M: il,
          p: $,
          S: ol,
          U: Qs,
          w: Ws,
          W: Zs,
          x: V,
          X: O,
          y: Ks,
          Y: Js,
          Z: tl,
          "%": sl
        };
        function C(z, P, D) {
          M.lastIndex = 0;
          var T = M.exec(P.slice(D));
          return T ? (z.w = g.get(T[0].toLowerCase()), D + T[0].length) : -1;
        }
        function k(z, P, D) {
          p.lastIndex = 0;
          var T = p.exec(P.slice(D));
          return T ? (z.w = v.get(T[0].toLowerCase()), D + T[0].length) : -1;
        }
        function S(z, P, D) {
          x.lastIndex = 0;
          var T = x.exec(P.slice(D));
          return T ? (z.m = _.get(T[0].toLowerCase()), D + T[0].length) : -1;
        }
        function R(z, P, D) {
          m.lastIndex = 0;
          var T = m.exec(P.slice(D));
          return T ? (z.m = y.get(T[0].toLowerCase()), D + T[0].length) : -1;
        }
        function L(z, P, D) {
          return f(z, b.c.toString(), P, D);
        }
        function V(z, P, D) {
          return f(z, b.x.toString(), P, D);
        }
        function O(z, P, D) {
          return f(z, b.X.toString(), P, D);
        }
        function $(z, P, D) {
          var T = h.get(P.slice(D, D += 2).toLowerCase());
          return T == null ? -1 : (z.p = T, D);
        }
        return c;
      }
      var la = {
        "-": "",
        _: " ",
        0: "0"
      }, Ot = /^\s*\d+/, ca = /^%/;
      function Zt(t, e, n) {
        var r = t < 0 ? "-" : "", i = (r ? -t : t) + "", o = i.length;
        return r + (o < n ? new Array(n - o + 1).join(e) + i : i);
      }
      function yr(t) {
        return new RegExp("^(?:" + t.map(l.requote).join("|") + ")", "i");
      }
      function _r(t) {
        for (var e = new wt(), n = -1, r = t.length; ++n < r; ) e.set(t[n].toLowerCase(), n);
        return e;
      }
      function Ws(t, e, n) {
        Ot.lastIndex = 0;
        var r = Ot.exec(e.slice(n, n + 1));
        return r ? (t.w = +r[0], n + r[0].length) : -1;
      }
      function Qs(t, e, n) {
        Ot.lastIndex = 0;
        var r = Ot.exec(e.slice(n));
        return r ? (t.U = +r[0], n + r[0].length) : -1;
      }
      function Zs(t, e, n) {
        Ot.lastIndex = 0;
        var r = Ot.exec(e.slice(n));
        return r ? (t.W = +r[0], n + r[0].length) : -1;
      }
      function Js(t, e, n) {
        Ot.lastIndex = 0;
        var r = Ot.exec(e.slice(n, n + 4));
        return r ? (t.y = +r[0], n + r[0].length) : -1;
      }
      function Ks(t, e, n) {
        Ot.lastIndex = 0;
        var r = Ot.exec(e.slice(n, n + 2));
        return r ? (t.y = el(+r[0]), n + r[0].length) : -1;
      }
      function tl(t, e, n) {
        return /^[+-]\d{4}$/.test(e = e.slice(n, n + 5)) ? (t.Z = -e, n + 5) : -1;
      }
      function el(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function nl(t, e, n) {
        Ot.lastIndex = 0;
        var r = Ot.exec(e.slice(n, n + 2));
        return r ? (t.m = r[0] - 1, n + r[0].length) : -1;
      }
      function fa(t, e, n) {
        Ot.lastIndex = 0;
        var r = Ot.exec(e.slice(n, n + 2));
        return r ? (t.d = +r[0], n + r[0].length) : -1;
      }
      function rl(t, e, n) {
        Ot.lastIndex = 0;
        var r = Ot.exec(e.slice(n, n + 3));
        return r ? (t.j = +r[0], n + r[0].length) : -1;
      }
      function ha(t, e, n) {
        Ot.lastIndex = 0;
        var r = Ot.exec(e.slice(n, n + 2));
        return r ? (t.H = +r[0], n + r[0].length) : -1;
      }
      function il(t, e, n) {
        Ot.lastIndex = 0;
        var r = Ot.exec(e.slice(n, n + 2));
        return r ? (t.M = +r[0], n + r[0].length) : -1;
      }
      function ol(t, e, n) {
        Ot.lastIndex = 0;
        var r = Ot.exec(e.slice(n, n + 2));
        return r ? (t.S = +r[0], n + r[0].length) : -1;
      }
      function al(t, e, n) {
        Ot.lastIndex = 0;
        var r = Ot.exec(e.slice(n, n + 3));
        return r ? (t.L = +r[0], n + r[0].length) : -1;
      }
      function ul(t) {
        var e = t.getTimezoneOffset(), n = e > 0 ? "-" : "+", r = H(e) / 60 | 0, i = H(e) % 60;
        return n + Zt(r, "0", 2) + Zt(i, "0", 2);
      }
      function sl(t, e, n) {
        ca.lastIndex = 0;
        var r = ca.exec(e.slice(n, n + 1));
        return r ? n + r[0].length : -1;
      }
      function ll(t) {
        for (var e = t.length, n = -1; ++n < e; ) t[n][0] = this(t[n][0]);
        return function(r) {
          for (var i = 0, o = t[i]; !o[1](r); ) o = t[++i];
          return o[0](r);
        };
      }
      l.locale = function(t) {
        return {
          numberFormat: Vs(t),
          timeFormat: Xs(t)
        };
      };
      var da = l.locale({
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
      l.format = da.numberFormat, l.geo = {};
      function Ni() {
      }
      Ni.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          pa(t, this.t, wr), pa(wr.s, this.s, this), this.s ? this.t += wr.t : this.s = wr.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var wr = new Ni();
      function pa(t, e, n) {
        var r = n.s = t + e, i = r - t, o = r - i;
        n.t = t - o + (e - i);
      }
      l.geo.stream = function(t, e) {
        t && ga.hasOwnProperty(t.type) ? ga[t.type](t, e) : br(t, e);
      };
      function br(t, e) {
        t && ma.hasOwnProperty(t.type) && ma[t.type](t, e);
      }
      var ga = {
        Feature: function(t, e) {
          br(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var n = t.features, r = -1, i = n.length; ++r < i; ) br(n[r].geometry, e);
        }
      }, ma = {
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
          va(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) va(n[r], e);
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
      function va(t, e) {
        var n = -1, r = t.length;
        for (e.polygonStart(); ++n < r; ) Ti(t[n], e, 1);
        e.polygonEnd();
      }
      l.geo.area = function(t) {
        return Mr = 0, l.geo.stream(t, ae), Mr;
      };
      var Mr, Je = new Ni(), ae = {
        sphere: function() {
          Mr += 4 * dt;
        },
        point: ft,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: function() {
          Je.reset(), ae.lineStart = cl;
        },
        polygonEnd: function() {
          var t = 2 * Je;
          Mr += t < 0 ? 4 * dt + t : t, ae.lineStart = ae.lineEnd = ae.point = ft;
        }
      };
      function cl() {
        var t, e, n, r, i;
        ae.point = function(u, a) {
          ae.point = o, n = (t = u) * ht, r = Math.cos(a = (e = a) * ht / 2 + dt / 4), i = Math.sin(a);
        };
        function o(u, a) {
          u *= ht, a = a * ht / 2 + dt / 4;
          var s = u - n, c = s >= 0 ? 1 : -1, f = c * s, h = Math.cos(a), p = Math.sin(a), v = i * p, M = r * h + v * Math.cos(f), g = v * c * Math.sin(f);
          Je.add(Math.atan2(g, M)), n = u, r = h, i = p;
        }
        ae.lineEnd = function() {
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
        return [Math.atan2(t[1], t[0]), je(t[2])];
      }
      function Er(t, e) {
        return H(t[0] - e[0]) < Y && H(t[1] - e[1]) < Y;
      }
      l.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, n, r, i, o, u, a, s, c, f, h = {
          point: p,
          lineStart: M,
          lineEnd: g,
          polygonStart: function() {
            h.point = m, h.lineStart = y, h.lineEnd = x, s = 0, ae.polygonStart();
          },
          polygonEnd: function() {
            ae.polygonEnd(), h.point = p, h.lineStart = M, h.lineEnd = g, Je < 0 ? (t = -(n = 180), e = -(r = 90)) : s > Y ? r = 90 : s < -Y && (e = -90), f[0] = t, f[1] = n;
          }
        };
        function p(C, k) {
          c.push(f = [t = C, n = C]), k < e && (e = k), k > r && (r = k);
        }
        function v(C, k) {
          var S = Ke([C * ht, k * ht]);
          if (a) {
            var R = bn(a, S), L = [R[1], -R[0], 0], V = bn(L, R);
            kr(V), V = Cr(V);
            var O = C - i, $ = O > 0 ? 1 : -1, z = V[0] * Pt * $, P = H(O) > 180;
            if (P ^ ($ * i < z && z < $ * C)) {
              var D = V[1] * Pt;
              D > r && (r = D);
            } else if (z = (z + 360) % 360 - 180, P ^ ($ * i < z && z < $ * C)) {
              var D = -V[1] * Pt;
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
            s += H(S) > 180 ? S + (S > 0 ? 360 : -360) : S;
          } else o = C, u = k;
          ae.point(C, k), v(C, k);
        }
        function y() {
          ae.lineStart();
        }
        function x() {
          m(o, u), ae.lineEnd(), H(s) > Y && (t = -(n = 180)), f[0] = t, f[1] = n, a = null;
        }
        function _(C, k) {
          return (k -= C) < 0 ? k + 360 : k;
        }
        function b(C, k) {
          return C[0] - k[0];
        }
        function E(C, k) {
          return k[0] <= k[1] ? k[0] <= C && C <= k[1] : C < k[0] || k[1] < C;
        }
        return function(C) {
          r = n = -(t = e = 1 / 0), c = [], l.geo.stream(C, h);
          var k = c.length;
          if (k) {
            c.sort(b);
            for (var S = 1, R = c[0], L, V = [R]; S < k; ++S)
              L = c[S], E(L[0], R) || E(L[1], R) ? (_(R[0], L[1]) > _(R[0], R[1]) && (R[1] = L[1]), _(L[0], R[1]) > _(R[0], R[1]) && (R[0] = L[0])) : V.push(R = L);
            for (var O = -1 / 0, $, k = V.length - 1, S = 0, R = V[k], L; S <= k; R = L, ++S)
              L = V[S], ($ = _(R[1], L[0])) > O && (O = $, t = L[0], n = R[1]);
          }
          return c = f = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, r]];
        };
      })(), l.geo.centroid = function(t) {
        jn = Ar = tn = en = Le = Ie = Be = Se = Mn = xn = Ue = 0, l.geo.stream(t, ge);
        var e = Mn, n = xn, r = Ue, i = e * e + n * n + r * r;
        return i < or && (e = Ie, n = Be, r = Se, Ar < Y && (e = tn, n = en, r = Le), i = e * e + n * n + r * r, i < or) ? [NaN, NaN] : [Math.atan2(n, e) * Pt, je(r / Math.sqrt(i)) * Pt];
      };
      var jn, Ar, tn, en, Le, Ie, Be, Se, Mn, xn, Ue, ge = {
        sphere: ft,
        point: Pi,
        lineStart: ya,
        lineEnd: _a,
        polygonStart: function() {
          ge.lineStart = fl;
        },
        polygonEnd: function() {
          ge.lineStart = ya;
        }
      };
      function Pi(t, e) {
        t *= ht;
        var n = Math.cos(e *= ht);
        In(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function In(t, e, n) {
        ++jn, tn += (t - tn) / jn, en += (e - en) / jn, Le += (n - Le) / jn;
      }
      function ya() {
        var t, e, n;
        ge.point = function(i, o) {
          i *= ht;
          var u = Math.cos(o *= ht);
          t = u * Math.cos(i), e = u * Math.sin(i), n = Math.sin(o), ge.point = r, In(t, e, n);
        };
        function r(i, o) {
          i *= ht;
          var u = Math.cos(o *= ht), a = u * Math.cos(i), s = u * Math.sin(i), c = Math.sin(o), f = Math.atan2(Math.sqrt((f = e * c - n * s) * f + (f = n * a - t * c) * f + (f = t * s - e * a) * f), t * a + e * s + n * c);
          Ar += f, Ie += f * (t + (t = a)), Be += f * (e + (e = s)), Se += f * (n + (n = c)), In(t, e, n);
        }
      }
      function _a() {
        ge.point = Pi;
      }
      function fl() {
        var t, e, n, r, i;
        ge.point = function(u, a) {
          t = u, e = a, ge.point = o, u *= ht;
          var s = Math.cos(a *= ht);
          n = s * Math.cos(u), r = s * Math.sin(u), i = Math.sin(a), In(n, r, i);
        }, ge.lineEnd = function() {
          o(t, e), ge.lineEnd = _a, ge.point = Pi;
        };
        function o(u, a) {
          u *= ht;
          var s = Math.cos(a *= ht), c = s * Math.cos(u), f = s * Math.sin(u), h = Math.sin(a), p = r * h - i * f, v = i * c - n * h, M = n * f - r * c, g = Math.sqrt(p * p + v * v + M * M), m = n * c + r * f + i * h, y = g && -Vo(m) / g, x = Math.atan2(g, m);
          Mn += y * p, xn += y * v, Ue += y * M, Ar += x, Ie += x * (n + (n = c)), Be += x * (r + (r = f)), Se += x * (i + (i = h)), In(n, r, i);
        }
      }
      function wa(t, e) {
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
      function ba(t, e, n, r, i) {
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
            var b = new zr(y, g, null, !0), E = new zr(y, null, b, !1);
            b.o = E, o.push(b), u.push(E), b = new zr(x, g, null, !1), E = new zr(x, null, b, !0), b.o = E, o.push(b), u.push(E);
          }
        }), u.sort(e), Ma(o), Ma(u), !!o.length) {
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
      function Ma(t) {
        if (e = t.length) {
          for (var e, n = 0, r = t[0], i; ++n < e; )
            r.n = i = t[n], i.p = r, r = i;
          r.n = i = t[0], i.p = r;
        }
      }
      function zr(t, e, n, r) {
        this.x = t, this.z = e, this.o = n, this.e = r, this.v = !1, this.n = this.p = null;
      }
      function xa(t, e, n, r) {
        return function(i, o) {
          var u = e(o), a = i.invert(r[0], r[1]), s = {
            point: c,
            lineStart: h,
            lineEnd: p,
            polygonStart: function() {
              s.point = _, s.lineStart = b, s.lineEnd = E, v = [], y = [];
            },
            polygonEnd: function() {
              s.point = c, s.lineStart = h, s.lineEnd = p, v = l.merge(v);
              var C = vl(a, y);
              v.length ? (m || (o.polygonStart(), m = !0), ba(v, dl, C, n, o)) : C && (m || (o.polygonStart(), m = !0), o.lineStart(), n(null, null, 1, o), o.lineEnd()), m && (o.polygonEnd(), m = !1), v = y = null;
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
          var v, M = Sa(), g = e(M), m = !1, y, x;
          function _(C, k) {
            x.push([C, k]);
            var S = i(C, k);
            g.point(S[0], S[1]);
          }
          function b() {
            g.lineStart(), x = [];
          }
          function E() {
            _(x[0][0], x[0][1]), g.lineEnd();
            var C = g.clean(), k = M.buffer(), S, R = k.length;
            if (x.pop(), y.push(x), x = null, !!R) {
              if (C & 1) {
                S = k[0];
                var R = S.length - 1, L = -1, V;
                if (R > 0) {
                  for (m || (o.polygonStart(), m = !0), o.lineStart(); ++L < R; ) o.point((V = S[L])[0], V[1]);
                  o.lineEnd();
                }
                return;
              }
              R > 1 && C & 2 && k.push(k.pop().concat(k.shift())), v.push(k.filter(hl));
            }
          }
          return s;
        };
      }
      function hl(t) {
        return t.length > 1;
      }
      function Sa() {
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
      function dl(t, e) {
        return ((t = t.x)[0] < 0 ? t[1] - Dt - Y : Dt - t[1]) - ((e = e.x)[0] < 0 ? e[1] - Dt - Y : Dt - e[1]);
      }
      var ka = xa(Bn, pl, ml, [-dt, -dt / 2]);
      function pl(t) {
        var e = NaN, n = NaN, r = NaN, i;
        return {
          lineStart: function() {
            t.lineStart(), i = 1;
          },
          point: function(o, u) {
            var a = o > 0 ? dt : -dt, s = H(o - e);
            H(s - dt) < Y ? (t.point(e, n = (n + u) / 2 > 0 ? Dt : -Dt), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), t.point(o, n), i = 0) : r !== a && s >= dt && (H(e - r) < Y && (e -= r * Y), H(o - a) < Y && (o -= a * Y), n = gl(e, n, o, u), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), i = 0), t.point(e = o, n = u), r = a;
          },
          lineEnd: function() {
            t.lineEnd(), e = n = NaN;
          },
          clean: function() {
            return 2 - i;
          }
        };
      }
      function gl(t, e, n, r) {
        var i, o, u = Math.sin(t - n);
        return H(u) > Y ? Math.atan((Math.sin(e) * (o = Math.cos(r)) * Math.sin(n) - Math.sin(r) * (i = Math.cos(e)) * Math.sin(t)) / (i * o * u)) : (e + r) / 2;
      }
      function ml(t, e, n, r) {
        var i;
        if (t == null)
          i = n * Dt, r.point(-dt, i), r.point(0, i), r.point(dt, i), r.point(dt, 0), r.point(dt, -i), r.point(0, -i), r.point(-dt, -i), r.point(-dt, 0), r.point(-dt, i);
        else if (H(t[0] - e[0]) > Y) {
          var o = t[0] < e[0] ? dt : -dt;
          i = n * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
        } else
          r.point(e[0], e[1]);
      }
      function vl(t, e) {
        var n = t[0], r = t[1], i = [Math.sin(n), -Math.cos(n), 0], o = 0, u = 0;
        Je.reset();
        for (var a = 0, s = e.length; a < s; ++a) {
          var c = e[a], f = c.length;
          if (f)
            for (var h = c[0], p = h[0], v = h[1] / 2 + dt / 4, M = Math.sin(v), g = Math.cos(v), m = 1; ; ) {
              m === f && (m = 0), t = c[m];
              var y = t[0], x = t[1] / 2 + dt / 4, _ = Math.sin(x), b = Math.cos(x), E = y - p, C = E >= 0 ? 1 : -1, k = C * E, S = k > dt, R = M * _;
              if (Je.add(Math.atan2(R * C * Math.sin(k), g * b + R * Math.cos(k))), o += S ? E + C * oe : E, S ^ p >= n ^ y >= n) {
                var L = bn(Ke(h), Ke(t));
                kr(L);
                var V = bn(i, L);
                kr(V);
                var O = (S ^ E >= 0 ? -1 : 1) * je(V[2]);
                (r > O || r === O && (L[0] || L[1])) && (u += S ^ E >= 0 ? 1 : -1);
              }
              if (!m++) break;
              p = y, M = _, g = b, h = t;
            }
        }
        return (o < -Y || o < Y && Je < -Y) ^ u & 1;
      }
      function yl(t) {
        var e = Math.cos(t), n = e > 0, r = H(e) > Y, i = $i(t, 6 * ht);
        return xa(o, u, i, n ? [0, -t] : [-dt, t - dt]);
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
              if (!f && (v = p = _) && c.lineStart(), _ !== p && (x = a(f, y), (Er(f, x) || Er(y, x)) && (y[0] += Y, y[1] += Y, _ = o(y[0], y[1]))), _ !== p)
                M = 0, _ ? (c.lineStart(), x = a(y, f), c.point(x[0], x[1])) : (x = a(f, y), c.point(x[0], x[1]), c.lineEnd()), f = x;
              else if (r && f && n ^ _) {
                var E;
                !(b & h) && (E = a(y, f, !0)) && (M = 0, n ? (c.lineStart(), c.point(E[0][0], E[0][1]), c.point(E[1][0], E[1][1]), c.lineEnd()) : (c.point(E[1][0], E[1][1]), c.lineEnd(), c.lineStart(), c.point(E[0][0], E[0][1])));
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
          var _ = e * m / x, b = -e * y / x, E = bn(M, g), C = Sr(M, _), k = Sr(g, b);
          Ri(C, k);
          var S = E, R = xr(C, S), L = xr(S, S), V = R * R - L * (xr(C, C) - 1);
          if (!(V < 0)) {
            var O = Math.sqrt(V), $ = Sr(S, (-R - O) / L);
            if (Ri($, C), $ = Cr($), !h) return $;
            var z = c[0], P = f[0], D = c[1], T = f[1], q;
            P < z && (q = z, z = P, P = q);
            var Z = P - z, ut = H(Z - dt) < Y, pt = ut || Z < Y;
            if (!ut && T < D && (q = D, D = T, T = q), pt ? ut ? D + T > 0 ^ $[1] < (H($[0] - z) < Y ? D : T) : D <= $[1] && $[1] <= T : Z > dt ^ (z <= $[0] && $[0] <= P)) {
              var xt = Sr(S, (-R + O) / L);
              return Ri(xt, C), [$, Cr(xt)];
            }
          }
        }
        function s(c, f) {
          var h = n ? t : dt - t, p = 0;
          return c < -h ? p |= 1 : c > h && (p |= 2), f < -h ? p |= 4 : f > h && (p |= 8), p;
        }
      }
      function Ca(t, e, n, r) {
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
            return arguments.length ? (o = Ea(t = +a[0][0], e = +a[0][1], n = +a[1][0], r = +a[1][1]), i && (i.valid = !1, i = null), u) : [[t, e], [n, r]];
          }
        };
        return u.extent([[0, 0], [960, 500]]);
      };
      function Ea(t, e, n, r) {
        return function(a) {
          var s = a, c = Sa(), f = Ca(t, e, n, r), h, p, v, M = {
            point: x,
            lineStart: V,
            lineEnd: O,
            polygonStart: function() {
              a = c, h = [], p = [], L = !0;
            },
            polygonEnd: function() {
              a = s, h = l.merge(h);
              var z = g([t, r]), P = L && z, D = h.length;
              (P || D) && (a.polygonStart(), P && (a.lineStart(), m(null, null, 1, a), a.lineEnd()), D && ba(h, o, z, m, a), a.polygonEnd()), h = p = v = null;
            }
          };
          function g(z) {
            for (var P = 0, D = p.length, T = z[1], q = 0; q < D; ++q)
              for (var Z = 1, ut = p[q], pt = ut.length, xt = ut[0], Tt; Z < pt; ++Z)
                Tt = ut[Z], xt[1] <= T ? Tt[1] > T && pi(xt, Tt, z) > 0 && ++P : Tt[1] <= T && pi(xt, Tt, z) < 0 && --P, xt = Tt;
            return P !== 0;
          }
          function m(z, P, D, T) {
            var q = 0, Z = 0;
            if (z == null || (q = i(z, D)) !== (Z = i(P, D)) || u(z, P) < 0 ^ D > 0)
              do
                T.point(q === 0 || q === 3 ? t : n, q > 1 ? r : e);
              while ((q = (q + D + 4) % 4) !== Z);
            else
              T.point(P[0], P[1]);
          }
          function y(z, P) {
            return t <= z && z <= n && e <= P && P <= r;
          }
          function x(z, P) {
            y(z, P) && a.point(z, P);
          }
          var _, b, E, C, k, S, R, L;
          function V() {
            M.point = $, p && p.push(v = []), R = !0, S = !1, C = k = NaN;
          }
          function O() {
            h && ($(_, b), E && S && c.rejoin(), h.push(c.buffer())), M.point = x, S && a.lineEnd();
          }
          function $(z, P) {
            z = Math.max(-Nr, Math.min(Nr, z)), P = Math.max(-Nr, Math.min(Nr, P));
            var D = y(z, P);
            if (p && v.push([z, P]), R)
              _ = z, b = P, E = D, R = !1, D && (a.lineStart(), a.point(z, P));
            else if (D && S) a.point(z, P);
            else {
              var T = {
                a: {
                  x: C,
                  y: k
                },
                b: {
                  x: z,
                  y: P
                }
              };
              f(T) ? (S || (a.lineStart(), a.point(T.a.x, T.a.y)), a.point(T.b.x, T.b.y), D || a.lineEnd(), L = !1) : D && (a.lineStart(), a.point(z, P), L = !1);
            }
            C = z, k = P, S = D;
          }
          return M;
        };
        function i(a, s) {
          return H(a[0] - t) < Y ? s > 0 ? 0 : 3 : H(a[0] - n) < Y ? s > 0 ? 2 : 1 : H(a[1] - e) < Y ? s > 0 ? 1 : 0 : s > 0 ? 3 : 2;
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
      function Aa(t, e) {
        var n = Math.sin(t), r = (n + Math.sin(e)) / 2, i = 1 + n * (2 * r - n), o = Math.sqrt(i) / r;
        function u(a, s) {
          var c = Math.sqrt(i - 2 * r * Math.sin(s)) / r;
          return [c * Math.sin(a *= r), o - c * Math.cos(a)];
        }
        return u.invert = function(a, s) {
          var c = o - s;
          return [Math.atan2(a, c) / r, je((i - (a * a + c * c) * r * r) / (2 * r))];
        }, u;
      }
      (l.geo.conicEqualArea = function() {
        return Li(Aa);
      }).raw = Aa, l.geo.albers = function() {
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
          return o = t.translate(c).clipExtent([[h - 0.455 * f, p - 0.238 * f], [h + 0.455 * f, p + 0.238 * f]]).stream(i).point, u = e.translate([h - 0.307 * f, p + 0.201 * f]).clipExtent([[h - 0.425 * f + Y, p + 0.12 * f + Y], [h - 0.214 * f - Y, p + 0.234 * f - Y]]).stream(i).point, a = n.translate([h - 0.205 * f, p + 0.212 * f]).clipExtent([[h - 0.214 * f + Y, p + 0.166 * f + Y], [h - 0.115 * f - Y, p + 0.234 * f - Y]]).stream(i).point, s;
        }, s.scale(1070);
      };
      var qi, Di, He = {
        point: ft,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: function() {
          Di = 0, He.lineStart = _l;
        },
        polygonEnd: function() {
          He.lineStart = He.lineEnd = He.point = ft, qi += H(Di / 2);
        }
      };
      function _l() {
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
      var Tr, Rr, Pr, Lr, wl = {
        point: bl,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: ft,
        polygonEnd: ft
      };
      function bl(t, e) {
        t < Tr && (Tr = t), t > Pr && (Pr = t), e < Rr && (Rr = e), e > Lr && (Lr = e);
      }
      function Ml() {
        var t = za(4.5), e = [], n = {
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
            return t = za(s), n;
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
      function za(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var me = {
        point: nn,
        lineStart: Na,
        lineEnd: Ta,
        polygonStart: function() {
          me.lineStart = xl;
        },
        polygonEnd: function() {
          me.point = nn, me.lineStart = Na, me.lineEnd = Ta;
        }
      };
      function nn(t, e) {
        tn += t, en += e, ++Le;
      }
      function Na() {
        var t, e;
        me.point = function(r, i) {
          me.point = n, nn(t = r, e = i);
        };
        function n(r, i) {
          var o = r - t, u = i - e, a = Math.sqrt(o * o + u * u);
          Ie += a * (t + r) / 2, Be += a * (e + i) / 2, Se += a, nn(t = r, e = i);
        }
      }
      function Ta() {
        me.point = nn;
      }
      function xl() {
        var t, e, n, r;
        me.point = function(o, u) {
          me.point = i, nn(t = n = o, e = r = u);
        };
        function i(o, u) {
          var a = o - n, s = u - r, c = Math.sqrt(a * a + s * s);
          Ie += c * (n + o) / 2, Be += c * (r + u) / 2, Se += c, c = r * o - n * u, Mn += c * (n + o), xn += c * (r + u), Ue += c * 3, nn(n = o, r = u);
        }
        me.lineEnd = function() {
          i(t, e);
        };
      }
      function Sl(t) {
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
          t.moveTo(s + e, c), t.arc(s, c, e, 0, oe);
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
          return La(s, function(c, f) {
            c = t(c, f), s.point(c[0], c[1]);
          });
        }
        function u(s) {
          var c, f, h, p, v, M, g, m, y, x, _, b, E = {
            point: C,
            lineStart: k,
            lineEnd: R,
            polygonStart: function() {
              s.polygonStart(), E.lineStart = L;
            },
            polygonEnd: function() {
              s.polygonEnd(), E.lineStart = k;
            }
          };
          function C($, z) {
            $ = t($, z), s.point($[0], $[1]);
          }
          function k() {
            m = NaN, E.point = S, s.lineStart();
          }
          function S($, z) {
            var P = Ke([$, z]), D = t($, z);
            a(m, y, g, x, _, b, m = D[0], y = D[1], g = $, x = P[0], _ = P[1], b = P[2], r, s), s.point(m, y);
          }
          function R() {
            E.point = C, s.lineEnd();
          }
          function L() {
            k(), E.point = V, E.lineEnd = O;
          }
          function V($, z) {
            S(c = $, z), f = m, h = y, p = x, v = _, M = b, E.point = S;
          }
          function O() {
            a(m, y, g, x, _, b, f, h, c, p, v, M, r, s), E.lineEnd = R, R();
          }
          return E;
        }
        function a(s, c, f, h, p, v, M, g, m, y, x, _, b, E) {
          var C = M - s, k = g - c, S = C * C + k * k;
          if (S > 4 * e && b--) {
            var R = h + y, L = p + x, V = v + _, O = Math.sqrt(R * R + L * L + V * V), $ = Math.asin(V /= O), z = H(H(V) - 1) < Y || H(f - m) < Y ? (f + m) / 2 : Math.atan2(L, R), P = t(z, $), D = P[0], T = P[1], q = D - s, Z = T - c, ut = k * q - C * Z;
            (ut * ut / S > e || H((C * q + k * Z) / S - 0.5) > 0.3 || h * y + p * x + v * _ < n) && (a(s, c, f, h, p, v, D, T, z, R /= O, L /= O, V, b, E), E.point(D, T), a(D, T, z, R, L, V, M, g, m, y, x, _, b, E));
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
          return tn = en = Le = Ie = Be = Se = Mn = xn = Ue = 0, l.geo.stream(s, r(me)), Ue ? [Mn / Ue, xn / Ue] : Se ? [Ie / Se, Be / Se] : Le ? [tn / Le, en / Le] : [NaN, NaN];
        }, u.bounds = function(s) {
          return Pr = Lr = -(Tr = Rr = 1 / 0), l.geo.stream(s, r(wl)), [[Tr, Rr], [Pr, Lr]];
        }, u.projection = function(s) {
          return arguments.length ? (r = (e = s) ? s.stream || kl(s) : Lt, a()) : e;
        }, u.context = function(s) {
          return arguments.length ? (i = (n = s) == null ? new Ml() : new Sl(s), typeof t != "function" && i.pointRadius(t), a()) : n;
        }, u.pointRadius = function(s) {
          return arguments.length ? (t = typeof s == "function" ? s : (i.pointRadius(+s), +s), u) : t;
        };
        function a() {
          return o = null, u;
        }
        return u.projection(l.geo.albersUsa()).context(null);
      };
      function kl(t) {
        var e = Ra(function(n, r) {
          return t([n * Pt, r * Pt]);
        });
        return function(n) {
          return qa(e(n));
        };
      }
      l.geo.transform = function(t) {
        return {
          stream: function(e) {
            var n = new Pa(e);
            for (var r in t) n[r] = t[r];
            return n;
          }
        };
      };
      function Pa(t) {
        this.stream = t;
      }
      Pa.prototype = {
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
      function La(t, e) {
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
        var e, n, r, i = Ra(function(S, R) {
          return S = e(S, R), [S[0] * o + v, M - S[1] * o];
        }), o = 150, u = 480, a = 250, s = 0, c = 0, f = 0, h = 0, p = 0, v, M, g = ka, m = Lt, y = null, x = null, _;
        function b(S) {
          return S = r(S[0] * ht, S[1] * ht), [S[0] * o + v, M - S[1] * o];
        }
        function E(S) {
          return S = r.invert((S[0] - v) / o, (M - S[1]) / o), S && [S[0] * Pt, S[1] * Pt];
        }
        b.stream = function(S) {
          return _ && (_.valid = !1), _ = qa(g(n, i(m(S)))), _.valid = !0, _;
        }, b.clipAngle = function(S) {
          return arguments.length ? (g = S == null ? (y = S, ka) : yl((y = +S) * ht), k()) : y;
        }, b.clipExtent = function(S) {
          return arguments.length ? (x = S, m = S ? Ea(S[0][0], S[0][1], S[1][0], S[1][1]) : Lt, k()) : x;
        }, b.scale = function(S) {
          return arguments.length ? (o = +S, C()) : o;
        }, b.translate = function(S) {
          return arguments.length ? (u = +S[0], a = +S[1], C()) : [u, a];
        }, b.center = function(S) {
          return arguments.length ? (s = S[0] % 360 * ht, c = S[1] % 360 * ht, C()) : [s * Pt, c * Pt];
        }, b.rotate = function(S) {
          return arguments.length ? (f = S[0] % 360 * ht, h = S[1] % 360 * ht, p = S.length > 2 ? S[2] % 360 * ht : 0, C()) : [f * Pt, h * Pt, p * Pt];
        }, l.rebind(b, i, "precision");
        function C() {
          r = wa(n = Fi(f, h, p), e);
          var S = e(s, c);
          return v = u - S[0] * o, M = a + S[1] * o, k();
        }
        function k() {
          return _ && (_.valid = !1, _ = null), b;
        }
        return function() {
          return e = t.apply(this, arguments), b.invert = e.invert && E, C();
        };
      }
      function qa(t) {
        return La(t, function(e, n) {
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
          return n = t(n[0] * ht, n[1] * ht), n[0] *= Pt, n[1] *= Pt, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * ht, n[1] * ht), n[0] *= Pt, n[1] *= Pt, n;
        }, e;
      };
      function Da(t, e) {
        return [t > dt ? t - oe : t < -dt ? t + oe : t, e];
      }
      Da.invert = Un;
      function Fi(t, e, n) {
        return t ? e || n ? wa(Fa(t), $a(e, n)) : Fa(t) : e || n ? $a(e, n) : Da;
      }
      function Oa(t) {
        return function(e, n) {
          return e += t, [e > dt ? e - oe : e < -dt ? e + oe : e, n];
        };
      }
      function Fa(t) {
        var e = Oa(t);
        return e.invert = Oa(-t), e;
      }
      function $a(t, e) {
        var n = Math.cos(t), r = Math.sin(t), i = Math.cos(e), o = Math.sin(e);
        function u(a, s) {
          var c = Math.cos(s), f = Math.cos(a) * c, h = Math.sin(a) * c, p = Math.sin(s), v = p * n + f * r;
          return [Math.atan2(h * i - v * o, f * n - p * r), je(v * i + h * o)];
        }
        return u.invert = function(a, s) {
          var c = Math.cos(s), f = Math.cos(a) * c, h = Math.sin(a) * c, p = Math.sin(s), v = p * i - h * o;
          return [Math.atan2(h * i + p * o, f * n + v * r), je(v * n - f * r)];
        }, u;
      }
      l.geo.circle = function() {
        var t = [0, 0], e, n = 6, r;
        function i() {
          var o = typeof t == "function" ? t.apply(this, arguments) : t, u = Fi(-o[0] * ht, -o[1] * ht, 0).invert, a = [];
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
          i != null ? (i = ja(n, i), o = ja(n, o), (u > 0 ? i < o : i > o) && (i += u * oe)) : (i = t + u * oe, o = t - 0.5 * s);
          for (var c, f = i; u > 0 ? f > o : f < o; f -= s)
            a.point((c = Cr([n, -r * Math.cos(f), -r * Math.sin(f)]))[0], c[1]);
        };
      }
      function ja(t, e) {
        var n = Ke(e);
        n[0] -= t, kr(n);
        var r = Vo(-n[1]);
        return ((-n[2] < 0 ? -r : r) + 2 * Math.PI - Y) % (2 * Math.PI);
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
            return H(_ % f) > Y;
          }).map(p)).concat(l.range(Math.ceil(o / c) * c, i, c).filter(function(_) {
            return H(_ % h) > Y;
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
          return arguments.length ? (m = +_, p = Ia(o, i, 90), v = Ba(e, t, m), M = Ia(a, u, 90), g = Ba(r, n, m), y) : m;
        }, y.majorExtent([[-180, -90 + Y], [180, 90 - Y]]).minorExtent([[-180, -80 - Y], [180, 80 + Y]]);
      };
      function Ia(t, e, n) {
        var r = l.range(t, e - Y, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [i, o];
          });
        };
      }
      function Ba(t, e, n) {
        var r = l.range(t, e - Y, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [o, i];
          });
        };
      }
      function ji(t) {
        return t.source;
      }
      function Ii(t) {
        return t.target;
      }
      l.geo.greatArc = function() {
        var t = ji, e, n = Ii, r;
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
        return Cl(t[0] * ht, t[1] * ht, e[0] * ht, e[1] * ht);
      };
      function Cl(t, e, n, r) {
        var i = Math.cos(e), o = Math.sin(e), u = Math.cos(r), a = Math.sin(r), s = i * Math.cos(t), c = i * Math.sin(t), f = u * Math.cos(n), h = u * Math.sin(n), p = 2 * Math.asin(Math.sqrt(Yo(r - e) + i * u * Yo(n - t))), v = 1 / Math.sin(p), M = p ? function(g) {
          var m = Math.sin(g *= p) * v, y = Math.sin(p - g) * v, x = y * s + m * f, _ = y * c + m * h, b = y * o + m * a;
          return [Math.atan2(_, x) * Pt, Math.atan2(b, Math.sqrt(x * x + _ * _)) * Pt];
        } : function() {
          return [t * Pt, e * Pt];
        };
        return M.distance = p, M;
      }
      l.geo.length = function(t) {
        return Bi = 0, l.geo.stream(t, Sn), Bi;
      };
      var Bi, Sn = {
        sphere: ft,
        point: ft,
        lineStart: El,
        lineEnd: ft,
        polygonStart: ft,
        polygonEnd: ft
      };
      function El() {
        var t, e, n;
        Sn.point = function(i, o) {
          t = i * ht, e = Math.sin(o *= ht), n = Math.cos(o), Sn.point = r;
        }, Sn.lineEnd = function() {
          Sn.point = Sn.lineEnd = ft;
        };
        function r(i, o) {
          var u = Math.sin(o *= ht), a = Math.cos(o), s = H((i *= ht) - t), c = Math.cos(s);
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
      var Ua = Hn(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (l.geo.azimuthalEqualArea = function() {
        return Ve(Ua);
      }).raw = Ua;
      var Ha = Hn(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, Lt);
      (l.geo.azimuthalEquidistant = function() {
        return Ve(Ha);
      }).raw = Ha;
      function Va(t, e) {
        var n = Math.cos(t), r = function(a) {
          return Math.tan(dt / 4 + a / 2);
        }, i = t === e ? Math.sin(t) : Math.log(n / Math.cos(e)) / Math.log(r(e) / r(t)), o = n * Math.pow(r(t), i) / i;
        if (!i) return qr;
        function u(a, s) {
          o > 0 ? s < -Dt + Y && (s = -Dt + Y) : s > Dt - Y && (s = Dt - Y);
          var c = o / Math.pow(r(s), i);
          return [c * Math.sin(i * a), o - c * Math.cos(i * a)];
        }
        return u.invert = function(a, s) {
          var c = o - s, f = Ho(i) * Math.sqrt(a * a + c * c);
          return [Math.atan2(a, c) / i, 2 * Math.atan(Math.pow(o / f, 1 / i)) - Dt];
        }, u;
      }
      (l.geo.conicConformal = function() {
        return Li(Va);
      }).raw = Va;
      function Ga(t, e) {
        var n = Math.cos(t), r = t === e ? Math.sin(t) : (n - Math.cos(e)) / (e - t), i = n / r + t;
        if (H(r) < Y) return Un;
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
        return Li(Ga);
      }).raw = Ga;
      var Ya = Hn(function(t) {
        return 1 / t;
      }, Math.atan);
      (l.geo.gnomonic = function() {
        return Ve(Ya);
      }).raw = Ya;
      function qr(t, e) {
        return [t, Math.log(Math.tan(dt / 4 + e / 2))];
      }
      qr.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - Dt];
      };
      function Xa(t) {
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
        return Xa(qr);
      }).raw = qr;
      var Wa = Hn(function() {
        return 1;
      }, Math.asin);
      (l.geo.orthographic = function() {
        return Ve(Wa);
      }).raw = Wa;
      var Qa = Hn(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (l.geo.stereographic = function() {
        return Ve(Qa);
      }).raw = Qa;
      function Ui(t, e) {
        return [Math.log(Math.tan(dt / 4 + e / 2)), -t];
      }
      Ui.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - Dt];
      }, (l.geo.transverseMercator = function() {
        var t = Xa(Ui), e = t.center, n = t.rotate;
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
          for (c.sort(Al), a = 0; a < s; a++) f.push([c[a][0], -c[a][1]]);
          var h = Za(c), p = Za(f), v = p[0] === h[0], M = p[p.length - 1] === h[h.length - 1], g = [];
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
      function Za(t) {
        for (var e = t.length, n = [0, 1], r = 2, i = 2; i < e; i++) {
          for (; r > 1 && pi(t[n[r - 2]], t[n[r - 1]], t[i]) <= 0; ) --r;
          n[r++] = i;
        }
        return n.slice(0, r);
      }
      function Al(t, e) {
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
        for (var e, n = Ja(t), r = -1, i = this.length - Ja(this), o, u, a = this[i - 1], s, c, f; ++r < i; ) {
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
      function Ja(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var Cn, rn, En, Ka = [], Gi, Gn, tu = [];
      function zl() {
        $r(this), this.edge = this.site = this.circle = null;
      }
      function eu(t) {
        var e = Ka.pop() || new zl();
        return e.site = t, e;
      }
      function Yi(t) {
        zn(t), En.remove(t), Ka.push(t), $r(t);
      }
      function Nl(t) {
        var e = t.circle, n = e.x, r = e.cy, i = {
          x: n,
          y: r
        }, o = t.P, u = t.N, a = [t];
        Yi(t);
        for (var s = o; s.circle && H(n - s.circle.x) < Y && H(r - s.circle.cy) < Y; )
          o = s.P, a.unshift(s), Yi(s), s = o;
        a.unshift(s), zn(s);
        for (var c = u; c.circle && H(n - c.circle.x) < Y && H(r - c.circle.cy) < Y; )
          u = c.N, a.push(c), Yi(c), c = u;
        a.push(c), zn(c);
        var f = a.length, h;
        for (h = 1; h < f; ++h)
          c = a[h], s = a[h - 1], Or(c.edge, s.site, c.site, i);
        s = a[0], c = a[f - 1], c.edge = Yn(s.site, c.site, null, i), An(s), An(c);
      }
      function Tl(t) {
        for (var e = t.x, n = t.y, r, i, o, u, a = En._; a; )
          if (o = nu(a, n) - e, o > Y) a = a.L;
          else if (u = e - Rl(a, n), u > Y) {
            if (!a.R) {
              r = a;
              break;
            }
            a = a.R;
          } else {
            o > -Y ? (r = a.P, i = a) : u > -Y ? (r = a, i = a.N) : r = i = a;
            break;
          }
        var s = eu(t);
        if (En.insert(r, s), !(!r && !i)) {
          if (r === i) {
            zn(r), i = eu(r.site), En.insert(s, i), s.edge = i.edge = Yn(r.site, s.site), An(r), An(i);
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
      function nu(t, e) {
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
      function Rl(t, e) {
        var n = t.N;
        if (n) return nu(n, e);
        var r = t.site;
        return r.y === e ? r.x : 1 / 0;
      }
      function ru(t) {
        this.site = t, this.edges = [];
      }
      ru.prototype.prepare = function() {
        for (var t = this.edges, e = t.length, n; e--; )
          n = t[e].edge, (!n.b || !n.a) && t.splice(e, 1);
        return t.sort(iu), t.length;
      };
      function Pl(t) {
        for (var e = t[0][0], n = t[1][0], r = t[0][1], i = t[1][1], o, u, a, s, c = rn, f = c.length, h, p, v, M, g, m; f--; )
          if (h = c[f], !(!h || !h.prepare()))
            for (v = h.edges, M = v.length, p = 0; p < M; )
              m = v[p].end(), a = m.x, s = m.y, g = v[++p % M].start(), o = g.x, u = g.y, (H(a - o) > Y || H(s - u) > Y) && (v.splice(p, 0, new Fr(Ol(h.site, m, H(a - e) < Y && i - s > Y ? {
                x: e,
                y: H(o - e) < Y ? u : i
              } : H(s - i) < Y && n - a > Y ? {
                x: H(u - i) < Y ? o : n,
                y: i
              } : H(a - n) < Y && s - r > Y ? {
                x: n,
                y: H(o - n) < Y ? u : r
              } : H(s - r) < Y && a - e > Y ? {
                x: H(u - r) < Y ? o : e,
                y: r
              } : null), h.site, null)), ++M);
      }
      function iu(t, e) {
        return e.angle - t.angle;
      }
      function Ll() {
        $r(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function An(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var r = e.site, i = t.site, o = n.site;
          if (r !== o) {
            var u = i.x, a = i.y, s = r.x - u, c = r.y - a, f = o.x - u, m = o.y - a, h = 2 * (s * m - c * f);
            if (!(h >= -or)) {
              var p = s * s + c * c, v = f * f + m * m, M = (m * p - c * v) / h, g = (s * v - f * p) / h, m = g + a, y = tu.pop() || new Ll();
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
        e && (e.P || (Gi = e.N), Gn.remove(e), tu.push(e), $r(e), t.circle = null);
      }
      function ql(t) {
        for (var e = Cn, n = Ca(t[0][0], t[0][1], t[1][0], t[1][1]), r = e.length, i; r--; )
          i = e[r], (!Dl(i, t) || !n(i) || H(i.a.x - i.b.x) < Y && H(i.a.y - i.b.y) < Y) && (i.a = i.b = null, e.splice(r, 1));
      }
      function Dl(t, e) {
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
      function ou(t, e) {
        this.l = t, this.r = e, this.a = this.b = null;
      }
      function Yn(t, e, n, r) {
        var i = new ou(t, e);
        return Cn.push(i), n && Or(i, t, e, n), r && Or(i, e, t, r), rn[t.i].edges.push(new Fr(i, t, e)), rn[e.i].edges.push(new Fr(i, e, t)), i;
      }
      function Ol(t, e, n) {
        var r = new ou(t, null);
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
      function $r(t) {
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
          } else this._ ? (t = au(this._), e.P = null, e.N = t, t.P = t.L = e, n = t) : (e.P = e.N = null, this._ = e, n = null);
          for (e.L = e.R = null, e.U = n, e.C = !0, t = e; n && n.C; )
            r = n.U, n === r.L ? (i = r.R, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.R && (Xn(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Wn(this, r))) : (i = r.L, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.L && (Wn(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Xn(this, r))), n = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var e = t.U, n, r = t.L, i = t.R, o, u;
          if (r ? i ? o = au(i) : o = r : o = i, e ? e.L === t ? e.L = o : e.R = o : this._ = o, r && i ? (u = o.C, o.C = t.C, o.L = r, r.U = o, o !== i ? (e = o.U, o.U = t.U, t = o.R, e.L = t, o.R = i, i.U = o) : (o.U = e, e = o, t = o.R)) : (u = t.C, t = o), t && (t.U = e), !u) {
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
      function au(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function Wi(t, e) {
        var n = t.sort(Fl).pop(), r, i, o;
        for (Cn = [], rn = new Array(t.length), En = new Xi(), Gn = new Xi(); ; )
          if (o = Gi, n && (!o || n.y < o.y || n.y === o.y && n.x < o.x))
            (n.x !== r || n.y !== i) && (rn[n.i] = new ru(n), Tl(n), r = n.x, i = n.y), n = t.pop();
          else if (o)
            Nl(o.arc);
          else
            break;
        e && (ql(e), Pl(e));
        var u = {
          cells: rn,
          edges: Cn
        };
        return En = Gn = Cn = rn = null, u;
      }
      function Fl(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      l.geom.voronoi = function(t) {
        var e = kn, n = Vn, r = e, i = n, o = jr;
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
              x: Math.round(r(c, f) / Y) * Y,
              y: Math.round(i(c, f) / Y) * Y,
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
            for (var p = f.site, v = f.edges.sort(iu), M = -1, g = v.length, m, y = v[g - 1].edge, x = y.l === p ? y.r : y.l; ++M < g; )
              m = x, y = v[M].edge, x = y.l === p ? y.r : y.l, h < m.i && h < x.i && $l(p, m, x) < 0 && c.push([s[h], s[m.i], s[x.i]]);
          }), c;
        }, u.x = function(s) {
          return arguments.length ? (r = zt(e = s), u) : e;
        }, u.y = function(s) {
          return arguments.length ? (i = zt(n = s), u) : n;
        }, u.clipExtent = function(s) {
          return arguments.length ? (o = s ?? jr, u) : o === jr ? null : o;
        }, u.size = function(s) {
          return arguments.length ? u.clipExtent(s && [[0, 0], s]) : o === jr ? null : o && o[1];
        }, u;
      };
      var jr = [[-1e6, -1e6], [1e6, 1e6]];
      function $l(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      l.geom.delaunay = function(t) {
        return l.geom.voronoi().triangles(t);
      }, l.geom.quadtree = function(t, e, n, r, i) {
        var o = kn, u = Vn, a;
        if (a = arguments.length)
          return o = jl, u = Il, a === 3 && (i = n, r = e, n = e = 0), s(t);
        function s(c) {
          var f, h = zt(o), p = zt(u), v, M, g, m, y, x, _, b;
          if (e != null)
            y = e, x = n, _ = r, b = i;
          else if (_ = b = -(y = x = 1 / 0), v = [], M = [], m = c.length, a) for (g = 0; g < m; ++g)
            f = c[g], f.x < y && (y = f.x), f.y < x && (x = f.y), f.x > _ && (_ = f.x), f.y > b && (b = f.y), v.push(f.x), M.push(f.y);
          else for (g = 0; g < m; ++g) {
            var E = +h(f = c[g], g), C = +p(f, g);
            E < y && (y = E), C < x && (x = C), E > _ && (_ = E), C > b && (b = C), v.push(E), M.push(C);
          }
          var k = _ - y, S = b - x;
          k > S ? b = x + k : _ = y + S;
          function R(O, $, z, P, D, T, q, Z) {
            if (!(isNaN(z) || isNaN(P)))
              if (O.leaf) {
                var ut = O.x, pt = O.y;
                if (ut != null)
                  if (H(ut - z) + H(pt - P) < 0.01)
                    L(O, $, z, P, D, T, q, Z);
                  else {
                    var xt = O.point;
                    O.x = O.y = O.point = null, L(O, xt, ut, pt, D, T, q, Z), L(O, $, z, P, D, T, q, Z);
                  }
                else
                  O.x = z, O.y = P, O.point = $;
              } else
                L(O, $, z, P, D, T, q, Z);
          }
          function L(O, $, z, P, D, T, q, Z) {
            var ut = (D + q) * 0.5, pt = (T + Z) * 0.5, xt = z >= ut, Tt = P >= pt, Gt = Tt << 1 | xt;
            O.leaf = !1, O = O.nodes[Gt] || (O.nodes[Gt] = uu()), xt ? D = ut : q = ut, Tt ? T = pt : Z = pt, R(O, $, z, P, D, T, q, Z);
          }
          var V = uu();
          if (V.add = function(O) {
            R(V, O, +h(O, ++g), +p(O, g), y, x, _, b);
          }, V.visit = function(O) {
            Qn(O, V, y, x, _, b);
          }, V.find = function(O) {
            return Bl(V, O[0], O[1], y, x, _, b);
          }, g = -1, e == null) {
            for (; ++g < m; )
              R(V, c[g], v[g], M[g], y, x, _, b);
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
      function jl(t) {
        return t.x;
      }
      function Il(t) {
        return t.y;
      }
      function uu() {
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
      function Bl(t, e, n, r, i, o, u) {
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
            for (var b = f.nodes, E = (h + v) * 0.5, C = (p + M) * 0.5, k = e >= E, S = n >= C, R = S << 1 | k, L = R + 4; R < L; ++R)
              if (f = b[R & 3]) switch (R & 3) {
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
      l.interpolateRgb = Qi;
      function Qi(t, e) {
        t = l.rgb(t), e = l.rgb(e);
        var n = t.r, r = t.g, i = t.b, o = e.r - n, u = e.g - r, a = e.b - i;
        return function(s) {
          return "#" + wn(Math.round(n + o * s)) + wn(Math.round(r + u * s)) + wn(Math.round(i + a * s));
        };
      }
      l.interpolateObject = su;
      function su(t, e) {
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
      l.interpolateString = lu;
      function lu(t, e) {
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
        return (n === "string" ? cr.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? Qi : lu : e instanceof Qe ? Qi : Array.isArray(e) ? Ir : n === "object" && isNaN(e) ? su : qe)(t, e);
      }], l.interpolateArray = Ir;
      function Ir(t, e) {
        var n = [], r = [], i = t.length, o = e.length, u = Math.min(t.length, e.length), a;
        for (a = 0; a < u; ++a) n.push(on(t[a], e[a]));
        for (; a < i; ++a) r[a] = t[a];
        for (; a < o; ++a) r[a] = e[a];
        return function(s) {
          for (a = 0; a < u; ++a) r[a] = n[a](s);
          return r;
        };
      }
      var cu = function() {
        return Lt;
      }, Ul = l.map({
        linear: cu,
        poly: Wl,
        quad: function() {
          return Gl;
        },
        cubic: function() {
          return Yl;
        },
        sin: function() {
          return Ql;
        },
        exp: function() {
          return Zl;
        },
        circle: function() {
          return Jl;
        },
        elastic: Kl,
        back: tc,
        bounce: function() {
          return ec;
        }
      }), Hl = l.map({
        in: Lt,
        out: fu,
        "in-out": hu,
        "out-in": function(t) {
          return hu(fu(t));
        }
      });
      l.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, r = e >= 0 ? t.slice(e + 1) : "in";
        return n = Ul.get(n) || cu, r = Hl.get(r) || Lt, Vl(r(n.apply(null, w.call(arguments, 1))));
      };
      function Vl(t) {
        return function(e) {
          return e <= 0 ? 0 : e >= 1 ? 1 : t(e);
        };
      }
      function fu(t) {
        return function(e) {
          return 1 - t(1 - e);
        };
      }
      function hu(t) {
        return function(e) {
          return 0.5 * (e < 0.5 ? t(2 * e) : 2 - t(2 - 2 * e));
        };
      }
      function Gl(t) {
        return t * t;
      }
      function Yl(t) {
        return t * t * t;
      }
      function Xl(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var e = t * t, n = e * t;
        return 4 * (t < 0.5 ? n : 3 * (t - e) + n - 0.75);
      }
      function Wl(t) {
        return function(e) {
          return Math.pow(e, t);
        };
      }
      function Ql(t) {
        return 1 - Math.cos(t * Dt);
      }
      function Zl(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function Jl(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function Kl(t, e) {
        var n;
        return arguments.length < 2 && (e = 0.45), arguments.length ? n = e / oe * Math.asin(1 / t) : (t = 1, n = e / 4), function(r) {
          return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - n) * oe / e);
        };
      }
      function tc(t) {
        return t || (t = 1.70158), function(e) {
          return e * e * ((t + 1) * e - t);
        };
      }
      function ec(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      l.interpolateHcl = nc;
      function nc(t, e) {
        t = l.hcl(t), e = l.hcl(e);
        var n = t.h, r = t.c, i = t.l, o = e.h - n, u = e.c - r, a = e.l - i;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.c : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return wi(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      l.interpolateHsl = rc;
      function rc(t, e) {
        t = l.hsl(t), e = l.hsl(e);
        var n = t.h, r = t.s, i = t.l, o = e.h - n, u = e.s - r, a = e.l - i;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.s : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return yi(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      l.interpolateLab = ic;
      function ic(t, e) {
        t = l.lab(t), e = l.lab(e);
        var n = t.l, r = t.a, i = t.b, o = e.l - n, u = e.a - r, a = e.b - i;
        return function(s) {
          return Ko(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      l.interpolateRound = du;
      function du(t, e) {
        return e -= t, function(n) {
          return Math.round(t + e * n);
        };
      }
      l.transform = function(t) {
        var e = N.createElementNS(l.ns.prefix.svg, "g");
        return (l.transform = function(n) {
          if (n != null) {
            e.setAttribute("transform", n);
            var r = e.transform.baseVal.consolidate();
          }
          return new pu(r ? r.matrix : ac);
        })(t);
      };
      function pu(t) {
        var e = [t.a, t.b], n = [t.c, t.d], r = mu(e), i = gu(e, n), o = mu(oc(n, e, -i)) || 0;
        e[0] * n[1] < n[0] * e[1] && (e[0] *= -1, e[1] *= -1, r *= -1, i *= -1), this.rotate = (r ? Math.atan2(e[1], e[0]) : Math.atan2(-n[0], n[1])) * Pt, this.translate = [t.e, t.f], this.scale = [r, o], this.skew = o ? Math.atan2(i, o) * Pt : 0;
      }
      pu.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function gu(t, e) {
        return t[0] * e[0] + t[1] * e[1];
      }
      function mu(t) {
        var e = Math.sqrt(gu(t, t));
        return e && (t[0] /= e, t[1] /= e), e;
      }
      function oc(t, e, n) {
        return t[0] += n * e[0], t[1] += n * e[1], t;
      }
      var ac = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      l.interpolateTransform = vu;
      function Nn(t) {
        return t.length ? t.pop() + "," : "";
      }
      function uc(t, e, n, r) {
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
      function sc(t, e, n, r) {
        t !== e ? (t - e > 180 ? e += 360 : e - t > 180 && (t += 360), r.push({
          i: n.push(Nn(n) + "rotate(", null, ")") - 2,
          x: qe(t, e)
        })) : e && n.push(Nn(n) + "rotate(" + e + ")");
      }
      function lc(t, e, n, r) {
        t !== e ? r.push({
          i: n.push(Nn(n) + "skewX(", null, ")") - 2,
          x: qe(t, e)
        }) : e && n.push(Nn(n) + "skewX(" + e + ")");
      }
      function cc(t, e, n, r) {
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
      function vu(t, e) {
        var n = [], r = [];
        return t = l.transform(t), e = l.transform(e), uc(t.translate, e.translate, n, r), sc(t.rotate, e.rotate, n, r), lc(t.skew, e.skew, n, r), cc(t.scale, e.scale, n, r), t = e = null, function(i) {
          for (var o = -1, u = r.length, a; ++o < u; ) n[(a = r[o]).i] = a.x(i);
          return n.join("");
        };
      }
      function fc(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return (n - t) / e;
        };
      }
      function hc(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return Math.max(0, Math.min(1, (n - t) / e));
        };
      }
      l.layout = {}, l.layout.bundle = function() {
        return function(t) {
          for (var e = [], n = -1, r = t.length; ++n < r; ) e.push(dc(t[n]));
          return e;
        };
      };
      function dc(t) {
        for (var e = t.source, n = t.target, r = pc(e, n), i = [e]; e !== r; )
          e = e.parent, i.push(e);
        for (var o = i.length; n !== r; )
          i.splice(o, 0, n), n = n.parent;
        return i;
      }
      function yu(t) {
        for (var e = [], n = t.parent; n != null; )
          e.push(t), t = n, n = n.parent;
        return e.push(t), e;
      }
      function pc(t, e) {
        if (t === e) return t;
        for (var n = yu(t), r = yu(e), i = n.pop(), o = r.pop(), u = null; i === o; )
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
            V.sort(function($, z) {
              return a(r[O][$], r[O][z]);
            });
          }), g = (oe - o * i) / g, m = 0, x = -1; ++x < i; ) {
            for (y = m, _ = -1; ++_ < i; ) {
              var b = v[x], E = M[b][_], C = r[b][E], k = m, S = m += C * g;
              h[b + "-" + E] = {
                index: b,
                subindex: E,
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
        var t = {}, e = l.dispatch("start", "tick", "end"), n, r = [1, 1], i, o, u = 0.9, a = _c, s = wc, c = -30, f = bc, h = 0.1, p = 0.64, v = [], M = [], g, m, y;
        function x(b) {
          return function(E, C, k, S) {
            if (E.point !== b) {
              var R = E.cx - b.x, L = E.cy - b.y, V = S - C, O = R * R + L * L;
              if (V * V / p < O) {
                if (O < f) {
                  var $ = E.charge / O;
                  b.px -= R * $, b.py -= L * $;
                }
                return !0;
              }
              if (E.point && O && O < f) {
                var $ = E.pointCharge / O;
                b.px -= R * $, b.py -= L * $;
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
          var b = v.length, E = M.length, C, k, S, R, L, V, O, $, z;
          for (k = 0; k < E; ++k)
            S = M[k], R = S.source, L = S.target, $ = L.x - R.x, z = L.y - R.y, (V = $ * $ + z * z) && (V = o * m[k] * ((V = Math.sqrt(V)) - g[k]) / V, $ *= V, z *= V, L.x -= $ * (O = R.weight + L.weight ? R.weight / (R.weight + L.weight) : 0.5), L.y -= z * O, R.x += $ * (O = 1 - O), R.y += z * O);
          if ((O = o * h) && ($ = r[0] / 2, z = r[1] / 2, k = -1, O))
            for (; ++k < b; )
              S = v[k], S.x += ($ - S.x) * O, S.y += (z - S.y) * O;
          if (c)
            for (_u(C = l.geom.quadtree(v), o, y), k = -1; ++k < b; )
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
          var b, E = v.length, C = M.length, k = r[0], S = r[1], R, L;
          for (b = 0; b < E; ++b)
            (L = v[b]).index = b, L.weight = 0;
          for (b = 0; b < C; ++b)
            L = M[b], typeof L.source == "number" && (L.source = v[L.source]), typeof L.target == "number" && (L.target = v[L.target]), ++L.source.weight, ++L.target.weight;
          for (b = 0; b < E; ++b)
            L = v[b], isNaN(L.x) && (L.x = V("x", k)), isNaN(L.y) && (L.y = V("y", S)), isNaN(L.px) && (L.px = L.x), isNaN(L.py) && (L.py = L.y);
          if (g = [], typeof a == "function") for (b = 0; b < C; ++b) g[b] = +a.call(this, M[b], b);
          else for (b = 0; b < C; ++b) g[b] = a;
          if (m = [], typeof s == "function") for (b = 0; b < C; ++b) m[b] = +s.call(this, M[b], b);
          else for (b = 0; b < C; ++b) m[b] = s;
          if (y = [], typeof c == "function") for (b = 0; b < E; ++b) y[b] = +c.call(this, v[b], b);
          else for (b = 0; b < E; ++b) y[b] = c;
          function V(O, $) {
            if (!R) {
              for (R = new Array(E), D = 0; D < E; ++D)
                R[D] = [];
              for (D = 0; D < C; ++D) {
                var z = M[D];
                R[z.source.index].push(z.target), R[z.target.index].push(z.source);
              }
            }
            for (var P = R[b], D = -1, T = P.length, q; ++D < T; ) if (!isNaN(q = P[D][O])) return q;
            return Math.random() * $;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (i || (i = l.behavior.drag().origin(Lt).on("dragstart.force", gc).on("drag.force", _).on("dragend.force", mc)), !arguments.length) return i;
          this.on("mouseover.force", vc).on("mouseout.force", yc).call(i);
        };
        function _(b) {
          b.px = l.event.x, b.py = l.event.y, t.resume();
        }
        return l.rebind(t, e, "on");
      };
      function gc(t) {
        t.fixed |= 2;
      }
      function mc(t) {
        t.fixed &= -7;
      }
      function vc(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function yc(t) {
        t.fixed &= -5;
      }
      function _u(t, e, n) {
        var r = 0, i = 0;
        if (t.charge = 0, !t.leaf)
          for (var o = t.nodes, u = o.length, a = -1, s; ++a < u; )
            s = o[a], s != null && (_u(s, e, n), t.charge += s.charge, r += s.charge * s.cx, i += s.charge * s.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var c = e * n[t.point.index];
          t.charge += t.pointCharge = c, r += c * t.point.x, i += c * t.point.y;
        }
        t.cx = r / t.charge, t.cy = i / t.charge;
      }
      var _c = 20, wc = 1, bc = 1 / 0;
      l.layout.hierarchy = function() {
        var t = Sc, e = Mc, n = xc;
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
        return l.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = kc, t;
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
      function Mc(t) {
        return t.children;
      }
      function xc(t) {
        return t.value;
      }
      function Sc(t, e) {
        return e.value - t.value;
      }
      function kc(t) {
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
        var t = Number, e = wu, n = 0, r = oe, i = 0;
        function o(u) {
          var a = u.length, s = u.map(function(x, _) {
            return +t.call(o, x, _);
          }), c = +(typeof n == "function" ? n.apply(this, arguments) : n), f = (typeof r == "function" ? r.apply(this, arguments) : r) - c, h = Math.min(Math.abs(f) / a, +(typeof i == "function" ? i.apply(this, arguments) : i)), p = h * (f < 0 ? -1 : 1), v = l.sum(s), M = v ? (f - a * p) / v : 0, g = l.range(a), m = [], y;
          return e != null && g.sort(e === wu ? function(x, _) {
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
      var wu = {};
      l.layout.stack = function() {
        var t = Lt, e = Ki, n = to, r = Ac, i = Cc, o = Ec;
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
          return arguments.length ? (e = typeof a == "function" ? a : zc.get(a) || Ki, u) : e;
        }, u.offset = function(a) {
          return arguments.length ? (n = typeof a == "function" ? a : Nc.get(a) || to, u) : n;
        }, u.x = function(a) {
          return arguments.length ? (i = a, u) : i;
        }, u.y = function(a) {
          return arguments.length ? (o = a, u) : o;
        }, u.out = function(a) {
          return arguments.length ? (r = a, u) : r;
        }, u;
      };
      function Cc(t) {
        return t.x;
      }
      function Ec(t) {
        return t.y;
      }
      function Ac(t, e, n) {
        t.y0 = e, t.y = n;
      }
      var zc = l.map({
        "inside-out": function(t) {
          var e = t.length, n, r, i = t.map(Tc), o = t.map(Rc), u = l.range(e).sort(function(h, p) {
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
      }), Nc = l.map({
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
      function Tc(t) {
        for (var e = 1, n = 0, r = t[0][1], i, o = t.length; e < o; ++e)
          (i = t[e][1]) > r && (n = e, r = i);
        return n;
      }
      function Rc(t) {
        return t.reduce(Pc, 0);
      }
      function Pc(t, e) {
        return t + e[1];
      }
      l.layout.histogram = function() {
        var t = !0, e = Number, n = qc, r = Lc;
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
            return bu(u, o);
          } : zt(o), i) : r;
        }, i.frequency = function(o) {
          return arguments.length ? (t = !!o, i) : t;
        }, i;
      };
      function Lc(t, e) {
        return bu(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function bu(t, e) {
        for (var n = -1, r = +t[0], i = (t[1] - r) / e, o = []; ++n <= e; ) o[n] = i * n + r;
        return o;
      }
      function qc(t) {
        return [l.min(t), l.max(t)];
      }
      l.layout.pack = function() {
        var t = l.layout.hierarchy().sort(Dc), e = 0, n = [1, 1], r;
        function i(o, u) {
          var a = t.call(this, o, u), s = a[0], c = n[0], f = n[1], h = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
            return r;
          };
          if (s.x = s.y = 0, ke(s, function(v) {
            v.r = +h(v.value);
          }), ke(s, Su), e) {
            var p = e * (r ? 1 : Math.max(2 * s.r / c, 2 * s.r / f)) / 2;
            ke(s, function(v) {
              v.r += p;
            }), ke(s, Su), ke(s, function(v) {
              v.r -= p;
            });
          }
          return ku(s, c / 2, f / 2, r ? 1 : 1 / Math.max(2 * s.r / c, 2 * s.r / f)), a;
        }
        return i.size = function(o) {
          return arguments.length ? (n = o, i) : n;
        }, i.radius = function(o) {
          return arguments.length ? (r = o == null || typeof o == "function" ? o : +o, i) : r;
        }, i.padding = function(o) {
          return arguments.length ? (e = +o, i) : e;
        }, Zn(i, t);
      };
      function Dc(t, e) {
        return t.value - e.value;
      }
      function eo(t, e) {
        var n = t._pack_next;
        t._pack_next = e, e._pack_prev = t, e._pack_next = n, n._pack_prev = e;
      }
      function Mu(t, e) {
        t._pack_next = e, e._pack_prev = t;
      }
      function xu(t, e) {
        var n = e.x - t.x, r = e.y - t.y, i = t.r + e.r;
        return 0.999 * i * i > n * n + r * r;
      }
      function Su(t) {
        if (!(e = t.children) || !(p = e.length)) return;
        var e, n = 1 / 0, r = -1 / 0, i = 1 / 0, o = -1 / 0, u, a, s, c, f, h, p;
        function v(b) {
          n = Math.min(b.x - b.r, n), r = Math.max(b.x + b.r, r), i = Math.min(b.y - b.r, i), o = Math.max(b.y + b.r, o);
        }
        if (e.forEach(Oc), u = e[0], u.x = -u.r, u.y = 0, v(u), p > 1 && (a = e[1], a.x = a.r, a.y = 0, v(a), p > 2))
          for (s = e[2], Cu(u, a, s), v(s), eo(u, s), u._pack_prev = s, eo(s, a), a = u._pack_next, c = 3; c < p; c++) {
            Cu(u, a, s = e[c]);
            var M = 0, g = 1, m = 1;
            for (f = a._pack_next; f !== a; f = f._pack_next, g++)
              if (xu(f, s)) {
                M = 1;
                break;
              }
            if (M == 1)
              for (h = u._pack_prev; h !== f._pack_prev && !xu(h, s); h = h._pack_prev, m++)
                ;
            M ? (g < m || g == m && a.r < u.r ? Mu(u, a = f) : Mu(u = h, a), c--) : (eo(u, s), a = s, v(s));
          }
        var y = (n + r) / 2, x = (i + o) / 2, _ = 0;
        for (c = 0; c < p; c++)
          s = e[c], s.x -= y, s.y -= x, _ = Math.max(_, s.r + Math.sqrt(s.x * s.x + s.y * s.y));
        t.r = _, e.forEach(Fc);
      }
      function Oc(t) {
        t._pack_next = t._pack_prev = t;
      }
      function Fc(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function ku(t, e, n, r) {
        var i = t.children;
        if (t.x = e += r * t.x, t.y = n += r * t.y, t.r *= r, i)
          for (var o = -1, u = i.length; ++o < u; ) ku(i[o], e, n, r);
      }
      function Cu(t, e, n) {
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
        var t = l.layout.hierarchy().sort(null).value(null), e = Eu, n = [1, 1], r = null;
        function i(f, h) {
          var p = t.call(this, f, h), v = p[0], M = o(v);
          if (ke(M, u), M.parent.m = -M.z, Jn(M, a), r) Jn(v, c);
          else {
            var g = v, m = v, y = v;
            Jn(v, function(E) {
              E.x < g.x && (g = E), E.x > m.x && (m = E), E.depth > y.depth && (y = E);
            });
            var x = e(g, m) / 2 - g.x, _ = n[0] / (m.x + e(m, g) / 2 + x), b = n[1] / (y.depth || 1);
            Jn(v, function(E) {
              E.x = (E.x + x) * _, E.y = E.depth * b;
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
            jc(f);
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
            for (var v = f, M = f, g = h, m = v.parent.children[0], y = v.m, x = M.m, _ = g.m, b = m.m, E; g = ro(g), v = no(v), g && v; )
              m = no(m), M = ro(M), M.a = f, E = g.z + _ - v.z - y + e(g._, v._), E > 0 && ($c(Ic(g, f, p), f, E), y += E, x += E), _ += g.m, y += v.m, b += m.m, x += M.m;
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
      function Eu(t, e) {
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
      function $c(t, e, n) {
        var r = n / (e.i - t.i);
        e.c -= r, e.s += n, t.c += r, e.z += n, e.m += n;
      }
      function jc(t) {
        for (var e = 0, n = 0, r = t.children, i = r.length, o; --i >= 0; )
          o = r[i], o.z += e, o.m += e, e += o.s + (n += o.c);
      }
      function Ic(t, e, n) {
        return t.a.parent === e.parent ? t.a : n;
      }
      l.layout.cluster = function() {
        var t = l.layout.hierarchy().sort(null).value(null), e = Eu, n = [1, 1], r = !1;
        function i(o, u) {
          var a = t.call(this, o, u), s = a[0], c, f = 0;
          ke(s, function(g) {
            var m = g.children;
            m && m.length ? (g.x = Uc(m), g.y = Bc(m)) : (g.x = c ? f += e(g, c) : 0, g.y = 0, c = g);
          });
          var h = Au(s), p = zu(s), v = h.x - e(h, p) / 2, M = p.x + e(p, h) / 2;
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
      function Bc(t) {
        return 1 + l.max(t, function(e) {
          return e.y;
        });
      }
      function Uc(t) {
        return t.reduce(function(e, n) {
          return e + n.x;
        }, 0) / t.length;
      }
      function Au(t) {
        var e = t.children;
        return e && e.length ? Au(e[0]) : t;
      }
      function zu(t) {
        var e = t.children, n;
        return e && (n = e.length) ? zu(e[n - 1]) : t;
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
            var y = i(g), x = [], _ = m.slice(), b, E = 1 / 0, C, k = a === "slice" ? y.dx : a === "dice" ? y.dy : a === "slice-dice" ? g.depth & 1 ? y.dy : y.dx : Math.min(y.dx, y.dy), S;
            for (c(_, y.dx * y.dy / g.value), x.area = 0; (S = _.length) > 0; )
              x.push(b = _[S - 1]), x.area += b.area, a !== "squarify" || (C = p(x, k)) <= E ? (_.pop(), E = C) : (x.area -= x.pop().area, v(x, k, y, !1), k = Math.min(y.dx, y.dy), x.length = x.area = 0, E = 1 / 0);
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
          for (var y = g.area, x, _ = 0, b = 1 / 0, E = -1, C = g.length; ++E < C; )
            (x = g[E].area) && (x < b && (b = x), x > _ && (_ = x));
          return y *= y, m *= m, y ? Math.max(m * _ * s / y, y / (m * b * s)) : 1 / 0;
        }
        function v(g, m, y, x) {
          var _ = -1, b = g.length, E = y.x, C = y.y, k = m ? e(g.area / m) : 0, S;
          if (m == y.dx) {
            for ((x || k > y.dy) && (k = y.dy); ++_ < b; )
              S = g[_], S.x = E, S.y = C, S.dy = k, E += S.dx = Math.min(y.x + y.dx - E, k ? e(S.area / k) : 0);
            S.z = !0, S.dx += y.x + y.dx - E, y.y += k, y.dy -= k;
          } else {
            for ((x || k > y.dx) && (k = y.dx); ++_ < b; )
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
            var b = g.call(M, _, _.depth);
            return b == null ? io(_) : Nu(_, typeof b == "number" ? [b, b, b, b] : b);
          }
          function y(_) {
            return Nu(_, g);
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
      function Nu(t, e) {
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
      function Hc(t, e, n, r) {
        var i = n(t[0], t[1]), o = r(e[0], e[1]);
        return function(u) {
          return o(i(u));
        };
      }
      function Ur(t, e) {
        var n = 0, r = t.length - 1, i = t[n], o = t[r], u;
        return o < i && (u = n, n = r, r = u, u = i, i = o, o = u), t[n] = e.floor(i), t[r] = e.ceil(o), t;
      }
      function Tu(t) {
        return t ? {
          floor: function(e) {
            return Math.floor(e / t) * t;
          },
          ceil: function(e) {
            return Math.ceil(e / t) * t;
          }
        } : Vc;
      }
      var Vc = {
        floor: Lt,
        ceil: Lt
      };
      function Gc(t, e, n, r) {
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
          var s = Math.min(t.length, e.length) > 2 ? Gc : Hc, c = r ? hc : fc;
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
          return a.range(s).interpolate(du);
        }, a.clamp = function(s) {
          return arguments.length ? (r = s, u()) : r;
        }, a.interpolate = function(s) {
          return arguments.length ? (n = s, u()) : n;
        }, a.ticks = function(s) {
          return ao(t, s);
        }, a.tickFormat = function(s, c) {
          return uo(t, s, c);
        }, a.nice = function(s) {
          return Pu(t, s), u();
        }, a.copy = function() {
          return Ru(t, e, n, r);
        }, u();
      }
      function oo(t, e) {
        return l.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function Pu(t, e) {
        return Ur(t, Tu(Rn(t, e)[2])), Ur(t, Tu(Rn(t, e)[2])), t;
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
          var i = sa.exec(n);
          if (i.shift(), i[8] === "s") {
            var o = l.formatPrefix(Math.max(H(r[0]), H(r[1])));
            return i[7] || (i[7] = "." + Hr(o.scale(r[2]))), i[8] = "f", n = l.format(i.join("")), function(u) {
              return n(o.scale(u)) + o.symbol;
            };
          }
          i[7] || (i[7] = "." + Xc(i[8], r)), n = i.join("");
        } else
          n = ",." + Hr(r[2]) + "f";
        return l.format(n);
      }
      var Yc = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function Hr(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Xc(t, e) {
        var n = Hr(e[2]);
        return t in Yc ? Math.abs(n - Hr(Math.max(H(e[0]), H(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
      }
      l.scale.log = function() {
        return Lu(l.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function Lu(t, e, n, r) {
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
          var a = Ur(r.map(i), n ? Math : Wc);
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
          if (!arguments.length) return qu;
          arguments.length < 2 ? s = qu : typeof s != "function" && (s = l.format(s));
          var c = Math.max(1, e * a / u.ticks().length);
          return function(f) {
            var h = f / o(Math.round(i(f)));
            return h * e < e - 0.5 && (h *= e), h <= c ? s(f) : "";
          };
        }, u.copy = function() {
          return Lu(t.copy(), e, n, r);
        }, oo(u, t);
      }
      var qu = l.format(".0e"), Wc = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      l.scale.pow = function() {
        return Du(l.scale.linear(), 1, [0, 1]);
      };
      function Du(t, e, n) {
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
          return o.domain(Pu(n, u));
        }, o.exponent = function(u) {
          return arguments.length ? (r = Vr(e = u), i = Vr(1 / e), t.domain(n.map(r)), o) : e;
        }, o.copy = function() {
          return Du(t.copy(), e, n);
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
        return Ou([], {
          t: "range",
          a: [[]]
        });
      };
      function Ou(t, e) {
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
          return Ou(t, e);
        }, o.domain(t);
      }
      l.scale.category10 = function() {
        return l.scale.ordinal().range(Qc);
      }, l.scale.category20 = function() {
        return l.scale.ordinal().range(Zc);
      }, l.scale.category20b = function() {
        return l.scale.ordinal().range(Jc);
      }, l.scale.category20c = function() {
        return l.scale.ordinal().range(Kc);
      };
      var Qc = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(sr), Zc = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(sr), Jc = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(sr), Kc = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(sr);
      l.scale.quantile = function() {
        return Fu([], []);
      };
      function Fu(t, e) {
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
          return Fu(t, e);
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
        return Iu([0, 1]);
      };
      function Iu(t) {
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
          return Iu(t);
        }, e;
      }
      l.svg = {};
      function tf() {
        return 0;
      }
      l.svg.arc = function() {
        var t = ef, e = nf, n = tf, r = Gr, i = Bu, o = Uu, u = rf;
        function a() {
          var c = Math.max(0, +t.apply(this, arguments)), f = Math.max(0, +e.apply(this, arguments)), h = i.apply(this, arguments) - Dt, p = o.apply(this, arguments) - Dt, v = Math.abs(p - h), M = h > p ? 0 : 1;
          if (f < c && (g = f, f = c, c = g), v >= Fs) return s(f, M) + (c ? s(c, 1 - M) : "") + "Z";
          var g, m, y, x, _ = 0, b = 0, E, C, k, S, R, L, V, O, $ = [];
          if ((x = (+u.apply(this, arguments) || 0) / 2) && (y = r === Gr ? Math.sqrt(c * c + f * f) : +r.apply(this, arguments), M || (b *= -1), f && (b = je(y / f * Math.sin(x))), c && (_ = je(y / c * Math.sin(x)))), f) {
            E = f * Math.cos(h + b), C = f * Math.sin(h + b), k = f * Math.cos(p - b), S = f * Math.sin(p - b);
            var z = Math.abs(p - h - 2 * b) <= dt ? 0 : 1;
            if (b && Yr(E, C, k, S) === M ^ z) {
              var P = (h + p) / 2;
              E = f * Math.cos(P), C = f * Math.sin(P), k = S = null;
            }
          } else
            E = C = 0;
          if (c) {
            R = c * Math.cos(p - _), L = c * Math.sin(p - _), V = c * Math.cos(h + _), O = c * Math.sin(h + _);
            var D = Math.abs(h - p + 2 * _) <= dt ? 0 : 1;
            if (_ && Yr(R, L, V, O) === 1 - M ^ D) {
              var T = (h + p) / 2;
              R = c * Math.cos(T), L = c * Math.sin(T), V = O = null;
            }
          } else
            R = L = 0;
          if (v > Y && (g = Math.min(Math.abs(f - c) / 2, +n.apply(this, arguments))) > 1e-3) {
            m = c < f ^ M ? 0 : 1;
            var q = g, Z = g;
            if (v < dt) {
              var ut = V == null ? [R, L] : k == null ? [E, C] : Vi([E, C], [V, O], [k, S], [R, L]), pt = E - ut[0], xt = C - ut[1], Tt = k - ut[0], Gt = S - ut[1], Jt = 1 / Math.sin(Math.acos((pt * Tt + xt * Gt) / (Math.sqrt(pt * pt + xt * xt) * Math.sqrt(Tt * Tt + Gt * Gt))) / 2), Yt = Math.sqrt(ut[0] * ut[0] + ut[1] * ut[1]);
              Z = Math.min(g, (c - Yt) / (Jt - 1)), q = Math.min(g, (f - Yt) / (Jt + 1));
            }
            if (k != null) {
              var ne = Xr(V == null ? [R, L] : [V, O], [E, C], f, q, M), Ht = Xr([k, S], [R, L], f, q, M);
              g === q ? $.push("M", ne[0], "A", q, ",", q, " 0 0,", m, " ", ne[1], "A", f, ",", f, " 0 ", 1 - M ^ Yr(ne[1][0], ne[1][1], Ht[1][0], Ht[1][1]), ",", M, " ", Ht[1], "A", q, ",", q, " 0 0,", m, " ", Ht[0]) : $.push("M", ne[0], "A", q, ",", q, " 0 1,", m, " ", Ht[0]);
            } else
              $.push("M", E, ",", C);
            if (V != null) {
              var re = Xr([E, C], [V, O], c, -Z, M), sn = Xr([R, L], k == null ? [E, C] : [k, S], c, -Z, M);
              g === Z ? $.push("L", sn[0], "A", Z, ",", Z, " 0 0,", m, " ", sn[1], "A", c, ",", c, " 0 ", M ^ Yr(sn[1][0], sn[1][1], re[1][0], re[1][1]), ",", 1 - M, " ", re[1], "A", Z, ",", Z, " 0 0,", m, " ", re[0]) : $.push("L", sn[0], "A", Z, ",", Z, " 0 0,", m, " ", re[0]);
            } else
              $.push("L", R, ",", L);
          } else
            $.push("M", E, ",", C), k != null && $.push("A", f, ",", f, " 0 ", z, ",", M, " ", k, ",", S), $.push("L", R, ",", L), V != null && $.push("A", c, ",", c, " 0 ", D, ",", 1 - M, " ", V, ",", O);
          return $.push("Z"), $.join("");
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
          var c = (+t.apply(this, arguments) + +e.apply(this, arguments)) / 2, f = (+i.apply(this, arguments) + +o.apply(this, arguments)) / 2 - Dt;
          return [Math.cos(f) * c, Math.sin(f) * c];
        }, a;
      };
      var Gr = "auto";
      function ef(t) {
        return t.innerRadius;
      }
      function nf(t) {
        return t.outerRadius;
      }
      function Bu(t) {
        return t.startAngle;
      }
      function Uu(t) {
        return t.endAngle;
      }
      function rf(t) {
        return t && t.padAngle;
      }
      function Yr(t, e, n, r) {
        return (t - n) * e - (e - r) * t > 0 ? 0 : 1;
      }
      function Xr(t, e, n, r, i) {
        var o = t[0] - e[0], u = t[1] - e[1], a = (i ? r : -r) / Math.sqrt(o * o + u * u), s = a * u, c = -a * o, f = t[0] + s, h = t[1] + c, p = e[0] + s, v = e[1] + c, M = (f + p) / 2, g = (h + v) / 2, m = p - f, y = v - h, x = m * m + y * y, _ = n - r, b = f * v - p * h, E = (y < 0 ? -1 : 1) * Math.sqrt(Math.max(0, _ * _ * x - b * b)), C = (b * y - m * E) / x, k = (-b * m - y * E) / x, S = (b * y + m * E) / x, R = (-b * m + y * E) / x, L = C - M, V = k - g, O = S - M, $ = R - g;
        return L * L + V * V > O * O + $ * $ && (C = S, k = R), [[C - s, k - c], [C * n / _, k * n / _]];
      }
      function Hu(t) {
        var e = kn, n = Vn, r = Bn, i = ve, o = i.key, u = 0.7;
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
          return arguments.length ? (typeof s == "function" ? o = i = s : o = (i = so.get(s) || ve).key, a) : o;
        }, a.tension = function(s) {
          return arguments.length ? (u = s, a) : u;
        }, a;
      }
      l.svg.line = function() {
        return Hu(Lt);
      };
      var so = l.map({
        linear: ve,
        "linear-closed": Vu,
        step: of,
        "step-before": lo,
        "step-after": co,
        basis: Gu,
        "basis-open": lf,
        "basis-closed": cf,
        bundle: ff,
        cardinal: sf,
        "cardinal-open": af,
        "cardinal-closed": uf,
        monotone: pf
      });
      so.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function ve(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function Vu(t) {
        return t.join("L") + "Z";
      }
      function of(t) {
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
      function af(t, e) {
        return t.length < 4 ? ve(t) : t[1] + Wr(t.slice(1, -1), fo(t, e));
      }
      function uf(t, e) {
        return t.length < 3 ? Vu(t) : t[0] + Wr((t.push(t[0]), t), fo([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function sf(t, e) {
        return t.length < 3 ? ve(t) : t[0] + Wr(t, fo(t, e));
      }
      function Wr(t, e) {
        if (e.length < 1 || t.length != e.length && t.length != e.length + 2)
          return ve(t);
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
      function Gu(t) {
        if (t.length < 3) return ve(t);
        var e = 1, n = t.length, r = t[0], i = r[0], o = r[1], u = [i, i, i, (r = t[1])[0]], a = [o, o, o, r[1]], s = [i, ",", o, "L", se(Ge, u), ",", se(Ge, a)];
        for (t.push(t[n - 1]); ++e <= n; )
          r = t[e], u.shift(), u.push(r[0]), a.shift(), a.push(r[1]), ho(s, u, a);
        return t.pop(), s.push("L", r), s.join("");
      }
      function lf(t) {
        if (t.length < 4) return ve(t);
        for (var e = [], n = -1, r = t.length, i, o = [0], u = [0]; ++n < 3; )
          i = t[n], o.push(i[0]), u.push(i[1]);
        for (e.push(se(Ge, o) + "," + se(Ge, u)), --n; ++n < r; )
          i = t[n], o.shift(), o.push(i[0]), u.shift(), u.push(i[1]), ho(e, o, u);
        return e.join("");
      }
      function cf(t) {
        for (var e, n = -1, r = t.length, i = r + 4, o, u = [], a = []; ++n < 4; )
          o = t[n % r], u.push(o[0]), a.push(o[1]);
        for (e = [se(Ge, u), ",", se(Ge, a)], --n; ++n < i; )
          o = t[n % r], u.shift(), u.push(o[0]), a.shift(), a.push(o[1]), ho(e, u, a);
        return e.join("");
      }
      function ff(t, e) {
        var n = t.length - 1;
        if (n)
          for (var r = t[0][0], i = t[0][1], o = t[n][0] - r, u = t[n][1] - i, a = -1, s, c; ++a <= n; )
            s = t[a], c = a / n, s[0] = e * s[0] + (1 - e) * (r + c * o), s[1] = e * s[1] + (1 - e) * (i + c * u);
        return Gu(t);
      }
      function se(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var Yu = [0, 2 / 3, 1 / 3, 0], Xu = [0, 1 / 3, 2 / 3, 0], Ge = [0, 1 / 6, 2 / 3, 1 / 6];
      function ho(t, e, n) {
        t.push("C", se(Yu, e), ",", se(Yu, n), ",", se(Xu, e), ",", se(Xu, n), ",", se(Ge, e), ",", se(Ge, n));
      }
      function po(t, e) {
        return (e[1] - t[1]) / (e[0] - t[0]);
      }
      function hf(t) {
        for (var e = 0, n = t.length - 1, r = [], i = t[0], o = t[1], u = r[0] = po(i, o); ++e < n; )
          r[e] = (u + (u = po(i = o, o = t[e + 1]))) / 2;
        return r[e] = u, r;
      }
      function df(t) {
        for (var e = [], n, r, i, o, u = hf(t), a = -1, s = t.length - 1; ++a < s; )
          n = po(t[a], t[a + 1]), H(n) < Y ? u[a] = u[a + 1] = 0 : (r = u[a] / n, i = u[a + 1] / n, o = r * r + i * i, o > 9 && (o = n * 3 / Math.sqrt(o), u[a] = o * r, u[a + 1] = o * i));
        for (a = -1; ++a <= s; )
          o = (t[Math.min(s, a + 1)][0] - t[Math.max(0, a - 1)][0]) / (6 * (1 + u[a] * u[a])), e.push([o || 0, u[a] * o || 0]);
        return e;
      }
      function pf(t) {
        return t.length < 3 ? ve(t) : t[0] + Wr(t, df(t));
      }
      l.svg.line.radial = function() {
        var t = Hu(Wu);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function Wu(t) {
        for (var e, n = -1, r = t.length, i, o; ++n < r; )
          e = t[n], i = e[0], o = e[1] - Dt, e[0] = i * Math.cos(o), e[1] = i * Math.sin(o);
        return t;
      }
      function Qu(t) {
        var e = kn, n = kn, r = 0, i = Vn, o = Bn, u = ve, a = u.key, s = u, c = "L", f = 0.7;
        function h(p) {
          var v = [], M = [], g = [], m = -1, y = p.length, x, _ = zt(e), b = zt(r), E = e === n ? function() {
            return k;
          } : zt(n), C = r === i ? function() {
            return S;
          } : zt(i), k, S;
          function R() {
            v.push("M", u(t(g), f), c, s(t(M.reverse()), f), "Z");
          }
          for (; ++m < y; )
            o.call(this, x = p[m], m) ? (M.push([k = +_.call(this, x, m), S = +b.call(this, x, m)]), g.push([+E.call(this, x, m), +C.call(this, x, m)])) : M.length && (R(), M = [], g = []);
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
          return arguments.length ? (typeof p == "function" ? a = u = p : a = (u = so.get(p) || ve).key, s = u.reverse || u, c = u.closed ? "M" : "L", h) : a;
        }, h.tension = function(p) {
          return arguments.length ? (f = p, h) : f;
        }, h;
      }
      lo.reverse = co, co.reverse = lo, l.svg.area = function() {
        return Qu(Lt);
      }, l.svg.area.radial = function() {
        var t = Qu(Wu);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, l.svg.chord = function() {
        var t = ji, e = Ii, n = gf, r = Bu, i = Uu;
        function o(f, h) {
          var p = u(this, t, f, h), v = u(this, e, f, h);
          return "M" + p.p0 + s(p.r, p.p1, p.a1 - p.a0) + (a(p, v) ? c(p.r, p.p1, p.r, p.p0) : c(p.r, p.p1, v.r, v.p0) + s(v.r, v.p1, v.a1 - v.a0) + c(v.r, v.p1, p.r, p.p0)) + "Z";
        }
        function u(f, h, p, v) {
          var M = h.call(f, p, v), g = n.call(f, M, v), m = r.call(f, M, v) - Dt, y = i.call(f, M, v) - Dt;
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
      function gf(t) {
        return t.radius;
      }
      l.svg.diagonal = function() {
        var t = ji, e = Ii, n = Zu;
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
      function Zu(t) {
        return [t.x, t.y];
      }
      l.svg.diagonal.radial = function() {
        var t = l.svg.diagonal(), e = Zu, n = t.projection;
        return t.projection = function(r) {
          return arguments.length ? n(mf(e = r)) : e;
        }, t;
      };
      function mf(t) {
        return function() {
          var e = t.apply(this, arguments), n = e[0], r = e[1] - Dt;
          return [n * Math.cos(r), n * Math.sin(r)];
        };
      }
      l.svg.symbol = function() {
        var t = yf, e = vf;
        function n(r, i) {
          return (Ku.get(t.call(this, r, i)) || Ju)(e.call(this, r, i));
        }
        return n.type = function(r) {
          return arguments.length ? (t = zt(r), n) : t;
        }, n.size = function(r) {
          return arguments.length ? (e = zt(r), n) : e;
        }, n;
      };
      function vf() {
        return 64;
      }
      function yf() {
        return "circle";
      }
      function Ju(t) {
        var e = Math.sqrt(t / dt);
        return "M0," + e + "A" + e + "," + e + " 0 1,1 0," + -e + "A" + e + "," + e + " 0 1,1 0," + e + "Z";
      }
      var Ku = l.map({
        circle: Ju,
        cross: function(t) {
          var e = Math.sqrt(t / 5) / 2;
          return "M" + -3 * e + "," + -e + "H" + -e + "V" + -3 * e + "H" + e + "V" + -e + "H" + 3 * e + "V" + e + "H" + e + "V" + 3 * e + "H" + -e + "V" + e + "H" + -3 * e + "Z";
        },
        diamond: function(t) {
          var e = Math.sqrt(t / (2 * ts)), n = e * ts;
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
      l.svg.symbolTypes = Ku.keys();
      var Qr = Math.sqrt(3), ts = Math.tan(30 * ht);
      _t.transition = function(t) {
        for (var e = an || ++ns, n = mo(t), r = [], i, o, u = Jr || {
          time: Date.now(),
          ease: Xl,
          delay: 0,
          duration: 250
        }, a = -1, s = this.length; ++a < s; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, h = c.length; ++f < h; )
            (o = c[f]) && Kr(o, f, n, e, u), i.push(o);
        }
        return Kn(r, n, e);
      }, _t.interrupt = function(t) {
        return this.each(t == null ? Zr : es(mo(t)));
      };
      var Zr = es(mo());
      function es(t) {
        return function() {
          var e, n, r;
          (e = this[t]) && (r = e[n = e.active]) && (r.timer.c = null, r.timer.t = NaN, --e.count ? delete e[n] : delete this[t], e.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
        };
      }
      function Kn(t, e, n) {
        return mn(t, $t), t.namespace = e, t.id = n, t;
      }
      var $t = [], ns = 0, an, Jr;
      $t.call = _t.call, $t.empty = _t.empty, $t.node = _t.node, $t.size = _t.size, l.transition = function(t, e) {
        return t && t.transition ? an ? t.transition(e) : t : l.selection().transition(t);
      }, l.transition.prototype = $t, $t.select = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, u;
        t = yn(t);
        for (var a = -1, s = this.length; ++a < s; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, h = c.length; ++f < h; )
            (u = c[f]) && (o = t.call(u, u.__data__, f, a)) ? ("__data__" in u && (o.__data__ = u.__data__), Kr(o, f, n, e, u[n][e]), i.push(o)) : i.push(null);
        }
        return Kn(r, n, e);
      }, $t.selectAll = function(t) {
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
      }, $t.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = Fn(t));
        for (var o = 0, u = this.length; o < u; o++) {
          e.push(n = []);
          for (var r = this[o], a = 0, s = r.length; a < s; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return Kn(e, this.namespace, this.id);
      }, $t.tween = function(t, e) {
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
      $t.attr = function(t, e) {
        if (arguments.length < 2) {
          for (e in t) this.attr(e, t[e]);
          return this;
        }
        var n = t == "transform" ? vu : on, r = l.ns.qualify(t);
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
      }, $t.attrTween = function(t, e) {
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
      }, $t.style = function(t, e, n) {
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
            var a = j(this).getComputedStyle(this, null).getPropertyValue(t), s;
            return a !== u && (s = on(a, u), function(c) {
              this.style.setProperty(t, s(c), n);
            });
          });
        }
        return go(this, "style." + t, e, o);
      }, $t.styleTween = function(t, e, n) {
        arguments.length < 3 && (n = "");
        function r(i, o) {
          var u = e.call(this, i, o, j(this).getComputedStyle(this, null).getPropertyValue(t));
          return u && function(a) {
            this.style.setProperty(t, u(a), n);
          };
        }
        return this.tween("style." + t, r);
      }, $t.text = function(t) {
        return go(this, "text", t, _f);
      };
      function _f(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      $t.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var e;
          this[t].count < 2 && (e = this.parentNode) && e.removeChild(this);
        });
      }, $t.ease = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].ease : (typeof t != "function" && (t = l.ease.apply(l, arguments)), Ne(this, function(r) {
          r[n][e].ease = t;
        }));
      }, $t.delay = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].delay : Ne(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].delay = +t.call(r, r.__data__, i, o);
        } : (t = +t, function(r) {
          r[n][e].delay = t;
        }));
      }, $t.duration = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].duration : Ne(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].duration = Math.max(1, t.call(r, r.__data__, i, o));
        } : (t = Math.max(1, t), function(r) {
          r[n][e].duration = t;
        }));
      }, $t.each = function(t, e) {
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
      }, $t.transition = function() {
        for (var t = this.id, e = ++ns, n = this.namespace, r = [], i, o, u, a, s = 0, c = this.length; s < c; s++) {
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
          }, 0, a), o.active = r, u.event && u.event.start.call(t, t.__data__, e), h = [], u.tween.forEach(function(b, E) {
            (E = E.call(t, t.__data__, e)) && h.push(E);
          }), f = u.ease, c = u.duration;
        }
        function M(g) {
          for (var m = g / c, y = f(m), x = h.length; x > 0; )
            h[--x].call(t, y);
          if (m >= 1)
            return u.event && u.event.end.call(t, t.__data__, e), --o.count ? delete o[r] : delete t[n], 1;
        }
        u || (a = i.time, s = mr(p, 0, a), u = o[r] = {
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
        var t = l.scale.linear(), e = rs, n = 6, r = 6, i = 3, o = [10], u = null, a;
        function s(c) {
          c.each(function() {
            var f = l.select(this), h = this.__chart__ || t, p = this.__chart__ = t.copy(), v = u ?? (p.ticks ? p.ticks.apply(p, o) : p.domain()), M = a ?? (p.tickFormat ? p.tickFormat.apply(p, o) : Lt), g = f.selectAll(".tick").data(v, p), m = g.enter().insert("g", ".domain").attr("class", "tick").style("opacity", Y), y = l.transition(g.exit()).style("opacity", Y).remove(), x = l.transition(g.order()).style("opacity", 1), _ = Math.max(n, 0) + i, b, E = Br(p), C = f.selectAll(".domain").data([0]), k = (C.enter().append("path").attr("class", "domain"), l.transition(C));
            m.append("line"), m.append("text");
            var S = m.select("line"), R = x.select("line"), L = g.select("text").text(M), V = m.select("text"), O = x.select("text"), $ = e === "top" || e === "left" ? -1 : 1, z, P, D, T;
            if (e === "bottom" || e === "top" ? (b = bf, z = "x", D = "y", P = "x2", T = "y2", L.attr("dy", $ < 0 ? "0em" : ".71em").style("text-anchor", "middle"), k.attr("d", "M" + E[0] + "," + $ * r + "V0H" + E[1] + "V" + $ * r)) : (b = Mf, z = "y", D = "x", P = "y2", T = "x2", L.attr("dy", ".32em").style("text-anchor", $ < 0 ? "end" : "start"), k.attr("d", "M" + $ * r + "," + E[0] + "H0V" + E[1] + "H" + $ * r)), S.attr(T, $ * n), V.attr(D, $ * _), R.attr(P, 0).attr(T, $ * n), O.attr(z, 0).attr(D, $ * _), p.rangeBand) {
              var q = p, Z = q.rangeBand() / 2;
              h = p = function(ut) {
                return q(ut) + Z;
              };
            } else h.rangeBand ? h = p : y.call(b, p, h);
            m.call(b, h, p), x.call(b, p, p);
          });
        }
        return s.scale = function(c) {
          return arguments.length ? (t = c, s) : t;
        }, s.orient = function(c) {
          return arguments.length ? (e = c in wf ? c + "" : rs, s) : e;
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
      var rs = "bottom", wf = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function bf(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(" + (isFinite(i) ? i : n(r)) + ",0)";
        });
      }
      function Mf(t, e, n) {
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
            var x = m.selectAll(".resize").data(c, Lt);
            x.exit().remove(), x.enter().append("g").attr("class", function(C) {
              return "resize " + C;
            }).style("cursor", function(C) {
              return xf[C];
            }).append("rect").attr("x", function(C) {
              return /[ew]$/.test(C) ? -3 : null;
            }).attr("y", function(C) {
              return /^[ns]/.test(C) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), x.style("display", f.empty() ? "none" : null);
            var _ = l.transition(m), b = l.transition(y), E;
            e && (E = Br(e), b.attr("x", E[0]).attr("width", E[1] - E[0]), p(_)), n && (E = Br(n), b.attr("y", E[0]).attr("height", E[1] - E[0]), v(_)), h(_);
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
              var _ = Ir(r, y.x), b = Ir(i, y.y);
              return o = u = null, function(E) {
                r = y.x = _(E), i = y.y = b(E), m({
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
          var g = this, m = l.select(l.event.target), y = t.of(g, arguments), x = l.select(g), _ = m.datum(), b = !/^(n|s)$/.test(_) && e, E = !/^(e|w)$/.test(_) && n, C = m.classed("extent"), k = ir(g), S, R = l.mouse(g), L, V = l.select(j(g)).on("keydown.brush", z).on("keyup.brush", P);
          if (l.event.changedTouches ? V.on("touchmove.brush", D).on("touchend.brush", q) : V.on("mousemove.brush", D).on("mouseup.brush", q), x.interrupt().selectAll("*").interrupt(), C)
            R[0] = r[0] - R[0], R[1] = i[0] - R[1];
          else if (_) {
            var O = +/w$/.test(_), $ = +/^n/.test(_);
            L = [r[1 - O] - R[0], i[1 - $] - R[1]], R[0] = r[O], R[1] = i[$];
          } else l.event.altKey && (S = R.slice());
          x.style("pointer-events", "none").selectAll(".resize").style("display", null), l.select("body").style("cursor", m.style("cursor")), y({
            type: "brushstart"
          }), D();
          function z() {
            l.event.keyCode == 32 && (C || (S = null, R[0] -= r[1], R[1] -= i[1], C = 2), jt());
          }
          function P() {
            l.event.keyCode == 32 && C == 2 && (R[0] += r[1], R[1] += i[1], C = 0, jt());
          }
          function D() {
            var Z = l.mouse(g), ut = !1;
            L && (Z[0] += L[0], Z[1] += L[1]), C || (l.event.altKey ? (S || (S = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), R[0] = r[+(Z[0] < S[0])], R[1] = i[+(Z[1] < S[1])]) : S = null), b && T(Z, e, 0) && (p(x), ut = !0), E && T(Z, n, 1) && (v(x), ut = !0), ut && (h(x), y({
              type: "brush",
              mode: C ? "move" : "resize"
            }));
          }
          function T(Z, ut, pt) {
            var xt = Br(ut), Tt = xt[0], Gt = xt[1], Jt = R[pt], Yt = pt ? i : r, ne = Yt[1] - Yt[0], Ht, re;
            if (C && (Tt -= Jt, Gt -= ne + Jt), Ht = (pt ? s : a) ? Math.max(Tt, Math.min(Gt, Z[pt])) : Z[pt], C ? re = (Ht += Jt) + ne : (S && (Jt = Math.max(Tt, Math.min(Gt, 2 * S[pt] - Ht))), Jt < Ht ? (re = Ht, Ht = Jt) : re = Jt), Yt[0] != Ht || Yt[1] != re)
              return pt ? u = null : o = null, Yt[0] = Ht, Yt[1] = re, !0;
          }
          function q() {
            D(), x.style("pointer-events", "all").selectAll(".resize").style("display", f.empty() ? "none" : null), l.select("body").style("cursor", null), V.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), k(), y({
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
      var xf = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, vo = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], yo = J.format = da.timeFormat, is = yo.utc, os = is("%Y-%m-%dT%H:%M:%S.%LZ");
      yo.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? _o : os;
      function _o(t) {
        return t.toISOString();
      }
      _o.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, _o.toString = os.toString, J.second = Ze(function(t) {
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
          }), u)[2]] : c ? e[s / ti[c - 1] < ti[c] / s ? c - 1 : c] : [kf, Rn(o, u)[2]];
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
      var ti = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], bo = [[J.second, 1], [J.second, 5], [J.second, 15], [J.second, 30], [J.minute, 1], [J.minute, 5], [J.minute, 15], [J.minute, 30], [J.hour, 1], [J.hour, 3], [J.hour, 6], [J.hour, 12], [J.day, 1], [J.day, 2], [J.week, 1], [J.month, 1], [J.month, 3], [J.year, 1]], Sf = yo.multi([[".%L", function(t) {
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
      }], ["%Y", Bn]]), kf = {
        range: function(t, e, n) {
          return l.range(Math.ceil(t / n) * n, +e, n).map(un);
        },
        floor: Lt,
        ceil: Lt
      };
      bo.year = J.year, J.scale = function() {
        return wo(l.scale.linear(), bo, Sf);
      };
      var as = bo.map(function(t) {
        return [t[0].utc, t[1]];
      }), Cf = is.multi([[".%L", function(t) {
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
      as.year = J.year.utc, J.scale.utc = function() {
        return wo(l.scale.linear(), as, Cf);
      }, l.text = Ei(function(t) {
        return t.responseText;
      }), l.json = function(t, e) {
        return fr(t, "application/json", Ef, e);
      };
      function Ef(t) {
        return JSON.parse(t.responseText);
      }
      l.html = function(t, e) {
        return fr(t, "text/html", Af, e);
      };
      function Af(t) {
        var e = N.createRange();
        return e.selectNode(N.body), e.createContextualFragment(t.responseText);
      }
      l.xml = Ei(function(t) {
        return t.responseXML;
      }), d.exports ? d.exports = l : this.d3 = l;
    }).call(globalThis);
  })(Mo)), Mo.exports;
}
var Xf = Yf();
const ue = /* @__PURE__ */ Gf(Xf);
let Do = { timebuckets: [], formatNumber: (d) => d };
function Eo({ timebuckets: d = [], formatNumber: l = null } = {}) {
  Do = {
    timebuckets: d,
    formatNumber: typeof l == "function" ? l : (w) => w
  };
}
function ps() {
  return typeof window < "u" ? window.jQuery : null;
}
const hn = {
  header(d, l) {
    const w = ps();
    if (!w) return;
    const A = w("#grid_graph");
    A.html("");
    const N = l.range(), B = l.rangeBand(), j = ue.select(A.get(0)).append("svg");
    j.attr("height", "15px"), j.attr("width", Math.max(A.width(), 0));
    const F = Do.timebuckets;
    let U = 0;
    for (const W in F) {
      const it = d + N[W] + B / 2;
      if (U <= it) {
        const X = j.append("text").attr(
          "class",
          F[W].history ? "svgheaderhistory" : "svgheadertext"
        ).attr("x", it).attr("y", "12").attr("data-bucket", W).text(F[W].name).on("mouseenter", function() {
          const at = parseInt(w(this).attr("data-bucket")), ct = "&nbsp;" + F[at].startdate + " - " + F[at].enddate + "&nbsp;";
          hn.showTooltip(
            ct.replaceAll(" 00:00:00", ""),
            ue.event
          );
        }).on("mouseleave", function() {
          hn.hideTooltip(ue.event);
        }).on("mousemove", function() {
          hn.moveTooltip(ue.event);
        });
        U = it + X.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(d, l) {
    let w = ue.select("#tooltip");
    w.empty() && (w = ue.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), w.html("" + d).style("display", "block"), hn.moveTooltip(l);
  },
  hideTooltip(d) {
    ue.select("#tooltip").style("display", "none");
    const l = d || ue.event;
    if (l && typeof l.stopPropagation == "function")
      try {
        l.stopPropagation();
      } catch {
      }
  },
  moveTooltip(d) {
    const l = ps();
    if (!l) return;
    const w = d || ue.event || (typeof window < "u" ? window.event : null);
    if (!w) return;
    const A = w.pageX != null ? w.pageX : 0, N = w.pageY != null ? w.pageY : 0;
    let B = A + 5, j = N - 28;
    const F = l(window).width() - l("#tooltip").width() - 20, U = l(window).height() - l("#tooltip").height() - 20;
    if (B > F && (B = F, j = N + 5), j > U && (j = N - l("#tooltip").height() - 25), ue.select("#tooltip").style("left", B + "px").style("top", j + "px"), typeof w.stopPropagation == "function")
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
  return Do.formatNumber(d);
}
function Cs(d, l) {
  return d(l);
}
function Oo(d, l, w = null, A = null) {
  return !d || !l ? !1 : typeof d.mount == "function" ? (d.mount(l, w, A), !0) : w && typeof d.update == "function" ? (d.update(w), !0) : !1;
}
function Es(d, l) {
  return !d || typeof d.update != "function" ? !1 : (d.update(l), !0);
}
function Fo(d, l = null) {
  return !d || typeof d.destroy != "function" ? !1 : (d.destroy(l), !0);
}
function Qf({
  factory: d,
  rendererOptions: l = {},
  data: w = null,
  mountArgs: A = null,
  el: N = null,
  autoResize: B = !0,
  enabled: j = !0,
  prepare: F = null,
  onMount: U = null,
  onUpdate: W = null
} = {}) {
  const it = N || ii(null), X = ii(null), at = ii(null);
  let ct = null, nt = null, Nt = !1;
  const qt = () => ni(w), At = () => ni(A), H = () => ({ el: it.value, renderer: X.value });
  function St(Vt, Qt) {
    return console.error(Vt, Qt), at.value = Qt, !1;
  }
  function kt() {
    try {
      return Cs(d, {
        ...ni(l),
        d3: ue,
        graph: hn
      });
    } catch (Vt) {
      return St("Failed to create D3 renderer", Vt), null;
    }
  }
  function wt(Vt) {
    if (!it.value || !X.value && (X.value = kt(), !X.value))
      return !1;
    at.value = null;
    try {
      Oo(
        X.value,
        it.value,
        qt(),
        Vt ?? At()
      );
    } catch (Qt) {
      return St("Failed to mount D3 chart", Qt);
    }
    if (!Nt && (Nt = !0, typeof F == "function"))
      try {
        F(X.value, it.value);
      } catch (Qt) {
        St("Failed to prepare D3 chart", Qt);
      }
    return typeof U == "function" && U(H()), !0;
  }
  function Wt(Vt) {
    if (!X.value) return !1;
    try {
      if (!Es(X.value, Vt ?? qt())) return !1;
    } catch (Qt) {
      return St("Failed to update D3 chart", Qt);
    }
    return typeof W == "function" && W(H()), !0;
  }
  function we() {
    try {
      Fo(X.value, it.value);
    } catch {
    }
    X.value = null, Nt = !1;
  }
  function he() {
    return we(), wt();
  }
  function be() {
    !B || typeof ResizeObserver > "u" || !it.value || (ct = new ResizeObserver(() => {
      clearTimeout(nt), nt = setTimeout(() => Wt(), 150);
    }), ct.observe(it.value));
  }
  return No(async () => {
    await To(), j && wt(), be();
  }), nr(
    () => ni(w),
    (Vt) => {
      X.value && Wt(Vt);
    }
  ), Ro(() => {
    clearTimeout(nt), ct && (ct.disconnect(), ct = null), we();
  }), { el: it, renderer: X, error: at, mount: wt, update: Wt, remount: he };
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
  const w = fe(null), A = fe(!1), N = fe(null), B = fe(null);
  let j = 0;
  function F(W) {
    return W || "";
  }
  async function U() {
    const W = l.value, it = F(W), X = ++j;
    if (!W || W === "/") {
      B.value = W || "/";
      return;
    }
    A.value = !0, N.value = null, B.value = null, w.value = null;
    const at = $o();
    if (at && at.meta) {
      w.value = at.meta;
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
        w.value = nt, A.value = !1;
        return;
      }
    } catch {
    }
    const ct = W.includes("?") ? "&" : "?";
    try {
      const nt = await Xe(W + ct + "format=meta", {}, d);
      if (X !== j) return;
      if (typeof nt == "string") {
        B.value = W;
        return;
      }
      w.value = nt;
      try {
        d.setReportMeta(it, nt);
      } catch {
      }
    } catch (nt) {
      if (X !== j) return;
      nt && nt.status === 404 ? B.value = W : N.value = nt;
    } finally {
      X === j && (A.value = !1);
    }
  }
  return nr(l, U, { immediate: !0 }), { meta: w, loading: A, error: N, htmlFallback: B, reload: U };
}
function zd(d, l) {
  if (typeof d == "function" && l === void 0)
    return d;
  if (typeof l != "function") {
    const A = typeof d == "string" ? d : "", N = () => A;
    return N.staticPart = A, N;
  }
  const w = (A, N) => l(A, N);
  return w.staticPart = typeof d == "string" ? d : "", w;
}
function Nd(d) {
  try {
    const l = d && d.meta;
    if (l && typeof l.title == "function") return l.title;
    const w = d && d.matched;
    if (Array.isArray(w))
      for (let A = w.length - 1; A >= 0; A--) {
        const N = w[A] && w[A].meta;
        if (N && typeof N.title == "function") return N.title;
      }
  } catch {
  }
  return null;
}
function Td(d, l = "") {
  const w = l || "";
  return d ? w + (d.startsWith("/") ? d : "/" + d) || "/" : w || "/";
}
function As(d) {
  return typeof d == "string" ? d.replace(/\/+$/, "") : Array.isArray(d) ? d.map(As) : d;
}
function Kf(d) {
  const l = {};
  for (const w of Object.keys(d || {}))
    l[w] = As(d[w]);
  return l;
}
function zs(d, l, w) {
  let A = null;
  try {
    if (A = d && d.meta ? d.meta.title : null, typeof A != "function") {
      const F = d && d.matched;
      if (Array.isArray(F))
        for (let U = F.length - 1; U >= 0; U--) {
          const W = F[U] && F[U].meta;
          if (W && typeof W.title == "function") {
            A = W.title;
            break;
          }
        }
    }
  } catch {
    A = null;
  }
  if (typeof A == "string" && A) return A;
  if (typeof A != "function") return null;
  let N = "";
  try {
    typeof A.staticPart == "string" && A.staticPart ? N = A.staticPart : d && d.meta && typeof d.meta.staticTitle == "string" && d.meta.staticTitle ? N = d.meta.staticTitle : typeof l == "string" && (N = l);
  } catch {
    N = typeof l == "string" ? l : "";
  }
  let B = {}, j = {};
  try {
    d && d.params && typeof d.params == "object" && (B = Kf(d.params)), d && d.query && typeof d.query == "object" && (j = d.query);
  } catch {
  }
  try {
    const F = A(N, { params: B, query: j, route: d, store: w || null });
    if (typeof F == "string" && F.trim()) return F;
  } catch {
  }
  return N || (typeof l == "string" && l ? l : null);
}
async function th(d, l) {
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
function Ns(d) {
  const l = ys(), w = Ln(), A = Mt(() => l.fullPath), {
    meta: N,
    loading: B,
    error: j,
    htmlFallback: F,
    reload: U
  } = Jf(w, A), W = ii(null), it = fe(!1);
  async function X() {
    const St = l.meta.reportKey;
    if (!St) {
      W.value = null;
      return;
    }
    const kt = $o();
    if (kt && Object.prototype.hasOwnProperty.call(kt, "preferences")) {
      W.value = kt.preferences || {}, kt.preferences_version && w && (typeof w.setPreferenceVersion == "function" ? w.setPreferenceVersion(
        St,
        kt.preferences_version
      ) : w.preferenceVersions = {
        ...w.preferenceVersions || {},
        [St]: kt.preferences_version
      }), it.value = !1;
      try {
        Zf();
      } catch {
      }
      return;
    }
    it.value = !0;
    try {
      W.value = await th(w, St);
    } finally {
      it.value = !1;
    }
  }
  nr(A, X, { immediate: !0 });
  const at = Mt(() => l.path), ct = Mt(() => l.fullPath.slice(l.path.length)), nt = Mt(() => {
    const St = N.value;
    if (!St || it.value) return null;
    const kt = W.value || {};
    return { ...St, preferences: kt, favorites: kt.favorites || {} };
  }), Nt = Mt(
    () => !!F.value || !!nt.value && !d.includes(nt.value.report_type)
  ), qt = Mt(() => (li.value, zs(
    l,
    N.value ? N.value.title : null,
    w
  ))), At = Mt(
    () => qt.value ?? (N.value ? N.value.title : null) ?? null
  ), H = Mt(() => qt.value != null);
  return nr(
    [At, () => l.fullPath],
    ([St]) => {
      St && (w.pushCrumb(St, l.fullPath), Vf(St, w));
    },
    { immediate: !0 }
  ), {
    meta: nt,
    loading: B,
    error: j,
    isNotFound: Nt,
    reload: U,
    origin: at,
    search: ct,
    route: l,
    title: At,
    hasRouteTitle: H
  };
}
function eh(d) {
  if (typeof d != "string") return null;
  const l = d.trim();
  return !l || !l.includes(".") ? null : l;
}
function Rd(d = null) {
  const l = d || Ln(), w = Mt(
    () => {
      var U;
      return Array.isArray((U = l.user) == null ? void 0 : U.permissions) ? l.user.permissions : [];
    }
  ), A = Mt(() => {
    var U;
    return !!((U = l.user) != null && U.is_superuser);
  }), N = Mt(() => new Set(w.value));
  function B(U) {
    if (A.value) return !0;
    const W = eh(U);
    return W ? N.value.has(W) : !1;
  }
  function j(U) {
    return A.value ? !0 : Array.isArray(U) ? U.some((W) => B(W)) : B(U);
  }
  function F(U) {
    return A.value ? !0 : Array.isArray(U) ? U.every((W) => B(W)) : B(U);
  }
  return { hasPerm: B, hasAnyPerm: j, hasAllPerms: F, isSuperuser: A, permissions: w };
}
const nh = Symbol("frepple.pivotRenderer"), rh = Symbol("frepple.formatterCreator"), ih = Symbol("frepple.treeCreator");
function Pd(d) {
  return ai(d, null) ?? null;
}
function Ld(d) {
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
function qd(d, l, w) {
  const A = jo();
  let N = 0, B = 0;
  if (d && (N = d.clientWidth || 0, B = d.clientHeight || 0), (!N || !B) && A)
    try {
      !N && l && (N = A(l).width() || 0), !B && w && (B = A(w).height() || 0);
    } catch {
    }
  return { width: N, height: B };
}
function Dd(d, l) {
  if (d && typeof d.querySelector == "function") {
    const A = d.querySelector(l);
    if (A && A.clientWidth) return A.clientWidth;
    if (d.clientWidth) return d.clientWidth;
  }
  const w = jo();
  if (w)
    try {
      const A = w(l).width();
      if (A) return A;
    } catch {
    }
  return 0;
}
function Od({ hostEl: d, singleEl: l, single: w }) {
  if (w) return l ? [l] : [];
  const A = jo(), N = d || (typeof document < "u" ? document : null);
  if (A && N)
    try {
      if (N === document) return A("#grid").find(".graph").toArray();
      const B = A(N).find(".graph").toArray();
      if (B.length) return B;
    } catch {
    }
  return N && typeof N.querySelectorAll == "function" ? Array.from(N.querySelectorAll(".graph")) : [];
}
function Fd(d) {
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
  const A = Array.isArray(w.rows) ? w.rows : null;
  if (!A || !A.length) return !1;
  let N;
  try {
    N = l.jqGrid("getGridParam");
  } catch {
    return !1;
  }
  const B = N && N.colModel || [];
  if (!B.length) return !1;
  const j = new Set(B.map((nt) => nt.name)), F = A.filter(
    (nt) => Array.isArray(nt) && typeof nt[0] == "string" && j.has(nt[0])
  );
  if (!F.length) return !1;
  const U = B.some((nt) => nt.name === "graph"), W = B.some((nt) => nt.name === "columns"), it = oh(B), X = F.filter((nt) => !nt[1]).map((nt) => nt[0]).filter((nt) => it.includes(nt));
  let at = !1;
  try {
    U || l.jqGrid("destroyFrozenColumns");
  } catch {
  }
  for (const [nt, Nt, qt] of F) {
    const At = B.find((H) => H.name === nt);
    if (At)
      try {
        Nt ? At.hidden || (l.jqGrid("hideCol", nt), at = !0) : At.hidden && (l.jqGrid("showCol", nt), at = !0), typeof qt == "number" && qt > 0 && At.width !== qt && (l.jqGrid("setColWidth", nt, qt), at = !0);
      } catch {
      }
  }
  if (X.length > 0 && (X.length !== it.length || X.some((nt, Nt) => nt !== it[Nt]))) {
    const nt = [...X];
    if (W)
      for (const Nt of B)
        !("counter" in Nt) && !nt.includes(Nt.name) && nt.push(Nt.name);
    for (const Nt of B)
      !nt.includes(Nt.name) && Nt.name !== "cb" && nt.push(Nt.name);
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
function uh(d, l, w, A) {
  try {
    const N = l.jqGrid("getGridParam");
    if (!N || !N.colModel) return;
    for (const j of N.colModel) {
      const F = d("#" + N.id + "_" + j.name);
      F.find("span.s-ico").css("display", "none"), F.find("span.ui-grid-ico-sort").addClass("disabled"), F.find("span.ui-jqgrid-sort-order").html("&nbsp;"), j.lso = "";
    }
    String(w || "").split(",").map((j) => j.trim()).filter(Boolean).forEach((j, F) => {
      var it;
      const U = d("#" + N.id + "_" + j);
      if (U.find("span.s-ico").css("display", ""), ((it = String(A || "asc").split(",")[F]) == null ? void 0 : it.trim().toLowerCase()) === "desc") {
        U.find("span.ui-icon-desc").removeClass("disabled");
        const X = N.iColByName && N.iColByName[j];
        X !== void 0 && N.colModel[X] && (N.colModel[X].lso = "desc-asc");
      } else {
        U.find("span.ui-icon-asc").removeClass("disabled");
        const X = N.iColByName && N.iColByName[j];
        X !== void 0 && N.colModel[X] && (N.colModel[X].lso = "asc-desc");
      }
      U.find("span.ui-jqgrid-sort-order").html(F + 1);
    });
  } catch {
  }
}
function zo(d, l, w, A) {
  var B;
  const N = { changed: !1, reload: !1 };
  if (!d || !l || !l.length || !w || !A) return N;
  if ((Object.prototype.hasOwnProperty.call(A, "rows") || Object.prototype.hasOwnProperty.call(A, "frozen")) && ah(d, l, w) && (N.changed = !0), Object.prototype.hasOwnProperty.call(A, "filter"))
    try {
      const j = w.filter;
      if (j && j !== "") {
        const F = typeof j == "string" ? j : JSON.stringify(j);
        l.setGridParam({ postData: { filters: F }, search: !0 }), typeof ((B = window.grid) == null ? void 0 : B.getFilterGroup) == "function" && window.grid.getFilterGroup(
          l,
          typeof j == "string" ? JSON.parse(j) : j,
          !0,
          d("#curfilter")
        );
      } else
        l.setGridParam({ postData: { filters: "" }, search: !0 }), d("#curfilter").html("");
      N.changed = !0, N.reload = !0;
    } catch {
    }
  if (Object.prototype.hasOwnProperty.call(A, "sidx") || Object.prototype.hasOwnProperty.call(A, "sord"))
    try {
      const j = w.sidx || "", F = w.sord || "asc";
      l.setGridParam({ sortname: j, sortorder: F }), uh(d, l, j, F), N.changed = !0, N.reload = !0;
    } catch {
    }
  if (Object.prototype.hasOwnProperty.call(A, "page"))
    try {
      const j = parseInt(w.page, 10);
      j > 0 && l.setGridParam({ page: j }), N.changed = !0, N.reload = !0;
    } catch {
    }
  return N;
}
function $d(d, l, w = {}, A = 8e3) {
  return new Promise((N, B) => {
    const j = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let F = null;
    function U(W) {
      const it = W && W.detail ? W.detail : {};
      it.requestId === j && (F && clearTimeout(F), document.removeEventListener(l, U), it.ok ? N(it) : B(new Error(it.error || `widget ${d} failed`)));
    }
    document.addEventListener(l, U), F = setTimeout(() => {
      document.removeEventListener(l, U), B(new Error(`widget ${d} timed out`));
    }, A), document.dispatchEvent(
      new CustomEvent(d, { detail: { ...w, requestId: j } })
    );
  });
}
const sh = { class: "row mt-3" }, lh = { class: "col" }, ch = { style: { position: "relative" } }, fh = { class: "col-auto d-flex ms-auto" }, hh = { key: 0 }, dh = ["data-pk", "data-model"], ph = { key: 1 }, gh = ["href"], mh = {
  key: 0,
  class: "row"
}, vh = {
  id: "tabs",
  class: "col-auto form-inline ms-auto mb-1"
}, yh = { class: "nav nav-tabs" }, _h = ["href", "target", "onClick"], Ts = {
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
    const l = d, w = _s(), A = ys(), N = Ln(), B = Mt(
      () => zs(A, l.meta ? l.meta.title : null, N)
    ), j = Mt(() => {
      const At = yt(
        B.value ?? l.title ?? l.meta.title ?? ""
      ).replace(/\/+$/, ""), H = yt(l.postTitle ?? l.meta.post_title ?? "");
      return At && H ? `${At}: ${H}` : H || At || "";
    }), F = Mt(() => l.helpUrl ?? l.meta.help_url), U = Mt(() => l.meta.tabs || []), W = Mt(
      () => Array.isArray(l.meta.args) && l.meta.args.length > 0
    ), it = Mt(
      () => l.meta.model ? `${l.meta.model.app_label}.${l.meta.model.model_name}` : ""
    ), X = Mt(() => l.meta.object_id || ""), at = Mt(
      () => W.value && !!X.value && !!it.value
    ), ct = Mt(() => l.meta.following === !0);
    function nt(At) {
      return !!At;
    }
    function Nt(At) {
      if (!At) return null;
      try {
        let H = At;
        const St = H.indexOf("?"), kt = St >= 0 ? H.slice(St) : "";
        H = St >= 0 ? H.slice(0, St) : H;
        const wt = N.prefix || "";
        if (wt && !(H === wt || H.startsWith(wt + "/")))
          return null;
        H.startsWith("/") || (H = "/" + H);
        const Wt = w.resolve(H);
        return !Wt || !Wt.matched || !Wt.matched.length || Wt.name === "not-found" ? null : H + kt;
      } catch {
        return null;
      }
    }
    function qt(At, H) {
      if (!nt(H)) return;
      const St = Nt(H.url);
      St && (At.preventDefault(), w.push(St));
    }
    return (At, H) => {
      const St = si("tooltip");
      return tt(), rt(De, null, [
        K("div", sh, [
          K("div", lh, [
            K("h1", ch, [
              _e(Xt(j.value), 1),
              K("small", null, [
                Bt(At.$slots, "filter"),
                H[0] || (H[0] = _e("   ", -1)),
                H[1] || (H[1] = K("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          K("div", fh, [
            at.value ? (tt(), rt("h1", hh, [
              Rt((tt(), rt("button", {
                class: "btn btn-sm btn-primary text-capitalize",
                "data-pk": X.value,
                "data-model": it.value,
                onclick: "window.follow && window.follow.get(event, this)",
                "data-bs-placement": "left"
              }, [
                _e(Xt(ct.value ? I(yt)(I(st)("Following")) : I(yt)(I(st)("Follow"))), 1)
              ], 8, dh)), [
                [
                  St,
                  I(yt)(
                    I(st)("Get a notification in your inbox when there is activity")
                  )
                ]
              ])
            ])) : Ft("", !0),
            F.value ? (tt(), rt("h1", ph, [
              Rt((tt(), rt("a", {
                class: "ms-1",
                href: "/static/doc/" + F.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...H[2] || (H[2] = [
                K("span", { class: "fa fa-question" }, null, -1)
              ])], 8, gh)), [
                [St, I(yt)(I(st)("help"))]
              ])
            ])) : Ft("", !0)
          ])
        ]),
        U.value.length ? (tt(), rt("div", mh, [
          K("div", vh, [
            K("ul", yh, [
              (tt(!0), rt(De, null, gs(U.value, (kt) => (tt(), rt("li", {
                key: kt.name,
                class: "nav-item"
              }, [
                K("a", {
                  class: xo(["nav-link text-reset", { active: kt.active }]),
                  href: kt.url,
                  target: nt(kt) ? void 0 : "_self",
                  onClick: (wt) => qt(wt, kt)
                }, Xt(I(yt)(kt.label)), 11, _h)
              ]))), 128))
            ])
          ])
        ])) : Ft("", !0)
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
}, $h = { class: "d-inline-block" }, jh = { class: "d-inline-block" }, Ih = { class: "d-inline-block" }, Bh = {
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
    const w = d, A = l, N = Ln(), B = ai(ih, null), j = ai(rh, null), F = fe(null), U = Mt(() => w.meta.report || {}), W = Mt(() => w.meta.preferences || {}), it = Mt(() => U.value.variableheight !== !1), X = Mt(
      () => !!U.value.height && (!it.value || !W.value.details || W.value.details === "bottom")
    ), at = Mt(() => w.meta.permissions || {}), ct = Mt(() => w.meta.actions || []), nt = Mt(() => {
      const Q = N.preferences && N.preferences[w.meta.reportkey] && N.preferences[w.meta.reportkey].favorites || w.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(Q).sort().map(
        (mt) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${mt}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${yt(st("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let Nt = null, qt = null;
    const At = fe(!1);
    let H = 0, St = 0, kt = null;
    const wt = fe(null), Wt = fe(!1), we = Mt(
      () => !!(wt.value && wt.value.zoom)
    );
    function he() {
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
      for (const G of ct.value)
        try {
          window.actions[G.name] = new Function(G.function);
        } catch (mt) {
          console.error("Invalid action function for", G.name, mt);
        }
      if (w.meta.report_startdate && w.meta.report_enddate) {
        const G = (mt) => new Date(String(mt).replace(" ", "T"));
        window.horizonstart = G(w.meta.report_startdate), window.horizonend = G(w.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (U.value.isTreeView && typeof B == "function" && (wt.value = B({
        prefix: N.prefix,
        t: st,
        d3: ue,
        graph: hn
      }), wt.value && wt.value.globals && Object.assign(window, wt.value.globals)), typeof j == "function") {
        const G = j({
          prefix: N.prefix,
          t: st
        });
        G && G.globals && Object.assign(window, G.globals);
      }
    }
    function Qt() {
      const Q = window.jQuery, G = U.value.editable && at.value.haschangeperm, mt = U.value.editable && U.value.multiselect && !w.meta.is_popup && at.value.hasaddperm, bt = {
        url: he(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(gt) {
          try {
            gt && N.menuVersion != null && gt.setRequestHeader("X-Menu-Version", String(N.menuVersion));
            const vt = N.getPreferenceVersion && N.getPreferenceVersion(w.meta.reportkey);
            gt && vt && gt.setRequestHeader("X-Preferences-Version", String(vt));
          } catch {
          }
        },
        colModel: be(),
        rowNum: w.meta.pagesize,
        rowList: [
          `${w.meta.pagesize}:${w.meta.pagesize}`,
          `${5 * w.meta.pagesize}:${5 * w.meta.pagesize}`,
          `${10 * w.meta.pagesize}:${10 * w.meta.pagesize}`,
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
            for (const vt of window.gridTooltipList)
              vt && typeof vt.dispose == "function" && vt.dispose();
          window.gridTooltipList = [];
          for (const vt of document.querySelectorAll("#grid td"))
            !vt.hasAttribute("data-bs-toggle") && vt.scrollWidth > vt.clientWidth && (vt.setAttribute("data-bs-toggle", "tooltip"), vt.setAttribute("data-bs-title", vt.textContent), vt.setAttribute("data-bs-placement", "left"));
          const gt = document.querySelectorAll(
            '#grid [data-bs-toggle="tooltip"]'
          );
          window.gridTooltipList = [...gt].map(
            (vt) => new window.bootstrap.Tooltip(vt, {
              container: "body",
              trigger: "hover",
              delay: vt.hasAttribute("data-bs-delay") ? JSON.parse(vt.getAttribute("data-bs-delay")) : {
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
          gt.status === 200 ? (Q("#curerror").html(st("Warning: no data found")), Q("#grid").clearGridData()) : Q("#curerror").html(
            st("Error") + ":&nbsp;" + gt.status + "&nbsp;" + gt.statusText
          );
        },
        loadComplete: function(gt) {
          try {
            gt && gt.meta && N.setReportMeta(w.origin + w.search, gt.meta);
          } catch {
          }
          let vt = null, Ae = null;
          try {
            gt && (gt.preferences || gt.preferences_version) && (Ae = ko(
              N,
              w.meta.reportkey,
              gt.preferences,
              gt.preferences_version
            ), gt.preferences && typeof gt.preferences == "object" && (vt = gt.preferences));
          } catch {
          }
          if (vt)
            try {
              const Kt = N.preferences && N.preferences[w.meta.reportkey] || Ae || {}, ze = zo(
                window.jQuery,
                window.jQuery("#grid"),
                Kt,
                vt
              );
              if (Object.prototype.hasOwnProperty.call(vt, "height")) {
                const te = window.jQuery, _n = Kt, On = U.value.variableheight !== !1, Fn = U.value.height && (!On || !_n.details || _n.details === "bottom") ? _n.height ? Math.max(150, _n.height) : U.value.height : Math.max(
                  150,
                  te(window).height() - te("#grid").offset().top - (U.value.heightmargin || 85)
                );
                Fn && te("#grid").jqGrid("setGridHeight", Fn);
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
            N.syncMenu && N.syncMenu(gt);
          } catch {
          }
          Wt.value = gt.records === 0 && Q(this).getGridParam("postData").filters === void 0;
          try {
            const Kt = document.getElementById("grid_empty_message");
            Kt && Kt.parentElement !== Q(this).parent()[0] && Q(this).parent().append(Kt);
          } catch {
          }
          Q("#curerror").html(""), wt.value && Es(wt.value, gt), window.upload.restoreSelection(), A("grid-data", gt || null);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (gt) => {
              const vt = gt.item[gt.cmName];
              return vt == null || vt === "";
            }
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (gt) => {
              const vt = gt.item[gt.cmName];
              return vt == null || vt === "";
            }
          },
          isnull: {
            operand: "is null",
            text: "is null",
            filter: (gt) => {
              const vt = gt.item[gt.cmName];
              return vt == null || vt === "";
            }
          }
        },
        height: U.value.height && (!it.value || !W.value.details || W.value.details === "bottom") ? W.value.height ? Math.max(150, W.value.height) : U.value.height : Math.max(
          150,
          Q(window).height() - Q("#grid").offset().top - (U.value.heightmargin || 85)
        )
      };
      w.meta.is_popup ? bt.onSelectRow = window.grid.setSelectedRow : G ? (bt.cellEdit = !0, bt.cellsubmit = "clientArray", bt.editurl = w.origin, bt.afterEditCell = window.grid.afterEditCell, bt.beforeSaveCell = window.upload.select) : (bt.onSelectRow = null, bt.singleSelectClickMode = "toggle", bt.multiselect = !1), mt && (bt.multiselect = !0, bt.multiboxonly = !1, bt.noCellSelection = !0, bt.onSelectRow = function() {
        const gt = Q(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(gt.length), A("row-selected", gt);
      }, bt.onSelectAll = function(gt, vt) {
        A("row-selected", vt ? gt || [] : []);
      }, bt.formatCell = function(gt, vt, Ae, Kt, ze) {
        return window.editrow = Kt, window.editcol = ze, Ae;
      }, bt.beforeSelectRow = dn), w.meta.filters && (bt.postData = { filters: JSON.stringify(w.meta.filters) }), U.value.isTreeView && Object.assign(bt, {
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
      }), Q("#grid").jqGrid(bt), U.value.frozenColumns > 0 && Q("#grid").jqGrid("setFrozenColumns"), U.value.multiselect && !w.meta.is_popup && Q("#cb_grid.cbox").click(window.grid.markAllRows), G && Q("th").bindFirst("click", window.upload.validateSort);
      const $e = Q("#curfilter");
      window.grid.getFilterGroup(Q("#grid"), window.initialfilter, !0, $e);
    }
    function dn(Q, G) {
      const mt = window.jQuery(this), bt = this.rows, $e = mt.jqGrid("getGridParam", "selrow");
      if (!G.shiftKey && !G.ctrlKey && !G.target.matches('[type="checkbox"]') && mt.jqGrid("resetSelection"), !G.shiftKey || !$e) return !0;
      const gt = bt.namedItem($e), vt = bt.namedItem(Q), Ae = mt.jqGrid("getGridParam", "selarrrow"), Kt = gt.rowIndex, ze = vt.rowIndex;
      for (let te = Math.min(Kt, ze); te <= Math.max(Kt, ze); te++)
        te !== vt.rowIndex ? window.jQuery.inArray(bt[te].id, Ae) < 0 && mt.jqGrid("setSelection", bt[te].id, !1) : window.jQuery.inArray(bt[te].id, Ae) >= 0 && mt.jqGrid("setSelection", bt[te].id, !1);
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
    function Lt() {
      window.grid.showCopy();
    }
    function ot() {
      window.grid.showUpdate(w.origin);
    }
    function lt() {
      window.grid.showDelete(w.origin);
    }
    function Ct() {
      N.showTimeBuckets();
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
    function jt() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function ie() {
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
      Q && (window.location.href = `${N.prefix}/data/${Q.app_label}/${Q.model_name}/add/`);
    }
    function Dn() {
      const Q = window.jQuery, G = document.getElementById("content-main");
      G && (Nt = new ResizeObserver(() => {
        Q("#grid").setGridWidth(Q("#content-main").width());
      }), Nt.observe(G), qt = () => {
        let mt = Q(window).height() - Q("#grid").offset().top - 63;
        mt < 150 && (mt = 150), Q("#grid").setGridWidth(Q("#content-main").width()), U.value.height || Q("#grid").setGridHeight(mt);
      }, Q(window).bind("resize", qt));
    }
    function vn(Q) {
      if (X.value) {
        At.value = !0, H = Q.clientY, kt = document.getElementById("content-main"), St = kt ? kt.getBoundingClientRect().height : 0;
        try {
          Q.target.setPointerCapture(Q.pointerId);
        } catch {
        }
      }
    }
    function _t(Q) {
      var bt;
      if (!At.value || !kt) return;
      const G = Math.max(
        150,
        St + (Q.clientY - H)
      );
      kt.style.height = G + "px";
      const mt = (bt = window.jQuery) == null ? void 0 : bt.call(window, "#grid");
      mt && typeof mt.setGridHeight == "function" && mt.setGridHeight(G - 52);
    }
    function yn() {
      var Q, G;
      if (At.value) {
        At.value = !1, kt = null;
        try {
          (G = (Q = window.grid) == null ? void 0 : Q.saveColumnConfiguration) == null || G.call(Q);
        } catch {
        }
      }
    }
    function rr() {
      if (!at.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable())
        return;
      const Q = window.jQuery;
      Q("#content-main").on("dragover", function(G) {
        if (G.originalEvent.dataTransfer.types)
          for (const mt of G.originalEvent.dataTransfer.types)
            mt === "Files" && (Q("#content-main").addClass("dropfile"), G.stopPropagation(), G.preventDefault());
      }).on("dragleave", function(G) {
        Q("#content-main").removeClass("dropfile"), G.stopPropagation(), G.preventDefault();
      }).on("drop", function(G) {
        G.originalEvent.dataTransfer.files.length > 0 && (window.import_show(
          "",
          void 0,
          !0,
          void 0,
          G.originalEvent.dataTransfer.files
        ), G.preventDefault());
      });
    }
    return No(async () => {
      if (await To(), Vt(), Qt(), wt.value && wt.value.init && wt.value.init(), wt.value && F.value)
        try {
          Oo(wt.value, F.value);
        } catch {
        }
      Dn(), rr(), window.addEventListener("pointermove", _t), window.addEventListener("pointerup", yn), A("grid-ready");
    }), Ro(() => {
      const Q = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const G of window.gridTooltipList)
          G && typeof G.dispose == "function" && G.dispose();
        window.gridTooltipList = [];
      }
      try {
        Fo(wt.value, F.value);
      } catch {
      }
      wt.value = null, Nt && (Nt.disconnect(), Nt = null), window.removeEventListener("pointermove", _t), window.removeEventListener("pointerup", yn), qt && (Q(window).unbind("resize", qt), qt = null);
      try {
        const G = document.getElementById("grid_empty_message"), mt = document.getElementById("content-main");
        G && mt && G.parentElement !== mt && mt.appendChild(G), Q("#grid").data("jqGrid") && Q("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (Q, G) => {
      const mt = si("tooltip");
      return tt(), rt("div", {
        ref_key: "rootEl",
        ref: F
      }, [
        ms(Ts, {
          meta: d.meta,
          title: d.title,
          "post-title": d.postTitle,
          "help-url": d.helpUrl
        }, {
          filter: Oe(() => [
            G[3] || (G[3] = _e(" ", -1)),
            U.value.filterable ? (tt(), rt("span", wh, [
              G[1] || (G[1] = K("span", { id: "curfilter" }, null, -1)),
              G[2] || (G[2] = _e("   ", -1)),
              K("div", bh, [
                K("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: I(st)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: mn,
                  onKeydown: Me
                }, null, 40, Mh),
                Rt((tt(), rt("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: ci
                }, [...G[0] || (G[0] = [
                  K("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [mt, I(st)("Filter editor")]
                ]),
                Rt((tt(), rt("span", xh, [
                  K("span", { innerHTML: nt.value }, null, 8, Sh)
                ])), [
                  [
                    mt,
                    I(yt)(I(st)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              Rt((tt(), rt("div", kh, [
                K("div", { class: "ms-1" }, [
                  K("i", {
                    id: "resetfilter",
                    onClick: Ee,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [mt, I(yt)(I(st)("clear filters"))]
              ])
            ])) : Ft("", !0)
          ]),
          _: 1
        }, 8, ["meta", "title", "post-title", "help-url"]),
        K("div", Ch, [
          K("div", Eh, [
            Bt(Q.$slots, "save_undo_buttons", {}, () => [
              !U.value.is_popup && U.value.editable && at.value.haschangeperm ? (tt(), rt(De, { key: 0 }, [
                Rt((tt(), rt("span", Ah, [
                  K("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "save",
                    onClick: pn,
                    innerHTML: I(yt)(I(st)("Save"))
                  }, null, 8, zh)
                ])), [
                  [mt, I(yt)(I(st)("save changes"))]
                ]),
                Rt((tt(), rt("span", Nh, [
                  K("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "undo",
                    onClick: gn,
                    innerHTML: I(yt)(I(st)("Undo"))
                  }, null, 8, Th)
                ])), [
                  [mt, I(yt)(I(st)("undo changes"))]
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
                    }, Xt(I(yt)(ct.value[0].label)), 9, Ph)
                  ], 64)) : (tt(), rt(De, { key: 1 }, [
                    G[4] || (G[4] = K("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: ""
                    }, null, -1)),
                    K("div", Lh, [
                      K("button", qh, [
                        K("span", null, Xt(I(yt)(I(st)("select action"))), 1)
                      ]),
                      K("ul", Dh, [
                        (tt(!0), rt(De, null, gs(ct.value, (bt) => (tt(), rt("li", {
                          key: bt.name
                        }, [
                          K("a", {
                            class: "dropdown-item",
                            name: bt.name,
                            onClick: Po(($e) => Fe(bt.name), ["prevent"])
                          }, Xt(I(yt)(bt.label)), 9, Oh)
                        ]))), 128))
                      ])
                    ])
                  ], 64))
                ], 64)) : Ft("", !0)
              ], 64)) : Ft("", !0)
            ])
          ]),
          K("div", Fh, [
            Bt(Q.$slots, "toolicons", {}, () => [
              at.value.hasaddperm ? Rt((tt(), rt("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                onClick: qn,
                "data-bs-placement": "top"
              }, [...G[5] || (G[5] = [
                K("span", { class: "fa fa-plus" }, null, -1)
              ])])), [
                [mt, I(st)("Create new object")]
              ]) : Ft("", !0),
              Rt((tt(), rt("span", $h, [
                at.value.hasaddperm && !U.value.is_popup && U.value.canDuplicate ? (tt(), rt("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  disabled: "",
                  id: "copy_selected",
                  onClick: Lt,
                  "data-bs-placement": "top"
                }, [...G[6] || (G[6] = [
                  K("span", { class: "fa fa-copy" }, null, -1)
                ])])) : Ft("", !0)
              ])), [
                [mt, I(yt)(I(st)("Copy selected objects"))]
              ]),
              Rt((tt(), rt("span", jh, [
                at.value.haschangeperm && !U.value.is_popup ? (tt(), rt("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "edit_selected",
                  disabled: "",
                  onClick: ot,
                  "data-bs-placement": "top"
                }, [...G[7] || (G[7] = [
                  K("span", { class: "fa fa-edit" }, null, -1)
                ])])) : Ft("", !0)
              ])), [
                [mt, I(st)("Update objects")]
              ]),
              Rt((tt(), rt("span", Ih, [
                at.value.hasdeleteperm && !U.value.is_popup ? (tt(), rt("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "delete_selected",
                  disabled: "",
                  "data-bs-placement": "top",
                  onClick: lt
                }, [...G[8] || (G[8] = [
                  K("span", { class: "fa fa-minus" }, null, -1)
                ])])) : Ft("", !0)
              ])), [
                [mt, I(yt)(I(st)("Delete selected objects"))]
              ]),
              U.value.hasTimeBuckets ? Rt((tt(), rt("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: Ct,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...G[9] || (G[9] = [
                K("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [mt, I(yt)(I(st)("set time horizon"))]
              ]) : Ft("", !0),
              at.value.hasaddperm ? Rt((tt(), rt("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                id: "csvimport",
                "data-bs-placement": "top",
                onClick: ie
              }, [...G[10] || (G[10] = [
                K("span", { class: "fa fa-arrow-up" }, null, -1)
              ])])), [
                [mt, I(yt)(I(st)("Import CSV or Excel file"))]
              ]) : Ft("", !0),
              Rt((tt(), rt("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: ft,
                "data-bs-placement": "top"
              }, [...G[11] || (G[11] = [
                K("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [mt, I(yt)(I(st)("export as CSV or Excel file"))]
              ]),
              Rt((tt(), rt("button", {
                id: "customize",
                class: "btn btn-sm btn-primary me-1",
                onClick: et,
                "data-bs-placement": "top"
              }, [...G[12] || (G[12] = [
                K("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [mt, I(yt)(I(st)("customize"))]
              ]),
              we.value ? (tt(), rt(De, { key: 3 }, [
                Rt((tt(), rt("button", {
                  id: "zoomin",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: Et,
                  "data-bs-placement": "top"
                }, [...G[13] || (G[13] = [
                  K("span", { class: "fa fa-search-plus" }, null, -1)
                ])])), [
                  [mt, I(yt)(I(st)("zoom in"))]
                ]),
                Rt((tt(), rt("button", {
                  id: "zoomout",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: jt,
                  "data-bs-placement": "top"
                }, [...G[14] || (G[14] = [
                  K("span", { class: "fa fa-search-minus" }, null, -1)
                ])])), [
                  [mt, I(yt)(I(st)("zoom out"))]
                ])
              ], 64)) : Ft("", !0)
            ]),
            Bt(Q.$slots, "toolicons-extra")
          ])
        ]),
        Bt(Q.$slots, "before-table"),
        K("div", Bh, [
          K("div", Uh, [
            G[15] || (G[15] = K("table", {
              id: "grid",
              class: "table table-striped",
              style: { "background-color": "white" }
            }, null, -1)),
            G[16] || (G[16] = K("div", { id: "gridpager" }, null, -1)),
            Q.$slots["empty-message"] || d.meta.message_when_empty ? Rt((tt(), rt("div", Hh, [
              Bt(Q.$slots, "empty-message", {}, () => [
                K("span", {
                  innerHTML: d.meta.message_when_empty
                }, null, 8, Vh)
              ])
            ], 512)), [
              [Tf, Wt.value]
            ]) : Ft("", !0)
          ])
        ]),
        Bt(Q.$slots, "after_table"),
        K("div", Gh, [
          K("span", {
            id: "resize-handle",
            class: "fa fa-bars handle",
            style: vs({
              display: X.value ? "inline-block" : "none",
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
    const l = d, w = Ln(), A = _s(), N = ai(nh, null), B = fe(null), j = fe(null), F = Mt(() => l.meta.report || {}), U = Mt(() => l.meta.permissions || {}), W = Mt(() => l.meta.mode || "table"), it = Mt(
      () => Array.isArray(l.meta.args) && l.meta.args.length > 0
    );
    let X = null, at = null;
    const ct = Mt(() => {
      const ot = w.preferences && w.preferences[l.meta.reportkey] && w.preferences[l.meta.reportkey].favorites || l.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(ot).sort().map(
        (Ct) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${Ct}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${yt(st("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function nt() {
      const ot = l.search && l.search.length > 0;
      return l.origin + (ot ? l.search + "&format=json" : "?format=json");
    }
    function Nt(ot, lt) {
      return !ot || !ot.trim() ? lt : new Function("return [" + ot + "];")();
    }
    function qt(ot, lt) {
      return !ot || !ot.trim() ? lt : new Function("return (" + ot + ");")();
    }
    function At() {
      const ot = Nt(l.meta.colmodel, []), lt = l.meta.preferences || {};
      if (W.value === "graph")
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
          formatter: (et, Et, jt) => X ? X.crosses(et, Et, jt) : et,
          search: !1,
          title: !1,
          headerTitle: ft.header
        });
      return Ct;
    }
    function H() {
      var et;
      window.reportkey = l.meta.reportkey, Lo(l.meta), window.initialfilter = l.meta.filters || void 0, window.default_sort = l.meta.default_sort || "", window.currency = "";
      const ot = qt(
        l.meta.cross_list ? "[" + l.meta.cross_list + "]" : "",
        []
      ), lt = qt(l.meta.cross_idx, []), Ct = l.meta.timebuckets || [];
      window.cross = ot, window.cross_idx = lt, window.timebuckets = Ct, Eo({
        timebuckets: Ct,
        formatNumber: (et = window.grid) == null ? void 0 : et.formatNumber
      });
      const ft = {
        prefix: w.prefix,
        t: st,
        dateStyleWithHours: !!l.meta.date_style_with_hours,
        mode: l.meta.mode || "table",
        store: w,
        extra: l.meta.extra || {},
        d3: ue,
        graph: hn
      };
      X = Cs(
        (Et) => N ? N(Et, l.meta) : null,
        ft
      ), X && (X.init(ot, lt, Ct), typeof X.installGlobals == "function" && X.installGlobals());
    }
    function St() {
      const ot = window.jQuery, lt = F.value.editable && U.value.haschangeperm, Ct = it.value || W.value === "graph", ft = {
        url: nt(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        beforeProcessing() {
          X && X.init(window.cross, window.cross_idx, window.timebuckets);
        },
        loadBeforeSend: function(et) {
          try {
            et && w.menuVersion != null && et.setRequestHeader("X-Menu-Version", String(w.menuVersion));
            const Et = w.getPreferenceVersion && w.getPreferenceVersion(l.meta.reportkey);
            et && Et && et.setRequestHeader("X-Preferences-Version", String(Et));
          } catch {
          }
        },
        colModel: At(),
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
        shrinkToFit: W.value !== "table",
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
        height: F.value.height ? F.value.height : Math.max(
          150,
          ot(window).height() - ot("#grid").offset().top - F.value.heightmargin
        )
      };
      lt ? (ft.cellsubmit = "clientArray", ft.editurl = l.origin, ft.beforeSaveCell = window.upload.select) : (ft.onSelectRow = function() {
        ot(this).resetSelection();
      }, ft.formatCell = function(et, Et, jt, ie, Ee) {
        return window.editrow = ie, window.editcol = Ee, jt;
      }), l.meta.filters && (ft.postData = { filters: JSON.stringify(l.meta.filters) }, ft.search = !0), Ct && X ? ft.loadComplete = (et) => {
        try {
          et && et.meta && w.setReportMeta(l.origin + l.search, et.meta);
        } catch {
        }
        let Et = null, jt = null;
        try {
          et && (et.preferences || et.preferences_version) && (jt = ko(
            w,
            l.meta.reportkey,
            et.preferences,
            et.preferences_version
          ), et.preferences && typeof et.preferences == "object" && (Et = et.preferences));
        } catch {
        }
        if (Et)
          try {
            const ie = w.preferences && w.preferences[l.meta.reportkey] || jt || {};
            zo(
              window.jQuery,
              window.jQuery("#grid"),
              ie,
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
          Oo(X, B.value, et);
        } catch (ie) {
          console.error("Failed to draw pivot graphs", ie);
        }
      } : ft.loadComplete = (et) => {
        let Et = null, jt = null;
        try {
          et && (et.preferences || et.preferences_version) && (jt = ko(
            w,
            l.meta.reportkey,
            et.preferences,
            et.preferences_version
          ), et.preferences && typeof et.preferences == "object" && (Et = et.preferences));
        } catch {
        }
        if (Et)
          try {
            const ie = w.preferences && w.preferences[l.meta.reportkey] || jt || {};
            zo(
              window.jQuery,
              window.jQuery("#grid"),
              ie,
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
      }, ot("#grid").jqGrid(ft), W.value === "table" && ot("#grid").jqGrid("setFrozenColumns"), l.meta.filters && window.grid.getFilterGroup(
        ot("#grid"),
        l.meta.filters,
        !0,
        ot("#curfilter")
      ), lt && ot("th").bindFirst("click", window.upload.validateSort);
    }
    function kt(ot) {
      const lt = (l.search || "").replace(/[?&]mode=(table|graph)/, ""), Ct = `${lt}${lt.length ? "&" : "?"}mode=${ot}`;
      A.push(A.currentRoute.value.path + Ct);
    }
    function wt() {
      window.upload.save();
    }
    function Wt() {
      window.upload.undo();
    }
    function we() {
      w.showTimeBuckets();
    }
    function he() {
      window.grid.showExport(!1, l.meta.scenario_permissions);
    }
    function be() {
      window.grid.showCustomize(!0);
    }
    function Vt() {
      window.import_show("", void 0, !0);
    }
    function Qt() {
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
    No(async () => {
      if (await To(), H(), it.value && Fe(), St(), F.value.height) {
        const ot = window.jQuery;
        ot("#grid").gridResize({
          handles: "s",
          minHeight: F.value.height,
          resize: () => {
            clearTimeout(at), at = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", Lt);
    });
    function Fe() {
      var ft, et;
      const ot = window.jQuery, lt = j.value || (((et = (ft = B.value) == null ? void 0 : ft.querySelector) == null ? void 0 : et.call(ft, "#graph")) ?? document.getElementById("graph"));
      if (!lt) return;
      try {
        if (X && typeof X.singleSize == "function") {
          const Et = X.singleSize(lt, { mode: W.value });
          if (Et && Et.width > 0 && Et.height > 0) {
            ot(lt).width(Et.width).height(Et.height);
            return;
          }
        }
      } catch {
      }
      const Ct = ot(window).height();
      ot(lt).width(ot(window).width() - 60).height(
        Ct > 800 || Ct < 550 ? W.value === "graph" ? 360 : 400 : Ct - 450
      );
    }
    function Lt() {
      const ot = window.jQuery;
      (it.value || W.value === "graph") && ot("#grid").jqGrid("getGridParam", "width") !== ot("#content-main").width() && (Fe(), clearTimeout(at), at = setTimeout(() => ot("#grid").trigger("reloadGrid"), 200)), ot("#grid").setGridWidth(ot("#content-main").width());
    }
    return Ro(() => {
      const ot = window.jQuery;
      if (window.removeEventListener("resize", Lt), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const lt of window.pivotTooltipList)
          lt && typeof lt.dispose == "function" && lt.dispose();
        window.pivotTooltipList = [];
      }
      try {
        Fo(X, B.value);
      } catch {
      }
      X = null, Eo();
      try {
        ot("#grid").data("jqGrid") && ot("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (ot, lt) => {
      const Ct = si("tooltip");
      return tt(), rt("div", {
        ref_key: "rootEl",
        ref: B
      }, [
        ms(Ts, {
          meta: d.meta,
          title: d.title,
          "post-title": d.postTitle,
          "help-url": d.helpUrl
        }, {
          filter: Oe(() => [
            F.value.filterable && !it.value ? (tt(), rt("span", Xh, [
              lt[3] || (lt[3] = K("span", { id: "curfilter" }, null, -1)),
              lt[4] || (lt[4] = _e("   ", -1)),
              K("div", Wh, [
                K("input", {
                  id: "addsearch",
                  class: "form-control",
                  placeholder: I(st)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: pn,
                  onKeydown: gn
                }, null, 40, Qh),
                Rt((tt(), rt("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: dn
                }, [...lt[2] || (lt[2] = [
                  K("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [Ct, I(st)("Filter editor")]
                ]),
                Rt((tt(), rt("span", Zh, [
                  K("span", { innerHTML: ct.value }, null, 8, Jh)
                ])), [
                  [
                    Ct,
                    I(yt)(I(st)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              Rt((tt(), rt("div", Kh, [
                K("div", { class: "ms-1" }, [
                  K("i", {
                    id: "resetfilter",
                    onClick: Qt,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [Ct, I(yt)(I(st)("clear filters"))]
              ])
            ])) : Ft("", !0)
          ]),
          _: 1
        }, 8, ["meta", "title", "post-title", "help-url"]),
        K("div", td, [
          K("div", ed, [
            !d.meta.is_popup && F.value.editable && U.value.haschangeperm ? (tt(), rt(De, { key: 0 }, [
              Rt((tt(), rt("span", nd, [
                K("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: wt,
                  innerHTML: I(yt)(I(st)("Save"))
                }, null, 8, rd)
              ])), [
                [Ct, I(yt)(I(st)("save changes"))]
              ]),
              Rt((tt(), rt("span", id, [
                K("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: Wt,
                  innerHTML: I(yt)(I(st)("Undo"))
                }, null, 8, od)
              ])), [
                [Ct, I(yt)(I(st)("undo changes"))]
              ])
            ], 64)) : Ft("", !0)
          ]),
          K("div", ad, [
            Bt(ot.$slots, "toolicons", {}, () => [
              F.value.hasTimeBuckets && !it.value ? (tt(), rt("div", ud, [
                Rt((tt(), rt("button", {
                  "data-bs-placement": "top",
                  class: xo([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    W.value === "table" ? "active" : ""
                  ]),
                  type: "button",
                  id: "gridmode",
                  name: "mode",
                  onClick: lt[0] || (lt[0] = (ft) => kt("table"))
                }, [...lt[5] || (lt[5] = [
                  K("span", {
                    class: "fa fa-table fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [Ct, I(yt)(I(st)("display table"))]
                ]),
                Rt((tt(), rt("button", {
                  "data-bs-placement": "top",
                  class: xo([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    W.value === "graph" ? "active" : ""
                  ]),
                  type: "button",
                  id: "graphmode",
                  name: "mode",
                  onClick: lt[1] || (lt[1] = (ft) => kt("graph"))
                }, [...lt[6] || (lt[6] = [
                  K("span", {
                    class: "fa fa-picture-o fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [Ct, I(yt)(I(st)("display graph"))]
                ])
              ])) : Ft("", !0),
              F.value.hasTimeBuckets ? Rt((tt(), rt("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: we,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...lt[7] || (lt[7] = [
                K("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [Ct, I(yt)(I(st)("set time horizon"))]
              ]) : Ft("", !0),
              F.value.editable && U.value.haschangeperm ? Rt((tt(), rt("button", {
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
                [Ct, I(yt)(I(st)("Import CSV or Excel file"))]
              ]) : Ft("", !0),
              Rt((tt(), rt("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: he,
                "data-bs-placement": "top"
              }, [...lt[9] || (lt[9] = [
                K("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [Ct, I(yt)(I(st)("export as CSV or Excel file"))]
              ]),
              Rt((tt(), rt("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: be,
                "data-bs-placement": "top"
              }, [...lt[10] || (lt[10] = [
                K("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [Ct, I(yt)(I(st)("customize"))]
              ])
            ]),
            Bt(ot.$slots, "toolicons-extra")
          ])
        ]),
        it.value ? (tt(), rt("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: j,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : Ft("", !0),
        lt[11] || (lt[11] = Rf('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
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
    return (l, w) => {
      const A = si("tooltip");
      return tt(), rt("div", ld, [
        K("div", cd, [
          K("h1", null, [
            _e(Xt(I(yt)(d.title)) + " " + Xt(d.post_title ? ": " + I(yt)(d.post_title) : "") + " ", 1),
            K("small", null, [
              Bt(l.$slots, "filter"),
              w[0] || (w[0] = _e("   ", -1)),
              w[1] || (w[1] = K("span", { id: "curerror" }, null, -1))
            ])
          ])
        ]),
        d.helpUrl ? (tt(), rt("div", fd, [
          K("h1", null, [
            Rt((tt(), rt("a", {
              class: "ms-1",
              href: `/static/doc/${d.helpUrl}`,
              target: "_blank",
              "data-bs-placement": "top",
              "data-bs-offset": "0,7"
            }, [...w[2] || (w[2] = [
              K("span", { class: "fa fa-question" }, null, -1)
            ])], 8, hd)), [
              [A, I(yt)(I(st)("Help"))]
            ])
          ])
        ])) : Ft("", !0)
      ]);
    };
  }
}, dd = {
  key: 0,
  class: "alert alert-warning m-2",
  role: "alert"
}, Id = {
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
    const A = d, N = w, { el: B, renderer: j, error: F, mount: U, update: W, remount: it } = Qf({
      factory: (X) => A.factory(X),
      rendererOptions: () => A.rendererOptions,
      data: () => A.data,
      mountArgs: () => A.mountArgs,
      autoResize: A.autoResize,
      onMount: (X) => {
        N("mounted", X), N("ready", X);
      },
      onUpdate: (X) => N("updated", X)
    });
    return nr(F, (X) => {
      X && N("error", X);
    }), l({ el: B, renderer: j, mount: U, update: W, remount: it }), (X, at) => (tt(), rt("div", {
      ref_key: "el",
      ref: B,
      class: "d3-chart",
      style: vs(d.style)
    }, [
      Bt(X.$slots, "default"),
      I(F) ? (tt(), rt("div", dd, Xt(I(st)("Chart could not be rendered.")), 1)) : Ft("", !0)
    ], 4));
  }
}, pd = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, gd = ["href"], Rs = {
  __name: "NotFound",
  setup(d) {
    const l = Ln(), w = Mt(() => l.base);
    return (A, N) => (tt(), rt("div", pd, [
      _e(Xt(I(st)("Page not found:")) + " " + Xt(A.$route.path) + ". ", 1),
      K("a", {
        href: w.value + "/",
        class: "text-decoration-underline ms-2"
      }, Xt(I(st)("Back to dashboard")), 9, gd)
    ]));
  }
}, md = {
  key: 0,
  class: "text-center mt-5"
}, vd = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Bd = {
  __name: "GridReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(d) {
    const l = d, {
      meta: w,
      loading: A,
      error: N,
      isNotFound: B,
      reload: j,
      origin: F,
      search: U,
      title: W
    } = Ns(["grid", "pegging"]), it = Mt(() => W.value ?? l.title ?? null);
    return (X, at) => (tt(), rt("div", null, [
      I(A) ? (tt(), rt("div", md, [...at[1] || (at[1] = [
        K("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : I(B) ? (tt(), ui(Rs, { key: 1 })) : I(N) ? (tt(), rt("div", vd, [
        _e(Xt(I(st)("Failed to load this report.")) + " ", 1),
        K("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: at[0] || (at[0] = Po((...ct) => I(j) && I(j)(...ct), ["prevent"]))
        }, Xt(I(st)("Retry")), 1)
      ])) : I(w) ? (tt(), ui(Yh, {
        key: 3,
        meta: I(w),
        origin: I(F),
        search: I(U),
        title: it.value,
        "post-title": d.postTitle,
        "help-url": d.helpUrl
      }, {
        save_undo_buttons: Oe((ct) => [
          Bt(X.$slots, "save_undo_buttons", cn(fn(ct)))
        ]),
        toolicons: Oe((ct) => [
          Bt(X.$slots, "toolicons", cn(fn(ct)))
        ]),
        "toolicons-extra": Oe((ct) => [
          Bt(X.$slots, "toolicons-extra", cn(fn(ct)))
        ]),
        after_table: Oe((ct) => [
          Bt(X.$slots, "after_table", cn(fn(ct)))
        ]),
        "empty-message": Oe((ct) => [
          Bt(X.$slots, "empty-message", cn(fn(ct)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search", "title", "post-title", "help-url"])) : Ft("", !0)
    ]));
  }
}, yd = {
  key: 0,
  class: "text-center mt-5"
}, _d = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Ud = {
  __name: "PivotReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(d) {
    const l = d, {
      meta: w,
      loading: A,
      error: N,
      isNotFound: B,
      reload: j,
      origin: F,
      search: U,
      title: W
    } = Ns(["pivot"]), it = Mt(() => W.value ?? l.title ?? null);
    return (X, at) => (tt(), rt("div", null, [
      I(A) ? (tt(), rt("div", yd, [...at[1] || (at[1] = [
        K("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : I(B) ? (tt(), ui(Rs, { key: 1 })) : I(N) ? (tt(), rt("div", _d, [
        _e(Xt(I(st)("Failed to load this report.")) + " ", 1),
        K("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: at[0] || (at[0] = Po((...ct) => I(j) && I(j)(...ct), ["prevent"]))
        }, Xt(I(st)("Retry")), 1)
      ])) : I(w) ? (tt(), ui(sd, {
        key: 3,
        meta: I(w),
        origin: I(F),
        search: I(U),
        title: it.value,
        "post-title": d.postTitle,
        "help-url": d.helpUrl
      }, {
        toolicons: Oe((ct) => [
          Bt(X.$slots, "toolicons", cn(fn(ct)))
        ]),
        "toolicons-extra": Oe((ct) => [
          Bt(X.$slots, "toolicons-extra", cn(fn(ct)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search", "title", "post-title", "help-url"])) : Ft("", !0)
    ]));
  }
};
export {
  Id as D3Chart,
  Ts as DetailHeader,
  rh as FormatterCreatorKey,
  Yh as FreppleGrid,
  sd as FrepplePivotGrid,
  Bd as GridReportView,
  Rs as NotFound,
  nh as PivotRendererKey,
  Ud as PivotReportView,
  ss as THEME_BOOTSTRAP_ID,
  ls as THEME_FONTS_ID,
  jd as TitleRow,
  ih as TreeCreatorKey,
  Xe as apiFetch,
  Sd as apiGet,
  qf as apiPost,
  ah as applyGridColumnPreferences,
  zo as applyGridPreferenceChanges,
  Ff as applyPreferenceEnvelope,
  hs as applyPreferencesPatch,
  ko as applyPreferencesResponse,
  fs as applyTheme,
  $d as callWidget,
  yt as capfirst,
  As as cleanRouteParam,
  Kf as cleanRouteParams,
  Fd as clearScopedSvgs,
  Zf as consumeEmbeddedBootstrap,
  ue as d3,
  zd as defineRouteTitle,
  th as fetchReportPreferences,
  Hf as formatTitle,
  ks as getBranding,
  Pf as getCsrfToken,
  $o as getEmbeddedBootstrap,
  Nd as getRouteTitleFn,
  hn as graph,
  li as i18nVersion,
  Cd as interpolate,
  qd as measureSingle,
  Dd as measureWidth,
  eh as normalizePermission,
  xd as onJsonResponse,
  kd as preferenceVersionHeaders,
  Lo as publishPreferences,
  So as readSpaBootstrap,
  Ed as reloadCatalog,
  Of as resetReportGlobals,
  zs as resolveRouteTitle,
  Ld as resolveSingleElement,
  Od as resolveTargets,
  Td as routeUrl,
  Vf as setDocumentTitle,
  Ad as setExactTitle,
  st as t,
  Qf as useD3Chart,
  Rd as usePermissions,
  Pd as useProvidedCreator,
  Jf as useReportMeta,
  Ns as useReportScreen,
  Ln as useSpaStore
};
