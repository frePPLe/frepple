import { defineStore as vf } from "pinia";
import { ref as le, shallowRef as Jr, onMounted as Mo, nextTick as So, watch as Kn, toValue as Kr, onBeforeUnmount as ko, computed as Mt, inject as ei, resolveDirective as ii, openBlock as K, createElementBlock as J, Fragment as Te, createElementVNode as W, createTextVNode as ve, toDisplayString as Wt, renderSlot as Bt, withDirectives as zt, unref as I, createCommentVNode as qt, renderList as as, normalizeClass as wo, createVNode as us, withCtx as Re, withModifiers as Co, vShow as _f, normalizeStyle as ss, createStaticVNode as yf, createBlock as ni, normalizeProps as ln, guardReactiveProps as cn } from "vue";
import { useRoute as ls, useRouter as cs } from "vue-router";
function wf() {
  const g = "csrftoken=", l = decodeURIComponent(document.cookie);
  for (let M of l.split(";"))
    if (M = M.trim(), M.indexOf(g) === 0) return M.substring(g.length);
  return "";
}
const ti = [];
function td(g) {
  return typeof g == "function" && ti.push(g), () => {
    const l = ti.indexOf(g);
    l !== -1 && ti.splice(l, 1);
  };
}
function bf(g, l) {
  if (!(!g || typeof g != "object"))
    for (const M of ti.slice())
      try {
        M(g, l);
      } catch {
      }
}
async function je(g, l = {}, M = null) {
  const T = M && M.prefix || "", F = T && !(g === T || g.startsWith(T + "/")) ? T + (g.startsWith("/") ? g : "/" + g) : g, tt = (l.method || "GET").toUpperCase(), ft = {
    "X-Requested-With": "XMLHttpRequest",
    ...l.headers || {}
  };
  M && M.menuVersion != null && !ft["X-Menu-Version"] && (ft["X-Menu-Version"] = String(M.menuVersion)), l.body && !ft["Content-Type"] && typeof l.body == "string" && (ft["Content-Type"] = "application/json"), tt !== "GET" && tt !== "HEAD" && tt !== "OPTIONS" && (ft["X-CSRFToken"] = wf());
  const Z = await fetch(F, {
    credentials: "same-origin",
    ...l,
    method: tt,
    headers: ft
  });
  if (Z.status === 401) {
    const G = Z.headers.get("X-Login-URL"), rt = window.location.pathname + window.location.search, Q = (xt) => (xt || "").startsWith("/data/login/"), lt = G ? new URL(G, window.location.origin) : null, ct = lt ? lt.pathname + lt.search : null;
    throw Q(window.location.pathname) && (!ct || Q(lt.pathname)) ? new Error("Session expired") : ct && ct === rt ? new Error("Session expired") : (G ? window.location.href = G : window.location.reload(), new Error("Session expired"));
  }
  if (Z.redirected && (Z.headers.get("content-type") || "").toLowerCase().includes("text/html"))
    throw window.location.reload(), new Error("Session expired");
  if (!Z.ok) {
    const G = await Z.text().catch(() => ""), rt = new Error(`Request failed (${Z.status})`);
    rt.status = Z.status, rt.detail = G;
    try {
      rt.data = JSON.parse(G);
    } catch {
    }
    throw rt;
  }
  if ((Z.headers.get("content-type") || "").includes("application/json")) {
    const G = await Z.json();
    return bf(G, M), G;
  }
  return Z.text();
}
function ed(g, l = null, M = {}) {
  return je(g, { ...M, method: "GET" }, l);
}
function xf(g, l, M = null, T = {}) {
  return je(
    g,
    {
      ...T,
      method: "POST",
      body: typeof l == "string" ? l : JSON.stringify(l)
    },
    M
  );
}
const ts = "spa-theme-bootstrap", es = "spa-theme-fonts";
function ns(g) {
  return `/static/${g.replace(/^\/+/, "")}`;
}
function rs(g) {
  if (!g || typeof document > "u") return;
  let l = document.getElementById(ts);
  l || (l = document.createElement("link"), l.id = ts, l.rel = "stylesheet", document.head.appendChild(l)), l.href = ns(`css/${g}/bootstrap.min.css`);
  let M = document.getElementById(es);
  M || (M = document.createElement("link"), M.id = es, M.rel = "stylesheet", document.head.appendChild(M)), M.href = ns(`css/${g}/fonts.css`);
}
window.__SPA__ && typeof window.__SPA__.base == "string" && window.__SPA__.base;
const Mf = 10;
function Sf() {
  const g = window.__SPA__ && window.__SPA__.breadcrumbs || [];
  return Array.isArray(g) ? g : [];
}
const Ln = vf("spa", {
  state: () => ({
    base: window.__SPA__ && typeof window.__SPA__.base == "string" ? window.__SPA__.base : "/",
    prefix: "",
    database: "default",
    user: {},
    scenario: { current: {}, available: [] },
    ui: {},
    menu: [],
    menuVersion: window.__SPA__ && window.__SPA__.menu_version || 0,
    webservice: { proxied: !0, port: null, token: null, database: null },
    horizon: { buckets: [], user: {} },
    timeBucketsVisible: !1,
    unreadMessages: 0,
    messages: [],
    preferences: {},
    spaApps: [],
    // Per-app per-scenario context (e.g. { odoo: {...} }), keyed by app
    // label. Prefetched with bootstrap/scenarios so app widgets never
    // fetch per-scenario context themselves.
    appContext: {},
    reportMeta: {},
    breadcrumbs: Sf(),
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
    themes: (g) => g.ui.themes || [],
    theme: (g) => g.ui.theme || "earth",
    language: (g) => g.ui.language || "en",
    isStaff: (g) => !!(g.user && g.user.is_staff),
    isSuperuser: (g) => !!(g.user && g.user.is_superuser),
    isAuthenticated: (g) => !!(g.user && g.user.username),
    scenarios: (g) => g.scenario && g.scenario.available || [],
    currentScenario: (g) => g.scenario && g.scenario.current || {},
    /** Absolute base URL used to reach the frePPLe C++ planning engine. */
    serviceUrl: (g) => g.webservice.proxied ? `${g.prefix}/svc/${g.database}/` : `${location.protocol}//${g.webservice.port}/`
  },
  actions: {
    seedFromWindow(g) {
      if (g) {
        if (typeof g.base == "string") {
          this.base = g.base;
          const l = g.base.endsWith("/") && g.base.length > 1 ? g.base.slice(0, -1) : g.base;
          this.prefix = l === "/" ? "" : l;
        }
        typeof g.menu_version < "u" && (this.menuVersion = g.menu_version), g.version && (this.ui = { ...this.ui, version: g.version }), typeof g.branding == "string" && g.branding && (this.ui = { ...this.ui, branding: g.branding });
      }
    },
    apply(g) {
      this.prefix = g.prefix || "", this.database = g.database || "default", this.user = g.user || {}, this.scenario = g.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...g.ui || {} }, this.menu = g.menu || [], this.menuVersion = g.menu_version || 0, this.webservice = g.webservice || this.webservice, this.horizon = g.horizon || this.horizon, this.unreadMessages = g.unread_messages || 0, this.messages = g.messages || [], this.preferences = g.preferences || this.preferences || {}, this.spaApps = g.spa_apps || g.spaApps || this.spaApps || [], this.appContext = g.app_context || g.appContext || this.appContext || {}, rs(this.ui.theme), this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: this.breadcrumbs
      };
      try {
        this.prefix;
      } catch {
      }
      try {
        window.url_prefix = this.prefix || "";
      } catch {
      }
    },
    async load() {
      this.loading = !0, this.error = null;
      try {
        const g = await je("/spa/api/bootstrap/", {}, this);
        if (this.apply(g), this.loaded = !0, this.isAuthenticated)
          try {
            await this.loadScenarios();
          } catch {
          }
        return g;
      } catch (g) {
        if (g && g.status === 401)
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
            spa_apps: [],
            app_context: {},
            public: !0
          }), this.loaded = !0, null;
        throw this.error = g, g;
      } finally {
        this.loading = !1;
      }
    },
    async refreshMenu(g) {
      try {
        const l = await je(
          "/spa/api/bootstrap/",
          g ? { signal: g } : {},
          this
        );
        return this.menu = l.menu || this.menu, this.menuVersion = l.menu_version || this.menuVersion, this.unreadMessages = l.unread_messages ?? this.unreadMessages, (l.spa_apps || l.spaApps) && (this.spaApps = l.spa_apps || l.spaApps), (l.app_context || l.appContext) && (this.appContext = l.app_context || l.appContext), l;
      } catch (l) {
        throw console.warn("Failed to refresh the navigation menu", l), l;
      }
    },
    async refreshUnread() {
      try {
        const g = await je("/inbox/", {}, this);
        g && typeof g.unread == "number" && (this.unreadMessages = g.unread);
      } catch {
      }
    },
    setTheme(g) {
      this.ui = { ...this.ui, theme: g }, rs(g);
    },
    /**
     * Apply a menu pushed together with a data response (same mechanism as
     * the per-report preferences sync). Returns true when the shell state
     * changed. Best-effort: never throws.
     */
    syncMenu(g) {
      try {
        if (!g || typeof g != "object") return !1;
        const l = g.menu_version != null ? g.menu_version : g.menuVersion;
        if (typeof l != "number" || !(l > (this.menuVersion || 0)))
          return !1;
        g.menu && (this.menu = g.menu), this.menuVersion = l;
        const M = g.spa_apps || g.spaApps;
        return M && (this.spaApps = M), !0;
      } catch {
        return !1;
      }
    },
    pushCrumb(g, l) {
      if (!g || !this._crumbBelongsHere(l)) return;
      const M = g.charAt(0).toUpperCase() + g.slice(1), T = this.breadcrumbs.slice(), F = T.findIndex(
        (tt) => tt.title.toLowerCase() === M.toLowerCase()
      );
      if (F !== -1)
        T.splice(F, 1), T.push({ title: M, url: l });
      else
        for (T.push({ title: M, url: l }); T.length > Mf; ) T.shift();
      this.breadcrumbs = T, this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: T
      };
    },
    setBreadcrumbs(g) {
      const l = Array.isArray(g) ? g.filter((M) => M && this._crumbBelongsHere(M.url)) : [];
      this.breadcrumbs = l, this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: this.breadcrumbs
      };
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
    _crumbBelongsHere(g) {
      if (typeof g != "string" || !g.startsWith("/")) return !1;
      const l = this.prefix || "";
      return l ? g === l || g.startsWith(l + "/") : !(this.scenario && this.scenario.available || []).map(
        (T) => T && T.name
      ).some(
        (T) => T && T !== "default" && (g === `/${T}` || g.startsWith(`/${T}/`))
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
      const g = await je("/spa/api/scenarios/", {}, this);
      return this.scenarioData = g && g.scenarios || {}, this.scenarioData;
    },
    /**
     * Swap the whole shell state to another scenario, using the
     * prefetched data. Returns the navigation target: the scenario's
     * last breadcrumb, or its cockpit page when it has no trail yet.
     * Returns null when the switch is impossible (unknown scenario).
     */
    async switchScenario(g) {
      if (!g || g === this.database) return null;
      const l = (this.scenarioData || {})[g];
      if (!l) return null;
      this.breadcrumbsByScenario = {
        ...this.breadcrumbsByScenario || {},
        [this.database]: [...this.breadcrumbs]
      }, this.prefix = l.prefix || "", this.base = l.prefix || "";
      try {
        this.prefix;
      } catch {
      }
      try {
        window.url_prefix = this.prefix || "";
      } catch {
      }
      this.database = l.database || g, this.user = l.user || this.user, this.preferences = l.preferences || {}, this.horizon = l.horizon || this.horizon, this.menu = l.menu || [], this.menuVersion = l.menu_version || 0, this.spaApps = l.spa_apps || [], this.appContext = l.app_context || l.appContext || {}, this.webservice = l.webservice || this.webservice, l.theme && this.setTheme(l.theme);
      const M = this.scenario && this.scenario.available || [];
      this.scenario = {
        ...this.scenario || {},
        current: M.find((tt) => tt.name === g) || {
          name: g,
          tag: g
        }
      }, this.reportMeta = {};
      const T = [...(this.breadcrumbsByScenario || {})[g] || []];
      this.breadcrumbs = T;
      try {
        await this.refreshUnread();
      } catch {
      }
      const F = T.length ? T[T.length - 1] : null;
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
    async saveHorizon(g) {
      const l = new URLSearchParams(g).toString();
      await je(
        "/horizon/",
        {
          method: "POST",
          body: l,
          headers: { "Content-Type": "application/x-www-form-urlencoded" }
        },
        this
      ), this.horizon = {
        ...this.horizon,
        user: { ...this.horizon.user, ...g }
      };
    },
    getReportMeta(g) {
      return this.reportMeta && this.reportMeta[g] || null;
    },
    setReportMeta(g, l) {
      !g || !l || (this.reportMeta = { ...this.reportMeta || {}, [g]: l });
    },
    async saveSettings(g) {
      const l = await xf("/settings/", g, this);
      if (g && typeof g == "object") {
        const M = { ...this.preferences || {} };
        for (const T of Object.keys(g))
          M[T] = { ...M[T] || {}, ...g[T] || {} };
        this.preferences = M;
      }
      return l;
    }
  }
}), oi = le(0);
function it(g) {
  return g ? (oi.value, typeof window < "u" && typeof window.gettext == "function" ? window.gettext(g) : g) : "";
}
function nd(g, l) {
  return oi.value, typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(g, l) : g;
}
function vt(g) {
  return g ? g.charAt(0).toUpperCase() + g.slice(1) : "";
}
async function rd() {
  typeof window > "u" || typeof document > "u" || (await new Promise((g, l) => {
    const M = document.createElement("script");
    M.src = `/data/jsi18n/?_=${Date.now()}`, M.async = !0, M.onload = () => {
      M.remove(), g();
    }, M.onerror = () => {
      M.remove(), l(new Error("catalog reload failed"));
    }, document.head.appendChild(M);
  }), oi.value += 1);
}
const fs = "frePPLe";
function hs(g) {
  try {
    const l = g && g.ui && typeof g.ui.branding == "string" ? g.ui.branding.trim() : "";
    if (l) return l;
  } catch {
  }
  try {
    const l = typeof window < "u" && window.__SPA__ && typeof window.__SPA__.branding == "string" ? window.__SPA__.branding.trim() : "";
    if (l) return l;
  } catch {
  }
  return fs;
}
function kf(g, l) {
  const M = typeof l == "string" && l.trim() ? l.trim() : fs, T = typeof g == "string" ? g.trim() : "";
  return T ? `${vt(T)} - ${M}` : M;
}
function Cf(g, l) {
  const M = kf(g, hs(l));
  try {
    typeof document < "u" && document.title !== M && (document.title = M);
  } catch {
  }
  return M;
}
function id(g, l) {
  const T = (typeof g == "string" ? g.trim() : "") || hs(l);
  try {
    typeof document < "u" && document.title !== T && (document.title = T);
  } catch {
  }
  return T;
}
function Ef(g) {
  return g && g.__esModule && Object.prototype.hasOwnProperty.call(g, "default") ? g.default : g;
}
var yo = { exports: {} }, is;
function Af() {
  return is || (is = 1, (function(g) {
    (function() {
      var l = {
        version: "3.5.17"
      }, M = [].slice, T = function(t) {
        return M.call(t);
      }, F = this.document;
      function tt(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function ft(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (F)
        try {
          T(F.documentElement.childNodes)[0].nodeType;
        } catch {
          T = function(e) {
            for (var n = e.length, r = new Array(n); n--; ) r[n] = e[n];
            return r;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), F)
        try {
          F.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var Z = this.Element.prototype, X = Z.setAttribute, G = Z.setAttributeNS, rt = this.CSSStyleDeclaration.prototype, Q = rt.setProperty;
          Z.setAttribute = function(e, n) {
            X.call(this, e, n + "");
          }, Z.setAttributeNS = function(e, n, r) {
            G.call(this, e, n, r + "");
          }, rt.setProperty = function(e, n, r) {
            Q.call(this, e, n + "", r);
          };
        }
      l.ascending = lt;
      function lt(t, e) {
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
      function xt(t) {
        return !isNaN(t);
      }
      l.sum = function(t, e) {
        var n = 0, r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) xt(i = +t[o]) && (n += i);
        else
          for (; ++o < r; ) xt(i = +e.call(t, t[o], o)) && (n += i);
        return n;
      }, l.mean = function(t, e) {
        var n = 0, r = t.length, i, o = -1, u = r;
        if (arguments.length === 1)
          for (; ++o < r; ) xt(i = ct(t[o])) ? n += i : --u;
        else
          for (; ++o < r; ) xt(i = ct(e.call(t, t[o], o))) ? n += i : --u;
        if (u) return n / u;
      }, l.quantile = function(t, e) {
        var n = (t.length - 1) * e + 1, r = Math.floor(n), i = +t[r - 1], o = n - r;
        return o ? i + o * (t[r] - i) : i;
      }, l.median = function(t, e) {
        var n = [], r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) xt(i = ct(t[o])) && n.push(i);
        else
          for (; ++o < r; ) xt(i = ct(e.call(t, t[o], o))) && n.push(i);
        if (n.length) return l.quantile(n.sort(lt), 0.5);
      }, l.variance = function(t, e) {
        var n = t.length, r = 0, i, o, u = 0, a = -1, s = 0;
        if (arguments.length === 1)
          for (; ++a < n; )
            xt(i = ct(t[a])) && (o = i - r, r += o / ++s, u += o * (i - r));
        else
          for (; ++a < n; )
            xt(i = ct(e.call(t, t[a], a))) && (o = i - r, r += o / ++s, u += o * (i - r));
        if (s > 1) return u / (s - 1);
      }, l.deviation = function() {
        var t = l.variance.apply(this, arguments);
        return t && Math.sqrt(t);
      };
      function $t(t) {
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
      var Ft = $t(lt);
      l.bisectLeft = Ft.left, l.bisect = l.bisectRight = Ft.right, l.bisector = function(t) {
        return $t(t.length === 1 ? function(e, n) {
          return lt(t(e), n);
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
        for (var e = -1, n = l.min(t, Xt), r = new Array(n); ++e < n; )
          for (var i = -1, o, u = r[e] = new Array(o); ++i < o; )
            u[i] = t[i][e];
        return r;
      };
      function Xt(t) {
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
      var V = Math.abs;
      l.range = function(t, e, n) {
        if (arguments.length < 3 && (n = 1, arguments.length < 2 && (e = t, t = 0)), (e - t) / n === 1 / 0) throw new Error("infinite range");
        var r = [], i = pt(V(n)), o = -1, u;
        if (t *= i, e *= i, n *= i, n < 0) for (; (u = t + n * ++o) > e; ) r.push(u / i);
        else for (; (u = t + n * ++o) < e; ) r.push(u / i);
        return r;
      };
      function pt(t) {
        for (var e = 1; t * e % 1; ) e *= 10;
        return e;
      }
      function Ct(t, e) {
        for (var n in e)
          Object.defineProperty(t.prototype, n, {
            value: e[n],
            enumerable: !1
          });
      }
      l.map = function(t, e) {
        var n = new _t();
        if (t instanceof _t)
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
      function _t() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var jt = "__proto__", Zt = "\0";
      Ct(_t, {
        has: Ht,
        get: function(t) {
          return this._[ce(t)];
        },
        set: function(t, e) {
          return this._[ce(t)] = e;
        },
        remove: Qt,
        keys: hn,
        values: function() {
          var t = [];
          for (var e in this._) t.push(this._[e]);
          return t;
        },
        entries: function() {
          var t = [];
          for (var e in this._) t.push({
            key: _e(e),
            value: this._[e]
          });
          return t;
        },
        size: dn,
        empty: pn,
        forEach: function(t) {
          for (var e in this._) t.call(this, _e(e), this._[e]);
        }
      });
      function ce(t) {
        return (t += "") === jt || t[0] === Zt ? Zt + t : t;
      }
      function _e(t) {
        return (t += "")[0] === Zt ? t.slice(1) : t;
      }
      function Ht(t) {
        return ce(t) in this._;
      }
      function Qt(t) {
        return (t = ce(t)) in this._ && delete this._[t];
      }
      function hn() {
        var t = [];
        for (var e in this._) t.push(_e(e));
        return t;
      }
      function dn() {
        var t = 0;
        for (var e in this._) ++t;
        return t;
      }
      function pn() {
        for (var t in this._) return !1;
        return !0;
      }
      l.nest = function() {
        var t = {}, e = [], n = [], r, i;
        function o(a, s, c) {
          if (c >= e.length) return i ? i.call(t, s) : r ? s.sort(r) : s;
          for (var f = -1, h = s.length, d = e[c++], v, b, p, m = new _t(), _; ++f < h; )
            (_ = m.get(v = d(b = s[f]))) ? _.push(b) : m.set(v, [b]);
          return a ? (b = a(), p = function(x, y) {
            b.set(x, o(a, y, c));
          }) : (b = {}, p = function(x, y) {
            b[x] = o(a, y, c);
          }), m.forEach(p), b;
        }
        function u(a, s) {
          if (s >= e.length) return a;
          var c = [], f = n[s++];
          return a.forEach(function(h, d) {
            c.push({
              key: h,
              values: u(d, s)
            });
          }), f ? c.sort(function(h, d) {
            return f(h.key, d.key);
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
        var e = new Le();
        if (t) for (var n = 0, r = t.length; n < r; ++n) e.add(t[n]);
        return e;
      };
      function Le() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      Ct(Le, {
        has: Ht,
        add: function(t) {
          return this._[ce(t += "")] = !0, t;
        },
        remove: Qt,
        values: hn,
        size: dn,
        empty: pn,
        forEach: function(t) {
          for (var e in this._) t.call(this, _e(e));
        }
      }), l.behavior = {};
      function Tt(t) {
        return t;
      }
      l.rebind = function(t, e) {
        for (var n = 1, r = arguments.length, i; ++n < r; ) t[i = arguments[n]] = et(t, e, e[i]);
        return t;
      };
      function et(t, e, n) {
        return function() {
          var r = n.apply(e, arguments);
          return r === e ? t : r;
        };
      }
      function ot(t, e) {
        if (e in t) return e;
        e = e.charAt(0).toUpperCase() + e.slice(1);
        for (var n = 0, r = kt.length; n < r; ++n) {
          var i = kt[n] + e;
          if (i in t) return i;
        }
      }
      var kt = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function at() {
      }
      l.dispatch = function() {
        for (var t = new ut(), e = -1, n = arguments.length; ++e < n; ) t[arguments[e]] = Rt(t);
        return t;
      };
      function ut() {
      }
      ut.prototype.on = function(t, e) {
        var n = t.indexOf("."), r = "";
        if (n >= 0 && (r = t.slice(n + 1), t = t.slice(0, n)), t) return arguments.length < 2 ? this[t].on(r) : this[t].on(r, e);
        if (arguments.length === 2) {
          if (e == null) for (t in this)
            this.hasOwnProperty(t) && this[t].on(r, null);
          return this;
        }
      };
      function Rt(t) {
        var e = [], n = new _t();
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
      function te() {
        l.event.preventDefault();
      }
      function He() {
        for (var t = l.event, e; e = t.sourceEvent; ) t = e;
        return t;
      }
      function Ge(t) {
        for (var e = new ut(), n = 0, r = arguments.length; ++n < r; ) e[arguments[n]] = Rt(e);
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
        return t.replace(ai, "\\$&");
      };
      var ai = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, gn = {}.__proto__ ? function(t, e) {
        t.__proto__ = e;
      } : function(t, e) {
        for (var n in e) t[n] = e[n];
      };
      function ye(t) {
        return gn(t, wt), t;
      }
      var Pn = function(t, e) {
        return e.querySelector(t);
      }, qn = function(t, e) {
        return e.querySelectorAll(t);
      }, mn = function(t, e) {
        var n = t.matches || t[ot(t, "matchesSelector")];
        return mn = function(r, i) {
          return n.call(r, i);
        }, mn(t, e);
      };
      typeof Sizzle == "function" && (Pn = function(t, e) {
        return Sizzle(t, e)[0] || null;
      }, qn = Sizzle, mn = Sizzle.matchesSelector), l.selection = function() {
        return l.select(F.documentElement);
      };
      var wt = l.selection.prototype = [];
      wt.select = function(t) {
        var e = [], n, r, i, o;
        t = vn(t);
        for (var u = -1, a = this.length; ++u < a; ) {
          e.push(n = []), n.parentNode = (i = this[u]).parentNode;
          for (var s = -1, c = i.length; ++s < c; )
            (o = i[s]) ? (n.push(r = t.call(o, o.__data__, s, u)), r && "__data__" in o && (r.__data__ = o.__data__)) : n.push(null);
        }
        return ye(e);
      };
      function vn(t) {
        return typeof t == "function" ? t : function() {
          return Pn(t, this);
        };
      }
      wt.selectAll = function(t) {
        var e = [], n, r;
        t = Jn(t);
        for (var i = -1, o = this.length; ++i < o; )
          for (var u = this[i], a = -1, s = u.length; ++a < s; )
            (r = u[a]) && (e.push(n = T(t.call(r, r.__data__, a, i))), n.parentNode = r);
        return ye(e);
      };
      function Jn(t) {
        return typeof t == "function" ? t : function() {
          return qn(t, this);
        };
      }
      var j = "http://www.w3.org/1999/xhtml", O = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: j,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      l.ns = {
        prefix: O,
        qualify: function(t) {
          var e = t.indexOf(":"), n = t;
          return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), O.hasOwnProperty(n) ? {
            space: O[n],
            local: t
          } : t;
        }
      }, wt.attr = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node();
            return t = l.ns.qualify(t), t.local ? n.getAttributeNS(t.space, t.local) : n.getAttribute(t);
          }
          for (e in t) this.each(gt(e, t[e]));
          return this;
        }
        return this.each(gt(t, e));
      };
      function gt(t, e) {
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
      wt.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node(), r = (t = mt(t)).length, i = -1;
            if (e = n.classList) {
              for (; ++i < r; ) if (!e.contains(t[i])) return !1;
            } else
              for (e = n.getAttribute("class"); ++i < r; ) if (!Pe(t[i]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(yt(e, t[e]));
          return this;
        }
        return this.each(yt(t, e));
      };
      function Pe(t) {
        return new RegExp("(?:^|\\s+)" + l.requote(t) + "(?:\\s+|$)", "g");
      }
      function mt(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function yt(t, e) {
        t = mt(t).map(_n);
        var n = t.length;
        function r() {
          for (var o = -1; ++o < n; ) t[o](this, e);
        }
        function i() {
          for (var o = -1, u = e.apply(this, arguments); ++o < n; ) t[o](this, u);
        }
        return typeof e == "function" ? i : r;
      }
      function _n(t) {
        var e = Pe(t);
        return function(n, r) {
          if (i = n.classList) return r ? i.add(t) : i.remove(t);
          var i = n.getAttribute("class") || "";
          r ? (e.lastIndex = 0, e.test(i) || n.setAttribute("class", bt(i + " " + t))) : n.setAttribute("class", bt(i.replace(e, " ")));
        };
      }
      wt.style = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = "");
            for (n in t) this.each(Ve(n, t[n], e));
            return this;
          }
          if (r < 2) {
            var i = this.node();
            return ft(i).getComputedStyle(i, null).getPropertyValue(t);
          }
          n = "";
        }
        return this.each(Ve(t, e, n));
      };
      function Ve(t, e, n) {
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
      wt.property = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (e in t) this.each(Ye(e, t[e]));
          return this;
        }
        return this.each(Ye(t, e));
      };
      function Ye(t, e) {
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
      wt.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.textContent = e ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, wt.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.innerHTML = e ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, wt.append = function(t) {
        return t = we(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function we(t) {
        function e() {
          var r = this.ownerDocument, i = this.namespaceURI;
          return i === j && r.documentElement.namespaceURI === j ? r.createElement(t) : r.createElementNS(i, t);
        }
        function n() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = l.ns.qualify(t)).local ? n : e;
      }
      wt.insert = function(t, e) {
        return t = we(t), e = vn(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, wt.remove = function() {
        return this.each(ys);
      };
      function ys() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      wt.data = function(t, e) {
        var n = -1, r = this.length, i, o;
        if (!arguments.length) {
          for (t = new Array(r = (i = this[0]).length); ++n < r; )
            (o = i[n]) && (t[n] = o.__data__);
          return t;
        }
        function u(f, h) {
          var d, v = f.length, b = h.length, p = Math.min(v, b), m = new Array(b), _ = new Array(b), x = new Array(v), y, w;
          if (e) {
            var E = new _t(), C = new Array(v), k;
            for (d = -1; ++d < v; )
              (y = f[d]) && (E.has(k = e.call(y, y.__data__, d)) ? x[d] = y : E.set(k, y), C[d] = k);
            for (d = -1; ++d < b; )
              (y = E.get(k = e.call(h, w = h[d], d))) ? y !== !0 && (m[d] = y, y.__data__ = w) : _[d] = ui(w), E.set(k, !0);
            for (d = -1; ++d < v; )
              d in C && E.get(C[d]) !== !0 && (x[d] = f[d]);
          } else {
            for (d = -1; ++d < p; )
              y = f[d], w = h[d], y ? (y.__data__ = w, m[d] = y) : _[d] = ui(w);
            for (; d < b; ++d)
              _[d] = ui(h[d]);
            for (; d < v; ++d)
              x[d] = f[d];
          }
          _.update = m, _.parentNode = m.parentNode = x.parentNode = f.parentNode, a.push(_), s.push(m), c.push(x);
        }
        var a = Lo([]), s = ye([]), c = ye([]);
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
      function ui(t) {
        return {
          __data__: t
        };
      }
      wt.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, wt.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = Ro(t));
        for (var o = 0, u = this.length; o < u; o++) {
          e.push(n = []), n.parentNode = (r = this[o]).parentNode;
          for (var a = 0, s = r.length; a < s; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return ye(e);
      };
      function Ro(t) {
        return function() {
          return mn(this, t);
        };
      }
      wt.order = function() {
        for (var t = -1, e = this.length; ++t < e; )
          for (var n = this[t], r = n.length - 1, i = n[r], o; --r >= 0; )
            (o = n[r]) && (i && i !== o.nextSibling && i.parentNode.insertBefore(o, i), i = o);
        return this;
      }, wt.sort = function(t) {
        t = ws.apply(this, arguments);
        for (var e = -1, n = this.length; ++e < n; ) this[e].sort(t);
        return this.order();
      };
      function ws(t) {
        return arguments.length || (t = lt), function(e, n) {
          return e && n ? t(e.__data__, n.__data__) : !e - !n;
        };
      }
      wt.each = function(t) {
        return ke(this, function(e, n, r) {
          t.call(e, e.__data__, n, r);
        });
      };
      function ke(t, e) {
        for (var n = 0, r = t.length; n < r; n++)
          for (var i = t[n], o = 0, u = i.length, a; o < u; o++)
            (a = i[o]) && e(a, o, n);
        return t;
      }
      wt.call = function(t) {
        var e = T(arguments);
        return t.apply(e[0] = this, e), this;
      }, wt.empty = function() {
        return !this.node();
      }, wt.node = function() {
        for (var t = 0, e = this.length; t < e; t++)
          for (var n = this[t], r = 0, i = n.length; r < i; r++) {
            var o = n[r];
            if (o) return o;
          }
        return null;
      }, wt.size = function() {
        var t = 0;
        return ke(this, function() {
          ++t;
        }), t;
      };
      function Lo(t) {
        return gn(t, Ce), t;
      }
      var Ce = [];
      l.selection.enter = Lo, l.selection.enter.prototype = Ce, Ce.append = wt.append, Ce.empty = wt.empty, Ce.node = wt.node, Ce.call = wt.call, Ce.size = wt.size, Ce.select = function(t) {
        for (var e = [], n, r, i, o, u, a = -1, s = this.length; ++a < s; ) {
          i = (o = this[a]).update, e.push(n = []), n.parentNode = o.parentNode;
          for (var c = -1, f = o.length; ++c < f; )
            (u = o[c]) ? (n.push(i[c] = r = t.call(o.parentNode, u.__data__, c, a)), r.__data__ = u.__data__) : n.push(null);
        }
        return ye(e);
      }, Ce.insert = function(t, e) {
        return arguments.length < 2 && (e = bs(this)), wt.insert.call(this, t, e);
      };
      function bs(t) {
        var e, n;
        return function(r, i, o) {
          var u = t[o].update, a = u.length, s;
          for (o != n && (n = o, e = 0), i >= e && (e = i + 1); !(s = u[e]) && ++e < a; ) ;
          return s;
        };
      }
      l.select = function(t) {
        var e;
        return typeof t == "string" ? (e = [Pn(t, F)], e.parentNode = F.documentElement) : (e = [t], e.parentNode = tt(t)), ye([e]);
      }, l.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = T(qn(t, F)), e.parentNode = F.documentElement) : (e = T(t), e.parentNode = null), ye([e]);
      }, wt.on = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = !1);
            for (n in t) this.each(Po(n, t[n], e));
            return this;
          }
          if (r < 2) return (r = this.node()["__on" + t]) && r._;
          n = !1;
        }
        return this.each(Po(t, e, n));
      };
      function Po(t, e, n) {
        var r = "__on" + t, i = t.indexOf("."), o = qo;
        i > 0 && (t = t.slice(0, i));
        var u = si.get(t);
        u && (t = u, o = xs);
        function a() {
          var f = this[r];
          f && (this.removeEventListener(t, f, f.$), delete this[r]);
        }
        function s() {
          var f = o(e, T(arguments));
          a.call(this), this.addEventListener(t, this[r] = f, f.$ = n), f._ = e;
        }
        function c() {
          var f = new RegExp("^__on([^.]+)" + l.requote(t) + "$"), h;
          for (var d in this)
            if (h = d.match(f)) {
              var v = this[d];
              this.removeEventListener(h[1], v, v.$), delete this[d];
            }
        }
        return i ? e ? s : a : e ? at : c;
      }
      var si = l.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      F && si.forEach(function(t) {
        "on" + t in F && si.remove(t);
      });
      function qo(t, e) {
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
      function xs(t, e) {
        var n = qo(t, e);
        return function(r) {
          var i = this, o = r.relatedTarget;
          (!o || o !== i && !(o.compareDocumentPosition(i) & 8)) && n.call(i, r);
        };
      }
      var We, Ms = 0;
      function tr(t) {
        var e = ".dragsuppress-" + ++Ms, n = "click" + e, r = l.select(ft(t)).on("touchmove" + e, te).on("dragstart" + e, te).on("selectstart" + e, te);
        if (We == null && (We = "onselectstart" in t ? !1 : ot(t.style, "userSelect")), We) {
          var i = tt(t).style, o = i[We];
          i[We] = "none";
        }
        return function(u) {
          if (r.on(e, null), We && (i[We] = o), u) {
            var a = function() {
              r.on(n, null);
            };
            r.on(n, function() {
              te(), a();
            }, !0), setTimeout(a, 0);
          }
        };
      }
      l.mouse = function(t) {
        return ci(t, He());
      };
      var li = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function ci(t, e) {
        e.changedTouches && (e = e.changedTouches[0]);
        var n = t.ownerSVGElement || t;
        if (n.createSVGPoint) {
          var r = n.createSVGPoint();
          if (li < 0) {
            var i = ft(t);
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
              li = !(o.f || o.e), n.remove();
            }
          }
          return li ? (r.x = e.pageX, r.y = e.pageY) : (r.x = e.clientX, r.y = e.clientY), r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
        }
        var u = t.getBoundingClientRect();
        return [e.clientX - u.left - t.clientLeft, e.clientY - u.top - t.clientTop];
      }
      l.touch = function(t, e, n) {
        if (arguments.length < 3 && (n = e, e = He().changedTouches), e) {
          for (var r = 0, i = e.length, o; r < i; ++r)
            if ((o = e[r]).identifier === n)
              return ci(t, o);
        }
      }, l.behavior.drag = function() {
        var t = Ge(i, "drag", "dragstart", "dragend"), e = null, n = o(at, l.mouse, ft, "mousemove", "mouseup"), r = o(Ss, l.touch, Tt, "touchmove", "touchend");
        function i() {
          this.on("mousedown.drag", n).on("touchstart.drag", r);
        }
        function o(u, a, s, c, f) {
          return function() {
            var h = this, d = l.event.target.correspondingElement || l.event.target, v = h.parentNode, b = t.of(h, arguments), p = 0, m = u(), _ = ".drag" + (m == null ? "" : "-" + m), x, y = l.select(s(d)).on(c + _, C).on(f + _, k), w = tr(d), E = a(v, m);
            e ? (x = e.apply(h, arguments), x = [x.x - E[0], x.y - E[1]]) : x = [0, 0], b({
              type: "dragstart"
            });
            function C() {
              var S = a(v, m), N, L;
              S && (N = S[0] - E[0], L = S[1] - E[1], p |= N | L, E = S, b({
                type: "drag",
                x: S[0] + x[0],
                y: S[1] + x[1],
                dx: N,
                dy: L
              }));
            }
            function k() {
              a(v, m) && (y.on(c + _, null).on(f + _, null), w(p), b({
                type: "dragend"
              }));
            }
          };
        }
        return i.origin = function(u) {
          return arguments.length ? (e = u, i) : e;
        }, l.rebind(i, t, "on");
      };
      function Ss() {
        return l.event.changedTouches[0].identifier;
      }
      l.touches = function(t, e) {
        return arguments.length < 2 && (e = He().touches), e ? T(e).map(function(n) {
          var r = ci(t, n);
          return r.identifier = n.identifier, r;
        }) : [];
      };
      var U = 1e-6, er = U * U, ht = Math.PI, ie = 2 * ht, ks = ie - U, Lt = ht / 2, st = ht / 180, Nt = 180 / ht;
      function Do(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function fi(t, e, n) {
        return (e[0] - t[0]) * (n[1] - t[1]) - (e[1] - t[1]) * (n[0] - t[0]);
      }
      function $o(t) {
        return t > 1 ? 0 : t < -1 ? ht : Math.acos(t);
      }
      function qe(t) {
        return t > 1 ? Lt : t < -1 ? -Lt : Math.asin(t);
      }
      function Cs(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function Fo(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function Es(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function Io(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var Dn = Math.SQRT2, hi = 2, Bo = 4;
      l.interpolateZoom = function(t, e) {
        var n = t[0], r = t[1], i = t[2], o = e[0], u = e[1], a = e[2], s = o - n, c = u - r, f = s * s + c * c, h, d;
        if (f < er)
          d = Math.log(a / i) / Dn, h = function(x) {
            return [n + x * s, r + x * c, i * Math.exp(Dn * x * d)];
          };
        else {
          var v = Math.sqrt(f), b = (a * a - i * i + Bo * f) / (2 * i * hi * v), p = (a * a - i * i - Bo * f) / (2 * a * hi * v), m = Math.log(Math.sqrt(b * b + 1) - b), _ = Math.log(Math.sqrt(p * p + 1) - p);
          d = (_ - m) / Dn, h = function(x) {
            var y = x * d, w = Fo(m), E = i / (hi * v) * (w * Es(Dn * y + m) - Cs(m));
            return [n + E * s, r + E * c, i * w / Fo(Dn * y + m)];
          };
        }
        return h.duration = d * 1e3, h;
      }, l.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, r, i = [960, 500], o = Oo, u = 250, a = 0, s = "mousedown.zoom", c = "mousemove.zoom", f = "mouseup.zoom", h, d = "touchstart.zoom", v, b = Ge(y, "zoomstart", "zoom", "zoomend"), p, m, _, x;
        di || (di = "onwheel" in F ? (nr = function() {
          return -l.event.deltaY * (l.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in F ? (nr = function() {
          return l.event.wheelDelta;
        }, "mousewheel") : (nr = function() {
          return -l.event.detail;
        }, "MozMousePixelScroll"));
        function y(z) {
          z.on(s, $).on(di + ".zoom", R).on("dblclick.zoom", q).on(d, A);
        }
        y.event = function(z) {
          z.each(function() {
            var P = b.of(this, arguments), H = t;
            on ? l.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, L(P);
            }).tween("zoom:zoom", function() {
              var nt = i[0], dt = i[1], St = n ? n[0] : nt / 2, At = n ? n[1] : dt / 2, Gt = l.interpolateZoom([(St - t.x) / t.k, (At - t.y) / t.k, nt / t.k], [(St - H.x) / H.k, (At - H.y) / H.k, nt / H.k]);
              return function(Jt) {
                var Vt = Gt(Jt), ne = nt / Vt[2];
                this.__chart__ = t = {
                  x: St - Vt[0] * ne,
                  y: At - Vt[1] * ne,
                  k: ne
                }, B(P);
              };
            }).each("interrupt.zoom", function() {
              D(P);
            }).each("end.zoom", function() {
              D(P);
            }) : (this.__chart__ = t, L(P), B(P), D(P));
          });
        }, y.translate = function(z) {
          return arguments.length ? (t = {
            x: +z[0],
            y: +z[1],
            k: t.k
          }, N(), y) : [t.x, t.y];
        }, y.scale = function(z) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, C(+z), N(), y) : t.k;
        }, y.scaleExtent = function(z) {
          return arguments.length ? (o = z == null ? Oo : [+z[0], +z[1]], y) : o;
        }, y.center = function(z) {
          return arguments.length ? (r = z && [+z[0], +z[1]], y) : r;
        }, y.size = function(z) {
          return arguments.length ? (i = z && [+z[0], +z[1]], y) : i;
        }, y.duration = function(z) {
          return arguments.length ? (u = +z, y) : u;
        }, y.x = function(z) {
          return arguments.length ? (m = z, p = z.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, y) : m;
        }, y.y = function(z) {
          return arguments.length ? (x = z, _ = z.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, y) : x;
        };
        function w(z) {
          return [(z[0] - t.x) / t.k, (z[1] - t.y) / t.k];
        }
        function E(z) {
          return [z[0] * t.k + t.x, z[1] * t.k + t.y];
        }
        function C(z) {
          t.k = Math.max(o[0], Math.min(o[1], z));
        }
        function k(z, P) {
          P = E(P), t.x += z[0] - P[0], t.y += z[1] - P[1];
        }
        function S(z, P, H, nt) {
          z.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, C(Math.pow(2, nt)), k(n = P, H), z = l.select(z), u > 0 && (z = z.transition().duration(u)), z.call(y.event);
        }
        function N() {
          m && m.domain(p.range().map(function(z) {
            return (z - t.x) / t.k;
          }).map(p.invert)), x && x.domain(_.range().map(function(z) {
            return (z - t.y) / t.k;
          }).map(_.invert));
        }
        function L(z) {
          a++ || z({
            type: "zoomstart"
          });
        }
        function B(z) {
          N(), z({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function D(z) {
          --a || (z({
            type: "zoomend"
          }), n = null);
        }
        function $() {
          var z = this, P = b.of(z, arguments), H = 0, nt = l.select(ft(z)).on(c, At).on(f, Gt), dt = w(l.mouse(z)), St = tr(z);
          Yr.call(z), L(P);
          function At() {
            H = 1, k(l.mouse(z), dt), B(P);
          }
          function Gt() {
            nt.on(c, null).on(f, null), St(H), D(P);
          }
        }
        function A() {
          var z = this, P = b.of(z, arguments), H = {}, nt = 0, dt, St = ".zoom-" + l.event.changedTouches[0].identifier, At = "touchmove" + St, Gt = "touchend" + St, Jt = [], Vt = l.select(z), ne = tr(z);
          re(), L(P), Vt.on(s, null).on(d, re);
          function Ut() {
            var me = l.touches(z);
            return dt = t.k, me.forEach(function(It) {
              It.identifier in H && (H[It.identifier] = w(It));
            }), me;
          }
          function re() {
            var me = l.event.target;
            l.select(me).on(At, un).on(Gt, mf), Jt.push(me);
            for (var It = l.event.changedTouches, ue = 0, Se = It.length; ue < Se; ++ue)
              H[It[ue].identifier] = null;
            var se = Ut(), Rn = Date.now();
            if (se.length === 1) {
              if (Rn - v < 500) {
                var sn = se[0];
                S(z, sn, H[sn.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), te();
              }
              v = Rn;
            } else if (se.length > 1) {
              var sn = se[0], Ue = se[1], Qr = sn[0] - Ue[0], Ju = sn[1] - Ue[1];
              nt = Qr * Qr + Ju * Ju;
            }
          }
          function un() {
            var me = l.touches(z), It, ue, Se, se;
            Yr.call(z);
            for (var Rn = 0, sn = me.length; Rn < sn; ++Rn, se = null)
              if (Se = me[Rn], se = H[Se.identifier]) {
                if (ue) break;
                It = Se, ue = se;
              }
            if (se) {
              var Ue = (Ue = Se[0] - It[0]) * Ue + (Ue = Se[1] - It[1]) * Ue, Qr = nt && Math.sqrt(Ue / nt);
              It = [(It[0] + Se[0]) / 2, (It[1] + Se[1]) / 2], ue = [(ue[0] + se[0]) / 2, (ue[1] + se[1]) / 2], C(Qr * dt);
            }
            v = null, k(It, ue), B(P);
          }
          function mf() {
            if (l.event.touches.length) {
              for (var me = l.event.changedTouches, It = 0, ue = me.length; It < ue; ++It)
                delete H[me[It].identifier];
              for (var Se in H)
                return void Ut();
            }
            l.selectAll(Jt).on(St, null), Vt.on(s, $).on(d, A), ne(), D(P);
          }
        }
        function R() {
          var z = b.of(this, arguments);
          h ? clearTimeout(h) : (Yr.call(this), e = w(n = r || l.mouse(this)), L(z)), h = setTimeout(function() {
            h = null, D(z);
          }, 50), te(), C(Math.pow(2, nr() * 2e-3) * t.k), k(n, e), B(z);
        }
        function q() {
          var z = l.mouse(this), P = Math.log(t.k) / Math.LN2;
          S(this, z, w(z), l.event.shiftKey ? Math.ceil(P) - 1 : Math.floor(P) + 1);
        }
        return l.rebind(y, b, "on");
      };
      var Oo = [0, 1 / 0], nr, di;
      l.color = Xe;
      function Xe() {
      }
      Xe.prototype.toString = function() {
        return this.rgb() + "";
      }, l.hsl = be;
      function be(t, e, n) {
        return this instanceof be ? (this.h = +t, this.s = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof be ? new be(t.h, t.s, t.l) : Wo("" + t, Xo, be) : new be(t, e, n);
      }
      var pi = be.prototype = new Xe();
      pi.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new be(this.h, this.s, this.l / t);
      }, pi.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new be(this.h, this.s, t * this.l);
      }, pi.rgb = function() {
        return gi(this.h, this.s, this.l);
      };
      function gi(t, e, n) {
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
      l.hcl = fe;
      function fe(t, e, n) {
        return this instanceof fe ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof fe ? new fe(t.h, t.c, t.l) : t instanceof he ? Vo(t.l, t.a, t.b) : Vo((t = Zo((t = l.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new fe(t, e, n);
      }
      var mi = fe.prototype = new Xe();
      mi.brighter = function(t) {
        return new fe(this.h, this.c, Math.min(100, this.l + rr * (arguments.length ? t : 1)));
      }, mi.darker = function(t) {
        return new fe(this.h, this.c, Math.max(0, this.l - rr * (arguments.length ? t : 1)));
      }, mi.rgb = function() {
        return vi(this.h, this.c, this.l).rgb();
      };
      function vi(t, e, n) {
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new he(n, Math.cos(t *= st) * e, Math.sin(t) * e);
      }
      l.lab = he;
      function he(t, e, n) {
        return this instanceof he ? (this.l = +t, this.a = +e, void (this.b = +n)) : arguments.length < 2 ? t instanceof he ? new he(t.l, t.a, t.b) : t instanceof fe ? vi(t.h, t.c, t.l) : Zo((t = ee(t)).r, t.g, t.b) : new he(t, e, n);
      }
      var rr = 18, Uo = 0.95047, jo = 1, Ho = 1.08883, _i = he.prototype = new Xe();
      _i.brighter = function(t) {
        return new he(Math.min(100, this.l + rr * (arguments.length ? t : 1)), this.a, this.b);
      }, _i.darker = function(t) {
        return new he(Math.max(0, this.l - rr * (arguments.length ? t : 1)), this.a, this.b);
      }, _i.rgb = function() {
        return Go(this.l, this.a, this.b);
      };
      function Go(t, e, n) {
        var r = (t + 16) / 116, i = r + e / 500, o = r - n / 200;
        return i = yi(i) * Uo, r = yi(r) * jo, o = yi(o) * Ho, new ee(bi(3.2404542 * i - 1.5371385 * r - 0.4985314 * o), bi(-0.969266 * i + 1.8760108 * r + 0.041556 * o), bi(0.0556434 * i - 0.2040259 * r + 1.0572252 * o));
      }
      function Vo(t, e, n) {
        return t > 0 ? new fe(Math.atan2(n, e) * Nt, Math.sqrt(e * e + n * n), t) : new fe(NaN, NaN, t);
      }
      function yi(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function wi(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function bi(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      l.rgb = ee;
      function ee(t, e, n) {
        return this instanceof ee ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~n)) : arguments.length < 2 ? t instanceof ee ? new ee(t.r, t.g, t.b) : Wo("" + t, ee, gi) : new ee(t, e, n);
      }
      function Yo(t) {
        return new ee(t >> 16, t >> 8 & 255, t & 255);
      }
      function ir(t) {
        return Yo(t) + "";
      }
      var or = ee.prototype = new Xe();
      or.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, n = this.g, r = this.b, i = 30;
        return !e && !n && !r ? new ee(i, i, i) : (e && e < i && (e = i), n && n < i && (n = i), r && r < i && (r = i), new ee(Math.min(255, e / t), Math.min(255, n / t), Math.min(255, r / t)));
      }, or.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new ee(t * this.r, t * this.g, t * this.b);
      }, or.hsl = function() {
        return Xo(this.r, this.g, this.b);
      }, or.toString = function() {
        return "#" + yn(this.r) + yn(this.g) + yn(this.b);
      };
      function yn(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function Wo(t, e, n) {
        var r = 0, i = 0, o = 0, u, a, s;
        if (u = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), u)
          switch (a = u[2].split(","), u[1]) {
            case "hsl":
              return n(parseFloat(a[0]), parseFloat(a[1]) / 100, parseFloat(a[2]) / 100);
            case "rgb":
              return e(Mi(a[0]), Mi(a[1]), Mi(a[2]));
          }
        return (s = ar.get(t)) ? e(s.r, s.g, s.b) : (t != null && t.charAt(0) === "#" && !isNaN(s = parseInt(t.slice(1), 16)) && (t.length === 4 ? (r = (s & 3840) >> 4, r = r >> 4 | r, i = s & 240, i = i >> 4 | i, o = s & 15, o = o << 4 | o) : t.length === 7 && (r = (s & 16711680) >> 16, i = (s & 65280) >> 8, o = s & 255)), e(r, i, o));
      }
      function Xo(t, e, n) {
        var r = Math.min(t /= 255, e /= 255, n /= 255), i = Math.max(t, e, n), o = i - r, u, a, s = (i + r) / 2;
        return o ? (a = s < 0.5 ? o / (i + r) : o / (2 - i - r), t == i ? u = (e - n) / o + (e < n ? 6 : 0) : e == i ? u = (n - t) / o + 2 : u = (t - e) / o + 4, u *= 60) : (u = NaN, a = s > 0 && s < 1 ? 0 : u), new be(u, a, s);
      }
      function Zo(t, e, n) {
        t = xi(t), e = xi(e), n = xi(n);
        var r = wi((0.4124564 * t + 0.3575761 * e + 0.1804375 * n) / Uo), i = wi((0.2126729 * t + 0.7151522 * e + 0.072175 * n) / jo), o = wi((0.0193339 * t + 0.119192 * e + 0.9503041 * n) / Ho);
        return he(116 * i - 16, 500 * (r - i), 200 * (i - o));
      }
      function xi(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function Mi(t) {
        var e = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(e * 2.55) : e;
      }
      var ar = l.map({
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
      ar.forEach(function(t, e) {
        ar.set(t, Yo(e));
      });
      function Et(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      l.functor = Et, l.xhr = Si(Tt);
      function Si(t) {
        return function(e, n, r) {
          return arguments.length === 2 && typeof n == "function" && (r = n, n = null), ur(e, n, t, r);
        };
      }
      function ur(t, e, n, r) {
        var i = {}, o = l.dispatch("beforesend", "progress", "load", "error"), u = {}, a = new XMLHttpRequest(), s = null;
        this.XDomainRequest && !("withCredentials" in a) && /^(http(s)?:)?\/\//.test(t) && (a = new XDomainRequest()), "onload" in a ? a.onload = a.onerror = c : a.onreadystatechange = function() {
          a.readyState > 3 && c();
        };
        function c() {
          var f = a.status, h;
          if (!f && zs(a) || f >= 200 && f < 300 || f === 304) {
            try {
              h = n.call(i, a);
            } catch (d) {
              o.error.call(i, d);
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
            return i.send.apply(i, [f].concat(T(arguments)));
          };
        }), i.send = function(f, h, d) {
          if (arguments.length === 2 && typeof h == "function" && (d = h, h = null), a.open(f, t, !0), e != null && !("accept" in u) && (u.accept = e + ",*/*"), a.setRequestHeader) for (var v in u) a.setRequestHeader(v, u[v]);
          return e != null && a.overrideMimeType && a.overrideMimeType(e), s != null && (a.responseType = s), d != null && i.on("error", d).on("load", function(b) {
            d(null, b);
          }), o.beforesend.call(i, a), a.send(h ?? null), i;
        }, i.abort = function() {
          return a.abort(), i;
        }, l.rebind(i, o, "on"), r == null ? i : i.get(As(r));
      }
      function As(t) {
        return t.length === 1 ? function(e, n) {
          t(e == null ? n : null);
        } : t;
      }
      function zs(t) {
        var e = t.responseType;
        return e && e !== "text" ? t.response : t.responseText;
      }
      l.dsv = function(t, e) {
        var n = new RegExp('["' + t + `
]`), r = t.charCodeAt(0);
        function i(c, f, h) {
          arguments.length < 3 && (h = f, f = null);
          var d = ur(c, e, f == null ? o : u(f), h);
          return d.row = function(v) {
            return arguments.length ? d.response((f = v) == null ? o : u(v)) : f;
          }, d;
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
          return i.parseRows(c, function(d, v) {
            if (h) return h(d, v - 1);
            var b = new Function("d", "return {" + d.map(function(p, m) {
              return JSON.stringify(p) + ": d[" + m + "]";
            }).join(",") + "}");
            h = f ? function(p, m) {
              return f(b(p), m);
            } : b;
          });
        }, i.parseRows = function(c, f) {
          var h = {}, d = {}, v = [], b = c.length, p = 0, m = 0, _, x;
          function y() {
            if (p >= b) return d;
            if (x) return x = !1, h;
            var E = p;
            if (c.charCodeAt(E) === 34) {
              for (var C = E; C++ < b; )
                if (c.charCodeAt(C) === 34) {
                  if (c.charCodeAt(C + 1) !== 34) break;
                  ++C;
                }
              p = C + 2;
              var k = c.charCodeAt(C + 1);
              return k === 13 ? (x = !0, c.charCodeAt(C + 2) === 10 && ++p) : k === 10 && (x = !0), c.slice(E + 1, C).replace(/""/g, '"');
            }
            for (; p < b; ) {
              var k = c.charCodeAt(p++), S = 1;
              if (k === 10) x = !0;
              else if (k === 13)
                x = !0, c.charCodeAt(p) === 10 && (++p, ++S);
              else if (k !== r) continue;
              return c.slice(E, p - S);
            }
            return c.slice(E);
          }
          for (; (_ = y()) !== d; ) {
            for (var w = []; _ !== h && _ !== d; )
              w.push(_), _ = y();
            f && (w = f(w, m++)) == null || v.push(w);
          }
          return v;
        }, i.format = function(c) {
          if (Array.isArray(c[0])) return i.formatRows(c);
          var f = new Le(), h = [];
          return c.forEach(function(d) {
            for (var v in d)
              f.has(v) || h.push(f.add(v));
          }), [h.map(s).join(t)].concat(c.map(function(d) {
            return h.map(function(v) {
              return s(d[v]);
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
      var sr, lr, cr, fr, Qo = this[ot(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      l.timer = function() {
        hr.apply(this, arguments);
      };
      function hr(t, e, n) {
        var r = arguments.length;
        r < 2 && (e = 0), r < 3 && (n = Date.now());
        var i = n + e, o = {
          c: t,
          t: i,
          n: null
        };
        return lr ? lr.n = o : sr = o, lr = o, cr || (fr = clearTimeout(fr), cr = 1, Qo(ki)), o;
      }
      function ki() {
        var t = Ko(), e = Jo() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(fr), fr = setTimeout(ki, e)), cr = 0) : (cr = 1, Qo(ki));
      }
      l.timer.flush = function() {
        Ko(), Jo();
      };
      function Ko() {
        for (var t = Date.now(), e = sr; e; )
          t >= e.t && e.c(t - e.t) && (e.c = null), e = e.n;
        return t;
      }
      function Jo() {
        for (var t, e = sr, n = 1 / 0; e; )
          e.c ? (e.t < n && (n = e.t), e = (t = e).n) : e = t ? t.n = e.n : sr = e.n;
        return lr = t, n;
      }
      function Ci(t, e) {
        return e - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      l.round = function(t, e) {
        return e ? Math.round(t * (e = Math.pow(10, e))) / e : Math.round(t);
      };
      var Ns = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Ts);
      l.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = l.round(t, Ci(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), Ns[8 + n / 3];
      };
      function Ts(t, e) {
        var n = Math.pow(10, V(8 - e) * 3);
        return {
          scale: e > 8 ? function(r) {
            return r / n;
          } : function(r) {
            return r * n;
          },
          symbol: t
        };
      }
      function Rs(t) {
        var e = t.decimal, n = t.thousands, r = t.grouping, i = t.currency, o = r && n ? function(u, a) {
          for (var s = u.length, c = [], f = 0, h = r[0], d = 0; s > 0 && h > 0 && (d + h + 1 > a && (h = Math.max(1, a - d)), c.push(u.substring(s -= h, s + h)), !((d += h + 1) > a)); )
            h = r[f = (f + 1) % r.length];
          return c.reverse().join(n);
        } : Tt;
        return function(u) {
          var a = ta.exec(u), s = a[1] || " ", c = a[2] || ">", f = a[3] || "-", h = a[4] || "", d = a[5], v = +a[6], b = a[7], p = a[8], m = a[9], _ = 1, x = "", y = "", w = !1, E = !0;
          switch (p && (p = +p.substring(1)), (d || s === "0" && c === "=") && (d = s = "0", c = "="), m) {
            case "n":
              b = !0, m = "g";
              break;
            case "%":
              _ = 100, y = "%", m = "f";
              break;
            case "p":
              _ = 100, y = "%", m = "r";
              break;
            case "b":
            case "o":
            case "x":
            case "X":
              h === "#" && (x = "0" + m.toLowerCase());
            case "c":
              E = !1;
            case "d":
              w = !0, p = 0;
              break;
            case "s":
              _ = -1, m = "r";
              break;
          }
          h === "$" && (x = i[0], y = i[1]), m == "r" && !p && (m = "g"), p != null && (m == "g" ? p = Math.max(1, Math.min(21, p)) : (m == "e" || m == "f") && (p = Math.max(0, Math.min(20, p)))), m = Ls.get(m) || Ps;
          var C = d && b;
          return function(k) {
            var S = y;
            if (w && k % 1) return "";
            var N = k < 0 || k === 0 && 1 / k < 0 ? (k = -k, "-") : f === "-" ? "" : f;
            if (_ < 0) {
              var L = l.formatPrefix(k, p);
              k = L.scale(k), S = L.symbol + y;
            } else
              k *= _;
            k = m(k, p);
            var B = k.lastIndexOf("."), D, $;
            if (B < 0) {
              var A = E ? k.lastIndexOf("e") : -1;
              A < 0 ? (D = k, $ = "") : (D = k.substring(0, A), $ = k.substring(A));
            } else
              D = k.substring(0, B), $ = e + k.substring(B + 1);
            !d && b && (D = o(D, 1 / 0));
            var R = x.length + D.length + $.length + (C ? 0 : N.length), q = R < v ? new Array(R = v - R + 1).join(s) : "";
            return C && (D = o(q + D, q.length ? v - $.length : 1 / 0)), N += x, k = D + $, (c === "<" ? N + k + q : c === ">" ? q + N + k : c === "^" ? q.substring(0, R >>= 1) + N + k + q.substring(R) : N + (C ? k : q + k)) + S;
          };
        };
      }
      var ta = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Ls = l.map({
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
          return (t = l.round(t, Ci(t, e))).toFixed(Math.max(0, Math.min(20, Ci(t * (1 + 1e-15), e))));
        }
      });
      function Ps(t) {
        return t + "";
      }
      var Y = l.time = {}, Ot = Date;
      function Ee() {
        this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
      }
      Ee.prototype = {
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
          Ae.setUTCDate.apply(this._, arguments);
        },
        setDay: function() {
          Ae.setUTCDay.apply(this._, arguments);
        },
        setFullYear: function() {
          Ae.setUTCFullYear.apply(this._, arguments);
        },
        setHours: function() {
          Ae.setUTCHours.apply(this._, arguments);
        },
        setMilliseconds: function() {
          Ae.setUTCMilliseconds.apply(this._, arguments);
        },
        setMinutes: function() {
          Ae.setUTCMinutes.apply(this._, arguments);
        },
        setMonth: function() {
          Ae.setUTCMonth.apply(this._, arguments);
        },
        setSeconds: function() {
          Ae.setUTCSeconds.apply(this._, arguments);
        },
        setTime: function() {
          Ae.setTime.apply(this._, arguments);
        }
      };
      var Ae = Date.prototype;
      function Ze(t, e, n) {
        function r(c) {
          var f = t(c), h = o(f, 1);
          return c - f < h - c ? f : h;
        }
        function i(c) {
          return e(c = t(new Ot(c - 1)), 1), c;
        }
        function o(c, f) {
          return e(c = new Ot(+c), f), c;
        }
        function u(c, f, h) {
          var d = i(c), v = [];
          if (h > 1)
            for (; d < f; )
              n(d) % h || v.push(/* @__PURE__ */ new Date(+d)), e(d, 1);
          else
            for (; d < f; ) v.push(/* @__PURE__ */ new Date(+d)), e(d, 1);
          return v;
        }
        function a(c, f, h) {
          try {
            Ot = Ee;
            var d = new Ee();
            return d._ = c, u(d, f, h);
          } finally {
            Ot = Date;
          }
        }
        t.floor = t, t.round = r, t.ceil = i, t.offset = o, t.range = u;
        var s = t.utc = dr(t);
        return s.floor = s, s.round = dr(r), s.ceil = dr(i), s.offset = dr(o), s.range = a, t;
      }
      function dr(t) {
        return function(e, n) {
          try {
            Ot = Ee;
            var r = new Ee();
            return r._ = e, t(r, n)._;
          } finally {
            Ot = Date;
          }
        };
      }
      Y.year = Ze(function(t) {
        return t = Y.day(t), t.setMonth(0, 1), t;
      }, function(t, e) {
        t.setFullYear(t.getFullYear() + e);
      }, function(t) {
        return t.getFullYear();
      }), Y.years = Y.year.range, Y.years.utc = Y.year.utc.range, Y.day = Ze(function(t) {
        var e = new Ot(2e3, 0);
        return e.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), e;
      }, function(t, e) {
        t.setDate(t.getDate() + e);
      }, function(t) {
        return t.getDate() - 1;
      }), Y.days = Y.day.range, Y.days.utc = Y.day.utc.range, Y.dayOfYear = function(t) {
        var e = Y.year(t);
        return Math.floor((t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, e) {
        e = 7 - e;
        var n = Y[t] = Ze(function(r) {
          return (r = Y.day(r)).setDate(r.getDate() - (r.getDay() + e) % 7), r;
        }, function(r, i) {
          r.setDate(r.getDate() + Math.floor(i) * 7);
        }, function(r) {
          var i = Y.year(r).getDay();
          return Math.floor((Y.dayOfYear(r) + (i + e) % 7) / 7) - (i !== e);
        });
        Y[t + "s"] = n.range, Y[t + "s"].utc = n.utc.range, Y[t + "OfYear"] = function(r) {
          var i = Y.year(r).getDay();
          return Math.floor((Y.dayOfYear(r) + (i + e) % 7) / 7);
        };
      }), Y.week = Y.sunday, Y.weeks = Y.sunday.range, Y.weeks.utc = Y.sunday.utc.range, Y.weekOfYear = Y.sundayOfYear;
      function qs(t) {
        var e = t.dateTime, n = t.date, r = t.time, i = t.periods, o = t.days, u = t.shortDays, a = t.months, s = t.shortMonths;
        function c(A) {
          var R = A.length;
          function q(z) {
            for (var P = [], H = -1, nt = 0, dt, St, At; ++H < R; )
              A.charCodeAt(H) === 37 && (P.push(A.slice(nt, H)), (St = ea[dt = A.charAt(++H)]) != null && (dt = A.charAt(++H)), (At = w[dt]) && (dt = At(z, St ?? (dt === "e" ? " " : "0"))), P.push(dt), nt = H + 1);
            return P.push(A.slice(nt, H)), P.join("");
          }
          return q.parse = function(z) {
            var P = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, H = f(P, A, z, 0);
            if (H != z.length) return null;
            "p" in P && (P.H = P.H % 12 + P.p * 12);
            var nt = P.Z != null && Ot !== Ee, dt = new (nt ? Ee : Ot)();
            return "j" in P ? dt.setFullYear(P.y, 0, P.j) : "W" in P || "U" in P ? ("w" in P || (P.w = "W" in P ? 1 : 0), dt.setFullYear(P.y, 0, 1), dt.setFullYear(P.y, 0, "W" in P ? (P.w + 6) % 7 + P.W * 7 - (dt.getDay() + 5) % 7 : P.w + P.U * 7 - (dt.getDay() + 6) % 7)) : dt.setFullYear(P.y, P.m, P.d), dt.setHours(P.H + (P.Z / 100 | 0), P.M + P.Z % 100, P.S, P.L), nt ? dt._ : dt;
          }, q.toString = function() {
            return A;
          }, q;
        }
        function f(A, R, q, z) {
          for (var P, H, nt, dt = 0, St = R.length, At = q.length; dt < St; ) {
            if (z >= At) return -1;
            if (P = R.charCodeAt(dt++), P === 37) {
              if (nt = R.charAt(dt++), H = E[nt in ea ? R.charAt(dt++) : nt], !H || (z = H(A, q, z)) < 0) return -1;
            } else if (P != q.charCodeAt(z++))
              return -1;
          }
          return z;
        }
        c.utc = function(A) {
          var R = c(A);
          function q(z) {
            try {
              Ot = Ee;
              var P = new Ot();
              return P._ = z, R(P);
            } finally {
              Ot = Date;
            }
          }
          return q.parse = function(z) {
            try {
              Ot = Ee;
              var P = R.parse(z);
              return P && P._;
            } finally {
              Ot = Date;
            }
          }, q.toString = R.toString, q;
        }, c.multi = c.utc.multi = Zs;
        var h = l.map(), d = pr(o), v = gr(o), b = pr(u), p = gr(u), m = pr(a), _ = gr(a), x = pr(s), y = gr(s);
        i.forEach(function(A, R) {
          h.set(A.toLowerCase(), R);
        });
        var w = {
          a: function(A) {
            return u[A.getDay()];
          },
          A: function(A) {
            return o[A.getDay()];
          },
          b: function(A) {
            return s[A.getMonth()];
          },
          B: function(A) {
            return a[A.getMonth()];
          },
          c: c(e),
          d: function(A, R) {
            return Kt(A.getDate(), R, 2);
          },
          e: function(A, R) {
            return Kt(A.getDate(), R, 2);
          },
          H: function(A, R) {
            return Kt(A.getHours(), R, 2);
          },
          I: function(A, R) {
            return Kt(A.getHours() % 12 || 12, R, 2);
          },
          j: function(A, R) {
            return Kt(1 + Y.dayOfYear(A), R, 3);
          },
          L: function(A, R) {
            return Kt(A.getMilliseconds(), R, 3);
          },
          m: function(A, R) {
            return Kt(A.getMonth() + 1, R, 2);
          },
          M: function(A, R) {
            return Kt(A.getMinutes(), R, 2);
          },
          p: function(A) {
            return i[+(A.getHours() >= 12)];
          },
          S: function(A, R) {
            return Kt(A.getSeconds(), R, 2);
          },
          U: function(A, R) {
            return Kt(Y.sundayOfYear(A), R, 2);
          },
          w: function(A) {
            return A.getDay();
          },
          W: function(A, R) {
            return Kt(Y.mondayOfYear(A), R, 2);
          },
          x: c(n),
          X: c(r),
          y: function(A, R) {
            return Kt(A.getFullYear() % 100, R, 2);
          },
          Y: function(A, R) {
            return Kt(A.getFullYear() % 1e4, R, 4);
          },
          Z: Ws,
          "%": function() {
            return "%";
          }
        }, E = {
          a: C,
          A: k,
          b: S,
          B: N,
          c: L,
          d: ra,
          e: ra,
          H: ia,
          I: ia,
          j: Hs,
          L: Ys,
          m: js,
          M: Gs,
          p: $,
          S: Vs,
          U: $s,
          w: Ds,
          W: Fs,
          x: B,
          X: D,
          y: Bs,
          Y: Is,
          Z: Os,
          "%": Xs
        };
        function C(A, R, q) {
          b.lastIndex = 0;
          var z = b.exec(R.slice(q));
          return z ? (A.w = p.get(z[0].toLowerCase()), q + z[0].length) : -1;
        }
        function k(A, R, q) {
          d.lastIndex = 0;
          var z = d.exec(R.slice(q));
          return z ? (A.w = v.get(z[0].toLowerCase()), q + z[0].length) : -1;
        }
        function S(A, R, q) {
          x.lastIndex = 0;
          var z = x.exec(R.slice(q));
          return z ? (A.m = y.get(z[0].toLowerCase()), q + z[0].length) : -1;
        }
        function N(A, R, q) {
          m.lastIndex = 0;
          var z = m.exec(R.slice(q));
          return z ? (A.m = _.get(z[0].toLowerCase()), q + z[0].length) : -1;
        }
        function L(A, R, q) {
          return f(A, w.c.toString(), R, q);
        }
        function B(A, R, q) {
          return f(A, w.x.toString(), R, q);
        }
        function D(A, R, q) {
          return f(A, w.X.toString(), R, q);
        }
        function $(A, R, q) {
          var z = h.get(R.slice(q, q += 2).toLowerCase());
          return z == null ? -1 : (A.p = z, q);
        }
        return c;
      }
      var ea = {
        "-": "",
        _: " ",
        0: "0"
      }, Pt = /^\s*\d+/, na = /^%/;
      function Kt(t, e, n) {
        var r = t < 0 ? "-" : "", i = (r ? -t : t) + "", o = i.length;
        return r + (o < n ? new Array(n - o + 1).join(e) + i : i);
      }
      function pr(t) {
        return new RegExp("^(?:" + t.map(l.requote).join("|") + ")", "i");
      }
      function gr(t) {
        for (var e = new _t(), n = -1, r = t.length; ++n < r; ) e.set(t[n].toLowerCase(), n);
        return e;
      }
      function Ds(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 1));
        return r ? (t.w = +r[0], n + r[0].length) : -1;
      }
      function $s(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n));
        return r ? (t.U = +r[0], n + r[0].length) : -1;
      }
      function Fs(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n));
        return r ? (t.W = +r[0], n + r[0].length) : -1;
      }
      function Is(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 4));
        return r ? (t.y = +r[0], n + r[0].length) : -1;
      }
      function Bs(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.y = Us(+r[0]), n + r[0].length) : -1;
      }
      function Os(t, e, n) {
        return /^[+-]\d{4}$/.test(e = e.slice(n, n + 5)) ? (t.Z = -e, n + 5) : -1;
      }
      function Us(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function js(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.m = r[0] - 1, n + r[0].length) : -1;
      }
      function ra(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.d = +r[0], n + r[0].length) : -1;
      }
      function Hs(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 3));
        return r ? (t.j = +r[0], n + r[0].length) : -1;
      }
      function ia(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.H = +r[0], n + r[0].length) : -1;
      }
      function Gs(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.M = +r[0], n + r[0].length) : -1;
      }
      function Vs(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.S = +r[0], n + r[0].length) : -1;
      }
      function Ys(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 3));
        return r ? (t.L = +r[0], n + r[0].length) : -1;
      }
      function Ws(t) {
        var e = t.getTimezoneOffset(), n = e > 0 ? "-" : "+", r = V(e) / 60 | 0, i = V(e) % 60;
        return n + Kt(r, "0", 2) + Kt(i, "0", 2);
      }
      function Xs(t, e, n) {
        na.lastIndex = 0;
        var r = na.exec(e.slice(n, n + 1));
        return r ? n + r[0].length : -1;
      }
      function Zs(t) {
        for (var e = t.length, n = -1; ++n < e; ) t[n][0] = this(t[n][0]);
        return function(r) {
          for (var i = 0, o = t[i]; !o[1](r); ) o = t[++i];
          return o[0](r);
        };
      }
      l.locale = function(t) {
        return {
          numberFormat: Rs(t),
          timeFormat: qs(t)
        };
      };
      var oa = l.locale({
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
      l.format = oa.numberFormat, l.geo = {};
      function Ei() {
      }
      Ei.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          aa(t, this.t, mr), aa(mr.s, this.s, this), this.s ? this.t += mr.t : this.s = mr.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var mr = new Ei();
      function aa(t, e, n) {
        var r = n.s = t + e, i = r - t, o = r - i;
        n.t = t - o + (e - i);
      }
      l.geo.stream = function(t, e) {
        t && ua.hasOwnProperty(t.type) ? ua[t.type](t, e) : vr(t, e);
      };
      function vr(t, e) {
        t && sa.hasOwnProperty(t.type) && sa[t.type](t, e);
      }
      var ua = {
        Feature: function(t, e) {
          vr(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var n = t.features, r = -1, i = n.length; ++r < i; ) vr(n[r].geometry, e);
        }
      }, sa = {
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
          Ai(t.coordinates, e, 0);
        },
        MultiLineString: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) Ai(n[r], e, 0);
        },
        Polygon: function(t, e) {
          la(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) la(n[r], e);
        },
        GeometryCollection: function(t, e) {
          for (var n = t.geometries, r = -1, i = n.length; ++r < i; ) vr(n[r], e);
        }
      };
      function Ai(t, e, n) {
        var r = -1, i = t.length - n, o;
        for (e.lineStart(); ++r < i; ) o = t[r], e.point(o[0], o[1], o[2]);
        e.lineEnd();
      }
      function la(t, e) {
        var n = -1, r = t.length;
        for (e.polygonStart(); ++n < r; ) Ai(t[n], e, 1);
        e.polygonEnd();
      }
      l.geo.area = function(t) {
        return _r = 0, l.geo.stream(t, oe), _r;
      };
      var _r, Qe = new Ei(), oe = {
        sphere: function() {
          _r += 4 * ht;
        },
        point: at,
        lineStart: at,
        lineEnd: at,
        polygonStart: function() {
          Qe.reset(), oe.lineStart = Qs;
        },
        polygonEnd: function() {
          var t = 2 * Qe;
          _r += t < 0 ? 4 * ht + t : t, oe.lineStart = oe.lineEnd = oe.point = at;
        }
      };
      function Qs() {
        var t, e, n, r, i;
        oe.point = function(u, a) {
          oe.point = o, n = (t = u) * st, r = Math.cos(a = (e = a) * st / 2 + ht / 4), i = Math.sin(a);
        };
        function o(u, a) {
          u *= st, a = a * st / 2 + ht / 4;
          var s = u - n, c = s >= 0 ? 1 : -1, f = c * s, h = Math.cos(a), d = Math.sin(a), v = i * d, b = r * h + v * Math.cos(f), p = v * c * Math.sin(f);
          Qe.add(Math.atan2(p, b)), n = u, r = h, i = d;
        }
        oe.lineEnd = function() {
          o(t, e);
        };
      }
      function Ke(t) {
        var e = t[0], n = t[1], r = Math.cos(n);
        return [r * Math.cos(e), r * Math.sin(e), Math.sin(n)];
      }
      function yr(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
      }
      function wn(t, e) {
        return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
      }
      function zi(t, e) {
        t[0] += e[0], t[1] += e[1], t[2] += e[2];
      }
      function wr(t, e) {
        return [t[0] * e, t[1] * e, t[2] * e];
      }
      function br(t) {
        var e = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= e, t[1] /= e, t[2] /= e;
      }
      function xr(t) {
        return [Math.atan2(t[1], t[0]), qe(t[2])];
      }
      function Mr(t, e) {
        return V(t[0] - e[0]) < U && V(t[1] - e[1]) < U;
      }
      l.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, n, r, i, o, u, a, s, c, f, h = {
          point: d,
          lineStart: b,
          lineEnd: p,
          polygonStart: function() {
            h.point = m, h.lineStart = _, h.lineEnd = x, s = 0, oe.polygonStart();
          },
          polygonEnd: function() {
            oe.polygonEnd(), h.point = d, h.lineStart = b, h.lineEnd = p, Qe < 0 ? (t = -(n = 180), e = -(r = 90)) : s > U ? r = 90 : s < -U && (e = -90), f[0] = t, f[1] = n;
          }
        };
        function d(C, k) {
          c.push(f = [t = C, n = C]), k < e && (e = k), k > r && (r = k);
        }
        function v(C, k) {
          var S = Ke([C * st, k * st]);
          if (a) {
            var N = wn(a, S), L = [N[1], -N[0], 0], B = wn(L, N);
            br(B), B = xr(B);
            var D = C - i, $ = D > 0 ? 1 : -1, A = B[0] * Nt * $, R = V(D) > 180;
            if (R ^ ($ * i < A && A < $ * C)) {
              var q = B[1] * Nt;
              q > r && (r = q);
            } else if (A = (A + 360) % 360 - 180, R ^ ($ * i < A && A < $ * C)) {
              var q = -B[1] * Nt;
              q < e && (e = q);
            } else
              k < e && (e = k), k > r && (r = k);
            R ? C < i ? y(t, C) > y(t, n) && (n = C) : y(C, n) > y(t, n) && (t = C) : n >= t ? (C < t && (t = C), C > n && (n = C)) : C > i ? y(t, C) > y(t, n) && (n = C) : y(C, n) > y(t, n) && (t = C);
          } else
            d(C, k);
          a = S, i = C;
        }
        function b() {
          h.point = v;
        }
        function p() {
          f[0] = t, f[1] = n, h.point = d, a = null;
        }
        function m(C, k) {
          if (a) {
            var S = C - i;
            s += V(S) > 180 ? S + (S > 0 ? 360 : -360) : S;
          } else o = C, u = k;
          oe.point(C, k), v(C, k);
        }
        function _() {
          oe.lineStart();
        }
        function x() {
          m(o, u), oe.lineEnd(), V(s) > U && (t = -(n = 180)), f[0] = t, f[1] = n, a = null;
        }
        function y(C, k) {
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
            for (var S = 1, N = c[0], L, B = [N]; S < k; ++S)
              L = c[S], E(L[0], N) || E(L[1], N) ? (y(N[0], L[1]) > y(N[0], N[1]) && (N[1] = L[1]), y(L[0], N[1]) > y(N[0], N[1]) && (N[0] = L[0])) : B.push(N = L);
            for (var D = -1 / 0, $, k = B.length - 1, S = 0, N = B[k], L; S <= k; N = L, ++S)
              L = B[S], ($ = y(N[1], L[0])) > D && (D = $, t = L[0], n = N[1]);
          }
          return c = f = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, r]];
        };
      })(), l.geo.centroid = function(t) {
        $n = Sr = Je = tn = ze = De = $e = xe = bn = xn = Fe = 0, l.geo.stream(t, de);
        var e = bn, n = xn, r = Fe, i = e * e + n * n + r * r;
        return i < er && (e = De, n = $e, r = xe, Sr < U && (e = Je, n = tn, r = ze), i = e * e + n * n + r * r, i < er) ? [NaN, NaN] : [Math.atan2(n, e) * Nt, qe(r / Math.sqrt(i)) * Nt];
      };
      var $n, Sr, Je, tn, ze, De, $e, xe, bn, xn, Fe, de = {
        sphere: at,
        point: Ni,
        lineStart: ca,
        lineEnd: fa,
        polygonStart: function() {
          de.lineStart = Ks;
        },
        polygonEnd: function() {
          de.lineStart = ca;
        }
      };
      function Ni(t, e) {
        t *= st;
        var n = Math.cos(e *= st);
        Fn(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function Fn(t, e, n) {
        ++$n, Je += (t - Je) / $n, tn += (e - tn) / $n, ze += (n - ze) / $n;
      }
      function ca() {
        var t, e, n;
        de.point = function(i, o) {
          i *= st;
          var u = Math.cos(o *= st);
          t = u * Math.cos(i), e = u * Math.sin(i), n = Math.sin(o), de.point = r, Fn(t, e, n);
        };
        function r(i, o) {
          i *= st;
          var u = Math.cos(o *= st), a = u * Math.cos(i), s = u * Math.sin(i), c = Math.sin(o), f = Math.atan2(Math.sqrt((f = e * c - n * s) * f + (f = n * a - t * c) * f + (f = t * s - e * a) * f), t * a + e * s + n * c);
          Sr += f, De += f * (t + (t = a)), $e += f * (e + (e = s)), xe += f * (n + (n = c)), Fn(t, e, n);
        }
      }
      function fa() {
        de.point = Ni;
      }
      function Ks() {
        var t, e, n, r, i;
        de.point = function(u, a) {
          t = u, e = a, de.point = o, u *= st;
          var s = Math.cos(a *= st);
          n = s * Math.cos(u), r = s * Math.sin(u), i = Math.sin(a), Fn(n, r, i);
        }, de.lineEnd = function() {
          o(t, e), de.lineEnd = fa, de.point = Ni;
        };
        function o(u, a) {
          u *= st;
          var s = Math.cos(a *= st), c = s * Math.cos(u), f = s * Math.sin(u), h = Math.sin(a), d = r * h - i * f, v = i * c - n * h, b = n * f - r * c, p = Math.sqrt(d * d + v * v + b * b), m = n * c + r * f + i * h, _ = p && -$o(m) / p, x = Math.atan2(p, m);
          bn += _ * d, xn += _ * v, Fe += _ * b, Sr += x, De += x * (n + (n = c)), $e += x * (r + (r = f)), xe += x * (i + (i = h)), Fn(n, r, i);
        }
      }
      function ha(t, e) {
        function n(r, i) {
          return r = t(r, i), e(r[0], r[1]);
        }
        return t.invert && e.invert && (n.invert = function(r, i) {
          return r = e.invert(r, i), r && t.invert(r[0], r[1]);
        }), n;
      }
      function In() {
        return !0;
      }
      function da(t, e, n, r, i) {
        var o = [], u = [];
        if (t.forEach(function(p) {
          if (!((m = p.length - 1) <= 0)) {
            var m, _ = p[0], x = p[m];
            if (Mr(_, x)) {
              i.lineStart();
              for (var y = 0; y < m; ++y) i.point((_ = p[y])[0], _[1]);
              i.lineEnd();
              return;
            }
            var w = new kr(_, p, null, !0), E = new kr(_, null, w, !1);
            w.o = E, o.push(w), u.push(E), w = new kr(x, p, null, !1), E = new kr(x, null, w, !0), w.o = E, o.push(w), u.push(E);
          }
        }), u.sort(e), pa(o), pa(u), !!o.length) {
          for (var a = 0, s = n, c = u.length; a < c; ++a)
            u[a].e = s = !s;
          for (var f = o[0], h, d; ; ) {
            for (var v = f, b = !0; v.v; ) if ((v = v.n) === f) return;
            h = v.z, i.lineStart();
            do {
              if (v.v = v.o.v = !0, v.e) {
                if (b)
                  for (var a = 0, c = h.length; a < c; ++a) i.point((d = h[a])[0], d[1]);
                else
                  r(v.x, v.n.x, 1, i);
                v = v.n;
              } else {
                if (b) {
                  h = v.p.z;
                  for (var a = h.length - 1; a >= 0; --a) i.point((d = h[a])[0], d[1]);
                } else
                  r(v.x, v.p.x, -1, i);
                v = v.p;
              }
              v = v.o, h = v.z, b = !b;
            } while (!v.v);
            i.lineEnd();
          }
        }
      }
      function pa(t) {
        if (e = t.length) {
          for (var e, n = 0, r = t[0], i; ++n < e; )
            r.n = i = t[n], i.p = r, r = i;
          r.n = i = t[0], i.p = r;
        }
      }
      function kr(t, e, n, r) {
        this.x = t, this.z = e, this.o = n, this.e = r, this.v = !1, this.n = this.p = null;
      }
      function ga(t, e, n, r) {
        return function(i, o) {
          var u = e(o), a = i.invert(r[0], r[1]), s = {
            point: c,
            lineStart: h,
            lineEnd: d,
            polygonStart: function() {
              s.point = y, s.lineStart = w, s.lineEnd = E, v = [], _ = [];
            },
            polygonEnd: function() {
              s.point = c, s.lineStart = h, s.lineEnd = d, v = l.merge(v);
              var C = il(a, _);
              v.length ? (m || (o.polygonStart(), m = !0), da(v, tl, C, n, o)) : C && (m || (o.polygonStart(), m = !0), o.lineStart(), n(null, null, 1, o), o.lineEnd()), m && (o.polygonEnd(), m = !1), v = _ = null;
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
          function d() {
            s.point = c, u.lineEnd();
          }
          var v, b = ma(), p = e(b), m = !1, _, x;
          function y(C, k) {
            x.push([C, k]);
            var S = i(C, k);
            p.point(S[0], S[1]);
          }
          function w() {
            p.lineStart(), x = [];
          }
          function E() {
            y(x[0][0], x[0][1]), p.lineEnd();
            var C = p.clean(), k = b.buffer(), S, N = k.length;
            if (x.pop(), _.push(x), x = null, !!N) {
              if (C & 1) {
                S = k[0];
                var N = S.length - 1, L = -1, B;
                if (N > 0) {
                  for (m || (o.polygonStart(), m = !0), o.lineStart(); ++L < N; ) o.point((B = S[L])[0], B[1]);
                  o.lineEnd();
                }
                return;
              }
              N > 1 && C & 2 && k.push(k.pop().concat(k.shift())), v.push(k.filter(Js));
            }
          }
          return s;
        };
      }
      function Js(t) {
        return t.length > 1;
      }
      function ma() {
        var t = [], e;
        return {
          lineStart: function() {
            t.push(e = []);
          },
          point: function(n, r) {
            e.push([n, r]);
          },
          lineEnd: at,
          buffer: function() {
            var n = t;
            return t = [], e = null, n;
          },
          rejoin: function() {
            t.length > 1 && t.push(t.pop().concat(t.shift()));
          }
        };
      }
      function tl(t, e) {
        return ((t = t.x)[0] < 0 ? t[1] - Lt - U : Lt - t[1]) - ((e = e.x)[0] < 0 ? e[1] - Lt - U : Lt - e[1]);
      }
      var va = ga(In, el, rl, [-ht, -ht / 2]);
      function el(t) {
        var e = NaN, n = NaN, r = NaN, i;
        return {
          lineStart: function() {
            t.lineStart(), i = 1;
          },
          point: function(o, u) {
            var a = o > 0 ? ht : -ht, s = V(o - e);
            V(s - ht) < U ? (t.point(e, n = (n + u) / 2 > 0 ? Lt : -Lt), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), t.point(o, n), i = 0) : r !== a && s >= ht && (V(e - r) < U && (e -= r * U), V(o - a) < U && (o -= a * U), n = nl(e, n, o, u), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), i = 0), t.point(e = o, n = u), r = a;
          },
          lineEnd: function() {
            t.lineEnd(), e = n = NaN;
          },
          clean: function() {
            return 2 - i;
          }
        };
      }
      function nl(t, e, n, r) {
        var i, o, u = Math.sin(t - n);
        return V(u) > U ? Math.atan((Math.sin(e) * (o = Math.cos(r)) * Math.sin(n) - Math.sin(r) * (i = Math.cos(e)) * Math.sin(t)) / (i * o * u)) : (e + r) / 2;
      }
      function rl(t, e, n, r) {
        var i;
        if (t == null)
          i = n * Lt, r.point(-ht, i), r.point(0, i), r.point(ht, i), r.point(ht, 0), r.point(ht, -i), r.point(0, -i), r.point(-ht, -i), r.point(-ht, 0), r.point(-ht, i);
        else if (V(t[0] - e[0]) > U) {
          var o = t[0] < e[0] ? ht : -ht;
          i = n * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
        } else
          r.point(e[0], e[1]);
      }
      function il(t, e) {
        var n = t[0], r = t[1], i = [Math.sin(n), -Math.cos(n), 0], o = 0, u = 0;
        Qe.reset();
        for (var a = 0, s = e.length; a < s; ++a) {
          var c = e[a], f = c.length;
          if (f)
            for (var h = c[0], d = h[0], v = h[1] / 2 + ht / 4, b = Math.sin(v), p = Math.cos(v), m = 1; ; ) {
              m === f && (m = 0), t = c[m];
              var _ = t[0], x = t[1] / 2 + ht / 4, y = Math.sin(x), w = Math.cos(x), E = _ - d, C = E >= 0 ? 1 : -1, k = C * E, S = k > ht, N = b * y;
              if (Qe.add(Math.atan2(N * C * Math.sin(k), p * w + N * Math.cos(k))), o += S ? E + C * ie : E, S ^ d >= n ^ _ >= n) {
                var L = wn(Ke(h), Ke(t));
                br(L);
                var B = wn(i, L);
                br(B);
                var D = (S ^ E >= 0 ? -1 : 1) * qe(B[2]);
                (r > D || r === D && (L[0] || L[1])) && (u += S ^ E >= 0 ? 1 : -1);
              }
              if (!m++) break;
              d = _, b = y, p = w, h = t;
            }
        }
        return (o < -U || o < U && Qe < -U) ^ u & 1;
      }
      function ol(t) {
        var e = Math.cos(t), n = e > 0, r = V(e) > U, i = Di(t, 6 * st);
        return ga(o, u, i, n ? [0, -t] : [-ht, t - ht]);
        function o(c, f) {
          return Math.cos(c) * Math.cos(f) > e;
        }
        function u(c) {
          var f, h, d, v, b;
          return {
            lineStart: function() {
              v = d = !1, b = 1;
            },
            point: function(p, m) {
              var _ = [p, m], x, y = o(p, m), w = n ? y ? 0 : s(p, m) : y ? s(p + (p < 0 ? ht : -ht), m) : 0;
              if (!f && (v = d = y) && c.lineStart(), y !== d && (x = a(f, _), (Mr(f, x) || Mr(_, x)) && (_[0] += U, _[1] += U, y = o(_[0], _[1]))), y !== d)
                b = 0, y ? (c.lineStart(), x = a(_, f), c.point(x[0], x[1])) : (x = a(f, _), c.point(x[0], x[1]), c.lineEnd()), f = x;
              else if (r && f && n ^ y) {
                var E;
                !(w & h) && (E = a(_, f, !0)) && (b = 0, n ? (c.lineStart(), c.point(E[0][0], E[0][1]), c.point(E[1][0], E[1][1]), c.lineEnd()) : (c.point(E[1][0], E[1][1]), c.lineEnd(), c.lineStart(), c.point(E[0][0], E[0][1])));
              }
              y && (!f || !Mr(f, _)) && c.point(_[0], _[1]), f = _, d = y, h = w;
            },
            lineEnd: function() {
              d && c.lineEnd(), f = null;
            },
            clean: function() {
              return b | (v && d) << 1;
            }
          };
        }
        function a(c, f, h) {
          var d = Ke(c), v = Ke(f), b = [1, 0, 0], p = wn(d, v), m = yr(p, p), _ = p[0], x = m - _ * _;
          if (!x) return !h && c;
          var y = e * m / x, w = -e * _ / x, E = wn(b, p), C = wr(b, y), k = wr(p, w);
          zi(C, k);
          var S = E, N = yr(C, S), L = yr(S, S), B = N * N - L * (yr(C, C) - 1);
          if (!(B < 0)) {
            var D = Math.sqrt(B), $ = wr(S, (-N - D) / L);
            if (zi($, C), $ = xr($), !h) return $;
            var A = c[0], R = f[0], q = c[1], z = f[1], P;
            R < A && (P = A, A = R, R = P);
            var H = R - A, nt = V(H - ht) < U, dt = nt || H < U;
            if (!nt && z < q && (P = q, q = z, z = P), dt ? nt ? q + z > 0 ^ $[1] < (V($[0] - A) < U ? q : z) : q <= $[1] && $[1] <= z : H > ht ^ (A <= $[0] && $[0] <= R)) {
              var St = wr(S, (-N + D) / L);
              return zi(St, C), [$, xr(St)];
            }
          }
        }
        function s(c, f) {
          var h = n ? t : ht - t, d = 0;
          return c < -h ? d |= 1 : c > h && (d |= 2), f < -h ? d |= 4 : f > h && (d |= 8), d;
        }
      }
      function _a(t, e, n, r) {
        return function(i) {
          var o = i.a, u = i.b, a = o.x, s = o.y, c = u.x, f = u.y, h = 0, d = 1, v = c - a, b = f - s, p;
          if (p = t - a, !(!v && p > 0)) {
            if (p /= v, v < 0) {
              if (p < h) return;
              p < d && (d = p);
            } else if (v > 0) {
              if (p > d) return;
              p > h && (h = p);
            }
            if (p = n - a, !(!v && p < 0)) {
              if (p /= v, v < 0) {
                if (p > d) return;
                p > h && (h = p);
              } else if (v > 0) {
                if (p < h) return;
                p < d && (d = p);
              }
              if (p = e - s, !(!b && p > 0)) {
                if (p /= b, b < 0) {
                  if (p < h) return;
                  p < d && (d = p);
                } else if (b > 0) {
                  if (p > d) return;
                  p > h && (h = p);
                }
                if (p = r - s, !(!b && p < 0)) {
                  if (p /= b, b < 0) {
                    if (p > d) return;
                    p > h && (h = p);
                  } else if (b > 0) {
                    if (p < h) return;
                    p < d && (d = p);
                  }
                  return h > 0 && (i.a = {
                    x: a + h * v,
                    y: s + h * b
                  }), d < 1 && (i.b = {
                    x: a + d * v,
                    y: s + d * b
                  }), i;
                }
              }
            }
          }
        };
      }
      var Cr = 1e9;
      l.geo.clipExtent = function() {
        var t, e, n, r, i, o, u = {
          stream: function(a) {
            return i && (i.valid = !1), i = o(a), i.valid = !0, i;
          },
          extent: function(a) {
            return arguments.length ? (o = ya(t = +a[0][0], e = +a[0][1], n = +a[1][0], r = +a[1][1]), i && (i.valid = !1, i = null), u) : [[t, e], [n, r]];
          }
        };
        return u.extent([[0, 0], [960, 500]]);
      };
      function ya(t, e, n, r) {
        return function(a) {
          var s = a, c = ma(), f = _a(t, e, n, r), h, d, v, b = {
            point: x,
            lineStart: B,
            lineEnd: D,
            polygonStart: function() {
              a = c, h = [], d = [], L = !0;
            },
            polygonEnd: function() {
              a = s, h = l.merge(h);
              var A = p([t, r]), R = L && A, q = h.length;
              (R || q) && (a.polygonStart(), R && (a.lineStart(), m(null, null, 1, a), a.lineEnd()), q && da(h, o, A, m, a), a.polygonEnd()), h = d = v = null;
            }
          };
          function p(A) {
            for (var R = 0, q = d.length, z = A[1], P = 0; P < q; ++P)
              for (var H = 1, nt = d[P], dt = nt.length, St = nt[0], At; H < dt; ++H)
                At = nt[H], St[1] <= z ? At[1] > z && fi(St, At, A) > 0 && ++R : At[1] <= z && fi(St, At, A) < 0 && --R, St = At;
            return R !== 0;
          }
          function m(A, R, q, z) {
            var P = 0, H = 0;
            if (A == null || (P = i(A, q)) !== (H = i(R, q)) || u(A, R) < 0 ^ q > 0)
              do
                z.point(P === 0 || P === 3 ? t : n, P > 1 ? r : e);
              while ((P = (P + q + 4) % 4) !== H);
            else
              z.point(R[0], R[1]);
          }
          function _(A, R) {
            return t <= A && A <= n && e <= R && R <= r;
          }
          function x(A, R) {
            _(A, R) && a.point(A, R);
          }
          var y, w, E, C, k, S, N, L;
          function B() {
            b.point = $, d && d.push(v = []), N = !0, S = !1, C = k = NaN;
          }
          function D() {
            h && ($(y, w), E && S && c.rejoin(), h.push(c.buffer())), b.point = x, S && a.lineEnd();
          }
          function $(A, R) {
            A = Math.max(-Cr, Math.min(Cr, A)), R = Math.max(-Cr, Math.min(Cr, R));
            var q = _(A, R);
            if (d && v.push([A, R]), N)
              y = A, w = R, E = q, N = !1, q && (a.lineStart(), a.point(A, R));
            else if (q && S) a.point(A, R);
            else {
              var z = {
                a: {
                  x: C,
                  y: k
                },
                b: {
                  x: A,
                  y: R
                }
              };
              f(z) ? (S || (a.lineStart(), a.point(z.a.x, z.a.y)), a.point(z.b.x, z.b.y), q || a.lineEnd(), L = !1) : q && (a.lineStart(), a.point(A, R), L = !1);
            }
            C = A, k = R, S = q;
          }
          return b;
        };
        function i(a, s) {
          return V(a[0] - t) < U ? s > 0 ? 0 : 3 : V(a[0] - n) < U ? s > 0 ? 2 : 1 : V(a[1] - e) < U ? s > 0 ? 1 : 0 : s > 0 ? 3 : 2;
        }
        function o(a, s) {
          return u(a.x, s.x);
        }
        function u(a, s) {
          var c = i(a, 1), f = i(s, 1);
          return c !== f ? c - f : c === 0 ? s[1] - a[1] : c === 1 ? a[0] - s[0] : c === 2 ? a[1] - s[1] : s[0] - a[0];
        }
      }
      function Ti(t) {
        var e = 0, n = ht / 3, r = Pi(t), i = r(e, n);
        return i.parallels = function(o) {
          return arguments.length ? r(e = o[0] * ht / 180, n = o[1] * ht / 180) : [e / ht * 180, n / ht * 180];
        }, i;
      }
      function wa(t, e) {
        var n = Math.sin(t), r = (n + Math.sin(e)) / 2, i = 1 + n * (2 * r - n), o = Math.sqrt(i) / r;
        function u(a, s) {
          var c = Math.sqrt(i - 2 * r * Math.sin(s)) / r;
          return [c * Math.sin(a *= r), o - c * Math.cos(a)];
        }
        return u.invert = function(a, s) {
          var c = o - s;
          return [Math.atan2(a, c) / r, qe((i - (a * a + c * c) * r * r) / (2 * r))];
        }, u;
      }
      (l.geo.conicEqualArea = function() {
        return Ti(wa);
      }).raw = wa, l.geo.albers = function() {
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
          var f = t.scale(), h = t.translate(), d = (c[0] - h[0]) / f, v = (c[1] - h[1]) / f;
          return (v >= 0.12 && v < 0.234 && d >= -0.425 && d < -0.214 ? e : v >= 0.166 && v < 0.234 && d >= -0.214 && d < -0.115 ? n : t).invert(c);
        }, s.stream = function(c) {
          var f = t.stream(c), h = e.stream(c), d = n.stream(c);
          return {
            point: function(v, b) {
              f.point(v, b), h.point(v, b), d.point(v, b);
            },
            sphere: function() {
              f.sphere(), h.sphere(), d.sphere();
            },
            lineStart: function() {
              f.lineStart(), h.lineStart(), d.lineStart();
            },
            lineEnd: function() {
              f.lineEnd(), h.lineEnd(), d.lineEnd();
            },
            polygonStart: function() {
              f.polygonStart(), h.polygonStart(), d.polygonStart();
            },
            polygonEnd: function() {
              f.polygonEnd(), h.polygonEnd(), d.polygonEnd();
            }
          };
        }, s.precision = function(c) {
          return arguments.length ? (t.precision(c), e.precision(c), n.precision(c), s) : t.precision();
        }, s.scale = function(c) {
          return arguments.length ? (t.scale(c), e.scale(c * 0.35), n.scale(c), s.translate(t.translate())) : t.scale();
        }, s.translate = function(c) {
          if (!arguments.length) return t.translate();
          var f = t.scale(), h = +c[0], d = +c[1];
          return o = t.translate(c).clipExtent([[h - 0.455 * f, d - 0.238 * f], [h + 0.455 * f, d + 0.238 * f]]).stream(i).point, u = e.translate([h - 0.307 * f, d + 0.201 * f]).clipExtent([[h - 0.425 * f + U, d + 0.12 * f + U], [h - 0.214 * f - U, d + 0.234 * f - U]]).stream(i).point, a = n.translate([h - 0.205 * f, d + 0.212 * f]).clipExtent([[h - 0.214 * f + U, d + 0.166 * f + U], [h - 0.115 * f - U, d + 0.234 * f - U]]).stream(i).point, s;
        }, s.scale(1070);
      };
      var Ri, Li, Ie = {
        point: at,
        lineStart: at,
        lineEnd: at,
        polygonStart: function() {
          Li = 0, Ie.lineStart = al;
        },
        polygonEnd: function() {
          Ie.lineStart = Ie.lineEnd = Ie.point = at, Ri += V(Li / 2);
        }
      };
      function al() {
        var t, e, n, r;
        Ie.point = function(o, u) {
          Ie.point = i, t = n = o, e = r = u;
        };
        function i(o, u) {
          Li += r * o - n * u, n = o, r = u;
        }
        Ie.lineEnd = function() {
          i(t, e);
        };
      }
      var Er, Ar, zr, Nr, ul = {
        point: sl,
        lineStart: at,
        lineEnd: at,
        polygonStart: at,
        polygonEnd: at
      };
      function sl(t, e) {
        t < Er && (Er = t), t > zr && (zr = t), e < Ar && (Ar = e), e > Nr && (Nr = e);
      }
      function ll() {
        var t = ba(4.5), e = [], n = {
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
            return t = ba(s), n;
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
      function ba(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var pe = {
        point: en,
        lineStart: xa,
        lineEnd: Ma,
        polygonStart: function() {
          pe.lineStart = cl;
        },
        polygonEnd: function() {
          pe.point = en, pe.lineStart = xa, pe.lineEnd = Ma;
        }
      };
      function en(t, e) {
        Je += t, tn += e, ++ze;
      }
      function xa() {
        var t, e;
        pe.point = function(r, i) {
          pe.point = n, en(t = r, e = i);
        };
        function n(r, i) {
          var o = r - t, u = i - e, a = Math.sqrt(o * o + u * u);
          De += a * (t + r) / 2, $e += a * (e + i) / 2, xe += a, en(t = r, e = i);
        }
      }
      function Ma() {
        pe.point = en;
      }
      function cl() {
        var t, e, n, r;
        pe.point = function(o, u) {
          pe.point = i, en(t = n = o, e = r = u);
        };
        function i(o, u) {
          var a = o - n, s = u - r, c = Math.sqrt(a * a + s * s);
          De += c * (n + o) / 2, $e += c * (r + u) / 2, xe += c, c = r * o - n * u, bn += c * (n + o), xn += c * (r + u), Fe += c * 3, en(n = o, r = u);
        }
        pe.lineEnd = function() {
          i(t, e);
        };
      }
      function fl(t) {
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
          result: at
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
      function Sa(t) {
        var e = 0.5, n = Math.cos(30 * st), r = 16;
        function i(s) {
          return (r ? u : o)(s);
        }
        function o(s) {
          return Ca(s, function(c, f) {
            c = t(c, f), s.point(c[0], c[1]);
          });
        }
        function u(s) {
          var c, f, h, d, v, b, p, m, _, x, y, w, E = {
            point: C,
            lineStart: k,
            lineEnd: N,
            polygonStart: function() {
              s.polygonStart(), E.lineStart = L;
            },
            polygonEnd: function() {
              s.polygonEnd(), E.lineStart = k;
            }
          };
          function C($, A) {
            $ = t($, A), s.point($[0], $[1]);
          }
          function k() {
            m = NaN, E.point = S, s.lineStart();
          }
          function S($, A) {
            var R = Ke([$, A]), q = t($, A);
            a(m, _, p, x, y, w, m = q[0], _ = q[1], p = $, x = R[0], y = R[1], w = R[2], r, s), s.point(m, _);
          }
          function N() {
            E.point = C, s.lineEnd();
          }
          function L() {
            k(), E.point = B, E.lineEnd = D;
          }
          function B($, A) {
            S(c = $, A), f = m, h = _, d = x, v = y, b = w, E.point = S;
          }
          function D() {
            a(m, _, p, x, y, w, f, h, c, d, v, b, r, s), E.lineEnd = N, N();
          }
          return E;
        }
        function a(s, c, f, h, d, v, b, p, m, _, x, y, w, E) {
          var C = b - s, k = p - c, S = C * C + k * k;
          if (S > 4 * e && w--) {
            var N = h + _, L = d + x, B = v + y, D = Math.sqrt(N * N + L * L + B * B), $ = Math.asin(B /= D), A = V(V(B) - 1) < U || V(f - m) < U ? (f + m) / 2 : Math.atan2(L, N), R = t(A, $), q = R[0], z = R[1], P = q - s, H = z - c, nt = k * P - C * H;
            (nt * nt / S > e || V((C * P + k * H) / S - 0.5) > 0.3 || h * _ + d * x + v * y < n) && (a(s, c, f, h, d, v, q, z, A, N /= D, L /= D, B, w, E), E.point(q, z), a(q, z, A, N, L, B, b, p, m, _, x, y, w, E));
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
          return Ri = 0, l.geo.stream(s, r(Ie)), Ri;
        }, u.centroid = function(s) {
          return Je = tn = ze = De = $e = xe = bn = xn = Fe = 0, l.geo.stream(s, r(pe)), Fe ? [bn / Fe, xn / Fe] : xe ? [De / xe, $e / xe] : ze ? [Je / ze, tn / ze] : [NaN, NaN];
        }, u.bounds = function(s) {
          return zr = Nr = -(Er = Ar = 1 / 0), l.geo.stream(s, r(ul)), [[Er, Ar], [zr, Nr]];
        }, u.projection = function(s) {
          return arguments.length ? (r = (e = s) ? s.stream || hl(s) : Tt, a()) : e;
        }, u.context = function(s) {
          return arguments.length ? (i = (n = s) == null ? new ll() : new fl(s), typeof t != "function" && i.pointRadius(t), a()) : n;
        }, u.pointRadius = function(s) {
          return arguments.length ? (t = typeof s == "function" ? s : (i.pointRadius(+s), +s), u) : t;
        };
        function a() {
          return o = null, u;
        }
        return u.projection(l.geo.albersUsa()).context(null);
      };
      function hl(t) {
        var e = Sa(function(n, r) {
          return t([n * Nt, r * Nt]);
        });
        return function(n) {
          return Ea(e(n));
        };
      }
      l.geo.transform = function(t) {
        return {
          stream: function(e) {
            var n = new ka(e);
            for (var r in t) n[r] = t[r];
            return n;
          }
        };
      };
      function ka(t) {
        this.stream = t;
      }
      ka.prototype = {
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
      function Ca(t, e) {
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
      l.geo.projection = Be, l.geo.projectionMutator = Pi;
      function Be(t) {
        return Pi(function() {
          return t;
        })();
      }
      function Pi(t) {
        var e, n, r, i = Sa(function(S, N) {
          return S = e(S, N), [S[0] * o + v, b - S[1] * o];
        }), o = 150, u = 480, a = 250, s = 0, c = 0, f = 0, h = 0, d = 0, v, b, p = va, m = Tt, _ = null, x = null, y;
        function w(S) {
          return S = r(S[0] * st, S[1] * st), [S[0] * o + v, b - S[1] * o];
        }
        function E(S) {
          return S = r.invert((S[0] - v) / o, (b - S[1]) / o), S && [S[0] * Nt, S[1] * Nt];
        }
        w.stream = function(S) {
          return y && (y.valid = !1), y = Ea(p(n, i(m(S)))), y.valid = !0, y;
        }, w.clipAngle = function(S) {
          return arguments.length ? (p = S == null ? (_ = S, va) : ol((_ = +S) * st), k()) : _;
        }, w.clipExtent = function(S) {
          return arguments.length ? (x = S, m = S ? ya(S[0][0], S[0][1], S[1][0], S[1][1]) : Tt, k()) : x;
        }, w.scale = function(S) {
          return arguments.length ? (o = +S, C()) : o;
        }, w.translate = function(S) {
          return arguments.length ? (u = +S[0], a = +S[1], C()) : [u, a];
        }, w.center = function(S) {
          return arguments.length ? (s = S[0] % 360 * st, c = S[1] % 360 * st, C()) : [s * Nt, c * Nt];
        }, w.rotate = function(S) {
          return arguments.length ? (f = S[0] % 360 * st, h = S[1] % 360 * st, d = S.length > 2 ? S[2] % 360 * st : 0, C()) : [f * Nt, h * Nt, d * Nt];
        }, l.rebind(w, i, "precision");
        function C() {
          r = ha(n = qi(f, h, d), e);
          var S = e(s, c);
          return v = u - S[0] * o, b = a + S[1] * o, k();
        }
        function k() {
          return y && (y.valid = !1, y = null), w;
        }
        return function() {
          return e = t.apply(this, arguments), w.invert = e.invert && E, C();
        };
      }
      function Ea(t) {
        return Ca(t, function(e, n) {
          t.point(e * st, n * st);
        });
      }
      function Bn(t, e) {
        return [t, e];
      }
      (l.geo.equirectangular = function() {
        return Be(Bn);
      }).raw = Bn.invert = Bn, l.geo.rotation = function(t) {
        t = qi(t[0] % 360 * st, t[1] * st, t.length > 2 ? t[2] * st : 0);
        function e(n) {
          return n = t(n[0] * st, n[1] * st), n[0] *= Nt, n[1] *= Nt, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * st, n[1] * st), n[0] *= Nt, n[1] *= Nt, n;
        }, e;
      };
      function Aa(t, e) {
        return [t > ht ? t - ie : t < -ht ? t + ie : t, e];
      }
      Aa.invert = Bn;
      function qi(t, e, n) {
        return t ? e || n ? ha(Na(t), Ta(e, n)) : Na(t) : e || n ? Ta(e, n) : Aa;
      }
      function za(t) {
        return function(e, n) {
          return e += t, [e > ht ? e - ie : e < -ht ? e + ie : e, n];
        };
      }
      function Na(t) {
        var e = za(t);
        return e.invert = za(-t), e;
      }
      function Ta(t, e) {
        var n = Math.cos(t), r = Math.sin(t), i = Math.cos(e), o = Math.sin(e);
        function u(a, s) {
          var c = Math.cos(s), f = Math.cos(a) * c, h = Math.sin(a) * c, d = Math.sin(s), v = d * n + f * r;
          return [Math.atan2(h * i - v * o, f * n - d * r), qe(v * i + h * o)];
        }
        return u.invert = function(a, s) {
          var c = Math.cos(s), f = Math.cos(a) * c, h = Math.sin(a) * c, d = Math.sin(s), v = d * i - h * o;
          return [Math.atan2(h * i + d * o, f * n + v * r), qe(v * n - f * r)];
        }, u;
      }
      l.geo.circle = function() {
        var t = [0, 0], e, n = 6, r;
        function i() {
          var o = typeof t == "function" ? t.apply(this, arguments) : t, u = qi(-o[0] * st, -o[1] * st, 0).invert, a = [];
          return r(null, null, 1, {
            point: function(s, c) {
              a.push(s = u(s, c)), s[0] *= Nt, s[1] *= Nt;
            }
          }), {
            type: "Polygon",
            coordinates: [a]
          };
        }
        return i.origin = function(o) {
          return arguments.length ? (t = o, i) : t;
        }, i.angle = function(o) {
          return arguments.length ? (r = Di((e = +o) * st, n * st), i) : e;
        }, i.precision = function(o) {
          return arguments.length ? (r = Di(e * st, (n = +o) * st), i) : n;
        }, i.angle(90);
      };
      function Di(t, e) {
        var n = Math.cos(t), r = Math.sin(t);
        return function(i, o, u, a) {
          var s = u * e;
          i != null ? (i = Ra(n, i), o = Ra(n, o), (u > 0 ? i < o : i > o) && (i += u * ie)) : (i = t + u * ie, o = t - 0.5 * s);
          for (var c, f = i; u > 0 ? f > o : f < o; f -= s)
            a.point((c = xr([n, -r * Math.cos(f), -r * Math.sin(f)]))[0], c[1]);
        };
      }
      function Ra(t, e) {
        var n = Ke(e);
        n[0] -= t, br(n);
        var r = $o(-n[1]);
        return ((-n[2] < 0 ? -r : r) + 2 * Math.PI - U) % (2 * Math.PI);
      }
      l.geo.distance = function(t, e) {
        var n = (e[0] - t[0]) * st, r = t[1] * st, i = e[1] * st, o = Math.sin(n), u = Math.cos(n), a = Math.sin(r), s = Math.cos(r), c = Math.sin(i), f = Math.cos(i), h;
        return Math.atan2(Math.sqrt((h = f * o) * h + (h = s * c - a * f * u) * h), a * c + s * f * u);
      }, l.geo.graticule = function() {
        var t, e, n, r, i, o, u, a, s = 10, c = s, f = 90, h = 360, d, v, b, p, m = 2.5;
        function _() {
          return {
            type: "MultiLineString",
            coordinates: x()
          };
        }
        function x() {
          return l.range(Math.ceil(r / f) * f, n, f).map(b).concat(l.range(Math.ceil(a / h) * h, u, h).map(p)).concat(l.range(Math.ceil(e / s) * s, t, s).filter(function(y) {
            return V(y % f) > U;
          }).map(d)).concat(l.range(Math.ceil(o / c) * c, i, c).filter(function(y) {
            return V(y % h) > U;
          }).map(v));
        }
        return _.lines = function() {
          return x().map(function(y) {
            return {
              type: "LineString",
              coordinates: y
            };
          });
        }, _.outline = function() {
          return {
            type: "Polygon",
            coordinates: [b(r).concat(p(u).slice(1), b(n).reverse().slice(1), p(a).reverse().slice(1))]
          };
        }, _.extent = function(y) {
          return arguments.length ? _.majorExtent(y).minorExtent(y) : _.minorExtent();
        }, _.majorExtent = function(y) {
          return arguments.length ? (r = +y[0][0], n = +y[1][0], a = +y[0][1], u = +y[1][1], r > n && (y = r, r = n, n = y), a > u && (y = a, a = u, u = y), _.precision(m)) : [[r, a], [n, u]];
        }, _.minorExtent = function(y) {
          return arguments.length ? (e = +y[0][0], t = +y[1][0], o = +y[0][1], i = +y[1][1], e > t && (y = e, e = t, t = y), o > i && (y = o, o = i, i = y), _.precision(m)) : [[e, o], [t, i]];
        }, _.step = function(y) {
          return arguments.length ? _.majorStep(y).minorStep(y) : _.minorStep();
        }, _.majorStep = function(y) {
          return arguments.length ? (f = +y[0], h = +y[1], _) : [f, h];
        }, _.minorStep = function(y) {
          return arguments.length ? (s = +y[0], c = +y[1], _) : [s, c];
        }, _.precision = function(y) {
          return arguments.length ? (m = +y, d = La(o, i, 90), v = Pa(e, t, m), b = La(a, u, 90), p = Pa(r, n, m), _) : m;
        }, _.majorExtent([[-180, -90 + U], [180, 90 - U]]).minorExtent([[-180, -80 - U], [180, 80 + U]]);
      };
      function La(t, e, n) {
        var r = l.range(t, e - U, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [i, o];
          });
        };
      }
      function Pa(t, e, n) {
        var r = l.range(t, e - U, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [o, i];
          });
        };
      }
      function $i(t) {
        return t.source;
      }
      function Fi(t) {
        return t.target;
      }
      l.geo.greatArc = function() {
        var t = $i, e, n = Fi, r;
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
        return dl(t[0] * st, t[1] * st, e[0] * st, e[1] * st);
      };
      function dl(t, e, n, r) {
        var i = Math.cos(e), o = Math.sin(e), u = Math.cos(r), a = Math.sin(r), s = i * Math.cos(t), c = i * Math.sin(t), f = u * Math.cos(n), h = u * Math.sin(n), d = 2 * Math.asin(Math.sqrt(Io(r - e) + i * u * Io(n - t))), v = 1 / Math.sin(d), b = d ? function(p) {
          var m = Math.sin(p *= d) * v, _ = Math.sin(d - p) * v, x = _ * s + m * f, y = _ * c + m * h, w = _ * o + m * a;
          return [Math.atan2(y, x) * Nt, Math.atan2(w, Math.sqrt(x * x + y * y)) * Nt];
        } : function() {
          return [t * Nt, e * Nt];
        };
        return b.distance = d, b;
      }
      l.geo.length = function(t) {
        return Ii = 0, l.geo.stream(t, Mn), Ii;
      };
      var Ii, Mn = {
        sphere: at,
        point: at,
        lineStart: pl,
        lineEnd: at,
        polygonStart: at,
        polygonEnd: at
      };
      function pl() {
        var t, e, n;
        Mn.point = function(i, o) {
          t = i * st, e = Math.sin(o *= st), n = Math.cos(o), Mn.point = r;
        }, Mn.lineEnd = function() {
          Mn.point = Mn.lineEnd = at;
        };
        function r(i, o) {
          var u = Math.sin(o *= st), a = Math.cos(o), s = V((i *= st) - t), c = Math.cos(s);
          Ii += Math.atan2(Math.sqrt((s = a * Math.sin(s)) * s + (s = n * u - e * a * c) * s), e * u + n * a * c), t = i, e = u, n = a;
        }
      }
      function On(t, e) {
        function n(r, i) {
          var o = Math.cos(r), u = Math.cos(i), a = t(o * u);
          return [a * u * Math.sin(r), a * Math.sin(i)];
        }
        return n.invert = function(r, i) {
          var o = Math.sqrt(r * r + i * i), u = e(o), a = Math.sin(u), s = Math.cos(u);
          return [Math.atan2(r * a, o * s), Math.asin(o && i * a / o)];
        }, n;
      }
      var qa = On(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (l.geo.azimuthalEqualArea = function() {
        return Be(qa);
      }).raw = qa;
      var Da = On(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, Tt);
      (l.geo.azimuthalEquidistant = function() {
        return Be(Da);
      }).raw = Da;
      function $a(t, e) {
        var n = Math.cos(t), r = function(a) {
          return Math.tan(ht / 4 + a / 2);
        }, i = t === e ? Math.sin(t) : Math.log(n / Math.cos(e)) / Math.log(r(e) / r(t)), o = n * Math.pow(r(t), i) / i;
        if (!i) return Tr;
        function u(a, s) {
          o > 0 ? s < -Lt + U && (s = -Lt + U) : s > Lt - U && (s = Lt - U);
          var c = o / Math.pow(r(s), i);
          return [c * Math.sin(i * a), o - c * Math.cos(i * a)];
        }
        return u.invert = function(a, s) {
          var c = o - s, f = Do(i) * Math.sqrt(a * a + c * c);
          return [Math.atan2(a, c) / i, 2 * Math.atan(Math.pow(o / f, 1 / i)) - Lt];
        }, u;
      }
      (l.geo.conicConformal = function() {
        return Ti($a);
      }).raw = $a;
      function Fa(t, e) {
        var n = Math.cos(t), r = t === e ? Math.sin(t) : (n - Math.cos(e)) / (e - t), i = n / r + t;
        if (V(r) < U) return Bn;
        function o(u, a) {
          var s = i - a;
          return [s * Math.sin(r * u), i - s * Math.cos(r * u)];
        }
        return o.invert = function(u, a) {
          var s = i - a;
          return [Math.atan2(u, s) / r, i - Do(r) * Math.sqrt(u * u + s * s)];
        }, o;
      }
      (l.geo.conicEquidistant = function() {
        return Ti(Fa);
      }).raw = Fa;
      var Ia = On(function(t) {
        return 1 / t;
      }, Math.atan);
      (l.geo.gnomonic = function() {
        return Be(Ia);
      }).raw = Ia;
      function Tr(t, e) {
        return [t, Math.log(Math.tan(ht / 4 + e / 2))];
      }
      Tr.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - Lt];
      };
      function Ba(t) {
        var e = Be(t), n = e.scale, r = e.translate, i = e.clipExtent, o;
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
              var s = ht * n(), c = r();
              i([[c[0] - s, c[1] - s], [c[0] + s, c[1] + s]]);
            }
          } else o && (a = null);
          return a;
        }, e.clipExtent(null);
      }
      (l.geo.mercator = function() {
        return Ba(Tr);
      }).raw = Tr;
      var Oa = On(function() {
        return 1;
      }, Math.asin);
      (l.geo.orthographic = function() {
        return Be(Oa);
      }).raw = Oa;
      var Ua = On(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (l.geo.stereographic = function() {
        return Be(Ua);
      }).raw = Ua;
      function Bi(t, e) {
        return [Math.log(Math.tan(ht / 4 + e / 2)), -t];
      }
      Bi.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - Lt];
      }, (l.geo.transverseMercator = function() {
        var t = Ba(Bi), e = t.center, n = t.rotate;
        return t.center = function(r) {
          return r ? e([-r[1], r[0]]) : (r = e(), [r[1], -r[0]]);
        }, t.rotate = function(r) {
          return r ? n([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = n(), [r[0], r[1], r[2] - 90]);
        }, n([0, 0, 90]);
      }).raw = Bi, l.geom = {};
      function Sn(t) {
        return t[0];
      }
      function Un(t) {
        return t[1];
      }
      l.geom.hull = function(t) {
        var e = Sn, n = Un;
        if (arguments.length) return r(t);
        function r(i) {
          if (i.length < 3) return [];
          var o = Et(e), u = Et(n), a, s = i.length, c = [], f = [];
          for (a = 0; a < s; a++)
            c.push([+o.call(this, i[a], a), +u.call(this, i[a], a), a]);
          for (c.sort(gl), a = 0; a < s; a++) f.push([c[a][0], -c[a][1]]);
          var h = ja(c), d = ja(f), v = d[0] === h[0], b = d[d.length - 1] === h[h.length - 1], p = [];
          for (a = h.length - 1; a >= 0; --a) p.push(i[c[h[a]][2]]);
          for (a = +v; a < d.length - b; ++a) p.push(i[c[d[a]][2]]);
          return p;
        }
        return r.x = function(i) {
          return arguments.length ? (e = i, r) : e;
        }, r.y = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r;
      };
      function ja(t) {
        for (var e = t.length, n = [0, 1], r = 2, i = 2; i < e; i++) {
          for (; r > 1 && fi(t[n[r - 2]], t[n[r - 1]], t[i]) <= 0; ) --r;
          n[r++] = i;
        }
        return n.slice(0, r);
      }
      function gl(t, e) {
        return t[0] - e[0] || t[1] - e[1];
      }
      l.geom.polygon = function(t) {
        return gn(t, Rr), t;
      };
      var Rr = l.geom.polygon.prototype = [];
      Rr.area = function() {
        for (var t = -1, e = this.length, n, r = this[e - 1], i = 0; ++t < e; )
          n = r, r = this[t], i += n[1] * r[0] - n[0] * r[1];
        return i * 0.5;
      }, Rr.centroid = function(t) {
        var e = -1, n = this.length, r = 0, i = 0, o, u = this[n - 1], a;
        for (arguments.length || (t = -1 / (6 * this.area())); ++e < n; )
          o = u, u = this[e], a = o[0] * u[1] - u[0] * o[1], r += (o[0] + u[0]) * a, i += (o[1] + u[1]) * a;
        return [r * t, i * t];
      }, Rr.clip = function(t) {
        for (var e, n = Ha(t), r = -1, i = this.length - Ha(this), o, u, a = this[i - 1], s, c, f; ++r < i; ) {
          for (e = t.slice(), t.length = 0, s = this[r], c = e[(u = e.length - n) - 1], o = -1; ++o < u; )
            f = e[o], Oi(f, a, s) ? (Oi(c, a, s) || t.push(Ui(c, f, a, s)), t.push(f)) : Oi(c, a, s) && t.push(Ui(c, f, a, s)), c = f;
          n && t.push(t[0]), a = s;
        }
        return t;
      };
      function Oi(t, e, n) {
        return (n[0] - e[0]) * (t[1] - e[1]) < (n[1] - e[1]) * (t[0] - e[0]);
      }
      function Ui(t, e, n, r) {
        var i = t[0], o = n[0], u = e[0] - i, a = r[0] - o, s = t[1], c = n[1], f = e[1] - s, h = r[1] - c, d = (a * (s - c) - h * (i - o)) / (h * u - a * f);
        return [i + d * u, s + d * f];
      }
      function Ha(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var kn, nn, Cn, Ga = [], ji, jn, Va = [];
      function ml() {
        qr(this), this.edge = this.site = this.circle = null;
      }
      function Ya(t) {
        var e = Ga.pop() || new ml();
        return e.site = t, e;
      }
      function Hi(t) {
        An(t), Cn.remove(t), Ga.push(t), qr(t);
      }
      function vl(t) {
        var e = t.circle, n = e.x, r = e.cy, i = {
          x: n,
          y: r
        }, o = t.P, u = t.N, a = [t];
        Hi(t);
        for (var s = o; s.circle && V(n - s.circle.x) < U && V(r - s.circle.cy) < U; )
          o = s.P, a.unshift(s), Hi(s), s = o;
        a.unshift(s), An(s);
        for (var c = u; c.circle && V(n - c.circle.x) < U && V(r - c.circle.cy) < U; )
          u = c.N, a.push(c), Hi(c), c = u;
        a.push(c), An(c);
        var f = a.length, h;
        for (h = 1; h < f; ++h)
          c = a[h], s = a[h - 1], Lr(c.edge, s.site, c.site, i);
        s = a[0], c = a[f - 1], c.edge = Hn(s.site, c.site, null, i), En(s), En(c);
      }
      function _l(t) {
        for (var e = t.x, n = t.y, r, i, o, u, a = Cn._; a; )
          if (o = Wa(a, n) - e, o > U) a = a.L;
          else if (u = e - yl(a, n), u > U) {
            if (!a.R) {
              r = a;
              break;
            }
            a = a.R;
          } else {
            o > -U ? (r = a.P, i = a) : u > -U ? (r = a, i = a.N) : r = i = a;
            break;
          }
        var s = Ya(t);
        if (Cn.insert(r, s), !(!r && !i)) {
          if (r === i) {
            An(r), i = Ya(r.site), Cn.insert(s, i), s.edge = i.edge = Hn(r.site, s.site), En(r), En(i);
            return;
          }
          if (!i) {
            s.edge = Hn(r.site, s.site);
            return;
          }
          An(r), An(i);
          var c = r.site, f = c.x, h = c.y, d = t.x - f, v = t.y - h, b = i.site, p = b.x - f, m = b.y - h, _ = 2 * (d * m - v * p), x = d * d + v * v, y = p * p + m * m, w = {
            x: (m * x - v * y) / _ + f,
            y: (d * y - p * x) / _ + h
          };
          Lr(i.edge, c, b, w), s.edge = Hn(c, t, null, w), i.edge = Hn(t, b, null, w), En(r), En(i);
        }
      }
      function Wa(t, e) {
        var n = t.site, r = n.x, i = n.y, o = i - e;
        if (!o) return r;
        var u = t.P;
        if (!u) return -1 / 0;
        n = u.site;
        var a = n.x, s = n.y, c = s - e;
        if (!c) return a;
        var f = a - r, h = 1 / o - 1 / c, d = f / c;
        return h ? (-d + Math.sqrt(d * d - 2 * h * (f * f / (-2 * c) - s + c / 2 + i - o / 2))) / h + r : (r + a) / 2;
      }
      function yl(t, e) {
        var n = t.N;
        if (n) return Wa(n, e);
        var r = t.site;
        return r.y === e ? r.x : 1 / 0;
      }
      function Xa(t) {
        this.site = t, this.edges = [];
      }
      Xa.prototype.prepare = function() {
        for (var t = this.edges, e = t.length, n; e--; )
          n = t[e].edge, (!n.b || !n.a) && t.splice(e, 1);
        return t.sort(Za), t.length;
      };
      function wl(t) {
        for (var e = t[0][0], n = t[1][0], r = t[0][1], i = t[1][1], o, u, a, s, c = nn, f = c.length, h, d, v, b, p, m; f--; )
          if (h = c[f], !(!h || !h.prepare()))
            for (v = h.edges, b = v.length, d = 0; d < b; )
              m = v[d].end(), a = m.x, s = m.y, p = v[++d % b].start(), o = p.x, u = p.y, (V(a - o) > U || V(s - u) > U) && (v.splice(d, 0, new Pr(Sl(h.site, m, V(a - e) < U && i - s > U ? {
                x: e,
                y: V(o - e) < U ? u : i
              } : V(s - i) < U && n - a > U ? {
                x: V(u - i) < U ? o : n,
                y: i
              } : V(a - n) < U && s - r > U ? {
                x: n,
                y: V(o - n) < U ? u : r
              } : V(s - r) < U && a - e > U ? {
                x: V(u - r) < U ? o : e,
                y: r
              } : null), h.site, null)), ++b);
      }
      function Za(t, e) {
        return e.angle - t.angle;
      }
      function bl() {
        qr(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function En(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var r = e.site, i = t.site, o = n.site;
          if (r !== o) {
            var u = i.x, a = i.y, s = r.x - u, c = r.y - a, f = o.x - u, m = o.y - a, h = 2 * (s * m - c * f);
            if (!(h >= -er)) {
              var d = s * s + c * c, v = f * f + m * m, b = (m * d - c * v) / h, p = (s * v - f * d) / h, m = p + a, _ = Va.pop() || new bl();
              _.arc = t, _.site = i, _.x = b + u, _.y = m + Math.sqrt(b * b + p * p), _.cy = m, t.circle = _;
              for (var x = null, y = jn._; y; )
                if (_.y < y.y || _.y === y.y && _.x <= y.x)
                  if (y.L) y = y.L;
                  else {
                    x = y.P;
                    break;
                  }
                else if (y.R) y = y.R;
                else {
                  x = y;
                  break;
                }
              jn.insert(x, _), x || (ji = _);
            }
          }
        }
      }
      function An(t) {
        var e = t.circle;
        e && (e.P || (ji = e.N), jn.remove(e), Va.push(e), qr(e), t.circle = null);
      }
      function xl(t) {
        for (var e = kn, n = _a(t[0][0], t[0][1], t[1][0], t[1][1]), r = e.length, i; r--; )
          i = e[r], (!Ml(i, t) || !n(i) || V(i.a.x - i.b.x) < U && V(i.a.y - i.b.y) < U) && (i.a = i.b = null, e.splice(r, 1));
      }
      function Ml(t, e) {
        var n = t.b;
        if (n) return !0;
        var r = t.a, i = e[0][0], o = e[1][0], u = e[0][1], a = e[1][1], s = t.l, c = t.r, f = s.x, h = s.y, d = c.x, v = c.y, b = (f + d) / 2, p = (h + v) / 2, m, _;
        if (v === h) {
          if (b < i || b >= o) return;
          if (f > d) {
            if (!r) r = {
              x: b,
              y: u
            };
            else if (r.y >= a) return;
            n = {
              x: b,
              y: a
            };
          } else {
            if (!r) r = {
              x: b,
              y: a
            };
            else if (r.y < u) return;
            n = {
              x: b,
              y: u
            };
          }
        } else if (m = (f - d) / (v - h), _ = p - m * b, m < -1 || m > 1)
          if (f > d) {
            if (!r) r = {
              x: (u - _) / m,
              y: u
            };
            else if (r.y >= a) return;
            n = {
              x: (a - _) / m,
              y: a
            };
          } else {
            if (!r) r = {
              x: (a - _) / m,
              y: a
            };
            else if (r.y < u) return;
            n = {
              x: (u - _) / m,
              y: u
            };
          }
        else if (h < v) {
          if (!r) r = {
            x: i,
            y: m * i + _
          };
          else if (r.x >= o) return;
          n = {
            x: o,
            y: m * o + _
          };
        } else {
          if (!r) r = {
            x: o,
            y: m * o + _
          };
          else if (r.x < i) return;
          n = {
            x: i,
            y: m * i + _
          };
        }
        return t.a = r, t.b = n, !0;
      }
      function Qa(t, e) {
        this.l = t, this.r = e, this.a = this.b = null;
      }
      function Hn(t, e, n, r) {
        var i = new Qa(t, e);
        return kn.push(i), n && Lr(i, t, e, n), r && Lr(i, e, t, r), nn[t.i].edges.push(new Pr(i, t, e)), nn[e.i].edges.push(new Pr(i, e, t)), i;
      }
      function Sl(t, e, n) {
        var r = new Qa(t, null);
        return r.a = e, r.b = n, kn.push(r), r;
      }
      function Lr(t, e, n, r) {
        !t.a && !t.b ? (t.a = r, t.l = e, t.r = n) : t.l === n ? t.b = r : t.a = r;
      }
      function Pr(t, e, n) {
        var r = t.a, i = t.b;
        this.edge = t, this.site = e, this.angle = n ? Math.atan2(n.y - e.y, n.x - e.x) : t.l === e ? Math.atan2(i.x - r.x, r.y - i.y) : Math.atan2(r.x - i.x, i.y - r.y);
      }
      Pr.prototype = {
        start: function() {
          return this.edge.l === this.site ? this.edge.a : this.edge.b;
        },
        end: function() {
          return this.edge.l === this.site ? this.edge.b : this.edge.a;
        }
      };
      function Gi() {
        this._ = null;
      }
      function qr(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      Gi.prototype = {
        insert: function(t, e) {
          var n, r, i;
          if (t) {
            if (e.P = t, e.N = t.N, t.N && (t.N.P = e), t.N = e, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = e;
            } else
              t.R = e;
            n = t;
          } else this._ ? (t = Ka(this._), e.P = null, e.N = t, t.P = t.L = e, n = t) : (e.P = e.N = null, this._ = e, n = null);
          for (e.L = e.R = null, e.U = n, e.C = !0, t = e; n && n.C; )
            r = n.U, n === r.L ? (i = r.R, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.R && (Gn(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Vn(this, r))) : (i = r.L, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.L && (Vn(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Gn(this, r))), n = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var e = t.U, n, r = t.L, i = t.R, o, u;
          if (r ? i ? o = Ka(i) : o = r : o = i, e ? e.L === t ? e.L = o : e.R = o : this._ = o, r && i ? (u = o.C, o.C = t.C, o.L = r, r.U = o, o !== i ? (e = o.U, o.U = t.U, t = o.R, e.L = t, o.R = i, i.U = o) : (o.U = e, e = o, t = o.R)) : (u = t.C, t = o), t && (t.U = e), !u) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === e.L) {
                if (n = e.R, n.C && (n.C = !1, e.C = !0, Gn(this, e), n = e.R), n.L && n.L.C || n.R && n.R.C) {
                  (!n.R || !n.R.C) && (n.L.C = !1, n.C = !0, Vn(this, n), n = e.R), n.C = e.C, e.C = n.R.C = !1, Gn(this, e), t = this._;
                  break;
                }
              } else if (n = e.L, n.C && (n.C = !1, e.C = !0, Vn(this, e), n = e.L), n.L && n.L.C || n.R && n.R.C) {
                (!n.L || !n.L.C) && (n.R.C = !1, n.C = !0, Gn(this, n), n = e.L), n.C = e.C, e.C = n.L.C = !1, Vn(this, e), t = this._;
                break;
              }
              n.C = !0, t = e, e = e.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function Gn(t, e) {
        var n = e, r = e.R, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.R = r.L, n.R && (n.R.U = n), r.L = n;
      }
      function Vn(t, e) {
        var n = e, r = e.L, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.L = r.R, n.L && (n.L.U = n), r.R = n;
      }
      function Ka(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function Vi(t, e) {
        var n = t.sort(kl).pop(), r, i, o;
        for (kn = [], nn = new Array(t.length), Cn = new Gi(), jn = new Gi(); ; )
          if (o = ji, n && (!o || n.y < o.y || n.y === o.y && n.x < o.x))
            (n.x !== r || n.y !== i) && (nn[n.i] = new Xa(n), _l(n), r = n.x, i = n.y), n = t.pop();
          else if (o)
            vl(o.arc);
          else
            break;
        e && (xl(e), wl(e));
        var u = {
          cells: nn,
          edges: kn
        };
        return Cn = jn = kn = nn = null, u;
      }
      function kl(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      l.geom.voronoi = function(t) {
        var e = Sn, n = Un, r = e, i = n, o = Dr;
        if (t) return u(t);
        function u(s) {
          var c = new Array(s.length), f = o[0][0], h = o[0][1], d = o[1][0], v = o[1][1];
          return Vi(a(s), o).cells.forEach(function(b, p) {
            var m = b.edges, _ = b.site, x = c[p] = m.length ? m.map(function(y) {
              var w = y.start();
              return [w.x, w.y];
            }) : _.x >= f && _.x <= d && _.y >= h && _.y <= v ? [[f, v], [d, v], [d, h], [f, h]] : [];
            x.point = s[p];
          }), c;
        }
        function a(s) {
          return s.map(function(c, f) {
            return {
              x: Math.round(r(c, f) / U) * U,
              y: Math.round(i(c, f) / U) * U,
              i: f
            };
          });
        }
        return u.links = function(s) {
          return Vi(a(s)).edges.filter(function(c) {
            return c.l && c.r;
          }).map(function(c) {
            return {
              source: s[c.l.i],
              target: s[c.r.i]
            };
          });
        }, u.triangles = function(s) {
          var c = [];
          return Vi(a(s)).cells.forEach(function(f, h) {
            for (var d = f.site, v = f.edges.sort(Za), b = -1, p = v.length, m, _ = v[p - 1].edge, x = _.l === d ? _.r : _.l; ++b < p; )
              m = x, _ = v[b].edge, x = _.l === d ? _.r : _.l, h < m.i && h < x.i && Cl(d, m, x) < 0 && c.push([s[h], s[m.i], s[x.i]]);
          }), c;
        }, u.x = function(s) {
          return arguments.length ? (r = Et(e = s), u) : e;
        }, u.y = function(s) {
          return arguments.length ? (i = Et(n = s), u) : n;
        }, u.clipExtent = function(s) {
          return arguments.length ? (o = s ?? Dr, u) : o === Dr ? null : o;
        }, u.size = function(s) {
          return arguments.length ? u.clipExtent(s && [[0, 0], s]) : o === Dr ? null : o && o[1];
        }, u;
      };
      var Dr = [[-1e6, -1e6], [1e6, 1e6]];
      function Cl(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      l.geom.delaunay = function(t) {
        return l.geom.voronoi().triangles(t);
      }, l.geom.quadtree = function(t, e, n, r, i) {
        var o = Sn, u = Un, a;
        if (a = arguments.length)
          return o = El, u = Al, a === 3 && (i = n, r = e, n = e = 0), s(t);
        function s(c) {
          var f, h = Et(o), d = Et(u), v, b, p, m, _, x, y, w;
          if (e != null)
            _ = e, x = n, y = r, w = i;
          else if (y = w = -(_ = x = 1 / 0), v = [], b = [], m = c.length, a) for (p = 0; p < m; ++p)
            f = c[p], f.x < _ && (_ = f.x), f.y < x && (x = f.y), f.x > y && (y = f.x), f.y > w && (w = f.y), v.push(f.x), b.push(f.y);
          else for (p = 0; p < m; ++p) {
            var E = +h(f = c[p], p), C = +d(f, p);
            E < _ && (_ = E), C < x && (x = C), E > y && (y = E), C > w && (w = C), v.push(E), b.push(C);
          }
          var k = y - _, S = w - x;
          k > S ? w = x + k : y = _ + S;
          function N(D, $, A, R, q, z, P, H) {
            if (!(isNaN(A) || isNaN(R)))
              if (D.leaf) {
                var nt = D.x, dt = D.y;
                if (nt != null)
                  if (V(nt - A) + V(dt - R) < 0.01)
                    L(D, $, A, R, q, z, P, H);
                  else {
                    var St = D.point;
                    D.x = D.y = D.point = null, L(D, St, nt, dt, q, z, P, H), L(D, $, A, R, q, z, P, H);
                  }
                else
                  D.x = A, D.y = R, D.point = $;
              } else
                L(D, $, A, R, q, z, P, H);
          }
          function L(D, $, A, R, q, z, P, H) {
            var nt = (q + P) * 0.5, dt = (z + H) * 0.5, St = A >= nt, At = R >= dt, Gt = At << 1 | St;
            D.leaf = !1, D = D.nodes[Gt] || (D.nodes[Gt] = Ja()), St ? q = nt : P = nt, At ? z = dt : H = dt, N(D, $, A, R, q, z, P, H);
          }
          var B = Ja();
          if (B.add = function(D) {
            N(B, D, +h(D, ++p), +d(D, p), _, x, y, w);
          }, B.visit = function(D) {
            Yn(D, B, _, x, y, w);
          }, B.find = function(D) {
            return zl(B, D[0], D[1], _, x, y, w);
          }, p = -1, e == null) {
            for (; ++p < m; )
              N(B, c[p], v[p], b[p], _, x, y, w);
            --p;
          } else c.forEach(B.add);
          return v = b = c = f = null, B;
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
      function El(t) {
        return t.x;
      }
      function Al(t) {
        return t.y;
      }
      function Ja() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function Yn(t, e, n, r, i, o) {
        if (!t(e, n, r, i, o)) {
          var u = (n + i) * 0.5, a = (r + o) * 0.5, s = e.nodes;
          s[0] && Yn(t, s[0], n, r, u, a), s[1] && Yn(t, s[1], u, r, i, a), s[2] && Yn(t, s[2], n, a, u, o), s[3] && Yn(t, s[3], u, a, i, o);
        }
      }
      function zl(t, e, n, r, i, o, u) {
        var a = 1 / 0, s;
        return (function c(f, h, d, v, b) {
          if (!(h > o || d > u || v < r || b < i)) {
            if (p = f.point) {
              var p, m = e - f.x, _ = n - f.y, x = m * m + _ * _;
              if (x < a) {
                var y = Math.sqrt(a = x);
                r = e - y, i = n - y, o = e + y, u = n + y, s = p;
              }
            }
            for (var w = f.nodes, E = (h + v) * 0.5, C = (d + b) * 0.5, k = e >= E, S = n >= C, N = S << 1 | k, L = N + 4; N < L; ++N)
              if (f = w[N & 3]) switch (N & 3) {
                case 0:
                  c(f, h, d, E, C);
                  break;
                case 1:
                  c(f, E, d, v, C);
                  break;
                case 2:
                  c(f, h, C, E, b);
                  break;
                case 3:
                  c(f, E, C, v, b);
                  break;
              }
          }
        })(t, r, i, o, u), s;
      }
      l.interpolateRgb = Yi;
      function Yi(t, e) {
        t = l.rgb(t), e = l.rgb(e);
        var n = t.r, r = t.g, i = t.b, o = e.r - n, u = e.g - r, a = e.b - i;
        return function(s) {
          return "#" + yn(Math.round(n + o * s)) + yn(Math.round(r + u * s)) + yn(Math.round(i + a * s));
        };
      }
      l.interpolateObject = tu;
      function tu(t, e) {
        var n = {}, r = {}, i;
        for (i in t)
          i in e ? n[i] = rn(t[i], e[i]) : r[i] = t[i];
        for (i in e)
          i in t || (r[i] = e[i]);
        return function(o) {
          for (i in n) r[i] = n[i](o);
          return r;
        };
      }
      l.interpolateNumber = Ne;
      function Ne(t, e) {
        return t = +t, e = +e, function(n) {
          return t * (1 - n) + e * n;
        };
      }
      l.interpolateString = eu;
      function eu(t, e) {
        var n = Wi.lastIndex = Xi.lastIndex = 0, r, i, o, u = -1, a = [], s = [];
        for (t = t + "", e = e + ""; (r = Wi.exec(t)) && (i = Xi.exec(e)); )
          (o = i.index) > n && (o = e.slice(n, o), a[u] ? a[u] += o : a[++u] = o), (r = r[0]) === (i = i[0]) ? a[u] ? a[u] += i : a[++u] = i : (a[++u] = null, s.push({
            i: u,
            x: Ne(r, i)
          })), n = Xi.lastIndex;
        return n < e.length && (o = e.slice(n), a[u] ? a[u] += o : a[++u] = o), a.length < 2 ? s[0] ? (e = s[0].x, function(c) {
          return e(c) + "";
        }) : function() {
          return e;
        } : (e = s.length, function(c) {
          for (var f = 0, h; f < e; ++f) a[(h = s[f]).i] = h.x(c);
          return a.join("");
        });
      }
      var Wi = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Xi = new RegExp(Wi.source, "g");
      l.interpolate = rn;
      function rn(t, e) {
        for (var n = l.interpolators.length, r; --n >= 0 && !(r = l.interpolators[n](t, e)); ) ;
        return r;
      }
      l.interpolators = [function(t, e) {
        var n = typeof e;
        return (n === "string" ? ar.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? Yi : eu : e instanceof Xe ? Yi : Array.isArray(e) ? $r : n === "object" && isNaN(e) ? tu : Ne)(t, e);
      }], l.interpolateArray = $r;
      function $r(t, e) {
        var n = [], r = [], i = t.length, o = e.length, u = Math.min(t.length, e.length), a;
        for (a = 0; a < u; ++a) n.push(rn(t[a], e[a]));
        for (; a < i; ++a) r[a] = t[a];
        for (; a < o; ++a) r[a] = e[a];
        return function(s) {
          for (a = 0; a < u; ++a) r[a] = n[a](s);
          return r;
        };
      }
      var nu = function() {
        return Tt;
      }, Nl = l.map({
        linear: nu,
        poly: Dl,
        quad: function() {
          return Ll;
        },
        cubic: function() {
          return Pl;
        },
        sin: function() {
          return $l;
        },
        exp: function() {
          return Fl;
        },
        circle: function() {
          return Il;
        },
        elastic: Bl,
        back: Ol,
        bounce: function() {
          return Ul;
        }
      }), Tl = l.map({
        in: Tt,
        out: ru,
        "in-out": iu,
        "out-in": function(t) {
          return iu(ru(t));
        }
      });
      l.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, r = e >= 0 ? t.slice(e + 1) : "in";
        return n = Nl.get(n) || nu, r = Tl.get(r) || Tt, Rl(r(n.apply(null, M.call(arguments, 1))));
      };
      function Rl(t) {
        return function(e) {
          return e <= 0 ? 0 : e >= 1 ? 1 : t(e);
        };
      }
      function ru(t) {
        return function(e) {
          return 1 - t(1 - e);
        };
      }
      function iu(t) {
        return function(e) {
          return 0.5 * (e < 0.5 ? t(2 * e) : 2 - t(2 - 2 * e));
        };
      }
      function Ll(t) {
        return t * t;
      }
      function Pl(t) {
        return t * t * t;
      }
      function ql(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var e = t * t, n = e * t;
        return 4 * (t < 0.5 ? n : 3 * (t - e) + n - 0.75);
      }
      function Dl(t) {
        return function(e) {
          return Math.pow(e, t);
        };
      }
      function $l(t) {
        return 1 - Math.cos(t * Lt);
      }
      function Fl(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function Il(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function Bl(t, e) {
        var n;
        return arguments.length < 2 && (e = 0.45), arguments.length ? n = e / ie * Math.asin(1 / t) : (t = 1, n = e / 4), function(r) {
          return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - n) * ie / e);
        };
      }
      function Ol(t) {
        return t || (t = 1.70158), function(e) {
          return e * e * ((t + 1) * e - t);
        };
      }
      function Ul(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      l.interpolateHcl = jl;
      function jl(t, e) {
        t = l.hcl(t), e = l.hcl(e);
        var n = t.h, r = t.c, i = t.l, o = e.h - n, u = e.c - r, a = e.l - i;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.c : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return vi(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      l.interpolateHsl = Hl;
      function Hl(t, e) {
        t = l.hsl(t), e = l.hsl(e);
        var n = t.h, r = t.s, i = t.l, o = e.h - n, u = e.s - r, a = e.l - i;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.s : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return gi(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      l.interpolateLab = Gl;
      function Gl(t, e) {
        t = l.lab(t), e = l.lab(e);
        var n = t.l, r = t.a, i = t.b, o = e.l - n, u = e.a - r, a = e.b - i;
        return function(s) {
          return Go(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      l.interpolateRound = ou;
      function ou(t, e) {
        return e -= t, function(n) {
          return Math.round(t + e * n);
        };
      }
      l.transform = function(t) {
        var e = F.createElementNS(l.ns.prefix.svg, "g");
        return (l.transform = function(n) {
          if (n != null) {
            e.setAttribute("transform", n);
            var r = e.transform.baseVal.consolidate();
          }
          return new au(r ? r.matrix : Yl);
        })(t);
      };
      function au(t) {
        var e = [t.a, t.b], n = [t.c, t.d], r = su(e), i = uu(e, n), o = su(Vl(n, e, -i)) || 0;
        e[0] * n[1] < n[0] * e[1] && (e[0] *= -1, e[1] *= -1, r *= -1, i *= -1), this.rotate = (r ? Math.atan2(e[1], e[0]) : Math.atan2(-n[0], n[1])) * Nt, this.translate = [t.e, t.f], this.scale = [r, o], this.skew = o ? Math.atan2(i, o) * Nt : 0;
      }
      au.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function uu(t, e) {
        return t[0] * e[0] + t[1] * e[1];
      }
      function su(t) {
        var e = Math.sqrt(uu(t, t));
        return e && (t[0] /= e, t[1] /= e), e;
      }
      function Vl(t, e, n) {
        return t[0] += n * e[0], t[1] += n * e[1], t;
      }
      var Yl = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      l.interpolateTransform = lu;
      function zn(t) {
        return t.length ? t.pop() + "," : "";
      }
      function Wl(t, e, n, r) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var i = n.push("translate(", null, ",", null, ")");
          r.push({
            i: i - 4,
            x: Ne(t[0], e[0])
          }, {
            i: i - 2,
            x: Ne(t[1], e[1])
          });
        } else (e[0] || e[1]) && n.push("translate(" + e + ")");
      }
      function Xl(t, e, n, r) {
        t !== e ? (t - e > 180 ? e += 360 : e - t > 180 && (t += 360), r.push({
          i: n.push(zn(n) + "rotate(", null, ")") - 2,
          x: Ne(t, e)
        })) : e && n.push(zn(n) + "rotate(" + e + ")");
      }
      function Zl(t, e, n, r) {
        t !== e ? r.push({
          i: n.push(zn(n) + "skewX(", null, ")") - 2,
          x: Ne(t, e)
        }) : e && n.push(zn(n) + "skewX(" + e + ")");
      }
      function Ql(t, e, n, r) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var i = n.push(zn(n) + "scale(", null, ",", null, ")");
          r.push({
            i: i - 4,
            x: Ne(t[0], e[0])
          }, {
            i: i - 2,
            x: Ne(t[1], e[1])
          });
        } else (e[0] !== 1 || e[1] !== 1) && n.push(zn(n) + "scale(" + e + ")");
      }
      function lu(t, e) {
        var n = [], r = [];
        return t = l.transform(t), e = l.transform(e), Wl(t.translate, e.translate, n, r), Xl(t.rotate, e.rotate, n, r), Zl(t.skew, e.skew, n, r), Ql(t.scale, e.scale, n, r), t = e = null, function(i) {
          for (var o = -1, u = r.length, a; ++o < u; ) n[(a = r[o]).i] = a.x(i);
          return n.join("");
        };
      }
      function Kl(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return (n - t) / e;
        };
      }
      function Jl(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return Math.max(0, Math.min(1, (n - t) / e));
        };
      }
      l.layout = {}, l.layout.bundle = function() {
        return function(t) {
          for (var e = [], n = -1, r = t.length; ++n < r; ) e.push(tc(t[n]));
          return e;
        };
      };
      function tc(t) {
        for (var e = t.source, n = t.target, r = ec(e, n), i = [e]; e !== r; )
          e = e.parent, i.push(e);
        for (var o = i.length; n !== r; )
          i.splice(o, 0, n), n = n.parent;
        return i;
      }
      function cu(t) {
        for (var e = [], n = t.parent; n != null; )
          e.push(t), t = n, n = n.parent;
        return e.push(t), e;
      }
      function ec(t, e) {
        if (t === e) return t;
        for (var n = cu(t), r = cu(e), i = n.pop(), o = r.pop(), u = null; i === o; )
          u = i, i = n.pop(), o = r.pop();
        return u;
      }
      l.layout.chord = function() {
        var t = {}, e, n, r, i, o = 0, u, a, s;
        function c() {
          var h = {}, d = [], v = l.range(i), b = [], p, m, _, x, y;
          for (e = [], n = [], p = 0, x = -1; ++x < i; ) {
            for (m = 0, y = -1; ++y < i; )
              m += r[x][y];
            d.push(m), b.push(l.range(i)), p += m;
          }
          for (u && v.sort(function(B, D) {
            return u(d[B], d[D]);
          }), a && b.forEach(function(B, D) {
            B.sort(function($, A) {
              return a(r[D][$], r[D][A]);
            });
          }), p = (ie - o * i) / p, m = 0, x = -1; ++x < i; ) {
            for (_ = m, y = -1; ++y < i; ) {
              var w = v[x], E = b[w][y], C = r[w][E], k = m, S = m += C * p;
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
              startAngle: _,
              endAngle: m,
              value: d[w]
            }, m += o;
          }
          for (x = -1; ++x < i; )
            for (y = x - 1; ++y < i; ) {
              var N = h[x + "-" + y], L = h[y + "-" + x];
              (N.value || L.value) && e.push(N.value < L.value ? {
                source: L,
                target: N
              } : {
                source: N,
                target: L
              });
            }
          s && f();
        }
        function f() {
          e.sort(function(h, d) {
            return s((h.source.value + h.target.value) / 2, (d.source.value + d.target.value) / 2);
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
        var t = {}, e = l.dispatch("start", "tick", "end"), n, r = [1, 1], i, o, u = 0.9, a = ac, s = uc, c = -30, f = sc, h = 0.1, d = 0.64, v = [], b = [], p, m, _;
        function x(w) {
          return function(E, C, k, S) {
            if (E.point !== w) {
              var N = E.cx - w.x, L = E.cy - w.y, B = S - C, D = N * N + L * L;
              if (B * B / d < D) {
                if (D < f) {
                  var $ = E.charge / D;
                  w.px -= N * $, w.py -= L * $;
                }
                return !0;
              }
              if (E.point && D && D < f) {
                var $ = E.pointCharge / D;
                w.px -= N * $, w.py -= L * $;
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
          var w = v.length, E = b.length, C, k, S, N, L, B, D, $, A;
          for (k = 0; k < E; ++k)
            S = b[k], N = S.source, L = S.target, $ = L.x - N.x, A = L.y - N.y, (B = $ * $ + A * A) && (B = o * m[k] * ((B = Math.sqrt(B)) - p[k]) / B, $ *= B, A *= B, L.x -= $ * (D = N.weight + L.weight ? N.weight / (N.weight + L.weight) : 0.5), L.y -= A * D, N.x += $ * (D = 1 - D), N.y += A * D);
          if ((D = o * h) && ($ = r[0] / 2, A = r[1] / 2, k = -1, D))
            for (; ++k < w; )
              S = v[k], S.x += ($ - S.x) * D, S.y += (A - S.y) * D;
          if (c)
            for (fu(C = l.geom.quadtree(v), o, _), k = -1; ++k < w; )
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
          return arguments.length ? (b = w, t) : b;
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
          return arguments.length ? (d = w * w, t) : Math.sqrt(d);
        }, t.alpha = function(w) {
          return arguments.length ? (w = +w, o ? w > 0 ? o = w : (n.c = null, n.t = NaN, n = null, e.end({
            type: "end",
            alpha: o = 0
          })) : w > 0 && (e.start({
            type: "start",
            alpha: o = w
          }), n = hr(t.tick)), t) : o;
        }, t.start = function() {
          var w, E = v.length, C = b.length, k = r[0], S = r[1], N, L;
          for (w = 0; w < E; ++w)
            (L = v[w]).index = w, L.weight = 0;
          for (w = 0; w < C; ++w)
            L = b[w], typeof L.source == "number" && (L.source = v[L.source]), typeof L.target == "number" && (L.target = v[L.target]), ++L.source.weight, ++L.target.weight;
          for (w = 0; w < E; ++w)
            L = v[w], isNaN(L.x) && (L.x = B("x", k)), isNaN(L.y) && (L.y = B("y", S)), isNaN(L.px) && (L.px = L.x), isNaN(L.py) && (L.py = L.y);
          if (p = [], typeof a == "function") for (w = 0; w < C; ++w) p[w] = +a.call(this, b[w], w);
          else for (w = 0; w < C; ++w) p[w] = a;
          if (m = [], typeof s == "function") for (w = 0; w < C; ++w) m[w] = +s.call(this, b[w], w);
          else for (w = 0; w < C; ++w) m[w] = s;
          if (_ = [], typeof c == "function") for (w = 0; w < E; ++w) _[w] = +c.call(this, v[w], w);
          else for (w = 0; w < E; ++w) _[w] = c;
          function B(D, $) {
            if (!N) {
              for (N = new Array(E), q = 0; q < E; ++q)
                N[q] = [];
              for (q = 0; q < C; ++q) {
                var A = b[q];
                N[A.source.index].push(A.target), N[A.target.index].push(A.source);
              }
            }
            for (var R = N[w], q = -1, z = R.length, P; ++q < z; ) if (!isNaN(P = R[q][D])) return P;
            return Math.random() * $;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (i || (i = l.behavior.drag().origin(Tt).on("dragstart.force", nc).on("drag.force", y).on("dragend.force", rc)), !arguments.length) return i;
          this.on("mouseover.force", ic).on("mouseout.force", oc).call(i);
        };
        function y(w) {
          w.px = l.event.x, w.py = l.event.y, t.resume();
        }
        return l.rebind(t, e, "on");
      };
      function nc(t) {
        t.fixed |= 2;
      }
      function rc(t) {
        t.fixed &= -7;
      }
      function ic(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function oc(t) {
        t.fixed &= -5;
      }
      function fu(t, e, n) {
        var r = 0, i = 0;
        if (t.charge = 0, !t.leaf)
          for (var o = t.nodes, u = o.length, a = -1, s; ++a < u; )
            s = o[a], s != null && (fu(s, e, n), t.charge += s.charge, r += s.charge * s.cx, i += s.charge * s.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var c = e * n[t.point.index];
          t.charge += t.pointCharge = c, r += c * t.point.x, i += c * t.point.y;
        }
        t.cx = r / t.charge, t.cy = i / t.charge;
      }
      var ac = 20, uc = 1, sc = 1 / 0;
      l.layout.hierarchy = function() {
        var t = fc, e = lc, n = cc;
        function r(i) {
          var o = [i], u = [], a;
          for (i.depth = 0; (a = o.pop()) != null; )
            if (u.push(a), (c = e.call(r, a, a.depth)) && (s = c.length)) {
              for (var s, c, f; --s >= 0; )
                o.push(f = c[s]), f.parent = a, f.depth = a.depth + 1;
              n && (a.value = 0), a.children = c;
            } else
              n && (a.value = +n.call(r, a, a.depth) || 0), delete a.children;
          return Me(i, function(h) {
            var d, v;
            t && (d = h.children) && d.sort(t), n && (v = h.parent) && (v.value += h.value);
          }), u;
        }
        return r.sort = function(i) {
          return arguments.length ? (t = i, r) : t;
        }, r.children = function(i) {
          return arguments.length ? (e = i, r) : e;
        }, r.value = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r.revalue = function(i) {
          return n && (Xn(i, function(o) {
            o.children && (o.value = 0);
          }), Me(i, function(o) {
            var u;
            o.children || (o.value = +n.call(r, o, o.depth) || 0), (u = o.parent) && (u.value += o.value);
          })), i;
        }, r;
      };
      function Wn(t, e) {
        return l.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = hc, t;
      }
      function Xn(t, e) {
        for (var n = [t]; (t = n.pop()) != null; )
          if (e(t), (i = t.children) && (r = i.length))
            for (var r, i; --r >= 0; ) n.push(i[r]);
      }
      function Me(t, e) {
        for (var n = [t], r = []; (t = n.pop()) != null; )
          if (r.push(t), (u = t.children) && (o = u.length))
            for (var i = -1, o, u; ++i < o; ) n.push(u[i]);
        for (; (t = r.pop()) != null; )
          e(t);
      }
      function lc(t) {
        return t.children;
      }
      function cc(t) {
        return t.value;
      }
      function fc(t, e) {
        return e.value - t.value;
      }
      function hc(t) {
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
            var f = -1, h, d, v;
            for (a = o.value ? a / o.value : 0; ++f < h; )
              n(d = c[f], u, v = d.value * a, s), u += v;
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
        }, Wn(i, t);
      }, l.layout.pie = function() {
        var t = Number, e = hu, n = 0, r = ie, i = 0;
        function o(u) {
          var a = u.length, s = u.map(function(x, y) {
            return +t.call(o, x, y);
          }), c = +(typeof n == "function" ? n.apply(this, arguments) : n), f = (typeof r == "function" ? r.apply(this, arguments) : r) - c, h = Math.min(Math.abs(f) / a, +(typeof i == "function" ? i.apply(this, arguments) : i)), d = h * (f < 0 ? -1 : 1), v = l.sum(s), b = v ? (f - a * d) / v : 0, p = l.range(a), m = [], _;
          return e != null && p.sort(e === hu ? function(x, y) {
            return s[y] - s[x];
          } : function(x, y) {
            return e(u[x], u[y]);
          }), p.forEach(function(x) {
            m[x] = {
              data: u[x],
              value: _ = s[x],
              startAngle: c,
              endAngle: c += _ * b + d,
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
      var hu = {};
      l.layout.stack = function() {
        var t = Tt, e = Zi, n = Qi, r = gc, i = dc, o = pc;
        function u(a, s) {
          if (!(b = a.length)) return a;
          var c = a.map(function(x, y) {
            return t.call(u, x, y);
          }), f = c.map(function(x) {
            return x.map(function(y, w) {
              return [i.call(u, y, w), o.call(u, y, w)];
            });
          }), h = e.call(u, f, s);
          c = l.permute(c, h), f = l.permute(f, h);
          var d = n.call(u, f, s), v = c[0].length, b, p, m, _;
          for (m = 0; m < v; ++m)
            for (r.call(u, c[0][m], _ = d[m], f[0][m][1]), p = 1; p < b; ++p)
              r.call(u, c[p][m], _ += f[p - 1][m][1], f[p][m][1]);
          return a;
        }
        return u.values = function(a) {
          return arguments.length ? (t = a, u) : t;
        }, u.order = function(a) {
          return arguments.length ? (e = typeof a == "function" ? a : mc.get(a) || Zi, u) : e;
        }, u.offset = function(a) {
          return arguments.length ? (n = typeof a == "function" ? a : vc.get(a) || Qi, u) : n;
        }, u.x = function(a) {
          return arguments.length ? (i = a, u) : i;
        }, u.y = function(a) {
          return arguments.length ? (o = a, u) : o;
        }, u.out = function(a) {
          return arguments.length ? (r = a, u) : r;
        }, u;
      };
      function dc(t) {
        return t.x;
      }
      function pc(t) {
        return t.y;
      }
      function gc(t, e, n) {
        t.y0 = e, t.y = n;
      }
      var mc = l.map({
        "inside-out": function(t) {
          var e = t.length, n, r, i = t.map(_c), o = t.map(yc), u = l.range(e).sort(function(h, d) {
            return i[h] - i[d];
          }), a = 0, s = 0, c = [], f = [];
          for (n = 0; n < e; ++n)
            r = u[n], a < s ? (a += o[r], c.push(r)) : (s += o[r], f.push(r));
          return f.reverse().concat(c);
        },
        reverse: function(t) {
          return l.range(t.length).reverse();
        },
        default: Zi
      }), vc = l.map({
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
          var e = t.length, n = t[0], r = n.length, i, o, u, a, s, c, f, h, d, v = [];
          for (v[0] = h = d = 0, o = 1; o < r; ++o) {
            for (i = 0, a = 0; i < e; ++i) a += t[i][o][1];
            for (i = 0, s = 0, f = n[o][0] - n[o - 1][0]; i < e; ++i) {
              for (u = 0, c = (t[i][o][1] - t[i][o - 1][1]) / (2 * f); u < i; ++u)
                c += (t[u][o][1] - t[u][o - 1][1]) / f;
              s += c * t[i][o][1];
            }
            v[o] = h -= a ? s / a * f : 0, h < d && (d = h);
          }
          for (o = 0; o < r; ++o) v[o] -= d;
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
        zero: Qi
      });
      function Zi(t) {
        return l.range(t.length);
      }
      function Qi(t) {
        for (var e = -1, n = t[0].length, r = []; ++e < n; ) r[e] = 0;
        return r;
      }
      function _c(t) {
        for (var e = 1, n = 0, r = t[0][1], i, o = t.length; e < o; ++e)
          (i = t[e][1]) > r && (n = e, r = i);
        return n;
      }
      function yc(t) {
        return t.reduce(wc, 0);
      }
      function wc(t, e) {
        return t + e[1];
      }
      l.layout.histogram = function() {
        var t = !0, e = Number, n = xc, r = bc;
        function i(o, d) {
          for (var a = [], s = o.map(e, this), c = n.call(this, s, d), f = r.call(this, c, s, d), h, d = -1, v = s.length, b = f.length - 1, p = t ? 1 : 1 / v, m; ++d < b; )
            h = a[d] = [], h.dx = f[d + 1] - (h.x = f[d]), h.y = 0;
          if (b > 0)
            for (d = -1; ++d < v; )
              m = s[d], m >= c[0] && m <= c[1] && (h = a[l.bisect(f, m, 1, b) - 1], h.y += p, h.push(o[d]));
          return a;
        }
        return i.value = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, i.range = function(o) {
          return arguments.length ? (n = Et(o), i) : n;
        }, i.bins = function(o) {
          return arguments.length ? (r = typeof o == "number" ? function(u) {
            return du(u, o);
          } : Et(o), i) : r;
        }, i.frequency = function(o) {
          return arguments.length ? (t = !!o, i) : t;
        }, i;
      };
      function bc(t, e) {
        return du(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function du(t, e) {
        for (var n = -1, r = +t[0], i = (t[1] - r) / e, o = []; ++n <= e; ) o[n] = i * n + r;
        return o;
      }
      function xc(t) {
        return [l.min(t), l.max(t)];
      }
      l.layout.pack = function() {
        var t = l.layout.hierarchy().sort(Mc), e = 0, n = [1, 1], r;
        function i(o, u) {
          var a = t.call(this, o, u), s = a[0], c = n[0], f = n[1], h = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
            return r;
          };
          if (s.x = s.y = 0, Me(s, function(v) {
            v.r = +h(v.value);
          }), Me(s, mu), e) {
            var d = e * (r ? 1 : Math.max(2 * s.r / c, 2 * s.r / f)) / 2;
            Me(s, function(v) {
              v.r += d;
            }), Me(s, mu), Me(s, function(v) {
              v.r -= d;
            });
          }
          return vu(s, c / 2, f / 2, r ? 1 : 1 / Math.max(2 * s.r / c, 2 * s.r / f)), a;
        }
        return i.size = function(o) {
          return arguments.length ? (n = o, i) : n;
        }, i.radius = function(o) {
          return arguments.length ? (r = o == null || typeof o == "function" ? o : +o, i) : r;
        }, i.padding = function(o) {
          return arguments.length ? (e = +o, i) : e;
        }, Wn(i, t);
      };
      function Mc(t, e) {
        return t.value - e.value;
      }
      function Ki(t, e) {
        var n = t._pack_next;
        t._pack_next = e, e._pack_prev = t, e._pack_next = n, n._pack_prev = e;
      }
      function pu(t, e) {
        t._pack_next = e, e._pack_prev = t;
      }
      function gu(t, e) {
        var n = e.x - t.x, r = e.y - t.y, i = t.r + e.r;
        return 0.999 * i * i > n * n + r * r;
      }
      function mu(t) {
        if (!(e = t.children) || !(d = e.length)) return;
        var e, n = 1 / 0, r = -1 / 0, i = 1 / 0, o = -1 / 0, u, a, s, c, f, h, d;
        function v(w) {
          n = Math.min(w.x - w.r, n), r = Math.max(w.x + w.r, r), i = Math.min(w.y - w.r, i), o = Math.max(w.y + w.r, o);
        }
        if (e.forEach(Sc), u = e[0], u.x = -u.r, u.y = 0, v(u), d > 1 && (a = e[1], a.x = a.r, a.y = 0, v(a), d > 2))
          for (s = e[2], _u(u, a, s), v(s), Ki(u, s), u._pack_prev = s, Ki(s, a), a = u._pack_next, c = 3; c < d; c++) {
            _u(u, a, s = e[c]);
            var b = 0, p = 1, m = 1;
            for (f = a._pack_next; f !== a; f = f._pack_next, p++)
              if (gu(f, s)) {
                b = 1;
                break;
              }
            if (b == 1)
              for (h = u._pack_prev; h !== f._pack_prev && !gu(h, s); h = h._pack_prev, m++)
                ;
            b ? (p < m || p == m && a.r < u.r ? pu(u, a = f) : pu(u = h, a), c--) : (Ki(u, s), a = s, v(s));
          }
        var _ = (n + r) / 2, x = (i + o) / 2, y = 0;
        for (c = 0; c < d; c++)
          s = e[c], s.x -= _, s.y -= x, y = Math.max(y, s.r + Math.sqrt(s.x * s.x + s.y * s.y));
        t.r = y, e.forEach(kc);
      }
      function Sc(t) {
        t._pack_next = t._pack_prev = t;
      }
      function kc(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function vu(t, e, n, r) {
        var i = t.children;
        if (t.x = e += r * t.x, t.y = n += r * t.y, t.r *= r, i)
          for (var o = -1, u = i.length; ++o < u; ) vu(i[o], e, n, r);
      }
      function _u(t, e, n) {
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
        var t = l.layout.hierarchy().sort(null).value(null), e = yu, n = [1, 1], r = null;
        function i(f, h) {
          var d = t.call(this, f, h), v = d[0], b = o(v);
          if (Me(b, u), b.parent.m = -b.z, Xn(b, a), r) Xn(v, c);
          else {
            var p = v, m = v, _ = v;
            Xn(v, function(E) {
              E.x < p.x && (p = E), E.x > m.x && (m = E), E.depth > _.depth && (_ = E);
            });
            var x = e(p, m) / 2 - p.x, y = n[0] / (m.x + e(m, p) / 2 + x), w = n[1] / (_.depth || 1);
            Xn(v, function(E) {
              E.x = (E.x + x) * y, E.y = E.depth * w;
            });
          }
          return d;
        }
        function o(f) {
          for (var h = {
            A: null,
            children: [f]
          }, d = [h], v; (v = d.pop()) != null; )
            for (var b = v.children, p, m = 0, _ = b.length; m < _; ++m)
              d.push((b[m] = p = {
                _: b[m],
                parent: v,
                children: (p = b[m].children) && p.slice() || [],
                A: null,
                a: null,
                z: 0,
                m: 0,
                c: 0,
                s: 0,
                t: null,
                i: m
              }).a = p);
          return h.children[0];
        }
        function u(f) {
          var h = f.children, d = f.parent.children, v = f.i ? d[f.i - 1] : null;
          if (h.length) {
            Ec(f);
            var b = (h[0].z + h[h.length - 1].z) / 2;
            v ? (f.z = v.z + e(f._, v._), f.m = f.z - b) : f.z = b;
          } else v && (f.z = v.z + e(f._, v._));
          f.parent.A = s(f, v, f.parent.A || d[0]);
        }
        function a(f) {
          f._.x = f.z + f.parent.m, f.m += f.parent.m;
        }
        function s(f, h, d) {
          if (h) {
            for (var v = f, b = f, p = h, m = v.parent.children[0], _ = v.m, x = b.m, y = p.m, w = m.m, E; p = to(p), v = Ji(v), p && v; )
              m = Ji(m), b = to(b), b.a = f, E = p.z + y - v.z - _ + e(p._, v._), E > 0 && (Cc(Ac(p, f, d), f, E), _ += E, x += E), y += p.m, _ += v.m, w += m.m, x += b.m;
            p && !to(b) && (b.t = p, b.m += y - x), v && !Ji(m) && (m.t = v, m.m += _ - w, d = f);
          }
          return d;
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
        }, Wn(i, t);
      };
      function yu(t, e) {
        return t.parent == e.parent ? 1 : 2;
      }
      function Ji(t) {
        var e = t.children;
        return e.length ? e[0] : t.t;
      }
      function to(t) {
        var e = t.children, n;
        return (n = e.length) ? e[n - 1] : t.t;
      }
      function Cc(t, e, n) {
        var r = n / (e.i - t.i);
        e.c -= r, e.s += n, t.c += r, e.z += n, e.m += n;
      }
      function Ec(t) {
        for (var e = 0, n = 0, r = t.children, i = r.length, o; --i >= 0; )
          o = r[i], o.z += e, o.m += e, e += o.s + (n += o.c);
      }
      function Ac(t, e, n) {
        return t.a.parent === e.parent ? t.a : n;
      }
      l.layout.cluster = function() {
        var t = l.layout.hierarchy().sort(null).value(null), e = yu, n = [1, 1], r = !1;
        function i(o, u) {
          var a = t.call(this, o, u), s = a[0], c, f = 0;
          Me(s, function(p) {
            var m = p.children;
            m && m.length ? (p.x = Nc(m), p.y = zc(m)) : (p.x = c ? f += e(p, c) : 0, p.y = 0, c = p);
          });
          var h = wu(s), d = bu(s), v = h.x - e(h, d) / 2, b = d.x + e(d, h) / 2;
          return Me(s, r ? function(p) {
            p.x = (p.x - s.x) * n[0], p.y = (s.y - p.y) * n[1];
          } : function(p) {
            p.x = (p.x - v) / (b - v) * n[0], p.y = (1 - (s.y ? p.y / s.y : 1)) * n[1];
          }), a;
        }
        return i.separation = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, i.size = function(o) {
          return arguments.length ? (r = (n = o) == null, i) : r ? null : n;
        }, i.nodeSize = function(o) {
          return arguments.length ? (r = (n = o) != null, i) : r ? n : null;
        }, Wn(i, t);
      };
      function zc(t) {
        return 1 + l.max(t, function(e) {
          return e.y;
        });
      }
      function Nc(t) {
        return t.reduce(function(e, n) {
          return e + n.x;
        }, 0) / t.length;
      }
      function wu(t) {
        var e = t.children;
        return e && e.length ? wu(e[0]) : t;
      }
      function bu(t) {
        var e = t.children, n;
        return e && (n = e.length) ? bu(e[n - 1]) : t;
      }
      l.layout.treemap = function() {
        var t = l.layout.hierarchy(), e = Math.round, n = [1, 1], r = null, i = eo, o = !1, u, a = "squarify", s = 0.5 * (1 + Math.sqrt(5));
        function c(p, m) {
          for (var _ = -1, x = p.length, y, w; ++_ < x; )
            w = (y = p[_]).value * (m < 0 ? 0 : m), y.area = isNaN(w) || w <= 0 ? 0 : w;
        }
        function f(p) {
          var m = p.children;
          if (m && m.length) {
            var _ = i(p), x = [], y = m.slice(), w, E = 1 / 0, C, k = a === "slice" ? _.dx : a === "dice" ? _.dy : a === "slice-dice" ? p.depth & 1 ? _.dy : _.dx : Math.min(_.dx, _.dy), S;
            for (c(y, _.dx * _.dy / p.value), x.area = 0; (S = y.length) > 0; )
              x.push(w = y[S - 1]), x.area += w.area, a !== "squarify" || (C = d(x, k)) <= E ? (y.pop(), E = C) : (x.area -= x.pop().area, v(x, k, _, !1), k = Math.min(_.dx, _.dy), x.length = x.area = 0, E = 1 / 0);
            x.length && (v(x, k, _, !0), x.length = x.area = 0), m.forEach(f);
          }
        }
        function h(p) {
          var m = p.children;
          if (m && m.length) {
            var _ = i(p), x = m.slice(), y, w = [];
            for (c(x, _.dx * _.dy / p.value), w.area = 0; y = x.pop(); )
              w.push(y), w.area += y.area, y.z != null && (v(w, y.z ? _.dx : _.dy, _, !x.length), w.length = w.area = 0);
            m.forEach(h);
          }
        }
        function d(p, m) {
          for (var _ = p.area, x, y = 0, w = 1 / 0, E = -1, C = p.length; ++E < C; )
            (x = p[E].area) && (x < w && (w = x), x > y && (y = x));
          return _ *= _, m *= m, _ ? Math.max(m * y * s / _, _ / (m * w * s)) : 1 / 0;
        }
        function v(p, m, _, x) {
          var y = -1, w = p.length, E = _.x, C = _.y, k = m ? e(p.area / m) : 0, S;
          if (m == _.dx) {
            for ((x || k > _.dy) && (k = _.dy); ++y < w; )
              S = p[y], S.x = E, S.y = C, S.dy = k, E += S.dx = Math.min(_.x + _.dx - E, k ? e(S.area / k) : 0);
            S.z = !0, S.dx += _.x + _.dx - E, _.y += k, _.dy -= k;
          } else {
            for ((x || k > _.dx) && (k = _.dx); ++y < w; )
              S = p[y], S.x = E, S.y = C, S.dx = k, C += S.dy = Math.min(_.y + _.dy - C, k ? e(S.area / k) : 0);
            S.z = !1, S.dy += _.y + _.dy - C, _.x += k, _.dx -= k;
          }
        }
        function b(p) {
          var m = u || t(p), _ = m[0];
          return _.x = _.y = 0, _.value ? (_.dx = n[0], _.dy = n[1]) : _.dx = _.dy = 0, u && t.revalue(_), c([_], _.dx * _.dy / _.value), (u ? h : f)(_), o && (u = m), m;
        }
        return b.size = function(p) {
          return arguments.length ? (n = p, b) : n;
        }, b.padding = function(p) {
          if (!arguments.length) return r;
          function m(y) {
            var w = p.call(b, y, y.depth);
            return w == null ? eo(y) : xu(y, typeof w == "number" ? [w, w, w, w] : w);
          }
          function _(y) {
            return xu(y, p);
          }
          var x;
          return i = (r = p) == null ? eo : (x = typeof p) == "function" ? m : (x === "number" && (p = [p, p, p, p]), _), b;
        }, b.round = function(p) {
          return arguments.length ? (e = p ? Math.round : Number, b) : e != Number;
        }, b.sticky = function(p) {
          return arguments.length ? (o = p, u = null, b) : o;
        }, b.ratio = function(p) {
          return arguments.length ? (s = p, b) : s;
        }, b.mode = function(p) {
          return arguments.length ? (a = p + "", b) : a;
        }, Wn(b, t);
      };
      function eo(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function xu(t, e) {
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
      function Nn(t) {
        var e = t[0], n = t[t.length - 1];
        return e < n ? [e, n] : [n, e];
      }
      function Fr(t) {
        return t.rangeExtent ? t.rangeExtent() : Nn(t.range());
      }
      function Tc(t, e, n, r) {
        var i = n(t[0], t[1]), o = r(e[0], e[1]);
        return function(u) {
          return o(i(u));
        };
      }
      function Ir(t, e) {
        var n = 0, r = t.length - 1, i = t[n], o = t[r], u;
        return o < i && (u = n, n = r, r = u, u = i, i = o, o = u), t[n] = e.floor(i), t[r] = e.ceil(o), t;
      }
      function Mu(t) {
        return t ? {
          floor: function(e) {
            return Math.floor(e / t) * t;
          },
          ceil: function(e) {
            return Math.ceil(e / t) * t;
          }
        } : Rc;
      }
      var Rc = {
        floor: Tt,
        ceil: Tt
      };
      function Lc(t, e, n, r) {
        var i = [], o = [], u = 0, a = Math.min(t.length, e.length) - 1;
        for (t[a] < t[0] && (t = t.slice().reverse(), e = e.slice().reverse()); ++u <= a; )
          i.push(n(t[u - 1], t[u])), o.push(r(e[u - 1], e[u]));
        return function(s) {
          var c = l.bisect(t, s, 1, a) - 1;
          return o[c](i[c](s));
        };
      }
      l.scale.linear = function() {
        return Su([0, 1], [0, 1], rn, !1);
      };
      function Su(t, e, n, r) {
        var i, o;
        function u() {
          var s = Math.min(t.length, e.length) > 2 ? Lc : Tc, c = r ? Jl : Kl;
          return i = s(t, e, c, n), o = s(e, t, c, rn), a;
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
          return a.range(s).interpolate(ou);
        }, a.clamp = function(s) {
          return arguments.length ? (r = s, u()) : r;
        }, a.interpolate = function(s) {
          return arguments.length ? (n = s, u()) : n;
        }, a.ticks = function(s) {
          return ro(t, s);
        }, a.tickFormat = function(s, c) {
          return io(t, s, c);
        }, a.nice = function(s) {
          return ku(t, s), u();
        }, a.copy = function() {
          return Su(t, e, n, r);
        }, u();
      }
      function no(t, e) {
        return l.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function ku(t, e) {
        return Ir(t, Mu(Tn(t, e)[2])), Ir(t, Mu(Tn(t, e)[2])), t;
      }
      function Tn(t, e) {
        e == null && (e = 10);
        var n = Nn(t), r = n[1] - n[0], i = Math.pow(10, Math.floor(Math.log(r / e) / Math.LN10)), o = e / r * i;
        return o <= 0.15 ? i *= 10 : o <= 0.35 ? i *= 5 : o <= 0.75 && (i *= 2), n[0] = Math.ceil(n[0] / i) * i, n[1] = Math.floor(n[1] / i) * i + i * 0.5, n[2] = i, n;
      }
      function ro(t, e) {
        return l.range.apply(l, Tn(t, e));
      }
      function io(t, e, n) {
        var r = Tn(t, e);
        if (n) {
          var i = ta.exec(n);
          if (i.shift(), i[8] === "s") {
            var o = l.formatPrefix(Math.max(V(r[0]), V(r[1])));
            return i[7] || (i[7] = "." + Br(o.scale(r[2]))), i[8] = "f", n = l.format(i.join("")), function(u) {
              return n(o.scale(u)) + o.symbol;
            };
          }
          i[7] || (i[7] = "." + qc(i[8], r)), n = i.join("");
        } else
          n = ",." + Br(r[2]) + "f";
        return l.format(n);
      }
      var Pc = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function Br(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function qc(t, e) {
        var n = Br(e[2]);
        return t in Pc ? Math.abs(n - Br(Math.max(V(e[0]), V(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
      }
      l.scale.log = function() {
        return Cu(l.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function Cu(t, e, n, r) {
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
          var a = Ir(r.map(i), n ? Math : Dc);
          return t.domain(a), r = a.map(o), u;
        }, u.ticks = function() {
          var a = Nn(r), s = [], c = a[0], f = a[1], h = Math.floor(i(c)), d = Math.ceil(i(f)), v = e % 1 ? 2 : e;
          if (isFinite(d - h)) {
            if (n) {
              for (; h < d; h++) for (var b = 1; b < v; b++) s.push(o(h) * b);
              s.push(o(h));
            } else
              for (s.push(o(h)); h++ < d; ) for (var b = v - 1; b > 0; b--) s.push(o(h) * b);
            for (h = 0; s[h] < c; h++)
              ;
            for (d = s.length; s[d - 1] > f; d--)
              ;
            s = s.slice(h, d);
          }
          return s;
        }, u.tickFormat = function(a, s) {
          if (!arguments.length) return Eu;
          arguments.length < 2 ? s = Eu : typeof s != "function" && (s = l.format(s));
          var c = Math.max(1, e * a / u.ticks().length);
          return function(f) {
            var h = f / o(Math.round(i(f)));
            return h * e < e - 0.5 && (h *= e), h <= c ? s(f) : "";
          };
        }, u.copy = function() {
          return Cu(t.copy(), e, n, r);
        }, no(u, t);
      }
      var Eu = l.format(".0e"), Dc = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      l.scale.pow = function() {
        return Au(l.scale.linear(), 1, [0, 1]);
      };
      function Au(t, e, n) {
        var r = Or(e), i = Or(1 / e);
        function o(u) {
          return t(r(u));
        }
        return o.invert = function(u) {
          return i(t.invert(u));
        }, o.domain = function(u) {
          return arguments.length ? (t.domain((n = u.map(Number)).map(r)), o) : n;
        }, o.ticks = function(u) {
          return ro(n, u);
        }, o.tickFormat = function(u, a) {
          return io(n, u, a);
        }, o.nice = function(u) {
          return o.domain(ku(n, u));
        }, o.exponent = function(u) {
          return arguments.length ? (r = Or(e = u), i = Or(1 / e), t.domain(n.map(r)), o) : e;
        }, o.copy = function() {
          return Au(t.copy(), e, n);
        }, no(o, t);
      }
      function Or(t) {
        return function(e) {
          return e < 0 ? -Math.pow(-e, t) : Math.pow(e, t);
        };
      }
      l.scale.sqrt = function() {
        return l.scale.pow().exponent(0.5);
      }, l.scale.ordinal = function() {
        return zu([], {
          t: "range",
          a: [[]]
        });
      };
      function zu(t, e) {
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
          t = [], n = new _t();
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
          var f = a[1] < a[0], h = a[f - 0], d = a[1 - f], v = (d - h) / (t.length - s + 2 * c);
          return r = u(h + v * c, v), f && r.reverse(), i = v * (1 - s), e = {
            t: "rangeBands",
            a: arguments
          }, o;
        }, o.rangeRoundBands = function(a, s, c) {
          arguments.length < 2 && (s = 0), arguments.length < 3 && (c = s);
          var f = a[1] < a[0], h = a[f - 0], d = a[1 - f], v = Math.floor((d - h) / (t.length - s + 2 * c));
          return r = u(h + Math.round((d - h - (t.length - s) * v) / 2), v), f && r.reverse(), i = Math.round(v * (1 - s)), e = {
            t: "rangeRoundBands",
            a: arguments
          }, o;
        }, o.rangeBand = function() {
          return i;
        }, o.rangeExtent = function() {
          return Nn(e.a[0]);
        }, o.copy = function() {
          return zu(t, e);
        }, o.domain(t);
      }
      l.scale.category10 = function() {
        return l.scale.ordinal().range($c);
      }, l.scale.category20 = function() {
        return l.scale.ordinal().range(Fc);
      }, l.scale.category20b = function() {
        return l.scale.ordinal().range(Ic);
      }, l.scale.category20c = function() {
        return l.scale.ordinal().range(Bc);
      };
      var $c = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(ir), Fc = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(ir), Ic = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(ir), Bc = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(ir);
      l.scale.quantile = function() {
        return Nu([], []);
      };
      function Nu(t, e) {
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
          return arguments.length ? (t = o.map(ct).filter(xt).sort(lt), r()) : t;
        }, i.range = function(o) {
          return arguments.length ? (e = o, r()) : e;
        }, i.quantiles = function() {
          return n;
        }, i.invertExtent = function(o) {
          return o = e.indexOf(o), o < 0 ? [NaN, NaN] : [o > 0 ? n[o - 1] : t[0], o < n.length ? n[o] : t[t.length - 1]];
        }, i.copy = function() {
          return Nu(t, e);
        }, r();
      }
      l.scale.quantize = function() {
        return Tu(0, 1, [0, 1]);
      };
      function Tu(t, e, n) {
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
          return Tu(t, e, n);
        }, u();
      }
      l.scale.threshold = function() {
        return Ru([0.5], [0, 1]);
      };
      function Ru(t, e) {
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
          return Ru(t, e);
        }, n;
      }
      l.scale.identity = function() {
        return Lu([0, 1]);
      };
      function Lu(t) {
        function e(n) {
          return +n;
        }
        return e.invert = e, e.domain = e.range = function(n) {
          return arguments.length ? (t = n.map(e), e) : t;
        }, e.ticks = function(n) {
          return ro(t, n);
        }, e.tickFormat = function(n, r) {
          return io(t, n, r);
        }, e.copy = function() {
          return Lu(t);
        }, e;
      }
      l.svg = {};
      function Oc() {
        return 0;
      }
      l.svg.arc = function() {
        var t = Uc, e = jc, n = Oc, r = Ur, i = Pu, o = qu, u = Hc;
        function a() {
          var c = Math.max(0, +t.apply(this, arguments)), f = Math.max(0, +e.apply(this, arguments)), h = i.apply(this, arguments) - Lt, d = o.apply(this, arguments) - Lt, v = Math.abs(d - h), b = h > d ? 0 : 1;
          if (f < c && (p = f, f = c, c = p), v >= ks) return s(f, b) + (c ? s(c, 1 - b) : "") + "Z";
          var p, m, _, x, y = 0, w = 0, E, C, k, S, N, L, B, D, $ = [];
          if ((x = (+u.apply(this, arguments) || 0) / 2) && (_ = r === Ur ? Math.sqrt(c * c + f * f) : +r.apply(this, arguments), b || (w *= -1), f && (w = qe(_ / f * Math.sin(x))), c && (y = qe(_ / c * Math.sin(x)))), f) {
            E = f * Math.cos(h + w), C = f * Math.sin(h + w), k = f * Math.cos(d - w), S = f * Math.sin(d - w);
            var A = Math.abs(d - h - 2 * w) <= ht ? 0 : 1;
            if (w && jr(E, C, k, S) === b ^ A) {
              var R = (h + d) / 2;
              E = f * Math.cos(R), C = f * Math.sin(R), k = S = null;
            }
          } else
            E = C = 0;
          if (c) {
            N = c * Math.cos(d - y), L = c * Math.sin(d - y), B = c * Math.cos(h + y), D = c * Math.sin(h + y);
            var q = Math.abs(h - d + 2 * y) <= ht ? 0 : 1;
            if (y && jr(N, L, B, D) === 1 - b ^ q) {
              var z = (h + d) / 2;
              N = c * Math.cos(z), L = c * Math.sin(z), B = D = null;
            }
          } else
            N = L = 0;
          if (v > U && (p = Math.min(Math.abs(f - c) / 2, +n.apply(this, arguments))) > 1e-3) {
            m = c < f ^ b ? 0 : 1;
            var P = p, H = p;
            if (v < ht) {
              var nt = B == null ? [N, L] : k == null ? [E, C] : Ui([E, C], [B, D], [k, S], [N, L]), dt = E - nt[0], St = C - nt[1], At = k - nt[0], Gt = S - nt[1], Jt = 1 / Math.sin(Math.acos((dt * At + St * Gt) / (Math.sqrt(dt * dt + St * St) * Math.sqrt(At * At + Gt * Gt))) / 2), Vt = Math.sqrt(nt[0] * nt[0] + nt[1] * nt[1]);
              H = Math.min(p, (c - Vt) / (Jt - 1)), P = Math.min(p, (f - Vt) / (Jt + 1));
            }
            if (k != null) {
              var ne = Hr(B == null ? [N, L] : [B, D], [E, C], f, P, b), Ut = Hr([k, S], [N, L], f, P, b);
              p === P ? $.push("M", ne[0], "A", P, ",", P, " 0 0,", m, " ", ne[1], "A", f, ",", f, " 0 ", 1 - b ^ jr(ne[1][0], ne[1][1], Ut[1][0], Ut[1][1]), ",", b, " ", Ut[1], "A", P, ",", P, " 0 0,", m, " ", Ut[0]) : $.push("M", ne[0], "A", P, ",", P, " 0 1,", m, " ", Ut[0]);
            } else
              $.push("M", E, ",", C);
            if (B != null) {
              var re = Hr([E, C], [B, D], c, -H, b), un = Hr([N, L], k == null ? [E, C] : [k, S], c, -H, b);
              p === H ? $.push("L", un[0], "A", H, ",", H, " 0 0,", m, " ", un[1], "A", c, ",", c, " 0 ", b ^ jr(un[1][0], un[1][1], re[1][0], re[1][1]), ",", 1 - b, " ", re[1], "A", H, ",", H, " 0 0,", m, " ", re[0]) : $.push("L", un[0], "A", H, ",", H, " 0 0,", m, " ", re[0]);
            } else
              $.push("L", N, ",", L);
          } else
            $.push("M", E, ",", C), k != null && $.push("A", f, ",", f, " 0 ", A, ",", b, " ", k, ",", S), $.push("L", N, ",", L), B != null && $.push("A", c, ",", c, " 0 ", q, ",", 1 - b, " ", B, ",", D);
          return $.push("Z"), $.join("");
        }
        function s(c, f) {
          return "M0," + c + "A" + c + "," + c + " 0 1," + f + " 0," + -c + "A" + c + "," + c + " 0 1," + f + " 0," + c;
        }
        return a.innerRadius = function(c) {
          return arguments.length ? (t = Et(c), a) : t;
        }, a.outerRadius = function(c) {
          return arguments.length ? (e = Et(c), a) : e;
        }, a.cornerRadius = function(c) {
          return arguments.length ? (n = Et(c), a) : n;
        }, a.padRadius = function(c) {
          return arguments.length ? (r = c == Ur ? Ur : Et(c), a) : r;
        }, a.startAngle = function(c) {
          return arguments.length ? (i = Et(c), a) : i;
        }, a.endAngle = function(c) {
          return arguments.length ? (o = Et(c), a) : o;
        }, a.padAngle = function(c) {
          return arguments.length ? (u = Et(c), a) : u;
        }, a.centroid = function() {
          var c = (+t.apply(this, arguments) + +e.apply(this, arguments)) / 2, f = (+i.apply(this, arguments) + +o.apply(this, arguments)) / 2 - Lt;
          return [Math.cos(f) * c, Math.sin(f) * c];
        }, a;
      };
      var Ur = "auto";
      function Uc(t) {
        return t.innerRadius;
      }
      function jc(t) {
        return t.outerRadius;
      }
      function Pu(t) {
        return t.startAngle;
      }
      function qu(t) {
        return t.endAngle;
      }
      function Hc(t) {
        return t && t.padAngle;
      }
      function jr(t, e, n, r) {
        return (t - n) * e - (e - r) * t > 0 ? 0 : 1;
      }
      function Hr(t, e, n, r, i) {
        var o = t[0] - e[0], u = t[1] - e[1], a = (i ? r : -r) / Math.sqrt(o * o + u * u), s = a * u, c = -a * o, f = t[0] + s, h = t[1] + c, d = e[0] + s, v = e[1] + c, b = (f + d) / 2, p = (h + v) / 2, m = d - f, _ = v - h, x = m * m + _ * _, y = n - r, w = f * v - d * h, E = (_ < 0 ? -1 : 1) * Math.sqrt(Math.max(0, y * y * x - w * w)), C = (w * _ - m * E) / x, k = (-w * m - _ * E) / x, S = (w * _ + m * E) / x, N = (-w * m + _ * E) / x, L = C - b, B = k - p, D = S - b, $ = N - p;
        return L * L + B * B > D * D + $ * $ && (C = S, k = N), [[C - s, k - c], [C * n / y, k * n / y]];
      }
      function Du(t) {
        var e = Sn, n = Un, r = In, i = ge, o = i.key, u = 0.7;
        function a(s) {
          var c = [], f = [], h = -1, d = s.length, v, b = Et(e), p = Et(n);
          function m() {
            c.push("M", i(t(f), u));
          }
          for (; ++h < d; )
            r.call(this, v = s[h], h) ? f.push([+b.call(this, v, h), +p.call(this, v, h)]) : f.length && (m(), f = []);
          return f.length && m(), c.length ? c.join("") : null;
        }
        return a.x = function(s) {
          return arguments.length ? (e = s, a) : e;
        }, a.y = function(s) {
          return arguments.length ? (n = s, a) : n;
        }, a.defined = function(s) {
          return arguments.length ? (r = s, a) : r;
        }, a.interpolate = function(s) {
          return arguments.length ? (typeof s == "function" ? o = i = s : o = (i = oo.get(s) || ge).key, a) : o;
        }, a.tension = function(s) {
          return arguments.length ? (u = s, a) : u;
        }, a;
      }
      l.svg.line = function() {
        return Du(Tt);
      };
      var oo = l.map({
        linear: ge,
        "linear-closed": $u,
        step: Gc,
        "step-before": ao,
        "step-after": uo,
        basis: Fu,
        "basis-open": Xc,
        "basis-closed": Zc,
        bundle: Qc,
        cardinal: Wc,
        "cardinal-open": Vc,
        "cardinal-closed": Yc,
        monotone: tf
      });
      oo.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function ge(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function $u(t) {
        return t.join("L") + "Z";
      }
      function Gc(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r[0] + (r = t[e])[0]) / 2, "V", r[1]);
        return n > 1 && i.push("H", r[0]), i.join("");
      }
      function ao(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("V", (r = t[e])[1], "H", r[0]);
        return i.join("");
      }
      function uo(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r = t[e])[0], "V", r[1]);
        return i.join("");
      }
      function Vc(t, e) {
        return t.length < 4 ? ge(t) : t[1] + Gr(t.slice(1, -1), so(t, e));
      }
      function Yc(t, e) {
        return t.length < 3 ? $u(t) : t[0] + Gr((t.push(t[0]), t), so([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function Wc(t, e) {
        return t.length < 3 ? ge(t) : t[0] + Gr(t, so(t, e));
      }
      function Gr(t, e) {
        if (e.length < 1 || t.length != e.length && t.length != e.length + 2)
          return ge(t);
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
      function so(t, e) {
        for (var n = [], r = (1 - e) / 2, i, o = t[0], u = t[1], a = 1, s = t.length; ++a < s; )
          i = o, o = u, u = t[a], n.push([r * (u[0] - i[0]), r * (u[1] - i[1])]);
        return n;
      }
      function Fu(t) {
        if (t.length < 3) return ge(t);
        var e = 1, n = t.length, r = t[0], i = r[0], o = r[1], u = [i, i, i, (r = t[1])[0]], a = [o, o, o, r[1]], s = [i, ",", o, "L", ae(Oe, u), ",", ae(Oe, a)];
        for (t.push(t[n - 1]); ++e <= n; )
          r = t[e], u.shift(), u.push(r[0]), a.shift(), a.push(r[1]), lo(s, u, a);
        return t.pop(), s.push("L", r), s.join("");
      }
      function Xc(t) {
        if (t.length < 4) return ge(t);
        for (var e = [], n = -1, r = t.length, i, o = [0], u = [0]; ++n < 3; )
          i = t[n], o.push(i[0]), u.push(i[1]);
        for (e.push(ae(Oe, o) + "," + ae(Oe, u)), --n; ++n < r; )
          i = t[n], o.shift(), o.push(i[0]), u.shift(), u.push(i[1]), lo(e, o, u);
        return e.join("");
      }
      function Zc(t) {
        for (var e, n = -1, r = t.length, i = r + 4, o, u = [], a = []; ++n < 4; )
          o = t[n % r], u.push(o[0]), a.push(o[1]);
        for (e = [ae(Oe, u), ",", ae(Oe, a)], --n; ++n < i; )
          o = t[n % r], u.shift(), u.push(o[0]), a.shift(), a.push(o[1]), lo(e, u, a);
        return e.join("");
      }
      function Qc(t, e) {
        var n = t.length - 1;
        if (n)
          for (var r = t[0][0], i = t[0][1], o = t[n][0] - r, u = t[n][1] - i, a = -1, s, c; ++a <= n; )
            s = t[a], c = a / n, s[0] = e * s[0] + (1 - e) * (r + c * o), s[1] = e * s[1] + (1 - e) * (i + c * u);
        return Fu(t);
      }
      function ae(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var Iu = [0, 2 / 3, 1 / 3, 0], Bu = [0, 1 / 3, 2 / 3, 0], Oe = [0, 1 / 6, 2 / 3, 1 / 6];
      function lo(t, e, n) {
        t.push("C", ae(Iu, e), ",", ae(Iu, n), ",", ae(Bu, e), ",", ae(Bu, n), ",", ae(Oe, e), ",", ae(Oe, n));
      }
      function co(t, e) {
        return (e[1] - t[1]) / (e[0] - t[0]);
      }
      function Kc(t) {
        for (var e = 0, n = t.length - 1, r = [], i = t[0], o = t[1], u = r[0] = co(i, o); ++e < n; )
          r[e] = (u + (u = co(i = o, o = t[e + 1]))) / 2;
        return r[e] = u, r;
      }
      function Jc(t) {
        for (var e = [], n, r, i, o, u = Kc(t), a = -1, s = t.length - 1; ++a < s; )
          n = co(t[a], t[a + 1]), V(n) < U ? u[a] = u[a + 1] = 0 : (r = u[a] / n, i = u[a + 1] / n, o = r * r + i * i, o > 9 && (o = n * 3 / Math.sqrt(o), u[a] = o * r, u[a + 1] = o * i));
        for (a = -1; ++a <= s; )
          o = (t[Math.min(s, a + 1)][0] - t[Math.max(0, a - 1)][0]) / (6 * (1 + u[a] * u[a])), e.push([o || 0, u[a] * o || 0]);
        return e;
      }
      function tf(t) {
        return t.length < 3 ? ge(t) : t[0] + Gr(t, Jc(t));
      }
      l.svg.line.radial = function() {
        var t = Du(Ou);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function Ou(t) {
        for (var e, n = -1, r = t.length, i, o; ++n < r; )
          e = t[n], i = e[0], o = e[1] - Lt, e[0] = i * Math.cos(o), e[1] = i * Math.sin(o);
        return t;
      }
      function Uu(t) {
        var e = Sn, n = Sn, r = 0, i = Un, o = In, u = ge, a = u.key, s = u, c = "L", f = 0.7;
        function h(d) {
          var v = [], b = [], p = [], m = -1, _ = d.length, x, y = Et(e), w = Et(r), E = e === n ? function() {
            return k;
          } : Et(n), C = r === i ? function() {
            return S;
          } : Et(i), k, S;
          function N() {
            v.push("M", u(t(p), f), c, s(t(b.reverse()), f), "Z");
          }
          for (; ++m < _; )
            o.call(this, x = d[m], m) ? (b.push([k = +y.call(this, x, m), S = +w.call(this, x, m)]), p.push([+E.call(this, x, m), +C.call(this, x, m)])) : b.length && (N(), b = [], p = []);
          return b.length && N(), v.length ? v.join("") : null;
        }
        return h.x = function(d) {
          return arguments.length ? (e = n = d, h) : n;
        }, h.x0 = function(d) {
          return arguments.length ? (e = d, h) : e;
        }, h.x1 = function(d) {
          return arguments.length ? (n = d, h) : n;
        }, h.y = function(d) {
          return arguments.length ? (r = i = d, h) : i;
        }, h.y0 = function(d) {
          return arguments.length ? (r = d, h) : r;
        }, h.y1 = function(d) {
          return arguments.length ? (i = d, h) : i;
        }, h.defined = function(d) {
          return arguments.length ? (o = d, h) : o;
        }, h.interpolate = function(d) {
          return arguments.length ? (typeof d == "function" ? a = u = d : a = (u = oo.get(d) || ge).key, s = u.reverse || u, c = u.closed ? "M" : "L", h) : a;
        }, h.tension = function(d) {
          return arguments.length ? (f = d, h) : f;
        }, h;
      }
      ao.reverse = uo, uo.reverse = ao, l.svg.area = function() {
        return Uu(Tt);
      }, l.svg.area.radial = function() {
        var t = Uu(Ou);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, l.svg.chord = function() {
        var t = $i, e = Fi, n = ef, r = Pu, i = qu;
        function o(f, h) {
          var d = u(this, t, f, h), v = u(this, e, f, h);
          return "M" + d.p0 + s(d.r, d.p1, d.a1 - d.a0) + (a(d, v) ? c(d.r, d.p1, d.r, d.p0) : c(d.r, d.p1, v.r, v.p0) + s(v.r, v.p1, v.a1 - v.a0) + c(v.r, v.p1, d.r, d.p0)) + "Z";
        }
        function u(f, h, d, v) {
          var b = h.call(f, d, v), p = n.call(f, b, v), m = r.call(f, b, v) - Lt, _ = i.call(f, b, v) - Lt;
          return {
            r: p,
            a0: m,
            a1: _,
            p0: [p * Math.cos(m), p * Math.sin(m)],
            p1: [p * Math.cos(_), p * Math.sin(_)]
          };
        }
        function a(f, h) {
          return f.a0 == h.a0 && f.a1 == h.a1;
        }
        function s(f, h, d) {
          return "A" + f + "," + f + " 0 " + +(d > ht) + ",1 " + h;
        }
        function c(f, h, d, v) {
          return "Q 0,0 " + v;
        }
        return o.radius = function(f) {
          return arguments.length ? (n = Et(f), o) : n;
        }, o.source = function(f) {
          return arguments.length ? (t = Et(f), o) : t;
        }, o.target = function(f) {
          return arguments.length ? (e = Et(f), o) : e;
        }, o.startAngle = function(f) {
          return arguments.length ? (r = Et(f), o) : r;
        }, o.endAngle = function(f) {
          return arguments.length ? (i = Et(f), o) : i;
        }, o;
      };
      function ef(t) {
        return t.radius;
      }
      l.svg.diagonal = function() {
        var t = $i, e = Fi, n = ju;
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
          return arguments.length ? (t = Et(i), r) : t;
        }, r.target = function(i) {
          return arguments.length ? (e = Et(i), r) : e;
        }, r.projection = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r;
      };
      function ju(t) {
        return [t.x, t.y];
      }
      l.svg.diagonal.radial = function() {
        var t = l.svg.diagonal(), e = ju, n = t.projection;
        return t.projection = function(r) {
          return arguments.length ? n(nf(e = r)) : e;
        }, t;
      };
      function nf(t) {
        return function() {
          var e = t.apply(this, arguments), n = e[0], r = e[1] - Lt;
          return [n * Math.cos(r), n * Math.sin(r)];
        };
      }
      l.svg.symbol = function() {
        var t = of, e = rf;
        function n(r, i) {
          return (Gu.get(t.call(this, r, i)) || Hu)(e.call(this, r, i));
        }
        return n.type = function(r) {
          return arguments.length ? (t = Et(r), n) : t;
        }, n.size = function(r) {
          return arguments.length ? (e = Et(r), n) : e;
        }, n;
      };
      function rf() {
        return 64;
      }
      function of() {
        return "circle";
      }
      function Hu(t) {
        var e = Math.sqrt(t / ht);
        return "M0," + e + "A" + e + "," + e + " 0 1,1 0," + -e + "A" + e + "," + e + " 0 1,1 0," + e + "Z";
      }
      var Gu = l.map({
        circle: Hu,
        cross: function(t) {
          var e = Math.sqrt(t / 5) / 2;
          return "M" + -3 * e + "," + -e + "H" + -e + "V" + -3 * e + "H" + e + "V" + -e + "H" + 3 * e + "V" + e + "H" + e + "V" + 3 * e + "H" + -e + "V" + e + "H" + -3 * e + "Z";
        },
        diamond: function(t) {
          var e = Math.sqrt(t / (2 * Vu)), n = e * Vu;
          return "M0," + -e + "L" + n + ",0 0," + e + " " + -n + ",0Z";
        },
        square: function(t) {
          var e = Math.sqrt(t) / 2;
          return "M" + -e + "," + -e + "L" + e + "," + -e + " " + e + "," + e + " " + -e + "," + e + "Z";
        },
        "triangle-down": function(t) {
          var e = Math.sqrt(t / Vr), n = e * Vr / 2;
          return "M0," + n + "L" + e + "," + -n + " " + -e + "," + -n + "Z";
        },
        "triangle-up": function(t) {
          var e = Math.sqrt(t / Vr), n = e * Vr / 2;
          return "M0," + -n + "L" + e + "," + n + " " + -e + "," + n + "Z";
        }
      });
      l.svg.symbolTypes = Gu.keys();
      var Vr = Math.sqrt(3), Vu = Math.tan(30 * st);
      wt.transition = function(t) {
        for (var e = on || ++Wu, n = ho(t), r = [], i, o, u = Wr || {
          time: Date.now(),
          ease: ql,
          delay: 0,
          duration: 250
        }, a = -1, s = this.length; ++a < s; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, h = c.length; ++f < h; )
            (o = c[f]) && Xr(o, f, n, e, u), i.push(o);
        }
        return Zn(r, n, e);
      }, wt.interrupt = function(t) {
        return this.each(t == null ? Yr : Yu(ho(t)));
      };
      var Yr = Yu(ho());
      function Yu(t) {
        return function() {
          var e, n, r;
          (e = this[t]) && (r = e[n = e.active]) && (r.timer.c = null, r.timer.t = NaN, --e.count ? delete e[n] : delete this[t], e.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
        };
      }
      function Zn(t, e, n) {
        return gn(t, Dt), t.namespace = e, t.id = n, t;
      }
      var Dt = [], Wu = 0, on, Wr;
      Dt.call = wt.call, Dt.empty = wt.empty, Dt.node = wt.node, Dt.size = wt.size, l.transition = function(t, e) {
        return t && t.transition ? on ? t.transition(e) : t : l.selection().transition(t);
      }, l.transition.prototype = Dt, Dt.select = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, u;
        t = vn(t);
        for (var a = -1, s = this.length; ++a < s; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, h = c.length; ++f < h; )
            (u = c[f]) && (o = t.call(u, u.__data__, f, a)) ? ("__data__" in u && (o.__data__ = u.__data__), Xr(o, f, n, e, u[n][e]), i.push(o)) : i.push(null);
        }
        return Zn(r, n, e);
      }, Dt.selectAll = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, u, a, s;
        t = Jn(t);
        for (var c = -1, f = this.length; ++c < f; )
          for (var h = this[c], d = -1, v = h.length; ++d < v; )
            if (u = h[d]) {
              s = u[n][e], o = t.call(u, u.__data__, d, c), r.push(i = []);
              for (var b = -1, p = o.length; ++b < p; )
                (a = o[b]) && Xr(a, b, n, e, s), i.push(a);
            }
        return Zn(r, n, e);
      }, Dt.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = Ro(t));
        for (var o = 0, u = this.length; o < u; o++) {
          e.push(n = []);
          for (var r = this[o], a = 0, s = r.length; a < s; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return Zn(e, this.namespace, this.id);
      }, Dt.tween = function(t, e) {
        var n = this.id, r = this.namespace;
        return arguments.length < 2 ? this.node()[r][n].tween.get(t) : ke(this, e == null ? function(i) {
          i[r][n].tween.remove(t);
        } : function(i) {
          i[r][n].tween.set(t, e);
        });
      };
      function fo(t, e, n, r) {
        var i = t.id, o = t.namespace;
        return ke(t, typeof n == "function" ? function(u, a, s) {
          u[o][i].tween.set(e, r(n.call(u, u.__data__, a, s)));
        } : (n = r(n), function(u) {
          u[o][i].tween.set(e, n);
        }));
      }
      Dt.attr = function(t, e) {
        if (arguments.length < 2) {
          for (e in t) this.attr(e, t[e]);
          return this;
        }
        var n = t == "transform" ? lu : rn, r = l.ns.qualify(t);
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
        return fo(this, "attr." + t, e, r.local ? a : u);
      }, Dt.attrTween = function(t, e) {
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
      }, Dt.style = function(t, e, n) {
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
            var a = ft(this).getComputedStyle(this, null).getPropertyValue(t), s;
            return a !== u && (s = rn(a, u), function(c) {
              this.style.setProperty(t, s(c), n);
            });
          });
        }
        return fo(this, "style." + t, e, o);
      }, Dt.styleTween = function(t, e, n) {
        arguments.length < 3 && (n = "");
        function r(i, o) {
          var u = e.call(this, i, o, ft(this).getComputedStyle(this, null).getPropertyValue(t));
          return u && function(a) {
            this.style.setProperty(t, u(a), n);
          };
        }
        return this.tween("style." + t, r);
      }, Dt.text = function(t) {
        return fo(this, "text", t, af);
      };
      function af(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      Dt.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var e;
          this[t].count < 2 && (e = this.parentNode) && e.removeChild(this);
        });
      }, Dt.ease = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].ease : (typeof t != "function" && (t = l.ease.apply(l, arguments)), ke(this, function(r) {
          r[n][e].ease = t;
        }));
      }, Dt.delay = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].delay : ke(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].delay = +t.call(r, r.__data__, i, o);
        } : (t = +t, function(r) {
          r[n][e].delay = t;
        }));
      }, Dt.duration = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].duration : ke(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].duration = Math.max(1, t.call(r, r.__data__, i, o));
        } : (t = Math.max(1, t), function(r) {
          r[n][e].duration = t;
        }));
      }, Dt.each = function(t, e) {
        var n = this.id, r = this.namespace;
        if (arguments.length < 2) {
          var i = Wr, o = on;
          try {
            on = n, ke(this, function(u, a, s) {
              Wr = u[r][n], t.call(u, u.__data__, a, s);
            });
          } finally {
            Wr = i, on = o;
          }
        } else
          ke(this, function(u) {
            var a = u[r][n];
            (a.event || (a.event = l.dispatch("start", "end", "interrupt"))).on(t, e);
          });
        return this;
      }, Dt.transition = function() {
        for (var t = this.id, e = ++Wu, n = this.namespace, r = [], i, o, u, a, s = 0, c = this.length; s < c; s++) {
          r.push(i = []);
          for (var o = this[s], f = 0, h = o.length; f < h; f++)
            (u = o[f]) && (a = u[n][t], Xr(u, f, n, e, {
              time: a.time,
              ease: a.ease,
              delay: a.delay + a.duration,
              duration: a.duration
            })), i.push(u);
        }
        return Zn(r, n, e);
      };
      function ho(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function Xr(t, e, n, r, i) {
        var o = t[n] || (t[n] = {
          active: 0,
          count: 0
        }), u = o[r], a, s, c, f, h;
        function d(p) {
          var m = u.delay;
          if (s.t = m + a, m <= p) return v(p - m);
          s.c = v;
        }
        function v(p) {
          var m = o.active, _ = o[m];
          _ && (_.timer.c = null, _.timer.t = NaN, --o.count, delete o[m], _.event && _.event.interrupt.call(t, t.__data__, _.index));
          for (var x in o)
            if (+x < r) {
              var y = o[x];
              y.timer.c = null, y.timer.t = NaN, --o.count, delete o[x];
            }
          s.c = b, hr(function() {
            return s.c && b(p || 1) && (s.c = null, s.t = NaN), 1;
          }, 0, a), o.active = r, u.event && u.event.start.call(t, t.__data__, e), h = [], u.tween.forEach(function(w, E) {
            (E = E.call(t, t.__data__, e)) && h.push(E);
          }), f = u.ease, c = u.duration;
        }
        function b(p) {
          for (var m = p / c, _ = f(m), x = h.length; x > 0; )
            h[--x].call(t, _);
          if (m >= 1)
            return u.event && u.event.end.call(t, t.__data__, e), --o.count ? delete o[r] : delete t[n], 1;
        }
        u || (a = i.time, s = hr(d, 0, a), u = o[r] = {
          tween: new _t(),
          time: a,
          timer: s,
          delay: i.delay,
          duration: i.duration,
          ease: i.ease,
          index: e
        }, i = null, ++o.count);
      }
      l.svg.axis = function() {
        var t = l.scale.linear(), e = Xu, n = 6, r = 6, i = 3, o = [10], u = null, a;
        function s(c) {
          c.each(function() {
            var f = l.select(this), h = this.__chart__ || t, d = this.__chart__ = t.copy(), v = u ?? (d.ticks ? d.ticks.apply(d, o) : d.domain()), b = a ?? (d.tickFormat ? d.tickFormat.apply(d, o) : Tt), p = f.selectAll(".tick").data(v, d), m = p.enter().insert("g", ".domain").attr("class", "tick").style("opacity", U), _ = l.transition(p.exit()).style("opacity", U).remove(), x = l.transition(p.order()).style("opacity", 1), y = Math.max(n, 0) + i, w, E = Fr(d), C = f.selectAll(".domain").data([0]), k = (C.enter().append("path").attr("class", "domain"), l.transition(C));
            m.append("line"), m.append("text");
            var S = m.select("line"), N = x.select("line"), L = p.select("text").text(b), B = m.select("text"), D = x.select("text"), $ = e === "top" || e === "left" ? -1 : 1, A, R, q, z;
            if (e === "bottom" || e === "top" ? (w = sf, A = "x", q = "y", R = "x2", z = "y2", L.attr("dy", $ < 0 ? "0em" : ".71em").style("text-anchor", "middle"), k.attr("d", "M" + E[0] + "," + $ * r + "V0H" + E[1] + "V" + $ * r)) : (w = lf, A = "y", q = "x", R = "y2", z = "x2", L.attr("dy", ".32em").style("text-anchor", $ < 0 ? "end" : "start"), k.attr("d", "M" + $ * r + "," + E[0] + "H0V" + E[1] + "H" + $ * r)), S.attr(z, $ * n), B.attr(q, $ * y), N.attr(R, 0).attr(z, $ * n), D.attr(A, 0).attr(q, $ * y), d.rangeBand) {
              var P = d, H = P.rangeBand() / 2;
              h = d = function(nt) {
                return P(nt) + H;
              };
            } else h.rangeBand ? h = d : _.call(w, d, h);
            m.call(w, h, d), x.call(w, d, d);
          });
        }
        return s.scale = function(c) {
          return arguments.length ? (t = c, s) : t;
        }, s.orient = function(c) {
          return arguments.length ? (e = c in uf ? c + "" : Xu, s) : e;
        }, s.ticks = function() {
          return arguments.length ? (o = T(arguments), s) : o;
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
      var Xu = "bottom", uf = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function sf(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(" + (isFinite(i) ? i : n(r)) + ",0)";
        });
      }
      function lf(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(0," + (isFinite(i) ? i : n(r)) + ")";
        });
      }
      l.svg.brush = function() {
        var t = Ge(f, "brushstart", "brush", "brushend"), e = null, n = null, r = [0, 0], i = [0, 0], o, u, a = !0, s = !0, c = po[0];
        function f(p) {
          p.each(function() {
            var m = l.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", b).on("touchstart.brush", b), _ = m.selectAll(".background").data([0]);
            _.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), m.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var x = m.selectAll(".resize").data(c, Tt);
            x.exit().remove(), x.enter().append("g").attr("class", function(C) {
              return "resize " + C;
            }).style("cursor", function(C) {
              return cf[C];
            }).append("rect").attr("x", function(C) {
              return /[ew]$/.test(C) ? -3 : null;
            }).attr("y", function(C) {
              return /^[ns]/.test(C) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), x.style("display", f.empty() ? "none" : null);
            var y = l.transition(m), w = l.transition(_), E;
            e && (E = Fr(e), w.attr("x", E[0]).attr("width", E[1] - E[0]), d(y)), n && (E = Fr(n), w.attr("y", E[0]).attr("height", E[1] - E[0]), v(y)), h(y);
          });
        }
        f.event = function(p) {
          p.each(function() {
            var m = t.of(this, arguments), _ = {
              x: r,
              y: i,
              i: o,
              j: u
            }, x = this.__chart__ || _;
            this.__chart__ = _, on ? l.select(this).transition().each("start.brush", function() {
              o = x.i, u = x.j, r = x.x, i = x.y, m({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var y = $r(r, _.x), w = $r(i, _.y);
              return o = u = null, function(E) {
                r = _.x = y(E), i = _.y = w(E), m({
                  type: "brush",
                  mode: "resize"
                });
              };
            }).each("end.brush", function() {
              o = _.i, u = _.j, m({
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
        function h(p) {
          p.selectAll(".resize").attr("transform", function(m) {
            return "translate(" + r[+/e$/.test(m)] + "," + i[+/^s/.test(m)] + ")";
          });
        }
        function d(p) {
          p.select(".extent").attr("x", r[0]), p.selectAll(".extent,.n>rect,.s>rect").attr("width", r[1] - r[0]);
        }
        function v(p) {
          p.select(".extent").attr("y", i[0]), p.selectAll(".extent,.e>rect,.w>rect").attr("height", i[1] - i[0]);
        }
        function b() {
          var p = this, m = l.select(l.event.target), _ = t.of(p, arguments), x = l.select(p), y = m.datum(), w = !/^(n|s)$/.test(y) && e, E = !/^(e|w)$/.test(y) && n, C = m.classed("extent"), k = tr(p), S, N = l.mouse(p), L, B = l.select(ft(p)).on("keydown.brush", A).on("keyup.brush", R);
          if (l.event.changedTouches ? B.on("touchmove.brush", q).on("touchend.brush", P) : B.on("mousemove.brush", q).on("mouseup.brush", P), x.interrupt().selectAll("*").interrupt(), C)
            N[0] = r[0] - N[0], N[1] = i[0] - N[1];
          else if (y) {
            var D = +/w$/.test(y), $ = +/^n/.test(y);
            L = [r[1 - D] - N[0], i[1 - $] - N[1]], N[0] = r[D], N[1] = i[$];
          } else l.event.altKey && (S = N.slice());
          x.style("pointer-events", "none").selectAll(".resize").style("display", null), l.select("body").style("cursor", m.style("cursor")), _({
            type: "brushstart"
          }), q();
          function A() {
            l.event.keyCode == 32 && (C || (S = null, N[0] -= r[1], N[1] -= i[1], C = 2), te());
          }
          function R() {
            l.event.keyCode == 32 && C == 2 && (N[0] += r[1], N[1] += i[1], C = 0, te());
          }
          function q() {
            var H = l.mouse(p), nt = !1;
            L && (H[0] += L[0], H[1] += L[1]), C || (l.event.altKey ? (S || (S = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), N[0] = r[+(H[0] < S[0])], N[1] = i[+(H[1] < S[1])]) : S = null), w && z(H, e, 0) && (d(x), nt = !0), E && z(H, n, 1) && (v(x), nt = !0), nt && (h(x), _({
              type: "brush",
              mode: C ? "move" : "resize"
            }));
          }
          function z(H, nt, dt) {
            var St = Fr(nt), At = St[0], Gt = St[1], Jt = N[dt], Vt = dt ? i : r, ne = Vt[1] - Vt[0], Ut, re;
            if (C && (At -= Jt, Gt -= ne + Jt), Ut = (dt ? s : a) ? Math.max(At, Math.min(Gt, H[dt])) : H[dt], C ? re = (Ut += Jt) + ne : (S && (Jt = Math.max(At, Math.min(Gt, 2 * S[dt] - Ut))), Jt < Ut ? (re = Ut, Ut = Jt) : re = Jt), Vt[0] != Ut || Vt[1] != re)
              return dt ? u = null : o = null, Vt[0] = Ut, Vt[1] = re, !0;
          }
          function P() {
            q(), x.style("pointer-events", "all").selectAll(".resize").style("display", f.empty() ? "none" : null), l.select("body").style("cursor", null), B.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), k(), _({
              type: "brushend"
            });
          }
        }
        return f.x = function(p) {
          return arguments.length ? (e = p, c = po[!e << 1 | !n], f) : e;
        }, f.y = function(p) {
          return arguments.length ? (n = p, c = po[!e << 1 | !n], f) : n;
        }, f.clamp = function(p) {
          return arguments.length ? (e && n ? (a = !!p[0], s = !!p[1]) : e ? a = !!p : n && (s = !!p), f) : e && n ? [a, s] : e ? a : n ? s : null;
        }, f.extent = function(p) {
          var m, _, x, y, w;
          return arguments.length ? (e && (m = p[0], _ = p[1], n && (m = m[0], _ = _[0]), o = [m, _], e.invert && (m = e(m), _ = e(_)), _ < m && (w = m, m = _, _ = w), (m != r[0] || _ != r[1]) && (r = [m, _])), n && (x = p[0], y = p[1], e && (x = x[1], y = y[1]), u = [x, y], n.invert && (x = n(x), y = n(y)), y < x && (w = x, x = y, y = w), (x != i[0] || y != i[1]) && (i = [x, y])), f) : (e && (o ? (m = o[0], _ = o[1]) : (m = r[0], _ = r[1], e.invert && (m = e.invert(m), _ = e.invert(_)), _ < m && (w = m, m = _, _ = w))), n && (u ? (x = u[0], y = u[1]) : (x = i[0], y = i[1], n.invert && (x = n.invert(x), y = n.invert(y)), y < x && (w = x, x = y, y = w))), e && n ? [[m, x], [_, y]] : e ? [m, _] : n && [x, y]);
        }, f.clear = function() {
          return f.empty() || (r = [0, 0], i = [0, 0], o = u = null), f;
        }, f.empty = function() {
          return !!e && r[0] == r[1] || !!n && i[0] == i[1];
        }, l.rebind(f, t, "on");
      };
      var cf = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, po = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], go = Y.format = oa.timeFormat, Zu = go.utc, Qu = Zu("%Y-%m-%dT%H:%M:%S.%LZ");
      go.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? mo : Qu;
      function mo(t) {
        return t.toISOString();
      }
      mo.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, mo.toString = Qu.toString, Y.second = Ze(function(t) {
        return new Ot(Math.floor(t / 1e3) * 1e3);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), Y.seconds = Y.second.range, Y.seconds.utc = Y.second.utc.range, Y.minute = Ze(function(t) {
        return new Ot(Math.floor(t / 6e4) * 6e4);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), Y.minutes = Y.minute.range, Y.minutes.utc = Y.minute.utc.range, Y.hour = Ze(function(t) {
        var e = t.getTimezoneOffset() / 60;
        return new Ot((Math.floor(t / 36e5 - e) + e) * 36e5);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 36e5);
      }, function(t) {
        return t.getHours();
      }), Y.hours = Y.hour.range, Y.hours.utc = Y.hour.utc.range, Y.month = Ze(function(t) {
        return t = Y.day(t), t.setDate(1), t;
      }, function(t, e) {
        t.setMonth(t.getMonth() + e);
      }, function(t) {
        return t.getMonth();
      }), Y.months = Y.month.range, Y.months.utc = Y.month.utc.range;
      function vo(t, e, n) {
        function r(o) {
          return t(o);
        }
        r.invert = function(o) {
          return an(t.invert(o));
        }, r.domain = function(o) {
          return arguments.length ? (t.domain(o), r) : t.domain().map(an);
        };
        function i(o, u) {
          var a = o[1] - o[0], s = a / u, c = l.bisect(Zr, s);
          return c == Zr.length ? [e.year, Tn(o.map(function(f) {
            return f / 31536e6;
          }), u)[2]] : c ? e[s / Zr[c - 1] < Zr[c] / s ? c - 1 : c] : [hf, Tn(o, u)[2]];
        }
        return r.nice = function(o, u) {
          var a = r.domain(), s = Nn(a), c = o == null ? i(s, 10) : typeof o == "number" && i(s, o);
          c && (o = c[0], u = c[1]);
          function f(h) {
            return !isNaN(h) && !o.range(h, an(+h + 1), u).length;
          }
          return r.domain(Ir(a, u > 1 ? {
            floor: function(h) {
              for (; f(h = o.floor(h)); ) h = an(h - 1);
              return h;
            },
            ceil: function(h) {
              for (; f(h = o.ceil(h)); ) h = an(+h + 1);
              return h;
            }
          } : o));
        }, r.ticks = function(o, u) {
          var a = Nn(r.domain()), s = o == null ? i(a, 10) : typeof o == "number" ? i(a, o) : !o.range && [{
            range: o
          }, u];
          return s && (o = s[0], u = s[1]), o.range(a[0], an(+a[1] + 1), u < 1 ? 1 : u);
        }, r.tickFormat = function() {
          return n;
        }, r.copy = function() {
          return vo(t.copy(), e, n);
        }, no(r, t);
      }
      function an(t) {
        return new Date(t);
      }
      var Zr = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], _o = [[Y.second, 1], [Y.second, 5], [Y.second, 15], [Y.second, 30], [Y.minute, 1], [Y.minute, 5], [Y.minute, 15], [Y.minute, 30], [Y.hour, 1], [Y.hour, 3], [Y.hour, 6], [Y.hour, 12], [Y.day, 1], [Y.day, 2], [Y.week, 1], [Y.month, 1], [Y.month, 3], [Y.year, 1]], ff = go.multi([[".%L", function(t) {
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
      }], ["%Y", In]]), hf = {
        range: function(t, e, n) {
          return l.range(Math.ceil(t / n) * n, +e, n).map(an);
        },
        floor: Tt,
        ceil: Tt
      };
      _o.year = Y.year, Y.scale = function() {
        return vo(l.scale.linear(), _o, ff);
      };
      var Ku = _o.map(function(t) {
        return [t[0].utc, t[1]];
      }), df = Zu.multi([[".%L", function(t) {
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
      }], ["%Y", In]]);
      Ku.year = Y.year.utc, Y.scale.utc = function() {
        return vo(l.scale.linear(), Ku, df);
      }, l.text = Si(function(t) {
        return t.responseText;
      }), l.json = function(t, e) {
        return ur(t, "application/json", pf, e);
      };
      function pf(t) {
        return JSON.parse(t.responseText);
      }
      l.html = function(t, e) {
        return ur(t, "text/html", gf, e);
      };
      function gf(t) {
        var e = F.createRange();
        return e.selectNode(F.body), e.createContextualFragment(t.responseText);
      }
      l.xml = Si(function(t) {
        return t.responseXML;
      }), g.exports ? g.exports = l : this.d3 = l;
    }).call(globalThis);
  })(yo)), yo.exports;
}
var zf = Af();
const Yt = /* @__PURE__ */ Ef(zf);
let Eo = { timebuckets: [], formatNumber: (g) => g };
function bo({ timebuckets: g = [], formatNumber: l = null } = {}) {
  Eo = {
    timebuckets: g,
    formatNumber: typeof l == "function" ? l : (M) => M
  };
}
function os() {
  return typeof window < "u" ? window.jQuery : null;
}
const fn = {
  header(g, l) {
    const M = os();
    if (!M) return;
    const T = M("#grid_graph");
    T.html("");
    const F = l.range(), tt = l.rangeBand(), ft = Yt.select(T.get(0)).append("svg");
    ft.attr("height", "15px"), ft.attr("width", Math.max(T.width(), 0));
    const Z = Eo.timebuckets;
    let X = 0;
    for (const G in Z) {
      const rt = g + F[G] + tt / 2;
      if (X <= rt) {
        const Q = ft.append("text").attr(
          "class",
          Z[G].history ? "svgheaderhistory" : "svgheadertext"
        ).attr("x", rt).attr("y", "12").attr("data-bucket", G).text(Z[G].name).on("mouseenter", function() {
          const lt = parseInt(M(this).attr("data-bucket")), ct = "&nbsp;" + Z[lt].startdate + " - " + Z[lt].enddate + "&nbsp;";
          fn.showTooltip(ct.replaceAll(" 00:00:00", ""));
        }).on("mouseleave", fn.hideTooltip).on("mousemove", fn.moveTooltip);
        X = rt + Q.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(g) {
    let l = Yt.select("#tooltip");
    l.empty() && (l = Yt.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), l.html("" + g).style("display", "block"), fn.moveTooltip();
  },
  hideTooltip() {
    Yt.select("#tooltip").style("display", "none"), Yt.event && Yt.event.stopPropagation();
  },
  moveTooltip() {
    const g = os();
    if (!g) return;
    let l = Yt.event.pageX + 5, M = Yt.event.pageY - 28;
    const T = g(window).width() - g("#tooltip").width() - 20, F = g(window).height() - g("#tooltip").height() - 20;
    l > T && (l = T, M = Yt.event.pageY + 5), M > F && (M = Yt.event.pageY - g("#tooltip").height() - 25), Yt.select("#tooltip").style({ left: l + "px", top: M + "px" }), Yt.event && Yt.event.stopPropagation();
  },
  miniAxis(g) {
    const l = this.scale().range(), M = this.scale().domain();
    g.append("path").attr("class", "domain").attr("d", "M-10 0 H0 V" + (l[0] - 2) + " H-10"), g.append("text").attr("x", -2).attr("y", 13).attr("text-anchor", "end").text(Nf(Math.round(M[1]))), g.append("text").attr("x", -2).attr("y", l[0] - 5).attr("text-anchor", "end").text(Math.round(M[0], 0));
  }
};
function Nf(g) {
  return Eo.formatNumber(g);
}
function ds(g, l) {
  return g(l);
}
function Ao(g, l, M = null, T = null) {
  return !g || !l ? !1 : typeof g.mount == "function" ? (g.mount(l, M, T), !0) : M && typeof g.update == "function" ? (g.update(M), !0) : !1;
}
function ps(g, l) {
  return !g || typeof g.update != "function" ? !1 : (g.update(l), !0);
}
function zo(g, l = null) {
  return !g || typeof g.destroy != "function" ? !1 : (g.destroy(l), !0);
}
function Tf({
  factory: g,
  rendererOptions: l = {},
  data: M = null,
  mountArgs: T = null,
  el: F = null,
  autoResize: tt = !0,
  enabled: ft = !0,
  prepare: Z = null,
  onMount: X = null,
  onUpdate: G = null
} = {}) {
  const rt = F || Jr(null), Q = Jr(null), lt = Jr(null);
  let ct = null, xt = null, $t = !1;
  const Ft = () => Kr(M), Xt = () => Kr(T), V = () => ({ el: rt.value, renderer: Q.value });
  function pt(Ht, Qt) {
    return console.error(Ht, Qt), lt.value = Qt, !1;
  }
  function Ct() {
    try {
      return ds(g, {
        ...Kr(l),
        d3: Yt,
        graph: fn
      });
    } catch (Ht) {
      return pt("Failed to create D3 renderer", Ht), null;
    }
  }
  function _t(Ht) {
    if (!rt.value || !Q.value && (Q.value = Ct(), !Q.value))
      return !1;
    lt.value = null;
    try {
      Ao(
        Q.value,
        rt.value,
        Ft(),
        Ht ?? Xt()
      );
    } catch (Qt) {
      return pt("Failed to mount D3 chart", Qt);
    }
    if (!$t && ($t = !0, typeof Z == "function"))
      try {
        Z(Q.value, rt.value);
      } catch (Qt) {
        pt("Failed to prepare D3 chart", Qt);
      }
    return typeof X == "function" && X(V()), !0;
  }
  function jt(Ht) {
    if (!Q.value) return !1;
    try {
      if (!ps(Q.value, Ht ?? Ft())) return !1;
    } catch (Qt) {
      return pt("Failed to update D3 chart", Qt);
    }
    return typeof G == "function" && G(V()), !0;
  }
  function Zt() {
    try {
      zo(Q.value, rt.value);
    } catch {
    }
    Q.value = null, $t = !1;
  }
  function ce() {
    return Zt(), _t();
  }
  function _e() {
    !tt || typeof ResizeObserver > "u" || !rt.value || (ct = new ResizeObserver(() => {
      clearTimeout(xt), xt = setTimeout(() => jt(), 150);
    }), ct.observe(rt.value));
  }
  return Mo(async () => {
    await So(), ft && _t(), _e();
  }), Kn(
    () => Kr(M),
    (Ht) => {
      Q.value && jt(Ht);
    }
  ), ko(() => {
    clearTimeout(xt), ct && (ct.disconnect(), ct = null), Zt();
  }), { el: rt, renderer: Q, error: lt, mount: _t, update: jt, remount: ce };
}
let Qn = null, xo = !1;
function No() {
  if (xo) return null;
  if (Qn !== null) return Qn;
  if (typeof document > "u") return null;
  const g = document.getElementById("frepple-report-bootstrap");
  if (!g)
    return null;
  try {
    const l = g.textContent || g.innerText || "";
    return l ? (Qn = JSON.parse(l), Qn) : null;
  } catch {
    return null;
  }
}
function Rf() {
  if (xo || typeof document > "u") return;
  const g = document.getElementById("frepple-report-bootstrap");
  if (g)
    try {
      g.remove();
    } catch {
    }
  xo = !0, Qn = null;
}
function Lf(g, l) {
  const M = le(null), T = le(!1), F = le(null), tt = le(null);
  let ft = 0;
  function Z(G) {
    return G || "";
  }
  async function X() {
    const G = l.value, rt = Z(G), Q = ++ft;
    if (!G || G === "/") {
      tt.value = G || "/";
      return;
    }
    T.value = !0, F.value = null, tt.value = null, M.value = null;
    const lt = No();
    if (lt && lt.meta) {
      M.value = lt.meta;
      try {
        g.setReportMeta(rt, lt.meta);
      } catch {
      }
      T.value = !1;
      return;
    }
    try {
      const xt = g.getReportMeta ? g.getReportMeta(rt) : (g.reportMeta || {})[rt];
      if (xt) {
        M.value = xt, T.value = !1;
        return;
      }
    } catch {
    }
    const ct = G.includes("?") ? "&" : "?";
    try {
      const xt = await je(G + ct + "format=meta", {}, g);
      if (Q !== ft) return;
      if (typeof xt == "string") {
        tt.value = G;
        return;
      }
      M.value = xt;
      try {
        g.setReportMeta(rt, xt);
      } catch {
      }
    } catch (xt) {
      if (Q !== ft) return;
      xt && xt.status === 404 ? tt.value = G : F.value = xt;
    } finally {
      Q === ft && (T.value = !1);
    }
  }
  return Kn(l, X, { immediate: !0 }), { meta: M, loading: T, error: F, htmlFallback: tt, reload: X };
}
function od(g, l) {
  if (typeof g == "function" && l === void 0)
    return g;
  if (typeof l != "function") {
    const T = typeof g == "string" ? g : "", F = () => T;
    return F.staticPart = T, F;
  }
  const M = (T, F) => l(T, F);
  return M.staticPart = typeof g == "string" ? g : "", M;
}
function ad(g) {
  try {
    const l = g && g.meta;
    if (l && typeof l.title == "function") return l.title;
    const M = g && g.matched;
    if (Array.isArray(M))
      for (let T = M.length - 1; T >= 0; T--) {
        const F = M[T] && M[T].meta;
        if (F && typeof F.title == "function") return F.title;
      }
  } catch {
  }
  return null;
}
function ud(g, l = "") {
  const M = l || "";
  return g ? M + (g.startsWith("/") ? g : "/" + g) || "/" : M || "/";
}
function gs(g, l, M) {
  let T = null;
  try {
    if (T = g && g.meta ? g.meta.title : null, typeof T != "function") {
      const Z = g && g.matched;
      if (Array.isArray(Z))
        for (let X = Z.length - 1; X >= 0; X--) {
          const G = Z[X] && Z[X].meta;
          if (G && typeof G.title == "function") {
            T = G.title;
            break;
          }
        }
    }
  } catch {
    T = null;
  }
  if (typeof T == "string" && T) return T;
  if (typeof T != "function") return null;
  let F = "";
  try {
    typeof T.staticPart == "string" && T.staticPart ? F = T.staticPart : g && g.meta && typeof g.meta.staticTitle == "string" && g.meta.staticTitle ? F = g.meta.staticTitle : typeof l == "string" && (F = l);
  } catch {
    F = typeof l == "string" ? l : "";
  }
  let tt = {}, ft = {};
  try {
    g && g.params && typeof g.params == "object" && (tt = g.params), g && g.query && typeof g.query == "object" && (ft = g.query);
  } catch {
  }
  try {
    const Z = T(F, { params: tt, query: ft, route: g, store: M || null });
    if (typeof Z == "string" && Z.trim()) return Z;
  } catch {
  }
  return F || (typeof l == "string" && l ? l : null);
}
async function Pf(g, l) {
  if (!l) return {};
  if (g && g.preferences && g.preferences[l])
    return g.preferences[l];
  try {
    const M = No();
    if (M && M.preferences && typeof M.preferences == "object")
      return M.preferences;
  } catch {
  }
  return {};
}
function ms(g) {
  const l = ls(), M = Ln(), T = Mt(() => l.fullPath), {
    meta: F,
    loading: tt,
    error: ft,
    htmlFallback: Z,
    reload: X
  } = Lf(M, T), G = Jr(null), rt = le(!1);
  async function Q() {
    const pt = l.meta.reportKey;
    if (!pt) {
      G.value = null;
      return;
    }
    const Ct = No();
    if (Ct && Object.prototype.hasOwnProperty.call(Ct, "preferences")) {
      G.value = Ct.preferences || {}, rt.value = !1;
      try {
        Rf();
      } catch {
      }
      return;
    }
    rt.value = !0;
    try {
      G.value = await Pf(M, pt);
    } finally {
      rt.value = !1;
    }
  }
  Kn(T, Q, { immediate: !0 });
  const lt = Mt(() => l.path), ct = Mt(() => l.fullPath.slice(l.path.length)), xt = Mt(() => {
    const pt = F.value;
    if (!pt || rt.value) return null;
    const Ct = G.value || {};
    return { ...pt, preferences: Ct, favorites: Ct.favorites || {} };
  }), $t = Mt(
    () => !!Z.value || !!xt.value && !g.includes(xt.value.report_type)
  ), Ft = Mt(() => (oi.value, gs(
    l,
    F.value ? F.value.title : null,
    M
  ))), Xt = Mt(
    () => Ft.value ?? (F.value ? F.value.title : null) ?? null
  ), V = Mt(() => Ft.value != null);
  return Kn(
    [Xt, () => l.fullPath],
    ([pt]) => {
      pt && (M.pushCrumb(pt, l.fullPath), Cf(pt, M));
    },
    { immediate: !0 }
  ), {
    meta: xt,
    loading: tt,
    error: ft,
    isNotFound: $t,
    reload: X,
    origin: lt,
    search: ct,
    route: l,
    title: Xt,
    hasRouteTitle: V
  };
}
function qf(g) {
  if (typeof g != "string") return null;
  const l = g.trim();
  return !l || !l.includes(".") ? null : l;
}
function sd(g = null) {
  const l = g || Ln(), M = Mt(
    () => {
      var X;
      return Array.isArray((X = l.user) == null ? void 0 : X.permissions) ? l.user.permissions : [];
    }
  ), T = Mt(() => {
    var X;
    return !!((X = l.user) != null && X.is_superuser);
  }), F = Mt(() => new Set(M.value));
  function tt(X) {
    if (T.value) return !0;
    const G = qf(X);
    return G ? F.value.has(G) : !1;
  }
  function ft(X) {
    return T.value ? !0 : Array.isArray(X) ? X.some((G) => tt(G)) : tt(X);
  }
  function Z(X) {
    return T.value ? !0 : Array.isArray(X) ? X.every((G) => tt(G)) : tt(X);
  }
  return { hasPerm: tt, hasAnyPerm: ft, hasAllPerms: Z, isSuperuser: T, permissions: M };
}
const Df = Symbol("frepple.pivotRenderer"), $f = Symbol("frepple.formatterCreator"), Ff = Symbol("frepple.treeCreator");
function ld(g) {
  return ei(g, null) ?? null;
}
function cd(g) {
  if (g)
    try {
      if (typeof g.matches == "function" && g.matches("#graph,[data-d3-single]"))
        return g;
      if (typeof g.querySelector == "function") {
        const l = g.querySelector("#graph,[data-d3-single]");
        if (l) return l;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function To() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function fd(g, l, M) {
  const T = To();
  let F = 0, tt = 0;
  if (g && (F = g.clientWidth || 0, tt = g.clientHeight || 0), (!F || !tt) && T)
    try {
      !F && l && (F = T(l).width() || 0), !tt && M && (tt = T(M).height() || 0);
    } catch {
    }
  return { width: F, height: tt };
}
function hd(g, l) {
  if (g && typeof g.querySelector == "function") {
    const T = g.querySelector(l);
    if (T && T.clientWidth) return T.clientWidth;
    if (g.clientWidth) return g.clientWidth;
  }
  const M = To();
  if (M)
    try {
      const T = M(l).width();
      if (T) return T;
    } catch {
    }
  return 0;
}
function dd({ hostEl: g, singleEl: l, single: M }) {
  if (M) return l ? [l] : [];
  const T = To(), F = g || (typeof document < "u" ? document : null);
  if (T && F)
    try {
      if (F === document) return T("#grid").find(".graph").toArray();
      const tt = T(F).find(".graph").toArray();
      if (tt.length) return tt;
    } catch {
    }
  return F && typeof F.querySelectorAll == "function" ? Array.from(F.querySelectorAll(".graph")) : [];
}
function pd(g) {
  const l = g || (typeof document < "u" ? document : null);
  if (!(!l || typeof l.querySelectorAll != "function"))
    try {
      l.querySelectorAll("svg").forEach((M) => M.remove());
    } catch {
    }
}
function ri(g) {
  const l = g && g.preferences || {}, M = l.favorites || g && g.favorites || {};
  return l.favorites = M, window.preferences = l, window.favorites = l.favorites, { preferences: l, favorites: l.favorites };
}
function gd(g, l, M = {}, T = 8e3) {
  return new Promise((F, tt) => {
    const ft = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let Z = null;
    function X(G) {
      const rt = G && G.detail ? G.detail : {};
      rt.requestId === ft && (Z && clearTimeout(Z), document.removeEventListener(l, X), rt.ok ? F(rt) : tt(new Error(rt.error || `widget ${g} failed`)));
    }
    document.addEventListener(l, X), Z = setTimeout(() => {
      document.removeEventListener(l, X), tt(new Error(`widget ${g} timed out`));
    }, T), document.dispatchEvent(
      new CustomEvent(g, { detail: { ...M, requestId: ft } })
    );
  });
}
const If = { class: "row mt-3" }, Bf = { class: "col" }, Of = { style: { position: "relative" } }, Uf = { class: "col-auto d-flex ms-auto" }, jf = { key: 0 }, Hf = ["data-pk", "data-model"], Gf = { key: 1 }, Vf = ["href"], Yf = {
  key: 0,
  class: "row"
}, Wf = {
  id: "tabs",
  class: "col-auto form-inline ms-auto mb-1"
}, Xf = { class: "nav nav-tabs" }, Zf = ["href", "target", "onClick"], vs = {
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
  setup(g) {
    const l = g, M = cs(), T = ls(), F = Ln(), tt = Mt(
      () => gs(T, l.meta ? l.meta.title : null, F)
    ), ft = Mt(() => {
      const V = vt(tt.value ?? l.title ?? l.meta.title ?? ""), pt = vt(l.postTitle ?? l.meta.post_title ?? "");
      return V && pt ? `${V}: ${pt}` : pt || V || "";
    }), Z = Mt(() => l.helpUrl ?? l.meta.help_url), X = Mt(() => l.meta.tabs || []), G = Mt(
      () => Array.isArray(l.meta.args) && l.meta.args.length > 0
    ), rt = Mt(
      () => l.meta.model ? `${l.meta.model.app_label}.${l.meta.model.model_name}` : ""
    ), Q = Mt(() => l.meta.object_id || ""), lt = Mt(
      () => G.value && !!Q.value && !!rt.value
    ), ct = Mt(() => l.meta.following === !0), xt = /* @__PURE__ */ new Set(["edit", "messages"]);
    function $t(V) {
      return !(!V || xt.has(V.name));
    }
    function Ft(V) {
      if (!V) return null;
      try {
        let pt = V;
        const Ct = pt.indexOf("?"), _t = Ct >= 0 ? pt.slice(Ct) : "";
        pt = Ct >= 0 ? pt.slice(0, Ct) : pt;
        const jt = F.prefix || "";
        if (jt && !(pt === jt || pt.startsWith(jt + "/")))
          return null;
        pt.startsWith("/") || (pt = "/" + pt);
        const Zt = M.resolve(pt);
        return !Zt || !Zt.matched || !Zt.matched.length || Zt.name === "not-found" ? null : pt + _t;
      } catch {
        return null;
      }
    }
    function Xt(V, pt) {
      if (!$t(pt)) return;
      const Ct = Ft(pt.url);
      Ct && (V.preventDefault(), M.push(Ct));
    }
    return (V, pt) => {
      const Ct = ii("tooltip");
      return K(), J(Te, null, [
        W("div", If, [
          W("div", Bf, [
            W("h1", Of, [
              ve(Wt(ft.value), 1),
              W("small", null, [
                Bt(V.$slots, "filter"),
                pt[0] || (pt[0] = ve("   ", -1)),
                pt[1] || (pt[1] = W("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          W("div", Uf, [
            lt.value ? (K(), J("h1", jf, [
              zt((K(), J("button", {
                class: "btn btn-sm btn-primary text-capitalize",
                "data-pk": Q.value,
                "data-model": rt.value,
                onclick: "window.follow && window.follow.get(event, this)",
                "data-bs-placement": "left"
              }, [
                ve(Wt(ct.value ? I(vt)(I(it)("Following")) : I(vt)(I(it)("Follow"))), 1)
              ], 8, Hf)), [
                [
                  Ct,
                  I(vt)(
                    I(it)("Get a notification in your inbox when there is activity")
                  )
                ]
              ])
            ])) : qt("", !0),
            Z.value ? (K(), J("h1", Gf, [
              zt((K(), J("a", {
                class: "ms-1",
                href: "/static/doc/" + Z.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...pt[2] || (pt[2] = [
                W("span", { class: "fa fa-question" }, null, -1)
              ])], 8, Vf)), [
                [Ct, I(vt)(I(it)("help"))]
              ])
            ])) : qt("", !0)
          ])
        ]),
        X.value.length ? (K(), J("div", Yf, [
          W("div", Wf, [
            W("ul", Xf, [
              (K(!0), J(Te, null, as(X.value, (_t) => (K(), J("li", {
                key: _t.name,
                class: "nav-item"
              }, [
                W("a", {
                  class: wo(["nav-link text-reset", { active: _t.active }]),
                  href: _t.url,
                  target: $t(_t) ? void 0 : "_self",
                  onClick: (jt) => Xt(jt, _t)
                }, Wt(I(vt)(_t.label)), 11, Zf)
              ]))), 128))
            ])
          ])
        ])) : qt("", !0)
      ], 64);
    };
  }
}, Qf = {
  key: 0,
  id: "filterform"
}, Kf = { class: "input-group d-inline-flex w-auto" }, Jf = ["placeholder"], th = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, eh = ["innerHTML"], nh = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, rh = { class: "row" }, ih = {
  id: "save_undo",
  class: "col-auto"
}, oh = { class: "d-inline-block me-1" }, ah = ["innerHTML"], uh = { class: "d-inline-block me-1" }, sh = ["innerHTML"], lh = ["value"], ch = ["name"], fh = { class: "dropdown d-inline" }, hh = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, dh = {
  class: "dropdown-menu",
  id: "actionsul"
}, ph = ["name", "onClick"], gh = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, mh = { class: "d-inline-block" }, vh = { class: "d-inline-block" }, _h = { class: "d-inline-block" }, yh = {
  class: "row",
  id: "main-row",
  style: { "text-align": "center" }
}, wh = {
  id: "content-main",
  class: "col",
  style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
}, bh = {
  key: 0,
  id: "grid_empty_message",
  style: { "text-align": "center", "margin-top": "5em" }
}, xh = ["innerHTML"], Mh = { style: { "text-align": "center" } }, Sh = {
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
  setup(g, { emit: l }) {
    const M = g, T = l, F = Ln(), tt = ei(Ff, null), ft = ei($f, null), Z = le(null), X = Mt(() => M.meta.report || {}), G = Mt(() => M.meta.preferences || {}), rt = Mt(() => X.value.variableheight !== !1), Q = Mt(
      () => !!X.value.height && (!rt.value || !G.value.details || G.value.details === "bottom")
    ), lt = Mt(() => M.meta.permissions || {}), ct = Mt(() => M.meta.actions || []), xt = Mt(() => {
      const j = M.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(j).sort().map(
        (gt) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${gt}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${vt(it("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let $t = null, Ft = null;
    const Xt = le(!1);
    let V = 0, pt = 0, Ct = null;
    const _t = le(null), jt = le(!1), Zt = Mt(
      () => !!(_t.value && _t.value.zoom)
    );
    function ce() {
      const j = M.search && M.search.length > 0;
      return M.origin + (j ? M.search + "&format=json" : "?format=json");
    }
    function _e() {
      const j = M.meta.colmodel || "";
      return j.trim() ? new Function("return [" + j + "];")() : [];
    }
    function Ht() {
      var j;
      window.reportkey = M.meta.reportkey, bo({
        timebuckets: M.meta.timebuckets || [],
        formatNumber: (j = window.grid) == null ? void 0 : j.formatNumber
      }), ri(M.meta), window.initialfilter = M.meta.filters || void 0, window.default_sort = M.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const O of ct.value)
        try {
          window.actions[O.name] = new Function(O.function);
        } catch (gt) {
          console.error("Invalid action function for", O.name, gt);
        }
      if (M.meta.report_startdate && M.meta.report_enddate) {
        const O = (gt) => new Date(String(gt).replace(" ", "T"));
        window.horizonstart = O(M.meta.report_startdate), window.horizonend = O(M.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (X.value.isTreeView && typeof tt == "function" && (_t.value = tt({
        prefix: F.prefix,
        t: it,
        d3: Yt,
        graph: fn
      }), _t.value && _t.value.globals && Object.assign(window, _t.value.globals)), typeof ft == "function") {
        const O = ft({
          prefix: F.prefix,
          t: it
        });
        O && O.globals && Object.assign(window, O.globals);
      }
    }
    function Qt() {
      const j = window.jQuery, O = X.value.editable && lt.value.haschangeperm, gt = X.value.editable && X.value.multiselect && !M.meta.is_popup && lt.value.hasaddperm, bt = {
        url: ce(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(mt) {
          try {
            mt && F.menuVersion != null && mt.setRequestHeader("X-Menu-Version", String(F.menuVersion));
          } catch {
          }
        },
        colModel: _e(),
        rowNum: M.meta.pagesize,
        rowList: [
          `${M.meta.pagesize}:${M.meta.pagesize}`,
          `${5 * M.meta.pagesize}:${5 * M.meta.pagesize}`,
          `${10 * M.meta.pagesize}:${10 * M.meta.pagesize}`,
          `9999999:${it("All")}`
        ],
        autoencode: !0,
        pager: X.value.isTreeView ? null : "#gridpager",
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
        sortorder: M.meta.sord,
        sortname: M.meta.sidx,
        page: M.meta.page,
        hidegrid: !1,
        resizeStop: () => {
          X.value.isTreeView && window.gantt && window.gantt.redraw && window.gantt.redraw(), window.grid.saveColumnConfiguration();
        },
        scrollRows: !0,
        onSortCol: () => window.grid.saveColumnConfiguration(),
        onPaging: (mt) => window.grid.saveColumnConfiguration(mt),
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
          mt.status === 200 ? (j("#curerror").html(it("Warning: no data found")), j("#grid").clearGridData()) : j("#curerror").html(
            it("Error") + ":&nbsp;" + mt.status + "&nbsp;" + mt.statusText
          );
        },
        loadComplete: function(mt) {
          try {
            mt && mt.meta && F.setReportMeta(M.origin + M.search, mt.meta);
          } catch {
          }
          try {
            mt && mt.preferences && (F.preferences = {
              ...F.preferences || {},
              [M.meta.reportkey]: mt.preferences
            }, ri({
              preferences: mt.preferences,
              favorites: mt.preferences.favorites || {}
            }));
          } catch {
          }
          try {
            F.syncMenu && F.syncMenu(mt);
          } catch {
          }
          jt.value = mt.records === 0 && j(this).getGridParam("postData").filters === void 0;
          try {
            const yt = document.getElementById("grid_empty_message");
            yt && yt.parentElement !== j(this).parent()[0] && j(this).parent().append(yt);
          } catch {
          }
          j("#curerror").html(""), _t.value && ps(_t.value, mt), window.upload.restoreSelection(), T("grid-data", mt || null);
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
        height: X.value.height && (!rt.value || !G.value.details || G.value.details === "bottom") ? G.value.height ? Math.max(150, G.value.height) : X.value.height : Math.max(
          150,
          j(window).height() - j("#grid").offset().top - (X.value.heightmargin || 85)
        )
      };
      M.meta.is_popup ? bt.onSelectRow = window.grid.setSelectedRow : O ? (bt.cellEdit = !0, bt.cellsubmit = "clientArray", bt.editurl = M.origin, bt.afterEditCell = window.grid.afterEditCell, bt.beforeSaveCell = window.upload.select) : (bt.onSelectRow = null, bt.singleSelectClickMode = "toggle", bt.multiselect = !1), gt && (bt.multiselect = !0, bt.multiboxonly = !1, bt.noCellSelection = !0, bt.onSelectRow = function() {
        const mt = j(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(mt.length), T("row-selected", mt);
      }, bt.onSelectAll = function(mt, yt) {
        T("row-selected", yt ? mt || [] : []);
      }, bt.formatCell = function(mt, yt, _n, Ve, Ye) {
        return window.editrow = Ve, window.editcol = Ye, _n;
      }, bt.beforeSelectRow = hn), M.meta.filters && (bt.postData = { filters: JSON.stringify(M.meta.filters) }), X.value.isTreeView && Object.assign(bt, {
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
      }), j("#grid").jqGrid(bt), X.value.frozenColumns > 0 && j("#grid").jqGrid("setFrozenColumns"), X.value.multiselect && !M.meta.is_popup && j("#cb_grid.cbox").click(window.grid.markAllRows), O && j("th").bindFirst("click", window.upload.validateSort);
      const Pe = j("#curfilter");
      window.grid.getFilterGroup(j("#grid"), window.initialfilter, !0, Pe);
    }
    function hn(j, O) {
      const gt = window.jQuery(this), bt = this.rows, Pe = gt.jqGrid("getGridParam", "selrow");
      if (!O.shiftKey && !O.ctrlKey && !O.target.matches('[type="checkbox"]') && gt.jqGrid("resetSelection"), !O.shiftKey || !Pe) return !0;
      const mt = bt.namedItem(Pe), yt = bt.namedItem(j), _n = gt.jqGrid("getGridParam", "selarrrow"), Ve = mt.rowIndex, Ye = yt.rowIndex;
      for (let we = Math.min(Ve, Ye); we <= Math.max(Ve, Ye); we++)
        we !== yt.rowIndex ? window.jQuery.inArray(bt[we].id, _n) < 0 && gt.jqGrid("setSelection", bt[we].id, !1) : window.jQuery.inArray(bt[we].id, _n) >= 0 && gt.jqGrid("setSelection", bt[we].id, !1);
      return !0;
    }
    function dn() {
      window.upload.save(M.saveCallback || void 0);
    }
    function pn() {
      window.upload.undo();
    }
    function Le(j) {
      window.jQuery("#actions").val(j), window.jQuery("#actions1 span").text(j), window.grid.runAction(j);
    }
    function Tt() {
      window.grid.showCopy();
    }
    function et() {
      window.grid.showUpdate(M.origin);
    }
    function ot() {
      window.grid.showDelete(M.origin);
    }
    function kt() {
      F.showTimeBuckets();
    }
    function at() {
      window.grid.showExport(!0, M.meta.scenario_permissions);
    }
    function ut() {
      window.grid.showCustomize(!1);
    }
    function Rt() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(0.5);
    }
    function te() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function He() {
      window.import_show("", void 0, !0);
    }
    function Ge() {
      window.grid.resetFilter();
    }
    function ai() {
      window.grid.showFilter();
    }
    function gn(j) {
      window.grid.showFieldList(j.target);
    }
    function ye(j) {
      window.grid.keyDownSearch(j);
    }
    function Pn() {
      const j = M.meta.model;
      j && (window.location.href = `${F.prefix}/data/${j.app_label}/${j.model_name}/add/`);
    }
    function qn() {
      const j = window.jQuery, O = document.getElementById("content-main");
      O && ($t = new ResizeObserver(() => {
        j("#grid").setGridWidth(j("#content-main").width());
      }), $t.observe(O), Ft = () => {
        let gt = j(window).height() - j("#grid").offset().top - 63;
        gt < 150 && (gt = 150), j("#grid").setGridWidth(j("#content-main").width()), X.value.height || j("#grid").setGridHeight(gt);
      }, j(window).bind("resize", Ft));
    }
    function mn(j) {
      if (Q.value) {
        Xt.value = !0, V = j.clientY, Ct = document.getElementById("content-main"), pt = Ct ? Ct.getBoundingClientRect().height : 0;
        try {
          j.target.setPointerCapture(j.pointerId);
        } catch {
        }
      }
    }
    function wt(j) {
      var bt;
      if (!Xt.value || !Ct) return;
      const O = Math.max(
        150,
        pt + (j.clientY - V)
      );
      Ct.style.height = O + "px";
      const gt = (bt = window.jQuery) == null ? void 0 : bt.call(window, "#grid");
      gt && typeof gt.setGridHeight == "function" && gt.setGridHeight(O - 52);
    }
    function vn() {
      var j, O;
      if (Xt.value) {
        Xt.value = !1, Ct = null;
        try {
          (O = (j = window.grid) == null ? void 0 : j.saveColumnConfiguration) == null || O.call(j);
        } catch {
        }
      }
    }
    function Jn() {
      if (!lt.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable())
        return;
      const j = window.jQuery;
      j("#content-main").on("dragover", function(O) {
        if (O.originalEvent.dataTransfer.types)
          for (const gt of O.originalEvent.dataTransfer.types)
            gt === "Files" && (j("#content-main").addClass("dropfile"), O.stopPropagation(), O.preventDefault());
      }).on("dragleave", function(O) {
        j("#content-main").removeClass("dropfile"), O.stopPropagation(), O.preventDefault();
      }).on("drop", function(O) {
        O.originalEvent.dataTransfer.files.length > 0 && (window.import_show(
          "",
          void 0,
          !0,
          void 0,
          O.originalEvent.dataTransfer.files
        ), O.preventDefault());
      });
    }
    return Mo(async () => {
      if (await So(), Ht(), Qt(), _t.value && _t.value.init && _t.value.init(), _t.value && Z.value)
        try {
          Ao(_t.value, Z.value);
        } catch {
        }
      qn(), Jn(), window.addEventListener("pointermove", wt), window.addEventListener("pointerup", vn), T("grid-ready");
    }), ko(() => {
      const j = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const O of window.gridTooltipList)
          O && typeof O.dispose == "function" && O.dispose();
        window.gridTooltipList = [];
      }
      try {
        zo(_t.value, Z.value);
      } catch {
      }
      _t.value = null, $t && ($t.disconnect(), $t = null), window.removeEventListener("pointermove", wt), window.removeEventListener("pointerup", vn), Ft && (j(window).unbind("resize", Ft), Ft = null);
      try {
        const O = document.getElementById("grid_empty_message"), gt = document.getElementById("content-main");
        O && gt && O.parentElement !== gt && gt.appendChild(O), j("#grid").data("jqGrid") && j("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (j, O) => {
      const gt = ii("tooltip");
      return K(), J("div", {
        ref_key: "rootEl",
        ref: Z
      }, [
        us(vs, {
          meta: g.meta,
          title: g.title,
          "post-title": g.postTitle,
          "help-url": g.helpUrl
        }, {
          filter: Re(() => [
            O[3] || (O[3] = ve(" ", -1)),
            X.value.filterable ? (K(), J("span", Qf, [
              O[1] || (O[1] = W("span", { id: "curfilter" }, null, -1)),
              O[2] || (O[2] = ve("   ", -1)),
              W("div", Kf, [
                W("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: I(it)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: gn,
                  onKeydown: ye
                }, null, 40, Jf),
                zt((K(), J("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: ai
                }, [...O[0] || (O[0] = [
                  W("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [gt, I(it)("Filter editor")]
                ]),
                zt((K(), J("span", th, [
                  W("span", { innerHTML: xt.value }, null, 8, eh)
                ])), [
                  [
                    gt,
                    I(vt)(I(it)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              zt((K(), J("div", nh, [
                W("div", { class: "ms-1" }, [
                  W("i", {
                    id: "resetfilter",
                    onClick: Ge,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [gt, I(vt)(I(it)("clear filters"))]
              ])
            ])) : qt("", !0)
          ]),
          _: 1
        }, 8, ["meta", "title", "post-title", "help-url"]),
        W("div", rh, [
          W("div", ih, [
            Bt(j.$slots, "save_undo_buttons", {}, () => [
              !X.value.is_popup && X.value.editable && lt.value.haschangeperm ? (K(), J(Te, { key: 0 }, [
                zt((K(), J("span", oh, [
                  W("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "save",
                    onClick: dn,
                    innerHTML: I(vt)(I(it)("Save"))
                  }, null, 8, ah)
                ])), [
                  [gt, I(vt)(I(it)("save changes"))]
                ]),
                zt((K(), J("span", uh, [
                  W("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "undo",
                    onClick: pn,
                    innerHTML: I(vt)(I(it)("Undo"))
                  }, null, 8, sh)
                ])), [
                  [gt, I(vt)(I(it)("undo changes"))]
                ]),
                ct.value.length ? (K(), J(Te, { key: 0 }, [
                  ct.value.length === 1 ? (K(), J(Te, { key: 0 }, [
                    W("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: ct.value[0].name
                    }, null, 8, lh),
                    W("button", {
                      class: "btn btn-primary me-1",
                      disabled: "",
                      id: "actions1",
                      name: ct.value[0].name
                    }, Wt(I(vt)(ct.value[0].label)), 9, ch)
                  ], 64)) : (K(), J(Te, { key: 1 }, [
                    O[4] || (O[4] = W("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: ""
                    }, null, -1)),
                    W("div", fh, [
                      W("button", hh, [
                        W("span", null, Wt(I(vt)(I(it)("select action"))), 1)
                      ]),
                      W("ul", dh, [
                        (K(!0), J(Te, null, as(ct.value, (bt) => (K(), J("li", {
                          key: bt.name
                        }, [
                          W("a", {
                            class: "dropdown-item",
                            name: bt.name,
                            onClick: Co((Pe) => Le(bt.name), ["prevent"])
                          }, Wt(I(vt)(bt.label)), 9, ph)
                        ]))), 128))
                      ])
                    ])
                  ], 64))
                ], 64)) : qt("", !0)
              ], 64)) : qt("", !0)
            ])
          ]),
          W("div", gh, [
            Bt(j.$slots, "toolicons", {}, () => [
              lt.value.hasaddperm ? zt((K(), J("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                onClick: Pn,
                "data-bs-placement": "top"
              }, [...O[5] || (O[5] = [
                W("span", { class: "fa fa-plus" }, null, -1)
              ])])), [
                [gt, I(it)("Create new object")]
              ]) : qt("", !0),
              zt((K(), J("span", mh, [
                lt.value.hasaddperm && !X.value.is_popup && X.value.canDuplicate ? (K(), J("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  disabled: "",
                  id: "copy_selected",
                  onClick: Tt,
                  "data-bs-placement": "top"
                }, [...O[6] || (O[6] = [
                  W("span", { class: "fa fa-copy" }, null, -1)
                ])])) : qt("", !0)
              ])), [
                [gt, I(vt)(I(it)("Copy selected objects"))]
              ]),
              zt((K(), J("span", vh, [
                lt.value.haschangeperm && !X.value.is_popup ? (K(), J("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "edit_selected",
                  disabled: "",
                  onClick: et,
                  "data-bs-placement": "top"
                }, [...O[7] || (O[7] = [
                  W("span", { class: "fa fa-edit" }, null, -1)
                ])])) : qt("", !0)
              ])), [
                [gt, I(it)("Update objects")]
              ]),
              zt((K(), J("span", _h, [
                lt.value.hasdeleteperm && !X.value.is_popup ? (K(), J("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "delete_selected",
                  disabled: "",
                  "data-bs-placement": "top",
                  onClick: ot
                }, [...O[8] || (O[8] = [
                  W("span", { class: "fa fa-minus" }, null, -1)
                ])])) : qt("", !0)
              ])), [
                [gt, I(vt)(I(it)("Delete selected objects"))]
              ]),
              X.value.hasTimeBuckets ? zt((K(), J("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: kt,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...O[9] || (O[9] = [
                W("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [gt, I(vt)(I(it)("set time horizon"))]
              ]) : qt("", !0),
              lt.value.hasaddperm ? zt((K(), J("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                id: "csvimport",
                "data-bs-placement": "top",
                onClick: He
              }, [...O[10] || (O[10] = [
                W("span", { class: "fa fa-arrow-up" }, null, -1)
              ])])), [
                [gt, I(vt)(I(it)("Import CSV or Excel file"))]
              ]) : qt("", !0),
              zt((K(), J("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: at,
                "data-bs-placement": "top"
              }, [...O[11] || (O[11] = [
                W("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [gt, I(vt)(I(it)("export as CSV or Excel file"))]
              ]),
              zt((K(), J("button", {
                id: "customize",
                class: "btn btn-sm btn-primary me-1",
                onClick: ut,
                "data-bs-placement": "top"
              }, [...O[12] || (O[12] = [
                W("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [gt, I(vt)(I(it)("customize"))]
              ]),
              Zt.value ? (K(), J(Te, { key: 3 }, [
                zt((K(), J("button", {
                  id: "zoomin",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: Rt,
                  "data-bs-placement": "top"
                }, [...O[13] || (O[13] = [
                  W("span", { class: "fa fa-search-plus" }, null, -1)
                ])])), [
                  [gt, I(vt)(I(it)("zoom in"))]
                ]),
                zt((K(), J("button", {
                  id: "zoomout",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: te,
                  "data-bs-placement": "top"
                }, [...O[14] || (O[14] = [
                  W("span", { class: "fa fa-search-minus" }, null, -1)
                ])])), [
                  [gt, I(vt)(I(it)("zoom out"))]
                ])
              ], 64)) : qt("", !0)
            ]),
            Bt(j.$slots, "toolicons-extra")
          ])
        ]),
        Bt(j.$slots, "before-table"),
        W("div", yh, [
          W("div", wh, [
            O[15] || (O[15] = W("table", {
              id: "grid",
              class: "table table-striped",
              style: { "background-color": "white" }
            }, null, -1)),
            O[16] || (O[16] = W("div", { id: "gridpager" }, null, -1)),
            j.$slots["empty-message"] || g.meta.message_when_empty ? zt((K(), J("div", bh, [
              Bt(j.$slots, "empty-message", {}, () => [
                W("span", {
                  innerHTML: g.meta.message_when_empty
                }, null, 8, xh)
              ])
            ], 512)), [
              [_f, jt.value]
            ]) : qt("", !0)
          ])
        ]),
        Bt(j.$slots, "after_table"),
        W("div", Mh, [
          W("span", {
            id: "resize-handle",
            class: "fa fa-bars handle",
            style: ss({
              display: Q.value ? "inline-block" : "none",
              touchAction: "none",
              cursor: "ns-resize"
            }),
            onPointerdown: mn
          }, null, 36)
        ])
      ], 512);
    };
  }
}, kh = {
  key: 0,
  id: "filterform"
}, Ch = { class: "input-group d-inline-flex w-auto" }, Eh = ["placeholder"], Ah = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, zh = ["innerHTML"], Nh = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Th = { class: "row" }, Rh = {
  id: "save_undo",
  class: "col-auto"
}, Lh = { class: "d-inline-block me-1" }, Ph = ["innerHTML"], qh = { class: "d-inline-block me-1" }, Dh = ["innerHTML"], $h = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, Fh = {
  key: 0,
  class: "btn-group me-1",
  role: "group"
}, Ih = {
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
  setup(g) {
    const l = g, M = Ln(), T = cs(), F = ei(Df, null), tt = le(null), ft = le(null), Z = Mt(() => l.meta.report || {}), X = Mt(() => l.meta.permissions || {}), G = Mt(() => l.meta.mode || "table"), rt = Mt(
      () => Array.isArray(l.meta.args) && l.meta.args.length > 0
    );
    let Q = null, lt = null;
    const ct = Mt(() => {
      const et = l.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(et).sort().map(
        (kt) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${kt}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${vt(it("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function xt() {
      const et = l.search && l.search.length > 0;
      return l.origin + (et ? l.search + "&format=json" : "?format=json");
    }
    function $t(et, ot) {
      return !et || !et.trim() ? ot : new Function("return [" + et + "];")();
    }
    function Ft(et, ot) {
      return !et || !et.trim() ? ot : new Function("return (" + et + ");")();
    }
    function Xt() {
      const et = $t(l.meta.colmodel, []), ot = l.meta.preferences || {};
      if (G.value === "graph")
        return [
          ...et,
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
      const kt = [
        ...et,
        {
          name: "columns",
          label: " ",
          sortable: !1,
          width: ot.label_width || 150,
          align: "left",
          formatter: window.grid.pivotcolumns,
          search: !1,
          frozen: !0,
          title: !1
        }
      ];
      for (const at of l.meta.timebuckets || [])
        kt.push({
          name: at.name,
          label: at.history ? `<i style="font-weight:normal">${at.name}</i>` : at.name,
          history: !!at.history,
          startdate: at.startdate,
          enddate: at.enddate,
          sortable: !1,
          width: 90,
          align: "center",
          // A missing renderer (misconfigured route) renders the raw value
          // instead of crashing the whole grid.
          formatter: (ut, Rt, te) => Q ? Q.crosses(ut, Rt, te) : ut,
          search: !1,
          title: !1,
          headerTitle: at.header
        });
      return kt;
    }
    function V() {
      var ut;
      window.reportkey = l.meta.reportkey, ri(l.meta), window.initialfilter = l.meta.filters || void 0, window.default_sort = l.meta.default_sort || "", window.currency = "";
      const et = Ft(
        l.meta.cross_list ? "[" + l.meta.cross_list + "]" : "",
        []
      ), ot = Ft(l.meta.cross_idx, []), kt = l.meta.timebuckets || [];
      window.cross = et, window.cross_idx = ot, window.timebuckets = kt, bo({
        timebuckets: kt,
        formatNumber: (ut = window.grid) == null ? void 0 : ut.formatNumber
      });
      const at = {
        prefix: M.prefix,
        t: it,
        dateStyleWithHours: !!l.meta.date_style_with_hours,
        mode: l.meta.mode || "table",
        store: M,
        extra: l.meta.extra || {},
        d3: Yt,
        graph: fn
      };
      Q = ds(
        (Rt) => F ? F(Rt, l.meta) : null,
        at
      ), Q && (Q.init(et, ot, kt), typeof Q.installGlobals == "function" && Q.installGlobals());
    }
    function pt() {
      const et = window.jQuery, ot = Z.value.editable && X.value.haschangeperm, kt = rt.value || G.value === "graph", at = {
        url: xt(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        beforeProcessing() {
          Q && Q.init(window.cross, window.cross_idx, window.timebuckets);
        },
        loadBeforeSend: function(ut) {
          try {
            ut && M.menuVersion != null && ut.setRequestHeader("X-Menu-Version", String(M.menuVersion));
          } catch {
          }
        },
        colModel: Xt(),
        rowNum: l.meta.pagesize,
        rowList: [
          `${l.meta.pagesize}:${l.meta.pagesize}`,
          `${5 * l.meta.pagesize}:${5 * l.meta.pagesize}`,
          `${10 * l.meta.pagesize}:${10 * l.meta.pagesize}`,
          `9999999:${it("All")}`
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
          if (et("#tooltip").css("display", "none"), window.bootstrap && window.bootstrap.Tooltip) {
            if (window.pivotTooltipList && window.pivotTooltipList.length)
              for (const Rt of window.pivotTooltipList)
                Rt && typeof Rt.dispose == "function" && Rt.dispose();
            window.pivotTooltipList = [];
            const ut = document.querySelectorAll(
              '#grid .fa-warning[data-bs-toggle="tooltip"]'
            );
            window.pivotTooltipList = [...ut].map(
              (Rt) => window.bootstrap.Tooltip.getOrCreateInstance(Rt, {
                container: "body",
                trigger: "hover",
                placement: Rt.getAttribute("data-bs-placement") || "left",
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
        onPaging: (ut) => window.grid.saveColumnConfiguration(ut),
        autowidth: !0,
        shrinkToFit: G.value !== "table",
        searching: {
          multipleSearch: !0,
          multipleGroup: !0,
          closeOnEscape: !0,
          searchOnEnter: !0,
          searchOperators: !0,
          zIndex: 5e3,
          width: 700
        },
        loadError: function(ut) {
          if (ut.status === 401) {
            window.location.reload();
            return;
          }
          et("#load_grid").show(), ut.status === 200 ? (et("#curerror").html(it("Warning: no data found")), et("#grid").clearGridData()) : et("#curerror").html(
            it("Error") + ":&nbsp;" + ut.status + "&nbsp;" + ut.statusText
          );
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (ut) => ut.item[ut.cmName] === void 0 || ut.item[ut.cmName] === null || ut.item[ut.cmName] === ""
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (ut) => ut.item[ut.cmName] === void 0 || ut.item[ut.cmName] === null || ut.item[ut.cmName] === ""
          }
        },
        height: Z.value.height ? Z.value.height : Math.max(
          150,
          et(window).height() - et("#grid").offset().top - Z.value.heightmargin
        )
      };
      ot ? (at.cellsubmit = "clientArray", at.editurl = l.origin, at.beforeSaveCell = window.upload.select) : (at.onSelectRow = function() {
        et(this).resetSelection();
      }, at.formatCell = function(ut, Rt, te, He, Ge) {
        return window.editrow = He, window.editcol = Ge, te;
      }), l.meta.filters && (at.postData = { filters: JSON.stringify(l.meta.filters) }, at.search = !0), kt && Q ? at.loadComplete = (ut) => {
        try {
          ut && ut.meta && M.setReportMeta(l.origin + l.search, ut.meta);
        } catch {
        }
        try {
          ut && ut.preferences && (M.preferences = {
            ...M.preferences || {},
            [l.meta.reportkey]: ut.preferences
          }, ri({
            preferences: ut.preferences,
            favorites: ut.preferences.favorites || {}
          }));
        } catch {
        }
        try {
          M.syncMenu && M.syncMenu(ut);
        } catch {
        }
        try {
          Ao(Q, tt.value, ut);
        } catch (Rt) {
          console.error("Failed to draw pivot graphs", Rt);
        }
      } : at.loadComplete = (ut) => {
        try {
          M.syncMenu && M.syncMenu(ut);
        } catch {
        }
      }, et("#grid").jqGrid(at), G.value === "table" && et("#grid").jqGrid("setFrozenColumns"), l.meta.filters && window.grid.getFilterGroup(
        et("#grid"),
        l.meta.filters,
        !0,
        et("#curfilter")
      ), ot && et("th").bindFirst("click", window.upload.validateSort);
    }
    function Ct(et) {
      const ot = (l.search || "").replace(/[?&]mode=(table|graph)/, ""), kt = `${ot}${ot.length ? "&" : "?"}mode=${et}`;
      T.push(T.currentRoute.value.path + kt);
    }
    function _t() {
      window.upload.save();
    }
    function jt() {
      window.upload.undo();
    }
    function Zt() {
      M.showTimeBuckets();
    }
    function ce() {
      window.grid.showExport(!1, l.meta.scenario_permissions);
    }
    function _e() {
      window.grid.showCustomize(!0);
    }
    function Ht() {
      window.import_show("", void 0, !0);
    }
    function Qt() {
      window.grid.resetFilter();
    }
    function hn() {
      window.grid.showFilter();
    }
    function dn(et) {
      window.grid.showFieldList(et.target);
    }
    function pn(et) {
      window.grid.keyDownSearch(et);
    }
    Mo(async () => {
      if (await So(), V(), rt.value && Le(), pt(), Z.value.height) {
        const et = window.jQuery;
        et("#grid").gridResize({
          handles: "s",
          minHeight: Z.value.height,
          resize: () => {
            clearTimeout(lt), lt = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", Tt);
    });
    function Le() {
      var at, ut;
      const et = window.jQuery, ot = ft.value || (((ut = (at = tt.value) == null ? void 0 : at.querySelector) == null ? void 0 : ut.call(at, "#graph")) ?? document.getElementById("graph"));
      if (!ot) return;
      try {
        if (Q && typeof Q.singleSize == "function") {
          const Rt = Q.singleSize(ot, { mode: G.value });
          if (Rt && Rt.width > 0 && Rt.height > 0) {
            et(ot).width(Rt.width).height(Rt.height);
            return;
          }
        }
      } catch {
      }
      const kt = et(window).height();
      et(ot).width(et(window).width() - 60).height(
        kt > 800 || kt < 550 ? G.value === "graph" ? 360 : 400 : kt - 450
      );
    }
    function Tt() {
      const et = window.jQuery;
      (rt.value || G.value === "graph") && et("#grid").jqGrid("getGridParam", "width") !== et("#content-main").width() && (Le(), clearTimeout(lt), lt = setTimeout(() => et("#grid").trigger("reloadGrid"), 200)), et("#grid").setGridWidth(et("#content-main").width());
    }
    return ko(() => {
      const et = window.jQuery;
      if (window.removeEventListener("resize", Tt), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const ot of window.pivotTooltipList)
          ot && typeof ot.dispose == "function" && ot.dispose();
        window.pivotTooltipList = [];
      }
      try {
        zo(Q, tt.value);
      } catch {
      }
      Q = null, bo();
      try {
        et("#grid").data("jqGrid") && et("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (et, ot) => {
      const kt = ii("tooltip");
      return K(), J("div", {
        ref_key: "rootEl",
        ref: tt
      }, [
        us(vs, {
          meta: g.meta,
          title: g.title,
          "post-title": g.postTitle,
          "help-url": g.helpUrl
        }, {
          filter: Re(() => [
            Z.value.filterable && !rt.value ? (K(), J("span", kh, [
              ot[3] || (ot[3] = W("span", { id: "curfilter" }, null, -1)),
              ot[4] || (ot[4] = ve("   ", -1)),
              W("div", Ch, [
                W("input", {
                  id: "addsearch",
                  class: "form-control",
                  placeholder: I(it)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: dn,
                  onKeydown: pn
                }, null, 40, Eh),
                zt((K(), J("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: hn
                }, [...ot[2] || (ot[2] = [
                  W("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [kt, I(it)("Filter editor")]
                ]),
                zt((K(), J("span", Ah, [
                  W("span", { innerHTML: ct.value }, null, 8, zh)
                ])), [
                  [
                    kt,
                    I(vt)(I(it)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              zt((K(), J("div", Nh, [
                W("div", { class: "ms-1" }, [
                  W("i", {
                    id: "resetfilter",
                    onClick: Qt,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [kt, I(vt)(I(it)("clear filters"))]
              ])
            ])) : qt("", !0)
          ]),
          _: 1
        }, 8, ["meta", "title", "post-title", "help-url"]),
        W("div", Th, [
          W("div", Rh, [
            !g.meta.is_popup && Z.value.editable && X.value.haschangeperm ? (K(), J(Te, { key: 0 }, [
              zt((K(), J("span", Lh, [
                W("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: _t,
                  innerHTML: I(vt)(I(it)("Save"))
                }, null, 8, Ph)
              ])), [
                [kt, I(vt)(I(it)("save changes"))]
              ]),
              zt((K(), J("span", qh, [
                W("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: jt,
                  innerHTML: I(vt)(I(it)("Undo"))
                }, null, 8, Dh)
              ])), [
                [kt, I(vt)(I(it)("undo changes"))]
              ])
            ], 64)) : qt("", !0)
          ]),
          W("div", $h, [
            Bt(et.$slots, "toolicons", {}, () => [
              Z.value.hasTimeBuckets && !rt.value ? (K(), J("div", Fh, [
                zt((K(), J("button", {
                  "data-bs-placement": "top",
                  class: wo([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    G.value === "table" ? "active" : ""
                  ]),
                  type: "button",
                  id: "gridmode",
                  name: "mode",
                  onClick: ot[0] || (ot[0] = (at) => Ct("table"))
                }, [...ot[5] || (ot[5] = [
                  W("span", {
                    class: "fa fa-table fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [kt, I(vt)(I(it)("display table"))]
                ]),
                zt((K(), J("button", {
                  "data-bs-placement": "top",
                  class: wo([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    G.value === "graph" ? "active" : ""
                  ]),
                  type: "button",
                  id: "graphmode",
                  name: "mode",
                  onClick: ot[1] || (ot[1] = (at) => Ct("graph"))
                }, [...ot[6] || (ot[6] = [
                  W("span", {
                    class: "fa fa-picture-o fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [kt, I(vt)(I(it)("display graph"))]
                ])
              ])) : qt("", !0),
              Z.value.hasTimeBuckets ? zt((K(), J("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: Zt,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...ot[7] || (ot[7] = [
                W("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [kt, I(vt)(I(it)("set time horizon"))]
              ]) : qt("", !0),
              Z.value.editable && X.value.haschangeperm ? zt((K(), J("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                onClick: Ht,
                "data-bs-placement": "top"
              }, [...ot[8] || (ot[8] = [
                W("span", {
                  id: "csvimport",
                  class: "fa fa-arrow-up"
                }, null, -1)
              ])])), [
                [kt, I(vt)(I(it)("Import CSV or Excel file"))]
              ]) : qt("", !0),
              zt((K(), J("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: ce,
                "data-bs-placement": "top"
              }, [...ot[9] || (ot[9] = [
                W("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [kt, I(vt)(I(it)("export as CSV or Excel file"))]
              ]),
              zt((K(), J("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: _e,
                "data-bs-placement": "top"
              }, [...ot[10] || (ot[10] = [
                W("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [kt, I(vt)(I(it)("customize"))]
              ])
            ]),
            Bt(et.$slots, "toolicons-extra")
          ])
        ]),
        rt.value ? (K(), J("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: ft,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : qt("", !0),
        ot[11] || (ot[11] = yf('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ], 512);
    };
  }
}, Bh = { class: "row mt-3" }, Oh = { class: "col" }, Uh = {
  key: 0,
  class: "col-auto d-flex ms-auto align-items-top"
}, jh = ["href"], md = {
  __name: "TitleRow",
  props: {
    title: { type: String, required: !0 },
    post_title: { type: String, default: "" },
    helpUrl: { type: String, default: "" }
  },
  setup(g) {
    return (l, M) => {
      const T = ii("tooltip");
      return K(), J("div", Bh, [
        W("div", Oh, [
          W("h1", null, [
            ve(Wt(I(vt)(g.title)) + " " + Wt(g.post_title ? ": " + I(vt)(g.post_title) : "") + " ", 1),
            W("small", null, [
              Bt(l.$slots, "filter"),
              M[0] || (M[0] = ve("   ", -1)),
              M[1] || (M[1] = W("span", { id: "curerror" }, null, -1))
            ])
          ])
        ]),
        g.helpUrl ? (K(), J("div", Uh, [
          W("h1", null, [
            zt((K(), J("a", {
              class: "ms-1",
              href: `/static/doc/${g.helpUrl}`,
              target: "_blank",
              "data-bs-placement": "top",
              "data-bs-offset": "0,7"
            }, [...M[2] || (M[2] = [
              W("span", { class: "fa fa-question" }, null, -1)
            ])], 8, jh)), [
              [T, I(vt)(I(it)("Help"))]
            ])
          ])
        ])) : qt("", !0)
      ]);
    };
  }
}, Hh = {
  key: 0,
  class: "alert alert-warning m-2",
  role: "alert"
}, vd = {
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
  setup(g, { expose: l, emit: M }) {
    const T = g, F = M, { el: tt, renderer: ft, error: Z, mount: X, update: G, remount: rt } = Tf({
      factory: (Q) => T.factory(Q),
      rendererOptions: () => T.rendererOptions,
      data: () => T.data,
      mountArgs: () => T.mountArgs,
      autoResize: T.autoResize,
      onMount: (Q) => {
        F("mounted", Q), F("ready", Q);
      },
      onUpdate: (Q) => F("updated", Q)
    });
    return Kn(Z, (Q) => {
      Q && F("error", Q);
    }), l({ el: tt, renderer: ft, mount: X, update: G, remount: rt }), (Q, lt) => (K(), J("div", {
      ref_key: "el",
      ref: tt,
      class: "d3-chart",
      style: ss(g.style)
    }, [
      Bt(Q.$slots, "default"),
      I(Z) ? (K(), J("div", Hh, Wt(I(it)("Chart could not be rendered.")), 1)) : qt("", !0)
    ], 4));
  }
}, Gh = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, Vh = ["href"], _s = {
  __name: "NotFound",
  setup(g) {
    const l = Ln(), M = Mt(() => l.base);
    return (T, F) => (K(), J("div", Gh, [
      ve(Wt(I(it)("Page not found:")) + " " + Wt(T.$route.path) + ". ", 1),
      W("a", {
        href: M.value + "/",
        class: "text-decoration-underline ms-2"
      }, Wt(I(it)("Back to dashboard")), 9, Vh)
    ]));
  }
}, Yh = {
  key: 0,
  class: "text-center mt-5"
}, Wh = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, _d = {
  __name: "GridReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(g) {
    const l = g, {
      meta: M,
      loading: T,
      error: F,
      isNotFound: tt,
      reload: ft,
      origin: Z,
      search: X,
      title: G
    } = ms(["grid", "pegging"]), rt = Mt(() => G.value ?? l.title ?? null);
    return (Q, lt) => (K(), J("div", null, [
      I(T) ? (K(), J("div", Yh, [...lt[1] || (lt[1] = [
        W("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : I(tt) ? (K(), ni(_s, { key: 1 })) : I(F) ? (K(), J("div", Wh, [
        ve(Wt(I(it)("Failed to load this report.")) + " ", 1),
        W("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: lt[0] || (lt[0] = Co((...ct) => I(ft) && I(ft)(...ct), ["prevent"]))
        }, Wt(I(it)("Retry")), 1)
      ])) : I(M) ? (K(), ni(Sh, {
        key: 3,
        meta: I(M),
        origin: I(Z),
        search: I(X),
        title: rt.value,
        "post-title": g.postTitle,
        "help-url": g.helpUrl
      }, {
        save_undo_buttons: Re((ct) => [
          Bt(Q.$slots, "save_undo_buttons", ln(cn(ct)))
        ]),
        toolicons: Re((ct) => [
          Bt(Q.$slots, "toolicons", ln(cn(ct)))
        ]),
        "toolicons-extra": Re((ct) => [
          Bt(Q.$slots, "toolicons-extra", ln(cn(ct)))
        ]),
        after_table: Re((ct) => [
          Bt(Q.$slots, "after_table", ln(cn(ct)))
        ]),
        "empty-message": Re((ct) => [
          Bt(Q.$slots, "empty-message", ln(cn(ct)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search", "title", "post-title", "help-url"])) : qt("", !0)
    ]));
  }
}, Xh = {
  key: 0,
  class: "text-center mt-5"
}, Zh = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, yd = {
  __name: "PivotReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(g) {
    const l = g, {
      meta: M,
      loading: T,
      error: F,
      isNotFound: tt,
      reload: ft,
      origin: Z,
      search: X,
      title: G
    } = ms(["pivot"]), rt = Mt(() => G.value ?? l.title ?? null);
    return (Q, lt) => (K(), J("div", null, [
      I(T) ? (K(), J("div", Xh, [...lt[1] || (lt[1] = [
        W("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : I(tt) ? (K(), ni(_s, { key: 1 })) : I(F) ? (K(), J("div", Zh, [
        ve(Wt(I(it)("Failed to load this report.")) + " ", 1),
        W("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: lt[0] || (lt[0] = Co((...ct) => I(ft) && I(ft)(...ct), ["prevent"]))
        }, Wt(I(it)("Retry")), 1)
      ])) : I(M) ? (K(), ni(Ih, {
        key: 3,
        meta: I(M),
        origin: I(Z),
        search: I(X),
        title: rt.value,
        "post-title": g.postTitle,
        "help-url": g.helpUrl
      }, {
        toolicons: Re((ct) => [
          Bt(Q.$slots, "toolicons", ln(cn(ct)))
        ]),
        "toolicons-extra": Re((ct) => [
          Bt(Q.$slots, "toolicons-extra", ln(cn(ct)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search", "title", "post-title", "help-url"])) : qt("", !0)
    ]));
  }
};
export {
  vd as D3Chart,
  vs as DetailHeader,
  $f as FormatterCreatorKey,
  Sh as FreppleGrid,
  Ih as FrepplePivotGrid,
  _d as GridReportView,
  _s as NotFound,
  Df as PivotRendererKey,
  yd as PivotReportView,
  ts as THEME_BOOTSTRAP_ID,
  es as THEME_FONTS_ID,
  md as TitleRow,
  Ff as TreeCreatorKey,
  je as apiFetch,
  ed as apiGet,
  xf as apiPost,
  rs as applyTheme,
  gd as callWidget,
  vt as capfirst,
  pd as clearScopedSvgs,
  Rf as consumeEmbeddedBootstrap,
  Yt as d3,
  od as defineRouteTitle,
  Pf as fetchReportPreferences,
  kf as formatTitle,
  hs as getBranding,
  wf as getCsrfToken,
  No as getEmbeddedBootstrap,
  ad as getRouteTitleFn,
  fn as graph,
  oi as i18nVersion,
  nd as interpolate,
  fd as measureSingle,
  hd as measureWidth,
  qf as normalizePermission,
  td as onJsonResponse,
  ri as publishPreferences,
  rd as reloadCatalog,
  gs as resolveRouteTitle,
  cd as resolveSingleElement,
  dd as resolveTargets,
  ud as routeUrl,
  Cf as setDocumentTitle,
  id as setExactTitle,
  it as t,
  Tf as useD3Chart,
  sd as usePermissions,
  ld as useProvidedCreator,
  Lf as useReportMeta,
  ms as useReportScreen,
  Ln as useSpaStore
};
