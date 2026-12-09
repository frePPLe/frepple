import { defineStore as pf } from "pinia";
import { ref as pe, shallowRef as Kr, onMounted as bo, nextTick as Mo, watch as Kn, toValue as Qr, onBeforeUnmount as xo, computed as At, inject as ti, resolveDirective as ri, openBlock as Q, createElementBlock as K, Fragment as Te, createElementVNode as X, createTextVNode as ge, toDisplayString as Xt, renderSlot as Vt, withDirectives as zt, unref as $, createCommentVNode as Dt, renderList as as, normalizeClass as _o, createVNode as us, withCtx as Ue, withModifiers as ko, normalizeStyle as ss, createStaticVNode as gf, createBlock as ei, normalizeProps as Nn, guardReactiveProps as Tn } from "vue";
import { useRoute as mf, useRouter as ls } from "vue-router";
function vf() {
  const w = "csrftoken=", c = decodeURIComponent(document.cookie);
  for (let E of c.split(";"))
    if (E = E.trim(), E.indexOf(w) === 0) return E.substring(w.length);
  return "";
}
const Jr = [];
function Hh(w) {
  return typeof w == "function" && Jr.push(w), () => {
    const c = Jr.indexOf(w);
    c !== -1 && Jr.splice(c, 1);
  };
}
function _f(w, c) {
  if (!(!w || typeof w != "object"))
    for (const E of Jr.slice())
      try {
        E(w, c);
      } catch {
      }
}
async function ln(w, c = {}, E = null) {
  const H = (E && E.prefix || "") + w, et = (c.method || "GET").toUpperCase(), ft = {
    "X-Requested-With": "XMLHttpRequest",
    ...c.headers || {}
  };
  E && E.menuVersion != null && !ft["X-Menu-Version"] && (ft["X-Menu-Version"] = String(E.menuVersion)), c.body && !ft["Content-Type"] && typeof c.body == "string" && (ft["Content-Type"] = "application/json"), et !== "GET" && et !== "HEAD" && et !== "OPTIONS" && (ft["X-CSRFToken"] = vf());
  const J = await fetch(H, {
    credentials: "same-origin",
    ...c,
    method: et,
    headers: ft
  });
  if (J.status === 401) {
    const j = J.headers.get("X-Login-URL"), Z = window.location.pathname + window.location.search, rt = (wt) => (wt || "").startsWith("/data/login/"), dt = j ? new URL(j, window.location.origin) : null, yt = dt ? dt.pathname + dt.search : null;
    throw rt(window.location.pathname) && (!yt || rt(dt.pathname)) ? new Error("Session expired") : yt && yt === Z ? new Error("Session expired") : (j ? window.location.href = j : window.location.reload(), new Error("Session expired"));
  }
  if (J.redirected && (J.headers.get("content-type") || "").toLowerCase().includes("text/html"))
    throw window.location.reload(), new Error("Session expired");
  if (!J.ok) {
    const j = await J.text().catch(() => ""), Z = new Error(`Request failed (${J.status})`);
    Z.status = J.status, Z.detail = j;
    try {
      Z.data = JSON.parse(j);
    } catch {
    }
    throw Z;
  }
  if ((J.headers.get("content-type") || "").includes("application/json")) {
    const j = await J.json();
    return _f(j, E), j;
  }
  return J.text();
}
function Gh(w, c = null, E = {}) {
  return ln(w, { ...E, method: "GET" }, c);
}
function yf(w, c, E = null, F = {}) {
  return ln(
    w,
    {
      ...F,
      method: "POST",
      body: typeof c == "string" ? c : JSON.stringify(c)
    },
    E
  );
}
const ts = "spa-theme-bootstrap", es = "spa-theme-fonts";
function ns(w) {
  return `/static/${w.replace(/^\/+/, "")}`;
}
function rs(w) {
  if (!w || typeof document > "u") return;
  let c = document.getElementById(ts);
  c || (c = document.createElement("link"), c.id = ts, c.rel = "stylesheet", document.head.appendChild(c)), c.href = ns(`css/${w}/bootstrap.min.css`);
  let E = document.getElementById(es);
  E || (E = document.createElement("link"), E.id = es, E.rel = "stylesheet", document.head.appendChild(E)), E.href = ns(`css/${w}/fonts.css`);
}
const wf = 10;
function bf() {
  const w = window.__SPA__ && window.__SPA__.breadcrumbs || [];
  return Array.isArray(w) ? w : [];
}
const Rn = pf("spa", {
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
    breadcrumbs: bf(),
    loaded: !1,
    loading: !1,
    error: null
  }),
  getters: {
    themes: (w) => w.ui.themes || [],
    theme: (w) => w.ui.theme || "earth",
    language: (w) => w.ui.language || "en",
    isStaff: (w) => !!(w.user && w.user.is_staff),
    isSuperuser: (w) => !!(w.user && w.user.is_superuser),
    isAuthenticated: (w) => !!(w.user && w.user.username),
    scenarios: (w) => w.scenario && w.scenario.available || [],
    currentScenario: (w) => w.scenario && w.scenario.current || {},
    /** Absolute base URL used to reach the frePPLe C++ planning engine. */
    serviceUrl: (w) => w.webservice.proxied ? `${w.prefix}/svc/${w.database}/` : `${location.protocol}//${w.webservice.port}/`
  },
  actions: {
    seedFromWindow(w) {
      if (w) {
        if (typeof w.base == "string") {
          this.base = w.base;
          const c = w.base.endsWith("/") && w.base.length > 1 ? w.base.slice(0, -1) : w.base;
          this.prefix = c === "/" ? "" : c;
        }
        typeof w.menu_version < "u" && (this.menuVersion = w.menu_version), w.version && (this.ui = { ...this.ui, version: w.version });
      }
    },
    apply(w) {
      this.prefix = w.prefix || "", this.database = w.database || "default", this.user = w.user || {}, this.scenario = w.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...w.ui || {} }, this.menu = w.menu || [], this.menuVersion = w.menu_version || 0, this.webservice = w.webservice || this.webservice, this.horizon = w.horizon || this.horizon, this.unreadMessages = w.unread_messages || 0, this.messages = w.messages || [], this.preferences = w.preferences || this.preferences || {}, this.spaApps = w.spa_apps || w.spaApps || this.spaApps || [], rs(this.ui.theme);
    },
    async load() {
      this.loading = !0, this.error = null;
      try {
        const w = await ln("/spa/api/bootstrap/", {}, this);
        return this.apply(w), this.loaded = !0, w;
      } catch (w) {
        if (w && w.status === 401)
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
            public: !0
          }), this.loaded = !0, null;
        throw this.error = w, w;
      } finally {
        this.loading = !1;
      }
    },
    async refreshMenu(w) {
      try {
        const c = await ln(
          "/spa/api/bootstrap/",
          w ? { signal: w } : {},
          this
        );
        return this.menu = c.menu || this.menu, this.menuVersion = c.menu_version || this.menuVersion, this.unreadMessages = c.unread_messages ?? this.unreadMessages, (c.spa_apps || c.spaApps) && (this.spaApps = c.spa_apps || c.spaApps), c;
      } catch (c) {
        throw console.warn("Failed to refresh the navigation menu", c), c;
      }
    },
    async refreshUnread() {
      try {
        const w = await ln("/inbox/", {}, this);
        w && typeof w.unread == "number" && (this.unreadMessages = w.unread);
      } catch {
      }
    },
    setTheme(w) {
      this.ui = { ...this.ui, theme: w }, rs(w);
    },
    /**
     * Apply a menu pushed together with a data response (same mechanism as
     * the per-report preferences sync). Returns true when the shell state
     * changed. Best-effort: never throws.
     */
    syncMenu(w) {
      try {
        if (!w || typeof w != "object") return !1;
        const c = w.menu_version != null ? w.menu_version : w.menuVersion;
        if (typeof c != "number" || !(c > (this.menuVersion || 0)))
          return !1;
        w.menu && (this.menu = w.menu), this.menuVersion = c;
        const E = w.spa_apps || w.spaApps;
        return E && (this.spaApps = E), !0;
      } catch {
        return !1;
      }
    },
    pushCrumb(w, c) {
      if (!w) return;
      const E = w.charAt(0).toUpperCase() + w.slice(1), F = this.breadcrumbs.slice(), H = F.findIndex(
        (et) => et.title.toLowerCase() === E.toLowerCase()
      );
      if (H !== -1)
        F.splice(H, 1), F.push({ title: E, url: c });
      else
        for (F.push({ title: E, url: c }); F.length > wf; ) F.shift();
      this.breadcrumbs = F;
    },
    setBreadcrumbs(w) {
      this.breadcrumbs = Array.isArray(w) ? w : [];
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
    async saveHorizon(w) {
      const c = new URLSearchParams(w).toString();
      await ln(
        "/horizon/",
        {
          method: "POST",
          body: c,
          headers: { "Content-Type": "application/x-www-form-urlencoded" }
        },
        this
      ), this.horizon = {
        ...this.horizon,
        user: { ...this.horizon.user, ...w }
      };
    },
    getReportMeta(w) {
      return this.reportMeta && this.reportMeta[w] || null;
    },
    setReportMeta(w, c) {
      !w || !c || (this.reportMeta = { ...this.reportMeta || {}, [w]: c });
    },
    async saveSettings(w) {
      const c = await yf("/settings/", w, this);
      if (w && typeof w == "object") {
        const E = { ...this.preferences || {} };
        for (const F of Object.keys(w))
          E[F] = { ...E[F] || {}, ...w[F] || {} };
        this.preferences = E;
      }
      return c;
    }
  }
}), So = pe(0);
function it(w) {
  return w ? (So.value, typeof window < "u" && typeof window.gettext == "function" ? window.gettext(w) : w) : "";
}
function Yh(w, c) {
  return So.value, typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(w, c) : w;
}
function gt(w) {
  return w ? w.charAt(0).toUpperCase() + w.slice(1) : "";
}
async function Vh() {
  typeof window > "u" || typeof document > "u" || (await new Promise((w, c) => {
    const E = document.createElement("script");
    E.src = `/data/jsi18n/?_=${Date.now()}`, E.async = !0, E.onload = () => {
      E.remove(), w();
    }, E.onerror = () => {
      E.remove(), c(new Error("catalog reload failed"));
    }, document.head.appendChild(E);
  }), So.value += 1);
}
function Mf(w) {
  return w && w.__esModule && Object.prototype.hasOwnProperty.call(w, "default") ? w.default : w;
}
var vo = { exports: {} }, is;
function xf() {
  return is || (is = 1, (function(w) {
    (function() {
      var c = {
        version: "3.5.17"
      }, E = [].slice, F = function(t) {
        return E.call(t);
      }, H = this.document;
      function et(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function ft(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (H)
        try {
          F(H.documentElement.childNodes)[0].nodeType;
        } catch {
          F = function(e) {
            for (var n = e.length, r = new Array(n); n--; ) r[n] = e[n];
            return r;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), H)
        try {
          H.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var J = this.Element.prototype, W = J.setAttribute, j = J.setAttributeNS, Z = this.CSSStyleDeclaration.prototype, rt = Z.setProperty;
          J.setAttribute = function(e, n) {
            W.call(this, e, n + "");
          }, J.setAttributeNS = function(e, n, r) {
            j.call(this, e, n, r + "");
          }, Z.setProperty = function(e, n, r) {
            rt.call(this, e, n + "", r);
          };
        }
      c.ascending = dt;
      function dt(t, e) {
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
      function yt(t) {
        return t === null ? NaN : +t;
      }
      function wt(t) {
        return !isNaN(t);
      }
      c.sum = function(t, e) {
        var n = 0, r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) wt(i = +t[o]) && (n += i);
        else
          for (; ++o < r; ) wt(i = +e.call(t, t[o], o)) && (n += i);
        return n;
      }, c.mean = function(t, e) {
        var n = 0, r = t.length, i, o = -1, u = r;
        if (arguments.length === 1)
          for (; ++o < r; ) wt(i = yt(t[o])) ? n += i : --u;
        else
          for (; ++o < r; ) wt(i = yt(e.call(t, t[o], o))) ? n += i : --u;
        if (u) return n / u;
      }, c.quantile = function(t, e) {
        var n = (t.length - 1) * e + 1, r = Math.floor(n), i = +t[r - 1], o = n - r;
        return o ? i + o * (t[r] - i) : i;
      }, c.median = function(t, e) {
        var n = [], r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) wt(i = yt(t[o])) && n.push(i);
        else
          for (; ++o < r; ) wt(i = yt(e.call(t, t[o], o))) && n.push(i);
        if (n.length) return c.quantile(n.sort(dt), 0.5);
      }, c.variance = function(t, e) {
        var n = t.length, r = 0, i, o, u = 0, a = -1, s = 0;
        if (arguments.length === 1)
          for (; ++a < n; )
            wt(i = yt(t[a])) && (o = i - r, r += o / ++s, u += o * (i - r));
        else
          for (; ++a < n; )
            wt(i = yt(e.call(t, t[a], a))) && (o = i - r, r += o / ++s, u += o * (i - r));
        if (s > 1) return u / (s - 1);
      }, c.deviation = function() {
        var t = c.variance.apply(this, arguments);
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
      c.bisectLeft = mt.left, c.bisect = c.bisectRight = mt.right, c.bisector = function(t) {
        return Ft(t.length === 1 ? function(e, n) {
          return dt(t(e), n);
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
        for (var e = -1, n = c.min(t, xt), r = new Array(n); ++e < n; )
          for (var i = -1, o, u = r[e] = new Array(o); ++i < o; )
            u[i] = t[i][e];
        return r;
      };
      function xt(t) {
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
      c.map = function(t, e) {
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
      c.nest = function() {
        var t = {}, e = [], n = [], r, i;
        function o(a, s, l) {
          if (l >= e.length) return i ? i.call(t, s) : r ? s.sort(r) : s;
          for (var f = -1, h = s.length, d = e[l++], m, b, p, g = new bt(), v; ++f < h; )
            (v = g.get(m = d(b = s[f]))) ? v.push(b) : g.set(m, [b]);
          return a ? (b = a(), p = function(M, _) {
            b.set(M, o(a, _, l));
          }) : (b = {}, p = function(M, _) {
            b[M] = o(a, _, l);
          }), g.forEach(p), b;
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
      }), c.behavior = {};
      function Tt(t) {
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
      function at() {
      }
      c.dispatch = function() {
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
      c.event = null;
      function Kt() {
        c.event.preventDefault();
      }
      function je() {
        for (var t = c.event, e; e = t.sourceEvent; ) t = e;
        return t;
      }
      function He(t) {
        for (var e = new ut(), n = 0, r = arguments.length; ++n < r; ) e[arguments[n]] = Rt(e);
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
      var Ln = function(t, e) {
        return e.querySelector(t);
      }, Pn = function(t, e) {
        return e.querySelectorAll(t);
      }, Ge = function(t, e) {
        var n = t.matches || t[ot(t, "matchesSelector")];
        return Ge = function(r, i) {
          return n.call(r, i);
        }, Ge(t, e);
      };
      typeof Sizzle == "function" && (Ln = function(t, e) {
        return Sizzle(t, e)[0] || null;
      }, Pn = Sizzle, Ge = Sizzle.matchesSelector), c.selection = function() {
        return c.select(H.documentElement);
      };
      var vt = c.selection.prototype = [];
      vt.select = function(t) {
        var e = [], n, r, i, o;
        t = qn(t);
        for (var u = -1, a = this.length; ++u < a; ) {
          e.push(n = []), n.parentNode = (i = this[u]).parentNode;
          for (var s = -1, l = i.length; ++s < l; )
            (o = i[s]) ? (n.push(r = t.call(o, o.__data__, s, u)), r && "__data__" in o && (r.__data__ = o.__data__)) : n.push(null);
        }
        return _e(e);
      };
      function qn(t) {
        return typeof t == "function" ? t : function() {
          return Ln(t, this);
        };
      }
      vt.selectAll = function(t) {
        var e = [], n, r;
        t = Y(t);
        for (var i = -1, o = this.length; ++i < o; )
          for (var u = this[i], a = -1, s = u.length; ++a < s; )
            (r = u[a]) && (e.push(n = F(t.call(r, r.__data__, a, i))), n.parentNode = r);
        return _e(e);
      };
      function Y(t) {
        return typeof t == "function" ? t : function() {
          return Pn(t, this);
        };
      }
      var U = "http://www.w3.org/1999/xhtml", pt = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: U,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      c.ns = {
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
            return t = c.ns.qualify(t), t.local ? n.getAttributeNS(t.space, t.local) : n.getAttribute(t);
          }
          for (e in t) this.each(_t(e, t[e]));
          return this;
        }
        return this.each(_t(t, e));
      };
      function _t(t, e) {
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
        return new RegExp("(?:^|\\s+)" + c.requote(t) + "(?:\\s+|$)", "g");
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
        return typeof t == "function" ? t : (t = c.ns.qualify(t)).local ? n : e;
      }
      vt.insert = function(t, e) {
        return t = To(t), e = qn(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, vt.remove = function() {
        return this.each(ms);
      };
      function ms() {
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
        function u(f, h) {
          var d, m = f.length, b = h.length, p = Math.min(m, b), g = new Array(b), v = new Array(b), M = new Array(m), _, y;
          if (e) {
            var C = new bt(), S = new Array(m), k;
            for (d = -1; ++d < m; )
              (_ = f[d]) && (C.has(k = e.call(_, _.__data__, d)) ? M[d] = _ : C.set(k, _), S[d] = k);
            for (d = -1; ++d < b; )
              (_ = C.get(k = e.call(h, y = h[d], d))) ? _ !== !0 && (g[d] = _, _.__data__ = y) : v[d] = oi(y), C.set(k, !0);
            for (d = -1; ++d < m; )
              d in S && C.get(S[d]) !== !0 && (M[d] = f[d]);
          } else {
            for (d = -1; ++d < p; )
              _ = f[d], y = h[d], _ ? (_.__data__ = y, g[d] = _) : v[d] = oi(y);
            for (; d < b; ++d)
              v[d] = oi(h[d]);
            for (; d < m; ++d)
              M[d] = f[d];
          }
          v.update = g, v.parentNode = g.parentNode = M.parentNode = f.parentNode, a.push(v), s.push(g), l.push(M);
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
        t = vs.apply(this, arguments);
        for (var e = -1, n = this.length; ++e < n; ) this[e].sort(t);
        return this.order();
      };
      function vs(t) {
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
        var e = F(arguments);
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
      c.selection.enter = Lo, c.selection.enter.prototype = Ce, Ce.append = vt.append, Ce.empty = vt.empty, Ce.node = vt.node, Ce.call = vt.call, Ce.size = vt.size, Ce.select = function(t) {
        for (var e = [], n, r, i, o, u, a = -1, s = this.length; ++a < s; ) {
          i = (o = this[a]).update, e.push(n = []), n.parentNode = o.parentNode;
          for (var l = -1, f = o.length; ++l < f; )
            (u = o[l]) ? (n.push(i[l] = r = t.call(o.parentNode, u.__data__, l, a)), r.__data__ = u.__data__) : n.push(null);
        }
        return _e(e);
      }, Ce.insert = function(t, e) {
        return arguments.length < 2 && (e = _s(this)), vt.insert.call(this, t, e);
      };
      function _s(t) {
        var e, n;
        return function(r, i, o) {
          var u = t[o].update, a = u.length, s;
          for (o != n && (n = o, e = 0), i >= e && (e = i + 1); !(s = u[e]) && ++e < a; ) ;
          return s;
        };
      }
      c.select = function(t) {
        var e;
        return typeof t == "string" ? (e = [Ln(t, H)], e.parentNode = H.documentElement) : (e = [t], e.parentNode = et(t)), _e([e]);
      }, c.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = F(Pn(t, H)), e.parentNode = H.documentElement) : (e = F(t), e.parentNode = null), _e([e]);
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
        u && (t = u, o = ys);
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
        return i ? e ? s : a : e ? at : l;
      }
      var ai = c.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      H && ai.forEach(function(t) {
        "on" + t in H && ai.remove(t);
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
      function ys(t, e) {
        var n = qo(t, e);
        return function(r) {
          var i = this, o = r.relatedTarget;
          (!o || o !== i && !(o.compareDocumentPosition(i) & 8)) && n.call(i, r);
        };
      }
      var Xe, ws = 0;
      function Jn(t) {
        var e = ".dragsuppress-" + ++ws, n = "click" + e, r = c.select(ft(t)).on("touchmove" + e, Kt).on("dragstart" + e, Kt).on("selectstart" + e, Kt);
        if (Xe == null && (Xe = "onselectstart" in t ? !1 : ot(t.style, "userSelect")), Xe) {
          var i = et(t).style, o = i[Xe];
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
      c.mouse = function(t) {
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
              n = c.select("body").append("svg").style({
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
      c.touch = function(t, e, n) {
        if (arguments.length < 3 && (n = e, e = je().changedTouches), e) {
          for (var r = 0, i = e.length, o; r < i; ++r)
            if ((o = e[r]).identifier === n)
              return si(t, o);
        }
      }, c.behavior.drag = function() {
        var t = He(i, "drag", "dragstart", "dragend"), e = null, n = o(at, c.mouse, ft, "mousemove", "mouseup"), r = o(bs, c.touch, Tt, "touchmove", "touchend");
        function i() {
          this.on("mousedown.drag", n).on("touchstart.drag", r);
        }
        function o(u, a, s, l, f) {
          return function() {
            var h = this, d = c.event.target.correspondingElement || c.event.target, m = h.parentNode, b = t.of(h, arguments), p = 0, g = u(), v = ".drag" + (g == null ? "" : "-" + g), M, _ = c.select(s(d)).on(l + v, S).on(f + v, k), y = Jn(d), C = a(m, g);
            e ? (M = e.apply(h, arguments), M = [M.x - C[0], M.y - C[1]]) : M = [0, 0], b({
              type: "dragstart"
            });
            function S() {
              var x = a(m, g), N, R;
              x && (N = x[0] - C[0], R = x[1] - C[1], p |= N | R, C = x, b({
                type: "drag",
                x: x[0] + M[0],
                y: x[1] + M[1],
                dx: N,
                dy: R
              }));
            }
            function k() {
              a(m, g) && (_.on(l + v, null).on(f + v, null), y(p), b({
                type: "dragend"
              }));
            }
          };
        }
        return i.origin = function(u) {
          return arguments.length ? (e = u, i) : e;
        }, c.rebind(i, t, "on");
      };
      function bs() {
        return c.event.changedTouches[0].identifier;
      }
      c.touches = function(t, e) {
        return arguments.length < 2 && (e = je().touches), e ? F(e).map(function(n) {
          var r = si(t, n);
          return r.identifier = n.identifier, r;
        }) : [];
      };
      var O = 1e-6, tr = O * O, lt = Math.PI, ne = 2 * lt, Ms = ne - O, Lt = lt / 2, st = lt / 180, Nt = 180 / lt;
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
      function xs(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function Fo(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function ks(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function Io(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var Dn = Math.SQRT2, ci = 2, Oo = 4;
      c.interpolateZoom = function(t, e) {
        var n = t[0], r = t[1], i = t[2], o = e[0], u = e[1], a = e[2], s = o - n, l = u - r, f = s * s + l * l, h, d;
        if (f < tr)
          d = Math.log(a / i) / Dn, h = function(M) {
            return [n + M * s, r + M * l, i * Math.exp(Dn * M * d)];
          };
        else {
          var m = Math.sqrt(f), b = (a * a - i * i + Oo * f) / (2 * i * ci * m), p = (a * a - i * i - Oo * f) / (2 * a * ci * m), g = Math.log(Math.sqrt(b * b + 1) - b), v = Math.log(Math.sqrt(p * p + 1) - p);
          d = (v - g) / Dn, h = function(M) {
            var _ = M * d, y = Fo(g), C = i / (ci * m) * (y * ks(Dn * _ + g) - xs(g));
            return [n + C * s, r + C * l, i * y / Fo(Dn * _ + g)];
          };
        }
        return h.duration = d * 1e3, h;
      }, c.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, r, i = [960, 500], o = Bo, u = 250, a = 0, s = "mousedown.zoom", l = "mousemove.zoom", f = "mouseup.zoom", h, d = "touchstart.zoom", m, b = He(_, "zoomstart", "zoom", "zoomend"), p, g, v, M;
        fi || (fi = "onwheel" in H ? (er = function() {
          return -c.event.deltaY * (c.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in H ? (er = function() {
          return c.event.wheelDelta;
        }, "mousewheel") : (er = function() {
          return -c.event.detail;
        }, "MozMousePixelScroll"));
        function _(z) {
          z.on(s, D).on(fi + ".zoom", T).on("dblclick.zoom", P).on(d, A);
        }
        _.event = function(z) {
          z.each(function() {
            var L = b.of(this, arguments), G = t;
            on ? c.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, R(L);
            }).tween("zoom:zoom", function() {
              var nt = i[0], ct = i[1], kt = n ? n[0] : nt / 2, Et = n ? n[1] : ct / 2, Ht = c.interpolateZoom([(kt - t.x) / t.k, (Et - t.y) / t.k, nt / t.k], [(kt - G.x) / G.k, (Et - G.y) / G.k, nt / G.k]);
              return function(Qt) {
                var Gt = Ht(Qt), te = nt / Gt[2];
                this.__chart__ = t = {
                  x: kt - Gt[0] * te,
                  y: Et - Gt[1] * te,
                  k: te
                }, I(L);
              };
            }).each("interrupt.zoom", function() {
              q(L);
            }).each("end.zoom", function() {
              q(L);
            }) : (this.__chart__ = t, R(L), I(L), q(L));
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
          return arguments.length ? (M = z, v = z.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, _) : M;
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
        function x(z, L, G, nt) {
          z.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, S(Math.pow(2, nt)), k(n = L, G), z = c.select(z), u > 0 && (z = z.transition().duration(u)), z.call(_.event);
        }
        function N() {
          g && g.domain(p.range().map(function(z) {
            return (z - t.x) / t.k;
          }).map(p.invert)), M && M.domain(v.range().map(function(z) {
            return (z - t.y) / t.k;
          }).map(v.invert));
        }
        function R(z) {
          a++ || z({
            type: "zoomstart"
          });
        }
        function I(z) {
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
          var z = this, L = b.of(z, arguments), G = 0, nt = c.select(ft(z)).on(l, Et).on(f, Ht), ct = y(c.mouse(z)), kt = Jn(z);
          Yr.call(z), R(L);
          function Et() {
            G = 1, k(c.mouse(z), ct), I(L);
          }
          function Ht() {
            nt.on(l, null).on(f, null), kt(G), q(L);
          }
        }
        function A() {
          var z = this, L = b.of(z, arguments), G = {}, nt = 0, ct, kt = ".zoom-" + c.event.changedTouches[0].identifier, Et = "touchmove" + kt, Ht = "touchend" + kt, Qt = [], Gt = c.select(z), te = Jn(z);
          ee(), R(L), Gt.on(s, null).on(d, ee);
          function Ut() {
            var de = c.touches(z);
            return ct = t.k, de.forEach(function(Ot) {
              Ot.identifier in G && (G[Ot.identifier] = y(Ot));
            }), de;
          }
          function ee() {
            var de = c.event.target;
            c.select(de).on(Et, un).on(Ht, df), Qt.push(de);
            for (var Ot = c.event.changedTouches, oe = 0, xe = Ot.length; oe < xe; ++oe)
              G[Ot[oe].identifier] = null;
            var ae = Ut(), zn = Date.now();
            if (ae.length === 1) {
              if (zn - m < 500) {
                var sn = ae[0];
                x(z, sn, G[sn.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), Kt();
              }
              m = zn;
            } else if (ae.length > 1) {
              var sn = ae[0], Be = ae[1], Zr = sn[0] - Be[0], Ju = sn[1] - Be[1];
              nt = Zr * Zr + Ju * Ju;
            }
          }
          function un() {
            var de = c.touches(z), Ot, oe, xe, ae;
            Yr.call(z);
            for (var zn = 0, sn = de.length; zn < sn; ++zn, ae = null)
              if (xe = de[zn], ae = G[xe.identifier]) {
                if (oe) break;
                Ot = xe, oe = ae;
              }
            if (ae) {
              var Be = (Be = xe[0] - Ot[0]) * Be + (Be = xe[1] - Ot[1]) * Be, Zr = nt && Math.sqrt(Be / nt);
              Ot = [(Ot[0] + xe[0]) / 2, (Ot[1] + xe[1]) / 2], oe = [(oe[0] + ae[0]) / 2, (oe[1] + ae[1]) / 2], S(Zr * ct);
            }
            m = null, k(Ot, oe), I(L);
          }
          function df() {
            if (c.event.touches.length) {
              for (var de = c.event.changedTouches, Ot = 0, oe = de.length; Ot < oe; ++Ot)
                delete G[de[Ot].identifier];
              for (var xe in G)
                return void Ut();
            }
            c.selectAll(Qt).on(kt, null), Gt.on(s, D).on(d, A), te(), q(L);
          }
        }
        function T() {
          var z = b.of(this, arguments);
          h ? clearTimeout(h) : (Yr.call(this), e = y(n = r || c.mouse(this)), R(z)), h = setTimeout(function() {
            h = null, q(z);
          }, 50), Kt(), S(Math.pow(2, er() * 2e-3) * t.k), k(n, e), I(z);
        }
        function P() {
          var z = c.mouse(this), L = Math.log(t.k) / Math.LN2;
          x(this, z, y(z), c.event.shiftKey ? Math.ceil(L) - 1 : Math.floor(L) + 1);
        }
        return c.rebind(_, b, "on");
      };
      var Bo = [0, 1 / 0], er, fi;
      c.color = We;
      function We() {
      }
      We.prototype.toString = function() {
        return this.rgb() + "";
      }, c.hsl = we;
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
      c.hcl = se;
      function se(t, e, n) {
        return this instanceof se ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof se ? new se(t.h, t.c, t.l) : t instanceof le ? Yo(t.l, t.a, t.b) : Yo((t = Zo((t = c.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new se(t, e, n);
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
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new le(n, Math.cos(t *= st) * e, Math.sin(t) * e);
      }
      c.lab = le;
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
        return t > 0 ? new se(Math.atan2(n, e) * Nt, Math.sqrt(e * e + n * n), t) : new se(NaN, NaN, t);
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
      c.rgb = Jt;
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
      var or = c.map({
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
      c.functor = Ct, c.xhr = Mi(Tt);
      function Mi(t) {
        return function(e, n, r) {
          return arguments.length === 2 && typeof n == "function" && (r = n, n = null), ar(e, n, t, r);
        };
      }
      function ar(t, e, n, r) {
        var i = {}, o = c.dispatch("beforesend", "progress", "load", "error"), u = {}, a = new XMLHttpRequest(), s = null;
        this.XDomainRequest && !("withCredentials" in a) && /^(http(s)?:)?\/\//.test(t) && (a = new XDomainRequest()), "onload" in a ? a.onload = a.onerror = l : a.onreadystatechange = function() {
          a.readyState > 3 && l();
        };
        function l() {
          var f = a.status, h;
          if (!f && Cs(a) || f >= 200 && f < 300 || f === 304) {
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
          return e != null && a.overrideMimeType && a.overrideMimeType(e), s != null && (a.responseType = s), d != null && i.on("error", d).on("load", function(b) {
            d(null, b);
          }), o.beforesend.call(i, a), a.send(h ?? null), i;
        }, i.abort = function() {
          return a.abort(), i;
        }, c.rebind(i, o, "on"), r == null ? i : i.get(Ss(r));
      }
      function Ss(t) {
        return t.length === 1 ? function(e, n) {
          t(e == null ? n : null);
        } : t;
      }
      function Cs(t) {
        var e = t.responseType;
        return e && e !== "text" ? t.response : t.responseText;
      }
      c.dsv = function(t, e) {
        var n = new RegExp('["' + t + `
]`), r = t.charCodeAt(0);
        function i(l, f, h) {
          arguments.length < 3 && (h = f, f = null);
          var d = ar(l, e, f == null ? o : u(f), h);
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
            var b = new Function("d", "return {" + d.map(function(p, g) {
              return JSON.stringify(p) + ": d[" + g + "]";
            }).join(",") + "}");
            h = f ? function(p, g) {
              return f(b(p), g);
            } : b;
          });
        }, i.parseRows = function(l, f) {
          var h = {}, d = {}, m = [], b = l.length, p = 0, g = 0, v, M;
          function _() {
            if (p >= b) return d;
            if (M) return M = !1, h;
            var C = p;
            if (l.charCodeAt(C) === 34) {
              for (var S = C; S++ < b; )
                if (l.charCodeAt(S) === 34) {
                  if (l.charCodeAt(S + 1) !== 34) break;
                  ++S;
                }
              p = S + 2;
              var k = l.charCodeAt(S + 1);
              return k === 13 ? (M = !0, l.charCodeAt(S + 2) === 10 && ++p) : k === 10 && (M = !0), l.slice(C + 1, S).replace(/""/g, '"');
            }
            for (; p < b; ) {
              var k = l.charCodeAt(p++), x = 1;
              if (k === 10) M = !0;
              else if (k === 13)
                M = !0, l.charCodeAt(p) === 10 && (++p, ++x);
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
          var f = new Re(), h = [];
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
      var ur, sr, lr, cr, Qo = this[ot(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      c.timer = function() {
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
      c.timer.flush = function() {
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
      c.round = function(t, e) {
        return e ? Math.round(t * (e = Math.pow(10, e))) / e : Math.round(t);
      };
      var Es = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(As);
      c.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = c.round(t, ki(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), Es[8 + n / 3];
      };
      function As(t, e) {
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
        } : Tt;
        return function(u) {
          var a = ta.exec(u), s = a[1] || " ", l = a[2] || ">", f = a[3] || "-", h = a[4] || "", d = a[5], m = +a[6], b = a[7], p = a[8], g = a[9], v = 1, M = "", _ = "", y = !1, C = !0;
          switch (p && (p = +p.substring(1)), (d || s === "0" && l === "=") && (d = s = "0", l = "="), g) {
            case "n":
              b = !0, g = "g";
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
              h === "#" && (M = "0" + g.toLowerCase());
            case "c":
              C = !1;
            case "d":
              y = !0, p = 0;
              break;
            case "s":
              v = -1, g = "r";
              break;
          }
          h === "$" && (M = i[0], _ = i[1]), g == "r" && !p && (g = "g"), p != null && (g == "g" ? p = Math.max(1, Math.min(21, p)) : (g == "e" || g == "f") && (p = Math.max(0, Math.min(20, p)))), g = Ns.get(g) || Ts;
          var S = d && b;
          return function(k) {
            var x = _;
            if (y && k % 1) return "";
            var N = k < 0 || k === 0 && 1 / k < 0 ? (k = -k, "-") : f === "-" ? "" : f;
            if (v < 0) {
              var R = c.formatPrefix(k, p);
              k = R.scale(k), x = R.symbol + _;
            } else
              k *= v;
            k = g(k, p);
            var I = k.lastIndexOf("."), q, D;
            if (I < 0) {
              var A = C ? k.lastIndexOf("e") : -1;
              A < 0 ? (q = k, D = "") : (q = k.substring(0, A), D = k.substring(A));
            } else
              q = k.substring(0, I), D = e + k.substring(I + 1);
            !d && b && (q = o(q, 1 / 0));
            var T = M.length + q.length + D.length + (S ? 0 : N.length), P = T < m ? new Array(T = m - T + 1).join(s) : "";
            return S && (q = o(P + q, P.length ? m - D.length : 1 / 0)), N += M, k = q + D, (l === "<" ? N + k + P : l === ">" ? P + N + k : l === "^" ? P.substring(0, T >>= 1) + N + k + P.substring(T) : N + (S ? k : P + k)) + x;
          };
        };
      }
      var ta = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Ns = c.map({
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
          return (t = c.round(t, ki(t, e))).toFixed(Math.max(0, Math.min(20, ki(t * (1 + 1e-15), e))));
        }
      });
      function Ts(t) {
        return t + "";
      }
      var V = c.time = {}, Bt = Date;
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
          var f = t(l), h = o(f, 1);
          return l - f < h - l ? f : h;
        }
        function i(l) {
          return e(l = t(new Bt(l - 1)), 1), l;
        }
        function o(l, f) {
          return e(l = new Bt(+l), f), l;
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
            Bt = Ee;
            var d = new Ee();
            return d._ = l, u(d, f, h);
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
      V.year = Ze(function(t) {
        return t = V.day(t), t.setMonth(0, 1), t;
      }, function(t, e) {
        t.setFullYear(t.getFullYear() + e);
      }, function(t) {
        return t.getFullYear();
      }), V.years = V.year.range, V.years.utc = V.year.utc.range, V.day = Ze(function(t) {
        var e = new Bt(2e3, 0);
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
        var n = V[t] = Ze(function(r) {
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
      function Rs(t) {
        var e = t.dateTime, n = t.date, r = t.time, i = t.periods, o = t.days, u = t.shortDays, a = t.months, s = t.shortMonths;
        function l(A) {
          var T = A.length;
          function P(z) {
            for (var L = [], G = -1, nt = 0, ct, kt, Et; ++G < T; )
              A.charCodeAt(G) === 37 && (L.push(A.slice(nt, G)), (kt = ea[ct = A.charAt(++G)]) != null && (ct = A.charAt(++G)), (Et = y[ct]) && (ct = Et(z, kt ?? (ct === "e" ? " " : "0"))), L.push(ct), nt = G + 1);
            return L.push(A.slice(nt, G)), L.join("");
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
            }, G = f(L, A, z, 0);
            if (G != z.length) return null;
            "p" in L && (L.H = L.H % 12 + L.p * 12);
            var nt = L.Z != null && Bt !== Ee, ct = new (nt ? Ee : Bt)();
            return "j" in L ? ct.setFullYear(L.y, 0, L.j) : "W" in L || "U" in L ? ("w" in L || (L.w = "W" in L ? 1 : 0), ct.setFullYear(L.y, 0, 1), ct.setFullYear(L.y, 0, "W" in L ? (L.w + 6) % 7 + L.W * 7 - (ct.getDay() + 5) % 7 : L.w + L.U * 7 - (ct.getDay() + 6) % 7)) : ct.setFullYear(L.y, L.m, L.d), ct.setHours(L.H + (L.Z / 100 | 0), L.M + L.Z % 100, L.S, L.L), nt ? ct._ : ct;
          }, P.toString = function() {
            return A;
          }, P;
        }
        function f(A, T, P, z) {
          for (var L, G, nt, ct = 0, kt = T.length, Et = P.length; ct < kt; ) {
            if (z >= Et) return -1;
            if (L = T.charCodeAt(ct++), L === 37) {
              if (nt = T.charAt(ct++), G = C[nt in ea ? T.charAt(ct++) : nt], !G || (z = G(A, P, z)) < 0) return -1;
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
        }, l.multi = l.utc.multi = Vs;
        var h = c.map(), d = dr(o), m = pr(o), b = dr(u), p = pr(u), g = dr(a), v = pr(a), M = dr(s), _ = pr(s);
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
            return Zt(1 + V.dayOfYear(A), T, 3);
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
            return Zt(V.sundayOfYear(A), T, 2);
          },
          w: function(A) {
            return A.getDay();
          },
          W: function(A, T) {
            return Zt(V.mondayOfYear(A), T, 2);
          },
          x: l(n),
          X: l(r),
          y: function(A, T) {
            return Zt(A.getFullYear() % 100, T, 2);
          },
          Y: function(A, T) {
            return Zt(A.getFullYear() % 1e4, T, 4);
          },
          Z: Gs,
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
          j: Bs,
          L: Hs,
          m: Os,
          M: Us,
          p: D,
          S: js,
          U: Ps,
          w: Ls,
          W: qs,
          x: I,
          X: q,
          y: $s,
          Y: Ds,
          Z: Fs,
          "%": Ys
        };
        function S(A, T, P) {
          b.lastIndex = 0;
          var z = b.exec(T.slice(P));
          return z ? (A.w = p.get(z[0].toLowerCase()), P + z[0].length) : -1;
        }
        function k(A, T, P) {
          d.lastIndex = 0;
          var z = d.exec(T.slice(P));
          return z ? (A.w = m.get(z[0].toLowerCase()), P + z[0].length) : -1;
        }
        function x(A, T, P) {
          M.lastIndex = 0;
          var z = M.exec(T.slice(P));
          return z ? (A.m = _.get(z[0].toLowerCase()), P + z[0].length) : -1;
        }
        function N(A, T, P) {
          g.lastIndex = 0;
          var z = g.exec(T.slice(P));
          return z ? (A.m = v.get(z[0].toLowerCase()), P + z[0].length) : -1;
        }
        function R(A, T, P) {
          return f(A, y.c.toString(), T, P);
        }
        function I(A, T, P) {
          return f(A, y.x.toString(), T, P);
        }
        function q(A, T, P) {
          return f(A, y.X.toString(), T, P);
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
        return new RegExp("^(?:" + t.map(c.requote).join("|") + ")", "i");
      }
      function pr(t) {
        for (var e = new bt(), n = -1, r = t.length; ++n < r; ) e.set(t[n].toLowerCase(), n);
        return e;
      }
      function Ls(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 1));
        return r ? (t.w = +r[0], n + r[0].length) : -1;
      }
      function Ps(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n));
        return r ? (t.U = +r[0], n + r[0].length) : -1;
      }
      function qs(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n));
        return r ? (t.W = +r[0], n + r[0].length) : -1;
      }
      function Ds(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 4));
        return r ? (t.y = +r[0], n + r[0].length) : -1;
      }
      function $s(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.y = Is(+r[0]), n + r[0].length) : -1;
      }
      function Fs(t, e, n) {
        return /^[+-]\d{4}$/.test(e = e.slice(n, n + 5)) ? (t.Z = -e, n + 5) : -1;
      }
      function Is(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function Os(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.m = r[0] - 1, n + r[0].length) : -1;
      }
      function ra(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.d = +r[0], n + r[0].length) : -1;
      }
      function Bs(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 3));
        return r ? (t.j = +r[0], n + r[0].length) : -1;
      }
      function ia(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.H = +r[0], n + r[0].length) : -1;
      }
      function Us(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.M = +r[0], n + r[0].length) : -1;
      }
      function js(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.S = +r[0], n + r[0].length) : -1;
      }
      function Hs(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 3));
        return r ? (t.L = +r[0], n + r[0].length) : -1;
      }
      function Gs(t) {
        var e = t.getTimezoneOffset(), n = e > 0 ? "-" : "+", r = B(e) / 60 | 0, i = B(e) % 60;
        return n + Zt(r, "0", 2) + Zt(i, "0", 2);
      }
      function Ys(t, e, n) {
        na.lastIndex = 0;
        var r = na.exec(e.slice(n, n + 1));
        return r ? n + r[0].length : -1;
      }
      function Vs(t) {
        for (var e = t.length, n = -1; ++n < e; ) t[n][0] = this(t[n][0]);
        return function(r) {
          for (var i = 0, o = t[i]; !o[1](r); ) o = t[++i];
          return o[0](r);
        };
      }
      c.locale = function(t) {
        return {
          numberFormat: zs(t),
          timeFormat: Rs(t)
        };
      };
      var oa = c.locale({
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
      c.format = oa.numberFormat, c.geo = {};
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
      c.geo.stream = function(t, e) {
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
      c.geo.area = function(t) {
        return vr = 0, c.geo.stream(t, re), vr;
      };
      var vr, Qe = new Si(), re = {
        sphere: function() {
          vr += 4 * lt;
        },
        point: at,
        lineStart: at,
        lineEnd: at,
        polygonStart: function() {
          Qe.reset(), re.lineStart = Xs;
        },
        polygonEnd: function() {
          var t = 2 * Qe;
          vr += t < 0 ? 4 * lt + t : t, re.lineStart = re.lineEnd = re.point = at;
        }
      };
      function Xs() {
        var t, e, n, r, i;
        re.point = function(u, a) {
          re.point = o, n = (t = u) * st, r = Math.cos(a = (e = a) * st / 2 + lt / 4), i = Math.sin(a);
        };
        function o(u, a) {
          u *= st, a = a * st / 2 + lt / 4;
          var s = u - n, l = s >= 0 ? 1 : -1, f = l * s, h = Math.cos(a), d = Math.sin(a), m = i * d, b = r * h + m * Math.cos(f), p = m * l * Math.sin(f);
          Qe.add(Math.atan2(p, b)), n = u, r = h, i = d;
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
      c.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, n, r, i, o, u, a, s, l, f, h = {
          point: d,
          lineStart: b,
          lineEnd: p,
          polygonStart: function() {
            h.point = g, h.lineStart = v, h.lineEnd = M, s = 0, re.polygonStart();
          },
          polygonEnd: function() {
            re.polygonEnd(), h.point = d, h.lineStart = b, h.lineEnd = p, Qe < 0 ? (t = -(n = 180), e = -(r = 90)) : s > O ? r = 90 : s < -O && (e = -90), f[0] = t, f[1] = n;
          }
        };
        function d(S, k) {
          l.push(f = [t = S, n = S]), k < e && (e = k), k > r && (r = k);
        }
        function m(S, k) {
          var x = Ke([S * st, k * st]);
          if (a) {
            var N = vn(a, x), R = [N[1], -N[0], 0], I = vn(R, N);
            wr(I), I = br(I);
            var q = S - i, D = q > 0 ? 1 : -1, A = I[0] * Nt * D, T = B(q) > 180;
            if (T ^ (D * i < A && A < D * S)) {
              var P = I[1] * Nt;
              P > r && (r = P);
            } else if (A = (A + 360) % 360 - 180, T ^ (D * i < A && A < D * S)) {
              var P = -I[1] * Nt;
              P < e && (e = P);
            } else
              k < e && (e = k), k > r && (r = k);
            T ? S < i ? _(t, S) > _(t, n) && (n = S) : _(S, n) > _(t, n) && (t = S) : n >= t ? (S < t && (t = S), S > n && (n = S)) : S > i ? _(t, S) > _(t, n) && (n = S) : _(S, n) > _(t, n) && (t = S);
          } else
            d(S, k);
          a = x, i = S;
        }
        function b() {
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
        function M() {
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
            for (var x = 1, N = l[0], R, I = [N]; x < k; ++x)
              R = l[x], C(R[0], N) || C(R[1], N) ? (_(N[0], R[1]) > _(N[0], N[1]) && (N[1] = R[1]), _(R[0], N[1]) > _(N[0], N[1]) && (N[0] = R[0])) : I.push(N = R);
            for (var q = -1 / 0, D, k = I.length - 1, x = 0, N = I[k], R; x <= k; N = R, ++x)
              R = I[x], (D = _(N[1], R[0])) > q && (q = D, t = R[0], n = N[1]);
          }
          return l = f = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, r]];
        };
      })(), c.geo.centroid = function(t) {
        $n = xr = Je = tn = ze = qe = De = be = _n = yn = $e = 0, c.geo.stream(t, ce);
        var e = _n, n = yn, r = $e, i = e * e + n * n + r * r;
        return i < tr && (e = qe, n = De, r = be, xr < O && (e = Je, n = tn, r = ze), i = e * e + n * n + r * r, i < tr) ? [NaN, NaN] : [Math.atan2(n, e) * Nt, Pe(r / Math.sqrt(i)) * Nt];
      };
      var $n, xr, Je, tn, ze, qe, De, be, _n, yn, $e, ce = {
        sphere: at,
        point: Ai,
        lineStart: ca,
        lineEnd: fa,
        polygonStart: function() {
          ce.lineStart = Ws;
        },
        polygonEnd: function() {
          ce.lineStart = ca;
        }
      };
      function Ai(t, e) {
        t *= st;
        var n = Math.cos(e *= st);
        Fn(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function Fn(t, e, n) {
        ++$n, Je += (t - Je) / $n, tn += (e - tn) / $n, ze += (n - ze) / $n;
      }
      function ca() {
        var t, e, n;
        ce.point = function(i, o) {
          i *= st;
          var u = Math.cos(o *= st);
          t = u * Math.cos(i), e = u * Math.sin(i), n = Math.sin(o), ce.point = r, Fn(t, e, n);
        };
        function r(i, o) {
          i *= st;
          var u = Math.cos(o *= st), a = u * Math.cos(i), s = u * Math.sin(i), l = Math.sin(o), f = Math.atan2(Math.sqrt((f = e * l - n * s) * f + (f = n * a - t * l) * f + (f = t * s - e * a) * f), t * a + e * s + n * l);
          xr += f, qe += f * (t + (t = a)), De += f * (e + (e = s)), be += f * (n + (n = l)), Fn(t, e, n);
        }
      }
      function fa() {
        ce.point = Ai;
      }
      function Ws() {
        var t, e, n, r, i;
        ce.point = function(u, a) {
          t = u, e = a, ce.point = o, u *= st;
          var s = Math.cos(a *= st);
          n = s * Math.cos(u), r = s * Math.sin(u), i = Math.sin(a), Fn(n, r, i);
        }, ce.lineEnd = function() {
          o(t, e), ce.lineEnd = fa, ce.point = Ai;
        };
        function o(u, a) {
          u *= st;
          var s = Math.cos(a *= st), l = s * Math.cos(u), f = s * Math.sin(u), h = Math.sin(a), d = r * h - i * f, m = i * l - n * h, b = n * f - r * l, p = Math.sqrt(d * d + m * m + b * b), g = n * l + r * f + i * h, v = p && -$o(g) / p, M = Math.atan2(p, g);
          _n += v * d, yn += v * m, $e += v * b, xr += M, qe += M * (n + (n = l)), De += M * (r + (r = f)), be += M * (i + (i = h)), Fn(n, r, i);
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
          if (!((g = p.length - 1) <= 0)) {
            var g, v = p[0], M = p[g];
            if (Mr(v, M)) {
              i.lineStart();
              for (var _ = 0; _ < g; ++_) i.point((v = p[_])[0], v[1]);
              i.lineEnd();
              return;
            }
            var y = new kr(v, p, null, !0), C = new kr(v, null, y, !1);
            y.o = C, o.push(y), u.push(C), y = new kr(M, p, null, !1), C = new kr(M, null, y, !0), y.o = C, o.push(y), u.push(C);
          }
        }), u.sort(e), pa(o), pa(u), !!o.length) {
          for (var a = 0, s = n, l = u.length; a < l; ++a)
            u[a].e = s = !s;
          for (var f = o[0], h, d; ; ) {
            for (var m = f, b = !0; m.v; ) if ((m = m.n) === f) return;
            h = m.z, i.lineStart();
            do {
              if (m.v = m.o.v = !0, m.e) {
                if (b)
                  for (var a = 0, l = h.length; a < l; ++a) i.point((d = h[a])[0], d[1]);
                else
                  r(m.x, m.n.x, 1, i);
                m = m.n;
              } else {
                if (b) {
                  h = m.p.z;
                  for (var a = h.length - 1; a >= 0; --a) i.point((d = h[a])[0], d[1]);
                } else
                  r(m.x, m.p.x, -1, i);
                m = m.p;
              }
              m = m.o, h = m.z, b = !b;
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
              s.point = l, s.lineStart = h, s.lineEnd = d, m = c.merge(m);
              var S = el(a, v);
              m.length ? (g || (o.polygonStart(), g = !0), da(m, Qs, S, n, o)) : S && (g || (o.polygonStart(), g = !0), o.lineStart(), n(null, null, 1, o), o.lineEnd()), g && (o.polygonEnd(), g = !1), m = v = null;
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
          var m, b = ma(), p = e(b), g = !1, v, M;
          function _(S, k) {
            M.push([S, k]);
            var x = i(S, k);
            p.point(x[0], x[1]);
          }
          function y() {
            p.lineStart(), M = [];
          }
          function C() {
            _(M[0][0], M[0][1]), p.lineEnd();
            var S = p.clean(), k = b.buffer(), x, N = k.length;
            if (M.pop(), v.push(M), M = null, !!N) {
              if (S & 1) {
                x = k[0];
                var N = x.length - 1, R = -1, I;
                if (N > 0) {
                  for (g || (o.polygonStart(), g = !0), o.lineStart(); ++R < N; ) o.point((I = x[R])[0], I[1]);
                  o.lineEnd();
                }
                return;
              }
              N > 1 && S & 2 && k.push(k.pop().concat(k.shift())), m.push(k.filter(Zs));
            }
          }
          return s;
        };
      }
      function Zs(t) {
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
      function Qs(t, e) {
        return ((t = t.x)[0] < 0 ? t[1] - Lt - O : Lt - t[1]) - ((e = e.x)[0] < 0 ? e[1] - Lt - O : Lt - e[1]);
      }
      var va = ga(In, Ks, tl, [-lt, -lt / 2]);
      function Ks(t) {
        var e = NaN, n = NaN, r = NaN, i;
        return {
          lineStart: function() {
            t.lineStart(), i = 1;
          },
          point: function(o, u) {
            var a = o > 0 ? lt : -lt, s = B(o - e);
            B(s - lt) < O ? (t.point(e, n = (n + u) / 2 > 0 ? Lt : -Lt), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), t.point(o, n), i = 0) : r !== a && s >= lt && (B(e - r) < O && (e -= r * O), B(o - a) < O && (o -= a * O), n = Js(e, n, o, u), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), i = 0), t.point(e = o, n = u), r = a;
          },
          lineEnd: function() {
            t.lineEnd(), e = n = NaN;
          },
          clean: function() {
            return 2 - i;
          }
        };
      }
      function Js(t, e, n, r) {
        var i, o, u = Math.sin(t - n);
        return B(u) > O ? Math.atan((Math.sin(e) * (o = Math.cos(r)) * Math.sin(n) - Math.sin(r) * (i = Math.cos(e)) * Math.sin(t)) / (i * o * u)) : (e + r) / 2;
      }
      function tl(t, e, n, r) {
        var i;
        if (t == null)
          i = n * Lt, r.point(-lt, i), r.point(0, i), r.point(lt, i), r.point(lt, 0), r.point(lt, -i), r.point(0, -i), r.point(-lt, -i), r.point(-lt, 0), r.point(-lt, i);
        else if (B(t[0] - e[0]) > O) {
          var o = t[0] < e[0] ? lt : -lt;
          i = n * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
        } else
          r.point(e[0], e[1]);
      }
      function el(t, e) {
        var n = t[0], r = t[1], i = [Math.sin(n), -Math.cos(n), 0], o = 0, u = 0;
        Qe.reset();
        for (var a = 0, s = e.length; a < s; ++a) {
          var l = e[a], f = l.length;
          if (f)
            for (var h = l[0], d = h[0], m = h[1] / 2 + lt / 4, b = Math.sin(m), p = Math.cos(m), g = 1; ; ) {
              g === f && (g = 0), t = l[g];
              var v = t[0], M = t[1] / 2 + lt / 4, _ = Math.sin(M), y = Math.cos(M), C = v - d, S = C >= 0 ? 1 : -1, k = S * C, x = k > lt, N = b * _;
              if (Qe.add(Math.atan2(N * S * Math.sin(k), p * y + N * Math.cos(k))), o += x ? C + S * ne : C, x ^ d >= n ^ v >= n) {
                var R = vn(Ke(h), Ke(t));
                wr(R);
                var I = vn(i, R);
                wr(I);
                var q = (x ^ C >= 0 ? -1 : 1) * Pe(I[2]);
                (r > q || r === q && (R[0] || R[1])) && (u += x ^ C >= 0 ? 1 : -1);
              }
              if (!g++) break;
              d = v, b = _, p = y, h = t;
            }
        }
        return (o < -O || o < O && Qe < -O) ^ u & 1;
      }
      function nl(t) {
        var e = Math.cos(t), n = e > 0, r = B(e) > O, i = Pi(t, 6 * st);
        return ga(o, u, i, n ? [0, -t] : [-lt, t - lt]);
        function o(l, f) {
          return Math.cos(l) * Math.cos(f) > e;
        }
        function u(l) {
          var f, h, d, m, b;
          return {
            lineStart: function() {
              m = d = !1, b = 1;
            },
            point: function(p, g) {
              var v = [p, g], M, _ = o(p, g), y = n ? _ ? 0 : s(p, g) : _ ? s(p + (p < 0 ? lt : -lt), g) : 0;
              if (!f && (m = d = _) && l.lineStart(), _ !== d && (M = a(f, v), (Mr(f, M) || Mr(v, M)) && (v[0] += O, v[1] += O, _ = o(v[0], v[1]))), _ !== d)
                b = 0, _ ? (l.lineStart(), M = a(v, f), l.point(M[0], M[1])) : (M = a(f, v), l.point(M[0], M[1]), l.lineEnd()), f = M;
              else if (r && f && n ^ _) {
                var C;
                !(y & h) && (C = a(v, f, !0)) && (b = 0, n ? (l.lineStart(), l.point(C[0][0], C[0][1]), l.point(C[1][0], C[1][1]), l.lineEnd()) : (l.point(C[1][0], C[1][1]), l.lineEnd(), l.lineStart(), l.point(C[0][0], C[0][1])));
              }
              _ && (!f || !Mr(f, v)) && l.point(v[0], v[1]), f = v, d = _, h = y;
            },
            lineEnd: function() {
              d && l.lineEnd(), f = null;
            },
            clean: function() {
              return b | (m && d) << 1;
            }
          };
        }
        function a(l, f, h) {
          var d = Ke(l), m = Ke(f), b = [1, 0, 0], p = vn(d, m), g = _r(p, p), v = p[0], M = g - v * v;
          if (!M) return !h && l;
          var _ = e * g / M, y = -e * v / M, C = vn(b, p), S = yr(b, _), k = yr(p, y);
          Ei(S, k);
          var x = C, N = _r(S, x), R = _r(x, x), I = N * N - R * (_r(S, S) - 1);
          if (!(I < 0)) {
            var q = Math.sqrt(I), D = yr(x, (-N - q) / R);
            if (Ei(D, S), D = br(D), !h) return D;
            var A = l[0], T = f[0], P = l[1], z = f[1], L;
            T < A && (L = A, A = T, T = L);
            var G = T - A, nt = B(G - lt) < O, ct = nt || G < O;
            if (!nt && z < P && (L = P, P = z, z = L), ct ? nt ? P + z > 0 ^ D[1] < (B(D[0] - A) < O ? P : z) : P <= D[1] && D[1] <= z : G > lt ^ (A <= D[0] && D[0] <= T)) {
              var kt = yr(x, (-N + q) / R);
              return Ei(kt, S), [D, br(kt)];
            }
          }
        }
        function s(l, f) {
          var h = n ? t : lt - t, d = 0;
          return l < -h ? d |= 1 : l > h && (d |= 2), f < -h ? d |= 4 : f > h && (d |= 8), d;
        }
      }
      function _a(t, e, n, r) {
        return function(i) {
          var o = i.a, u = i.b, a = o.x, s = o.y, l = u.x, f = u.y, h = 0, d = 1, m = l - a, b = f - s, p;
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
                    x: a + h * m,
                    y: s + h * b
                  }), d < 1 && (i.b = {
                    x: a + d * m,
                    y: s + d * b
                  }), i;
                }
              }
            }
          }
        };
      }
      var Sr = 1e9;
      c.geo.clipExtent = function() {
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
          var s = a, l = ma(), f = _a(t, e, n, r), h, d, m, b = {
            point: M,
            lineStart: I,
            lineEnd: q,
            polygonStart: function() {
              a = l, h = [], d = [], R = !0;
            },
            polygonEnd: function() {
              a = s, h = c.merge(h);
              var A = p([t, r]), T = R && A, P = h.length;
              (T || P) && (a.polygonStart(), T && (a.lineStart(), g(null, null, 1, a), a.lineEnd()), P && da(h, o, A, g, a), a.polygonEnd()), h = d = m = null;
            }
          };
          function p(A) {
            for (var T = 0, P = d.length, z = A[1], L = 0; L < P; ++L)
              for (var G = 1, nt = d[L], ct = nt.length, kt = nt[0], Et; G < ct; ++G)
                Et = nt[G], kt[1] <= z ? Et[1] > z && li(kt, Et, A) > 0 && ++T : Et[1] <= z && li(kt, Et, A) < 0 && --T, kt = Et;
            return T !== 0;
          }
          function g(A, T, P, z) {
            var L = 0, G = 0;
            if (A == null || (L = i(A, P)) !== (G = i(T, P)) || u(A, T) < 0 ^ P > 0)
              do
                z.point(L === 0 || L === 3 ? t : n, L > 1 ? r : e);
              while ((L = (L + P + 4) % 4) !== G);
            else
              z.point(T[0], T[1]);
          }
          function v(A, T) {
            return t <= A && A <= n && e <= T && T <= r;
          }
          function M(A, T) {
            v(A, T) && a.point(A, T);
          }
          var _, y, C, S, k, x, N, R;
          function I() {
            b.point = D, d && d.push(m = []), N = !0, x = !1, S = k = NaN;
          }
          function q() {
            h && (D(_, y), C && x && l.rejoin(), h.push(l.buffer())), b.point = M, x && a.lineEnd();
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
              f(z) ? (x || (a.lineStart(), a.point(z.a.x, z.a.y)), a.point(z.b.x, z.b.y), P || a.lineEnd(), R = !1) : P && (a.lineStart(), a.point(A, T), R = !1);
            }
            S = A, k = T, x = P;
          }
          return b;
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
      (c.geo.conicEqualArea = function() {
        return zi(wa);
      }).raw = wa, c.geo.albers = function() {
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
            point: function(m, b) {
              f.point(m, b), h.point(m, b), d.point(m, b);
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
      var Ni, Ti, Fe = {
        point: at,
        lineStart: at,
        lineEnd: at,
        polygonStart: function() {
          Ti = 0, Fe.lineStart = rl;
        },
        polygonEnd: function() {
          Fe.lineStart = Fe.lineEnd = Fe.point = at, Ni += B(Ti / 2);
        }
      };
      function rl() {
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
      var Cr, Er, Ar, zr, il = {
        point: ol,
        lineStart: at,
        lineEnd: at,
        polygonStart: at,
        polygonEnd: at
      };
      function ol(t, e) {
        t < Cr && (Cr = t), t > Ar && (Ar = t), e < Er && (Er = e), e > zr && (zr = e);
      }
      function al() {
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
          fe.lineStart = ul;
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
      function ul() {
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
      function sl(t) {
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
        var e = 0.5, n = Math.cos(30 * st), r = 16;
        function i(s) {
          return (r ? u : o)(s);
        }
        function o(s) {
          return Ca(s, function(l, f) {
            l = t(l, f), s.point(l[0], l[1]);
          });
        }
        function u(s) {
          var l, f, h, d, m, b, p, g, v, M, _, y, C = {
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
            a(g, v, p, M, _, y, g = P[0], v = P[1], p = D, M = T[0], _ = T[1], y = T[2], r, s), s.point(g, v);
          }
          function N() {
            C.point = S, s.lineEnd();
          }
          function R() {
            k(), C.point = I, C.lineEnd = q;
          }
          function I(D, A) {
            x(l = D, A), f = g, h = v, d = M, m = _, b = y, C.point = x;
          }
          function q() {
            a(g, v, p, M, _, y, f, h, l, d, m, b, r, s), C.lineEnd = N, N();
          }
          return C;
        }
        function a(s, l, f, h, d, m, b, p, g, v, M, _, y, C) {
          var S = b - s, k = p - l, x = S * S + k * k;
          if (x > 4 * e && y--) {
            var N = h + v, R = d + M, I = m + _, q = Math.sqrt(N * N + R * R + I * I), D = Math.asin(I /= q), A = B(B(I) - 1) < O || B(f - g) < O ? (f + g) / 2 : Math.atan2(R, N), T = t(A, D), P = T[0], z = T[1], L = P - s, G = z - l, nt = k * L - S * G;
            (nt * nt / x > e || B((S * L + k * G) / x - 0.5) > 0.3 || h * v + d * M + m * _ < n) && (a(s, l, f, h, d, m, P, z, A, N /= q, R /= q, I, y, C), C.point(P, z), a(P, z, A, N, R, I, b, p, g, v, M, _, y, C));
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
          return Ni = 0, c.geo.stream(s, r(Fe)), Ni;
        }, u.centroid = function(s) {
          return Je = tn = ze = qe = De = be = _n = yn = $e = 0, c.geo.stream(s, r(fe)), $e ? [_n / $e, yn / $e] : be ? [qe / be, De / be] : ze ? [Je / ze, tn / ze] : [NaN, NaN];
        }, u.bounds = function(s) {
          return Ar = zr = -(Cr = Er = 1 / 0), c.geo.stream(s, r(il)), [[Cr, Er], [Ar, zr]];
        }, u.projection = function(s) {
          return arguments.length ? (r = (e = s) ? s.stream || ll(s) : Tt, a()) : e;
        }, u.context = function(s) {
          return arguments.length ? (i = (n = s) == null ? new al() : new sl(s), typeof t != "function" && i.pointRadius(t), a()) : n;
        }, u.pointRadius = function(s) {
          return arguments.length ? (t = typeof s == "function" ? s : (i.pointRadius(+s), +s), u) : t;
        };
        function a() {
          return o = null, u;
        }
        return u.projection(c.geo.albersUsa()).context(null);
      };
      function ll(t) {
        var e = ka(function(n, r) {
          return t([n * Nt, r * Nt]);
        });
        return function(n) {
          return Ea(e(n));
        };
      }
      c.geo.transform = function(t) {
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
      c.geo.projection = Ie, c.geo.projectionMutator = Ri;
      function Ie(t) {
        return Ri(function() {
          return t;
        })();
      }
      function Ri(t) {
        var e, n, r, i = ka(function(x, N) {
          return x = e(x, N), [x[0] * o + m, b - x[1] * o];
        }), o = 150, u = 480, a = 250, s = 0, l = 0, f = 0, h = 0, d = 0, m, b, p = va, g = Tt, v = null, M = null, _;
        function y(x) {
          return x = r(x[0] * st, x[1] * st), [x[0] * o + m, b - x[1] * o];
        }
        function C(x) {
          return x = r.invert((x[0] - m) / o, (b - x[1]) / o), x && [x[0] * Nt, x[1] * Nt];
        }
        y.stream = function(x) {
          return _ && (_.valid = !1), _ = Ea(p(n, i(g(x)))), _.valid = !0, _;
        }, y.clipAngle = function(x) {
          return arguments.length ? (p = x == null ? (v = x, va) : nl((v = +x) * st), k()) : v;
        }, y.clipExtent = function(x) {
          return arguments.length ? (M = x, g = x ? ya(x[0][0], x[0][1], x[1][0], x[1][1]) : Tt, k()) : M;
        }, y.scale = function(x) {
          return arguments.length ? (o = +x, S()) : o;
        }, y.translate = function(x) {
          return arguments.length ? (u = +x[0], a = +x[1], S()) : [u, a];
        }, y.center = function(x) {
          return arguments.length ? (s = x[0] % 360 * st, l = x[1] % 360 * st, S()) : [s * Nt, l * Nt];
        }, y.rotate = function(x) {
          return arguments.length ? (f = x[0] % 360 * st, h = x[1] % 360 * st, d = x.length > 2 ? x[2] % 360 * st : 0, S()) : [f * Nt, h * Nt, d * Nt];
        }, c.rebind(y, i, "precision");
        function S() {
          r = ha(n = Li(f, h, d), e);
          var x = e(s, l);
          return m = u - x[0] * o, b = a + x[1] * o, k();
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
          t.point(e * st, n * st);
        });
      }
      function On(t, e) {
        return [t, e];
      }
      (c.geo.equirectangular = function() {
        return Ie(On);
      }).raw = On.invert = On, c.geo.rotation = function(t) {
        t = Li(t[0] % 360 * st, t[1] * st, t.length > 2 ? t[2] * st : 0);
        function e(n) {
          return n = t(n[0] * st, n[1] * st), n[0] *= Nt, n[1] *= Nt, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * st, n[1] * st), n[0] *= Nt, n[1] *= Nt, n;
        }, e;
      };
      function Aa(t, e) {
        return [t > lt ? t - ne : t < -lt ? t + ne : t, e];
      }
      Aa.invert = On;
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
          var l = Math.cos(s), f = Math.cos(a) * l, h = Math.sin(a) * l, d = Math.sin(s), m = d * n + f * r;
          return [Math.atan2(h * i - m * o, f * n - d * r), Pe(m * i + h * o)];
        }
        return u.invert = function(a, s) {
          var l = Math.cos(s), f = Math.cos(a) * l, h = Math.sin(a) * l, d = Math.sin(s), m = d * i - h * o;
          return [Math.atan2(h * i + d * o, f * n + m * r), Pe(m * n - f * r)];
        }, u;
      }
      c.geo.circle = function() {
        var t = [0, 0], e, n = 6, r;
        function i() {
          var o = typeof t == "function" ? t.apply(this, arguments) : t, u = Li(-o[0] * st, -o[1] * st, 0).invert, a = [];
          return r(null, null, 1, {
            point: function(s, l) {
              a.push(s = u(s, l)), s[0] *= Nt, s[1] *= Nt;
            }
          }), {
            type: "Polygon",
            coordinates: [a]
          };
        }
        return i.origin = function(o) {
          return arguments.length ? (t = o, i) : t;
        }, i.angle = function(o) {
          return arguments.length ? (r = Pi((e = +o) * st, n * st), i) : e;
        }, i.precision = function(o) {
          return arguments.length ? (r = Pi(e * st, (n = +o) * st), i) : n;
        }, i.angle(90);
      };
      function Pi(t, e) {
        var n = Math.cos(t), r = Math.sin(t);
        return function(i, o, u, a) {
          var s = u * e;
          i != null ? (i = Ra(n, i), o = Ra(n, o), (u > 0 ? i < o : i > o) && (i += u * ne)) : (i = t + u * ne, o = t - 0.5 * s);
          for (var l, f = i; u > 0 ? f > o : f < o; f -= s)
            a.point((l = br([n, -r * Math.cos(f), -r * Math.sin(f)]))[0], l[1]);
        };
      }
      function Ra(t, e) {
        var n = Ke(e);
        n[0] -= t, wr(n);
        var r = $o(-n[1]);
        return ((-n[2] < 0 ? -r : r) + 2 * Math.PI - O) % (2 * Math.PI);
      }
      c.geo.distance = function(t, e) {
        var n = (e[0] - t[0]) * st, r = t[1] * st, i = e[1] * st, o = Math.sin(n), u = Math.cos(n), a = Math.sin(r), s = Math.cos(r), l = Math.sin(i), f = Math.cos(i), h;
        return Math.atan2(Math.sqrt((h = f * o) * h + (h = s * l - a * f * u) * h), a * l + s * f * u);
      }, c.geo.graticule = function() {
        var t, e, n, r, i, o, u, a, s = 10, l = s, f = 90, h = 360, d, m, b, p, g = 2.5;
        function v() {
          return {
            type: "MultiLineString",
            coordinates: M()
          };
        }
        function M() {
          return c.range(Math.ceil(r / f) * f, n, f).map(b).concat(c.range(Math.ceil(a / h) * h, u, h).map(p)).concat(c.range(Math.ceil(e / s) * s, t, s).filter(function(_) {
            return B(_ % f) > O;
          }).map(d)).concat(c.range(Math.ceil(o / l) * l, i, l).filter(function(_) {
            return B(_ % h) > O;
          }).map(m));
        }
        return v.lines = function() {
          return M().map(function(_) {
            return {
              type: "LineString",
              coordinates: _
            };
          });
        }, v.outline = function() {
          return {
            type: "Polygon",
            coordinates: [b(r).concat(p(u).slice(1), b(n).reverse().slice(1), p(a).reverse().slice(1))]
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
          return arguments.length ? (g = +_, d = La(o, i, 90), m = Pa(e, t, g), b = La(a, u, 90), p = Pa(r, n, g), v) : g;
        }, v.majorExtent([[-180, -90 + O], [180, 90 - O]]).minorExtent([[-180, -80 - O], [180, 80 + O]]);
      };
      function La(t, e, n) {
        var r = c.range(t, e - O, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [i, o];
          });
        };
      }
      function Pa(t, e, n) {
        var r = c.range(t, e - O, n).concat(e);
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
      c.geo.greatArc = function() {
        var t = qi, e, n = Di, r;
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
        return cl(t[0] * st, t[1] * st, e[0] * st, e[1] * st);
      };
      function cl(t, e, n, r) {
        var i = Math.cos(e), o = Math.sin(e), u = Math.cos(r), a = Math.sin(r), s = i * Math.cos(t), l = i * Math.sin(t), f = u * Math.cos(n), h = u * Math.sin(n), d = 2 * Math.asin(Math.sqrt(Io(r - e) + i * u * Io(n - t))), m = 1 / Math.sin(d), b = d ? function(p) {
          var g = Math.sin(p *= d) * m, v = Math.sin(d - p) * m, M = v * s + g * f, _ = v * l + g * h, y = v * o + g * a;
          return [Math.atan2(_, M) * Nt, Math.atan2(y, Math.sqrt(M * M + _ * _)) * Nt];
        } : function() {
          return [t * Nt, e * Nt];
        };
        return b.distance = d, b;
      }
      c.geo.length = function(t) {
        return $i = 0, c.geo.stream(t, wn), $i;
      };
      var $i, wn = {
        sphere: at,
        point: at,
        lineStart: fl,
        lineEnd: at,
        polygonStart: at,
        polygonEnd: at
      };
      function fl() {
        var t, e, n;
        wn.point = function(i, o) {
          t = i * st, e = Math.sin(o *= st), n = Math.cos(o), wn.point = r;
        }, wn.lineEnd = function() {
          wn.point = wn.lineEnd = at;
        };
        function r(i, o) {
          var u = Math.sin(o *= st), a = Math.cos(o), s = B((i *= st) - t), l = Math.cos(s);
          $i += Math.atan2(Math.sqrt((s = a * Math.sin(s)) * s + (s = n * u - e * a * l) * s), e * u + n * a * l), t = i, e = u, n = a;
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
        return Ie(qa);
      }).raw = qa;
      var Da = Bn(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, Tt);
      (c.geo.azimuthalEquidistant = function() {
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
          var l = o - s, f = Do(i) * Math.sqrt(a * a + l * l);
          return [Math.atan2(a, l) / i, 2 * Math.atan(Math.pow(o / f, 1 / i)) - Lt];
        }, u;
      }
      (c.geo.conicConformal = function() {
        return zi($a);
      }).raw = $a;
      function Fa(t, e) {
        var n = Math.cos(t), r = t === e ? Math.sin(t) : (n - Math.cos(e)) / (e - t), i = n / r + t;
        if (B(r) < O) return On;
        function o(u, a) {
          var s = i - a;
          return [s * Math.sin(r * u), i - s * Math.cos(r * u)];
        }
        return o.invert = function(u, a) {
          var s = i - a;
          return [Math.atan2(u, s) / r, i - Do(r) * Math.sqrt(u * u + s * s)];
        }, o;
      }
      (c.geo.conicEquidistant = function() {
        return zi(Fa);
      }).raw = Fa;
      var Ia = Bn(function(t) {
        return 1 / t;
      }, Math.atan);
      (c.geo.gnomonic = function() {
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
      (c.geo.mercator = function() {
        return Oa(Nr);
      }).raw = Nr;
      var Ba = Bn(function() {
        return 1;
      }, Math.asin);
      (c.geo.orthographic = function() {
        return Ie(Ba);
      }).raw = Ba;
      var Ua = Bn(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (c.geo.stereographic = function() {
        return Ie(Ua);
      }).raw = Ua;
      function Fi(t, e) {
        return [Math.log(Math.tan(lt / 4 + e / 2)), -t];
      }
      Fi.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - Lt];
      }, (c.geo.transverseMercator = function() {
        var t = Oa(Fi), e = t.center, n = t.rotate;
        return t.center = function(r) {
          return r ? e([-r[1], r[0]]) : (r = e(), [r[1], -r[0]]);
        }, t.rotate = function(r) {
          return r ? n([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = n(), [r[0], r[1], r[2] - 90]);
        }, n([0, 0, 90]);
      }).raw = Fi, c.geom = {};
      function bn(t) {
        return t[0];
      }
      function Un(t) {
        return t[1];
      }
      c.geom.hull = function(t) {
        var e = bn, n = Un;
        if (arguments.length) return r(t);
        function r(i) {
          if (i.length < 3) return [];
          var o = Ct(e), u = Ct(n), a, s = i.length, l = [], f = [];
          for (a = 0; a < s; a++)
            l.push([+o.call(this, i[a], a), +u.call(this, i[a], a), a]);
          for (l.sort(hl), a = 0; a < s; a++) f.push([l[a][0], -l[a][1]]);
          var h = ja(l), d = ja(f), m = d[0] === h[0], b = d[d.length - 1] === h[h.length - 1], p = [];
          for (a = h.length - 1; a >= 0; --a) p.push(i[l[h[a]][2]]);
          for (a = +m; a < d.length - b; ++a) p.push(i[l[d[a]][2]]);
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
      function hl(t, e) {
        return t[0] - e[0] || t[1] - e[1];
      }
      c.geom.polygon = function(t) {
        return pn(t, Tr), t;
      };
      var Tr = c.geom.polygon.prototype = [];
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
        for (var e, n = Ha(t), r = -1, i = this.length - Ha(this), o, u, a = this[i - 1], s, l, f; ++r < i; ) {
          for (e = t.slice(), t.length = 0, s = this[r], l = e[(u = e.length - n) - 1], o = -1; ++o < u; )
            f = e[o], Ii(f, a, s) ? (Ii(l, a, s) || t.push(Oi(l, f, a, s)), t.push(f)) : Ii(l, a, s) && t.push(Oi(l, f, a, s)), l = f;
          n && t.push(t[0]), a = s;
        }
        return t;
      };
      function Ii(t, e, n) {
        return (n[0] - e[0]) * (t[1] - e[1]) < (n[1] - e[1]) * (t[0] - e[0]);
      }
      function Oi(t, e, n, r) {
        var i = t[0], o = n[0], u = e[0] - i, a = r[0] - o, s = t[1], l = n[1], f = e[1] - s, h = r[1] - l, d = (a * (s - l) - h * (i - o)) / (h * u - a * f);
        return [i + d * u, s + d * f];
      }
      function Ha(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var Mn, nn, xn, Ga = [], Bi, jn, Ya = [];
      function dl() {
        Pr(this), this.edge = this.site = this.circle = null;
      }
      function Va(t) {
        var e = Ga.pop() || new dl();
        return e.site = t, e;
      }
      function Ui(t) {
        Sn(t), xn.remove(t), Ga.push(t), Pr(t);
      }
      function pl(t) {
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
        var f = a.length, h;
        for (h = 1; h < f; ++h)
          l = a[h], s = a[h - 1], Rr(l.edge, s.site, l.site, i);
        s = a[0], l = a[f - 1], l.edge = Hn(s.site, l.site, null, i), kn(s), kn(l);
      }
      function gl(t) {
        for (var e = t.x, n = t.y, r, i, o, u, a = xn._; a; )
          if (o = Xa(a, n) - e, o > O) a = a.L;
          else if (u = e - ml(a, n), u > O) {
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
            Sn(r), i = Va(r.site), xn.insert(s, i), s.edge = i.edge = Hn(r.site, s.site), kn(r), kn(i);
            return;
          }
          if (!i) {
            s.edge = Hn(r.site, s.site);
            return;
          }
          Sn(r), Sn(i);
          var l = r.site, f = l.x, h = l.y, d = t.x - f, m = t.y - h, b = i.site, p = b.x - f, g = b.y - h, v = 2 * (d * g - m * p), M = d * d + m * m, _ = p * p + g * g, y = {
            x: (g * M - m * _) / v + f,
            y: (d * _ - p * M) / v + h
          };
          Rr(i.edge, l, b, y), s.edge = Hn(l, t, null, y), i.edge = Hn(t, b, null, y), kn(r), kn(i);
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
        var f = a - r, h = 1 / o - 1 / l, d = f / l;
        return h ? (-d + Math.sqrt(d * d - 2 * h * (f * f / (-2 * l) - s + l / 2 + i - o / 2))) / h + r : (r + a) / 2;
      }
      function ml(t, e) {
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
      function vl(t) {
        for (var e = t[0][0], n = t[1][0], r = t[0][1], i = t[1][1], o, u, a, s, l = nn, f = l.length, h, d, m, b, p, g; f--; )
          if (h = l[f], !(!h || !h.prepare()))
            for (m = h.edges, b = m.length, d = 0; d < b; )
              g = m[d].end(), a = g.x, s = g.y, p = m[++d % b].start(), o = p.x, u = p.y, (B(a - o) > O || B(s - u) > O) && (m.splice(d, 0, new Lr(bl(h.site, g, B(a - e) < O && i - s > O ? {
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
              } : null), h.site, null)), ++b);
      }
      function Za(t, e) {
        return e.angle - t.angle;
      }
      function _l() {
        Pr(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function kn(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var r = e.site, i = t.site, o = n.site;
          if (r !== o) {
            var u = i.x, a = i.y, s = r.x - u, l = r.y - a, f = o.x - u, g = o.y - a, h = 2 * (s * g - l * f);
            if (!(h >= -tr)) {
              var d = s * s + l * l, m = f * f + g * g, b = (g * d - l * m) / h, p = (s * m - f * d) / h, g = p + a, v = Ya.pop() || new _l();
              v.arc = t, v.site = i, v.x = b + u, v.y = g + Math.sqrt(b * b + p * p), v.cy = g, t.circle = v;
              for (var M = null, _ = jn._; _; )
                if (v.y < _.y || v.y === _.y && v.x <= _.x)
                  if (_.L) _ = _.L;
                  else {
                    M = _.P;
                    break;
                  }
                else if (_.R) _ = _.R;
                else {
                  M = _;
                  break;
                }
              jn.insert(M, v), M || (Bi = v);
            }
          }
        }
      }
      function Sn(t) {
        var e = t.circle;
        e && (e.P || (Bi = e.N), jn.remove(e), Ya.push(e), Pr(e), t.circle = null);
      }
      function yl(t) {
        for (var e = Mn, n = _a(t[0][0], t[0][1], t[1][0], t[1][1]), r = e.length, i; r--; )
          i = e[r], (!wl(i, t) || !n(i) || B(i.a.x - i.b.x) < O && B(i.a.y - i.b.y) < O) && (i.a = i.b = null, e.splice(r, 1));
      }
      function wl(t, e) {
        var n = t.b;
        if (n) return !0;
        var r = t.a, i = e[0][0], o = e[1][0], u = e[0][1], a = e[1][1], s = t.l, l = t.r, f = s.x, h = s.y, d = l.x, m = l.y, b = (f + d) / 2, p = (h + m) / 2, g, v;
        if (m === h) {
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
        } else if (g = (f - d) / (m - h), v = p - g * b, g < -1 || g > 1)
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
      function Qa(t, e) {
        this.l = t, this.r = e, this.a = this.b = null;
      }
      function Hn(t, e, n, r) {
        var i = new Qa(t, e);
        return Mn.push(i), n && Rr(i, t, e, n), r && Rr(i, e, t, r), nn[t.i].edges.push(new Lr(i, t, e)), nn[e.i].edges.push(new Lr(i, e, t)), i;
      }
      function bl(t, e, n) {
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
      function Hi(t, e) {
        var n = t.sort(Ml).pop(), r, i, o;
        for (Mn = [], nn = new Array(t.length), xn = new ji(), jn = new ji(); ; )
          if (o = Bi, n && (!o || n.y < o.y || n.y === o.y && n.x < o.x))
            (n.x !== r || n.y !== i) && (nn[n.i] = new Wa(n), gl(n), r = n.x, i = n.y), n = t.pop();
          else if (o)
            pl(o.arc);
          else
            break;
        e && (yl(e), vl(e));
        var u = {
          cells: nn,
          edges: Mn
        };
        return xn = jn = Mn = nn = null, u;
      }
      function Ml(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      c.geom.voronoi = function(t) {
        var e = bn, n = Un, r = e, i = n, o = qr;
        if (t) return u(t);
        function u(s) {
          var l = new Array(s.length), f = o[0][0], h = o[0][1], d = o[1][0], m = o[1][1];
          return Hi(a(s), o).cells.forEach(function(b, p) {
            var g = b.edges, v = b.site, M = l[p] = g.length ? g.map(function(_) {
              var y = _.start();
              return [y.x, y.y];
            }) : v.x >= f && v.x <= d && v.y >= h && v.y <= m ? [[f, m], [d, m], [d, h], [f, h]] : [];
            M.point = s[p];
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
          return Hi(a(s)).cells.forEach(function(f, h) {
            for (var d = f.site, m = f.edges.sort(Za), b = -1, p = m.length, g, v = m[p - 1].edge, M = v.l === d ? v.r : v.l; ++b < p; )
              g = M, v = m[b].edge, M = v.l === d ? v.r : v.l, h < g.i && h < M.i && xl(d, g, M) < 0 && l.push([s[h], s[g.i], s[M.i]]);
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
      function xl(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      c.geom.delaunay = function(t) {
        return c.geom.voronoi().triangles(t);
      }, c.geom.quadtree = function(t, e, n, r, i) {
        var o = bn, u = Un, a;
        if (a = arguments.length)
          return o = kl, u = Sl, a === 3 && (i = n, r = e, n = e = 0), s(t);
        function s(l) {
          var f, h = Ct(o), d = Ct(u), m, b, p, g, v, M, _, y;
          if (e != null)
            v = e, M = n, _ = r, y = i;
          else if (_ = y = -(v = M = 1 / 0), m = [], b = [], g = l.length, a) for (p = 0; p < g; ++p)
            f = l[p], f.x < v && (v = f.x), f.y < M && (M = f.y), f.x > _ && (_ = f.x), f.y > y && (y = f.y), m.push(f.x), b.push(f.y);
          else for (p = 0; p < g; ++p) {
            var C = +h(f = l[p], p), S = +d(f, p);
            C < v && (v = C), S < M && (M = S), C > _ && (_ = C), S > y && (y = S), m.push(C), b.push(S);
          }
          var k = _ - v, x = y - M;
          k > x ? y = M + k : _ = v + x;
          function N(q, D, A, T, P, z, L, G) {
            if (!(isNaN(A) || isNaN(T)))
              if (q.leaf) {
                var nt = q.x, ct = q.y;
                if (nt != null)
                  if (B(nt - A) + B(ct - T) < 0.01)
                    R(q, D, A, T, P, z, L, G);
                  else {
                    var kt = q.point;
                    q.x = q.y = q.point = null, R(q, kt, nt, ct, P, z, L, G), R(q, D, A, T, P, z, L, G);
                  }
                else
                  q.x = A, q.y = T, q.point = D;
              } else
                R(q, D, A, T, P, z, L, G);
          }
          function R(q, D, A, T, P, z, L, G) {
            var nt = (P + L) * 0.5, ct = (z + G) * 0.5, kt = A >= nt, Et = T >= ct, Ht = Et << 1 | kt;
            q.leaf = !1, q = q.nodes[Ht] || (q.nodes[Ht] = Ja()), kt ? P = nt : L = nt, Et ? z = ct : G = ct, N(q, D, A, T, P, z, L, G);
          }
          var I = Ja();
          if (I.add = function(q) {
            N(I, q, +h(q, ++p), +d(q, p), v, M, _, y);
          }, I.visit = function(q) {
            Vn(q, I, v, M, _, y);
          }, I.find = function(q) {
            return Cl(I, q[0], q[1], v, M, _, y);
          }, p = -1, e == null) {
            for (; ++p < g; )
              N(I, l[p], m[p], b[p], v, M, _, y);
            --p;
          } else l.forEach(I.add);
          return m = b = l = f = null, I;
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
      function kl(t) {
        return t.x;
      }
      function Sl(t) {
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
      function Vn(t, e, n, r, i, o) {
        if (!t(e, n, r, i, o)) {
          var u = (n + i) * 0.5, a = (r + o) * 0.5, s = e.nodes;
          s[0] && Vn(t, s[0], n, r, u, a), s[1] && Vn(t, s[1], u, r, i, a), s[2] && Vn(t, s[2], n, a, u, o), s[3] && Vn(t, s[3], u, a, i, o);
        }
      }
      function Cl(t, e, n, r, i, o, u) {
        var a = 1 / 0, s;
        return (function l(f, h, d, m, b) {
          if (!(h > o || d > u || m < r || b < i)) {
            if (p = f.point) {
              var p, g = e - f.x, v = n - f.y, M = g * g + v * v;
              if (M < a) {
                var _ = Math.sqrt(a = M);
                r = e - _, i = n - _, o = e + _, u = n + _, s = p;
              }
            }
            for (var y = f.nodes, C = (h + m) * 0.5, S = (d + b) * 0.5, k = e >= C, x = n >= S, N = x << 1 | k, R = N + 4; N < R; ++N)
              if (f = y[N & 3]) switch (N & 3) {
                case 0:
                  l(f, h, d, C, S);
                  break;
                case 1:
                  l(f, C, d, m, S);
                  break;
                case 2:
                  l(f, h, S, C, b);
                  break;
                case 3:
                  l(f, C, S, m, b);
                  break;
              }
          }
        })(t, r, i, o, u), s;
      }
      c.interpolateRgb = Gi;
      function Gi(t, e) {
        t = c.rgb(t), e = c.rgb(e);
        var n = t.r, r = t.g, i = t.b, o = e.r - n, u = e.g - r, a = e.b - i;
        return function(s) {
          return "#" + mn(Math.round(n + o * s)) + mn(Math.round(r + u * s)) + mn(Math.round(i + a * s));
        };
      }
      c.interpolateObject = tu;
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
      c.interpolateNumber = Ne;
      function Ne(t, e) {
        return t = +t, e = +e, function(n) {
          return t * (1 - n) + e * n;
        };
      }
      c.interpolateString = eu;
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
          for (var f = 0, h; f < e; ++f) a[(h = s[f]).i] = h.x(l);
          return a.join("");
        });
      }
      var Yi = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Vi = new RegExp(Yi.source, "g");
      c.interpolate = rn;
      function rn(t, e) {
        for (var n = c.interpolators.length, r; --n >= 0 && !(r = c.interpolators[n](t, e)); ) ;
        return r;
      }
      c.interpolators = [function(t, e) {
        var n = typeof e;
        return (n === "string" ? or.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? Gi : eu : e instanceof We ? Gi : Array.isArray(e) ? Dr : n === "object" && isNaN(e) ? tu : Ne)(t, e);
      }], c.interpolateArray = Dr;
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
      }, El = c.map({
        linear: nu,
        poly: Ll,
        quad: function() {
          return Nl;
        },
        cubic: function() {
          return Tl;
        },
        sin: function() {
          return Pl;
        },
        exp: function() {
          return ql;
        },
        circle: function() {
          return Dl;
        },
        elastic: $l,
        back: Fl,
        bounce: function() {
          return Il;
        }
      }), Al = c.map({
        in: Tt,
        out: ru,
        "in-out": iu,
        "out-in": function(t) {
          return iu(ru(t));
        }
      });
      c.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, r = e >= 0 ? t.slice(e + 1) : "in";
        return n = El.get(n) || nu, r = Al.get(r) || Tt, zl(r(n.apply(null, E.call(arguments, 1))));
      };
      function zl(t) {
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
      function Nl(t) {
        return t * t;
      }
      function Tl(t) {
        return t * t * t;
      }
      function Rl(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var e = t * t, n = e * t;
        return 4 * (t < 0.5 ? n : 3 * (t - e) + n - 0.75);
      }
      function Ll(t) {
        return function(e) {
          return Math.pow(e, t);
        };
      }
      function Pl(t) {
        return 1 - Math.cos(t * Lt);
      }
      function ql(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function Dl(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function $l(t, e) {
        var n;
        return arguments.length < 2 && (e = 0.45), arguments.length ? n = e / ne * Math.asin(1 / t) : (t = 1, n = e / 4), function(r) {
          return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - n) * ne / e);
        };
      }
      function Fl(t) {
        return t || (t = 1.70158), function(e) {
          return e * e * ((t + 1) * e - t);
        };
      }
      function Il(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      c.interpolateHcl = Ol;
      function Ol(t, e) {
        t = c.hcl(t), e = c.hcl(e);
        var n = t.h, r = t.c, i = t.l, o = e.h - n, u = e.c - r, a = e.l - i;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.c : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return gi(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      c.interpolateHsl = Bl;
      function Bl(t, e) {
        t = c.hsl(t), e = c.hsl(e);
        var n = t.h, r = t.s, i = t.l, o = e.h - n, u = e.s - r, a = e.l - i;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.s : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return di(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      c.interpolateLab = Ul;
      function Ul(t, e) {
        t = c.lab(t), e = c.lab(e);
        var n = t.l, r = t.a, i = t.b, o = e.l - n, u = e.a - r, a = e.b - i;
        return function(s) {
          return Go(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      c.interpolateRound = ou;
      function ou(t, e) {
        return e -= t, function(n) {
          return Math.round(t + e * n);
        };
      }
      c.transform = function(t) {
        var e = H.createElementNS(c.ns.prefix.svg, "g");
        return (c.transform = function(n) {
          if (n != null) {
            e.setAttribute("transform", n);
            var r = e.transform.baseVal.consolidate();
          }
          return new au(r ? r.matrix : Hl);
        })(t);
      };
      function au(t) {
        var e = [t.a, t.b], n = [t.c, t.d], r = su(e), i = uu(e, n), o = su(jl(n, e, -i)) || 0;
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
      function jl(t, e, n) {
        return t[0] += n * e[0], t[1] += n * e[1], t;
      }
      var Hl = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      c.interpolateTransform = lu;
      function Cn(t) {
        return t.length ? t.pop() + "," : "";
      }
      function Gl(t, e, n, r) {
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
      function Yl(t, e, n, r) {
        t !== e ? (t - e > 180 ? e += 360 : e - t > 180 && (t += 360), r.push({
          i: n.push(Cn(n) + "rotate(", null, ")") - 2,
          x: Ne(t, e)
        })) : e && n.push(Cn(n) + "rotate(" + e + ")");
      }
      function Vl(t, e, n, r) {
        t !== e ? r.push({
          i: n.push(Cn(n) + "skewX(", null, ")") - 2,
          x: Ne(t, e)
        }) : e && n.push(Cn(n) + "skewX(" + e + ")");
      }
      function Xl(t, e, n, r) {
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
        return t = c.transform(t), e = c.transform(e), Gl(t.translate, e.translate, n, r), Yl(t.rotate, e.rotate, n, r), Vl(t.skew, e.skew, n, r), Xl(t.scale, e.scale, n, r), t = e = null, function(i) {
          for (var o = -1, u = r.length, a; ++o < u; ) n[(a = r[o]).i] = a.x(i);
          return n.join("");
        };
      }
      function Wl(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return (n - t) / e;
        };
      }
      function Zl(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return Math.max(0, Math.min(1, (n - t) / e));
        };
      }
      c.layout = {}, c.layout.bundle = function() {
        return function(t) {
          for (var e = [], n = -1, r = t.length; ++n < r; ) e.push(Ql(t[n]));
          return e;
        };
      };
      function Ql(t) {
        for (var e = t.source, n = t.target, r = Kl(e, n), i = [e]; e !== r; )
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
      function Kl(t, e) {
        if (t === e) return t;
        for (var n = cu(t), r = cu(e), i = n.pop(), o = r.pop(), u = null; i === o; )
          u = i, i = n.pop(), o = r.pop();
        return u;
      }
      c.layout.chord = function() {
        var t = {}, e, n, r, i, o = 0, u, a, s;
        function l() {
          var h = {}, d = [], m = c.range(i), b = [], p, g, v, M, _;
          for (e = [], n = [], p = 0, M = -1; ++M < i; ) {
            for (g = 0, _ = -1; ++_ < i; )
              g += r[M][_];
            d.push(g), b.push(c.range(i)), p += g;
          }
          for (u && m.sort(function(I, q) {
            return u(d[I], d[q]);
          }), a && b.forEach(function(I, q) {
            I.sort(function(D, A) {
              return a(r[q][D], r[q][A]);
            });
          }), p = (ne - o * i) / p, g = 0, M = -1; ++M < i; ) {
            for (v = g, _ = -1; ++_ < i; ) {
              var y = m[M], C = b[y][_], S = r[y][C], k = g, x = g += S * p;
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
          for (M = -1; ++M < i; )
            for (_ = M - 1; ++_ < i; ) {
              var N = h[M + "-" + _], R = h[_ + "-" + M];
              (N.value || R.value) && e.push(N.value < R.value ? {
                source: R,
                target: N
              } : {
                source: N,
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
        var t = {}, e = c.dispatch("start", "tick", "end"), n, r = [1, 1], i, o, u = 0.9, a = rc, s = ic, l = -30, f = oc, h = 0.1, d = 0.64, m = [], b = [], p, g, v;
        function M(y) {
          return function(C, S, k, x) {
            if (C.point !== y) {
              var N = C.cx - y.x, R = C.cy - y.y, I = x - S, q = N * N + R * R;
              if (I * I / d < q) {
                if (q < f) {
                  var D = C.charge / q;
                  y.px -= N * D, y.py -= R * D;
                }
                return !0;
              }
              if (C.point && q && q < f) {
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
          var y = m.length, C = b.length, S, k, x, N, R, I, q, D, A;
          for (k = 0; k < C; ++k)
            x = b[k], N = x.source, R = x.target, D = R.x - N.x, A = R.y - N.y, (I = D * D + A * A) && (I = o * g[k] * ((I = Math.sqrt(I)) - p[k]) / I, D *= I, A *= I, R.x -= D * (q = N.weight + R.weight ? N.weight / (N.weight + R.weight) : 0.5), R.y -= A * q, N.x += D * (q = 1 - q), N.y += A * q);
          if ((q = o * h) && (D = r[0] / 2, A = r[1] / 2, k = -1, q))
            for (; ++k < y; )
              x = m[k], x.x += (D - x.x) * q, x.y += (A - x.y) * q;
          if (l)
            for (fu(S = c.geom.quadtree(m), o, v), k = -1; ++k < y; )
              (x = m[k]).fixed || S.visit(M(x));
          for (k = -1; ++k < y; )
            x = m[k], x.fixed ? (x.x = x.px, x.y = x.py) : (x.x -= (x.px - (x.px = x.x)) * u, x.y -= (x.py - (x.py = x.y)) * u);
          e.tick({
            type: "tick",
            alpha: o
          });
        }, t.nodes = function(y) {
          return arguments.length ? (m = y, t) : m;
        }, t.links = function(y) {
          return arguments.length ? (b = y, t) : b;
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
          }), n = fr(t.tick)), t) : o;
        }, t.start = function() {
          var y, C = m.length, S = b.length, k = r[0], x = r[1], N, R;
          for (y = 0; y < C; ++y)
            (R = m[y]).index = y, R.weight = 0;
          for (y = 0; y < S; ++y)
            R = b[y], typeof R.source == "number" && (R.source = m[R.source]), typeof R.target == "number" && (R.target = m[R.target]), ++R.source.weight, ++R.target.weight;
          for (y = 0; y < C; ++y)
            R = m[y], isNaN(R.x) && (R.x = I("x", k)), isNaN(R.y) && (R.y = I("y", x)), isNaN(R.px) && (R.px = R.x), isNaN(R.py) && (R.py = R.y);
          if (p = [], typeof a == "function") for (y = 0; y < S; ++y) p[y] = +a.call(this, b[y], y);
          else for (y = 0; y < S; ++y) p[y] = a;
          if (g = [], typeof s == "function") for (y = 0; y < S; ++y) g[y] = +s.call(this, b[y], y);
          else for (y = 0; y < S; ++y) g[y] = s;
          if (v = [], typeof l == "function") for (y = 0; y < C; ++y) v[y] = +l.call(this, m[y], y);
          else for (y = 0; y < C; ++y) v[y] = l;
          function I(q, D) {
            if (!N) {
              for (N = new Array(C), P = 0; P < C; ++P)
                N[P] = [];
              for (P = 0; P < S; ++P) {
                var A = b[P];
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
          if (i || (i = c.behavior.drag().origin(Tt).on("dragstart.force", Jl).on("drag.force", _).on("dragend.force", tc)), !arguments.length) return i;
          this.on("mouseover.force", ec).on("mouseout.force", nc).call(i);
        };
        function _(y) {
          y.px = c.event.x, y.py = c.event.y, t.resume();
        }
        return c.rebind(t, e, "on");
      };
      function Jl(t) {
        t.fixed |= 2;
      }
      function tc(t) {
        t.fixed &= -7;
      }
      function ec(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function nc(t) {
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
      var rc = 20, ic = 1, oc = 1 / 0;
      c.layout.hierarchy = function() {
        var t = sc, e = ac, n = uc;
        function r(i) {
          var o = [i], u = [], a;
          for (i.depth = 0; (a = o.pop()) != null; )
            if (u.push(a), (l = e.call(r, a, a.depth)) && (s = l.length)) {
              for (var s, l, f; --s >= 0; )
                o.push(f = l[s]), f.parent = a, f.depth = a.depth + 1;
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
          return n && (Wn(i, function(o) {
            o.children && (o.value = 0);
          }), Me(i, function(o) {
            var u;
            o.children || (o.value = +n.call(r, o, o.depth) || 0), (u = o.parent) && (u.value += o.value);
          })), i;
        }, r;
      };
      function Xn(t, e) {
        return c.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = lc, t;
      }
      function Wn(t, e) {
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
      function ac(t) {
        return t.children;
      }
      function uc(t) {
        return t.value;
      }
      function sc(t, e) {
        return e.value - t.value;
      }
      function lc(t) {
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
        var t = Number, e = hu, n = 0, r = ne, i = 0;
        function o(u) {
          var a = u.length, s = u.map(function(M, _) {
            return +t.call(o, M, _);
          }), l = +(typeof n == "function" ? n.apply(this, arguments) : n), f = (typeof r == "function" ? r.apply(this, arguments) : r) - l, h = Math.min(Math.abs(f) / a, +(typeof i == "function" ? i.apply(this, arguments) : i)), d = h * (f < 0 ? -1 : 1), m = c.sum(s), b = m ? (f - a * d) / m : 0, p = c.range(a), g = [], v;
          return e != null && p.sort(e === hu ? function(M, _) {
            return s[_] - s[M];
          } : function(M, _) {
            return e(u[M], u[_]);
          }), p.forEach(function(M) {
            g[M] = {
              data: u[M],
              value: v = s[M],
              startAngle: l,
              endAngle: l += v * b + d,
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
      c.layout.stack = function() {
        var t = Tt, e = Xi, n = Wi, r = hc, i = cc, o = fc;
        function u(a, s) {
          if (!(b = a.length)) return a;
          var l = a.map(function(M, _) {
            return t.call(u, M, _);
          }), f = l.map(function(M) {
            return M.map(function(_, y) {
              return [i.call(u, _, y), o.call(u, _, y)];
            });
          }), h = e.call(u, f, s);
          l = c.permute(l, h), f = c.permute(f, h);
          var d = n.call(u, f, s), m = l[0].length, b, p, g, v;
          for (g = 0; g < m; ++g)
            for (r.call(u, l[0][g], v = d[g], f[0][g][1]), p = 1; p < b; ++p)
              r.call(u, l[p][g], v += f[p - 1][g][1], f[p][g][1]);
          return a;
        }
        return u.values = function(a) {
          return arguments.length ? (t = a, u) : t;
        }, u.order = function(a) {
          return arguments.length ? (e = typeof a == "function" ? a : dc.get(a) || Xi, u) : e;
        }, u.offset = function(a) {
          return arguments.length ? (n = typeof a == "function" ? a : pc.get(a) || Wi, u) : n;
        }, u.x = function(a) {
          return arguments.length ? (i = a, u) : i;
        }, u.y = function(a) {
          return arguments.length ? (o = a, u) : o;
        }, u.out = function(a) {
          return arguments.length ? (r = a, u) : r;
        }, u;
      };
      function cc(t) {
        return t.x;
      }
      function fc(t) {
        return t.y;
      }
      function hc(t, e, n) {
        t.y0 = e, t.y = n;
      }
      var dc = c.map({
        "inside-out": function(t) {
          var e = t.length, n, r, i = t.map(gc), o = t.map(mc), u = c.range(e).sort(function(h, d) {
            return i[h] - i[d];
          }), a = 0, s = 0, l = [], f = [];
          for (n = 0; n < e; ++n)
            r = u[n], a < s ? (a += o[r], l.push(r)) : (s += o[r], f.push(r));
          return f.reverse().concat(l);
        },
        reverse: function(t) {
          return c.range(t.length).reverse();
        },
        default: Xi
      }), pc = c.map({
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
        zero: Wi
      });
      function Xi(t) {
        return c.range(t.length);
      }
      function Wi(t) {
        for (var e = -1, n = t[0].length, r = []; ++e < n; ) r[e] = 0;
        return r;
      }
      function gc(t) {
        for (var e = 1, n = 0, r = t[0][1], i, o = t.length; e < o; ++e)
          (i = t[e][1]) > r && (n = e, r = i);
        return n;
      }
      function mc(t) {
        return t.reduce(vc, 0);
      }
      function vc(t, e) {
        return t + e[1];
      }
      c.layout.histogram = function() {
        var t = !0, e = Number, n = yc, r = _c;
        function i(o, d) {
          for (var a = [], s = o.map(e, this), l = n.call(this, s, d), f = r.call(this, l, s, d), h, d = -1, m = s.length, b = f.length - 1, p = t ? 1 : 1 / m, g; ++d < b; )
            h = a[d] = [], h.dx = f[d + 1] - (h.x = f[d]), h.y = 0;
          if (b > 0)
            for (d = -1; ++d < m; )
              g = s[d], g >= l[0] && g <= l[1] && (h = a[c.bisect(f, g, 1, b) - 1], h.y += p, h.push(o[d]));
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
      function _c(t, e) {
        return du(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function du(t, e) {
        for (var n = -1, r = +t[0], i = (t[1] - r) / e, o = []; ++n <= e; ) o[n] = i * n + r;
        return o;
      }
      function yc(t) {
        return [c.min(t), c.max(t)];
      }
      c.layout.pack = function() {
        var t = c.layout.hierarchy().sort(wc), e = 0, n = [1, 1], r;
        function i(o, u) {
          var a = t.call(this, o, u), s = a[0], l = n[0], f = n[1], h = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
            return r;
          };
          if (s.x = s.y = 0, Me(s, function(m) {
            m.r = +h(m.value);
          }), Me(s, mu), e) {
            var d = e * (r ? 1 : Math.max(2 * s.r / l, 2 * s.r / f)) / 2;
            Me(s, function(m) {
              m.r += d;
            }), Me(s, mu), Me(s, function(m) {
              m.r -= d;
            });
          }
          return vu(s, l / 2, f / 2, r ? 1 : 1 / Math.max(2 * s.r / l, 2 * s.r / f)), a;
        }
        return i.size = function(o) {
          return arguments.length ? (n = o, i) : n;
        }, i.radius = function(o) {
          return arguments.length ? (r = o == null || typeof o == "function" ? o : +o, i) : r;
        }, i.padding = function(o) {
          return arguments.length ? (e = +o, i) : e;
        }, Xn(i, t);
      };
      function wc(t, e) {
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
        var e, n = 1 / 0, r = -1 / 0, i = 1 / 0, o = -1 / 0, u, a, s, l, f, h, d;
        function m(y) {
          n = Math.min(y.x - y.r, n), r = Math.max(y.x + y.r, r), i = Math.min(y.y - y.r, i), o = Math.max(y.y + y.r, o);
        }
        if (e.forEach(bc), u = e[0], u.x = -u.r, u.y = 0, m(u), d > 1 && (a = e[1], a.x = a.r, a.y = 0, m(a), d > 2))
          for (s = e[2], _u(u, a, s), m(s), Zi(u, s), u._pack_prev = s, Zi(s, a), a = u._pack_next, l = 3; l < d; l++) {
            _u(u, a, s = e[l]);
            var b = 0, p = 1, g = 1;
            for (f = a._pack_next; f !== a; f = f._pack_next, p++)
              if (gu(f, s)) {
                b = 1;
                break;
              }
            if (b == 1)
              for (h = u._pack_prev; h !== f._pack_prev && !gu(h, s); h = h._pack_prev, g++)
                ;
            b ? (p < g || p == g && a.r < u.r ? pu(u, a = f) : pu(u = h, a), l--) : (Zi(u, s), a = s, m(s));
          }
        var v = (n + r) / 2, M = (i + o) / 2, _ = 0;
        for (l = 0; l < d; l++)
          s = e[l], s.x -= v, s.y -= M, _ = Math.max(_, s.r + Math.sqrt(s.x * s.x + s.y * s.y));
        t.r = _, e.forEach(Mc);
      }
      function bc(t) {
        t._pack_next = t._pack_prev = t;
      }
      function Mc(t) {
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
      c.layout.tree = function() {
        var t = c.layout.hierarchy().sort(null).value(null), e = yu, n = [1, 1], r = null;
        function i(f, h) {
          var d = t.call(this, f, h), m = d[0], b = o(m);
          if (Me(b, u), b.parent.m = -b.z, Wn(b, a), r) Wn(m, l);
          else {
            var p = m, g = m, v = m;
            Wn(m, function(C) {
              C.x < p.x && (p = C), C.x > g.x && (g = C), C.depth > v.depth && (v = C);
            });
            var M = e(p, g) / 2 - p.x, _ = n[0] / (g.x + e(g, p) / 2 + M), y = n[1] / (v.depth || 1);
            Wn(m, function(C) {
              C.x = (C.x + M) * _, C.y = C.depth * y;
            });
          }
          return d;
        }
        function o(f) {
          for (var h = {
            A: null,
            children: [f]
          }, d = [h], m; (m = d.pop()) != null; )
            for (var b = m.children, p, g = 0, v = b.length; g < v; ++g)
              d.push((b[g] = p = {
                _: b[g],
                parent: m,
                children: (p = b[g].children) && p.slice() || [],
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
            kc(f);
            var b = (h[0].z + h[h.length - 1].z) / 2;
            m ? (f.z = m.z + e(f._, m._), f.m = f.z - b) : f.z = b;
          } else m && (f.z = m.z + e(f._, m._));
          f.parent.A = s(f, m, f.parent.A || d[0]);
        }
        function a(f) {
          f._.x = f.z + f.parent.m, f.m += f.parent.m;
        }
        function s(f, h, d) {
          if (h) {
            for (var m = f, b = f, p = h, g = m.parent.children[0], v = m.m, M = b.m, _ = p.m, y = g.m, C; p = Ki(p), m = Qi(m), p && m; )
              g = Qi(g), b = Ki(b), b.a = f, C = p.z + _ - m.z - v + e(p._, m._), C > 0 && (xc(Sc(p, f, d), f, C), v += C, M += C), _ += p.m, v += m.m, y += g.m, M += b.m;
            p && !Ki(b) && (b.t = p, b.m += _ - M), m && !Qi(g) && (g.t = m, g.m += v - y, d = f);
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
      function xc(t, e, n) {
        var r = n / (e.i - t.i);
        e.c -= r, e.s += n, t.c += r, e.z += n, e.m += n;
      }
      function kc(t) {
        for (var e = 0, n = 0, r = t.children, i = r.length, o; --i >= 0; )
          o = r[i], o.z += e, o.m += e, e += o.s + (n += o.c);
      }
      function Sc(t, e, n) {
        return t.a.parent === e.parent ? t.a : n;
      }
      c.layout.cluster = function() {
        var t = c.layout.hierarchy().sort(null).value(null), e = yu, n = [1, 1], r = !1;
        function i(o, u) {
          var a = t.call(this, o, u), s = a[0], l, f = 0;
          Me(s, function(p) {
            var g = p.children;
            g && g.length ? (p.x = Ec(g), p.y = Cc(g)) : (p.x = l ? f += e(p, l) : 0, p.y = 0, l = p);
          });
          var h = wu(s), d = bu(s), m = h.x - e(h, d) / 2, b = d.x + e(d, h) / 2;
          return Me(s, r ? function(p) {
            p.x = (p.x - s.x) * n[0], p.y = (s.y - p.y) * n[1];
          } : function(p) {
            p.x = (p.x - m) / (b - m) * n[0], p.y = (1 - (s.y ? p.y / s.y : 1)) * n[1];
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
      function Cc(t) {
        return 1 + c.max(t, function(e) {
          return e.y;
        });
      }
      function Ec(t) {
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
      c.layout.treemap = function() {
        var t = c.layout.hierarchy(), e = Math.round, n = [1, 1], r = null, i = Ji, o = !1, u, a = "squarify", s = 0.5 * (1 + Math.sqrt(5));
        function l(p, g) {
          for (var v = -1, M = p.length, _, y; ++v < M; )
            y = (_ = p[v]).value * (g < 0 ? 0 : g), _.area = isNaN(y) || y <= 0 ? 0 : y;
        }
        function f(p) {
          var g = p.children;
          if (g && g.length) {
            var v = i(p), M = [], _ = g.slice(), y, C = 1 / 0, S, k = a === "slice" ? v.dx : a === "dice" ? v.dy : a === "slice-dice" ? p.depth & 1 ? v.dy : v.dx : Math.min(v.dx, v.dy), x;
            for (l(_, v.dx * v.dy / p.value), M.area = 0; (x = _.length) > 0; )
              M.push(y = _[x - 1]), M.area += y.area, a !== "squarify" || (S = d(M, k)) <= C ? (_.pop(), C = S) : (M.area -= M.pop().area, m(M, k, v, !1), k = Math.min(v.dx, v.dy), M.length = M.area = 0, C = 1 / 0);
            M.length && (m(M, k, v, !0), M.length = M.area = 0), g.forEach(f);
          }
        }
        function h(p) {
          var g = p.children;
          if (g && g.length) {
            var v = i(p), M = g.slice(), _, y = [];
            for (l(M, v.dx * v.dy / p.value), y.area = 0; _ = M.pop(); )
              y.push(_), y.area += _.area, _.z != null && (m(y, _.z ? v.dx : v.dy, v, !M.length), y.length = y.area = 0);
            g.forEach(h);
          }
        }
        function d(p, g) {
          for (var v = p.area, M, _ = 0, y = 1 / 0, C = -1, S = p.length; ++C < S; )
            (M = p[C].area) && (M < y && (y = M), M > _ && (_ = M));
          return v *= v, g *= g, v ? Math.max(g * _ * s / v, v / (g * y * s)) : 1 / 0;
        }
        function m(p, g, v, M) {
          var _ = -1, y = p.length, C = v.x, S = v.y, k = g ? e(p.area / g) : 0, x;
          if (g == v.dx) {
            for ((M || k > v.dy) && (k = v.dy); ++_ < y; )
              x = p[_], x.x = C, x.y = S, x.dy = k, C += x.dx = Math.min(v.x + v.dx - C, k ? e(x.area / k) : 0);
            x.z = !0, x.dx += v.x + v.dx - C, v.y += k, v.dy -= k;
          } else {
            for ((M || k > v.dx) && (k = v.dx); ++_ < y; )
              x = p[_], x.x = C, x.y = S, x.dx = k, S += x.dy = Math.min(v.y + v.dy - S, k ? e(x.area / k) : 0);
            x.z = !1, x.dy += v.y + v.dy - S, v.x += k, v.dx -= k;
          }
        }
        function b(p) {
          var g = u || t(p), v = g[0];
          return v.x = v.y = 0, v.value ? (v.dx = n[0], v.dy = n[1]) : v.dx = v.dy = 0, u && t.revalue(v), l([v], v.dx * v.dy / v.value), (u ? h : f)(v), o && (u = g), g;
        }
        return b.size = function(p) {
          return arguments.length ? (n = p, b) : n;
        }, b.padding = function(p) {
          if (!arguments.length) return r;
          function g(_) {
            var y = p.call(b, _, _.depth);
            return y == null ? Ji(_) : Mu(_, typeof y == "number" ? [y, y, y, y] : y);
          }
          function v(_) {
            return Mu(_, p);
          }
          var M;
          return i = (r = p) == null ? Ji : (M = typeof p) == "function" ? g : (M === "number" && (p = [p, p, p, p]), v), b;
        }, b.round = function(p) {
          return arguments.length ? (e = p ? Math.round : Number, b) : e != Number;
        }, b.sticky = function(p) {
          return arguments.length ? (o = p, u = null, b) : o;
        }, b.ratio = function(p) {
          return arguments.length ? (s = p, b) : s;
        }, b.mode = function(p) {
          return arguments.length ? (a = p + "", b) : a;
        }, Xn(b, t);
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
      function $r(t) {
        return t.rangeExtent ? t.rangeExtent() : En(t.range());
      }
      function Ac(t, e, n, r) {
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
        } : zc;
      }
      var zc = {
        floor: Tt,
        ceil: Tt
      };
      function Nc(t, e, n, r) {
        var i = [], o = [], u = 0, a = Math.min(t.length, e.length) - 1;
        for (t[a] < t[0] && (t = t.slice().reverse(), e = e.slice().reverse()); ++u <= a; )
          i.push(n(t[u - 1], t[u])), o.push(r(e[u - 1], e[u]));
        return function(s) {
          var l = c.bisect(t, s, 1, a) - 1;
          return o[l](i[l](s));
        };
      }
      c.scale.linear = function() {
        return ku([0, 1], [0, 1], rn, !1);
      };
      function ku(t, e, n, r) {
        var i, o;
        function u() {
          var s = Math.min(t.length, e.length) > 2 ? Nc : Ac, l = r ? Zl : Wl;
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
        return c.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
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
        return c.range.apply(c, An(t, e));
      }
      function no(t, e, n) {
        var r = An(t, e);
        if (n) {
          var i = ta.exec(n);
          if (i.shift(), i[8] === "s") {
            var o = c.formatPrefix(Math.max(B(r[0]), B(r[1])));
            return i[7] || (i[7] = "." + Ir(o.scale(r[2]))), i[8] = "f", n = c.format(i.join("")), function(u) {
              return n(o.scale(u)) + o.symbol;
            };
          }
          i[7] || (i[7] = "." + Rc(i[8], r)), n = i.join("");
        } else
          n = ",." + Ir(r[2]) + "f";
        return c.format(n);
      }
      var Tc = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function Ir(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Rc(t, e) {
        var n = Ir(e[2]);
        return t in Tc ? Math.abs(n - Ir(Math.max(B(e[0]), B(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
      }
      c.scale.log = function() {
        return Cu(c.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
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
          var a = Fr(r.map(i), n ? Math : Lc);
          return t.domain(a), r = a.map(o), u;
        }, u.ticks = function() {
          var a = En(r), s = [], l = a[0], f = a[1], h = Math.floor(i(l)), d = Math.ceil(i(f)), m = e % 1 ? 2 : e;
          if (isFinite(d - h)) {
            if (n) {
              for (; h < d; h++) for (var b = 1; b < m; b++) s.push(o(h) * b);
              s.push(o(h));
            } else
              for (s.push(o(h)); h++ < d; ) for (var b = m - 1; b > 0; b--) s.push(o(h) * b);
            for (h = 0; s[h] < l; h++)
              ;
            for (d = s.length; s[d - 1] > f; d--)
              ;
            s = s.slice(h, d);
          }
          return s;
        }, u.tickFormat = function(a, s) {
          if (!arguments.length) return Eu;
          arguments.length < 2 ? s = Eu : typeof s != "function" && (s = c.format(s));
          var l = Math.max(1, e * a / u.ticks().length);
          return function(f) {
            var h = f / o(Math.round(i(f)));
            return h * e < e - 0.5 && (h *= e), h <= l ? s(f) : "";
          };
        }, u.copy = function() {
          return Cu(t.copy(), e, n, r);
        }, to(u, t);
      }
      var Eu = c.format(".0e"), Lc = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      c.scale.pow = function() {
        return Au(c.scale.linear(), 1, [0, 1]);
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
          t = [], n = new bt();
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
        return c.scale.ordinal().range(Pc);
      }, c.scale.category20 = function() {
        return c.scale.ordinal().range(qc);
      }, c.scale.category20b = function() {
        return c.scale.ordinal().range(Dc);
      }, c.scale.category20c = function() {
        return c.scale.ordinal().range($c);
      };
      var Pc = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(rr), qc = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(rr), Dc = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(rr), $c = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(rr);
      c.scale.quantile = function() {
        return Nu([], []);
      };
      function Nu(t, e) {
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
      c.scale.quantize = function() {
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
      c.scale.threshold = function() {
        return Ru([0.5], [0, 1]);
      };
      function Ru(t, e) {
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
          return Ru(t, e);
        }, n;
      }
      c.scale.identity = function() {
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
      c.svg = {};
      function Fc() {
        return 0;
      }
      c.svg.arc = function() {
        var t = Ic, e = Oc, n = Fc, r = Br, i = Pu, o = qu, u = Bc;
        function a() {
          var l = Math.max(0, +t.apply(this, arguments)), f = Math.max(0, +e.apply(this, arguments)), h = i.apply(this, arguments) - Lt, d = o.apply(this, arguments) - Lt, m = Math.abs(d - h), b = h > d ? 0 : 1;
          if (f < l && (p = f, f = l, l = p), m >= Ms) return s(f, b) + (l ? s(l, 1 - b) : "") + "Z";
          var p, g, v, M, _ = 0, y = 0, C, S, k, x, N, R, I, q, D = [];
          if ((M = (+u.apply(this, arguments) || 0) / 2) && (v = r === Br ? Math.sqrt(l * l + f * f) : +r.apply(this, arguments), b || (y *= -1), f && (y = Pe(v / f * Math.sin(M))), l && (_ = Pe(v / l * Math.sin(M)))), f) {
            C = f * Math.cos(h + y), S = f * Math.sin(h + y), k = f * Math.cos(d - y), x = f * Math.sin(d - y);
            var A = Math.abs(d - h - 2 * y) <= lt ? 0 : 1;
            if (y && Ur(C, S, k, x) === b ^ A) {
              var T = (h + d) / 2;
              C = f * Math.cos(T), S = f * Math.sin(T), k = x = null;
            }
          } else
            C = S = 0;
          if (l) {
            N = l * Math.cos(d - _), R = l * Math.sin(d - _), I = l * Math.cos(h + _), q = l * Math.sin(h + _);
            var P = Math.abs(h - d + 2 * _) <= lt ? 0 : 1;
            if (_ && Ur(N, R, I, q) === 1 - b ^ P) {
              var z = (h + d) / 2;
              N = l * Math.cos(z), R = l * Math.sin(z), I = q = null;
            }
          } else
            N = R = 0;
          if (m > O && (p = Math.min(Math.abs(f - l) / 2, +n.apply(this, arguments))) > 1e-3) {
            g = l < f ^ b ? 0 : 1;
            var L = p, G = p;
            if (m < lt) {
              var nt = I == null ? [N, R] : k == null ? [C, S] : Oi([C, S], [I, q], [k, x], [N, R]), ct = C - nt[0], kt = S - nt[1], Et = k - nt[0], Ht = x - nt[1], Qt = 1 / Math.sin(Math.acos((ct * Et + kt * Ht) / (Math.sqrt(ct * ct + kt * kt) * Math.sqrt(Et * Et + Ht * Ht))) / 2), Gt = Math.sqrt(nt[0] * nt[0] + nt[1] * nt[1]);
              G = Math.min(p, (l - Gt) / (Qt - 1)), L = Math.min(p, (f - Gt) / (Qt + 1));
            }
            if (k != null) {
              var te = jr(I == null ? [N, R] : [I, q], [C, S], f, L, b), Ut = jr([k, x], [N, R], f, L, b);
              p === L ? D.push("M", te[0], "A", L, ",", L, " 0 0,", g, " ", te[1], "A", f, ",", f, " 0 ", 1 - b ^ Ur(te[1][0], te[1][1], Ut[1][0], Ut[1][1]), ",", b, " ", Ut[1], "A", L, ",", L, " 0 0,", g, " ", Ut[0]) : D.push("M", te[0], "A", L, ",", L, " 0 1,", g, " ", Ut[0]);
            } else
              D.push("M", C, ",", S);
            if (I != null) {
              var ee = jr([C, S], [I, q], l, -G, b), un = jr([N, R], k == null ? [C, S] : [k, x], l, -G, b);
              p === G ? D.push("L", un[0], "A", G, ",", G, " 0 0,", g, " ", un[1], "A", l, ",", l, " 0 ", b ^ Ur(un[1][0], un[1][1], ee[1][0], ee[1][1]), ",", 1 - b, " ", ee[1], "A", G, ",", G, " 0 0,", g, " ", ee[0]) : D.push("L", un[0], "A", G, ",", G, " 0 0,", g, " ", ee[0]);
            } else
              D.push("L", N, ",", R);
          } else
            D.push("M", C, ",", S), k != null && D.push("A", f, ",", f, " 0 ", A, ",", b, " ", k, ",", x), D.push("L", N, ",", R), I != null && D.push("A", l, ",", l, " 0 ", P, ",", 1 - b, " ", I, ",", q);
          return D.push("Z"), D.join("");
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
          return arguments.length ? (r = l == Br ? Br : Ct(l), a) : r;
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
      var Br = "auto";
      function Ic(t) {
        return t.innerRadius;
      }
      function Oc(t) {
        return t.outerRadius;
      }
      function Pu(t) {
        return t.startAngle;
      }
      function qu(t) {
        return t.endAngle;
      }
      function Bc(t) {
        return t && t.padAngle;
      }
      function Ur(t, e, n, r) {
        return (t - n) * e - (e - r) * t > 0 ? 0 : 1;
      }
      function jr(t, e, n, r, i) {
        var o = t[0] - e[0], u = t[1] - e[1], a = (i ? r : -r) / Math.sqrt(o * o + u * u), s = a * u, l = -a * o, f = t[0] + s, h = t[1] + l, d = e[0] + s, m = e[1] + l, b = (f + d) / 2, p = (h + m) / 2, g = d - f, v = m - h, M = g * g + v * v, _ = n - r, y = f * m - d * h, C = (v < 0 ? -1 : 1) * Math.sqrt(Math.max(0, _ * _ * M - y * y)), S = (y * v - g * C) / M, k = (-y * g - v * C) / M, x = (y * v + g * C) / M, N = (-y * g + v * C) / M, R = S - b, I = k - p, q = x - b, D = N - p;
        return R * R + I * I > q * q + D * D && (S = x, k = N), [[S - s, k - l], [S * n / _, k * n / _]];
      }
      function Du(t) {
        var e = bn, n = Un, r = In, i = he, o = i.key, u = 0.7;
        function a(s) {
          var l = [], f = [], h = -1, d = s.length, m, b = Ct(e), p = Ct(n);
          function g() {
            l.push("M", i(t(f), u));
          }
          for (; ++h < d; )
            r.call(this, m = s[h], h) ? f.push([+b.call(this, m, h), +p.call(this, m, h)]) : f.length && (g(), f = []);
          return f.length && g(), l.length ? l.join("") : null;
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
      c.svg.line = function() {
        return Du(Tt);
      };
      var ro = c.map({
        linear: he,
        "linear-closed": $u,
        step: Uc,
        "step-before": io,
        "step-after": oo,
        basis: Fu,
        "basis-open": Yc,
        "basis-closed": Vc,
        bundle: Xc,
        cardinal: Gc,
        "cardinal-open": jc,
        "cardinal-closed": Hc,
        monotone: Qc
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
      function Uc(t) {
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
      function jc(t, e) {
        return t.length < 4 ? he(t) : t[1] + Hr(t.slice(1, -1), ao(t, e));
      }
      function Hc(t, e) {
        return t.length < 3 ? $u(t) : t[0] + Hr((t.push(t[0]), t), ao([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function Gc(t, e) {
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
          var f = t[s];
          r += "Q" + (o[0] + a[0] * 2 / 3) + "," + (o[1] + a[1] * 2 / 3) + "," + f[0] + "," + f[1];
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
      function Yc(t) {
        if (t.length < 4) return he(t);
        for (var e = [], n = -1, r = t.length, i, o = [0], u = [0]; ++n < 3; )
          i = t[n], o.push(i[0]), u.push(i[1]);
        for (e.push(ie(Oe, o) + "," + ie(Oe, u)), --n; ++n < r; )
          i = t[n], o.shift(), o.push(i[0]), u.shift(), u.push(i[1]), uo(e, o, u);
        return e.join("");
      }
      function Vc(t) {
        for (var e, n = -1, r = t.length, i = r + 4, o, u = [], a = []; ++n < 4; )
          o = t[n % r], u.push(o[0]), a.push(o[1]);
        for (e = [ie(Oe, u), ",", ie(Oe, a)], --n; ++n < i; )
          o = t[n % r], u.shift(), u.push(o[0]), a.shift(), a.push(o[1]), uo(e, u, a);
        return e.join("");
      }
      function Xc(t, e) {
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
      function Wc(t) {
        for (var e = 0, n = t.length - 1, r = [], i = t[0], o = t[1], u = r[0] = so(i, o); ++e < n; )
          r[e] = (u + (u = so(i = o, o = t[e + 1]))) / 2;
        return r[e] = u, r;
      }
      function Zc(t) {
        for (var e = [], n, r, i, o, u = Wc(t), a = -1, s = t.length - 1; ++a < s; )
          n = so(t[a], t[a + 1]), B(n) < O ? u[a] = u[a + 1] = 0 : (r = u[a] / n, i = u[a + 1] / n, o = r * r + i * i, o > 9 && (o = n * 3 / Math.sqrt(o), u[a] = o * r, u[a + 1] = o * i));
        for (a = -1; ++a <= s; )
          o = (t[Math.min(s, a + 1)][0] - t[Math.max(0, a - 1)][0]) / (6 * (1 + u[a] * u[a])), e.push([o || 0, u[a] * o || 0]);
        return e;
      }
      function Qc(t) {
        return t.length < 3 ? he(t) : t[0] + Hr(t, Zc(t));
      }
      c.svg.line.radial = function() {
        var t = Du(Bu);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function Bu(t) {
        for (var e, n = -1, r = t.length, i, o; ++n < r; )
          e = t[n], i = e[0], o = e[1] - Lt, e[0] = i * Math.cos(o), e[1] = i * Math.sin(o);
        return t;
      }
      function Uu(t) {
        var e = bn, n = bn, r = 0, i = Un, o = In, u = he, a = u.key, s = u, l = "L", f = 0.7;
        function h(d) {
          var m = [], b = [], p = [], g = -1, v = d.length, M, _ = Ct(e), y = Ct(r), C = e === n ? function() {
            return k;
          } : Ct(n), S = r === i ? function() {
            return x;
          } : Ct(i), k, x;
          function N() {
            m.push("M", u(t(p), f), l, s(t(b.reverse()), f), "Z");
          }
          for (; ++g < v; )
            o.call(this, M = d[g], g) ? (b.push([k = +_.call(this, M, g), x = +y.call(this, M, g)]), p.push([+C.call(this, M, g), +S.call(this, M, g)])) : b.length && (N(), b = [], p = []);
          return b.length && N(), m.length ? m.join("") : null;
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
          return arguments.length ? (f = d, h) : f;
        }, h;
      }
      io.reverse = oo, oo.reverse = io, c.svg.area = function() {
        return Uu(Tt);
      }, c.svg.area.radial = function() {
        var t = Uu(Bu);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, c.svg.chord = function() {
        var t = qi, e = Di, n = Kc, r = Pu, i = qu;
        function o(f, h) {
          var d = u(this, t, f, h), m = u(this, e, f, h);
          return "M" + d.p0 + s(d.r, d.p1, d.a1 - d.a0) + (a(d, m) ? l(d.r, d.p1, d.r, d.p0) : l(d.r, d.p1, m.r, m.p0) + s(m.r, m.p1, m.a1 - m.a0) + l(m.r, m.p1, d.r, d.p0)) + "Z";
        }
        function u(f, h, d, m) {
          var b = h.call(f, d, m), p = n.call(f, b, m), g = r.call(f, b, m) - Lt, v = i.call(f, b, m) - Lt;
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
          return "A" + f + "," + f + " 0 " + +(d > lt) + ",1 " + h;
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
      c.svg.diagonal.radial = function() {
        var t = c.svg.diagonal(), e = ju, n = t.projection;
        return t.projection = function(r) {
          return arguments.length ? n(Jc(e = r)) : e;
        }, t;
      };
      function Jc(t) {
        return function() {
          var e = t.apply(this, arguments), n = e[0], r = e[1] - Lt;
          return [n * Math.cos(r), n * Math.sin(r)];
        };
      }
      c.svg.symbol = function() {
        var t = ef, e = tf;
        function n(r, i) {
          return (Gu.get(t.call(this, r, i)) || Hu)(e.call(this, r, i));
        }
        return n.type = function(r) {
          return arguments.length ? (t = Ct(r), n) : t;
        }, n.size = function(r) {
          return arguments.length ? (e = Ct(r), n) : e;
        }, n;
      };
      function tf() {
        return 64;
      }
      function ef() {
        return "circle";
      }
      function Hu(t) {
        var e = Math.sqrt(t / lt);
        return "M0," + e + "A" + e + "," + e + " 0 1,1 0," + -e + "A" + e + "," + e + " 0 1,1 0," + e + "Z";
      }
      var Gu = c.map({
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
      c.svg.symbolTypes = Gu.keys();
      var Gr = Math.sqrt(3), Yu = Math.tan(30 * st);
      vt.transition = function(t) {
        for (var e = on || ++Xu, n = co(t), r = [], i, o, u = Vr || {
          time: Date.now(),
          ease: Rl,
          delay: 0,
          duration: 250
        }, a = -1, s = this.length; ++a < s; ) {
          r.push(i = []);
          for (var l = this[a], f = -1, h = l.length; ++f < h; )
            (o = l[f]) && Xr(o, f, n, e, u), i.push(o);
        }
        return Zn(r, n, e);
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
      function Zn(t, e, n) {
        return pn(t, $t), t.namespace = e, t.id = n, t;
      }
      var $t = [], Xu = 0, on, Vr;
      $t.call = vt.call, $t.empty = vt.empty, $t.node = vt.node, $t.size = vt.size, c.transition = function(t, e) {
        return t && t.transition ? on ? t.transition(e) : t : c.selection().transition(t);
      }, c.transition.prototype = $t, $t.select = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, u;
        t = qn(t);
        for (var a = -1, s = this.length; ++a < s; ) {
          r.push(i = []);
          for (var l = this[a], f = -1, h = l.length; ++f < h; )
            (u = l[f]) && (o = t.call(u, u.__data__, f, a)) ? ("__data__" in u && (o.__data__ = u.__data__), Xr(o, f, n, e, u[n][e]), i.push(o)) : i.push(null);
        }
        return Zn(r, n, e);
      }, $t.selectAll = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, u, a, s;
        t = Y(t);
        for (var l = -1, f = this.length; ++l < f; )
          for (var h = this[l], d = -1, m = h.length; ++d < m; )
            if (u = h[d]) {
              s = u[n][e], o = t.call(u, u.__data__, d, l), r.push(i = []);
              for (var b = -1, p = o.length; ++b < p; )
                (a = o[b]) && Xr(a, b, n, e, s), i.push(a);
            }
        return Zn(r, n, e);
      }, $t.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = Ro(t));
        for (var o = 0, u = this.length; o < u; o++) {
          e.push(n = []);
          for (var r = this[o], a = 0, s = r.length; a < s; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return Zn(e, this.namespace, this.id);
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
        var n = t == "transform" ? lu : rn, r = c.ns.qualify(t);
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
        return lo(this, "attr." + t, e, r.local ? a : u);
      }, $t.attrTween = function(t, e) {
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
        return lo(this, "text", t, nf);
      };
      function nf(t) {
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
        return arguments.length < 1 ? this.node()[n][e].ease : (typeof t != "function" && (t = c.ease.apply(c, arguments)), Se(this, function(r) {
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
            (a.event || (a.event = c.dispatch("start", "end", "interrupt"))).on(t, e);
          });
        return this;
      }, $t.transition = function() {
        for (var t = this.id, e = ++Xu, n = this.namespace, r = [], i, o, u, a, s = 0, l = this.length; s < l; s++) {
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
      function co(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function Xr(t, e, n, r, i) {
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
          for (var M in o)
            if (+M < r) {
              var _ = o[M];
              _.timer.c = null, _.timer.t = NaN, --o.count, delete o[M];
            }
          s.c = b, fr(function() {
            return s.c && b(p || 1) && (s.c = null, s.t = NaN), 1;
          }, 0, a), o.active = r, u.event && u.event.start.call(t, t.__data__, e), h = [], u.tween.forEach(function(y, C) {
            (C = C.call(t, t.__data__, e)) && h.push(C);
          }), f = u.ease, l = u.duration;
        }
        function b(p) {
          for (var g = p / l, v = f(g), M = h.length; M > 0; )
            h[--M].call(t, v);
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
      c.svg.axis = function() {
        var t = c.scale.linear(), e = Wu, n = 6, r = 6, i = 3, o = [10], u = null, a;
        function s(l) {
          l.each(function() {
            var f = c.select(this), h = this.__chart__ || t, d = this.__chart__ = t.copy(), m = u ?? (d.ticks ? d.ticks.apply(d, o) : d.domain()), b = a ?? (d.tickFormat ? d.tickFormat.apply(d, o) : Tt), p = f.selectAll(".tick").data(m, d), g = p.enter().insert("g", ".domain").attr("class", "tick").style("opacity", O), v = c.transition(p.exit()).style("opacity", O).remove(), M = c.transition(p.order()).style("opacity", 1), _ = Math.max(n, 0) + i, y, C = $r(d), S = f.selectAll(".domain").data([0]), k = (S.enter().append("path").attr("class", "domain"), c.transition(S));
            g.append("line"), g.append("text");
            var x = g.select("line"), N = M.select("line"), R = p.select("text").text(b), I = g.select("text"), q = M.select("text"), D = e === "top" || e === "left" ? -1 : 1, A, T, P, z;
            if (e === "bottom" || e === "top" ? (y = of, A = "x", P = "y", T = "x2", z = "y2", R.attr("dy", D < 0 ? "0em" : ".71em").style("text-anchor", "middle"), k.attr("d", "M" + C[0] + "," + D * r + "V0H" + C[1] + "V" + D * r)) : (y = af, A = "y", P = "x", T = "y2", z = "x2", R.attr("dy", ".32em").style("text-anchor", D < 0 ? "end" : "start"), k.attr("d", "M" + D * r + "," + C[0] + "H0V" + C[1] + "H" + D * r)), x.attr(z, D * n), I.attr(P, D * _), N.attr(T, 0).attr(z, D * n), q.attr(A, 0).attr(P, D * _), d.rangeBand) {
              var L = d, G = L.rangeBand() / 2;
              h = d = function(nt) {
                return L(nt) + G;
              };
            } else h.rangeBand ? h = d : v.call(y, d, h);
            g.call(y, h, d), M.call(y, d, d);
          });
        }
        return s.scale = function(l) {
          return arguments.length ? (t = l, s) : t;
        }, s.orient = function(l) {
          return arguments.length ? (e = l in rf ? l + "" : Wu, s) : e;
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
      var Wu = "bottom", rf = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function of(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(" + (isFinite(i) ? i : n(r)) + ",0)";
        });
      }
      function af(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(0," + (isFinite(i) ? i : n(r)) + ")";
        });
      }
      c.svg.brush = function() {
        var t = He(f, "brushstart", "brush", "brushend"), e = null, n = null, r = [0, 0], i = [0, 0], o, u, a = !0, s = !0, l = fo[0];
        function f(p) {
          p.each(function() {
            var g = c.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", b).on("touchstart.brush", b), v = g.selectAll(".background").data([0]);
            v.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), g.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var M = g.selectAll(".resize").data(l, Tt);
            M.exit().remove(), M.enter().append("g").attr("class", function(S) {
              return "resize " + S;
            }).style("cursor", function(S) {
              return uf[S];
            }).append("rect").attr("x", function(S) {
              return /[ew]$/.test(S) ? -3 : null;
            }).attr("y", function(S) {
              return /^[ns]/.test(S) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), M.style("display", f.empty() ? "none" : null);
            var _ = c.transition(g), y = c.transition(v), C;
            e && (C = $r(e), y.attr("x", C[0]).attr("width", C[1] - C[0]), d(_)), n && (C = $r(n), y.attr("y", C[0]).attr("height", C[1] - C[0]), m(_)), h(_);
          });
        }
        f.event = function(p) {
          p.each(function() {
            var g = t.of(this, arguments), v = {
              x: r,
              y: i,
              i: o,
              j: u
            }, M = this.__chart__ || v;
            this.__chart__ = v, on ? c.select(this).transition().each("start.brush", function() {
              o = M.i, u = M.j, r = M.x, i = M.y, g({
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
        function b() {
          var p = this, g = c.select(c.event.target), v = t.of(p, arguments), M = c.select(p), _ = g.datum(), y = !/^(n|s)$/.test(_) && e, C = !/^(e|w)$/.test(_) && n, S = g.classed("extent"), k = Jn(p), x, N = c.mouse(p), R, I = c.select(ft(p)).on("keydown.brush", A).on("keyup.brush", T);
          if (c.event.changedTouches ? I.on("touchmove.brush", P).on("touchend.brush", L) : I.on("mousemove.brush", P).on("mouseup.brush", L), M.interrupt().selectAll("*").interrupt(), S)
            N[0] = r[0] - N[0], N[1] = i[0] - N[1];
          else if (_) {
            var q = +/w$/.test(_), D = +/^n/.test(_);
            R = [r[1 - q] - N[0], i[1 - D] - N[1]], N[0] = r[q], N[1] = i[D];
          } else c.event.altKey && (x = N.slice());
          M.style("pointer-events", "none").selectAll(".resize").style("display", null), c.select("body").style("cursor", g.style("cursor")), v({
            type: "brushstart"
          }), P();
          function A() {
            c.event.keyCode == 32 && (S || (x = null, N[0] -= r[1], N[1] -= i[1], S = 2), Kt());
          }
          function T() {
            c.event.keyCode == 32 && S == 2 && (N[0] += r[1], N[1] += i[1], S = 0, Kt());
          }
          function P() {
            var G = c.mouse(p), nt = !1;
            R && (G[0] += R[0], G[1] += R[1]), S || (c.event.altKey ? (x || (x = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), N[0] = r[+(G[0] < x[0])], N[1] = i[+(G[1] < x[1])]) : x = null), y && z(G, e, 0) && (d(M), nt = !0), C && z(G, n, 1) && (m(M), nt = !0), nt && (h(M), v({
              type: "brush",
              mode: S ? "move" : "resize"
            }));
          }
          function z(G, nt, ct) {
            var kt = $r(nt), Et = kt[0], Ht = kt[1], Qt = N[ct], Gt = ct ? i : r, te = Gt[1] - Gt[0], Ut, ee;
            if (S && (Et -= Qt, Ht -= te + Qt), Ut = (ct ? s : a) ? Math.max(Et, Math.min(Ht, G[ct])) : G[ct], S ? ee = (Ut += Qt) + te : (x && (Qt = Math.max(Et, Math.min(Ht, 2 * x[ct] - Ut))), Qt < Ut ? (ee = Ut, Ut = Qt) : ee = Qt), Gt[0] != Ut || Gt[1] != ee)
              return ct ? u = null : o = null, Gt[0] = Ut, Gt[1] = ee, !0;
          }
          function L() {
            P(), M.style("pointer-events", "all").selectAll(".resize").style("display", f.empty() ? "none" : null), c.select("body").style("cursor", null), I.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), k(), v({
              type: "brushend"
            });
          }
        }
        return f.x = function(p) {
          return arguments.length ? (e = p, l = fo[!e << 1 | !n], f) : e;
        }, f.y = function(p) {
          return arguments.length ? (n = p, l = fo[!e << 1 | !n], f) : n;
        }, f.clamp = function(p) {
          return arguments.length ? (e && n ? (a = !!p[0], s = !!p[1]) : e ? a = !!p : n && (s = !!p), f) : e && n ? [a, s] : e ? a : n ? s : null;
        }, f.extent = function(p) {
          var g, v, M, _, y;
          return arguments.length ? (e && (g = p[0], v = p[1], n && (g = g[0], v = v[0]), o = [g, v], e.invert && (g = e(g), v = e(v)), v < g && (y = g, g = v, v = y), (g != r[0] || v != r[1]) && (r = [g, v])), n && (M = p[0], _ = p[1], e && (M = M[1], _ = _[1]), u = [M, _], n.invert && (M = n(M), _ = n(_)), _ < M && (y = M, M = _, _ = y), (M != i[0] || _ != i[1]) && (i = [M, _])), f) : (e && (o ? (g = o[0], v = o[1]) : (g = r[0], v = r[1], e.invert && (g = e.invert(g), v = e.invert(v)), v < g && (y = g, g = v, v = y))), n && (u ? (M = u[0], _ = u[1]) : (M = i[0], _ = i[1], n.invert && (M = n.invert(M), _ = n.invert(_)), _ < M && (y = M, M = _, _ = y))), e && n ? [[g, M], [v, _]] : e ? [g, v] : n && [M, _]);
        }, f.clear = function() {
          return f.empty() || (r = [0, 0], i = [0, 0], o = u = null), f;
        }, f.empty = function() {
          return !!e && r[0] == r[1] || !!n && i[0] == i[1];
        }, c.rebind(f, t, "on");
      };
      var uf = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, fo = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], ho = V.format = oa.timeFormat, Zu = ho.utc, Qu = Zu("%Y-%m-%dT%H:%M:%S.%LZ");
      ho.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? po : Qu;
      function po(t) {
        return t.toISOString();
      }
      po.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, po.toString = Qu.toString, V.second = Ze(function(t) {
        return new Bt(Math.floor(t / 1e3) * 1e3);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), V.seconds = V.second.range, V.seconds.utc = V.second.utc.range, V.minute = Ze(function(t) {
        return new Bt(Math.floor(t / 6e4) * 6e4);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), V.minutes = V.minute.range, V.minutes.utc = V.minute.utc.range, V.hour = Ze(function(t) {
        var e = t.getTimezoneOffset() / 60;
        return new Bt((Math.floor(t / 36e5 - e) + e) * 36e5);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 36e5);
      }, function(t) {
        return t.getHours();
      }), V.hours = V.hour.range, V.hours.utc = V.hour.utc.range, V.month = Ze(function(t) {
        return t = V.day(t), t.setDate(1), t;
      }, function(t, e) {
        t.setMonth(t.getMonth() + e);
      }, function(t) {
        return t.getMonth();
      }), V.months = V.month.range, V.months.utc = V.month.utc.range;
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
          var a = o[1] - o[0], s = a / u, l = c.bisect(Wr, s);
          return l == Wr.length ? [e.year, An(o.map(function(f) {
            return f / 31536e6;
          }), u)[2]] : l ? e[s / Wr[l - 1] < Wr[l] / s ? l - 1 : l] : [lf, An(o, u)[2]];
        }
        return r.nice = function(o, u) {
          var a = r.domain(), s = En(a), l = o == null ? i(s, 10) : typeof o == "number" && i(s, o);
          l && (o = l[0], u = l[1]);
          function f(h) {
            return !isNaN(h) && !o.range(h, an(+h + 1), u).length;
          }
          return r.domain(Fr(a, u > 1 ? {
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
      var Wr = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], mo = [[V.second, 1], [V.second, 5], [V.second, 15], [V.second, 30], [V.minute, 1], [V.minute, 5], [V.minute, 15], [V.minute, 30], [V.hour, 1], [V.hour, 3], [V.hour, 6], [V.hour, 12], [V.day, 1], [V.day, 2], [V.week, 1], [V.month, 1], [V.month, 3], [V.year, 1]], sf = ho.multi([[".%L", function(t) {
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
      }], ["%Y", In]]), lf = {
        range: function(t, e, n) {
          return c.range(Math.ceil(t / n) * n, +e, n).map(an);
        },
        floor: Tt,
        ceil: Tt
      };
      mo.year = V.year, V.scale = function() {
        return go(c.scale.linear(), mo, sf);
      };
      var Ku = mo.map(function(t) {
        return [t[0].utc, t[1]];
      }), cf = Zu.multi([[".%L", function(t) {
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
        return go(c.scale.linear(), Ku, cf);
      }, c.text = Mi(function(t) {
        return t.responseText;
      }), c.json = function(t, e) {
        return ar(t, "application/json", ff, e);
      };
      function ff(t) {
        return JSON.parse(t.responseText);
      }
      c.html = function(t, e) {
        return ar(t, "text/html", hf, e);
      };
      function hf(t) {
        var e = H.createRange();
        return e.selectNode(H.body), e.createContextualFragment(t.responseText);
      }
      c.xml = Mi(function(t) {
        return t.responseXML;
      }), w.exports ? w.exports = c : this.d3 = c;
    }).call(globalThis);
  })(vo)), vo.exports;
}
var kf = xf();
const Yt = /* @__PURE__ */ Mf(kf);
let Co = { timebuckets: [], formatNumber: (w) => w };
function yo({ timebuckets: w = [], formatNumber: c = null } = {}) {
  Co = {
    timebuckets: w,
    formatNumber: typeof c == "function" ? c : (E) => E
  };
}
function os() {
  return typeof window < "u" ? window.jQuery : null;
}
const cn = {
  header(w, c) {
    const E = os();
    if (!E) return;
    const F = E("#grid_graph");
    F.html("");
    const H = c.range(), et = c.rangeBand(), ft = Yt.select(F.get(0)).append("svg");
    ft.attr("height", "15px"), ft.attr("width", Math.max(F.width(), 0));
    const J = Co.timebuckets;
    let W = 0;
    for (const j in J) {
      const Z = w + H[j] + et / 2;
      if (W <= Z) {
        const rt = ft.append("text").attr(
          "class",
          J[j].history ? "svgheaderhistory" : "svgheadertext"
        ).attr("x", Z).attr("y", "12").attr("data-bucket", j).text(J[j].name).on("mouseenter", function() {
          const dt = parseInt(E(this).attr("data-bucket")), yt = "&nbsp;" + J[dt].startdate + " - " + J[dt].enddate + "&nbsp;";
          cn.showTooltip(yt.replaceAll(" 00:00:00", ""));
        }).on("mouseleave", cn.hideTooltip).on("mousemove", cn.moveTooltip);
        W = Z + rt.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(w) {
    let c = Yt.select("#tooltip");
    c.empty() && (c = Yt.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), c.html("" + w).style("display", "block"), cn.moveTooltip();
  },
  hideTooltip() {
    Yt.select("#tooltip").style("display", "none"), Yt.event && Yt.event.stopPropagation();
  },
  moveTooltip() {
    const w = os();
    if (!w) return;
    let c = Yt.event.pageX + 5, E = Yt.event.pageY - 28;
    const F = w(window).width() - w("#tooltip").width() - 20, H = w(window).height() - w("#tooltip").height() - 20;
    c > F && (c = F, E = Yt.event.pageY + 5), E > H && (E = Yt.event.pageY - w("#tooltip").height() - 25), Yt.select("#tooltip").style({ left: c + "px", top: E + "px" }), Yt.event && Yt.event.stopPropagation();
  },
  miniAxis(w) {
    const c = this.scale().range(), E = this.scale().domain();
    w.append("path").attr("class", "domain").attr("d", "M-10 0 H0 V" + (c[0] - 2) + " H-10"), w.append("text").attr("x", -2).attr("y", 13).attr("text-anchor", "end").text(Sf(Math.round(E[1]))), w.append("text").attr("x", -2).attr("y", c[0] - 5).attr("text-anchor", "end").text(Math.round(E[0], 0));
  }
};
function Sf(w) {
  return Co.formatNumber(w);
}
function cs(w, c) {
  return w(c);
}
function Eo(w, c, E = null, F = null) {
  return !w || !c ? !1 : typeof w.mount == "function" ? (w.mount(c, E, F), !0) : E && typeof w.update == "function" ? (w.update(E), !0) : !1;
}
function fs(w, c) {
  return !w || typeof w.update != "function" ? !1 : (w.update(c), !0);
}
function Ao(w, c = null) {
  return !w || typeof w.destroy != "function" ? !1 : (w.destroy(c), !0);
}
function Cf({
  factory: w,
  rendererOptions: c = {},
  data: E = null,
  mountArgs: F = null,
  el: H = null,
  autoResize: et = !0,
  enabled: ft = !0,
  prepare: J = null,
  onMount: W = null,
  onUpdate: j = null
} = {}) {
  const Z = H || Kr(null), rt = Kr(null), dt = Kr(null);
  let yt = null, wt = null, Ft = !1;
  const mt = () => Qr(E), xt = () => Qr(F), B = () => ({ el: Z.value, renderer: rt.value });
  function qt(jt, Wt) {
    return console.error(jt, Wt), dt.value = Wt, !1;
  }
  function It() {
    try {
      return cs(w, {
        ...Qr(c),
        d3: Yt,
        graph: cn
      });
    } catch (jt) {
      return qt("Failed to create D3 renderer", jt), null;
    }
  }
  function bt(jt) {
    if (!Z.value || !rt.value && (rt.value = It(), !rt.value))
      return !1;
    dt.value = null;
    try {
      Eo(
        rt.value,
        Z.value,
        mt(),
        jt ?? xt()
      );
    } catch (Wt) {
      return qt("Failed to mount D3 chart", Wt);
    }
    if (!Ft && (Ft = !0, typeof J == "function"))
      try {
        J(rt.value, Z.value);
      } catch (Wt) {
        qt("Failed to prepare D3 chart", Wt);
      }
    return typeof W == "function" && W(B()), !0;
  }
  function ke(jt) {
    if (!rt.value) return !1;
    try {
      if (!fs(rt.value, jt ?? mt())) return !1;
    } catch (Wt) {
      return qt("Failed to update D3 chart", Wt);
    }
    return typeof j == "function" && j(B()), !0;
  }
  function me() {
    try {
      Ao(rt.value, Z.value);
    } catch {
    }
    rt.value = null, Ft = !1;
  }
  function ue() {
    return me(), bt();
  }
  function ve() {
    !et || typeof ResizeObserver > "u" || !Z.value || (yt = new ResizeObserver(() => {
      clearTimeout(wt), wt = setTimeout(() => ke(), 150);
    }), yt.observe(Z.value));
  }
  return bo(async () => {
    await Mo(), ft && bt(), ve();
  }), Kn(
    () => Qr(E),
    (jt) => {
      rt.value && ke(jt);
    }
  ), xo(() => {
    clearTimeout(wt), yt && (yt.disconnect(), yt = null), me();
  }), { el: Z, renderer: rt, error: dt, mount: bt, update: ke, remount: ue };
}
let Qn = null, wo = !1;
function zo() {
  if (wo) return null;
  if (Qn !== null) return Qn;
  if (typeof document > "u") return null;
  const w = document.getElementById("frepple-report-bootstrap");
  if (!w)
    return null;
  try {
    const c = w.textContent || w.innerText || "";
    return c ? (Qn = JSON.parse(c), Qn) : null;
  } catch {
    return null;
  }
}
function Ef() {
  if (wo || typeof document > "u") return;
  const w = document.getElementById("frepple-report-bootstrap");
  if (w)
    try {
      w.remove();
    } catch {
    }
  wo = !0, Qn = null;
}
function Af(w, c) {
  const E = pe(null), F = pe(!1), H = pe(null), et = pe(null);
  let ft = 0;
  function J(j) {
    return (w.prefix || "") + (j || "");
  }
  async function W() {
    const j = c.value, Z = J(j), rt = ++ft;
    if (!j || j === "/") {
      et.value = j || "/";
      return;
    }
    F.value = !0, H.value = null, et.value = null, E.value = null;
    const dt = zo();
    if (dt && dt.meta) {
      E.value = dt.meta;
      try {
        w.setReportMeta(Z, dt.meta);
      } catch {
      }
      F.value = !1;
      return;
    }
    try {
      const wt = w.getReportMeta ? w.getReportMeta(Z) : (w.reportMeta || {})[Z];
      if (wt) {
        E.value = wt, F.value = !1;
        return;
      }
    } catch {
    }
    const yt = j.includes("?") ? "&" : "?";
    try {
      const wt = await ln(j + yt + "format=meta", {}, w);
      if (rt !== ft) return;
      if (typeof wt == "string") {
        et.value = j;
        return;
      }
      E.value = wt;
      try {
        w.setReportMeta(Z, wt);
      } catch {
      }
    } catch (wt) {
      if (rt !== ft) return;
      wt && wt.status === 404 ? et.value = j : H.value = wt;
    } finally {
      rt === ft && (F.value = !1);
    }
  }
  return Kn(c, W, { immediate: !0 }), { meta: E, loading: F, error: H, htmlFallback: et, reload: W };
}
async function zf(w, c) {
  if (!c) return {};
  if (w && w.preferences && w.preferences[c])
    return w.preferences[c];
  try {
    const E = zo();
    if (E && E.preferences && typeof E.preferences == "object")
      return E.preferences;
  } catch {
  }
  return {};
}
function hs(w) {
  const c = mf(), E = Rn(), F = At(() => c.fullPath), {
    meta: H,
    loading: et,
    error: ft,
    htmlFallback: J,
    reload: W
  } = Af(E, F), j = Kr(null), Z = pe(!1);
  async function rt() {
    const mt = c.meta.reportKey;
    if (!mt) {
      j.value = null;
      return;
    }
    const xt = zo();
    if (xt && Object.prototype.hasOwnProperty.call(xt, "preferences")) {
      j.value = xt.preferences || {}, Z.value = !1;
      try {
        Ef();
      } catch {
      }
      return;
    }
    Z.value = !0;
    try {
      j.value = await zf(E, mt);
    } finally {
      Z.value = !1;
    }
  }
  Kn(F, rt, { immediate: !0 });
  const dt = At(() => E.prefix + c.path), yt = At(() => c.fullPath.slice(c.path.length)), wt = At(() => {
    const mt = H.value;
    if (!mt || Z.value) return null;
    const xt = j.value || {};
    return { ...mt, preferences: xt, favorites: xt.favorites || {} };
  }), Ft = At(
    () => !!J.value || !!wt.value && !w.includes(wt.value.report_type)
  );
  return Kn(
    () => H.value,
    (mt) => {
      mt && mt.title && E.pushCrumb(mt.title, c.fullPath);
    }
  ), { meta: wt, loading: et, error: ft, isNotFound: Ft, reload: W, origin: dt, search: yt, route: c };
}
function ds(w) {
  if (typeof w != "string") return null;
  const c = w.trim();
  return !c || !c.includes(".") ? null : c;
}
function Xh(w, c, E = !1) {
  if (E) return !0;
  const F = ds(c);
  return !F || !Array.isArray(w) || w.length === 0 ? !1 : w.includes(F);
}
function Wh(w = null) {
  const c = w || Rn(), E = At(
    () => {
      var W;
      return Array.isArray((W = c.user) == null ? void 0 : W.permissions) ? c.user.permissions : [];
    }
  ), F = At(() => {
    var W;
    return !!((W = c.user) != null && W.is_superuser);
  }), H = At(() => new Set(E.value));
  function et(W) {
    if (F.value) return !0;
    const j = ds(W);
    return j ? H.value.has(j) : !1;
  }
  function ft(W) {
    return F.value ? !0 : Array.isArray(W) ? W.some((j) => et(j)) : et(W);
  }
  function J(W) {
    return F.value ? !0 : Array.isArray(W) ? W.every((j) => et(j)) : et(W);
  }
  return { hasPerm: et, hasAnyPerm: ft, hasAllPerms: J, isSuperuser: F, permissions: E };
}
const Nf = Symbol("frepple.pivotRenderer"), Tf = Symbol("frepple.formatterCreator"), Rf = Symbol("frepple.treeCreator");
function Zh(w) {
  return ti(w, null) ?? null;
}
function Qh(w) {
  if (w)
    try {
      if (typeof w.matches == "function" && w.matches("#graph,[data-d3-single]"))
        return w;
      if (typeof w.querySelector == "function") {
        const c = w.querySelector("#graph,[data-d3-single]");
        if (c) return c;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function No() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Kh(w, c, E) {
  const F = No();
  let H = 0, et = 0;
  if (w && (H = w.clientWidth || 0, et = w.clientHeight || 0), (!H || !et) && F)
    try {
      !H && c && (H = F(c).width() || 0), !et && E && (et = F(E).height() || 0);
    } catch {
    }
  return { width: H, height: et };
}
function Jh(w, c) {
  if (w && typeof w.querySelector == "function") {
    const F = w.querySelector(c);
    if (F && F.clientWidth) return F.clientWidth;
    if (w.clientWidth) return w.clientWidth;
  }
  const E = No();
  if (E)
    try {
      const F = E(c).width();
      if (F) return F;
    } catch {
    }
  return 0;
}
function td({ hostEl: w, singleEl: c, single: E }) {
  if (E) return c ? [c] : [];
  const F = No(), H = w || (typeof document < "u" ? document : null);
  if (F && H)
    try {
      if (H === document) return F("#grid").find(".graph").toArray();
      const et = F(H).find(".graph").toArray();
      if (et.length) return et;
    } catch {
    }
  return H && typeof H.querySelectorAll == "function" ? Array.from(H.querySelectorAll(".graph")) : [];
}
function ed(w) {
  const c = w || (typeof document < "u" ? document : null);
  if (!(!c || typeof c.querySelectorAll != "function"))
    try {
      c.querySelectorAll("svg").forEach((E) => E.remove());
    } catch {
    }
}
function ni(w) {
  const c = w && w.preferences || {}, E = c.favorites || w && w.favorites || {};
  return c.favorites = E, window.preferences = c, window.favorites = c.favorites, { preferences: c, favorites: c.favorites };
}
function nd(w, c, E = {}, F = 8e3) {
  return new Promise((H, et) => {
    const ft = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let J = null;
    function W(j) {
      const Z = j && j.detail ? j.detail : {};
      Z.requestId === ft && (J && clearTimeout(J), document.removeEventListener(c, W), Z.ok ? H(Z) : et(new Error(Z.error || `widget ${w} failed`)));
    }
    document.addEventListener(c, W), J = setTimeout(() => {
      document.removeEventListener(c, W), et(new Error(`widget ${w} timed out`));
    }, F), document.dispatchEvent(
      new CustomEvent(w, { detail: { ...E, requestId: ft } })
    );
  });
}
const Lf = { class: "row mt-3" }, Pf = { class: "col" }, qf = { style: { position: "relative" } }, Df = { class: "col-auto d-flex ms-auto" }, $f = { key: 0 }, Ff = ["data-pk", "data-model"], If = { key: 1 }, Of = ["href"], Bf = {
  key: 0,
  class: "row"
}, Uf = {
  id: "tabs",
  class: "col-auto form-inline ms-auto mb-1"
}, jf = { class: "nav nav-tabs" }, Hf = ["href", "target", "onClick"], ps = {
  __name: "DetailHeader",
  props: {
    meta: { type: Object, required: !0 }
  },
  setup(w) {
    const c = w, E = ls(), F = Rn(), H = At(() => {
      const mt = gt(c.meta.title || ""), xt = gt(c.meta.post_title || "");
      return mt && xt ? `${mt}: ${xt}` : xt || mt || "";
    }), et = At(() => c.meta.help_url), ft = At(() => c.meta.tabs || []), J = At(
      () => Array.isArray(c.meta.args) && c.meta.args.length > 0
    ), W = At(
      () => c.meta.model ? `${c.meta.model.app_label}.${c.meta.model.model_name}` : ""
    ), j = At(() => c.meta.object_id || ""), Z = At(
      () => J.value && !!j.value && !!W.value
    ), rt = At(() => c.meta.following === !0), dt = /* @__PURE__ */ new Set(["edit", "messages"]);
    function yt(mt) {
      return !(!mt || dt.has(mt.name));
    }
    function wt(mt) {
      if (!mt) return null;
      try {
        const xt = F.prefix || "";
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
      return Q(), K(Te, null, [
        X("div", Lf, [
          X("div", Pf, [
            X("h1", qf, [
              ge(Xt(H.value), 1),
              X("small", null, [
                Vt(mt.$slots, "filter"),
                xt[0] || (xt[0] = ge("   ", -1)),
                xt[1] || (xt[1] = X("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          X("div", Df, [
            Z.value ? (Q(), K("h1", $f, [
              zt((Q(), K("button", {
                class: "btn btn-sm btn-primary text-capitalize",
                "data-pk": j.value,
                "data-model": W.value,
                onclick: "window.follow && window.follow.get(event, this)",
                "data-bs-placement": "left"
              }, [
                ge(Xt(rt.value ? $(gt)($(it)("Following")) : $(gt)($(it)("Follow"))), 1)
              ], 8, Ff)), [
                [
                  B,
                  $(gt)(
                    $(it)("Get a notification in your inbox when there is activity")
                  )
                ]
              ])
            ])) : Dt("", !0),
            et.value ? (Q(), K("h1", If, [
              zt((Q(), K("a", {
                class: "ms-1",
                href: "/static/doc/" + et.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...xt[2] || (xt[2] = [
                X("span", { class: "fa fa-question" }, null, -1)
              ])], 8, Of)), [
                [B, $(gt)($(it)("help"))]
              ])
            ])) : Dt("", !0)
          ])
        ]),
        ft.value.length ? (Q(), K("div", Bf, [
          X("div", Uf, [
            X("ul", jf, [
              (Q(!0), K(Te, null, as(ft.value, (qt) => (Q(), K("li", {
                key: qt.name,
                class: "nav-item"
              }, [
                X("a", {
                  class: _o(["nav-link text-reset", { active: qt.active }]),
                  href: qt.url,
                  target: yt(qt) ? void 0 : "_self",
                  onClick: (It) => Ft(It, qt)
                }, Xt(qt.label), 11, Hf)
              ]))), 128))
            ])
          ])
        ])) : Dt("", !0)
      ], 64);
    };
  }
}, Gf = {
  key: 0,
  id: "filterform"
}, Yf = { class: "input-group d-inline-flex w-auto" }, Vf = ["placeholder"], Xf = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, Wf = ["innerHTML"], Zf = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Qf = { class: "row" }, Kf = {
  id: "save_undo",
  class: "col-auto"
}, Jf = { class: "d-inline-block me-1" }, th = ["innerHTML"], eh = { class: "d-inline-block me-1" }, nh = ["innerHTML"], rh = ["value"], ih = ["name"], oh = { class: "dropdown d-inline" }, ah = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, uh = {
  class: "dropdown-menu",
  id: "actionsul"
}, sh = ["name", "onClick"], lh = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, ch = { class: "d-inline-block" }, fh = { class: "d-inline-block" }, hh = { class: "d-inline-block" }, dh = { style: { "text-align": "center" } }, ph = {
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
  setup(w, { emit: c }) {
    const E = w, F = c, H = Rn(), et = ti(Rf, null), ft = ti(Tf, null), J = pe(null), W = At(() => E.meta.report || {}), j = At(() => E.meta.preferences || {}), Z = At(() => W.value.variableheight !== !1), rt = At(
      () => !!W.value.height && (!Z.value || !j.value.details || j.value.details === "bottom")
    ), dt = At(() => E.meta.permissions || {}), yt = At(() => E.meta.actions || []), wt = At(() => {
      const Y = E.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(Y).sort().map(
        (pt) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${pt}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${gt(it("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let Ft = null, mt = null;
    const xt = pe(!1);
    let B = 0, qt = 0, It = null;
    const bt = pe(null), ke = At(
      () => !!(bt.value && bt.value.zoom)
    );
    function me() {
      const Y = E.search && E.search.length > 0;
      return E.origin + (Y ? E.search + "&format=json" : "?format=json");
    }
    function ue() {
      const Y = E.meta.colmodel || "";
      return Y.trim() ? new Function("return [" + Y + "];")() : [];
    }
    function ve() {
      var Y;
      window.reportkey = E.meta.reportkey, yo({
        timebuckets: E.meta.timebuckets || [],
        formatNumber: (Y = window.grid) == null ? void 0 : Y.formatNumber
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
      if (W.value.isTreeView && typeof et == "function" && (bt.value = et({
        prefix: H.prefix,
        t: it,
        d3: Yt,
        graph: cn
      }), bt.value && bt.value.globals && Object.assign(window, bt.value.globals)), typeof ft == "function") {
        const U = ft({
          prefix: H.prefix,
          t: it
        });
        U && U.globals && Object.assign(window, U.globals);
      }
    }
    function jt() {
      const Y = window.jQuery, U = W.value.editable && dt.value.haschangeperm, pt = W.value.editable && W.value.multiselect && !E.meta.is_popup && dt.value.hasaddperm, _t = {
        url: me(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(ht) {
          try {
            ht && H.menuVersion != null && ht.setRequestHeader("X-Menu-Version", String(H.menuVersion));
          } catch {
          }
        },
        colModel: ue(),
        rowNum: E.meta.pagesize,
        rowList: [
          `${E.meta.pagesize}:${E.meta.pagesize}`,
          `${5 * E.meta.pagesize}:${5 * E.meta.pagesize}`,
          `${10 * E.meta.pagesize}:${10 * E.meta.pagesize}`,
          `9999999:${it("All")}`
        ],
        autoencode: !0,
        pager: W.value.isTreeView ? null : "#gridpager",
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
          W.value.isTreeView && window.gantt && window.gantt.redraw && window.gantt.redraw(), window.grid.saveColumnConfiguration();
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
          ht.status === 200 ? (Y("#curerror").html(it("Warning: no data found")), Y("#grid").clearGridData()) : Y("#curerror").html(
            it("Error") + ":&nbsp;" + ht.status + "&nbsp;" + ht.statusText
          );
        },
        loadComplete: function(ht) {
          try {
            ht && ht.meta && H.setReportMeta(E.origin + E.search, ht.meta);
          } catch {
          }
          try {
            ht && ht.preferences && (H.preferences = {
              ...H.preferences || {},
              [E.meta.reportkey]: ht.preferences
            }, ni({
              preferences: ht.preferences,
              favorites: ht.preferences.favorites || {}
            }));
          } catch {
          }
          try {
            H.syncMenu && H.syncMenu(ht);
          } catch {
          }
          E.meta.message_when_empty && (Y("#grid_empty_message").remove(), ht.records === 0 && Y(this).getGridParam("postData").filters === void 0 && Y(this).parent().append(
            `<div id="grid_empty_message" style="text-align:center; margin-top:5em">${E.meta.message_when_empty}</div>`
          )), Y("#curerror").html(""), bt.value && fs(bt.value, ht), window.upload.restoreSelection(), F("grid-data", ht || null);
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
        height: W.value.height && (!Z.value || !j.value.details || j.value.details === "bottom") ? j.value.height ? Math.max(150, j.value.height) : W.value.height : Math.max(
          150,
          Y(window).height() - Y("#grid").offset().top - (W.value.heightmargin || 85)
        )
      };
      E.meta.is_popup ? _t.onSelectRow = window.grid.setSelectedRow : U ? (_t.cellEdit = !0, _t.cellsubmit = "clientArray", _t.editurl = E.origin, _t.afterEditCell = window.grid.afterEditCell, _t.beforeSaveCell = window.upload.select) : (_t.onSelectRow = null, _t.singleSelectClickMode = "toggle", _t.multiselect = !1), pt && (_t.multiselect = !0, _t.multiboxonly = !1, _t.noCellSelection = !0, _t.onSelectRow = function() {
        const ht = Y(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(ht.length), F("row-selected", ht);
      }, _t.onSelectAll = function(ht, Mt) {
        F("row-selected", Mt ? ht || [] : []);
      }, _t.formatCell = function(ht, Mt, Ye, gn, Ve) {
        return window.editrow = gn, window.editcol = Ve, Ye;
      }, _t.beforeSelectRow = Wt), E.meta.filters && (_t.postData = { filters: JSON.stringify(E.meta.filters) }), W.value.isTreeView && Object.assign(_t, {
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
      }), Y("#grid").jqGrid(_t), W.value.frozenColumns > 0 && Y("#grid").jqGrid("setFrozenColumns"), W.value.multiselect && !E.meta.is_popup && Y("#cb_grid.cbox").click(window.grid.markAllRows), U && Y("th").bindFirst("click", window.upload.validateSort);
      const Le = Y("#curfilter");
      window.grid.getFilterGroup(Y("#grid"), window.initialfilter, !0, Le);
    }
    function Wt(Y, U) {
      const pt = window.jQuery(this), _t = this.rows, Le = pt.jqGrid("getGridParam", "selrow");
      if (!U.shiftKey && !U.ctrlKey && !U.target.matches('[type="checkbox"]') && pt.jqGrid("resetSelection"), !U.shiftKey || !Le) return !0;
      const ht = _t.namedItem(Le), Mt = _t.namedItem(Y), Ye = pt.jqGrid("getGridParam", "selarrrow"), gn = ht.rowIndex, Ve = Mt.rowIndex;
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
    function dn(Y) {
      window.jQuery("#actions").val(Y), window.jQuery("#actions1 span").text(Y), window.grid.runAction(Y);
    }
    function Re() {
      window.grid.showCopy();
    }
    function Tt() {
      window.grid.showUpdate(E.origin);
    }
    function tt() {
      window.grid.showDelete(E.origin);
    }
    function ot() {
      H.showTimeBuckets();
    }
    function St() {
      window.grid.showExport(!0, E.meta.scenario_permissions);
    }
    function at() {
      window.grid.showCustomize(!1);
    }
    function ut() {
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
    function ii(Y) {
      window.grid.showFieldList(Y.target);
    }
    function pn(Y) {
      window.grid.keyDownSearch(Y);
    }
    function _e() {
      const Y = E.meta.model;
      Y && (window.location.href = `${H.prefix}/data/${Y.app_label}/${Y.model_name}/add/`);
    }
    function Ln() {
      const Y = window.jQuery, U = document.getElementById("content-main");
      U && (Ft = new ResizeObserver(() => {
        Y("#grid").setGridWidth(Y("#content-main").width());
      }), Ft.observe(U), mt = () => {
        let pt = Y(window).height() - Y("#grid").offset().top - 63;
        pt < 150 && (pt = 150), Y("#grid").setGridWidth(Y("#content-main").width()), W.value.height || Y("#grid").setGridHeight(pt);
      }, Y(window).bind("resize", mt));
    }
    function Pn(Y) {
      if (rt.value) {
        xt.value = !0, B = Y.clientY, It = document.getElementById("content-main"), qt = It ? It.getBoundingClientRect().height : 0;
        try {
          Y.target.setPointerCapture(Y.pointerId);
        } catch {
        }
      }
    }
    function Ge(Y) {
      var _t;
      if (!xt.value || !It) return;
      const U = Math.max(
        150,
        qt + (Y.clientY - B)
      );
      It.style.height = U + "px";
      const pt = (_t = window.jQuery) == null ? void 0 : _t.call(window, "#grid");
      pt && typeof pt.setGridHeight == "function" && pt.setGridHeight(U - 52);
    }
    function vt() {
      var Y, U;
      if (xt.value) {
        xt.value = !1, It = null;
        try {
          (U = (Y = window.grid) == null ? void 0 : Y.saveColumnConfiguration) == null || U.call(Y);
        } catch {
        }
      }
    }
    function qn() {
      if (!dt.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable())
        return;
      const Y = window.jQuery;
      Y("#content-main").on("dragover", function(U) {
        if (U.originalEvent.dataTransfer.types)
          for (const pt of U.originalEvent.dataTransfer.types)
            pt === "Files" && (Y("#content-main").addClass("dropfile"), U.stopPropagation(), U.preventDefault());
      }).on("dragleave", function(U) {
        Y("#content-main").removeClass("dropfile"), U.stopPropagation(), U.preventDefault();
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
      Ln(), qn(), window.addEventListener("pointermove", Ge), window.addEventListener("pointerup", vt), F("grid-ready");
    }), xo(() => {
      const Y = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const U of window.gridTooltipList)
          U && typeof U.dispose == "function" && U.dispose();
        window.gridTooltipList = [];
      }
      try {
        Ao(bt.value, J.value);
      } catch {
      }
      bt.value = null, Ft && (Ft.disconnect(), Ft = null), window.removeEventListener("pointermove", Ge), window.removeEventListener("pointerup", vt), mt && (Y(window).unbind("resize", mt), mt = null);
      try {
        Y("#grid").data("jqGrid") && Y("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (Y, U) => {
      const pt = ri("tooltip");
      return Q(), K("div", {
        ref_key: "rootEl",
        ref: J
      }, [
        us(ps, { meta: w.meta }, {
          filter: Ue(() => [
            U[3] || (U[3] = ge(" ", -1)),
            W.value.filterable ? (Q(), K("span", Gf, [
              U[1] || (U[1] = X("span", { id: "curfilter" }, null, -1)),
              U[2] || (U[2] = ge("   ", -1)),
              X("div", Yf, [
                X("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: $(it)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: ii,
                  onKeydown: pn
                }, null, 40, Vf),
                zt((Q(), K("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: He
                }, [...U[0] || (U[0] = [
                  X("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [pt, $(it)("Filter editor")]
                ]),
                zt((Q(), K("span", Xf, [
                  X("span", { innerHTML: wt.value }, null, 8, Wf)
                ])), [
                  [
                    pt,
                    $(gt)($(it)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              zt((Q(), K("div", Zf, [
                X("div", null, [
                  X("i", {
                    id: "resetfilter",
                    onClick: je,
                    class: "fa fa-times fs-6"
                  })
                ])
              ])), [
                [pt, $(gt)($(it)("clear filters"))]
              ])
            ])) : Dt("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        X("div", Qf, [
          X("div", Kf, [
            Vt(Y.$slots, "save_undo_buttons", {}, () => [
              !W.value.is_popup && W.value.editable && dt.value.haschangeperm ? (Q(), K(Te, { key: 0 }, [
                zt((Q(), K("span", Jf, [
                  X("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "save",
                    onClick: fn,
                    innerHTML: $(gt)($(it)("Save"))
                  }, null, 8, th)
                ])), [
                  [pt, $(gt)($(it)("save changes"))]
                ]),
                zt((Q(), K("span", eh, [
                  X("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "undo",
                    onClick: hn,
                    innerHTML: $(gt)($(it)("Undo"))
                  }, null, 8, nh)
                ])), [
                  [pt, $(gt)($(it)("undo changes"))]
                ]),
                yt.value.length ? (Q(), K(Te, { key: 0 }, [
                  yt.value.length === 1 ? (Q(), K(Te, { key: 0 }, [
                    X("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: yt.value[0].name
                    }, null, 8, rh),
                    X("button", {
                      class: "btn btn-primary me-1",
                      disabled: "",
                      id: "actions1",
                      name: yt.value[0].name
                    }, Xt($(gt)(yt.value[0].label)), 9, ih)
                  ], 64)) : (Q(), K(Te, { key: 1 }, [
                    U[4] || (U[4] = X("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: ""
                    }, null, -1)),
                    X("div", oh, [
                      X("button", ah, [
                        X("span", null, Xt($(gt)($(it)("select action"))), 1)
                      ]),
                      X("ul", uh, [
                        (Q(!0), K(Te, null, as(yt.value, (_t) => (Q(), K("li", {
                          key: _t.name
                        }, [
                          X("a", {
                            class: "dropdown-item",
                            name: _t.name,
                            onClick: ko((Le) => dn(_t.name), ["prevent"])
                          }, Xt($(gt)(_t.label)), 9, sh)
                        ]))), 128))
                      ])
                    ])
                  ], 64))
                ], 64)) : Dt("", !0)
              ], 64)) : Dt("", !0)
            ])
          ]),
          X("div", lh, [
            Vt(Y.$slots, "toolicons", {}, () => [
              dt.value.hasaddperm ? zt((Q(), K("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                onClick: _e,
                "data-bs-placement": "top"
              }, [...U[5] || (U[5] = [
                X("span", { class: "fa fa-plus" }, null, -1)
              ])])), [
                [pt, $(it)("Create new object")]
              ]) : Dt("", !0),
              zt((Q(), K("span", ch, [
                dt.value.hasaddperm && !W.value.is_popup && W.value.canDuplicate ? (Q(), K("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  disabled: "",
                  id: "copy_selected",
                  onClick: Re,
                  "data-bs-placement": "top"
                }, [...U[6] || (U[6] = [
                  X("span", { class: "fa fa-copy" }, null, -1)
                ])])) : Dt("", !0)
              ])), [
                [pt, $(gt)($(it)("Copy selected objects"))]
              ]),
              zt((Q(), K("span", fh, [
                dt.value.haschangeperm && !W.value.is_popup ? (Q(), K("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "edit_selected",
                  disabled: "",
                  onClick: Tt,
                  "data-bs-placement": "top"
                }, [...U[7] || (U[7] = [
                  X("span", { class: "fa fa-edit" }, null, -1)
                ])])) : Dt("", !0)
              ])), [
                [pt, $(it)("Update objects")]
              ]),
              zt((Q(), K("span", hh, [
                dt.value.hasdeleteperm && !W.value.is_popup ? (Q(), K("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "delete_selected",
                  disabled: "",
                  "data-bs-placement": "top",
                  onClick: tt
                }, [...U[8] || (U[8] = [
                  X("span", { class: "fa fa-minus" }, null, -1)
                ])])) : Dt("", !0)
              ])), [
                [pt, $(gt)($(it)("Delete selected objects"))]
              ]),
              W.value.hasTimeBuckets ? zt((Q(), K("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: ot,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...U[9] || (U[9] = [
                X("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [pt, $(gt)($(it)("set time horizon"))]
              ]) : Dt("", !0),
              dt.value.hasaddperm ? zt((Q(), K("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                id: "csvimport",
                "data-bs-placement": "top",
                onClick: Kt
              }, [...U[10] || (U[10] = [
                X("span", { class: "fa fa-arrow-up" }, null, -1)
              ])])), [
                [pt, $(gt)($(it)("Import CSV or Excel file"))]
              ]) : Dt("", !0),
              zt((Q(), K("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: St,
                "data-bs-placement": "top"
              }, [...U[11] || (U[11] = [
                X("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [pt, $(gt)($(it)("export as CSV or Excel file"))]
              ]),
              zt((Q(), K("button", {
                id: "customize",
                class: "btn btn-sm btn-primary me-1",
                onClick: at,
                "data-bs-placement": "top"
              }, [...U[12] || (U[12] = [
                X("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [pt, $(gt)($(it)("customize"))]
              ]),
              ke.value ? (Q(), K(Te, { key: 3 }, [
                zt((Q(), K("button", {
                  id: "zoomin",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: ut,
                  "data-bs-placement": "top"
                }, [...U[13] || (U[13] = [
                  X("span", { class: "fa fa-search-plus" }, null, -1)
                ])])), [
                  [pt, $(gt)($(it)("zoom in"))]
                ]),
                zt((Q(), K("button", {
                  id: "zoomout",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: Rt,
                  "data-bs-placement": "top"
                }, [...U[14] || (U[14] = [
                  X("span", { class: "fa fa-search-minus" }, null, -1)
                ])])), [
                  [pt, $(gt)($(it)("zoom out"))]
                ])
              ], 64)) : Dt("", !0)
            ]),
            Vt(Y.$slots, "toolicons-extra")
          ])
        ]),
        Vt(Y.$slots, "before-table"),
        U[15] || (U[15] = X("div", {
          class: "row",
          id: "main-row",
          style: { "text-align": "center" }
        }, [
          X("div", {
            id: "content-main",
            class: "col",
            style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
          }, [
            X("table", {
              id: "grid",
              class: "table table-striped",
              style: { "background-color": "white" }
            }),
            X("div", { id: "gridpager" })
          ])
        ], -1)),
        Vt(Y.$slots, "after_table"),
        X("div", dh, [
          X("span", {
            id: "resize-handle",
            class: "fa fa-bars handle",
            style: ss({
              display: rt.value ? "inline-block" : "none",
              touchAction: "none",
              cursor: "ns-resize"
            }),
            onPointerdown: Pn
          }, null, 36)
        ])
      ], 512);
    };
  }
}, gh = {
  key: 0,
  id: "filterform"
}, mh = { class: "input-group d-inline-flex w-auto" }, vh = ["placeholder"], _h = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, yh = ["innerHTML"], wh = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, bh = { class: "row" }, Mh = {
  id: "save_undo",
  class: "col-auto"
}, xh = { class: "d-inline-block me-1" }, kh = ["innerHTML"], Sh = { class: "d-inline-block me-1" }, Ch = ["innerHTML"], Eh = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, Ah = {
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
  setup(w) {
    const c = w, E = Rn(), F = ls(), H = ti(Nf, null), et = pe(null), ft = pe(null), J = At(() => c.meta.report || {}), W = At(() => c.meta.permissions || {}), j = At(() => c.meta.mode || "table"), Z = At(
      () => Array.isArray(c.meta.args) && c.meta.args.length > 0
    );
    let rt = null, dt = null;
    const yt = At(() => {
      const tt = c.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(tt).sort().map(
        (St) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${St}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${gt(it("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function wt() {
      const tt = c.search && c.search.length > 0;
      return c.origin + (tt ? c.search + "&format=json" : "?format=json");
    }
    function Ft(tt, ot) {
      return !tt || !tt.trim() ? ot : new Function("return [" + tt + "];")();
    }
    function mt(tt, ot) {
      return !tt || !tt.trim() ? ot : new Function("return (" + tt + ");")();
    }
    function xt() {
      const tt = Ft(c.meta.colmodel, []), ot = c.meta.preferences || {};
      if (j.value === "graph")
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
      for (const at of c.meta.timebuckets || [])
        St.push({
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
          formatter: (ut, Rt, Kt) => rt ? rt.crosses(ut, Rt, Kt) : ut,
          search: !1,
          title: !1,
          headerTitle: at.header
        });
      return St;
    }
    function B() {
      var ut;
      window.reportkey = c.meta.reportkey, ni(c.meta), window.initialfilter = c.meta.filters || void 0, window.default_sort = c.meta.default_sort || "", window.currency = "";
      const tt = mt(
        c.meta.cross_list ? "[" + c.meta.cross_list + "]" : "",
        []
      ), ot = mt(c.meta.cross_idx, []), St = c.meta.timebuckets || [];
      window.cross = tt, window.cross_idx = ot, window.timebuckets = St, yo({
        timebuckets: St,
        formatNumber: (ut = window.grid) == null ? void 0 : ut.formatNumber
      });
      const at = {
        prefix: E.prefix,
        t: it,
        dateStyleWithHours: !!c.meta.date_style_with_hours,
        mode: c.meta.mode || "table",
        store: E,
        extra: c.meta.extra || {},
        d3: Yt,
        graph: cn
      };
      rt = cs(
        (Rt) => H ? H(Rt, c.meta) : null,
        at
      ), rt && (rt.init(tt, ot, St), typeof rt.installGlobals == "function" && rt.installGlobals());
    }
    function qt() {
      const tt = window.jQuery, ot = J.value.editable && W.value.haschangeperm, St = Z.value || j.value === "graph", at = {
        url: wt(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(ut) {
          try {
            ut && E.menuVersion != null && ut.setRequestHeader("X-Menu-Version", String(E.menuVersion));
          } catch {
          }
        },
        colModel: xt(),
        rowNum: c.meta.pagesize,
        rowList: [
          `${c.meta.pagesize}:${c.meta.pagesize}`,
          `${5 * c.meta.pagesize}:${5 * c.meta.pagesize}`,
          `${10 * c.meta.pagesize}:${10 * c.meta.pagesize}`,
          `9999999:${it("All")}`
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
        shrinkToFit: j.value !== "table",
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
          tt("#load_grid").show(), ut.status === 200 ? (tt("#curerror").html(it("Warning: no data found")), tt("#grid").clearGridData()) : tt("#curerror").html(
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
        height: J.value.height ? J.value.height : Math.max(
          150,
          tt(window).height() - tt("#grid").offset().top - J.value.heightmargin
        )
      };
      ot ? (at.cellsubmit = "clientArray", at.editurl = c.origin, at.beforeSaveCell = window.upload.select) : (at.onSelectRow = function() {
        tt(this).resetSelection();
      }, at.formatCell = function(ut, Rt, Kt, je, He) {
        return window.editrow = je, window.editcol = He, Kt;
      }), c.meta.filters && (at.postData = { filters: JSON.stringify(c.meta.filters) }, at.search = !0), St && rt ? at.loadComplete = (ut) => {
        try {
          ut && ut.meta && E.setReportMeta(c.origin + c.search, ut.meta);
        } catch {
        }
        try {
          ut && ut.preferences && (E.preferences = {
            ...E.preferences || {},
            [c.meta.reportkey]: ut.preferences
          }, ni({
            preferences: ut.preferences,
            favorites: ut.preferences.favorites || {}
          }));
        } catch {
        }
        try {
          E.syncMenu && E.syncMenu(ut);
        } catch {
        }
        try {
          Eo(rt, et.value, ut);
        } catch (Rt) {
          console.error("Failed to draw pivot graphs", Rt);
        }
      } : at.loadComplete = (ut) => {
        try {
          E.syncMenu && E.syncMenu(ut);
        } catch {
        }
      }, tt("#grid").jqGrid(at), j.value === "table" && tt("#grid").jqGrid("setFrozenColumns"), c.meta.filters && window.grid.getFilterGroup(
        tt("#grid"),
        c.meta.filters,
        !0,
        tt("#curfilter")
      ), ot && tt("th").bindFirst("click", window.upload.validateSort);
    }
    function It(tt) {
      const ot = (c.search || "").replace(/[?&]mode=(table|graph)/, ""), St = `${ot}${ot.length ? "&" : "?"}mode=${tt}`;
      F.push(F.currentRoute.value.path + St);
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
      window.grid.showExport(!1, c.meta.scenario_permissions);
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
    function hn(tt) {
      window.grid.showFieldList(tt.target);
    }
    function dn(tt) {
      window.grid.keyDownSearch(tt);
    }
    bo(async () => {
      if (await Mo(), B(), Z.value && Re(), qt(), J.value.height) {
        const tt = window.jQuery;
        tt("#grid").gridResize({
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
      var at, ut;
      const tt = window.jQuery, ot = ft.value || (((ut = (at = et.value) == null ? void 0 : at.querySelector) == null ? void 0 : ut.call(at, "#graph")) ?? document.getElementById("graph"));
      if (!ot) return;
      try {
        if (rt && typeof rt.singleSize == "function") {
          const Rt = rt.singleSize(ot, { mode: j.value });
          if (Rt && Rt.width > 0 && Rt.height > 0) {
            tt(ot).width(Rt.width).height(Rt.height);
            return;
          }
        }
      } catch {
      }
      const St = tt(window).height();
      tt(ot).width(tt(window).width() - 60).height(
        St > 800 || St < 550 ? j.value === "graph" ? 360 : 400 : St - 450
      );
    }
    function Tt() {
      const tt = window.jQuery;
      (Z.value || j.value === "graph") && tt("#grid").jqGrid("getGridParam", "width") !== tt("#content-main").width() && (Re(), clearTimeout(dt), dt = setTimeout(() => tt("#grid").trigger("reloadGrid"), 200)), tt("#grid").setGridWidth(tt("#content-main").width());
    }
    return xo(() => {
      const tt = window.jQuery;
      if (window.removeEventListener("resize", Tt), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const ot of window.pivotTooltipList)
          ot && typeof ot.dispose == "function" && ot.dispose();
        window.pivotTooltipList = [];
      }
      try {
        Ao(rt, et.value);
      } catch {
      }
      rt = null, yo();
      try {
        tt("#grid").data("jqGrid") && tt("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (tt, ot) => {
      const St = ri("tooltip");
      return Q(), K("div", {
        ref_key: "rootEl",
        ref: et
      }, [
        us(ps, { meta: w.meta }, {
          filter: Ue(() => [
            J.value.filterable && !Z.value ? (Q(), K("span", gh, [
              ot[3] || (ot[3] = X("span", { id: "curfilter" }, null, -1)),
              ot[4] || (ot[4] = ge("   ", -1)),
              X("div", mh, [
                X("input", {
                  id: "addsearch",
                  class: "form-control",
                  placeholder: $(it)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: hn,
                  onKeydown: dn
                }, null, 40, vh),
                zt((Q(), K("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: fn
                }, [...ot[2] || (ot[2] = [
                  X("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [St, $(it)("Filter editor")]
                ]),
                zt((Q(), K("span", _h, [
                  X("span", { innerHTML: yt.value }, null, 8, yh)
                ])), [
                  [
                    St,
                    $(gt)($(it)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              zt((Q(), K("div", wh, [
                X("div", null, [
                  X("i", {
                    id: "resetfilter",
                    onClick: Wt,
                    class: "fa fa-times fs-6"
                  })
                ])
              ])), [
                [St, $(gt)($(it)("clear filters"))]
              ])
            ])) : Dt("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        X("div", bh, [
          X("div", Mh, [
            !w.meta.is_popup && J.value.editable && W.value.haschangeperm ? (Q(), K(Te, { key: 0 }, [
              zt((Q(), K("span", xh, [
                X("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: bt,
                  innerHTML: $(gt)($(it)("Save"))
                }, null, 8, kh)
              ])), [
                [St, $(gt)($(it)("save changes"))]
              ]),
              zt((Q(), K("span", Sh, [
                X("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: ke,
                  innerHTML: $(gt)($(it)("Undo"))
                }, null, 8, Ch)
              ])), [
                [St, $(gt)($(it)("undo changes"))]
              ])
            ], 64)) : Dt("", !0)
          ]),
          X("div", Eh, [
            Vt(tt.$slots, "toolicons", {}, () => [
              J.value.hasTimeBuckets && !Z.value ? (Q(), K("div", Ah, [
                zt((Q(), K("button", {
                  "data-bs-placement": "top",
                  class: _o([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    j.value === "table" ? "active" : ""
                  ]),
                  type: "button",
                  id: "gridmode",
                  name: "mode",
                  onClick: ot[0] || (ot[0] = (at) => It("table"))
                }, [...ot[5] || (ot[5] = [
                  X("span", {
                    class: "fa fa-table fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [St, $(gt)($(it)("display table"))]
                ]),
                zt((Q(), K("button", {
                  "data-bs-placement": "top",
                  class: _o([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    j.value === "graph" ? "active" : ""
                  ]),
                  type: "button",
                  id: "graphmode",
                  name: "mode",
                  onClick: ot[1] || (ot[1] = (at) => It("graph"))
                }, [...ot[6] || (ot[6] = [
                  X("span", {
                    class: "fa fa-picture-o fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [St, $(gt)($(it)("display graph"))]
                ])
              ])) : Dt("", !0),
              J.value.hasTimeBuckets ? zt((Q(), K("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: me,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...ot[7] || (ot[7] = [
                X("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [St, $(gt)($(it)("set time horizon"))]
              ]) : Dt("", !0),
              J.value.editable && W.value.haschangeperm ? zt((Q(), K("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                onClick: jt,
                "data-bs-placement": "top"
              }, [...ot[8] || (ot[8] = [
                X("span", {
                  id: "csvimport",
                  class: "fa fa-arrow-up"
                }, null, -1)
              ])])), [
                [St, $(gt)($(it)("Import CSV or Excel file"))]
              ]) : Dt("", !0),
              zt((Q(), K("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: ue,
                "data-bs-placement": "top"
              }, [...ot[9] || (ot[9] = [
                X("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [St, $(gt)($(it)("export as CSV or Excel file"))]
              ]),
              zt((Q(), K("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: ve,
                "data-bs-placement": "top"
              }, [...ot[10] || (ot[10] = [
                X("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [St, $(gt)($(it)("customize"))]
              ])
            ]),
            Vt(tt.$slots, "toolicons-extra")
          ])
        ]),
        Z.value ? (Q(), K("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: ft,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : Dt("", !0),
        ot[11] || (ot[11] = gf('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ], 512);
    };
  }
}, Nh = { class: "row mt-3" }, Th = { class: "col" }, Rh = {
  key: 0,
  class: "col-auto d-flex ms-auto align-items-top"
}, Lh = ["href"], rd = {
  __name: "TitleRow",
  props: {
    title: { type: String, required: !0 },
    post_title: { type: String, default: "" },
    helpUrl: { type: String, default: "" }
  },
  setup(w) {
    return (c, E) => {
      const F = ri("tooltip");
      return Q(), K("div", Nh, [
        X("div", Th, [
          X("h1", null, [
            ge(Xt($(gt)(w.title)) + " " + Xt(w.post_title ? ": " + $(gt)(w.post_title) : "") + " ", 1),
            X("small", null, [
              Vt(c.$slots, "filter"),
              E[0] || (E[0] = ge("   ", -1)),
              E[1] || (E[1] = X("span", { id: "curerror" }, null, -1))
            ])
          ])
        ]),
        w.helpUrl ? (Q(), K("div", Rh, [
          X("h1", null, [
            zt((Q(), K("a", {
              class: "ms-1",
              href: `/static/doc/${w.helpUrl}`,
              target: "_blank",
              "data-bs-placement": "top",
              "data-bs-offset": "0,7"
            }, [...E[2] || (E[2] = [
              X("span", { class: "fa fa-question" }, null, -1)
            ])], 8, Lh)), [
              [F, $(gt)($(it)("Help"))]
            ])
          ])
        ])) : Dt("", !0)
      ]);
    };
  }
}, Ph = {
  key: 0,
  class: "alert alert-warning m-2",
  role: "alert"
}, id = {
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
  setup(w, { expose: c, emit: E }) {
    const F = w, H = E, { el: et, renderer: ft, error: J, mount: W, update: j, remount: Z } = Cf({
      factory: (rt) => F.factory(rt),
      rendererOptions: () => F.rendererOptions,
      data: () => F.data,
      mountArgs: () => F.mountArgs,
      autoResize: F.autoResize,
      onMount: (rt) => {
        H("mounted", rt), H("ready", rt);
      },
      onUpdate: (rt) => H("updated", rt)
    });
    return Kn(J, (rt) => {
      rt && H("error", rt);
    }), c({ el: et, renderer: ft, mount: W, update: j, remount: Z }), (rt, dt) => (Q(), K("div", {
      ref_key: "el",
      ref: et,
      class: "d3-chart",
      style: ss(w.style)
    }, [
      Vt(rt.$slots, "default"),
      $(J) ? (Q(), K("div", Ph, Xt($(it)("Chart could not be rendered.")), 1)) : Dt("", !0)
    ], 4));
  }
}, qh = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, Dh = ["href"], gs = {
  __name: "NotFound",
  setup(w) {
    const c = Rn(), E = At(() => c.base);
    return (F, H) => (Q(), K("div", qh, [
      ge(Xt($(it)("Page not found:")) + " " + Xt(F.$route.path) + ". ", 1),
      X("a", {
        href: E.value + "/",
        class: "text-decoration-underline ms-2"
      }, Xt($(it)("Back to dashboard")), 9, Dh)
    ]));
  }
}, $h = {
  key: 0,
  class: "text-center mt-5"
}, Fh = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, od = {
  __name: "GridReportView",
  setup(w) {
    const { meta: c, loading: E, error: F, isNotFound: H, reload: et, origin: ft, search: J } = hs(["grid", "pegging"]);
    return (W, j) => (Q(), K("div", null, [
      $(E) ? (Q(), K("div", $h, [...j[1] || (j[1] = [
        X("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : $(H) ? (Q(), ei(gs, { key: 1 })) : $(F) ? (Q(), K("div", Fh, [
        ge(Xt($(it)("Failed to load this report.")) + " ", 1),
        X("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: j[0] || (j[0] = ko((...Z) => $(et) && $(et)(...Z), ["prevent"]))
        }, Xt($(it)("Retry")), 1)
      ])) : $(c) ? (Q(), ei(ph, {
        key: 3,
        meta: $(c),
        origin: $(ft),
        search: $(J)
      }, {
        save_undo_buttons: Ue((Z) => [
          Vt(W.$slots, "save_undo_buttons", Nn(Tn(Z)))
        ]),
        toolicons: Ue((Z) => [
          Vt(W.$slots, "toolicons", Nn(Tn(Z)))
        ]),
        "toolicons-extra": Ue((Z) => [
          Vt(W.$slots, "toolicons-extra", Nn(Tn(Z)))
        ]),
        after_table: Ue((Z) => [
          Vt(W.$slots, "after_table", Nn(Tn(Z)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search"])) : Dt("", !0)
    ]));
  }
}, Ih = {
  key: 0,
  class: "text-center mt-5"
}, Oh = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, ad = {
  __name: "PivotReportView",
  setup(w) {
    const { meta: c, loading: E, error: F, isNotFound: H, reload: et, origin: ft, search: J } = hs(["pivot"]);
    return (W, j) => (Q(), K("div", null, [
      $(E) ? (Q(), K("div", Ih, [...j[1] || (j[1] = [
        X("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : $(H) ? (Q(), ei(gs, { key: 1 })) : $(F) ? (Q(), K("div", Oh, [
        ge(Xt($(it)("Failed to load this report.")) + " ", 1),
        X("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: j[0] || (j[0] = ko((...Z) => $(et) && $(et)(...Z), ["prevent"]))
        }, Xt($(it)("Retry")), 1)
      ])) : $(c) ? (Q(), ei(zh, {
        key: 3,
        meta: $(c),
        origin: $(ft),
        search: $(J)
      }, {
        toolicons: Ue((Z) => [
          Vt(W.$slots, "toolicons", Nn(Tn(Z)))
        ]),
        "toolicons-extra": Ue((Z) => [
          Vt(W.$slots, "toolicons-extra", Nn(Tn(Z)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search"])) : Dt("", !0)
    ]));
  }
};
export {
  id as D3Chart,
  ps as DetailHeader,
  Tf as FormatterCreatorKey,
  ph as FreppleGrid,
  zh as FrepplePivotGrid,
  od as GridReportView,
  gs as NotFound,
  Nf as PivotRendererKey,
  ad as PivotReportView,
  ts as THEME_BOOTSTRAP_ID,
  es as THEME_FONTS_ID,
  rd as TitleRow,
  Rf as TreeCreatorKey,
  ln as apiFetch,
  Gh as apiGet,
  yf as apiPost,
  rs as applyTheme,
  nd as callWidget,
  gt as capfirst,
  ed as clearScopedSvgs,
  Ef as consumeEmbeddedBootstrap,
  Yt as d3,
  zf as fetchReportPreferences,
  vf as getCsrfToken,
  zo as getEmbeddedBootstrap,
  cn as graph,
  Xh as hasPermissionInList,
  So as i18nVersion,
  Yh as interpolate,
  Kh as measureSingle,
  Jh as measureWidth,
  ds as normalizePermission,
  Hh as onJsonResponse,
  ni as publishPreferences,
  Vh as reloadCatalog,
  Qh as resolveSingleElement,
  td as resolveTargets,
  it as t,
  Cf as useD3Chart,
  Wh as usePermissions,
  Zh as useProvidedCreator,
  Af as useReportMeta,
  hs as useReportScreen,
  Rn as useSpaStore
};
