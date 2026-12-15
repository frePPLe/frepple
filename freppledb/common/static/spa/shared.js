import { defineStore as df } from "pinia";
import { ref as ae, shallowRef as Jr, onMounted as Mo, nextTick as xo, watch as Kn, toValue as Kr, onBeforeUnmount as ko, computed as zt, inject as ei, resolveDirective as ii, openBlock as Q, createElementBlock as K, Fragment as Te, createElementVNode as X, createTextVNode as ge, toDisplayString as Xt, renderSlot as Ut, withDirectives as At, unref as $, createCommentVNode as qt, renderList as us, normalizeClass as yo, createVNode as as, withCtx as Re, withModifiers as So, vShow as pf, normalizeStyle as ss, createStaticVNode as gf, createBlock as ni, normalizeProps as sn, guardReactiveProps as ln } from "vue";
import { useRoute as mf, useRouter as ls } from "vue-router";
function vf() {
  const w = "csrftoken=", c = decodeURIComponent(document.cookie);
  for (let E of c.split(";"))
    if (E = E.trim(), E.indexOf(w) === 0) return E.substring(w.length);
  return "";
}
const ti = [];
function Wh(w) {
  return typeof w == "function" && ti.push(w), () => {
    const c = ti.indexOf(w);
    c !== -1 && ti.splice(c, 1);
  };
}
function _f(w, c) {
  if (!(!w || typeof w != "object"))
    for (const E of ti.slice())
      try {
        E(w, c);
      } catch {
      }
}
async function cn(w, c = {}, E = null) {
  const G = (E && E.prefix || "") + w, et = (c.method || "GET").toUpperCase(), ft = {
    "X-Requested-With": "XMLHttpRequest",
    ...c.headers || {}
  };
  E && E.menuVersion != null && !ft["X-Menu-Version"] && (ft["X-Menu-Version"] = String(E.menuVersion)), c.body && !ft["Content-Type"] && typeof c.body == "string" && (ft["Content-Type"] = "application/json"), et !== "GET" && et !== "HEAD" && et !== "OPTIONS" && (ft["X-CSRFToken"] = vf());
  const J = await fetch(G, {
    credentials: "same-origin",
    ...c,
    method: et,
    headers: ft
  });
  if (J.status === 401) {
    const j = J.headers.get("X-Login-URL"), Z = window.location.pathname + window.location.search, nt = (bt) => (bt || "").startsWith("/data/login/"), pt = j ? new URL(j, window.location.origin) : null, wt = pt ? pt.pathname + pt.search : null;
    throw nt(window.location.pathname) && (!wt || nt(pt.pathname)) ? new Error("Session expired") : wt && wt === Z ? new Error("Session expired") : (j ? window.location.href = j : window.location.reload(), new Error("Session expired"));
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
function Zh(w, c = null, E = {}) {
  return cn(w, { ...E, method: "GET" }, c);
}
function yf(w, c, E = null, I = {}) {
  return cn(
    w,
    {
      ...I,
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
const Ln = df("spa", {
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
    error: null,
    navbarSlots: {
      branding: null,
      extra_user_context: null,
      license: null
    }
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
        const w = await cn("/spa/api/bootstrap/", {}, this);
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
        const c = await cn(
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
        const w = await cn("/inbox/", {}, this);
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
      const E = w.charAt(0).toUpperCase() + w.slice(1), I = this.breadcrumbs.slice(), G = I.findIndex(
        (et) => et.title.toLowerCase() === E.toLowerCase()
      );
      if (G !== -1)
        I.splice(G, 1), I.push({ title: E, url: c });
      else
        for (I.push({ title: E, url: c }); I.length > wf; ) I.shift();
      this.breadcrumbs = I;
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
      await cn(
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
        for (const I of Object.keys(w))
          E[I] = { ...E[I] || {}, ...w[I] || {} };
        this.preferences = E;
      }
      return c;
    }
  }
}), Co = ae(0);
function it(w) {
  return w ? (Co.value, typeof window < "u" && typeof window.gettext == "function" ? window.gettext(w) : w) : "";
}
function Qh(w, c) {
  return Co.value, typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(w, c) : w;
}
function gt(w) {
  return w ? w.charAt(0).toUpperCase() + w.slice(1) : "";
}
async function Kh() {
  typeof window > "u" || typeof document > "u" || (await new Promise((w, c) => {
    const E = document.createElement("script");
    E.src = `/data/jsi18n/?_=${Date.now()}`, E.async = !0, E.onload = () => {
      E.remove(), w();
    }, E.onerror = () => {
      E.remove(), c(new Error("catalog reload failed"));
    }, document.head.appendChild(E);
  }), Co.value += 1);
}
function Mf(w) {
  return w && w.__esModule && Object.prototype.hasOwnProperty.call(w, "default") ? w.default : w;
}
var _o = { exports: {} }, is;
function xf() {
  return is || (is = 1, (function(w) {
    (function() {
      var c = {
        version: "3.5.17"
      }, E = [].slice, I = function(t) {
        return E.call(t);
      }, G = this.document;
      function et(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function ft(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (G)
        try {
          I(G.documentElement.childNodes)[0].nodeType;
        } catch {
          I = function(e) {
            for (var n = e.length, r = new Array(n); n--; ) r[n] = e[n];
            return r;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), G)
        try {
          G.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var J = this.Element.prototype, W = J.setAttribute, j = J.setAttributeNS, Z = this.CSSStyleDeclaration.prototype, nt = Z.setProperty;
          J.setAttribute = function(e, n) {
            W.call(this, e, n + "");
          }, J.setAttributeNS = function(e, n, r) {
            j.call(this, e, n, r + "");
          }, Z.setProperty = function(e, n, r) {
            nt.call(this, e, n + "", r);
          };
        }
      c.ascending = pt;
      function pt(t, e) {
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
        var n = -1, r = t.length, i, o, a;
        if (arguments.length === 1) {
          for (; ++n < r; ) if ((o = t[n]) != null && o >= o) {
            i = a = o;
            break;
          }
          for (; ++n < r; ) (o = t[n]) != null && (i > o && (i = o), a < o && (a = o));
        } else {
          for (; ++n < r; ) if ((o = e.call(t, t[n], n)) != null && o >= o) {
            i = a = o;
            break;
          }
          for (; ++n < r; ) (o = e.call(t, t[n], n)) != null && (i > o && (i = o), a < o && (a = o));
        }
        return [i, a];
      };
      function wt(t) {
        return t === null ? NaN : +t;
      }
      function bt(t) {
        return !isNaN(t);
      }
      c.sum = function(t, e) {
        var n = 0, r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) bt(i = +t[o]) && (n += i);
        else
          for (; ++o < r; ) bt(i = +e.call(t, t[o], o)) && (n += i);
        return n;
      }, c.mean = function(t, e) {
        var n = 0, r = t.length, i, o = -1, a = r;
        if (arguments.length === 1)
          for (; ++o < r; ) bt(i = wt(t[o])) ? n += i : --a;
        else
          for (; ++o < r; ) bt(i = wt(e.call(t, t[o], o))) ? n += i : --a;
        if (a) return n / a;
      }, c.quantile = function(t, e) {
        var n = (t.length - 1) * e + 1, r = Math.floor(n), i = +t[r - 1], o = n - r;
        return o ? i + o * (t[r] - i) : i;
      }, c.median = function(t, e) {
        var n = [], r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) bt(i = wt(t[o])) && n.push(i);
        else
          for (; ++o < r; ) bt(i = wt(e.call(t, t[o], o))) && n.push(i);
        if (n.length) return c.quantile(n.sort(pt), 0.5);
      }, c.variance = function(t, e) {
        var n = t.length, r = 0, i, o, a = 0, u = -1, s = 0;
        if (arguments.length === 1)
          for (; ++u < n; )
            bt(i = wt(t[u])) && (o = i - r, r += o / ++s, a += o * (i - r));
        else
          for (; ++u < n; )
            bt(i = wt(e.call(t, t[u], u))) && (o = i - r, r += o / ++s, a += o * (i - r));
        if (s > 1) return a / (s - 1);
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
      var vt = Ft(pt);
      c.bisectLeft = vt.left, c.bisect = c.bisectRight = vt.right, c.bisector = function(t) {
        return Ft(t.length === 1 ? function(e, n) {
          return pt(t(e), n);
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
          for (var i = -1, o, a = r[e] = new Array(o); ++i < o; )
            a[i] = t[i][e];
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
        for (var e = t.length, n, r = -1, i = 0, o, a; ++r < e; ) i += t[r].length;
        for (o = new Array(i); --e >= 0; )
          for (a = t[e], n = a.length; --n >= 0; )
            o[--i] = a[n];
        return o;
      };
      var B = Math.abs;
      c.range = function(t, e, n) {
        if (arguments.length < 3 && (n = 1, arguments.length < 2 && (e = t, t = 0)), (e - t) / n === 1 / 0) throw new Error("infinite range");
        var r = [], i = Dt(B(n)), o = -1, a;
        if (t *= i, e *= i, n *= i, n < 0) for (; (a = t + n * ++o) > e; ) r.push(a / i);
        else for (; (a = t + n * ++o) < e; ) r.push(a / i);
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
        var n = new Mt();
        if (t instanceof Mt)
          t.forEach(function(u, s) {
            n.set(u, s);
          });
        else if (Array.isArray(t)) {
          var r = -1, i = t.length, o;
          if (arguments.length === 1) for (; ++r < i; ) n.set(r, t[r]);
          else for (; ++r < i; ) n.set(e.call(t, o = t[r], r), o);
        } else
          for (var a in t) n.set(a, t[a]);
        return n;
      };
      function Mt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var me = "__proto__", ve = "\0";
      It(Mt, {
        has: Ht,
        get: function(t) {
          return this._[se(t)];
        },
        set: function(t, e) {
          return this._[se(t)] = e;
        },
        remove: Wt,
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
      function se(t) {
        return (t += "") === me || t[0] === ve ? ve + t : t;
      }
      function _e(t) {
        return (t += "")[0] === ve ? t.slice(1) : t;
      }
      function Ht(t) {
        return se(t) in this._;
      }
      function Wt(t) {
        return (t = se(t)) in this._ && delete this._[t];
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
      c.nest = function() {
        var t = {}, e = [], n = [], r, i;
        function o(u, s, l) {
          if (l >= e.length) return i ? i.call(t, s) : r ? s.sort(r) : s;
          for (var f = -1, h = s.length, d = e[l++], m, b, p, g = new Mt(), v; ++f < h; )
            (v = g.get(m = d(b = s[f]))) ? v.push(b) : g.set(m, [b]);
          return u ? (b = u(), p = function(M, _) {
            b.set(M, o(u, _, l));
          }) : (b = {}, p = function(M, _) {
            b[M] = o(u, _, l);
          }), g.forEach(p), b;
        }
        function a(u, s) {
          if (s >= e.length) return u;
          var l = [], f = n[s++];
          return u.forEach(function(h, d) {
            l.push({
              key: h,
              values: a(d, s)
            });
          }), f ? l.sort(function(h, d) {
            return f(h.key, d.key);
          }) : l;
        }
        return t.map = function(u, s) {
          return o(s, u, 0);
        }, t.entries = function(u) {
          return a(o(c.map, u, 0), 0);
        }, t.key = function(u) {
          return e.push(u), t;
        }, t.sortKeys = function(u) {
          return n[e.length - 1] = u, t;
        }, t.sortValues = function(u) {
          return r = u, t;
        }, t.rollup = function(u) {
          return i = u, t;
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
        has: Ht,
        add: function(t) {
          return this._[se(t += "")] = !0, t;
        },
        remove: Wt,
        values: hn,
        size: dn,
        empty: pn,
        forEach: function(t) {
          for (var e in this._) t.call(this, _e(e));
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
      function ut() {
      }
      c.dispatch = function() {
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
        var e = [], n = new Mt();
        function r() {
          for (var i = e, o = -1, a = i.length, u; ++o < a; ) (u = i[o].on) && u.apply(this, arguments);
          return t;
        }
        return r.on = function(i, o) {
          var a = n.get(i), u;
          return arguments.length < 2 ? a && a.on : (a && (a.on = null, e = e.slice(0, u = e.indexOf(a)).concat(e.slice(u + 1)), n.remove(i)), o && e.push(n.set(i, {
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
        for (var e = new at(), n = 0, r = arguments.length; ++n < r; ) e[arguments[n]] = Rt(e);
        return e.of = function(i, o) {
          return function(a) {
            try {
              var u = a.sourceEvent = c.event;
              a.target = t, c.event = a, e[a.type].apply(i, o);
            } finally {
              c.event = u;
            }
          };
        }, e;
      }
      c.requote = function(t) {
        return t.replace(oi, "\\$&");
      };
      var oi = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, gn = {}.__proto__ ? function(t, e) {
        t.__proto__ = e;
      } : function(t, e) {
        for (var n in e) t[n] = e[n];
      };
      function ye(t) {
        return gn(t, _t), t;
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
      }, qn = Sizzle, mn = Sizzle.matchesSelector), c.selection = function() {
        return c.select(G.documentElement);
      };
      var _t = c.selection.prototype = [];
      _t.select = function(t) {
        var e = [], n, r, i, o;
        t = vn(t);
        for (var a = -1, u = this.length; ++a < u; ) {
          e.push(n = []), n.parentNode = (i = this[a]).parentNode;
          for (var s = -1, l = i.length; ++s < l; )
            (o = i[s]) ? (n.push(r = t.call(o, o.__data__, s, a)), r && "__data__" in o && (r.__data__ = o.__data__)) : n.push(null);
        }
        return ye(e);
      };
      function vn(t) {
        return typeof t == "function" ? t : function() {
          return Pn(t, this);
        };
      }
      _t.selectAll = function(t) {
        var e = [], n, r;
        t = Jn(t);
        for (var i = -1, o = this.length; ++i < o; )
          for (var a = this[i], u = -1, s = a.length; ++u < s; )
            (r = a[u]) && (e.push(n = I(t.call(r, r.__data__, u, i))), n.parentNode = r);
        return ye(e);
      };
      function Jn(t) {
        return typeof t == "function" ? t : function() {
          return qn(t, this);
        };
      }
      var H = "http://www.w3.org/1999/xhtml", O = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: H,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      c.ns = {
        prefix: O,
        qualify: function(t) {
          var e = t.indexOf(":"), n = t;
          return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), O.hasOwnProperty(n) ? {
            space: O[n],
            local: t
          } : t;
        }
      }, _t.attr = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node();
            return t = c.ns.qualify(t), t.local ? n.getAttributeNS(t.space, t.local) : n.getAttribute(t);
          }
          for (e in t) this.each(ht(e, t[e]));
          return this;
        }
        return this.each(ht(t, e));
      };
      function ht(t, e) {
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
        function a() {
          var s = e.apply(this, arguments);
          s == null ? this.removeAttribute(t) : this.setAttribute(t, s);
        }
        function u() {
          var s = e.apply(this, arguments);
          s == null ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, s);
        }
        return e == null ? t.local ? r : n : typeof e == "function" ? t.local ? u : a : t.local ? o : i;
      }
      function yt(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      _t.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node(), r = (t = dt(t)).length, i = -1;
            if (e = n.classList) {
              for (; ++i < r; ) if (!e.contains(t[i])) return !1;
            } else
              for (e = n.getAttribute("class"); ++i < r; ) if (!Pe(t[i]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(mt(e, t[e]));
          return this;
        }
        return this.each(mt(t, e));
      };
      function Pe(t) {
        return new RegExp("(?:^|\\s+)" + c.requote(t) + "(?:\\s+|$)", "g");
      }
      function dt(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function mt(t, e) {
        t = dt(t).map(_n);
        var n = t.length;
        function r() {
          for (var o = -1; ++o < n; ) t[o](this, e);
        }
        function i() {
          for (var o = -1, a = e.apply(this, arguments); ++o < n; ) t[o](this, a);
        }
        return typeof e == "function" ? i : r;
      }
      function _n(t) {
        var e = Pe(t);
        return function(n, r) {
          if (i = n.classList) return r ? i.add(t) : i.remove(t);
          var i = n.getAttribute("class") || "";
          r ? (e.lastIndex = 0, e.test(i) || n.setAttribute("class", yt(i + " " + t))) : n.setAttribute("class", yt(i.replace(e, " ")));
        };
      }
      _t.style = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = "");
            for (n in t) this.each(Ge(n, t[n], e));
            return this;
          }
          if (r < 2) {
            var i = this.node();
            return ft(i).getComputedStyle(i, null).getPropertyValue(t);
          }
          n = "";
        }
        return this.each(Ge(t, e, n));
      };
      function Ge(t, e, n) {
        function r() {
          this.style.removeProperty(t);
        }
        function i() {
          this.style.setProperty(t, e, n);
        }
        function o() {
          var a = e.apply(this, arguments);
          a == null ? this.style.removeProperty(t) : this.style.setProperty(t, a, n);
        }
        return e == null ? r : typeof e == "function" ? o : i;
      }
      _t.property = function(t, e) {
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
        return t = we(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function we(t) {
        function e() {
          var r = this.ownerDocument, i = this.namespaceURI;
          return i === H && r.documentElement.namespaceURI === H ? r.createElement(t) : r.createElementNS(i, t);
        }
        function n() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = c.ns.qualify(t)).local ? n : e;
      }
      _t.insert = function(t, e) {
        return t = we(t), e = vn(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, _t.remove = function() {
        return this.each(gs);
      };
      function gs() {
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
        function a(f, h) {
          var d, m = f.length, b = h.length, p = Math.min(m, b), g = new Array(b), v = new Array(b), M = new Array(m), _, y;
          if (e) {
            var C = new Mt(), S = new Array(m), k;
            for (d = -1; ++d < m; )
              (_ = f[d]) && (C.has(k = e.call(_, _.__data__, d)) ? M[d] = _ : C.set(k, _), S[d] = k);
            for (d = -1; ++d < b; )
              (_ = C.get(k = e.call(h, y = h[d], d))) ? _ !== !0 && (g[d] = _, _.__data__ = y) : v[d] = ui(y), C.set(k, !0);
            for (d = -1; ++d < m; )
              d in S && C.get(S[d]) !== !0 && (M[d] = f[d]);
          } else {
            for (d = -1; ++d < p; )
              _ = f[d], y = h[d], _ ? (_.__data__ = y, g[d] = _) : v[d] = ui(y);
            for (; d < b; ++d)
              v[d] = ui(h[d]);
            for (; d < m; ++d)
              M[d] = f[d];
          }
          v.update = g, v.parentNode = g.parentNode = M.parentNode = f.parentNode, u.push(v), s.push(g), l.push(M);
        }
        var u = Lo([]), s = ye([]), l = ye([]);
        if (typeof t == "function")
          for (; ++n < r; )
            a(i = this[n], t.call(i, i.parentNode.__data__, n));
        else
          for (; ++n < r; )
            a(i = this[n], t);
        return s.enter = function() {
          return u;
        }, s.exit = function() {
          return l;
        }, s;
      };
      function ui(t) {
        return {
          __data__: t
        };
      }
      _t.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, _t.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = Ro(t));
        for (var o = 0, a = this.length; o < a; o++) {
          e.push(n = []), n.parentNode = (r = this[o]).parentNode;
          for (var u = 0, s = r.length; u < s; u++)
            (i = r[u]) && t.call(i, i.__data__, u, o) && n.push(i);
        }
        return ye(e);
      };
      function Ro(t) {
        return function() {
          return mn(this, t);
        };
      }
      _t.order = function() {
        for (var t = -1, e = this.length; ++t < e; )
          for (var n = this[t], r = n.length - 1, i = n[r], o; --r >= 0; )
            (o = n[r]) && (i && i !== o.nextSibling && i.parentNode.insertBefore(o, i), i = o);
        return this;
      }, _t.sort = function(t) {
        t = ms.apply(this, arguments);
        for (var e = -1, n = this.length; ++e < n; ) this[e].sort(t);
        return this.order();
      };
      function ms(t) {
        return arguments.length || (t = pt), function(e, n) {
          return e && n ? t(e.__data__, n.__data__) : !e - !n;
        };
      }
      _t.each = function(t) {
        return Se(this, function(e, n, r) {
          t.call(e, e.__data__, n, r);
        });
      };
      function Se(t, e) {
        for (var n = 0, r = t.length; n < r; n++)
          for (var i = t[n], o = 0, a = i.length, u; o < a; o++)
            (u = i[o]) && e(u, o, n);
        return t;
      }
      _t.call = function(t) {
        var e = I(arguments);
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
        return Se(this, function() {
          ++t;
        }), t;
      };
      function Lo(t) {
        return gn(t, Ce), t;
      }
      var Ce = [];
      c.selection.enter = Lo, c.selection.enter.prototype = Ce, Ce.append = _t.append, Ce.empty = _t.empty, Ce.node = _t.node, Ce.call = _t.call, Ce.size = _t.size, Ce.select = function(t) {
        for (var e = [], n, r, i, o, a, u = -1, s = this.length; ++u < s; ) {
          i = (o = this[u]).update, e.push(n = []), n.parentNode = o.parentNode;
          for (var l = -1, f = o.length; ++l < f; )
            (a = o[l]) ? (n.push(i[l] = r = t.call(o.parentNode, a.__data__, l, u)), r.__data__ = a.__data__) : n.push(null);
        }
        return ye(e);
      }, Ce.insert = function(t, e) {
        return arguments.length < 2 && (e = vs(this)), _t.insert.call(this, t, e);
      };
      function vs(t) {
        var e, n;
        return function(r, i, o) {
          var a = t[o].update, u = a.length, s;
          for (o != n && (n = o, e = 0), i >= e && (e = i + 1); !(s = a[e]) && ++e < u; ) ;
          return s;
        };
      }
      c.select = function(t) {
        var e;
        return typeof t == "string" ? (e = [Pn(t, G)], e.parentNode = G.documentElement) : (e = [t], e.parentNode = et(t)), ye([e]);
      }, c.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = I(qn(t, G)), e.parentNode = G.documentElement) : (e = I(t), e.parentNode = null), ye([e]);
      }, _t.on = function(t, e, n) {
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
        var a = ai.get(t);
        a && (t = a, o = _s);
        function u() {
          var f = this[r];
          f && (this.removeEventListener(t, f, f.$), delete this[r]);
        }
        function s() {
          var f = o(e, I(arguments));
          u.call(this), this.addEventListener(t, this[r] = f, f.$ = n), f._ = e;
        }
        function l() {
          var f = new RegExp("^__on([^.]+)" + c.requote(t) + "$"), h;
          for (var d in this)
            if (h = d.match(f)) {
              var m = this[d];
              this.removeEventListener(h[1], m, m.$), delete this[d];
            }
        }
        return i ? e ? s : u : e ? ut : l;
      }
      var ai = c.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      G && ai.forEach(function(t) {
        "on" + t in G && ai.remove(t);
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
      function _s(t, e) {
        var n = qo(t, e);
        return function(r) {
          var i = this, o = r.relatedTarget;
          (!o || o !== i && !(o.compareDocumentPosition(i) & 8)) && n.call(i, r);
        };
      }
      var Ve, ys = 0;
      function tr(t) {
        var e = ".dragsuppress-" + ++ys, n = "click" + e, r = c.select(ft(t)).on("touchmove" + e, Kt).on("dragstart" + e, Kt).on("selectstart" + e, Kt);
        if (Ve == null && (Ve = "onselectstart" in t ? !1 : ot(t.style, "userSelect")), Ve) {
          var i = et(t).style, o = i[Ve];
          i[Ve] = "none";
        }
        return function(a) {
          if (r.on(e, null), Ve && (i[Ve] = o), a) {
            var u = function() {
              r.on(n, null);
            };
            r.on(n, function() {
              Kt(), u();
            }, !0), setTimeout(u, 0);
          }
        };
      }
      c.mouse = function(t) {
        return li(t, je());
      };
      var si = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function li(t, e) {
        e.changedTouches && (e = e.changedTouches[0]);
        var n = t.ownerSVGElement || t;
        if (n.createSVGPoint) {
          var r = n.createSVGPoint();
          if (si < 0) {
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
              si = !(o.f || o.e), n.remove();
            }
          }
          return si ? (r.x = e.pageX, r.y = e.pageY) : (r.x = e.clientX, r.y = e.clientY), r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
        }
        var a = t.getBoundingClientRect();
        return [e.clientX - a.left - t.clientLeft, e.clientY - a.top - t.clientTop];
      }
      c.touch = function(t, e, n) {
        if (arguments.length < 3 && (n = e, e = je().changedTouches), e) {
          for (var r = 0, i = e.length, o; r < i; ++r)
            if ((o = e[r]).identifier === n)
              return li(t, o);
        }
      }, c.behavior.drag = function() {
        var t = He(i, "drag", "dragstart", "dragend"), e = null, n = o(ut, c.mouse, ft, "mousemove", "mouseup"), r = o(ws, c.touch, Tt, "touchmove", "touchend");
        function i() {
          this.on("mousedown.drag", n).on("touchstart.drag", r);
        }
        function o(a, u, s, l, f) {
          return function() {
            var h = this, d = c.event.target.correspondingElement || c.event.target, m = h.parentNode, b = t.of(h, arguments), p = 0, g = a(), v = ".drag" + (g == null ? "" : "-" + g), M, _ = c.select(s(d)).on(l + v, S).on(f + v, k), y = tr(d), C = u(m, g);
            e ? (M = e.apply(h, arguments), M = [M.x - C[0], M.y - C[1]]) : M = [0, 0], b({
              type: "dragstart"
            });
            function S() {
              var x = u(m, g), N, R;
              x && (N = x[0] - C[0], R = x[1] - C[1], p |= N | R, C = x, b({
                type: "drag",
                x: x[0] + M[0],
                y: x[1] + M[1],
                dx: N,
                dy: R
              }));
            }
            function k() {
              u(m, g) && (_.on(l + v, null).on(f + v, null), y(p), b({
                type: "dragend"
              }));
            }
          };
        }
        return i.origin = function(a) {
          return arguments.length ? (e = a, i) : e;
        }, c.rebind(i, t, "on");
      };
      function ws() {
        return c.event.changedTouches[0].identifier;
      }
      c.touches = function(t, e) {
        return arguments.length < 2 && (e = je().touches), e ? I(e).map(function(n) {
          var r = li(t, n);
          return r.identifier = n.identifier, r;
        }) : [];
      };
      var U = 1e-6, er = U * U, lt = Math.PI, ne = 2 * lt, bs = ne - U, Lt = lt / 2, st = lt / 180, Nt = 180 / lt;
      function Do(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function ci(t, e, n) {
        return (e[0] - t[0]) * (n[1] - t[1]) - (e[1] - t[1]) * (n[0] - t[0]);
      }
      function $o(t) {
        return t > 1 ? 0 : t < -1 ? lt : Math.acos(t);
      }
      function qe(t) {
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
      var Dn = Math.SQRT2, fi = 2, Oo = 4;
      c.interpolateZoom = function(t, e) {
        var n = t[0], r = t[1], i = t[2], o = e[0], a = e[1], u = e[2], s = o - n, l = a - r, f = s * s + l * l, h, d;
        if (f < er)
          d = Math.log(u / i) / Dn, h = function(M) {
            return [n + M * s, r + M * l, i * Math.exp(Dn * M * d)];
          };
        else {
          var m = Math.sqrt(f), b = (u * u - i * i + Oo * f) / (2 * i * fi * m), p = (u * u - i * i - Oo * f) / (2 * u * fi * m), g = Math.log(Math.sqrt(b * b + 1) - b), v = Math.log(Math.sqrt(p * p + 1) - p);
          d = (v - g) / Dn, h = function(M) {
            var _ = M * d, y = Fo(g), C = i / (fi * m) * (y * xs(Dn * _ + g) - Ms(g));
            return [n + C * s, r + C * l, i * y / Fo(Dn * _ + g)];
          };
        }
        return h.duration = d * 1e3, h;
      }, c.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, r, i = [960, 500], o = Uo, a = 250, u = 0, s = "mousedown.zoom", l = "mousemove.zoom", f = "mouseup.zoom", h, d = "touchstart.zoom", m, b = He(_, "zoomstart", "zoom", "zoomend"), p, g, v, M;
        hi || (hi = "onwheel" in G ? (nr = function() {
          return -c.event.deltaY * (c.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in G ? (nr = function() {
          return c.event.wheelDelta;
        }, "mousewheel") : (nr = function() {
          return -c.event.detail;
        }, "MozMousePixelScroll"));
        function _(z) {
          z.on(s, D).on(hi + ".zoom", T).on("dblclick.zoom", P).on(d, A);
        }
        _.event = function(z) {
          z.each(function() {
            var L = b.of(this, arguments), Y = t;
            rn ? c.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, R(L);
            }).tween("zoom:zoom", function() {
              var rt = i[0], ct = i[1], kt = n ? n[0] : rt / 2, Et = n ? n[1] : ct / 2, Gt = c.interpolateZoom([(kt - t.x) / t.k, (Et - t.y) / t.k, rt / t.k], [(kt - Y.x) / Y.k, (Et - Y.y) / Y.k, rt / Y.k]);
              return function(Qt) {
                var Yt = Gt(Qt), te = rt / Yt[2];
                this.__chart__ = t = {
                  x: kt - Yt[0] * te,
                  y: Et - Yt[1] * te,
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
          return arguments.length ? (o = z == null ? Uo : [+z[0], +z[1]], _) : o;
        }, _.center = function(z) {
          return arguments.length ? (r = z && [+z[0], +z[1]], _) : r;
        }, _.size = function(z) {
          return arguments.length ? (i = z && [+z[0], +z[1]], _) : i;
        }, _.duration = function(z) {
          return arguments.length ? (a = +z, _) : a;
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
        function x(z, L, Y, rt) {
          z.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, S(Math.pow(2, rt)), k(n = L, Y), z = c.select(z), a > 0 && (z = z.transition().duration(a)), z.call(_.event);
        }
        function N() {
          g && g.domain(p.range().map(function(z) {
            return (z - t.x) / t.k;
          }).map(p.invert)), M && M.domain(v.range().map(function(z) {
            return (z - t.y) / t.k;
          }).map(v.invert));
        }
        function R(z) {
          u++ || z({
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
          --u || (z({
            type: "zoomend"
          }), n = null);
        }
        function D() {
          var z = this, L = b.of(z, arguments), Y = 0, rt = c.select(ft(z)).on(l, Et).on(f, Gt), ct = y(c.mouse(z)), kt = tr(z);
          Vr.call(z), R(L);
          function Et() {
            Y = 1, k(c.mouse(z), ct), F(L);
          }
          function Gt() {
            rt.on(l, null).on(f, null), kt(Y), q(L);
          }
        }
        function A() {
          var z = this, L = b.of(z, arguments), Y = {}, rt = 0, ct, kt = ".zoom-" + c.event.changedTouches[0].identifier, Et = "touchmove" + kt, Gt = "touchend" + kt, Qt = [], Yt = c.select(z), te = tr(z);
          ee(), R(L), Yt.on(s, null).on(d, ee);
          function jt() {
            var pe = c.touches(z);
            return ct = t.k, pe.forEach(function(Ot) {
              Ot.identifier in Y && (Y[Ot.identifier] = y(Ot));
            }), pe;
          }
          function ee() {
            var pe = c.event.target;
            c.select(pe).on(Et, un).on(Gt, hf), Qt.push(pe);
            for (var Ot = c.event.changedTouches, oe = 0, ke = Ot.length; oe < ke; ++oe)
              Y[Ot[oe].identifier] = null;
            var ue = jt(), Rn = Date.now();
            if (ue.length === 1) {
              if (Rn - m < 500) {
                var an = ue[0];
                x(z, an, Y[an.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), Kt();
              }
              m = Rn;
            } else if (ue.length > 1) {
              var an = ue[0], Be = ue[1], Qr = an[0] - Be[0], Ja = an[1] - Be[1];
              rt = Qr * Qr + Ja * Ja;
            }
          }
          function un() {
            var pe = c.touches(z), Ot, oe, ke, ue;
            Vr.call(z);
            for (var Rn = 0, an = pe.length; Rn < an; ++Rn, ue = null)
              if (ke = pe[Rn], ue = Y[ke.identifier]) {
                if (oe) break;
                Ot = ke, oe = ue;
              }
            if (ue) {
              var Be = (Be = ke[0] - Ot[0]) * Be + (Be = ke[1] - Ot[1]) * Be, Qr = rt && Math.sqrt(Be / rt);
              Ot = [(Ot[0] + ke[0]) / 2, (Ot[1] + ke[1]) / 2], oe = [(oe[0] + ue[0]) / 2, (oe[1] + ue[1]) / 2], S(Qr * ct);
            }
            m = null, k(Ot, oe), F(L);
          }
          function hf() {
            if (c.event.touches.length) {
              for (var pe = c.event.changedTouches, Ot = 0, oe = pe.length; Ot < oe; ++Ot)
                delete Y[pe[Ot].identifier];
              for (var ke in Y)
                return void jt();
            }
            c.selectAll(Qt).on(kt, null), Yt.on(s, D).on(d, A), te(), q(L);
          }
        }
        function T() {
          var z = b.of(this, arguments);
          h ? clearTimeout(h) : (Vr.call(this), e = y(n = r || c.mouse(this)), R(z)), h = setTimeout(function() {
            h = null, q(z);
          }, 50), Kt(), S(Math.pow(2, nr() * 2e-3) * t.k), k(n, e), F(z);
        }
        function P() {
          var z = c.mouse(this), L = Math.log(t.k) / Math.LN2;
          x(this, z, y(z), c.event.shiftKey ? Math.ceil(L) - 1 : Math.floor(L) + 1);
        }
        return c.rebind(_, b, "on");
      };
      var Uo = [0, 1 / 0], nr, hi;
      c.color = Xe;
      function Xe() {
      }
      Xe.prototype.toString = function() {
        return this.rgb() + "";
      }, c.hsl = be;
      function be(t, e, n) {
        return this instanceof be ? (this.h = +t, this.s = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof be ? new be(t.h, t.s, t.l) : Xo("" + t, Wo, be) : new be(t, e, n);
      }
      var di = be.prototype = new Xe();
      di.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new be(this.h, this.s, this.l / t);
      }, di.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new be(this.h, this.s, t * this.l);
      }, di.rgb = function() {
        return pi(this.h, this.s, this.l);
      };
      function pi(t, e, n) {
        var r, i;
        t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, e = isNaN(e) || e < 0 ? 0 : e > 1 ? 1 : e, n = n < 0 ? 0 : n > 1 ? 1 : n, i = n <= 0.5 ? n * (1 + e) : n + e - n * e, r = 2 * n - i;
        function o(u) {
          return u > 360 ? u -= 360 : u < 0 && (u += 360), u < 60 ? r + (i - r) * u / 60 : u < 180 ? i : u < 240 ? r + (i - r) * (240 - u) / 60 : r;
        }
        function a(u) {
          return Math.round(o(u) * 255);
        }
        return new Jt(a(t + 120), a(t), a(t - 120));
      }
      c.hcl = le;
      function le(t, e, n) {
        return this instanceof le ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof le ? new le(t.h, t.c, t.l) : t instanceof ce ? Yo(t.l, t.a, t.b) : Yo((t = Zo((t = c.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new le(t, e, n);
      }
      var gi = le.prototype = new Xe();
      gi.brighter = function(t) {
        return new le(this.h, this.c, Math.min(100, this.l + rr * (arguments.length ? t : 1)));
      }, gi.darker = function(t) {
        return new le(this.h, this.c, Math.max(0, this.l - rr * (arguments.length ? t : 1)));
      }, gi.rgb = function() {
        return mi(this.h, this.c, this.l).rgb();
      };
      function mi(t, e, n) {
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new ce(n, Math.cos(t *= st) * e, Math.sin(t) * e);
      }
      c.lab = ce;
      function ce(t, e, n) {
        return this instanceof ce ? (this.l = +t, this.a = +e, void (this.b = +n)) : arguments.length < 2 ? t instanceof ce ? new ce(t.l, t.a, t.b) : t instanceof le ? mi(t.h, t.c, t.l) : Zo((t = Jt(t)).r, t.g, t.b) : new ce(t, e, n);
      }
      var rr = 18, Bo = 0.95047, jo = 1, Ho = 1.08883, vi = ce.prototype = new Xe();
      vi.brighter = function(t) {
        return new ce(Math.min(100, this.l + rr * (arguments.length ? t : 1)), this.a, this.b);
      }, vi.darker = function(t) {
        return new ce(Math.max(0, this.l - rr * (arguments.length ? t : 1)), this.a, this.b);
      }, vi.rgb = function() {
        return Go(this.l, this.a, this.b);
      };
      function Go(t, e, n) {
        var r = (t + 16) / 116, i = r + e / 500, o = r - n / 200;
        return i = _i(i) * Bo, r = _i(r) * jo, o = _i(o) * Ho, new Jt(wi(3.2404542 * i - 1.5371385 * r - 0.4985314 * o), wi(-0.969266 * i + 1.8760108 * r + 0.041556 * o), wi(0.0556434 * i - 0.2040259 * r + 1.0572252 * o));
      }
      function Yo(t, e, n) {
        return t > 0 ? new le(Math.atan2(n, e) * Nt, Math.sqrt(e * e + n * n), t) : new le(NaN, NaN, t);
      }
      function _i(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function yi(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function wi(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      c.rgb = Jt;
      function Jt(t, e, n) {
        return this instanceof Jt ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~n)) : arguments.length < 2 ? t instanceof Jt ? new Jt(t.r, t.g, t.b) : Xo("" + t, Jt, pi) : new Jt(t, e, n);
      }
      function Vo(t) {
        return new Jt(t >> 16, t >> 8 & 255, t & 255);
      }
      function ir(t) {
        return Vo(t) + "";
      }
      var or = Jt.prototype = new Xe();
      or.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, n = this.g, r = this.b, i = 30;
        return !e && !n && !r ? new Jt(i, i, i) : (e && e < i && (e = i), n && n < i && (n = i), r && r < i && (r = i), new Jt(Math.min(255, e / t), Math.min(255, n / t), Math.min(255, r / t)));
      }, or.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Jt(t * this.r, t * this.g, t * this.b);
      }, or.hsl = function() {
        return Wo(this.r, this.g, this.b);
      }, or.toString = function() {
        return "#" + yn(this.r) + yn(this.g) + yn(this.b);
      };
      function yn(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function Xo(t, e, n) {
        var r = 0, i = 0, o = 0, a, u, s;
        if (a = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), a)
          switch (u = a[2].split(","), a[1]) {
            case "hsl":
              return n(parseFloat(u[0]), parseFloat(u[1]) / 100, parseFloat(u[2]) / 100);
            case "rgb":
              return e(Mi(u[0]), Mi(u[1]), Mi(u[2]));
          }
        return (s = ur.get(t)) ? e(s.r, s.g, s.b) : (t != null && t.charAt(0) === "#" && !isNaN(s = parseInt(t.slice(1), 16)) && (t.length === 4 ? (r = (s & 3840) >> 4, r = r >> 4 | r, i = s & 240, i = i >> 4 | i, o = s & 15, o = o << 4 | o) : t.length === 7 && (r = (s & 16711680) >> 16, i = (s & 65280) >> 8, o = s & 255)), e(r, i, o));
      }
      function Wo(t, e, n) {
        var r = Math.min(t /= 255, e /= 255, n /= 255), i = Math.max(t, e, n), o = i - r, a, u, s = (i + r) / 2;
        return o ? (u = s < 0.5 ? o / (i + r) : o / (2 - i - r), t == i ? a = (e - n) / o + (e < n ? 6 : 0) : e == i ? a = (n - t) / o + 2 : a = (t - e) / o + 4, a *= 60) : (a = NaN, u = s > 0 && s < 1 ? 0 : a), new be(a, u, s);
      }
      function Zo(t, e, n) {
        t = bi(t), e = bi(e), n = bi(n);
        var r = yi((0.4124564 * t + 0.3575761 * e + 0.1804375 * n) / Bo), i = yi((0.2126729 * t + 0.7151522 * e + 0.072175 * n) / jo), o = yi((0.0193339 * t + 0.119192 * e + 0.9503041 * n) / Ho);
        return ce(116 * i - 16, 500 * (r - i), 200 * (i - o));
      }
      function bi(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function Mi(t) {
        var e = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(e * 2.55) : e;
      }
      var ur = c.map({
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
      ur.forEach(function(t, e) {
        ur.set(t, Vo(e));
      });
      function Ct(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      c.functor = Ct, c.xhr = xi(Tt);
      function xi(t) {
        return function(e, n, r) {
          return arguments.length === 2 && typeof n == "function" && (r = n, n = null), ar(e, n, t, r);
        };
      }
      function ar(t, e, n, r) {
        var i = {}, o = c.dispatch("beforesend", "progress", "load", "error"), a = {}, u = new XMLHttpRequest(), s = null;
        this.XDomainRequest && !("withCredentials" in u) && /^(http(s)?:)?\/\//.test(t) && (u = new XDomainRequest()), "onload" in u ? u.onload = u.onerror = l : u.onreadystatechange = function() {
          u.readyState > 3 && l();
        };
        function l() {
          var f = u.status, h;
          if (!f && Ss(u) || f >= 200 && f < 300 || f === 304) {
            try {
              h = n.call(i, u);
            } catch (d) {
              o.error.call(i, d);
              return;
            }
            o.load.call(i, h);
          } else
            o.error.call(i, u);
        }
        return u.onprogress = function(f) {
          var h = c.event;
          c.event = f;
          try {
            o.progress.call(i, u);
          } finally {
            c.event = h;
          }
        }, i.header = function(f, h) {
          return f = (f + "").toLowerCase(), arguments.length < 2 ? a[f] : (h == null ? delete a[f] : a[f] = h + "", i);
        }, i.mimeType = function(f) {
          return arguments.length ? (e = f == null ? null : f + "", i) : e;
        }, i.responseType = function(f) {
          return arguments.length ? (s = f, i) : s;
        }, i.response = function(f) {
          return n = f, i;
        }, ["get", "post"].forEach(function(f) {
          i[f] = function() {
            return i.send.apply(i, [f].concat(I(arguments)));
          };
        }), i.send = function(f, h, d) {
          if (arguments.length === 2 && typeof h == "function" && (d = h, h = null), u.open(f, t, !0), e != null && !("accept" in a) && (a.accept = e + ",*/*"), u.setRequestHeader) for (var m in a) u.setRequestHeader(m, a[m]);
          return e != null && u.overrideMimeType && u.overrideMimeType(e), s != null && (u.responseType = s), d != null && i.on("error", d).on("load", function(b) {
            d(null, b);
          }), o.beforesend.call(i, u), u.send(h ?? null), i;
        }, i.abort = function() {
          return u.abort(), i;
        }, c.rebind(i, o, "on"), r == null ? i : i.get(ks(r));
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
      c.dsv = function(t, e) {
        var n = new RegExp('["' + t + `
]`), r = t.charCodeAt(0);
        function i(l, f, h) {
          arguments.length < 3 && (h = f, f = null);
          var d = ar(l, e, f == null ? o : a(f), h);
          return d.row = function(m) {
            return arguments.length ? d.response((f = m) == null ? o : a(m)) : f;
          }, d;
        }
        function o(l) {
          return i.parse(l.responseText);
        }
        function a(l) {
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
          return l.map(u).join(`
`);
        };
        function u(l) {
          return l.map(s).join(t);
        }
        function s(l) {
          return n.test(l) ? '"' + l.replace(/\"/g, '""') + '"' : l;
        }
        return i;
      }, c.csv = c.dsv(",", "text/csv"), c.tsv = c.dsv("	", "text/tab-separated-values");
      var sr, lr, cr, fr, Qo = this[ot(this, "requestAnimationFrame")] || function(t) {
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
        return lr ? lr.n = o : sr = o, lr = o, cr || (fr = clearTimeout(fr), cr = 1, Qo(ki)), o;
      }
      function ki() {
        var t = Ko(), e = Jo() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(fr), fr = setTimeout(ki, e)), cr = 0) : (cr = 1, Qo(ki));
      }
      c.timer.flush = function() {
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
      function Si(t, e) {
        return e - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      c.round = function(t, e) {
        return e ? Math.round(t * (e = Math.pow(10, e))) / e : Math.round(t);
      };
      var Cs = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Es);
      c.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = c.round(t, Si(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), Cs[8 + n / 3];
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
        var e = t.decimal, n = t.thousands, r = t.grouping, i = t.currency, o = r && n ? function(a, u) {
          for (var s = a.length, l = [], f = 0, h = r[0], d = 0; s > 0 && h > 0 && (d + h + 1 > u && (h = Math.max(1, u - d)), l.push(a.substring(s -= h, s + h)), !((d += h + 1) > u)); )
            h = r[f = (f + 1) % r.length];
          return l.reverse().join(n);
        } : Tt;
        return function(a) {
          var u = tu.exec(a), s = u[1] || " ", l = u[2] || ">", f = u[3] || "-", h = u[4] || "", d = u[5], m = +u[6], b = u[7], p = u[8], g = u[9], v = 1, M = "", _ = "", y = !1, C = !0;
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
          h === "$" && (M = i[0], _ = i[1]), g == "r" && !p && (g = "g"), p != null && (g == "g" ? p = Math.max(1, Math.min(21, p)) : (g == "e" || g == "f") && (p = Math.max(0, Math.min(20, p)))), g = zs.get(g) || Ns;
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
            var F = k.lastIndexOf("."), q, D;
            if (F < 0) {
              var A = C ? k.lastIndexOf("e") : -1;
              A < 0 ? (q = k, D = "") : (q = k.substring(0, A), D = k.substring(A));
            } else
              q = k.substring(0, F), D = e + k.substring(F + 1);
            !d && b && (q = o(q, 1 / 0));
            var T = M.length + q.length + D.length + (S ? 0 : N.length), P = T < m ? new Array(T = m - T + 1).join(s) : "";
            return S && (q = o(P + q, P.length ? m - D.length : 1 / 0)), N += M, k = q + D, (l === "<" ? N + k + P : l === ">" ? P + N + k : l === "^" ? P.substring(0, T >>= 1) + N + k + P.substring(T) : N + (S ? k : P + k)) + x;
          };
        };
      }
      var tu = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, zs = c.map({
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
          return (t = c.round(t, Si(t, e))).toFixed(Math.max(0, Math.min(20, Si(t * (1 + 1e-15), e))));
        }
      });
      function Ns(t) {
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
      function We(t, e, n) {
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
        function a(l, f, h) {
          var d = i(l), m = [];
          if (h > 1)
            for (; d < f; )
              n(d) % h || m.push(/* @__PURE__ */ new Date(+d)), e(d, 1);
          else
            for (; d < f; ) m.push(/* @__PURE__ */ new Date(+d)), e(d, 1);
          return m;
        }
        function u(l, f, h) {
          try {
            Bt = Ee;
            var d = new Ee();
            return d._ = l, a(d, f, h);
          } finally {
            Bt = Date;
          }
        }
        t.floor = t, t.round = r, t.ceil = i, t.offset = o, t.range = a;
        var s = t.utc = dr(t);
        return s.floor = s, s.round = dr(r), s.ceil = dr(i), s.offset = dr(o), s.range = u, t;
      }
      function dr(t) {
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
      V.year = We(function(t) {
        return t = V.day(t), t.setMonth(0, 1), t;
      }, function(t, e) {
        t.setFullYear(t.getFullYear() + e);
      }, function(t) {
        return t.getFullYear();
      }), V.years = V.year.range, V.years.utc = V.year.utc.range, V.day = We(function(t) {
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
        var n = V[t] = We(function(r) {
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
      function Ts(t) {
        var e = t.dateTime, n = t.date, r = t.time, i = t.periods, o = t.days, a = t.shortDays, u = t.months, s = t.shortMonths;
        function l(A) {
          var T = A.length;
          function P(z) {
            for (var L = [], Y = -1, rt = 0, ct, kt, Et; ++Y < T; )
              A.charCodeAt(Y) === 37 && (L.push(A.slice(rt, Y)), (kt = eu[ct = A.charAt(++Y)]) != null && (ct = A.charAt(++Y)), (Et = y[ct]) && (ct = Et(z, kt ?? (ct === "e" ? " " : "0"))), L.push(ct), rt = Y + 1);
            return L.push(A.slice(rt, Y)), L.join("");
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
            }, Y = f(L, A, z, 0);
            if (Y != z.length) return null;
            "p" in L && (L.H = L.H % 12 + L.p * 12);
            var rt = L.Z != null && Bt !== Ee, ct = new (rt ? Ee : Bt)();
            return "j" in L ? ct.setFullYear(L.y, 0, L.j) : "W" in L || "U" in L ? ("w" in L || (L.w = "W" in L ? 1 : 0), ct.setFullYear(L.y, 0, 1), ct.setFullYear(L.y, 0, "W" in L ? (L.w + 6) % 7 + L.W * 7 - (ct.getDay() + 5) % 7 : L.w + L.U * 7 - (ct.getDay() + 6) % 7)) : ct.setFullYear(L.y, L.m, L.d), ct.setHours(L.H + (L.Z / 100 | 0), L.M + L.Z % 100, L.S, L.L), rt ? ct._ : ct;
          }, P.toString = function() {
            return A;
          }, P;
        }
        function f(A, T, P, z) {
          for (var L, Y, rt, ct = 0, kt = T.length, Et = P.length; ct < kt; ) {
            if (z >= Et) return -1;
            if (L = T.charCodeAt(ct++), L === 37) {
              if (rt = T.charAt(ct++), Y = C[rt in eu ? T.charAt(ct++) : rt], !Y || (z = Y(A, P, z)) < 0) return -1;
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
        var h = c.map(), d = pr(o), m = gr(o), b = pr(a), p = gr(a), g = pr(u), v = gr(u), M = pr(s), _ = gr(s);
        i.forEach(function(A, T) {
          h.set(A.toLowerCase(), T);
        });
        var y = {
          a: function(A) {
            return a[A.getDay()];
          },
          A: function(A) {
            return o[A.getDay()];
          },
          b: function(A) {
            return s[A.getMonth()];
          },
          B: function(A) {
            return u[A.getMonth()];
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
          d: ru,
          e: ru,
          H: iu,
          I: iu,
          j: Os,
          L: js,
          m: Is,
          M: Us,
          p: D,
          S: Bs,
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
        function F(A, T, P) {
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
      var eu = {
        "-": "",
        _: " ",
        0: "0"
      }, Pt = /^\s*\d+/, nu = /^%/;
      function Zt(t, e, n) {
        var r = t < 0 ? "-" : "", i = (r ? -t : t) + "", o = i.length;
        return r + (o < n ? new Array(n - o + 1).join(e) + i : i);
      }
      function pr(t) {
        return new RegExp("^(?:" + t.map(c.requote).join("|") + ")", "i");
      }
      function gr(t) {
        for (var e = new Mt(), n = -1, r = t.length; ++n < r; ) e.set(t[n].toLowerCase(), n);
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
      function ru(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.d = +r[0], n + r[0].length) : -1;
      }
      function Os(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 3));
        return r ? (t.j = +r[0], n + r[0].length) : -1;
      }
      function iu(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.H = +r[0], n + r[0].length) : -1;
      }
      function Us(t, e, n) {
        Pt.lastIndex = 0;
        var r = Pt.exec(e.slice(n, n + 2));
        return r ? (t.M = +r[0], n + r[0].length) : -1;
      }
      function Bs(t, e, n) {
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
        nu.lastIndex = 0;
        var r = nu.exec(e.slice(n, n + 1));
        return r ? n + r[0].length : -1;
      }
      function Ys(t) {
        for (var e = t.length, n = -1; ++n < e; ) t[n][0] = this(t[n][0]);
        return function(r) {
          for (var i = 0, o = t[i]; !o[1](r); ) o = t[++i];
          return o[0](r);
        };
      }
      c.locale = function(t) {
        return {
          numberFormat: As(t),
          timeFormat: Ts(t)
        };
      };
      var ou = c.locale({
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
      c.format = ou.numberFormat, c.geo = {};
      function Ci() {
      }
      Ci.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          uu(t, this.t, mr), uu(mr.s, this.s, this), this.s ? this.t += mr.t : this.s = mr.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var mr = new Ci();
      function uu(t, e, n) {
        var r = n.s = t + e, i = r - t, o = r - i;
        n.t = t - o + (e - i);
      }
      c.geo.stream = function(t, e) {
        t && au.hasOwnProperty(t.type) ? au[t.type](t, e) : vr(t, e);
      };
      function vr(t, e) {
        t && su.hasOwnProperty(t.type) && su[t.type](t, e);
      }
      var au = {
        Feature: function(t, e) {
          vr(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var n = t.features, r = -1, i = n.length; ++r < i; ) vr(n[r].geometry, e);
        }
      }, su = {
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
          Ei(t.coordinates, e, 0);
        },
        MultiLineString: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) Ei(n[r], e, 0);
        },
        Polygon: function(t, e) {
          lu(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) lu(n[r], e);
        },
        GeometryCollection: function(t, e) {
          for (var n = t.geometries, r = -1, i = n.length; ++r < i; ) vr(n[r], e);
        }
      };
      function Ei(t, e, n) {
        var r = -1, i = t.length - n, o;
        for (e.lineStart(); ++r < i; ) o = t[r], e.point(o[0], o[1], o[2]);
        e.lineEnd();
      }
      function lu(t, e) {
        var n = -1, r = t.length;
        for (e.polygonStart(); ++n < r; ) Ei(t[n], e, 1);
        e.polygonEnd();
      }
      c.geo.area = function(t) {
        return _r = 0, c.geo.stream(t, re), _r;
      };
      var _r, Ze = new Ci(), re = {
        sphere: function() {
          _r += 4 * lt;
        },
        point: ut,
        lineStart: ut,
        lineEnd: ut,
        polygonStart: function() {
          Ze.reset(), re.lineStart = Vs;
        },
        polygonEnd: function() {
          var t = 2 * Ze;
          _r += t < 0 ? 4 * lt + t : t, re.lineStart = re.lineEnd = re.point = ut;
        }
      };
      function Vs() {
        var t, e, n, r, i;
        re.point = function(a, u) {
          re.point = o, n = (t = a) * st, r = Math.cos(u = (e = u) * st / 2 + lt / 4), i = Math.sin(u);
        };
        function o(a, u) {
          a *= st, u = u * st / 2 + lt / 4;
          var s = a - n, l = s >= 0 ? 1 : -1, f = l * s, h = Math.cos(u), d = Math.sin(u), m = i * d, b = r * h + m * Math.cos(f), p = m * l * Math.sin(f);
          Ze.add(Math.atan2(p, b)), n = a, r = h, i = d;
        }
        re.lineEnd = function() {
          o(t, e);
        };
      }
      function Qe(t) {
        var e = t[0], n = t[1], r = Math.cos(n);
        return [r * Math.cos(e), r * Math.sin(e), Math.sin(n)];
      }
      function yr(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
      }
      function wn(t, e) {
        return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
      }
      function Ai(t, e) {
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
        return [Math.atan2(t[1], t[0]), qe(t[2])];
      }
      function xr(t, e) {
        return B(t[0] - e[0]) < U && B(t[1] - e[1]) < U;
      }
      c.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, n, r, i, o, a, u, s, l, f, h = {
          point: d,
          lineStart: b,
          lineEnd: p,
          polygonStart: function() {
            h.point = g, h.lineStart = v, h.lineEnd = M, s = 0, re.polygonStart();
          },
          polygonEnd: function() {
            re.polygonEnd(), h.point = d, h.lineStart = b, h.lineEnd = p, Ze < 0 ? (t = -(n = 180), e = -(r = 90)) : s > U ? r = 90 : s < -U && (e = -90), f[0] = t, f[1] = n;
          }
        };
        function d(S, k) {
          l.push(f = [t = S, n = S]), k < e && (e = k), k > r && (r = k);
        }
        function m(S, k) {
          var x = Qe([S * st, k * st]);
          if (u) {
            var N = wn(u, x), R = [N[1], -N[0], 0], F = wn(R, N);
            br(F), F = Mr(F);
            var q = S - i, D = q > 0 ? 1 : -1, A = F[0] * Nt * D, T = B(q) > 180;
            if (T ^ (D * i < A && A < D * S)) {
              var P = F[1] * Nt;
              P > r && (r = P);
            } else if (A = (A + 360) % 360 - 180, T ^ (D * i < A && A < D * S)) {
              var P = -F[1] * Nt;
              P < e && (e = P);
            } else
              k < e && (e = k), k > r && (r = k);
            T ? S < i ? _(t, S) > _(t, n) && (n = S) : _(S, n) > _(t, n) && (t = S) : n >= t ? (S < t && (t = S), S > n && (n = S)) : S > i ? _(t, S) > _(t, n) && (n = S) : _(S, n) > _(t, n) && (t = S);
          } else
            d(S, k);
          u = x, i = S;
        }
        function b() {
          h.point = m;
        }
        function p() {
          f[0] = t, f[1] = n, h.point = d, u = null;
        }
        function g(S, k) {
          if (u) {
            var x = S - i;
            s += B(x) > 180 ? x + (x > 0 ? 360 : -360) : x;
          } else o = S, a = k;
          re.point(S, k), m(S, k);
        }
        function v() {
          re.lineStart();
        }
        function M() {
          g(o, a), re.lineEnd(), B(s) > U && (t = -(n = 180)), f[0] = t, f[1] = n, u = null;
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
            for (var x = 1, N = l[0], R, F = [N]; x < k; ++x)
              R = l[x], C(R[0], N) || C(R[1], N) ? (_(N[0], R[1]) > _(N[0], N[1]) && (N[1] = R[1]), _(R[0], N[1]) > _(N[0], N[1]) && (N[0] = R[0])) : F.push(N = R);
            for (var q = -1 / 0, D, k = F.length - 1, x = 0, N = F[k], R; x <= k; N = R, ++x)
              R = F[x], (D = _(N[1], R[0])) > q && (q = D, t = R[0], n = N[1]);
          }
          return l = f = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, r]];
        };
      })(), c.geo.centroid = function(t) {
        $n = kr = Ke = Je = ze = De = $e = Me = bn = Mn = Fe = 0, c.geo.stream(t, fe);
        var e = bn, n = Mn, r = Fe, i = e * e + n * n + r * r;
        return i < er && (e = De, n = $e, r = Me, kr < U && (e = Ke, n = Je, r = ze), i = e * e + n * n + r * r, i < er) ? [NaN, NaN] : [Math.atan2(n, e) * Nt, qe(r / Math.sqrt(i)) * Nt];
      };
      var $n, kr, Ke, Je, ze, De, $e, Me, bn, Mn, Fe, fe = {
        sphere: ut,
        point: zi,
        lineStart: cu,
        lineEnd: fu,
        polygonStart: function() {
          fe.lineStart = Xs;
        },
        polygonEnd: function() {
          fe.lineStart = cu;
        }
      };
      function zi(t, e) {
        t *= st;
        var n = Math.cos(e *= st);
        Fn(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function Fn(t, e, n) {
        ++$n, Ke += (t - Ke) / $n, Je += (e - Je) / $n, ze += (n - ze) / $n;
      }
      function cu() {
        var t, e, n;
        fe.point = function(i, o) {
          i *= st;
          var a = Math.cos(o *= st);
          t = a * Math.cos(i), e = a * Math.sin(i), n = Math.sin(o), fe.point = r, Fn(t, e, n);
        };
        function r(i, o) {
          i *= st;
          var a = Math.cos(o *= st), u = a * Math.cos(i), s = a * Math.sin(i), l = Math.sin(o), f = Math.atan2(Math.sqrt((f = e * l - n * s) * f + (f = n * u - t * l) * f + (f = t * s - e * u) * f), t * u + e * s + n * l);
          kr += f, De += f * (t + (t = u)), $e += f * (e + (e = s)), Me += f * (n + (n = l)), Fn(t, e, n);
        }
      }
      function fu() {
        fe.point = zi;
      }
      function Xs() {
        var t, e, n, r, i;
        fe.point = function(a, u) {
          t = a, e = u, fe.point = o, a *= st;
          var s = Math.cos(u *= st);
          n = s * Math.cos(a), r = s * Math.sin(a), i = Math.sin(u), Fn(n, r, i);
        }, fe.lineEnd = function() {
          o(t, e), fe.lineEnd = fu, fe.point = zi;
        };
        function o(a, u) {
          a *= st;
          var s = Math.cos(u *= st), l = s * Math.cos(a), f = s * Math.sin(a), h = Math.sin(u), d = r * h - i * f, m = i * l - n * h, b = n * f - r * l, p = Math.sqrt(d * d + m * m + b * b), g = n * l + r * f + i * h, v = p && -$o(g) / p, M = Math.atan2(p, g);
          bn += v * d, Mn += v * m, Fe += v * b, kr += M, De += M * (n + (n = l)), $e += M * (r + (r = f)), Me += M * (i + (i = h)), Fn(n, r, i);
        }
      }
      function hu(t, e) {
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
      function du(t, e, n, r, i) {
        var o = [], a = [];
        if (t.forEach(function(p) {
          if (!((g = p.length - 1) <= 0)) {
            var g, v = p[0], M = p[g];
            if (xr(v, M)) {
              i.lineStart();
              for (var _ = 0; _ < g; ++_) i.point((v = p[_])[0], v[1]);
              i.lineEnd();
              return;
            }
            var y = new Sr(v, p, null, !0), C = new Sr(v, null, y, !1);
            y.o = C, o.push(y), a.push(C), y = new Sr(M, p, null, !1), C = new Sr(M, null, y, !0), y.o = C, o.push(y), a.push(C);
          }
        }), a.sort(e), pu(o), pu(a), !!o.length) {
          for (var u = 0, s = n, l = a.length; u < l; ++u)
            a[u].e = s = !s;
          for (var f = o[0], h, d; ; ) {
            for (var m = f, b = !0; m.v; ) if ((m = m.n) === f) return;
            h = m.z, i.lineStart();
            do {
              if (m.v = m.o.v = !0, m.e) {
                if (b)
                  for (var u = 0, l = h.length; u < l; ++u) i.point((d = h[u])[0], d[1]);
                else
                  r(m.x, m.n.x, 1, i);
                m = m.n;
              } else {
                if (b) {
                  h = m.p.z;
                  for (var u = h.length - 1; u >= 0; --u) i.point((d = h[u])[0], d[1]);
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
      function pu(t) {
        if (e = t.length) {
          for (var e, n = 0, r = t[0], i; ++n < e; )
            r.n = i = t[n], i.p = r, r = i;
          r.n = i = t[0], i.p = r;
        }
      }
      function Sr(t, e, n, r) {
        this.x = t, this.z = e, this.o = n, this.e = r, this.v = !1, this.n = this.p = null;
      }
      function gu(t, e, n, r) {
        return function(i, o) {
          var a = e(o), u = i.invert(r[0], r[1]), s = {
            point: l,
            lineStart: h,
            lineEnd: d,
            polygonStart: function() {
              s.point = _, s.lineStart = y, s.lineEnd = C, m = [], v = [];
            },
            polygonEnd: function() {
              s.point = l, s.lineStart = h, s.lineEnd = d, m = c.merge(m);
              var S = tl(u, v);
              m.length ? (g || (o.polygonStart(), g = !0), du(m, Zs, S, n, o)) : S && (g || (o.polygonStart(), g = !0), o.lineStart(), n(null, null, 1, o), o.lineEnd()), g && (o.polygonEnd(), g = !1), m = v = null;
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
            a.point(x[0], x[1]);
          }
          function h() {
            s.point = f, a.lineStart();
          }
          function d() {
            s.point = l, a.lineEnd();
          }
          var m, b = mu(), p = e(b), g = !1, v, M;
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
      function mu() {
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
      function Zs(t, e) {
        return ((t = t.x)[0] < 0 ? t[1] - Lt - U : Lt - t[1]) - ((e = e.x)[0] < 0 ? e[1] - Lt - U : Lt - e[1]);
      }
      var vu = gu(In, Qs, Js, [-lt, -lt / 2]);
      function Qs(t) {
        var e = NaN, n = NaN, r = NaN, i;
        return {
          lineStart: function() {
            t.lineStart(), i = 1;
          },
          point: function(o, a) {
            var u = o > 0 ? lt : -lt, s = B(o - e);
            B(s - lt) < U ? (t.point(e, n = (n + a) / 2 > 0 ? Lt : -Lt), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(u, n), t.point(o, n), i = 0) : r !== u && s >= lt && (B(e - r) < U && (e -= r * U), B(o - u) < U && (o -= u * U), n = Ks(e, n, o, a), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(u, n), i = 0), t.point(e = o, n = a), r = u;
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
        var i, o, a = Math.sin(t - n);
        return B(a) > U ? Math.atan((Math.sin(e) * (o = Math.cos(r)) * Math.sin(n) - Math.sin(r) * (i = Math.cos(e)) * Math.sin(t)) / (i * o * a)) : (e + r) / 2;
      }
      function Js(t, e, n, r) {
        var i;
        if (t == null)
          i = n * Lt, r.point(-lt, i), r.point(0, i), r.point(lt, i), r.point(lt, 0), r.point(lt, -i), r.point(0, -i), r.point(-lt, -i), r.point(-lt, 0), r.point(-lt, i);
        else if (B(t[0] - e[0]) > U) {
          var o = t[0] < e[0] ? lt : -lt;
          i = n * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
        } else
          r.point(e[0], e[1]);
      }
      function tl(t, e) {
        var n = t[0], r = t[1], i = [Math.sin(n), -Math.cos(n), 0], o = 0, a = 0;
        Ze.reset();
        for (var u = 0, s = e.length; u < s; ++u) {
          var l = e[u], f = l.length;
          if (f)
            for (var h = l[0], d = h[0], m = h[1] / 2 + lt / 4, b = Math.sin(m), p = Math.cos(m), g = 1; ; ) {
              g === f && (g = 0), t = l[g];
              var v = t[0], M = t[1] / 2 + lt / 4, _ = Math.sin(M), y = Math.cos(M), C = v - d, S = C >= 0 ? 1 : -1, k = S * C, x = k > lt, N = b * _;
              if (Ze.add(Math.atan2(N * S * Math.sin(k), p * y + N * Math.cos(k))), o += x ? C + S * ne : C, x ^ d >= n ^ v >= n) {
                var R = wn(Qe(h), Qe(t));
                br(R);
                var F = wn(i, R);
                br(F);
                var q = (x ^ C >= 0 ? -1 : 1) * qe(F[2]);
                (r > q || r === q && (R[0] || R[1])) && (a += x ^ C >= 0 ? 1 : -1);
              }
              if (!g++) break;
              d = v, b = _, p = y, h = t;
            }
        }
        return (o < -U || o < U && Ze < -U) ^ a & 1;
      }
      function el(t) {
        var e = Math.cos(t), n = e > 0, r = B(e) > U, i = qi(t, 6 * st);
        return gu(o, a, i, n ? [0, -t] : [-lt, t - lt]);
        function o(l, f) {
          return Math.cos(l) * Math.cos(f) > e;
        }
        function a(l) {
          var f, h, d, m, b;
          return {
            lineStart: function() {
              m = d = !1, b = 1;
            },
            point: function(p, g) {
              var v = [p, g], M, _ = o(p, g), y = n ? _ ? 0 : s(p, g) : _ ? s(p + (p < 0 ? lt : -lt), g) : 0;
              if (!f && (m = d = _) && l.lineStart(), _ !== d && (M = u(f, v), (xr(f, M) || xr(v, M)) && (v[0] += U, v[1] += U, _ = o(v[0], v[1]))), _ !== d)
                b = 0, _ ? (l.lineStart(), M = u(v, f), l.point(M[0], M[1])) : (M = u(f, v), l.point(M[0], M[1]), l.lineEnd()), f = M;
              else if (r && f && n ^ _) {
                var C;
                !(y & h) && (C = u(v, f, !0)) && (b = 0, n ? (l.lineStart(), l.point(C[0][0], C[0][1]), l.point(C[1][0], C[1][1]), l.lineEnd()) : (l.point(C[1][0], C[1][1]), l.lineEnd(), l.lineStart(), l.point(C[0][0], C[0][1])));
              }
              _ && (!f || !xr(f, v)) && l.point(v[0], v[1]), f = v, d = _, h = y;
            },
            lineEnd: function() {
              d && l.lineEnd(), f = null;
            },
            clean: function() {
              return b | (m && d) << 1;
            }
          };
        }
        function u(l, f, h) {
          var d = Qe(l), m = Qe(f), b = [1, 0, 0], p = wn(d, m), g = yr(p, p), v = p[0], M = g - v * v;
          if (!M) return !h && l;
          var _ = e * g / M, y = -e * v / M, C = wn(b, p), S = wr(b, _), k = wr(p, y);
          Ai(S, k);
          var x = C, N = yr(S, x), R = yr(x, x), F = N * N - R * (yr(S, S) - 1);
          if (!(F < 0)) {
            var q = Math.sqrt(F), D = wr(x, (-N - q) / R);
            if (Ai(D, S), D = Mr(D), !h) return D;
            var A = l[0], T = f[0], P = l[1], z = f[1], L;
            T < A && (L = A, A = T, T = L);
            var Y = T - A, rt = B(Y - lt) < U, ct = rt || Y < U;
            if (!rt && z < P && (L = P, P = z, z = L), ct ? rt ? P + z > 0 ^ D[1] < (B(D[0] - A) < U ? P : z) : P <= D[1] && D[1] <= z : Y > lt ^ (A <= D[0] && D[0] <= T)) {
              var kt = wr(x, (-N + q) / R);
              return Ai(kt, S), [D, Mr(kt)];
            }
          }
        }
        function s(l, f) {
          var h = n ? t : lt - t, d = 0;
          return l < -h ? d |= 1 : l > h && (d |= 2), f < -h ? d |= 4 : f > h && (d |= 8), d;
        }
      }
      function _u(t, e, n, r) {
        return function(i) {
          var o = i.a, a = i.b, u = o.x, s = o.y, l = a.x, f = a.y, h = 0, d = 1, m = l - u, b = f - s, p;
          if (p = t - u, !(!m && p > 0)) {
            if (p /= m, m < 0) {
              if (p < h) return;
              p < d && (d = p);
            } else if (m > 0) {
              if (p > d) return;
              p > h && (h = p);
            }
            if (p = n - u, !(!m && p < 0)) {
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
                    x: u + h * m,
                    y: s + h * b
                  }), d < 1 && (i.b = {
                    x: u + d * m,
                    y: s + d * b
                  }), i;
                }
              }
            }
          }
        };
      }
      var Cr = 1e9;
      c.geo.clipExtent = function() {
        var t, e, n, r, i, o, a = {
          stream: function(u) {
            return i && (i.valid = !1), i = o(u), i.valid = !0, i;
          },
          extent: function(u) {
            return arguments.length ? (o = yu(t = +u[0][0], e = +u[0][1], n = +u[1][0], r = +u[1][1]), i && (i.valid = !1, i = null), a) : [[t, e], [n, r]];
          }
        };
        return a.extent([[0, 0], [960, 500]]);
      };
      function yu(t, e, n, r) {
        return function(u) {
          var s = u, l = mu(), f = _u(t, e, n, r), h, d, m, b = {
            point: M,
            lineStart: F,
            lineEnd: q,
            polygonStart: function() {
              u = l, h = [], d = [], R = !0;
            },
            polygonEnd: function() {
              u = s, h = c.merge(h);
              var A = p([t, r]), T = R && A, P = h.length;
              (T || P) && (u.polygonStart(), T && (u.lineStart(), g(null, null, 1, u), u.lineEnd()), P && du(h, o, A, g, u), u.polygonEnd()), h = d = m = null;
            }
          };
          function p(A) {
            for (var T = 0, P = d.length, z = A[1], L = 0; L < P; ++L)
              for (var Y = 1, rt = d[L], ct = rt.length, kt = rt[0], Et; Y < ct; ++Y)
                Et = rt[Y], kt[1] <= z ? Et[1] > z && ci(kt, Et, A) > 0 && ++T : Et[1] <= z && ci(kt, Et, A) < 0 && --T, kt = Et;
            return T !== 0;
          }
          function g(A, T, P, z) {
            var L = 0, Y = 0;
            if (A == null || (L = i(A, P)) !== (Y = i(T, P)) || a(A, T) < 0 ^ P > 0)
              do
                z.point(L === 0 || L === 3 ? t : n, L > 1 ? r : e);
              while ((L = (L + P + 4) % 4) !== Y);
            else
              z.point(T[0], T[1]);
          }
          function v(A, T) {
            return t <= A && A <= n && e <= T && T <= r;
          }
          function M(A, T) {
            v(A, T) && u.point(A, T);
          }
          var _, y, C, S, k, x, N, R;
          function F() {
            b.point = D, d && d.push(m = []), N = !0, x = !1, S = k = NaN;
          }
          function q() {
            h && (D(_, y), C && x && l.rejoin(), h.push(l.buffer())), b.point = M, x && u.lineEnd();
          }
          function D(A, T) {
            A = Math.max(-Cr, Math.min(Cr, A)), T = Math.max(-Cr, Math.min(Cr, T));
            var P = v(A, T);
            if (d && m.push([A, T]), N)
              _ = A, y = T, C = P, N = !1, P && (u.lineStart(), u.point(A, T));
            else if (P && x) u.point(A, T);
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
              f(z) ? (x || (u.lineStart(), u.point(z.a.x, z.a.y)), u.point(z.b.x, z.b.y), P || u.lineEnd(), R = !1) : P && (u.lineStart(), u.point(A, T), R = !1);
            }
            S = A, k = T, x = P;
          }
          return b;
        };
        function i(u, s) {
          return B(u[0] - t) < U ? s > 0 ? 0 : 3 : B(u[0] - n) < U ? s > 0 ? 2 : 1 : B(u[1] - e) < U ? s > 0 ? 1 : 0 : s > 0 ? 3 : 2;
        }
        function o(u, s) {
          return a(u.x, s.x);
        }
        function a(u, s) {
          var l = i(u, 1), f = i(s, 1);
          return l !== f ? l - f : l === 0 ? s[1] - u[1] : l === 1 ? u[0] - s[0] : l === 2 ? u[1] - s[1] : s[0] - u[0];
        }
      }
      function Ni(t) {
        var e = 0, n = lt / 3, r = Li(t), i = r(e, n);
        return i.parallels = function(o) {
          return arguments.length ? r(e = o[0] * lt / 180, n = o[1] * lt / 180) : [e / lt * 180, n / lt * 180];
        }, i;
      }
      function wu(t, e) {
        var n = Math.sin(t), r = (n + Math.sin(e)) / 2, i = 1 + n * (2 * r - n), o = Math.sqrt(i) / r;
        function a(u, s) {
          var l = Math.sqrt(i - 2 * r * Math.sin(s)) / r;
          return [l * Math.sin(u *= r), o - l * Math.cos(u)];
        }
        return a.invert = function(u, s) {
          var l = o - s;
          return [Math.atan2(u, l) / r, qe((i - (u * u + l * l) * r * r) / (2 * r))];
        }, a;
      }
      (c.geo.conicEqualArea = function() {
        return Ni(wu);
      }).raw = wu, c.geo.albers = function() {
        return c.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
      }, c.geo.albersUsa = function() {
        var t = c.geo.albers(), e = c.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), n = c.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), r, i = {
          point: function(l, f) {
            r = [l, f];
          }
        }, o, a, u;
        function s(l) {
          var f = l[0], h = l[1];
          return r = null, o(f, h), r || (a(f, h), r) || u(f, h), r;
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
          return o = t.translate(l).clipExtent([[h - 0.455 * f, d - 0.238 * f], [h + 0.455 * f, d + 0.238 * f]]).stream(i).point, a = e.translate([h - 0.307 * f, d + 0.201 * f]).clipExtent([[h - 0.425 * f + U, d + 0.12 * f + U], [h - 0.214 * f - U, d + 0.234 * f - U]]).stream(i).point, u = n.translate([h - 0.205 * f, d + 0.212 * f]).clipExtent([[h - 0.214 * f + U, d + 0.166 * f + U], [h - 0.115 * f - U, d + 0.234 * f - U]]).stream(i).point, s;
        }, s.scale(1070);
      };
      var Ti, Ri, Ie = {
        point: ut,
        lineStart: ut,
        lineEnd: ut,
        polygonStart: function() {
          Ri = 0, Ie.lineStart = nl;
        },
        polygonEnd: function() {
          Ie.lineStart = Ie.lineEnd = Ie.point = ut, Ti += B(Ri / 2);
        }
      };
      function nl() {
        var t, e, n, r;
        Ie.point = function(o, a) {
          Ie.point = i, t = n = o, e = r = a;
        };
        function i(o, a) {
          Ri += r * o - n * a, n = o, r = a;
        }
        Ie.lineEnd = function() {
          i(t, e);
        };
      }
      var Er, Ar, zr, Nr, rl = {
        point: il,
        lineStart: ut,
        lineEnd: ut,
        polygonStart: ut,
        polygonEnd: ut
      };
      function il(t, e) {
        t < Er && (Er = t), t > zr && (zr = t), e < Ar && (Ar = e), e > Nr && (Nr = e);
      }
      function ol() {
        var t = bu(4.5), e = [], n = {
          point: r,
          lineStart: function() {
            n.point = i;
          },
          lineEnd: a,
          polygonStart: function() {
            n.lineEnd = u;
          },
          polygonEnd: function() {
            n.lineEnd = a, n.point = r;
          },
          pointRadius: function(s) {
            return t = bu(s), n;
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
        function a() {
          n.point = r;
        }
        function u() {
          e.push("Z");
        }
        return n;
      }
      function bu(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var he = {
        point: tn,
        lineStart: Mu,
        lineEnd: xu,
        polygonStart: function() {
          he.lineStart = ul;
        },
        polygonEnd: function() {
          he.point = tn, he.lineStart = Mu, he.lineEnd = xu;
        }
      };
      function tn(t, e) {
        Ke += t, Je += e, ++ze;
      }
      function Mu() {
        var t, e;
        he.point = function(r, i) {
          he.point = n, tn(t = r, e = i);
        };
        function n(r, i) {
          var o = r - t, a = i - e, u = Math.sqrt(o * o + a * a);
          De += u * (t + r) / 2, $e += u * (e + i) / 2, Me += u, tn(t = r, e = i);
        }
      }
      function xu() {
        he.point = tn;
      }
      function ul() {
        var t, e, n, r;
        he.point = function(o, a) {
          he.point = i, tn(t = n = o, e = r = a);
        };
        function i(o, a) {
          var u = o - n, s = a - r, l = Math.sqrt(u * u + s * s);
          De += l * (n + o) / 2, $e += l * (r + a) / 2, Me += l, l = r * o - n * a, bn += l * (n + o), Mn += l * (r + a), Fe += l * 3, tn(n = o, r = a);
        }
        he.lineEnd = function() {
          i(t, e);
        };
      }
      function al(t) {
        var e = 4.5, n = {
          point: r,
          lineStart: function() {
            n.point = i;
          },
          lineEnd: a,
          polygonStart: function() {
            n.lineEnd = u;
          },
          polygonEnd: function() {
            n.lineEnd = a, n.point = r;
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
        function a() {
          n.point = r;
        }
        function u() {
          t.closePath();
        }
        return n;
      }
      function ku(t) {
        var e = 0.5, n = Math.cos(30 * st), r = 16;
        function i(s) {
          return (r ? a : o)(s);
        }
        function o(s) {
          return Cu(s, function(l, f) {
            l = t(l, f), s.point(l[0], l[1]);
          });
        }
        function a(s) {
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
            var T = Qe([D, A]), P = t(D, A);
            u(g, v, p, M, _, y, g = P[0], v = P[1], p = D, M = T[0], _ = T[1], y = T[2], r, s), s.point(g, v);
          }
          function N() {
            C.point = S, s.lineEnd();
          }
          function R() {
            k(), C.point = F, C.lineEnd = q;
          }
          function F(D, A) {
            x(l = D, A), f = g, h = v, d = M, m = _, b = y, C.point = x;
          }
          function q() {
            u(g, v, p, M, _, y, f, h, l, d, m, b, r, s), C.lineEnd = N, N();
          }
          return C;
        }
        function u(s, l, f, h, d, m, b, p, g, v, M, _, y, C) {
          var S = b - s, k = p - l, x = S * S + k * k;
          if (x > 4 * e && y--) {
            var N = h + v, R = d + M, F = m + _, q = Math.sqrt(N * N + R * R + F * F), D = Math.asin(F /= q), A = B(B(F) - 1) < U || B(f - g) < U ? (f + g) / 2 : Math.atan2(R, N), T = t(A, D), P = T[0], z = T[1], L = P - s, Y = z - l, rt = k * L - S * Y;
            (rt * rt / x > e || B((S * L + k * Y) / x - 0.5) > 0.3 || h * v + d * M + m * _ < n) && (u(s, l, f, h, d, m, P, z, A, N /= q, R /= q, F, y, C), C.point(P, z), u(P, z, A, N, R, F, b, p, g, v, M, _, y, C));
          }
        }
        return i.precision = function(s) {
          return arguments.length ? (r = (e = s * s) > 0 && 16, i) : Math.sqrt(e);
        }, i;
      }
      c.geo.path = function() {
        var t = 4.5, e, n, r, i, o;
        function a(s) {
          return s && (typeof t == "function" && i.pointRadius(+t.apply(this, arguments)), (!o || !o.valid) && (o = r(i)), c.geo.stream(s, o)), i.result();
        }
        a.area = function(s) {
          return Ti = 0, c.geo.stream(s, r(Ie)), Ti;
        }, a.centroid = function(s) {
          return Ke = Je = ze = De = $e = Me = bn = Mn = Fe = 0, c.geo.stream(s, r(he)), Fe ? [bn / Fe, Mn / Fe] : Me ? [De / Me, $e / Me] : ze ? [Ke / ze, Je / ze] : [NaN, NaN];
        }, a.bounds = function(s) {
          return zr = Nr = -(Er = Ar = 1 / 0), c.geo.stream(s, r(rl)), [[Er, Ar], [zr, Nr]];
        }, a.projection = function(s) {
          return arguments.length ? (r = (e = s) ? s.stream || sl(s) : Tt, u()) : e;
        }, a.context = function(s) {
          return arguments.length ? (i = (n = s) == null ? new ol() : new al(s), typeof t != "function" && i.pointRadius(t), u()) : n;
        }, a.pointRadius = function(s) {
          return arguments.length ? (t = typeof s == "function" ? s : (i.pointRadius(+s), +s), a) : t;
        };
        function u() {
          return o = null, a;
        }
        return a.projection(c.geo.albersUsa()).context(null);
      };
      function sl(t) {
        var e = ku(function(n, r) {
          return t([n * Nt, r * Nt]);
        });
        return function(n) {
          return Eu(e(n));
        };
      }
      c.geo.transform = function(t) {
        return {
          stream: function(e) {
            var n = new Su(e);
            for (var r in t) n[r] = t[r];
            return n;
          }
        };
      };
      function Su(t) {
        this.stream = t;
      }
      Su.prototype = {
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
      function Cu(t, e) {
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
      c.geo.projection = Oe, c.geo.projectionMutator = Li;
      function Oe(t) {
        return Li(function() {
          return t;
        })();
      }
      function Li(t) {
        var e, n, r, i = ku(function(x, N) {
          return x = e(x, N), [x[0] * o + m, b - x[1] * o];
        }), o = 150, a = 480, u = 250, s = 0, l = 0, f = 0, h = 0, d = 0, m, b, p = vu, g = Tt, v = null, M = null, _;
        function y(x) {
          return x = r(x[0] * st, x[1] * st), [x[0] * o + m, b - x[1] * o];
        }
        function C(x) {
          return x = r.invert((x[0] - m) / o, (b - x[1]) / o), x && [x[0] * Nt, x[1] * Nt];
        }
        y.stream = function(x) {
          return _ && (_.valid = !1), _ = Eu(p(n, i(g(x)))), _.valid = !0, _;
        }, y.clipAngle = function(x) {
          return arguments.length ? (p = x == null ? (v = x, vu) : el((v = +x) * st), k()) : v;
        }, y.clipExtent = function(x) {
          return arguments.length ? (M = x, g = x ? yu(x[0][0], x[0][1], x[1][0], x[1][1]) : Tt, k()) : M;
        }, y.scale = function(x) {
          return arguments.length ? (o = +x, S()) : o;
        }, y.translate = function(x) {
          return arguments.length ? (a = +x[0], u = +x[1], S()) : [a, u];
        }, y.center = function(x) {
          return arguments.length ? (s = x[0] % 360 * st, l = x[1] % 360 * st, S()) : [s * Nt, l * Nt];
        }, y.rotate = function(x) {
          return arguments.length ? (f = x[0] % 360 * st, h = x[1] % 360 * st, d = x.length > 2 ? x[2] % 360 * st : 0, S()) : [f * Nt, h * Nt, d * Nt];
        }, c.rebind(y, i, "precision");
        function S() {
          r = hu(n = Pi(f, h, d), e);
          var x = e(s, l);
          return m = a - x[0] * o, b = u + x[1] * o, k();
        }
        function k() {
          return _ && (_.valid = !1, _ = null), y;
        }
        return function() {
          return e = t.apply(this, arguments), y.invert = e.invert && C, S();
        };
      }
      function Eu(t) {
        return Cu(t, function(e, n) {
          t.point(e * st, n * st);
        });
      }
      function On(t, e) {
        return [t, e];
      }
      (c.geo.equirectangular = function() {
        return Oe(On);
      }).raw = On.invert = On, c.geo.rotation = function(t) {
        t = Pi(t[0] % 360 * st, t[1] * st, t.length > 2 ? t[2] * st : 0);
        function e(n) {
          return n = t(n[0] * st, n[1] * st), n[0] *= Nt, n[1] *= Nt, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * st, n[1] * st), n[0] *= Nt, n[1] *= Nt, n;
        }, e;
      };
      function Au(t, e) {
        return [t > lt ? t - ne : t < -lt ? t + ne : t, e];
      }
      Au.invert = On;
      function Pi(t, e, n) {
        return t ? e || n ? hu(Nu(t), Tu(e, n)) : Nu(t) : e || n ? Tu(e, n) : Au;
      }
      function zu(t) {
        return function(e, n) {
          return e += t, [e > lt ? e - ne : e < -lt ? e + ne : e, n];
        };
      }
      function Nu(t) {
        var e = zu(t);
        return e.invert = zu(-t), e;
      }
      function Tu(t, e) {
        var n = Math.cos(t), r = Math.sin(t), i = Math.cos(e), o = Math.sin(e);
        function a(u, s) {
          var l = Math.cos(s), f = Math.cos(u) * l, h = Math.sin(u) * l, d = Math.sin(s), m = d * n + f * r;
          return [Math.atan2(h * i - m * o, f * n - d * r), qe(m * i + h * o)];
        }
        return a.invert = function(u, s) {
          var l = Math.cos(s), f = Math.cos(u) * l, h = Math.sin(u) * l, d = Math.sin(s), m = d * i - h * o;
          return [Math.atan2(h * i + d * o, f * n + m * r), qe(m * n - f * r)];
        }, a;
      }
      c.geo.circle = function() {
        var t = [0, 0], e, n = 6, r;
        function i() {
          var o = typeof t == "function" ? t.apply(this, arguments) : t, a = Pi(-o[0] * st, -o[1] * st, 0).invert, u = [];
          return r(null, null, 1, {
            point: function(s, l) {
              u.push(s = a(s, l)), s[0] *= Nt, s[1] *= Nt;
            }
          }), {
            type: "Polygon",
            coordinates: [u]
          };
        }
        return i.origin = function(o) {
          return arguments.length ? (t = o, i) : t;
        }, i.angle = function(o) {
          return arguments.length ? (r = qi((e = +o) * st, n * st), i) : e;
        }, i.precision = function(o) {
          return arguments.length ? (r = qi(e * st, (n = +o) * st), i) : n;
        }, i.angle(90);
      };
      function qi(t, e) {
        var n = Math.cos(t), r = Math.sin(t);
        return function(i, o, a, u) {
          var s = a * e;
          i != null ? (i = Ru(n, i), o = Ru(n, o), (a > 0 ? i < o : i > o) && (i += a * ne)) : (i = t + a * ne, o = t - 0.5 * s);
          for (var l, f = i; a > 0 ? f > o : f < o; f -= s)
            u.point((l = Mr([n, -r * Math.cos(f), -r * Math.sin(f)]))[0], l[1]);
        };
      }
      function Ru(t, e) {
        var n = Qe(e);
        n[0] -= t, br(n);
        var r = $o(-n[1]);
        return ((-n[2] < 0 ? -r : r) + 2 * Math.PI - U) % (2 * Math.PI);
      }
      c.geo.distance = function(t, e) {
        var n = (e[0] - t[0]) * st, r = t[1] * st, i = e[1] * st, o = Math.sin(n), a = Math.cos(n), u = Math.sin(r), s = Math.cos(r), l = Math.sin(i), f = Math.cos(i), h;
        return Math.atan2(Math.sqrt((h = f * o) * h + (h = s * l - u * f * a) * h), u * l + s * f * a);
      }, c.geo.graticule = function() {
        var t, e, n, r, i, o, a, u, s = 10, l = s, f = 90, h = 360, d, m, b, p, g = 2.5;
        function v() {
          return {
            type: "MultiLineString",
            coordinates: M()
          };
        }
        function M() {
          return c.range(Math.ceil(r / f) * f, n, f).map(b).concat(c.range(Math.ceil(u / h) * h, a, h).map(p)).concat(c.range(Math.ceil(e / s) * s, t, s).filter(function(_) {
            return B(_ % f) > U;
          }).map(d)).concat(c.range(Math.ceil(o / l) * l, i, l).filter(function(_) {
            return B(_ % h) > U;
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
            coordinates: [b(r).concat(p(a).slice(1), b(n).reverse().slice(1), p(u).reverse().slice(1))]
          };
        }, v.extent = function(_) {
          return arguments.length ? v.majorExtent(_).minorExtent(_) : v.minorExtent();
        }, v.majorExtent = function(_) {
          return arguments.length ? (r = +_[0][0], n = +_[1][0], u = +_[0][1], a = +_[1][1], r > n && (_ = r, r = n, n = _), u > a && (_ = u, u = a, a = _), v.precision(g)) : [[r, u], [n, a]];
        }, v.minorExtent = function(_) {
          return arguments.length ? (e = +_[0][0], t = +_[1][0], o = +_[0][1], i = +_[1][1], e > t && (_ = e, e = t, t = _), o > i && (_ = o, o = i, i = _), v.precision(g)) : [[e, o], [t, i]];
        }, v.step = function(_) {
          return arguments.length ? v.majorStep(_).minorStep(_) : v.minorStep();
        }, v.majorStep = function(_) {
          return arguments.length ? (f = +_[0], h = +_[1], v) : [f, h];
        }, v.minorStep = function(_) {
          return arguments.length ? (s = +_[0], l = +_[1], v) : [s, l];
        }, v.precision = function(_) {
          return arguments.length ? (g = +_, d = Lu(o, i, 90), m = Pu(e, t, g), b = Lu(u, a, 90), p = Pu(r, n, g), v) : g;
        }, v.majorExtent([[-180, -90 + U], [180, 90 - U]]).minorExtent([[-180, -80 - U], [180, 80 + U]]);
      };
      function Lu(t, e, n) {
        var r = c.range(t, e - U, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [i, o];
          });
        };
      }
      function Pu(t, e, n) {
        var r = c.range(t, e - U, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [o, i];
          });
        };
      }
      function Di(t) {
        return t.source;
      }
      function $i(t) {
        return t.target;
      }
      c.geo.greatArc = function() {
        var t = Di, e, n = $i, r;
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
        return ll(t[0] * st, t[1] * st, e[0] * st, e[1] * st);
      };
      function ll(t, e, n, r) {
        var i = Math.cos(e), o = Math.sin(e), a = Math.cos(r), u = Math.sin(r), s = i * Math.cos(t), l = i * Math.sin(t), f = a * Math.cos(n), h = a * Math.sin(n), d = 2 * Math.asin(Math.sqrt(Io(r - e) + i * a * Io(n - t))), m = 1 / Math.sin(d), b = d ? function(p) {
          var g = Math.sin(p *= d) * m, v = Math.sin(d - p) * m, M = v * s + g * f, _ = v * l + g * h, y = v * o + g * u;
          return [Math.atan2(_, M) * Nt, Math.atan2(y, Math.sqrt(M * M + _ * _)) * Nt];
        } : function() {
          return [t * Nt, e * Nt];
        };
        return b.distance = d, b;
      }
      c.geo.length = function(t) {
        return Fi = 0, c.geo.stream(t, xn), Fi;
      };
      var Fi, xn = {
        sphere: ut,
        point: ut,
        lineStart: cl,
        lineEnd: ut,
        polygonStart: ut,
        polygonEnd: ut
      };
      function cl() {
        var t, e, n;
        xn.point = function(i, o) {
          t = i * st, e = Math.sin(o *= st), n = Math.cos(o), xn.point = r;
        }, xn.lineEnd = function() {
          xn.point = xn.lineEnd = ut;
        };
        function r(i, o) {
          var a = Math.sin(o *= st), u = Math.cos(o), s = B((i *= st) - t), l = Math.cos(s);
          Fi += Math.atan2(Math.sqrt((s = u * Math.sin(s)) * s + (s = n * a - e * u * l) * s), e * a + n * u * l), t = i, e = a, n = u;
        }
      }
      function Un(t, e) {
        function n(r, i) {
          var o = Math.cos(r), a = Math.cos(i), u = t(o * a);
          return [u * a * Math.sin(r), u * Math.sin(i)];
        }
        return n.invert = function(r, i) {
          var o = Math.sqrt(r * r + i * i), a = e(o), u = Math.sin(a), s = Math.cos(a);
          return [Math.atan2(r * u, o * s), Math.asin(o && i * u / o)];
        }, n;
      }
      var qu = Un(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (c.geo.azimuthalEqualArea = function() {
        return Oe(qu);
      }).raw = qu;
      var Du = Un(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, Tt);
      (c.geo.azimuthalEquidistant = function() {
        return Oe(Du);
      }).raw = Du;
      function $u(t, e) {
        var n = Math.cos(t), r = function(u) {
          return Math.tan(lt / 4 + u / 2);
        }, i = t === e ? Math.sin(t) : Math.log(n / Math.cos(e)) / Math.log(r(e) / r(t)), o = n * Math.pow(r(t), i) / i;
        if (!i) return Tr;
        function a(u, s) {
          o > 0 ? s < -Lt + U && (s = -Lt + U) : s > Lt - U && (s = Lt - U);
          var l = o / Math.pow(r(s), i);
          return [l * Math.sin(i * u), o - l * Math.cos(i * u)];
        }
        return a.invert = function(u, s) {
          var l = o - s, f = Do(i) * Math.sqrt(u * u + l * l);
          return [Math.atan2(u, l) / i, 2 * Math.atan(Math.pow(o / f, 1 / i)) - Lt];
        }, a;
      }
      (c.geo.conicConformal = function() {
        return Ni($u);
      }).raw = $u;
      function Fu(t, e) {
        var n = Math.cos(t), r = t === e ? Math.sin(t) : (n - Math.cos(e)) / (e - t), i = n / r + t;
        if (B(r) < U) return On;
        function o(a, u) {
          var s = i - u;
          return [s * Math.sin(r * a), i - s * Math.cos(r * a)];
        }
        return o.invert = function(a, u) {
          var s = i - u;
          return [Math.atan2(a, s) / r, i - Do(r) * Math.sqrt(a * a + s * s)];
        }, o;
      }
      (c.geo.conicEquidistant = function() {
        return Ni(Fu);
      }).raw = Fu;
      var Iu = Un(function(t) {
        return 1 / t;
      }, Math.atan);
      (c.geo.gnomonic = function() {
        return Oe(Iu);
      }).raw = Iu;
      function Tr(t, e) {
        return [t, Math.log(Math.tan(lt / 4 + e / 2))];
      }
      Tr.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - Lt];
      };
      function Ou(t) {
        var e = Oe(t), n = e.scale, r = e.translate, i = e.clipExtent, o;
        return e.scale = function() {
          var a = n.apply(e, arguments);
          return a === e ? o ? e.clipExtent(null) : e : a;
        }, e.translate = function() {
          var a = r.apply(e, arguments);
          return a === e ? o ? e.clipExtent(null) : e : a;
        }, e.clipExtent = function(a) {
          var u = i.apply(e, arguments);
          if (u === e) {
            if (o = a == null) {
              var s = lt * n(), l = r();
              i([[l[0] - s, l[1] - s], [l[0] + s, l[1] + s]]);
            }
          } else o && (u = null);
          return u;
        }, e.clipExtent(null);
      }
      (c.geo.mercator = function() {
        return Ou(Tr);
      }).raw = Tr;
      var Uu = Un(function() {
        return 1;
      }, Math.asin);
      (c.geo.orthographic = function() {
        return Oe(Uu);
      }).raw = Uu;
      var Bu = Un(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (c.geo.stereographic = function() {
        return Oe(Bu);
      }).raw = Bu;
      function Ii(t, e) {
        return [Math.log(Math.tan(lt / 4 + e / 2)), -t];
      }
      Ii.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - Lt];
      }, (c.geo.transverseMercator = function() {
        var t = Ou(Ii), e = t.center, n = t.rotate;
        return t.center = function(r) {
          return r ? e([-r[1], r[0]]) : (r = e(), [r[1], -r[0]]);
        }, t.rotate = function(r) {
          return r ? n([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = n(), [r[0], r[1], r[2] - 90]);
        }, n([0, 0, 90]);
      }).raw = Ii, c.geom = {};
      function kn(t) {
        return t[0];
      }
      function Bn(t) {
        return t[1];
      }
      c.geom.hull = function(t) {
        var e = kn, n = Bn;
        if (arguments.length) return r(t);
        function r(i) {
          if (i.length < 3) return [];
          var o = Ct(e), a = Ct(n), u, s = i.length, l = [], f = [];
          for (u = 0; u < s; u++)
            l.push([+o.call(this, i[u], u), +a.call(this, i[u], u), u]);
          for (l.sort(fl), u = 0; u < s; u++) f.push([l[u][0], -l[u][1]]);
          var h = ju(l), d = ju(f), m = d[0] === h[0], b = d[d.length - 1] === h[h.length - 1], p = [];
          for (u = h.length - 1; u >= 0; --u) p.push(i[l[h[u]][2]]);
          for (u = +m; u < d.length - b; ++u) p.push(i[l[d[u]][2]]);
          return p;
        }
        return r.x = function(i) {
          return arguments.length ? (e = i, r) : e;
        }, r.y = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r;
      };
      function ju(t) {
        for (var e = t.length, n = [0, 1], r = 2, i = 2; i < e; i++) {
          for (; r > 1 && ci(t[n[r - 2]], t[n[r - 1]], t[i]) <= 0; ) --r;
          n[r++] = i;
        }
        return n.slice(0, r);
      }
      function fl(t, e) {
        return t[0] - e[0] || t[1] - e[1];
      }
      c.geom.polygon = function(t) {
        return gn(t, Rr), t;
      };
      var Rr = c.geom.polygon.prototype = [];
      Rr.area = function() {
        for (var t = -1, e = this.length, n, r = this[e - 1], i = 0; ++t < e; )
          n = r, r = this[t], i += n[1] * r[0] - n[0] * r[1];
        return i * 0.5;
      }, Rr.centroid = function(t) {
        var e = -1, n = this.length, r = 0, i = 0, o, a = this[n - 1], u;
        for (arguments.length || (t = -1 / (6 * this.area())); ++e < n; )
          o = a, a = this[e], u = o[0] * a[1] - a[0] * o[1], r += (o[0] + a[0]) * u, i += (o[1] + a[1]) * u;
        return [r * t, i * t];
      }, Rr.clip = function(t) {
        for (var e, n = Hu(t), r = -1, i = this.length - Hu(this), o, a, u = this[i - 1], s, l, f; ++r < i; ) {
          for (e = t.slice(), t.length = 0, s = this[r], l = e[(a = e.length - n) - 1], o = -1; ++o < a; )
            f = e[o], Oi(f, u, s) ? (Oi(l, u, s) || t.push(Ui(l, f, u, s)), t.push(f)) : Oi(l, u, s) && t.push(Ui(l, f, u, s)), l = f;
          n && t.push(t[0]), u = s;
        }
        return t;
      };
      function Oi(t, e, n) {
        return (n[0] - e[0]) * (t[1] - e[1]) < (n[1] - e[1]) * (t[0] - e[0]);
      }
      function Ui(t, e, n, r) {
        var i = t[0], o = n[0], a = e[0] - i, u = r[0] - o, s = t[1], l = n[1], f = e[1] - s, h = r[1] - l, d = (u * (s - l) - h * (i - o)) / (h * a - u * f);
        return [i + d * a, s + d * f];
      }
      function Hu(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var Sn, en, Cn, Gu = [], Bi, jn, Yu = [];
      function hl() {
        qr(this), this.edge = this.site = this.circle = null;
      }
      function Vu(t) {
        var e = Gu.pop() || new hl();
        return e.site = t, e;
      }
      function ji(t) {
        An(t), Cn.remove(t), Gu.push(t), qr(t);
      }
      function dl(t) {
        var e = t.circle, n = e.x, r = e.cy, i = {
          x: n,
          y: r
        }, o = t.P, a = t.N, u = [t];
        ji(t);
        for (var s = o; s.circle && B(n - s.circle.x) < U && B(r - s.circle.cy) < U; )
          o = s.P, u.unshift(s), ji(s), s = o;
        u.unshift(s), An(s);
        for (var l = a; l.circle && B(n - l.circle.x) < U && B(r - l.circle.cy) < U; )
          a = l.N, u.push(l), ji(l), l = a;
        u.push(l), An(l);
        var f = u.length, h;
        for (h = 1; h < f; ++h)
          l = u[h], s = u[h - 1], Lr(l.edge, s.site, l.site, i);
        s = u[0], l = u[f - 1], l.edge = Hn(s.site, l.site, null, i), En(s), En(l);
      }
      function pl(t) {
        for (var e = t.x, n = t.y, r, i, o, a, u = Cn._; u; )
          if (o = Xu(u, n) - e, o > U) u = u.L;
          else if (a = e - gl(u, n), a > U) {
            if (!u.R) {
              r = u;
              break;
            }
            u = u.R;
          } else {
            o > -U ? (r = u.P, i = u) : a > -U ? (r = u, i = u.N) : r = i = u;
            break;
          }
        var s = Vu(t);
        if (Cn.insert(r, s), !(!r && !i)) {
          if (r === i) {
            An(r), i = Vu(r.site), Cn.insert(s, i), s.edge = i.edge = Hn(r.site, s.site), En(r), En(i);
            return;
          }
          if (!i) {
            s.edge = Hn(r.site, s.site);
            return;
          }
          An(r), An(i);
          var l = r.site, f = l.x, h = l.y, d = t.x - f, m = t.y - h, b = i.site, p = b.x - f, g = b.y - h, v = 2 * (d * g - m * p), M = d * d + m * m, _ = p * p + g * g, y = {
            x: (g * M - m * _) / v + f,
            y: (d * _ - p * M) / v + h
          };
          Lr(i.edge, l, b, y), s.edge = Hn(l, t, null, y), i.edge = Hn(t, b, null, y), En(r), En(i);
        }
      }
      function Xu(t, e) {
        var n = t.site, r = n.x, i = n.y, o = i - e;
        if (!o) return r;
        var a = t.P;
        if (!a) return -1 / 0;
        n = a.site;
        var u = n.x, s = n.y, l = s - e;
        if (!l) return u;
        var f = u - r, h = 1 / o - 1 / l, d = f / l;
        return h ? (-d + Math.sqrt(d * d - 2 * h * (f * f / (-2 * l) - s + l / 2 + i - o / 2))) / h + r : (r + u) / 2;
      }
      function gl(t, e) {
        var n = t.N;
        if (n) return Xu(n, e);
        var r = t.site;
        return r.y === e ? r.x : 1 / 0;
      }
      function Wu(t) {
        this.site = t, this.edges = [];
      }
      Wu.prototype.prepare = function() {
        for (var t = this.edges, e = t.length, n; e--; )
          n = t[e].edge, (!n.b || !n.a) && t.splice(e, 1);
        return t.sort(Zu), t.length;
      };
      function ml(t) {
        for (var e = t[0][0], n = t[1][0], r = t[0][1], i = t[1][1], o, a, u, s, l = en, f = l.length, h, d, m, b, p, g; f--; )
          if (h = l[f], !(!h || !h.prepare()))
            for (m = h.edges, b = m.length, d = 0; d < b; )
              g = m[d].end(), u = g.x, s = g.y, p = m[++d % b].start(), o = p.x, a = p.y, (B(u - o) > U || B(s - a) > U) && (m.splice(d, 0, new Pr(wl(h.site, g, B(u - e) < U && i - s > U ? {
                x: e,
                y: B(o - e) < U ? a : i
              } : B(s - i) < U && n - u > U ? {
                x: B(a - i) < U ? o : n,
                y: i
              } : B(u - n) < U && s - r > U ? {
                x: n,
                y: B(o - n) < U ? a : r
              } : B(s - r) < U && u - e > U ? {
                x: B(a - r) < U ? o : e,
                y: r
              } : null), h.site, null)), ++b);
      }
      function Zu(t, e) {
        return e.angle - t.angle;
      }
      function vl() {
        qr(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function En(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var r = e.site, i = t.site, o = n.site;
          if (r !== o) {
            var a = i.x, u = i.y, s = r.x - a, l = r.y - u, f = o.x - a, g = o.y - u, h = 2 * (s * g - l * f);
            if (!(h >= -er)) {
              var d = s * s + l * l, m = f * f + g * g, b = (g * d - l * m) / h, p = (s * m - f * d) / h, g = p + u, v = Yu.pop() || new vl();
              v.arc = t, v.site = i, v.x = b + a, v.y = g + Math.sqrt(b * b + p * p), v.cy = g, t.circle = v;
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
      function An(t) {
        var e = t.circle;
        e && (e.P || (Bi = e.N), jn.remove(e), Yu.push(e), qr(e), t.circle = null);
      }
      function _l(t) {
        for (var e = Sn, n = _u(t[0][0], t[0][1], t[1][0], t[1][1]), r = e.length, i; r--; )
          i = e[r], (!yl(i, t) || !n(i) || B(i.a.x - i.b.x) < U && B(i.a.y - i.b.y) < U) && (i.a = i.b = null, e.splice(r, 1));
      }
      function yl(t, e) {
        var n = t.b;
        if (n) return !0;
        var r = t.a, i = e[0][0], o = e[1][0], a = e[0][1], u = e[1][1], s = t.l, l = t.r, f = s.x, h = s.y, d = l.x, m = l.y, b = (f + d) / 2, p = (h + m) / 2, g, v;
        if (m === h) {
          if (b < i || b >= o) return;
          if (f > d) {
            if (!r) r = {
              x: b,
              y: a
            };
            else if (r.y >= u) return;
            n = {
              x: b,
              y: u
            };
          } else {
            if (!r) r = {
              x: b,
              y: u
            };
            else if (r.y < a) return;
            n = {
              x: b,
              y: a
            };
          }
        } else if (g = (f - d) / (m - h), v = p - g * b, g < -1 || g > 1)
          if (f > d) {
            if (!r) r = {
              x: (a - v) / g,
              y: a
            };
            else if (r.y >= u) return;
            n = {
              x: (u - v) / g,
              y: u
            };
          } else {
            if (!r) r = {
              x: (u - v) / g,
              y: u
            };
            else if (r.y < a) return;
            n = {
              x: (a - v) / g,
              y: a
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
      function Qu(t, e) {
        this.l = t, this.r = e, this.a = this.b = null;
      }
      function Hn(t, e, n, r) {
        var i = new Qu(t, e);
        return Sn.push(i), n && Lr(i, t, e, n), r && Lr(i, e, t, r), en[t.i].edges.push(new Pr(i, t, e)), en[e.i].edges.push(new Pr(i, e, t)), i;
      }
      function wl(t, e, n) {
        var r = new Qu(t, null);
        return r.a = e, r.b = n, Sn.push(r), r;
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
      function Hi() {
        this._ = null;
      }
      function qr(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      Hi.prototype = {
        insert: function(t, e) {
          var n, r, i;
          if (t) {
            if (e.P = t, e.N = t.N, t.N && (t.N.P = e), t.N = e, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = e;
            } else
              t.R = e;
            n = t;
          } else this._ ? (t = Ku(this._), e.P = null, e.N = t, t.P = t.L = e, n = t) : (e.P = e.N = null, this._ = e, n = null);
          for (e.L = e.R = null, e.U = n, e.C = !0, t = e; n && n.C; )
            r = n.U, n === r.L ? (i = r.R, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.R && (Gn(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Yn(this, r))) : (i = r.L, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.L && (Yn(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Gn(this, r))), n = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var e = t.U, n, r = t.L, i = t.R, o, a;
          if (r ? i ? o = Ku(i) : o = r : o = i, e ? e.L === t ? e.L = o : e.R = o : this._ = o, r && i ? (a = o.C, o.C = t.C, o.L = r, r.U = o, o !== i ? (e = o.U, o.U = t.U, t = o.R, e.L = t, o.R = i, i.U = o) : (o.U = e, e = o, t = o.R)) : (a = t.C, t = o), t && (t.U = e), !a) {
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
      function Ku(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function Gi(t, e) {
        var n = t.sort(bl).pop(), r, i, o;
        for (Sn = [], en = new Array(t.length), Cn = new Hi(), jn = new Hi(); ; )
          if (o = Bi, n && (!o || n.y < o.y || n.y === o.y && n.x < o.x))
            (n.x !== r || n.y !== i) && (en[n.i] = new Wu(n), pl(n), r = n.x, i = n.y), n = t.pop();
          else if (o)
            dl(o.arc);
          else
            break;
        e && (_l(e), ml(e));
        var a = {
          cells: en,
          edges: Sn
        };
        return Cn = jn = Sn = en = null, a;
      }
      function bl(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      c.geom.voronoi = function(t) {
        var e = kn, n = Bn, r = e, i = n, o = Dr;
        if (t) return a(t);
        function a(s) {
          var l = new Array(s.length), f = o[0][0], h = o[0][1], d = o[1][0], m = o[1][1];
          return Gi(u(s), o).cells.forEach(function(b, p) {
            var g = b.edges, v = b.site, M = l[p] = g.length ? g.map(function(_) {
              var y = _.start();
              return [y.x, y.y];
            }) : v.x >= f && v.x <= d && v.y >= h && v.y <= m ? [[f, m], [d, m], [d, h], [f, h]] : [];
            M.point = s[p];
          }), l;
        }
        function u(s) {
          return s.map(function(l, f) {
            return {
              x: Math.round(r(l, f) / U) * U,
              y: Math.round(i(l, f) / U) * U,
              i: f
            };
          });
        }
        return a.links = function(s) {
          return Gi(u(s)).edges.filter(function(l) {
            return l.l && l.r;
          }).map(function(l) {
            return {
              source: s[l.l.i],
              target: s[l.r.i]
            };
          });
        }, a.triangles = function(s) {
          var l = [];
          return Gi(u(s)).cells.forEach(function(f, h) {
            for (var d = f.site, m = f.edges.sort(Zu), b = -1, p = m.length, g, v = m[p - 1].edge, M = v.l === d ? v.r : v.l; ++b < p; )
              g = M, v = m[b].edge, M = v.l === d ? v.r : v.l, h < g.i && h < M.i && Ml(d, g, M) < 0 && l.push([s[h], s[g.i], s[M.i]]);
          }), l;
        }, a.x = function(s) {
          return arguments.length ? (r = Ct(e = s), a) : e;
        }, a.y = function(s) {
          return arguments.length ? (i = Ct(n = s), a) : n;
        }, a.clipExtent = function(s) {
          return arguments.length ? (o = s ?? Dr, a) : o === Dr ? null : o;
        }, a.size = function(s) {
          return arguments.length ? a.clipExtent(s && [[0, 0], s]) : o === Dr ? null : o && o[1];
        }, a;
      };
      var Dr = [[-1e6, -1e6], [1e6, 1e6]];
      function Ml(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      c.geom.delaunay = function(t) {
        return c.geom.voronoi().triangles(t);
      }, c.geom.quadtree = function(t, e, n, r, i) {
        var o = kn, a = Bn, u;
        if (u = arguments.length)
          return o = xl, a = kl, u === 3 && (i = n, r = e, n = e = 0), s(t);
        function s(l) {
          var f, h = Ct(o), d = Ct(a), m, b, p, g, v, M, _, y;
          if (e != null)
            v = e, M = n, _ = r, y = i;
          else if (_ = y = -(v = M = 1 / 0), m = [], b = [], g = l.length, u) for (p = 0; p < g; ++p)
            f = l[p], f.x < v && (v = f.x), f.y < M && (M = f.y), f.x > _ && (_ = f.x), f.y > y && (y = f.y), m.push(f.x), b.push(f.y);
          else for (p = 0; p < g; ++p) {
            var C = +h(f = l[p], p), S = +d(f, p);
            C < v && (v = C), S < M && (M = S), C > _ && (_ = C), S > y && (y = S), m.push(C), b.push(S);
          }
          var k = _ - v, x = y - M;
          k > x ? y = M + k : _ = v + x;
          function N(q, D, A, T, P, z, L, Y) {
            if (!(isNaN(A) || isNaN(T)))
              if (q.leaf) {
                var rt = q.x, ct = q.y;
                if (rt != null)
                  if (B(rt - A) + B(ct - T) < 0.01)
                    R(q, D, A, T, P, z, L, Y);
                  else {
                    var kt = q.point;
                    q.x = q.y = q.point = null, R(q, kt, rt, ct, P, z, L, Y), R(q, D, A, T, P, z, L, Y);
                  }
                else
                  q.x = A, q.y = T, q.point = D;
              } else
                R(q, D, A, T, P, z, L, Y);
          }
          function R(q, D, A, T, P, z, L, Y) {
            var rt = (P + L) * 0.5, ct = (z + Y) * 0.5, kt = A >= rt, Et = T >= ct, Gt = Et << 1 | kt;
            q.leaf = !1, q = q.nodes[Gt] || (q.nodes[Gt] = Ju()), kt ? P = rt : L = rt, Et ? z = ct : Y = ct, N(q, D, A, T, P, z, L, Y);
          }
          var F = Ju();
          if (F.add = function(q) {
            N(F, q, +h(q, ++p), +d(q, p), v, M, _, y);
          }, F.visit = function(q) {
            Vn(q, F, v, M, _, y);
          }, F.find = function(q) {
            return Sl(F, q[0], q[1], v, M, _, y);
          }, p = -1, e == null) {
            for (; ++p < g; )
              N(F, l[p], m[p], b[p], v, M, _, y);
            --p;
          } else l.forEach(F.add);
          return m = b = l = f = null, F;
        }
        return s.x = function(l) {
          return arguments.length ? (o = l, s) : o;
        }, s.y = function(l) {
          return arguments.length ? (a = l, s) : a;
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
      function Ju() {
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
          var a = (n + i) * 0.5, u = (r + o) * 0.5, s = e.nodes;
          s[0] && Vn(t, s[0], n, r, a, u), s[1] && Vn(t, s[1], a, r, i, u), s[2] && Vn(t, s[2], n, u, a, o), s[3] && Vn(t, s[3], a, u, i, o);
        }
      }
      function Sl(t, e, n, r, i, o, a) {
        var u = 1 / 0, s;
        return (function l(f, h, d, m, b) {
          if (!(h > o || d > a || m < r || b < i)) {
            if (p = f.point) {
              var p, g = e - f.x, v = n - f.y, M = g * g + v * v;
              if (M < u) {
                var _ = Math.sqrt(u = M);
                r = e - _, i = n - _, o = e + _, a = n + _, s = p;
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
        })(t, r, i, o, a), s;
      }
      c.interpolateRgb = Yi;
      function Yi(t, e) {
        t = c.rgb(t), e = c.rgb(e);
        var n = t.r, r = t.g, i = t.b, o = e.r - n, a = e.g - r, u = e.b - i;
        return function(s) {
          return "#" + yn(Math.round(n + o * s)) + yn(Math.round(r + a * s)) + yn(Math.round(i + u * s));
        };
      }
      c.interpolateObject = ta;
      function ta(t, e) {
        var n = {}, r = {}, i;
        for (i in t)
          i in e ? n[i] = nn(t[i], e[i]) : r[i] = t[i];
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
      c.interpolateString = ea;
      function ea(t, e) {
        var n = Vi.lastIndex = Xi.lastIndex = 0, r, i, o, a = -1, u = [], s = [];
        for (t = t + "", e = e + ""; (r = Vi.exec(t)) && (i = Xi.exec(e)); )
          (o = i.index) > n && (o = e.slice(n, o), u[a] ? u[a] += o : u[++a] = o), (r = r[0]) === (i = i[0]) ? u[a] ? u[a] += i : u[++a] = i : (u[++a] = null, s.push({
            i: a,
            x: Ne(r, i)
          })), n = Xi.lastIndex;
        return n < e.length && (o = e.slice(n), u[a] ? u[a] += o : u[++a] = o), u.length < 2 ? s[0] ? (e = s[0].x, function(l) {
          return e(l) + "";
        }) : function() {
          return e;
        } : (e = s.length, function(l) {
          for (var f = 0, h; f < e; ++f) u[(h = s[f]).i] = h.x(l);
          return u.join("");
        });
      }
      var Vi = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Xi = new RegExp(Vi.source, "g");
      c.interpolate = nn;
      function nn(t, e) {
        for (var n = c.interpolators.length, r; --n >= 0 && !(r = c.interpolators[n](t, e)); ) ;
        return r;
      }
      c.interpolators = [function(t, e) {
        var n = typeof e;
        return (n === "string" ? ur.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? Yi : ea : e instanceof Xe ? Yi : Array.isArray(e) ? $r : n === "object" && isNaN(e) ? ta : Ne)(t, e);
      }], c.interpolateArray = $r;
      function $r(t, e) {
        var n = [], r = [], i = t.length, o = e.length, a = Math.min(t.length, e.length), u;
        for (u = 0; u < a; ++u) n.push(nn(t[u], e[u]));
        for (; u < i; ++u) r[u] = t[u];
        for (; u < o; ++u) r[u] = e[u];
        return function(s) {
          for (u = 0; u < a; ++u) r[u] = n[u](s);
          return r;
        };
      }
      var na = function() {
        return Tt;
      }, Cl = c.map({
        linear: na,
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
      }), El = c.map({
        in: Tt,
        out: ra,
        "in-out": ia,
        "out-in": function(t) {
          return ia(ra(t));
        }
      });
      c.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, r = e >= 0 ? t.slice(e + 1) : "in";
        return n = Cl.get(n) || na, r = El.get(r) || Tt, Al(r(n.apply(null, E.call(arguments, 1))));
      };
      function Al(t) {
        return function(e) {
          return e <= 0 ? 0 : e >= 1 ? 1 : t(e);
        };
      }
      function ra(t) {
        return function(e) {
          return 1 - t(1 - e);
        };
      }
      function ia(t) {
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
      c.interpolateHcl = Il;
      function Il(t, e) {
        t = c.hcl(t), e = c.hcl(e);
        var n = t.h, r = t.c, i = t.l, o = e.h - n, a = e.c - r, u = e.l - i;
        return isNaN(a) && (a = 0, r = isNaN(r) ? e.c : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return mi(n + o * s, r + a * s, i + u * s) + "";
        };
      }
      c.interpolateHsl = Ol;
      function Ol(t, e) {
        t = c.hsl(t), e = c.hsl(e);
        var n = t.h, r = t.s, i = t.l, o = e.h - n, a = e.s - r, u = e.l - i;
        return isNaN(a) && (a = 0, r = isNaN(r) ? e.s : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return pi(n + o * s, r + a * s, i + u * s) + "";
        };
      }
      c.interpolateLab = Ul;
      function Ul(t, e) {
        t = c.lab(t), e = c.lab(e);
        var n = t.l, r = t.a, i = t.b, o = e.l - n, a = e.a - r, u = e.b - i;
        return function(s) {
          return Go(n + o * s, r + a * s, i + u * s) + "";
        };
      }
      c.interpolateRound = oa;
      function oa(t, e) {
        return e -= t, function(n) {
          return Math.round(t + e * n);
        };
      }
      c.transform = function(t) {
        var e = G.createElementNS(c.ns.prefix.svg, "g");
        return (c.transform = function(n) {
          if (n != null) {
            e.setAttribute("transform", n);
            var r = e.transform.baseVal.consolidate();
          }
          return new ua(r ? r.matrix : jl);
        })(t);
      };
      function ua(t) {
        var e = [t.a, t.b], n = [t.c, t.d], r = sa(e), i = aa(e, n), o = sa(Bl(n, e, -i)) || 0;
        e[0] * n[1] < n[0] * e[1] && (e[0] *= -1, e[1] *= -1, r *= -1, i *= -1), this.rotate = (r ? Math.atan2(e[1], e[0]) : Math.atan2(-n[0], n[1])) * Nt, this.translate = [t.e, t.f], this.scale = [r, o], this.skew = o ? Math.atan2(i, o) * Nt : 0;
      }
      ua.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function aa(t, e) {
        return t[0] * e[0] + t[1] * e[1];
      }
      function sa(t) {
        var e = Math.sqrt(aa(t, t));
        return e && (t[0] /= e, t[1] /= e), e;
      }
      function Bl(t, e, n) {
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
      c.interpolateTransform = la;
      function zn(t) {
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
          i: n.push(zn(n) + "rotate(", null, ")") - 2,
          x: Ne(t, e)
        })) : e && n.push(zn(n) + "rotate(" + e + ")");
      }
      function Yl(t, e, n, r) {
        t !== e ? r.push({
          i: n.push(zn(n) + "skewX(", null, ")") - 2,
          x: Ne(t, e)
        }) : e && n.push(zn(n) + "skewX(" + e + ")");
      }
      function Vl(t, e, n, r) {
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
      function la(t, e) {
        var n = [], r = [];
        return t = c.transform(t), e = c.transform(e), Hl(t.translate, e.translate, n, r), Gl(t.rotate, e.rotate, n, r), Yl(t.skew, e.skew, n, r), Vl(t.scale, e.scale, n, r), t = e = null, function(i) {
          for (var o = -1, a = r.length, u; ++o < a; ) n[(u = r[o]).i] = u.x(i);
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
      c.layout = {}, c.layout.bundle = function() {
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
      function ca(t) {
        for (var e = [], n = t.parent; n != null; )
          e.push(t), t = n, n = n.parent;
        return e.push(t), e;
      }
      function Ql(t, e) {
        if (t === e) return t;
        for (var n = ca(t), r = ca(e), i = n.pop(), o = r.pop(), a = null; i === o; )
          a = i, i = n.pop(), o = r.pop();
        return a;
      }
      c.layout.chord = function() {
        var t = {}, e, n, r, i, o = 0, a, u, s;
        function l() {
          var h = {}, d = [], m = c.range(i), b = [], p, g, v, M, _;
          for (e = [], n = [], p = 0, M = -1; ++M < i; ) {
            for (g = 0, _ = -1; ++_ < i; )
              g += r[M][_];
            d.push(g), b.push(c.range(i)), p += g;
          }
          for (a && m.sort(function(F, q) {
            return a(d[F], d[q]);
          }), u && b.forEach(function(F, q) {
            F.sort(function(D, A) {
              return u(r[q][D], r[q][A]);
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
          return arguments.length ? (a = h, e = n = null, t) : a;
        }, t.sortSubgroups = function(h) {
          return arguments.length ? (u = h, e = null, t) : u;
        }, t.sortChords = function(h) {
          return arguments.length ? (s = h, e && f(), t) : s;
        }, t.chords = function() {
          return e || l(), e;
        }, t.groups = function() {
          return n || l(), n;
        }, t;
      }, c.layout.force = function() {
        var t = {}, e = c.dispatch("start", "tick", "end"), n, r = [1, 1], i, o, a = 0.9, u = nc, s = rc, l = -30, f = ic, h = 0.1, d = 0.64, m = [], b = [], p, g, v;
        function M(y) {
          return function(C, S, k, x) {
            if (C.point !== y) {
              var N = C.cx - y.x, R = C.cy - y.y, F = x - S, q = N * N + R * R;
              if (F * F / d < q) {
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
          var y = m.length, C = b.length, S, k, x, N, R, F, q, D, A;
          for (k = 0; k < C; ++k)
            x = b[k], N = x.source, R = x.target, D = R.x - N.x, A = R.y - N.y, (F = D * D + A * A) && (F = o * g[k] * ((F = Math.sqrt(F)) - p[k]) / F, D *= F, A *= F, R.x -= D * (q = N.weight + R.weight ? N.weight / (N.weight + R.weight) : 0.5), R.y -= A * q, N.x += D * (q = 1 - q), N.y += A * q);
          if ((q = o * h) && (D = r[0] / 2, A = r[1] / 2, k = -1, q))
            for (; ++k < y; )
              x = m[k], x.x += (D - x.x) * q, x.y += (A - x.y) * q;
          if (l)
            for (fa(S = c.geom.quadtree(m), o, v), k = -1; ++k < y; )
              (x = m[k]).fixed || S.visit(M(x));
          for (k = -1; ++k < y; )
            x = m[k], x.fixed ? (x.x = x.px, x.y = x.py) : (x.x -= (x.px - (x.px = x.x)) * a, x.y -= (x.py - (x.py = x.y)) * a);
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
          return arguments.length ? (u = typeof y == "function" ? y : +y, t) : u;
        }, t.distance = t.linkDistance, t.linkStrength = function(y) {
          return arguments.length ? (s = typeof y == "function" ? y : +y, t) : s;
        }, t.friction = function(y) {
          return arguments.length ? (a = +y, t) : a;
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
          var y, C = m.length, S = b.length, k = r[0], x = r[1], N, R;
          for (y = 0; y < C; ++y)
            (R = m[y]).index = y, R.weight = 0;
          for (y = 0; y < S; ++y)
            R = b[y], typeof R.source == "number" && (R.source = m[R.source]), typeof R.target == "number" && (R.target = m[R.target]), ++R.source.weight, ++R.target.weight;
          for (y = 0; y < C; ++y)
            R = m[y], isNaN(R.x) && (R.x = F("x", k)), isNaN(R.y) && (R.y = F("y", x)), isNaN(R.px) && (R.px = R.x), isNaN(R.py) && (R.py = R.y);
          if (p = [], typeof u == "function") for (y = 0; y < S; ++y) p[y] = +u.call(this, b[y], y);
          else for (y = 0; y < S; ++y) p[y] = u;
          if (g = [], typeof s == "function") for (y = 0; y < S; ++y) g[y] = +s.call(this, b[y], y);
          else for (y = 0; y < S; ++y) g[y] = s;
          if (v = [], typeof l == "function") for (y = 0; y < C; ++y) v[y] = +l.call(this, m[y], y);
          else for (y = 0; y < C; ++y) v[y] = l;
          function F(q, D) {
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
          if (i || (i = c.behavior.drag().origin(Tt).on("dragstart.force", Kl).on("drag.force", _).on("dragend.force", Jl)), !arguments.length) return i;
          this.on("mouseover.force", tc).on("mouseout.force", ec).call(i);
        };
        function _(y) {
          y.px = c.event.x, y.py = c.event.y, t.resume();
        }
        return c.rebind(t, e, "on");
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
      function fa(t, e, n) {
        var r = 0, i = 0;
        if (t.charge = 0, !t.leaf)
          for (var o = t.nodes, a = o.length, u = -1, s; ++u < a; )
            s = o[u], s != null && (fa(s, e, n), t.charge += s.charge, r += s.charge * s.cx, i += s.charge * s.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var l = e * n[t.point.index];
          t.charge += t.pointCharge = l, r += l * t.point.x, i += l * t.point.y;
        }
        t.cx = r / t.charge, t.cy = i / t.charge;
      }
      var nc = 20, rc = 1, ic = 1 / 0;
      c.layout.hierarchy = function() {
        var t = ac, e = oc, n = uc;
        function r(i) {
          var o = [i], a = [], u;
          for (i.depth = 0; (u = o.pop()) != null; )
            if (a.push(u), (l = e.call(r, u, u.depth)) && (s = l.length)) {
              for (var s, l, f; --s >= 0; )
                o.push(f = l[s]), f.parent = u, f.depth = u.depth + 1;
              n && (u.value = 0), u.children = l;
            } else
              n && (u.value = +n.call(r, u, u.depth) || 0), delete u.children;
          return xe(i, function(h) {
            var d, m;
            t && (d = h.children) && d.sort(t), n && (m = h.parent) && (m.value += h.value);
          }), a;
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
          }), xe(i, function(o) {
            var a;
            o.children || (o.value = +n.call(r, o, o.depth) || 0), (a = o.parent) && (a.value += o.value);
          })), i;
        }, r;
      };
      function Xn(t, e) {
        return c.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = sc, t;
      }
      function Wn(t, e) {
        for (var n = [t]; (t = n.pop()) != null; )
          if (e(t), (i = t.children) && (r = i.length))
            for (var r, i; --r >= 0; ) n.push(i[r]);
      }
      function xe(t, e) {
        for (var n = [t], r = []; (t = n.pop()) != null; )
          if (r.push(t), (a = t.children) && (o = a.length))
            for (var i = -1, o, a; ++i < o; ) n.push(a[i]);
        for (; (t = r.pop()) != null; )
          e(t);
      }
      function oc(t) {
        return t.children;
      }
      function uc(t) {
        return t.value;
      }
      function ac(t, e) {
        return e.value - t.value;
      }
      function sc(t) {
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
        function n(o, a, u, s) {
          var l = o.children;
          if (o.x = a, o.y = o.depth * s, o.dx = u, o.dy = s, l && (h = l.length)) {
            var f = -1, h, d, m;
            for (u = o.value ? u / o.value : 0; ++f < h; )
              n(d = l[f], a, m = d.value * u, s), a += m;
          }
        }
        function r(o) {
          var a = o.children, u = 0;
          if (a && (l = a.length))
            for (var s = -1, l; ++s < l; ) u = Math.max(u, r(a[s]));
          return 1 + u;
        }
        function i(o, a) {
          var u = t.call(this, o, a);
          return n(u[0], 0, e[0], e[1] / r(u[0])), u;
        }
        return i.size = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, Xn(i, t);
      }, c.layout.pie = function() {
        var t = Number, e = ha, n = 0, r = ne, i = 0;
        function o(a) {
          var u = a.length, s = a.map(function(M, _) {
            return +t.call(o, M, _);
          }), l = +(typeof n == "function" ? n.apply(this, arguments) : n), f = (typeof r == "function" ? r.apply(this, arguments) : r) - l, h = Math.min(Math.abs(f) / u, +(typeof i == "function" ? i.apply(this, arguments) : i)), d = h * (f < 0 ? -1 : 1), m = c.sum(s), b = m ? (f - u * d) / m : 0, p = c.range(u), g = [], v;
          return e != null && p.sort(e === ha ? function(M, _) {
            return s[_] - s[M];
          } : function(M, _) {
            return e(a[M], a[_]);
          }), p.forEach(function(M) {
            g[M] = {
              data: a[M],
              value: v = s[M],
              startAngle: l,
              endAngle: l += v * b + d,
              padAngle: h
            };
          }), g;
        }
        return o.value = function(a) {
          return arguments.length ? (t = a, o) : t;
        }, o.sort = function(a) {
          return arguments.length ? (e = a, o) : e;
        }, o.startAngle = function(a) {
          return arguments.length ? (n = a, o) : n;
        }, o.endAngle = function(a) {
          return arguments.length ? (r = a, o) : r;
        }, o.padAngle = function(a) {
          return arguments.length ? (i = a, o) : i;
        }, o;
      };
      var ha = {};
      c.layout.stack = function() {
        var t = Tt, e = Wi, n = Zi, r = fc, i = lc, o = cc;
        function a(u, s) {
          if (!(b = u.length)) return u;
          var l = u.map(function(M, _) {
            return t.call(a, M, _);
          }), f = l.map(function(M) {
            return M.map(function(_, y) {
              return [i.call(a, _, y), o.call(a, _, y)];
            });
          }), h = e.call(a, f, s);
          l = c.permute(l, h), f = c.permute(f, h);
          var d = n.call(a, f, s), m = l[0].length, b, p, g, v;
          for (g = 0; g < m; ++g)
            for (r.call(a, l[0][g], v = d[g], f[0][g][1]), p = 1; p < b; ++p)
              r.call(a, l[p][g], v += f[p - 1][g][1], f[p][g][1]);
          return u;
        }
        return a.values = function(u) {
          return arguments.length ? (t = u, a) : t;
        }, a.order = function(u) {
          return arguments.length ? (e = typeof u == "function" ? u : hc.get(u) || Wi, a) : e;
        }, a.offset = function(u) {
          return arguments.length ? (n = typeof u == "function" ? u : dc.get(u) || Zi, a) : n;
        }, a.x = function(u) {
          return arguments.length ? (i = u, a) : i;
        }, a.y = function(u) {
          return arguments.length ? (o = u, a) : o;
        }, a.out = function(u) {
          return arguments.length ? (r = u, a) : r;
        }, a;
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
      var hc = c.map({
        "inside-out": function(t) {
          var e = t.length, n, r, i = t.map(pc), o = t.map(gc), a = c.range(e).sort(function(h, d) {
            return i[h] - i[d];
          }), u = 0, s = 0, l = [], f = [];
          for (n = 0; n < e; ++n)
            r = a[n], u < s ? (u += o[r], l.push(r)) : (s += o[r], f.push(r));
          return f.reverse().concat(l);
        },
        reverse: function(t) {
          return c.range(t.length).reverse();
        },
        default: Wi
      }), dc = c.map({
        silhouette: function(t) {
          var e = t.length, n = t[0].length, r = [], i = 0, o, a, u, s = [];
          for (a = 0; a < n; ++a) {
            for (o = 0, u = 0; o < e; o++) u += t[o][a][1];
            u > i && (i = u), r.push(u);
          }
          for (a = 0; a < n; ++a)
            s[a] = (i - r[a]) / 2;
          return s;
        },
        wiggle: function(t) {
          var e = t.length, n = t[0], r = n.length, i, o, a, u, s, l, f, h, d, m = [];
          for (m[0] = h = d = 0, o = 1; o < r; ++o) {
            for (i = 0, u = 0; i < e; ++i) u += t[i][o][1];
            for (i = 0, s = 0, f = n[o][0] - n[o - 1][0]; i < e; ++i) {
              for (a = 0, l = (t[i][o][1] - t[i][o - 1][1]) / (2 * f); a < i; ++a)
                l += (t[a][o][1] - t[a][o - 1][1]) / f;
              s += l * t[i][o][1];
            }
            m[o] = h -= u ? s / u * f : 0, h < d && (d = h);
          }
          for (o = 0; o < r; ++o) m[o] -= d;
          return m;
        },
        expand: function(t) {
          var e = t.length, n = t[0].length, r = 1 / e, i, o, a, u = [];
          for (o = 0; o < n; ++o) {
            for (i = 0, a = 0; i < e; i++) a += t[i][o][1];
            if (a) for (i = 0; i < e; i++) t[i][o][1] /= a;
            else for (i = 0; i < e; i++) t[i][o][1] = r;
          }
          for (o = 0; o < n; ++o) u[o] = 0;
          return u;
        },
        zero: Zi
      });
      function Wi(t) {
        return c.range(t.length);
      }
      function Zi(t) {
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
      c.layout.histogram = function() {
        var t = !0, e = Number, n = _c, r = vc;
        function i(o, d) {
          for (var u = [], s = o.map(e, this), l = n.call(this, s, d), f = r.call(this, l, s, d), h, d = -1, m = s.length, b = f.length - 1, p = t ? 1 : 1 / m, g; ++d < b; )
            h = u[d] = [], h.dx = f[d + 1] - (h.x = f[d]), h.y = 0;
          if (b > 0)
            for (d = -1; ++d < m; )
              g = s[d], g >= l[0] && g <= l[1] && (h = u[c.bisect(f, g, 1, b) - 1], h.y += p, h.push(o[d]));
          return u;
        }
        return i.value = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, i.range = function(o) {
          return arguments.length ? (n = Ct(o), i) : n;
        }, i.bins = function(o) {
          return arguments.length ? (r = typeof o == "number" ? function(a) {
            return da(a, o);
          } : Ct(o), i) : r;
        }, i.frequency = function(o) {
          return arguments.length ? (t = !!o, i) : t;
        }, i;
      };
      function vc(t, e) {
        return da(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function da(t, e) {
        for (var n = -1, r = +t[0], i = (t[1] - r) / e, o = []; ++n <= e; ) o[n] = i * n + r;
        return o;
      }
      function _c(t) {
        return [c.min(t), c.max(t)];
      }
      c.layout.pack = function() {
        var t = c.layout.hierarchy().sort(yc), e = 0, n = [1, 1], r;
        function i(o, a) {
          var u = t.call(this, o, a), s = u[0], l = n[0], f = n[1], h = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
            return r;
          };
          if (s.x = s.y = 0, xe(s, function(m) {
            m.r = +h(m.value);
          }), xe(s, ma), e) {
            var d = e * (r ? 1 : Math.max(2 * s.r / l, 2 * s.r / f)) / 2;
            xe(s, function(m) {
              m.r += d;
            }), xe(s, ma), xe(s, function(m) {
              m.r -= d;
            });
          }
          return va(s, l / 2, f / 2, r ? 1 : 1 / Math.max(2 * s.r / l, 2 * s.r / f)), u;
        }
        return i.size = function(o) {
          return arguments.length ? (n = o, i) : n;
        }, i.radius = function(o) {
          return arguments.length ? (r = o == null || typeof o == "function" ? o : +o, i) : r;
        }, i.padding = function(o) {
          return arguments.length ? (e = +o, i) : e;
        }, Xn(i, t);
      };
      function yc(t, e) {
        return t.value - e.value;
      }
      function Qi(t, e) {
        var n = t._pack_next;
        t._pack_next = e, e._pack_prev = t, e._pack_next = n, n._pack_prev = e;
      }
      function pa(t, e) {
        t._pack_next = e, e._pack_prev = t;
      }
      function ga(t, e) {
        var n = e.x - t.x, r = e.y - t.y, i = t.r + e.r;
        return 0.999 * i * i > n * n + r * r;
      }
      function ma(t) {
        if (!(e = t.children) || !(d = e.length)) return;
        var e, n = 1 / 0, r = -1 / 0, i = 1 / 0, o = -1 / 0, a, u, s, l, f, h, d;
        function m(y) {
          n = Math.min(y.x - y.r, n), r = Math.max(y.x + y.r, r), i = Math.min(y.y - y.r, i), o = Math.max(y.y + y.r, o);
        }
        if (e.forEach(wc), a = e[0], a.x = -a.r, a.y = 0, m(a), d > 1 && (u = e[1], u.x = u.r, u.y = 0, m(u), d > 2))
          for (s = e[2], _a(a, u, s), m(s), Qi(a, s), a._pack_prev = s, Qi(s, u), u = a._pack_next, l = 3; l < d; l++) {
            _a(a, u, s = e[l]);
            var b = 0, p = 1, g = 1;
            for (f = u._pack_next; f !== u; f = f._pack_next, p++)
              if (ga(f, s)) {
                b = 1;
                break;
              }
            if (b == 1)
              for (h = a._pack_prev; h !== f._pack_prev && !ga(h, s); h = h._pack_prev, g++)
                ;
            b ? (p < g || p == g && u.r < a.r ? pa(a, u = f) : pa(a = h, u), l--) : (Qi(a, s), u = s, m(s));
          }
        var v = (n + r) / 2, M = (i + o) / 2, _ = 0;
        for (l = 0; l < d; l++)
          s = e[l], s.x -= v, s.y -= M, _ = Math.max(_, s.r + Math.sqrt(s.x * s.x + s.y * s.y));
        t.r = _, e.forEach(bc);
      }
      function wc(t) {
        t._pack_next = t._pack_prev = t;
      }
      function bc(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function va(t, e, n, r) {
        var i = t.children;
        if (t.x = e += r * t.x, t.y = n += r * t.y, t.r *= r, i)
          for (var o = -1, a = i.length; ++o < a; ) va(i[o], e, n, r);
      }
      function _a(t, e, n) {
        var r = t.r + n.r, i = e.x - t.x, o = e.y - t.y;
        if (r && (i || o)) {
          var a = e.r + n.r, u = i * i + o * o;
          a *= a, r *= r;
          var s = 0.5 + (r - a) / (2 * u), l = Math.sqrt(Math.max(0, 2 * a * (r + u) - (r -= u) * r - a * a)) / (2 * u);
          n.x = t.x + s * i + l * o, n.y = t.y + s * o - l * i;
        } else
          n.x = t.x + r, n.y = t.y;
      }
      c.layout.tree = function() {
        var t = c.layout.hierarchy().sort(null).value(null), e = ya, n = [1, 1], r = null;
        function i(f, h) {
          var d = t.call(this, f, h), m = d[0], b = o(m);
          if (xe(b, a), b.parent.m = -b.z, Wn(b, u), r) Wn(m, l);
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
        function a(f) {
          var h = f.children, d = f.parent.children, m = f.i ? d[f.i - 1] : null;
          if (h.length) {
            xc(f);
            var b = (h[0].z + h[h.length - 1].z) / 2;
            m ? (f.z = m.z + e(f._, m._), f.m = f.z - b) : f.z = b;
          } else m && (f.z = m.z + e(f._, m._));
          f.parent.A = s(f, m, f.parent.A || d[0]);
        }
        function u(f) {
          f._.x = f.z + f.parent.m, f.m += f.parent.m;
        }
        function s(f, h, d) {
          if (h) {
            for (var m = f, b = f, p = h, g = m.parent.children[0], v = m.m, M = b.m, _ = p.m, y = g.m, C; p = Ji(p), m = Ki(m), p && m; )
              g = Ki(g), b = Ji(b), b.a = f, C = p.z + _ - m.z - v + e(p._, m._), C > 0 && (Mc(kc(p, f, d), f, C), v += C, M += C), _ += p.m, v += m.m, y += g.m, M += b.m;
            p && !Ji(b) && (b.t = p, b.m += _ - M), m && !Ki(g) && (g.t = m, g.m += v - y, d = f);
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
      function ya(t, e) {
        return t.parent == e.parent ? 1 : 2;
      }
      function Ki(t) {
        var e = t.children;
        return e.length ? e[0] : t.t;
      }
      function Ji(t) {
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
      c.layout.cluster = function() {
        var t = c.layout.hierarchy().sort(null).value(null), e = ya, n = [1, 1], r = !1;
        function i(o, a) {
          var u = t.call(this, o, a), s = u[0], l, f = 0;
          xe(s, function(p) {
            var g = p.children;
            g && g.length ? (p.x = Cc(g), p.y = Sc(g)) : (p.x = l ? f += e(p, l) : 0, p.y = 0, l = p);
          });
          var h = wa(s), d = ba(s), m = h.x - e(h, d) / 2, b = d.x + e(d, h) / 2;
          return xe(s, r ? function(p) {
            p.x = (p.x - s.x) * n[0], p.y = (s.y - p.y) * n[1];
          } : function(p) {
            p.x = (p.x - m) / (b - m) * n[0], p.y = (1 - (s.y ? p.y / s.y : 1)) * n[1];
          }), u;
        }
        return i.separation = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, i.size = function(o) {
          return arguments.length ? (r = (n = o) == null, i) : r ? null : n;
        }, i.nodeSize = function(o) {
          return arguments.length ? (r = (n = o) != null, i) : r ? n : null;
        }, Xn(i, t);
      };
      function Sc(t) {
        return 1 + c.max(t, function(e) {
          return e.y;
        });
      }
      function Cc(t) {
        return t.reduce(function(e, n) {
          return e + n.x;
        }, 0) / t.length;
      }
      function wa(t) {
        var e = t.children;
        return e && e.length ? wa(e[0]) : t;
      }
      function ba(t) {
        var e = t.children, n;
        return e && (n = e.length) ? ba(e[n - 1]) : t;
      }
      c.layout.treemap = function() {
        var t = c.layout.hierarchy(), e = Math.round, n = [1, 1], r = null, i = to, o = !1, a, u = "squarify", s = 0.5 * (1 + Math.sqrt(5));
        function l(p, g) {
          for (var v = -1, M = p.length, _, y; ++v < M; )
            y = (_ = p[v]).value * (g < 0 ? 0 : g), _.area = isNaN(y) || y <= 0 ? 0 : y;
        }
        function f(p) {
          var g = p.children;
          if (g && g.length) {
            var v = i(p), M = [], _ = g.slice(), y, C = 1 / 0, S, k = u === "slice" ? v.dx : u === "dice" ? v.dy : u === "slice-dice" ? p.depth & 1 ? v.dy : v.dx : Math.min(v.dx, v.dy), x;
            for (l(_, v.dx * v.dy / p.value), M.area = 0; (x = _.length) > 0; )
              M.push(y = _[x - 1]), M.area += y.area, u !== "squarify" || (S = d(M, k)) <= C ? (_.pop(), C = S) : (M.area -= M.pop().area, m(M, k, v, !1), k = Math.min(v.dx, v.dy), M.length = M.area = 0, C = 1 / 0);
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
          var g = a || t(p), v = g[0];
          return v.x = v.y = 0, v.value ? (v.dx = n[0], v.dy = n[1]) : v.dx = v.dy = 0, a && t.revalue(v), l([v], v.dx * v.dy / v.value), (a ? h : f)(v), o && (a = g), g;
        }
        return b.size = function(p) {
          return arguments.length ? (n = p, b) : n;
        }, b.padding = function(p) {
          if (!arguments.length) return r;
          function g(_) {
            var y = p.call(b, _, _.depth);
            return y == null ? to(_) : Ma(_, typeof y == "number" ? [y, y, y, y] : y);
          }
          function v(_) {
            return Ma(_, p);
          }
          var M;
          return i = (r = p) == null ? to : (M = typeof p) == "function" ? g : (M === "number" && (p = [p, p, p, p]), v), b;
        }, b.round = function(p) {
          return arguments.length ? (e = p ? Math.round : Number, b) : e != Number;
        }, b.sticky = function(p) {
          return arguments.length ? (o = p, a = null, b) : o;
        }, b.ratio = function(p) {
          return arguments.length ? (s = p, b) : s;
        }, b.mode = function(p) {
          return arguments.length ? (u = p + "", b) : u;
        }, Xn(b, t);
      };
      function to(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function Ma(t, e) {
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
      function Nn(t) {
        var e = t[0], n = t[t.length - 1];
        return e < n ? [e, n] : [n, e];
      }
      function Fr(t) {
        return t.rangeExtent ? t.rangeExtent() : Nn(t.range());
      }
      function Ec(t, e, n, r) {
        var i = n(t[0], t[1]), o = r(e[0], e[1]);
        return function(a) {
          return o(i(a));
        };
      }
      function Ir(t, e) {
        var n = 0, r = t.length - 1, i = t[n], o = t[r], a;
        return o < i && (a = n, n = r, r = a, a = i, i = o, o = a), t[n] = e.floor(i), t[r] = e.ceil(o), t;
      }
      function xa(t) {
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
        var i = [], o = [], a = 0, u = Math.min(t.length, e.length) - 1;
        for (t[u] < t[0] && (t = t.slice().reverse(), e = e.slice().reverse()); ++a <= u; )
          i.push(n(t[a - 1], t[a])), o.push(r(e[a - 1], e[a]));
        return function(s) {
          var l = c.bisect(t, s, 1, u) - 1;
          return o[l](i[l](s));
        };
      }
      c.scale.linear = function() {
        return ka([0, 1], [0, 1], nn, !1);
      };
      function ka(t, e, n, r) {
        var i, o;
        function a() {
          var s = Math.min(t.length, e.length) > 2 ? zc : Ec, l = r ? Wl : Xl;
          return i = s(t, e, l, n), o = s(e, t, l, nn), u;
        }
        function u(s) {
          return i(s);
        }
        return u.invert = function(s) {
          return o(s);
        }, u.domain = function(s) {
          return arguments.length ? (t = s.map(Number), a()) : t;
        }, u.range = function(s) {
          return arguments.length ? (e = s, a()) : e;
        }, u.rangeRound = function(s) {
          return u.range(s).interpolate(oa);
        }, u.clamp = function(s) {
          return arguments.length ? (r = s, a()) : r;
        }, u.interpolate = function(s) {
          return arguments.length ? (n = s, a()) : n;
        }, u.ticks = function(s) {
          return no(t, s);
        }, u.tickFormat = function(s, l) {
          return ro(t, s, l);
        }, u.nice = function(s) {
          return Sa(t, s), a();
        }, u.copy = function() {
          return ka(t, e, n, r);
        }, a();
      }
      function eo(t, e) {
        return c.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function Sa(t, e) {
        return Ir(t, xa(Tn(t, e)[2])), Ir(t, xa(Tn(t, e)[2])), t;
      }
      function Tn(t, e) {
        e == null && (e = 10);
        var n = Nn(t), r = n[1] - n[0], i = Math.pow(10, Math.floor(Math.log(r / e) / Math.LN10)), o = e / r * i;
        return o <= 0.15 ? i *= 10 : o <= 0.35 ? i *= 5 : o <= 0.75 && (i *= 2), n[0] = Math.ceil(n[0] / i) * i, n[1] = Math.floor(n[1] / i) * i + i * 0.5, n[2] = i, n;
      }
      function no(t, e) {
        return c.range.apply(c, Tn(t, e));
      }
      function ro(t, e, n) {
        var r = Tn(t, e);
        if (n) {
          var i = tu.exec(n);
          if (i.shift(), i[8] === "s") {
            var o = c.formatPrefix(Math.max(B(r[0]), B(r[1])));
            return i[7] || (i[7] = "." + Or(o.scale(r[2]))), i[8] = "f", n = c.format(i.join("")), function(a) {
              return n(o.scale(a)) + o.symbol;
            };
          }
          i[7] || (i[7] = "." + Tc(i[8], r)), n = i.join("");
        } else
          n = ",." + Or(r[2]) + "f";
        return c.format(n);
      }
      var Nc = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function Or(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Tc(t, e) {
        var n = Or(e[2]);
        return t in Nc ? Math.abs(n - Or(Math.max(B(e[0]), B(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
      }
      c.scale.log = function() {
        return Ca(c.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function Ca(t, e, n, r) {
        function i(u) {
          return (n ? Math.log(u < 0 ? 0 : u) : -Math.log(u > 0 ? 0 : -u)) / Math.log(e);
        }
        function o(u) {
          return n ? Math.pow(e, u) : -Math.pow(e, -u);
        }
        function a(u) {
          return t(i(u));
        }
        return a.invert = function(u) {
          return o(t.invert(u));
        }, a.domain = function(u) {
          return arguments.length ? (n = u[0] >= 0, t.domain((r = u.map(Number)).map(i)), a) : r;
        }, a.base = function(u) {
          return arguments.length ? (e = +u, t.domain(r.map(i)), a) : e;
        }, a.nice = function() {
          var u = Ir(r.map(i), n ? Math : Rc);
          return t.domain(u), r = u.map(o), a;
        }, a.ticks = function() {
          var u = Nn(r), s = [], l = u[0], f = u[1], h = Math.floor(i(l)), d = Math.ceil(i(f)), m = e % 1 ? 2 : e;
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
        }, a.tickFormat = function(u, s) {
          if (!arguments.length) return Ea;
          arguments.length < 2 ? s = Ea : typeof s != "function" && (s = c.format(s));
          var l = Math.max(1, e * u / a.ticks().length);
          return function(f) {
            var h = f / o(Math.round(i(f)));
            return h * e < e - 0.5 && (h *= e), h <= l ? s(f) : "";
          };
        }, a.copy = function() {
          return Ca(t.copy(), e, n, r);
        }, eo(a, t);
      }
      var Ea = c.format(".0e"), Rc = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      c.scale.pow = function() {
        return Aa(c.scale.linear(), 1, [0, 1]);
      };
      function Aa(t, e, n) {
        var r = Ur(e), i = Ur(1 / e);
        function o(a) {
          return t(r(a));
        }
        return o.invert = function(a) {
          return i(t.invert(a));
        }, o.domain = function(a) {
          return arguments.length ? (t.domain((n = a.map(Number)).map(r)), o) : n;
        }, o.ticks = function(a) {
          return no(n, a);
        }, o.tickFormat = function(a, u) {
          return ro(n, a, u);
        }, o.nice = function(a) {
          return o.domain(Sa(n, a));
        }, o.exponent = function(a) {
          return arguments.length ? (r = Ur(e = a), i = Ur(1 / e), t.domain(n.map(r)), o) : e;
        }, o.copy = function() {
          return Aa(t.copy(), e, n);
        }, eo(o, t);
      }
      function Ur(t) {
        return function(e) {
          return e < 0 ? -Math.pow(-e, t) : Math.pow(e, t);
        };
      }
      c.scale.sqrt = function() {
        return c.scale.pow().exponent(0.5);
      }, c.scale.ordinal = function() {
        return za([], {
          t: "range",
          a: [[]]
        });
      };
      function za(t, e) {
        var n, r, i;
        function o(u) {
          return r[((n.get(u) || (e.t === "range" ? n.set(u, t.push(u)) : NaN)) - 1) % r.length];
        }
        function a(u, s) {
          return c.range(t.length).map(function(l) {
            return u + s * l;
          });
        }
        return o.domain = function(u) {
          if (!arguments.length) return t;
          t = [], n = new Mt();
          for (var s = -1, l = u.length, f; ++s < l; ) n.has(f = u[s]) || n.set(f, t.push(f));
          return o[e.t].apply(o, e.a);
        }, o.range = function(u) {
          return arguments.length ? (r = u, i = 0, e = {
            t: "range",
            a: arguments
          }, o) : r;
        }, o.rangePoints = function(u, s) {
          arguments.length < 2 && (s = 0);
          var l = u[0], f = u[1], h = t.length < 2 ? (l = (l + f) / 2, 0) : (f - l) / (t.length - 1 + s);
          return r = a(l + h * s / 2, h), i = 0, e = {
            t: "rangePoints",
            a: arguments
          }, o;
        }, o.rangeRoundPoints = function(u, s) {
          arguments.length < 2 && (s = 0);
          var l = u[0], f = u[1], h = t.length < 2 ? (l = f = Math.round((l + f) / 2), 0) : (f - l) / (t.length - 1 + s) | 0;
          return r = a(l + Math.round(h * s / 2 + (f - l - (t.length - 1 + s) * h) / 2), h), i = 0, e = {
            t: "rangeRoundPoints",
            a: arguments
          }, o;
        }, o.rangeBands = function(u, s, l) {
          arguments.length < 2 && (s = 0), arguments.length < 3 && (l = s);
          var f = u[1] < u[0], h = u[f - 0], d = u[1 - f], m = (d - h) / (t.length - s + 2 * l);
          return r = a(h + m * l, m), f && r.reverse(), i = m * (1 - s), e = {
            t: "rangeBands",
            a: arguments
          }, o;
        }, o.rangeRoundBands = function(u, s, l) {
          arguments.length < 2 && (s = 0), arguments.length < 3 && (l = s);
          var f = u[1] < u[0], h = u[f - 0], d = u[1 - f], m = Math.floor((d - h) / (t.length - s + 2 * l));
          return r = a(h + Math.round((d - h - (t.length - s) * m) / 2), m), f && r.reverse(), i = Math.round(m * (1 - s)), e = {
            t: "rangeRoundBands",
            a: arguments
          }, o;
        }, o.rangeBand = function() {
          return i;
        }, o.rangeExtent = function() {
          return Nn(e.a[0]);
        }, o.copy = function() {
          return za(t, e);
        }, o.domain(t);
      }
      c.scale.category10 = function() {
        return c.scale.ordinal().range(Lc);
      }, c.scale.category20 = function() {
        return c.scale.ordinal().range(Pc);
      }, c.scale.category20b = function() {
        return c.scale.ordinal().range(qc);
      }, c.scale.category20c = function() {
        return c.scale.ordinal().range(Dc);
      };
      var Lc = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(ir), Pc = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(ir), qc = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(ir), Dc = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(ir);
      c.scale.quantile = function() {
        return Na([], []);
      };
      function Na(t, e) {
        var n;
        function r() {
          var o = 0, a = e.length;
          for (n = []; ++o < a; ) n[o - 1] = c.quantile(t, o / a);
          return i;
        }
        function i(o) {
          if (!isNaN(o = +o)) return e[c.bisect(n, o)];
        }
        return i.domain = function(o) {
          return arguments.length ? (t = o.map(wt).filter(bt).sort(pt), r()) : t;
        }, i.range = function(o) {
          return arguments.length ? (e = o, r()) : e;
        }, i.quantiles = function() {
          return n;
        }, i.invertExtent = function(o) {
          return o = e.indexOf(o), o < 0 ? [NaN, NaN] : [o > 0 ? n[o - 1] : t[0], o < n.length ? n[o] : t[t.length - 1]];
        }, i.copy = function() {
          return Na(t, e);
        }, r();
      }
      c.scale.quantize = function() {
        return Ta(0, 1, [0, 1]);
      };
      function Ta(t, e, n) {
        var r, i;
        function o(u) {
          return n[Math.max(0, Math.min(i, Math.floor(r * (u - t))))];
        }
        function a() {
          return r = n.length / (e - t), i = n.length - 1, o;
        }
        return o.domain = function(u) {
          return arguments.length ? (t = +u[0], e = +u[u.length - 1], a()) : [t, e];
        }, o.range = function(u) {
          return arguments.length ? (n = u, a()) : n;
        }, o.invertExtent = function(u) {
          return u = n.indexOf(u), u = u < 0 ? NaN : u / r + t, [u, u + 1 / r];
        }, o.copy = function() {
          return Ta(t, e, n);
        }, a();
      }
      c.scale.threshold = function() {
        return Ra([0.5], [0, 1]);
      };
      function Ra(t, e) {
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
          return Ra(t, e);
        }, n;
      }
      c.scale.identity = function() {
        return La([0, 1]);
      };
      function La(t) {
        function e(n) {
          return +n;
        }
        return e.invert = e, e.domain = e.range = function(n) {
          return arguments.length ? (t = n.map(e), e) : t;
        }, e.ticks = function(n) {
          return no(t, n);
        }, e.tickFormat = function(n, r) {
          return ro(t, n, r);
        }, e.copy = function() {
          return La(t);
        }, e;
      }
      c.svg = {};
      function $c() {
        return 0;
      }
      c.svg.arc = function() {
        var t = Fc, e = Ic, n = $c, r = Br, i = Pa, o = qa, a = Oc;
        function u() {
          var l = Math.max(0, +t.apply(this, arguments)), f = Math.max(0, +e.apply(this, arguments)), h = i.apply(this, arguments) - Lt, d = o.apply(this, arguments) - Lt, m = Math.abs(d - h), b = h > d ? 0 : 1;
          if (f < l && (p = f, f = l, l = p), m >= bs) return s(f, b) + (l ? s(l, 1 - b) : "") + "Z";
          var p, g, v, M, _ = 0, y = 0, C, S, k, x, N, R, F, q, D = [];
          if ((M = (+a.apply(this, arguments) || 0) / 2) && (v = r === Br ? Math.sqrt(l * l + f * f) : +r.apply(this, arguments), b || (y *= -1), f && (y = qe(v / f * Math.sin(M))), l && (_ = qe(v / l * Math.sin(M)))), f) {
            C = f * Math.cos(h + y), S = f * Math.sin(h + y), k = f * Math.cos(d - y), x = f * Math.sin(d - y);
            var A = Math.abs(d - h - 2 * y) <= lt ? 0 : 1;
            if (y && jr(C, S, k, x) === b ^ A) {
              var T = (h + d) / 2;
              C = f * Math.cos(T), S = f * Math.sin(T), k = x = null;
            }
          } else
            C = S = 0;
          if (l) {
            N = l * Math.cos(d - _), R = l * Math.sin(d - _), F = l * Math.cos(h + _), q = l * Math.sin(h + _);
            var P = Math.abs(h - d + 2 * _) <= lt ? 0 : 1;
            if (_ && jr(N, R, F, q) === 1 - b ^ P) {
              var z = (h + d) / 2;
              N = l * Math.cos(z), R = l * Math.sin(z), F = q = null;
            }
          } else
            N = R = 0;
          if (m > U && (p = Math.min(Math.abs(f - l) / 2, +n.apply(this, arguments))) > 1e-3) {
            g = l < f ^ b ? 0 : 1;
            var L = p, Y = p;
            if (m < lt) {
              var rt = F == null ? [N, R] : k == null ? [C, S] : Ui([C, S], [F, q], [k, x], [N, R]), ct = C - rt[0], kt = S - rt[1], Et = k - rt[0], Gt = x - rt[1], Qt = 1 / Math.sin(Math.acos((ct * Et + kt * Gt) / (Math.sqrt(ct * ct + kt * kt) * Math.sqrt(Et * Et + Gt * Gt))) / 2), Yt = Math.sqrt(rt[0] * rt[0] + rt[1] * rt[1]);
              Y = Math.min(p, (l - Yt) / (Qt - 1)), L = Math.min(p, (f - Yt) / (Qt + 1));
            }
            if (k != null) {
              var te = Hr(F == null ? [N, R] : [F, q], [C, S], f, L, b), jt = Hr([k, x], [N, R], f, L, b);
              p === L ? D.push("M", te[0], "A", L, ",", L, " 0 0,", g, " ", te[1], "A", f, ",", f, " 0 ", 1 - b ^ jr(te[1][0], te[1][1], jt[1][0], jt[1][1]), ",", b, " ", jt[1], "A", L, ",", L, " 0 0,", g, " ", jt[0]) : D.push("M", te[0], "A", L, ",", L, " 0 1,", g, " ", jt[0]);
            } else
              D.push("M", C, ",", S);
            if (F != null) {
              var ee = Hr([C, S], [F, q], l, -Y, b), un = Hr([N, R], k == null ? [C, S] : [k, x], l, -Y, b);
              p === Y ? D.push("L", un[0], "A", Y, ",", Y, " 0 0,", g, " ", un[1], "A", l, ",", l, " 0 ", b ^ jr(un[1][0], un[1][1], ee[1][0], ee[1][1]), ",", 1 - b, " ", ee[1], "A", Y, ",", Y, " 0 0,", g, " ", ee[0]) : D.push("L", un[0], "A", Y, ",", Y, " 0 0,", g, " ", ee[0]);
            } else
              D.push("L", N, ",", R);
          } else
            D.push("M", C, ",", S), k != null && D.push("A", f, ",", f, " 0 ", A, ",", b, " ", k, ",", x), D.push("L", N, ",", R), F != null && D.push("A", l, ",", l, " 0 ", P, ",", 1 - b, " ", F, ",", q);
          return D.push("Z"), D.join("");
        }
        function s(l, f) {
          return "M0," + l + "A" + l + "," + l + " 0 1," + f + " 0," + -l + "A" + l + "," + l + " 0 1," + f + " 0," + l;
        }
        return u.innerRadius = function(l) {
          return arguments.length ? (t = Ct(l), u) : t;
        }, u.outerRadius = function(l) {
          return arguments.length ? (e = Ct(l), u) : e;
        }, u.cornerRadius = function(l) {
          return arguments.length ? (n = Ct(l), u) : n;
        }, u.padRadius = function(l) {
          return arguments.length ? (r = l == Br ? Br : Ct(l), u) : r;
        }, u.startAngle = function(l) {
          return arguments.length ? (i = Ct(l), u) : i;
        }, u.endAngle = function(l) {
          return arguments.length ? (o = Ct(l), u) : o;
        }, u.padAngle = function(l) {
          return arguments.length ? (a = Ct(l), u) : a;
        }, u.centroid = function() {
          var l = (+t.apply(this, arguments) + +e.apply(this, arguments)) / 2, f = (+i.apply(this, arguments) + +o.apply(this, arguments)) / 2 - Lt;
          return [Math.cos(f) * l, Math.sin(f) * l];
        }, u;
      };
      var Br = "auto";
      function Fc(t) {
        return t.innerRadius;
      }
      function Ic(t) {
        return t.outerRadius;
      }
      function Pa(t) {
        return t.startAngle;
      }
      function qa(t) {
        return t.endAngle;
      }
      function Oc(t) {
        return t && t.padAngle;
      }
      function jr(t, e, n, r) {
        return (t - n) * e - (e - r) * t > 0 ? 0 : 1;
      }
      function Hr(t, e, n, r, i) {
        var o = t[0] - e[0], a = t[1] - e[1], u = (i ? r : -r) / Math.sqrt(o * o + a * a), s = u * a, l = -u * o, f = t[0] + s, h = t[1] + l, d = e[0] + s, m = e[1] + l, b = (f + d) / 2, p = (h + m) / 2, g = d - f, v = m - h, M = g * g + v * v, _ = n - r, y = f * m - d * h, C = (v < 0 ? -1 : 1) * Math.sqrt(Math.max(0, _ * _ * M - y * y)), S = (y * v - g * C) / M, k = (-y * g - v * C) / M, x = (y * v + g * C) / M, N = (-y * g + v * C) / M, R = S - b, F = k - p, q = x - b, D = N - p;
        return R * R + F * F > q * q + D * D && (S = x, k = N), [[S - s, k - l], [S * n / _, k * n / _]];
      }
      function Da(t) {
        var e = kn, n = Bn, r = In, i = de, o = i.key, a = 0.7;
        function u(s) {
          var l = [], f = [], h = -1, d = s.length, m, b = Ct(e), p = Ct(n);
          function g() {
            l.push("M", i(t(f), a));
          }
          for (; ++h < d; )
            r.call(this, m = s[h], h) ? f.push([+b.call(this, m, h), +p.call(this, m, h)]) : f.length && (g(), f = []);
          return f.length && g(), l.length ? l.join("") : null;
        }
        return u.x = function(s) {
          return arguments.length ? (e = s, u) : e;
        }, u.y = function(s) {
          return arguments.length ? (n = s, u) : n;
        }, u.defined = function(s) {
          return arguments.length ? (r = s, u) : r;
        }, u.interpolate = function(s) {
          return arguments.length ? (typeof s == "function" ? o = i = s : o = (i = io.get(s) || de).key, u) : o;
        }, u.tension = function(s) {
          return arguments.length ? (a = s, u) : a;
        }, u;
      }
      c.svg.line = function() {
        return Da(Tt);
      };
      var io = c.map({
        linear: de,
        "linear-closed": $a,
        step: Uc,
        "step-before": oo,
        "step-after": uo,
        basis: Fa,
        "basis-open": Gc,
        "basis-closed": Yc,
        bundle: Vc,
        cardinal: Hc,
        "cardinal-open": Bc,
        "cardinal-closed": jc,
        monotone: Zc
      });
      io.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function de(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function $a(t) {
        return t.join("L") + "Z";
      }
      function Uc(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r[0] + (r = t[e])[0]) / 2, "V", r[1]);
        return n > 1 && i.push("H", r[0]), i.join("");
      }
      function oo(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("V", (r = t[e])[1], "H", r[0]);
        return i.join("");
      }
      function uo(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r = t[e])[0], "V", r[1]);
        return i.join("");
      }
      function Bc(t, e) {
        return t.length < 4 ? de(t) : t[1] + Gr(t.slice(1, -1), ao(t, e));
      }
      function jc(t, e) {
        return t.length < 3 ? $a(t) : t[0] + Gr((t.push(t[0]), t), ao([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function Hc(t, e) {
        return t.length < 3 ? de(t) : t[0] + Gr(t, ao(t, e));
      }
      function Gr(t, e) {
        if (e.length < 1 || t.length != e.length && t.length != e.length + 2)
          return de(t);
        var n = t.length != e.length, r = "", i = t[0], o = t[1], a = e[0], u = a, s = 1;
        if (n && (r += "Q" + (o[0] - a[0] * 2 / 3) + "," + (o[1] - a[1] * 2 / 3) + "," + o[0] + "," + o[1], i = t[1], s = 2), e.length > 1) {
          u = e[1], o = t[s], s++, r += "C" + (i[0] + a[0]) + "," + (i[1] + a[1]) + "," + (o[0] - u[0]) + "," + (o[1] - u[1]) + "," + o[0] + "," + o[1];
          for (var l = 2; l < e.length; l++, s++)
            o = t[s], u = e[l], r += "S" + (o[0] - u[0]) + "," + (o[1] - u[1]) + "," + o[0] + "," + o[1];
        }
        if (n) {
          var f = t[s];
          r += "Q" + (o[0] + u[0] * 2 / 3) + "," + (o[1] + u[1] * 2 / 3) + "," + f[0] + "," + f[1];
        }
        return r;
      }
      function ao(t, e) {
        for (var n = [], r = (1 - e) / 2, i, o = t[0], a = t[1], u = 1, s = t.length; ++u < s; )
          i = o, o = a, a = t[u], n.push([r * (a[0] - i[0]), r * (a[1] - i[1])]);
        return n;
      }
      function Fa(t) {
        if (t.length < 3) return de(t);
        var e = 1, n = t.length, r = t[0], i = r[0], o = r[1], a = [i, i, i, (r = t[1])[0]], u = [o, o, o, r[1]], s = [i, ",", o, "L", ie(Ue, a), ",", ie(Ue, u)];
        for (t.push(t[n - 1]); ++e <= n; )
          r = t[e], a.shift(), a.push(r[0]), u.shift(), u.push(r[1]), so(s, a, u);
        return t.pop(), s.push("L", r), s.join("");
      }
      function Gc(t) {
        if (t.length < 4) return de(t);
        for (var e = [], n = -1, r = t.length, i, o = [0], a = [0]; ++n < 3; )
          i = t[n], o.push(i[0]), a.push(i[1]);
        for (e.push(ie(Ue, o) + "," + ie(Ue, a)), --n; ++n < r; )
          i = t[n], o.shift(), o.push(i[0]), a.shift(), a.push(i[1]), so(e, o, a);
        return e.join("");
      }
      function Yc(t) {
        for (var e, n = -1, r = t.length, i = r + 4, o, a = [], u = []; ++n < 4; )
          o = t[n % r], a.push(o[0]), u.push(o[1]);
        for (e = [ie(Ue, a), ",", ie(Ue, u)], --n; ++n < i; )
          o = t[n % r], a.shift(), a.push(o[0]), u.shift(), u.push(o[1]), so(e, a, u);
        return e.join("");
      }
      function Vc(t, e) {
        var n = t.length - 1;
        if (n)
          for (var r = t[0][0], i = t[0][1], o = t[n][0] - r, a = t[n][1] - i, u = -1, s, l; ++u <= n; )
            s = t[u], l = u / n, s[0] = e * s[0] + (1 - e) * (r + l * o), s[1] = e * s[1] + (1 - e) * (i + l * a);
        return Fa(t);
      }
      function ie(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var Ia = [0, 2 / 3, 1 / 3, 0], Oa = [0, 1 / 3, 2 / 3, 0], Ue = [0, 1 / 6, 2 / 3, 1 / 6];
      function so(t, e, n) {
        t.push("C", ie(Ia, e), ",", ie(Ia, n), ",", ie(Oa, e), ",", ie(Oa, n), ",", ie(Ue, e), ",", ie(Ue, n));
      }
      function lo(t, e) {
        return (e[1] - t[1]) / (e[0] - t[0]);
      }
      function Xc(t) {
        for (var e = 0, n = t.length - 1, r = [], i = t[0], o = t[1], a = r[0] = lo(i, o); ++e < n; )
          r[e] = (a + (a = lo(i = o, o = t[e + 1]))) / 2;
        return r[e] = a, r;
      }
      function Wc(t) {
        for (var e = [], n, r, i, o, a = Xc(t), u = -1, s = t.length - 1; ++u < s; )
          n = lo(t[u], t[u + 1]), B(n) < U ? a[u] = a[u + 1] = 0 : (r = a[u] / n, i = a[u + 1] / n, o = r * r + i * i, o > 9 && (o = n * 3 / Math.sqrt(o), a[u] = o * r, a[u + 1] = o * i));
        for (u = -1; ++u <= s; )
          o = (t[Math.min(s, u + 1)][0] - t[Math.max(0, u - 1)][0]) / (6 * (1 + a[u] * a[u])), e.push([o || 0, a[u] * o || 0]);
        return e;
      }
      function Zc(t) {
        return t.length < 3 ? de(t) : t[0] + Gr(t, Wc(t));
      }
      c.svg.line.radial = function() {
        var t = Da(Ua);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function Ua(t) {
        for (var e, n = -1, r = t.length, i, o; ++n < r; )
          e = t[n], i = e[0], o = e[1] - Lt, e[0] = i * Math.cos(o), e[1] = i * Math.sin(o);
        return t;
      }
      function Ba(t) {
        var e = kn, n = kn, r = 0, i = Bn, o = In, a = de, u = a.key, s = a, l = "L", f = 0.7;
        function h(d) {
          var m = [], b = [], p = [], g = -1, v = d.length, M, _ = Ct(e), y = Ct(r), C = e === n ? function() {
            return k;
          } : Ct(n), S = r === i ? function() {
            return x;
          } : Ct(i), k, x;
          function N() {
            m.push("M", a(t(p), f), l, s(t(b.reverse()), f), "Z");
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
          return arguments.length ? (typeof d == "function" ? u = a = d : u = (a = io.get(d) || de).key, s = a.reverse || a, l = a.closed ? "M" : "L", h) : u;
        }, h.tension = function(d) {
          return arguments.length ? (f = d, h) : f;
        }, h;
      }
      oo.reverse = uo, uo.reverse = oo, c.svg.area = function() {
        return Ba(Tt);
      }, c.svg.area.radial = function() {
        var t = Ba(Ua);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, c.svg.chord = function() {
        var t = Di, e = $i, n = Qc, r = Pa, i = qa;
        function o(f, h) {
          var d = a(this, t, f, h), m = a(this, e, f, h);
          return "M" + d.p0 + s(d.r, d.p1, d.a1 - d.a0) + (u(d, m) ? l(d.r, d.p1, d.r, d.p0) : l(d.r, d.p1, m.r, m.p0) + s(m.r, m.p1, m.a1 - m.a0) + l(m.r, m.p1, d.r, d.p0)) + "Z";
        }
        function a(f, h, d, m) {
          var b = h.call(f, d, m), p = n.call(f, b, m), g = r.call(f, b, m) - Lt, v = i.call(f, b, m) - Lt;
          return {
            r: p,
            a0: g,
            a1: v,
            p0: [p * Math.cos(g), p * Math.sin(g)],
            p1: [p * Math.cos(v), p * Math.sin(v)]
          };
        }
        function u(f, h) {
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
      function Qc(t) {
        return t.radius;
      }
      c.svg.diagonal = function() {
        var t = Di, e = $i, n = ja;
        function r(i, o) {
          var a = t.call(this, i, o), u = e.call(this, i, o), s = (a.y + u.y) / 2, l = [a, {
            x: a.x,
            y: s
          }, {
            x: u.x,
            y: s
          }, u];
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
      function ja(t) {
        return [t.x, t.y];
      }
      c.svg.diagonal.radial = function() {
        var t = c.svg.diagonal(), e = ja, n = t.projection;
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
      c.svg.symbol = function() {
        var t = tf, e = Jc;
        function n(r, i) {
          return (Ga.get(t.call(this, r, i)) || Ha)(e.call(this, r, i));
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
      function Ha(t) {
        var e = Math.sqrt(t / lt);
        return "M0," + e + "A" + e + "," + e + " 0 1,1 0," + -e + "A" + e + "," + e + " 0 1,1 0," + e + "Z";
      }
      var Ga = c.map({
        circle: Ha,
        cross: function(t) {
          var e = Math.sqrt(t / 5) / 2;
          return "M" + -3 * e + "," + -e + "H" + -e + "V" + -3 * e + "H" + e + "V" + -e + "H" + 3 * e + "V" + e + "H" + e + "V" + 3 * e + "H" + -e + "V" + e + "H" + -3 * e + "Z";
        },
        diamond: function(t) {
          var e = Math.sqrt(t / (2 * Ya)), n = e * Ya;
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
      c.svg.symbolTypes = Ga.keys();
      var Yr = Math.sqrt(3), Ya = Math.tan(30 * st);
      _t.transition = function(t) {
        for (var e = rn || ++Xa, n = fo(t), r = [], i, o, a = Xr || {
          time: Date.now(),
          ease: Tl,
          delay: 0,
          duration: 250
        }, u = -1, s = this.length; ++u < s; ) {
          r.push(i = []);
          for (var l = this[u], f = -1, h = l.length; ++f < h; )
            (o = l[f]) && Wr(o, f, n, e, a), i.push(o);
        }
        return Zn(r, n, e);
      }, _t.interrupt = function(t) {
        return this.each(t == null ? Vr : Va(fo(t)));
      };
      var Vr = Va(fo());
      function Va(t) {
        return function() {
          var e, n, r;
          (e = this[t]) && (r = e[n = e.active]) && (r.timer.c = null, r.timer.t = NaN, --e.count ? delete e[n] : delete this[t], e.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
        };
      }
      function Zn(t, e, n) {
        return gn(t, $t), t.namespace = e, t.id = n, t;
      }
      var $t = [], Xa = 0, rn, Xr;
      $t.call = _t.call, $t.empty = _t.empty, $t.node = _t.node, $t.size = _t.size, c.transition = function(t, e) {
        return t && t.transition ? rn ? t.transition(e) : t : c.selection().transition(t);
      }, c.transition.prototype = $t, $t.select = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, a;
        t = vn(t);
        for (var u = -1, s = this.length; ++u < s; ) {
          r.push(i = []);
          for (var l = this[u], f = -1, h = l.length; ++f < h; )
            (a = l[f]) && (o = t.call(a, a.__data__, f, u)) ? ("__data__" in a && (o.__data__ = a.__data__), Wr(o, f, n, e, a[n][e]), i.push(o)) : i.push(null);
        }
        return Zn(r, n, e);
      }, $t.selectAll = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, a, u, s;
        t = Jn(t);
        for (var l = -1, f = this.length; ++l < f; )
          for (var h = this[l], d = -1, m = h.length; ++d < m; )
            if (a = h[d]) {
              s = a[n][e], o = t.call(a, a.__data__, d, l), r.push(i = []);
              for (var b = -1, p = o.length; ++b < p; )
                (u = o[b]) && Wr(u, b, n, e, s), i.push(u);
            }
        return Zn(r, n, e);
      }, $t.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = Ro(t));
        for (var o = 0, a = this.length; o < a; o++) {
          e.push(n = []);
          for (var r = this[o], u = 0, s = r.length; u < s; u++)
            (i = r[u]) && t.call(i, i.__data__, u, o) && n.push(i);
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
      function co(t, e, n, r) {
        var i = t.id, o = t.namespace;
        return Se(t, typeof n == "function" ? function(a, u, s) {
          a[o][i].tween.set(e, r(n.call(a, a.__data__, u, s)));
        } : (n = r(n), function(a) {
          a[o][i].tween.set(e, n);
        }));
      }
      $t.attr = function(t, e) {
        if (arguments.length < 2) {
          for (e in t) this.attr(e, t[e]);
          return this;
        }
        var n = t == "transform" ? la : nn, r = c.ns.qualify(t);
        function i() {
          this.removeAttribute(r);
        }
        function o() {
          this.removeAttributeNS(r.space, r.local);
        }
        function a(s) {
          return s == null ? i : (s += "", function() {
            var l = this.getAttribute(r), f;
            return l !== s && (f = n(l, s), function(h) {
              this.setAttribute(r, f(h));
            });
          });
        }
        function u(s) {
          return s == null ? o : (s += "", function() {
            var l = this.getAttributeNS(r.space, r.local), f;
            return l !== s && (f = n(l, s), function(h) {
              this.setAttributeNS(r.space, r.local, f(h));
            });
          });
        }
        return co(this, "attr." + t, e, r.local ? u : a);
      }, $t.attrTween = function(t, e) {
        var n = c.ns.qualify(t);
        function r(o, a) {
          var u = e.call(this, o, a, this.getAttribute(n));
          return u && function(s) {
            this.setAttribute(n, u(s));
          };
        }
        function i(o, a) {
          var u = e.call(this, o, a, this.getAttributeNS(n.space, n.local));
          return u && function(s) {
            this.setAttributeNS(n.space, n.local, u(s));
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
        function o(a) {
          return a == null ? i : (a += "", function() {
            var u = ft(this).getComputedStyle(this, null).getPropertyValue(t), s;
            return u !== a && (s = nn(u, a), function(l) {
              this.style.setProperty(t, s(l), n);
            });
          });
        }
        return co(this, "style." + t, e, o);
      }, $t.styleTween = function(t, e, n) {
        arguments.length < 3 && (n = "");
        function r(i, o) {
          var a = e.call(this, i, o, ft(this).getComputedStyle(this, null).getPropertyValue(t));
          return a && function(u) {
            this.style.setProperty(t, a(u), n);
          };
        }
        return this.tween("style." + t, r);
      }, $t.text = function(t) {
        return co(this, "text", t, ef);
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
          var i = Xr, o = rn;
          try {
            rn = n, Se(this, function(a, u, s) {
              Xr = a[r][n], t.call(a, a.__data__, u, s);
            });
          } finally {
            Xr = i, rn = o;
          }
        } else
          Se(this, function(a) {
            var u = a[r][n];
            (u.event || (u.event = c.dispatch("start", "end", "interrupt"))).on(t, e);
          });
        return this;
      }, $t.transition = function() {
        for (var t = this.id, e = ++Xa, n = this.namespace, r = [], i, o, a, u, s = 0, l = this.length; s < l; s++) {
          r.push(i = []);
          for (var o = this[s], f = 0, h = o.length; f < h; f++)
            (a = o[f]) && (u = a[n][t], Wr(a, f, n, e, {
              time: u.time,
              ease: u.ease,
              delay: u.delay + u.duration,
              duration: u.duration
            })), i.push(a);
        }
        return Zn(r, n, e);
      };
      function fo(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function Wr(t, e, n, r, i) {
        var o = t[n] || (t[n] = {
          active: 0,
          count: 0
        }), a = o[r], u, s, l, f, h;
        function d(p) {
          var g = a.delay;
          if (s.t = g + u, g <= p) return m(p - g);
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
          s.c = b, hr(function() {
            return s.c && b(p || 1) && (s.c = null, s.t = NaN), 1;
          }, 0, u), o.active = r, a.event && a.event.start.call(t, t.__data__, e), h = [], a.tween.forEach(function(y, C) {
            (C = C.call(t, t.__data__, e)) && h.push(C);
          }), f = a.ease, l = a.duration;
        }
        function b(p) {
          for (var g = p / l, v = f(g), M = h.length; M > 0; )
            h[--M].call(t, v);
          if (g >= 1)
            return a.event && a.event.end.call(t, t.__data__, e), --o.count ? delete o[r] : delete t[n], 1;
        }
        a || (u = i.time, s = hr(d, 0, u), a = o[r] = {
          tween: new Mt(),
          time: u,
          timer: s,
          delay: i.delay,
          duration: i.duration,
          ease: i.ease,
          index: e
        }, i = null, ++o.count);
      }
      c.svg.axis = function() {
        var t = c.scale.linear(), e = Wa, n = 6, r = 6, i = 3, o = [10], a = null, u;
        function s(l) {
          l.each(function() {
            var f = c.select(this), h = this.__chart__ || t, d = this.__chart__ = t.copy(), m = a ?? (d.ticks ? d.ticks.apply(d, o) : d.domain()), b = u ?? (d.tickFormat ? d.tickFormat.apply(d, o) : Tt), p = f.selectAll(".tick").data(m, d), g = p.enter().insert("g", ".domain").attr("class", "tick").style("opacity", U), v = c.transition(p.exit()).style("opacity", U).remove(), M = c.transition(p.order()).style("opacity", 1), _ = Math.max(n, 0) + i, y, C = Fr(d), S = f.selectAll(".domain").data([0]), k = (S.enter().append("path").attr("class", "domain"), c.transition(S));
            g.append("line"), g.append("text");
            var x = g.select("line"), N = M.select("line"), R = p.select("text").text(b), F = g.select("text"), q = M.select("text"), D = e === "top" || e === "left" ? -1 : 1, A, T, P, z;
            if (e === "bottom" || e === "top" ? (y = rf, A = "x", P = "y", T = "x2", z = "y2", R.attr("dy", D < 0 ? "0em" : ".71em").style("text-anchor", "middle"), k.attr("d", "M" + C[0] + "," + D * r + "V0H" + C[1] + "V" + D * r)) : (y = of, A = "y", P = "x", T = "y2", z = "x2", R.attr("dy", ".32em").style("text-anchor", D < 0 ? "end" : "start"), k.attr("d", "M" + D * r + "," + C[0] + "H0V" + C[1] + "H" + D * r)), x.attr(z, D * n), F.attr(P, D * _), N.attr(T, 0).attr(z, D * n), q.attr(A, 0).attr(P, D * _), d.rangeBand) {
              var L = d, Y = L.rangeBand() / 2;
              h = d = function(rt) {
                return L(rt) + Y;
              };
            } else h.rangeBand ? h = d : v.call(y, d, h);
            g.call(y, h, d), M.call(y, d, d);
          });
        }
        return s.scale = function(l) {
          return arguments.length ? (t = l, s) : t;
        }, s.orient = function(l) {
          return arguments.length ? (e = l in nf ? l + "" : Wa, s) : e;
        }, s.ticks = function() {
          return arguments.length ? (o = I(arguments), s) : o;
        }, s.tickValues = function(l) {
          return arguments.length ? (a = l, s) : a;
        }, s.tickFormat = function(l) {
          return arguments.length ? (u = l, s) : u;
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
      var Wa = "bottom", nf = {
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
      c.svg.brush = function() {
        var t = He(f, "brushstart", "brush", "brushend"), e = null, n = null, r = [0, 0], i = [0, 0], o, a, u = !0, s = !0, l = ho[0];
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
            e && (C = Fr(e), y.attr("x", C[0]).attr("width", C[1] - C[0]), d(_)), n && (C = Fr(n), y.attr("y", C[0]).attr("height", C[1] - C[0]), m(_)), h(_);
          });
        }
        f.event = function(p) {
          p.each(function() {
            var g = t.of(this, arguments), v = {
              x: r,
              y: i,
              i: o,
              j: a
            }, M = this.__chart__ || v;
            this.__chart__ = v, rn ? c.select(this).transition().each("start.brush", function() {
              o = M.i, a = M.j, r = M.x, i = M.y, g({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var _ = $r(r, v.x), y = $r(i, v.y);
              return o = a = null, function(C) {
                r = v.x = _(C), i = v.y = y(C), g({
                  type: "brush",
                  mode: "resize"
                });
              };
            }).each("end.brush", function() {
              o = v.i, a = v.j, g({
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
          var p = this, g = c.select(c.event.target), v = t.of(p, arguments), M = c.select(p), _ = g.datum(), y = !/^(n|s)$/.test(_) && e, C = !/^(e|w)$/.test(_) && n, S = g.classed("extent"), k = tr(p), x, N = c.mouse(p), R, F = c.select(ft(p)).on("keydown.brush", A).on("keyup.brush", T);
          if (c.event.changedTouches ? F.on("touchmove.brush", P).on("touchend.brush", L) : F.on("mousemove.brush", P).on("mouseup.brush", L), M.interrupt().selectAll("*").interrupt(), S)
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
            var Y = c.mouse(p), rt = !1;
            R && (Y[0] += R[0], Y[1] += R[1]), S || (c.event.altKey ? (x || (x = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), N[0] = r[+(Y[0] < x[0])], N[1] = i[+(Y[1] < x[1])]) : x = null), y && z(Y, e, 0) && (d(M), rt = !0), C && z(Y, n, 1) && (m(M), rt = !0), rt && (h(M), v({
              type: "brush",
              mode: S ? "move" : "resize"
            }));
          }
          function z(Y, rt, ct) {
            var kt = Fr(rt), Et = kt[0], Gt = kt[1], Qt = N[ct], Yt = ct ? i : r, te = Yt[1] - Yt[0], jt, ee;
            if (S && (Et -= Qt, Gt -= te + Qt), jt = (ct ? s : u) ? Math.max(Et, Math.min(Gt, Y[ct])) : Y[ct], S ? ee = (jt += Qt) + te : (x && (Qt = Math.max(Et, Math.min(Gt, 2 * x[ct] - jt))), Qt < jt ? (ee = jt, jt = Qt) : ee = Qt), Yt[0] != jt || Yt[1] != ee)
              return ct ? a = null : o = null, Yt[0] = jt, Yt[1] = ee, !0;
          }
          function L() {
            P(), M.style("pointer-events", "all").selectAll(".resize").style("display", f.empty() ? "none" : null), c.select("body").style("cursor", null), F.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), k(), v({
              type: "brushend"
            });
          }
        }
        return f.x = function(p) {
          return arguments.length ? (e = p, l = ho[!e << 1 | !n], f) : e;
        }, f.y = function(p) {
          return arguments.length ? (n = p, l = ho[!e << 1 | !n], f) : n;
        }, f.clamp = function(p) {
          return arguments.length ? (e && n ? (u = !!p[0], s = !!p[1]) : e ? u = !!p : n && (s = !!p), f) : e && n ? [u, s] : e ? u : n ? s : null;
        }, f.extent = function(p) {
          var g, v, M, _, y;
          return arguments.length ? (e && (g = p[0], v = p[1], n && (g = g[0], v = v[0]), o = [g, v], e.invert && (g = e(g), v = e(v)), v < g && (y = g, g = v, v = y), (g != r[0] || v != r[1]) && (r = [g, v])), n && (M = p[0], _ = p[1], e && (M = M[1], _ = _[1]), a = [M, _], n.invert && (M = n(M), _ = n(_)), _ < M && (y = M, M = _, _ = y), (M != i[0] || _ != i[1]) && (i = [M, _])), f) : (e && (o ? (g = o[0], v = o[1]) : (g = r[0], v = r[1], e.invert && (g = e.invert(g), v = e.invert(v)), v < g && (y = g, g = v, v = y))), n && (a ? (M = a[0], _ = a[1]) : (M = i[0], _ = i[1], n.invert && (M = n.invert(M), _ = n.invert(_)), _ < M && (y = M, M = _, _ = y))), e && n ? [[g, M], [v, _]] : e ? [g, v] : n && [M, _]);
        }, f.clear = function() {
          return f.empty() || (r = [0, 0], i = [0, 0], o = a = null), f;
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
      }, ho = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], po = V.format = ou.timeFormat, Za = po.utc, Qa = Za("%Y-%m-%dT%H:%M:%S.%LZ");
      po.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? go : Qa;
      function go(t) {
        return t.toISOString();
      }
      go.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, go.toString = Qa.toString, V.second = We(function(t) {
        return new Bt(Math.floor(t / 1e3) * 1e3);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), V.seconds = V.second.range, V.seconds.utc = V.second.utc.range, V.minute = We(function(t) {
        return new Bt(Math.floor(t / 6e4) * 6e4);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), V.minutes = V.minute.range, V.minutes.utc = V.minute.utc.range, V.hour = We(function(t) {
        var e = t.getTimezoneOffset() / 60;
        return new Bt((Math.floor(t / 36e5 - e) + e) * 36e5);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 36e5);
      }, function(t) {
        return t.getHours();
      }), V.hours = V.hour.range, V.hours.utc = V.hour.utc.range, V.month = We(function(t) {
        return t = V.day(t), t.setDate(1), t;
      }, function(t, e) {
        t.setMonth(t.getMonth() + e);
      }, function(t) {
        return t.getMonth();
      }), V.months = V.month.range, V.months.utc = V.month.utc.range;
      function mo(t, e, n) {
        function r(o) {
          return t(o);
        }
        r.invert = function(o) {
          return on(t.invert(o));
        }, r.domain = function(o) {
          return arguments.length ? (t.domain(o), r) : t.domain().map(on);
        };
        function i(o, a) {
          var u = o[1] - o[0], s = u / a, l = c.bisect(Zr, s);
          return l == Zr.length ? [e.year, Tn(o.map(function(f) {
            return f / 31536e6;
          }), a)[2]] : l ? e[s / Zr[l - 1] < Zr[l] / s ? l - 1 : l] : [sf, Tn(o, a)[2]];
        }
        return r.nice = function(o, a) {
          var u = r.domain(), s = Nn(u), l = o == null ? i(s, 10) : typeof o == "number" && i(s, o);
          l && (o = l[0], a = l[1]);
          function f(h) {
            return !isNaN(h) && !o.range(h, on(+h + 1), a).length;
          }
          return r.domain(Ir(u, a > 1 ? {
            floor: function(h) {
              for (; f(h = o.floor(h)); ) h = on(h - 1);
              return h;
            },
            ceil: function(h) {
              for (; f(h = o.ceil(h)); ) h = on(+h + 1);
              return h;
            }
          } : o));
        }, r.ticks = function(o, a) {
          var u = Nn(r.domain()), s = o == null ? i(u, 10) : typeof o == "number" ? i(u, o) : !o.range && [{
            range: o
          }, a];
          return s && (o = s[0], a = s[1]), o.range(u[0], on(+u[1] + 1), a < 1 ? 1 : a);
        }, r.tickFormat = function() {
          return n;
        }, r.copy = function() {
          return mo(t.copy(), e, n);
        }, eo(r, t);
      }
      function on(t) {
        return new Date(t);
      }
      var Zr = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], vo = [[V.second, 1], [V.second, 5], [V.second, 15], [V.second, 30], [V.minute, 1], [V.minute, 5], [V.minute, 15], [V.minute, 30], [V.hour, 1], [V.hour, 3], [V.hour, 6], [V.hour, 12], [V.day, 1], [V.day, 2], [V.week, 1], [V.month, 1], [V.month, 3], [V.year, 1]], af = po.multi([[".%L", function(t) {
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
      }], ["%Y", In]]), sf = {
        range: function(t, e, n) {
          return c.range(Math.ceil(t / n) * n, +e, n).map(on);
        },
        floor: Tt,
        ceil: Tt
      };
      vo.year = V.year, V.scale = function() {
        return mo(c.scale.linear(), vo, af);
      };
      var Ka = vo.map(function(t) {
        return [t[0].utc, t[1]];
      }), lf = Za.multi([[".%L", function(t) {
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
      Ka.year = V.year.utc, V.scale.utc = function() {
        return mo(c.scale.linear(), Ka, lf);
      }, c.text = xi(function(t) {
        return t.responseText;
      }), c.json = function(t, e) {
        return ar(t, "application/json", cf, e);
      };
      function cf(t) {
        return JSON.parse(t.responseText);
      }
      c.html = function(t, e) {
        return ar(t, "text/html", ff, e);
      };
      function ff(t) {
        var e = G.createRange();
        return e.selectNode(G.body), e.createContextualFragment(t.responseText);
      }
      c.xml = xi(function(t) {
        return t.responseXML;
      }), w.exports ? w.exports = c : this.d3 = c;
    }).call(globalThis);
  })(_o)), _o.exports;
}
var kf = xf();
const Vt = /* @__PURE__ */ Mf(kf);
let Eo = { timebuckets: [], formatNumber: (w) => w };
function wo({ timebuckets: w = [], formatNumber: c = null } = {}) {
  Eo = {
    timebuckets: w,
    formatNumber: typeof c == "function" ? c : (E) => E
  };
}
function os() {
  return typeof window < "u" ? window.jQuery : null;
}
const fn = {
  header(w, c) {
    const E = os();
    if (!E) return;
    const I = E("#grid_graph");
    I.html("");
    const G = c.range(), et = c.rangeBand(), ft = Vt.select(I.get(0)).append("svg");
    ft.attr("height", "15px"), ft.attr("width", Math.max(I.width(), 0));
    const J = Eo.timebuckets;
    let W = 0;
    for (const j in J) {
      const Z = w + G[j] + et / 2;
      if (W <= Z) {
        const nt = ft.append("text").attr(
          "class",
          J[j].history ? "svgheaderhistory" : "svgheadertext"
        ).attr("x", Z).attr("y", "12").attr("data-bucket", j).text(J[j].name).on("mouseenter", function() {
          const pt = parseInt(E(this).attr("data-bucket")), wt = "&nbsp;" + J[pt].startdate + " - " + J[pt].enddate + "&nbsp;";
          fn.showTooltip(wt.replaceAll(" 00:00:00", ""));
        }).on("mouseleave", fn.hideTooltip).on("mousemove", fn.moveTooltip);
        W = Z + nt.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(w) {
    let c = Vt.select("#tooltip");
    c.empty() && (c = Vt.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), c.html("" + w).style("display", "block"), fn.moveTooltip();
  },
  hideTooltip() {
    Vt.select("#tooltip").style("display", "none"), Vt.event && Vt.event.stopPropagation();
  },
  moveTooltip() {
    const w = os();
    if (!w) return;
    let c = Vt.event.pageX + 5, E = Vt.event.pageY - 28;
    const I = w(window).width() - w("#tooltip").width() - 20, G = w(window).height() - w("#tooltip").height() - 20;
    c > I && (c = I, E = Vt.event.pageY + 5), E > G && (E = Vt.event.pageY - w("#tooltip").height() - 25), Vt.select("#tooltip").style({ left: c + "px", top: E + "px" }), Vt.event && Vt.event.stopPropagation();
  },
  miniAxis(w) {
    const c = this.scale().range(), E = this.scale().domain();
    w.append("path").attr("class", "domain").attr("d", "M-10 0 H0 V" + (c[0] - 2) + " H-10"), w.append("text").attr("x", -2).attr("y", 13).attr("text-anchor", "end").text(Sf(Math.round(E[1]))), w.append("text").attr("x", -2).attr("y", c[0] - 5).attr("text-anchor", "end").text(Math.round(E[0], 0));
  }
};
function Sf(w) {
  return Eo.formatNumber(w);
}
function cs(w, c) {
  return w(c);
}
function Ao(w, c, E = null, I = null) {
  return !w || !c ? !1 : typeof w.mount == "function" ? (w.mount(c, E, I), !0) : E && typeof w.update == "function" ? (w.update(E), !0) : !1;
}
function fs(w, c) {
  return !w || typeof w.update != "function" ? !1 : (w.update(c), !0);
}
function zo(w, c = null) {
  return !w || typeof w.destroy != "function" ? !1 : (w.destroy(c), !0);
}
function Cf({
  factory: w,
  rendererOptions: c = {},
  data: E = null,
  mountArgs: I = null,
  el: G = null,
  autoResize: et = !0,
  enabled: ft = !0,
  prepare: J = null,
  onMount: W = null,
  onUpdate: j = null
} = {}) {
  const Z = G || Jr(null), nt = Jr(null), pt = Jr(null);
  let wt = null, bt = null, Ft = !1;
  const vt = () => Kr(E), xt = () => Kr(I), B = () => ({ el: Z.value, renderer: nt.value });
  function Dt(Ht, Wt) {
    return console.error(Ht, Wt), pt.value = Wt, !1;
  }
  function It() {
    try {
      return cs(w, {
        ...Kr(c),
        d3: Vt,
        graph: fn
      });
    } catch (Ht) {
      return Dt("Failed to create D3 renderer", Ht), null;
    }
  }
  function Mt(Ht) {
    if (!Z.value || !nt.value && (nt.value = It(), !nt.value))
      return !1;
    pt.value = null;
    try {
      Ao(
        nt.value,
        Z.value,
        vt(),
        Ht ?? xt()
      );
    } catch (Wt) {
      return Dt("Failed to mount D3 chart", Wt);
    }
    if (!Ft && (Ft = !0, typeof J == "function"))
      try {
        J(nt.value, Z.value);
      } catch (Wt) {
        Dt("Failed to prepare D3 chart", Wt);
      }
    return typeof W == "function" && W(B()), !0;
  }
  function me(Ht) {
    if (!nt.value) return !1;
    try {
      if (!fs(nt.value, Ht ?? vt())) return !1;
    } catch (Wt) {
      return Dt("Failed to update D3 chart", Wt);
    }
    return typeof j == "function" && j(B()), !0;
  }
  function ve() {
    try {
      zo(nt.value, Z.value);
    } catch {
    }
    nt.value = null, Ft = !1;
  }
  function se() {
    return ve(), Mt();
  }
  function _e() {
    !et || typeof ResizeObserver > "u" || !Z.value || (wt = new ResizeObserver(() => {
      clearTimeout(bt), bt = setTimeout(() => me(), 150);
    }), wt.observe(Z.value));
  }
  return Mo(async () => {
    await xo(), ft && Mt(), _e();
  }), Kn(
    () => Kr(E),
    (Ht) => {
      nt.value && me(Ht);
    }
  ), ko(() => {
    clearTimeout(bt), wt && (wt.disconnect(), wt = null), ve();
  }), { el: Z, renderer: nt, error: pt, mount: Mt, update: me, remount: se };
}
let Qn = null, bo = !1;
function No() {
  if (bo) return null;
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
  if (bo || typeof document > "u") return;
  const w = document.getElementById("frepple-report-bootstrap");
  if (w)
    try {
      w.remove();
    } catch {
    }
  bo = !0, Qn = null;
}
function Af(w, c) {
  const E = ae(null), I = ae(!1), G = ae(null), et = ae(null);
  let ft = 0;
  function J(j) {
    return (w.prefix || "") + (j || "");
  }
  async function W() {
    const j = c.value, Z = J(j), nt = ++ft;
    if (!j || j === "/") {
      et.value = j || "/";
      return;
    }
    I.value = !0, G.value = null, et.value = null, E.value = null;
    const pt = No();
    if (pt && pt.meta) {
      E.value = pt.meta;
      try {
        w.setReportMeta(Z, pt.meta);
      } catch {
      }
      I.value = !1;
      return;
    }
    try {
      const bt = w.getReportMeta ? w.getReportMeta(Z) : (w.reportMeta || {})[Z];
      if (bt) {
        E.value = bt, I.value = !1;
        return;
      }
    } catch {
    }
    const wt = j.includes("?") ? "&" : "?";
    try {
      const bt = await cn(j + wt + "format=meta", {}, w);
      if (nt !== ft) return;
      if (typeof bt == "string") {
        et.value = j;
        return;
      }
      E.value = bt;
      try {
        w.setReportMeta(Z, bt);
      } catch {
      }
    } catch (bt) {
      if (nt !== ft) return;
      bt && bt.status === 404 ? et.value = j : G.value = bt;
    } finally {
      nt === ft && (I.value = !1);
    }
  }
  return Kn(c, W, { immediate: !0 }), { meta: E, loading: I, error: G, htmlFallback: et, reload: W };
}
async function zf(w, c) {
  if (!c) return {};
  if (w && w.preferences && w.preferences[c])
    return w.preferences[c];
  try {
    const E = No();
    if (E && E.preferences && typeof E.preferences == "object")
      return E.preferences;
  } catch {
  }
  return {};
}
function hs(w) {
  const c = mf(), E = Ln(), I = zt(() => c.fullPath), {
    meta: G,
    loading: et,
    error: ft,
    htmlFallback: J,
    reload: W
  } = Af(E, I), j = Jr(null), Z = ae(!1);
  async function nt() {
    const vt = c.meta.reportKey;
    if (!vt) {
      j.value = null;
      return;
    }
    const xt = No();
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
      j.value = await zf(E, vt);
    } finally {
      Z.value = !1;
    }
  }
  Kn(I, nt, { immediate: !0 });
  const pt = zt(() => E.prefix + c.path), wt = zt(() => c.fullPath.slice(c.path.length)), bt = zt(() => {
    const vt = G.value;
    if (!vt || Z.value) return null;
    const xt = j.value || {};
    return { ...vt, preferences: xt, favorites: xt.favorites || {} };
  }), Ft = zt(
    () => !!J.value || !!bt.value && !w.includes(bt.value.report_type)
  );
  return Kn(
    () => G.value,
    (vt) => {
      vt && vt.title && E.pushCrumb(vt.title, c.fullPath);
    }
  ), { meta: bt, loading: et, error: ft, isNotFound: Ft, reload: W, origin: pt, search: wt, route: c };
}
function Nf(w) {
  if (typeof w != "string") return null;
  const c = w.trim();
  return !c || !c.includes(".") ? null : c;
}
function Jh(w = null) {
  const c = w || Ln(), E = zt(
    () => {
      var W;
      return Array.isArray((W = c.user) == null ? void 0 : W.permissions) ? c.user.permissions : [];
    }
  ), I = zt(() => {
    var W;
    return !!((W = c.user) != null && W.is_superuser);
  }), G = zt(() => new Set(E.value));
  function et(W) {
    if (I.value) return !0;
    const j = Nf(W);
    return j ? G.value.has(j) : !1;
  }
  function ft(W) {
    return I.value ? !0 : Array.isArray(W) ? W.some((j) => et(j)) : et(W);
  }
  function J(W) {
    return I.value ? !0 : Array.isArray(W) ? W.every((j) => et(j)) : et(W);
  }
  return { hasPerm: et, hasAnyPerm: ft, hasAllPerms: J, isSuperuser: I, permissions: E };
}
const Tf = Symbol("frepple.pivotRenderer"), Rf = Symbol("frepple.formatterCreator"), Lf = Symbol("frepple.treeCreator");
function td(w) {
  return ei(w, null) ?? null;
}
function ed(w) {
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
function To() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function nd(w, c, E) {
  const I = To();
  let G = 0, et = 0;
  if (w && (G = w.clientWidth || 0, et = w.clientHeight || 0), (!G || !et) && I)
    try {
      !G && c && (G = I(c).width() || 0), !et && E && (et = I(E).height() || 0);
    } catch {
    }
  return { width: G, height: et };
}
function rd(w, c) {
  if (w && typeof w.querySelector == "function") {
    const I = w.querySelector(c);
    if (I && I.clientWidth) return I.clientWidth;
    if (w.clientWidth) return w.clientWidth;
  }
  const E = To();
  if (E)
    try {
      const I = E(c).width();
      if (I) return I;
    } catch {
    }
  return 0;
}
function id({ hostEl: w, singleEl: c, single: E }) {
  if (E) return c ? [c] : [];
  const I = To(), G = w || (typeof document < "u" ? document : null);
  if (I && G)
    try {
      if (G === document) return I("#grid").find(".graph").toArray();
      const et = I(G).find(".graph").toArray();
      if (et.length) return et;
    } catch {
    }
  return G && typeof G.querySelectorAll == "function" ? Array.from(G.querySelectorAll(".graph")) : [];
}
function od(w) {
  const c = w || (typeof document < "u" ? document : null);
  if (!(!c || typeof c.querySelectorAll != "function"))
    try {
      c.querySelectorAll("svg").forEach((E) => E.remove());
    } catch {
    }
}
function ri(w) {
  const c = w && w.preferences || {}, E = c.favorites || w && w.favorites || {};
  return c.favorites = E, window.preferences = c, window.favorites = c.favorites, { preferences: c, favorites: c.favorites };
}
function ud(w, c, E = {}, I = 8e3) {
  return new Promise((G, et) => {
    const ft = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let J = null;
    function W(j) {
      const Z = j && j.detail ? j.detail : {};
      Z.requestId === ft && (J && clearTimeout(J), document.removeEventListener(c, W), Z.ok ? G(Z) : et(new Error(Z.error || `widget ${w} failed`)));
    }
    document.addEventListener(c, W), J = setTimeout(() => {
      document.removeEventListener(c, W), et(new Error(`widget ${w} timed out`));
    }, I), document.dispatchEvent(
      new CustomEvent(w, { detail: { ...E, requestId: ft } })
    );
  });
}
const Pf = { class: "row mt-3" }, qf = { class: "col" }, Df = { style: { position: "relative" } }, $f = { class: "col-auto d-flex ms-auto" }, Ff = { key: 0 }, If = ["data-pk", "data-model"], Of = { key: 1 }, Uf = ["href"], Bf = {
  key: 0,
  class: "row"
}, jf = {
  id: "tabs",
  class: "col-auto form-inline ms-auto mb-1"
}, Hf = { class: "nav nav-tabs" }, Gf = ["href", "target", "onClick"], ds = {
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
  setup(w) {
    const c = w, E = ls(), I = Ln(), G = zt(() => {
      const vt = gt(c.title ?? c.meta.title ?? ""), xt = gt(c.postTitle ?? c.meta.post_title ?? "");
      return vt && xt ? `${vt}: ${xt}` : xt || vt || "";
    }), et = zt(() => c.helpUrl ?? c.meta.help_url), ft = zt(() => c.meta.tabs || []), J = zt(
      () => Array.isArray(c.meta.args) && c.meta.args.length > 0
    ), W = zt(
      () => c.meta.model ? `${c.meta.model.app_label}.${c.meta.model.model_name}` : ""
    ), j = zt(() => c.meta.object_id || ""), Z = zt(
      () => J.value && !!j.value && !!W.value
    ), nt = zt(() => c.meta.following === !0), pt = /* @__PURE__ */ new Set(["edit", "messages"]);
    function wt(vt) {
      return !(!vt || pt.has(vt.name));
    }
    function bt(vt) {
      if (!vt) return null;
      try {
        const xt = I.prefix || "";
        let B = vt;
        const Dt = B.indexOf("?"), It = Dt >= 0 ? B.slice(Dt) : "";
        B = Dt >= 0 ? B.slice(0, Dt) : B, xt && B.startsWith(xt) && (B = B.slice(xt.length) || "/"), B.startsWith("/") || (B = "/" + B);
        const Mt = E.resolve(B);
        return !Mt || !Mt.matched || !Mt.matched.length || Mt.name === "not-found" ? null : B + It;
      } catch {
        return null;
      }
    }
    function Ft(vt, xt) {
      if (!wt(xt)) return;
      const B = bt(xt.url);
      B && (vt.preventDefault(), E.push(B));
    }
    return (vt, xt) => {
      const B = ii("tooltip");
      return Q(), K(Te, null, [
        X("div", Pf, [
          X("div", qf, [
            X("h1", Df, [
              ge(Xt(G.value), 1),
              X("small", null, [
                Ut(vt.$slots, "filter"),
                xt[0] || (xt[0] = ge("   ", -1)),
                xt[1] || (xt[1] = X("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          X("div", $f, [
            Z.value ? (Q(), K("h1", Ff, [
              At((Q(), K("button", {
                class: "btn btn-sm btn-primary text-capitalize",
                "data-pk": j.value,
                "data-model": W.value,
                onclick: "window.follow && window.follow.get(event, this)",
                "data-bs-placement": "left"
              }, [
                ge(Xt(nt.value ? $(gt)($(it)("Following")) : $(gt)($(it)("Follow"))), 1)
              ], 8, If)), [
                [
                  B,
                  $(gt)(
                    $(it)("Get a notification in your inbox when there is activity")
                  )
                ]
              ])
            ])) : qt("", !0),
            et.value ? (Q(), K("h1", Of, [
              At((Q(), K("a", {
                class: "ms-1",
                href: "/static/doc/" + et.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...xt[2] || (xt[2] = [
                X("span", { class: "fa fa-question" }, null, -1)
              ])], 8, Uf)), [
                [B, $(gt)($(it)("help"))]
              ])
            ])) : qt("", !0)
          ])
        ]),
        ft.value.length ? (Q(), K("div", Bf, [
          X("div", jf, [
            X("ul", Hf, [
              (Q(!0), K(Te, null, us(ft.value, (Dt) => (Q(), K("li", {
                key: Dt.name,
                class: "nav-item"
              }, [
                X("a", {
                  class: yo(["nav-link text-reset", { active: Dt.active }]),
                  href: Dt.url,
                  target: wt(Dt) ? void 0 : "_self",
                  onClick: (It) => Ft(It, Dt)
                }, Xt($(gt)(Dt.label)), 11, Gf)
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
}, Kf = { class: "row" }, Jf = {
  id: "save_undo",
  class: "col-auto"
}, th = { class: "d-inline-block me-1" }, eh = ["innerHTML"], nh = { class: "d-inline-block me-1" }, rh = ["innerHTML"], ih = ["value"], oh = ["name"], uh = { class: "dropdown d-inline" }, ah = {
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
}, fh = { class: "d-inline-block" }, hh = { class: "d-inline-block" }, dh = { class: "d-inline-block" }, ph = {
  class: "row",
  id: "main-row",
  style: { "text-align": "center" }
}, gh = {
  id: "content-main",
  class: "col",
  style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
}, mh = {
  key: 0,
  id: "grid_empty_message",
  style: { "text-align": "center", "margin-top": "5em" }
}, vh = ["innerHTML"], _h = { style: { "text-align": "center" } }, yh = {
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
  setup(w, { emit: c }) {
    const E = w, I = c, G = Ln(), et = ei(Lf, null), ft = ei(Rf, null), J = ae(null), W = zt(() => E.meta.report || {}), j = zt(() => E.meta.preferences || {}), Z = zt(() => W.value.variableheight !== !1), nt = zt(
      () => !!W.value.height && (!Z.value || !j.value.details || j.value.details === "bottom")
    ), pt = zt(() => E.meta.permissions || {}), wt = zt(() => E.meta.actions || []), bt = zt(() => {
      const H = E.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(H).sort().map(
        (ht) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${ht}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${gt(it("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let Ft = null, vt = null;
    const xt = ae(!1);
    let B = 0, Dt = 0, It = null;
    const Mt = ae(null), me = ae(!1), ve = zt(
      () => !!(Mt.value && Mt.value.zoom)
    );
    function se() {
      const H = E.search && E.search.length > 0;
      return E.origin + (H ? E.search + "&format=json" : "?format=json");
    }
    function _e() {
      const H = E.meta.colmodel || "";
      return H.trim() ? new Function("return [" + H + "];")() : [];
    }
    function Ht() {
      var H;
      window.reportkey = E.meta.reportkey, wo({
        timebuckets: E.meta.timebuckets || [],
        formatNumber: (H = window.grid) == null ? void 0 : H.formatNumber
      }), ri(E.meta), window.initialfilter = E.meta.filters || void 0, window.default_sort = E.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const O of wt.value)
        try {
          window.actions[O.name] = new Function(O.function);
        } catch (ht) {
          console.error("Invalid action function for", O.name, ht);
        }
      if (E.meta.report_startdate && E.meta.report_enddate) {
        const O = (ht) => new Date(String(ht).replace(" ", "T"));
        window.horizonstart = O(E.meta.report_startdate), window.horizonend = O(E.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (W.value.isTreeView && typeof et == "function" && (Mt.value = et({
        prefix: G.prefix,
        t: it,
        d3: Vt,
        graph: fn
      }), Mt.value && Mt.value.globals && Object.assign(window, Mt.value.globals)), typeof ft == "function") {
        const O = ft({
          prefix: G.prefix,
          t: it
        });
        O && O.globals && Object.assign(window, O.globals);
      }
    }
    function Wt() {
      const H = window.jQuery, O = W.value.editable && pt.value.haschangeperm, ht = W.value.editable && W.value.multiselect && !E.meta.is_popup && pt.value.hasaddperm, yt = {
        url: se(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(dt) {
          try {
            dt && G.menuVersion != null && dt.setRequestHeader("X-Menu-Version", String(G.menuVersion));
          } catch {
          }
        },
        colModel: _e(),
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
        onPaging: (dt) => window.grid.saveColumnConfiguration(dt),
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
            for (const mt of window.gridTooltipList)
              mt && typeof mt.dispose == "function" && mt.dispose();
          window.gridTooltipList = [];
          for (const mt of document.querySelectorAll("#grid td"))
            !mt.hasAttribute("data-bs-toggle") && mt.scrollWidth > mt.clientWidth && (mt.setAttribute("data-bs-toggle", "tooltip"), mt.setAttribute("data-bs-title", mt.textContent), mt.setAttribute("data-bs-placement", "left"));
          const dt = document.querySelectorAll(
            '#grid [data-bs-toggle="tooltip"]'
          );
          window.gridTooltipList = [...dt].map(
            (mt) => new window.bootstrap.Tooltip(mt, {
              container: "body",
              trigger: "hover",
              delay: mt.hasAttribute("data-bs-delay") ? JSON.parse(mt.getAttribute("data-bs-delay")) : {
                show: 500,
                hide: 1e3
              }
            })
          );
        },
        loadError: function(dt) {
          if (dt.status === 401) {
            window.location.reload();
            return;
          }
          dt.status === 200 ? (H("#curerror").html(it("Warning: no data found")), H("#grid").clearGridData()) : H("#curerror").html(
            it("Error") + ":&nbsp;" + dt.status + "&nbsp;" + dt.statusText
          );
        },
        loadComplete: function(dt) {
          try {
            dt && dt.meta && G.setReportMeta(E.origin + E.search, dt.meta);
          } catch {
          }
          try {
            dt && dt.preferences && (G.preferences = {
              ...G.preferences || {},
              [E.meta.reportkey]: dt.preferences
            }, ri({
              preferences: dt.preferences,
              favorites: dt.preferences.favorites || {}
            }));
          } catch {
          }
          try {
            G.syncMenu && G.syncMenu(dt);
          } catch {
          }
          me.value = dt.records === 0 && H(this).getGridParam("postData").filters === void 0;
          try {
            const mt = document.getElementById("grid_empty_message");
            mt && mt.parentElement !== H(this).parent()[0] && H(this).parent().append(mt);
          } catch {
          }
          H("#curerror").html(""), Mt.value && fs(Mt.value, dt), window.upload.restoreSelection(), I("grid-data", dt || null);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (dt) => {
              const mt = dt.item[dt.cmName];
              return mt == null || mt === "";
            }
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (dt) => {
              const mt = dt.item[dt.cmName];
              return mt == null || mt === "";
            }
          },
          isnull: {
            operand: "is null",
            text: "is null",
            filter: (dt) => {
              const mt = dt.item[dt.cmName];
              return mt == null || mt === "";
            }
          }
        },
        height: W.value.height && (!Z.value || !j.value.details || j.value.details === "bottom") ? j.value.height ? Math.max(150, j.value.height) : W.value.height : Math.max(
          150,
          H(window).height() - H("#grid").offset().top - (W.value.heightmargin || 85)
        )
      };
      E.meta.is_popup ? yt.onSelectRow = window.grid.setSelectedRow : O ? (yt.cellEdit = !0, yt.cellsubmit = "clientArray", yt.editurl = E.origin, yt.afterEditCell = window.grid.afterEditCell, yt.beforeSaveCell = window.upload.select) : (yt.onSelectRow = null, yt.singleSelectClickMode = "toggle", yt.multiselect = !1), ht && (yt.multiselect = !0, yt.multiboxonly = !1, yt.noCellSelection = !0, yt.onSelectRow = function() {
        const dt = H(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(dt.length), I("row-selected", dt);
      }, yt.onSelectAll = function(dt, mt) {
        I("row-selected", mt ? dt || [] : []);
      }, yt.formatCell = function(dt, mt, _n, Ge, Ye) {
        return window.editrow = Ge, window.editcol = Ye, _n;
      }, yt.beforeSelectRow = hn), E.meta.filters && (yt.postData = { filters: JSON.stringify(E.meta.filters) }), W.value.isTreeView && Object.assign(yt, {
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
      }), H("#grid").jqGrid(yt), W.value.frozenColumns > 0 && H("#grid").jqGrid("setFrozenColumns"), W.value.multiselect && !E.meta.is_popup && H("#cb_grid.cbox").click(window.grid.markAllRows), O && H("th").bindFirst("click", window.upload.validateSort);
      const Pe = H("#curfilter");
      window.grid.getFilterGroup(H("#grid"), window.initialfilter, !0, Pe);
    }
    function hn(H, O) {
      const ht = window.jQuery(this), yt = this.rows, Pe = ht.jqGrid("getGridParam", "selrow");
      if (!O.shiftKey && !O.ctrlKey && !O.target.matches('[type="checkbox"]') && ht.jqGrid("resetSelection"), !O.shiftKey || !Pe) return !0;
      const dt = yt.namedItem(Pe), mt = yt.namedItem(H), _n = ht.jqGrid("getGridParam", "selarrrow"), Ge = dt.rowIndex, Ye = mt.rowIndex;
      for (let we = Math.min(Ge, Ye); we <= Math.max(Ge, Ye); we++)
        we !== mt.rowIndex ? window.jQuery.inArray(yt[we].id, _n) < 0 && ht.jqGrid("setSelection", yt[we].id, !1) : window.jQuery.inArray(yt[we].id, _n) >= 0 && ht.jqGrid("setSelection", yt[we].id, !1);
      return !0;
    }
    function dn() {
      window.upload.save(E.saveCallback || void 0);
    }
    function pn() {
      window.upload.undo();
    }
    function Le(H) {
      window.jQuery("#actions").val(H), window.jQuery("#actions1 span").text(H), window.grid.runAction(H);
    }
    function Tt() {
      window.grid.showCopy();
    }
    function tt() {
      window.grid.showUpdate(E.origin);
    }
    function ot() {
      window.grid.showDelete(E.origin);
    }
    function St() {
      G.showTimeBuckets();
    }
    function ut() {
      window.grid.showExport(!0, E.meta.scenario_permissions);
    }
    function at() {
      window.grid.showCustomize(!1);
    }
    function Rt() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(0.5);
    }
    function Kt() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function je() {
      window.import_show("", void 0, !0);
    }
    function He() {
      window.grid.resetFilter();
    }
    function oi() {
      window.grid.showFilter();
    }
    function gn(H) {
      window.grid.showFieldList(H.target);
    }
    function ye(H) {
      window.grid.keyDownSearch(H);
    }
    function Pn() {
      const H = E.meta.model;
      H && (window.location.href = `${G.prefix}/data/${H.app_label}/${H.model_name}/add/`);
    }
    function qn() {
      const H = window.jQuery, O = document.getElementById("content-main");
      O && (Ft = new ResizeObserver(() => {
        H("#grid").setGridWidth(H("#content-main").width());
      }), Ft.observe(O), vt = () => {
        let ht = H(window).height() - H("#grid").offset().top - 63;
        ht < 150 && (ht = 150), H("#grid").setGridWidth(H("#content-main").width()), W.value.height || H("#grid").setGridHeight(ht);
      }, H(window).bind("resize", vt));
    }
    function mn(H) {
      if (nt.value) {
        xt.value = !0, B = H.clientY, It = document.getElementById("content-main"), Dt = It ? It.getBoundingClientRect().height : 0;
        try {
          H.target.setPointerCapture(H.pointerId);
        } catch {
        }
      }
    }
    function _t(H) {
      var yt;
      if (!xt.value || !It) return;
      const O = Math.max(
        150,
        Dt + (H.clientY - B)
      );
      It.style.height = O + "px";
      const ht = (yt = window.jQuery) == null ? void 0 : yt.call(window, "#grid");
      ht && typeof ht.setGridHeight == "function" && ht.setGridHeight(O - 52);
    }
    function vn() {
      var H, O;
      if (xt.value) {
        xt.value = !1, It = null;
        try {
          (O = (H = window.grid) == null ? void 0 : H.saveColumnConfiguration) == null || O.call(H);
        } catch {
        }
      }
    }
    function Jn() {
      if (!pt.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable())
        return;
      const H = window.jQuery;
      H("#content-main").on("dragover", function(O) {
        if (O.originalEvent.dataTransfer.types)
          for (const ht of O.originalEvent.dataTransfer.types)
            ht === "Files" && (H("#content-main").addClass("dropfile"), O.stopPropagation(), O.preventDefault());
      }).on("dragleave", function(O) {
        H("#content-main").removeClass("dropfile"), O.stopPropagation(), O.preventDefault();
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
      if (await xo(), Ht(), Wt(), Mt.value && Mt.value.init && Mt.value.init(), Mt.value && J.value)
        try {
          Ao(Mt.value, J.value);
        } catch {
        }
      qn(), Jn(), window.addEventListener("pointermove", _t), window.addEventListener("pointerup", vn), I("grid-ready");
    }), ko(() => {
      const H = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const O of window.gridTooltipList)
          O && typeof O.dispose == "function" && O.dispose();
        window.gridTooltipList = [];
      }
      try {
        zo(Mt.value, J.value);
      } catch {
      }
      Mt.value = null, Ft && (Ft.disconnect(), Ft = null), window.removeEventListener("pointermove", _t), window.removeEventListener("pointerup", vn), vt && (H(window).unbind("resize", vt), vt = null);
      try {
        const O = document.getElementById("grid_empty_message"), ht = document.getElementById("content-main");
        O && ht && O.parentElement !== ht && ht.appendChild(O), H("#grid").data("jqGrid") && H("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (H, O) => {
      const ht = ii("tooltip");
      return Q(), K("div", {
        ref_key: "rootEl",
        ref: J
      }, [
        as(ds, {
          meta: w.meta,
          title: w.title,
          "post-title": w.postTitle,
          "help-url": w.helpUrl
        }, {
          filter: Re(() => [
            O[3] || (O[3] = ge(" ", -1)),
            W.value.filterable ? (Q(), K("span", Yf, [
              O[1] || (O[1] = X("span", { id: "curfilter" }, null, -1)),
              O[2] || (O[2] = ge("   ", -1)),
              X("div", Vf, [
                X("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: $(it)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: gn,
                  onKeydown: ye
                }, null, 40, Xf),
                At((Q(), K("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: oi
                }, [...O[0] || (O[0] = [
                  X("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [ht, $(it)("Filter editor")]
                ]),
                At((Q(), K("span", Wf, [
                  X("span", { innerHTML: bt.value }, null, 8, Zf)
                ])), [
                  [
                    ht,
                    $(gt)($(it)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              At((Q(), K("div", Qf, [
                X("div", { class: "ms-1" }, [
                  X("i", {
                    id: "resetfilter",
                    onClick: He,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [ht, $(gt)($(it)("clear filters"))]
              ])
            ])) : qt("", !0)
          ]),
          _: 1
        }, 8, ["meta", "title", "post-title", "help-url"]),
        X("div", Kf, [
          X("div", Jf, [
            Ut(H.$slots, "save_undo_buttons", {}, () => [
              !W.value.is_popup && W.value.editable && pt.value.haschangeperm ? (Q(), K(Te, { key: 0 }, [
                At((Q(), K("span", th, [
                  X("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "save",
                    onClick: dn,
                    innerHTML: $(gt)($(it)("Save"))
                  }, null, 8, eh)
                ])), [
                  [ht, $(gt)($(it)("save changes"))]
                ]),
                At((Q(), K("span", nh, [
                  X("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "undo",
                    onClick: pn,
                    innerHTML: $(gt)($(it)("Undo"))
                  }, null, 8, rh)
                ])), [
                  [ht, $(gt)($(it)("undo changes"))]
                ]),
                wt.value.length ? (Q(), K(Te, { key: 0 }, [
                  wt.value.length === 1 ? (Q(), K(Te, { key: 0 }, [
                    X("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: wt.value[0].name
                    }, null, 8, ih),
                    X("button", {
                      class: "btn btn-primary me-1",
                      disabled: "",
                      id: "actions1",
                      name: wt.value[0].name
                    }, Xt($(gt)(wt.value[0].label)), 9, oh)
                  ], 64)) : (Q(), K(Te, { key: 1 }, [
                    O[4] || (O[4] = X("input", {
                      type: "hidden",
                      name: "actions",
                      id: "actions",
                      value: ""
                    }, null, -1)),
                    X("div", uh, [
                      X("button", ah, [
                        X("span", null, Xt($(gt)($(it)("select action"))), 1)
                      ]),
                      X("ul", sh, [
                        (Q(!0), K(Te, null, us(wt.value, (yt) => (Q(), K("li", {
                          key: yt.name
                        }, [
                          X("a", {
                            class: "dropdown-item",
                            name: yt.name,
                            onClick: So((Pe) => Le(yt.name), ["prevent"])
                          }, Xt($(gt)(yt.label)), 9, lh)
                        ]))), 128))
                      ])
                    ])
                  ], 64))
                ], 64)) : qt("", !0)
              ], 64)) : qt("", !0)
            ])
          ]),
          X("div", ch, [
            Ut(H.$slots, "toolicons", {}, () => [
              pt.value.hasaddperm ? At((Q(), K("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                onClick: Pn,
                "data-bs-placement": "top"
              }, [...O[5] || (O[5] = [
                X("span", { class: "fa fa-plus" }, null, -1)
              ])])), [
                [ht, $(it)("Create new object")]
              ]) : qt("", !0),
              At((Q(), K("span", fh, [
                pt.value.hasaddperm && !W.value.is_popup && W.value.canDuplicate ? (Q(), K("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  disabled: "",
                  id: "copy_selected",
                  onClick: Tt,
                  "data-bs-placement": "top"
                }, [...O[6] || (O[6] = [
                  X("span", { class: "fa fa-copy" }, null, -1)
                ])])) : qt("", !0)
              ])), [
                [ht, $(gt)($(it)("Copy selected objects"))]
              ]),
              At((Q(), K("span", hh, [
                pt.value.haschangeperm && !W.value.is_popup ? (Q(), K("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "edit_selected",
                  disabled: "",
                  onClick: tt,
                  "data-bs-placement": "top"
                }, [...O[7] || (O[7] = [
                  X("span", { class: "fa fa-edit" }, null, -1)
                ])])) : qt("", !0)
              ])), [
                [ht, $(it)("Update objects")]
              ]),
              At((Q(), K("span", dh, [
                pt.value.hasdeleteperm && !W.value.is_popup ? (Q(), K("button", {
                  key: 0,
                  class: "btn btn-sm btn-primary me-1",
                  id: "delete_selected",
                  disabled: "",
                  "data-bs-placement": "top",
                  onClick: ot
                }, [...O[8] || (O[8] = [
                  X("span", { class: "fa fa-minus" }, null, -1)
                ])])) : qt("", !0)
              ])), [
                [ht, $(gt)($(it)("Delete selected objects"))]
              ]),
              W.value.hasTimeBuckets ? At((Q(), K("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: St,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...O[9] || (O[9] = [
                X("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [ht, $(gt)($(it)("set time horizon"))]
              ]) : qt("", !0),
              pt.value.hasaddperm ? At((Q(), K("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                id: "csvimport",
                "data-bs-placement": "top",
                onClick: je
              }, [...O[10] || (O[10] = [
                X("span", { class: "fa fa-arrow-up" }, null, -1)
              ])])), [
                [ht, $(gt)($(it)("Import CSV or Excel file"))]
              ]) : qt("", !0),
              At((Q(), K("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: ut,
                "data-bs-placement": "top"
              }, [...O[11] || (O[11] = [
                X("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [ht, $(gt)($(it)("export as CSV or Excel file"))]
              ]),
              At((Q(), K("button", {
                id: "customize",
                class: "btn btn-sm btn-primary me-1",
                onClick: at,
                "data-bs-placement": "top"
              }, [...O[12] || (O[12] = [
                X("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [ht, $(gt)($(it)("customize"))]
              ]),
              ve.value ? (Q(), K(Te, { key: 3 }, [
                At((Q(), K("button", {
                  id: "zoomin",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: Rt,
                  "data-bs-placement": "top"
                }, [...O[13] || (O[13] = [
                  X("span", { class: "fa fa-search-plus" }, null, -1)
                ])])), [
                  [ht, $(gt)($(it)("zoom in"))]
                ]),
                At((Q(), K("button", {
                  id: "zoomout",
                  class: "btn btn-sm btn-primary me-1",
                  onClick: Kt,
                  "data-bs-placement": "top"
                }, [...O[14] || (O[14] = [
                  X("span", { class: "fa fa-search-minus" }, null, -1)
                ])])), [
                  [ht, $(gt)($(it)("zoom out"))]
                ])
              ], 64)) : qt("", !0)
            ]),
            Ut(H.$slots, "toolicons-extra")
          ])
        ]),
        Ut(H.$slots, "before-table"),
        X("div", ph, [
          X("div", gh, [
            O[15] || (O[15] = X("table", {
              id: "grid",
              class: "table table-striped",
              style: { "background-color": "white" }
            }, null, -1)),
            O[16] || (O[16] = X("div", { id: "gridpager" }, null, -1)),
            H.$slots["empty-message"] || w.meta.message_when_empty ? At((Q(), K("div", mh, [
              Ut(H.$slots, "empty-message", {}, () => [
                X("span", {
                  innerHTML: w.meta.message_when_empty
                }, null, 8, vh)
              ])
            ], 512)), [
              [pf, me.value]
            ]) : qt("", !0)
          ])
        ]),
        Ut(H.$slots, "after_table"),
        X("div", _h, [
          X("span", {
            id: "resize-handle",
            class: "fa fa-bars handle",
            style: ss({
              display: nt.value ? "inline-block" : "none",
              touchAction: "none",
              cursor: "ns-resize"
            }),
            onPointerdown: mn
          }, null, 36)
        ])
      ], 512);
    };
  }
}, wh = {
  key: 0,
  id: "filterform"
}, bh = { class: "input-group d-inline-flex w-auto" }, Mh = ["placeholder"], xh = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, kh = ["innerHTML"], Sh = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Ch = { class: "row" }, Eh = {
  id: "save_undo",
  class: "col-auto"
}, Ah = { class: "d-inline-block me-1" }, zh = ["innerHTML"], Nh = { class: "d-inline-block me-1" }, Th = ["innerHTML"], Rh = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, Lh = {
  key: 0,
  class: "btn-group me-1",
  role: "group"
}, Ph = {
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
  setup(w) {
    const c = w, E = Ln(), I = ls(), G = ei(Tf, null), et = ae(null), ft = ae(null), J = zt(() => c.meta.report || {}), W = zt(() => c.meta.permissions || {}), j = zt(() => c.meta.mode || "table"), Z = zt(
      () => Array.isArray(c.meta.args) && c.meta.args.length > 0
    );
    let nt = null, pt = null;
    const wt = zt(() => {
      const tt = c.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(tt).sort().map(
        (St) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${St}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${gt(it("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function bt() {
      const tt = c.search && c.search.length > 0;
      return c.origin + (tt ? c.search + "&format=json" : "?format=json");
    }
    function Ft(tt, ot) {
      return !tt || !tt.trim() ? ot : new Function("return [" + tt + "];")();
    }
    function vt(tt, ot) {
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
          formatter: (at, Rt, Kt) => nt ? nt.crosses(at, Rt, Kt) : at,
          search: !1,
          title: !1,
          headerTitle: ut.header
        });
      return St;
    }
    function B() {
      var at;
      window.reportkey = c.meta.reportkey, ri(c.meta), window.initialfilter = c.meta.filters || void 0, window.default_sort = c.meta.default_sort || "", window.currency = "";
      const tt = vt(
        c.meta.cross_list ? "[" + c.meta.cross_list + "]" : "",
        []
      ), ot = vt(c.meta.cross_idx, []), St = c.meta.timebuckets || [];
      window.cross = tt, window.cross_idx = ot, window.timebuckets = St, wo({
        timebuckets: St,
        formatNumber: (at = window.grid) == null ? void 0 : at.formatNumber
      });
      const ut = {
        prefix: E.prefix,
        t: it,
        dateStyleWithHours: !!c.meta.date_style_with_hours,
        mode: c.meta.mode || "table",
        store: E,
        extra: c.meta.extra || {},
        d3: Vt,
        graph: fn
      };
      nt = cs(
        (Rt) => G ? G(Rt, c.meta) : null,
        ut
      ), nt && (nt.init(tt, ot, St), typeof nt.installGlobals == "function" && nt.installGlobals());
    }
    function Dt() {
      const tt = window.jQuery, ot = J.value.editable && W.value.haschangeperm, St = Z.value || j.value === "graph", ut = {
        url: bt(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        beforeProcessing() {
          nt && nt.init(window.cross, window.cross_idx, window.timebuckets);
        },
        loadBeforeSend: function(at) {
          try {
            at && E.menuVersion != null && at.setRequestHeader("X-Menu-Version", String(E.menuVersion));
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
        loadError: function(at) {
          if (at.status === 401) {
            window.location.reload();
            return;
          }
          tt("#load_grid").show(), at.status === 200 ? (tt("#curerror").html(it("Warning: no data found")), tt("#grid").clearGridData()) : tt("#curerror").html(
            it("Error") + ":&nbsp;" + at.status + "&nbsp;" + at.statusText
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
          tt(window).height() - tt("#grid").offset().top - J.value.heightmargin
        )
      };
      ot ? (ut.cellsubmit = "clientArray", ut.editurl = c.origin, ut.beforeSaveCell = window.upload.select) : (ut.onSelectRow = function() {
        tt(this).resetSelection();
      }, ut.formatCell = function(at, Rt, Kt, je, He) {
        return window.editrow = je, window.editcol = He, Kt;
      }), c.meta.filters && (ut.postData = { filters: JSON.stringify(c.meta.filters) }, ut.search = !0), St && nt ? ut.loadComplete = (at) => {
        try {
          at && at.meta && E.setReportMeta(c.origin + c.search, at.meta);
        } catch {
        }
        try {
          at && at.preferences && (E.preferences = {
            ...E.preferences || {},
            [c.meta.reportkey]: at.preferences
          }, ri({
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
          Ao(nt, et.value, at);
        } catch (Rt) {
          console.error("Failed to draw pivot graphs", Rt);
        }
      } : ut.loadComplete = (at) => {
        try {
          E.syncMenu && E.syncMenu(at);
        } catch {
        }
      }, tt("#grid").jqGrid(ut), j.value === "table" && tt("#grid").jqGrid("setFrozenColumns"), c.meta.filters && window.grid.getFilterGroup(
        tt("#grid"),
        c.meta.filters,
        !0,
        tt("#curfilter")
      ), ot && tt("th").bindFirst("click", window.upload.validateSort);
    }
    function It(tt) {
      const ot = (c.search || "").replace(/[?&]mode=(table|graph)/, ""), St = `${ot}${ot.length ? "&" : "?"}mode=${tt}`;
      I.push(I.currentRoute.value.path + St);
    }
    function Mt() {
      window.upload.save();
    }
    function me() {
      window.upload.undo();
    }
    function ve() {
      E.showTimeBuckets();
    }
    function se() {
      window.grid.showExport(!1, c.meta.scenario_permissions);
    }
    function _e() {
      window.grid.showCustomize(!0);
    }
    function Ht() {
      window.import_show("", void 0, !0);
    }
    function Wt() {
      window.grid.resetFilter();
    }
    function hn() {
      window.grid.showFilter();
    }
    function dn(tt) {
      window.grid.showFieldList(tt.target);
    }
    function pn(tt) {
      window.grid.keyDownSearch(tt);
    }
    Mo(async () => {
      if (await xo(), B(), Z.value && Le(), Dt(), J.value.height) {
        const tt = window.jQuery;
        tt("#grid").gridResize({
          handles: "s",
          minHeight: J.value.height,
          resize: () => {
            clearTimeout(pt), pt = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", Tt);
    });
    function Le() {
      var ut, at;
      const tt = window.jQuery, ot = ft.value || (((at = (ut = et.value) == null ? void 0 : ut.querySelector) == null ? void 0 : at.call(ut, "#graph")) ?? document.getElementById("graph"));
      if (!ot) return;
      try {
        if (nt && typeof nt.singleSize == "function") {
          const Rt = nt.singleSize(ot, { mode: j.value });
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
      (Z.value || j.value === "graph") && tt("#grid").jqGrid("getGridParam", "width") !== tt("#content-main").width() && (Le(), clearTimeout(pt), pt = setTimeout(() => tt("#grid").trigger("reloadGrid"), 200)), tt("#grid").setGridWidth(tt("#content-main").width());
    }
    return ko(() => {
      const tt = window.jQuery;
      if (window.removeEventListener("resize", Tt), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const ot of window.pivotTooltipList)
          ot && typeof ot.dispose == "function" && ot.dispose();
        window.pivotTooltipList = [];
      }
      try {
        zo(nt, et.value);
      } catch {
      }
      nt = null, wo();
      try {
        tt("#grid").data("jqGrid") && tt("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (tt, ot) => {
      const St = ii("tooltip");
      return Q(), K("div", {
        ref_key: "rootEl",
        ref: et
      }, [
        as(ds, {
          meta: w.meta,
          title: w.title,
          "post-title": w.postTitle,
          "help-url": w.helpUrl
        }, {
          filter: Re(() => [
            J.value.filterable && !Z.value ? (Q(), K("span", wh, [
              ot[3] || (ot[3] = X("span", { id: "curfilter" }, null, -1)),
              ot[4] || (ot[4] = ge("   ", -1)),
              X("div", bh, [
                X("input", {
                  id: "addsearch",
                  class: "form-control",
                  placeholder: $(it)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: dn,
                  onKeydown: pn
                }, null, 40, Mh),
                At((Q(), K("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: hn
                }, [...ot[2] || (ot[2] = [
                  X("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [St, $(it)("Filter editor")]
                ]),
                At((Q(), K("span", xh, [
                  X("span", { innerHTML: wt.value }, null, 8, kh)
                ])), [
                  [
                    St,
                    $(gt)($(it)("Bookmark your favorite report configurations"))
                  ]
                ])
              ]),
              At((Q(), K("div", Sh, [
                X("div", { class: "ms-1" }, [
                  X("i", {
                    id: "resetfilter",
                    onClick: Wt,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [St, $(gt)($(it)("clear filters"))]
              ])
            ])) : qt("", !0)
          ]),
          _: 1
        }, 8, ["meta", "title", "post-title", "help-url"]),
        X("div", Ch, [
          X("div", Eh, [
            !w.meta.is_popup && J.value.editable && W.value.haschangeperm ? (Q(), K(Te, { key: 0 }, [
              At((Q(), K("span", Ah, [
                X("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: Mt,
                  innerHTML: $(gt)($(it)("Save"))
                }, null, 8, zh)
              ])), [
                [St, $(gt)($(it)("save changes"))]
              ]),
              At((Q(), K("span", Nh, [
                X("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: me,
                  innerHTML: $(gt)($(it)("Undo"))
                }, null, 8, Th)
              ])), [
                [St, $(gt)($(it)("undo changes"))]
              ])
            ], 64)) : qt("", !0)
          ]),
          X("div", Rh, [
            Ut(tt.$slots, "toolicons", {}, () => [
              J.value.hasTimeBuckets && !Z.value ? (Q(), K("div", Lh, [
                At((Q(), K("button", {
                  "data-bs-placement": "top",
                  class: yo([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    j.value === "table" ? "active" : ""
                  ]),
                  type: "button",
                  id: "gridmode",
                  name: "mode",
                  onClick: ot[0] || (ot[0] = (ut) => It("table"))
                }, [...ot[5] || (ot[5] = [
                  X("span", {
                    class: "fa fa-table fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [St, $(gt)($(it)("display table"))]
                ]),
                At((Q(), K("button", {
                  "data-bs-placement": "top",
                  class: yo([
                    "btn",
                    "btn-sm",
                    "btn-primary",
                    j.value === "graph" ? "active" : ""
                  ]),
                  type: "button",
                  id: "graphmode",
                  name: "mode",
                  onClick: ot[1] || (ot[1] = (ut) => It("graph"))
                }, [...ot[6] || (ot[6] = [
                  X("span", {
                    class: "fa fa-picture-o fa-lg",
                    style: { margin: "2px 0 3px 0" }
                  }, null, -1)
                ])], 2)), [
                  [St, $(gt)($(it)("display graph"))]
                ])
              ])) : qt("", !0),
              J.value.hasTimeBuckets ? At((Q(), K("button", {
                key: 1,
                class: "btn btn-sm btn-primary me-1",
                onClick: ve,
                "data-bs-placement": "top",
                id: "bucketconfig"
              }, [...ot[7] || (ot[7] = [
                X("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [St, $(gt)($(it)("set time horizon"))]
              ]) : qt("", !0),
              J.value.editable && W.value.haschangeperm ? At((Q(), K("button", {
                key: 2,
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                onClick: Ht,
                "data-bs-placement": "top"
              }, [...ot[8] || (ot[8] = [
                X("span", {
                  id: "csvimport",
                  class: "fa fa-arrow-up"
                }, null, -1)
              ])])), [
                [St, $(gt)($(it)("Import CSV or Excel file"))]
              ]) : qt("", !0),
              At((Q(), K("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: se,
                "data-bs-placement": "top"
              }, [...ot[9] || (ot[9] = [
                X("span", { class: "fa fa-arrow-down" }, null, -1)
              ])])), [
                [St, $(gt)($(it)("export as CSV or Excel file"))]
              ]),
              At((Q(), K("button", {
                class: "btn btn-sm btn-primary me-1",
                onClick: _e,
                "data-bs-placement": "top"
              }, [...ot[10] || (ot[10] = [
                X("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [St, $(gt)($(it)("customize"))]
              ])
            ]),
            Ut(tt.$slots, "toolicons-extra")
          ])
        ]),
        Z.value ? (Q(), K("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: ft,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : qt("", !0),
        ot[11] || (ot[11] = gf('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ], 512);
    };
  }
}, qh = { class: "row mt-3" }, Dh = { class: "col" }, $h = {
  key: 0,
  class: "col-auto d-flex ms-auto align-items-top"
}, Fh = ["href"], ad = {
  __name: "TitleRow",
  props: {
    title: { type: String, required: !0 },
    post_title: { type: String, default: "" },
    helpUrl: { type: String, default: "" }
  },
  setup(w) {
    return (c, E) => {
      const I = ii("tooltip");
      return Q(), K("div", qh, [
        X("div", Dh, [
          X("h1", null, [
            ge(Xt($(gt)(w.title)) + " " + Xt(w.post_title ? ": " + $(gt)(w.post_title) : "") + " ", 1),
            X("small", null, [
              Ut(c.$slots, "filter"),
              E[0] || (E[0] = ge("   ", -1)),
              E[1] || (E[1] = X("span", { id: "curerror" }, null, -1))
            ])
          ])
        ]),
        w.helpUrl ? (Q(), K("div", $h, [
          X("h1", null, [
            At((Q(), K("a", {
              class: "ms-1",
              href: `/static/doc/${w.helpUrl}`,
              target: "_blank",
              "data-bs-placement": "top",
              "data-bs-offset": "0,7"
            }, [...E[2] || (E[2] = [
              X("span", { class: "fa fa-question" }, null, -1)
            ])], 8, Fh)), [
              [I, $(gt)($(it)("Help"))]
            ])
          ])
        ])) : qt("", !0)
      ]);
    };
  }
}, Ih = {
  key: 0,
  class: "alert alert-warning m-2",
  role: "alert"
}, sd = {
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
    const I = w, G = E, { el: et, renderer: ft, error: J, mount: W, update: j, remount: Z } = Cf({
      factory: (nt) => I.factory(nt),
      rendererOptions: () => I.rendererOptions,
      data: () => I.data,
      mountArgs: () => I.mountArgs,
      autoResize: I.autoResize,
      onMount: (nt) => {
        G("mounted", nt), G("ready", nt);
      },
      onUpdate: (nt) => G("updated", nt)
    });
    return Kn(J, (nt) => {
      nt && G("error", nt);
    }), c({ el: et, renderer: ft, mount: W, update: j, remount: Z }), (nt, pt) => (Q(), K("div", {
      ref_key: "el",
      ref: et,
      class: "d3-chart",
      style: ss(w.style)
    }, [
      Ut(nt.$slots, "default"),
      $(J) ? (Q(), K("div", Ih, Xt($(it)("Chart could not be rendered.")), 1)) : qt("", !0)
    ], 4));
  }
}, Oh = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, Uh = ["href"], ps = {
  __name: "NotFound",
  setup(w) {
    const c = Ln(), E = zt(() => c.base);
    return (I, G) => (Q(), K("div", Oh, [
      ge(Xt($(it)("Page not found:")) + " " + Xt(I.$route.path) + ". ", 1),
      X("a", {
        href: E.value + "/",
        class: "text-decoration-underline ms-2"
      }, Xt($(it)("Back to dashboard")), 9, Uh)
    ]));
  }
}, Bh = {
  key: 0,
  class: "text-center mt-5"
}, jh = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, ld = {
  __name: "GridReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(w) {
    const { meta: c, loading: E, error: I, isNotFound: G, reload: et, origin: ft, search: J } = hs(["grid", "pegging"]);
    return (W, j) => (Q(), K("div", null, [
      $(E) ? (Q(), K("div", Bh, [...j[1] || (j[1] = [
        X("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : $(G) ? (Q(), ni(ps, { key: 1 })) : $(I) ? (Q(), K("div", jh, [
        ge(Xt($(it)("Failed to load this report.")) + " ", 1),
        X("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: j[0] || (j[0] = So((...Z) => $(et) && $(et)(...Z), ["prevent"]))
        }, Xt($(it)("Retry")), 1)
      ])) : $(c) ? (Q(), ni(yh, {
        key: 3,
        meta: $(c),
        origin: $(ft),
        search: $(J),
        title: w.title,
        "post-title": w.postTitle,
        "help-url": w.helpUrl
      }, {
        save_undo_buttons: Re((Z) => [
          Ut(W.$slots, "save_undo_buttons", sn(ln(Z)))
        ]),
        toolicons: Re((Z) => [
          Ut(W.$slots, "toolicons", sn(ln(Z)))
        ]),
        "toolicons-extra": Re((Z) => [
          Ut(W.$slots, "toolicons-extra", sn(ln(Z)))
        ]),
        after_table: Re((Z) => [
          Ut(W.$slots, "after_table", sn(ln(Z)))
        ]),
        "empty-message": Re((Z) => [
          Ut(W.$slots, "empty-message", sn(ln(Z)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search", "title", "post-title", "help-url"])) : qt("", !0)
    ]));
  }
}, Hh = {
  key: 0,
  class: "text-center mt-5"
}, Gh = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, cd = {
  __name: "PivotReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(w) {
    const { meta: c, loading: E, error: I, isNotFound: G, reload: et, origin: ft, search: J } = hs(["pivot"]);
    return (W, j) => (Q(), K("div", null, [
      $(E) ? (Q(), K("div", Hh, [...j[1] || (j[1] = [
        X("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : $(G) ? (Q(), ni(ps, { key: 1 })) : $(I) ? (Q(), K("div", Gh, [
        ge(Xt($(it)("Failed to load this report.")) + " ", 1),
        X("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: j[0] || (j[0] = So((...Z) => $(et) && $(et)(...Z), ["prevent"]))
        }, Xt($(it)("Retry")), 1)
      ])) : $(c) ? (Q(), ni(Ph, {
        key: 3,
        meta: $(c),
        origin: $(ft),
        search: $(J),
        title: w.title,
        "post-title": w.postTitle,
        "help-url": w.helpUrl
      }, {
        toolicons: Re((Z) => [
          Ut(W.$slots, "toolicons", sn(ln(Z)))
        ]),
        "toolicons-extra": Re((Z) => [
          Ut(W.$slots, "toolicons-extra", sn(ln(Z)))
        ]),
        _: 3
      }, 8, ["meta", "origin", "search", "title", "post-title", "help-url"])) : qt("", !0)
    ]));
  }
};
export {
  sd as D3Chart,
  ds as DetailHeader,
  Rf as FormatterCreatorKey,
  yh as FreppleGrid,
  Ph as FrepplePivotGrid,
  ld as GridReportView,
  ps as NotFound,
  Tf as PivotRendererKey,
  cd as PivotReportView,
  ts as THEME_BOOTSTRAP_ID,
  es as THEME_FONTS_ID,
  ad as TitleRow,
  Lf as TreeCreatorKey,
  cn as apiFetch,
  Zh as apiGet,
  yf as apiPost,
  rs as applyTheme,
  ud as callWidget,
  gt as capfirst,
  od as clearScopedSvgs,
  Ef as consumeEmbeddedBootstrap,
  Vt as d3,
  zf as fetchReportPreferences,
  vf as getCsrfToken,
  No as getEmbeddedBootstrap,
  fn as graph,
  Co as i18nVersion,
  Qh as interpolate,
  nd as measureSingle,
  rd as measureWidth,
  Nf as normalizePermission,
  Wh as onJsonResponse,
  ri as publishPreferences,
  Kh as reloadCatalog,
  ed as resolveSingleElement,
  id as resolveTargets,
  it as t,
  Cf as useD3Chart,
  Jh as usePermissions,
  td as useProvidedCreator,
  Af as useReportMeta,
  hs as useReportScreen,
  Ln as useSpaStore
};
