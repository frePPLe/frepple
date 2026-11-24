import { defineStore as Mf } from "pinia";
import { shallowRef as Pi, onMounted as Xo, nextTick as Nr, watch as Tr, toValue as zi, onBeforeUnmount as Di, toRaw as Oi, ref as dn, computed as _e, resolveDirective as Sl, openBlock as Xt, createElementBlock as Zt, createElementVNode as Dt, createTextVNode as rn, toDisplayString as je, unref as kt, withDirectives as pe, createCommentVNode as we, Fragment as Wn, renderList as kf, withModifiers as Qo, renderSlot as Cl, normalizeStyle as Al, normalizeClass as hl, createStaticVNode as Sf, createBlock as Li } from "vue";
import { useRoute as Cf, useRouter as Af } from "vue-router";
function Ef() {
  const h = "csrftoken=", u = decodeURIComponent(document.cookie);
  for (let M of u.split(";"))
    if (M = M.trim(), M.indexOf(h) === 0) return M.substring(h.length);
  return "";
}
const Fi = [];
function vp(h) {
  return typeof h == "function" && Fi.push(h), () => {
    const u = Fi.indexOf(h);
    u !== -1 && Fi.splice(u, 1);
  };
}
function $f(h, u) {
  if (!(!h || typeof h != "object"))
    for (const M of Fi.slice())
      try {
        M(h, u);
      } catch {
      }
}
async function An(h, u = {}, M = null) {
  const P = (M && M.prefix || "") + h, A = (u.method || "GET").toUpperCase(), q = { "X-Requested-With": "XMLHttpRequest", ...u.headers || {} };
  M && M.menuVersion != null && !q["X-Menu-Version"] && (q["X-Menu-Version"] = String(M.menuVersion)), u.body && !q["Content-Type"] && typeof u.body == "string" && (q["Content-Type"] = "application/json"), A !== "GET" && A !== "HEAD" && A !== "OPTIONS" && (q["X-CSRFToken"] = Ef());
  const B = await fetch(P, {
    credentials: "same-origin",
    ...u,
    method: A,
    headers: q
  });
  if (B.status === 401) {
    const R = B.headers.get("X-Login-URL");
    throw R ? window.location.href = R : window.location.reload(), new Error("Session expired");
  }
  if (B.redirected && (B.headers.get("content-type") || "").toLowerCase().includes("text/html"))
    throw window.location.reload(), new Error("Session expired");
  if (!B.ok) {
    const R = await B.text().catch(() => ""), W = new Error(`Request failed (${B.status})`);
    throw W.status = B.status, W.detail = R, W;
  }
  if ((B.headers.get("content-type") || "").includes("application/json")) {
    const R = await B.json();
    return $f(R, M), R;
  }
  return B.text();
}
function gl(h, u = null, M = {}) {
  return An(h, { ...M, method: "GET" }, u);
}
function Nf(h, u, M = null, S = {}) {
  return An(
    h,
    {
      ...S,
      method: "POST",
      body: typeof u == "string" ? u : JSON.stringify(u)
    },
    M
  );
}
const ml = "spa-theme-bootstrap", _l = "spa-theme-fonts";
function yl(h) {
  return `/static/${h.replace(/^\/+/, "")}`;
}
function vl(h) {
  if (!h || typeof document > "u") return;
  let u = document.getElementById(ml);
  u || (u = document.createElement("link"), u.id = ml, u.rel = "stylesheet", document.head.appendChild(u)), u.href = yl(`css/${h}/bootstrap.min.css`);
  let M = document.getElementById(_l);
  M || (M = document.createElement("link"), M.id = _l, M.rel = "stylesheet", document.head.appendChild(M)), M.href = yl(`css/${h}/fonts.css`);
}
const Tf = 10;
function Rf() {
  const h = window.__SPA__ && window.__SPA__.breadcrumbs || [];
  return Array.isArray(h) ? h : [];
}
const Rr = Mf("spa", {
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
    breadcrumbs: Rf(),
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
      this.prefix = h.prefix || "", this.database = h.database || "default", this.user = h.user || {}, this.scenario = h.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...h.ui || {} }, this.menu = h.menu || [], this.menuVersion = h.menu_version || 0, this.webservice = h.webservice || this.webservice, this.horizon = h.horizon || this.horizon, this.unreadMessages = h.unread_messages || 0, this.messages = h.messages || [], this.preferences = h.preferences || this.preferences || {}, this.spaApps = h.spa_apps || h.spaApps || this.spaApps || [], vl(this.ui.theme);
    },
    async load() {
      this.loading = !0, this.error = null;
      try {
        const h = await An("/spa/api/bootstrap/", {}, this);
        return this.apply(h), this.loaded = !0, h;
      } catch (h) {
        throw this.error = h, h;
      } finally {
        this.loading = !1;
      }
    },
    async refreshMenu(h) {
      try {
        const u = await An(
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
        const h = await An("/inbox/", {}, this);
        h && typeof h.unread == "number" && (this.unreadMessages = h.unread);
      } catch {
      }
    },
    setTheme(h) {
      this.ui = { ...this.ui, theme: h }, vl(h);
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
      const M = h.charAt(0).toUpperCase() + h.slice(1), S = this.breadcrumbs.slice(), P = S.findIndex((A) => A.title.toLowerCase() === M.toLowerCase());
      if (P !== -1)
        S.splice(P, 1), S.push({ title: M, url: u });
      else
        for (S.push({ title: M, url: u }); S.length > Tf; ) S.shift();
      this.breadcrumbs = S;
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
      await An(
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
      const u = await Nf("/settings/", h, this);
      if (h && typeof h == "object") {
        const M = { ...this.preferences || {} };
        for (const S of Object.keys(h))
          M[S] = { ...M[S] || {}, ...h[S] || {} };
        this.preferences = M;
      }
      return u;
    }
  }
});
function Kt(h) {
  return h ? typeof window < "u" && typeof window.gettext == "function" ? window.gettext(h) : h : "";
}
function wp(h, u) {
  return typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(h, u) : h;
}
function ae(h) {
  return h ? h.charAt(0).toUpperCase() + h.slice(1) : "";
}
const bp = "operationplan:mount-request", xp = "operationplan:mounted", Mp = "operationplan:unmount-request", kp = "operationplan:unmounted";
function Sp(h, u, M = {}, S = 8e3) {
  return new Promise((P, A) => {
    const q = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let B = null;
    function F(R) {
      const W = R && R.detail ? R.detail : {};
      W.requestId === q && (B && clearTimeout(B), document.removeEventListener(u, F), W.ok ? P(W) : A(new Error(W.error || `operationplan widget ${h} failed`)));
    }
    document.addEventListener(u, F), B = setTimeout(() => {
      document.removeEventListener(u, F), A(new Error(`operationplan widget ${h} timed out`));
    }, S), document.dispatchEvent(new CustomEvent(h, { detail: { ...M, requestId: q } }));
  });
}
function zf(h) {
  return h && h.__esModule && Object.prototype.hasOwnProperty.call(h, "default") ? h.default : h;
}
var Wo = { exports: {} }, wl;
function Of() {
  return wl || (wl = 1, (function(h) {
    (function() {
      var u = {
        version: "3.5.17"
      }, M = [].slice, S = function(t) {
        return M.call(t);
      }, P = this.document;
      function A(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function q(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (P)
        try {
          S(P.documentElement.childNodes)[0].nodeType;
        } catch {
          S = function(e) {
            for (var n = e.length, r = new Array(n); n--; ) r[n] = e[n];
            return r;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), P)
        try {
          P.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var B = this.Element.prototype, F = B.setAttribute, R = B.setAttributeNS, W = this.CSSStyleDeclaration.prototype, mt = W.setProperty;
          B.setAttribute = function(e, n) {
            F.call(this, e, n + "");
          }, B.setAttributeNS = function(e, n, r) {
            R.call(this, e, n, r + "");
          }, W.setProperty = function(e, n, r) {
            mt.call(this, e, n + "", r);
          };
        }
      u.ascending = G;
      function G(t, e) {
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
      function Lt(t) {
        return t === null ? NaN : +t;
      }
      function Ct(t) {
        return !isNaN(t);
      }
      u.sum = function(t, e) {
        var n = 0, r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) Ct(i = +t[o]) && (n += i);
        else
          for (; ++o < r; ) Ct(i = +e.call(t, t[o], o)) && (n += i);
        return n;
      }, u.mean = function(t, e) {
        var n = 0, r = t.length, i, o = -1, s = r;
        if (arguments.length === 1)
          for (; ++o < r; ) Ct(i = Lt(t[o])) ? n += i : --s;
        else
          for (; ++o < r; ) Ct(i = Lt(e.call(t, t[o], o))) ? n += i : --s;
        if (s) return n / s;
      }, u.quantile = function(t, e) {
        var n = (t.length - 1) * e + 1, r = Math.floor(n), i = +t[r - 1], o = n - r;
        return o ? i + o * (t[r] - i) : i;
      }, u.median = function(t, e) {
        var n = [], r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) Ct(i = Lt(t[o])) && n.push(i);
        else
          for (; ++o < r; ) Ct(i = Lt(e.call(t, t[o], o))) && n.push(i);
        if (n.length) return u.quantile(n.sort(G), 0.5);
      }, u.variance = function(t, e) {
        var n = t.length, r = 0, i, o, s = 0, a = -1, l = 0;
        if (arguments.length === 1)
          for (; ++a < n; )
            Ct(i = Lt(t[a])) && (o = i - r, r += o / ++l, s += o * (i - r));
        else
          for (; ++a < n; )
            Ct(i = Lt(e.call(t, t[a], a))) && (o = i - r, r += o / ++l, s += o * (i - r));
        if (l > 1) return s / (l - 1);
      }, u.deviation = function() {
        var t = u.variance.apply(this, arguments);
        return t && Math.sqrt(t);
      };
      function qt(t) {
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
      var wt = qt(G);
      u.bisectLeft = wt.left, u.bisect = u.bisectRight = wt.right, u.bisector = function(t) {
        return qt(t.length === 1 ? function(e, n) {
          return G(t(e), n);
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
        for (var e = -1, n = u.min(t, It), r = new Array(n); ++e < n; )
          for (var i = -1, o, s = r[e] = new Array(o); ++i < o; )
            s[i] = t[i][e];
        return r;
      };
      function It(t) {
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
      var V = Math.abs;
      u.range = function(t, e, n) {
        if (arguments.length < 3 && (n = 1, arguments.length < 2 && (e = t, t = 0)), (e - t) / n === 1 / 0) throw new Error("infinite range");
        var r = [], i = X(V(n)), o = -1, s;
        if (t *= i, e *= i, n *= i, n < 0) for (; (s = t + n * ++o) > e; ) r.push(s / i);
        else for (; (s = t + n * ++o) < e; ) r.push(s / i);
        return r;
      };
      function X(t) {
        for (var e = 1; t * e % 1; ) e *= 10;
        return e;
      }
      function tt(t, e) {
        for (var n in e)
          Object.defineProperty(t.prototype, n, {
            value: e[n],
            enumerable: !1
          });
      }
      u.map = function(t, e) {
        var n = new vt();
        if (t instanceof vt)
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
      function vt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var at = "__proto__", $t = "\0";
      tt(vt, {
        has: z,
        get: function(t) {
          return this._[Ft(t)];
        },
        set: function(t, e) {
          return this._[Ft(t)] = e;
        },
        remove: U,
        keys: j,
        values: function() {
          var t = [];
          for (var e in this._) t.push(this._[e]);
          return t;
        },
        entries: function() {
          var t = [];
          for (var e in this._) t.push({
            key: k(e),
            value: this._[e]
          });
          return t;
        },
        size: pt,
        empty: At,
        forEach: function(t) {
          for (var e in this._) t.call(this, k(e), this._[e]);
        }
      });
      function Ft(t) {
        return (t += "") === at || t[0] === $t ? $t + t : t;
      }
      function k(t) {
        return (t += "")[0] === $t ? t.slice(1) : t;
      }
      function z(t) {
        return Ft(t) in this._;
      }
      function U(t) {
        return (t = Ft(t)) in this._ && delete this._[t];
      }
      function j() {
        var t = [];
        for (var e in this._) t.push(k(e));
        return t;
      }
      function pt() {
        var t = 0;
        for (var e in this._) ++t;
        return t;
      }
      function At() {
        for (var t in this._) return !1;
        return !0;
      }
      u.nest = function() {
        var t = {}, e = [], n = [], r, i;
        function o(a, l, c) {
          if (c >= e.length) return i ? i.call(t, l) : r ? l.sort(r) : l;
          for (var f = -1, d = l.length, p = e[c++], _, b, g, m = new vt(), y; ++f < d; )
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
        var e = new Wt();
        if (t) for (var n = 0, r = t.length; n < r; ++n) e.add(t[n]);
        return e;
      };
      function Wt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      tt(Wt, {
        has: z,
        add: function(t) {
          return this._[Ft(t += "")] = !0, t;
        },
        remove: U,
        values: j,
        size: pt,
        empty: At,
        forEach: function(t) {
          for (var e in this._) t.call(this, k(e));
        }
      }), u.behavior = {};
      function St(t) {
        return t;
      }
      u.rebind = function(t, e) {
        for (var n = 1, r = arguments.length, i; ++n < r; ) t[i = arguments[n]] = Jt(t, e, e[i]);
        return t;
      };
      function Jt(t, e, n) {
        return function() {
          var r = n.apply(e, arguments);
          return r === e ? t : r;
        };
      }
      function it(t, e) {
        if (e in t) return e;
        e = e.charAt(0).toUpperCase() + e.slice(1);
        for (var n = 0, r = ct.length; n < r; ++n) {
          var i = ct[n] + e;
          if (i in t) return i;
        }
      }
      var ct = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function ft() {
      }
      u.dispatch = function() {
        for (var t = new st(), e = -1, n = arguments.length; ++e < n; ) t[arguments[e]] = Nt(t);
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
      function Nt(t) {
        var e = [], n = new vt();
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
      function Ht() {
        u.event.preventDefault();
      }
      function te() {
        for (var t = u.event, e; e = t.sourceEvent; ) t = e;
        return t;
      }
      function Ut(t) {
        for (var e = new st(), n = 0, r = arguments.length; ++n < r; ) e[arguments[n]] = Nt(e);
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
        return t.replace(rt, "\\$&");
      };
      var rt = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, _t = {}.__proto__ ? function(t, e) {
        t.__proto__ = e;
      } : function(t, e) {
        for (var n in e) t[n] = e[n];
      };
      function ht(t) {
        return _t(t, xt), t;
      }
      var bt = function(t, e) {
        return e.querySelector(t);
      }, Rt = function(t, e) {
        return e.querySelectorAll(t);
      }, Yt = function(t, e) {
        var n = t.matches || t[it(t, "matchesSelector")];
        return Yt = function(r, i) {
          return n.call(r, i);
        }, Yt(t, e);
      };
      typeof Sizzle == "function" && (bt = function(t, e) {
        return Sizzle(t, e)[0] || null;
      }, Rt = Sizzle, Yt = Sizzle.matchesSelector), u.selection = function() {
        return u.select(P.documentElement);
      };
      var xt = u.selection.prototype = [];
      xt.select = function(t) {
        var e = [], n, r, i, o;
        t = ee(t);
        for (var s = -1, a = this.length; ++s < a; ) {
          e.push(n = []), n.parentNode = (i = this[s]).parentNode;
          for (var l = -1, c = i.length; ++l < c; )
            (o = i[l]) ? (n.push(r = t.call(o, o.__data__, l, s)), r && "__data__" in o && (r.__data__ = o.__data__)) : n.push(null);
        }
        return ht(e);
      };
      function ee(t) {
        return typeof t == "function" ? t : function() {
          return bt(t, this);
        };
      }
      xt.selectAll = function(t) {
        var e = [], n, r;
        t = et(t);
        for (var i = -1, o = this.length; ++i < o; )
          for (var s = this[i], a = -1, l = s.length; ++a < l; )
            (r = s[a]) && (e.push(n = S(t.call(r, r.__data__, a, i))), n.parentNode = r);
        return ht(e);
      };
      function et(t) {
        return typeof t == "function" ? t : function() {
          return Rt(t, this);
        };
      }
      var Z = "http://www.w3.org/1999/xhtml", Gt = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: Z,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      u.ns = {
        prefix: Gt,
        qualify: function(t) {
          var e = t.indexOf(":"), n = t;
          return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), Gt.hasOwnProperty(n) ? {
            space: Gt[n],
            local: t
          } : t;
        }
      }, xt.attr = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node();
            return t = u.ns.qualify(t), t.local ? n.getAttributeNS(t.space, t.local) : n.getAttribute(t);
          }
          for (e in t) this.each(yt(e, t[e]));
          return this;
        }
        return this.each(yt(t, e));
      };
      function yt(t, e) {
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
      function jt(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      xt.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node(), r = (t = Bt(t)).length, i = -1;
            if (e = n.classList) {
              for (; ++i < r; ) if (!e.contains(t[i])) return !1;
            } else
              for (e = n.getAttribute("class"); ++i < r; ) if (!ut(t[i]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(ue(e, t[e]));
          return this;
        }
        return this.each(ue(t, e));
      };
      function ut(t) {
        return new RegExp("(?:^|\\s+)" + u.requote(t) + "(?:\\s+|$)", "g");
      }
      function Bt(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function ue(t, e) {
        t = Bt(t).map(ye);
        var n = t.length;
        function r() {
          for (var o = -1; ++o < n; ) t[o](this, e);
        }
        function i() {
          for (var o = -1, s = e.apply(this, arguments); ++o < n; ) t[o](this, s);
        }
        return typeof e == "function" ? i : r;
      }
      function ye(t) {
        var e = ut(t);
        return function(n, r) {
          if (i = n.classList) return r ? i.add(t) : i.remove(t);
          var i = n.getAttribute("class") || "";
          r ? (e.lastIndex = 0, e.test(i) || n.setAttribute("class", jt(i + " " + t))) : n.setAttribute("class", jt(i.replace(e, " ")));
        };
      }
      xt.style = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = "");
            for (n in t) this.each(ge(n, t[n], e));
            return this;
          }
          if (r < 2) {
            var i = this.node();
            return q(i).getComputedStyle(i, null).getPropertyValue(t);
          }
          n = "";
        }
        return this.each(ge(t, e, n));
      };
      function ge(t, e, n) {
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
      xt.property = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (e in t) this.each(Be(e, t[e]));
          return this;
        }
        return this.each(Be(t, e));
      };
      function Be(t, e) {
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
      xt.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.textContent = e ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, xt.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.innerHTML = e ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, xt.append = function(t) {
        return t = zr(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function zr(t) {
        function e() {
          var r = this.ownerDocument, i = this.namespaceURI;
          return i === Z && r.documentElement.namespaceURI === Z ? r.createElement(t) : r.createElementNS(i, t);
        }
        function n() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = u.ns.qualify(t)).local ? n : e;
      }
      xt.insert = function(t, e) {
        return t = zr(t), e = ee(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, xt.remove = function() {
        return this.each(Bi);
      };
      function Bi() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      xt.data = function(t, e) {
        var n = -1, r = this.length, i, o;
        if (!arguments.length) {
          for (t = new Array(r = (i = this[0]).length); ++n < r; )
            (o = i[n]) && (t[n] = o.__data__);
          return t;
        }
        function s(f, d) {
          var p, _ = f.length, b = d.length, g = Math.min(_, b), m = new Array(b), y = new Array(b), x = new Array(_), v, w;
          if (e) {
            var T = new vt(), N = new Array(_), E;
            for (p = -1; ++p < _; )
              (v = f[p]) && (T.has(E = e.call(v, v.__data__, p)) ? x[p] = v : T.set(E, v), N[p] = E);
            for (p = -1; ++p < b; )
              (v = T.get(E = e.call(d, w = d[p], p))) ? v !== !0 && (m[p] = v, v.__data__ = w) : y[p] = Vn(w), T.set(E, !0);
            for (p = -1; ++p < _; )
              p in N && T.get(N[p]) !== !0 && (x[p] = f[p]);
          } else {
            for (p = -1; ++p < g; )
              v = f[p], w = d[p], v ? (v.__data__ = w, m[p] = v) : y[p] = Vn(w);
            for (; p < b; ++p)
              y[p] = Vn(d[p]);
            for (; p < _; ++p)
              x[p] = f[p];
          }
          y.update = m, y.parentNode = m.parentNode = x.parentNode = f.parentNode, a.push(y), l.push(m), c.push(x);
        }
        var a = Pr([]), l = ht([]), c = ht([]);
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
      function Vn(t) {
        return {
          __data__: t
        };
      }
      xt.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, xt.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = dr(t));
        for (var o = 0, s = this.length; o < s; o++) {
          e.push(n = []), n.parentNode = (r = this[o]).parentNode;
          for (var a = 0, l = r.length; a < l; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return ht(e);
      };
      function dr(t) {
        return function() {
          return Yt(this, t);
        };
      }
      xt.order = function() {
        for (var t = -1, e = this.length; ++t < e; )
          for (var n = this[t], r = n.length - 1, i = n[r], o; --r >= 0; )
            (o = n[r]) && (i && i !== o.nextSibling && i.parentNode.insertBefore(o, i), i = o);
        return this;
      }, xt.sort = function(t) {
        t = Or.apply(this, arguments);
        for (var e = -1, n = this.length; ++e < n; ) this[e].sort(t);
        return this.order();
      };
      function Or(t) {
        return arguments.length || (t = G), function(e, n) {
          return e && n ? t(e.__data__, n.__data__) : !e - !n;
        };
      }
      xt.each = function(t) {
        return He(this, function(e, n, r) {
          t.call(e, e.__data__, n, r);
        });
      };
      function He(t, e) {
        for (var n = 0, r = t.length; n < r; n++)
          for (var i = t[n], o = 0, s = i.length, a; o < s; o++)
            (a = i[o]) && e(a, o, n);
        return t;
      }
      xt.call = function(t) {
        var e = S(arguments);
        return t.apply(e[0] = this, e), this;
      }, xt.empty = function() {
        return !this.node();
      }, xt.node = function() {
        for (var t = 0, e = this.length; t < e; t++)
          for (var n = this[t], r = 0, i = n.length; r < i; r++) {
            var o = n[r];
            if (o) return o;
          }
        return null;
      }, xt.size = function() {
        var t = 0;
        return He(this, function() {
          ++t;
        }), t;
      };
      function Pr(t) {
        return _t(t, Ne), t;
      }
      var Ne = [];
      u.selection.enter = Pr, u.selection.enter.prototype = Ne, Ne.append = xt.append, Ne.empty = xt.empty, Ne.node = xt.node, Ne.call = xt.call, Ne.size = xt.size, Ne.select = function(t) {
        for (var e = [], n, r, i, o, s, a = -1, l = this.length; ++a < l; ) {
          i = (o = this[a]).update, e.push(n = []), n.parentNode = o.parentNode;
          for (var c = -1, f = o.length; ++c < f; )
            (s = o[c]) ? (n.push(i[c] = r = t.call(o.parentNode, s.__data__, c, a)), r.__data__ = s.__data__) : n.push(null);
        }
        return ht(e);
      }, Ne.insert = function(t, e) {
        return arguments.length < 2 && (e = Ii(this)), xt.insert.call(this, t, e);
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
        return typeof t == "string" ? (e = [bt(t, P)], e.parentNode = P.documentElement) : (e = [t], e.parentNode = A(t)), ht([e]);
      }, u.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = S(Rt(t, P)), e.parentNode = P.documentElement) : (e = S(t), e.parentNode = null), ht([e]);
      }, xt.on = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = !1);
            for (n in t) this.each(Fr(n, t[n], e));
            return this;
          }
          if (r < 2) return (r = this.node()["__on" + t]) && r._;
          n = !1;
        }
        return this.each(Fr(t, e, n));
      };
      function Fr(t, e, n) {
        var r = "__on" + t, i = t.indexOf("."), o = hr;
        i > 0 && (t = t.slice(0, i));
        var s = pr.get(t);
        s && (t = s, o = Lr);
        function a() {
          var f = this[r];
          f && (this.removeEventListener(t, f, f.$), delete this[r]);
        }
        function l() {
          var f = o(e, S(arguments));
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
        return i ? e ? l : a : e ? ft : c;
      }
      var pr = u.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      P && pr.forEach(function(t) {
        "on" + t in P && pr.remove(t);
      });
      function hr(t, e) {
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
      function Lr(t, e) {
        var n = hr(t, e);
        return function(r) {
          var i = this, o = r.relatedTarget;
          (!o || o !== i && !(o.compareDocumentPosition(i) & 8)) && n.call(i, r);
        };
      }
      var pn, $ = 0;
      function J(t) {
        var e = ".dragsuppress-" + ++$, n = "click" + e, r = u.select(q(t)).on("touchmove" + e, Ht).on("dragstart" + e, Ht).on("selectstart" + e, Ht);
        if (pn == null && (pn = "onselectstart" in t ? !1 : it(t.style, "userSelect")), pn) {
          var i = A(t).style, o = i[pn];
          i[pn] = "none";
        }
        return function(s) {
          if (r.on(e, null), pn && (i[pn] = o), s) {
            var a = function() {
              r.on(n, null);
            };
            r.on(n, function() {
              Ht(), a();
            }, !0), setTimeout(a, 0);
          }
        };
      }
      u.mouse = function(t) {
        return O(t, te());
      };
      var I = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function O(t, e) {
        e.changedTouches && (e = e.changedTouches[0]);
        var n = t.ownerSVGElement || t;
        if (n.createSVGPoint) {
          var r = n.createSVGPoint();
          if (I < 0) {
            var i = q(t);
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
              I = !(o.f || o.e), n.remove();
            }
          }
          return I ? (r.x = e.pageX, r.y = e.pageY) : (r.x = e.clientX, r.y = e.clientY), r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
        }
        var s = t.getBoundingClientRect();
        return [e.clientX - s.left - t.clientLeft, e.clientY - s.top - t.clientTop];
      }
      u.touch = function(t, e, n) {
        if (arguments.length < 3 && (n = e, e = te().changedTouches), e) {
          for (var r = 0, i = e.length, o; r < i; ++r)
            if ((o = e[r]).identifier === n)
              return O(t, o);
        }
      }, u.behavior.drag = function() {
        var t = Ut(i, "drag", "dragstart", "dragend"), e = null, n = o(ft, u.mouse, q, "mousemove", "mouseup"), r = o(zt, u.touch, St, "touchmove", "touchend");
        function i() {
          this.on("mousedown.drag", n).on("touchstart.drag", r);
        }
        function o(s, a, l, c, f) {
          return function() {
            var d = this, p = u.event.target.correspondingElement || u.event.target, _ = d.parentNode, b = t.of(d, arguments), g = 0, m = s(), y = ".drag" + (m == null ? "" : "-" + m), x, v = u.select(l(p)).on(c + y, N).on(f + y, E), w = J(p), T = a(_, m);
            e ? (x = e.apply(d, arguments), x = [x.x - T[0], x.y - T[1]]) : x = [0, 0], b({
              type: "dragstart"
            });
            function N() {
              var C = a(_, m), Y, K;
              C && (Y = C[0] - T[0], K = C[1] - T[1], g |= Y | K, T = C, b({
                type: "drag",
                x: C[0] + x[0],
                y: C[1] + x[1],
                dx: Y,
                dy: K
              }));
            }
            function E() {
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
      function zt() {
        return u.event.changedTouches[0].identifier;
      }
      u.touches = function(t, e) {
        return arguments.length < 2 && (e = te().touches), e ? S(e).map(function(n) {
          var r = O(t, n);
          return r.identifier = n.identifier, r;
        }) : [];
      };
      var H = 1e-6, Vt = H * H, Et = Math.PI, ie = 2 * Et, xe = ie - H, oe = Et / 2, Tt = Et / 180, re = 180 / Et;
      function Oe(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function vn(t, e, n) {
        return (e[0] - t[0]) * (n[1] - t[1]) - (e[1] - t[1]) * (n[0] - t[0]);
      }
      function $n(t) {
        return t > 1 ? 0 : t < -1 ? Et : Math.acos(t);
      }
      function Xe(t) {
        return t > 1 ? oe : t < -1 ? -oe : Math.asin(t);
      }
      function dt(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function le(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function Me(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function on(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var ke = Math.SQRT2, Nn = 2, be = 4;
      u.interpolateZoom = function(t, e) {
        var n = t[0], r = t[1], i = t[2], o = e[0], s = e[1], a = e[2], l = o - n, c = s - r, f = l * l + c * c, d, p;
        if (f < Vt)
          p = Math.log(a / i) / ke, d = function(x) {
            return [n + x * l, r + x * c, i * Math.exp(ke * x * p)];
          };
        else {
          var _ = Math.sqrt(f), b = (a * a - i * i + be * f) / (2 * i * Nn * _), g = (a * a - i * i - be * f) / (2 * a * Nn * _), m = Math.log(Math.sqrt(b * b + 1) - b), y = Math.log(Math.sqrt(g * g + 1) - g);
          p = (y - m) / ke, d = function(x) {
            var v = x * p, w = le(m), T = i / (Nn * _) * (w * Me(ke * v + m) - dt(m));
            return [n + T * l, r + T * c, i * w / le(ke * v + m)];
          };
        }
        return d.duration = p * 1e3, d;
      }, u.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, r, i = [960, 500], o = de, s = 250, a = 0, l = "mousedown.zoom", c = "mousemove.zoom", f = "mouseup.zoom", d, p = "touchstart.zoom", _, b = Ut(v, "zoomstart", "zoom", "zoomend"), g, m, y, x;
        Ue || (Ue = "onwheel" in P ? (he = function() {
          return -u.event.deltaY * (u.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in P ? (he = function() {
          return u.event.wheelDelta;
        }, "mousewheel") : (he = function() {
          return -u.event.detail;
        }, "MozMousePixelScroll"));
        function v(D) {
          D.on(l, gt).on(Ue + ".zoom", Q).on("dblclick.zoom", ot).on(p, L);
        }
        v.event = function(D) {
          D.each(function() {
            var nt = b.of(this, arguments), Ot = t;
            Bn ? u.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, K(nt);
            }).tween("zoom:zoom", function() {
              var Qt = i[0], ne = i[1], se = n ? n[0] : Qt / 2, fe = n ? n[1] : ne / 2, Te = u.interpolateZoom([(se - t.x) / t.k, (fe - t.y) / t.k, Qt / t.k], [(se - Ot.x) / Ot.k, (fe - Ot.y) / Ot.k, Qt / Ot.k]);
              return function(Fe) {
                var Re = Te(Fe), qe = Qt / Re[2];
                this.__chart__ = t = {
                  x: se - Re[0] * qe,
                  y: fe - Re[1] * qe,
                  k: qe
                }, Mt(nt);
              };
            }).each("interrupt.zoom", function() {
              lt(nt);
            }).each("end.zoom", function() {
              lt(nt);
            }) : (this.__chart__ = t, K(nt), Mt(nt), lt(nt));
          });
        }, v.translate = function(D) {
          return arguments.length ? (t = {
            x: +D[0],
            y: +D[1],
            k: t.k
          }, Y(), v) : [t.x, t.y];
        }, v.scale = function(D) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, N(+D), Y(), v) : t.k;
        }, v.scaleExtent = function(D) {
          return arguments.length ? (o = D == null ? de : [+D[0], +D[1]], v) : o;
        }, v.center = function(D) {
          return arguments.length ? (r = D && [+D[0], +D[1]], v) : r;
        }, v.size = function(D) {
          return arguments.length ? (i = D && [+D[0], +D[1]], v) : i;
        }, v.duration = function(D) {
          return arguments.length ? (s = +D, v) : s;
        }, v.x = function(D) {
          return arguments.length ? (m = D, g = D.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, v) : m;
        }, v.y = function(D) {
          return arguments.length ? (x = D, y = D.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, v) : x;
        };
        function w(D) {
          return [(D[0] - t.x) / t.k, (D[1] - t.y) / t.k];
        }
        function T(D) {
          return [D[0] * t.k + t.x, D[1] * t.k + t.y];
        }
        function N(D) {
          t.k = Math.max(o[0], Math.min(o[1], D));
        }
        function E(D, nt) {
          nt = T(nt), t.x += D[0] - nt[0], t.y += D[1] - nt[1];
        }
        function C(D, nt, Ot, Qt) {
          D.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, N(Math.pow(2, Qt)), E(n = nt, Ot), D = u.select(D), s > 0 && (D = D.transition().duration(s)), D.call(v.event);
        }
        function Y() {
          m && m.domain(g.range().map(function(D) {
            return (D - t.x) / t.k;
          }).map(g.invert)), x && x.domain(y.range().map(function(D) {
            return (D - t.y) / t.k;
          }).map(y.invert));
        }
        function K(D) {
          a++ || D({
            type: "zoomstart"
          });
        }
        function Mt(D) {
          Y(), D({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function lt(D) {
          --a || (D({
            type: "zoomend"
          }), n = null);
        }
        function gt() {
          var D = this, nt = b.of(D, arguments), Ot = 0, Qt = u.select(q(D)).on(c, fe).on(f, Te), ne = w(u.mouse(D)), se = J(D);
          Ei.call(D), K(nt);
          function fe() {
            Ot = 1, E(u.mouse(D), ne), Mt(nt);
          }
          function Te() {
            Qt.on(c, null).on(f, null), se(Ot), lt(nt);
          }
        }
        function L() {
          var D = this, nt = b.of(D, arguments), Ot = {}, Qt = 0, ne, se = ".zoom-" + u.event.changedTouches[0].identifier, fe = "touchmove" + se, Te = "touchend" + se, Fe = [], Re = u.select(D), qe = J(D);
          De(), K(nt), Re.on(l, null).on(p, De);
          function $e() {
            var en = u.touches(D);
            return ne = t.k, en.forEach(function(Ce) {
              Ce.identifier in Ot && (Ot[Ce.identifier] = w(Ce));
            }), en;
          }
          function De() {
            var en = u.event.target;
            u.select(en).on(fe, jn).on(Te, xf), Fe.push(en);
            for (var Ce = u.event.changedTouches, We = 0, un = Ce.length; We < un; ++We)
              Ot[Ce[We].identifier] = null;
            var Ye = $e(), lr = Date.now();
            if (Ye.length === 1) {
              if (lr - _ < 500) {
                var Hn = Ye[0];
                C(D, Hn, Ot[Hn.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), Ht();
              }
              _ = lr;
            } else if (Ye.length > 1) {
              var Hn = Ye[0], Cn = Ye[1], Ri = Hn[0] - Cn[0], pl = Hn[1] - Cn[1];
              Qt = Ri * Ri + pl * pl;
            }
          }
          function jn() {
            var en = u.touches(D), Ce, We, un, Ye;
            Ei.call(D);
            for (var lr = 0, Hn = en.length; lr < Hn; ++lr, Ye = null)
              if (un = en[lr], Ye = Ot[un.identifier]) {
                if (We) break;
                Ce = un, We = Ye;
              }
            if (Ye) {
              var Cn = (Cn = un[0] - Ce[0]) * Cn + (Cn = un[1] - Ce[1]) * Cn, Ri = Qt && Math.sqrt(Cn / Qt);
              Ce = [(Ce[0] + un[0]) / 2, (Ce[1] + un[1]) / 2], We = [(We[0] + Ye[0]) / 2, (We[1] + Ye[1]) / 2], N(Ri * ne);
            }
            _ = null, E(Ce, We), Mt(nt);
          }
          function xf() {
            if (u.event.touches.length) {
              for (var en = u.event.changedTouches, Ce = 0, We = en.length; Ce < We; ++Ce)
                delete Ot[en[Ce].identifier];
              for (var un in Ot)
                return void $e();
            }
            u.selectAll(Fe).on(se, null), Re.on(l, gt).on(p, L), qe(), lt(nt);
          }
        }
        function Q() {
          var D = b.of(this, arguments);
          d ? clearTimeout(d) : (Ei.call(this), e = w(n = r || u.mouse(this)), K(D)), d = setTimeout(function() {
            d = null, lt(D);
          }, 50), Ht(), N(Math.pow(2, he() * 2e-3) * t.k), E(n, e), Mt(D);
        }
        function ot() {
          var D = u.mouse(this), nt = Math.log(t.k) / Math.LN2;
          C(this, D, w(D), u.event.shiftKey ? Math.ceil(nt) - 1 : Math.floor(nt) + 1);
        }
        return u.rebind(v, b, "on");
      };
      var de = [0, 1 / 0], he, Ue;
      u.color = an;
      function an() {
      }
      an.prototype.toString = function() {
        return this.rgb() + "";
      }, u.hsl = Se;
      function Se(t, e, n) {
        return this instanceof Se ? (this.h = +t, this.s = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof Se ? new Se(t.h, t.s, t.l) : la("" + t, ua, Se) : new Se(t, e, n);
      }
      var Tn = Se.prototype = new an();
      Tn.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Se(this.h, this.s, this.l / t);
      }, Tn.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Se(this.h, this.s, t * this.l);
      }, Tn.rgb = function() {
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
        return new Le(s(t + 120), s(t), s(t - 120));
      }
      u.hcl = Qe;
      function Qe(t, e, n) {
        return this instanceof Qe ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof Qe ? new Qe(t.h, t.c, t.l) : t instanceof Ze ? aa(t.l, t.a, t.b) : aa((t = ca((t = u.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new Qe(t, e, n);
      }
      var Hi = Qe.prototype = new an();
      Hi.brighter = function(t) {
        return new Qe(this.h, this.c, Math.min(100, this.l + qr * (arguments.length ? t : 1)));
      }, Hi.darker = function(t) {
        return new Qe(this.h, this.c, Math.max(0, this.l - qr * (arguments.length ? t : 1)));
      }, Hi.rgb = function() {
        return Ui(this.h, this.c, this.l).rgb();
      };
      function Ui(t, e, n) {
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new Ze(n, Math.cos(t *= Tt) * e, Math.sin(t) * e);
      }
      u.lab = Ze;
      function Ze(t, e, n) {
        return this instanceof Ze ? (this.l = +t, this.a = +e, void (this.b = +n)) : arguments.length < 2 ? t instanceof Ze ? new Ze(t.l, t.a, t.b) : t instanceof Qe ? Ui(t.h, t.c, t.l) : ca((t = Le(t)).r, t.g, t.b) : new Ze(t, e, n);
      }
      var qr = 18, na = 0.95047, ra = 1, ia = 1.08883, Gi = Ze.prototype = new an();
      Gi.brighter = function(t) {
        return new Ze(Math.min(100, this.l + qr * (arguments.length ? t : 1)), this.a, this.b);
      }, Gi.darker = function(t) {
        return new Ze(Math.max(0, this.l - qr * (arguments.length ? t : 1)), this.a, this.b);
      }, Gi.rgb = function() {
        return oa(this.l, this.a, this.b);
      };
      function oa(t, e, n) {
        var r = (t + 16) / 116, i = r + e / 500, o = r - n / 200;
        return i = Wi(i) * na, r = Wi(r) * ra, o = Wi(o) * ia, new Le(Vi(3.2404542 * i - 1.5371385 * r - 0.4985314 * o), Vi(-0.969266 * i + 1.8760108 * r + 0.041556 * o), Vi(0.0556434 * i - 0.2040259 * r + 1.0572252 * o));
      }
      function aa(t, e, n) {
        return t > 0 ? new Qe(Math.atan2(n, e) * re, Math.sqrt(e * e + n * n), t) : new Qe(NaN, NaN, t);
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
      u.rgb = Le;
      function Le(t, e, n) {
        return this instanceof Le ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~n)) : arguments.length < 2 ? t instanceof Le ? new Le(t.r, t.g, t.b) : la("" + t, Le, ji) : new Le(t, e, n);
      }
      function sa(t) {
        return new Le(t >> 16, t >> 8 & 255, t & 255);
      }
      function Dr(t) {
        return sa(t) + "";
      }
      var Br = Le.prototype = new an();
      Br.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, n = this.g, r = this.b, i = 30;
        return !e && !n && !r ? new Le(i, i, i) : (e && e < i && (e = i), n && n < i && (n = i), r && r < i && (r = i), new Le(Math.min(255, e / t), Math.min(255, n / t), Math.min(255, r / t)));
      }, Br.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Le(t * this.r, t * this.g, t * this.b);
      }, Br.hsl = function() {
        return ua(this.r, this.g, this.b);
      }, Br.toString = function() {
        return "#" + Xn(this.r) + Xn(this.g) + Xn(this.b);
      };
      function Xn(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function la(t, e, n) {
        var r = 0, i = 0, o = 0, s, a, l;
        if (s = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), s)
          switch (a = s[2].split(","), s[1]) {
            case "hsl":
              return n(parseFloat(a[0]), parseFloat(a[1]) / 100, parseFloat(a[2]) / 100);
            case "rgb":
              return e(Qi(a[0]), Qi(a[1]), Qi(a[2]));
          }
        return (l = Ir.get(t)) ? e(l.r, l.g, l.b) : (t != null && t.charAt(0) === "#" && !isNaN(l = parseInt(t.slice(1), 16)) && (t.length === 4 ? (r = (l & 3840) >> 4, r = r >> 4 | r, i = l & 240, i = i >> 4 | i, o = l & 15, o = o << 4 | o) : t.length === 7 && (r = (l & 16711680) >> 16, i = (l & 65280) >> 8, o = l & 255)), e(r, i, o));
      }
      function ua(t, e, n) {
        var r = Math.min(t /= 255, e /= 255, n /= 255), i = Math.max(t, e, n), o = i - r, s, a, l = (i + r) / 2;
        return o ? (a = l < 0.5 ? o / (i + r) : o / (2 - i - r), t == i ? s = (e - n) / o + (e < n ? 6 : 0) : e == i ? s = (n - t) / o + 2 : s = (t - e) / o + 4, s *= 60) : (s = NaN, a = l > 0 && l < 1 ? 0 : s), new Se(s, a, l);
      }
      function ca(t, e, n) {
        t = Xi(t), e = Xi(e), n = Xi(n);
        var r = Yi((0.4124564 * t + 0.3575761 * e + 0.1804375 * n) / na), i = Yi((0.2126729 * t + 0.7151522 * e + 0.072175 * n) / ra), o = Yi((0.0193339 * t + 0.119192 * e + 0.9503041 * n) / ia);
        return Ze(116 * i - 16, 500 * (r - i), 200 * (i - o));
      }
      function Xi(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function Qi(t) {
        var e = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(e * 2.55) : e;
      }
      var Ir = u.map({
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
      Ir.forEach(function(t, e) {
        Ir.set(t, sa(e));
      });
      function ce(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      u.functor = ce, u.xhr = Zi(St);
      function Zi(t) {
        return function(e, n, r) {
          return arguments.length === 2 && typeof n == "function" && (r = n, n = null), jr(e, n, t, r);
        };
      }
      function jr(t, e, n, r) {
        var i = {}, o = u.dispatch("beforesend", "progress", "load", "error"), s = {}, a = new XMLHttpRequest(), l = null;
        this.XDomainRequest && !("withCredentials" in a) && /^(http(s)?:)?\/\//.test(t) && (a = new XDomainRequest()), "onload" in a ? a.onload = a.onerror = c : a.onreadystatechange = function() {
          a.readyState > 3 && c();
        };
        function c() {
          var f = a.status, d;
          if (!f && Pl(a) || f >= 200 && f < 300 || f === 304) {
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
            return i.send.apply(i, [f].concat(S(arguments)));
          };
        }), i.send = function(f, d, p) {
          if (arguments.length === 2 && typeof d == "function" && (p = d, d = null), a.open(f, t, !0), e != null && !("accept" in s) && (s.accept = e + ",*/*"), a.setRequestHeader) for (var _ in s) a.setRequestHeader(_, s[_]);
          return e != null && a.overrideMimeType && a.overrideMimeType(e), l != null && (a.responseType = l), p != null && i.on("error", p).on("load", function(b) {
            p(null, b);
          }), o.beforesend.call(i, a), a.send(d ?? null), i;
        }, i.abort = function() {
          return a.abort(), i;
        }, u.rebind(i, o, "on"), r == null ? i : i.get(Ol(r));
      }
      function Ol(t) {
        return t.length === 1 ? function(e, n) {
          t(e == null ? n : null);
        } : t;
      }
      function Pl(t) {
        var e = t.responseType;
        return e && e !== "text" ? t.response : t.responseText;
      }
      u.dsv = function(t, e) {
        var n = new RegExp('["' + t + `
]`), r = t.charCodeAt(0);
        function i(c, f, d) {
          arguments.length < 3 && (d = f, f = null);
          var p = jr(c, e, f == null ? o : s(f), d);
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
            var T = g;
            if (c.charCodeAt(T) === 34) {
              for (var N = T; N++ < b; )
                if (c.charCodeAt(N) === 34) {
                  if (c.charCodeAt(N + 1) !== 34) break;
                  ++N;
                }
              g = N + 2;
              var E = c.charCodeAt(N + 1);
              return E === 13 ? (x = !0, c.charCodeAt(N + 2) === 10 && ++g) : E === 10 && (x = !0), c.slice(T + 1, N).replace(/""/g, '"');
            }
            for (; g < b; ) {
              var E = c.charCodeAt(g++), C = 1;
              if (E === 10) x = !0;
              else if (E === 13)
                x = !0, c.charCodeAt(g) === 10 && (++g, ++C);
              else if (E !== r) continue;
              return c.slice(T, g - C);
            }
            return c.slice(T);
          }
          for (; (y = v()) !== p; ) {
            for (var w = []; y !== d && y !== p; )
              w.push(y), y = v();
            f && (w = f(w, m++)) == null || _.push(w);
          }
          return _;
        }, i.format = function(c) {
          if (Array.isArray(c[0])) return i.formatRows(c);
          var f = new Wt(), d = [];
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
      var Hr, Ur, Gr, Wr, fa = this[it(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      u.timer = function() {
        Yr.apply(this, arguments);
      };
      function Yr(t, e, n) {
        var r = arguments.length;
        r < 2 && (e = 0), r < 3 && (n = Date.now());
        var i = n + e, o = {
          c: t,
          t: i,
          n: null
        };
        return Ur ? Ur.n = o : Hr = o, Ur = o, Gr || (Wr = clearTimeout(Wr), Gr = 1, fa(Ji)), o;
      }
      function Ji() {
        var t = da(), e = pa() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(Wr), Wr = setTimeout(Ji, e)), Gr = 0) : (Gr = 1, fa(Ji));
      }
      u.timer.flush = function() {
        da(), pa();
      };
      function da() {
        for (var t = Date.now(), e = Hr; e; )
          t >= e.t && e.c(t - e.t) && (e.c = null), e = e.n;
        return t;
      }
      function pa() {
        for (var t, e = Hr, n = 1 / 0; e; )
          e.c ? (e.t < n && (n = e.t), e = (t = e).n) : e = t ? t.n = e.n : Hr = e.n;
        return Ur = t, n;
      }
      function Ki(t, e) {
        return e - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      u.round = function(t, e) {
        return e ? Math.round(t * (e = Math.pow(10, e))) / e : Math.round(t);
      };
      var Fl = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Ll);
      u.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = u.round(t, Ki(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), Fl[8 + n / 3];
      };
      function Ll(t, e) {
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
      function ql(t) {
        var e = t.decimal, n = t.thousands, r = t.grouping, i = t.currency, o = r && n ? function(s, a) {
          for (var l = s.length, c = [], f = 0, d = r[0], p = 0; l > 0 && d > 0 && (p + d + 1 > a && (d = Math.max(1, a - p)), c.push(s.substring(l -= d, l + d)), !((p += d + 1) > a)); )
            d = r[f = (f + 1) % r.length];
          return c.reverse().join(n);
        } : St;
        return function(s) {
          var a = ha.exec(s), l = a[1] || " ", c = a[2] || ">", f = a[3] || "-", d = a[4] || "", p = a[5], _ = +a[6], b = a[7], g = a[8], m = a[9], y = 1, x = "", v = "", w = !1, T = !0;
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
              T = !1;
            case "d":
              w = !0, g = 0;
              break;
            case "s":
              y = -1, m = "r";
              break;
          }
          d === "$" && (x = i[0], v = i[1]), m == "r" && !g && (m = "g"), g != null && (m == "g" ? g = Math.max(1, Math.min(21, g)) : (m == "e" || m == "f") && (g = Math.max(0, Math.min(20, g)))), m = Dl.get(m) || Bl;
          var N = p && b;
          return function(E) {
            var C = v;
            if (w && E % 1) return "";
            var Y = E < 0 || E === 0 && 1 / E < 0 ? (E = -E, "-") : f === "-" ? "" : f;
            if (y < 0) {
              var K = u.formatPrefix(E, g);
              E = K.scale(E), C = K.symbol + v;
            } else
              E *= y;
            E = m(E, g);
            var Mt = E.lastIndexOf("."), lt, gt;
            if (Mt < 0) {
              var L = T ? E.lastIndexOf("e") : -1;
              L < 0 ? (lt = E, gt = "") : (lt = E.substring(0, L), gt = E.substring(L));
            } else
              lt = E.substring(0, Mt), gt = e + E.substring(Mt + 1);
            !p && b && (lt = o(lt, 1 / 0));
            var Q = x.length + lt.length + gt.length + (N ? 0 : Y.length), ot = Q < _ ? new Array(Q = _ - Q + 1).join(l) : "";
            return N && (lt = o(ot + lt, ot.length ? _ - gt.length : 1 / 0)), Y += x, E = lt + gt, (c === "<" ? Y + E + ot : c === ">" ? ot + Y + E : c === "^" ? ot.substring(0, Q >>= 1) + Y + E + ot.substring(Q) : Y + (N ? E : ot + E)) + C;
          };
        };
      }
      var ha = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Dl = u.map({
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
      function Bl(t) {
        return t + "";
      }
      var Pt = u.time = {}, Ee = Date;
      function hn() {
        this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
      }
      hn.prototype = {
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
          gn.setUTCDate.apply(this._, arguments);
        },
        setDay: function() {
          gn.setUTCDay.apply(this._, arguments);
        },
        setFullYear: function() {
          gn.setUTCFullYear.apply(this._, arguments);
        },
        setHours: function() {
          gn.setUTCHours.apply(this._, arguments);
        },
        setMilliseconds: function() {
          gn.setUTCMilliseconds.apply(this._, arguments);
        },
        setMinutes: function() {
          gn.setUTCMinutes.apply(this._, arguments);
        },
        setMonth: function() {
          gn.setUTCMonth.apply(this._, arguments);
        },
        setSeconds: function() {
          gn.setUTCSeconds.apply(this._, arguments);
        },
        setTime: function() {
          gn.setTime.apply(this._, arguments);
        }
      };
      var gn = Date.prototype;
      function Rn(t, e, n) {
        function r(c) {
          var f = t(c), d = o(f, 1);
          return c - f < d - c ? f : d;
        }
        function i(c) {
          return e(c = t(new Ee(c - 1)), 1), c;
        }
        function o(c, f) {
          return e(c = new Ee(+c), f), c;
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
            Ee = hn;
            var p = new hn();
            return p._ = c, s(p, f, d);
          } finally {
            Ee = Date;
          }
        }
        t.floor = t, t.round = r, t.ceil = i, t.offset = o, t.range = s;
        var l = t.utc = Vr(t);
        return l.floor = l, l.round = Vr(r), l.ceil = Vr(i), l.offset = Vr(o), l.range = a, t;
      }
      function Vr(t) {
        return function(e, n) {
          try {
            Ee = hn;
            var r = new hn();
            return r._ = e, t(r, n)._;
          } finally {
            Ee = Date;
          }
        };
      }
      Pt.year = Rn(function(t) {
        return t = Pt.day(t), t.setMonth(0, 1), t;
      }, function(t, e) {
        t.setFullYear(t.getFullYear() + e);
      }, function(t) {
        return t.getFullYear();
      }), Pt.years = Pt.year.range, Pt.years.utc = Pt.year.utc.range, Pt.day = Rn(function(t) {
        var e = new Ee(2e3, 0);
        return e.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), e;
      }, function(t, e) {
        t.setDate(t.getDate() + e);
      }, function(t) {
        return t.getDate() - 1;
      }), Pt.days = Pt.day.range, Pt.days.utc = Pt.day.utc.range, Pt.dayOfYear = function(t) {
        var e = Pt.year(t);
        return Math.floor((t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, e) {
        e = 7 - e;
        var n = Pt[t] = Rn(function(r) {
          return (r = Pt.day(r)).setDate(r.getDate() - (r.getDay() + e) % 7), r;
        }, function(r, i) {
          r.setDate(r.getDate() + Math.floor(i) * 7);
        }, function(r) {
          var i = Pt.year(r).getDay();
          return Math.floor((Pt.dayOfYear(r) + (i + e) % 7) / 7) - (i !== e);
        });
        Pt[t + "s"] = n.range, Pt[t + "s"].utc = n.utc.range, Pt[t + "OfYear"] = function(r) {
          var i = Pt.year(r).getDay();
          return Math.floor((Pt.dayOfYear(r) + (i + e) % 7) / 7);
        };
      }), Pt.week = Pt.sunday, Pt.weeks = Pt.sunday.range, Pt.weeks.utc = Pt.sunday.utc.range, Pt.weekOfYear = Pt.sundayOfYear;
      function Il(t) {
        var e = t.dateTime, n = t.date, r = t.time, i = t.periods, o = t.days, s = t.shortDays, a = t.months, l = t.shortMonths;
        function c(L) {
          var Q = L.length;
          function ot(D) {
            for (var nt = [], Ot = -1, Qt = 0, ne, se, fe; ++Ot < Q; )
              L.charCodeAt(Ot) === 37 && (nt.push(L.slice(Qt, Ot)), (se = ga[ne = L.charAt(++Ot)]) != null && (ne = L.charAt(++Ot)), (fe = w[ne]) && (ne = fe(D, se ?? (ne === "e" ? " " : "0"))), nt.push(ne), Qt = Ot + 1);
            return nt.push(L.slice(Qt, Ot)), nt.join("");
          }
          return ot.parse = function(D) {
            var nt = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, Ot = f(nt, L, D, 0);
            if (Ot != D.length) return null;
            "p" in nt && (nt.H = nt.H % 12 + nt.p * 12);
            var Qt = nt.Z != null && Ee !== hn, ne = new (Qt ? hn : Ee)();
            return "j" in nt ? ne.setFullYear(nt.y, 0, nt.j) : "W" in nt || "U" in nt ? ("w" in nt || (nt.w = "W" in nt ? 1 : 0), ne.setFullYear(nt.y, 0, 1), ne.setFullYear(nt.y, 0, "W" in nt ? (nt.w + 6) % 7 + nt.W * 7 - (ne.getDay() + 5) % 7 : nt.w + nt.U * 7 - (ne.getDay() + 6) % 7)) : ne.setFullYear(nt.y, nt.m, nt.d), ne.setHours(nt.H + (nt.Z / 100 | 0), nt.M + nt.Z % 100, nt.S, nt.L), Qt ? ne._ : ne;
          }, ot.toString = function() {
            return L;
          }, ot;
        }
        function f(L, Q, ot, D) {
          for (var nt, Ot, Qt, ne = 0, se = Q.length, fe = ot.length; ne < se; ) {
            if (D >= fe) return -1;
            if (nt = Q.charCodeAt(ne++), nt === 37) {
              if (Qt = Q.charAt(ne++), Ot = T[Qt in ga ? Q.charAt(ne++) : Qt], !Ot || (D = Ot(L, ot, D)) < 0) return -1;
            } else if (nt != ot.charCodeAt(D++))
              return -1;
          }
          return D;
        }
        c.utc = function(L) {
          var Q = c(L);
          function ot(D) {
            try {
              Ee = hn;
              var nt = new Ee();
              return nt._ = D, Q(nt);
            } finally {
              Ee = Date;
            }
          }
          return ot.parse = function(D) {
            try {
              Ee = hn;
              var nt = Q.parse(D);
              return nt && nt._;
            } finally {
              Ee = Date;
            }
          }, ot.toString = Q.toString, ot;
        }, c.multi = c.utc.multi = nu;
        var d = u.map(), p = Xr(o), _ = Qr(o), b = Xr(s), g = Qr(s), m = Xr(a), y = Qr(a), x = Xr(l), v = Qr(l);
        i.forEach(function(L, Q) {
          d.set(L.toLowerCase(), Q);
        });
        var w = {
          a: function(L) {
            return s[L.getDay()];
          },
          A: function(L) {
            return o[L.getDay()];
          },
          b: function(L) {
            return l[L.getMonth()];
          },
          B: function(L) {
            return a[L.getMonth()];
          },
          c: c(e),
          d: function(L, Q) {
            return Pe(L.getDate(), Q, 2);
          },
          e: function(L, Q) {
            return Pe(L.getDate(), Q, 2);
          },
          H: function(L, Q) {
            return Pe(L.getHours(), Q, 2);
          },
          I: function(L, Q) {
            return Pe(L.getHours() % 12 || 12, Q, 2);
          },
          j: function(L, Q) {
            return Pe(1 + Pt.dayOfYear(L), Q, 3);
          },
          L: function(L, Q) {
            return Pe(L.getMilliseconds(), Q, 3);
          },
          m: function(L, Q) {
            return Pe(L.getMonth() + 1, Q, 2);
          },
          M: function(L, Q) {
            return Pe(L.getMinutes(), Q, 2);
          },
          p: function(L) {
            return i[+(L.getHours() >= 12)];
          },
          S: function(L, Q) {
            return Pe(L.getSeconds(), Q, 2);
          },
          U: function(L, Q) {
            return Pe(Pt.sundayOfYear(L), Q, 2);
          },
          w: function(L) {
            return L.getDay();
          },
          W: function(L, Q) {
            return Pe(Pt.mondayOfYear(L), Q, 2);
          },
          x: c(n),
          X: c(r),
          y: function(L, Q) {
            return Pe(L.getFullYear() % 100, Q, 2);
          },
          Y: function(L, Q) {
            return Pe(L.getFullYear() % 1e4, Q, 4);
          },
          Z: tu,
          "%": function() {
            return "%";
          }
        }, T = {
          a: N,
          A: E,
          b: C,
          B: Y,
          c: K,
          d: _a,
          e: _a,
          H: ya,
          I: ya,
          j: Ql,
          L: Kl,
          m: Xl,
          M: Zl,
          p: gt,
          S: Jl,
          U: Hl,
          w: jl,
          W: Ul,
          x: Mt,
          X: lt,
          y: Wl,
          Y: Gl,
          Z: Yl,
          "%": eu
        };
        function N(L, Q, ot) {
          b.lastIndex = 0;
          var D = b.exec(Q.slice(ot));
          return D ? (L.w = g.get(D[0].toLowerCase()), ot + D[0].length) : -1;
        }
        function E(L, Q, ot) {
          p.lastIndex = 0;
          var D = p.exec(Q.slice(ot));
          return D ? (L.w = _.get(D[0].toLowerCase()), ot + D[0].length) : -1;
        }
        function C(L, Q, ot) {
          x.lastIndex = 0;
          var D = x.exec(Q.slice(ot));
          return D ? (L.m = v.get(D[0].toLowerCase()), ot + D[0].length) : -1;
        }
        function Y(L, Q, ot) {
          m.lastIndex = 0;
          var D = m.exec(Q.slice(ot));
          return D ? (L.m = y.get(D[0].toLowerCase()), ot + D[0].length) : -1;
        }
        function K(L, Q, ot) {
          return f(L, w.c.toString(), Q, ot);
        }
        function Mt(L, Q, ot) {
          return f(L, w.x.toString(), Q, ot);
        }
        function lt(L, Q, ot) {
          return f(L, w.X.toString(), Q, ot);
        }
        function gt(L, Q, ot) {
          var D = d.get(Q.slice(ot, ot += 2).toLowerCase());
          return D == null ? -1 : (L.p = D, ot);
        }
        return c;
      }
      var ga = {
        "-": "",
        _: " ",
        0: "0"
      }, me = /^\s*\d+/, ma = /^%/;
      function Pe(t, e, n) {
        var r = t < 0 ? "-" : "", i = (r ? -t : t) + "", o = i.length;
        return r + (o < n ? new Array(n - o + 1).join(e) + i : i);
      }
      function Xr(t) {
        return new RegExp("^(?:" + t.map(u.requote).join("|") + ")", "i");
      }
      function Qr(t) {
        for (var e = new vt(), n = -1, r = t.length; ++n < r; ) e.set(t[n].toLowerCase(), n);
        return e;
      }
      function jl(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 1));
        return r ? (t.w = +r[0], n + r[0].length) : -1;
      }
      function Hl(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n));
        return r ? (t.U = +r[0], n + r[0].length) : -1;
      }
      function Ul(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n));
        return r ? (t.W = +r[0], n + r[0].length) : -1;
      }
      function Gl(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 4));
        return r ? (t.y = +r[0], n + r[0].length) : -1;
      }
      function Wl(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 2));
        return r ? (t.y = Vl(+r[0]), n + r[0].length) : -1;
      }
      function Yl(t, e, n) {
        return /^[+-]\d{4}$/.test(e = e.slice(n, n + 5)) ? (t.Z = -e, n + 5) : -1;
      }
      function Vl(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function Xl(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 2));
        return r ? (t.m = r[0] - 1, n + r[0].length) : -1;
      }
      function _a(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 2));
        return r ? (t.d = +r[0], n + r[0].length) : -1;
      }
      function Ql(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 3));
        return r ? (t.j = +r[0], n + r[0].length) : -1;
      }
      function ya(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 2));
        return r ? (t.H = +r[0], n + r[0].length) : -1;
      }
      function Zl(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 2));
        return r ? (t.M = +r[0], n + r[0].length) : -1;
      }
      function Jl(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 2));
        return r ? (t.S = +r[0], n + r[0].length) : -1;
      }
      function Kl(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 3));
        return r ? (t.L = +r[0], n + r[0].length) : -1;
      }
      function tu(t) {
        var e = t.getTimezoneOffset(), n = e > 0 ? "-" : "+", r = V(e) / 60 | 0, i = V(e) % 60;
        return n + Pe(r, "0", 2) + Pe(i, "0", 2);
      }
      function eu(t, e, n) {
        ma.lastIndex = 0;
        var r = ma.exec(e.slice(n, n + 1));
        return r ? n + r[0].length : -1;
      }
      function nu(t) {
        for (var e = t.length, n = -1; ++n < e; ) t[n][0] = this(t[n][0]);
        return function(r) {
          for (var i = 0, o = t[i]; !o[1](r); ) o = t[++i];
          return o[0](r);
        };
      }
      u.locale = function(t) {
        return {
          numberFormat: ql(t),
          timeFormat: Il(t)
        };
      };
      var va = u.locale({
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
      u.format = va.numberFormat, u.geo = {};
      function to() {
      }
      to.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          wa(t, this.t, Zr), wa(Zr.s, this.s, this), this.s ? this.t += Zr.t : this.s = Zr.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var Zr = new to();
      function wa(t, e, n) {
        var r = n.s = t + e, i = r - t, o = r - i;
        n.t = t - o + (e - i);
      }
      u.geo.stream = function(t, e) {
        t && ba.hasOwnProperty(t.type) ? ba[t.type](t, e) : Jr(t, e);
      };
      function Jr(t, e) {
        t && xa.hasOwnProperty(t.type) && xa[t.type](t, e);
      }
      var ba = {
        Feature: function(t, e) {
          Jr(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var n = t.features, r = -1, i = n.length; ++r < i; ) Jr(n[r].geometry, e);
        }
      }, xa = {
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
          Ma(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) Ma(n[r], e);
        },
        GeometryCollection: function(t, e) {
          for (var n = t.geometries, r = -1, i = n.length; ++r < i; ) Jr(n[r], e);
        }
      };
      function eo(t, e, n) {
        var r = -1, i = t.length - n, o;
        for (e.lineStart(); ++r < i; ) o = t[r], e.point(o[0], o[1], o[2]);
        e.lineEnd();
      }
      function Ma(t, e) {
        var n = -1, r = t.length;
        for (e.polygonStart(); ++n < r; ) eo(t[n], e, 1);
        e.polygonEnd();
      }
      u.geo.area = function(t) {
        return Kr = 0, u.geo.stream(t, Ie), Kr;
      };
      var Kr, zn = new to(), Ie = {
        sphere: function() {
          Kr += 4 * Et;
        },
        point: ft,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: function() {
          zn.reset(), Ie.lineStart = ru;
        },
        polygonEnd: function() {
          var t = 2 * zn;
          Kr += t < 0 ? 4 * Et + t : t, Ie.lineStart = Ie.lineEnd = Ie.point = ft;
        }
      };
      function ru() {
        var t, e, n, r, i;
        Ie.point = function(s, a) {
          Ie.point = o, n = (t = s) * Tt, r = Math.cos(a = (e = a) * Tt / 2 + Et / 4), i = Math.sin(a);
        };
        function o(s, a) {
          s *= Tt, a = a * Tt / 2 + Et / 4;
          var l = s - n, c = l >= 0 ? 1 : -1, f = c * l, d = Math.cos(a), p = Math.sin(a), _ = i * p, b = r * d + _ * Math.cos(f), g = _ * c * Math.sin(f);
          zn.add(Math.atan2(g, b)), n = s, r = d, i = p;
        }
        Ie.lineEnd = function() {
          o(t, e);
        };
      }
      function On(t) {
        var e = t[0], n = t[1], r = Math.cos(n);
        return [r * Math.cos(e), r * Math.sin(e), Math.sin(n)];
      }
      function ti(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
      }
      function Qn(t, e) {
        return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
      }
      function no(t, e) {
        t[0] += e[0], t[1] += e[1], t[2] += e[2];
      }
      function ei(t, e) {
        return [t[0] * e, t[1] * e, t[2] * e];
      }
      function ni(t) {
        var e = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= e, t[1] /= e, t[2] /= e;
      }
      function ri(t) {
        return [Math.atan2(t[1], t[0]), Xe(t[2])];
      }
      function ii(t, e) {
        return V(t[0] - e[0]) < H && V(t[1] - e[1]) < H;
      }
      u.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, n, r, i, o, s, a, l, c, f, d = {
          point: p,
          lineStart: b,
          lineEnd: g,
          polygonStart: function() {
            d.point = m, d.lineStart = y, d.lineEnd = x, l = 0, Ie.polygonStart();
          },
          polygonEnd: function() {
            Ie.polygonEnd(), d.point = p, d.lineStart = b, d.lineEnd = g, zn < 0 ? (t = -(n = 180), e = -(r = 90)) : l > H ? r = 90 : l < -H && (e = -90), f[0] = t, f[1] = n;
          }
        };
        function p(N, E) {
          c.push(f = [t = N, n = N]), E < e && (e = E), E > r && (r = E);
        }
        function _(N, E) {
          var C = On([N * Tt, E * Tt]);
          if (a) {
            var Y = Qn(a, C), K = [Y[1], -Y[0], 0], Mt = Qn(K, Y);
            ni(Mt), Mt = ri(Mt);
            var lt = N - i, gt = lt > 0 ? 1 : -1, L = Mt[0] * re * gt, Q = V(lt) > 180;
            if (Q ^ (gt * i < L && L < gt * N)) {
              var ot = Mt[1] * re;
              ot > r && (r = ot);
            } else if (L = (L + 360) % 360 - 180, Q ^ (gt * i < L && L < gt * N)) {
              var ot = -Mt[1] * re;
              ot < e && (e = ot);
            } else
              E < e && (e = E), E > r && (r = E);
            Q ? N < i ? v(t, N) > v(t, n) && (n = N) : v(N, n) > v(t, n) && (t = N) : n >= t ? (N < t && (t = N), N > n && (n = N)) : N > i ? v(t, N) > v(t, n) && (n = N) : v(N, n) > v(t, n) && (t = N);
          } else
            p(N, E);
          a = C, i = N;
        }
        function b() {
          d.point = _;
        }
        function g() {
          f[0] = t, f[1] = n, d.point = p, a = null;
        }
        function m(N, E) {
          if (a) {
            var C = N - i;
            l += V(C) > 180 ? C + (C > 0 ? 360 : -360) : C;
          } else o = N, s = E;
          Ie.point(N, E), _(N, E);
        }
        function y() {
          Ie.lineStart();
        }
        function x() {
          m(o, s), Ie.lineEnd(), V(l) > H && (t = -(n = 180)), f[0] = t, f[1] = n, a = null;
        }
        function v(N, E) {
          return (E -= N) < 0 ? E + 360 : E;
        }
        function w(N, E) {
          return N[0] - E[0];
        }
        function T(N, E) {
          return E[0] <= E[1] ? E[0] <= N && N <= E[1] : N < E[0] || E[1] < N;
        }
        return function(N) {
          r = n = -(t = e = 1 / 0), c = [], u.geo.stream(N, d);
          var E = c.length;
          if (E) {
            c.sort(w);
            for (var C = 1, Y = c[0], K, Mt = [Y]; C < E; ++C)
              K = c[C], T(K[0], Y) || T(K[1], Y) ? (v(Y[0], K[1]) > v(Y[0], Y[1]) && (Y[1] = K[1]), v(K[0], Y[1]) > v(Y[0], Y[1]) && (Y[0] = K[0])) : Mt.push(Y = K);
            for (var lt = -1 / 0, gt, E = Mt.length - 1, C = 0, Y = Mt[E], K; C <= E; Y = K, ++C)
              K = Mt[C], (gt = v(Y[1], K[0])) > lt && (lt = gt, t = K[0], n = Y[1]);
          }
          return c = f = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, r]];
        };
      })(), u.geo.centroid = function(t) {
        gr = oi = Pn = Fn = mn = wn = bn = sn = Zn = Jn = xn = 0, u.geo.stream(t, Je);
        var e = Zn, n = Jn, r = xn, i = e * e + n * n + r * r;
        return i < Vt && (e = wn, n = bn, r = sn, oi < H && (e = Pn, n = Fn, r = mn), i = e * e + n * n + r * r, i < Vt) ? [NaN, NaN] : [Math.atan2(n, e) * re, Xe(r / Math.sqrt(i)) * re];
      };
      var gr, oi, Pn, Fn, mn, wn, bn, sn, Zn, Jn, xn, Je = {
        sphere: ft,
        point: ro,
        lineStart: ka,
        lineEnd: Sa,
        polygonStart: function() {
          Je.lineStart = iu;
        },
        polygonEnd: function() {
          Je.lineStart = ka;
        }
      };
      function ro(t, e) {
        t *= Tt;
        var n = Math.cos(e *= Tt);
        mr(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function mr(t, e, n) {
        ++gr, Pn += (t - Pn) / gr, Fn += (e - Fn) / gr, mn += (n - mn) / gr;
      }
      function ka() {
        var t, e, n;
        Je.point = function(i, o) {
          i *= Tt;
          var s = Math.cos(o *= Tt);
          t = s * Math.cos(i), e = s * Math.sin(i), n = Math.sin(o), Je.point = r, mr(t, e, n);
        };
        function r(i, o) {
          i *= Tt;
          var s = Math.cos(o *= Tt), a = s * Math.cos(i), l = s * Math.sin(i), c = Math.sin(o), f = Math.atan2(Math.sqrt((f = e * c - n * l) * f + (f = n * a - t * c) * f + (f = t * l - e * a) * f), t * a + e * l + n * c);
          oi += f, wn += f * (t + (t = a)), bn += f * (e + (e = l)), sn += f * (n + (n = c)), mr(t, e, n);
        }
      }
      function Sa() {
        Je.point = ro;
      }
      function iu() {
        var t, e, n, r, i;
        Je.point = function(s, a) {
          t = s, e = a, Je.point = o, s *= Tt;
          var l = Math.cos(a *= Tt);
          n = l * Math.cos(s), r = l * Math.sin(s), i = Math.sin(a), mr(n, r, i);
        }, Je.lineEnd = function() {
          o(t, e), Je.lineEnd = Sa, Je.point = ro;
        };
        function o(s, a) {
          s *= Tt;
          var l = Math.cos(a *= Tt), c = l * Math.cos(s), f = l * Math.sin(s), d = Math.sin(a), p = r * d - i * f, _ = i * c - n * d, b = n * f - r * c, g = Math.sqrt(p * p + _ * _ + b * b), m = n * c + r * f + i * d, y = g && -$n(m) / g, x = Math.atan2(g, m);
          Zn += y * p, Jn += y * _, xn += y * b, oi += x, wn += x * (n + (n = c)), bn += x * (r + (r = f)), sn += x * (i + (i = d)), mr(n, r, i);
        }
      }
      function Ca(t, e) {
        function n(r, i) {
          return r = t(r, i), e(r[0], r[1]);
        }
        return t.invert && e.invert && (n.invert = function(r, i) {
          return r = e.invert(r, i), r && t.invert(r[0], r[1]);
        }), n;
      }
      function _r() {
        return !0;
      }
      function Aa(t, e, n, r, i) {
        var o = [], s = [];
        if (t.forEach(function(g) {
          if (!((m = g.length - 1) <= 0)) {
            var m, y = g[0], x = g[m];
            if (ii(y, x)) {
              i.lineStart();
              for (var v = 0; v < m; ++v) i.point((y = g[v])[0], y[1]);
              i.lineEnd();
              return;
            }
            var w = new ai(y, g, null, !0), T = new ai(y, null, w, !1);
            w.o = T, o.push(w), s.push(T), w = new ai(x, g, null, !1), T = new ai(x, null, w, !0), w.o = T, o.push(w), s.push(T);
          }
        }), s.sort(e), Ea(o), Ea(s), !!o.length) {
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
      function Ea(t) {
        if (e = t.length) {
          for (var e, n = 0, r = t[0], i; ++n < e; )
            r.n = i = t[n], i.p = r, r = i;
          r.n = i = t[0], i.p = r;
        }
      }
      function ai(t, e, n, r) {
        this.x = t, this.z = e, this.o = n, this.e = r, this.v = !1, this.n = this.p = null;
      }
      function $a(t, e, n, r) {
        return function(i, o) {
          var s = e(o), a = i.invert(r[0], r[1]), l = {
            point: c,
            lineStart: d,
            lineEnd: p,
            polygonStart: function() {
              l.point = v, l.lineStart = w, l.lineEnd = T, _ = [], y = [];
            },
            polygonEnd: function() {
              l.point = c, l.lineStart = d, l.lineEnd = p, _ = u.merge(_);
              var N = cu(a, y);
              _.length ? (m || (o.polygonStart(), m = !0), Aa(_, au, N, n, o)) : N && (m || (o.polygonStart(), m = !0), o.lineStart(), n(null, null, 1, o), o.lineEnd()), m && (o.polygonEnd(), m = !1), _ = y = null;
            },
            sphere: function() {
              o.polygonStart(), o.lineStart(), n(null, null, 1, o), o.lineEnd(), o.polygonEnd();
            }
          };
          function c(N, E) {
            var C = i(N, E);
            t(N = C[0], E = C[1]) && o.point(N, E);
          }
          function f(N, E) {
            var C = i(N, E);
            s.point(C[0], C[1]);
          }
          function d() {
            l.point = f, s.lineStart();
          }
          function p() {
            l.point = c, s.lineEnd();
          }
          var _, b = Na(), g = e(b), m = !1, y, x;
          function v(N, E) {
            x.push([N, E]);
            var C = i(N, E);
            g.point(C[0], C[1]);
          }
          function w() {
            g.lineStart(), x = [];
          }
          function T() {
            v(x[0][0], x[0][1]), g.lineEnd();
            var N = g.clean(), E = b.buffer(), C, Y = E.length;
            if (x.pop(), y.push(x), x = null, !!Y) {
              if (N & 1) {
                C = E[0];
                var Y = C.length - 1, K = -1, Mt;
                if (Y > 0) {
                  for (m || (o.polygonStart(), m = !0), o.lineStart(); ++K < Y; ) o.point((Mt = C[K])[0], Mt[1]);
                  o.lineEnd();
                }
                return;
              }
              Y > 1 && N & 2 && E.push(E.pop().concat(E.shift())), _.push(E.filter(ou));
            }
          }
          return l;
        };
      }
      function ou(t) {
        return t.length > 1;
      }
      function Na() {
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
      function au(t, e) {
        return ((t = t.x)[0] < 0 ? t[1] - oe - H : oe - t[1]) - ((e = e.x)[0] < 0 ? e[1] - oe - H : oe - e[1]);
      }
      var Ta = $a(_r, su, uu, [-Et, -Et / 2]);
      function su(t) {
        var e = NaN, n = NaN, r = NaN, i;
        return {
          lineStart: function() {
            t.lineStart(), i = 1;
          },
          point: function(o, s) {
            var a = o > 0 ? Et : -Et, l = V(o - e);
            V(l - Et) < H ? (t.point(e, n = (n + s) / 2 > 0 ? oe : -oe), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), t.point(o, n), i = 0) : r !== a && l >= Et && (V(e - r) < H && (e -= r * H), V(o - a) < H && (o -= a * H), n = lu(e, n, o, s), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), i = 0), t.point(e = o, n = s), r = a;
          },
          lineEnd: function() {
            t.lineEnd(), e = n = NaN;
          },
          clean: function() {
            return 2 - i;
          }
        };
      }
      function lu(t, e, n, r) {
        var i, o, s = Math.sin(t - n);
        return V(s) > H ? Math.atan((Math.sin(e) * (o = Math.cos(r)) * Math.sin(n) - Math.sin(r) * (i = Math.cos(e)) * Math.sin(t)) / (i * o * s)) : (e + r) / 2;
      }
      function uu(t, e, n, r) {
        var i;
        if (t == null)
          i = n * oe, r.point(-Et, i), r.point(0, i), r.point(Et, i), r.point(Et, 0), r.point(Et, -i), r.point(0, -i), r.point(-Et, -i), r.point(-Et, 0), r.point(-Et, i);
        else if (V(t[0] - e[0]) > H) {
          var o = t[0] < e[0] ? Et : -Et;
          i = n * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
        } else
          r.point(e[0], e[1]);
      }
      function cu(t, e) {
        var n = t[0], r = t[1], i = [Math.sin(n), -Math.cos(n), 0], o = 0, s = 0;
        zn.reset();
        for (var a = 0, l = e.length; a < l; ++a) {
          var c = e[a], f = c.length;
          if (f)
            for (var d = c[0], p = d[0], _ = d[1] / 2 + Et / 4, b = Math.sin(_), g = Math.cos(_), m = 1; ; ) {
              m === f && (m = 0), t = c[m];
              var y = t[0], x = t[1] / 2 + Et / 4, v = Math.sin(x), w = Math.cos(x), T = y - p, N = T >= 0 ? 1 : -1, E = N * T, C = E > Et, Y = b * v;
              if (zn.add(Math.atan2(Y * N * Math.sin(E), g * w + Y * Math.cos(E))), o += C ? T + N * ie : T, C ^ p >= n ^ y >= n) {
                var K = Qn(On(d), On(t));
                ni(K);
                var Mt = Qn(i, K);
                ni(Mt);
                var lt = (C ^ T >= 0 ? -1 : 1) * Xe(Mt[2]);
                (r > lt || r === lt && (K[0] || K[1])) && (s += C ^ T >= 0 ? 1 : -1);
              }
              if (!m++) break;
              p = y, b = v, g = w, d = t;
            }
        }
        return (o < -H || o < H && zn < -H) ^ s & 1;
      }
      function fu(t) {
        var e = Math.cos(t), n = e > 0, r = V(e) > H, i = uo(t, 6 * Tt);
        return $a(o, s, i, n ? [0, -t] : [-Et, t - Et]);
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
              var y = [g, m], x, v = o(g, m), w = n ? v ? 0 : l(g, m) : v ? l(g + (g < 0 ? Et : -Et), m) : 0;
              if (!f && (_ = p = v) && c.lineStart(), v !== p && (x = a(f, y), (ii(f, x) || ii(y, x)) && (y[0] += H, y[1] += H, v = o(y[0], y[1]))), v !== p)
                b = 0, v ? (c.lineStart(), x = a(y, f), c.point(x[0], x[1])) : (x = a(f, y), c.point(x[0], x[1]), c.lineEnd()), f = x;
              else if (r && f && n ^ v) {
                var T;
                !(w & d) && (T = a(y, f, !0)) && (b = 0, n ? (c.lineStart(), c.point(T[0][0], T[0][1]), c.point(T[1][0], T[1][1]), c.lineEnd()) : (c.point(T[1][0], T[1][1]), c.lineEnd(), c.lineStart(), c.point(T[0][0], T[0][1])));
              }
              v && (!f || !ii(f, y)) && c.point(y[0], y[1]), f = y, p = v, d = w;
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
          var p = On(c), _ = On(f), b = [1, 0, 0], g = Qn(p, _), m = ti(g, g), y = g[0], x = m - y * y;
          if (!x) return !d && c;
          var v = e * m / x, w = -e * y / x, T = Qn(b, g), N = ei(b, v), E = ei(g, w);
          no(N, E);
          var C = T, Y = ti(N, C), K = ti(C, C), Mt = Y * Y - K * (ti(N, N) - 1);
          if (!(Mt < 0)) {
            var lt = Math.sqrt(Mt), gt = ei(C, (-Y - lt) / K);
            if (no(gt, N), gt = ri(gt), !d) return gt;
            var L = c[0], Q = f[0], ot = c[1], D = f[1], nt;
            Q < L && (nt = L, L = Q, Q = nt);
            var Ot = Q - L, Qt = V(Ot - Et) < H, ne = Qt || Ot < H;
            if (!Qt && D < ot && (nt = ot, ot = D, D = nt), ne ? Qt ? ot + D > 0 ^ gt[1] < (V(gt[0] - L) < H ? ot : D) : ot <= gt[1] && gt[1] <= D : Ot > Et ^ (L <= gt[0] && gt[0] <= Q)) {
              var se = ei(C, (-Y + lt) / K);
              return no(se, N), [gt, ri(se)];
            }
          }
        }
        function l(c, f) {
          var d = n ? t : Et - t, p = 0;
          return c < -d ? p |= 1 : c > d && (p |= 2), f < -d ? p |= 4 : f > d && (p |= 8), p;
        }
      }
      function Ra(t, e, n, r) {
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
      var si = 1e9;
      u.geo.clipExtent = function() {
        var t, e, n, r, i, o, s = {
          stream: function(a) {
            return i && (i.valid = !1), i = o(a), i.valid = !0, i;
          },
          extent: function(a) {
            return arguments.length ? (o = za(t = +a[0][0], e = +a[0][1], n = +a[1][0], r = +a[1][1]), i && (i.valid = !1, i = null), s) : [[t, e], [n, r]];
          }
        };
        return s.extent([[0, 0], [960, 500]]);
      };
      function za(t, e, n, r) {
        return function(a) {
          var l = a, c = Na(), f = Ra(t, e, n, r), d, p, _, b = {
            point: x,
            lineStart: Mt,
            lineEnd: lt,
            polygonStart: function() {
              a = c, d = [], p = [], K = !0;
            },
            polygonEnd: function() {
              a = l, d = u.merge(d);
              var L = g([t, r]), Q = K && L, ot = d.length;
              (Q || ot) && (a.polygonStart(), Q && (a.lineStart(), m(null, null, 1, a), a.lineEnd()), ot && Aa(d, o, L, m, a), a.polygonEnd()), d = p = _ = null;
            }
          };
          function g(L) {
            for (var Q = 0, ot = p.length, D = L[1], nt = 0; nt < ot; ++nt)
              for (var Ot = 1, Qt = p[nt], ne = Qt.length, se = Qt[0], fe; Ot < ne; ++Ot)
                fe = Qt[Ot], se[1] <= D ? fe[1] > D && vn(se, fe, L) > 0 && ++Q : fe[1] <= D && vn(se, fe, L) < 0 && --Q, se = fe;
            return Q !== 0;
          }
          function m(L, Q, ot, D) {
            var nt = 0, Ot = 0;
            if (L == null || (nt = i(L, ot)) !== (Ot = i(Q, ot)) || s(L, Q) < 0 ^ ot > 0)
              do
                D.point(nt === 0 || nt === 3 ? t : n, nt > 1 ? r : e);
              while ((nt = (nt + ot + 4) % 4) !== Ot);
            else
              D.point(Q[0], Q[1]);
          }
          function y(L, Q) {
            return t <= L && L <= n && e <= Q && Q <= r;
          }
          function x(L, Q) {
            y(L, Q) && a.point(L, Q);
          }
          var v, w, T, N, E, C, Y, K;
          function Mt() {
            b.point = gt, p && p.push(_ = []), Y = !0, C = !1, N = E = NaN;
          }
          function lt() {
            d && (gt(v, w), T && C && c.rejoin(), d.push(c.buffer())), b.point = x, C && a.lineEnd();
          }
          function gt(L, Q) {
            L = Math.max(-si, Math.min(si, L)), Q = Math.max(-si, Math.min(si, Q));
            var ot = y(L, Q);
            if (p && _.push([L, Q]), Y)
              v = L, w = Q, T = ot, Y = !1, ot && (a.lineStart(), a.point(L, Q));
            else if (ot && C) a.point(L, Q);
            else {
              var D = {
                a: {
                  x: N,
                  y: E
                },
                b: {
                  x: L,
                  y: Q
                }
              };
              f(D) ? (C || (a.lineStart(), a.point(D.a.x, D.a.y)), a.point(D.b.x, D.b.y), ot || a.lineEnd(), K = !1) : ot && (a.lineStart(), a.point(L, Q), K = !1);
            }
            N = L, E = Q, C = ot;
          }
          return b;
        };
        function i(a, l) {
          return V(a[0] - t) < H ? l > 0 ? 0 : 3 : V(a[0] - n) < H ? l > 0 ? 2 : 1 : V(a[1] - e) < H ? l > 0 ? 1 : 0 : l > 0 ? 3 : 2;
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
        var e = 0, n = Et / 3, r = so(t), i = r(e, n);
        return i.parallels = function(o) {
          return arguments.length ? r(e = o[0] * Et / 180, n = o[1] * Et / 180) : [e / Et * 180, n / Et * 180];
        }, i;
      }
      function Oa(t, e) {
        var n = Math.sin(t), r = (n + Math.sin(e)) / 2, i = 1 + n * (2 * r - n), o = Math.sqrt(i) / r;
        function s(a, l) {
          var c = Math.sqrt(i - 2 * r * Math.sin(l)) / r;
          return [c * Math.sin(a *= r), o - c * Math.cos(a)];
        }
        return s.invert = function(a, l) {
          var c = o - l;
          return [Math.atan2(a, c) / r, Xe((i - (a * a + c * c) * r * r) / (2 * r))];
        }, s;
      }
      (u.geo.conicEqualArea = function() {
        return io(Oa);
      }).raw = Oa, u.geo.albers = function() {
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
          return o = t.translate(c).clipExtent([[d - 0.455 * f, p - 0.238 * f], [d + 0.455 * f, p + 0.238 * f]]).stream(i).point, s = e.translate([d - 0.307 * f, p + 0.201 * f]).clipExtent([[d - 0.425 * f + H, p + 0.12 * f + H], [d - 0.214 * f - H, p + 0.234 * f - H]]).stream(i).point, a = n.translate([d - 0.205 * f, p + 0.212 * f]).clipExtent([[d - 0.214 * f + H, p + 0.166 * f + H], [d - 0.115 * f - H, p + 0.234 * f - H]]).stream(i).point, l;
        }, l.scale(1070);
      };
      var oo, ao, Mn = {
        point: ft,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: function() {
          ao = 0, Mn.lineStart = du;
        },
        polygonEnd: function() {
          Mn.lineStart = Mn.lineEnd = Mn.point = ft, oo += V(ao / 2);
        }
      };
      function du() {
        var t, e, n, r;
        Mn.point = function(o, s) {
          Mn.point = i, t = n = o, e = r = s;
        };
        function i(o, s) {
          ao += r * o - n * s, n = o, r = s;
        }
        Mn.lineEnd = function() {
          i(t, e);
        };
      }
      var li, ui, ci, fi, pu = {
        point: hu,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: ft,
        polygonEnd: ft
      };
      function hu(t, e) {
        t < li && (li = t), t > ci && (ci = t), e < ui && (ui = e), e > fi && (fi = e);
      }
      function gu() {
        var t = Pa(4.5), e = [], n = {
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
            return t = Pa(l), n;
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
      function Pa(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var Ke = {
        point: Ln,
        lineStart: Fa,
        lineEnd: La,
        polygonStart: function() {
          Ke.lineStart = mu;
        },
        polygonEnd: function() {
          Ke.point = Ln, Ke.lineStart = Fa, Ke.lineEnd = La;
        }
      };
      function Ln(t, e) {
        Pn += t, Fn += e, ++mn;
      }
      function Fa() {
        var t, e;
        Ke.point = function(r, i) {
          Ke.point = n, Ln(t = r, e = i);
        };
        function n(r, i) {
          var o = r - t, s = i - e, a = Math.sqrt(o * o + s * s);
          wn += a * (t + r) / 2, bn += a * (e + i) / 2, sn += a, Ln(t = r, e = i);
        }
      }
      function La() {
        Ke.point = Ln;
      }
      function mu() {
        var t, e, n, r;
        Ke.point = function(o, s) {
          Ke.point = i, Ln(t = n = o, e = r = s);
        };
        function i(o, s) {
          var a = o - n, l = s - r, c = Math.sqrt(a * a + l * l);
          wn += c * (n + o) / 2, bn += c * (r + s) / 2, sn += c, c = r * o - n * s, Zn += c * (n + o), Jn += c * (r + s), xn += c * 3, Ln(n = o, r = s);
        }
        Ke.lineEnd = function() {
          i(t, e);
        };
      }
      function _u(t) {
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
          result: ft
        };
        function r(l, c) {
          t.moveTo(l + e, c), t.arc(l, c, e, 0, ie);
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
      function qa(t) {
        var e = 0.5, n = Math.cos(30 * Tt), r = 16;
        function i(l) {
          return (r ? s : o)(l);
        }
        function o(l) {
          return Ba(l, function(c, f) {
            c = t(c, f), l.point(c[0], c[1]);
          });
        }
        function s(l) {
          var c, f, d, p, _, b, g, m, y, x, v, w, T = {
            point: N,
            lineStart: E,
            lineEnd: Y,
            polygonStart: function() {
              l.polygonStart(), T.lineStart = K;
            },
            polygonEnd: function() {
              l.polygonEnd(), T.lineStart = E;
            }
          };
          function N(gt, L) {
            gt = t(gt, L), l.point(gt[0], gt[1]);
          }
          function E() {
            m = NaN, T.point = C, l.lineStart();
          }
          function C(gt, L) {
            var Q = On([gt, L]), ot = t(gt, L);
            a(m, y, g, x, v, w, m = ot[0], y = ot[1], g = gt, x = Q[0], v = Q[1], w = Q[2], r, l), l.point(m, y);
          }
          function Y() {
            T.point = N, l.lineEnd();
          }
          function K() {
            E(), T.point = Mt, T.lineEnd = lt;
          }
          function Mt(gt, L) {
            C(c = gt, L), f = m, d = y, p = x, _ = v, b = w, T.point = C;
          }
          function lt() {
            a(m, y, g, x, v, w, f, d, c, p, _, b, r, l), T.lineEnd = Y, Y();
          }
          return T;
        }
        function a(l, c, f, d, p, _, b, g, m, y, x, v, w, T) {
          var N = b - l, E = g - c, C = N * N + E * E;
          if (C > 4 * e && w--) {
            var Y = d + y, K = p + x, Mt = _ + v, lt = Math.sqrt(Y * Y + K * K + Mt * Mt), gt = Math.asin(Mt /= lt), L = V(V(Mt) - 1) < H || V(f - m) < H ? (f + m) / 2 : Math.atan2(K, Y), Q = t(L, gt), ot = Q[0], D = Q[1], nt = ot - l, Ot = D - c, Qt = E * nt - N * Ot;
            (Qt * Qt / C > e || V((N * nt + E * Ot) / C - 0.5) > 0.3 || d * y + p * x + _ * v < n) && (a(l, c, f, d, p, _, ot, D, L, Y /= lt, K /= lt, Mt, w, T), T.point(ot, D), a(ot, D, L, Y, K, Mt, b, g, m, y, x, v, w, T));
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
          return oo = 0, u.geo.stream(l, r(Mn)), oo;
        }, s.centroid = function(l) {
          return Pn = Fn = mn = wn = bn = sn = Zn = Jn = xn = 0, u.geo.stream(l, r(Ke)), xn ? [Zn / xn, Jn / xn] : sn ? [wn / sn, bn / sn] : mn ? [Pn / mn, Fn / mn] : [NaN, NaN];
        }, s.bounds = function(l) {
          return ci = fi = -(li = ui = 1 / 0), u.geo.stream(l, r(pu)), [[li, ui], [ci, fi]];
        }, s.projection = function(l) {
          return arguments.length ? (r = (e = l) ? l.stream || yu(l) : St, a()) : e;
        }, s.context = function(l) {
          return arguments.length ? (i = (n = l) == null ? new gu() : new _u(l), typeof t != "function" && i.pointRadius(t), a()) : n;
        }, s.pointRadius = function(l) {
          return arguments.length ? (t = typeof l == "function" ? l : (i.pointRadius(+l), +l), s) : t;
        };
        function a() {
          return o = null, s;
        }
        return s.projection(u.geo.albersUsa()).context(null);
      };
      function yu(t) {
        var e = qa(function(n, r) {
          return t([n * re, r * re]);
        });
        return function(n) {
          return Ia(e(n));
        };
      }
      u.geo.transform = function(t) {
        return {
          stream: function(e) {
            var n = new Da(e);
            for (var r in t) n[r] = t[r];
            return n;
          }
        };
      };
      function Da(t) {
        this.stream = t;
      }
      Da.prototype = {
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
      function Ba(t, e) {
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
      u.geo.projection = kn, u.geo.projectionMutator = so;
      function kn(t) {
        return so(function() {
          return t;
        })();
      }
      function so(t) {
        var e, n, r, i = qa(function(C, Y) {
          return C = e(C, Y), [C[0] * o + _, b - C[1] * o];
        }), o = 150, s = 480, a = 250, l = 0, c = 0, f = 0, d = 0, p = 0, _, b, g = Ta, m = St, y = null, x = null, v;
        function w(C) {
          return C = r(C[0] * Tt, C[1] * Tt), [C[0] * o + _, b - C[1] * o];
        }
        function T(C) {
          return C = r.invert((C[0] - _) / o, (b - C[1]) / o), C && [C[0] * re, C[1] * re];
        }
        w.stream = function(C) {
          return v && (v.valid = !1), v = Ia(g(n, i(m(C)))), v.valid = !0, v;
        }, w.clipAngle = function(C) {
          return arguments.length ? (g = C == null ? (y = C, Ta) : fu((y = +C) * Tt), E()) : y;
        }, w.clipExtent = function(C) {
          return arguments.length ? (x = C, m = C ? za(C[0][0], C[0][1], C[1][0], C[1][1]) : St, E()) : x;
        }, w.scale = function(C) {
          return arguments.length ? (o = +C, N()) : o;
        }, w.translate = function(C) {
          return arguments.length ? (s = +C[0], a = +C[1], N()) : [s, a];
        }, w.center = function(C) {
          return arguments.length ? (l = C[0] % 360 * Tt, c = C[1] % 360 * Tt, N()) : [l * re, c * re];
        }, w.rotate = function(C) {
          return arguments.length ? (f = C[0] % 360 * Tt, d = C[1] % 360 * Tt, p = C.length > 2 ? C[2] % 360 * Tt : 0, N()) : [f * re, d * re, p * re];
        }, u.rebind(w, i, "precision");
        function N() {
          r = Ca(n = lo(f, d, p), e);
          var C = e(l, c);
          return _ = s - C[0] * o, b = a + C[1] * o, E();
        }
        function E() {
          return v && (v.valid = !1, v = null), w;
        }
        return function() {
          return e = t.apply(this, arguments), w.invert = e.invert && T, N();
        };
      }
      function Ia(t) {
        return Ba(t, function(e, n) {
          t.point(e * Tt, n * Tt);
        });
      }
      function yr(t, e) {
        return [t, e];
      }
      (u.geo.equirectangular = function() {
        return kn(yr);
      }).raw = yr.invert = yr, u.geo.rotation = function(t) {
        t = lo(t[0] % 360 * Tt, t[1] * Tt, t.length > 2 ? t[2] * Tt : 0);
        function e(n) {
          return n = t(n[0] * Tt, n[1] * Tt), n[0] *= re, n[1] *= re, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * Tt, n[1] * Tt), n[0] *= re, n[1] *= re, n;
        }, e;
      };
      function ja(t, e) {
        return [t > Et ? t - ie : t < -Et ? t + ie : t, e];
      }
      ja.invert = yr;
      function lo(t, e, n) {
        return t ? e || n ? Ca(Ua(t), Ga(e, n)) : Ua(t) : e || n ? Ga(e, n) : ja;
      }
      function Ha(t) {
        return function(e, n) {
          return e += t, [e > Et ? e - ie : e < -Et ? e + ie : e, n];
        };
      }
      function Ua(t) {
        var e = Ha(t);
        return e.invert = Ha(-t), e;
      }
      function Ga(t, e) {
        var n = Math.cos(t), r = Math.sin(t), i = Math.cos(e), o = Math.sin(e);
        function s(a, l) {
          var c = Math.cos(l), f = Math.cos(a) * c, d = Math.sin(a) * c, p = Math.sin(l), _ = p * n + f * r;
          return [Math.atan2(d * i - _ * o, f * n - p * r), Xe(_ * i + d * o)];
        }
        return s.invert = function(a, l) {
          var c = Math.cos(l), f = Math.cos(a) * c, d = Math.sin(a) * c, p = Math.sin(l), _ = p * i - d * o;
          return [Math.atan2(d * i + p * o, f * n + _ * r), Xe(_ * n - f * r)];
        }, s;
      }
      u.geo.circle = function() {
        var t = [0, 0], e, n = 6, r;
        function i() {
          var o = typeof t == "function" ? t.apply(this, arguments) : t, s = lo(-o[0] * Tt, -o[1] * Tt, 0).invert, a = [];
          return r(null, null, 1, {
            point: function(l, c) {
              a.push(l = s(l, c)), l[0] *= re, l[1] *= re;
            }
          }), {
            type: "Polygon",
            coordinates: [a]
          };
        }
        return i.origin = function(o) {
          return arguments.length ? (t = o, i) : t;
        }, i.angle = function(o) {
          return arguments.length ? (r = uo((e = +o) * Tt, n * Tt), i) : e;
        }, i.precision = function(o) {
          return arguments.length ? (r = uo(e * Tt, (n = +o) * Tt), i) : n;
        }, i.angle(90);
      };
      function uo(t, e) {
        var n = Math.cos(t), r = Math.sin(t);
        return function(i, o, s, a) {
          var l = s * e;
          i != null ? (i = Wa(n, i), o = Wa(n, o), (s > 0 ? i < o : i > o) && (i += s * ie)) : (i = t + s * ie, o = t - 0.5 * l);
          for (var c, f = i; s > 0 ? f > o : f < o; f -= l)
            a.point((c = ri([n, -r * Math.cos(f), -r * Math.sin(f)]))[0], c[1]);
        };
      }
      function Wa(t, e) {
        var n = On(e);
        n[0] -= t, ni(n);
        var r = $n(-n[1]);
        return ((-n[2] < 0 ? -r : r) + 2 * Math.PI - H) % (2 * Math.PI);
      }
      u.geo.distance = function(t, e) {
        var n = (e[0] - t[0]) * Tt, r = t[1] * Tt, i = e[1] * Tt, o = Math.sin(n), s = Math.cos(n), a = Math.sin(r), l = Math.cos(r), c = Math.sin(i), f = Math.cos(i), d;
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
            return V(v % f) > H;
          }).map(p)).concat(u.range(Math.ceil(o / c) * c, i, c).filter(function(v) {
            return V(v % d) > H;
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
          return arguments.length ? (m = +v, p = Ya(o, i, 90), _ = Va(e, t, m), b = Ya(a, s, 90), g = Va(r, n, m), y) : m;
        }, y.majorExtent([[-180, -90 + H], [180, 90 - H]]).minorExtent([[-180, -80 - H], [180, 80 + H]]);
      };
      function Ya(t, e, n) {
        var r = u.range(t, e - H, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [i, o];
          });
        };
      }
      function Va(t, e, n) {
        var r = u.range(t, e - H, n).concat(e);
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
        return vu(t[0] * Tt, t[1] * Tt, e[0] * Tt, e[1] * Tt);
      };
      function vu(t, e, n, r) {
        var i = Math.cos(e), o = Math.sin(e), s = Math.cos(r), a = Math.sin(r), l = i * Math.cos(t), c = i * Math.sin(t), f = s * Math.cos(n), d = s * Math.sin(n), p = 2 * Math.asin(Math.sqrt(on(r - e) + i * s * on(n - t))), _ = 1 / Math.sin(p), b = p ? function(g) {
          var m = Math.sin(g *= p) * _, y = Math.sin(p - g) * _, x = y * l + m * f, v = y * c + m * d, w = y * o + m * a;
          return [Math.atan2(v, x) * re, Math.atan2(w, Math.sqrt(x * x + v * v)) * re];
        } : function() {
          return [t * re, e * re];
        };
        return b.distance = p, b;
      }
      u.geo.length = function(t) {
        return po = 0, u.geo.stream(t, Kn), po;
      };
      var po, Kn = {
        sphere: ft,
        point: ft,
        lineStart: wu,
        lineEnd: ft,
        polygonStart: ft,
        polygonEnd: ft
      };
      function wu() {
        var t, e, n;
        Kn.point = function(i, o) {
          t = i * Tt, e = Math.sin(o *= Tt), n = Math.cos(o), Kn.point = r;
        }, Kn.lineEnd = function() {
          Kn.point = Kn.lineEnd = ft;
        };
        function r(i, o) {
          var s = Math.sin(o *= Tt), a = Math.cos(o), l = V((i *= Tt) - t), c = Math.cos(l);
          po += Math.atan2(Math.sqrt((l = a * Math.sin(l)) * l + (l = n * s - e * a * c) * l), e * s + n * a * c), t = i, e = s, n = a;
        }
      }
      function vr(t, e) {
        function n(r, i) {
          var o = Math.cos(r), s = Math.cos(i), a = t(o * s);
          return [a * s * Math.sin(r), a * Math.sin(i)];
        }
        return n.invert = function(r, i) {
          var o = Math.sqrt(r * r + i * i), s = e(o), a = Math.sin(s), l = Math.cos(s);
          return [Math.atan2(r * a, o * l), Math.asin(o && i * a / o)];
        }, n;
      }
      var Xa = vr(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (u.geo.azimuthalEqualArea = function() {
        return kn(Xa);
      }).raw = Xa;
      var Qa = vr(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, St);
      (u.geo.azimuthalEquidistant = function() {
        return kn(Qa);
      }).raw = Qa;
      function Za(t, e) {
        var n = Math.cos(t), r = function(a) {
          return Math.tan(Et / 4 + a / 2);
        }, i = t === e ? Math.sin(t) : Math.log(n / Math.cos(e)) / Math.log(r(e) / r(t)), o = n * Math.pow(r(t), i) / i;
        if (!i) return di;
        function s(a, l) {
          o > 0 ? l < -oe + H && (l = -oe + H) : l > oe - H && (l = oe - H);
          var c = o / Math.pow(r(l), i);
          return [c * Math.sin(i * a), o - c * Math.cos(i * a)];
        }
        return s.invert = function(a, l) {
          var c = o - l, f = Oe(i) * Math.sqrt(a * a + c * c);
          return [Math.atan2(a, c) / i, 2 * Math.atan(Math.pow(o / f, 1 / i)) - oe];
        }, s;
      }
      (u.geo.conicConformal = function() {
        return io(Za);
      }).raw = Za;
      function Ja(t, e) {
        var n = Math.cos(t), r = t === e ? Math.sin(t) : (n - Math.cos(e)) / (e - t), i = n / r + t;
        if (V(r) < H) return yr;
        function o(s, a) {
          var l = i - a;
          return [l * Math.sin(r * s), i - l * Math.cos(r * s)];
        }
        return o.invert = function(s, a) {
          var l = i - a;
          return [Math.atan2(s, l) / r, i - Oe(r) * Math.sqrt(s * s + l * l)];
        }, o;
      }
      (u.geo.conicEquidistant = function() {
        return io(Ja);
      }).raw = Ja;
      var Ka = vr(function(t) {
        return 1 / t;
      }, Math.atan);
      (u.geo.gnomonic = function() {
        return kn(Ka);
      }).raw = Ka;
      function di(t, e) {
        return [t, Math.log(Math.tan(Et / 4 + e / 2))];
      }
      di.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - oe];
      };
      function ts(t) {
        var e = kn(t), n = e.scale, r = e.translate, i = e.clipExtent, o;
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
              var l = Et * n(), c = r();
              i([[c[0] - l, c[1] - l], [c[0] + l, c[1] + l]]);
            }
          } else o && (a = null);
          return a;
        }, e.clipExtent(null);
      }
      (u.geo.mercator = function() {
        return ts(di);
      }).raw = di;
      var es = vr(function() {
        return 1;
      }, Math.asin);
      (u.geo.orthographic = function() {
        return kn(es);
      }).raw = es;
      var ns = vr(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (u.geo.stereographic = function() {
        return kn(ns);
      }).raw = ns;
      function ho(t, e) {
        return [Math.log(Math.tan(Et / 4 + e / 2)), -t];
      }
      ho.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - oe];
      }, (u.geo.transverseMercator = function() {
        var t = ts(ho), e = t.center, n = t.rotate;
        return t.center = function(r) {
          return r ? e([-r[1], r[0]]) : (r = e(), [r[1], -r[0]]);
        }, t.rotate = function(r) {
          return r ? n([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = n(), [r[0], r[1], r[2] - 90]);
        }, n([0, 0, 90]);
      }).raw = ho, u.geom = {};
      function tr(t) {
        return t[0];
      }
      function wr(t) {
        return t[1];
      }
      u.geom.hull = function(t) {
        var e = tr, n = wr;
        if (arguments.length) return r(t);
        function r(i) {
          if (i.length < 3) return [];
          var o = ce(e), s = ce(n), a, l = i.length, c = [], f = [];
          for (a = 0; a < l; a++)
            c.push([+o.call(this, i[a], a), +s.call(this, i[a], a), a]);
          for (c.sort(bu), a = 0; a < l; a++) f.push([c[a][0], -c[a][1]]);
          var d = rs(c), p = rs(f), _ = p[0] === d[0], b = p[p.length - 1] === d[d.length - 1], g = [];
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
      function rs(t) {
        for (var e = t.length, n = [0, 1], r = 2, i = 2; i < e; i++) {
          for (; r > 1 && vn(t[n[r - 2]], t[n[r - 1]], t[i]) <= 0; ) --r;
          n[r++] = i;
        }
        return n.slice(0, r);
      }
      function bu(t, e) {
        return t[0] - e[0] || t[1] - e[1];
      }
      u.geom.polygon = function(t) {
        return _t(t, pi), t;
      };
      var pi = u.geom.polygon.prototype = [];
      pi.area = function() {
        for (var t = -1, e = this.length, n, r = this[e - 1], i = 0; ++t < e; )
          n = r, r = this[t], i += n[1] * r[0] - n[0] * r[1];
        return i * 0.5;
      }, pi.centroid = function(t) {
        var e = -1, n = this.length, r = 0, i = 0, o, s = this[n - 1], a;
        for (arguments.length || (t = -1 / (6 * this.area())); ++e < n; )
          o = s, s = this[e], a = o[0] * s[1] - s[0] * o[1], r += (o[0] + s[0]) * a, i += (o[1] + s[1]) * a;
        return [r * t, i * t];
      }, pi.clip = function(t) {
        for (var e, n = is(t), r = -1, i = this.length - is(this), o, s, a = this[i - 1], l, c, f; ++r < i; ) {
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
      function is(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var er, qn, nr, os = [], _o, br, as = [];
      function xu() {
        mi(this), this.edge = this.site = this.circle = null;
      }
      function ss(t) {
        var e = os.pop() || new xu();
        return e.site = t, e;
      }
      function yo(t) {
        ir(t), nr.remove(t), os.push(t), mi(t);
      }
      function Mu(t) {
        var e = t.circle, n = e.x, r = e.cy, i = {
          x: n,
          y: r
        }, o = t.P, s = t.N, a = [t];
        yo(t);
        for (var l = o; l.circle && V(n - l.circle.x) < H && V(r - l.circle.cy) < H; )
          o = l.P, a.unshift(l), yo(l), l = o;
        a.unshift(l), ir(l);
        for (var c = s; c.circle && V(n - c.circle.x) < H && V(r - c.circle.cy) < H; )
          s = c.N, a.push(c), yo(c), c = s;
        a.push(c), ir(c);
        var f = a.length, d;
        for (d = 1; d < f; ++d)
          c = a[d], l = a[d - 1], hi(c.edge, l.site, c.site, i);
        l = a[0], c = a[f - 1], c.edge = xr(l.site, c.site, null, i), rr(l), rr(c);
      }
      function ku(t) {
        for (var e = t.x, n = t.y, r, i, o, s, a = nr._; a; )
          if (o = ls(a, n) - e, o > H) a = a.L;
          else if (s = e - Su(a, n), s > H) {
            if (!a.R) {
              r = a;
              break;
            }
            a = a.R;
          } else {
            o > -H ? (r = a.P, i = a) : s > -H ? (r = a, i = a.N) : r = i = a;
            break;
          }
        var l = ss(t);
        if (nr.insert(r, l), !(!r && !i)) {
          if (r === i) {
            ir(r), i = ss(r.site), nr.insert(l, i), l.edge = i.edge = xr(r.site, l.site), rr(r), rr(i);
            return;
          }
          if (!i) {
            l.edge = xr(r.site, l.site);
            return;
          }
          ir(r), ir(i);
          var c = r.site, f = c.x, d = c.y, p = t.x - f, _ = t.y - d, b = i.site, g = b.x - f, m = b.y - d, y = 2 * (p * m - _ * g), x = p * p + _ * _, v = g * g + m * m, w = {
            x: (m * x - _ * v) / y + f,
            y: (p * v - g * x) / y + d
          };
          hi(i.edge, c, b, w), l.edge = xr(c, t, null, w), i.edge = xr(t, b, null, w), rr(r), rr(i);
        }
      }
      function ls(t, e) {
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
      function Su(t, e) {
        var n = t.N;
        if (n) return ls(n, e);
        var r = t.site;
        return r.y === e ? r.x : 1 / 0;
      }
      function us(t) {
        this.site = t, this.edges = [];
      }
      us.prototype.prepare = function() {
        for (var t = this.edges, e = t.length, n; e--; )
          n = t[e].edge, (!n.b || !n.a) && t.splice(e, 1);
        return t.sort(cs), t.length;
      };
      function Cu(t) {
        for (var e = t[0][0], n = t[1][0], r = t[0][1], i = t[1][1], o, s, a, l, c = qn, f = c.length, d, p, _, b, g, m; f--; )
          if (d = c[f], !(!d || !d.prepare()))
            for (_ = d.edges, b = _.length, p = 0; p < b; )
              m = _[p].end(), a = m.x, l = m.y, g = _[++p % b].start(), o = g.x, s = g.y, (V(a - o) > H || V(l - s) > H) && (_.splice(p, 0, new gi(Nu(d.site, m, V(a - e) < H && i - l > H ? {
                x: e,
                y: V(o - e) < H ? s : i
              } : V(l - i) < H && n - a > H ? {
                x: V(s - i) < H ? o : n,
                y: i
              } : V(a - n) < H && l - r > H ? {
                x: n,
                y: V(o - n) < H ? s : r
              } : V(l - r) < H && a - e > H ? {
                x: V(s - r) < H ? o : e,
                y: r
              } : null), d.site, null)), ++b);
      }
      function cs(t, e) {
        return e.angle - t.angle;
      }
      function Au() {
        mi(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function rr(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var r = e.site, i = t.site, o = n.site;
          if (r !== o) {
            var s = i.x, a = i.y, l = r.x - s, c = r.y - a, f = o.x - s, m = o.y - a, d = 2 * (l * m - c * f);
            if (!(d >= -Vt)) {
              var p = l * l + c * c, _ = f * f + m * m, b = (m * p - c * _) / d, g = (l * _ - f * p) / d, m = g + a, y = as.pop() || new Au();
              y.arc = t, y.site = i, y.x = b + s, y.y = m + Math.sqrt(b * b + g * g), y.cy = m, t.circle = y;
              for (var x = null, v = br._; v; )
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
              br.insert(x, y), x || (_o = y);
            }
          }
        }
      }
      function ir(t) {
        var e = t.circle;
        e && (e.P || (_o = e.N), br.remove(e), as.push(e), mi(e), t.circle = null);
      }
      function Eu(t) {
        for (var e = er, n = Ra(t[0][0], t[0][1], t[1][0], t[1][1]), r = e.length, i; r--; )
          i = e[r], (!$u(i, t) || !n(i) || V(i.a.x - i.b.x) < H && V(i.a.y - i.b.y) < H) && (i.a = i.b = null, e.splice(r, 1));
      }
      function $u(t, e) {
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
      function fs(t, e) {
        this.l = t, this.r = e, this.a = this.b = null;
      }
      function xr(t, e, n, r) {
        var i = new fs(t, e);
        return er.push(i), n && hi(i, t, e, n), r && hi(i, e, t, r), qn[t.i].edges.push(new gi(i, t, e)), qn[e.i].edges.push(new gi(i, e, t)), i;
      }
      function Nu(t, e, n) {
        var r = new fs(t, null);
        return r.a = e, r.b = n, er.push(r), r;
      }
      function hi(t, e, n, r) {
        !t.a && !t.b ? (t.a = r, t.l = e, t.r = n) : t.l === n ? t.b = r : t.a = r;
      }
      function gi(t, e, n) {
        var r = t.a, i = t.b;
        this.edge = t, this.site = e, this.angle = n ? Math.atan2(n.y - e.y, n.x - e.x) : t.l === e ? Math.atan2(i.x - r.x, r.y - i.y) : Math.atan2(r.x - i.x, i.y - r.y);
      }
      gi.prototype = {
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
      function mi(t) {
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
          } else this._ ? (t = ds(this._), e.P = null, e.N = t, t.P = t.L = e, n = t) : (e.P = e.N = null, this._ = e, n = null);
          for (e.L = e.R = null, e.U = n, e.C = !0, t = e; n && n.C; )
            r = n.U, n === r.L ? (i = r.R, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.R && (Mr(this, n), t = n, n = t.U), n.C = !1, r.C = !0, kr(this, r))) : (i = r.L, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.L && (kr(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Mr(this, r))), n = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var e = t.U, n, r = t.L, i = t.R, o, s;
          if (r ? i ? o = ds(i) : o = r : o = i, e ? e.L === t ? e.L = o : e.R = o : this._ = o, r && i ? (s = o.C, o.C = t.C, o.L = r, r.U = o, o !== i ? (e = o.U, o.U = t.U, t = o.R, e.L = t, o.R = i, i.U = o) : (o.U = e, e = o, t = o.R)) : (s = t.C, t = o), t && (t.U = e), !s) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === e.L) {
                if (n = e.R, n.C && (n.C = !1, e.C = !0, Mr(this, e), n = e.R), n.L && n.L.C || n.R && n.R.C) {
                  (!n.R || !n.R.C) && (n.L.C = !1, n.C = !0, kr(this, n), n = e.R), n.C = e.C, e.C = n.R.C = !1, Mr(this, e), t = this._;
                  break;
                }
              } else if (n = e.L, n.C && (n.C = !1, e.C = !0, kr(this, e), n = e.L), n.L && n.L.C || n.R && n.R.C) {
                (!n.L || !n.L.C) && (n.R.C = !1, n.C = !0, Mr(this, n), n = e.L), n.C = e.C, e.C = n.L.C = !1, kr(this, e), t = this._;
                break;
              }
              n.C = !0, t = e, e = e.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function Mr(t, e) {
        var n = e, r = e.R, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.R = r.L, n.R && (n.R.U = n), r.L = n;
      }
      function kr(t, e) {
        var n = e, r = e.L, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.L = r.R, n.L && (n.L.U = n), r.R = n;
      }
      function ds(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function wo(t, e) {
        var n = t.sort(Tu).pop(), r, i, o;
        for (er = [], qn = new Array(t.length), nr = new vo(), br = new vo(); ; )
          if (o = _o, n && (!o || n.y < o.y || n.y === o.y && n.x < o.x))
            (n.x !== r || n.y !== i) && (qn[n.i] = new us(n), ku(n), r = n.x, i = n.y), n = t.pop();
          else if (o)
            Mu(o.arc);
          else
            break;
        e && (Eu(e), Cu(e));
        var s = {
          cells: qn,
          edges: er
        };
        return nr = br = er = qn = null, s;
      }
      function Tu(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      u.geom.voronoi = function(t) {
        var e = tr, n = wr, r = e, i = n, o = _i;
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
              x: Math.round(r(c, f) / H) * H,
              y: Math.round(i(c, f) / H) * H,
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
            for (var p = f.site, _ = f.edges.sort(cs), b = -1, g = _.length, m, y = _[g - 1].edge, x = y.l === p ? y.r : y.l; ++b < g; )
              m = x, y = _[b].edge, x = y.l === p ? y.r : y.l, d < m.i && d < x.i && Ru(p, m, x) < 0 && c.push([l[d], l[m.i], l[x.i]]);
          }), c;
        }, s.x = function(l) {
          return arguments.length ? (r = ce(e = l), s) : e;
        }, s.y = function(l) {
          return arguments.length ? (i = ce(n = l), s) : n;
        }, s.clipExtent = function(l) {
          return arguments.length ? (o = l ?? _i, s) : o === _i ? null : o;
        }, s.size = function(l) {
          return arguments.length ? s.clipExtent(l && [[0, 0], l]) : o === _i ? null : o && o[1];
        }, s;
      };
      var _i = [[-1e6, -1e6], [1e6, 1e6]];
      function Ru(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      u.geom.delaunay = function(t) {
        return u.geom.voronoi().triangles(t);
      }, u.geom.quadtree = function(t, e, n, r, i) {
        var o = tr, s = wr, a;
        if (a = arguments.length)
          return o = zu, s = Ou, a === 3 && (i = n, r = e, n = e = 0), l(t);
        function l(c) {
          var f, d = ce(o), p = ce(s), _, b, g, m, y, x, v, w;
          if (e != null)
            y = e, x = n, v = r, w = i;
          else if (v = w = -(y = x = 1 / 0), _ = [], b = [], m = c.length, a) for (g = 0; g < m; ++g)
            f = c[g], f.x < y && (y = f.x), f.y < x && (x = f.y), f.x > v && (v = f.x), f.y > w && (w = f.y), _.push(f.x), b.push(f.y);
          else for (g = 0; g < m; ++g) {
            var T = +d(f = c[g], g), N = +p(f, g);
            T < y && (y = T), N < x && (x = N), T > v && (v = T), N > w && (w = N), _.push(T), b.push(N);
          }
          var E = v - y, C = w - x;
          E > C ? w = x + E : v = y + C;
          function Y(lt, gt, L, Q, ot, D, nt, Ot) {
            if (!(isNaN(L) || isNaN(Q)))
              if (lt.leaf) {
                var Qt = lt.x, ne = lt.y;
                if (Qt != null)
                  if (V(Qt - L) + V(ne - Q) < 0.01)
                    K(lt, gt, L, Q, ot, D, nt, Ot);
                  else {
                    var se = lt.point;
                    lt.x = lt.y = lt.point = null, K(lt, se, Qt, ne, ot, D, nt, Ot), K(lt, gt, L, Q, ot, D, nt, Ot);
                  }
                else
                  lt.x = L, lt.y = Q, lt.point = gt;
              } else
                K(lt, gt, L, Q, ot, D, nt, Ot);
          }
          function K(lt, gt, L, Q, ot, D, nt, Ot) {
            var Qt = (ot + nt) * 0.5, ne = (D + Ot) * 0.5, se = L >= Qt, fe = Q >= ne, Te = fe << 1 | se;
            lt.leaf = !1, lt = lt.nodes[Te] || (lt.nodes[Te] = ps()), se ? ot = Qt : nt = Qt, fe ? D = ne : Ot = ne, Y(lt, gt, L, Q, ot, D, nt, Ot);
          }
          var Mt = ps();
          if (Mt.add = function(lt) {
            Y(Mt, lt, +d(lt, ++g), +p(lt, g), y, x, v, w);
          }, Mt.visit = function(lt) {
            Sr(lt, Mt, y, x, v, w);
          }, Mt.find = function(lt) {
            return Pu(Mt, lt[0], lt[1], y, x, v, w);
          }, g = -1, e == null) {
            for (; ++g < m; )
              Y(Mt, c[g], _[g], b[g], y, x, v, w);
            --g;
          } else c.forEach(Mt.add);
          return _ = b = c = f = null, Mt;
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
      function zu(t) {
        return t.x;
      }
      function Ou(t) {
        return t.y;
      }
      function ps() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function Sr(t, e, n, r, i, o) {
        if (!t(e, n, r, i, o)) {
          var s = (n + i) * 0.5, a = (r + o) * 0.5, l = e.nodes;
          l[0] && Sr(t, l[0], n, r, s, a), l[1] && Sr(t, l[1], s, r, i, a), l[2] && Sr(t, l[2], n, a, s, o), l[3] && Sr(t, l[3], s, a, i, o);
        }
      }
      function Pu(t, e, n, r, i, o, s) {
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
            for (var w = f.nodes, T = (d + _) * 0.5, N = (p + b) * 0.5, E = e >= T, C = n >= N, Y = C << 1 | E, K = Y + 4; Y < K; ++Y)
              if (f = w[Y & 3]) switch (Y & 3) {
                case 0:
                  c(f, d, p, T, N);
                  break;
                case 1:
                  c(f, T, p, _, N);
                  break;
                case 2:
                  c(f, d, N, T, b);
                  break;
                case 3:
                  c(f, T, N, _, b);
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
          return "#" + Xn(Math.round(n + o * l)) + Xn(Math.round(r + s * l)) + Xn(Math.round(i + a * l));
        };
      }
      u.interpolateObject = hs;
      function hs(t, e) {
        var n = {}, r = {}, i;
        for (i in t)
          i in e ? n[i] = Dn(t[i], e[i]) : r[i] = t[i];
        for (i in e)
          i in t || (r[i] = e[i]);
        return function(o) {
          for (i in n) r[i] = n[i](o);
          return r;
        };
      }
      u.interpolateNumber = _n;
      function _n(t, e) {
        return t = +t, e = +e, function(n) {
          return t * (1 - n) + e * n;
        };
      }
      u.interpolateString = gs;
      function gs(t, e) {
        var n = xo.lastIndex = Mo.lastIndex = 0, r, i, o, s = -1, a = [], l = [];
        for (t = t + "", e = e + ""; (r = xo.exec(t)) && (i = Mo.exec(e)); )
          (o = i.index) > n && (o = e.slice(n, o), a[s] ? a[s] += o : a[++s] = o), (r = r[0]) === (i = i[0]) ? a[s] ? a[s] += i : a[++s] = i : (a[++s] = null, l.push({
            i: s,
            x: _n(r, i)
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
      u.interpolate = Dn;
      function Dn(t, e) {
        for (var n = u.interpolators.length, r; --n >= 0 && !(r = u.interpolators[n](t, e)); ) ;
        return r;
      }
      u.interpolators = [function(t, e) {
        var n = typeof e;
        return (n === "string" ? Ir.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? bo : gs : e instanceof an ? bo : Array.isArray(e) ? yi : n === "object" && isNaN(e) ? hs : _n)(t, e);
      }], u.interpolateArray = yi;
      function yi(t, e) {
        var n = [], r = [], i = t.length, o = e.length, s = Math.min(t.length, e.length), a;
        for (a = 0; a < s; ++a) n.push(Dn(t[a], e[a]));
        for (; a < i; ++a) r[a] = t[a];
        for (; a < o; ++a) r[a] = e[a];
        return function(l) {
          for (a = 0; a < s; ++a) r[a] = n[a](l);
          return r;
        };
      }
      var ms = function() {
        return St;
      }, Fu = u.map({
        linear: ms,
        poly: ju,
        quad: function() {
          return Du;
        },
        cubic: function() {
          return Bu;
        },
        sin: function() {
          return Hu;
        },
        exp: function() {
          return Uu;
        },
        circle: function() {
          return Gu;
        },
        elastic: Wu,
        back: Yu,
        bounce: function() {
          return Vu;
        }
      }), Lu = u.map({
        in: St,
        out: _s,
        "in-out": ys,
        "out-in": function(t) {
          return ys(_s(t));
        }
      });
      u.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, r = e >= 0 ? t.slice(e + 1) : "in";
        return n = Fu.get(n) || ms, r = Lu.get(r) || St, qu(r(n.apply(null, M.call(arguments, 1))));
      };
      function qu(t) {
        return function(e) {
          return e <= 0 ? 0 : e >= 1 ? 1 : t(e);
        };
      }
      function _s(t) {
        return function(e) {
          return 1 - t(1 - e);
        };
      }
      function ys(t) {
        return function(e) {
          return 0.5 * (e < 0.5 ? t(2 * e) : 2 - t(2 - 2 * e));
        };
      }
      function Du(t) {
        return t * t;
      }
      function Bu(t) {
        return t * t * t;
      }
      function Iu(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var e = t * t, n = e * t;
        return 4 * (t < 0.5 ? n : 3 * (t - e) + n - 0.75);
      }
      function ju(t) {
        return function(e) {
          return Math.pow(e, t);
        };
      }
      function Hu(t) {
        return 1 - Math.cos(t * oe);
      }
      function Uu(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function Gu(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function Wu(t, e) {
        var n;
        return arguments.length < 2 && (e = 0.45), arguments.length ? n = e / ie * Math.asin(1 / t) : (t = 1, n = e / 4), function(r) {
          return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - n) * ie / e);
        };
      }
      function Yu(t) {
        return t || (t = 1.70158), function(e) {
          return e * e * ((t + 1) * e - t);
        };
      }
      function Vu(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      u.interpolateHcl = Xu;
      function Xu(t, e) {
        t = u.hcl(t), e = u.hcl(e);
        var n = t.h, r = t.c, i = t.l, o = e.h - n, s = e.c - r, a = e.l - i;
        return isNaN(s) && (s = 0, r = isNaN(r) ? e.c : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(l) {
          return Ui(n + o * l, r + s * l, i + a * l) + "";
        };
      }
      u.interpolateHsl = Qu;
      function Qu(t, e) {
        t = u.hsl(t), e = u.hsl(e);
        var n = t.h, r = t.s, i = t.l, o = e.h - n, s = e.s - r, a = e.l - i;
        return isNaN(s) && (s = 0, r = isNaN(r) ? e.s : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(l) {
          return ji(n + o * l, r + s * l, i + a * l) + "";
        };
      }
      u.interpolateLab = Zu;
      function Zu(t, e) {
        t = u.lab(t), e = u.lab(e);
        var n = t.l, r = t.a, i = t.b, o = e.l - n, s = e.a - r, a = e.b - i;
        return function(l) {
          return oa(n + o * l, r + s * l, i + a * l) + "";
        };
      }
      u.interpolateRound = vs;
      function vs(t, e) {
        return e -= t, function(n) {
          return Math.round(t + e * n);
        };
      }
      u.transform = function(t) {
        var e = P.createElementNS(u.ns.prefix.svg, "g");
        return (u.transform = function(n) {
          if (n != null) {
            e.setAttribute("transform", n);
            var r = e.transform.baseVal.consolidate();
          }
          return new ws(r ? r.matrix : Ku);
        })(t);
      };
      function ws(t) {
        var e = [t.a, t.b], n = [t.c, t.d], r = xs(e), i = bs(e, n), o = xs(Ju(n, e, -i)) || 0;
        e[0] * n[1] < n[0] * e[1] && (e[0] *= -1, e[1] *= -1, r *= -1, i *= -1), this.rotate = (r ? Math.atan2(e[1], e[0]) : Math.atan2(-n[0], n[1])) * re, this.translate = [t.e, t.f], this.scale = [r, o], this.skew = o ? Math.atan2(i, o) * re : 0;
      }
      ws.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function bs(t, e) {
        return t[0] * e[0] + t[1] * e[1];
      }
      function xs(t) {
        var e = Math.sqrt(bs(t, t));
        return e && (t[0] /= e, t[1] /= e), e;
      }
      function Ju(t, e, n) {
        return t[0] += n * e[0], t[1] += n * e[1], t;
      }
      var Ku = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      u.interpolateTransform = Ms;
      function or(t) {
        return t.length ? t.pop() + "," : "";
      }
      function tc(t, e, n, r) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var i = n.push("translate(", null, ",", null, ")");
          r.push({
            i: i - 4,
            x: _n(t[0], e[0])
          }, {
            i: i - 2,
            x: _n(t[1], e[1])
          });
        } else (e[0] || e[1]) && n.push("translate(" + e + ")");
      }
      function ec(t, e, n, r) {
        t !== e ? (t - e > 180 ? e += 360 : e - t > 180 && (t += 360), r.push({
          i: n.push(or(n) + "rotate(", null, ")") - 2,
          x: _n(t, e)
        })) : e && n.push(or(n) + "rotate(" + e + ")");
      }
      function nc(t, e, n, r) {
        t !== e ? r.push({
          i: n.push(or(n) + "skewX(", null, ")") - 2,
          x: _n(t, e)
        }) : e && n.push(or(n) + "skewX(" + e + ")");
      }
      function rc(t, e, n, r) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var i = n.push(or(n) + "scale(", null, ",", null, ")");
          r.push({
            i: i - 4,
            x: _n(t[0], e[0])
          }, {
            i: i - 2,
            x: _n(t[1], e[1])
          });
        } else (e[0] !== 1 || e[1] !== 1) && n.push(or(n) + "scale(" + e + ")");
      }
      function Ms(t, e) {
        var n = [], r = [];
        return t = u.transform(t), e = u.transform(e), tc(t.translate, e.translate, n, r), ec(t.rotate, e.rotate, n, r), nc(t.skew, e.skew, n, r), rc(t.scale, e.scale, n, r), t = e = null, function(i) {
          for (var o = -1, s = r.length, a; ++o < s; ) n[(a = r[o]).i] = a.x(i);
          return n.join("");
        };
      }
      function ic(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return (n - t) / e;
        };
      }
      function oc(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return Math.max(0, Math.min(1, (n - t) / e));
        };
      }
      u.layout = {}, u.layout.bundle = function() {
        return function(t) {
          for (var e = [], n = -1, r = t.length; ++n < r; ) e.push(ac(t[n]));
          return e;
        };
      };
      function ac(t) {
        for (var e = t.source, n = t.target, r = sc(e, n), i = [e]; e !== r; )
          e = e.parent, i.push(e);
        for (var o = i.length; n !== r; )
          i.splice(o, 0, n), n = n.parent;
        return i;
      }
      function ks(t) {
        for (var e = [], n = t.parent; n != null; )
          e.push(t), t = n, n = n.parent;
        return e.push(t), e;
      }
      function sc(t, e) {
        if (t === e) return t;
        for (var n = ks(t), r = ks(e), i = n.pop(), o = r.pop(), s = null; i === o; )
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
          for (s && _.sort(function(Mt, lt) {
            return s(p[Mt], p[lt]);
          }), a && b.forEach(function(Mt, lt) {
            Mt.sort(function(gt, L) {
              return a(r[lt][gt], r[lt][L]);
            });
          }), g = (ie - o * i) / g, m = 0, x = -1; ++x < i; ) {
            for (y = m, v = -1; ++v < i; ) {
              var w = _[x], T = b[w][v], N = r[w][T], E = m, C = m += N * g;
              d[w + "-" + T] = {
                index: w,
                subindex: T,
                startAngle: E,
                endAngle: C,
                value: N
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
              var Y = d[x + "-" + v], K = d[v + "-" + x];
              (Y.value || K.value) && e.push(Y.value < K.value ? {
                source: K,
                target: Y
              } : {
                source: Y,
                target: K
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
        var t = {}, e = u.dispatch("start", "tick", "end"), n, r = [1, 1], i, o, s = 0.9, a = dc, l = pc, c = -30, f = hc, d = 0.1, p = 0.64, _ = [], b = [], g, m, y;
        function x(w) {
          return function(T, N, E, C) {
            if (T.point !== w) {
              var Y = T.cx - w.x, K = T.cy - w.y, Mt = C - N, lt = Y * Y + K * K;
              if (Mt * Mt / p < lt) {
                if (lt < f) {
                  var gt = T.charge / lt;
                  w.px -= Y * gt, w.py -= K * gt;
                }
                return !0;
              }
              if (T.point && lt && lt < f) {
                var gt = T.pointCharge / lt;
                w.px -= Y * gt, w.py -= K * gt;
              }
            }
            return !T.charge;
          };
        }
        t.tick = function() {
          if ((o *= 0.99) < 5e-3)
            return n = null, e.end({
              type: "end",
              alpha: o = 0
            }), !0;
          var w = _.length, T = b.length, N, E, C, Y, K, Mt, lt, gt, L;
          for (E = 0; E < T; ++E)
            C = b[E], Y = C.source, K = C.target, gt = K.x - Y.x, L = K.y - Y.y, (Mt = gt * gt + L * L) && (Mt = o * m[E] * ((Mt = Math.sqrt(Mt)) - g[E]) / Mt, gt *= Mt, L *= Mt, K.x -= gt * (lt = Y.weight + K.weight ? Y.weight / (Y.weight + K.weight) : 0.5), K.y -= L * lt, Y.x += gt * (lt = 1 - lt), Y.y += L * lt);
          if ((lt = o * d) && (gt = r[0] / 2, L = r[1] / 2, E = -1, lt))
            for (; ++E < w; )
              C = _[E], C.x += (gt - C.x) * lt, C.y += (L - C.y) * lt;
          if (c)
            for (Ss(N = u.geom.quadtree(_), o, y), E = -1; ++E < w; )
              (C = _[E]).fixed || N.visit(x(C));
          for (E = -1; ++E < w; )
            C = _[E], C.fixed ? (C.x = C.px, C.y = C.py) : (C.x -= (C.px - (C.px = C.x)) * s, C.y -= (C.py - (C.py = C.y)) * s);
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
          }), n = Yr(t.tick)), t) : o;
        }, t.start = function() {
          var w, T = _.length, N = b.length, E = r[0], C = r[1], Y, K;
          for (w = 0; w < T; ++w)
            (K = _[w]).index = w, K.weight = 0;
          for (w = 0; w < N; ++w)
            K = b[w], typeof K.source == "number" && (K.source = _[K.source]), typeof K.target == "number" && (K.target = _[K.target]), ++K.source.weight, ++K.target.weight;
          for (w = 0; w < T; ++w)
            K = _[w], isNaN(K.x) && (K.x = Mt("x", E)), isNaN(K.y) && (K.y = Mt("y", C)), isNaN(K.px) && (K.px = K.x), isNaN(K.py) && (K.py = K.y);
          if (g = [], typeof a == "function") for (w = 0; w < N; ++w) g[w] = +a.call(this, b[w], w);
          else for (w = 0; w < N; ++w) g[w] = a;
          if (m = [], typeof l == "function") for (w = 0; w < N; ++w) m[w] = +l.call(this, b[w], w);
          else for (w = 0; w < N; ++w) m[w] = l;
          if (y = [], typeof c == "function") for (w = 0; w < T; ++w) y[w] = +c.call(this, _[w], w);
          else for (w = 0; w < T; ++w) y[w] = c;
          function Mt(lt, gt) {
            if (!Y) {
              for (Y = new Array(T), ot = 0; ot < T; ++ot)
                Y[ot] = [];
              for (ot = 0; ot < N; ++ot) {
                var L = b[ot];
                Y[L.source.index].push(L.target), Y[L.target.index].push(L.source);
              }
            }
            for (var Q = Y[w], ot = -1, D = Q.length, nt; ++ot < D; ) if (!isNaN(nt = Q[ot][lt])) return nt;
            return Math.random() * gt;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (i || (i = u.behavior.drag().origin(St).on("dragstart.force", lc).on("drag.force", v).on("dragend.force", uc)), !arguments.length) return i;
          this.on("mouseover.force", cc).on("mouseout.force", fc).call(i);
        };
        function v(w) {
          w.px = u.event.x, w.py = u.event.y, t.resume();
        }
        return u.rebind(t, e, "on");
      };
      function lc(t) {
        t.fixed |= 2;
      }
      function uc(t) {
        t.fixed &= -7;
      }
      function cc(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function fc(t) {
        t.fixed &= -5;
      }
      function Ss(t, e, n) {
        var r = 0, i = 0;
        if (t.charge = 0, !t.leaf)
          for (var o = t.nodes, s = o.length, a = -1, l; ++a < s; )
            l = o[a], l != null && (Ss(l, e, n), t.charge += l.charge, r += l.charge * l.cx, i += l.charge * l.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var c = e * n[t.point.index];
          t.charge += t.pointCharge = c, r += c * t.point.x, i += c * t.point.y;
        }
        t.cx = r / t.charge, t.cy = i / t.charge;
      }
      var dc = 20, pc = 1, hc = 1 / 0;
      u.layout.hierarchy = function() {
        var t = _c, e = gc, n = mc;
        function r(i) {
          var o = [i], s = [], a;
          for (i.depth = 0; (a = o.pop()) != null; )
            if (s.push(a), (c = e.call(r, a, a.depth)) && (l = c.length)) {
              for (var l, c, f; --l >= 0; )
                o.push(f = c[l]), f.parent = a, f.depth = a.depth + 1;
              n && (a.value = 0), a.children = c;
            } else
              n && (a.value = +n.call(r, a, a.depth) || 0), delete a.children;
          return ln(i, function(d) {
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
          return n && (Ar(i, function(o) {
            o.children && (o.value = 0);
          }), ln(i, function(o) {
            var s;
            o.children || (o.value = +n.call(r, o, o.depth) || 0), (s = o.parent) && (s.value += o.value);
          })), i;
        }, r;
      };
      function Cr(t, e) {
        return u.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = yc, t;
      }
      function Ar(t, e) {
        for (var n = [t]; (t = n.pop()) != null; )
          if (e(t), (i = t.children) && (r = i.length))
            for (var r, i; --r >= 0; ) n.push(i[r]);
      }
      function ln(t, e) {
        for (var n = [t], r = []; (t = n.pop()) != null; )
          if (r.push(t), (s = t.children) && (o = s.length))
            for (var i = -1, o, s; ++i < o; ) n.push(s[i]);
        for (; (t = r.pop()) != null; )
          e(t);
      }
      function gc(t) {
        return t.children;
      }
      function mc(t) {
        return t.value;
      }
      function _c(t, e) {
        return e.value - t.value;
      }
      function yc(t) {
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
        }, Cr(i, t);
      }, u.layout.pie = function() {
        var t = Number, e = Cs, n = 0, r = ie, i = 0;
        function o(s) {
          var a = s.length, l = s.map(function(x, v) {
            return +t.call(o, x, v);
          }), c = +(typeof n == "function" ? n.apply(this, arguments) : n), f = (typeof r == "function" ? r.apply(this, arguments) : r) - c, d = Math.min(Math.abs(f) / a, +(typeof i == "function" ? i.apply(this, arguments) : i)), p = d * (f < 0 ? -1 : 1), _ = u.sum(l), b = _ ? (f - a * p) / _ : 0, g = u.range(a), m = [], y;
          return e != null && g.sort(e === Cs ? function(x, v) {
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
      var Cs = {};
      u.layout.stack = function() {
        var t = St, e = ko, n = So, r = bc, i = vc, o = wc;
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
          return arguments.length ? (e = typeof a == "function" ? a : xc.get(a) || ko, s) : e;
        }, s.offset = function(a) {
          return arguments.length ? (n = typeof a == "function" ? a : Mc.get(a) || So, s) : n;
        }, s.x = function(a) {
          return arguments.length ? (i = a, s) : i;
        }, s.y = function(a) {
          return arguments.length ? (o = a, s) : o;
        }, s.out = function(a) {
          return arguments.length ? (r = a, s) : r;
        }, s;
      };
      function vc(t) {
        return t.x;
      }
      function wc(t) {
        return t.y;
      }
      function bc(t, e, n) {
        t.y0 = e, t.y = n;
      }
      var xc = u.map({
        "inside-out": function(t) {
          var e = t.length, n, r, i = t.map(kc), o = t.map(Sc), s = u.range(e).sort(function(d, p) {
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
      }), Mc = u.map({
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
      function kc(t) {
        for (var e = 1, n = 0, r = t[0][1], i, o = t.length; e < o; ++e)
          (i = t[e][1]) > r && (n = e, r = i);
        return n;
      }
      function Sc(t) {
        return t.reduce(Cc, 0);
      }
      function Cc(t, e) {
        return t + e[1];
      }
      u.layout.histogram = function() {
        var t = !0, e = Number, n = Ec, r = Ac;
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
          return arguments.length ? (n = ce(o), i) : n;
        }, i.bins = function(o) {
          return arguments.length ? (r = typeof o == "number" ? function(s) {
            return As(s, o);
          } : ce(o), i) : r;
        }, i.frequency = function(o) {
          return arguments.length ? (t = !!o, i) : t;
        }, i;
      };
      function Ac(t, e) {
        return As(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function As(t, e) {
        for (var n = -1, r = +t[0], i = (t[1] - r) / e, o = []; ++n <= e; ) o[n] = i * n + r;
        return o;
      }
      function Ec(t) {
        return [u.min(t), u.max(t)];
      }
      u.layout.pack = function() {
        var t = u.layout.hierarchy().sort($c), e = 0, n = [1, 1], r;
        function i(o, s) {
          var a = t.call(this, o, s), l = a[0], c = n[0], f = n[1], d = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
            return r;
          };
          if (l.x = l.y = 0, ln(l, function(_) {
            _.r = +d(_.value);
          }), ln(l, Ns), e) {
            var p = e * (r ? 1 : Math.max(2 * l.r / c, 2 * l.r / f)) / 2;
            ln(l, function(_) {
              _.r += p;
            }), ln(l, Ns), ln(l, function(_) {
              _.r -= p;
            });
          }
          return Ts(l, c / 2, f / 2, r ? 1 : 1 / Math.max(2 * l.r / c, 2 * l.r / f)), a;
        }
        return i.size = function(o) {
          return arguments.length ? (n = o, i) : n;
        }, i.radius = function(o) {
          return arguments.length ? (r = o == null || typeof o == "function" ? o : +o, i) : r;
        }, i.padding = function(o) {
          return arguments.length ? (e = +o, i) : e;
        }, Cr(i, t);
      };
      function $c(t, e) {
        return t.value - e.value;
      }
      function Co(t, e) {
        var n = t._pack_next;
        t._pack_next = e, e._pack_prev = t, e._pack_next = n, n._pack_prev = e;
      }
      function Es(t, e) {
        t._pack_next = e, e._pack_prev = t;
      }
      function $s(t, e) {
        var n = e.x - t.x, r = e.y - t.y, i = t.r + e.r;
        return 0.999 * i * i > n * n + r * r;
      }
      function Ns(t) {
        if (!(e = t.children) || !(p = e.length)) return;
        var e, n = 1 / 0, r = -1 / 0, i = 1 / 0, o = -1 / 0, s, a, l, c, f, d, p;
        function _(w) {
          n = Math.min(w.x - w.r, n), r = Math.max(w.x + w.r, r), i = Math.min(w.y - w.r, i), o = Math.max(w.y + w.r, o);
        }
        if (e.forEach(Nc), s = e[0], s.x = -s.r, s.y = 0, _(s), p > 1 && (a = e[1], a.x = a.r, a.y = 0, _(a), p > 2))
          for (l = e[2], Rs(s, a, l), _(l), Co(s, l), s._pack_prev = l, Co(l, a), a = s._pack_next, c = 3; c < p; c++) {
            Rs(s, a, l = e[c]);
            var b = 0, g = 1, m = 1;
            for (f = a._pack_next; f !== a; f = f._pack_next, g++)
              if ($s(f, l)) {
                b = 1;
                break;
              }
            if (b == 1)
              for (d = s._pack_prev; d !== f._pack_prev && !$s(d, l); d = d._pack_prev, m++)
                ;
            b ? (g < m || g == m && a.r < s.r ? Es(s, a = f) : Es(s = d, a), c--) : (Co(s, l), a = l, _(l));
          }
        var y = (n + r) / 2, x = (i + o) / 2, v = 0;
        for (c = 0; c < p; c++)
          l = e[c], l.x -= y, l.y -= x, v = Math.max(v, l.r + Math.sqrt(l.x * l.x + l.y * l.y));
        t.r = v, e.forEach(Tc);
      }
      function Nc(t) {
        t._pack_next = t._pack_prev = t;
      }
      function Tc(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function Ts(t, e, n, r) {
        var i = t.children;
        if (t.x = e += r * t.x, t.y = n += r * t.y, t.r *= r, i)
          for (var o = -1, s = i.length; ++o < s; ) Ts(i[o], e, n, r);
      }
      function Rs(t, e, n) {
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
        var t = u.layout.hierarchy().sort(null).value(null), e = zs, n = [1, 1], r = null;
        function i(f, d) {
          var p = t.call(this, f, d), _ = p[0], b = o(_);
          if (ln(b, s), b.parent.m = -b.z, Ar(b, a), r) Ar(_, c);
          else {
            var g = _, m = _, y = _;
            Ar(_, function(T) {
              T.x < g.x && (g = T), T.x > m.x && (m = T), T.depth > y.depth && (y = T);
            });
            var x = e(g, m) / 2 - g.x, v = n[0] / (m.x + e(m, g) / 2 + x), w = n[1] / (y.depth || 1);
            Ar(_, function(T) {
              T.x = (T.x + x) * v, T.y = T.depth * w;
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
            zc(f);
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
            for (var _ = f, b = f, g = d, m = _.parent.children[0], y = _.m, x = b.m, v = g.m, w = m.m, T; g = Eo(g), _ = Ao(_), g && _; )
              m = Ao(m), b = Eo(b), b.a = f, T = g.z + v - _.z - y + e(g._, _._), T > 0 && (Rc(Oc(g, f, p), f, T), y += T, x += T), v += g.m, y += _.m, w += m.m, x += b.m;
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
        }, Cr(i, t);
      };
      function zs(t, e) {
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
      function Rc(t, e, n) {
        var r = n / (e.i - t.i);
        e.c -= r, e.s += n, t.c += r, e.z += n, e.m += n;
      }
      function zc(t) {
        for (var e = 0, n = 0, r = t.children, i = r.length, o; --i >= 0; )
          o = r[i], o.z += e, o.m += e, e += o.s + (n += o.c);
      }
      function Oc(t, e, n) {
        return t.a.parent === e.parent ? t.a : n;
      }
      u.layout.cluster = function() {
        var t = u.layout.hierarchy().sort(null).value(null), e = zs, n = [1, 1], r = !1;
        function i(o, s) {
          var a = t.call(this, o, s), l = a[0], c, f = 0;
          ln(l, function(g) {
            var m = g.children;
            m && m.length ? (g.x = Fc(m), g.y = Pc(m)) : (g.x = c ? f += e(g, c) : 0, g.y = 0, c = g);
          });
          var d = Os(l), p = Ps(l), _ = d.x - e(d, p) / 2, b = p.x + e(p, d) / 2;
          return ln(l, r ? function(g) {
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
        }, Cr(i, t);
      };
      function Pc(t) {
        return 1 + u.max(t, function(e) {
          return e.y;
        });
      }
      function Fc(t) {
        return t.reduce(function(e, n) {
          return e + n.x;
        }, 0) / t.length;
      }
      function Os(t) {
        var e = t.children;
        return e && e.length ? Os(e[0]) : t;
      }
      function Ps(t) {
        var e = t.children, n;
        return e && (n = e.length) ? Ps(e[n - 1]) : t;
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
            var y = i(g), x = [], v = m.slice(), w, T = 1 / 0, N, E = a === "slice" ? y.dx : a === "dice" ? y.dy : a === "slice-dice" ? g.depth & 1 ? y.dy : y.dx : Math.min(y.dx, y.dy), C;
            for (c(v, y.dx * y.dy / g.value), x.area = 0; (C = v.length) > 0; )
              x.push(w = v[C - 1]), x.area += w.area, a !== "squarify" || (N = p(x, E)) <= T ? (v.pop(), T = N) : (x.area -= x.pop().area, _(x, E, y, !1), E = Math.min(y.dx, y.dy), x.length = x.area = 0, T = 1 / 0);
            x.length && (_(x, E, y, !0), x.length = x.area = 0), m.forEach(f);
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
          for (var y = g.area, x, v = 0, w = 1 / 0, T = -1, N = g.length; ++T < N; )
            (x = g[T].area) && (x < w && (w = x), x > v && (v = x));
          return y *= y, m *= m, y ? Math.max(m * v * l / y, y / (m * w * l)) : 1 / 0;
        }
        function _(g, m, y, x) {
          var v = -1, w = g.length, T = y.x, N = y.y, E = m ? e(g.area / m) : 0, C;
          if (m == y.dx) {
            for ((x || E > y.dy) && (E = y.dy); ++v < w; )
              C = g[v], C.x = T, C.y = N, C.dy = E, T += C.dx = Math.min(y.x + y.dx - T, E ? e(C.area / E) : 0);
            C.z = !0, C.dx += y.x + y.dx - T, y.y += E, y.dy -= E;
          } else {
            for ((x || E > y.dx) && (E = y.dx); ++v < w; )
              C = g[v], C.x = T, C.y = N, C.dx = E, N += C.dy = Math.min(y.y + y.dy - N, E ? e(C.area / E) : 0);
            C.z = !1, C.dy += y.y + y.dy - N, y.x += E, y.dx -= E;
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
            return w == null ? $o(v) : Fs(v, typeof w == "number" ? [w, w, w, w] : w);
          }
          function y(v) {
            return Fs(v, g);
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
        }, Cr(b, t);
      };
      function $o(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function Fs(t, e) {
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
      function ar(t) {
        var e = t[0], n = t[t.length - 1];
        return e < n ? [e, n] : [n, e];
      }
      function vi(t) {
        return t.rangeExtent ? t.rangeExtent() : ar(t.range());
      }
      function Lc(t, e, n, r) {
        var i = n(t[0], t[1]), o = r(e[0], e[1]);
        return function(s) {
          return o(i(s));
        };
      }
      function wi(t, e) {
        var n = 0, r = t.length - 1, i = t[n], o = t[r], s;
        return o < i && (s = n, n = r, r = s, s = i, i = o, o = s), t[n] = e.floor(i), t[r] = e.ceil(o), t;
      }
      function Ls(t) {
        return t ? {
          floor: function(e) {
            return Math.floor(e / t) * t;
          },
          ceil: function(e) {
            return Math.ceil(e / t) * t;
          }
        } : qc;
      }
      var qc = {
        floor: St,
        ceil: St
      };
      function Dc(t, e, n, r) {
        var i = [], o = [], s = 0, a = Math.min(t.length, e.length) - 1;
        for (t[a] < t[0] && (t = t.slice().reverse(), e = e.slice().reverse()); ++s <= a; )
          i.push(n(t[s - 1], t[s])), o.push(r(e[s - 1], e[s]));
        return function(l) {
          var c = u.bisect(t, l, 1, a) - 1;
          return o[c](i[c](l));
        };
      }
      u.scale.linear = function() {
        return qs([0, 1], [0, 1], Dn, !1);
      };
      function qs(t, e, n, r) {
        var i, o;
        function s() {
          var l = Math.min(t.length, e.length) > 2 ? Dc : Lc, c = r ? oc : ic;
          return i = l(t, e, c, n), o = l(e, t, c, Dn), a;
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
          return a.range(l).interpolate(vs);
        }, a.clamp = function(l) {
          return arguments.length ? (r = l, s()) : r;
        }, a.interpolate = function(l) {
          return arguments.length ? (n = l, s()) : n;
        }, a.ticks = function(l) {
          return To(t, l);
        }, a.tickFormat = function(l, c) {
          return Ro(t, l, c);
        }, a.nice = function(l) {
          return Ds(t, l), s();
        }, a.copy = function() {
          return qs(t, e, n, r);
        }, s();
      }
      function No(t, e) {
        return u.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function Ds(t, e) {
        return wi(t, Ls(sr(t, e)[2])), wi(t, Ls(sr(t, e)[2])), t;
      }
      function sr(t, e) {
        e == null && (e = 10);
        var n = ar(t), r = n[1] - n[0], i = Math.pow(10, Math.floor(Math.log(r / e) / Math.LN10)), o = e / r * i;
        return o <= 0.15 ? i *= 10 : o <= 0.35 ? i *= 5 : o <= 0.75 && (i *= 2), n[0] = Math.ceil(n[0] / i) * i, n[1] = Math.floor(n[1] / i) * i + i * 0.5, n[2] = i, n;
      }
      function To(t, e) {
        return u.range.apply(u, sr(t, e));
      }
      function Ro(t, e, n) {
        var r = sr(t, e);
        if (n) {
          var i = ha.exec(n);
          if (i.shift(), i[8] === "s") {
            var o = u.formatPrefix(Math.max(V(r[0]), V(r[1])));
            return i[7] || (i[7] = "." + bi(o.scale(r[2]))), i[8] = "f", n = u.format(i.join("")), function(s) {
              return n(o.scale(s)) + o.symbol;
            };
          }
          i[7] || (i[7] = "." + Ic(i[8], r)), n = i.join("");
        } else
          n = ",." + bi(r[2]) + "f";
        return u.format(n);
      }
      var Bc = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function bi(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Ic(t, e) {
        var n = bi(e[2]);
        return t in Bc ? Math.abs(n - bi(Math.max(V(e[0]), V(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
      }
      u.scale.log = function() {
        return Bs(u.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function Bs(t, e, n, r) {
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
          var a = wi(r.map(i), n ? Math : jc);
          return t.domain(a), r = a.map(o), s;
        }, s.ticks = function() {
          var a = ar(r), l = [], c = a[0], f = a[1], d = Math.floor(i(c)), p = Math.ceil(i(f)), _ = e % 1 ? 2 : e;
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
          if (!arguments.length) return Is;
          arguments.length < 2 ? l = Is : typeof l != "function" && (l = u.format(l));
          var c = Math.max(1, e * a / s.ticks().length);
          return function(f) {
            var d = f / o(Math.round(i(f)));
            return d * e < e - 0.5 && (d *= e), d <= c ? l(f) : "";
          };
        }, s.copy = function() {
          return Bs(t.copy(), e, n, r);
        }, No(s, t);
      }
      var Is = u.format(".0e"), jc = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      u.scale.pow = function() {
        return js(u.scale.linear(), 1, [0, 1]);
      };
      function js(t, e, n) {
        var r = xi(e), i = xi(1 / e);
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
          return Ro(n, s, a);
        }, o.nice = function(s) {
          return o.domain(Ds(n, s));
        }, o.exponent = function(s) {
          return arguments.length ? (r = xi(e = s), i = xi(1 / e), t.domain(n.map(r)), o) : e;
        }, o.copy = function() {
          return js(t.copy(), e, n);
        }, No(o, t);
      }
      function xi(t) {
        return function(e) {
          return e < 0 ? -Math.pow(-e, t) : Math.pow(e, t);
        };
      }
      u.scale.sqrt = function() {
        return u.scale.pow().exponent(0.5);
      }, u.scale.ordinal = function() {
        return Hs([], {
          t: "range",
          a: [[]]
        });
      };
      function Hs(t, e) {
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
          t = [], n = new vt();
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
          return ar(e.a[0]);
        }, o.copy = function() {
          return Hs(t, e);
        }, o.domain(t);
      }
      u.scale.category10 = function() {
        return u.scale.ordinal().range(Hc);
      }, u.scale.category20 = function() {
        return u.scale.ordinal().range(Uc);
      }, u.scale.category20b = function() {
        return u.scale.ordinal().range(Gc);
      }, u.scale.category20c = function() {
        return u.scale.ordinal().range(Wc);
      };
      var Hc = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(Dr), Uc = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(Dr), Gc = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(Dr), Wc = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(Dr);
      u.scale.quantile = function() {
        return Us([], []);
      };
      function Us(t, e) {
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
          return arguments.length ? (t = o.map(Lt).filter(Ct).sort(G), r()) : t;
        }, i.range = function(o) {
          return arguments.length ? (e = o, r()) : e;
        }, i.quantiles = function() {
          return n;
        }, i.invertExtent = function(o) {
          return o = e.indexOf(o), o < 0 ? [NaN, NaN] : [o > 0 ? n[o - 1] : t[0], o < n.length ? n[o] : t[t.length - 1]];
        }, i.copy = function() {
          return Us(t, e);
        }, r();
      }
      u.scale.quantize = function() {
        return Gs(0, 1, [0, 1]);
      };
      function Gs(t, e, n) {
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
          return Gs(t, e, n);
        }, s();
      }
      u.scale.threshold = function() {
        return Ws([0.5], [0, 1]);
      };
      function Ws(t, e) {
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
          return Ws(t, e);
        }, n;
      }
      u.scale.identity = function() {
        return Ys([0, 1]);
      };
      function Ys(t) {
        function e(n) {
          return +n;
        }
        return e.invert = e, e.domain = e.range = function(n) {
          return arguments.length ? (t = n.map(e), e) : t;
        }, e.ticks = function(n) {
          return To(t, n);
        }, e.tickFormat = function(n, r) {
          return Ro(t, n, r);
        }, e.copy = function() {
          return Ys(t);
        }, e;
      }
      u.svg = {};
      function Yc() {
        return 0;
      }
      u.svg.arc = function() {
        var t = Vc, e = Xc, n = Yc, r = Mi, i = Vs, o = Xs, s = Qc;
        function a() {
          var c = Math.max(0, +t.apply(this, arguments)), f = Math.max(0, +e.apply(this, arguments)), d = i.apply(this, arguments) - oe, p = o.apply(this, arguments) - oe, _ = Math.abs(p - d), b = d > p ? 0 : 1;
          if (f < c && (g = f, f = c, c = g), _ >= xe) return l(f, b) + (c ? l(c, 1 - b) : "") + "Z";
          var g, m, y, x, v = 0, w = 0, T, N, E, C, Y, K, Mt, lt, gt = [];
          if ((x = (+s.apply(this, arguments) || 0) / 2) && (y = r === Mi ? Math.sqrt(c * c + f * f) : +r.apply(this, arguments), b || (w *= -1), f && (w = Xe(y / f * Math.sin(x))), c && (v = Xe(y / c * Math.sin(x)))), f) {
            T = f * Math.cos(d + w), N = f * Math.sin(d + w), E = f * Math.cos(p - w), C = f * Math.sin(p - w);
            var L = Math.abs(p - d - 2 * w) <= Et ? 0 : 1;
            if (w && ki(T, N, E, C) === b ^ L) {
              var Q = (d + p) / 2;
              T = f * Math.cos(Q), N = f * Math.sin(Q), E = C = null;
            }
          } else
            T = N = 0;
          if (c) {
            Y = c * Math.cos(p - v), K = c * Math.sin(p - v), Mt = c * Math.cos(d + v), lt = c * Math.sin(d + v);
            var ot = Math.abs(d - p + 2 * v) <= Et ? 0 : 1;
            if (v && ki(Y, K, Mt, lt) === 1 - b ^ ot) {
              var D = (d + p) / 2;
              Y = c * Math.cos(D), K = c * Math.sin(D), Mt = lt = null;
            }
          } else
            Y = K = 0;
          if (_ > H && (g = Math.min(Math.abs(f - c) / 2, +n.apply(this, arguments))) > 1e-3) {
            m = c < f ^ b ? 0 : 1;
            var nt = g, Ot = g;
            if (_ < Et) {
              var Qt = Mt == null ? [Y, K] : E == null ? [T, N] : mo([T, N], [Mt, lt], [E, C], [Y, K]), ne = T - Qt[0], se = N - Qt[1], fe = E - Qt[0], Te = C - Qt[1], Fe = 1 / Math.sin(Math.acos((ne * fe + se * Te) / (Math.sqrt(ne * ne + se * se) * Math.sqrt(fe * fe + Te * Te))) / 2), Re = Math.sqrt(Qt[0] * Qt[0] + Qt[1] * Qt[1]);
              Ot = Math.min(g, (c - Re) / (Fe - 1)), nt = Math.min(g, (f - Re) / (Fe + 1));
            }
            if (E != null) {
              var qe = Si(Mt == null ? [Y, K] : [Mt, lt], [T, N], f, nt, b), $e = Si([E, C], [Y, K], f, nt, b);
              g === nt ? gt.push("M", qe[0], "A", nt, ",", nt, " 0 0,", m, " ", qe[1], "A", f, ",", f, " 0 ", 1 - b ^ ki(qe[1][0], qe[1][1], $e[1][0], $e[1][1]), ",", b, " ", $e[1], "A", nt, ",", nt, " 0 0,", m, " ", $e[0]) : gt.push("M", qe[0], "A", nt, ",", nt, " 0 1,", m, " ", $e[0]);
            } else
              gt.push("M", T, ",", N);
            if (Mt != null) {
              var De = Si([T, N], [Mt, lt], c, -Ot, b), jn = Si([Y, K], E == null ? [T, N] : [E, C], c, -Ot, b);
              g === Ot ? gt.push("L", jn[0], "A", Ot, ",", Ot, " 0 0,", m, " ", jn[1], "A", c, ",", c, " 0 ", b ^ ki(jn[1][0], jn[1][1], De[1][0], De[1][1]), ",", 1 - b, " ", De[1], "A", Ot, ",", Ot, " 0 0,", m, " ", De[0]) : gt.push("L", jn[0], "A", Ot, ",", Ot, " 0 0,", m, " ", De[0]);
            } else
              gt.push("L", Y, ",", K);
          } else
            gt.push("M", T, ",", N), E != null && gt.push("A", f, ",", f, " 0 ", L, ",", b, " ", E, ",", C), gt.push("L", Y, ",", K), Mt != null && gt.push("A", c, ",", c, " 0 ", ot, ",", 1 - b, " ", Mt, ",", lt);
          return gt.push("Z"), gt.join("");
        }
        function l(c, f) {
          return "M0," + c + "A" + c + "," + c + " 0 1," + f + " 0," + -c + "A" + c + "," + c + " 0 1," + f + " 0," + c;
        }
        return a.innerRadius = function(c) {
          return arguments.length ? (t = ce(c), a) : t;
        }, a.outerRadius = function(c) {
          return arguments.length ? (e = ce(c), a) : e;
        }, a.cornerRadius = function(c) {
          return arguments.length ? (n = ce(c), a) : n;
        }, a.padRadius = function(c) {
          return arguments.length ? (r = c == Mi ? Mi : ce(c), a) : r;
        }, a.startAngle = function(c) {
          return arguments.length ? (i = ce(c), a) : i;
        }, a.endAngle = function(c) {
          return arguments.length ? (o = ce(c), a) : o;
        }, a.padAngle = function(c) {
          return arguments.length ? (s = ce(c), a) : s;
        }, a.centroid = function() {
          var c = (+t.apply(this, arguments) + +e.apply(this, arguments)) / 2, f = (+i.apply(this, arguments) + +o.apply(this, arguments)) / 2 - oe;
          return [Math.cos(f) * c, Math.sin(f) * c];
        }, a;
      };
      var Mi = "auto";
      function Vc(t) {
        return t.innerRadius;
      }
      function Xc(t) {
        return t.outerRadius;
      }
      function Vs(t) {
        return t.startAngle;
      }
      function Xs(t) {
        return t.endAngle;
      }
      function Qc(t) {
        return t && t.padAngle;
      }
      function ki(t, e, n, r) {
        return (t - n) * e - (e - r) * t > 0 ? 0 : 1;
      }
      function Si(t, e, n, r, i) {
        var o = t[0] - e[0], s = t[1] - e[1], a = (i ? r : -r) / Math.sqrt(o * o + s * s), l = a * s, c = -a * o, f = t[0] + l, d = t[1] + c, p = e[0] + l, _ = e[1] + c, b = (f + p) / 2, g = (d + _) / 2, m = p - f, y = _ - d, x = m * m + y * y, v = n - r, w = f * _ - p * d, T = (y < 0 ? -1 : 1) * Math.sqrt(Math.max(0, v * v * x - w * w)), N = (w * y - m * T) / x, E = (-w * m - y * T) / x, C = (w * y + m * T) / x, Y = (-w * m + y * T) / x, K = N - b, Mt = E - g, lt = C - b, gt = Y - g;
        return K * K + Mt * Mt > lt * lt + gt * gt && (N = C, E = Y), [[N - l, E - c], [N * n / v, E * n / v]];
      }
      function Qs(t) {
        var e = tr, n = wr, r = _r, i = tn, o = i.key, s = 0.7;
        function a(l) {
          var c = [], f = [], d = -1, p = l.length, _, b = ce(e), g = ce(n);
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
          return arguments.length ? (typeof l == "function" ? o = i = l : o = (i = zo.get(l) || tn).key, a) : o;
        }, a.tension = function(l) {
          return arguments.length ? (s = l, a) : s;
        }, a;
      }
      u.svg.line = function() {
        return Qs(St);
      };
      var zo = u.map({
        linear: tn,
        "linear-closed": Zs,
        step: Zc,
        "step-before": Oo,
        "step-after": Po,
        basis: Js,
        "basis-open": ef,
        "basis-closed": nf,
        bundle: rf,
        cardinal: tf,
        "cardinal-open": Jc,
        "cardinal-closed": Kc,
        monotone: sf
      });
      zo.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function tn(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function Zs(t) {
        return t.join("L") + "Z";
      }
      function Zc(t) {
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
      function Jc(t, e) {
        return t.length < 4 ? tn(t) : t[1] + Ci(t.slice(1, -1), Fo(t, e));
      }
      function Kc(t, e) {
        return t.length < 3 ? Zs(t) : t[0] + Ci((t.push(t[0]), t), Fo([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function tf(t, e) {
        return t.length < 3 ? tn(t) : t[0] + Ci(t, Fo(t, e));
      }
      function Ci(t, e) {
        if (e.length < 1 || t.length != e.length && t.length != e.length + 2)
          return tn(t);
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
      function Js(t) {
        if (t.length < 3) return tn(t);
        var e = 1, n = t.length, r = t[0], i = r[0], o = r[1], s = [i, i, i, (r = t[1])[0]], a = [o, o, o, r[1]], l = [i, ",", o, "L", Ge(Sn, s), ",", Ge(Sn, a)];
        for (t.push(t[n - 1]); ++e <= n; )
          r = t[e], s.shift(), s.push(r[0]), a.shift(), a.push(r[1]), Lo(l, s, a);
        return t.pop(), l.push("L", r), l.join("");
      }
      function ef(t) {
        if (t.length < 4) return tn(t);
        for (var e = [], n = -1, r = t.length, i, o = [0], s = [0]; ++n < 3; )
          i = t[n], o.push(i[0]), s.push(i[1]);
        for (e.push(Ge(Sn, o) + "," + Ge(Sn, s)), --n; ++n < r; )
          i = t[n], o.shift(), o.push(i[0]), s.shift(), s.push(i[1]), Lo(e, o, s);
        return e.join("");
      }
      function nf(t) {
        for (var e, n = -1, r = t.length, i = r + 4, o, s = [], a = []; ++n < 4; )
          o = t[n % r], s.push(o[0]), a.push(o[1]);
        for (e = [Ge(Sn, s), ",", Ge(Sn, a)], --n; ++n < i; )
          o = t[n % r], s.shift(), s.push(o[0]), a.shift(), a.push(o[1]), Lo(e, s, a);
        return e.join("");
      }
      function rf(t, e) {
        var n = t.length - 1;
        if (n)
          for (var r = t[0][0], i = t[0][1], o = t[n][0] - r, s = t[n][1] - i, a = -1, l, c; ++a <= n; )
            l = t[a], c = a / n, l[0] = e * l[0] + (1 - e) * (r + c * o), l[1] = e * l[1] + (1 - e) * (i + c * s);
        return Js(t);
      }
      function Ge(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var Ks = [0, 2 / 3, 1 / 3, 0], tl = [0, 1 / 3, 2 / 3, 0], Sn = [0, 1 / 6, 2 / 3, 1 / 6];
      function Lo(t, e, n) {
        t.push("C", Ge(Ks, e), ",", Ge(Ks, n), ",", Ge(tl, e), ",", Ge(tl, n), ",", Ge(Sn, e), ",", Ge(Sn, n));
      }
      function qo(t, e) {
        return (e[1] - t[1]) / (e[0] - t[0]);
      }
      function of(t) {
        for (var e = 0, n = t.length - 1, r = [], i = t[0], o = t[1], s = r[0] = qo(i, o); ++e < n; )
          r[e] = (s + (s = qo(i = o, o = t[e + 1]))) / 2;
        return r[e] = s, r;
      }
      function af(t) {
        for (var e = [], n, r, i, o, s = of(t), a = -1, l = t.length - 1; ++a < l; )
          n = qo(t[a], t[a + 1]), V(n) < H ? s[a] = s[a + 1] = 0 : (r = s[a] / n, i = s[a + 1] / n, o = r * r + i * i, o > 9 && (o = n * 3 / Math.sqrt(o), s[a] = o * r, s[a + 1] = o * i));
        for (a = -1; ++a <= l; )
          o = (t[Math.min(l, a + 1)][0] - t[Math.max(0, a - 1)][0]) / (6 * (1 + s[a] * s[a])), e.push([o || 0, s[a] * o || 0]);
        return e;
      }
      function sf(t) {
        return t.length < 3 ? tn(t) : t[0] + Ci(t, af(t));
      }
      u.svg.line.radial = function() {
        var t = Qs(el);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function el(t) {
        for (var e, n = -1, r = t.length, i, o; ++n < r; )
          e = t[n], i = e[0], o = e[1] - oe, e[0] = i * Math.cos(o), e[1] = i * Math.sin(o);
        return t;
      }
      function nl(t) {
        var e = tr, n = tr, r = 0, i = wr, o = _r, s = tn, a = s.key, l = s, c = "L", f = 0.7;
        function d(p) {
          var _ = [], b = [], g = [], m = -1, y = p.length, x, v = ce(e), w = ce(r), T = e === n ? function() {
            return E;
          } : ce(n), N = r === i ? function() {
            return C;
          } : ce(i), E, C;
          function Y() {
            _.push("M", s(t(g), f), c, l(t(b.reverse()), f), "Z");
          }
          for (; ++m < y; )
            o.call(this, x = p[m], m) ? (b.push([E = +v.call(this, x, m), C = +w.call(this, x, m)]), g.push([+T.call(this, x, m), +N.call(this, x, m)])) : b.length && (Y(), b = [], g = []);
          return b.length && Y(), _.length ? _.join("") : null;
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
          return arguments.length ? (typeof p == "function" ? a = s = p : a = (s = zo.get(p) || tn).key, l = s.reverse || s, c = s.closed ? "M" : "L", d) : a;
        }, d.tension = function(p) {
          return arguments.length ? (f = p, d) : f;
        }, d;
      }
      Oo.reverse = Po, Po.reverse = Oo, u.svg.area = function() {
        return nl(St);
      }, u.svg.area.radial = function() {
        var t = nl(el);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, u.svg.chord = function() {
        var t = co, e = fo, n = lf, r = Vs, i = Xs;
        function o(f, d) {
          var p = s(this, t, f, d), _ = s(this, e, f, d);
          return "M" + p.p0 + l(p.r, p.p1, p.a1 - p.a0) + (a(p, _) ? c(p.r, p.p1, p.r, p.p0) : c(p.r, p.p1, _.r, _.p0) + l(_.r, _.p1, _.a1 - _.a0) + c(_.r, _.p1, p.r, p.p0)) + "Z";
        }
        function s(f, d, p, _) {
          var b = d.call(f, p, _), g = n.call(f, b, _), m = r.call(f, b, _) - oe, y = i.call(f, b, _) - oe;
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
          return "A" + f + "," + f + " 0 " + +(p > Et) + ",1 " + d;
        }
        function c(f, d, p, _) {
          return "Q 0,0 " + _;
        }
        return o.radius = function(f) {
          return arguments.length ? (n = ce(f), o) : n;
        }, o.source = function(f) {
          return arguments.length ? (t = ce(f), o) : t;
        }, o.target = function(f) {
          return arguments.length ? (e = ce(f), o) : e;
        }, o.startAngle = function(f) {
          return arguments.length ? (r = ce(f), o) : r;
        }, o.endAngle = function(f) {
          return arguments.length ? (i = ce(f), o) : i;
        }, o;
      };
      function lf(t) {
        return t.radius;
      }
      u.svg.diagonal = function() {
        var t = co, e = fo, n = rl;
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
          return arguments.length ? (t = ce(i), r) : t;
        }, r.target = function(i) {
          return arguments.length ? (e = ce(i), r) : e;
        }, r.projection = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r;
      };
      function rl(t) {
        return [t.x, t.y];
      }
      u.svg.diagonal.radial = function() {
        var t = u.svg.diagonal(), e = rl, n = t.projection;
        return t.projection = function(r) {
          return arguments.length ? n(uf(e = r)) : e;
        }, t;
      };
      function uf(t) {
        return function() {
          var e = t.apply(this, arguments), n = e[0], r = e[1] - oe;
          return [n * Math.cos(r), n * Math.sin(r)];
        };
      }
      u.svg.symbol = function() {
        var t = ff, e = cf;
        function n(r, i) {
          return (ol.get(t.call(this, r, i)) || il)(e.call(this, r, i));
        }
        return n.type = function(r) {
          return arguments.length ? (t = ce(r), n) : t;
        }, n.size = function(r) {
          return arguments.length ? (e = ce(r), n) : e;
        }, n;
      };
      function cf() {
        return 64;
      }
      function ff() {
        return "circle";
      }
      function il(t) {
        var e = Math.sqrt(t / Et);
        return "M0," + e + "A" + e + "," + e + " 0 1,1 0," + -e + "A" + e + "," + e + " 0 1,1 0," + e + "Z";
      }
      var ol = u.map({
        circle: il,
        cross: function(t) {
          var e = Math.sqrt(t / 5) / 2;
          return "M" + -3 * e + "," + -e + "H" + -e + "V" + -3 * e + "H" + e + "V" + -e + "H" + 3 * e + "V" + e + "H" + e + "V" + 3 * e + "H" + -e + "V" + e + "H" + -3 * e + "Z";
        },
        diamond: function(t) {
          var e = Math.sqrt(t / (2 * al)), n = e * al;
          return "M0," + -e + "L" + n + ",0 0," + e + " " + -n + ",0Z";
        },
        square: function(t) {
          var e = Math.sqrt(t) / 2;
          return "M" + -e + "," + -e + "L" + e + "," + -e + " " + e + "," + e + " " + -e + "," + e + "Z";
        },
        "triangle-down": function(t) {
          var e = Math.sqrt(t / Ai), n = e * Ai / 2;
          return "M0," + n + "L" + e + "," + -n + " " + -e + "," + -n + "Z";
        },
        "triangle-up": function(t) {
          var e = Math.sqrt(t / Ai), n = e * Ai / 2;
          return "M0," + -n + "L" + e + "," + n + " " + -e + "," + n + "Z";
        }
      });
      u.svg.symbolTypes = ol.keys();
      var Ai = Math.sqrt(3), al = Math.tan(30 * Tt);
      xt.transition = function(t) {
        for (var e = Bn || ++ll, n = Bo(t), r = [], i, o, s = $i || {
          time: Date.now(),
          ease: Iu,
          delay: 0,
          duration: 250
        }, a = -1, l = this.length; ++a < l; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, d = c.length; ++f < d; )
            (o = c[f]) && Ni(o, f, n, e, s), i.push(o);
        }
        return Er(r, n, e);
      }, xt.interrupt = function(t) {
        return this.each(t == null ? Ei : sl(Bo(t)));
      };
      var Ei = sl(Bo());
      function sl(t) {
        return function() {
          var e, n, r;
          (e = this[t]) && (r = e[n = e.active]) && (r.timer.c = null, r.timer.t = NaN, --e.count ? delete e[n] : delete this[t], e.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
        };
      }
      function Er(t, e, n) {
        return _t(t, ve), t.namespace = e, t.id = n, t;
      }
      var ve = [], ll = 0, Bn, $i;
      ve.call = xt.call, ve.empty = xt.empty, ve.node = xt.node, ve.size = xt.size, u.transition = function(t, e) {
        return t && t.transition ? Bn ? t.transition(e) : t : u.selection().transition(t);
      }, u.transition.prototype = ve, ve.select = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, s;
        t = ee(t);
        for (var a = -1, l = this.length; ++a < l; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, d = c.length; ++f < d; )
            (s = c[f]) && (o = t.call(s, s.__data__, f, a)) ? ("__data__" in s && (o.__data__ = s.__data__), Ni(o, f, n, e, s[n][e]), i.push(o)) : i.push(null);
        }
        return Er(r, n, e);
      }, ve.selectAll = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, s, a, l;
        t = et(t);
        for (var c = -1, f = this.length; ++c < f; )
          for (var d = this[c], p = -1, _ = d.length; ++p < _; )
            if (s = d[p]) {
              l = s[n][e], o = t.call(s, s.__data__, p, c), r.push(i = []);
              for (var b = -1, g = o.length; ++b < g; )
                (a = o[b]) && Ni(a, b, n, e, l), i.push(a);
            }
        return Er(r, n, e);
      }, ve.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = dr(t));
        for (var o = 0, s = this.length; o < s; o++) {
          e.push(n = []);
          for (var r = this[o], a = 0, l = r.length; a < l; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return Er(e, this.namespace, this.id);
      }, ve.tween = function(t, e) {
        var n = this.id, r = this.namespace;
        return arguments.length < 2 ? this.node()[r][n].tween.get(t) : He(this, e == null ? function(i) {
          i[r][n].tween.remove(t);
        } : function(i) {
          i[r][n].tween.set(t, e);
        });
      };
      function Do(t, e, n, r) {
        var i = t.id, o = t.namespace;
        return He(t, typeof n == "function" ? function(s, a, l) {
          s[o][i].tween.set(e, r(n.call(s, s.__data__, a, l)));
        } : (n = r(n), function(s) {
          s[o][i].tween.set(e, n);
        }));
      }
      ve.attr = function(t, e) {
        if (arguments.length < 2) {
          for (e in t) this.attr(e, t[e]);
          return this;
        }
        var n = t == "transform" ? Ms : Dn, r = u.ns.qualify(t);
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
      }, ve.attrTween = function(t, e) {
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
      }, ve.style = function(t, e, n) {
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
            var a = q(this).getComputedStyle(this, null).getPropertyValue(t), l;
            return a !== s && (l = Dn(a, s), function(c) {
              this.style.setProperty(t, l(c), n);
            });
          });
        }
        return Do(this, "style." + t, e, o);
      }, ve.styleTween = function(t, e, n) {
        arguments.length < 3 && (n = "");
        function r(i, o) {
          var s = e.call(this, i, o, q(this).getComputedStyle(this, null).getPropertyValue(t));
          return s && function(a) {
            this.style.setProperty(t, s(a), n);
          };
        }
        return this.tween("style." + t, r);
      }, ve.text = function(t) {
        return Do(this, "text", t, df);
      };
      function df(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      ve.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var e;
          this[t].count < 2 && (e = this.parentNode) && e.removeChild(this);
        });
      }, ve.ease = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].ease : (typeof t != "function" && (t = u.ease.apply(u, arguments)), He(this, function(r) {
          r[n][e].ease = t;
        }));
      }, ve.delay = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].delay : He(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].delay = +t.call(r, r.__data__, i, o);
        } : (t = +t, function(r) {
          r[n][e].delay = t;
        }));
      }, ve.duration = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].duration : He(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].duration = Math.max(1, t.call(r, r.__data__, i, o));
        } : (t = Math.max(1, t), function(r) {
          r[n][e].duration = t;
        }));
      }, ve.each = function(t, e) {
        var n = this.id, r = this.namespace;
        if (arguments.length < 2) {
          var i = $i, o = Bn;
          try {
            Bn = n, He(this, function(s, a, l) {
              $i = s[r][n], t.call(s, s.__data__, a, l);
            });
          } finally {
            $i = i, Bn = o;
          }
        } else
          He(this, function(s) {
            var a = s[r][n];
            (a.event || (a.event = u.dispatch("start", "end", "interrupt"))).on(t, e);
          });
        return this;
      }, ve.transition = function() {
        for (var t = this.id, e = ++ll, n = this.namespace, r = [], i, o, s, a, l = 0, c = this.length; l < c; l++) {
          r.push(i = []);
          for (var o = this[l], f = 0, d = o.length; f < d; f++)
            (s = o[f]) && (a = s[n][t], Ni(s, f, n, e, {
              time: a.time,
              ease: a.ease,
              delay: a.delay + a.duration,
              duration: a.duration
            })), i.push(s);
        }
        return Er(r, n, e);
      };
      function Bo(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function Ni(t, e, n, r, i) {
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
          l.c = b, Yr(function() {
            return l.c && b(g || 1) && (l.c = null, l.t = NaN), 1;
          }, 0, a), o.active = r, s.event && s.event.start.call(t, t.__data__, e), d = [], s.tween.forEach(function(w, T) {
            (T = T.call(t, t.__data__, e)) && d.push(T);
          }), f = s.ease, c = s.duration;
        }
        function b(g) {
          for (var m = g / c, y = f(m), x = d.length; x > 0; )
            d[--x].call(t, y);
          if (m >= 1)
            return s.event && s.event.end.call(t, t.__data__, e), --o.count ? delete o[r] : delete t[n], 1;
        }
        s || (a = i.time, l = Yr(p, 0, a), s = o[r] = {
          tween: new vt(),
          time: a,
          timer: l,
          delay: i.delay,
          duration: i.duration,
          ease: i.ease,
          index: e
        }, i = null, ++o.count);
      }
      u.svg.axis = function() {
        var t = u.scale.linear(), e = ul, n = 6, r = 6, i = 3, o = [10], s = null, a;
        function l(c) {
          c.each(function() {
            var f = u.select(this), d = this.__chart__ || t, p = this.__chart__ = t.copy(), _ = s ?? (p.ticks ? p.ticks.apply(p, o) : p.domain()), b = a ?? (p.tickFormat ? p.tickFormat.apply(p, o) : St), g = f.selectAll(".tick").data(_, p), m = g.enter().insert("g", ".domain").attr("class", "tick").style("opacity", H), y = u.transition(g.exit()).style("opacity", H).remove(), x = u.transition(g.order()).style("opacity", 1), v = Math.max(n, 0) + i, w, T = vi(p), N = f.selectAll(".domain").data([0]), E = (N.enter().append("path").attr("class", "domain"), u.transition(N));
            m.append("line"), m.append("text");
            var C = m.select("line"), Y = x.select("line"), K = g.select("text").text(b), Mt = m.select("text"), lt = x.select("text"), gt = e === "top" || e === "left" ? -1 : 1, L, Q, ot, D;
            if (e === "bottom" || e === "top" ? (w = hf, L = "x", ot = "y", Q = "x2", D = "y2", K.attr("dy", gt < 0 ? "0em" : ".71em").style("text-anchor", "middle"), E.attr("d", "M" + T[0] + "," + gt * r + "V0H" + T[1] + "V" + gt * r)) : (w = gf, L = "y", ot = "x", Q = "y2", D = "x2", K.attr("dy", ".32em").style("text-anchor", gt < 0 ? "end" : "start"), E.attr("d", "M" + gt * r + "," + T[0] + "H0V" + T[1] + "H" + gt * r)), C.attr(D, gt * n), Mt.attr(ot, gt * v), Y.attr(Q, 0).attr(D, gt * n), lt.attr(L, 0).attr(ot, gt * v), p.rangeBand) {
              var nt = p, Ot = nt.rangeBand() / 2;
              d = p = function(Qt) {
                return nt(Qt) + Ot;
              };
            } else d.rangeBand ? d = p : y.call(w, p, d);
            m.call(w, d, p), x.call(w, p, p);
          });
        }
        return l.scale = function(c) {
          return arguments.length ? (t = c, l) : t;
        }, l.orient = function(c) {
          return arguments.length ? (e = c in pf ? c + "" : ul, l) : e;
        }, l.ticks = function() {
          return arguments.length ? (o = S(arguments), l) : o;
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
      var ul = "bottom", pf = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function hf(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(" + (isFinite(i) ? i : n(r)) + ",0)";
        });
      }
      function gf(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(0," + (isFinite(i) ? i : n(r)) + ")";
        });
      }
      u.svg.brush = function() {
        var t = Ut(f, "brushstart", "brush", "brushend"), e = null, n = null, r = [0, 0], i = [0, 0], o, s, a = !0, l = !0, c = Io[0];
        function f(g) {
          g.each(function() {
            var m = u.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", b).on("touchstart.brush", b), y = m.selectAll(".background").data([0]);
            y.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), m.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var x = m.selectAll(".resize").data(c, St);
            x.exit().remove(), x.enter().append("g").attr("class", function(N) {
              return "resize " + N;
            }).style("cursor", function(N) {
              return mf[N];
            }).append("rect").attr("x", function(N) {
              return /[ew]$/.test(N) ? -3 : null;
            }).attr("y", function(N) {
              return /^[ns]/.test(N) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), x.style("display", f.empty() ? "none" : null);
            var v = u.transition(m), w = u.transition(y), T;
            e && (T = vi(e), w.attr("x", T[0]).attr("width", T[1] - T[0]), p(v)), n && (T = vi(n), w.attr("y", T[0]).attr("height", T[1] - T[0]), _(v)), d(v);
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
            this.__chart__ = y, Bn ? u.select(this).transition().each("start.brush", function() {
              o = x.i, s = x.j, r = x.x, i = x.y, m({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var v = yi(r, y.x), w = yi(i, y.y);
              return o = s = null, function(T) {
                r = y.x = v(T), i = y.y = w(T), m({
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
          var g = this, m = u.select(u.event.target), y = t.of(g, arguments), x = u.select(g), v = m.datum(), w = !/^(n|s)$/.test(v) && e, T = !/^(e|w)$/.test(v) && n, N = m.classed("extent"), E = J(g), C, Y = u.mouse(g), K, Mt = u.select(q(g)).on("keydown.brush", L).on("keyup.brush", Q);
          if (u.event.changedTouches ? Mt.on("touchmove.brush", ot).on("touchend.brush", nt) : Mt.on("mousemove.brush", ot).on("mouseup.brush", nt), x.interrupt().selectAll("*").interrupt(), N)
            Y[0] = r[0] - Y[0], Y[1] = i[0] - Y[1];
          else if (v) {
            var lt = +/w$/.test(v), gt = +/^n/.test(v);
            K = [r[1 - lt] - Y[0], i[1 - gt] - Y[1]], Y[0] = r[lt], Y[1] = i[gt];
          } else u.event.altKey && (C = Y.slice());
          x.style("pointer-events", "none").selectAll(".resize").style("display", null), u.select("body").style("cursor", m.style("cursor")), y({
            type: "brushstart"
          }), ot();
          function L() {
            u.event.keyCode == 32 && (N || (C = null, Y[0] -= r[1], Y[1] -= i[1], N = 2), Ht());
          }
          function Q() {
            u.event.keyCode == 32 && N == 2 && (Y[0] += r[1], Y[1] += i[1], N = 0, Ht());
          }
          function ot() {
            var Ot = u.mouse(g), Qt = !1;
            K && (Ot[0] += K[0], Ot[1] += K[1]), N || (u.event.altKey ? (C || (C = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), Y[0] = r[+(Ot[0] < C[0])], Y[1] = i[+(Ot[1] < C[1])]) : C = null), w && D(Ot, e, 0) && (p(x), Qt = !0), T && D(Ot, n, 1) && (_(x), Qt = !0), Qt && (d(x), y({
              type: "brush",
              mode: N ? "move" : "resize"
            }));
          }
          function D(Ot, Qt, ne) {
            var se = vi(Qt), fe = se[0], Te = se[1], Fe = Y[ne], Re = ne ? i : r, qe = Re[1] - Re[0], $e, De;
            if (N && (fe -= Fe, Te -= qe + Fe), $e = (ne ? l : a) ? Math.max(fe, Math.min(Te, Ot[ne])) : Ot[ne], N ? De = ($e += Fe) + qe : (C && (Fe = Math.max(fe, Math.min(Te, 2 * C[ne] - $e))), Fe < $e ? (De = $e, $e = Fe) : De = Fe), Re[0] != $e || Re[1] != De)
              return ne ? s = null : o = null, Re[0] = $e, Re[1] = De, !0;
          }
          function nt() {
            ot(), x.style("pointer-events", "all").selectAll(".resize").style("display", f.empty() ? "none" : null), u.select("body").style("cursor", null), Mt.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), E(), y({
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
      var mf = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, Io = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], jo = Pt.format = va.timeFormat, cl = jo.utc, fl = cl("%Y-%m-%dT%H:%M:%S.%LZ");
      jo.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? Ho : fl;
      function Ho(t) {
        return t.toISOString();
      }
      Ho.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, Ho.toString = fl.toString, Pt.second = Rn(function(t) {
        return new Ee(Math.floor(t / 1e3) * 1e3);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), Pt.seconds = Pt.second.range, Pt.seconds.utc = Pt.second.utc.range, Pt.minute = Rn(function(t) {
        return new Ee(Math.floor(t / 6e4) * 6e4);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), Pt.minutes = Pt.minute.range, Pt.minutes.utc = Pt.minute.utc.range, Pt.hour = Rn(function(t) {
        var e = t.getTimezoneOffset() / 60;
        return new Ee((Math.floor(t / 36e5 - e) + e) * 36e5);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 36e5);
      }, function(t) {
        return t.getHours();
      }), Pt.hours = Pt.hour.range, Pt.hours.utc = Pt.hour.utc.range, Pt.month = Rn(function(t) {
        return t = Pt.day(t), t.setDate(1), t;
      }, function(t, e) {
        t.setMonth(t.getMonth() + e);
      }, function(t) {
        return t.getMonth();
      }), Pt.months = Pt.month.range, Pt.months.utc = Pt.month.utc.range;
      function Uo(t, e, n) {
        function r(o) {
          return t(o);
        }
        r.invert = function(o) {
          return In(t.invert(o));
        }, r.domain = function(o) {
          return arguments.length ? (t.domain(o), r) : t.domain().map(In);
        };
        function i(o, s) {
          var a = o[1] - o[0], l = a / s, c = u.bisect(Ti, l);
          return c == Ti.length ? [e.year, sr(o.map(function(f) {
            return f / 31536e6;
          }), s)[2]] : c ? e[l / Ti[c - 1] < Ti[c] / l ? c - 1 : c] : [yf, sr(o, s)[2]];
        }
        return r.nice = function(o, s) {
          var a = r.domain(), l = ar(a), c = o == null ? i(l, 10) : typeof o == "number" && i(l, o);
          c && (o = c[0], s = c[1]);
          function f(d) {
            return !isNaN(d) && !o.range(d, In(+d + 1), s).length;
          }
          return r.domain(wi(a, s > 1 ? {
            floor: function(d) {
              for (; f(d = o.floor(d)); ) d = In(d - 1);
              return d;
            },
            ceil: function(d) {
              for (; f(d = o.ceil(d)); ) d = In(+d + 1);
              return d;
            }
          } : o));
        }, r.ticks = function(o, s) {
          var a = ar(r.domain()), l = o == null ? i(a, 10) : typeof o == "number" ? i(a, o) : !o.range && [{
            range: o
          }, s];
          return l && (o = l[0], s = l[1]), o.range(a[0], In(+a[1] + 1), s < 1 ? 1 : s);
        }, r.tickFormat = function() {
          return n;
        }, r.copy = function() {
          return Uo(t.copy(), e, n);
        }, No(r, t);
      }
      function In(t) {
        return new Date(t);
      }
      var Ti = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], Go = [[Pt.second, 1], [Pt.second, 5], [Pt.second, 15], [Pt.second, 30], [Pt.minute, 1], [Pt.minute, 5], [Pt.minute, 15], [Pt.minute, 30], [Pt.hour, 1], [Pt.hour, 3], [Pt.hour, 6], [Pt.hour, 12], [Pt.day, 1], [Pt.day, 2], [Pt.week, 1], [Pt.month, 1], [Pt.month, 3], [Pt.year, 1]], _f = jo.multi([[".%L", function(t) {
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
      }], ["%Y", _r]]), yf = {
        range: function(t, e, n) {
          return u.range(Math.ceil(t / n) * n, +e, n).map(In);
        },
        floor: St,
        ceil: St
      };
      Go.year = Pt.year, Pt.scale = function() {
        return Uo(u.scale.linear(), Go, _f);
      };
      var dl = Go.map(function(t) {
        return [t[0].utc, t[1]];
      }), vf = cl.multi([[".%L", function(t) {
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
      }], ["%Y", _r]]);
      dl.year = Pt.year.utc, Pt.scale.utc = function() {
        return Uo(u.scale.linear(), dl, vf);
      }, u.text = Zi(function(t) {
        return t.responseText;
      }), u.json = function(t, e) {
        return jr(t, "application/json", wf, e);
      };
      function wf(t) {
        return JSON.parse(t.responseText);
      }
      u.html = function(t, e) {
        return jr(t, "text/html", bf, e);
      };
      function bf(t) {
        var e = P.createRange();
        return e.selectNode(P.body), e.createContextualFragment(t.responseText);
      }
      u.xml = Zi(function(t) {
        return t.responseXML;
      }), h.exports ? h.exports = u : this.d3 = u;
    }).call(globalThis);
  })(Wo)), Wo.exports;
}
var Pf = Of();
const Ae = /* @__PURE__ */ zf(Pf);
let Zo = { timebuckets: [], formatNumber: (h) => h };
function Yo({ timebuckets: h = [], formatNumber: u = null } = {}) {
  Zo = {
    timebuckets: h,
    formatNumber: typeof u == "function" ? u : (M) => M
  };
}
function bl() {
  return typeof window < "u" ? window.jQuery : null;
}
const yn = {
  header(h, u) {
    const M = bl();
    if (!M) return;
    const S = M("#grid_graph");
    S.html("");
    const P = u.range(), A = u.rangeBand(), q = Ae.select(S.get(0)).append("svg");
    q.attr("height", "15px"), q.attr("width", Math.max(S.width(), 0));
    const B = Zo.timebuckets;
    let F = 0;
    for (const R in B) {
      const W = h + P[R] + A / 2;
      if (F <= W) {
        const mt = q.append("text").attr("class", B[R].history ? "svgheaderhistory" : "svgheadertext").attr("x", W).attr("y", "12").attr("data-bucket", R).text(B[R].name).on("mouseenter", function() {
          const G = parseInt(M(this).attr("data-bucket")), Lt = "&nbsp;" + B[G].startdate + " - " + B[G].enddate + "&nbsp;";
          yn.showTooltip(Lt.replaceAll(" 00:00:00", ""));
        }).on("mouseleave", yn.hideTooltip).on("mousemove", yn.moveTooltip);
        F = W + mt.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(h) {
    let u = Ae.select("#tooltip");
    u.empty() && (u = Ae.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), u.html("" + h).style("display", "block"), yn.moveTooltip();
  },
  hideTooltip() {
    Ae.select("#tooltip").style("display", "none"), Ae.event && Ae.event.stopPropagation();
  },
  moveTooltip() {
    const h = bl();
    if (!h) return;
    let u = Ae.event.pageX + 5, M = Ae.event.pageY - 28;
    const S = h(window).width() - h("#tooltip").width() - 20, P = h(window).height() - h("#tooltip").height() - 20;
    u > S && (u = S, M = Ae.event.pageY + 5), M > P && (M = Ae.event.pageY - h("#tooltip").height() - 25), Ae.select("#tooltip").style({ left: u + "px", top: M + "px" }), Ae.event && Ae.event.stopPropagation();
  },
  miniAxis(h) {
    const u = this.scale().range(), M = this.scale().domain();
    h.append("path").attr("class", "domain").attr("d", "M-10 0 H0 V" + (u[0] - 2) + " H-10"), h.append("text").attr("x", -2).attr("y", 13).attr("text-anchor", "end").text(Ff(Math.round(M[1]))), h.append("text").attr("x", -2).attr("y", u[0] - 5).attr("text-anchor", "end").text(Math.round(M[0], 0));
  }
};
function Ff(h) {
  return Zo.formatNumber(h);
}
function El(h, u) {
  return h(u);
}
function Jo(h, u, M = null, S = null) {
  return !h || !u ? !1 : typeof h.mount == "function" ? (h.mount(u, M, S), !0) : M && typeof h.update == "function" ? (h.update(M), !0) : !1;
}
function $l(h, u) {
  return !h || typeof h.update != "function" ? !1 : (h.update(u), !0);
}
function Ko(h, u = null) {
  return !h || typeof h.destroy != "function" ? !1 : (h.destroy(u), !0);
}
function Lf({
  factory: h,
  rendererOptions: u = {},
  data: M = null,
  mountArgs: S = null,
  el: P = null,
  autoResize: A = !0,
  enabled: q = !0,
  prepare: B = null,
  onMount: F = null,
  onUpdate: R = null
} = {}) {
  const W = P || Pi(null), mt = Pi(null), G = Pi(null);
  let Lt = null, Ct = null, qt = !1;
  const wt = () => zi(M), It = () => zi(S), V = () => ({ el: W.value, renderer: mt.value });
  function X(z, U) {
    return console.error(z, U), G.value = U, !1;
  }
  function tt() {
    try {
      return El(h, { ...zi(u), d3: Ae, graph: yn });
    } catch (z) {
      return X("Failed to create D3 renderer", z), null;
    }
  }
  function vt(z) {
    if (!W.value || !mt.value && (mt.value = tt(), !mt.value))
      return !1;
    G.value = null;
    try {
      Jo(mt.value, W.value, wt(), z ?? It());
    } catch (U) {
      return X("Failed to mount D3 chart", U);
    }
    if (!qt && (qt = !0, typeof B == "function"))
      try {
        B(mt.value, W.value);
      } catch (U) {
        X("Failed to prepare D3 chart", U);
      }
    return typeof F == "function" && F(V()), !0;
  }
  function at(z) {
    if (!mt.value) return !1;
    try {
      if (!$l(mt.value, z ?? wt())) return !1;
    } catch (U) {
      return X("Failed to update D3 chart", U);
    }
    return typeof R == "function" && R(V()), !0;
  }
  function $t() {
    try {
      Ko(mt.value, W.value);
    } catch {
    }
    mt.value = null, qt = !1;
  }
  function Ft() {
    return $t(), vt();
  }
  function k() {
    !A || typeof ResizeObserver > "u" || !W.value || (Lt = new ResizeObserver(() => {
      clearTimeout(Ct), Ct = setTimeout(() => at(), 150);
    }), Lt.observe(W.value));
  }
  return Xo(async () => {
    await Nr(), q && vt(), k();
  }), Tr(
    () => zi(M),
    (z) => {
      mt.value && at(z);
    }
  ), Di(() => {
    clearTimeout(Ct), Lt && (Lt.disconnect(), Lt = null), $t();
  }), { el: W, renderer: mt, error: G, mount: vt, update: at, remount: Ft };
}
function Cp() {
  const h = Rr(), u = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new WeakSet();
  let S = !0;
  function P(G) {
    G && new Function("d3", "graph", G)(Ae, yn);
  }
  function A(G) {
    const Lt = Oi(G), Ct = u.get(Lt);
    Ct && (clearInterval(Ct), u.delete(Lt));
  }
  function q(G) {
    M.add(Oi(G)), A(G);
  }
  function B() {
    for (const [G, Lt] of u)
      M.add(G), clearInterval(Lt);
    u.clear();
  }
  function F(G) {
    const Lt = `/widget/${G.name}/${G.args || ""}`, Ct = `return async function refreshWidget() {
` + (G.javascript_before_repeat || "") + `
  const __widgetData = await apiGet(` + JSON.stringify(Lt) + `, store);
  if (!isAlive()) return;
  widget.html = __widgetData;
  await nextTick();
  if (!isAlive()) return;
` + (G.javascript_after_repeat || "") + `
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
      Ct
    )(Ae, yn, gl, h, Nr, () => S, G);
  }
  function R(G) {
    const Lt = Oi(G);
    if (M.has(Lt)) return;
    const Ct = Number(G.repeat_interval), qt = Number.isFinite(Ct) && Ct > 0 ? Math.max(1e3, Ct) : 5e3;
    let wt;
    try {
      wt = F(G);
    } catch (V) {
      console.error(`widget ${G.name} repeat script failed to compile`, V);
      return;
    }
    const It = setInterval(() => {
      S && wt().catch(() => {
      });
    }, qt);
    u.set(Lt, It);
  }
  async function W(G) {
    if (!S) return;
    const Lt = Oi(G);
    if (M.delete(Lt), A(G), G.asynchronous)
      try {
        G.html = await gl(`/widget/${G.name}/${G.args || ""}`, h);
      } catch {
        G.html = ae(Kt("failed"));
      }
    if (S && (await Nr(), !!S)) {
      try {
        P(G.javascript);
      } catch (Ct) {
        console.error(`widget ${G.name} script failed`, Ct);
      }
      G.asynchronous && G.repeat && R(G);
    }
  }
  async function mt(G) {
    await Promise.all(G.map((Lt) => W(Lt)));
  }
  return Di(() => {
    S = !1, B();
  }), { runScript: P, loadWidget: W, loadWidgets: mt, stopWidget: q, stopAll: B };
}
let $r = null, Vo = !1;
function ta() {
  if (Vo) return null;
  if ($r !== null) return $r;
  if (typeof document > "u") return null;
  const h = document.getElementById("frepple-report-bootstrap");
  if (!h)
    return null;
  try {
    const u = h.textContent || h.innerText || "";
    return u ? ($r = JSON.parse(u), $r) : null;
  } catch {
    return null;
  }
}
function qf() {
  if (Vo || typeof document > "u") return;
  const h = document.getElementById("frepple-report-bootstrap");
  if (h)
    try {
      h.remove();
    } catch {
    }
  Vo = !0, $r = null;
}
function Df(h, u) {
  const M = dn(null), S = dn(!1), P = dn(null), A = dn(null);
  function q(F) {
    return (F || "").split("?")[0];
  }
  async function B() {
    const F = u.value, R = q(F);
    if (!F || F === "/") {
      A.value = F || "/";
      return;
    }
    S.value = !0, P.value = null, A.value = null, M.value = null;
    const W = ta();
    if (W && W.meta) {
      M.value = W.meta;
      try {
        h.setReportMeta(R, W.meta);
      } catch {
      }
      S.value = !1;
      return;
    }
    try {
      const G = h.getReportMeta ? h.getReportMeta(R) : (h.reportMeta || {})[R];
      if (G) {
        M.value = G, S.value = !1;
        return;
      }
    } catch {
    }
    const mt = F.includes("?") ? "&" : "?";
    try {
      const G = await An(F + mt + "format=meta", {}, h);
      if (typeof G == "string") {
        A.value = F;
        return;
      }
      M.value = G;
      try {
        h.setReportMeta(R, G);
      } catch {
      }
    } catch (G) {
      G && G.status === 404 ? A.value = F : P.value = G;
    } finally {
      S.value = !1;
    }
  }
  return Tr(u, B, { immediate: !0 }), { meta: M, loading: S, error: P, htmlFallback: A, reload: B };
}
async function Bf(h, u) {
  if (!u) return {};
  if (h && h.preferences && h.preferences[u])
    return h.preferences[u];
  try {
    const M = ta();
    if (M && M.preferences && M.preferences[u])
      return M.preferences[u];
  } catch {
  }
  try {
    const M = await An(
      "/settings/?reportkey=" + encodeURIComponent(u),
      {},
      h
    );
    return M && typeof M == "object" ? M : {};
  } catch {
    return {};
  }
}
function Nl(h) {
  const u = Cf(), M = Rr(), S = _e(() => u.fullPath), {
    meta: P,
    loading: A,
    error: q,
    htmlFallback: B,
    reload: F
  } = Df(M, S), R = Pi(null), W = dn(!1);
  async function mt() {
    const wt = u.meta.reportKey;
    if (!wt) {
      R.value = null;
      return;
    }
    const It = ta();
    if (It && Object.prototype.hasOwnProperty.call(It, "preferences")) {
      R.value = It.preferences || {}, W.value = !1;
      try {
        qf();
      } catch {
      }
      return;
    }
    W.value = !0;
    try {
      R.value = await Bf(M, wt);
    } finally {
      W.value = !1;
    }
  }
  Tr(S, mt, { immediate: !0 });
  const G = _e(() => M.prefix + u.path), Lt = _e(() => u.fullPath.slice(u.path.length)), Ct = _e(() => {
    const wt = P.value;
    if (!wt || W.value) return null;
    const It = R.value || {};
    return { ...wt, preferences: It, favorites: It.favorites || {} };
  }), qt = _e(
    () => !!B.value || !!Ct.value && !h.includes(Ct.value.report_type)
  );
  return Tr(
    () => P.value,
    (wt) => {
      wt && wt.title && M.pushCrumb(wt.title, u.fullPath);
    }
  ), { meta: Ct, loading: A, error: q, isNotFound: qt, reload: F, origin: G, search: Lt, route: u };
}
function ur(h) {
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
function ea() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function cr(h, u, M) {
  const S = ea();
  let P = 0, A = 0;
  if (h && (P = h.clientWidth || 0, A = h.clientHeight || 0), (!P || !A) && S)
    try {
      !P && u && (P = S(u).width() || 0), !A && M && (A = S(M).height() || 0);
    } catch {
    }
  return { width: P, height: A };
}
function Yn(h, u) {
  if (h && typeof h.querySelector == "function") {
    const S = h.querySelector(u);
    if (S && S.clientWidth) return S.clientWidth;
    if (h.clientWidth) return h.clientWidth;
  }
  const M = ea();
  if (M)
    try {
      const S = M(u).width();
      if (S) return S;
    } catch {
    }
  return 0;
}
function fr({ hostEl: h, singleEl: u, single: M }) {
  if (M) return u ? [u] : [];
  const S = ea(), P = h || (typeof document < "u" ? document : null);
  if (S && P)
    try {
      if (P === document) return S("#grid").find(".graph").toArray();
      const A = S(P).find(".graph").toArray();
      if (A.length) return A;
    } catch {
    }
  return P && typeof P.querySelectorAll == "function" ? Array.from(P.querySelectorAll(".graph")) : [];
}
function En(h) {
  const u = h || (typeof document < "u" ? document : null);
  if (!(!u || typeof u.querySelectorAll != "function"))
    try {
      u.querySelectorAll("svg").forEach((M) => M.remove());
    } catch {
    }
}
function qi(h) {
  const u = h && h.preferences || {}, M = u.favorites || h && h.favorites || {};
  return u.favorites = M, window.preferences = u, window.favorites = u.favorites, { preferences: u, favorites: u.favorites };
}
function If({ prefix: h = "", t: u = (M) => M } = {}) {
  function M(B) {
    let F = parseInt(B.color);
    if (B.inventory_item || B.leadtime) {
      if (!isNaN(F))
        return F >= 100 && F < 999999 ? "#008000" : F === 0 ? "#f00" : F === 999999 ? "white" : (F = Math.round(F / 100 * 255), "rgb(255," + F + ",0)");
    } else {
      const R = Math.round(parseInt(B.delay) / 8640) / 10;
      if (parseInt(B.criticality) === 999) return "#f00";
      if (R < 0 || R === 0) return "#008000";
      if (R > 0)
        return F > 100 || F < 0 ? "#f00" : "rgb(255," + Math.round(F / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function S(B) {
    return typeof B == "string" || B instanceof String ? B.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : B;
  }
  function P(B, F, R) {
    const W = window.gantt, mt = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, G = window.jQuery("#jqgh_grid_operationplans").width() || 1, Lt = G / 1e4, Ct = 1e4 / G * 0.5, qt = [], wt = (R.operationplans || []).slice().sort((V, X) => {
      const tt = Number(V.start_ts ?? V.startdate ?? V.x ?? 0), vt = Number(X.start_ts ?? X.startdate ?? X.x ?? 0);
      if (tt !== vt) return tt - vt;
      const at = Number(V.end_ts ?? V.enddate ?? (V.x ?? 0) + (V.w ?? 0)), $t = Number(X.end_ts ?? X.enddate ?? (X.x ?? 0) + (X.w ?? 0));
      if (at !== $t) return at - $t;
      const Ft = Number(V.x) || 0, k = Number(X.x) || 0;
      if (Ft !== k) return Ft - k;
      const z = Number(V.w) || 0, U = Number(X.w) || 0;
      return z !== U ? z - U : String(V.reference || "").localeCompare(String(X.reference || ""));
    }), It = [];
    for (const V of wt) {
      const X = Number(V.x) || 0, tt = Math.max(Number(V.w) || 0, 1), vt = X + tt;
      let at = 0;
      for (; at < qt.length; ++at)
        if (X >= qt[at] - Ct) {
          qt[at] = vt;
          break;
        }
      at >= qt.length && qt.push(vt);
      const $t = mt[V.type] || "";
      let k = `<a href="${$t ? `${h}/data/input/${$t}/?reference=${encodeURIComponent(String(V.reference || ""))}` : "#"}"><rect class="opplan" x="${X}" y="${-at * W.rowsize}" fill="${M(V)}" width="${tt}" height="${W.rowsize - 3}"`;
      V.status === "proposed" && (k += ' fill-opacity="0.5"');
      for (const [z, U] of Object.entries(V))
        U != null && (z === "w" || z === "x" || (k += ` data-${z}="${S(String(U))}"`));
      k += "/></a>", It.push(k);
    }
    return It.push(
      `<line x1="${R.due}" y1="${W.rowsize}" x2="${R.due}" y2="-${qt.length * W.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), It.push(
      `<line x1="${R.current}" y1="${W.rowsize}" x2="${R.current}" y2="-${qt.length * W.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${W.rowsize * qt.length + 3}px"><g class="transformer" transform="scale(${Lt},1) translate(0, ${(qt.length - 1) * W.rowsize + 3})" title="${qt.length}">` + It.join(`
`) + "</g></svg>";
  }
  function A(B) {
    if (B === void 0 || B === "") return "";
    let F = "";
    for (const R in B)
      F += B[R] + `<a href="${h}/detail/input/resource/` + window.admin_escape(B[R]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return F;
  }
  function q() {
    const B = this, F = (qt) => window.jQuery(B).attr("data-" + qt), R = window.gettext || ((qt) => qt);
    let W = "", mt = Math.round(parseFloat(parseInt(F("delay"))) / 8640) / 10;
    mt < 0.1 ? mt = "" + -mt + " days early" : mt > 0.1 ? mt = "" + mt + " days late" : mt = "on time", F("description") && (W += R("description") + ": " + F("description") + "<br>"), F("batch") && (W += R("batch") + ": " + F("batch") + "<br>");
    const G = F("type"), Lt = (qt) => window.grid ? window.grid.formatNumber(qt) : qt, Ct = (qt) => R(qt) + "<br>" + (F("operation") ? F("operation") + "<br>" : "") + R("reference") + ": " + F("reference") + "<br>" + W + R("start") + ": " + F("startdate") + "<br>" + R("end") + ": " + F("enddate") + "<br>" + R("quantity") + ": " + Lt(parseFloat(F("quantity"))) + "<br>" + (F("required_quantity") != null ? R("required quantity") + ": " + Lt(parseFloat(F("required_quantity"))) + "<br>" : "") + R("criticality") + ": " + F("criticality") + "<br>" + R("delay") + ": " + mt + "<br>" + R("status") + ": " + R(F("status")) + "<br>";
    return G === "MO" ? Ct("manufacturing order") : G === "WO" ? Ct("work order") : G === "PO" ? Ct("purchase order").replace(
      "<br>",
      " " + F("item") + " @ " + F("location") + "<br>" + (F("supplier") ? R("supplier") + ": " + F("supplier") + "<br>" : "")
    ) : G === "DO" ? Ct("distribution order").replace(
      "<br>",
      " " + F("item") + " @ " + F("location") + "<br>" + (F("origin") ? R("origin") + ": " + F("origin") + "<br>" : "")
    ) : G === "STCK" ? R("inventory") + "<br>" + F("item") + " @ " + F("location") + "<br>" + R("quantity") + ": " + Lt(parseFloat(F("quantity"))) + "<br>" : G === "DLVR" ? R("customer delivery") + "<br>" + W + F("item") + " @ " + F("location") + "<br>" + R("demand") + ": " + F("demand") + "<br>" + R("start") + ": " + F("startdate") + "<br>" + R("end") + ": " + F("enddate") + "<br>" + R("quantity") + ": " + Lt(parseFloat(F("quantity"))) + "<br>" + R("criticality") + ": " + F("criticality") + "<br>" + R("delay") + ": " + mt + "<br>" + R("status") + ": " + R(F("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: { ganttcell: P, reslistfmt: A, buildcolor: M, escapeAttribute: S, buildtooltip: q },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(B) {
      if (window.jQuery("#curerror").html(""), B.rows && B.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(u("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: q,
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
function jf({
  prefix: h = "",
  t: u = (S) => S,
  d3: M = null
} = {}) {
  let S = [], P = [], A = {}, q = {}, B = {}, F = {}, R = 0, W = 0, mt = 150, G = null, Lt = null, Ct = null, qt = null, wt = null, It = null, V = null, X = null, tt = { translate: [0, 0], scale: 1 }, vt = null, at = null, $t = null, Ft = null, k = !1;
  const z = {}, U = {}, j = {};
  let pt = null;
  function At() {
    if (typeof document > "u" || document.getElementById("frepple-path-styles")) return;
    const $ = document.createElement("style");
    $.id = "frepple-path-styles", $.textContent = `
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
`, document.head.appendChild($);
  }
  const Wt = () => {
    var $, J;
    if (pt) {
      if (($ = pt.matches) != null && $.call(pt, "#svggraph,[data-d3-single]")) return pt;
      const I = (J = pt.querySelector) == null ? void 0 : J.call(pt, "#svggraph,[data-d3-path]");
      return I || pt;
    }
    return typeof document < "u" ? document.getElementById("svggraph") : null;
  };
  function St($) {
    return $ && [
      "operation",
      "operation_alternate",
      "routing",
      "split",
      "alternate",
      "itemsupplier",
      "itemdistribution",
      "itemdistribution_alternate"
    ].includes($.type);
  }
  function Jt($) {
    switch ($) {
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
  function it($) {
    if ($ === void 0 || $ === "") return "";
    let J = "";
    for (const I in $) {
      const O = Array.isArray($[I]) ? $[I][0] : $[I];
      J += O + `<a href="${h}/detail/input/resource/` + window.admin_escape(String(O)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    }
    return J;
  }
  function ct($) {
    return $.type === "resource" ? "resource" : $.type === "buffer" ? "buffer" : "operation";
  }
  function ft() {
    return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
  }
  function st($) {
    if (!$ || !$.operation || typeof document > "u") return "";
    const J = document.createElement("div");
    return J.innerHTML = $.operation, (J.textContent || "").trim();
  }
  function Nt() {
    const $ = typeof window < "u" ? window.jQuery : null;
    if (!$) return { jq: null, grid: null, ids: [] };
    const J = $("#grid");
    if (!J.length) return { jq: $, grid: null, ids: [] };
    try {
      return { jq: $, grid: J, ids: J.jqGrid("getDataIDs") || [] };
    } catch {
      return { jq: $, grid: null, ids: [] };
    }
  }
  function Ht() {
    const $ = typeof window < "u" ? window.jQuery : null;
    $ && $("#grid").find(".table-success").removeClass("table-success");
  }
  function te($) {
    const { jq: J, grid: I, ids: O } = Nt();
    if (!J || !I) return;
    let zt = null;
    for (const oe of O) {
      const Tt = st(I.jqGrid("getRowData", oe));
      if (Tt && $.indexOf(Tt) >= 0) {
        const re = I.find("#" + J.escapeSelector(String(oe)));
        re.addClass("table-success"), zt || (zt = re);
      }
    }
    if (!zt) return;
    const H = zt.closest(".ui-jqgrid-bdiv");
    if (!H.length) return;
    const Vt = zt[0].offsetTop, Et = H.scrollTop(), ie = H.height(), xe = zt.outerHeight();
    (Vt < Et || Vt + xe > Et + ie) && H.stop().animate({ scrollTop: Vt - ie / 2 + xe / 2 }, 200);
  }
  function Ut($) {
    const J = ft();
    J && (J.textContent = $.tooltip ? $.tooltip.join(`
`) : $.name, J.style.display = "block"), te($.operationNames || [$.name]);
  }
  function rt() {
    const $ = ft(), J = typeof window < "u" ? window.jQuery : null, I = M.event;
    if (!$ || !J || !I) return;
    const O = J($).outerWidth(), zt = J($).outerHeight();
    let H = I.clientX + 10, Vt = I.clientY - 32;
    H + O > window.innerWidth && (H = I.clientX - O - 10), Vt + zt > window.innerHeight && (Vt = I.clientY - zt - 8), Vt < 0 && (Vt = I.clientY + 16), $.style.left = H + "px", $.style.top = Vt + "px";
  }
  function _t() {
    const $ = ft();
    $ && ($.style.display = "none"), Ht();
  }
  function ht($) {
    if (!G || !V) return;
    const J = G.attr("viewBox");
    if (!J) return;
    const [I, O, zt, H] = J.split(/[\s,]+/).map(Number), Vt = tt.scale || 1, [Et, ie] = tt.translate || [0, 0], xe = $.x * Vt + Et, oe = $.y * Vt + ie, Tt = 60;
    if (xe > I + Tt && xe < I + zt - Tt && oe > O + Tt && oe < O + H - Tt)
      return;
    const re = I + zt / 2 - $.x * Vt, Oe = O + H / 2 - $.y * Vt;
    V.translate([re, Oe]), tt = { translate: [re, Oe], scale: Vt };
    const vn = "translate(" + re + "," + Oe + ") scale(" + Vt + ")";
    for (const $n of [Lt, X])
      $n && $n.transition().duration(300).attr("transform", vn);
  }
  function bt($, J) {
    Ct && Ct.each(function(I) {
      if (!I || !(I.id === $.id || I.operationNames && I.operationNames.indexOf(J) >= 0)) return;
      const zt = M.select(this);
      this.style.setProperty(
        "--node-translate",
        zt.attr("transform") || "translate(0,0)"
      ), zt.classed("path-node-highlight", !0);
    });
  }
  function Rt() {
    Ct && M.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
  }
  function Yt($) {
    const J = typeof window < "u" ? window.jQuery : null;
    if (!J) return;
    const I = J("#grid").jqGrid("getRowData", J($).attr("id")), O = st(I);
    if (!O || !(O in A)) return;
    const zt = S[A[O]];
    zt && (ht(zt), bt(zt, O));
  }
  function xt($) {
    const J = $.currentTarget;
    $t && clearTimeout($t), Ft = J, $t = setTimeout(() => {
      $t = null, Ft === J && Yt(J);
    }, 1e3);
  }
  function ee() {
    $t && (clearTimeout($t), $t = null), Ft = null, Rt();
  }
  function et() {
    const $ = typeof window < "u" ? window.jQuery : null;
    !$ || k || ($(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", xt), $(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", ee), k = !0);
  }
  function Z() {
    const $ = typeof window < "u" ? window.jQuery : null;
    !$ || !k || ($(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), $(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), k = !1);
  }
  function Gt() {
    const $ = Wt();
    if (!$) return null;
    const J = typeof getComputedStyle == "function" ? getComputedStyle($) : null, I = J ? (parseFloat(J.paddingLeft) || 0) + (parseFloat(J.paddingRight) || 0) : 0, O = J ? (parseFloat(J.paddingTop) || 0) + (parseFloat(J.paddingBottom) || 0) : 0;
    return {
      el: $,
      width: Math.max(200, ($.clientWidth || 800) - I),
      height: Math.max(150, ($.clientHeight || 400) - O)
    };
  }
  function yt($) {
    let J = $.halfW || 52, I = $.halfH || 14;
    return ($.type === "routing" || $.type === "alternate" || $.type === "split") && $.numsuboperations > 0 && ($.type === "alternate" || $.type === "split" ? I = 13 * (2 + $.numsuboperations) : I = 13 * 1.4), [J, I];
  }
  function jt() {
    if (!G) return;
    const $ = Gt();
    if (!$) return;
    let J = 1 / 0, I = -1 / 0, O = 1 / 0, zt = -1 / 0;
    for (const Tt of S) {
      if (!j[Tt.id]) continue;
      const [re, Oe] = yt(Tt);
      Tt.x - re < J && (J = Tt.x - re), Tt.x + re > I && (I = Tt.x + re), Tt.y - Oe < O && (O = Tt.y - Oe), Tt.y + Oe > zt && (zt = Tt.y + Oe);
    }
    if (!isFinite(J) || !isFinite(O)) return;
    O -= 50;
    const H = 40;
    let Vt = J - H, Et = O - H, ie = I - J + 2 * H, xe = zt - O + 2 * H;
    const oe = $.width / $.height;
    if (ie / xe < oe) {
      const Tt = xe * oe;
      Vt -= (Tt - ie) / 2, ie = Tt;
    } else {
      const Tt = ie / oe;
      Et -= (Tt - xe) / 2, xe = Tt;
    }
    G.attr("width", $.width).attr("height", $.height).attr("viewBox", Vt + " " + Et + " " + ie + " " + xe), $.el.scrollTop = 0, $.el.scrollLeft = 0;
  }
  function ut() {
    if (!G) return;
    const $ = Gt();
    $ && (G.attr("width", $.width), jt());
  }
  function Bt() {
    if (at && (clearTimeout(at), at = null), !!vt) {
      try {
        vt.disconnect();
      } catch {
      }
      vt = null;
    }
  }
  function ue() {
    Bt();
    const $ = Wt();
    !$ || typeof ResizeObserver > "u" || (vt = new ResizeObserver(() => {
      at && clearTimeout(at), at = setTimeout(() => {
        at = null, ut();
      }, 120);
    }), vt.observe($));
  }
  function ye($, J) {
    const I = {}, O = [$];
    for (I[$] = !0; O.length; ) {
      const zt = O.pop();
      for (const H of P) {
        const Vt = H.source.id, Et = H.target.id;
        let ie = -1;
        J ? Et === zt && (ie = Vt) : Vt === zt && (ie = Et), ie >= 0 && !I[ie] && (I[ie] = !0, O.push(ie));
      }
    }
    return I;
  }
  function ge($) {
    const J = {};
    for (const I of S) I.level === $ && (J[I.id] = !0);
    return J;
  }
  function Be($, J) {
    let I = !0;
    for (; I; ) {
      I = !1;
      for (const O of S) {
        if (!$[O.id] || O.parent < 0) continue;
        const zt = S[O.parent];
        if (!(!zt || zt.type !== "routing")) {
          $[zt.id] || ($[zt.id] = !0, I = !0);
          for (const H of S)
            if (H.parent === zt.id) {
              $[H.id] || ($[H.id] = !0, I = !0);
              const Vt = ye(H.id, J);
              for (const Et in Vt)
                $[Et] || ($[Et] = !0, I = !0);
            }
        }
      }
    }
    return $;
  }
  function zr($, J) {
    let I = !0;
    for (; I; ) {
      I = !1;
      for (const O of S) {
        if (!$[O.id] || O.parent < 0) continue;
        const zt = S[O.parent];
        if (!zt || zt.type !== "routing") continue;
        const H = ye(O.id, !0);
        for (const Vt in H) {
          const Et = S[parseInt(Vt)];
          Et && Et.type === "buffer" && !J[Vt] && !$[Vt] && ($[Vt] = !0, I = !0);
        }
      }
    }
    return $;
  }
  function Bi($, J) {
    let I = !0;
    for (; I; ) {
      I = !1;
      for (const O of S) {
        if (!$[O.id] || !St(O)) continue;
        const zt = ye(O.id, !0);
        for (const H in zt)
          !J[H] && !$[H] && ($[H] = !0, I = !0);
      }
    }
    return $;
  }
  function Vn($, J) {
    for (const I of S) {
      if (I.type !== "resource" || J && J[I.id]) continue;
      let O = !0, zt = !1;
      for (const H of P)
        if (H.type === "load" && H.target.id === I.id && (zt = !0, !$[H.source.id])) {
          O = !1;
          break;
        }
      zt && O && ($[I.id] = !0);
    }
    return $;
  }
  function dr($, J) {
    let I = !0;
    for (; I; ) {
      I = !1;
      for (const O of S) {
        if ($[O.id] || J && J[O.id] || !St(O)) continue;
        let zt = !1, H = !0;
        for (const Vt of P) {
          if (Vt.type !== "flow") continue;
          let Et = null;
          if (Vt.source.id === O.id && Vt.target.type === "buffer" ? Et = Vt.target : Vt.target.id === O.id && Vt.source.type === "buffer" && (Et = Vt.source), !!Et && (zt = !0, !$[Et.id])) {
            H = !1;
            break;
          }
        }
        zt && H && ($[O.id] = !0, I = !0);
      }
    }
    return $;
  }
  function Or($, J) {
    for (const I of S) {
      if (I.type !== "buffer" || J[I.id]) continue;
      let O = !1, zt = !0;
      for (const H of P)
        if (H.type === "flow" && H.target.id === I.id && St(H.source) && (O = !0, !$[H.source.id])) {
          zt = !1;
          break;
        }
      O && zt && ($[I.id] = !0);
    }
    return $;
  }
  function He() {
    for (const O of S) j[O.id] = !0;
    const $ = {};
    let J = null, I = null;
    for (const O in z)
      z[O] && (J === null || parseFloat(O) < J) && (J = parseFloat(O));
    for (const O in U)
      U[O] && (I === null || parseFloat(O) > I) && (I = parseFloat(O));
    if (J !== null) {
      let O = {};
      const zt = ge(J);
      for (const H in zt) $[H] = !0;
      for (const H in zt) {
        const Vt = ye(parseInt(H), !0);
        for (const Et in Vt) zt[Et] || (O[Et] = !0);
      }
      O = Be(O, !0), O = Or(O, $), O = dr(O, $), O = Vn(O, $);
      for (const H in O)
        $[H] || (j[H] = !1);
    }
    if (I !== null) {
      let O = {};
      const zt = ge(I), H = {};
      for (const Vt in zt) {
        $[Vt] = !0;
        const Et = ye(parseInt(Vt), !0);
        for (const ie in Et) H[ie] = !0;
      }
      for (const Vt in zt) {
        const Et = ye(parseInt(Vt), !1);
        for (const ie in Et) zt[ie] || (O[ie] = !0);
      }
      O = Be(O, !1), O = Bi(O, H), O = zr(O, H), O = Or(O, $), O = dr(O, $), O = Vn(O, $);
      for (const Vt in O)
        $[Vt] || (j[Vt] = !1);
    }
    Ct && Ct.style("display", (O) => j[O.id] ? null : "none"), qt && qt.style(
      "display",
      (O) => j[O.source.id] && j[O.target.id] ? null : "none"
    ), wt && (wt.style("display", (O) => {
      for (const zt in z)
        if (z[zt] && O.level > parseFloat(zt)) return "none";
      for (const zt in U)
        if (U[zt] && O.level < parseFloat(zt)) return "none";
      return null;
    }), wt.selectAll("line.level-upstream-vertical").style(
      "display",
      (O) => O.show_upstream && !z[O.level] ? null : "none"
    ), wt.selectAll("line.level-downstream-vertical").style(
      "display",
      (O) => O.show_downstream && !U[O.level] ? null : "none"
    )), hr();
  }
  function Pr($, J) {
    const I = J === "upstream" ? z : U;
    if (I[$]) delete I[$];
    else {
      for (const O in I) I[O] && delete I[O];
      I[$] = !0;
    }
    He();
  }
  function Ne($, J) {
    M.event.stopPropagation(), Pr($.level, J);
  }
  function Ii($) {
    if ($.parent >= 0 && $.suboperindex >= 0) {
      const J = S[$.parent], I = J && J.halfW ? 2 * J.halfW : 105, O = J && J.numsuboperations > 0 ? J.numsuboperations : 1, zt = 8, H = 4, Vt = (I - 2 * zt) / O;
      $._subopW = Vt - 2 * H;
    }
    return "translate(" + $.x + " " + $.y + ")";
  }
  function Fr($) {
    const J = 2 * $.alpha / 10;
    Ct.attr("transform", (I) => {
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
      ].includes(I.type))
        if (I.parent >= 0)
          if (I.suboperindex < 0)
            I.x = S[I.parent].x, I.y = S[I.parent].y + (I.suboperindex + S[I.parent].numsuboperations + 1) * 30 - 5;
          else {
            const O = S[I.parent], zt = O && O.halfW ? 2 * O.halfW : 105, H = zt / 2, Vt = 8;
            I.y = S[I.parent].y, I.x = S[I.parent].x - H + Vt + (I.suboperindex - 0.5) * (zt - 2 * Vt) / S[I.parent].numsuboperations;
          }
        else
          I.x = mt * (0.5 + W - I.level), I.type !== "buffer" && (I.y += (1e3 - I.y) * J);
      else I.parent < 0 && (I.type !== "resource" && (I.x = mt * (0.5 + W - I.level)), I.y += (1e3 - I.y) * J);
      return Ii(I);
    }), pr();
  }
  function pr() {
    qt && qt.attr("d", function($) {
      const J = $.source, I = $.target, O = (J.x + I.x) / 2;
      return `M${J.x},${J.y} C${O},${J.y} ${O},${I.y} ${I.x},${I.y}`;
    });
  }
  function hr() {
    if (!wt) return;
    let $ = 1 / 0;
    for (const I of S) {
      let O = I.y;
      I.type === "resource" ? O = I.y - (I.halfH || 14) : (I.type === "routing" || I.type === "alternate" || I.type === "split") && I.numsuboperations && (O = I.type === "routing" ? I.y - 40 : I.y - 13), O < $ && ($ = O);
    }
    isFinite($) || ($ = 60);
    const J = $ - 40;
    wt.attr("transform", (I) => "translate(" + I.x + " " + J + ")");
  }
  function Lr($) {
    const J = M, I = Wt();
    if (!J || !I) return;
    S = [], P = [], A = {}, q = {}, B = {}, F = {}, R = 0, W = 0;
    for (const dt in z) delete z[dt];
    for (const dt in U) delete U[dt];
    const O = $ && $.rows || [];
    let zt = -1;
    const H = {};
    for (const dt of O) {
      const le = dt.operation || dt.item || dt.id;
      if (!le || le in A && dt.type !== "purchase") continue;
      const Me = parseInt(dt.realdepth) || 0;
      F[Me] = !0, Me < R && (R = Me), Me > W && (W = Me);
      let on = -1;
      dt.parentoper != null && dt.parentoper in A && (on = A[dt.parentoper]);
      let ke = "operation";
      (dt.alternate === "true" || dt.alternate === !0) && (ke = "operation_alternate"), ["alternate", "routing", "split"].includes(dt.type) ? ke = dt.type : dt.type === "purchase" ? ke = "itemsupplier" : dt.type === "distribution" && (ke = dt.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
      const Nn = dt.numsuboperations != null ? Math.abs(parseInt(dt.numsuboperations)) : 0;
      let be = -1;
      if (ke === "itemsupplier" && Array.isArray(dt.buffers)) {
        const de = dt.buffers.map((he) => he[0]).sort().join("|");
        de && de in H && (be = H[de]);
      }
      if (be < 0)
        zt += 1, be = S.push({
          id: zt,
          level: Me,
          name: le,
          operationNames: [le],
          item: dt.item || le,
          tooltip: dt.type === "purchase" ? [le.replace(" from ", ` from:
`) + " (" + (dt.priority || 1) + ")"] : [le],
          weight: 1,
          type: ke,
          parent: on,
          suboperindex: dt.suboperation != null ? parseInt(dt.suboperation) : 0,
          numsuboperations: Nn,
          halfW: 52,
          halfH: 13,
          y: 1e3 + zt,
          charge: on > -1 ? 0 : -200
        }) - 1;
      else if (ke === "itemsupplier") {
        const de = le.split(" from "), he = (de.length > 1 ? de[1] : le) + " (" + (dt.priority || 1) + ")", Ue = S[be];
        Ue.tooltip.indexOf(he) < 0 && Ue.tooltip.push(he), Ue.operationNames.indexOf(le) < 0 && Ue.operationNames.push(le);
      }
      if (A[le] = S[be].id, Array.isArray(dt.blockedby))
        for (const de of dt.blockedby)
          de && de[0] in A && P.push({ source: S[A[de[0]]], target: S[be], type: "depends" });
      if (Array.isArray(dt.blocking))
        for (const de of dt.blocking)
          de && de[0] in A && P.push({ source: S[be], target: S[A[de[0]]], type: "depends" });
      if (Array.isArray(dt.resources))
        for (const de of dt.resources) {
          const he = de && de[0];
          he && (he in q || (zt += 1, q[he] = S.push({
            id: zt,
            level: Me,
            name: he,
            weight: 1,
            type: "resource",
            parent: -1,
            suboperindex: 0,
            numsuboperations: 0,
            halfW: 34,
            halfH: 14,
            y: 900 + zt,
            charge: -200
          }) - 1), P.push({ source: S[be], target: S[q[he]], type: "load" }));
        }
      if (Array.isArray(dt.buffers))
        for (const de of dt.buffers) {
          const he = de && de[0];
          if (!he) continue;
          const Ue = de[1] > 0, an = de[2] === "infinite", Se = Ue ? Me - 0.5 : Me + 0.5;
          if (Se < R && (R = Se), Se > W && (W = Se), he in B) {
            const Tn = S[B[he]];
            Tn.level < Se && (Tn.level = Se), an && (Tn.infinite = !0), Ue ? P.push({ source: S[be], target: S[B[he]], type: "flow" }) : P.push({ source: S[B[he]], target: S[be], type: "flow" });
          } else
            zt += 1, B[he] = S.push({
              id: zt,
              level: Se,
              name: he,
              weight: 1,
              type: "buffer",
              infinite: an,
              parent: -1,
              suboperindex: 0,
              numsuboperations: 0,
              halfW: 30,
              halfH: 10,
              y: 1050,
              charge: -200
            }) - 1, Ue ? P.push({ source: S[be], target: S[B[he]], type: "flow" }) : P.push({ source: S[B[he]], target: S[be], type: "flow" });
        }
    }
    if (!S.length) return;
    let Vt = !0, Et = 50;
    for (; Vt && Et-- > 0; ) {
      Vt = !1;
      for (const dt of P) {
        if (dt.type !== "flow" && dt.type !== "depends") continue;
        const le = dt.source, Me = dt.target;
        if (dt.type === "depends" && le.parent >= 0 && le.parent === Me.parent) continue;
        let on = le.level;
        le.parent >= 0 && S[le.parent] && (on = Math.max(on, S[le.parent].level));
        let ke = Me.level;
        if (Me.parent >= 0 && S[Me.parent] && (ke = Math.max(ke, S[Me.parent].level)), on > ke) continue;
        const Nn = le.type === "buffer" || Me.type === "buffer" ? 0.5 : 1, be = ke + Nn;
        let de = le;
        le.parent >= 0 && S[le.parent] && (de = S[le.parent]), de.level < be && (de.level = be, be > W && (W = be), Vt = !0);
      }
    }
    const ie = {};
    for (const dt of S) ie[dt.level] = !0;
    const xe = Object.keys(ie).map(parseFloat).sort((dt, le) => dt - le), oe = {};
    for (let dt = 0; dt < xe.length; dt++) oe[xe[dt]] = dt * 0.5;
    for (const dt of S) dt.level = oe[dt.level];
    const Tt = {};
    for (const dt in F) {
      const le = parseFloat(dt);
      oe[le] !== void 0 && (Tt[oe[le]] = !0);
    }
    F = Tt, R = xe.length > 0 ? 0 : R, W = xe.length > 0 ? (xe.length - 1) * 0.5 : W, I.innerHTML = "", At();
    const re = Gt(), Oe = re ? re.width : I.clientWidth || 800, vn = 2e3;
    mt = Oe / (W - R + 1), mt < 500 && (mt = 500);
    for (const dt of S) dt.x = mt * (0.5 + W - dt.level);
    It = J.layout.force().charge((dt) => dt.charge || -200).linkDistance(70).size([Oe, vn]).nodes(S).links(P).start(), G = J.select(I).append("svg").attr("width", Oe).attr("height", vn).attr("preserveAspectRatio", "xMinYMin meet"), Lt = G.append("g");
    const $n = G.append("defs"), Xe = (dt, le) => {
      $n.append("marker").attr("id", dt).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", le);
    };
    Xe("path-arrow", "#475569"), Xe("path-arrow-load", "#94a3b8"), qt = Lt.selectAll("path.graphlink").data(P).enter().append("path").attr("class", (dt) => "graphlink " + dt.type).attr("fill", "none").attr(
      "stroke",
      (dt) => dt.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
    ).attr("stroke-width", (dt) => dt.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (dt) => dt.type === "load" ? "5,4" : null).attr(
      "marker-end",
      (dt) => dt.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
    ), Ct = Lt.selectAll("g.path-node").data(S).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(dt) {
      J.event && J.event.defaultPrevented || (window.location.href = `${h}/detail/input/${ct(dt)}/${window.admin_escape(dt.name)}/`);
    }).on("mouseover", function(dt) {
      Ut(dt);
    }).on("mousemove", function() {
      rt();
    }).on("mouseout", function() {
      const dt = M.event;
      dt && dt.relatedTarget && this.contains(dt.relatedTarget) || _t();
    }).call(It.drag), Ct.filter((dt) => dt.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (dt) => Jt(dt.type)), Ct.filter((dt) => dt.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (dt) => Jt(dt.type)), Ct.filter((dt) => dt.type !== "resource" && dt.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (dt) => Jt(dt.type)), Ct.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((dt) => dt.name && dt.name.length > 16 ? dt.name.slice(0, 15) + "…" : dt.name), It.on("tick", Fr), pn(), V = J.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
      tt = {
        translate: [J.event.translate[0], J.event.translate[1]],
        scale: J.event.scale
      };
      const dt = "translate(" + tt.translate + ") scale(" + tt.scale + ")";
      Lt.attr("transform", dt), X && X.attr("transform", dt);
    }), G.call(V).on("dblclick.zoom", null), He(), et(), ue(), jt();
  }
  function pn($) {
    const J = [];
    for (const O in F) J.push(parseFloat(O));
    J.sort((O, zt) => O - zt);
    const I = [];
    for (let O = 0; O < J.length; O++)
      I.push({
        level: J[O],
        x: mt * (0.5 + W - J[O]),
        y: 900,
        show_upstream: O < J.length - 1,
        show_downstream: O > 0
      });
    X = G.append("svg:g"), wt = X.selectAll("g.level-control").data(I).enter().append("svg:g").attr("class", "level-control").attr("transform", (O) => "translate(" + O.x + " " + O.y + ")"), wt.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (O) => O.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (O) => Ne(O, "upstream")).append("svg:title").text(u("Collapse/expand upstream")), wt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-horizontal").attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (O) => O.show_upstream ? null : "none").on("click", (O) => Ne(O, "upstream")), wt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (O) => O.show_upstream ? null : "none").on("click", (O) => Ne(O, "upstream")), wt.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (O) => O.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (O) => Ne(O, "downstream")).append("svg:title").text(u("Collapse/expand downstream")), wt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-horizontal").attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (O) => O.show_downstream ? null : "none").on("click", (O) => Ne(O, "downstream")), wt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (O) => O.show_downstream ? null : "none").on("click", (O) => Ne(O, "downstream")), hr();
  }
  return {
    id: "path",
    globals: { reslistfmt: it },
    mount($, J) {
      if ($ && (pt = $), J)
        try {
          Lr(J);
        } catch (I) {
          console.error("Failed to draw the supply path graph", I);
        }
    },
    update($) {
      if ($)
        try {
          Lr($);
        } catch (J) {
          console.error("Failed to draw the supply path graph", J);
        }
    },
    resize: ut,
    destroy($ = null) {
      if (Z(), Bt(), $t && (clearTimeout($t), $t = null), Ft = null, _t(), Rt(), It && It.stop(), G)
        try {
          G.remove();
        } catch {
        }
      try {
        En($ || pt);
      } catch {
      }
      Ct = null, qt = null, wt = null, X = null, G = null, Lt = null, tt = { translate: [0, 0], scale: 1 }, (!$ || $ === pt) && (pt = null);
    }
  };
}
const Tl = {
  pegging: (h) => If(h),
  path: (h) => jf(h)
};
function Hf(h) {
  return !!h && Object.prototype.hasOwnProperty.call(Tl, h);
}
function Uf(h, u) {
  const M = Tl[h];
  return M ? M(u) : null;
}
function Gf(h, u, M) {
  let S;
  if (M.entity === "material") S = "input/buffer";
  else if (M.entity === "capacity") S = "input/resource";
  else if (M.entity === "forecast") {
    const P = M.owner.substring(0, M.owner.lastIndexOf(" - "));
    return h + '<a href="' + window.url_prefix + "/detail/forecast/forecast/" + window.admin_escape(P) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
  } else M.entity === "demand" ? S = "input/demand" : S = "input/operation";
  return window.jQuery.jgrid.htmlEncode(h) + '<a href="' + window.url_prefix + "/detail/" + S + "/" + window.admin_escape(h) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
}
function Wf(h, u, M) {
  const S = window.gettext ? window.gettext("days") : "days";
  let P = 0, A = 0, q, B = [], F = [];
  if (h === void 0 || h === "" || h === null) return "";
  if (typeof h == "number")
    A = h, q = Math.sign(A);
  else
    switch (q = h.indexOf("-") > -1 ? -1 : 1, B = h.replace(/ +/g, " ").split(" "), B.length === 1 ? (F = h.split(":"), P = 0) : (F = B[1].split(":"), P = B[0] !== "" ? parseFloat(B[0]) : 0), F.length) {
      case 0:
        A = Math.abs(P) * 86400;
        break;
      case 1:
        A = Math.abs(P) * 86400 + (F[0] !== "" ? Math.abs(parseFloat(F[0])) : 0);
        break;
      case 2:
        A = Math.abs(P) * 86400 + (F[0] !== "" ? Math.abs(parseFloat(F[0])) : 0) * 60 + (F[1] !== "" ? parseFloat(F[1]) : 0);
        break;
      default:
        A = Math.abs(P) * 86400 + (F[0] !== "" ? Math.abs(parseFloat(F[0])) : 0) * 3600 + (F[1] !== "" ? parseFloat(F[1]) : 0) * 60 + (F[2] !== "" ? parseFloat(F[2]) : 0);
    }
  A = Math.abs(A), P = q < 0 ? Math.floor(A / 86400) : Math.ceil(A / 86400);
  let R = "";
  const W = q * P;
  return W <= 0 ? R = '<div class="invStatus" style="background-color: #008000">' : W > 7 ? R = '<div class="invStatus" style="background-color: #f00">' : R = '<div class="invStatus" style="background-color: rgb(255,' + Math.round((1 - W / 7) * 255) + ',0)">', R + (q * P).toString() + " " + S + "</div>";
}
function Yf(h, u, M) {
  const S = parseFloat(M.plannedquantity);
  return (isNaN(S) || parseFloat(M.quantity) - S > 0) && M.status !== "closed" && M.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(h) + "</div>" : window.grid.formatNumber(h);
}
function Vf(h, u, M) {
  const S = parseFloat(M.delay);
  return isNaN(S) || M.status === "closed" || M.status === "canceled" ? "" : S <= 0 ? 'style="background-color: #008000"' : S > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - S / 7) * 255) + ',0)"';
}
function Xf(h, u, M) {
  if (h === void 0 || h === "") return "";
  if (u.colModel.popup) return h;
  let S = "";
  const P = h.length;
  for (let A = 0; A < P; A++)
    S !== "" && (S += "&nbsp;&nbsp;"), S += '<span><span class="listdetailkey">' + window.jQuery.jgrid.htmlEncode(h[A][1]) + '</span><a href="' + window.url_prefix + "/detail/auth/group/" + h[A][0] + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="auth/group"></span></a></span>&nbsp;';
  return S;
}
function Qf(h, u, M) {
  return h ? '<a class="text-decoration-underline" href="/uploads/' + h + '" target="_blank">.' + h.split(".").pop().toLowerCase() + '&nbsp;<i class="fa fa-paperclip"></i></a>' : "";
}
function xl(h, u, M) {
  const S = M.app + "/" + M.model;
  return h + '<a href="' + window.url_prefix + "/detail/" + S + "/" + window.admin_escape(h) + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="' + S + '"></span></a>';
}
function fn(h) {
  return window.gettext ? window.gettext(h) : h;
}
function Zf(h, u, M) {
  const S = "<button class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%' onclick='cancelTask(" + M.id + ")'>" + fn("Cancel") + "</button>";
  return h === "Failed" ? "<span class='bg-danger' style='display:block; margin:-5px; line-height:32px'>" + fn("failed") + "</span>" : h === "Waiting" ? fn("waiting") + "&nbsp;&nbsp;" + S : h === "Done" ? fn("done") : h === "Canceled" ? fn("canceled") : M.cancelable === "True" || M.cancelable === !0 ? h + "&nbsp;&nbsp;" + S : h;
}
function Jf(h) {
  window.jQuery.ajax({
    url: h,
    type: "POST",
    error: window.ajaxerror || function() {
    }
  });
}
function Kf(h, u, M) {
  if (typeof h > "u" || h === null) return "";
  const S = M.id, P = "class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%'";
  return M.name === "backup" ? "<a " + P + ' href="' + window.url_prefix + "/execute/logdownload/" + S + '/">' + fn("download") + "</a>&nbsp;<a " + P + ` onclick="deletebutton('` + window.url_prefix + "/execute/logdelete/" + S + `/')">` + fn("Delete") + "</a>" : "<a " + P + ' href="' + window.url_prefix + "/execute/logfrepple/" + S + '/">' + fn("view") + "</a>";
}
function td(h) {
  const u = window.interpolate ? window.interpolate(fn("You are about to cancel task %s"), [h]) : fn("You are about to cancel task") + " " + h;
  window.confirm(u) && window.jQuery.ajax({
    url: window.url_prefix + "/execute/cancel/" + h + "/",
    type: "POST",
    success: () => window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]),
    error: (M) => {
      M.status === 401 ? window.location.reload() : window.alert(M.responseText);
    }
  });
}
function ed(h, u, M) {
  return '<a href="' + window.url_prefix + "/reportmanager/" + M.id + '/">' + h + '<span class="ps-2 fa fa-caret-right"></span></a><br>';
}
const Rl = {
  problem: () => ({ globals: { probfmt: Gf } }),
  demand: () => ({ globals: { delayfmt: Wf, plannedquantitycellattr: Yf } }),
  deliveryorder: () => ({ globals: { enddatecellattr: Vf } }),
  userlist: () => ({ globals: { grouplistformatter: Xf } }),
  commentlist: () => ({ globals: { attachment: Qf, objectfmt: xl } }),
  follower: () => ({ globals: { objectfmt: xl } }),
  execute: () => ({ globals: { status: Zf, logbutton: Kf, cancelTask: td, deletebutton: Jf } }),
  reportlist: () => ({ globals: { reportlink: ed, dont_show_related_objects_for_deletion: !0 } })
};
function nd(h) {
  return !!h && Object.prototype.hasOwnProperty.call(Rl, h);
}
function rd(h, u) {
  const M = Rl[h];
  return M ? M(u) : null;
}
const id = { class: "row mt-3" }, od = { class: "col" }, ad = { style: { position: "relative" } }, sd = {
  key: 0,
  id: "filterform"
}, ld = { class: "input-group d-inline-flex w-auto" }, ud = ["placeholder"], cd = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, fd = ["innerHTML"], dd = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, pd = { class: "col-auto d-flex ms-auto" }, hd = { key: 0 }, gd = ["href"], md = { class: "row" }, _d = {
  id: "save_undo",
  class: "col-auto"
}, yd = { class: "d-inline-block" }, vd = ["innerHTML"], wd = { class: "d-inline-block" }, bd = ["innerHTML"], xd = ["value"], Md = ["name"], kd = { class: "dropdown d-inline" }, Sd = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, Cd = {
  class: "dropdown-menu",
  id: "actionsul"
}, Ad = ["name", "onClick"], Ed = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, $d = { class: "d-inline-block" }, Nd = { class: "d-inline-block" }, Td = { class: "d-inline-block" }, Rd = { style: { "text-align": "center" } }, zd = {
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
    const M = h, S = u, P = Rr(), A = dn(null), q = _e(() => M.meta.report || {}), B = _e(() => M.meta.preferences || {}), F = _e(() => q.value.variableheight !== !1), R = _e(
      () => !!q.value.height && (!F.value || !B.value.details || B.value.details === "bottom")
    ), W = _e(() => M.meta.permissions || {}), mt = _e(() => M.meta.actions || []), G = _e(() => ae(M.meta.title || "")), Lt = _e(() => M.meta.help_url), Ct = _e(() => {
      const et = M.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(et).sort().map(
        (Gt) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${Gt}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${ae(Kt("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let qt = null, wt = null;
    const It = dn(!1);
    let V = 0, X = 0, tt = null;
    const vt = dn(null), at = _e(() => !!(vt.value && vt.value.zoom));
    function $t() {
      const et = M.search && M.search.length > 0;
      return M.origin + (et ? M.search + "&format=json" : "?format=json");
    }
    function Ft() {
      const et = M.meta.colmodel || "";
      return et.trim() ? new Function("return [" + et + "];")() : [];
    }
    function k() {
      var et;
      window.reportkey = M.meta.reportkey, Yo({
        timebuckets: M.meta.timebuckets || [],
        formatNumber: (et = window.grid) == null ? void 0 : et.formatNumber
      }), qi(M.meta), window.initialfilter = M.meta.filters || void 0, window.default_sort = M.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const Z of mt.value)
        try {
          window.actions[Z.name] = new Function(Z.function);
        } catch (Gt) {
          console.error("Invalid action function for", Z.name, Gt);
        }
      if (M.meta.report_startdate && M.meta.report_enddate) {
        const Z = (Gt) => new Date(String(Gt).replace(" ", "T"));
        window.horizonstart = Z(M.meta.report_startdate), window.horizonend = Z(M.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (q.value.isTreeView && Hf(M.meta.report_type) && (vt.value = Uf(M.meta.report_type, {
        prefix: P.prefix,
        t: Kt,
        d3: Ae,
        graph: yn
      }), vt.value && vt.value.globals && Object.assign(window, vt.value.globals)), nd(M.meta.spa_renderer)) {
        const Z = rd(M.meta.spa_renderer, {
          prefix: P.prefix,
          t: Kt
        });
        Z && Z.globals && Object.assign(window, Z.globals);
      }
    }
    function z() {
      const et = window.jQuery, Z = q.value.editable && W.value.haschangeperm, Gt = q.value.editable && q.value.multiselect && !M.meta.is_popup && W.value.hasaddperm, yt = {
        url: $t(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(ut) {
          try {
            ut && P.menuVersion != null && ut.setRequestHeader("X-Menu-Version", String(P.menuVersion));
          } catch {
          }
        },
        colModel: Ft(),
        rowNum: M.meta.pagesize,
        rowList: [
          `${M.meta.pagesize}:${M.meta.pagesize}`,
          `${5 * M.meta.pagesize}:${5 * M.meta.pagesize}`,
          `${10 * M.meta.pagesize}:${10 * M.meta.pagesize}`,
          `9999999:${Kt("All")}`
        ],
        autoencode: !0,
        pager: q.value.isTreeView ? null : "#gridpager",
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
          q.value.isTreeView && window.gantt && window.gantt.redraw && window.gantt.redraw(), window.grid.saveColumnConfiguration();
        },
        scrollRows: !0,
        onSortCol: () => window.grid.saveColumnConfiguration(),
        onPaging: (ut) => window.grid.saveColumnConfiguration(ut),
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
            for (const Bt of window.gridTooltipList)
              Bt && typeof Bt.dispose == "function" && Bt.dispose();
          window.gridTooltipList = [];
          for (const Bt of document.querySelectorAll("#grid td"))
            !Bt.hasAttribute("data-bs-toggle") && Bt.scrollWidth > Bt.clientWidth && (Bt.setAttribute("data-bs-toggle", "tooltip"), Bt.setAttribute("data-bs-title", Bt.textContent), Bt.setAttribute("data-bs-placement", "left"));
          const ut = document.querySelectorAll('#grid [data-bs-toggle="tooltip"]');
          window.gridTooltipList = [...ut].map(
            (Bt) => new window.bootstrap.Tooltip(Bt, {
              container: "body",
              trigger: "hover",
              delay: Bt.hasAttribute("data-bs-delay") ? JSON.parse(Bt.getAttribute("data-bs-delay")) : {
                show: 500,
                hide: 1e3
              }
            })
          );
        },
        loadError: function(ut) {
          if (ut.status === 401) {
            window.location.reload();
            return;
          }
          ut.status === 200 ? (et("#curerror").html(Kt("Warning: no data found")), et("#grid").clearGridData()) : et("#curerror").html(Kt("Error") + ":&nbsp;" + ut.status + "&nbsp;" + ut.statusText);
        },
        loadComplete: function(ut) {
          try {
            ut && ut.meta && P.setReportMeta(M.origin, ut.meta);
          } catch {
          }
          try {
            ut && ut.preferences && (P.preferences = { ...P.preferences || {}, [M.meta.reportkey]: ut.preferences }, qi({ preferences: ut.preferences, favorites: ut.preferences.favorites || {} }));
          } catch {
          }
          try {
            P.syncMenu && P.syncMenu(ut);
          } catch {
          }
          M.meta.message_when_empty && (et("#grid_empty_message").remove(), ut.records === 0 && et(this).getGridParam("postData").filters === void 0 && et(this).parent().append(
            `<div id="grid_empty_message" style="text-align:center; margin-top:5em">${M.meta.message_when_empty}</div>`
          )), et("#curerror").html(""), vt.value && $l(vt.value, ut), window.upload.restoreSelection(), S("grid-data", ut || null);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (ut) => {
              const Bt = ut.item[ut.cmName];
              return Bt == null || Bt === "";
            }
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (ut) => {
              const Bt = ut.item[ut.cmName];
              return Bt == null || Bt === "";
            }
          },
          isnull: {
            operand: "is null",
            text: "is null",
            filter: (ut) => {
              const Bt = ut.item[ut.cmName];
              return Bt == null || Bt === "";
            }
          }
        },
        height: q.value.height && (!F.value || !B.value.details || B.value.details === "bottom") ? B.value.height ? Math.max(150, B.value.height) : q.value.height : Math.max(150, et(window).height() - et("#grid").offset().top - (q.value.heightmargin || 85))
      };
      M.meta.is_popup ? yt.onSelectRow = window.grid.setSelectedRow : Z ? (yt.cellEdit = !0, yt.cellsubmit = "clientArray", yt.editurl = M.origin, yt.afterEditCell = window.grid.afterEditCell, yt.beforeSaveCell = window.upload.select) : (yt.onSelectRow = null, yt.singleSelectClickMode = "toggle", yt.multiselect = !1), Gt && (yt.multiselect = !0, yt.multiboxonly = !1, yt.noCellSelection = !0, yt.onSelectRow = function() {
        const ut = et(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(ut.length), S("row-selected", ut);
      }, yt.onSelectAll = function(ut, Bt) {
        S("row-selected", Bt ? ut || [] : []);
      }, yt.formatCell = function(ut, Bt, ue, ye, ge) {
        return window.editrow = ye, window.editcol = ge, ue;
      }, yt.beforeSelectRow = U), M.meta.filters && (yt.postData = { filters: JSON.stringify(M.meta.filters) }), q.value.isTreeView && Object.assign(yt, {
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
      }), et("#grid").jqGrid(yt), q.value.frozenColumns > 0 && et("#grid").jqGrid("setFrozenColumns"), q.value.multiselect && !M.meta.is_popup && et("#cb_grid.cbox").click(window.grid.markAllRows), Z && et("th").bindFirst("click", window.upload.validateSort);
      const jt = et("#curfilter");
      window.grid.getFilterGroup(et("#grid"), window.initialfilter, !0, jt);
    }
    function U(et, Z) {
      const Gt = window.jQuery(this), yt = this.rows, jt = Gt.jqGrid("getGridParam", "selrow");
      if (!Z.shiftKey && !Z.ctrlKey && !Z.target.matches('[type="checkbox"]') && Gt.jqGrid("resetSelection"), !Z.shiftKey || !jt) return !0;
      const ut = yt.namedItem(jt), Bt = yt.namedItem(et), ue = Gt.jqGrid("getGridParam", "selarrrow"), ye = ut.rowIndex, ge = Bt.rowIndex;
      for (let Be = Math.min(ye, ge); Be <= Math.max(ye, ge); Be++)
        Be !== Bt.rowIndex ? window.jQuery.inArray(yt[Be].id, ue) < 0 && Gt.jqGrid("setSelection", yt[Be].id, !1) : window.jQuery.inArray(yt[Be].id, ue) >= 0 && Gt.jqGrid("setSelection", yt[Be].id, !1);
      return !0;
    }
    function j() {
      window.upload.save(M.saveCallback || void 0);
    }
    function pt() {
      window.upload.undo();
    }
    function At(et) {
      window.jQuery("#actions").val(et), window.jQuery("#actions1 span").text(et), window.grid.runAction(et);
    }
    function Wt() {
      window.grid.showCopy();
    }
    function St() {
      window.grid.showUpdate(M.origin);
    }
    function Jt() {
      window.grid.showDelete(M.origin);
    }
    function it() {
      P.showTimeBuckets();
    }
    function ct() {
      window.grid.showExport(!0, M.meta.scenario_permissions);
    }
    function ft() {
      window.grid.showCustomize(!1);
    }
    function st() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(0.5);
    }
    function Nt() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function Ht() {
      window.import_show("", void 0, !0);
    }
    function te() {
      window.grid.resetFilter();
    }
    function Ut() {
      window.grid.showFilter();
    }
    function rt(et) {
      window.grid.showFieldList(et.target);
    }
    function _t(et) {
      window.grid.keyDownSearch(et);
    }
    function ht() {
      const et = M.meta.model;
      et && (window.location.href = `${P.prefix}/data/${et.app_label}/${et.model_name}/add/`);
    }
    function bt() {
      const et = window.jQuery, Z = document.getElementById("content-main");
      Z && (qt = new ResizeObserver(() => {
        et("#grid").setGridWidth(et("#content-main").width());
      }), qt.observe(Z), wt = () => {
        let Gt = et(window).height() - et("#grid").offset().top - 63;
        Gt < 150 && (Gt = 150), et("#grid").setGridWidth(et("#content-main").width()), q.value.height || et("#grid").setGridHeight(Gt);
      }, et(window).bind("resize", wt));
    }
    function Rt(et) {
      if (R.value) {
        It.value = !0, V = et.clientY, tt = document.getElementById("content-main"), X = tt ? tt.getBoundingClientRect().height : 0;
        try {
          et.target.setPointerCapture(et.pointerId);
        } catch {
        }
      }
    }
    function Yt(et) {
      var yt;
      if (!It.value || !tt) return;
      const Z = Math.max(150, X + (et.clientY - V));
      tt.style.height = Z + "px";
      const Gt = (yt = window.jQuery) == null ? void 0 : yt.call(window, "#grid");
      Gt && typeof Gt.setGridHeight == "function" && Gt.setGridHeight(Z - 52);
    }
    function xt() {
      var et, Z;
      if (It.value) {
        It.value = !1, tt = null;
        try {
          (Z = (et = window.grid) == null ? void 0 : et.saveColumnConfiguration) == null || Z.call(et);
        } catch {
        }
      }
    }
    function ee() {
      if (!W.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable()) return;
      const et = window.jQuery;
      et("#content-main").on("dragover", function(Z) {
        if (Z.originalEvent.dataTransfer.types)
          for (const Gt of Z.originalEvent.dataTransfer.types)
            Gt === "Files" && (et("#content-main").addClass("dropfile"), Z.stopPropagation(), Z.preventDefault());
      }).on("dragleave", function(Z) {
        et("#content-main").removeClass("dropfile"), Z.stopPropagation(), Z.preventDefault();
      }).on("drop", function(Z) {
        Z.originalEvent.dataTransfer.files.length > 0 && (window.import_show("", void 0, !0, void 0, Z.originalEvent.dataTransfer.files), Z.preventDefault());
      });
    }
    return Xo(async () => {
      if (await Nr(), k(), z(), vt.value && vt.value.init && vt.value.init(), vt.value && A.value)
        try {
          Jo(vt.value, A.value);
        } catch {
        }
      bt(), ee(), window.addEventListener("pointermove", Yt), window.addEventListener("pointerup", xt), S("grid-ready");
    }), Di(() => {
      const et = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const Z of window.gridTooltipList)
          Z && typeof Z.dispose == "function" && Z.dispose();
        window.gridTooltipList = [];
      }
      try {
        Ko(vt.value, A.value);
      } catch {
      }
      vt.value = null, qt && (qt.disconnect(), qt = null), window.removeEventListener("pointermove", Yt), window.removeEventListener("pointerup", xt), wt && (et(window).unbind("resize", wt), wt = null);
      try {
        et("#grid").data("jqGrid") && et("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (et, Z) => {
      const Gt = Sl("tooltip");
      return Xt(), Zt("div", {
        ref_key: "rootEl",
        ref: A
      }, [
        Dt("div", id, [
          Dt("div", od, [
            Dt("h1", ad, [
              rn(je(G.value), 1),
              Dt("small", null, [
                Z[3] || (Z[3] = rn("  ", -1)),
                q.value.filterable ? (Xt(), Zt("span", sd, [
                  Z[1] || (Z[1] = Dt("span", { id: "curfilter" }, null, -1)),
                  Z[2] || (Z[2] = rn("   ", -1)),
                  Dt("div", ld, [
                    Dt("input", {
                      id: "addsearch",
                      class: "form-control ps-2 pe-2",
                      placeholder: kt(Kt)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: rt,
                      onKeydown: _t
                    }, null, 40, ud),
                    pe((Xt(), Zt("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: Ut
                    }, [...Z[0] || (Z[0] = [
                      Dt("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [Gt, kt(Kt)("Filter editor")]
                    ]),
                    pe((Xt(), Zt("span", cd, [
                      Dt("span", { innerHTML: Ct.value }, null, 8, fd)
                    ])), [
                      [Gt, kt(ae)(kt(Kt)("Bookmark your favorite report configurations"))]
                    ])
                  ]),
                  pe((Xt(), Zt("div", dd, [
                    Dt("div", null, [
                      Dt("i", {
                        id: "resetfilter",
                        onClick: te,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [Gt, kt(ae)(kt(Kt)("clear filters"))]
                  ])
                ])) : we("", !0),
                Z[4] || (Z[4] = rn("   ", -1)),
                Z[5] || (Z[5] = Dt("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          Dt("div", pd, [
            Lt.value ? (Xt(), Zt("h1", hd, [
              pe((Xt(), Zt("a", {
                class: "ms-1",
                href: "/static/doc/" + Lt.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...Z[6] || (Z[6] = [
                Dt("span", { class: "fa fa-question" }, null, -1)
              ])], 8, gd)), [
                [Gt, kt(ae)(kt(Kt)("help"))]
              ])
            ])) : we("", !0)
          ])
        ]),
        Dt("div", md, [
          Dt("div", _d, [
            !q.value.is_popup && q.value.editable && W.value.haschangeperm ? (Xt(), Zt(Wn, { key: 0 }, [
              pe((Xt(), Zt("span", yd, [
                Dt("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: j,
                  innerHTML: kt(ae)(kt(Kt)("Save"))
                }, null, 8, vd)
              ])), [
                [Gt, kt(ae)(kt(Kt)("save changes"))]
              ]),
              pe((Xt(), Zt("span", wd, [
                Dt("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: pt,
                  innerHTML: kt(ae)(kt(Kt)("Undo"))
                }, null, 8, bd)
              ])), [
                [Gt, kt(ae)(kt(Kt)("undo changes"))]
              ]),
              mt.value.length ? (Xt(), Zt(Wn, { key: 0 }, [
                mt.value.length === 1 ? (Xt(), Zt(Wn, { key: 0 }, [
                  Dt("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: mt.value[0].name
                  }, null, 8, xd),
                  Dt("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "actions1",
                    name: mt.value[0].name
                  }, je(kt(ae)(mt.value[0].label)), 9, Md)
                ], 64)) : (Xt(), Zt(Wn, { key: 1 }, [
                  Z[7] || (Z[7] = Dt("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  Dt("div", kd, [
                    Dt("button", Sd, [
                      Dt("span", null, je(kt(ae)(kt(Kt)("select action"))), 1)
                    ]),
                    Dt("ul", Cd, [
                      (Xt(!0), Zt(Wn, null, kf(mt.value, (yt) => (Xt(), Zt("li", {
                        key: yt.name
                      }, [
                        Dt("a", {
                          class: "dropdown-item",
                          name: yt.name,
                          onClick: Qo((jt) => At(yt.name), ["prevent"])
                        }, je(kt(ae)(yt.label)), 9, Ad)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : we("", !0)
            ], 64)) : we("", !0)
          ]),
          Dt("div", Ed, [
            W.value.hasaddperm ? pe((Xt(), Zt("button", {
              key: 0,
              class: "btn btn-sm btn-primary me-1",
              onClick: ht,
              "data-bs-placement": "top"
            }, [...Z[8] || (Z[8] = [
              Dt("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [Gt, kt(Kt)("Create new object")]
            ]) : we("", !0),
            pe((Xt(), Zt("span", $d, [
              W.value.hasaddperm && !q.value.is_popup && q.value.canDuplicate ? (Xt(), Zt("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "copy_selected",
                onClick: Wt,
                "data-bs-placement": "top"
              }, [...Z[9] || (Z[9] = [
                Dt("span", { class: "fa fa-copy" }, null, -1)
              ])])) : we("", !0)
            ])), [
              [Gt, kt(ae)(kt(Kt)("Copy selected objects"))]
            ]),
            pe((Xt(), Zt("span", Nd, [
              W.value.haschangeperm && !q.value.is_popup ? (Xt(), Zt("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                id: "edit_selected",
                disabled: "",
                onClick: St,
                "data-bs-placement": "top"
              }, [...Z[10] || (Z[10] = [
                Dt("span", { class: "fa fa-edit" }, null, -1)
              ])])) : we("", !0)
            ])), [
              [Gt, kt(Kt)("Update objects")]
            ]),
            pe((Xt(), Zt("span", Td, [
              W.value.hasdeleteperm && !q.value.is_popup ? (Xt(), Zt("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                id: "delete_selected",
                disabled: "",
                "data-bs-placement": "top",
                onClick: Jt
              }, [...Z[11] || (Z[11] = [
                Dt("span", { class: "fa fa-minus" }, null, -1)
              ])])) : we("", !0)
            ])), [
              [Gt, kt(ae)(kt(Kt)("Delete selected objects"))]
            ]),
            q.value.hasTimeBuckets ? pe((Xt(), Zt("button", {
              key: 1,
              class: "btn btn-sm btn-primary me-1",
              onClick: it,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...Z[12] || (Z[12] = [
              Dt("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [Gt, kt(ae)(kt(Kt)("set time horizon"))]
            ]) : we("", !0),
            W.value.hasaddperm ? pe((Xt(), Zt("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: Ht
            }, [...Z[13] || (Z[13] = [
              Dt("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [Gt, kt(ae)(kt(Kt)("Import CSV or Excel file"))]
            ]) : we("", !0),
            pe((Xt(), Zt("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: ct,
              "data-bs-placement": "top"
            }, [...Z[14] || (Z[14] = [
              Dt("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [Gt, kt(ae)(kt(Kt)("export as CSV or Excel file"))]
            ]),
            pe((Xt(), Zt("button", {
              id: "customize",
              class: "btn btn-sm btn-primary me-1",
              onClick: ft,
              "data-bs-placement": "top"
            }, [...Z[15] || (Z[15] = [
              Dt("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [Gt, kt(ae)(kt(Kt)("customize"))]
            ]),
            at.value ? (Xt(), Zt(Wn, { key: 3 }, [
              pe((Xt(), Zt("button", {
                id: "zoomin",
                class: "btn btn-sm btn-primary me-1",
                onClick: st,
                "data-bs-placement": "top"
              }, [...Z[16] || (Z[16] = [
                Dt("span", { class: "fa fa-search-plus" }, null, -1)
              ])])), [
                [Gt, kt(ae)(kt(Kt)("zoom in"))]
              ]),
              pe((Xt(), Zt("button", {
                id: "zoomout",
                class: "btn btn-sm btn-primary me-1",
                onClick: Nt,
                "data-bs-placement": "top"
              }, [...Z[17] || (Z[17] = [
                Dt("span", { class: "fa fa-search-minus" }, null, -1)
              ])])), [
                [Gt, kt(ae)(kt(Kt)("zoom out"))]
              ])
            ], 64)) : we("", !0)
          ])
        ]),
        Cl(et.$slots, "before-table"),
        Z[18] || (Z[18] = Dt("div", {
          class: "row",
          id: "main-row",
          style: { "text-align": "center" }
        }, [
          Dt("div", {
            id: "content-main",
            class: "col",
            style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
          }, [
            Dt("table", {
              id: "grid",
              class: "table table-striped",
              style: { "background-color": "white" }
            }),
            Dt("div", { id: "gridpager" })
          ])
        ], -1)),
        Dt("div", Rd, [
          Dt("span", {
            id: "resize-handle",
            class: "fa fa-bars handle",
            style: Al({ display: R.value ? "inline-block" : "none", touchAction: "none", cursor: "ns-resize" }),
            onPointerdown: Rt
          }, null, 36)
        ])
      ], 512);
    };
  }
}, ze = {
  inventory: "var(--frepple-color-inventory, #8BBA00)",
  safetystock: "var(--frepple-color-safetystock, #FF0000)",
  consumed: "var(--frepple-color-consumed, #F6BD0F)",
  consumedConfirmed: "var(--frepple-color-consumed-confirmed, #7B5E08)",
  produced: "var(--frepple-color-produced, #2B95EC)",
  producedConfirmed: "var(--frepple-color-produced-confirmed, #113C5E)",
  backlog: "var(--frepple-color-backlog, #000000)"
};
function Od({ prefix: h = "", t: u = (P) => P, d3: M = null, graph: S = null } = {}) {
  const P = {}, A = {};
  let q = [], B = null, F = [], R = [];
  function W(k, z, U) {
    F = k || [], R = z || [], q = U || [];
    for (const j in P) delete P[j];
    for (const j in A) delete A[j];
    for (let j = 0; j < F.length; j++)
      P[j] = F[j].key, A[F[j].key] = j;
  }
  const mt = (k) => window.grid.formatNumber(k), G = (k) => window.admin_escape(k);
  function Lt(k, z, U) {
    return `${h}/data/input/operationplanmaterial/buffer/${G(k.buffer)}/?flowdate__gte=${z.colModel.startdate}&flowdate__lt=${z.colModel.enddate}` + (U ? `&${U}` : "") + "&noautofilter";
  }
  function Ct(k) {
    return k.batch === void 0 || k.batch === "" ? "" : "&batch=" + G(k.batch);
  }
  const qt = {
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
  function wt(k, z, U) {
    if (k === "consumedSO" || k === "consumedFcst") {
      const j = k === "consumedSO";
      return `${h}/data/input/deliveryorder/consumed/${G(z.item)}/${G(z.location)}/${U.colModel.startdate}/${U.colModel.enddate}/?noautofilter${Ct(z)}&orders=${j ? "True" : "False"}`;
    }
    if (k.startsWith("work_in_progress_mo")) {
      let j = "";
      return k === "work_in_progress_mo_confirmed" ? j = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : k === "work_in_progress_mo_proposed" && (j = "&operationplan__status=proposed&noautofilter"), `${h}/data/input/manufacturingorder/operationplanmaterial/${G(z.item)}/${G(z.location)}/${U.colModel.enddate}/?noautofilter${Ct(z)}${j}`;
    }
    if (k.startsWith("on_order_po") || k === "proposed_ordering") {
      if (k === "proposed_ordering")
        return `${h}/data/input/purchaseorder/?noautofilter&item=${G(z.item)}&location=${G(z.location)}&startdate__lt=${U.colModel.enddate}&startdate__gte=${U.colModel.startdate}&status=proposed${Ct(z)}`;
      let j = "";
      return k === "on_order_po_confirmed" ? j = "&operationplan__status__in=confirmed,approved,completed" : k === "on_order_po_proposed" && (j = "&operationplan__status=proposed"), `${h}/data/input/purchaseorder/operationplanmaterial/${G(z.item)}/${G(z.location)}/${U.colModel.enddate}/?noautofilter${Ct(z)}${j}`;
    }
    if (k.startsWith("in_transit_do")) {
      let j = "";
      return k === "in_transit_do_confirmed" ? j = "&operationplan__status__in=confirmed,approved,completed" : k === "in_transit_do_proposed" && (j = "&operationplan__status=proposed"), `${h}/data/input/distributionorder/operationplanmaterial/${G(z.item)}/${G(z.location)}/${U.colModel.enddate}/?noautofilter${Ct(z)}${j}`;
    }
    if (k === "open_orders" || k === "total_demand") {
      const j = k === "open_orders" ? "due__" : "demand__due__", pt = U.colModel.startdate;
      return `${h}/data/input/demand/?noautofilter&item=${G(z.item)}&location=${G(z.location)}&${j}gte=${pt}&${j}${U.colModel.enddate ? "lt" : "lte"}=${U.colModel.enddate}${Ct(z)}`;
    }
    if (k === "net_forecast")
      return `${h}/forecast/?noautofilter&item=${G(z.item)}&location=${G(z.location)}`;
    if (k === "order_backlog" || k === "forecast_backlog" || k === "total_backlog") {
      const j = k === "forecast_backlog" ? "orders=False&" : "";
      return `${h}/data/input/deliveryorder/?noautofilter&item=${G(z.item)}&location=${G(z.location)}&${j}duedate__lt=${U.colModel.enddate}&enddate__gte=${U.colModel.enddate}${Ct(z)}`;
    }
    return qt[k] ? Lt(z, U, qt[k]) : null;
  }
  function It(k, z, U) {
    const j = k[A.startoh], pt = k[A.safetystock];
    let At;
    j < 0 && !z.colModel.history ? At = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : j >= pt || pt === 0 || z.colModel.history ? At = "<div>" : At = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(j / pt * 165) + ",0,0.2) 40%, rgba(255," + Math.round(j / pt * 165) + ',0,0.2) 60%, white 100%)">';
    for (const Wt in R) {
      const St = P[R[Wt]];
      switch (St) {
        case "startohdoc":
          z.colModel.history || (At += k[R[Wt]]), At += "<br>";
          break;
        case "startoh":
          k[R[Wt]] !== null && (j < 0 || !(j >= pt || pt === 0) ? At += '<span style="color: red; font-weight: bold">' + mt(k[R[Wt]]) + "</span>" : At += mt(k[R[Wt]])), At += "<br>";
          break;
        case "safetystock":
          k[R[Wt]] !== null && (At += mt(k[R[Wt]])), At += "<br>";
          break;
        case "color":
          z.colModel.history ? At += "<br>" : k[A.color] !== 0 ? At += mt(
            U.is_ip_buffer === "True" ? k[A.color] : Math.abs(k[A.color])
          ) + (U.is_ip_buffer === "True" ? " %" : " days " + (k[A.color] < 0 ? "early" : "late")) + "<br>" : At += "0" + (U.is_ip_buffer === "True" ? " %" : "") + "<br>";
          break;
        default: {
          const Jt = F[R[Wt]];
          if (z.colModel.history) {
            At += "<br>";
            break;
          }
          if (Jt && Jt.hidden) {
            At += "<br>";
            break;
          }
          const it = k[A[St]];
          if (it !== 0 && it !== null && it !== void 0) {
            const ct = wt(St, U, z);
            At += mt(it) + (ct ? V(ct) : "") + "<br>";
          } else At += "0<br>";
        }
      }
    }
    return At += "</div>", At;
  }
  function V(k) {
    return `&nbsp;<a href="${k}"><span class='context cross fa fa-caret-right'></span></a>`;
  }
  function X(k, z = null) {
    z && (B = z);
    const U = z || B, j = M;
    if (!j) return;
    const pt = S;
    window.jQuery("#curerror").html("");
    const At = ur(U), Wt = !!At, St = Wt ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, Jt = Wt ? At : null, it = Wt ? cr(At, "#graph", "#graph") : { width: Yn(U, "#grid_graph"), height: 80 }, ct = Math.max(it.width - St.left - St.right, 0), ft = it.height - St.top - St.bottom, st = /* @__PURE__ */ new Set();
    for (const ht of R) st.add(F[ht].key);
    const Nt = [];
    let Ht = 0;
    for (const ht in q)
      Nt.push(q[ht].name), Ht = Math.max(q[ht].name.length, Ht);
    const te = j.scale.ordinal().domain(Nt).rangeRoundBands([0, ct], 0), Ut = te.rangeBand();
    !Wt && pt && pt.header && pt.header(St.left, te);
    const rt = j.scale.linear().rangeRound([ft, 0]);
    (Wt ? [Jt] : fr({ hostEl: U, singleEl: At, single: Wt })).forEach((ht, bt) => {
      window.jQuery(ht).html("");
      const Rt = j.select(ht).append("svg").attr("class", "graphcell").attr("width", ct + St.left + St.right).attr("height", ft + St.top + St.bottom).append("g").attr("transform", "translate(" + St.left + "," + St.top + ")");
      let Yt = 0, xt = 0;
      const ee = [];
      for (const yt in q) {
        const jt = k.rows[bt][q[yt].name];
        ee.push({
          buffer: k.rows[bt].buffer,
          bucket: yt,
          startinv: jt[A.startoh],
          startohdoc: jt[A.startohdoc],
          safetystock: jt[A.safetystock],
          consumed: jt[A.consumed],
          consumed_proposed: jt[A.consumed_proposed],
          consumed_confirmed: jt[A.consumed_confirmed],
          consumedMO: jt[A.consumedMO],
          consumedDO: jt[A.consumedDO],
          consumedMO_confirmed: jt[A.consumedMO_confirmed],
          consumedMO_proposed: jt[A.consumedMO_proposed],
          consumedDO_confirmed: jt[A.consumedDO_confirmed],
          consumedDO_proposed: jt[A.consumedDO_proposed],
          consumedSO: jt[A.consumedSO],
          consumedFcst: jt[A.consumedFcst],
          produced: jt[A.produced],
          produced_confirmed: jt[A.produced_confirmed],
          produced_proposed: jt[A.produced_proposed],
          producedMO: jt[A.producedMO],
          producedDO: jt[A.producedDO],
          producedPO: jt[A.producedPO],
          producedMO_proposed: jt[A.producedMO_proposed],
          producedDO_proposed: jt[A.producedDO_proposed],
          producedPO_proposed: jt[A.producedPO_proposed],
          producedMO_confirmed: jt[A.producedMO_confirmed],
          producedDO_confirmed: jt[A.producedDO_confirmed],
          producedPO_confirmed: jt[A.producedPO_confirmed],
          endinv: jt[A.endoh],
          total_in_progress: jt[A.total_in_progress],
          work_in_progress_mo: jt[A.work_in_progress_mo],
          on_order_po: jt[A.on_order_po],
          in_transit_do: jt[A.in_transit_do],
          total_demand: jt[A.total_demand],
          total_backlog: jt[A.total_backlog],
          reasons: jt[A.reasons]
        });
        for (const ut of R) {
          const Bt = P[ut];
          if (Bt === "startoh" || Bt === "safetystock" || Bt === "consumed" || Bt === "produced" || Bt === "endoh" || Bt === "total_backlog") {
            const ue = jt[ut];
            ue < xt && (xt = ue), ue > Yt && (Yt = ue);
          }
        }
      }
      rt.domain([xt, Yt]);
      const et = rt(0);
      let Z;
      Rt.selectAll("g").data(ee).enter().append("g").attr("transform", (yt) => "translate(" + te(q[yt.bucket].name) + ",0)").each(function(yt) {
        const jt = j.select(this);
        if (yt.produced > 0 && st.has("produced")) {
          Z = rt(yt.produced);
          const ut = rt(yt.produced_confirmed);
          yt.produced_confirmed > 0 && jt.append("rect").attr("width", Ut / 2).attr("height", et - ut).attr("x", Ut / 2).attr("y", ut).style("fill", ze.producedConfirmed), yt.produced_proposed > 0 && jt.append("rect").attr("width", Ut / 2).attr("height", ut - Z).attr("x", Ut / 2).attr("y", Z).style("fill", ze.produced);
        }
        if (yt.consumed > 0 && st.has("consumed")) {
          Z = rt(yt.consumed);
          const ut = rt(yt.consumed_confirmed);
          yt.consumed_confirmed > 0 && jt.append("rect").attr("width", Ut / 2).attr("height", et - ut).attr("y", ut).style("fill", ze.consumedConfirmed), yt.consumed_proposed > 0 && jt.append("rect").attr("width", Ut / 2).attr("height", ut - Z).attr("y", Z).style("fill", ze.consumed);
        }
        jt.append("rect").attr("height", ft).attr("width", Ut).attr(
          "fill-opacity",
          (ut) => ut.startinv >= 0 && (ut.startinv >= ut.safetystock || ut.safetystock === 0) ? 0 : 0.2
        ).attr("fill", (ut) => ut.startinv < 0 ? "url(#gradient_0)" : ut.startinv >= ut.safetystock || ut.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(ut) {
          j.event.defaultPrevented || ut.produced === 0 && ut.consumed === 0 || (window.location = `${h}/data/input/operationplanmaterial/buffer/${G(ut.buffer)}/?noautofilter&flowdate__gte=${q[ut.bucket].startdate}&flowdate__lt=${q[ut.bucket].enddate}`, j.event.stopPropagation());
        }).on("mouseenter", function(ut) {
          const Bt = vt(ut, q[ut.bucket]);
          pt && pt.showTooltip && pt.showTooltip(Bt);
        }).on("mouseleave", () => pt && pt.hideTooltip()).on("mousemove", () => pt && pt.moveTooltip());
      }), tt(Rt, ee, st, "total_backlog", "total_backlog", ze.backlog, te, rt, Ut), tt(Rt, ee, st, "safetystock", "safetystock", ze.safetystock, te, rt, Ut), st.has("startoh") ? tt(Rt, ee, st, "startoh", "startinv", ze.inventory, te, rt, Ut) : st.has("endoh") && tt(Rt, ee, st, "endoh", "endinv", ze.inventory, te, rt, Ut);
      const Gt = j.svg.axis().scale(rt).orient("left").tickFormat(j.format("s"));
      if (!Wt && pt && pt.miniAxis)
        Rt.append("g").attr("class", "miniaxis").call(pt.miniAxis.bind(Gt));
      else {
        Rt.append("g").attr("class", "y axis").call(Gt), xt < 0 && Yt > 0 && Rt.append("line").attr("x1", 0).attr("x2", ct).attr("y1", rt(0)).attr("y2", rt(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
        const yt = Math.ceil(q.length / ct * Ht * 10) || 1, jt = [];
        for (const ge in q) ge % yt === 0 && jt.push(q[ge].name);
        const ut = j.svg.axis().scale(te).tickValues(jt).orient("bottom");
        Rt.append("g").attr("class", "x axis").attr("transform", "translate(0," + ft + ")").call(ut);
        const Bt = [];
        R.includes(parseInt(A.startoh)) ? Bt.push([u("start inventory"), ze.inventory]) : R.includes(parseInt(A.endoh)) && Bt.push([u("end inventory"), ze.inventory]), R.includes(parseInt(A.safetystock)) && Bt.push([u("safety stock"), ze.safetystock]), Bt.push([u("consumed"), ze.consumed]), Bt.push([u("consumed confirmed"), ze.consumedConfirmed]), Bt.push([u("produced"), ze.produced]), Bt.push([u("produced confirmed"), ze.producedConfirmed]), R.includes(parseInt(A.total_backlog)) && Bt.push([u("total backlog"), ze.backlog]);
        const ue = Rt.append("g");
        let ye = 0;
        for (const ge of Bt)
          ue.append("rect").attr("x", ct + 82).attr("width", 18).attr("height", 18).style("fill", ge[1]).attr("transform", "translate(0," + (ye * 20 + 10) + ")"), ue.append("text").attr("x", ct + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(ge[0]).attr("transform", "translate(0," + (ye * 20 + 10) + ")"), ++ye;
      }
    });
  }
  function tt(k, z, U, j, pt, At, Wt, St, Jt) {
    if (!U.has(j)) return;
    const it = M;
    if (!it) return;
    const ct = it.svg.line().x((ft) => Wt(q[ft.bucket].name) + Jt / 2).y((ft) => St(ft[pt]));
    k.append("svg:path").attr("class", "graphline").attr("stroke", At).attr("d", ct(z));
  }
  function vt(k, z) {
    const U = mt;
    if (z.history)
      return '<div style="text-align:center; font-style:italic">' + u("Archived") + " " + z.name + "</div><table><tr><td>" + u("start inventory") + '</td><td class="text-end">' + U(k.startinv) + "</td></tr><tr><td>" + u("safety stock") + '</td><td class="text-end">' + U(k.safetystock) + "</td></tr></table>";
    let j = '<div style="text-align:center; font-weight:bold">' + z.name + "</div><table><tr><td>" + u("start inventory days of cover") + '</td><td class="text-end">' + k.startohdoc + " " + u("days") + "</td></tr><tr><td>" + u("start inventory") + '</td><td class="text-end">' + U(k.startinv);
    const pt = [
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
    for (const [At, Wt, St] of pt)
      Wt && (j += `</td></tr><tr><td>${u(At)}</td><td class="text-end">${St} ${U(Wt)}`);
    if (j += "</td></tr><tr><td>" + u("end inventory") + '</td><td class="text-end">= ' + U(k.startinv + k.produced - k.consumed), k.safetystock && (j += "</td></tr><tr><td>" + u("safety stock") + '</td><td class="text-end">' + U(k.safetystock)), k.total_in_progress && (j += "</td></tr><tr><td>" + u("total in progress") + '</td><td class="text-end">' + U(k.total_in_progress)), k.work_in_progress_mo && (j += "</td></tr><tr><td>" + u("work in progress MO") + '</td><td class="text-end">' + U(k.work_in_progress_mo)), k.on_order_po && (j += "</td></tr><tr><td>" + u("on order PO") + '</td><td class="text-end">' + U(k.on_order_po)), k.in_transit_do && (j += "</td></tr><tr><td>" + u("in transit DO") + '</td><td class="text-end">' + U(k.in_transit_do)), k.total_demand && (j += "</td></tr><tr><td>" + u("total demand") + '</td><td class="text-end">' + U(k.total_demand)), k.total_backlog && (j += "</td></tr><tr><td>" + u("total backlog") + '</td><td class="text-end">' + U(k.total_backlog)), j += "</td></tr></table>", k.reasons) {
      j += '<div style="text-align:center; font-weight:bold">' + u("constraints") + '</div><table style="white-space:nowrap">';
      for (const At of k.reasons) j += "<tr><td>" + At[0] + "</td><td>" + At[1] + "</td></tr>";
      j += "</table>";
    }
    return j;
  }
  function at(k, z) {
    B = k || null, z && X(z, k);
  }
  function $t(k) {
    k && X(k, B);
  }
  function Ft(k) {
    try {
      En(k || B);
    } catch {
    }
    B = null;
  }
  return { init: W, crosses: It, mount: at, update: $t, destroy: Ft, id_by_field: A, field_by_id: P };
}
function Pd({ prefix: h = "", t: u = (A) => A, dateStyleWithHours: M = !1, d3: S = null, graph: P = null } = {}) {
  let A = [], q = [], B = {}, F = null;
  function R(V, X, tt) {
    q = X || [], A = tt || [], B = {};
    for (const vt of q) B[vt] = 0;
  }
  const W = (V) => window.grid.formatNumber(V), mt = (V) => window.admin_escape(V), G = () => M;
  function Lt(V, X, tt) {
    let vt = "";
    for (const at in q)
      switch (q[at]) {
        case 3:
          if (V[3] != 0) {
            const Ft = tt.type, z = typeof Ft < "u" && String(Ft).includes("bucket") ? "&operationplan__startdate__gte=" : G() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
            vt += W(V[3]) + `<a href="${h}/data/input/operationplanresource/resource/${mt(tt.resource)}/?noautofilter&operationplan__startdate__lt=` + X.colModel.enddate + z + X.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else vt += "0<br>";
          break;
        case 4:
          V[4] > 95 ? vt += '<span class="highutil">' + V[4] + "%</span><br>" : vt += V[4] + "%<br>";
          break;
        default:
          vt += W(V[q[at]]) + "<br>";
      }
    return vt;
  }
  function Ct(V, X = null) {
    X && (F = X);
    const tt = X || F, vt = S;
    if (!vt) return;
    const at = P, $t = window.jQuery;
    $t("#curerror").html("");
    const Ft = ur(tt), k = !!Ft, z = k ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, U = k ? cr(Ft, "#graph", "#graph") : { width: Yn(tt, "#grid_graph"), height: 80 }, j = Math.max(U.width - z.left - z.right, 0), pt = U.height - z.top - z.bottom, At = [];
    let Wt = 0;
    for (const ft in A)
      At.push(A[ft].name), Wt = Math.max(A[ft].name.length, Wt);
    const St = vt.scale.ordinal().domain(At).rangeRoundBands([0, j], 0), Jt = St.rangeBand();
    !k && at && at.header && at.header(z.left, St);
    const it = vt.scale.linear().rangeRound([pt, 0]);
    fr({ hostEl: tt, singleEl: Ft, single: k }).forEach((ft, st) => {
      $t(ft).html("");
      const Nt = vt.select(ft).append("svg").attr("class", "graphcell").attr("width", j + z.left + z.right).attr("height", pt + z.top + z.bottom).append("g").attr("transform", "translate(" + z.left + "," + z.top + ")");
      let Ht = 0;
      const te = [], Ut = [];
      for (const _t in A) {
        const ht = V.rows[st][A[_t].name];
        te.push({
          resource: V.rows[st].resource,
          type: V.rows[st].type,
          bucket: _t,
          available: ht[0],
          unavailable: ht[1],
          setup: ht[2],
          load: ht[3],
          perc: ht[4],
          load_confirmed: ht[5]
        }), 1 in B ? (ht[0] + ht[1] > Ht && (Ht = ht[0] + ht[1]), ht[1] + ht[2] + ht[3] > Ht && (Ht = ht[1] + ht[2] + ht[3])) : (ht[0] > Ht && (Ht = ht[0]), ht[2] + ht[3] > Ht && (Ht = ht[2] + ht[3]));
      }
      if (it.domain([0, Ht]), Nt.selectAll("g").data(te).enter().append("g").attr("transform", (_t) => "translate(" + St(A[_t.bucket].name) + ",0)").each(function(_t) {
        const ht = vt.select(this);
        let bt = 0, Rt = 0, Yt = _t.load, xt = _t.available - _t.setup - Yt, ee = 0;
        if (xt < 0 && (ee = -xt, xt = 0, Yt = _t.available - _t.setup), _t.unavailable > 0 && 1 in B && (bt = Rt + _t.unavailable, ht.append("rect").attr("width", Jt).attr("y", it(bt)).attr("height", it(Rt) - it(bt)).style("fill", "var(--frepple-color-capacity-unavailable, #F6BD0F)"), Rt = bt), _t.setup > 0 && 2 in B && (bt = Rt + _t.setup, ht.append("rect").attr("width", Jt).attr("y", it(bt)).attr("height", it(Rt) - it(bt)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), Rt = bt), _t.load_confirmed > 0 && 5 in B && (bt = Rt + _t.load_confirmed, ht.append("rect").attr("width", Jt).attr("y", it(bt)).attr("height", it(Rt) - it(bt)).style("fill", "var(--frepple-color-capacity-confirmed, #113C5E)"), Rt = bt), Yt > 0 && 3 in B && (bt = Rt + Yt, 5 in B && (bt -= _t.load_confirmed), ht.append("rect").attr("width", Jt).attr("y", it(bt)).attr("height", it(Rt) - it(bt)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), Rt = bt), ee > 0 && (bt = Rt + ee, ht.append("rect").attr("width", Jt).attr("y", it(bt)).attr("height", it(Rt) - it(bt)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in B) {
          const et = 1 in B ? _t.available + _t.unavailable : _t.available;
          Ut.push([St(A[_t.bucket].name), it(et)]), Ut.push([St(A[_t.bucket].name) + Jt, it(et)]);
        }
        ht.append("rect").attr("height", pt).attr("width", Jt).attr("fill-opacity", 0).on("click", function(et) {
          if (vt.event.defaultPrevented || et.load + et.setup == 0) return;
          vt.select("#tooltip").style("display", "none");
          const Z = et.type, Gt = typeof Z < "u" && String(Z).includes("bucket");
          window.location = `${h}/data/input/operationplanresource/resource/${mt(et.resource)}/?noautofilter&operationplan__startdate__lt=${A[et.bucket].enddate}` + (Gt ? "&operationplan__startdate__gte=" : G() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + A[et.bucket].startdate, vt.event.stopPropagation();
        }).on("mouseenter", function(et) {
          at && at.showTooltip && at.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + A[et.bucket].name + "&nbsp;" + et.perc + "%</div><table><tr><td>" + cn(u("available")) + '</td><td style="text-align:center">' + W(et.available) + "</td></tr><tr><td>" + cn(u("unavailable")) + '</td><td style="text-align:center">' + W(et.unavailable) + "</td></tr><tr><td>" + cn(u("setup")) + '</td><td style="text-align:center">' + W(et.setup) + "</td></tr><tr><td>" + cn(u("load")) + '</td><td style="text-align:center">' + W(et.load) + "</td></tr><tr><td>" + cn(u("load confirmed")) + '</td><td style="text-align:center">' + W(et.load_confirmed) + "</td></tr></table>"
          );
        }).on("mouseleave", () => at && at.hideTooltip()).on("mousemove", () => at && at.moveTooltip());
      }), 0 in B) {
        const _t = vt.svg.line().x((ht) => ht[0]).y((ht) => ht[1]);
        Nt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", _t(Ut));
      }
      const rt = vt.svg.axis().scale(it).orient("left").tickFormat(vt.format("s"));
      if (!k)
        at && at.miniAxis && Nt.append("g").attr("class", "miniaxis").call(at.miniAxis.bind(rt));
      else {
        Nt.append("g").attr("class", "y axis").call(rt);
        const _t = Math.ceil(A.length / j * Wt * 10) || 1, ht = [];
        for (const ee in A) ee % _t === 0 && ht.push(A[ee].name);
        const bt = vt.svg.axis().scale(St).tickValues(ht).orient("bottom");
        Nt.append("g").attr("class", "x axis").attr("transform", "translate(0," + pt + ")").call(bt);
        const Rt = Nt.append("g"), Yt = [
          [cn(u("available")), "var(--frepple-color-capacity-available, #8BBA00)", 0],
          [cn(u("unavailable")), "var(--frepple-color-capacity-unavailable, #F6BD0F)", 1],
          [cn(u("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
          [cn(u("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
          [cn(u("load confirmed")), "var(--frepple-color-capacity-confirmed, #113C5E)", 4]
        ];
        let xt = 0;
        for (const ee of Yt)
          ee[2] >= 0 && !(ee[2] in B) || (Rt.append("rect").attr("x", j + 82).attr("width", 18).attr("height", 18).style("fill", ee[1]).attr("transform", "translate(0," + (xt * 20 + 10) + ")"), Rt.append("text").attr("x", j + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(ee[0]).attr("transform", "translate(0," + (xt * 20 + 10) + ")"), xt += 1);
      }
    });
  }
  function qt(V, X) {
    F = V || null, X && Ct(X, V);
  }
  function wt(V) {
    V && Ct(V, F);
  }
  function It(V) {
    try {
      En(V || F);
    } catch {
    }
    F = null;
  }
  return { init: R, crosses: Lt, mount: qt, update: wt, destroy: It };
}
function cn(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
function Fd({ prefix: h = "", t: u = (P) => P, d3: M = null, graph: S = null } = {}) {
  let P = [], A = null, q = [], B = {};
  function F(wt, It, V) {
    q = It || [], P = V || [], B = {};
    for (const X of q) B[X] = 0;
  }
  const R = (wt) => window.grid.formatNumber(wt), W = (wt) => window.admin_escape(wt);
  function mt(wt, It, V) {
    let X = "";
    for (const tt in q)
      switch (q[tt]) {
        case 0:
          wt[q[tt]] != 0 ? X += R(wt[q[tt]]) + `<a href="${h}/data/input/demand/?noautofilter&due__gte=` + It.colModel.startdate + "&due__lt=" + It.colModel.enddate + "&item__name__ico=" + W(V.item) + "&status__in=" + W("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : X += "0<br>";
          break;
        case 2:
          wt[q[tt]] != 0 ? X += R(wt[q[tt]]) + `<a href="${h}/data/input/demand/?noautofilter&deliverydate__gte=` + It.colModel.enddate + "&due__lt=" + It.colModel.enddate + "&item__name__ico=" + W(V.item) + "&status__in=" + W("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : X += "0<br>";
          break;
        default:
          X += R(wt[q[tt]]) + "<br>";
      }
    return X;
  }
  function G(wt, It = null) {
    It && (A = It);
    const V = It || A, X = M;
    if (!X) return;
    const tt = S, vt = window.jQuery;
    vt("#curerror").html("");
    const at = ur(V), $t = !!at, Ft = $t ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, k = $t ? cr(at, "#graph", "#graph") : { width: Yn(V, "#grid_graph"), height: 80 }, z = Math.max(k.width - Ft.left - Ft.right, 0), U = k.height - Ft.top - Ft.bottom, j = [];
    let pt = 0;
    for (const it in P)
      j.push(P[it].name), pt = Math.max(P[it].name.length, pt);
    const At = X.scale.ordinal().domain(j).rangeRoundBands([0, z], 0), Wt = At.rangeBand();
    !$t && tt && tt.header && tt.header(Ft.left, At);
    const St = X.scale.linear().rangeRound([U, 0]);
    fr({ hostEl: V, singleEl: at, single: $t }).forEach((it, ct) => {
      vt(it).html("");
      const ft = X.select(it).append("svg").attr("class", "graphcell").attr("width", z + Ft.left + Ft.right).attr("height", U + Ft.top + Ft.bottom).append("g").attr("transform", "translate(" + Ft.left + "," + Ft.top + ")");
      let st = 0, Nt = 0;
      const Ht = [];
      for (const rt in P) {
        const _t = wt.rows[ct][P[rt].name];
        Ht.push({
          item: wt.rows[ct].item,
          bucket: rt,
          demand: _t[0],
          supply: _t[1],
          backlog: _t[2],
          reasons: _t[3]
        }), _t[2] < Nt && 2 in B && (Nt = _t[2]), _t[0] > st && 0 in B && (st = _t[0]), _t[1] > st && 1 in B && (st = _t[1]), _t[2] > st && 2 in B && (st = _t[2]);
      }
      St.domain([Nt, st]);
      const te = St(0);
      if (ft.selectAll("g").data(Ht).enter().append("g").attr("transform", (rt) => "translate(" + At(P[rt.bucket].name) + ",0)").each(function(rt) {
        const _t = X.select(this);
        rt.demand > 0 && 0 in B && _t.append("rect").attr("width", Wt / 2).attr("height", te - St(rt.demand)).attr("x", Wt / 2).attr("y", St(rt.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), rt.supply > 0 && 1 in B && _t.append("rect").attr("width", Wt / 2).attr("height", te - St(rt.supply)).attr("y", St(rt.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), _t.append("rect").attr("height", U).attr("width", Wt).attr("fill-opacity", 0).on("click", function(ht) {
          X.event.defaultPrevented || ht.demand == 0 && ht.backlog == 0 || (X.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/demand/?noautofilter&deliverydate__gte=${P[ht.bucket].startdate}&due__lt=${P[ht.bucket].enddate}&item__name=${W(ht.item)}&status__in=open,quote`, X.event.stopPropagation());
        }).on("mouseenter", function(ht) {
          let bt = '<div style="text-align:center; font-weight:bold">' + P[ht.bucket].name + "</div><table><tr><td>" + Un(u("sales orders")) + '</td><td style="text-align:center">' + R(ht.demand) + "</td></tr><tr><td>" + Un(u("supply")) + '</td><td style="text-align:center">' + R(ht.supply) + "</td></tr><tr><td>" + Un(u("backlog")) + '</td><td style="text-align:center">' + R(ht.backlog) + "</td></tr></table>";
          if (ht.reasons) {
            bt += '<div style="text-align:center; font-weight:bold">' + Un(u("constraints")) + '</div><table style="white-space:nowrap">';
            for (const Rt of ht.reasons) bt += "<tr><td>" + Rt[0] + "</td><td>" + Rt[1] + "</td></tr>";
            bt += "</table>";
          }
          tt && tt.showTooltip(bt);
        }).on("mouseleave", () => tt && tt.hideTooltip()).on("mousemove", () => tt && tt.moveTooltip());
      }), 2 in B) {
        const rt = X.svg.line().x((_t) => At(P[_t.bucket].name) + Wt / 2).y((_t) => St(_t.backlog));
        ft.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", rt(Ht));
      }
      const Ut = X.svg.axis().scale(St).orient("left").tickFormat(X.format("s"));
      if (!$t && tt && tt.miniAxis)
        ft.append("g").attr("class", "miniaxis").call(tt.miniAxis.bind(Ut));
      else {
        ft.append("g").attr("class", "y axis").call(Ut);
        const rt = Math.ceil(P.length / z * pt * 10) || 1, _t = [];
        for (const xt in P) xt % rt === 0 && _t.push(P[xt].name);
        const ht = X.svg.axis().scale(At).tickValues(_t).orient("bottom");
        ft.append("g").attr("class", "x axis").attr("transform", "translate(0," + U + ")").call(ht);
        const bt = ft.append("g"), Rt = [
          [1, Un(u("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
          [2, Un(u("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [3, Un(u("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let Yt = 0;
        for (const xt of Rt)
          xt[0] in B && (bt.append("rect").attr("x", z + 82).attr("width", 18).attr("height", 18).style("fill", xt[2]).attr("transform", "translate(0," + (Yt * 20 + 10) + ")"), bt.append("text").attr("x", z + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(xt[1]).attr("transform", "translate(0," + (Yt * 20 + 10) + ")"), Yt += 1);
      }
    });
  }
  function Lt(wt, It) {
    A = wt || null, It && G(It, wt);
  }
  function Ct(wt) {
    wt && G(wt, A);
  }
  function qt(wt) {
    try {
      En(wt || A);
    } catch {
    }
    A = null;
  }
  return { init: F, crosses: mt, mount: Lt, update: Ct, destroy: qt };
}
function Un(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
function Ld({ prefix: h = "", t: u = (P) => P, d3: M = null, graph: S = null } = {}) {
  let P = [], A = null, q = [], B = {};
  function F(wt, It, V) {
    q = It || [], P = V || [], B = {};
    for (const X of q) B[X] = 0;
  }
  const R = (wt) => window.grid.formatNumber(wt), W = (wt) => window.admin_escape(wt);
  function mt(wt, It, V) {
    let X = "";
    for (const tt in q)
      switch (q[tt]) {
        case 1:
          wt[q[tt]] != 0 ? X += R(wt[q[tt]]) + `<a href="${h}/data/input/demand/?noautofilter&due__gte=` + It.colModel.startdate + "&due__lt=" + It.colModel.enddate + "&item__name=" + W(V.item) + "&status_in=" + W("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : X += "0<br>";
          break;
        case 4:
          wt[q[tt]] != 0 ? X += R(wt[q[tt]]) + `<a href="${h}/data/input/demand/?noautofilter&item__name=` + W(V.item) + "&deliverydate__gte=" + It.colModel.enddate + "&due__lt=" + It.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : X += "0<br>";
          break;
        default:
          X += R(wt[q[tt]]) + "<br>";
      }
    return X;
  }
  function G(wt, It = null) {
    It && (A = It);
    const V = It || A, X = M;
    if (!X) return;
    const tt = S, vt = window.jQuery;
    vt("#curerror").html("");
    const at = ur(V), $t = !!at, Ft = $t ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, k = $t ? cr(at, "#graph", "#graph") : { width: Yn(V, "#grid_graph"), height: 80 }, z = Math.max(k.width - Ft.left - Ft.right, 0), U = k.height - Ft.top - Ft.bottom, j = [];
    let pt = 0;
    for (const it in P)
      j.push(P[it].name), pt = Math.max(P[it].name.length, pt);
    const At = X.scale.ordinal().domain(j).rangeRoundBands([0, z], 0), Wt = At.rangeBand();
    !$t && tt && tt.header && tt.header(Ft.left, At);
    const St = X.scale.linear().rangeRound([U, 0]);
    fr({ hostEl: V, singleEl: at, single: $t }).forEach((it, ct) => {
      vt(it).html("");
      const ft = X.select(it).append("svg").attr("class", "graphcell").attr("width", z + Ft.left + Ft.right).attr("height", U + Ft.top + Ft.bottom).append("g").attr("transform", "translate(" + Ft.left + "," + Ft.top + ")");
      let st = 0, Nt = 0;
      const Ht = [];
      for (const rt in P) {
        const _t = wt.rows[ct][P[rt].name];
        Ht.push({
          item: wt.rows[ct].item,
          bucket: rt,
          forecast: _t[0],
          orders: _t[1],
          demand: _t[2],
          supply: _t[3],
          backlog_o: _t[4],
          backlog_f: _t[5],
          backlog: _t[6],
          reasons: _t[7]
        }), _t[6] < Nt && 6 in B && (Nt = _t[6]), _t[2] > st && 2 in B && (st = _t[2]), _t[3] > st && 3 in B && (st = _t[3]), _t[6] > st && 6 in B && (st = _t[6]);
      }
      St.domain([Nt, st]);
      const te = St(0);
      if (ft.selectAll("g").data(Ht).enter().append("g").attr("transform", (rt) => "translate(" + At(P[rt.bucket].name) + ",0)").on("click", function(rt) {
        X.event.defaultPrevented || rt.orders == 0 && rt.backlog_o == 0 || (X.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/demand/?noautofilter&item__name=${W(rt.item)}&deliverydate__gte=${P[rt.bucket].startdate}&due__lt=${P[rt.bucket].enddate}&status__in=open,quote`, X.event.stopPropagation());
      }).each(function(rt) {
        const _t = X.select(this);
        rt.demand > 0 && 2 in B && _t.append("rect").attr("width", Wt / 2).attr("height", te - St(rt.demand)).attr("x", Wt / 2).attr("y", St(rt.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), rt.supply > 0 && 3 in B && _t.append("rect").attr("width", Wt / 2).attr("height", te - St(rt.supply)).attr("y", St(rt.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), _t.append("rect").attr("height", U).attr("width", Wt).attr("fill-opacity", 0).on("mouseenter", function() {
          let ht = '<div style="text-align:center; font-weight:bold">' + P[rt.bucket].name + "</div><table>";
          if (rt.forecast != 0 && (ht += "<tr><td>" + nn(u("net forecast")) + '</td><td style="text-align:center">' + R(rt.forecast) + "</td></tr>"), rt.orders != 0 && (ht += "<tr><td>" + nn(u("sales orders")) + '</td><td style="text-align:center">' + R(rt.orders) + "</td></tr>"), rt.demand == 0 && (ht += "<tr><td>" + nn(u("demand")) + '</td><td style="text-align:center">0</td></tr>'), ht += "</td></tr><tr><td>" + nn(u("supply")) + '</td><td style="text-align:center">' + R(rt.supply) + "</td></tr>", rt.backlog_o != 0 && (ht += "<tr><td>" + nn(u("sales order backlog")) + '</td><td style="text-align:center">' + R(rt.backlog_o) + "</td></tr>"), rt.backlog_f != 0 && (ht += "<tr><td>" + nn(u("forecast backlog")) + '</td><td style="text-align:center">' + R(rt.backlog_f) + "</td></tr>"), rt.backlog == 0 && (ht += "<tr><td>" + nn(u("backlog")) + '</td><td style="text-align:center">0</td></tr>'), ht += "</table>", rt.reasons) {
            ht += '<div style="text-align:center; font-weight:bold">' + nn(u("constraints")) + '</div><table style="white-space:nowrap">';
            for (const bt of rt.reasons) ht += "<tr><td>" + bt[0] + "</td><td>" + bt[1] + "</td></tr>";
            ht += "</table>";
          }
          tt && tt.showTooltip(ht);
        }).on("mouseleave", () => tt && tt.hideTooltip()).on("mousemove", () => tt && tt.moveTooltip());
      }), 6 in B || 4 in B || 5 in B) {
        const rt = X.svg.line().x((_t) => At(P[_t.bucket].name) + Wt / 2).y((_t) => St(_t.backlog));
        ft.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", rt(Ht));
      }
      const Ut = X.svg.axis().scale(St).orient("left").tickFormat(X.format("s"));
      if (!$t && tt && tt.miniAxis)
        ft.append("g").attr("class", "miniaxis").call(tt.miniAxis.bind(Ut));
      else {
        ft.append("g").attr("class", "y axis").call(Ut);
        const rt = Math.ceil(P.length / z * pt * 10) || 1, _t = [];
        for (const xt in P) xt % rt === 0 && _t.push(P[xt].name);
        const ht = X.svg.axis().scale(At).tickValues(_t).orient("bottom");
        ft.append("g").attr("class", "x axis").attr("transform", "translate(0," + U + ")").call(ht);
        const bt = ft.append("g"), Rt = [
          [2, nn(u("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
          [3, nn(u("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [6, nn(u("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let Yt = 0;
        for (const xt of Rt)
          xt[0] in B && (bt.append("rect").attr("x", z + 82).attr("width", 18).attr("height", 18).style("fill", xt[2]).attr("transform", "translate(0," + (Yt * 20 + 10) + ")"), bt.append("text").attr("x", z + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(xt[1]).attr("transform", "translate(0," + (Yt * 20 + 10) + ")"), Yt += 1);
      }
    });
  }
  function Lt(wt, It) {
    A = wt || null, It && G(It, wt);
  }
  function Ct(wt) {
    wt && G(wt, A);
  }
  function qt(wt) {
    try {
      En(wt || A);
    } catch {
    }
    A = null;
  }
  return { init: F, crosses: mt, mount: Lt, update: Ct, destroy: qt };
}
function nn(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
function qd({ prefix: h = "", t: u = (A) => A, dateStyleWithHours: M = !1, d3: S = null, graph: P = null } = {}) {
  let A = [], q = null, B = [], F = {};
  function R(X, tt, vt) {
    B = tt || [], A = vt || [], F = {};
    for (const at of B) F[at] = 0;
  }
  const W = (X) => window.grid.formatNumber(X), mt = (X) => window.admin_escape(X), G = (X, tt) => `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${mt(X)}${tt}`;
  function Lt(X, tt, vt) {
    let at = "";
    for (const $t in B) {
      const Ft = B[$t], k = vt.operation, z = tt.colModel.startdate, U = tt.colModel.enddate, j = M ? "lte=" : "lt=", pt = M ? "gt=" : "gte=";
      switch (Ft) {
        case 0:
          X[0] != 0 ? at += W(X[0]) + Ct(G(k, `&startdate__gte=${z}&startdate__lt=${U}&status=proposed`)) : at += "0";
          break;
        case 1:
          X[1] != 0 ? at += W(X[1]) + Ct(G(k, `&startdate__gte=${z}&startdate__lt=${U}`)) : at += "0";
          break;
        case 2:
          X[2] != 0 ? at += W(X[2]) + Ct(G(k, `&enddate__gte=${z}&enddate__lt=${U}&status=proposed`)) : at += "0";
          break;
        case 3:
          X[3] != 0 ? at += W(X[3]) + Ct(G(k, `&enddate__gte=${z}&enddate__lt=${U}`)) : at += "0";
          break;
        case 4:
          X[4] != 0 ? at += W(X[4]) + Ct(G(k, `&startdate__${j}${U}&enddate__${pt}${z}&status=proposed`)) : at += "0";
          break;
        case 5:
          X[5] != 0 ? at += W(X[5]) + Ct(G(k, `&startdate__${j}${U}&enddate__${pt}${z}`)) : at += "0";
          break;
        default:
          at += W(X[Ft]);
      }
      at += "<br>";
    }
    return at;
  }
  function Ct(X) {
    return `&nbsp;<a href="${X}"><span class="context cross fa fa-caret-right"></span></a>`;
  }
  function qt(X, tt = null) {
    tt && (q = tt);
    const vt = tt || q, at = S;
    if (!at) return;
    const $t = P, Ft = window.jQuery;
    Ft("#curerror").html("");
    const k = ur(vt), z = !!k, U = z ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, j = z ? cr(k, "#graph", "#graph") : { width: Yn(vt, "#grid_graph"), height: 80 }, pt = Math.max(j.width - U.left - U.right, 0), At = j.height - U.top - U.bottom, Wt = [];
    let St = 0;
    for (const st in A)
      Wt.push(A[st].name), St = Math.max(A[st].name.length, St);
    const Jt = at.scale.ordinal().domain(Wt).rangeRoundBands([0, pt], 0), it = Jt.rangeBand();
    !z && $t && $t.header && $t.header(U.left, Jt);
    const ct = at.scale.linear().rangeRound([At, 0]);
    fr({ hostEl: vt, singleEl: k, single: z }).forEach((st, Nt) => {
      Ft(st).html("");
      const Ht = at.select(st).append("svg").attr("class", "graphcell").attr("width", pt + U.left + U.right).attr("height", At + U.top + U.bottom).append("g").attr("transform", "translate(" + U.left + "," + U.top + ")");
      let te = 0;
      const Ut = [];
      for (const bt in A) {
        const Rt = X.rows[Nt][A[bt].name];
        Ut.push({
          operation: X.rows[Nt].operation,
          bucket: bt,
          proposed_start: Rt[0],
          total_start: Rt[1],
          proposed_end: Rt[2],
          total_end: Rt[3],
          proposed_production: Rt[4],
          total_production: Rt[5]
        }), Rt[1] > te && 1 in F ? te = Rt[1] : Rt[0] > te && 0 in F && (te = Rt[0]), Rt[3] > te && 3 in F ? te = Rt[3] : Rt[2] > te && 2 in F && (te = Rt[2]), Rt[5] > te && 5 in F ? te = Rt[5] : Rt[4] > te && 4 in F && (te = Rt[4]);
      }
      ct.domain([0, te]);
      let rt = 0;
      const _t = [0, 1, 2];
      0 in F || 1 in F ? rt++ : (_t[1]--, _t[2]--), 2 in F || 3 in F ? rt++ : _t[2]--, (4 in F || 5 in F) && rt++, Ht.selectAll("g").data(Ut).enter().append("g").attr("transform", (bt) => "translate(" + Jt(A[bt.bucket].name) + ",0)").each(function(bt) {
        const Rt = at.select(this), Yt = bt.operation, xt = A[bt.bucket];
        let ee = ct(0);
        const et = (Z, Gt, yt) => {
          const jt = Rt.append("rect").attr("width", it / rt).attr("x", Z * it / rt).attr("y", ee).attr("height", ct(0) - ee).style("fill", Gt);
          return yt && jt.on("click", yt), jt;
        };
        if (bt.total_start > bt.proposed_start && 1 in F && (ee = ct(bt.total_start - bt.proposed_start), et(_t[0], "var(--frepple-color-produced-confirmed, #113C5E)", function() {
          at.event.defaultPrevented || bt.total_start == 0 || (at.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${mt(Yt)}&startdate__lt=${xt.enddate}&startdate__gte=${xt.startdate}`, at.event.stopPropagation());
        })), bt.proposed_start > 0 && (0 in F || 1 in F)) {
          const Z = ct(bt.total_start), Gt = ee;
          ee = Z, et(_t[0], "var(--frepple-color-produced, #2B95EC)", function() {
            at.event.defaultPrevented || bt.total_start == 0 || (at.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${mt(Yt)}&startdate__lt=${xt.enddate}&startdate__gte=${xt.startdate}`, at.event.stopPropagation());
          }).attr("height", Gt - Z);
        }
        if (ee = ct(0), bt.total_production > bt.proposed_production && 5 in F && (ee = ct(bt.total_production - bt.proposed_production), et(_t[1], "#0C3B00", function() {
          at.event.defaultPrevented || bt.total_production == 0 || (at.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${mt(Yt)}&startdate__${M ? "lte=" : "lt="}${xt.enddate}&enddate__${M ? "gt=" : "gte="}${xt.startdate}`, at.event.stopPropagation());
        })), bt.proposed_production > 0 && (4 in F || 5 in F)) {
          const Z = ct(bt.total_production), Gt = ee;
          ee = Z, et(_t[1], "var(--frepple-color-inventory, #8BBA00)", function() {
            at.event.defaultPrevented || bt.total_production == 0 || (at.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${mt(Yt)}&startdate__lt=${xt.enddate}&enddate__gt=${xt.startdate}`, at.event.stopPropagation());
          }).attr("height", Gt - Z);
        }
        if (ee = ct(0), bt.total_end > bt.proposed_end && 3 in F && (ee = ct(bt.total_end - bt.proposed_end), et(_t[2], "var(--frepple-color-consumed-confirmed, #7B5E08)", function() {
          at.event.defaultPrevented || bt.total_end == 0 || (at.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${mt(Yt)}&enddate__lte=${xt.enddate}&enddate__gt=${xt.startdate}`, at.event.stopPropagation());
        })), bt.proposed_end > 0 && (2 in F || 3 in F)) {
          const Z = ct(bt.total_end), Gt = ee;
          ee = Z, et(_t[2], "var(--frepple-color-consumed, #F6BD0F)", function() {
            at.event.defaultPrevented || bt.total_end == 0 || (at.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${mt(Yt)}&enddate__lte=${xt.enddate}&enddate__gt=${xt.startdate}`, at.event.stopPropagation());
          }).attr("height", Gt - Z);
        }
        Rt.append("rect").attr("height", At).attr("width", it).attr("fill-opacity", 0).on("click", function() {
          at.event.defaultPrevented || bt.total_start == 0 || (at.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${mt(Yt)}&startdate__lt=${xt.enddate}&enddate__gte=${xt.startdate}`, at.event.stopPropagation());
        }).on("mouseenter", function() {
          $t && $t.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + xt.name + "</div><table><tr><td>" + Ve(u("proposed starts")) + '</td><td style="text-align:center">' + W(bt.proposed_start) + "</td></tr><tr><td>" + Ve(u("total starts")) + '</td><td style="text-align:center">' + W(bt.total_start) + "</td></tr><tr><td>" + Ve(u("proposed ends")) + '</td><td style="text-align:center">' + W(bt.proposed_end) + "</td></tr><tr><td>" + Ve(u("total ends")) + '</td><td style="text-align:center">' + W(bt.total_end) + "</td></tr><tr><td>" + Ve(u("proposed production")) + '</td><td style="text-align:center">' + W(bt.proposed_production) + "</td></tr><tr><td>" + Ve(u("total production")) + '</td><td style="text-align:center">' + W(bt.total_production) + "</td></tr></table>"
          );
        }).on("mouseleave", () => $t && $t.hideTooltip()).on("mousemove", () => $t && $t.moveTooltip());
      });
      const ht = at.svg.axis().scale(ct).orient("left").tickFormat(at.format("s"));
      if (!z && $t && $t.miniAxis)
        Ht.append("g").attr("class", "miniaxis").call($t.miniAxis.bind(ht));
      else {
        Ht.append("g").attr("class", "y axis").call(ht);
        const bt = Math.ceil(A.length / pt * St * 10) || 1, Rt = [];
        for (const Z in A) Z % bt === 0 && Rt.push(A[Z].name);
        const Yt = at.svg.axis().scale(Jt).tickValues(Rt).orient("bottom");
        Ht.append("g").attr("class", "x axis").attr("transform", "translate(0," + At + ")").call(Yt);
        const xt = Ht.append("g"), ee = [
          [Ve(u("approved and confirmed starts")), "var(--frepple-color-produced-confirmed, #113C5E)"],
          [Ve(u("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
          [Ve(u("approved and confirmed ends")), "var(--frepple-color-consumed-confirmed, #7B5E08)"],
          [Ve(u("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
          [Ve(u("approved and confirmed production")), "#0C3B00"],
          [Ve(u("proposed production")), "var(--frepple-color-inventory, #8BBA00)"]
        ];
        let et = 0;
        for (const Z of B)
          xt.append("rect").attr("x", pt + 82).attr("width", 18).attr("height", 18).style("fill", ee[Z][1]).attr("transform", "translate(0," + (et * 20 + 10) + ")"), xt.append("text").attr("x", pt + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(ee[Z][0]).attr("transform", "translate(0," + (et * 20 + 10) + ")"), et++;
      }
    });
  }
  function wt(X, tt) {
    q = X || null, tt && qt(tt, X);
  }
  function It(X) {
    X && qt(X, q);
  }
  function V(X) {
    try {
      En(X || q);
    } catch {
    }
    q = null;
  }
  return { init: R, crosses: Lt, mount: wt, update: It, destroy: V };
}
function Ve(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
const Ml = {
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
function kl({ prefix: h = "", t: u = (A) => A, kind: M = "purchase", d3: S = null, graph: P = null } = {}) {
  const A = Ml[M] || Ml.purchase;
  let q = [], B = null, F = [], R = {};
  function W(tt, vt, at) {
    F = vt || [], q = at || [], R = {};
    for (const $t of F) R[$t] = 0;
  }
  const mt = (tt) => window.grid.formatNumber(tt), G = (tt) => window.admin_escape(tt), Lt = (tt) => tt && tt.charAt(0).toUpperCase() + tt.slice(1);
  function Ct(tt) {
    let vt = `${h}/data/input/${A.path}/?noautofilter`;
    return A.query.forEach((at, $t) => {
      vt += `&${at}=${G(tt[A.idFields[$t]])}`;
    }), vt;
  }
  function qt(tt, vt, at) {
    let $t = "";
    for (const Ft in F) {
      const k = F[Ft], z = vt.colModel.startdate, U = vt.colModel.enddate;
      let j = null;
      switch (k) {
        case 0:
          j = `&startdate__gte=${z}&startdate__lt=${U}&status=proposed`;
          break;
        case 1:
          j = `&startdate__gte=${z}&startdate__lt=${U}`;
          break;
        case 2:
          j = `&enddate__gte=${z}&enddate__lt=${U}&status=proposed`;
          break;
        case 3:
          j = `&enddate__gte=${z}&enddate__lt=${U}`;
          break;
        case 4:
          j = `&startdate__lt=${U}&enddate__gte=${U}&status=proposed`;
          break;
        case 5:
          j = `&startdate__lt=${U}&enddate__gte=${U}`;
          break;
        default:
          j = null;
      }
      if (j === null) {
        $t += mt(tt[k]) + "<br>";
        continue;
      }
      tt[k] != 0 ? $t += mt(tt[k]) + `&nbsp;<a href="${Ct(at)}${j}"><span class="context cross fa fa-caret-right"></span></a><br>` : $t += "0<br>";
    }
    return $t;
  }
  function wt(tt, vt = null) {
    vt && (B = vt);
    const at = vt || B, $t = S;
    if (!$t) return;
    const Ft = P, k = window.jQuery;
    k("#curerror").html("");
    const z = { top: 0, right: 0, bottom: 0, left: 50 }, U = Math.max(Yn(at, "#grid_graph") - z.left - z.right, 0), j = 80 - z.top - z.bottom, pt = [];
    let At = 0;
    for (const it in q)
      pt.push(q[it].name), At = Math.max(q[it].name.length, At);
    const Wt = $t.scale.ordinal().domain(pt).rangeRoundBands([0, U], 0), St = Wt.rangeBand();
    Ft && Ft.header && Ft.header(z.left, Wt);
    const Jt = $t.scale.linear().rangeRound([j, 0]);
    k(at || "#grid").find(".graph").each(function(it) {
      k(this).html("");
      const ct = $t.select(this).append("svg").attr("class", "graphcell").attr("width", U + z.left + z.right).attr("height", j + z.top + z.bottom).append("g").attr("transform", "translate(" + z.left + "," + z.top + ")");
      let ft = 0;
      const st = [];
      for (const Ut in q) {
        const rt = tt.rows[it][q[Ut].name];
        st.push({
          _row: tt.rows[it],
          bucket: Ut,
          proposed_start: rt[0],
          total_start: rt[1],
          proposed_end: rt[2],
          total_end: rt[3],
          proposed_x: rt[4],
          total_x: rt[5]
        }), rt[1] > ft && 1 in R ? ft = rt[1] : rt[0] > ft && 0 in R && (ft = rt[0]), rt[3] > ft && 3 in R ? ft = rt[3] : rt[2] > ft && 2 in R && (ft = rt[2]), rt[5] > ft && 5 in R && (ft = rt[5]);
      }
      Jt.domain([0, ft]);
      let Nt = 0;
      const Ht = [0, 1];
      if (0 in R || 1 in R ? Nt++ : Ht[1]--, (2 in R || 3 in R) && Nt++, ct.selectAll("g").data(st).enter().append("g").attr("transform", (Ut) => "translate(" + Wt(q[Ut.bucket].name) + ",0)").each(function(Ut) {
        const rt = $t.select(this), _t = Ut._row, ht = q[Ut.bucket], bt = `${Ct(_t)}&startdate__lt=${ht.enddate}&startdate__gte=${ht.startdate}`, Rt = `${Ct(_t)}&enddate__lt=${ht.enddate}&enddate__gte=${ht.startdate}`;
        let Yt = Jt(0);
        const xt = (et, Z, Gt) => {
          const yt = rt.append("rect").attr("width", St / Nt).attr("x", et * St / Nt).attr("y", Yt).attr("height", Jt(0) - Yt).style("fill", Z);
          return Gt && yt.on("click", Gt), yt;
        }, ee = (et) => function() {
          $t.select("#tooltip").style("display", "none"), window.location = et, $t.event.stopPropagation();
        };
        if (Ut.total_start > Ut.proposed_start && 1 in R && (Yt = Jt(Ut.total_start - Ut.proposed_start), xt(Ht[0], "var(--frepple-color-produced-confirmed, #113C5E)", ee(bt))), Ut.proposed_start > 0 && (0 in R || 1 in R)) {
          const et = Jt(Ut.total_start), Z = Yt;
          Yt = et, xt(Ht[0], "var(--frepple-color-produced, #2B95EC)", ee(bt)).attr("height", Z - et);
        }
        if (Yt = Jt(0), Ut.total_end > Ut.proposed_end && 3 in R && (Yt = Jt(Ut.total_end - Ut.proposed_end), xt(Ht[1], "var(--frepple-color-consumed-confirmed, #7B5E08)", ee(Rt))), Ut.proposed_end > 0 && (2 in R || 3 in R)) {
          const et = Jt(Ut.total_end), Z = Yt;
          Yt = et, xt(Ht[1], "var(--frepple-color-consumed, #F6BD0F)", ee(Rt)).attr("height", Z - et);
        }
        rt.append("rect").attr("height", j).attr("width", St).attr("fill-opacity", 0).on("click", ee(bt)).on("mouseenter", function() {
          Ft && Ft.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + ht.name + "</div><table><tr><td>" + Lt(u(A.labels[0])) + '</td><td style="text-align:center">' + mt(Ut.proposed_start) + "</td></tr><tr><td>" + Lt(u(A.labels[1])) + '</td><td style="text-align:center">' + mt(Ut.total_start) + "</td></tr><tr><td>" + Lt(u(A.labels[2])) + '</td><td style="text-align:center">' + mt(Ut.proposed_end) + "</td></tr><tr><td>" + Lt(u(A.labels[3])) + '</td><td style="text-align:center">' + mt(Ut.total_end) + "</td></tr><tr><td>" + Lt(u(A.labels[4])) + '</td><td style="text-align:center">' + mt(Ut.proposed_x) + "</td></tr><tr><td>" + Lt(u(A.labels[5])) + '</td><td style="text-align:center">' + mt(Ut.total_x) + "</td></tr></table>"
          );
        }).on("mouseleave", () => Ft && Ft.hideTooltip()).on("mousemove", () => Ft && Ft.moveTooltip());
      }), 5 in R) {
        const Ut = $t.svg.line().x((rt) => Wt(q[rt.bucket].name) + St / 2).y((rt) => Jt(rt.total_x));
        ct.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", Ut(st));
      }
      const te = $t.svg.axis().scale(Jt).orient("left").tickFormat($t.format("s"));
      ct.append("g").attr("class", "miniaxis").call(Ft.miniAxis.bind(te));
    });
  }
  function It(tt, vt) {
    B = tt || null, vt && wt(vt, tt);
  }
  function V(tt) {
    tt && wt(tt, B);
  }
  function X(tt) {
    try {
      En(tt || B);
    } catch {
    }
    B = null;
  }
  return { init: W, crosses: qt, mount: It, update: V, destroy: X };
}
function Dd({ prefix: h = "", t: u = (q) => q, store: M = null, extra: S = {}, d3: P = null, graph: A = null } = {}) {
  let q = [], B = null, F = [], R = [], W = ["", ""];
  const mt = S && S.proxied ? `/svc/${M && M.database || "default"}/` : `${location.protocol}//${S.port}/`, G = S.token || "";
  function Lt(k, z, U) {
    F = k || [], R = z || [], q = U || [];
    try {
      W = S.currency ? JSON.parse(S.currency) : ["", ""];
    } catch {
      W = ["", ""];
    }
    window.currency = W;
  }
  const Ct = (k, z) => window.grid.formatNumber(k, z), qt = (k) => window.admin_escape(k);
  function wt() {
    const k = window.jQuery, z = window.event;
    if (!z || !z.target) return;
    const U = k(z.target).offset().left, j = k("#grid_frozen").offset().left + k("#grid_frozen").width(), pt = k("#gbox_grid").offset().left + k("#gbox_grid").width();
    if (U < j || U + k(z.target).width() > pt) {
      const At = k(".ui-jqgrid-bdiv");
      At.scrollLeft(At.scrollLeft() + U - j - 3);
    }
  }
  function It() {
    const k = window.jQuery, z = [];
    return k(".dirty-cell").each(function() {
      const U = window.jQuery.jgrid.getCellIndex(k(this).closest("td,th")), j = k(this).closest("tr").attr("id"), pt = k("#grid").jqGrid("getRowData", j), At = k("#grid").jqGrid("getGridParam", "colModel")[U], Wt = k(this).attr("data-measure"), St = k(this).attr("tabindex");
      z.push({
        id: j,
        item: pt.item,
        location: pt.location,
        customer: pt.customer,
        startdate: At.startdate,
        enddate: At.enddate,
        [Wt]: k(this).val() ? k(this).val() : F[R[St]].defaultvalue
      });
    }), z;
  }
  function V(k) {
    const z = window.jQuery;
    z(k.target).addClass("dirty-cell"), window.upload.select();
  }
  function X(k, z) {
    const U = window.jQuery;
    U.ajax({
      url: mt + "forecast/detail/",
      data: JSON.stringify(k),
      type: "POST",
      headers: { Authorization: "Bearer " + G },
      contentType: "application/json",
      success: function() {
        window.upload.undo(), U("#save i").addClass("hidden"), U(".ng-dirty").removeClass("ng-dirty"), typeof z < "u" && z();
      },
      error: window.ajaxerror
    });
  }
  function tt(k, z, U) {
    let j = "";
    for (const pt in R) {
      const At = F[R[pt]];
      if (k[0] == 1 && At.mode_past == "edit" || k[1] == 1 && At.mode_future == "edit")
        j += '<input type="number" class="w-100 smallpadding" data-measure="' + At.key + '" value="' + (k[R[pt]] === null ? "" : k[R[pt]]) + '" tabindex="' + pt + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
      else if (k[0] == 1 && At.mode_past == "view" || k[1] == 1 && At.mode_future == "view") {
        const Wt = At.key.includes("backlog") && k[R[pt]] !== null && k[R[pt]] > 0;
        switch (Wt && (j += "<span class='red'>"), At.formatter == "currency" ? j += W[0] + Ct(k[R[pt]], 2) + W[1] : j += Ct(k[R[pt]]), Wt && (j += "</span>"), At.key) {
          case "orderstotal":
          case "orderstotalvalue":
            k[R[pt]] != 0 && (j += `<a href="${h}/forecast/demand/?noautofilter&item__name__ico=` + qt(U.item) + "&location__name__ico=" + qt(U.location) + "&customer__name__ico=" + qt(U.customer) + "&o=5a&due__gte=" + z.colModel.startdate + "&due__lt=" + z.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), k[2] && (j += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + u("Demand outlier") + '"></span>');
            break;
          case "ordersopen":
          case "ordersopenvalue":
            k[R[pt]] != 0 && (j += `<a href="${h}/forecast/demand/?noautofilter&item__name__ico=` + qt(U.item) + "&location__name__ico=" + qt(U.location) + "&customer__name__ico=" + qt(U.customer) + "&o=5a&due__gte=" + z.colModel.startdate + "&due__lt=" + z.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "ordersplanned":
          case "ordersplannedvalue":
            k[1] === 1 && k[R[pt]] != 0 && (j += `<a href="${h}/data/input/deliveryorder/?noautofilter&item=` + qt(U.item) + "&location=" + qt(U.location) + "&cust=" + qt(U.customer) + "&o=5a&enddate__gte=" + z.colModel.startdate + "&enddate__lt=" + z.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "forecastplanned":
          case "forecastplannedvalue":
            k[1] === 1 && k[R[pt]] != 0 && U.hasForecastRecord == "True" && (j += `<a href="${h}/demandpegging/forecast/` + qt(U.forecast) + "/?noautofilter&startdate=" + z.colModel.startdate + "&enddate=" + z.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
        }
        At.editable && (j += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), j += "<br>";
      } else
        At.editable ? j += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : j += '<span class="invisible">-</span><br>';
    }
    return j;
  }
  function vt(k, z = null) {
    z && (B = z);
    const U = z || B, j = P;
    if (!j) return;
    const pt = A, At = window.jQuery;
    At("#curerror").html("");
    const Wt = ur(U), St = !!Wt, Jt = St ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, it = St ? cr(Wt, "#graph", "#graph") : { width: Yn(U, "#grid_graph"), height: 80 }, ct = it.width - Jt.left - Jt.right, ft = it.height - Jt.top - Jt.bottom, st = {};
    for (const ht of R) st[F[ht].key] = 0;
    const Nt = [];
    let Ht = 0;
    for (const ht in q)
      Nt.push(q[ht].name), Ht = Math.max(q[ht].name.length, Ht);
    const te = j.scale.ordinal().domain(Nt).rangeRoundBands([0, ct], 0), Ut = te.rangeBand();
    pt && pt.header && pt.header(Jt.left, te);
    const rt = j.scale.linear().rangeRound([ft, 0]);
    fr({ hostEl: U, singleEl: Wt, single: St }).forEach((ht, bt) => {
      At(ht).html("");
      const Rt = j.select(ht).append("svg").attr("class", "graphcell").attr("width", ct + Jt.left + Jt.right).attr("height", ft + Jt.top + Jt.bottom).append("g").attr("transform", "translate(" + Jt.left + "," + Jt.top + ")");
      let Yt = 0;
      const xt = 0, ee = [];
      for (const yt in q) {
        const jt = k.rows[bt][q[yt].name], ut = { forecast: k.rows[bt].forecast, bucket: yt };
        for (const Bt in F) ut[F[Bt].key] = jt[Bt];
        ee.push(ut), ut.forecastoverride > Yt && ("forecastoverride" in st || "forecastoverridevalue" in st) && (Yt = ut.forecastoverride), ut.forecasttotal > Yt && ("forecasttotal" in st || "forecasttotalvalue" in st) && (Yt = ut.forecasttotal), ut.orderstotal > Yt && ("orderstotal" in st || "orderstotalvalue" in st) && (Yt = ut.orderstotal), ut.ordersplanned + ut.forecastplanned > Yt && ("ordersplanned" in st || "ordersplannedvalue" in st) && ("forecastplanned" in st || "forecastplannedvalue" in st) ? Yt = ut.ordersplanned + ut.forecastplanned : ut.ordersplanned > Yt && ("ordersplanned" in st || "ordersplannedvalue" in st) ? Yt = ut.ordersplanned : ut.forecastplanned > Yt && ("forecastplanned" in st || "forecastplannedvalue" in st) && (Yt = ut.forecastplanned), ut.backlog > Yt && ("backlog" in st || "backlogvalue" in st) && (Yt = ut.backlog);
      }
      rt.domain([xt, Yt]);
      const et = rt(0);
      Rt.selectAll("g").data(ee).enter().append("g").attr("transform", (yt) => "translate(" + te(q[yt.bucket].name) + ",0)").each(function(yt) {
        const jt = j.select(this);
        yt.ordersopen > 0 && ("ordersopen" in st || "ordersopenvalue" in st) && jt.append("rect").attr("width", Ut / 2).attr("height", et - rt(yt.ordersopen)).attr("x", Ut / 2).attr("y", rt(yt.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), yt.ordersplanned > 0 && ("ordersplanned" in st || "ordersplannedvalue" in st) && jt.append("rect").attr("width", Ut / 2).attr("y", rt(yt.ordersplanned)).attr("height", et - rt(yt.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), yt.forecastplanned > 0 && ("forecastplanned" in st || "forecastplannedvalue" in st) && jt.append("rect").attr("width", Ut / 2).attr("y", rt(yt.forecastplanned + yt.ordersplanned)).attr("height", rt(yt.ordersplanned) - rt(yt.forecastplanned + yt.ordersplanned)).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), jt.append("rect").attr("height", ft).attr("width", Ut).attr("fill-opacity", 0).on("click", function() {
          j.event.defaultPrevented || yt.orderstotal === 0 || (j.select("#tooltip").style("display", "none"), window.location = `${h}/forecast/demand/?noautofilter&item__name__ico=` + qt(k.rows[bt].item) + "&location__name__ico=" + qt(k.rows[bt].location) + "&customer__name__ico=" + qt(k.rows[bt].customer) + "&o=5a&due__gte=" + q[yt.bucket].startdate + "&o=5a&due__lt=" + q[yt.bucket].enddate, j.event.stopPropagation());
        }).on("mouseenter", function() {
          let ut = '<div style="text-align:center; font-weight:bold">' + q[yt.bucket].name + "</div><table>";
          for (const Bt of R) {
            const ue = F[Bt];
            (yt.future == 1 && ue.mode_future != "hide" || yt.past == 1 && ue.mode_past != "hide") && (ue.formatter == "currency" ? ut += "<tr><td>" + ue.name + '</td><td style="text-align:right">' + W[0] + Ct(yt[ue.key], 2) + W[1] + "</td></tr>" : ut += "<tr><td>" + ue.name + '</td><td style="text-align:right">' + Ct(yt[ue.key]) + "</td></tr>");
          }
          ut += "</table>", pt && pt.showTooltip(ut);
        }).on("mouseleave", () => pt && pt.hideTooltip()).on("mousemove", () => pt && pt.moveTooltip());
      });
      const Z = (yt, jt, ut) => {
        const Bt = j.svg.line().x((ue) => te(q[ue.bucket].name) + Ut / 2).y((ue) => rt(jt(ue)));
        Rt.append("svg:path").attr("class", "graphline").attr("stroke", ut).attr("d", Bt(ee));
      };
      ("orderstotal" in st || "orderstotalvalue" in st) && Z("orderstotal", (yt) => yt.orderstotal, "var(--frepple-color-orders-total, #8BBA00)"), ("forecasttotal" in st || "forecasttotalvalue" in st || "forecastoverride" in st || "forecastoverridevalue" in st) && (Z("forecasttotal", (yt) => yt.future == 1 ? yt.forecasttotal : 0, "var(--frepple-color-forecast, #FF0000)"), Z("forecasttotal", (yt) => yt.future != 1 ? yt.forecasttotal : 0, "var(--frepple-color-forecast-past, #FF7B00)")), ("backlog" in st || "backlogvalue" in st) && Z("backlog", (yt) => yt.backlog, "#090808");
      const Gt = j.svg.axis().scale(rt).orient("left").tickFormat(j.format("s"));
      if (!St && pt && pt.miniAxis)
        Rt.append("g").attr("class", "miniaxis").call(pt.miniAxis.bind(Gt));
      else {
        Rt.append("g").attr("class", "y axis").call(Gt);
        const yt = Math.ceil(q.length / ct * Ht * 10) || 1, jt = [];
        for (const ge in q) ge % yt === 0 && jt.push(q[ge].name);
        const ut = j.svg.axis().scale(te).tickValues(jt).orient("bottom");
        Rt.append("g").attr("class", "x axis").attr("transform", "translate(0," + ft + ")").call(ut);
        const Bt = Rt.append("g"), ue = [
          [Gn(u("open orders")), "var(--frepple-color-orders-open, #2B95EC)", "ordersopen"],
          [Gn(u("total orders")), "var(--frepple-color-orders-total, #8BBA00)", "orderstotal"],
          [Gn(u("forecast total")), "var(--frepple-color-forecast, #FF0000)", "forecasttotal"],
          [Gn(u("planned orders")), "var(--frepple-color-orders-planned, #7B5E08)", "ordersplanned"],
          [Gn(u("planned net forecast")), "var(--frepple-color-forecast-planned, #F6BD0F)", "forecastplanned"],
          [Gn(u("past forecast")), "var(--frepple-color-forecast-past, #FF7B00)", "forecasttotal"],
          [Gn(u("backlog")), "var(--frepple-color-backlog, #090808)", "backlog"]
        ];
        let ye = 0;
        for (const ge of ue)
          !(ge[2] in st) && !(ge[2] + "value" in st) || (Bt.append("rect").attr("x", ct + 82).attr("width", 18).attr("height", 18).style("fill", ge[1]).attr("transform", "translate(0," + (ye * 20 + 10) + ")"), Bt.append("text").attr("x", ct + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(ge[0]).attr("transform", "translate(0," + (ye * 20 + 10) + ")"), ye += 1);
      }
    });
  }
  function at(k, z) {
    B = k || null, z && vt(z, k);
  }
  function $t(k) {
    k && vt(k, B);
  }
  function Ft(k) {
    try {
      En(k || B);
    } catch {
    }
    B = null;
  }
  return {
    init: Lt,
    crosses: tt,
    mount: at,
    update: $t,
    destroy: Ft,
    installGlobals() {
      window.assureVisible = wt, window.getDirtyData = It, window.onChange = V, window.saveData = X;
    }
  };
}
function Gn(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
const Bd = {
  buffer: (h) => Od(h),
  resource: (h) => Pd(h),
  demand: (h) => Fd(h),
  demand_forecast: (h) => Ld(h),
  operation: (h) => qd(h),
  purchase_order_summary: (h) => kl({ ...h, kind: "purchase" }),
  distribution_order_summary: (h) => kl({ ...h, kind: "distribution" }),
  forecast: (h) => Dd(h)
};
function Id(h, u) {
  const M = Bd[h];
  return M ? M(u) : null;
}
const jd = { class: "row mt-3" }, Hd = { class: "col" }, Ud = { style: { position: "relative" } }, Gd = {
  key: 0,
  id: "filterform"
}, Wd = { class: "input-group d-inline-flex w-auto" }, Yd = ["placeholder"], Vd = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, Xd = ["innerHTML"], Qd = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Zd = { class: "col-auto d-flex ms-auto" }, Jd = { key: 0 }, Kd = ["href"], tp = { class: "row" }, ep = {
  id: "save_undo",
  class: "col-auto"
}, np = { class: "d-inline-block" }, rp = ["innerHTML"], ip = { class: "d-inline-block" }, op = ["innerHTML"], ap = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, sp = {
  key: 0,
  class: "btn-group me-1",
  role: "group"
}, lp = {
  __name: "FrepplePivotGrid",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    rendererFactory: { type: Function, default: null }
  },
  setup(h) {
    const u = h, M = Rr(), S = Af(), P = dn(null), A = dn(null), q = _e(() => u.meta.report || {}), B = _e(() => u.meta.permissions || {}), F = _e(() => ae(u.meta.post_title || u.meta.title || "")), R = _e(() => u.meta.help_url), W = _e(() => u.meta.mode || "table"), mt = _e(() => Array.isArray(u.meta.args) && u.meta.args.length > 0);
    let G = null, Lt = null;
    const Ct = _e(() => {
      const it = u.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(it).sort().map(
        (ft) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${ft}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${ae(Kt("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function qt() {
      const it = u.search && u.search.length > 0;
      return u.origin + (it ? u.search + "&format=json" : "?format=json");
    }
    function wt(it, ct) {
      return !it || !it.trim() ? ct : new Function("return [" + it + "];")();
    }
    function It(it, ct) {
      return !it || !it.trim() ? ct : new Function("return (" + it + ");")();
    }
    function V() {
      const it = wt(u.meta.colmodel, []), ct = u.meta.preferences || {};
      if (W.value === "graph")
        return [
          ...it,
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
      const ft = [
        ...it,
        {
          name: "columns",
          label: " ",
          sortable: !1,
          width: ct.label_width || 150,
          align: "left",
          formatter: window.grid.pivotcolumns,
          search: !1,
          frozen: !0,
          title: !1
        }
      ];
      for (const st of u.meta.timebuckets || [])
        ft.push({
          name: st.name,
          label: st.history ? `<i style="font-weight:normal">${st.name}</i>` : st.name,
          history: !!st.history,
          startdate: st.startdate,
          enddate: st.enddate,
          sortable: !1,
          width: 90,
          align: "center",
          formatter: (Nt, Ht, te) => G.crosses(Nt, Ht, te),
          search: !1,
          title: !1,
          headerTitle: st.header
        });
      return ft;
    }
    function X() {
      var Ht;
      window.reportkey = u.meta.reportkey, qi(u.meta), window.initialfilter = u.meta.filters || void 0, window.default_sort = u.meta.default_sort || "", window.currency = "";
      const it = It(
        u.meta.cross_list ? "[" + u.meta.cross_list + "]" : "",
        []
      ), ct = It(u.meta.cross_idx, []), ft = u.meta.timebuckets || [];
      window.cross = it, window.cross_idx = ct, window.timebuckets = ft, Yo({ timebuckets: ft, formatNumber: (Ht = window.grid) == null ? void 0 : Ht.formatNumber });
      const st = {
        prefix: M.prefix,
        t: Kt,
        dateStyleWithHours: !!u.meta.date_style_with_hours,
        store: M,
        extra: u.meta.extra || {},
        d3: Ae,
        graph: yn
      }, Nt = u.rendererFactory || ((te) => Id(u.meta.renderer, te));
      G = El(Nt, st), G && (G.init(it, ct, ft), typeof G.installGlobals == "function" && G.installGlobals());
    }
    function tt() {
      const it = window.jQuery, ct = q.value.editable && B.value.haschangeperm, ft = mt.value || W.value === "graph", st = {
        url: qt(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        loadBeforeSend: function(Nt) {
          try {
            Nt && M.menuVersion != null && Nt.setRequestHeader("X-Menu-Version", String(M.menuVersion));
          } catch {
          }
        },
        colModel: V(),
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
          if (it("#tooltip").css("display", "none"), window.bootstrap && window.bootstrap.Tooltip) {
            if (window.pivotTooltipList && window.pivotTooltipList.length)
              for (const Ht of window.pivotTooltipList)
                Ht && typeof Ht.dispose == "function" && Ht.dispose();
            window.pivotTooltipList = [];
            const Nt = document.querySelectorAll('#grid .fa-warning[data-bs-toggle="tooltip"]');
            window.pivotTooltipList = [...Nt].map(
              (Ht) => window.bootstrap.Tooltip.getOrCreateInstance(Ht, {
                container: "body",
                trigger: "hover",
                placement: Ht.getAttribute("data-bs-placement") || "left",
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
        onPaging: (Nt) => window.grid.saveColumnConfiguration(Nt),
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
        loadError: function(Nt) {
          if (Nt.status === 401) {
            window.location.reload();
            return;
          }
          it("#load_grid").show(), Nt.status === 200 ? (it("#curerror").html(Kt("Warning: no data found")), it("#grid").clearGridData()) : it("#curerror").html(Kt("Error") + ":&nbsp;" + Nt.status + "&nbsp;" + Nt.statusText);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (Nt) => Nt.item[Nt.cmName] === void 0 || Nt.item[Nt.cmName] === null || Nt.item[Nt.cmName] === ""
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (Nt) => Nt.item[Nt.cmName] === void 0 || Nt.item[Nt.cmName] === null || Nt.item[Nt.cmName] === ""
          }
        },
        height: q.value.height ? q.value.height : Math.max(150, it(window).height() - it("#grid").offset().top - q.value.heightmargin)
      };
      ct ? (st.cellsubmit = "clientArray", st.editurl = u.origin, st.beforeSaveCell = window.upload.select) : (st.onSelectRow = function() {
        it(this).resetSelection();
      }, st.formatCell = function(Nt, Ht, te, Ut, rt) {
        return window.editrow = Ut, window.editcol = rt, te;
      }), u.meta.filters && (st.postData = { filters: JSON.stringify(u.meta.filters) }, st.search = !0), ft && G ? st.loadComplete = (Nt) => {
        try {
          Nt && Nt.meta && M.setReportMeta(u.origin, Nt.meta);
        } catch {
        }
        try {
          Nt && Nt.preferences && (M.preferences = { ...M.preferences || {}, [u.meta.reportkey]: Nt.preferences }, qi({ preferences: Nt.preferences, favorites: Nt.preferences.favorites || {} }));
        } catch {
        }
        try {
          M.syncMenu && M.syncMenu(Nt);
        } catch {
        }
        try {
          Jo(G, P.value, Nt);
        } catch (Ht) {
          console.error("Failed to draw pivot graphs", Ht);
        }
      } : st.loadComplete = (Nt) => {
        try {
          M.syncMenu && M.syncMenu(Nt);
        } catch {
        }
      }, it("#grid").jqGrid(st), W.value === "table" && it("#grid").jqGrid("setFrozenColumns"), u.meta.filters && window.grid.getFilterGroup(it("#grid"), u.meta.filters, !0, it("#curfilter")), ct && it("th").bindFirst("click", window.upload.validateSort);
    }
    function vt(it) {
      u.search && u.search.length;
      const ct = (u.search || "").replace(/[?&]mode=(table|graph)/, ""), ft = `${ct}${ct.length ? "&" : "?"}mode=${it}`;
      S.push(S.currentRoute.value.path + ft);
    }
    function at() {
      window.upload.save();
    }
    function $t() {
      window.upload.undo();
    }
    function Ft() {
      M.showTimeBuckets();
    }
    function k() {
      window.grid.showExport(!1, u.meta.scenario_permissions);
    }
    function z() {
      window.grid.showCustomize(!0);
    }
    function U() {
      window.import_show("", void 0, !0);
    }
    function j() {
      window.grid.resetFilter();
    }
    function pt() {
      window.grid.showFilter();
    }
    function At(it) {
      window.grid.showFieldList(it.target);
    }
    function Wt(it) {
      window.grid.keyDownSearch(it);
    }
    Xo(async () => {
      if (await Nr(), X(), mt.value && St(), tt(), q.value.height) {
        const it = window.jQuery;
        it("#grid").gridResize({
          handles: "s",
          minHeight: q.value.height,
          resize: () => {
            clearTimeout(Lt), Lt = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", Jt);
    });
    function St() {
      var st, Nt;
      const it = window.jQuery, ct = A.value || (((Nt = (st = P.value) == null ? void 0 : st.querySelector) == null ? void 0 : Nt.call(st, "#graph")) ?? document.getElementById("graph"));
      if (!ct) return;
      const ft = it(window).height();
      it(ct).width(it(window).width() - 60).height(ft > 800 || ft < 550 ? W.value === "graph" ? 360 : 400 : ft - 450);
    }
    function Jt() {
      const it = window.jQuery;
      (mt.value || W.value === "graph") && it("#grid").jqGrid("getGridParam", "width") !== it("#content-main").width() && (St(), clearTimeout(Lt), Lt = setTimeout(() => it("#grid").trigger("reloadGrid"), 200)), it("#grid").setGridWidth(it("#content-main").width());
    }
    return Di(() => {
      const it = window.jQuery;
      if (window.removeEventListener("resize", Jt), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const ct of window.pivotTooltipList)
          ct && typeof ct.dispose == "function" && ct.dispose();
        window.pivotTooltipList = [];
      }
      try {
        Ko(G, P.value);
      } catch {
      }
      G = null, Yo();
      try {
        it("#grid").data("jqGrid") && it("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (it, ct) => {
      const ft = Sl("tooltip");
      return Xt(), Zt("div", {
        ref_key: "rootEl",
        ref: P
      }, [
        Dt("div", jd, [
          Dt("div", Hd, [
            Dt("h1", Ud, [
              rn(je(F.value), 1),
              Dt("small", null, [
                ct[5] || (ct[5] = rn("  ", -1)),
                q.value.filterable && !mt.value ? (Xt(), Zt("span", Gd, [
                  ct[3] || (ct[3] = Dt("span", { id: "curfilter" }, null, -1)),
                  ct[4] || (ct[4] = rn("   ", -1)),
                  Dt("div", Wd, [
                    Dt("input", {
                      id: "addsearch",
                      class: "form-control",
                      placeholder: kt(Kt)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: At,
                      onKeydown: Wt
                    }, null, 40, Yd),
                    pe((Xt(), Zt("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: pt
                    }, [...ct[2] || (ct[2] = [
                      Dt("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [ft, kt(Kt)("Filter editor")]
                    ]),
                    pe((Xt(), Zt("span", Vd, [
                      Dt("span", { innerHTML: Ct.value }, null, 8, Xd)
                    ])), [
                      [ft, kt(ae)(kt(Kt)("Bookmark your favorite report configurations"))]
                    ])
                  ]),
                  pe((Xt(), Zt("div", Qd, [
                    Dt("div", null, [
                      Dt("i", {
                        id: "resetfilter",
                        onClick: j,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [ft, kt(ae)(kt(Kt)("clear filters"))]
                  ])
                ])) : we("", !0),
                ct[6] || (ct[6] = rn("   ", -1)),
                ct[7] || (ct[7] = Dt("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          Dt("div", Zd, [
            R.value ? (Xt(), Zt("h1", Jd, [
              pe((Xt(), Zt("a", {
                class: "ms-1",
                href: "/static/doc/" + R.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...ct[8] || (ct[8] = [
                Dt("span", { class: "fa fa-question" }, null, -1)
              ])], 8, Kd)), [
                [ft, kt(ae)(kt(Kt)("help"))]
              ])
            ])) : we("", !0)
          ])
        ]),
        Dt("div", tp, [
          Dt("div", ep, [
            !h.meta.is_popup && q.value.editable && B.value.haschangeperm ? (Xt(), Zt(Wn, { key: 0 }, [
              pe((Xt(), Zt("span", np, [
                Dt("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: at,
                  innerHTML: kt(ae)(kt(Kt)("Save"))
                }, null, 8, rp)
              ])), [
                [ft, kt(ae)(kt(Kt)("save changes"))]
              ]),
              pe((Xt(), Zt("span", ip, [
                Dt("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: $t,
                  innerHTML: kt(ae)(kt(Kt)("Undo"))
                }, null, 8, op)
              ])), [
                [ft, kt(ae)(kt(Kt)("undo changes"))]
              ])
            ], 64)) : we("", !0)
          ]),
          Dt("div", ap, [
            q.value.hasTimeBuckets && !mt.value ? (Xt(), Zt("div", sp, [
              pe((Xt(), Zt("button", {
                "data-bs-placement": "top",
                class: hl(["btn", "btn-sm", "btn-primary", W.value === "table" ? "active" : ""]),
                type: "button",
                id: "gridmode",
                name: "mode",
                onClick: ct[0] || (ct[0] = (st) => vt("table"))
              }, [...ct[9] || (ct[9] = [
                Dt("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [ft, kt(ae)(kt(Kt)("display table"))]
              ]),
              pe((Xt(), Zt("button", {
                "data-bs-placement": "top",
                class: hl(["btn", "btn-sm", "btn-primary", W.value === "graph" ? "active" : ""]),
                type: "button",
                id: "graphmode",
                name: "mode",
                onClick: ct[1] || (ct[1] = (st) => vt("graph"))
              }, [...ct[10] || (ct[10] = [
                Dt("span", {
                  class: "fa fa-picture-o fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [ft, kt(ae)(kt(Kt)("display graph"))]
              ])
            ])) : we("", !0),
            q.value.hasTimeBuckets ? pe((Xt(), Zt("button", {
              key: 1,
              class: "btn btn-sm btn-primary me-1",
              onClick: Ft,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...ct[11] || (ct[11] = [
              Dt("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [ft, kt(ae)(kt(Kt)("set time horizon"))]
            ]) : we("", !0),
            q.value.editable && B.value.haschangeperm ? pe((Xt(), Zt("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
              onClick: U,
              "data-bs-placement": "top"
            }, [...ct[12] || (ct[12] = [
              Dt("span", {
                id: "csvimport",
                class: "fa fa-arrow-up"
              }, null, -1)
            ])])), [
              [ft, kt(ae)(kt(Kt)("Import CSV or Excel file"))]
            ]) : we("", !0),
            pe((Xt(), Zt("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: k,
              "data-bs-placement": "top"
            }, [...ct[13] || (ct[13] = [
              Dt("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [ft, kt(ae)(kt(Kt)("export as CSV or Excel file"))]
            ]),
            pe((Xt(), Zt("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: z,
              "data-bs-placement": "top"
            }, [...ct[14] || (ct[14] = [
              Dt("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [ft, kt(ae)(kt(Kt)("customize"))]
            ])
          ])
        ]),
        mt.value ? (Xt(), Zt("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: A,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : we("", !0),
        ct[15] || (ct[15] = Sf('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ], 512);
    };
  }
}, up = {
  key: 0,
  class: "alert alert-warning m-2",
  role: "alert"
}, Ap = {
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
    const S = h, P = M, { el: A, renderer: q, error: B, mount: F, update: R, remount: W } = Lf({
      factory: (mt) => S.factory(mt),
      rendererOptions: () => S.rendererOptions,
      data: () => S.data,
      mountArgs: () => S.mountArgs,
      autoResize: S.autoResize,
      onMount: (mt) => {
        P("mounted", mt), P("ready", mt);
      },
      onUpdate: (mt) => P("updated", mt)
    });
    return Tr(B, (mt) => {
      mt && P("error", mt);
    }), u({ el: A, renderer: q, mount: F, update: R, remount: W }), (mt, G) => (Xt(), Zt("div", {
      ref_key: "el",
      ref: A,
      class: "d3-chart",
      style: Al(h.style)
    }, [
      Cl(mt.$slots, "default"),
      kt(B) ? (Xt(), Zt("div", up, je(kt(Kt)("Chart could not be rendered.")), 1)) : we("", !0)
    ], 4));
  }
}, cp = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, fp = ["href"], zl = {
  __name: "NotFound",
  setup(h) {
    const u = Rr(), M = _e(() => u.base);
    return (S, P) => (Xt(), Zt("div", cp, [
      rn(je(kt(Kt)("Page not found:")) + " " + je(S.$route.path) + ". ", 1),
      Dt("a", {
        href: M.value + "/",
        class: "text-decoration-underline ms-2"
      }, je(kt(Kt)("Back to dashboard")), 9, fp)
    ]));
  }
}, dp = {
  key: 0,
  class: "text-center mt-5"
}, pp = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Ep = {
  __name: "GridReportView",
  setup(h) {
    const { meta: u, loading: M, error: S, isNotFound: P, reload: A, origin: q, search: B } = Nl(["grid", "pegging"]);
    return (F, R) => (Xt(), Zt("div", null, [
      kt(M) ? (Xt(), Zt("div", dp, [...R[1] || (R[1] = [
        Dt("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : kt(P) ? (Xt(), Li(zl, { key: 1 })) : kt(S) ? (Xt(), Zt("div", pp, [
        rn(je(kt(Kt)("Failed to load this report.")) + " ", 1),
        Dt("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: R[0] || (R[0] = Qo((...W) => kt(A) && kt(A)(...W), ["prevent"]))
        }, je(kt(Kt)("Retry")), 1)
      ])) : kt(u) ? (Xt(), Li(zd, {
        key: 3,
        meta: kt(u),
        origin: kt(q),
        search: kt(B)
      }, null, 8, ["meta", "origin", "search"])) : we("", !0)
    ]));
  }
}, hp = {
  key: 0,
  class: "text-center mt-5"
}, gp = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, $p = {
  __name: "PivotReportView",
  setup(h) {
    const { meta: u, loading: M, error: S, isNotFound: P, reload: A, origin: q, search: B } = Nl(["pivot"]);
    return (F, R) => (Xt(), Zt("div", null, [
      kt(M) ? (Xt(), Zt("div", hp, [...R[1] || (R[1] = [
        Dt("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : kt(P) ? (Xt(), Li(zl, { key: 1 })) : kt(S) ? (Xt(), Zt("div", gp, [
        rn(je(kt(Kt)("Failed to load this report.")) + " ", 1),
        Dt("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: R[0] || (R[0] = Qo((...W) => kt(A) && kt(A)(...W), ["prevent"]))
        }, je(kt(Kt)("Retry")), 1)
      ])) : kt(u) ? (Xt(), Li(lp, {
        key: 3,
        meta: kt(u),
        origin: kt(q),
        search: kt(B)
      }, null, 8, ["meta", "origin", "search"])) : we("", !0)
    ]));
  }
};
export {
  Ap as D3Chart,
  zd as FreppleGrid,
  lp as FrepplePivotGrid,
  Ep as GridReportView,
  zl as NotFound,
  bp as OP_MOUNT,
  xp as OP_MOUNTED,
  Mp as OP_UNMOUNT,
  kp as OP_UNMOUNTED,
  $p as PivotReportView,
  ml as THEME_BOOTSTRAP_ID,
  _l as THEME_FONTS_ID,
  An as apiFetch,
  gl as apiGet,
  Nf as apiPost,
  vl as applyTheme,
  ae as capfirst,
  En as clearScopedSvgs,
  qf as consumeEmbeddedBootstrap,
  Ae as d3,
  Bf as fetchReportPreferences,
  Ef as getCsrfToken,
  ta as getEmbeddedBootstrap,
  yn as graph,
  wp as interpolate,
  cr as measureSingle,
  Yn as measureWidth,
  vp as onJsonResponse,
  qi as publishPreferences,
  Sp as requestWidget,
  ur as resolveSingleElement,
  fr as resolveTargets,
  Kt as t,
  Lf as useD3Chart,
  Df as useReportMeta,
  Nl as useReportScreen,
  Rr as useSpaStore,
  Cp as useWidgetSnippet
};
