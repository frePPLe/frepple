import { defineStore as $f } from "pinia";
import { ref as ln, shallowRef as Fi, onMounted as Xo, nextTick as Rr, watch as Or, toValue as Oi, onBeforeUnmount as Bi, toRaw as Pi, computed as _e, resolveDirective as Zo, openBlock as Qt, createElementBlock as Zt, Fragment as wn, createElementVNode as It, createTextVNode as xn, toDisplayString as He, renderSlot as Jo, withDirectives as me, unref as yt, createCommentVNode as be, renderList as El, normalizeClass as Yo, createVNode as $l, withCtx as Nl, withModifiers as Ko, normalizeStyle as Tl, createStaticVNode as Nf, createBlock as qi } from "vue";
import { useRoute as Tf, useRouter as zl } from "vue-router";
function zf() {
  const h = "csrftoken=", u = decodeURIComponent(document.cookie);
  for (let M of u.split(";"))
    if (M = M.trim(), M.indexOf(h) === 0) return M.substring(h.length);
  return "";
}
const Li = [];
function Mp(h) {
  return typeof h == "function" && Li.push(h), () => {
    const u = Li.indexOf(h);
    u !== -1 && Li.splice(u, 1);
  };
}
function Rf(h, u) {
  if (!(!h || typeof h != "object"))
    for (const M of Li.slice())
      try {
        M(h, u);
      } catch {
      }
}
async function Tn(h, u = {}, M = null) {
  const X = (M && M.prefix || "") + h, Q = (u.method || "GET").toUpperCase(), E = { "X-Requested-With": "XMLHttpRequest", ...u.headers || {} };
  M && M.menuVersion != null && !E["X-Menu-Version"] && (E["X-Menu-Version"] = String(M.menuVersion)), u.body && !E["Content-Type"] && typeof u.body == "string" && (E["Content-Type"] = "application/json"), Q !== "GET" && Q !== "HEAD" && Q !== "OPTIONS" && (E["X-CSRFToken"] = zf());
  const F = await fetch(X, {
    credentials: "same-origin",
    ...u,
    method: Q,
    headers: E
  });
  if (F.status === 401) {
    const L = F.headers.get("X-Login-URL");
    throw L ? window.location.href = L : window.location.reload(), new Error("Session expired");
  }
  if (F.redirected && (F.headers.get("content-type") || "").toLowerCase().includes("text/html"))
    throw window.location.reload(), new Error("Session expired");
  if (!F.ok) {
    const L = await F.text().catch(() => ""), D = new Error(`Request failed (${F.status})`);
    throw D.status = F.status, D.detail = L, D;
  }
  if ((F.headers.get("content-type") || "").includes("application/json")) {
    const L = await F.json();
    return Rf(L, M), L;
  }
  return F.text();
}
function yl(h, u = null, M = {}) {
  return Tn(h, { ...M, method: "GET" }, u);
}
function Of(h, u, M = null, C = {}) {
  return Tn(
    h,
    {
      ...C,
      method: "POST",
      body: typeof u == "string" ? u : JSON.stringify(u)
    },
    M
  );
}
const vl = "spa-theme-bootstrap", wl = "spa-theme-fonts";
function bl(h) {
  return `/static/${h.replace(/^\/+/, "")}`;
}
function xl(h) {
  if (!h || typeof document > "u") return;
  let u = document.getElementById(vl);
  u || (u = document.createElement("link"), u.id = vl, u.rel = "stylesheet", document.head.appendChild(u)), u.href = bl(`css/${h}/bootstrap.min.css`);
  let M = document.getElementById(wl);
  M || (M = document.createElement("link"), M.id = wl, M.rel = "stylesheet", document.head.appendChild(M)), M.href = bl(`css/${h}/fonts.css`);
}
const Pf = 10;
function Ff() {
  const h = window.__SPA__ && window.__SPA__.breadcrumbs || [];
  return Array.isArray(h) ? h : [];
}
const fr = $f("spa", {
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
    breadcrumbs: Ff(),
    loaded: !1,
    loading: !1,
    error: null
  }),
  getters: {
    themes: (h) => h.ui.themes || [],
    theme: (h) => h.ui.theme || "earth",
    language: (h) => h.ui.language || "en",
    isStaff: (h) => !!(h.user && h.user.is_staff),
    isAuthenticated: (h) => !!(h.user && h.user.username),
    scenarios: (h) => h.scenario && h.scenario.available || [],
    currentScenario: (h) => h.scenario && h.scenario.current || {},
    /** Absolute base URL used to reach the frePPLe C++ planning engine. */
    serviceUrl: (h) => h.webservice.proxied ? `${h.prefix}/svc/${h.database}/` : `${location.protocol}//${h.webservice.port}/`
  },
  actions: {
    seedFromWindow(h) {
      if (h) {
        if (typeof h.base == "string") {
          this.base = h.base;
          const u = h.base.endsWith("/") && h.base.length > 1 ? h.base.slice(0, -1) : h.base;
          this.prefix = u === "/" ? "" : u;
        }
        typeof h.menu_version < "u" && (this.menuVersion = h.menu_version), h.version && (this.ui = { ...this.ui, version: h.version });
      }
    },
    apply(h) {
      this.prefix = h.prefix || "", this.database = h.database || "default", this.user = h.user || {}, this.scenario = h.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...h.ui || {} }, this.menu = h.menu || [], this.menuVersion = h.menu_version || 0, this.webservice = h.webservice || this.webservice, this.horizon = h.horizon || this.horizon, this.unreadMessages = h.unread_messages || 0, this.messages = h.messages || [], this.preferences = h.preferences || this.preferences || {}, this.spaApps = h.spa_apps || h.spaApps || this.spaApps || [], xl(this.ui.theme);
    },
    async load() {
      this.loading = !0, this.error = null;
      try {
        const h = await Tn("/spa/api/bootstrap/", {}, this);
        return this.apply(h), this.loaded = !0, h;
      } catch (h) {
        throw this.error = h, h;
      } finally {
        this.loading = !1;
      }
    },
    async refreshMenu(h) {
      try {
        const u = await Tn(
          "/spa/api/bootstrap/",
          h ? { signal: h } : {},
          this
        );
        return this.menu = u.menu || this.menu, this.menuVersion = u.menu_version || this.menuVersion, this.unreadMessages = u.unread_messages ?? this.unreadMessages, (u.spa_apps || u.spaApps) && (this.spaApps = u.spa_apps || u.spaApps), u;
      } catch (u) {
        throw console.warn("Failed to refresh the navigation menu", u), u;
      }
    },
    async refreshUnread() {
      try {
        const h = await Tn("/inbox/", {}, this);
        h && typeof h.unread == "number" && (this.unreadMessages = h.unread);
      } catch {
      }
    },
    setTheme(h) {
      this.ui = { ...this.ui, theme: h }, xl(h);
    },
    /**
     * Apply a menu pushed together with a data response (same mechanism as
     * the per-report preferences sync). Returns true when the shell state
     * changed. Best-effort: never throws.
     */
    syncMenu(h) {
      try {
        if (!h || typeof h != "object") return !1;
        const u = h.menu_version != null ? h.menu_version : h.menuVersion;
        if (typeof u != "number" || !(u > (this.menuVersion || 0)))
          return !1;
        h.menu && (this.menu = h.menu), this.menuVersion = u;
        const M = h.spa_apps || h.spaApps;
        return M && (this.spaApps = M), !0;
      } catch {
        return !1;
      }
    },
    pushCrumb(h, u) {
      if (!h) return;
      const M = h.charAt(0).toUpperCase() + h.slice(1), C = this.breadcrumbs.slice(), X = C.findIndex((Q) => Q.title.toLowerCase() === M.toLowerCase());
      if (X !== -1)
        C.splice(X, 1), C.push({ title: M, url: u });
      else
        for (C.push({ title: M, url: u }); C.length > Pf; ) C.shift();
      this.breadcrumbs = C;
    },
    setBreadcrumbs(h) {
      this.breadcrumbs = Array.isArray(h) ? h : [];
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
    async saveHorizon(h) {
      const u = new URLSearchParams(h).toString();
      await Tn(
        "/horizon/",
        {
          method: "POST",
          body: u,
          headers: { "Content-Type": "application/x-www-form-urlencoded" }
        },
        this
      ), this.horizon = { ...this.horizon, user: { ...this.horizon.user, ...h } };
    },
    getReportMeta(h) {
      return this.reportMeta && this.reportMeta[h] || null;
    },
    setReportMeta(h, u) {
      !h || !u || (this.reportMeta = { ...this.reportMeta || {}, [h]: u });
    },
    async saveSettings(h) {
      const u = await Of("/settings/", h, this);
      if (h && typeof h == "object") {
        const M = { ...this.preferences || {} };
        for (const C of Object.keys(h))
          M[C] = { ...M[C] || {}, ...h[C] || {} };
        this.preferences = M;
      }
      return u;
    }
  }
}), ta = ln(0);
function Kt(h) {
  return h ? (ta.value, typeof window < "u" && typeof window.gettext == "function" ? window.gettext(h) : h) : "";
}
function kp(h, u) {
  return ta.value, typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(h, u) : h;
}
function se(h) {
  return h ? h.charAt(0).toUpperCase() + h.slice(1) : "";
}
async function Sp() {
  typeof window > "u" || typeof document > "u" || (await new Promise((h, u) => {
    const M = document.createElement("script");
    M.src = `/data/jsi18n/?_=${Date.now()}`, M.async = !0, M.onload = () => {
      M.remove(), h();
    }, M.onerror = () => {
      M.remove(), u(new Error("catalog reload failed"));
    }, document.head.appendChild(M);
  }), ta.value += 1);
}
const Cp = "operationplan:mount-request", Ap = "operationplan:mounted", Ep = "operationplan:unmount-request", $p = "operationplan:unmounted";
function Np(h, u, M = {}, C = 8e3) {
  return new Promise((X, Q) => {
    const E = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let F = null;
    function R(L) {
      const D = L && L.detail ? L.detail : {};
      D.requestId === E && (F && clearTimeout(F), document.removeEventListener(u, R), D.ok ? X(D) : Q(new Error(D.error || `operationplan widget ${h} failed`)));
    }
    document.addEventListener(u, R), F = setTimeout(() => {
      document.removeEventListener(u, R), Q(new Error(`operationplan widget ${h} timed out`));
    }, C), document.dispatchEvent(new CustomEvent(h, { detail: { ...M, requestId: E } }));
  });
}
function Lf(h) {
  return h && h.__esModule && Object.prototype.hasOwnProperty.call(h, "default") ? h.default : h;
}
var Wo = { exports: {} }, Ml;
function qf() {
  return Ml || (Ml = 1, (function(h) {
    (function() {
      var u = {
        version: "3.5.17"
      }, M = [].slice, C = function(t) {
        return M.call(t);
      }, X = this.document;
      function Q(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function E(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (X)
        try {
          C(X.documentElement.childNodes)[0].nodeType;
        } catch {
          C = function(e) {
            for (var n = e.length, r = new Array(n); n--; ) r[n] = e[n];
            return r;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), X)
        try {
          X.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var F = this.Element.prototype, R = F.setAttribute, L = F.setAttributeNS, D = this.CSSStyleDeclaration.prototype, pt = D.setProperty;
          F.setAttribute = function(e, n) {
            R.call(this, e, n + "");
          }, F.setAttributeNS = function(e, n, r) {
            L.call(this, e, n, r + "");
          }, D.setProperty = function(e, n, r) {
            pt.call(this, e, n + "", r);
          };
        }
      u.ascending = J;
      function J(t, e) {
        return t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
      }
      u.descending = function(t, e) {
        return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
      }, u.min = function(t, e) {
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
      }, u.max = function(t, e) {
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
      }, u.extent = function(t, e) {
        var n = -1, r = t.length, i, o, s;
        if (arguments.length === 1) {
          for (; ++n < r; ) if ((o = t[n]) != null && o >= o) {
            i = s = o;
            break;
          }
          for (; ++n < r; ) (o = t[n]) != null && (i > o && (i = o), s < o && (s = o));
        } else {
          for (; ++n < r; ) if ((o = e.call(t, t[n], n)) != null && o >= o) {
            i = s = o;
            break;
          }
          for (; ++n < r; ) (o = e.call(t, t[n], n)) != null && (i > o && (i = o), s < o && (s = o));
        }
        return [i, s];
      };
      function _t(t) {
        return t === null ? NaN : +t;
      }
      function ht(t) {
        return !isNaN(t);
      }
      u.sum = function(t, e) {
        var n = 0, r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) ht(i = +t[o]) && (n += i);
        else
          for (; ++o < r; ) ht(i = +e.call(t, t[o], o)) && (n += i);
        return n;
      }, u.mean = function(t, e) {
        var n = 0, r = t.length, i, o = -1, s = r;
        if (arguments.length === 1)
          for (; ++o < r; ) ht(i = _t(t[o])) ? n += i : --s;
        else
          for (; ++o < r; ) ht(i = _t(e.call(t, t[o], o))) ? n += i : --s;
        if (s) return n / s;
      }, u.quantile = function(t, e) {
        var n = (t.length - 1) * e + 1, r = Math.floor(n), i = +t[r - 1], o = n - r;
        return o ? i + o * (t[r] - i) : i;
      }, u.median = function(t, e) {
        var n = [], r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) ht(i = _t(t[o])) && n.push(i);
        else
          for (; ++o < r; ) ht(i = _t(e.call(t, t[o], o))) && n.push(i);
        if (n.length) return u.quantile(n.sort(J), 0.5);
      }, u.variance = function(t, e) {
        var n = t.length, r = 0, i, o, s = 0, a = -1, l = 0;
        if (arguments.length === 1)
          for (; ++a < n; )
            ht(i = _t(t[a])) && (o = i - r, r += o / ++l, s += o * (i - r));
        else
          for (; ++a < n; )
            ht(i = _t(e.call(t, t[a], a))) && (o = i - r, r += o / ++l, s += o * (i - r));
        if (l > 1) return s / (l - 1);
      }, u.deviation = function() {
        var t = u.variance.apply(this, arguments);
        return t && Math.sqrt(t);
      };
      function jt(t) {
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
      var kt = jt(J);
      u.bisectLeft = kt.left, u.bisect = u.bisectRight = kt.right, u.bisector = function(t) {
        return jt(t.length === 1 ? function(e, n) {
          return J(t(e), n);
        } : t);
      }, u.shuffle = function(t, e, n) {
        (r = arguments.length) < 3 && (n = t.length, r < 2 && (e = 0));
        for (var r = n - e, i, o; r; )
          o = Math.random() * r-- | 0, i = t[r + e], t[r + e] = t[o + e], t[o + e] = i;
        return t;
      }, u.permute = function(t, e) {
        for (var n = e.length, r = new Array(n); n--; ) r[n] = t[e[n]];
        return r;
      }, u.pairs = function(t) {
        for (var e = 0, n = t.length - 1, r = t[0], i = new Array(n < 0 ? 0 : n); e < n; ) i[e] = [r, r = t[++e]];
        return i;
      }, u.transpose = function(t) {
        if (!(o = t.length)) return [];
        for (var e = -1, n = u.min(t, Ot), r = new Array(n); ++e < n; )
          for (var i = -1, o, s = r[e] = new Array(o); ++i < o; )
            s[i] = t[i][e];
        return r;
      };
      function Ot(t) {
        return t.length;
      }
      u.zip = function() {
        return u.transpose(arguments);
      }, u.keys = function(t) {
        var e = [];
        for (var n in t) e.push(n);
        return e;
      }, u.values = function(t) {
        var e = [];
        for (var n in t) e.push(t[n]);
        return e;
      }, u.entries = function(t) {
        var e = [];
        for (var n in t) e.push({
          key: n,
          value: t[n]
        });
        return e;
      }, u.merge = function(t) {
        for (var e = t.length, n, r = -1, i = 0, o, s; ++r < e; ) i += t[r].length;
        for (o = new Array(i); --e >= 0; )
          for (s = t[e], n = s.length; --n >= 0; )
            o[--i] = s[n];
        return o;
      };
      var et = Math.abs;
      u.range = function(t, e, n) {
        if (arguments.length < 3 && (n = 1, arguments.length < 2 && (e = t, t = 0)), (e - t) / n === 1 / 0) throw new Error("infinite range");
        var r = [], i = qt(et(n)), o = -1, s;
        if (t *= i, e *= i, n *= i, n < 0) for (; (s = t + n * ++o) > e; ) r.push(s / i);
        else for (; (s = t + n * ++o) < e; ) r.push(s / i);
        return r;
      };
      function qt(t) {
        for (var e = 1; t * e % 1; ) e *= 10;
        return e;
      }
      function vt(t, e) {
        for (var n in e)
          Object.defineProperty(t.prototype, n, {
            value: e[n],
            enumerable: !1
          });
      }
      u.map = function(t, e) {
        var n = new Lt();
        if (t instanceof Lt)
          t.forEach(function(a, l) {
            n.set(a, l);
          });
        else if (Array.isArray(t)) {
          var r = -1, i = t.length, o;
          if (arguments.length === 1) for (; ++r < i; ) n.set(r, t[r]);
          else for (; ++r < i; ) n.set(e.call(t, o = t[r], r), o);
        } else
          for (var s in t) n.set(s, t[s]);
        return n;
      };
      function Lt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var Mt = "__proto__", j = "\0";
      vt(Lt, {
        has: K,
        get: function(t) {
          return this._[ft(t)];
        },
        set: function(t, e) {
          return this._[ft(t)] = e;
        },
        remove: $t,
        keys: Wt,
        values: function() {
          var t = [];
          for (var e in this._) t.push(this._[e]);
          return t;
        },
        entries: function() {
          var t = [];
          for (var e in this._) t.push({
            key: Dt(e),
            value: this._[e]
          });
          return t;
        },
        size: k,
        empty: U,
        forEach: function(t) {
          for (var e in this._) t.call(this, Dt(e), this._[e]);
        }
      });
      function ft(t) {
        return (t += "") === Mt || t[0] === j ? j + t : t;
      }
      function Dt(t) {
        return (t += "")[0] === j ? t.slice(1) : t;
      }
      function K(t) {
        return ft(t) in this._;
      }
      function $t(t) {
        return (t = ft(t)) in this._ && delete this._[t];
      }
      function Wt() {
        var t = [];
        for (var e in this._) t.push(Dt(e));
        return t;
      }
      function k() {
        var t = 0;
        for (var e in this._) ++t;
        return t;
      }
      function U() {
        for (var t in this._) return !1;
        return !0;
      }
      u.nest = function() {
        var t = {}, e = [], n = [], r, i;
        function o(a, l, c) {
          if (c >= e.length) return i ? i.call(t, l) : r ? l.sort(r) : l;
          for (var f = -1, d = l.length, p = e[c++], _, b, g, m = new Lt(), y; ++f < d; )
            (y = m.get(_ = p(b = l[f]))) ? y.push(b) : m.set(_, [b]);
          return a ? (b = a(), g = function(x, v) {
            b.set(x, o(a, v, c));
          }) : (b = {}, g = function(x, v) {
            b[x] = o(a, v, c);
          }), m.forEach(g), b;
        }
        function s(a, l) {
          if (l >= e.length) return a;
          var c = [], f = n[l++];
          return a.forEach(function(d, p) {
            c.push({
              key: d,
              values: s(p, l)
            });
          }), f ? c.sort(function(d, p) {
            return f(d.key, p.key);
          }) : c;
        }
        return t.map = function(a, l) {
          return o(l, a, 0);
        }, t.entries = function(a) {
          return s(o(u.map, a, 0), 0);
        }, t.key = function(a) {
          return e.push(a), t;
        }, t.sortKeys = function(a) {
          return n[e.length - 1] = a, t;
        }, t.sortValues = function(a) {
          return r = a, t;
        }, t.rollup = function(a) {
          return i = a, t;
        }, t;
      }, u.set = function(t) {
        var e = new Z();
        if (t) for (var n = 0, r = t.length; n < r; ++n) e.add(t[n]);
        return e;
      };
      function Z() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      vt(Z, {
        has: K,
        add: function(t) {
          return this._[ft(t += "")] = !0, t;
        },
        remove: $t,
        values: Wt,
        size: k,
        empty: U,
        forEach: function(t) {
          for (var e in this._) t.call(this, Dt(e));
        }
      }), u.behavior = {};
      function S(t) {
        return t;
      }
      u.rebind = function(t, e) {
        for (var n = 1, r = arguments.length, i; ++n < r; ) t[i = arguments[n]] = W(t, e, e[i]);
        return t;
      };
      function W(t, e, n) {
        return function() {
          var r = n.apply(e, arguments);
          return r === e ? t : r;
        };
      }
      function st(t, e) {
        if (e in t) return e;
        e = e.charAt(0).toUpperCase() + e.slice(1);
        for (var n = 0, r = xt.length; n < r; ++n) {
          var i = xt[n] + e;
          if (i in t) return i;
        }
      }
      var xt = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function Y() {
      }
      u.dispatch = function() {
        for (var t = new Ft(), e = -1, n = arguments.length; ++e < n; ) t[arguments[e]] = Ut(t);
        return t;
      };
      function Ft() {
      }
      Ft.prototype.on = function(t, e) {
        var n = t.indexOf("."), r = "";
        if (n >= 0 && (r = t.slice(n + 1), t = t.slice(0, n)), t) return arguments.length < 2 ? this[t].on(r) : this[t].on(r, e);
        if (arguments.length === 2) {
          if (e == null) for (t in this)
            this.hasOwnProperty(t) && this[t].on(r, null);
          return this;
        }
      };
      function Ut(t) {
        var e = [], n = new Lt();
        function r() {
          for (var i = e, o = -1, s = i.length, a; ++o < s; ) (a = i[o].on) && a.apply(this, arguments);
          return t;
        }
        return r.on = function(i, o) {
          var s = n.get(i), a;
          return arguments.length < 2 ? s && s.on : (s && (s.on = null, e = e.slice(0, a = e.indexOf(s)).concat(e.slice(a + 1)), n.remove(i)), o && e.push(n.set(i, {
            on: o
          })), t);
        }, r;
      }
      u.event = null;
      function Yt() {
        u.event.preventDefault();
      }
      function ee() {
        for (var t = u.event, e; e = t.sourceEvent; ) t = e;
        return t;
      }
      function At(t) {
        for (var e = new Ft(), n = 0, r = arguments.length; ++n < r; ) e[arguments[n]] = Ut(e);
        return e.of = function(i, o) {
          return function(s) {
            try {
              var a = s.sourceEvent = u.event;
              s.target = t, u.event = s, e[s.type].apply(i, o);
            } finally {
              u.event = a;
            }
          };
        }, e;
      }
      u.requote = function(t) {
        return t.replace(le, "\\$&");
      };
      var le = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, re = {}.__proto__ ? function(t, e) {
        t.__proto__ = e;
      } : function(t, e) {
        for (var n in e) t[n] = e[n];
      };
      function Nt(t) {
        return re(t, $), t;
      }
      var Vt = function(t, e) {
        return e.querySelector(t);
      }, gt = function(t, e) {
        return e.querySelectorAll(t);
      }, ct = function(t, e) {
        var n = t.matches || t[st(t, "matchesSelector")];
        return ct = function(r, i) {
          return n.call(r, i);
        }, ct(t, e);
      };
      typeof Sizzle == "function" && (Vt = function(t, e) {
        return Sizzle(t, e)[0] || null;
      }, gt = Sizzle, ct = Sizzle.matchesSelector), u.selection = function() {
        return u.select(X.documentElement);
      };
      var $ = u.selection.prototype = [];
      $.select = function(t) {
        var e = [], n, r, i, o;
        t = P(t);
        for (var s = -1, a = this.length; ++s < a; ) {
          e.push(n = []), n.parentNode = (i = this[s]).parentNode;
          for (var l = -1, c = i.length; ++l < c; )
            (o = i[l]) ? (n.push(r = t.call(o, o.__data__, l, s)), r && "__data__" in o && (r.__data__ = o.__data__)) : n.push(null);
        }
        return Nt(e);
      };
      function P(t) {
        return typeof t == "function" ? t : function() {
          return Vt(t, this);
        };
      }
      $.selectAll = function(t) {
        var e = [], n, r;
        t = it(t);
        for (var i = -1, o = this.length; ++i < o; )
          for (var s = this[i], a = -1, l = s.length; ++a < l; )
            (r = s[a]) && (e.push(n = C(t.call(r, r.__data__, a, i))), n.parentNode = r);
        return Nt(e);
      };
      function it(t) {
        return typeof t == "function" ? t : function() {
          return gt(t, this);
        };
      }
      var bt = "http://www.w3.org/1999/xhtml", Ht = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: bt,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      u.ns = {
        prefix: Ht,
        qualify: function(t) {
          var e = t.indexOf(":"), n = t;
          return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), Ht.hasOwnProperty(n) ? {
            space: Ht[n],
            local: t
          } : t;
        }
      }, $.attr = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node();
            return t = u.ns.qualify(t), t.local ? n.getAttributeNS(t.space, t.local) : n.getAttribute(t);
          }
          for (e in t) this.each(mt(e, t[e]));
          return this;
        }
        return this.each(mt(t, e));
      };
      function mt(t, e) {
        t = u.ns.qualify(t);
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
        function s() {
          var l = e.apply(this, arguments);
          l == null ? this.removeAttribute(t) : this.setAttribute(t, l);
        }
        function a() {
          var l = e.apply(this, arguments);
          l == null ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, l);
        }
        return e == null ? t.local ? r : n : typeof e == "function" ? t.local ? a : s : t.local ? o : i;
      }
      function St(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      $.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node(), r = (t = he(t)).length, i = -1;
            if (e = n.classList) {
              for (; ++i < r; ) if (!e.contains(t[i])) return !1;
            } else
              for (e = n.getAttribute("class"); ++i < r; ) if (!ne(t[i]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(Bt(e, t[e]));
          return this;
        }
        return this.each(Bt(t, e));
      };
      function ne(t) {
        return new RegExp("(?:^|\\s+)" + u.requote(t) + "(?:\\s+|$)", "g");
      }
      function he(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function Bt(t, e) {
        t = he(t).map(Pt);
        var n = t.length;
        function r() {
          for (var o = -1; ++o < n; ) t[o](this, e);
        }
        function i() {
          for (var o = -1, s = e.apply(this, arguments); ++o < n; ) t[o](this, s);
        }
        return typeof e == "function" ? i : r;
      }
      function Pt(t) {
        var e = ne(t);
        return function(n, r) {
          if (i = n.classList) return r ? i.add(t) : i.remove(t);
          var i = n.getAttribute("class") || "";
          r ? (e.lastIndex = 0, e.test(i) || n.setAttribute("class", St(i + " " + t))) : n.setAttribute("class", St(i.replace(e, " ")));
        };
      }
      $.style = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = "");
            for (n in t) this.each(Gt(n, t[n], e));
            return this;
          }
          if (r < 2) {
            var i = this.node();
            return E(i).getComputedStyle(i, null).getPropertyValue(t);
          }
          n = "";
        }
        return this.each(Gt(t, e, n));
      };
      function Gt(t, e, n) {
        function r() {
          this.style.removeProperty(t);
        }
        function i() {
          this.style.setProperty(t, e, n);
        }
        function o() {
          var s = e.apply(this, arguments);
          s == null ? this.style.removeProperty(t) : this.style.setProperty(t, s, n);
        }
        return e == null ? r : typeof e == "function" ? o : i;
      }
      $.property = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (e in t) this.each(ce(e, t[e]));
          return this;
        }
        return this.each(ce(t, e));
      };
      function ce(t, e) {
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
      $.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.textContent = e ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, $.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.innerHTML = e ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, $.append = function(t) {
        return t = ye(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function ye(t) {
        function e() {
          var r = this.ownerDocument, i = this.namespaceURI;
          return i === bt && r.documentElement.namespaceURI === bt ? r.createElement(t) : r.createElementNS(i, t);
        }
        function n() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = u.ns.qualify(t)).local ? n : e;
      }
      $.insert = function(t, e) {
        return t = ye(t), e = P(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, $.remove = function() {
        return this.each(Ze);
      };
      function Ze() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      $.data = function(t, e) {
        var n = -1, r = this.length, i, o;
        if (!arguments.length) {
          for (t = new Array(r = (i = this[0]).length); ++n < r; )
            (o = i[n]) && (t[n] = o.__data__);
          return t;
        }
        function s(f, d) {
          var p, _ = f.length, b = d.length, g = Math.min(_, b), m = new Array(b), y = new Array(b), x = new Array(_), v, w;
          if (e) {
            var O = new Lt(), z = new Array(_), N;
            for (p = -1; ++p < _; )
              (v = f[p]) && (O.has(N = e.call(v, v.__data__, p)) ? x[p] = v : O.set(N, v), z[p] = N);
            for (p = -1; ++p < b; )
              (v = O.get(N = e.call(d, w = d[p], p))) ? v !== !0 && (m[p] = v, v.__data__ = w) : y[p] = Me(w), O.set(N, !0);
            for (p = -1; ++p < _; )
              p in z && O.get(z[p]) !== !0 && (x[p] = f[p]);
          } else {
            for (p = -1; ++p < g; )
              v = f[p], w = d[p], v ? (v.__data__ = w, m[p] = v) : y[p] = Me(w);
            for (; p < b; ++p)
              y[p] = Me(d[p]);
            for (; p < _; ++p)
              x[p] = f[p];
          }
          y.update = m, y.parentNode = m.parentNode = x.parentNode = f.parentNode, a.push(y), l.push(m), c.push(x);
        }
        var a = Fr([]), l = Nt([]), c = Nt([]);
        if (typeof t == "function")
          for (; ++n < r; )
            s(i = this[n], t.call(i, i.parentNode.__data__, n));
        else
          for (; ++n < r; )
            s(i = this[n], t);
        return l.enter = function() {
          return a;
        }, l.exit = function() {
          return c;
        }, l;
      };
      function Me(t) {
        return {
          __data__: t
        };
      }
      $.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, $.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = gr(t));
        for (var o = 0, s = this.length; o < s; o++) {
          e.push(n = []), n.parentNode = (r = this[o]).parentNode;
          for (var a = 0, l = r.length; a < l; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return Nt(e);
      };
      function gr(t) {
        return function() {
          return ct(this, t);
        };
      }
      $.order = function() {
        for (var t = -1, e = this.length; ++t < e; )
          for (var n = this[t], r = n.length - 1, i = n[r], o; --r >= 0; )
            (o = n[r]) && (i && i !== o.nextSibling && i.parentNode.insertBefore(o, i), i = o);
        return this;
      }, $.sort = function(t) {
        t = Pr.apply(this, arguments);
        for (var e = -1, n = this.length; ++e < n; ) this[e].sort(t);
        return this.order();
      };
      function Pr(t) {
        return arguments.length || (t = J), function(e, n) {
          return e && n ? t(e.__data__, n.__data__) : !e - !n;
        };
      }
      $.each = function(t) {
        return Ge(this, function(e, n, r) {
          t.call(e, e.__data__, n, r);
        });
      };
      function Ge(t, e) {
        for (var n = 0, r = t.length; n < r; n++)
          for (var i = t[n], o = 0, s = i.length, a; o < s; o++)
            (a = i[o]) && e(a, o, n);
        return t;
      }
      $.call = function(t) {
        var e = C(arguments);
        return t.apply(e[0] = this, e), this;
      }, $.empty = function() {
        return !this.node();
      }, $.node = function() {
        for (var t = 0, e = this.length; t < e; t++)
          for (var n = this[t], r = 0, i = n.length; r < i; r++) {
            var o = n[r];
            if (o) return o;
          }
        return null;
      }, $.size = function() {
        var t = 0;
        return Ge(this, function() {
          ++t;
        }), t;
      };
      function Fr(t) {
        return re(t, Re), t;
      }
      var Re = [];
      u.selection.enter = Fr, u.selection.enter.prototype = Re, Re.append = $.append, Re.empty = $.empty, Re.node = $.node, Re.call = $.call, Re.size = $.size, Re.select = function(t) {
        for (var e = [], n, r, i, o, s, a = -1, l = this.length; ++a < l; ) {
          i = (o = this[a]).update, e.push(n = []), n.parentNode = o.parentNode;
          for (var c = -1, f = o.length; ++c < f; )
            (s = o[c]) ? (n.push(i[c] = r = t.call(o.parentNode, s.__data__, c, a)), r.__data__ = s.__data__) : n.push(null);
        }
        return Nt(e);
      }, Re.insert = function(t, e) {
        return arguments.length < 2 && (e = Ii(this)), $.insert.call(this, t, e);
      };
      function Ii(t) {
        var e, n;
        return function(r, i, o) {
          var s = t[o].update, a = s.length, l;
          for (o != n && (n = o, e = 0), i >= e && (e = i + 1); !(l = s[e]) && ++e < a; ) ;
          return l;
        };
      }
      u.select = function(t) {
        var e;
        return typeof t == "string" ? (e = [Vt(t, X)], e.parentNode = X.documentElement) : (e = [t], e.parentNode = Q(t)), Nt([e]);
      }, u.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = C(gt(t, X)), e.parentNode = X.documentElement) : (e = C(t), e.parentNode = null), Nt([e]);
      }, $.on = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = !1);
            for (n in t) this.each(Lr(n, t[n], e));
            return this;
          }
          if (r < 2) return (r = this.node()["__on" + t]) && r._;
          n = !1;
        }
        return this.each(Lr(t, e, n));
      };
      function Lr(t, e, n) {
        var r = "__on" + t, i = t.indexOf("."), o = _r;
        i > 0 && (t = t.slice(0, i));
        var s = mr.get(t);
        s && (t = s, o = qr);
        function a() {
          var f = this[r];
          f && (this.removeEventListener(t, f, f.$), delete this[r]);
        }
        function l() {
          var f = o(e, C(arguments));
          a.call(this), this.addEventListener(t, this[r] = f, f.$ = n), f._ = e;
        }
        function c() {
          var f = new RegExp("^__on([^.]+)" + u.requote(t) + "$"), d;
          for (var p in this)
            if (d = p.match(f)) {
              var _ = this[p];
              this.removeEventListener(d[1], _, _.$), delete this[p];
            }
        }
        return i ? e ? l : a : e ? Y : c;
      }
      var mr = u.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      X && mr.forEach(function(t) {
        "on" + t in X && mr.remove(t);
      });
      function _r(t, e) {
        return function(n) {
          var r = u.event;
          u.event = n, e[0] = this.__data__;
          try {
            t.apply(this, e);
          } finally {
            u.event = r;
          }
        };
      }
      function qr(t, e) {
        var n = _r(t, e);
        return function(r) {
          var i = this, o = r.relatedTarget;
          (!o || o !== i && !(o.compareDocumentPosition(i) & 8)) && n.call(i, r);
        };
      }
      var gn, T = 0;
      function nt(t) {
        var e = ".dragsuppress-" + ++T, n = "click" + e, r = u.select(E(t)).on("touchmove" + e, Yt).on("dragstart" + e, Yt).on("selectstart" + e, Yt);
        if (gn == null && (gn = "onselectstart" in t ? !1 : st(t.style, "userSelect")), gn) {
          var i = Q(t).style, o = i[gn];
          i[gn] = "none";
        }
        return function(s) {
          if (r.on(e, null), gn && (i[gn] = o), s) {
            var a = function() {
              r.on(n, null);
            };
            r.on(n, function() {
              Yt(), a();
            }, !0), setTimeout(a, 0);
          }
        };
      }
      u.mouse = function(t) {
        return q(t, ee());
      };
      var H = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function q(t, e) {
        e.changedTouches && (e = e.changedTouches[0]);
        var n = t.ownerSVGElement || t;
        if (n.createSVGPoint) {
          var r = n.createSVGPoint();
          if (H < 0) {
            var i = E(t);
            if (i.scrollX || i.scrollY) {
              n = u.select("body").append("svg").style({
                position: "absolute",
                top: 0,
                left: 0,
                margin: 0,
                padding: 0,
                border: "none"
              }, "important");
              var o = n[0][0].getScreenCTM();
              H = !(o.f || o.e), n.remove();
            }
          }
          return H ? (r.x = e.pageX, r.y = e.pageY) : (r.x = e.clientX, r.y = e.clientY), r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
        }
        var s = t.getBoundingClientRect();
        return [e.clientX - s.left - t.clientLeft, e.clientY - s.top - t.clientTop];
      }
      u.touch = function(t, e, n) {
        if (arguments.length < 3 && (n = e, e = ee().changedTouches), e) {
          for (var r = 0, i = e.length, o; r < i; ++r)
            if ((o = e[r]).identifier === n)
              return q(t, o);
        }
      }, u.behavior.drag = function() {
        var t = At(i, "drag", "dragstart", "dragend"), e = null, n = o(Y, u.mouse, E, "mousemove", "mouseup"), r = o(Tt, u.touch, S, "touchmove", "touchend");
        function i() {
          this.on("mousedown.drag", n).on("touchstart.drag", r);
        }
        function o(s, a, l, c, f) {
          return function() {
            var d = this, p = u.event.target.correspondingElement || u.event.target, _ = d.parentNode, b = t.of(d, arguments), g = 0, m = s(), y = ".drag" + (m == null ? "" : "-" + m), x, v = u.select(l(p)).on(c + y, z).on(f + y, N), w = nt(p), O = a(_, m);
            e ? (x = e.apply(d, arguments), x = [x.x - O[0], x.y - O[1]]) : x = [0, 0], b({
              type: "dragstart"
            });
            function z() {
              var A = a(_, m), V, rt;
              A && (V = A[0] - O[0], rt = A[1] - O[1], g |= V | rt, O = A, b({
                type: "drag",
                x: A[0] + x[0],
                y: A[1] + x[1],
                dx: V,
                dy: rt
              }));
            }
            function N() {
              a(_, m) && (v.on(c + y, null).on(f + y, null), w(g), b({
                type: "dragend"
              }));
            }
          };
        }
        return i.origin = function(s) {
          return arguments.length ? (e = s, i) : e;
        }, u.rebind(i, t, "on");
      };
      function Tt() {
        return u.event.changedTouches[0].identifier;
      }
      u.touches = function(t, e) {
        return arguments.length < 2 && (e = ee().touches), e ? C(e).map(function(n) {
          var r = q(t, n);
          return r.identifier = n.identifier, r;
        }) : [];
      };
      var G = 1e-6, Xt = G * G, Ct = Math.PI, oe = 2 * Ct, Se = oe - G, ae = Ct / 2, Et = Ct / 180, ie = 180 / Ct;
      function Le(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function Mn(t, e, n) {
        return (e[0] - t[0]) * (n[1] - t[1]) - (e[1] - t[1]) * (n[0] - t[0]);
      }
      function Rn(t) {
        return t > 1 ? 0 : t < -1 ? Ct : Math.acos(t);
      }
      function Je(t) {
        return t > 1 ? ae : t < -1 ? -ae : Math.asin(t);
      }
      function ut(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function fe(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function Ce(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function un(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var Ae = Math.SQRT2, On = 2, ke = 4;
      u.interpolateZoom = function(t, e) {
        var n = t[0], r = t[1], i = t[2], o = e[0], s = e[1], a = e[2], l = o - n, c = s - r, f = l * l + c * c, d, p;
        if (f < Xt)
          p = Math.log(a / i) / Ae, d = function(x) {
            return [n + x * l, r + x * c, i * Math.exp(Ae * x * p)];
          };
        else {
          var _ = Math.sqrt(f), b = (a * a - i * i + ke * f) / (2 * i * On * _), g = (a * a - i * i - ke * f) / (2 * a * On * _), m = Math.log(Math.sqrt(b * b + 1) - b), y = Math.log(Math.sqrt(g * g + 1) - g);
          p = (y - m) / Ae, d = function(x) {
            var v = x * p, w = fe(m), O = i / (On * _) * (w * Ce(Ae * v + m) - ut(m));
            return [n + O * l, r + O * c, i * w / fe(Ae * v + m)];
          };
        }
        return d.duration = p * 1e3, d;
      }, u.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, r, i = [960, 500], o = ge, s = 250, a = 0, l = "mousedown.zoom", c = "mousemove.zoom", f = "mouseup.zoom", d, p = "touchstart.zoom", _, b = At(v, "zoomstart", "zoom", "zoomend"), g, m, y, x;
        We || (We = "onwheel" in X ? (ve = function() {
          return -u.event.deltaY * (u.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in X ? (ve = function() {
          return u.event.wheelDelta;
        }, "mousewheel") : (ve = function() {
          return -u.event.detail;
        }, "MozMousePixelScroll"));
        function v(I) {
          I.on(l, dt).on(We + ".zoom", tt).on("dblclick.zoom", at).on(p, B);
        }
        v.event = function(I) {
          I.each(function() {
            var ot = b.of(this, arguments), zt = t;
            Un ? u.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, rt(ot);
            }).tween("zoom:zoom", function() {
              var Jt = i[0], te = i[1], ue = n ? n[0] : Jt / 2, pe = n ? n[1] : te / 2, Oe = u.interpolateZoom([(ue - t.x) / t.k, (pe - t.y) / t.k, Jt / t.k], [(ue - zt.x) / zt.k, (pe - zt.y) / zt.k, Jt / zt.k]);
              return function(De) {
                var Pe = Oe(De), Ie = Jt / Pe[2];
                this.__chart__ = t = {
                  x: ue - Pe[0] * Ie,
                  y: pe - Pe[1] * Ie,
                  k: Ie
                }, wt(ot);
              };
            }).each("interrupt.zoom", function() {
              lt(ot);
            }).each("end.zoom", function() {
              lt(ot);
            }) : (this.__chart__ = t, rt(ot), wt(ot), lt(ot));
          });
        }, v.translate = function(I) {
          return arguments.length ? (t = {
            x: +I[0],
            y: +I[1],
            k: t.k
          }, V(), v) : [t.x, t.y];
        }, v.scale = function(I) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, z(+I), V(), v) : t.k;
        }, v.scaleExtent = function(I) {
          return arguments.length ? (o = I == null ? ge : [+I[0], +I[1]], v) : o;
        }, v.center = function(I) {
          return arguments.length ? (r = I && [+I[0], +I[1]], v) : r;
        }, v.size = function(I) {
          return arguments.length ? (i = I && [+I[0], +I[1]], v) : i;
        }, v.duration = function(I) {
          return arguments.length ? (s = +I, v) : s;
        }, v.x = function(I) {
          return arguments.length ? (m = I, g = I.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, v) : m;
        }, v.y = function(I) {
          return arguments.length ? (x = I, y = I.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, v) : x;
        };
        function w(I) {
          return [(I[0] - t.x) / t.k, (I[1] - t.y) / t.k];
        }
        function O(I) {
          return [I[0] * t.k + t.x, I[1] * t.k + t.y];
        }
        function z(I) {
          t.k = Math.max(o[0], Math.min(o[1], I));
        }
        function N(I, ot) {
          ot = O(ot), t.x += I[0] - ot[0], t.y += I[1] - ot[1];
        }
        function A(I, ot, zt, Jt) {
          I.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, z(Math.pow(2, Jt)), N(n = ot, zt), I = u.select(I), s > 0 && (I = I.transition().duration(s)), I.call(v.event);
        }
        function V() {
          m && m.domain(g.range().map(function(I) {
            return (I - t.x) / t.k;
          }).map(g.invert)), x && x.domain(y.range().map(function(I) {
            return (I - t.y) / t.k;
          }).map(y.invert));
        }
        function rt(I) {
          a++ || I({
            type: "zoomstart"
          });
        }
        function wt(I) {
          V(), I({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function lt(I) {
          --a || (I({
            type: "zoomend"
          }), n = null);
        }
        function dt() {
          var I = this, ot = b.of(I, arguments), zt = 0, Jt = u.select(E(I)).on(c, pe).on(f, Oe), te = w(u.mouse(I)), ue = nt(I);
          $i.call(I), rt(ot);
          function pe() {
            zt = 1, N(u.mouse(I), te), wt(ot);
          }
          function Oe() {
            Jt.on(c, null).on(f, null), ue(zt), lt(ot);
          }
        }
        function B() {
          var I = this, ot = b.of(I, arguments), zt = {}, Jt = 0, te, ue = ".zoom-" + u.event.changedTouches[0].identifier, pe = "touchmove" + ue, Oe = "touchend" + ue, De = [], Pe = u.select(I), Ie = nt(I);
          je(), rt(ot), Pe.on(l, null).on(p, je);
          function ze() {
            var on = u.touches(I);
            return te = t.k, on.forEach(function($e) {
              $e.identifier in zt && (zt[$e.identifier] = w($e));
            }), on;
          }
          function je() {
            var on = u.event.target;
            u.select(on).on(pe, Wn).on(Oe, Ef), De.push(on);
            for (var $e = u.event.changedTouches, Ve = 0, pn = $e.length; Ve < pn; ++Ve)
              zt[$e[Ve].identifier] = null;
            var Qe = ze(), cr = Date.now();
            if (Qe.length === 1) {
              if (cr - _ < 500) {
                var Yn = Qe[0];
                A(I, Yn, zt[Yn.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), Yt();
              }
              _ = cr;
            } else if (Qe.length > 1) {
              var Yn = Qe[0], Nn = Qe[1], Ri = Yn[0] - Nn[0], _l = Yn[1] - Nn[1];
              Jt = Ri * Ri + _l * _l;
            }
          }
          function Wn() {
            var on = u.touches(I), $e, Ve, pn, Qe;
            $i.call(I);
            for (var cr = 0, Yn = on.length; cr < Yn; ++cr, Qe = null)
              if (pn = on[cr], Qe = zt[pn.identifier]) {
                if (Ve) break;
                $e = pn, Ve = Qe;
              }
            if (Qe) {
              var Nn = (Nn = pn[0] - $e[0]) * Nn + (Nn = pn[1] - $e[1]) * Nn, Ri = Jt && Math.sqrt(Nn / Jt);
              $e = [($e[0] + pn[0]) / 2, ($e[1] + pn[1]) / 2], Ve = [(Ve[0] + Qe[0]) / 2, (Ve[1] + Qe[1]) / 2], z(Ri * te);
            }
            _ = null, N($e, Ve), wt(ot);
          }
          function Ef() {
            if (u.event.touches.length) {
              for (var on = u.event.changedTouches, $e = 0, Ve = on.length; $e < Ve; ++$e)
                delete zt[on[$e].identifier];
              for (var pn in zt)
                return void ze();
            }
            u.selectAll(De).on(ue, null), Pe.on(l, dt).on(p, B), Ie(), lt(ot);
          }
        }
        function tt() {
          var I = b.of(this, arguments);
          d ? clearTimeout(d) : ($i.call(this), e = w(n = r || u.mouse(this)), rt(I)), d = setTimeout(function() {
            d = null, lt(I);
          }, 50), Yt(), z(Math.pow(2, ve() * 2e-3) * t.k), N(n, e), wt(I);
        }
        function at() {
          var I = u.mouse(this), ot = Math.log(t.k) / Math.LN2;
          A(this, I, w(I), u.event.shiftKey ? Math.ceil(ot) - 1 : Math.floor(ot) + 1);
        }
        return u.rebind(v, b, "on");
      };
      var ge = [0, 1 / 0], ve, We;
      u.color = cn;
      function cn() {
      }
      cn.prototype.toString = function() {
        return this.rgb() + "";
      }, u.hsl = Ee;
      function Ee(t, e, n) {
        return this instanceof Ee ? (this.h = +t, this.s = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof Ee ? new Ee(t.h, t.s, t.l) : da("" + t, pa, Ee) : new Ee(t, e, n);
      }
      var Pn = Ee.prototype = new cn();
      Pn.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Ee(this.h, this.s, this.l / t);
      }, Pn.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Ee(this.h, this.s, t * this.l);
      }, Pn.rgb = function() {
        return ji(this.h, this.s, this.l);
      };
      function ji(t, e, n) {
        var r, i;
        t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, e = isNaN(e) || e < 0 ? 0 : e > 1 ? 1 : e, n = n < 0 ? 0 : n > 1 ? 1 : n, i = n <= 0.5 ? n * (1 + e) : n + e - n * e, r = 2 * n - i;
        function o(a) {
          return a > 360 ? a -= 360 : a < 0 && (a += 360), a < 60 ? r + (i - r) * a / 60 : a < 180 ? i : a < 240 ? r + (i - r) * (240 - a) / 60 : r;
        }
        function s(a) {
          return Math.round(o(a) * 255);
        }
        return new Be(s(t + 120), s(t), s(t - 120));
      }
      u.hcl = Ke;
      function Ke(t, e, n) {
        return this instanceof Ke ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof Ke ? new Ke(t.h, t.c, t.l) : t instanceof tn ? ca(t.l, t.a, t.b) : ca((t = ha((t = u.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new Ke(t, e, n);
      }
      var Hi = Ke.prototype = new cn();
      Hi.brighter = function(t) {
        return new Ke(this.h, this.c, Math.min(100, this.l + Dr * (arguments.length ? t : 1)));
      }, Hi.darker = function(t) {
        return new Ke(this.h, this.c, Math.max(0, this.l - Dr * (arguments.length ? t : 1)));
      }, Hi.rgb = function() {
        return Ui(this.h, this.c, this.l).rgb();
      };
      function Ui(t, e, n) {
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new tn(n, Math.cos(t *= Et) * e, Math.sin(t) * e);
      }
      u.lab = tn;
      function tn(t, e, n) {
        return this instanceof tn ? (this.l = +t, this.a = +e, void (this.b = +n)) : arguments.length < 2 ? t instanceof tn ? new tn(t.l, t.a, t.b) : t instanceof Ke ? Ui(t.h, t.c, t.l) : ha((t = Be(t)).r, t.g, t.b) : new tn(t, e, n);
      }
      var Dr = 18, aa = 0.95047, sa = 1, la = 1.08883, Gi = tn.prototype = new cn();
      Gi.brighter = function(t) {
        return new tn(Math.min(100, this.l + Dr * (arguments.length ? t : 1)), this.a, this.b);
      }, Gi.darker = function(t) {
        return new tn(Math.max(0, this.l - Dr * (arguments.length ? t : 1)), this.a, this.b);
      }, Gi.rgb = function() {
        return ua(this.l, this.a, this.b);
      };
      function ua(t, e, n) {
        var r = (t + 16) / 116, i = r + e / 500, o = r - n / 200;
        return i = Wi(i) * aa, r = Wi(r) * sa, o = Wi(o) * la, new Be(Vi(3.2404542 * i - 1.5371385 * r - 0.4985314 * o), Vi(-0.969266 * i + 1.8760108 * r + 0.041556 * o), Vi(0.0556434 * i - 0.2040259 * r + 1.0572252 * o));
      }
      function ca(t, e, n) {
        return t > 0 ? new Ke(Math.atan2(n, e) * ie, Math.sqrt(e * e + n * n), t) : new Ke(NaN, NaN, t);
      }
      function Wi(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function Yi(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function Vi(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      u.rgb = Be;
      function Be(t, e, n) {
        return this instanceof Be ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~n)) : arguments.length < 2 ? t instanceof Be ? new Be(t.r, t.g, t.b) : da("" + t, Be, ji) : new Be(t, e, n);
      }
      function fa(t) {
        return new Be(t >> 16, t >> 8 & 255, t & 255);
      }
      function Br(t) {
        return fa(t) + "";
      }
      var Ir = Be.prototype = new cn();
      Ir.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, n = this.g, r = this.b, i = 30;
        return !e && !n && !r ? new Be(i, i, i) : (e && e < i && (e = i), n && n < i && (n = i), r && r < i && (r = i), new Be(Math.min(255, e / t), Math.min(255, n / t), Math.min(255, r / t)));
      }, Ir.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Be(t * this.r, t * this.g, t * this.b);
      }, Ir.hsl = function() {
        return pa(this.r, this.g, this.b);
      }, Ir.toString = function() {
        return "#" + Zn(this.r) + Zn(this.g) + Zn(this.b);
      };
      function Zn(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function da(t, e, n) {
        var r = 0, i = 0, o = 0, s, a, l;
        if (s = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), s)
          switch (a = s[2].split(","), s[1]) {
            case "hsl":
              return n(parseFloat(a[0]), parseFloat(a[1]) / 100, parseFloat(a[2]) / 100);
            case "rgb":
              return e(Xi(a[0]), Xi(a[1]), Xi(a[2]));
          }
        return (l = jr.get(t)) ? e(l.r, l.g, l.b) : (t != null && t.charAt(0) === "#" && !isNaN(l = parseInt(t.slice(1), 16)) && (t.length === 4 ? (r = (l & 3840) >> 4, r = r >> 4 | r, i = l & 240, i = i >> 4 | i, o = l & 15, o = o << 4 | o) : t.length === 7 && (r = (l & 16711680) >> 16, i = (l & 65280) >> 8, o = l & 255)), e(r, i, o));
      }
      function pa(t, e, n) {
        var r = Math.min(t /= 255, e /= 255, n /= 255), i = Math.max(t, e, n), o = i - r, s, a, l = (i + r) / 2;
        return o ? (a = l < 0.5 ? o / (i + r) : o / (2 - i - r), t == i ? s = (e - n) / o + (e < n ? 6 : 0) : e == i ? s = (n - t) / o + 2 : s = (t - e) / o + 4, s *= 60) : (s = NaN, a = l > 0 && l < 1 ? 0 : s), new Ee(s, a, l);
      }
      function ha(t, e, n) {
        t = Qi(t), e = Qi(e), n = Qi(n);
        var r = Yi((0.4124564 * t + 0.3575761 * e + 0.1804375 * n) / aa), i = Yi((0.2126729 * t + 0.7151522 * e + 0.072175 * n) / sa), o = Yi((0.0193339 * t + 0.119192 * e + 0.9503041 * n) / la);
        return tn(116 * i - 16, 500 * (r - i), 200 * (i - o));
      }
      function Qi(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function Xi(t) {
        var e = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(e * 2.55) : e;
      }
      var jr = u.map({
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
      jr.forEach(function(t, e) {
        jr.set(t, fa(e));
      });
      function de(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      u.functor = de, u.xhr = Zi(S);
      function Zi(t) {
        return function(e, n, r) {
          return arguments.length === 2 && typeof n == "function" && (r = n, n = null), Hr(e, n, t, r);
        };
      }
      function Hr(t, e, n, r) {
        var i = {}, o = u.dispatch("beforesend", "progress", "load", "error"), s = {}, a = new XMLHttpRequest(), l = null;
        this.XDomainRequest && !("withCredentials" in a) && /^(http(s)?:)?\/\//.test(t) && (a = new XDomainRequest()), "onload" in a ? a.onload = a.onerror = c : a.onreadystatechange = function() {
          a.readyState > 3 && c();
        };
        function c() {
          var f = a.status, d;
          if (!f && Il(a) || f >= 200 && f < 300 || f === 304) {
            try {
              d = n.call(i, a);
            } catch (p) {
              o.error.call(i, p);
              return;
            }
            o.load.call(i, d);
          } else
            o.error.call(i, a);
        }
        return a.onprogress = function(f) {
          var d = u.event;
          u.event = f;
          try {
            o.progress.call(i, a);
          } finally {
            u.event = d;
          }
        }, i.header = function(f, d) {
          return f = (f + "").toLowerCase(), arguments.length < 2 ? s[f] : (d == null ? delete s[f] : s[f] = d + "", i);
        }, i.mimeType = function(f) {
          return arguments.length ? (e = f == null ? null : f + "", i) : e;
        }, i.responseType = function(f) {
          return arguments.length ? (l = f, i) : l;
        }, i.response = function(f) {
          return n = f, i;
        }, ["get", "post"].forEach(function(f) {
          i[f] = function() {
            return i.send.apply(i, [f].concat(C(arguments)));
          };
        }), i.send = function(f, d, p) {
          if (arguments.length === 2 && typeof d == "function" && (p = d, d = null), a.open(f, t, !0), e != null && !("accept" in s) && (s.accept = e + ",*/*"), a.setRequestHeader) for (var _ in s) a.setRequestHeader(_, s[_]);
          return e != null && a.overrideMimeType && a.overrideMimeType(e), l != null && (a.responseType = l), p != null && i.on("error", p).on("load", function(b) {
            p(null, b);
          }), o.beforesend.call(i, a), a.send(d ?? null), i;
        }, i.abort = function() {
          return a.abort(), i;
        }, u.rebind(i, o, "on"), r == null ? i : i.get(Bl(r));
      }
      function Bl(t) {
        return t.length === 1 ? function(e, n) {
          t(e == null ? n : null);
        } : t;
      }
      function Il(t) {
        var e = t.responseType;
        return e && e !== "text" ? t.response : t.responseText;
      }
      u.dsv = function(t, e) {
        var n = new RegExp('["' + t + `
]`), r = t.charCodeAt(0);
        function i(c, f, d) {
          arguments.length < 3 && (d = f, f = null);
          var p = Hr(c, e, f == null ? o : s(f), d);
          return p.row = function(_) {
            return arguments.length ? p.response((f = _) == null ? o : s(_)) : f;
          }, p;
        }
        function o(c) {
          return i.parse(c.responseText);
        }
        function s(c) {
          return function(f) {
            return i.parse(f.responseText, c);
          };
        }
        i.parse = function(c, f) {
          var d;
          return i.parseRows(c, function(p, _) {
            if (d) return d(p, _ - 1);
            var b = new Function("d", "return {" + p.map(function(g, m) {
              return JSON.stringify(g) + ": d[" + m + "]";
            }).join(",") + "}");
            d = f ? function(g, m) {
              return f(b(g), m);
            } : b;
          });
        }, i.parseRows = function(c, f) {
          var d = {}, p = {}, _ = [], b = c.length, g = 0, m = 0, y, x;
          function v() {
            if (g >= b) return p;
            if (x) return x = !1, d;
            var O = g;
            if (c.charCodeAt(O) === 34) {
              for (var z = O; z++ < b; )
                if (c.charCodeAt(z) === 34) {
                  if (c.charCodeAt(z + 1) !== 34) break;
                  ++z;
                }
              g = z + 2;
              var N = c.charCodeAt(z + 1);
              return N === 13 ? (x = !0, c.charCodeAt(z + 2) === 10 && ++g) : N === 10 && (x = !0), c.slice(O + 1, z).replace(/""/g, '"');
            }
            for (; g < b; ) {
              var N = c.charCodeAt(g++), A = 1;
              if (N === 10) x = !0;
              else if (N === 13)
                x = !0, c.charCodeAt(g) === 10 && (++g, ++A);
              else if (N !== r) continue;
              return c.slice(O, g - A);
            }
            return c.slice(O);
          }
          for (; (y = v()) !== p; ) {
            for (var w = []; y !== d && y !== p; )
              w.push(y), y = v();
            f && (w = f(w, m++)) == null || _.push(w);
          }
          return _;
        }, i.format = function(c) {
          if (Array.isArray(c[0])) return i.formatRows(c);
          var f = new Z(), d = [];
          return c.forEach(function(p) {
            for (var _ in p)
              f.has(_) || d.push(f.add(_));
          }), [d.map(l).join(t)].concat(c.map(function(p) {
            return d.map(function(_) {
              return l(p[_]);
            }).join(t);
          })).join(`
`);
        }, i.formatRows = function(c) {
          return c.map(a).join(`
`);
        };
        function a(c) {
          return c.map(l).join(t);
        }
        function l(c) {
          return n.test(c) ? '"' + c.replace(/\"/g, '""') + '"' : c;
        }
        return i;
      }, u.csv = u.dsv(",", "text/csv"), u.tsv = u.dsv("	", "text/tab-separated-values");
      var Ur, Gr, Wr, Yr, ga = this[st(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      u.timer = function() {
        Vr.apply(this, arguments);
      };
      function Vr(t, e, n) {
        var r = arguments.length;
        r < 2 && (e = 0), r < 3 && (n = Date.now());
        var i = n + e, o = {
          c: t,
          t: i,
          n: null
        };
        return Gr ? Gr.n = o : Ur = o, Gr = o, Wr || (Yr = clearTimeout(Yr), Wr = 1, ga(Ji)), o;
      }
      function Ji() {
        var t = ma(), e = _a() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(Yr), Yr = setTimeout(Ji, e)), Wr = 0) : (Wr = 1, ga(Ji));
      }
      u.timer.flush = function() {
        ma(), _a();
      };
      function ma() {
        for (var t = Date.now(), e = Ur; e; )
          t >= e.t && e.c(t - e.t) && (e.c = null), e = e.n;
        return t;
      }
      function _a() {
        for (var t, e = Ur, n = 1 / 0; e; )
          e.c ? (e.t < n && (n = e.t), e = (t = e).n) : e = t ? t.n = e.n : Ur = e.n;
        return Gr = t, n;
      }
      function Ki(t, e) {
        return e - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      u.round = function(t, e) {
        return e ? Math.round(t * (e = Math.pow(10, e))) / e : Math.round(t);
      };
      var jl = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Hl);
      u.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = u.round(t, Ki(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), jl[8 + n / 3];
      };
      function Hl(t, e) {
        var n = Math.pow(10, et(8 - e) * 3);
        return {
          scale: e > 8 ? function(r) {
            return r / n;
          } : function(r) {
            return r * n;
          },
          symbol: t
        };
      }
      function Ul(t) {
        var e = t.decimal, n = t.thousands, r = t.grouping, i = t.currency, o = r && n ? function(s, a) {
          for (var l = s.length, c = [], f = 0, d = r[0], p = 0; l > 0 && d > 0 && (p + d + 1 > a && (d = Math.max(1, a - p)), c.push(s.substring(l -= d, l + d)), !((p += d + 1) > a)); )
            d = r[f = (f + 1) % r.length];
          return c.reverse().join(n);
        } : S;
        return function(s) {
          var a = ya.exec(s), l = a[1] || " ", c = a[2] || ">", f = a[3] || "-", d = a[4] || "", p = a[5], _ = +a[6], b = a[7], g = a[8], m = a[9], y = 1, x = "", v = "", w = !1, O = !0;
          switch (g && (g = +g.substring(1)), (p || l === "0" && c === "=") && (p = l = "0", c = "="), m) {
            case "n":
              b = !0, m = "g";
              break;
            case "%":
              y = 100, v = "%", m = "f";
              break;
            case "p":
              y = 100, v = "%", m = "r";
              break;
            case "b":
            case "o":
            case "x":
            case "X":
              d === "#" && (x = "0" + m.toLowerCase());
            case "c":
              O = !1;
            case "d":
              w = !0, g = 0;
              break;
            case "s":
              y = -1, m = "r";
              break;
          }
          d === "$" && (x = i[0], v = i[1]), m == "r" && !g && (m = "g"), g != null && (m == "g" ? g = Math.max(1, Math.min(21, g)) : (m == "e" || m == "f") && (g = Math.max(0, Math.min(20, g)))), m = Gl.get(m) || Wl;
          var z = p && b;
          return function(N) {
            var A = v;
            if (w && N % 1) return "";
            var V = N < 0 || N === 0 && 1 / N < 0 ? (N = -N, "-") : f === "-" ? "" : f;
            if (y < 0) {
              var rt = u.formatPrefix(N, g);
              N = rt.scale(N), A = rt.symbol + v;
            } else
              N *= y;
            N = m(N, g);
            var wt = N.lastIndexOf("."), lt, dt;
            if (wt < 0) {
              var B = O ? N.lastIndexOf("e") : -1;
              B < 0 ? (lt = N, dt = "") : (lt = N.substring(0, B), dt = N.substring(B));
            } else
              lt = N.substring(0, wt), dt = e + N.substring(wt + 1);
            !p && b && (lt = o(lt, 1 / 0));
            var tt = x.length + lt.length + dt.length + (z ? 0 : V.length), at = tt < _ ? new Array(tt = _ - tt + 1).join(l) : "";
            return z && (lt = o(at + lt, at.length ? _ - dt.length : 1 / 0)), V += x, N = lt + dt, (c === "<" ? V + N + at : c === ">" ? at + V + N : c === "^" ? at.substring(0, tt >>= 1) + V + N + at.substring(tt) : V + (z ? N : at + N)) + A;
          };
        };
      }
      var ya = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Gl = u.map({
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
          return (t = u.round(t, Ki(t, e))).toFixed(Math.max(0, Math.min(20, Ki(t * (1 + 1e-15), e))));
        }
      });
      function Wl(t) {
        return t + "";
      }
      var Rt = u.time = {}, Te = Date;
      function mn() {
        this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
      }
      mn.prototype = {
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
          _n.setUTCDate.apply(this._, arguments);
        },
        setDay: function() {
          _n.setUTCDay.apply(this._, arguments);
        },
        setFullYear: function() {
          _n.setUTCFullYear.apply(this._, arguments);
        },
        setHours: function() {
          _n.setUTCHours.apply(this._, arguments);
        },
        setMilliseconds: function() {
          _n.setUTCMilliseconds.apply(this._, arguments);
        },
        setMinutes: function() {
          _n.setUTCMinutes.apply(this._, arguments);
        },
        setMonth: function() {
          _n.setUTCMonth.apply(this._, arguments);
        },
        setSeconds: function() {
          _n.setUTCSeconds.apply(this._, arguments);
        },
        setTime: function() {
          _n.setTime.apply(this._, arguments);
        }
      };
      var _n = Date.prototype;
      function Fn(t, e, n) {
        function r(c) {
          var f = t(c), d = o(f, 1);
          return c - f < d - c ? f : d;
        }
        function i(c) {
          return e(c = t(new Te(c - 1)), 1), c;
        }
        function o(c, f) {
          return e(c = new Te(+c), f), c;
        }
        function s(c, f, d) {
          var p = i(c), _ = [];
          if (d > 1)
            for (; p < f; )
              n(p) % d || _.push(/* @__PURE__ */ new Date(+p)), e(p, 1);
          else
            for (; p < f; ) _.push(/* @__PURE__ */ new Date(+p)), e(p, 1);
          return _;
        }
        function a(c, f, d) {
          try {
            Te = mn;
            var p = new mn();
            return p._ = c, s(p, f, d);
          } finally {
            Te = Date;
          }
        }
        t.floor = t, t.round = r, t.ceil = i, t.offset = o, t.range = s;
        var l = t.utc = Qr(t);
        return l.floor = l, l.round = Qr(r), l.ceil = Qr(i), l.offset = Qr(o), l.range = a, t;
      }
      function Qr(t) {
        return function(e, n) {
          try {
            Te = mn;
            var r = new mn();
            return r._ = e, t(r, n)._;
          } finally {
            Te = Date;
          }
        };
      }
      Rt.year = Fn(function(t) {
        return t = Rt.day(t), t.setMonth(0, 1), t;
      }, function(t, e) {
        t.setFullYear(t.getFullYear() + e);
      }, function(t) {
        return t.getFullYear();
      }), Rt.years = Rt.year.range, Rt.years.utc = Rt.year.utc.range, Rt.day = Fn(function(t) {
        var e = new Te(2e3, 0);
        return e.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), e;
      }, function(t, e) {
        t.setDate(t.getDate() + e);
      }, function(t) {
        return t.getDate() - 1;
      }), Rt.days = Rt.day.range, Rt.days.utc = Rt.day.utc.range, Rt.dayOfYear = function(t) {
        var e = Rt.year(t);
        return Math.floor((t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, e) {
        e = 7 - e;
        var n = Rt[t] = Fn(function(r) {
          return (r = Rt.day(r)).setDate(r.getDate() - (r.getDay() + e) % 7), r;
        }, function(r, i) {
          r.setDate(r.getDate() + Math.floor(i) * 7);
        }, function(r) {
          var i = Rt.year(r).getDay();
          return Math.floor((Rt.dayOfYear(r) + (i + e) % 7) / 7) - (i !== e);
        });
        Rt[t + "s"] = n.range, Rt[t + "s"].utc = n.utc.range, Rt[t + "OfYear"] = function(r) {
          var i = Rt.year(r).getDay();
          return Math.floor((Rt.dayOfYear(r) + (i + e) % 7) / 7);
        };
      }), Rt.week = Rt.sunday, Rt.weeks = Rt.sunday.range, Rt.weeks.utc = Rt.sunday.utc.range, Rt.weekOfYear = Rt.sundayOfYear;
      function Yl(t) {
        var e = t.dateTime, n = t.date, r = t.time, i = t.periods, o = t.days, s = t.shortDays, a = t.months, l = t.shortMonths;
        function c(B) {
          var tt = B.length;
          function at(I) {
            for (var ot = [], zt = -1, Jt = 0, te, ue, pe; ++zt < tt; )
              B.charCodeAt(zt) === 37 && (ot.push(B.slice(Jt, zt)), (ue = va[te = B.charAt(++zt)]) != null && (te = B.charAt(++zt)), (pe = w[te]) && (te = pe(I, ue ?? (te === "e" ? " " : "0"))), ot.push(te), Jt = zt + 1);
            return ot.push(B.slice(Jt, zt)), ot.join("");
          }
          return at.parse = function(I) {
            var ot = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, zt = f(ot, B, I, 0);
            if (zt != I.length) return null;
            "p" in ot && (ot.H = ot.H % 12 + ot.p * 12);
            var Jt = ot.Z != null && Te !== mn, te = new (Jt ? mn : Te)();
            return "j" in ot ? te.setFullYear(ot.y, 0, ot.j) : "W" in ot || "U" in ot ? ("w" in ot || (ot.w = "W" in ot ? 1 : 0), te.setFullYear(ot.y, 0, 1), te.setFullYear(ot.y, 0, "W" in ot ? (ot.w + 6) % 7 + ot.W * 7 - (te.getDay() + 5) % 7 : ot.w + ot.U * 7 - (te.getDay() + 6) % 7)) : te.setFullYear(ot.y, ot.m, ot.d), te.setHours(ot.H + (ot.Z / 100 | 0), ot.M + ot.Z % 100, ot.S, ot.L), Jt ? te._ : te;
          }, at.toString = function() {
            return B;
          }, at;
        }
        function f(B, tt, at, I) {
          for (var ot, zt, Jt, te = 0, ue = tt.length, pe = at.length; te < ue; ) {
            if (I >= pe) return -1;
            if (ot = tt.charCodeAt(te++), ot === 37) {
              if (Jt = tt.charAt(te++), zt = O[Jt in va ? tt.charAt(te++) : Jt], !zt || (I = zt(B, at, I)) < 0) return -1;
            } else if (ot != at.charCodeAt(I++))
              return -1;
          }
          return I;
        }
        c.utc = function(B) {
          var tt = c(B);
          function at(I) {
            try {
              Te = mn;
              var ot = new Te();
              return ot._ = I, tt(ot);
            } finally {
              Te = Date;
            }
          }
          return at.parse = function(I) {
            try {
              Te = mn;
              var ot = tt.parse(I);
              return ot && ot._;
            } finally {
              Te = Date;
            }
          }, at.toString = tt.toString, at;
        }, c.multi = c.utc.multi = lu;
        var d = u.map(), p = Xr(o), _ = Zr(o), b = Xr(s), g = Zr(s), m = Xr(a), y = Zr(a), x = Xr(l), v = Zr(l);
        i.forEach(function(B, tt) {
          d.set(B.toLowerCase(), tt);
        });
        var w = {
          a: function(B) {
            return s[B.getDay()];
          },
          A: function(B) {
            return o[B.getDay()];
          },
          b: function(B) {
            return l[B.getMonth()];
          },
          B: function(B) {
            return a[B.getMonth()];
          },
          c: c(e),
          d: function(B, tt) {
            return qe(B.getDate(), tt, 2);
          },
          e: function(B, tt) {
            return qe(B.getDate(), tt, 2);
          },
          H: function(B, tt) {
            return qe(B.getHours(), tt, 2);
          },
          I: function(B, tt) {
            return qe(B.getHours() % 12 || 12, tt, 2);
          },
          j: function(B, tt) {
            return qe(1 + Rt.dayOfYear(B), tt, 3);
          },
          L: function(B, tt) {
            return qe(B.getMilliseconds(), tt, 3);
          },
          m: function(B, tt) {
            return qe(B.getMonth() + 1, tt, 2);
          },
          M: function(B, tt) {
            return qe(B.getMinutes(), tt, 2);
          },
          p: function(B) {
            return i[+(B.getHours() >= 12)];
          },
          S: function(B, tt) {
            return qe(B.getSeconds(), tt, 2);
          },
          U: function(B, tt) {
            return qe(Rt.sundayOfYear(B), tt, 2);
          },
          w: function(B) {
            return B.getDay();
          },
          W: function(B, tt) {
            return qe(Rt.mondayOfYear(B), tt, 2);
          },
          x: c(n),
          X: c(r),
          y: function(B, tt) {
            return qe(B.getFullYear() % 100, tt, 2);
          },
          Y: function(B, tt) {
            return qe(B.getFullYear() % 1e4, tt, 4);
          },
          Z: au,
          "%": function() {
            return "%";
          }
        }, O = {
          a: z,
          A: N,
          b: A,
          B: V,
          c: rt,
          d: ba,
          e: ba,
          H: xa,
          I: xa,
          j: nu,
          L: ou,
          m: eu,
          M: ru,
          p: dt,
          S: iu,
          U: Ql,
          w: Vl,
          W: Xl,
          x: wt,
          X: lt,
          y: Jl,
          Y: Zl,
          Z: Kl,
          "%": su
        };
        function z(B, tt, at) {
          b.lastIndex = 0;
          var I = b.exec(tt.slice(at));
          return I ? (B.w = g.get(I[0].toLowerCase()), at + I[0].length) : -1;
        }
        function N(B, tt, at) {
          p.lastIndex = 0;
          var I = p.exec(tt.slice(at));
          return I ? (B.w = _.get(I[0].toLowerCase()), at + I[0].length) : -1;
        }
        function A(B, tt, at) {
          x.lastIndex = 0;
          var I = x.exec(tt.slice(at));
          return I ? (B.m = v.get(I[0].toLowerCase()), at + I[0].length) : -1;
        }
        function V(B, tt, at) {
          m.lastIndex = 0;
          var I = m.exec(tt.slice(at));
          return I ? (B.m = y.get(I[0].toLowerCase()), at + I[0].length) : -1;
        }
        function rt(B, tt, at) {
          return f(B, w.c.toString(), tt, at);
        }
        function wt(B, tt, at) {
          return f(B, w.x.toString(), tt, at);
        }
        function lt(B, tt, at) {
          return f(B, w.X.toString(), tt, at);
        }
        function dt(B, tt, at) {
          var I = d.get(tt.slice(at, at += 2).toLowerCase());
          return I == null ? -1 : (B.p = I, at);
        }
        return c;
      }
      var va = {
        "-": "",
        _: " ",
        0: "0"
      }, we = /^\s*\d+/, wa = /^%/;
      function qe(t, e, n) {
        var r = t < 0 ? "-" : "", i = (r ? -t : t) + "", o = i.length;
        return r + (o < n ? new Array(n - o + 1).join(e) + i : i);
      }
      function Xr(t) {
        return new RegExp("^(?:" + t.map(u.requote).join("|") + ")", "i");
      }
      function Zr(t) {
        for (var e = new Lt(), n = -1, r = t.length; ++n < r; ) e.set(t[n].toLowerCase(), n);
        return e;
      }
      function Vl(t, e, n) {
        we.lastIndex = 0;
        var r = we.exec(e.slice(n, n + 1));
        return r ? (t.w = +r[0], n + r[0].length) : -1;
      }
      function Ql(t, e, n) {
        we.lastIndex = 0;
        var r = we.exec(e.slice(n));
        return r ? (t.U = +r[0], n + r[0].length) : -1;
      }
      function Xl(t, e, n) {
        we.lastIndex = 0;
        var r = we.exec(e.slice(n));
        return r ? (t.W = +r[0], n + r[0].length) : -1;
      }
      function Zl(t, e, n) {
        we.lastIndex = 0;
        var r = we.exec(e.slice(n, n + 4));
        return r ? (t.y = +r[0], n + r[0].length) : -1;
      }
      function Jl(t, e, n) {
        we.lastIndex = 0;
        var r = we.exec(e.slice(n, n + 2));
        return r ? (t.y = tu(+r[0]), n + r[0].length) : -1;
      }
      function Kl(t, e, n) {
        return /^[+-]\d{4}$/.test(e = e.slice(n, n + 5)) ? (t.Z = -e, n + 5) : -1;
      }
      function tu(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function eu(t, e, n) {
        we.lastIndex = 0;
        var r = we.exec(e.slice(n, n + 2));
        return r ? (t.m = r[0] - 1, n + r[0].length) : -1;
      }
      function ba(t, e, n) {
        we.lastIndex = 0;
        var r = we.exec(e.slice(n, n + 2));
        return r ? (t.d = +r[0], n + r[0].length) : -1;
      }
      function nu(t, e, n) {
        we.lastIndex = 0;
        var r = we.exec(e.slice(n, n + 3));
        return r ? (t.j = +r[0], n + r[0].length) : -1;
      }
      function xa(t, e, n) {
        we.lastIndex = 0;
        var r = we.exec(e.slice(n, n + 2));
        return r ? (t.H = +r[0], n + r[0].length) : -1;
      }
      function ru(t, e, n) {
        we.lastIndex = 0;
        var r = we.exec(e.slice(n, n + 2));
        return r ? (t.M = +r[0], n + r[0].length) : -1;
      }
      function iu(t, e, n) {
        we.lastIndex = 0;
        var r = we.exec(e.slice(n, n + 2));
        return r ? (t.S = +r[0], n + r[0].length) : -1;
      }
      function ou(t, e, n) {
        we.lastIndex = 0;
        var r = we.exec(e.slice(n, n + 3));
        return r ? (t.L = +r[0], n + r[0].length) : -1;
      }
      function au(t) {
        var e = t.getTimezoneOffset(), n = e > 0 ? "-" : "+", r = et(e) / 60 | 0, i = et(e) % 60;
        return n + qe(r, "0", 2) + qe(i, "0", 2);
      }
      function su(t, e, n) {
        wa.lastIndex = 0;
        var r = wa.exec(e.slice(n, n + 1));
        return r ? n + r[0].length : -1;
      }
      function lu(t) {
        for (var e = t.length, n = -1; ++n < e; ) t[n][0] = this(t[n][0]);
        return function(r) {
          for (var i = 0, o = t[i]; !o[1](r); ) o = t[++i];
          return o[0](r);
        };
      }
      u.locale = function(t) {
        return {
          numberFormat: Ul(t),
          timeFormat: Yl(t)
        };
      };
      var Ma = u.locale({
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
      u.format = Ma.numberFormat, u.geo = {};
      function to() {
      }
      to.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          ka(t, this.t, Jr), ka(Jr.s, this.s, this), this.s ? this.t += Jr.t : this.s = Jr.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var Jr = new to();
      function ka(t, e, n) {
        var r = n.s = t + e, i = r - t, o = r - i;
        n.t = t - o + (e - i);
      }
      u.geo.stream = function(t, e) {
        t && Sa.hasOwnProperty(t.type) ? Sa[t.type](t, e) : Kr(t, e);
      };
      function Kr(t, e) {
        t && Ca.hasOwnProperty(t.type) && Ca[t.type](t, e);
      }
      var Sa = {
        Feature: function(t, e) {
          Kr(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var n = t.features, r = -1, i = n.length; ++r < i; ) Kr(n[r].geometry, e);
        }
      }, Ca = {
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
          eo(t.coordinates, e, 0);
        },
        MultiLineString: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) eo(n[r], e, 0);
        },
        Polygon: function(t, e) {
          Aa(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) Aa(n[r], e);
        },
        GeometryCollection: function(t, e) {
          for (var n = t.geometries, r = -1, i = n.length; ++r < i; ) Kr(n[r], e);
        }
      };
      function eo(t, e, n) {
        var r = -1, i = t.length - n, o;
        for (e.lineStart(); ++r < i; ) o = t[r], e.point(o[0], o[1], o[2]);
        e.lineEnd();
      }
      function Aa(t, e) {
        var n = -1, r = t.length;
        for (e.polygonStart(); ++n < r; ) eo(t[n], e, 1);
        e.polygonEnd();
      }
      u.geo.area = function(t) {
        return ti = 0, u.geo.stream(t, Ue), ti;
      };
      var ti, Ln = new to(), Ue = {
        sphere: function() {
          ti += 4 * Ct;
        },
        point: Y,
        lineStart: Y,
        lineEnd: Y,
        polygonStart: function() {
          Ln.reset(), Ue.lineStart = uu;
        },
        polygonEnd: function() {
          var t = 2 * Ln;
          ti += t < 0 ? 4 * Ct + t : t, Ue.lineStart = Ue.lineEnd = Ue.point = Y;
        }
      };
      function uu() {
        var t, e, n, r, i;
        Ue.point = function(s, a) {
          Ue.point = o, n = (t = s) * Et, r = Math.cos(a = (e = a) * Et / 2 + Ct / 4), i = Math.sin(a);
        };
        function o(s, a) {
          s *= Et, a = a * Et / 2 + Ct / 4;
          var l = s - n, c = l >= 0 ? 1 : -1, f = c * l, d = Math.cos(a), p = Math.sin(a), _ = i * p, b = r * d + _ * Math.cos(f), g = _ * c * Math.sin(f);
          Ln.add(Math.atan2(g, b)), n = s, r = d, i = p;
        }
        Ue.lineEnd = function() {
          o(t, e);
        };
      }
      function qn(t) {
        var e = t[0], n = t[1], r = Math.cos(n);
        return [r * Math.cos(e), r * Math.sin(e), Math.sin(n)];
      }
      function ei(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
      }
      function Jn(t, e) {
        return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
      }
      function no(t, e) {
        t[0] += e[0], t[1] += e[1], t[2] += e[2];
      }
      function ni(t, e) {
        return [t[0] * e, t[1] * e, t[2] * e];
      }
      function ri(t) {
        var e = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= e, t[1] /= e, t[2] /= e;
      }
      function ii(t) {
        return [Math.atan2(t[1], t[0]), Je(t[2])];
      }
      function oi(t, e) {
        return et(t[0] - e[0]) < G && et(t[1] - e[1]) < G;
      }
      u.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, n, r, i, o, s, a, l, c, f, d = {
          point: p,
          lineStart: b,
          lineEnd: g,
          polygonStart: function() {
            d.point = m, d.lineStart = y, d.lineEnd = x, l = 0, Ue.polygonStart();
          },
          polygonEnd: function() {
            Ue.polygonEnd(), d.point = p, d.lineStart = b, d.lineEnd = g, Ln < 0 ? (t = -(n = 180), e = -(r = 90)) : l > G ? r = 90 : l < -G && (e = -90), f[0] = t, f[1] = n;
          }
        };
        function p(z, N) {
          c.push(f = [t = z, n = z]), N < e && (e = N), N > r && (r = N);
        }
        function _(z, N) {
          var A = qn([z * Et, N * Et]);
          if (a) {
            var V = Jn(a, A), rt = [V[1], -V[0], 0], wt = Jn(rt, V);
            ri(wt), wt = ii(wt);
            var lt = z - i, dt = lt > 0 ? 1 : -1, B = wt[0] * ie * dt, tt = et(lt) > 180;
            if (tt ^ (dt * i < B && B < dt * z)) {
              var at = wt[1] * ie;
              at > r && (r = at);
            } else if (B = (B + 360) % 360 - 180, tt ^ (dt * i < B && B < dt * z)) {
              var at = -wt[1] * ie;
              at < e && (e = at);
            } else
              N < e && (e = N), N > r && (r = N);
            tt ? z < i ? v(t, z) > v(t, n) && (n = z) : v(z, n) > v(t, n) && (t = z) : n >= t ? (z < t && (t = z), z > n && (n = z)) : z > i ? v(t, z) > v(t, n) && (n = z) : v(z, n) > v(t, n) && (t = z);
          } else
            p(z, N);
          a = A, i = z;
        }
        function b() {
          d.point = _;
        }
        function g() {
          f[0] = t, f[1] = n, d.point = p, a = null;
        }
        function m(z, N) {
          if (a) {
            var A = z - i;
            l += et(A) > 180 ? A + (A > 0 ? 360 : -360) : A;
          } else o = z, s = N;
          Ue.point(z, N), _(z, N);
        }
        function y() {
          Ue.lineStart();
        }
        function x() {
          m(o, s), Ue.lineEnd(), et(l) > G && (t = -(n = 180)), f[0] = t, f[1] = n, a = null;
        }
        function v(z, N) {
          return (N -= z) < 0 ? N + 360 : N;
        }
        function w(z, N) {
          return z[0] - N[0];
        }
        function O(z, N) {
          return N[0] <= N[1] ? N[0] <= z && z <= N[1] : z < N[0] || N[1] < z;
        }
        return function(z) {
          r = n = -(t = e = 1 / 0), c = [], u.geo.stream(z, d);
          var N = c.length;
          if (N) {
            c.sort(w);
            for (var A = 1, V = c[0], rt, wt = [V]; A < N; ++A)
              rt = c[A], O(rt[0], V) || O(rt[1], V) ? (v(V[0], rt[1]) > v(V[0], V[1]) && (V[1] = rt[1]), v(rt[0], V[1]) > v(V[0], V[1]) && (V[0] = rt[0])) : wt.push(V = rt);
            for (var lt = -1 / 0, dt, N = wt.length - 1, A = 0, V = wt[N], rt; A <= N; V = rt, ++A)
              rt = wt[A], (dt = v(V[1], rt[0])) > lt && (lt = dt, t = rt[0], n = V[1]);
          }
          return c = f = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, r]];
        };
      })(), u.geo.centroid = function(t) {
        yr = ai = Dn = Bn = yn = kn = Sn = fn = Kn = tr = Cn = 0, u.geo.stream(t, en);
        var e = Kn, n = tr, r = Cn, i = e * e + n * n + r * r;
        return i < Xt && (e = kn, n = Sn, r = fn, ai < G && (e = Dn, n = Bn, r = yn), i = e * e + n * n + r * r, i < Xt) ? [NaN, NaN] : [Math.atan2(n, e) * ie, Je(r / Math.sqrt(i)) * ie];
      };
      var yr, ai, Dn, Bn, yn, kn, Sn, fn, Kn, tr, Cn, en = {
        sphere: Y,
        point: ro,
        lineStart: Ea,
        lineEnd: $a,
        polygonStart: function() {
          en.lineStart = cu;
        },
        polygonEnd: function() {
          en.lineStart = Ea;
        }
      };
      function ro(t, e) {
        t *= Et;
        var n = Math.cos(e *= Et);
        vr(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function vr(t, e, n) {
        ++yr, Dn += (t - Dn) / yr, Bn += (e - Bn) / yr, yn += (n - yn) / yr;
      }
      function Ea() {
        var t, e, n;
        en.point = function(i, o) {
          i *= Et;
          var s = Math.cos(o *= Et);
          t = s * Math.cos(i), e = s * Math.sin(i), n = Math.sin(o), en.point = r, vr(t, e, n);
        };
        function r(i, o) {
          i *= Et;
          var s = Math.cos(o *= Et), a = s * Math.cos(i), l = s * Math.sin(i), c = Math.sin(o), f = Math.atan2(Math.sqrt((f = e * c - n * l) * f + (f = n * a - t * c) * f + (f = t * l - e * a) * f), t * a + e * l + n * c);
          ai += f, kn += f * (t + (t = a)), Sn += f * (e + (e = l)), fn += f * (n + (n = c)), vr(t, e, n);
        }
      }
      function $a() {
        en.point = ro;
      }
      function cu() {
        var t, e, n, r, i;
        en.point = function(s, a) {
          t = s, e = a, en.point = o, s *= Et;
          var l = Math.cos(a *= Et);
          n = l * Math.cos(s), r = l * Math.sin(s), i = Math.sin(a), vr(n, r, i);
        }, en.lineEnd = function() {
          o(t, e), en.lineEnd = $a, en.point = ro;
        };
        function o(s, a) {
          s *= Et;
          var l = Math.cos(a *= Et), c = l * Math.cos(s), f = l * Math.sin(s), d = Math.sin(a), p = r * d - i * f, _ = i * c - n * d, b = n * f - r * c, g = Math.sqrt(p * p + _ * _ + b * b), m = n * c + r * f + i * d, y = g && -Rn(m) / g, x = Math.atan2(g, m);
          Kn += y * p, tr += y * _, Cn += y * b, ai += x, kn += x * (n + (n = c)), Sn += x * (r + (r = f)), fn += x * (i + (i = d)), vr(n, r, i);
        }
      }
      function Na(t, e) {
        function n(r, i) {
          return r = t(r, i), e(r[0], r[1]);
        }
        return t.invert && e.invert && (n.invert = function(r, i) {
          return r = e.invert(r, i), r && t.invert(r[0], r[1]);
        }), n;
      }
      function wr() {
        return !0;
      }
      function Ta(t, e, n, r, i) {
        var o = [], s = [];
        if (t.forEach(function(g) {
          if (!((m = g.length - 1) <= 0)) {
            var m, y = g[0], x = g[m];
            if (oi(y, x)) {
              i.lineStart();
              for (var v = 0; v < m; ++v) i.point((y = g[v])[0], y[1]);
              i.lineEnd();
              return;
            }
            var w = new si(y, g, null, !0), O = new si(y, null, w, !1);
            w.o = O, o.push(w), s.push(O), w = new si(x, g, null, !1), O = new si(x, null, w, !0), w.o = O, o.push(w), s.push(O);
          }
        }), s.sort(e), za(o), za(s), !!o.length) {
          for (var a = 0, l = n, c = s.length; a < c; ++a)
            s[a].e = l = !l;
          for (var f = o[0], d, p; ; ) {
            for (var _ = f, b = !0; _.v; ) if ((_ = _.n) === f) return;
            d = _.z, i.lineStart();
            do {
              if (_.v = _.o.v = !0, _.e) {
                if (b)
                  for (var a = 0, c = d.length; a < c; ++a) i.point((p = d[a])[0], p[1]);
                else
                  r(_.x, _.n.x, 1, i);
                _ = _.n;
              } else {
                if (b) {
                  d = _.p.z;
                  for (var a = d.length - 1; a >= 0; --a) i.point((p = d[a])[0], p[1]);
                } else
                  r(_.x, _.p.x, -1, i);
                _ = _.p;
              }
              _ = _.o, d = _.z, b = !b;
            } while (!_.v);
            i.lineEnd();
          }
        }
      }
      function za(t) {
        if (e = t.length) {
          for (var e, n = 0, r = t[0], i; ++n < e; )
            r.n = i = t[n], i.p = r, r = i;
          r.n = i = t[0], i.p = r;
        }
      }
      function si(t, e, n, r) {
        this.x = t, this.z = e, this.o = n, this.e = r, this.v = !1, this.n = this.p = null;
      }
      function Ra(t, e, n, r) {
        return function(i, o) {
          var s = e(o), a = i.invert(r[0], r[1]), l = {
            point: c,
            lineStart: d,
            lineEnd: p,
            polygonStart: function() {
              l.point = v, l.lineStart = w, l.lineEnd = O, _ = [], y = [];
            },
            polygonEnd: function() {
              l.point = c, l.lineStart = d, l.lineEnd = p, _ = u.merge(_);
              var z = mu(a, y);
              _.length ? (m || (o.polygonStart(), m = !0), Ta(_, du, z, n, o)) : z && (m || (o.polygonStart(), m = !0), o.lineStart(), n(null, null, 1, o), o.lineEnd()), m && (o.polygonEnd(), m = !1), _ = y = null;
            },
            sphere: function() {
              o.polygonStart(), o.lineStart(), n(null, null, 1, o), o.lineEnd(), o.polygonEnd();
            }
          };
          function c(z, N) {
            var A = i(z, N);
            t(z = A[0], N = A[1]) && o.point(z, N);
          }
          function f(z, N) {
            var A = i(z, N);
            s.point(A[0], A[1]);
          }
          function d() {
            l.point = f, s.lineStart();
          }
          function p() {
            l.point = c, s.lineEnd();
          }
          var _, b = Oa(), g = e(b), m = !1, y, x;
          function v(z, N) {
            x.push([z, N]);
            var A = i(z, N);
            g.point(A[0], A[1]);
          }
          function w() {
            g.lineStart(), x = [];
          }
          function O() {
            v(x[0][0], x[0][1]), g.lineEnd();
            var z = g.clean(), N = b.buffer(), A, V = N.length;
            if (x.pop(), y.push(x), x = null, !!V) {
              if (z & 1) {
                A = N[0];
                var V = A.length - 1, rt = -1, wt;
                if (V > 0) {
                  for (m || (o.polygonStart(), m = !0), o.lineStart(); ++rt < V; ) o.point((wt = A[rt])[0], wt[1]);
                  o.lineEnd();
                }
                return;
              }
              V > 1 && z & 2 && N.push(N.pop().concat(N.shift())), _.push(N.filter(fu));
            }
          }
          return l;
        };
      }
      function fu(t) {
        return t.length > 1;
      }
      function Oa() {
        var t = [], e;
        return {
          lineStart: function() {
            t.push(e = []);
          },
          point: function(n, r) {
            e.push([n, r]);
          },
          lineEnd: Y,
          buffer: function() {
            var n = t;
            return t = [], e = null, n;
          },
          rejoin: function() {
            t.length > 1 && t.push(t.pop().concat(t.shift()));
          }
        };
      }
      function du(t, e) {
        return ((t = t.x)[0] < 0 ? t[1] - ae - G : ae - t[1]) - ((e = e.x)[0] < 0 ? e[1] - ae - G : ae - e[1]);
      }
      var Pa = Ra(wr, pu, gu, [-Ct, -Ct / 2]);
      function pu(t) {
        var e = NaN, n = NaN, r = NaN, i;
        return {
          lineStart: function() {
            t.lineStart(), i = 1;
          },
          point: function(o, s) {
            var a = o > 0 ? Ct : -Ct, l = et(o - e);
            et(l - Ct) < G ? (t.point(e, n = (n + s) / 2 > 0 ? ae : -ae), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), t.point(o, n), i = 0) : r !== a && l >= Ct && (et(e - r) < G && (e -= r * G), et(o - a) < G && (o -= a * G), n = hu(e, n, o, s), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), i = 0), t.point(e = o, n = s), r = a;
          },
          lineEnd: function() {
            t.lineEnd(), e = n = NaN;
          },
          clean: function() {
            return 2 - i;
          }
        };
      }
      function hu(t, e, n, r) {
        var i, o, s = Math.sin(t - n);
        return et(s) > G ? Math.atan((Math.sin(e) * (o = Math.cos(r)) * Math.sin(n) - Math.sin(r) * (i = Math.cos(e)) * Math.sin(t)) / (i * o * s)) : (e + r) / 2;
      }
      function gu(t, e, n, r) {
        var i;
        if (t == null)
          i = n * ae, r.point(-Ct, i), r.point(0, i), r.point(Ct, i), r.point(Ct, 0), r.point(Ct, -i), r.point(0, -i), r.point(-Ct, -i), r.point(-Ct, 0), r.point(-Ct, i);
        else if (et(t[0] - e[0]) > G) {
          var o = t[0] < e[0] ? Ct : -Ct;
          i = n * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
        } else
          r.point(e[0], e[1]);
      }
      function mu(t, e) {
        var n = t[0], r = t[1], i = [Math.sin(n), -Math.cos(n), 0], o = 0, s = 0;
        Ln.reset();
        for (var a = 0, l = e.length; a < l; ++a) {
          var c = e[a], f = c.length;
          if (f)
            for (var d = c[0], p = d[0], _ = d[1] / 2 + Ct / 4, b = Math.sin(_), g = Math.cos(_), m = 1; ; ) {
              m === f && (m = 0), t = c[m];
              var y = t[0], x = t[1] / 2 + Ct / 4, v = Math.sin(x), w = Math.cos(x), O = y - p, z = O >= 0 ? 1 : -1, N = z * O, A = N > Ct, V = b * v;
              if (Ln.add(Math.atan2(V * z * Math.sin(N), g * w + V * Math.cos(N))), o += A ? O + z * oe : O, A ^ p >= n ^ y >= n) {
                var rt = Jn(qn(d), qn(t));
                ri(rt);
                var wt = Jn(i, rt);
                ri(wt);
                var lt = (A ^ O >= 0 ? -1 : 1) * Je(wt[2]);
                (r > lt || r === lt && (rt[0] || rt[1])) && (s += A ^ O >= 0 ? 1 : -1);
              }
              if (!m++) break;
              p = y, b = v, g = w, d = t;
            }
        }
        return (o < -G || o < G && Ln < -G) ^ s & 1;
      }
      function _u(t) {
        var e = Math.cos(t), n = e > 0, r = et(e) > G, i = uo(t, 6 * Et);
        return Ra(o, s, i, n ? [0, -t] : [-Ct, t - Ct]);
        function o(c, f) {
          return Math.cos(c) * Math.cos(f) > e;
        }
        function s(c) {
          var f, d, p, _, b;
          return {
            lineStart: function() {
              _ = p = !1, b = 1;
            },
            point: function(g, m) {
              var y = [g, m], x, v = o(g, m), w = n ? v ? 0 : l(g, m) : v ? l(g + (g < 0 ? Ct : -Ct), m) : 0;
              if (!f && (_ = p = v) && c.lineStart(), v !== p && (x = a(f, y), (oi(f, x) || oi(y, x)) && (y[0] += G, y[1] += G, v = o(y[0], y[1]))), v !== p)
                b = 0, v ? (c.lineStart(), x = a(y, f), c.point(x[0], x[1])) : (x = a(f, y), c.point(x[0], x[1]), c.lineEnd()), f = x;
              else if (r && f && n ^ v) {
                var O;
                !(w & d) && (O = a(y, f, !0)) && (b = 0, n ? (c.lineStart(), c.point(O[0][0], O[0][1]), c.point(O[1][0], O[1][1]), c.lineEnd()) : (c.point(O[1][0], O[1][1]), c.lineEnd(), c.lineStart(), c.point(O[0][0], O[0][1])));
              }
              v && (!f || !oi(f, y)) && c.point(y[0], y[1]), f = y, p = v, d = w;
            },
            lineEnd: function() {
              p && c.lineEnd(), f = null;
            },
            clean: function() {
              return b | (_ && p) << 1;
            }
          };
        }
        function a(c, f, d) {
          var p = qn(c), _ = qn(f), b = [1, 0, 0], g = Jn(p, _), m = ei(g, g), y = g[0], x = m - y * y;
          if (!x) return !d && c;
          var v = e * m / x, w = -e * y / x, O = Jn(b, g), z = ni(b, v), N = ni(g, w);
          no(z, N);
          var A = O, V = ei(z, A), rt = ei(A, A), wt = V * V - rt * (ei(z, z) - 1);
          if (!(wt < 0)) {
            var lt = Math.sqrt(wt), dt = ni(A, (-V - lt) / rt);
            if (no(dt, z), dt = ii(dt), !d) return dt;
            var B = c[0], tt = f[0], at = c[1], I = f[1], ot;
            tt < B && (ot = B, B = tt, tt = ot);
            var zt = tt - B, Jt = et(zt - Ct) < G, te = Jt || zt < G;
            if (!Jt && I < at && (ot = at, at = I, I = ot), te ? Jt ? at + I > 0 ^ dt[1] < (et(dt[0] - B) < G ? at : I) : at <= dt[1] && dt[1] <= I : zt > Ct ^ (B <= dt[0] && dt[0] <= tt)) {
              var ue = ni(A, (-V + lt) / rt);
              return no(ue, z), [dt, ii(ue)];
            }
          }
        }
        function l(c, f) {
          var d = n ? t : Ct - t, p = 0;
          return c < -d ? p |= 1 : c > d && (p |= 2), f < -d ? p |= 4 : f > d && (p |= 8), p;
        }
      }
      function Fa(t, e, n, r) {
        return function(i) {
          var o = i.a, s = i.b, a = o.x, l = o.y, c = s.x, f = s.y, d = 0, p = 1, _ = c - a, b = f - l, g;
          if (g = t - a, !(!_ && g > 0)) {
            if (g /= _, _ < 0) {
              if (g < d) return;
              g < p && (p = g);
            } else if (_ > 0) {
              if (g > p) return;
              g > d && (d = g);
            }
            if (g = n - a, !(!_ && g < 0)) {
              if (g /= _, _ < 0) {
                if (g > p) return;
                g > d && (d = g);
              } else if (_ > 0) {
                if (g < d) return;
                g < p && (p = g);
              }
              if (g = e - l, !(!b && g > 0)) {
                if (g /= b, b < 0) {
                  if (g < d) return;
                  g < p && (p = g);
                } else if (b > 0) {
                  if (g > p) return;
                  g > d && (d = g);
                }
                if (g = r - l, !(!b && g < 0)) {
                  if (g /= b, b < 0) {
                    if (g > p) return;
                    g > d && (d = g);
                  } else if (b > 0) {
                    if (g < d) return;
                    g < p && (p = g);
                  }
                  return d > 0 && (i.a = {
                    x: a + d * _,
                    y: l + d * b
                  }), p < 1 && (i.b = {
                    x: a + p * _,
                    y: l + p * b
                  }), i;
                }
              }
            }
          }
        };
      }
      var li = 1e9;
      u.geo.clipExtent = function() {
        var t, e, n, r, i, o, s = {
          stream: function(a) {
            return i && (i.valid = !1), i = o(a), i.valid = !0, i;
          },
          extent: function(a) {
            return arguments.length ? (o = La(t = +a[0][0], e = +a[0][1], n = +a[1][0], r = +a[1][1]), i && (i.valid = !1, i = null), s) : [[t, e], [n, r]];
          }
        };
        return s.extent([[0, 0], [960, 500]]);
      };
      function La(t, e, n, r) {
        return function(a) {
          var l = a, c = Oa(), f = Fa(t, e, n, r), d, p, _, b = {
            point: x,
            lineStart: wt,
            lineEnd: lt,
            polygonStart: function() {
              a = c, d = [], p = [], rt = !0;
            },
            polygonEnd: function() {
              a = l, d = u.merge(d);
              var B = g([t, r]), tt = rt && B, at = d.length;
              (tt || at) && (a.polygonStart(), tt && (a.lineStart(), m(null, null, 1, a), a.lineEnd()), at && Ta(d, o, B, m, a), a.polygonEnd()), d = p = _ = null;
            }
          };
          function g(B) {
            for (var tt = 0, at = p.length, I = B[1], ot = 0; ot < at; ++ot)
              for (var zt = 1, Jt = p[ot], te = Jt.length, ue = Jt[0], pe; zt < te; ++zt)
                pe = Jt[zt], ue[1] <= I ? pe[1] > I && Mn(ue, pe, B) > 0 && ++tt : pe[1] <= I && Mn(ue, pe, B) < 0 && --tt, ue = pe;
            return tt !== 0;
          }
          function m(B, tt, at, I) {
            var ot = 0, zt = 0;
            if (B == null || (ot = i(B, at)) !== (zt = i(tt, at)) || s(B, tt) < 0 ^ at > 0)
              do
                I.point(ot === 0 || ot === 3 ? t : n, ot > 1 ? r : e);
              while ((ot = (ot + at + 4) % 4) !== zt);
            else
              I.point(tt[0], tt[1]);
          }
          function y(B, tt) {
            return t <= B && B <= n && e <= tt && tt <= r;
          }
          function x(B, tt) {
            y(B, tt) && a.point(B, tt);
          }
          var v, w, O, z, N, A, V, rt;
          function wt() {
            b.point = dt, p && p.push(_ = []), V = !0, A = !1, z = N = NaN;
          }
          function lt() {
            d && (dt(v, w), O && A && c.rejoin(), d.push(c.buffer())), b.point = x, A && a.lineEnd();
          }
          function dt(B, tt) {
            B = Math.max(-li, Math.min(li, B)), tt = Math.max(-li, Math.min(li, tt));
            var at = y(B, tt);
            if (p && _.push([B, tt]), V)
              v = B, w = tt, O = at, V = !1, at && (a.lineStart(), a.point(B, tt));
            else if (at && A) a.point(B, tt);
            else {
              var I = {
                a: {
                  x: z,
                  y: N
                },
                b: {
                  x: B,
                  y: tt
                }
              };
              f(I) ? (A || (a.lineStart(), a.point(I.a.x, I.a.y)), a.point(I.b.x, I.b.y), at || a.lineEnd(), rt = !1) : at && (a.lineStart(), a.point(B, tt), rt = !1);
            }
            z = B, N = tt, A = at;
          }
          return b;
        };
        function i(a, l) {
          return et(a[0] - t) < G ? l > 0 ? 0 : 3 : et(a[0] - n) < G ? l > 0 ? 2 : 1 : et(a[1] - e) < G ? l > 0 ? 1 : 0 : l > 0 ? 3 : 2;
        }
        function o(a, l) {
          return s(a.x, l.x);
        }
        function s(a, l) {
          var c = i(a, 1), f = i(l, 1);
          return c !== f ? c - f : c === 0 ? l[1] - a[1] : c === 1 ? a[0] - l[0] : c === 2 ? a[1] - l[1] : l[0] - a[0];
        }
      }
      function io(t) {
        var e = 0, n = Ct / 3, r = so(t), i = r(e, n);
        return i.parallels = function(o) {
          return arguments.length ? r(e = o[0] * Ct / 180, n = o[1] * Ct / 180) : [e / Ct * 180, n / Ct * 180];
        }, i;
      }
      function qa(t, e) {
        var n = Math.sin(t), r = (n + Math.sin(e)) / 2, i = 1 + n * (2 * r - n), o = Math.sqrt(i) / r;
        function s(a, l) {
          var c = Math.sqrt(i - 2 * r * Math.sin(l)) / r;
          return [c * Math.sin(a *= r), o - c * Math.cos(a)];
        }
        return s.invert = function(a, l) {
          var c = o - l;
          return [Math.atan2(a, c) / r, Je((i - (a * a + c * c) * r * r) / (2 * r))];
        }, s;
      }
      (u.geo.conicEqualArea = function() {
        return io(qa);
      }).raw = qa, u.geo.albers = function() {
        return u.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
      }, u.geo.albersUsa = function() {
        var t = u.geo.albers(), e = u.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), n = u.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), r, i = {
          point: function(c, f) {
            r = [c, f];
          }
        }, o, s, a;
        function l(c) {
          var f = c[0], d = c[1];
          return r = null, o(f, d), r || (s(f, d), r) || a(f, d), r;
        }
        return l.invert = function(c) {
          var f = t.scale(), d = t.translate(), p = (c[0] - d[0]) / f, _ = (c[1] - d[1]) / f;
          return (_ >= 0.12 && _ < 0.234 && p >= -0.425 && p < -0.214 ? e : _ >= 0.166 && _ < 0.234 && p >= -0.214 && p < -0.115 ? n : t).invert(c);
        }, l.stream = function(c) {
          var f = t.stream(c), d = e.stream(c), p = n.stream(c);
          return {
            point: function(_, b) {
              f.point(_, b), d.point(_, b), p.point(_, b);
            },
            sphere: function() {
              f.sphere(), d.sphere(), p.sphere();
            },
            lineStart: function() {
              f.lineStart(), d.lineStart(), p.lineStart();
            },
            lineEnd: function() {
              f.lineEnd(), d.lineEnd(), p.lineEnd();
            },
            polygonStart: function() {
              f.polygonStart(), d.polygonStart(), p.polygonStart();
            },
            polygonEnd: function() {
              f.polygonEnd(), d.polygonEnd(), p.polygonEnd();
            }
          };
        }, l.precision = function(c) {
          return arguments.length ? (t.precision(c), e.precision(c), n.precision(c), l) : t.precision();
        }, l.scale = function(c) {
          return arguments.length ? (t.scale(c), e.scale(c * 0.35), n.scale(c), l.translate(t.translate())) : t.scale();
        }, l.translate = function(c) {
          if (!arguments.length) return t.translate();
          var f = t.scale(), d = +c[0], p = +c[1];
          return o = t.translate(c).clipExtent([[d - 0.455 * f, p - 0.238 * f], [d + 0.455 * f, p + 0.238 * f]]).stream(i).point, s = e.translate([d - 0.307 * f, p + 0.201 * f]).clipExtent([[d - 0.425 * f + G, p + 0.12 * f + G], [d - 0.214 * f - G, p + 0.234 * f - G]]).stream(i).point, a = n.translate([d - 0.205 * f, p + 0.212 * f]).clipExtent([[d - 0.214 * f + G, p + 0.166 * f + G], [d - 0.115 * f - G, p + 0.234 * f - G]]).stream(i).point, l;
        }, l.scale(1070);
      };
      var oo, ao, An = {
        point: Y,
        lineStart: Y,
        lineEnd: Y,
        polygonStart: function() {
          ao = 0, An.lineStart = yu;
        },
        polygonEnd: function() {
          An.lineStart = An.lineEnd = An.point = Y, oo += et(ao / 2);
        }
      };
      function yu() {
        var t, e, n, r;
        An.point = function(o, s) {
          An.point = i, t = n = o, e = r = s;
        };
        function i(o, s) {
          ao += r * o - n * s, n = o, r = s;
        }
        An.lineEnd = function() {
          i(t, e);
        };
      }
      var ui, ci, fi, di, vu = {
        point: wu,
        lineStart: Y,
        lineEnd: Y,
        polygonStart: Y,
        polygonEnd: Y
      };
      function wu(t, e) {
        t < ui && (ui = t), t > fi && (fi = t), e < ci && (ci = e), e > di && (di = e);
      }
      function bu() {
        var t = Da(4.5), e = [], n = {
          point: r,
          lineStart: function() {
            n.point = i;
          },
          lineEnd: s,
          polygonStart: function() {
            n.lineEnd = a;
          },
          polygonEnd: function() {
            n.lineEnd = s, n.point = r;
          },
          pointRadius: function(l) {
            return t = Da(l), n;
          },
          result: function() {
            if (e.length) {
              var l = e.join("");
              return e = [], l;
            }
          }
        };
        function r(l, c) {
          e.push("M", l, ",", c, t);
        }
        function i(l, c) {
          e.push("M", l, ",", c), n.point = o;
        }
        function o(l, c) {
          e.push("L", l, ",", c);
        }
        function s() {
          n.point = r;
        }
        function a() {
          e.push("Z");
        }
        return n;
      }
      function Da(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var nn = {
        point: In,
        lineStart: Ba,
        lineEnd: Ia,
        polygonStart: function() {
          nn.lineStart = xu;
        },
        polygonEnd: function() {
          nn.point = In, nn.lineStart = Ba, nn.lineEnd = Ia;
        }
      };
      function In(t, e) {
        Dn += t, Bn += e, ++yn;
      }
      function Ba() {
        var t, e;
        nn.point = function(r, i) {
          nn.point = n, In(t = r, e = i);
        };
        function n(r, i) {
          var o = r - t, s = i - e, a = Math.sqrt(o * o + s * s);
          kn += a * (t + r) / 2, Sn += a * (e + i) / 2, fn += a, In(t = r, e = i);
        }
      }
      function Ia() {
        nn.point = In;
      }
      function xu() {
        var t, e, n, r;
        nn.point = function(o, s) {
          nn.point = i, In(t = n = o, e = r = s);
        };
        function i(o, s) {
          var a = o - n, l = s - r, c = Math.sqrt(a * a + l * l);
          kn += c * (n + o) / 2, Sn += c * (r + s) / 2, fn += c, c = r * o - n * s, Kn += c * (n + o), tr += c * (r + s), Cn += c * 3, In(n = o, r = s);
        }
        nn.lineEnd = function() {
          i(t, e);
        };
      }
      function Mu(t) {
        var e = 4.5, n = {
          point: r,
          lineStart: function() {
            n.point = i;
          },
          lineEnd: s,
          polygonStart: function() {
            n.lineEnd = a;
          },
          polygonEnd: function() {
            n.lineEnd = s, n.point = r;
          },
          pointRadius: function(l) {
            return e = l, n;
          },
          result: Y
        };
        function r(l, c) {
          t.moveTo(l + e, c), t.arc(l, c, e, 0, oe);
        }
        function i(l, c) {
          t.moveTo(l, c), n.point = o;
        }
        function o(l, c) {
          t.lineTo(l, c);
        }
        function s() {
          n.point = r;
        }
        function a() {
          t.closePath();
        }
        return n;
      }
      function ja(t) {
        var e = 0.5, n = Math.cos(30 * Et), r = 16;
        function i(l) {
          return (r ? s : o)(l);
        }
        function o(l) {
          return Ua(l, function(c, f) {
            c = t(c, f), l.point(c[0], c[1]);
          });
        }
        function s(l) {
          var c, f, d, p, _, b, g, m, y, x, v, w, O = {
            point: z,
            lineStart: N,
            lineEnd: V,
            polygonStart: function() {
              l.polygonStart(), O.lineStart = rt;
            },
            polygonEnd: function() {
              l.polygonEnd(), O.lineStart = N;
            }
          };
          function z(dt, B) {
            dt = t(dt, B), l.point(dt[0], dt[1]);
          }
          function N() {
            m = NaN, O.point = A, l.lineStart();
          }
          function A(dt, B) {
            var tt = qn([dt, B]), at = t(dt, B);
            a(m, y, g, x, v, w, m = at[0], y = at[1], g = dt, x = tt[0], v = tt[1], w = tt[2], r, l), l.point(m, y);
          }
          function V() {
            O.point = z, l.lineEnd();
          }
          function rt() {
            N(), O.point = wt, O.lineEnd = lt;
          }
          function wt(dt, B) {
            A(c = dt, B), f = m, d = y, p = x, _ = v, b = w, O.point = A;
          }
          function lt() {
            a(m, y, g, x, v, w, f, d, c, p, _, b, r, l), O.lineEnd = V, V();
          }
          return O;
        }
        function a(l, c, f, d, p, _, b, g, m, y, x, v, w, O) {
          var z = b - l, N = g - c, A = z * z + N * N;
          if (A > 4 * e && w--) {
            var V = d + y, rt = p + x, wt = _ + v, lt = Math.sqrt(V * V + rt * rt + wt * wt), dt = Math.asin(wt /= lt), B = et(et(wt) - 1) < G || et(f - m) < G ? (f + m) / 2 : Math.atan2(rt, V), tt = t(B, dt), at = tt[0], I = tt[1], ot = at - l, zt = I - c, Jt = N * ot - z * zt;
            (Jt * Jt / A > e || et((z * ot + N * zt) / A - 0.5) > 0.3 || d * y + p * x + _ * v < n) && (a(l, c, f, d, p, _, at, I, B, V /= lt, rt /= lt, wt, w, O), O.point(at, I), a(at, I, B, V, rt, wt, b, g, m, y, x, v, w, O));
          }
        }
        return i.precision = function(l) {
          return arguments.length ? (r = (e = l * l) > 0 && 16, i) : Math.sqrt(e);
        }, i;
      }
      u.geo.path = function() {
        var t = 4.5, e, n, r, i, o;
        function s(l) {
          return l && (typeof t == "function" && i.pointRadius(+t.apply(this, arguments)), (!o || !o.valid) && (o = r(i)), u.geo.stream(l, o)), i.result();
        }
        s.area = function(l) {
          return oo = 0, u.geo.stream(l, r(An)), oo;
        }, s.centroid = function(l) {
          return Dn = Bn = yn = kn = Sn = fn = Kn = tr = Cn = 0, u.geo.stream(l, r(nn)), Cn ? [Kn / Cn, tr / Cn] : fn ? [kn / fn, Sn / fn] : yn ? [Dn / yn, Bn / yn] : [NaN, NaN];
        }, s.bounds = function(l) {
          return fi = di = -(ui = ci = 1 / 0), u.geo.stream(l, r(vu)), [[ui, ci], [fi, di]];
        }, s.projection = function(l) {
          return arguments.length ? (r = (e = l) ? l.stream || ku(l) : S, a()) : e;
        }, s.context = function(l) {
          return arguments.length ? (i = (n = l) == null ? new bu() : new Mu(l), typeof t != "function" && i.pointRadius(t), a()) : n;
        }, s.pointRadius = function(l) {
          return arguments.length ? (t = typeof l == "function" ? l : (i.pointRadius(+l), +l), s) : t;
        };
        function a() {
          return o = null, s;
        }
        return s.projection(u.geo.albersUsa()).context(null);
      };
      function ku(t) {
        var e = ja(function(n, r) {
          return t([n * ie, r * ie]);
        });
        return function(n) {
          return Ga(e(n));
        };
      }
      u.geo.transform = function(t) {
        return {
          stream: function(e) {
            var n = new Ha(e);
            for (var r in t) n[r] = t[r];
            return n;
          }
        };
      };
      function Ha(t) {
        this.stream = t;
      }
      Ha.prototype = {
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
      function Ua(t, e) {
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
      u.geo.projection = En, u.geo.projectionMutator = so;
      function En(t) {
        return so(function() {
          return t;
        })();
      }
      function so(t) {
        var e, n, r, i = ja(function(A, V) {
          return A = e(A, V), [A[0] * o + _, b - A[1] * o];
        }), o = 150, s = 480, a = 250, l = 0, c = 0, f = 0, d = 0, p = 0, _, b, g = Pa, m = S, y = null, x = null, v;
        function w(A) {
          return A = r(A[0] * Et, A[1] * Et), [A[0] * o + _, b - A[1] * o];
        }
        function O(A) {
          return A = r.invert((A[0] - _) / o, (b - A[1]) / o), A && [A[0] * ie, A[1] * ie];
        }
        w.stream = function(A) {
          return v && (v.valid = !1), v = Ga(g(n, i(m(A)))), v.valid = !0, v;
        }, w.clipAngle = function(A) {
          return arguments.length ? (g = A == null ? (y = A, Pa) : _u((y = +A) * Et), N()) : y;
        }, w.clipExtent = function(A) {
          return arguments.length ? (x = A, m = A ? La(A[0][0], A[0][1], A[1][0], A[1][1]) : S, N()) : x;
        }, w.scale = function(A) {
          return arguments.length ? (o = +A, z()) : o;
        }, w.translate = function(A) {
          return arguments.length ? (s = +A[0], a = +A[1], z()) : [s, a];
        }, w.center = function(A) {
          return arguments.length ? (l = A[0] % 360 * Et, c = A[1] % 360 * Et, z()) : [l * ie, c * ie];
        }, w.rotate = function(A) {
          return arguments.length ? (f = A[0] % 360 * Et, d = A[1] % 360 * Et, p = A.length > 2 ? A[2] % 360 * Et : 0, z()) : [f * ie, d * ie, p * ie];
        }, u.rebind(w, i, "precision");
        function z() {
          r = Na(n = lo(f, d, p), e);
          var A = e(l, c);
          return _ = s - A[0] * o, b = a + A[1] * o, N();
        }
        function N() {
          return v && (v.valid = !1, v = null), w;
        }
        return function() {
          return e = t.apply(this, arguments), w.invert = e.invert && O, z();
        };
      }
      function Ga(t) {
        return Ua(t, function(e, n) {
          t.point(e * Et, n * Et);
        });
      }
      function br(t, e) {
        return [t, e];
      }
      (u.geo.equirectangular = function() {
        return En(br);
      }).raw = br.invert = br, u.geo.rotation = function(t) {
        t = lo(t[0] % 360 * Et, t[1] * Et, t.length > 2 ? t[2] * Et : 0);
        function e(n) {
          return n = t(n[0] * Et, n[1] * Et), n[0] *= ie, n[1] *= ie, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * Et, n[1] * Et), n[0] *= ie, n[1] *= ie, n;
        }, e;
      };
      function Wa(t, e) {
        return [t > Ct ? t - oe : t < -Ct ? t + oe : t, e];
      }
      Wa.invert = br;
      function lo(t, e, n) {
        return t ? e || n ? Na(Va(t), Qa(e, n)) : Va(t) : e || n ? Qa(e, n) : Wa;
      }
      function Ya(t) {
        return function(e, n) {
          return e += t, [e > Ct ? e - oe : e < -Ct ? e + oe : e, n];
        };
      }
      function Va(t) {
        var e = Ya(t);
        return e.invert = Ya(-t), e;
      }
      function Qa(t, e) {
        var n = Math.cos(t), r = Math.sin(t), i = Math.cos(e), o = Math.sin(e);
        function s(a, l) {
          var c = Math.cos(l), f = Math.cos(a) * c, d = Math.sin(a) * c, p = Math.sin(l), _ = p * n + f * r;
          return [Math.atan2(d * i - _ * o, f * n - p * r), Je(_ * i + d * o)];
        }
        return s.invert = function(a, l) {
          var c = Math.cos(l), f = Math.cos(a) * c, d = Math.sin(a) * c, p = Math.sin(l), _ = p * i - d * o;
          return [Math.atan2(d * i + p * o, f * n + _ * r), Je(_ * n - f * r)];
        }, s;
      }
      u.geo.circle = function() {
        var t = [0, 0], e, n = 6, r;
        function i() {
          var o = typeof t == "function" ? t.apply(this, arguments) : t, s = lo(-o[0] * Et, -o[1] * Et, 0).invert, a = [];
          return r(null, null, 1, {
            point: function(l, c) {
              a.push(l = s(l, c)), l[0] *= ie, l[1] *= ie;
            }
          }), {
            type: "Polygon",
            coordinates: [a]
          };
        }
        return i.origin = function(o) {
          return arguments.length ? (t = o, i) : t;
        }, i.angle = function(o) {
          return arguments.length ? (r = uo((e = +o) * Et, n * Et), i) : e;
        }, i.precision = function(o) {
          return arguments.length ? (r = uo(e * Et, (n = +o) * Et), i) : n;
        }, i.angle(90);
      };
      function uo(t, e) {
        var n = Math.cos(t), r = Math.sin(t);
        return function(i, o, s, a) {
          var l = s * e;
          i != null ? (i = Xa(n, i), o = Xa(n, o), (s > 0 ? i < o : i > o) && (i += s * oe)) : (i = t + s * oe, o = t - 0.5 * l);
          for (var c, f = i; s > 0 ? f > o : f < o; f -= l)
            a.point((c = ii([n, -r * Math.cos(f), -r * Math.sin(f)]))[0], c[1]);
        };
      }
      function Xa(t, e) {
        var n = qn(e);
        n[0] -= t, ri(n);
        var r = Rn(-n[1]);
        return ((-n[2] < 0 ? -r : r) + 2 * Math.PI - G) % (2 * Math.PI);
      }
      u.geo.distance = function(t, e) {
        var n = (e[0] - t[0]) * Et, r = t[1] * Et, i = e[1] * Et, o = Math.sin(n), s = Math.cos(n), a = Math.sin(r), l = Math.cos(r), c = Math.sin(i), f = Math.cos(i), d;
        return Math.atan2(Math.sqrt((d = f * o) * d + (d = l * c - a * f * s) * d), a * c + l * f * s);
      }, u.geo.graticule = function() {
        var t, e, n, r, i, o, s, a, l = 10, c = l, f = 90, d = 360, p, _, b, g, m = 2.5;
        function y() {
          return {
            type: "MultiLineString",
            coordinates: x()
          };
        }
        function x() {
          return u.range(Math.ceil(r / f) * f, n, f).map(b).concat(u.range(Math.ceil(a / d) * d, s, d).map(g)).concat(u.range(Math.ceil(e / l) * l, t, l).filter(function(v) {
            return et(v % f) > G;
          }).map(p)).concat(u.range(Math.ceil(o / c) * c, i, c).filter(function(v) {
            return et(v % d) > G;
          }).map(_));
        }
        return y.lines = function() {
          return x().map(function(v) {
            return {
              type: "LineString",
              coordinates: v
            };
          });
        }, y.outline = function() {
          return {
            type: "Polygon",
            coordinates: [b(r).concat(g(s).slice(1), b(n).reverse().slice(1), g(a).reverse().slice(1))]
          };
        }, y.extent = function(v) {
          return arguments.length ? y.majorExtent(v).minorExtent(v) : y.minorExtent();
        }, y.majorExtent = function(v) {
          return arguments.length ? (r = +v[0][0], n = +v[1][0], a = +v[0][1], s = +v[1][1], r > n && (v = r, r = n, n = v), a > s && (v = a, a = s, s = v), y.precision(m)) : [[r, a], [n, s]];
        }, y.minorExtent = function(v) {
          return arguments.length ? (e = +v[0][0], t = +v[1][0], o = +v[0][1], i = +v[1][1], e > t && (v = e, e = t, t = v), o > i && (v = o, o = i, i = v), y.precision(m)) : [[e, o], [t, i]];
        }, y.step = function(v) {
          return arguments.length ? y.majorStep(v).minorStep(v) : y.minorStep();
        }, y.majorStep = function(v) {
          return arguments.length ? (f = +v[0], d = +v[1], y) : [f, d];
        }, y.minorStep = function(v) {
          return arguments.length ? (l = +v[0], c = +v[1], y) : [l, c];
        }, y.precision = function(v) {
          return arguments.length ? (m = +v, p = Za(o, i, 90), _ = Ja(e, t, m), b = Za(a, s, 90), g = Ja(r, n, m), y) : m;
        }, y.majorExtent([[-180, -90 + G], [180, 90 - G]]).minorExtent([[-180, -80 - G], [180, 80 + G]]);
      };
      function Za(t, e, n) {
        var r = u.range(t, e - G, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [i, o];
          });
        };
      }
      function Ja(t, e, n) {
        var r = u.range(t, e - G, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [o, i];
          });
        };
      }
      function co(t) {
        return t.source;
      }
      function fo(t) {
        return t.target;
      }
      u.geo.greatArc = function() {
        var t = co, e, n = fo, r;
        function i() {
          return {
            type: "LineString",
            coordinates: [e || t.apply(this, arguments), r || n.apply(this, arguments)]
          };
        }
        return i.distance = function() {
          return u.geo.distance(e || t.apply(this, arguments), r || n.apply(this, arguments));
        }, i.source = function(o) {
          return arguments.length ? (t = o, e = typeof o == "function" ? null : o, i) : t;
        }, i.target = function(o) {
          return arguments.length ? (n = o, r = typeof o == "function" ? null : o, i) : n;
        }, i.precision = function() {
          return arguments.length ? i : 0;
        }, i;
      }, u.geo.interpolate = function(t, e) {
        return Su(t[0] * Et, t[1] * Et, e[0] * Et, e[1] * Et);
      };
      function Su(t, e, n, r) {
        var i = Math.cos(e), o = Math.sin(e), s = Math.cos(r), a = Math.sin(r), l = i * Math.cos(t), c = i * Math.sin(t), f = s * Math.cos(n), d = s * Math.sin(n), p = 2 * Math.asin(Math.sqrt(un(r - e) + i * s * un(n - t))), _ = 1 / Math.sin(p), b = p ? function(g) {
          var m = Math.sin(g *= p) * _, y = Math.sin(p - g) * _, x = y * l + m * f, v = y * c + m * d, w = y * o + m * a;
          return [Math.atan2(v, x) * ie, Math.atan2(w, Math.sqrt(x * x + v * v)) * ie];
        } : function() {
          return [t * ie, e * ie];
        };
        return b.distance = p, b;
      }
      u.geo.length = function(t) {
        return po = 0, u.geo.stream(t, er), po;
      };
      var po, er = {
        sphere: Y,
        point: Y,
        lineStart: Cu,
        lineEnd: Y,
        polygonStart: Y,
        polygonEnd: Y
      };
      function Cu() {
        var t, e, n;
        er.point = function(i, o) {
          t = i * Et, e = Math.sin(o *= Et), n = Math.cos(o), er.point = r;
        }, er.lineEnd = function() {
          er.point = er.lineEnd = Y;
        };
        function r(i, o) {
          var s = Math.sin(o *= Et), a = Math.cos(o), l = et((i *= Et) - t), c = Math.cos(l);
          po += Math.atan2(Math.sqrt((l = a * Math.sin(l)) * l + (l = n * s - e * a * c) * l), e * s + n * a * c), t = i, e = s, n = a;
        }
      }
      function xr(t, e) {
        function n(r, i) {
          var o = Math.cos(r), s = Math.cos(i), a = t(o * s);
          return [a * s * Math.sin(r), a * Math.sin(i)];
        }
        return n.invert = function(r, i) {
          var o = Math.sqrt(r * r + i * i), s = e(o), a = Math.sin(s), l = Math.cos(s);
          return [Math.atan2(r * a, o * l), Math.asin(o && i * a / o)];
        }, n;
      }
      var Ka = xr(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (u.geo.azimuthalEqualArea = function() {
        return En(Ka);
      }).raw = Ka;
      var ts = xr(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, S);
      (u.geo.azimuthalEquidistant = function() {
        return En(ts);
      }).raw = ts;
      function es(t, e) {
        var n = Math.cos(t), r = function(a) {
          return Math.tan(Ct / 4 + a / 2);
        }, i = t === e ? Math.sin(t) : Math.log(n / Math.cos(e)) / Math.log(r(e) / r(t)), o = n * Math.pow(r(t), i) / i;
        if (!i) return pi;
        function s(a, l) {
          o > 0 ? l < -ae + G && (l = -ae + G) : l > ae - G && (l = ae - G);
          var c = o / Math.pow(r(l), i);
          return [c * Math.sin(i * a), o - c * Math.cos(i * a)];
        }
        return s.invert = function(a, l) {
          var c = o - l, f = Le(i) * Math.sqrt(a * a + c * c);
          return [Math.atan2(a, c) / i, 2 * Math.atan(Math.pow(o / f, 1 / i)) - ae];
        }, s;
      }
      (u.geo.conicConformal = function() {
        return io(es);
      }).raw = es;
      function ns(t, e) {
        var n = Math.cos(t), r = t === e ? Math.sin(t) : (n - Math.cos(e)) / (e - t), i = n / r + t;
        if (et(r) < G) return br;
        function o(s, a) {
          var l = i - a;
          return [l * Math.sin(r * s), i - l * Math.cos(r * s)];
        }
        return o.invert = function(s, a) {
          var l = i - a;
          return [Math.atan2(s, l) / r, i - Le(r) * Math.sqrt(s * s + l * l)];
        }, o;
      }
      (u.geo.conicEquidistant = function() {
        return io(ns);
      }).raw = ns;
      var rs = xr(function(t) {
        return 1 / t;
      }, Math.atan);
      (u.geo.gnomonic = function() {
        return En(rs);
      }).raw = rs;
      function pi(t, e) {
        return [t, Math.log(Math.tan(Ct / 4 + e / 2))];
      }
      pi.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - ae];
      };
      function is(t) {
        var e = En(t), n = e.scale, r = e.translate, i = e.clipExtent, o;
        return e.scale = function() {
          var s = n.apply(e, arguments);
          return s === e ? o ? e.clipExtent(null) : e : s;
        }, e.translate = function() {
          var s = r.apply(e, arguments);
          return s === e ? o ? e.clipExtent(null) : e : s;
        }, e.clipExtent = function(s) {
          var a = i.apply(e, arguments);
          if (a === e) {
            if (o = s == null) {
              var l = Ct * n(), c = r();
              i([[c[0] - l, c[1] - l], [c[0] + l, c[1] + l]]);
            }
          } else o && (a = null);
          return a;
        }, e.clipExtent(null);
      }
      (u.geo.mercator = function() {
        return is(pi);
      }).raw = pi;
      var os = xr(function() {
        return 1;
      }, Math.asin);
      (u.geo.orthographic = function() {
        return En(os);
      }).raw = os;
      var as = xr(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (u.geo.stereographic = function() {
        return En(as);
      }).raw = as;
      function ho(t, e) {
        return [Math.log(Math.tan(Ct / 4 + e / 2)), -t];
      }
      ho.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - ae];
      }, (u.geo.transverseMercator = function() {
        var t = is(ho), e = t.center, n = t.rotate;
        return t.center = function(r) {
          return r ? e([-r[1], r[0]]) : (r = e(), [r[1], -r[0]]);
        }, t.rotate = function(r) {
          return r ? n([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = n(), [r[0], r[1], r[2] - 90]);
        }, n([0, 0, 90]);
      }).raw = ho, u.geom = {};
      function nr(t) {
        return t[0];
      }
      function Mr(t) {
        return t[1];
      }
      u.geom.hull = function(t) {
        var e = nr, n = Mr;
        if (arguments.length) return r(t);
        function r(i) {
          if (i.length < 3) return [];
          var o = de(e), s = de(n), a, l = i.length, c = [], f = [];
          for (a = 0; a < l; a++)
            c.push([+o.call(this, i[a], a), +s.call(this, i[a], a), a]);
          for (c.sort(Au), a = 0; a < l; a++) f.push([c[a][0], -c[a][1]]);
          var d = ss(c), p = ss(f), _ = p[0] === d[0], b = p[p.length - 1] === d[d.length - 1], g = [];
          for (a = d.length - 1; a >= 0; --a) g.push(i[c[d[a]][2]]);
          for (a = +_; a < p.length - b; ++a) g.push(i[c[p[a]][2]]);
          return g;
        }
        return r.x = function(i) {
          return arguments.length ? (e = i, r) : e;
        }, r.y = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r;
      };
      function ss(t) {
        for (var e = t.length, n = [0, 1], r = 2, i = 2; i < e; i++) {
          for (; r > 1 && Mn(t[n[r - 2]], t[n[r - 1]], t[i]) <= 0; ) --r;
          n[r++] = i;
        }
        return n.slice(0, r);
      }
      function Au(t, e) {
        return t[0] - e[0] || t[1] - e[1];
      }
      u.geom.polygon = function(t) {
        return re(t, hi), t;
      };
      var hi = u.geom.polygon.prototype = [];
      hi.area = function() {
        for (var t = -1, e = this.length, n, r = this[e - 1], i = 0; ++t < e; )
          n = r, r = this[t], i += n[1] * r[0] - n[0] * r[1];
        return i * 0.5;
      }, hi.centroid = function(t) {
        var e = -1, n = this.length, r = 0, i = 0, o, s = this[n - 1], a;
        for (arguments.length || (t = -1 / (6 * this.area())); ++e < n; )
          o = s, s = this[e], a = o[0] * s[1] - s[0] * o[1], r += (o[0] + s[0]) * a, i += (o[1] + s[1]) * a;
        return [r * t, i * t];
      }, hi.clip = function(t) {
        for (var e, n = ls(t), r = -1, i = this.length - ls(this), o, s, a = this[i - 1], l, c, f; ++r < i; ) {
          for (e = t.slice(), t.length = 0, l = this[r], c = e[(s = e.length - n) - 1], o = -1; ++o < s; )
            f = e[o], go(f, a, l) ? (go(c, a, l) || t.push(mo(c, f, a, l)), t.push(f)) : go(c, a, l) && t.push(mo(c, f, a, l)), c = f;
          n && t.push(t[0]), a = l;
        }
        return t;
      };
      function go(t, e, n) {
        return (n[0] - e[0]) * (t[1] - e[1]) < (n[1] - e[1]) * (t[0] - e[0]);
      }
      function mo(t, e, n, r) {
        var i = t[0], o = n[0], s = e[0] - i, a = r[0] - o, l = t[1], c = n[1], f = e[1] - l, d = r[1] - c, p = (a * (l - c) - d * (i - o)) / (d * s - a * f);
        return [i + p * s, l + p * f];
      }
      function ls(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var rr, jn, ir, us = [], _o, kr, cs = [];
      function Eu() {
        _i(this), this.edge = this.site = this.circle = null;
      }
      function fs(t) {
        var e = us.pop() || new Eu();
        return e.site = t, e;
      }
      function yo(t) {
        ar(t), ir.remove(t), us.push(t), _i(t);
      }
      function $u(t) {
        var e = t.circle, n = e.x, r = e.cy, i = {
          x: n,
          y: r
        }, o = t.P, s = t.N, a = [t];
        yo(t);
        for (var l = o; l.circle && et(n - l.circle.x) < G && et(r - l.circle.cy) < G; )
          o = l.P, a.unshift(l), yo(l), l = o;
        a.unshift(l), ar(l);
        for (var c = s; c.circle && et(n - c.circle.x) < G && et(r - c.circle.cy) < G; )
          s = c.N, a.push(c), yo(c), c = s;
        a.push(c), ar(c);
        var f = a.length, d;
        for (d = 1; d < f; ++d)
          c = a[d], l = a[d - 1], gi(c.edge, l.site, c.site, i);
        l = a[0], c = a[f - 1], c.edge = Sr(l.site, c.site, null, i), or(l), or(c);
      }
      function Nu(t) {
        for (var e = t.x, n = t.y, r, i, o, s, a = ir._; a; )
          if (o = ds(a, n) - e, o > G) a = a.L;
          else if (s = e - Tu(a, n), s > G) {
            if (!a.R) {
              r = a;
              break;
            }
            a = a.R;
          } else {
            o > -G ? (r = a.P, i = a) : s > -G ? (r = a, i = a.N) : r = i = a;
            break;
          }
        var l = fs(t);
        if (ir.insert(r, l), !(!r && !i)) {
          if (r === i) {
            ar(r), i = fs(r.site), ir.insert(l, i), l.edge = i.edge = Sr(r.site, l.site), or(r), or(i);
            return;
          }
          if (!i) {
            l.edge = Sr(r.site, l.site);
            return;
          }
          ar(r), ar(i);
          var c = r.site, f = c.x, d = c.y, p = t.x - f, _ = t.y - d, b = i.site, g = b.x - f, m = b.y - d, y = 2 * (p * m - _ * g), x = p * p + _ * _, v = g * g + m * m, w = {
            x: (m * x - _ * v) / y + f,
            y: (p * v - g * x) / y + d
          };
          gi(i.edge, c, b, w), l.edge = Sr(c, t, null, w), i.edge = Sr(t, b, null, w), or(r), or(i);
        }
      }
      function ds(t, e) {
        var n = t.site, r = n.x, i = n.y, o = i - e;
        if (!o) return r;
        var s = t.P;
        if (!s) return -1 / 0;
        n = s.site;
        var a = n.x, l = n.y, c = l - e;
        if (!c) return a;
        var f = a - r, d = 1 / o - 1 / c, p = f / c;
        return d ? (-p + Math.sqrt(p * p - 2 * d * (f * f / (-2 * c) - l + c / 2 + i - o / 2))) / d + r : (r + a) / 2;
      }
      function Tu(t, e) {
        var n = t.N;
        if (n) return ds(n, e);
        var r = t.site;
        return r.y === e ? r.x : 1 / 0;
      }
      function ps(t) {
        this.site = t, this.edges = [];
      }
      ps.prototype.prepare = function() {
        for (var t = this.edges, e = t.length, n; e--; )
          n = t[e].edge, (!n.b || !n.a) && t.splice(e, 1);
        return t.sort(hs), t.length;
      };
      function zu(t) {
        for (var e = t[0][0], n = t[1][0], r = t[0][1], i = t[1][1], o, s, a, l, c = jn, f = c.length, d, p, _, b, g, m; f--; )
          if (d = c[f], !(!d || !d.prepare()))
            for (_ = d.edges, b = _.length, p = 0; p < b; )
              m = _[p].end(), a = m.x, l = m.y, g = _[++p % b].start(), o = g.x, s = g.y, (et(a - o) > G || et(l - s) > G) && (_.splice(p, 0, new mi(Fu(d.site, m, et(a - e) < G && i - l > G ? {
                x: e,
                y: et(o - e) < G ? s : i
              } : et(l - i) < G && n - a > G ? {
                x: et(s - i) < G ? o : n,
                y: i
              } : et(a - n) < G && l - r > G ? {
                x: n,
                y: et(o - n) < G ? s : r
              } : et(l - r) < G && a - e > G ? {
                x: et(s - r) < G ? o : e,
                y: r
              } : null), d.site, null)), ++b);
      }
      function hs(t, e) {
        return e.angle - t.angle;
      }
      function Ru() {
        _i(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function or(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var r = e.site, i = t.site, o = n.site;
          if (r !== o) {
            var s = i.x, a = i.y, l = r.x - s, c = r.y - a, f = o.x - s, m = o.y - a, d = 2 * (l * m - c * f);
            if (!(d >= -Xt)) {
              var p = l * l + c * c, _ = f * f + m * m, b = (m * p - c * _) / d, g = (l * _ - f * p) / d, m = g + a, y = cs.pop() || new Ru();
              y.arc = t, y.site = i, y.x = b + s, y.y = m + Math.sqrt(b * b + g * g), y.cy = m, t.circle = y;
              for (var x = null, v = kr._; v; )
                if (y.y < v.y || y.y === v.y && y.x <= v.x)
                  if (v.L) v = v.L;
                  else {
                    x = v.P;
                    break;
                  }
                else if (v.R) v = v.R;
                else {
                  x = v;
                  break;
                }
              kr.insert(x, y), x || (_o = y);
            }
          }
        }
      }
      function ar(t) {
        var e = t.circle;
        e && (e.P || (_o = e.N), kr.remove(e), cs.push(e), _i(e), t.circle = null);
      }
      function Ou(t) {
        for (var e = rr, n = Fa(t[0][0], t[0][1], t[1][0], t[1][1]), r = e.length, i; r--; )
          i = e[r], (!Pu(i, t) || !n(i) || et(i.a.x - i.b.x) < G && et(i.a.y - i.b.y) < G) && (i.a = i.b = null, e.splice(r, 1));
      }
      function Pu(t, e) {
        var n = t.b;
        if (n) return !0;
        var r = t.a, i = e[0][0], o = e[1][0], s = e[0][1], a = e[1][1], l = t.l, c = t.r, f = l.x, d = l.y, p = c.x, _ = c.y, b = (f + p) / 2, g = (d + _) / 2, m, y;
        if (_ === d) {
          if (b < i || b >= o) return;
          if (f > p) {
            if (!r) r = {
              x: b,
              y: s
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
            else if (r.y < s) return;
            n = {
              x: b,
              y: s
            };
          }
        } else if (m = (f - p) / (_ - d), y = g - m * b, m < -1 || m > 1)
          if (f > p) {
            if (!r) r = {
              x: (s - y) / m,
              y: s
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
            else if (r.y < s) return;
            n = {
              x: (s - y) / m,
              y: s
            };
          }
        else if (d < _) {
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
      function gs(t, e) {
        this.l = t, this.r = e, this.a = this.b = null;
      }
      function Sr(t, e, n, r) {
        var i = new gs(t, e);
        return rr.push(i), n && gi(i, t, e, n), r && gi(i, e, t, r), jn[t.i].edges.push(new mi(i, t, e)), jn[e.i].edges.push(new mi(i, e, t)), i;
      }
      function Fu(t, e, n) {
        var r = new gs(t, null);
        return r.a = e, r.b = n, rr.push(r), r;
      }
      function gi(t, e, n, r) {
        !t.a && !t.b ? (t.a = r, t.l = e, t.r = n) : t.l === n ? t.b = r : t.a = r;
      }
      function mi(t, e, n) {
        var r = t.a, i = t.b;
        this.edge = t, this.site = e, this.angle = n ? Math.atan2(n.y - e.y, n.x - e.x) : t.l === e ? Math.atan2(i.x - r.x, r.y - i.y) : Math.atan2(r.x - i.x, i.y - r.y);
      }
      mi.prototype = {
        start: function() {
          return this.edge.l === this.site ? this.edge.a : this.edge.b;
        },
        end: function() {
          return this.edge.l === this.site ? this.edge.b : this.edge.a;
        }
      };
      function vo() {
        this._ = null;
      }
      function _i(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      vo.prototype = {
        insert: function(t, e) {
          var n, r, i;
          if (t) {
            if (e.P = t, e.N = t.N, t.N && (t.N.P = e), t.N = e, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = e;
            } else
              t.R = e;
            n = t;
          } else this._ ? (t = ms(this._), e.P = null, e.N = t, t.P = t.L = e, n = t) : (e.P = e.N = null, this._ = e, n = null);
          for (e.L = e.R = null, e.U = n, e.C = !0, t = e; n && n.C; )
            r = n.U, n === r.L ? (i = r.R, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.R && (Cr(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Ar(this, r))) : (i = r.L, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.L && (Ar(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Cr(this, r))), n = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var e = t.U, n, r = t.L, i = t.R, o, s;
          if (r ? i ? o = ms(i) : o = r : o = i, e ? e.L === t ? e.L = o : e.R = o : this._ = o, r && i ? (s = o.C, o.C = t.C, o.L = r, r.U = o, o !== i ? (e = o.U, o.U = t.U, t = o.R, e.L = t, o.R = i, i.U = o) : (o.U = e, e = o, t = o.R)) : (s = t.C, t = o), t && (t.U = e), !s) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === e.L) {
                if (n = e.R, n.C && (n.C = !1, e.C = !0, Cr(this, e), n = e.R), n.L && n.L.C || n.R && n.R.C) {
                  (!n.R || !n.R.C) && (n.L.C = !1, n.C = !0, Ar(this, n), n = e.R), n.C = e.C, e.C = n.R.C = !1, Cr(this, e), t = this._;
                  break;
                }
              } else if (n = e.L, n.C && (n.C = !1, e.C = !0, Ar(this, e), n = e.L), n.L && n.L.C || n.R && n.R.C) {
                (!n.L || !n.L.C) && (n.R.C = !1, n.C = !0, Cr(this, n), n = e.L), n.C = e.C, e.C = n.L.C = !1, Ar(this, e), t = this._;
                break;
              }
              n.C = !0, t = e, e = e.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function Cr(t, e) {
        var n = e, r = e.R, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.R = r.L, n.R && (n.R.U = n), r.L = n;
      }
      function Ar(t, e) {
        var n = e, r = e.L, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.L = r.R, n.L && (n.L.U = n), r.R = n;
      }
      function ms(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function wo(t, e) {
        var n = t.sort(Lu).pop(), r, i, o;
        for (rr = [], jn = new Array(t.length), ir = new vo(), kr = new vo(); ; )
          if (o = _o, n && (!o || n.y < o.y || n.y === o.y && n.x < o.x))
            (n.x !== r || n.y !== i) && (jn[n.i] = new ps(n), Nu(n), r = n.x, i = n.y), n = t.pop();
          else if (o)
            $u(o.arc);
          else
            break;
        e && (Ou(e), zu(e));
        var s = {
          cells: jn,
          edges: rr
        };
        return ir = kr = rr = jn = null, s;
      }
      function Lu(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      u.geom.voronoi = function(t) {
        var e = nr, n = Mr, r = e, i = n, o = yi;
        if (t) return s(t);
        function s(l) {
          var c = new Array(l.length), f = o[0][0], d = o[0][1], p = o[1][0], _ = o[1][1];
          return wo(a(l), o).cells.forEach(function(b, g) {
            var m = b.edges, y = b.site, x = c[g] = m.length ? m.map(function(v) {
              var w = v.start();
              return [w.x, w.y];
            }) : y.x >= f && y.x <= p && y.y >= d && y.y <= _ ? [[f, _], [p, _], [p, d], [f, d]] : [];
            x.point = l[g];
          }), c;
        }
        function a(l) {
          return l.map(function(c, f) {
            return {
              x: Math.round(r(c, f) / G) * G,
              y: Math.round(i(c, f) / G) * G,
              i: f
            };
          });
        }
        return s.links = function(l) {
          return wo(a(l)).edges.filter(function(c) {
            return c.l && c.r;
          }).map(function(c) {
            return {
              source: l[c.l.i],
              target: l[c.r.i]
            };
          });
        }, s.triangles = function(l) {
          var c = [];
          return wo(a(l)).cells.forEach(function(f, d) {
            for (var p = f.site, _ = f.edges.sort(hs), b = -1, g = _.length, m, y = _[g - 1].edge, x = y.l === p ? y.r : y.l; ++b < g; )
              m = x, y = _[b].edge, x = y.l === p ? y.r : y.l, d < m.i && d < x.i && qu(p, m, x) < 0 && c.push([l[d], l[m.i], l[x.i]]);
          }), c;
        }, s.x = function(l) {
          return arguments.length ? (r = de(e = l), s) : e;
        }, s.y = function(l) {
          return arguments.length ? (i = de(n = l), s) : n;
        }, s.clipExtent = function(l) {
          return arguments.length ? (o = l ?? yi, s) : o === yi ? null : o;
        }, s.size = function(l) {
          return arguments.length ? s.clipExtent(l && [[0, 0], l]) : o === yi ? null : o && o[1];
        }, s;
      };
      var yi = [[-1e6, -1e6], [1e6, 1e6]];
      function qu(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      u.geom.delaunay = function(t) {
        return u.geom.voronoi().triangles(t);
      }, u.geom.quadtree = function(t, e, n, r, i) {
        var o = nr, s = Mr, a;
        if (a = arguments.length)
          return o = Du, s = Bu, a === 3 && (i = n, r = e, n = e = 0), l(t);
        function l(c) {
          var f, d = de(o), p = de(s), _, b, g, m, y, x, v, w;
          if (e != null)
            y = e, x = n, v = r, w = i;
          else if (v = w = -(y = x = 1 / 0), _ = [], b = [], m = c.length, a) for (g = 0; g < m; ++g)
            f = c[g], f.x < y && (y = f.x), f.y < x && (x = f.y), f.x > v && (v = f.x), f.y > w && (w = f.y), _.push(f.x), b.push(f.y);
          else for (g = 0; g < m; ++g) {
            var O = +d(f = c[g], g), z = +p(f, g);
            O < y && (y = O), z < x && (x = z), O > v && (v = O), z > w && (w = z), _.push(O), b.push(z);
          }
          var N = v - y, A = w - x;
          N > A ? w = x + N : v = y + A;
          function V(lt, dt, B, tt, at, I, ot, zt) {
            if (!(isNaN(B) || isNaN(tt)))
              if (lt.leaf) {
                var Jt = lt.x, te = lt.y;
                if (Jt != null)
                  if (et(Jt - B) + et(te - tt) < 0.01)
                    rt(lt, dt, B, tt, at, I, ot, zt);
                  else {
                    var ue = lt.point;
                    lt.x = lt.y = lt.point = null, rt(lt, ue, Jt, te, at, I, ot, zt), rt(lt, dt, B, tt, at, I, ot, zt);
                  }
                else
                  lt.x = B, lt.y = tt, lt.point = dt;
              } else
                rt(lt, dt, B, tt, at, I, ot, zt);
          }
          function rt(lt, dt, B, tt, at, I, ot, zt) {
            var Jt = (at + ot) * 0.5, te = (I + zt) * 0.5, ue = B >= Jt, pe = tt >= te, Oe = pe << 1 | ue;
            lt.leaf = !1, lt = lt.nodes[Oe] || (lt.nodes[Oe] = _s()), ue ? at = Jt : ot = Jt, pe ? I = te : zt = te, V(lt, dt, B, tt, at, I, ot, zt);
          }
          var wt = _s();
          if (wt.add = function(lt) {
            V(wt, lt, +d(lt, ++g), +p(lt, g), y, x, v, w);
          }, wt.visit = function(lt) {
            Er(lt, wt, y, x, v, w);
          }, wt.find = function(lt) {
            return Iu(wt, lt[0], lt[1], y, x, v, w);
          }, g = -1, e == null) {
            for (; ++g < m; )
              V(wt, c[g], _[g], b[g], y, x, v, w);
            --g;
          } else c.forEach(wt.add);
          return _ = b = c = f = null, wt;
        }
        return l.x = function(c) {
          return arguments.length ? (o = c, l) : o;
        }, l.y = function(c) {
          return arguments.length ? (s = c, l) : s;
        }, l.extent = function(c) {
          return arguments.length ? (c == null ? e = n = r = i = null : (e = +c[0][0], n = +c[0][1], r = +c[1][0], i = +c[1][1]), l) : e == null ? null : [[e, n], [r, i]];
        }, l.size = function(c) {
          return arguments.length ? (c == null ? e = n = r = i = null : (e = n = 0, r = +c[0], i = +c[1]), l) : e == null ? null : [r - e, i - n];
        }, l;
      };
      function Du(t) {
        return t.x;
      }
      function Bu(t) {
        return t.y;
      }
      function _s() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function Er(t, e, n, r, i, o) {
        if (!t(e, n, r, i, o)) {
          var s = (n + i) * 0.5, a = (r + o) * 0.5, l = e.nodes;
          l[0] && Er(t, l[0], n, r, s, a), l[1] && Er(t, l[1], s, r, i, a), l[2] && Er(t, l[2], n, a, s, o), l[3] && Er(t, l[3], s, a, i, o);
        }
      }
      function Iu(t, e, n, r, i, o, s) {
        var a = 1 / 0, l;
        return (function c(f, d, p, _, b) {
          if (!(d > o || p > s || _ < r || b < i)) {
            if (g = f.point) {
              var g, m = e - f.x, y = n - f.y, x = m * m + y * y;
              if (x < a) {
                var v = Math.sqrt(a = x);
                r = e - v, i = n - v, o = e + v, s = n + v, l = g;
              }
            }
            for (var w = f.nodes, O = (d + _) * 0.5, z = (p + b) * 0.5, N = e >= O, A = n >= z, V = A << 1 | N, rt = V + 4; V < rt; ++V)
              if (f = w[V & 3]) switch (V & 3) {
                case 0:
                  c(f, d, p, O, z);
                  break;
                case 1:
                  c(f, O, p, _, z);
                  break;
                case 2:
                  c(f, d, z, O, b);
                  break;
                case 3:
                  c(f, O, z, _, b);
                  break;
              }
          }
        })(t, r, i, o, s), l;
      }
      u.interpolateRgb = bo;
      function bo(t, e) {
        t = u.rgb(t), e = u.rgb(e);
        var n = t.r, r = t.g, i = t.b, o = e.r - n, s = e.g - r, a = e.b - i;
        return function(l) {
          return "#" + Zn(Math.round(n + o * l)) + Zn(Math.round(r + s * l)) + Zn(Math.round(i + a * l));
        };
      }
      u.interpolateObject = ys;
      function ys(t, e) {
        var n = {}, r = {}, i;
        for (i in t)
          i in e ? n[i] = Hn(t[i], e[i]) : r[i] = t[i];
        for (i in e)
          i in t || (r[i] = e[i]);
        return function(o) {
          for (i in n) r[i] = n[i](o);
          return r;
        };
      }
      u.interpolateNumber = vn;
      function vn(t, e) {
        return t = +t, e = +e, function(n) {
          return t * (1 - n) + e * n;
        };
      }
      u.interpolateString = vs;
      function vs(t, e) {
        var n = xo.lastIndex = Mo.lastIndex = 0, r, i, o, s = -1, a = [], l = [];
        for (t = t + "", e = e + ""; (r = xo.exec(t)) && (i = Mo.exec(e)); )
          (o = i.index) > n && (o = e.slice(n, o), a[s] ? a[s] += o : a[++s] = o), (r = r[0]) === (i = i[0]) ? a[s] ? a[s] += i : a[++s] = i : (a[++s] = null, l.push({
            i: s,
            x: vn(r, i)
          })), n = Mo.lastIndex;
        return n < e.length && (o = e.slice(n), a[s] ? a[s] += o : a[++s] = o), a.length < 2 ? l[0] ? (e = l[0].x, function(c) {
          return e(c) + "";
        }) : function() {
          return e;
        } : (e = l.length, function(c) {
          for (var f = 0, d; f < e; ++f) a[(d = l[f]).i] = d.x(c);
          return a.join("");
        });
      }
      var xo = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Mo = new RegExp(xo.source, "g");
      u.interpolate = Hn;
      function Hn(t, e) {
        for (var n = u.interpolators.length, r; --n >= 0 && !(r = u.interpolators[n](t, e)); ) ;
        return r;
      }
      u.interpolators = [function(t, e) {
        var n = typeof e;
        return (n === "string" ? jr.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? bo : vs : e instanceof cn ? bo : Array.isArray(e) ? vi : n === "object" && isNaN(e) ? ys : vn)(t, e);
      }], u.interpolateArray = vi;
      function vi(t, e) {
        var n = [], r = [], i = t.length, o = e.length, s = Math.min(t.length, e.length), a;
        for (a = 0; a < s; ++a) n.push(Hn(t[a], e[a]));
        for (; a < i; ++a) r[a] = t[a];
        for (; a < o; ++a) r[a] = e[a];
        return function(l) {
          for (a = 0; a < s; ++a) r[a] = n[a](l);
          return r;
        };
      }
      var ws = function() {
        return S;
      }, ju = u.map({
        linear: ws,
        poly: Vu,
        quad: function() {
          return Gu;
        },
        cubic: function() {
          return Wu;
        },
        sin: function() {
          return Qu;
        },
        exp: function() {
          return Xu;
        },
        circle: function() {
          return Zu;
        },
        elastic: Ju,
        back: Ku,
        bounce: function() {
          return tc;
        }
      }), Hu = u.map({
        in: S,
        out: bs,
        "in-out": xs,
        "out-in": function(t) {
          return xs(bs(t));
        }
      });
      u.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, r = e >= 0 ? t.slice(e + 1) : "in";
        return n = ju.get(n) || ws, r = Hu.get(r) || S, Uu(r(n.apply(null, M.call(arguments, 1))));
      };
      function Uu(t) {
        return function(e) {
          return e <= 0 ? 0 : e >= 1 ? 1 : t(e);
        };
      }
      function bs(t) {
        return function(e) {
          return 1 - t(1 - e);
        };
      }
      function xs(t) {
        return function(e) {
          return 0.5 * (e < 0.5 ? t(2 * e) : 2 - t(2 - 2 * e));
        };
      }
      function Gu(t) {
        return t * t;
      }
      function Wu(t) {
        return t * t * t;
      }
      function Yu(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var e = t * t, n = e * t;
        return 4 * (t < 0.5 ? n : 3 * (t - e) + n - 0.75);
      }
      function Vu(t) {
        return function(e) {
          return Math.pow(e, t);
        };
      }
      function Qu(t) {
        return 1 - Math.cos(t * ae);
      }
      function Xu(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function Zu(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function Ju(t, e) {
        var n;
        return arguments.length < 2 && (e = 0.45), arguments.length ? n = e / oe * Math.asin(1 / t) : (t = 1, n = e / 4), function(r) {
          return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - n) * oe / e);
        };
      }
      function Ku(t) {
        return t || (t = 1.70158), function(e) {
          return e * e * ((t + 1) * e - t);
        };
      }
      function tc(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      u.interpolateHcl = ec;
      function ec(t, e) {
        t = u.hcl(t), e = u.hcl(e);
        var n = t.h, r = t.c, i = t.l, o = e.h - n, s = e.c - r, a = e.l - i;
        return isNaN(s) && (s = 0, r = isNaN(r) ? e.c : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(l) {
          return Ui(n + o * l, r + s * l, i + a * l) + "";
        };
      }
      u.interpolateHsl = nc;
      function nc(t, e) {
        t = u.hsl(t), e = u.hsl(e);
        var n = t.h, r = t.s, i = t.l, o = e.h - n, s = e.s - r, a = e.l - i;
        return isNaN(s) && (s = 0, r = isNaN(r) ? e.s : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(l) {
          return ji(n + o * l, r + s * l, i + a * l) + "";
        };
      }
      u.interpolateLab = rc;
      function rc(t, e) {
        t = u.lab(t), e = u.lab(e);
        var n = t.l, r = t.a, i = t.b, o = e.l - n, s = e.a - r, a = e.b - i;
        return function(l) {
          return ua(n + o * l, r + s * l, i + a * l) + "";
        };
      }
      u.interpolateRound = Ms;
      function Ms(t, e) {
        return e -= t, function(n) {
          return Math.round(t + e * n);
        };
      }
      u.transform = function(t) {
        var e = X.createElementNS(u.ns.prefix.svg, "g");
        return (u.transform = function(n) {
          if (n != null) {
            e.setAttribute("transform", n);
            var r = e.transform.baseVal.consolidate();
          }
          return new ks(r ? r.matrix : oc);
        })(t);
      };
      function ks(t) {
        var e = [t.a, t.b], n = [t.c, t.d], r = Cs(e), i = Ss(e, n), o = Cs(ic(n, e, -i)) || 0;
        e[0] * n[1] < n[0] * e[1] && (e[0] *= -1, e[1] *= -1, r *= -1, i *= -1), this.rotate = (r ? Math.atan2(e[1], e[0]) : Math.atan2(-n[0], n[1])) * ie, this.translate = [t.e, t.f], this.scale = [r, o], this.skew = o ? Math.atan2(i, o) * ie : 0;
      }
      ks.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function Ss(t, e) {
        return t[0] * e[0] + t[1] * e[1];
      }
      function Cs(t) {
        var e = Math.sqrt(Ss(t, t));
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
      u.interpolateTransform = As;
      function sr(t) {
        return t.length ? t.pop() + "," : "";
      }
      function ac(t, e, n, r) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var i = n.push("translate(", null, ",", null, ")");
          r.push({
            i: i - 4,
            x: vn(t[0], e[0])
          }, {
            i: i - 2,
            x: vn(t[1], e[1])
          });
        } else (e[0] || e[1]) && n.push("translate(" + e + ")");
      }
      function sc(t, e, n, r) {
        t !== e ? (t - e > 180 ? e += 360 : e - t > 180 && (t += 360), r.push({
          i: n.push(sr(n) + "rotate(", null, ")") - 2,
          x: vn(t, e)
        })) : e && n.push(sr(n) + "rotate(" + e + ")");
      }
      function lc(t, e, n, r) {
        t !== e ? r.push({
          i: n.push(sr(n) + "skewX(", null, ")") - 2,
          x: vn(t, e)
        }) : e && n.push(sr(n) + "skewX(" + e + ")");
      }
      function uc(t, e, n, r) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var i = n.push(sr(n) + "scale(", null, ",", null, ")");
          r.push({
            i: i - 4,
            x: vn(t[0], e[0])
          }, {
            i: i - 2,
            x: vn(t[1], e[1])
          });
        } else (e[0] !== 1 || e[1] !== 1) && n.push(sr(n) + "scale(" + e + ")");
      }
      function As(t, e) {
        var n = [], r = [];
        return t = u.transform(t), e = u.transform(e), ac(t.translate, e.translate, n, r), sc(t.rotate, e.rotate, n, r), lc(t.skew, e.skew, n, r), uc(t.scale, e.scale, n, r), t = e = null, function(i) {
          for (var o = -1, s = r.length, a; ++o < s; ) n[(a = r[o]).i] = a.x(i);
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
      u.layout = {}, u.layout.bundle = function() {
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
      function Es(t) {
        for (var e = [], n = t.parent; n != null; )
          e.push(t), t = n, n = n.parent;
        return e.push(t), e;
      }
      function pc(t, e) {
        if (t === e) return t;
        for (var n = Es(t), r = Es(e), i = n.pop(), o = r.pop(), s = null; i === o; )
          s = i, i = n.pop(), o = r.pop();
        return s;
      }
      u.layout.chord = function() {
        var t = {}, e, n, r, i, o = 0, s, a, l;
        function c() {
          var d = {}, p = [], _ = u.range(i), b = [], g, m, y, x, v;
          for (e = [], n = [], g = 0, x = -1; ++x < i; ) {
            for (m = 0, v = -1; ++v < i; )
              m += r[x][v];
            p.push(m), b.push(u.range(i)), g += m;
          }
          for (s && _.sort(function(wt, lt) {
            return s(p[wt], p[lt]);
          }), a && b.forEach(function(wt, lt) {
            wt.sort(function(dt, B) {
              return a(r[lt][dt], r[lt][B]);
            });
          }), g = (oe - o * i) / g, m = 0, x = -1; ++x < i; ) {
            for (y = m, v = -1; ++v < i; ) {
              var w = _[x], O = b[w][v], z = r[w][O], N = m, A = m += z * g;
              d[w + "-" + O] = {
                index: w,
                subindex: O,
                startAngle: N,
                endAngle: A,
                value: z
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
            for (v = x - 1; ++v < i; ) {
              var V = d[x + "-" + v], rt = d[v + "-" + x];
              (V.value || rt.value) && e.push(V.value < rt.value ? {
                source: rt,
                target: V
              } : {
                source: V,
                target: rt
              });
            }
          l && f();
        }
        function f() {
          e.sort(function(d, p) {
            return l((d.source.value + d.target.value) / 2, (p.source.value + p.target.value) / 2);
          });
        }
        return t.matrix = function(d) {
          return arguments.length ? (i = (r = d) && r.length, e = n = null, t) : r;
        }, t.padding = function(d) {
          return arguments.length ? (o = d, e = n = null, t) : o;
        }, t.sortGroups = function(d) {
          return arguments.length ? (s = d, e = n = null, t) : s;
        }, t.sortSubgroups = function(d) {
          return arguments.length ? (a = d, e = null, t) : a;
        }, t.sortChords = function(d) {
          return arguments.length ? (l = d, e && f(), t) : l;
        }, t.chords = function() {
          return e || c(), e;
        }, t.groups = function() {
          return n || c(), n;
        }, t;
      }, u.layout.force = function() {
        var t = {}, e = u.dispatch("start", "tick", "end"), n, r = [1, 1], i, o, s = 0.9, a = yc, l = vc, c = -30, f = wc, d = 0.1, p = 0.64, _ = [], b = [], g, m, y;
        function x(w) {
          return function(O, z, N, A) {
            if (O.point !== w) {
              var V = O.cx - w.x, rt = O.cy - w.y, wt = A - z, lt = V * V + rt * rt;
              if (wt * wt / p < lt) {
                if (lt < f) {
                  var dt = O.charge / lt;
                  w.px -= V * dt, w.py -= rt * dt;
                }
                return !0;
              }
              if (O.point && lt && lt < f) {
                var dt = O.pointCharge / lt;
                w.px -= V * dt, w.py -= rt * dt;
              }
            }
            return !O.charge;
          };
        }
        t.tick = function() {
          if ((o *= 0.99) < 5e-3)
            return n = null, e.end({
              type: "end",
              alpha: o = 0
            }), !0;
          var w = _.length, O = b.length, z, N, A, V, rt, wt, lt, dt, B;
          for (N = 0; N < O; ++N)
            A = b[N], V = A.source, rt = A.target, dt = rt.x - V.x, B = rt.y - V.y, (wt = dt * dt + B * B) && (wt = o * m[N] * ((wt = Math.sqrt(wt)) - g[N]) / wt, dt *= wt, B *= wt, rt.x -= dt * (lt = V.weight + rt.weight ? V.weight / (V.weight + rt.weight) : 0.5), rt.y -= B * lt, V.x += dt * (lt = 1 - lt), V.y += B * lt);
          if ((lt = o * d) && (dt = r[0] / 2, B = r[1] / 2, N = -1, lt))
            for (; ++N < w; )
              A = _[N], A.x += (dt - A.x) * lt, A.y += (B - A.y) * lt;
          if (c)
            for ($s(z = u.geom.quadtree(_), o, y), N = -1; ++N < w; )
              (A = _[N]).fixed || z.visit(x(A));
          for (N = -1; ++N < w; )
            A = _[N], A.fixed ? (A.x = A.px, A.y = A.py) : (A.x -= (A.px - (A.px = A.x)) * s, A.y -= (A.py - (A.py = A.y)) * s);
          e.tick({
            type: "tick",
            alpha: o
          });
        }, t.nodes = function(w) {
          return arguments.length ? (_ = w, t) : _;
        }, t.links = function(w) {
          return arguments.length ? (b = w, t) : b;
        }, t.size = function(w) {
          return arguments.length ? (r = w, t) : r;
        }, t.linkDistance = function(w) {
          return arguments.length ? (a = typeof w == "function" ? w : +w, t) : a;
        }, t.distance = t.linkDistance, t.linkStrength = function(w) {
          return arguments.length ? (l = typeof w == "function" ? w : +w, t) : l;
        }, t.friction = function(w) {
          return arguments.length ? (s = +w, t) : s;
        }, t.charge = function(w) {
          return arguments.length ? (c = typeof w == "function" ? w : +w, t) : c;
        }, t.chargeDistance = function(w) {
          return arguments.length ? (f = w * w, t) : Math.sqrt(f);
        }, t.gravity = function(w) {
          return arguments.length ? (d = +w, t) : d;
        }, t.theta = function(w) {
          return arguments.length ? (p = w * w, t) : Math.sqrt(p);
        }, t.alpha = function(w) {
          return arguments.length ? (w = +w, o ? w > 0 ? o = w : (n.c = null, n.t = NaN, n = null, e.end({
            type: "end",
            alpha: o = 0
          })) : w > 0 && (e.start({
            type: "start",
            alpha: o = w
          }), n = Vr(t.tick)), t) : o;
        }, t.start = function() {
          var w, O = _.length, z = b.length, N = r[0], A = r[1], V, rt;
          for (w = 0; w < O; ++w)
            (rt = _[w]).index = w, rt.weight = 0;
          for (w = 0; w < z; ++w)
            rt = b[w], typeof rt.source == "number" && (rt.source = _[rt.source]), typeof rt.target == "number" && (rt.target = _[rt.target]), ++rt.source.weight, ++rt.target.weight;
          for (w = 0; w < O; ++w)
            rt = _[w], isNaN(rt.x) && (rt.x = wt("x", N)), isNaN(rt.y) && (rt.y = wt("y", A)), isNaN(rt.px) && (rt.px = rt.x), isNaN(rt.py) && (rt.py = rt.y);
          if (g = [], typeof a == "function") for (w = 0; w < z; ++w) g[w] = +a.call(this, b[w], w);
          else for (w = 0; w < z; ++w) g[w] = a;
          if (m = [], typeof l == "function") for (w = 0; w < z; ++w) m[w] = +l.call(this, b[w], w);
          else for (w = 0; w < z; ++w) m[w] = l;
          if (y = [], typeof c == "function") for (w = 0; w < O; ++w) y[w] = +c.call(this, _[w], w);
          else for (w = 0; w < O; ++w) y[w] = c;
          function wt(lt, dt) {
            if (!V) {
              for (V = new Array(O), at = 0; at < O; ++at)
                V[at] = [];
              for (at = 0; at < z; ++at) {
                var B = b[at];
                V[B.source.index].push(B.target), V[B.target.index].push(B.source);
              }
            }
            for (var tt = V[w], at = -1, I = tt.length, ot; ++at < I; ) if (!isNaN(ot = tt[at][lt])) return ot;
            return Math.random() * dt;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (i || (i = u.behavior.drag().origin(S).on("dragstart.force", hc).on("drag.force", v).on("dragend.force", gc)), !arguments.length) return i;
          this.on("mouseover.force", mc).on("mouseout.force", _c).call(i);
        };
        function v(w) {
          w.px = u.event.x, w.py = u.event.y, t.resume();
        }
        return u.rebind(t, e, "on");
      };
      function hc(t) {
        t.fixed |= 2;
      }
      function gc(t) {
        t.fixed &= -7;
      }
      function mc(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function _c(t) {
        t.fixed &= -5;
      }
      function $s(t, e, n) {
        var r = 0, i = 0;
        if (t.charge = 0, !t.leaf)
          for (var o = t.nodes, s = o.length, a = -1, l; ++a < s; )
            l = o[a], l != null && ($s(l, e, n), t.charge += l.charge, r += l.charge * l.cx, i += l.charge * l.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var c = e * n[t.point.index];
          t.charge += t.pointCharge = c, r += c * t.point.x, i += c * t.point.y;
        }
        t.cx = r / t.charge, t.cy = i / t.charge;
      }
      var yc = 20, vc = 1, wc = 1 / 0;
      u.layout.hierarchy = function() {
        var t = Mc, e = bc, n = xc;
        function r(i) {
          var o = [i], s = [], a;
          for (i.depth = 0; (a = o.pop()) != null; )
            if (s.push(a), (c = e.call(r, a, a.depth)) && (l = c.length)) {
              for (var l, c, f; --l >= 0; )
                o.push(f = c[l]), f.parent = a, f.depth = a.depth + 1;
              n && (a.value = 0), a.children = c;
            } else
              n && (a.value = +n.call(r, a, a.depth) || 0), delete a.children;
          return dn(i, function(d) {
            var p, _;
            t && (p = d.children) && p.sort(t), n && (_ = d.parent) && (_.value += d.value);
          }), s;
        }
        return r.sort = function(i) {
          return arguments.length ? (t = i, r) : t;
        }, r.children = function(i) {
          return arguments.length ? (e = i, r) : e;
        }, r.value = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r.revalue = function(i) {
          return n && (Nr(i, function(o) {
            o.children && (o.value = 0);
          }), dn(i, function(o) {
            var s;
            o.children || (o.value = +n.call(r, o, o.depth) || 0), (s = o.parent) && (s.value += o.value);
          })), i;
        }, r;
      };
      function $r(t, e) {
        return u.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = kc, t;
      }
      function Nr(t, e) {
        for (var n = [t]; (t = n.pop()) != null; )
          if (e(t), (i = t.children) && (r = i.length))
            for (var r, i; --r >= 0; ) n.push(i[r]);
      }
      function dn(t, e) {
        for (var n = [t], r = []; (t = n.pop()) != null; )
          if (r.push(t), (s = t.children) && (o = s.length))
            for (var i = -1, o, s; ++i < o; ) n.push(s[i]);
        for (; (t = r.pop()) != null; )
          e(t);
      }
      function bc(t) {
        return t.children;
      }
      function xc(t) {
        return t.value;
      }
      function Mc(t, e) {
        return e.value - t.value;
      }
      function kc(t) {
        return u.merge(t.map(function(e) {
          return (e.children || []).map(function(n) {
            return {
              source: e,
              target: n
            };
          });
        }));
      }
      u.layout.partition = function() {
        var t = u.layout.hierarchy(), e = [1, 1];
        function n(o, s, a, l) {
          var c = o.children;
          if (o.x = s, o.y = o.depth * l, o.dx = a, o.dy = l, c && (d = c.length)) {
            var f = -1, d, p, _;
            for (a = o.value ? a / o.value : 0; ++f < d; )
              n(p = c[f], s, _ = p.value * a, l), s += _;
          }
        }
        function r(o) {
          var s = o.children, a = 0;
          if (s && (c = s.length))
            for (var l = -1, c; ++l < c; ) a = Math.max(a, r(s[l]));
          return 1 + a;
        }
        function i(o, s) {
          var a = t.call(this, o, s);
          return n(a[0], 0, e[0], e[1] / r(a[0])), a;
        }
        return i.size = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, $r(i, t);
      }, u.layout.pie = function() {
        var t = Number, e = Ns, n = 0, r = oe, i = 0;
        function o(s) {
          var a = s.length, l = s.map(function(x, v) {
            return +t.call(o, x, v);
          }), c = +(typeof n == "function" ? n.apply(this, arguments) : n), f = (typeof r == "function" ? r.apply(this, arguments) : r) - c, d = Math.min(Math.abs(f) / a, +(typeof i == "function" ? i.apply(this, arguments) : i)), p = d * (f < 0 ? -1 : 1), _ = u.sum(l), b = _ ? (f - a * p) / _ : 0, g = u.range(a), m = [], y;
          return e != null && g.sort(e === Ns ? function(x, v) {
            return l[v] - l[x];
          } : function(x, v) {
            return e(s[x], s[v]);
          }), g.forEach(function(x) {
            m[x] = {
              data: s[x],
              value: y = l[x],
              startAngle: c,
              endAngle: c += y * b + p,
              padAngle: d
            };
          }), m;
        }
        return o.value = function(s) {
          return arguments.length ? (t = s, o) : t;
        }, o.sort = function(s) {
          return arguments.length ? (e = s, o) : e;
        }, o.startAngle = function(s) {
          return arguments.length ? (n = s, o) : n;
        }, o.endAngle = function(s) {
          return arguments.length ? (r = s, o) : r;
        }, o.padAngle = function(s) {
          return arguments.length ? (i = s, o) : i;
        }, o;
      };
      var Ns = {};
      u.layout.stack = function() {
        var t = S, e = ko, n = So, r = Ac, i = Sc, o = Cc;
        function s(a, l) {
          if (!(b = a.length)) return a;
          var c = a.map(function(x, v) {
            return t.call(s, x, v);
          }), f = c.map(function(x) {
            return x.map(function(v, w) {
              return [i.call(s, v, w), o.call(s, v, w)];
            });
          }), d = e.call(s, f, l);
          c = u.permute(c, d), f = u.permute(f, d);
          var p = n.call(s, f, l), _ = c[0].length, b, g, m, y;
          for (m = 0; m < _; ++m)
            for (r.call(s, c[0][m], y = p[m], f[0][m][1]), g = 1; g < b; ++g)
              r.call(s, c[g][m], y += f[g - 1][m][1], f[g][m][1]);
          return a;
        }
        return s.values = function(a) {
          return arguments.length ? (t = a, s) : t;
        }, s.order = function(a) {
          return arguments.length ? (e = typeof a == "function" ? a : Ec.get(a) || ko, s) : e;
        }, s.offset = function(a) {
          return arguments.length ? (n = typeof a == "function" ? a : $c.get(a) || So, s) : n;
        }, s.x = function(a) {
          return arguments.length ? (i = a, s) : i;
        }, s.y = function(a) {
          return arguments.length ? (o = a, s) : o;
        }, s.out = function(a) {
          return arguments.length ? (r = a, s) : r;
        }, s;
      };
      function Sc(t) {
        return t.x;
      }
      function Cc(t) {
        return t.y;
      }
      function Ac(t, e, n) {
        t.y0 = e, t.y = n;
      }
      var Ec = u.map({
        "inside-out": function(t) {
          var e = t.length, n, r, i = t.map(Nc), o = t.map(Tc), s = u.range(e).sort(function(d, p) {
            return i[d] - i[p];
          }), a = 0, l = 0, c = [], f = [];
          for (n = 0; n < e; ++n)
            r = s[n], a < l ? (a += o[r], c.push(r)) : (l += o[r], f.push(r));
          return f.reverse().concat(c);
        },
        reverse: function(t) {
          return u.range(t.length).reverse();
        },
        default: ko
      }), $c = u.map({
        silhouette: function(t) {
          var e = t.length, n = t[0].length, r = [], i = 0, o, s, a, l = [];
          for (s = 0; s < n; ++s) {
            for (o = 0, a = 0; o < e; o++) a += t[o][s][1];
            a > i && (i = a), r.push(a);
          }
          for (s = 0; s < n; ++s)
            l[s] = (i - r[s]) / 2;
          return l;
        },
        wiggle: function(t) {
          var e = t.length, n = t[0], r = n.length, i, o, s, a, l, c, f, d, p, _ = [];
          for (_[0] = d = p = 0, o = 1; o < r; ++o) {
            for (i = 0, a = 0; i < e; ++i) a += t[i][o][1];
            for (i = 0, l = 0, f = n[o][0] - n[o - 1][0]; i < e; ++i) {
              for (s = 0, c = (t[i][o][1] - t[i][o - 1][1]) / (2 * f); s < i; ++s)
                c += (t[s][o][1] - t[s][o - 1][1]) / f;
              l += c * t[i][o][1];
            }
            _[o] = d -= a ? l / a * f : 0, d < p && (p = d);
          }
          for (o = 0; o < r; ++o) _[o] -= p;
          return _;
        },
        expand: function(t) {
          var e = t.length, n = t[0].length, r = 1 / e, i, o, s, a = [];
          for (o = 0; o < n; ++o) {
            for (i = 0, s = 0; i < e; i++) s += t[i][o][1];
            if (s) for (i = 0; i < e; i++) t[i][o][1] /= s;
            else for (i = 0; i < e; i++) t[i][o][1] = r;
          }
          for (o = 0; o < n; ++o) a[o] = 0;
          return a;
        },
        zero: So
      });
      function ko(t) {
        return u.range(t.length);
      }
      function So(t) {
        for (var e = -1, n = t[0].length, r = []; ++e < n; ) r[e] = 0;
        return r;
      }
      function Nc(t) {
        for (var e = 1, n = 0, r = t[0][1], i, o = t.length; e < o; ++e)
          (i = t[e][1]) > r && (n = e, r = i);
        return n;
      }
      function Tc(t) {
        return t.reduce(zc, 0);
      }
      function zc(t, e) {
        return t + e[1];
      }
      u.layout.histogram = function() {
        var t = !0, e = Number, n = Oc, r = Rc;
        function i(o, p) {
          for (var a = [], l = o.map(e, this), c = n.call(this, l, p), f = r.call(this, c, l, p), d, p = -1, _ = l.length, b = f.length - 1, g = t ? 1 : 1 / _, m; ++p < b; )
            d = a[p] = [], d.dx = f[p + 1] - (d.x = f[p]), d.y = 0;
          if (b > 0)
            for (p = -1; ++p < _; )
              m = l[p], m >= c[0] && m <= c[1] && (d = a[u.bisect(f, m, 1, b) - 1], d.y += g, d.push(o[p]));
          return a;
        }
        return i.value = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, i.range = function(o) {
          return arguments.length ? (n = de(o), i) : n;
        }, i.bins = function(o) {
          return arguments.length ? (r = typeof o == "number" ? function(s) {
            return Ts(s, o);
          } : de(o), i) : r;
        }, i.frequency = function(o) {
          return arguments.length ? (t = !!o, i) : t;
        }, i;
      };
      function Rc(t, e) {
        return Ts(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function Ts(t, e) {
        for (var n = -1, r = +t[0], i = (t[1] - r) / e, o = []; ++n <= e; ) o[n] = i * n + r;
        return o;
      }
      function Oc(t) {
        return [u.min(t), u.max(t)];
      }
      u.layout.pack = function() {
        var t = u.layout.hierarchy().sort(Pc), e = 0, n = [1, 1], r;
        function i(o, s) {
          var a = t.call(this, o, s), l = a[0], c = n[0], f = n[1], d = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
            return r;
          };
          if (l.x = l.y = 0, dn(l, function(_) {
            _.r = +d(_.value);
          }), dn(l, Os), e) {
            var p = e * (r ? 1 : Math.max(2 * l.r / c, 2 * l.r / f)) / 2;
            dn(l, function(_) {
              _.r += p;
            }), dn(l, Os), dn(l, function(_) {
              _.r -= p;
            });
          }
          return Ps(l, c / 2, f / 2, r ? 1 : 1 / Math.max(2 * l.r / c, 2 * l.r / f)), a;
        }
        return i.size = function(o) {
          return arguments.length ? (n = o, i) : n;
        }, i.radius = function(o) {
          return arguments.length ? (r = o == null || typeof o == "function" ? o : +o, i) : r;
        }, i.padding = function(o) {
          return arguments.length ? (e = +o, i) : e;
        }, $r(i, t);
      };
      function Pc(t, e) {
        return t.value - e.value;
      }
      function Co(t, e) {
        var n = t._pack_next;
        t._pack_next = e, e._pack_prev = t, e._pack_next = n, n._pack_prev = e;
      }
      function zs(t, e) {
        t._pack_next = e, e._pack_prev = t;
      }
      function Rs(t, e) {
        var n = e.x - t.x, r = e.y - t.y, i = t.r + e.r;
        return 0.999 * i * i > n * n + r * r;
      }
      function Os(t) {
        if (!(e = t.children) || !(p = e.length)) return;
        var e, n = 1 / 0, r = -1 / 0, i = 1 / 0, o = -1 / 0, s, a, l, c, f, d, p;
        function _(w) {
          n = Math.min(w.x - w.r, n), r = Math.max(w.x + w.r, r), i = Math.min(w.y - w.r, i), o = Math.max(w.y + w.r, o);
        }
        if (e.forEach(Fc), s = e[0], s.x = -s.r, s.y = 0, _(s), p > 1 && (a = e[1], a.x = a.r, a.y = 0, _(a), p > 2))
          for (l = e[2], Fs(s, a, l), _(l), Co(s, l), s._pack_prev = l, Co(l, a), a = s._pack_next, c = 3; c < p; c++) {
            Fs(s, a, l = e[c]);
            var b = 0, g = 1, m = 1;
            for (f = a._pack_next; f !== a; f = f._pack_next, g++)
              if (Rs(f, l)) {
                b = 1;
                break;
              }
            if (b == 1)
              for (d = s._pack_prev; d !== f._pack_prev && !Rs(d, l); d = d._pack_prev, m++)
                ;
            b ? (g < m || g == m && a.r < s.r ? zs(s, a = f) : zs(s = d, a), c--) : (Co(s, l), a = l, _(l));
          }
        var y = (n + r) / 2, x = (i + o) / 2, v = 0;
        for (c = 0; c < p; c++)
          l = e[c], l.x -= y, l.y -= x, v = Math.max(v, l.r + Math.sqrt(l.x * l.x + l.y * l.y));
        t.r = v, e.forEach(Lc);
      }
      function Fc(t) {
        t._pack_next = t._pack_prev = t;
      }
      function Lc(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function Ps(t, e, n, r) {
        var i = t.children;
        if (t.x = e += r * t.x, t.y = n += r * t.y, t.r *= r, i)
          for (var o = -1, s = i.length; ++o < s; ) Ps(i[o], e, n, r);
      }
      function Fs(t, e, n) {
        var r = t.r + n.r, i = e.x - t.x, o = e.y - t.y;
        if (r && (i || o)) {
          var s = e.r + n.r, a = i * i + o * o;
          s *= s, r *= r;
          var l = 0.5 + (r - s) / (2 * a), c = Math.sqrt(Math.max(0, 2 * s * (r + a) - (r -= a) * r - s * s)) / (2 * a);
          n.x = t.x + l * i + c * o, n.y = t.y + l * o - c * i;
        } else
          n.x = t.x + r, n.y = t.y;
      }
      u.layout.tree = function() {
        var t = u.layout.hierarchy().sort(null).value(null), e = Ls, n = [1, 1], r = null;
        function i(f, d) {
          var p = t.call(this, f, d), _ = p[0], b = o(_);
          if (dn(b, s), b.parent.m = -b.z, Nr(b, a), r) Nr(_, c);
          else {
            var g = _, m = _, y = _;
            Nr(_, function(O) {
              O.x < g.x && (g = O), O.x > m.x && (m = O), O.depth > y.depth && (y = O);
            });
            var x = e(g, m) / 2 - g.x, v = n[0] / (m.x + e(m, g) / 2 + x), w = n[1] / (y.depth || 1);
            Nr(_, function(O) {
              O.x = (O.x + x) * v, O.y = O.depth * w;
            });
          }
          return p;
        }
        function o(f) {
          for (var d = {
            A: null,
            children: [f]
          }, p = [d], _; (_ = p.pop()) != null; )
            for (var b = _.children, g, m = 0, y = b.length; m < y; ++m)
              p.push((b[m] = g = {
                _: b[m],
                parent: _,
                children: (g = b[m].children) && g.slice() || [],
                A: null,
                a: null,
                z: 0,
                m: 0,
                c: 0,
                s: 0,
                t: null,
                i: m
              }).a = g);
          return d.children[0];
        }
        function s(f) {
          var d = f.children, p = f.parent.children, _ = f.i ? p[f.i - 1] : null;
          if (d.length) {
            Dc(f);
            var b = (d[0].z + d[d.length - 1].z) / 2;
            _ ? (f.z = _.z + e(f._, _._), f.m = f.z - b) : f.z = b;
          } else _ && (f.z = _.z + e(f._, _._));
          f.parent.A = l(f, _, f.parent.A || p[0]);
        }
        function a(f) {
          f._.x = f.z + f.parent.m, f.m += f.parent.m;
        }
        function l(f, d, p) {
          if (d) {
            for (var _ = f, b = f, g = d, m = _.parent.children[0], y = _.m, x = b.m, v = g.m, w = m.m, O; g = Eo(g), _ = Ao(_), g && _; )
              m = Ao(m), b = Eo(b), b.a = f, O = g.z + v - _.z - y + e(g._, _._), O > 0 && (qc(Bc(g, f, p), f, O), y += O, x += O), v += g.m, y += _.m, w += m.m, x += b.m;
            g && !Eo(b) && (b.t = g, b.m += v - x), _ && !Ao(m) && (m.t = _, m.m += y - w, p = f);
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
        }, $r(i, t);
      };
      function Ls(t, e) {
        return t.parent == e.parent ? 1 : 2;
      }
      function Ao(t) {
        var e = t.children;
        return e.length ? e[0] : t.t;
      }
      function Eo(t) {
        var e = t.children, n;
        return (n = e.length) ? e[n - 1] : t.t;
      }
      function qc(t, e, n) {
        var r = n / (e.i - t.i);
        e.c -= r, e.s += n, t.c += r, e.z += n, e.m += n;
      }
      function Dc(t) {
        for (var e = 0, n = 0, r = t.children, i = r.length, o; --i >= 0; )
          o = r[i], o.z += e, o.m += e, e += o.s + (n += o.c);
      }
      function Bc(t, e, n) {
        return t.a.parent === e.parent ? t.a : n;
      }
      u.layout.cluster = function() {
        var t = u.layout.hierarchy().sort(null).value(null), e = Ls, n = [1, 1], r = !1;
        function i(o, s) {
          var a = t.call(this, o, s), l = a[0], c, f = 0;
          dn(l, function(g) {
            var m = g.children;
            m && m.length ? (g.x = jc(m), g.y = Ic(m)) : (g.x = c ? f += e(g, c) : 0, g.y = 0, c = g);
          });
          var d = qs(l), p = Ds(l), _ = d.x - e(d, p) / 2, b = p.x + e(p, d) / 2;
          return dn(l, r ? function(g) {
            g.x = (g.x - l.x) * n[0], g.y = (l.y - g.y) * n[1];
          } : function(g) {
            g.x = (g.x - _) / (b - _) * n[0], g.y = (1 - (l.y ? g.y / l.y : 1)) * n[1];
          }), a;
        }
        return i.separation = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, i.size = function(o) {
          return arguments.length ? (r = (n = o) == null, i) : r ? null : n;
        }, i.nodeSize = function(o) {
          return arguments.length ? (r = (n = o) != null, i) : r ? n : null;
        }, $r(i, t);
      };
      function Ic(t) {
        return 1 + u.max(t, function(e) {
          return e.y;
        });
      }
      function jc(t) {
        return t.reduce(function(e, n) {
          return e + n.x;
        }, 0) / t.length;
      }
      function qs(t) {
        var e = t.children;
        return e && e.length ? qs(e[0]) : t;
      }
      function Ds(t) {
        var e = t.children, n;
        return e && (n = e.length) ? Ds(e[n - 1]) : t;
      }
      u.layout.treemap = function() {
        var t = u.layout.hierarchy(), e = Math.round, n = [1, 1], r = null, i = $o, o = !1, s, a = "squarify", l = 0.5 * (1 + Math.sqrt(5));
        function c(g, m) {
          for (var y = -1, x = g.length, v, w; ++y < x; )
            w = (v = g[y]).value * (m < 0 ? 0 : m), v.area = isNaN(w) || w <= 0 ? 0 : w;
        }
        function f(g) {
          var m = g.children;
          if (m && m.length) {
            var y = i(g), x = [], v = m.slice(), w, O = 1 / 0, z, N = a === "slice" ? y.dx : a === "dice" ? y.dy : a === "slice-dice" ? g.depth & 1 ? y.dy : y.dx : Math.min(y.dx, y.dy), A;
            for (c(v, y.dx * y.dy / g.value), x.area = 0; (A = v.length) > 0; )
              x.push(w = v[A - 1]), x.area += w.area, a !== "squarify" || (z = p(x, N)) <= O ? (v.pop(), O = z) : (x.area -= x.pop().area, _(x, N, y, !1), N = Math.min(y.dx, y.dy), x.length = x.area = 0, O = 1 / 0);
            x.length && (_(x, N, y, !0), x.length = x.area = 0), m.forEach(f);
          }
        }
        function d(g) {
          var m = g.children;
          if (m && m.length) {
            var y = i(g), x = m.slice(), v, w = [];
            for (c(x, y.dx * y.dy / g.value), w.area = 0; v = x.pop(); )
              w.push(v), w.area += v.area, v.z != null && (_(w, v.z ? y.dx : y.dy, y, !x.length), w.length = w.area = 0);
            m.forEach(d);
          }
        }
        function p(g, m) {
          for (var y = g.area, x, v = 0, w = 1 / 0, O = -1, z = g.length; ++O < z; )
            (x = g[O].area) && (x < w && (w = x), x > v && (v = x));
          return y *= y, m *= m, y ? Math.max(m * v * l / y, y / (m * w * l)) : 1 / 0;
        }
        function _(g, m, y, x) {
          var v = -1, w = g.length, O = y.x, z = y.y, N = m ? e(g.area / m) : 0, A;
          if (m == y.dx) {
            for ((x || N > y.dy) && (N = y.dy); ++v < w; )
              A = g[v], A.x = O, A.y = z, A.dy = N, O += A.dx = Math.min(y.x + y.dx - O, N ? e(A.area / N) : 0);
            A.z = !0, A.dx += y.x + y.dx - O, y.y += N, y.dy -= N;
          } else {
            for ((x || N > y.dx) && (N = y.dx); ++v < w; )
              A = g[v], A.x = O, A.y = z, A.dx = N, z += A.dy = Math.min(y.y + y.dy - z, N ? e(A.area / N) : 0);
            A.z = !1, A.dy += y.y + y.dy - z, y.x += N, y.dx -= N;
          }
        }
        function b(g) {
          var m = s || t(g), y = m[0];
          return y.x = y.y = 0, y.value ? (y.dx = n[0], y.dy = n[1]) : y.dx = y.dy = 0, s && t.revalue(y), c([y], y.dx * y.dy / y.value), (s ? d : f)(y), o && (s = m), m;
        }
        return b.size = function(g) {
          return arguments.length ? (n = g, b) : n;
        }, b.padding = function(g) {
          if (!arguments.length) return r;
          function m(v) {
            var w = g.call(b, v, v.depth);
            return w == null ? $o(v) : Bs(v, typeof w == "number" ? [w, w, w, w] : w);
          }
          function y(v) {
            return Bs(v, g);
          }
          var x;
          return i = (r = g) == null ? $o : (x = typeof g) == "function" ? m : (x === "number" && (g = [g, g, g, g]), y), b;
        }, b.round = function(g) {
          return arguments.length ? (e = g ? Math.round : Number, b) : e != Number;
        }, b.sticky = function(g) {
          return arguments.length ? (o = g, s = null, b) : o;
        }, b.ratio = function(g) {
          return arguments.length ? (l = g, b) : l;
        }, b.mode = function(g) {
          return arguments.length ? (a = g + "", b) : a;
        }, $r(b, t);
      };
      function $o(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function Bs(t, e) {
        var n = t.x + e[3], r = t.y + e[0], i = t.dx - e[1] - e[3], o = t.dy - e[0] - e[2];
        return i < 0 && (n += i / 2, i = 0), o < 0 && (r += o / 2, o = 0), {
          x: n,
          y: r,
          dx: i,
          dy: o
        };
      }
      u.random = {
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
          var t = u.random.normal.apply(u, arguments);
          return function() {
            return Math.exp(t());
          };
        },
        bates: function(t) {
          var e = u.random.irwinHall(t);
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
      }, u.scale = {};
      function lr(t) {
        var e = t[0], n = t[t.length - 1];
        return e < n ? [e, n] : [n, e];
      }
      function wi(t) {
        return t.rangeExtent ? t.rangeExtent() : lr(t.range());
      }
      function Hc(t, e, n, r) {
        var i = n(t[0], t[1]), o = r(e[0], e[1]);
        return function(s) {
          return o(i(s));
        };
      }
      function bi(t, e) {
        var n = 0, r = t.length - 1, i = t[n], o = t[r], s;
        return o < i && (s = n, n = r, r = s, s = i, i = o, o = s), t[n] = e.floor(i), t[r] = e.ceil(o), t;
      }
      function Is(t) {
        return t ? {
          floor: function(e) {
            return Math.floor(e / t) * t;
          },
          ceil: function(e) {
            return Math.ceil(e / t) * t;
          }
        } : Uc;
      }
      var Uc = {
        floor: S,
        ceil: S
      };
      function Gc(t, e, n, r) {
        var i = [], o = [], s = 0, a = Math.min(t.length, e.length) - 1;
        for (t[a] < t[0] && (t = t.slice().reverse(), e = e.slice().reverse()); ++s <= a; )
          i.push(n(t[s - 1], t[s])), o.push(r(e[s - 1], e[s]));
        return function(l) {
          var c = u.bisect(t, l, 1, a) - 1;
          return o[c](i[c](l));
        };
      }
      u.scale.linear = function() {
        return js([0, 1], [0, 1], Hn, !1);
      };
      function js(t, e, n, r) {
        var i, o;
        function s() {
          var l = Math.min(t.length, e.length) > 2 ? Gc : Hc, c = r ? fc : cc;
          return i = l(t, e, c, n), o = l(e, t, c, Hn), a;
        }
        function a(l) {
          return i(l);
        }
        return a.invert = function(l) {
          return o(l);
        }, a.domain = function(l) {
          return arguments.length ? (t = l.map(Number), s()) : t;
        }, a.range = function(l) {
          return arguments.length ? (e = l, s()) : e;
        }, a.rangeRound = function(l) {
          return a.range(l).interpolate(Ms);
        }, a.clamp = function(l) {
          return arguments.length ? (r = l, s()) : r;
        }, a.interpolate = function(l) {
          return arguments.length ? (n = l, s()) : n;
        }, a.ticks = function(l) {
          return To(t, l);
        }, a.tickFormat = function(l, c) {
          return zo(t, l, c);
        }, a.nice = function(l) {
          return Hs(t, l), s();
        }, a.copy = function() {
          return js(t, e, n, r);
        }, s();
      }
      function No(t, e) {
        return u.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function Hs(t, e) {
        return bi(t, Is(ur(t, e)[2])), bi(t, Is(ur(t, e)[2])), t;
      }
      function ur(t, e) {
        e == null && (e = 10);
        var n = lr(t), r = n[1] - n[0], i = Math.pow(10, Math.floor(Math.log(r / e) / Math.LN10)), o = e / r * i;
        return o <= 0.15 ? i *= 10 : o <= 0.35 ? i *= 5 : o <= 0.75 && (i *= 2), n[0] = Math.ceil(n[0] / i) * i, n[1] = Math.floor(n[1] / i) * i + i * 0.5, n[2] = i, n;
      }
      function To(t, e) {
        return u.range.apply(u, ur(t, e));
      }
      function zo(t, e, n) {
        var r = ur(t, e);
        if (n) {
          var i = ya.exec(n);
          if (i.shift(), i[8] === "s") {
            var o = u.formatPrefix(Math.max(et(r[0]), et(r[1])));
            return i[7] || (i[7] = "." + xi(o.scale(r[2]))), i[8] = "f", n = u.format(i.join("")), function(s) {
              return n(o.scale(s)) + o.symbol;
            };
          }
          i[7] || (i[7] = "." + Yc(i[8], r)), n = i.join("");
        } else
          n = ",." + xi(r[2]) + "f";
        return u.format(n);
      }
      var Wc = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function xi(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Yc(t, e) {
        var n = xi(e[2]);
        return t in Wc ? Math.abs(n - xi(Math.max(et(e[0]), et(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
      }
      u.scale.log = function() {
        return Us(u.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function Us(t, e, n, r) {
        function i(a) {
          return (n ? Math.log(a < 0 ? 0 : a) : -Math.log(a > 0 ? 0 : -a)) / Math.log(e);
        }
        function o(a) {
          return n ? Math.pow(e, a) : -Math.pow(e, -a);
        }
        function s(a) {
          return t(i(a));
        }
        return s.invert = function(a) {
          return o(t.invert(a));
        }, s.domain = function(a) {
          return arguments.length ? (n = a[0] >= 0, t.domain((r = a.map(Number)).map(i)), s) : r;
        }, s.base = function(a) {
          return arguments.length ? (e = +a, t.domain(r.map(i)), s) : e;
        }, s.nice = function() {
          var a = bi(r.map(i), n ? Math : Vc);
          return t.domain(a), r = a.map(o), s;
        }, s.ticks = function() {
          var a = lr(r), l = [], c = a[0], f = a[1], d = Math.floor(i(c)), p = Math.ceil(i(f)), _ = e % 1 ? 2 : e;
          if (isFinite(p - d)) {
            if (n) {
              for (; d < p; d++) for (var b = 1; b < _; b++) l.push(o(d) * b);
              l.push(o(d));
            } else
              for (l.push(o(d)); d++ < p; ) for (var b = _ - 1; b > 0; b--) l.push(o(d) * b);
            for (d = 0; l[d] < c; d++)
              ;
            for (p = l.length; l[p - 1] > f; p--)
              ;
            l = l.slice(d, p);
          }
          return l;
        }, s.tickFormat = function(a, l) {
          if (!arguments.length) return Gs;
          arguments.length < 2 ? l = Gs : typeof l != "function" && (l = u.format(l));
          var c = Math.max(1, e * a / s.ticks().length);
          return function(f) {
            var d = f / o(Math.round(i(f)));
            return d * e < e - 0.5 && (d *= e), d <= c ? l(f) : "";
          };
        }, s.copy = function() {
          return Us(t.copy(), e, n, r);
        }, No(s, t);
      }
      var Gs = u.format(".0e"), Vc = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      u.scale.pow = function() {
        return Ws(u.scale.linear(), 1, [0, 1]);
      };
      function Ws(t, e, n) {
        var r = Mi(e), i = Mi(1 / e);
        function o(s) {
          return t(r(s));
        }
        return o.invert = function(s) {
          return i(t.invert(s));
        }, o.domain = function(s) {
          return arguments.length ? (t.domain((n = s.map(Number)).map(r)), o) : n;
        }, o.ticks = function(s) {
          return To(n, s);
        }, o.tickFormat = function(s, a) {
          return zo(n, s, a);
        }, o.nice = function(s) {
          return o.domain(Hs(n, s));
        }, o.exponent = function(s) {
          return arguments.length ? (r = Mi(e = s), i = Mi(1 / e), t.domain(n.map(r)), o) : e;
        }, o.copy = function() {
          return Ws(t.copy(), e, n);
        }, No(o, t);
      }
      function Mi(t) {
        return function(e) {
          return e < 0 ? -Math.pow(-e, t) : Math.pow(e, t);
        };
      }
      u.scale.sqrt = function() {
        return u.scale.pow().exponent(0.5);
      }, u.scale.ordinal = function() {
        return Ys([], {
          t: "range",
          a: [[]]
        });
      };
      function Ys(t, e) {
        var n, r, i;
        function o(a) {
          return r[((n.get(a) || (e.t === "range" ? n.set(a, t.push(a)) : NaN)) - 1) % r.length];
        }
        function s(a, l) {
          return u.range(t.length).map(function(c) {
            return a + l * c;
          });
        }
        return o.domain = function(a) {
          if (!arguments.length) return t;
          t = [], n = new Lt();
          for (var l = -1, c = a.length, f; ++l < c; ) n.has(f = a[l]) || n.set(f, t.push(f));
          return o[e.t].apply(o, e.a);
        }, o.range = function(a) {
          return arguments.length ? (r = a, i = 0, e = {
            t: "range",
            a: arguments
          }, o) : r;
        }, o.rangePoints = function(a, l) {
          arguments.length < 2 && (l = 0);
          var c = a[0], f = a[1], d = t.length < 2 ? (c = (c + f) / 2, 0) : (f - c) / (t.length - 1 + l);
          return r = s(c + d * l / 2, d), i = 0, e = {
            t: "rangePoints",
            a: arguments
          }, o;
        }, o.rangeRoundPoints = function(a, l) {
          arguments.length < 2 && (l = 0);
          var c = a[0], f = a[1], d = t.length < 2 ? (c = f = Math.round((c + f) / 2), 0) : (f - c) / (t.length - 1 + l) | 0;
          return r = s(c + Math.round(d * l / 2 + (f - c - (t.length - 1 + l) * d) / 2), d), i = 0, e = {
            t: "rangeRoundPoints",
            a: arguments
          }, o;
        }, o.rangeBands = function(a, l, c) {
          arguments.length < 2 && (l = 0), arguments.length < 3 && (c = l);
          var f = a[1] < a[0], d = a[f - 0], p = a[1 - f], _ = (p - d) / (t.length - l + 2 * c);
          return r = s(d + _ * c, _), f && r.reverse(), i = _ * (1 - l), e = {
            t: "rangeBands",
            a: arguments
          }, o;
        }, o.rangeRoundBands = function(a, l, c) {
          arguments.length < 2 && (l = 0), arguments.length < 3 && (c = l);
          var f = a[1] < a[0], d = a[f - 0], p = a[1 - f], _ = Math.floor((p - d) / (t.length - l + 2 * c));
          return r = s(d + Math.round((p - d - (t.length - l) * _) / 2), _), f && r.reverse(), i = Math.round(_ * (1 - l)), e = {
            t: "rangeRoundBands",
            a: arguments
          }, o;
        }, o.rangeBand = function() {
          return i;
        }, o.rangeExtent = function() {
          return lr(e.a[0]);
        }, o.copy = function() {
          return Ys(t, e);
        }, o.domain(t);
      }
      u.scale.category10 = function() {
        return u.scale.ordinal().range(Qc);
      }, u.scale.category20 = function() {
        return u.scale.ordinal().range(Xc);
      }, u.scale.category20b = function() {
        return u.scale.ordinal().range(Zc);
      }, u.scale.category20c = function() {
        return u.scale.ordinal().range(Jc);
      };
      var Qc = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(Br), Xc = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(Br), Zc = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(Br), Jc = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(Br);
      u.scale.quantile = function() {
        return Vs([], []);
      };
      function Vs(t, e) {
        var n;
        function r() {
          var o = 0, s = e.length;
          for (n = []; ++o < s; ) n[o - 1] = u.quantile(t, o / s);
          return i;
        }
        function i(o) {
          if (!isNaN(o = +o)) return e[u.bisect(n, o)];
        }
        return i.domain = function(o) {
          return arguments.length ? (t = o.map(_t).filter(ht).sort(J), r()) : t;
        }, i.range = function(o) {
          return arguments.length ? (e = o, r()) : e;
        }, i.quantiles = function() {
          return n;
        }, i.invertExtent = function(o) {
          return o = e.indexOf(o), o < 0 ? [NaN, NaN] : [o > 0 ? n[o - 1] : t[0], o < n.length ? n[o] : t[t.length - 1]];
        }, i.copy = function() {
          return Vs(t, e);
        }, r();
      }
      u.scale.quantize = function() {
        return Qs(0, 1, [0, 1]);
      };
      function Qs(t, e, n) {
        var r, i;
        function o(a) {
          return n[Math.max(0, Math.min(i, Math.floor(r * (a - t))))];
        }
        function s() {
          return r = n.length / (e - t), i = n.length - 1, o;
        }
        return o.domain = function(a) {
          return arguments.length ? (t = +a[0], e = +a[a.length - 1], s()) : [t, e];
        }, o.range = function(a) {
          return arguments.length ? (n = a, s()) : n;
        }, o.invertExtent = function(a) {
          return a = n.indexOf(a), a = a < 0 ? NaN : a / r + t, [a, a + 1 / r];
        }, o.copy = function() {
          return Qs(t, e, n);
        }, s();
      }
      u.scale.threshold = function() {
        return Xs([0.5], [0, 1]);
      };
      function Xs(t, e) {
        function n(r) {
          if (r <= r) return e[u.bisect(t, r)];
        }
        return n.domain = function(r) {
          return arguments.length ? (t = r, n) : t;
        }, n.range = function(r) {
          return arguments.length ? (e = r, n) : e;
        }, n.invertExtent = function(r) {
          return r = e.indexOf(r), [t[r - 1], t[r]];
        }, n.copy = function() {
          return Xs(t, e);
        }, n;
      }
      u.scale.identity = function() {
        return Zs([0, 1]);
      };
      function Zs(t) {
        function e(n) {
          return +n;
        }
        return e.invert = e, e.domain = e.range = function(n) {
          return arguments.length ? (t = n.map(e), e) : t;
        }, e.ticks = function(n) {
          return To(t, n);
        }, e.tickFormat = function(n, r) {
          return zo(t, n, r);
        }, e.copy = function() {
          return Zs(t);
        }, e;
      }
      u.svg = {};
      function Kc() {
        return 0;
      }
      u.svg.arc = function() {
        var t = tf, e = ef, n = Kc, r = ki, i = Js, o = Ks, s = nf;
        function a() {
          var c = Math.max(0, +t.apply(this, arguments)), f = Math.max(0, +e.apply(this, arguments)), d = i.apply(this, arguments) - ae, p = o.apply(this, arguments) - ae, _ = Math.abs(p - d), b = d > p ? 0 : 1;
          if (f < c && (g = f, f = c, c = g), _ >= Se) return l(f, b) + (c ? l(c, 1 - b) : "") + "Z";
          var g, m, y, x, v = 0, w = 0, O, z, N, A, V, rt, wt, lt, dt = [];
          if ((x = (+s.apply(this, arguments) || 0) / 2) && (y = r === ki ? Math.sqrt(c * c + f * f) : +r.apply(this, arguments), b || (w *= -1), f && (w = Je(y / f * Math.sin(x))), c && (v = Je(y / c * Math.sin(x)))), f) {
            O = f * Math.cos(d + w), z = f * Math.sin(d + w), N = f * Math.cos(p - w), A = f * Math.sin(p - w);
            var B = Math.abs(p - d - 2 * w) <= Ct ? 0 : 1;
            if (w && Si(O, z, N, A) === b ^ B) {
              var tt = (d + p) / 2;
              O = f * Math.cos(tt), z = f * Math.sin(tt), N = A = null;
            }
          } else
            O = z = 0;
          if (c) {
            V = c * Math.cos(p - v), rt = c * Math.sin(p - v), wt = c * Math.cos(d + v), lt = c * Math.sin(d + v);
            var at = Math.abs(d - p + 2 * v) <= Ct ? 0 : 1;
            if (v && Si(V, rt, wt, lt) === 1 - b ^ at) {
              var I = (d + p) / 2;
              V = c * Math.cos(I), rt = c * Math.sin(I), wt = lt = null;
            }
          } else
            V = rt = 0;
          if (_ > G && (g = Math.min(Math.abs(f - c) / 2, +n.apply(this, arguments))) > 1e-3) {
            m = c < f ^ b ? 0 : 1;
            var ot = g, zt = g;
            if (_ < Ct) {
              var Jt = wt == null ? [V, rt] : N == null ? [O, z] : mo([O, z], [wt, lt], [N, A], [V, rt]), te = O - Jt[0], ue = z - Jt[1], pe = N - Jt[0], Oe = A - Jt[1], De = 1 / Math.sin(Math.acos((te * pe + ue * Oe) / (Math.sqrt(te * te + ue * ue) * Math.sqrt(pe * pe + Oe * Oe))) / 2), Pe = Math.sqrt(Jt[0] * Jt[0] + Jt[1] * Jt[1]);
              zt = Math.min(g, (c - Pe) / (De - 1)), ot = Math.min(g, (f - Pe) / (De + 1));
            }
            if (N != null) {
              var Ie = Ci(wt == null ? [V, rt] : [wt, lt], [O, z], f, ot, b), ze = Ci([N, A], [V, rt], f, ot, b);
              g === ot ? dt.push("M", Ie[0], "A", ot, ",", ot, " 0 0,", m, " ", Ie[1], "A", f, ",", f, " 0 ", 1 - b ^ Si(Ie[1][0], Ie[1][1], ze[1][0], ze[1][1]), ",", b, " ", ze[1], "A", ot, ",", ot, " 0 0,", m, " ", ze[0]) : dt.push("M", Ie[0], "A", ot, ",", ot, " 0 1,", m, " ", ze[0]);
            } else
              dt.push("M", O, ",", z);
            if (wt != null) {
              var je = Ci([O, z], [wt, lt], c, -zt, b), Wn = Ci([V, rt], N == null ? [O, z] : [N, A], c, -zt, b);
              g === zt ? dt.push("L", Wn[0], "A", zt, ",", zt, " 0 0,", m, " ", Wn[1], "A", c, ",", c, " 0 ", b ^ Si(Wn[1][0], Wn[1][1], je[1][0], je[1][1]), ",", 1 - b, " ", je[1], "A", zt, ",", zt, " 0 0,", m, " ", je[0]) : dt.push("L", Wn[0], "A", zt, ",", zt, " 0 0,", m, " ", je[0]);
            } else
              dt.push("L", V, ",", rt);
          } else
            dt.push("M", O, ",", z), N != null && dt.push("A", f, ",", f, " 0 ", B, ",", b, " ", N, ",", A), dt.push("L", V, ",", rt), wt != null && dt.push("A", c, ",", c, " 0 ", at, ",", 1 - b, " ", wt, ",", lt);
          return dt.push("Z"), dt.join("");
        }
        function l(c, f) {
          return "M0," + c + "A" + c + "," + c + " 0 1," + f + " 0," + -c + "A" + c + "," + c + " 0 1," + f + " 0," + c;
        }
        return a.innerRadius = function(c) {
          return arguments.length ? (t = de(c), a) : t;
        }, a.outerRadius = function(c) {
          return arguments.length ? (e = de(c), a) : e;
        }, a.cornerRadius = function(c) {
          return arguments.length ? (n = de(c), a) : n;
        }, a.padRadius = function(c) {
          return arguments.length ? (r = c == ki ? ki : de(c), a) : r;
        }, a.startAngle = function(c) {
          return arguments.length ? (i = de(c), a) : i;
        }, a.endAngle = function(c) {
          return arguments.length ? (o = de(c), a) : o;
        }, a.padAngle = function(c) {
          return arguments.length ? (s = de(c), a) : s;
        }, a.centroid = function() {
          var c = (+t.apply(this, arguments) + +e.apply(this, arguments)) / 2, f = (+i.apply(this, arguments) + +o.apply(this, arguments)) / 2 - ae;
          return [Math.cos(f) * c, Math.sin(f) * c];
        }, a;
      };
      var ki = "auto";
      function tf(t) {
        return t.innerRadius;
      }
      function ef(t) {
        return t.outerRadius;
      }
      function Js(t) {
        return t.startAngle;
      }
      function Ks(t) {
        return t.endAngle;
      }
      function nf(t) {
        return t && t.padAngle;
      }
      function Si(t, e, n, r) {
        return (t - n) * e - (e - r) * t > 0 ? 0 : 1;
      }
      function Ci(t, e, n, r, i) {
        var o = t[0] - e[0], s = t[1] - e[1], a = (i ? r : -r) / Math.sqrt(o * o + s * s), l = a * s, c = -a * o, f = t[0] + l, d = t[1] + c, p = e[0] + l, _ = e[1] + c, b = (f + p) / 2, g = (d + _) / 2, m = p - f, y = _ - d, x = m * m + y * y, v = n - r, w = f * _ - p * d, O = (y < 0 ? -1 : 1) * Math.sqrt(Math.max(0, v * v * x - w * w)), z = (w * y - m * O) / x, N = (-w * m - y * O) / x, A = (w * y + m * O) / x, V = (-w * m + y * O) / x, rt = z - b, wt = N - g, lt = A - b, dt = V - g;
        return rt * rt + wt * wt > lt * lt + dt * dt && (z = A, N = V), [[z - l, N - c], [z * n / v, N * n / v]];
      }
      function tl(t) {
        var e = nr, n = Mr, r = wr, i = rn, o = i.key, s = 0.7;
        function a(l) {
          var c = [], f = [], d = -1, p = l.length, _, b = de(e), g = de(n);
          function m() {
            c.push("M", i(t(f), s));
          }
          for (; ++d < p; )
            r.call(this, _ = l[d], d) ? f.push([+b.call(this, _, d), +g.call(this, _, d)]) : f.length && (m(), f = []);
          return f.length && m(), c.length ? c.join("") : null;
        }
        return a.x = function(l) {
          return arguments.length ? (e = l, a) : e;
        }, a.y = function(l) {
          return arguments.length ? (n = l, a) : n;
        }, a.defined = function(l) {
          return arguments.length ? (r = l, a) : r;
        }, a.interpolate = function(l) {
          return arguments.length ? (typeof l == "function" ? o = i = l : o = (i = Ro.get(l) || rn).key, a) : o;
        }, a.tension = function(l) {
          return arguments.length ? (s = l, a) : s;
        }, a;
      }
      u.svg.line = function() {
        return tl(S);
      };
      var Ro = u.map({
        linear: rn,
        "linear-closed": el,
        step: rf,
        "step-before": Oo,
        "step-after": Po,
        basis: nl,
        "basis-open": lf,
        "basis-closed": uf,
        bundle: cf,
        cardinal: sf,
        "cardinal-open": of,
        "cardinal-closed": af,
        monotone: pf
      });
      Ro.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function rn(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function el(t) {
        return t.join("L") + "Z";
      }
      function rf(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r[0] + (r = t[e])[0]) / 2, "V", r[1]);
        return n > 1 && i.push("H", r[0]), i.join("");
      }
      function Oo(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("V", (r = t[e])[1], "H", r[0]);
        return i.join("");
      }
      function Po(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r = t[e])[0], "V", r[1]);
        return i.join("");
      }
      function of(t, e) {
        return t.length < 4 ? rn(t) : t[1] + Ai(t.slice(1, -1), Fo(t, e));
      }
      function af(t, e) {
        return t.length < 3 ? el(t) : t[0] + Ai((t.push(t[0]), t), Fo([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function sf(t, e) {
        return t.length < 3 ? rn(t) : t[0] + Ai(t, Fo(t, e));
      }
      function Ai(t, e) {
        if (e.length < 1 || t.length != e.length && t.length != e.length + 2)
          return rn(t);
        var n = t.length != e.length, r = "", i = t[0], o = t[1], s = e[0], a = s, l = 1;
        if (n && (r += "Q" + (o[0] - s[0] * 2 / 3) + "," + (o[1] - s[1] * 2 / 3) + "," + o[0] + "," + o[1], i = t[1], l = 2), e.length > 1) {
          a = e[1], o = t[l], l++, r += "C" + (i[0] + s[0]) + "," + (i[1] + s[1]) + "," + (o[0] - a[0]) + "," + (o[1] - a[1]) + "," + o[0] + "," + o[1];
          for (var c = 2; c < e.length; c++, l++)
            o = t[l], a = e[c], r += "S" + (o[0] - a[0]) + "," + (o[1] - a[1]) + "," + o[0] + "," + o[1];
        }
        if (n) {
          var f = t[l];
          r += "Q" + (o[0] + a[0] * 2 / 3) + "," + (o[1] + a[1] * 2 / 3) + "," + f[0] + "," + f[1];
        }
        return r;
      }
      function Fo(t, e) {
        for (var n = [], r = (1 - e) / 2, i, o = t[0], s = t[1], a = 1, l = t.length; ++a < l; )
          i = o, o = s, s = t[a], n.push([r * (s[0] - i[0]), r * (s[1] - i[1])]);
        return n;
      }
      function nl(t) {
        if (t.length < 3) return rn(t);
        var e = 1, n = t.length, r = t[0], i = r[0], o = r[1], s = [i, i, i, (r = t[1])[0]], a = [o, o, o, r[1]], l = [i, ",", o, "L", Ye($n, s), ",", Ye($n, a)];
        for (t.push(t[n - 1]); ++e <= n; )
          r = t[e], s.shift(), s.push(r[0]), a.shift(), a.push(r[1]), Lo(l, s, a);
        return t.pop(), l.push("L", r), l.join("");
      }
      function lf(t) {
        if (t.length < 4) return rn(t);
        for (var e = [], n = -1, r = t.length, i, o = [0], s = [0]; ++n < 3; )
          i = t[n], o.push(i[0]), s.push(i[1]);
        for (e.push(Ye($n, o) + "," + Ye($n, s)), --n; ++n < r; )
          i = t[n], o.shift(), o.push(i[0]), s.shift(), s.push(i[1]), Lo(e, o, s);
        return e.join("");
      }
      function uf(t) {
        for (var e, n = -1, r = t.length, i = r + 4, o, s = [], a = []; ++n < 4; )
          o = t[n % r], s.push(o[0]), a.push(o[1]);
        for (e = [Ye($n, s), ",", Ye($n, a)], --n; ++n < i; )
          o = t[n % r], s.shift(), s.push(o[0]), a.shift(), a.push(o[1]), Lo(e, s, a);
        return e.join("");
      }
      function cf(t, e) {
        var n = t.length - 1;
        if (n)
          for (var r = t[0][0], i = t[0][1], o = t[n][0] - r, s = t[n][1] - i, a = -1, l, c; ++a <= n; )
            l = t[a], c = a / n, l[0] = e * l[0] + (1 - e) * (r + c * o), l[1] = e * l[1] + (1 - e) * (i + c * s);
        return nl(t);
      }
      function Ye(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var rl = [0, 2 / 3, 1 / 3, 0], il = [0, 1 / 3, 2 / 3, 0], $n = [0, 1 / 6, 2 / 3, 1 / 6];
      function Lo(t, e, n) {
        t.push("C", Ye(rl, e), ",", Ye(rl, n), ",", Ye(il, e), ",", Ye(il, n), ",", Ye($n, e), ",", Ye($n, n));
      }
      function qo(t, e) {
        return (e[1] - t[1]) / (e[0] - t[0]);
      }
      function ff(t) {
        for (var e = 0, n = t.length - 1, r = [], i = t[0], o = t[1], s = r[0] = qo(i, o); ++e < n; )
          r[e] = (s + (s = qo(i = o, o = t[e + 1]))) / 2;
        return r[e] = s, r;
      }
      function df(t) {
        for (var e = [], n, r, i, o, s = ff(t), a = -1, l = t.length - 1; ++a < l; )
          n = qo(t[a], t[a + 1]), et(n) < G ? s[a] = s[a + 1] = 0 : (r = s[a] / n, i = s[a + 1] / n, o = r * r + i * i, o > 9 && (o = n * 3 / Math.sqrt(o), s[a] = o * r, s[a + 1] = o * i));
        for (a = -1; ++a <= l; )
          o = (t[Math.min(l, a + 1)][0] - t[Math.max(0, a - 1)][0]) / (6 * (1 + s[a] * s[a])), e.push([o || 0, s[a] * o || 0]);
        return e;
      }
      function pf(t) {
        return t.length < 3 ? rn(t) : t[0] + Ai(t, df(t));
      }
      u.svg.line.radial = function() {
        var t = tl(ol);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function ol(t) {
        for (var e, n = -1, r = t.length, i, o; ++n < r; )
          e = t[n], i = e[0], o = e[1] - ae, e[0] = i * Math.cos(o), e[1] = i * Math.sin(o);
        return t;
      }
      function al(t) {
        var e = nr, n = nr, r = 0, i = Mr, o = wr, s = rn, a = s.key, l = s, c = "L", f = 0.7;
        function d(p) {
          var _ = [], b = [], g = [], m = -1, y = p.length, x, v = de(e), w = de(r), O = e === n ? function() {
            return N;
          } : de(n), z = r === i ? function() {
            return A;
          } : de(i), N, A;
          function V() {
            _.push("M", s(t(g), f), c, l(t(b.reverse()), f), "Z");
          }
          for (; ++m < y; )
            o.call(this, x = p[m], m) ? (b.push([N = +v.call(this, x, m), A = +w.call(this, x, m)]), g.push([+O.call(this, x, m), +z.call(this, x, m)])) : b.length && (V(), b = [], g = []);
          return b.length && V(), _.length ? _.join("") : null;
        }
        return d.x = function(p) {
          return arguments.length ? (e = n = p, d) : n;
        }, d.x0 = function(p) {
          return arguments.length ? (e = p, d) : e;
        }, d.x1 = function(p) {
          return arguments.length ? (n = p, d) : n;
        }, d.y = function(p) {
          return arguments.length ? (r = i = p, d) : i;
        }, d.y0 = function(p) {
          return arguments.length ? (r = p, d) : r;
        }, d.y1 = function(p) {
          return arguments.length ? (i = p, d) : i;
        }, d.defined = function(p) {
          return arguments.length ? (o = p, d) : o;
        }, d.interpolate = function(p) {
          return arguments.length ? (typeof p == "function" ? a = s = p : a = (s = Ro.get(p) || rn).key, l = s.reverse || s, c = s.closed ? "M" : "L", d) : a;
        }, d.tension = function(p) {
          return arguments.length ? (f = p, d) : f;
        }, d;
      }
      Oo.reverse = Po, Po.reverse = Oo, u.svg.area = function() {
        return al(S);
      }, u.svg.area.radial = function() {
        var t = al(ol);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, u.svg.chord = function() {
        var t = co, e = fo, n = hf, r = Js, i = Ks;
        function o(f, d) {
          var p = s(this, t, f, d), _ = s(this, e, f, d);
          return "M" + p.p0 + l(p.r, p.p1, p.a1 - p.a0) + (a(p, _) ? c(p.r, p.p1, p.r, p.p0) : c(p.r, p.p1, _.r, _.p0) + l(_.r, _.p1, _.a1 - _.a0) + c(_.r, _.p1, p.r, p.p0)) + "Z";
        }
        function s(f, d, p, _) {
          var b = d.call(f, p, _), g = n.call(f, b, _), m = r.call(f, b, _) - ae, y = i.call(f, b, _) - ae;
          return {
            r: g,
            a0: m,
            a1: y,
            p0: [g * Math.cos(m), g * Math.sin(m)],
            p1: [g * Math.cos(y), g * Math.sin(y)]
          };
        }
        function a(f, d) {
          return f.a0 == d.a0 && f.a1 == d.a1;
        }
        function l(f, d, p) {
          return "A" + f + "," + f + " 0 " + +(p > Ct) + ",1 " + d;
        }
        function c(f, d, p, _) {
          return "Q 0,0 " + _;
        }
        return o.radius = function(f) {
          return arguments.length ? (n = de(f), o) : n;
        }, o.source = function(f) {
          return arguments.length ? (t = de(f), o) : t;
        }, o.target = function(f) {
          return arguments.length ? (e = de(f), o) : e;
        }, o.startAngle = function(f) {
          return arguments.length ? (r = de(f), o) : r;
        }, o.endAngle = function(f) {
          return arguments.length ? (i = de(f), o) : i;
        }, o;
      };
      function hf(t) {
        return t.radius;
      }
      u.svg.diagonal = function() {
        var t = co, e = fo, n = sl;
        function r(i, o) {
          var s = t.call(this, i, o), a = e.call(this, i, o), l = (s.y + a.y) / 2, c = [s, {
            x: s.x,
            y: l
          }, {
            x: a.x,
            y: l
          }, a];
          return c = c.map(n), "M" + c[0] + "C" + c[1] + " " + c[2] + " " + c[3];
        }
        return r.source = function(i) {
          return arguments.length ? (t = de(i), r) : t;
        }, r.target = function(i) {
          return arguments.length ? (e = de(i), r) : e;
        }, r.projection = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r;
      };
      function sl(t) {
        return [t.x, t.y];
      }
      u.svg.diagonal.radial = function() {
        var t = u.svg.diagonal(), e = sl, n = t.projection;
        return t.projection = function(r) {
          return arguments.length ? n(gf(e = r)) : e;
        }, t;
      };
      function gf(t) {
        return function() {
          var e = t.apply(this, arguments), n = e[0], r = e[1] - ae;
          return [n * Math.cos(r), n * Math.sin(r)];
        };
      }
      u.svg.symbol = function() {
        var t = _f, e = mf;
        function n(r, i) {
          return (ul.get(t.call(this, r, i)) || ll)(e.call(this, r, i));
        }
        return n.type = function(r) {
          return arguments.length ? (t = de(r), n) : t;
        }, n.size = function(r) {
          return arguments.length ? (e = de(r), n) : e;
        }, n;
      };
      function mf() {
        return 64;
      }
      function _f() {
        return "circle";
      }
      function ll(t) {
        var e = Math.sqrt(t / Ct);
        return "M0," + e + "A" + e + "," + e + " 0 1,1 0," + -e + "A" + e + "," + e + " 0 1,1 0," + e + "Z";
      }
      var ul = u.map({
        circle: ll,
        cross: function(t) {
          var e = Math.sqrt(t / 5) / 2;
          return "M" + -3 * e + "," + -e + "H" + -e + "V" + -3 * e + "H" + e + "V" + -e + "H" + 3 * e + "V" + e + "H" + e + "V" + 3 * e + "H" + -e + "V" + e + "H" + -3 * e + "Z";
        },
        diamond: function(t) {
          var e = Math.sqrt(t / (2 * cl)), n = e * cl;
          return "M0," + -e + "L" + n + ",0 0," + e + " " + -n + ",0Z";
        },
        square: function(t) {
          var e = Math.sqrt(t) / 2;
          return "M" + -e + "," + -e + "L" + e + "," + -e + " " + e + "," + e + " " + -e + "," + e + "Z";
        },
        "triangle-down": function(t) {
          var e = Math.sqrt(t / Ei), n = e * Ei / 2;
          return "M0," + n + "L" + e + "," + -n + " " + -e + "," + -n + "Z";
        },
        "triangle-up": function(t) {
          var e = Math.sqrt(t / Ei), n = e * Ei / 2;
          return "M0," + -n + "L" + e + "," + n + " " + -e + "," + n + "Z";
        }
      });
      u.svg.symbolTypes = ul.keys();
      var Ei = Math.sqrt(3), cl = Math.tan(30 * Et);
      $.transition = function(t) {
        for (var e = Un || ++dl, n = Bo(t), r = [], i, o, s = Ni || {
          time: Date.now(),
          ease: Yu,
          delay: 0,
          duration: 250
        }, a = -1, l = this.length; ++a < l; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, d = c.length; ++f < d; )
            (o = c[f]) && Ti(o, f, n, e, s), i.push(o);
        }
        return Tr(r, n, e);
      }, $.interrupt = function(t) {
        return this.each(t == null ? $i : fl(Bo(t)));
      };
      var $i = fl(Bo());
      function fl(t) {
        return function() {
          var e, n, r;
          (e = this[t]) && (r = e[n = e.active]) && (r.timer.c = null, r.timer.t = NaN, --e.count ? delete e[n] : delete this[t], e.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
        };
      }
      function Tr(t, e, n) {
        return re(t, xe), t.namespace = e, t.id = n, t;
      }
      var xe = [], dl = 0, Un, Ni;
      xe.call = $.call, xe.empty = $.empty, xe.node = $.node, xe.size = $.size, u.transition = function(t, e) {
        return t && t.transition ? Un ? t.transition(e) : t : u.selection().transition(t);
      }, u.transition.prototype = xe, xe.select = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, s;
        t = P(t);
        for (var a = -1, l = this.length; ++a < l; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, d = c.length; ++f < d; )
            (s = c[f]) && (o = t.call(s, s.__data__, f, a)) ? ("__data__" in s && (o.__data__ = s.__data__), Ti(o, f, n, e, s[n][e]), i.push(o)) : i.push(null);
        }
        return Tr(r, n, e);
      }, xe.selectAll = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, s, a, l;
        t = it(t);
        for (var c = -1, f = this.length; ++c < f; )
          for (var d = this[c], p = -1, _ = d.length; ++p < _; )
            if (s = d[p]) {
              l = s[n][e], o = t.call(s, s.__data__, p, c), r.push(i = []);
              for (var b = -1, g = o.length; ++b < g; )
                (a = o[b]) && Ti(a, b, n, e, l), i.push(a);
            }
        return Tr(r, n, e);
      }, xe.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = gr(t));
        for (var o = 0, s = this.length; o < s; o++) {
          e.push(n = []);
          for (var r = this[o], a = 0, l = r.length; a < l; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return Tr(e, this.namespace, this.id);
      }, xe.tween = function(t, e) {
        var n = this.id, r = this.namespace;
        return arguments.length < 2 ? this.node()[r][n].tween.get(t) : Ge(this, e == null ? function(i) {
          i[r][n].tween.remove(t);
        } : function(i) {
          i[r][n].tween.set(t, e);
        });
      };
      function Do(t, e, n, r) {
        var i = t.id, o = t.namespace;
        return Ge(t, typeof n == "function" ? function(s, a, l) {
          s[o][i].tween.set(e, r(n.call(s, s.__data__, a, l)));
        } : (n = r(n), function(s) {
          s[o][i].tween.set(e, n);
        }));
      }
      xe.attr = function(t, e) {
        if (arguments.length < 2) {
          for (e in t) this.attr(e, t[e]);
          return this;
        }
        var n = t == "transform" ? As : Hn, r = u.ns.qualify(t);
        function i() {
          this.removeAttribute(r);
        }
        function o() {
          this.removeAttributeNS(r.space, r.local);
        }
        function s(l) {
          return l == null ? i : (l += "", function() {
            var c = this.getAttribute(r), f;
            return c !== l && (f = n(c, l), function(d) {
              this.setAttribute(r, f(d));
            });
          });
        }
        function a(l) {
          return l == null ? o : (l += "", function() {
            var c = this.getAttributeNS(r.space, r.local), f;
            return c !== l && (f = n(c, l), function(d) {
              this.setAttributeNS(r.space, r.local, f(d));
            });
          });
        }
        return Do(this, "attr." + t, e, r.local ? a : s);
      }, xe.attrTween = function(t, e) {
        var n = u.ns.qualify(t);
        function r(o, s) {
          var a = e.call(this, o, s, this.getAttribute(n));
          return a && function(l) {
            this.setAttribute(n, a(l));
          };
        }
        function i(o, s) {
          var a = e.call(this, o, s, this.getAttributeNS(n.space, n.local));
          return a && function(l) {
            this.setAttributeNS(n.space, n.local, a(l));
          };
        }
        return this.tween("attr." + t, n.local ? i : r);
      }, xe.style = function(t, e, n) {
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
        function o(s) {
          return s == null ? i : (s += "", function() {
            var a = E(this).getComputedStyle(this, null).getPropertyValue(t), l;
            return a !== s && (l = Hn(a, s), function(c) {
              this.style.setProperty(t, l(c), n);
            });
          });
        }
        return Do(this, "style." + t, e, o);
      }, xe.styleTween = function(t, e, n) {
        arguments.length < 3 && (n = "");
        function r(i, o) {
          var s = e.call(this, i, o, E(this).getComputedStyle(this, null).getPropertyValue(t));
          return s && function(a) {
            this.style.setProperty(t, s(a), n);
          };
        }
        return this.tween("style." + t, r);
      }, xe.text = function(t) {
        return Do(this, "text", t, yf);
      };
      function yf(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      xe.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var e;
          this[t].count < 2 && (e = this.parentNode) && e.removeChild(this);
        });
      }, xe.ease = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].ease : (typeof t != "function" && (t = u.ease.apply(u, arguments)), Ge(this, function(r) {
          r[n][e].ease = t;
        }));
      }, xe.delay = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].delay : Ge(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].delay = +t.call(r, r.__data__, i, o);
        } : (t = +t, function(r) {
          r[n][e].delay = t;
        }));
      }, xe.duration = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].duration : Ge(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].duration = Math.max(1, t.call(r, r.__data__, i, o));
        } : (t = Math.max(1, t), function(r) {
          r[n][e].duration = t;
        }));
      }, xe.each = function(t, e) {
        var n = this.id, r = this.namespace;
        if (arguments.length < 2) {
          var i = Ni, o = Un;
          try {
            Un = n, Ge(this, function(s, a, l) {
              Ni = s[r][n], t.call(s, s.__data__, a, l);
            });
          } finally {
            Ni = i, Un = o;
          }
        } else
          Ge(this, function(s) {
            var a = s[r][n];
            (a.event || (a.event = u.dispatch("start", "end", "interrupt"))).on(t, e);
          });
        return this;
      }, xe.transition = function() {
        for (var t = this.id, e = ++dl, n = this.namespace, r = [], i, o, s, a, l = 0, c = this.length; l < c; l++) {
          r.push(i = []);
          for (var o = this[l], f = 0, d = o.length; f < d; f++)
            (s = o[f]) && (a = s[n][t], Ti(s, f, n, e, {
              time: a.time,
              ease: a.ease,
              delay: a.delay + a.duration,
              duration: a.duration
            })), i.push(s);
        }
        return Tr(r, n, e);
      };
      function Bo(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function Ti(t, e, n, r, i) {
        var o = t[n] || (t[n] = {
          active: 0,
          count: 0
        }), s = o[r], a, l, c, f, d;
        function p(g) {
          var m = s.delay;
          if (l.t = m + a, m <= g) return _(g - m);
          l.c = _;
        }
        function _(g) {
          var m = o.active, y = o[m];
          y && (y.timer.c = null, y.timer.t = NaN, --o.count, delete o[m], y.event && y.event.interrupt.call(t, t.__data__, y.index));
          for (var x in o)
            if (+x < r) {
              var v = o[x];
              v.timer.c = null, v.timer.t = NaN, --o.count, delete o[x];
            }
          l.c = b, Vr(function() {
            return l.c && b(g || 1) && (l.c = null, l.t = NaN), 1;
          }, 0, a), o.active = r, s.event && s.event.start.call(t, t.__data__, e), d = [], s.tween.forEach(function(w, O) {
            (O = O.call(t, t.__data__, e)) && d.push(O);
          }), f = s.ease, c = s.duration;
        }
        function b(g) {
          for (var m = g / c, y = f(m), x = d.length; x > 0; )
            d[--x].call(t, y);
          if (m >= 1)
            return s.event && s.event.end.call(t, t.__data__, e), --o.count ? delete o[r] : delete t[n], 1;
        }
        s || (a = i.time, l = Vr(p, 0, a), s = o[r] = {
          tween: new Lt(),
          time: a,
          timer: l,
          delay: i.delay,
          duration: i.duration,
          ease: i.ease,
          index: e
        }, i = null, ++o.count);
      }
      u.svg.axis = function() {
        var t = u.scale.linear(), e = pl, n = 6, r = 6, i = 3, o = [10], s = null, a;
        function l(c) {
          c.each(function() {
            var f = u.select(this), d = this.__chart__ || t, p = this.__chart__ = t.copy(), _ = s ?? (p.ticks ? p.ticks.apply(p, o) : p.domain()), b = a ?? (p.tickFormat ? p.tickFormat.apply(p, o) : S), g = f.selectAll(".tick").data(_, p), m = g.enter().insert("g", ".domain").attr("class", "tick").style("opacity", G), y = u.transition(g.exit()).style("opacity", G).remove(), x = u.transition(g.order()).style("opacity", 1), v = Math.max(n, 0) + i, w, O = wi(p), z = f.selectAll(".domain").data([0]), N = (z.enter().append("path").attr("class", "domain"), u.transition(z));
            m.append("line"), m.append("text");
            var A = m.select("line"), V = x.select("line"), rt = g.select("text").text(b), wt = m.select("text"), lt = x.select("text"), dt = e === "top" || e === "left" ? -1 : 1, B, tt, at, I;
            if (e === "bottom" || e === "top" ? (w = wf, B = "x", at = "y", tt = "x2", I = "y2", rt.attr("dy", dt < 0 ? "0em" : ".71em").style("text-anchor", "middle"), N.attr("d", "M" + O[0] + "," + dt * r + "V0H" + O[1] + "V" + dt * r)) : (w = bf, B = "y", at = "x", tt = "y2", I = "x2", rt.attr("dy", ".32em").style("text-anchor", dt < 0 ? "end" : "start"), N.attr("d", "M" + dt * r + "," + O[0] + "H0V" + O[1] + "H" + dt * r)), A.attr(I, dt * n), wt.attr(at, dt * v), V.attr(tt, 0).attr(I, dt * n), lt.attr(B, 0).attr(at, dt * v), p.rangeBand) {
              var ot = p, zt = ot.rangeBand() / 2;
              d = p = function(Jt) {
                return ot(Jt) + zt;
              };
            } else d.rangeBand ? d = p : y.call(w, p, d);
            m.call(w, d, p), x.call(w, p, p);
          });
        }
        return l.scale = function(c) {
          return arguments.length ? (t = c, l) : t;
        }, l.orient = function(c) {
          return arguments.length ? (e = c in vf ? c + "" : pl, l) : e;
        }, l.ticks = function() {
          return arguments.length ? (o = C(arguments), l) : o;
        }, l.tickValues = function(c) {
          return arguments.length ? (s = c, l) : s;
        }, l.tickFormat = function(c) {
          return arguments.length ? (a = c, l) : a;
        }, l.tickSize = function(c) {
          var f = arguments.length;
          return f ? (n = +c, r = +arguments[f - 1], l) : n;
        }, l.innerTickSize = function(c) {
          return arguments.length ? (n = +c, l) : n;
        }, l.outerTickSize = function(c) {
          return arguments.length ? (r = +c, l) : r;
        }, l.tickPadding = function(c) {
          return arguments.length ? (i = +c, l) : i;
        }, l.tickSubdivide = function() {
          return arguments.length && l;
        }, l;
      };
      var pl = "bottom", vf = {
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
      u.svg.brush = function() {
        var t = At(f, "brushstart", "brush", "brushend"), e = null, n = null, r = [0, 0], i = [0, 0], o, s, a = !0, l = !0, c = Io[0];
        function f(g) {
          g.each(function() {
            var m = u.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", b).on("touchstart.brush", b), y = m.selectAll(".background").data([0]);
            y.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), m.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var x = m.selectAll(".resize").data(c, S);
            x.exit().remove(), x.enter().append("g").attr("class", function(z) {
              return "resize " + z;
            }).style("cursor", function(z) {
              return xf[z];
            }).append("rect").attr("x", function(z) {
              return /[ew]$/.test(z) ? -3 : null;
            }).attr("y", function(z) {
              return /^[ns]/.test(z) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), x.style("display", f.empty() ? "none" : null);
            var v = u.transition(m), w = u.transition(y), O;
            e && (O = wi(e), w.attr("x", O[0]).attr("width", O[1] - O[0]), p(v)), n && (O = wi(n), w.attr("y", O[0]).attr("height", O[1] - O[0]), _(v)), d(v);
          });
        }
        f.event = function(g) {
          g.each(function() {
            var m = t.of(this, arguments), y = {
              x: r,
              y: i,
              i: o,
              j: s
            }, x = this.__chart__ || y;
            this.__chart__ = y, Un ? u.select(this).transition().each("start.brush", function() {
              o = x.i, s = x.j, r = x.x, i = x.y, m({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var v = vi(r, y.x), w = vi(i, y.y);
              return o = s = null, function(O) {
                r = y.x = v(O), i = y.y = w(O), m({
                  type: "brush",
                  mode: "resize"
                });
              };
            }).each("end.brush", function() {
              o = y.i, s = y.j, m({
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
        function d(g) {
          g.selectAll(".resize").attr("transform", function(m) {
            return "translate(" + r[+/e$/.test(m)] + "," + i[+/^s/.test(m)] + ")";
          });
        }
        function p(g) {
          g.select(".extent").attr("x", r[0]), g.selectAll(".extent,.n>rect,.s>rect").attr("width", r[1] - r[0]);
        }
        function _(g) {
          g.select(".extent").attr("y", i[0]), g.selectAll(".extent,.e>rect,.w>rect").attr("height", i[1] - i[0]);
        }
        function b() {
          var g = this, m = u.select(u.event.target), y = t.of(g, arguments), x = u.select(g), v = m.datum(), w = !/^(n|s)$/.test(v) && e, O = !/^(e|w)$/.test(v) && n, z = m.classed("extent"), N = nt(g), A, V = u.mouse(g), rt, wt = u.select(E(g)).on("keydown.brush", B).on("keyup.brush", tt);
          if (u.event.changedTouches ? wt.on("touchmove.brush", at).on("touchend.brush", ot) : wt.on("mousemove.brush", at).on("mouseup.brush", ot), x.interrupt().selectAll("*").interrupt(), z)
            V[0] = r[0] - V[0], V[1] = i[0] - V[1];
          else if (v) {
            var lt = +/w$/.test(v), dt = +/^n/.test(v);
            rt = [r[1 - lt] - V[0], i[1 - dt] - V[1]], V[0] = r[lt], V[1] = i[dt];
          } else u.event.altKey && (A = V.slice());
          x.style("pointer-events", "none").selectAll(".resize").style("display", null), u.select("body").style("cursor", m.style("cursor")), y({
            type: "brushstart"
          }), at();
          function B() {
            u.event.keyCode == 32 && (z || (A = null, V[0] -= r[1], V[1] -= i[1], z = 2), Yt());
          }
          function tt() {
            u.event.keyCode == 32 && z == 2 && (V[0] += r[1], V[1] += i[1], z = 0, Yt());
          }
          function at() {
            var zt = u.mouse(g), Jt = !1;
            rt && (zt[0] += rt[0], zt[1] += rt[1]), z || (u.event.altKey ? (A || (A = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), V[0] = r[+(zt[0] < A[0])], V[1] = i[+(zt[1] < A[1])]) : A = null), w && I(zt, e, 0) && (p(x), Jt = !0), O && I(zt, n, 1) && (_(x), Jt = !0), Jt && (d(x), y({
              type: "brush",
              mode: z ? "move" : "resize"
            }));
          }
          function I(zt, Jt, te) {
            var ue = wi(Jt), pe = ue[0], Oe = ue[1], De = V[te], Pe = te ? i : r, Ie = Pe[1] - Pe[0], ze, je;
            if (z && (pe -= De, Oe -= Ie + De), ze = (te ? l : a) ? Math.max(pe, Math.min(Oe, zt[te])) : zt[te], z ? je = (ze += De) + Ie : (A && (De = Math.max(pe, Math.min(Oe, 2 * A[te] - ze))), De < ze ? (je = ze, ze = De) : je = De), Pe[0] != ze || Pe[1] != je)
              return te ? s = null : o = null, Pe[0] = ze, Pe[1] = je, !0;
          }
          function ot() {
            at(), x.style("pointer-events", "all").selectAll(".resize").style("display", f.empty() ? "none" : null), u.select("body").style("cursor", null), wt.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), N(), y({
              type: "brushend"
            });
          }
        }
        return f.x = function(g) {
          return arguments.length ? (e = g, c = Io[!e << 1 | !n], f) : e;
        }, f.y = function(g) {
          return arguments.length ? (n = g, c = Io[!e << 1 | !n], f) : n;
        }, f.clamp = function(g) {
          return arguments.length ? (e && n ? (a = !!g[0], l = !!g[1]) : e ? a = !!g : n && (l = !!g), f) : e && n ? [a, l] : e ? a : n ? l : null;
        }, f.extent = function(g) {
          var m, y, x, v, w;
          return arguments.length ? (e && (m = g[0], y = g[1], n && (m = m[0], y = y[0]), o = [m, y], e.invert && (m = e(m), y = e(y)), y < m && (w = m, m = y, y = w), (m != r[0] || y != r[1]) && (r = [m, y])), n && (x = g[0], v = g[1], e && (x = x[1], v = v[1]), s = [x, v], n.invert && (x = n(x), v = n(v)), v < x && (w = x, x = v, v = w), (x != i[0] || v != i[1]) && (i = [x, v])), f) : (e && (o ? (m = o[0], y = o[1]) : (m = r[0], y = r[1], e.invert && (m = e.invert(m), y = e.invert(y)), y < m && (w = m, m = y, y = w))), n && (s ? (x = s[0], v = s[1]) : (x = i[0], v = i[1], n.invert && (x = n.invert(x), v = n.invert(v)), v < x && (w = x, x = v, v = w))), e && n ? [[m, x], [y, v]] : e ? [m, y] : n && [x, v]);
        }, f.clear = function() {
          return f.empty() || (r = [0, 0], i = [0, 0], o = s = null), f;
        }, f.empty = function() {
          return !!e && r[0] == r[1] || !!n && i[0] == i[1];
        }, u.rebind(f, t, "on");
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
      }, Io = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], jo = Rt.format = Ma.timeFormat, hl = jo.utc, gl = hl("%Y-%m-%dT%H:%M:%S.%LZ");
      jo.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? Ho : gl;
      function Ho(t) {
        return t.toISOString();
      }
      Ho.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, Ho.toString = gl.toString, Rt.second = Fn(function(t) {
        return new Te(Math.floor(t / 1e3) * 1e3);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), Rt.seconds = Rt.second.range, Rt.seconds.utc = Rt.second.utc.range, Rt.minute = Fn(function(t) {
        return new Te(Math.floor(t / 6e4) * 6e4);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), Rt.minutes = Rt.minute.range, Rt.minutes.utc = Rt.minute.utc.range, Rt.hour = Fn(function(t) {
        var e = t.getTimezoneOffset() / 60;
        return new Te((Math.floor(t / 36e5 - e) + e) * 36e5);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 36e5);
      }, function(t) {
        return t.getHours();
      }), Rt.hours = Rt.hour.range, Rt.hours.utc = Rt.hour.utc.range, Rt.month = Fn(function(t) {
        return t = Rt.day(t), t.setDate(1), t;
      }, function(t, e) {
        t.setMonth(t.getMonth() + e);
      }, function(t) {
        return t.getMonth();
      }), Rt.months = Rt.month.range, Rt.months.utc = Rt.month.utc.range;
      function Uo(t, e, n) {
        function r(o) {
          return t(o);
        }
        r.invert = function(o) {
          return Gn(t.invert(o));
        }, r.domain = function(o) {
          return arguments.length ? (t.domain(o), r) : t.domain().map(Gn);
        };
        function i(o, s) {
          var a = o[1] - o[0], l = a / s, c = u.bisect(zi, l);
          return c == zi.length ? [e.year, ur(o.map(function(f) {
            return f / 31536e6;
          }), s)[2]] : c ? e[l / zi[c - 1] < zi[c] / l ? c - 1 : c] : [kf, ur(o, s)[2]];
        }
        return r.nice = function(o, s) {
          var a = r.domain(), l = lr(a), c = o == null ? i(l, 10) : typeof o == "number" && i(l, o);
          c && (o = c[0], s = c[1]);
          function f(d) {
            return !isNaN(d) && !o.range(d, Gn(+d + 1), s).length;
          }
          return r.domain(bi(a, s > 1 ? {
            floor: function(d) {
              for (; f(d = o.floor(d)); ) d = Gn(d - 1);
              return d;
            },
            ceil: function(d) {
              for (; f(d = o.ceil(d)); ) d = Gn(+d + 1);
              return d;
            }
          } : o));
        }, r.ticks = function(o, s) {
          var a = lr(r.domain()), l = o == null ? i(a, 10) : typeof o == "number" ? i(a, o) : !o.range && [{
            range: o
          }, s];
          return l && (o = l[0], s = l[1]), o.range(a[0], Gn(+a[1] + 1), s < 1 ? 1 : s);
        }, r.tickFormat = function() {
          return n;
        }, r.copy = function() {
          return Uo(t.copy(), e, n);
        }, No(r, t);
      }
      function Gn(t) {
        return new Date(t);
      }
      var zi = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], Go = [[Rt.second, 1], [Rt.second, 5], [Rt.second, 15], [Rt.second, 30], [Rt.minute, 1], [Rt.minute, 5], [Rt.minute, 15], [Rt.minute, 30], [Rt.hour, 1], [Rt.hour, 3], [Rt.hour, 6], [Rt.hour, 12], [Rt.day, 1], [Rt.day, 2], [Rt.week, 1], [Rt.month, 1], [Rt.month, 3], [Rt.year, 1]], Mf = jo.multi([[".%L", function(t) {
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
      }], ["%Y", wr]]), kf = {
        range: function(t, e, n) {
          return u.range(Math.ceil(t / n) * n, +e, n).map(Gn);
        },
        floor: S,
        ceil: S
      };
      Go.year = Rt.year, Rt.scale = function() {
        return Uo(u.scale.linear(), Go, Mf);
      };
      var ml = Go.map(function(t) {
        return [t[0].utc, t[1]];
      }), Sf = hl.multi([[".%L", function(t) {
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
      }], ["%Y", wr]]);
      ml.year = Rt.year.utc, Rt.scale.utc = function() {
        return Uo(u.scale.linear(), ml, Sf);
      }, u.text = Zi(function(t) {
        return t.responseText;
      }), u.json = function(t, e) {
        return Hr(t, "application/json", Cf, e);
      };
      function Cf(t) {
        return JSON.parse(t.responseText);
      }
      u.html = function(t, e) {
        return Hr(t, "text/html", Af, e);
      };
      function Af(t) {
        var e = X.createRange();
        return e.selectNode(X.body), e.createContextualFragment(t.responseText);
      }
      u.xml = Zi(function(t) {
        return t.responseXML;
      }), h.exports ? h.exports = u : this.d3 = u;
    }).call(globalThis);
  })(Wo)), Wo.exports;
}
var Df = qf();
const Ne = /* @__PURE__ */ Lf(Df);
let ea = { timebuckets: [], formatNumber: (h) => h };
function Vo({ timebuckets: h = [], formatNumber: u = null } = {}) {
  ea = {
    timebuckets: h,
    formatNumber: typeof u == "function" ? u : (M) => M
  };
}
function kl() {
  return typeof window < "u" ? window.jQuery : null;
}
const bn = {
  header(h, u) {
    const M = kl();
    if (!M) return;
    const C = M("#grid_graph");
    C.html("");
    const X = u.range(), Q = u.rangeBand(), E = Ne.select(C.get(0)).append("svg");
    E.attr("height", "15px"), E.attr("width", Math.max(C.width(), 0));
    const F = ea.timebuckets;
    let R = 0;
    for (const L in F) {
      const D = h + X[L] + Q / 2;
      if (R <= D) {
        const pt = E.append("text").attr("class", F[L].history ? "svgheaderhistory" : "svgheadertext").attr("x", D).attr("y", "12").attr("data-bucket", L).text(F[L].name).on("mouseenter", function() {
          const J = parseInt(M(this).attr("data-bucket")), _t = "&nbsp;" + F[J].startdate + " - " + F[J].enddate + "&nbsp;";
          bn.showTooltip(_t.replaceAll(" 00:00:00", ""));
        }).on("mouseleave", bn.hideTooltip).on("mousemove", bn.moveTooltip);
        R = D + pt.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(h) {
    let u = Ne.select("#tooltip");
    u.empty() && (u = Ne.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), u.html("" + h).style("display", "block"), bn.moveTooltip();
  },
  hideTooltip() {
    Ne.select("#tooltip").style("display", "none"), Ne.event && Ne.event.stopPropagation();
  },
  moveTooltip() {
    const h = kl();
    if (!h) return;
    let u = Ne.event.pageX + 5, M = Ne.event.pageY - 28;
    const C = h(window).width() - h("#tooltip").width() - 20, X = h(window).height() - h("#tooltip").height() - 20;
    u > C && (u = C, M = Ne.event.pageY + 5), M > X && (M = Ne.event.pageY - h("#tooltip").height() - 25), Ne.select("#tooltip").style({ left: u + "px", top: M + "px" }), Ne.event && Ne.event.stopPropagation();
  },
  miniAxis(h) {
    const u = this.scale().range(), M = this.scale().domain();
    h.append("path").attr("class", "domain").attr("d", "M-10 0 H0 V" + (u[0] - 2) + " H-10"), h.append("text").attr("x", -2).attr("y", 13).attr("text-anchor", "end").text(Bf(Math.round(M[1]))), h.append("text").attr("x", -2).attr("y", u[0] - 5).attr("text-anchor", "end").text(Math.round(M[0], 0));
  }
};
function Bf(h) {
  return ea.formatNumber(h);
}
function Rl(h, u) {
  return h(u);
}
function na(h, u, M = null, C = null) {
  return !h || !u ? !1 : typeof h.mount == "function" ? (h.mount(u, M, C), !0) : M && typeof h.update == "function" ? (h.update(M), !0) : !1;
}
function Ol(h, u) {
  return !h || typeof h.update != "function" ? !1 : (h.update(u), !0);
}
function ra(h, u = null) {
  return !h || typeof h.destroy != "function" ? !1 : (h.destroy(u), !0);
}
function If({
  factory: h,
  rendererOptions: u = {},
  data: M = null,
  mountArgs: C = null,
  el: X = null,
  autoResize: Q = !0,
  enabled: E = !0,
  prepare: F = null,
  onMount: R = null,
  onUpdate: L = null
} = {}) {
  const D = X || Fi(null), pt = Fi(null), J = Fi(null);
  let _t = null, ht = null, jt = !1;
  const kt = () => Oi(M), Ot = () => Oi(C), et = () => ({ el: D.value, renderer: pt.value });
  function qt(K, $t) {
    return console.error(K, $t), J.value = $t, !1;
  }
  function vt() {
    try {
      return Rl(h, { ...Oi(u), d3: Ne, graph: bn });
    } catch (K) {
      return qt("Failed to create D3 renderer", K), null;
    }
  }
  function Lt(K) {
    if (!D.value || !pt.value && (pt.value = vt(), !pt.value))
      return !1;
    J.value = null;
    try {
      na(pt.value, D.value, kt(), K ?? Ot());
    } catch ($t) {
      return qt("Failed to mount D3 chart", $t);
    }
    if (!jt && (jt = !0, typeof F == "function"))
      try {
        F(pt.value, D.value);
      } catch ($t) {
        qt("Failed to prepare D3 chart", $t);
      }
    return typeof R == "function" && R(et()), !0;
  }
  function Mt(K) {
    if (!pt.value) return !1;
    try {
      if (!Ol(pt.value, K ?? kt())) return !1;
    } catch ($t) {
      return qt("Failed to update D3 chart", $t);
    }
    return typeof L == "function" && L(et()), !0;
  }
  function j() {
    try {
      ra(pt.value, D.value);
    } catch {
    }
    pt.value = null, jt = !1;
  }
  function ft() {
    return j(), Lt();
  }
  function Dt() {
    !Q || typeof ResizeObserver > "u" || !D.value || (_t = new ResizeObserver(() => {
      clearTimeout(ht), ht = setTimeout(() => Mt(), 150);
    }), _t.observe(D.value));
  }
  return Xo(async () => {
    await Rr(), E && Lt(), Dt();
  }), Or(
    () => Oi(M),
    (K) => {
      pt.value && Mt(K);
    }
  ), Bi(() => {
    clearTimeout(ht), _t && (_t.disconnect(), _t = null), j();
  }), { el: D, renderer: pt, error: J, mount: Lt, update: Mt, remount: ft };
}
function Tp() {
  const h = fr(), u = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new WeakSet();
  let C = !0;
  function X(J) {
    J && new Function("d3", "graph", J)(Ne, bn);
  }
  function Q(J) {
    const _t = Pi(J), ht = u.get(_t);
    ht && (clearInterval(ht), u.delete(_t));
  }
  function E(J) {
    M.add(Pi(J)), Q(J);
  }
  function F() {
    for (const [J, _t] of u)
      M.add(J), clearInterval(_t);
    u.clear();
  }
  function R(J) {
    const _t = `/widget/${J.name}/${J.args || ""}`, ht = `return async function refreshWidget() {
` + (J.javascript_before_repeat || "") + `
  const __widgetData = await apiGet(` + JSON.stringify(_t) + `, store);
  if (!isAlive()) return;
  widget.html = __widgetData;
  await nextTick();
  if (!isAlive()) return;
` + (J.javascript_after_repeat || "") + `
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
      ht
    )(Ne, bn, yl, h, Rr, () => C, J);
  }
  function L(J) {
    const _t = Pi(J);
    if (M.has(_t)) return;
    const ht = Number(J.repeat_interval), jt = Number.isFinite(ht) && ht > 0 ? Math.max(1e3, ht) : 5e3;
    let kt;
    try {
      kt = R(J);
    } catch (et) {
      console.error(`widget ${J.name} repeat script failed to compile`, et);
      return;
    }
    const Ot = setInterval(() => {
      C && kt().catch(() => {
      });
    }, jt);
    u.set(_t, Ot);
  }
  async function D(J) {
    if (!C) return;
    const _t = Pi(J);
    if (M.delete(_t), Q(J), J.asynchronous)
      try {
        J.html = await yl(`/widget/${J.name}/${J.args || ""}`, h);
      } catch {
        J.html = se(Kt("failed"));
      }
    if (C && (await Rr(), !!C)) {
      try {
        X(J.javascript);
      } catch (ht) {
        console.error(`widget ${J.name} script failed`, ht);
      }
      J.asynchronous && J.repeat && L(J);
    }
  }
  async function pt(J) {
    await Promise.all(J.map((_t) => D(_t)));
  }
  return Bi(() => {
    C = !1, F();
  }), { runScript: X, loadWidget: D, loadWidgets: pt, stopWidget: E, stopAll: F };
}
let zr = null, Qo = !1;
function ia() {
  if (Qo) return null;
  if (zr !== null) return zr;
  if (typeof document > "u") return null;
  const h = document.getElementById("frepple-report-bootstrap");
  if (!h)
    return null;
  try {
    const u = h.textContent || h.innerText || "";
    return u ? (zr = JSON.parse(u), zr) : null;
  } catch {
    return null;
  }
}
function jf() {
  if (Qo || typeof document > "u") return;
  const h = document.getElementById("frepple-report-bootstrap");
  if (h)
    try {
      h.remove();
    } catch {
    }
  Qo = !0, zr = null;
}
function Hf(h, u) {
  const M = ln(null), C = ln(!1), X = ln(null), Q = ln(null);
  function E(R) {
    return (R || "").split("?")[0];
  }
  async function F() {
    const R = u.value, L = E(R);
    if (!R || R === "/") {
      Q.value = R || "/";
      return;
    }
    C.value = !0, X.value = null, Q.value = null, M.value = null;
    const D = ia();
    if (D && D.meta) {
      M.value = D.meta;
      try {
        h.setReportMeta(L, D.meta);
      } catch {
      }
      C.value = !1;
      return;
    }
    try {
      const J = h.getReportMeta ? h.getReportMeta(L) : (h.reportMeta || {})[L];
      if (J) {
        M.value = J, C.value = !1;
        return;
      }
    } catch {
    }
    const pt = R.includes("?") ? "&" : "?";
    try {
      const J = await Tn(R + pt + "format=meta", {}, h);
      if (typeof J == "string") {
        Q.value = R;
        return;
      }
      M.value = J;
      try {
        h.setReportMeta(L, J);
      } catch {
      }
    } catch (J) {
      J && J.status === 404 ? Q.value = R : X.value = J;
    } finally {
      C.value = !1;
    }
  }
  return Or(u, F, { immediate: !0 }), { meta: M, loading: C, error: X, htmlFallback: Q, reload: F };
}
async function Uf(h, u) {
  if (!u) return {};
  if (h && h.preferences && h.preferences[u])
    return h.preferences[u];
  try {
    const M = ia();
    if (M && M.preferences && M.preferences[u])
      return M.preferences[u];
  } catch {
  }
  try {
    const M = await Tn(
      "/settings/?reportkey=" + encodeURIComponent(u),
      {},
      h
    );
    return M && typeof M == "object" ? M : {};
  } catch {
    return {};
  }
}
function Pl(h) {
  const u = Tf(), M = fr(), C = _e(() => u.fullPath), {
    meta: X,
    loading: Q,
    error: E,
    htmlFallback: F,
    reload: R
  } = Hf(M, C), L = Fi(null), D = ln(!1);
  async function pt() {
    const kt = u.meta.reportKey;
    if (!kt) {
      L.value = null;
      return;
    }
    const Ot = ia();
    if (Ot && Object.prototype.hasOwnProperty.call(Ot, "preferences")) {
      L.value = Ot.preferences || {}, D.value = !1;
      try {
        jf();
      } catch {
      }
      return;
    }
    D.value = !0;
    try {
      L.value = await Uf(M, kt);
    } finally {
      D.value = !1;
    }
  }
  Or(C, pt, { immediate: !0 });
  const J = _e(() => M.prefix + u.path), _t = _e(() => u.fullPath.slice(u.path.length)), ht = _e(() => {
    const kt = X.value;
    if (!kt || D.value) return null;
    const Ot = L.value || {};
    return { ...kt, preferences: Ot, favorites: Ot.favorites || {} };
  }), jt = _e(
    () => !!F.value || !!ht.value && !h.includes(ht.value.report_type)
  );
  return Or(
    () => X.value,
    (kt) => {
      kt && kt.title && M.pushCrumb(kt.title, u.fullPath);
    }
  ), { meta: ht, loading: Q, error: E, isNotFound: jt, reload: R, origin: J, search: _t, route: u };
}
function dr(h) {
  if (h)
    try {
      if (typeof h.matches == "function" && h.matches("#graph,[data-d3-single]"))
        return h;
      if (typeof h.querySelector == "function") {
        const u = h.querySelector("#graph,[data-d3-single]");
        if (u) return u;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function oa() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function pr(h, u, M) {
  const C = oa();
  let X = 0, Q = 0;
  if (h && (X = h.clientWidth || 0, Q = h.clientHeight || 0), (!X || !Q) && C)
    try {
      !X && u && (X = C(u).width() || 0), !Q && M && (Q = C(M).height() || 0);
    } catch {
    }
  return { width: X, height: Q };
}
function Xn(h, u) {
  if (h && typeof h.querySelector == "function") {
    const C = h.querySelector(u);
    if (C && C.clientWidth) return C.clientWidth;
    if (h.clientWidth) return h.clientWidth;
  }
  const M = oa();
  if (M)
    try {
      const C = M(u).width();
      if (C) return C;
    } catch {
    }
  return 0;
}
function hr({ hostEl: h, singleEl: u, single: M }) {
  if (M) return u ? [u] : [];
  const C = oa(), X = h || (typeof document < "u" ? document : null);
  if (C && X)
    try {
      if (X === document) return C("#grid").find(".graph").toArray();
      const Q = C(X).find(".graph").toArray();
      if (Q.length) return Q;
    } catch {
    }
  return X && typeof X.querySelectorAll == "function" ? Array.from(X.querySelectorAll(".graph")) : [];
}
function zn(h) {
  const u = h || (typeof document < "u" ? document : null);
  if (!(!u || typeof u.querySelectorAll != "function"))
    try {
      u.querySelectorAll("svg").forEach((M) => M.remove());
    } catch {
    }
}
function Di(h) {
  const u = h && h.preferences || {}, M = u.favorites || h && h.favorites || {};
  return u.favorites = M, window.preferences = u, window.favorites = u.favorites, { preferences: u, favorites: u.favorites };
}
function Gf({ prefix: h = "", t: u = (M) => M } = {}) {
  function M(F) {
    let R = parseInt(F.color);
    if (F.inventory_item || F.leadtime) {
      if (!isNaN(R))
        return R >= 100 && R < 999999 ? "#008000" : R === 0 ? "#f00" : R === 999999 ? "white" : (R = Math.round(R / 100 * 255), "rgb(255," + R + ",0)");
    } else {
      const L = Math.round(parseInt(F.delay) / 8640) / 10;
      if (parseInt(F.criticality) === 999) return "#f00";
      if (L < 0 || L === 0) return "#008000";
      if (L > 0)
        return R > 100 || R < 0 ? "#f00" : "rgb(255," + Math.round(R / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function C(F) {
    return typeof F == "string" || F instanceof String ? F.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : F;
  }
  function X(F, R, L) {
    const D = window.gantt, pt = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, J = window.jQuery("#jqgh_grid_operationplans").width() || 1, _t = J / 1e4, ht = 1e4 / J * 0.5, jt = [], kt = (L.operationplans || []).slice().sort((et, qt) => {
      const vt = Number(et.start_ts ?? et.startdate ?? et.x ?? 0), Lt = Number(qt.start_ts ?? qt.startdate ?? qt.x ?? 0);
      if (vt !== Lt) return vt - Lt;
      const Mt = Number(et.end_ts ?? et.enddate ?? (et.x ?? 0) + (et.w ?? 0)), j = Number(qt.end_ts ?? qt.enddate ?? (qt.x ?? 0) + (qt.w ?? 0));
      if (Mt !== j) return Mt - j;
      const ft = Number(et.x) || 0, Dt = Number(qt.x) || 0;
      if (ft !== Dt) return ft - Dt;
      const K = Number(et.w) || 0, $t = Number(qt.w) || 0;
      return K !== $t ? K - $t : String(et.reference || "").localeCompare(String(qt.reference || ""));
    }), Ot = [];
    for (const et of kt) {
      const qt = Number(et.x) || 0, vt = Math.max(Number(et.w) || 0, 1), Lt = qt + vt;
      let Mt = 0;
      for (; Mt < jt.length; ++Mt)
        if (qt >= jt[Mt] - ht) {
          jt[Mt] = Lt;
          break;
        }
      Mt >= jt.length && jt.push(Lt);
      const j = pt[et.type] || "";
      let Dt = `<a href="${j ? `${h}/data/input/${j}/?reference=${encodeURIComponent(String(et.reference || ""))}` : "#"}"><rect class="opplan" x="${qt}" y="${-Mt * D.rowsize}" fill="${M(et)}" width="${vt}" height="${D.rowsize - 3}"`;
      et.status === "proposed" && (Dt += ' fill-opacity="0.5"');
      for (const [K, $t] of Object.entries(et))
        $t != null && (K === "w" || K === "x" || (Dt += ` data-${K}="${C(String($t))}"`));
      Dt += "/></a>", Ot.push(Dt);
    }
    return Ot.push(
      `<line x1="${L.due}" y1="${D.rowsize}" x2="${L.due}" y2="-${jt.length * D.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), Ot.push(
      `<line x1="${L.current}" y1="${D.rowsize}" x2="${L.current}" y2="-${jt.length * D.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${D.rowsize * jt.length + 3}px"><g class="transformer" transform="scale(${_t},1) translate(0, ${(jt.length - 1) * D.rowsize + 3})" title="${jt.length}">` + Ot.join(`
`) + "</g></svg>";
  }
  function Q(F) {
    if (F === void 0 || F === "") return "";
    let R = "";
    for (const L in F)
      R += F[L] + `<a href="${h}/detail/input/resource/` + window.admin_escape(F[L]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return R;
  }
  function E() {
    const F = this, R = (jt) => window.jQuery(F).attr("data-" + jt), L = window.gettext || ((jt) => jt);
    let D = "", pt = Math.round(parseFloat(parseInt(R("delay"))) / 8640) / 10;
    pt < 0.1 ? pt = "" + -pt + " days early" : pt > 0.1 ? pt = "" + pt + " days late" : pt = "on time", R("description") && (D += L("description") + ": " + R("description") + "<br>"), R("batch") && (D += L("batch") + ": " + R("batch") + "<br>");
    const J = R("type"), _t = (jt) => window.grid ? window.grid.formatNumber(jt) : jt, ht = (jt) => L(jt) + "<br>" + (R("operation") ? R("operation") + "<br>" : "") + L("reference") + ": " + R("reference") + "<br>" + D + L("start") + ": " + R("startdate") + "<br>" + L("end") + ": " + R("enddate") + "<br>" + L("quantity") + ": " + _t(parseFloat(R("quantity"))) + "<br>" + (R("required_quantity") != null ? L("required quantity") + ": " + _t(parseFloat(R("required_quantity"))) + "<br>" : "") + L("criticality") + ": " + R("criticality") + "<br>" + L("delay") + ": " + pt + "<br>" + L("status") + ": " + L(R("status")) + "<br>";
    return J === "MO" ? ht("manufacturing order") : J === "WO" ? ht("work order") : J === "PO" ? ht("purchase order").replace(
      "<br>",
      " " + R("item") + " @ " + R("location") + "<br>" + (R("supplier") ? L("supplier") + ": " + R("supplier") + "<br>" : "")
    ) : J === "DO" ? ht("distribution order").replace(
      "<br>",
      " " + R("item") + " @ " + R("location") + "<br>" + (R("origin") ? L("origin") + ": " + R("origin") + "<br>" : "")
    ) : J === "STCK" ? L("inventory") + "<br>" + R("item") + " @ " + R("location") + "<br>" + L("quantity") + ": " + _t(parseFloat(R("quantity"))) + "<br>" : J === "DLVR" ? L("customer delivery") + "<br>" + D + R("item") + " @ " + R("location") + "<br>" + L("demand") + ": " + R("demand") + "<br>" + L("start") + ": " + R("startdate") + "<br>" + L("end") + ": " + R("enddate") + "<br>" + L("quantity") + ": " + _t(parseFloat(R("quantity"))) + "<br>" + L("criticality") + ": " + R("criticality") + "<br>" + L("delay") + ": " + pt + "<br>" + L("status") + ": " + L(R("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: { ganttcell: X, reslistfmt: Q, buildcolor: M, escapeAttribute: C, buildtooltip: E },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(F) {
      if (window.jQuery("#curerror").html(""), F.rows && F.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(u("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: E,
          animation: !1,
          html: !0,
          container: "body",
          offset: [0, 7],
          customClass: "opacity-100"
        });
      });
    }
  };
}
function Wf({
  prefix: h = "",
  t: u = (C) => C,
  d3: M = null
} = {}) {
  let C = [], X = [], Q = {}, E = {}, F = {}, R = {}, L = 0, D = 0, pt = 150, J = null, _t = null, ht = null, jt = null, kt = null, Ot = null, et = null, qt = null, vt = { translate: [0, 0], scale: 1 }, Lt = null, Mt = null, j = null, ft = null, Dt = !1;
  const K = {}, $t = {}, Wt = {};
  let k = null;
  function U() {
    if (typeof document > "u" || document.getElementById("frepple-path-styles")) return;
    const T = document.createElement("style");
    T.id = "frepple-path-styles", T.textContent = `
#svggraph {
  background-color: var(--bs-card-bg);
  cursor: default;
  user-select: none;
}
#svggraph svg {
  cursor: move;
}
.collapse-control {
  cursor: pointer;
  pointer-events: all;
}
.collapse-control-icon {
  stroke: #475569;
  stroke-width: 1.8;
  stroke-linecap: round;
  pointer-events: all;
}
#buffer-tooltip {
  position: fixed;
  pointer-events: none;
  white-space: pre;
  z-index: 9999;
  display: none;
}
@keyframes path-node-shake {
  0%, 100% { transform: var(--node-translate) rotate(0deg); }
  15% { transform: var(--node-translate) rotate(-3deg); }
  30% { transform: var(--node-translate) rotate(3deg); }
  45% { transform: var(--node-translate) rotate(-2deg); }
  60% { transform: var(--node-translate) rotate(2deg); }
  75% { transform: var(--node-translate) rotate(-1deg); }
}
g.path-node-highlight rect.bg-rect,
g.path-node-highlight ellipse.bg-ellipse {
  stroke: #f59e0b !important;
  stroke-width: 3px !important;
  filter: url(#glowfilter) !important;
}
g.path-node-highlight {
  animation: path-node-shake 0.5s ease;
}
`, document.head.appendChild(T);
  }
  const Z = () => {
    var T, nt;
    if (k) {
      if ((T = k.matches) != null && T.call(k, "#svggraph,[data-d3-single]")) return k;
      const H = (nt = k.querySelector) == null ? void 0 : nt.call(k, "#svggraph,[data-d3-path]");
      return H || k;
    }
    return typeof document < "u" ? document.getElementById("svggraph") : null;
  };
  function S(T) {
    return T && [
      "operation",
      "operation_alternate",
      "routing",
      "split",
      "alternate",
      "itemsupplier",
      "itemdistribution",
      "itemdistribution_alternate"
    ].includes(T.type);
  }
  function W(T) {
    switch (T) {
      case "buffer":
        return "var(--frepple-color-inventory, #8BBA00)";
      case "resource":
        return "var(--frepple-color-capacity-load, #AFD8F8)";
      case "operation":
        return "var(--frepple-color-operation, #2563eb)";
      case "operation_alternate":
        return "var(--frepple-color-alternate-operation, #60a5fa)";
      case "itemsupplier":
        return "var(--frepple-color-itemsupplier, #0d9488)";
      case "itemdistribution":
        return "var(--frepple-color-itemdistribution, #0ea5e9)";
      case "itemdistribution_alternate":
        return "var(--frepple-color-alternate-itemdistribution, #06b6d4)";
      case "routing":
        return "var(--frepple-color-routing, #93c5fd)";
      case "alternate":
      case "split":
        return "var(--frepple-color-alternate, #0f172a)";
      default:
        return "var(--frepple-color-operation, #2563eb)";
    }
  }
  function st(T) {
    if (T === void 0 || T === "") return "";
    let nt = "";
    for (const H in T) {
      const q = Array.isArray(T[H]) ? T[H][0] : T[H];
      nt += q + `<a href="${h}/detail/input/resource/` + window.admin_escape(String(q)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    }
    return nt;
  }
  function xt(T) {
    return T.type === "resource" ? "resource" : T.type === "buffer" ? "buffer" : "operation";
  }
  function Y() {
    return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
  }
  function Ft(T) {
    if (!T || !T.operation || typeof document > "u") return "";
    const nt = document.createElement("div");
    return nt.innerHTML = T.operation, (nt.textContent || "").trim();
  }
  function Ut() {
    const T = typeof window < "u" ? window.jQuery : null;
    if (!T) return { jq: null, grid: null, ids: [] };
    const nt = T("#grid");
    if (!nt.length) return { jq: T, grid: null, ids: [] };
    try {
      return { jq: T, grid: nt, ids: nt.jqGrid("getDataIDs") || [] };
    } catch {
      return { jq: T, grid: null, ids: [] };
    }
  }
  function Yt() {
    const T = typeof window < "u" ? window.jQuery : null;
    T && T("#grid").find(".table-success").removeClass("table-success");
  }
  function ee(T) {
    const { jq: nt, grid: H, ids: q } = Ut();
    if (!nt || !H) return;
    let Tt = null;
    for (const ae of q) {
      const Et = Ft(H.jqGrid("getRowData", ae));
      if (Et && T.indexOf(Et) >= 0) {
        const ie = H.find("#" + nt.escapeSelector(String(ae)));
        ie.addClass("table-success"), Tt || (Tt = ie);
      }
    }
    if (!Tt) return;
    const G = Tt.closest(".ui-jqgrid-bdiv");
    if (!G.length) return;
    const Xt = Tt[0].offsetTop, Ct = G.scrollTop(), oe = G.height(), Se = Tt.outerHeight();
    (Xt < Ct || Xt + Se > Ct + oe) && G.stop().animate({ scrollTop: Xt - oe / 2 + Se / 2 }, 200);
  }
  function At(T) {
    const nt = Y();
    nt && (nt.textContent = T.tooltip ? T.tooltip.join(`
`) : T.name, nt.style.display = "block"), ee(T.operationNames || [T.name]);
  }
  function le() {
    const T = Y(), nt = typeof window < "u" ? window.jQuery : null, H = M.event;
    if (!T || !nt || !H) return;
    const q = nt(T).outerWidth(), Tt = nt(T).outerHeight();
    let G = H.clientX + 10, Xt = H.clientY - 32;
    G + q > window.innerWidth && (G = H.clientX - q - 10), Xt + Tt > window.innerHeight && (Xt = H.clientY - Tt - 8), Xt < 0 && (Xt = H.clientY + 16), T.style.left = G + "px", T.style.top = Xt + "px";
  }
  function re() {
    const T = Y();
    T && (T.style.display = "none"), Yt();
  }
  function Nt(T) {
    if (!J || !et) return;
    const nt = J.attr("viewBox");
    if (!nt) return;
    const [H, q, Tt, G] = nt.split(/[\s,]+/).map(Number), Xt = vt.scale || 1, [Ct, oe] = vt.translate || [0, 0], Se = T.x * Xt + Ct, ae = T.y * Xt + oe, Et = 60;
    if (Se > H + Et && Se < H + Tt - Et && ae > q + Et && ae < q + G - Et)
      return;
    const ie = H + Tt / 2 - T.x * Xt, Le = q + G / 2 - T.y * Xt;
    et.translate([ie, Le]), vt = { translate: [ie, Le], scale: Xt };
    const Mn = "translate(" + ie + "," + Le + ") scale(" + Xt + ")";
    for (const Rn of [_t, qt])
      Rn && Rn.transition().duration(300).attr("transform", Mn);
  }
  function Vt(T, nt) {
    ht && ht.each(function(H) {
      if (!H || !(H.id === T.id || H.operationNames && H.operationNames.indexOf(nt) >= 0)) return;
      const Tt = M.select(this);
      this.style.setProperty(
        "--node-translate",
        Tt.attr("transform") || "translate(0,0)"
      ), Tt.classed("path-node-highlight", !0);
    });
  }
  function gt() {
    ht && M.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
  }
  function ct(T) {
    const nt = typeof window < "u" ? window.jQuery : null;
    if (!nt) return;
    const H = nt("#grid").jqGrid("getRowData", nt(T).attr("id")), q = Ft(H);
    if (!q || !(q in Q)) return;
    const Tt = C[Q[q]];
    Tt && (Nt(Tt), Vt(Tt, q));
  }
  function $(T) {
    const nt = T.currentTarget;
    j && clearTimeout(j), ft = nt, j = setTimeout(() => {
      j = null, ft === nt && ct(nt);
    }, 1e3);
  }
  function P() {
    j && (clearTimeout(j), j = null), ft = null, gt();
  }
  function it() {
    const T = typeof window < "u" ? window.jQuery : null;
    !T || Dt || (T(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", $), T(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", P), Dt = !0);
  }
  function bt() {
    const T = typeof window < "u" ? window.jQuery : null;
    !T || !Dt || (T(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), T(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), Dt = !1);
  }
  function Ht() {
    const T = Z();
    if (!T) return null;
    const nt = typeof getComputedStyle == "function" ? getComputedStyle(T) : null, H = nt ? (parseFloat(nt.paddingLeft) || 0) + (parseFloat(nt.paddingRight) || 0) : 0, q = nt ? (parseFloat(nt.paddingTop) || 0) + (parseFloat(nt.paddingBottom) || 0) : 0;
    return {
      el: T,
      width: Math.max(200, (T.clientWidth || 800) - H),
      height: Math.max(150, (T.clientHeight || 400) - q)
    };
  }
  function mt(T) {
    let nt = T.halfW || 52, H = T.halfH || 14;
    return (T.type === "routing" || T.type === "alternate" || T.type === "split") && T.numsuboperations > 0 && (T.type === "alternate" || T.type === "split" ? H = 13 * (2 + T.numsuboperations) : H = 13 * 1.4), [nt, H];
  }
  function St() {
    if (!J) return;
    const T = Ht();
    if (!T) return;
    let nt = 1 / 0, H = -1 / 0, q = 1 / 0, Tt = -1 / 0;
    for (const Et of C) {
      if (!Wt[Et.id]) continue;
      const [ie, Le] = mt(Et);
      Et.x - ie < nt && (nt = Et.x - ie), Et.x + ie > H && (H = Et.x + ie), Et.y - Le < q && (q = Et.y - Le), Et.y + Le > Tt && (Tt = Et.y + Le);
    }
    if (!isFinite(nt) || !isFinite(q)) return;
    q -= 50;
    const G = 40;
    let Xt = nt - G, Ct = q - G, oe = H - nt + 2 * G, Se = Tt - q + 2 * G;
    const ae = T.width / T.height;
    if (oe / Se < ae) {
      const Et = Se * ae;
      Xt -= (Et - oe) / 2, oe = Et;
    } else {
      const Et = oe / ae;
      Ct -= (Et - Se) / 2, Se = Et;
    }
    J.attr("width", T.width).attr("height", T.height).attr("viewBox", Xt + " " + Ct + " " + oe + " " + Se), T.el.scrollTop = 0, T.el.scrollLeft = 0;
  }
  function ne() {
    if (!J) return;
    const T = Ht();
    T && (J.attr("width", T.width), St());
  }
  function he() {
    if (Mt && (clearTimeout(Mt), Mt = null), !!Lt) {
      try {
        Lt.disconnect();
      } catch {
      }
      Lt = null;
    }
  }
  function Bt() {
    he();
    const T = Z();
    !T || typeof ResizeObserver > "u" || (Lt = new ResizeObserver(() => {
      Mt && clearTimeout(Mt), Mt = setTimeout(() => {
        Mt = null, ne();
      }, 120);
    }), Lt.observe(T));
  }
  function Pt(T, nt) {
    const H = {}, q = [T];
    for (H[T] = !0; q.length; ) {
      const Tt = q.pop();
      for (const G of X) {
        const Xt = G.source.id, Ct = G.target.id;
        let oe = -1;
        nt ? Ct === Tt && (oe = Xt) : Xt === Tt && (oe = Ct), oe >= 0 && !H[oe] && (H[oe] = !0, q.push(oe));
      }
    }
    return H;
  }
  function Gt(T) {
    const nt = {};
    for (const H of C) H.level === T && (nt[H.id] = !0);
    return nt;
  }
  function ce(T, nt) {
    let H = !0;
    for (; H; ) {
      H = !1;
      for (const q of C) {
        if (!T[q.id] || q.parent < 0) continue;
        const Tt = C[q.parent];
        if (!(!Tt || Tt.type !== "routing")) {
          T[Tt.id] || (T[Tt.id] = !0, H = !0);
          for (const G of C)
            if (G.parent === Tt.id) {
              T[G.id] || (T[G.id] = !0, H = !0);
              const Xt = Pt(G.id, nt);
              for (const Ct in Xt)
                T[Ct] || (T[Ct] = !0, H = !0);
            }
        }
      }
    }
    return T;
  }
  function ye(T, nt) {
    let H = !0;
    for (; H; ) {
      H = !1;
      for (const q of C) {
        if (!T[q.id] || q.parent < 0) continue;
        const Tt = C[q.parent];
        if (!Tt || Tt.type !== "routing") continue;
        const G = Pt(q.id, !0);
        for (const Xt in G) {
          const Ct = C[parseInt(Xt)];
          Ct && Ct.type === "buffer" && !nt[Xt] && !T[Xt] && (T[Xt] = !0, H = !0);
        }
      }
    }
    return T;
  }
  function Ze(T, nt) {
    let H = !0;
    for (; H; ) {
      H = !1;
      for (const q of C) {
        if (!T[q.id] || !S(q)) continue;
        const Tt = Pt(q.id, !0);
        for (const G in Tt)
          !nt[G] && !T[G] && (T[G] = !0, H = !0);
      }
    }
    return T;
  }
  function Me(T, nt) {
    for (const H of C) {
      if (H.type !== "resource" || nt && nt[H.id]) continue;
      let q = !0, Tt = !1;
      for (const G of X)
        if (G.type === "load" && G.target.id === H.id && (Tt = !0, !T[G.source.id])) {
          q = !1;
          break;
        }
      Tt && q && (T[H.id] = !0);
    }
    return T;
  }
  function gr(T, nt) {
    let H = !0;
    for (; H; ) {
      H = !1;
      for (const q of C) {
        if (T[q.id] || nt && nt[q.id] || !S(q)) continue;
        let Tt = !1, G = !0;
        for (const Xt of X) {
          if (Xt.type !== "flow") continue;
          let Ct = null;
          if (Xt.source.id === q.id && Xt.target.type === "buffer" ? Ct = Xt.target : Xt.target.id === q.id && Xt.source.type === "buffer" && (Ct = Xt.source), !!Ct && (Tt = !0, !T[Ct.id])) {
            G = !1;
            break;
          }
        }
        Tt && G && (T[q.id] = !0, H = !0);
      }
    }
    return T;
  }
  function Pr(T, nt) {
    for (const H of C) {
      if (H.type !== "buffer" || nt[H.id]) continue;
      let q = !1, Tt = !0;
      for (const G of X)
        if (G.type === "flow" && G.target.id === H.id && S(G.source) && (q = !0, !T[G.source.id])) {
          Tt = !1;
          break;
        }
      q && Tt && (T[H.id] = !0);
    }
    return T;
  }
  function Ge() {
    for (const q of C) Wt[q.id] = !0;
    const T = {};
    let nt = null, H = null;
    for (const q in K)
      K[q] && (nt === null || parseFloat(q) < nt) && (nt = parseFloat(q));
    for (const q in $t)
      $t[q] && (H === null || parseFloat(q) > H) && (H = parseFloat(q));
    if (nt !== null) {
      let q = {};
      const Tt = Gt(nt);
      for (const G in Tt) T[G] = !0;
      for (const G in Tt) {
        const Xt = Pt(parseInt(G), !0);
        for (const Ct in Xt) Tt[Ct] || (q[Ct] = !0);
      }
      q = ce(q, !0), q = Pr(q, T), q = gr(q, T), q = Me(q, T);
      for (const G in q)
        T[G] || (Wt[G] = !1);
    }
    if (H !== null) {
      let q = {};
      const Tt = Gt(H), G = {};
      for (const Xt in Tt) {
        T[Xt] = !0;
        const Ct = Pt(parseInt(Xt), !0);
        for (const oe in Ct) G[oe] = !0;
      }
      for (const Xt in Tt) {
        const Ct = Pt(parseInt(Xt), !1);
        for (const oe in Ct) Tt[oe] || (q[oe] = !0);
      }
      q = ce(q, !1), q = Ze(q, G), q = ye(q, G), q = Pr(q, T), q = gr(q, T), q = Me(q, T);
      for (const Xt in q)
        T[Xt] || (Wt[Xt] = !1);
    }
    ht && ht.style("display", (q) => Wt[q.id] ? null : "none"), jt && jt.style(
      "display",
      (q) => Wt[q.source.id] && Wt[q.target.id] ? null : "none"
    ), kt && (kt.style("display", (q) => {
      for (const Tt in K)
        if (K[Tt] && q.level > parseFloat(Tt)) return "none";
      for (const Tt in $t)
        if ($t[Tt] && q.level < parseFloat(Tt)) return "none";
      return null;
    }), kt.selectAll("line.level-upstream-vertical").style(
      "display",
      (q) => q.show_upstream && !K[q.level] ? null : "none"
    ), kt.selectAll("line.level-downstream-vertical").style(
      "display",
      (q) => q.show_downstream && !$t[q.level] ? null : "none"
    )), _r();
  }
  function Fr(T, nt) {
    const H = nt === "upstream" ? K : $t;
    if (H[T]) delete H[T];
    else {
      for (const q in H) H[q] && delete H[q];
      H[T] = !0;
    }
    Ge();
  }
  function Re(T, nt) {
    M.event.stopPropagation(), Fr(T.level, nt);
  }
  function Ii(T) {
    if (T.parent >= 0 && T.suboperindex >= 0) {
      const nt = C[T.parent], H = nt && nt.halfW ? 2 * nt.halfW : 105, q = nt && nt.numsuboperations > 0 ? nt.numsuboperations : 1, Tt = 8, G = 4, Xt = (H - 2 * Tt) / q;
      T._subopW = Xt - 2 * G;
    }
    return "translate(" + T.x + " " + T.y + ")";
  }
  function Lr(T) {
    const nt = 2 * T.alpha / 10;
    ht.attr("transform", (H) => {
      if ([
        "operation",
        "operation_alternate",
        "routing",
        "split",
        "alternate",
        "buffer",
        "itemsupplier",
        "itemdistribution",
        "itemdistribution_alternate"
      ].includes(H.type))
        if (H.parent >= 0)
          if (H.suboperindex < 0)
            H.x = C[H.parent].x, H.y = C[H.parent].y + (H.suboperindex + C[H.parent].numsuboperations + 1) * 30 - 5;
          else {
            const q = C[H.parent], Tt = q && q.halfW ? 2 * q.halfW : 105, G = Tt / 2, Xt = 8;
            H.y = C[H.parent].y, H.x = C[H.parent].x - G + Xt + (H.suboperindex - 0.5) * (Tt - 2 * Xt) / C[H.parent].numsuboperations;
          }
        else
          H.x = pt * (0.5 + D - H.level), H.type !== "buffer" && (H.y += (1e3 - H.y) * nt);
      else H.parent < 0 && (H.type !== "resource" && (H.x = pt * (0.5 + D - H.level)), H.y += (1e3 - H.y) * nt);
      return Ii(H);
    }), mr();
  }
  function mr() {
    jt && jt.attr("d", function(T) {
      const nt = T.source, H = T.target, q = (nt.x + H.x) / 2;
      return `M${nt.x},${nt.y} C${q},${nt.y} ${q},${H.y} ${H.x},${H.y}`;
    });
  }
  function _r() {
    if (!kt) return;
    let T = 1 / 0;
    for (const H of C) {
      let q = H.y;
      H.type === "resource" ? q = H.y - (H.halfH || 14) : (H.type === "routing" || H.type === "alternate" || H.type === "split") && H.numsuboperations && (q = H.type === "routing" ? H.y - 40 : H.y - 13), q < T && (T = q);
    }
    isFinite(T) || (T = 60);
    const nt = T - 40;
    kt.attr("transform", (H) => "translate(" + H.x + " " + nt + ")");
  }
  function qr(T) {
    const nt = M, H = Z();
    if (!nt || !H) return;
    C = [], X = [], Q = {}, E = {}, F = {}, R = {}, L = 0, D = 0;
    for (const ut in K) delete K[ut];
    for (const ut in $t) delete $t[ut];
    const q = T && T.rows || [];
    let Tt = -1;
    const G = {};
    for (const ut of q) {
      const fe = ut.operation || ut.item || ut.id;
      if (!fe || fe in Q && ut.type !== "purchase") continue;
      const Ce = parseInt(ut.realdepth) || 0;
      R[Ce] = !0, Ce < L && (L = Ce), Ce > D && (D = Ce);
      let un = -1;
      ut.parentoper != null && ut.parentoper in Q && (un = Q[ut.parentoper]);
      let Ae = "operation";
      (ut.alternate === "true" || ut.alternate === !0) && (Ae = "operation_alternate"), ["alternate", "routing", "split"].includes(ut.type) ? Ae = ut.type : ut.type === "purchase" ? Ae = "itemsupplier" : ut.type === "distribution" && (Ae = ut.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
      const On = ut.numsuboperations != null ? Math.abs(parseInt(ut.numsuboperations)) : 0;
      let ke = -1;
      if (Ae === "itemsupplier" && Array.isArray(ut.buffers)) {
        const ge = ut.buffers.map((ve) => ve[0]).sort().join("|");
        ge && ge in G && (ke = G[ge]);
      }
      if (ke < 0)
        Tt += 1, ke = C.push({
          id: Tt,
          level: Ce,
          name: fe,
          operationNames: [fe],
          item: ut.item || fe,
          tooltip: ut.type === "purchase" ? [fe.replace(" from ", ` from:
`) + " (" + (ut.priority || 1) + ")"] : [fe],
          weight: 1,
          type: Ae,
          parent: un,
          suboperindex: ut.suboperation != null ? parseInt(ut.suboperation) : 0,
          numsuboperations: On,
          halfW: 52,
          halfH: 13,
          y: 1e3 + Tt,
          charge: un > -1 ? 0 : -200
        }) - 1;
      else if (Ae === "itemsupplier") {
        const ge = fe.split(" from "), ve = (ge.length > 1 ? ge[1] : fe) + " (" + (ut.priority || 1) + ")", We = C[ke];
        We.tooltip.indexOf(ve) < 0 && We.tooltip.push(ve), We.operationNames.indexOf(fe) < 0 && We.operationNames.push(fe);
      }
      if (Q[fe] = C[ke].id, Array.isArray(ut.blockedby))
        for (const ge of ut.blockedby)
          ge && ge[0] in Q && X.push({ source: C[Q[ge[0]]], target: C[ke], type: "depends" });
      if (Array.isArray(ut.blocking))
        for (const ge of ut.blocking)
          ge && ge[0] in Q && X.push({ source: C[ke], target: C[Q[ge[0]]], type: "depends" });
      if (Array.isArray(ut.resources))
        for (const ge of ut.resources) {
          const ve = ge && ge[0];
          ve && (ve in E || (Tt += 1, E[ve] = C.push({
            id: Tt,
            level: Ce,
            name: ve,
            weight: 1,
            type: "resource",
            parent: -1,
            suboperindex: 0,
            numsuboperations: 0,
            halfW: 34,
            halfH: 14,
            y: 900 + Tt,
            charge: -200
          }) - 1), X.push({ source: C[ke], target: C[E[ve]], type: "load" }));
        }
      if (Array.isArray(ut.buffers))
        for (const ge of ut.buffers) {
          const ve = ge && ge[0];
          if (!ve) continue;
          const We = ge[1] > 0, cn = ge[2] === "infinite", Ee = We ? Ce - 0.5 : Ce + 0.5;
          if (Ee < L && (L = Ee), Ee > D && (D = Ee), ve in F) {
            const Pn = C[F[ve]];
            Pn.level < Ee && (Pn.level = Ee), cn && (Pn.infinite = !0), We ? X.push({ source: C[ke], target: C[F[ve]], type: "flow" }) : X.push({ source: C[F[ve]], target: C[ke], type: "flow" });
          } else
            Tt += 1, F[ve] = C.push({
              id: Tt,
              level: Ee,
              name: ve,
              weight: 1,
              type: "buffer",
              infinite: cn,
              parent: -1,
              suboperindex: 0,
              numsuboperations: 0,
              halfW: 30,
              halfH: 10,
              y: 1050,
              charge: -200
            }) - 1, We ? X.push({ source: C[ke], target: C[F[ve]], type: "flow" }) : X.push({ source: C[F[ve]], target: C[ke], type: "flow" });
        }
    }
    if (!C.length) return;
    let Xt = !0, Ct = 50;
    for (; Xt && Ct-- > 0; ) {
      Xt = !1;
      for (const ut of X) {
        if (ut.type !== "flow" && ut.type !== "depends") continue;
        const fe = ut.source, Ce = ut.target;
        if (ut.type === "depends" && fe.parent >= 0 && fe.parent === Ce.parent) continue;
        let un = fe.level;
        fe.parent >= 0 && C[fe.parent] && (un = Math.max(un, C[fe.parent].level));
        let Ae = Ce.level;
        if (Ce.parent >= 0 && C[Ce.parent] && (Ae = Math.max(Ae, C[Ce.parent].level)), un > Ae) continue;
        const On = fe.type === "buffer" || Ce.type === "buffer" ? 0.5 : 1, ke = Ae + On;
        let ge = fe;
        fe.parent >= 0 && C[fe.parent] && (ge = C[fe.parent]), ge.level < ke && (ge.level = ke, ke > D && (D = ke), Xt = !0);
      }
    }
    const oe = {};
    for (const ut of C) oe[ut.level] = !0;
    const Se = Object.keys(oe).map(parseFloat).sort((ut, fe) => ut - fe), ae = {};
    for (let ut = 0; ut < Se.length; ut++) ae[Se[ut]] = ut * 0.5;
    for (const ut of C) ut.level = ae[ut.level];
    const Et = {};
    for (const ut in R) {
      const fe = parseFloat(ut);
      ae[fe] !== void 0 && (Et[ae[fe]] = !0);
    }
    R = Et, L = Se.length > 0 ? 0 : L, D = Se.length > 0 ? (Se.length - 1) * 0.5 : D, H.innerHTML = "", U();
    const ie = Ht(), Le = ie ? ie.width : H.clientWidth || 800, Mn = 2e3;
    pt = Le / (D - L + 1), pt < 500 && (pt = 500);
    for (const ut of C) ut.x = pt * (0.5 + D - ut.level);
    Ot = nt.layout.force().charge((ut) => ut.charge || -200).linkDistance(70).size([Le, Mn]).nodes(C).links(X).start(), J = nt.select(H).append("svg").attr("width", Le).attr("height", Mn).attr("preserveAspectRatio", "xMinYMin meet"), _t = J.append("g");
    const Rn = J.append("defs"), Je = (ut, fe) => {
      Rn.append("marker").attr("id", ut).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", fe);
    };
    Je("path-arrow", "#475569"), Je("path-arrow-load", "#94a3b8"), jt = _t.selectAll("path.graphlink").data(X).enter().append("path").attr("class", (ut) => "graphlink " + ut.type).attr("fill", "none").attr(
      "stroke",
      (ut) => ut.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
    ).attr("stroke-width", (ut) => ut.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (ut) => ut.type === "load" ? "5,4" : null).attr(
      "marker-end",
      (ut) => ut.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
    ), ht = _t.selectAll("g.path-node").data(C).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(ut) {
      nt.event && nt.event.defaultPrevented || (window.location.href = `${h}/detail/input/${xt(ut)}/${window.admin_escape(ut.name)}/`);
    }).on("mouseover", function(ut) {
      At(ut);
    }).on("mousemove", function() {
      le();
    }).on("mouseout", function() {
      const ut = M.event;
      ut && ut.relatedTarget && this.contains(ut.relatedTarget) || re();
    }).call(Ot.drag), ht.filter((ut) => ut.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (ut) => W(ut.type)), ht.filter((ut) => ut.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (ut) => W(ut.type)), ht.filter((ut) => ut.type !== "resource" && ut.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (ut) => W(ut.type)), ht.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((ut) => ut.name && ut.name.length > 16 ? ut.name.slice(0, 15) + "…" : ut.name), Ot.on("tick", Lr), gn(), et = nt.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
      vt = {
        translate: [nt.event.translate[0], nt.event.translate[1]],
        scale: nt.event.scale
      };
      const ut = "translate(" + vt.translate + ") scale(" + vt.scale + ")";
      _t.attr("transform", ut), qt && qt.attr("transform", ut);
    }), J.call(et).on("dblclick.zoom", null), Ge(), it(), Bt(), St();
  }
  function gn(T) {
    const nt = [];
    for (const q in R) nt.push(parseFloat(q));
    nt.sort((q, Tt) => q - Tt);
    const H = [];
    for (let q = 0; q < nt.length; q++)
      H.push({
        level: nt[q],
        x: pt * (0.5 + D - nt[q]),
        y: 900,
        show_upstream: q < nt.length - 1,
        show_downstream: q > 0
      });
    qt = J.append("svg:g"), kt = qt.selectAll("g.level-control").data(H).enter().append("svg:g").attr("class", "level-control").attr("transform", (q) => "translate(" + q.x + " " + q.y + ")"), kt.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (q) => q.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (q) => Re(q, "upstream")).append("svg:title").text(u("Collapse/expand upstream")), kt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-horizontal").attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (q) => q.show_upstream ? null : "none").on("click", (q) => Re(q, "upstream")), kt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (q) => q.show_upstream ? null : "none").on("click", (q) => Re(q, "upstream")), kt.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (q) => q.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (q) => Re(q, "downstream")).append("svg:title").text(u("Collapse/expand downstream")), kt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-horizontal").attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (q) => q.show_downstream ? null : "none").on("click", (q) => Re(q, "downstream")), kt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (q) => q.show_downstream ? null : "none").on("click", (q) => Re(q, "downstream")), _r();
  }
  return {
    id: "path",
    globals: { reslistfmt: st },
    mount(T, nt) {
      if (T && (k = T), nt)
        try {
          qr(nt);
        } catch (H) {
          console.error("Failed to draw the supply path graph", H);
        }
    },
    update(T) {
      if (T)
        try {
          qr(T);
        } catch (nt) {
          console.error("Failed to draw the supply path graph", nt);
        }
    },
    resize: ne,
    destroy(T = null) {
      if (bt(), he(), j && (clearTimeout(j), j = null), ft = null, re(), gt(), Ot && Ot.stop(), J)
        try {
          J.remove();
        } catch {
        }
      try {
        zn(T || k);
      } catch {
      }
      ht = null, jt = null, kt = null, qt = null, J = null, _t = null, vt = { translate: [0, 0], scale: 1 }, (!T || T === k) && (k = null);
    }
  };
}
const Fl = {
  pegging: (h) => Gf(h),
  path: (h) => Wf(h)
};
function Yf(h) {
  return !!h && Object.prototype.hasOwnProperty.call(Fl, h);
}
function Vf(h, u) {
  const M = Fl[h];
  return M ? M(u) : null;
}
function Qf(h, u, M) {
  let C;
  if (M.entity === "material") C = "input/buffer";
  else if (M.entity === "capacity") C = "input/resource";
  else if (M.entity === "forecast") {
    const X = M.owner.substring(0, M.owner.lastIndexOf(" - "));
    return h + '<a href="' + window.url_prefix + "/detail/forecast/forecast/" + window.admin_escape(X) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
  } else M.entity === "demand" ? C = "input/demand" : C = "input/operation";
  return window.jQuery.jgrid.htmlEncode(h) + '<a href="' + window.url_prefix + "/detail/" + C + "/" + window.admin_escape(h) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
}
function Xf(h, u, M) {
  const C = window.gettext ? window.gettext("days") : "days";
  let X = 0, Q = 0, E, F = [], R = [];
  if (h === void 0 || h === "" || h === null) return "";
  if (typeof h == "number")
    Q = h, E = Math.sign(Q);
  else
    switch (E = h.indexOf("-") > -1 ? -1 : 1, F = h.replace(/ +/g, " ").split(" "), F.length === 1 ? (R = h.split(":"), X = 0) : (R = F[1].split(":"), X = F[0] !== "" ? parseFloat(F[0]) : 0), R.length) {
      case 0:
        Q = Math.abs(X) * 86400;
        break;
      case 1:
        Q = Math.abs(X) * 86400 + (R[0] !== "" ? Math.abs(parseFloat(R[0])) : 0);
        break;
      case 2:
        Q = Math.abs(X) * 86400 + (R[0] !== "" ? Math.abs(parseFloat(R[0])) : 0) * 60 + (R[1] !== "" ? parseFloat(R[1]) : 0);
        break;
      default:
        Q = Math.abs(X) * 86400 + (R[0] !== "" ? Math.abs(parseFloat(R[0])) : 0) * 3600 + (R[1] !== "" ? parseFloat(R[1]) : 0) * 60 + (R[2] !== "" ? parseFloat(R[2]) : 0);
    }
  Q = Math.abs(Q), X = E < 0 ? Math.floor(Q / 86400) : Math.ceil(Q / 86400);
  let L = "";
  const D = E * X;
  return D <= 0 ? L = '<div class="invStatus" style="background-color: #008000">' : D > 7 ? L = '<div class="invStatus" style="background-color: #f00">' : L = '<div class="invStatus" style="background-color: rgb(255,' + Math.round((1 - D / 7) * 255) + ',0)">', L + (E * X).toString() + " " + C + "</div>";
}
function Zf(h, u, M) {
  const C = parseFloat(M.plannedquantity);
  return (isNaN(C) || parseFloat(M.quantity) - C > 0) && M.status !== "closed" && M.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(h) + "</div>" : window.grid.formatNumber(h);
}
function Jf(h, u, M) {
  const C = parseFloat(M.delay);
  return isNaN(C) || M.status === "closed" || M.status === "canceled" ? "" : C <= 0 ? 'style="background-color: #008000"' : C > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - C / 7) * 255) + ',0)"';
}
function Kf(h, u, M) {
  if (h === void 0 || h === "") return "";
  if (u.colModel.popup) return h;
  let C = "";
  const X = h.length;
  for (let Q = 0; Q < X; Q++)
    C !== "" && (C += "&nbsp;&nbsp;"), C += '<span><span class="listdetailkey">' + window.jQuery.jgrid.htmlEncode(h[Q][1]) + '</span><a href="' + window.url_prefix + "/detail/auth/group/" + h[Q][0] + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="auth/group"></span></a></span>&nbsp;';
  return C;
}
function td(h, u, M) {
  return h ? '<a class="text-decoration-underline" href="/uploads/' + h + '" target="_blank">.' + h.split(".").pop().toLowerCase() + '&nbsp;<i class="fa fa-paperclip"></i></a>' : "";
}
function Sl(h, u, M) {
  const C = M.app + "/" + M.model;
  return h + '<a href="' + window.url_prefix + "/detail/" + C + "/" + window.admin_escape(h) + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="' + C + '"></span></a>';
}
function hn(h) {
  return window.gettext ? window.gettext(h) : h;
}
function ed(h, u, M) {
  const C = "<button class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%' onclick='cancelTask(" + M.id + ")'>" + hn("Cancel") + "</button>";
  return h === "Failed" ? "<span class='bg-danger' style='display:block; margin:-5px; line-height:32px'>" + hn("failed") + "</span>" : h === "Waiting" ? hn("waiting") + "&nbsp;&nbsp;" + C : h === "Done" ? hn("done") : h === "Canceled" ? hn("canceled") : M.cancelable === "True" || M.cancelable === !0 ? h + "&nbsp;&nbsp;" + C : h;
}
function nd(h) {
  window.jQuery.ajax({
    url: h,
    type: "POST",
    error: window.ajaxerror || function() {
    }
  });
}
function rd(h, u, M) {
  if (typeof h > "u" || h === null) return "";
  const C = M.id, X = "class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%'";
  return M.name === "backup" ? "<a " + X + ' href="' + window.url_prefix + "/execute/logdownload/" + C + '/">' + hn("download") + "</a>&nbsp;<a " + X + ` onclick="deletebutton('` + window.url_prefix + "/execute/logdelete/" + C + `/')">` + hn("Delete") + "</a>" : "<a " + X + ' href="' + window.url_prefix + "/execute/logfrepple/" + C + '/">' + hn("view") + "</a>";
}
function id(h) {
  const u = window.interpolate ? window.interpolate(hn("You are about to cancel task %s"), [h]) : hn("You are about to cancel task") + " " + h;
  window.confirm(u) && window.jQuery.ajax({
    url: window.url_prefix + "/execute/cancel/" + h + "/",
    type: "POST",
    success: () => window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]),
    error: (M) => {
      M.status === 401 ? window.location.reload() : window.alert(M.responseText);
    }
  });
}
function od(h, u, M) {
  return '<a href="' + window.url_prefix + "/reportmanager/" + M.id + '/">' + h + '<span class="ps-2 fa fa-caret-right"></span></a><br>';
}
const Ll = {
  problem: () => ({ globals: { probfmt: Qf } }),
  demand: () => ({ globals: { delayfmt: Xf, plannedquantitycellattr: Zf } }),
  deliveryorder: () => ({ globals: { enddatecellattr: Jf } }),
  userlist: () => ({ globals: { grouplistformatter: Kf } }),
  commentlist: () => ({ globals: { attachment: td, objectfmt: Sl } }),
  follower: () => ({ globals: { objectfmt: Sl } }),
  execute: () => ({ globals: { status: ed, logbutton: rd, cancelTask: id, deletebutton: nd } }),
  reportlist: () => ({ globals: { reportlink: od, dont_show_related_objects_for_deletion: !0 } })
};
function ad(h) {
  return !!h && Object.prototype.hasOwnProperty.call(Ll, h);
}
function sd(h, u) {
  const M = Ll[h];
  return M ? M(u) : null;
}
const ld = { class: "row mt-3" }, ud = { class: "col" }, cd = { style: { position: "relative" } }, fd = { class: "col-auto d-flex ms-auto" }, dd = { key: 0 }, pd = ["data-pk", "data-model"], hd = { key: 1 }, gd = ["href"], md = {
  key: 0,
  class: "row"
}, _d = {
  id: "tabs",
  class: "col-auto form-inline ms-auto mb-1"
}, yd = { class: "nav nav-tabs" }, vd = ["href", "target", "onClick"], ql = {
  __name: "DetailHeader",
  props: {
    meta: { type: Object, required: !0 }
  },
  setup(h) {
    const u = h, M = zl(), C = fr(), X = _e(() => {
      const kt = se(u.meta.title || ""), Ot = se(u.meta.post_title || "");
      return kt && Ot ? `${kt}: ${Ot}` : Ot || kt || "";
    }), Q = _e(() => u.meta.help_url), E = _e(() => u.meta.tabs || []), F = _e(() => Array.isArray(u.meta.args) && u.meta.args.length > 0), R = _e(
      () => u.meta.model ? `${u.meta.model.app_label}.${u.meta.model.model_name}` : ""
    ), L = _e(() => u.meta.object_id || ""), D = _e(() => F.value && !!L.value && !!R.value), pt = _e(() => u.meta.following === !0), J = /* @__PURE__ */ new Set(["edit", "messages"]);
    function _t(kt) {
      return !(!kt || J.has(kt.name));
    }
    function ht(kt) {
      if (!kt) return null;
      try {
        const Ot = C.prefix || "";
        let et = kt;
        const qt = et.indexOf("?"), vt = qt >= 0 ? et.slice(qt) : "";
        et = qt >= 0 ? et.slice(0, qt) : et, Ot && et.startsWith(Ot) && (et = et.slice(Ot.length) || "/"), et.startsWith("/") || (et = "/" + et);
        const Lt = M.resolve(et);
        return !Lt || !Lt.matched || !Lt.matched.length ? null : et + vt;
      } catch {
        return null;
      }
    }
    function jt(kt, Ot) {
      if (!_t(Ot)) return;
      const et = ht(Ot.url);
      et && (kt.preventDefault(), M.push(et));
    }
    return (kt, Ot) => {
      const et = Zo("tooltip");
      return Qt(), Zt(wn, null, [
        It("div", ld, [
          It("div", ud, [
            It("h1", cd, [
              xn(He(X.value), 1),
              It("small", null, [
                Jo(kt.$slots, "filter"),
                Ot[0] || (Ot[0] = xn("   ", -1)),
                Ot[1] || (Ot[1] = It("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          It("div", fd, [
            D.value ? (Qt(), Zt("h1", dd, [
              me((Qt(), Zt("button", {
                class: "btn btn-sm btn-primary text-capitalize",
                "data-pk": L.value,
                "data-model": R.value,
                onclick: "window.follow && window.follow.get(event, this)",
                "data-bs-placement": "left"
              }, [
                xn(He(pt.value ? yt(se)(yt(Kt)("Following")) : yt(se)(yt(Kt)("Follow"))), 1)
              ], 8, pd)), [
                [et, yt(se)(yt(Kt)("Get a notification in your inbox when there is activity"))]
              ])
            ])) : be("", !0),
            Q.value ? (Qt(), Zt("h1", hd, [
              me((Qt(), Zt("a", {
                class: "ms-1",
                href: "/static/doc/" + Q.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...Ot[2] || (Ot[2] = [
                It("span", { class: "fa fa-question" }, null, -1)
              ])], 8, gd)), [
                [et, yt(se)(yt(Kt)("help"))]
              ])
            ])) : be("", !0)
          ])
        ]),
        E.value.length ? (Qt(), Zt("div", md, [
          It("div", _d, [
            It("ul", yd, [
              (Qt(!0), Zt(wn, null, El(E.value, (qt) => (Qt(), Zt("li", {
                key: qt.name,
                class: "nav-item"
              }, [
                It("a", {
                  class: Yo(["nav-link text-reset", { active: qt.active }]),
                  href: qt.url,
                  target: _t(qt) ? void 0 : "_self",
                  onClick: (vt) => jt(vt, qt)
                }, He(qt.label), 11, vd)
              ]))), 128))
            ])
          ])
        ])) : be("", !0)
      ], 64);
    };
  }
}, wd = {
  key: 0,
  id: "filterform"
}, bd = { class: "input-group d-inline-flex w-auto" }, xd = ["placeholder"], Md = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, kd = ["innerHTML"], Sd = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Cd = { class: "row" }, Ad = {
  id: "save_undo",
  class: "col-auto"
}, Ed = { class: "d-inline-block" }, $d = ["innerHTML"], Nd = { class: "d-inline-block" }, Td = ["innerHTML"], zd = ["value"], Rd = ["name"], Od = { class: "dropdown d-inline" }, Pd = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, Fd = {
  class: "dropdown-menu",
  id: "actionsul"
}, Ld = ["name", "onClick"], qd = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, Dd = { class: "d-inline-block" }, Bd = { class: "d-inline-block" }, Id = { class: "d-inline-block" }, jd = { style: { "text-align": "center" } }, Hd = {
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
  setup(h, { emit: u }) {
    const M = h, C = u, X = fr(), Q = ln(null), E = _e(() => M.meta.report || {}), F = _e(() => M.meta.preferences || {}), R = _e(() => E.value.variableheight !== !1), L = _e(
      () => !!E.value.height && (!R.value || !F.value.details || F.value.details === "bottom")
    ), D = _e(() => M.meta.permissions || {}), pt = _e(() => M.meta.actions || []), J = _e(() => {
      const $ = M.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys($).sort().map(
        (it) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${it}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${se(Kt("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let _t = null, ht = null;
    const jt = ln(!1);
    let kt = 0, Ot = 0, et = null;
    const qt = ln(null), vt = _e(() => !!(qt.value && qt.value.zoom));
    function Lt() {
      const $ = M.search && M.search.length > 0;
      return M.origin + ($ ? M.search + "&format=json" : "?format=json");
    }
    function Mt() {
      const $ = M.meta.colmodel || "";
      return $.trim() ? new Function("return [" + $ + "];")() : [];
    }
    function j() {
      var $;
      window.reportkey = M.meta.reportkey, Vo({
        timebuckets: M.meta.timebuckets || [],
        formatNumber: ($ = window.grid) == null ? void 0 : $.formatNumber
      }), Di(M.meta), window.initialfilter = M.meta.filters || void 0, window.default_sort = M.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const P of pt.value)
        try {
          window.actions[P.name] = new Function(P.function);
        } catch (it) {
          console.error("Invalid action function for", P.name, it);
        }
      if (M.meta.report_startdate && M.meta.report_enddate) {
        const P = (it) => new Date(String(it).replace(" ", "T"));
        window.horizonstart = P(M.meta.report_startdate), window.horizonend = P(M.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (E.value.isTreeView && Yf(M.meta.report_type) && (qt.value = Vf(M.meta.report_type, {
        prefix: X.prefix,
        t: Kt,
        d3: Ne,
        graph: bn
      }), qt.value && qt.value.globals && Object.assign(window, qt.value.globals)), ad(M.meta.spa_renderer)) {
        const P = sd(M.meta.spa_renderer, {
          prefix: X.prefix,
          t: Kt
        });
        P && P.globals && Object.assign(window, P.globals);
      }
    }
    function ft() {
      const $ = window.jQuery, P = E.value.editable && D.value.haschangeperm, it = E.value.editable && E.value.multiselect && !M.meta.is_popup && D.value.hasaddperm, bt = {
        url: Lt(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(mt) {
          try {
            mt && X.menuVersion != null && mt.setRequestHeader("X-Menu-Version", String(X.menuVersion));
          } catch {
          }
        },
        colModel: Mt(),
        rowNum: M.meta.pagesize,
        rowList: [
          `${M.meta.pagesize}:${M.meta.pagesize}`,
          `${5 * M.meta.pagesize}:${5 * M.meta.pagesize}`,
          `${10 * M.meta.pagesize}:${10 * M.meta.pagesize}`,
          `9999999:${Kt("All")}`
        ],
        autoencode: !0,
        pager: E.value.isTreeView ? null : "#gridpager",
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
          E.value.isTreeView && window.gantt && window.gantt.redraw && window.gantt.redraw(), window.grid.saveColumnConfiguration();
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
            for (const St of window.gridTooltipList)
              St && typeof St.dispose == "function" && St.dispose();
          window.gridTooltipList = [];
          for (const St of document.querySelectorAll("#grid td"))
            !St.hasAttribute("data-bs-toggle") && St.scrollWidth > St.clientWidth && (St.setAttribute("data-bs-toggle", "tooltip"), St.setAttribute("data-bs-title", St.textContent), St.setAttribute("data-bs-placement", "left"));
          const mt = document.querySelectorAll('#grid [data-bs-toggle="tooltip"]');
          window.gridTooltipList = [...mt].map(
            (St) => new window.bootstrap.Tooltip(St, {
              container: "body",
              trigger: "hover",
              delay: St.hasAttribute("data-bs-delay") ? JSON.parse(St.getAttribute("data-bs-delay")) : {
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
          mt.status === 200 ? ($("#curerror").html(Kt("Warning: no data found")), $("#grid").clearGridData()) : $("#curerror").html(Kt("Error") + ":&nbsp;" + mt.status + "&nbsp;" + mt.statusText);
        },
        loadComplete: function(mt) {
          try {
            mt && mt.meta && X.setReportMeta(M.origin, mt.meta);
          } catch {
          }
          try {
            mt && mt.preferences && (X.preferences = { ...X.preferences || {}, [M.meta.reportkey]: mt.preferences }, Di({ preferences: mt.preferences, favorites: mt.preferences.favorites || {} }));
          } catch {
          }
          try {
            X.syncMenu && X.syncMenu(mt);
          } catch {
          }
          M.meta.message_when_empty && ($("#grid_empty_message").remove(), mt.records === 0 && $(this).getGridParam("postData").filters === void 0 && $(this).parent().append(
            `<div id="grid_empty_message" style="text-align:center; margin-top:5em">${M.meta.message_when_empty}</div>`
          )), $("#curerror").html(""), qt.value && Ol(qt.value, mt), window.upload.restoreSelection(), C("grid-data", mt || null);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (mt) => {
              const St = mt.item[mt.cmName];
              return St == null || St === "";
            }
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (mt) => {
              const St = mt.item[mt.cmName];
              return St == null || St === "";
            }
          },
          isnull: {
            operand: "is null",
            text: "is null",
            filter: (mt) => {
              const St = mt.item[mt.cmName];
              return St == null || St === "";
            }
          }
        },
        height: E.value.height && (!R.value || !F.value.details || F.value.details === "bottom") ? F.value.height ? Math.max(150, F.value.height) : E.value.height : Math.max(150, $(window).height() - $("#grid").offset().top - (E.value.heightmargin || 85))
      };
      M.meta.is_popup ? bt.onSelectRow = window.grid.setSelectedRow : P ? (bt.cellEdit = !0, bt.cellsubmit = "clientArray", bt.editurl = M.origin, bt.afterEditCell = window.grid.afterEditCell, bt.beforeSaveCell = window.upload.select) : (bt.onSelectRow = null, bt.singleSelectClickMode = "toggle", bt.multiselect = !1), it && (bt.multiselect = !0, bt.multiboxonly = !1, bt.noCellSelection = !0, bt.onSelectRow = function() {
        const mt = $(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(mt.length), C("row-selected", mt);
      }, bt.onSelectAll = function(mt, St) {
        C("row-selected", St ? mt || [] : []);
      }, bt.formatCell = function(mt, St, ne, he, Bt) {
        return window.editrow = he, window.editcol = Bt, ne;
      }, bt.beforeSelectRow = Dt), M.meta.filters && (bt.postData = { filters: JSON.stringify(M.meta.filters) }), E.value.isTreeView && Object.assign(bt, {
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
      }), $("#grid").jqGrid(bt), E.value.frozenColumns > 0 && $("#grid").jqGrid("setFrozenColumns"), E.value.multiselect && !M.meta.is_popup && $("#cb_grid.cbox").click(window.grid.markAllRows), P && $("th").bindFirst("click", window.upload.validateSort);
      const Ht = $("#curfilter");
      window.grid.getFilterGroup($("#grid"), window.initialfilter, !0, Ht);
    }
    function Dt($, P) {
      const it = window.jQuery(this), bt = this.rows, Ht = it.jqGrid("getGridParam", "selrow");
      if (!P.shiftKey && !P.ctrlKey && !P.target.matches('[type="checkbox"]') && it.jqGrid("resetSelection"), !P.shiftKey || !Ht) return !0;
      const mt = bt.namedItem(Ht), St = bt.namedItem($), ne = it.jqGrid("getGridParam", "selarrrow"), he = mt.rowIndex, Bt = St.rowIndex;
      for (let Pt = Math.min(he, Bt); Pt <= Math.max(he, Bt); Pt++)
        Pt !== St.rowIndex ? window.jQuery.inArray(bt[Pt].id, ne) < 0 && it.jqGrid("setSelection", bt[Pt].id, !1) : window.jQuery.inArray(bt[Pt].id, ne) >= 0 && it.jqGrid("setSelection", bt[Pt].id, !1);
      return !0;
    }
    function K() {
      window.upload.save(M.saveCallback || void 0);
    }
    function $t() {
      window.upload.undo();
    }
    function Wt($) {
      window.jQuery("#actions").val($), window.jQuery("#actions1 span").text($), window.grid.runAction($);
    }
    function k() {
      window.grid.showCopy();
    }
    function U() {
      window.grid.showUpdate(M.origin);
    }
    function Z() {
      window.grid.showDelete(M.origin);
    }
    function S() {
      X.showTimeBuckets();
    }
    function W() {
      window.grid.showExport(!0, M.meta.scenario_permissions);
    }
    function st() {
      window.grid.showCustomize(!1);
    }
    function xt() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(0.5);
    }
    function Y() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function Ft() {
      window.import_show("", void 0, !0);
    }
    function Ut() {
      window.grid.resetFilter();
    }
    function Yt() {
      window.grid.showFilter();
    }
    function ee($) {
      window.grid.showFieldList($.target);
    }
    function At($) {
      window.grid.keyDownSearch($);
    }
    function le() {
      const $ = M.meta.model;
      $ && (window.location.href = `${X.prefix}/data/${$.app_label}/${$.model_name}/add/`);
    }
    function re() {
      const $ = window.jQuery, P = document.getElementById("content-main");
      P && (_t = new ResizeObserver(() => {
        $("#grid").setGridWidth($("#content-main").width());
      }), _t.observe(P), ht = () => {
        let it = $(window).height() - $("#grid").offset().top - 63;
        it < 150 && (it = 150), $("#grid").setGridWidth($("#content-main").width()), E.value.height || $("#grid").setGridHeight(it);
      }, $(window).bind("resize", ht));
    }
    function Nt($) {
      if (L.value) {
        jt.value = !0, kt = $.clientY, et = document.getElementById("content-main"), Ot = et ? et.getBoundingClientRect().height : 0;
        try {
          $.target.setPointerCapture($.pointerId);
        } catch {
        }
      }
    }
    function Vt($) {
      var bt;
      if (!jt.value || !et) return;
      const P = Math.max(150, Ot + ($.clientY - kt));
      et.style.height = P + "px";
      const it = (bt = window.jQuery) == null ? void 0 : bt.call(window, "#grid");
      it && typeof it.setGridHeight == "function" && it.setGridHeight(P - 52);
    }
    function gt() {
      var $, P;
      if (jt.value) {
        jt.value = !1, et = null;
        try {
          (P = ($ = window.grid) == null ? void 0 : $.saveColumnConfiguration) == null || P.call($);
        } catch {
        }
      }
    }
    function ct() {
      if (!D.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable()) return;
      const $ = window.jQuery;
      $("#content-main").on("dragover", function(P) {
        if (P.originalEvent.dataTransfer.types)
          for (const it of P.originalEvent.dataTransfer.types)
            it === "Files" && ($("#content-main").addClass("dropfile"), P.stopPropagation(), P.preventDefault());
      }).on("dragleave", function(P) {
        $("#content-main").removeClass("dropfile"), P.stopPropagation(), P.preventDefault();
      }).on("drop", function(P) {
        P.originalEvent.dataTransfer.files.length > 0 && (window.import_show("", void 0, !0, void 0, P.originalEvent.dataTransfer.files), P.preventDefault());
      });
    }
    return Xo(async () => {
      if (await Rr(), j(), ft(), qt.value && qt.value.init && qt.value.init(), qt.value && Q.value)
        try {
          na(qt.value, Q.value);
        } catch {
        }
      re(), ct(), window.addEventListener("pointermove", Vt), window.addEventListener("pointerup", gt), C("grid-ready");
    }), Bi(() => {
      const $ = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const P of window.gridTooltipList)
          P && typeof P.dispose == "function" && P.dispose();
        window.gridTooltipList = [];
      }
      try {
        ra(qt.value, Q.value);
      } catch {
      }
      qt.value = null, _t && (_t.disconnect(), _t = null), window.removeEventListener("pointermove", Vt), window.removeEventListener("pointerup", gt), ht && ($(window).unbind("resize", ht), ht = null);
      try {
        $("#grid").data("jqGrid") && $("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), ($, P) => {
      const it = Zo("tooltip");
      return Qt(), Zt("div", {
        ref_key: "rootEl",
        ref: Q
      }, [
        $l(ql, { meta: h.meta }, {
          filter: Nl(() => [
            P[3] || (P[3] = xn(" ", -1)),
            E.value.filterable ? (Qt(), Zt("span", wd, [
              P[1] || (P[1] = It("span", { id: "curfilter" }, null, -1)),
              P[2] || (P[2] = xn("   ", -1)),
              It("div", bd, [
                It("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: yt(Kt)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: ee,
                  onKeydown: At
                }, null, 40, xd),
                me((Qt(), Zt("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: Yt
                }, [...P[0] || (P[0] = [
                  It("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [it, yt(Kt)("Filter editor")]
                ]),
                me((Qt(), Zt("span", Md, [
                  It("span", { innerHTML: J.value }, null, 8, kd)
                ])), [
                  [it, yt(se)(yt(Kt)("Bookmark your favorite report configurations"))]
                ])
              ]),
              me((Qt(), Zt("div", Sd, [
                It("div", null, [
                  It("i", {
                    id: "resetfilter",
                    onClick: Ut,
                    class: "fa fa-times fs-6"
                  })
                ])
              ])), [
                [it, yt(se)(yt(Kt)("clear filters"))]
              ])
            ])) : be("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        It("div", Cd, [
          It("div", Ad, [
            !E.value.is_popup && E.value.editable && D.value.haschangeperm ? (Qt(), Zt(wn, { key: 0 }, [
              me((Qt(), Zt("span", Ed, [
                It("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: K,
                  innerHTML: yt(se)(yt(Kt)("Save"))
                }, null, 8, $d)
              ])), [
                [it, yt(se)(yt(Kt)("save changes"))]
              ]),
              me((Qt(), Zt("span", Nd, [
                It("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: $t,
                  innerHTML: yt(se)(yt(Kt)("Undo"))
                }, null, 8, Td)
              ])), [
                [it, yt(se)(yt(Kt)("undo changes"))]
              ]),
              pt.value.length ? (Qt(), Zt(wn, { key: 0 }, [
                pt.value.length === 1 ? (Qt(), Zt(wn, { key: 0 }, [
                  It("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: pt.value[0].name
                  }, null, 8, zd),
                  It("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "actions1",
                    name: pt.value[0].name
                  }, He(yt(se)(pt.value[0].label)), 9, Rd)
                ], 64)) : (Qt(), Zt(wn, { key: 1 }, [
                  P[4] || (P[4] = It("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  It("div", Od, [
                    It("button", Pd, [
                      It("span", null, He(yt(se)(yt(Kt)("select action"))), 1)
                    ]),
                    It("ul", Fd, [
                      (Qt(!0), Zt(wn, null, El(pt.value, (bt) => (Qt(), Zt("li", {
                        key: bt.name
                      }, [
                        It("a", {
                          class: "dropdown-item",
                          name: bt.name,
                          onClick: Ko((Ht) => Wt(bt.name), ["prevent"])
                        }, He(yt(se)(bt.label)), 9, Ld)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : be("", !0)
            ], 64)) : be("", !0)
          ]),
          It("div", qd, [
            D.value.hasaddperm ? me((Qt(), Zt("button", {
              key: 0,
              class: "btn btn-sm btn-primary me-1",
              onClick: le,
              "data-bs-placement": "top"
            }, [...P[5] || (P[5] = [
              It("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [it, yt(Kt)("Create new object")]
            ]) : be("", !0),
            me((Qt(), Zt("span", Dd, [
              D.value.hasaddperm && !E.value.is_popup && E.value.canDuplicate ? (Qt(), Zt("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "copy_selected",
                onClick: k,
                "data-bs-placement": "top"
              }, [...P[6] || (P[6] = [
                It("span", { class: "fa fa-copy" }, null, -1)
              ])])) : be("", !0)
            ])), [
              [it, yt(se)(yt(Kt)("Copy selected objects"))]
            ]),
            me((Qt(), Zt("span", Bd, [
              D.value.haschangeperm && !E.value.is_popup ? (Qt(), Zt("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                id: "edit_selected",
                disabled: "",
                onClick: U,
                "data-bs-placement": "top"
              }, [...P[7] || (P[7] = [
                It("span", { class: "fa fa-edit" }, null, -1)
              ])])) : be("", !0)
            ])), [
              [it, yt(Kt)("Update objects")]
            ]),
            me((Qt(), Zt("span", Id, [
              D.value.hasdeleteperm && !E.value.is_popup ? (Qt(), Zt("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                id: "delete_selected",
                disabled: "",
                "data-bs-placement": "top",
                onClick: Z
              }, [...P[8] || (P[8] = [
                It("span", { class: "fa fa-minus" }, null, -1)
              ])])) : be("", !0)
            ])), [
              [it, yt(se)(yt(Kt)("Delete selected objects"))]
            ]),
            E.value.hasTimeBuckets ? me((Qt(), Zt("button", {
              key: 1,
              class: "btn btn-sm btn-primary me-1",
              onClick: S,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...P[9] || (P[9] = [
              It("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [it, yt(se)(yt(Kt)("set time horizon"))]
            ]) : be("", !0),
            D.value.hasaddperm ? me((Qt(), Zt("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: Ft
            }, [...P[10] || (P[10] = [
              It("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [it, yt(se)(yt(Kt)("Import CSV or Excel file"))]
            ]) : be("", !0),
            me((Qt(), Zt("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: W,
              "data-bs-placement": "top"
            }, [...P[11] || (P[11] = [
              It("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [it, yt(se)(yt(Kt)("export as CSV or Excel file"))]
            ]),
            me((Qt(), Zt("button", {
              id: "customize",
              class: "btn btn-sm btn-primary me-1",
              onClick: st,
              "data-bs-placement": "top"
            }, [...P[12] || (P[12] = [
              It("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [it, yt(se)(yt(Kt)("customize"))]
            ]),
            vt.value ? (Qt(), Zt(wn, { key: 3 }, [
              me((Qt(), Zt("button", {
                id: "zoomin",
                class: "btn btn-sm btn-primary me-1",
                onClick: xt,
                "data-bs-placement": "top"
              }, [...P[13] || (P[13] = [
                It("span", { class: "fa fa-search-plus" }, null, -1)
              ])])), [
                [it, yt(se)(yt(Kt)("zoom in"))]
              ]),
              me((Qt(), Zt("button", {
                id: "zoomout",
                class: "btn btn-sm btn-primary me-1",
                onClick: Y,
                "data-bs-placement": "top"
              }, [...P[14] || (P[14] = [
                It("span", { class: "fa fa-search-minus" }, null, -1)
              ])])), [
                [it, yt(se)(yt(Kt)("zoom out"))]
              ])
            ], 64)) : be("", !0)
          ])
        ]),
        Jo($.$slots, "before-table"),
        P[15] || (P[15] = It("div", {
          class: "row",
          id: "main-row",
          style: { "text-align": "center" }
        }, [
          It("div", {
            id: "content-main",
            class: "col",
            style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
          }, [
            It("table", {
              id: "grid",
              class: "table table-striped",
              style: { "background-color": "white" }
            }),
            It("div", { id: "gridpager" })
          ])
        ], -1)),
        It("div", jd, [
          It("span", {
            id: "resize-handle",
            class: "fa fa-bars handle",
            style: Tl({ display: L.value ? "inline-block" : "none", touchAction: "none", cursor: "ns-resize" }),
            onPointerdown: Nt
          }, null, 36)
        ])
      ], 512);
    };
  }
}, Fe = {
  inventory: "var(--frepple-color-inventory, #8BBA00)",
  safetystock: "var(--frepple-color-safetystock, #FF0000)",
  consumed: "var(--frepple-color-consumed, #F6BD0F)",
  consumedConfirmed: "var(--frepple-color-consumed-confirmed, #7B5E08)",
  produced: "var(--frepple-color-produced, #2B95EC)",
  producedConfirmed: "var(--frepple-color-produced-confirmed, #113C5E)",
  backlog: "var(--frepple-color-backlog, #000000)"
};
function Ud({ prefix: h = "", t: u = (Q) => Q, mode: M = "table", d3: C = null, graph: X = null } = {}) {
  const Q = {}, E = {};
  let F = [], R = null, L = [], D = [], pt = M;
  function J(k, U, Z) {
    L = k || [], D = U || [], F = Z || [];
    for (const S in Q) delete Q[S];
    for (const S in E) delete E[S];
    for (let S = 0; S < L.length; S++)
      Q[S] = L[S].key, E[L[S].key] = S;
  }
  const _t = (k) => window.grid.formatNumber(k), ht = (k) => window.admin_escape(k);
  function jt(k, U, Z) {
    return `${h}/data/input/operationplanmaterial/buffer/${ht(k.buffer)}/?flowdate__gte=${U.colModel.startdate}&flowdate__lt=${U.colModel.enddate}` + (Z ? `&${Z}` : "") + "&noautofilter";
  }
  function kt(k) {
    return k.batch === void 0 || k.batch === "" ? "" : "&batch=" + ht(k.batch);
  }
  const Ot = {
    consumed: "quantity__lt=0",
    consumed_confirmed: "quantity__lt=0&operationplan__status__in=confirmed,approved,completed",
    consumed_proposed: "quantity__lt=0&operationplan__status=proposed",
    consumedMO: "quantity__lt=0&operationplan__type__in=MO,WO",
    consumedMO_confirmed: "quantity__lt=0&operationplan__status__in=confirmed,approved,completed&operationplan__type__in=MO,WO",
    consumedMO_proposed: "quantity__lt=0&operationplan__status=proposed&operationplan__type__in=MO,WO",
    consumedDO: "quantity__lt=0&operationplan__type=DO",
    consumedDO_confirmed: "quantity__lt=0&operationplan__status__in=confirmed,approved,completed&operationplan__type=DO",
    consumedDO_proposed: "quantity__lt=0&operationplan__status=proposed&operationplan__type=DO",
    produced: "quantity__gte=0",
    produced_confirmed: "quantity__gte=0&operationplan__status__in=confirmed,approved,completed",
    produced_proposed: "quantity__gte=0&operationplan__status=proposed",
    producedMO: "quantity__gte=0&noautofilter&operationplan__type__in=MO,WO",
    producedMO_confirmed: "quantity__gte=0&operationplan__status__in=confirmed,approved,completed&noautofilter&operationplan__type__in=MO,WO",
    producedMO_proposed: "quantity__gte=0&operationplan__status=proposed&noautofilter&operationplan__type__in=MO,WO",
    producedDO: "quantity__gte=0&noautofilter&operationplan__type=DO",
    producedDO_confirmed: "quantity__gte=0&operationplan__status__in=confirmed,approved,completed&noautofilter&operationplan__type=DO",
    producedDO_proposed: "quantity__gte=0&operationplan__status=proposed&noautofilter&operationplan__type=DO",
    producedPO: "quantity__gte=0&noautofilter&operationplan__type=PO",
    producedPO_confirmed: "quantity__gte=0&noautofilter&operationplan__type=PO&operationplan__status__in=confirmed,approved,completed",
    producedPO_proposed: "quantity__gte=0&noautofilter&operationplan__type=PO&operationplan__status=proposed"
  };
  function et(k, U, Z) {
    if (k === "consumedSO" || k === "consumedFcst") {
      const S = k === "consumedSO";
      return `${h}/data/input/deliveryorder/consumed/${ht(U.item)}/${ht(U.location)}/${Z.colModel.startdate}/${Z.colModel.enddate}/?noautofilter${kt(U)}&orders=${S ? "True" : "False"}`;
    }
    if (k.startsWith("work_in_progress_mo")) {
      let S = "";
      return k === "work_in_progress_mo_confirmed" ? S = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : k === "work_in_progress_mo_proposed" && (S = "&operationplan__status=proposed&noautofilter"), `${h}/data/input/manufacturingorder/operationplanmaterial/${ht(U.item)}/${ht(U.location)}/${Z.colModel.enddate}/?noautofilter${kt(U)}${S}`;
    }
    if (k.startsWith("on_order_po") || k === "proposed_ordering") {
      if (k === "proposed_ordering")
        return `${h}/data/input/purchaseorder/?noautofilter&item=${ht(U.item)}&location=${ht(U.location)}&startdate__lt=${Z.colModel.enddate}&startdate__gte=${Z.colModel.startdate}&status=proposed${kt(U)}`;
      let S = "";
      return k === "on_order_po_confirmed" ? S = "&operationplan__status__in=confirmed,approved,completed" : k === "on_order_po_proposed" && (S = "&operationplan__status=proposed"), `${h}/data/input/purchaseorder/operationplanmaterial/${ht(U.item)}/${ht(U.location)}/${Z.colModel.enddate}/?noautofilter${kt(U)}${S}`;
    }
    if (k.startsWith("in_transit_do")) {
      let S = "";
      return k === "in_transit_do_confirmed" ? S = "&operationplan__status__in=confirmed,approved,completed" : k === "in_transit_do_proposed" && (S = "&operationplan__status=proposed"), `${h}/data/input/distributionorder/operationplanmaterial/${ht(U.item)}/${ht(U.location)}/${Z.colModel.enddate}/?noautofilter${kt(U)}${S}`;
    }
    if (k === "open_orders" || k === "total_demand") {
      const S = k === "open_orders" ? "due__" : "demand__due__", W = Z.colModel.startdate;
      return `${h}/data/input/demand/?noautofilter&item=${ht(U.item)}&location=${ht(U.location)}&${S}gte=${W}&${S}${Z.colModel.enddate ? "lt" : "lte"}=${Z.colModel.enddate}${kt(U)}`;
    }
    if (k === "net_forecast")
      return `${h}/forecast/?noautofilter&item=${ht(U.item)}&location=${ht(U.location)}`;
    if (k === "order_backlog" || k === "forecast_backlog" || k === "total_backlog") {
      const S = k === "forecast_backlog" ? "orders=False&" : "";
      return `${h}/data/input/deliveryorder/?noautofilter&item=${ht(U.item)}&location=${ht(U.location)}&${S}duedate__lt=${Z.colModel.enddate}&enddate__gte=${Z.colModel.enddate}${kt(U)}`;
    }
    return Ot[k] ? jt(U, Z, Ot[k]) : null;
  }
  function qt(k, U, Z) {
    const S = k[E.startoh], W = k[E.safetystock];
    let st;
    S < 0 && !U.colModel.history ? st = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : S >= W || W === 0 || U.colModel.history ? st = "<div>" : st = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(S / W * 165) + ",0,0.2) 40%, rgba(255," + Math.round(S / W * 165) + ',0,0.2) 60%, white 100%)">';
    for (const xt in D) {
      const Y = Q[D[xt]];
      switch (Y) {
        case "startohdoc":
          U.colModel.history || (st += k[D[xt]]), st += "<br>";
          break;
        case "startoh":
          k[D[xt]] !== null && (S < 0 || !(S >= W || W === 0) ? st += '<span style="color: red; font-weight: bold">' + _t(k[D[xt]]) + "</span>" : st += _t(k[D[xt]])), st += "<br>";
          break;
        case "safetystock":
          k[D[xt]] !== null && (st += _t(k[D[xt]])), st += "<br>";
          break;
        case "color":
          U.colModel.history ? st += "<br>" : k[E.color] !== 0 ? st += _t(
            Z.is_ip_buffer === "True" ? k[E.color] : Math.abs(k[E.color])
          ) + (Z.is_ip_buffer === "True" ? " %" : " days " + (k[E.color] < 0 ? "early" : "late")) + "<br>" : st += "0" + (Z.is_ip_buffer === "True" ? " %" : "") + "<br>";
          break;
        default: {
          const Ft = L[D[xt]];
          if (U.colModel.history) {
            st += "<br>";
            break;
          }
          if (Ft && Ft.hidden) {
            st += "<br>";
            break;
          }
          const Ut = k[E[Y]];
          if (Ut !== 0 && Ut !== null && Ut !== void 0) {
            const Yt = et(Y, Z, U);
            st += _t(Ut) + (Yt ? vt(Yt) : "") + "<br>";
          } else st += "0<br>";
        }
      }
    }
    return st += "</div>", st;
  }
  function vt(k) {
    return `&nbsp;<a href="${k}"><span class='context cross fa fa-caret-right'></span></a>`;
  }
  function Lt(k, U = null) {
    U && (R = U);
    const Z = U || R, S = C;
    if (!S) return;
    const W = X;
    window.jQuery("#curerror").html("");
    const st = dr(Z), xt = !!st, Y = xt ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, Ft = xt ? st : null, Ut = xt ? pr(st, "#graph", "#graph") : { width: Xn(Z, "#grid_graph"), height: 80 }, Yt = Math.max(Ut.width - Y.left - Y.right, 0), ee = Ut.height - Y.top - Y.bottom, At = /* @__PURE__ */ new Set();
    for (const $ of D) At.add(L[$].key);
    const le = [];
    let re = 0;
    for (const $ in F)
      le.push(F[$].name), re = Math.max(F[$].name.length, re);
    const Nt = S.scale.ordinal().domain(le).rangeRoundBands([0, Yt], 0), Vt = Nt.rangeBand();
    !xt && pt === "graph" && W && W.header && W.header(Y.left, Nt);
    const gt = S.scale.linear().rangeRound([ee, 0]);
    (xt ? [Ft] : hr({ hostEl: Z, singleEl: st, single: xt })).forEach(($, P) => {
      window.jQuery($).html("");
      const it = S.select($).append("svg").attr("class", "graphcell").attr("width", Yt + Y.left + Y.right).attr("height", ee + Y.top + Y.bottom).append("g").attr("transform", "translate(" + Y.left + "," + Y.top + ")");
      let bt = 0, Ht = 0;
      const mt = [];
      for (const Bt in F) {
        const Pt = k.rows[P][F[Bt].name];
        mt.push({
          buffer: k.rows[P].buffer,
          bucket: Bt,
          startinv: Pt[E.startoh],
          startohdoc: Pt[E.startohdoc],
          safetystock: Pt[E.safetystock],
          consumed: Pt[E.consumed],
          consumed_proposed: Pt[E.consumed_proposed],
          consumed_confirmed: Pt[E.consumed_confirmed],
          consumedMO: Pt[E.consumedMO],
          consumedDO: Pt[E.consumedDO],
          consumedMO_confirmed: Pt[E.consumedMO_confirmed],
          consumedMO_proposed: Pt[E.consumedMO_proposed],
          consumedDO_confirmed: Pt[E.consumedDO_confirmed],
          consumedDO_proposed: Pt[E.consumedDO_proposed],
          consumedSO: Pt[E.consumedSO],
          consumedFcst: Pt[E.consumedFcst],
          produced: Pt[E.produced],
          produced_confirmed: Pt[E.produced_confirmed],
          produced_proposed: Pt[E.produced_proposed],
          producedMO: Pt[E.producedMO],
          producedDO: Pt[E.producedDO],
          producedPO: Pt[E.producedPO],
          producedMO_proposed: Pt[E.producedMO_proposed],
          producedDO_proposed: Pt[E.producedDO_proposed],
          producedPO_proposed: Pt[E.producedPO_proposed],
          producedMO_confirmed: Pt[E.producedMO_confirmed],
          producedDO_confirmed: Pt[E.producedDO_confirmed],
          producedPO_confirmed: Pt[E.producedPO_confirmed],
          endinv: Pt[E.endoh],
          total_in_progress: Pt[E.total_in_progress],
          work_in_progress_mo: Pt[E.work_in_progress_mo],
          on_order_po: Pt[E.on_order_po],
          in_transit_do: Pt[E.in_transit_do],
          total_demand: Pt[E.total_demand],
          total_backlog: Pt[E.total_backlog],
          reasons: Pt[E.reasons]
        });
        for (const Gt of D) {
          const ce = Q[Gt];
          if (ce === "startoh" || ce === "safetystock" || ce === "consumed" || ce === "produced" || ce === "endoh" || ce === "total_backlog") {
            const ye = Pt[Gt];
            ye < Ht && (Ht = ye), ye > bt && (bt = ye);
          }
        }
      }
      gt.domain([Ht, bt]);
      const St = gt(0);
      let ne;
      it.selectAll("g").data(mt).enter().append("g").attr("transform", (Bt) => "translate(" + Nt(F[Bt.bucket].name) + ",0)").each(function(Bt) {
        const Pt = S.select(this);
        if (Bt.produced > 0 && At.has("produced")) {
          ne = gt(Bt.produced);
          const Gt = gt(Bt.produced_confirmed);
          Bt.produced_confirmed > 0 && Pt.append("rect").attr("width", Vt / 2).attr("height", St - Gt).attr("x", Vt / 2).attr("y", Gt).style("fill", Fe.producedConfirmed), Bt.produced_proposed > 0 && Pt.append("rect").attr("width", Vt / 2).attr("height", Gt - ne).attr("x", Vt / 2).attr("y", ne).style("fill", Fe.produced);
        }
        if (Bt.consumed > 0 && At.has("consumed")) {
          ne = gt(Bt.consumed);
          const Gt = gt(Bt.consumed_confirmed);
          Bt.consumed_confirmed > 0 && Pt.append("rect").attr("width", Vt / 2).attr("height", St - Gt).attr("y", Gt).style("fill", Fe.consumedConfirmed), Bt.consumed_proposed > 0 && Pt.append("rect").attr("width", Vt / 2).attr("height", Gt - ne).attr("y", ne).style("fill", Fe.consumed);
        }
        Pt.append("rect").attr("height", ee).attr("width", Vt).attr(
          "fill-opacity",
          (Gt) => Gt.startinv >= 0 && (Gt.startinv >= Gt.safetystock || Gt.safetystock === 0) ? 0 : 0.2
        ).attr("fill", (Gt) => Gt.startinv < 0 ? "url(#gradient_0)" : Gt.startinv >= Gt.safetystock || Gt.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(Gt) {
          S.event.defaultPrevented || Gt.produced === 0 && Gt.consumed === 0 || (window.location = `${h}/data/input/operationplanmaterial/buffer/${ht(Gt.buffer)}/?noautofilter&flowdate__gte=${F[Gt.bucket].startdate}&flowdate__lt=${F[Gt.bucket].enddate}`, S.event.stopPropagation());
        }).on("mouseenter", function(Gt) {
          const ce = j(Gt, F[Gt.bucket]);
          W && W.showTooltip && W.showTooltip(ce);
        }).on("mouseleave", () => W && W.hideTooltip()).on("mousemove", () => W && W.moveTooltip());
      }), Mt(it, mt, At, "total_backlog", "total_backlog", Fe.backlog, Nt, gt, Vt), Mt(it, mt, At, "safetystock", "safetystock", Fe.safetystock, Nt, gt, Vt), At.has("startoh") ? Mt(it, mt, At, "startoh", "startinv", Fe.inventory, Nt, gt, Vt) : At.has("endoh") && Mt(it, mt, At, "endoh", "endinv", Fe.inventory, Nt, gt, Vt);
      const he = S.svg.axis().scale(gt).orient("left").tickFormat(S.format("s"));
      if (!xt && W && W.miniAxis)
        it.append("g").attr("class", "miniaxis").call(W.miniAxis.bind(he));
      else {
        it.append("g").attr("class", "y axis").call(he), Ht < 0 && bt > 0 && it.append("line").attr("x1", 0).attr("x2", Yt).attr("y1", gt(0)).attr("y2", gt(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
        const Bt = Math.ceil(F.length / Yt * re * 10) || 1, Pt = [];
        for (const Me in F) Me % Bt === 0 && Pt.push(F[Me].name);
        const Gt = S.svg.axis().scale(Nt).tickValues(Pt).orient("bottom");
        it.append("g").attr("class", "x axis").attr("transform", "translate(0," + ee + ")").call(Gt);
        const ce = [];
        D.includes(parseInt(E.startoh)) ? ce.push([u("start inventory"), Fe.inventory]) : D.includes(parseInt(E.endoh)) && ce.push([u("end inventory"), Fe.inventory]), D.includes(parseInt(E.safetystock)) && ce.push([u("safety stock"), Fe.safetystock]), ce.push([u("consumed"), Fe.consumed]), ce.push([u("consumed confirmed"), Fe.consumedConfirmed]), ce.push([u("produced"), Fe.produced]), ce.push([u("produced confirmed"), Fe.producedConfirmed]), D.includes(parseInt(E.total_backlog)) && ce.push([u("total backlog"), Fe.backlog]);
        const ye = it.append("g");
        let Ze = 0;
        for (const Me of ce)
          ye.append("rect").attr("x", Yt + 82).attr("width", 18).attr("height", 18).style("fill", Me[1]).attr("transform", "translate(0," + (Ze * 20 + 10) + ")"), ye.append("text").attr("x", Yt + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Me[0]).attr("transform", "translate(0," + (Ze * 20 + 10) + ")"), ++Ze;
      }
    });
  }
  function Mt(k, U, Z, S, W, st, xt, Y, Ft) {
    if (!Z.has(S)) return;
    const Ut = C;
    if (!Ut) return;
    const Yt = Ut.svg.line().x((ee) => xt(F[ee.bucket].name) + Ft / 2).y((ee) => Y(ee[W]));
    k.append("svg:path").attr("class", "graphline").attr("stroke", st).attr("d", Yt(U));
  }
  function j(k, U) {
    const Z = _t;
    if (U.history)
      return '<div style="text-align:center; font-style:italic">' + u("Archived") + " " + U.name + "</div><table><tr><td>" + u("start inventory") + '</td><td class="text-end">' + Z(k.startinv) + "</td></tr><tr><td>" + u("safety stock") + '</td><td class="text-end">' + Z(k.safetystock) + "</td></tr></table>";
    let S = '<div style="text-align:center; font-weight:bold">' + U.name + "</div><table><tr><td>" + u("start inventory days of cover") + '</td><td class="text-end">' + k.startohdoc + " " + u("days") + "</td></tr><tr><td>" + u("start inventory") + '</td><td class="text-end">' + Z(k.startinv);
    const W = [
      ["produced by PO confirmed", k.producedPO_confirmed, "+"],
      ["produced by PO proposed", k.producedPO_proposed, "+"],
      ["produced by MO confirmed", k.producedMO_confirmed, "+"],
      ["produced by MO proposed", k.producedMO_proposed, "+"],
      ["produced by DO confirmed", k.producedDO_confirmed, "+"],
      ["produced by DO proposed", k.producedDO_proposed, "+"],
      ["consumed by MO confirmed", k.consumedMO_confirmed, "-"],
      ["consumed by MO proposed", k.consumedMO_proposed, "-"],
      ["consumed by SO", k.consumedSO, "-"],
      ["consumed by Fcst", k.consumedFcst, "-"],
      ["consumed by DO confirmed", k.consumedDO_confirmed, "-"],
      ["consumed by DO proposed", k.consumedDO_proposed, "-"]
    ];
    for (const [st, xt, Y] of W)
      xt && (S += `</td></tr><tr><td>${u(st)}</td><td class="text-end">${Y} ${Z(xt)}`);
    if (S += "</td></tr><tr><td>" + u("end inventory") + '</td><td class="text-end">= ' + Z(k.startinv + k.produced - k.consumed), k.safetystock && (S += "</td></tr><tr><td>" + u("safety stock") + '</td><td class="text-end">' + Z(k.safetystock)), k.total_in_progress && (S += "</td></tr><tr><td>" + u("total in progress") + '</td><td class="text-end">' + Z(k.total_in_progress)), k.work_in_progress_mo && (S += "</td></tr><tr><td>" + u("work in progress MO") + '</td><td class="text-end">' + Z(k.work_in_progress_mo)), k.on_order_po && (S += "</td></tr><tr><td>" + u("on order PO") + '</td><td class="text-end">' + Z(k.on_order_po)), k.in_transit_do && (S += "</td></tr><tr><td>" + u("in transit DO") + '</td><td class="text-end">' + Z(k.in_transit_do)), k.total_demand && (S += "</td></tr><tr><td>" + u("total demand") + '</td><td class="text-end">' + Z(k.total_demand)), k.total_backlog && (S += "</td></tr><tr><td>" + u("total backlog") + '</td><td class="text-end">' + Z(k.total_backlog)), S += "</td></tr></table>", k.reasons) {
      S += '<div style="text-align:center; font-weight:bold">' + u("constraints") + '</div><table style="white-space:nowrap">';
      for (const st of k.reasons) S += "<tr><td>" + st[0] + "</td><td>" + st[1] + "</td></tr>";
      S += "</table>";
    }
    return S;
  }
  function ft(k, U) {
    R = k || null, U && Lt(U, k);
  }
  function Dt(k) {
    k && Lt(k, R);
  }
  function K(k) {
    try {
      zn(k || R);
    } catch {
    }
    R = null;
  }
  function $t(k) {
    pt = k || "table";
  }
  function Wt(k) {
    if (typeof window > "u" || !window.jQuery) return null;
    const U = window.jQuery;
    let S = U(window).height() - U(k).offset().top - D.length * 21 - 145;
    return S > 350 ? S = 350 : S < 200 && (S = 200), { width: U(window).width() - 60, height: S };
  }
  return { init: J, setMode: $t, crosses: qt, mount: ft, update: Dt, destroy: K, singleSize: Wt, id_by_field: E, field_by_id: Q };
}
function Gd({ prefix: h = "", t: u = (E) => E, dateStyleWithHours: M = !1, mode: C = "table", d3: X = null, graph: Q = null } = {}) {
  let E = [], F = [], R = {}, L = null, D = C;
  function pt(Mt, j, ft) {
    F = j || [], E = ft || [], R = {};
    for (const Dt of F) R[Dt] = 0;
  }
  function J(Mt) {
    D = Mt || "table";
  }
  const _t = (Mt) => window.grid.formatNumber(Mt), ht = (Mt) => window.admin_escape(Mt), jt = () => M;
  function kt(Mt, j, ft) {
    let Dt = "";
    for (const K in F)
      switch (F[K]) {
        case 3:
          if (Mt[3] != 0) {
            const Wt = ft.type, U = typeof Wt < "u" && String(Wt).includes("bucket") ? "&operationplan__startdate__gte=" : jt() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
            Dt += _t(Mt[3]) + `<a href="${h}/data/input/operationplanresource/resource/${ht(ft.resource)}/?noautofilter&operationplan__startdate__lt=` + j.colModel.enddate + U + j.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else Dt += "0<br>";
          break;
        case 4:
          Mt[4] > 95 ? Dt += '<span class="highutil">' + Mt[4] + "%</span><br>" : Dt += Mt[4] + "%<br>";
          break;
        default:
          Dt += _t(Mt[F[K]]) + "<br>";
      }
    return Dt;
  }
  function Ot(Mt, j = null) {
    j && (L = j);
    const ft = j || L, Dt = X;
    if (!Dt) return;
    const K = Q, $t = window.jQuery;
    $t("#curerror").html("");
    const Wt = dr(ft), k = !!Wt, U = k ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, Z = k ? pr(Wt, "#graph", "#graph") : { width: Xn(ft, "#grid_graph"), height: 80 }, S = Math.max(Z.width - U.left - U.right, 0), W = Z.height - U.top - U.bottom, st = [];
    let xt = 0;
    for (const ee in E)
      st.push(E[ee].name), xt = Math.max(E[ee].name.length, xt);
    const Y = Dt.scale.ordinal().domain(st).rangeRoundBands([0, S], 0), Ft = Y.rangeBand();
    !k && D === "graph" && K && K.header && K.header(U.left, Y);
    const Ut = Dt.scale.linear().rangeRound([W, 0]);
    hr({ hostEl: ft, singleEl: Wt, single: k }).forEach((ee, At) => {
      $t(ee).html("");
      const le = Dt.select(ee).append("svg").attr("class", "graphcell").attr("width", S + U.left + U.right).attr("height", W + U.top + U.bottom).append("g").attr("transform", "translate(" + U.left + "," + U.top + ")");
      let re = 0;
      const Nt = [], Vt = [];
      for (const ct in E) {
        const $ = Mt.rows[At][E[ct].name];
        Nt.push({
          resource: Mt.rows[At].resource,
          type: Mt.rows[At].type,
          bucket: ct,
          available: $[0],
          unavailable: $[1],
          setup: $[2],
          load: $[3],
          perc: $[4],
          load_confirmed: $[5]
        }), 1 in R ? ($[0] + $[1] > re && (re = $[0] + $[1]), $[1] + $[2] + $[3] > re && (re = $[1] + $[2] + $[3])) : ($[0] > re && (re = $[0]), $[2] + $[3] > re && (re = $[2] + $[3]));
      }
      if (Ut.domain([0, re]), le.selectAll("g").data(Nt).enter().append("g").attr("transform", (ct) => "translate(" + Y(E[ct.bucket].name) + ",0)").each(function(ct) {
        const $ = Dt.select(this);
        let P = 0, it = 0, bt = ct.load, Ht = ct.available - ct.setup - bt, mt = 0;
        if (Ht < 0 && (mt = -Ht, Ht = 0, bt = ct.available - ct.setup), ct.unavailable > 0 && 1 in R && (P = it + ct.unavailable, $.append("rect").attr("width", Ft).attr("y", Ut(P)).attr("height", Ut(it) - Ut(P)).style("fill", "var(--frepple-color-capacity-unavailable, #F6BD0F)"), it = P), ct.setup > 0 && 2 in R && (P = it + ct.setup, $.append("rect").attr("width", Ft).attr("y", Ut(P)).attr("height", Ut(it) - Ut(P)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), it = P), ct.load_confirmed > 0 && 5 in R && (P = it + ct.load_confirmed, $.append("rect").attr("width", Ft).attr("y", Ut(P)).attr("height", Ut(it) - Ut(P)).style("fill", "var(--frepple-color-capacity-confirmed, #113C5E)"), it = P), bt > 0 && 3 in R && (P = it + bt, 5 in R && (P -= ct.load_confirmed), $.append("rect").attr("width", Ft).attr("y", Ut(P)).attr("height", Ut(it) - Ut(P)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), it = P), mt > 0 && (P = it + mt, $.append("rect").attr("width", Ft).attr("y", Ut(P)).attr("height", Ut(it) - Ut(P)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in R) {
          const St = 1 in R ? ct.available + ct.unavailable : ct.available;
          Vt.push([Y(E[ct.bucket].name), Ut(St)]), Vt.push([Y(E[ct.bucket].name) + Ft, Ut(St)]);
        }
        $.append("rect").attr("height", W).attr("width", Ft).attr("fill-opacity", 0).on("click", function(St) {
          if (Dt.event.defaultPrevented || St.load + St.setup == 0) return;
          Dt.select("#tooltip").style("display", "none");
          const ne = St.type, he = typeof ne < "u" && String(ne).includes("bucket");
          window.location = `${h}/data/input/operationplanresource/resource/${ht(St.resource)}/?noautofilter&operationplan__startdate__lt=${E[St.bucket].enddate}` + (he ? "&operationplan__startdate__gte=" : jt() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + E[St.bucket].startdate, Dt.event.stopPropagation();
        }).on("mouseenter", function(St) {
          K && K.showTooltip && K.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + E[St.bucket].name + "&nbsp;" + St.perc + "%</div><table><tr><td>" + an(u("available")) + '</td><td style="text-align:center">' + _t(St.available) + "</td></tr><tr><td>" + an(u("unavailable")) + '</td><td style="text-align:center">' + _t(St.unavailable) + "</td></tr><tr><td>" + an(u("setup")) + '</td><td style="text-align:center">' + _t(St.setup) + "</td></tr><tr><td>" + an(u("load")) + '</td><td style="text-align:center">' + _t(St.load) + "</td></tr><tr><td>" + an(u("load confirmed")) + '</td><td style="text-align:center">' + _t(St.load_confirmed) + "</td></tr></table>"
          );
        }).on("mouseleave", () => K && K.hideTooltip()).on("mousemove", () => K && K.moveTooltip());
      }), 0 in R) {
        const ct = Dt.svg.line().x(($) => $[0]).y(($) => $[1]);
        le.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", ct(Vt));
      }
      const gt = Dt.svg.axis().scale(Ut).orient("left").tickFormat(Dt.format("s"));
      if (!k)
        K && K.miniAxis && le.append("g").attr("class", "miniaxis").call(K.miniAxis.bind(gt));
      else {
        le.append("g").attr("class", "y axis").call(gt);
        const ct = Math.ceil(E.length / S * xt * 10) || 1, $ = [];
        for (const mt in E) mt % ct === 0 && $.push(E[mt].name);
        const P = Dt.svg.axis().scale(Y).tickValues($).orient("bottom");
        le.append("g").attr("class", "x axis").attr("transform", "translate(0," + W + ")").call(P);
        const it = le.append("g"), bt = [
          [an(u("available")), "var(--frepple-color-capacity-available, #8BBA00)", 0],
          [an(u("unavailable")), "var(--frepple-color-capacity-unavailable, #F6BD0F)", 1],
          [an(u("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
          [an(u("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
          [an(u("load confirmed")), "var(--frepple-color-capacity-confirmed, #113C5E)", 4],
          [an(u("overload")), "var(--frepple-color-capacity-overload, #FF0000)", -2]
        ];
        let Ht = 0;
        for (const mt of bt)
          mt[2] !== -1 && (mt[2] >= 0 && !(mt[2] in R) || (it.append("rect").attr("x", S + 82).attr("width", 18).attr("height", 18).style("fill", mt[1]).attr("transform", "translate(0," + (Ht * 20 + 10) + ")"), it.append("text").attr("x", S + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(mt[0]).attr("transform", "translate(0," + (Ht * 20 + 10) + ")"), Ht += 1));
      }
    });
  }
  function et(Mt, j) {
    L = Mt || null, j && Ot(j, Mt);
  }
  function qt(Mt) {
    Mt && Ot(Mt, L);
  }
  function vt(Mt) {
    try {
      zn(Mt || L);
    } catch {
    }
    L = null;
  }
  function Lt() {
    if (typeof window > "u" || !window.jQuery) return null;
    const Mt = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: Mt > 800 || Mt < 550 ? 360 : Mt - 450
    };
  }
  return { init: pt, setMode: J, crosses: kt, mount: et, update: qt, destroy: vt, singleSize: Lt };
}
function an(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
function Wd({ prefix: h = "", t: u = (Q) => Q, mode: M = "table", d3: C = null, graph: X = null } = {}) {
  let Q = [], E = null, F = [], R = {}, L = M;
  function D(vt, Lt, Mt) {
    F = Lt || [], Q = Mt || [], R = {};
    for (const j of F) R[j] = 0;
  }
  const pt = (vt) => window.grid.formatNumber(vt), J = (vt) => window.admin_escape(vt);
  function _t(vt, Lt, Mt) {
    let j = "";
    for (const ft in F)
      switch (F[ft]) {
        case 0:
          vt[F[ft]] != 0 ? j += pt(vt[F[ft]]) + `<a href="${h}/data/input/demand/?noautofilter&due__gte=` + Lt.colModel.startdate + "&due__lt=" + Lt.colModel.enddate + "&item__name__ico=" + J(Mt.item) + "&status__in=" + J("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : j += "0<br>";
          break;
        case 2:
          vt[F[ft]] != 0 ? j += pt(vt[F[ft]]) + `<a href="${h}/data/input/demand/?noautofilter&deliverydate__gte=` + Lt.colModel.enddate + "&due__lt=" + Lt.colModel.enddate + "&item__name__ico=" + J(Mt.item) + "&status__in=" + J("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : j += "0<br>";
          break;
        default:
          j += pt(vt[F[ft]]) + "<br>";
      }
    return j;
  }
  function ht(vt, Lt = null) {
    Lt && (E = Lt);
    const Mt = Lt || E, j = C;
    if (!j) return;
    const ft = X, Dt = window.jQuery;
    Dt("#curerror").html("");
    const K = dr(Mt), $t = !!K, Wt = $t ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, k = $t ? pr(K, "#graph", "#graph") : { width: Xn(Mt, "#grid_graph"), height: 80 }, U = Math.max(k.width - Wt.left - Wt.right, 0), Z = k.height - Wt.top - Wt.bottom, S = [];
    let W = 0;
    for (const Ut in Q)
      S.push(Q[Ut].name), W = Math.max(Q[Ut].name.length, W);
    const st = j.scale.ordinal().domain(S).rangeRoundBands([0, U], 0), xt = st.rangeBand();
    !$t && L === "graph" && ft && ft.header && ft.header(Wt.left, st);
    const Y = j.scale.linear().rangeRound([Z, 0]);
    hr({ hostEl: Mt, singleEl: K, single: $t }).forEach((Ut, Yt) => {
      Dt(Ut).html("");
      const ee = j.select(Ut).append("svg").attr("class", "graphcell").attr("width", U + Wt.left + Wt.right).attr("height", Z + Wt.top + Wt.bottom).append("g").attr("transform", "translate(" + Wt.left + "," + Wt.top + ")");
      let At = 0, le = 0;
      const re = [];
      for (const gt in Q) {
        const ct = vt.rows[Yt][Q[gt].name];
        re.push({
          item: vt.rows[Yt].item,
          bucket: gt,
          demand: ct[0],
          supply: ct[1],
          backlog: ct[2],
          reasons: ct[3]
        }), ct[2] < le && 2 in R && (le = ct[2]), ct[0] > At && 0 in R && (At = ct[0]), ct[1] > At && 1 in R && (At = ct[1]), ct[2] > At && 2 in R && (At = ct[2]);
      }
      Y.domain([le, At]);
      const Nt = Y(0);
      if (ee.selectAll("g").data(re).enter().append("g").attr("transform", (gt) => "translate(" + st(Q[gt.bucket].name) + ",0)").each(function(gt) {
        const ct = j.select(this);
        gt.demand > 0 && 0 in R && ct.append("rect").attr("width", xt / 2).attr("height", Nt - Y(gt.demand)).attr("x", xt / 2).attr("y", Y(gt.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), gt.supply > 0 && 1 in R && ct.append("rect").attr("width", xt / 2).attr("height", Nt - Y(gt.supply)).attr("y", Y(gt.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), ct.append("rect").attr("height", Z).attr("width", xt).attr("fill-opacity", 0).on("click", function($) {
          j.event.defaultPrevented || $.demand == 0 && $.backlog == 0 || (j.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/demand/?noautofilter&deliverydate__gte=${Q[$.bucket].startdate}&due__lt=${Q[$.bucket].enddate}&item__name=${J($.item)}&status__in=open,quote`, j.event.stopPropagation());
        }).on("mouseenter", function($) {
          let P = '<div style="text-align:center; font-weight:bold">' + Q[$.bucket].name + "</div><table><tr><td>" + Vn(u("sales orders")) + '</td><td style="text-align:center">' + pt($.demand) + "</td></tr><tr><td>" + Vn(u("supply")) + '</td><td style="text-align:center">' + pt($.supply) + "</td></tr><tr><td>" + Vn(u("backlog")) + '</td><td style="text-align:center">' + pt($.backlog) + "</td></tr></table>";
          if ($.reasons) {
            P += '<div style="text-align:center; font-weight:bold">' + Vn(u("constraints")) + '</div><table style="white-space:nowrap">';
            for (const it of $.reasons) P += "<tr><td>" + it[0] + "</td><td>" + it[1] + "</td></tr>";
            P += "</table>";
          }
          ft && ft.showTooltip(P);
        }).on("mouseleave", () => ft && ft.hideTooltip()).on("mousemove", () => ft && ft.moveTooltip());
      }), 2 in R) {
        const gt = j.svg.line().x((ct) => st(Q[ct.bucket].name) + xt / 2).y((ct) => Y(ct.backlog));
        ee.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", gt(re));
      }
      const Vt = j.svg.axis().scale(Y).orient("left").tickFormat(j.format("s"));
      if (!$t && ft && ft.miniAxis)
        ee.append("g").attr("class", "miniaxis").call(ft.miniAxis.bind(Vt));
      else {
        ee.append("g").attr("class", "y axis").call(Vt);
        const gt = Math.ceil(Q.length / U * W * 10) || 1, ct = [];
        for (const Ht in Q) Ht % gt === 0 && ct.push(Q[Ht].name);
        const $ = j.svg.axis().scale(st).tickValues(ct).orient("bottom");
        ee.append("g").attr("class", "x axis").attr("transform", "translate(0," + Z + ")").call($);
        const P = ee.append("g"), it = [
          [1, Vn(u("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
          [2, Vn(u("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [3, Vn(u("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let bt = 0;
        for (const Ht of it)
          Ht[0] in R && (P.append("rect").attr("x", U + 82).attr("width", 18).attr("height", 18).style("fill", Ht[2]).attr("transform", "translate(0," + (bt * 20 + 10) + ")"), P.append("text").attr("x", U + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Ht[1]).attr("transform", "translate(0," + (bt * 20 + 10) + ")"), bt += 1);
      }
    });
  }
  function jt(vt, Lt) {
    E = vt || null, Lt && ht(Lt, vt);
  }
  function kt(vt) {
    vt && ht(vt, E);
  }
  function Ot(vt) {
    try {
      zn(vt || E);
    } catch {
    }
    E = null;
  }
  function et(vt) {
    L = vt || "table";
  }
  function qt() {
    if (typeof window > "u" || !window.jQuery) return null;
    const vt = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: vt > 800 || vt < 550 ? 360 : vt - 450
    };
  }
  return { init: D, setMode: et, crosses: _t, mount: jt, update: kt, destroy: Ot, singleSize: qt };
}
function Vn(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
function Yd({ prefix: h = "", t: u = (Q) => Q, mode: M = "table", d3: C = null, graph: X = null } = {}) {
  let Q = [], E = null, F = [], R = {}, L = M;
  function D(vt, Lt, Mt) {
    F = Lt || [], Q = Mt || [], R = {};
    for (const j of F) R[j] = 0;
  }
  const pt = (vt) => window.grid.formatNumber(vt), J = (vt) => window.admin_escape(vt);
  function _t(vt, Lt, Mt) {
    let j = "";
    for (const ft in F)
      switch (F[ft]) {
        case 1:
          vt[F[ft]] != 0 ? j += pt(vt[F[ft]]) + `<a href="${h}/data/input/demand/?noautofilter&due__gte=` + Lt.colModel.startdate + "&due__lt=" + Lt.colModel.enddate + "&item__name=" + J(Mt.item) + "&status_in=" + J("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : j += "0<br>";
          break;
        case 4:
          vt[F[ft]] != 0 ? j += pt(vt[F[ft]]) + `<a href="${h}/data/input/demand/?noautofilter&item__name=` + J(Mt.item) + "&deliverydate__gte=" + Lt.colModel.enddate + "&due__lt=" + Lt.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : j += "0<br>";
          break;
        default:
          j += pt(vt[F[ft]]) + "<br>";
      }
    return j;
  }
  function ht(vt, Lt = null) {
    Lt && (E = Lt);
    const Mt = Lt || E, j = C;
    if (!j) return;
    const ft = X, Dt = window.jQuery;
    Dt("#curerror").html("");
    const K = dr(Mt), $t = !!K, Wt = $t ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, k = $t ? pr(K, "#graph", "#graph") : { width: Xn(Mt, "#grid_graph"), height: 80 }, U = Math.max(k.width - Wt.left - Wt.right, 0), Z = k.height - Wt.top - Wt.bottom, S = [];
    let W = 0;
    for (const Ut in Q)
      S.push(Q[Ut].name), W = Math.max(Q[Ut].name.length, W);
    const st = j.scale.ordinal().domain(S).rangeRoundBands([0, U], 0), xt = st.rangeBand();
    !$t && L === "graph" && ft && ft.header && ft.header(Wt.left, st);
    const Y = j.scale.linear().rangeRound([Z, 0]);
    hr({ hostEl: Mt, singleEl: K, single: $t }).forEach((Ut, Yt) => {
      Dt(Ut).html("");
      const ee = j.select(Ut).append("svg").attr("class", "graphcell").attr("width", U + Wt.left + Wt.right).attr("height", Z + Wt.top + Wt.bottom).append("g").attr("transform", "translate(" + Wt.left + "," + Wt.top + ")");
      let At = 0, le = 0;
      const re = [];
      for (const gt in Q) {
        const ct = vt.rows[Yt][Q[gt].name];
        re.push({
          item: vt.rows[Yt].item,
          bucket: gt,
          forecast: ct[0],
          orders: ct[1],
          demand: ct[2],
          supply: ct[3],
          backlog_o: ct[4],
          backlog_f: ct[5],
          backlog: ct[6],
          reasons: ct[7]
        }), ct[6] < le && 6 in R && (le = ct[6]), ct[2] > At && 2 in R && (At = ct[2]), ct[3] > At && 3 in R && (At = ct[3]), ct[6] > At && 6 in R && (At = ct[6]);
      }
      Y.domain([le, At]);
      const Nt = Y(0);
      if (ee.selectAll("g").data(re).enter().append("g").attr("transform", (gt) => "translate(" + st(Q[gt.bucket].name) + ",0)").on("click", function(gt) {
        j.event.defaultPrevented || gt.orders == 0 && gt.backlog_o == 0 || (j.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/demand/?noautofilter&item__name=${J(gt.item)}&deliverydate__gte=${Q[gt.bucket].startdate}&due__lt=${Q[gt.bucket].enddate}&status__in=open,quote`, j.event.stopPropagation());
      }).each(function(gt) {
        const ct = j.select(this);
        gt.demand > 0 && 2 in R && ct.append("rect").attr("width", xt / 2).attr("height", Nt - Y(gt.demand)).attr("x", xt / 2).attr("y", Y(gt.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), gt.supply > 0 && 3 in R && ct.append("rect").attr("width", xt / 2).attr("height", Nt - Y(gt.supply)).attr("y", Y(gt.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), ct.append("rect").attr("height", Z).attr("width", xt).attr("fill-opacity", 0).on("mouseenter", function() {
          let $ = '<div style="text-align:center; font-weight:bold">' + Q[gt.bucket].name + "</div><table>";
          if (gt.forecast != 0 && ($ += "<tr><td>" + sn(u("net forecast")) + '</td><td style="text-align:center">' + pt(gt.forecast) + "</td></tr>"), gt.orders != 0 && ($ += "<tr><td>" + sn(u("sales orders")) + '</td><td style="text-align:center">' + pt(gt.orders) + "</td></tr>"), gt.demand == 0 && ($ += "<tr><td>" + sn(u("demand")) + '</td><td style="text-align:center">0</td></tr>'), $ += "</td></tr><tr><td>" + sn(u("supply")) + '</td><td style="text-align:center">' + pt(gt.supply) + "</td></tr>", gt.backlog_o != 0 && ($ += "<tr><td>" + sn(u("sales order backlog")) + '</td><td style="text-align:center">' + pt(gt.backlog_o) + "</td></tr>"), gt.backlog_f != 0 && ($ += "<tr><td>" + sn(u("forecast backlog")) + '</td><td style="text-align:center">' + pt(gt.backlog_f) + "</td></tr>"), gt.backlog == 0 && ($ += "<tr><td>" + sn(u("backlog")) + '</td><td style="text-align:center">0</td></tr>'), $ += "</table>", gt.reasons) {
            $ += '<div style="text-align:center; font-weight:bold">' + sn(u("constraints")) + '</div><table style="white-space:nowrap">';
            for (const P of gt.reasons) $ += "<tr><td>" + P[0] + "</td><td>" + P[1] + "</td></tr>";
            $ += "</table>";
          }
          ft && ft.showTooltip($);
        }).on("mouseleave", () => ft && ft.hideTooltip()).on("mousemove", () => ft && ft.moveTooltip());
      }), 6 in R || 4 in R || 5 in R) {
        const gt = j.svg.line().x((ct) => st(Q[ct.bucket].name) + xt / 2).y((ct) => Y(ct.backlog));
        ee.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", gt(re));
      }
      const Vt = j.svg.axis().scale(Y).orient("left").tickFormat(j.format("s"));
      if (!$t && ft && ft.miniAxis)
        ee.append("g").attr("class", "miniaxis").call(ft.miniAxis.bind(Vt));
      else {
        ee.append("g").attr("class", "y axis").call(Vt);
        const gt = Math.ceil(Q.length / U * W * 10) || 1, ct = [];
        for (const Ht in Q) Ht % gt === 0 && ct.push(Q[Ht].name);
        const $ = j.svg.axis().scale(st).tickValues(ct).orient("bottom");
        ee.append("g").attr("class", "x axis").attr("transform", "translate(0," + Z + ")").call($);
        const P = ee.append("g"), it = [
          [2, sn(u("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
          [3, sn(u("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [6, sn(u("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let bt = 0;
        for (const Ht of it)
          Ht[0] in R && (P.append("rect").attr("x", U + 82).attr("width", 18).attr("height", 18).style("fill", Ht[2]).attr("transform", "translate(0," + (bt * 20 + 10) + ")"), P.append("text").attr("x", U + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Ht[1]).attr("transform", "translate(0," + (bt * 20 + 10) + ")"), bt += 1);
      }
    });
  }
  function jt(vt, Lt) {
    E = vt || null, Lt && ht(Lt, vt);
  }
  function kt(vt) {
    vt && ht(vt, E);
  }
  function Ot(vt) {
    try {
      zn(vt || E);
    } catch {
    }
    E = null;
  }
  function et(vt) {
    L = vt || "table";
  }
  function qt() {
    if (typeof window > "u" || !window.jQuery) return null;
    const vt = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: vt > 800 || vt < 480 ? 400 : vt - 420
    };
  }
  return { init: D, setMode: et, crosses: _t, mount: jt, update: kt, destroy: Ot, singleSize: qt };
}
function sn(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
function Vd({ prefix: h = "", t: u = (E) => E, dateStyleWithHours: M = !1, mode: C = "table", d3: X = null, graph: Q = null } = {}) {
  let E = [], F = null, R = [], L = {}, D = C;
  function pt(j, ft, Dt) {
    R = ft || [], E = Dt || [], L = {};
    for (const K of R) L[K] = 0;
  }
  const J = (j) => window.grid.formatNumber(j), _t = (j) => window.admin_escape(j), ht = (j, ft) => `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${_t(j)}${ft}`;
  function jt(j, ft, Dt) {
    let K = "";
    for (const $t in R) {
      const Wt = R[$t], k = Dt.operation, U = ft.colModel.startdate, Z = ft.colModel.enddate, S = M ? "lte=" : "lt=", W = M ? "gt=" : "gte=";
      switch (Wt) {
        case 0:
          j[0] != 0 ? K += J(j[0]) + kt(ht(k, `&startdate__gte=${U}&startdate__lt=${Z}&status=proposed`)) : K += "0";
          break;
        case 1:
          j[1] != 0 ? K += J(j[1]) + kt(ht(k, `&startdate__gte=${U}&startdate__lt=${Z}`)) : K += "0";
          break;
        case 2:
          j[2] != 0 ? K += J(j[2]) + kt(ht(k, `&enddate__gte=${U}&enddate__lt=${Z}&status=proposed`)) : K += "0";
          break;
        case 3:
          j[3] != 0 ? K += J(j[3]) + kt(ht(k, `&enddate__gte=${U}&enddate__lt=${Z}`)) : K += "0";
          break;
        case 4:
          j[4] != 0 ? K += J(j[4]) + kt(ht(k, `&startdate__${S}${Z}&enddate__${W}${U}&status=proposed`)) : K += "0";
          break;
        case 5:
          j[5] != 0 ? K += J(j[5]) + kt(ht(k, `&startdate__${S}${Z}&enddate__${W}${U}`)) : K += "0";
          break;
        default:
          K += J(j[Wt]);
      }
      K += "<br>";
    }
    return K;
  }
  function kt(j) {
    return `&nbsp;<a href="${j}"><span class="context cross fa fa-caret-right"></span></a>`;
  }
  function Ot(j, ft = null) {
    ft && (F = ft);
    const Dt = ft || F, K = X;
    if (!K) return;
    const $t = Q, Wt = window.jQuery;
    Wt("#curerror").html("");
    const k = dr(Dt), U = !!k, Z = U ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, S = U ? pr(k, "#graph", "#graph") : { width: Xn(Dt, "#grid_graph"), height: 80 }, W = Math.max(S.width - Z.left - Z.right, 0), st = S.height - Z.top - Z.bottom, xt = [];
    let Y = 0;
    for (const At in E)
      xt.push(E[At].name), Y = Math.max(E[At].name.length, Y);
    const Ft = K.scale.ordinal().domain(xt).rangeRoundBands([0, W], 0), Ut = Ft.rangeBand();
    !U && D === "graph" && $t && $t.header && $t.header(Z.left, Ft);
    const Yt = K.scale.linear().rangeRound([st, 0]);
    hr({ hostEl: Dt, singleEl: k, single: U }).forEach((At, le) => {
      Wt(At).html("");
      const re = K.select(At).append("svg").attr("class", "graphcell").attr("width", W + Z.left + Z.right).attr("height", st + Z.top + Z.bottom).append("g").attr("transform", "translate(" + Z.left + "," + Z.top + ")");
      let Nt = 0;
      const Vt = [];
      for (const P in E) {
        const it = j.rows[le][E[P].name];
        Vt.push({
          operation: j.rows[le].operation,
          bucket: P,
          proposed_start: it[0],
          total_start: it[1],
          proposed_end: it[2],
          total_end: it[3],
          proposed_production: it[4],
          total_production: it[5]
        }), it[1] > Nt && 1 in L ? Nt = it[1] : it[0] > Nt && 0 in L && (Nt = it[0]), it[3] > Nt && 3 in L ? Nt = it[3] : it[2] > Nt && 2 in L && (Nt = it[2]), it[5] > Nt && 5 in L ? Nt = it[5] : it[4] > Nt && 4 in L && (Nt = it[4]);
      }
      Yt.domain([0, Nt]);
      let gt = 0;
      const ct = [0, 1, 2];
      0 in L || 1 in L ? gt++ : (ct[1]--, ct[2]--), 2 in L || 3 in L ? gt++ : ct[2]--, (4 in L || 5 in L) && gt++, re.selectAll("g").data(Vt).enter().append("g").attr("transform", (P) => "translate(" + Ft(E[P.bucket].name) + ",0)").each(function(P) {
        const it = K.select(this), bt = P.operation, Ht = E[P.bucket];
        let mt = Yt(0);
        const St = (ne, he, Bt) => {
          const Pt = it.append("rect").attr("width", Ut / gt).attr("x", ne * Ut / gt).attr("y", mt).attr("height", Yt(0) - mt).style("fill", he);
          return Bt && Pt.on("click", Bt), Pt;
        };
        if (P.total_start > P.proposed_start && 1 in L && (mt = Yt(P.total_start - P.proposed_start), St(ct[0], "var(--frepple-color-produced-confirmed, #113C5E)", function() {
          K.event.defaultPrevented || P.total_start == 0 || (K.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${_t(bt)}&startdate__lt=${Ht.enddate}&startdate__gte=${Ht.startdate}`, K.event.stopPropagation());
        })), P.proposed_start > 0 && (0 in L || 1 in L)) {
          const ne = Yt(P.total_start), he = mt;
          mt = ne, St(ct[0], "var(--frepple-color-produced, #2B95EC)", function() {
            K.event.defaultPrevented || P.total_start == 0 || (K.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${_t(bt)}&startdate__lt=${Ht.enddate}&startdate__gte=${Ht.startdate}`, K.event.stopPropagation());
          }).attr("height", he - ne);
        }
        if (mt = Yt(0), P.total_production > P.proposed_production && 5 in L && (mt = Yt(P.total_production - P.proposed_production), St(ct[1], "#0C3B00", function() {
          K.event.defaultPrevented || P.total_production == 0 || (K.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${_t(bt)}&startdate__${M ? "lte=" : "lt="}${Ht.enddate}&enddate__${M ? "gt=" : "gte="}${Ht.startdate}`, K.event.stopPropagation());
        })), P.proposed_production > 0 && (4 in L || 5 in L)) {
          const ne = Yt(P.total_production), he = mt;
          mt = ne, St(ct[1], "var(--frepple-color-inventory, #8BBA00)", function() {
            K.event.defaultPrevented || P.total_production == 0 || (K.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${_t(bt)}&startdate__lt=${Ht.enddate}&enddate__gt=${Ht.startdate}`, K.event.stopPropagation());
          }).attr("height", he - ne);
        }
        if (mt = Yt(0), P.total_end > P.proposed_end && 3 in L && (mt = Yt(P.total_end - P.proposed_end), St(ct[2], "var(--frepple-color-consumed-confirmed, #7B5E08)", function() {
          K.event.defaultPrevented || P.total_end == 0 || (K.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${_t(bt)}&enddate__lte=${Ht.enddate}&enddate__gt=${Ht.startdate}`, K.event.stopPropagation());
        })), P.proposed_end > 0 && (2 in L || 3 in L)) {
          const ne = Yt(P.total_end), he = mt;
          mt = ne, St(ct[2], "var(--frepple-color-consumed, #F6BD0F)", function() {
            K.event.defaultPrevented || P.total_end == 0 || (K.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${_t(bt)}&enddate__lte=${Ht.enddate}&enddate__gt=${Ht.startdate}`, K.event.stopPropagation());
          }).attr("height", he - ne);
        }
        it.append("rect").attr("height", st).attr("width", Ut).attr("fill-opacity", 0).on("click", function() {
          K.event.defaultPrevented || P.total_start == 0 || (K.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${_t(bt)}&startdate__lt=${Ht.enddate}&enddate__gte=${Ht.startdate}`, K.event.stopPropagation());
        }).on("mouseenter", function() {
          $t && $t.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + Ht.name + "</div><table><tr><td>" + Xe(u("proposed starts")) + '</td><td style="text-align:center">' + J(P.proposed_start) + "</td></tr><tr><td>" + Xe(u("total starts")) + '</td><td style="text-align:center">' + J(P.total_start) + "</td></tr><tr><td>" + Xe(u("proposed ends")) + '</td><td style="text-align:center">' + J(P.proposed_end) + "</td></tr><tr><td>" + Xe(u("total ends")) + '</td><td style="text-align:center">' + J(P.total_end) + "</td></tr><tr><td>" + Xe(u("proposed production")) + '</td><td style="text-align:center">' + J(P.proposed_production) + "</td></tr><tr><td>" + Xe(u("total production")) + '</td><td style="text-align:center">' + J(P.total_production) + "</td></tr></table>"
          );
        }).on("mouseleave", () => $t && $t.hideTooltip()).on("mousemove", () => $t && $t.moveTooltip());
      });
      const $ = K.svg.axis().scale(Yt).orient("left").tickFormat(K.format("s"));
      if (!U && $t && $t.miniAxis)
        re.append("g").attr("class", "miniaxis").call($t.miniAxis.bind($));
      else {
        re.append("g").attr("class", "y axis").call($);
        const P = Math.ceil(E.length / W * Y * 10) || 1, it = [];
        for (const ne in E) ne % P === 0 && it.push(E[ne].name);
        const bt = K.svg.axis().scale(Ft).tickValues(it).orient("bottom");
        re.append("g").attr("class", "x axis").attr("transform", "translate(0," + st + ")").call(bt);
        const Ht = re.append("g"), mt = [
          [Xe(u("approved and confirmed starts")), "var(--frepple-color-produced-confirmed, #113C5E)"],
          [Xe(u("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
          [Xe(u("approved and confirmed ends")), "var(--frepple-color-consumed-confirmed, #7B5E08)"],
          [Xe(u("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
          [Xe(u("approved and confirmed production")), "#0C3B00"],
          [Xe(u("proposed production")), "var(--frepple-color-inventory, #8BBA00)"]
        ];
        let St = 0;
        for (const ne of R)
          Ht.append("rect").attr("x", W + 82).attr("width", 18).attr("height", 18).style("fill", mt[ne][1]).attr("transform", "translate(0," + (St * 20 + 10) + ")"), Ht.append("text").attr("x", W + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(mt[ne][0]).attr("transform", "translate(0," + (St * 20 + 10) + ")"), St++;
      }
    });
  }
  function et(j, ft) {
    F = j || null, ft && Ot(ft, j);
  }
  function qt(j) {
    j && Ot(j, F);
  }
  function vt(j) {
    try {
      zn(j || F);
    } catch {
    }
    F = null;
  }
  function Lt(j) {
    D = j || "table";
  }
  function Mt() {
    if (typeof window > "u" || !window.jQuery) return null;
    const j = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 60,
      height: j > 800 || j < 550 ? 360 : j - 450
    };
  }
  return { init: pt, setMode: Lt, crosses: jt, mount: et, update: qt, destroy: vt, singleSize: Mt };
}
function Xe(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
const Cl = {
  purchase: {
    path: "purchaseorder",
    idFields: ["item", "location", "supplier"],
    query: ["item__name", "location__name", "supplier__name"],
    labels: ["proposed ordering", "total ordering", "proposed receiving", "total receiving", "proposed on order", "total on order"],
    rowLine: "total_on_order"
  },
  distribution: {
    path: "distributionorder",
    idFields: ["item", "origin", "destination"],
    query: ["item__name", "origin__name", "destination__name"],
    labels: ["proposed shipping", "total shipping", "proposed receiving", "total receiving", "proposed in transit", "total in transit"],
    rowLine: "total_in_transit"
  }
};
function Al({ prefix: h = "", t: u = (E) => E, kind: M = "purchase", mode: C = "table", d3: X = null, graph: Q = null } = {}) {
  const E = Cl[M] || Cl.purchase;
  let F = [], R = null, L = [], D = {}, pt = C;
  function J(j, ft, Dt) {
    L = ft || [], F = Dt || [], D = {};
    for (const K of L) D[K] = 0;
  }
  const _t = (j) => window.grid.formatNumber(j), ht = (j) => window.admin_escape(j), jt = (j) => j && j.charAt(0).toUpperCase() + j.slice(1);
  function kt(j) {
    let ft = `${h}/data/input/${E.path}/?noautofilter`;
    return E.query.forEach((Dt, K) => {
      ft += `&${Dt}=${ht(j[E.idFields[K]])}`;
    }), ft;
  }
  function Ot(j, ft, Dt) {
    let K = "";
    for (const $t in L) {
      const Wt = L[$t], k = ft.colModel.startdate, U = ft.colModel.enddate;
      let Z = null;
      switch (Wt) {
        case 0:
          Z = `&startdate__gte=${k}&startdate__lt=${U}&status=proposed`;
          break;
        case 1:
          Z = `&startdate__gte=${k}&startdate__lt=${U}`;
          break;
        case 2:
          Z = `&enddate__gte=${k}&enddate__lt=${U}&status=proposed`;
          break;
        case 3:
          Z = `&enddate__gte=${k}&enddate__lt=${U}`;
          break;
        case 4:
          Z = `&startdate__lt=${U}&enddate__gte=${U}&status=proposed`;
          break;
        case 5:
          Z = `&startdate__lt=${U}&enddate__gte=${U}`;
          break;
        default:
          Z = null;
      }
      if (Z === null) {
        K += _t(j[Wt]) + "<br>";
        continue;
      }
      j[Wt] != 0 ? K += _t(j[Wt]) + `&nbsp;<a href="${kt(Dt)}${Z}"><span class="context cross fa fa-caret-right"></span></a><br>` : K += "0<br>";
    }
    return K;
  }
  function et(j, ft = null) {
    ft && (R = ft);
    const Dt = ft || R, K = X;
    if (!K) return;
    const $t = Q, Wt = window.jQuery;
    Wt("#curerror").html("");
    const k = { top: 0, right: 0, bottom: 0, left: 50 }, U = Math.max(Xn(Dt, "#grid_graph") - k.left - k.right, 0), Z = 80 - k.top - k.bottom, S = [];
    let W = 0;
    for (const Ft in F)
      S.push(F[Ft].name), W = Math.max(F[Ft].name.length, W);
    const st = K.scale.ordinal().domain(S).rangeRoundBands([0, U], 0), xt = st.rangeBand();
    pt === "graph" && $t && $t.header && $t.header(k.left, st);
    const Y = K.scale.linear().rangeRound([Z, 0]);
    Wt(Dt || "#grid").find(".graph").each(function(Ft) {
      Wt(this).html("");
      const Ut = K.select(this).append("svg").attr("class", "graphcell").attr("width", U + k.left + k.right).attr("height", Z + k.top + k.bottom).append("g").attr("transform", "translate(" + k.left + "," + k.top + ")");
      let Yt = 0;
      const ee = [];
      for (const Nt in F) {
        const Vt = j.rows[Ft][F[Nt].name];
        ee.push({
          _row: j.rows[Ft],
          bucket: Nt,
          proposed_start: Vt[0],
          total_start: Vt[1],
          proposed_end: Vt[2],
          total_end: Vt[3],
          proposed_x: Vt[4],
          total_x: Vt[5]
        }), Vt[1] > Yt && 1 in D ? Yt = Vt[1] : Vt[0] > Yt && 0 in D && (Yt = Vt[0]), Vt[3] > Yt && 3 in D ? Yt = Vt[3] : Vt[2] > Yt && 2 in D && (Yt = Vt[2]), Vt[5] > Yt && 5 in D && (Yt = Vt[5]);
      }
      Y.domain([0, Yt]);
      let At = 0;
      const le = [0, 1];
      if (0 in D || 1 in D ? At++ : le[1]--, (2 in D || 3 in D) && At++, Ut.selectAll("g").data(ee).enter().append("g").attr("transform", (Nt) => "translate(" + st(F[Nt.bucket].name) + ",0)").each(function(Nt) {
        const Vt = K.select(this), gt = Nt._row, ct = F[Nt.bucket], $ = `${kt(gt)}&startdate__lt=${ct.enddate}&startdate__gte=${ct.startdate}`, P = `${kt(gt)}&enddate__lt=${ct.enddate}&enddate__gte=${ct.startdate}`;
        let it = Y(0);
        const bt = (mt, St, ne) => {
          const he = Vt.append("rect").attr("width", xt / At).attr("x", mt * xt / At).attr("y", it).attr("height", Y(0) - it).style("fill", St);
          return ne && he.on("click", ne), he;
        }, Ht = (mt) => function() {
          K.select("#tooltip").style("display", "none"), window.location = mt, K.event.stopPropagation();
        };
        if (Nt.total_start > Nt.proposed_start && 1 in D && (it = Y(Nt.total_start - Nt.proposed_start), bt(le[0], "var(--frepple-color-produced-confirmed, #113C5E)", Ht($))), Nt.proposed_start > 0 && (0 in D || 1 in D)) {
          const mt = Y(Nt.total_start), St = it;
          it = mt, bt(le[0], "var(--frepple-color-produced, #2B95EC)", Ht($)).attr("height", St - mt);
        }
        if (it = Y(0), Nt.total_end > Nt.proposed_end && 3 in D && (it = Y(Nt.total_end - Nt.proposed_end), bt(le[1], "var(--frepple-color-consumed-confirmed, #7B5E08)", Ht(P))), Nt.proposed_end > 0 && (2 in D || 3 in D)) {
          const mt = Y(Nt.total_end), St = it;
          it = mt, bt(le[1], "var(--frepple-color-consumed, #F6BD0F)", Ht(P)).attr("height", St - mt);
        }
        Vt.append("rect").attr("height", Z).attr("width", xt).attr("fill-opacity", 0).on("click", Ht($)).on("mouseenter", function() {
          $t && $t.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + ct.name + "</div><table><tr><td>" + jt(u(E.labels[0])) + '</td><td style="text-align:center">' + _t(Nt.proposed_start) + "</td></tr><tr><td>" + jt(u(E.labels[1])) + '</td><td style="text-align:center">' + _t(Nt.total_start) + "</td></tr><tr><td>" + jt(u(E.labels[2])) + '</td><td style="text-align:center">' + _t(Nt.proposed_end) + "</td></tr><tr><td>" + jt(u(E.labels[3])) + '</td><td style="text-align:center">' + _t(Nt.total_end) + "</td></tr><tr><td>" + jt(u(E.labels[4])) + '</td><td style="text-align:center">' + _t(Nt.proposed_x) + "</td></tr><tr><td>" + jt(u(E.labels[5])) + '</td><td style="text-align:center">' + _t(Nt.total_x) + "</td></tr></table>"
          );
        }).on("mouseleave", () => $t && $t.hideTooltip()).on("mousemove", () => $t && $t.moveTooltip());
      }), 5 in D) {
        const Nt = K.svg.line().x((Vt) => st(F[Vt.bucket].name) + xt / 2).y((Vt) => Y(Vt.total_x));
        Ut.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", Nt(ee));
      }
      const re = K.svg.axis().scale(Y).orient("left").tickFormat(K.format("s"));
      Ut.append("g").attr("class", "miniaxis").call($t.miniAxis.bind(re));
    });
  }
  function qt(j, ft) {
    R = j || null, ft && et(ft, j);
  }
  function vt(j) {
    j && et(j, R);
  }
  function Lt(j) {
    try {
      zn(j || R);
    } catch {
    }
    R = null;
  }
  function Mt(j) {
    pt = j || "table";
  }
  return { init: J, setMode: Mt, crosses: Ot, mount: qt, update: vt, destroy: Lt };
}
function Qd({ prefix: h = "", t: u = (F) => F, store: M = null, extra: C = {}, mode: X = "table", d3: Q = null, graph: E = null } = {}) {
  let F = [], R = null, L = [], D = [], pt = ["", ""], J = X;
  const _t = C && C.proxied ? `/svc/${M && M.database || "default"}/` : `${location.protocol}//${C.port}/`, ht = C.token || "";
  function jt(k, U, Z) {
    L = k || [], D = U || [], F = Z || [];
    try {
      pt = C.currency ? JSON.parse(C.currency) : ["", ""];
    } catch {
      pt = ["", ""];
    }
    window.currency = pt;
  }
  const kt = (k, U) => window.grid.formatNumber(k, U), Ot = (k) => window.admin_escape(k);
  function et() {
    const k = window.jQuery, U = window.event;
    if (!U || !U.target) return;
    const Z = k(U.target).offset().left, S = k("#grid_frozen").offset().left + k("#grid_frozen").width(), W = k("#gbox_grid").offset().left + k("#gbox_grid").width();
    if (Z < S || Z + k(U.target).width() > W) {
      const st = k(".ui-jqgrid-bdiv");
      st.scrollLeft(st.scrollLeft() + Z - S - 3);
    }
  }
  function qt() {
    const k = window.jQuery, U = [];
    return k(".dirty-cell").each(function() {
      const Z = window.jQuery.jgrid.getCellIndex(k(this).closest("td,th")), S = k(this).closest("tr").attr("id"), W = k("#grid").jqGrid("getRowData", S), st = k("#grid").jqGrid("getGridParam", "colModel")[Z], xt = k(this).attr("data-measure"), Y = k(this).attr("tabindex");
      U.push({
        id: S,
        item: W.item,
        location: W.location,
        customer: W.customer,
        startdate: st.startdate,
        enddate: st.enddate,
        [xt]: k(this).val() ? k(this).val() : L[D[Y]].defaultvalue
      });
    }), U;
  }
  function vt(k) {
    const U = window.jQuery;
    U(k.target).addClass("dirty-cell"), window.upload.select();
  }
  function Lt(k, U) {
    const Z = window.jQuery;
    Z.ajax({
      url: _t + "forecast/detail/",
      data: JSON.stringify(k),
      type: "POST",
      headers: { Authorization: "Bearer " + ht },
      contentType: "application/json",
      success: function() {
        window.upload.undo(), Z("#save i").addClass("hidden"), Z(".ng-dirty").removeClass("ng-dirty"), typeof U < "u" && U();
      },
      error: window.ajaxerror
    });
  }
  function Mt(k, U, Z) {
    let S = "";
    for (const W in D) {
      const st = L[D[W]];
      if (k[0] == 1 && st.mode_past == "edit" || k[1] == 1 && st.mode_future == "edit")
        S += '<input type="number" class="w-100 smallpadding" data-measure="' + st.key + '" value="' + (k[D[W]] === null ? "" : k[D[W]]) + '" tabindex="' + W + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
      else if (k[0] == 1 && st.mode_past == "view" || k[1] == 1 && st.mode_future == "view") {
        const xt = st.key.includes("backlog") && k[D[W]] !== null && k[D[W]] > 0;
        switch (xt && (S += "<span class='red'>"), st.formatter == "currency" ? S += pt[0] + kt(k[D[W]], 2) + pt[1] : S += kt(k[D[W]]), xt && (S += "</span>"), st.key) {
          case "orderstotal":
          case "orderstotalvalue":
            k[D[W]] != 0 && (S += `<a href="${h}/forecast/demand/?noautofilter&item__name__ico=` + Ot(Z.item) + "&location__name__ico=" + Ot(Z.location) + "&customer__name__ico=" + Ot(Z.customer) + "&o=5a&due__gte=" + U.colModel.startdate + "&due__lt=" + U.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), k[2] && (S += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + u("Demand outlier") + '"></span>');
            break;
          case "ordersopen":
          case "ordersopenvalue":
            k[D[W]] != 0 && (S += `<a href="${h}/forecast/demand/?noautofilter&item__name__ico=` + Ot(Z.item) + "&location__name__ico=" + Ot(Z.location) + "&customer__name__ico=" + Ot(Z.customer) + "&o=5a&due__gte=" + U.colModel.startdate + "&due__lt=" + U.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "ordersplanned":
          case "ordersplannedvalue":
            k[1] === 1 && k[D[W]] != 0 && (S += `<a href="${h}/data/input/deliveryorder/?noautofilter&item=` + Ot(Z.item) + "&location=" + Ot(Z.location) + "&cust=" + Ot(Z.customer) + "&o=5a&enddate__gte=" + U.colModel.startdate + "&enddate__lt=" + U.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "forecastplanned":
          case "forecastplannedvalue":
            k[1] === 1 && k[D[W]] != 0 && Z.hasForecastRecord == "True" && (S += `<a href="${h}/demandpegging/forecast/` + Ot(Z.forecast) + "/?noautofilter&startdate=" + U.colModel.startdate + "&enddate=" + U.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
        }
        st.editable && (S += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), S += "<br>";
      } else
        st.editable ? S += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : S += '<span class="invisible">-</span><br>';
    }
    return S;
  }
  function j(k, U = null) {
    U && (R = U);
    const Z = U || R, S = Q;
    if (!S) return;
    const W = E, st = window.jQuery;
    st("#curerror").html("");
    const xt = dr(Z), Y = !!xt, Ft = Y ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, Ut = Y ? pr(xt, "#graph", "#graph") : { width: Xn(Z, "#grid_graph"), height: 80 }, Yt = Ut.width - Ft.left - Ft.right, ee = Ut.height - Ft.top - Ft.bottom, At = {};
    for (const $ of D) At[L[$].key] = 0;
    const le = [];
    let re = 0;
    for (const $ in F)
      le.push(F[$].name), re = Math.max(F[$].name.length, re);
    const Nt = S.scale.ordinal().domain(le).rangeRoundBands([0, Yt], 0), Vt = Nt.rangeBand();
    J === "graph" && W && W.header && W.header(Ft.left, Nt);
    const gt = S.scale.linear().rangeRound([ee, 0]);
    hr({ hostEl: Z, singleEl: xt, single: Y }).forEach(($, P) => {
      st($).html("");
      const it = S.select($).append("svg").attr("class", "graphcell").attr("width", Yt + Ft.left + Ft.right).attr("height", ee + Ft.top + Ft.bottom).append("g").attr("transform", "translate(" + Ft.left + "," + Ft.top + ")");
      let bt = 0;
      const Ht = 0, mt = [];
      for (const Bt in F) {
        const Pt = k.rows[P][F[Bt].name], Gt = { forecast: k.rows[P].forecast, bucket: Bt };
        for (const ce in L) Gt[L[ce].key] = Pt[ce];
        mt.push(Gt), Gt.forecastoverride > bt && ("forecastoverride" in At || "forecastoverridevalue" in At) && (bt = Gt.forecastoverride), Gt.forecasttotal > bt && ("forecasttotal" in At || "forecasttotalvalue" in At) && (bt = Gt.forecasttotal), Gt.orderstotal > bt && ("orderstotal" in At || "orderstotalvalue" in At) && (bt = Gt.orderstotal), Gt.ordersplanned + Gt.forecastplanned > bt && ("ordersplanned" in At || "ordersplannedvalue" in At) && ("forecastplanned" in At || "forecastplannedvalue" in At) ? bt = Gt.ordersplanned + Gt.forecastplanned : Gt.ordersplanned > bt && ("ordersplanned" in At || "ordersplannedvalue" in At) ? bt = Gt.ordersplanned : Gt.forecastplanned > bt && ("forecastplanned" in At || "forecastplannedvalue" in At) && (bt = Gt.forecastplanned), Gt.backlog > bt && ("backlog" in At || "backlogvalue" in At) && (bt = Gt.backlog);
      }
      gt.domain([Ht, bt]);
      const St = gt(0);
      it.selectAll("g").data(mt).enter().append("g").attr("transform", (Bt) => "translate(" + Nt(F[Bt.bucket].name) + ",0)").each(function(Bt) {
        const Pt = S.select(this);
        Bt.ordersopen > 0 && ("ordersopen" in At || "ordersopenvalue" in At) && Pt.append("rect").attr("width", Vt / 2).attr("height", St - gt(Bt.ordersopen)).attr("x", Vt / 2).attr("y", gt(Bt.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), Bt.ordersplanned > 0 && ("ordersplanned" in At || "ordersplannedvalue" in At) && Pt.append("rect").attr("width", Vt / 2).attr("y", gt(Bt.ordersplanned)).attr("height", St - gt(Bt.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), Bt.forecastplanned > 0 && ("forecastplanned" in At || "forecastplannedvalue" in At) && Pt.append("rect").attr("width", Vt / 2).attr("y", gt(Bt.forecastplanned + Bt.ordersplanned)).attr("height", gt(Bt.ordersplanned) - gt(Bt.forecastplanned + Bt.ordersplanned)).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), Pt.append("rect").attr("height", ee).attr("width", Vt).attr("fill-opacity", 0).on("click", function() {
          S.event.defaultPrevented || Bt.orderstotal === 0 || (S.select("#tooltip").style("display", "none"), window.location = `${h}/forecast/demand/?noautofilter&item__name__ico=` + Ot(k.rows[P].item) + "&location__name__ico=" + Ot(k.rows[P].location) + "&customer__name__ico=" + Ot(k.rows[P].customer) + "&o=5a&due__gte=" + F[Bt.bucket].startdate + "&o=5a&due__lt=" + F[Bt.bucket].enddate, S.event.stopPropagation());
        }).on("mouseenter", function() {
          let Gt = '<div style="text-align:center; font-weight:bold">' + F[Bt.bucket].name + "</div><table>";
          for (const ce of D) {
            const ye = L[ce];
            (Bt.future == 1 && ye.mode_future != "hide" || Bt.past == 1 && ye.mode_past != "hide") && (ye.formatter == "currency" ? Gt += "<tr><td>" + ye.name + '</td><td style="text-align:right">' + pt[0] + kt(Bt[ye.key], 2) + pt[1] + "</td></tr>" : Gt += "<tr><td>" + ye.name + '</td><td style="text-align:right">' + kt(Bt[ye.key]) + "</td></tr>");
          }
          Gt += "</table>", W && W.showTooltip(Gt);
        }).on("mouseleave", () => W && W.hideTooltip()).on("mousemove", () => W && W.moveTooltip());
      });
      const ne = (Bt, Pt, Gt) => {
        const ce = S.svg.line().x((ye) => Nt(F[ye.bucket].name) + Vt / 2).y((ye) => gt(Pt(ye)));
        it.append("svg:path").attr("class", "graphline").attr("stroke", Gt).attr("d", ce(mt));
      };
      ("orderstotal" in At || "orderstotalvalue" in At) && ne("orderstotal", (Bt) => Bt.orderstotal, "var(--frepple-color-orders-total, #8BBA00)"), ("forecasttotal" in At || "forecasttotalvalue" in At || "forecastoverride" in At || "forecastoverridevalue" in At) && (ne("forecasttotal", (Bt) => Bt.future == 1 ? Bt.forecasttotal : 0, "var(--frepple-color-forecast, #FF0000)"), ne("forecasttotal", (Bt) => Bt.future != 1 ? Bt.forecasttotal : 0, "var(--frepple-color-forecast-past, #FF7B00)")), ("backlog" in At || "backlogvalue" in At) && ne("backlog", (Bt) => Bt.backlog, "#090808");
      const he = S.svg.axis().scale(gt).orient("left").tickFormat(S.format("s"));
      if (!Y && W && W.miniAxis)
        it.append("g").attr("class", "miniaxis").call(W.miniAxis.bind(he));
      else {
        it.append("g").attr("class", "y axis").call(he);
        const Bt = Math.ceil(F.length / Yt * re * 10) || 1, Pt = [];
        for (const Me in F) Me % Bt === 0 && Pt.push(F[Me].name);
        const Gt = S.svg.axis().scale(Nt).tickValues(Pt).orient("bottom");
        it.append("g").attr("class", "x axis").attr("transform", "translate(0," + ee + ")").call(Gt);
        const ce = it.append("g"), ye = [
          [Qn(u("open orders")), "var(--frepple-color-orders-open, #2B95EC)", "ordersopen"],
          [Qn(u("total orders")), "var(--frepple-color-orders-total, #8BBA00)", "orderstotal"],
          [Qn(u("forecast total")), "var(--frepple-color-forecast, #FF0000)", "forecasttotal"],
          [Qn(u("planned orders")), "var(--frepple-color-orders-planned, #7B5E08)", "ordersplanned"],
          [Qn(u("planned net forecast")), "var(--frepple-color-forecast-planned, #F6BD0F)", "forecastplanned"],
          [Qn(u("past forecast")), "var(--frepple-color-forecast-past, #FF7B00)", "forecasttotal"],
          [Qn(u("backlog")), "var(--frepple-color-backlog, #090808)", "backlog"]
        ];
        let Ze = 0;
        for (const Me of ye)
          !(Me[2] in At) && !(Me[2] + "value" in At) || (ce.append("rect").attr("x", Yt + 82).attr("width", 18).attr("height", 18).style("fill", Me[1]).attr("transform", "translate(0," + (Ze * 20 + 10) + ")"), ce.append("text").attr("x", Yt + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Me[0]).attr("transform", "translate(0," + (Ze * 20 + 10) + ")"), Ze += 1);
      }
    });
  }
  function ft(k, U) {
    R = k || null, U && j(U, k);
  }
  function Dt(k) {
    k && j(k, R);
  }
  function K(k) {
    try {
      zn(k || R);
    } catch {
    }
    R = null;
  }
  function $t(k) {
    J = k || "table";
  }
  function Wt() {
    if (typeof window > "u" || !window.jQuery) return null;
    const k = window.jQuery(window).height();
    return {
      width: window.jQuery(window).width() - 55,
      height: k > 800 || k < 580 ? 280 : k - 520
    };
  }
  return {
    init: jt,
    setMode: $t,
    crosses: Mt,
    mount: ft,
    update: Dt,
    destroy: K,
    singleSize: Wt,
    installGlobals() {
      window.assureVisible = et, window.getDirtyData = qt, window.onChange = vt, window.saveData = Lt;
    }
  };
}
function Qn(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
const Xd = {
  buffer: (h) => Ud(h),
  resource: (h) => Gd(h),
  demand: (h) => Wd(h),
  demand_forecast: (h) => Yd(h),
  operation: (h) => Vd(h),
  purchase_order_summary: (h) => Al({ ...h, kind: "purchase" }),
  distribution_order_summary: (h) => Al({ ...h, kind: "distribution" }),
  forecast: (h) => Qd(h)
};
function Zd(h, u) {
  const M = Xd[h];
  return M ? M(u) : null;
}
const Jd = {
  key: 0,
  id: "filterform"
}, Kd = { class: "input-group d-inline-flex w-auto" }, tp = ["placeholder"], ep = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, np = ["innerHTML"], rp = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, ip = { class: "row" }, op = {
  id: "save_undo",
  class: "col-auto"
}, ap = { class: "d-inline-block" }, sp = ["innerHTML"], lp = { class: "d-inline-block" }, up = ["innerHTML"], cp = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, fp = {
  key: 0,
  class: "btn-group me-1",
  role: "group"
}, dp = {
  __name: "FrepplePivotGrid",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    rendererFactory: { type: Function, default: null }
  },
  setup(h) {
    const u = h, M = fr(), C = zl(), X = ln(null), Q = ln(null), E = _e(() => u.meta.report || {}), F = _e(() => u.meta.permissions || {}), R = _e(() => u.meta.mode || "table"), L = _e(() => Array.isArray(u.meta.args) && u.meta.args.length > 0);
    let D = null, pt = null;
    const J = _e(() => {
      const S = u.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(S).sort().map(
        (st) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${st}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${se(Kt("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function _t() {
      const S = u.search && u.search.length > 0;
      return u.origin + (S ? u.search + "&format=json" : "?format=json");
    }
    function ht(S, W) {
      return !S || !S.trim() ? W : new Function("return [" + S + "];")();
    }
    function jt(S, W) {
      return !S || !S.trim() ? W : new Function("return (" + S + ");")();
    }
    function kt() {
      const S = ht(u.meta.colmodel, []), W = u.meta.preferences || {};
      if (R.value === "graph")
        return [
          ...S,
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
      const st = [
        ...S,
        {
          name: "columns",
          label: " ",
          sortable: !1,
          width: W.label_width || 150,
          align: "left",
          formatter: window.grid.pivotcolumns,
          search: !1,
          frozen: !0,
          title: !1
        }
      ];
      for (const xt of u.meta.timebuckets || [])
        st.push({
          name: xt.name,
          label: xt.history ? `<i style="font-weight:normal">${xt.name}</i>` : xt.name,
          history: !!xt.history,
          startdate: xt.startdate,
          enddate: xt.enddate,
          sortable: !1,
          width: 90,
          align: "center",
          formatter: (Y, Ft, Ut) => D.crosses(Y, Ft, Ut),
          search: !1,
          title: !1,
          headerTitle: xt.header
        });
      return st;
    }
    function Ot() {
      var Ft;
      window.reportkey = u.meta.reportkey, Di(u.meta), window.initialfilter = u.meta.filters || void 0, window.default_sort = u.meta.default_sort || "", window.currency = "";
      const S = jt(
        u.meta.cross_list ? "[" + u.meta.cross_list + "]" : "",
        []
      ), W = jt(u.meta.cross_idx, []), st = u.meta.timebuckets || [];
      window.cross = S, window.cross_idx = W, window.timebuckets = st, Vo({ timebuckets: st, formatNumber: (Ft = window.grid) == null ? void 0 : Ft.formatNumber });
      const xt = {
        prefix: M.prefix,
        t: Kt,
        dateStyleWithHours: !!u.meta.date_style_with_hours,
        mode: u.meta.mode || "table",
        store: M,
        extra: u.meta.extra || {},
        d3: Ne,
        graph: bn
      }, Y = u.rendererFactory || ((Ut) => Zd(u.meta.renderer, Ut));
      D = Rl(Y, xt), D && (D.init(S, W, st), typeof D.installGlobals == "function" && D.installGlobals());
    }
    function et() {
      const S = window.jQuery, W = E.value.editable && F.value.haschangeperm, st = L.value || R.value === "graph", xt = {
        url: _t(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(Y) {
          try {
            Y && M.menuVersion != null && Y.setRequestHeader("X-Menu-Version", String(M.menuVersion));
          } catch {
          }
        },
        colModel: kt(),
        rowNum: u.meta.pagesize,
        rowList: [
          `${u.meta.pagesize}:${u.meta.pagesize}`,
          `${5 * u.meta.pagesize}:${5 * u.meta.pagesize}`,
          `${10 * u.meta.pagesize}:${10 * u.meta.pagesize}`,
          `9999999:${Kt("All")}`
        ],
        pager: "#gridpager",
        viewrecords: !0,
        pagingDuringEditing: "cancel",
        sortingDuringEditing: "cancel",
        reloadingDuringEditing: "cancel",
        sortorder: u.meta.sord,
        sortname: u.meta.sidx,
        iconSet: "fontAwesome",
        guiStyle: "bootstrap5Primary",
        hidegrid: !1,
        gridComplete: function() {
          if (S("#tooltip").css("display", "none"), window.bootstrap && window.bootstrap.Tooltip) {
            if (window.pivotTooltipList && window.pivotTooltipList.length)
              for (const Ft of window.pivotTooltipList)
                Ft && typeof Ft.dispose == "function" && Ft.dispose();
            window.pivotTooltipList = [];
            const Y = document.querySelectorAll('#grid .fa-warning[data-bs-toggle="tooltip"]');
            window.pivotTooltipList = [...Y].map(
              (Ft) => window.bootstrap.Tooltip.getOrCreateInstance(Ft, {
                container: "body",
                trigger: "hover",
                placement: Ft.getAttribute("data-bs-placement") || "left",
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
        onPaging: (Y) => window.grid.saveColumnConfiguration(Y),
        autowidth: !0,
        shrinkToFit: R.value !== "table",
        searching: {
          multipleSearch: !0,
          multipleGroup: !0,
          closeOnEscape: !0,
          searchOnEnter: !0,
          searchOperators: !0,
          zIndex: 5e3,
          width: 700
        },
        loadError: function(Y) {
          if (Y.status === 401) {
            window.location.reload();
            return;
          }
          S("#load_grid").show(), Y.status === 200 ? (S("#curerror").html(Kt("Warning: no data found")), S("#grid").clearGridData()) : S("#curerror").html(Kt("Error") + ":&nbsp;" + Y.status + "&nbsp;" + Y.statusText);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (Y) => Y.item[Y.cmName] === void 0 || Y.item[Y.cmName] === null || Y.item[Y.cmName] === ""
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (Y) => Y.item[Y.cmName] === void 0 || Y.item[Y.cmName] === null || Y.item[Y.cmName] === ""
          }
        },
        height: E.value.height ? E.value.height : Math.max(150, S(window).height() - S("#grid").offset().top - E.value.heightmargin)
      };
      W ? (xt.cellsubmit = "clientArray", xt.editurl = u.origin, xt.beforeSaveCell = window.upload.select) : (xt.onSelectRow = function() {
        S(this).resetSelection();
      }, xt.formatCell = function(Y, Ft, Ut, Yt, ee) {
        return window.editrow = Yt, window.editcol = ee, Ut;
      }), u.meta.filters && (xt.postData = { filters: JSON.stringify(u.meta.filters) }, xt.search = !0), st && D ? xt.loadComplete = (Y) => {
        try {
          Y && Y.meta && M.setReportMeta(u.origin, Y.meta);
        } catch {
        }
        try {
          Y && Y.preferences && (M.preferences = { ...M.preferences || {}, [u.meta.reportkey]: Y.preferences }, Di({ preferences: Y.preferences, favorites: Y.preferences.favorites || {} }));
        } catch {
        }
        try {
          M.syncMenu && M.syncMenu(Y);
        } catch {
        }
        try {
          na(D, X.value, Y);
        } catch (Ft) {
          console.error("Failed to draw pivot graphs", Ft);
        }
      } : xt.loadComplete = (Y) => {
        try {
          M.syncMenu && M.syncMenu(Y);
        } catch {
        }
      }, S("#grid").jqGrid(xt), R.value === "table" && S("#grid").jqGrid("setFrozenColumns"), u.meta.filters && window.grid.getFilterGroup(S("#grid"), u.meta.filters, !0, S("#curfilter")), W && S("th").bindFirst("click", window.upload.validateSort);
    }
    function qt(S) {
      u.search && u.search.length;
      const W = (u.search || "").replace(/[?&]mode=(table|graph)/, ""), st = `${W}${W.length ? "&" : "?"}mode=${S}`;
      C.push(C.currentRoute.value.path + st);
    }
    function vt() {
      window.upload.save();
    }
    function Lt() {
      window.upload.undo();
    }
    function Mt() {
      M.showTimeBuckets();
    }
    function j() {
      window.grid.showExport(!1, u.meta.scenario_permissions);
    }
    function ft() {
      window.grid.showCustomize(!0);
    }
    function Dt() {
      window.import_show("", void 0, !0);
    }
    function K() {
      window.grid.resetFilter();
    }
    function $t() {
      window.grid.showFilter();
    }
    function Wt(S) {
      window.grid.showFieldList(S.target);
    }
    function k(S) {
      window.grid.keyDownSearch(S);
    }
    Xo(async () => {
      if (await Rr(), Ot(), L.value && U(), et(), E.value.height) {
        const S = window.jQuery;
        S("#grid").gridResize({
          handles: "s",
          minHeight: E.value.height,
          resize: () => {
            clearTimeout(pt), pt = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", Z);
    });
    function U() {
      var xt, Y;
      const S = window.jQuery, W = Q.value || (((Y = (xt = X.value) == null ? void 0 : xt.querySelector) == null ? void 0 : Y.call(xt, "#graph")) ?? document.getElementById("graph"));
      if (!W) return;
      try {
        if (D && typeof D.singleSize == "function") {
          const Ft = D.singleSize(W, { mode: R.value });
          if (Ft && Ft.width > 0 && Ft.height > 0) {
            S(W).width(Ft.width).height(Ft.height);
            return;
          }
        }
      } catch {
      }
      const st = S(window).height();
      S(W).width(S(window).width() - 60).height(st > 800 || st < 550 ? R.value === "graph" ? 360 : 400 : st - 450);
    }
    function Z() {
      const S = window.jQuery;
      (L.value || R.value === "graph") && S("#grid").jqGrid("getGridParam", "width") !== S("#content-main").width() && (U(), clearTimeout(pt), pt = setTimeout(() => S("#grid").trigger("reloadGrid"), 200)), S("#grid").setGridWidth(S("#content-main").width());
    }
    return Bi(() => {
      const S = window.jQuery;
      if (window.removeEventListener("resize", Z), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const W of window.pivotTooltipList)
          W && typeof W.dispose == "function" && W.dispose();
        window.pivotTooltipList = [];
      }
      try {
        ra(D, X.value);
      } catch {
      }
      D = null, Vo();
      try {
        S("#grid").data("jqGrid") && S("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (S, W) => {
      const st = Zo("tooltip");
      return Qt(), Zt("div", {
        ref_key: "rootEl",
        ref: X
      }, [
        $l(ql, { meta: h.meta }, {
          filter: Nl(() => [
            E.value.filterable && !L.value ? (Qt(), Zt("span", Jd, [
              W[3] || (W[3] = It("span", { id: "curfilter" }, null, -1)),
              W[4] || (W[4] = xn("   ", -1)),
              It("div", Kd, [
                It("input", {
                  id: "addsearch",
                  class: "form-control",
                  placeholder: yt(Kt)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: Wt,
                  onKeydown: k
                }, null, 40, tp),
                me((Qt(), Zt("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: $t
                }, [...W[2] || (W[2] = [
                  It("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [st, yt(Kt)("Filter editor")]
                ]),
                me((Qt(), Zt("span", ep, [
                  It("span", { innerHTML: J.value }, null, 8, np)
                ])), [
                  [st, yt(se)(yt(Kt)("Bookmark your favorite report configurations"))]
                ])
              ]),
              me((Qt(), Zt("div", rp, [
                It("div", null, [
                  It("i", {
                    id: "resetfilter",
                    onClick: K,
                    class: "fa fa-times fs-6"
                  })
                ])
              ])), [
                [st, yt(se)(yt(Kt)("clear filters"))]
              ])
            ])) : be("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        It("div", ip, [
          It("div", op, [
            !h.meta.is_popup && E.value.editable && F.value.haschangeperm ? (Qt(), Zt(wn, { key: 0 }, [
              me((Qt(), Zt("span", ap, [
                It("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: vt,
                  innerHTML: yt(se)(yt(Kt)("Save"))
                }, null, 8, sp)
              ])), [
                [st, yt(se)(yt(Kt)("save changes"))]
              ]),
              me((Qt(), Zt("span", lp, [
                It("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: Lt,
                  innerHTML: yt(se)(yt(Kt)("Undo"))
                }, null, 8, up)
              ])), [
                [st, yt(se)(yt(Kt)("undo changes"))]
              ])
            ], 64)) : be("", !0)
          ]),
          It("div", cp, [
            E.value.hasTimeBuckets && !L.value ? (Qt(), Zt("div", fp, [
              me((Qt(), Zt("button", {
                "data-bs-placement": "top",
                class: Yo(["btn", "btn-sm", "btn-primary", R.value === "table" ? "active" : ""]),
                type: "button",
                id: "gridmode",
                name: "mode",
                onClick: W[0] || (W[0] = (xt) => qt("table"))
              }, [...W[5] || (W[5] = [
                It("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [st, yt(se)(yt(Kt)("display table"))]
              ]),
              me((Qt(), Zt("button", {
                "data-bs-placement": "top",
                class: Yo(["btn", "btn-sm", "btn-primary", R.value === "graph" ? "active" : ""]),
                type: "button",
                id: "graphmode",
                name: "mode",
                onClick: W[1] || (W[1] = (xt) => qt("graph"))
              }, [...W[6] || (W[6] = [
                It("span", {
                  class: "fa fa-picture-o fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [st, yt(se)(yt(Kt)("display graph"))]
              ])
            ])) : be("", !0),
            E.value.hasTimeBuckets ? me((Qt(), Zt("button", {
              key: 1,
              class: "btn btn-sm btn-primary me-1",
              onClick: Mt,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...W[7] || (W[7] = [
              It("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [st, yt(se)(yt(Kt)("set time horizon"))]
            ]) : be("", !0),
            E.value.editable && F.value.haschangeperm ? me((Qt(), Zt("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
              onClick: Dt,
              "data-bs-placement": "top"
            }, [...W[8] || (W[8] = [
              It("span", {
                id: "csvimport",
                class: "fa fa-arrow-up"
              }, null, -1)
            ])])), [
              [st, yt(se)(yt(Kt)("Import CSV or Excel file"))]
            ]) : be("", !0),
            me((Qt(), Zt("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: j,
              "data-bs-placement": "top"
            }, [...W[9] || (W[9] = [
              It("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [st, yt(se)(yt(Kt)("export as CSV or Excel file"))]
            ]),
            me((Qt(), Zt("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: ft,
              "data-bs-placement": "top"
            }, [...W[10] || (W[10] = [
              It("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [st, yt(se)(yt(Kt)("customize"))]
            ])
          ])
        ]),
        L.value ? (Qt(), Zt("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: Q,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : be("", !0),
        W[11] || (W[11] = Nf('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ], 512);
    };
  }
}, pp = {
  key: 0,
  class: "alert alert-warning m-2",
  role: "alert"
}, zp = {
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
  setup(h, { expose: u, emit: M }) {
    const C = h, X = M, { el: Q, renderer: E, error: F, mount: R, update: L, remount: D } = If({
      factory: (pt) => C.factory(pt),
      rendererOptions: () => C.rendererOptions,
      data: () => C.data,
      mountArgs: () => C.mountArgs,
      autoResize: C.autoResize,
      onMount: (pt) => {
        X("mounted", pt), X("ready", pt);
      },
      onUpdate: (pt) => X("updated", pt)
    });
    return Or(F, (pt) => {
      pt && X("error", pt);
    }), u({ el: Q, renderer: E, mount: R, update: L, remount: D }), (pt, J) => (Qt(), Zt("div", {
      ref_key: "el",
      ref: Q,
      class: "d3-chart",
      style: Tl(h.style)
    }, [
      Jo(pt.$slots, "default"),
      yt(F) ? (Qt(), Zt("div", pp, He(yt(Kt)("Chart could not be rendered.")), 1)) : be("", !0)
    ], 4));
  }
}, hp = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, gp = ["href"], Dl = {
  __name: "NotFound",
  setup(h) {
    const u = fr(), M = _e(() => u.base);
    return (C, X) => (Qt(), Zt("div", hp, [
      xn(He(yt(Kt)("Page not found:")) + " " + He(C.$route.path) + ". ", 1),
      It("a", {
        href: M.value + "/",
        class: "text-decoration-underline ms-2"
      }, He(yt(Kt)("Back to dashboard")), 9, gp)
    ]));
  }
}, mp = {
  key: 0,
  class: "text-center mt-5"
}, _p = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Rp = {
  __name: "GridReportView",
  setup(h) {
    const { meta: u, loading: M, error: C, isNotFound: X, reload: Q, origin: E, search: F } = Pl(["grid", "pegging"]);
    return (R, L) => (Qt(), Zt("div", null, [
      yt(M) ? (Qt(), Zt("div", mp, [...L[1] || (L[1] = [
        It("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : yt(X) ? (Qt(), qi(Dl, { key: 1 })) : yt(C) ? (Qt(), Zt("div", _p, [
        xn(He(yt(Kt)("Failed to load this report.")) + " ", 1),
        It("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: L[0] || (L[0] = Ko((...D) => yt(Q) && yt(Q)(...D), ["prevent"]))
        }, He(yt(Kt)("Retry")), 1)
      ])) : yt(u) ? (Qt(), qi(Hd, {
        key: 3,
        meta: yt(u),
        origin: yt(E),
        search: yt(F)
      }, null, 8, ["meta", "origin", "search"])) : be("", !0)
    ]));
  }
}, yp = {
  key: 0,
  class: "text-center mt-5"
}, vp = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Op = {
  __name: "PivotReportView",
  setup(h) {
    const { meta: u, loading: M, error: C, isNotFound: X, reload: Q, origin: E, search: F } = Pl(["pivot"]);
    return (R, L) => (Qt(), Zt("div", null, [
      yt(M) ? (Qt(), Zt("div", yp, [...L[1] || (L[1] = [
        It("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : yt(X) ? (Qt(), qi(Dl, { key: 1 })) : yt(C) ? (Qt(), Zt("div", vp, [
        xn(He(yt(Kt)("Failed to load this report.")) + " ", 1),
        It("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: L[0] || (L[0] = Ko((...D) => yt(Q) && yt(Q)(...D), ["prevent"]))
        }, He(yt(Kt)("Retry")), 1)
      ])) : yt(u) ? (Qt(), qi(dp, {
        key: 3,
        meta: yt(u),
        origin: yt(E),
        search: yt(F)
      }, null, 8, ["meta", "origin", "search"])) : be("", !0)
    ]));
  }
};
export {
  zp as D3Chart,
  ql as DetailHeader,
  Hd as FreppleGrid,
  dp as FrepplePivotGrid,
  Rp as GridReportView,
  Dl as NotFound,
  Cp as OP_MOUNT,
  Ap as OP_MOUNTED,
  Ep as OP_UNMOUNT,
  $p as OP_UNMOUNTED,
  Op as PivotReportView,
  vl as THEME_BOOTSTRAP_ID,
  wl as THEME_FONTS_ID,
  Tn as apiFetch,
  yl as apiGet,
  Of as apiPost,
  xl as applyTheme,
  se as capfirst,
  zn as clearScopedSvgs,
  jf as consumeEmbeddedBootstrap,
  Ne as d3,
  Uf as fetchReportPreferences,
  zf as getCsrfToken,
  ia as getEmbeddedBootstrap,
  bn as graph,
  ta as i18nVersion,
  kp as interpolate,
  pr as measureSingle,
  Xn as measureWidth,
  Mp as onJsonResponse,
  Di as publishPreferences,
  Sp as reloadCatalog,
  Np as requestWidget,
  dr as resolveSingleElement,
  hr as resolveTargets,
  Kt as t,
  If as useD3Chart,
  Hf as useReportMeta,
  Pl as useReportScreen,
  fr as useSpaStore,
  Tp as useWidgetSnippet
};
