import { defineStore as hf } from "pinia";
import { ref as fe, shallowRef as Xr, onMounted as mo, nextTick as Yn, watch as Vn, toValue as Yr, onBeforeUnmount as Jr, toRaw as Vr, computed as zt, resolveDirective as vo, openBlock as K, createElementBlock as et, Fragment as Ne, createElementVNode as J, createTextVNode as Te, toDisplayString as Zt, renderSlot as _o, withDirectives as At, unref as I, createCommentVNode as Pt, renderList as is, normalizeClass as ho, createVNode as os, withCtx as as, withModifiers as yo, normalizeStyle as us, createStaticVNode as df, createBlock as Zr } from "vue";
import { useRoute as pf, useRouter as ss } from "vue-router";
function gf() {
  const M = "csrftoken=", c = decodeURIComponent(document.cookie);
  for (let E of c.split(";"))
    if (E = E.trim(), E.indexOf(M) === 0) return E.substring(M.length);
  return "";
}
const Wr = [];
function Dh(M) {
  return typeof M == "function" && Wr.push(M), () => {
    const c = Wr.indexOf(M);
    c !== -1 && Wr.splice(c, 1);
  };
}
function mf(M, c) {
  if (!(!M || typeof M != "object"))
    for (const E of Wr.slice())
      try {
        E(M, c);
      } catch {
      }
}
async function Be(M, c = {}, E = null) {
  const H = (E && E.prefix || "") + M, rt = (c.method || "GET").toUpperCase(), X = { "X-Requested-With": "XMLHttpRequest", ...c.headers || {} };
  E && E.menuVersion != null && !X["X-Menu-Version"] && (X["X-Menu-Version"] = String(E.menuVersion)), c.body && !X["Content-Type"] && typeof c.body == "string" && (X["Content-Type"] = "application/json"), rt !== "GET" && rt !== "HEAD" && rt !== "OPTIONS" && (X["X-CSRFToken"] = gf());
  const it = await fetch(H, {
    credentials: "same-origin",
    ...c,
    method: rt,
    headers: X
  });
  if (it.status === 401) {
    const tt = it.headers.get("X-Login-URL"), Q = window.location.pathname + window.location.search, st = (gt) => (gt || "").startsWith("/data/login/"), W = tt ? new URL(tt, window.location.origin) : null, ht = W ? W.pathname + W.search : null;
    throw st(window.location.pathname) && (!ht || st(W.pathname)) ? new Error("Session expired") : ht && ht === Q ? new Error("Session expired") : (tt ? window.location.href = tt : window.location.reload(), new Error("Session expired"));
  }
  if (it.redirected && (it.headers.get("content-type") || "").toLowerCase().includes("text/html"))
    throw window.location.reload(), new Error("Session expired");
  if (!it.ok) {
    const tt = await it.text().catch(() => ""), Q = new Error(`Request failed (${it.status})`);
    Q.status = it.status, Q.detail = tt;
    try {
      Q.data = JSON.parse(tt);
    } catch {
    }
    throw Q;
  }
  if ((it.headers.get("content-type") || "").includes("application/json")) {
    const tt = await it.json();
    return mf(tt, E), tt;
  }
  return it.text();
}
function Qu(M, c = null, E = {}) {
  return Be(M, { ...E, method: "GET" }, c);
}
function vf(M, c, E = null, $ = {}) {
  return Be(
    M,
    {
      ...$,
      method: "POST",
      body: typeof c == "string" ? c : JSON.stringify(c)
    },
    E
  );
}
const Ju = "spa-theme-bootstrap", Ku = "spa-theme-fonts";
function ts(M) {
  return `/static/${M.replace(/^\/+/, "")}`;
}
function es(M) {
  if (!M || typeof document > "u") return;
  let c = document.getElementById(Ju);
  c || (c = document.createElement("link"), c.id = Ju, c.rel = "stylesheet", document.head.appendChild(c)), c.href = ts(`css/${M}/bootstrap.min.css`);
  let E = document.getElementById(Ku);
  E || (E = document.createElement("link"), E.id = Ku, E.rel = "stylesheet", document.head.appendChild(E)), E.href = ts(`css/${M}/fonts.css`);
}
const _f = 10;
function yf() {
  const M = window.__SPA__ && window.__SPA__.breadcrumbs || [];
  return Array.isArray(M) ? M : [];
}
const An = hf("spa", {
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
    breadcrumbs: yf(),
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
      this.prefix = M.prefix || "", this.database = M.database || "default", this.user = M.user || {}, this.scenario = M.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...M.ui || {} }, this.menu = M.menu || [], this.menuVersion = M.menu_version || 0, this.webservice = M.webservice || this.webservice, this.horizon = M.horizon || this.horizon, this.unreadMessages = M.unread_messages || 0, this.messages = M.messages || [], this.preferences = M.preferences || this.preferences || {}, this.spaApps = M.spa_apps || M.spaApps || this.spaApps || [], es(this.ui.theme);
    },
    async load() {
      this.loading = !0, this.error = null;
      try {
        const M = await Be("/spa/api/bootstrap/", {}, this);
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
        const c = await Be(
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
        const M = await Be("/inbox/", {}, this);
        M && typeof M.unread == "number" && (this.unreadMessages = M.unread);
      } catch {
      }
    },
    setTheme(M) {
      this.ui = { ...this.ui, theme: M }, es(M);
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
      const E = M.charAt(0).toUpperCase() + M.slice(1), $ = this.breadcrumbs.slice(), H = $.findIndex((rt) => rt.title.toLowerCase() === E.toLowerCase());
      if (H !== -1)
        $.splice(H, 1), $.push({ title: E, url: c });
      else
        for ($.push({ title: E, url: c }); $.length > _f; ) $.shift();
      this.breadcrumbs = $;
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
      await Be(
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
      const c = await vf("/settings/", M, this);
      if (M && typeof M == "object") {
        const E = { ...this.preferences || {} };
        for (const $ of Object.keys(M))
          E[$] = { ...E[$] || {}, ...M[$] || {} };
        this.preferences = E;
      }
      return c;
    }
  }
}), wo = fe(0);
function ot(M) {
  return M ? (wo.value, typeof window < "u" && typeof window.gettext == "function" ? window.gettext(M) : M) : "";
}
function Fh(M, c) {
  return wo.value, typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(M, c) : M;
}
function _t(M) {
  return M ? M.charAt(0).toUpperCase() + M.slice(1) : "";
}
async function qh() {
  typeof window > "u" || typeof document > "u" || (await new Promise((M, c) => {
    const E = document.createElement("script");
    E.src = `/data/jsi18n/?_=${Date.now()}`, E.async = !0, E.onload = () => {
      E.remove(), M();
    }, E.onerror = () => {
      E.remove(), c(new Error("catalog reload failed"));
    }, document.head.appendChild(E);
  }), wo.value += 1);
}
function wf(M) {
  return M && M.__esModule && Object.prototype.hasOwnProperty.call(M, "default") ? M.default : M;
}
var fo = { exports: {} }, ns;
function bf() {
  return ns || (ns = 1, (function(M) {
    (function() {
      var c = {
        version: "3.5.17"
      }, E = [].slice, $ = function(t) {
        return E.call(t);
      }, H = this.document;
      function rt(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function X(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (H)
        try {
          $(H.documentElement.childNodes)[0].nodeType;
        } catch {
          $ = function(e) {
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
          var it = this.Element.prototype, ft = it.setAttribute, tt = it.setAttributeNS, Q = this.CSSStyleDeclaration.prototype, st = Q.setProperty;
          it.setAttribute = function(e, n) {
            ft.call(this, e, n + "");
          }, it.setAttributeNS = function(e, n, r) {
            tt.call(this, e, n, r + "");
          }, Q.setProperty = function(e, n, r) {
            st.call(this, e, n + "", r);
          };
        }
      c.ascending = W;
      function W(t, e) {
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
      function gt(t) {
        return !isNaN(t);
      }
      c.sum = function(t, e) {
        var n = 0, r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) gt(i = +t[o]) && (n += i);
        else
          for (; ++o < r; ) gt(i = +e.call(t, t[o], o)) && (n += i);
        return n;
      }, c.mean = function(t, e) {
        var n = 0, r = t.length, i, o = -1, u = r;
        if (arguments.length === 1)
          for (; ++o < r; ) gt(i = ht(t[o])) ? n += i : --u;
        else
          for (; ++o < r; ) gt(i = ht(e.call(t, t[o], o))) ? n += i : --u;
        if (u) return n / u;
      }, c.quantile = function(t, e) {
        var n = (t.length - 1) * e + 1, r = Math.floor(n), i = +t[r - 1], o = n - r;
        return o ? i + o * (t[r] - i) : i;
      }, c.median = function(t, e) {
        var n = [], r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) gt(i = ht(t[o])) && n.push(i);
        else
          for (; ++o < r; ) gt(i = ht(e.call(t, t[o], o))) && n.push(i);
        if (n.length) return c.quantile(n.sort(W), 0.5);
      }, c.variance = function(t, e) {
        var n = t.length, r = 0, i, o, u = 0, a = -1, s = 0;
        if (arguments.length === 1)
          for (; ++a < n; )
            gt(i = ht(t[a])) && (o = i - r, r += o / ++s, u += o * (i - r));
        else
          for (; ++a < n; )
            gt(i = ht(e.call(t, t[a], a))) && (o = i - r, r += o / ++s, u += o * (i - r));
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
      var yt = Ft(W);
      c.bisectLeft = yt.left, c.bisect = c.bisectRight = yt.right, c.bisector = function(t) {
        return Ft(t.length === 1 ? function(e, n) {
          return W(t(e), n);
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
        for (var e = -1, n = c.min(t, bt), r = new Array(n); ++e < n; )
          for (var i = -1, o, u = r[e] = new Array(o); ++i < o; )
            u[i] = t[i][e];
        return r;
      };
      function bt(t) {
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
        var r = [], i = wt(B(n)), o = -1, u;
        if (t *= i, e *= i, n *= i, n < 0) for (; (u = t + n * ++o) > e; ) r.push(u / i);
        else for (; (u = t + n * ++o) < e; ) r.push(u / i);
        return r;
      };
      function wt(t) {
        for (var e = 1; t * e % 1; ) e *= 10;
        return e;
      }
      function Kt(t, e) {
        for (var n in e)
          Object.defineProperty(t.prototype, n, {
            value: e[n],
            enumerable: !1
          });
      }
      c.map = function(t, e) {
        var n = new Lt();
        if (t instanceof Lt)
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
      function Lt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var we = "__proto__", he = "\0";
      Kt(Lt, {
        has: $t,
        get: function(t) {
          return this._[ie(t)];
        },
        set: function(t, e) {
          return this._[ie(t)] = e;
        },
        remove: Ht,
        keys: sn,
        values: function() {
          var t = [];
          for (var e in this._) t.push(this._[e]);
          return t;
        },
        entries: function() {
          var t = [];
          for (var e in this._) t.push({
            key: de(e),
            value: this._[e]
          });
          return t;
        },
        size: ln,
        empty: je,
        forEach: function(t) {
          for (var e in this._) t.call(this, de(e), this._[e]);
        }
      });
      function ie(t) {
        return (t += "") === we || t[0] === he ? he + t : t;
      }
      function de(t) {
        return (t += "")[0] === he ? t.slice(1) : t;
      }
      function $t(t) {
        return ie(t) in this._;
      }
      function Ht(t) {
        return (t = ie(t)) in this._ && delete this._[t];
      }
      function sn() {
        var t = [];
        for (var e in this._) t.push(de(e));
        return t;
      }
      function ln() {
        var t = 0;
        for (var e in this._) ++t;
        return t;
      }
      function je() {
        for (var t in this._) return !1;
        return !0;
      }
      c.nest = function() {
        var t = {}, e = [], n = [], r, i;
        function o(a, s, l) {
          if (l >= e.length) return i ? i.call(t, s) : r ? s.sort(r) : s;
          for (var f = -1, h = s.length, d = e[l++], m, w, p, g = new Lt(), v; ++f < h; )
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
        var e = new Re();
        if (t) for (var n = 0, r = t.length; n < r; ++n) e.add(t[n]);
        return e;
      };
      function Re() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      Kt(Re, {
        has: $t,
        add: function(t) {
          return this._[ie(t += "")] = !0, t;
        },
        remove: Ht,
        values: sn,
        size: ln,
        empty: je,
        forEach: function(t) {
          for (var e in this._) t.call(this, de(e));
        }
      }), c.behavior = {};
      function Y(t) {
        return t;
      }
      c.rebind = function(t, e) {
        for (var n = 1, r = arguments.length, i; ++n < r; ) t[i = arguments[n]] = at(t, e, e[i]);
        return t;
      };
      function at(t, e, n) {
        return function() {
          var r = n.apply(e, arguments);
          return r === e ? t : r;
        };
      }
      function xt(t, e) {
        if (e in t) return e;
        e = e.charAt(0).toUpperCase() + e.slice(1);
        for (var n = 0, r = kt.length; n < r; ++n) {
          var i = kt[n] + e;
          if (i in t) return i;
        }
      }
      var kt = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function Z() {
      }
      c.dispatch = function() {
        for (var t = new St(), e = -1, n = arguments.length; ++e < n; ) t[arguments[e]] = pe(t);
        return t;
      };
      function St() {
      }
      St.prototype.on = function(t, e) {
        var n = t.indexOf("."), r = "";
        if (n >= 0 && (r = t.slice(n + 1), t = t.slice(0, n)), t) return arguments.length < 2 ? this[t].on(r) : this[t].on(r, e);
        if (arguments.length === 2) {
          if (e == null) for (t in this)
            this.hasOwnProperty(t) && this[t].on(r, null);
          return this;
        }
      };
      function pe(t) {
        var e = [], n = new Lt();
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
      function te() {
        c.event.preventDefault();
      }
      function Ue() {
        for (var t = c.event, e; e = t.sourceEvent; ) t = e;
        return t;
      }
      function Nn(t) {
        for (var e = new St(), n = 0, r = arguments.length; ++n < r; ) e[arguments[n]] = pe(e);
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
        return t.replace(Kr, "\\$&");
      };
      var Kr = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, cn = {}.__proto__ ? function(t, e) {
        t.__proto__ = e;
      } : function(t, e) {
        for (var n in e) t[n] = e[n];
      };
      function ge(t) {
        return cn(t, F), t;
      }
      var fn = function(t, e) {
        return e.querySelector(t);
      }, hn = function(t, e) {
        return e.querySelectorAll(t);
      }, dn = function(t, e) {
        var n = t.matches || t[xt(t, "matchesSelector")];
        return dn = function(r, i) {
          return n.call(r, i);
        }, dn(t, e);
      };
      typeof Sizzle == "function" && (fn = function(t, e) {
        return Sizzle(t, e)[0] || null;
      }, hn = Sizzle, dn = Sizzle.matchesSelector), c.selection = function() {
        return c.select(H.documentElement);
      };
      var F = c.selection.prototype = [];
      F.select = function(t) {
        var e = [], n, r, i, o;
        t = U(t);
        for (var u = -1, a = this.length; ++u < a; ) {
          e.push(n = []), n.parentNode = (i = this[u]).parentNode;
          for (var s = -1, l = i.length; ++s < l; )
            (o = i[s]) ? (n.push(r = t.call(o, o.__data__, s, u)), r && "__data__" in o && (r.__data__ = o.__data__)) : n.push(null);
        }
        return ge(e);
      };
      function U(t) {
        return typeof t == "function" ? t : function() {
          return fn(t, this);
        };
      }
      F.selectAll = function(t) {
        var e = [], n, r;
        t = pt(t);
        for (var i = -1, o = this.length; ++i < o; )
          for (var u = this[i], a = -1, s = u.length; ++a < s; )
            (r = u[a]) && (e.push(n = $(t.call(r, r.__data__, a, i))), n.parentNode = r);
        return ge(e);
      };
      function pt(t) {
        return typeof t == "function" ? t : function() {
          return hn(t, this);
        };
      }
      var vt = "http://www.w3.org/1999/xhtml", be = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: vt,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      c.ns = {
        prefix: be,
        qualify: function(t) {
          var e = t.indexOf(":"), n = t;
          return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), be.hasOwnProperty(n) ? {
            space: be[n],
            local: t
          } : t;
        }
      }, F.attr = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node();
            return t = c.ns.qualify(t), t.local ? n.getAttributeNS(t.space, t.local) : n.getAttribute(t);
          }
          for (e in t) this.each(dt(e, t[e]));
          return this;
        }
        return this.each(dt(t, e));
      };
      function dt(t, e) {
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
      function mt(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      F.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node(), r = (t = Ge(t)).length, i = -1;
            if (e = n.classList) {
              for (; ++i < r; ) if (!e.contains(t[i])) return !1;
            } else
              for (e = n.getAttribute("class"); ++i < r; ) if (!He(t[i]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(Ye(e, t[e]));
          return this;
        }
        return this.each(Ye(t, e));
      };
      function He(t) {
        return new RegExp("(?:^|\\s+)" + c.requote(t) + "(?:\\s+|$)", "g");
      }
      function Ge(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function Ye(t, e) {
        t = Ge(t).map(Me);
        var n = t.length;
        function r() {
          for (var o = -1; ++o < n; ) t[o](this, e);
        }
        function i() {
          for (var o = -1, u = e.apply(this, arguments); ++o < n; ) t[o](this, u);
        }
        return typeof e == "function" ? i : r;
      }
      function Me(t) {
        var e = He(t);
        return function(n, r) {
          if (i = n.classList) return r ? i.add(t) : i.remove(t);
          var i = n.getAttribute("class") || "";
          r ? (e.lastIndex = 0, e.test(i) || n.setAttribute("class", mt(i + " " + t))) : n.setAttribute("class", mt(i.replace(e, " ")));
        };
      }
      F.style = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = "");
            for (n in t) this.each(Co(n, t[n], e));
            return this;
          }
          if (r < 2) {
            var i = this.node();
            return X(i).getComputedStyle(i, null).getPropertyValue(t);
          }
          n = "";
        }
        return this.each(Co(t, e, n));
      };
      function Co(t, e, n) {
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
      F.property = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (e in t) this.each(Eo(e, t[e]));
          return this;
        }
        return this.each(Eo(t, e));
      };
      function Eo(t, e) {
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
      F.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.textContent = e ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, F.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.innerHTML = e ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, F.append = function(t) {
        return t = Ao(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function Ao(t) {
        function e() {
          var r = this.ownerDocument, i = this.namespaceURI;
          return i === vt && r.documentElement.namespaceURI === vt ? r.createElement(t) : r.createElementNS(i, t);
        }
        function n() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = c.ns.qualify(t)).local ? n : e;
      }
      F.insert = function(t, e) {
        return t = Ao(t), e = U(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, F.remove = function() {
        return this.each(ps);
      };
      function ps() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      F.data = function(t, e) {
        var n = -1, r = this.length, i, o;
        if (!arguments.length) {
          for (t = new Array(r = (i = this[0]).length); ++n < r; )
            (o = i[n]) && (t[n] = o.__data__);
          return t;
        }
        function u(f, h) {
          var d, m = f.length, w = h.length, p = Math.min(m, w), g = new Array(w), v = new Array(w), b = new Array(m), _, y;
          if (e) {
            var C = new Lt(), S = new Array(m), k;
            for (d = -1; ++d < m; )
              (_ = f[d]) && (C.has(k = e.call(_, _.__data__, d)) ? b[d] = _ : C.set(k, _), S[d] = k);
            for (d = -1; ++d < w; )
              (_ = C.get(k = e.call(h, y = h[d], d))) ? _ !== !0 && (g[d] = _, _.__data__ = y) : v[d] = ti(y), C.set(k, !0);
            for (d = -1; ++d < m; )
              d in S && C.get(S[d]) !== !0 && (b[d] = f[d]);
          } else {
            for (d = -1; ++d < p; )
              _ = f[d], y = h[d], _ ? (_.__data__ = y, g[d] = _) : v[d] = ti(y);
            for (; d < w; ++d)
              v[d] = ti(h[d]);
            for (; d < m; ++d)
              b[d] = f[d];
          }
          v.update = g, v.parentNode = g.parentNode = b.parentNode = f.parentNode, a.push(v), s.push(g), l.push(b);
        }
        var a = zo([]), s = ge([]), l = ge([]);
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
      function ti(t) {
        return {
          __data__: t
        };
      }
      F.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, F.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = No(t));
        for (var o = 0, u = this.length; o < u; o++) {
          e.push(n = []), n.parentNode = (r = this[o]).parentNode;
          for (var a = 0, s = r.length; a < s; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return ge(e);
      };
      function No(t) {
        return function() {
          return dn(this, t);
        };
      }
      F.order = function() {
        for (var t = -1, e = this.length; ++t < e; )
          for (var n = this[t], r = n.length - 1, i = n[r], o; --r >= 0; )
            (o = n[r]) && (i && i !== o.nextSibling && i.parentNode.insertBefore(o, i), i = o);
        return this;
      }, F.sort = function(t) {
        t = gs.apply(this, arguments);
        for (var e = -1, n = this.length; ++e < n; ) this[e].sort(t);
        return this.order();
      };
      function gs(t) {
        return arguments.length || (t = W), function(e, n) {
          return e && n ? t(e.__data__, n.__data__) : !e - !n;
        };
      }
      F.each = function(t) {
        return xe(this, function(e, n, r) {
          t.call(e, e.__data__, n, r);
        });
      };
      function xe(t, e) {
        for (var n = 0, r = t.length; n < r; n++)
          for (var i = t[n], o = 0, u = i.length, a; o < u; o++)
            (a = i[o]) && e(a, o, n);
        return t;
      }
      F.call = function(t) {
        var e = $(arguments);
        return t.apply(e[0] = this, e), this;
      }, F.empty = function() {
        return !this.node();
      }, F.node = function() {
        for (var t = 0, e = this.length; t < e; t++)
          for (var n = this[t], r = 0, i = n.length; r < i; r++) {
            var o = n[r];
            if (o) return o;
          }
        return null;
      }, F.size = function() {
        var t = 0;
        return xe(this, function() {
          ++t;
        }), t;
      };
      function zo(t) {
        return cn(t, ke), t;
      }
      var ke = [];
      c.selection.enter = zo, c.selection.enter.prototype = ke, ke.append = F.append, ke.empty = F.empty, ke.node = F.node, ke.call = F.call, ke.size = F.size, ke.select = function(t) {
        for (var e = [], n, r, i, o, u, a = -1, s = this.length; ++a < s; ) {
          i = (o = this[a]).update, e.push(n = []), n.parentNode = o.parentNode;
          for (var l = -1, f = o.length; ++l < f; )
            (u = o[l]) ? (n.push(i[l] = r = t.call(o.parentNode, u.__data__, l, a)), r.__data__ = u.__data__) : n.push(null);
        }
        return ge(e);
      }, ke.insert = function(t, e) {
        return arguments.length < 2 && (e = ms(this)), F.insert.call(this, t, e);
      };
      function ms(t) {
        var e, n;
        return function(r, i, o) {
          var u = t[o].update, a = u.length, s;
          for (o != n && (n = o, e = 0), i >= e && (e = i + 1); !(s = u[e]) && ++e < a; ) ;
          return s;
        };
      }
      c.select = function(t) {
        var e;
        return typeof t == "string" ? (e = [fn(t, H)], e.parentNode = H.documentElement) : (e = [t], e.parentNode = rt(t)), ge([e]);
      }, c.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = $(hn(t, H)), e.parentNode = H.documentElement) : (e = $(t), e.parentNode = null), ge([e]);
      }, F.on = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = !1);
            for (n in t) this.each(To(n, t[n], e));
            return this;
          }
          if (r < 2) return (r = this.node()["__on" + t]) && r._;
          n = !1;
        }
        return this.each(To(t, e, n));
      };
      function To(t, e, n) {
        var r = "__on" + t, i = t.indexOf("."), o = Ro;
        i > 0 && (t = t.slice(0, i));
        var u = ei.get(t);
        u && (t = u, o = vs);
        function a() {
          var f = this[r];
          f && (this.removeEventListener(t, f, f.$), delete this[r]);
        }
        function s() {
          var f = o(e, $(arguments));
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
        return i ? e ? s : a : e ? Z : l;
      }
      var ei = c.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      H && ei.forEach(function(t) {
        "on" + t in H && ei.remove(t);
      });
      function Ro(t, e) {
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
      function vs(t, e) {
        var n = Ro(t, e);
        return function(r) {
          var i = this, o = r.relatedTarget;
          (!o || o !== i && !(o.compareDocumentPosition(i) & 8)) && n.call(i, r);
        };
      }
      var Ve, _s = 0;
      function Xn(t) {
        var e = ".dragsuppress-" + ++_s, n = "click" + e, r = c.select(X(t)).on("touchmove" + e, te).on("dragstart" + e, te).on("selectstart" + e, te);
        if (Ve == null && (Ve = "onselectstart" in t ? !1 : xt(t.style, "userSelect")), Ve) {
          var i = rt(t).style, o = i[Ve];
          i[Ve] = "none";
        }
        return function(u) {
          if (r.on(e, null), Ve && (i[Ve] = o), u) {
            var a = function() {
              r.on(n, null);
            };
            r.on(n, function() {
              te(), a();
            }, !0), setTimeout(a, 0);
          }
        };
      }
      c.mouse = function(t) {
        return ri(t, Ue());
      };
      var ni = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function ri(t, e) {
        e.changedTouches && (e = e.changedTouches[0]);
        var n = t.ownerSVGElement || t;
        if (n.createSVGPoint) {
          var r = n.createSVGPoint();
          if (ni < 0) {
            var i = X(t);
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
              ni = !(o.f || o.e), n.remove();
            }
          }
          return ni ? (r.x = e.pageX, r.y = e.pageY) : (r.x = e.clientX, r.y = e.clientY), r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
        }
        var u = t.getBoundingClientRect();
        return [e.clientX - u.left - t.clientLeft, e.clientY - u.top - t.clientTop];
      }
      c.touch = function(t, e, n) {
        if (arguments.length < 3 && (n = e, e = Ue().changedTouches), e) {
          for (var r = 0, i = e.length, o; r < i; ++r)
            if ((o = e[r]).identifier === n)
              return ri(t, o);
        }
      }, c.behavior.drag = function() {
        var t = Nn(i, "drag", "dragstart", "dragend"), e = null, n = o(Z, c.mouse, X, "mousemove", "mouseup"), r = o(ys, c.touch, Y, "touchmove", "touchend");
        function i() {
          this.on("mousedown.drag", n).on("touchstart.drag", r);
        }
        function o(u, a, s, l, f) {
          return function() {
            var h = this, d = c.event.target.correspondingElement || c.event.target, m = h.parentNode, w = t.of(h, arguments), p = 0, g = u(), v = ".drag" + (g == null ? "" : "-" + g), b, _ = c.select(s(d)).on(l + v, S).on(f + v, k), y = Xn(d), C = a(m, g);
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
      function ys() {
        return c.event.changedTouches[0].identifier;
      }
      c.touches = function(t, e) {
        return arguments.length < 2 && (e = Ue().touches), e ? $(e).map(function(n) {
          var r = ri(t, n);
          return r.identifier = n.identifier, r;
        }) : [];
      };
      var j = 1e-6, Wn = j * j, lt = Math.PI, Qt = 2 * lt, ws = Qt - j, Tt = lt / 2, ut = lt / 180, Nt = 180 / lt;
      function Lo(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function ii(t, e, n) {
        return (e[0] - t[0]) * (n[1] - t[1]) - (e[1] - t[1]) * (n[0] - t[0]);
      }
      function Po(t) {
        return t > 1 ? 0 : t < -1 ? lt : Math.acos(t);
      }
      function Le(t) {
        return t > 1 ? Tt : t < -1 ? -Tt : Math.asin(t);
      }
      function bs(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function Do(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function Ms(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function Fo(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var zn = Math.SQRT2, oi = 2, qo = 4;
      c.interpolateZoom = function(t, e) {
        var n = t[0], r = t[1], i = t[2], o = e[0], u = e[1], a = e[2], s = o - n, l = u - r, f = s * s + l * l, h, d;
        if (f < Wn)
          d = Math.log(a / i) / zn, h = function(b) {
            return [n + b * s, r + b * l, i * Math.exp(zn * b * d)];
          };
        else {
          var m = Math.sqrt(f), w = (a * a - i * i + qo * f) / (2 * i * oi * m), p = (a * a - i * i - qo * f) / (2 * a * oi * m), g = Math.log(Math.sqrt(w * w + 1) - w), v = Math.log(Math.sqrt(p * p + 1) - p);
          d = (v - g) / zn, h = function(b) {
            var _ = b * d, y = Do(g), C = i / (oi * m) * (y * Ms(zn * _ + g) - bs(g));
            return [n + C * s, r + C * l, i * y / Do(zn * _ + g)];
          };
        }
        return h.duration = d * 1e3, h;
      }, c.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, r, i = [960, 500], o = Io, u = 250, a = 0, s = "mousedown.zoom", l = "mousemove.zoom", f = "mouseup.zoom", h, d = "touchstart.zoom", m, w = Nn(_, "zoomstart", "zoom", "zoomend"), p, g, v, b;
        ai || (ai = "onwheel" in H ? (Zn = function() {
          return -c.event.deltaY * (c.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in H ? (Zn = function() {
          return c.event.wheelDelta;
        }, "mousewheel") : (Zn = function() {
          return -c.event.detail;
        }, "MozMousePixelScroll"));
        function _(N) {
          N.on(s, q).on(ai + ".zoom", T).on("dblclick.zoom", P).on(d, A);
        }
        _.event = function(N) {
          N.each(function() {
            var L = w.of(this, arguments), G = t;
            rn ? c.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, R(L);
            }).tween("zoom:zoom", function() {
              var nt = i[0], ct = i[1], Mt = n ? n[0] : nt / 2, Et = n ? n[1] : ct / 2, jt = c.interpolateZoom([(Mt - t.x) / t.k, (Et - t.y) / t.k, nt / t.k], [(Mt - G.x) / G.k, (Et - G.y) / G.k, nt / G.k]);
              return function(Yt) {
                var Ut = jt(Yt), Xt = nt / Ut[2];
                this.__chart__ = t = {
                  x: Mt - Ut[0] * Xt,
                  y: Et - Ut[1] * Xt,
                  k: Xt
                }, O(L);
              };
            }).each("interrupt.zoom", function() {
              D(L);
            }).each("end.zoom", function() {
              D(L);
            }) : (this.__chart__ = t, R(L), O(L), D(L));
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
          return arguments.length ? (o = N == null ? Io : [+N[0], +N[1]], _) : o;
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
        function x(N, L, G, nt) {
          N.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, S(Math.pow(2, nt)), k(n = L, G), N = c.select(N), u > 0 && (N = N.transition().duration(u)), N.call(_.event);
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
        function O(N) {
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
          var N = this, L = w.of(N, arguments), G = 0, nt = c.select(X(N)).on(l, Et).on(f, jt), ct = y(c.mouse(N)), Mt = Xn(N);
          Br.call(N), R(L);
          function Et() {
            G = 1, k(c.mouse(N), ct), O(L);
          }
          function jt() {
            nt.on(l, null).on(f, null), Mt(G), D(L);
          }
        }
        function A() {
          var N = this, L = w.of(N, arguments), G = {}, nt = 0, ct, Mt = ".zoom-" + c.event.changedTouches[0].identifier, Et = "touchmove" + Mt, jt = "touchend" + Mt, Yt = [], Ut = c.select(N), Xt = Xn(N);
          Wt(), R(L), Ut.on(s, null).on(d, Wt);
          function Bt() {
            var ce = c.touches(N);
            return ct = t.k, ce.forEach(function(qt) {
              qt.identifier in G && (G[qt.identifier] = y(qt));
            }), ce;
          }
          function Wt() {
            var ce = c.event.target;
            c.select(ce).on(Et, an).on(jt, ff), Yt.push(ce);
            for (var qt = c.event.changedTouches, ne = 0, ye = qt.length; ne < ye; ++ne)
              G[qt[ne].identifier] = null;
            var re = Bt(), En = Date.now();
            if (re.length === 1) {
              if (En - m < 500) {
                var un = re[0];
                x(N, un, G[un.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), te();
              }
              m = En;
            } else if (re.length > 1) {
              var un = re[0], Oe = re[1], Gr = un[0] - Oe[0], Zu = un[1] - Oe[1];
              nt = Gr * Gr + Zu * Zu;
            }
          }
          function an() {
            var ce = c.touches(N), qt, ne, ye, re;
            Br.call(N);
            for (var En = 0, un = ce.length; En < un; ++En, re = null)
              if (ye = ce[En], re = G[ye.identifier]) {
                if (ne) break;
                qt = ye, ne = re;
              }
            if (re) {
              var Oe = (Oe = ye[0] - qt[0]) * Oe + (Oe = ye[1] - qt[1]) * Oe, Gr = nt && Math.sqrt(Oe / nt);
              qt = [(qt[0] + ye[0]) / 2, (qt[1] + ye[1]) / 2], ne = [(ne[0] + re[0]) / 2, (ne[1] + re[1]) / 2], S(Gr * ct);
            }
            m = null, k(qt, ne), O(L);
          }
          function ff() {
            if (c.event.touches.length) {
              for (var ce = c.event.changedTouches, qt = 0, ne = ce.length; qt < ne; ++qt)
                delete G[ce[qt].identifier];
              for (var ye in G)
                return void Bt();
            }
            c.selectAll(Yt).on(Mt, null), Ut.on(s, q).on(d, A), Xt(), D(L);
          }
        }
        function T() {
          var N = w.of(this, arguments);
          h ? clearTimeout(h) : (Br.call(this), e = y(n = r || c.mouse(this)), R(N)), h = setTimeout(function() {
            h = null, D(N);
          }, 50), te(), S(Math.pow(2, Zn() * 2e-3) * t.k), k(n, e), O(N);
        }
        function P() {
          var N = c.mouse(this), L = Math.log(t.k) / Math.LN2;
          x(this, N, y(N), c.event.shiftKey ? Math.ceil(L) - 1 : Math.floor(L) + 1);
        }
        return c.rebind(_, w, "on");
      };
      var Io = [0, 1 / 0], Zn, ai;
      c.color = Xe;
      function Xe() {
      }
      Xe.prototype.toString = function() {
        return this.rgb() + "";
      }, c.hsl = me;
      function me(t, e, n) {
        return this instanceof me ? (this.h = +t, this.s = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof me ? new me(t.h, t.s, t.l) : Go("" + t, Yo, me) : new me(t, e, n);
      }
      var ui = me.prototype = new Xe();
      ui.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new me(this.h, this.s, this.l / t);
      }, ui.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new me(this.h, this.s, t * this.l);
      }, ui.rgb = function() {
        return si(this.h, this.s, this.l);
      };
      function si(t, e, n) {
        var r, i;
        t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, e = isNaN(e) || e < 0 ? 0 : e > 1 ? 1 : e, n = n < 0 ? 0 : n > 1 ? 1 : n, i = n <= 0.5 ? n * (1 + e) : n + e - n * e, r = 2 * n - i;
        function o(a) {
          return a > 360 ? a -= 360 : a < 0 && (a += 360), a < 60 ? r + (i - r) * a / 60 : a < 180 ? i : a < 240 ? r + (i - r) * (240 - a) / 60 : r;
        }
        function u(a) {
          return Math.round(o(a) * 255);
        }
        return new Vt(u(t + 120), u(t), u(t - 120));
      }
      c.hcl = oe;
      function oe(t, e, n) {
        return this instanceof oe ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof oe ? new oe(t.h, t.c, t.l) : t instanceof ae ? Uo(t.l, t.a, t.b) : Uo((t = Vo((t = c.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new oe(t, e, n);
      }
      var li = oe.prototype = new Xe();
      li.brighter = function(t) {
        return new oe(this.h, this.c, Math.min(100, this.l + Qn * (arguments.length ? t : 1)));
      }, li.darker = function(t) {
        return new oe(this.h, this.c, Math.max(0, this.l - Qn * (arguments.length ? t : 1)));
      }, li.rgb = function() {
        return ci(this.h, this.c, this.l).rgb();
      };
      function ci(t, e, n) {
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new ae(n, Math.cos(t *= ut) * e, Math.sin(t) * e);
      }
      c.lab = ae;
      function ae(t, e, n) {
        return this instanceof ae ? (this.l = +t, this.a = +e, void (this.b = +n)) : arguments.length < 2 ? t instanceof ae ? new ae(t.l, t.a, t.b) : t instanceof oe ? ci(t.h, t.c, t.l) : Vo((t = Vt(t)).r, t.g, t.b) : new ae(t, e, n);
      }
      var Qn = 18, $o = 0.95047, Oo = 1, Bo = 1.08883, fi = ae.prototype = new Xe();
      fi.brighter = function(t) {
        return new ae(Math.min(100, this.l + Qn * (arguments.length ? t : 1)), this.a, this.b);
      }, fi.darker = function(t) {
        return new ae(Math.max(0, this.l - Qn * (arguments.length ? t : 1)), this.a, this.b);
      }, fi.rgb = function() {
        return jo(this.l, this.a, this.b);
      };
      function jo(t, e, n) {
        var r = (t + 16) / 116, i = r + e / 500, o = r - n / 200;
        return i = hi(i) * $o, r = hi(r) * Oo, o = hi(o) * Bo, new Vt(pi(3.2404542 * i - 1.5371385 * r - 0.4985314 * o), pi(-0.969266 * i + 1.8760108 * r + 0.041556 * o), pi(0.0556434 * i - 0.2040259 * r + 1.0572252 * o));
      }
      function Uo(t, e, n) {
        return t > 0 ? new oe(Math.atan2(n, e) * Nt, Math.sqrt(e * e + n * n), t) : new oe(NaN, NaN, t);
      }
      function hi(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function di(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function pi(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      c.rgb = Vt;
      function Vt(t, e, n) {
        return this instanceof Vt ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~n)) : arguments.length < 2 ? t instanceof Vt ? new Vt(t.r, t.g, t.b) : Go("" + t, Vt, si) : new Vt(t, e, n);
      }
      function Ho(t) {
        return new Vt(t >> 16, t >> 8 & 255, t & 255);
      }
      function Jn(t) {
        return Ho(t) + "";
      }
      var Kn = Vt.prototype = new Xe();
      Kn.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, n = this.g, r = this.b, i = 30;
        return !e && !n && !r ? new Vt(i, i, i) : (e && e < i && (e = i), n && n < i && (n = i), r && r < i && (r = i), new Vt(Math.min(255, e / t), Math.min(255, n / t), Math.min(255, r / t)));
      }, Kn.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Vt(t * this.r, t * this.g, t * this.b);
      }, Kn.hsl = function() {
        return Yo(this.r, this.g, this.b);
      }, Kn.toString = function() {
        return "#" + pn(this.r) + pn(this.g) + pn(this.b);
      };
      function pn(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function Go(t, e, n) {
        var r = 0, i = 0, o = 0, u, a, s;
        if (u = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), u)
          switch (a = u[2].split(","), u[1]) {
            case "hsl":
              return n(parseFloat(a[0]), parseFloat(a[1]) / 100, parseFloat(a[2]) / 100);
            case "rgb":
              return e(mi(a[0]), mi(a[1]), mi(a[2]));
          }
        return (s = tr.get(t)) ? e(s.r, s.g, s.b) : (t != null && t.charAt(0) === "#" && !isNaN(s = parseInt(t.slice(1), 16)) && (t.length === 4 ? (r = (s & 3840) >> 4, r = r >> 4 | r, i = s & 240, i = i >> 4 | i, o = s & 15, o = o << 4 | o) : t.length === 7 && (r = (s & 16711680) >> 16, i = (s & 65280) >> 8, o = s & 255)), e(r, i, o));
      }
      function Yo(t, e, n) {
        var r = Math.min(t /= 255, e /= 255, n /= 255), i = Math.max(t, e, n), o = i - r, u, a, s = (i + r) / 2;
        return o ? (a = s < 0.5 ? o / (i + r) : o / (2 - i - r), t == i ? u = (e - n) / o + (e < n ? 6 : 0) : e == i ? u = (n - t) / o + 2 : u = (t - e) / o + 4, u *= 60) : (u = NaN, a = s > 0 && s < 1 ? 0 : u), new me(u, a, s);
      }
      function Vo(t, e, n) {
        t = gi(t), e = gi(e), n = gi(n);
        var r = di((0.4124564 * t + 0.3575761 * e + 0.1804375 * n) / $o), i = di((0.2126729 * t + 0.7151522 * e + 0.072175 * n) / Oo), o = di((0.0193339 * t + 0.119192 * e + 0.9503041 * n) / Bo);
        return ae(116 * i - 16, 500 * (r - i), 200 * (i - o));
      }
      function gi(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function mi(t) {
        var e = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(e * 2.55) : e;
      }
      var tr = c.map({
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
      tr.forEach(function(t, e) {
        tr.set(t, Ho(e));
      });
      function Ct(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      c.functor = Ct, c.xhr = vi(Y);
      function vi(t) {
        return function(e, n, r) {
          return arguments.length === 2 && typeof n == "function" && (r = n, n = null), er(e, n, t, r);
        };
      }
      function er(t, e, n, r) {
        var i = {}, o = c.dispatch("beforesend", "progress", "load", "error"), u = {}, a = new XMLHttpRequest(), s = null;
        this.XDomainRequest && !("withCredentials" in a) && /^(http(s)?:)?\/\//.test(t) && (a = new XDomainRequest()), "onload" in a ? a.onload = a.onerror = l : a.onreadystatechange = function() {
          a.readyState > 3 && l();
        };
        function l() {
          var f = a.status, h;
          if (!f && ks(a) || f >= 200 && f < 300 || f === 304) {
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
            return i.send.apply(i, [f].concat($(arguments)));
          };
        }), i.send = function(f, h, d) {
          if (arguments.length === 2 && typeof h == "function" && (d = h, h = null), a.open(f, t, !0), e != null && !("accept" in u) && (u.accept = e + ",*/*"), a.setRequestHeader) for (var m in u) a.setRequestHeader(m, u[m]);
          return e != null && a.overrideMimeType && a.overrideMimeType(e), s != null && (a.responseType = s), d != null && i.on("error", d).on("load", function(w) {
            d(null, w);
          }), o.beforesend.call(i, a), a.send(h ?? null), i;
        }, i.abort = function() {
          return a.abort(), i;
        }, c.rebind(i, o, "on"), r == null ? i : i.get(xs(r));
      }
      function xs(t) {
        return t.length === 1 ? function(e, n) {
          t(e == null ? n : null);
        } : t;
      }
      function ks(t) {
        var e = t.responseType;
        return e && e !== "text" ? t.response : t.responseText;
      }
      c.dsv = function(t, e) {
        var n = new RegExp('["' + t + `
]`), r = t.charCodeAt(0);
        function i(l, f, h) {
          arguments.length < 3 && (h = f, f = null);
          var d = er(l, e, f == null ? o : u(f), h);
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
      var nr, rr, ir, or, Xo = this[xt(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      c.timer = function() {
        ar.apply(this, arguments);
      };
      function ar(t, e, n) {
        var r = arguments.length;
        r < 2 && (e = 0), r < 3 && (n = Date.now());
        var i = n + e, o = {
          c: t,
          t: i,
          n: null
        };
        return rr ? rr.n = o : nr = o, rr = o, ir || (or = clearTimeout(or), ir = 1, Xo(_i)), o;
      }
      function _i() {
        var t = Wo(), e = Zo() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(or), or = setTimeout(_i, e)), ir = 0) : (ir = 1, Xo(_i));
      }
      c.timer.flush = function() {
        Wo(), Zo();
      };
      function Wo() {
        for (var t = Date.now(), e = nr; e; )
          t >= e.t && e.c(t - e.t) && (e.c = null), e = e.n;
        return t;
      }
      function Zo() {
        for (var t, e = nr, n = 1 / 0; e; )
          e.c ? (e.t < n && (n = e.t), e = (t = e).n) : e = t ? t.n = e.n : nr = e.n;
        return rr = t, n;
      }
      function yi(t, e) {
        return e - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      c.round = function(t, e) {
        return e ? Math.round(t * (e = Math.pow(10, e))) / e : Math.round(t);
      };
      var Ss = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Cs);
      c.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = c.round(t, yi(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), Ss[8 + n / 3];
      };
      function Cs(t, e) {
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
      function Es(t) {
        var e = t.decimal, n = t.thousands, r = t.grouping, i = t.currency, o = r && n ? function(u, a) {
          for (var s = u.length, l = [], f = 0, h = r[0], d = 0; s > 0 && h > 0 && (d + h + 1 > a && (h = Math.max(1, a - d)), l.push(u.substring(s -= h, s + h)), !((d += h + 1) > a)); )
            h = r[f = (f + 1) % r.length];
          return l.reverse().join(n);
        } : Y;
        return function(u) {
          var a = Qo.exec(u), s = a[1] || " ", l = a[2] || ">", f = a[3] || "-", h = a[4] || "", d = a[5], m = +a[6], w = a[7], p = a[8], g = a[9], v = 1, b = "", _ = "", y = !1, C = !0;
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
          h === "$" && (b = i[0], _ = i[1]), g == "r" && !p && (g = "g"), p != null && (g == "g" ? p = Math.max(1, Math.min(21, p)) : (g == "e" || g == "f") && (p = Math.max(0, Math.min(20, p)))), g = As.get(g) || Ns;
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
            var O = k.lastIndexOf("."), D, q;
            if (O < 0) {
              var A = C ? k.lastIndexOf("e") : -1;
              A < 0 ? (D = k, q = "") : (D = k.substring(0, A), q = k.substring(A));
            } else
              D = k.substring(0, O), q = e + k.substring(O + 1);
            !d && w && (D = o(D, 1 / 0));
            var T = b.length + D.length + q.length + (S ? 0 : z.length), P = T < m ? new Array(T = m - T + 1).join(s) : "";
            return S && (D = o(P + D, P.length ? m - q.length : 1 / 0)), z += b, k = D + q, (l === "<" ? z + k + P : l === ">" ? P + z + k : l === "^" ? P.substring(0, T >>= 1) + z + k + P.substring(T) : z + (S ? k : P + k)) + x;
          };
        };
      }
      var Qo = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, As = c.map({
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
          return (t = c.round(t, yi(t, e))).toFixed(Math.max(0, Math.min(20, yi(t * (1 + 1e-15), e))));
        }
      });
      function Ns(t) {
        return t + "";
      }
      var V = c.time = {}, Ot = Date;
      function Se() {
        this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
      }
      Se.prototype = {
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
          Ce.setUTCDate.apply(this._, arguments);
        },
        setDay: function() {
          Ce.setUTCDay.apply(this._, arguments);
        },
        setFullYear: function() {
          Ce.setUTCFullYear.apply(this._, arguments);
        },
        setHours: function() {
          Ce.setUTCHours.apply(this._, arguments);
        },
        setMilliseconds: function() {
          Ce.setUTCMilliseconds.apply(this._, arguments);
        },
        setMinutes: function() {
          Ce.setUTCMinutes.apply(this._, arguments);
        },
        setMonth: function() {
          Ce.setUTCMonth.apply(this._, arguments);
        },
        setSeconds: function() {
          Ce.setUTCSeconds.apply(this._, arguments);
        },
        setTime: function() {
          Ce.setTime.apply(this._, arguments);
        }
      };
      var Ce = Date.prototype;
      function We(t, e, n) {
        function r(l) {
          var f = t(l), h = o(f, 1);
          return l - f < h - l ? f : h;
        }
        function i(l) {
          return e(l = t(new Ot(l - 1)), 1), l;
        }
        function o(l, f) {
          return e(l = new Ot(+l), f), l;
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
            Ot = Se;
            var d = new Se();
            return d._ = l, u(d, f, h);
          } finally {
            Ot = Date;
          }
        }
        t.floor = t, t.round = r, t.ceil = i, t.offset = o, t.range = u;
        var s = t.utc = ur(t);
        return s.floor = s, s.round = ur(r), s.ceil = ur(i), s.offset = ur(o), s.range = a, t;
      }
      function ur(t) {
        return function(e, n) {
          try {
            Ot = Se;
            var r = new Se();
            return r._ = e, t(r, n)._;
          } finally {
            Ot = Date;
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
        var e = new Ot(2e3, 0);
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
      function zs(t) {
        var e = t.dateTime, n = t.date, r = t.time, i = t.periods, o = t.days, u = t.shortDays, a = t.months, s = t.shortMonths;
        function l(A) {
          var T = A.length;
          function P(N) {
            for (var L = [], G = -1, nt = 0, ct, Mt, Et; ++G < T; )
              A.charCodeAt(G) === 37 && (L.push(A.slice(nt, G)), (Mt = Jo[ct = A.charAt(++G)]) != null && (ct = A.charAt(++G)), (Et = y[ct]) && (ct = Et(N, Mt ?? (ct === "e" ? " " : "0"))), L.push(ct), nt = G + 1);
            return L.push(A.slice(nt, G)), L.join("");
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
            }, G = f(L, A, N, 0);
            if (G != N.length) return null;
            "p" in L && (L.H = L.H % 12 + L.p * 12);
            var nt = L.Z != null && Ot !== Se, ct = new (nt ? Se : Ot)();
            return "j" in L ? ct.setFullYear(L.y, 0, L.j) : "W" in L || "U" in L ? ("w" in L || (L.w = "W" in L ? 1 : 0), ct.setFullYear(L.y, 0, 1), ct.setFullYear(L.y, 0, "W" in L ? (L.w + 6) % 7 + L.W * 7 - (ct.getDay() + 5) % 7 : L.w + L.U * 7 - (ct.getDay() + 6) % 7)) : ct.setFullYear(L.y, L.m, L.d), ct.setHours(L.H + (L.Z / 100 | 0), L.M + L.Z % 100, L.S, L.L), nt ? ct._ : ct;
          }, P.toString = function() {
            return A;
          }, P;
        }
        function f(A, T, P, N) {
          for (var L, G, nt, ct = 0, Mt = T.length, Et = P.length; ct < Mt; ) {
            if (N >= Et) return -1;
            if (L = T.charCodeAt(ct++), L === 37) {
              if (nt = T.charAt(ct++), G = C[nt in Jo ? T.charAt(ct++) : nt], !G || (N = G(A, P, N)) < 0) return -1;
            } else if (L != P.charCodeAt(N++))
              return -1;
          }
          return N;
        }
        l.utc = function(A) {
          var T = l(A);
          function P(N) {
            try {
              Ot = Se;
              var L = new Ot();
              return L._ = N, T(L);
            } finally {
              Ot = Date;
            }
          }
          return P.parse = function(N) {
            try {
              Ot = Se;
              var L = T.parse(N);
              return L && L._;
            } finally {
              Ot = Date;
            }
          }, P.toString = T.toString, P;
        }, l.multi = l.utc.multi = Gs;
        var h = c.map(), d = sr(o), m = lr(o), w = sr(u), p = lr(u), g = sr(a), v = lr(a), b = sr(s), _ = lr(s);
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
            return Gt(A.getDate(), T, 2);
          },
          e: function(A, T) {
            return Gt(A.getDate(), T, 2);
          },
          H: function(A, T) {
            return Gt(A.getHours(), T, 2);
          },
          I: function(A, T) {
            return Gt(A.getHours() % 12 || 12, T, 2);
          },
          j: function(A, T) {
            return Gt(1 + V.dayOfYear(A), T, 3);
          },
          L: function(A, T) {
            return Gt(A.getMilliseconds(), T, 3);
          },
          m: function(A, T) {
            return Gt(A.getMonth() + 1, T, 2);
          },
          M: function(A, T) {
            return Gt(A.getMinutes(), T, 2);
          },
          p: function(A) {
            return i[+(A.getHours() >= 12)];
          },
          S: function(A, T) {
            return Gt(A.getSeconds(), T, 2);
          },
          U: function(A, T) {
            return Gt(V.sundayOfYear(A), T, 2);
          },
          w: function(A) {
            return A.getDay();
          },
          W: function(A, T) {
            return Gt(V.mondayOfYear(A), T, 2);
          },
          x: l(n),
          X: l(r),
          y: function(A, T) {
            return Gt(A.getFullYear() % 100, T, 2);
          },
          Y: function(A, T) {
            return Gt(A.getFullYear() % 1e4, T, 4);
          },
          Z: Us,
          "%": function() {
            return "%";
          }
        }, C = {
          a: S,
          A: k,
          b: x,
          B: z,
          c: R,
          d: ta,
          e: ta,
          H: ea,
          I: ea,
          j: $s,
          L: js,
          m: Is,
          M: Os,
          p: q,
          S: Bs,
          U: Rs,
          w: Ts,
          W: Ls,
          x: O,
          X: D,
          y: Ds,
          Y: Ps,
          Z: Fs,
          "%": Hs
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
        function O(A, T, P) {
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
      var Jo = {
        "-": "",
        _: " ",
        0: "0"
      }, Rt = /^\s*\d+/, Ko = /^%/;
      function Gt(t, e, n) {
        var r = t < 0 ? "-" : "", i = (r ? -t : t) + "", o = i.length;
        return r + (o < n ? new Array(n - o + 1).join(e) + i : i);
      }
      function sr(t) {
        return new RegExp("^(?:" + t.map(c.requote).join("|") + ")", "i");
      }
      function lr(t) {
        for (var e = new Lt(), n = -1, r = t.length; ++n < r; ) e.set(t[n].toLowerCase(), n);
        return e;
      }
      function Ts(t, e, n) {
        Rt.lastIndex = 0;
        var r = Rt.exec(e.slice(n, n + 1));
        return r ? (t.w = +r[0], n + r[0].length) : -1;
      }
      function Rs(t, e, n) {
        Rt.lastIndex = 0;
        var r = Rt.exec(e.slice(n));
        return r ? (t.U = +r[0], n + r[0].length) : -1;
      }
      function Ls(t, e, n) {
        Rt.lastIndex = 0;
        var r = Rt.exec(e.slice(n));
        return r ? (t.W = +r[0], n + r[0].length) : -1;
      }
      function Ps(t, e, n) {
        Rt.lastIndex = 0;
        var r = Rt.exec(e.slice(n, n + 4));
        return r ? (t.y = +r[0], n + r[0].length) : -1;
      }
      function Ds(t, e, n) {
        Rt.lastIndex = 0;
        var r = Rt.exec(e.slice(n, n + 2));
        return r ? (t.y = qs(+r[0]), n + r[0].length) : -1;
      }
      function Fs(t, e, n) {
        return /^[+-]\d{4}$/.test(e = e.slice(n, n + 5)) ? (t.Z = -e, n + 5) : -1;
      }
      function qs(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function Is(t, e, n) {
        Rt.lastIndex = 0;
        var r = Rt.exec(e.slice(n, n + 2));
        return r ? (t.m = r[0] - 1, n + r[0].length) : -1;
      }
      function ta(t, e, n) {
        Rt.lastIndex = 0;
        var r = Rt.exec(e.slice(n, n + 2));
        return r ? (t.d = +r[0], n + r[0].length) : -1;
      }
      function $s(t, e, n) {
        Rt.lastIndex = 0;
        var r = Rt.exec(e.slice(n, n + 3));
        return r ? (t.j = +r[0], n + r[0].length) : -1;
      }
      function ea(t, e, n) {
        Rt.lastIndex = 0;
        var r = Rt.exec(e.slice(n, n + 2));
        return r ? (t.H = +r[0], n + r[0].length) : -1;
      }
      function Os(t, e, n) {
        Rt.lastIndex = 0;
        var r = Rt.exec(e.slice(n, n + 2));
        return r ? (t.M = +r[0], n + r[0].length) : -1;
      }
      function Bs(t, e, n) {
        Rt.lastIndex = 0;
        var r = Rt.exec(e.slice(n, n + 2));
        return r ? (t.S = +r[0], n + r[0].length) : -1;
      }
      function js(t, e, n) {
        Rt.lastIndex = 0;
        var r = Rt.exec(e.slice(n, n + 3));
        return r ? (t.L = +r[0], n + r[0].length) : -1;
      }
      function Us(t) {
        var e = t.getTimezoneOffset(), n = e > 0 ? "-" : "+", r = B(e) / 60 | 0, i = B(e) % 60;
        return n + Gt(r, "0", 2) + Gt(i, "0", 2);
      }
      function Hs(t, e, n) {
        Ko.lastIndex = 0;
        var r = Ko.exec(e.slice(n, n + 1));
        return r ? n + r[0].length : -1;
      }
      function Gs(t) {
        for (var e = t.length, n = -1; ++n < e; ) t[n][0] = this(t[n][0]);
        return function(r) {
          for (var i = 0, o = t[i]; !o[1](r); ) o = t[++i];
          return o[0](r);
        };
      }
      c.locale = function(t) {
        return {
          numberFormat: Es(t),
          timeFormat: zs(t)
        };
      };
      var na = c.locale({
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
      c.format = na.numberFormat, c.geo = {};
      function wi() {
      }
      wi.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          ra(t, this.t, cr), ra(cr.s, this.s, this), this.s ? this.t += cr.t : this.s = cr.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var cr = new wi();
      function ra(t, e, n) {
        var r = n.s = t + e, i = r - t, o = r - i;
        n.t = t - o + (e - i);
      }
      c.geo.stream = function(t, e) {
        t && ia.hasOwnProperty(t.type) ? ia[t.type](t, e) : fr(t, e);
      };
      function fr(t, e) {
        t && oa.hasOwnProperty(t.type) && oa[t.type](t, e);
      }
      var ia = {
        Feature: function(t, e) {
          fr(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var n = t.features, r = -1, i = n.length; ++r < i; ) fr(n[r].geometry, e);
        }
      }, oa = {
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
          bi(t.coordinates, e, 0);
        },
        MultiLineString: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) bi(n[r], e, 0);
        },
        Polygon: function(t, e) {
          aa(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) aa(n[r], e);
        },
        GeometryCollection: function(t, e) {
          for (var n = t.geometries, r = -1, i = n.length; ++r < i; ) fr(n[r], e);
        }
      };
      function bi(t, e, n) {
        var r = -1, i = t.length - n, o;
        for (e.lineStart(); ++r < i; ) o = t[r], e.point(o[0], o[1], o[2]);
        e.lineEnd();
      }
      function aa(t, e) {
        var n = -1, r = t.length;
        for (e.polygonStart(); ++n < r; ) bi(t[n], e, 1);
        e.polygonEnd();
      }
      c.geo.area = function(t) {
        return hr = 0, c.geo.stream(t, Jt), hr;
      };
      var hr, Ze = new wi(), Jt = {
        sphere: function() {
          hr += 4 * lt;
        },
        point: Z,
        lineStart: Z,
        lineEnd: Z,
        polygonStart: function() {
          Ze.reset(), Jt.lineStart = Ys;
        },
        polygonEnd: function() {
          var t = 2 * Ze;
          hr += t < 0 ? 4 * lt + t : t, Jt.lineStart = Jt.lineEnd = Jt.point = Z;
        }
      };
      function Ys() {
        var t, e, n, r, i;
        Jt.point = function(u, a) {
          Jt.point = o, n = (t = u) * ut, r = Math.cos(a = (e = a) * ut / 2 + lt / 4), i = Math.sin(a);
        };
        function o(u, a) {
          u *= ut, a = a * ut / 2 + lt / 4;
          var s = u - n, l = s >= 0 ? 1 : -1, f = l * s, h = Math.cos(a), d = Math.sin(a), m = i * d, w = r * h + m * Math.cos(f), p = m * l * Math.sin(f);
          Ze.add(Math.atan2(p, w)), n = u, r = h, i = d;
        }
        Jt.lineEnd = function() {
          o(t, e);
        };
      }
      function Qe(t) {
        var e = t[0], n = t[1], r = Math.cos(n);
        return [r * Math.cos(e), r * Math.sin(e), Math.sin(n)];
      }
      function dr(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
      }
      function gn(t, e) {
        return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
      }
      function Mi(t, e) {
        t[0] += e[0], t[1] += e[1], t[2] += e[2];
      }
      function pr(t, e) {
        return [t[0] * e, t[1] * e, t[2] * e];
      }
      function gr(t) {
        var e = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= e, t[1] /= e, t[2] /= e;
      }
      function mr(t) {
        return [Math.atan2(t[1], t[0]), Le(t[2])];
      }
      function vr(t, e) {
        return B(t[0] - e[0]) < j && B(t[1] - e[1]) < j;
      }
      c.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, n, r, i, o, u, a, s, l, f, h = {
          point: d,
          lineStart: w,
          lineEnd: p,
          polygonStart: function() {
            h.point = g, h.lineStart = v, h.lineEnd = b, s = 0, Jt.polygonStart();
          },
          polygonEnd: function() {
            Jt.polygonEnd(), h.point = d, h.lineStart = w, h.lineEnd = p, Ze < 0 ? (t = -(n = 180), e = -(r = 90)) : s > j ? r = 90 : s < -j && (e = -90), f[0] = t, f[1] = n;
          }
        };
        function d(S, k) {
          l.push(f = [t = S, n = S]), k < e && (e = k), k > r && (r = k);
        }
        function m(S, k) {
          var x = Qe([S * ut, k * ut]);
          if (a) {
            var z = gn(a, x), R = [z[1], -z[0], 0], O = gn(R, z);
            gr(O), O = mr(O);
            var D = S - i, q = D > 0 ? 1 : -1, A = O[0] * Nt * q, T = B(D) > 180;
            if (T ^ (q * i < A && A < q * S)) {
              var P = O[1] * Nt;
              P > r && (r = P);
            } else if (A = (A + 360) % 360 - 180, T ^ (q * i < A && A < q * S)) {
              var P = -O[1] * Nt;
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
          Jt.point(S, k), m(S, k);
        }
        function v() {
          Jt.lineStart();
        }
        function b() {
          g(o, u), Jt.lineEnd(), B(s) > j && (t = -(n = 180)), f[0] = t, f[1] = n, a = null;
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
            for (var x = 1, z = l[0], R, O = [z]; x < k; ++x)
              R = l[x], C(R[0], z) || C(R[1], z) ? (_(z[0], R[1]) > _(z[0], z[1]) && (z[1] = R[1]), _(R[0], z[1]) > _(z[0], z[1]) && (z[0] = R[0])) : O.push(z = R);
            for (var D = -1 / 0, q, k = O.length - 1, x = 0, z = O[k], R; x <= k; z = R, ++x)
              R = O[x], (q = _(z[1], R[0])) > D && (D = q, t = R[0], n = z[1]);
          }
          return l = f = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, r]];
        };
      })(), c.geo.centroid = function(t) {
        Tn = _r = Je = Ke = Ee = Pe = De = ve = mn = vn = Fe = 0, c.geo.stream(t, ue);
        var e = mn, n = vn, r = Fe, i = e * e + n * n + r * r;
        return i < Wn && (e = Pe, n = De, r = ve, _r < j && (e = Je, n = Ke, r = Ee), i = e * e + n * n + r * r, i < Wn) ? [NaN, NaN] : [Math.atan2(n, e) * Nt, Le(r / Math.sqrt(i)) * Nt];
      };
      var Tn, _r, Je, Ke, Ee, Pe, De, ve, mn, vn, Fe, ue = {
        sphere: Z,
        point: xi,
        lineStart: ua,
        lineEnd: sa,
        polygonStart: function() {
          ue.lineStart = Vs;
        },
        polygonEnd: function() {
          ue.lineStart = ua;
        }
      };
      function xi(t, e) {
        t *= ut;
        var n = Math.cos(e *= ut);
        Rn(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function Rn(t, e, n) {
        ++Tn, Je += (t - Je) / Tn, Ke += (e - Ke) / Tn, Ee += (n - Ee) / Tn;
      }
      function ua() {
        var t, e, n;
        ue.point = function(i, o) {
          i *= ut;
          var u = Math.cos(o *= ut);
          t = u * Math.cos(i), e = u * Math.sin(i), n = Math.sin(o), ue.point = r, Rn(t, e, n);
        };
        function r(i, o) {
          i *= ut;
          var u = Math.cos(o *= ut), a = u * Math.cos(i), s = u * Math.sin(i), l = Math.sin(o), f = Math.atan2(Math.sqrt((f = e * l - n * s) * f + (f = n * a - t * l) * f + (f = t * s - e * a) * f), t * a + e * s + n * l);
          _r += f, Pe += f * (t + (t = a)), De += f * (e + (e = s)), ve += f * (n + (n = l)), Rn(t, e, n);
        }
      }
      function sa() {
        ue.point = xi;
      }
      function Vs() {
        var t, e, n, r, i;
        ue.point = function(u, a) {
          t = u, e = a, ue.point = o, u *= ut;
          var s = Math.cos(a *= ut);
          n = s * Math.cos(u), r = s * Math.sin(u), i = Math.sin(a), Rn(n, r, i);
        }, ue.lineEnd = function() {
          o(t, e), ue.lineEnd = sa, ue.point = xi;
        };
        function o(u, a) {
          u *= ut;
          var s = Math.cos(a *= ut), l = s * Math.cos(u), f = s * Math.sin(u), h = Math.sin(a), d = r * h - i * f, m = i * l - n * h, w = n * f - r * l, p = Math.sqrt(d * d + m * m + w * w), g = n * l + r * f + i * h, v = p && -Po(g) / p, b = Math.atan2(p, g);
          mn += v * d, vn += v * m, Fe += v * w, _r += b, Pe += b * (n + (n = l)), De += b * (r + (r = f)), ve += b * (i + (i = h)), Rn(n, r, i);
        }
      }
      function la(t, e) {
        function n(r, i) {
          return r = t(r, i), e(r[0], r[1]);
        }
        return t.invert && e.invert && (n.invert = function(r, i) {
          return r = e.invert(r, i), r && t.invert(r[0], r[1]);
        }), n;
      }
      function Ln() {
        return !0;
      }
      function ca(t, e, n, r, i) {
        var o = [], u = [];
        if (t.forEach(function(p) {
          if (!((g = p.length - 1) <= 0)) {
            var g, v = p[0], b = p[g];
            if (vr(v, b)) {
              i.lineStart();
              for (var _ = 0; _ < g; ++_) i.point((v = p[_])[0], v[1]);
              i.lineEnd();
              return;
            }
            var y = new yr(v, p, null, !0), C = new yr(v, null, y, !1);
            y.o = C, o.push(y), u.push(C), y = new yr(b, p, null, !1), C = new yr(b, null, y, !0), y.o = C, o.push(y), u.push(C);
          }
        }), u.sort(e), fa(o), fa(u), !!o.length) {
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
      function fa(t) {
        if (e = t.length) {
          for (var e, n = 0, r = t[0], i; ++n < e; )
            r.n = i = t[n], i.p = r, r = i;
          r.n = i = t[0], i.p = r;
        }
      }
      function yr(t, e, n, r) {
        this.x = t, this.z = e, this.o = n, this.e = r, this.v = !1, this.n = this.p = null;
      }
      function ha(t, e, n, r) {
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
              var S = Ks(a, v);
              m.length ? (g || (o.polygonStart(), g = !0), ca(m, Ws, S, n, o)) : S && (g || (o.polygonStart(), g = !0), o.lineStart(), n(null, null, 1, o), o.lineEnd()), g && (o.polygonEnd(), g = !1), m = v = null;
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
          var m, w = da(), p = e(w), g = !1, v, b;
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
                var z = x.length - 1, R = -1, O;
                if (z > 0) {
                  for (g || (o.polygonStart(), g = !0), o.lineStart(); ++R < z; ) o.point((O = x[R])[0], O[1]);
                  o.lineEnd();
                }
                return;
              }
              z > 1 && S & 2 && k.push(k.pop().concat(k.shift())), m.push(k.filter(Xs));
            }
          }
          return s;
        };
      }
      function Xs(t) {
        return t.length > 1;
      }
      function da() {
        var t = [], e;
        return {
          lineStart: function() {
            t.push(e = []);
          },
          point: function(n, r) {
            e.push([n, r]);
          },
          lineEnd: Z,
          buffer: function() {
            var n = t;
            return t = [], e = null, n;
          },
          rejoin: function() {
            t.length > 1 && t.push(t.pop().concat(t.shift()));
          }
        };
      }
      function Ws(t, e) {
        return ((t = t.x)[0] < 0 ? t[1] - Tt - j : Tt - t[1]) - ((e = e.x)[0] < 0 ? e[1] - Tt - j : Tt - e[1]);
      }
      var pa = ha(Ln, Zs, Js, [-lt, -lt / 2]);
      function Zs(t) {
        var e = NaN, n = NaN, r = NaN, i;
        return {
          lineStart: function() {
            t.lineStart(), i = 1;
          },
          point: function(o, u) {
            var a = o > 0 ? lt : -lt, s = B(o - e);
            B(s - lt) < j ? (t.point(e, n = (n + u) / 2 > 0 ? Tt : -Tt), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), t.point(o, n), i = 0) : r !== a && s >= lt && (B(e - r) < j && (e -= r * j), B(o - a) < j && (o -= a * j), n = Qs(e, n, o, u), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), i = 0), t.point(e = o, n = u), r = a;
          },
          lineEnd: function() {
            t.lineEnd(), e = n = NaN;
          },
          clean: function() {
            return 2 - i;
          }
        };
      }
      function Qs(t, e, n, r) {
        var i, o, u = Math.sin(t - n);
        return B(u) > j ? Math.atan((Math.sin(e) * (o = Math.cos(r)) * Math.sin(n) - Math.sin(r) * (i = Math.cos(e)) * Math.sin(t)) / (i * o * u)) : (e + r) / 2;
      }
      function Js(t, e, n, r) {
        var i;
        if (t == null)
          i = n * Tt, r.point(-lt, i), r.point(0, i), r.point(lt, i), r.point(lt, 0), r.point(lt, -i), r.point(0, -i), r.point(-lt, -i), r.point(-lt, 0), r.point(-lt, i);
        else if (B(t[0] - e[0]) > j) {
          var o = t[0] < e[0] ? lt : -lt;
          i = n * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
        } else
          r.point(e[0], e[1]);
      }
      function Ks(t, e) {
        var n = t[0], r = t[1], i = [Math.sin(n), -Math.cos(n), 0], o = 0, u = 0;
        Ze.reset();
        for (var a = 0, s = e.length; a < s; ++a) {
          var l = e[a], f = l.length;
          if (f)
            for (var h = l[0], d = h[0], m = h[1] / 2 + lt / 4, w = Math.sin(m), p = Math.cos(m), g = 1; ; ) {
              g === f && (g = 0), t = l[g];
              var v = t[0], b = t[1] / 2 + lt / 4, _ = Math.sin(b), y = Math.cos(b), C = v - d, S = C >= 0 ? 1 : -1, k = S * C, x = k > lt, z = w * _;
              if (Ze.add(Math.atan2(z * S * Math.sin(k), p * y + z * Math.cos(k))), o += x ? C + S * Qt : C, x ^ d >= n ^ v >= n) {
                var R = gn(Qe(h), Qe(t));
                gr(R);
                var O = gn(i, R);
                gr(O);
                var D = (x ^ C >= 0 ? -1 : 1) * Le(O[2]);
                (r > D || r === D && (R[0] || R[1])) && (u += x ^ C >= 0 ? 1 : -1);
              }
              if (!g++) break;
              d = v, w = _, p = y, h = t;
            }
        }
        return (o < -j || o < j && Ze < -j) ^ u & 1;
      }
      function tl(t) {
        var e = Math.cos(t), n = e > 0, r = B(e) > j, i = Ni(t, 6 * ut);
        return ha(o, u, i, n ? [0, -t] : [-lt, t - lt]);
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
              var v = [p, g], b, _ = o(p, g), y = n ? _ ? 0 : s(p, g) : _ ? s(p + (p < 0 ? lt : -lt), g) : 0;
              if (!f && (m = d = _) && l.lineStart(), _ !== d && (b = a(f, v), (vr(f, b) || vr(v, b)) && (v[0] += j, v[1] += j, _ = o(v[0], v[1]))), _ !== d)
                w = 0, _ ? (l.lineStart(), b = a(v, f), l.point(b[0], b[1])) : (b = a(f, v), l.point(b[0], b[1]), l.lineEnd()), f = b;
              else if (r && f && n ^ _) {
                var C;
                !(y & h) && (C = a(v, f, !0)) && (w = 0, n ? (l.lineStart(), l.point(C[0][0], C[0][1]), l.point(C[1][0], C[1][1]), l.lineEnd()) : (l.point(C[1][0], C[1][1]), l.lineEnd(), l.lineStart(), l.point(C[0][0], C[0][1])));
              }
              _ && (!f || !vr(f, v)) && l.point(v[0], v[1]), f = v, d = _, h = y;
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
          var d = Qe(l), m = Qe(f), w = [1, 0, 0], p = gn(d, m), g = dr(p, p), v = p[0], b = g - v * v;
          if (!b) return !h && l;
          var _ = e * g / b, y = -e * v / b, C = gn(w, p), S = pr(w, _), k = pr(p, y);
          Mi(S, k);
          var x = C, z = dr(S, x), R = dr(x, x), O = z * z - R * (dr(S, S) - 1);
          if (!(O < 0)) {
            var D = Math.sqrt(O), q = pr(x, (-z - D) / R);
            if (Mi(q, S), q = mr(q), !h) return q;
            var A = l[0], T = f[0], P = l[1], N = f[1], L;
            T < A && (L = A, A = T, T = L);
            var G = T - A, nt = B(G - lt) < j, ct = nt || G < j;
            if (!nt && N < P && (L = P, P = N, N = L), ct ? nt ? P + N > 0 ^ q[1] < (B(q[0] - A) < j ? P : N) : P <= q[1] && q[1] <= N : G > lt ^ (A <= q[0] && q[0] <= T)) {
              var Mt = pr(x, (-z + D) / R);
              return Mi(Mt, S), [q, mr(Mt)];
            }
          }
        }
        function s(l, f) {
          var h = n ? t : lt - t, d = 0;
          return l < -h ? d |= 1 : l > h && (d |= 2), f < -h ? d |= 4 : f > h && (d |= 8), d;
        }
      }
      function ga(t, e, n, r) {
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
      var wr = 1e9;
      c.geo.clipExtent = function() {
        var t, e, n, r, i, o, u = {
          stream: function(a) {
            return i && (i.valid = !1), i = o(a), i.valid = !0, i;
          },
          extent: function(a) {
            return arguments.length ? (o = ma(t = +a[0][0], e = +a[0][1], n = +a[1][0], r = +a[1][1]), i && (i.valid = !1, i = null), u) : [[t, e], [n, r]];
          }
        };
        return u.extent([[0, 0], [960, 500]]);
      };
      function ma(t, e, n, r) {
        return function(a) {
          var s = a, l = da(), f = ga(t, e, n, r), h, d, m, w = {
            point: b,
            lineStart: O,
            lineEnd: D,
            polygonStart: function() {
              a = l, h = [], d = [], R = !0;
            },
            polygonEnd: function() {
              a = s, h = c.merge(h);
              var A = p([t, r]), T = R && A, P = h.length;
              (T || P) && (a.polygonStart(), T && (a.lineStart(), g(null, null, 1, a), a.lineEnd()), P && ca(h, o, A, g, a), a.polygonEnd()), h = d = m = null;
            }
          };
          function p(A) {
            for (var T = 0, P = d.length, N = A[1], L = 0; L < P; ++L)
              for (var G = 1, nt = d[L], ct = nt.length, Mt = nt[0], Et; G < ct; ++G)
                Et = nt[G], Mt[1] <= N ? Et[1] > N && ii(Mt, Et, A) > 0 && ++T : Et[1] <= N && ii(Mt, Et, A) < 0 && --T, Mt = Et;
            return T !== 0;
          }
          function g(A, T, P, N) {
            var L = 0, G = 0;
            if (A == null || (L = i(A, P)) !== (G = i(T, P)) || u(A, T) < 0 ^ P > 0)
              do
                N.point(L === 0 || L === 3 ? t : n, L > 1 ? r : e);
              while ((L = (L + P + 4) % 4) !== G);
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
          function O() {
            w.point = q, d && d.push(m = []), z = !0, x = !1, S = k = NaN;
          }
          function D() {
            h && (q(_, y), C && x && l.rejoin(), h.push(l.buffer())), w.point = b, x && a.lineEnd();
          }
          function q(A, T) {
            A = Math.max(-wr, Math.min(wr, A)), T = Math.max(-wr, Math.min(wr, T));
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
          return B(a[0] - t) < j ? s > 0 ? 0 : 3 : B(a[0] - n) < j ? s > 0 ? 2 : 1 : B(a[1] - e) < j ? s > 0 ? 1 : 0 : s > 0 ? 3 : 2;
        }
        function o(a, s) {
          return u(a.x, s.x);
        }
        function u(a, s) {
          var l = i(a, 1), f = i(s, 1);
          return l !== f ? l - f : l === 0 ? s[1] - a[1] : l === 1 ? a[0] - s[0] : l === 2 ? a[1] - s[1] : s[0] - a[0];
        }
      }
      function ki(t) {
        var e = 0, n = lt / 3, r = Ei(t), i = r(e, n);
        return i.parallels = function(o) {
          return arguments.length ? r(e = o[0] * lt / 180, n = o[1] * lt / 180) : [e / lt * 180, n / lt * 180];
        }, i;
      }
      function va(t, e) {
        var n = Math.sin(t), r = (n + Math.sin(e)) / 2, i = 1 + n * (2 * r - n), o = Math.sqrt(i) / r;
        function u(a, s) {
          var l = Math.sqrt(i - 2 * r * Math.sin(s)) / r;
          return [l * Math.sin(a *= r), o - l * Math.cos(a)];
        }
        return u.invert = function(a, s) {
          var l = o - s;
          return [Math.atan2(a, l) / r, Le((i - (a * a + l * l) * r * r) / (2 * r))];
        }, u;
      }
      (c.geo.conicEqualArea = function() {
        return ki(va);
      }).raw = va, c.geo.albers = function() {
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
          return o = t.translate(l).clipExtent([[h - 0.455 * f, d - 0.238 * f], [h + 0.455 * f, d + 0.238 * f]]).stream(i).point, u = e.translate([h - 0.307 * f, d + 0.201 * f]).clipExtent([[h - 0.425 * f + j, d + 0.12 * f + j], [h - 0.214 * f - j, d + 0.234 * f - j]]).stream(i).point, a = n.translate([h - 0.205 * f, d + 0.212 * f]).clipExtent([[h - 0.214 * f + j, d + 0.166 * f + j], [h - 0.115 * f - j, d + 0.234 * f - j]]).stream(i).point, s;
        }, s.scale(1070);
      };
      var Si, Ci, qe = {
        point: Z,
        lineStart: Z,
        lineEnd: Z,
        polygonStart: function() {
          Ci = 0, qe.lineStart = el;
        },
        polygonEnd: function() {
          qe.lineStart = qe.lineEnd = qe.point = Z, Si += B(Ci / 2);
        }
      };
      function el() {
        var t, e, n, r;
        qe.point = function(o, u) {
          qe.point = i, t = n = o, e = r = u;
        };
        function i(o, u) {
          Ci += r * o - n * u, n = o, r = u;
        }
        qe.lineEnd = function() {
          i(t, e);
        };
      }
      var br, Mr, xr, kr, nl = {
        point: rl,
        lineStart: Z,
        lineEnd: Z,
        polygonStart: Z,
        polygonEnd: Z
      };
      function rl(t, e) {
        t < br && (br = t), t > xr && (xr = t), e < Mr && (Mr = e), e > kr && (kr = e);
      }
      function il() {
        var t = _a(4.5), e = [], n = {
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
            return t = _a(s), n;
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
      function _a(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var se = {
        point: tn,
        lineStart: ya,
        lineEnd: wa,
        polygonStart: function() {
          se.lineStart = ol;
        },
        polygonEnd: function() {
          se.point = tn, se.lineStart = ya, se.lineEnd = wa;
        }
      };
      function tn(t, e) {
        Je += t, Ke += e, ++Ee;
      }
      function ya() {
        var t, e;
        se.point = function(r, i) {
          se.point = n, tn(t = r, e = i);
        };
        function n(r, i) {
          var o = r - t, u = i - e, a = Math.sqrt(o * o + u * u);
          Pe += a * (t + r) / 2, De += a * (e + i) / 2, ve += a, tn(t = r, e = i);
        }
      }
      function wa() {
        se.point = tn;
      }
      function ol() {
        var t, e, n, r;
        se.point = function(o, u) {
          se.point = i, tn(t = n = o, e = r = u);
        };
        function i(o, u) {
          var a = o - n, s = u - r, l = Math.sqrt(a * a + s * s);
          Pe += l * (n + o) / 2, De += l * (r + u) / 2, ve += l, l = r * o - n * u, mn += l * (n + o), vn += l * (r + u), Fe += l * 3, tn(n = o, r = u);
        }
        se.lineEnd = function() {
          i(t, e);
        };
      }
      function al(t) {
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
          result: Z
        };
        function r(s, l) {
          t.moveTo(s + e, l), t.arc(s, l, e, 0, Qt);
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
      function ba(t) {
        var e = 0.5, n = Math.cos(30 * ut), r = 16;
        function i(s) {
          return (r ? u : o)(s);
        }
        function o(s) {
          return xa(s, function(l, f) {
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
            var T = Qe([q, A]), P = t(q, A);
            a(g, v, p, b, _, y, g = P[0], v = P[1], p = q, b = T[0], _ = T[1], y = T[2], r, s), s.point(g, v);
          }
          function z() {
            C.point = S, s.lineEnd();
          }
          function R() {
            k(), C.point = O, C.lineEnd = D;
          }
          function O(q, A) {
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
            var z = h + v, R = d + b, O = m + _, D = Math.sqrt(z * z + R * R + O * O), q = Math.asin(O /= D), A = B(B(O) - 1) < j || B(f - g) < j ? (f + g) / 2 : Math.atan2(R, z), T = t(A, q), P = T[0], N = T[1], L = P - s, G = N - l, nt = k * L - S * G;
            (nt * nt / x > e || B((S * L + k * G) / x - 0.5) > 0.3 || h * v + d * b + m * _ < n) && (a(s, l, f, h, d, m, P, N, A, z /= D, R /= D, O, y, C), C.point(P, N), a(P, N, A, z, R, O, w, p, g, v, b, _, y, C));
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
          return Si = 0, c.geo.stream(s, r(qe)), Si;
        }, u.centroid = function(s) {
          return Je = Ke = Ee = Pe = De = ve = mn = vn = Fe = 0, c.geo.stream(s, r(se)), Fe ? [mn / Fe, vn / Fe] : ve ? [Pe / ve, De / ve] : Ee ? [Je / Ee, Ke / Ee] : [NaN, NaN];
        }, u.bounds = function(s) {
          return xr = kr = -(br = Mr = 1 / 0), c.geo.stream(s, r(nl)), [[br, Mr], [xr, kr]];
        }, u.projection = function(s) {
          return arguments.length ? (r = (e = s) ? s.stream || ul(s) : Y, a()) : e;
        }, u.context = function(s) {
          return arguments.length ? (i = (n = s) == null ? new il() : new al(s), typeof t != "function" && i.pointRadius(t), a()) : n;
        }, u.pointRadius = function(s) {
          return arguments.length ? (t = typeof s == "function" ? s : (i.pointRadius(+s), +s), u) : t;
        };
        function a() {
          return o = null, u;
        }
        return u.projection(c.geo.albersUsa()).context(null);
      };
      function ul(t) {
        var e = ba(function(n, r) {
          return t([n * Nt, r * Nt]);
        });
        return function(n) {
          return ka(e(n));
        };
      }
      c.geo.transform = function(t) {
        return {
          stream: function(e) {
            var n = new Ma(e);
            for (var r in t) n[r] = t[r];
            return n;
          }
        };
      };
      function Ma(t) {
        this.stream = t;
      }
      Ma.prototype = {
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
      function xa(t, e) {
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
      c.geo.projection = Ie, c.geo.projectionMutator = Ei;
      function Ie(t) {
        return Ei(function() {
          return t;
        })();
      }
      function Ei(t) {
        var e, n, r, i = ba(function(x, z) {
          return x = e(x, z), [x[0] * o + m, w - x[1] * o];
        }), o = 150, u = 480, a = 250, s = 0, l = 0, f = 0, h = 0, d = 0, m, w, p = pa, g = Y, v = null, b = null, _;
        function y(x) {
          return x = r(x[0] * ut, x[1] * ut), [x[0] * o + m, w - x[1] * o];
        }
        function C(x) {
          return x = r.invert((x[0] - m) / o, (w - x[1]) / o), x && [x[0] * Nt, x[1] * Nt];
        }
        y.stream = function(x) {
          return _ && (_.valid = !1), _ = ka(p(n, i(g(x)))), _.valid = !0, _;
        }, y.clipAngle = function(x) {
          return arguments.length ? (p = x == null ? (v = x, pa) : tl((v = +x) * ut), k()) : v;
        }, y.clipExtent = function(x) {
          return arguments.length ? (b = x, g = x ? ma(x[0][0], x[0][1], x[1][0], x[1][1]) : Y, k()) : b;
        }, y.scale = function(x) {
          return arguments.length ? (o = +x, S()) : o;
        }, y.translate = function(x) {
          return arguments.length ? (u = +x[0], a = +x[1], S()) : [u, a];
        }, y.center = function(x) {
          return arguments.length ? (s = x[0] % 360 * ut, l = x[1] % 360 * ut, S()) : [s * Nt, l * Nt];
        }, y.rotate = function(x) {
          return arguments.length ? (f = x[0] % 360 * ut, h = x[1] % 360 * ut, d = x.length > 2 ? x[2] % 360 * ut : 0, S()) : [f * Nt, h * Nt, d * Nt];
        }, c.rebind(y, i, "precision");
        function S() {
          r = la(n = Ai(f, h, d), e);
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
      function ka(t) {
        return xa(t, function(e, n) {
          t.point(e * ut, n * ut);
        });
      }
      function Pn(t, e) {
        return [t, e];
      }
      (c.geo.equirectangular = function() {
        return Ie(Pn);
      }).raw = Pn.invert = Pn, c.geo.rotation = function(t) {
        t = Ai(t[0] % 360 * ut, t[1] * ut, t.length > 2 ? t[2] * ut : 0);
        function e(n) {
          return n = t(n[0] * ut, n[1] * ut), n[0] *= Nt, n[1] *= Nt, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * ut, n[1] * ut), n[0] *= Nt, n[1] *= Nt, n;
        }, e;
      };
      function Sa(t, e) {
        return [t > lt ? t - Qt : t < -lt ? t + Qt : t, e];
      }
      Sa.invert = Pn;
      function Ai(t, e, n) {
        return t ? e || n ? la(Ea(t), Aa(e, n)) : Ea(t) : e || n ? Aa(e, n) : Sa;
      }
      function Ca(t) {
        return function(e, n) {
          return e += t, [e > lt ? e - Qt : e < -lt ? e + Qt : e, n];
        };
      }
      function Ea(t) {
        var e = Ca(t);
        return e.invert = Ca(-t), e;
      }
      function Aa(t, e) {
        var n = Math.cos(t), r = Math.sin(t), i = Math.cos(e), o = Math.sin(e);
        function u(a, s) {
          var l = Math.cos(s), f = Math.cos(a) * l, h = Math.sin(a) * l, d = Math.sin(s), m = d * n + f * r;
          return [Math.atan2(h * i - m * o, f * n - d * r), Le(m * i + h * o)];
        }
        return u.invert = function(a, s) {
          var l = Math.cos(s), f = Math.cos(a) * l, h = Math.sin(a) * l, d = Math.sin(s), m = d * i - h * o;
          return [Math.atan2(h * i + d * o, f * n + m * r), Le(m * n - f * r)];
        }, u;
      }
      c.geo.circle = function() {
        var t = [0, 0], e, n = 6, r;
        function i() {
          var o = typeof t == "function" ? t.apply(this, arguments) : t, u = Ai(-o[0] * ut, -o[1] * ut, 0).invert, a = [];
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
          return arguments.length ? (r = Ni((e = +o) * ut, n * ut), i) : e;
        }, i.precision = function(o) {
          return arguments.length ? (r = Ni(e * ut, (n = +o) * ut), i) : n;
        }, i.angle(90);
      };
      function Ni(t, e) {
        var n = Math.cos(t), r = Math.sin(t);
        return function(i, o, u, a) {
          var s = u * e;
          i != null ? (i = Na(n, i), o = Na(n, o), (u > 0 ? i < o : i > o) && (i += u * Qt)) : (i = t + u * Qt, o = t - 0.5 * s);
          for (var l, f = i; u > 0 ? f > o : f < o; f -= s)
            a.point((l = mr([n, -r * Math.cos(f), -r * Math.sin(f)]))[0], l[1]);
        };
      }
      function Na(t, e) {
        var n = Qe(e);
        n[0] -= t, gr(n);
        var r = Po(-n[1]);
        return ((-n[2] < 0 ? -r : r) + 2 * Math.PI - j) % (2 * Math.PI);
      }
      c.geo.distance = function(t, e) {
        var n = (e[0] - t[0]) * ut, r = t[1] * ut, i = e[1] * ut, o = Math.sin(n), u = Math.cos(n), a = Math.sin(r), s = Math.cos(r), l = Math.sin(i), f = Math.cos(i), h;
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
            return B(_ % f) > j;
          }).map(d)).concat(c.range(Math.ceil(o / l) * l, i, l).filter(function(_) {
            return B(_ % h) > j;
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
          return arguments.length ? (g = +_, d = za(o, i, 90), m = Ta(e, t, g), w = za(a, u, 90), p = Ta(r, n, g), v) : g;
        }, v.majorExtent([[-180, -90 + j], [180, 90 - j]]).minorExtent([[-180, -80 - j], [180, 80 + j]]);
      };
      function za(t, e, n) {
        var r = c.range(t, e - j, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [i, o];
          });
        };
      }
      function Ta(t, e, n) {
        var r = c.range(t, e - j, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [o, i];
          });
        };
      }
      function zi(t) {
        return t.source;
      }
      function Ti(t) {
        return t.target;
      }
      c.geo.greatArc = function() {
        var t = zi, e, n = Ti, r;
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
        return sl(t[0] * ut, t[1] * ut, e[0] * ut, e[1] * ut);
      };
      function sl(t, e, n, r) {
        var i = Math.cos(e), o = Math.sin(e), u = Math.cos(r), a = Math.sin(r), s = i * Math.cos(t), l = i * Math.sin(t), f = u * Math.cos(n), h = u * Math.sin(n), d = 2 * Math.asin(Math.sqrt(Fo(r - e) + i * u * Fo(n - t))), m = 1 / Math.sin(d), w = d ? function(p) {
          var g = Math.sin(p *= d) * m, v = Math.sin(d - p) * m, b = v * s + g * f, _ = v * l + g * h, y = v * o + g * a;
          return [Math.atan2(_, b) * Nt, Math.atan2(y, Math.sqrt(b * b + _ * _)) * Nt];
        } : function() {
          return [t * Nt, e * Nt];
        };
        return w.distance = d, w;
      }
      c.geo.length = function(t) {
        return Ri = 0, c.geo.stream(t, _n), Ri;
      };
      var Ri, _n = {
        sphere: Z,
        point: Z,
        lineStart: ll,
        lineEnd: Z,
        polygonStart: Z,
        polygonEnd: Z
      };
      function ll() {
        var t, e, n;
        _n.point = function(i, o) {
          t = i * ut, e = Math.sin(o *= ut), n = Math.cos(o), _n.point = r;
        }, _n.lineEnd = function() {
          _n.point = _n.lineEnd = Z;
        };
        function r(i, o) {
          var u = Math.sin(o *= ut), a = Math.cos(o), s = B((i *= ut) - t), l = Math.cos(s);
          Ri += Math.atan2(Math.sqrt((s = a * Math.sin(s)) * s + (s = n * u - e * a * l) * s), e * u + n * a * l), t = i, e = u, n = a;
        }
      }
      function Dn(t, e) {
        function n(r, i) {
          var o = Math.cos(r), u = Math.cos(i), a = t(o * u);
          return [a * u * Math.sin(r), a * Math.sin(i)];
        }
        return n.invert = function(r, i) {
          var o = Math.sqrt(r * r + i * i), u = e(o), a = Math.sin(u), s = Math.cos(u);
          return [Math.atan2(r * a, o * s), Math.asin(o && i * a / o)];
        }, n;
      }
      var Ra = Dn(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (c.geo.azimuthalEqualArea = function() {
        return Ie(Ra);
      }).raw = Ra;
      var La = Dn(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, Y);
      (c.geo.azimuthalEquidistant = function() {
        return Ie(La);
      }).raw = La;
      function Pa(t, e) {
        var n = Math.cos(t), r = function(a) {
          return Math.tan(lt / 4 + a / 2);
        }, i = t === e ? Math.sin(t) : Math.log(n / Math.cos(e)) / Math.log(r(e) / r(t)), o = n * Math.pow(r(t), i) / i;
        if (!i) return Sr;
        function u(a, s) {
          o > 0 ? s < -Tt + j && (s = -Tt + j) : s > Tt - j && (s = Tt - j);
          var l = o / Math.pow(r(s), i);
          return [l * Math.sin(i * a), o - l * Math.cos(i * a)];
        }
        return u.invert = function(a, s) {
          var l = o - s, f = Lo(i) * Math.sqrt(a * a + l * l);
          return [Math.atan2(a, l) / i, 2 * Math.atan(Math.pow(o / f, 1 / i)) - Tt];
        }, u;
      }
      (c.geo.conicConformal = function() {
        return ki(Pa);
      }).raw = Pa;
      function Da(t, e) {
        var n = Math.cos(t), r = t === e ? Math.sin(t) : (n - Math.cos(e)) / (e - t), i = n / r + t;
        if (B(r) < j) return Pn;
        function o(u, a) {
          var s = i - a;
          return [s * Math.sin(r * u), i - s * Math.cos(r * u)];
        }
        return o.invert = function(u, a) {
          var s = i - a;
          return [Math.atan2(u, s) / r, i - Lo(r) * Math.sqrt(u * u + s * s)];
        }, o;
      }
      (c.geo.conicEquidistant = function() {
        return ki(Da);
      }).raw = Da;
      var Fa = Dn(function(t) {
        return 1 / t;
      }, Math.atan);
      (c.geo.gnomonic = function() {
        return Ie(Fa);
      }).raw = Fa;
      function Sr(t, e) {
        return [t, Math.log(Math.tan(lt / 4 + e / 2))];
      }
      Sr.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - Tt];
      };
      function qa(t) {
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
        return qa(Sr);
      }).raw = Sr;
      var Ia = Dn(function() {
        return 1;
      }, Math.asin);
      (c.geo.orthographic = function() {
        return Ie(Ia);
      }).raw = Ia;
      var $a = Dn(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (c.geo.stereographic = function() {
        return Ie($a);
      }).raw = $a;
      function Li(t, e) {
        return [Math.log(Math.tan(lt / 4 + e / 2)), -t];
      }
      Li.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - Tt];
      }, (c.geo.transverseMercator = function() {
        var t = qa(Li), e = t.center, n = t.rotate;
        return t.center = function(r) {
          return r ? e([-r[1], r[0]]) : (r = e(), [r[1], -r[0]]);
        }, t.rotate = function(r) {
          return r ? n([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = n(), [r[0], r[1], r[2] - 90]);
        }, n([0, 0, 90]);
      }).raw = Li, c.geom = {};
      function yn(t) {
        return t[0];
      }
      function Fn(t) {
        return t[1];
      }
      c.geom.hull = function(t) {
        var e = yn, n = Fn;
        if (arguments.length) return r(t);
        function r(i) {
          if (i.length < 3) return [];
          var o = Ct(e), u = Ct(n), a, s = i.length, l = [], f = [];
          for (a = 0; a < s; a++)
            l.push([+o.call(this, i[a], a), +u.call(this, i[a], a), a]);
          for (l.sort(cl), a = 0; a < s; a++) f.push([l[a][0], -l[a][1]]);
          var h = Oa(l), d = Oa(f), m = d[0] === h[0], w = d[d.length - 1] === h[h.length - 1], p = [];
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
      function Oa(t) {
        for (var e = t.length, n = [0, 1], r = 2, i = 2; i < e; i++) {
          for (; r > 1 && ii(t[n[r - 2]], t[n[r - 1]], t[i]) <= 0; ) --r;
          n[r++] = i;
        }
        return n.slice(0, r);
      }
      function cl(t, e) {
        return t[0] - e[0] || t[1] - e[1];
      }
      c.geom.polygon = function(t) {
        return cn(t, Cr), t;
      };
      var Cr = c.geom.polygon.prototype = [];
      Cr.area = function() {
        for (var t = -1, e = this.length, n, r = this[e - 1], i = 0; ++t < e; )
          n = r, r = this[t], i += n[1] * r[0] - n[0] * r[1];
        return i * 0.5;
      }, Cr.centroid = function(t) {
        var e = -1, n = this.length, r = 0, i = 0, o, u = this[n - 1], a;
        for (arguments.length || (t = -1 / (6 * this.area())); ++e < n; )
          o = u, u = this[e], a = o[0] * u[1] - u[0] * o[1], r += (o[0] + u[0]) * a, i += (o[1] + u[1]) * a;
        return [r * t, i * t];
      }, Cr.clip = function(t) {
        for (var e, n = Ba(t), r = -1, i = this.length - Ba(this), o, u, a = this[i - 1], s, l, f; ++r < i; ) {
          for (e = t.slice(), t.length = 0, s = this[r], l = e[(u = e.length - n) - 1], o = -1; ++o < u; )
            f = e[o], Pi(f, a, s) ? (Pi(l, a, s) || t.push(Di(l, f, a, s)), t.push(f)) : Pi(l, a, s) && t.push(Di(l, f, a, s)), l = f;
          n && t.push(t[0]), a = s;
        }
        return t;
      };
      function Pi(t, e, n) {
        return (n[0] - e[0]) * (t[1] - e[1]) < (n[1] - e[1]) * (t[0] - e[0]);
      }
      function Di(t, e, n, r) {
        var i = t[0], o = n[0], u = e[0] - i, a = r[0] - o, s = t[1], l = n[1], f = e[1] - s, h = r[1] - l, d = (a * (s - l) - h * (i - o)) / (h * u - a * f);
        return [i + d * u, s + d * f];
      }
      function Ba(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var wn, en, bn, ja = [], Fi, qn, Ua = [];
      function fl() {
        Nr(this), this.edge = this.site = this.circle = null;
      }
      function Ha(t) {
        var e = ja.pop() || new fl();
        return e.site = t, e;
      }
      function qi(t) {
        xn(t), bn.remove(t), ja.push(t), Nr(t);
      }
      function hl(t) {
        var e = t.circle, n = e.x, r = e.cy, i = {
          x: n,
          y: r
        }, o = t.P, u = t.N, a = [t];
        qi(t);
        for (var s = o; s.circle && B(n - s.circle.x) < j && B(r - s.circle.cy) < j; )
          o = s.P, a.unshift(s), qi(s), s = o;
        a.unshift(s), xn(s);
        for (var l = u; l.circle && B(n - l.circle.x) < j && B(r - l.circle.cy) < j; )
          u = l.N, a.push(l), qi(l), l = u;
        a.push(l), xn(l);
        var f = a.length, h;
        for (h = 1; h < f; ++h)
          l = a[h], s = a[h - 1], Er(l.edge, s.site, l.site, i);
        s = a[0], l = a[f - 1], l.edge = In(s.site, l.site, null, i), Mn(s), Mn(l);
      }
      function dl(t) {
        for (var e = t.x, n = t.y, r, i, o, u, a = bn._; a; )
          if (o = Ga(a, n) - e, o > j) a = a.L;
          else if (u = e - pl(a, n), u > j) {
            if (!a.R) {
              r = a;
              break;
            }
            a = a.R;
          } else {
            o > -j ? (r = a.P, i = a) : u > -j ? (r = a, i = a.N) : r = i = a;
            break;
          }
        var s = Ha(t);
        if (bn.insert(r, s), !(!r && !i)) {
          if (r === i) {
            xn(r), i = Ha(r.site), bn.insert(s, i), s.edge = i.edge = In(r.site, s.site), Mn(r), Mn(i);
            return;
          }
          if (!i) {
            s.edge = In(r.site, s.site);
            return;
          }
          xn(r), xn(i);
          var l = r.site, f = l.x, h = l.y, d = t.x - f, m = t.y - h, w = i.site, p = w.x - f, g = w.y - h, v = 2 * (d * g - m * p), b = d * d + m * m, _ = p * p + g * g, y = {
            x: (g * b - m * _) / v + f,
            y: (d * _ - p * b) / v + h
          };
          Er(i.edge, l, w, y), s.edge = In(l, t, null, y), i.edge = In(t, w, null, y), Mn(r), Mn(i);
        }
      }
      function Ga(t, e) {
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
      function pl(t, e) {
        var n = t.N;
        if (n) return Ga(n, e);
        var r = t.site;
        return r.y === e ? r.x : 1 / 0;
      }
      function Ya(t) {
        this.site = t, this.edges = [];
      }
      Ya.prototype.prepare = function() {
        for (var t = this.edges, e = t.length, n; e--; )
          n = t[e].edge, (!n.b || !n.a) && t.splice(e, 1);
        return t.sort(Va), t.length;
      };
      function gl(t) {
        for (var e = t[0][0], n = t[1][0], r = t[0][1], i = t[1][1], o, u, a, s, l = en, f = l.length, h, d, m, w, p, g; f--; )
          if (h = l[f], !(!h || !h.prepare()))
            for (m = h.edges, w = m.length, d = 0; d < w; )
              g = m[d].end(), a = g.x, s = g.y, p = m[++d % w].start(), o = p.x, u = p.y, (B(a - o) > j || B(s - u) > j) && (m.splice(d, 0, new Ar(yl(h.site, g, B(a - e) < j && i - s > j ? {
                x: e,
                y: B(o - e) < j ? u : i
              } : B(s - i) < j && n - a > j ? {
                x: B(u - i) < j ? o : n,
                y: i
              } : B(a - n) < j && s - r > j ? {
                x: n,
                y: B(o - n) < j ? u : r
              } : B(s - r) < j && a - e > j ? {
                x: B(u - r) < j ? o : e,
                y: r
              } : null), h.site, null)), ++w);
      }
      function Va(t, e) {
        return e.angle - t.angle;
      }
      function ml() {
        Nr(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function Mn(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var r = e.site, i = t.site, o = n.site;
          if (r !== o) {
            var u = i.x, a = i.y, s = r.x - u, l = r.y - a, f = o.x - u, g = o.y - a, h = 2 * (s * g - l * f);
            if (!(h >= -Wn)) {
              var d = s * s + l * l, m = f * f + g * g, w = (g * d - l * m) / h, p = (s * m - f * d) / h, g = p + a, v = Ua.pop() || new ml();
              v.arc = t, v.site = i, v.x = w + u, v.y = g + Math.sqrt(w * w + p * p), v.cy = g, t.circle = v;
              for (var b = null, _ = qn._; _; )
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
              qn.insert(b, v), b || (Fi = v);
            }
          }
        }
      }
      function xn(t) {
        var e = t.circle;
        e && (e.P || (Fi = e.N), qn.remove(e), Ua.push(e), Nr(e), t.circle = null);
      }
      function vl(t) {
        for (var e = wn, n = ga(t[0][0], t[0][1], t[1][0], t[1][1]), r = e.length, i; r--; )
          i = e[r], (!_l(i, t) || !n(i) || B(i.a.x - i.b.x) < j && B(i.a.y - i.b.y) < j) && (i.a = i.b = null, e.splice(r, 1));
      }
      function _l(t, e) {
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
      function Xa(t, e) {
        this.l = t, this.r = e, this.a = this.b = null;
      }
      function In(t, e, n, r) {
        var i = new Xa(t, e);
        return wn.push(i), n && Er(i, t, e, n), r && Er(i, e, t, r), en[t.i].edges.push(new Ar(i, t, e)), en[e.i].edges.push(new Ar(i, e, t)), i;
      }
      function yl(t, e, n) {
        var r = new Xa(t, null);
        return r.a = e, r.b = n, wn.push(r), r;
      }
      function Er(t, e, n, r) {
        !t.a && !t.b ? (t.a = r, t.l = e, t.r = n) : t.l === n ? t.b = r : t.a = r;
      }
      function Ar(t, e, n) {
        var r = t.a, i = t.b;
        this.edge = t, this.site = e, this.angle = n ? Math.atan2(n.y - e.y, n.x - e.x) : t.l === e ? Math.atan2(i.x - r.x, r.y - i.y) : Math.atan2(r.x - i.x, i.y - r.y);
      }
      Ar.prototype = {
        start: function() {
          return this.edge.l === this.site ? this.edge.a : this.edge.b;
        },
        end: function() {
          return this.edge.l === this.site ? this.edge.b : this.edge.a;
        }
      };
      function Ii() {
        this._ = null;
      }
      function Nr(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      Ii.prototype = {
        insert: function(t, e) {
          var n, r, i;
          if (t) {
            if (e.P = t, e.N = t.N, t.N && (t.N.P = e), t.N = e, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = e;
            } else
              t.R = e;
            n = t;
          } else this._ ? (t = Wa(this._), e.P = null, e.N = t, t.P = t.L = e, n = t) : (e.P = e.N = null, this._ = e, n = null);
          for (e.L = e.R = null, e.U = n, e.C = !0, t = e; n && n.C; )
            r = n.U, n === r.L ? (i = r.R, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.R && ($n(this, n), t = n, n = t.U), n.C = !1, r.C = !0, On(this, r))) : (i = r.L, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.L && (On(this, n), t = n, n = t.U), n.C = !1, r.C = !0, $n(this, r))), n = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var e = t.U, n, r = t.L, i = t.R, o, u;
          if (r ? i ? o = Wa(i) : o = r : o = i, e ? e.L === t ? e.L = o : e.R = o : this._ = o, r && i ? (u = o.C, o.C = t.C, o.L = r, r.U = o, o !== i ? (e = o.U, o.U = t.U, t = o.R, e.L = t, o.R = i, i.U = o) : (o.U = e, e = o, t = o.R)) : (u = t.C, t = o), t && (t.U = e), !u) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === e.L) {
                if (n = e.R, n.C && (n.C = !1, e.C = !0, $n(this, e), n = e.R), n.L && n.L.C || n.R && n.R.C) {
                  (!n.R || !n.R.C) && (n.L.C = !1, n.C = !0, On(this, n), n = e.R), n.C = e.C, e.C = n.R.C = !1, $n(this, e), t = this._;
                  break;
                }
              } else if (n = e.L, n.C && (n.C = !1, e.C = !0, On(this, e), n = e.L), n.L && n.L.C || n.R && n.R.C) {
                (!n.L || !n.L.C) && (n.R.C = !1, n.C = !0, $n(this, n), n = e.L), n.C = e.C, e.C = n.L.C = !1, On(this, e), t = this._;
                break;
              }
              n.C = !0, t = e, e = e.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function $n(t, e) {
        var n = e, r = e.R, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.R = r.L, n.R && (n.R.U = n), r.L = n;
      }
      function On(t, e) {
        var n = e, r = e.L, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.L = r.R, n.L && (n.L.U = n), r.R = n;
      }
      function Wa(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function $i(t, e) {
        var n = t.sort(wl).pop(), r, i, o;
        for (wn = [], en = new Array(t.length), bn = new Ii(), qn = new Ii(); ; )
          if (o = Fi, n && (!o || n.y < o.y || n.y === o.y && n.x < o.x))
            (n.x !== r || n.y !== i) && (en[n.i] = new Ya(n), dl(n), r = n.x, i = n.y), n = t.pop();
          else if (o)
            hl(o.arc);
          else
            break;
        e && (vl(e), gl(e));
        var u = {
          cells: en,
          edges: wn
        };
        return bn = qn = wn = en = null, u;
      }
      function wl(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      c.geom.voronoi = function(t) {
        var e = yn, n = Fn, r = e, i = n, o = zr;
        if (t) return u(t);
        function u(s) {
          var l = new Array(s.length), f = o[0][0], h = o[0][1], d = o[1][0], m = o[1][1];
          return $i(a(s), o).cells.forEach(function(w, p) {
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
              x: Math.round(r(l, f) / j) * j,
              y: Math.round(i(l, f) / j) * j,
              i: f
            };
          });
        }
        return u.links = function(s) {
          return $i(a(s)).edges.filter(function(l) {
            return l.l && l.r;
          }).map(function(l) {
            return {
              source: s[l.l.i],
              target: s[l.r.i]
            };
          });
        }, u.triangles = function(s) {
          var l = [];
          return $i(a(s)).cells.forEach(function(f, h) {
            for (var d = f.site, m = f.edges.sort(Va), w = -1, p = m.length, g, v = m[p - 1].edge, b = v.l === d ? v.r : v.l; ++w < p; )
              g = b, v = m[w].edge, b = v.l === d ? v.r : v.l, h < g.i && h < b.i && bl(d, g, b) < 0 && l.push([s[h], s[g.i], s[b.i]]);
          }), l;
        }, u.x = function(s) {
          return arguments.length ? (r = Ct(e = s), u) : e;
        }, u.y = function(s) {
          return arguments.length ? (i = Ct(n = s), u) : n;
        }, u.clipExtent = function(s) {
          return arguments.length ? (o = s ?? zr, u) : o === zr ? null : o;
        }, u.size = function(s) {
          return arguments.length ? u.clipExtent(s && [[0, 0], s]) : o === zr ? null : o && o[1];
        }, u;
      };
      var zr = [[-1e6, -1e6], [1e6, 1e6]];
      function bl(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      c.geom.delaunay = function(t) {
        return c.geom.voronoi().triangles(t);
      }, c.geom.quadtree = function(t, e, n, r, i) {
        var o = yn, u = Fn, a;
        if (a = arguments.length)
          return o = Ml, u = xl, a === 3 && (i = n, r = e, n = e = 0), s(t);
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
          function z(D, q, A, T, P, N, L, G) {
            if (!(isNaN(A) || isNaN(T)))
              if (D.leaf) {
                var nt = D.x, ct = D.y;
                if (nt != null)
                  if (B(nt - A) + B(ct - T) < 0.01)
                    R(D, q, A, T, P, N, L, G);
                  else {
                    var Mt = D.point;
                    D.x = D.y = D.point = null, R(D, Mt, nt, ct, P, N, L, G), R(D, q, A, T, P, N, L, G);
                  }
                else
                  D.x = A, D.y = T, D.point = q;
              } else
                R(D, q, A, T, P, N, L, G);
          }
          function R(D, q, A, T, P, N, L, G) {
            var nt = (P + L) * 0.5, ct = (N + G) * 0.5, Mt = A >= nt, Et = T >= ct, jt = Et << 1 | Mt;
            D.leaf = !1, D = D.nodes[jt] || (D.nodes[jt] = Za()), Mt ? P = nt : L = nt, Et ? N = ct : G = ct, z(D, q, A, T, P, N, L, G);
          }
          var O = Za();
          if (O.add = function(D) {
            z(O, D, +h(D, ++p), +d(D, p), v, b, _, y);
          }, O.visit = function(D) {
            Bn(D, O, v, b, _, y);
          }, O.find = function(D) {
            return kl(O, D[0], D[1], v, b, _, y);
          }, p = -1, e == null) {
            for (; ++p < g; )
              z(O, l[p], m[p], w[p], v, b, _, y);
            --p;
          } else l.forEach(O.add);
          return m = w = l = f = null, O;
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
      function Ml(t) {
        return t.x;
      }
      function xl(t) {
        return t.y;
      }
      function Za() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function Bn(t, e, n, r, i, o) {
        if (!t(e, n, r, i, o)) {
          var u = (n + i) * 0.5, a = (r + o) * 0.5, s = e.nodes;
          s[0] && Bn(t, s[0], n, r, u, a), s[1] && Bn(t, s[1], u, r, i, a), s[2] && Bn(t, s[2], n, a, u, o), s[3] && Bn(t, s[3], u, a, i, o);
        }
      }
      function kl(t, e, n, r, i, o, u) {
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
      c.interpolateRgb = Oi;
      function Oi(t, e) {
        t = c.rgb(t), e = c.rgb(e);
        var n = t.r, r = t.g, i = t.b, o = e.r - n, u = e.g - r, a = e.b - i;
        return function(s) {
          return "#" + pn(Math.round(n + o * s)) + pn(Math.round(r + u * s)) + pn(Math.round(i + a * s));
        };
      }
      c.interpolateObject = Qa;
      function Qa(t, e) {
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
      c.interpolateNumber = Ae;
      function Ae(t, e) {
        return t = +t, e = +e, function(n) {
          return t * (1 - n) + e * n;
        };
      }
      c.interpolateString = Ja;
      function Ja(t, e) {
        var n = Bi.lastIndex = ji.lastIndex = 0, r, i, o, u = -1, a = [], s = [];
        for (t = t + "", e = e + ""; (r = Bi.exec(t)) && (i = ji.exec(e)); )
          (o = i.index) > n && (o = e.slice(n, o), a[u] ? a[u] += o : a[++u] = o), (r = r[0]) === (i = i[0]) ? a[u] ? a[u] += i : a[++u] = i : (a[++u] = null, s.push({
            i: u,
            x: Ae(r, i)
          })), n = ji.lastIndex;
        return n < e.length && (o = e.slice(n), a[u] ? a[u] += o : a[++u] = o), a.length < 2 ? s[0] ? (e = s[0].x, function(l) {
          return e(l) + "";
        }) : function() {
          return e;
        } : (e = s.length, function(l) {
          for (var f = 0, h; f < e; ++f) a[(h = s[f]).i] = h.x(l);
          return a.join("");
        });
      }
      var Bi = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, ji = new RegExp(Bi.source, "g");
      c.interpolate = nn;
      function nn(t, e) {
        for (var n = c.interpolators.length, r; --n >= 0 && !(r = c.interpolators[n](t, e)); ) ;
        return r;
      }
      c.interpolators = [function(t, e) {
        var n = typeof e;
        return (n === "string" ? tr.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? Oi : Ja : e instanceof Xe ? Oi : Array.isArray(e) ? Tr : n === "object" && isNaN(e) ? Qa : Ae)(t, e);
      }], c.interpolateArray = Tr;
      function Tr(t, e) {
        var n = [], r = [], i = t.length, o = e.length, u = Math.min(t.length, e.length), a;
        for (a = 0; a < u; ++a) n.push(nn(t[a], e[a]));
        for (; a < i; ++a) r[a] = t[a];
        for (; a < o; ++a) r[a] = e[a];
        return function(s) {
          for (a = 0; a < u; ++a) r[a] = n[a](s);
          return r;
        };
      }
      var Ka = function() {
        return Y;
      }, Sl = c.map({
        linear: Ka,
        poly: Tl,
        quad: function() {
          return Al;
        },
        cubic: function() {
          return Nl;
        },
        sin: function() {
          return Rl;
        },
        exp: function() {
          return Ll;
        },
        circle: function() {
          return Pl;
        },
        elastic: Dl,
        back: Fl,
        bounce: function() {
          return ql;
        }
      }), Cl = c.map({
        in: Y,
        out: tu,
        "in-out": eu,
        "out-in": function(t) {
          return eu(tu(t));
        }
      });
      c.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, r = e >= 0 ? t.slice(e + 1) : "in";
        return n = Sl.get(n) || Ka, r = Cl.get(r) || Y, El(r(n.apply(null, E.call(arguments, 1))));
      };
      function El(t) {
        return function(e) {
          return e <= 0 ? 0 : e >= 1 ? 1 : t(e);
        };
      }
      function tu(t) {
        return function(e) {
          return 1 - t(1 - e);
        };
      }
      function eu(t) {
        return function(e) {
          return 0.5 * (e < 0.5 ? t(2 * e) : 2 - t(2 - 2 * e));
        };
      }
      function Al(t) {
        return t * t;
      }
      function Nl(t) {
        return t * t * t;
      }
      function zl(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var e = t * t, n = e * t;
        return 4 * (t < 0.5 ? n : 3 * (t - e) + n - 0.75);
      }
      function Tl(t) {
        return function(e) {
          return Math.pow(e, t);
        };
      }
      function Rl(t) {
        return 1 - Math.cos(t * Tt);
      }
      function Ll(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function Pl(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function Dl(t, e) {
        var n;
        return arguments.length < 2 && (e = 0.45), arguments.length ? n = e / Qt * Math.asin(1 / t) : (t = 1, n = e / 4), function(r) {
          return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - n) * Qt / e);
        };
      }
      function Fl(t) {
        return t || (t = 1.70158), function(e) {
          return e * e * ((t + 1) * e - t);
        };
      }
      function ql(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      c.interpolateHcl = Il;
      function Il(t, e) {
        t = c.hcl(t), e = c.hcl(e);
        var n = t.h, r = t.c, i = t.l, o = e.h - n, u = e.c - r, a = e.l - i;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.c : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return ci(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      c.interpolateHsl = $l;
      function $l(t, e) {
        t = c.hsl(t), e = c.hsl(e);
        var n = t.h, r = t.s, i = t.l, o = e.h - n, u = e.s - r, a = e.l - i;
        return isNaN(u) && (u = 0, r = isNaN(r) ? e.s : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(s) {
          return si(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      c.interpolateLab = Ol;
      function Ol(t, e) {
        t = c.lab(t), e = c.lab(e);
        var n = t.l, r = t.a, i = t.b, o = e.l - n, u = e.a - r, a = e.b - i;
        return function(s) {
          return jo(n + o * s, r + u * s, i + a * s) + "";
        };
      }
      c.interpolateRound = nu;
      function nu(t, e) {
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
          return new ru(r ? r.matrix : jl);
        })(t);
      };
      function ru(t) {
        var e = [t.a, t.b], n = [t.c, t.d], r = ou(e), i = iu(e, n), o = ou(Bl(n, e, -i)) || 0;
        e[0] * n[1] < n[0] * e[1] && (e[0] *= -1, e[1] *= -1, r *= -1, i *= -1), this.rotate = (r ? Math.atan2(e[1], e[0]) : Math.atan2(-n[0], n[1])) * Nt, this.translate = [t.e, t.f], this.scale = [r, o], this.skew = o ? Math.atan2(i, o) * Nt : 0;
      }
      ru.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function iu(t, e) {
        return t[0] * e[0] + t[1] * e[1];
      }
      function ou(t) {
        var e = Math.sqrt(iu(t, t));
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
      c.interpolateTransform = au;
      function kn(t) {
        return t.length ? t.pop() + "," : "";
      }
      function Ul(t, e, n, r) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var i = n.push("translate(", null, ",", null, ")");
          r.push({
            i: i - 4,
            x: Ae(t[0], e[0])
          }, {
            i: i - 2,
            x: Ae(t[1], e[1])
          });
        } else (e[0] || e[1]) && n.push("translate(" + e + ")");
      }
      function Hl(t, e, n, r) {
        t !== e ? (t - e > 180 ? e += 360 : e - t > 180 && (t += 360), r.push({
          i: n.push(kn(n) + "rotate(", null, ")") - 2,
          x: Ae(t, e)
        })) : e && n.push(kn(n) + "rotate(" + e + ")");
      }
      function Gl(t, e, n, r) {
        t !== e ? r.push({
          i: n.push(kn(n) + "skewX(", null, ")") - 2,
          x: Ae(t, e)
        }) : e && n.push(kn(n) + "skewX(" + e + ")");
      }
      function Yl(t, e, n, r) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var i = n.push(kn(n) + "scale(", null, ",", null, ")");
          r.push({
            i: i - 4,
            x: Ae(t[0], e[0])
          }, {
            i: i - 2,
            x: Ae(t[1], e[1])
          });
        } else (e[0] !== 1 || e[1] !== 1) && n.push(kn(n) + "scale(" + e + ")");
      }
      function au(t, e) {
        var n = [], r = [];
        return t = c.transform(t), e = c.transform(e), Ul(t.translate, e.translate, n, r), Hl(t.rotate, e.rotate, n, r), Gl(t.skew, e.skew, n, r), Yl(t.scale, e.scale, n, r), t = e = null, function(i) {
          for (var o = -1, u = r.length, a; ++o < u; ) n[(a = r[o]).i] = a.x(i);
          return n.join("");
        };
      }
      function Vl(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return (n - t) / e;
        };
      }
      function Xl(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return Math.max(0, Math.min(1, (n - t) / e));
        };
      }
      c.layout = {}, c.layout.bundle = function() {
        return function(t) {
          for (var e = [], n = -1, r = t.length; ++n < r; ) e.push(Wl(t[n]));
          return e;
        };
      };
      function Wl(t) {
        for (var e = t.source, n = t.target, r = Zl(e, n), i = [e]; e !== r; )
          e = e.parent, i.push(e);
        for (var o = i.length; n !== r; )
          i.splice(o, 0, n), n = n.parent;
        return i;
      }
      function uu(t) {
        for (var e = [], n = t.parent; n != null; )
          e.push(t), t = n, n = n.parent;
        return e.push(t), e;
      }
      function Zl(t, e) {
        if (t === e) return t;
        for (var n = uu(t), r = uu(e), i = n.pop(), o = r.pop(), u = null; i === o; )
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
          for (u && m.sort(function(O, D) {
            return u(d[O], d[D]);
          }), a && w.forEach(function(O, D) {
            O.sort(function(q, A) {
              return a(r[D][q], r[D][A]);
            });
          }), p = (Qt - o * i) / p, g = 0, b = -1; ++b < i; ) {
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
        var t = {}, e = c.dispatch("start", "tick", "end"), n, r = [1, 1], i, o, u = 0.9, a = ec, s = nc, l = -30, f = rc, h = 0.1, d = 0.64, m = [], w = [], p, g, v;
        function b(y) {
          return function(C, S, k, x) {
            if (C.point !== y) {
              var z = C.cx - y.x, R = C.cy - y.y, O = x - S, D = z * z + R * R;
              if (O * O / d < D) {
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
          var y = m.length, C = w.length, S, k, x, z, R, O, D, q, A;
          for (k = 0; k < C; ++k)
            x = w[k], z = x.source, R = x.target, q = R.x - z.x, A = R.y - z.y, (O = q * q + A * A) && (O = o * g[k] * ((O = Math.sqrt(O)) - p[k]) / O, q *= O, A *= O, R.x -= q * (D = z.weight + R.weight ? z.weight / (z.weight + R.weight) : 0.5), R.y -= A * D, z.x += q * (D = 1 - D), z.y += A * D);
          if ((D = o * h) && (q = r[0] / 2, A = r[1] / 2, k = -1, D))
            for (; ++k < y; )
              x = m[k], x.x += (q - x.x) * D, x.y += (A - x.y) * D;
          if (l)
            for (su(S = c.geom.quadtree(m), o, v), k = -1; ++k < y; )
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
          }), n = ar(t.tick)), t) : o;
        }, t.start = function() {
          var y, C = m.length, S = w.length, k = r[0], x = r[1], z, R;
          for (y = 0; y < C; ++y)
            (R = m[y]).index = y, R.weight = 0;
          for (y = 0; y < S; ++y)
            R = w[y], typeof R.source == "number" && (R.source = m[R.source]), typeof R.target == "number" && (R.target = m[R.target]), ++R.source.weight, ++R.target.weight;
          for (y = 0; y < C; ++y)
            R = m[y], isNaN(R.x) && (R.x = O("x", k)), isNaN(R.y) && (R.y = O("y", x)), isNaN(R.px) && (R.px = R.x), isNaN(R.py) && (R.py = R.y);
          if (p = [], typeof a == "function") for (y = 0; y < S; ++y) p[y] = +a.call(this, w[y], y);
          else for (y = 0; y < S; ++y) p[y] = a;
          if (g = [], typeof s == "function") for (y = 0; y < S; ++y) g[y] = +s.call(this, w[y], y);
          else for (y = 0; y < S; ++y) g[y] = s;
          if (v = [], typeof l == "function") for (y = 0; y < C; ++y) v[y] = +l.call(this, m[y], y);
          else for (y = 0; y < C; ++y) v[y] = l;
          function O(D, q) {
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
          if (i || (i = c.behavior.drag().origin(Y).on("dragstart.force", Ql).on("drag.force", _).on("dragend.force", Jl)), !arguments.length) return i;
          this.on("mouseover.force", Kl).on("mouseout.force", tc).call(i);
        };
        function _(y) {
          y.px = c.event.x, y.py = c.event.y, t.resume();
        }
        return c.rebind(t, e, "on");
      };
      function Ql(t) {
        t.fixed |= 2;
      }
      function Jl(t) {
        t.fixed &= -7;
      }
      function Kl(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function tc(t) {
        t.fixed &= -5;
      }
      function su(t, e, n) {
        var r = 0, i = 0;
        if (t.charge = 0, !t.leaf)
          for (var o = t.nodes, u = o.length, a = -1, s; ++a < u; )
            s = o[a], s != null && (su(s, e, n), t.charge += s.charge, r += s.charge * s.cx, i += s.charge * s.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var l = e * n[t.point.index];
          t.charge += t.pointCharge = l, r += l * t.point.x, i += l * t.point.y;
        }
        t.cx = r / t.charge, t.cy = i / t.charge;
      }
      var ec = 20, nc = 1, rc = 1 / 0;
      c.layout.hierarchy = function() {
        var t = ac, e = ic, n = oc;
        function r(i) {
          var o = [i], u = [], a;
          for (i.depth = 0; (a = o.pop()) != null; )
            if (u.push(a), (l = e.call(r, a, a.depth)) && (s = l.length)) {
              for (var s, l, f; --s >= 0; )
                o.push(f = l[s]), f.parent = a, f.depth = a.depth + 1;
              n && (a.value = 0), a.children = l;
            } else
              n && (a.value = +n.call(r, a, a.depth) || 0), delete a.children;
          return _e(i, function(h) {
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
          return n && (Un(i, function(o) {
            o.children && (o.value = 0);
          }), _e(i, function(o) {
            var u;
            o.children || (o.value = +n.call(r, o, o.depth) || 0), (u = o.parent) && (u.value += o.value);
          })), i;
        }, r;
      };
      function jn(t, e) {
        return c.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = uc, t;
      }
      function Un(t, e) {
        for (var n = [t]; (t = n.pop()) != null; )
          if (e(t), (i = t.children) && (r = i.length))
            for (var r, i; --r >= 0; ) n.push(i[r]);
      }
      function _e(t, e) {
        for (var n = [t], r = []; (t = n.pop()) != null; )
          if (r.push(t), (u = t.children) && (o = u.length))
            for (var i = -1, o, u; ++i < o; ) n.push(u[i]);
        for (; (t = r.pop()) != null; )
          e(t);
      }
      function ic(t) {
        return t.children;
      }
      function oc(t) {
        return t.value;
      }
      function ac(t, e) {
        return e.value - t.value;
      }
      function uc(t) {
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
        }, jn(i, t);
      }, c.layout.pie = function() {
        var t = Number, e = lu, n = 0, r = Qt, i = 0;
        function o(u) {
          var a = u.length, s = u.map(function(b, _) {
            return +t.call(o, b, _);
          }), l = +(typeof n == "function" ? n.apply(this, arguments) : n), f = (typeof r == "function" ? r.apply(this, arguments) : r) - l, h = Math.min(Math.abs(f) / a, +(typeof i == "function" ? i.apply(this, arguments) : i)), d = h * (f < 0 ? -1 : 1), m = c.sum(s), w = m ? (f - a * d) / m : 0, p = c.range(a), g = [], v;
          return e != null && p.sort(e === lu ? function(b, _) {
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
      var lu = {};
      c.layout.stack = function() {
        var t = Y, e = Ui, n = Hi, r = cc, i = sc, o = lc;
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
          return arguments.length ? (e = typeof a == "function" ? a : fc.get(a) || Ui, u) : e;
        }, u.offset = function(a) {
          return arguments.length ? (n = typeof a == "function" ? a : hc.get(a) || Hi, u) : n;
        }, u.x = function(a) {
          return arguments.length ? (i = a, u) : i;
        }, u.y = function(a) {
          return arguments.length ? (o = a, u) : o;
        }, u.out = function(a) {
          return arguments.length ? (r = a, u) : r;
        }, u;
      };
      function sc(t) {
        return t.x;
      }
      function lc(t) {
        return t.y;
      }
      function cc(t, e, n) {
        t.y0 = e, t.y = n;
      }
      var fc = c.map({
        "inside-out": function(t) {
          var e = t.length, n, r, i = t.map(dc), o = t.map(pc), u = c.range(e).sort(function(h, d) {
            return i[h] - i[d];
          }), a = 0, s = 0, l = [], f = [];
          for (n = 0; n < e; ++n)
            r = u[n], a < s ? (a += o[r], l.push(r)) : (s += o[r], f.push(r));
          return f.reverse().concat(l);
        },
        reverse: function(t) {
          return c.range(t.length).reverse();
        },
        default: Ui
      }), hc = c.map({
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
        zero: Hi
      });
      function Ui(t) {
        return c.range(t.length);
      }
      function Hi(t) {
        for (var e = -1, n = t[0].length, r = []; ++e < n; ) r[e] = 0;
        return r;
      }
      function dc(t) {
        for (var e = 1, n = 0, r = t[0][1], i, o = t.length; e < o; ++e)
          (i = t[e][1]) > r && (n = e, r = i);
        return n;
      }
      function pc(t) {
        return t.reduce(gc, 0);
      }
      function gc(t, e) {
        return t + e[1];
      }
      c.layout.histogram = function() {
        var t = !0, e = Number, n = vc, r = mc;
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
            return cu(u, o);
          } : Ct(o), i) : r;
        }, i.frequency = function(o) {
          return arguments.length ? (t = !!o, i) : t;
        }, i;
      };
      function mc(t, e) {
        return cu(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function cu(t, e) {
        for (var n = -1, r = +t[0], i = (t[1] - r) / e, o = []; ++n <= e; ) o[n] = i * n + r;
        return o;
      }
      function vc(t) {
        return [c.min(t), c.max(t)];
      }
      c.layout.pack = function() {
        var t = c.layout.hierarchy().sort(_c), e = 0, n = [1, 1], r;
        function i(o, u) {
          var a = t.call(this, o, u), s = a[0], l = n[0], f = n[1], h = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
            return r;
          };
          if (s.x = s.y = 0, _e(s, function(m) {
            m.r = +h(m.value);
          }), _e(s, du), e) {
            var d = e * (r ? 1 : Math.max(2 * s.r / l, 2 * s.r / f)) / 2;
            _e(s, function(m) {
              m.r += d;
            }), _e(s, du), _e(s, function(m) {
              m.r -= d;
            });
          }
          return pu(s, l / 2, f / 2, r ? 1 : 1 / Math.max(2 * s.r / l, 2 * s.r / f)), a;
        }
        return i.size = function(o) {
          return arguments.length ? (n = o, i) : n;
        }, i.radius = function(o) {
          return arguments.length ? (r = o == null || typeof o == "function" ? o : +o, i) : r;
        }, i.padding = function(o) {
          return arguments.length ? (e = +o, i) : e;
        }, jn(i, t);
      };
      function _c(t, e) {
        return t.value - e.value;
      }
      function Gi(t, e) {
        var n = t._pack_next;
        t._pack_next = e, e._pack_prev = t, e._pack_next = n, n._pack_prev = e;
      }
      function fu(t, e) {
        t._pack_next = e, e._pack_prev = t;
      }
      function hu(t, e) {
        var n = e.x - t.x, r = e.y - t.y, i = t.r + e.r;
        return 0.999 * i * i > n * n + r * r;
      }
      function du(t) {
        if (!(e = t.children) || !(d = e.length)) return;
        var e, n = 1 / 0, r = -1 / 0, i = 1 / 0, o = -1 / 0, u, a, s, l, f, h, d;
        function m(y) {
          n = Math.min(y.x - y.r, n), r = Math.max(y.x + y.r, r), i = Math.min(y.y - y.r, i), o = Math.max(y.y + y.r, o);
        }
        if (e.forEach(yc), u = e[0], u.x = -u.r, u.y = 0, m(u), d > 1 && (a = e[1], a.x = a.r, a.y = 0, m(a), d > 2))
          for (s = e[2], gu(u, a, s), m(s), Gi(u, s), u._pack_prev = s, Gi(s, a), a = u._pack_next, l = 3; l < d; l++) {
            gu(u, a, s = e[l]);
            var w = 0, p = 1, g = 1;
            for (f = a._pack_next; f !== a; f = f._pack_next, p++)
              if (hu(f, s)) {
                w = 1;
                break;
              }
            if (w == 1)
              for (h = u._pack_prev; h !== f._pack_prev && !hu(h, s); h = h._pack_prev, g++)
                ;
            w ? (p < g || p == g && a.r < u.r ? fu(u, a = f) : fu(u = h, a), l--) : (Gi(u, s), a = s, m(s));
          }
        var v = (n + r) / 2, b = (i + o) / 2, _ = 0;
        for (l = 0; l < d; l++)
          s = e[l], s.x -= v, s.y -= b, _ = Math.max(_, s.r + Math.sqrt(s.x * s.x + s.y * s.y));
        t.r = _, e.forEach(wc);
      }
      function yc(t) {
        t._pack_next = t._pack_prev = t;
      }
      function wc(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function pu(t, e, n, r) {
        var i = t.children;
        if (t.x = e += r * t.x, t.y = n += r * t.y, t.r *= r, i)
          for (var o = -1, u = i.length; ++o < u; ) pu(i[o], e, n, r);
      }
      function gu(t, e, n) {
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
        var t = c.layout.hierarchy().sort(null).value(null), e = mu, n = [1, 1], r = null;
        function i(f, h) {
          var d = t.call(this, f, h), m = d[0], w = o(m);
          if (_e(w, u), w.parent.m = -w.z, Un(w, a), r) Un(m, l);
          else {
            var p = m, g = m, v = m;
            Un(m, function(C) {
              C.x < p.x && (p = C), C.x > g.x && (g = C), C.depth > v.depth && (v = C);
            });
            var b = e(p, g) / 2 - p.x, _ = n[0] / (g.x + e(g, p) / 2 + b), y = n[1] / (v.depth || 1);
            Un(m, function(C) {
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
            Mc(f);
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
            for (var m = f, w = f, p = h, g = m.parent.children[0], v = m.m, b = w.m, _ = p.m, y = g.m, C; p = Vi(p), m = Yi(m), p && m; )
              g = Yi(g), w = Vi(w), w.a = f, C = p.z + _ - m.z - v + e(p._, m._), C > 0 && (bc(xc(p, f, d), f, C), v += C, b += C), _ += p.m, v += m.m, y += g.m, b += w.m;
            p && !Vi(w) && (w.t = p, w.m += _ - b), m && !Yi(g) && (g.t = m, g.m += v - y, d = f);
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
        }, jn(i, t);
      };
      function mu(t, e) {
        return t.parent == e.parent ? 1 : 2;
      }
      function Yi(t) {
        var e = t.children;
        return e.length ? e[0] : t.t;
      }
      function Vi(t) {
        var e = t.children, n;
        return (n = e.length) ? e[n - 1] : t.t;
      }
      function bc(t, e, n) {
        var r = n / (e.i - t.i);
        e.c -= r, e.s += n, t.c += r, e.z += n, e.m += n;
      }
      function Mc(t) {
        for (var e = 0, n = 0, r = t.children, i = r.length, o; --i >= 0; )
          o = r[i], o.z += e, o.m += e, e += o.s + (n += o.c);
      }
      function xc(t, e, n) {
        return t.a.parent === e.parent ? t.a : n;
      }
      c.layout.cluster = function() {
        var t = c.layout.hierarchy().sort(null).value(null), e = mu, n = [1, 1], r = !1;
        function i(o, u) {
          var a = t.call(this, o, u), s = a[0], l, f = 0;
          _e(s, function(p) {
            var g = p.children;
            g && g.length ? (p.x = Sc(g), p.y = kc(g)) : (p.x = l ? f += e(p, l) : 0, p.y = 0, l = p);
          });
          var h = vu(s), d = _u(s), m = h.x - e(h, d) / 2, w = d.x + e(d, h) / 2;
          return _e(s, r ? function(p) {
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
        }, jn(i, t);
      };
      function kc(t) {
        return 1 + c.max(t, function(e) {
          return e.y;
        });
      }
      function Sc(t) {
        return t.reduce(function(e, n) {
          return e + n.x;
        }, 0) / t.length;
      }
      function vu(t) {
        var e = t.children;
        return e && e.length ? vu(e[0]) : t;
      }
      function _u(t) {
        var e = t.children, n;
        return e && (n = e.length) ? _u(e[n - 1]) : t;
      }
      c.layout.treemap = function() {
        var t = c.layout.hierarchy(), e = Math.round, n = [1, 1], r = null, i = Xi, o = !1, u, a = "squarify", s = 0.5 * (1 + Math.sqrt(5));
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
            return y == null ? Xi(_) : yu(_, typeof y == "number" ? [y, y, y, y] : y);
          }
          function v(_) {
            return yu(_, p);
          }
          var b;
          return i = (r = p) == null ? Xi : (b = typeof p) == "function" ? g : (b === "number" && (p = [p, p, p, p]), v), w;
        }, w.round = function(p) {
          return arguments.length ? (e = p ? Math.round : Number, w) : e != Number;
        }, w.sticky = function(p) {
          return arguments.length ? (o = p, u = null, w) : o;
        }, w.ratio = function(p) {
          return arguments.length ? (s = p, w) : s;
        }, w.mode = function(p) {
          return arguments.length ? (a = p + "", w) : a;
        }, jn(w, t);
      };
      function Xi(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function yu(t, e) {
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
      function Sn(t) {
        var e = t[0], n = t[t.length - 1];
        return e < n ? [e, n] : [n, e];
      }
      function Rr(t) {
        return t.rangeExtent ? t.rangeExtent() : Sn(t.range());
      }
      function Cc(t, e, n, r) {
        var i = n(t[0], t[1]), o = r(e[0], e[1]);
        return function(u) {
          return o(i(u));
        };
      }
      function Lr(t, e) {
        var n = 0, r = t.length - 1, i = t[n], o = t[r], u;
        return o < i && (u = n, n = r, r = u, u = i, i = o, o = u), t[n] = e.floor(i), t[r] = e.ceil(o), t;
      }
      function wu(t) {
        return t ? {
          floor: function(e) {
            return Math.floor(e / t) * t;
          },
          ceil: function(e) {
            return Math.ceil(e / t) * t;
          }
        } : Ec;
      }
      var Ec = {
        floor: Y,
        ceil: Y
      };
      function Ac(t, e, n, r) {
        var i = [], o = [], u = 0, a = Math.min(t.length, e.length) - 1;
        for (t[a] < t[0] && (t = t.slice().reverse(), e = e.slice().reverse()); ++u <= a; )
          i.push(n(t[u - 1], t[u])), o.push(r(e[u - 1], e[u]));
        return function(s) {
          var l = c.bisect(t, s, 1, a) - 1;
          return o[l](i[l](s));
        };
      }
      c.scale.linear = function() {
        return bu([0, 1], [0, 1], nn, !1);
      };
      function bu(t, e, n, r) {
        var i, o;
        function u() {
          var s = Math.min(t.length, e.length) > 2 ? Ac : Cc, l = r ? Xl : Vl;
          return i = s(t, e, l, n), o = s(e, t, l, nn), a;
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
          return a.range(s).interpolate(nu);
        }, a.clamp = function(s) {
          return arguments.length ? (r = s, u()) : r;
        }, a.interpolate = function(s) {
          return arguments.length ? (n = s, u()) : n;
        }, a.ticks = function(s) {
          return Zi(t, s);
        }, a.tickFormat = function(s, l) {
          return Qi(t, s, l);
        }, a.nice = function(s) {
          return Mu(t, s), u();
        }, a.copy = function() {
          return bu(t, e, n, r);
        }, u();
      }
      function Wi(t, e) {
        return c.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function Mu(t, e) {
        return Lr(t, wu(Cn(t, e)[2])), Lr(t, wu(Cn(t, e)[2])), t;
      }
      function Cn(t, e) {
        e == null && (e = 10);
        var n = Sn(t), r = n[1] - n[0], i = Math.pow(10, Math.floor(Math.log(r / e) / Math.LN10)), o = e / r * i;
        return o <= 0.15 ? i *= 10 : o <= 0.35 ? i *= 5 : o <= 0.75 && (i *= 2), n[0] = Math.ceil(n[0] / i) * i, n[1] = Math.floor(n[1] / i) * i + i * 0.5, n[2] = i, n;
      }
      function Zi(t, e) {
        return c.range.apply(c, Cn(t, e));
      }
      function Qi(t, e, n) {
        var r = Cn(t, e);
        if (n) {
          var i = Qo.exec(n);
          if (i.shift(), i[8] === "s") {
            var o = c.formatPrefix(Math.max(B(r[0]), B(r[1])));
            return i[7] || (i[7] = "." + Pr(o.scale(r[2]))), i[8] = "f", n = c.format(i.join("")), function(u) {
              return n(o.scale(u)) + o.symbol;
            };
          }
          i[7] || (i[7] = "." + zc(i[8], r)), n = i.join("");
        } else
          n = ",." + Pr(r[2]) + "f";
        return c.format(n);
      }
      var Nc = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function Pr(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function zc(t, e) {
        var n = Pr(e[2]);
        return t in Nc ? Math.abs(n - Pr(Math.max(B(e[0]), B(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
      }
      c.scale.log = function() {
        return xu(c.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function xu(t, e, n, r) {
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
          var a = Lr(r.map(i), n ? Math : Tc);
          return t.domain(a), r = a.map(o), u;
        }, u.ticks = function() {
          var a = Sn(r), s = [], l = a[0], f = a[1], h = Math.floor(i(l)), d = Math.ceil(i(f)), m = e % 1 ? 2 : e;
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
          if (!arguments.length) return ku;
          arguments.length < 2 ? s = ku : typeof s != "function" && (s = c.format(s));
          var l = Math.max(1, e * a / u.ticks().length);
          return function(f) {
            var h = f / o(Math.round(i(f)));
            return h * e < e - 0.5 && (h *= e), h <= l ? s(f) : "";
          };
        }, u.copy = function() {
          return xu(t.copy(), e, n, r);
        }, Wi(u, t);
      }
      var ku = c.format(".0e"), Tc = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      c.scale.pow = function() {
        return Su(c.scale.linear(), 1, [0, 1]);
      };
      function Su(t, e, n) {
        var r = Dr(e), i = Dr(1 / e);
        function o(u) {
          return t(r(u));
        }
        return o.invert = function(u) {
          return i(t.invert(u));
        }, o.domain = function(u) {
          return arguments.length ? (t.domain((n = u.map(Number)).map(r)), o) : n;
        }, o.ticks = function(u) {
          return Zi(n, u);
        }, o.tickFormat = function(u, a) {
          return Qi(n, u, a);
        }, o.nice = function(u) {
          return o.domain(Mu(n, u));
        }, o.exponent = function(u) {
          return arguments.length ? (r = Dr(e = u), i = Dr(1 / e), t.domain(n.map(r)), o) : e;
        }, o.copy = function() {
          return Su(t.copy(), e, n);
        }, Wi(o, t);
      }
      function Dr(t) {
        return function(e) {
          return e < 0 ? -Math.pow(-e, t) : Math.pow(e, t);
        };
      }
      c.scale.sqrt = function() {
        return c.scale.pow().exponent(0.5);
      }, c.scale.ordinal = function() {
        return Cu([], {
          t: "range",
          a: [[]]
        });
      };
      function Cu(t, e) {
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
          t = [], n = new Lt();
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
          return Sn(e.a[0]);
        }, o.copy = function() {
          return Cu(t, e);
        }, o.domain(t);
      }
      c.scale.category10 = function() {
        return c.scale.ordinal().range(Rc);
      }, c.scale.category20 = function() {
        return c.scale.ordinal().range(Lc);
      }, c.scale.category20b = function() {
        return c.scale.ordinal().range(Pc);
      }, c.scale.category20c = function() {
        return c.scale.ordinal().range(Dc);
      };
      var Rc = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(Jn), Lc = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(Jn), Pc = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(Jn), Dc = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(Jn);
      c.scale.quantile = function() {
        return Eu([], []);
      };
      function Eu(t, e) {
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
          return arguments.length ? (t = o.map(ht).filter(gt).sort(W), r()) : t;
        }, i.range = function(o) {
          return arguments.length ? (e = o, r()) : e;
        }, i.quantiles = function() {
          return n;
        }, i.invertExtent = function(o) {
          return o = e.indexOf(o), o < 0 ? [NaN, NaN] : [o > 0 ? n[o - 1] : t[0], o < n.length ? n[o] : t[t.length - 1]];
        }, i.copy = function() {
          return Eu(t, e);
        }, r();
      }
      c.scale.quantize = function() {
        return Au(0, 1, [0, 1]);
      };
      function Au(t, e, n) {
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
          return Au(t, e, n);
        }, u();
      }
      c.scale.threshold = function() {
        return Nu([0.5], [0, 1]);
      };
      function Nu(t, e) {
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
          return Nu(t, e);
        }, n;
      }
      c.scale.identity = function() {
        return zu([0, 1]);
      };
      function zu(t) {
        function e(n) {
          return +n;
        }
        return e.invert = e, e.domain = e.range = function(n) {
          return arguments.length ? (t = n.map(e), e) : t;
        }, e.ticks = function(n) {
          return Zi(t, n);
        }, e.tickFormat = function(n, r) {
          return Qi(t, n, r);
        }, e.copy = function() {
          return zu(t);
        }, e;
      }
      c.svg = {};
      function Fc() {
        return 0;
      }
      c.svg.arc = function() {
        var t = qc, e = Ic, n = Fc, r = Fr, i = Tu, o = Ru, u = $c;
        function a() {
          var l = Math.max(0, +t.apply(this, arguments)), f = Math.max(0, +e.apply(this, arguments)), h = i.apply(this, arguments) - Tt, d = o.apply(this, arguments) - Tt, m = Math.abs(d - h), w = h > d ? 0 : 1;
          if (f < l && (p = f, f = l, l = p), m >= ws) return s(f, w) + (l ? s(l, 1 - w) : "") + "Z";
          var p, g, v, b, _ = 0, y = 0, C, S, k, x, z, R, O, D, q = [];
          if ((b = (+u.apply(this, arguments) || 0) / 2) && (v = r === Fr ? Math.sqrt(l * l + f * f) : +r.apply(this, arguments), w || (y *= -1), f && (y = Le(v / f * Math.sin(b))), l && (_ = Le(v / l * Math.sin(b)))), f) {
            C = f * Math.cos(h + y), S = f * Math.sin(h + y), k = f * Math.cos(d - y), x = f * Math.sin(d - y);
            var A = Math.abs(d - h - 2 * y) <= lt ? 0 : 1;
            if (y && qr(C, S, k, x) === w ^ A) {
              var T = (h + d) / 2;
              C = f * Math.cos(T), S = f * Math.sin(T), k = x = null;
            }
          } else
            C = S = 0;
          if (l) {
            z = l * Math.cos(d - _), R = l * Math.sin(d - _), O = l * Math.cos(h + _), D = l * Math.sin(h + _);
            var P = Math.abs(h - d + 2 * _) <= lt ? 0 : 1;
            if (_ && qr(z, R, O, D) === 1 - w ^ P) {
              var N = (h + d) / 2;
              z = l * Math.cos(N), R = l * Math.sin(N), O = D = null;
            }
          } else
            z = R = 0;
          if (m > j && (p = Math.min(Math.abs(f - l) / 2, +n.apply(this, arguments))) > 1e-3) {
            g = l < f ^ w ? 0 : 1;
            var L = p, G = p;
            if (m < lt) {
              var nt = O == null ? [z, R] : k == null ? [C, S] : Di([C, S], [O, D], [k, x], [z, R]), ct = C - nt[0], Mt = S - nt[1], Et = k - nt[0], jt = x - nt[1], Yt = 1 / Math.sin(Math.acos((ct * Et + Mt * jt) / (Math.sqrt(ct * ct + Mt * Mt) * Math.sqrt(Et * Et + jt * jt))) / 2), Ut = Math.sqrt(nt[0] * nt[0] + nt[1] * nt[1]);
              G = Math.min(p, (l - Ut) / (Yt - 1)), L = Math.min(p, (f - Ut) / (Yt + 1));
            }
            if (k != null) {
              var Xt = Ir(O == null ? [z, R] : [O, D], [C, S], f, L, w), Bt = Ir([k, x], [z, R], f, L, w);
              p === L ? q.push("M", Xt[0], "A", L, ",", L, " 0 0,", g, " ", Xt[1], "A", f, ",", f, " 0 ", 1 - w ^ qr(Xt[1][0], Xt[1][1], Bt[1][0], Bt[1][1]), ",", w, " ", Bt[1], "A", L, ",", L, " 0 0,", g, " ", Bt[0]) : q.push("M", Xt[0], "A", L, ",", L, " 0 1,", g, " ", Bt[0]);
            } else
              q.push("M", C, ",", S);
            if (O != null) {
              var Wt = Ir([C, S], [O, D], l, -G, w), an = Ir([z, R], k == null ? [C, S] : [k, x], l, -G, w);
              p === G ? q.push("L", an[0], "A", G, ",", G, " 0 0,", g, " ", an[1], "A", l, ",", l, " 0 ", w ^ qr(an[1][0], an[1][1], Wt[1][0], Wt[1][1]), ",", 1 - w, " ", Wt[1], "A", G, ",", G, " 0 0,", g, " ", Wt[0]) : q.push("L", an[0], "A", G, ",", G, " 0 0,", g, " ", Wt[0]);
            } else
              q.push("L", z, ",", R);
          } else
            q.push("M", C, ",", S), k != null && q.push("A", f, ",", f, " 0 ", A, ",", w, " ", k, ",", x), q.push("L", z, ",", R), O != null && q.push("A", l, ",", l, " 0 ", P, ",", 1 - w, " ", O, ",", D);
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
          return arguments.length ? (r = l == Fr ? Fr : Ct(l), a) : r;
        }, a.startAngle = function(l) {
          return arguments.length ? (i = Ct(l), a) : i;
        }, a.endAngle = function(l) {
          return arguments.length ? (o = Ct(l), a) : o;
        }, a.padAngle = function(l) {
          return arguments.length ? (u = Ct(l), a) : u;
        }, a.centroid = function() {
          var l = (+t.apply(this, arguments) + +e.apply(this, arguments)) / 2, f = (+i.apply(this, arguments) + +o.apply(this, arguments)) / 2 - Tt;
          return [Math.cos(f) * l, Math.sin(f) * l];
        }, a;
      };
      var Fr = "auto";
      function qc(t) {
        return t.innerRadius;
      }
      function Ic(t) {
        return t.outerRadius;
      }
      function Tu(t) {
        return t.startAngle;
      }
      function Ru(t) {
        return t.endAngle;
      }
      function $c(t) {
        return t && t.padAngle;
      }
      function qr(t, e, n, r) {
        return (t - n) * e - (e - r) * t > 0 ? 0 : 1;
      }
      function Ir(t, e, n, r, i) {
        var o = t[0] - e[0], u = t[1] - e[1], a = (i ? r : -r) / Math.sqrt(o * o + u * u), s = a * u, l = -a * o, f = t[0] + s, h = t[1] + l, d = e[0] + s, m = e[1] + l, w = (f + d) / 2, p = (h + m) / 2, g = d - f, v = m - h, b = g * g + v * v, _ = n - r, y = f * m - d * h, C = (v < 0 ? -1 : 1) * Math.sqrt(Math.max(0, _ * _ * b - y * y)), S = (y * v - g * C) / b, k = (-y * g - v * C) / b, x = (y * v + g * C) / b, z = (-y * g + v * C) / b, R = S - w, O = k - p, D = x - w, q = z - p;
        return R * R + O * O > D * D + q * q && (S = x, k = z), [[S - s, k - l], [S * n / _, k * n / _]];
      }
      function Lu(t) {
        var e = yn, n = Fn, r = Ln, i = le, o = i.key, u = 0.7;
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
          return arguments.length ? (typeof s == "function" ? o = i = s : o = (i = Ji.get(s) || le).key, a) : o;
        }, a.tension = function(s) {
          return arguments.length ? (u = s, a) : u;
        }, a;
      }
      c.svg.line = function() {
        return Lu(Y);
      };
      var Ji = c.map({
        linear: le,
        "linear-closed": Pu,
        step: Oc,
        "step-before": Ki,
        "step-after": to,
        basis: Du,
        "basis-open": Hc,
        "basis-closed": Gc,
        bundle: Yc,
        cardinal: Uc,
        "cardinal-open": Bc,
        "cardinal-closed": jc,
        monotone: Wc
      });
      Ji.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function le(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function Pu(t) {
        return t.join("L") + "Z";
      }
      function Oc(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r[0] + (r = t[e])[0]) / 2, "V", r[1]);
        return n > 1 && i.push("H", r[0]), i.join("");
      }
      function Ki(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("V", (r = t[e])[1], "H", r[0]);
        return i.join("");
      }
      function to(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r = t[e])[0], "V", r[1]);
        return i.join("");
      }
      function Bc(t, e) {
        return t.length < 4 ? le(t) : t[1] + $r(t.slice(1, -1), eo(t, e));
      }
      function jc(t, e) {
        return t.length < 3 ? Pu(t) : t[0] + $r((t.push(t[0]), t), eo([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function Uc(t, e) {
        return t.length < 3 ? le(t) : t[0] + $r(t, eo(t, e));
      }
      function $r(t, e) {
        if (e.length < 1 || t.length != e.length && t.length != e.length + 2)
          return le(t);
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
      function eo(t, e) {
        for (var n = [], r = (1 - e) / 2, i, o = t[0], u = t[1], a = 1, s = t.length; ++a < s; )
          i = o, o = u, u = t[a], n.push([r * (u[0] - i[0]), r * (u[1] - i[1])]);
        return n;
      }
      function Du(t) {
        if (t.length < 3) return le(t);
        var e = 1, n = t.length, r = t[0], i = r[0], o = r[1], u = [i, i, i, (r = t[1])[0]], a = [o, o, o, r[1]], s = [i, ",", o, "L", ee($e, u), ",", ee($e, a)];
        for (t.push(t[n - 1]); ++e <= n; )
          r = t[e], u.shift(), u.push(r[0]), a.shift(), a.push(r[1]), no(s, u, a);
        return t.pop(), s.push("L", r), s.join("");
      }
      function Hc(t) {
        if (t.length < 4) return le(t);
        for (var e = [], n = -1, r = t.length, i, o = [0], u = [0]; ++n < 3; )
          i = t[n], o.push(i[0]), u.push(i[1]);
        for (e.push(ee($e, o) + "," + ee($e, u)), --n; ++n < r; )
          i = t[n], o.shift(), o.push(i[0]), u.shift(), u.push(i[1]), no(e, o, u);
        return e.join("");
      }
      function Gc(t) {
        for (var e, n = -1, r = t.length, i = r + 4, o, u = [], a = []; ++n < 4; )
          o = t[n % r], u.push(o[0]), a.push(o[1]);
        for (e = [ee($e, u), ",", ee($e, a)], --n; ++n < i; )
          o = t[n % r], u.shift(), u.push(o[0]), a.shift(), a.push(o[1]), no(e, u, a);
        return e.join("");
      }
      function Yc(t, e) {
        var n = t.length - 1;
        if (n)
          for (var r = t[0][0], i = t[0][1], o = t[n][0] - r, u = t[n][1] - i, a = -1, s, l; ++a <= n; )
            s = t[a], l = a / n, s[0] = e * s[0] + (1 - e) * (r + l * o), s[1] = e * s[1] + (1 - e) * (i + l * u);
        return Du(t);
      }
      function ee(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var Fu = [0, 2 / 3, 1 / 3, 0], qu = [0, 1 / 3, 2 / 3, 0], $e = [0, 1 / 6, 2 / 3, 1 / 6];
      function no(t, e, n) {
        t.push("C", ee(Fu, e), ",", ee(Fu, n), ",", ee(qu, e), ",", ee(qu, n), ",", ee($e, e), ",", ee($e, n));
      }
      function ro(t, e) {
        return (e[1] - t[1]) / (e[0] - t[0]);
      }
      function Vc(t) {
        for (var e = 0, n = t.length - 1, r = [], i = t[0], o = t[1], u = r[0] = ro(i, o); ++e < n; )
          r[e] = (u + (u = ro(i = o, o = t[e + 1]))) / 2;
        return r[e] = u, r;
      }
      function Xc(t) {
        for (var e = [], n, r, i, o, u = Vc(t), a = -1, s = t.length - 1; ++a < s; )
          n = ro(t[a], t[a + 1]), B(n) < j ? u[a] = u[a + 1] = 0 : (r = u[a] / n, i = u[a + 1] / n, o = r * r + i * i, o > 9 && (o = n * 3 / Math.sqrt(o), u[a] = o * r, u[a + 1] = o * i));
        for (a = -1; ++a <= s; )
          o = (t[Math.min(s, a + 1)][0] - t[Math.max(0, a - 1)][0]) / (6 * (1 + u[a] * u[a])), e.push([o || 0, u[a] * o || 0]);
        return e;
      }
      function Wc(t) {
        return t.length < 3 ? le(t) : t[0] + $r(t, Xc(t));
      }
      c.svg.line.radial = function() {
        var t = Lu(Iu);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function Iu(t) {
        for (var e, n = -1, r = t.length, i, o; ++n < r; )
          e = t[n], i = e[0], o = e[1] - Tt, e[0] = i * Math.cos(o), e[1] = i * Math.sin(o);
        return t;
      }
      function $u(t) {
        var e = yn, n = yn, r = 0, i = Fn, o = Ln, u = le, a = u.key, s = u, l = "L", f = 0.7;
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
          return arguments.length ? (typeof d == "function" ? a = u = d : a = (u = Ji.get(d) || le).key, s = u.reverse || u, l = u.closed ? "M" : "L", h) : a;
        }, h.tension = function(d) {
          return arguments.length ? (f = d, h) : f;
        }, h;
      }
      Ki.reverse = to, to.reverse = Ki, c.svg.area = function() {
        return $u(Y);
      }, c.svg.area.radial = function() {
        var t = $u(Iu);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, c.svg.chord = function() {
        var t = zi, e = Ti, n = Zc, r = Tu, i = Ru;
        function o(f, h) {
          var d = u(this, t, f, h), m = u(this, e, f, h);
          return "M" + d.p0 + s(d.r, d.p1, d.a1 - d.a0) + (a(d, m) ? l(d.r, d.p1, d.r, d.p0) : l(d.r, d.p1, m.r, m.p0) + s(m.r, m.p1, m.a1 - m.a0) + l(m.r, m.p1, d.r, d.p0)) + "Z";
        }
        function u(f, h, d, m) {
          var w = h.call(f, d, m), p = n.call(f, w, m), g = r.call(f, w, m) - Tt, v = i.call(f, w, m) - Tt;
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
      function Zc(t) {
        return t.radius;
      }
      c.svg.diagonal = function() {
        var t = zi, e = Ti, n = Ou;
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
      function Ou(t) {
        return [t.x, t.y];
      }
      c.svg.diagonal.radial = function() {
        var t = c.svg.diagonal(), e = Ou, n = t.projection;
        return t.projection = function(r) {
          return arguments.length ? n(Qc(e = r)) : e;
        }, t;
      };
      function Qc(t) {
        return function() {
          var e = t.apply(this, arguments), n = e[0], r = e[1] - Tt;
          return [n * Math.cos(r), n * Math.sin(r)];
        };
      }
      c.svg.symbol = function() {
        var t = Kc, e = Jc;
        function n(r, i) {
          return (ju.get(t.call(this, r, i)) || Bu)(e.call(this, r, i));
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
      function Kc() {
        return "circle";
      }
      function Bu(t) {
        var e = Math.sqrt(t / lt);
        return "M0," + e + "A" + e + "," + e + " 0 1,1 0," + -e + "A" + e + "," + e + " 0 1,1 0," + e + "Z";
      }
      var ju = c.map({
        circle: Bu,
        cross: function(t) {
          var e = Math.sqrt(t / 5) / 2;
          return "M" + -3 * e + "," + -e + "H" + -e + "V" + -3 * e + "H" + e + "V" + -e + "H" + 3 * e + "V" + e + "H" + e + "V" + 3 * e + "H" + -e + "V" + e + "H" + -3 * e + "Z";
        },
        diamond: function(t) {
          var e = Math.sqrt(t / (2 * Uu)), n = e * Uu;
          return "M0," + -e + "L" + n + ",0 0," + e + " " + -n + ",0Z";
        },
        square: function(t) {
          var e = Math.sqrt(t) / 2;
          return "M" + -e + "," + -e + "L" + e + "," + -e + " " + e + "," + e + " " + -e + "," + e + "Z";
        },
        "triangle-down": function(t) {
          var e = Math.sqrt(t / Or), n = e * Or / 2;
          return "M0," + n + "L" + e + "," + -n + " " + -e + "," + -n + "Z";
        },
        "triangle-up": function(t) {
          var e = Math.sqrt(t / Or), n = e * Or / 2;
          return "M0," + -n + "L" + e + "," + n + " " + -e + "," + n + "Z";
        }
      });
      c.svg.symbolTypes = ju.keys();
      var Or = Math.sqrt(3), Uu = Math.tan(30 * ut);
      F.transition = function(t) {
        for (var e = rn || ++Gu, n = oo(t), r = [], i, o, u = jr || {
          time: Date.now(),
          ease: zl,
          delay: 0,
          duration: 250
        }, a = -1, s = this.length; ++a < s; ) {
          r.push(i = []);
          for (var l = this[a], f = -1, h = l.length; ++f < h; )
            (o = l[f]) && Ur(o, f, n, e, u), i.push(o);
        }
        return Hn(r, n, e);
      }, F.interrupt = function(t) {
        return this.each(t == null ? Br : Hu(oo(t)));
      };
      var Br = Hu(oo());
      function Hu(t) {
        return function() {
          var e, n, r;
          (e = this[t]) && (r = e[n = e.active]) && (r.timer.c = null, r.timer.t = NaN, --e.count ? delete e[n] : delete this[t], e.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
        };
      }
      function Hn(t, e, n) {
        return cn(t, Dt), t.namespace = e, t.id = n, t;
      }
      var Dt = [], Gu = 0, rn, jr;
      Dt.call = F.call, Dt.empty = F.empty, Dt.node = F.node, Dt.size = F.size, c.transition = function(t, e) {
        return t && t.transition ? rn ? t.transition(e) : t : c.selection().transition(t);
      }, c.transition.prototype = Dt, Dt.select = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, u;
        t = U(t);
        for (var a = -1, s = this.length; ++a < s; ) {
          r.push(i = []);
          for (var l = this[a], f = -1, h = l.length; ++f < h; )
            (u = l[f]) && (o = t.call(u, u.__data__, f, a)) ? ("__data__" in u && (o.__data__ = u.__data__), Ur(o, f, n, e, u[n][e]), i.push(o)) : i.push(null);
        }
        return Hn(r, n, e);
      }, Dt.selectAll = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, u, a, s;
        t = pt(t);
        for (var l = -1, f = this.length; ++l < f; )
          for (var h = this[l], d = -1, m = h.length; ++d < m; )
            if (u = h[d]) {
              s = u[n][e], o = t.call(u, u.__data__, d, l), r.push(i = []);
              for (var w = -1, p = o.length; ++w < p; )
                (a = o[w]) && Ur(a, w, n, e, s), i.push(a);
            }
        return Hn(r, n, e);
      }, Dt.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = No(t));
        for (var o = 0, u = this.length; o < u; o++) {
          e.push(n = []);
          for (var r = this[o], a = 0, s = r.length; a < s; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return Hn(e, this.namespace, this.id);
      }, Dt.tween = function(t, e) {
        var n = this.id, r = this.namespace;
        return arguments.length < 2 ? this.node()[r][n].tween.get(t) : xe(this, e == null ? function(i) {
          i[r][n].tween.remove(t);
        } : function(i) {
          i[r][n].tween.set(t, e);
        });
      };
      function io(t, e, n, r) {
        var i = t.id, o = t.namespace;
        return xe(t, typeof n == "function" ? function(u, a, s) {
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
        var n = t == "transform" ? au : nn, r = c.ns.qualify(t);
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
        return io(this, "attr." + t, e, r.local ? a : u);
      }, Dt.attrTween = function(t, e) {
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
            var a = X(this).getComputedStyle(this, null).getPropertyValue(t), s;
            return a !== u && (s = nn(a, u), function(l) {
              this.style.setProperty(t, s(l), n);
            });
          });
        }
        return io(this, "style." + t, e, o);
      }, Dt.styleTween = function(t, e, n) {
        arguments.length < 3 && (n = "");
        function r(i, o) {
          var u = e.call(this, i, o, X(this).getComputedStyle(this, null).getPropertyValue(t));
          return u && function(a) {
            this.style.setProperty(t, u(a), n);
          };
        }
        return this.tween("style." + t, r);
      }, Dt.text = function(t) {
        return io(this, "text", t, tf);
      };
      function tf(t) {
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
        return arguments.length < 1 ? this.node()[n][e].ease : (typeof t != "function" && (t = c.ease.apply(c, arguments)), xe(this, function(r) {
          r[n][e].ease = t;
        }));
      }, Dt.delay = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].delay : xe(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].delay = +t.call(r, r.__data__, i, o);
        } : (t = +t, function(r) {
          r[n][e].delay = t;
        }));
      }, Dt.duration = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].duration : xe(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].duration = Math.max(1, t.call(r, r.__data__, i, o));
        } : (t = Math.max(1, t), function(r) {
          r[n][e].duration = t;
        }));
      }, Dt.each = function(t, e) {
        var n = this.id, r = this.namespace;
        if (arguments.length < 2) {
          var i = jr, o = rn;
          try {
            rn = n, xe(this, function(u, a, s) {
              jr = u[r][n], t.call(u, u.__data__, a, s);
            });
          } finally {
            jr = i, rn = o;
          }
        } else
          xe(this, function(u) {
            var a = u[r][n];
            (a.event || (a.event = c.dispatch("start", "end", "interrupt"))).on(t, e);
          });
        return this;
      }, Dt.transition = function() {
        for (var t = this.id, e = ++Gu, n = this.namespace, r = [], i, o, u, a, s = 0, l = this.length; s < l; s++) {
          r.push(i = []);
          for (var o = this[s], f = 0, h = o.length; f < h; f++)
            (u = o[f]) && (a = u[n][t], Ur(u, f, n, e, {
              time: a.time,
              ease: a.ease,
              delay: a.delay + a.duration,
              duration: a.duration
            })), i.push(u);
        }
        return Hn(r, n, e);
      };
      function oo(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function Ur(t, e, n, r, i) {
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
          s.c = w, ar(function() {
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
        u || (a = i.time, s = ar(d, 0, a), u = o[r] = {
          tween: new Lt(),
          time: a,
          timer: s,
          delay: i.delay,
          duration: i.duration,
          ease: i.ease,
          index: e
        }, i = null, ++o.count);
      }
      c.svg.axis = function() {
        var t = c.scale.linear(), e = Yu, n = 6, r = 6, i = 3, o = [10], u = null, a;
        function s(l) {
          l.each(function() {
            var f = c.select(this), h = this.__chart__ || t, d = this.__chart__ = t.copy(), m = u ?? (d.ticks ? d.ticks.apply(d, o) : d.domain()), w = a ?? (d.tickFormat ? d.tickFormat.apply(d, o) : Y), p = f.selectAll(".tick").data(m, d), g = p.enter().insert("g", ".domain").attr("class", "tick").style("opacity", j), v = c.transition(p.exit()).style("opacity", j).remove(), b = c.transition(p.order()).style("opacity", 1), _ = Math.max(n, 0) + i, y, C = Rr(d), S = f.selectAll(".domain").data([0]), k = (S.enter().append("path").attr("class", "domain"), c.transition(S));
            g.append("line"), g.append("text");
            var x = g.select("line"), z = b.select("line"), R = p.select("text").text(w), O = g.select("text"), D = b.select("text"), q = e === "top" || e === "left" ? -1 : 1, A, T, P, N;
            if (e === "bottom" || e === "top" ? (y = nf, A = "x", P = "y", T = "x2", N = "y2", R.attr("dy", q < 0 ? "0em" : ".71em").style("text-anchor", "middle"), k.attr("d", "M" + C[0] + "," + q * r + "V0H" + C[1] + "V" + q * r)) : (y = rf, A = "y", P = "x", T = "y2", N = "x2", R.attr("dy", ".32em").style("text-anchor", q < 0 ? "end" : "start"), k.attr("d", "M" + q * r + "," + C[0] + "H0V" + C[1] + "H" + q * r)), x.attr(N, q * n), O.attr(P, q * _), z.attr(T, 0).attr(N, q * n), D.attr(A, 0).attr(P, q * _), d.rangeBand) {
              var L = d, G = L.rangeBand() / 2;
              h = d = function(nt) {
                return L(nt) + G;
              };
            } else h.rangeBand ? h = d : v.call(y, d, h);
            g.call(y, h, d), b.call(y, d, d);
          });
        }
        return s.scale = function(l) {
          return arguments.length ? (t = l, s) : t;
        }, s.orient = function(l) {
          return arguments.length ? (e = l in ef ? l + "" : Yu, s) : e;
        }, s.ticks = function() {
          return arguments.length ? (o = $(arguments), s) : o;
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
      var Yu = "bottom", ef = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function nf(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(" + (isFinite(i) ? i : n(r)) + ",0)";
        });
      }
      function rf(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(0," + (isFinite(i) ? i : n(r)) + ")";
        });
      }
      c.svg.brush = function() {
        var t = Nn(f, "brushstart", "brush", "brushend"), e = null, n = null, r = [0, 0], i = [0, 0], o, u, a = !0, s = !0, l = ao[0];
        function f(p) {
          p.each(function() {
            var g = c.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", w).on("touchstart.brush", w), v = g.selectAll(".background").data([0]);
            v.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), g.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var b = g.selectAll(".resize").data(l, Y);
            b.exit().remove(), b.enter().append("g").attr("class", function(S) {
              return "resize " + S;
            }).style("cursor", function(S) {
              return of[S];
            }).append("rect").attr("x", function(S) {
              return /[ew]$/.test(S) ? -3 : null;
            }).attr("y", function(S) {
              return /^[ns]/.test(S) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), b.style("display", f.empty() ? "none" : null);
            var _ = c.transition(g), y = c.transition(v), C;
            e && (C = Rr(e), y.attr("x", C[0]).attr("width", C[1] - C[0]), d(_)), n && (C = Rr(n), y.attr("y", C[0]).attr("height", C[1] - C[0]), m(_)), h(_);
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
            this.__chart__ = v, rn ? c.select(this).transition().each("start.brush", function() {
              o = b.i, u = b.j, r = b.x, i = b.y, g({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var _ = Tr(r, v.x), y = Tr(i, v.y);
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
          var p = this, g = c.select(c.event.target), v = t.of(p, arguments), b = c.select(p), _ = g.datum(), y = !/^(n|s)$/.test(_) && e, C = !/^(e|w)$/.test(_) && n, S = g.classed("extent"), k = Xn(p), x, z = c.mouse(p), R, O = c.select(X(p)).on("keydown.brush", A).on("keyup.brush", T);
          if (c.event.changedTouches ? O.on("touchmove.brush", P).on("touchend.brush", L) : O.on("mousemove.brush", P).on("mouseup.brush", L), b.interrupt().selectAll("*").interrupt(), S)
            z[0] = r[0] - z[0], z[1] = i[0] - z[1];
          else if (_) {
            var D = +/w$/.test(_), q = +/^n/.test(_);
            R = [r[1 - D] - z[0], i[1 - q] - z[1]], z[0] = r[D], z[1] = i[q];
          } else c.event.altKey && (x = z.slice());
          b.style("pointer-events", "none").selectAll(".resize").style("display", null), c.select("body").style("cursor", g.style("cursor")), v({
            type: "brushstart"
          }), P();
          function A() {
            c.event.keyCode == 32 && (S || (x = null, z[0] -= r[1], z[1] -= i[1], S = 2), te());
          }
          function T() {
            c.event.keyCode == 32 && S == 2 && (z[0] += r[1], z[1] += i[1], S = 0, te());
          }
          function P() {
            var G = c.mouse(p), nt = !1;
            R && (G[0] += R[0], G[1] += R[1]), S || (c.event.altKey ? (x || (x = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), z[0] = r[+(G[0] < x[0])], z[1] = i[+(G[1] < x[1])]) : x = null), y && N(G, e, 0) && (d(b), nt = !0), C && N(G, n, 1) && (m(b), nt = !0), nt && (h(b), v({
              type: "brush",
              mode: S ? "move" : "resize"
            }));
          }
          function N(G, nt, ct) {
            var Mt = Rr(nt), Et = Mt[0], jt = Mt[1], Yt = z[ct], Ut = ct ? i : r, Xt = Ut[1] - Ut[0], Bt, Wt;
            if (S && (Et -= Yt, jt -= Xt + Yt), Bt = (ct ? s : a) ? Math.max(Et, Math.min(jt, G[ct])) : G[ct], S ? Wt = (Bt += Yt) + Xt : (x && (Yt = Math.max(Et, Math.min(jt, 2 * x[ct] - Bt))), Yt < Bt ? (Wt = Bt, Bt = Yt) : Wt = Yt), Ut[0] != Bt || Ut[1] != Wt)
              return ct ? u = null : o = null, Ut[0] = Bt, Ut[1] = Wt, !0;
          }
          function L() {
            P(), b.style("pointer-events", "all").selectAll(".resize").style("display", f.empty() ? "none" : null), c.select("body").style("cursor", null), O.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), k(), v({
              type: "brushend"
            });
          }
        }
        return f.x = function(p) {
          return arguments.length ? (e = p, l = ao[!e << 1 | !n], f) : e;
        }, f.y = function(p) {
          return arguments.length ? (n = p, l = ao[!e << 1 | !n], f) : n;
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
      var of = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, ao = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], uo = V.format = na.timeFormat, Vu = uo.utc, Xu = Vu("%Y-%m-%dT%H:%M:%S.%LZ");
      uo.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? so : Xu;
      function so(t) {
        return t.toISOString();
      }
      so.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, so.toString = Xu.toString, V.second = We(function(t) {
        return new Ot(Math.floor(t / 1e3) * 1e3);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), V.seconds = V.second.range, V.seconds.utc = V.second.utc.range, V.minute = We(function(t) {
        return new Ot(Math.floor(t / 6e4) * 6e4);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), V.minutes = V.minute.range, V.minutes.utc = V.minute.utc.range, V.hour = We(function(t) {
        var e = t.getTimezoneOffset() / 60;
        return new Ot((Math.floor(t / 36e5 - e) + e) * 36e5);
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
      function lo(t, e, n) {
        function r(o) {
          return t(o);
        }
        r.invert = function(o) {
          return on(t.invert(o));
        }, r.domain = function(o) {
          return arguments.length ? (t.domain(o), r) : t.domain().map(on);
        };
        function i(o, u) {
          var a = o[1] - o[0], s = a / u, l = c.bisect(Hr, s);
          return l == Hr.length ? [e.year, Cn(o.map(function(f) {
            return f / 31536e6;
          }), u)[2]] : l ? e[s / Hr[l - 1] < Hr[l] / s ? l - 1 : l] : [uf, Cn(o, u)[2]];
        }
        return r.nice = function(o, u) {
          var a = r.domain(), s = Sn(a), l = o == null ? i(s, 10) : typeof o == "number" && i(s, o);
          l && (o = l[0], u = l[1]);
          function f(h) {
            return !isNaN(h) && !o.range(h, on(+h + 1), u).length;
          }
          return r.domain(Lr(a, u > 1 ? {
            floor: function(h) {
              for (; f(h = o.floor(h)); ) h = on(h - 1);
              return h;
            },
            ceil: function(h) {
              for (; f(h = o.ceil(h)); ) h = on(+h + 1);
              return h;
            }
          } : o));
        }, r.ticks = function(o, u) {
          var a = Sn(r.domain()), s = o == null ? i(a, 10) : typeof o == "number" ? i(a, o) : !o.range && [{
            range: o
          }, u];
          return s && (o = s[0], u = s[1]), o.range(a[0], on(+a[1] + 1), u < 1 ? 1 : u);
        }, r.tickFormat = function() {
          return n;
        }, r.copy = function() {
          return lo(t.copy(), e, n);
        }, Wi(r, t);
      }
      function on(t) {
        return new Date(t);
      }
      var Hr = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], co = [[V.second, 1], [V.second, 5], [V.second, 15], [V.second, 30], [V.minute, 1], [V.minute, 5], [V.minute, 15], [V.minute, 30], [V.hour, 1], [V.hour, 3], [V.hour, 6], [V.hour, 12], [V.day, 1], [V.day, 2], [V.week, 1], [V.month, 1], [V.month, 3], [V.year, 1]], af = uo.multi([[".%L", function(t) {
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
      }], ["%Y", Ln]]), uf = {
        range: function(t, e, n) {
          return c.range(Math.ceil(t / n) * n, +e, n).map(on);
        },
        floor: Y,
        ceil: Y
      };
      co.year = V.year, V.scale = function() {
        return lo(c.scale.linear(), co, af);
      };
      var Wu = co.map(function(t) {
        return [t[0].utc, t[1]];
      }), sf = Vu.multi([[".%L", function(t) {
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
      }], ["%Y", Ln]]);
      Wu.year = V.year.utc, V.scale.utc = function() {
        return lo(c.scale.linear(), Wu, sf);
      }, c.text = vi(function(t) {
        return t.responseText;
      }), c.json = function(t, e) {
        return er(t, "application/json", lf, e);
      };
      function lf(t) {
        return JSON.parse(t.responseText);
      }
      c.html = function(t, e) {
        return er(t, "text/html", cf, e);
      };
      function cf(t) {
        var e = H.createRange();
        return e.selectNode(H.body), e.createContextualFragment(t.responseText);
      }
      c.xml = vi(function(t) {
        return t.responseXML;
      }), M.exports ? M.exports = c : this.d3 = c;
    }).call(globalThis);
  })(fo)), fo.exports;
}
var Mf = bf();
const It = /* @__PURE__ */ wf(Mf);
let bo = { timebuckets: [], formatNumber: (M) => M };
function po({ timebuckets: M = [], formatNumber: c = null } = {}) {
  bo = {
    timebuckets: M,
    formatNumber: typeof c == "function" ? c : (E) => E
  };
}
function rs() {
  return typeof window < "u" ? window.jQuery : null;
}
const ze = {
  header(M, c) {
    const E = rs();
    if (!E) return;
    const $ = E("#grid_graph");
    $.html("");
    const H = c.range(), rt = c.rangeBand(), X = It.select($.get(0)).append("svg");
    X.attr("height", "15px"), X.attr("width", Math.max($.width(), 0));
    const it = bo.timebuckets;
    let ft = 0;
    for (const tt in it) {
      const Q = M + H[tt] + rt / 2;
      if (ft <= Q) {
        const st = X.append("text").attr("class", it[tt].history ? "svgheaderhistory" : "svgheadertext").attr("x", Q).attr("y", "12").attr("data-bucket", tt).text(it[tt].name).on("mouseenter", function() {
          const W = parseInt(E(this).attr("data-bucket")), ht = "&nbsp;" + it[W].startdate + " - " + it[W].enddate + "&nbsp;";
          ze.showTooltip(ht.replaceAll(" 00:00:00", ""));
        }).on("mouseleave", ze.hideTooltip).on("mousemove", ze.moveTooltip);
        ft = Q + st.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(M) {
    let c = It.select("#tooltip");
    c.empty() && (c = It.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), c.html("" + M).style("display", "block"), ze.moveTooltip();
  },
  hideTooltip() {
    It.select("#tooltip").style("display", "none"), It.event && It.event.stopPropagation();
  },
  moveTooltip() {
    const M = rs();
    if (!M) return;
    let c = It.event.pageX + 5, E = It.event.pageY - 28;
    const $ = M(window).width() - M("#tooltip").width() - 20, H = M(window).height() - M("#tooltip").height() - 20;
    c > $ && (c = $, E = It.event.pageY + 5), E > H && (E = It.event.pageY - M("#tooltip").height() - 25), It.select("#tooltip").style({ left: c + "px", top: E + "px" }), It.event && It.event.stopPropagation();
  },
  miniAxis(M) {
    const c = this.scale().range(), E = this.scale().domain();
    M.append("path").attr("class", "domain").attr("d", "M-10 0 H0 V" + (c[0] - 2) + " H-10"), M.append("text").attr("x", -2).attr("y", 13).attr("text-anchor", "end").text(xf(Math.round(E[1]))), M.append("text").attr("x", -2).attr("y", c[0] - 5).attr("text-anchor", "end").text(Math.round(E[0], 0));
  }
};
function xf(M) {
  return bo.formatNumber(M);
}
function ls(M, c) {
  return M(c);
}
function Mo(M, c, E = null, $ = null) {
  return !M || !c ? !1 : typeof M.mount == "function" ? (M.mount(c, E, $), !0) : E && typeof M.update == "function" ? (M.update(E), !0) : !1;
}
function cs(M, c) {
  return !M || typeof M.update != "function" ? !1 : (M.update(c), !0);
}
function xo(M, c = null) {
  return !M || typeof M.destroy != "function" ? !1 : (M.destroy(c), !0);
}
function kf({
  factory: M,
  rendererOptions: c = {},
  data: E = null,
  mountArgs: $ = null,
  el: H = null,
  autoResize: rt = !0,
  enabled: X = !0,
  prepare: it = null,
  onMount: ft = null,
  onUpdate: tt = null
} = {}) {
  const Q = H || Xr(null), st = Xr(null), W = Xr(null);
  let ht = null, gt = null, Ft = !1;
  const yt = () => Yr(E), bt = () => Yr($), B = () => ({ el: Q.value, renderer: st.value });
  function wt($t, Ht) {
    return console.error($t, Ht), W.value = Ht, !1;
  }
  function Kt() {
    try {
      return ls(M, { ...Yr(c), d3: It, graph: ze });
    } catch ($t) {
      return wt("Failed to create D3 renderer", $t), null;
    }
  }
  function Lt($t) {
    if (!Q.value || !st.value && (st.value = Kt(), !st.value))
      return !1;
    W.value = null;
    try {
      Mo(st.value, Q.value, yt(), $t ?? bt());
    } catch (Ht) {
      return wt("Failed to mount D3 chart", Ht);
    }
    if (!Ft && (Ft = !0, typeof it == "function"))
      try {
        it(st.value, Q.value);
      } catch (Ht) {
        wt("Failed to prepare D3 chart", Ht);
      }
    return typeof ft == "function" && ft(B()), !0;
  }
  function we($t) {
    if (!st.value) return !1;
    try {
      if (!cs(st.value, $t ?? yt())) return !1;
    } catch (Ht) {
      return wt("Failed to update D3 chart", Ht);
    }
    return typeof tt == "function" && tt(B()), !0;
  }
  function he() {
    try {
      xo(st.value, Q.value);
    } catch {
    }
    st.value = null, Ft = !1;
  }
  function ie() {
    return he(), Lt();
  }
  function de() {
    !rt || typeof ResizeObserver > "u" || !Q.value || (ht = new ResizeObserver(() => {
      clearTimeout(gt), gt = setTimeout(() => we(), 150);
    }), ht.observe(Q.value));
  }
  return mo(async () => {
    await Yn(), X && Lt(), de();
  }), Vn(
    () => Yr(E),
    ($t) => {
      st.value && we($t);
    }
  ), Jr(() => {
    clearTimeout(gt), ht && (ht.disconnect(), ht = null), he();
  }), { el: Q, renderer: st, error: W, mount: Lt, update: we, remount: ie };
}
function Ih() {
  const M = An(), c = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new WeakSet();
  let $ = !0;
  function H(W) {
    W && new Function("d3", "graph", W)(It, ze);
  }
  function rt(W) {
    const ht = Vr(W), gt = c.get(ht);
    gt && (clearInterval(gt), c.delete(ht));
  }
  function X(W) {
    E.add(Vr(W)), rt(W);
  }
  function it() {
    for (const [W, ht] of c)
      E.add(W), clearInterval(ht);
    c.clear();
  }
  function ft(W) {
    const ht = `/widget/${W.name}/${W.args || ""}`, gt = `return async function refreshWidget() {
` + (W.javascript_before_repeat || "") + `
  const __widgetData = await apiGet(` + JSON.stringify(ht) + `, store);
  if (!isAlive()) return;
  widget.html = __widgetData;
  await nextTick();
  if (!isAlive()) return;
` + (W.javascript_after_repeat || "") + `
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
      gt
    )(It, ze, Qu, M, Yn, () => $, W);
  }
  function tt(W) {
    const ht = Vr(W);
    if (E.has(ht)) return;
    const gt = Number(W.repeat_interval), Ft = Number.isFinite(gt) && gt > 0 ? Math.max(1e3, gt) : 5e3;
    let yt;
    try {
      yt = ft(W);
    } catch (B) {
      console.error(`widget ${W.name} repeat script failed to compile`, B);
      return;
    }
    const bt = setInterval(() => {
      $ && yt().catch(() => {
      });
    }, Ft);
    c.set(ht, bt);
  }
  async function Q(W) {
    if (!$) return;
    const ht = Vr(W);
    if (E.delete(ht), rt(W), W.asynchronous)
      try {
        W.html = await Qu(`/widget/${W.name}/${W.args || ""}`, M);
      } catch {
        W.html = _t(ot("failed"));
      }
    if ($ && (await Yn(), !!$)) {
      try {
        H(W.javascript);
      } catch (gt) {
        console.error(`widget ${W.name} script failed`, gt);
      }
      W.asynchronous && W.repeat && tt(W);
    }
  }
  async function st(W) {
    await Promise.all(W.map((ht) => Q(ht)));
  }
  return Jr(() => {
    $ = !1, it();
  }), { runScript: H, loadWidget: Q, loadWidgets: st, stopWidget: X, stopAll: it };
}
let Gn = null, go = !1;
function ko() {
  if (go) return null;
  if (Gn !== null) return Gn;
  if (typeof document > "u") return null;
  const M = document.getElementById("frepple-report-bootstrap");
  if (!M)
    return null;
  try {
    const c = M.textContent || M.innerText || "";
    return c ? (Gn = JSON.parse(c), Gn) : null;
  } catch {
    return null;
  }
}
function Sf() {
  if (go || typeof document > "u") return;
  const M = document.getElementById("frepple-report-bootstrap");
  if (M)
    try {
      M.remove();
    } catch {
    }
  go = !0, Gn = null;
}
function Cf(M, c) {
  const E = fe(null), $ = fe(!1), H = fe(null), rt = fe(null);
  function X(ft) {
    return (ft || "").split("?")[0];
  }
  async function it() {
    const ft = c.value, tt = X(ft);
    if (!ft || ft === "/") {
      rt.value = ft || "/";
      return;
    }
    $.value = !0, H.value = null, rt.value = null, E.value = null;
    const Q = ko();
    if (Q && Q.meta) {
      E.value = Q.meta;
      try {
        M.setReportMeta(tt, Q.meta);
      } catch {
      }
      $.value = !1;
      return;
    }
    try {
      const W = M.getReportMeta ? M.getReportMeta(tt) : (M.reportMeta || {})[tt];
      if (W) {
        E.value = W, $.value = !1;
        return;
      }
    } catch {
    }
    const st = ft.includes("?") ? "&" : "?";
    try {
      const W = await Be(ft + st + "format=meta", {}, M);
      if (typeof W == "string") {
        rt.value = ft;
        return;
      }
      E.value = W;
      try {
        M.setReportMeta(tt, W);
      } catch {
      }
    } catch (W) {
      W && W.status === 404 ? rt.value = ft : H.value = W;
    } finally {
      $.value = !1;
    }
  }
  return Vn(c, it, { immediate: !0 }), { meta: E, loading: $, error: H, htmlFallback: rt, reload: it };
}
async function Ef(M, c) {
  if (!c) return {};
  if (M && M.preferences && M.preferences[c])
    return M.preferences[c];
  try {
    const E = ko();
    if (E && E.preferences && E.preferences[c])
      return E.preferences[c];
  } catch {
  }
  try {
    const E = await Be(
      "/settings/?reportkey=" + encodeURIComponent(c),
      {},
      M
    );
    return E && typeof E == "object" ? E : {};
  } catch {
    return {};
  }
}
function fs(M) {
  const c = pf(), E = An(), $ = zt(() => c.fullPath), {
    meta: H,
    loading: rt,
    error: X,
    htmlFallback: it,
    reload: ft
  } = Cf(E, $), tt = Xr(null), Q = fe(!1);
  async function st() {
    const yt = c.meta.reportKey;
    if (!yt) {
      tt.value = null;
      return;
    }
    const bt = ko();
    if (bt && Object.prototype.hasOwnProperty.call(bt, "preferences")) {
      tt.value = bt.preferences || {}, Q.value = !1;
      try {
        Sf();
      } catch {
      }
      return;
    }
    Q.value = !0;
    try {
      tt.value = await Ef(E, yt);
    } finally {
      Q.value = !1;
    }
  }
  Vn($, st, { immediate: !0 });
  const W = zt(() => E.prefix + c.path), ht = zt(() => c.fullPath.slice(c.path.length)), gt = zt(() => {
    const yt = H.value;
    if (!yt || Q.value) return null;
    const bt = tt.value || {};
    return { ...yt, preferences: bt, favorites: bt.favorites || {} };
  }), Ft = zt(
    () => !!it.value || !!gt.value && !M.includes(gt.value.report_type)
  );
  return Vn(
    () => H.value,
    (yt) => {
      yt && yt.title && E.pushCrumb(yt.title, c.fullPath);
    }
  ), { meta: gt, loading: rt, error: X, isNotFound: Ft, reload: ft, origin: W, search: ht, route: c };
}
function $h(M) {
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
function So() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Oh(M, c, E) {
  const $ = So();
  let H = 0, rt = 0;
  if (M && (H = M.clientWidth || 0, rt = M.clientHeight || 0), (!H || !rt) && $)
    try {
      !H && c && (H = $(c).width() || 0), !rt && E && (rt = $(E).height() || 0);
    } catch {
    }
  return { width: H, height: rt };
}
function Bh(M, c) {
  if (M && typeof M.querySelector == "function") {
    const $ = M.querySelector(c);
    if ($ && $.clientWidth) return $.clientWidth;
    if (M.clientWidth) return M.clientWidth;
  }
  const E = So();
  if (E)
    try {
      const $ = E(c).width();
      if ($) return $;
    } catch {
    }
  return 0;
}
function jh({ hostEl: M, singleEl: c, single: E }) {
  if (E) return c ? [c] : [];
  const $ = So(), H = M || (typeof document < "u" ? document : null);
  if ($ && H)
    try {
      if (H === document) return $("#grid").find(".graph").toArray();
      const rt = $(H).find(".graph").toArray();
      if (rt.length) return rt;
    } catch {
    }
  return H && typeof H.querySelectorAll == "function" ? Array.from(H.querySelectorAll(".graph")) : [];
}
function Uh(M) {
  const c = M || (typeof document < "u" ? document : null);
  if (!(!c || typeof c.querySelectorAll != "function"))
    try {
      c.querySelectorAll("svg").forEach((E) => E.remove());
    } catch {
    }
}
function Qr(M) {
  const c = M && M.preferences || {}, E = c.favorites || M && M.favorites || {};
  return c.favorites = E, window.preferences = c, window.favorites = c.favorites, { preferences: c, favorites: c.favorites };
}
function Hh(M, c, E = {}, $ = 8e3) {
  return new Promise((H, rt) => {
    const X = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let it = null;
    function ft(tt) {
      const Q = tt && tt.detail ? tt.detail : {};
      Q.requestId === X && (it && clearTimeout(it), document.removeEventListener(c, ft), Q.ok ? H(Q) : rt(new Error(Q.error || `widget ${M} failed`)));
    }
    document.addEventListener(c, ft), it = setTimeout(() => {
      document.removeEventListener(c, ft), rt(new Error(`widget ${M} timed out`));
    }, $), document.dispatchEvent(new CustomEvent(M, { detail: { ...E, requestId: X } }));
  });
}
const Af = { class: "row mt-3" }, Nf = { class: "col" }, zf = { style: { position: "relative" } }, Tf = { class: "col-auto d-flex ms-auto" }, Rf = { key: 0 }, Lf = ["data-pk", "data-model"], Pf = { key: 1 }, Df = ["href"], Ff = {
  key: 0,
  class: "row"
}, qf = {
  id: "tabs",
  class: "col-auto form-inline ms-auto mb-1"
}, If = { class: "nav nav-tabs" }, $f = ["href", "target", "onClick"], hs = {
  __name: "DetailHeader",
  props: {
    meta: { type: Object, required: !0 }
  },
  setup(M) {
    const c = M, E = ss(), $ = An(), H = zt(() => {
      const yt = _t(c.meta.title || ""), bt = _t(c.meta.post_title || "");
      return yt && bt ? `${yt}: ${bt}` : bt || yt || "";
    }), rt = zt(() => c.meta.help_url), X = zt(() => c.meta.tabs || []), it = zt(() => Array.isArray(c.meta.args) && c.meta.args.length > 0), ft = zt(
      () => c.meta.model ? `${c.meta.model.app_label}.${c.meta.model.model_name}` : ""
    ), tt = zt(() => c.meta.object_id || ""), Q = zt(() => it.value && !!tt.value && !!ft.value), st = zt(() => c.meta.following === !0), W = /* @__PURE__ */ new Set(["edit", "messages"]);
    function ht(yt) {
      return !(!yt || W.has(yt.name));
    }
    function gt(yt) {
      if (!yt) return null;
      try {
        const bt = $.prefix || "";
        let B = yt;
        const wt = B.indexOf("?"), Kt = wt >= 0 ? B.slice(wt) : "";
        B = wt >= 0 ? B.slice(0, wt) : B, bt && B.startsWith(bt) && (B = B.slice(bt.length) || "/"), B.startsWith("/") || (B = "/" + B);
        const Lt = E.resolve(B);
        return !Lt || !Lt.matched || !Lt.matched.length || Lt.name === "not-found" ? null : B + Kt;
      } catch {
        return null;
      }
    }
    function Ft(yt, bt) {
      if (!ht(bt)) return;
      const B = gt(bt.url);
      B && (yt.preventDefault(), E.push(B));
    }
    return (yt, bt) => {
      const B = vo("tooltip");
      return K(), et(Ne, null, [
        J("div", Af, [
          J("div", Nf, [
            J("h1", zf, [
              Te(Zt(H.value), 1),
              J("small", null, [
                _o(yt.$slots, "filter"),
                bt[0] || (bt[0] = Te("   ", -1)),
                bt[1] || (bt[1] = J("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          J("div", Tf, [
            Q.value ? (K(), et("h1", Rf, [
              At((K(), et("button", {
                class: "btn btn-sm btn-primary text-capitalize",
                "data-pk": tt.value,
                "data-model": ft.value,
                onclick: "window.follow && window.follow.get(event, this)",
                "data-bs-placement": "left"
              }, [
                Te(Zt(st.value ? I(_t)(I(ot)("Following")) : I(_t)(I(ot)("Follow"))), 1)
              ], 8, Lf)), [
                [B, I(_t)(I(ot)("Get a notification in your inbox when there is activity"))]
              ])
            ])) : Pt("", !0),
            rt.value ? (K(), et("h1", Pf, [
              At((K(), et("a", {
                class: "ms-1",
                href: "/static/doc/" + rt.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...bt[2] || (bt[2] = [
                J("span", { class: "fa fa-question" }, null, -1)
              ])], 8, Df)), [
                [B, I(_t)(I(ot)("help"))]
              ])
            ])) : Pt("", !0)
          ])
        ]),
        X.value.length ? (K(), et("div", Ff, [
          J("div", qf, [
            J("ul", If, [
              (K(!0), et(Ne, null, is(X.value, (wt) => (K(), et("li", {
                key: wt.name,
                class: "nav-item"
              }, [
                J("a", {
                  class: ho(["nav-link text-reset", { active: wt.active }]),
                  href: wt.url,
                  target: ht(wt) ? void 0 : "_self",
                  onClick: (Kt) => Ft(Kt, wt)
                }, Zt(wt.label), 11, $f)
              ]))), 128))
            ])
          ])
        ])) : Pt("", !0)
      ], 64);
    };
  }
}, Of = {
  key: 0,
  id: "filterform"
}, Bf = { class: "input-group d-inline-flex w-auto" }, jf = ["placeholder"], Uf = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, Hf = ["innerHTML"], Gf = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Yf = { class: "row" }, Vf = {
  id: "save_undo",
  class: "col-auto"
}, Xf = { class: "d-inline-block" }, Wf = ["innerHTML"], Zf = { class: "d-inline-block" }, Qf = ["innerHTML"], Jf = ["value"], Kf = ["name"], th = { class: "dropdown d-inline" }, eh = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, nh = {
  class: "dropdown-menu",
  id: "actionsul"
}, rh = ["name", "onClick"], ih = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, oh = { class: "d-inline-block" }, ah = { class: "d-inline-block" }, uh = { class: "d-inline-block" }, sh = { style: { "text-align": "center" } }, lh = {
  __name: "FreppleGrid",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    // Optional callback invoked after a successful grid save (frepple.js
    // upload.save accepts an ok_callback).
    saveCallback: { type: Function, default: null },
    // Owned by the app route that declares this screen (the routes are the
    // registry): a factory returning cell-formatter globals for the colmodel.
    formatterFactory: { type: Function, default: null },
    // Same for tree renderers (pegging / supply path force graphs).
    treeFactory: { type: Function, default: null }
  },
  emits: ["row-selected", "grid-ready", "grid-data"],
  setup(M, { emit: c }) {
    const E = M, $ = c, H = An(), rt = fe(null), X = zt(() => E.meta.report || {}), it = zt(() => E.meta.preferences || {}), ft = zt(() => X.value.variableheight !== !1), tt = zt(
      () => !!X.value.height && (!ft.value || !it.value.details || it.value.details === "bottom")
    ), Q = zt(() => E.meta.permissions || {}), st = zt(() => E.meta.actions || []), W = zt(() => {
      const F = E.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(F).sort().map(
        (pt) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${pt}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${_t(ot("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let ht = null, gt = null;
    const Ft = fe(!1);
    let yt = 0, bt = 0, B = null;
    const wt = fe(null), Kt = zt(() => !!(wt.value && wt.value.zoom));
    function Lt() {
      const F = E.search && E.search.length > 0;
      return E.origin + (F ? E.search + "&format=json" : "?format=json");
    }
    function we() {
      const F = E.meta.colmodel || "";
      return F.trim() ? new Function("return [" + F + "];")() : [];
    }
    function he() {
      var F;
      window.reportkey = E.meta.reportkey, po({
        timebuckets: E.meta.timebuckets || [],
        formatNumber: (F = window.grid) == null ? void 0 : F.formatNumber
      }), Qr(E.meta), window.initialfilter = E.meta.filters || void 0, window.default_sort = E.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const U of st.value)
        try {
          window.actions[U.name] = new Function(U.function);
        } catch (pt) {
          console.error("Invalid action function for", U.name, pt);
        }
      if (E.meta.report_startdate && E.meta.report_enddate) {
        const U = (pt) => new Date(String(pt).replace(" ", "T"));
        window.horizonstart = U(E.meta.report_startdate), window.horizonend = U(E.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (X.value.isTreeView && typeof E.treeFactory == "function" && (wt.value = E.treeFactory({
        prefix: H.prefix,
        t: ot,
        d3: It,
        graph: ze
      }), wt.value && wt.value.globals && Object.assign(window, wt.value.globals)), typeof E.formatterFactory == "function") {
        const U = E.formatterFactory({
          prefix: H.prefix,
          t: ot
        });
        U && U.globals && Object.assign(window, U.globals);
      }
    }
    function ie() {
      const F = window.jQuery, U = X.value.editable && Q.value.haschangeperm, pt = X.value.editable && X.value.multiselect && !E.meta.is_popup && Q.value.hasaddperm, vt = {
        url: Lt(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(dt) {
          try {
            dt && H.menuVersion != null && dt.setRequestHeader("X-Menu-Version", String(H.menuVersion));
          } catch {
          }
        },
        colModel: we(),
        rowNum: E.meta.pagesize,
        rowList: [
          `${E.meta.pagesize}:${E.meta.pagesize}`,
          `${5 * E.meta.pagesize}:${5 * E.meta.pagesize}`,
          `${10 * E.meta.pagesize}:${10 * E.meta.pagesize}`,
          `9999999:${ot("All")}`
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
        sortorder: E.meta.sord,
        sortname: E.meta.sidx,
        page: E.meta.page,
        hidegrid: !1,
        resizeStop: () => {
          X.value.isTreeView && window.gantt && window.gantt.redraw && window.gantt.redraw(), window.grid.saveColumnConfiguration();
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
          const dt = document.querySelectorAll('#grid [data-bs-toggle="tooltip"]');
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
          dt.status === 200 ? (F("#curerror").html(ot("Warning: no data found")), F("#grid").clearGridData()) : F("#curerror").html(ot("Error") + ":&nbsp;" + dt.status + "&nbsp;" + dt.statusText);
        },
        loadComplete: function(dt) {
          try {
            dt && dt.meta && H.setReportMeta(E.origin, dt.meta);
          } catch {
          }
          try {
            dt && dt.preferences && (H.preferences = { ...H.preferences || {}, [E.meta.reportkey]: dt.preferences }, Qr({ preferences: dt.preferences, favorites: dt.preferences.favorites || {} }));
          } catch {
          }
          try {
            H.syncMenu && H.syncMenu(dt);
          } catch {
          }
          E.meta.message_when_empty && (F("#grid_empty_message").remove(), dt.records === 0 && F(this).getGridParam("postData").filters === void 0 && F(this).parent().append(
            `<div id="grid_empty_message" style="text-align:center; margin-top:5em">${E.meta.message_when_empty}</div>`
          )), F("#curerror").html(""), wt.value && cs(wt.value, dt), window.upload.restoreSelection(), $("grid-data", dt || null);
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
        height: X.value.height && (!ft.value || !it.value.details || it.value.details === "bottom") ? it.value.height ? Math.max(150, it.value.height) : X.value.height : Math.max(150, F(window).height() - F("#grid").offset().top - (X.value.heightmargin || 85))
      };
      E.meta.is_popup ? vt.onSelectRow = window.grid.setSelectedRow : U ? (vt.cellEdit = !0, vt.cellsubmit = "clientArray", vt.editurl = E.origin, vt.afterEditCell = window.grid.afterEditCell, vt.beforeSaveCell = window.upload.select) : (vt.onSelectRow = null, vt.singleSelectClickMode = "toggle", vt.multiselect = !1), pt && (vt.multiselect = !0, vt.multiboxonly = !1, vt.noCellSelection = !0, vt.onSelectRow = function() {
        const dt = F(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(dt.length), $("row-selected", dt);
      }, vt.onSelectAll = function(dt, mt) {
        $("row-selected", mt ? dt || [] : []);
      }, vt.formatCell = function(dt, mt, He, Ge, Ye) {
        return window.editrow = Ge, window.editcol = Ye, He;
      }, vt.beforeSelectRow = de), E.meta.filters && (vt.postData = { filters: JSON.stringify(E.meta.filters) }), X.value.isTreeView && Object.assign(vt, {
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
      }), F("#grid").jqGrid(vt), X.value.frozenColumns > 0 && F("#grid").jqGrid("setFrozenColumns"), X.value.multiselect && !E.meta.is_popup && F("#cb_grid.cbox").click(window.grid.markAllRows), U && F("th").bindFirst("click", window.upload.validateSort);
      const be = F("#curfilter");
      window.grid.getFilterGroup(F("#grid"), window.initialfilter, !0, be);
    }
    function de(F, U) {
      const pt = window.jQuery(this), vt = this.rows, be = pt.jqGrid("getGridParam", "selrow");
      if (!U.shiftKey && !U.ctrlKey && !U.target.matches('[type="checkbox"]') && pt.jqGrid("resetSelection"), !U.shiftKey || !be) return !0;
      const dt = vt.namedItem(be), mt = vt.namedItem(F), He = pt.jqGrid("getGridParam", "selarrrow"), Ge = dt.rowIndex, Ye = mt.rowIndex;
      for (let Me = Math.min(Ge, Ye); Me <= Math.max(Ge, Ye); Me++)
        Me !== mt.rowIndex ? window.jQuery.inArray(vt[Me].id, He) < 0 && pt.jqGrid("setSelection", vt[Me].id, !1) : window.jQuery.inArray(vt[Me].id, He) >= 0 && pt.jqGrid("setSelection", vt[Me].id, !1);
      return !0;
    }
    function $t() {
      window.upload.save(E.saveCallback || void 0);
    }
    function Ht() {
      window.upload.undo();
    }
    function sn(F) {
      window.jQuery("#actions").val(F), window.jQuery("#actions1 span").text(F), window.grid.runAction(F);
    }
    function ln() {
      window.grid.showCopy();
    }
    function je() {
      window.grid.showUpdate(E.origin);
    }
    function Re() {
      window.grid.showDelete(E.origin);
    }
    function Y() {
      H.showTimeBuckets();
    }
    function at() {
      window.grid.showExport(!0, E.meta.scenario_permissions);
    }
    function xt() {
      window.grid.showCustomize(!1);
    }
    function kt() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(0.5);
    }
    function Z() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function St() {
      window.import_show("", void 0, !0);
    }
    function pe() {
      window.grid.resetFilter();
    }
    function te() {
      window.grid.showFilter();
    }
    function Ue(F) {
      window.grid.showFieldList(F.target);
    }
    function Nn(F) {
      window.grid.keyDownSearch(F);
    }
    function Kr() {
      const F = E.meta.model;
      F && (window.location.href = `${H.prefix}/data/${F.app_label}/${F.model_name}/add/`);
    }
    function cn() {
      const F = window.jQuery, U = document.getElementById("content-main");
      U && (ht = new ResizeObserver(() => {
        F("#grid").setGridWidth(F("#content-main").width());
      }), ht.observe(U), gt = () => {
        let pt = F(window).height() - F("#grid").offset().top - 63;
        pt < 150 && (pt = 150), F("#grid").setGridWidth(F("#content-main").width()), X.value.height || F("#grid").setGridHeight(pt);
      }, F(window).bind("resize", gt));
    }
    function ge(F) {
      if (tt.value) {
        Ft.value = !0, yt = F.clientY, B = document.getElementById("content-main"), bt = B ? B.getBoundingClientRect().height : 0;
        try {
          F.target.setPointerCapture(F.pointerId);
        } catch {
        }
      }
    }
    function fn(F) {
      var vt;
      if (!Ft.value || !B) return;
      const U = Math.max(150, bt + (F.clientY - yt));
      B.style.height = U + "px";
      const pt = (vt = window.jQuery) == null ? void 0 : vt.call(window, "#grid");
      pt && typeof pt.setGridHeight == "function" && pt.setGridHeight(U - 52);
    }
    function hn() {
      var F, U;
      if (Ft.value) {
        Ft.value = !1, B = null;
        try {
          (U = (F = window.grid) == null ? void 0 : F.saveColumnConfiguration) == null || U.call(F);
        } catch {
        }
      }
    }
    function dn() {
      if (!Q.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable()) return;
      const F = window.jQuery;
      F("#content-main").on("dragover", function(U) {
        if (U.originalEvent.dataTransfer.types)
          for (const pt of U.originalEvent.dataTransfer.types)
            pt === "Files" && (F("#content-main").addClass("dropfile"), U.stopPropagation(), U.preventDefault());
      }).on("dragleave", function(U) {
        F("#content-main").removeClass("dropfile"), U.stopPropagation(), U.preventDefault();
      }).on("drop", function(U) {
        U.originalEvent.dataTransfer.files.length > 0 && (window.import_show("", void 0, !0, void 0, U.originalEvent.dataTransfer.files), U.preventDefault());
      });
    }
    return mo(async () => {
      if (await Yn(), he(), ie(), wt.value && wt.value.init && wt.value.init(), wt.value && rt.value)
        try {
          Mo(wt.value, rt.value);
        } catch {
        }
      cn(), dn(), window.addEventListener("pointermove", fn), window.addEventListener("pointerup", hn), $("grid-ready");
    }), Jr(() => {
      const F = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const U of window.gridTooltipList)
          U && typeof U.dispose == "function" && U.dispose();
        window.gridTooltipList = [];
      }
      try {
        xo(wt.value, rt.value);
      } catch {
      }
      wt.value = null, ht && (ht.disconnect(), ht = null), window.removeEventListener("pointermove", fn), window.removeEventListener("pointerup", hn), gt && (F(window).unbind("resize", gt), gt = null);
      try {
        F("#grid").data("jqGrid") && F("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (F, U) => {
      const pt = vo("tooltip");
      return K(), et("div", {
        ref_key: "rootEl",
        ref: rt
      }, [
        os(hs, { meta: M.meta }, {
          filter: as(() => [
            U[3] || (U[3] = Te(" ", -1)),
            X.value.filterable ? (K(), et("span", Of, [
              U[1] || (U[1] = J("span", { id: "curfilter" }, null, -1)),
              U[2] || (U[2] = Te("   ", -1)),
              J("div", Bf, [
                J("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: I(ot)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: Ue,
                  onKeydown: Nn
                }, null, 40, jf),
                At((K(), et("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: te
                }, [...U[0] || (U[0] = [
                  J("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [pt, I(ot)("Filter editor")]
                ]),
                At((K(), et("span", Uf, [
                  J("span", { innerHTML: W.value }, null, 8, Hf)
                ])), [
                  [pt, I(_t)(I(ot)("Bookmark your favorite report configurations"))]
                ])
              ]),
              At((K(), et("div", Gf, [
                J("div", null, [
                  J("i", {
                    id: "resetfilter",
                    onClick: pe,
                    class: "fa fa-times fs-6"
                  })
                ])
              ])), [
                [pt, I(_t)(I(ot)("clear filters"))]
              ])
            ])) : Pt("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        J("div", Yf, [
          J("div", Vf, [
            !X.value.is_popup && X.value.editable && Q.value.haschangeperm ? (K(), et(Ne, { key: 0 }, [
              At((K(), et("span", Xf, [
                J("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: $t,
                  innerHTML: I(_t)(I(ot)("Save"))
                }, null, 8, Wf)
              ])), [
                [pt, I(_t)(I(ot)("save changes"))]
              ]),
              At((K(), et("span", Zf, [
                J("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: Ht,
                  innerHTML: I(_t)(I(ot)("Undo"))
                }, null, 8, Qf)
              ])), [
                [pt, I(_t)(I(ot)("undo changes"))]
              ]),
              st.value.length ? (K(), et(Ne, { key: 0 }, [
                st.value.length === 1 ? (K(), et(Ne, { key: 0 }, [
                  J("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: st.value[0].name
                  }, null, 8, Jf),
                  J("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "actions1",
                    name: st.value[0].name
                  }, Zt(I(_t)(st.value[0].label)), 9, Kf)
                ], 64)) : (K(), et(Ne, { key: 1 }, [
                  U[4] || (U[4] = J("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  J("div", th, [
                    J("button", eh, [
                      J("span", null, Zt(I(_t)(I(ot)("select action"))), 1)
                    ]),
                    J("ul", nh, [
                      (K(!0), et(Ne, null, is(st.value, (vt) => (K(), et("li", {
                        key: vt.name
                      }, [
                        J("a", {
                          class: "dropdown-item",
                          name: vt.name,
                          onClick: yo((be) => sn(vt.name), ["prevent"])
                        }, Zt(I(_t)(vt.label)), 9, rh)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : Pt("", !0)
            ], 64)) : Pt("", !0)
          ]),
          J("div", ih, [
            Q.value.hasaddperm ? At((K(), et("button", {
              key: 0,
              class: "btn btn-sm btn-primary me-1",
              onClick: Kr,
              "data-bs-placement": "top"
            }, [...U[5] || (U[5] = [
              J("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [pt, I(ot)("Create new object")]
            ]) : Pt("", !0),
            At((K(), et("span", oh, [
              Q.value.hasaddperm && !X.value.is_popup && X.value.canDuplicate ? (K(), et("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "copy_selected",
                onClick: ln,
                "data-bs-placement": "top"
              }, [...U[6] || (U[6] = [
                J("span", { class: "fa fa-copy" }, null, -1)
              ])])) : Pt("", !0)
            ])), [
              [pt, I(_t)(I(ot)("Copy selected objects"))]
            ]),
            At((K(), et("span", ah, [
              Q.value.haschangeperm && !X.value.is_popup ? (K(), et("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                id: "edit_selected",
                disabled: "",
                onClick: je,
                "data-bs-placement": "top"
              }, [...U[7] || (U[7] = [
                J("span", { class: "fa fa-edit" }, null, -1)
              ])])) : Pt("", !0)
            ])), [
              [pt, I(ot)("Update objects")]
            ]),
            At((K(), et("span", uh, [
              Q.value.hasdeleteperm && !X.value.is_popup ? (K(), et("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                id: "delete_selected",
                disabled: "",
                "data-bs-placement": "top",
                onClick: Re
              }, [...U[8] || (U[8] = [
                J("span", { class: "fa fa-minus" }, null, -1)
              ])])) : Pt("", !0)
            ])), [
              [pt, I(_t)(I(ot)("Delete selected objects"))]
            ]),
            X.value.hasTimeBuckets ? At((K(), et("button", {
              key: 1,
              class: "btn btn-sm btn-primary me-1",
              onClick: Y,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...U[9] || (U[9] = [
              J("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [pt, I(_t)(I(ot)("set time horizon"))]
            ]) : Pt("", !0),
            Q.value.hasaddperm ? At((K(), et("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: St
            }, [...U[10] || (U[10] = [
              J("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [pt, I(_t)(I(ot)("Import CSV or Excel file"))]
            ]) : Pt("", !0),
            At((K(), et("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: at,
              "data-bs-placement": "top"
            }, [...U[11] || (U[11] = [
              J("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [pt, I(_t)(I(ot)("export as CSV or Excel file"))]
            ]),
            At((K(), et("button", {
              id: "customize",
              class: "btn btn-sm btn-primary me-1",
              onClick: xt,
              "data-bs-placement": "top"
            }, [...U[12] || (U[12] = [
              J("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [pt, I(_t)(I(ot)("customize"))]
            ]),
            Kt.value ? (K(), et(Ne, { key: 3 }, [
              At((K(), et("button", {
                id: "zoomin",
                class: "btn btn-sm btn-primary me-1",
                onClick: kt,
                "data-bs-placement": "top"
              }, [...U[13] || (U[13] = [
                J("span", { class: "fa fa-search-plus" }, null, -1)
              ])])), [
                [pt, I(_t)(I(ot)("zoom in"))]
              ]),
              At((K(), et("button", {
                id: "zoomout",
                class: "btn btn-sm btn-primary me-1",
                onClick: Z,
                "data-bs-placement": "top"
              }, [...U[14] || (U[14] = [
                J("span", { class: "fa fa-search-minus" }, null, -1)
              ])])), [
                [pt, I(_t)(I(ot)("zoom out"))]
              ])
            ], 64)) : Pt("", !0)
          ])
        ]),
        _o(F.$slots, "before-table"),
        U[15] || (U[15] = J("div", {
          class: "row",
          id: "main-row",
          style: { "text-align": "center" }
        }, [
          J("div", {
            id: "content-main",
            class: "col",
            style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
          }, [
            J("table", {
              id: "grid",
              class: "table table-striped",
              style: { "background-color": "white" }
            }),
            J("div", { id: "gridpager" })
          ])
        ], -1)),
        J("div", sh, [
          J("span", {
            id: "resize-handle",
            class: "fa fa-bars handle",
            style: us({ display: tt.value ? "inline-block" : "none", touchAction: "none", cursor: "ns-resize" }),
            onPointerdown: ge
          }, null, 36)
        ])
      ], 512);
    };
  }
}, ch = {
  key: 0,
  id: "filterform"
}, fh = { class: "input-group d-inline-flex w-auto" }, hh = ["placeholder"], dh = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, ph = ["innerHTML"], gh = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, mh = { class: "row" }, vh = {
  id: "save_undo",
  class: "col-auto"
}, _h = { class: "d-inline-block" }, yh = ["innerHTML"], wh = { class: "d-inline-block" }, bh = ["innerHTML"], Mh = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, xh = {
  key: 0,
  class: "btn-group me-1",
  role: "group"
}, kh = {
  __name: "FrepplePivotGrid",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    rendererFactory: { type: Function, default: null }
  },
  setup(M) {
    const c = M, E = An(), $ = ss(), H = fe(null), rt = fe(null), X = zt(() => c.meta.report || {}), it = zt(() => c.meta.permissions || {}), ft = zt(() => c.meta.mode || "table"), tt = zt(() => Array.isArray(c.meta.args) && c.meta.args.length > 0);
    let Q = null, st = null;
    const W = zt(() => {
      const Y = c.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(Y).sort().map(
        (xt) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${xt}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${_t(ot("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function ht() {
      const Y = c.search && c.search.length > 0;
      return c.origin + (Y ? c.search + "&format=json" : "?format=json");
    }
    function gt(Y, at) {
      return !Y || !Y.trim() ? at : new Function("return [" + Y + "];")();
    }
    function Ft(Y, at) {
      return !Y || !Y.trim() ? at : new Function("return (" + Y + ");")();
    }
    function yt() {
      const Y = gt(c.meta.colmodel, []), at = c.meta.preferences || {};
      if (ft.value === "graph")
        return [
          ...Y,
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
      const xt = [
        ...Y,
        {
          name: "columns",
          label: " ",
          sortable: !1,
          width: at.label_width || 150,
          align: "left",
          formatter: window.grid.pivotcolumns,
          search: !1,
          frozen: !0,
          title: !1
        }
      ];
      for (const kt of c.meta.timebuckets || [])
        xt.push({
          name: kt.name,
          label: kt.history ? `<i style="font-weight:normal">${kt.name}</i>` : kt.name,
          history: !!kt.history,
          startdate: kt.startdate,
          enddate: kt.enddate,
          sortable: !1,
          width: 90,
          align: "center",
          formatter: (Z, St, pe) => Q.crosses(Z, St, pe),
          search: !1,
          title: !1,
          headerTitle: kt.header
        });
      return xt;
    }
    function bt() {
      var St;
      window.reportkey = c.meta.reportkey, Qr(c.meta), window.initialfilter = c.meta.filters || void 0, window.default_sort = c.meta.default_sort || "", window.currency = "";
      const Y = Ft(
        c.meta.cross_list ? "[" + c.meta.cross_list + "]" : "",
        []
      ), at = Ft(c.meta.cross_idx, []), xt = c.meta.timebuckets || [];
      window.cross = Y, window.cross_idx = at, window.timebuckets = xt, po({ timebuckets: xt, formatNumber: (St = window.grid) == null ? void 0 : St.formatNumber });
      const kt = {
        prefix: E.prefix,
        t: ot,
        dateStyleWithHours: !!c.meta.date_style_with_hours,
        mode: c.meta.mode || "table",
        store: E,
        extra: c.meta.extra || {},
        d3: It,
        graph: ze
      }, Z = c.rendererFactory;
      Q = ls(
        (pe) => Z ? Z(pe, c.meta) : null,
        kt
      ), Q && (Q.init(Y, at, xt), typeof Q.installGlobals == "function" && Q.installGlobals());
    }
    function B() {
      const Y = window.jQuery, at = X.value.editable && it.value.haschangeperm, xt = tt.value || ft.value === "graph", kt = {
        url: ht(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(Z) {
          try {
            Z && E.menuVersion != null && Z.setRequestHeader("X-Menu-Version", String(E.menuVersion));
          } catch {
          }
        },
        colModel: yt(),
        rowNum: c.meta.pagesize,
        rowList: [
          `${c.meta.pagesize}:${c.meta.pagesize}`,
          `${5 * c.meta.pagesize}:${5 * c.meta.pagesize}`,
          `${10 * c.meta.pagesize}:${10 * c.meta.pagesize}`,
          `9999999:${ot("All")}`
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
          if (Y("#tooltip").css("display", "none"), window.bootstrap && window.bootstrap.Tooltip) {
            if (window.pivotTooltipList && window.pivotTooltipList.length)
              for (const St of window.pivotTooltipList)
                St && typeof St.dispose == "function" && St.dispose();
            window.pivotTooltipList = [];
            const Z = document.querySelectorAll('#grid .fa-warning[data-bs-toggle="tooltip"]');
            window.pivotTooltipList = [...Z].map(
              (St) => window.bootstrap.Tooltip.getOrCreateInstance(St, {
                container: "body",
                trigger: "hover",
                placement: St.getAttribute("data-bs-placement") || "left",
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
        onPaging: (Z) => window.grid.saveColumnConfiguration(Z),
        autowidth: !0,
        shrinkToFit: ft.value !== "table",
        searching: {
          multipleSearch: !0,
          multipleGroup: !0,
          closeOnEscape: !0,
          searchOnEnter: !0,
          searchOperators: !0,
          zIndex: 5e3,
          width: 700
        },
        loadError: function(Z) {
          if (Z.status === 401) {
            window.location.reload();
            return;
          }
          Y("#load_grid").show(), Z.status === 200 ? (Y("#curerror").html(ot("Warning: no data found")), Y("#grid").clearGridData()) : Y("#curerror").html(ot("Error") + ":&nbsp;" + Z.status + "&nbsp;" + Z.statusText);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (Z) => Z.item[Z.cmName] === void 0 || Z.item[Z.cmName] === null || Z.item[Z.cmName] === ""
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (Z) => Z.item[Z.cmName] === void 0 || Z.item[Z.cmName] === null || Z.item[Z.cmName] === ""
          }
        },
        height: X.value.height ? X.value.height : Math.max(150, Y(window).height() - Y("#grid").offset().top - X.value.heightmargin)
      };
      at ? (kt.cellsubmit = "clientArray", kt.editurl = c.origin, kt.beforeSaveCell = window.upload.select) : (kt.onSelectRow = function() {
        Y(this).resetSelection();
      }, kt.formatCell = function(Z, St, pe, te, Ue) {
        return window.editrow = te, window.editcol = Ue, pe;
      }), c.meta.filters && (kt.postData = { filters: JSON.stringify(c.meta.filters) }, kt.search = !0), xt && Q ? kt.loadComplete = (Z) => {
        try {
          Z && Z.meta && E.setReportMeta(c.origin, Z.meta);
        } catch {
        }
        try {
          Z && Z.preferences && (E.preferences = { ...E.preferences || {}, [c.meta.reportkey]: Z.preferences }, Qr({ preferences: Z.preferences, favorites: Z.preferences.favorites || {} }));
        } catch {
        }
        try {
          E.syncMenu && E.syncMenu(Z);
        } catch {
        }
        try {
          Mo(Q, H.value, Z);
        } catch (St) {
          console.error("Failed to draw pivot graphs", St);
        }
      } : kt.loadComplete = (Z) => {
        try {
          E.syncMenu && E.syncMenu(Z);
        } catch {
        }
      }, Y("#grid").jqGrid(kt), ft.value === "table" && Y("#grid").jqGrid("setFrozenColumns"), c.meta.filters && window.grid.getFilterGroup(Y("#grid"), c.meta.filters, !0, Y("#curfilter")), at && Y("th").bindFirst("click", window.upload.validateSort);
    }
    function wt(Y) {
      c.search && c.search.length;
      const at = (c.search || "").replace(/[?&]mode=(table|graph)/, ""), xt = `${at}${at.length ? "&" : "?"}mode=${Y}`;
      $.push($.currentRoute.value.path + xt);
    }
    function Kt() {
      window.upload.save();
    }
    function Lt() {
      window.upload.undo();
    }
    function we() {
      E.showTimeBuckets();
    }
    function he() {
      window.grid.showExport(!1, c.meta.scenario_permissions);
    }
    function ie() {
      window.grid.showCustomize(!0);
    }
    function de() {
      window.import_show("", void 0, !0);
    }
    function $t() {
      window.grid.resetFilter();
    }
    function Ht() {
      window.grid.showFilter();
    }
    function sn(Y) {
      window.grid.showFieldList(Y.target);
    }
    function ln(Y) {
      window.grid.keyDownSearch(Y);
    }
    mo(async () => {
      if (await Yn(), bt(), tt.value && je(), B(), X.value.height) {
        const Y = window.jQuery;
        Y("#grid").gridResize({
          handles: "s",
          minHeight: X.value.height,
          resize: () => {
            clearTimeout(st), st = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", Re);
    });
    function je() {
      var kt, Z;
      const Y = window.jQuery, at = rt.value || (((Z = (kt = H.value) == null ? void 0 : kt.querySelector) == null ? void 0 : Z.call(kt, "#graph")) ?? document.getElementById("graph"));
      if (!at) return;
      try {
        if (Q && typeof Q.singleSize == "function") {
          const St = Q.singleSize(at, { mode: ft.value });
          if (St && St.width > 0 && St.height > 0) {
            Y(at).width(St.width).height(St.height);
            return;
          }
        }
      } catch {
      }
      const xt = Y(window).height();
      Y(at).width(Y(window).width() - 60).height(xt > 800 || xt < 550 ? ft.value === "graph" ? 360 : 400 : xt - 450);
    }
    function Re() {
      const Y = window.jQuery;
      (tt.value || ft.value === "graph") && Y("#grid").jqGrid("getGridParam", "width") !== Y("#content-main").width() && (je(), clearTimeout(st), st = setTimeout(() => Y("#grid").trigger("reloadGrid"), 200)), Y("#grid").setGridWidth(Y("#content-main").width());
    }
    return Jr(() => {
      const Y = window.jQuery;
      if (window.removeEventListener("resize", Re), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const at of window.pivotTooltipList)
          at && typeof at.dispose == "function" && at.dispose();
        window.pivotTooltipList = [];
      }
      try {
        xo(Q, H.value);
      } catch {
      }
      Q = null, po();
      try {
        Y("#grid").data("jqGrid") && Y("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (Y, at) => {
      const xt = vo("tooltip");
      return K(), et("div", {
        ref_key: "rootEl",
        ref: H
      }, [
        os(hs, { meta: M.meta }, {
          filter: as(() => [
            X.value.filterable && !tt.value ? (K(), et("span", ch, [
              at[3] || (at[3] = J("span", { id: "curfilter" }, null, -1)),
              at[4] || (at[4] = Te("   ", -1)),
              J("div", fh, [
                J("input", {
                  id: "addsearch",
                  class: "form-control",
                  placeholder: I(ot)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: sn,
                  onKeydown: ln
                }, null, 40, hh),
                At((K(), et("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: Ht
                }, [...at[2] || (at[2] = [
                  J("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [xt, I(ot)("Filter editor")]
                ]),
                At((K(), et("span", dh, [
                  J("span", { innerHTML: W.value }, null, 8, ph)
                ])), [
                  [xt, I(_t)(I(ot)("Bookmark your favorite report configurations"))]
                ])
              ]),
              At((K(), et("div", gh, [
                J("div", null, [
                  J("i", {
                    id: "resetfilter",
                    onClick: $t,
                    class: "fa fa-times fs-6"
                  })
                ])
              ])), [
                [xt, I(_t)(I(ot)("clear filters"))]
              ])
            ])) : Pt("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        J("div", mh, [
          J("div", vh, [
            !M.meta.is_popup && X.value.editable && it.value.haschangeperm ? (K(), et(Ne, { key: 0 }, [
              At((K(), et("span", _h, [
                J("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: Kt,
                  innerHTML: I(_t)(I(ot)("Save"))
                }, null, 8, yh)
              ])), [
                [xt, I(_t)(I(ot)("save changes"))]
              ]),
              At((K(), et("span", wh, [
                J("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: Lt,
                  innerHTML: I(_t)(I(ot)("Undo"))
                }, null, 8, bh)
              ])), [
                [xt, I(_t)(I(ot)("undo changes"))]
              ])
            ], 64)) : Pt("", !0)
          ]),
          J("div", Mh, [
            X.value.hasTimeBuckets && !tt.value ? (K(), et("div", xh, [
              At((K(), et("button", {
                "data-bs-placement": "top",
                class: ho(["btn", "btn-sm", "btn-primary", ft.value === "table" ? "active" : ""]),
                type: "button",
                id: "gridmode",
                name: "mode",
                onClick: at[0] || (at[0] = (kt) => wt("table"))
              }, [...at[5] || (at[5] = [
                J("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [xt, I(_t)(I(ot)("display table"))]
              ]),
              At((K(), et("button", {
                "data-bs-placement": "top",
                class: ho(["btn", "btn-sm", "btn-primary", ft.value === "graph" ? "active" : ""]),
                type: "button",
                id: "graphmode",
                name: "mode",
                onClick: at[1] || (at[1] = (kt) => wt("graph"))
              }, [...at[6] || (at[6] = [
                J("span", {
                  class: "fa fa-picture-o fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [xt, I(_t)(I(ot)("display graph"))]
              ])
            ])) : Pt("", !0),
            X.value.hasTimeBuckets ? At((K(), et("button", {
              key: 1,
              class: "btn btn-sm btn-primary me-1",
              onClick: we,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...at[7] || (at[7] = [
              J("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [xt, I(_t)(I(ot)("set time horizon"))]
            ]) : Pt("", !0),
            X.value.editable && it.value.haschangeperm ? At((K(), et("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
              onClick: de,
              "data-bs-placement": "top"
            }, [...at[8] || (at[8] = [
              J("span", {
                id: "csvimport",
                class: "fa fa-arrow-up"
              }, null, -1)
            ])])), [
              [xt, I(_t)(I(ot)("Import CSV or Excel file"))]
            ]) : Pt("", !0),
            At((K(), et("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: he,
              "data-bs-placement": "top"
            }, [...at[9] || (at[9] = [
              J("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [xt, I(_t)(I(ot)("export as CSV or Excel file"))]
            ]),
            At((K(), et("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: ie,
              "data-bs-placement": "top"
            }, [...at[10] || (at[10] = [
              J("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [xt, I(_t)(I(ot)("customize"))]
            ])
          ])
        ]),
        tt.value ? (K(), et("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: rt,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : Pt("", !0),
        at[11] || (at[11] = df('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ], 512);
    };
  }
}, Sh = {
  key: 0,
  class: "alert alert-warning m-2",
  role: "alert"
}, Gh = {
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
    const $ = M, H = E, { el: rt, renderer: X, error: it, mount: ft, update: tt, remount: Q } = kf({
      factory: (st) => $.factory(st),
      rendererOptions: () => $.rendererOptions,
      data: () => $.data,
      mountArgs: () => $.mountArgs,
      autoResize: $.autoResize,
      onMount: (st) => {
        H("mounted", st), H("ready", st);
      },
      onUpdate: (st) => H("updated", st)
    });
    return Vn(it, (st) => {
      st && H("error", st);
    }), c({ el: rt, renderer: X, mount: ft, update: tt, remount: Q }), (st, W) => (K(), et("div", {
      ref_key: "el",
      ref: rt,
      class: "d3-chart",
      style: us(M.style)
    }, [
      _o(st.$slots, "default"),
      I(it) ? (K(), et("div", Sh, Zt(I(ot)("Chart could not be rendered.")), 1)) : Pt("", !0)
    ], 4));
  }
}, Ch = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, Eh = ["href"], ds = {
  __name: "NotFound",
  setup(M) {
    const c = An(), E = zt(() => c.base);
    return ($, H) => (K(), et("div", Ch, [
      Te(Zt(I(ot)("Page not found:")) + " " + Zt($.$route.path) + ". ", 1),
      J("a", {
        href: E.value + "/",
        class: "text-decoration-underline ms-2"
      }, Zt(I(ot)("Back to dashboard")), 9, Eh)
    ]));
  }
}, Ah = {
  key: 0,
  class: "text-center mt-5"
}, Nh = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Yh = {
  __name: "GridReportView",
  props: {
    // Owned by the app route that declares this screen (the routes are the
    // registry): a factory returning cell-formatter globals for the colmodel.
    formatterFactory: { type: Function, default: null },
    // Same for tree renderers (pegging / supply path force graphs).
    treeFactory: { type: Function, default: null }
  },
  setup(M) {
    const { meta: c, loading: E, error: $, isNotFound: H, reload: rt, origin: X, search: it } = fs(["grid", "pegging"]);
    return (ft, tt) => (K(), et("div", null, [
      I(E) ? (K(), et("div", Ah, [...tt[1] || (tt[1] = [
        J("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : I(H) ? (K(), Zr(ds, { key: 1 })) : I($) ? (K(), et("div", Nh, [
        Te(Zt(I(ot)("Failed to load this report.")) + " ", 1),
        J("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: tt[0] || (tt[0] = yo((...Q) => I(rt) && I(rt)(...Q), ["prevent"]))
        }, Zt(I(ot)("Retry")), 1)
      ])) : I(c) ? (K(), Zr(lh, {
        key: 3,
        meta: I(c),
        origin: I(X),
        search: I(it),
        "formatter-factory": M.formatterFactory,
        "tree-factory": M.treeFactory
      }, null, 8, ["meta", "origin", "search", "formatter-factory", "tree-factory"])) : Pt("", !0)
    ]));
  }
}, zh = {
  key: 0,
  class: "text-center mt-5"
}, Th = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Vh = {
  __name: "PivotReportView",
  props: {
    // Owned by the app route that declares this screen (the routes are the
    // registry): a factory turning renderer options into a D3 pivot renderer.
    rendererFactory: { type: Function, default: null }
  },
  setup(M) {
    const { meta: c, loading: E, error: $, isNotFound: H, reload: rt, origin: X, search: it } = fs(["pivot"]);
    return (ft, tt) => (K(), et("div", null, [
      I(E) ? (K(), et("div", zh, [...tt[1] || (tt[1] = [
        J("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : I(H) ? (K(), Zr(ds, { key: 1 })) : I($) ? (K(), et("div", Th, [
        Te(Zt(I(ot)("Failed to load this report.")) + " ", 1),
        J("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: tt[0] || (tt[0] = yo((...Q) => I(rt) && I(rt)(...Q), ["prevent"]))
        }, Zt(I(ot)("Retry")), 1)
      ])) : I(c) ? (K(), Zr(kh, {
        key: 3,
        meta: I(c),
        origin: I(X),
        search: I(it),
        "renderer-factory": M.rendererFactory
      }, null, 8, ["meta", "origin", "search", "renderer-factory"])) : Pt("", !0)
    ]));
  }
};
export {
  Gh as D3Chart,
  hs as DetailHeader,
  lh as FreppleGrid,
  kh as FrepplePivotGrid,
  Yh as GridReportView,
  ds as NotFound,
  Vh as PivotReportView,
  Ju as THEME_BOOTSTRAP_ID,
  Ku as THEME_FONTS_ID,
  Be as apiFetch,
  Qu as apiGet,
  vf as apiPost,
  es as applyTheme,
  Hh as callWidget,
  _t as capfirst,
  Uh as clearScopedSvgs,
  Sf as consumeEmbeddedBootstrap,
  It as d3,
  Ef as fetchReportPreferences,
  gf as getCsrfToken,
  ko as getEmbeddedBootstrap,
  ze as graph,
  wo as i18nVersion,
  Fh as interpolate,
  Oh as measureSingle,
  Bh as measureWidth,
  Dh as onJsonResponse,
  Qr as publishPreferences,
  qh as reloadCatalog,
  $h as resolveSingleElement,
  jh as resolveTargets,
  ot as t,
  kf as useD3Chart,
  Cf as useReportMeta,
  fs as useReportScreen,
  An as useSpaStore,
  Ih as useWidgetSnippet
};
