import { defineStore as gf } from "pinia";
import { ref as pe, shallowRef as ti, onMounted as xo, nextTick as Jn, watch as Kn, toValue as Jr, onBeforeUnmount as oi, toRaw as Kr, computed as Tt, inject as ni, resolveDirective as ko, openBlock as Q, createElementBlock as et, Fragment as ze, createElementVNode as Z, createTextVNode as Re, toDisplayString as ee, renderSlot as Zt, withDirectives as Nt, unref as $, createCommentVNode as qt, renderList as ss, normalizeClass as wo, createVNode as ls, withCtx as Ue, withModifiers as So, normalizeStyle as cs, createStaticVNode as mf, createBlock as ri, normalizeProps as zn, guardReactiveProps as Tn } from "vue";
import { useRoute as vf, useRouter as fs } from "vue-router";
function _f() {
  const M = "csrftoken=", c = decodeURIComponent(document.cookie);
  for (let E of c.split(";"))
    if (E = E.trim(), E.indexOf(M) === 0) return E.substring(M.length);
  return "";
}
const ei = [];
function Bh(M) {
  return typeof M == "function" && ei.push(M), () => {
    const c = ei.indexOf(M);
    c !== -1 && ei.splice(c, 1);
  };
}
function yf(M, c) {
  if (!(!M || typeof M != "object"))
    for (const E of ei.slice())
      try {
        E(M, c);
      } catch {
      }
}
async function He(M, c = {}, E = null) {
  const U = (E && E.prefix || "") + M, it = (c.method || "GET").toUpperCase(), pt = { "X-Requested-With": "XMLHttpRequest", ...c.headers || {} };
  E && E.menuVersion != null && !pt["X-Menu-Version"] && (pt["X-Menu-Version"] = String(E.menuVersion)), c.body && !pt["Content-Type"] && typeof c.body == "string" && (pt["Content-Type"] = "application/json"), it !== "GET" && it !== "HEAD" && it !== "OPTIONS" && (pt["X-CSRFToken"] = _f());
  const J = await fetch(U, {
    credentials: "same-origin",
    ...c,
    method: it,
    headers: pt
  });
  if (J.status === 401) {
    const X = J.headers.get("X-Login-URL"), W = window.location.pathname + window.location.search, nt = (dt) => (dt || "").startsWith("/data/login/"), H = X ? new URL(X, window.location.origin) : null, ht = H ? H.pathname + H.search : null;
    throw nt(window.location.pathname) && (!ht || nt(H.pathname)) ? new Error("Session expired") : ht && ht === W ? new Error("Session expired") : (X ? window.location.href = X : window.location.reload(), new Error("Session expired"));
  }
  if (J.redirected && (J.headers.get("content-type") || "").toLowerCase().includes("text/html"))
    throw window.location.reload(), new Error("Session expired");
  if (!J.ok) {
    const X = await J.text().catch(() => ""), W = new Error(`Request failed (${J.status})`);
    W.status = J.status, W.detail = X;
    try {
      W.data = JSON.parse(X);
    } catch {
    }
    throw W;
  }
  if ((J.headers.get("content-type") || "").includes("application/json")) {
    const X = await J.json();
    return yf(X, E), X;
  }
  return J.text();
}
function es(M, c = null, E = {}) {
  return He(M, { ...E, method: "GET" }, c);
}
function wf(M, c, E = null, F = {}) {
  return He(
    M,
    {
      ...F,
      method: "POST",
      body: typeof c == "string" ? c : JSON.stringify(c)
    },
    E
  );
}
const ns = "spa-theme-bootstrap", rs = "spa-theme-fonts";
function is(M) {
  return `/static/${M.replace(/^\/+/, "")}`;
}
function os(M) {
  if (!M || typeof document > "u") return;
  let c = document.getElementById(ns);
  c || (c = document.createElement("link"), c.id = ns, c.rel = "stylesheet", document.head.appendChild(c)), c.href = is(`css/${M}/bootstrap.min.css`);
  let E = document.getElementById(rs);
  E || (E = document.createElement("link"), E.id = rs, E.rel = "stylesheet", document.head.appendChild(E)), E.href = is(`css/${M}/fonts.css`);
}
const bf = 10;
function Mf() {
  const M = window.__SPA__ && window.__SPA__.breadcrumbs || [];
  return Array.isArray(M) ? M : [];
}
const Rn = gf("spa", {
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
    reportMeta: {},
    breadcrumbs: Mf(),
    loaded: !1,
    loading: !1,
    error: null
  }),
  getters: {
    themes: (M) => M.ui.themes || [],
    theme: (M) => M.ui.theme || "earth",
    language: (M) => M.ui.language || "en",
    isStaff: (M) => !!(M.user && M.user.is_staff),
    isAuthenticated: (M) => !!(M.user && M.user.username),
    scenarios: (M) => M.scenario && M.scenario.available || [],
    currentScenario: (M) => M.scenario && M.scenario.current || {},
    /** Absolute base URL used to reach the frePPLe C++ planning engine. */
    serviceUrl: (M) => M.webservice.proxied ? `${M.prefix}/svc/${M.database}/` : `${location.protocol}//${M.webservice.port}/`
  },
  actions: {
    seedFromWindow(M) {
      if (M) {
        if (typeof M.base == "string") {
          this.base = M.base;
          const c = M.base.endsWith("/") && M.base.length > 1 ? M.base.slice(0, -1) : M.base;
          this.prefix = c === "/" ? "" : c;
        }
        typeof M.menu_version < "u" && (this.menuVersion = M.menu_version), M.version && (this.ui = { ...this.ui, version: M.version });
      }
    },
    apply(M) {
      this.prefix = M.prefix || "", this.database = M.database || "default", this.user = M.user || {}, this.scenario = M.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...M.ui || {} }, this.menu = M.menu || [], this.menuVersion = M.menu_version || 0, this.webservice = M.webservice || this.webservice, this.horizon = M.horizon || this.horizon, this.unreadMessages = M.unread_messages || 0, this.messages = M.messages || [], this.preferences = M.preferences || this.preferences || {}, this.spaApps = M.spa_apps || M.spaApps || this.spaApps || [], os(this.ui.theme);
    },
    async load() {
      this.loading = !0, this.error = null;
      try {
        const M = await He("/spa/api/bootstrap/", {}, this);
        return this.apply(M), this.loaded = !0, M;
      } catch (M) {
        if (M && M.status === 401)
          return this.apply({
            user: { is_authenticated: !1, is_staff: !1, is_superuser: !1 },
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
            public: !0
          }), this.loaded = !0, null;
        throw this.error = M, M;
      } finally {
        this.loading = !1;
      }
    },
    async refreshMenu(M) {
      try {
        const c = await He(
          "/spa/api/bootstrap/",
          M ? { signal: M } : {},
          this
        );
        return this.menu = c.menu || this.menu, this.menuVersion = c.menu_version || this.menuVersion, this.unreadMessages = c.unread_messages ?? this.unreadMessages, (c.spa_apps || c.spaApps) && (this.spaApps = c.spa_apps || c.spaApps), c;
      } catch (c) {
        throw console.warn("Failed to refresh the navigation menu", c), c;
      }
    },
    async refreshUnread() {
      try {
        const M = await He("/inbox/", {}, this);
        M && typeof M.unread == "number" && (this.unreadMessages = M.unread);
      } catch {
      }
    },
    setTheme(M) {
      this.ui = { ...this.ui, theme: M }, os(M);
    },
    /**
     * Apply a menu pushed together with a data response (same mechanism as
     * the per-report preferences sync). Returns true when the shell state
     * changed. Best-effort: never throws.
     */
    syncMenu(M) {
      try {
        if (!M || typeof M != "object") return !1;
        const c = M.menu_version != null ? M.menu_version : M.menuVersion;
        if (typeof c != "number" || !(c > (this.menuVersion || 0)))
          return !1;
        M.menu && (this.menu = M.menu), this.menuVersion = c;
        const E = M.spa_apps || M.spaApps;
        return E && (this.spaApps = E), !0;
      } catch {
        return !1;
      }
    },
    pushCrumb(M, c) {
      if (!M) return;
      const E = M.charAt(0).toUpperCase() + M.slice(1), F = this.breadcrumbs.slice(), U = F.findIndex((it) => it.title.toLowerCase() === E.toLowerCase());
      if (U !== -1)
        F.splice(U, 1), F.push({ title: E, url: c });
      else
        for (F.push({ title: E, url: c }); F.length > bf; ) F.shift();
      this.breadcrumbs = F;
    },
    setBreadcrumbs(M) {
      this.breadcrumbs = Array.isArray(M) ? M : [];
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
    async saveHorizon(M) {
      const c = new URLSearchParams(M).toString();
      await He(
        "/horizon/",
        {
          method: "POST",
          body: c,
          headers: { "Content-Type": "application/x-www-form-urlencoded" }
        },
        this
      ), this.horizon = { ...this.horizon, user: { ...this.horizon.user, ...M } };
    },
    getReportMeta(M) {
      return this.reportMeta && this.reportMeta[M] || null;
    },
    setReportMeta(M, c) {
      !M || !c || (this.reportMeta = { ...this.reportMeta || {}, [M]: c });
    },
    async saveSettings(M) {
      const c = await wf("/settings/", M, this);
      if (M && typeof M == "object") {
        const E = { ...this.preferences || {} };
        for (const F of Object.keys(M))
          E[F] = { ...E[F] || {}, ...M[F] || {} };
        this.preferences = E;
      }
      return c;
    }
  }
}), Co = pe(0);
function at(M) {
  return M ? (Co.value, typeof window < "u" && typeof window.gettext == "function" ? window.gettext(M) : M) : "";
}
function jh(M, c) {
  return Co.value, typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(M, c) : M;
}
function bt(M) {
  return M ? M.charAt(0).toUpperCase() + M.slice(1) : "";
}
async function Uh() {
  typeof window > "u" || typeof document > "u" || (await new Promise((M, c) => {
    const E = document.createElement("script");
    E.src = `/data/jsi18n/?_=${Date.now()}`, E.async = !0, E.onload = () => {
      E.remove(), M();
    }, E.onerror = () => {
      E.remove(), c(new Error("catalog reload failed"));
    }, document.head.appendChild(E);
  }), Co.value += 1);
}
function xf(M) {
  return M && M.__esModule && Object.prototype.hasOwnProperty.call(M, "default") ? M.default : M;
}
var yo = { exports: {} }, as;
function kf() {
  return as || (as = 1, (function(M) {
    (function() {
      var c = {
        version: "3.5.17"
      }, E = [].slice, F = function(t) {
        return E.call(t);
      }, U = this.document;
      function it(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function pt(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (U)
        try {
          F(U.documentElement.childNodes)[0].nodeType;
        } catch {
          F = function(e) {
            for (var n = e.length, r = new Array(n); n--; ) r[n] = e[n];
            return r;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), U)
        try {
          U.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var J = this.Element.prototype, K = J.setAttribute, X = J.setAttributeNS, W = this.CSSStyleDeclaration.prototype, nt = W.setProperty;
          J.setAttribute = function(e, n) {
            K.call(this, e, n + "");
          }, J.setAttributeNS = function(e, n, r) {
            X.call(this, e, n, r + "");
          }, W.setProperty = function(e, n, r) {
            nt.call(this, e, n + "", r);
          };
        }
      c.ascending = H;
      function H(t, e) {
        return t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
      }
      c.descending = function(t, e) {
        return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
      }, c.min = function(t, e) {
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
      }, c.max = function(t, e) {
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
      }, c.extent = function(t, e) {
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
      function ht(t) {
        return t === null ? NaN : +t;
      }
      function dt(t) {
        return !isNaN(t);
      }
      c.sum = function(t, e) {
        var n = 0, r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) dt(i = +t[o]) && (n += i);
        else
          for (; ++o < r; ) dt(i = +e.call(t, t[o], o)) && (n += i);
        return n;
      }, c.mean = function(t, e) {
        var n = 0, r = t.length, i, o = -1, u = r;
        if (arguments.length === 1)
          for (; ++o < r; ) dt(i = ht(t[o])) ? n += i : --u;
        else
          for (; ++o < r; ) dt(i = ht(e.call(t, t[o], o))) ? n += i : --u;
        if (u) return n / u;
      }, c.quantile = function(t, e) {
        var n = (t.length - 1) * e + 1, r = Math.floor(n), i = +t[r - 1], o = n - r;
        return o ? i + o * (t[r] - i) : i;
      }, c.median = function(t, e) {
        var n = [], r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) dt(i = ht(t[o])) && n.push(i);
        else
          for (; ++o < r; ) dt(i = ht(e.call(t, t[o], o))) && n.push(i);
        if (n.length) return c.quantile(n.sort(H), 0.5);
      }, c.variance = function(t, e) {
        var n = t.length, r = 0, i, o, u = 0, a = -1, s = 0;
        if (arguments.length === 1)
          for (; ++a < n; )
            dt(i = ht(t[a])) && (o = i - r, r += o / ++s, u += o * (i - r));
        else
          for (; ++a < n; )
            dt(i = ht(e.call(t, t[a], a))) && (o = i - r, r += o / ++s, u += o * (i - r));
        if (s > 1) return u / (s - 1);
      }, c.deviation = function() {
        var t = c.variance.apply(this, arguments);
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
      var vt = $t(H);
      c.bisectLeft = vt.left, c.bisect = c.bisectRight = vt.right, c.bisector = function(t) {
        return $t(t.length === 1 ? function(e, n) {
          return H(t(e), n);
        } : t);
      }, c.shuffle = function(t, e, n) {
        (r = arguments.length) < 3 && (n = t.length, r < 2 && (e = 0));
        for (var r = n - e, i, o; r; )
          o = Math.random() * r-- | 0, i = t[r + e], t[r + e] = t[o + e], t[o + e] = i;
        return t;
      }, c.permute = function(t, e) {
        for (var n = e.length, r = new Array(n); n--; ) r[n] = t[e[n]];
        return r;
      }, c.pairs = function(t) {
        for (var e = 0, n = t.length - 1, r = t[0], i = new Array(n < 0 ? 0 : n); e < n; ) i[e] = [r, r = t[++e]];
        return i;
      }, c.transpose = function(t) {
        if (!(o = t.length)) return [];
        for (var e = -1, n = c.min(t, yt), r = new Array(n); ++e < n; )
          for (var i = -1, o, u = r[e] = new Array(o); ++i < o; )
            u[i] = t[i][e];
        return r;
      };
      function yt(t) {
        return t.length;
      }
      c.zip = function() {
        return c.transpose(arguments);
      }, c.keys = function(t) {
        var e = [];
        for (var n in t) e.push(n);
        return e;
      }, c.values = function(t) {
        var e = [];
        for (var n in t) e.push(t[n]);
        return e;
      }, c.entries = function(t) {
        var e = [];
        for (var n in t) e.push({
          key: n,
          value: t[n]
        });
        return e;
      }, c.merge = function(t) {
        for (var e = t.length, n, r = -1, i = 0, o, u; ++r < e; ) i += t[r].length;
        for (o = new Array(i); --e >= 0; )
          for (u = t[e], n = u.length; --n >= 0; )
            o[--i] = u[n];
        return o;
      };
      var B = Math.abs;
      c.range = function(t, e, n) {
        if (arguments.length < 3 && (n = 1, arguments.length < 2 && (e = t, t = 0)), (e - t) / n === 1 / 0) throw new Error("infinite range");
        var r = [], i = Dt(B(n)), o = -1, u;
        if (t *= i, e *= i, n *= i, n < 0) for (; (u = t + n * ++o) > e; ) r.push(u / i);
        else for (; (u = t + n * ++o) < e; ) r.push(u / i);
        return r;
      };
      function Dt(t) {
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
      c.map = function(t, e) {
        var n = new xt();
        if (t instanceof xt)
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
      function xt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var xe = "__proto__", ge = "\0";
      It(xt, {
        has: jt,
        get: function(t) {
          return this._[ue(t)];
        },
        set: function(t, e) {
          return this._[ue(t)] = e;
        },
        remove: Vt,
        keys: fn,
        values: function() {
          var t = [];
          for (var e in this._) t.push(this._[e]);
          return t;
        },
        entries: function() {
          var t = [];
          for (var e in this._) t.push({
            key: me(e),
            value: this._[e]
          });
          return t;
        },
        size: hn,
        empty: dn,
        forEach: function(t) {
          for (var e in this._) t.call(this, me(e), this._[e]);
        }
      });
      function ue(t) {
        return (t += "") === xe || t[0] === ge ? ge + t : t;
      }
      function me(t) {
        return (t += "")[0] === ge ? t.slice(1) : t;
      }
      function jt(t) {
        return ue(t) in this._;
      }
      function Vt(t) {
        return (t = ue(t)) in this._ && delete this._[t];
      }
      function fn() {
        var t = [];
        for (var e in this._) t.push(me(e));
        return t;
      }
      function hn() {
        var t = 0;
        for (var e in this._) ++t;
        return t;
      }
      function dn() {
        for (var t in this._) return !1;
        return !0;
      }
      c.nest = function() {
        var t = {}, e = [], n = [], r, i;
        function o(a, s, l) {
          if (l >= e.length) return i ? i.call(t, s) : r ? s.sort(r) : s;
          for (var f = -1, h = s.length, d = e[l++], m, w, p, g = new xt(), v; ++f < h; )
            (v = g.get(m = d(w = s[f]))) ? v.push(w) : g.set(m, [w]);
          return a ? (w = a(), p = function(b, _) {
            w.set(b, o(a, _, l));
          }) : (w = {}, p = function(b, _) {
            w[b] = o(a, _, l);
          }), g.forEach(p), w;
        }
        function u(a, s) {
          if (s >= e.length) return a;
          var l = [], f = n[s++];
          return a.forEach(function(h, d) {
            l.push({
              key: h,
              values: u(d, s)
            });
          }), f ? l.sort(function(h, d) {
            return f(h.key, d.key);
          }) : l;
        }
        return t.map = function(a, s) {
          return o(s, a, 0);
        }, t.entries = function(a) {
          return u(o(c.map, a, 0), 0);
        }, t.key = function(a) {
          return e.push(a), t;
        }, t.sortKeys = function(a) {
          return n[e.length - 1] = a, t;
        }, t.sortValues = function(a) {
          return r = a, t;
        }, t.rollup = function(a) {
          return i = a, t;
        }, t;
      }, c.set = function(t) {
        var e = new Le();
        if (t) for (var n = 0, r = t.length; n < r; ++n) e.add(t[n]);
        return e;
      };
      function Le() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      It(Le, {
        has: jt,
        add: function(t) {
          return this._[ue(t += "")] = !0, t;
        },
        remove: Vt,
        values: fn,
        size: hn,
        empty: dn,
        forEach: function(t) {
          for (var e in this._) t.call(this, me(e));
        }
      }), c.behavior = {};
      function Rt(t) {
        return t;
      }
      c.rebind = function(t, e) {
        for (var n = 1, r = arguments.length, i; ++n < r; ) t[i = arguments[n]] = tt(t, e, e[i]);
        return t;
      };
      function tt(t, e, n) {
        return function() {
          var r = n.apply(e, arguments);
          return r === e ? t : r;
        };
      }
      function ot(t, e) {
        if (e in t) return e;
        e = e.charAt(0).toUpperCase() + e.slice(1);
        for (var n = 0, r = St.length; n < r; ++n) {
          var i = St[n] + e;
          if (i in t) return i;
        }
      }
      var St = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function ut() {
      }
      c.dispatch = function() {
        for (var t = new st(), e = -1, n = arguments.length; ++e < n; ) t[arguments[e]] = Et(t);
        return t;
      };
      function st() {
      }
      st.prototype.on = function(t, e) {
        var n = t.indexOf("."), r = "";
        if (n >= 0 && (r = t.slice(n + 1), t = t.slice(0, n)), t) return arguments.length < 2 ? this[t].on(r) : this[t].on(r, e);
        if (arguments.length === 2) {
          if (e == null) for (t in this)
            this.hasOwnProperty(t) && this[t].on(r, null);
          return this;
        }
      };
      function Et(t) {
        var e = [], n = new xt();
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
      c.event = null;
      function Qt() {
        c.event.preventDefault();
      }
      function Ge() {
        for (var t = c.event, e; e = t.sourceEvent; ) t = e;
        return t;
      }
      function Ye(t) {
        for (var e = new st(), n = 0, r = arguments.length; ++n < r; ) e[arguments[n]] = Et(e);
        return e.of = function(i, o) {
          return function(u) {
            try {
              var a = u.sourceEvent = c.event;
              u.target = t, c.event = u, e[u.type].apply(i, o);
            } finally {
              c.event = a;
            }
          };
        }, e;
      }
      c.requote = function(t) {
        return t.replace(ai, "\\$&");
      };
      var ai = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, pn = {}.__proto__ ? function(t, e) {
        t.__proto__ = e;
      } : function(t, e) {
        for (var n in e) t[n] = e[n];
      };
      function ve(t) {
        return pn(t, wt), t;
      }
      var Ln = function(t, e) {
        return e.querySelector(t);
      }, Pn = function(t, e) {
        return e.querySelectorAll(t);
      }, Ve = function(t, e) {
        var n = t.matches || t[ot(t, "matchesSelector")];
        return Ve = function(r, i) {
          return n.call(r, i);
        }, Ve(t, e);
      };
      typeof Sizzle == "function" && (Ln = function(t, e) {
        return Sizzle(t, e)[0] || null;
      }, Pn = Sizzle, Ve = Sizzle.matchesSelector), c.selection = function() {
        return c.select(U.documentElement);
      };
      var wt = c.selection.prototype = [];
      wt.select = function(t) {
        var e = [], n, r, i, o;
        t = Dn(t);
        for (var u = -1, a = this.length; ++u < a; ) {
          e.push(n = []), n.parentNode = (i = this[u]).parentNode;
          for (var s = -1, l = i.length; ++s < l; )
            (o = i[s]) ? (n.push(r = t.call(o, o.__data__, s, u)), r && "__data__" in o && (r.__data__ = o.__data__)) : n.push(null);
        }
        return ve(e);
      };
      function Dn(t) {
        return typeof t == "function" ? t : function() {
          return Ln(t, this);
        };
      }
      wt.selectAll = function(t) {
        var e = [], n, r;
        t = G(t);
        for (var i = -1, o = this.length; ++i < o; )
          for (var u = this[i], a = -1, s = u.length; ++a < s; )
            (r = u[a]) && (e.push(n = F(t.call(r, r.__data__, a, i))), n.parentNode = r);
        return ve(e);
      };
      function G(t) {
        return typeof t == "function" ? t : function() {
          return Pn(t, this);
        };
      }
      var j = "http://www.w3.org/1999/xhtml", mt = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: j,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      c.ns = {
        prefix: mt,
        qualify: function(t) {
          var e = t.indexOf(":"), n = t;
          return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), mt.hasOwnProperty(n) ? {
            space: mt[n],
            local: t
          } : t;
        }
      }, wt.attr = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node();
            return t = c.ns.qualify(t), t.local ? n.getAttributeNS(t.space, t.local) : n.getAttribute(t);
          }
          for (e in t) this.each(Mt(e, t[e]));
          return this;
        }
        return this.each(Mt(t, e));
      };
      function Mt(t, e) {
        t = c.ns.qualify(t);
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
      function Pe(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      wt.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node(), r = (t = _t(t)).length, i = -1;
            if (e = n.classList) {
              for (; ++i < r; ) if (!e.contains(t[i])) return !1;
            } else
              for (e = n.getAttribute("class"); ++i < r; ) if (!gt(t[i]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(Xe(e, t[e]));
          return this;
        }
        return this.each(Xe(t, e));
      };
      function gt(t) {
        return new RegExp("(?:^|\\s+)" + c.requote(t) + "(?:\\s+|$)", "g");
      }
      function _t(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function Xe(t, e) {
        t = _t(t).map(gn);
        var n = t.length;
        function r() {
          for (var o = -1; ++o < n; ) t[o](this, e);
        }
        function i() {
          for (var o = -1, u = e.apply(this, arguments); ++o < n; ) t[o](this, u);
        }
        return typeof e == "function" ? i : r;
      }
      function gn(t) {
        var e = gt(t);
        return function(n, r) {
          if (i = n.classList) return r ? i.add(t) : i.remove(t);
          var i = n.getAttribute("class") || "";
          r ? (e.lastIndex = 0, e.test(i) || n.setAttribute("class", Pe(i + " " + t))) : n.setAttribute("class", Pe(i.replace(e, " ")));
        };
      }
      wt.style = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = "");
            for (n in t) this.each(We(n, t[n], e));
            return this;
          }
          if (r < 2) {
            var i = this.node();
            return pt(i).getComputedStyle(i, null).getPropertyValue(t);
          }
          n = "";
        }
        return this.each(We(t, e, n));
      };
      function We(t, e, n) {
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
          for (e in t) this.each(_e(e, t[e]));
          return this;
        }
        return this.each(_e(t, e));
      };
      function _e(t, e) {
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
        return t = Ro(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function Ro(t) {
        function e() {
          var r = this.ownerDocument, i = this.namespaceURI;
          return i === j && r.documentElement.namespaceURI === j ? r.createElement(t) : r.createElementNS(i, t);
        }
        function n() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = c.ns.qualify(t)).local ? n : e;
      }
      wt.insert = function(t, e) {
        return t = Ro(t), e = Dn(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, wt.remove = function() {
        return this.each(vs);
      };
      function vs() {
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
          var d, m = f.length, w = h.length, p = Math.min(m, w), g = new Array(w), v = new Array(w), b = new Array(m), _, y;
          if (e) {
            var C = new xt(), S = new Array(m), k;
            for (d = -1; ++d < m; )
              (_ = f[d]) && (C.has(k = e.call(_, _.__data__, d)) ? b[d] = _ : C.set(k, _), S[d] = k);
            for (d = -1; ++d < w; )
              (_ = C.get(k = e.call(h, y = h[d], d))) ? _ !== !0 && (g[d] = _, _.__data__ = y) : v[d] = ui(y), C.set(k, !0);
            for (d = -1; ++d < m; )
              d in S && C.get(S[d]) !== !0 && (b[d] = f[d]);
          } else {
            for (d = -1; ++d < p; )
              _ = f[d], y = h[d], _ ? (_.__data__ = y, g[d] = _) : v[d] = ui(y);
            for (; d < w; ++d)
              v[d] = ui(h[d]);
            for (; d < m; ++d)
              b[d] = f[d];
          }
          v.update = g, v.parentNode = g.parentNode = b.parentNode = f.parentNode, a.push(v), s.push(g), l.push(b);
        }
        var a = Po([]), s = ve([]), l = ve([]);
        if (typeof t == "function")
          for (; ++n < r; )
            u(i = this[n], t.call(i, i.parentNode.__data__, n));
        else
          for (; ++n < r; )
            u(i = this[n], t);
        return s.enter = function() {
          return a;
        }, s.exit = function() {
          return l;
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
        typeof t != "function" && (t = Lo(t));
        for (var o = 0, u = this.length; o < u; o++) {
          e.push(n = []), n.parentNode = (r = this[o]).parentNode;
          for (var a = 0, s = r.length; a < s; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return ve(e);
      };
      function Lo(t) {
        return function() {
          return Ve(this, t);
        };
      }
      wt.order = function() {
        for (var t = -1, e = this.length; ++t < e; )
          for (var n = this[t], r = n.length - 1, i = n[r], o; --r >= 0; )
            (o = n[r]) && (i && i !== o.nextSibling && i.parentNode.insertBefore(o, i), i = o);
        return this;
      }, wt.sort = function(t) {
        t = _s.apply(this, arguments);
        for (var e = -1, n = this.length; ++e < n; ) this[e].sort(t);
        return this.order();
      };
      function _s(t) {
        return arguments.length || (t = H), function(e, n) {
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
        var e = F(arguments);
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
      function Po(t) {
        return pn(t, Se), t;
      }
      var Se = [];
      c.selection.enter = Po, c.selection.enter.prototype = Se, Se.append = wt.append, Se.empty = wt.empty, Se.node = wt.node, Se.call = wt.call, Se.size = wt.size, Se.select = function(t) {
        for (var e = [], n, r, i, o, u, a = -1, s = this.length; ++a < s; ) {
          i = (o = this[a]).update, e.push(n = []), n.parentNode = o.parentNode;
          for (var l = -1, f = o.length; ++l < f; )
            (u = o[l]) ? (n.push(i[l] = r = t.call(o.parentNode, u.__data__, l, a)), r.__data__ = u.__data__) : n.push(null);
        }
        return ve(e);
      }, Se.insert = function(t, e) {
        return arguments.length < 2 && (e = ys(this)), wt.insert.call(this, t, e);
      };
      function ys(t) {
        var e, n;
        return function(r, i, o) {
          var u = t[o].update, a = u.length, s;
          for (o != n && (n = o, e = 0), i >= e && (e = i + 1); !(s = u[e]) && ++e < a; ) ;
          return s;
        };
      }
      c.select = function(t) {
        var e;
        return typeof t == "string" ? (e = [Ln(t, U)], e.parentNode = U.documentElement) : (e = [t], e.parentNode = it(t)), ve([e]);
      }, c.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = F(Pn(t, U)), e.parentNode = U.documentElement) : (e = F(t), e.parentNode = null), ve([e]);
      }, wt.on = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = !1);
            for (n in t) this.each(Do(n, t[n], e));
            return this;
          }
          if (r < 2) return (r = this.node()["__on" + t]) && r._;
          n = !1;
        }
        return this.each(Do(t, e, n));
      };
      function Do(t, e, n) {
        var r = "__on" + t, i = t.indexOf("."), o = qo;
        i > 0 && (t = t.slice(0, i));
        var u = si.get(t);
        u && (t = u, o = ws);
        function a() {
          var f = this[r];
          f && (this.removeEventListener(t, f, f.$), delete this[r]);
        }
        function s() {
          var f = o(e, F(arguments));
          a.call(this), this.addEventListener(t, this[r] = f, f.$ = n), f._ = e;
        }
        function l() {
          var f = new RegExp("^__on([^.]+)" + c.requote(t) + "$"), h;
          for (var d in this)
            if (h = d.match(f)) {
              var m = this[d];
              this.removeEventListener(h[1], m, m.$), delete this[d];
            }
        }
        return i ? e ? s : a : e ? ut : l;
      }
      var si = c.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      U && si.forEach(function(t) {
        "on" + t in U && si.remove(t);
      });
      function qo(t, e) {
        return function(n) {
          var r = c.event;
          c.event = n, e[0] = this.__data__;
          try {
            t.apply(this, e);
          } finally {
            c.event = r;
          }
        };
      }
      function ws(t, e) {
        var n = qo(t, e);
        return function(r) {
          var i = this, o = r.relatedTarget;
          (!o || o !== i && !(o.compareDocumentPosition(i) & 8)) && n.call(i, r);
        };
      }
      var Ze, bs = 0;
      function tr(t) {
        var e = ".dragsuppress-" + ++bs, n = "click" + e, r = c.select(pt(t)).on("touchmove" + e, Qt).on("dragstart" + e, Qt).on("selectstart" + e, Qt);
        if (Ze == null && (Ze = "onselectstart" in t ? !1 : ot(t.style, "userSelect")), Ze) {
          var i = it(t).style, o = i[Ze];
          i[Ze] = "none";
        }
        return function(u) {
          if (r.on(e, null), Ze && (i[Ze] = o), u) {
            var a = function() {
              r.on(n, null);
            };
            r.on(n, function() {
              Qt(), a();
            }, !0), setTimeout(a, 0);
          }
        };
      }
      c.mouse = function(t) {
        return ci(t, Ge());
      };
      var li = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function ci(t, e) {
        e.changedTouches && (e = e.changedTouches[0]);
        var n = t.ownerSVGElement || t;
        if (n.createSVGPoint) {
          var r = n.createSVGPoint();
          if (li < 0) {
            var i = pt(t);
            if (i.scrollX || i.scrollY) {
              n = c.select("body").append("svg").style({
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
      c.touch = function(t, e, n) {
        if (arguments.length < 3 && (n = e, e = Ge().changedTouches), e) {
          for (var r = 0, i = e.length, o; r < i; ++r)
            if ((o = e[r]).identifier === n)
              return ci(t, o);
        }
      }, c.behavior.drag = function() {
        var t = Ye(i, "drag", "dragstart", "dragend"), e = null, n = o(ut, c.mouse, pt, "mousemove", "mouseup"), r = o(Ms, c.touch, Rt, "touchmove", "touchend");
        function i() {
          this.on("mousedown.drag", n).on("touchstart.drag", r);
        }
        function o(u, a, s, l, f) {
          return function() {
            var h = this, d = c.event.target.correspondingElement || c.event.target, m = h.parentNode, w = t.of(h, arguments), p = 0, g = u(), v = ".drag" + (g == null ? "" : "-" + g), b, _ = c.select(s(d)).on(l + v, S).on(f + v, k), y = tr(d), C = a(m, g);
            e ? (b = e.apply(h, arguments), b = [b.x - C[0], b.y - C[1]]) : b = [0, 0], w({
              type: "dragstart"
            });
            function S() {
              var x = a(m, g), z, R;
              x && (z = x[0] - C[0], R = x[1] - C[1], p |= z | R, C = x, w({
                type: "drag",
                x: x[0] + b[0],
                y: x[1] + b[1],
                dx: z,
                dy: R
              }));
            }
            function k() {
              a(m, g) && (_.on(l + v, null).on(f + v, null), y(p), w({
                type: "dragend"
              }));
            }
          };
        }
        return i.origin = function(u) {
          return arguments.length ? (e = u, i) : e;
        }, c.rebind(i, t, "on");
      };
      function Ms() {
        return c.event.changedTouches[0].identifier;
      }
      c.touches = function(t, e) {
        return arguments.length < 2 && (e = Ge().touches), e ? F(e).map(function(n) {
          var r = ci(t, n);
          return r.identifier = n.identifier, r;
        }) : [];
      };
      var O = 1e-6, er = O * O, ct = Math.PI, ne = 2 * ct, xs = ne - O, Lt = ct / 2, lt = ct / 180, zt = 180 / ct;
      function $o(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function fi(t, e, n) {
        return (e[0] - t[0]) * (n[1] - t[1]) - (e[1] - t[1]) * (n[0] - t[0]);
      }
      function Fo(t) {
        return t > 1 ? 0 : t < -1 ? ct : Math.acos(t);
      }
      function De(t) {
        return t > 1 ? Lt : t < -1 ? -Lt : Math.asin(t);
      }
      function ks(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function Io(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function Ss(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function Oo(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var qn = Math.SQRT2, hi = 2, Bo = 4;
      c.interpolateZoom = function(t, e) {
        var n = t[0], r = t[1], i = t[2], o = e[0], u = e[1], a = e[2], s = o - n, l = u - r, f = s * s + l * l, h, d;
        if (f < er)
          d = Math.log(a / i) / qn, h = function(b) {
            return [n + b * s, r + b * l, i * Math.exp(qn * b * d)];
          };
        else {
          var m = Math.sqrt(f), w = (a * a - i * i + Bo * f) / (2 * i * hi * m), p = (a * a - i * i - Bo * f) / (2 * a * hi * m), g = Math.log(Math.sqrt(w * w + 1) - w), v = Math.log(Math.sqrt(p * p + 1) - p);
          d = (v - g) / qn, h = function(b) {
            var _ = b * d, y = Io(g), C = i / (hi * m) * (y * Ss(qn * _ + g) - ks(g));
            return [n + C * s, r + C * l, i * y / Io(qn * _ + g)];
          };
        }
        return h.duration = d * 1e3, h;
      }, c.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, r, i = [960, 500], o = jo, u = 250, a = 0, s = "mousedown.zoom", l = "mousemove.zoom", f = "mouseup.zoom", h, d = "touchstart.zoom", m, w = Ye(_, "zoomstart", "zoom", "zoomend"), p, g, v, b;
        di || (di = "onwheel" in U ? (nr = function() {
          return -c.event.deltaY * (c.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in U ? (nr = function() {
          return c.event.wheelDelta;
        }, "mousewheel") : (nr = function() {
          return -c.event.detail;
        }, "MozMousePixelScroll"));
        function _(N) {
          N.on(s, q).on(di + ".zoom", T).on("dblclick.zoom", P).on(d, A);
        }
        _.event = function(N) {
          N.each(function() {
            var L = w.of(this, arguments), Y = t;
            un ? c.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, R(L);
            }).tween("zoom:zoom", function() {
              var rt = i[0], ft = i[1], kt = n ? n[0] : rt / 2, At = n ? n[1] : ft / 2, Gt = c.interpolateZoom([(kt - t.x) / t.k, (At - t.y) / t.k, rt / t.k], [(kt - Y.x) / Y.k, (At - Y.y) / Y.k, rt / Y.k]);
              return function(Wt) {
                var Yt = Gt(Wt), Kt = rt / Yt[2];
                this.__chart__ = t = {
                  x: kt - Yt[0] * Kt,
                  y: At - Yt[1] * Kt,
                  k: Kt
                }, I(L);
              };
            }).each("interrupt.zoom", function() {
              D(L);
            }).each("end.zoom", function() {
              D(L);
            }) : (this.__chart__ = t, R(L), I(L), D(L));
          });
        }, _.translate = function(N) {
          return arguments.length ? (t = {
            x: +N[0],
            y: +N[1],
            k: t.k
          }, z(), _) : [t.x, t.y];
        }, _.scale = function(N) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, S(+N), z(), _) : t.k;
        }, _.scaleExtent = function(N) {
          return arguments.length ? (o = N == null ? jo : [+N[0], +N[1]], _) : o;
        }, _.center = function(N) {
          return arguments.length ? (r = N && [+N[0], +N[1]], _) : r;
        }, _.size = function(N) {
          return arguments.length ? (i = N && [+N[0], +N[1]], _) : i;
        }, _.duration = function(N) {
          return arguments.length ? (u = +N, _) : u;
        }, _.x = function(N) {
          return arguments.length ? (g = N, p = N.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, _) : g;
        }, _.y = function(N) {
          return arguments.length ? (b = N, v = N.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, _) : b;
        };
        function y(N) {
          return [(N[0] - t.x) / t.k, (N[1] - t.y) / t.k];
        }
        function C(N) {
          return [N[0] * t.k + t.x, N[1] * t.k + t.y];
        }
        function S(N) {
          t.k = Math.max(o[0], Math.min(o[1], N));
        }
        function k(N, L) {
          L = C(L), t.x += N[0] - L[0], t.y += N[1] - L[1];
        }
        function x(N, L, Y, rt) {
          N.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, S(Math.pow(2, rt)), k(n = L, Y), N = c.select(N), u > 0 && (N = N.transition().duration(u)), N.call(_.event);
        }
        function z() {
          g && g.domain(p.range().map(function(N) {
            return (N - t.x) / t.k;
          }).map(p.invert)), b && b.domain(v.range().map(function(N) {
            return (N - t.y) / t.k;
          }).map(v.invert));
        }
        function R(N) {
          a++ || N({
            type: "zoomstart"
          });
        }
        function I(N) {
          z(), N({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function D(N) {
          --a || (N({
            type: "zoomend"
          }), n = null);
        }
        function q() {
          var N = this, L = w.of(N, arguments), Y = 0, rt = c.select(pt(N)).on(l, At).on(f, Gt), ft = y(c.mouse(N)), kt = tr(N);
          Vr.call(N), R(L);
          function At() {
            Y = 1, k(c.mouse(N), ft), I(L);
          }
          function Gt() {
            rt.on(l, null).on(f, null), kt(Y), D(L);
          }
        }
        function A() {
          var N = this, L = w.of(N, arguments), Y = {}, rt = 0, ft, kt = ".zoom-" + c.event.changedTouches[0].identifier, At = "touchmove" + kt, Gt = "touchend" + kt, Wt = [], Yt = c.select(N), Kt = tr(N);
          te(), R(L), Yt.on(s, null).on(d, te);
          function Ht() {
            var de = c.touches(N);
            return ft = t.k, de.forEach(function(Ot) {
              Ot.identifier in Y && (Y[Ot.identifier] = y(Ot));
            }), de;
          }
          function te() {
            var de = c.event.target;
            c.select(de).on(At, ln).on(Gt, pf), Wt.push(de);
            for (var Ot = c.event.changedTouches, oe = 0, Me = Ot.length; oe < Me; ++oe)
              Y[Ot[oe].identifier] = null;
            var ae = Ht(), Nn = Date.now();
            if (ae.length === 1) {
              if (Nn - m < 500) {
                var cn = ae[0];
                x(N, cn, Y[cn.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), Qt();
              }
              m = Nn;
            } else if (ae.length > 1) {
              var cn = ae[0], je = ae[1], Qr = cn[0] - je[0], ts = cn[1] - je[1];
              rt = Qr * Qr + ts * ts;
            }
          }
          function ln() {
            var de = c.touches(N), Ot, oe, Me, ae;
            Vr.call(N);
            for (var Nn = 0, cn = de.length; Nn < cn; ++Nn, ae = null)
              if (Me = de[Nn], ae = Y[Me.identifier]) {
                if (oe) break;
                Ot = Me, oe = ae;
              }
            if (ae) {
              var je = (je = Me[0] - Ot[0]) * je + (je = Me[1] - Ot[1]) * je, Qr = rt && Math.sqrt(je / rt);
              Ot = [(Ot[0] + Me[0]) / 2, (Ot[1] + Me[1]) / 2], oe = [(oe[0] + ae[0]) / 2, (oe[1] + ae[1]) / 2], S(Qr * ft);
            }
            m = null, k(Ot, oe), I(L);
          }
          function pf() {
            if (c.event.touches.length) {
              for (var de = c.event.changedTouches, Ot = 0, oe = de.length; Ot < oe; ++Ot)
                delete Y[de[Ot].identifier];
              for (var Me in Y)
                return void Ht();
            }
            c.selectAll(Wt).on(kt, null), Yt.on(s, q).on(d, A), Kt(), D(L);
          }
        }
        function T() {
          var N = w.of(this, arguments);
          h ? clearTimeout(h) : (Vr.call(this), e = y(n = r || c.mouse(this)), R(N)), h = setTimeout(function() {
            h = null, D(N);
          }, 50), Qt(), S(Math.pow(2, nr() * 2e-3) * t.k), k(n, e), I(N);
        }
        function P() {
          var N = c.mouse(this), L = Math.log(t.k) / Math.LN2;
          x(this, N, y(N), c.event.shiftKey ? Math.ceil(L) - 1 : Math.floor(L) + 1);
        }
        return c.rebind(_, w, "on");
      };
      var jo = [0, 1 / 0], nr, di;
      c.color = Qe;
      function Qe() {
      }
      Qe.prototype.toString = function() {
        return this.rgb() + "";
      }, c.hsl = ye;
      function ye(t, e, n) {
        return this instanceof ye ? (this.h = +t, this.s = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof ye ? new ye(t.h, t.s, t.l) : Wo("" + t, Zo, ye) : new ye(t, e, n);
      }
      var pi = ye.prototype = new Qe();
      pi.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new ye(this.h, this.s, this.l / t);
      }, pi.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new ye(this.h, this.s, t * this.l);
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
        return new Jt(u(t + 120), u(t), u(t - 120));
      }
      c.hcl = se;
      function se(t, e, n) {
        return this instanceof se ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof se ? new se(t.h, t.c, t.l) : t instanceof le ? Vo(t.l, t.a, t.b) : Vo((t = Qo((t = c.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new se(t, e, n);
      }
      var mi = se.prototype = new Qe();
      mi.brighter = function(t) {
        return new se(this.h, this.c, Math.min(100, this.l + rr * (arguments.length ? t : 1)));
      }, mi.darker = function(t) {
        return new se(this.h, this.c, Math.max(0, this.l - rr * (arguments.length ? t : 1)));
      }, mi.rgb = function() {
        return vi(this.h, this.c, this.l).rgb();
      };
      function vi(t, e, n) {
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new le(n, Math.cos(t *= lt) * e, Math.sin(t) * e);
      }
      c.lab = le;
      function le(t, e, n) {
        return this instanceof le ? (this.l = +t, this.a = +e, void (this.b = +n)) : arguments.length < 2 ? t instanceof le ? new le(t.l, t.a, t.b) : t instanceof se ? vi(t.h, t.c, t.l) : Qo((t = Jt(t)).r, t.g, t.b) : new le(t, e, n);
      }
      var rr = 18, Uo = 0.95047, Ho = 1, Go = 1.08883, _i = le.prototype = new Qe();
      _i.brighter = function(t) {
        return new le(Math.min(100, this.l + rr * (arguments.length ? t : 1)), this.a, this.b);
      }, _i.darker = function(t) {
        return new le(Math.max(0, this.l - rr * (arguments.length ? t : 1)), this.a, this.b);
      }, _i.rgb = function() {
        return Yo(this.l, this.a, this.b);
      };
      function Yo(t, e, n) {
        var r = (t + 16) / 116, i = r + e / 500, o = r - n / 200;
        return i = yi(i) * Uo, r = yi(r) * Ho, o = yi(o) * Go, new Jt(bi(3.2404542 * i - 1.5371385 * r - 0.4985314 * o), bi(-0.969266 * i + 1.8760108 * r + 0.041556 * o), bi(0.0556434 * i - 0.2040259 * r + 1.0572252 * o));
      }
      function Vo(t, e, n) {
        return t > 0 ? new se(Math.atan2(n, e) * zt, Math.sqrt(e * e + n * n), t) : new se(NaN, NaN, t);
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
      c.rgb = Jt;
      function Jt(t, e, n) {
        return this instanceof Jt ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~n)) : arguments.length < 2 ? t instanceof Jt ? new Jt(t.r, t.g, t.b) : Wo("" + t, Jt, gi) : new Jt(t, e, n);
      }
      function Xo(t) {
        return new Jt(t >> 16, t >> 8 & 255, t & 255);
      }
      function ir(t) {
        return Xo(t) + "";
      }
      var or = Jt.prototype = new Qe();
      or.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, n = this.g, r = this.b, i = 30;
        return !e && !n && !r ? new Jt(i, i, i) : (e && e < i && (e = i), n && n < i && (n = i), r && r < i && (r = i), new Jt(Math.min(255, e / t), Math.min(255, n / t), Math.min(255, r / t)));
      }, or.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Jt(t * this.r, t * this.g, t * this.b);
      }, or.hsl = function() {
        return Zo(this.r, this.g, this.b);
      }, or.toString = function() {
        return "#" + mn(this.r) + mn(this.g) + mn(this.b);
      };
      function mn(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function Wo(t, e, n) {
        var r = 0, i = 0, o = 0, u, a, s;
        if (u = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), u)
          switch (a = u[2].split(","), u[1]) {
            case "hsl":
              return n(parseFloat(a[0]), parseFloat(a[1]) / 100, parseFloat(a[2]) / 100);
            case "rgb":
              return e(xi(a[0]), xi(a[1]), xi(a[2]));
          }
        return (s = ar.get(t)) ? e(s.r, s.g, s.b) : (t != null && t.charAt(0) === "#" && !isNaN(s = parseInt(t.slice(1), 16)) && (t.length === 4 ? (r = (s & 3840) >> 4, r = r >> 4 | r, i = s & 240, i = i >> 4 | i, o = s & 15, o = o << 4 | o) : t.length === 7 && (r = (s & 16711680) >> 16, i = (s & 65280) >> 8, o = s & 255)), e(r, i, o));
      }
      function Zo(t, e, n) {
        var r = Math.min(t /= 255, e /= 255, n /= 255), i = Math.max(t, e, n), o = i - r, u, a, s = (i + r) / 2;
        return o ? (a = s < 0.5 ? o / (i + r) : o / (2 - i - r), t == i ? u = (e - n) / o + (e < n ? 6 : 0) : e == i ? u = (n - t) / o + 2 : u = (t - e) / o + 4, u *= 60) : (u = NaN, a = s > 0 && s < 1 ? 0 : u), new ye(u, a, s);
      }
      function Qo(t, e, n) {
        t = Mi(t), e = Mi(e), n = Mi(n);
        var r = wi((0.4124564 * t + 0.3575761 * e + 0.1804375 * n) / Uo), i = wi((0.2126729 * t + 0.7151522 * e + 0.072175 * n) / Ho), o = wi((0.0193339 * t + 0.119192 * e + 0.9503041 * n) / Go);
        return le(116 * i - 16, 500 * (r - i), 200 * (i - o));
      }
      function Mi(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function xi(t) {
        var e = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(e * 2.55) : e;
      }
      var ar = c.map({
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
        ar.set(t, Xo(e));
      });
      function Ct(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      c.functor = Ct, c.xhr = ki(Rt);
      function ki(t) {
        return function(e, n, r) {
          return arguments.length === 2 && typeof n == "function" && (r = n, n = null), ur(e, n, t, r);
        };
      }
      function ur(t, e, n, r) {
        var i = {}, o = c.dispatch("beforesend", "progress", "load", "error"), u = {}, a = new XMLHttpRequest(), s = null;
        this.XDomainRequest && !("withCredentials" in a) && /^(http(s)?:)?\/\//.test(t) && (a = new XDomainRequest()), "onload" in a ? a.onload = a.onerror = l : a.onreadystatechange = function() {
          a.readyState > 3 && l();
        };
        function l() {
          var f = a.status, h;
          if (!f && Es(a) || f >= 200 && f < 300 || f === 304) {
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
          var h = c.event;
          c.event = f;
          try {
            o.progress.call(i, a);
          } finally {
            c.event = h;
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
            return i.send.apply(i, [f].concat(F(arguments)));
          };
        }), i.send = function(f, h, d) {
          if (arguments.length === 2 && typeof h == "function" && (d = h, h = null), a.open(f, t, !0), e != null && !("accept" in u) && (u.accept = e + ",*/*"), a.setRequestHeader) for (var m in u) a.setRequestHeader(m, u[m]);
          return e != null && a.overrideMimeType && a.overrideMimeType(e), s != null && (a.responseType = s), d != null && i.on("error", d).on("load", function(w) {
            d(null, w);
          }), o.beforesend.call(i, a), a.send(h ?? null), i;
        }, i.abort = function() {
          return a.abort(), i;
        }, c.rebind(i, o, "on"), r == null ? i : i.get(Cs(r));
      }
      function Cs(t) {
        return t.length === 1 ? function(e, n) {
          t(e == null ? n : null);
        } : t;
      }
      function Es(t) {
        var e = t.responseType;
        return e && e !== "text" ? t.response : t.responseText;
      }
      c.dsv = function(t, e) {
        var n = new RegExp('["' + t + `
]`), r = t.charCodeAt(0);
        function i(l, f, h) {
          arguments.length < 3 && (h = f, f = null);
          var d = ur(l, e, f == null ? o : u(f), h);
          return d.row = function(m) {
            return arguments.length ? d.response((f = m) == null ? o : u(m)) : f;
          }, d;
        }
        function o(l) {
          return i.parse(l.responseText);
        }
        function u(l) {
          return function(f) {
            return i.parse(f.responseText, l);
          };
        }
        i.parse = function(l, f) {
          var h;
          return i.parseRows(l, function(d, m) {
            if (h) return h(d, m - 1);
            var w = new Function("d", "return {" + d.map(function(p, g) {
              return JSON.stringify(p) + ": d[" + g + "]";
            }).join(",") + "}");
            h = f ? function(p, g) {
              return f(w(p), g);
            } : w;
          });
        }, i.parseRows = function(l, f) {
          var h = {}, d = {}, m = [], w = l.length, p = 0, g = 0, v, b;
          function _() {
            if (p >= w) return d;
            if (b) return b = !1, h;
            var C = p;
            if (l.charCodeAt(C) === 34) {
              for (var S = C; S++ < w; )
                if (l.charCodeAt(S) === 34) {
                  if (l.charCodeAt(S + 1) !== 34) break;
                  ++S;
                }
              p = S + 2;
              var k = l.charCodeAt(S + 1);
              return k === 13 ? (b = !0, l.charCodeAt(S + 2) === 10 && ++p) : k === 10 && (b = !0), l.slice(C + 1, S).replace(/""/g, '"');
            }
            for (; p < w; ) {
              var k = l.charCodeAt(p++), x = 1;
              if (k === 10) b = !0;
              else if (k === 13)
                b = !0, l.charCodeAt(p) === 10 && (++p, ++x);
              else if (k !== r) continue;
              return l.slice(C, p - x);
            }
            return l.slice(C);
          }
          for (; (v = _()) !== d; ) {
            for (var y = []; v !== h && v !== d; )
              y.push(v), v = _();
            f && (y = f(y, g++)) == null || m.push(y);
          }
          return m;
        }, i.format = function(l) {
          if (Array.isArray(l[0])) return i.formatRows(l);
          var f = new Le(), h = [];
          return l.forEach(function(d) {
            for (var m in d)
              f.has(m) || h.push(f.add(m));
          }), [h.map(s).join(t)].concat(l.map(function(d) {
            return h.map(function(m) {
              return s(d[m]);
            }).join(t);
          })).join(`
`);
        }, i.formatRows = function(l) {
          return l.map(a).join(`
`);
        };
        function a(l) {
          return l.map(s).join(t);
        }
        function s(l) {
          return n.test(l) ? '"' + l.replace(/\"/g, '""') + '"' : l;
        }
        return i;
      }, c.csv = c.dsv(",", "text/csv"), c.tsv = c.dsv("	", "text/tab-separated-values");
      var sr, lr, cr, fr, Jo = this[ot(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      c.timer = function() {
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
        return lr ? lr.n = o : sr = o, lr = o, cr || (fr = clearTimeout(fr), cr = 1, Jo(Si)), o;
      }
      function Si() {
        var t = Ko(), e = ta() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(fr), fr = setTimeout(Si, e)), cr = 0) : (cr = 1, Jo(Si));
      }
      c.timer.flush = function() {
        Ko(), ta();
      };
      function Ko() {
        for (var t = Date.now(), e = sr; e; )
          t >= e.t && e.c(t - e.t) && (e.c = null), e = e.n;
        return t;
      }
      function ta() {
        for (var t, e = sr, n = 1 / 0; e; )
          e.c ? (e.t < n && (n = e.t), e = (t = e).n) : e = t ? t.n = e.n : sr = e.n;
        return lr = t, n;
      }
      function Ci(t, e) {
        return e - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      c.round = function(t, e) {
        return e ? Math.round(t * (e = Math.pow(10, e))) / e : Math.round(t);
      };
      var As = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Ns);
      c.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = c.round(t, Ci(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), As[8 + n / 3];
      };
      function Ns(t, e) {
        var n = Math.pow(10, B(8 - e) * 3);
        return {
          scale: e > 8 ? function(r) {
            return r / n;
          } : function(r) {
            return r * n;
          },
          symbol: t
        };
      }
      function zs(t) {
        var e = t.decimal, n = t.thousands, r = t.grouping, i = t.currency, o = r && n ? function(u, a) {
          for (var s = u.length, l = [], f = 0, h = r[0], d = 0; s > 0 && h > 0 && (d + h + 1 > a && (h = Math.max(1, a - d)), l.push(u.substring(s -= h, s + h)), !((d += h + 1) > a)); )
            h = r[f = (f + 1) % r.length];
          return l.reverse().join(n);
        } : Rt;
        return function(u) {
          var a = ea.exec(u), s = a[1] || " ", l = a[2] || ">", f = a[3] || "-", h = a[4] || "", d = a[5], m = +a[6], w = a[7], p = a[8], g = a[9], v = 1, b = "", _ = "", y = !1, C = !0;
          switch (p && (p = +p.substring(1)), (d || s === "0" && l === "=") && (d = s = "0", l = "="), g) {
            case "n":
              w = !0, g = "g";
              break;
            case "%":
              v = 100, _ = "%", g = "f";
              break;
            case "p":
              v = 100, _ = "%", g = "r";
              break;
            case "b":
            case "o":
            case "x":
            case "X":
              h === "#" && (b = "0" + g.toLowerCase());
            case "c":
              C = !1;
            case "d":
              y = !0, p = 0;
              break;
            case "s":
              v = -1, g = "r";
              break;
          }
          h === "$" && (b = i[0], _ = i[1]), g == "r" && !p && (g = "g"), p != null && (g == "g" ? p = Math.max(1, Math.min(21, p)) : (g == "e" || g == "f") && (p = Math.max(0, Math.min(20, p)))), g = Ts.get(g) || Rs;
          var S = d && w;
          return function(k) {
            var x = _;
            if (y && k % 1) return "";
            var z = k < 0 || k === 0 && 1 / k < 0 ? (k = -k, "-") : f === "-" ? "" : f;
            if (v < 0) {
              var R = c.formatPrefix(k, p);
              k = R.scale(k), x = R.symbol + _;
            } else
              k *= v;
            k = g(k, p);
            var I = k.lastIndexOf("."), D, q;
            if (I < 0) {
              var A = C ? k.lastIndexOf("e") : -1;
              A < 0 ? (D = k, q = "") : (D = k.substring(0, A), q = k.substring(A));
            } else
              D = k.substring(0, I), q = e + k.substring(I + 1);
            !d && w && (D = o(D, 1 / 0));
            var T = b.length + D.length + q.length + (S ? 0 : z.length), P = T < m ? new Array(T = m - T + 1).join(s) : "";
            return S && (D = o(P + D, P.length ? m - q.length : 1 / 0)), z += b, k = D + q, (l === "<" ? z + k + P : l === ">" ? P + z + k : l === "^" ? P.substring(0, T >>= 1) + z + k + P.substring(T) : z + (S ? k : P + k)) + x;
          };
        };
      }
      var ea = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Ts = c.map({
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
          return (t = c.round(t, Ci(t, e))).toFixed(Math.max(0, Math.min(20, Ci(t * (1 + 1e-15), e))));
        }
      });
      function Rs(t) {
        return t + "";
      }
      var V = c.time = {}, Ut = Date;
      function Ce() {
        this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
      }
      Ce.prototype = {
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
          Ee.setUTCDate.apply(this._, arguments);
        },
        setDay: function() {
          Ee.setUTCDay.apply(this._, arguments);
        },
        setFullYear: function() {
          Ee.setUTCFullYear.apply(this._, arguments);
        },
        setHours: function() {
          Ee.setUTCHours.apply(this._, arguments);
        },
        setMilliseconds: function() {
          Ee.setUTCMilliseconds.apply(this._, arguments);
        },
        setMinutes: function() {
          Ee.setUTCMinutes.apply(this._, arguments);
        },
        setMonth: function() {
          Ee.setUTCMonth.apply(this._, arguments);
        },
        setSeconds: function() {
          Ee.setUTCSeconds.apply(this._, arguments);
        },
        setTime: function() {
          Ee.setTime.apply(this._, arguments);
        }
      };
      var Ee = Date.prototype;
      function Je(t, e, n) {
        function r(l) {
          var f = t(l), h = o(f, 1);
          return l - f < h - l ? f : h;
        }
        function i(l) {
          return e(l = t(new Ut(l - 1)), 1), l;
        }
        function o(l, f) {
          return e(l = new Ut(+l), f), l;
        }
        function u(l, f, h) {
          var d = i(l), m = [];
          if (h > 1)
            for (; d < f; )
              n(d) % h || m.push(/* @__PURE__ */ new Date(+d)), e(d, 1);
          else
            for (; d < f; ) m.push(/* @__PURE__ */ new Date(+d)), e(d, 1);
          return m;
        }
        function a(l, f, h) {
          try {
            Ut = Ce;
            var d = new Ce();
            return d._ = l, u(d, f, h);
          } finally {
            Ut = Date;
          }
        }
        t.floor = t, t.round = r, t.ceil = i, t.offset = o, t.range = u;
        var s = t.utc = dr(t);
        return s.floor = s, s.round = dr(r), s.ceil = dr(i), s.offset = dr(o), s.range = a, t;
      }
      function dr(t) {
        return function(e, n) {
          try {
            Ut = Ce;
            var r = new Ce();
            return r._ = e, t(r, n)._;
          } finally {
            Ut = Date;
          }
        };
      }
      V.year = Je(function(t) {
        return t = V.day(t), t.setMonth(0, 1), t;
      }, function(t, e) {
        t.setFullYear(t.getFullYear() + e);
      }, function(t) {
        return t.getFullYear();
      }), V.years = V.year.range, V.years.utc = V.year.utc.range, V.day = Je(function(t) {
        var e = new Ut(2e3, 0);
        return e.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), e;
      }, function(t, e) {
        t.setDate(t.getDate() + e);
      }, function(t) {
        return t.getDate() - 1;
      }), V.days = V.day.range, V.days.utc = V.day.utc.range, V.dayOfYear = function(t) {
        var e = V.year(t);
        return Math.floor((t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, e) {
        e = 7 - e;
        var n = V[t] = Je(function(r) {
          return (r = V.day(r)).setDate(r.getDate() - (r.getDay() + e) % 7), r;
        }, function(r, i) {
          r.setDate(r.getDate() + Math.floor(i) * 7);
        }, function(r) {
          var i = V.year(r).getDay();
          return Math.floor((V.dayOfYear(r) + (i + e) % 7) / 7) - (i !== e);
        });
        V[t + "s"] = n.range, V[t + "s"].utc = n.utc.range, V[t + "OfYear"] = function(r) {
          var i = V.year(r).getDay();
          return Math.floor((V.dayOfYear(r) + (i + e) % 7) / 7);
        };
      }), V.week = V.sunday, V.weeks = V.sunday.range, V.weeks.utc = V.sunday.utc.range, V.weekOfYear = V.sundayOfYear;
      function Ls(t) {
        var e = t.dateTime, n = t.date, r = t.time, i = t.periods, o = t.days, u = t.shortDays, a = t.months, s = t.shortMonths;
        function l(A) {
          var T = A.length;
          function P(N) {
            for (var L = [], Y = -1, rt = 0, ft, kt, At; ++Y < T; )
              A.charCodeAt(Y) === 37 && (L.push(A.slice(rt, Y)), (kt = na[ft = A.charAt(++Y)]) != null && (ft = A.charAt(++Y)), (At = y[ft]) && (ft = At(N, kt ?? (ft === "e" ? " " : "0"))), L.push(ft), rt = Y + 1);
            return L.push(A.slice(rt, Y)), L.join("");
          }
          return P.parse = function(N) {
            var L = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, Y = f(L, A, N, 0);
            if (Y != N.length) return null;
            "p" in L && (L.H = L.H % 12 + L.p * 12);
            var rt = L.Z != null && Ut !== Ce, ft = new (rt ? Ce : Ut)();
            return "j" in L ? ft.setFullYear(L.y, 0, L.j) : "W" in L || "U" in L ? ("w" in L || (L.w = "W" in L ? 1 : 0), ft.setFullYear(L.y, 0, 1), ft.setFullYear(L.y, 0, "W" in L ? (L.w + 6) % 7 + L.W * 7 - (ft.getDay() + 5) % 7 : L.w + L.U * 7 - (ft.getDay() + 6) % 7)) : ft.setFullYear(L.y, L.m, L.d), ft.setHours(L.H + (L.Z / 100 | 0), L.M + L.Z % 100, L.S, L.L), rt ? ft._ : ft;
          }, P.toString = function() {
            return A;
          }, P;
        }
        function f(A, T, P, N) {
          for (var L, Y, rt, ft = 0, kt = T.length, At = P.length; ft < kt; ) {
            if (N >= At) return -1;
            if (L = T.charCodeAt(ft++), L === 37) {
              if (rt = T.charAt(ft++), Y = C[rt in na ? T.charAt(ft++) : rt], !Y || (N = Y(A, P, N)) < 0) return -1;
            } else if (L != P.charCodeAt(N++))
              return -1;
          }
          return N;
        }
        l.utc = function(A) {
          var T = l(A);
          function P(N) {
            try {
              Ut = Ce;
              var L = new Ut();
              return L._ = N, T(L);
            } finally {
              Ut = Date;
            }
          }
          return P.parse = function(N) {
            try {
              Ut = Ce;
              var L = T.parse(N);
              return L && L._;
            } finally {
              Ut = Date;
            }
          }, P.toString = T.toString, P;
        }, l.multi = l.utc.multi = Xs;
        var h = c.map(), d = pr(o), m = gr(o), w = pr(u), p = gr(u), g = pr(a), v = gr(a), b = pr(s), _ = gr(s);
        i.forEach(function(A, T) {
          h.set(A.toLowerCase(), T);
        });
        var y = {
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
          c: l(e),
          d: function(A, T) {
            return Xt(A.getDate(), T, 2);
          },
          e: function(A, T) {
            return Xt(A.getDate(), T, 2);
          },
          H: function(A, T) {
            return Xt(A.getHours(), T, 2);
          },
          I: function(A, T) {
            return Xt(A.getHours() % 12 || 12, T, 2);
          },
          j: function(A, T) {
            return Xt(1 + V.dayOfYear(A), T, 3);
          },
          L: function(A, T) {
            return Xt(A.getMilliseconds(), T, 3);
          },
          m: function(A, T) {
            return Xt(A.getMonth() + 1, T, 2);
          },
          M: function(A, T) {
            return Xt(A.getMinutes(), T, 2);
          },
          p: function(A) {
            return i[+(A.getHours() >= 12)];
          },
          S: function(A, T) {
            return Xt(A.getSeconds(), T, 2);
          },
          U: function(A, T) {
            return Xt(V.sundayOfYear(A), T, 2);
          },
          w: function(A) {
            return A.getDay();
          },
          W: function(A, T) {
            return Xt(V.mondayOfYear(A), T, 2);
          },
          x: l(n),
          X: l(r),
          y: function(A, T) {
            return Xt(A.getFullYear() % 100, T, 2);
          },
          Y: function(A, T) {
            return Xt(A.getFullYear() % 1e4, T, 4);
          },
          Z: Ys,
          "%": function() {
            return "%";
          }
        }, C = {
          a: S,
          A: k,
          b: x,
          B: z,
          c: R,
          d: ia,
          e: ia,
          H: oa,
          I: oa,
          j: js,
          L: Gs,
          m: Bs,
          M: Us,
          p: q,
          S: Hs,
          U: Ds,
          w: Ps,
          W: qs,
          x: I,
          X: D,
          y: Fs,
          Y: $s,
          Z: Is,
          "%": Vs
        };
        function S(A, T, P) {
          w.lastIndex = 0;
          var N = w.exec(T.slice(P));
          return N ? (A.w = p.get(N[0].toLowerCase()), P + N[0].length) : -1;
        }
        function k(A, T, P) {
          d.lastIndex = 0;
          var N = d.exec(T.slice(P));
          return N ? (A.w = m.get(N[0].toLowerCase()), P + N[0].length) : -1;
        }
        function x(A, T, P) {
          b.lastIndex = 0;
          var N = b.exec(T.slice(P));
          return N ? (A.m = _.get(N[0].toLowerCase()), P + N[0].length) : -1;
        }
        function z(A, T, P) {
          g.lastIndex = 0;
          var N = g.exec(T.slice(P));
          return N ? (A.m = v.get(N[0].toLowerCase()), P + N[0].length) : -1;
        }
        function R(A, T, P) {
          return f(A, y.c.toString(), T, P);
        }
        function I(A, T, P) {
          return f(A, y.x.toString(), T, P);
        }
        function D(A, T, P) {
          return f(A, y.X.toString(), T, P);
        }
        function q(A, T, P) {
          var N = h.get(T.slice(P, P += 2).toLowerCase());
          return N == null ? -1 : (A.p = N, P);
        }
        return l;
      }
      var na = {
        "-": "",
        _: " ",
        0: "0"
      }, Pt = /^\s*\d+/, ra = /^%/;
      function Xt(t, e, n) {
        var r = t < 0 ? "-" : "", i = (r ? -t : t) + "", o = i.length;
        return r + (o < n ? new Array(n - o + 1).join(e) + i : i);
      }
      function pr(t) {
        return new RegExp("^(?:" + t.map(c.requote).join("|") + ")", "i");
      }
      function gr(t) {
        for (var e = new xt(), n = -1, r = t.length; ++n < r; ) e.set(t[n].toLowerCase(), n);
        return e;
      }
      function Ps(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 1));
        return r ? (t.w = +r[0], n + r[0].length) : -1;
      }
      function Ds(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n));
        return r ? (t.U = +r[0], n + r[0].length) : -1;
      }
      function qs(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n));
        return r ? (t.W = +r[0], n + r[0].length) : -1;
      }
      function $s(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 4));
        return r ? (t.y = +r[0], n + r[0].length) : -1;
      }
      function Fs(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.y = Os(+r[0]), n + r[0].length) : -1;
      }
      function Is(t, e, n) {
        return /^[+-]\d{4}$/.test(e = e.slice(n, n + 5)) ? (t.Z = -e, n + 5) : -1;
      }
      function Os(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function Bs(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.m = r[0] - 1, n + r[0].length) : -1;
      }
      function ia(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.d = +r[0], n + r[0].length) : -1;
      }
      function js(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 3));
        return r ? (t.j = +r[0], n + r[0].length) : -1;
      }
      function oa(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.H = +r[0], n + r[0].length) : -1;
      }
      function Us(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.M = +r[0], n + r[0].length) : -1;
      }
      function Hs(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.S = +r[0], n + r[0].length) : -1;
      }
      function Gs(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 3));
        return r ? (t.L = +r[0], n + r[0].length) : -1;
      }
      function Ys(t) {
        var e = t.getTimezoneOffset(), n = e > 0 ? "-" : "+", r = B(e) / 60 | 0, i = B(e) % 60;
        return n + Xt(r, "0", 2) + Xt(i, "0", 2);
      }
      function Vs(t, e, n) {
        ra.lastIndex = 0;
        var r = ra.exec(e.slice(n, n + 1));
        return r ? n + r[0].length : -1;
      }
      function Xs(t) {
        for (var e = t.length, n = -1; ++n < e; ) t[n][0] = this(t[n][0]);
        return function(r) {
          for (var i = 0, o = t[i]; !o[1](r); ) o = t[++i];
          return o[0](r);
        };
      }
      c.locale = function(t) {
        return {
          numberFormat: zs(t),
          timeFormat: Ls(t)
        };
      };
      var aa = c.locale({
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
      c.format = aa.numberFormat, c.geo = {};
      function Ei() {
      }
      Ei.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          ua(t, this.t, mr), ua(mr.s, this.s, this), this.s ? this.t += mr.t : this.s = mr.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var mr = new Ei();
      function ua(t, e, n) {
        var r = n.s = t + e, i = r - t, o = r - i;
        n.t = t - o + (e - i);
      }
      c.geo.stream = function(t, e) {
        t && sa.hasOwnProperty(t.type) ? sa[t.type](t, e) : vr(t, e);
      };
      function vr(t, e) {
        t && la.hasOwnProperty(t.type) && la[t.type](t, e);
      }
      var sa = {
        Feature: function(t, e) {
          vr(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var n = t.features, r = -1, i = n.length; ++r < i; ) vr(n[r].geometry, e);
        }
      }, la = {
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
          ca(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) ca(n[r], e);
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
      function ca(t, e) {
        var n = -1, r = t.length;
        for (e.polygonStart(); ++n < r; ) Ai(t[n], e, 1);
        e.polygonEnd();
      }
      c.geo.area = function(t) {
        return _r = 0, c.geo.stream(t, re), _r;
      };
      var _r, Ke = new Ei(), re = {
        sphere: function() {
          _r += 4 * ct;
        },
        point: ut,
        lineStart: ut,
        lineEnd: ut,
        polygonStart: function() {
          Ke.reset(), re.lineStart = Ws;
        },
        polygonEnd: function() {
          var t = 2 * Ke;
          _r += t < 0 ? 4 * ct + t : t, re.lineStart = re.lineEnd = re.point = ut;
        }
      };
      function Ws() {
        var t, e, n, r, i;
        re.point = function(u, a) {
          re.point = o, n = (t = u) * lt, r = Math.cos(a = (e = a) * lt / 2 + ct / 4), i = Math.sin(a);
        };
        function o(u, a) {
          u *= lt, a = a * lt / 2 + ct / 4;
          var s = u - n, l = s >= 0 ? 1 : -1, f = l * s, h = Math.cos(a), d = Math.sin(a), m = i * d, w = r * h + m * Math.cos(f), p = m * l * Math.sin(f);
          Ke.add(Math.atan2(p, w)), n = u, r = h, i = d;
        }
        re.lineEnd = function() {
          o(t, e);
        };
      }
      function tn(t) {
        var e = t[0], n = t[1], r = Math.cos(n);
        return [r * Math.cos(e), r * Math.sin(e), Math.sin(n)];
      }
      function yr(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
      }
      function vn(t, e) {
        return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
      }
      function Ni(t, e) {
        t[0] += e[0], t[1] += e[1], t[2] += e[2];
      }
      function wr(t, e) {
        return [t[0] * e, t[1] * e, t[2] * e];
      }
      function br(t) {
        var e = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= e, t[1] /= e, t[2] /= e;
      }
      function Mr(t) {
        return [Math.atan2(t[1], t[0]), De(t[2])];
      }
      function xr(t, e) {
        return B(t[0] - e[0]) < O && B(t[1] - e[1]) < O;
      }
      c.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, n, r, i, o, u, a, s, l, f, h = {
          point: d,
          lineStart: w,
          lineEnd: p,
          polygonStart: function() {
            h.point = g, h.lineStart = v, h.lineEnd = b, s = 0, re.polygonStart();
          },
          polygonEnd: function() {
            re.polygonEnd(), h.point = d, h.lineStart = w, h.lineEnd = p, Ke < 0 ? (t = -(n = 180), e = -(r = 90)) : s > O ? r = 90 : s < -O && (e = -90), f[0] = t, f[1] = n;
          }
        };
        function d(S, k) {
          l.push(f = [t = S, n = S]), k < e && (e = k), k > r && (r = k);
        }
        function m(S, k) {
          var x = tn([S * lt, k * lt]);
          if (a) {
            var z = vn(a, x), R = [z[1], -z[0], 0], I = vn(R, z);
            br(I), I = Mr(I);
            var D = S - i, q = D > 0 ? 1 : -1, A = I[0] * zt * q, T = B(D) > 180;
            if (T ^ (q * i < A && A < q * S)) {
              var P = I[1] * zt;
              P > r && (r = P);
            } else if (A = (A + 360) % 360 - 180, T ^ (q * i < A && A < q * S)) {
              var P = -I[1] * zt;
              P < e && (e = P);
            } else
              k < e && (e = k), k > r && (r = k);
            T ? S < i ? _(t, S) > _(t, n) && (n = S) : _(S, n) > _(t, n) && (t = S) : n >= t ? (S < t && (t = S), S > n && (n = S)) : S > i ? _(t, S) > _(t, n) && (n = S) : _(S, n) > _(t, n) && (t = S);
          } else
            d(S, k);
          a = x, i = S;
        }
        function w() {
          h.point = m;
        }
        function p() {
          f[0] = t, f[1] = n, h.point = d, a = null;
        }
        function g(S, k) {
          if (a) {
            var x = S - i;
            s += B(x) > 180 ? x + (x > 0 ? 360 : -360) : x;
          } else o = S, u = k;
          re.point(S, k), m(S, k);
        }
        function v() {
          re.lineStart();
        }
        function b() {
          g(o, u), re.lineEnd(), B(s) > O && (t = -(n = 180)), f[0] = t, f[1] = n, a = null;
        }
        function _(S, k) {
          return (k -= S) < 0 ? k + 360 : k;
        }
        function y(S, k) {
          return S[0] - k[0];
        }
        function C(S, k) {
          return k[0] <= k[1] ? k[0] <= S && S <= k[1] : S < k[0] || k[1] < S;
        }
        return function(S) {
          r = n = -(t = e = 1 / 0), l = [], c.geo.stream(S, h);
          var k = l.length;
          if (k) {
            l.sort(y);
            for (var x = 1, z = l[0], R, I = [z]; x < k; ++x)
              R = l[x], C(R[0], z) || C(R[1], z) ? (_(z[0], R[1]) > _(z[0], z[1]) && (z[1] = R[1]), _(R[0], z[1]) > _(z[0], z[1]) && (z[0] = R[0])) : I.push(z = R);
            for (var D = -1 / 0, q, k = I.length - 1, x = 0, z = I[k], R; x <= k; z = R, ++x)
              R = I[x], (q = _(z[1], R[0])) > D && (D = q, t = R[0], n = z[1]);
          }
          return l = f = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, r]];
        };
      })(), c.geo.centroid = function(t) {
        $n = kr = en = nn = Ae = qe = $e = we = _n = yn = Fe = 0, c.geo.stream(t, ce);
        var e = _n, n = yn, r = Fe, i = e * e + n * n + r * r;
        return i < er && (e = qe, n = $e, r = we, kr < O && (e = en, n = nn, r = Ae), i = e * e + n * n + r * r, i < er) ? [NaN, NaN] : [Math.atan2(n, e) * zt, De(r / Math.sqrt(i)) * zt];
      };
      var $n, kr, en, nn, Ae, qe, $e, we, _n, yn, Fe, ce = {
        sphere: ut,
        point: zi,
        lineStart: fa,
        lineEnd: ha,
        polygonStart: function() {
          ce.lineStart = Zs;
        },
        polygonEnd: function() {
          ce.lineStart = fa;
        }
      };
      function zi(t, e) {
        t *= lt;
        var n = Math.cos(e *= lt);
        Fn(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function Fn(t, e, n) {
        ++$n, en += (t - en) / $n, nn += (e - nn) / $n, Ae += (n - Ae) / $n;
      }
      function fa() {
        var t, e, n;
        ce.point = function(i, o) {
          i *= lt;
          var u = Math.cos(o *= lt);
          t = u * Math.cos(i), e = u * Math.sin(i), n = Math.sin(o), ce.point = r, Fn(t, e, n);
        };
        function r(i, o) {
          i *= lt;
          var u = Math.cos(o *= lt), a = u * Math.cos(i), s = u * Math.sin(i), l = Math.sin(o), f = Math.atan2(Math.sqrt((f = e * l - n * s) * f + (f = n * a - t * l) * f + (f = t * s - e * a) * f), t * a + e * s + n * l);
          kr += f, qe += f * (t + (t = a)), $e += f * (e + (e = s)), we += f * (n + (n = l)), Fn(t, e, n);
        }
      }
      function ha() {
        ce.point = zi;
      }
      function Zs() {
        var t, e, n, r, i;
        ce.point = function(u, a) {
          t = u, e = a, ce.point = o, u *= lt;
          var s = Math.cos(a *= lt);
          n = s * Math.cos(u), r = s * Math.sin(u), i = Math.sin(a), Fn(n, r, i);
        }, ce.lineEnd = function() {
          o(t, e), ce.lineEnd = ha, ce.point = zi;
        };
        function o(u, a) {
          u *= lt;
          var s = Math.cos(a *= lt), l = s * Math.cos(u), f = s * Math.sin(u), h = Math.sin(a), d = r * h - i * f, m = i * l - n * h, w = n * f - r * l, p = Math.sqrt(d * d + m * m + w * w), g = n * l + r * f + i * h, v = p && -Fo(g) / p, b = Math.atan2(p, g);
          _n += v * d, yn += v * m, Fe += v * w, kr += b, qe += b * (n + (n = l)), $e += b * (r + (r = f)), we += b * (i + (i = h)), Fn(n, r, i);
        }
      }
      function da(t, e) {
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
      function pa(t, e, n, r, i) {
        var o = [], u = [];
        if (t.forEach(function(p) {
          if (!((g = p.length - 1) <= 0)) {
            var g, v = p[0], b = p[g];
            if (xr(v, b)) {
              i.lineStart();
              for (var _ = 0; _ < g; ++_) i.point((v = p[_])[0], v[1]);
              i.lineEnd();
              return;
            }
            var y = new Sr(v, p, null, !0), C = new Sr(v, null, y, !1);
            y.o = C, o.push(y), u.push(C), y = new Sr(b, p, null, !1), C = new Sr(b, null, y, !0), y.o = C, o.push(y), u.push(C);
          }
        }), u.sort(e), ga(o), ga(u), !!o.length) {
          for (var a = 0, s = n, l = u.length; a < l; ++a)
            u[a].e = s = !s;
          for (var f = o[0], h, d; ; ) {
            for (var m = f, w = !0; m.v; ) if ((m = m.n) === f) return;
            h = m.z, i.lineStart();
            do {
              if (m.v = m.o.v = !0, m.e) {
                if (w)
                  for (var a = 0, l = h.length; a < l; ++a) i.point((d = h[a])[0], d[1]);
                else
                  r(m.x, m.n.x, 1, i);
                m = m.n;
              } else {
                if (w) {
                  h = m.p.z;
                  for (var a = h.length - 1; a >= 0; --a) i.point((d = h[a])[0], d[1]);
                } else
                  r(m.x, m.p.x, -1, i);
                m = m.p;
              }
              m = m.o, h = m.z, w = !w;
            } while (!m.v);
            i.lineEnd();
          }
        }
      }
      function ga(t) {
        if (e = t.length) {
          for (var e, n = 0, r = t[0], i; ++n < e; )
            r.n = i = t[n], i.p = r, r = i;
          r.n = i = t[0], i.p = r;
        }
      }
      function Sr(t, e, n, r) {
        this.x = t, this.z = e, this.o = n, this.e = r, this.v = !1, this.n = this.p = null;
      }
      function ma(t, e, n, r) {
        return function(i, o) {
          var u = e(o), a = i.invert(r[0], r[1]), s = {
            point: l,
            lineStart: h,
            lineEnd: d,
            polygonStart: function() {
              s.point = _, s.lineStart = y, s.lineEnd = C, m = [], v = [];
            },
            polygonEnd: function() {
              s.point = l, s.lineStart = h, s.lineEnd = d, m = c.merge(m);
              var S = nl(a, v);
              m.length ? (g || (o.polygonStart(), g = !0), pa(m, Js, S, n, o)) : S && (g || (o.polygonStart(), g = !0), o.lineStart(), n(null, null, 1, o), o.lineEnd()), g && (o.polygonEnd(), g = !1), m = v = null;
            },
            sphere: function() {
              o.polygonStart(), o.lineStart(), n(null, null, 1, o), o.lineEnd(), o.polygonEnd();
            }
          };
          function l(S, k) {
            var x = i(S, k);
            t(S = x[0], k = x[1]) && o.point(S, k);
          }
          function f(S, k) {
            var x = i(S, k);
            u.point(x[0], x[1]);
          }
          function h() {
            s.point = f, u.lineStart();
          }
          function d() {
            s.point = l, u.lineEnd();
          }
          var m, w = va(), p = e(w), g = !1, v, b;
          function _(S, k) {
            b.push([S, k]);
            var x = i(S, k);
            p.point(x[0], x[1]);
          }
          function y() {
            p.lineStart(), b = [];
          }
          function C() {
            _(b[0][0], b[0][1]), p.lineEnd();
            var S = p.clean(), k = w.buffer(), x, z = k.length;
            if (b.pop(), v.push(b), b = null, !!z) {
              if (S & 1) {
                x = k[0];
                var z = x.length - 1, R = -1, I;
                if (z > 0) {
                  for (g || (o.polygonStart(), g = !0), o.lineStart(); ++R < z; ) o.point((I = x[R])[0], I[1]);
                  o.lineEnd();
                }
                return;
              }
              z > 1 && S & 2 && k.push(k.pop().concat(k.shift())), m.push(k.filter(Qs));
            }
          }
          return s;
        };
      }
      function Qs(t) {
        return t.length > 1;
      }
      function va() {
        var t = [], e;
        return {
          lineStart: function() {
            t.push(e = []);
          },
          point: function(n, r) {
            e.push([n, r]);
          },
          lineEnd: ut,
          buffer: function() {
            var n = t;
            return t = [], e = null, n;
          },
          rejoin: function() {
            t.length > 1 && t.push(t.pop().concat(t.shift()));
          }
        };
      }
      function Js(t, e) {
        return ((t = t.x)[0] < 0 ? t[1] - Lt - O : Lt - t[1]) - ((e = e.x)[0] < 0 ? e[1] - Lt - O : Lt - e[1]);
      }
      var _a = ma(In, Ks, el, [-ct, -ct / 2]);
      function Ks(t) {
        var e = NaN, n = NaN, r = NaN, i;
        return {
          lineStart: function() {
            t.lineStart(), i = 1;
          },
          point: function(o, u) {
            var a = o > 0 ? ct : -ct, s = B(o - e);
            B(s - ct) < O ? (t.point(e, n = (n + u) / 2 > 0 ? Lt : -Lt), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), t.point(o, n), i = 0) : r !== a && s >= ct && (B(e - r) < O && (e -= r * O), B(o - a) < O && (o -= a * O), n = tl(e, n, o, u), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), i = 0), t.point(e = o, n = u), r = a;
          },
          lineEnd: function() {
            t.lineEnd(), e = n = NaN;
          },
          clean: function() {
            return 2 - i;
          }
        };
      }
      function tl(t, e, n, r) {
        var i, o, u = Math.sin(t - n);
        return B(u) > O ? Math.atan((Math.sin(e) * (o = Math.cos(r)) * Math.sin(n) - Math.sin(r) * (i = Math.cos(e)) * Math.sin(t)) / (i * o * u)) : (e + r) / 2;
      }
      function el(t, e, n, r) {
        var i;
        if (t == null)
          i = n * Lt, r.point(-ct, i), r.point(0, i), r.point(ct, i), r.point(ct, 0), r.point(ct, -i), r.point(0, -i), r.point(-ct, -i), r.point(-ct, 0), r.point(-ct, i);
        else if (B(t[0] - e[0]) > O) {
          var o = t[0] < e[0] ? ct : -ct;
          i = n * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
        } else
          r.point(e[0], e[1]);
      }
      function nl(t, e) {
        var n = t[0], r = t[1], i = [Math.sin(n), -Math.cos(n), 0], o = 0, u = 0;
        Ke.reset();
        for (var a = 0, s = e.length; a < s; ++a) {
          var l = e[a], f = l.length;
          if (f)
            for (var h = l[0], d = h[0], m = h[1] / 2 + ct / 4, w = Math.sin(m), p = Math.cos(m), g = 1; ; ) {
              g === f && (g = 0), t = l[g];
              var v = t[0], b = t[1] / 2 + ct / 4, _ = Math.sin(b), y = Math.cos(b), C = v - d, S = C >= 0 ? 1 : -1, k = S * C, x = k > ct, z = w * _;
              if (Ke.add(Math.atan2(z * S * Math.sin(k), p * y + z * Math.cos(k))), o += x ? C + S * ne : C, x ^ d >= n ^ v >= n) {
                var R = vn(tn(h), tn(t));
                br(R);
                var I = vn(i, R);
                br(I);
                var D = (x ^ C >= 0 ? -1 : 1) * De(I[2]);
                (r > D || r === D && (R[0] || R[1])) && (u += x ^ C >= 0 ? 1 : -1);
              }
              if (!g++) break;
              d = v, w = _, p = y, h = t;
            }
        }
        return (o < -O || o < O && Ke < -O) ^ u & 1;
      }
      function rl(t) {
        var e = Math.cos(t), n = e > 0, r = B(e) > O, i = qi(t, 6 * lt);
        return ma(o, u, i, n ? [0, -t] : [-ct, t - ct]);
        function o(l, f) {
          return Math.cos(l) * Math.cos(f) > e;
        }
        function u(l) {
          var f, h, d, m, w;
          return {
            lineStart: function() {
              m = d = !1, w = 1;
            },
            point: function(p, g) {
              var v = [p, g], b, _ = o(p, g), y = n ? _ ? 0 : s(p, g) : _ ? s(p + (p < 0 ? ct : -ct), g) : 0;
              if (!f && (m = d = _) && l.lineStart(), _ !== d && (b = a(f, v), (xr(f, b) || xr(v, b)) && (v[0] += O, v[1] += O, _ = o(v[0], v[1]))), _ !== d)
                w = 0, _ ? (l.lineStart(), b = a(v, f), l.point(b[0], b[1])) : (b = a(f, v), l.point(b[0], b[1]), l.lineEnd()), f = b;
              else if (r && f && n ^ _) {
                var C;
                !(y & h) && (C = a(v, f, !0)) && (w = 0, n ? (l.lineStart(), l.point(C[0][0], C[0][1]), l.point(C[1][0], C[1][1]), l.lineEnd()) : (l.point(C[1][0], C[1][1]), l.lineEnd(), l.lineStart(), l.point(C[0][0], C[0][1])));
              }
              _ && (!f || !xr(f, v)) && l.point(v[0], v[1]), f = v, d = _, h = y;
            },
            lineEnd: function() {
              d && l.lineEnd(), f = null;
            },
            clean: function() {
              return w | (m && d) << 1;
            }
          };
        }
        function a(l, f, h) {
          var d = tn(l), m = tn(f), w = [1, 0, 0], p = vn(d, m), g = yr(p, p), v = p[0], b = g - v * v;
          if (!b) return !h && l;
          var _ = e * g / b, y = -e * v / b, C = vn(w, p), S = wr(w, _), k = wr(p, y);
          Ni(S, k);
          var x = C, z = yr(S, x), R = yr(x, x), I = z * z - R * (yr(S, S) - 1);
          if (!(I < 0)) {
            var D = Math.sqrt(I), q = wr(x, (-z - D) / R);
            if (Ni(q, S), q = Mr(q), !h) return q;
            var A = l[0], T = f[0], P = l[1], N = f[1], L;
            T < A && (L = A, A = T, T = L);
            var Y = T - A, rt = B(Y - ct) < O, ft = rt || Y < O;
            if (!rt && N < P && (L = P, P = N, N = L), ft ? rt ? P + N > 0 ^ q[1] < (B(q[0] - A) < O ? P : N) : P <= q[1] && q[1] <= N : Y > ct ^ (A <= q[0] && q[0] <= T)) {
              var kt = wr(x, (-z + D) / R);
              return Ni(kt, S), [q, Mr(kt)];
            }
          }
        }
        function s(l, f) {
          var h = n ? t : ct - t, d = 0;
          return l < -h ? d |= 1 : l > h && (d |= 2), f < -h ? d |= 4 : f > h && (d |= 8), d;
        }
      }
      function ya(t, e, n, r) {
        return function(i) {
          var o = i.a, u = i.b, a = o.x, s = o.y, l = u.x, f = u.y, h = 0, d = 1, m = l - a, w = f - s, p;
          if (p = t - a, !(!m && p > 0)) {
            if (p /= m, m < 0) {
              if (p < h) return;
              p < d && (d = p);
            } else if (m > 0) {
              if (p > d) return;
              p > h && (h = p);
            }
            if (p = n - a, !(!m && p < 0)) {
              if (p /= m, m < 0) {
                if (p > d) return;
                p > h && (h = p);
              } else if (m > 0) {
                if (p < h) return;
                p < d && (d = p);
              }
              if (p = e - s, !(!w && p > 0)) {
                if (p /= w, w < 0) {
                  if (p < h) return;
                  p < d && (d = p);
                } else if (w > 0) {
                  if (p > d) return;
                  p > h && (h = p);
                }
                if (p = r - s, !(!w && p < 0)) {
                  if (p /= w, w < 0) {
                    if (p > d) return;
                    p > h && (h = p);
                  } else if (w > 0) {
                    if (p < h) return;
                    p < d && (d = p);
                  }
                  return h > 0 && (i.a = {
                    x: a + h * m,
                    y: s + h * w
                  }), d < 1 && (i.b = {
                    x: a + d * m,
                    y: s + d * w
                  }), i;
                }
              }
            }
          }
        };
      }
      var Cr = 1e9;
      c.geo.clipExtent = function() {
        var t, e, n, r, i, o, u = {
          stream: function(a) {
            return i && (i.valid = !1), i = o(a), i.valid = !0, i;
          },
          extent: function(a) {
            return arguments.length ? (o = wa(t = +a[0][0], e = +a[0][1], n = +a[1][0], r = +a[1][1]), i && (i.valid = !1, i = null), u) : [[t, e], [n, r]];
          }
        };
        return u.extent([[0, 0], [960, 500]]);
      };
      function wa(t, e, n, r) {
        return function(a) {
          var s = a, l = va(), f = ya(t, e, n, r), h, d, m, w = {
            point: b,
            lineStart: I,
            lineEnd: D,
            polygonStart: function() {
              a = l, h = [], d = [], R = !0;
            },
            polygonEnd: function() {
              a = s, h = c.merge(h);
              var A = p([t, r]), T = R && A, P = h.length;
              (T || P) && (a.polygonStart(), T && (a.lineStart(), g(null, null, 1, a), a.lineEnd()), P && pa(h, o, A, g, a), a.polygonEnd()), h = d = m = null;
            }
          };
          function p(A) {
            for (var T = 0, P = d.length, N = A[1], L = 0; L < P; ++L)
              for (var Y = 1, rt = d[L], ft = rt.length, kt = rt[0], At; Y < ft; ++Y)
                At = rt[Y], kt[1] <= N ? At[1] > N && fi(kt, At, A) > 0 && ++T : At[1] <= N && fi(kt, At, A) < 0 && --T, kt = At;
            return T !== 0;
          }
          function g(A, T, P, N) {
            var L = 0, Y = 0;
            if (A == null || (L = i(A, P)) !== (Y = i(T, P)) || u(A, T) < 0 ^ P > 0)
              do
                N.point(L === 0 || L === 3 ? t : n, L > 1 ? r : e);
              while ((L = (L + P + 4) % 4) !== Y);
            else
              N.point(T[0], T[1]);
          }
          function v(A, T) {
            return t <= A && A <= n && e <= T && T <= r;
          }
          function b(A, T) {
            v(A, T) && a.point(A, T);
          }
          var _, y, C, S, k, x, z, R;
          function I() {
            w.point = q, d && d.push(m = []), z = !0, x = !1, S = k = NaN;
          }
          function D() {
            h && (q(_, y), C && x && l.rejoin(), h.push(l.buffer())), w.point = b, x && a.lineEnd();
          }
          function q(A, T) {
            A = Math.max(-Cr, Math.min(Cr, A)), T = Math.max(-Cr, Math.min(Cr, T));
            var P = v(A, T);
            if (d && m.push([A, T]), z)
              _ = A, y = T, C = P, z = !1, P && (a.lineStart(), a.point(A, T));
            else if (P && x) a.point(A, T);
            else {
              var N = {
                a: {
                  x: S,
                  y: k
                },
                b: {
                  x: A,
                  y: T
                }
              };
              f(N) ? (x || (a.lineStart(), a.point(N.a.x, N.a.y)), a.point(N.b.x, N.b.y), P || a.lineEnd(), R = !1) : P && (a.lineStart(), a.point(A, T), R = !1);
            }
            S = A, k = T, x = P;
          }
          return w;
        };
        function i(a, s) {
          return B(a[0] - t) < O ? s > 0 ? 0 : 3 : B(a[0] - n) < O ? s > 0 ? 2 : 1 : B(a[1] - e) < O ? s > 0 ? 1 : 0 : s > 0 ? 3 : 2;
        }
        function o(a, s) {
          return u(a.x, s.x);
        }
        function u(a, s) {
          var l = i(a, 1), f = i(s, 1);
          return l !== f ? l - f : l === 0 ? s[1] - a[1] : l === 1 ? a[0] - s[0] : l === 2 ? a[1] - s[1] : s[0] - a[0];
        }
      }
      function Ti(t) {
        var e = 0, n = ct / 3, r = Pi(t), i = r(e, n);
        return i.parallels = function(o) {
          return arguments.length ? r(e = o[0] * ct / 180, n = o[1] * ct / 180) : [e / ct * 180, n / ct * 180];
        }, i;
      }
      function ba(t, e) {
        var n = Math.sin(t), r = (n + Math.sin(e)) / 2, i = 1 + n * (2 * r - n), o = Math.sqrt(i) / r;
        function u(a, s) {
          var l = Math.sqrt(i - 2 * r * Math.sin(s)) / r;
          return [l * Math.sin(a *= r), o - l * Math.cos(a)];
        }
        return u.invert = function(a, s) {
          var l = o - s;
          return [Math.atan2(a, l) / r, De((i - (a * a + l * l) * r * r) / (2 * r))];
        }, u;
      }
      (c.geo.conicEqualArea = function() {
        return Ti(ba);
      }).raw = ba, c.geo.albers = function() {
        return c.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
      }, c.geo.albersUsa = function() {
        var t = c.geo.albers(), e = c.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), n = c.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), r, i = {
          point: function(l, f) {
            r = [l, f];
          }
        }, o, u, a;
        function s(l) {
          var f = l[0], h = l[1];
          return r = null, o(f, h), r || (u(f, h), r) || a(f, h), r;
        }
        return s.invert = function(l) {
          var f = t.scale(), h = t.translate(), d = (l[0] - h[0]) / f, m = (l[1] - h[1]) / f;
          return (m >= 0.12 && m < 0.234 && d >= -0.425 && d < -0.214 ? e : m >= 0.166 && m < 0.234 && d >= -0.214 && d < -0.115 ? n : t).invert(l);
        }, s.stream = function(l) {
          var f = t.stream(l), h = e.stream(l), d = n.stream(l);
          return {
            point: function(m, w) {
              f.point(m, w), h.point(m, w), d.point(m, w);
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
        }, s.precision = function(l) {
          return arguments.length ? (t.precision(l), e.precision(l), n.precision(l), s) : t.precision();
        }, s.scale = function(l) {
          return arguments.length ? (t.scale(l), e.scale(l * 0.35), n.scale(l), s.translate(t.translate())) : t.scale();
        }, s.translate = function(l) {
          if (!arguments.length) return t.translate();
          var f = t.scale(), h = +l[0], d = +l[1];
          return o = t.translate(l).clipExtent([[h - 0.455 * f, d - 0.238 * f], [h + 0.455 * f, d + 0.238 * f]]).stream(i).point, u = e.translate([h - 0.307 * f, d + 0.201 * f]).clipExtent([[h - 0.425 * f + O, d + 0.12 * f + O], [h - 0.214 * f - O, d + 0.234 * f - O]]).stream(i).point, a = n.translate([h - 0.205 * f, d + 0.212 * f]).clipExtent([[h - 0.214 * f + O, d + 0.166 * f + O], [h - 0.115 * f - O, d + 0.234 * f - O]]).stream(i).point, s;
        }, s.scale(1070);
      };
      var Ri, Li, Ie = {
        point: ut,
        lineStart: ut,
        lineEnd: ut,
        polygonStart: function() {
          Li = 0, Ie.lineStart = il;
        },
        polygonEnd: function() {
          Ie.lineStart = Ie.lineEnd = Ie.point = ut, Ri += B(Li / 2);
        }
      };
      function il() {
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
      var Er, Ar, Nr, zr, ol = {
        point: al,
        lineStart: ut,
        lineEnd: ut,
        polygonStart: ut,
        polygonEnd: ut
      };
      function al(t, e) {
        t < Er && (Er = t), t > Nr && (Nr = t), e < Ar && (Ar = e), e > zr && (zr = e);
      }
      function ul() {
        var t = Ma(4.5), e = [], n = {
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
            return t = Ma(s), n;
          },
          result: function() {
            if (e.length) {
              var s = e.join("");
              return e = [], s;
            }
          }
        };
        function r(s, l) {
          e.push("M", s, ",", l, t);
        }
        function i(s, l) {
          e.push("M", s, ",", l), n.point = o;
        }
        function o(s, l) {
          e.push("L", s, ",", l);
        }
        function u() {
          n.point = r;
        }
        function a() {
          e.push("Z");
        }
        return n;
      }
      function Ma(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var fe = {
        point: rn,
        lineStart: xa,
        lineEnd: ka,
        polygonStart: function() {
          fe.lineStart = sl;
        },
        polygonEnd: function() {
          fe.point = rn, fe.lineStart = xa, fe.lineEnd = ka;
        }
      };
      function rn(t, e) {
        en += t, nn += e, ++Ae;
      }
      function xa() {
        var t, e;
        fe.point = function(r, i) {
          fe.point = n, rn(t = r, e = i);
        };
        function n(r, i) {
          var o = r - t, u = i - e, a = Math.sqrt(o * o + u * u);
          qe += a * (t + r) / 2, $e += a * (e + i) / 2, we += a, rn(t = r, e = i);
        }
      }
      function ka() {
        fe.point = rn;
      }
      function sl() {
        var t, e, n, r;
        fe.point = function(o, u) {
          fe.point = i, rn(t = n = o, e = r = u);
        };
        function i(o, u) {
          var a = o - n, s = u - r, l = Math.sqrt(a * a + s * s);
          qe += l * (n + o) / 2, $e += l * (r + u) / 2, we += l, l = r * o - n * u, _n += l * (n + o), yn += l * (r + u), Fe += l * 3, rn(n = o, r = u);
        }
        fe.lineEnd = function() {
          i(t, e);
        };
      }
      function ll(t) {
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
          result: ut
        };
        function r(s, l) {
          t.moveTo(s + e, l), t.arc(s, l, e, 0, ne);
        }
        function i(s, l) {
          t.moveTo(s, l), n.point = o;
        }
        function o(s, l) {
          t.lineTo(s, l);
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
        var e = 0.5, n = Math.cos(30 * lt), r = 16;
        function i(s) {
          return (r ? u : o)(s);
        }
        function o(s) {
          return Ea(s, function(l, f) {
            l = t(l, f), s.point(l[0], l[1]);
          });
        }
        function u(s) {
          var l, f, h, d, m, w, p, g, v, b, _, y, C = {
            point: S,
            lineStart: k,
            lineEnd: z,
            polygonStart: function() {
              s.polygonStart(), C.lineStart = R;
            },
            polygonEnd: function() {
              s.polygonEnd(), C.lineStart = k;
            }
          };
          function S(q, A) {
            q = t(q, A), s.point(q[0], q[1]);
          }
          function k() {
            g = NaN, C.point = x, s.lineStart();
          }
          function x(q, A) {
            var T = tn([q, A]), P = t(q, A);
            a(g, v, p, b, _, y, g = P[0], v = P[1], p = q, b = T[0], _ = T[1], y = T[2], r, s), s.point(g, v);
          }
          function z() {
            C.point = S, s.lineEnd();
          }
          function R() {
            k(), C.point = I, C.lineEnd = D;
          }
          function I(q, A) {
            x(l = q, A), f = g, h = v, d = b, m = _, w = y, C.point = x;
          }
          function D() {
            a(g, v, p, b, _, y, f, h, l, d, m, w, r, s), C.lineEnd = z, z();
          }
          return C;
        }
        function a(s, l, f, h, d, m, w, p, g, v, b, _, y, C) {
          var S = w - s, k = p - l, x = S * S + k * k;
          if (x > 4 * e && y--) {
            var z = h + v, R = d + b, I = m + _, D = Math.sqrt(z * z + R * R + I * I), q = Math.asin(I /= D), A = B(B(I) - 1) < O || B(f - g) < O ? (f + g) / 2 : Math.atan2(R, z), T = t(A, q), P = T[0], N = T[1], L = P - s, Y = N - l, rt = k * L - S * Y;
            (rt * rt / x > e || B((S * L + k * Y) / x - 0.5) > 0.3 || h * v + d * b + m * _ < n) && (a(s, l, f, h, d, m, P, N, A, z /= D, R /= D, I, y, C), C.point(P, N), a(P, N, A, z, R, I, w, p, g, v, b, _, y, C));
          }
        }
        return i.precision = function(s) {
          return arguments.length ? (r = (e = s * s) > 0 && 16, i) : Math.sqrt(e);
        }, i;
      }
      c.geo.path = function() {
        var t = 4.5, e, n, r, i, o;
        function u(s) {
          return s && (typeof t == "function" && i.pointRadius(+t.apply(this, arguments)), (!o || !o.valid) && (o = r(i)), c.geo.stream(s, o)), i.result();
        }
        u.area = function(s) {
          return Ri = 0, c.geo.stream(s, r(Ie)), Ri;
        }, u.centroid = function(s) {
          return en = nn = Ae = qe = $e = we = _n = yn = Fe = 0, c.geo.stream(s, r(fe)), Fe ? [_n / Fe, yn / Fe] : we ? [qe / we, $e / we] : Ae ? [en / Ae, nn / Ae] : [NaN, NaN];
        }, u.bounds = function(s) {
          return Nr = zr = -(Er = Ar = 1 / 0), c.geo.stream(s, r(ol)), [[Er, Ar], [Nr, zr]];
        }, u.projection = function(s) {
          return arguments.length ? (r = (e = s) ? s.stream || cl(s) : Rt, a()) : e;
        }, u.context = function(s) {
          return arguments.length ? (i = (n = s) == null ? new ul() : new ll(s), typeof t != "function" && i.pointRadius(t), a()) : n;
        }, u.pointRadius = function(s) {
          return arguments.length ? (t = typeof s == "function" ? s : (i.pointRadius(+s), +s), u) : t;
        };
        function a() {
          return o = null, u;
        }
        return u.projection(c.geo.albersUsa()).context(null);
      };
      function cl(t) {
        var e = Sa(function(n, r) {
          return t([n * zt, r * zt]);
        });
        return function(n) {
          return Aa(e(n));
        };
      }
      c.geo.transform = function(t) {
        return {
          stream: function(e) {
            var n = new Ca(e);
            for (var r in t) n[r] = t[r];
            return n;
          }
        };
      };
      function Ca(t) {
        this.stream = t;
      }
      Ca.prototype = {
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
      function Ea(t, e) {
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
      c.geo.projection = Oe, c.geo.projectionMutator = Pi;
      function Oe(t) {
        return Pi(function() {
          return t;
        })();
      }
      function Pi(t) {
        var e, n, r, i = Sa(function(x, z) {
          return x = e(x, z), [x[0] * o + m, w - x[1] * o];
        }), o = 150, u = 480, a = 250, s = 0, l = 0, f = 0, h = 0, d = 0, m, w, p = _a, g = Rt, v = null, b = null, _;
        function y(x) {
          return x = r(x[0] * lt, x[1] * lt), [x[0] * o + m, w - x[1] * o];
        }
        function C(x) {
          return x = r.invert((x[0] - m) / o, (w - x[1]) / o), x && [x[0] * zt, x[1] * zt];
        }
        y.stream = function(x) {
          return _ && (_.valid = !1), _ = Aa(p(n, i(g(x)))), _.valid = !0, _;
        }, y.clipAngle = function(x) {
          return arguments.length ? (p = x == null ? (v = x, _a) : rl((v = +x) * lt), k()) : v;
        }, y.clipExtent = function(x) {
          return arguments.length ? (b = x, g = x ? wa(x[0][0], x[0][1], x[1][0], x[1][1]) : Rt, k()) : b;
        }, y.scale = function(x) {
          return arguments.length ? (o = +x, S()) : o;
        }, y.translate = function(x) {
          return arguments.length ? (u = +x[0], a = +x[1], S()) : [u, a];
        }, y.center = function(x) {
          return arguments.length ? (s = x[0] % 360 * lt, l = x[1] % 360 * lt, S()) : [s * zt, l * zt];
        }, y.rotate = function(x) {
          return arguments.length ? (f = x[0] % 360 * lt, h = x[1] % 360 * lt, d = x.length > 2 ? x[2] % 360 * lt : 0, S()) : [f * zt, h * zt, d * zt];
        }, c.rebind(y, i, "precision");
        function S() {
          r = da(n = Di(f, h, d), e);
          var x = e(s, l);
          return m = u - x[0] * o, w = a + x[1] * o, k();
        }
        function k() {
          return _ && (_.valid = !1, _ = null), y;
        }
        return function() {
          return e = t.apply(this, arguments), y.invert = e.invert && C, S();
        };
      }
      function Aa(t) {
        return Ea(t, function(e, n) {
          t.point(e * lt, n * lt);
        });
      }
      function On(t, e) {
        return [t, e];
      }
      (c.geo.equirectangular = function() {
        return Oe(On);
      }).raw = On.invert = On, c.geo.rotation = function(t) {
        t = Di(t[0] % 360 * lt, t[1] * lt, t.length > 2 ? t[2] * lt : 0);
        function e(n) {
          return n = t(n[0] * lt, n[1] * lt), n[0] *= zt, n[1] *= zt, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * lt, n[1] * lt), n[0] *= zt, n[1] *= zt, n;
        }, e;
      };
      function Na(t, e) {
        return [t > ct ? t - ne : t < -ct ? t + ne : t, e];
      }
      Na.invert = On;
      function Di(t, e, n) {
        return t ? e || n ? da(Ta(t), Ra(e, n)) : Ta(t) : e || n ? Ra(e, n) : Na;
      }
      function za(t) {
        return function(e, n) {
          return e += t, [e > ct ? e - ne : e < -ct ? e + ne : e, n];
        };
      }
      function Ta(t) {
        var e = za(t);
        return e.invert = za(-t), e;
      }
      function Ra(t, e) {
        var n = Math.cos(t), r = Math.sin(t), i = Math.cos(e), o = Math.sin(e);
        function u(a, s) {
          var l = Math.cos(s), f = Math.cos(a) * l, h = Math.sin(a) * l, d = Math.sin(s), m = d * n + f * r;
          return [Math.atan2(h * i - m * o, f * n - d * r), De(m * i + h * o)];
        }
        return u.invert = function(a, s) {
          var l = Math.cos(s), f = Math.cos(a) * l, h = Math.sin(a) * l, d = Math.sin(s), m = d * i - h * o;
          return [Math.atan2(h * i + d * o, f * n + m * r), De(m * n - f * r)];
        }, u;
      }
      c.geo.circle = function() {
        var t = [0, 0], e, n = 6, r;
        function i() {
          var o = typeof t == "function" ? t.apply(this, arguments) : t, u = Di(-o[0] * lt, -o[1] * lt, 0).invert, a = [];
          return r(null, null, 1, {
            point: function(s, l) {
              a.push(s = u(s, l)), s[0] *= zt, s[1] *= zt;
            }
          }), {
            type: "Polygon",
            coordinates: [a]
          };
        }
        return i.origin = function(o) {
          return arguments.length ? (t = o, i) : t;
        }, i.angle = function(o) {
          return arguments.length ? (r = qi((e = +o) * lt, n * lt), i) : e;
        }, i.precision = function(o) {
          return arguments.length ? (r = qi(e * lt, (n = +o) * lt), i) : n;
        }, i.angle(90);
      };
      function qi(t, e) {
        var n = Math.cos(t), r = Math.sin(t);
        return function(i, o, u, a) {
          var s = u * e;
          i != null ? (i = La(n, i), o = La(n, o), (u > 0 ? i < o : i > o) && (i += u * ne)) : (i = t + u * ne, o = t - 0.5 * s);
          for (var l, f = i; u > 0 ? f > o : f < o; f -= s)
            a.point((l = Mr([n, -r * Math.cos(f), -r * Math.sin(f)]))[0], l[1]);
        };
      }
      function La(t, e) {
        var n = tn(e);
        n[0] -= t, br(n);
        var r = Fo(-n[1]);
        return ((-n[2] < 0 ? -r : r) + 2 * Math.PI - O) % (2 * Math.PI);
      }
      c.geo.distance = function(t, e) {
        var n = (e[0] - t[0]) * lt, r = t[1] * lt, i = e[1] * lt, o = Math.sin(n), u = Math.cos(n), a = Math.sin(r), s = Math.cos(r), l = Math.sin(i), f = Math.cos(i), h;
        return Math.atan2(Math.sqrt((h = f * o) * h + (h = s * l - a * f * u) * h), a * l + s * f * u);
      }, c.geo.graticule = function() {
        var t, e, n, r, i, o, u, a, s = 10, l = s, f = 90, h = 360, d, m, w, p, g = 2.5;
        function v() {
          return {
            type: "MultiLineString",
            coordinates: b()
          };
        }
        function b() {
          return c.range(Math.ceil(r / f) * f, n, f).map(w).concat(c.range(Math.ceil(a / h) * h, u, h).map(p)).concat(c.range(Math.ceil(e / s) * s, t, s).filter(function(_) {
            return B(_ % f) > O;
          }).map(d)).concat(c.range(Math.ceil(o / l) * l, i, l).filter(function(_) {
            return B(_ % h) > O;
          }).map(m));
        }
        return v.lines = function() {
          return b().map(function(_) {
            return {
              type: "LineString",
              coordinates: _
            };
          });
        }, v.outline = function() {
          return {
            type: "Polygon",
            coordinates: [w(r).concat(p(u).slice(1), w(n).reverse().slice(1), p(a).reverse().slice(1))]
          };
        }, v.extent = function(_) {
          return arguments.length ? v.majorExtent(_).minorExtent(_) : v.minorExtent();
        }, v.majorExtent = function(_) {
          return arguments.length ? (r = +_[0][0], n = +_[1][0], a = +_[0][1], u = +_[1][1], r > n && (_ = r, r = n, n = _), a > u && (_ = a, a = u, u = _), v.precision(g)) : [[r, a], [n, u]];
        }, v.minorExtent = function(_) {
          return arguments.length ? (e = +_[0][0], t = +_[1][0], o = +_[0][1], i = +_[1][1], e > t && (_ = e, e = t, t = _), o > i && (_ = o, o = i, i = _), v.precision(g)) : [[e, o], [t, i]];
        }, v.step = function(_) {
          return arguments.length ? v.majorStep(_).minorStep(_) : v.minorStep();
        }, v.majorStep = function(_) {
          return arguments.length ? (f = +_[0], h = +_[1], v) : [f, h];
        }, v.minorStep = function(_) {
          return arguments.length ? (s = +_[0], l = +_[1], v) : [s, l];
        }, v.precision = function(_) {
          return arguments.length ? (g = +_, d = Pa(o, i, 90), m = Da(e, t, g), w = Pa(a, u, 90), p = Da(r, n, g), v) : g;
        }, v.majorExtent([[-180, -90 + O], [180, 90 - O]]).minorExtent([[-180, -80 - O], [180, 80 + O]]);
      };
      function Pa(t, e, n) {
        var r = c.range(t, e - O, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [i, o];
          });
        };
      }
      function Da(t, e, n) {
        var r = c.range(t, e - O, n).concat(e);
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
      c.geo.greatArc = function() {
        var t = $i, e, n = Fi, r;
        function i() {
          return {
            type: "LineString",
            coordinates: [e || t.apply(this, arguments), r || n.apply(this, arguments)]
          };
        }
        return i.distance = function() {
          return c.geo.distance(e || t.apply(this, arguments), r || n.apply(this, arguments));
        }, i.source = function(o) {
          return arguments.length ? (t = o, e = typeof o == "function" ? null : o, i) : t;
        }, i.target = function(o) {
          return arguments.length ? (n = o, r = typeof o == "function" ? null : o, i) : n;
        }, i.precision = function() {
          return arguments.length ? i : 0;
        }, i;
      }, c.geo.interpolate = function(t, e) {
        return fl(t[0] * lt, t[1] * lt, e[0] * lt, e[1] * lt);
      };
      function fl(t, e, n, r) {
        var i = Math.cos(e), o = Math.sin(e), u = Math.cos(r), a = Math.sin(r), s = i * Math.cos(t), l = i * Math.sin(t), f = u * Math.cos(n), h = u * Math.sin(n), d = 2 * Math.asin(Math.sqrt(Oo(r - e) + i * u * Oo(n - t))), m = 1 / Math.sin(d), w = d ? function(p) {
          var g = Math.sin(p *= d) * m, v = Math.sin(d - p) * m, b = v * s + g * f, _ = v * l + g * h, y = v * o + g * a;
          return [Math.atan2(_, b) * zt, Math.atan2(y, Math.sqrt(b * b + _ * _)) * zt];
        } : function() {
          return [t * zt, e * zt];
        };
        return w.distance = d, w;
      }
      c.geo.length = function(t) {
        return Ii = 0, c.geo.stream(t, wn), Ii;
      };
      var Ii, wn = {
        sphere: ut,
        point: ut,
        lineStart: hl,
        lineEnd: ut,
        polygonStart: ut,
        polygonEnd: ut
      };
      function hl() {
        var t, e, n;
        wn.point = function(i, o) {
          t = i * lt, e = Math.sin(o *= lt), n = Math.cos(o), wn.point = r;
        }, wn.lineEnd = function() {
          wn.point = wn.lineEnd = ut;
        };
        function r(i, o) {
          var u = Math.sin(o *= lt), a = Math.cos(o), s = B((i *= lt) - t), l = Math.cos(s);
          Ii += Math.atan2(Math.sqrt((s = a * Math.sin(s)) * s + (s = n * u - e * a * l) * s), e * u + n * a * l), t = i, e = u, n = a;
        }
      }
      function Bn(t, e) {
        function n(r, i) {
          var o = Math.cos(r), u = Math.cos(i), a = t(o * u);
          return [a * u * Math.sin(r), a * Math.sin(i)];
        }
        return n.invert = function(r, i) {
          var o = Math.sqrt(r * r + i * i), u = e(o), a = Math.sin(u), s = Math.cos(u);
          return [Math.atan2(r * a, o * s), Math.asin(o && i * a / o)];
        }, n;
      }
      var qa = Bn(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (c.geo.azimuthalEqualArea = function() {
        return Oe(qa);
      }).raw = qa;
      var $a = Bn(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, Rt);
      (c.geo.azimuthalEquidistant = function() {
        return Oe($a);
      }).raw = $a;
      function Fa(t, e) {
        var n = Math.cos(t), r = function(a) {
          return Math.tan(ct / 4 + a / 2);
        }, i = t === e ? Math.sin(t) : Math.log(n / Math.cos(e)) / Math.log(r(e) / r(t)), o = n * Math.pow(r(t), i) / i;
        if (!i) return Tr;
        function u(a, s) {
          o > 0 ? s < -Lt + O && (s = -Lt + O) : s > Lt - O && (s = Lt - O);
          var l = o / Math.pow(r(s), i);
          return [l * Math.sin(i * a), o - l * Math.cos(i * a)];
        }
        return u.invert = function(a, s) {
          var l = o - s, f = $o(i) * Math.sqrt(a * a + l * l);
          return [Math.atan2(a, l) / i, 2 * Math.atan(Math.pow(o / f, 1 / i)) - Lt];
        }, u;
      }
      (c.geo.conicConformal = function() {
        return Ti(Fa);
      }).raw = Fa;
      function Ia(t, e) {
        var n = Math.cos(t), r = t === e ? Math.sin(t) : (n - Math.cos(e)) / (e - t), i = n / r + t;
        if (B(r) < O) return On;
        function o(u, a) {
          var s = i - a;
          return [s * Math.sin(r * u), i - s * Math.cos(r * u)];
        }
        return o.invert = function(u, a) {
          var s = i - a;
          return [Math.atan2(u, s) / r, i - $o(r) * Math.sqrt(u * u + s * s)];
        }, o;
      }
      (c.geo.conicEquidistant = function() {
        return Ti(Ia);
      }).raw = Ia;
      var Oa = Bn(function(t) {
        return 1 / t;
      }, Math.atan);
      (c.geo.gnomonic = function() {
        return Oe(Oa);
      }).raw = Oa;
      function Tr(t, e) {
        return [t, Math.log(Math.tan(ct / 4 + e / 2))];
      }
      Tr.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - Lt];
      };
      function Ba(t) {
        var e = Oe(t), n = e.scale, r = e.translate, i = e.clipExtent, o;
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
              var s = ct * n(), l = r();
              i([[l[0] - s, l[1] - s], [l[0] + s, l[1] + s]]);
            }
          } else o && (a = null);
          return a;
        }, e.clipExtent(null);
      }
      (c.geo.mercator = function() {
        return Ba(Tr);
      }).raw = Tr;
      var ja = Bn(function() {
        return 1;
      }, Math.asin);
      (c.geo.orthographic = function() {
        return Oe(ja);
      }).raw = ja;
      var Ua = Bn(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (c.geo.stereographic = function() {
        return Oe(Ua);
      }).raw = Ua;
      function Oi(t, e) {
        return [Math.log(Math.tan(ct / 4 + e / 2)), -t];
      }
      Oi.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - Lt];
      }, (c.geo.transverseMercator = function() {
        var t = Ba(Oi), e = t.center, n = t.rotate;
        return t.center = function(r) {
          return r ? e([-r[1], r[0]]) : (r = e(), [r[1], -r[0]]);
        }, t.rotate = function(r) {
          return r ? n([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = n(), [r[0], r[1], r[2] - 90]);
        }, n([0, 0, 90]);
      }).raw = Oi, c.geom = {};
      function bn(t) {
        return t[0];
      }
      function jn(t) {
        return t[1];
      }
      c.geom.hull = function(t) {
        var e = bn, n = jn;
        if (arguments.length) return r(t);
        function r(i) {
          if (i.length < 3) return [];
          var o = Ct(e), u = Ct(n), a, s = i.length, l = [], f = [];
          for (a = 0; a < s; a++)
            l.push([+o.call(this, i[a], a), +u.call(this, i[a], a), a]);
          for (l.sort(dl), a = 0; a < s; a++) f.push([l[a][0], -l[a][1]]);
          var h = Ha(l), d = Ha(f), m = d[0] === h[0], w = d[d.length - 1] === h[h.length - 1], p = [];
          for (a = h.length - 1; a >= 0; --a) p.push(i[l[h[a]][2]]);
          for (a = +m; a < d.length - w; ++a) p.push(i[l[d[a]][2]]);
          return p;
        }
        return r.x = function(i) {
          return arguments.length ? (e = i, r) : e;
        }, r.y = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r;
      };
      function Ha(t) {
        for (var e = t.length, n = [0, 1], r = 2, i = 2; i < e; i++) {
          for (; r > 1 && fi(t[n[r - 2]], t[n[r - 1]], t[i]) <= 0; ) --r;
          n[r++] = i;
        }
        return n.slice(0, r);
      }
      function dl(t, e) {
        return t[0] - e[0] || t[1] - e[1];
      }
      c.geom.polygon = function(t) {
        return pn(t, Rr), t;
      };
      var Rr = c.geom.polygon.prototype = [];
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
        for (var e, n = Ga(t), r = -1, i = this.length - Ga(this), o, u, a = this[i - 1], s, l, f; ++r < i; ) {
          for (e = t.slice(), t.length = 0, s = this[r], l = e[(u = e.length - n) - 1], o = -1; ++o < u; )
            f = e[o], Bi(f, a, s) ? (Bi(l, a, s) || t.push(ji(l, f, a, s)), t.push(f)) : Bi(l, a, s) && t.push(ji(l, f, a, s)), l = f;
          n && t.push(t[0]), a = s;
        }
        return t;
      };
      function Bi(t, e, n) {
        return (n[0] - e[0]) * (t[1] - e[1]) < (n[1] - e[1]) * (t[0] - e[0]);
      }
      function ji(t, e, n, r) {
        var i = t[0], o = n[0], u = e[0] - i, a = r[0] - o, s = t[1], l = n[1], f = e[1] - s, h = r[1] - l, d = (a * (s - l) - h * (i - o)) / (h * u - a * f);
        return [i + d * u, s + d * f];
      }
      function Ga(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var Mn, on, xn, Ya = [], Ui, Un, Va = [];
      function pl() {
        Dr(this), this.edge = this.site = this.circle = null;
      }
      function Xa(t) {
        var e = Ya.pop() || new pl();
        return e.site = t, e;
      }
      function Hi(t) {
        Sn(t), xn.remove(t), Ya.push(t), Dr(t);
      }
      function gl(t) {
        var e = t.circle, n = e.x, r = e.cy, i = {
          x: n,
          y: r
        }, o = t.P, u = t.N, a = [t];
        Hi(t);
        for (var s = o; s.circle && B(n - s.circle.x) < O && B(r - s.circle.cy) < O; )
          o = s.P, a.unshift(s), Hi(s), s = o;
        a.unshift(s), Sn(s);
        for (var l = u; l.circle && B(n - l.circle.x) < O && B(r - l.circle.cy) < O; )
          u = l.N, a.push(l), Hi(l), l = u;
        a.push(l), Sn(l);
        var f = a.length, h;
        for (h = 1; h < f; ++h)
          l = a[h], s = a[h - 1], Lr(l.edge, s.site, l.site, i);
        s = a[0], l = a[f - 1], l.edge = Hn(s.site, l.site, null, i), kn(s), kn(l);
      }
      function ml(t) {
        for (var e = t.x, n = t.y, r, i, o, u, a = xn._; a; )
          if (o = Wa(a, n) - e, o > O) a = a.L;
          else if (u = e - vl(a, n), u > O) {
            if (!a.R) {
              r = a;
              break;
            }
            a = a.R;
          } else {
            o > -O ? (r = a.P, i = a) : u > -O ? (r = a, i = a.N) : r = i = a;
            break;
          }
        var s = Xa(t);
        if (xn.insert(r, s), !(!r && !i)) {
          if (r === i) {
            Sn(r), i = Xa(r.site), xn.insert(s, i), s.edge = i.edge = Hn(r.site, s.site), kn(r), kn(i);
            return;
          }
          if (!i) {
            s.edge = Hn(r.site, s.site);
            return;
          }
          Sn(r), Sn(i);
          var l = r.site, f = l.x, h = l.y, d = t.x - f, m = t.y - h, w = i.site, p = w.x - f, g = w.y - h, v = 2 * (d * g - m * p), b = d * d + m * m, _ = p * p + g * g, y = {
            x: (g * b - m * _) / v + f,
            y: (d * _ - p * b) / v + h
          };
          Lr(i.edge, l, w, y), s.edge = Hn(l, t, null, y), i.edge = Hn(t, w, null, y), kn(r), kn(i);
        }
      }
      function Wa(t, e) {
        var n = t.site, r = n.x, i = n.y, o = i - e;
        if (!o) return r;
        var u = t.P;
        if (!u) return -1 / 0;
        n = u.site;
        var a = n.x, s = n.y, l = s - e;
        if (!l) return a;
        var f = a - r, h = 1 / o - 1 / l, d = f / l;
        return h ? (-d + Math.sqrt(d * d - 2 * h * (f * f / (-2 * l) - s + l / 2 + i - o / 2))) / h + r : (r + a) / 2;
      }
      function vl(t, e) {
        var n = t.N;
        if (n) return Wa(n, e);
        var r = t.site;
        return r.y === e ? r.x : 1 / 0;
      }
      function Za(t) {
        this.site = t, this.edges = [];
      }
      Za.prototype.prepare = function() {
        for (var t = this.edges, e = t.length, n; e--; )
          n = t[e].edge, (!n.b || !n.a) && t.splice(e, 1);
        return t.sort(Qa), t.length;
      };
      function _l(t) {
        for (var e = t[0][0], n = t[1][0], r = t[0][1], i = t[1][1], o, u, a, s, l = on, f = l.length, h, d, m, w, p, g; f--; )
          if (h = l[f], !(!h || !h.prepare()))
            for (m = h.edges, w = m.length, d = 0; d < w; )
              g = m[d].end(), a = g.x, s = g.y, p = m[++d % w].start(), o = p.x, u = p.y, (B(a - o) > O || B(s - u) > O) && (m.splice(d, 0, new Pr(Ml(h.site, g, B(a - e) < O && i - s > O ? {
                x: e,
                y: B(o - e) < O ? u : i
              } : B(s - i) < O && n - a > O ? {
                x: B(u - i) < O ? o : n,
                y: i
              } : B(a - n) < O && s - r > O ? {
                x: n,
                y: B(o - n) < O ? u : r
              } : B(s - r) < O && a - e > O ? {
                x: B(u - r) < O ? o : e,
                y: r
              } : null), h.site, null)), ++w);
      }
      function Qa(t, e) {
        return e.angle - t.angle;
      }
      function yl() {
        Dr(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function kn(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var r = e.site, i = t.site, o = n.site;
          if (r !== o) {
            var u = i.x, a = i.y, s = r.x - u, l = r.y - a, f = o.x - u, g = o.y - a, h = 2 * (s * g - l * f);
            if (!(h >= -er)) {
              var d = s * s + l * l, m = f * f + g * g, w = (g * d - l * m) / h, p = (s * m - f * d) / h, g = p + a, v = Va.pop() || new yl();
              v.arc = t, v.site = i, v.x = w + u, v.y = g + Math.sqrt(w * w + p * p), v.cy = g, t.circle = v;
              for (var b = null, _ = Un._; _; )
                if (v.y < _.y || v.y === _.y && v.x <= _.x)
                  if (_.L) _ = _.L;
                  else {
                    b = _.P;
                    break;
                  }
                else if (_.R) _ = _.R;
                else {
                  b = _;
                  break;
                }
              Un.insert(b, v), b || (Ui = v);
            }
          }
        }
      }
      function Sn(t) {
        var e = t.circle;
        e && (e.P || (Ui = e.N), Un.remove(e), Va.push(e), Dr(e), t.circle = null);
      }
      function wl(t) {
        for (var e = Mn, n = ya(t[0][0], t[0][1], t[1][0], t[1][1]), r = e.length, i; r--; )
          i = e[r], (!bl(i, t) || !n(i) || B(i.a.x - i.b.x) < O && B(i.a.y - i.b.y) < O) && (i.a = i.b = null, e.splice(r, 1));
      }
      function bl(t, e) {
        var n = t.b;
        if (n) return !0;
        var r = t.a, i = e[0][0], o = e[1][0], u = e[0][1], a = e[1][1], s = t.l, l = t.r, f = s.x, h = s.y, d = l.x, m = l.y, w = (f + d) / 2, p = (h + m) / 2, g, v;
        if (m === h) {
          if (w < i || w >= o) return;
          if (f > d) {
            if (!r) r = {
              x: w,
              y: u
            };
            else if (r.y >= a) return;
            n = {
              x: w,
              y: a
            };
          } else {
            if (!r) r = {
              x: w,
              y: a
            };
            else if (r.y < u) return;
            n = {
              x: w,
              y: u
            };
          }
        } else if (g = (f - d) / (m - h), v = p - g * w, g < -1 || g > 1)
          if (f > d) {
            if (!r) r = {
              x: (u - v) / g,
              y: u
            };
            else if (r.y >= a) return;
            n = {
              x: (a - v) / g,
              y: a
            };
          } else {
            if (!r) r = {
              x: (a - v) / g,
              y: a
            };
            else if (r.y < u) return;
            n = {
              x: (u - v) / g,
              y: u
            };
          }
        else if (h < m) {
          if (!r) r = {
            x: i,
            y: g * i + v
          };
          else if (r.x >= o) return;
          n = {
            x: o,
            y: g * o + v
          };
        } else {
          if (!r) r = {
            x: o,
            y: g * o + v
          };
          else if (r.x < i) return;
          n = {
            x: i,
            y: g * i + v
          };
        }
        return t.a = r, t.b = n, !0;
      }
      function Ja(t, e) {
        this.l = t, this.r = e, this.a = this.b = null;
      }
      function Hn(t, e, n, r) {
        var i = new Ja(t, e);
        return Mn.push(i), n && Lr(i, t, e, n), r && Lr(i, e, t, r), on[t.i].edges.push(new Pr(i, t, e)), on[e.i].edges.push(new Pr(i, e, t)), i;
      }
      function Ml(t, e, n) {
        var r = new Ja(t, null);
        return r.a = e, r.b = n, Mn.push(r), r;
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
      function Dr(t) {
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
            r = n.U, n === r.L ? (i = r.R, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.R && (Gn(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Yn(this, r))) : (i = r.L, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.L && (Yn(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Gn(this, r))), n = t.U;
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
                  (!n.R || !n.R.C) && (n.L.C = !1, n.C = !0, Yn(this, n), n = e.R), n.C = e.C, e.C = n.R.C = !1, Gn(this, e), t = this._;
                  break;
                }
              } else if (n = e.L, n.C && (n.C = !1, e.C = !0, Yn(this, e), n = e.L), n.L && n.L.C || n.R && n.R.C) {
                (!n.L || !n.L.C) && (n.R.C = !1, n.C = !0, Gn(this, n), n = e.L), n.C = e.C, e.C = n.L.C = !1, Yn(this, e), t = this._;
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
      function Yn(t, e) {
        var n = e, r = e.L, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.L = r.R, n.L && (n.L.U = n), r.R = n;
      }
      function Ka(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function Yi(t, e) {
        var n = t.sort(xl).pop(), r, i, o;
        for (Mn = [], on = new Array(t.length), xn = new Gi(), Un = new Gi(); ; )
          if (o = Ui, n && (!o || n.y < o.y || n.y === o.y && n.x < o.x))
            (n.x !== r || n.y !== i) && (on[n.i] = new Za(n), ml(n), r = n.x, i = n.y), n = t.pop();
          else if (o)
            gl(o.arc);
          else
            break;
        e && (wl(e), _l(e));
        var u = {
          cells: on,
          edges: Mn
        };
        return xn = Un = Mn = on = null, u;
      }
      function xl(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      c.geom.voronoi = function(t) {
        var e = bn, n = jn, r = e, i = n, o = qr;
        if (t) return u(t);
        function u(s) {
          var l = new Array(s.length), f = o[0][0], h = o[0][1], d = o[1][0], m = o[1][1];
          return Yi(a(s), o).cells.forEach(function(w, p) {
            var g = w.edges, v = w.site, b = l[p] = g.length ? g.map(function(_) {
              var y = _.start();
              return [y.x, y.y];
            }) : v.x >= f && v.x <= d && v.y >= h && v.y <= m ? [[f, m], [d, m], [d, h], [f, h]] : [];
            b.point = s[p];
          }), l;
        }
        function a(s) {
          return s.map(function(l, f) {
            return {
              x: Math.round(r(l, f) / O) * O,
              y: Math.round(i(l, f) / O) * O,
              i: f
            };
          });
        }
        return u.links = function(s) {
          return Yi(a(s)).edges.filter(function(l) {
            return l.l && l.r;
          }).map(function(l) {
            return {
              source: s[l.l.i],
              target: s[l.r.i]
            };
          });
        }, u.triangles = function(s) {
          var l = [];
          return Yi(a(s)).cells.forEach(function(f, h) {
            for (var d = f.site, m = f.edges.sort(Qa), w = -1, p = m.length, g, v = m[p - 1].edge, b = v.l === d ? v.r : v.l; ++w < p; )
              g = b, v = m[w].edge, b = v.l === d ? v.r : v.l, h < g.i && h < b.i && kl(d, g, b) < 0 && l.push([s[h], s[g.i], s[b.i]]);
          }), l;
        }, u.x = function(s) {
          return arguments.length ? (r = Ct(e = s), u) : e;
        }, u.y = function(s) {
          return arguments.length ? (i = Ct(n = s), u) : n;
        }, u.clipExtent = function(s) {
          return arguments.length ? (o = s ?? qr, u) : o === qr ? null : o;
        }, u.size = function(s) {
          return arguments.length ? u.clipExtent(s && [[0, 0], s]) : o === qr ? null : o && o[1];
        }, u;
      };
      var qr = [[-1e6, -1e6], [1e6, 1e6]];
      function kl(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      c.geom.delaunay = function(t) {
        return c.geom.voronoi().triangles(t);
      }, c.geom.quadtree = function(t, e, n, r, i) {
        var o = bn, u = jn, a;
        if (a = arguments.length)
          return o = Sl, u = Cl, a === 3 && (i = n, r = e, n = e = 0), s(t);
        function s(l) {
          var f, h = Ct(o), d = Ct(u), m, w, p, g, v, b, _, y;
          if (e != null)
            v = e, b = n, _ = r, y = i;
          else if (_ = y = -(v = b = 1 / 0), m = [], w = [], g = l.length, a) for (p = 0; p < g; ++p)
            f = l[p], f.x < v && (v = f.x), f.y < b && (b = f.y), f.x > _ && (_ = f.x), f.y > y && (y = f.y), m.push(f.x), w.push(f.y);
          else for (p = 0; p < g; ++p) {
            var C = +h(f = l[p], p), S = +d(f, p);
            C < v && (v = C), S < b && (b = S), C > _ && (_ = C), S > y && (y = S), m.push(C), w.push(S);
          }
          var k = _ - v, x = y - b;
          k > x ? y = b + k : _ = v + x;
          function z(D, q, A, T, P, N, L, Y) {
            if (!(isNaN(A) || isNaN(T)))
              if (D.leaf) {
                var rt = D.x, ft = D.y;
                if (rt != null)
                  if (B(rt - A) + B(ft - T) < 0.01)
                    R(D, q, A, T, P, N, L, Y);
                  else {
                    var kt = D.point;
                    D.x = D.y = D.point = null, R(D, kt, rt, ft, P, N, L, Y), R(D, q, A, T, P, N, L, Y);
                  }
                else
                  D.x = A, D.y = T, D.point = q;
              } else
                R(D, q, A, T, P, N, L, Y);
          }
          function R(D, q, A, T, P, N, L, Y) {
            var rt = (P + L) * 0.5, ft = (N + Y) * 0.5, kt = A >= rt, At = T >= ft, Gt = At << 1 | kt;
            D.leaf = !1, D = D.nodes[Gt] || (D.nodes[Gt] = tu()), kt ? P = rt : L = rt, At ? N = ft : Y = ft, z(D, q, A, T, P, N, L, Y);
          }
          var I = tu();
          if (I.add = function(D) {
            z(I, D, +h(D, ++p), +d(D, p), v, b, _, y);
          }, I.visit = function(D) {
            Vn(D, I, v, b, _, y);
          }, I.find = function(D) {
            return El(I, D[0], D[1], v, b, _, y);
          }, p = -1, e == null) {
            for (; ++p < g; )
              z(I, l[p], m[p], w[p], v, b, _, y);
            --p;
          } else l.forEach(I.add);
          return m = w = l = f = null, I;
        }
        return s.x = function(l) {
          return arguments.length ? (o = l, s) : o;
        }, s.y = function(l) {
          return arguments.length ? (u = l, s) : u;
        }, s.extent = function(l) {
          return arguments.length ? (l == null ? e = n = r = i = null : (e = +l[0][0], n = +l[0][1], r = +l[1][0], i = +l[1][1]), s) : e == null ? null : [[e, n], [r, i]];
        }, s.size = function(l) {
          return arguments.length ? (l == null ? e = n = r = i = null : (e = n = 0, r = +l[0], i = +l[1]), s) : e == null ? null : [r - e, i - n];
        }, s;
      };
      function Sl(t) {
        return t.x;
      }
      function Cl(t) {
        return t.y;
      }
      function tu() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function Vn(t, e, n, r, i, o) {
        if (!t(e, n, r, i, o)) {
          var u = (n + i) * 0.5, a = (r + o) * 0.5, s = e.nodes;
          s[0] && Vn(t, s[0], n, r, u, a), s[1] && Vn(t, s[1], u, r, i, a), s[2] && Vn(t, s[2], n, a, u, o), s[3] && Vn(t, s[3], u, a, i, o);
        }
      }
      function El(t, e, n, r, i, o, u) {
        var a = 1 / 0, s;
        return (function l(f, h, d, m, w) {
          if (!(h > o || d > u || m < r || w < i)) {
            if (p = f.point) {
              var p, g = e - f.x, v = n - f.y, b = g * g + v * v;
              if (b < a) {
                var _ = Math.sqrt(a = b);
                r = e - _, i = n - _, o = e + _, u = n + _, s = p;
              }
            }
            for (var y = f.nodes, C = (h + m) * 0.5, S = (d + w) * 0.5, k = e >= C, x = n >= S, z = x << 1 | k, R = z + 4; z < R; ++z)
              if (f = y[z & 3]) switch (z & 3) {
                case 0:
                  l(f, h, d, C, S);
                  break;
                case 1:
                  l(f, C, d, m, S);
                  break;
                case 2:
                  l(f, h, S, C, w);
                  break;
                case 3:
                  l(f, C, S, m, w);
                  break;
              }
          }
        })(t, r, i, o, u), s;
      }
      c.interpolateRgb = Vi;
      function Vi(t, e) {
        t = c.rgb(t), e = c.rgb(e);
        var n = t.r, r = t.g, i = t.b, o = e.r - n, u = e.g - r, a = e.b - i;
        return function(s) {
          return "#" + mn(Math.round(n + o * s)) + mn(Math.round(r + u * s)) + mn(Math.round(i + a * s));
        };
      }
      c.interpolateObject = eu;
      function eu(t, e) {
        var n = {}, r = {}, i;
        for (i in t)
          i in e ? n[i] = an(t[i], e[i]) : r[i] = t[i];
        for (i in e)
          i in t || (r[i] = e[i]);
        return function(o) {
          for (i in n) r[i] = n[i](o);
          return r;
        };
      }
      c.interpolateNumber = Ne;
      function Ne(t, e) {
        return t = +t, e = +e, function(n) {
          return t * (1 - n) + e * n;
        };
      }
      c.interpolateString = nu;
      function nu(t, e) {
        var n = Xi.lastIndex = Wi.lastIndex = 0, r, i, o, u = -1, a = [], s = [];
        for (t = t + "", e = e + ""; (r = Xi.exec(t)) && (i = Wi.exec(e)); )
          (o = i.index) > n && (o = e.slice(n, o), a[u] ? a[u] += o : a[++u] = o), (r = r[0]) === (i = i[0]) ? a[u] ? a[u] += i : a[++u] = i : (a[++u] = null, s.push({
            i: u,
            x: Ne(r, i)
          })), n = Wi.lastIndex;
        return n < e.length && (o = e.slice(n), a[u] ? a[u] += o : a[++u] = o), a.length < 2 ? s[0] ? (e = s[0].x, function(l) {
          return e(l) + "";
        }) : function() {
          return e;
        } : (e = s.length, function(l) {
          for (var f = 0, h; f < e; ++f) a[(h = s[f]).i] = h.x(l);
          return a.join("");
        });
      }
      var Xi = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Wi = new RegExp(Xi.source, "g");
      c.interpolate = an;
      function an(t, e) {
        for (var n = c.interpolators.length, r; --n >= 0 && !(r = c.interpolators[n](t, e)); ) ;
        return r;
      }
      c.interpolators = [function(t, e) {
        var n = typeof e;
        return (n === "string" ? ar.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? Vi : nu : e instanceof Qe ? Vi : Array.isArray(e) ? $r : n === "object" && isNaN(e) ? eu : Ne)(t, e);
      }], c.interpolateArray = $r;
      function $r(t, e) {
        var n = [], r = [], i = t.length, o = e.length, u = Math.min(t.length, e.length), a;
        for (a = 0; a < u; ++a) n.push(an(t[a], e[a]));
        for (; a < i; ++a) r[a] = t[a];
        for (; a < o; ++a) r[a] = e[a];
        return function(s) {
          for (a = 0; a < u; ++a) r[a] = n[a](s);
          return r;
        };
      }
      var ru = function() {
        return Rt;
      }, Al = c.map({
        linear: ru,
        poly: Pl,
        quad: function() {
          return Tl;
        },
        cubic: function() {
          return Rl;
        },
        sin: function() {
          return Dl;
        },
        exp: function() {
          return ql;
        },
        circle: function() {
          return $l;
        },
        elastic: Fl,
        back: Il,
        bounce: function() {
          return Ol;
        }
      }), Nl = c.map({
        in: Rt,
        out: iu,
        "in-out": ou,
        "out-in": function(t) {
          return ou(iu(t));
        }
      });
      c.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, r = e >= 0 ? t.slice(e + 1) : "in";
        return n = Al.get(n) || ru, r = Nl.get(r) || Rt, zl(r(n.apply(null, E.call(arguments, 1))));
      };
      function zl(t) {
        return function(e) {
          return e <= 0 ? 0 : e >= 1 ? 1 : t(e);
        };
      }
      function iu(t) {
        return function(e) {
          return 1 - t(1 - e);
        };
      }
      function ou(t) {
        return function(e) {
          return 0.5 * (e < 0.5 ? t(2 * e) : 2 - t(2 - 2 * e));
        };
      }
      function Tl(t) {
        return t * t;
      }
      function Rl(t) {
        return t * t * t;
      }
      function Ll(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var e = t * t, n = e * t;
        return 4 * (t < 0.5 ? n : 3 * (t - e) + n - 0.75);
      }
      function Pl(t) {
        return function(e) {
          return Math.pow(e, t);
        };
      }
      function Dl(t) {
        return 1 - Math.cos(t * Lt);
      }
      function ql(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function $l(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function Fl(t, e) {
        var n;
        return arguments.length < 2 && (e = 0.45), arguments.length ? n = e / ne * Math.asin(1 / t) : (t = 1, n = e / 4), function(r) {
          return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - n) * ne / e);
        };
      }
      function Il(t) {
        return t || (t = 1.70158), function(e) {
          return e * e * ((t + 1) * e - t);
        };
      }
      function Ol(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      c.interpolateHcl = Bl;
      function Bl(t, e) {
        t = c.hcl(t), e = c.hcl(e);
        var n = t.h, r = t.c, i = t.l, o = e.h - n, u = e.c - r, a = e.l - i;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.c : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return vi(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      c.interpolateHsl = jl;
      function jl(t, e) {
        t = c.hsl(t), e = c.hsl(e);
        var n = t.h, r = t.s, i = t.l, o = e.h - n, u = e.s - r, a = e.l - i;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.s : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return gi(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      c.interpolateLab = Ul;
      function Ul(t, e) {
        t = c.lab(t), e = c.lab(e);
        var n = t.l, r = t.a, i = t.b, o = e.l - n, u = e.a - r, a = e.b - i;
        return function(s) {
          return Yo(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      c.interpolateRound = au;
      function au(t, e) {
        return e -= t, function(n) {
          return Math.round(t + e * n);
        };
      }
      c.transform = function(t) {
        var e = U.createElementNS(c.ns.prefix.svg, "g");
        return (c.transform = function(n) {
          if (n != null) {
            e.setAttribute("transform", n);
            var r = e.transform.baseVal.consolidate();
          }
          return new uu(r ? r.matrix : Gl);
        })(t);
      };
      function uu(t) {
        var e = [t.a, t.b], n = [t.c, t.d], r = lu(e), i = su(e, n), o = lu(Hl(n, e, -i)) || 0;
        e[0] * n[1] < n[0] * e[1] && (e[0] *= -1, e[1] *= -1, r *= -1, i *= -1), this.rotate = (r ? Math.atan2(e[1], e[0]) : Math.atan2(-n[0], n[1])) * zt, this.translate = [t.e, t.f], this.scale = [r, o], this.skew = o ? Math.atan2(i, o) * zt : 0;
      }
      uu.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function su(t, e) {
        return t[0] * e[0] + t[1] * e[1];
      }
      function lu(t) {
        var e = Math.sqrt(su(t, t));
        return e && (t[0] /= e, t[1] /= e), e;
      }
      function Hl(t, e, n) {
        return t[0] += n * e[0], t[1] += n * e[1], t;
      }
      var Gl = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      c.interpolateTransform = cu;
      function Cn(t) {
        return t.length ? t.pop() + "," : "";
      }
      function Yl(t, e, n, r) {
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
      function Vl(t, e, n, r) {
        t !== e ? (t - e > 180 ? e += 360 : e - t > 180 && (t += 360), r.push({
          i: n.push(Cn(n) + "rotate(", null, ")") - 2,
          x: Ne(t, e)
        })) : e && n.push(Cn(n) + "rotate(" + e + ")");
      }
      function Xl(t, e, n, r) {
        t !== e ? r.push({
          i: n.push(Cn(n) + "skewX(", null, ")") - 2,
          x: Ne(t, e)
        }) : e && n.push(Cn(n) + "skewX(" + e + ")");
      }
      function Wl(t, e, n, r) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var i = n.push(Cn(n) + "scale(", null, ",", null, ")");
          r.push({
            i: i - 4,
            x: Ne(t[0], e[0])
          }, {
            i: i - 2,
            x: Ne(t[1], e[1])
          });
        } else (e[0] !== 1 || e[1] !== 1) && n.push(Cn(n) + "scale(" + e + ")");
      }
      function cu(t, e) {
        var n = [], r = [];
        return t = c.transform(t), e = c.transform(e), Yl(t.translate, e.translate, n, r), Vl(t.rotate, e.rotate, n, r), Xl(t.skew, e.skew, n, r), Wl(t.scale, e.scale, n, r), t = e = null, function(i) {
          for (var o = -1, u = r.length, a; ++o < u; ) n[(a = r[o]).i] = a.x(i);
          return n.join("");
        };
      }
      function Zl(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return (n - t) / e;
        };
      }
      function Ql(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return Math.max(0, Math.min(1, (n - t) / e));
        };
      }
      c.layout = {}, c.layout.bundle = function() {
        return function(t) {
          for (var e = [], n = -1, r = t.length; ++n < r; ) e.push(Jl(t[n]));
          return e;
        };
      };
      function Jl(t) {
        for (var e = t.source, n = t.target, r = Kl(e, n), i = [e]; e !== r; )
          e = e.parent, i.push(e);
        for (var o = i.length; n !== r; )
          i.splice(o, 0, n), n = n.parent;
        return i;
      }
      function fu(t) {
        for (var e = [], n = t.parent; n != null; )
          e.push(t), t = n, n = n.parent;
        return e.push(t), e;
      }
      function Kl(t, e) {
        if (t === e) return t;
        for (var n = fu(t), r = fu(e), i = n.pop(), o = r.pop(), u = null; i === o; )
          u = i, i = n.pop(), o = r.pop();
        return u;
      }
      c.layout.chord = function() {
        var t = {}, e, n, r, i, o = 0, u, a, s;
        function l() {
          var h = {}, d = [], m = c.range(i), w = [], p, g, v, b, _;
          for (e = [], n = [], p = 0, b = -1; ++b < i; ) {
            for (g = 0, _ = -1; ++_ < i; )
              g += r[b][_];
            d.push(g), w.push(c.range(i)), p += g;
          }
          for (u && m.sort(function(I, D) {
            return u(d[I], d[D]);
          }), a && w.forEach(function(I, D) {
            I.sort(function(q, A) {
              return a(r[D][q], r[D][A]);
            });
          }), p = (ne - o * i) / p, g = 0, b = -1; ++b < i; ) {
            for (v = g, _ = -1; ++_ < i; ) {
              var y = m[b], C = w[y][_], S = r[y][C], k = g, x = g += S * p;
              h[y + "-" + C] = {
                index: y,
                subindex: C,
                startAngle: k,
                endAngle: x,
                value: S
              };
            }
            n[y] = {
              index: y,
              startAngle: v,
              endAngle: g,
              value: d[y]
            }, g += o;
          }
          for (b = -1; ++b < i; )
            for (_ = b - 1; ++_ < i; ) {
              var z = h[b + "-" + _], R = h[_ + "-" + b];
              (z.value || R.value) && e.push(z.value < R.value ? {
                source: R,
                target: z
              } : {
                source: z,
                target: R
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
          return e || l(), e;
        }, t.groups = function() {
          return n || l(), n;
        }, t;
      }, c.layout.force = function() {
        var t = {}, e = c.dispatch("start", "tick", "end"), n, r = [1, 1], i, o, u = 0.9, a = ic, s = oc, l = -30, f = ac, h = 0.1, d = 0.64, m = [], w = [], p, g, v;
        function b(y) {
          return function(C, S, k, x) {
            if (C.point !== y) {
              var z = C.cx - y.x, R = C.cy - y.y, I = x - S, D = z * z + R * R;
              if (I * I / d < D) {
                if (D < f) {
                  var q = C.charge / D;
                  y.px -= z * q, y.py -= R * q;
                }
                return !0;
              }
              if (C.point && D && D < f) {
                var q = C.pointCharge / D;
                y.px -= z * q, y.py -= R * q;
              }
            }
            return !C.charge;
          };
        }
        t.tick = function() {
          if ((o *= 0.99) < 5e-3)
            return n = null, e.end({
              type: "end",
              alpha: o = 0
            }), !0;
          var y = m.length, C = w.length, S, k, x, z, R, I, D, q, A;
          for (k = 0; k < C; ++k)
            x = w[k], z = x.source, R = x.target, q = R.x - z.x, A = R.y - z.y, (I = q * q + A * A) && (I = o * g[k] * ((I = Math.sqrt(I)) - p[k]) / I, q *= I, A *= I, R.x -= q * (D = z.weight + R.weight ? z.weight / (z.weight + R.weight) : 0.5), R.y -= A * D, z.x += q * (D = 1 - D), z.y += A * D);
          if ((D = o * h) && (q = r[0] / 2, A = r[1] / 2, k = -1, D))
            for (; ++k < y; )
              x = m[k], x.x += (q - x.x) * D, x.y += (A - x.y) * D;
          if (l)
            for (hu(S = c.geom.quadtree(m), o, v), k = -1; ++k < y; )
              (x = m[k]).fixed || S.visit(b(x));
          for (k = -1; ++k < y; )
            x = m[k], x.fixed ? (x.x = x.px, x.y = x.py) : (x.x -= (x.px - (x.px = x.x)) * u, x.y -= (x.py - (x.py = x.y)) * u);
          e.tick({
            type: "tick",
            alpha: o
          });
        }, t.nodes = function(y) {
          return arguments.length ? (m = y, t) : m;
        }, t.links = function(y) {
          return arguments.length ? (w = y, t) : w;
        }, t.size = function(y) {
          return arguments.length ? (r = y, t) : r;
        }, t.linkDistance = function(y) {
          return arguments.length ? (a = typeof y == "function" ? y : +y, t) : a;
        }, t.distance = t.linkDistance, t.linkStrength = function(y) {
          return arguments.length ? (s = typeof y == "function" ? y : +y, t) : s;
        }, t.friction = function(y) {
          return arguments.length ? (u = +y, t) : u;
        }, t.charge = function(y) {
          return arguments.length ? (l = typeof y == "function" ? y : +y, t) : l;
        }, t.chargeDistance = function(y) {
          return arguments.length ? (f = y * y, t) : Math.sqrt(f);
        }, t.gravity = function(y) {
          return arguments.length ? (h = +y, t) : h;
        }, t.theta = function(y) {
          return arguments.length ? (d = y * y, t) : Math.sqrt(d);
        }, t.alpha = function(y) {
          return arguments.length ? (y = +y, o ? y > 0 ? o = y : (n.c = null, n.t = NaN, n = null, e.end({
            type: "end",
            alpha: o = 0
          })) : y > 0 && (e.start({
            type: "start",
            alpha: o = y
          }), n = hr(t.tick)), t) : o;
        }, t.start = function() {
          var y, C = m.length, S = w.length, k = r[0], x = r[1], z, R;
          for (y = 0; y < C; ++y)
            (R = m[y]).index = y, R.weight = 0;
          for (y = 0; y < S; ++y)
            R = w[y], typeof R.source == "number" && (R.source = m[R.source]), typeof R.target == "number" && (R.target = m[R.target]), ++R.source.weight, ++R.target.weight;
          for (y = 0; y < C; ++y)
            R = m[y], isNaN(R.x) && (R.x = I("x", k)), isNaN(R.y) && (R.y = I("y", x)), isNaN(R.px) && (R.px = R.x), isNaN(R.py) && (R.py = R.y);
          if (p = [], typeof a == "function") for (y = 0; y < S; ++y) p[y] = +a.call(this, w[y], y);
          else for (y = 0; y < S; ++y) p[y] = a;
          if (g = [], typeof s == "function") for (y = 0; y < S; ++y) g[y] = +s.call(this, w[y], y);
          else for (y = 0; y < S; ++y) g[y] = s;
          if (v = [], typeof l == "function") for (y = 0; y < C; ++y) v[y] = +l.call(this, m[y], y);
          else for (y = 0; y < C; ++y) v[y] = l;
          function I(D, q) {
            if (!z) {
              for (z = new Array(C), P = 0; P < C; ++P)
                z[P] = [];
              for (P = 0; P < S; ++P) {
                var A = w[P];
                z[A.source.index].push(A.target), z[A.target.index].push(A.source);
              }
            }
            for (var T = z[y], P = -1, N = T.length, L; ++P < N; ) if (!isNaN(L = T[P][D])) return L;
            return Math.random() * q;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (i || (i = c.behavior.drag().origin(Rt).on("dragstart.force", tc).on("drag.force", _).on("dragend.force", ec)), !arguments.length) return i;
          this.on("mouseover.force", nc).on("mouseout.force", rc).call(i);
        };
        function _(y) {
          y.px = c.event.x, y.py = c.event.y, t.resume();
        }
        return c.rebind(t, e, "on");
      };
      function tc(t) {
        t.fixed |= 2;
      }
      function ec(t) {
        t.fixed &= -7;
      }
      function nc(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function rc(t) {
        t.fixed &= -5;
      }
      function hu(t, e, n) {
        var r = 0, i = 0;
        if (t.charge = 0, !t.leaf)
          for (var o = t.nodes, u = o.length, a = -1, s; ++a < u; )
            s = o[a], s != null && (hu(s, e, n), t.charge += s.charge, r += s.charge * s.cx, i += s.charge * s.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var l = e * n[t.point.index];
          t.charge += t.pointCharge = l, r += l * t.point.x, i += l * t.point.y;
        }
        t.cx = r / t.charge, t.cy = i / t.charge;
      }
      var ic = 20, oc = 1, ac = 1 / 0;
      c.layout.hierarchy = function() {
        var t = lc, e = uc, n = sc;
        function r(i) {
          var o = [i], u = [], a;
          for (i.depth = 0; (a = o.pop()) != null; )
            if (u.push(a), (l = e.call(r, a, a.depth)) && (s = l.length)) {
              for (var s, l, f; --s >= 0; )
                o.push(f = l[s]), f.parent = a, f.depth = a.depth + 1;
              n && (a.value = 0), a.children = l;
            } else
              n && (a.value = +n.call(r, a, a.depth) || 0), delete a.children;
          return be(i, function(h) {
            var d, m;
            t && (d = h.children) && d.sort(t), n && (m = h.parent) && (m.value += h.value);
          }), u;
        }
        return r.sort = function(i) {
          return arguments.length ? (t = i, r) : t;
        }, r.children = function(i) {
          return arguments.length ? (e = i, r) : e;
        }, r.value = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r.revalue = function(i) {
          return n && (Wn(i, function(o) {
            o.children && (o.value = 0);
          }), be(i, function(o) {
            var u;
            o.children || (o.value = +n.call(r, o, o.depth) || 0), (u = o.parent) && (u.value += o.value);
          })), i;
        }, r;
      };
      function Xn(t, e) {
        return c.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = cc, t;
      }
      function Wn(t, e) {
        for (var n = [t]; (t = n.pop()) != null; )
          if (e(t), (i = t.children) && (r = i.length))
            for (var r, i; --r >= 0; ) n.push(i[r]);
      }
      function be(t, e) {
        for (var n = [t], r = []; (t = n.pop()) != null; )
          if (r.push(t), (u = t.children) && (o = u.length))
            for (var i = -1, o, u; ++i < o; ) n.push(u[i]);
        for (; (t = r.pop()) != null; )
          e(t);
      }
      function uc(t) {
        return t.children;
      }
      function sc(t) {
        return t.value;
      }
      function lc(t, e) {
        return e.value - t.value;
      }
      function cc(t) {
        return c.merge(t.map(function(e) {
          return (e.children || []).map(function(n) {
            return {
              source: e,
              target: n
            };
          });
        }));
      }
      c.layout.partition = function() {
        var t = c.layout.hierarchy(), e = [1, 1];
        function n(o, u, a, s) {
          var l = o.children;
          if (o.x = u, o.y = o.depth * s, o.dx = a, o.dy = s, l && (h = l.length)) {
            var f = -1, h, d, m;
            for (a = o.value ? a / o.value : 0; ++f < h; )
              n(d = l[f], u, m = d.value * a, s), u += m;
          }
        }
        function r(o) {
          var u = o.children, a = 0;
          if (u && (l = u.length))
            for (var s = -1, l; ++s < l; ) a = Math.max(a, r(u[s]));
          return 1 + a;
        }
        function i(o, u) {
          var a = t.call(this, o, u);
          return n(a[0], 0, e[0], e[1] / r(a[0])), a;
        }
        return i.size = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, Xn(i, t);
      }, c.layout.pie = function() {
        var t = Number, e = du, n = 0, r = ne, i = 0;
        function o(u) {
          var a = u.length, s = u.map(function(b, _) {
            return +t.call(o, b, _);
          }), l = +(typeof n == "function" ? n.apply(this, arguments) : n), f = (typeof r == "function" ? r.apply(this, arguments) : r) - l, h = Math.min(Math.abs(f) / a, +(typeof i == "function" ? i.apply(this, arguments) : i)), d = h * (f < 0 ? -1 : 1), m = c.sum(s), w = m ? (f - a * d) / m : 0, p = c.range(a), g = [], v;
          return e != null && p.sort(e === du ? function(b, _) {
            return s[_] - s[b];
          } : function(b, _) {
            return e(u[b], u[_]);
          }), p.forEach(function(b) {
            g[b] = {
              data: u[b],
              value: v = s[b],
              startAngle: l,
              endAngle: l += v * w + d,
              padAngle: h
            };
          }), g;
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
      var du = {};
      c.layout.stack = function() {
        var t = Rt, e = Zi, n = Qi, r = dc, i = fc, o = hc;
        function u(a, s) {
          if (!(w = a.length)) return a;
          var l = a.map(function(b, _) {
            return t.call(u, b, _);
          }), f = l.map(function(b) {
            return b.map(function(_, y) {
              return [i.call(u, _, y), o.call(u, _, y)];
            });
          }), h = e.call(u, f, s);
          l = c.permute(l, h), f = c.permute(f, h);
          var d = n.call(u, f, s), m = l[0].length, w, p, g, v;
          for (g = 0; g < m; ++g)
            for (r.call(u, l[0][g], v = d[g], f[0][g][1]), p = 1; p < w; ++p)
              r.call(u, l[p][g], v += f[p - 1][g][1], f[p][g][1]);
          return a;
        }
        return u.values = function(a) {
          return arguments.length ? (t = a, u) : t;
        }, u.order = function(a) {
          return arguments.length ? (e = typeof a == "function" ? a : pc.get(a) || Zi, u) : e;
        }, u.offset = function(a) {
          return arguments.length ? (n = typeof a == "function" ? a : gc.get(a) || Qi, u) : n;
        }, u.x = function(a) {
          return arguments.length ? (i = a, u) : i;
        }, u.y = function(a) {
          return arguments.length ? (o = a, u) : o;
        }, u.out = function(a) {
          return arguments.length ? (r = a, u) : r;
        }, u;
      };
      function fc(t) {
        return t.x;
      }
      function hc(t) {
        return t.y;
      }
      function dc(t, e, n) {
        t.y0 = e, t.y = n;
      }
      var pc = c.map({
        "inside-out": function(t) {
          var e = t.length, n, r, i = t.map(mc), o = t.map(vc), u = c.range(e).sort(function(h, d) {
            return i[h] - i[d];
          }), a = 0, s = 0, l = [], f = [];
          for (n = 0; n < e; ++n)
            r = u[n], a < s ? (a += o[r], l.push(r)) : (s += o[r], f.push(r));
          return f.reverse().concat(l);
        },
        reverse: function(t) {
          return c.range(t.length).reverse();
        },
        default: Zi
      }), gc = c.map({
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
          var e = t.length, n = t[0], r = n.length, i, o, u, a, s, l, f, h, d, m = [];
          for (m[0] = h = d = 0, o = 1; o < r; ++o) {
            for (i = 0, a = 0; i < e; ++i) a += t[i][o][1];
            for (i = 0, s = 0, f = n[o][0] - n[o - 1][0]; i < e; ++i) {
              for (u = 0, l = (t[i][o][1] - t[i][o - 1][1]) / (2 * f); u < i; ++u)
                l += (t[u][o][1] - t[u][o - 1][1]) / f;
              s += l * t[i][o][1];
            }
            m[o] = h -= a ? s / a * f : 0, h < d && (d = h);
          }
          for (o = 0; o < r; ++o) m[o] -= d;
          return m;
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
        return c.range(t.length);
      }
      function Qi(t) {
        for (var e = -1, n = t[0].length, r = []; ++e < n; ) r[e] = 0;
        return r;
      }
      function mc(t) {
        for (var e = 1, n = 0, r = t[0][1], i, o = t.length; e < o; ++e)
          (i = t[e][1]) > r && (n = e, r = i);
        return n;
      }
      function vc(t) {
        return t.reduce(_c, 0);
      }
      function _c(t, e) {
        return t + e[1];
      }
      c.layout.histogram = function() {
        var t = !0, e = Number, n = wc, r = yc;
        function i(o, d) {
          for (var a = [], s = o.map(e, this), l = n.call(this, s, d), f = r.call(this, l, s, d), h, d = -1, m = s.length, w = f.length - 1, p = t ? 1 : 1 / m, g; ++d < w; )
            h = a[d] = [], h.dx = f[d + 1] - (h.x = f[d]), h.y = 0;
          if (w > 0)
            for (d = -1; ++d < m; )
              g = s[d], g >= l[0] && g <= l[1] && (h = a[c.bisect(f, g, 1, w) - 1], h.y += p, h.push(o[d]));
          return a;
        }
        return i.value = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, i.range = function(o) {
          return arguments.length ? (n = Ct(o), i) : n;
        }, i.bins = function(o) {
          return arguments.length ? (r = typeof o == "number" ? function(u) {
            return pu(u, o);
          } : Ct(o), i) : r;
        }, i.frequency = function(o) {
          return arguments.length ? (t = !!o, i) : t;
        }, i;
      };
      function yc(t, e) {
        return pu(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function pu(t, e) {
        for (var n = -1, r = +t[0], i = (t[1] - r) / e, o = []; ++n <= e; ) o[n] = i * n + r;
        return o;
      }
      function wc(t) {
        return [c.min(t), c.max(t)];
      }
      c.layout.pack = function() {
        var t = c.layout.hierarchy().sort(bc), e = 0, n = [1, 1], r;
        function i(o, u) {
          var a = t.call(this, o, u), s = a[0], l = n[0], f = n[1], h = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
            return r;
          };
          if (s.x = s.y = 0, be(s, function(m) {
            m.r = +h(m.value);
          }), be(s, vu), e) {
            var d = e * (r ? 1 : Math.max(2 * s.r / l, 2 * s.r / f)) / 2;
            be(s, function(m) {
              m.r += d;
            }), be(s, vu), be(s, function(m) {
              m.r -= d;
            });
          }
          return _u(s, l / 2, f / 2, r ? 1 : 1 / Math.max(2 * s.r / l, 2 * s.r / f)), a;
        }
        return i.size = function(o) {
          return arguments.length ? (n = o, i) : n;
        }, i.radius = function(o) {
          return arguments.length ? (r = o == null || typeof o == "function" ? o : +o, i) : r;
        }, i.padding = function(o) {
          return arguments.length ? (e = +o, i) : e;
        }, Xn(i, t);
      };
      function bc(t, e) {
        return t.value - e.value;
      }
      function Ji(t, e) {
        var n = t._pack_next;
        t._pack_next = e, e._pack_prev = t, e._pack_next = n, n._pack_prev = e;
      }
      function gu(t, e) {
        t._pack_next = e, e._pack_prev = t;
      }
      function mu(t, e) {
        var n = e.x - t.x, r = e.y - t.y, i = t.r + e.r;
        return 0.999 * i * i > n * n + r * r;
      }
      function vu(t) {
        if (!(e = t.children) || !(d = e.length)) return;
        var e, n = 1 / 0, r = -1 / 0, i = 1 / 0, o = -1 / 0, u, a, s, l, f, h, d;
        function m(y) {
          n = Math.min(y.x - y.r, n), r = Math.max(y.x + y.r, r), i = Math.min(y.y - y.r, i), o = Math.max(y.y + y.r, o);
        }
        if (e.forEach(Mc), u = e[0], u.x = -u.r, u.y = 0, m(u), d > 1 && (a = e[1], a.x = a.r, a.y = 0, m(a), d > 2))
          for (s = e[2], yu(u, a, s), m(s), Ji(u, s), u._pack_prev = s, Ji(s, a), a = u._pack_next, l = 3; l < d; l++) {
            yu(u, a, s = e[l]);
            var w = 0, p = 1, g = 1;
            for (f = a._pack_next; f !== a; f = f._pack_next, p++)
              if (mu(f, s)) {
                w = 1;
                break;
              }
            if (w == 1)
              for (h = u._pack_prev; h !== f._pack_prev && !mu(h, s); h = h._pack_prev, g++)
                ;
            w ? (p < g || p == g && a.r < u.r ? gu(u, a = f) : gu(u = h, a), l--) : (Ji(u, s), a = s, m(s));
          }
        var v = (n + r) / 2, b = (i + o) / 2, _ = 0;
        for (l = 0; l < d; l++)
          s = e[l], s.x -= v, s.y -= b, _ = Math.max(_, s.r + Math.sqrt(s.x * s.x + s.y * s.y));
        t.r = _, e.forEach(xc);
      }
      function Mc(t) {
        t._pack_next = t._pack_prev = t;
      }
      function xc(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function _u(t, e, n, r) {
        var i = t.children;
        if (t.x = e += r * t.x, t.y = n += r * t.y, t.r *= r, i)
          for (var o = -1, u = i.length; ++o < u; ) _u(i[o], e, n, r);
      }
      function yu(t, e, n) {
        var r = t.r + n.r, i = e.x - t.x, o = e.y - t.y;
        if (r && (i || o)) {
          var u = e.r + n.r, a = i * i + o * o;
          u *= u, r *= r;
          var s = 0.5 + (r - u) / (2 * a), l = Math.sqrt(Math.max(0, 2 * u * (r + a) - (r -= a) * r - u * u)) / (2 * a);
          n.x = t.x + s * i + l * o, n.y = t.y + s * o - l * i;
        } else
          n.x = t.x + r, n.y = t.y;
      }
      c.layout.tree = function() {
        var t = c.layout.hierarchy().sort(null).value(null), e = wu, n = [1, 1], r = null;
        function i(f, h) {
          var d = t.call(this, f, h), m = d[0], w = o(m);
          if (be(w, u), w.parent.m = -w.z, Wn(w, a), r) Wn(m, l);
          else {
            var p = m, g = m, v = m;
            Wn(m, function(C) {
              C.x < p.x && (p = C), C.x > g.x && (g = C), C.depth > v.depth && (v = C);
            });
            var b = e(p, g) / 2 - p.x, _ = n[0] / (g.x + e(g, p) / 2 + b), y = n[1] / (v.depth || 1);
            Wn(m, function(C) {
              C.x = (C.x + b) * _, C.y = C.depth * y;
            });
          }
          return d;
        }
        function o(f) {
          for (var h = {
            A: null,
            children: [f]
          }, d = [h], m; (m = d.pop()) != null; )
            for (var w = m.children, p, g = 0, v = w.length; g < v; ++g)
              d.push((w[g] = p = {
                _: w[g],
                parent: m,
                children: (p = w[g].children) && p.slice() || [],
                A: null,
                a: null,
                z: 0,
                m: 0,
                c: 0,
                s: 0,
                t: null,
                i: g
              }).a = p);
          return h.children[0];
        }
        function u(f) {
          var h = f.children, d = f.parent.children, m = f.i ? d[f.i - 1] : null;
          if (h.length) {
            Sc(f);
            var w = (h[0].z + h[h.length - 1].z) / 2;
            m ? (f.z = m.z + e(f._, m._), f.m = f.z - w) : f.z = w;
          } else m && (f.z = m.z + e(f._, m._));
          f.parent.A = s(f, m, f.parent.A || d[0]);
        }
        function a(f) {
          f._.x = f.z + f.parent.m, f.m += f.parent.m;
        }
        function s(f, h, d) {
          if (h) {
            for (var m = f, w = f, p = h, g = m.parent.children[0], v = m.m, b = w.m, _ = p.m, y = g.m, C; p = to(p), m = Ki(m), p && m; )
              g = Ki(g), w = to(w), w.a = f, C = p.z + _ - m.z - v + e(p._, m._), C > 0 && (kc(Cc(p, f, d), f, C), v += C, b += C), _ += p.m, v += m.m, y += g.m, b += w.m;
            p && !to(w) && (w.t = p, w.m += _ - b), m && !Ki(g) && (g.t = m, g.m += v - y, d = f);
          }
          return d;
        }
        function l(f) {
          f.x *= n[0], f.y = f.depth * n[1];
        }
        return i.separation = function(f) {
          return arguments.length ? (e = f, i) : e;
        }, i.size = function(f) {
          return arguments.length ? (r = (n = f) == null ? l : null, i) : r ? null : n;
        }, i.nodeSize = function(f) {
          return arguments.length ? (r = (n = f) == null ? null : l, i) : r ? n : null;
        }, Xn(i, t);
      };
      function wu(t, e) {
        return t.parent == e.parent ? 1 : 2;
      }
      function Ki(t) {
        var e = t.children;
        return e.length ? e[0] : t.t;
      }
      function to(t) {
        var e = t.children, n;
        return (n = e.length) ? e[n - 1] : t.t;
      }
      function kc(t, e, n) {
        var r = n / (e.i - t.i);
        e.c -= r, e.s += n, t.c += r, e.z += n, e.m += n;
      }
      function Sc(t) {
        for (var e = 0, n = 0, r = t.children, i = r.length, o; --i >= 0; )
          o = r[i], o.z += e, o.m += e, e += o.s + (n += o.c);
      }
      function Cc(t, e, n) {
        return t.a.parent === e.parent ? t.a : n;
      }
      c.layout.cluster = function() {
        var t = c.layout.hierarchy().sort(null).value(null), e = wu, n = [1, 1], r = !1;
        function i(o, u) {
          var a = t.call(this, o, u), s = a[0], l, f = 0;
          be(s, function(p) {
            var g = p.children;
            g && g.length ? (p.x = Ac(g), p.y = Ec(g)) : (p.x = l ? f += e(p, l) : 0, p.y = 0, l = p);
          });
          var h = bu(s), d = Mu(s), m = h.x - e(h, d) / 2, w = d.x + e(d, h) / 2;
          return be(s, r ? function(p) {
            p.x = (p.x - s.x) * n[0], p.y = (s.y - p.y) * n[1];
          } : function(p) {
            p.x = (p.x - m) / (w - m) * n[0], p.y = (1 - (s.y ? p.y / s.y : 1)) * n[1];
          }), a;
        }
        return i.separation = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, i.size = function(o) {
          return arguments.length ? (r = (n = o) == null, i) : r ? null : n;
        }, i.nodeSize = function(o) {
          return arguments.length ? (r = (n = o) != null, i) : r ? n : null;
        }, Xn(i, t);
      };
      function Ec(t) {
        return 1 + c.max(t, function(e) {
          return e.y;
        });
      }
      function Ac(t) {
        return t.reduce(function(e, n) {
          return e + n.x;
        }, 0) / t.length;
      }
      function bu(t) {
        var e = t.children;
        return e && e.length ? bu(e[0]) : t;
      }
      function Mu(t) {
        var e = t.children, n;
        return e && (n = e.length) ? Mu(e[n - 1]) : t;
      }
      c.layout.treemap = function() {
        var t = c.layout.hierarchy(), e = Math.round, n = [1, 1], r = null, i = eo, o = !1, u, a = "squarify", s = 0.5 * (1 + Math.sqrt(5));
        function l(p, g) {
          for (var v = -1, b = p.length, _, y; ++v < b; )
            y = (_ = p[v]).value * (g < 0 ? 0 : g), _.area = isNaN(y) || y <= 0 ? 0 : y;
        }
        function f(p) {
          var g = p.children;
          if (g && g.length) {
            var v = i(p), b = [], _ = g.slice(), y, C = 1 / 0, S, k = a === "slice" ? v.dx : a === "dice" ? v.dy : a === "slice-dice" ? p.depth & 1 ? v.dy : v.dx : Math.min(v.dx, v.dy), x;
            for (l(_, v.dx * v.dy / p.value), b.area = 0; (x = _.length) > 0; )
              b.push(y = _[x - 1]), b.area += y.area, a !== "squarify" || (S = d(b, k)) <= C ? (_.pop(), C = S) : (b.area -= b.pop().area, m(b, k, v, !1), k = Math.min(v.dx, v.dy), b.length = b.area = 0, C = 1 / 0);
            b.length && (m(b, k, v, !0), b.length = b.area = 0), g.forEach(f);
          }
        }
        function h(p) {
          var g = p.children;
          if (g && g.length) {
            var v = i(p), b = g.slice(), _, y = [];
            for (l(b, v.dx * v.dy / p.value), y.area = 0; _ = b.pop(); )
              y.push(_), y.area += _.area, _.z != null && (m(y, _.z ? v.dx : v.dy, v, !b.length), y.length = y.area = 0);
            g.forEach(h);
          }
        }
        function d(p, g) {
          for (var v = p.area, b, _ = 0, y = 1 / 0, C = -1, S = p.length; ++C < S; )
            (b = p[C].area) && (b < y && (y = b), b > _ && (_ = b));
          return v *= v, g *= g, v ? Math.max(g * _ * s / v, v / (g * y * s)) : 1 / 0;
        }
        function m(p, g, v, b) {
          var _ = -1, y = p.length, C = v.x, S = v.y, k = g ? e(p.area / g) : 0, x;
          if (g == v.dx) {
            for ((b || k > v.dy) && (k = v.dy); ++_ < y; )
              x = p[_], x.x = C, x.y = S, x.dy = k, C += x.dx = Math.min(v.x + v.dx - C, k ? e(x.area / k) : 0);
            x.z = !0, x.dx += v.x + v.dx - C, v.y += k, v.dy -= k;
          } else {
            for ((b || k > v.dx) && (k = v.dx); ++_ < y; )
              x = p[_], x.x = C, x.y = S, x.dx = k, S += x.dy = Math.min(v.y + v.dy - S, k ? e(x.area / k) : 0);
            x.z = !1, x.dy += v.y + v.dy - S, v.x += k, v.dx -= k;
          }
        }
        function w(p) {
          var g = u || t(p), v = g[0];
          return v.x = v.y = 0, v.value ? (v.dx = n[0], v.dy = n[1]) : v.dx = v.dy = 0, u && t.revalue(v), l([v], v.dx * v.dy / v.value), (u ? h : f)(v), o && (u = g), g;
        }
        return w.size = function(p) {
          return arguments.length ? (n = p, w) : n;
        }, w.padding = function(p) {
          if (!arguments.length) return r;
          function g(_) {
            var y = p.call(w, _, _.depth);
            return y == null ? eo(_) : xu(_, typeof y == "number" ? [y, y, y, y] : y);
          }
          function v(_) {
            return xu(_, p);
          }
          var b;
          return i = (r = p) == null ? eo : (b = typeof p) == "function" ? g : (b === "number" && (p = [p, p, p, p]), v), w;
        }, w.round = function(p) {
          return arguments.length ? (e = p ? Math.round : Number, w) : e != Number;
        }, w.sticky = function(p) {
          return arguments.length ? (o = p, u = null, w) : o;
        }, w.ratio = function(p) {
          return arguments.length ? (s = p, w) : s;
        }, w.mode = function(p) {
          return arguments.length ? (a = p + "", w) : a;
        }, Xn(w, t);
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
      c.random = {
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
          var t = c.random.normal.apply(c, arguments);
          return function() {
            return Math.exp(t());
          };
        },
        bates: function(t) {
          var e = c.random.irwinHall(t);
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
      }, c.scale = {};
      function En(t) {
        var e = t[0], n = t[t.length - 1];
        return e < n ? [e, n] : [n, e];
      }
      function Fr(t) {
        return t.rangeExtent ? t.rangeExtent() : En(t.range());
      }
      function Nc(t, e, n, r) {
        var i = n(t[0], t[1]), o = r(e[0], e[1]);
        return function(u) {
          return o(i(u));
        };
      }
      function Ir(t, e) {
        var n = 0, r = t.length - 1, i = t[n], o = t[r], u;
        return o < i && (u = n, n = r, r = u, u = i, i = o, o = u), t[n] = e.floor(i), t[r] = e.ceil(o), t;
      }
      function ku(t) {
        return t ? {
          floor: function(e) {
            return Math.floor(e / t) * t;
          },
          ceil: function(e) {
            return Math.ceil(e / t) * t;
          }
        } : zc;
      }
      var zc = {
        floor: Rt,
        ceil: Rt
      };
      function Tc(t, e, n, r) {
        var i = [], o = [], u = 0, a = Math.min(t.length, e.length) - 1;
        for (t[a] < t[0] && (t = t.slice().reverse(), e = e.slice().reverse()); ++u <= a; )
          i.push(n(t[u - 1], t[u])), o.push(r(e[u - 1], e[u]));
        return function(s) {
          var l = c.bisect(t, s, 1, a) - 1;
          return o[l](i[l](s));
        };
      }
      c.scale.linear = function() {
        return Su([0, 1], [0, 1], an, !1);
      };
      function Su(t, e, n, r) {
        var i, o;
        function u() {
          var s = Math.min(t.length, e.length) > 2 ? Tc : Nc, l = r ? Ql : Zl;
          return i = s(t, e, l, n), o = s(e, t, l, an), a;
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
          return a.range(s).interpolate(au);
        }, a.clamp = function(s) {
          return arguments.length ? (r = s, u()) : r;
        }, a.interpolate = function(s) {
          return arguments.length ? (n = s, u()) : n;
        }, a.ticks = function(s) {
          return ro(t, s);
        }, a.tickFormat = function(s, l) {
          return io(t, s, l);
        }, a.nice = function(s) {
          return Cu(t, s), u();
        }, a.copy = function() {
          return Su(t, e, n, r);
        }, u();
      }
      function no(t, e) {
        return c.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function Cu(t, e) {
        return Ir(t, ku(An(t, e)[2])), Ir(t, ku(An(t, e)[2])), t;
      }
      function An(t, e) {
        e == null && (e = 10);
        var n = En(t), r = n[1] - n[0], i = Math.pow(10, Math.floor(Math.log(r / e) / Math.LN10)), o = e / r * i;
        return o <= 0.15 ? i *= 10 : o <= 0.35 ? i *= 5 : o <= 0.75 && (i *= 2), n[0] = Math.ceil(n[0] / i) * i, n[1] = Math.floor(n[1] / i) * i + i * 0.5, n[2] = i, n;
      }
      function ro(t, e) {
        return c.range.apply(c, An(t, e));
      }
      function io(t, e, n) {
        var r = An(t, e);
        if (n) {
          var i = ea.exec(n);
          if (i.shift(), i[8] === "s") {
            var o = c.formatPrefix(Math.max(B(r[0]), B(r[1])));
            return i[7] || (i[7] = "." + Or(o.scale(r[2]))), i[8] = "f", n = c.format(i.join("")), function(u) {
              return n(o.scale(u)) + o.symbol;
            };
          }
          i[7] || (i[7] = "." + Lc(i[8], r)), n = i.join("");
        } else
          n = ",." + Or(r[2]) + "f";
        return c.format(n);
      }
      var Rc = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function Or(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Lc(t, e) {
        var n = Or(e[2]);
        return t in Rc ? Math.abs(n - Or(Math.max(B(e[0]), B(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
      }
      c.scale.log = function() {
        return Eu(c.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function Eu(t, e, n, r) {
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
          var a = Ir(r.map(i), n ? Math : Pc);
          return t.domain(a), r = a.map(o), u;
        }, u.ticks = function() {
          var a = En(r), s = [], l = a[0], f = a[1], h = Math.floor(i(l)), d = Math.ceil(i(f)), m = e % 1 ? 2 : e;
          if (isFinite(d - h)) {
            if (n) {
              for (; h < d; h++) for (var w = 1; w < m; w++) s.push(o(h) * w);
              s.push(o(h));
            } else
              for (s.push(o(h)); h++ < d; ) for (var w = m - 1; w > 0; w--) s.push(o(h) * w);
            for (h = 0; s[h] < l; h++)
              ;
            for (d = s.length; s[d - 1] > f; d--)
              ;
            s = s.slice(h, d);
          }
          return s;
        }, u.tickFormat = function(a, s) {
          if (!arguments.length) return Au;
          arguments.length < 2 ? s = Au : typeof s != "function" && (s = c.format(s));
          var l = Math.max(1, e * a / u.ticks().length);
          return function(f) {
            var h = f / o(Math.round(i(f)));
            return h * e < e - 0.5 && (h *= e), h <= l ? s(f) : "";
          };
        }, u.copy = function() {
          return Eu(t.copy(), e, n, r);
        }, no(u, t);
      }
      var Au = c.format(".0e"), Pc = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      c.scale.pow = function() {
        return Nu(c.scale.linear(), 1, [0, 1]);
      };
      function Nu(t, e, n) {
        var r = Br(e), i = Br(1 / e);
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
          return o.domain(Cu(n, u));
        }, o.exponent = function(u) {
          return arguments.length ? (r = Br(e = u), i = Br(1 / e), t.domain(n.map(r)), o) : e;
        }, o.copy = function() {
          return Nu(t.copy(), e, n);
        }, no(o, t);
      }
      function Br(t) {
        return function(e) {
          return e < 0 ? -Math.pow(-e, t) : Math.pow(e, t);
        };
      }
      c.scale.sqrt = function() {
        return c.scale.pow().exponent(0.5);
      }, c.scale.ordinal = function() {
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
          return c.range(t.length).map(function(l) {
            return a + s * l;
          });
        }
        return o.domain = function(a) {
          if (!arguments.length) return t;
          t = [], n = new xt();
          for (var s = -1, l = a.length, f; ++s < l; ) n.has(f = a[s]) || n.set(f, t.push(f));
          return o[e.t].apply(o, e.a);
        }, o.range = function(a) {
          return arguments.length ? (r = a, i = 0, e = {
            t: "range",
            a: arguments
          }, o) : r;
        }, o.rangePoints = function(a, s) {
          arguments.length < 2 && (s = 0);
          var l = a[0], f = a[1], h = t.length < 2 ? (l = (l + f) / 2, 0) : (f - l) / (t.length - 1 + s);
          return r = u(l + h * s / 2, h), i = 0, e = {
            t: "rangePoints",
            a: arguments
          }, o;
        }, o.rangeRoundPoints = function(a, s) {
          arguments.length < 2 && (s = 0);
          var l = a[0], f = a[1], h = t.length < 2 ? (l = f = Math.round((l + f) / 2), 0) : (f - l) / (t.length - 1 + s) | 0;
          return r = u(l + Math.round(h * s / 2 + (f - l - (t.length - 1 + s) * h) / 2), h), i = 0, e = {
            t: "rangeRoundPoints",
            a: arguments
          }, o;
        }, o.rangeBands = function(a, s, l) {
          arguments.length < 2 && (s = 0), arguments.length < 3 && (l = s);
          var f = a[1] < a[0], h = a[f - 0], d = a[1 - f], m = (d - h) / (t.length - s + 2 * l);
          return r = u(h + m * l, m), f && r.reverse(), i = m * (1 - s), e = {
            t: "rangeBands",
            a: arguments
          }, o;
        }, o.rangeRoundBands = function(a, s, l) {
          arguments.length < 2 && (s = 0), arguments.length < 3 && (l = s);
          var f = a[1] < a[0], h = a[f - 0], d = a[1 - f], m = Math.floor((d - h) / (t.length - s + 2 * l));
          return r = u(h + Math.round((d - h - (t.length - s) * m) / 2), m), f && r.reverse(), i = Math.round(m * (1 - s)), e = {
            t: "rangeRoundBands",
            a: arguments
          }, o;
        }, o.rangeBand = function() {
          return i;
        }, o.rangeExtent = function() {
          return En(e.a[0]);
        }, o.copy = function() {
          return zu(t, e);
        }, o.domain(t);
      }
      c.scale.category10 = function() {
        return c.scale.ordinal().range(Dc);
      }, c.scale.category20 = function() {
        return c.scale.ordinal().range(qc);
      }, c.scale.category20b = function() {
        return c.scale.ordinal().range($c);
      }, c.scale.category20c = function() {
        return c.scale.ordinal().range(Fc);
      };
      var Dc = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(ir), qc = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(ir), $c = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(ir), Fc = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(ir);
      c.scale.quantile = function() {
        return Tu([], []);
      };
      function Tu(t, e) {
        var n;
        function r() {
          var o = 0, u = e.length;
          for (n = []; ++o < u; ) n[o - 1] = c.quantile(t, o / u);
          return i;
        }
        function i(o) {
          if (!isNaN(o = +o)) return e[c.bisect(n, o)];
        }
        return i.domain = function(o) {
          return arguments.length ? (t = o.map(ht).filter(dt).sort(H), r()) : t;
        }, i.range = function(o) {
          return arguments.length ? (e = o, r()) : e;
        }, i.quantiles = function() {
          return n;
        }, i.invertExtent = function(o) {
          return o = e.indexOf(o), o < 0 ? [NaN, NaN] : [o > 0 ? n[o - 1] : t[0], o < n.length ? n[o] : t[t.length - 1]];
        }, i.copy = function() {
          return Tu(t, e);
        }, r();
      }
      c.scale.quantize = function() {
        return Ru(0, 1, [0, 1]);
      };
      function Ru(t, e, n) {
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
          return Ru(t, e, n);
        }, u();
      }
      c.scale.threshold = function() {
        return Lu([0.5], [0, 1]);
      };
      function Lu(t, e) {
        function n(r) {
          if (r <= r) return e[c.bisect(t, r)];
        }
        return n.domain = function(r) {
          return arguments.length ? (t = r, n) : t;
        }, n.range = function(r) {
          return arguments.length ? (e = r, n) : e;
        }, n.invertExtent = function(r) {
          return r = e.indexOf(r), [t[r - 1], t[r]];
        }, n.copy = function() {
          return Lu(t, e);
        }, n;
      }
      c.scale.identity = function() {
        return Pu([0, 1]);
      };
      function Pu(t) {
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
          return Pu(t);
        }, e;
      }
      c.svg = {};
      function Ic() {
        return 0;
      }
      c.svg.arc = function() {
        var t = Oc, e = Bc, n = Ic, r = jr, i = Du, o = qu, u = jc;
        function a() {
          var l = Math.max(0, +t.apply(this, arguments)), f = Math.max(0, +e.apply(this, arguments)), h = i.apply(this, arguments) - Lt, d = o.apply(this, arguments) - Lt, m = Math.abs(d - h), w = h > d ? 0 : 1;
          if (f < l && (p = f, f = l, l = p), m >= xs) return s(f, w) + (l ? s(l, 1 - w) : "") + "Z";
          var p, g, v, b, _ = 0, y = 0, C, S, k, x, z, R, I, D, q = [];
          if ((b = (+u.apply(this, arguments) || 0) / 2) && (v = r === jr ? Math.sqrt(l * l + f * f) : +r.apply(this, arguments), w || (y *= -1), f && (y = De(v / f * Math.sin(b))), l && (_ = De(v / l * Math.sin(b)))), f) {
            C = f * Math.cos(h + y), S = f * Math.sin(h + y), k = f * Math.cos(d - y), x = f * Math.sin(d - y);
            var A = Math.abs(d - h - 2 * y) <= ct ? 0 : 1;
            if (y && Ur(C, S, k, x) === w ^ A) {
              var T = (h + d) / 2;
              C = f * Math.cos(T), S = f * Math.sin(T), k = x = null;
            }
          } else
            C = S = 0;
          if (l) {
            z = l * Math.cos(d - _), R = l * Math.sin(d - _), I = l * Math.cos(h + _), D = l * Math.sin(h + _);
            var P = Math.abs(h - d + 2 * _) <= ct ? 0 : 1;
            if (_ && Ur(z, R, I, D) === 1 - w ^ P) {
              var N = (h + d) / 2;
              z = l * Math.cos(N), R = l * Math.sin(N), I = D = null;
            }
          } else
            z = R = 0;
          if (m > O && (p = Math.min(Math.abs(f - l) / 2, +n.apply(this, arguments))) > 1e-3) {
            g = l < f ^ w ? 0 : 1;
            var L = p, Y = p;
            if (m < ct) {
              var rt = I == null ? [z, R] : k == null ? [C, S] : ji([C, S], [I, D], [k, x], [z, R]), ft = C - rt[0], kt = S - rt[1], At = k - rt[0], Gt = x - rt[1], Wt = 1 / Math.sin(Math.acos((ft * At + kt * Gt) / (Math.sqrt(ft * ft + kt * kt) * Math.sqrt(At * At + Gt * Gt))) / 2), Yt = Math.sqrt(rt[0] * rt[0] + rt[1] * rt[1]);
              Y = Math.min(p, (l - Yt) / (Wt - 1)), L = Math.min(p, (f - Yt) / (Wt + 1));
            }
            if (k != null) {
              var Kt = Hr(I == null ? [z, R] : [I, D], [C, S], f, L, w), Ht = Hr([k, x], [z, R], f, L, w);
              p === L ? q.push("M", Kt[0], "A", L, ",", L, " 0 0,", g, " ", Kt[1], "A", f, ",", f, " 0 ", 1 - w ^ Ur(Kt[1][0], Kt[1][1], Ht[1][0], Ht[1][1]), ",", w, " ", Ht[1], "A", L, ",", L, " 0 0,", g, " ", Ht[0]) : q.push("M", Kt[0], "A", L, ",", L, " 0 1,", g, " ", Ht[0]);
            } else
              q.push("M", C, ",", S);
            if (I != null) {
              var te = Hr([C, S], [I, D], l, -Y, w), ln = Hr([z, R], k == null ? [C, S] : [k, x], l, -Y, w);
              p === Y ? q.push("L", ln[0], "A", Y, ",", Y, " 0 0,", g, " ", ln[1], "A", l, ",", l, " 0 ", w ^ Ur(ln[1][0], ln[1][1], te[1][0], te[1][1]), ",", 1 - w, " ", te[1], "A", Y, ",", Y, " 0 0,", g, " ", te[0]) : q.push("L", ln[0], "A", Y, ",", Y, " 0 0,", g, " ", te[0]);
            } else
              q.push("L", z, ",", R);
          } else
            q.push("M", C, ",", S), k != null && q.push("A", f, ",", f, " 0 ", A, ",", w, " ", k, ",", x), q.push("L", z, ",", R), I != null && q.push("A", l, ",", l, " 0 ", P, ",", 1 - w, " ", I, ",", D);
          return q.push("Z"), q.join("");
        }
        function s(l, f) {
          return "M0," + l + "A" + l + "," + l + " 0 1," + f + " 0," + -l + "A" + l + "," + l + " 0 1," + f + " 0," + l;
        }
        return a.innerRadius = function(l) {
          return arguments.length ? (t = Ct(l), a) : t;
        }, a.outerRadius = function(l) {
          return arguments.length ? (e = Ct(l), a) : e;
        }, a.cornerRadius = function(l) {
          return arguments.length ? (n = Ct(l), a) : n;
        }, a.padRadius = function(l) {
          return arguments.length ? (r = l == jr ? jr : Ct(l), a) : r;
        }, a.startAngle = function(l) {
          return arguments.length ? (i = Ct(l), a) : i;
        }, a.endAngle = function(l) {
          return arguments.length ? (o = Ct(l), a) : o;
        }, a.padAngle = function(l) {
          return arguments.length ? (u = Ct(l), a) : u;
        }, a.centroid = function() {
          var l = (+t.apply(this, arguments) + +e.apply(this, arguments)) / 2, f = (+i.apply(this, arguments) + +o.apply(this, arguments)) / 2 - Lt;
          return [Math.cos(f) * l, Math.sin(f) * l];
        }, a;
      };
      var jr = "auto";
      function Oc(t) {
        return t.innerRadius;
      }
      function Bc(t) {
        return t.outerRadius;
      }
      function Du(t) {
        return t.startAngle;
      }
      function qu(t) {
        return t.endAngle;
      }
      function jc(t) {
        return t && t.padAngle;
      }
      function Ur(t, e, n, r) {
        return (t - n) * e - (e - r) * t > 0 ? 0 : 1;
      }
      function Hr(t, e, n, r, i) {
        var o = t[0] - e[0], u = t[1] - e[1], a = (i ? r : -r) / Math.sqrt(o * o + u * u), s = a * u, l = -a * o, f = t[0] + s, h = t[1] + l, d = e[0] + s, m = e[1] + l, w = (f + d) / 2, p = (h + m) / 2, g = d - f, v = m - h, b = g * g + v * v, _ = n - r, y = f * m - d * h, C = (v < 0 ? -1 : 1) * Math.sqrt(Math.max(0, _ * _ * b - y * y)), S = (y * v - g * C) / b, k = (-y * g - v * C) / b, x = (y * v + g * C) / b, z = (-y * g + v * C) / b, R = S - w, I = k - p, D = x - w, q = z - p;
        return R * R + I * I > D * D + q * q && (S = x, k = z), [[S - s, k - l], [S * n / _, k * n / _]];
      }
      function $u(t) {
        var e = bn, n = jn, r = In, i = he, o = i.key, u = 0.7;
        function a(s) {
          var l = [], f = [], h = -1, d = s.length, m, w = Ct(e), p = Ct(n);
          function g() {
            l.push("M", i(t(f), u));
          }
          for (; ++h < d; )
            r.call(this, m = s[h], h) ? f.push([+w.call(this, m, h), +p.call(this, m, h)]) : f.length && (g(), f = []);
          return f.length && g(), l.length ? l.join("") : null;
        }
        return a.x = function(s) {
          return arguments.length ? (e = s, a) : e;
        }, a.y = function(s) {
          return arguments.length ? (n = s, a) : n;
        }, a.defined = function(s) {
          return arguments.length ? (r = s, a) : r;
        }, a.interpolate = function(s) {
          return arguments.length ? (typeof s == "function" ? o = i = s : o = (i = oo.get(s) || he).key, a) : o;
        }, a.tension = function(s) {
          return arguments.length ? (u = s, a) : u;
        }, a;
      }
      c.svg.line = function() {
        return $u(Rt);
      };
      var oo = c.map({
        linear: he,
        "linear-closed": Fu,
        step: Uc,
        "step-before": ao,
        "step-after": uo,
        basis: Iu,
        "basis-open": Vc,
        "basis-closed": Xc,
        bundle: Wc,
        cardinal: Yc,
        "cardinal-open": Hc,
        "cardinal-closed": Gc,
        monotone: Jc
      });
      oo.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function he(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function Fu(t) {
        return t.join("L") + "Z";
      }
      function Uc(t) {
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
      function Hc(t, e) {
        return t.length < 4 ? he(t) : t[1] + Gr(t.slice(1, -1), so(t, e));
      }
      function Gc(t, e) {
        return t.length < 3 ? Fu(t) : t[0] + Gr((t.push(t[0]), t), so([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function Yc(t, e) {
        return t.length < 3 ? he(t) : t[0] + Gr(t, so(t, e));
      }
      function Gr(t, e) {
        if (e.length < 1 || t.length != e.length && t.length != e.length + 2)
          return he(t);
        var n = t.length != e.length, r = "", i = t[0], o = t[1], u = e[0], a = u, s = 1;
        if (n && (r += "Q" + (o[0] - u[0] * 2 / 3) + "," + (o[1] - u[1] * 2 / 3) + "," + o[0] + "," + o[1], i = t[1], s = 2), e.length > 1) {
          a = e[1], o = t[s], s++, r += "C" + (i[0] + u[0]) + "," + (i[1] + u[1]) + "," + (o[0] - a[0]) + "," + (o[1] - a[1]) + "," + o[0] + "," + o[1];
          for (var l = 2; l < e.length; l++, s++)
            o = t[s], a = e[l], r += "S" + (o[0] - a[0]) + "," + (o[1] - a[1]) + "," + o[0] + "," + o[1];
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
      function Iu(t) {
        if (t.length < 3) return he(t);
        var e = 1, n = t.length, r = t[0], i = r[0], o = r[1], u = [i, i, i, (r = t[1])[0]], a = [o, o, o, r[1]], s = [i, ",", o, "L", ie(Be, u), ",", ie(Be, a)];
        for (t.push(t[n - 1]); ++e <= n; )
          r = t[e], u.shift(), u.push(r[0]), a.shift(), a.push(r[1]), lo(s, u, a);
        return t.pop(), s.push("L", r), s.join("");
      }
      function Vc(t) {
        if (t.length < 4) return he(t);
        for (var e = [], n = -1, r = t.length, i, o = [0], u = [0]; ++n < 3; )
          i = t[n], o.push(i[0]), u.push(i[1]);
        for (e.push(ie(Be, o) + "," + ie(Be, u)), --n; ++n < r; )
          i = t[n], o.shift(), o.push(i[0]), u.shift(), u.push(i[1]), lo(e, o, u);
        return e.join("");
      }
      function Xc(t) {
        for (var e, n = -1, r = t.length, i = r + 4, o, u = [], a = []; ++n < 4; )
          o = t[n % r], u.push(o[0]), a.push(o[1]);
        for (e = [ie(Be, u), ",", ie(Be, a)], --n; ++n < i; )
          o = t[n % r], u.shift(), u.push(o[0]), a.shift(), a.push(o[1]), lo(e, u, a);
        return e.join("");
      }
      function Wc(t, e) {
        var n = t.length - 1;
        if (n)
          for (var r = t[0][0], i = t[0][1], o = t[n][0] - r, u = t[n][1] - i, a = -1, s, l; ++a <= n; )
            s = t[a], l = a / n, s[0] = e * s[0] + (1 - e) * (r + l * o), s[1] = e * s[1] + (1 - e) * (i + l * u);
        return Iu(t);
      }
      function ie(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var Ou = [0, 2 / 3, 1 / 3, 0], Bu = [0, 1 / 3, 2 / 3, 0], Be = [0, 1 / 6, 2 / 3, 1 / 6];
      function lo(t, e, n) {
        t.push("C", ie(Ou, e), ",", ie(Ou, n), ",", ie(Bu, e), ",", ie(Bu, n), ",", ie(Be, e), ",", ie(Be, n));
      }
      function co(t, e) {
        return (e[1] - t[1]) / (e[0] - t[0]);
      }
      function Zc(t) {
        for (var e = 0, n = t.length - 1, r = [], i = t[0], o = t[1], u = r[0] = co(i, o); ++e < n; )
          r[e] = (u + (u = co(i = o, o = t[e + 1]))) / 2;
        return r[e] = u, r;
      }
      function Qc(t) {
        for (var e = [], n, r, i, o, u = Zc(t), a = -1, s = t.length - 1; ++a < s; )
          n = co(t[a], t[a + 1]), B(n) < O ? u[a] = u[a + 1] = 0 : (r = u[a] / n, i = u[a + 1] / n, o = r * r + i * i, o > 9 && (o = n * 3 / Math.sqrt(o), u[a] = o * r, u[a + 1] = o * i));
        for (a = -1; ++a <= s; )
          o = (t[Math.min(s, a + 1)][0] - t[Math.max(0, a - 1)][0]) / (6 * (1 + u[a] * u[a])), e.push([o || 0, u[a] * o || 0]);
        return e;
      }
      function Jc(t) {
        return t.length < 3 ? he(t) : t[0] + Gr(t, Qc(t));
      }
      c.svg.line.radial = function() {
        var t = $u(ju);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function ju(t) {
        for (var e, n = -1, r = t.length, i, o; ++n < r; )
          e = t[n], i = e[0], o = e[1] - Lt, e[0] = i * Math.cos(o), e[1] = i * Math.sin(o);
        return t;
      }
      function Uu(t) {
        var e = bn, n = bn, r = 0, i = jn, o = In, u = he, a = u.key, s = u, l = "L", f = 0.7;
        function h(d) {
          var m = [], w = [], p = [], g = -1, v = d.length, b, _ = Ct(e), y = Ct(r), C = e === n ? function() {
            return k;
          } : Ct(n), S = r === i ? function() {
            return x;
          } : Ct(i), k, x;
          function z() {
            m.push("M", u(t(p), f), l, s(t(w.reverse()), f), "Z");
          }
          for (; ++g < v; )
            o.call(this, b = d[g], g) ? (w.push([k = +_.call(this, b, g), x = +y.call(this, b, g)]), p.push([+C.call(this, b, g), +S.call(this, b, g)])) : w.length && (z(), w = [], p = []);
          return w.length && z(), m.length ? m.join("") : null;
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
          return arguments.length ? (typeof d == "function" ? a = u = d : a = (u = oo.get(d) || he).key, s = u.reverse || u, l = u.closed ? "M" : "L", h) : a;
        }, h.tension = function(d) {
          return arguments.length ? (f = d, h) : f;
        }, h;
      }
      ao.reverse = uo, uo.reverse = ao, c.svg.area = function() {
        return Uu(Rt);
      }, c.svg.area.radial = function() {
        var t = Uu(ju);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, c.svg.chord = function() {
        var t = $i, e = Fi, n = Kc, r = Du, i = qu;
        function o(f, h) {
          var d = u(this, t, f, h), m = u(this, e, f, h);
          return "M" + d.p0 + s(d.r, d.p1, d.a1 - d.a0) + (a(d, m) ? l(d.r, d.p1, d.r, d.p0) : l(d.r, d.p1, m.r, m.p0) + s(m.r, m.p1, m.a1 - m.a0) + l(m.r, m.p1, d.r, d.p0)) + "Z";
        }
        function u(f, h, d, m) {
          var w = h.call(f, d, m), p = n.call(f, w, m), g = r.call(f, w, m) - Lt, v = i.call(f, w, m) - Lt;
          return {
            r: p,
            a0: g,
            a1: v,
            p0: [p * Math.cos(g), p * Math.sin(g)],
            p1: [p * Math.cos(v), p * Math.sin(v)]
          };
        }
        function a(f, h) {
          return f.a0 == h.a0 && f.a1 == h.a1;
        }
        function s(f, h, d) {
          return "A" + f + "," + f + " 0 " + +(d > ct) + ",1 " + h;
        }
        function l(f, h, d, m) {
          return "Q 0,0 " + m;
        }
        return o.radius = function(f) {
          return arguments.length ? (n = Ct(f), o) : n;
        }, o.source = function(f) {
          return arguments.length ? (t = Ct(f), o) : t;
        }, o.target = function(f) {
          return arguments.length ? (e = Ct(f), o) : e;
        }, o.startAngle = function(f) {
          return arguments.length ? (r = Ct(f), o) : r;
        }, o.endAngle = function(f) {
          return arguments.length ? (i = Ct(f), o) : i;
        }, o;
      };
      function Kc(t) {
        return t.radius;
      }
      c.svg.diagonal = function() {
        var t = $i, e = Fi, n = Hu;
        function r(i, o) {
          var u = t.call(this, i, o), a = e.call(this, i, o), s = (u.y + a.y) / 2, l = [u, {
            x: u.x,
            y: s
          }, {
            x: a.x,
            y: s
          }, a];
          return l = l.map(n), "M" + l[0] + "C" + l[1] + " " + l[2] + " " + l[3];
        }
        return r.source = function(i) {
          return arguments.length ? (t = Ct(i), r) : t;
        }, r.target = function(i) {
          return arguments.length ? (e = Ct(i), r) : e;
        }, r.projection = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r;
      };
      function Hu(t) {
        return [t.x, t.y];
      }
      c.svg.diagonal.radial = function() {
        var t = c.svg.diagonal(), e = Hu, n = t.projection;
        return t.projection = function(r) {
          return arguments.length ? n(tf(e = r)) : e;
        }, t;
      };
      function tf(t) {
        return function() {
          var e = t.apply(this, arguments), n = e[0], r = e[1] - Lt;
          return [n * Math.cos(r), n * Math.sin(r)];
        };
      }
      c.svg.symbol = function() {
        var t = nf, e = ef;
        function n(r, i) {
          return (Yu.get(t.call(this, r, i)) || Gu)(e.call(this, r, i));
        }
        return n.type = function(r) {
          return arguments.length ? (t = Ct(r), n) : t;
        }, n.size = function(r) {
          return arguments.length ? (e = Ct(r), n) : e;
        }, n;
      };
      function ef() {
        return 64;
      }
      function nf() {
        return "circle";
      }
      function Gu(t) {
        var e = Math.sqrt(t / ct);
        return "M0," + e + "A" + e + "," + e + " 0 1,1 0," + -e + "A" + e + "," + e + " 0 1,1 0," + e + "Z";
      }
      var Yu = c.map({
        circle: Gu,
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
          var e = Math.sqrt(t / Yr), n = e * Yr / 2;
          return "M0," + n + "L" + e + "," + -n + " " + -e + "," + -n + "Z";
        },
        "triangle-up": function(t) {
          var e = Math.sqrt(t / Yr), n = e * Yr / 2;
          return "M0," + -n + "L" + e + "," + n + " " + -e + "," + n + "Z";
        }
      });
      c.svg.symbolTypes = Yu.keys();
      var Yr = Math.sqrt(3), Vu = Math.tan(30 * lt);
      wt.transition = function(t) {
        for (var e = un || ++Wu, n = ho(t), r = [], i, o, u = Xr || {
          time: Date.now(),
          ease: Ll,
          delay: 0,
          duration: 250
        }, a = -1, s = this.length; ++a < s; ) {
          r.push(i = []);
          for (var l = this[a], f = -1, h = l.length; ++f < h; )
            (o = l[f]) && Wr(o, f, n, e, u), i.push(o);
        }
        return Zn(r, n, e);
      }, wt.interrupt = function(t) {
        return this.each(t == null ? Vr : Xu(ho(t)));
      };
      var Vr = Xu(ho());
      function Xu(t) {
        return function() {
          var e, n, r;
          (e = this[t]) && (r = e[n = e.active]) && (r.timer.c = null, r.timer.t = NaN, --e.count ? delete e[n] : delete this[t], e.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
        };
      }
      function Zn(t, e, n) {
        return pn(t, Ft), t.namespace = e, t.id = n, t;
      }
      var Ft = [], Wu = 0, un, Xr;
      Ft.call = wt.call, Ft.empty = wt.empty, Ft.node = wt.node, Ft.size = wt.size, c.transition = function(t, e) {
        return t && t.transition ? un ? t.transition(e) : t : c.selection().transition(t);
      }, c.transition.prototype = Ft, Ft.select = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, u;
        t = Dn(t);
        for (var a = -1, s = this.length; ++a < s; ) {
          r.push(i = []);
          for (var l = this[a], f = -1, h = l.length; ++f < h; )
            (u = l[f]) && (o = t.call(u, u.__data__, f, a)) ? ("__data__" in u && (o.__data__ = u.__data__), Wr(o, f, n, e, u[n][e]), i.push(o)) : i.push(null);
        }
        return Zn(r, n, e);
      }, Ft.selectAll = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, u, a, s;
        t = G(t);
        for (var l = -1, f = this.length; ++l < f; )
          for (var h = this[l], d = -1, m = h.length; ++d < m; )
            if (u = h[d]) {
              s = u[n][e], o = t.call(u, u.__data__, d, l), r.push(i = []);
              for (var w = -1, p = o.length; ++w < p; )
                (a = o[w]) && Wr(a, w, n, e, s), i.push(a);
            }
        return Zn(r, n, e);
      }, Ft.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = Lo(t));
        for (var o = 0, u = this.length; o < u; o++) {
          e.push(n = []);
          for (var r = this[o], a = 0, s = r.length; a < s; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return Zn(e, this.namespace, this.id);
      }, Ft.tween = function(t, e) {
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
      Ft.attr = function(t, e) {
        if (arguments.length < 2) {
          for (e in t) this.attr(e, t[e]);
          return this;
        }
        var n = t == "transform" ? cu : an, r = c.ns.qualify(t);
        function i() {
          this.removeAttribute(r);
        }
        function o() {
          this.removeAttributeNS(r.space, r.local);
        }
        function u(s) {
          return s == null ? i : (s += "", function() {
            var l = this.getAttribute(r), f;
            return l !== s && (f = n(l, s), function(h) {
              this.setAttribute(r, f(h));
            });
          });
        }
        function a(s) {
          return s == null ? o : (s += "", function() {
            var l = this.getAttributeNS(r.space, r.local), f;
            return l !== s && (f = n(l, s), function(h) {
              this.setAttributeNS(r.space, r.local, f(h));
            });
          });
        }
        return fo(this, "attr." + t, e, r.local ? a : u);
      }, Ft.attrTween = function(t, e) {
        var n = c.ns.qualify(t);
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
            var a = pt(this).getComputedStyle(this, null).getPropertyValue(t), s;
            return a !== u && (s = an(a, u), function(l) {
              this.style.setProperty(t, s(l), n);
            });
          });
        }
        return fo(this, "style." + t, e, o);
      }, Ft.styleTween = function(t, e, n) {
        arguments.length < 3 && (n = "");
        function r(i, o) {
          var u = e.call(this, i, o, pt(this).getComputedStyle(this, null).getPropertyValue(t));
          return u && function(a) {
            this.style.setProperty(t, u(a), n);
          };
        }
        return this.tween("style." + t, r);
      }, Ft.text = function(t) {
        return fo(this, "text", t, rf);
      };
      function rf(t) {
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
        return arguments.length < 1 ? this.node()[n][e].ease : (typeof t != "function" && (t = c.ease.apply(c, arguments)), ke(this, function(r) {
          r[n][e].ease = t;
        }));
      }, Ft.delay = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].delay : ke(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].delay = +t.call(r, r.__data__, i, o);
        } : (t = +t, function(r) {
          r[n][e].delay = t;
        }));
      }, Ft.duration = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].duration : ke(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].duration = Math.max(1, t.call(r, r.__data__, i, o));
        } : (t = Math.max(1, t), function(r) {
          r[n][e].duration = t;
        }));
      }, Ft.each = function(t, e) {
        var n = this.id, r = this.namespace;
        if (arguments.length < 2) {
          var i = Xr, o = un;
          try {
            un = n, ke(this, function(u, a, s) {
              Xr = u[r][n], t.call(u, u.__data__, a, s);
            });
          } finally {
            Xr = i, un = o;
          }
        } else
          ke(this, function(u) {
            var a = u[r][n];
            (a.event || (a.event = c.dispatch("start", "end", "interrupt"))).on(t, e);
          });
        return this;
      }, Ft.transition = function() {
        for (var t = this.id, e = ++Wu, n = this.namespace, r = [], i, o, u, a, s = 0, l = this.length; s < l; s++) {
          r.push(i = []);
          for (var o = this[s], f = 0, h = o.length; f < h; f++)
            (u = o[f]) && (a = u[n][t], Wr(u, f, n, e, {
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
      function Wr(t, e, n, r, i) {
        var o = t[n] || (t[n] = {
          active: 0,
          count: 0
        }), u = o[r], a, s, l, f, h;
        function d(p) {
          var g = u.delay;
          if (s.t = g + a, g <= p) return m(p - g);
          s.c = m;
        }
        function m(p) {
          var g = o.active, v = o[g];
          v && (v.timer.c = null, v.timer.t = NaN, --o.count, delete o[g], v.event && v.event.interrupt.call(t, t.__data__, v.index));
          for (var b in o)
            if (+b < r) {
              var _ = o[b];
              _.timer.c = null, _.timer.t = NaN, --o.count, delete o[b];
            }
          s.c = w, hr(function() {
            return s.c && w(p || 1) && (s.c = null, s.t = NaN), 1;
          }, 0, a), o.active = r, u.event && u.event.start.call(t, t.__data__, e), h = [], u.tween.forEach(function(y, C) {
            (C = C.call(t, t.__data__, e)) && h.push(C);
          }), f = u.ease, l = u.duration;
        }
        function w(p) {
          for (var g = p / l, v = f(g), b = h.length; b > 0; )
            h[--b].call(t, v);
          if (g >= 1)
            return u.event && u.event.end.call(t, t.__data__, e), --o.count ? delete o[r] : delete t[n], 1;
        }
        u || (a = i.time, s = hr(d, 0, a), u = o[r] = {
          tween: new xt(),
          time: a,
          timer: s,
          delay: i.delay,
          duration: i.duration,
          ease: i.ease,
          index: e
        }, i = null, ++o.count);
      }
      c.svg.axis = function() {
        var t = c.scale.linear(), e = Zu, n = 6, r = 6, i = 3, o = [10], u = null, a;
        function s(l) {
          l.each(function() {
            var f = c.select(this), h = this.__chart__ || t, d = this.__chart__ = t.copy(), m = u ?? (d.ticks ? d.ticks.apply(d, o) : d.domain()), w = a ?? (d.tickFormat ? d.tickFormat.apply(d, o) : Rt), p = f.selectAll(".tick").data(m, d), g = p.enter().insert("g", ".domain").attr("class", "tick").style("opacity", O), v = c.transition(p.exit()).style("opacity", O).remove(), b = c.transition(p.order()).style("opacity", 1), _ = Math.max(n, 0) + i, y, C = Fr(d), S = f.selectAll(".domain").data([0]), k = (S.enter().append("path").attr("class", "domain"), c.transition(S));
            g.append("line"), g.append("text");
            var x = g.select("line"), z = b.select("line"), R = p.select("text").text(w), I = g.select("text"), D = b.select("text"), q = e === "top" || e === "left" ? -1 : 1, A, T, P, N;
            if (e === "bottom" || e === "top" ? (y = af, A = "x", P = "y", T = "x2", N = "y2", R.attr("dy", q < 0 ? "0em" : ".71em").style("text-anchor", "middle"), k.attr("d", "M" + C[0] + "," + q * r + "V0H" + C[1] + "V" + q * r)) : (y = uf, A = "y", P = "x", T = "y2", N = "x2", R.attr("dy", ".32em").style("text-anchor", q < 0 ? "end" : "start"), k.attr("d", "M" + q * r + "," + C[0] + "H0V" + C[1] + "H" + q * r)), x.attr(N, q * n), I.attr(P, q * _), z.attr(T, 0).attr(N, q * n), D.attr(A, 0).attr(P, q * _), d.rangeBand) {
              var L = d, Y = L.rangeBand() / 2;
              h = d = function(rt) {
                return L(rt) + Y;
              };
            } else h.rangeBand ? h = d : v.call(y, d, h);
            g.call(y, h, d), b.call(y, d, d);
          });
        }
        return s.scale = function(l) {
          return arguments.length ? (t = l, s) : t;
        }, s.orient = function(l) {
          return arguments.length ? (e = l in of ? l + "" : Zu, s) : e;
        }, s.ticks = function() {
          return arguments.length ? (o = F(arguments), s) : o;
        }, s.tickValues = function(l) {
          return arguments.length ? (u = l, s) : u;
        }, s.tickFormat = function(l) {
          return arguments.length ? (a = l, s) : a;
        }, s.tickSize = function(l) {
          var f = arguments.length;
          return f ? (n = +l, r = +arguments[f - 1], s) : n;
        }, s.innerTickSize = function(l) {
          return arguments.length ? (n = +l, s) : n;
        }, s.outerTickSize = function(l) {
          return arguments.length ? (r = +l, s) : r;
        }, s.tickPadding = function(l) {
          return arguments.length ? (i = +l, s) : i;
        }, s.tickSubdivide = function() {
          return arguments.length && s;
        }, s;
      };
      var Zu = "bottom", of = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function af(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(" + (isFinite(i) ? i : n(r)) + ",0)";
        });
      }
      function uf(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(0," + (isFinite(i) ? i : n(r)) + ")";
        });
      }
      c.svg.brush = function() {
        var t = Ye(f, "brushstart", "brush", "brushend"), e = null, n = null, r = [0, 0], i = [0, 0], o, u, a = !0, s = !0, l = po[0];
        function f(p) {
          p.each(function() {
            var g = c.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", w).on("touchstart.brush", w), v = g.selectAll(".background").data([0]);
            v.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), g.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var b = g.selectAll(".resize").data(l, Rt);
            b.exit().remove(), b.enter().append("g").attr("class", function(S) {
              return "resize " + S;
            }).style("cursor", function(S) {
              return sf[S];
            }).append("rect").attr("x", function(S) {
              return /[ew]$/.test(S) ? -3 : null;
            }).attr("y", function(S) {
              return /^[ns]/.test(S) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), b.style("display", f.empty() ? "none" : null);
            var _ = c.transition(g), y = c.transition(v), C;
            e && (C = Fr(e), y.attr("x", C[0]).attr("width", C[1] - C[0]), d(_)), n && (C = Fr(n), y.attr("y", C[0]).attr("height", C[1] - C[0]), m(_)), h(_);
          });
        }
        f.event = function(p) {
          p.each(function() {
            var g = t.of(this, arguments), v = {
              x: r,
              y: i,
              i: o,
              j: u
            }, b = this.__chart__ || v;
            this.__chart__ = v, un ? c.select(this).transition().each("start.brush", function() {
              o = b.i, u = b.j, r = b.x, i = b.y, g({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var _ = $r(r, v.x), y = $r(i, v.y);
              return o = u = null, function(C) {
                r = v.x = _(C), i = v.y = y(C), g({
                  type: "brush",
                  mode: "resize"
                });
              };
            }).each("end.brush", function() {
              o = v.i, u = v.j, g({
                type: "brush",
                mode: "resize"
              }), g({
                type: "brushend"
              });
            }) : (g({
              type: "brushstart"
            }), g({
              type: "brush",
              mode: "resize"
            }), g({
              type: "brushend"
            }));
          });
        };
        function h(p) {
          p.selectAll(".resize").attr("transform", function(g) {
            return "translate(" + r[+/e$/.test(g)] + "," + i[+/^s/.test(g)] + ")";
          });
        }
        function d(p) {
          p.select(".extent").attr("x", r[0]), p.selectAll(".extent,.n>rect,.s>rect").attr("width", r[1] - r[0]);
        }
        function m(p) {
          p.select(".extent").attr("y", i[0]), p.selectAll(".extent,.e>rect,.w>rect").attr("height", i[1] - i[0]);
        }
        function w() {
          var p = this, g = c.select(c.event.target), v = t.of(p, arguments), b = c.select(p), _ = g.datum(), y = !/^(n|s)$/.test(_) && e, C = !/^(e|w)$/.test(_) && n, S = g.classed("extent"), k = tr(p), x, z = c.mouse(p), R, I = c.select(pt(p)).on("keydown.brush", A).on("keyup.brush", T);
          if (c.event.changedTouches ? I.on("touchmove.brush", P).on("touchend.brush", L) : I.on("mousemove.brush", P).on("mouseup.brush", L), b.interrupt().selectAll("*").interrupt(), S)
            z[0] = r[0] - z[0], z[1] = i[0] - z[1];
          else if (_) {
            var D = +/w$/.test(_), q = +/^n/.test(_);
            R = [r[1 - D] - z[0], i[1 - q] - z[1]], z[0] = r[D], z[1] = i[q];
          } else c.event.altKey && (x = z.slice());
          b.style("pointer-events", "none").selectAll(".resize").style("display", null), c.select("body").style("cursor", g.style("cursor")), v({
            type: "brushstart"
          }), P();
          function A() {
            c.event.keyCode == 32 && (S || (x = null, z[0] -= r[1], z[1] -= i[1], S = 2), Qt());
          }
          function T() {
            c.event.keyCode == 32 && S == 2 && (z[0] += r[1], z[1] += i[1], S = 0, Qt());
          }
          function P() {
            var Y = c.mouse(p), rt = !1;
            R && (Y[0] += R[0], Y[1] += R[1]), S || (c.event.altKey ? (x || (x = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), z[0] = r[+(Y[0] < x[0])], z[1] = i[+(Y[1] < x[1])]) : x = null), y && N(Y, e, 0) && (d(b), rt = !0), C && N(Y, n, 1) && (m(b), rt = !0), rt && (h(b), v({
              type: "brush",
              mode: S ? "move" : "resize"
            }));
          }
          function N(Y, rt, ft) {
            var kt = Fr(rt), At = kt[0], Gt = kt[1], Wt = z[ft], Yt = ft ? i : r, Kt = Yt[1] - Yt[0], Ht, te;
            if (S && (At -= Wt, Gt -= Kt + Wt), Ht = (ft ? s : a) ? Math.max(At, Math.min(Gt, Y[ft])) : Y[ft], S ? te = (Ht += Wt) + Kt : (x && (Wt = Math.max(At, Math.min(Gt, 2 * x[ft] - Ht))), Wt < Ht ? (te = Ht, Ht = Wt) : te = Wt), Yt[0] != Ht || Yt[1] != te)
              return ft ? u = null : o = null, Yt[0] = Ht, Yt[1] = te, !0;
          }
          function L() {
            P(), b.style("pointer-events", "all").selectAll(".resize").style("display", f.empty() ? "none" : null), c.select("body").style("cursor", null), I.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), k(), v({
              type: "brushend"
            });
          }
        }
        return f.x = function(p) {
          return arguments.length ? (e = p, l = po[!e << 1 | !n], f) : e;
        }, f.y = function(p) {
          return arguments.length ? (n = p, l = po[!e << 1 | !n], f) : n;
        }, f.clamp = function(p) {
          return arguments.length ? (e && n ? (a = !!p[0], s = !!p[1]) : e ? a = !!p : n && (s = !!p), f) : e && n ? [a, s] : e ? a : n ? s : null;
        }, f.extent = function(p) {
          var g, v, b, _, y;
          return arguments.length ? (e && (g = p[0], v = p[1], n && (g = g[0], v = v[0]), o = [g, v], e.invert && (g = e(g), v = e(v)), v < g && (y = g, g = v, v = y), (g != r[0] || v != r[1]) && (r = [g, v])), n && (b = p[0], _ = p[1], e && (b = b[1], _ = _[1]), u = [b, _], n.invert && (b = n(b), _ = n(_)), _ < b && (y = b, b = _, _ = y), (b != i[0] || _ != i[1]) && (i = [b, _])), f) : (e && (o ? (g = o[0], v = o[1]) : (g = r[0], v = r[1], e.invert && (g = e.invert(g), v = e.invert(v)), v < g && (y = g, g = v, v = y))), n && (u ? (b = u[0], _ = u[1]) : (b = i[0], _ = i[1], n.invert && (b = n.invert(b), _ = n.invert(_)), _ < b && (y = b, b = _, _ = y))), e && n ? [[g, b], [v, _]] : e ? [g, v] : n && [b, _]);
        }, f.clear = function() {
          return f.empty() || (r = [0, 0], i = [0, 0], o = u = null), f;
        }, f.empty = function() {
          return !!e && r[0] == r[1] || !!n && i[0] == i[1];
        }, c.rebind(f, t, "on");
      };
      var sf = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, po = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], go = V.format = aa.timeFormat, Qu = go.utc, Ju = Qu("%Y-%m-%dT%H:%M:%S.%LZ");
      go.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? mo : Ju;
      function mo(t) {
        return t.toISOString();
      }
      mo.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, mo.toString = Ju.toString, V.second = Je(function(t) {
        return new Ut(Math.floor(t / 1e3) * 1e3);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), V.seconds = V.second.range, V.seconds.utc = V.second.utc.range, V.minute = Je(function(t) {
        return new Ut(Math.floor(t / 6e4) * 6e4);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), V.minutes = V.minute.range, V.minutes.utc = V.minute.utc.range, V.hour = Je(function(t) {
        var e = t.getTimezoneOffset() / 60;
        return new Ut((Math.floor(t / 36e5 - e) + e) * 36e5);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 36e5);
      }, function(t) {
        return t.getHours();
      }), V.hours = V.hour.range, V.hours.utc = V.hour.utc.range, V.month = Je(function(t) {
        return t = V.day(t), t.setDate(1), t;
      }, function(t, e) {
        t.setMonth(t.getMonth() + e);
      }, function(t) {
        return t.getMonth();
      }), V.months = V.month.range, V.months.utc = V.month.utc.range;
      function vo(t, e, n) {
        function r(o) {
          return t(o);
        }
        r.invert = function(o) {
          return sn(t.invert(o));
        }, r.domain = function(o) {
          return arguments.length ? (t.domain(o), r) : t.domain().map(sn);
        };
        function i(o, u) {
          var a = o[1] - o[0], s = a / u, l = c.bisect(Zr, s);
          return l == Zr.length ? [e.year, An(o.map(function(f) {
            return f / 31536e6;
          }), u)[2]] : l ? e[s / Zr[l - 1] < Zr[l] / s ? l - 1 : l] : [cf, An(o, u)[2]];
        }
        return r.nice = function(o, u) {
          var a = r.domain(), s = En(a), l = o == null ? i(s, 10) : typeof o == "number" && i(s, o);
          l && (o = l[0], u = l[1]);
          function f(h) {
            return !isNaN(h) && !o.range(h, sn(+h + 1), u).length;
          }
          return r.domain(Ir(a, u > 1 ? {
            floor: function(h) {
              for (; f(h = o.floor(h)); ) h = sn(h - 1);
              return h;
            },
            ceil: function(h) {
              for (; f(h = o.ceil(h)); ) h = sn(+h + 1);
              return h;
            }
          } : o));
        }, r.ticks = function(o, u) {
          var a = En(r.domain()), s = o == null ? i(a, 10) : typeof o == "number" ? i(a, o) : !o.range && [{
            range: o
          }, u];
          return s && (o = s[0], u = s[1]), o.range(a[0], sn(+a[1] + 1), u < 1 ? 1 : u);
        }, r.tickFormat = function() {
          return n;
        }, r.copy = function() {
          return vo(t.copy(), e, n);
        }, no(r, t);
      }
      function sn(t) {
        return new Date(t);
      }
      var Zr = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], _o = [[V.second, 1], [V.second, 5], [V.second, 15], [V.second, 30], [V.minute, 1], [V.minute, 5], [V.minute, 15], [V.minute, 30], [V.hour, 1], [V.hour, 3], [V.hour, 6], [V.hour, 12], [V.day, 1], [V.day, 2], [V.week, 1], [V.month, 1], [V.month, 3], [V.year, 1]], lf = go.multi([[".%L", function(t) {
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
      }], ["%Y", In]]), cf = {
        range: function(t, e, n) {
          return c.range(Math.ceil(t / n) * n, +e, n).map(sn);
        },
        floor: Rt,
        ceil: Rt
      };
      _o.year = V.year, V.scale = function() {
        return vo(c.scale.linear(), _o, lf);
      };
      var Ku = _o.map(function(t) {
        return [t[0].utc, t[1]];
      }), ff = Qu.multi([[".%L", function(t) {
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
      Ku.year = V.year.utc, V.scale.utc = function() {
        return vo(c.scale.linear(), Ku, ff);
      }, c.text = ki(function(t) {
        return t.responseText;
      }), c.json = function(t, e) {
        return ur(t, "application/json", hf, e);
      };
      function hf(t) {
        return JSON.parse(t.responseText);
      }
      c.html = function(t, e) {
        return ur(t, "text/html", df, e);
      };
      function df(t) {
        var e = U.createRange();
        return e.selectNode(U.body), e.createContextualFragment(t.responseText);
      }
      c.xml = ki(function(t) {
        return t.responseXML;
      }), M.exports ? M.exports = c : this.d3 = c;
    }).call(globalThis);
  })(yo)), yo.exports;
}
var Sf = kf();
const Bt = /* @__PURE__ */ xf(Sf);
let Eo = { timebuckets: [], formatNumber: (M) => M };
function bo({ timebuckets: M = [], formatNumber: c = null } = {}) {
  Eo = {
    timebuckets: M,
    formatNumber: typeof c == "function" ? c : (E) => E
  };
}
function us() {
  return typeof window < "u" ? window.jQuery : null;
}
const Te = {
  header(M, c) {
    const E = us();
    if (!E) return;
    const F = E("#grid_graph");
    F.html("");
    const U = c.range(), it = c.rangeBand(), pt = Bt.select(F.get(0)).append("svg");
    pt.attr("height", "15px"), pt.attr("width", Math.max(F.width(), 0));
    const J = Eo.timebuckets;
    let K = 0;
    for (const X in J) {
      const W = M + U[X] + it / 2;
      if (K <= W) {
        const nt = pt.append("text").attr("class", J[X].history ? "svgheaderhistory" : "svgheadertext").attr("x", W).attr("y", "12").attr("data-bucket", X).text(J[X].name).on("mouseenter", function() {
          const H = parseInt(E(this).attr("data-bucket")), ht = "&nbsp;" + J[H].startdate + " - " + J[H].enddate + "&nbsp;";
          Te.showTooltip(ht.replaceAll(" 00:00:00", ""));
        }).on("mouseleave", Te.hideTooltip).on("mousemove", Te.moveTooltip);
        K = W + nt.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(M) {
    let c = Bt.select("#tooltip");
    c.empty() && (c = Bt.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), c.html("" + M).style("display", "block"), Te.moveTooltip();
  },
  hideTooltip() {
    Bt.select("#tooltip").style("display", "none"), Bt.event && Bt.event.stopPropagation();
  },
  moveTooltip() {
    const M = us();
    if (!M) return;
    let c = Bt.event.pageX + 5, E = Bt.event.pageY - 28;
    const F = M(window).width() - M("#tooltip").width() - 20, U = M(window).height() - M("#tooltip").height() - 20;
    c > F && (c = F, E = Bt.event.pageY + 5), E > U && (E = Bt.event.pageY - M("#tooltip").height() - 25), Bt.select("#tooltip").style({ left: c + "px", top: E + "px" }), Bt.event && Bt.event.stopPropagation();
  },
  miniAxis(M) {
    const c = this.scale().range(), E = this.scale().domain();
    M.append("path").attr("class", "domain").attr("d", "M-10 0 H0 V" + (c[0] - 2) + " H-10"), M.append("text").attr("x", -2).attr("y", 13).attr("text-anchor", "end").text(Cf(Math.round(E[1]))), M.append("text").attr("x", -2).attr("y", c[0] - 5).attr("text-anchor", "end").text(Math.round(E[0], 0));
  }
};
function Cf(M) {
  return Eo.formatNumber(M);
}
function hs(M, c) {
  return M(c);
}
function Ao(M, c, E = null, F = null) {
  return !M || !c ? !1 : typeof M.mount == "function" ? (M.mount(c, E, F), !0) : E && typeof M.update == "function" ? (M.update(E), !0) : !1;
}
function ds(M, c) {
  return !M || typeof M.update != "function" ? !1 : (M.update(c), !0);
}
function No(M, c = null) {
  return !M || typeof M.destroy != "function" ? !1 : (M.destroy(c), !0);
}
function Ef({
  factory: M,
  rendererOptions: c = {},
  data: E = null,
  mountArgs: F = null,
  el: U = null,
  autoResize: it = !0,
  enabled: pt = !0,
  prepare: J = null,
  onMount: K = null,
  onUpdate: X = null
} = {}) {
  const W = U || ti(null), nt = ti(null), H = ti(null);
  let ht = null, dt = null, $t = !1;
  const vt = () => Jr(E), yt = () => Jr(F), B = () => ({ el: W.value, renderer: nt.value });
  function Dt(jt, Vt) {
    return console.error(jt, Vt), H.value = Vt, !1;
  }
  function It() {
    try {
      return hs(M, { ...Jr(c), d3: Bt, graph: Te });
    } catch (jt) {
      return Dt("Failed to create D3 renderer", jt), null;
    }
  }
  function xt(jt) {
    if (!W.value || !nt.value && (nt.value = It(), !nt.value))
      return !1;
    H.value = null;
    try {
      Ao(nt.value, W.value, vt(), jt ?? yt());
    } catch (Vt) {
      return Dt("Failed to mount D3 chart", Vt);
    }
    if (!$t && ($t = !0, typeof J == "function"))
      try {
        J(nt.value, W.value);
      } catch (Vt) {
        Dt("Failed to prepare D3 chart", Vt);
      }
    return typeof K == "function" && K(B()), !0;
  }
  function xe(jt) {
    if (!nt.value) return !1;
    try {
      if (!ds(nt.value, jt ?? vt())) return !1;
    } catch (Vt) {
      return Dt("Failed to update D3 chart", Vt);
    }
    return typeof X == "function" && X(B()), !0;
  }
  function ge() {
    try {
      No(nt.value, W.value);
    } catch {
    }
    nt.value = null, $t = !1;
  }
  function ue() {
    return ge(), xt();
  }
  function me() {
    !it || typeof ResizeObserver > "u" || !W.value || (ht = new ResizeObserver(() => {
      clearTimeout(dt), dt = setTimeout(() => xe(), 150);
    }), ht.observe(W.value));
  }
  return xo(async () => {
    await Jn(), pt && xt(), me();
  }), Kn(
    () => Jr(E),
    (jt) => {
      nt.value && xe(jt);
    }
  ), oi(() => {
    clearTimeout(dt), ht && (ht.disconnect(), ht = null), ge();
  }), { el: W, renderer: nt, error: H, mount: xt, update: xe, remount: ue };
}
function Hh() {
  const M = Rn(), c = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new WeakSet();
  let F = !0;
  function U(H) {
    H && new Function("d3", "graph", H)(Bt, Te);
  }
  function it(H) {
    const ht = Kr(H), dt = c.get(ht);
    dt && (clearInterval(dt), c.delete(ht));
  }
  function pt(H) {
    E.add(Kr(H)), it(H);
  }
  function J() {
    for (const [H, ht] of c)
      E.add(H), clearInterval(ht);
    c.clear();
  }
  function K(H) {
    const ht = `/widget/${H.name}/${H.args || ""}`, dt = `return async function refreshWidget() {
` + (H.javascript_before_repeat || "") + `
  const __widgetData = await apiGet(` + JSON.stringify(ht) + `, store);
  if (!isAlive()) return;
  widget.html = __widgetData;
  await nextTick();
  if (!isAlive()) return;
` + (H.javascript_after_repeat || "") + `
};
`;
    return new Function(
      "d3",
      "graph",
      "apiGet",
      "store",
      "nextTick",
      "isAlive",
      "widget",
      dt
    )(Bt, Te, es, M, Jn, () => F, H);
  }
  function X(H) {
    const ht = Kr(H);
    if (E.has(ht)) return;
    const dt = Number(H.repeat_interval), $t = Number.isFinite(dt) && dt > 0 ? Math.max(1e3, dt) : 5e3;
    let vt;
    try {
      vt = K(H);
    } catch (B) {
      console.error(`widget ${H.name} repeat script failed to compile`, B);
      return;
    }
    const yt = setInterval(() => {
      F && vt().catch(() => {
      });
    }, $t);
    c.set(ht, yt);
  }
  async function W(H) {
    if (!F) return;
    const ht = Kr(H);
    if (E.delete(ht), it(H), H.asynchronous)
      try {
        H.html = await es(`/widget/${H.name}/${H.args || ""}`, M);
      } catch {
        H.html = bt(at("failed"));
      }
    if (F && (await Jn(), !!F)) {
      try {
        U(H.javascript);
      } catch (dt) {
        console.error(`widget ${H.name} script failed`, dt);
      }
      H.asynchronous && H.repeat && X(H);
    }
  }
  async function nt(H) {
    await Promise.all(H.map((ht) => W(ht)));
  }
  return oi(() => {
    F = !1, J();
  }), { runScript: U, loadWidget: W, loadWidgets: nt, stopWidget: pt, stopAll: J };
}
let Qn = null, Mo = !1;
function zo() {
  if (Mo) return null;
  if (Qn !== null) return Qn;
  if (typeof document > "u") return null;
  const M = document.getElementById("frepple-report-bootstrap");
  if (!M)
    return null;
  try {
    const c = M.textContent || M.innerText || "";
    return c ? (Qn = JSON.parse(c), Qn) : null;
  } catch {
    return null;
  }
}
function Af() {
  if (Mo || typeof document > "u") return;
  const M = document.getElementById("frepple-report-bootstrap");
  if (M)
    try {
      M.remove();
    } catch {
    }
  Mo = !0, Qn = null;
}
function Nf(M, c) {
  const E = pe(null), F = pe(!1), U = pe(null), it = pe(null);
  let pt = 0;
  function J(X) {
    return (M.prefix || "") + (X || "");
  }
  async function K() {
    const X = c.value, W = J(X), nt = ++pt;
    if (!X || X === "/") {
      it.value = X || "/";
      return;
    }
    F.value = !0, U.value = null, it.value = null, E.value = null;
    const H = zo();
    if (H && H.meta) {
      E.value = H.meta;
      try {
        M.setReportMeta(W, H.meta);
      } catch {
      }
      F.value = !1;
      return;
    }
    try {
      const dt = M.getReportMeta ? M.getReportMeta(W) : (M.reportMeta || {})[W];
      if (dt) {
        E.value = dt, F.value = !1;
        return;
      }
    } catch {
    }
    const ht = X.includes("?") ? "&" : "?";
    try {
      const dt = await He(X + ht + "format=meta", {}, M);
      if (nt !== pt) return;
      if (typeof dt == "string") {
        it.value = X;
        return;
      }
      E.value = dt;
      try {
        M.setReportMeta(W, dt);
      } catch {
      }
    } catch (dt) {
      if (nt !== pt) return;
      dt && dt.status === 404 ? it.value = X : U.value = dt;
    } finally {
      nt === pt && (F.value = !1);
    }
  }
  return Kn(c, K, { immediate: !0 }), { meta: E, loading: F, error: U, htmlFallback: it, reload: K };
}
async function zf(M, c) {
  if (!c) return {};
  if (M && M.preferences && M.preferences[c])
    return M.preferences[c];
  try {
    const E = zo();
    if (E && E.preferences && E.preferences[c])
      return E.preferences[c];
  } catch {
  }
  try {
    const E = await He(
      "/settings/?reportkey=" + encodeURIComponent(c),
      {},
      M
    );
    return E && typeof E == "object" ? E : {};
  } catch {
    return {};
  }
}
function ps(M) {
  const c = vf(), E = Rn(), F = Tt(() => c.fullPath), {
    meta: U,
    loading: it,
    error: pt,
    htmlFallback: J,
    reload: K
  } = Nf(E, F), X = ti(null), W = pe(!1);
  async function nt() {
    const vt = c.meta.reportKey;
    if (!vt) {
      X.value = null;
      return;
    }
    const yt = zo();
    if (yt && Object.prototype.hasOwnProperty.call(yt, "preferences")) {
      X.value = yt.preferences || {}, W.value = !1;
      try {
        Af();
      } catch {
      }
      return;
    }
    W.value = !0;
    try {
      X.value = await zf(E, vt);
    } finally {
      W.value = !1;
    }
  }
  Kn(F, nt, { immediate: !0 });
  const H = Tt(() => E.prefix + c.path), ht = Tt(() => c.fullPath.slice(c.path.length)), dt = Tt(() => {
    const vt = U.value;
    if (!vt || W.value) return null;
    const yt = X.value || {};
    return { ...vt, preferences: yt, favorites: yt.favorites || {} };
  }), $t = Tt(
    () => !!J.value || !!dt.value && !M.includes(dt.value.report_type)
  );
  return Kn(
    () => U.value,
    (vt) => {
      vt && vt.title && E.pushCrumb(vt.title, c.fullPath);
    }
  ), { meta: dt, loading: it, error: pt, isNotFound: $t, reload: K, origin: H, search: ht, route: c };
}
const Tf = Symbol("frepple.pivotRenderer"), Rf = Symbol("frepple.formatterCreator"), Lf = Symbol("frepple.treeCreator");
function Gh(M) {
  return ni(M, null) ?? null;
}
function Yh(M) {
  if (M)
    try {
      if (typeof M.matches == "function" && M.matches("#graph,[data-d3-single]"))
        return M;
      if (typeof M.querySelector == "function") {
        const c = M.querySelector("#graph,[data-d3-single]");
        if (c) return c;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function To() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Vh(M, c, E) {
  const F = To();
  let U = 0, it = 0;
  if (M && (U = M.clientWidth || 0, it = M.clientHeight || 0), (!U || !it) && F)
    try {
      !U && c && (U = F(c).width() || 0), !it && E && (it = F(E).height() || 0);
    } catch {
    }
  return { width: U, height: it };
}
function Xh(M, c) {
  if (M && typeof M.querySelector == "function") {
    const F = M.querySelector(c);
    if (F && F.clientWidth) return F.clientWidth;
    if (M.clientWidth) return M.clientWidth;
  }
  const E = To();
  if (E)
    try {
      const F = E(c).width();
      if (F) return F;
    } catch {
    }
  return 0;
}
function Wh({ hostEl: M, singleEl: c, single: E }) {
  if (E) return c ? [c] : [];
  const F = To(), U = M || (typeof document < "u" ? document : null);
  if (F && U)
    try {
      if (U === document) return F("#grid").find(".graph").toArray();
      const it = F(U).find(".graph").toArray();
      if (it.length) return it;
    } catch {
    }
  return U && typeof U.querySelectorAll == "function" ? Array.from(U.querySelectorAll(".graph")) : [];
}
function Zh(M) {
  const c = M || (typeof document < "u" ? document : null);
  if (!(!c || typeof c.querySelectorAll != "function"))
    try {
      c.querySelectorAll("svg").forEach((E) => E.remove());
    } catch {
    }
}
function ii(M) {
  const c = M && M.preferences || {}, E = c.favorites || M && M.favorites || {};
  return c.favorites = E, window.preferences = c, window.favorites = c.favorites, { preferences: c, favorites: c.favorites };
}
function Qh(M, c, E = {}, F = 8e3) {
  return new Promise((U, it) => {
    const pt = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let J = null;
    function K(X) {
      const W = X && X.detail ? X.detail : {};
      W.requestId === pt && (J && clearTimeout(J), document.removeEventListener(c, K), W.ok ? U(W) : it(new Error(W.error || `widget ${M} failed`)));
    }
    document.addEventListener(c, K), J = setTimeout(() => {
      document.removeEventListener(c, K), it(new Error(`widget ${M} timed out`));
    }, F), document.dispatchEvent(new CustomEvent(M, { detail: { ...E, requestId: pt } }));
  });
}
const Pf = { class: "row mt-3" }, Df = { class: "col" }, qf = { style: { position: "relative" } }, $f = { class: "col-auto d-flex ms-auto" }, Ff = { key: 0 }, If = ["data-pk", "data-model"], Of = { key: 1 }, Bf = ["href"], jf = {
  key: 0,
  class: "row"
}, Uf = {
  id: "tabs",
  class: "col-auto form-inline ms-auto mb-1"
}, Hf = { class: "nav nav-tabs" }, Gf = ["href", "target", "onClick"], gs = {
  __name: "DetailHeader",
  props: {
    meta: { type: Object, required: !0 }
  },
  setup(M) {
    const c = M, E = fs(), F = Rn(), U = Tt(() => {
      const vt = bt(c.meta.title || ""), yt = bt(c.meta.post_title || "");
      return vt && yt ? `${vt}: ${yt}` : yt || vt || "";
    }), it = Tt(() => c.meta.help_url), pt = Tt(() => c.meta.tabs || []), J = Tt(() => Array.isArray(c.meta.args) && c.meta.args.length > 0), K = Tt(
      () => c.meta.model ? `${c.meta.model.app_label}.${c.meta.model.model_name}` : ""
    ), X = Tt(() => c.meta.object_id || ""), W = Tt(() => J.value && !!X.value && !!K.value), nt = Tt(() => c.meta.following === !0), H = /* @__PURE__ */ new Set(["edit", "messages"]);
    function ht(vt) {
      return !(!vt || H.has(vt.name));
    }
    function dt(vt) {
      if (!vt) return null;
      try {
        const yt = F.prefix || "";
        let B = vt;
        const Dt = B.indexOf("?"), It = Dt >= 0 ? B.slice(Dt) : "";
        B = Dt >= 0 ? B.slice(0, Dt) : B, yt && B.startsWith(yt) && (B = B.slice(yt.length) || "/"), B.startsWith("/") || (B = "/" + B);
        const xt = E.resolve(B);
        return !xt || !xt.matched || !xt.matched.length || xt.name === "not-found" ? null : B + It;
      } catch {
        return null;
      }
    }
    function $t(vt, yt) {
      if (!ht(yt)) return;
      const B = dt(yt.url);
      B && (vt.preventDefault(), E.push(B));
    }
    return (vt, yt) => {
      const B = ko("tooltip");
      return Q(), et(ze, null, [
        Z("div", Pf, [
          Z("div", Df, [
            Z("h1", qf, [
              Re(ee(U.value), 1),
              Z("small", null, [
                Zt(vt.$slots, "filter"),
                yt[0] || (yt[0] = Re("   ", -1)),
                yt[1] || (yt[1] = Z("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          Z("div", $f, [
            W.value ? (Q(), et("h1", Ff, [
              Nt((Q(), et("button", {
                class: "btn btn-sm btn-primary text-capitalize",
                "data-pk": X.value,
                "data-model": K.value,
                onclick: "window.follow && window.follow.get(event, this)",
                "data-bs-placement": "left"
              }, [
                Re(ee(nt.value ? $(bt)($(at)("Following")) : $(bt)($(at)("Follow"))), 1)
              ], 8, If)), [
                [B, $(bt)($(at)("Get a notification in your inbox when there is activity"))]
              ])
            ])) : qt("", !0),
            it.value ? (Q(), et("h1", Of, [
              Nt((Q(), et("a", {
                class: "ms-1",
                href: "/static/doc/" + it.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...yt[2] || (yt[2] = [
                Z("span", { class: "fa fa-question" }, null, -1)
              ])], 8, Bf)), [
                [B, $(bt)($(at)("help"))]
              ])
            ])) : qt("", !0)
          ])
        ]),
        pt.value.length ? (Q(), et("div", jf, [
          Z("div", Uf, [
            Z("ul", Hf, [
              (Q(!0), et(ze, null, ss(pt.value, (Dt) => (Q(), et("li", {
                key: Dt.name,
                class: "nav-item"
              }, [
                Z("a", {
                  class: wo(["nav-link text-reset", { active: Dt.active }]),
                  href: Dt.url,
                  target: ht(Dt) ? void 0 : "_self",
                  onClick: (It) => $t(It, Dt)
                }, ee(Dt.label), 11, Gf)
              ]))), 128))
            ])
          ])
        ])) : qt("", !0)
      ], 64);
    };
  }
}, Yf = {
  key: 0,
  id: "filterform"
}, Vf = { class: "input-group d-inline-flex w-auto" }, Xf = ["placeholder"], Wf = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, Zf = ["innerHTML"], Qf = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Jf = { class: "row" }, Kf = {
  id: "save_undo",
  class: "col-auto"
}, th = { class: "d-inline-block" }, eh = ["innerHTML"], nh = { class: "d-inline-block" }, rh = ["innerHTML"], ih = ["value"], oh = ["name"], ah = { class: "dropdown d-inline" }, uh = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, sh = {
  class: "dropdown-menu",
  id: "actionsul"
}, lh = ["name", "onClick"], ch = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, fh = { class: "d-inline-block" }, hh = { class: "d-inline-block" }, dh = { class: "d-inline-block" }, ph = { style: { "text-align": "center" } }, gh = {
  __name: "FreppleGrid",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    // Optional callback invoked after a successful grid save (frepple.js
    // upload.save accepts an ok_callback).
    saveCallback: { type: Function, default: null }
  },
  emits: ["row-selected", "grid-ready", "grid-data"],
  setup(M, { emit: c }) {
    const E = M, F = c, U = Rn(), it = ni(Lf, null), pt = ni(Rf, null), J = pe(null), K = Tt(() => E.meta.report || {}), X = Tt(() => E.meta.preferences || {}), W = Tt(() => K.value.variableheight !== !1), nt = Tt(
      () => !!K.value.height && (!W.value || !X.value.details || X.value.details === "bottom")
    ), H = Tt(() => E.meta.permissions || {}), ht = Tt(() => E.meta.actions || []), dt = Tt(() => {
      const G = E.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(G).sort().map(
        (mt) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${mt}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${bt(at("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let $t = null, vt = null;
    const yt = pe(!1);
    let B = 0, Dt = 0, It = null;
    const xt = pe(null), xe = Tt(() => !!(xt.value && xt.value.zoom));
    function ge() {
      const G = E.search && E.search.length > 0;
      return E.origin + (G ? E.search + "&format=json" : "?format=json");
    }
    function ue() {
      const G = E.meta.colmodel || "";
      return G.trim() ? new Function("return [" + G + "];")() : [];
    }
    function me() {
      var G;
      window.reportkey = E.meta.reportkey, bo({
        timebuckets: E.meta.timebuckets || [],
        formatNumber: (G = window.grid) == null ? void 0 : G.formatNumber
      }), ii(E.meta), window.initialfilter = E.meta.filters || void 0, window.default_sort = E.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const j of ht.value)
        try {
          window.actions[j.name] = new Function(j.function);
        } catch (mt) {
          console.error("Invalid action function for", j.name, mt);
        }
      if (E.meta.report_startdate && E.meta.report_enddate) {
        const j = (mt) => new Date(String(mt).replace(" ", "T"));
        window.horizonstart = j(E.meta.report_startdate), window.horizonend = j(E.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (K.value.isTreeView && typeof it == "function" && (xt.value = it({
        prefix: U.prefix,
        t: at,
        d3: Bt,
        graph: Te
      }), xt.value && xt.value.globals && Object.assign(window, xt.value.globals)), typeof pt == "function") {
        const j = pt({
          prefix: U.prefix,
          t: at
        });
        j && j.globals && Object.assign(window, j.globals);
      }
    }
    function jt() {
      const G = window.jQuery, j = K.value.editable && H.value.haschangeperm, mt = K.value.editable && K.value.multiselect && !E.meta.is_popup && H.value.hasaddperm, Mt = {
        url: ge(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(gt) {
          try {
            gt && U.menuVersion != null && gt.setRequestHeader("X-Menu-Version", String(U.menuVersion));
          } catch {
          }
        },
        colModel: ue(),
        rowNum: E.meta.pagesize,
        rowList: [
          `${E.meta.pagesize}:${E.meta.pagesize}`,
          `${5 * E.meta.pagesize}:${5 * E.meta.pagesize}`,
          `${10 * E.meta.pagesize}:${10 * E.meta.pagesize}`,
          `9999999:${at("All")}`
        ],
        autoencode: !0,
        pager: K.value.isTreeView ? null : "#gridpager",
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
        sortorder: E.meta.sord,
        sortname: E.meta.sidx,
        page: E.meta.page,
        hidegrid: !1,
        resizeStop: () => {
          K.value.isTreeView && window.gantt && window.gantt.redraw && window.gantt.redraw(), window.grid.saveColumnConfiguration();
        },
        scrollRows: !0,
        onSortCol: () => window.grid.saveColumnConfiguration(),
        onPaging: (gt) => window.grid.saveColumnConfiguration(gt),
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
            for (const _t of window.gridTooltipList)
              _t && typeof _t.dispose == "function" && _t.dispose();
          window.gridTooltipList = [];
          for (const _t of document.querySelectorAll("#grid td"))
            !_t.hasAttribute("data-bs-toggle") && _t.scrollWidth > _t.clientWidth && (_t.setAttribute("data-bs-toggle", "tooltip"), _t.setAttribute("data-bs-title", _t.textContent), _t.setAttribute("data-bs-placement", "left"));
          const gt = document.querySelectorAll('#grid [data-bs-toggle="tooltip"]');
          window.gridTooltipList = [...gt].map(
            (_t) => new window.bootstrap.Tooltip(_t, {
              container: "body",
              trigger: "hover",
              delay: _t.hasAttribute("data-bs-delay") ? JSON.parse(_t.getAttribute("data-bs-delay")) : {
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
          gt.status === 200 ? (G("#curerror").html(at("Warning: no data found")), G("#grid").clearGridData()) : G("#curerror").html(at("Error") + ":&nbsp;" + gt.status + "&nbsp;" + gt.statusText);
        },
        loadComplete: function(gt) {
          try {
            gt && gt.meta && U.setReportMeta(E.origin + E.search, gt.meta);
          } catch {
          }
          try {
            gt && gt.preferences && (U.preferences = { ...U.preferences || {}, [E.meta.reportkey]: gt.preferences }, ii({ preferences: gt.preferences, favorites: gt.preferences.favorites || {} }));
          } catch {
          }
          try {
            U.syncMenu && U.syncMenu(gt);
          } catch {
          }
          E.meta.message_when_empty && (G("#grid_empty_message").remove(), gt.records === 0 && G(this).getGridParam("postData").filters === void 0 && G(this).parent().append(
            `<div id="grid_empty_message" style="text-align:center; margin-top:5em">${E.meta.message_when_empty}</div>`
          )), G("#curerror").html(""), xt.value && ds(xt.value, gt), window.upload.restoreSelection(), F("grid-data", gt || null);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (gt) => {
              const _t = gt.item[gt.cmName];
              return _t == null || _t === "";
            }
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (gt) => {
              const _t = gt.item[gt.cmName];
              return _t == null || _t === "";
            }
          },
          isnull: {
            operand: "is null",
            text: "is null",
            filter: (gt) => {
              const _t = gt.item[gt.cmName];
              return _t == null || _t === "";
            }
          }
        },
        height: K.value.height && (!W.value || !X.value.details || X.value.details === "bottom") ? X.value.height ? Math.max(150, X.value.height) : K.value.height : Math.max(150, G(window).height() - G("#grid").offset().top - (K.value.heightmargin || 85))
      };
      E.meta.is_popup ? Mt.onSelectRow = window.grid.setSelectedRow : j ? (Mt.cellEdit = !0, Mt.cellsubmit = "clientArray", Mt.editurl = E.origin, Mt.afterEditCell = window.grid.afterEditCell, Mt.beforeSaveCell = window.upload.select) : (Mt.onSelectRow = null, Mt.singleSelectClickMode = "toggle", Mt.multiselect = !1), mt && (Mt.multiselect = !0, Mt.multiboxonly = !1, Mt.noCellSelection = !0, Mt.onSelectRow = function() {
        const gt = G(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(gt.length), F("row-selected", gt);
      }, Mt.onSelectAll = function(gt, _t) {
        F("row-selected", _t ? gt || [] : []);
      }, Mt.formatCell = function(gt, _t, Xe, gn, We) {
        return window.editrow = gn, window.editcol = We, Xe;
      }, Mt.beforeSelectRow = Vt), E.meta.filters && (Mt.postData = { filters: JSON.stringify(E.meta.filters) }), K.value.isTreeView && Object.assign(Mt, {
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
      }), G("#grid").jqGrid(Mt), K.value.frozenColumns > 0 && G("#grid").jqGrid("setFrozenColumns"), K.value.multiselect && !E.meta.is_popup && G("#cb_grid.cbox").click(window.grid.markAllRows), j && G("th").bindFirst("click", window.upload.validateSort);
      const Pe = G("#curfilter");
      window.grid.getFilterGroup(G("#grid"), window.initialfilter, !0, Pe);
    }
    function Vt(G, j) {
      const mt = window.jQuery(this), Mt = this.rows, Pe = mt.jqGrid("getGridParam", "selrow");
      if (!j.shiftKey && !j.ctrlKey && !j.target.matches('[type="checkbox"]') && mt.jqGrid("resetSelection"), !j.shiftKey || !Pe) return !0;
      const gt = Mt.namedItem(Pe), _t = Mt.namedItem(G), Xe = mt.jqGrid("getGridParam", "selarrrow"), gn = gt.rowIndex, We = _t.rowIndex;
      for (let _e = Math.min(gn, We); _e <= Math.max(gn, We); _e++)
        _e !== _t.rowIndex ? window.jQuery.inArray(Mt[_e].id, Xe) < 0 && mt.jqGrid("setSelection", Mt[_e].id, !1) : window.jQuery.inArray(Mt[_e].id, Xe) >= 0 && mt.jqGrid("setSelection", Mt[_e].id, !1);
      return !0;
    }
    function fn() {
      window.upload.save(E.saveCallback || void 0);
    }
    function hn() {
      window.upload.undo();
    }
    function dn(G) {
      window.jQuery("#actions").val(G), window.jQuery("#actions1 span").text(G), window.grid.runAction(G);
    }
    function Le() {
      window.grid.showCopy();
    }
    function Rt() {
      window.grid.showUpdate(E.origin);
    }
    function tt() {
      window.grid.showDelete(E.origin);
    }
    function ot() {
      U.showTimeBuckets();
    }
    function St() {
      window.grid.showExport(!0, E.meta.scenario_permissions);
    }
    function ut() {
      window.grid.showCustomize(!1);
    }
    function st() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(0.5);
    }
    function Et() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function Qt() {
      window.import_show("", void 0, !0);
    }
    function Ge() {
      window.grid.resetFilter();
    }
    function Ye() {
      window.grid.showFilter();
    }
    function ai(G) {
      window.grid.showFieldList(G.target);
    }
    function pn(G) {
      window.grid.keyDownSearch(G);
    }
    function ve() {
      const G = E.meta.model;
      G && (window.location.href = `${U.prefix}/data/${G.app_label}/${G.model_name}/add/`);
    }
    function Ln() {
      const G = window.jQuery, j = document.getElementById("content-main");
      j && ($t = new ResizeObserver(() => {
        G("#grid").setGridWidth(G("#content-main").width());
      }), $t.observe(j), vt = () => {
        let mt = G(window).height() - G("#grid").offset().top - 63;
        mt < 150 && (mt = 150), G("#grid").setGridWidth(G("#content-main").width()), K.value.height || G("#grid").setGridHeight(mt);
      }, G(window).bind("resize", vt));
    }
    function Pn(G) {
      if (nt.value) {
        yt.value = !0, B = G.clientY, It = document.getElementById("content-main"), Dt = It ? It.getBoundingClientRect().height : 0;
        try {
          G.target.setPointerCapture(G.pointerId);
        } catch {
        }
      }
    }
    function Ve(G) {
      var Mt;
      if (!yt.value || !It) return;
      const j = Math.max(150, Dt + (G.clientY - B));
      It.style.height = j + "px";
      const mt = (Mt = window.jQuery) == null ? void 0 : Mt.call(window, "#grid");
      mt && typeof mt.setGridHeight == "function" && mt.setGridHeight(j - 52);
    }
    function wt() {
      var G, j;
      if (yt.value) {
        yt.value = !1, It = null;
        try {
          (j = (G = window.grid) == null ? void 0 : G.saveColumnConfiguration) == null || j.call(G);
        } catch {
        }
      }
    }
    function Dn() {
      if (!H.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable()) return;
      const G = window.jQuery;
      G("#content-main").on("dragover", function(j) {
        if (j.originalEvent.dataTransfer.types)
          for (const mt of j.originalEvent.dataTransfer.types)
            mt === "Files" && (G("#content-main").addClass("dropfile"), j.stopPropagation(), j.preventDefault());
      }).on("dragleave", function(j) {
        G("#content-main").removeClass("dropfile"), j.stopPropagation(), j.preventDefault();
      }).on("drop", function(j) {
        j.originalEvent.dataTransfer.files.length > 0 && (window.import_show("", void 0, !0, void 0, j.originalEvent.dataTransfer.files), j.preventDefault());
      });
    }
    return xo(async () => {
      if (await Jn(), me(), jt(), xt.value && xt.value.init && xt.value.init(), xt.value && J.value)
        try {
          Ao(xt.value, J.value);
        } catch {
        }
      Ln(), Dn(), window.addEventListener("pointermove", Ve), window.addEventListener("pointerup", wt), F("grid-ready");
    }), oi(() => {
      const G = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const j of window.gridTooltipList)
          j && typeof j.dispose == "function" && j.dispose();
        window.gridTooltipList = [];
      }
      try {
        No(xt.value, J.value);
      } catch {
      }
      xt.value = null, $t && ($t.disconnect(), $t = null), window.removeEventListener("pointermove", Ve), window.removeEventListener("pointerup", wt), vt && (G(window).unbind("resize", vt), vt = null);
      try {
        G("#grid").data("jqGrid") && G("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (G, j) => {
      const mt = ko("tooltip");
      return Q(), et("div", {
        ref_key: "rootEl",
        ref: J
      }, [
        ls(gs, { meta: M.meta }, {
          filter: Ue(() => [
            j[3] || (j[3] = Re(" ", -1)),
            K.value.filterable ? (Q(), et("span", Yf, [
              j[1] || (j[1] = Z("span", { id: "curfilter" }, null, -1)),
              j[2] || (j[2] = Re("   ", -1)),
              Z("div", Vf, [
                Z("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: $(at)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: ai,
                  onKeydown: pn
                }, null, 40, Xf),
                Nt((Q(), et("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: Ye
                }, [...j[0] || (j[0] = [
                  Z("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [mt, $(at)("Filter editor")]
                ]),
                Nt((Q(), et("span", Wf, [
                  Z("span", { innerHTML: dt.value }, null, 8, Zf)
                ])), [
                  [mt, $(bt)($(at)("Bookmark your favorite report configurations"))]
                ])
              ]),
              Nt((Q(), et("div", Qf, [
                Z("div", null, [
                  Z("i", {
                    id: "resetfilter",
                    onClick: Ge,
                    class: "fa fa-times fs-6"
                  })
                ])
              ])), [
                [mt, $(bt)($(at)("clear filters"))]
              ])
            ])) : qt("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        Z("div", Jf, [
          Z("div", Kf, [
            Zt(G.$slots, "save_undo_buttons", {}, () => [
              !K.value.is_popup && K.value.editable && H.value.haschangeperm ? (Q(), et(ze, { key: 0 }, [
                Nt((Q(), et("span", th, [
                  Z("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "save",
                    onClick: fn,
                    innerHTML: $(bt)($(at)("Save"))
                  }, null, 8, eh)
                ])), [
                  [mt, $(bt)($(at)("save changes"))]
                ]),
                Nt((Q(), et("span", nh, [
                  Z("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "undo",
                    onClick: hn,
                    innerHTML: $(bt)($(at)("Undo"))
                  }, null, 8, rh)
                ])), [
                  [mt, $(bt)($(at)("undo changes"))]
                ]),
                ht.value.length ? (Q(), et(ze, { key: 0 }, [
                  ht.value.length === 1 ? (Q(), et(ze, { key: 0 }, [
                    Z("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: ht.value[0].name
                    }, null, 8, ih),
                    Z("button", {
                      class: "btn btn-primary",
                      disabled: "",
                      id: "actions1",
                      name: ht.value[0].name
                    }, ee($(bt)(ht.value[0].label)), 9, oh)
                  ], 64)) : (Q(), et(ze, { key: 1 }, [
                    j[4] || (j[4] = Z("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: ""
                    }, null, -1)),
                    Z("div", ah, [
                      Z("button", uh, [
                        Z("span", null, ee($(bt)($(at)("select action"))), 1)
                      ]),
                      Z("ul", sh, [
                        (Q(!0), et(ze, null, ss(ht.value, (Mt) => (Q(), et("li", {
                          key: Mt.name
                        }, [
                          Z("a", {
                            class: "dropdown-item",
                            name: Mt.name,
                            onClick: So((Pe) => dn(Mt.name), ["prevent"])
                          }, ee($(bt)(Mt.label)), 9, lh)
                        ]))), 128))
                      ])
                    ])
                  ], 64))
                ], 64)) : qt("", !0)
              ], 64)) : qt("", !0)
            ])
          ]),
          Z("div", ch, [
            Zt(G.$slots, "toolicons", {}, () => [
              H.value.hasaddperm ? Nt((Q(), et("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                onClick: ve,
                "data-bs-placement": "top"
              }, [...j[5] || (j[5] = [
                Z("span", { class: "fa fa-plus" }, null, -1)
              ])])), [
                [mt, $(at)("Create new object")]
              ]) : qt("", !0),
              Nt((Q(), et("span", fh, [
                H.value.hasaddperm && !K.value.is_popup && K.value.canDuplicate ? (Q(), et("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  disabled: "",
                  id: "copy_selected",
                  onClick: Le,
                  "data-bs-placement": "top"
                }, [...j[6] || (j[6] = [
                  Z("span", { class: "fa fa-copy" }, null, -1)
                ])])) : qt("", !0)
              ])), [
                [mt, $(bt)($(at)("Copy selected objects"))]
              ]),
              Nt((Q(), et("span", hh, [
                H.value.haschangeperm && !K.value.is_popup ? (Q(), et("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "edit_selected",
                  disabled: "",
                  onClick: Rt,
                  "data-bs-placement": "top"
                }, [...j[7] || (j[7] = [
                  Z("span", { class: "fa fa-edit" }, null, -1)
                ])])) : qt("", !0)
              ])), [
                [mt, $(at)("Update objects")]
              ]),
              Nt((Q(), et("span", dh, [
                H.value.hasdeleteperm && !K.value.is_popup ? (Q(), et("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "delete_selected",
                  disabled: "",
                  "data-bs-placement": "top",
                  onClick: tt
                }, [...j[8] || (j[8] = [
                  Z("span", { class: "fa fa-minus" }, null, -1)
                ])])) : qt("", !0)
              ])), [
                [mt, $(bt)($(at)("Delete selected objects"))]
              ]),
              K.value.hasTimeBuckets ? Nt((Q(), et("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: ot,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...j[9] || (j[9] = [
                Z("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [mt, $(bt)($(at)("set time horizon"))]
              ]) : qt("", !0),
              H.value.hasaddperm ? Nt((Q(), et("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                id: "csvimport",
                "data-bs-placement": "top",
                onClick: Qt
              }, [...j[10] || (j[10] = [
                Z("span", { class: "fa fa-arrow-up" }, null, -1)
              ])])), [
                [mt, $(bt)($(at)("Import CSV or Excel file"))]
              ]) : qt("", !0),
              Nt((Q(), et("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: St,
                "data-bs-placement": "top"
              }, [...j[11] || (j[11] = [
                Z("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [mt, $(bt)($(at)("export as CSV or Excel file"))]
              ]),
              Nt((Q(), et("button", {
                id: "customize",
                class: "btn btn-sm btn-primary me-1",
                onClick: ut,
                "data-bs-placement": "top"
              }, [...j[12] || (j[12] = [
                Z("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [mt, $(bt)($(at)("customize"))]
              ]),
              xe.value ? (Q(), et(ze, { key: 3 }, [
                Nt((Q(), et("button", {
                  id: "zoomin",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: st,
                  "data-bs-placement": "top"
                }, [...j[13] || (j[13] = [
                  Z("span", { class: "fa fa-search-plus" }, null, -1)
                ])])), [
                  [mt, $(bt)($(at)("zoom in"))]
                ]),
                Nt((Q(), et("button", {
                  id: "zoomout",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: Et,
                  "data-bs-placement": "top"
                }, [...j[14] || (j[14] = [
                  Z("span", { class: "fa fa-search-minus" }, null, -1)
                ])])), [
                  [mt, $(bt)($(at)("zoom out"))]
                ])
              ], 64)) : qt("", !0)
            ]),
            Zt(G.$slots, "toolicons-extra")
          ])
        ]),
        Zt(G.$slots, "before-table"),
        j[15] || (j[15] = Z("div", {
          class: "row",
          id: "main-row",
          style: { "text-align": "center" }
        }, [
          Z("div", {
            id: "content-main",
            class: "col",
            style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
          }, [
            Z("table", {
              id: "grid",
              class: "table table-striped",
              style: { "background-color": "white" }
            }),
            Z("div", { id: "gridpager" })
          ])
        ], -1)),
        Zt(G.$slots, "after_table"),
        Z("div", ph, [
          Z("span", {
            id: "resize-handle",
            class: "fa fa-bars handle",
            style: cs({ display: nt.value ? "inline-block" : "none", touchAction: "none", cursor: "ns-resize" }),
            onPointerdown: Pn
          }, null, 36)
        ])
      ], 512);
    };
  }
}, mh = {
  key: 0,
  id: "filterform"
}, vh = { class: "input-group d-inline-flex w-auto" }, _h = ["placeholder"], yh = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, wh = ["innerHTML"], bh = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Mh = { class: "row" }, xh = {
  id: "save_undo",
  class: "col-auto"
}, kh = { class: "d-inline-block" }, Sh = ["innerHTML"], Ch = { class: "d-inline-block" }, Eh = ["innerHTML"], Ah = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, Nh = {
  key: 0,
  class: "btn-group me-1",
  role: "group"
}, zh = {
  __name: "FrepplePivotGrid",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(M) {
    const c = M, E = Rn(), F = fs(), U = ni(Tf, null), it = pe(null), pt = pe(null), J = Tt(() => c.meta.report || {}), K = Tt(() => c.meta.permissions || {}), X = Tt(() => c.meta.mode || "table"), W = Tt(() => Array.isArray(c.meta.args) && c.meta.args.length > 0);
    let nt = null, H = null;
    const ht = Tt(() => {
      const tt = c.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(tt).sort().map(
        (St) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${St}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${bt(at("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function dt() {
      const tt = c.search && c.search.length > 0;
      return c.origin + (tt ? c.search + "&format=json" : "?format=json");
    }
    function $t(tt, ot) {
      return !tt || !tt.trim() ? ot : new Function("return [" + tt + "];")();
    }
    function vt(tt, ot) {
      return !tt || !tt.trim() ? ot : new Function("return (" + tt + ");")();
    }
    function yt() {
      const tt = $t(c.meta.colmodel, []), ot = c.meta.preferences || {};
      if (X.value === "graph")
        return [
          ...tt,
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
      const St = [
        ...tt,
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
      for (const ut of c.meta.timebuckets || [])
        St.push({
          name: ut.name,
          label: ut.history ? `<i style="font-weight:normal">${ut.name}</i>` : ut.name,
          history: !!ut.history,
          startdate: ut.startdate,
          enddate: ut.enddate,
          sortable: !1,
          width: 90,
          align: "center",
          // A missing renderer (misconfigured route) renders the raw value
          // instead of crashing the whole grid.
          formatter: (st, Et, Qt) => nt ? nt.crosses(st, Et, Qt) : st,
          search: !1,
          title: !1,
          headerTitle: ut.header
        });
      return St;
    }
    function B() {
      var st;
      window.reportkey = c.meta.reportkey, ii(c.meta), window.initialfilter = c.meta.filters || void 0, window.default_sort = c.meta.default_sort || "", window.currency = "";
      const tt = vt(
        c.meta.cross_list ? "[" + c.meta.cross_list + "]" : "",
        []
      ), ot = vt(c.meta.cross_idx, []), St = c.meta.timebuckets || [];
      window.cross = tt, window.cross_idx = ot, window.timebuckets = St, bo({ timebuckets: St, formatNumber: (st = window.grid) == null ? void 0 : st.formatNumber });
      const ut = {
        prefix: E.prefix,
        t: at,
        dateStyleWithHours: !!c.meta.date_style_with_hours,
        mode: c.meta.mode || "table",
        store: E,
        extra: c.meta.extra || {},
        d3: Bt,
        graph: Te
      };
      nt = hs(
        (Et) => U ? U(Et, c.meta) : null,
        ut
      ), nt && (nt.init(tt, ot, St), typeof nt.installGlobals == "function" && nt.installGlobals());
    }
    function Dt() {
      const tt = window.jQuery, ot = J.value.editable && K.value.haschangeperm, St = W.value || X.value === "graph", ut = {
        url: dt(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(st) {
          try {
            st && E.menuVersion != null && st.setRequestHeader("X-Menu-Version", String(E.menuVersion));
          } catch {
          }
        },
        colModel: yt(),
        rowNum: c.meta.pagesize,
        rowList: [
          `${c.meta.pagesize}:${c.meta.pagesize}`,
          `${5 * c.meta.pagesize}:${5 * c.meta.pagesize}`,
          `${10 * c.meta.pagesize}:${10 * c.meta.pagesize}`,
          `9999999:${at("All")}`
        ],
        pager: "#gridpager",
        viewrecords: !0,
        pagingDuringEditing: "cancel",
        sortingDuringEditing: "cancel",
        reloadingDuringEditing: "cancel",
        sortorder: c.meta.sord,
        sortname: c.meta.sidx,
        iconSet: "fontAwesome",
        guiStyle: "bootstrap5Primary",
        hidegrid: !1,
        gridComplete: function() {
          if (tt("#tooltip").css("display", "none"), window.bootstrap && window.bootstrap.Tooltip) {
            if (window.pivotTooltipList && window.pivotTooltipList.length)
              for (const Et of window.pivotTooltipList)
                Et && typeof Et.dispose == "function" && Et.dispose();
            window.pivotTooltipList = [];
            const st = document.querySelectorAll('#grid .fa-warning[data-bs-toggle="tooltip"]');
            window.pivotTooltipList = [...st].map(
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
        onPaging: (st) => window.grid.saveColumnConfiguration(st),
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
        loadError: function(st) {
          if (st.status === 401) {
            window.location.reload();
            return;
          }
          tt("#load_grid").show(), st.status === 200 ? (tt("#curerror").html(at("Warning: no data found")), tt("#grid").clearGridData()) : tt("#curerror").html(at("Error") + ":&nbsp;" + st.status + "&nbsp;" + st.statusText);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (st) => st.item[st.cmName] === void 0 || st.item[st.cmName] === null || st.item[st.cmName] === ""
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (st) => st.item[st.cmName] === void 0 || st.item[st.cmName] === null || st.item[st.cmName] === ""
          }
        },
        height: J.value.height ? J.value.height : Math.max(150, tt(window).height() - tt("#grid").offset().top - J.value.heightmargin)
      };
      ot ? (ut.cellsubmit = "clientArray", ut.editurl = c.origin, ut.beforeSaveCell = window.upload.select) : (ut.onSelectRow = function() {
        tt(this).resetSelection();
      }, ut.formatCell = function(st, Et, Qt, Ge, Ye) {
        return window.editrow = Ge, window.editcol = Ye, Qt;
      }), c.meta.filters && (ut.postData = { filters: JSON.stringify(c.meta.filters) }, ut.search = !0), St && nt ? ut.loadComplete = (st) => {
        try {
          st && st.meta && E.setReportMeta(c.origin + c.search, st.meta);
        } catch {
        }
        try {
          st && st.preferences && (E.preferences = { ...E.preferences || {}, [c.meta.reportkey]: st.preferences }, ii({ preferences: st.preferences, favorites: st.preferences.favorites || {} }));
        } catch {
        }
        try {
          E.syncMenu && E.syncMenu(st);
        } catch {
        }
        try {
          Ao(nt, it.value, st);
        } catch (Et) {
          console.error("Failed to draw pivot graphs", Et);
        }
      } : ut.loadComplete = (st) => {
        try {
          E.syncMenu && E.syncMenu(st);
        } catch {
        }
      }, tt("#grid").jqGrid(ut), X.value === "table" && tt("#grid").jqGrid("setFrozenColumns"), c.meta.filters && window.grid.getFilterGroup(tt("#grid"), c.meta.filters, !0, tt("#curfilter")), ot && tt("th").bindFirst("click", window.upload.validateSort);
    }
    function It(tt) {
      c.search && c.search.length;
      const ot = (c.search || "").replace(/[?&]mode=(table|graph)/, ""), St = `${ot}${ot.length ? "&" : "?"}mode=${tt}`;
      F.push(F.currentRoute.value.path + St);
    }
    function xt() {
      window.upload.save();
    }
    function xe() {
      window.upload.undo();
    }
    function ge() {
      E.showTimeBuckets();
    }
    function ue() {
      window.grid.showExport(!1, c.meta.scenario_permissions);
    }
    function me() {
      window.grid.showCustomize(!0);
    }
    function jt() {
      window.import_show("", void 0, !0);
    }
    function Vt() {
      window.grid.resetFilter();
    }
    function fn() {
      window.grid.showFilter();
    }
    function hn(tt) {
      window.grid.showFieldList(tt.target);
    }
    function dn(tt) {
      window.grid.keyDownSearch(tt);
    }
    xo(async () => {
      if (await Jn(), B(), W.value && Le(), Dt(), J.value.height) {
        const tt = window.jQuery;
        tt("#grid").gridResize({
          handles: "s",
          minHeight: J.value.height,
          resize: () => {
            clearTimeout(H), H = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", Rt);
    });
    function Le() {
      var ut, st;
      const tt = window.jQuery, ot = pt.value || (((st = (ut = it.value) == null ? void 0 : ut.querySelector) == null ? void 0 : st.call(ut, "#graph")) ?? document.getElementById("graph"));
      if (!ot) return;
      try {
        if (nt && typeof nt.singleSize == "function") {
          const Et = nt.singleSize(ot, { mode: X.value });
          if (Et && Et.width > 0 && Et.height > 0) {
            tt(ot).width(Et.width).height(Et.height);
            return;
          }
        }
      } catch {
      }
      const St = tt(window).height();
      tt(ot).width(tt(window).width() - 60).height(St > 800 || St < 550 ? X.value === "graph" ? 360 : 400 : St - 450);
    }
    function Rt() {
      const tt = window.jQuery;
      (W.value || X.value === "graph") && tt("#grid").jqGrid("getGridParam", "width") !== tt("#content-main").width() && (Le(), clearTimeout(H), H = setTimeout(() => tt("#grid").trigger("reloadGrid"), 200)), tt("#grid").setGridWidth(tt("#content-main").width());
    }
    return oi(() => {
      const tt = window.jQuery;
      if (window.removeEventListener("resize", Rt), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const ot of window.pivotTooltipList)
          ot && typeof ot.dispose == "function" && ot.dispose();
        window.pivotTooltipList = [];
      }
      try {
        No(nt, it.value);
      } catch {
      }
      nt = null, bo();
      try {
        tt("#grid").data("jqGrid") && tt("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (tt, ot) => {
      const St = ko("tooltip");
      return Q(), et("div", {
        ref_key: "rootEl",
        ref: it
      }, [
        ls(gs, { meta: M.meta }, {
          filter: Ue(() => [
            J.value.filterable && !W.value ? (Q(), et("span", mh, [
              ot[3] || (ot[3] = Z("span", { id: "curfilter" }, null, -1)),
              ot[4] || (ot[4] = Re("   ", -1)),
              Z("div", vh, [
                Z("input", {
                  id: "addsearch",
                  class: "form-control",
                  placeholder: $(at)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: hn,
                  onKeydown: dn
                }, null, 40, _h),
                Nt((Q(), et("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: fn
                }, [...ot[2] || (ot[2] = [
                  Z("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [St, $(at)("Filter editor")]
                ]),
                Nt((Q(), et("span", yh, [
                  Z("span", { innerHTML: ht.value }, null, 8, wh)
                ])), [
                  [St, $(bt)($(at)("Bookmark your favorite report configurations"))]
                ])
              ]),
              Nt((Q(), et("div", bh, [
                Z("div", null, [
                  Z("i", {
                    id: "resetfilter",
                    onClick: Vt,
                    class: "fa fa-times fs-6"
                  })
                ])
              ])), [
                [St, $(bt)($(at)("clear filters"))]
              ])
            ])) : qt("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        Z("div", Mh, [
          Z("div", xh, [
            !M.meta.is_popup && J.value.editable && K.value.haschangeperm ? (Q(), et(ze, { key: 0 }, [
              Nt((Q(), et("span", kh, [
                Z("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: xt,
                  innerHTML: $(bt)($(at)("Save"))
                }, null, 8, Sh)
              ])), [
                [St, $(bt)($(at)("save changes"))]
              ]),
              Nt((Q(), et("span", Ch, [
                Z("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: xe,
                  innerHTML: $(bt)($(at)("Undo"))
                }, null, 8, Eh)
              ])), [
                [St, $(bt)($(at)("undo changes"))]
              ])
            ], 64)) : qt("", !0)
          ]),
          Z("div", Ah, [
            Zt(tt.$slots, "toolicons", {}, () => [
              J.value.hasTimeBuckets && !W.value ? (Q(), et("div", Nh, [
                Nt((Q(), et("button", {
                  "data-bs-placement": "top",
                  class: wo(["btn", "btn-sm", "btn-primary", X.value === "table" ? "active" : ""]),
                  type: "button",
                  id: "gridmode",
                  name: "mode",
                  onClick: ot[0] || (ot[0] = (ut) => It("table"))
                }, [...ot[5] || (ot[5] = [
                  Z("span", {
                    class: "fa fa-table fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [St, $(bt)($(at)("display table"))]
                ]),
                Nt((Q(), et("button", {
                  "data-bs-placement": "top",
                  class: wo(["btn", "btn-sm", "btn-primary", X.value === "graph" ? "active" : ""]),
                  type: "button",
                  id: "graphmode",
                  name: "mode",
                  onClick: ot[1] || (ot[1] = (ut) => It("graph"))
                }, [...ot[6] || (ot[6] = [
                  Z("span", {
                    class: "fa fa-picture-o fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [St, $(bt)($(at)("display graph"))]
                ])
              ])) : qt("", !0),
              J.value.hasTimeBuckets ? Nt((Q(), et("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: ge,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...ot[7] || (ot[7] = [
                Z("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [St, $(bt)($(at)("set time horizon"))]
              ]) : qt("", !0),
              J.value.editable && K.value.haschangeperm ? Nt((Q(), et("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                onClick: jt,
                "data-bs-placement": "top"
              }, [...ot[8] || (ot[8] = [
                Z("span", {
                  id: "csvimport",
                  class: "fa fa-arrow-up"
                }, null, -1)
              ])])), [
                [St, $(bt)($(at)("Import CSV or Excel file"))]
              ]) : qt("", !0),
              Nt((Q(), et("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: ue,
                "data-bs-placement": "top"
              }, [...ot[9] || (ot[9] = [
                Z("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [St, $(bt)($(at)("export as CSV or Excel file"))]
              ]),
              Nt((Q(), et("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: me,
                "data-bs-placement": "top"
              }, [...ot[10] || (ot[10] = [
                Z("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [St, $(bt)($(at)("customize"))]
              ])
            ]),
            Zt(tt.$slots, "toolicons-extra")
          ])
        ]),
        W.value ? (Q(), et("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: pt,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : qt("", !0),
        ot[11] || (ot[11] = mf('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ], 512);
    };
  }
}, Th = {
  key: 0,
  class: "alert alert-warning m-2",
  role: "alert"
}, Jh = {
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
  setup(M, { expose: c, emit: E }) {
    const F = M, U = E, { el: it, renderer: pt, error: J, mount: K, update: X, remount: W } = Ef({
      factory: (nt) => F.factory(nt),
      rendererOptions: () => F.rendererOptions,
      data: () => F.data,
      mountArgs: () => F.mountArgs,
      autoResize: F.autoResize,
      onMount: (nt) => {
        U("mounted", nt), U("ready", nt);
      },
      onUpdate: (nt) => U("updated", nt)
    });
    return Kn(J, (nt) => {
      nt && U("error", nt);
    }), c({ el: it, renderer: pt, mount: K, update: X, remount: W }), (nt, H) => (Q(), et("div", {
      ref_key: "el",
      ref: it,
      class: "d3-chart",
      style: cs(M.style)
    }, [
      Zt(nt.$slots, "default"),
      $(J) ? (Q(), et("div", Th, ee($(at)("Chart could not be rendered.")), 1)) : qt("", !0)
    ], 4));
  }
}, Rh = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, Lh = ["href"], ms = {
  __name: "NotFound",
  setup(M) {
    const c = Rn(), E = Tt(() => c.base);
    return (F, U) => (Q(), et("div", Rh, [
      Re(ee($(at)("Page not found:")) + " " + ee(F.$route.path) + ". ", 1),
      Z("a", {
        href: E.value + "/",
        class: "text-decoration-underline ms-2"
      }, ee($(at)("Back to dashboard")), 9, Lh)
    ]));
  }
}, Ph = {
  key: 0,
  class: "text-center mt-5"
}, Dh = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Kh = {
  __name: "GridReportView",
  setup(M) {
    const { meta: c, loading: E, error: F, isNotFound: U, reload: it, origin: pt, search: J } = ps(["grid", "pegging"]);
    return (K, X) => (Q(), et("div", null, [
      $(E) ? (Q(), et("div", Ph, [...X[1] || (X[1] = [
        Z("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : $(U) ? (Q(), ri(ms, { key: 1 })) : $(F) ? (Q(), et("div", Dh, [
        Re(ee($(at)("Failed to load this report.")) + " ", 1),
        Z("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: X[0] || (X[0] = So((...W) => $(it) && $(it)(...W), ["prevent"]))
        }, ee($(at)("Retry")), 1)
      ])) : $(c) ? (Q(), ri(gh, {
        key: 3,
        meta: $(c),
        origin: $(pt),
        search: $(J)
      }, {
        save_undo_buttons: Ue((W) => [
          Zt(K.$slots, "save_undo_buttons", zn(Tn(W)))
        ]),
        toolicons: Ue((W) => [
          Zt(K.$slots, "toolicons", zn(Tn(W)))
        ]),
        "toolicons-extra": Ue((W) => [
          Zt(K.$slots, "toolicons-extra", zn(Tn(W)))
        ]),
        after_table: Ue((W) => [
          Zt(K.$slots, "after_table", zn(Tn(W)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search"])) : qt("", !0)
    ]));
  }
}, qh = {
  key: 0,
  class: "text-center mt-5"
}, $h = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, td = {
  __name: "PivotReportView",
  setup(M) {
    const { meta: c, loading: E, error: F, isNotFound: U, reload: it, origin: pt, search: J } = ps(["pivot"]);
    return (K, X) => (Q(), et("div", null, [
      $(E) ? (Q(), et("div", qh, [...X[1] || (X[1] = [
        Z("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : $(U) ? (Q(), ri(ms, { key: 1 })) : $(F) ? (Q(), et("div", $h, [
        Re(ee($(at)("Failed to load this report.")) + " ", 1),
        Z("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: X[0] || (X[0] = So((...W) => $(it) && $(it)(...W), ["prevent"]))
        }, ee($(at)("Retry")), 1)
      ])) : $(c) ? (Q(), ri(zh, {
        key: 3,
        meta: $(c),
        origin: $(pt),
        search: $(J)
      }, {
        toolicons: Ue((W) => [
          Zt(K.$slots, "toolicons", zn(Tn(W)))
        ]),
        "toolicons-extra": Ue((W) => [
          Zt(K.$slots, "toolicons-extra", zn(Tn(W)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search"])) : qt("", !0)
    ]));
  }
};
export {
  Jh as D3Chart,
  gs as DetailHeader,
  Rf as FormatterCreatorKey,
  gh as FreppleGrid,
  zh as FrepplePivotGrid,
  Kh as GridReportView,
  ms as NotFound,
  Tf as PivotRendererKey,
  td as PivotReportView,
  ns as THEME_BOOTSTRAP_ID,
  rs as THEME_FONTS_ID,
  Lf as TreeCreatorKey,
  He as apiFetch,
  es as apiGet,
  wf as apiPost,
  os as applyTheme,
  Qh as callWidget,
  bt as capfirst,
  Zh as clearScopedSvgs,
  Af as consumeEmbeddedBootstrap,
  Bt as d3,
  zf as fetchReportPreferences,
  _f as getCsrfToken,
  zo as getEmbeddedBootstrap,
  Te as graph,
  Co as i18nVersion,
  jh as interpolate,
  Vh as measureSingle,
  Xh as measureWidth,
  Bh as onJsonResponse,
  ii as publishPreferences,
  Uh as reloadCatalog,
  Yh as resolveSingleElement,
  Wh as resolveTargets,
  at as t,
  Ef as useD3Chart,
  Gh as useProvidedCreator,
  Nf as useReportMeta,
  ps as useReportScreen,
  Rn as useSpaStore,
  Hh as useWidgetSnippet
};
