import { defineStore as df } from "pinia";
import { ref as pe, shallowRef as Kr, onMounted as bo, nextTick as Mo, watch as Qn, toValue as Qr, onBeforeUnmount as xo, computed as Nt, inject as ti, resolveDirective as ri, openBlock as Z, createElementBlock as Q, Fragment as Te, createElementVNode as V, createTextVNode as ge, toDisplayString as Xt, renderSlot as Vt, withDirectives as At, unref as $, createCommentVNode as Dt, renderList as as, normalizeClass as _o, createVNode as us, withCtx as Ue, withModifiers as ko, normalizeStyle as ss, createStaticVNode as pf, createBlock as ei, normalizeProps as Nn, guardReactiveProps as Tn } from "vue";
import { useRoute as gf, useRouter as ls } from "vue-router";
function mf() {
  const M = "csrftoken=", f = decodeURIComponent(document.cookie);
  for (let E of f.split(";"))
    if (E = E.trim(), E.indexOf(M) === 0) return E.substring(M.length);
  return "";
}
const Jr = [];
function jh(M) {
  return typeof M == "function" && Jr.push(M), () => {
    const f = Jr.indexOf(M);
    f !== -1 && Jr.splice(f, 1);
  };
}
function vf(M, f) {
  if (!(!M || typeof M != "object"))
    for (const E of Jr.slice())
      try {
        E(M, f);
      } catch {
      }
}
async function ln(M, f = {}, E = null) {
  const Y = (E && E.prefix || "") + M, st = (f.method || "GET").toUpperCase(), ft = {
    "X-Requested-With": "XMLHttpRequest",
    ...f.headers || {}
  };
  E && E.menuVersion != null && !ft["X-Menu-Version"] && (ft["X-Menu-Version"] = String(E.menuVersion)), f.body && !ft["Content-Type"] && typeof f.body == "string" && (ft["Content-Type"] = "application/json"), st !== "GET" && st !== "HEAD" && st !== "OPTIONS" && (ft["X-CSRFToken"] = mf());
  const J = await fetch(Y, {
    credentials: "same-origin",
    ...f,
    method: st,
    headers: ft
  });
  if (J.status === 401) {
    const X = J.headers.get("X-Login-URL"), W = window.location.pathname + window.location.search, nt = (wt) => (wt || "").startsWith("/data/login/"), dt = X ? new URL(X, window.location.origin) : null, yt = dt ? dt.pathname + dt.search : null;
    throw nt(window.location.pathname) && (!yt || nt(dt.pathname)) ? new Error("Session expired") : yt && yt === W ? new Error("Session expired") : (X ? window.location.href = X : window.location.reload(), new Error("Session expired"));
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
    return vf(X, E), X;
  }
  return J.text();
}
function Hh(M, f = null, E = {}) {
  return ln(M, { ...E, method: "GET" }, f);
}
function _f(M, f, E = null, I = {}) {
  return ln(
    M,
    {
      ...I,
      method: "POST",
      body: typeof f == "string" ? f : JSON.stringify(f)
    },
    E
  );
}
const ts = "spa-theme-bootstrap", es = "spa-theme-fonts";
function ns(M) {
  return `/static/${M.replace(/^\/+/, "")}`;
}
function rs(M) {
  if (!M || typeof document > "u") return;
  let f = document.getElementById(ts);
  f || (f = document.createElement("link"), f.id = ts, f.rel = "stylesheet", document.head.appendChild(f)), f.href = ns(`css/${M}/bootstrap.min.css`);
  let E = document.getElementById(es);
  E || (E = document.createElement("link"), E.id = es, E.rel = "stylesheet", document.head.appendChild(E)), E.href = ns(`css/${M}/fonts.css`);
}
const yf = 10;
function wf() {
  const M = window.__SPA__ && window.__SPA__.breadcrumbs || [];
  return Array.isArray(M) ? M : [];
}
const Kn = df("spa", {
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
    breadcrumbs: wf(),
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
          const f = M.base.endsWith("/") && M.base.length > 1 ? M.base.slice(0, -1) : M.base;
          this.prefix = f === "/" ? "" : f;
        }
        typeof M.menu_version < "u" && (this.menuVersion = M.menu_version), M.version && (this.ui = { ...this.ui, version: M.version });
      }
    },
    apply(M) {
      this.prefix = M.prefix || "", this.database = M.database || "default", this.user = M.user || {}, this.scenario = M.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...M.ui || {} }, this.menu = M.menu || [], this.menuVersion = M.menu_version || 0, this.webservice = M.webservice || this.webservice, this.horizon = M.horizon || this.horizon, this.unreadMessages = M.unread_messages || 0, this.messages = M.messages || [], this.preferences = M.preferences || this.preferences || {}, this.spaApps = M.spa_apps || M.spaApps || this.spaApps || [], rs(this.ui.theme);
    },
    async load() {
      this.loading = !0, this.error = null;
      try {
        const M = await ln("/spa/api/bootstrap/", {}, this);
        return this.apply(M), this.loaded = !0, M;
      } catch (M) {
        if (M && M.status === 401)
          return this.apply({
            user: {
              is_authenticated: !1,
              is_staff: !1,
              is_superuser: !1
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
            public: !0
          }), this.loaded = !0, null;
        throw this.error = M, M;
      } finally {
        this.loading = !1;
      }
    },
    async refreshMenu(M) {
      try {
        const f = await ln(
          "/spa/api/bootstrap/",
          M ? { signal: M } : {},
          this
        );
        return this.menu = f.menu || this.menu, this.menuVersion = f.menu_version || this.menuVersion, this.unreadMessages = f.unread_messages ?? this.unreadMessages, (f.spa_apps || f.spaApps) && (this.spaApps = f.spa_apps || f.spaApps), f;
      } catch (f) {
        throw console.warn("Failed to refresh the navigation menu", f), f;
      }
    },
    async refreshUnread() {
      try {
        const M = await ln("/inbox/", {}, this);
        M && typeof M.unread == "number" && (this.unreadMessages = M.unread);
      } catch {
      }
    },
    setTheme(M) {
      this.ui = { ...this.ui, theme: M }, rs(M);
    },
    /**
     * Apply a menu pushed together with a data response (same mechanism as
     * the per-report preferences sync). Returns true when the shell state
     * changed. Best-effort: never throws.
     */
    syncMenu(M) {
      try {
        if (!M || typeof M != "object") return !1;
        const f = M.menu_version != null ? M.menu_version : M.menuVersion;
        if (typeof f != "number" || !(f > (this.menuVersion || 0)))
          return !1;
        M.menu && (this.menu = M.menu), this.menuVersion = f;
        const E = M.spa_apps || M.spaApps;
        return E && (this.spaApps = E), !0;
      } catch {
        return !1;
      }
    },
    pushCrumb(M, f) {
      if (!M) return;
      const E = M.charAt(0).toUpperCase() + M.slice(1), I = this.breadcrumbs.slice(), Y = I.findIndex(
        (st) => st.title.toLowerCase() === E.toLowerCase()
      );
      if (Y !== -1)
        I.splice(Y, 1), I.push({ title: E, url: f });
      else
        for (I.push({ title: E, url: f }); I.length > yf; ) I.shift();
      this.breadcrumbs = I;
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
      const f = new URLSearchParams(M).toString();
      await ln(
        "/horizon/",
        {
          method: "POST",
          body: f,
          headers: { "Content-Type": "application/x-www-form-urlencoded" }
        },
        this
      ), this.horizon = {
        ...this.horizon,
        user: { ...this.horizon.user, ...M }
      };
    },
    getReportMeta(M) {
      return this.reportMeta && this.reportMeta[M] || null;
    },
    setReportMeta(M, f) {
      !M || !f || (this.reportMeta = { ...this.reportMeta || {}, [M]: f });
    },
    async saveSettings(M) {
      const f = await _f("/settings/", M, this);
      if (M && typeof M == "object") {
        const E = { ...this.preferences || {} };
        for (const I of Object.keys(M))
          E[I] = { ...E[I] || {}, ...M[I] || {} };
        this.preferences = E;
      }
      return f;
    }
  }
}), So = pe(0);
function rt(M) {
  return M ? (So.value, typeof window < "u" && typeof window.gettext == "function" ? window.gettext(M) : M) : "";
}
function Gh(M, f) {
  return So.value, typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(M, f) : M;
}
function gt(M) {
  return M ? M.charAt(0).toUpperCase() + M.slice(1) : "";
}
async function Yh() {
  typeof window > "u" || typeof document > "u" || (await new Promise((M, f) => {
    const E = document.createElement("script");
    E.src = `/data/jsi18n/?_=${Date.now()}`, E.async = !0, E.onload = () => {
      E.remove(), M();
    }, E.onerror = () => {
      E.remove(), f(new Error("catalog reload failed"));
    }, document.head.appendChild(E);
  }), So.value += 1);
}
function bf(M) {
  return M && M.__esModule && Object.prototype.hasOwnProperty.call(M, "default") ? M.default : M;
}
var vo = { exports: {} }, is;
function Mf() {
  return is || (is = 1, (function(M) {
    (function() {
      var f = {
        version: "3.5.17"
      }, E = [].slice, I = function(t) {
        return E.call(t);
      }, Y = this.document;
      function st(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function ft(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (Y)
        try {
          I(Y.documentElement.childNodes)[0].nodeType;
        } catch {
          I = function(e) {
            for (var n = e.length, r = new Array(n); n--; ) r[n] = e[n];
            return r;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), Y)
        try {
          Y.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var J = this.Element.prototype, et = J.setAttribute, X = J.setAttributeNS, W = this.CSSStyleDeclaration.prototype, nt = W.setProperty;
          J.setAttribute = function(e, n) {
            et.call(this, e, n + "");
          }, J.setAttributeNS = function(e, n, r) {
            X.call(this, e, n, r + "");
          }, W.setProperty = function(e, n, r) {
            nt.call(this, e, n + "", r);
          };
        }
      f.ascending = dt;
      function dt(t, e) {
        return t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
      }
      f.descending = function(t, e) {
        return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
      }, f.min = function(t, e) {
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
      }, f.max = function(t, e) {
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
      }, f.extent = function(t, e) {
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
      function yt(t) {
        return t === null ? NaN : +t;
      }
      function wt(t) {
        return !isNaN(t);
      }
      f.sum = function(t, e) {
        var n = 0, r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) wt(i = +t[o]) && (n += i);
        else
          for (; ++o < r; ) wt(i = +e.call(t, t[o], o)) && (n += i);
        return n;
      }, f.mean = function(t, e) {
        var n = 0, r = t.length, i, o = -1, u = r;
        if (arguments.length === 1)
          for (; ++o < r; ) wt(i = yt(t[o])) ? n += i : --u;
        else
          for (; ++o < r; ) wt(i = yt(e.call(t, t[o], o))) ? n += i : --u;
        if (u) return n / u;
      }, f.quantile = function(t, e) {
        var n = (t.length - 1) * e + 1, r = Math.floor(n), i = +t[r - 1], o = n - r;
        return o ? i + o * (t[r] - i) : i;
      }, f.median = function(t, e) {
        var n = [], r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) wt(i = yt(t[o])) && n.push(i);
        else
          for (; ++o < r; ) wt(i = yt(e.call(t, t[o], o))) && n.push(i);
        if (n.length) return f.quantile(n.sort(dt), 0.5);
      }, f.variance = function(t, e) {
        var n = t.length, r = 0, i, o, u = 0, a = -1, s = 0;
        if (arguments.length === 1)
          for (; ++a < n; )
            wt(i = yt(t[a])) && (o = i - r, r += o / ++s, u += o * (i - r));
        else
          for (; ++a < n; )
            wt(i = yt(e.call(t, t[a], a))) && (o = i - r, r += o / ++s, u += o * (i - r));
        if (s > 1) return u / (s - 1);
      }, f.deviation = function() {
        var t = f.variance.apply(this, arguments);
        return t && Math.sqrt(t);
      };
      function Ft(t) {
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
      var mt = Ft(dt);
      f.bisectLeft = mt.left, f.bisect = f.bisectRight = mt.right, f.bisector = function(t) {
        return Ft(t.length === 1 ? function(e, n) {
          return dt(t(e), n);
        } : t);
      }, f.shuffle = function(t, e, n) {
        (r = arguments.length) < 3 && (n = t.length, r < 2 && (e = 0));
        for (var r = n - e, i, o; r; )
          o = Math.random() * r-- | 0, i = t[r + e], t[r + e] = t[o + e], t[o + e] = i;
        return t;
      }, f.permute = function(t, e) {
        for (var n = e.length, r = new Array(n); n--; ) r[n] = t[e[n]];
        return r;
      }, f.pairs = function(t) {
        for (var e = 0, n = t.length - 1, r = t[0], i = new Array(n < 0 ? 0 : n); e < n; ) i[e] = [r, r = t[++e]];
        return i;
      }, f.transpose = function(t) {
        if (!(o = t.length)) return [];
        for (var e = -1, n = f.min(t, xt), r = new Array(n); ++e < n; )
          for (var i = -1, o, u = r[e] = new Array(o); ++i < o; )
            u[i] = t[i][e];
        return r;
      };
      function xt(t) {
        return t.length;
      }
      f.zip = function() {
        return f.transpose(arguments);
      }, f.keys = function(t) {
        var e = [];
        for (var n in t) e.push(n);
        return e;
      }, f.values = function(t) {
        var e = [];
        for (var n in t) e.push(t[n]);
        return e;
      }, f.entries = function(t) {
        var e = [];
        for (var n in t) e.push({
          key: n,
          value: t[n]
        });
        return e;
      }, f.merge = function(t) {
        for (var e = t.length, n, r = -1, i = 0, o, u; ++r < e; ) i += t[r].length;
        for (o = new Array(i); --e >= 0; )
          for (u = t[e], n = u.length; --n >= 0; )
            o[--i] = u[n];
        return o;
      };
      var B = Math.abs;
      f.range = function(t, e, n) {
        if (arguments.length < 3 && (n = 1, arguments.length < 2 && (e = t, t = 0)), (e - t) / n === 1 / 0) throw new Error("infinite range");
        var r = [], i = qt(B(n)), o = -1, u;
        if (t *= i, e *= i, n *= i, n < 0) for (; (u = t + n * ++o) > e; ) r.push(u / i);
        else for (; (u = t + n * ++o) < e; ) r.push(u / i);
        return r;
      };
      function qt(t) {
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
      f.map = function(t, e) {
        var n = new bt();
        if (t instanceof bt)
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
      function bt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var ke = "__proto__", me = "\0";
      It(bt, {
        has: jt,
        get: function(t) {
          return this._[ue(t)];
        },
        set: function(t, e) {
          return this._[ue(t)] = e;
        },
        remove: Wt,
        keys: fn,
        values: function() {
          var t = [];
          for (var e in this._) t.push(this._[e]);
          return t;
        },
        entries: function() {
          var t = [];
          for (var e in this._) t.push({
            key: ve(e),
            value: this._[e]
          });
          return t;
        },
        size: hn,
        empty: dn,
        forEach: function(t) {
          for (var e in this._) t.call(this, ve(e), this._[e]);
        }
      });
      function ue(t) {
        return (t += "") === ke || t[0] === me ? me + t : t;
      }
      function ve(t) {
        return (t += "")[0] === me ? t.slice(1) : t;
      }
      function jt(t) {
        return ue(t) in this._;
      }
      function Wt(t) {
        return (t = ue(t)) in this._ && delete this._[t];
      }
      function fn() {
        var t = [];
        for (var e in this._) t.push(ve(e));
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
      f.nest = function() {
        var t = {}, e = [], n = [], r, i;
        function o(a, s, l) {
          if (l >= e.length) return i ? i.call(t, s) : r ? s.sort(r) : s;
          for (var c = -1, h = s.length, d = e[l++], m, w, p, g = new bt(), v; ++c < h; )
            (v = g.get(m = d(w = s[c]))) ? v.push(w) : g.set(m, [w]);
          return a ? (w = a(), p = function(b, _) {
            w.set(b, o(a, _, l));
          }) : (w = {}, p = function(b, _) {
            w[b] = o(a, _, l);
          }), g.forEach(p), w;
        }
        function u(a, s) {
          if (s >= e.length) return a;
          var l = [], c = n[s++];
          return a.forEach(function(h, d) {
            l.push({
              key: h,
              values: u(d, s)
            });
          }), c ? l.sort(function(h, d) {
            return c(h.key, d.key);
          }) : l;
        }
        return t.map = function(a, s) {
          return o(s, a, 0);
        }, t.entries = function(a) {
          return u(o(f.map, a, 0), 0);
        }, t.key = function(a) {
          return e.push(a), t;
        }, t.sortKeys = function(a) {
          return n[e.length - 1] = a, t;
        }, t.sortValues = function(a) {
          return r = a, t;
        }, t.rollup = function(a) {
          return i = a, t;
        }, t;
      }, f.set = function(t) {
        var e = new Re();
        if (t) for (var n = 0, r = t.length; n < r; ++n) e.add(t[n]);
        return e;
      };
      function Re() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      It(Re, {
        has: jt,
        add: function(t) {
          return this._[ue(t += "")] = !0, t;
        },
        remove: Wt,
        values: fn,
        size: hn,
        empty: dn,
        forEach: function(t) {
          for (var e in this._) t.call(this, ve(e));
        }
      }), f.behavior = {};
      function Tt(t) {
        return t;
      }
      f.rebind = function(t, e) {
        for (var n = 1, r = arguments.length, i; ++n < r; ) t[i = arguments[n]] = K(t, e, e[i]);
        return t;
      };
      function K(t, e, n) {
        return function() {
          var r = n.apply(e, arguments);
          return r === e ? t : r;
        };
      }
      function it(t, e) {
        if (e in t) return e;
        e = e.charAt(0).toUpperCase() + e.slice(1);
        for (var n = 0, r = St.length; n < r; ++n) {
          var i = St[n] + e;
          if (i in t) return i;
        }
      }
      var St = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function ot() {
      }
      f.dispatch = function() {
        for (var t = new at(), e = -1, n = arguments.length; ++e < n; ) t[arguments[e]] = Rt(t);
        return t;
      };
      function at() {
      }
      at.prototype.on = function(t, e) {
        var n = t.indexOf("."), r = "";
        if (n >= 0 && (r = t.slice(n + 1), t = t.slice(0, n)), t) return arguments.length < 2 ? this[t].on(r) : this[t].on(r, e);
        if (arguments.length === 2) {
          if (e == null) for (t in this)
            this.hasOwnProperty(t) && this[t].on(r, null);
          return this;
        }
      };
      function Rt(t) {
        var e = [], n = new bt();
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
      f.event = null;
      function Kt() {
        f.event.preventDefault();
      }
      function je() {
        for (var t = f.event, e; e = t.sourceEvent; ) t = e;
        return t;
      }
      function He(t) {
        for (var e = new at(), n = 0, r = arguments.length; ++n < r; ) e[arguments[n]] = Rt(e);
        return e.of = function(i, o) {
          return function(u) {
            try {
              var a = u.sourceEvent = f.event;
              u.target = t, f.event = u, e[u.type].apply(i, o);
            } finally {
              f.event = a;
            }
          };
        }, e;
      }
      f.requote = function(t) {
        return t.replace(ii, "\\$&");
      };
      var ii = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, pn = {}.__proto__ ? function(t, e) {
        t.__proto__ = e;
      } : function(t, e) {
        for (var n in e) t[n] = e[n];
      };
      function _e(t) {
        return pn(t, vt), t;
      }
      var Rn = function(t, e) {
        return e.querySelector(t);
      }, Ln = function(t, e) {
        return e.querySelectorAll(t);
      }, Ge = function(t, e) {
        var n = t.matches || t[it(t, "matchesSelector")];
        return Ge = function(r, i) {
          return n.call(r, i);
        }, Ge(t, e);
      };
      typeof Sizzle == "function" && (Rn = function(t, e) {
        return Sizzle(t, e)[0] || null;
      }, Ln = Sizzle, Ge = Sizzle.matchesSelector), f.selection = function() {
        return f.select(Y.documentElement);
      };
      var vt = f.selection.prototype = [];
      vt.select = function(t) {
        var e = [], n, r, i, o;
        t = Pn(t);
        for (var u = -1, a = this.length; ++u < a; ) {
          e.push(n = []), n.parentNode = (i = this[u]).parentNode;
          for (var s = -1, l = i.length; ++s < l; )
            (o = i[s]) ? (n.push(r = t.call(o, o.__data__, s, u)), r && "__data__" in o && (r.__data__ = o.__data__)) : n.push(null);
        }
        return _e(e);
      };
      function Pn(t) {
        return typeof t == "function" ? t : function() {
          return Rn(t, this);
        };
      }
      vt.selectAll = function(t) {
        var e = [], n, r;
        t = H(t);
        for (var i = -1, o = this.length; ++i < o; )
          for (var u = this[i], a = -1, s = u.length; ++a < s; )
            (r = u[a]) && (e.push(n = I(t.call(r, r.__data__, a, i))), n.parentNode = r);
        return _e(e);
      };
      function H(t) {
        return typeof t == "function" ? t : function() {
          return Ln(t, this);
        };
      }
      var U = "http://www.w3.org/1999/xhtml", pt = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: U,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      f.ns = {
        prefix: pt,
        qualify: function(t) {
          var e = t.indexOf(":"), n = t;
          return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), pt.hasOwnProperty(n) ? {
            space: pt[n],
            local: t
          } : t;
        }
      }, vt.attr = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node();
            return t = f.ns.qualify(t), t.local ? n.getAttributeNS(t.space, t.local) : n.getAttribute(t);
          }
          for (e in t) this.each(_t(e, t[e]));
          return this;
        }
        return this.each(_t(t, e));
      };
      function _t(t, e) {
        t = f.ns.qualify(t);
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
      function Le(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      vt.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node(), r = (t = Mt(t)).length, i = -1;
            if (e = n.classList) {
              for (; ++i < r; ) if (!e.contains(t[i])) return !1;
            } else
              for (e = n.getAttribute("class"); ++i < r; ) if (!ht(t[i]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(Ye(e, t[e]));
          return this;
        }
        return this.each(Ye(t, e));
      };
      function ht(t) {
        return new RegExp("(?:^|\\s+)" + f.requote(t) + "(?:\\s+|$)", "g");
      }
      function Mt(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function Ye(t, e) {
        t = Mt(t).map(gn);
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
        var e = ht(t);
        return function(n, r) {
          if (i = n.classList) return r ? i.add(t) : i.remove(t);
          var i = n.getAttribute("class") || "";
          r ? (e.lastIndex = 0, e.test(i) || n.setAttribute("class", Le(i + " " + t))) : n.setAttribute("class", Le(i.replace(e, " ")));
        };
      }
      vt.style = function(t, e, n) {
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
      vt.property = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (e in t) this.each(ye(e, t[e]));
          return this;
        }
        return this.each(ye(t, e));
      };
      function ye(t, e) {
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
      vt.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.textContent = e ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, vt.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.innerHTML = e ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, vt.append = function(t) {
        return t = To(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function To(t) {
        function e() {
          var r = this.ownerDocument, i = this.namespaceURI;
          return i === U && r.documentElement.namespaceURI === U ? r.createElement(t) : r.createElementNS(i, t);
        }
        function n() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = f.ns.qualify(t)).local ? n : e;
      }
      vt.insert = function(t, e) {
        return t = To(t), e = Pn(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, vt.remove = function() {
        return this.each(gs);
      };
      function gs() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      vt.data = function(t, e) {
        var n = -1, r = this.length, i, o;
        if (!arguments.length) {
          for (t = new Array(r = (i = this[0]).length); ++n < r; )
            (o = i[n]) && (t[n] = o.__data__);
          return t;
        }
        function u(c, h) {
          var d, m = c.length, w = h.length, p = Math.min(m, w), g = new Array(w), v = new Array(w), b = new Array(m), _, y;
          if (e) {
            var C = new bt(), S = new Array(m), k;
            for (d = -1; ++d < m; )
              (_ = c[d]) && (C.has(k = e.call(_, _.__data__, d)) ? b[d] = _ : C.set(k, _), S[d] = k);
            for (d = -1; ++d < w; )
              (_ = C.get(k = e.call(h, y = h[d], d))) ? _ !== !0 && (g[d] = _, _.__data__ = y) : v[d] = oi(y), C.set(k, !0);
            for (d = -1; ++d < m; )
              d in S && C.get(S[d]) !== !0 && (b[d] = c[d]);
          } else {
            for (d = -1; ++d < p; )
              _ = c[d], y = h[d], _ ? (_.__data__ = y, g[d] = _) : v[d] = oi(y);
            for (; d < w; ++d)
              v[d] = oi(h[d]);
            for (; d < m; ++d)
              b[d] = c[d];
          }
          v.update = g, v.parentNode = g.parentNode = b.parentNode = c.parentNode, a.push(v), s.push(g), l.push(b);
        }
        var a = Lo([]), s = _e([]), l = _e([]);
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
      function oi(t) {
        return {
          __data__: t
        };
      }
      vt.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, vt.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = Ro(t));
        for (var o = 0, u = this.length; o < u; o++) {
          e.push(n = []), n.parentNode = (r = this[o]).parentNode;
          for (var a = 0, s = r.length; a < s; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return _e(e);
      };
      function Ro(t) {
        return function() {
          return Ge(this, t);
        };
      }
      vt.order = function() {
        for (var t = -1, e = this.length; ++t < e; )
          for (var n = this[t], r = n.length - 1, i = n[r], o; --r >= 0; )
            (o = n[r]) && (i && i !== o.nextSibling && i.parentNode.insertBefore(o, i), i = o);
        return this;
      }, vt.sort = function(t) {
        t = ms.apply(this, arguments);
        for (var e = -1, n = this.length; ++e < n; ) this[e].sort(t);
        return this.order();
      };
      function ms(t) {
        return arguments.length || (t = dt), function(e, n) {
          return e && n ? t(e.__data__, n.__data__) : !e - !n;
        };
      }
      vt.each = function(t) {
        return Se(this, function(e, n, r) {
          t.call(e, e.__data__, n, r);
        });
      };
      function Se(t, e) {
        for (var n = 0, r = t.length; n < r; n++)
          for (var i = t[n], o = 0, u = i.length, a; o < u; o++)
            (a = i[o]) && e(a, o, n);
        return t;
      }
      vt.call = function(t) {
        var e = I(arguments);
        return t.apply(e[0] = this, e), this;
      }, vt.empty = function() {
        return !this.node();
      }, vt.node = function() {
        for (var t = 0, e = this.length; t < e; t++)
          for (var n = this[t], r = 0, i = n.length; r < i; r++) {
            var o = n[r];
            if (o) return o;
          }
        return null;
      }, vt.size = function() {
        var t = 0;
        return Se(this, function() {
          ++t;
        }), t;
      };
      function Lo(t) {
        return pn(t, Ce), t;
      }
      var Ce = [];
      f.selection.enter = Lo, f.selection.enter.prototype = Ce, Ce.append = vt.append, Ce.empty = vt.empty, Ce.node = vt.node, Ce.call = vt.call, Ce.size = vt.size, Ce.select = function(t) {
        for (var e = [], n, r, i, o, u, a = -1, s = this.length; ++a < s; ) {
          i = (o = this[a]).update, e.push(n = []), n.parentNode = o.parentNode;
          for (var l = -1, c = o.length; ++l < c; )
            (u = o[l]) ? (n.push(i[l] = r = t.call(o.parentNode, u.__data__, l, a)), r.__data__ = u.__data__) : n.push(null);
        }
        return _e(e);
      }, Ce.insert = function(t, e) {
        return arguments.length < 2 && (e = vs(this)), vt.insert.call(this, t, e);
      };
      function vs(t) {
        var e, n;
        return function(r, i, o) {
          var u = t[o].update, a = u.length, s;
          for (o != n && (n = o, e = 0), i >= e && (e = i + 1); !(s = u[e]) && ++e < a; ) ;
          return s;
        };
      }
      f.select = function(t) {
        var e;
        return typeof t == "string" ? (e = [Rn(t, Y)], e.parentNode = Y.documentElement) : (e = [t], e.parentNode = st(t)), _e([e]);
      }, f.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = I(Ln(t, Y)), e.parentNode = Y.documentElement) : (e = I(t), e.parentNode = null), _e([e]);
      }, vt.on = function(t, e, n) {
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
        var u = ai.get(t);
        u && (t = u, o = _s);
        function a() {
          var c = this[r];
          c && (this.removeEventListener(t, c, c.$), delete this[r]);
        }
        function s() {
          var c = o(e, I(arguments));
          a.call(this), this.addEventListener(t, this[r] = c, c.$ = n), c._ = e;
        }
        function l() {
          var c = new RegExp("^__on([^.]+)" + f.requote(t) + "$"), h;
          for (var d in this)
            if (h = d.match(c)) {
              var m = this[d];
              this.removeEventListener(h[1], m, m.$), delete this[d];
            }
        }
        return i ? e ? s : a : e ? ot : l;
      }
      var ai = f.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      Y && ai.forEach(function(t) {
        "on" + t in Y && ai.remove(t);
      });
      function qo(t, e) {
        return function(n) {
          var r = f.event;
          f.event = n, e[0] = this.__data__;
          try {
            t.apply(this, e);
          } finally {
            f.event = r;
          }
        };
      }
      function _s(t, e) {
        var n = qo(t, e);
        return function(r) {
          var i = this, o = r.relatedTarget;
          (!o || o !== i && !(o.compareDocumentPosition(i) & 8)) && n.call(i, r);
        };
      }
      var Xe, ys = 0;
      function Jn(t) {
        var e = ".dragsuppress-" + ++ys, n = "click" + e, r = f.select(ft(t)).on("touchmove" + e, Kt).on("dragstart" + e, Kt).on("selectstart" + e, Kt);
        if (Xe == null && (Xe = "onselectstart" in t ? !1 : it(t.style, "userSelect")), Xe) {
          var i = st(t).style, o = i[Xe];
          i[Xe] = "none";
        }
        return function(u) {
          if (r.on(e, null), Xe && (i[Xe] = o), u) {
            var a = function() {
              r.on(n, null);
            };
            r.on(n, function() {
              Kt(), a();
            }, !0), setTimeout(a, 0);
          }
        };
      }
      f.mouse = function(t) {
        return si(t, je());
      };
      var ui = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function si(t, e) {
        e.changedTouches && (e = e.changedTouches[0]);
        var n = t.ownerSVGElement || t;
        if (n.createSVGPoint) {
          var r = n.createSVGPoint();
          if (ui < 0) {
            var i = ft(t);
            if (i.scrollX || i.scrollY) {
              n = f.select("body").append("svg").style({
                position: "absolute",
                top: 0,
                left: 0,
                margin: 0,
                padding: 0,
                border: "none"
              }, "important");
              var o = n[0][0].getScreenCTM();
              ui = !(o.f || o.e), n.remove();
            }
          }
          return ui ? (r.x = e.pageX, r.y = e.pageY) : (r.x = e.clientX, r.y = e.clientY), r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
        }
        var u = t.getBoundingClientRect();
        return [e.clientX - u.left - t.clientLeft, e.clientY - u.top - t.clientTop];
      }
      f.touch = function(t, e, n) {
        if (arguments.length < 3 && (n = e, e = je().changedTouches), e) {
          for (var r = 0, i = e.length, o; r < i; ++r)
            if ((o = e[r]).identifier === n)
              return si(t, o);
        }
      }, f.behavior.drag = function() {
        var t = He(i, "drag", "dragstart", "dragend"), e = null, n = o(ot, f.mouse, ft, "mousemove", "mouseup"), r = o(ws, f.touch, Tt, "touchmove", "touchend");
        function i() {
          this.on("mousedown.drag", n).on("touchstart.drag", r);
        }
        function o(u, a, s, l, c) {
          return function() {
            var h = this, d = f.event.target.correspondingElement || f.event.target, m = h.parentNode, w = t.of(h, arguments), p = 0, g = u(), v = ".drag" + (g == null ? "" : "-" + g), b, _ = f.select(s(d)).on(l + v, S).on(c + v, k), y = Jn(d), C = a(m, g);
            e ? (b = e.apply(h, arguments), b = [b.x - C[0], b.y - C[1]]) : b = [0, 0], w({
              type: "dragstart"
            });
            function S() {
              var x = a(m, g), N, R;
              x && (N = x[0] - C[0], R = x[1] - C[1], p |= N | R, C = x, w({
                type: "drag",
                x: x[0] + b[0],
                y: x[1] + b[1],
                dx: N,
                dy: R
              }));
            }
            function k() {
              a(m, g) && (_.on(l + v, null).on(c + v, null), y(p), w({
                type: "dragend"
              }));
            }
          };
        }
        return i.origin = function(u) {
          return arguments.length ? (e = u, i) : e;
        }, f.rebind(i, t, "on");
      };
      function ws() {
        return f.event.changedTouches[0].identifier;
      }
      f.touches = function(t, e) {
        return arguments.length < 2 && (e = je().touches), e ? I(e).map(function(n) {
          var r = si(t, n);
          return r.identifier = n.identifier, r;
        }) : [];
      };
      var O = 1e-6, tr = O * O, lt = Math.PI, ne = 2 * lt, bs = ne - O, Lt = lt / 2, ut = lt / 180, zt = 180 / lt;
      function Do(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function li(t, e, n) {
        return (e[0] - t[0]) * (n[1] - t[1]) - (e[1] - t[1]) * (n[0] - t[0]);
      }
      function $o(t) {
        return t > 1 ? 0 : t < -1 ? lt : Math.acos(t);
      }
      function Pe(t) {
        return t > 1 ? Lt : t < -1 ? -Lt : Math.asin(t);
      }
      function Ms(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function Fo(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function xs(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function Io(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var qn = Math.SQRT2, ci = 2, Oo = 4;
      f.interpolateZoom = function(t, e) {
        var n = t[0], r = t[1], i = t[2], o = e[0], u = e[1], a = e[2], s = o - n, l = u - r, c = s * s + l * l, h, d;
        if (c < tr)
          d = Math.log(a / i) / qn, h = function(b) {
            return [n + b * s, r + b * l, i * Math.exp(qn * b * d)];
          };
        else {
          var m = Math.sqrt(c), w = (a * a - i * i + Oo * c) / (2 * i * ci * m), p = (a * a - i * i - Oo * c) / (2 * a * ci * m), g = Math.log(Math.sqrt(w * w + 1) - w), v = Math.log(Math.sqrt(p * p + 1) - p);
          d = (v - g) / qn, h = function(b) {
            var _ = b * d, y = Fo(g), C = i / (ci * m) * (y * xs(qn * _ + g) - Ms(g));
            return [n + C * s, r + C * l, i * y / Fo(qn * _ + g)];
          };
        }
        return h.duration = d * 1e3, h;
      }, f.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, r, i = [960, 500], o = Bo, u = 250, a = 0, s = "mousedown.zoom", l = "mousemove.zoom", c = "mouseup.zoom", h, d = "touchstart.zoom", m, w = He(_, "zoomstart", "zoom", "zoomend"), p, g, v, b;
        fi || (fi = "onwheel" in Y ? (er = function() {
          return -f.event.deltaY * (f.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in Y ? (er = function() {
          return f.event.wheelDelta;
        }, "mousewheel") : (er = function() {
          return -f.event.detail;
        }, "MozMousePixelScroll"));
        function _(z) {
          z.on(s, D).on(fi + ".zoom", T).on("dblclick.zoom", P).on(d, A);
        }
        _.event = function(z) {
          z.each(function() {
            var L = w.of(this, arguments), j = t;
            on ? f.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, R(L);
            }).tween("zoom:zoom", function() {
              var tt = i[0], ct = i[1], kt = n ? n[0] : tt / 2, Et = n ? n[1] : ct / 2, Ht = f.interpolateZoom([(kt - t.x) / t.k, (Et - t.y) / t.k, tt / t.k], [(kt - j.x) / j.k, (Et - j.y) / j.k, tt / j.k]);
              return function(Qt) {
                var Gt = Ht(Qt), te = tt / Gt[2];
                this.__chart__ = t = {
                  x: kt - Gt[0] * te,
                  y: Et - Gt[1] * te,
                  k: te
                }, F(L);
              };
            }).each("interrupt.zoom", function() {
              q(L);
            }).each("end.zoom", function() {
              q(L);
            }) : (this.__chart__ = t, R(L), F(L), q(L));
          });
        }, _.translate = function(z) {
          return arguments.length ? (t = {
            x: +z[0],
            y: +z[1],
            k: t.k
          }, N(), _) : [t.x, t.y];
        }, _.scale = function(z) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, S(+z), N(), _) : t.k;
        }, _.scaleExtent = function(z) {
          return arguments.length ? (o = z == null ? Bo : [+z[0], +z[1]], _) : o;
        }, _.center = function(z) {
          return arguments.length ? (r = z && [+z[0], +z[1]], _) : r;
        }, _.size = function(z) {
          return arguments.length ? (i = z && [+z[0], +z[1]], _) : i;
        }, _.duration = function(z) {
          return arguments.length ? (u = +z, _) : u;
        }, _.x = function(z) {
          return arguments.length ? (g = z, p = z.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, _) : g;
        }, _.y = function(z) {
          return arguments.length ? (b = z, v = z.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, _) : b;
        };
        function y(z) {
          return [(z[0] - t.x) / t.k, (z[1] - t.y) / t.k];
        }
        function C(z) {
          return [z[0] * t.k + t.x, z[1] * t.k + t.y];
        }
        function S(z) {
          t.k = Math.max(o[0], Math.min(o[1], z));
        }
        function k(z, L) {
          L = C(L), t.x += z[0] - L[0], t.y += z[1] - L[1];
        }
        function x(z, L, j, tt) {
          z.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, S(Math.pow(2, tt)), k(n = L, j), z = f.select(z), u > 0 && (z = z.transition().duration(u)), z.call(_.event);
        }
        function N() {
          g && g.domain(p.range().map(function(z) {
            return (z - t.x) / t.k;
          }).map(p.invert)), b && b.domain(v.range().map(function(z) {
            return (z - t.y) / t.k;
          }).map(v.invert));
        }
        function R(z) {
          a++ || z({
            type: "zoomstart"
          });
        }
        function F(z) {
          N(), z({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function q(z) {
          --a || (z({
            type: "zoomend"
          }), n = null);
        }
        function D() {
          var z = this, L = w.of(z, arguments), j = 0, tt = f.select(ft(z)).on(l, Et).on(c, Ht), ct = y(f.mouse(z)), kt = Jn(z);
          Yr.call(z), R(L);
          function Et() {
            j = 1, k(f.mouse(z), ct), F(L);
          }
          function Ht() {
            tt.on(l, null).on(c, null), kt(j), q(L);
          }
        }
        function A() {
          var z = this, L = w.of(z, arguments), j = {}, tt = 0, ct, kt = ".zoom-" + f.event.changedTouches[0].identifier, Et = "touchmove" + kt, Ht = "touchend" + kt, Qt = [], Gt = f.select(z), te = Jn(z);
          ee(), R(L), Gt.on(s, null).on(d, ee);
          function Ut() {
            var de = f.touches(z);
            return ct = t.k, de.forEach(function(Ot) {
              Ot.identifier in j && (j[Ot.identifier] = y(Ot));
            }), de;
          }
          function ee() {
            var de = f.event.target;
            f.select(de).on(Et, un).on(Ht, hf), Qt.push(de);
            for (var Ot = f.event.changedTouches, oe = 0, xe = Ot.length; oe < xe; ++oe)
              j[Ot[oe].identifier] = null;
            var ae = Ut(), zn = Date.now();
            if (ae.length === 1) {
              if (zn - m < 500) {
                var sn = ae[0];
                x(z, sn, j[sn.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), Kt();
              }
              m = zn;
            } else if (ae.length > 1) {
              var sn = ae[0], Be = ae[1], Zr = sn[0] - Be[0], Ju = sn[1] - Be[1];
              tt = Zr * Zr + Ju * Ju;
            }
          }
          function un() {
            var de = f.touches(z), Ot, oe, xe, ae;
            Yr.call(z);
            for (var zn = 0, sn = de.length; zn < sn; ++zn, ae = null)
              if (xe = de[zn], ae = j[xe.identifier]) {
                if (oe) break;
                Ot = xe, oe = ae;
              }
            if (ae) {
              var Be = (Be = xe[0] - Ot[0]) * Be + (Be = xe[1] - Ot[1]) * Be, Zr = tt && Math.sqrt(Be / tt);
              Ot = [(Ot[0] + xe[0]) / 2, (Ot[1] + xe[1]) / 2], oe = [(oe[0] + ae[0]) / 2, (oe[1] + ae[1]) / 2], S(Zr * ct);
            }
            m = null, k(Ot, oe), F(L);
          }
          function hf() {
            if (f.event.touches.length) {
              for (var de = f.event.changedTouches, Ot = 0, oe = de.length; Ot < oe; ++Ot)
                delete j[de[Ot].identifier];
              for (var xe in j)
                return void Ut();
            }
            f.selectAll(Qt).on(kt, null), Gt.on(s, D).on(d, A), te(), q(L);
          }
        }
        function T() {
          var z = w.of(this, arguments);
          h ? clearTimeout(h) : (Yr.call(this), e = y(n = r || f.mouse(this)), R(z)), h = setTimeout(function() {
            h = null, q(z);
          }, 50), Kt(), S(Math.pow(2, er() * 2e-3) * t.k), k(n, e), F(z);
        }
        function P() {
          var z = f.mouse(this), L = Math.log(t.k) / Math.LN2;
          x(this, z, y(z), f.event.shiftKey ? Math.ceil(L) - 1 : Math.floor(L) + 1);
        }
        return f.rebind(_, w, "on");
      };
      var Bo = [0, 1 / 0], er, fi;
      f.color = We;
      function We() {
      }
      We.prototype.toString = function() {
        return this.rgb() + "";
      }, f.hsl = we;
      function we(t, e, n) {
        return this instanceof we ? (this.h = +t, this.s = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof we ? new we(t.h, t.s, t.l) : Xo("" + t, Wo, we) : new we(t, e, n);
      }
      var hi = we.prototype = new We();
      hi.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new we(this.h, this.s, this.l / t);
      }, hi.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new we(this.h, this.s, t * this.l);
      }, hi.rgb = function() {
        return di(this.h, this.s, this.l);
      };
      function di(t, e, n) {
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
      f.hcl = se;
      function se(t, e, n) {
        return this instanceof se ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof se ? new se(t.h, t.c, t.l) : t instanceof le ? Yo(t.l, t.a, t.b) : Yo((t = Zo((t = f.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new se(t, e, n);
      }
      var pi = se.prototype = new We();
      pi.brighter = function(t) {
        return new se(this.h, this.c, Math.min(100, this.l + nr * (arguments.length ? t : 1)));
      }, pi.darker = function(t) {
        return new se(this.h, this.c, Math.max(0, this.l - nr * (arguments.length ? t : 1)));
      }, pi.rgb = function() {
        return gi(this.h, this.c, this.l).rgb();
      };
      function gi(t, e, n) {
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new le(n, Math.cos(t *= ut) * e, Math.sin(t) * e);
      }
      f.lab = le;
      function le(t, e, n) {
        return this instanceof le ? (this.l = +t, this.a = +e, void (this.b = +n)) : arguments.length < 2 ? t instanceof le ? new le(t.l, t.a, t.b) : t instanceof se ? gi(t.h, t.c, t.l) : Zo((t = Jt(t)).r, t.g, t.b) : new le(t, e, n);
      }
      var nr = 18, Uo = 0.95047, jo = 1, Ho = 1.08883, mi = le.prototype = new We();
      mi.brighter = function(t) {
        return new le(Math.min(100, this.l + nr * (arguments.length ? t : 1)), this.a, this.b);
      }, mi.darker = function(t) {
        return new le(Math.max(0, this.l - nr * (arguments.length ? t : 1)), this.a, this.b);
      }, mi.rgb = function() {
        return Go(this.l, this.a, this.b);
      };
      function Go(t, e, n) {
        var r = (t + 16) / 116, i = r + e / 500, o = r - n / 200;
        return i = vi(i) * Uo, r = vi(r) * jo, o = vi(o) * Ho, new Jt(yi(3.2404542 * i - 1.5371385 * r - 0.4985314 * o), yi(-0.969266 * i + 1.8760108 * r + 0.041556 * o), yi(0.0556434 * i - 0.2040259 * r + 1.0572252 * o));
      }
      function Yo(t, e, n) {
        return t > 0 ? new se(Math.atan2(n, e) * zt, Math.sqrt(e * e + n * n), t) : new se(NaN, NaN, t);
      }
      function vi(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function _i(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function yi(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      f.rgb = Jt;
      function Jt(t, e, n) {
        return this instanceof Jt ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~n)) : arguments.length < 2 ? t instanceof Jt ? new Jt(t.r, t.g, t.b) : Xo("" + t, Jt, di) : new Jt(t, e, n);
      }
      function Vo(t) {
        return new Jt(t >> 16, t >> 8 & 255, t & 255);
      }
      function rr(t) {
        return Vo(t) + "";
      }
      var ir = Jt.prototype = new We();
      ir.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, n = this.g, r = this.b, i = 30;
        return !e && !n && !r ? new Jt(i, i, i) : (e && e < i && (e = i), n && n < i && (n = i), r && r < i && (r = i), new Jt(Math.min(255, e / t), Math.min(255, n / t), Math.min(255, r / t)));
      }, ir.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Jt(t * this.r, t * this.g, t * this.b);
      }, ir.hsl = function() {
        return Wo(this.r, this.g, this.b);
      }, ir.toString = function() {
        return "#" + mn(this.r) + mn(this.g) + mn(this.b);
      };
      function mn(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function Xo(t, e, n) {
        var r = 0, i = 0, o = 0, u, a, s;
        if (u = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), u)
          switch (a = u[2].split(","), u[1]) {
            case "hsl":
              return n(parseFloat(a[0]), parseFloat(a[1]) / 100, parseFloat(a[2]) / 100);
            case "rgb":
              return e(bi(a[0]), bi(a[1]), bi(a[2]));
          }
        return (s = or.get(t)) ? e(s.r, s.g, s.b) : (t != null && t.charAt(0) === "#" && !isNaN(s = parseInt(t.slice(1), 16)) && (t.length === 4 ? (r = (s & 3840) >> 4, r = r >> 4 | r, i = s & 240, i = i >> 4 | i, o = s & 15, o = o << 4 | o) : t.length === 7 && (r = (s & 16711680) >> 16, i = (s & 65280) >> 8, o = s & 255)), e(r, i, o));
      }
      function Wo(t, e, n) {
        var r = Math.min(t /= 255, e /= 255, n /= 255), i = Math.max(t, e, n), o = i - r, u, a, s = (i + r) / 2;
        return o ? (a = s < 0.5 ? o / (i + r) : o / (2 - i - r), t == i ? u = (e - n) / o + (e < n ? 6 : 0) : e == i ? u = (n - t) / o + 2 : u = (t - e) / o + 4, u *= 60) : (u = NaN, a = s > 0 && s < 1 ? 0 : u), new we(u, a, s);
      }
      function Zo(t, e, n) {
        t = wi(t), e = wi(e), n = wi(n);
        var r = _i((0.4124564 * t + 0.3575761 * e + 0.1804375 * n) / Uo), i = _i((0.2126729 * t + 0.7151522 * e + 0.072175 * n) / jo), o = _i((0.0193339 * t + 0.119192 * e + 0.9503041 * n) / Ho);
        return le(116 * i - 16, 500 * (r - i), 200 * (i - o));
      }
      function wi(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function bi(t) {
        var e = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(e * 2.55) : e;
      }
      var or = f.map({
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
      or.forEach(function(t, e) {
        or.set(t, Vo(e));
      });
      function Ct(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      f.functor = Ct, f.xhr = Mi(Tt);
      function Mi(t) {
        return function(e, n, r) {
          return arguments.length === 2 && typeof n == "function" && (r = n, n = null), ar(e, n, t, r);
        };
      }
      function ar(t, e, n, r) {
        var i = {}, o = f.dispatch("beforesend", "progress", "load", "error"), u = {}, a = new XMLHttpRequest(), s = null;
        this.XDomainRequest && !("withCredentials" in a) && /^(http(s)?:)?\/\//.test(t) && (a = new XDomainRequest()), "onload" in a ? a.onload = a.onerror = l : a.onreadystatechange = function() {
          a.readyState > 3 && l();
        };
        function l() {
          var c = a.status, h;
          if (!c && Ss(a) || c >= 200 && c < 300 || c === 304) {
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
        return a.onprogress = function(c) {
          var h = f.event;
          f.event = c;
          try {
            o.progress.call(i, a);
          } finally {
            f.event = h;
          }
        }, i.header = function(c, h) {
          return c = (c + "").toLowerCase(), arguments.length < 2 ? u[c] : (h == null ? delete u[c] : u[c] = h + "", i);
        }, i.mimeType = function(c) {
          return arguments.length ? (e = c == null ? null : c + "", i) : e;
        }, i.responseType = function(c) {
          return arguments.length ? (s = c, i) : s;
        }, i.response = function(c) {
          return n = c, i;
        }, ["get", "post"].forEach(function(c) {
          i[c] = function() {
            return i.send.apply(i, [c].concat(I(arguments)));
          };
        }), i.send = function(c, h, d) {
          if (arguments.length === 2 && typeof h == "function" && (d = h, h = null), a.open(c, t, !0), e != null && !("accept" in u) && (u.accept = e + ",*/*"), a.setRequestHeader) for (var m in u) a.setRequestHeader(m, u[m]);
          return e != null && a.overrideMimeType && a.overrideMimeType(e), s != null && (a.responseType = s), d != null && i.on("error", d).on("load", function(w) {
            d(null, w);
          }), o.beforesend.call(i, a), a.send(h ?? null), i;
        }, i.abort = function() {
          return a.abort(), i;
        }, f.rebind(i, o, "on"), r == null ? i : i.get(ks(r));
      }
      function ks(t) {
        return t.length === 1 ? function(e, n) {
          t(e == null ? n : null);
        } : t;
      }
      function Ss(t) {
        var e = t.responseType;
        return e && e !== "text" ? t.response : t.responseText;
      }
      f.dsv = function(t, e) {
        var n = new RegExp('["' + t + `
]`), r = t.charCodeAt(0);
        function i(l, c, h) {
          arguments.length < 3 && (h = c, c = null);
          var d = ar(l, e, c == null ? o : u(c), h);
          return d.row = function(m) {
            return arguments.length ? d.response((c = m) == null ? o : u(m)) : c;
          }, d;
        }
        function o(l) {
          return i.parse(l.responseText);
        }
        function u(l) {
          return function(c) {
            return i.parse(c.responseText, l);
          };
        }
        i.parse = function(l, c) {
          var h;
          return i.parseRows(l, function(d, m) {
            if (h) return h(d, m - 1);
            var w = new Function("d", "return {" + d.map(function(p, g) {
              return JSON.stringify(p) + ": d[" + g + "]";
            }).join(",") + "}");
            h = c ? function(p, g) {
              return c(w(p), g);
            } : w;
          });
        }, i.parseRows = function(l, c) {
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
            c && (y = c(y, g++)) == null || m.push(y);
          }
          return m;
        }, i.format = function(l) {
          if (Array.isArray(l[0])) return i.formatRows(l);
          var c = new Re(), h = [];
          return l.forEach(function(d) {
            for (var m in d)
              c.has(m) || h.push(c.add(m));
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
      }, f.csv = f.dsv(",", "text/csv"), f.tsv = f.dsv("	", "text/tab-separated-values");
      var ur, sr, lr, cr, Qo = this[it(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      f.timer = function() {
        fr.apply(this, arguments);
      };
      function fr(t, e, n) {
        var r = arguments.length;
        r < 2 && (e = 0), r < 3 && (n = Date.now());
        var i = n + e, o = {
          c: t,
          t: i,
          n: null
        };
        return sr ? sr.n = o : ur = o, sr = o, lr || (cr = clearTimeout(cr), lr = 1, Qo(xi)), o;
      }
      function xi() {
        var t = Ko(), e = Jo() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(cr), cr = setTimeout(xi, e)), lr = 0) : (lr = 1, Qo(xi));
      }
      f.timer.flush = function() {
        Ko(), Jo();
      };
      function Ko() {
        for (var t = Date.now(), e = ur; e; )
          t >= e.t && e.c(t - e.t) && (e.c = null), e = e.n;
        return t;
      }
      function Jo() {
        for (var t, e = ur, n = 1 / 0; e; )
          e.c ? (e.t < n && (n = e.t), e = (t = e).n) : e = t ? t.n = e.n : ur = e.n;
        return sr = t, n;
      }
      function ki(t, e) {
        return e - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      f.round = function(t, e) {
        return e ? Math.round(t * (e = Math.pow(10, e))) / e : Math.round(t);
      };
      var Cs = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Es);
      f.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = f.round(t, ki(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), Cs[8 + n / 3];
      };
      function Es(t, e) {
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
      function As(t) {
        var e = t.decimal, n = t.thousands, r = t.grouping, i = t.currency, o = r && n ? function(u, a) {
          for (var s = u.length, l = [], c = 0, h = r[0], d = 0; s > 0 && h > 0 && (d + h + 1 > a && (h = Math.max(1, a - d)), l.push(u.substring(s -= h, s + h)), !((d += h + 1) > a)); )
            h = r[c = (c + 1) % r.length];
          return l.reverse().join(n);
        } : Tt;
        return function(u) {
          var a = ta.exec(u), s = a[1] || " ", l = a[2] || ">", c = a[3] || "-", h = a[4] || "", d = a[5], m = +a[6], w = a[7], p = a[8], g = a[9], v = 1, b = "", _ = "", y = !1, C = !0;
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
          h === "$" && (b = i[0], _ = i[1]), g == "r" && !p && (g = "g"), p != null && (g == "g" ? p = Math.max(1, Math.min(21, p)) : (g == "e" || g == "f") && (p = Math.max(0, Math.min(20, p)))), g = zs.get(g) || Ns;
          var S = d && w;
          return function(k) {
            var x = _;
            if (y && k % 1) return "";
            var N = k < 0 || k === 0 && 1 / k < 0 ? (k = -k, "-") : c === "-" ? "" : c;
            if (v < 0) {
              var R = f.formatPrefix(k, p);
              k = R.scale(k), x = R.symbol + _;
            } else
              k *= v;
            k = g(k, p);
            var F = k.lastIndexOf("."), q, D;
            if (F < 0) {
              var A = C ? k.lastIndexOf("e") : -1;
              A < 0 ? (q = k, D = "") : (q = k.substring(0, A), D = k.substring(A));
            } else
              q = k.substring(0, F), D = e + k.substring(F + 1);
            !d && w && (q = o(q, 1 / 0));
            var T = b.length + q.length + D.length + (S ? 0 : N.length), P = T < m ? new Array(T = m - T + 1).join(s) : "";
            return S && (q = o(P + q, P.length ? m - D.length : 1 / 0)), N += b, k = q + D, (l === "<" ? N + k + P : l === ">" ? P + N + k : l === "^" ? P.substring(0, T >>= 1) + N + k + P.substring(T) : N + (S ? k : P + k)) + x;
          };
        };
      }
      var ta = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, zs = f.map({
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
          return (t = f.round(t, ki(t, e))).toFixed(Math.max(0, Math.min(20, ki(t * (1 + 1e-15), e))));
        }
      });
      function Ns(t) {
        return t + "";
      }
      var G = f.time = {}, Bt = Date;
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
        function r(l) {
          var c = t(l), h = o(c, 1);
          return l - c < h - l ? c : h;
        }
        function i(l) {
          return e(l = t(new Bt(l - 1)), 1), l;
        }
        function o(l, c) {
          return e(l = new Bt(+l), c), l;
        }
        function u(l, c, h) {
          var d = i(l), m = [];
          if (h > 1)
            for (; d < c; )
              n(d) % h || m.push(/* @__PURE__ */ new Date(+d)), e(d, 1);
          else
            for (; d < c; ) m.push(/* @__PURE__ */ new Date(+d)), e(d, 1);
          return m;
        }
        function a(l, c, h) {
          try {
            Bt = Ee;
            var d = new Ee();
            return d._ = l, u(d, c, h);
          } finally {
            Bt = Date;
          }
        }
        t.floor = t, t.round = r, t.ceil = i, t.offset = o, t.range = u;
        var s = t.utc = hr(t);
        return s.floor = s, s.round = hr(r), s.ceil = hr(i), s.offset = hr(o), s.range = a, t;
      }
      function hr(t) {
        return function(e, n) {
          try {
            Bt = Ee;
            var r = new Ee();
            return r._ = e, t(r, n)._;
          } finally {
            Bt = Date;
          }
        };
      }
      G.year = Ze(function(t) {
        return t = G.day(t), t.setMonth(0, 1), t;
      }, function(t, e) {
        t.setFullYear(t.getFullYear() + e);
      }, function(t) {
        return t.getFullYear();
      }), G.years = G.year.range, G.years.utc = G.year.utc.range, G.day = Ze(function(t) {
        var e = new Bt(2e3, 0);
        return e.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), e;
      }, function(t, e) {
        t.setDate(t.getDate() + e);
      }, function(t) {
        return t.getDate() - 1;
      }), G.days = G.day.range, G.days.utc = G.day.utc.range, G.dayOfYear = function(t) {
        var e = G.year(t);
        return Math.floor((t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, e) {
        e = 7 - e;
        var n = G[t] = Ze(function(r) {
          return (r = G.day(r)).setDate(r.getDate() - (r.getDay() + e) % 7), r;
        }, function(r, i) {
          r.setDate(r.getDate() + Math.floor(i) * 7);
        }, function(r) {
          var i = G.year(r).getDay();
          return Math.floor((G.dayOfYear(r) + (i + e) % 7) / 7) - (i !== e);
        });
        G[t + "s"] = n.range, G[t + "s"].utc = n.utc.range, G[t + "OfYear"] = function(r) {
          var i = G.year(r).getDay();
          return Math.floor((G.dayOfYear(r) + (i + e) % 7) / 7);
        };
      }), G.week = G.sunday, G.weeks = G.sunday.range, G.weeks.utc = G.sunday.utc.range, G.weekOfYear = G.sundayOfYear;
      function Ts(t) {
        var e = t.dateTime, n = t.date, r = t.time, i = t.periods, o = t.days, u = t.shortDays, a = t.months, s = t.shortMonths;
        function l(A) {
          var T = A.length;
          function P(z) {
            for (var L = [], j = -1, tt = 0, ct, kt, Et; ++j < T; )
              A.charCodeAt(j) === 37 && (L.push(A.slice(tt, j)), (kt = ea[ct = A.charAt(++j)]) != null && (ct = A.charAt(++j)), (Et = y[ct]) && (ct = Et(z, kt ?? (ct === "e" ? " " : "0"))), L.push(ct), tt = j + 1);
            return L.push(A.slice(tt, j)), L.join("");
          }
          return P.parse = function(z) {
            var L = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, j = c(L, A, z, 0);
            if (j != z.length) return null;
            "p" in L && (L.H = L.H % 12 + L.p * 12);
            var tt = L.Z != null && Bt !== Ee, ct = new (tt ? Ee : Bt)();
            return "j" in L ? ct.setFullYear(L.y, 0, L.j) : "W" in L || "U" in L ? ("w" in L || (L.w = "W" in L ? 1 : 0), ct.setFullYear(L.y, 0, 1), ct.setFullYear(L.y, 0, "W" in L ? (L.w + 6) % 7 + L.W * 7 - (ct.getDay() + 5) % 7 : L.w + L.U * 7 - (ct.getDay() + 6) % 7)) : ct.setFullYear(L.y, L.m, L.d), ct.setHours(L.H + (L.Z / 100 | 0), L.M + L.Z % 100, L.S, L.L), tt ? ct._ : ct;
          }, P.toString = function() {
            return A;
          }, P;
        }
        function c(A, T, P, z) {
          for (var L, j, tt, ct = 0, kt = T.length, Et = P.length; ct < kt; ) {
            if (z >= Et) return -1;
            if (L = T.charCodeAt(ct++), L === 37) {
              if (tt = T.charAt(ct++), j = C[tt in ea ? T.charAt(ct++) : tt], !j || (z = j(A, P, z)) < 0) return -1;
            } else if (L != P.charCodeAt(z++))
              return -1;
          }
          return z;
        }
        l.utc = function(A) {
          var T = l(A);
          function P(z) {
            try {
              Bt = Ee;
              var L = new Bt();
              return L._ = z, T(L);
            } finally {
              Bt = Date;
            }
          }
          return P.parse = function(z) {
            try {
              Bt = Ee;
              var L = T.parse(z);
              return L && L._;
            } finally {
              Bt = Date;
            }
          }, P.toString = T.toString, P;
        }, l.multi = l.utc.multi = Ys;
        var h = f.map(), d = dr(o), m = pr(o), w = dr(u), p = pr(u), g = dr(a), v = pr(a), b = dr(s), _ = pr(s);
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
            return Zt(A.getDate(), T, 2);
          },
          e: function(A, T) {
            return Zt(A.getDate(), T, 2);
          },
          H: function(A, T) {
            return Zt(A.getHours(), T, 2);
          },
          I: function(A, T) {
            return Zt(A.getHours() % 12 || 12, T, 2);
          },
          j: function(A, T) {
            return Zt(1 + G.dayOfYear(A), T, 3);
          },
          L: function(A, T) {
            return Zt(A.getMilliseconds(), T, 3);
          },
          m: function(A, T) {
            return Zt(A.getMonth() + 1, T, 2);
          },
          M: function(A, T) {
            return Zt(A.getMinutes(), T, 2);
          },
          p: function(A) {
            return i[+(A.getHours() >= 12)];
          },
          S: function(A, T) {
            return Zt(A.getSeconds(), T, 2);
          },
          U: function(A, T) {
            return Zt(G.sundayOfYear(A), T, 2);
          },
          w: function(A) {
            return A.getDay();
          },
          W: function(A, T) {
            return Zt(G.mondayOfYear(A), T, 2);
          },
          x: l(n),
          X: l(r),
          y: function(A, T) {
            return Zt(A.getFullYear() % 100, T, 2);
          },
          Y: function(A, T) {
            return Zt(A.getFullYear() % 1e4, T, 4);
          },
          Z: Hs,
          "%": function() {
            return "%";
          }
        }, C = {
          a: S,
          A: k,
          b: x,
          B: N,
          c: R,
          d: ra,
          e: ra,
          H: ia,
          I: ia,
          j: Os,
          L: js,
          m: Is,
          M: Bs,
          p: D,
          S: Us,
          U: Ls,
          w: Rs,
          W: Ps,
          x: F,
          X: q,
          y: Ds,
          Y: qs,
          Z: $s,
          "%": Gs
        };
        function S(A, T, P) {
          w.lastIndex = 0;
          var z = w.exec(T.slice(P));
          return z ? (A.w = p.get(z[0].toLowerCase()), P + z[0].length) : -1;
        }
        function k(A, T, P) {
          d.lastIndex = 0;
          var z = d.exec(T.slice(P));
          return z ? (A.w = m.get(z[0].toLowerCase()), P + z[0].length) : -1;
        }
        function x(A, T, P) {
          b.lastIndex = 0;
          var z = b.exec(T.slice(P));
          return z ? (A.m = _.get(z[0].toLowerCase()), P + z[0].length) : -1;
        }
        function N(A, T, P) {
          g.lastIndex = 0;
          var z = g.exec(T.slice(P));
          return z ? (A.m = v.get(z[0].toLowerCase()), P + z[0].length) : -1;
        }
        function R(A, T, P) {
          return c(A, y.c.toString(), T, P);
        }
        function F(A, T, P) {
          return c(A, y.x.toString(), T, P);
        }
        function q(A, T, P) {
          return c(A, y.X.toString(), T, P);
        }
        function D(A, T, P) {
          var z = h.get(T.slice(P, P += 2).toLowerCase());
          return z == null ? -1 : (A.p = z, P);
        }
        return l;
      }
      var ea = {
        "-": "",
        _: " ",
        0: "0"
      }, Pt = /^\s*\d+/, na = /^%/;
      function Zt(t, e, n) {
        var r = t < 0 ? "-" : "", i = (r ? -t : t) + "", o = i.length;
        return r + (o < n ? new Array(n - o + 1).join(e) + i : i);
      }
      function dr(t) {
        return new RegExp("^(?:" + t.map(f.requote).join("|") + ")", "i");
      }
      function pr(t) {
        for (var e = new bt(), n = -1, r = t.length; ++n < r; ) e.set(t[n].toLowerCase(), n);
        return e;
      }
      function Rs(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 1));
        return r ? (t.w = +r[0], n + r[0].length) : -1;
      }
      function Ls(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n));
        return r ? (t.U = +r[0], n + r[0].length) : -1;
      }
      function Ps(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n));
        return r ? (t.W = +r[0], n + r[0].length) : -1;
      }
      function qs(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 4));
        return r ? (t.y = +r[0], n + r[0].length) : -1;
      }
      function Ds(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.y = Fs(+r[0]), n + r[0].length) : -1;
      }
      function $s(t, e, n) {
        return /^[+-]\d{4}$/.test(e = e.slice(n, n + 5)) ? (t.Z = -e, n + 5) : -1;
      }
      function Fs(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function Is(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.m = r[0] - 1, n + r[0].length) : -1;
      }
      function ra(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.d = +r[0], n + r[0].length) : -1;
      }
      function Os(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 3));
        return r ? (t.j = +r[0], n + r[0].length) : -1;
      }
      function ia(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.H = +r[0], n + r[0].length) : -1;
      }
      function Bs(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.M = +r[0], n + r[0].length) : -1;
      }
      function Us(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.S = +r[0], n + r[0].length) : -1;
      }
      function js(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 3));
        return r ? (t.L = +r[0], n + r[0].length) : -1;
      }
      function Hs(t) {
        var e = t.getTimezoneOffset(), n = e > 0 ? "-" : "+", r = B(e) / 60 | 0, i = B(e) % 60;
        return n + Zt(r, "0", 2) + Zt(i, "0", 2);
      }
      function Gs(t, e, n) {
        na.lastIndex = 0;
        var r = na.exec(e.slice(n, n + 1));
        return r ? n + r[0].length : -1;
      }
      function Ys(t) {
        for (var e = t.length, n = -1; ++n < e; ) t[n][0] = this(t[n][0]);
        return function(r) {
          for (var i = 0, o = t[i]; !o[1](r); ) o = t[++i];
          return o[0](r);
        };
      }
      f.locale = function(t) {
        return {
          numberFormat: As(t),
          timeFormat: Ts(t)
        };
      };
      var oa = f.locale({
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
      f.format = oa.numberFormat, f.geo = {};
      function Si() {
      }
      Si.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          aa(t, this.t, gr), aa(gr.s, this.s, this), this.s ? this.t += gr.t : this.s = gr.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var gr = new Si();
      function aa(t, e, n) {
        var r = n.s = t + e, i = r - t, o = r - i;
        n.t = t - o + (e - i);
      }
      f.geo.stream = function(t, e) {
        t && ua.hasOwnProperty(t.type) ? ua[t.type](t, e) : mr(t, e);
      };
      function mr(t, e) {
        t && sa.hasOwnProperty(t.type) && sa[t.type](t, e);
      }
      var ua = {
        Feature: function(t, e) {
          mr(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var n = t.features, r = -1, i = n.length; ++r < i; ) mr(n[r].geometry, e);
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
          Ci(t.coordinates, e, 0);
        },
        MultiLineString: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) Ci(n[r], e, 0);
        },
        Polygon: function(t, e) {
          la(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) la(n[r], e);
        },
        GeometryCollection: function(t, e) {
          for (var n = t.geometries, r = -1, i = n.length; ++r < i; ) mr(n[r], e);
        }
      };
      function Ci(t, e, n) {
        var r = -1, i = t.length - n, o;
        for (e.lineStart(); ++r < i; ) o = t[r], e.point(o[0], o[1], o[2]);
        e.lineEnd();
      }
      function la(t, e) {
        var n = -1, r = t.length;
        for (e.polygonStart(); ++n < r; ) Ci(t[n], e, 1);
        e.polygonEnd();
      }
      f.geo.area = function(t) {
        return vr = 0, f.geo.stream(t, re), vr;
      };
      var vr, Qe = new Si(), re = {
        sphere: function() {
          vr += 4 * lt;
        },
        point: ot,
        lineStart: ot,
        lineEnd: ot,
        polygonStart: function() {
          Qe.reset(), re.lineStart = Vs;
        },
        polygonEnd: function() {
          var t = 2 * Qe;
          vr += t < 0 ? 4 * lt + t : t, re.lineStart = re.lineEnd = re.point = ot;
        }
      };
      function Vs() {
        var t, e, n, r, i;
        re.point = function(u, a) {
          re.point = o, n = (t = u) * ut, r = Math.cos(a = (e = a) * ut / 2 + lt / 4), i = Math.sin(a);
        };
        function o(u, a) {
          u *= ut, a = a * ut / 2 + lt / 4;
          var s = u - n, l = s >= 0 ? 1 : -1, c = l * s, h = Math.cos(a), d = Math.sin(a), m = i * d, w = r * h + m * Math.cos(c), p = m * l * Math.sin(c);
          Qe.add(Math.atan2(p, w)), n = u, r = h, i = d;
        }
        re.lineEnd = function() {
          o(t, e);
        };
      }
      function Ke(t) {
        var e = t[0], n = t[1], r = Math.cos(n);
        return [r * Math.cos(e), r * Math.sin(e), Math.sin(n)];
      }
      function _r(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
      }
      function vn(t, e) {
        return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
      }
      function Ei(t, e) {
        t[0] += e[0], t[1] += e[1], t[2] += e[2];
      }
      function yr(t, e) {
        return [t[0] * e, t[1] * e, t[2] * e];
      }
      function wr(t) {
        var e = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= e, t[1] /= e, t[2] /= e;
      }
      function br(t) {
        return [Math.atan2(t[1], t[0]), Pe(t[2])];
      }
      function Mr(t, e) {
        return B(t[0] - e[0]) < O && B(t[1] - e[1]) < O;
      }
      f.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, n, r, i, o, u, a, s, l, c, h = {
          point: d,
          lineStart: w,
          lineEnd: p,
          polygonStart: function() {
            h.point = g, h.lineStart = v, h.lineEnd = b, s = 0, re.polygonStart();
          },
          polygonEnd: function() {
            re.polygonEnd(), h.point = d, h.lineStart = w, h.lineEnd = p, Qe < 0 ? (t = -(n = 180), e = -(r = 90)) : s > O ? r = 90 : s < -O && (e = -90), c[0] = t, c[1] = n;
          }
        };
        function d(S, k) {
          l.push(c = [t = S, n = S]), k < e && (e = k), k > r && (r = k);
        }
        function m(S, k) {
          var x = Ke([S * ut, k * ut]);
          if (a) {
            var N = vn(a, x), R = [N[1], -N[0], 0], F = vn(R, N);
            wr(F), F = br(F);
            var q = S - i, D = q > 0 ? 1 : -1, A = F[0] * zt * D, T = B(q) > 180;
            if (T ^ (D * i < A && A < D * S)) {
              var P = F[1] * zt;
              P > r && (r = P);
            } else if (A = (A + 360) % 360 - 180, T ^ (D * i < A && A < D * S)) {
              var P = -F[1] * zt;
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
          c[0] = t, c[1] = n, h.point = d, a = null;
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
          g(o, u), re.lineEnd(), B(s) > O && (t = -(n = 180)), c[0] = t, c[1] = n, a = null;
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
          r = n = -(t = e = 1 / 0), l = [], f.geo.stream(S, h);
          var k = l.length;
          if (k) {
            l.sort(y);
            for (var x = 1, N = l[0], R, F = [N]; x < k; ++x)
              R = l[x], C(R[0], N) || C(R[1], N) ? (_(N[0], R[1]) > _(N[0], N[1]) && (N[1] = R[1]), _(R[0], N[1]) > _(N[0], N[1]) && (N[0] = R[0])) : F.push(N = R);
            for (var q = -1 / 0, D, k = F.length - 1, x = 0, N = F[k], R; x <= k; N = R, ++x)
              R = F[x], (D = _(N[1], R[0])) > q && (q = D, t = R[0], n = N[1]);
          }
          return l = c = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, r]];
        };
      })(), f.geo.centroid = function(t) {
        Dn = xr = Je = tn = ze = qe = De = be = _n = yn = $e = 0, f.geo.stream(t, ce);
        var e = _n, n = yn, r = $e, i = e * e + n * n + r * r;
        return i < tr && (e = qe, n = De, r = be, xr < O && (e = Je, n = tn, r = ze), i = e * e + n * n + r * r, i < tr) ? [NaN, NaN] : [Math.atan2(n, e) * zt, Pe(r / Math.sqrt(i)) * zt];
      };
      var Dn, xr, Je, tn, ze, qe, De, be, _n, yn, $e, ce = {
        sphere: ot,
        point: Ai,
        lineStart: ca,
        lineEnd: fa,
        polygonStart: function() {
          ce.lineStart = Xs;
        },
        polygonEnd: function() {
          ce.lineStart = ca;
        }
      };
      function Ai(t, e) {
        t *= ut;
        var n = Math.cos(e *= ut);
        $n(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function $n(t, e, n) {
        ++Dn, Je += (t - Je) / Dn, tn += (e - tn) / Dn, ze += (n - ze) / Dn;
      }
      function ca() {
        var t, e, n;
        ce.point = function(i, o) {
          i *= ut;
          var u = Math.cos(o *= ut);
          t = u * Math.cos(i), e = u * Math.sin(i), n = Math.sin(o), ce.point = r, $n(t, e, n);
        };
        function r(i, o) {
          i *= ut;
          var u = Math.cos(o *= ut), a = u * Math.cos(i), s = u * Math.sin(i), l = Math.sin(o), c = Math.atan2(Math.sqrt((c = e * l - n * s) * c + (c = n * a - t * l) * c + (c = t * s - e * a) * c), t * a + e * s + n * l);
          xr += c, qe += c * (t + (t = a)), De += c * (e + (e = s)), be += c * (n + (n = l)), $n(t, e, n);
        }
      }
      function fa() {
        ce.point = Ai;
      }
      function Xs() {
        var t, e, n, r, i;
        ce.point = function(u, a) {
          t = u, e = a, ce.point = o, u *= ut;
          var s = Math.cos(a *= ut);
          n = s * Math.cos(u), r = s * Math.sin(u), i = Math.sin(a), $n(n, r, i);
        }, ce.lineEnd = function() {
          o(t, e), ce.lineEnd = fa, ce.point = Ai;
        };
        function o(u, a) {
          u *= ut;
          var s = Math.cos(a *= ut), l = s * Math.cos(u), c = s * Math.sin(u), h = Math.sin(a), d = r * h - i * c, m = i * l - n * h, w = n * c - r * l, p = Math.sqrt(d * d + m * m + w * w), g = n * l + r * c + i * h, v = p && -$o(g) / p, b = Math.atan2(p, g);
          _n += v * d, yn += v * m, $e += v * w, xr += b, qe += b * (n + (n = l)), De += b * (r + (r = c)), be += b * (i + (i = h)), $n(n, r, i);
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
      function Fn() {
        return !0;
      }
      function da(t, e, n, r, i) {
        var o = [], u = [];
        if (t.forEach(function(p) {
          if (!((g = p.length - 1) <= 0)) {
            var g, v = p[0], b = p[g];
            if (Mr(v, b)) {
              i.lineStart();
              for (var _ = 0; _ < g; ++_) i.point((v = p[_])[0], v[1]);
              i.lineEnd();
              return;
            }
            var y = new kr(v, p, null, !0), C = new kr(v, null, y, !1);
            y.o = C, o.push(y), u.push(C), y = new kr(b, p, null, !1), C = new kr(b, null, y, !0), y.o = C, o.push(y), u.push(C);
          }
        }), u.sort(e), pa(o), pa(u), !!o.length) {
          for (var a = 0, s = n, l = u.length; a < l; ++a)
            u[a].e = s = !s;
          for (var c = o[0], h, d; ; ) {
            for (var m = c, w = !0; m.v; ) if ((m = m.n) === c) return;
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
            point: l,
            lineStart: h,
            lineEnd: d,
            polygonStart: function() {
              s.point = _, s.lineStart = y, s.lineEnd = C, m = [], v = [];
            },
            polygonEnd: function() {
              s.point = l, s.lineStart = h, s.lineEnd = d, m = f.merge(m);
              var S = tl(a, v);
              m.length ? (g || (o.polygonStart(), g = !0), da(m, Zs, S, n, o)) : S && (g || (o.polygonStart(), g = !0), o.lineStart(), n(null, null, 1, o), o.lineEnd()), g && (o.polygonEnd(), g = !1), m = v = null;
            },
            sphere: function() {
              o.polygonStart(), o.lineStart(), n(null, null, 1, o), o.lineEnd(), o.polygonEnd();
            }
          };
          function l(S, k) {
            var x = i(S, k);
            t(S = x[0], k = x[1]) && o.point(S, k);
          }
          function c(S, k) {
            var x = i(S, k);
            u.point(x[0], x[1]);
          }
          function h() {
            s.point = c, u.lineStart();
          }
          function d() {
            s.point = l, u.lineEnd();
          }
          var m, w = ma(), p = e(w), g = !1, v, b;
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
            var S = p.clean(), k = w.buffer(), x, N = k.length;
            if (b.pop(), v.push(b), b = null, !!N) {
              if (S & 1) {
                x = k[0];
                var N = x.length - 1, R = -1, F;
                if (N > 0) {
                  for (g || (o.polygonStart(), g = !0), o.lineStart(); ++R < N; ) o.point((F = x[R])[0], F[1]);
                  o.lineEnd();
                }
                return;
              }
              N > 1 && S & 2 && k.push(k.pop().concat(k.shift())), m.push(k.filter(Ws));
            }
          }
          return s;
        };
      }
      function Ws(t) {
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
          lineEnd: ot,
          buffer: function() {
            var n = t;
            return t = [], e = null, n;
          },
          rejoin: function() {
            t.length > 1 && t.push(t.pop().concat(t.shift()));
          }
        };
      }
      function Zs(t, e) {
        return ((t = t.x)[0] < 0 ? t[1] - Lt - O : Lt - t[1]) - ((e = e.x)[0] < 0 ? e[1] - Lt - O : Lt - e[1]);
      }
      var va = ga(Fn, Qs, Js, [-lt, -lt / 2]);
      function Qs(t) {
        var e = NaN, n = NaN, r = NaN, i;
        return {
          lineStart: function() {
            t.lineStart(), i = 1;
          },
          point: function(o, u) {
            var a = o > 0 ? lt : -lt, s = B(o - e);
            B(s - lt) < O ? (t.point(e, n = (n + u) / 2 > 0 ? Lt : -Lt), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), t.point(o, n), i = 0) : r !== a && s >= lt && (B(e - r) < O && (e -= r * O), B(o - a) < O && (o -= a * O), n = Ks(e, n, o, u), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), i = 0), t.point(e = o, n = u), r = a;
          },
          lineEnd: function() {
            t.lineEnd(), e = n = NaN;
          },
          clean: function() {
            return 2 - i;
          }
        };
      }
      function Ks(t, e, n, r) {
        var i, o, u = Math.sin(t - n);
        return B(u) > O ? Math.atan((Math.sin(e) * (o = Math.cos(r)) * Math.sin(n) - Math.sin(r) * (i = Math.cos(e)) * Math.sin(t)) / (i * o * u)) : (e + r) / 2;
      }
      function Js(t, e, n, r) {
        var i;
        if (t == null)
          i = n * Lt, r.point(-lt, i), r.point(0, i), r.point(lt, i), r.point(lt, 0), r.point(lt, -i), r.point(0, -i), r.point(-lt, -i), r.point(-lt, 0), r.point(-lt, i);
        else if (B(t[0] - e[0]) > O) {
          var o = t[0] < e[0] ? lt : -lt;
          i = n * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
        } else
          r.point(e[0], e[1]);
      }
      function tl(t, e) {
        var n = t[0], r = t[1], i = [Math.sin(n), -Math.cos(n), 0], o = 0, u = 0;
        Qe.reset();
        for (var a = 0, s = e.length; a < s; ++a) {
          var l = e[a], c = l.length;
          if (c)
            for (var h = l[0], d = h[0], m = h[1] / 2 + lt / 4, w = Math.sin(m), p = Math.cos(m), g = 1; ; ) {
              g === c && (g = 0), t = l[g];
              var v = t[0], b = t[1] / 2 + lt / 4, _ = Math.sin(b), y = Math.cos(b), C = v - d, S = C >= 0 ? 1 : -1, k = S * C, x = k > lt, N = w * _;
              if (Qe.add(Math.atan2(N * S * Math.sin(k), p * y + N * Math.cos(k))), o += x ? C + S * ne : C, x ^ d >= n ^ v >= n) {
                var R = vn(Ke(h), Ke(t));
                wr(R);
                var F = vn(i, R);
                wr(F);
                var q = (x ^ C >= 0 ? -1 : 1) * Pe(F[2]);
                (r > q || r === q && (R[0] || R[1])) && (u += x ^ C >= 0 ? 1 : -1);
              }
              if (!g++) break;
              d = v, w = _, p = y, h = t;
            }
        }
        return (o < -O || o < O && Qe < -O) ^ u & 1;
      }
      function el(t) {
        var e = Math.cos(t), n = e > 0, r = B(e) > O, i = Pi(t, 6 * ut);
        return ga(o, u, i, n ? [0, -t] : [-lt, t - lt]);
        function o(l, c) {
          return Math.cos(l) * Math.cos(c) > e;
        }
        function u(l) {
          var c, h, d, m, w;
          return {
            lineStart: function() {
              m = d = !1, w = 1;
            },
            point: function(p, g) {
              var v = [p, g], b, _ = o(p, g), y = n ? _ ? 0 : s(p, g) : _ ? s(p + (p < 0 ? lt : -lt), g) : 0;
              if (!c && (m = d = _) && l.lineStart(), _ !== d && (b = a(c, v), (Mr(c, b) || Mr(v, b)) && (v[0] += O, v[1] += O, _ = o(v[0], v[1]))), _ !== d)
                w = 0, _ ? (l.lineStart(), b = a(v, c), l.point(b[0], b[1])) : (b = a(c, v), l.point(b[0], b[1]), l.lineEnd()), c = b;
              else if (r && c && n ^ _) {
                var C;
                !(y & h) && (C = a(v, c, !0)) && (w = 0, n ? (l.lineStart(), l.point(C[0][0], C[0][1]), l.point(C[1][0], C[1][1]), l.lineEnd()) : (l.point(C[1][0], C[1][1]), l.lineEnd(), l.lineStart(), l.point(C[0][0], C[0][1])));
              }
              _ && (!c || !Mr(c, v)) && l.point(v[0], v[1]), c = v, d = _, h = y;
            },
            lineEnd: function() {
              d && l.lineEnd(), c = null;
            },
            clean: function() {
              return w | (m && d) << 1;
            }
          };
        }
        function a(l, c, h) {
          var d = Ke(l), m = Ke(c), w = [1, 0, 0], p = vn(d, m), g = _r(p, p), v = p[0], b = g - v * v;
          if (!b) return !h && l;
          var _ = e * g / b, y = -e * v / b, C = vn(w, p), S = yr(w, _), k = yr(p, y);
          Ei(S, k);
          var x = C, N = _r(S, x), R = _r(x, x), F = N * N - R * (_r(S, S) - 1);
          if (!(F < 0)) {
            var q = Math.sqrt(F), D = yr(x, (-N - q) / R);
            if (Ei(D, S), D = br(D), !h) return D;
            var A = l[0], T = c[0], P = l[1], z = c[1], L;
            T < A && (L = A, A = T, T = L);
            var j = T - A, tt = B(j - lt) < O, ct = tt || j < O;
            if (!tt && z < P && (L = P, P = z, z = L), ct ? tt ? P + z > 0 ^ D[1] < (B(D[0] - A) < O ? P : z) : P <= D[1] && D[1] <= z : j > lt ^ (A <= D[0] && D[0] <= T)) {
              var kt = yr(x, (-N + q) / R);
              return Ei(kt, S), [D, br(kt)];
            }
          }
        }
        function s(l, c) {
          var h = n ? t : lt - t, d = 0;
          return l < -h ? d |= 1 : l > h && (d |= 2), c < -h ? d |= 4 : c > h && (d |= 8), d;
        }
      }
      function _a(t, e, n, r) {
        return function(i) {
          var o = i.a, u = i.b, a = o.x, s = o.y, l = u.x, c = u.y, h = 0, d = 1, m = l - a, w = c - s, p;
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
      var Sr = 1e9;
      f.geo.clipExtent = function() {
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
          var s = a, l = ma(), c = _a(t, e, n, r), h, d, m, w = {
            point: b,
            lineStart: F,
            lineEnd: q,
            polygonStart: function() {
              a = l, h = [], d = [], R = !0;
            },
            polygonEnd: function() {
              a = s, h = f.merge(h);
              var A = p([t, r]), T = R && A, P = h.length;
              (T || P) && (a.polygonStart(), T && (a.lineStart(), g(null, null, 1, a), a.lineEnd()), P && da(h, o, A, g, a), a.polygonEnd()), h = d = m = null;
            }
          };
          function p(A) {
            for (var T = 0, P = d.length, z = A[1], L = 0; L < P; ++L)
              for (var j = 1, tt = d[L], ct = tt.length, kt = tt[0], Et; j < ct; ++j)
                Et = tt[j], kt[1] <= z ? Et[1] > z && li(kt, Et, A) > 0 && ++T : Et[1] <= z && li(kt, Et, A) < 0 && --T, kt = Et;
            return T !== 0;
          }
          function g(A, T, P, z) {
            var L = 0, j = 0;
            if (A == null || (L = i(A, P)) !== (j = i(T, P)) || u(A, T) < 0 ^ P > 0)
              do
                z.point(L === 0 || L === 3 ? t : n, L > 1 ? r : e);
              while ((L = (L + P + 4) % 4) !== j);
            else
              z.point(T[0], T[1]);
          }
          function v(A, T) {
            return t <= A && A <= n && e <= T && T <= r;
          }
          function b(A, T) {
            v(A, T) && a.point(A, T);
          }
          var _, y, C, S, k, x, N, R;
          function F() {
            w.point = D, d && d.push(m = []), N = !0, x = !1, S = k = NaN;
          }
          function q() {
            h && (D(_, y), C && x && l.rejoin(), h.push(l.buffer())), w.point = b, x && a.lineEnd();
          }
          function D(A, T) {
            A = Math.max(-Sr, Math.min(Sr, A)), T = Math.max(-Sr, Math.min(Sr, T));
            var P = v(A, T);
            if (d && m.push([A, T]), N)
              _ = A, y = T, C = P, N = !1, P && (a.lineStart(), a.point(A, T));
            else if (P && x) a.point(A, T);
            else {
              var z = {
                a: {
                  x: S,
                  y: k
                },
                b: {
                  x: A,
                  y: T
                }
              };
              c(z) ? (x || (a.lineStart(), a.point(z.a.x, z.a.y)), a.point(z.b.x, z.b.y), P || a.lineEnd(), R = !1) : P && (a.lineStart(), a.point(A, T), R = !1);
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
          var l = i(a, 1), c = i(s, 1);
          return l !== c ? l - c : l === 0 ? s[1] - a[1] : l === 1 ? a[0] - s[0] : l === 2 ? a[1] - s[1] : s[0] - a[0];
        }
      }
      function zi(t) {
        var e = 0, n = lt / 3, r = Ri(t), i = r(e, n);
        return i.parallels = function(o) {
          return arguments.length ? r(e = o[0] * lt / 180, n = o[1] * lt / 180) : [e / lt * 180, n / lt * 180];
        }, i;
      }
      function wa(t, e) {
        var n = Math.sin(t), r = (n + Math.sin(e)) / 2, i = 1 + n * (2 * r - n), o = Math.sqrt(i) / r;
        function u(a, s) {
          var l = Math.sqrt(i - 2 * r * Math.sin(s)) / r;
          return [l * Math.sin(a *= r), o - l * Math.cos(a)];
        }
        return u.invert = function(a, s) {
          var l = o - s;
          return [Math.atan2(a, l) / r, Pe((i - (a * a + l * l) * r * r) / (2 * r))];
        }, u;
      }
      (f.geo.conicEqualArea = function() {
        return zi(wa);
      }).raw = wa, f.geo.albers = function() {
        return f.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
      }, f.geo.albersUsa = function() {
        var t = f.geo.albers(), e = f.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), n = f.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), r, i = {
          point: function(l, c) {
            r = [l, c];
          }
        }, o, u, a;
        function s(l) {
          var c = l[0], h = l[1];
          return r = null, o(c, h), r || (u(c, h), r) || a(c, h), r;
        }
        return s.invert = function(l) {
          var c = t.scale(), h = t.translate(), d = (l[0] - h[0]) / c, m = (l[1] - h[1]) / c;
          return (m >= 0.12 && m < 0.234 && d >= -0.425 && d < -0.214 ? e : m >= 0.166 && m < 0.234 && d >= -0.214 && d < -0.115 ? n : t).invert(l);
        }, s.stream = function(l) {
          var c = t.stream(l), h = e.stream(l), d = n.stream(l);
          return {
            point: function(m, w) {
              c.point(m, w), h.point(m, w), d.point(m, w);
            },
            sphere: function() {
              c.sphere(), h.sphere(), d.sphere();
            },
            lineStart: function() {
              c.lineStart(), h.lineStart(), d.lineStart();
            },
            lineEnd: function() {
              c.lineEnd(), h.lineEnd(), d.lineEnd();
            },
            polygonStart: function() {
              c.polygonStart(), h.polygonStart(), d.polygonStart();
            },
            polygonEnd: function() {
              c.polygonEnd(), h.polygonEnd(), d.polygonEnd();
            }
          };
        }, s.precision = function(l) {
          return arguments.length ? (t.precision(l), e.precision(l), n.precision(l), s) : t.precision();
        }, s.scale = function(l) {
          return arguments.length ? (t.scale(l), e.scale(l * 0.35), n.scale(l), s.translate(t.translate())) : t.scale();
        }, s.translate = function(l) {
          if (!arguments.length) return t.translate();
          var c = t.scale(), h = +l[0], d = +l[1];
          return o = t.translate(l).clipExtent([[h - 0.455 * c, d - 0.238 * c], [h + 0.455 * c, d + 0.238 * c]]).stream(i).point, u = e.translate([h - 0.307 * c, d + 0.201 * c]).clipExtent([[h - 0.425 * c + O, d + 0.12 * c + O], [h - 0.214 * c - O, d + 0.234 * c - O]]).stream(i).point, a = n.translate([h - 0.205 * c, d + 0.212 * c]).clipExtent([[h - 0.214 * c + O, d + 0.166 * c + O], [h - 0.115 * c - O, d + 0.234 * c - O]]).stream(i).point, s;
        }, s.scale(1070);
      };
      var Ni, Ti, Fe = {
        point: ot,
        lineStart: ot,
        lineEnd: ot,
        polygonStart: function() {
          Ti = 0, Fe.lineStart = nl;
        },
        polygonEnd: function() {
          Fe.lineStart = Fe.lineEnd = Fe.point = ot, Ni += B(Ti / 2);
        }
      };
      function nl() {
        var t, e, n, r;
        Fe.point = function(o, u) {
          Fe.point = i, t = n = o, e = r = u;
        };
        function i(o, u) {
          Ti += r * o - n * u, n = o, r = u;
        }
        Fe.lineEnd = function() {
          i(t, e);
        };
      }
      var Cr, Er, Ar, zr, rl = {
        point: il,
        lineStart: ot,
        lineEnd: ot,
        polygonStart: ot,
        polygonEnd: ot
      };
      function il(t, e) {
        t < Cr && (Cr = t), t > Ar && (Ar = t), e < Er && (Er = e), e > zr && (zr = e);
      }
      function ol() {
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
      function ba(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var fe = {
        point: en,
        lineStart: Ma,
        lineEnd: xa,
        polygonStart: function() {
          fe.lineStart = al;
        },
        polygonEnd: function() {
          fe.point = en, fe.lineStart = Ma, fe.lineEnd = xa;
        }
      };
      function en(t, e) {
        Je += t, tn += e, ++ze;
      }
      function Ma() {
        var t, e;
        fe.point = function(r, i) {
          fe.point = n, en(t = r, e = i);
        };
        function n(r, i) {
          var o = r - t, u = i - e, a = Math.sqrt(o * o + u * u);
          qe += a * (t + r) / 2, De += a * (e + i) / 2, be += a, en(t = r, e = i);
        }
      }
      function xa() {
        fe.point = en;
      }
      function al() {
        var t, e, n, r;
        fe.point = function(o, u) {
          fe.point = i, en(t = n = o, e = r = u);
        };
        function i(o, u) {
          var a = o - n, s = u - r, l = Math.sqrt(a * a + s * s);
          qe += l * (n + o) / 2, De += l * (r + u) / 2, be += l, l = r * o - n * u, _n += l * (n + o), yn += l * (r + u), $e += l * 3, en(n = o, r = u);
        }
        fe.lineEnd = function() {
          i(t, e);
        };
      }
      function ul(t) {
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
          result: ot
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
      function ka(t) {
        var e = 0.5, n = Math.cos(30 * ut), r = 16;
        function i(s) {
          return (r ? u : o)(s);
        }
        function o(s) {
          return Ca(s, function(l, c) {
            l = t(l, c), s.point(l[0], l[1]);
          });
        }
        function u(s) {
          var l, c, h, d, m, w, p, g, v, b, _, y, C = {
            point: S,
            lineStart: k,
            lineEnd: N,
            polygonStart: function() {
              s.polygonStart(), C.lineStart = R;
            },
            polygonEnd: function() {
              s.polygonEnd(), C.lineStart = k;
            }
          };
          function S(D, A) {
            D = t(D, A), s.point(D[0], D[1]);
          }
          function k() {
            g = NaN, C.point = x, s.lineStart();
          }
          function x(D, A) {
            var T = Ke([D, A]), P = t(D, A);
            a(g, v, p, b, _, y, g = P[0], v = P[1], p = D, b = T[0], _ = T[1], y = T[2], r, s), s.point(g, v);
          }
          function N() {
            C.point = S, s.lineEnd();
          }
          function R() {
            k(), C.point = F, C.lineEnd = q;
          }
          function F(D, A) {
            x(l = D, A), c = g, h = v, d = b, m = _, w = y, C.point = x;
          }
          function q() {
            a(g, v, p, b, _, y, c, h, l, d, m, w, r, s), C.lineEnd = N, N();
          }
          return C;
        }
        function a(s, l, c, h, d, m, w, p, g, v, b, _, y, C) {
          var S = w - s, k = p - l, x = S * S + k * k;
          if (x > 4 * e && y--) {
            var N = h + v, R = d + b, F = m + _, q = Math.sqrt(N * N + R * R + F * F), D = Math.asin(F /= q), A = B(B(F) - 1) < O || B(c - g) < O ? (c + g) / 2 : Math.atan2(R, N), T = t(A, D), P = T[0], z = T[1], L = P - s, j = z - l, tt = k * L - S * j;
            (tt * tt / x > e || B((S * L + k * j) / x - 0.5) > 0.3 || h * v + d * b + m * _ < n) && (a(s, l, c, h, d, m, P, z, A, N /= q, R /= q, F, y, C), C.point(P, z), a(P, z, A, N, R, F, w, p, g, v, b, _, y, C));
          }
        }
        return i.precision = function(s) {
          return arguments.length ? (r = (e = s * s) > 0 && 16, i) : Math.sqrt(e);
        }, i;
      }
      f.geo.path = function() {
        var t = 4.5, e, n, r, i, o;
        function u(s) {
          return s && (typeof t == "function" && i.pointRadius(+t.apply(this, arguments)), (!o || !o.valid) && (o = r(i)), f.geo.stream(s, o)), i.result();
        }
        u.area = function(s) {
          return Ni = 0, f.geo.stream(s, r(Fe)), Ni;
        }, u.centroid = function(s) {
          return Je = tn = ze = qe = De = be = _n = yn = $e = 0, f.geo.stream(s, r(fe)), $e ? [_n / $e, yn / $e] : be ? [qe / be, De / be] : ze ? [Je / ze, tn / ze] : [NaN, NaN];
        }, u.bounds = function(s) {
          return Ar = zr = -(Cr = Er = 1 / 0), f.geo.stream(s, r(rl)), [[Cr, Er], [Ar, zr]];
        }, u.projection = function(s) {
          return arguments.length ? (r = (e = s) ? s.stream || sl(s) : Tt, a()) : e;
        }, u.context = function(s) {
          return arguments.length ? (i = (n = s) == null ? new ol() : new ul(s), typeof t != "function" && i.pointRadius(t), a()) : n;
        }, u.pointRadius = function(s) {
          return arguments.length ? (t = typeof s == "function" ? s : (i.pointRadius(+s), +s), u) : t;
        };
        function a() {
          return o = null, u;
        }
        return u.projection(f.geo.albersUsa()).context(null);
      };
      function sl(t) {
        var e = ka(function(n, r) {
          return t([n * zt, r * zt]);
        });
        return function(n) {
          return Ea(e(n));
        };
      }
      f.geo.transform = function(t) {
        return {
          stream: function(e) {
            var n = new Sa(e);
            for (var r in t) n[r] = t[r];
            return n;
          }
        };
      };
      function Sa(t) {
        this.stream = t;
      }
      Sa.prototype = {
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
      f.geo.projection = Ie, f.geo.projectionMutator = Ri;
      function Ie(t) {
        return Ri(function() {
          return t;
        })();
      }
      function Ri(t) {
        var e, n, r, i = ka(function(x, N) {
          return x = e(x, N), [x[0] * o + m, w - x[1] * o];
        }), o = 150, u = 480, a = 250, s = 0, l = 0, c = 0, h = 0, d = 0, m, w, p = va, g = Tt, v = null, b = null, _;
        function y(x) {
          return x = r(x[0] * ut, x[1] * ut), [x[0] * o + m, w - x[1] * o];
        }
        function C(x) {
          return x = r.invert((x[0] - m) / o, (w - x[1]) / o), x && [x[0] * zt, x[1] * zt];
        }
        y.stream = function(x) {
          return _ && (_.valid = !1), _ = Ea(p(n, i(g(x)))), _.valid = !0, _;
        }, y.clipAngle = function(x) {
          return arguments.length ? (p = x == null ? (v = x, va) : el((v = +x) * ut), k()) : v;
        }, y.clipExtent = function(x) {
          return arguments.length ? (b = x, g = x ? ya(x[0][0], x[0][1], x[1][0], x[1][1]) : Tt, k()) : b;
        }, y.scale = function(x) {
          return arguments.length ? (o = +x, S()) : o;
        }, y.translate = function(x) {
          return arguments.length ? (u = +x[0], a = +x[1], S()) : [u, a];
        }, y.center = function(x) {
          return arguments.length ? (s = x[0] % 360 * ut, l = x[1] % 360 * ut, S()) : [s * zt, l * zt];
        }, y.rotate = function(x) {
          return arguments.length ? (c = x[0] % 360 * ut, h = x[1] % 360 * ut, d = x.length > 2 ? x[2] % 360 * ut : 0, S()) : [c * zt, h * zt, d * zt];
        }, f.rebind(y, i, "precision");
        function S() {
          r = ha(n = Li(c, h, d), e);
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
      function Ea(t) {
        return Ca(t, function(e, n) {
          t.point(e * ut, n * ut);
        });
      }
      function In(t, e) {
        return [t, e];
      }
      (f.geo.equirectangular = function() {
        return Ie(In);
      }).raw = In.invert = In, f.geo.rotation = function(t) {
        t = Li(t[0] % 360 * ut, t[1] * ut, t.length > 2 ? t[2] * ut : 0);
        function e(n) {
          return n = t(n[0] * ut, n[1] * ut), n[0] *= zt, n[1] *= zt, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * ut, n[1] * ut), n[0] *= zt, n[1] *= zt, n;
        }, e;
      };
      function Aa(t, e) {
        return [t > lt ? t - ne : t < -lt ? t + ne : t, e];
      }
      Aa.invert = In;
      function Li(t, e, n) {
        return t ? e || n ? ha(Na(t), Ta(e, n)) : Na(t) : e || n ? Ta(e, n) : Aa;
      }
      function za(t) {
        return function(e, n) {
          return e += t, [e > lt ? e - ne : e < -lt ? e + ne : e, n];
        };
      }
      function Na(t) {
        var e = za(t);
        return e.invert = za(-t), e;
      }
      function Ta(t, e) {
        var n = Math.cos(t), r = Math.sin(t), i = Math.cos(e), o = Math.sin(e);
        function u(a, s) {
          var l = Math.cos(s), c = Math.cos(a) * l, h = Math.sin(a) * l, d = Math.sin(s), m = d * n + c * r;
          return [Math.atan2(h * i - m * o, c * n - d * r), Pe(m * i + h * o)];
        }
        return u.invert = function(a, s) {
          var l = Math.cos(s), c = Math.cos(a) * l, h = Math.sin(a) * l, d = Math.sin(s), m = d * i - h * o;
          return [Math.atan2(h * i + d * o, c * n + m * r), Pe(m * n - c * r)];
        }, u;
      }
      f.geo.circle = function() {
        var t = [0, 0], e, n = 6, r;
        function i() {
          var o = typeof t == "function" ? t.apply(this, arguments) : t, u = Li(-o[0] * ut, -o[1] * ut, 0).invert, a = [];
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
          return arguments.length ? (r = Pi((e = +o) * ut, n * ut), i) : e;
        }, i.precision = function(o) {
          return arguments.length ? (r = Pi(e * ut, (n = +o) * ut), i) : n;
        }, i.angle(90);
      };
      function Pi(t, e) {
        var n = Math.cos(t), r = Math.sin(t);
        return function(i, o, u, a) {
          var s = u * e;
          i != null ? (i = Ra(n, i), o = Ra(n, o), (u > 0 ? i < o : i > o) && (i += u * ne)) : (i = t + u * ne, o = t - 0.5 * s);
          for (var l, c = i; u > 0 ? c > o : c < o; c -= s)
            a.point((l = br([n, -r * Math.cos(c), -r * Math.sin(c)]))[0], l[1]);
        };
      }
      function Ra(t, e) {
        var n = Ke(e);
        n[0] -= t, wr(n);
        var r = $o(-n[1]);
        return ((-n[2] < 0 ? -r : r) + 2 * Math.PI - O) % (2 * Math.PI);
      }
      f.geo.distance = function(t, e) {
        var n = (e[0] - t[0]) * ut, r = t[1] * ut, i = e[1] * ut, o = Math.sin(n), u = Math.cos(n), a = Math.sin(r), s = Math.cos(r), l = Math.sin(i), c = Math.cos(i), h;
        return Math.atan2(Math.sqrt((h = c * o) * h + (h = s * l - a * c * u) * h), a * l + s * c * u);
      }, f.geo.graticule = function() {
        var t, e, n, r, i, o, u, a, s = 10, l = s, c = 90, h = 360, d, m, w, p, g = 2.5;
        function v() {
          return {
            type: "MultiLineString",
            coordinates: b()
          };
        }
        function b() {
          return f.range(Math.ceil(r / c) * c, n, c).map(w).concat(f.range(Math.ceil(a / h) * h, u, h).map(p)).concat(f.range(Math.ceil(e / s) * s, t, s).filter(function(_) {
            return B(_ % c) > O;
          }).map(d)).concat(f.range(Math.ceil(o / l) * l, i, l).filter(function(_) {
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
          return arguments.length ? (c = +_[0], h = +_[1], v) : [c, h];
        }, v.minorStep = function(_) {
          return arguments.length ? (s = +_[0], l = +_[1], v) : [s, l];
        }, v.precision = function(_) {
          return arguments.length ? (g = +_, d = La(o, i, 90), m = Pa(e, t, g), w = La(a, u, 90), p = Pa(r, n, g), v) : g;
        }, v.majorExtent([[-180, -90 + O], [180, 90 - O]]).minorExtent([[-180, -80 - O], [180, 80 + O]]);
      };
      function La(t, e, n) {
        var r = f.range(t, e - O, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [i, o];
          });
        };
      }
      function Pa(t, e, n) {
        var r = f.range(t, e - O, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [o, i];
          });
        };
      }
      function qi(t) {
        return t.source;
      }
      function Di(t) {
        return t.target;
      }
      f.geo.greatArc = function() {
        var t = qi, e, n = Di, r;
        function i() {
          return {
            type: "LineString",
            coordinates: [e || t.apply(this, arguments), r || n.apply(this, arguments)]
          };
        }
        return i.distance = function() {
          return f.geo.distance(e || t.apply(this, arguments), r || n.apply(this, arguments));
        }, i.source = function(o) {
          return arguments.length ? (t = o, e = typeof o == "function" ? null : o, i) : t;
        }, i.target = function(o) {
          return arguments.length ? (n = o, r = typeof o == "function" ? null : o, i) : n;
        }, i.precision = function() {
          return arguments.length ? i : 0;
        }, i;
      }, f.geo.interpolate = function(t, e) {
        return ll(t[0] * ut, t[1] * ut, e[0] * ut, e[1] * ut);
      };
      function ll(t, e, n, r) {
        var i = Math.cos(e), o = Math.sin(e), u = Math.cos(r), a = Math.sin(r), s = i * Math.cos(t), l = i * Math.sin(t), c = u * Math.cos(n), h = u * Math.sin(n), d = 2 * Math.asin(Math.sqrt(Io(r - e) + i * u * Io(n - t))), m = 1 / Math.sin(d), w = d ? function(p) {
          var g = Math.sin(p *= d) * m, v = Math.sin(d - p) * m, b = v * s + g * c, _ = v * l + g * h, y = v * o + g * a;
          return [Math.atan2(_, b) * zt, Math.atan2(y, Math.sqrt(b * b + _ * _)) * zt];
        } : function() {
          return [t * zt, e * zt];
        };
        return w.distance = d, w;
      }
      f.geo.length = function(t) {
        return $i = 0, f.geo.stream(t, wn), $i;
      };
      var $i, wn = {
        sphere: ot,
        point: ot,
        lineStart: cl,
        lineEnd: ot,
        polygonStart: ot,
        polygonEnd: ot
      };
      function cl() {
        var t, e, n;
        wn.point = function(i, o) {
          t = i * ut, e = Math.sin(o *= ut), n = Math.cos(o), wn.point = r;
        }, wn.lineEnd = function() {
          wn.point = wn.lineEnd = ot;
        };
        function r(i, o) {
          var u = Math.sin(o *= ut), a = Math.cos(o), s = B((i *= ut) - t), l = Math.cos(s);
          $i += Math.atan2(Math.sqrt((s = a * Math.sin(s)) * s + (s = n * u - e * a * l) * s), e * u + n * a * l), t = i, e = u, n = a;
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
      (f.geo.azimuthalEqualArea = function() {
        return Ie(qa);
      }).raw = qa;
      var Da = On(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, Tt);
      (f.geo.azimuthalEquidistant = function() {
        return Ie(Da);
      }).raw = Da;
      function $a(t, e) {
        var n = Math.cos(t), r = function(a) {
          return Math.tan(lt / 4 + a / 2);
        }, i = t === e ? Math.sin(t) : Math.log(n / Math.cos(e)) / Math.log(r(e) / r(t)), o = n * Math.pow(r(t), i) / i;
        if (!i) return Nr;
        function u(a, s) {
          o > 0 ? s < -Lt + O && (s = -Lt + O) : s > Lt - O && (s = Lt - O);
          var l = o / Math.pow(r(s), i);
          return [l * Math.sin(i * a), o - l * Math.cos(i * a)];
        }
        return u.invert = function(a, s) {
          var l = o - s, c = Do(i) * Math.sqrt(a * a + l * l);
          return [Math.atan2(a, l) / i, 2 * Math.atan(Math.pow(o / c, 1 / i)) - Lt];
        }, u;
      }
      (f.geo.conicConformal = function() {
        return zi($a);
      }).raw = $a;
      function Fa(t, e) {
        var n = Math.cos(t), r = t === e ? Math.sin(t) : (n - Math.cos(e)) / (e - t), i = n / r + t;
        if (B(r) < O) return In;
        function o(u, a) {
          var s = i - a;
          return [s * Math.sin(r * u), i - s * Math.cos(r * u)];
        }
        return o.invert = function(u, a) {
          var s = i - a;
          return [Math.atan2(u, s) / r, i - Do(r) * Math.sqrt(u * u + s * s)];
        }, o;
      }
      (f.geo.conicEquidistant = function() {
        return zi(Fa);
      }).raw = Fa;
      var Ia = On(function(t) {
        return 1 / t;
      }, Math.atan);
      (f.geo.gnomonic = function() {
        return Ie(Ia);
      }).raw = Ia;
      function Nr(t, e) {
        return [t, Math.log(Math.tan(lt / 4 + e / 2))];
      }
      Nr.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - Lt];
      };
      function Oa(t) {
        var e = Ie(t), n = e.scale, r = e.translate, i = e.clipExtent, o;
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
              var s = lt * n(), l = r();
              i([[l[0] - s, l[1] - s], [l[0] + s, l[1] + s]]);
            }
          } else o && (a = null);
          return a;
        }, e.clipExtent(null);
      }
      (f.geo.mercator = function() {
        return Oa(Nr);
      }).raw = Nr;
      var Ba = On(function() {
        return 1;
      }, Math.asin);
      (f.geo.orthographic = function() {
        return Ie(Ba);
      }).raw = Ba;
      var Ua = On(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (f.geo.stereographic = function() {
        return Ie(Ua);
      }).raw = Ua;
      function Fi(t, e) {
        return [Math.log(Math.tan(lt / 4 + e / 2)), -t];
      }
      Fi.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - Lt];
      }, (f.geo.transverseMercator = function() {
        var t = Oa(Fi), e = t.center, n = t.rotate;
        return t.center = function(r) {
          return r ? e([-r[1], r[0]]) : (r = e(), [r[1], -r[0]]);
        }, t.rotate = function(r) {
          return r ? n([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = n(), [r[0], r[1], r[2] - 90]);
        }, n([0, 0, 90]);
      }).raw = Fi, f.geom = {};
      function bn(t) {
        return t[0];
      }
      function Bn(t) {
        return t[1];
      }
      f.geom.hull = function(t) {
        var e = bn, n = Bn;
        if (arguments.length) return r(t);
        function r(i) {
          if (i.length < 3) return [];
          var o = Ct(e), u = Ct(n), a, s = i.length, l = [], c = [];
          for (a = 0; a < s; a++)
            l.push([+o.call(this, i[a], a), +u.call(this, i[a], a), a]);
          for (l.sort(fl), a = 0; a < s; a++) c.push([l[a][0], -l[a][1]]);
          var h = ja(l), d = ja(c), m = d[0] === h[0], w = d[d.length - 1] === h[h.length - 1], p = [];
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
      function ja(t) {
        for (var e = t.length, n = [0, 1], r = 2, i = 2; i < e; i++) {
          for (; r > 1 && li(t[n[r - 2]], t[n[r - 1]], t[i]) <= 0; ) --r;
          n[r++] = i;
        }
        return n.slice(0, r);
      }
      function fl(t, e) {
        return t[0] - e[0] || t[1] - e[1];
      }
      f.geom.polygon = function(t) {
        return pn(t, Tr), t;
      };
      var Tr = f.geom.polygon.prototype = [];
      Tr.area = function() {
        for (var t = -1, e = this.length, n, r = this[e - 1], i = 0; ++t < e; )
          n = r, r = this[t], i += n[1] * r[0] - n[0] * r[1];
        return i * 0.5;
      }, Tr.centroid = function(t) {
        var e = -1, n = this.length, r = 0, i = 0, o, u = this[n - 1], a;
        for (arguments.length || (t = -1 / (6 * this.area())); ++e < n; )
          o = u, u = this[e], a = o[0] * u[1] - u[0] * o[1], r += (o[0] + u[0]) * a, i += (o[1] + u[1]) * a;
        return [r * t, i * t];
      }, Tr.clip = function(t) {
        for (var e, n = Ha(t), r = -1, i = this.length - Ha(this), o, u, a = this[i - 1], s, l, c; ++r < i; ) {
          for (e = t.slice(), t.length = 0, s = this[r], l = e[(u = e.length - n) - 1], o = -1; ++o < u; )
            c = e[o], Ii(c, a, s) ? (Ii(l, a, s) || t.push(Oi(l, c, a, s)), t.push(c)) : Ii(l, a, s) && t.push(Oi(l, c, a, s)), l = c;
          n && t.push(t[0]), a = s;
        }
        return t;
      };
      function Ii(t, e, n) {
        return (n[0] - e[0]) * (t[1] - e[1]) < (n[1] - e[1]) * (t[0] - e[0]);
      }
      function Oi(t, e, n, r) {
        var i = t[0], o = n[0], u = e[0] - i, a = r[0] - o, s = t[1], l = n[1], c = e[1] - s, h = r[1] - l, d = (a * (s - l) - h * (i - o)) / (h * u - a * c);
        return [i + d * u, s + d * c];
      }
      function Ha(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var Mn, nn, xn, Ga = [], Bi, Un, Ya = [];
      function hl() {
        Pr(this), this.edge = this.site = this.circle = null;
      }
      function Va(t) {
        var e = Ga.pop() || new hl();
        return e.site = t, e;
      }
      function Ui(t) {
        Sn(t), xn.remove(t), Ga.push(t), Pr(t);
      }
      function dl(t) {
        var e = t.circle, n = e.x, r = e.cy, i = {
          x: n,
          y: r
        }, o = t.P, u = t.N, a = [t];
        Ui(t);
        for (var s = o; s.circle && B(n - s.circle.x) < O && B(r - s.circle.cy) < O; )
          o = s.P, a.unshift(s), Ui(s), s = o;
        a.unshift(s), Sn(s);
        for (var l = u; l.circle && B(n - l.circle.x) < O && B(r - l.circle.cy) < O; )
          u = l.N, a.push(l), Ui(l), l = u;
        a.push(l), Sn(l);
        var c = a.length, h;
        for (h = 1; h < c; ++h)
          l = a[h], s = a[h - 1], Rr(l.edge, s.site, l.site, i);
        s = a[0], l = a[c - 1], l.edge = jn(s.site, l.site, null, i), kn(s), kn(l);
      }
      function pl(t) {
        for (var e = t.x, n = t.y, r, i, o, u, a = xn._; a; )
          if (o = Xa(a, n) - e, o > O) a = a.L;
          else if (u = e - gl(a, n), u > O) {
            if (!a.R) {
              r = a;
              break;
            }
            a = a.R;
          } else {
            o > -O ? (r = a.P, i = a) : u > -O ? (r = a, i = a.N) : r = i = a;
            break;
          }
        var s = Va(t);
        if (xn.insert(r, s), !(!r && !i)) {
          if (r === i) {
            Sn(r), i = Va(r.site), xn.insert(s, i), s.edge = i.edge = jn(r.site, s.site), kn(r), kn(i);
            return;
          }
          if (!i) {
            s.edge = jn(r.site, s.site);
            return;
          }
          Sn(r), Sn(i);
          var l = r.site, c = l.x, h = l.y, d = t.x - c, m = t.y - h, w = i.site, p = w.x - c, g = w.y - h, v = 2 * (d * g - m * p), b = d * d + m * m, _ = p * p + g * g, y = {
            x: (g * b - m * _) / v + c,
            y: (d * _ - p * b) / v + h
          };
          Rr(i.edge, l, w, y), s.edge = jn(l, t, null, y), i.edge = jn(t, w, null, y), kn(r), kn(i);
        }
      }
      function Xa(t, e) {
        var n = t.site, r = n.x, i = n.y, o = i - e;
        if (!o) return r;
        var u = t.P;
        if (!u) return -1 / 0;
        n = u.site;
        var a = n.x, s = n.y, l = s - e;
        if (!l) return a;
        var c = a - r, h = 1 / o - 1 / l, d = c / l;
        return h ? (-d + Math.sqrt(d * d - 2 * h * (c * c / (-2 * l) - s + l / 2 + i - o / 2))) / h + r : (r + a) / 2;
      }
      function gl(t, e) {
        var n = t.N;
        if (n) return Xa(n, e);
        var r = t.site;
        return r.y === e ? r.x : 1 / 0;
      }
      function Wa(t) {
        this.site = t, this.edges = [];
      }
      Wa.prototype.prepare = function() {
        for (var t = this.edges, e = t.length, n; e--; )
          n = t[e].edge, (!n.b || !n.a) && t.splice(e, 1);
        return t.sort(Za), t.length;
      };
      function ml(t) {
        for (var e = t[0][0], n = t[1][0], r = t[0][1], i = t[1][1], o, u, a, s, l = nn, c = l.length, h, d, m, w, p, g; c--; )
          if (h = l[c], !(!h || !h.prepare()))
            for (m = h.edges, w = m.length, d = 0; d < w; )
              g = m[d].end(), a = g.x, s = g.y, p = m[++d % w].start(), o = p.x, u = p.y, (B(a - o) > O || B(s - u) > O) && (m.splice(d, 0, new Lr(wl(h.site, g, B(a - e) < O && i - s > O ? {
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
      function Za(t, e) {
        return e.angle - t.angle;
      }
      function vl() {
        Pr(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function kn(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var r = e.site, i = t.site, o = n.site;
          if (r !== o) {
            var u = i.x, a = i.y, s = r.x - u, l = r.y - a, c = o.x - u, g = o.y - a, h = 2 * (s * g - l * c);
            if (!(h >= -tr)) {
              var d = s * s + l * l, m = c * c + g * g, w = (g * d - l * m) / h, p = (s * m - c * d) / h, g = p + a, v = Ya.pop() || new vl();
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
              Un.insert(b, v), b || (Bi = v);
            }
          }
        }
      }
      function Sn(t) {
        var e = t.circle;
        e && (e.P || (Bi = e.N), Un.remove(e), Ya.push(e), Pr(e), t.circle = null);
      }
      function _l(t) {
        for (var e = Mn, n = _a(t[0][0], t[0][1], t[1][0], t[1][1]), r = e.length, i; r--; )
          i = e[r], (!yl(i, t) || !n(i) || B(i.a.x - i.b.x) < O && B(i.a.y - i.b.y) < O) && (i.a = i.b = null, e.splice(r, 1));
      }
      function yl(t, e) {
        var n = t.b;
        if (n) return !0;
        var r = t.a, i = e[0][0], o = e[1][0], u = e[0][1], a = e[1][1], s = t.l, l = t.r, c = s.x, h = s.y, d = l.x, m = l.y, w = (c + d) / 2, p = (h + m) / 2, g, v;
        if (m === h) {
          if (w < i || w >= o) return;
          if (c > d) {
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
        } else if (g = (c - d) / (m - h), v = p - g * w, g < -1 || g > 1)
          if (c > d) {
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
      function Qa(t, e) {
        this.l = t, this.r = e, this.a = this.b = null;
      }
      function jn(t, e, n, r) {
        var i = new Qa(t, e);
        return Mn.push(i), n && Rr(i, t, e, n), r && Rr(i, e, t, r), nn[t.i].edges.push(new Lr(i, t, e)), nn[e.i].edges.push(new Lr(i, e, t)), i;
      }
      function wl(t, e, n) {
        var r = new Qa(t, null);
        return r.a = e, r.b = n, Mn.push(r), r;
      }
      function Rr(t, e, n, r) {
        !t.a && !t.b ? (t.a = r, t.l = e, t.r = n) : t.l === n ? t.b = r : t.a = r;
      }
      function Lr(t, e, n) {
        var r = t.a, i = t.b;
        this.edge = t, this.site = e, this.angle = n ? Math.atan2(n.y - e.y, n.x - e.x) : t.l === e ? Math.atan2(i.x - r.x, r.y - i.y) : Math.atan2(r.x - i.x, i.y - r.y);
      }
      Lr.prototype = {
        start: function() {
          return this.edge.l === this.site ? this.edge.a : this.edge.b;
        },
        end: function() {
          return this.edge.l === this.site ? this.edge.b : this.edge.a;
        }
      };
      function ji() {
        this._ = null;
      }
      function Pr(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      ji.prototype = {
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
            r = n.U, n === r.L ? (i = r.R, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.R && (Hn(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Gn(this, r))) : (i = r.L, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.L && (Gn(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Hn(this, r))), n = t.U;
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
                if (n = e.R, n.C && (n.C = !1, e.C = !0, Hn(this, e), n = e.R), n.L && n.L.C || n.R && n.R.C) {
                  (!n.R || !n.R.C) && (n.L.C = !1, n.C = !0, Gn(this, n), n = e.R), n.C = e.C, e.C = n.R.C = !1, Hn(this, e), t = this._;
                  break;
                }
              } else if (n = e.L, n.C && (n.C = !1, e.C = !0, Gn(this, e), n = e.L), n.L && n.L.C || n.R && n.R.C) {
                (!n.L || !n.L.C) && (n.R.C = !1, n.C = !0, Hn(this, n), n = e.L), n.C = e.C, e.C = n.L.C = !1, Gn(this, e), t = this._;
                break;
              }
              n.C = !0, t = e, e = e.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function Hn(t, e) {
        var n = e, r = e.R, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.R = r.L, n.R && (n.R.U = n), r.L = n;
      }
      function Gn(t, e) {
        var n = e, r = e.L, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.L = r.R, n.L && (n.L.U = n), r.R = n;
      }
      function Ka(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function Hi(t, e) {
        var n = t.sort(bl).pop(), r, i, o;
        for (Mn = [], nn = new Array(t.length), xn = new ji(), Un = new ji(); ; )
          if (o = Bi, n && (!o || n.y < o.y || n.y === o.y && n.x < o.x))
            (n.x !== r || n.y !== i) && (nn[n.i] = new Wa(n), pl(n), r = n.x, i = n.y), n = t.pop();
          else if (o)
            dl(o.arc);
          else
            break;
        e && (_l(e), ml(e));
        var u = {
          cells: nn,
          edges: Mn
        };
        return xn = Un = Mn = nn = null, u;
      }
      function bl(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      f.geom.voronoi = function(t) {
        var e = bn, n = Bn, r = e, i = n, o = qr;
        if (t) return u(t);
        function u(s) {
          var l = new Array(s.length), c = o[0][0], h = o[0][1], d = o[1][0], m = o[1][1];
          return Hi(a(s), o).cells.forEach(function(w, p) {
            var g = w.edges, v = w.site, b = l[p] = g.length ? g.map(function(_) {
              var y = _.start();
              return [y.x, y.y];
            }) : v.x >= c && v.x <= d && v.y >= h && v.y <= m ? [[c, m], [d, m], [d, h], [c, h]] : [];
            b.point = s[p];
          }), l;
        }
        function a(s) {
          return s.map(function(l, c) {
            return {
              x: Math.round(r(l, c) / O) * O,
              y: Math.round(i(l, c) / O) * O,
              i: c
            };
          });
        }
        return u.links = function(s) {
          return Hi(a(s)).edges.filter(function(l) {
            return l.l && l.r;
          }).map(function(l) {
            return {
              source: s[l.l.i],
              target: s[l.r.i]
            };
          });
        }, u.triangles = function(s) {
          var l = [];
          return Hi(a(s)).cells.forEach(function(c, h) {
            for (var d = c.site, m = c.edges.sort(Za), w = -1, p = m.length, g, v = m[p - 1].edge, b = v.l === d ? v.r : v.l; ++w < p; )
              g = b, v = m[w].edge, b = v.l === d ? v.r : v.l, h < g.i && h < b.i && Ml(d, g, b) < 0 && l.push([s[h], s[g.i], s[b.i]]);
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
      function Ml(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      f.geom.delaunay = function(t) {
        return f.geom.voronoi().triangles(t);
      }, f.geom.quadtree = function(t, e, n, r, i) {
        var o = bn, u = Bn, a;
        if (a = arguments.length)
          return o = xl, u = kl, a === 3 && (i = n, r = e, n = e = 0), s(t);
        function s(l) {
          var c, h = Ct(o), d = Ct(u), m, w, p, g, v, b, _, y;
          if (e != null)
            v = e, b = n, _ = r, y = i;
          else if (_ = y = -(v = b = 1 / 0), m = [], w = [], g = l.length, a) for (p = 0; p < g; ++p)
            c = l[p], c.x < v && (v = c.x), c.y < b && (b = c.y), c.x > _ && (_ = c.x), c.y > y && (y = c.y), m.push(c.x), w.push(c.y);
          else for (p = 0; p < g; ++p) {
            var C = +h(c = l[p], p), S = +d(c, p);
            C < v && (v = C), S < b && (b = S), C > _ && (_ = C), S > y && (y = S), m.push(C), w.push(S);
          }
          var k = _ - v, x = y - b;
          k > x ? y = b + k : _ = v + x;
          function N(q, D, A, T, P, z, L, j) {
            if (!(isNaN(A) || isNaN(T)))
              if (q.leaf) {
                var tt = q.x, ct = q.y;
                if (tt != null)
                  if (B(tt - A) + B(ct - T) < 0.01)
                    R(q, D, A, T, P, z, L, j);
                  else {
                    var kt = q.point;
                    q.x = q.y = q.point = null, R(q, kt, tt, ct, P, z, L, j), R(q, D, A, T, P, z, L, j);
                  }
                else
                  q.x = A, q.y = T, q.point = D;
              } else
                R(q, D, A, T, P, z, L, j);
          }
          function R(q, D, A, T, P, z, L, j) {
            var tt = (P + L) * 0.5, ct = (z + j) * 0.5, kt = A >= tt, Et = T >= ct, Ht = Et << 1 | kt;
            q.leaf = !1, q = q.nodes[Ht] || (q.nodes[Ht] = Ja()), kt ? P = tt : L = tt, Et ? z = ct : j = ct, N(q, D, A, T, P, z, L, j);
          }
          var F = Ja();
          if (F.add = function(q) {
            N(F, q, +h(q, ++p), +d(q, p), v, b, _, y);
          }, F.visit = function(q) {
            Yn(q, F, v, b, _, y);
          }, F.find = function(q) {
            return Sl(F, q[0], q[1], v, b, _, y);
          }, p = -1, e == null) {
            for (; ++p < g; )
              N(F, l[p], m[p], w[p], v, b, _, y);
            --p;
          } else l.forEach(F.add);
          return m = w = l = c = null, F;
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
      function xl(t) {
        return t.x;
      }
      function kl(t) {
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
      function Sl(t, e, n, r, i, o, u) {
        var a = 1 / 0, s;
        return (function l(c, h, d, m, w) {
          if (!(h > o || d > u || m < r || w < i)) {
            if (p = c.point) {
              var p, g = e - c.x, v = n - c.y, b = g * g + v * v;
              if (b < a) {
                var _ = Math.sqrt(a = b);
                r = e - _, i = n - _, o = e + _, u = n + _, s = p;
              }
            }
            for (var y = c.nodes, C = (h + m) * 0.5, S = (d + w) * 0.5, k = e >= C, x = n >= S, N = x << 1 | k, R = N + 4; N < R; ++N)
              if (c = y[N & 3]) switch (N & 3) {
                case 0:
                  l(c, h, d, C, S);
                  break;
                case 1:
                  l(c, C, d, m, S);
                  break;
                case 2:
                  l(c, h, S, C, w);
                  break;
                case 3:
                  l(c, C, S, m, w);
                  break;
              }
          }
        })(t, r, i, o, u), s;
      }
      f.interpolateRgb = Gi;
      function Gi(t, e) {
        t = f.rgb(t), e = f.rgb(e);
        var n = t.r, r = t.g, i = t.b, o = e.r - n, u = e.g - r, a = e.b - i;
        return function(s) {
          return "#" + mn(Math.round(n + o * s)) + mn(Math.round(r + u * s)) + mn(Math.round(i + a * s));
        };
      }
      f.interpolateObject = tu;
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
      f.interpolateNumber = Ne;
      function Ne(t, e) {
        return t = +t, e = +e, function(n) {
          return t * (1 - n) + e * n;
        };
      }
      f.interpolateString = eu;
      function eu(t, e) {
        var n = Yi.lastIndex = Vi.lastIndex = 0, r, i, o, u = -1, a = [], s = [];
        for (t = t + "", e = e + ""; (r = Yi.exec(t)) && (i = Vi.exec(e)); )
          (o = i.index) > n && (o = e.slice(n, o), a[u] ? a[u] += o : a[++u] = o), (r = r[0]) === (i = i[0]) ? a[u] ? a[u] += i : a[++u] = i : (a[++u] = null, s.push({
            i: u,
            x: Ne(r, i)
          })), n = Vi.lastIndex;
        return n < e.length && (o = e.slice(n), a[u] ? a[u] += o : a[++u] = o), a.length < 2 ? s[0] ? (e = s[0].x, function(l) {
          return e(l) + "";
        }) : function() {
          return e;
        } : (e = s.length, function(l) {
          for (var c = 0, h; c < e; ++c) a[(h = s[c]).i] = h.x(l);
          return a.join("");
        });
      }
      var Yi = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Vi = new RegExp(Yi.source, "g");
      f.interpolate = rn;
      function rn(t, e) {
        for (var n = f.interpolators.length, r; --n >= 0 && !(r = f.interpolators[n](t, e)); ) ;
        return r;
      }
      f.interpolators = [function(t, e) {
        var n = typeof e;
        return (n === "string" ? or.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? Gi : eu : e instanceof We ? Gi : Array.isArray(e) ? Dr : n === "object" && isNaN(e) ? tu : Ne)(t, e);
      }], f.interpolateArray = Dr;
      function Dr(t, e) {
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
      }, Cl = f.map({
        linear: nu,
        poly: Rl,
        quad: function() {
          return zl;
        },
        cubic: function() {
          return Nl;
        },
        sin: function() {
          return Ll;
        },
        exp: function() {
          return Pl;
        },
        circle: function() {
          return ql;
        },
        elastic: Dl,
        back: $l,
        bounce: function() {
          return Fl;
        }
      }), El = f.map({
        in: Tt,
        out: ru,
        "in-out": iu,
        "out-in": function(t) {
          return iu(ru(t));
        }
      });
      f.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, r = e >= 0 ? t.slice(e + 1) : "in";
        return n = Cl.get(n) || nu, r = El.get(r) || Tt, Al(r(n.apply(null, E.call(arguments, 1))));
      };
      function Al(t) {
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
      function zl(t) {
        return t * t;
      }
      function Nl(t) {
        return t * t * t;
      }
      function Tl(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var e = t * t, n = e * t;
        return 4 * (t < 0.5 ? n : 3 * (t - e) + n - 0.75);
      }
      function Rl(t) {
        return function(e) {
          return Math.pow(e, t);
        };
      }
      function Ll(t) {
        return 1 - Math.cos(t * Lt);
      }
      function Pl(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function ql(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function Dl(t, e) {
        var n;
        return arguments.length < 2 && (e = 0.45), arguments.length ? n = e / ne * Math.asin(1 / t) : (t = 1, n = e / 4), function(r) {
          return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - n) * ne / e);
        };
      }
      function $l(t) {
        return t || (t = 1.70158), function(e) {
          return e * e * ((t + 1) * e - t);
        };
      }
      function Fl(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      f.interpolateHcl = Il;
      function Il(t, e) {
        t = f.hcl(t), e = f.hcl(e);
        var n = t.h, r = t.c, i = t.l, o = e.h - n, u = e.c - r, a = e.l - i;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.c : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return gi(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      f.interpolateHsl = Ol;
      function Ol(t, e) {
        t = f.hsl(t), e = f.hsl(e);
        var n = t.h, r = t.s, i = t.l, o = e.h - n, u = e.s - r, a = e.l - i;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.s : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return di(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      f.interpolateLab = Bl;
      function Bl(t, e) {
        t = f.lab(t), e = f.lab(e);
        var n = t.l, r = t.a, i = t.b, o = e.l - n, u = e.a - r, a = e.b - i;
        return function(s) {
          return Go(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      f.interpolateRound = ou;
      function ou(t, e) {
        return e -= t, function(n) {
          return Math.round(t + e * n);
        };
      }
      f.transform = function(t) {
        var e = Y.createElementNS(f.ns.prefix.svg, "g");
        return (f.transform = function(n) {
          if (n != null) {
            e.setAttribute("transform", n);
            var r = e.transform.baseVal.consolidate();
          }
          return new au(r ? r.matrix : jl);
        })(t);
      };
      function au(t) {
        var e = [t.a, t.b], n = [t.c, t.d], r = su(e), i = uu(e, n), o = su(Ul(n, e, -i)) || 0;
        e[0] * n[1] < n[0] * e[1] && (e[0] *= -1, e[1] *= -1, r *= -1, i *= -1), this.rotate = (r ? Math.atan2(e[1], e[0]) : Math.atan2(-n[0], n[1])) * zt, this.translate = [t.e, t.f], this.scale = [r, o], this.skew = o ? Math.atan2(i, o) * zt : 0;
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
      function Ul(t, e, n) {
        return t[0] += n * e[0], t[1] += n * e[1], t;
      }
      var jl = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      f.interpolateTransform = lu;
      function Cn(t) {
        return t.length ? t.pop() + "," : "";
      }
      function Hl(t, e, n, r) {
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
      function Gl(t, e, n, r) {
        t !== e ? (t - e > 180 ? e += 360 : e - t > 180 && (t += 360), r.push({
          i: n.push(Cn(n) + "rotate(", null, ")") - 2,
          x: Ne(t, e)
        })) : e && n.push(Cn(n) + "rotate(" + e + ")");
      }
      function Yl(t, e, n, r) {
        t !== e ? r.push({
          i: n.push(Cn(n) + "skewX(", null, ")") - 2,
          x: Ne(t, e)
        }) : e && n.push(Cn(n) + "skewX(" + e + ")");
      }
      function Vl(t, e, n, r) {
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
      function lu(t, e) {
        var n = [], r = [];
        return t = f.transform(t), e = f.transform(e), Hl(t.translate, e.translate, n, r), Gl(t.rotate, e.rotate, n, r), Yl(t.skew, e.skew, n, r), Vl(t.scale, e.scale, n, r), t = e = null, function(i) {
          for (var o = -1, u = r.length, a; ++o < u; ) n[(a = r[o]).i] = a.x(i);
          return n.join("");
        };
      }
      function Xl(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return (n - t) / e;
        };
      }
      function Wl(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return Math.max(0, Math.min(1, (n - t) / e));
        };
      }
      f.layout = {}, f.layout.bundle = function() {
        return function(t) {
          for (var e = [], n = -1, r = t.length; ++n < r; ) e.push(Zl(t[n]));
          return e;
        };
      };
      function Zl(t) {
        for (var e = t.source, n = t.target, r = Ql(e, n), i = [e]; e !== r; )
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
      function Ql(t, e) {
        if (t === e) return t;
        for (var n = cu(t), r = cu(e), i = n.pop(), o = r.pop(), u = null; i === o; )
          u = i, i = n.pop(), o = r.pop();
        return u;
      }
      f.layout.chord = function() {
        var t = {}, e, n, r, i, o = 0, u, a, s;
        function l() {
          var h = {}, d = [], m = f.range(i), w = [], p, g, v, b, _;
          for (e = [], n = [], p = 0, b = -1; ++b < i; ) {
            for (g = 0, _ = -1; ++_ < i; )
              g += r[b][_];
            d.push(g), w.push(f.range(i)), p += g;
          }
          for (u && m.sort(function(F, q) {
            return u(d[F], d[q]);
          }), a && w.forEach(function(F, q) {
            F.sort(function(D, A) {
              return a(r[q][D], r[q][A]);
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
              var N = h[b + "-" + _], R = h[_ + "-" + b];
              (N.value || R.value) && e.push(N.value < R.value ? {
                source: R,
                target: N
              } : {
                source: N,
                target: R
              });
            }
          s && c();
        }
        function c() {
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
          return arguments.length ? (s = h, e && c(), t) : s;
        }, t.chords = function() {
          return e || l(), e;
        }, t.groups = function() {
          return n || l(), n;
        }, t;
      }, f.layout.force = function() {
        var t = {}, e = f.dispatch("start", "tick", "end"), n, r = [1, 1], i, o, u = 0.9, a = nc, s = rc, l = -30, c = ic, h = 0.1, d = 0.64, m = [], w = [], p, g, v;
        function b(y) {
          return function(C, S, k, x) {
            if (C.point !== y) {
              var N = C.cx - y.x, R = C.cy - y.y, F = x - S, q = N * N + R * R;
              if (F * F / d < q) {
                if (q < c) {
                  var D = C.charge / q;
                  y.px -= N * D, y.py -= R * D;
                }
                return !0;
              }
              if (C.point && q && q < c) {
                var D = C.pointCharge / q;
                y.px -= N * D, y.py -= R * D;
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
          var y = m.length, C = w.length, S, k, x, N, R, F, q, D, A;
          for (k = 0; k < C; ++k)
            x = w[k], N = x.source, R = x.target, D = R.x - N.x, A = R.y - N.y, (F = D * D + A * A) && (F = o * g[k] * ((F = Math.sqrt(F)) - p[k]) / F, D *= F, A *= F, R.x -= D * (q = N.weight + R.weight ? N.weight / (N.weight + R.weight) : 0.5), R.y -= A * q, N.x += D * (q = 1 - q), N.y += A * q);
          if ((q = o * h) && (D = r[0] / 2, A = r[1] / 2, k = -1, q))
            for (; ++k < y; )
              x = m[k], x.x += (D - x.x) * q, x.y += (A - x.y) * q;
          if (l)
            for (fu(S = f.geom.quadtree(m), o, v), k = -1; ++k < y; )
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
          return arguments.length ? (c = y * y, t) : Math.sqrt(c);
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
          }), n = fr(t.tick)), t) : o;
        }, t.start = function() {
          var y, C = m.length, S = w.length, k = r[0], x = r[1], N, R;
          for (y = 0; y < C; ++y)
            (R = m[y]).index = y, R.weight = 0;
          for (y = 0; y < S; ++y)
            R = w[y], typeof R.source == "number" && (R.source = m[R.source]), typeof R.target == "number" && (R.target = m[R.target]), ++R.source.weight, ++R.target.weight;
          for (y = 0; y < C; ++y)
            R = m[y], isNaN(R.x) && (R.x = F("x", k)), isNaN(R.y) && (R.y = F("y", x)), isNaN(R.px) && (R.px = R.x), isNaN(R.py) && (R.py = R.y);
          if (p = [], typeof a == "function") for (y = 0; y < S; ++y) p[y] = +a.call(this, w[y], y);
          else for (y = 0; y < S; ++y) p[y] = a;
          if (g = [], typeof s == "function") for (y = 0; y < S; ++y) g[y] = +s.call(this, w[y], y);
          else for (y = 0; y < S; ++y) g[y] = s;
          if (v = [], typeof l == "function") for (y = 0; y < C; ++y) v[y] = +l.call(this, m[y], y);
          else for (y = 0; y < C; ++y) v[y] = l;
          function F(q, D) {
            if (!N) {
              for (N = new Array(C), P = 0; P < C; ++P)
                N[P] = [];
              for (P = 0; P < S; ++P) {
                var A = w[P];
                N[A.source.index].push(A.target), N[A.target.index].push(A.source);
              }
            }
            for (var T = N[y], P = -1, z = T.length, L; ++P < z; ) if (!isNaN(L = T[P][q])) return L;
            return Math.random() * D;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (i || (i = f.behavior.drag().origin(Tt).on("dragstart.force", Kl).on("drag.force", _).on("dragend.force", Jl)), !arguments.length) return i;
          this.on("mouseover.force", tc).on("mouseout.force", ec).call(i);
        };
        function _(y) {
          y.px = f.event.x, y.py = f.event.y, t.resume();
        }
        return f.rebind(t, e, "on");
      };
      function Kl(t) {
        t.fixed |= 2;
      }
      function Jl(t) {
        t.fixed &= -7;
      }
      function tc(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function ec(t) {
        t.fixed &= -5;
      }
      function fu(t, e, n) {
        var r = 0, i = 0;
        if (t.charge = 0, !t.leaf)
          for (var o = t.nodes, u = o.length, a = -1, s; ++a < u; )
            s = o[a], s != null && (fu(s, e, n), t.charge += s.charge, r += s.charge * s.cx, i += s.charge * s.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var l = e * n[t.point.index];
          t.charge += t.pointCharge = l, r += l * t.point.x, i += l * t.point.y;
        }
        t.cx = r / t.charge, t.cy = i / t.charge;
      }
      var nc = 20, rc = 1, ic = 1 / 0;
      f.layout.hierarchy = function() {
        var t = uc, e = oc, n = ac;
        function r(i) {
          var o = [i], u = [], a;
          for (i.depth = 0; (a = o.pop()) != null; )
            if (u.push(a), (l = e.call(r, a, a.depth)) && (s = l.length)) {
              for (var s, l, c; --s >= 0; )
                o.push(c = l[s]), c.parent = a, c.depth = a.depth + 1;
              n && (a.value = 0), a.children = l;
            } else
              n && (a.value = +n.call(r, a, a.depth) || 0), delete a.children;
          return Me(i, function(h) {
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
          return n && (Xn(i, function(o) {
            o.children && (o.value = 0);
          }), Me(i, function(o) {
            var u;
            o.children || (o.value = +n.call(r, o, o.depth) || 0), (u = o.parent) && (u.value += o.value);
          })), i;
        }, r;
      };
      function Vn(t, e) {
        return f.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = sc, t;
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
      function oc(t) {
        return t.children;
      }
      function ac(t) {
        return t.value;
      }
      function uc(t, e) {
        return e.value - t.value;
      }
      function sc(t) {
        return f.merge(t.map(function(e) {
          return (e.children || []).map(function(n) {
            return {
              source: e,
              target: n
            };
          });
        }));
      }
      f.layout.partition = function() {
        var t = f.layout.hierarchy(), e = [1, 1];
        function n(o, u, a, s) {
          var l = o.children;
          if (o.x = u, o.y = o.depth * s, o.dx = a, o.dy = s, l && (h = l.length)) {
            var c = -1, h, d, m;
            for (a = o.value ? a / o.value : 0; ++c < h; )
              n(d = l[c], u, m = d.value * a, s), u += m;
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
        }, Vn(i, t);
      }, f.layout.pie = function() {
        var t = Number, e = hu, n = 0, r = ne, i = 0;
        function o(u) {
          var a = u.length, s = u.map(function(b, _) {
            return +t.call(o, b, _);
          }), l = +(typeof n == "function" ? n.apply(this, arguments) : n), c = (typeof r == "function" ? r.apply(this, arguments) : r) - l, h = Math.min(Math.abs(c) / a, +(typeof i == "function" ? i.apply(this, arguments) : i)), d = h * (c < 0 ? -1 : 1), m = f.sum(s), w = m ? (c - a * d) / m : 0, p = f.range(a), g = [], v;
          return e != null && p.sort(e === hu ? function(b, _) {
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
      var hu = {};
      f.layout.stack = function() {
        var t = Tt, e = Xi, n = Wi, r = fc, i = lc, o = cc;
        function u(a, s) {
          if (!(w = a.length)) return a;
          var l = a.map(function(b, _) {
            return t.call(u, b, _);
          }), c = l.map(function(b) {
            return b.map(function(_, y) {
              return [i.call(u, _, y), o.call(u, _, y)];
            });
          }), h = e.call(u, c, s);
          l = f.permute(l, h), c = f.permute(c, h);
          var d = n.call(u, c, s), m = l[0].length, w, p, g, v;
          for (g = 0; g < m; ++g)
            for (r.call(u, l[0][g], v = d[g], c[0][g][1]), p = 1; p < w; ++p)
              r.call(u, l[p][g], v += c[p - 1][g][1], c[p][g][1]);
          return a;
        }
        return u.values = function(a) {
          return arguments.length ? (t = a, u) : t;
        }, u.order = function(a) {
          return arguments.length ? (e = typeof a == "function" ? a : hc.get(a) || Xi, u) : e;
        }, u.offset = function(a) {
          return arguments.length ? (n = typeof a == "function" ? a : dc.get(a) || Wi, u) : n;
        }, u.x = function(a) {
          return arguments.length ? (i = a, u) : i;
        }, u.y = function(a) {
          return arguments.length ? (o = a, u) : o;
        }, u.out = function(a) {
          return arguments.length ? (r = a, u) : r;
        }, u;
      };
      function lc(t) {
        return t.x;
      }
      function cc(t) {
        return t.y;
      }
      function fc(t, e, n) {
        t.y0 = e, t.y = n;
      }
      var hc = f.map({
        "inside-out": function(t) {
          var e = t.length, n, r, i = t.map(pc), o = t.map(gc), u = f.range(e).sort(function(h, d) {
            return i[h] - i[d];
          }), a = 0, s = 0, l = [], c = [];
          for (n = 0; n < e; ++n)
            r = u[n], a < s ? (a += o[r], l.push(r)) : (s += o[r], c.push(r));
          return c.reverse().concat(l);
        },
        reverse: function(t) {
          return f.range(t.length).reverse();
        },
        default: Xi
      }), dc = f.map({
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
          var e = t.length, n = t[0], r = n.length, i, o, u, a, s, l, c, h, d, m = [];
          for (m[0] = h = d = 0, o = 1; o < r; ++o) {
            for (i = 0, a = 0; i < e; ++i) a += t[i][o][1];
            for (i = 0, s = 0, c = n[o][0] - n[o - 1][0]; i < e; ++i) {
              for (u = 0, l = (t[i][o][1] - t[i][o - 1][1]) / (2 * c); u < i; ++u)
                l += (t[u][o][1] - t[u][o - 1][1]) / c;
              s += l * t[i][o][1];
            }
            m[o] = h -= a ? s / a * c : 0, h < d && (d = h);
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
        zero: Wi
      });
      function Xi(t) {
        return f.range(t.length);
      }
      function Wi(t) {
        for (var e = -1, n = t[0].length, r = []; ++e < n; ) r[e] = 0;
        return r;
      }
      function pc(t) {
        for (var e = 1, n = 0, r = t[0][1], i, o = t.length; e < o; ++e)
          (i = t[e][1]) > r && (n = e, r = i);
        return n;
      }
      function gc(t) {
        return t.reduce(mc, 0);
      }
      function mc(t, e) {
        return t + e[1];
      }
      f.layout.histogram = function() {
        var t = !0, e = Number, n = _c, r = vc;
        function i(o, d) {
          for (var a = [], s = o.map(e, this), l = n.call(this, s, d), c = r.call(this, l, s, d), h, d = -1, m = s.length, w = c.length - 1, p = t ? 1 : 1 / m, g; ++d < w; )
            h = a[d] = [], h.dx = c[d + 1] - (h.x = c[d]), h.y = 0;
          if (w > 0)
            for (d = -1; ++d < m; )
              g = s[d], g >= l[0] && g <= l[1] && (h = a[f.bisect(c, g, 1, w) - 1], h.y += p, h.push(o[d]));
          return a;
        }
        return i.value = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, i.range = function(o) {
          return arguments.length ? (n = Ct(o), i) : n;
        }, i.bins = function(o) {
          return arguments.length ? (r = typeof o == "number" ? function(u) {
            return du(u, o);
          } : Ct(o), i) : r;
        }, i.frequency = function(o) {
          return arguments.length ? (t = !!o, i) : t;
        }, i;
      };
      function vc(t, e) {
        return du(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function du(t, e) {
        for (var n = -1, r = +t[0], i = (t[1] - r) / e, o = []; ++n <= e; ) o[n] = i * n + r;
        return o;
      }
      function _c(t) {
        return [f.min(t), f.max(t)];
      }
      f.layout.pack = function() {
        var t = f.layout.hierarchy().sort(yc), e = 0, n = [1, 1], r;
        function i(o, u) {
          var a = t.call(this, o, u), s = a[0], l = n[0], c = n[1], h = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
            return r;
          };
          if (s.x = s.y = 0, Me(s, function(m) {
            m.r = +h(m.value);
          }), Me(s, mu), e) {
            var d = e * (r ? 1 : Math.max(2 * s.r / l, 2 * s.r / c)) / 2;
            Me(s, function(m) {
              m.r += d;
            }), Me(s, mu), Me(s, function(m) {
              m.r -= d;
            });
          }
          return vu(s, l / 2, c / 2, r ? 1 : 1 / Math.max(2 * s.r / l, 2 * s.r / c)), a;
        }
        return i.size = function(o) {
          return arguments.length ? (n = o, i) : n;
        }, i.radius = function(o) {
          return arguments.length ? (r = o == null || typeof o == "function" ? o : +o, i) : r;
        }, i.padding = function(o) {
          return arguments.length ? (e = +o, i) : e;
        }, Vn(i, t);
      };
      function yc(t, e) {
        return t.value - e.value;
      }
      function Zi(t, e) {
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
        var e, n = 1 / 0, r = -1 / 0, i = 1 / 0, o = -1 / 0, u, a, s, l, c, h, d;
        function m(y) {
          n = Math.min(y.x - y.r, n), r = Math.max(y.x + y.r, r), i = Math.min(y.y - y.r, i), o = Math.max(y.y + y.r, o);
        }
        if (e.forEach(wc), u = e[0], u.x = -u.r, u.y = 0, m(u), d > 1 && (a = e[1], a.x = a.r, a.y = 0, m(a), d > 2))
          for (s = e[2], _u(u, a, s), m(s), Zi(u, s), u._pack_prev = s, Zi(s, a), a = u._pack_next, l = 3; l < d; l++) {
            _u(u, a, s = e[l]);
            var w = 0, p = 1, g = 1;
            for (c = a._pack_next; c !== a; c = c._pack_next, p++)
              if (gu(c, s)) {
                w = 1;
                break;
              }
            if (w == 1)
              for (h = u._pack_prev; h !== c._pack_prev && !gu(h, s); h = h._pack_prev, g++)
                ;
            w ? (p < g || p == g && a.r < u.r ? pu(u, a = c) : pu(u = h, a), l--) : (Zi(u, s), a = s, m(s));
          }
        var v = (n + r) / 2, b = (i + o) / 2, _ = 0;
        for (l = 0; l < d; l++)
          s = e[l], s.x -= v, s.y -= b, _ = Math.max(_, s.r + Math.sqrt(s.x * s.x + s.y * s.y));
        t.r = _, e.forEach(bc);
      }
      function wc(t) {
        t._pack_next = t._pack_prev = t;
      }
      function bc(t) {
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
          var s = 0.5 + (r - u) / (2 * a), l = Math.sqrt(Math.max(0, 2 * u * (r + a) - (r -= a) * r - u * u)) / (2 * a);
          n.x = t.x + s * i + l * o, n.y = t.y + s * o - l * i;
        } else
          n.x = t.x + r, n.y = t.y;
      }
      f.layout.tree = function() {
        var t = f.layout.hierarchy().sort(null).value(null), e = yu, n = [1, 1], r = null;
        function i(c, h) {
          var d = t.call(this, c, h), m = d[0], w = o(m);
          if (Me(w, u), w.parent.m = -w.z, Xn(w, a), r) Xn(m, l);
          else {
            var p = m, g = m, v = m;
            Xn(m, function(C) {
              C.x < p.x && (p = C), C.x > g.x && (g = C), C.depth > v.depth && (v = C);
            });
            var b = e(p, g) / 2 - p.x, _ = n[0] / (g.x + e(g, p) / 2 + b), y = n[1] / (v.depth || 1);
            Xn(m, function(C) {
              C.x = (C.x + b) * _, C.y = C.depth * y;
            });
          }
          return d;
        }
        function o(c) {
          for (var h = {
            A: null,
            children: [c]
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
        function u(c) {
          var h = c.children, d = c.parent.children, m = c.i ? d[c.i - 1] : null;
          if (h.length) {
            xc(c);
            var w = (h[0].z + h[h.length - 1].z) / 2;
            m ? (c.z = m.z + e(c._, m._), c.m = c.z - w) : c.z = w;
          } else m && (c.z = m.z + e(c._, m._));
          c.parent.A = s(c, m, c.parent.A || d[0]);
        }
        function a(c) {
          c._.x = c.z + c.parent.m, c.m += c.parent.m;
        }
        function s(c, h, d) {
          if (h) {
            for (var m = c, w = c, p = h, g = m.parent.children[0], v = m.m, b = w.m, _ = p.m, y = g.m, C; p = Ki(p), m = Qi(m), p && m; )
              g = Qi(g), w = Ki(w), w.a = c, C = p.z + _ - m.z - v + e(p._, m._), C > 0 && (Mc(kc(p, c, d), c, C), v += C, b += C), _ += p.m, v += m.m, y += g.m, b += w.m;
            p && !Ki(w) && (w.t = p, w.m += _ - b), m && !Qi(g) && (g.t = m, g.m += v - y, d = c);
          }
          return d;
        }
        function l(c) {
          c.x *= n[0], c.y = c.depth * n[1];
        }
        return i.separation = function(c) {
          return arguments.length ? (e = c, i) : e;
        }, i.size = function(c) {
          return arguments.length ? (r = (n = c) == null ? l : null, i) : r ? null : n;
        }, i.nodeSize = function(c) {
          return arguments.length ? (r = (n = c) == null ? null : l, i) : r ? n : null;
        }, Vn(i, t);
      };
      function yu(t, e) {
        return t.parent == e.parent ? 1 : 2;
      }
      function Qi(t) {
        var e = t.children;
        return e.length ? e[0] : t.t;
      }
      function Ki(t) {
        var e = t.children, n;
        return (n = e.length) ? e[n - 1] : t.t;
      }
      function Mc(t, e, n) {
        var r = n / (e.i - t.i);
        e.c -= r, e.s += n, t.c += r, e.z += n, e.m += n;
      }
      function xc(t) {
        for (var e = 0, n = 0, r = t.children, i = r.length, o; --i >= 0; )
          o = r[i], o.z += e, o.m += e, e += o.s + (n += o.c);
      }
      function kc(t, e, n) {
        return t.a.parent === e.parent ? t.a : n;
      }
      f.layout.cluster = function() {
        var t = f.layout.hierarchy().sort(null).value(null), e = yu, n = [1, 1], r = !1;
        function i(o, u) {
          var a = t.call(this, o, u), s = a[0], l, c = 0;
          Me(s, function(p) {
            var g = p.children;
            g && g.length ? (p.x = Cc(g), p.y = Sc(g)) : (p.x = l ? c += e(p, l) : 0, p.y = 0, l = p);
          });
          var h = wu(s), d = bu(s), m = h.x - e(h, d) / 2, w = d.x + e(d, h) / 2;
          return Me(s, r ? function(p) {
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
        }, Vn(i, t);
      };
      function Sc(t) {
        return 1 + f.max(t, function(e) {
          return e.y;
        });
      }
      function Cc(t) {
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
      f.layout.treemap = function() {
        var t = f.layout.hierarchy(), e = Math.round, n = [1, 1], r = null, i = Ji, o = !1, u, a = "squarify", s = 0.5 * (1 + Math.sqrt(5));
        function l(p, g) {
          for (var v = -1, b = p.length, _, y; ++v < b; )
            y = (_ = p[v]).value * (g < 0 ? 0 : g), _.area = isNaN(y) || y <= 0 ? 0 : y;
        }
        function c(p) {
          var g = p.children;
          if (g && g.length) {
            var v = i(p), b = [], _ = g.slice(), y, C = 1 / 0, S, k = a === "slice" ? v.dx : a === "dice" ? v.dy : a === "slice-dice" ? p.depth & 1 ? v.dy : v.dx : Math.min(v.dx, v.dy), x;
            for (l(_, v.dx * v.dy / p.value), b.area = 0; (x = _.length) > 0; )
              b.push(y = _[x - 1]), b.area += y.area, a !== "squarify" || (S = d(b, k)) <= C ? (_.pop(), C = S) : (b.area -= b.pop().area, m(b, k, v, !1), k = Math.min(v.dx, v.dy), b.length = b.area = 0, C = 1 / 0);
            b.length && (m(b, k, v, !0), b.length = b.area = 0), g.forEach(c);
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
          return v.x = v.y = 0, v.value ? (v.dx = n[0], v.dy = n[1]) : v.dx = v.dy = 0, u && t.revalue(v), l([v], v.dx * v.dy / v.value), (u ? h : c)(v), o && (u = g), g;
        }
        return w.size = function(p) {
          return arguments.length ? (n = p, w) : n;
        }, w.padding = function(p) {
          if (!arguments.length) return r;
          function g(_) {
            var y = p.call(w, _, _.depth);
            return y == null ? Ji(_) : Mu(_, typeof y == "number" ? [y, y, y, y] : y);
          }
          function v(_) {
            return Mu(_, p);
          }
          var b;
          return i = (r = p) == null ? Ji : (b = typeof p) == "function" ? g : (b === "number" && (p = [p, p, p, p]), v), w;
        }, w.round = function(p) {
          return arguments.length ? (e = p ? Math.round : Number, w) : e != Number;
        }, w.sticky = function(p) {
          return arguments.length ? (o = p, u = null, w) : o;
        }, w.ratio = function(p) {
          return arguments.length ? (s = p, w) : s;
        }, w.mode = function(p) {
          return arguments.length ? (a = p + "", w) : a;
        }, Vn(w, t);
      };
      function Ji(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function Mu(t, e) {
        var n = t.x + e[3], r = t.y + e[0], i = t.dx - e[1] - e[3], o = t.dy - e[0] - e[2];
        return i < 0 && (n += i / 2, i = 0), o < 0 && (r += o / 2, o = 0), {
          x: n,
          y: r,
          dx: i,
          dy: o
        };
      }
      f.random = {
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
          var t = f.random.normal.apply(f, arguments);
          return function() {
            return Math.exp(t());
          };
        },
        bates: function(t) {
          var e = f.random.irwinHall(t);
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
      }, f.scale = {};
      function En(t) {
        var e = t[0], n = t[t.length - 1];
        return e < n ? [e, n] : [n, e];
      }
      function $r(t) {
        return t.rangeExtent ? t.rangeExtent() : En(t.range());
      }
      function Ec(t, e, n, r) {
        var i = n(t[0], t[1]), o = r(e[0], e[1]);
        return function(u) {
          return o(i(u));
        };
      }
      function Fr(t, e) {
        var n = 0, r = t.length - 1, i = t[n], o = t[r], u;
        return o < i && (u = n, n = r, r = u, u = i, i = o, o = u), t[n] = e.floor(i), t[r] = e.ceil(o), t;
      }
      function xu(t) {
        return t ? {
          floor: function(e) {
            return Math.floor(e / t) * t;
          },
          ceil: function(e) {
            return Math.ceil(e / t) * t;
          }
        } : Ac;
      }
      var Ac = {
        floor: Tt,
        ceil: Tt
      };
      function zc(t, e, n, r) {
        var i = [], o = [], u = 0, a = Math.min(t.length, e.length) - 1;
        for (t[a] < t[0] && (t = t.slice().reverse(), e = e.slice().reverse()); ++u <= a; )
          i.push(n(t[u - 1], t[u])), o.push(r(e[u - 1], e[u]));
        return function(s) {
          var l = f.bisect(t, s, 1, a) - 1;
          return o[l](i[l](s));
        };
      }
      f.scale.linear = function() {
        return ku([0, 1], [0, 1], rn, !1);
      };
      function ku(t, e, n, r) {
        var i, o;
        function u() {
          var s = Math.min(t.length, e.length) > 2 ? zc : Ec, l = r ? Wl : Xl;
          return i = s(t, e, l, n), o = s(e, t, l, rn), a;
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
          return eo(t, s);
        }, a.tickFormat = function(s, l) {
          return no(t, s, l);
        }, a.nice = function(s) {
          return Su(t, s), u();
        }, a.copy = function() {
          return ku(t, e, n, r);
        }, u();
      }
      function to(t, e) {
        return f.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function Su(t, e) {
        return Fr(t, xu(An(t, e)[2])), Fr(t, xu(An(t, e)[2])), t;
      }
      function An(t, e) {
        e == null && (e = 10);
        var n = En(t), r = n[1] - n[0], i = Math.pow(10, Math.floor(Math.log(r / e) / Math.LN10)), o = e / r * i;
        return o <= 0.15 ? i *= 10 : o <= 0.35 ? i *= 5 : o <= 0.75 && (i *= 2), n[0] = Math.ceil(n[0] / i) * i, n[1] = Math.floor(n[1] / i) * i + i * 0.5, n[2] = i, n;
      }
      function eo(t, e) {
        return f.range.apply(f, An(t, e));
      }
      function no(t, e, n) {
        var r = An(t, e);
        if (n) {
          var i = ta.exec(n);
          if (i.shift(), i[8] === "s") {
            var o = f.formatPrefix(Math.max(B(r[0]), B(r[1])));
            return i[7] || (i[7] = "." + Ir(o.scale(r[2]))), i[8] = "f", n = f.format(i.join("")), function(u) {
              return n(o.scale(u)) + o.symbol;
            };
          }
          i[7] || (i[7] = "." + Tc(i[8], r)), n = i.join("");
        } else
          n = ",." + Ir(r[2]) + "f";
        return f.format(n);
      }
      var Nc = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function Ir(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Tc(t, e) {
        var n = Ir(e[2]);
        return t in Nc ? Math.abs(n - Ir(Math.max(B(e[0]), B(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
      }
      f.scale.log = function() {
        return Cu(f.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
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
          var a = Fr(r.map(i), n ? Math : Rc);
          return t.domain(a), r = a.map(o), u;
        }, u.ticks = function() {
          var a = En(r), s = [], l = a[0], c = a[1], h = Math.floor(i(l)), d = Math.ceil(i(c)), m = e % 1 ? 2 : e;
          if (isFinite(d - h)) {
            if (n) {
              for (; h < d; h++) for (var w = 1; w < m; w++) s.push(o(h) * w);
              s.push(o(h));
            } else
              for (s.push(o(h)); h++ < d; ) for (var w = m - 1; w > 0; w--) s.push(o(h) * w);
            for (h = 0; s[h] < l; h++)
              ;
            for (d = s.length; s[d - 1] > c; d--)
              ;
            s = s.slice(h, d);
          }
          return s;
        }, u.tickFormat = function(a, s) {
          if (!arguments.length) return Eu;
          arguments.length < 2 ? s = Eu : typeof s != "function" && (s = f.format(s));
          var l = Math.max(1, e * a / u.ticks().length);
          return function(c) {
            var h = c / o(Math.round(i(c)));
            return h * e < e - 0.5 && (h *= e), h <= l ? s(c) : "";
          };
        }, u.copy = function() {
          return Cu(t.copy(), e, n, r);
        }, to(u, t);
      }
      var Eu = f.format(".0e"), Rc = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      f.scale.pow = function() {
        return Au(f.scale.linear(), 1, [0, 1]);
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
          return eo(n, u);
        }, o.tickFormat = function(u, a) {
          return no(n, u, a);
        }, o.nice = function(u) {
          return o.domain(Su(n, u));
        }, o.exponent = function(u) {
          return arguments.length ? (r = Or(e = u), i = Or(1 / e), t.domain(n.map(r)), o) : e;
        }, o.copy = function() {
          return Au(t.copy(), e, n);
        }, to(o, t);
      }
      function Or(t) {
        return function(e) {
          return e < 0 ? -Math.pow(-e, t) : Math.pow(e, t);
        };
      }
      f.scale.sqrt = function() {
        return f.scale.pow().exponent(0.5);
      }, f.scale.ordinal = function() {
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
          return f.range(t.length).map(function(l) {
            return a + s * l;
          });
        }
        return o.domain = function(a) {
          if (!arguments.length) return t;
          t = [], n = new bt();
          for (var s = -1, l = a.length, c; ++s < l; ) n.has(c = a[s]) || n.set(c, t.push(c));
          return o[e.t].apply(o, e.a);
        }, o.range = function(a) {
          return arguments.length ? (r = a, i = 0, e = {
            t: "range",
            a: arguments
          }, o) : r;
        }, o.rangePoints = function(a, s) {
          arguments.length < 2 && (s = 0);
          var l = a[0], c = a[1], h = t.length < 2 ? (l = (l + c) / 2, 0) : (c - l) / (t.length - 1 + s);
          return r = u(l + h * s / 2, h), i = 0, e = {
            t: "rangePoints",
            a: arguments
          }, o;
        }, o.rangeRoundPoints = function(a, s) {
          arguments.length < 2 && (s = 0);
          var l = a[0], c = a[1], h = t.length < 2 ? (l = c = Math.round((l + c) / 2), 0) : (c - l) / (t.length - 1 + s) | 0;
          return r = u(l + Math.round(h * s / 2 + (c - l - (t.length - 1 + s) * h) / 2), h), i = 0, e = {
            t: "rangeRoundPoints",
            a: arguments
          }, o;
        }, o.rangeBands = function(a, s, l) {
          arguments.length < 2 && (s = 0), arguments.length < 3 && (l = s);
          var c = a[1] < a[0], h = a[c - 0], d = a[1 - c], m = (d - h) / (t.length - s + 2 * l);
          return r = u(h + m * l, m), c && r.reverse(), i = m * (1 - s), e = {
            t: "rangeBands",
            a: arguments
          }, o;
        }, o.rangeRoundBands = function(a, s, l) {
          arguments.length < 2 && (s = 0), arguments.length < 3 && (l = s);
          var c = a[1] < a[0], h = a[c - 0], d = a[1 - c], m = Math.floor((d - h) / (t.length - s + 2 * l));
          return r = u(h + Math.round((d - h - (t.length - s) * m) / 2), m), c && r.reverse(), i = Math.round(m * (1 - s)), e = {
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
      f.scale.category10 = function() {
        return f.scale.ordinal().range(Lc);
      }, f.scale.category20 = function() {
        return f.scale.ordinal().range(Pc);
      }, f.scale.category20b = function() {
        return f.scale.ordinal().range(qc);
      }, f.scale.category20c = function() {
        return f.scale.ordinal().range(Dc);
      };
      var Lc = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(rr), Pc = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(rr), qc = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(rr), Dc = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(rr);
      f.scale.quantile = function() {
        return Nu([], []);
      };
      function Nu(t, e) {
        var n;
        function r() {
          var o = 0, u = e.length;
          for (n = []; ++o < u; ) n[o - 1] = f.quantile(t, o / u);
          return i;
        }
        function i(o) {
          if (!isNaN(o = +o)) return e[f.bisect(n, o)];
        }
        return i.domain = function(o) {
          return arguments.length ? (t = o.map(yt).filter(wt).sort(dt), r()) : t;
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
      f.scale.quantize = function() {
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
      f.scale.threshold = function() {
        return Ru([0.5], [0, 1]);
      };
      function Ru(t, e) {
        function n(r) {
          if (r <= r) return e[f.bisect(t, r)];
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
      f.scale.identity = function() {
        return Lu([0, 1]);
      };
      function Lu(t) {
        function e(n) {
          return +n;
        }
        return e.invert = e, e.domain = e.range = function(n) {
          return arguments.length ? (t = n.map(e), e) : t;
        }, e.ticks = function(n) {
          return eo(t, n);
        }, e.tickFormat = function(n, r) {
          return no(t, n, r);
        }, e.copy = function() {
          return Lu(t);
        }, e;
      }
      f.svg = {};
      function $c() {
        return 0;
      }
      f.svg.arc = function() {
        var t = Fc, e = Ic, n = $c, r = Br, i = Pu, o = qu, u = Oc;
        function a() {
          var l = Math.max(0, +t.apply(this, arguments)), c = Math.max(0, +e.apply(this, arguments)), h = i.apply(this, arguments) - Lt, d = o.apply(this, arguments) - Lt, m = Math.abs(d - h), w = h > d ? 0 : 1;
          if (c < l && (p = c, c = l, l = p), m >= bs) return s(c, w) + (l ? s(l, 1 - w) : "") + "Z";
          var p, g, v, b, _ = 0, y = 0, C, S, k, x, N, R, F, q, D = [];
          if ((b = (+u.apply(this, arguments) || 0) / 2) && (v = r === Br ? Math.sqrt(l * l + c * c) : +r.apply(this, arguments), w || (y *= -1), c && (y = Pe(v / c * Math.sin(b))), l && (_ = Pe(v / l * Math.sin(b)))), c) {
            C = c * Math.cos(h + y), S = c * Math.sin(h + y), k = c * Math.cos(d - y), x = c * Math.sin(d - y);
            var A = Math.abs(d - h - 2 * y) <= lt ? 0 : 1;
            if (y && Ur(C, S, k, x) === w ^ A) {
              var T = (h + d) / 2;
              C = c * Math.cos(T), S = c * Math.sin(T), k = x = null;
            }
          } else
            C = S = 0;
          if (l) {
            N = l * Math.cos(d - _), R = l * Math.sin(d - _), F = l * Math.cos(h + _), q = l * Math.sin(h + _);
            var P = Math.abs(h - d + 2 * _) <= lt ? 0 : 1;
            if (_ && Ur(N, R, F, q) === 1 - w ^ P) {
              var z = (h + d) / 2;
              N = l * Math.cos(z), R = l * Math.sin(z), F = q = null;
            }
          } else
            N = R = 0;
          if (m > O && (p = Math.min(Math.abs(c - l) / 2, +n.apply(this, arguments))) > 1e-3) {
            g = l < c ^ w ? 0 : 1;
            var L = p, j = p;
            if (m < lt) {
              var tt = F == null ? [N, R] : k == null ? [C, S] : Oi([C, S], [F, q], [k, x], [N, R]), ct = C - tt[0], kt = S - tt[1], Et = k - tt[0], Ht = x - tt[1], Qt = 1 / Math.sin(Math.acos((ct * Et + kt * Ht) / (Math.sqrt(ct * ct + kt * kt) * Math.sqrt(Et * Et + Ht * Ht))) / 2), Gt = Math.sqrt(tt[0] * tt[0] + tt[1] * tt[1]);
              j = Math.min(p, (l - Gt) / (Qt - 1)), L = Math.min(p, (c - Gt) / (Qt + 1));
            }
            if (k != null) {
              var te = jr(F == null ? [N, R] : [F, q], [C, S], c, L, w), Ut = jr([k, x], [N, R], c, L, w);
              p === L ? D.push("M", te[0], "A", L, ",", L, " 0 0,", g, " ", te[1], "A", c, ",", c, " 0 ", 1 - w ^ Ur(te[1][0], te[1][1], Ut[1][0], Ut[1][1]), ",", w, " ", Ut[1], "A", L, ",", L, " 0 0,", g, " ", Ut[0]) : D.push("M", te[0], "A", L, ",", L, " 0 1,", g, " ", Ut[0]);
            } else
              D.push("M", C, ",", S);
            if (F != null) {
              var ee = jr([C, S], [F, q], l, -j, w), un = jr([N, R], k == null ? [C, S] : [k, x], l, -j, w);
              p === j ? D.push("L", un[0], "A", j, ",", j, " 0 0,", g, " ", un[1], "A", l, ",", l, " 0 ", w ^ Ur(un[1][0], un[1][1], ee[1][0], ee[1][1]), ",", 1 - w, " ", ee[1], "A", j, ",", j, " 0 0,", g, " ", ee[0]) : D.push("L", un[0], "A", j, ",", j, " 0 0,", g, " ", ee[0]);
            } else
              D.push("L", N, ",", R);
          } else
            D.push("M", C, ",", S), k != null && D.push("A", c, ",", c, " 0 ", A, ",", w, " ", k, ",", x), D.push("L", N, ",", R), F != null && D.push("A", l, ",", l, " 0 ", P, ",", 1 - w, " ", F, ",", q);
          return D.push("Z"), D.join("");
        }
        function s(l, c) {
          return "M0," + l + "A" + l + "," + l + " 0 1," + c + " 0," + -l + "A" + l + "," + l + " 0 1," + c + " 0," + l;
        }
        return a.innerRadius = function(l) {
          return arguments.length ? (t = Ct(l), a) : t;
        }, a.outerRadius = function(l) {
          return arguments.length ? (e = Ct(l), a) : e;
        }, a.cornerRadius = function(l) {
          return arguments.length ? (n = Ct(l), a) : n;
        }, a.padRadius = function(l) {
          return arguments.length ? (r = l == Br ? Br : Ct(l), a) : r;
        }, a.startAngle = function(l) {
          return arguments.length ? (i = Ct(l), a) : i;
        }, a.endAngle = function(l) {
          return arguments.length ? (o = Ct(l), a) : o;
        }, a.padAngle = function(l) {
          return arguments.length ? (u = Ct(l), a) : u;
        }, a.centroid = function() {
          var l = (+t.apply(this, arguments) + +e.apply(this, arguments)) / 2, c = (+i.apply(this, arguments) + +o.apply(this, arguments)) / 2 - Lt;
          return [Math.cos(c) * l, Math.sin(c) * l];
        }, a;
      };
      var Br = "auto";
      function Fc(t) {
        return t.innerRadius;
      }
      function Ic(t) {
        return t.outerRadius;
      }
      function Pu(t) {
        return t.startAngle;
      }
      function qu(t) {
        return t.endAngle;
      }
      function Oc(t) {
        return t && t.padAngle;
      }
      function Ur(t, e, n, r) {
        return (t - n) * e - (e - r) * t > 0 ? 0 : 1;
      }
      function jr(t, e, n, r, i) {
        var o = t[0] - e[0], u = t[1] - e[1], a = (i ? r : -r) / Math.sqrt(o * o + u * u), s = a * u, l = -a * o, c = t[0] + s, h = t[1] + l, d = e[0] + s, m = e[1] + l, w = (c + d) / 2, p = (h + m) / 2, g = d - c, v = m - h, b = g * g + v * v, _ = n - r, y = c * m - d * h, C = (v < 0 ? -1 : 1) * Math.sqrt(Math.max(0, _ * _ * b - y * y)), S = (y * v - g * C) / b, k = (-y * g - v * C) / b, x = (y * v + g * C) / b, N = (-y * g + v * C) / b, R = S - w, F = k - p, q = x - w, D = N - p;
        return R * R + F * F > q * q + D * D && (S = x, k = N), [[S - s, k - l], [S * n / _, k * n / _]];
      }
      function Du(t) {
        var e = bn, n = Bn, r = Fn, i = he, o = i.key, u = 0.7;
        function a(s) {
          var l = [], c = [], h = -1, d = s.length, m, w = Ct(e), p = Ct(n);
          function g() {
            l.push("M", i(t(c), u));
          }
          for (; ++h < d; )
            r.call(this, m = s[h], h) ? c.push([+w.call(this, m, h), +p.call(this, m, h)]) : c.length && (g(), c = []);
          return c.length && g(), l.length ? l.join("") : null;
        }
        return a.x = function(s) {
          return arguments.length ? (e = s, a) : e;
        }, a.y = function(s) {
          return arguments.length ? (n = s, a) : n;
        }, a.defined = function(s) {
          return arguments.length ? (r = s, a) : r;
        }, a.interpolate = function(s) {
          return arguments.length ? (typeof s == "function" ? o = i = s : o = (i = ro.get(s) || he).key, a) : o;
        }, a.tension = function(s) {
          return arguments.length ? (u = s, a) : u;
        }, a;
      }
      f.svg.line = function() {
        return Du(Tt);
      };
      var ro = f.map({
        linear: he,
        "linear-closed": $u,
        step: Bc,
        "step-before": io,
        "step-after": oo,
        basis: Fu,
        "basis-open": Gc,
        "basis-closed": Yc,
        bundle: Vc,
        cardinal: Hc,
        "cardinal-open": Uc,
        "cardinal-closed": jc,
        monotone: Zc
      });
      ro.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function he(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function $u(t) {
        return t.join("L") + "Z";
      }
      function Bc(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r[0] + (r = t[e])[0]) / 2, "V", r[1]);
        return n > 1 && i.push("H", r[0]), i.join("");
      }
      function io(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("V", (r = t[e])[1], "H", r[0]);
        return i.join("");
      }
      function oo(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r = t[e])[0], "V", r[1]);
        return i.join("");
      }
      function Uc(t, e) {
        return t.length < 4 ? he(t) : t[1] + Hr(t.slice(1, -1), ao(t, e));
      }
      function jc(t, e) {
        return t.length < 3 ? $u(t) : t[0] + Hr((t.push(t[0]), t), ao([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function Hc(t, e) {
        return t.length < 3 ? he(t) : t[0] + Hr(t, ao(t, e));
      }
      function Hr(t, e) {
        if (e.length < 1 || t.length != e.length && t.length != e.length + 2)
          return he(t);
        var n = t.length != e.length, r = "", i = t[0], o = t[1], u = e[0], a = u, s = 1;
        if (n && (r += "Q" + (o[0] - u[0] * 2 / 3) + "," + (o[1] - u[1] * 2 / 3) + "," + o[0] + "," + o[1], i = t[1], s = 2), e.length > 1) {
          a = e[1], o = t[s], s++, r += "C" + (i[0] + u[0]) + "," + (i[1] + u[1]) + "," + (o[0] - a[0]) + "," + (o[1] - a[1]) + "," + o[0] + "," + o[1];
          for (var l = 2; l < e.length; l++, s++)
            o = t[s], a = e[l], r += "S" + (o[0] - a[0]) + "," + (o[1] - a[1]) + "," + o[0] + "," + o[1];
        }
        if (n) {
          var c = t[s];
          r += "Q" + (o[0] + a[0] * 2 / 3) + "," + (o[1] + a[1] * 2 / 3) + "," + c[0] + "," + c[1];
        }
        return r;
      }
      function ao(t, e) {
        for (var n = [], r = (1 - e) / 2, i, o = t[0], u = t[1], a = 1, s = t.length; ++a < s; )
          i = o, o = u, u = t[a], n.push([r * (u[0] - i[0]), r * (u[1] - i[1])]);
        return n;
      }
      function Fu(t) {
        if (t.length < 3) return he(t);
        var e = 1, n = t.length, r = t[0], i = r[0], o = r[1], u = [i, i, i, (r = t[1])[0]], a = [o, o, o, r[1]], s = [i, ",", o, "L", ie(Oe, u), ",", ie(Oe, a)];
        for (t.push(t[n - 1]); ++e <= n; )
          r = t[e], u.shift(), u.push(r[0]), a.shift(), a.push(r[1]), uo(s, u, a);
        return t.pop(), s.push("L", r), s.join("");
      }
      function Gc(t) {
        if (t.length < 4) return he(t);
        for (var e = [], n = -1, r = t.length, i, o = [0], u = [0]; ++n < 3; )
          i = t[n], o.push(i[0]), u.push(i[1]);
        for (e.push(ie(Oe, o) + "," + ie(Oe, u)), --n; ++n < r; )
          i = t[n], o.shift(), o.push(i[0]), u.shift(), u.push(i[1]), uo(e, o, u);
        return e.join("");
      }
      function Yc(t) {
        for (var e, n = -1, r = t.length, i = r + 4, o, u = [], a = []; ++n < 4; )
          o = t[n % r], u.push(o[0]), a.push(o[1]);
        for (e = [ie(Oe, u), ",", ie(Oe, a)], --n; ++n < i; )
          o = t[n % r], u.shift(), u.push(o[0]), a.shift(), a.push(o[1]), uo(e, u, a);
        return e.join("");
      }
      function Vc(t, e) {
        var n = t.length - 1;
        if (n)
          for (var r = t[0][0], i = t[0][1], o = t[n][0] - r, u = t[n][1] - i, a = -1, s, l; ++a <= n; )
            s = t[a], l = a / n, s[0] = e * s[0] + (1 - e) * (r + l * o), s[1] = e * s[1] + (1 - e) * (i + l * u);
        return Fu(t);
      }
      function ie(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var Iu = [0, 2 / 3, 1 / 3, 0], Ou = [0, 1 / 3, 2 / 3, 0], Oe = [0, 1 / 6, 2 / 3, 1 / 6];
      function uo(t, e, n) {
        t.push("C", ie(Iu, e), ",", ie(Iu, n), ",", ie(Ou, e), ",", ie(Ou, n), ",", ie(Oe, e), ",", ie(Oe, n));
      }
      function so(t, e) {
        return (e[1] - t[1]) / (e[0] - t[0]);
      }
      function Xc(t) {
        for (var e = 0, n = t.length - 1, r = [], i = t[0], o = t[1], u = r[0] = so(i, o); ++e < n; )
          r[e] = (u + (u = so(i = o, o = t[e + 1]))) / 2;
        return r[e] = u, r;
      }
      function Wc(t) {
        for (var e = [], n, r, i, o, u = Xc(t), a = -1, s = t.length - 1; ++a < s; )
          n = so(t[a], t[a + 1]), B(n) < O ? u[a] = u[a + 1] = 0 : (r = u[a] / n, i = u[a + 1] / n, o = r * r + i * i, o > 9 && (o = n * 3 / Math.sqrt(o), u[a] = o * r, u[a + 1] = o * i));
        for (a = -1; ++a <= s; )
          o = (t[Math.min(s, a + 1)][0] - t[Math.max(0, a - 1)][0]) / (6 * (1 + u[a] * u[a])), e.push([o || 0, u[a] * o || 0]);
        return e;
      }
      function Zc(t) {
        return t.length < 3 ? he(t) : t[0] + Hr(t, Wc(t));
      }
      f.svg.line.radial = function() {
        var t = Du(Bu);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function Bu(t) {
        for (var e, n = -1, r = t.length, i, o; ++n < r; )
          e = t[n], i = e[0], o = e[1] - Lt, e[0] = i * Math.cos(o), e[1] = i * Math.sin(o);
        return t;
      }
      function Uu(t) {
        var e = bn, n = bn, r = 0, i = Bn, o = Fn, u = he, a = u.key, s = u, l = "L", c = 0.7;
        function h(d) {
          var m = [], w = [], p = [], g = -1, v = d.length, b, _ = Ct(e), y = Ct(r), C = e === n ? function() {
            return k;
          } : Ct(n), S = r === i ? function() {
            return x;
          } : Ct(i), k, x;
          function N() {
            m.push("M", u(t(p), c), l, s(t(w.reverse()), c), "Z");
          }
          for (; ++g < v; )
            o.call(this, b = d[g], g) ? (w.push([k = +_.call(this, b, g), x = +y.call(this, b, g)]), p.push([+C.call(this, b, g), +S.call(this, b, g)])) : w.length && (N(), w = [], p = []);
          return w.length && N(), m.length ? m.join("") : null;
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
          return arguments.length ? (typeof d == "function" ? a = u = d : a = (u = ro.get(d) || he).key, s = u.reverse || u, l = u.closed ? "M" : "L", h) : a;
        }, h.tension = function(d) {
          return arguments.length ? (c = d, h) : c;
        }, h;
      }
      io.reverse = oo, oo.reverse = io, f.svg.area = function() {
        return Uu(Tt);
      }, f.svg.area.radial = function() {
        var t = Uu(Bu);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, f.svg.chord = function() {
        var t = qi, e = Di, n = Qc, r = Pu, i = qu;
        function o(c, h) {
          var d = u(this, t, c, h), m = u(this, e, c, h);
          return "M" + d.p0 + s(d.r, d.p1, d.a1 - d.a0) + (a(d, m) ? l(d.r, d.p1, d.r, d.p0) : l(d.r, d.p1, m.r, m.p0) + s(m.r, m.p1, m.a1 - m.a0) + l(m.r, m.p1, d.r, d.p0)) + "Z";
        }
        function u(c, h, d, m) {
          var w = h.call(c, d, m), p = n.call(c, w, m), g = r.call(c, w, m) - Lt, v = i.call(c, w, m) - Lt;
          return {
            r: p,
            a0: g,
            a1: v,
            p0: [p * Math.cos(g), p * Math.sin(g)],
            p1: [p * Math.cos(v), p * Math.sin(v)]
          };
        }
        function a(c, h) {
          return c.a0 == h.a0 && c.a1 == h.a1;
        }
        function s(c, h, d) {
          return "A" + c + "," + c + " 0 " + +(d > lt) + ",1 " + h;
        }
        function l(c, h, d, m) {
          return "Q 0,0 " + m;
        }
        return o.radius = function(c) {
          return arguments.length ? (n = Ct(c), o) : n;
        }, o.source = function(c) {
          return arguments.length ? (t = Ct(c), o) : t;
        }, o.target = function(c) {
          return arguments.length ? (e = Ct(c), o) : e;
        }, o.startAngle = function(c) {
          return arguments.length ? (r = Ct(c), o) : r;
        }, o.endAngle = function(c) {
          return arguments.length ? (i = Ct(c), o) : i;
        }, o;
      };
      function Qc(t) {
        return t.radius;
      }
      f.svg.diagonal = function() {
        var t = qi, e = Di, n = ju;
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
      function ju(t) {
        return [t.x, t.y];
      }
      f.svg.diagonal.radial = function() {
        var t = f.svg.diagonal(), e = ju, n = t.projection;
        return t.projection = function(r) {
          return arguments.length ? n(Kc(e = r)) : e;
        }, t;
      };
      function Kc(t) {
        return function() {
          var e = t.apply(this, arguments), n = e[0], r = e[1] - Lt;
          return [n * Math.cos(r), n * Math.sin(r)];
        };
      }
      f.svg.symbol = function() {
        var t = tf, e = Jc;
        function n(r, i) {
          return (Gu.get(t.call(this, r, i)) || Hu)(e.call(this, r, i));
        }
        return n.type = function(r) {
          return arguments.length ? (t = Ct(r), n) : t;
        }, n.size = function(r) {
          return arguments.length ? (e = Ct(r), n) : e;
        }, n;
      };
      function Jc() {
        return 64;
      }
      function tf() {
        return "circle";
      }
      function Hu(t) {
        var e = Math.sqrt(t / lt);
        return "M0," + e + "A" + e + "," + e + " 0 1,1 0," + -e + "A" + e + "," + e + " 0 1,1 0," + e + "Z";
      }
      var Gu = f.map({
        circle: Hu,
        cross: function(t) {
          var e = Math.sqrt(t / 5) / 2;
          return "M" + -3 * e + "," + -e + "H" + -e + "V" + -3 * e + "H" + e + "V" + -e + "H" + 3 * e + "V" + e + "H" + e + "V" + 3 * e + "H" + -e + "V" + e + "H" + -3 * e + "Z";
        },
        diamond: function(t) {
          var e = Math.sqrt(t / (2 * Yu)), n = e * Yu;
          return "M0," + -e + "L" + n + ",0 0," + e + " " + -n + ",0Z";
        },
        square: function(t) {
          var e = Math.sqrt(t) / 2;
          return "M" + -e + "," + -e + "L" + e + "," + -e + " " + e + "," + e + " " + -e + "," + e + "Z";
        },
        "triangle-down": function(t) {
          var e = Math.sqrt(t / Gr), n = e * Gr / 2;
          return "M0," + n + "L" + e + "," + -n + " " + -e + "," + -n + "Z";
        },
        "triangle-up": function(t) {
          var e = Math.sqrt(t / Gr), n = e * Gr / 2;
          return "M0," + -n + "L" + e + "," + n + " " + -e + "," + n + "Z";
        }
      });
      f.svg.symbolTypes = Gu.keys();
      var Gr = Math.sqrt(3), Yu = Math.tan(30 * ut);
      vt.transition = function(t) {
        for (var e = on || ++Xu, n = co(t), r = [], i, o, u = Vr || {
          time: Date.now(),
          ease: Tl,
          delay: 0,
          duration: 250
        }, a = -1, s = this.length; ++a < s; ) {
          r.push(i = []);
          for (var l = this[a], c = -1, h = l.length; ++c < h; )
            (o = l[c]) && Xr(o, c, n, e, u), i.push(o);
        }
        return Wn(r, n, e);
      }, vt.interrupt = function(t) {
        return this.each(t == null ? Yr : Vu(co(t)));
      };
      var Yr = Vu(co());
      function Vu(t) {
        return function() {
          var e, n, r;
          (e = this[t]) && (r = e[n = e.active]) && (r.timer.c = null, r.timer.t = NaN, --e.count ? delete e[n] : delete this[t], e.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
        };
      }
      function Wn(t, e, n) {
        return pn(t, $t), t.namespace = e, t.id = n, t;
      }
      var $t = [], Xu = 0, on, Vr;
      $t.call = vt.call, $t.empty = vt.empty, $t.node = vt.node, $t.size = vt.size, f.transition = function(t, e) {
        return t && t.transition ? on ? t.transition(e) : t : f.selection().transition(t);
      }, f.transition.prototype = $t, $t.select = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, u;
        t = Pn(t);
        for (var a = -1, s = this.length; ++a < s; ) {
          r.push(i = []);
          for (var l = this[a], c = -1, h = l.length; ++c < h; )
            (u = l[c]) && (o = t.call(u, u.__data__, c, a)) ? ("__data__" in u && (o.__data__ = u.__data__), Xr(o, c, n, e, u[n][e]), i.push(o)) : i.push(null);
        }
        return Wn(r, n, e);
      }, $t.selectAll = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, u, a, s;
        t = H(t);
        for (var l = -1, c = this.length; ++l < c; )
          for (var h = this[l], d = -1, m = h.length; ++d < m; )
            if (u = h[d]) {
              s = u[n][e], o = t.call(u, u.__data__, d, l), r.push(i = []);
              for (var w = -1, p = o.length; ++w < p; )
                (a = o[w]) && Xr(a, w, n, e, s), i.push(a);
            }
        return Wn(r, n, e);
      }, $t.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = Ro(t));
        for (var o = 0, u = this.length; o < u; o++) {
          e.push(n = []);
          for (var r = this[o], a = 0, s = r.length; a < s; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return Wn(e, this.namespace, this.id);
      }, $t.tween = function(t, e) {
        var n = this.id, r = this.namespace;
        return arguments.length < 2 ? this.node()[r][n].tween.get(t) : Se(this, e == null ? function(i) {
          i[r][n].tween.remove(t);
        } : function(i) {
          i[r][n].tween.set(t, e);
        });
      };
      function lo(t, e, n, r) {
        var i = t.id, o = t.namespace;
        return Se(t, typeof n == "function" ? function(u, a, s) {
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
        var n = t == "transform" ? lu : rn, r = f.ns.qualify(t);
        function i() {
          this.removeAttribute(r);
        }
        function o() {
          this.removeAttributeNS(r.space, r.local);
        }
        function u(s) {
          return s == null ? i : (s += "", function() {
            var l = this.getAttribute(r), c;
            return l !== s && (c = n(l, s), function(h) {
              this.setAttribute(r, c(h));
            });
          });
        }
        function a(s) {
          return s == null ? o : (s += "", function() {
            var l = this.getAttributeNS(r.space, r.local), c;
            return l !== s && (c = n(l, s), function(h) {
              this.setAttributeNS(r.space, r.local, c(h));
            });
          });
        }
        return lo(this, "attr." + t, e, r.local ? a : u);
      }, $t.attrTween = function(t, e) {
        var n = f.ns.qualify(t);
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
            var a = ft(this).getComputedStyle(this, null).getPropertyValue(t), s;
            return a !== u && (s = rn(a, u), function(l) {
              this.style.setProperty(t, s(l), n);
            });
          });
        }
        return lo(this, "style." + t, e, o);
      }, $t.styleTween = function(t, e, n) {
        arguments.length < 3 && (n = "");
        function r(i, o) {
          var u = e.call(this, i, o, ft(this).getComputedStyle(this, null).getPropertyValue(t));
          return u && function(a) {
            this.style.setProperty(t, u(a), n);
          };
        }
        return this.tween("style." + t, r);
      }, $t.text = function(t) {
        return lo(this, "text", t, ef);
      };
      function ef(t) {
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
        return arguments.length < 1 ? this.node()[n][e].ease : (typeof t != "function" && (t = f.ease.apply(f, arguments)), Se(this, function(r) {
          r[n][e].ease = t;
        }));
      }, $t.delay = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].delay : Se(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].delay = +t.call(r, r.__data__, i, o);
        } : (t = +t, function(r) {
          r[n][e].delay = t;
        }));
      }, $t.duration = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].duration : Se(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].duration = Math.max(1, t.call(r, r.__data__, i, o));
        } : (t = Math.max(1, t), function(r) {
          r[n][e].duration = t;
        }));
      }, $t.each = function(t, e) {
        var n = this.id, r = this.namespace;
        if (arguments.length < 2) {
          var i = Vr, o = on;
          try {
            on = n, Se(this, function(u, a, s) {
              Vr = u[r][n], t.call(u, u.__data__, a, s);
            });
          } finally {
            Vr = i, on = o;
          }
        } else
          Se(this, function(u) {
            var a = u[r][n];
            (a.event || (a.event = f.dispatch("start", "end", "interrupt"))).on(t, e);
          });
        return this;
      }, $t.transition = function() {
        for (var t = this.id, e = ++Xu, n = this.namespace, r = [], i, o, u, a, s = 0, l = this.length; s < l; s++) {
          r.push(i = []);
          for (var o = this[s], c = 0, h = o.length; c < h; c++)
            (u = o[c]) && (a = u[n][t], Xr(u, c, n, e, {
              time: a.time,
              ease: a.ease,
              delay: a.delay + a.duration,
              duration: a.duration
            })), i.push(u);
        }
        return Wn(r, n, e);
      };
      function co(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function Xr(t, e, n, r, i) {
        var o = t[n] || (t[n] = {
          active: 0,
          count: 0
        }), u = o[r], a, s, l, c, h;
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
          s.c = w, fr(function() {
            return s.c && w(p || 1) && (s.c = null, s.t = NaN), 1;
          }, 0, a), o.active = r, u.event && u.event.start.call(t, t.__data__, e), h = [], u.tween.forEach(function(y, C) {
            (C = C.call(t, t.__data__, e)) && h.push(C);
          }), c = u.ease, l = u.duration;
        }
        function w(p) {
          for (var g = p / l, v = c(g), b = h.length; b > 0; )
            h[--b].call(t, v);
          if (g >= 1)
            return u.event && u.event.end.call(t, t.__data__, e), --o.count ? delete o[r] : delete t[n], 1;
        }
        u || (a = i.time, s = fr(d, 0, a), u = o[r] = {
          tween: new bt(),
          time: a,
          timer: s,
          delay: i.delay,
          duration: i.duration,
          ease: i.ease,
          index: e
        }, i = null, ++o.count);
      }
      f.svg.axis = function() {
        var t = f.scale.linear(), e = Wu, n = 6, r = 6, i = 3, o = [10], u = null, a;
        function s(l) {
          l.each(function() {
            var c = f.select(this), h = this.__chart__ || t, d = this.__chart__ = t.copy(), m = u ?? (d.ticks ? d.ticks.apply(d, o) : d.domain()), w = a ?? (d.tickFormat ? d.tickFormat.apply(d, o) : Tt), p = c.selectAll(".tick").data(m, d), g = p.enter().insert("g", ".domain").attr("class", "tick").style("opacity", O), v = f.transition(p.exit()).style("opacity", O).remove(), b = f.transition(p.order()).style("opacity", 1), _ = Math.max(n, 0) + i, y, C = $r(d), S = c.selectAll(".domain").data([0]), k = (S.enter().append("path").attr("class", "domain"), f.transition(S));
            g.append("line"), g.append("text");
            var x = g.select("line"), N = b.select("line"), R = p.select("text").text(w), F = g.select("text"), q = b.select("text"), D = e === "top" || e === "left" ? -1 : 1, A, T, P, z;
            if (e === "bottom" || e === "top" ? (y = rf, A = "x", P = "y", T = "x2", z = "y2", R.attr("dy", D < 0 ? "0em" : ".71em").style("text-anchor", "middle"), k.attr("d", "M" + C[0] + "," + D * r + "V0H" + C[1] + "V" + D * r)) : (y = of, A = "y", P = "x", T = "y2", z = "x2", R.attr("dy", ".32em").style("text-anchor", D < 0 ? "end" : "start"), k.attr("d", "M" + D * r + "," + C[0] + "H0V" + C[1] + "H" + D * r)), x.attr(z, D * n), F.attr(P, D * _), N.attr(T, 0).attr(z, D * n), q.attr(A, 0).attr(P, D * _), d.rangeBand) {
              var L = d, j = L.rangeBand() / 2;
              h = d = function(tt) {
                return L(tt) + j;
              };
            } else h.rangeBand ? h = d : v.call(y, d, h);
            g.call(y, h, d), b.call(y, d, d);
          });
        }
        return s.scale = function(l) {
          return arguments.length ? (t = l, s) : t;
        }, s.orient = function(l) {
          return arguments.length ? (e = l in nf ? l + "" : Wu, s) : e;
        }, s.ticks = function() {
          return arguments.length ? (o = I(arguments), s) : o;
        }, s.tickValues = function(l) {
          return arguments.length ? (u = l, s) : u;
        }, s.tickFormat = function(l) {
          return arguments.length ? (a = l, s) : a;
        }, s.tickSize = function(l) {
          var c = arguments.length;
          return c ? (n = +l, r = +arguments[c - 1], s) : n;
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
      var Wu = "bottom", nf = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function rf(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(" + (isFinite(i) ? i : n(r)) + ",0)";
        });
      }
      function of(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(0," + (isFinite(i) ? i : n(r)) + ")";
        });
      }
      f.svg.brush = function() {
        var t = He(c, "brushstart", "brush", "brushend"), e = null, n = null, r = [0, 0], i = [0, 0], o, u, a = !0, s = !0, l = fo[0];
        function c(p) {
          p.each(function() {
            var g = f.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", w).on("touchstart.brush", w), v = g.selectAll(".background").data([0]);
            v.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), g.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var b = g.selectAll(".resize").data(l, Tt);
            b.exit().remove(), b.enter().append("g").attr("class", function(S) {
              return "resize " + S;
            }).style("cursor", function(S) {
              return af[S];
            }).append("rect").attr("x", function(S) {
              return /[ew]$/.test(S) ? -3 : null;
            }).attr("y", function(S) {
              return /^[ns]/.test(S) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), b.style("display", c.empty() ? "none" : null);
            var _ = f.transition(g), y = f.transition(v), C;
            e && (C = $r(e), y.attr("x", C[0]).attr("width", C[1] - C[0]), d(_)), n && (C = $r(n), y.attr("y", C[0]).attr("height", C[1] - C[0]), m(_)), h(_);
          });
        }
        c.event = function(p) {
          p.each(function() {
            var g = t.of(this, arguments), v = {
              x: r,
              y: i,
              i: o,
              j: u
            }, b = this.__chart__ || v;
            this.__chart__ = v, on ? f.select(this).transition().each("start.brush", function() {
              o = b.i, u = b.j, r = b.x, i = b.y, g({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var _ = Dr(r, v.x), y = Dr(i, v.y);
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
          var p = this, g = f.select(f.event.target), v = t.of(p, arguments), b = f.select(p), _ = g.datum(), y = !/^(n|s)$/.test(_) && e, C = !/^(e|w)$/.test(_) && n, S = g.classed("extent"), k = Jn(p), x, N = f.mouse(p), R, F = f.select(ft(p)).on("keydown.brush", A).on("keyup.brush", T);
          if (f.event.changedTouches ? F.on("touchmove.brush", P).on("touchend.brush", L) : F.on("mousemove.brush", P).on("mouseup.brush", L), b.interrupt().selectAll("*").interrupt(), S)
            N[0] = r[0] - N[0], N[1] = i[0] - N[1];
          else if (_) {
            var q = +/w$/.test(_), D = +/^n/.test(_);
            R = [r[1 - q] - N[0], i[1 - D] - N[1]], N[0] = r[q], N[1] = i[D];
          } else f.event.altKey && (x = N.slice());
          b.style("pointer-events", "none").selectAll(".resize").style("display", null), f.select("body").style("cursor", g.style("cursor")), v({
            type: "brushstart"
          }), P();
          function A() {
            f.event.keyCode == 32 && (S || (x = null, N[0] -= r[1], N[1] -= i[1], S = 2), Kt());
          }
          function T() {
            f.event.keyCode == 32 && S == 2 && (N[0] += r[1], N[1] += i[1], S = 0, Kt());
          }
          function P() {
            var j = f.mouse(p), tt = !1;
            R && (j[0] += R[0], j[1] += R[1]), S || (f.event.altKey ? (x || (x = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), N[0] = r[+(j[0] < x[0])], N[1] = i[+(j[1] < x[1])]) : x = null), y && z(j, e, 0) && (d(b), tt = !0), C && z(j, n, 1) && (m(b), tt = !0), tt && (h(b), v({
              type: "brush",
              mode: S ? "move" : "resize"
            }));
          }
          function z(j, tt, ct) {
            var kt = $r(tt), Et = kt[0], Ht = kt[1], Qt = N[ct], Gt = ct ? i : r, te = Gt[1] - Gt[0], Ut, ee;
            if (S && (Et -= Qt, Ht -= te + Qt), Ut = (ct ? s : a) ? Math.max(Et, Math.min(Ht, j[ct])) : j[ct], S ? ee = (Ut += Qt) + te : (x && (Qt = Math.max(Et, Math.min(Ht, 2 * x[ct] - Ut))), Qt < Ut ? (ee = Ut, Ut = Qt) : ee = Qt), Gt[0] != Ut || Gt[1] != ee)
              return ct ? u = null : o = null, Gt[0] = Ut, Gt[1] = ee, !0;
          }
          function L() {
            P(), b.style("pointer-events", "all").selectAll(".resize").style("display", c.empty() ? "none" : null), f.select("body").style("cursor", null), F.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), k(), v({
              type: "brushend"
            });
          }
        }
        return c.x = function(p) {
          return arguments.length ? (e = p, l = fo[!e << 1 | !n], c) : e;
        }, c.y = function(p) {
          return arguments.length ? (n = p, l = fo[!e << 1 | !n], c) : n;
        }, c.clamp = function(p) {
          return arguments.length ? (e && n ? (a = !!p[0], s = !!p[1]) : e ? a = !!p : n && (s = !!p), c) : e && n ? [a, s] : e ? a : n ? s : null;
        }, c.extent = function(p) {
          var g, v, b, _, y;
          return arguments.length ? (e && (g = p[0], v = p[1], n && (g = g[0], v = v[0]), o = [g, v], e.invert && (g = e(g), v = e(v)), v < g && (y = g, g = v, v = y), (g != r[0] || v != r[1]) && (r = [g, v])), n && (b = p[0], _ = p[1], e && (b = b[1], _ = _[1]), u = [b, _], n.invert && (b = n(b), _ = n(_)), _ < b && (y = b, b = _, _ = y), (b != i[0] || _ != i[1]) && (i = [b, _])), c) : (e && (o ? (g = o[0], v = o[1]) : (g = r[0], v = r[1], e.invert && (g = e.invert(g), v = e.invert(v)), v < g && (y = g, g = v, v = y))), n && (u ? (b = u[0], _ = u[1]) : (b = i[0], _ = i[1], n.invert && (b = n.invert(b), _ = n.invert(_)), _ < b && (y = b, b = _, _ = y))), e && n ? [[g, b], [v, _]] : e ? [g, v] : n && [b, _]);
        }, c.clear = function() {
          return c.empty() || (r = [0, 0], i = [0, 0], o = u = null), c;
        }, c.empty = function() {
          return !!e && r[0] == r[1] || !!n && i[0] == i[1];
        }, f.rebind(c, t, "on");
      };
      var af = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, fo = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], ho = G.format = oa.timeFormat, Zu = ho.utc, Qu = Zu("%Y-%m-%dT%H:%M:%S.%LZ");
      ho.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? po : Qu;
      function po(t) {
        return t.toISOString();
      }
      po.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, po.toString = Qu.toString, G.second = Ze(function(t) {
        return new Bt(Math.floor(t / 1e3) * 1e3);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), G.seconds = G.second.range, G.seconds.utc = G.second.utc.range, G.minute = Ze(function(t) {
        return new Bt(Math.floor(t / 6e4) * 6e4);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), G.minutes = G.minute.range, G.minutes.utc = G.minute.utc.range, G.hour = Ze(function(t) {
        var e = t.getTimezoneOffset() / 60;
        return new Bt((Math.floor(t / 36e5 - e) + e) * 36e5);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 36e5);
      }, function(t) {
        return t.getHours();
      }), G.hours = G.hour.range, G.hours.utc = G.hour.utc.range, G.month = Ze(function(t) {
        return t = G.day(t), t.setDate(1), t;
      }, function(t, e) {
        t.setMonth(t.getMonth() + e);
      }, function(t) {
        return t.getMonth();
      }), G.months = G.month.range, G.months.utc = G.month.utc.range;
      function go(t, e, n) {
        function r(o) {
          return t(o);
        }
        r.invert = function(o) {
          return an(t.invert(o));
        }, r.domain = function(o) {
          return arguments.length ? (t.domain(o), r) : t.domain().map(an);
        };
        function i(o, u) {
          var a = o[1] - o[0], s = a / u, l = f.bisect(Wr, s);
          return l == Wr.length ? [e.year, An(o.map(function(c) {
            return c / 31536e6;
          }), u)[2]] : l ? e[s / Wr[l - 1] < Wr[l] / s ? l - 1 : l] : [sf, An(o, u)[2]];
        }
        return r.nice = function(o, u) {
          var a = r.domain(), s = En(a), l = o == null ? i(s, 10) : typeof o == "number" && i(s, o);
          l && (o = l[0], u = l[1]);
          function c(h) {
            return !isNaN(h) && !o.range(h, an(+h + 1), u).length;
          }
          return r.domain(Fr(a, u > 1 ? {
            floor: function(h) {
              for (; c(h = o.floor(h)); ) h = an(h - 1);
              return h;
            },
            ceil: function(h) {
              for (; c(h = o.ceil(h)); ) h = an(+h + 1);
              return h;
            }
          } : o));
        }, r.ticks = function(o, u) {
          var a = En(r.domain()), s = o == null ? i(a, 10) : typeof o == "number" ? i(a, o) : !o.range && [{
            range: o
          }, u];
          return s && (o = s[0], u = s[1]), o.range(a[0], an(+a[1] + 1), u < 1 ? 1 : u);
        }, r.tickFormat = function() {
          return n;
        }, r.copy = function() {
          return go(t.copy(), e, n);
        }, to(r, t);
      }
      function an(t) {
        return new Date(t);
      }
      var Wr = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], mo = [[G.second, 1], [G.second, 5], [G.second, 15], [G.second, 30], [G.minute, 1], [G.minute, 5], [G.minute, 15], [G.minute, 30], [G.hour, 1], [G.hour, 3], [G.hour, 6], [G.hour, 12], [G.day, 1], [G.day, 2], [G.week, 1], [G.month, 1], [G.month, 3], [G.year, 1]], uf = ho.multi([[".%L", function(t) {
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
      }], ["%Y", Fn]]), sf = {
        range: function(t, e, n) {
          return f.range(Math.ceil(t / n) * n, +e, n).map(an);
        },
        floor: Tt,
        ceil: Tt
      };
      mo.year = G.year, G.scale = function() {
        return go(f.scale.linear(), mo, uf);
      };
      var Ku = mo.map(function(t) {
        return [t[0].utc, t[1]];
      }), lf = Zu.multi([[".%L", function(t) {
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
      }], ["%Y", Fn]]);
      Ku.year = G.year.utc, G.scale.utc = function() {
        return go(f.scale.linear(), Ku, lf);
      }, f.text = Mi(function(t) {
        return t.responseText;
      }), f.json = function(t, e) {
        return ar(t, "application/json", cf, e);
      };
      function cf(t) {
        return JSON.parse(t.responseText);
      }
      f.html = function(t, e) {
        return ar(t, "text/html", ff, e);
      };
      function ff(t) {
        var e = Y.createRange();
        return e.selectNode(Y.body), e.createContextualFragment(t.responseText);
      }
      f.xml = Mi(function(t) {
        return t.responseXML;
      }), M.exports ? M.exports = f : this.d3 = f;
    }).call(globalThis);
  })(vo)), vo.exports;
}
var xf = Mf();
const Yt = /* @__PURE__ */ bf(xf);
let Co = { timebuckets: [], formatNumber: (M) => M };
function yo({ timebuckets: M = [], formatNumber: f = null } = {}) {
  Co = {
    timebuckets: M,
    formatNumber: typeof f == "function" ? f : (E) => E
  };
}
function os() {
  return typeof window < "u" ? window.jQuery : null;
}
const cn = {
  header(M, f) {
    const E = os();
    if (!E) return;
    const I = E("#grid_graph");
    I.html("");
    const Y = f.range(), st = f.rangeBand(), ft = Yt.select(I.get(0)).append("svg");
    ft.attr("height", "15px"), ft.attr("width", Math.max(I.width(), 0));
    const J = Co.timebuckets;
    let et = 0;
    for (const X in J) {
      const W = M + Y[X] + st / 2;
      if (et <= W) {
        const nt = ft.append("text").attr(
          "class",
          J[X].history ? "svgheaderhistory" : "svgheadertext"
        ).attr("x", W).attr("y", "12").attr("data-bucket", X).text(J[X].name).on("mouseenter", function() {
          const dt = parseInt(E(this).attr("data-bucket")), yt = "&nbsp;" + J[dt].startdate + " - " + J[dt].enddate + "&nbsp;";
          cn.showTooltip(yt.replaceAll(" 00:00:00", ""));
        }).on("mouseleave", cn.hideTooltip).on("mousemove", cn.moveTooltip);
        et = W + nt.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(M) {
    let f = Yt.select("#tooltip");
    f.empty() && (f = Yt.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), f.html("" + M).style("display", "block"), cn.moveTooltip();
  },
  hideTooltip() {
    Yt.select("#tooltip").style("display", "none"), Yt.event && Yt.event.stopPropagation();
  },
  moveTooltip() {
    const M = os();
    if (!M) return;
    let f = Yt.event.pageX + 5, E = Yt.event.pageY - 28;
    const I = M(window).width() - M("#tooltip").width() - 20, Y = M(window).height() - M("#tooltip").height() - 20;
    f > I && (f = I, E = Yt.event.pageY + 5), E > Y && (E = Yt.event.pageY - M("#tooltip").height() - 25), Yt.select("#tooltip").style({ left: f + "px", top: E + "px" }), Yt.event && Yt.event.stopPropagation();
  },
  miniAxis(M) {
    const f = this.scale().range(), E = this.scale().domain();
    M.append("path").attr("class", "domain").attr("d", "M-10 0 H0 V" + (f[0] - 2) + " H-10"), M.append("text").attr("x", -2).attr("y", 13).attr("text-anchor", "end").text(kf(Math.round(E[1]))), M.append("text").attr("x", -2).attr("y", f[0] - 5).attr("text-anchor", "end").text(Math.round(E[0], 0));
  }
};
function kf(M) {
  return Co.formatNumber(M);
}
function cs(M, f) {
  return M(f);
}
function Eo(M, f, E = null, I = null) {
  return !M || !f ? !1 : typeof M.mount == "function" ? (M.mount(f, E, I), !0) : E && typeof M.update == "function" ? (M.update(E), !0) : !1;
}
function fs(M, f) {
  return !M || typeof M.update != "function" ? !1 : (M.update(f), !0);
}
function Ao(M, f = null) {
  return !M || typeof M.destroy != "function" ? !1 : (M.destroy(f), !0);
}
function Sf({
  factory: M,
  rendererOptions: f = {},
  data: E = null,
  mountArgs: I = null,
  el: Y = null,
  autoResize: st = !0,
  enabled: ft = !0,
  prepare: J = null,
  onMount: et = null,
  onUpdate: X = null
} = {}) {
  const W = Y || Kr(null), nt = Kr(null), dt = Kr(null);
  let yt = null, wt = null, Ft = !1;
  const mt = () => Qr(E), xt = () => Qr(I), B = () => ({ el: W.value, renderer: nt.value });
  function qt(jt, Wt) {
    return console.error(jt, Wt), dt.value = Wt, !1;
  }
  function It() {
    try {
      return cs(M, {
        ...Qr(f),
        d3: Yt,
        graph: cn
      });
    } catch (jt) {
      return qt("Failed to create D3 renderer", jt), null;
    }
  }
  function bt(jt) {
    if (!W.value || !nt.value && (nt.value = It(), !nt.value))
      return !1;
    dt.value = null;
    try {
      Eo(
        nt.value,
        W.value,
        mt(),
        jt ?? xt()
      );
    } catch (Wt) {
      return qt("Failed to mount D3 chart", Wt);
    }
    if (!Ft && (Ft = !0, typeof J == "function"))
      try {
        J(nt.value, W.value);
      } catch (Wt) {
        qt("Failed to prepare D3 chart", Wt);
      }
    return typeof et == "function" && et(B()), !0;
  }
  function ke(jt) {
    if (!nt.value) return !1;
    try {
      if (!fs(nt.value, jt ?? mt())) return !1;
    } catch (Wt) {
      return qt("Failed to update D3 chart", Wt);
    }
    return typeof X == "function" && X(B()), !0;
  }
  function me() {
    try {
      Ao(nt.value, W.value);
    } catch {
    }
    nt.value = null, Ft = !1;
  }
  function ue() {
    return me(), bt();
  }
  function ve() {
    !st || typeof ResizeObserver > "u" || !W.value || (yt = new ResizeObserver(() => {
      clearTimeout(wt), wt = setTimeout(() => ke(), 150);
    }), yt.observe(W.value));
  }
  return bo(async () => {
    await Mo(), ft && bt(), ve();
  }), Qn(
    () => Qr(E),
    (jt) => {
      nt.value && ke(jt);
    }
  ), xo(() => {
    clearTimeout(wt), yt && (yt.disconnect(), yt = null), me();
  }), { el: W, renderer: nt, error: dt, mount: bt, update: ke, remount: ue };
}
let Zn = null, wo = !1;
function zo() {
  if (wo) return null;
  if (Zn !== null) return Zn;
  if (typeof document > "u") return null;
  const M = document.getElementById("frepple-report-bootstrap");
  if (!M)
    return null;
  try {
    const f = M.textContent || M.innerText || "";
    return f ? (Zn = JSON.parse(f), Zn) : null;
  } catch {
    return null;
  }
}
function Cf() {
  if (wo || typeof document > "u") return;
  const M = document.getElementById("frepple-report-bootstrap");
  if (M)
    try {
      M.remove();
    } catch {
    }
  wo = !0, Zn = null;
}
function Ef(M, f) {
  const E = pe(null), I = pe(!1), Y = pe(null), st = pe(null);
  let ft = 0;
  function J(X) {
    return (M.prefix || "") + (X || "");
  }
  async function et() {
    const X = f.value, W = J(X), nt = ++ft;
    if (!X || X === "/") {
      st.value = X || "/";
      return;
    }
    I.value = !0, Y.value = null, st.value = null, E.value = null;
    const dt = zo();
    if (dt && dt.meta) {
      E.value = dt.meta;
      try {
        M.setReportMeta(W, dt.meta);
      } catch {
      }
      I.value = !1;
      return;
    }
    try {
      const wt = M.getReportMeta ? M.getReportMeta(W) : (M.reportMeta || {})[W];
      if (wt) {
        E.value = wt, I.value = !1;
        return;
      }
    } catch {
    }
    const yt = X.includes("?") ? "&" : "?";
    try {
      const wt = await ln(X + yt + "format=meta", {}, M);
      if (nt !== ft) return;
      if (typeof wt == "string") {
        st.value = X;
        return;
      }
      E.value = wt;
      try {
        M.setReportMeta(W, wt);
      } catch {
      }
    } catch (wt) {
      if (nt !== ft) return;
      wt && wt.status === 404 ? st.value = X : Y.value = wt;
    } finally {
      nt === ft && (I.value = !1);
    }
  }
  return Qn(f, et, { immediate: !0 }), { meta: E, loading: I, error: Y, htmlFallback: st, reload: et };
}
async function Af(M, f) {
  if (!f) return {};
  if (M && M.preferences && M.preferences[f])
    return M.preferences[f];
  try {
    const E = zo();
    if (E && E.preferences && typeof E.preferences == "object")
      return E.preferences;
  } catch {
  }
  return {};
}
function hs(M) {
  const f = gf(), E = Kn(), I = Nt(() => f.fullPath), {
    meta: Y,
    loading: st,
    error: ft,
    htmlFallback: J,
    reload: et
  } = Ef(E, I), X = Kr(null), W = pe(!1);
  async function nt() {
    const mt = f.meta.reportKey;
    if (!mt) {
      X.value = null;
      return;
    }
    const xt = zo();
    if (xt && Object.prototype.hasOwnProperty.call(xt, "preferences")) {
      X.value = xt.preferences || {}, W.value = !1;
      try {
        Cf();
      } catch {
      }
      return;
    }
    W.value = !0;
    try {
      X.value = await Af(E, mt);
    } finally {
      W.value = !1;
    }
  }
  Qn(I, nt, { immediate: !0 });
  const dt = Nt(() => E.prefix + f.path), yt = Nt(() => f.fullPath.slice(f.path.length)), wt = Nt(() => {
    const mt = Y.value;
    if (!mt || W.value) return null;
    const xt = X.value || {};
    return { ...mt, preferences: xt, favorites: xt.favorites || {} };
  }), Ft = Nt(
    () => !!J.value || !!wt.value && !M.includes(wt.value.report_type)
  );
  return Qn(
    () => Y.value,
    (mt) => {
      mt && mt.title && E.pushCrumb(mt.title, f.fullPath);
    }
  ), { meta: wt, loading: st, error: ft, isNotFound: Ft, reload: et, origin: dt, search: yt, route: f };
}
const zf = Symbol("frepple.pivotRenderer"), Nf = Symbol("frepple.formatterCreator"), Tf = Symbol("frepple.treeCreator");
function Vh(M) {
  return ti(M, null) ?? null;
}
function Xh(M) {
  if (M)
    try {
      if (typeof M.matches == "function" && M.matches("#graph,[data-d3-single]"))
        return M;
      if (typeof M.querySelector == "function") {
        const f = M.querySelector("#graph,[data-d3-single]");
        if (f) return f;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function No() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Wh(M, f, E) {
  const I = No();
  let Y = 0, st = 0;
  if (M && (Y = M.clientWidth || 0, st = M.clientHeight || 0), (!Y || !st) && I)
    try {
      !Y && f && (Y = I(f).width() || 0), !st && E && (st = I(E).height() || 0);
    } catch {
    }
  return { width: Y, height: st };
}
function Zh(M, f) {
  if (M && typeof M.querySelector == "function") {
    const I = M.querySelector(f);
    if (I && I.clientWidth) return I.clientWidth;
    if (M.clientWidth) return M.clientWidth;
  }
  const E = No();
  if (E)
    try {
      const I = E(f).width();
      if (I) return I;
    } catch {
    }
  return 0;
}
function Qh({ hostEl: M, singleEl: f, single: E }) {
  if (E) return f ? [f] : [];
  const I = No(), Y = M || (typeof document < "u" ? document : null);
  if (I && Y)
    try {
      if (Y === document) return I("#grid").find(".graph").toArray();
      const st = I(Y).find(".graph").toArray();
      if (st.length) return st;
    } catch {
    }
  return Y && typeof Y.querySelectorAll == "function" ? Array.from(Y.querySelectorAll(".graph")) : [];
}
function Kh(M) {
  const f = M || (typeof document < "u" ? document : null);
  if (!(!f || typeof f.querySelectorAll != "function"))
    try {
      f.querySelectorAll("svg").forEach((E) => E.remove());
    } catch {
    }
}
function ni(M) {
  const f = M && M.preferences || {}, E = f.favorites || M && M.favorites || {};
  return f.favorites = E, window.preferences = f, window.favorites = f.favorites, { preferences: f, favorites: f.favorites };
}
function Jh(M, f, E = {}, I = 8e3) {
  return new Promise((Y, st) => {
    const ft = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let J = null;
    function et(X) {
      const W = X && X.detail ? X.detail : {};
      W.requestId === ft && (J && clearTimeout(J), document.removeEventListener(f, et), W.ok ? Y(W) : st(new Error(W.error || `widget ${M} failed`)));
    }
    document.addEventListener(f, et), J = setTimeout(() => {
      document.removeEventListener(f, et), st(new Error(`widget ${M} timed out`));
    }, I), document.dispatchEvent(
      new CustomEvent(M, { detail: { ...E, requestId: ft } })
    );
  });
}
const Rf = { class: "row mt-3" }, Lf = { class: "col" }, Pf = { style: { position: "relative" } }, qf = { class: "col-auto d-flex ms-auto" }, Df = { key: 0 }, $f = ["data-pk", "data-model"], Ff = { key: 1 }, If = ["href"], Of = {
  key: 0,
  class: "row"
}, Bf = {
  id: "tabs",
  class: "col-auto form-inline ms-auto mb-1"
}, Uf = { class: "nav nav-tabs" }, jf = ["href", "target", "onClick"], ds = {
  __name: "DetailHeader",
  props: {
    meta: { type: Object, required: !0 }
  },
  setup(M) {
    const f = M, E = ls(), I = Kn(), Y = Nt(() => {
      const mt = gt(f.meta.title || ""), xt = gt(f.meta.post_title || "");
      return mt && xt ? `${mt}: ${xt}` : xt || mt || "";
    }), st = Nt(() => f.meta.help_url), ft = Nt(() => f.meta.tabs || []), J = Nt(
      () => Array.isArray(f.meta.args) && f.meta.args.length > 0
    ), et = Nt(
      () => f.meta.model ? `${f.meta.model.app_label}.${f.meta.model.model_name}` : ""
    ), X = Nt(() => f.meta.object_id || ""), W = Nt(
      () => J.value && !!X.value && !!et.value
    ), nt = Nt(() => f.meta.following === !0), dt = /* @__PURE__ */ new Set(["edit", "messages"]);
    function yt(mt) {
      return !(!mt || dt.has(mt.name));
    }
    function wt(mt) {
      if (!mt) return null;
      try {
        const xt = I.prefix || "";
        let B = mt;
        const qt = B.indexOf("?"), It = qt >= 0 ? B.slice(qt) : "";
        B = qt >= 0 ? B.slice(0, qt) : B, xt && B.startsWith(xt) && (B = B.slice(xt.length) || "/"), B.startsWith("/") || (B = "/" + B);
        const bt = E.resolve(B);
        return !bt || !bt.matched || !bt.matched.length || bt.name === "not-found" ? null : B + It;
      } catch {
        return null;
      }
    }
    function Ft(mt, xt) {
      if (!yt(xt)) return;
      const B = wt(xt.url);
      B && (mt.preventDefault(), E.push(B));
    }
    return (mt, xt) => {
      const B = ri("tooltip");
      return Z(), Q(Te, null, [
        V("div", Rf, [
          V("div", Lf, [
            V("h1", Pf, [
              ge(Xt(Y.value), 1),
              V("small", null, [
                Vt(mt.$slots, "filter"),
                xt[0] || (xt[0] = ge("   ", -1)),
                xt[1] || (xt[1] = V("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          V("div", qf, [
            W.value ? (Z(), Q("h1", Df, [
              At((Z(), Q("button", {
                class: "btn btn-sm btn-primary text-capitalize",
                "data-pk": X.value,
                "data-model": et.value,
                onclick: "window.follow && window.follow.get(event, this)",
                "data-bs-placement": "left"
              }, [
                ge(Xt(nt.value ? $(gt)($(rt)("Following")) : $(gt)($(rt)("Follow"))), 1)
              ], 8, $f)), [
                [
                  B,
                  $(gt)(
                    $(rt)("Get a notification in your inbox when there is activity")
                  )
                ]
              ])
            ])) : Dt("", !0),
            st.value ? (Z(), Q("h1", Ff, [
              At((Z(), Q("a", {
                class: "ms-1",
                href: "/static/doc/" + st.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...xt[2] || (xt[2] = [
                V("span", { class: "fa fa-question" }, null, -1)
              ])], 8, If)), [
                [B, $(gt)($(rt)("help"))]
              ])
            ])) : Dt("", !0)
          ])
        ]),
        ft.value.length ? (Z(), Q("div", Of, [
          V("div", Bf, [
            V("ul", Uf, [
              (Z(!0), Q(Te, null, as(ft.value, (qt) => (Z(), Q("li", {
                key: qt.name,
                class: "nav-item"
              }, [
                V("a", {
                  class: _o(["nav-link text-reset", { active: qt.active }]),
                  href: qt.url,
                  target: yt(qt) ? void 0 : "_self",
                  onClick: (It) => Ft(It, qt)
                }, Xt(qt.label), 11, jf)
              ]))), 128))
            ])
          ])
        ])) : Dt("", !0)
      ], 64);
    };
  }
}, Hf = {
  key: 0,
  id: "filterform"
}, Gf = { class: "input-group d-inline-flex w-auto" }, Yf = ["placeholder"], Vf = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, Xf = ["innerHTML"], Wf = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Zf = { class: "row" }, Qf = {
  id: "save_undo",
  class: "col-auto"
}, Kf = { class: "d-inline-block me-1" }, Jf = ["innerHTML"], th = { class: "d-inline-block me-1" }, eh = ["innerHTML"], nh = ["value"], rh = ["name"], ih = { class: "dropdown d-inline" }, oh = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, ah = {
  class: "dropdown-menu",
  id: "actionsul"
}, uh = ["name", "onClick"], sh = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, lh = { class: "d-inline-block" }, ch = { class: "d-inline-block" }, fh = { class: "d-inline-block" }, hh = { style: { "text-align": "center" } }, dh = {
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
  setup(M, { emit: f }) {
    const E = M, I = f, Y = Kn(), st = ti(Tf, null), ft = ti(Nf, null), J = pe(null), et = Nt(() => E.meta.report || {}), X = Nt(() => E.meta.preferences || {}), W = Nt(() => et.value.variableheight !== !1), nt = Nt(
      () => !!et.value.height && (!W.value || !X.value.details || X.value.details === "bottom")
    ), dt = Nt(() => E.meta.permissions || {}), yt = Nt(() => E.meta.actions || []), wt = Nt(() => {
      const H = E.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(H).sort().map(
        (pt) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${pt}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${gt(rt("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let Ft = null, mt = null;
    const xt = pe(!1);
    let B = 0, qt = 0, It = null;
    const bt = pe(null), ke = Nt(
      () => !!(bt.value && bt.value.zoom)
    );
    function me() {
      const H = E.search && E.search.length > 0;
      return E.origin + (H ? E.search + "&format=json" : "?format=json");
    }
    function ue() {
      const H = E.meta.colmodel || "";
      return H.trim() ? new Function("return [" + H + "];")() : [];
    }
    function ve() {
      var H;
      window.reportkey = E.meta.reportkey, yo({
        timebuckets: E.meta.timebuckets || [],
        formatNumber: (H = window.grid) == null ? void 0 : H.formatNumber
      }), ni(E.meta), window.initialfilter = E.meta.filters || void 0, window.default_sort = E.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const U of yt.value)
        try {
          window.actions[U.name] = new Function(U.function);
        } catch (pt) {
          console.error("Invalid action function for", U.name, pt);
        }
      if (E.meta.report_startdate && E.meta.report_enddate) {
        const U = (pt) => new Date(String(pt).replace(" ", "T"));
        window.horizonstart = U(E.meta.report_startdate), window.horizonend = U(E.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (et.value.isTreeView && typeof st == "function" && (bt.value = st({
        prefix: Y.prefix,
        t: rt,
        d3: Yt,
        graph: cn
      }), bt.value && bt.value.globals && Object.assign(window, bt.value.globals)), typeof ft == "function") {
        const U = ft({
          prefix: Y.prefix,
          t: rt
        });
        U && U.globals && Object.assign(window, U.globals);
      }
    }
    function jt() {
      const H = window.jQuery, U = et.value.editable && dt.value.haschangeperm, pt = et.value.editable && et.value.multiselect && !E.meta.is_popup && dt.value.hasaddperm, _t = {
        url: me(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(ht) {
          try {
            ht && Y.menuVersion != null && ht.setRequestHeader("X-Menu-Version", String(Y.menuVersion));
          } catch {
          }
        },
        colModel: ue(),
        rowNum: E.meta.pagesize,
        rowList: [
          `${E.meta.pagesize}:${E.meta.pagesize}`,
          `${5 * E.meta.pagesize}:${5 * E.meta.pagesize}`,
          `${10 * E.meta.pagesize}:${10 * E.meta.pagesize}`,
          `9999999:${rt("All")}`
        ],
        autoencode: !0,
        pager: et.value.isTreeView ? null : "#gridpager",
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
          et.value.isTreeView && window.gantt && window.gantt.redraw && window.gantt.redraw(), window.grid.saveColumnConfiguration();
        },
        scrollRows: !0,
        onSortCol: () => window.grid.saveColumnConfiguration(),
        onPaging: (ht) => window.grid.saveColumnConfiguration(ht),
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
            for (const Mt of window.gridTooltipList)
              Mt && typeof Mt.dispose == "function" && Mt.dispose();
          window.gridTooltipList = [];
          for (const Mt of document.querySelectorAll("#grid td"))
            !Mt.hasAttribute("data-bs-toggle") && Mt.scrollWidth > Mt.clientWidth && (Mt.setAttribute("data-bs-toggle", "tooltip"), Mt.setAttribute("data-bs-title", Mt.textContent), Mt.setAttribute("data-bs-placement", "left"));
          const ht = document.querySelectorAll(
            '#grid [data-bs-toggle="tooltip"]'
          );
          window.gridTooltipList = [...ht].map(
            (Mt) => new window.bootstrap.Tooltip(Mt, {
              container: "body",
              trigger: "hover",
              delay: Mt.hasAttribute("data-bs-delay") ? JSON.parse(Mt.getAttribute("data-bs-delay")) : {
                show: 500,
                hide: 1e3
              }
            })
          );
        },
        loadError: function(ht) {
          if (ht.status === 401) {
            window.location.reload();
            return;
          }
          ht.status === 200 ? (H("#curerror").html(rt("Warning: no data found")), H("#grid").clearGridData()) : H("#curerror").html(
            rt("Error") + ":&nbsp;" + ht.status + "&nbsp;" + ht.statusText
          );
        },
        loadComplete: function(ht) {
          try {
            ht && ht.meta && Y.setReportMeta(E.origin + E.search, ht.meta);
          } catch {
          }
          try {
            ht && ht.preferences && (Y.preferences = {
              ...Y.preferences || {},
              [E.meta.reportkey]: ht.preferences
            }, ni({
              preferences: ht.preferences,
              favorites: ht.preferences.favorites || {}
            }));
          } catch {
          }
          try {
            Y.syncMenu && Y.syncMenu(ht);
          } catch {
          }
          E.meta.message_when_empty && (H("#grid_empty_message").remove(), ht.records === 0 && H(this).getGridParam("postData").filters === void 0 && H(this).parent().append(
            `<div id="grid_empty_message" style="text-align:center; margin-top:5em">${E.meta.message_when_empty}</div>`
          )), H("#curerror").html(""), bt.value && fs(bt.value, ht), window.upload.restoreSelection(), I("grid-data", ht || null);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (ht) => {
              const Mt = ht.item[ht.cmName];
              return Mt == null || Mt === "";
            }
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (ht) => {
              const Mt = ht.item[ht.cmName];
              return Mt == null || Mt === "";
            }
          },
          isnull: {
            operand: "is null",
            text: "is null",
            filter: (ht) => {
              const Mt = ht.item[ht.cmName];
              return Mt == null || Mt === "";
            }
          }
        },
        height: et.value.height && (!W.value || !X.value.details || X.value.details === "bottom") ? X.value.height ? Math.max(150, X.value.height) : et.value.height : Math.max(
          150,
          H(window).height() - H("#grid").offset().top - (et.value.heightmargin || 85)
        )
      };
      E.meta.is_popup ? _t.onSelectRow = window.grid.setSelectedRow : U ? (_t.cellEdit = !0, _t.cellsubmit = "clientArray", _t.editurl = E.origin, _t.afterEditCell = window.grid.afterEditCell, _t.beforeSaveCell = window.upload.select) : (_t.onSelectRow = null, _t.singleSelectClickMode = "toggle", _t.multiselect = !1), pt && (_t.multiselect = !0, _t.multiboxonly = !1, _t.noCellSelection = !0, _t.onSelectRow = function() {
        const ht = H(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(ht.length), I("row-selected", ht);
      }, _t.onSelectAll = function(ht, Mt) {
        I("row-selected", Mt ? ht || [] : []);
      }, _t.formatCell = function(ht, Mt, Ye, gn, Ve) {
        return window.editrow = gn, window.editcol = Ve, Ye;
      }, _t.beforeSelectRow = Wt), E.meta.filters && (_t.postData = { filters: JSON.stringify(E.meta.filters) }), et.value.isTreeView && Object.assign(_t, {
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
      }), H("#grid").jqGrid(_t), et.value.frozenColumns > 0 && H("#grid").jqGrid("setFrozenColumns"), et.value.multiselect && !E.meta.is_popup && H("#cb_grid.cbox").click(window.grid.markAllRows), U && H("th").bindFirst("click", window.upload.validateSort);
      const Le = H("#curfilter");
      window.grid.getFilterGroup(H("#grid"), window.initialfilter, !0, Le);
    }
    function Wt(H, U) {
      const pt = window.jQuery(this), _t = this.rows, Le = pt.jqGrid("getGridParam", "selrow");
      if (!U.shiftKey && !U.ctrlKey && !U.target.matches('[type="checkbox"]') && pt.jqGrid("resetSelection"), !U.shiftKey || !Le) return !0;
      const ht = _t.namedItem(Le), Mt = _t.namedItem(H), Ye = pt.jqGrid("getGridParam", "selarrrow"), gn = ht.rowIndex, Ve = Mt.rowIndex;
      for (let ye = Math.min(gn, Ve); ye <= Math.max(gn, Ve); ye++)
        ye !== Mt.rowIndex ? window.jQuery.inArray(_t[ye].id, Ye) < 0 && pt.jqGrid("setSelection", _t[ye].id, !1) : window.jQuery.inArray(_t[ye].id, Ye) >= 0 && pt.jqGrid("setSelection", _t[ye].id, !1);
      return !0;
    }
    function fn() {
      window.upload.save(E.saveCallback || void 0);
    }
    function hn() {
      window.upload.undo();
    }
    function dn(H) {
      window.jQuery("#actions").val(H), window.jQuery("#actions1 span").text(H), window.grid.runAction(H);
    }
    function Re() {
      window.grid.showCopy();
    }
    function Tt() {
      window.grid.showUpdate(E.origin);
    }
    function K() {
      window.grid.showDelete(E.origin);
    }
    function it() {
      Y.showTimeBuckets();
    }
    function St() {
      window.grid.showExport(!0, E.meta.scenario_permissions);
    }
    function ot() {
      window.grid.showCustomize(!1);
    }
    function at() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(0.5);
    }
    function Rt() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function Kt() {
      window.import_show("", void 0, !0);
    }
    function je() {
      window.grid.resetFilter();
    }
    function He() {
      window.grid.showFilter();
    }
    function ii(H) {
      window.grid.showFieldList(H.target);
    }
    function pn(H) {
      window.grid.keyDownSearch(H);
    }
    function _e() {
      const H = E.meta.model;
      H && (window.location.href = `${Y.prefix}/data/${H.app_label}/${H.model_name}/add/`);
    }
    function Rn() {
      const H = window.jQuery, U = document.getElementById("content-main");
      U && (Ft = new ResizeObserver(() => {
        H("#grid").setGridWidth(H("#content-main").width());
      }), Ft.observe(U), mt = () => {
        let pt = H(window).height() - H("#grid").offset().top - 63;
        pt < 150 && (pt = 150), H("#grid").setGridWidth(H("#content-main").width()), et.value.height || H("#grid").setGridHeight(pt);
      }, H(window).bind("resize", mt));
    }
    function Ln(H) {
      if (nt.value) {
        xt.value = !0, B = H.clientY, It = document.getElementById("content-main"), qt = It ? It.getBoundingClientRect().height : 0;
        try {
          H.target.setPointerCapture(H.pointerId);
        } catch {
        }
      }
    }
    function Ge(H) {
      var _t;
      if (!xt.value || !It) return;
      const U = Math.max(
        150,
        qt + (H.clientY - B)
      );
      It.style.height = U + "px";
      const pt = (_t = window.jQuery) == null ? void 0 : _t.call(window, "#grid");
      pt && typeof pt.setGridHeight == "function" && pt.setGridHeight(U - 52);
    }
    function vt() {
      var H, U;
      if (xt.value) {
        xt.value = !1, It = null;
        try {
          (U = (H = window.grid) == null ? void 0 : H.saveColumnConfiguration) == null || U.call(H);
        } catch {
        }
      }
    }
    function Pn() {
      if (!dt.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable())
        return;
      const H = window.jQuery;
      H("#content-main").on("dragover", function(U) {
        if (U.originalEvent.dataTransfer.types)
          for (const pt of U.originalEvent.dataTransfer.types)
            pt === "Files" && (H("#content-main").addClass("dropfile"), U.stopPropagation(), U.preventDefault());
      }).on("dragleave", function(U) {
        H("#content-main").removeClass("dropfile"), U.stopPropagation(), U.preventDefault();
      }).on("drop", function(U) {
        U.originalEvent.dataTransfer.files.length > 0 && (window.import_show(
          "",
          void 0,
          !0,
          void 0,
          U.originalEvent.dataTransfer.files
        ), U.preventDefault());
      });
    }
    return bo(async () => {
      if (await Mo(), ve(), jt(), bt.value && bt.value.init && bt.value.init(), bt.value && J.value)
        try {
          Eo(bt.value, J.value);
        } catch {
        }
      Rn(), Pn(), window.addEventListener("pointermove", Ge), window.addEventListener("pointerup", vt), I("grid-ready");
    }), xo(() => {
      const H = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const U of window.gridTooltipList)
          U && typeof U.dispose == "function" && U.dispose();
        window.gridTooltipList = [];
      }
      try {
        Ao(bt.value, J.value);
      } catch {
      }
      bt.value = null, Ft && (Ft.disconnect(), Ft = null), window.removeEventListener("pointermove", Ge), window.removeEventListener("pointerup", vt), mt && (H(window).unbind("resize", mt), mt = null);
      try {
        H("#grid").data("jqGrid") && H("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (H, U) => {
      const pt = ri("tooltip");
      return Z(), Q("div", {
        ref_key: "rootEl",
        ref: J
      }, [
        us(ds, { meta: M.meta }, {
          filter: Ue(() => [
            U[3] || (U[3] = ge(" ", -1)),
            et.value.filterable ? (Z(), Q("span", Hf, [
              U[1] || (U[1] = V("span", { id: "curfilter" }, null, -1)),
              U[2] || (U[2] = ge("   ", -1)),
              V("div", Gf, [
                V("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: $(rt)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: ii,
                  onKeydown: pn
                }, null, 40, Yf),
                At((Z(), Q("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: He
                }, [...U[0] || (U[0] = [
                  V("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [pt, $(rt)("Filter editor")]
                ]),
                At((Z(), Q("span", Vf, [
                  V("span", { innerHTML: wt.value }, null, 8, Xf)
                ])), [
                  [
                    pt,
                    $(gt)($(rt)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              At((Z(), Q("div", Wf, [
                V("div", null, [
                  V("i", {
                    id: "resetfilter",
                    onClick: je,
                    class: "fa fa-times fs-6"
                  })
                ])
              ])), [
                [pt, $(gt)($(rt)("clear filters"))]
              ])
            ])) : Dt("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        V("div", Zf, [
          V("div", Qf, [
            Vt(H.$slots, "save_undo_buttons", {}, () => [
              !et.value.is_popup && et.value.editable && dt.value.haschangeperm ? (Z(), Q(Te, { key: 0 }, [
                At((Z(), Q("span", Kf, [
                  V("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "save",
                    onClick: fn,
                    innerHTML: $(gt)($(rt)("Save"))
                  }, null, 8, Jf)
                ])), [
                  [pt, $(gt)($(rt)("save changes"))]
                ]),
                At((Z(), Q("span", th, [
                  V("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "undo",
                    onClick: hn,
                    innerHTML: $(gt)($(rt)("Undo"))
                  }, null, 8, eh)
                ])), [
                  [pt, $(gt)($(rt)("undo changes"))]
                ]),
                yt.value.length ? (Z(), Q(Te, { key: 0 }, [
                  yt.value.length === 1 ? (Z(), Q(Te, { key: 0 }, [
                    V("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: yt.value[0].name
                    }, null, 8, nh),
                    V("button", {
                      class: "btn btn-primary me-1",
                      disabled: "",
                      id: "actions1",
                      name: yt.value[0].name
                    }, Xt($(gt)(yt.value[0].label)), 9, rh)
                  ], 64)) : (Z(), Q(Te, { key: 1 }, [
                    U[4] || (U[4] = V("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: ""
                    }, null, -1)),
                    V("div", ih, [
                      V("button", oh, [
                        V("span", null, Xt($(gt)($(rt)("select action"))), 1)
                      ]),
                      V("ul", ah, [
                        (Z(!0), Q(Te, null, as(yt.value, (_t) => (Z(), Q("li", {
                          key: _t.name
                        }, [
                          V("a", {
                            class: "dropdown-item",
                            name: _t.name,
                            onClick: ko((Le) => dn(_t.name), ["prevent"])
                          }, Xt($(gt)(_t.label)), 9, uh)
                        ]))), 128))
                      ])
                    ])
                  ], 64))
                ], 64)) : Dt("", !0)
              ], 64)) : Dt("", !0)
            ])
          ]),
          V("div", sh, [
            Vt(H.$slots, "toolicons", {}, () => [
              dt.value.hasaddperm ? At((Z(), Q("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                onClick: _e,
                "data-bs-placement": "top"
              }, [...U[5] || (U[5] = [
                V("span", { class: "fa fa-plus" }, null, -1)
              ])])), [
                [pt, $(rt)("Create new object")]
              ]) : Dt("", !0),
              At((Z(), Q("span", lh, [
                dt.value.hasaddperm && !et.value.is_popup && et.value.canDuplicate ? (Z(), Q("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  disabled: "",
                  id: "copy_selected",
                  onClick: Re,
                  "data-bs-placement": "top"
                }, [...U[6] || (U[6] = [
                  V("span", { class: "fa fa-copy" }, null, -1)
                ])])) : Dt("", !0)
              ])), [
                [pt, $(gt)($(rt)("Copy selected objects"))]
              ]),
              At((Z(), Q("span", ch, [
                dt.value.haschangeperm && !et.value.is_popup ? (Z(), Q("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "edit_selected",
                  disabled: "",
                  onClick: Tt,
                  "data-bs-placement": "top"
                }, [...U[7] || (U[7] = [
                  V("span", { class: "fa fa-edit" }, null, -1)
                ])])) : Dt("", !0)
              ])), [
                [pt, $(rt)("Update objects")]
              ]),
              At((Z(), Q("span", fh, [
                dt.value.hasdeleteperm && !et.value.is_popup ? (Z(), Q("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "delete_selected",
                  disabled: "",
                  "data-bs-placement": "top",
                  onClick: K
                }, [...U[8] || (U[8] = [
                  V("span", { class: "fa fa-minus" }, null, -1)
                ])])) : Dt("", !0)
              ])), [
                [pt, $(gt)($(rt)("Delete selected objects"))]
              ]),
              et.value.hasTimeBuckets ? At((Z(), Q("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: it,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...U[9] || (U[9] = [
                V("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [pt, $(gt)($(rt)("set time horizon"))]
              ]) : Dt("", !0),
              dt.value.hasaddperm ? At((Z(), Q("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                id: "csvimport",
                "data-bs-placement": "top",
                onClick: Kt
              }, [...U[10] || (U[10] = [
                V("span", { class: "fa fa-arrow-up" }, null, -1)
              ])])), [
                [pt, $(gt)($(rt)("Import CSV or Excel file"))]
              ]) : Dt("", !0),
              At((Z(), Q("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: St,
                "data-bs-placement": "top"
              }, [...U[11] || (U[11] = [
                V("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [pt, $(gt)($(rt)("export as CSV or Excel file"))]
              ]),
              At((Z(), Q("button", {
                id: "customize",
                class: "btn btn-sm btn-primary me-1",
                onClick: ot,
                "data-bs-placement": "top"
              }, [...U[12] || (U[12] = [
                V("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [pt, $(gt)($(rt)("customize"))]
              ]),
              ke.value ? (Z(), Q(Te, { key: 3 }, [
                At((Z(), Q("button", {
                  id: "zoomin",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: at,
                  "data-bs-placement": "top"
                }, [...U[13] || (U[13] = [
                  V("span", { class: "fa fa-search-plus" }, null, -1)
                ])])), [
                  [pt, $(gt)($(rt)("zoom in"))]
                ]),
                At((Z(), Q("button", {
                  id: "zoomout",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: Rt,
                  "data-bs-placement": "top"
                }, [...U[14] || (U[14] = [
                  V("span", { class: "fa fa-search-minus" }, null, -1)
                ])])), [
                  [pt, $(gt)($(rt)("zoom out"))]
                ])
              ], 64)) : Dt("", !0)
            ]),
            Vt(H.$slots, "toolicons-extra")
          ])
        ]),
        Vt(H.$slots, "before-table"),
        U[15] || (U[15] = V("div", {
          class: "row",
          id: "main-row",
          style: { "text-align": "center" }
        }, [
          V("div", {
            id: "content-main",
            class: "col",
            style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
          }, [
            V("table", {
              id: "grid",
              class: "table table-striped",
              style: { "background-color": "white" }
            }),
            V("div", { id: "gridpager" })
          ])
        ], -1)),
        Vt(H.$slots, "after_table"),
        V("div", hh, [
          V("span", {
            id: "resize-handle",
            class: "fa fa-bars handle",
            style: ss({
              display: nt.value ? "inline-block" : "none",
              touchAction: "none",
              cursor: "ns-resize"
            }),
            onPointerdown: Ln
          }, null, 36)
        ])
      ], 512);
    };
  }
}, ph = {
  key: 0,
  id: "filterform"
}, gh = { class: "input-group d-inline-flex w-auto" }, mh = ["placeholder"], vh = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, _h = ["innerHTML"], yh = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, wh = { class: "row" }, bh = {
  id: "save_undo",
  class: "col-auto"
}, Mh = { class: "d-inline-block me-1" }, xh = ["innerHTML"], kh = { class: "d-inline-block me-1" }, Sh = ["innerHTML"], Ch = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, Eh = {
  key: 0,
  class: "btn-group me-1",
  role: "group"
}, Ah = {
  __name: "FrepplePivotGrid",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(M) {
    const f = M, E = Kn(), I = ls(), Y = ti(zf, null), st = pe(null), ft = pe(null), J = Nt(() => f.meta.report || {}), et = Nt(() => f.meta.permissions || {}), X = Nt(() => f.meta.mode || "table"), W = Nt(
      () => Array.isArray(f.meta.args) && f.meta.args.length > 0
    );
    let nt = null, dt = null;
    const yt = Nt(() => {
      const K = f.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(K).sort().map(
        (St) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${St}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${gt(rt("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function wt() {
      const K = f.search && f.search.length > 0;
      return f.origin + (K ? f.search + "&format=json" : "?format=json");
    }
    function Ft(K, it) {
      return !K || !K.trim() ? it : new Function("return [" + K + "];")();
    }
    function mt(K, it) {
      return !K || !K.trim() ? it : new Function("return (" + K + ");")();
    }
    function xt() {
      const K = Ft(f.meta.colmodel, []), it = f.meta.preferences || {};
      if (X.value === "graph")
        return [
          ...K,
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
        ...K,
        {
          name: "columns",
          label: " ",
          sortable: !1,
          width: it.label_width || 150,
          align: "left",
          formatter: window.grid.pivotcolumns,
          search: !1,
          frozen: !0,
          title: !1
        }
      ];
      for (const ot of f.meta.timebuckets || [])
        St.push({
          name: ot.name,
          label: ot.history ? `<i style="font-weight:normal">${ot.name}</i>` : ot.name,
          history: !!ot.history,
          startdate: ot.startdate,
          enddate: ot.enddate,
          sortable: !1,
          width: 90,
          align: "center",
          // A missing renderer (misconfigured route) renders the raw value
          // instead of crashing the whole grid.
          formatter: (at, Rt, Kt) => nt ? nt.crosses(at, Rt, Kt) : at,
          search: !1,
          title: !1,
          headerTitle: ot.header
        });
      return St;
    }
    function B() {
      var at;
      window.reportkey = f.meta.reportkey, ni(f.meta), window.initialfilter = f.meta.filters || void 0, window.default_sort = f.meta.default_sort || "", window.currency = "";
      const K = mt(
        f.meta.cross_list ? "[" + f.meta.cross_list + "]" : "",
        []
      ), it = mt(f.meta.cross_idx, []), St = f.meta.timebuckets || [];
      window.cross = K, window.cross_idx = it, window.timebuckets = St, yo({
        timebuckets: St,
        formatNumber: (at = window.grid) == null ? void 0 : at.formatNumber
      });
      const ot = {
        prefix: E.prefix,
        t: rt,
        dateStyleWithHours: !!f.meta.date_style_with_hours,
        mode: f.meta.mode || "table",
        store: E,
        extra: f.meta.extra || {},
        d3: Yt,
        graph: cn
      };
      nt = cs(
        (Rt) => Y ? Y(Rt, f.meta) : null,
        ot
      ), nt && (nt.init(K, it, St), typeof nt.installGlobals == "function" && nt.installGlobals());
    }
    function qt() {
      const K = window.jQuery, it = J.value.editable && et.value.haschangeperm, St = W.value || X.value === "graph", ot = {
        url: wt(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(at) {
          try {
            at && E.menuVersion != null && at.setRequestHeader("X-Menu-Version", String(E.menuVersion));
          } catch {
          }
        },
        colModel: xt(),
        rowNum: f.meta.pagesize,
        rowList: [
          `${f.meta.pagesize}:${f.meta.pagesize}`,
          `${5 * f.meta.pagesize}:${5 * f.meta.pagesize}`,
          `${10 * f.meta.pagesize}:${10 * f.meta.pagesize}`,
          `9999999:${rt("All")}`
        ],
        pager: "#gridpager",
        viewrecords: !0,
        pagingDuringEditing: "cancel",
        sortingDuringEditing: "cancel",
        reloadingDuringEditing: "cancel",
        sortorder: f.meta.sord,
        sortname: f.meta.sidx,
        iconSet: "fontAwesome",
        guiStyle: "bootstrap5Primary",
        hidegrid: !1,
        gridComplete: function() {
          if (K("#tooltip").css("display", "none"), window.bootstrap && window.bootstrap.Tooltip) {
            if (window.pivotTooltipList && window.pivotTooltipList.length)
              for (const Rt of window.pivotTooltipList)
                Rt && typeof Rt.dispose == "function" && Rt.dispose();
            window.pivotTooltipList = [];
            const at = document.querySelectorAll(
              '#grid .fa-warning[data-bs-toggle="tooltip"]'
            );
            window.pivotTooltipList = [...at].map(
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
        onPaging: (at) => window.grid.saveColumnConfiguration(at),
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
        loadError: function(at) {
          if (at.status === 401) {
            window.location.reload();
            return;
          }
          K("#load_grid").show(), at.status === 200 ? (K("#curerror").html(rt("Warning: no data found")), K("#grid").clearGridData()) : K("#curerror").html(
            rt("Error") + ":&nbsp;" + at.status + "&nbsp;" + at.statusText
          );
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (at) => at.item[at.cmName] === void 0 || at.item[at.cmName] === null || at.item[at.cmName] === ""
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (at) => at.item[at.cmName] === void 0 || at.item[at.cmName] === null || at.item[at.cmName] === ""
          }
        },
        height: J.value.height ? J.value.height : Math.max(
          150,
          K(window).height() - K("#grid").offset().top - J.value.heightmargin
        )
      };
      it ? (ot.cellsubmit = "clientArray", ot.editurl = f.origin, ot.beforeSaveCell = window.upload.select) : (ot.onSelectRow = function() {
        K(this).resetSelection();
      }, ot.formatCell = function(at, Rt, Kt, je, He) {
        return window.editrow = je, window.editcol = He, Kt;
      }), f.meta.filters && (ot.postData = { filters: JSON.stringify(f.meta.filters) }, ot.search = !0), St && nt ? ot.loadComplete = (at) => {
        try {
          at && at.meta && E.setReportMeta(f.origin + f.search, at.meta);
        } catch {
        }
        try {
          at && at.preferences && (E.preferences = {
            ...E.preferences || {},
            [f.meta.reportkey]: at.preferences
          }, ni({
            preferences: at.preferences,
            favorites: at.preferences.favorites || {}
          }));
        } catch {
        }
        try {
          E.syncMenu && E.syncMenu(at);
        } catch {
        }
        try {
          Eo(nt, st.value, at);
        } catch (Rt) {
          console.error("Failed to draw pivot graphs", Rt);
        }
      } : ot.loadComplete = (at) => {
        try {
          E.syncMenu && E.syncMenu(at);
        } catch {
        }
      }, K("#grid").jqGrid(ot), X.value === "table" && K("#grid").jqGrid("setFrozenColumns"), f.meta.filters && window.grid.getFilterGroup(
        K("#grid"),
        f.meta.filters,
        !0,
        K("#curfilter")
      ), it && K("th").bindFirst("click", window.upload.validateSort);
    }
    function It(K) {
      const it = (f.search || "").replace(/[?&]mode=(table|graph)/, ""), St = `${it}${it.length ? "&" : "?"}mode=${K}`;
      I.push(I.currentRoute.value.path + St);
    }
    function bt() {
      window.upload.save();
    }
    function ke() {
      window.upload.undo();
    }
    function me() {
      E.showTimeBuckets();
    }
    function ue() {
      window.grid.showExport(!1, f.meta.scenario_permissions);
    }
    function ve() {
      window.grid.showCustomize(!0);
    }
    function jt() {
      window.import_show("", void 0, !0);
    }
    function Wt() {
      window.grid.resetFilter();
    }
    function fn() {
      window.grid.showFilter();
    }
    function hn(K) {
      window.grid.showFieldList(K.target);
    }
    function dn(K) {
      window.grid.keyDownSearch(K);
    }
    bo(async () => {
      if (await Mo(), B(), W.value && Re(), qt(), J.value.height) {
        const K = window.jQuery;
        K("#grid").gridResize({
          handles: "s",
          minHeight: J.value.height,
          resize: () => {
            clearTimeout(dt), dt = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", Tt);
    });
    function Re() {
      var ot, at;
      const K = window.jQuery, it = ft.value || (((at = (ot = st.value) == null ? void 0 : ot.querySelector) == null ? void 0 : at.call(ot, "#graph")) ?? document.getElementById("graph"));
      if (!it) return;
      try {
        if (nt && typeof nt.singleSize == "function") {
          const Rt = nt.singleSize(it, { mode: X.value });
          if (Rt && Rt.width > 0 && Rt.height > 0) {
            K(it).width(Rt.width).height(Rt.height);
            return;
          }
        }
      } catch {
      }
      const St = K(window).height();
      K(it).width(K(window).width() - 60).height(
        St > 800 || St < 550 ? X.value === "graph" ? 360 : 400 : St - 450
      );
    }
    function Tt() {
      const K = window.jQuery;
      (W.value || X.value === "graph") && K("#grid").jqGrid("getGridParam", "width") !== K("#content-main").width() && (Re(), clearTimeout(dt), dt = setTimeout(() => K("#grid").trigger("reloadGrid"), 200)), K("#grid").setGridWidth(K("#content-main").width());
    }
    return xo(() => {
      const K = window.jQuery;
      if (window.removeEventListener("resize", Tt), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const it of window.pivotTooltipList)
          it && typeof it.dispose == "function" && it.dispose();
        window.pivotTooltipList = [];
      }
      try {
        Ao(nt, st.value);
      } catch {
      }
      nt = null, yo();
      try {
        K("#grid").data("jqGrid") && K("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (K, it) => {
      const St = ri("tooltip");
      return Z(), Q("div", {
        ref_key: "rootEl",
        ref: st
      }, [
        us(ds, { meta: M.meta }, {
          filter: Ue(() => [
            J.value.filterable && !W.value ? (Z(), Q("span", ph, [
              it[3] || (it[3] = V("span", { id: "curfilter" }, null, -1)),
              it[4] || (it[4] = ge("   ", -1)),
              V("div", gh, [
                V("input", {
                  id: "addsearch",
                  class: "form-control",
                  placeholder: $(rt)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: hn,
                  onKeydown: dn
                }, null, 40, mh),
                At((Z(), Q("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: fn
                }, [...it[2] || (it[2] = [
                  V("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [St, $(rt)("Filter editor")]
                ]),
                At((Z(), Q("span", vh, [
                  V("span", { innerHTML: yt.value }, null, 8, _h)
                ])), [
                  [
                    St,
                    $(gt)($(rt)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              At((Z(), Q("div", yh, [
                V("div", null, [
                  V("i", {
                    id: "resetfilter",
                    onClick: Wt,
                    class: "fa fa-times fs-6"
                  })
                ])
              ])), [
                [St, $(gt)($(rt)("clear filters"))]
              ])
            ])) : Dt("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        V("div", wh, [
          V("div", bh, [
            !M.meta.is_popup && J.value.editable && et.value.haschangeperm ? (Z(), Q(Te, { key: 0 }, [
              At((Z(), Q("span", Mh, [
                V("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: bt,
                  innerHTML: $(gt)($(rt)("Save"))
                }, null, 8, xh)
              ])), [
                [St, $(gt)($(rt)("save changes"))]
              ]),
              At((Z(), Q("span", kh, [
                V("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: ke,
                  innerHTML: $(gt)($(rt)("Undo"))
                }, null, 8, Sh)
              ])), [
                [St, $(gt)($(rt)("undo changes"))]
              ])
            ], 64)) : Dt("", !0)
          ]),
          V("div", Ch, [
            Vt(K.$slots, "toolicons", {}, () => [
              J.value.hasTimeBuckets && !W.value ? (Z(), Q("div", Eh, [
                At((Z(), Q("button", {
                  "data-bs-placement": "top",
                  class: _o([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    X.value === "table" ? "active" : ""
                  ]),
                  type: "button",
                  id: "gridmode",
                  name: "mode",
                  onClick: it[0] || (it[0] = (ot) => It("table"))
                }, [...it[5] || (it[5] = [
                  V("span", {
                    class: "fa fa-table fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [St, $(gt)($(rt)("display table"))]
                ]),
                At((Z(), Q("button", {
                  "data-bs-placement": "top",
                  class: _o([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    X.value === "graph" ? "active" : ""
                  ]),
                  type: "button",
                  id: "graphmode",
                  name: "mode",
                  onClick: it[1] || (it[1] = (ot) => It("graph"))
                }, [...it[6] || (it[6] = [
                  V("span", {
                    class: "fa fa-picture-o fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [St, $(gt)($(rt)("display graph"))]
                ])
              ])) : Dt("", !0),
              J.value.hasTimeBuckets ? At((Z(), Q("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: me,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...it[7] || (it[7] = [
                V("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [St, $(gt)($(rt)("set time horizon"))]
              ]) : Dt("", !0),
              J.value.editable && et.value.haschangeperm ? At((Z(), Q("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                onClick: jt,
                "data-bs-placement": "top"
              }, [...it[8] || (it[8] = [
                V("span", {
                  id: "csvimport",
                  class: "fa fa-arrow-up"
                }, null, -1)
              ])])), [
                [St, $(gt)($(rt)("Import CSV or Excel file"))]
              ]) : Dt("", !0),
              At((Z(), Q("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: ue,
                "data-bs-placement": "top"
              }, [...it[9] || (it[9] = [
                V("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [St, $(gt)($(rt)("export as CSV or Excel file"))]
              ]),
              At((Z(), Q("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: ve,
                "data-bs-placement": "top"
              }, [...it[10] || (it[10] = [
                V("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [St, $(gt)($(rt)("customize"))]
              ])
            ]),
            Vt(K.$slots, "toolicons-extra")
          ])
        ]),
        W.value ? (Z(), Q("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: ft,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : Dt("", !0),
        it[11] || (it[11] = pf('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ], 512);
    };
  }
}, zh = { class: "row mt-3" }, Nh = { class: "col" }, Th = {
  key: 0,
  class: "col-auto d-flex ms-auto align-items-top"
}, Rh = ["href"], td = {
  __name: "TitleRow",
  props: {
    title: { type: String, required: !0 },
    post_title: { type: String, default: "" },
    helpUrl: { type: String, default: "" }
  },
  setup(M) {
    return (f, E) => {
      const I = ri("tooltip");
      return Z(), Q("div", zh, [
        V("div", Nh, [
          V("h1", null, [
            ge(Xt($(gt)(M.title)) + " " + Xt(M.post_title ? ": " + $(gt)(M.post_title) : "") + " ", 1),
            V("small", null, [
              Vt(f.$slots, "filter"),
              E[0] || (E[0] = ge("   ", -1)),
              E[1] || (E[1] = V("span", { id: "curerror" }, null, -1))
            ])
          ])
        ]),
        M.helpUrl ? (Z(), Q("div", Th, [
          V("h1", null, [
            At((Z(), Q("a", {
              class: "ms-1",
              href: `/static/doc/${M.helpUrl}`,
              target: "_blank",
              "data-bs-placement": "top",
              "data-bs-offset": "0,7"
            }, [...E[2] || (E[2] = [
              V("span", { class: "fa fa-question" }, null, -1)
            ])], 8, Rh)), [
              [I, $(gt)($(rt)("Help"))]
            ])
          ])
        ])) : Dt("", !0)
      ]);
    };
  }
}, Lh = {
  key: 0,
  class: "alert alert-warning m-2",
  role: "alert"
}, ed = {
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
  setup(M, { expose: f, emit: E }) {
    const I = M, Y = E, { el: st, renderer: ft, error: J, mount: et, update: X, remount: W } = Sf({
      factory: (nt) => I.factory(nt),
      rendererOptions: () => I.rendererOptions,
      data: () => I.data,
      mountArgs: () => I.mountArgs,
      autoResize: I.autoResize,
      onMount: (nt) => {
        Y("mounted", nt), Y("ready", nt);
      },
      onUpdate: (nt) => Y("updated", nt)
    });
    return Qn(J, (nt) => {
      nt && Y("error", nt);
    }), f({ el: st, renderer: ft, mount: et, update: X, remount: W }), (nt, dt) => (Z(), Q("div", {
      ref_key: "el",
      ref: st,
      class: "d3-chart",
      style: ss(M.style)
    }, [
      Vt(nt.$slots, "default"),
      $(J) ? (Z(), Q("div", Lh, Xt($(rt)("Chart could not be rendered.")), 1)) : Dt("", !0)
    ], 4));
  }
}, Ph = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, qh = ["href"], ps = {
  __name: "NotFound",
  setup(M) {
    const f = Kn(), E = Nt(() => f.base);
    return (I, Y) => (Z(), Q("div", Ph, [
      ge(Xt($(rt)("Page not found:")) + " " + Xt(I.$route.path) + ". ", 1),
      V("a", {
        href: E.value + "/",
        class: "text-decoration-underline ms-2"
      }, Xt($(rt)("Back to dashboard")), 9, qh)
    ]));
  }
}, Dh = {
  key: 0,
  class: "text-center mt-5"
}, $h = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, nd = {
  __name: "GridReportView",
  setup(M) {
    const { meta: f, loading: E, error: I, isNotFound: Y, reload: st, origin: ft, search: J } = hs(["grid", "pegging"]);
    return (et, X) => (Z(), Q("div", null, [
      $(E) ? (Z(), Q("div", Dh, [...X[1] || (X[1] = [
        V("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : $(Y) ? (Z(), ei(ps, { key: 1 })) : $(I) ? (Z(), Q("div", $h, [
        ge(Xt($(rt)("Failed to load this report.")) + " ", 1),
        V("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: X[0] || (X[0] = ko((...W) => $(st) && $(st)(...W), ["prevent"]))
        }, Xt($(rt)("Retry")), 1)
      ])) : $(f) ? (Z(), ei(dh, {
        key: 3,
        meta: $(f),
        origin: $(ft),
        search: $(J)
      }, {
        save_undo_buttons: Ue((W) => [
          Vt(et.$slots, "save_undo_buttons", Nn(Tn(W)))
        ]),
        toolicons: Ue((W) => [
          Vt(et.$slots, "toolicons", Nn(Tn(W)))
        ]),
        "toolicons-extra": Ue((W) => [
          Vt(et.$slots, "toolicons-extra", Nn(Tn(W)))
        ]),
        after_table: Ue((W) => [
          Vt(et.$slots, "after_table", Nn(Tn(W)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search"])) : Dt("", !0)
    ]));
  }
}, Fh = {
  key: 0,
  class: "text-center mt-5"
}, Ih = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, rd = {
  __name: "PivotReportView",
  setup(M) {
    const { meta: f, loading: E, error: I, isNotFound: Y, reload: st, origin: ft, search: J } = hs(["pivot"]);
    return (et, X) => (Z(), Q("div", null, [
      $(E) ? (Z(), Q("div", Fh, [...X[1] || (X[1] = [
        V("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : $(Y) ? (Z(), ei(ps, { key: 1 })) : $(I) ? (Z(), Q("div", Ih, [
        ge(Xt($(rt)("Failed to load this report.")) + " ", 1),
        V("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: X[0] || (X[0] = ko((...W) => $(st) && $(st)(...W), ["prevent"]))
        }, Xt($(rt)("Retry")), 1)
      ])) : $(f) ? (Z(), ei(Ah, {
        key: 3,
        meta: $(f),
        origin: $(ft),
        search: $(J)
      }, {
        toolicons: Ue((W) => [
          Vt(et.$slots, "toolicons", Nn(Tn(W)))
        ]),
        "toolicons-extra": Ue((W) => [
          Vt(et.$slots, "toolicons-extra", Nn(Tn(W)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search"])) : Dt("", !0)
    ]));
  }
};
export {
  ed as D3Chart,
  ds as DetailHeader,
  Nf as FormatterCreatorKey,
  dh as FreppleGrid,
  Ah as FrepplePivotGrid,
  nd as GridReportView,
  ps as NotFound,
  zf as PivotRendererKey,
  rd as PivotReportView,
  ts as THEME_BOOTSTRAP_ID,
  es as THEME_FONTS_ID,
  td as TitleRow,
  Tf as TreeCreatorKey,
  ln as apiFetch,
  Hh as apiGet,
  _f as apiPost,
  rs as applyTheme,
  Jh as callWidget,
  gt as capfirst,
  Kh as clearScopedSvgs,
  Cf as consumeEmbeddedBootstrap,
  Yt as d3,
  Af as fetchReportPreferences,
  mf as getCsrfToken,
  zo as getEmbeddedBootstrap,
  cn as graph,
  So as i18nVersion,
  Gh as interpolate,
  Wh as measureSingle,
  Zh as measureWidth,
  jh as onJsonResponse,
  ni as publishPreferences,
  Yh as reloadCatalog,
  Xh as resolveSingleElement,
  Qh as resolveTargets,
  rt as t,
  Sf as useD3Chart,
  Vh as useProvidedCreator,
  Ef as useReportMeta,
  hs as useReportScreen,
  Kn as useSpaStore
};
