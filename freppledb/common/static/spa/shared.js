import { defineStore as xf } from "pinia";
import { shallowRef as Pi, onMounted as Vo, nextTick as Nr, watch as Tr, toValue as Ri, onBeforeUnmount as qi, toRaw as Oi, ref as dn, computed as _e, resolveDirective as kl, openBlock as Qt, createElementBlock as Zt, createElementVNode as Dt, createTextVNode as rn, toDisplayString as je, unref as kt, withDirectives as pe, createCommentVNode as we, Fragment as Wn, renderList as Mf, withModifiers as Qo, renderSlot as Sl, normalizeStyle as Cl, normalizeClass as pl, createStaticVNode as kf, createBlock as Fi } from "vue";
import { useRoute as Sf, useRouter as Cf } from "vue-router";
function Af() {
  const h = "csrftoken=", u = decodeURIComponent(document.cookie);
  for (let M of u.split(";"))
    if (M = M.trim(), M.indexOf(h) === 0) return M.substring(h.length);
  return "";
}
function Ef() {
  return "/data/login/?next=" + encodeURIComponent(location.pathname + location.search);
}
async function An(h, u = {}, M = null) {
  const L = (M && M.prefix || "") + h, A = (u.method || "GET").toUpperCase(), q = { "X-Requested-With": "XMLHttpRequest", ...u.headers || {} };
  u.body && !q["Content-Type"] && typeof u.body == "string" && (q["Content-Type"] = "application/json"), A !== "GET" && A !== "HEAD" && A !== "OPTIONS" && (q["X-CSRFToken"] = Af());
  const B = await fetch(L, {
    credentials: "same-origin",
    ...u,
    method: A,
    headers: q
  });
  if (B.status === 401)
    throw window.location.href = Ef(), new Error("Session expired");
  if (!B.ok) {
    const R = await B.text().catch(() => ""), W = new Error(`Request failed (${B.status})`);
    throw W.status = B.status, W.detail = R, W;
  }
  return (B.headers.get("content-type") || "").includes("application/json") ? B.json() : B.text();
}
function hl(h, u = null, M = {}) {
  return An(h, { ...M, method: "GET" }, u);
}
function $f(h, u, M = null, C = {}) {
  return An(
    h,
    {
      ...C,
      method: "POST",
      body: typeof u == "string" ? u : JSON.stringify(u)
    },
    M
  );
}
const gl = "spa-theme-bootstrap", ml = "spa-theme-fonts";
function _l(h) {
  return `/static/${h.replace(/^\/+/, "")}`;
}
function vl(h) {
  if (!h || typeof document > "u") return;
  let u = document.getElementById(gl);
  u || (u = document.createElement("link"), u.id = gl, u.rel = "stylesheet", document.head.appendChild(u)), u.href = _l(`css/${h}/bootstrap.min.css`);
  let M = document.getElementById(ml);
  M || (M = document.createElement("link"), M.id = ml, M.rel = "stylesheet", document.head.appendChild(M)), M.href = _l(`css/${h}/fonts.css`);
}
const Nf = 10;
function Tf() {
  const h = window.__SPA__ && window.__SPA__.breadcrumbs || [];
  return Array.isArray(h) ? h : [];
}
const zr = xf("spa", {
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
    breadcrumbs: Tf(),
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
    async refreshMenu() {
      try {
        const h = await An("/spa/api/bootstrap/", {}, this);
        return this.menu = h.menu || this.menu, this.menuVersion = h.menu_version || this.menuVersion, this.unreadMessages = h.unread_messages ?? this.unreadMessages, (h.spa_apps || h.spaApps) && (this.spaApps = h.spa_apps || h.spaApps), h;
      } catch (h) {
        throw console.warn("Failed to refresh the navigation menu", h), h;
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
    pushCrumb(h, u) {
      if (!h) return;
      const M = h.charAt(0).toUpperCase() + h.slice(1), C = this.breadcrumbs.slice(), L = C.findIndex((A) => A.title.toLowerCase() === M.toLowerCase());
      if (L !== -1)
        C.splice(L, 1), C.push({ title: M, url: u });
      else
        for (C.push({ title: M, url: u }); C.length > Nf; ) C.shift();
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
      const u = await $f("/settings/", h, this);
      if (h && typeof h == "object") {
        const M = { ...this.preferences || {} };
        for (const C of Object.keys(h))
          M[C] = { ...M[C] || {}, ...h[C] || {} };
        this.preferences = M;
      }
      return u;
    }
  }
});
function Kt(h) {
  return h ? typeof window < "u" && typeof window.gettext == "function" ? window.gettext(h) : h : "";
}
function vp(h, u) {
  return typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(h, u) : h;
}
function ae(h) {
  return h ? h.charAt(0).toUpperCase() + h.slice(1) : "";
}
const yp = "operationplan:mount-request", wp = "operationplan:mounted", bp = "operationplan:unmount-request", xp = "operationplan:unmounted";
function Mp(h, u, M = {}, C = 8e3) {
  return new Promise((L, A) => {
    const q = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let B = null;
    function P(R) {
      const W = R && R.detail ? R.detail : {};
      W.requestId === q && (B && clearTimeout(B), document.removeEventListener(u, P), W.ok ? L(W) : A(new Error(W.error || `operationplan widget ${h} failed`)));
    }
    document.addEventListener(u, P), B = setTimeout(() => {
      document.removeEventListener(u, P), A(new Error(`operationplan widget ${h} timed out`));
    }, C), document.dispatchEvent(new CustomEvent(h, { detail: { ...M, requestId: q } }));
  });
}
function zf(h) {
  return h && h.__esModule && Object.prototype.hasOwnProperty.call(h, "default") ? h.default : h;
}
var Go = { exports: {} }, yl;
function Rf() {
  return yl || (yl = 1, (function(h) {
    (function() {
      var u = {
        version: "3.5.17"
      }, M = [].slice, C = function(t) {
        return M.call(t);
      }, L = this.document;
      function A(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function q(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (L)
        try {
          C(L.documentElement.childNodes)[0].nodeType;
        } catch {
          C = function(e) {
            for (var n = e.length, r = new Array(n); n--; ) r[n] = e[n];
            return r;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), L)
        try {
          L.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var B = this.Element.prototype, P = B.setAttribute, R = B.setAttributeNS, W = this.CSSStyleDeclaration.prototype, gt = W.setProperty;
          B.setAttribute = function(e, n) {
            P.call(this, e, n + "");
          }, B.setAttributeNS = function(e, n, r) {
            R.call(this, e, n, r + "");
          }, W.setProperty = function(e, n, r) {
            gt.call(this, e, n + "", r);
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
        for (var e = -1, n = u.min(t, Bt), r = new Array(n); ++e < n; )
          for (var i = -1, o, s = r[e] = new Array(o); ++i < o; )
            s[i] = t[i][e];
        return r;
      };
      function Bt(t) {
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
        var r = [], i = Q(V(n)), o = -1, s;
        if (t *= i, e *= i, n *= i, n < 0) for (; (s = t + n * ++o) > e; ) r.push(s / i);
        else for (; (s = t + n * ++o) < e; ) r.push(s / i);
        return r;
      };
      function Q(t) {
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
        var n = new yt();
        if (t instanceof yt)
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
      function yt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var at = "__proto__", $t = "\0";
      tt(yt, {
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
        size: dt,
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
      function dt() {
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
          for (var f = -1, d = l.length, p = e[c++], _, b, g, m = new yt(), v; ++f < d; )
            (v = m.get(_ = p(b = l[f]))) ? v.push(b) : m.set(_, [b]);
          return a ? (b = a(), g = function(x, y) {
            b.set(x, o(a, y, c));
          }) : (b = {}, g = function(x, y) {
            b[x] = o(a, y, c);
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
        size: dt,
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
        for (var n = 0, r = ut.length; n < r; ++n) {
          var i = ut[n] + e;
          if (i in t) return i;
        }
      }
      var ut = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function ct() {
      }
      u.dispatch = function() {
        for (var t = new st(), e = -1, n = arguments.length; ++e < n; ) t[arguments[e]] = Pt(t);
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
      function Pt(t) {
        var e = [], n = new yt();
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
      function Ut() {
        u.event.preventDefault();
      }
      function te() {
        for (var t = u.event, e; e = t.sourceEvent; ) t = e;
        return t;
      }
      function Ht(t) {
        for (var e = new st(), n = 0, r = arguments.length; ++n < r; ) e[arguments[n]] = Pt(e);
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
      var rt = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, mt = {}.__proto__ ? function(t, e) {
        t.__proto__ = e;
      } : function(t, e) {
        for (var n in e) t[n] = e[n];
      };
      function pt(t) {
        return mt(t, xt), t;
      }
      var bt = function(t, e) {
        return e.querySelector(t);
      }, Tt = function(t, e) {
        return e.querySelectorAll(t);
      }, Yt = function(t, e) {
        var n = t.matches || t[it(t, "matchesSelector")];
        return Yt = function(r, i) {
          return n.call(r, i);
        }, Yt(t, e);
      };
      typeof Sizzle == "function" && (bt = function(t, e) {
        return Sizzle(t, e)[0] || null;
      }, Tt = Sizzle, Yt = Sizzle.matchesSelector), u.selection = function() {
        return u.select(L.documentElement);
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
        return pt(e);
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
            (r = s[a]) && (e.push(n = C(t.call(r, r.__data__, a, i))), n.parentNode = r);
        return pt(e);
      };
      function et(t) {
        return typeof t == "function" ? t : function() {
          return Tt(t, this);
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
          for (e in t) this.each(_t(e, t[e]));
          return this;
        }
        return this.each(_t(t, e));
      };
      function _t(t, e) {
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
      function It(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      xt.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node(), r = (t = jt(t)).length, i = -1;
            if (e = n.classList) {
              for (; ++i < r; ) if (!e.contains(t[i])) return !1;
            } else
              for (e = n.getAttribute("class"); ++i < r; ) if (!vt(t[i]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(ue(e, t[e]));
          return this;
        }
        return this.each(ue(t, e));
      };
      function vt(t) {
        return new RegExp("(?:^|\\s+)" + u.requote(t) + "(?:\\s+|$)", "g");
      }
      function jt(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function ue(t, e) {
        t = jt(t).map(ve);
        var n = t.length;
        function r() {
          for (var o = -1; ++o < n; ) t[o](this, e);
        }
        function i() {
          for (var o = -1, s = e.apply(this, arguments); ++o < n; ) t[o](this, s);
        }
        return typeof e == "function" ? i : r;
      }
      function ve(t) {
        var e = vt(t);
        return function(n, r) {
          if (i = n.classList) return r ? i.add(t) : i.remove(t);
          var i = n.getAttribute("class") || "";
          r ? (e.lastIndex = 0, e.test(i) || n.setAttribute("class", It(i + " " + t))) : n.setAttribute("class", It(i.replace(e, " ")));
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
        return t = Rr(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function Rr(t) {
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
        return t = Rr(t), e = ee(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, xt.remove = function() {
        return this.each(Di);
      };
      function Di() {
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
          var p, _ = f.length, b = d.length, g = Math.min(_, b), m = new Array(b), v = new Array(b), x = new Array(_), y, w;
          if (e) {
            var T = new yt(), N = new Array(_), E;
            for (p = -1; ++p < _; )
              (y = f[p]) && (T.has(E = e.call(y, y.__data__, p)) ? x[p] = y : T.set(E, y), N[p] = E);
            for (p = -1; ++p < b; )
              (y = T.get(E = e.call(d, w = d[p], p))) ? y !== !0 && (m[p] = y, y.__data__ = w) : v[p] = Vn(w), T.set(E, !0);
            for (p = -1; ++p < _; )
              p in N && T.get(N[p]) !== !0 && (x[p] = f[p]);
          } else {
            for (p = -1; ++p < g; )
              y = f[p], w = d[p], y ? (y.__data__ = w, m[p] = y) : v[p] = Vn(w);
            for (; p < b; ++p)
              v[p] = Vn(d[p]);
            for (; p < _; ++p)
              x[p] = f[p];
          }
          v.update = m, v.parentNode = m.parentNode = x.parentNode = f.parentNode, a.push(v), l.push(m), c.push(x);
        }
        var a = Pr([]), l = pt([]), c = pt([]);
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
        return pt(e);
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
        var e = C(arguments);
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
        return mt(t, Ne), t;
      }
      var Ne = [];
      u.selection.enter = Pr, u.selection.enter.prototype = Ne, Ne.append = xt.append, Ne.empty = xt.empty, Ne.node = xt.node, Ne.call = xt.call, Ne.size = xt.size, Ne.select = function(t) {
        for (var e = [], n, r, i, o, s, a = -1, l = this.length; ++a < l; ) {
          i = (o = this[a]).update, e.push(n = []), n.parentNode = o.parentNode;
          for (var c = -1, f = o.length; ++c < f; )
            (s = o[c]) ? (n.push(i[c] = r = t.call(o.parentNode, s.__data__, c, a)), r.__data__ = s.__data__) : n.push(null);
        }
        return pt(e);
      }, Ne.insert = function(t, e) {
        return arguments.length < 2 && (e = Bi(this)), xt.insert.call(this, t, e);
      };
      function Bi(t) {
        var e, n;
        return function(r, i, o) {
          var s = t[o].update, a = s.length, l;
          for (o != n && (n = o, e = 0), i >= e && (e = i + 1); !(l = s[e]) && ++e < a; ) ;
          return l;
        };
      }
      u.select = function(t) {
        var e;
        return typeof t == "string" ? (e = [bt(t, L)], e.parentNode = L.documentElement) : (e = [t], e.parentNode = A(t)), pt([e]);
      }, u.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = C(Tt(t, L)), e.parentNode = L.documentElement) : (e = C(t), e.parentNode = null), pt([e]);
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
        return i ? e ? l : a : e ? ct : c;
      }
      var pr = u.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      L && pr.forEach(function(t) {
        "on" + t in L && pr.remove(t);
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
        var e = ".dragsuppress-" + ++$, n = "click" + e, r = u.select(q(t)).on("touchmove" + e, Ut).on("dragstart" + e, Ut).on("selectstart" + e, Ut);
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
              Ut(), a();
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
        var t = Ht(i, "drag", "dragstart", "dragend"), e = null, n = o(ct, u.mouse, q, "mousemove", "mouseup"), r = o(zt, u.touch, St, "touchmove", "touchend");
        function i() {
          this.on("mousedown.drag", n).on("touchstart.drag", r);
        }
        function o(s, a, l, c, f) {
          return function() {
            var d = this, p = u.event.target.correspondingElement || u.event.target, _ = d.parentNode, b = t.of(d, arguments), g = 0, m = s(), v = ".drag" + (m == null ? "" : "-" + m), x, y = u.select(l(p)).on(c + v, N).on(f + v, E), w = J(p), T = a(_, m);
            e ? (x = e.apply(d, arguments), x = [x.x - T[0], x.y - T[1]]) : x = [0, 0], b({
              type: "dragstart"
            });
            function N() {
              var S = a(_, m), Y, K;
              S && (Y = S[0] - T[0], K = S[1] - T[1], g |= Y | K, T = S, b({
                type: "drag",
                x: S[0] + x[0],
                y: S[1] + x[1],
                dx: Y,
                dy: K
              }));
            }
            function E() {
              a(_, m) && (y.on(c + v, null).on(f + v, null), w(g), b({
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
        return arguments.length < 2 && (e = te().touches), e ? C(e).map(function(n) {
          var r = O(t, n);
          return r.identifier = n.identifier, r;
        }) : [];
      };
      var H = 1e-6, Vt = H * H, Et = Math.PI, ie = 2 * Et, xe = ie - H, oe = Et / 2, Nt = Et / 180, re = 180 / Et;
      function Oe(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function yn(t, e, n) {
        return (e[0] - t[0]) * (n[1] - t[1]) - (e[1] - t[1]) * (n[0] - t[0]);
      }
      function $n(t) {
        return t > 1 ? 0 : t < -1 ? Et : Math.acos(t);
      }
      function Qe(t) {
        return t > 1 ? oe : t < -1 ? -oe : Math.asin(t);
      }
      function ft(t) {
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
          var _ = Math.sqrt(f), b = (a * a - i * i + be * f) / (2 * i * Nn * _), g = (a * a - i * i - be * f) / (2 * a * Nn * _), m = Math.log(Math.sqrt(b * b + 1) - b), v = Math.log(Math.sqrt(g * g + 1) - g);
          p = (v - m) / ke, d = function(x) {
            var y = x * p, w = le(m), T = i / (Nn * _) * (w * Me(ke * y + m) - ft(m));
            return [n + T * l, r + T * c, i * w / le(ke * y + m)];
          };
        }
        return d.duration = p * 1e3, d;
      }, u.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, r, i = [960, 500], o = de, s = 250, a = 0, l = "mousedown.zoom", c = "mousemove.zoom", f = "mouseup.zoom", d, p = "touchstart.zoom", _, b = Ht(y, "zoomstart", "zoom", "zoomend"), g, m, v, x;
        Ue || (Ue = "onwheel" in L ? (he = function() {
          return -u.event.deltaY * (u.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in L ? (he = function() {
          return u.event.wheelDelta;
        }, "mousewheel") : (he = function() {
          return -u.event.detail;
        }, "MozMousePixelScroll"));
        function y(D) {
          D.on(l, ht).on(Ue + ".zoom", X).on("dblclick.zoom", ot).on(p, F);
        }
        y.event = function(D) {
          D.each(function() {
            var nt = b.of(this, arguments), Rt = t;
            Bn ? u.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, K(nt);
            }).tween("zoom:zoom", function() {
              var Xt = i[0], ne = i[1], se = n ? n[0] : Xt / 2, fe = n ? n[1] : ne / 2, Te = u.interpolateZoom([(se - t.x) / t.k, (fe - t.y) / t.k, Xt / t.k], [(se - Rt.x) / Rt.k, (fe - Rt.y) / Rt.k, Xt / Rt.k]);
              return function(Fe) {
                var ze = Te(Fe), qe = Xt / ze[2];
                this.__chart__ = t = {
                  x: se - ze[0] * qe,
                  y: fe - ze[1] * qe,
                  k: qe
                }, Mt(nt);
              };
            }).each("interrupt.zoom", function() {
              lt(nt);
            }).each("end.zoom", function() {
              lt(nt);
            }) : (this.__chart__ = t, K(nt), Mt(nt), lt(nt));
          });
        }, y.translate = function(D) {
          return arguments.length ? (t = {
            x: +D[0],
            y: +D[1],
            k: t.k
          }, Y(), y) : [t.x, t.y];
        }, y.scale = function(D) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, N(+D), Y(), y) : t.k;
        }, y.scaleExtent = function(D) {
          return arguments.length ? (o = D == null ? de : [+D[0], +D[1]], y) : o;
        }, y.center = function(D) {
          return arguments.length ? (r = D && [+D[0], +D[1]], y) : r;
        }, y.size = function(D) {
          return arguments.length ? (i = D && [+D[0], +D[1]], y) : i;
        }, y.duration = function(D) {
          return arguments.length ? (s = +D, y) : s;
        }, y.x = function(D) {
          return arguments.length ? (m = D, g = D.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, y) : m;
        }, y.y = function(D) {
          return arguments.length ? (x = D, v = D.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, y) : x;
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
        function S(D, nt, Rt, Xt) {
          D.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, N(Math.pow(2, Xt)), E(n = nt, Rt), D = u.select(D), s > 0 && (D = D.transition().duration(s)), D.call(y.event);
        }
        function Y() {
          m && m.domain(g.range().map(function(D) {
            return (D - t.x) / t.k;
          }).map(g.invert)), x && x.domain(v.range().map(function(D) {
            return (D - t.y) / t.k;
          }).map(v.invert));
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
        function ht() {
          var D = this, nt = b.of(D, arguments), Rt = 0, Xt = u.select(q(D)).on(c, fe).on(f, Te), ne = w(u.mouse(D)), se = J(D);
          Ei.call(D), K(nt);
          function fe() {
            Rt = 1, E(u.mouse(D), ne), Mt(nt);
          }
          function Te() {
            Xt.on(c, null).on(f, null), se(Rt), lt(nt);
          }
        }
        function F() {
          var D = this, nt = b.of(D, arguments), Rt = {}, Xt = 0, ne, se = ".zoom-" + u.event.changedTouches[0].identifier, fe = "touchmove" + se, Te = "touchend" + se, Fe = [], ze = u.select(D), qe = J(D);
          De(), K(nt), ze.on(l, null).on(p, De);
          function $e() {
            var en = u.touches(D);
            return ne = t.k, en.forEach(function(Ce) {
              Ce.identifier in Rt && (Rt[Ce.identifier] = w(Ce));
            }), en;
          }
          function De() {
            var en = u.event.target;
            u.select(en).on(fe, jn).on(Te, bf), Fe.push(en);
            for (var Ce = u.event.changedTouches, We = 0, un = Ce.length; We < un; ++We)
              Rt[Ce[We].identifier] = null;
            var Ye = $e(), lr = Date.now();
            if (Ye.length === 1) {
              if (lr - _ < 500) {
                var Hn = Ye[0];
                S(D, Hn, Rt[Hn.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), Ut();
              }
              _ = lr;
            } else if (Ye.length > 1) {
              var Hn = Ye[0], Cn = Ye[1], zi = Hn[0] - Cn[0], dl = Hn[1] - Cn[1];
              Xt = zi * zi + dl * dl;
            }
          }
          function jn() {
            var en = u.touches(D), Ce, We, un, Ye;
            Ei.call(D);
            for (var lr = 0, Hn = en.length; lr < Hn; ++lr, Ye = null)
              if (un = en[lr], Ye = Rt[un.identifier]) {
                if (We) break;
                Ce = un, We = Ye;
              }
            if (Ye) {
              var Cn = (Cn = un[0] - Ce[0]) * Cn + (Cn = un[1] - Ce[1]) * Cn, zi = Xt && Math.sqrt(Cn / Xt);
              Ce = [(Ce[0] + un[0]) / 2, (Ce[1] + un[1]) / 2], We = [(We[0] + Ye[0]) / 2, (We[1] + Ye[1]) / 2], N(zi * ne);
            }
            _ = null, E(Ce, We), Mt(nt);
          }
          function bf() {
            if (u.event.touches.length) {
              for (var en = u.event.changedTouches, Ce = 0, We = en.length; Ce < We; ++Ce)
                delete Rt[en[Ce].identifier];
              for (var un in Rt)
                return void $e();
            }
            u.selectAll(Fe).on(se, null), ze.on(l, ht).on(p, F), qe(), lt(nt);
          }
        }
        function X() {
          var D = b.of(this, arguments);
          d ? clearTimeout(d) : (Ei.call(this), e = w(n = r || u.mouse(this)), K(D)), d = setTimeout(function() {
            d = null, lt(D);
          }, 50), Ut(), N(Math.pow(2, he() * 2e-3) * t.k), E(n, e), Mt(D);
        }
        function ot() {
          var D = u.mouse(this), nt = Math.log(t.k) / Math.LN2;
          S(this, D, w(D), u.event.shiftKey ? Math.ceil(nt) - 1 : Math.floor(nt) + 1);
        }
        return u.rebind(y, b, "on");
      };
      var de = [0, 1 / 0], he, Ue;
      u.color = an;
      function an() {
      }
      an.prototype.toString = function() {
        return this.rgb() + "";
      }, u.hsl = Se;
      function Se(t, e, n) {
        return this instanceof Se ? (this.h = +t, this.s = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof Se ? new Se(t.h, t.s, t.l) : sa("" + t, la, Se) : new Se(t, e, n);
      }
      var Tn = Se.prototype = new an();
      Tn.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Se(this.h, this.s, this.l / t);
      }, Tn.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Se(this.h, this.s, t * this.l);
      }, Tn.rgb = function() {
        return Ii(this.h, this.s, this.l);
      };
      function Ii(t, e, n) {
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
      u.hcl = Xe;
      function Xe(t, e, n) {
        return this instanceof Xe ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof Xe ? new Xe(t.h, t.c, t.l) : t instanceof Ze ? oa(t.l, t.a, t.b) : oa((t = ua((t = u.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new Xe(t, e, n);
      }
      var ji = Xe.prototype = new an();
      ji.brighter = function(t) {
        return new Xe(this.h, this.c, Math.min(100, this.l + qr * (arguments.length ? t : 1)));
      }, ji.darker = function(t) {
        return new Xe(this.h, this.c, Math.max(0, this.l - qr * (arguments.length ? t : 1)));
      }, ji.rgb = function() {
        return Hi(this.h, this.c, this.l).rgb();
      };
      function Hi(t, e, n) {
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new Ze(n, Math.cos(t *= Nt) * e, Math.sin(t) * e);
      }
      u.lab = Ze;
      function Ze(t, e, n) {
        return this instanceof Ze ? (this.l = +t, this.a = +e, void (this.b = +n)) : arguments.length < 2 ? t instanceof Ze ? new Ze(t.l, t.a, t.b) : t instanceof Xe ? Hi(t.h, t.c, t.l) : ua((t = Le(t)).r, t.g, t.b) : new Ze(t, e, n);
      }
      var qr = 18, ea = 0.95047, na = 1, ra = 1.08883, Ui = Ze.prototype = new an();
      Ui.brighter = function(t) {
        return new Ze(Math.min(100, this.l + qr * (arguments.length ? t : 1)), this.a, this.b);
      }, Ui.darker = function(t) {
        return new Ze(Math.max(0, this.l - qr * (arguments.length ? t : 1)), this.a, this.b);
      }, Ui.rgb = function() {
        return ia(this.l, this.a, this.b);
      };
      function ia(t, e, n) {
        var r = (t + 16) / 116, i = r + e / 500, o = r - n / 200;
        return i = Gi(i) * ea, r = Gi(r) * na, o = Gi(o) * ra, new Le(Yi(3.2404542 * i - 1.5371385 * r - 0.4985314 * o), Yi(-0.969266 * i + 1.8760108 * r + 0.041556 * o), Yi(0.0556434 * i - 0.2040259 * r + 1.0572252 * o));
      }
      function oa(t, e, n) {
        return t > 0 ? new Xe(Math.atan2(n, e) * re, Math.sqrt(e * e + n * n), t) : new Xe(NaN, NaN, t);
      }
      function Gi(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function Wi(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function Yi(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      u.rgb = Le;
      function Le(t, e, n) {
        return this instanceof Le ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~n)) : arguments.length < 2 ? t instanceof Le ? new Le(t.r, t.g, t.b) : sa("" + t, Le, Ii) : new Le(t, e, n);
      }
      function aa(t) {
        return new Le(t >> 16, t >> 8 & 255, t & 255);
      }
      function Dr(t) {
        return aa(t) + "";
      }
      var Br = Le.prototype = new an();
      Br.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, n = this.g, r = this.b, i = 30;
        return !e && !n && !r ? new Le(i, i, i) : (e && e < i && (e = i), n && n < i && (n = i), r && r < i && (r = i), new Le(Math.min(255, e / t), Math.min(255, n / t), Math.min(255, r / t)));
      }, Br.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Le(t * this.r, t * this.g, t * this.b);
      }, Br.hsl = function() {
        return la(this.r, this.g, this.b);
      }, Br.toString = function() {
        return "#" + Qn(this.r) + Qn(this.g) + Qn(this.b);
      };
      function Qn(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function sa(t, e, n) {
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
      function la(t, e, n) {
        var r = Math.min(t /= 255, e /= 255, n /= 255), i = Math.max(t, e, n), o = i - r, s, a, l = (i + r) / 2;
        return o ? (a = l < 0.5 ? o / (i + r) : o / (2 - i - r), t == i ? s = (e - n) / o + (e < n ? 6 : 0) : e == i ? s = (n - t) / o + 2 : s = (t - e) / o + 4, s *= 60) : (s = NaN, a = l > 0 && l < 1 ? 0 : s), new Se(s, a, l);
      }
      function ua(t, e, n) {
        t = Vi(t), e = Vi(e), n = Vi(n);
        var r = Wi((0.4124564 * t + 0.3575761 * e + 0.1804375 * n) / ea), i = Wi((0.2126729 * t + 0.7151522 * e + 0.072175 * n) / na), o = Wi((0.0193339 * t + 0.119192 * e + 0.9503041 * n) / ra);
        return Ze(116 * i - 16, 500 * (r - i), 200 * (i - o));
      }
      function Vi(t) {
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
        Ir.set(t, aa(e));
      });
      function ce(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      u.functor = ce, u.xhr = Xi(St);
      function Xi(t) {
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
          if (!f && Ol(a) || f >= 200 && f < 300 || f === 304) {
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
        }, u.rebind(i, o, "on"), r == null ? i : i.get(Rl(r));
      }
      function Rl(t) {
        return t.length === 1 ? function(e, n) {
          t(e == null ? n : null);
        } : t;
      }
      function Ol(t) {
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
          var d = {}, p = {}, _ = [], b = c.length, g = 0, m = 0, v, x;
          function y() {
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
              var E = c.charCodeAt(g++), S = 1;
              if (E === 10) x = !0;
              else if (E === 13)
                x = !0, c.charCodeAt(g) === 10 && (++g, ++S);
              else if (E !== r) continue;
              return c.slice(T, g - S);
            }
            return c.slice(T);
          }
          for (; (v = y()) !== p; ) {
            for (var w = []; v !== d && v !== p; )
              w.push(v), v = y();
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
      var Hr, Ur, Gr, Wr, ca = this[it(this, "requestAnimationFrame")] || function(t) {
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
        return Ur ? Ur.n = o : Hr = o, Ur = o, Gr || (Wr = clearTimeout(Wr), Gr = 1, ca(Zi)), o;
      }
      function Zi() {
        var t = fa(), e = da() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(Wr), Wr = setTimeout(Zi, e)), Gr = 0) : (Gr = 1, ca(Zi));
      }
      u.timer.flush = function() {
        fa(), da();
      };
      function fa() {
        for (var t = Date.now(), e = Hr; e; )
          t >= e.t && e.c(t - e.t) && (e.c = null), e = e.n;
        return t;
      }
      function da() {
        for (var t, e = Hr, n = 1 / 0; e; )
          e.c ? (e.t < n && (n = e.t), e = (t = e).n) : e = t ? t.n = e.n : Hr = e.n;
        return Ur = t, n;
      }
      function Ji(t, e) {
        return e - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      u.round = function(t, e) {
        return e ? Math.round(t * (e = Math.pow(10, e))) / e : Math.round(t);
      };
      var Pl = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Fl);
      u.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = u.round(t, Ji(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), Pl[8 + n / 3];
      };
      function Fl(t, e) {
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
      function Ll(t) {
        var e = t.decimal, n = t.thousands, r = t.grouping, i = t.currency, o = r && n ? function(s, a) {
          for (var l = s.length, c = [], f = 0, d = r[0], p = 0; l > 0 && d > 0 && (p + d + 1 > a && (d = Math.max(1, a - p)), c.push(s.substring(l -= d, l + d)), !((p += d + 1) > a)); )
            d = r[f = (f + 1) % r.length];
          return c.reverse().join(n);
        } : St;
        return function(s) {
          var a = pa.exec(s), l = a[1] || " ", c = a[2] || ">", f = a[3] || "-", d = a[4] || "", p = a[5], _ = +a[6], b = a[7], g = a[8], m = a[9], v = 1, x = "", y = "", w = !1, T = !0;
          switch (g && (g = +g.substring(1)), (p || l === "0" && c === "=") && (p = l = "0", c = "="), m) {
            case "n":
              b = !0, m = "g";
              break;
            case "%":
              v = 100, y = "%", m = "f";
              break;
            case "p":
              v = 100, y = "%", m = "r";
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
              v = -1, m = "r";
              break;
          }
          d === "$" && (x = i[0], y = i[1]), m == "r" && !g && (m = "g"), g != null && (m == "g" ? g = Math.max(1, Math.min(21, g)) : (m == "e" || m == "f") && (g = Math.max(0, Math.min(20, g)))), m = ql.get(m) || Dl;
          var N = p && b;
          return function(E) {
            var S = y;
            if (w && E % 1) return "";
            var Y = E < 0 || E === 0 && 1 / E < 0 ? (E = -E, "-") : f === "-" ? "" : f;
            if (v < 0) {
              var K = u.formatPrefix(E, g);
              E = K.scale(E), S = K.symbol + y;
            } else
              E *= v;
            E = m(E, g);
            var Mt = E.lastIndexOf("."), lt, ht;
            if (Mt < 0) {
              var F = T ? E.lastIndexOf("e") : -1;
              F < 0 ? (lt = E, ht = "") : (lt = E.substring(0, F), ht = E.substring(F));
            } else
              lt = E.substring(0, Mt), ht = e + E.substring(Mt + 1);
            !p && b && (lt = o(lt, 1 / 0));
            var X = x.length + lt.length + ht.length + (N ? 0 : Y.length), ot = X < _ ? new Array(X = _ - X + 1).join(l) : "";
            return N && (lt = o(ot + lt, ot.length ? _ - ht.length : 1 / 0)), Y += x, E = lt + ht, (c === "<" ? Y + E + ot : c === ">" ? ot + Y + E : c === "^" ? ot.substring(0, X >>= 1) + Y + E + ot.substring(X) : Y + (N ? E : ot + E)) + S;
          };
        };
      }
      var pa = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, ql = u.map({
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
          return (t = u.round(t, Ji(t, e))).toFixed(Math.max(0, Math.min(20, Ji(t * (1 + 1e-15), e))));
        }
      });
      function Dl(t) {
        return t + "";
      }
      var Ot = u.time = {}, Ee = Date;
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
      function zn(t, e, n) {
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
      Ot.year = zn(function(t) {
        return t = Ot.day(t), t.setMonth(0, 1), t;
      }, function(t, e) {
        t.setFullYear(t.getFullYear() + e);
      }, function(t) {
        return t.getFullYear();
      }), Ot.years = Ot.year.range, Ot.years.utc = Ot.year.utc.range, Ot.day = zn(function(t) {
        var e = new Ee(2e3, 0);
        return e.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), e;
      }, function(t, e) {
        t.setDate(t.getDate() + e);
      }, function(t) {
        return t.getDate() - 1;
      }), Ot.days = Ot.day.range, Ot.days.utc = Ot.day.utc.range, Ot.dayOfYear = function(t) {
        var e = Ot.year(t);
        return Math.floor((t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, e) {
        e = 7 - e;
        var n = Ot[t] = zn(function(r) {
          return (r = Ot.day(r)).setDate(r.getDate() - (r.getDay() + e) % 7), r;
        }, function(r, i) {
          r.setDate(r.getDate() + Math.floor(i) * 7);
        }, function(r) {
          var i = Ot.year(r).getDay();
          return Math.floor((Ot.dayOfYear(r) + (i + e) % 7) / 7) - (i !== e);
        });
        Ot[t + "s"] = n.range, Ot[t + "s"].utc = n.utc.range, Ot[t + "OfYear"] = function(r) {
          var i = Ot.year(r).getDay();
          return Math.floor((Ot.dayOfYear(r) + (i + e) % 7) / 7);
        };
      }), Ot.week = Ot.sunday, Ot.weeks = Ot.sunday.range, Ot.weeks.utc = Ot.sunday.utc.range, Ot.weekOfYear = Ot.sundayOfYear;
      function Bl(t) {
        var e = t.dateTime, n = t.date, r = t.time, i = t.periods, o = t.days, s = t.shortDays, a = t.months, l = t.shortMonths;
        function c(F) {
          var X = F.length;
          function ot(D) {
            for (var nt = [], Rt = -1, Xt = 0, ne, se, fe; ++Rt < X; )
              F.charCodeAt(Rt) === 37 && (nt.push(F.slice(Xt, Rt)), (se = ha[ne = F.charAt(++Rt)]) != null && (ne = F.charAt(++Rt)), (fe = w[ne]) && (ne = fe(D, se ?? (ne === "e" ? " " : "0"))), nt.push(ne), Xt = Rt + 1);
            return nt.push(F.slice(Xt, Rt)), nt.join("");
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
            }, Rt = f(nt, F, D, 0);
            if (Rt != D.length) return null;
            "p" in nt && (nt.H = nt.H % 12 + nt.p * 12);
            var Xt = nt.Z != null && Ee !== hn, ne = new (Xt ? hn : Ee)();
            return "j" in nt ? ne.setFullYear(nt.y, 0, nt.j) : "W" in nt || "U" in nt ? ("w" in nt || (nt.w = "W" in nt ? 1 : 0), ne.setFullYear(nt.y, 0, 1), ne.setFullYear(nt.y, 0, "W" in nt ? (nt.w + 6) % 7 + nt.W * 7 - (ne.getDay() + 5) % 7 : nt.w + nt.U * 7 - (ne.getDay() + 6) % 7)) : ne.setFullYear(nt.y, nt.m, nt.d), ne.setHours(nt.H + (nt.Z / 100 | 0), nt.M + nt.Z % 100, nt.S, nt.L), Xt ? ne._ : ne;
          }, ot.toString = function() {
            return F;
          }, ot;
        }
        function f(F, X, ot, D) {
          for (var nt, Rt, Xt, ne = 0, se = X.length, fe = ot.length; ne < se; ) {
            if (D >= fe) return -1;
            if (nt = X.charCodeAt(ne++), nt === 37) {
              if (Xt = X.charAt(ne++), Rt = T[Xt in ha ? X.charAt(ne++) : Xt], !Rt || (D = Rt(F, ot, D)) < 0) return -1;
            } else if (nt != ot.charCodeAt(D++))
              return -1;
          }
          return D;
        }
        c.utc = function(F) {
          var X = c(F);
          function ot(D) {
            try {
              Ee = hn;
              var nt = new Ee();
              return nt._ = D, X(nt);
            } finally {
              Ee = Date;
            }
          }
          return ot.parse = function(D) {
            try {
              Ee = hn;
              var nt = X.parse(D);
              return nt && nt._;
            } finally {
              Ee = Date;
            }
          }, ot.toString = X.toString, ot;
        }, c.multi = c.utc.multi = eu;
        var d = u.map(), p = Qr(o), _ = Xr(o), b = Qr(s), g = Xr(s), m = Qr(a), v = Xr(a), x = Qr(l), y = Xr(l);
        i.forEach(function(F, X) {
          d.set(F.toLowerCase(), X);
        });
        var w = {
          a: function(F) {
            return s[F.getDay()];
          },
          A: function(F) {
            return o[F.getDay()];
          },
          b: function(F) {
            return l[F.getMonth()];
          },
          B: function(F) {
            return a[F.getMonth()];
          },
          c: c(e),
          d: function(F, X) {
            return Pe(F.getDate(), X, 2);
          },
          e: function(F, X) {
            return Pe(F.getDate(), X, 2);
          },
          H: function(F, X) {
            return Pe(F.getHours(), X, 2);
          },
          I: function(F, X) {
            return Pe(F.getHours() % 12 || 12, X, 2);
          },
          j: function(F, X) {
            return Pe(1 + Ot.dayOfYear(F), X, 3);
          },
          L: function(F, X) {
            return Pe(F.getMilliseconds(), X, 3);
          },
          m: function(F, X) {
            return Pe(F.getMonth() + 1, X, 2);
          },
          M: function(F, X) {
            return Pe(F.getMinutes(), X, 2);
          },
          p: function(F) {
            return i[+(F.getHours() >= 12)];
          },
          S: function(F, X) {
            return Pe(F.getSeconds(), X, 2);
          },
          U: function(F, X) {
            return Pe(Ot.sundayOfYear(F), X, 2);
          },
          w: function(F) {
            return F.getDay();
          },
          W: function(F, X) {
            return Pe(Ot.mondayOfYear(F), X, 2);
          },
          x: c(n),
          X: c(r),
          y: function(F, X) {
            return Pe(F.getFullYear() % 100, X, 2);
          },
          Y: function(F, X) {
            return Pe(F.getFullYear() % 1e4, X, 4);
          },
          Z: Kl,
          "%": function() {
            return "%";
          }
        }, T = {
          a: N,
          A: E,
          b: S,
          B: Y,
          c: K,
          d: ma,
          e: ma,
          H: _a,
          I: _a,
          j: Ql,
          L: Jl,
          m: Vl,
          M: Xl,
          p: ht,
          S: Zl,
          U: jl,
          w: Il,
          W: Hl,
          x: Mt,
          X: lt,
          y: Gl,
          Y: Ul,
          Z: Wl,
          "%": tu
        };
        function N(F, X, ot) {
          b.lastIndex = 0;
          var D = b.exec(X.slice(ot));
          return D ? (F.w = g.get(D[0].toLowerCase()), ot + D[0].length) : -1;
        }
        function E(F, X, ot) {
          p.lastIndex = 0;
          var D = p.exec(X.slice(ot));
          return D ? (F.w = _.get(D[0].toLowerCase()), ot + D[0].length) : -1;
        }
        function S(F, X, ot) {
          x.lastIndex = 0;
          var D = x.exec(X.slice(ot));
          return D ? (F.m = y.get(D[0].toLowerCase()), ot + D[0].length) : -1;
        }
        function Y(F, X, ot) {
          m.lastIndex = 0;
          var D = m.exec(X.slice(ot));
          return D ? (F.m = v.get(D[0].toLowerCase()), ot + D[0].length) : -1;
        }
        function K(F, X, ot) {
          return f(F, w.c.toString(), X, ot);
        }
        function Mt(F, X, ot) {
          return f(F, w.x.toString(), X, ot);
        }
        function lt(F, X, ot) {
          return f(F, w.X.toString(), X, ot);
        }
        function ht(F, X, ot) {
          var D = d.get(X.slice(ot, ot += 2).toLowerCase());
          return D == null ? -1 : (F.p = D, ot);
        }
        return c;
      }
      var ha = {
        "-": "",
        _: " ",
        0: "0"
      }, me = /^\s*\d+/, ga = /^%/;
      function Pe(t, e, n) {
        var r = t < 0 ? "-" : "", i = (r ? -t : t) + "", o = i.length;
        return r + (o < n ? new Array(n - o + 1).join(e) + i : i);
      }
      function Qr(t) {
        return new RegExp("^(?:" + t.map(u.requote).join("|") + ")", "i");
      }
      function Xr(t) {
        for (var e = new yt(), n = -1, r = t.length; ++n < r; ) e.set(t[n].toLowerCase(), n);
        return e;
      }
      function Il(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 1));
        return r ? (t.w = +r[0], n + r[0].length) : -1;
      }
      function jl(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n));
        return r ? (t.U = +r[0], n + r[0].length) : -1;
      }
      function Hl(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n));
        return r ? (t.W = +r[0], n + r[0].length) : -1;
      }
      function Ul(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 4));
        return r ? (t.y = +r[0], n + r[0].length) : -1;
      }
      function Gl(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 2));
        return r ? (t.y = Yl(+r[0]), n + r[0].length) : -1;
      }
      function Wl(t, e, n) {
        return /^[+-]\d{4}$/.test(e = e.slice(n, n + 5)) ? (t.Z = -e, n + 5) : -1;
      }
      function Yl(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function Vl(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 2));
        return r ? (t.m = r[0] - 1, n + r[0].length) : -1;
      }
      function ma(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 2));
        return r ? (t.d = +r[0], n + r[0].length) : -1;
      }
      function Ql(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 3));
        return r ? (t.j = +r[0], n + r[0].length) : -1;
      }
      function _a(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 2));
        return r ? (t.H = +r[0], n + r[0].length) : -1;
      }
      function Xl(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 2));
        return r ? (t.M = +r[0], n + r[0].length) : -1;
      }
      function Zl(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 2));
        return r ? (t.S = +r[0], n + r[0].length) : -1;
      }
      function Jl(t, e, n) {
        me.lastIndex = 0;
        var r = me.exec(e.slice(n, n + 3));
        return r ? (t.L = +r[0], n + r[0].length) : -1;
      }
      function Kl(t) {
        var e = t.getTimezoneOffset(), n = e > 0 ? "-" : "+", r = V(e) / 60 | 0, i = V(e) % 60;
        return n + Pe(r, "0", 2) + Pe(i, "0", 2);
      }
      function tu(t, e, n) {
        ga.lastIndex = 0;
        var r = ga.exec(e.slice(n, n + 1));
        return r ? n + r[0].length : -1;
      }
      function eu(t) {
        for (var e = t.length, n = -1; ++n < e; ) t[n][0] = this(t[n][0]);
        return function(r) {
          for (var i = 0, o = t[i]; !o[1](r); ) o = t[++i];
          return o[0](r);
        };
      }
      u.locale = function(t) {
        return {
          numberFormat: Ll(t),
          timeFormat: Bl(t)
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
      function Ki() {
      }
      Ki.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          ya(t, this.t, Zr), ya(Zr.s, this.s, this), this.s ? this.t += Zr.t : this.s = Zr.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var Zr = new Ki();
      function ya(t, e, n) {
        var r = n.s = t + e, i = r - t, o = r - i;
        n.t = t - o + (e - i);
      }
      u.geo.stream = function(t, e) {
        t && wa.hasOwnProperty(t.type) ? wa[t.type](t, e) : Jr(t, e);
      };
      function Jr(t, e) {
        t && ba.hasOwnProperty(t.type) && ba[t.type](t, e);
      }
      var wa = {
        Feature: function(t, e) {
          Jr(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var n = t.features, r = -1, i = n.length; ++r < i; ) Jr(n[r].geometry, e);
        }
      }, ba = {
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
          to(t.coordinates, e, 0);
        },
        MultiLineString: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) to(n[r], e, 0);
        },
        Polygon: function(t, e) {
          xa(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) xa(n[r], e);
        },
        GeometryCollection: function(t, e) {
          for (var n = t.geometries, r = -1, i = n.length; ++r < i; ) Jr(n[r], e);
        }
      };
      function to(t, e, n) {
        var r = -1, i = t.length - n, o;
        for (e.lineStart(); ++r < i; ) o = t[r], e.point(o[0], o[1], o[2]);
        e.lineEnd();
      }
      function xa(t, e) {
        var n = -1, r = t.length;
        for (e.polygonStart(); ++n < r; ) to(t[n], e, 1);
        e.polygonEnd();
      }
      u.geo.area = function(t) {
        return Kr = 0, u.geo.stream(t, Ie), Kr;
      };
      var Kr, Rn = new Ki(), Ie = {
        sphere: function() {
          Kr += 4 * Et;
        },
        point: ct,
        lineStart: ct,
        lineEnd: ct,
        polygonStart: function() {
          Rn.reset(), Ie.lineStart = nu;
        },
        polygonEnd: function() {
          var t = 2 * Rn;
          Kr += t < 0 ? 4 * Et + t : t, Ie.lineStart = Ie.lineEnd = Ie.point = ct;
        }
      };
      function nu() {
        var t, e, n, r, i;
        Ie.point = function(s, a) {
          Ie.point = o, n = (t = s) * Nt, r = Math.cos(a = (e = a) * Nt / 2 + Et / 4), i = Math.sin(a);
        };
        function o(s, a) {
          s *= Nt, a = a * Nt / 2 + Et / 4;
          var l = s - n, c = l >= 0 ? 1 : -1, f = c * l, d = Math.cos(a), p = Math.sin(a), _ = i * p, b = r * d + _ * Math.cos(f), g = _ * c * Math.sin(f);
          Rn.add(Math.atan2(g, b)), n = s, r = d, i = p;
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
      function Xn(t, e) {
        return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
      }
      function eo(t, e) {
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
        return [Math.atan2(t[1], t[0]), Qe(t[2])];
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
            d.point = m, d.lineStart = v, d.lineEnd = x, l = 0, Ie.polygonStart();
          },
          polygonEnd: function() {
            Ie.polygonEnd(), d.point = p, d.lineStart = b, d.lineEnd = g, Rn < 0 ? (t = -(n = 180), e = -(r = 90)) : l > H ? r = 90 : l < -H && (e = -90), f[0] = t, f[1] = n;
          }
        };
        function p(N, E) {
          c.push(f = [t = N, n = N]), E < e && (e = E), E > r && (r = E);
        }
        function _(N, E) {
          var S = On([N * Nt, E * Nt]);
          if (a) {
            var Y = Xn(a, S), K = [Y[1], -Y[0], 0], Mt = Xn(K, Y);
            ni(Mt), Mt = ri(Mt);
            var lt = N - i, ht = lt > 0 ? 1 : -1, F = Mt[0] * re * ht, X = V(lt) > 180;
            if (X ^ (ht * i < F && F < ht * N)) {
              var ot = Mt[1] * re;
              ot > r && (r = ot);
            } else if (F = (F + 360) % 360 - 180, X ^ (ht * i < F && F < ht * N)) {
              var ot = -Mt[1] * re;
              ot < e && (e = ot);
            } else
              E < e && (e = E), E > r && (r = E);
            X ? N < i ? y(t, N) > y(t, n) && (n = N) : y(N, n) > y(t, n) && (t = N) : n >= t ? (N < t && (t = N), N > n && (n = N)) : N > i ? y(t, N) > y(t, n) && (n = N) : y(N, n) > y(t, n) && (t = N);
          } else
            p(N, E);
          a = S, i = N;
        }
        function b() {
          d.point = _;
        }
        function g() {
          f[0] = t, f[1] = n, d.point = p, a = null;
        }
        function m(N, E) {
          if (a) {
            var S = N - i;
            l += V(S) > 180 ? S + (S > 0 ? 360 : -360) : S;
          } else o = N, s = E;
          Ie.point(N, E), _(N, E);
        }
        function v() {
          Ie.lineStart();
        }
        function x() {
          m(o, s), Ie.lineEnd(), V(l) > H && (t = -(n = 180)), f[0] = t, f[1] = n, a = null;
        }
        function y(N, E) {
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
            for (var S = 1, Y = c[0], K, Mt = [Y]; S < E; ++S)
              K = c[S], T(K[0], Y) || T(K[1], Y) ? (y(Y[0], K[1]) > y(Y[0], Y[1]) && (Y[1] = K[1]), y(K[0], Y[1]) > y(Y[0], Y[1]) && (Y[0] = K[0])) : Mt.push(Y = K);
            for (var lt = -1 / 0, ht, E = Mt.length - 1, S = 0, Y = Mt[E], K; S <= E; Y = K, ++S)
              K = Mt[S], (ht = y(Y[1], K[0])) > lt && (lt = ht, t = K[0], n = Y[1]);
          }
          return c = f = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, r]];
        };
      })(), u.geo.centroid = function(t) {
        gr = oi = Pn = Fn = mn = wn = bn = sn = Zn = Jn = xn = 0, u.geo.stream(t, Je);
        var e = Zn, n = Jn, r = xn, i = e * e + n * n + r * r;
        return i < Vt && (e = wn, n = bn, r = sn, oi < H && (e = Pn, n = Fn, r = mn), i = e * e + n * n + r * r, i < Vt) ? [NaN, NaN] : [Math.atan2(n, e) * re, Qe(r / Math.sqrt(i)) * re];
      };
      var gr, oi, Pn, Fn, mn, wn, bn, sn, Zn, Jn, xn, Je = {
        sphere: ct,
        point: no,
        lineStart: Ma,
        lineEnd: ka,
        polygonStart: function() {
          Je.lineStart = ru;
        },
        polygonEnd: function() {
          Je.lineStart = Ma;
        }
      };
      function no(t, e) {
        t *= Nt;
        var n = Math.cos(e *= Nt);
        mr(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function mr(t, e, n) {
        ++gr, Pn += (t - Pn) / gr, Fn += (e - Fn) / gr, mn += (n - mn) / gr;
      }
      function Ma() {
        var t, e, n;
        Je.point = function(i, o) {
          i *= Nt;
          var s = Math.cos(o *= Nt);
          t = s * Math.cos(i), e = s * Math.sin(i), n = Math.sin(o), Je.point = r, mr(t, e, n);
        };
        function r(i, o) {
          i *= Nt;
          var s = Math.cos(o *= Nt), a = s * Math.cos(i), l = s * Math.sin(i), c = Math.sin(o), f = Math.atan2(Math.sqrt((f = e * c - n * l) * f + (f = n * a - t * c) * f + (f = t * l - e * a) * f), t * a + e * l + n * c);
          oi += f, wn += f * (t + (t = a)), bn += f * (e + (e = l)), sn += f * (n + (n = c)), mr(t, e, n);
        }
      }
      function ka() {
        Je.point = no;
      }
      function ru() {
        var t, e, n, r, i;
        Je.point = function(s, a) {
          t = s, e = a, Je.point = o, s *= Nt;
          var l = Math.cos(a *= Nt);
          n = l * Math.cos(s), r = l * Math.sin(s), i = Math.sin(a), mr(n, r, i);
        }, Je.lineEnd = function() {
          o(t, e), Je.lineEnd = ka, Je.point = no;
        };
        function o(s, a) {
          s *= Nt;
          var l = Math.cos(a *= Nt), c = l * Math.cos(s), f = l * Math.sin(s), d = Math.sin(a), p = r * d - i * f, _ = i * c - n * d, b = n * f - r * c, g = Math.sqrt(p * p + _ * _ + b * b), m = n * c + r * f + i * d, v = g && -$n(m) / g, x = Math.atan2(g, m);
          Zn += v * p, Jn += v * _, xn += v * b, oi += x, wn += x * (n + (n = c)), bn += x * (r + (r = f)), sn += x * (i + (i = d)), mr(n, r, i);
        }
      }
      function Sa(t, e) {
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
      function Ca(t, e, n, r, i) {
        var o = [], s = [];
        if (t.forEach(function(g) {
          if (!((m = g.length - 1) <= 0)) {
            var m, v = g[0], x = g[m];
            if (ii(v, x)) {
              i.lineStart();
              for (var y = 0; y < m; ++y) i.point((v = g[y])[0], v[1]);
              i.lineEnd();
              return;
            }
            var w = new ai(v, g, null, !0), T = new ai(v, null, w, !1);
            w.o = T, o.push(w), s.push(T), w = new ai(x, g, null, !1), T = new ai(x, null, w, !0), w.o = T, o.push(w), s.push(T);
          }
        }), s.sort(e), Aa(o), Aa(s), !!o.length) {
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
      function Aa(t) {
        if (e = t.length) {
          for (var e, n = 0, r = t[0], i; ++n < e; )
            r.n = i = t[n], i.p = r, r = i;
          r.n = i = t[0], i.p = r;
        }
      }
      function ai(t, e, n, r) {
        this.x = t, this.z = e, this.o = n, this.e = r, this.v = !1, this.n = this.p = null;
      }
      function Ea(t, e, n, r) {
        return function(i, o) {
          var s = e(o), a = i.invert(r[0], r[1]), l = {
            point: c,
            lineStart: d,
            lineEnd: p,
            polygonStart: function() {
              l.point = y, l.lineStart = w, l.lineEnd = T, _ = [], v = [];
            },
            polygonEnd: function() {
              l.point = c, l.lineStart = d, l.lineEnd = p, _ = u.merge(_);
              var N = uu(a, v);
              _.length ? (m || (o.polygonStart(), m = !0), Ca(_, ou, N, n, o)) : N && (m || (o.polygonStart(), m = !0), o.lineStart(), n(null, null, 1, o), o.lineEnd()), m && (o.polygonEnd(), m = !1), _ = v = null;
            },
            sphere: function() {
              o.polygonStart(), o.lineStart(), n(null, null, 1, o), o.lineEnd(), o.polygonEnd();
            }
          };
          function c(N, E) {
            var S = i(N, E);
            t(N = S[0], E = S[1]) && o.point(N, E);
          }
          function f(N, E) {
            var S = i(N, E);
            s.point(S[0], S[1]);
          }
          function d() {
            l.point = f, s.lineStart();
          }
          function p() {
            l.point = c, s.lineEnd();
          }
          var _, b = $a(), g = e(b), m = !1, v, x;
          function y(N, E) {
            x.push([N, E]);
            var S = i(N, E);
            g.point(S[0], S[1]);
          }
          function w() {
            g.lineStart(), x = [];
          }
          function T() {
            y(x[0][0], x[0][1]), g.lineEnd();
            var N = g.clean(), E = b.buffer(), S, Y = E.length;
            if (x.pop(), v.push(x), x = null, !!Y) {
              if (N & 1) {
                S = E[0];
                var Y = S.length - 1, K = -1, Mt;
                if (Y > 0) {
                  for (m || (o.polygonStart(), m = !0), o.lineStart(); ++K < Y; ) o.point((Mt = S[K])[0], Mt[1]);
                  o.lineEnd();
                }
                return;
              }
              Y > 1 && N & 2 && E.push(E.pop().concat(E.shift())), _.push(E.filter(iu));
            }
          }
          return l;
        };
      }
      function iu(t) {
        return t.length > 1;
      }
      function $a() {
        var t = [], e;
        return {
          lineStart: function() {
            t.push(e = []);
          },
          point: function(n, r) {
            e.push([n, r]);
          },
          lineEnd: ct,
          buffer: function() {
            var n = t;
            return t = [], e = null, n;
          },
          rejoin: function() {
            t.length > 1 && t.push(t.pop().concat(t.shift()));
          }
        };
      }
      function ou(t, e) {
        return ((t = t.x)[0] < 0 ? t[1] - oe - H : oe - t[1]) - ((e = e.x)[0] < 0 ? e[1] - oe - H : oe - e[1]);
      }
      var Na = Ea(_r, au, lu, [-Et, -Et / 2]);
      function au(t) {
        var e = NaN, n = NaN, r = NaN, i;
        return {
          lineStart: function() {
            t.lineStart(), i = 1;
          },
          point: function(o, s) {
            var a = o > 0 ? Et : -Et, l = V(o - e);
            V(l - Et) < H ? (t.point(e, n = (n + s) / 2 > 0 ? oe : -oe), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), t.point(o, n), i = 0) : r !== a && l >= Et && (V(e - r) < H && (e -= r * H), V(o - a) < H && (o -= a * H), n = su(e, n, o, s), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), i = 0), t.point(e = o, n = s), r = a;
          },
          lineEnd: function() {
            t.lineEnd(), e = n = NaN;
          },
          clean: function() {
            return 2 - i;
          }
        };
      }
      function su(t, e, n, r) {
        var i, o, s = Math.sin(t - n);
        return V(s) > H ? Math.atan((Math.sin(e) * (o = Math.cos(r)) * Math.sin(n) - Math.sin(r) * (i = Math.cos(e)) * Math.sin(t)) / (i * o * s)) : (e + r) / 2;
      }
      function lu(t, e, n, r) {
        var i;
        if (t == null)
          i = n * oe, r.point(-Et, i), r.point(0, i), r.point(Et, i), r.point(Et, 0), r.point(Et, -i), r.point(0, -i), r.point(-Et, -i), r.point(-Et, 0), r.point(-Et, i);
        else if (V(t[0] - e[0]) > H) {
          var o = t[0] < e[0] ? Et : -Et;
          i = n * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
        } else
          r.point(e[0], e[1]);
      }
      function uu(t, e) {
        var n = t[0], r = t[1], i = [Math.sin(n), -Math.cos(n), 0], o = 0, s = 0;
        Rn.reset();
        for (var a = 0, l = e.length; a < l; ++a) {
          var c = e[a], f = c.length;
          if (f)
            for (var d = c[0], p = d[0], _ = d[1] / 2 + Et / 4, b = Math.sin(_), g = Math.cos(_), m = 1; ; ) {
              m === f && (m = 0), t = c[m];
              var v = t[0], x = t[1] / 2 + Et / 4, y = Math.sin(x), w = Math.cos(x), T = v - p, N = T >= 0 ? 1 : -1, E = N * T, S = E > Et, Y = b * y;
              if (Rn.add(Math.atan2(Y * N * Math.sin(E), g * w + Y * Math.cos(E))), o += S ? T + N * ie : T, S ^ p >= n ^ v >= n) {
                var K = Xn(On(d), On(t));
                ni(K);
                var Mt = Xn(i, K);
                ni(Mt);
                var lt = (S ^ T >= 0 ? -1 : 1) * Qe(Mt[2]);
                (r > lt || r === lt && (K[0] || K[1])) && (s += S ^ T >= 0 ? 1 : -1);
              }
              if (!m++) break;
              p = v, b = y, g = w, d = t;
            }
        }
        return (o < -H || o < H && Rn < -H) ^ s & 1;
      }
      function cu(t) {
        var e = Math.cos(t), n = e > 0, r = V(e) > H, i = lo(t, 6 * Nt);
        return Ea(o, s, i, n ? [0, -t] : [-Et, t - Et]);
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
              var v = [g, m], x, y = o(g, m), w = n ? y ? 0 : l(g, m) : y ? l(g + (g < 0 ? Et : -Et), m) : 0;
              if (!f && (_ = p = y) && c.lineStart(), y !== p && (x = a(f, v), (ii(f, x) || ii(v, x)) && (v[0] += H, v[1] += H, y = o(v[0], v[1]))), y !== p)
                b = 0, y ? (c.lineStart(), x = a(v, f), c.point(x[0], x[1])) : (x = a(f, v), c.point(x[0], x[1]), c.lineEnd()), f = x;
              else if (r && f && n ^ y) {
                var T;
                !(w & d) && (T = a(v, f, !0)) && (b = 0, n ? (c.lineStart(), c.point(T[0][0], T[0][1]), c.point(T[1][0], T[1][1]), c.lineEnd()) : (c.point(T[1][0], T[1][1]), c.lineEnd(), c.lineStart(), c.point(T[0][0], T[0][1])));
              }
              y && (!f || !ii(f, v)) && c.point(v[0], v[1]), f = v, p = y, d = w;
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
          var p = On(c), _ = On(f), b = [1, 0, 0], g = Xn(p, _), m = ti(g, g), v = g[0], x = m - v * v;
          if (!x) return !d && c;
          var y = e * m / x, w = -e * v / x, T = Xn(b, g), N = ei(b, y), E = ei(g, w);
          eo(N, E);
          var S = T, Y = ti(N, S), K = ti(S, S), Mt = Y * Y - K * (ti(N, N) - 1);
          if (!(Mt < 0)) {
            var lt = Math.sqrt(Mt), ht = ei(S, (-Y - lt) / K);
            if (eo(ht, N), ht = ri(ht), !d) return ht;
            var F = c[0], X = f[0], ot = c[1], D = f[1], nt;
            X < F && (nt = F, F = X, X = nt);
            var Rt = X - F, Xt = V(Rt - Et) < H, ne = Xt || Rt < H;
            if (!Xt && D < ot && (nt = ot, ot = D, D = nt), ne ? Xt ? ot + D > 0 ^ ht[1] < (V(ht[0] - F) < H ? ot : D) : ot <= ht[1] && ht[1] <= D : Rt > Et ^ (F <= ht[0] && ht[0] <= X)) {
              var se = ei(S, (-Y + lt) / K);
              return eo(se, N), [ht, ri(se)];
            }
          }
        }
        function l(c, f) {
          var d = n ? t : Et - t, p = 0;
          return c < -d ? p |= 1 : c > d && (p |= 2), f < -d ? p |= 4 : f > d && (p |= 8), p;
        }
      }
      function Ta(t, e, n, r) {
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
          var l = a, c = $a(), f = Ta(t, e, n, r), d, p, _, b = {
            point: x,
            lineStart: Mt,
            lineEnd: lt,
            polygonStart: function() {
              a = c, d = [], p = [], K = !0;
            },
            polygonEnd: function() {
              a = l, d = u.merge(d);
              var F = g([t, r]), X = K && F, ot = d.length;
              (X || ot) && (a.polygonStart(), X && (a.lineStart(), m(null, null, 1, a), a.lineEnd()), ot && Ca(d, o, F, m, a), a.polygonEnd()), d = p = _ = null;
            }
          };
          function g(F) {
            for (var X = 0, ot = p.length, D = F[1], nt = 0; nt < ot; ++nt)
              for (var Rt = 1, Xt = p[nt], ne = Xt.length, se = Xt[0], fe; Rt < ne; ++Rt)
                fe = Xt[Rt], se[1] <= D ? fe[1] > D && yn(se, fe, F) > 0 && ++X : fe[1] <= D && yn(se, fe, F) < 0 && --X, se = fe;
            return X !== 0;
          }
          function m(F, X, ot, D) {
            var nt = 0, Rt = 0;
            if (F == null || (nt = i(F, ot)) !== (Rt = i(X, ot)) || s(F, X) < 0 ^ ot > 0)
              do
                D.point(nt === 0 || nt === 3 ? t : n, nt > 1 ? r : e);
              while ((nt = (nt + ot + 4) % 4) !== Rt);
            else
              D.point(X[0], X[1]);
          }
          function v(F, X) {
            return t <= F && F <= n && e <= X && X <= r;
          }
          function x(F, X) {
            v(F, X) && a.point(F, X);
          }
          var y, w, T, N, E, S, Y, K;
          function Mt() {
            b.point = ht, p && p.push(_ = []), Y = !0, S = !1, N = E = NaN;
          }
          function lt() {
            d && (ht(y, w), T && S && c.rejoin(), d.push(c.buffer())), b.point = x, S && a.lineEnd();
          }
          function ht(F, X) {
            F = Math.max(-si, Math.min(si, F)), X = Math.max(-si, Math.min(si, X));
            var ot = v(F, X);
            if (p && _.push([F, X]), Y)
              y = F, w = X, T = ot, Y = !1, ot && (a.lineStart(), a.point(F, X));
            else if (ot && S) a.point(F, X);
            else {
              var D = {
                a: {
                  x: N,
                  y: E
                },
                b: {
                  x: F,
                  y: X
                }
              };
              f(D) ? (S || (a.lineStart(), a.point(D.a.x, D.a.y)), a.point(D.b.x, D.b.y), ot || a.lineEnd(), K = !1) : ot && (a.lineStart(), a.point(F, X), K = !1);
            }
            N = F, E = X, S = ot;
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
      function ro(t) {
        var e = 0, n = Et / 3, r = ao(t), i = r(e, n);
        return i.parallels = function(o) {
          return arguments.length ? r(e = o[0] * Et / 180, n = o[1] * Et / 180) : [e / Et * 180, n / Et * 180];
        }, i;
      }
      function Ra(t, e) {
        var n = Math.sin(t), r = (n + Math.sin(e)) / 2, i = 1 + n * (2 * r - n), o = Math.sqrt(i) / r;
        function s(a, l) {
          var c = Math.sqrt(i - 2 * r * Math.sin(l)) / r;
          return [c * Math.sin(a *= r), o - c * Math.cos(a)];
        }
        return s.invert = function(a, l) {
          var c = o - l;
          return [Math.atan2(a, c) / r, Qe((i - (a * a + c * c) * r * r) / (2 * r))];
        }, s;
      }
      (u.geo.conicEqualArea = function() {
        return ro(Ra);
      }).raw = Ra, u.geo.albers = function() {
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
      var io, oo, Mn = {
        point: ct,
        lineStart: ct,
        lineEnd: ct,
        polygonStart: function() {
          oo = 0, Mn.lineStart = fu;
        },
        polygonEnd: function() {
          Mn.lineStart = Mn.lineEnd = Mn.point = ct, io += V(oo / 2);
        }
      };
      function fu() {
        var t, e, n, r;
        Mn.point = function(o, s) {
          Mn.point = i, t = n = o, e = r = s;
        };
        function i(o, s) {
          oo += r * o - n * s, n = o, r = s;
        }
        Mn.lineEnd = function() {
          i(t, e);
        };
      }
      var li, ui, ci, fi, du = {
        point: pu,
        lineStart: ct,
        lineEnd: ct,
        polygonStart: ct,
        polygonEnd: ct
      };
      function pu(t, e) {
        t < li && (li = t), t > ci && (ci = t), e < ui && (ui = e), e > fi && (fi = e);
      }
      function hu() {
        var t = Oa(4.5), e = [], n = {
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
            return t = Oa(l), n;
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
      function Oa(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var Ke = {
        point: Ln,
        lineStart: Pa,
        lineEnd: Fa,
        polygonStart: function() {
          Ke.lineStart = gu;
        },
        polygonEnd: function() {
          Ke.point = Ln, Ke.lineStart = Pa, Ke.lineEnd = Fa;
        }
      };
      function Ln(t, e) {
        Pn += t, Fn += e, ++mn;
      }
      function Pa() {
        var t, e;
        Ke.point = function(r, i) {
          Ke.point = n, Ln(t = r, e = i);
        };
        function n(r, i) {
          var o = r - t, s = i - e, a = Math.sqrt(o * o + s * s);
          wn += a * (t + r) / 2, bn += a * (e + i) / 2, sn += a, Ln(t = r, e = i);
        }
      }
      function Fa() {
        Ke.point = Ln;
      }
      function gu() {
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
      function mu(t) {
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
          result: ct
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
      function La(t) {
        var e = 0.5, n = Math.cos(30 * Nt), r = 16;
        function i(l) {
          return (r ? s : o)(l);
        }
        function o(l) {
          return Da(l, function(c, f) {
            c = t(c, f), l.point(c[0], c[1]);
          });
        }
        function s(l) {
          var c, f, d, p, _, b, g, m, v, x, y, w, T = {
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
          function N(ht, F) {
            ht = t(ht, F), l.point(ht[0], ht[1]);
          }
          function E() {
            m = NaN, T.point = S, l.lineStart();
          }
          function S(ht, F) {
            var X = On([ht, F]), ot = t(ht, F);
            a(m, v, g, x, y, w, m = ot[0], v = ot[1], g = ht, x = X[0], y = X[1], w = X[2], r, l), l.point(m, v);
          }
          function Y() {
            T.point = N, l.lineEnd();
          }
          function K() {
            E(), T.point = Mt, T.lineEnd = lt;
          }
          function Mt(ht, F) {
            S(c = ht, F), f = m, d = v, p = x, _ = y, b = w, T.point = S;
          }
          function lt() {
            a(m, v, g, x, y, w, f, d, c, p, _, b, r, l), T.lineEnd = Y, Y();
          }
          return T;
        }
        function a(l, c, f, d, p, _, b, g, m, v, x, y, w, T) {
          var N = b - l, E = g - c, S = N * N + E * E;
          if (S > 4 * e && w--) {
            var Y = d + v, K = p + x, Mt = _ + y, lt = Math.sqrt(Y * Y + K * K + Mt * Mt), ht = Math.asin(Mt /= lt), F = V(V(Mt) - 1) < H || V(f - m) < H ? (f + m) / 2 : Math.atan2(K, Y), X = t(F, ht), ot = X[0], D = X[1], nt = ot - l, Rt = D - c, Xt = E * nt - N * Rt;
            (Xt * Xt / S > e || V((N * nt + E * Rt) / S - 0.5) > 0.3 || d * v + p * x + _ * y < n) && (a(l, c, f, d, p, _, ot, D, F, Y /= lt, K /= lt, Mt, w, T), T.point(ot, D), a(ot, D, F, Y, K, Mt, b, g, m, v, x, y, w, T));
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
          return io = 0, u.geo.stream(l, r(Mn)), io;
        }, s.centroid = function(l) {
          return Pn = Fn = mn = wn = bn = sn = Zn = Jn = xn = 0, u.geo.stream(l, r(Ke)), xn ? [Zn / xn, Jn / xn] : sn ? [wn / sn, bn / sn] : mn ? [Pn / mn, Fn / mn] : [NaN, NaN];
        }, s.bounds = function(l) {
          return ci = fi = -(li = ui = 1 / 0), u.geo.stream(l, r(du)), [[li, ui], [ci, fi]];
        }, s.projection = function(l) {
          return arguments.length ? (r = (e = l) ? l.stream || _u(l) : St, a()) : e;
        }, s.context = function(l) {
          return arguments.length ? (i = (n = l) == null ? new hu() : new mu(l), typeof t != "function" && i.pointRadius(t), a()) : n;
        }, s.pointRadius = function(l) {
          return arguments.length ? (t = typeof l == "function" ? l : (i.pointRadius(+l), +l), s) : t;
        };
        function a() {
          return o = null, s;
        }
        return s.projection(u.geo.albersUsa()).context(null);
      };
      function _u(t) {
        var e = La(function(n, r) {
          return t([n * re, r * re]);
        });
        return function(n) {
          return Ba(e(n));
        };
      }
      u.geo.transform = function(t) {
        return {
          stream: function(e) {
            var n = new qa(e);
            for (var r in t) n[r] = t[r];
            return n;
          }
        };
      };
      function qa(t) {
        this.stream = t;
      }
      qa.prototype = {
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
      function Da(t, e) {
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
      u.geo.projection = kn, u.geo.projectionMutator = ao;
      function kn(t) {
        return ao(function() {
          return t;
        })();
      }
      function ao(t) {
        var e, n, r, i = La(function(S, Y) {
          return S = e(S, Y), [S[0] * o + _, b - S[1] * o];
        }), o = 150, s = 480, a = 250, l = 0, c = 0, f = 0, d = 0, p = 0, _, b, g = Na, m = St, v = null, x = null, y;
        function w(S) {
          return S = r(S[0] * Nt, S[1] * Nt), [S[0] * o + _, b - S[1] * o];
        }
        function T(S) {
          return S = r.invert((S[0] - _) / o, (b - S[1]) / o), S && [S[0] * re, S[1] * re];
        }
        w.stream = function(S) {
          return y && (y.valid = !1), y = Ba(g(n, i(m(S)))), y.valid = !0, y;
        }, w.clipAngle = function(S) {
          return arguments.length ? (g = S == null ? (v = S, Na) : cu((v = +S) * Nt), E()) : v;
        }, w.clipExtent = function(S) {
          return arguments.length ? (x = S, m = S ? za(S[0][0], S[0][1], S[1][0], S[1][1]) : St, E()) : x;
        }, w.scale = function(S) {
          return arguments.length ? (o = +S, N()) : o;
        }, w.translate = function(S) {
          return arguments.length ? (s = +S[0], a = +S[1], N()) : [s, a];
        }, w.center = function(S) {
          return arguments.length ? (l = S[0] % 360 * Nt, c = S[1] % 360 * Nt, N()) : [l * re, c * re];
        }, w.rotate = function(S) {
          return arguments.length ? (f = S[0] % 360 * Nt, d = S[1] % 360 * Nt, p = S.length > 2 ? S[2] % 360 * Nt : 0, N()) : [f * re, d * re, p * re];
        }, u.rebind(w, i, "precision");
        function N() {
          r = Sa(n = so(f, d, p), e);
          var S = e(l, c);
          return _ = s - S[0] * o, b = a + S[1] * o, E();
        }
        function E() {
          return y && (y.valid = !1, y = null), w;
        }
        return function() {
          return e = t.apply(this, arguments), w.invert = e.invert && T, N();
        };
      }
      function Ba(t) {
        return Da(t, function(e, n) {
          t.point(e * Nt, n * Nt);
        });
      }
      function vr(t, e) {
        return [t, e];
      }
      (u.geo.equirectangular = function() {
        return kn(vr);
      }).raw = vr.invert = vr, u.geo.rotation = function(t) {
        t = so(t[0] % 360 * Nt, t[1] * Nt, t.length > 2 ? t[2] * Nt : 0);
        function e(n) {
          return n = t(n[0] * Nt, n[1] * Nt), n[0] *= re, n[1] *= re, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * Nt, n[1] * Nt), n[0] *= re, n[1] *= re, n;
        }, e;
      };
      function Ia(t, e) {
        return [t > Et ? t - ie : t < -Et ? t + ie : t, e];
      }
      Ia.invert = vr;
      function so(t, e, n) {
        return t ? e || n ? Sa(Ha(t), Ua(e, n)) : Ha(t) : e || n ? Ua(e, n) : Ia;
      }
      function ja(t) {
        return function(e, n) {
          return e += t, [e > Et ? e - ie : e < -Et ? e + ie : e, n];
        };
      }
      function Ha(t) {
        var e = ja(t);
        return e.invert = ja(-t), e;
      }
      function Ua(t, e) {
        var n = Math.cos(t), r = Math.sin(t), i = Math.cos(e), o = Math.sin(e);
        function s(a, l) {
          var c = Math.cos(l), f = Math.cos(a) * c, d = Math.sin(a) * c, p = Math.sin(l), _ = p * n + f * r;
          return [Math.atan2(d * i - _ * o, f * n - p * r), Qe(_ * i + d * o)];
        }
        return s.invert = function(a, l) {
          var c = Math.cos(l), f = Math.cos(a) * c, d = Math.sin(a) * c, p = Math.sin(l), _ = p * i - d * o;
          return [Math.atan2(d * i + p * o, f * n + _ * r), Qe(_ * n - f * r)];
        }, s;
      }
      u.geo.circle = function() {
        var t = [0, 0], e, n = 6, r;
        function i() {
          var o = typeof t == "function" ? t.apply(this, arguments) : t, s = so(-o[0] * Nt, -o[1] * Nt, 0).invert, a = [];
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
          return arguments.length ? (r = lo((e = +o) * Nt, n * Nt), i) : e;
        }, i.precision = function(o) {
          return arguments.length ? (r = lo(e * Nt, (n = +o) * Nt), i) : n;
        }, i.angle(90);
      };
      function lo(t, e) {
        var n = Math.cos(t), r = Math.sin(t);
        return function(i, o, s, a) {
          var l = s * e;
          i != null ? (i = Ga(n, i), o = Ga(n, o), (s > 0 ? i < o : i > o) && (i += s * ie)) : (i = t + s * ie, o = t - 0.5 * l);
          for (var c, f = i; s > 0 ? f > o : f < o; f -= l)
            a.point((c = ri([n, -r * Math.cos(f), -r * Math.sin(f)]))[0], c[1]);
        };
      }
      function Ga(t, e) {
        var n = On(e);
        n[0] -= t, ni(n);
        var r = $n(-n[1]);
        return ((-n[2] < 0 ? -r : r) + 2 * Math.PI - H) % (2 * Math.PI);
      }
      u.geo.distance = function(t, e) {
        var n = (e[0] - t[0]) * Nt, r = t[1] * Nt, i = e[1] * Nt, o = Math.sin(n), s = Math.cos(n), a = Math.sin(r), l = Math.cos(r), c = Math.sin(i), f = Math.cos(i), d;
        return Math.atan2(Math.sqrt((d = f * o) * d + (d = l * c - a * f * s) * d), a * c + l * f * s);
      }, u.geo.graticule = function() {
        var t, e, n, r, i, o, s, a, l = 10, c = l, f = 90, d = 360, p, _, b, g, m = 2.5;
        function v() {
          return {
            type: "MultiLineString",
            coordinates: x()
          };
        }
        function x() {
          return u.range(Math.ceil(r / f) * f, n, f).map(b).concat(u.range(Math.ceil(a / d) * d, s, d).map(g)).concat(u.range(Math.ceil(e / l) * l, t, l).filter(function(y) {
            return V(y % f) > H;
          }).map(p)).concat(u.range(Math.ceil(o / c) * c, i, c).filter(function(y) {
            return V(y % d) > H;
          }).map(_));
        }
        return v.lines = function() {
          return x().map(function(y) {
            return {
              type: "LineString",
              coordinates: y
            };
          });
        }, v.outline = function() {
          return {
            type: "Polygon",
            coordinates: [b(r).concat(g(s).slice(1), b(n).reverse().slice(1), g(a).reverse().slice(1))]
          };
        }, v.extent = function(y) {
          return arguments.length ? v.majorExtent(y).minorExtent(y) : v.minorExtent();
        }, v.majorExtent = function(y) {
          return arguments.length ? (r = +y[0][0], n = +y[1][0], a = +y[0][1], s = +y[1][1], r > n && (y = r, r = n, n = y), a > s && (y = a, a = s, s = y), v.precision(m)) : [[r, a], [n, s]];
        }, v.minorExtent = function(y) {
          return arguments.length ? (e = +y[0][0], t = +y[1][0], o = +y[0][1], i = +y[1][1], e > t && (y = e, e = t, t = y), o > i && (y = o, o = i, i = y), v.precision(m)) : [[e, o], [t, i]];
        }, v.step = function(y) {
          return arguments.length ? v.majorStep(y).minorStep(y) : v.minorStep();
        }, v.majorStep = function(y) {
          return arguments.length ? (f = +y[0], d = +y[1], v) : [f, d];
        }, v.minorStep = function(y) {
          return arguments.length ? (l = +y[0], c = +y[1], v) : [l, c];
        }, v.precision = function(y) {
          return arguments.length ? (m = +y, p = Wa(o, i, 90), _ = Ya(e, t, m), b = Wa(a, s, 90), g = Ya(r, n, m), v) : m;
        }, v.majorExtent([[-180, -90 + H], [180, 90 - H]]).minorExtent([[-180, -80 - H], [180, 80 + H]]);
      };
      function Wa(t, e, n) {
        var r = u.range(t, e - H, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [i, o];
          });
        };
      }
      function Ya(t, e, n) {
        var r = u.range(t, e - H, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [o, i];
          });
        };
      }
      function uo(t) {
        return t.source;
      }
      function co(t) {
        return t.target;
      }
      u.geo.greatArc = function() {
        var t = uo, e, n = co, r;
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
        return vu(t[0] * Nt, t[1] * Nt, e[0] * Nt, e[1] * Nt);
      };
      function vu(t, e, n, r) {
        var i = Math.cos(e), o = Math.sin(e), s = Math.cos(r), a = Math.sin(r), l = i * Math.cos(t), c = i * Math.sin(t), f = s * Math.cos(n), d = s * Math.sin(n), p = 2 * Math.asin(Math.sqrt(on(r - e) + i * s * on(n - t))), _ = 1 / Math.sin(p), b = p ? function(g) {
          var m = Math.sin(g *= p) * _, v = Math.sin(p - g) * _, x = v * l + m * f, y = v * c + m * d, w = v * o + m * a;
          return [Math.atan2(y, x) * re, Math.atan2(w, Math.sqrt(x * x + y * y)) * re];
        } : function() {
          return [t * re, e * re];
        };
        return b.distance = p, b;
      }
      u.geo.length = function(t) {
        return fo = 0, u.geo.stream(t, Kn), fo;
      };
      var fo, Kn = {
        sphere: ct,
        point: ct,
        lineStart: yu,
        lineEnd: ct,
        polygonStart: ct,
        polygonEnd: ct
      };
      function yu() {
        var t, e, n;
        Kn.point = function(i, o) {
          t = i * Nt, e = Math.sin(o *= Nt), n = Math.cos(o), Kn.point = r;
        }, Kn.lineEnd = function() {
          Kn.point = Kn.lineEnd = ct;
        };
        function r(i, o) {
          var s = Math.sin(o *= Nt), a = Math.cos(o), l = V((i *= Nt) - t), c = Math.cos(l);
          fo += Math.atan2(Math.sqrt((l = a * Math.sin(l)) * l + (l = n * s - e * a * c) * l), e * s + n * a * c), t = i, e = s, n = a;
        }
      }
      function yr(t, e) {
        function n(r, i) {
          var o = Math.cos(r), s = Math.cos(i), a = t(o * s);
          return [a * s * Math.sin(r), a * Math.sin(i)];
        }
        return n.invert = function(r, i) {
          var o = Math.sqrt(r * r + i * i), s = e(o), a = Math.sin(s), l = Math.cos(s);
          return [Math.atan2(r * a, o * l), Math.asin(o && i * a / o)];
        }, n;
      }
      var Va = yr(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (u.geo.azimuthalEqualArea = function() {
        return kn(Va);
      }).raw = Va;
      var Qa = yr(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, St);
      (u.geo.azimuthalEquidistant = function() {
        return kn(Qa);
      }).raw = Qa;
      function Xa(t, e) {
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
        return ro(Xa);
      }).raw = Xa;
      function Za(t, e) {
        var n = Math.cos(t), r = t === e ? Math.sin(t) : (n - Math.cos(e)) / (e - t), i = n / r + t;
        if (V(r) < H) return vr;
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
        return ro(Za);
      }).raw = Za;
      var Ja = yr(function(t) {
        return 1 / t;
      }, Math.atan);
      (u.geo.gnomonic = function() {
        return kn(Ja);
      }).raw = Ja;
      function di(t, e) {
        return [t, Math.log(Math.tan(Et / 4 + e / 2))];
      }
      di.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - oe];
      };
      function Ka(t) {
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
        return Ka(di);
      }).raw = di;
      var ts = yr(function() {
        return 1;
      }, Math.asin);
      (u.geo.orthographic = function() {
        return kn(ts);
      }).raw = ts;
      var es = yr(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (u.geo.stereographic = function() {
        return kn(es);
      }).raw = es;
      function po(t, e) {
        return [Math.log(Math.tan(Et / 4 + e / 2)), -t];
      }
      po.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - oe];
      }, (u.geo.transverseMercator = function() {
        var t = Ka(po), e = t.center, n = t.rotate;
        return t.center = function(r) {
          return r ? e([-r[1], r[0]]) : (r = e(), [r[1], -r[0]]);
        }, t.rotate = function(r) {
          return r ? n([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = n(), [r[0], r[1], r[2] - 90]);
        }, n([0, 0, 90]);
      }).raw = po, u.geom = {};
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
          for (c.sort(wu), a = 0; a < l; a++) f.push([c[a][0], -c[a][1]]);
          var d = ns(c), p = ns(f), _ = p[0] === d[0], b = p[p.length - 1] === d[d.length - 1], g = [];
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
      function ns(t) {
        for (var e = t.length, n = [0, 1], r = 2, i = 2; i < e; i++) {
          for (; r > 1 && yn(t[n[r - 2]], t[n[r - 1]], t[i]) <= 0; ) --r;
          n[r++] = i;
        }
        return n.slice(0, r);
      }
      function wu(t, e) {
        return t[0] - e[0] || t[1] - e[1];
      }
      u.geom.polygon = function(t) {
        return mt(t, pi), t;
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
        for (var e, n = rs(t), r = -1, i = this.length - rs(this), o, s, a = this[i - 1], l, c, f; ++r < i; ) {
          for (e = t.slice(), t.length = 0, l = this[r], c = e[(s = e.length - n) - 1], o = -1; ++o < s; )
            f = e[o], ho(f, a, l) ? (ho(c, a, l) || t.push(go(c, f, a, l)), t.push(f)) : ho(c, a, l) && t.push(go(c, f, a, l)), c = f;
          n && t.push(t[0]), a = l;
        }
        return t;
      };
      function ho(t, e, n) {
        return (n[0] - e[0]) * (t[1] - e[1]) < (n[1] - e[1]) * (t[0] - e[0]);
      }
      function go(t, e, n, r) {
        var i = t[0], o = n[0], s = e[0] - i, a = r[0] - o, l = t[1], c = n[1], f = e[1] - l, d = r[1] - c, p = (a * (l - c) - d * (i - o)) / (d * s - a * f);
        return [i + p * s, l + p * f];
      }
      function rs(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var er, qn, nr, is = [], mo, br, os = [];
      function bu() {
        mi(this), this.edge = this.site = this.circle = null;
      }
      function as(t) {
        var e = is.pop() || new bu();
        return e.site = t, e;
      }
      function _o(t) {
        ir(t), nr.remove(t), is.push(t), mi(t);
      }
      function xu(t) {
        var e = t.circle, n = e.x, r = e.cy, i = {
          x: n,
          y: r
        }, o = t.P, s = t.N, a = [t];
        _o(t);
        for (var l = o; l.circle && V(n - l.circle.x) < H && V(r - l.circle.cy) < H; )
          o = l.P, a.unshift(l), _o(l), l = o;
        a.unshift(l), ir(l);
        for (var c = s; c.circle && V(n - c.circle.x) < H && V(r - c.circle.cy) < H; )
          s = c.N, a.push(c), _o(c), c = s;
        a.push(c), ir(c);
        var f = a.length, d;
        for (d = 1; d < f; ++d)
          c = a[d], l = a[d - 1], hi(c.edge, l.site, c.site, i);
        l = a[0], c = a[f - 1], c.edge = xr(l.site, c.site, null, i), rr(l), rr(c);
      }
      function Mu(t) {
        for (var e = t.x, n = t.y, r, i, o, s, a = nr._; a; )
          if (o = ss(a, n) - e, o > H) a = a.L;
          else if (s = e - ku(a, n), s > H) {
            if (!a.R) {
              r = a;
              break;
            }
            a = a.R;
          } else {
            o > -H ? (r = a.P, i = a) : s > -H ? (r = a, i = a.N) : r = i = a;
            break;
          }
        var l = as(t);
        if (nr.insert(r, l), !(!r && !i)) {
          if (r === i) {
            ir(r), i = as(r.site), nr.insert(l, i), l.edge = i.edge = xr(r.site, l.site), rr(r), rr(i);
            return;
          }
          if (!i) {
            l.edge = xr(r.site, l.site);
            return;
          }
          ir(r), ir(i);
          var c = r.site, f = c.x, d = c.y, p = t.x - f, _ = t.y - d, b = i.site, g = b.x - f, m = b.y - d, v = 2 * (p * m - _ * g), x = p * p + _ * _, y = g * g + m * m, w = {
            x: (m * x - _ * y) / v + f,
            y: (p * y - g * x) / v + d
          };
          hi(i.edge, c, b, w), l.edge = xr(c, t, null, w), i.edge = xr(t, b, null, w), rr(r), rr(i);
        }
      }
      function ss(t, e) {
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
      function ku(t, e) {
        var n = t.N;
        if (n) return ss(n, e);
        var r = t.site;
        return r.y === e ? r.x : 1 / 0;
      }
      function ls(t) {
        this.site = t, this.edges = [];
      }
      ls.prototype.prepare = function() {
        for (var t = this.edges, e = t.length, n; e--; )
          n = t[e].edge, (!n.b || !n.a) && t.splice(e, 1);
        return t.sort(us), t.length;
      };
      function Su(t) {
        for (var e = t[0][0], n = t[1][0], r = t[0][1], i = t[1][1], o, s, a, l, c = qn, f = c.length, d, p, _, b, g, m; f--; )
          if (d = c[f], !(!d || !d.prepare()))
            for (_ = d.edges, b = _.length, p = 0; p < b; )
              m = _[p].end(), a = m.x, l = m.y, g = _[++p % b].start(), o = g.x, s = g.y, (V(a - o) > H || V(l - s) > H) && (_.splice(p, 0, new gi($u(d.site, m, V(a - e) < H && i - l > H ? {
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
      function us(t, e) {
        return e.angle - t.angle;
      }
      function Cu() {
        mi(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function rr(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var r = e.site, i = t.site, o = n.site;
          if (r !== o) {
            var s = i.x, a = i.y, l = r.x - s, c = r.y - a, f = o.x - s, m = o.y - a, d = 2 * (l * m - c * f);
            if (!(d >= -Vt)) {
              var p = l * l + c * c, _ = f * f + m * m, b = (m * p - c * _) / d, g = (l * _ - f * p) / d, m = g + a, v = os.pop() || new Cu();
              v.arc = t, v.site = i, v.x = b + s, v.y = m + Math.sqrt(b * b + g * g), v.cy = m, t.circle = v;
              for (var x = null, y = br._; y; )
                if (v.y < y.y || v.y === y.y && v.x <= y.x)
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
              br.insert(x, v), x || (mo = v);
            }
          }
        }
      }
      function ir(t) {
        var e = t.circle;
        e && (e.P || (mo = e.N), br.remove(e), os.push(e), mi(e), t.circle = null);
      }
      function Au(t) {
        for (var e = er, n = Ta(t[0][0], t[0][1], t[1][0], t[1][1]), r = e.length, i; r--; )
          i = e[r], (!Eu(i, t) || !n(i) || V(i.a.x - i.b.x) < H && V(i.a.y - i.b.y) < H) && (i.a = i.b = null, e.splice(r, 1));
      }
      function Eu(t, e) {
        var n = t.b;
        if (n) return !0;
        var r = t.a, i = e[0][0], o = e[1][0], s = e[0][1], a = e[1][1], l = t.l, c = t.r, f = l.x, d = l.y, p = c.x, _ = c.y, b = (f + p) / 2, g = (d + _) / 2, m, v;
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
        } else if (m = (f - p) / (_ - d), v = g - m * b, m < -1 || m > 1)
          if (f > p) {
            if (!r) r = {
              x: (s - v) / m,
              y: s
            };
            else if (r.y >= a) return;
            n = {
              x: (a - v) / m,
              y: a
            };
          } else {
            if (!r) r = {
              x: (a - v) / m,
              y: a
            };
            else if (r.y < s) return;
            n = {
              x: (s - v) / m,
              y: s
            };
          }
        else if (d < _) {
          if (!r) r = {
            x: i,
            y: m * i + v
          };
          else if (r.x >= o) return;
          n = {
            x: o,
            y: m * o + v
          };
        } else {
          if (!r) r = {
            x: o,
            y: m * o + v
          };
          else if (r.x < i) return;
          n = {
            x: i,
            y: m * i + v
          };
        }
        return t.a = r, t.b = n, !0;
      }
      function cs(t, e) {
        this.l = t, this.r = e, this.a = this.b = null;
      }
      function xr(t, e, n, r) {
        var i = new cs(t, e);
        return er.push(i), n && hi(i, t, e, n), r && hi(i, e, t, r), qn[t.i].edges.push(new gi(i, t, e)), qn[e.i].edges.push(new gi(i, e, t)), i;
      }
      function $u(t, e, n) {
        var r = new cs(t, null);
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
          } else this._ ? (t = fs(this._), e.P = null, e.N = t, t.P = t.L = e, n = t) : (e.P = e.N = null, this._ = e, n = null);
          for (e.L = e.R = null, e.U = n, e.C = !0, t = e; n && n.C; )
            r = n.U, n === r.L ? (i = r.R, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.R && (Mr(this, n), t = n, n = t.U), n.C = !1, r.C = !0, kr(this, r))) : (i = r.L, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.L && (kr(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Mr(this, r))), n = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var e = t.U, n, r = t.L, i = t.R, o, s;
          if (r ? i ? o = fs(i) : o = r : o = i, e ? e.L === t ? e.L = o : e.R = o : this._ = o, r && i ? (s = o.C, o.C = t.C, o.L = r, r.U = o, o !== i ? (e = o.U, o.U = t.U, t = o.R, e.L = t, o.R = i, i.U = o) : (o.U = e, e = o, t = o.R)) : (s = t.C, t = o), t && (t.U = e), !s) {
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
      function fs(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function yo(t, e) {
        var n = t.sort(Nu).pop(), r, i, o;
        for (er = [], qn = new Array(t.length), nr = new vo(), br = new vo(); ; )
          if (o = mo, n && (!o || n.y < o.y || n.y === o.y && n.x < o.x))
            (n.x !== r || n.y !== i) && (qn[n.i] = new ls(n), Mu(n), r = n.x, i = n.y), n = t.pop();
          else if (o)
            xu(o.arc);
          else
            break;
        e && (Au(e), Su(e));
        var s = {
          cells: qn,
          edges: er
        };
        return nr = br = er = qn = null, s;
      }
      function Nu(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      u.geom.voronoi = function(t) {
        var e = tr, n = wr, r = e, i = n, o = _i;
        if (t) return s(t);
        function s(l) {
          var c = new Array(l.length), f = o[0][0], d = o[0][1], p = o[1][0], _ = o[1][1];
          return yo(a(l), o).cells.forEach(function(b, g) {
            var m = b.edges, v = b.site, x = c[g] = m.length ? m.map(function(y) {
              var w = y.start();
              return [w.x, w.y];
            }) : v.x >= f && v.x <= p && v.y >= d && v.y <= _ ? [[f, _], [p, _], [p, d], [f, d]] : [];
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
          return yo(a(l)).edges.filter(function(c) {
            return c.l && c.r;
          }).map(function(c) {
            return {
              source: l[c.l.i],
              target: l[c.r.i]
            };
          });
        }, s.triangles = function(l) {
          var c = [];
          return yo(a(l)).cells.forEach(function(f, d) {
            for (var p = f.site, _ = f.edges.sort(us), b = -1, g = _.length, m, v = _[g - 1].edge, x = v.l === p ? v.r : v.l; ++b < g; )
              m = x, v = _[b].edge, x = v.l === p ? v.r : v.l, d < m.i && d < x.i && Tu(p, m, x) < 0 && c.push([l[d], l[m.i], l[x.i]]);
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
      function Tu(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      u.geom.delaunay = function(t) {
        return u.geom.voronoi().triangles(t);
      }, u.geom.quadtree = function(t, e, n, r, i) {
        var o = tr, s = wr, a;
        if (a = arguments.length)
          return o = zu, s = Ru, a === 3 && (i = n, r = e, n = e = 0), l(t);
        function l(c) {
          var f, d = ce(o), p = ce(s), _, b, g, m, v, x, y, w;
          if (e != null)
            v = e, x = n, y = r, w = i;
          else if (y = w = -(v = x = 1 / 0), _ = [], b = [], m = c.length, a) for (g = 0; g < m; ++g)
            f = c[g], f.x < v && (v = f.x), f.y < x && (x = f.y), f.x > y && (y = f.x), f.y > w && (w = f.y), _.push(f.x), b.push(f.y);
          else for (g = 0; g < m; ++g) {
            var T = +d(f = c[g], g), N = +p(f, g);
            T < v && (v = T), N < x && (x = N), T > y && (y = T), N > w && (w = N), _.push(T), b.push(N);
          }
          var E = y - v, S = w - x;
          E > S ? w = x + E : y = v + S;
          function Y(lt, ht, F, X, ot, D, nt, Rt) {
            if (!(isNaN(F) || isNaN(X)))
              if (lt.leaf) {
                var Xt = lt.x, ne = lt.y;
                if (Xt != null)
                  if (V(Xt - F) + V(ne - X) < 0.01)
                    K(lt, ht, F, X, ot, D, nt, Rt);
                  else {
                    var se = lt.point;
                    lt.x = lt.y = lt.point = null, K(lt, se, Xt, ne, ot, D, nt, Rt), K(lt, ht, F, X, ot, D, nt, Rt);
                  }
                else
                  lt.x = F, lt.y = X, lt.point = ht;
              } else
                K(lt, ht, F, X, ot, D, nt, Rt);
          }
          function K(lt, ht, F, X, ot, D, nt, Rt) {
            var Xt = (ot + nt) * 0.5, ne = (D + Rt) * 0.5, se = F >= Xt, fe = X >= ne, Te = fe << 1 | se;
            lt.leaf = !1, lt = lt.nodes[Te] || (lt.nodes[Te] = ds()), se ? ot = Xt : nt = Xt, fe ? D = ne : Rt = ne, Y(lt, ht, F, X, ot, D, nt, Rt);
          }
          var Mt = ds();
          if (Mt.add = function(lt) {
            Y(Mt, lt, +d(lt, ++g), +p(lt, g), v, x, y, w);
          }, Mt.visit = function(lt) {
            Sr(lt, Mt, v, x, y, w);
          }, Mt.find = function(lt) {
            return Ou(Mt, lt[0], lt[1], v, x, y, w);
          }, g = -1, e == null) {
            for (; ++g < m; )
              Y(Mt, c[g], _[g], b[g], v, x, y, w);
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
      function Ru(t) {
        return t.y;
      }
      function ds() {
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
      function Ou(t, e, n, r, i, o, s) {
        var a = 1 / 0, l;
        return (function c(f, d, p, _, b) {
          if (!(d > o || p > s || _ < r || b < i)) {
            if (g = f.point) {
              var g, m = e - f.x, v = n - f.y, x = m * m + v * v;
              if (x < a) {
                var y = Math.sqrt(a = x);
                r = e - y, i = n - y, o = e + y, s = n + y, l = g;
              }
            }
            for (var w = f.nodes, T = (d + _) * 0.5, N = (p + b) * 0.5, E = e >= T, S = n >= N, Y = S << 1 | E, K = Y + 4; Y < K; ++Y)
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
      u.interpolateRgb = wo;
      function wo(t, e) {
        t = u.rgb(t), e = u.rgb(e);
        var n = t.r, r = t.g, i = t.b, o = e.r - n, s = e.g - r, a = e.b - i;
        return function(l) {
          return "#" + Qn(Math.round(n + o * l)) + Qn(Math.round(r + s * l)) + Qn(Math.round(i + a * l));
        };
      }
      u.interpolateObject = ps;
      function ps(t, e) {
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
      u.interpolateString = hs;
      function hs(t, e) {
        var n = bo.lastIndex = xo.lastIndex = 0, r, i, o, s = -1, a = [], l = [];
        for (t = t + "", e = e + ""; (r = bo.exec(t)) && (i = xo.exec(e)); )
          (o = i.index) > n && (o = e.slice(n, o), a[s] ? a[s] += o : a[++s] = o), (r = r[0]) === (i = i[0]) ? a[s] ? a[s] += i : a[++s] = i : (a[++s] = null, l.push({
            i: s,
            x: _n(r, i)
          })), n = xo.lastIndex;
        return n < e.length && (o = e.slice(n), a[s] ? a[s] += o : a[++s] = o), a.length < 2 ? l[0] ? (e = l[0].x, function(c) {
          return e(c) + "";
        }) : function() {
          return e;
        } : (e = l.length, function(c) {
          for (var f = 0, d; f < e; ++f) a[(d = l[f]).i] = d.x(c);
          return a.join("");
        });
      }
      var bo = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, xo = new RegExp(bo.source, "g");
      u.interpolate = Dn;
      function Dn(t, e) {
        for (var n = u.interpolators.length, r; --n >= 0 && !(r = u.interpolators[n](t, e)); ) ;
        return r;
      }
      u.interpolators = [function(t, e) {
        var n = typeof e;
        return (n === "string" ? Ir.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? wo : hs : e instanceof an ? wo : Array.isArray(e) ? vi : n === "object" && isNaN(e) ? ps : _n)(t, e);
      }], u.interpolateArray = vi;
      function vi(t, e) {
        var n = [], r = [], i = t.length, o = e.length, s = Math.min(t.length, e.length), a;
        for (a = 0; a < s; ++a) n.push(Dn(t[a], e[a]));
        for (; a < i; ++a) r[a] = t[a];
        for (; a < o; ++a) r[a] = e[a];
        return function(l) {
          for (a = 0; a < s; ++a) r[a] = n[a](l);
          return r;
        };
      }
      var gs = function() {
        return St;
      }, Pu = u.map({
        linear: gs,
        poly: Iu,
        quad: function() {
          return qu;
        },
        cubic: function() {
          return Du;
        },
        sin: function() {
          return ju;
        },
        exp: function() {
          return Hu;
        },
        circle: function() {
          return Uu;
        },
        elastic: Gu,
        back: Wu,
        bounce: function() {
          return Yu;
        }
      }), Fu = u.map({
        in: St,
        out: ms,
        "in-out": _s,
        "out-in": function(t) {
          return _s(ms(t));
        }
      });
      u.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, r = e >= 0 ? t.slice(e + 1) : "in";
        return n = Pu.get(n) || gs, r = Fu.get(r) || St, Lu(r(n.apply(null, M.call(arguments, 1))));
      };
      function Lu(t) {
        return function(e) {
          return e <= 0 ? 0 : e >= 1 ? 1 : t(e);
        };
      }
      function ms(t) {
        return function(e) {
          return 1 - t(1 - e);
        };
      }
      function _s(t) {
        return function(e) {
          return 0.5 * (e < 0.5 ? t(2 * e) : 2 - t(2 - 2 * e));
        };
      }
      function qu(t) {
        return t * t;
      }
      function Du(t) {
        return t * t * t;
      }
      function Bu(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var e = t * t, n = e * t;
        return 4 * (t < 0.5 ? n : 3 * (t - e) + n - 0.75);
      }
      function Iu(t) {
        return function(e) {
          return Math.pow(e, t);
        };
      }
      function ju(t) {
        return 1 - Math.cos(t * oe);
      }
      function Hu(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function Uu(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function Gu(t, e) {
        var n;
        return arguments.length < 2 && (e = 0.45), arguments.length ? n = e / ie * Math.asin(1 / t) : (t = 1, n = e / 4), function(r) {
          return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - n) * ie / e);
        };
      }
      function Wu(t) {
        return t || (t = 1.70158), function(e) {
          return e * e * ((t + 1) * e - t);
        };
      }
      function Yu(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      u.interpolateHcl = Vu;
      function Vu(t, e) {
        t = u.hcl(t), e = u.hcl(e);
        var n = t.h, r = t.c, i = t.l, o = e.h - n, s = e.c - r, a = e.l - i;
        return isNaN(s) && (s = 0, r = isNaN(r) ? e.c : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(l) {
          return Hi(n + o * l, r + s * l, i + a * l) + "";
        };
      }
      u.interpolateHsl = Qu;
      function Qu(t, e) {
        t = u.hsl(t), e = u.hsl(e);
        var n = t.h, r = t.s, i = t.l, o = e.h - n, s = e.s - r, a = e.l - i;
        return isNaN(s) && (s = 0, r = isNaN(r) ? e.s : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(l) {
          return Ii(n + o * l, r + s * l, i + a * l) + "";
        };
      }
      u.interpolateLab = Xu;
      function Xu(t, e) {
        t = u.lab(t), e = u.lab(e);
        var n = t.l, r = t.a, i = t.b, o = e.l - n, s = e.a - r, a = e.b - i;
        return function(l) {
          return ia(n + o * l, r + s * l, i + a * l) + "";
        };
      }
      u.interpolateRound = vs;
      function vs(t, e) {
        return e -= t, function(n) {
          return Math.round(t + e * n);
        };
      }
      u.transform = function(t) {
        var e = L.createElementNS(u.ns.prefix.svg, "g");
        return (u.transform = function(n) {
          if (n != null) {
            e.setAttribute("transform", n);
            var r = e.transform.baseVal.consolidate();
          }
          return new ys(r ? r.matrix : Ju);
        })(t);
      };
      function ys(t) {
        var e = [t.a, t.b], n = [t.c, t.d], r = bs(e), i = ws(e, n), o = bs(Zu(n, e, -i)) || 0;
        e[0] * n[1] < n[0] * e[1] && (e[0] *= -1, e[1] *= -1, r *= -1, i *= -1), this.rotate = (r ? Math.atan2(e[1], e[0]) : Math.atan2(-n[0], n[1])) * re, this.translate = [t.e, t.f], this.scale = [r, o], this.skew = o ? Math.atan2(i, o) * re : 0;
      }
      ys.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function ws(t, e) {
        return t[0] * e[0] + t[1] * e[1];
      }
      function bs(t) {
        var e = Math.sqrt(ws(t, t));
        return e && (t[0] /= e, t[1] /= e), e;
      }
      function Zu(t, e, n) {
        return t[0] += n * e[0], t[1] += n * e[1], t;
      }
      var Ju = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      u.interpolateTransform = xs;
      function or(t) {
        return t.length ? t.pop() + "," : "";
      }
      function Ku(t, e, n, r) {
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
      function tc(t, e, n, r) {
        t !== e ? (t - e > 180 ? e += 360 : e - t > 180 && (t += 360), r.push({
          i: n.push(or(n) + "rotate(", null, ")") - 2,
          x: _n(t, e)
        })) : e && n.push(or(n) + "rotate(" + e + ")");
      }
      function ec(t, e, n, r) {
        t !== e ? r.push({
          i: n.push(or(n) + "skewX(", null, ")") - 2,
          x: _n(t, e)
        }) : e && n.push(or(n) + "skewX(" + e + ")");
      }
      function nc(t, e, n, r) {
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
      function xs(t, e) {
        var n = [], r = [];
        return t = u.transform(t), e = u.transform(e), Ku(t.translate, e.translate, n, r), tc(t.rotate, e.rotate, n, r), ec(t.skew, e.skew, n, r), nc(t.scale, e.scale, n, r), t = e = null, function(i) {
          for (var o = -1, s = r.length, a; ++o < s; ) n[(a = r[o]).i] = a.x(i);
          return n.join("");
        };
      }
      function rc(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return (n - t) / e;
        };
      }
      function ic(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return Math.max(0, Math.min(1, (n - t) / e));
        };
      }
      u.layout = {}, u.layout.bundle = function() {
        return function(t) {
          for (var e = [], n = -1, r = t.length; ++n < r; ) e.push(oc(t[n]));
          return e;
        };
      };
      function oc(t) {
        for (var e = t.source, n = t.target, r = ac(e, n), i = [e]; e !== r; )
          e = e.parent, i.push(e);
        for (var o = i.length; n !== r; )
          i.splice(o, 0, n), n = n.parent;
        return i;
      }
      function Ms(t) {
        for (var e = [], n = t.parent; n != null; )
          e.push(t), t = n, n = n.parent;
        return e.push(t), e;
      }
      function ac(t, e) {
        if (t === e) return t;
        for (var n = Ms(t), r = Ms(e), i = n.pop(), o = r.pop(), s = null; i === o; )
          s = i, i = n.pop(), o = r.pop();
        return s;
      }
      u.layout.chord = function() {
        var t = {}, e, n, r, i, o = 0, s, a, l;
        function c() {
          var d = {}, p = [], _ = u.range(i), b = [], g, m, v, x, y;
          for (e = [], n = [], g = 0, x = -1; ++x < i; ) {
            for (m = 0, y = -1; ++y < i; )
              m += r[x][y];
            p.push(m), b.push(u.range(i)), g += m;
          }
          for (s && _.sort(function(Mt, lt) {
            return s(p[Mt], p[lt]);
          }), a && b.forEach(function(Mt, lt) {
            Mt.sort(function(ht, F) {
              return a(r[lt][ht], r[lt][F]);
            });
          }), g = (ie - o * i) / g, m = 0, x = -1; ++x < i; ) {
            for (v = m, y = -1; ++y < i; ) {
              var w = _[x], T = b[w][y], N = r[w][T], E = m, S = m += N * g;
              d[w + "-" + T] = {
                index: w,
                subindex: T,
                startAngle: E,
                endAngle: S,
                value: N
              };
            }
            n[w] = {
              index: w,
              startAngle: v,
              endAngle: m,
              value: p[w]
            }, m += o;
          }
          for (x = -1; ++x < i; )
            for (y = x - 1; ++y < i; ) {
              var Y = d[x + "-" + y], K = d[y + "-" + x];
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
        var t = {}, e = u.dispatch("start", "tick", "end"), n, r = [1, 1], i, o, s = 0.9, a = fc, l = dc, c = -30, f = pc, d = 0.1, p = 0.64, _ = [], b = [], g, m, v;
        function x(w) {
          return function(T, N, E, S) {
            if (T.point !== w) {
              var Y = T.cx - w.x, K = T.cy - w.y, Mt = S - N, lt = Y * Y + K * K;
              if (Mt * Mt / p < lt) {
                if (lt < f) {
                  var ht = T.charge / lt;
                  w.px -= Y * ht, w.py -= K * ht;
                }
                return !0;
              }
              if (T.point && lt && lt < f) {
                var ht = T.pointCharge / lt;
                w.px -= Y * ht, w.py -= K * ht;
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
          var w = _.length, T = b.length, N, E, S, Y, K, Mt, lt, ht, F;
          for (E = 0; E < T; ++E)
            S = b[E], Y = S.source, K = S.target, ht = K.x - Y.x, F = K.y - Y.y, (Mt = ht * ht + F * F) && (Mt = o * m[E] * ((Mt = Math.sqrt(Mt)) - g[E]) / Mt, ht *= Mt, F *= Mt, K.x -= ht * (lt = Y.weight + K.weight ? Y.weight / (Y.weight + K.weight) : 0.5), K.y -= F * lt, Y.x += ht * (lt = 1 - lt), Y.y += F * lt);
          if ((lt = o * d) && (ht = r[0] / 2, F = r[1] / 2, E = -1, lt))
            for (; ++E < w; )
              S = _[E], S.x += (ht - S.x) * lt, S.y += (F - S.y) * lt;
          if (c)
            for (ks(N = u.geom.quadtree(_), o, v), E = -1; ++E < w; )
              (S = _[E]).fixed || N.visit(x(S));
          for (E = -1; ++E < w; )
            S = _[E], S.fixed ? (S.x = S.px, S.y = S.py) : (S.x -= (S.px - (S.px = S.x)) * s, S.y -= (S.py - (S.py = S.y)) * s);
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
          var w, T = _.length, N = b.length, E = r[0], S = r[1], Y, K;
          for (w = 0; w < T; ++w)
            (K = _[w]).index = w, K.weight = 0;
          for (w = 0; w < N; ++w)
            K = b[w], typeof K.source == "number" && (K.source = _[K.source]), typeof K.target == "number" && (K.target = _[K.target]), ++K.source.weight, ++K.target.weight;
          for (w = 0; w < T; ++w)
            K = _[w], isNaN(K.x) && (K.x = Mt("x", E)), isNaN(K.y) && (K.y = Mt("y", S)), isNaN(K.px) && (K.px = K.x), isNaN(K.py) && (K.py = K.y);
          if (g = [], typeof a == "function") for (w = 0; w < N; ++w) g[w] = +a.call(this, b[w], w);
          else for (w = 0; w < N; ++w) g[w] = a;
          if (m = [], typeof l == "function") for (w = 0; w < N; ++w) m[w] = +l.call(this, b[w], w);
          else for (w = 0; w < N; ++w) m[w] = l;
          if (v = [], typeof c == "function") for (w = 0; w < T; ++w) v[w] = +c.call(this, _[w], w);
          else for (w = 0; w < T; ++w) v[w] = c;
          function Mt(lt, ht) {
            if (!Y) {
              for (Y = new Array(T), ot = 0; ot < T; ++ot)
                Y[ot] = [];
              for (ot = 0; ot < N; ++ot) {
                var F = b[ot];
                Y[F.source.index].push(F.target), Y[F.target.index].push(F.source);
              }
            }
            for (var X = Y[w], ot = -1, D = X.length, nt; ++ot < D; ) if (!isNaN(nt = X[ot][lt])) return nt;
            return Math.random() * ht;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (i || (i = u.behavior.drag().origin(St).on("dragstart.force", sc).on("drag.force", y).on("dragend.force", lc)), !arguments.length) return i;
          this.on("mouseover.force", uc).on("mouseout.force", cc).call(i);
        };
        function y(w) {
          w.px = u.event.x, w.py = u.event.y, t.resume();
        }
        return u.rebind(t, e, "on");
      };
      function sc(t) {
        t.fixed |= 2;
      }
      function lc(t) {
        t.fixed &= -7;
      }
      function uc(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function cc(t) {
        t.fixed &= -5;
      }
      function ks(t, e, n) {
        var r = 0, i = 0;
        if (t.charge = 0, !t.leaf)
          for (var o = t.nodes, s = o.length, a = -1, l; ++a < s; )
            l = o[a], l != null && (ks(l, e, n), t.charge += l.charge, r += l.charge * l.cx, i += l.charge * l.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var c = e * n[t.point.index];
          t.charge += t.pointCharge = c, r += c * t.point.x, i += c * t.point.y;
        }
        t.cx = r / t.charge, t.cy = i / t.charge;
      }
      var fc = 20, dc = 1, pc = 1 / 0;
      u.layout.hierarchy = function() {
        var t = mc, e = hc, n = gc;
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
        return u.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = _c, t;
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
      function hc(t) {
        return t.children;
      }
      function gc(t) {
        return t.value;
      }
      function mc(t, e) {
        return e.value - t.value;
      }
      function _c(t) {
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
        var t = Number, e = Ss, n = 0, r = ie, i = 0;
        function o(s) {
          var a = s.length, l = s.map(function(x, y) {
            return +t.call(o, x, y);
          }), c = +(typeof n == "function" ? n.apply(this, arguments) : n), f = (typeof r == "function" ? r.apply(this, arguments) : r) - c, d = Math.min(Math.abs(f) / a, +(typeof i == "function" ? i.apply(this, arguments) : i)), p = d * (f < 0 ? -1 : 1), _ = u.sum(l), b = _ ? (f - a * p) / _ : 0, g = u.range(a), m = [], v;
          return e != null && g.sort(e === Ss ? function(x, y) {
            return l[y] - l[x];
          } : function(x, y) {
            return e(s[x], s[y]);
          }), g.forEach(function(x) {
            m[x] = {
              data: s[x],
              value: v = l[x],
              startAngle: c,
              endAngle: c += v * b + p,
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
      var Ss = {};
      u.layout.stack = function() {
        var t = St, e = Mo, n = ko, r = wc, i = vc, o = yc;
        function s(a, l) {
          if (!(b = a.length)) return a;
          var c = a.map(function(x, y) {
            return t.call(s, x, y);
          }), f = c.map(function(x) {
            return x.map(function(y, w) {
              return [i.call(s, y, w), o.call(s, y, w)];
            });
          }), d = e.call(s, f, l);
          c = u.permute(c, d), f = u.permute(f, d);
          var p = n.call(s, f, l), _ = c[0].length, b, g, m, v;
          for (m = 0; m < _; ++m)
            for (r.call(s, c[0][m], v = p[m], f[0][m][1]), g = 1; g < b; ++g)
              r.call(s, c[g][m], v += f[g - 1][m][1], f[g][m][1]);
          return a;
        }
        return s.values = function(a) {
          return arguments.length ? (t = a, s) : t;
        }, s.order = function(a) {
          return arguments.length ? (e = typeof a == "function" ? a : bc.get(a) || Mo, s) : e;
        }, s.offset = function(a) {
          return arguments.length ? (n = typeof a == "function" ? a : xc.get(a) || ko, s) : n;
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
      function yc(t) {
        return t.y;
      }
      function wc(t, e, n) {
        t.y0 = e, t.y = n;
      }
      var bc = u.map({
        "inside-out": function(t) {
          var e = t.length, n, r, i = t.map(Mc), o = t.map(kc), s = u.range(e).sort(function(d, p) {
            return i[d] - i[p];
          }), a = 0, l = 0, c = [], f = [];
          for (n = 0; n < e; ++n)
            r = s[n], a < l ? (a += o[r], c.push(r)) : (l += o[r], f.push(r));
          return f.reverse().concat(c);
        },
        reverse: function(t) {
          return u.range(t.length).reverse();
        },
        default: Mo
      }), xc = u.map({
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
        zero: ko
      });
      function Mo(t) {
        return u.range(t.length);
      }
      function ko(t) {
        for (var e = -1, n = t[0].length, r = []; ++e < n; ) r[e] = 0;
        return r;
      }
      function Mc(t) {
        for (var e = 1, n = 0, r = t[0][1], i, o = t.length; e < o; ++e)
          (i = t[e][1]) > r && (n = e, r = i);
        return n;
      }
      function kc(t) {
        return t.reduce(Sc, 0);
      }
      function Sc(t, e) {
        return t + e[1];
      }
      u.layout.histogram = function() {
        var t = !0, e = Number, n = Ac, r = Cc;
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
            return Cs(s, o);
          } : ce(o), i) : r;
        }, i.frequency = function(o) {
          return arguments.length ? (t = !!o, i) : t;
        }, i;
      };
      function Cc(t, e) {
        return Cs(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function Cs(t, e) {
        for (var n = -1, r = +t[0], i = (t[1] - r) / e, o = []; ++n <= e; ) o[n] = i * n + r;
        return o;
      }
      function Ac(t) {
        return [u.min(t), u.max(t)];
      }
      u.layout.pack = function() {
        var t = u.layout.hierarchy().sort(Ec), e = 0, n = [1, 1], r;
        function i(o, s) {
          var a = t.call(this, o, s), l = a[0], c = n[0], f = n[1], d = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
            return r;
          };
          if (l.x = l.y = 0, ln(l, function(_) {
            _.r = +d(_.value);
          }), ln(l, $s), e) {
            var p = e * (r ? 1 : Math.max(2 * l.r / c, 2 * l.r / f)) / 2;
            ln(l, function(_) {
              _.r += p;
            }), ln(l, $s), ln(l, function(_) {
              _.r -= p;
            });
          }
          return Ns(l, c / 2, f / 2, r ? 1 : 1 / Math.max(2 * l.r / c, 2 * l.r / f)), a;
        }
        return i.size = function(o) {
          return arguments.length ? (n = o, i) : n;
        }, i.radius = function(o) {
          return arguments.length ? (r = o == null || typeof o == "function" ? o : +o, i) : r;
        }, i.padding = function(o) {
          return arguments.length ? (e = +o, i) : e;
        }, Cr(i, t);
      };
      function Ec(t, e) {
        return t.value - e.value;
      }
      function So(t, e) {
        var n = t._pack_next;
        t._pack_next = e, e._pack_prev = t, e._pack_next = n, n._pack_prev = e;
      }
      function As(t, e) {
        t._pack_next = e, e._pack_prev = t;
      }
      function Es(t, e) {
        var n = e.x - t.x, r = e.y - t.y, i = t.r + e.r;
        return 0.999 * i * i > n * n + r * r;
      }
      function $s(t) {
        if (!(e = t.children) || !(p = e.length)) return;
        var e, n = 1 / 0, r = -1 / 0, i = 1 / 0, o = -1 / 0, s, a, l, c, f, d, p;
        function _(w) {
          n = Math.min(w.x - w.r, n), r = Math.max(w.x + w.r, r), i = Math.min(w.y - w.r, i), o = Math.max(w.y + w.r, o);
        }
        if (e.forEach($c), s = e[0], s.x = -s.r, s.y = 0, _(s), p > 1 && (a = e[1], a.x = a.r, a.y = 0, _(a), p > 2))
          for (l = e[2], Ts(s, a, l), _(l), So(s, l), s._pack_prev = l, So(l, a), a = s._pack_next, c = 3; c < p; c++) {
            Ts(s, a, l = e[c]);
            var b = 0, g = 1, m = 1;
            for (f = a._pack_next; f !== a; f = f._pack_next, g++)
              if (Es(f, l)) {
                b = 1;
                break;
              }
            if (b == 1)
              for (d = s._pack_prev; d !== f._pack_prev && !Es(d, l); d = d._pack_prev, m++)
                ;
            b ? (g < m || g == m && a.r < s.r ? As(s, a = f) : As(s = d, a), c--) : (So(s, l), a = l, _(l));
          }
        var v = (n + r) / 2, x = (i + o) / 2, y = 0;
        for (c = 0; c < p; c++)
          l = e[c], l.x -= v, l.y -= x, y = Math.max(y, l.r + Math.sqrt(l.x * l.x + l.y * l.y));
        t.r = y, e.forEach(Nc);
      }
      function $c(t) {
        t._pack_next = t._pack_prev = t;
      }
      function Nc(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function Ns(t, e, n, r) {
        var i = t.children;
        if (t.x = e += r * t.x, t.y = n += r * t.y, t.r *= r, i)
          for (var o = -1, s = i.length; ++o < s; ) Ns(i[o], e, n, r);
      }
      function Ts(t, e, n) {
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
            var g = _, m = _, v = _;
            Ar(_, function(T) {
              T.x < g.x && (g = T), T.x > m.x && (m = T), T.depth > v.depth && (v = T);
            });
            var x = e(g, m) / 2 - g.x, y = n[0] / (m.x + e(m, g) / 2 + x), w = n[1] / (v.depth || 1);
            Ar(_, function(T) {
              T.x = (T.x + x) * y, T.y = T.depth * w;
            });
          }
          return p;
        }
        function o(f) {
          for (var d = {
            A: null,
            children: [f]
          }, p = [d], _; (_ = p.pop()) != null; )
            for (var b = _.children, g, m = 0, v = b.length; m < v; ++m)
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
            for (var _ = f, b = f, g = d, m = _.parent.children[0], v = _.m, x = b.m, y = g.m, w = m.m, T; g = Ao(g), _ = Co(_), g && _; )
              m = Co(m), b = Ao(b), b.a = f, T = g.z + y - _.z - v + e(g._, _._), T > 0 && (Tc(Rc(g, f, p), f, T), v += T, x += T), y += g.m, v += _.m, w += m.m, x += b.m;
            g && !Ao(b) && (b.t = g, b.m += y - x), _ && !Co(m) && (m.t = _, m.m += v - w, p = f);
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
      function Co(t) {
        var e = t.children;
        return e.length ? e[0] : t.t;
      }
      function Ao(t) {
        var e = t.children, n;
        return (n = e.length) ? e[n - 1] : t.t;
      }
      function Tc(t, e, n) {
        var r = n / (e.i - t.i);
        e.c -= r, e.s += n, t.c += r, e.z += n, e.m += n;
      }
      function zc(t) {
        for (var e = 0, n = 0, r = t.children, i = r.length, o; --i >= 0; )
          o = r[i], o.z += e, o.m += e, e += o.s + (n += o.c);
      }
      function Rc(t, e, n) {
        return t.a.parent === e.parent ? t.a : n;
      }
      u.layout.cluster = function() {
        var t = u.layout.hierarchy().sort(null).value(null), e = zs, n = [1, 1], r = !1;
        function i(o, s) {
          var a = t.call(this, o, s), l = a[0], c, f = 0;
          ln(l, function(g) {
            var m = g.children;
            m && m.length ? (g.x = Pc(m), g.y = Oc(m)) : (g.x = c ? f += e(g, c) : 0, g.y = 0, c = g);
          });
          var d = Rs(l), p = Os(l), _ = d.x - e(d, p) / 2, b = p.x + e(p, d) / 2;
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
      function Oc(t) {
        return 1 + u.max(t, function(e) {
          return e.y;
        });
      }
      function Pc(t) {
        return t.reduce(function(e, n) {
          return e + n.x;
        }, 0) / t.length;
      }
      function Rs(t) {
        var e = t.children;
        return e && e.length ? Rs(e[0]) : t;
      }
      function Os(t) {
        var e = t.children, n;
        return e && (n = e.length) ? Os(e[n - 1]) : t;
      }
      u.layout.treemap = function() {
        var t = u.layout.hierarchy(), e = Math.round, n = [1, 1], r = null, i = Eo, o = !1, s, a = "squarify", l = 0.5 * (1 + Math.sqrt(5));
        function c(g, m) {
          for (var v = -1, x = g.length, y, w; ++v < x; )
            w = (y = g[v]).value * (m < 0 ? 0 : m), y.area = isNaN(w) || w <= 0 ? 0 : w;
        }
        function f(g) {
          var m = g.children;
          if (m && m.length) {
            var v = i(g), x = [], y = m.slice(), w, T = 1 / 0, N, E = a === "slice" ? v.dx : a === "dice" ? v.dy : a === "slice-dice" ? g.depth & 1 ? v.dy : v.dx : Math.min(v.dx, v.dy), S;
            for (c(y, v.dx * v.dy / g.value), x.area = 0; (S = y.length) > 0; )
              x.push(w = y[S - 1]), x.area += w.area, a !== "squarify" || (N = p(x, E)) <= T ? (y.pop(), T = N) : (x.area -= x.pop().area, _(x, E, v, !1), E = Math.min(v.dx, v.dy), x.length = x.area = 0, T = 1 / 0);
            x.length && (_(x, E, v, !0), x.length = x.area = 0), m.forEach(f);
          }
        }
        function d(g) {
          var m = g.children;
          if (m && m.length) {
            var v = i(g), x = m.slice(), y, w = [];
            for (c(x, v.dx * v.dy / g.value), w.area = 0; y = x.pop(); )
              w.push(y), w.area += y.area, y.z != null && (_(w, y.z ? v.dx : v.dy, v, !x.length), w.length = w.area = 0);
            m.forEach(d);
          }
        }
        function p(g, m) {
          for (var v = g.area, x, y = 0, w = 1 / 0, T = -1, N = g.length; ++T < N; )
            (x = g[T].area) && (x < w && (w = x), x > y && (y = x));
          return v *= v, m *= m, v ? Math.max(m * y * l / v, v / (m * w * l)) : 1 / 0;
        }
        function _(g, m, v, x) {
          var y = -1, w = g.length, T = v.x, N = v.y, E = m ? e(g.area / m) : 0, S;
          if (m == v.dx) {
            for ((x || E > v.dy) && (E = v.dy); ++y < w; )
              S = g[y], S.x = T, S.y = N, S.dy = E, T += S.dx = Math.min(v.x + v.dx - T, E ? e(S.area / E) : 0);
            S.z = !0, S.dx += v.x + v.dx - T, v.y += E, v.dy -= E;
          } else {
            for ((x || E > v.dx) && (E = v.dx); ++y < w; )
              S = g[y], S.x = T, S.y = N, S.dx = E, N += S.dy = Math.min(v.y + v.dy - N, E ? e(S.area / E) : 0);
            S.z = !1, S.dy += v.y + v.dy - N, v.x += E, v.dx -= E;
          }
        }
        function b(g) {
          var m = s || t(g), v = m[0];
          return v.x = v.y = 0, v.value ? (v.dx = n[0], v.dy = n[1]) : v.dx = v.dy = 0, s && t.revalue(v), c([v], v.dx * v.dy / v.value), (s ? d : f)(v), o && (s = m), m;
        }
        return b.size = function(g) {
          return arguments.length ? (n = g, b) : n;
        }, b.padding = function(g) {
          if (!arguments.length) return r;
          function m(y) {
            var w = g.call(b, y, y.depth);
            return w == null ? Eo(y) : Ps(y, typeof w == "number" ? [w, w, w, w] : w);
          }
          function v(y) {
            return Ps(y, g);
          }
          var x;
          return i = (r = g) == null ? Eo : (x = typeof g) == "function" ? m : (x === "number" && (g = [g, g, g, g]), v), b;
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
      function Eo(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function Ps(t, e) {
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
      function yi(t) {
        return t.rangeExtent ? t.rangeExtent() : ar(t.range());
      }
      function Fc(t, e, n, r) {
        var i = n(t[0], t[1]), o = r(e[0], e[1]);
        return function(s) {
          return o(i(s));
        };
      }
      function wi(t, e) {
        var n = 0, r = t.length - 1, i = t[n], o = t[r], s;
        return o < i && (s = n, n = r, r = s, s = i, i = o, o = s), t[n] = e.floor(i), t[r] = e.ceil(o), t;
      }
      function Fs(t) {
        return t ? {
          floor: function(e) {
            return Math.floor(e / t) * t;
          },
          ceil: function(e) {
            return Math.ceil(e / t) * t;
          }
        } : Lc;
      }
      var Lc = {
        floor: St,
        ceil: St
      };
      function qc(t, e, n, r) {
        var i = [], o = [], s = 0, a = Math.min(t.length, e.length) - 1;
        for (t[a] < t[0] && (t = t.slice().reverse(), e = e.slice().reverse()); ++s <= a; )
          i.push(n(t[s - 1], t[s])), o.push(r(e[s - 1], e[s]));
        return function(l) {
          var c = u.bisect(t, l, 1, a) - 1;
          return o[c](i[c](l));
        };
      }
      u.scale.linear = function() {
        return Ls([0, 1], [0, 1], Dn, !1);
      };
      function Ls(t, e, n, r) {
        var i, o;
        function s() {
          var l = Math.min(t.length, e.length) > 2 ? qc : Fc, c = r ? ic : rc;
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
          return No(t, l);
        }, a.tickFormat = function(l, c) {
          return To(t, l, c);
        }, a.nice = function(l) {
          return qs(t, l), s();
        }, a.copy = function() {
          return Ls(t, e, n, r);
        }, s();
      }
      function $o(t, e) {
        return u.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function qs(t, e) {
        return wi(t, Fs(sr(t, e)[2])), wi(t, Fs(sr(t, e)[2])), t;
      }
      function sr(t, e) {
        e == null && (e = 10);
        var n = ar(t), r = n[1] - n[0], i = Math.pow(10, Math.floor(Math.log(r / e) / Math.LN10)), o = e / r * i;
        return o <= 0.15 ? i *= 10 : o <= 0.35 ? i *= 5 : o <= 0.75 && (i *= 2), n[0] = Math.ceil(n[0] / i) * i, n[1] = Math.floor(n[1] / i) * i + i * 0.5, n[2] = i, n;
      }
      function No(t, e) {
        return u.range.apply(u, sr(t, e));
      }
      function To(t, e, n) {
        var r = sr(t, e);
        if (n) {
          var i = pa.exec(n);
          if (i.shift(), i[8] === "s") {
            var o = u.formatPrefix(Math.max(V(r[0]), V(r[1])));
            return i[7] || (i[7] = "." + bi(o.scale(r[2]))), i[8] = "f", n = u.format(i.join("")), function(s) {
              return n(o.scale(s)) + o.symbol;
            };
          }
          i[7] || (i[7] = "." + Bc(i[8], r)), n = i.join("");
        } else
          n = ",." + bi(r[2]) + "f";
        return u.format(n);
      }
      var Dc = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function bi(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Bc(t, e) {
        var n = bi(e[2]);
        return t in Dc ? Math.abs(n - bi(Math.max(V(e[0]), V(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
      }
      u.scale.log = function() {
        return Ds(u.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function Ds(t, e, n, r) {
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
          var a = wi(r.map(i), n ? Math : Ic);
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
          if (!arguments.length) return Bs;
          arguments.length < 2 ? l = Bs : typeof l != "function" && (l = u.format(l));
          var c = Math.max(1, e * a / s.ticks().length);
          return function(f) {
            var d = f / o(Math.round(i(f)));
            return d * e < e - 0.5 && (d *= e), d <= c ? l(f) : "";
          };
        }, s.copy = function() {
          return Ds(t.copy(), e, n, r);
        }, $o(s, t);
      }
      var Bs = u.format(".0e"), Ic = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      u.scale.pow = function() {
        return Is(u.scale.linear(), 1, [0, 1]);
      };
      function Is(t, e, n) {
        var r = xi(e), i = xi(1 / e);
        function o(s) {
          return t(r(s));
        }
        return o.invert = function(s) {
          return i(t.invert(s));
        }, o.domain = function(s) {
          return arguments.length ? (t.domain((n = s.map(Number)).map(r)), o) : n;
        }, o.ticks = function(s) {
          return No(n, s);
        }, o.tickFormat = function(s, a) {
          return To(n, s, a);
        }, o.nice = function(s) {
          return o.domain(qs(n, s));
        }, o.exponent = function(s) {
          return arguments.length ? (r = xi(e = s), i = xi(1 / e), t.domain(n.map(r)), o) : e;
        }, o.copy = function() {
          return Is(t.copy(), e, n);
        }, $o(o, t);
      }
      function xi(t) {
        return function(e) {
          return e < 0 ? -Math.pow(-e, t) : Math.pow(e, t);
        };
      }
      u.scale.sqrt = function() {
        return u.scale.pow().exponent(0.5);
      }, u.scale.ordinal = function() {
        return js([], {
          t: "range",
          a: [[]]
        });
      };
      function js(t, e) {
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
          t = [], n = new yt();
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
          return js(t, e);
        }, o.domain(t);
      }
      u.scale.category10 = function() {
        return u.scale.ordinal().range(jc);
      }, u.scale.category20 = function() {
        return u.scale.ordinal().range(Hc);
      }, u.scale.category20b = function() {
        return u.scale.ordinal().range(Uc);
      }, u.scale.category20c = function() {
        return u.scale.ordinal().range(Gc);
      };
      var jc = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(Dr), Hc = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(Dr), Uc = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(Dr), Gc = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(Dr);
      u.scale.quantile = function() {
        return Hs([], []);
      };
      function Hs(t, e) {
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
          return Hs(t, e);
        }, r();
      }
      u.scale.quantize = function() {
        return Us(0, 1, [0, 1]);
      };
      function Us(t, e, n) {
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
          return Us(t, e, n);
        }, s();
      }
      u.scale.threshold = function() {
        return Gs([0.5], [0, 1]);
      };
      function Gs(t, e) {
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
          return Gs(t, e);
        }, n;
      }
      u.scale.identity = function() {
        return Ws([0, 1]);
      };
      function Ws(t) {
        function e(n) {
          return +n;
        }
        return e.invert = e, e.domain = e.range = function(n) {
          return arguments.length ? (t = n.map(e), e) : t;
        }, e.ticks = function(n) {
          return No(t, n);
        }, e.tickFormat = function(n, r) {
          return To(t, n, r);
        }, e.copy = function() {
          return Ws(t);
        }, e;
      }
      u.svg = {};
      function Wc() {
        return 0;
      }
      u.svg.arc = function() {
        var t = Yc, e = Vc, n = Wc, r = Mi, i = Ys, o = Vs, s = Qc;
        function a() {
          var c = Math.max(0, +t.apply(this, arguments)), f = Math.max(0, +e.apply(this, arguments)), d = i.apply(this, arguments) - oe, p = o.apply(this, arguments) - oe, _ = Math.abs(p - d), b = d > p ? 0 : 1;
          if (f < c && (g = f, f = c, c = g), _ >= xe) return l(f, b) + (c ? l(c, 1 - b) : "") + "Z";
          var g, m, v, x, y = 0, w = 0, T, N, E, S, Y, K, Mt, lt, ht = [];
          if ((x = (+s.apply(this, arguments) || 0) / 2) && (v = r === Mi ? Math.sqrt(c * c + f * f) : +r.apply(this, arguments), b || (w *= -1), f && (w = Qe(v / f * Math.sin(x))), c && (y = Qe(v / c * Math.sin(x)))), f) {
            T = f * Math.cos(d + w), N = f * Math.sin(d + w), E = f * Math.cos(p - w), S = f * Math.sin(p - w);
            var F = Math.abs(p - d - 2 * w) <= Et ? 0 : 1;
            if (w && ki(T, N, E, S) === b ^ F) {
              var X = (d + p) / 2;
              T = f * Math.cos(X), N = f * Math.sin(X), E = S = null;
            }
          } else
            T = N = 0;
          if (c) {
            Y = c * Math.cos(p - y), K = c * Math.sin(p - y), Mt = c * Math.cos(d + y), lt = c * Math.sin(d + y);
            var ot = Math.abs(d - p + 2 * y) <= Et ? 0 : 1;
            if (y && ki(Y, K, Mt, lt) === 1 - b ^ ot) {
              var D = (d + p) / 2;
              Y = c * Math.cos(D), K = c * Math.sin(D), Mt = lt = null;
            }
          } else
            Y = K = 0;
          if (_ > H && (g = Math.min(Math.abs(f - c) / 2, +n.apply(this, arguments))) > 1e-3) {
            m = c < f ^ b ? 0 : 1;
            var nt = g, Rt = g;
            if (_ < Et) {
              var Xt = Mt == null ? [Y, K] : E == null ? [T, N] : go([T, N], [Mt, lt], [E, S], [Y, K]), ne = T - Xt[0], se = N - Xt[1], fe = E - Xt[0], Te = S - Xt[1], Fe = 1 / Math.sin(Math.acos((ne * fe + se * Te) / (Math.sqrt(ne * ne + se * se) * Math.sqrt(fe * fe + Te * Te))) / 2), ze = Math.sqrt(Xt[0] * Xt[0] + Xt[1] * Xt[1]);
              Rt = Math.min(g, (c - ze) / (Fe - 1)), nt = Math.min(g, (f - ze) / (Fe + 1));
            }
            if (E != null) {
              var qe = Si(Mt == null ? [Y, K] : [Mt, lt], [T, N], f, nt, b), $e = Si([E, S], [Y, K], f, nt, b);
              g === nt ? ht.push("M", qe[0], "A", nt, ",", nt, " 0 0,", m, " ", qe[1], "A", f, ",", f, " 0 ", 1 - b ^ ki(qe[1][0], qe[1][1], $e[1][0], $e[1][1]), ",", b, " ", $e[1], "A", nt, ",", nt, " 0 0,", m, " ", $e[0]) : ht.push("M", qe[0], "A", nt, ",", nt, " 0 1,", m, " ", $e[0]);
            } else
              ht.push("M", T, ",", N);
            if (Mt != null) {
              var De = Si([T, N], [Mt, lt], c, -Rt, b), jn = Si([Y, K], E == null ? [T, N] : [E, S], c, -Rt, b);
              g === Rt ? ht.push("L", jn[0], "A", Rt, ",", Rt, " 0 0,", m, " ", jn[1], "A", c, ",", c, " 0 ", b ^ ki(jn[1][0], jn[1][1], De[1][0], De[1][1]), ",", 1 - b, " ", De[1], "A", Rt, ",", Rt, " 0 0,", m, " ", De[0]) : ht.push("L", jn[0], "A", Rt, ",", Rt, " 0 0,", m, " ", De[0]);
            } else
              ht.push("L", Y, ",", K);
          } else
            ht.push("M", T, ",", N), E != null && ht.push("A", f, ",", f, " 0 ", F, ",", b, " ", E, ",", S), ht.push("L", Y, ",", K), Mt != null && ht.push("A", c, ",", c, " 0 ", ot, ",", 1 - b, " ", Mt, ",", lt);
          return ht.push("Z"), ht.join("");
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
      function Yc(t) {
        return t.innerRadius;
      }
      function Vc(t) {
        return t.outerRadius;
      }
      function Ys(t) {
        return t.startAngle;
      }
      function Vs(t) {
        return t.endAngle;
      }
      function Qc(t) {
        return t && t.padAngle;
      }
      function ki(t, e, n, r) {
        return (t - n) * e - (e - r) * t > 0 ? 0 : 1;
      }
      function Si(t, e, n, r, i) {
        var o = t[0] - e[0], s = t[1] - e[1], a = (i ? r : -r) / Math.sqrt(o * o + s * s), l = a * s, c = -a * o, f = t[0] + l, d = t[1] + c, p = e[0] + l, _ = e[1] + c, b = (f + p) / 2, g = (d + _) / 2, m = p - f, v = _ - d, x = m * m + v * v, y = n - r, w = f * _ - p * d, T = (v < 0 ? -1 : 1) * Math.sqrt(Math.max(0, y * y * x - w * w)), N = (w * v - m * T) / x, E = (-w * m - v * T) / x, S = (w * v + m * T) / x, Y = (-w * m + v * T) / x, K = N - b, Mt = E - g, lt = S - b, ht = Y - g;
        return K * K + Mt * Mt > lt * lt + ht * ht && (N = S, E = Y), [[N - l, E - c], [N * n / y, E * n / y]];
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
        "linear-closed": Xs,
        step: Xc,
        "step-before": Ro,
        "step-after": Oo,
        basis: Zs,
        "basis-open": tf,
        "basis-closed": ef,
        bundle: nf,
        cardinal: Kc,
        "cardinal-open": Zc,
        "cardinal-closed": Jc,
        monotone: af
      });
      zo.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function tn(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function Xs(t) {
        return t.join("L") + "Z";
      }
      function Xc(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r[0] + (r = t[e])[0]) / 2, "V", r[1]);
        return n > 1 && i.push("H", r[0]), i.join("");
      }
      function Ro(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("V", (r = t[e])[1], "H", r[0]);
        return i.join("");
      }
      function Oo(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r = t[e])[0], "V", r[1]);
        return i.join("");
      }
      function Zc(t, e) {
        return t.length < 4 ? tn(t) : t[1] + Ci(t.slice(1, -1), Po(t, e));
      }
      function Jc(t, e) {
        return t.length < 3 ? Xs(t) : t[0] + Ci((t.push(t[0]), t), Po([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function Kc(t, e) {
        return t.length < 3 ? tn(t) : t[0] + Ci(t, Po(t, e));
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
      function Po(t, e) {
        for (var n = [], r = (1 - e) / 2, i, o = t[0], s = t[1], a = 1, l = t.length; ++a < l; )
          i = o, o = s, s = t[a], n.push([r * (s[0] - i[0]), r * (s[1] - i[1])]);
        return n;
      }
      function Zs(t) {
        if (t.length < 3) return tn(t);
        var e = 1, n = t.length, r = t[0], i = r[0], o = r[1], s = [i, i, i, (r = t[1])[0]], a = [o, o, o, r[1]], l = [i, ",", o, "L", Ge(Sn, s), ",", Ge(Sn, a)];
        for (t.push(t[n - 1]); ++e <= n; )
          r = t[e], s.shift(), s.push(r[0]), a.shift(), a.push(r[1]), Fo(l, s, a);
        return t.pop(), l.push("L", r), l.join("");
      }
      function tf(t) {
        if (t.length < 4) return tn(t);
        for (var e = [], n = -1, r = t.length, i, o = [0], s = [0]; ++n < 3; )
          i = t[n], o.push(i[0]), s.push(i[1]);
        for (e.push(Ge(Sn, o) + "," + Ge(Sn, s)), --n; ++n < r; )
          i = t[n], o.shift(), o.push(i[0]), s.shift(), s.push(i[1]), Fo(e, o, s);
        return e.join("");
      }
      function ef(t) {
        for (var e, n = -1, r = t.length, i = r + 4, o, s = [], a = []; ++n < 4; )
          o = t[n % r], s.push(o[0]), a.push(o[1]);
        for (e = [Ge(Sn, s), ",", Ge(Sn, a)], --n; ++n < i; )
          o = t[n % r], s.shift(), s.push(o[0]), a.shift(), a.push(o[1]), Fo(e, s, a);
        return e.join("");
      }
      function nf(t, e) {
        var n = t.length - 1;
        if (n)
          for (var r = t[0][0], i = t[0][1], o = t[n][0] - r, s = t[n][1] - i, a = -1, l, c; ++a <= n; )
            l = t[a], c = a / n, l[0] = e * l[0] + (1 - e) * (r + c * o), l[1] = e * l[1] + (1 - e) * (i + c * s);
        return Zs(t);
      }
      function Ge(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var Js = [0, 2 / 3, 1 / 3, 0], Ks = [0, 1 / 3, 2 / 3, 0], Sn = [0, 1 / 6, 2 / 3, 1 / 6];
      function Fo(t, e, n) {
        t.push("C", Ge(Js, e), ",", Ge(Js, n), ",", Ge(Ks, e), ",", Ge(Ks, n), ",", Ge(Sn, e), ",", Ge(Sn, n));
      }
      function Lo(t, e) {
        return (e[1] - t[1]) / (e[0] - t[0]);
      }
      function rf(t) {
        for (var e = 0, n = t.length - 1, r = [], i = t[0], o = t[1], s = r[0] = Lo(i, o); ++e < n; )
          r[e] = (s + (s = Lo(i = o, o = t[e + 1]))) / 2;
        return r[e] = s, r;
      }
      function of(t) {
        for (var e = [], n, r, i, o, s = rf(t), a = -1, l = t.length - 1; ++a < l; )
          n = Lo(t[a], t[a + 1]), V(n) < H ? s[a] = s[a + 1] = 0 : (r = s[a] / n, i = s[a + 1] / n, o = r * r + i * i, o > 9 && (o = n * 3 / Math.sqrt(o), s[a] = o * r, s[a + 1] = o * i));
        for (a = -1; ++a <= l; )
          o = (t[Math.min(l, a + 1)][0] - t[Math.max(0, a - 1)][0]) / (6 * (1 + s[a] * s[a])), e.push([o || 0, s[a] * o || 0]);
        return e;
      }
      function af(t) {
        return t.length < 3 ? tn(t) : t[0] + Ci(t, of(t));
      }
      u.svg.line.radial = function() {
        var t = Qs(tl);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function tl(t) {
        for (var e, n = -1, r = t.length, i, o; ++n < r; )
          e = t[n], i = e[0], o = e[1] - oe, e[0] = i * Math.cos(o), e[1] = i * Math.sin(o);
        return t;
      }
      function el(t) {
        var e = tr, n = tr, r = 0, i = wr, o = _r, s = tn, a = s.key, l = s, c = "L", f = 0.7;
        function d(p) {
          var _ = [], b = [], g = [], m = -1, v = p.length, x, y = ce(e), w = ce(r), T = e === n ? function() {
            return E;
          } : ce(n), N = r === i ? function() {
            return S;
          } : ce(i), E, S;
          function Y() {
            _.push("M", s(t(g), f), c, l(t(b.reverse()), f), "Z");
          }
          for (; ++m < v; )
            o.call(this, x = p[m], m) ? (b.push([E = +y.call(this, x, m), S = +w.call(this, x, m)]), g.push([+T.call(this, x, m), +N.call(this, x, m)])) : b.length && (Y(), b = [], g = []);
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
      Ro.reverse = Oo, Oo.reverse = Ro, u.svg.area = function() {
        return el(St);
      }, u.svg.area.radial = function() {
        var t = el(tl);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, u.svg.chord = function() {
        var t = uo, e = co, n = sf, r = Ys, i = Vs;
        function o(f, d) {
          var p = s(this, t, f, d), _ = s(this, e, f, d);
          return "M" + p.p0 + l(p.r, p.p1, p.a1 - p.a0) + (a(p, _) ? c(p.r, p.p1, p.r, p.p0) : c(p.r, p.p1, _.r, _.p0) + l(_.r, _.p1, _.a1 - _.a0) + c(_.r, _.p1, p.r, p.p0)) + "Z";
        }
        function s(f, d, p, _) {
          var b = d.call(f, p, _), g = n.call(f, b, _), m = r.call(f, b, _) - oe, v = i.call(f, b, _) - oe;
          return {
            r: g,
            a0: m,
            a1: v,
            p0: [g * Math.cos(m), g * Math.sin(m)],
            p1: [g * Math.cos(v), g * Math.sin(v)]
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
      function sf(t) {
        return t.radius;
      }
      u.svg.diagonal = function() {
        var t = uo, e = co, n = nl;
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
      function nl(t) {
        return [t.x, t.y];
      }
      u.svg.diagonal.radial = function() {
        var t = u.svg.diagonal(), e = nl, n = t.projection;
        return t.projection = function(r) {
          return arguments.length ? n(lf(e = r)) : e;
        }, t;
      };
      function lf(t) {
        return function() {
          var e = t.apply(this, arguments), n = e[0], r = e[1] - oe;
          return [n * Math.cos(r), n * Math.sin(r)];
        };
      }
      u.svg.symbol = function() {
        var t = cf, e = uf;
        function n(r, i) {
          return (il.get(t.call(this, r, i)) || rl)(e.call(this, r, i));
        }
        return n.type = function(r) {
          return arguments.length ? (t = ce(r), n) : t;
        }, n.size = function(r) {
          return arguments.length ? (e = ce(r), n) : e;
        }, n;
      };
      function uf() {
        return 64;
      }
      function cf() {
        return "circle";
      }
      function rl(t) {
        var e = Math.sqrt(t / Et);
        return "M0," + e + "A" + e + "," + e + " 0 1,1 0," + -e + "A" + e + "," + e + " 0 1,1 0," + e + "Z";
      }
      var il = u.map({
        circle: rl,
        cross: function(t) {
          var e = Math.sqrt(t / 5) / 2;
          return "M" + -3 * e + "," + -e + "H" + -e + "V" + -3 * e + "H" + e + "V" + -e + "H" + 3 * e + "V" + e + "H" + e + "V" + 3 * e + "H" + -e + "V" + e + "H" + -3 * e + "Z";
        },
        diamond: function(t) {
          var e = Math.sqrt(t / (2 * ol)), n = e * ol;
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
      u.svg.symbolTypes = il.keys();
      var Ai = Math.sqrt(3), ol = Math.tan(30 * Nt);
      xt.transition = function(t) {
        for (var e = Bn || ++sl, n = Do(t), r = [], i, o, s = $i || {
          time: Date.now(),
          ease: Bu,
          delay: 0,
          duration: 250
        }, a = -1, l = this.length; ++a < l; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, d = c.length; ++f < d; )
            (o = c[f]) && Ni(o, f, n, e, s), i.push(o);
        }
        return Er(r, n, e);
      }, xt.interrupt = function(t) {
        return this.each(t == null ? Ei : al(Do(t)));
      };
      var Ei = al(Do());
      function al(t) {
        return function() {
          var e, n, r;
          (e = this[t]) && (r = e[n = e.active]) && (r.timer.c = null, r.timer.t = NaN, --e.count ? delete e[n] : delete this[t], e.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
        };
      }
      function Er(t, e, n) {
        return mt(t, ye), t.namespace = e, t.id = n, t;
      }
      var ye = [], sl = 0, Bn, $i;
      ye.call = xt.call, ye.empty = xt.empty, ye.node = xt.node, ye.size = xt.size, u.transition = function(t, e) {
        return t && t.transition ? Bn ? t.transition(e) : t : u.selection().transition(t);
      }, u.transition.prototype = ye, ye.select = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, s;
        t = ee(t);
        for (var a = -1, l = this.length; ++a < l; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, d = c.length; ++f < d; )
            (s = c[f]) && (o = t.call(s, s.__data__, f, a)) ? ("__data__" in s && (o.__data__ = s.__data__), Ni(o, f, n, e, s[n][e]), i.push(o)) : i.push(null);
        }
        return Er(r, n, e);
      }, ye.selectAll = function(t) {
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
      }, ye.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = dr(t));
        for (var o = 0, s = this.length; o < s; o++) {
          e.push(n = []);
          for (var r = this[o], a = 0, l = r.length; a < l; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return Er(e, this.namespace, this.id);
      }, ye.tween = function(t, e) {
        var n = this.id, r = this.namespace;
        return arguments.length < 2 ? this.node()[r][n].tween.get(t) : He(this, e == null ? function(i) {
          i[r][n].tween.remove(t);
        } : function(i) {
          i[r][n].tween.set(t, e);
        });
      };
      function qo(t, e, n, r) {
        var i = t.id, o = t.namespace;
        return He(t, typeof n == "function" ? function(s, a, l) {
          s[o][i].tween.set(e, r(n.call(s, s.__data__, a, l)));
        } : (n = r(n), function(s) {
          s[o][i].tween.set(e, n);
        }));
      }
      ye.attr = function(t, e) {
        if (arguments.length < 2) {
          for (e in t) this.attr(e, t[e]);
          return this;
        }
        var n = t == "transform" ? xs : Dn, r = u.ns.qualify(t);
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
        return qo(this, "attr." + t, e, r.local ? a : s);
      }, ye.attrTween = function(t, e) {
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
      }, ye.style = function(t, e, n) {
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
        return qo(this, "style." + t, e, o);
      }, ye.styleTween = function(t, e, n) {
        arguments.length < 3 && (n = "");
        function r(i, o) {
          var s = e.call(this, i, o, q(this).getComputedStyle(this, null).getPropertyValue(t));
          return s && function(a) {
            this.style.setProperty(t, s(a), n);
          };
        }
        return this.tween("style." + t, r);
      }, ye.text = function(t) {
        return qo(this, "text", t, ff);
      };
      function ff(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      ye.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var e;
          this[t].count < 2 && (e = this.parentNode) && e.removeChild(this);
        });
      }, ye.ease = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].ease : (typeof t != "function" && (t = u.ease.apply(u, arguments)), He(this, function(r) {
          r[n][e].ease = t;
        }));
      }, ye.delay = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].delay : He(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].delay = +t.call(r, r.__data__, i, o);
        } : (t = +t, function(r) {
          r[n][e].delay = t;
        }));
      }, ye.duration = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].duration : He(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].duration = Math.max(1, t.call(r, r.__data__, i, o));
        } : (t = Math.max(1, t), function(r) {
          r[n][e].duration = t;
        }));
      }, ye.each = function(t, e) {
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
      }, ye.transition = function() {
        for (var t = this.id, e = ++sl, n = this.namespace, r = [], i, o, s, a, l = 0, c = this.length; l < c; l++) {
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
      function Do(t) {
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
          var m = o.active, v = o[m];
          v && (v.timer.c = null, v.timer.t = NaN, --o.count, delete o[m], v.event && v.event.interrupt.call(t, t.__data__, v.index));
          for (var x in o)
            if (+x < r) {
              var y = o[x];
              y.timer.c = null, y.timer.t = NaN, --o.count, delete o[x];
            }
          l.c = b, Yr(function() {
            return l.c && b(g || 1) && (l.c = null, l.t = NaN), 1;
          }, 0, a), o.active = r, s.event && s.event.start.call(t, t.__data__, e), d = [], s.tween.forEach(function(w, T) {
            (T = T.call(t, t.__data__, e)) && d.push(T);
          }), f = s.ease, c = s.duration;
        }
        function b(g) {
          for (var m = g / c, v = f(m), x = d.length; x > 0; )
            d[--x].call(t, v);
          if (m >= 1)
            return s.event && s.event.end.call(t, t.__data__, e), --o.count ? delete o[r] : delete t[n], 1;
        }
        s || (a = i.time, l = Yr(p, 0, a), s = o[r] = {
          tween: new yt(),
          time: a,
          timer: l,
          delay: i.delay,
          duration: i.duration,
          ease: i.ease,
          index: e
        }, i = null, ++o.count);
      }
      u.svg.axis = function() {
        var t = u.scale.linear(), e = ll, n = 6, r = 6, i = 3, o = [10], s = null, a;
        function l(c) {
          c.each(function() {
            var f = u.select(this), d = this.__chart__ || t, p = this.__chart__ = t.copy(), _ = s ?? (p.ticks ? p.ticks.apply(p, o) : p.domain()), b = a ?? (p.tickFormat ? p.tickFormat.apply(p, o) : St), g = f.selectAll(".tick").data(_, p), m = g.enter().insert("g", ".domain").attr("class", "tick").style("opacity", H), v = u.transition(g.exit()).style("opacity", H).remove(), x = u.transition(g.order()).style("opacity", 1), y = Math.max(n, 0) + i, w, T = yi(p), N = f.selectAll(".domain").data([0]), E = (N.enter().append("path").attr("class", "domain"), u.transition(N));
            m.append("line"), m.append("text");
            var S = m.select("line"), Y = x.select("line"), K = g.select("text").text(b), Mt = m.select("text"), lt = x.select("text"), ht = e === "top" || e === "left" ? -1 : 1, F, X, ot, D;
            if (e === "bottom" || e === "top" ? (w = pf, F = "x", ot = "y", X = "x2", D = "y2", K.attr("dy", ht < 0 ? "0em" : ".71em").style("text-anchor", "middle"), E.attr("d", "M" + T[0] + "," + ht * r + "V0H" + T[1] + "V" + ht * r)) : (w = hf, F = "y", ot = "x", X = "y2", D = "x2", K.attr("dy", ".32em").style("text-anchor", ht < 0 ? "end" : "start"), E.attr("d", "M" + ht * r + "," + T[0] + "H0V" + T[1] + "H" + ht * r)), S.attr(D, ht * n), Mt.attr(ot, ht * y), Y.attr(X, 0).attr(D, ht * n), lt.attr(F, 0).attr(ot, ht * y), p.rangeBand) {
              var nt = p, Rt = nt.rangeBand() / 2;
              d = p = function(Xt) {
                return nt(Xt) + Rt;
              };
            } else d.rangeBand ? d = p : v.call(w, p, d);
            m.call(w, d, p), x.call(w, p, p);
          });
        }
        return l.scale = function(c) {
          return arguments.length ? (t = c, l) : t;
        }, l.orient = function(c) {
          return arguments.length ? (e = c in df ? c + "" : ll, l) : e;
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
      var ll = "bottom", df = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function pf(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(" + (isFinite(i) ? i : n(r)) + ",0)";
        });
      }
      function hf(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(0," + (isFinite(i) ? i : n(r)) + ")";
        });
      }
      u.svg.brush = function() {
        var t = Ht(f, "brushstart", "brush", "brushend"), e = null, n = null, r = [0, 0], i = [0, 0], o, s, a = !0, l = !0, c = Bo[0];
        function f(g) {
          g.each(function() {
            var m = u.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", b).on("touchstart.brush", b), v = m.selectAll(".background").data([0]);
            v.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), m.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var x = m.selectAll(".resize").data(c, St);
            x.exit().remove(), x.enter().append("g").attr("class", function(N) {
              return "resize " + N;
            }).style("cursor", function(N) {
              return gf[N];
            }).append("rect").attr("x", function(N) {
              return /[ew]$/.test(N) ? -3 : null;
            }).attr("y", function(N) {
              return /^[ns]/.test(N) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), x.style("display", f.empty() ? "none" : null);
            var y = u.transition(m), w = u.transition(v), T;
            e && (T = yi(e), w.attr("x", T[0]).attr("width", T[1] - T[0]), p(y)), n && (T = yi(n), w.attr("y", T[0]).attr("height", T[1] - T[0]), _(y)), d(y);
          });
        }
        f.event = function(g) {
          g.each(function() {
            var m = t.of(this, arguments), v = {
              x: r,
              y: i,
              i: o,
              j: s
            }, x = this.__chart__ || v;
            this.__chart__ = v, Bn ? u.select(this).transition().each("start.brush", function() {
              o = x.i, s = x.j, r = x.x, i = x.y, m({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var y = vi(r, v.x), w = vi(i, v.y);
              return o = s = null, function(T) {
                r = v.x = y(T), i = v.y = w(T), m({
                  type: "brush",
                  mode: "resize"
                });
              };
            }).each("end.brush", function() {
              o = v.i, s = v.j, m({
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
          var g = this, m = u.select(u.event.target), v = t.of(g, arguments), x = u.select(g), y = m.datum(), w = !/^(n|s)$/.test(y) && e, T = !/^(e|w)$/.test(y) && n, N = m.classed("extent"), E = J(g), S, Y = u.mouse(g), K, Mt = u.select(q(g)).on("keydown.brush", F).on("keyup.brush", X);
          if (u.event.changedTouches ? Mt.on("touchmove.brush", ot).on("touchend.brush", nt) : Mt.on("mousemove.brush", ot).on("mouseup.brush", nt), x.interrupt().selectAll("*").interrupt(), N)
            Y[0] = r[0] - Y[0], Y[1] = i[0] - Y[1];
          else if (y) {
            var lt = +/w$/.test(y), ht = +/^n/.test(y);
            K = [r[1 - lt] - Y[0], i[1 - ht] - Y[1]], Y[0] = r[lt], Y[1] = i[ht];
          } else u.event.altKey && (S = Y.slice());
          x.style("pointer-events", "none").selectAll(".resize").style("display", null), u.select("body").style("cursor", m.style("cursor")), v({
            type: "brushstart"
          }), ot();
          function F() {
            u.event.keyCode == 32 && (N || (S = null, Y[0] -= r[1], Y[1] -= i[1], N = 2), Ut());
          }
          function X() {
            u.event.keyCode == 32 && N == 2 && (Y[0] += r[1], Y[1] += i[1], N = 0, Ut());
          }
          function ot() {
            var Rt = u.mouse(g), Xt = !1;
            K && (Rt[0] += K[0], Rt[1] += K[1]), N || (u.event.altKey ? (S || (S = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), Y[0] = r[+(Rt[0] < S[0])], Y[1] = i[+(Rt[1] < S[1])]) : S = null), w && D(Rt, e, 0) && (p(x), Xt = !0), T && D(Rt, n, 1) && (_(x), Xt = !0), Xt && (d(x), v({
              type: "brush",
              mode: N ? "move" : "resize"
            }));
          }
          function D(Rt, Xt, ne) {
            var se = yi(Xt), fe = se[0], Te = se[1], Fe = Y[ne], ze = ne ? i : r, qe = ze[1] - ze[0], $e, De;
            if (N && (fe -= Fe, Te -= qe + Fe), $e = (ne ? l : a) ? Math.max(fe, Math.min(Te, Rt[ne])) : Rt[ne], N ? De = ($e += Fe) + qe : (S && (Fe = Math.max(fe, Math.min(Te, 2 * S[ne] - $e))), Fe < $e ? (De = $e, $e = Fe) : De = Fe), ze[0] != $e || ze[1] != De)
              return ne ? s = null : o = null, ze[0] = $e, ze[1] = De, !0;
          }
          function nt() {
            ot(), x.style("pointer-events", "all").selectAll(".resize").style("display", f.empty() ? "none" : null), u.select("body").style("cursor", null), Mt.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), E(), v({
              type: "brushend"
            });
          }
        }
        return f.x = function(g) {
          return arguments.length ? (e = g, c = Bo[!e << 1 | !n], f) : e;
        }, f.y = function(g) {
          return arguments.length ? (n = g, c = Bo[!e << 1 | !n], f) : n;
        }, f.clamp = function(g) {
          return arguments.length ? (e && n ? (a = !!g[0], l = !!g[1]) : e ? a = !!g : n && (l = !!g), f) : e && n ? [a, l] : e ? a : n ? l : null;
        }, f.extent = function(g) {
          var m, v, x, y, w;
          return arguments.length ? (e && (m = g[0], v = g[1], n && (m = m[0], v = v[0]), o = [m, v], e.invert && (m = e(m), v = e(v)), v < m && (w = m, m = v, v = w), (m != r[0] || v != r[1]) && (r = [m, v])), n && (x = g[0], y = g[1], e && (x = x[1], y = y[1]), s = [x, y], n.invert && (x = n(x), y = n(y)), y < x && (w = x, x = y, y = w), (x != i[0] || y != i[1]) && (i = [x, y])), f) : (e && (o ? (m = o[0], v = o[1]) : (m = r[0], v = r[1], e.invert && (m = e.invert(m), v = e.invert(v)), v < m && (w = m, m = v, v = w))), n && (s ? (x = s[0], y = s[1]) : (x = i[0], y = i[1], n.invert && (x = n.invert(x), y = n.invert(y)), y < x && (w = x, x = y, y = w))), e && n ? [[m, x], [v, y]] : e ? [m, v] : n && [x, y]);
        }, f.clear = function() {
          return f.empty() || (r = [0, 0], i = [0, 0], o = s = null), f;
        }, f.empty = function() {
          return !!e && r[0] == r[1] || !!n && i[0] == i[1];
        }, u.rebind(f, t, "on");
      };
      var gf = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, Bo = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], Io = Ot.format = va.timeFormat, ul = Io.utc, cl = ul("%Y-%m-%dT%H:%M:%S.%LZ");
      Io.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? jo : cl;
      function jo(t) {
        return t.toISOString();
      }
      jo.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, jo.toString = cl.toString, Ot.second = zn(function(t) {
        return new Ee(Math.floor(t / 1e3) * 1e3);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), Ot.seconds = Ot.second.range, Ot.seconds.utc = Ot.second.utc.range, Ot.minute = zn(function(t) {
        return new Ee(Math.floor(t / 6e4) * 6e4);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), Ot.minutes = Ot.minute.range, Ot.minutes.utc = Ot.minute.utc.range, Ot.hour = zn(function(t) {
        var e = t.getTimezoneOffset() / 60;
        return new Ee((Math.floor(t / 36e5 - e) + e) * 36e5);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 36e5);
      }, function(t) {
        return t.getHours();
      }), Ot.hours = Ot.hour.range, Ot.hours.utc = Ot.hour.utc.range, Ot.month = zn(function(t) {
        return t = Ot.day(t), t.setDate(1), t;
      }, function(t, e) {
        t.setMonth(t.getMonth() + e);
      }, function(t) {
        return t.getMonth();
      }), Ot.months = Ot.month.range, Ot.months.utc = Ot.month.utc.range;
      function Ho(t, e, n) {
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
          }), s)[2]] : c ? e[l / Ti[c - 1] < Ti[c] / l ? c - 1 : c] : [_f, sr(o, s)[2]];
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
          return Ho(t.copy(), e, n);
        }, $o(r, t);
      }
      function In(t) {
        return new Date(t);
      }
      var Ti = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], Uo = [[Ot.second, 1], [Ot.second, 5], [Ot.second, 15], [Ot.second, 30], [Ot.minute, 1], [Ot.minute, 5], [Ot.minute, 15], [Ot.minute, 30], [Ot.hour, 1], [Ot.hour, 3], [Ot.hour, 6], [Ot.hour, 12], [Ot.day, 1], [Ot.day, 2], [Ot.week, 1], [Ot.month, 1], [Ot.month, 3], [Ot.year, 1]], mf = Io.multi([[".%L", function(t) {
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
      }], ["%Y", _r]]), _f = {
        range: function(t, e, n) {
          return u.range(Math.ceil(t / n) * n, +e, n).map(In);
        },
        floor: St,
        ceil: St
      };
      Uo.year = Ot.year, Ot.scale = function() {
        return Ho(u.scale.linear(), Uo, mf);
      };
      var fl = Uo.map(function(t) {
        return [t[0].utc, t[1]];
      }), vf = ul.multi([[".%L", function(t) {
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
      fl.year = Ot.year.utc, Ot.scale.utc = function() {
        return Ho(u.scale.linear(), fl, vf);
      }, u.text = Xi(function(t) {
        return t.responseText;
      }), u.json = function(t, e) {
        return jr(t, "application/json", yf, e);
      };
      function yf(t) {
        return JSON.parse(t.responseText);
      }
      u.html = function(t, e) {
        return jr(t, "text/html", wf, e);
      };
      function wf(t) {
        var e = L.createRange();
        return e.selectNode(L.body), e.createContextualFragment(t.responseText);
      }
      u.xml = Xi(function(t) {
        return t.responseXML;
      }), h.exports ? h.exports = u : this.d3 = u;
    }).call(globalThis);
  })(Go)), Go.exports;
}
var Of = Rf();
const Ae = /* @__PURE__ */ zf(Of);
let Xo = { timebuckets: [], formatNumber: (h) => h };
function Wo({ timebuckets: h = [], formatNumber: u = null } = {}) {
  Xo = {
    timebuckets: h,
    formatNumber: typeof u == "function" ? u : (M) => M
  };
}
function wl() {
  return typeof window < "u" ? window.jQuery : null;
}
const vn = {
  header(h, u) {
    const M = wl();
    if (!M) return;
    const C = M("#grid_graph");
    C.html("");
    const L = u.range(), A = u.rangeBand(), q = Ae.select(C.get(0)).append("svg");
    q.attr("height", "15px"), q.attr("width", Math.max(C.width(), 0));
    const B = Xo.timebuckets;
    let P = 0;
    for (const R in B) {
      const W = h + L[R] + A / 2;
      if (P <= W) {
        const gt = q.append("text").attr("class", B[R].history ? "svgheaderhistory" : "svgheadertext").attr("x", W).attr("y", "12").attr("data-bucket", R).text(B[R].name).on("mouseenter", function() {
          const G = parseInt(M(this).attr("data-bucket")), Lt = "&nbsp;" + B[G].startdate + " - " + B[G].enddate + "&nbsp;";
          vn.showTooltip(Lt.replaceAll(" 00:00:00", ""));
        }).on("mouseleave", vn.hideTooltip).on("mousemove", vn.moveTooltip);
        P = W + gt.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(h) {
    let u = Ae.select("#tooltip");
    u.empty() && (u = Ae.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), u.html("" + h).style("display", "block"), vn.moveTooltip();
  },
  hideTooltip() {
    Ae.select("#tooltip").style("display", "none"), Ae.event && Ae.event.stopPropagation();
  },
  moveTooltip() {
    const h = wl();
    if (!h) return;
    let u = Ae.event.pageX + 5, M = Ae.event.pageY - 28;
    const C = h(window).width() - h("#tooltip").width() - 20, L = h(window).height() - h("#tooltip").height() - 20;
    u > C && (u = C, M = Ae.event.pageY + 5), M > L && (M = Ae.event.pageY - h("#tooltip").height() - 25), Ae.select("#tooltip").style({ left: u + "px", top: M + "px" }), Ae.event && Ae.event.stopPropagation();
  },
  miniAxis(h) {
    const u = this.scale().range(), M = this.scale().domain();
    h.append("path").attr("class", "domain").attr("d", "M-10 0 H0 V" + (u[0] - 2) + " H-10"), h.append("text").attr("x", -2).attr("y", 13).attr("text-anchor", "end").text(Pf(Math.round(M[1]))), h.append("text").attr("x", -2).attr("y", u[0] - 5).attr("text-anchor", "end").text(Math.round(M[0], 0));
  }
};
function Pf(h) {
  return Xo.formatNumber(h);
}
function Al(h, u) {
  return h(u);
}
function Zo(h, u, M = null, C = null) {
  return !h || !u ? !1 : typeof h.mount == "function" ? (h.mount(u, M, C), !0) : M && typeof h.update == "function" ? (h.update(M), !0) : !1;
}
function El(h, u) {
  return !h || typeof h.update != "function" ? !1 : (h.update(u), !0);
}
function Jo(h, u = null) {
  return !h || typeof h.destroy != "function" ? !1 : (h.destroy(u), !0);
}
function Ff({
  factory: h,
  rendererOptions: u = {},
  data: M = null,
  mountArgs: C = null,
  el: L = null,
  autoResize: A = !0,
  enabled: q = !0,
  prepare: B = null,
  onMount: P = null,
  onUpdate: R = null
} = {}) {
  const W = L || Pi(null), gt = Pi(null), G = Pi(null);
  let Lt = null, Ct = null, qt = !1;
  const wt = () => Ri(M), Bt = () => Ri(C), V = () => ({ el: W.value, renderer: gt.value });
  function Q(z, U) {
    return console.error(z, U), G.value = U, !1;
  }
  function tt() {
    try {
      return Al(h, { ...Ri(u), d3: Ae, graph: vn });
    } catch (z) {
      return Q("Failed to create D3 renderer", z), null;
    }
  }
  function yt(z) {
    if (!W.value || !gt.value && (gt.value = tt(), !gt.value))
      return !1;
    G.value = null;
    try {
      Zo(gt.value, W.value, wt(), z ?? Bt());
    } catch (U) {
      return Q("Failed to mount D3 chart", U);
    }
    if (!qt && (qt = !0, typeof B == "function"))
      try {
        B(gt.value, W.value);
      } catch (U) {
        Q("Failed to prepare D3 chart", U);
      }
    return typeof P == "function" && P(V()), !0;
  }
  function at(z) {
    if (!gt.value) return !1;
    try {
      if (!El(gt.value, z ?? wt())) return !1;
    } catch (U) {
      return Q("Failed to update D3 chart", U);
    }
    return typeof R == "function" && R(V()), !0;
  }
  function $t() {
    try {
      Jo(gt.value, W.value);
    } catch {
    }
    gt.value = null, qt = !1;
  }
  function Ft() {
    return $t(), yt();
  }
  function k() {
    !A || typeof ResizeObserver > "u" || !W.value || (Lt = new ResizeObserver(() => {
      clearTimeout(Ct), Ct = setTimeout(() => at(), 150);
    }), Lt.observe(W.value));
  }
  return Vo(async () => {
    await Nr(), q && yt(), k();
  }), Tr(
    () => Ri(M),
    (z) => {
      gt.value && at(z);
    }
  ), qi(() => {
    clearTimeout(Ct), Lt && (Lt.disconnect(), Lt = null), $t();
  }), { el: W, renderer: gt, error: G, mount: yt, update: at, remount: Ft };
}
function kp() {
  const h = zr(), u = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new WeakSet();
  let C = !0;
  function L(G) {
    G && new Function("d3", "graph", G)(Ae, vn);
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
  function P(G) {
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
    )(Ae, vn, hl, h, Nr, () => C, G);
  }
  function R(G) {
    const Lt = Oi(G);
    if (M.has(Lt)) return;
    const Ct = Number(G.repeat_interval), qt = Number.isFinite(Ct) && Ct > 0 ? Math.max(1e3, Ct) : 5e3;
    let wt;
    try {
      wt = P(G);
    } catch (V) {
      console.error(`widget ${G.name} repeat script failed to compile`, V);
      return;
    }
    const Bt = setInterval(() => {
      C && wt().catch(() => {
      });
    }, qt);
    u.set(Lt, Bt);
  }
  async function W(G) {
    if (!C) return;
    const Lt = Oi(G);
    if (M.delete(Lt), A(G), G.asynchronous)
      try {
        G.html = await hl(`/widget/${G.name}/${G.args || ""}`, h);
      } catch {
        G.html = ae(Kt("failed"));
      }
    if (C && (await Nr(), !!C)) {
      try {
        L(G.javascript);
      } catch (Ct) {
        console.error(`widget ${G.name} script failed`, Ct);
      }
      G.asynchronous && G.repeat && R(G);
    }
  }
  async function gt(G) {
    await Promise.all(G.map((Lt) => W(Lt)));
  }
  return qi(() => {
    C = !1, B();
  }), { runScript: L, loadWidget: W, loadWidgets: gt, stopWidget: q, stopAll: B };
}
let $r = null, Yo = !1;
function Ko() {
  if (Yo) return null;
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
function Lf() {
  if (Yo || typeof document > "u") return;
  const h = document.getElementById("frepple-report-bootstrap");
  if (h)
    try {
      h.remove();
    } catch {
    }
  Yo = !0, $r = null;
}
function qf(h, u) {
  const M = dn(null), C = dn(!1), L = dn(null), A = dn(null);
  function q(P) {
    return (P || "").split("?")[0];
  }
  async function B() {
    const P = u.value, R = q(P);
    if (!P || P === "/") {
      A.value = P || "/";
      return;
    }
    C.value = !0, L.value = null, A.value = null, M.value = null;
    const W = Ko();
    if (W && W.meta) {
      M.value = W.meta;
      try {
        h.setReportMeta(R, W.meta);
      } catch {
      }
      C.value = !1;
      return;
    }
    try {
      const G = h.getReportMeta ? h.getReportMeta(R) : (h.reportMeta || {})[R];
      if (G) {
        M.value = G, C.value = !1;
        return;
      }
    } catch {
    }
    const gt = P.includes("?") ? "&" : "?";
    try {
      const G = await An(P + gt + "format=meta", {}, h);
      if (typeof G == "string") {
        A.value = P;
        return;
      }
      M.value = G;
      try {
        h.setReportMeta(R, G);
      } catch {
      }
    } catch (G) {
      G && G.status === 404 ? A.value = P : L.value = G;
    } finally {
      C.value = !1;
    }
  }
  return Tr(u, B, { immediate: !0 }), { meta: M, loading: C, error: L, htmlFallback: A, reload: B };
}
async function Df(h, u) {
  if (!u) return {};
  if (h && h.preferences && h.preferences[u])
    return h.preferences[u];
  try {
    const M = Ko();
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
function $l(h) {
  const u = Sf(), M = zr(), C = _e(() => u.fullPath), {
    meta: L,
    loading: A,
    error: q,
    htmlFallback: B,
    reload: P
  } = qf(M, C), R = Pi(null), W = dn(!1);
  async function gt() {
    const wt = u.meta.reportKey;
    if (!wt) {
      R.value = null;
      return;
    }
    const Bt = Ko();
    if (Bt && Object.prototype.hasOwnProperty.call(Bt, "preferences")) {
      R.value = Bt.preferences || {}, W.value = !1;
      try {
        Lf();
      } catch {
      }
      return;
    }
    W.value = !0;
    try {
      R.value = await Df(M, wt);
    } finally {
      W.value = !1;
    }
  }
  Tr(C, gt, { immediate: !0 });
  const G = _e(() => M.prefix + u.path), Lt = _e(() => u.fullPath.slice(u.path.length)), Ct = _e(() => {
    const wt = L.value;
    if (!wt || W.value) return null;
    const Bt = R.value || {};
    return { ...wt, preferences: Bt, favorites: Bt.favorites || {} };
  }), qt = _e(
    () => !!B.value || !!Ct.value && !h.includes(Ct.value.report_type)
  );
  return Tr(
    () => L.value,
    (wt) => {
      wt && wt.title && M.pushCrumb(wt.title, u.fullPath);
    }
  ), { meta: Ct, loading: A, error: q, isNotFound: qt, reload: P, origin: G, search: Lt, route: u };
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
function ta() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function cr(h, u, M) {
  const C = ta();
  let L = 0, A = 0;
  if (h && (L = h.clientWidth || 0, A = h.clientHeight || 0), (!L || !A) && C)
    try {
      !L && u && (L = C(u).width() || 0), !A && M && (A = C(M).height() || 0);
    } catch {
    }
  return { width: L, height: A };
}
function Yn(h, u) {
  if (h && typeof h.querySelector == "function") {
    const C = h.querySelector(u);
    if (C && C.clientWidth) return C.clientWidth;
    if (h.clientWidth) return h.clientWidth;
  }
  const M = ta();
  if (M)
    try {
      const C = M(u).width();
      if (C) return C;
    } catch {
    }
  return 0;
}
function fr({ hostEl: h, singleEl: u, single: M }) {
  if (M) return u ? [u] : [];
  const C = ta(), L = h || (typeof document < "u" ? document : null);
  if (C && L)
    try {
      if (L === document) return C("#grid").find(".graph").toArray();
      const A = C(L).find(".graph").toArray();
      if (A.length) return A;
    } catch {
    }
  return L && typeof L.querySelectorAll == "function" ? Array.from(L.querySelectorAll(".graph")) : [];
}
function En(h) {
  const u = h || (typeof document < "u" ? document : null);
  if (!(!u || typeof u.querySelectorAll != "function"))
    try {
      u.querySelectorAll("svg").forEach((M) => M.remove());
    } catch {
    }
}
function Li(h) {
  const u = h && h.preferences || {}, M = u.favorites || h && h.favorites || {};
  return u.favorites = M, window.preferences = u, window.favorites = u.favorites, { preferences: u, favorites: u.favorites };
}
function Bf({ prefix: h = "", t: u = (M) => M } = {}) {
  function M(B) {
    let P = parseInt(B.color);
    if (B.inventory_item || B.leadtime) {
      if (!isNaN(P))
        return P >= 100 && P < 999999 ? "#008000" : P === 0 ? "#f00" : P === 999999 ? "white" : (P = Math.round(P / 100 * 255), "rgb(255," + P + ",0)");
    } else {
      const R = Math.round(parseInt(B.delay) / 8640) / 10;
      if (parseInt(B.criticality) === 999) return "#f00";
      if (R < 0 || R === 0) return "#008000";
      if (R > 0)
        return P > 100 || P < 0 ? "#f00" : "rgb(255," + Math.round(P / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function C(B) {
    return typeof B == "string" || B instanceof String ? B.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : B;
  }
  function L(B, P, R) {
    const W = window.gantt, gt = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, G = window.jQuery("#jqgh_grid_operationplans").width() || 1, Lt = G / 1e4, Ct = 1e4 / G * 0.5, qt = [], wt = (R.operationplans || []).slice().sort((V, Q) => {
      const tt = Number(V.start_ts ?? V.startdate ?? V.x ?? 0), yt = Number(Q.start_ts ?? Q.startdate ?? Q.x ?? 0);
      if (tt !== yt) return tt - yt;
      const at = Number(V.end_ts ?? V.enddate ?? (V.x ?? 0) + (V.w ?? 0)), $t = Number(Q.end_ts ?? Q.enddate ?? (Q.x ?? 0) + (Q.w ?? 0));
      if (at !== $t) return at - $t;
      const Ft = Number(V.x) || 0, k = Number(Q.x) || 0;
      if (Ft !== k) return Ft - k;
      const z = Number(V.w) || 0, U = Number(Q.w) || 0;
      return z !== U ? z - U : String(V.reference || "").localeCompare(String(Q.reference || ""));
    }), Bt = [];
    for (const V of wt) {
      const Q = Number(V.x) || 0, tt = Math.max(Number(V.w) || 0, 1), yt = Q + tt;
      let at = 0;
      for (; at < qt.length; ++at)
        if (Q >= qt[at] - Ct) {
          qt[at] = yt;
          break;
        }
      at >= qt.length && qt.push(yt);
      const $t = gt[V.type] || "";
      let k = `<a href="${$t ? `${h}/data/input/${$t}/?reference=${encodeURIComponent(String(V.reference || ""))}` : "#"}"><rect class="opplan" x="${Q}" y="${-at * W.rowsize}" fill="${M(V)}" width="${tt}" height="${W.rowsize - 3}"`;
      V.status === "proposed" && (k += ' fill-opacity="0.5"');
      for (const [z, U] of Object.entries(V))
        U != null && (z === "w" || z === "x" || (k += ` data-${z}="${C(String(U))}"`));
      k += "/></a>", Bt.push(k);
    }
    return Bt.push(
      `<line x1="${R.due}" y1="${W.rowsize}" x2="${R.due}" y2="-${qt.length * W.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), Bt.push(
      `<line x1="${R.current}" y1="${W.rowsize}" x2="${R.current}" y2="-${qt.length * W.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${W.rowsize * qt.length + 3}px"><g class="transformer" transform="scale(${Lt},1) translate(0, ${(qt.length - 1) * W.rowsize + 3})" title="${qt.length}">` + Bt.join(`
`) + "</g></svg>";
  }
  function A(B) {
    if (B === void 0 || B === "") return "";
    let P = "";
    for (const R in B)
      P += B[R] + `<a href="${h}/detail/input/resource/` + window.admin_escape(B[R]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return P;
  }
  function q() {
    const B = this, P = (qt) => window.jQuery(B).attr("data-" + qt), R = window.gettext || ((qt) => qt);
    let W = "", gt = Math.round(parseFloat(parseInt(P("delay"))) / 8640) / 10;
    gt < 0.1 ? gt = "" + -gt + " days early" : gt > 0.1 ? gt = "" + gt + " days late" : gt = "on time", P("description") && (W += R("description") + ": " + P("description") + "<br>"), P("batch") && (W += R("batch") + ": " + P("batch") + "<br>");
    const G = P("type"), Lt = (qt) => window.grid ? window.grid.formatNumber(qt) : qt, Ct = (qt) => R(qt) + "<br>" + (P("operation") ? P("operation") + "<br>" : "") + R("reference") + ": " + P("reference") + "<br>" + W + R("start") + ": " + P("startdate") + "<br>" + R("end") + ": " + P("enddate") + "<br>" + R("quantity") + ": " + Lt(parseFloat(P("quantity"))) + "<br>" + (P("required_quantity") != null ? R("required quantity") + ": " + Lt(parseFloat(P("required_quantity"))) + "<br>" : "") + R("criticality") + ": " + P("criticality") + "<br>" + R("delay") + ": " + gt + "<br>" + R("status") + ": " + R(P("status")) + "<br>";
    return G === "MO" ? Ct("manufacturing order") : G === "WO" ? Ct("work order") : G === "PO" ? Ct("purchase order").replace(
      "<br>",
      " " + P("item") + " @ " + P("location") + "<br>" + (P("supplier") ? R("supplier") + ": " + P("supplier") + "<br>" : "")
    ) : G === "DO" ? Ct("distribution order").replace(
      "<br>",
      " " + P("item") + " @ " + P("location") + "<br>" + (P("origin") ? R("origin") + ": " + P("origin") + "<br>" : "")
    ) : G === "STCK" ? R("inventory") + "<br>" + P("item") + " @ " + P("location") + "<br>" + R("quantity") + ": " + Lt(parseFloat(P("quantity"))) + "<br>" : G === "DLVR" ? R("customer delivery") + "<br>" + W + P("item") + " @ " + P("location") + "<br>" + R("demand") + ": " + P("demand") + "<br>" + R("start") + ": " + P("startdate") + "<br>" + R("end") + ": " + P("enddate") + "<br>" + R("quantity") + ": " + Lt(parseFloat(P("quantity"))) + "<br>" + R("criticality") + ": " + P("criticality") + "<br>" + R("delay") + ": " + gt + "<br>" + R("status") + ": " + R(P("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: { ganttcell: L, reslistfmt: A, buildcolor: M, escapeAttribute: C, buildtooltip: q },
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
function If({
  prefix: h = "",
  t: u = (C) => C,
  d3: M = null
} = {}) {
  let C = [], L = [], A = {}, q = {}, B = {}, P = {}, R = 0, W = 0, gt = 150, G = null, Lt = null, Ct = null, qt = null, wt = null, Bt = null, V = null, Q = null, tt = { translate: [0, 0], scale: 1 }, yt = null, at = null, $t = null, Ft = null, k = !1;
  const z = {}, U = {}, j = {};
  let dt = null;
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
    if (dt) {
      if (($ = dt.matches) != null && $.call(dt, "#svggraph,[data-d3-single]")) return dt;
      const I = (J = dt.querySelector) == null ? void 0 : J.call(dt, "#svggraph,[data-d3-path]");
      return I || dt;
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
  function ut($) {
    return $.type === "resource" ? "resource" : $.type === "buffer" ? "buffer" : "operation";
  }
  function ct() {
    return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
  }
  function st($) {
    if (!$ || !$.operation || typeof document > "u") return "";
    const J = document.createElement("div");
    return J.innerHTML = $.operation, (J.textContent || "").trim();
  }
  function Pt() {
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
  function Ut() {
    const $ = typeof window < "u" ? window.jQuery : null;
    $ && $("#grid").find(".table-success").removeClass("table-success");
  }
  function te($) {
    const { jq: J, grid: I, ids: O } = Pt();
    if (!J || !I) return;
    let zt = null;
    for (const oe of O) {
      const Nt = st(I.jqGrid("getRowData", oe));
      if (Nt && $.indexOf(Nt) >= 0) {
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
  function Ht($) {
    const J = ct();
    J && (J.textContent = $.tooltip ? $.tooltip.join(`
`) : $.name, J.style.display = "block"), te($.operationNames || [$.name]);
  }
  function rt() {
    const $ = ct(), J = typeof window < "u" ? window.jQuery : null, I = M.event;
    if (!$ || !J || !I) return;
    const O = J($).outerWidth(), zt = J($).outerHeight();
    let H = I.clientX + 10, Vt = I.clientY - 32;
    H + O > window.innerWidth && (H = I.clientX - O - 10), Vt + zt > window.innerHeight && (Vt = I.clientY - zt - 8), Vt < 0 && (Vt = I.clientY + 16), $.style.left = H + "px", $.style.top = Vt + "px";
  }
  function mt() {
    const $ = ct();
    $ && ($.style.display = "none"), Ut();
  }
  function pt($) {
    if (!G || !V) return;
    const J = G.attr("viewBox");
    if (!J) return;
    const [I, O, zt, H] = J.split(/[\s,]+/).map(Number), Vt = tt.scale || 1, [Et, ie] = tt.translate || [0, 0], xe = $.x * Vt + Et, oe = $.y * Vt + ie, Nt = 60;
    if (xe > I + Nt && xe < I + zt - Nt && oe > O + Nt && oe < O + H - Nt)
      return;
    const re = I + zt / 2 - $.x * Vt, Oe = O + H / 2 - $.y * Vt;
    V.translate([re, Oe]), tt = { translate: [re, Oe], scale: Vt };
    const yn = "translate(" + re + "," + Oe + ") scale(" + Vt + ")";
    for (const $n of [Lt, Q])
      $n && $n.transition().duration(300).attr("transform", yn);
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
  function Tt() {
    Ct && M.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
  }
  function Yt($) {
    const J = typeof window < "u" ? window.jQuery : null;
    if (!J) return;
    const I = J("#grid").jqGrid("getRowData", J($).attr("id")), O = st(I);
    if (!O || !(O in A)) return;
    const zt = C[A[O]];
    zt && (pt(zt), bt(zt, O));
  }
  function xt($) {
    const J = $.currentTarget;
    $t && clearTimeout($t), Ft = J, $t = setTimeout(() => {
      $t = null, Ft === J && Yt(J);
    }, 1e3);
  }
  function ee() {
    $t && (clearTimeout($t), $t = null), Ft = null, Tt();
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
  function _t($) {
    let J = $.halfW || 52, I = $.halfH || 14;
    return ($.type === "routing" || $.type === "alternate" || $.type === "split") && $.numsuboperations > 0 && ($.type === "alternate" || $.type === "split" ? I = 13 * (2 + $.numsuboperations) : I = 13 * 1.4), [J, I];
  }
  function It() {
    if (!G) return;
    const $ = Gt();
    if (!$) return;
    let J = 1 / 0, I = -1 / 0, O = 1 / 0, zt = -1 / 0;
    for (const Nt of C) {
      if (!j[Nt.id]) continue;
      const [re, Oe] = _t(Nt);
      Nt.x - re < J && (J = Nt.x - re), Nt.x + re > I && (I = Nt.x + re), Nt.y - Oe < O && (O = Nt.y - Oe), Nt.y + Oe > zt && (zt = Nt.y + Oe);
    }
    if (!isFinite(J) || !isFinite(O)) return;
    O -= 50;
    const H = 40;
    let Vt = J - H, Et = O - H, ie = I - J + 2 * H, xe = zt - O + 2 * H;
    const oe = $.width / $.height;
    if (ie / xe < oe) {
      const Nt = xe * oe;
      Vt -= (Nt - ie) / 2, ie = Nt;
    } else {
      const Nt = ie / oe;
      Et -= (Nt - xe) / 2, xe = Nt;
    }
    G.attr("width", $.width).attr("height", $.height).attr("viewBox", Vt + " " + Et + " " + ie + " " + xe), $.el.scrollTop = 0, $.el.scrollLeft = 0;
  }
  function vt() {
    if (!G) return;
    const $ = Gt();
    $ && (G.attr("width", $.width), It());
  }
  function jt() {
    if (at && (clearTimeout(at), at = null), !!yt) {
      try {
        yt.disconnect();
      } catch {
      }
      yt = null;
    }
  }
  function ue() {
    jt();
    const $ = Wt();
    !$ || typeof ResizeObserver > "u" || (yt = new ResizeObserver(() => {
      at && clearTimeout(at), at = setTimeout(() => {
        at = null, vt();
      }, 120);
    }), yt.observe($));
  }
  function ve($, J) {
    const I = {}, O = [$];
    for (I[$] = !0; O.length; ) {
      const zt = O.pop();
      for (const H of L) {
        const Vt = H.source.id, Et = H.target.id;
        let ie = -1;
        J ? Et === zt && (ie = Vt) : Vt === zt && (ie = Et), ie >= 0 && !I[ie] && (I[ie] = !0, O.push(ie));
      }
    }
    return I;
  }
  function ge($) {
    const J = {};
    for (const I of C) I.level === $ && (J[I.id] = !0);
    return J;
  }
  function Be($, J) {
    let I = !0;
    for (; I; ) {
      I = !1;
      for (const O of C) {
        if (!$[O.id] || O.parent < 0) continue;
        const zt = C[O.parent];
        if (!(!zt || zt.type !== "routing")) {
          $[zt.id] || ($[zt.id] = !0, I = !0);
          for (const H of C)
            if (H.parent === zt.id) {
              $[H.id] || ($[H.id] = !0, I = !0);
              const Vt = ve(H.id, J);
              for (const Et in Vt)
                $[Et] || ($[Et] = !0, I = !0);
            }
        }
      }
    }
    return $;
  }
  function Rr($, J) {
    let I = !0;
    for (; I; ) {
      I = !1;
      for (const O of C) {
        if (!$[O.id] || O.parent < 0) continue;
        const zt = C[O.parent];
        if (!zt || zt.type !== "routing") continue;
        const H = ve(O.id, !0);
        for (const Vt in H) {
          const Et = C[parseInt(Vt)];
          Et && Et.type === "buffer" && !J[Vt] && !$[Vt] && ($[Vt] = !0, I = !0);
        }
      }
    }
    return $;
  }
  function Di($, J) {
    let I = !0;
    for (; I; ) {
      I = !1;
      for (const O of C) {
        if (!$[O.id] || !St(O)) continue;
        const zt = ve(O.id, !0);
        for (const H in zt)
          !J[H] && !$[H] && ($[H] = !0, I = !0);
      }
    }
    return $;
  }
  function Vn($, J) {
    for (const I of C) {
      if (I.type !== "resource" || J && J[I.id]) continue;
      let O = !0, zt = !1;
      for (const H of L)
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
      for (const O of C) {
        if ($[O.id] || J && J[O.id] || !St(O)) continue;
        let zt = !1, H = !0;
        for (const Vt of L) {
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
    for (const I of C) {
      if (I.type !== "buffer" || J[I.id]) continue;
      let O = !1, zt = !0;
      for (const H of L)
        if (H.type === "flow" && H.target.id === I.id && St(H.source) && (O = !0, !$[H.source.id])) {
          zt = !1;
          break;
        }
      O && zt && ($[I.id] = !0);
    }
    return $;
  }
  function He() {
    for (const O of C) j[O.id] = !0;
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
        const Vt = ve(parseInt(H), !0);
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
        const Et = ve(parseInt(Vt), !0);
        for (const ie in Et) H[ie] = !0;
      }
      for (const Vt in zt) {
        const Et = ve(parseInt(Vt), !1);
        for (const ie in Et) zt[ie] || (O[ie] = !0);
      }
      O = Be(O, !1), O = Di(O, H), O = Rr(O, H), O = Or(O, $), O = dr(O, $), O = Vn(O, $);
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
  function Bi($) {
    if ($.parent >= 0 && $.suboperindex >= 0) {
      const J = C[$.parent], I = J && J.halfW ? 2 * J.halfW : 105, O = J && J.numsuboperations > 0 ? J.numsuboperations : 1, zt = 8, H = 4, Vt = (I - 2 * zt) / O;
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
            I.x = C[I.parent].x, I.y = C[I.parent].y + (I.suboperindex + C[I.parent].numsuboperations + 1) * 30 - 5;
          else {
            const O = C[I.parent], zt = O && O.halfW ? 2 * O.halfW : 105, H = zt / 2, Vt = 8;
            I.y = C[I.parent].y, I.x = C[I.parent].x - H + Vt + (I.suboperindex - 0.5) * (zt - 2 * Vt) / C[I.parent].numsuboperations;
          }
        else
          I.x = gt * (0.5 + W - I.level), I.type !== "buffer" && (I.y += (1e3 - I.y) * J);
      else I.parent < 0 && (I.type !== "resource" && (I.x = gt * (0.5 + W - I.level)), I.y += (1e3 - I.y) * J);
      return Bi(I);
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
    for (const I of C) {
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
    C = [], L = [], A = {}, q = {}, B = {}, P = {}, R = 0, W = 0;
    for (const ft in z) delete z[ft];
    for (const ft in U) delete U[ft];
    const O = $ && $.rows || [];
    let zt = -1;
    const H = {};
    for (const ft of O) {
      const le = ft.operation || ft.item || ft.id;
      if (!le || le in A && ft.type !== "purchase") continue;
      const Me = parseInt(ft.realdepth) || 0;
      P[Me] = !0, Me < R && (R = Me), Me > W && (W = Me);
      let on = -1;
      ft.parentoper != null && ft.parentoper in A && (on = A[ft.parentoper]);
      let ke = "operation";
      (ft.alternate === "true" || ft.alternate === !0) && (ke = "operation_alternate"), ["alternate", "routing", "split"].includes(ft.type) ? ke = ft.type : ft.type === "purchase" ? ke = "itemsupplier" : ft.type === "distribution" && (ke = ft.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
      const Nn = ft.numsuboperations != null ? Math.abs(parseInt(ft.numsuboperations)) : 0;
      let be = -1;
      if (ke === "itemsupplier" && Array.isArray(ft.buffers)) {
        const de = ft.buffers.map((he) => he[0]).sort().join("|");
        de && de in H && (be = H[de]);
      }
      if (be < 0)
        zt += 1, be = C.push({
          id: zt,
          level: Me,
          name: le,
          operationNames: [le],
          item: ft.item || le,
          tooltip: ft.type === "purchase" ? [le.replace(" from ", ` from:
`) + " (" + (ft.priority || 1) + ")"] : [le],
          weight: 1,
          type: ke,
          parent: on,
          suboperindex: ft.suboperation != null ? parseInt(ft.suboperation) : 0,
          numsuboperations: Nn,
          halfW: 52,
          halfH: 13,
          y: 1e3 + zt,
          charge: on > -1 ? 0 : -200
        }) - 1;
      else if (ke === "itemsupplier") {
        const de = le.split(" from "), he = (de.length > 1 ? de[1] : le) + " (" + (ft.priority || 1) + ")", Ue = C[be];
        Ue.tooltip.indexOf(he) < 0 && Ue.tooltip.push(he), Ue.operationNames.indexOf(le) < 0 && Ue.operationNames.push(le);
      }
      if (A[le] = C[be].id, Array.isArray(ft.blockedby))
        for (const de of ft.blockedby)
          de && de[0] in A && L.push({ source: C[A[de[0]]], target: C[be], type: "depends" });
      if (Array.isArray(ft.blocking))
        for (const de of ft.blocking)
          de && de[0] in A && L.push({ source: C[be], target: C[A[de[0]]], type: "depends" });
      if (Array.isArray(ft.resources))
        for (const de of ft.resources) {
          const he = de && de[0];
          he && (he in q || (zt += 1, q[he] = C.push({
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
          }) - 1), L.push({ source: C[be], target: C[q[he]], type: "load" }));
        }
      if (Array.isArray(ft.buffers))
        for (const de of ft.buffers) {
          const he = de && de[0];
          if (!he) continue;
          const Ue = de[1] > 0, an = de[2] === "infinite", Se = Ue ? Me - 0.5 : Me + 0.5;
          if (Se < R && (R = Se), Se > W && (W = Se), he in B) {
            const Tn = C[B[he]];
            Tn.level < Se && (Tn.level = Se), an && (Tn.infinite = !0), Ue ? L.push({ source: C[be], target: C[B[he]], type: "flow" }) : L.push({ source: C[B[he]], target: C[be], type: "flow" });
          } else
            zt += 1, B[he] = C.push({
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
            }) - 1, Ue ? L.push({ source: C[be], target: C[B[he]], type: "flow" }) : L.push({ source: C[B[he]], target: C[be], type: "flow" });
        }
    }
    if (!C.length) return;
    let Vt = !0, Et = 50;
    for (; Vt && Et-- > 0; ) {
      Vt = !1;
      for (const ft of L) {
        if (ft.type !== "flow" && ft.type !== "depends") continue;
        const le = ft.source, Me = ft.target;
        if (ft.type === "depends" && le.parent >= 0 && le.parent === Me.parent) continue;
        let on = le.level;
        le.parent >= 0 && C[le.parent] && (on = Math.max(on, C[le.parent].level));
        let ke = Me.level;
        if (Me.parent >= 0 && C[Me.parent] && (ke = Math.max(ke, C[Me.parent].level)), on > ke) continue;
        const Nn = le.type === "buffer" || Me.type === "buffer" ? 0.5 : 1, be = ke + Nn;
        let de = le;
        le.parent >= 0 && C[le.parent] && (de = C[le.parent]), de.level < be && (de.level = be, be > W && (W = be), Vt = !0);
      }
    }
    const ie = {};
    for (const ft of C) ie[ft.level] = !0;
    const xe = Object.keys(ie).map(parseFloat).sort((ft, le) => ft - le), oe = {};
    for (let ft = 0; ft < xe.length; ft++) oe[xe[ft]] = ft * 0.5;
    for (const ft of C) ft.level = oe[ft.level];
    const Nt = {};
    for (const ft in P) {
      const le = parseFloat(ft);
      oe[le] !== void 0 && (Nt[oe[le]] = !0);
    }
    P = Nt, R = xe.length > 0 ? 0 : R, W = xe.length > 0 ? (xe.length - 1) * 0.5 : W, I.innerHTML = "", At();
    const re = Gt(), Oe = re ? re.width : I.clientWidth || 800, yn = 2e3;
    gt = Oe / (W - R + 1), gt < 500 && (gt = 500);
    for (const ft of C) ft.x = gt * (0.5 + W - ft.level);
    Bt = J.layout.force().charge((ft) => ft.charge || -200).linkDistance(70).size([Oe, yn]).nodes(C).links(L).start(), G = J.select(I).append("svg").attr("width", Oe).attr("height", yn).attr("preserveAspectRatio", "xMinYMin meet"), Lt = G.append("g");
    const $n = G.append("defs"), Qe = (ft, le) => {
      $n.append("marker").attr("id", ft).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", le);
    };
    Qe("path-arrow", "#475569"), Qe("path-arrow-load", "#94a3b8"), qt = Lt.selectAll("path.graphlink").data(L).enter().append("path").attr("class", (ft) => "graphlink " + ft.type).attr("fill", "none").attr(
      "stroke",
      (ft) => ft.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
    ).attr("stroke-width", (ft) => ft.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (ft) => ft.type === "load" ? "5,4" : null).attr(
      "marker-end",
      (ft) => ft.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
    ), Ct = Lt.selectAll("g.path-node").data(C).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(ft) {
      J.event && J.event.defaultPrevented || (window.location.href = `${h}/detail/input/${ut(ft)}/${window.admin_escape(ft.name)}/`);
    }).on("mouseover", function(ft) {
      Ht(ft);
    }).on("mousemove", function() {
      rt();
    }).on("mouseout", function() {
      const ft = M.event;
      ft && ft.relatedTarget && this.contains(ft.relatedTarget) || mt();
    }).call(Bt.drag), Ct.filter((ft) => ft.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (ft) => Jt(ft.type)), Ct.filter((ft) => ft.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (ft) => Jt(ft.type)), Ct.filter((ft) => ft.type !== "resource" && ft.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (ft) => Jt(ft.type)), Ct.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((ft) => ft.name && ft.name.length > 16 ? ft.name.slice(0, 15) + "…" : ft.name), Bt.on("tick", Fr), pn(), V = J.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
      tt = {
        translate: [J.event.translate[0], J.event.translate[1]],
        scale: J.event.scale
      };
      const ft = "translate(" + tt.translate + ") scale(" + tt.scale + ")";
      Lt.attr("transform", ft), Q && Q.attr("transform", ft);
    }), G.call(V).on("dblclick.zoom", null), He(), et(), ue(), It();
  }
  function pn($) {
    const J = [];
    for (const O in P) J.push(parseFloat(O));
    J.sort((O, zt) => O - zt);
    const I = [];
    for (let O = 0; O < J.length; O++)
      I.push({
        level: J[O],
        x: gt * (0.5 + W - J[O]),
        y: 900,
        show_upstream: O < J.length - 1,
        show_downstream: O > 0
      });
    Q = G.append("svg:g"), wt = Q.selectAll("g.level-control").data(I).enter().append("svg:g").attr("class", "level-control").attr("transform", (O) => "translate(" + O.x + " " + O.y + ")"), wt.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (O) => O.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (O) => Ne(O, "upstream")).append("svg:title").text(u("Collapse/expand upstream")), wt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-horizontal").attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (O) => O.show_upstream ? null : "none").on("click", (O) => Ne(O, "upstream")), wt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (O) => O.show_upstream ? null : "none").on("click", (O) => Ne(O, "upstream")), wt.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (O) => O.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (O) => Ne(O, "downstream")).append("svg:title").text(u("Collapse/expand downstream")), wt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-horizontal").attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (O) => O.show_downstream ? null : "none").on("click", (O) => Ne(O, "downstream")), wt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (O) => O.show_downstream ? null : "none").on("click", (O) => Ne(O, "downstream")), hr();
  }
  return {
    id: "path",
    globals: { reslistfmt: it },
    mount($, J) {
      if ($ && (dt = $), J)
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
    resize: vt,
    destroy($ = null) {
      if (Z(), jt(), $t && (clearTimeout($t), $t = null), Ft = null, mt(), Tt(), Bt && Bt.stop(), G)
        try {
          G.remove();
        } catch {
        }
      try {
        En($ || dt);
      } catch {
      }
      Ct = null, qt = null, wt = null, Q = null, G = null, Lt = null, tt = { translate: [0, 0], scale: 1 }, (!$ || $ === dt) && (dt = null);
    }
  };
}
const Nl = {
  pegging: (h) => Bf(h),
  path: (h) => If(h)
};
function jf(h) {
  return !!h && Object.prototype.hasOwnProperty.call(Nl, h);
}
function Hf(h, u) {
  const M = Nl[h];
  return M ? M(u) : null;
}
function Uf(h, u, M) {
  let C;
  if (M.entity === "material") C = "input/buffer";
  else if (M.entity === "capacity") C = "input/resource";
  else if (M.entity === "forecast") {
    const L = M.owner.substring(0, M.owner.lastIndexOf(" - "));
    return h + '<a href="' + window.url_prefix + "/detail/forecast/forecast/" + window.admin_escape(L) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
  } else M.entity === "demand" ? C = "input/demand" : C = "input/operation";
  return window.jQuery.jgrid.htmlEncode(h) + '<a href="' + window.url_prefix + "/detail/" + C + "/" + window.admin_escape(h) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
}
function Gf(h, u, M) {
  const C = window.gettext ? window.gettext("days") : "days";
  let L = 0, A = 0, q, B = [], P = [];
  if (h === void 0 || h === "" || h === null) return "";
  if (typeof h == "number")
    A = h, q = Math.sign(A);
  else
    switch (q = h.indexOf("-") > -1 ? -1 : 1, B = h.replace(/ +/g, " ").split(" "), B.length === 1 ? (P = h.split(":"), L = 0) : (P = B[1].split(":"), L = B[0] !== "" ? parseFloat(B[0]) : 0), P.length) {
      case 0:
        A = Math.abs(L) * 86400;
        break;
      case 1:
        A = Math.abs(L) * 86400 + (P[0] !== "" ? Math.abs(parseFloat(P[0])) : 0);
        break;
      case 2:
        A = Math.abs(L) * 86400 + (P[0] !== "" ? Math.abs(parseFloat(P[0])) : 0) * 60 + (P[1] !== "" ? parseFloat(P[1]) : 0);
        break;
      default:
        A = Math.abs(L) * 86400 + (P[0] !== "" ? Math.abs(parseFloat(P[0])) : 0) * 3600 + (P[1] !== "" ? parseFloat(P[1]) : 0) * 60 + (P[2] !== "" ? parseFloat(P[2]) : 0);
    }
  A = Math.abs(A), L = q < 0 ? Math.floor(A / 86400) : Math.ceil(A / 86400);
  let R = "";
  const W = q * L;
  return W <= 0 ? R = '<div class="invStatus" style="background-color: #008000">' : W > 7 ? R = '<div class="invStatus" style="background-color: #f00">' : R = '<div class="invStatus" style="background-color: rgb(255,' + Math.round((1 - W / 7) * 255) + ',0)">', R + (q * L).toString() + " " + C + "</div>";
}
function Wf(h, u, M) {
  const C = parseFloat(M.plannedquantity);
  return (isNaN(C) || parseFloat(M.quantity) - C > 0) && M.status !== "closed" && M.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(h) + "</div>" : window.grid.formatNumber(h);
}
function Yf(h, u, M) {
  const C = parseFloat(M.delay);
  return isNaN(C) || M.status === "closed" || M.status === "canceled" ? "" : C <= 0 ? 'style="background-color: #008000"' : C > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - C / 7) * 255) + ',0)"';
}
function Vf(h, u, M) {
  if (h === void 0 || h === "") return "";
  if (u.colModel.popup) return h;
  let C = "";
  const L = h.length;
  for (let A = 0; A < L; A++)
    C !== "" && (C += "&nbsp;&nbsp;"), C += '<span><span class="listdetailkey">' + window.jQuery.jgrid.htmlEncode(h[A][1]) + '</span><a href="' + window.url_prefix + "/detail/auth/group/" + h[A][0] + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="auth/group"></span></a></span>&nbsp;';
  return C;
}
function Qf(h, u, M) {
  return h ? '<a class="text-decoration-underline" href="/uploads/' + h + '" target="_blank">.' + h.split(".").pop().toLowerCase() + '&nbsp;<i class="fa fa-paperclip"></i></a>' : "";
}
function bl(h, u, M) {
  const C = M.app + "/" + M.model;
  return h + '<a href="' + window.url_prefix + "/detail/" + C + "/" + window.admin_escape(h) + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="' + C + '"></span></a>';
}
function fn(h) {
  return window.gettext ? window.gettext(h) : h;
}
function Xf(h, u, M) {
  const C = "<button class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%' onclick='cancelTask(" + M.id + ")'>" + fn("Cancel") + "</button>";
  return h === "Failed" ? "<span class='bg-danger' style='display:block; margin:-5px; line-height:32px'>" + fn("failed") + "</span>" : h === "Waiting" ? fn("waiting") + "&nbsp;&nbsp;" + C : h === "Done" ? fn("done") : h === "Canceled" ? fn("canceled") : M.cancelable === "True" || M.cancelable === !0 ? h + "&nbsp;&nbsp;" + C : h;
}
function Zf(h) {
  window.jQuery.ajax({
    url: h,
    type: "POST",
    error: window.ajaxerror || function() {
    }
  });
}
function Jf(h, u, M) {
  if (typeof h > "u" || h === null) return "";
  const C = M.id, L = "class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%'";
  return M.name === "backup" ? "<a " + L + ' href="' + window.url_prefix + "/execute/logdownload/" + C + '/">' + fn("download") + "</a>&nbsp;<a " + L + ` onclick="deletebutton('` + window.url_prefix + "/execute/logdelete/" + C + `/')">` + fn("Delete") + "</a>" : "<a " + L + ' href="' + window.url_prefix + "/execute/logfrepple/" + C + '/">' + fn("view") + "</a>";
}
function Kf(h) {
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
function td(h, u, M) {
  return '<a href="' + window.url_prefix + "/reportmanager/" + M.id + '/">' + h + '<span class="ps-2 fa fa-caret-right"></span></a><br>';
}
const Tl = {
  problem: () => ({ globals: { probfmt: Uf } }),
  demand: () => ({ globals: { delayfmt: Gf, plannedquantitycellattr: Wf } }),
  deliveryorder: () => ({ globals: { enddatecellattr: Yf } }),
  userlist: () => ({ globals: { grouplistformatter: Vf } }),
  commentlist: () => ({ globals: { attachment: Qf, objectfmt: bl } }),
  follower: () => ({ globals: { objectfmt: bl } }),
  execute: () => ({ globals: { status: Xf, logbutton: Jf, cancelTask: Kf, deletebutton: Zf } }),
  reportlist: () => ({ globals: { reportlink: td, dont_show_related_objects_for_deletion: !0 } })
};
function ed(h) {
  return !!h && Object.prototype.hasOwnProperty.call(Tl, h);
}
function nd(h, u) {
  const M = Tl[h];
  return M ? M(u) : null;
}
const rd = { class: "row mt-3" }, id = { class: "col" }, od = { style: { position: "relative" } }, ad = {
  key: 0,
  id: "filterform"
}, sd = { class: "input-group d-inline-flex w-auto" }, ld = ["placeholder"], ud = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, cd = ["innerHTML"], fd = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, dd = { class: "col-auto d-flex ms-auto" }, pd = { key: 0 }, hd = ["href"], gd = { class: "row" }, md = {
  id: "save_undo",
  class: "col-auto"
}, _d = { class: "d-inline-block" }, vd = ["innerHTML"], yd = { class: "d-inline-block" }, wd = ["innerHTML"], bd = ["value"], xd = ["name"], Md = { class: "dropdown d-inline" }, kd = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, Sd = {
  class: "dropdown-menu",
  id: "actionsul"
}, Cd = ["name", "onClick"], Ad = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, Ed = { class: "d-inline-block" }, $d = { class: "d-inline-block" }, Nd = { class: "d-inline-block" }, Td = { style: { "text-align": "center" } }, zd = {
  __name: "FreppleGrid",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    // Optional callback invoked after a successful grid save (frepple.js
    // upload.save accepts an ok_callback).
    saveCallback: { type: Function, default: null }
  },
  emits: ["row-selected", "grid-ready"],
  setup(h, { emit: u }) {
    const M = h, C = u, L = zr(), A = dn(null), q = _e(() => M.meta.report || {}), B = _e(() => M.meta.preferences || {}), P = _e(() => q.value.variableheight !== !1), R = _e(
      () => !!q.value.height && (!P.value || !B.value.details || B.value.details === "bottom")
    ), W = _e(() => M.meta.permissions || {}), gt = _e(() => M.meta.actions || []), G = _e(() => ae(M.meta.title || "")), Lt = _e(() => M.meta.help_url), Ct = _e(() => {
      const et = M.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(et).sort().map(
        (Gt) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${Gt}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${ae(Kt("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let qt = null, wt = null;
    const Bt = dn(!1);
    let V = 0, Q = 0, tt = null;
    const yt = dn(null), at = _e(() => !!(yt.value && yt.value.zoom));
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
      window.reportkey = M.meta.reportkey, Wo({
        timebuckets: M.meta.timebuckets || [],
        formatNumber: (et = window.grid) == null ? void 0 : et.formatNumber
      }), Li(M.meta), window.initialfilter = M.meta.filters || void 0, window.default_sort = M.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const Z of gt.value)
        try {
          window.actions[Z.name] = new Function(Z.function);
        } catch (Gt) {
          console.error("Invalid action function for", Z.name, Gt);
        }
      if (M.meta.report_startdate && M.meta.report_enddate) {
        const Z = (Gt) => new Date(String(Gt).replace(" ", "T"));
        window.horizonstart = Z(M.meta.report_startdate), window.horizonend = Z(M.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (q.value.isTreeView && jf(M.meta.report_type) && (yt.value = Hf(M.meta.report_type, {
        prefix: L.prefix,
        t: Kt,
        d3: Ae,
        graph: vn
      }), yt.value && yt.value.globals && Object.assign(window, yt.value.globals)), ed(M.meta.spa_renderer)) {
        const Z = nd(M.meta.spa_renderer, {
          prefix: L.prefix,
          t: Kt
        });
        Z && Z.globals && Object.assign(window, Z.globals);
      }
    }
    function z() {
      const et = window.jQuery, Z = q.value.editable && W.value.haschangeperm, Gt = q.value.editable && q.value.multiselect && !M.meta.is_popup && W.value.hasaddperm, _t = {
        url: $t(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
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
        onPaging: (vt) => window.grid.saveColumnConfiguration(vt),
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
            for (const jt of window.gridTooltipList)
              jt && typeof jt.dispose == "function" && jt.dispose();
          window.gridTooltipList = [];
          for (const jt of document.querySelectorAll("#grid td"))
            !jt.hasAttribute("data-bs-toggle") && jt.scrollWidth > jt.clientWidth && (jt.setAttribute("data-bs-toggle", "tooltip"), jt.setAttribute("data-bs-title", jt.textContent), jt.setAttribute("data-bs-placement", "left"));
          const vt = document.querySelectorAll('#grid [data-bs-toggle="tooltip"]');
          window.gridTooltipList = [...vt].map(
            (jt) => new window.bootstrap.Tooltip(jt, {
              container: "body",
              trigger: "hover",
              delay: jt.hasAttribute("data-bs-delay") ? JSON.parse(jt.getAttribute("data-bs-delay")) : { show: 500, hide: 1e3 }
            })
          );
        },
        loadError: function(vt) {
          if (vt.status === 401) {
            window.location.reload();
            return;
          }
          vt.status === 200 ? (et("#curerror").html(Kt("Warning: no data found")), et("#grid").clearGridData()) : et("#curerror").html(Kt("Error") + ":&nbsp;" + vt.status + "&nbsp;" + vt.statusText);
        },
        loadComplete: function(vt) {
          try {
            vt && vt.meta && L.setReportMeta(M.origin, vt.meta);
          } catch {
          }
          try {
            vt && vt.preferences && (L.preferences = { ...L.preferences || {}, [M.meta.reportkey]: vt.preferences }, Li({ preferences: vt.preferences, favorites: vt.preferences.favorites || {} }));
          } catch {
          }
          M.meta.message_when_empty && (et("#grid_empty_message").remove(), vt.records === 0 && et(this).getGridParam("postData").filters === void 0 && et(this).parent().append(
            `<div id="grid_empty_message" style="text-align:center; margin-top:5em">${M.meta.message_when_empty}</div>`
          )), et("#curerror").html(""), yt.value && El(yt.value, vt), window.upload.restoreSelection();
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (vt) => {
              const jt = vt.item[vt.cmName];
              return jt == null || jt === "";
            }
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (vt) => {
              const jt = vt.item[vt.cmName];
              return jt == null || jt === "";
            }
          },
          isnull: {
            operand: "is null",
            text: "is null",
            filter: (vt) => {
              const jt = vt.item[vt.cmName];
              return jt == null || jt === "";
            }
          }
        },
        height: q.value.height && (!P.value || !B.value.details || B.value.details === "bottom") ? B.value.height ? Math.max(150, B.value.height) : q.value.height : Math.max(150, et(window).height() - et("#grid").offset().top - (q.value.heightmargin || 85))
      };
      M.meta.is_popup ? _t.onSelectRow = window.grid.setSelectedRow : Z ? (_t.cellEdit = !0, _t.cellsubmit = "clientArray", _t.editurl = M.origin, _t.afterEditCell = window.grid.afterEditCell, _t.beforeSaveCell = window.upload.select) : (_t.onSelectRow = null, _t.singleSelectClickMode = "toggle", _t.multiselect = !1), Gt && (_t.multiselect = !0, _t.multiboxonly = !1, _t.noCellSelection = !0, _t.onSelectRow = function() {
        const vt = et(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(vt.length), C("row-selected", vt);
      }, _t.onSelectAll = function(vt, jt) {
        C("row-selected", jt ? vt || [] : []);
      }, _t.formatCell = function(vt, jt, ue, ve, ge) {
        return window.editrow = ve, window.editcol = ge, ue;
      }, _t.beforeSelectRow = U), M.meta.filters && (_t.postData = { filters: JSON.stringify(M.meta.filters) }), q.value.isTreeView && Object.assign(_t, {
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
      }), et("#grid").jqGrid(_t), q.value.frozenColumns > 0 && et("#grid").jqGrid("setFrozenColumns"), q.value.multiselect && !M.meta.is_popup && et("#cb_grid.cbox").click(window.grid.markAllRows), Z && et("th").bindFirst("click", window.upload.validateSort);
      const It = et("#curfilter");
      window.grid.getFilterGroup(et("#grid"), window.initialfilter, !0, It);
    }
    function U(et, Z) {
      const Gt = window.jQuery(this), _t = this.rows, It = Gt.jqGrid("getGridParam", "selrow");
      if (!Z.shiftKey && !Z.ctrlKey && !Z.target.matches('[type="checkbox"]') && Gt.jqGrid("resetSelection"), !Z.shiftKey || !It) return !0;
      const vt = _t.namedItem(It), jt = _t.namedItem(et), ue = Gt.jqGrid("getGridParam", "selarrrow"), ve = vt.rowIndex, ge = jt.rowIndex;
      for (let Be = Math.min(ve, ge); Be <= Math.max(ve, ge); Be++)
        Be !== jt.rowIndex ? window.jQuery.inArray(_t[Be].id, ue) < 0 && Gt.jqGrid("setSelection", _t[Be].id, !1) : window.jQuery.inArray(_t[Be].id, ue) >= 0 && Gt.jqGrid("setSelection", _t[Be].id, !1);
      return !0;
    }
    function j() {
      window.upload.save(M.saveCallback || void 0);
    }
    function dt() {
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
      L.showTimeBuckets();
    }
    function ut() {
      window.grid.showExport(!0, M.meta.scenario_permissions);
    }
    function ct() {
      window.grid.showCustomize(!1);
    }
    function st() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(0.5);
    }
    function Pt() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function Ut() {
      window.import_show("", void 0, !0);
    }
    function te() {
      window.grid.resetFilter();
    }
    function Ht() {
      window.grid.showFilter();
    }
    function rt(et) {
      window.grid.showFieldList(et.target);
    }
    function mt(et) {
      window.grid.keyDownSearch(et);
    }
    function pt() {
      const et = M.meta.model;
      et && (window.location.href = `${L.prefix}/data/${et.app_label}/${et.model_name}/add/`);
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
    function Tt(et) {
      if (R.value) {
        Bt.value = !0, V = et.clientY, tt = document.getElementById("content-main"), Q = tt ? tt.getBoundingClientRect().height : 0;
        try {
          et.target.setPointerCapture(et.pointerId);
        } catch {
        }
      }
    }
    function Yt(et) {
      var _t;
      if (!Bt.value || !tt) return;
      const Z = Math.max(150, Q + (et.clientY - V));
      tt.style.height = Z + "px";
      const Gt = (_t = window.jQuery) == null ? void 0 : _t.call(window, "#grid");
      Gt && typeof Gt.setGridHeight == "function" && Gt.setGridHeight(Z - 52);
    }
    function xt() {
      var et, Z;
      if (Bt.value) {
        Bt.value = !1, tt = null;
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
    return Vo(async () => {
      if (await Nr(), k(), z(), yt.value && yt.value.init && yt.value.init(), yt.value && A.value)
        try {
          Zo(yt.value, A.value);
        } catch {
        }
      bt(), ee(), window.addEventListener("pointermove", Yt), window.addEventListener("pointerup", xt), C("grid-ready");
    }), qi(() => {
      const et = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const Z of window.gridTooltipList)
          Z && typeof Z.dispose == "function" && Z.dispose();
        window.gridTooltipList = [];
      }
      try {
        Jo(yt.value, A.value);
      } catch {
      }
      yt.value = null, qt && (qt.disconnect(), qt = null), window.removeEventListener("pointermove", Yt), window.removeEventListener("pointerup", xt), wt && (et(window).unbind("resize", wt), wt = null);
      try {
        et("#grid").data("jqGrid") && et("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (et, Z) => {
      const Gt = kl("tooltip");
      return Qt(), Zt("div", {
        ref_key: "rootEl",
        ref: A
      }, [
        Dt("div", rd, [
          Dt("div", id, [
            Dt("h1", od, [
              rn(je(G.value), 1),
              Dt("small", null, [
                Z[3] || (Z[3] = rn("  ", -1)),
                q.value.filterable ? (Qt(), Zt("span", ad, [
                  Z[1] || (Z[1] = Dt("span", { id: "curfilter" }, null, -1)),
                  Z[2] || (Z[2] = rn("   ", -1)),
                  Dt("div", sd, [
                    Dt("input", {
                      id: "addsearch",
                      class: "form-control ps-2 pe-2",
                      placeholder: kt(Kt)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: rt,
                      onKeydown: mt
                    }, null, 40, ld),
                    pe((Qt(), Zt("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: Ht
                    }, [...Z[0] || (Z[0] = [
                      Dt("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [Gt, kt(Kt)("Filter editor")]
                    ]),
                    pe((Qt(), Zt("span", ud, [
                      Dt("span", { innerHTML: Ct.value }, null, 8, cd)
                    ])), [
                      [Gt, kt(ae)(kt(Kt)("Bookmark your favorite report configurations"))]
                    ])
                  ]),
                  pe((Qt(), Zt("div", fd, [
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
          Dt("div", dd, [
            Lt.value ? (Qt(), Zt("h1", pd, [
              pe((Qt(), Zt("a", {
                class: "ms-1",
                href: "/static/doc/" + Lt.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...Z[6] || (Z[6] = [
                Dt("span", { class: "fa fa-question" }, null, -1)
              ])], 8, hd)), [
                [Gt, kt(ae)(kt(Kt)("help"))]
              ])
            ])) : we("", !0)
          ])
        ]),
        Dt("div", gd, [
          Dt("div", md, [
            !q.value.is_popup && q.value.editable && W.value.haschangeperm ? (Qt(), Zt(Wn, { key: 0 }, [
              pe((Qt(), Zt("span", _d, [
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
              pe((Qt(), Zt("span", yd, [
                Dt("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: dt,
                  innerHTML: kt(ae)(kt(Kt)("Undo"))
                }, null, 8, wd)
              ])), [
                [Gt, kt(ae)(kt(Kt)("undo changes"))]
              ]),
              gt.value.length ? (Qt(), Zt(Wn, { key: 0 }, [
                gt.value.length === 1 ? (Qt(), Zt(Wn, { key: 0 }, [
                  Dt("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: gt.value[0].name
                  }, null, 8, bd),
                  Dt("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "actions1",
                    name: gt.value[0].name
                  }, je(kt(ae)(gt.value[0].label)), 9, xd)
                ], 64)) : (Qt(), Zt(Wn, { key: 1 }, [
                  Z[7] || (Z[7] = Dt("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  Dt("div", Md, [
                    Dt("button", kd, [
                      Dt("span", null, je(kt(ae)(kt(Kt)("select action"))), 1)
                    ]),
                    Dt("ul", Sd, [
                      (Qt(!0), Zt(Wn, null, Mf(gt.value, (_t) => (Qt(), Zt("li", {
                        key: _t.name
                      }, [
                        Dt("a", {
                          class: "dropdown-item",
                          name: _t.name,
                          onClick: Qo((It) => At(_t.name), ["prevent"])
                        }, je(kt(ae)(_t.label)), 9, Cd)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : we("", !0)
            ], 64)) : we("", !0)
          ]),
          Dt("div", Ad, [
            W.value.hasaddperm ? pe((Qt(), Zt("button", {
              key: 0,
              class: "btn btn-sm btn-primary",
              onClick: pt,
              "data-bs-placement": "top"
            }, [...Z[8] || (Z[8] = [
              Dt("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [Gt, kt(Kt)("Create new object")]
            ]) : we("", !0),
            pe((Qt(), Zt("span", Ed, [
              W.value.hasaddperm && !q.value.is_popup && q.value.canDuplicate ? (Qt(), Zt("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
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
            pe((Qt(), Zt("span", $d, [
              W.value.haschangeperm && !q.value.is_popup ? (Qt(), Zt("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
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
            pe((Qt(), Zt("span", Nd, [
              W.value.hasdeleteperm && !q.value.is_popup ? (Qt(), Zt("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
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
            q.value.hasTimeBuckets ? pe((Qt(), Zt("button", {
              key: 1,
              class: "btn btn-sm btn-primary",
              onClick: it,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...Z[12] || (Z[12] = [
              Dt("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [Gt, kt(ae)(kt(Kt)("set time horizon"))]
            ]) : we("", !0),
            W.value.hasaddperm ? pe((Qt(), Zt("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: Ut
            }, [...Z[13] || (Z[13] = [
              Dt("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [Gt, kt(ae)(kt(Kt)("Import CSV or Excel file"))]
            ]) : we("", !0),
            pe((Qt(), Zt("button", {
              class: "btn btn-sm btn-primary",
              onClick: ut,
              "data-bs-placement": "top"
            }, [...Z[14] || (Z[14] = [
              Dt("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [Gt, kt(ae)(kt(Kt)("export as CSV or Excel file"))]
            ]),
            pe((Qt(), Zt("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: ct,
              "data-bs-placement": "top"
            }, [...Z[15] || (Z[15] = [
              Dt("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [Gt, kt(ae)(kt(Kt)("customize"))]
            ]),
            at.value ? (Qt(), Zt(Wn, { key: 3 }, [
              pe((Qt(), Zt("button", {
                id: "zoomin",
                class: "btn btn-sm btn-primary",
                onClick: st,
                "data-bs-placement": "top"
              }, [...Z[16] || (Z[16] = [
                Dt("span", { class: "fa fa-search-plus" }, null, -1)
              ])])), [
                [Gt, kt(ae)(kt(Kt)("zoom in"))]
              ]),
              pe((Qt(), Zt("button", {
                id: "zoomout",
                class: "btn btn-sm btn-primary",
                onClick: Pt,
                "data-bs-placement": "top"
              }, [...Z[17] || (Z[17] = [
                Dt("span", { class: "fa fa-search-minus" }, null, -1)
              ])])), [
                [Gt, kt(ae)(kt(Kt)("zoom out"))]
              ])
            ], 64)) : we("", !0)
          ])
        ]),
        Sl(et.$slots, "before-table"),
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
        Dt("div", Td, [
          Dt("span", {
            id: "resize-handle",
            class: "fa fa-bars handle",
            style: Cl({ display: R.value ? "inline-block" : "none", touchAction: "none", cursor: "ns-resize" }),
            onPointerdown: Tt
          }, null, 36)
        ])
      ], 512);
    };
  }
}, Re = {
  inventory: "var(--frepple-color-inventory, #8BBA00)",
  safetystock: "var(--frepple-color-safetystock, #FF0000)",
  consumed: "var(--frepple-color-consumed, #F6BD0F)",
  consumedConfirmed: "var(--frepple-color-consumed-confirmed, #7B5E08)",
  produced: "var(--frepple-color-produced, #2B95EC)",
  producedConfirmed: "var(--frepple-color-produced-confirmed, #113C5E)",
  backlog: "var(--frepple-color-backlog, #000000)"
};
function Rd({ prefix: h = "", t: u = (L) => L, d3: M = null, graph: C = null } = {}) {
  const L = {}, A = {};
  let q = [], B = null, P = [], R = [];
  function W(k, z, U) {
    P = k || [], R = z || [], q = U || [];
    for (const j in L) delete L[j];
    for (const j in A) delete A[j];
    for (let j = 0; j < P.length; j++)
      L[j] = P[j].key, A[P[j].key] = j;
  }
  const gt = (k) => window.grid.formatNumber(k), G = (k) => window.admin_escape(k);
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
      const j = k === "open_orders" ? "due__" : "demand__due__", dt = U.colModel.startdate;
      return `${h}/data/input/demand/?noautofilter&item=${G(z.item)}&location=${G(z.location)}&${j}gte=${dt}&${j}${U.colModel.enddate ? "lt" : "lte"}=${U.colModel.enddate}${Ct(z)}`;
    }
    if (k === "net_forecast")
      return `${h}/forecast/?noautofilter&item=${G(z.item)}&location=${G(z.location)}`;
    if (k === "order_backlog" || k === "forecast_backlog" || k === "total_backlog") {
      const j = k === "forecast_backlog" ? "orders=False&" : "";
      return `${h}/data/input/deliveryorder/?noautofilter&item=${G(z.item)}&location=${G(z.location)}&${j}duedate__lt=${U.colModel.enddate}&enddate__gte=${U.colModel.enddate}${Ct(z)}`;
    }
    return qt[k] ? Lt(z, U, qt[k]) : null;
  }
  function Bt(k, z, U) {
    const j = k[A.startoh], dt = k[A.safetystock];
    let At;
    j < 0 && !z.colModel.history ? At = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : j >= dt || dt === 0 || z.colModel.history ? At = "<div>" : At = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(j / dt * 165) + ",0,0.2) 40%, rgba(255," + Math.round(j / dt * 165) + ',0,0.2) 60%, white 100%)">';
    for (const Wt in R) {
      const St = L[R[Wt]];
      switch (St) {
        case "startohdoc":
          z.colModel.history || (At += k[R[Wt]]), At += "<br>";
          break;
        case "startoh":
          k[R[Wt]] !== null && (j < 0 || !(j >= dt || dt === 0) ? At += '<span style="color: red; font-weight: bold">' + gt(k[R[Wt]]) + "</span>" : At += gt(k[R[Wt]])), At += "<br>";
          break;
        case "safetystock":
          k[R[Wt]] !== null && (At += gt(k[R[Wt]])), At += "<br>";
          break;
        case "color":
          z.colModel.history ? At += "<br>" : k[A.color] !== 0 ? At += gt(
            U.is_ip_buffer === "True" ? k[A.color] : Math.abs(k[A.color])
          ) + (U.is_ip_buffer === "True" ? " %" : " days " + (k[A.color] < 0 ? "early" : "late")) + "<br>" : At += "0" + (U.is_ip_buffer === "True" ? " %" : "") + "<br>";
          break;
        default: {
          const Jt = P[R[Wt]];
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
            const ut = wt(St, U, z);
            At += gt(it) + (ut ? V(ut) : "") + "<br>";
          } else At += "0<br>";
        }
      }
    }
    return At += "</div>", At;
  }
  function V(k) {
    return `&nbsp;<a href="${k}"><span class='context cross fa fa-caret-right'></span></a>`;
  }
  function Q(k, z = null) {
    z && (B = z);
    const U = z || B, j = M;
    if (!j) return;
    const dt = C;
    window.jQuery("#curerror").html("");
    const At = ur(U), Wt = !!At, St = Wt ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, Jt = Wt ? At : null, it = Wt ? cr(At, "#graph", "#graph") : { width: Yn(U, "#grid_graph"), height: 80 }, ut = Math.max(it.width - St.left - St.right, 0), ct = it.height - St.top - St.bottom, st = /* @__PURE__ */ new Set();
    for (const pt of R) st.add(P[pt].key);
    const Pt = [];
    let Ut = 0;
    for (const pt in q)
      Pt.push(q[pt].name), Ut = Math.max(q[pt].name.length, Ut);
    const te = j.scale.ordinal().domain(Pt).rangeRoundBands([0, ut], 0), Ht = te.rangeBand();
    !Wt && dt && dt.header && dt.header(St.left, te);
    const rt = j.scale.linear().rangeRound([ct, 0]);
    (Wt ? [Jt] : fr({ hostEl: U, singleEl: At, single: Wt })).forEach((pt, bt) => {
      window.jQuery(pt).html("");
      const Tt = j.select(pt).append("svg").attr("class", "graphcell").attr("width", ut + St.left + St.right).attr("height", ct + St.top + St.bottom).append("g").attr("transform", "translate(" + St.left + "," + St.top + ")");
      let Yt = 0, xt = 0;
      const ee = [];
      for (const _t in q) {
        const It = k.rows[bt][q[_t].name];
        ee.push({
          buffer: k.rows[bt].buffer,
          bucket: _t,
          startinv: It[A.startoh],
          startohdoc: It[A.startohdoc],
          safetystock: It[A.safetystock],
          consumed: It[A.consumed],
          consumed_proposed: It[A.consumed_proposed],
          consumed_confirmed: It[A.consumed_confirmed],
          consumedMO: It[A.consumedMO],
          consumedDO: It[A.consumedDO],
          consumedMO_confirmed: It[A.consumedMO_confirmed],
          consumedMO_proposed: It[A.consumedMO_proposed],
          consumedDO_confirmed: It[A.consumedDO_confirmed],
          consumedDO_proposed: It[A.consumedDO_proposed],
          consumedSO: It[A.consumedSO],
          consumedFcst: It[A.consumedFcst],
          produced: It[A.produced],
          produced_confirmed: It[A.produced_confirmed],
          produced_proposed: It[A.produced_proposed],
          producedMO: It[A.producedMO],
          producedDO: It[A.producedDO],
          producedPO: It[A.producedPO],
          producedMO_proposed: It[A.producedMO_proposed],
          producedDO_proposed: It[A.producedDO_proposed],
          producedPO_proposed: It[A.producedPO_proposed],
          producedMO_confirmed: It[A.producedMO_confirmed],
          producedDO_confirmed: It[A.producedDO_confirmed],
          producedPO_confirmed: It[A.producedPO_confirmed],
          endinv: It[A.endoh],
          total_in_progress: It[A.total_in_progress],
          work_in_progress_mo: It[A.work_in_progress_mo],
          on_order_po: It[A.on_order_po],
          in_transit_do: It[A.in_transit_do],
          total_demand: It[A.total_demand],
          total_backlog: It[A.total_backlog],
          reasons: It[A.reasons]
        });
        for (const vt of R) {
          const jt = L[vt];
          if (jt === "startoh" || jt === "safetystock" || jt === "consumed" || jt === "produced" || jt === "endoh" || jt === "total_backlog") {
            const ue = It[vt];
            ue < xt && (xt = ue), ue > Yt && (Yt = ue);
          }
        }
      }
      rt.domain([xt, Yt]);
      const et = rt(0);
      let Z;
      Tt.selectAll("g").data(ee).enter().append("g").attr("transform", (_t) => "translate(" + te(q[_t.bucket].name) + ",0)").each(function(_t) {
        const It = j.select(this);
        if (_t.produced > 0 && st.has("produced")) {
          Z = rt(_t.produced);
          const vt = rt(_t.produced_confirmed);
          _t.produced_confirmed > 0 && It.append("rect").attr("width", Ht / 2).attr("height", et - vt).attr("x", Ht / 2).attr("y", vt).style("fill", Re.producedConfirmed), _t.produced_proposed > 0 && It.append("rect").attr("width", Ht / 2).attr("height", vt - Z).attr("x", Ht / 2).attr("y", Z).style("fill", Re.produced);
        }
        if (_t.consumed > 0 && st.has("consumed")) {
          Z = rt(_t.consumed);
          const vt = rt(_t.consumed_confirmed);
          _t.consumed_confirmed > 0 && It.append("rect").attr("width", Ht / 2).attr("height", et - vt).attr("y", vt).style("fill", Re.consumedConfirmed), _t.consumed_proposed > 0 && It.append("rect").attr("width", Ht / 2).attr("height", vt - Z).attr("y", Z).style("fill", Re.consumed);
        }
        It.append("rect").attr("height", ct).attr("width", Ht).attr(
          "fill-opacity",
          (vt) => vt.startinv >= 0 && (vt.startinv >= vt.safetystock || vt.safetystock === 0) ? 0 : 0.2
        ).attr("fill", (vt) => vt.startinv < 0 ? "url(#gradient_0)" : vt.startinv >= vt.safetystock || vt.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(vt) {
          j.event.defaultPrevented || vt.produced === 0 && vt.consumed === 0 || (window.location = `${h}/data/input/operationplanmaterial/buffer/${G(vt.buffer)}/?noautofilter&flowdate__gte=${q[vt.bucket].startdate}&flowdate__lt=${q[vt.bucket].enddate}`, j.event.stopPropagation());
        }).on("mouseenter", function(vt) {
          const jt = yt(vt, q[vt.bucket]);
          dt && dt.showTooltip && dt.showTooltip(jt);
        }).on("mouseleave", () => dt && dt.hideTooltip()).on("mousemove", () => dt && dt.moveTooltip());
      }), tt(Tt, ee, st, "total_backlog", "total_backlog", Re.backlog, te, rt, Ht), tt(Tt, ee, st, "safetystock", "safetystock", Re.safetystock, te, rt, Ht), st.has("startoh") ? tt(Tt, ee, st, "startoh", "startinv", Re.inventory, te, rt, Ht) : st.has("endoh") && tt(Tt, ee, st, "endoh", "endinv", Re.inventory, te, rt, Ht);
      const Gt = j.svg.axis().scale(rt).orient("left").tickFormat(j.format("s"));
      if (!Wt && dt && dt.miniAxis)
        Tt.append("g").attr("class", "miniaxis").call(dt.miniAxis.bind(Gt));
      else {
        Tt.append("g").attr("class", "y axis").call(Gt), xt < 0 && Yt > 0 && Tt.append("line").attr("x1", 0).attr("x2", ut).attr("y1", rt(0)).attr("y2", rt(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
        const _t = Math.ceil(q.length / ut * Ut * 10) || 1, It = [];
        for (const ge in q) ge % _t === 0 && It.push(q[ge].name);
        const vt = j.svg.axis().scale(te).tickValues(It).orient("bottom");
        Tt.append("g").attr("class", "x axis").attr("transform", "translate(0," + ct + ")").call(vt);
        const jt = [];
        R.includes(parseInt(A.startoh)) ? jt.push([u("start inventory"), Re.inventory]) : R.includes(parseInt(A.endoh)) && jt.push([u("end inventory"), Re.inventory]), R.includes(parseInt(A.safetystock)) && jt.push([u("safety stock"), Re.safetystock]), jt.push([u("consumed"), Re.consumed]), jt.push([u("consumed confirmed"), Re.consumedConfirmed]), jt.push([u("produced"), Re.produced]), jt.push([u("produced confirmed"), Re.producedConfirmed]), R.includes(parseInt(A.total_backlog)) && jt.push([u("total backlog"), Re.backlog]);
        const ue = Tt.append("g");
        let ve = 0;
        for (const ge of jt)
          ue.append("rect").attr("x", ut + 82).attr("width", 18).attr("height", 18).style("fill", ge[1]).attr("transform", "translate(0," + (ve * 20 + 10) + ")"), ue.append("text").attr("x", ut + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(ge[0]).attr("transform", "translate(0," + (ve * 20 + 10) + ")"), ++ve;
      }
    });
  }
  function tt(k, z, U, j, dt, At, Wt, St, Jt) {
    if (!U.has(j)) return;
    const it = M;
    if (!it) return;
    const ut = it.svg.line().x((ct) => Wt(q[ct.bucket].name) + Jt / 2).y((ct) => St(ct[dt]));
    k.append("svg:path").attr("class", "graphline").attr("stroke", At).attr("d", ut(z));
  }
  function yt(k, z) {
    const U = gt;
    if (z.history)
      return '<div style="text-align:center; font-style:italic">' + u("Archived") + " " + z.name + "</div><table><tr><td>" + u("start inventory") + '</td><td class="text-end">' + U(k.startinv) + "</td></tr><tr><td>" + u("safety stock") + '</td><td class="text-end">' + U(k.safetystock) + "</td></tr></table>";
    let j = '<div style="text-align:center; font-weight:bold">' + z.name + "</div><table><tr><td>" + u("start inventory days of cover") + '</td><td class="text-end">' + k.startohdoc + " " + u("days") + "</td></tr><tr><td>" + u("start inventory") + '</td><td class="text-end">' + U(k.startinv);
    const dt = [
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
    for (const [At, Wt, St] of dt)
      Wt && (j += `</td></tr><tr><td>${u(At)}</td><td class="text-end">${St} ${U(Wt)}`);
    if (j += "</td></tr><tr><td>" + u("end inventory") + '</td><td class="text-end">= ' + U(k.startinv + k.produced - k.consumed), k.safetystock && (j += "</td></tr><tr><td>" + u("safety stock") + '</td><td class="text-end">' + U(k.safetystock)), k.total_in_progress && (j += "</td></tr><tr><td>" + u("total in progress") + '</td><td class="text-end">' + U(k.total_in_progress)), k.work_in_progress_mo && (j += "</td></tr><tr><td>" + u("work in progress MO") + '</td><td class="text-end">' + U(k.work_in_progress_mo)), k.on_order_po && (j += "</td></tr><tr><td>" + u("on order PO") + '</td><td class="text-end">' + U(k.on_order_po)), k.in_transit_do && (j += "</td></tr><tr><td>" + u("in transit DO") + '</td><td class="text-end">' + U(k.in_transit_do)), k.total_demand && (j += "</td></tr><tr><td>" + u("total demand") + '</td><td class="text-end">' + U(k.total_demand)), k.total_backlog && (j += "</td></tr><tr><td>" + u("total backlog") + '</td><td class="text-end">' + U(k.total_backlog)), j += "</td></tr></table>", k.reasons) {
      j += '<div style="text-align:center; font-weight:bold">' + u("constraints") + '</div><table style="white-space:nowrap">';
      for (const At of k.reasons) j += "<tr><td>" + At[0] + "</td><td>" + At[1] + "</td></tr>";
      j += "</table>";
    }
    return j;
  }
  function at(k, z) {
    B = k || null, z && Q(z, k);
  }
  function $t(k) {
    k && Q(k, B);
  }
  function Ft(k) {
    try {
      En(k || B);
    } catch {
    }
    B = null;
  }
  return { init: W, crosses: Bt, mount: at, update: $t, destroy: Ft, id_by_field: A, field_by_id: L };
}
function Od({ prefix: h = "", t: u = (A) => A, dateStyleWithHours: M = !1, d3: C = null, graph: L = null } = {}) {
  let A = [], q = [], B = {}, P = null;
  function R(V, Q, tt) {
    q = Q || [], A = tt || [], B = {};
    for (const yt of q) B[yt] = 0;
  }
  const W = (V) => window.grid.formatNumber(V), gt = (V) => window.admin_escape(V), G = () => M;
  function Lt(V, Q, tt) {
    let yt = "";
    for (const at in q)
      switch (q[at]) {
        case 3:
          if (V[3] != 0) {
            const Ft = tt.type, z = typeof Ft < "u" && String(Ft).includes("bucket") ? "&operationplan__startdate__gte=" : G() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
            yt += W(V[3]) + `<a href="${h}/data/input/operationplanresource/resource/${gt(tt.resource)}/?noautofilter&operationplan__startdate__lt=` + Q.colModel.enddate + z + Q.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else yt += "0<br>";
          break;
        case 4:
          V[4] > 95 ? yt += '<span class="highutil">' + V[4] + "%</span><br>" : yt += V[4] + "%<br>";
          break;
        default:
          yt += W(V[q[at]]) + "<br>";
      }
    return yt;
  }
  function Ct(V, Q = null) {
    Q && (P = Q);
    const tt = Q || P, yt = C;
    if (!yt) return;
    const at = L, $t = window.jQuery;
    $t("#curerror").html("");
    const Ft = ur(tt), k = !!Ft, z = k ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, U = k ? cr(Ft, "#graph", "#graph") : { width: Yn(tt, "#grid_graph"), height: 80 }, j = Math.max(U.width - z.left - z.right, 0), dt = U.height - z.top - z.bottom, At = [];
    let Wt = 0;
    for (const ct in A)
      At.push(A[ct].name), Wt = Math.max(A[ct].name.length, Wt);
    const St = yt.scale.ordinal().domain(At).rangeRoundBands([0, j], 0), Jt = St.rangeBand();
    !k && at && at.header && at.header(z.left, St);
    const it = yt.scale.linear().rangeRound([dt, 0]);
    fr({ hostEl: tt, singleEl: Ft, single: k }).forEach((ct, st) => {
      $t(ct).html("");
      const Pt = yt.select(ct).append("svg").attr("class", "graphcell").attr("width", j + z.left + z.right).attr("height", dt + z.top + z.bottom).append("g").attr("transform", "translate(" + z.left + "," + z.top + ")");
      let Ut = 0;
      const te = [], Ht = [];
      for (const mt in A) {
        const pt = V.rows[st][A[mt].name];
        te.push({
          resource: V.rows[st].resource,
          type: V.rows[st].type,
          bucket: mt,
          available: pt[0],
          unavailable: pt[1],
          setup: pt[2],
          load: pt[3],
          perc: pt[4],
          load_confirmed: pt[5]
        }), 1 in B ? (pt[0] + pt[1] > Ut && (Ut = pt[0] + pt[1]), pt[1] + pt[2] + pt[3] > Ut && (Ut = pt[1] + pt[2] + pt[3])) : (pt[0] > Ut && (Ut = pt[0]), pt[2] + pt[3] > Ut && (Ut = pt[2] + pt[3]));
      }
      if (it.domain([0, Ut]), Pt.selectAll("g").data(te).enter().append("g").attr("transform", (mt) => "translate(" + St(A[mt.bucket].name) + ",0)").each(function(mt) {
        const pt = yt.select(this);
        let bt = 0, Tt = 0, Yt = mt.load, xt = mt.available - mt.setup - Yt, ee = 0;
        if (xt < 0 && (ee = -xt, xt = 0, Yt = mt.available - mt.setup), mt.unavailable > 0 && 1 in B && (bt = Tt + mt.unavailable, pt.append("rect").attr("width", Jt).attr("y", it(bt)).attr("height", it(Tt) - it(bt)).style("fill", "var(--frepple-color-capacity-unavailable, #F6BD0F)"), Tt = bt), mt.setup > 0 && 2 in B && (bt = Tt + mt.setup, pt.append("rect").attr("width", Jt).attr("y", it(bt)).attr("height", it(Tt) - it(bt)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), Tt = bt), mt.load_confirmed > 0 && 5 in B && (bt = Tt + mt.load_confirmed, pt.append("rect").attr("width", Jt).attr("y", it(bt)).attr("height", it(Tt) - it(bt)).style("fill", "var(--frepple-color-capacity-confirmed, #113C5E)"), Tt = bt), Yt > 0 && 3 in B && (bt = Tt + Yt, 5 in B && (bt -= mt.load_confirmed), pt.append("rect").attr("width", Jt).attr("y", it(bt)).attr("height", it(Tt) - it(bt)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), Tt = bt), ee > 0 && (bt = Tt + ee, pt.append("rect").attr("width", Jt).attr("y", it(bt)).attr("height", it(Tt) - it(bt)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in B) {
          const et = 1 in B ? mt.available + mt.unavailable : mt.available;
          Ht.push([St(A[mt.bucket].name), it(et)]), Ht.push([St(A[mt.bucket].name) + Jt, it(et)]);
        }
        pt.append("rect").attr("height", dt).attr("width", Jt).attr("fill-opacity", 0).on("click", function(et) {
          if (yt.event.defaultPrevented || et.load + et.setup == 0) return;
          yt.select("#tooltip").style("display", "none");
          const Z = et.type, Gt = typeof Z < "u" && String(Z).includes("bucket");
          window.location = `${h}/data/input/operationplanresource/resource/${gt(et.resource)}/?noautofilter&operationplan__startdate__lt=${A[et.bucket].enddate}` + (Gt ? "&operationplan__startdate__gte=" : G() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + A[et.bucket].startdate, yt.event.stopPropagation();
        }).on("mouseenter", function(et) {
          at && at.showTooltip && at.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + A[et.bucket].name + "&nbsp;" + et.perc + "%</div><table><tr><td>" + cn(u("available")) + '</td><td style="text-align:center">' + W(et.available) + "</td></tr><tr><td>" + cn(u("unavailable")) + '</td><td style="text-align:center">' + W(et.unavailable) + "</td></tr><tr><td>" + cn(u("setup")) + '</td><td style="text-align:center">' + W(et.setup) + "</td></tr><tr><td>" + cn(u("load")) + '</td><td style="text-align:center">' + W(et.load) + "</td></tr><tr><td>" + cn(u("load confirmed")) + '</td><td style="text-align:center">' + W(et.load_confirmed) + "</td></tr></table>"
          );
        }).on("mouseleave", () => at && at.hideTooltip()).on("mousemove", () => at && at.moveTooltip());
      }), 0 in B) {
        const mt = yt.svg.line().x((pt) => pt[0]).y((pt) => pt[1]);
        Pt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", mt(Ht));
      }
      const rt = yt.svg.axis().scale(it).orient("left").tickFormat(yt.format("s"));
      if (!k)
        at && at.miniAxis && Pt.append("g").attr("class", "miniaxis").call(at.miniAxis.bind(rt));
      else {
        Pt.append("g").attr("class", "y axis").call(rt);
        const mt = Math.ceil(A.length / j * Wt * 10) || 1, pt = [];
        for (const ee in A) ee % mt === 0 && pt.push(A[ee].name);
        const bt = yt.svg.axis().scale(St).tickValues(pt).orient("bottom");
        Pt.append("g").attr("class", "x axis").attr("transform", "translate(0," + dt + ")").call(bt);
        const Tt = Pt.append("g"), Yt = [
          [cn(u("available")), "var(--frepple-color-capacity-available, #8BBA00)", 0],
          [cn(u("unavailable")), "var(--frepple-color-capacity-unavailable, #F6BD0F)", 1],
          [cn(u("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
          [cn(u("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
          [cn(u("load confirmed")), "var(--frepple-color-capacity-confirmed, #113C5E)", 4]
        ];
        let xt = 0;
        for (const ee of Yt)
          ee[2] >= 0 && !(ee[2] in B) || (Tt.append("rect").attr("x", j + 82).attr("width", 18).attr("height", 18).style("fill", ee[1]).attr("transform", "translate(0," + (xt * 20 + 10) + ")"), Tt.append("text").attr("x", j + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(ee[0]).attr("transform", "translate(0," + (xt * 20 + 10) + ")"), xt += 1);
      }
    });
  }
  function qt(V, Q) {
    P = V || null, Q && Ct(Q, V);
  }
  function wt(V) {
    V && Ct(V, P);
  }
  function Bt(V) {
    try {
      En(V || P);
    } catch {
    }
    P = null;
  }
  return { init: R, crosses: Lt, mount: qt, update: wt, destroy: Bt };
}
function cn(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
function Pd({ prefix: h = "", t: u = (L) => L, d3: M = null, graph: C = null } = {}) {
  let L = [], A = null, q = [], B = {};
  function P(wt, Bt, V) {
    q = Bt || [], L = V || [], B = {};
    for (const Q of q) B[Q] = 0;
  }
  const R = (wt) => window.grid.formatNumber(wt), W = (wt) => window.admin_escape(wt);
  function gt(wt, Bt, V) {
    let Q = "";
    for (const tt in q)
      switch (q[tt]) {
        case 0:
          wt[q[tt]] != 0 ? Q += R(wt[q[tt]]) + `<a href="${h}/data/input/demand/?noautofilter&due__gte=` + Bt.colModel.startdate + "&due__lt=" + Bt.colModel.enddate + "&item__name__ico=" + W(V.item) + "&status__in=" + W("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : Q += "0<br>";
          break;
        case 2:
          wt[q[tt]] != 0 ? Q += R(wt[q[tt]]) + `<a href="${h}/data/input/demand/?noautofilter&deliverydate__gte=` + Bt.colModel.enddate + "&due__lt=" + Bt.colModel.enddate + "&item__name__ico=" + W(V.item) + "&status__in=" + W("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : Q += "0<br>";
          break;
        default:
          Q += R(wt[q[tt]]) + "<br>";
      }
    return Q;
  }
  function G(wt, Bt = null) {
    Bt && (A = Bt);
    const V = Bt || A, Q = M;
    if (!Q) return;
    const tt = C, yt = window.jQuery;
    yt("#curerror").html("");
    const at = ur(V), $t = !!at, Ft = $t ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, k = $t ? cr(at, "#graph", "#graph") : { width: Yn(V, "#grid_graph"), height: 80 }, z = Math.max(k.width - Ft.left - Ft.right, 0), U = k.height - Ft.top - Ft.bottom, j = [];
    let dt = 0;
    for (const it in L)
      j.push(L[it].name), dt = Math.max(L[it].name.length, dt);
    const At = Q.scale.ordinal().domain(j).rangeRoundBands([0, z], 0), Wt = At.rangeBand();
    !$t && tt && tt.header && tt.header(Ft.left, At);
    const St = Q.scale.linear().rangeRound([U, 0]);
    fr({ hostEl: V, singleEl: at, single: $t }).forEach((it, ut) => {
      yt(it).html("");
      const ct = Q.select(it).append("svg").attr("class", "graphcell").attr("width", z + Ft.left + Ft.right).attr("height", U + Ft.top + Ft.bottom).append("g").attr("transform", "translate(" + Ft.left + "," + Ft.top + ")");
      let st = 0, Pt = 0;
      const Ut = [];
      for (const rt in L) {
        const mt = wt.rows[ut][L[rt].name];
        Ut.push({
          item: wt.rows[ut].item,
          bucket: rt,
          demand: mt[0],
          supply: mt[1],
          backlog: mt[2],
          reasons: mt[3]
        }), mt[2] < Pt && 2 in B && (Pt = mt[2]), mt[0] > st && 0 in B && (st = mt[0]), mt[1] > st && 1 in B && (st = mt[1]), mt[2] > st && 2 in B && (st = mt[2]);
      }
      St.domain([Pt, st]);
      const te = St(0);
      if (ct.selectAll("g").data(Ut).enter().append("g").attr("transform", (rt) => "translate(" + At(L[rt.bucket].name) + ",0)").each(function(rt) {
        const mt = Q.select(this);
        rt.demand > 0 && 0 in B && mt.append("rect").attr("width", Wt / 2).attr("height", te - St(rt.demand)).attr("x", Wt / 2).attr("y", St(rt.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), rt.supply > 0 && 1 in B && mt.append("rect").attr("width", Wt / 2).attr("height", te - St(rt.supply)).attr("y", St(rt.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), mt.append("rect").attr("height", U).attr("width", Wt).attr("fill-opacity", 0).on("click", function(pt) {
          Q.event.defaultPrevented || pt.demand == 0 && pt.backlog == 0 || (Q.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/demand/?noautofilter&deliverydate__gte=${L[pt.bucket].startdate}&due__lt=${L[pt.bucket].enddate}&item__name=${W(pt.item)}&status__in=open,quote`, Q.event.stopPropagation());
        }).on("mouseenter", function(pt) {
          let bt = '<div style="text-align:center; font-weight:bold">' + L[pt.bucket].name + "</div><table><tr><td>" + Un(u("sales orders")) + '</td><td style="text-align:center">' + R(pt.demand) + "</td></tr><tr><td>" + Un(u("supply")) + '</td><td style="text-align:center">' + R(pt.supply) + "</td></tr><tr><td>" + Un(u("backlog")) + '</td><td style="text-align:center">' + R(pt.backlog) + "</td></tr></table>";
          if (pt.reasons) {
            bt += '<div style="text-align:center; font-weight:bold">' + Un(u("constraints")) + '</div><table style="white-space:nowrap">';
            for (const Tt of pt.reasons) bt += "<tr><td>" + Tt[0] + "</td><td>" + Tt[1] + "</td></tr>";
            bt += "</table>";
          }
          tt && tt.showTooltip(bt);
        }).on("mouseleave", () => tt && tt.hideTooltip()).on("mousemove", () => tt && tt.moveTooltip());
      }), 2 in B) {
        const rt = Q.svg.line().x((mt) => At(L[mt.bucket].name) + Wt / 2).y((mt) => St(mt.backlog));
        ct.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", rt(Ut));
      }
      const Ht = Q.svg.axis().scale(St).orient("left").tickFormat(Q.format("s"));
      if (!$t && tt && tt.miniAxis)
        ct.append("g").attr("class", "miniaxis").call(tt.miniAxis.bind(Ht));
      else {
        ct.append("g").attr("class", "y axis").call(Ht);
        const rt = Math.ceil(L.length / z * dt * 10) || 1, mt = [];
        for (const xt in L) xt % rt === 0 && mt.push(L[xt].name);
        const pt = Q.svg.axis().scale(At).tickValues(mt).orient("bottom");
        ct.append("g").attr("class", "x axis").attr("transform", "translate(0," + U + ")").call(pt);
        const bt = ct.append("g"), Tt = [
          [1, Un(u("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
          [2, Un(u("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [3, Un(u("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let Yt = 0;
        for (const xt of Tt)
          xt[0] in B && (bt.append("rect").attr("x", z + 82).attr("width", 18).attr("height", 18).style("fill", xt[2]).attr("transform", "translate(0," + (Yt * 20 + 10) + ")"), bt.append("text").attr("x", z + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(xt[1]).attr("transform", "translate(0," + (Yt * 20 + 10) + ")"), Yt += 1);
      }
    });
  }
  function Lt(wt, Bt) {
    A = wt || null, Bt && G(Bt, wt);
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
  return { init: P, crosses: gt, mount: Lt, update: Ct, destroy: qt };
}
function Un(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
function Fd({ prefix: h = "", t: u = (L) => L, d3: M = null, graph: C = null } = {}) {
  let L = [], A = null, q = [], B = {};
  function P(wt, Bt, V) {
    q = Bt || [], L = V || [], B = {};
    for (const Q of q) B[Q] = 0;
  }
  const R = (wt) => window.grid.formatNumber(wt), W = (wt) => window.admin_escape(wt);
  function gt(wt, Bt, V) {
    let Q = "";
    for (const tt in q)
      switch (q[tt]) {
        case 1:
          wt[q[tt]] != 0 ? Q += R(wt[q[tt]]) + `<a href="${h}/data/input/demand/?noautofilter&due__gte=` + Bt.colModel.startdate + "&due__lt=" + Bt.colModel.enddate + "&item__name=" + W(V.item) + "&status_in=" + W("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : Q += "0<br>";
          break;
        case 4:
          wt[q[tt]] != 0 ? Q += R(wt[q[tt]]) + `<a href="${h}/data/input/demand/?noautofilter&item__name=` + W(V.item) + "&deliverydate__gte=" + Bt.colModel.enddate + "&due__lt=" + Bt.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : Q += "0<br>";
          break;
        default:
          Q += R(wt[q[tt]]) + "<br>";
      }
    return Q;
  }
  function G(wt, Bt = null) {
    Bt && (A = Bt);
    const V = Bt || A, Q = M;
    if (!Q) return;
    const tt = C, yt = window.jQuery;
    yt("#curerror").html("");
    const at = ur(V), $t = !!at, Ft = $t ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, k = $t ? cr(at, "#graph", "#graph") : { width: Yn(V, "#grid_graph"), height: 80 }, z = Math.max(k.width - Ft.left - Ft.right, 0), U = k.height - Ft.top - Ft.bottom, j = [];
    let dt = 0;
    for (const it in L)
      j.push(L[it].name), dt = Math.max(L[it].name.length, dt);
    const At = Q.scale.ordinal().domain(j).rangeRoundBands([0, z], 0), Wt = At.rangeBand();
    !$t && tt && tt.header && tt.header(Ft.left, At);
    const St = Q.scale.linear().rangeRound([U, 0]);
    fr({ hostEl: V, singleEl: at, single: $t }).forEach((it, ut) => {
      yt(it).html("");
      const ct = Q.select(it).append("svg").attr("class", "graphcell").attr("width", z + Ft.left + Ft.right).attr("height", U + Ft.top + Ft.bottom).append("g").attr("transform", "translate(" + Ft.left + "," + Ft.top + ")");
      let st = 0, Pt = 0;
      const Ut = [];
      for (const rt in L) {
        const mt = wt.rows[ut][L[rt].name];
        Ut.push({
          item: wt.rows[ut].item,
          bucket: rt,
          forecast: mt[0],
          orders: mt[1],
          demand: mt[2],
          supply: mt[3],
          backlog_o: mt[4],
          backlog_f: mt[5],
          backlog: mt[6],
          reasons: mt[7]
        }), mt[6] < Pt && 6 in B && (Pt = mt[6]), mt[2] > st && 2 in B && (st = mt[2]), mt[3] > st && 3 in B && (st = mt[3]), mt[6] > st && 6 in B && (st = mt[6]);
      }
      St.domain([Pt, st]);
      const te = St(0);
      if (ct.selectAll("g").data(Ut).enter().append("g").attr("transform", (rt) => "translate(" + At(L[rt.bucket].name) + ",0)").on("click", function(rt) {
        Q.event.defaultPrevented || rt.orders == 0 && rt.backlog_o == 0 || (Q.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/demand/?noautofilter&item__name=${W(rt.item)}&deliverydate__gte=${L[rt.bucket].startdate}&due__lt=${L[rt.bucket].enddate}&status__in=open,quote`, Q.event.stopPropagation());
      }).each(function(rt) {
        const mt = Q.select(this);
        rt.demand > 0 && 2 in B && mt.append("rect").attr("width", Wt / 2).attr("height", te - St(rt.demand)).attr("x", Wt / 2).attr("y", St(rt.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), rt.supply > 0 && 3 in B && mt.append("rect").attr("width", Wt / 2).attr("height", te - St(rt.supply)).attr("y", St(rt.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), mt.append("rect").attr("height", U).attr("width", Wt).attr("fill-opacity", 0).on("mouseenter", function() {
          let pt = '<div style="text-align:center; font-weight:bold">' + L[rt.bucket].name + "</div><table>";
          if (rt.forecast != 0 && (pt += "<tr><td>" + nn(u("net forecast")) + '</td><td style="text-align:center">' + R(rt.forecast) + "</td></tr>"), rt.orders != 0 && (pt += "<tr><td>" + nn(u("sales orders")) + '</td><td style="text-align:center">' + R(rt.orders) + "</td></tr>"), rt.demand == 0 && (pt += "<tr><td>" + nn(u("demand")) + '</td><td style="text-align:center">0</td></tr>'), pt += "</td></tr><tr><td>" + nn(u("supply")) + '</td><td style="text-align:center">' + R(rt.supply) + "</td></tr>", rt.backlog_o != 0 && (pt += "<tr><td>" + nn(u("sales order backlog")) + '</td><td style="text-align:center">' + R(rt.backlog_o) + "</td></tr>"), rt.backlog_f != 0 && (pt += "<tr><td>" + nn(u("forecast backlog")) + '</td><td style="text-align:center">' + R(rt.backlog_f) + "</td></tr>"), rt.backlog == 0 && (pt += "<tr><td>" + nn(u("backlog")) + '</td><td style="text-align:center">0</td></tr>'), pt += "</table>", rt.reasons) {
            pt += '<div style="text-align:center; font-weight:bold">' + nn(u("constraints")) + '</div><table style="white-space:nowrap">';
            for (const bt of rt.reasons) pt += "<tr><td>" + bt[0] + "</td><td>" + bt[1] + "</td></tr>";
            pt += "</table>";
          }
          tt && tt.showTooltip(pt);
        }).on("mouseleave", () => tt && tt.hideTooltip()).on("mousemove", () => tt && tt.moveTooltip());
      }), 6 in B || 4 in B || 5 in B) {
        const rt = Q.svg.line().x((mt) => At(L[mt.bucket].name) + Wt / 2).y((mt) => St(mt.backlog));
        ct.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", rt(Ut));
      }
      const Ht = Q.svg.axis().scale(St).orient("left").tickFormat(Q.format("s"));
      if (!$t && tt && tt.miniAxis)
        ct.append("g").attr("class", "miniaxis").call(tt.miniAxis.bind(Ht));
      else {
        ct.append("g").attr("class", "y axis").call(Ht);
        const rt = Math.ceil(L.length / z * dt * 10) || 1, mt = [];
        for (const xt in L) xt % rt === 0 && mt.push(L[xt].name);
        const pt = Q.svg.axis().scale(At).tickValues(mt).orient("bottom");
        ct.append("g").attr("class", "x axis").attr("transform", "translate(0," + U + ")").call(pt);
        const bt = ct.append("g"), Tt = [
          [2, nn(u("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
          [3, nn(u("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [6, nn(u("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let Yt = 0;
        for (const xt of Tt)
          xt[0] in B && (bt.append("rect").attr("x", z + 82).attr("width", 18).attr("height", 18).style("fill", xt[2]).attr("transform", "translate(0," + (Yt * 20 + 10) + ")"), bt.append("text").attr("x", z + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(xt[1]).attr("transform", "translate(0," + (Yt * 20 + 10) + ")"), Yt += 1);
      }
    });
  }
  function Lt(wt, Bt) {
    A = wt || null, Bt && G(Bt, wt);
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
  return { init: P, crosses: gt, mount: Lt, update: Ct, destroy: qt };
}
function nn(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
function Ld({ prefix: h = "", t: u = (A) => A, dateStyleWithHours: M = !1, d3: C = null, graph: L = null } = {}) {
  let A = [], q = null, B = [], P = {};
  function R(Q, tt, yt) {
    B = tt || [], A = yt || [], P = {};
    for (const at of B) P[at] = 0;
  }
  const W = (Q) => window.grid.formatNumber(Q), gt = (Q) => window.admin_escape(Q), G = (Q, tt) => `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${gt(Q)}${tt}`;
  function Lt(Q, tt, yt) {
    let at = "";
    for (const $t in B) {
      const Ft = B[$t], k = yt.operation, z = tt.colModel.startdate, U = tt.colModel.enddate, j = M ? "lte=" : "lt=", dt = M ? "gt=" : "gte=";
      switch (Ft) {
        case 0:
          Q[0] != 0 ? at += W(Q[0]) + Ct(G(k, `&startdate__gte=${z}&startdate__lt=${U}&status=proposed`)) : at += "0";
          break;
        case 1:
          Q[1] != 0 ? at += W(Q[1]) + Ct(G(k, `&startdate__gte=${z}&startdate__lt=${U}`)) : at += "0";
          break;
        case 2:
          Q[2] != 0 ? at += W(Q[2]) + Ct(G(k, `&enddate__gte=${z}&enddate__lt=${U}&status=proposed`)) : at += "0";
          break;
        case 3:
          Q[3] != 0 ? at += W(Q[3]) + Ct(G(k, `&enddate__gte=${z}&enddate__lt=${U}`)) : at += "0";
          break;
        case 4:
          Q[4] != 0 ? at += W(Q[4]) + Ct(G(k, `&startdate__${j}${U}&enddate__${dt}${z}&status=proposed`)) : at += "0";
          break;
        case 5:
          Q[5] != 0 ? at += W(Q[5]) + Ct(G(k, `&startdate__${j}${U}&enddate__${dt}${z}`)) : at += "0";
          break;
        default:
          at += W(Q[Ft]);
      }
      at += "<br>";
    }
    return at;
  }
  function Ct(Q) {
    return `&nbsp;<a href="${Q}"><span class="context cross fa fa-caret-right"></span></a>`;
  }
  function qt(Q, tt = null) {
    tt && (q = tt);
    const yt = tt || q, at = C;
    if (!at) return;
    const $t = L, Ft = window.jQuery;
    Ft("#curerror").html("");
    const k = ur(yt), z = !!k, U = z ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, j = z ? cr(k, "#graph", "#graph") : { width: Yn(yt, "#grid_graph"), height: 80 }, dt = Math.max(j.width - U.left - U.right, 0), At = j.height - U.top - U.bottom, Wt = [];
    let St = 0;
    for (const st in A)
      Wt.push(A[st].name), St = Math.max(A[st].name.length, St);
    const Jt = at.scale.ordinal().domain(Wt).rangeRoundBands([0, dt], 0), it = Jt.rangeBand();
    !z && $t && $t.header && $t.header(U.left, Jt);
    const ut = at.scale.linear().rangeRound([At, 0]);
    fr({ hostEl: yt, singleEl: k, single: z }).forEach((st, Pt) => {
      Ft(st).html("");
      const Ut = at.select(st).append("svg").attr("class", "graphcell").attr("width", dt + U.left + U.right).attr("height", At + U.top + U.bottom).append("g").attr("transform", "translate(" + U.left + "," + U.top + ")");
      let te = 0;
      const Ht = [];
      for (const bt in A) {
        const Tt = Q.rows[Pt][A[bt].name];
        Ht.push({
          operation: Q.rows[Pt].operation,
          bucket: bt,
          proposed_start: Tt[0],
          total_start: Tt[1],
          proposed_end: Tt[2],
          total_end: Tt[3],
          proposed_production: Tt[4],
          total_production: Tt[5]
        }), Tt[1] > te && 1 in P ? te = Tt[1] : Tt[0] > te && 0 in P && (te = Tt[0]), Tt[3] > te && 3 in P ? te = Tt[3] : Tt[2] > te && 2 in P && (te = Tt[2]), Tt[5] > te && 5 in P ? te = Tt[5] : Tt[4] > te && 4 in P && (te = Tt[4]);
      }
      ut.domain([0, te]);
      let rt = 0;
      const mt = [0, 1, 2];
      0 in P || 1 in P ? rt++ : (mt[1]--, mt[2]--), 2 in P || 3 in P ? rt++ : mt[2]--, (4 in P || 5 in P) && rt++, Ut.selectAll("g").data(Ht).enter().append("g").attr("transform", (bt) => "translate(" + Jt(A[bt.bucket].name) + ",0)").each(function(bt) {
        const Tt = at.select(this), Yt = bt.operation, xt = A[bt.bucket];
        let ee = ut(0);
        const et = (Z, Gt, _t) => {
          const It = Tt.append("rect").attr("width", it / rt).attr("x", Z * it / rt).attr("y", ee).attr("height", ut(0) - ee).style("fill", Gt);
          return _t && It.on("click", _t), It;
        };
        if (bt.total_start > bt.proposed_start && 1 in P && (ee = ut(bt.total_start - bt.proposed_start), et(mt[0], "var(--frepple-color-produced-confirmed, #113C5E)", function() {
          at.event.defaultPrevented || bt.total_start == 0 || (at.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${gt(Yt)}&startdate__lt=${xt.enddate}&startdate__gte=${xt.startdate}`, at.event.stopPropagation());
        })), bt.proposed_start > 0 && (0 in P || 1 in P)) {
          const Z = ut(bt.total_start), Gt = ee;
          ee = Z, et(mt[0], "var(--frepple-color-produced, #2B95EC)", function() {
            at.event.defaultPrevented || bt.total_start == 0 || (at.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${gt(Yt)}&startdate__lt=${xt.enddate}&startdate__gte=${xt.startdate}`, at.event.stopPropagation());
          }).attr("height", Gt - Z);
        }
        if (ee = ut(0), bt.total_production > bt.proposed_production && 5 in P && (ee = ut(bt.total_production - bt.proposed_production), et(mt[1], "#0C3B00", function() {
          at.event.defaultPrevented || bt.total_production == 0 || (at.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${gt(Yt)}&startdate__${M ? "lte=" : "lt="}${xt.enddate}&enddate__${M ? "gt=" : "gte="}${xt.startdate}`, at.event.stopPropagation());
        })), bt.proposed_production > 0 && (4 in P || 5 in P)) {
          const Z = ut(bt.total_production), Gt = ee;
          ee = Z, et(mt[1], "var(--frepple-color-inventory, #8BBA00)", function() {
            at.event.defaultPrevented || bt.total_production == 0 || (at.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${gt(Yt)}&startdate__lt=${xt.enddate}&enddate__gt=${xt.startdate}`, at.event.stopPropagation());
          }).attr("height", Gt - Z);
        }
        if (ee = ut(0), bt.total_end > bt.proposed_end && 3 in P && (ee = ut(bt.total_end - bt.proposed_end), et(mt[2], "var(--frepple-color-consumed-confirmed, #7B5E08)", function() {
          at.event.defaultPrevented || bt.total_end == 0 || (at.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${gt(Yt)}&enddate__lte=${xt.enddate}&enddate__gt=${xt.startdate}`, at.event.stopPropagation());
        })), bt.proposed_end > 0 && (2 in P || 3 in P)) {
          const Z = ut(bt.total_end), Gt = ee;
          ee = Z, et(mt[2], "var(--frepple-color-consumed, #F6BD0F)", function() {
            at.event.defaultPrevented || bt.total_end == 0 || (at.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${gt(Yt)}&enddate__lte=${xt.enddate}&enddate__gt=${xt.startdate}`, at.event.stopPropagation());
          }).attr("height", Gt - Z);
        }
        Tt.append("rect").attr("height", At).attr("width", it).attr("fill-opacity", 0).on("click", function() {
          at.event.defaultPrevented || bt.total_start == 0 || (at.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${gt(Yt)}&startdate__lt=${xt.enddate}&enddate__gte=${xt.startdate}`, at.event.stopPropagation());
        }).on("mouseenter", function() {
          $t && $t.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + xt.name + "</div><table><tr><td>" + Ve(u("proposed starts")) + '</td><td style="text-align:center">' + W(bt.proposed_start) + "</td></tr><tr><td>" + Ve(u("total starts")) + '</td><td style="text-align:center">' + W(bt.total_start) + "</td></tr><tr><td>" + Ve(u("proposed ends")) + '</td><td style="text-align:center">' + W(bt.proposed_end) + "</td></tr><tr><td>" + Ve(u("total ends")) + '</td><td style="text-align:center">' + W(bt.total_end) + "</td></tr><tr><td>" + Ve(u("proposed production")) + '</td><td style="text-align:center">' + W(bt.proposed_production) + "</td></tr><tr><td>" + Ve(u("total production")) + '</td><td style="text-align:center">' + W(bt.total_production) + "</td></tr></table>"
          );
        }).on("mouseleave", () => $t && $t.hideTooltip()).on("mousemove", () => $t && $t.moveTooltip());
      });
      const pt = at.svg.axis().scale(ut).orient("left").tickFormat(at.format("s"));
      if (!z && $t && $t.miniAxis)
        Ut.append("g").attr("class", "miniaxis").call($t.miniAxis.bind(pt));
      else {
        Ut.append("g").attr("class", "y axis").call(pt);
        const bt = Math.ceil(A.length / dt * St * 10) || 1, Tt = [];
        for (const Z in A) Z % bt === 0 && Tt.push(A[Z].name);
        const Yt = at.svg.axis().scale(Jt).tickValues(Tt).orient("bottom");
        Ut.append("g").attr("class", "x axis").attr("transform", "translate(0," + At + ")").call(Yt);
        const xt = Ut.append("g"), ee = [
          [Ve(u("approved and confirmed starts")), "var(--frepple-color-produced-confirmed, #113C5E)"],
          [Ve(u("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
          [Ve(u("approved and confirmed ends")), "var(--frepple-color-consumed-confirmed, #7B5E08)"],
          [Ve(u("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
          [Ve(u("approved and confirmed production")), "#0C3B00"],
          [Ve(u("proposed production")), "var(--frepple-color-inventory, #8BBA00)"]
        ];
        let et = 0;
        for (const Z of B)
          xt.append("rect").attr("x", dt + 82).attr("width", 18).attr("height", 18).style("fill", ee[Z][1]).attr("transform", "translate(0," + (et * 20 + 10) + ")"), xt.append("text").attr("x", dt + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(ee[Z][0]).attr("transform", "translate(0," + (et * 20 + 10) + ")"), et++;
      }
    });
  }
  function wt(Q, tt) {
    q = Q || null, tt && qt(tt, Q);
  }
  function Bt(Q) {
    Q && qt(Q, q);
  }
  function V(Q) {
    try {
      En(Q || q);
    } catch {
    }
    q = null;
  }
  return { init: R, crosses: Lt, mount: wt, update: Bt, destroy: V };
}
function Ve(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
const xl = {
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
function Ml({ prefix: h = "", t: u = (A) => A, kind: M = "purchase", d3: C = null, graph: L = null } = {}) {
  const A = xl[M] || xl.purchase;
  let q = [], B = null, P = [], R = {};
  function W(tt, yt, at) {
    P = yt || [], q = at || [], R = {};
    for (const $t of P) R[$t] = 0;
  }
  const gt = (tt) => window.grid.formatNumber(tt), G = (tt) => window.admin_escape(tt), Lt = (tt) => tt && tt.charAt(0).toUpperCase() + tt.slice(1);
  function Ct(tt) {
    let yt = `${h}/data/input/${A.path}/?noautofilter`;
    return A.query.forEach((at, $t) => {
      yt += `&${at}=${G(tt[A.idFields[$t]])}`;
    }), yt;
  }
  function qt(tt, yt, at) {
    let $t = "";
    for (const Ft in P) {
      const k = P[Ft], z = yt.colModel.startdate, U = yt.colModel.enddate;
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
        $t += gt(tt[k]) + "<br>";
        continue;
      }
      tt[k] != 0 ? $t += gt(tt[k]) + `&nbsp;<a href="${Ct(at)}${j}"><span class="context cross fa fa-caret-right"></span></a><br>` : $t += "0<br>";
    }
    return $t;
  }
  function wt(tt, yt = null) {
    yt && (B = yt);
    const at = yt || B, $t = C;
    if (!$t) return;
    const Ft = L, k = window.jQuery;
    k("#curerror").html("");
    const z = { top: 0, right: 0, bottom: 0, left: 50 }, U = Math.max(Yn(at, "#grid_graph") - z.left - z.right, 0), j = 80 - z.top - z.bottom, dt = [];
    let At = 0;
    for (const it in q)
      dt.push(q[it].name), At = Math.max(q[it].name.length, At);
    const Wt = $t.scale.ordinal().domain(dt).rangeRoundBands([0, U], 0), St = Wt.rangeBand();
    Ft && Ft.header && Ft.header(z.left, Wt);
    const Jt = $t.scale.linear().rangeRound([j, 0]);
    k(at || "#grid").find(".graph").each(function(it) {
      k(this).html("");
      const ut = $t.select(this).append("svg").attr("class", "graphcell").attr("width", U + z.left + z.right).attr("height", j + z.top + z.bottom).append("g").attr("transform", "translate(" + z.left + "," + z.top + ")");
      let ct = 0;
      const st = [];
      for (const Ht in q) {
        const rt = tt.rows[it][q[Ht].name];
        st.push({
          _row: tt.rows[it],
          bucket: Ht,
          proposed_start: rt[0],
          total_start: rt[1],
          proposed_end: rt[2],
          total_end: rt[3],
          proposed_x: rt[4],
          total_x: rt[5]
        }), rt[1] > ct && 1 in R ? ct = rt[1] : rt[0] > ct && 0 in R && (ct = rt[0]), rt[3] > ct && 3 in R ? ct = rt[3] : rt[2] > ct && 2 in R && (ct = rt[2]), rt[5] > ct && 5 in R && (ct = rt[5]);
      }
      Jt.domain([0, ct]);
      let Pt = 0;
      const Ut = [0, 1];
      if (0 in R || 1 in R ? Pt++ : Ut[1]--, (2 in R || 3 in R) && Pt++, ut.selectAll("g").data(st).enter().append("g").attr("transform", (Ht) => "translate(" + Wt(q[Ht.bucket].name) + ",0)").each(function(Ht) {
        const rt = $t.select(this), mt = Ht._row, pt = q[Ht.bucket], bt = `${Ct(mt)}&startdate__lt=${pt.enddate}&startdate__gte=${pt.startdate}`, Tt = `${Ct(mt)}&enddate__lt=${pt.enddate}&enddate__gte=${pt.startdate}`;
        let Yt = Jt(0);
        const xt = (et, Z, Gt) => {
          const _t = rt.append("rect").attr("width", St / Pt).attr("x", et * St / Pt).attr("y", Yt).attr("height", Jt(0) - Yt).style("fill", Z);
          return Gt && _t.on("click", Gt), _t;
        }, ee = (et) => function() {
          $t.select("#tooltip").style("display", "none"), window.location = et, $t.event.stopPropagation();
        };
        if (Ht.total_start > Ht.proposed_start && 1 in R && (Yt = Jt(Ht.total_start - Ht.proposed_start), xt(Ut[0], "var(--frepple-color-produced-confirmed, #113C5E)", ee(bt))), Ht.proposed_start > 0 && (0 in R || 1 in R)) {
          const et = Jt(Ht.total_start), Z = Yt;
          Yt = et, xt(Ut[0], "var(--frepple-color-produced, #2B95EC)", ee(bt)).attr("height", Z - et);
        }
        if (Yt = Jt(0), Ht.total_end > Ht.proposed_end && 3 in R && (Yt = Jt(Ht.total_end - Ht.proposed_end), xt(Ut[1], "var(--frepple-color-consumed-confirmed, #7B5E08)", ee(Tt))), Ht.proposed_end > 0 && (2 in R || 3 in R)) {
          const et = Jt(Ht.total_end), Z = Yt;
          Yt = et, xt(Ut[1], "var(--frepple-color-consumed, #F6BD0F)", ee(Tt)).attr("height", Z - et);
        }
        rt.append("rect").attr("height", j).attr("width", St).attr("fill-opacity", 0).on("click", ee(bt)).on("mouseenter", function() {
          Ft && Ft.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + pt.name + "</div><table><tr><td>" + Lt(u(A.labels[0])) + '</td><td style="text-align:center">' + gt(Ht.proposed_start) + "</td></tr><tr><td>" + Lt(u(A.labels[1])) + '</td><td style="text-align:center">' + gt(Ht.total_start) + "</td></tr><tr><td>" + Lt(u(A.labels[2])) + '</td><td style="text-align:center">' + gt(Ht.proposed_end) + "</td></tr><tr><td>" + Lt(u(A.labels[3])) + '</td><td style="text-align:center">' + gt(Ht.total_end) + "</td></tr><tr><td>" + Lt(u(A.labels[4])) + '</td><td style="text-align:center">' + gt(Ht.proposed_x) + "</td></tr><tr><td>" + Lt(u(A.labels[5])) + '</td><td style="text-align:center">' + gt(Ht.total_x) + "</td></tr></table>"
          );
        }).on("mouseleave", () => Ft && Ft.hideTooltip()).on("mousemove", () => Ft && Ft.moveTooltip());
      }), 5 in R) {
        const Ht = $t.svg.line().x((rt) => Wt(q[rt.bucket].name) + St / 2).y((rt) => Jt(rt.total_x));
        ut.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", Ht(st));
      }
      const te = $t.svg.axis().scale(Jt).orient("left").tickFormat($t.format("s"));
      ut.append("g").attr("class", "miniaxis").call(Ft.miniAxis.bind(te));
    });
  }
  function Bt(tt, yt) {
    B = tt || null, yt && wt(yt, tt);
  }
  function V(tt) {
    tt && wt(tt, B);
  }
  function Q(tt) {
    try {
      En(tt || B);
    } catch {
    }
    B = null;
  }
  return { init: W, crosses: qt, mount: Bt, update: V, destroy: Q };
}
function qd({ prefix: h = "", t: u = (q) => q, store: M = null, extra: C = {}, d3: L = null, graph: A = null } = {}) {
  let q = [], B = null, P = [], R = [], W = ["", ""];
  const gt = C && C.proxied ? `/svc/${M && M.database || "default"}/` : `${location.protocol}//${C.port}/`, G = C.token || "";
  function Lt(k, z, U) {
    P = k || [], R = z || [], q = U || [];
    try {
      W = C.currency ? JSON.parse(C.currency) : ["", ""];
    } catch {
      W = ["", ""];
    }
    window.currency = W;
  }
  const Ct = (k, z) => window.grid.formatNumber(k, z), qt = (k) => window.admin_escape(k);
  function wt() {
    const k = window.jQuery, z = window.event;
    if (!z || !z.target) return;
    const U = k(z.target).offset().left, j = k("#grid_frozen").offset().left + k("#grid_frozen").width(), dt = k("#gbox_grid").offset().left + k("#gbox_grid").width();
    if (U < j || U + k(z.target).width() > dt) {
      const At = k(".ui-jqgrid-bdiv");
      At.scrollLeft(At.scrollLeft() + U - j - 3);
    }
  }
  function Bt() {
    const k = window.jQuery, z = [];
    return k(".dirty-cell").each(function() {
      const U = window.jQuery.jgrid.getCellIndex(k(this).closest("td,th")), j = k(this).closest("tr").attr("id"), dt = k("#grid").jqGrid("getRowData", j), At = k("#grid").jqGrid("getGridParam", "colModel")[U], Wt = k(this).attr("data-measure"), St = k(this).attr("tabindex");
      z.push({
        id: j,
        item: dt.item,
        location: dt.location,
        customer: dt.customer,
        startdate: At.startdate,
        enddate: At.enddate,
        [Wt]: k(this).val() ? k(this).val() : P[R[St]].defaultvalue
      });
    }), z;
  }
  function V(k) {
    const z = window.jQuery;
    z(k.target).addClass("dirty-cell"), window.upload.select();
  }
  function Q(k, z) {
    const U = window.jQuery;
    U.ajax({
      url: gt + "forecast/detail/",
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
    for (const dt in R) {
      const At = P[R[dt]];
      if (k[0] == 1 && At.mode_past == "edit" || k[1] == 1 && At.mode_future == "edit")
        j += '<input type="number" class="w-100 smallpadding" data-measure="' + At.key + '" value="' + (k[R[dt]] === null ? "" : k[R[dt]]) + '" tabindex="' + dt + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
      else if (k[0] == 1 && At.mode_past == "view" || k[1] == 1 && At.mode_future == "view") {
        const Wt = At.key.includes("backlog") && k[R[dt]] !== null && k[R[dt]] > 0;
        switch (Wt && (j += "<span class='red'>"), At.formatter == "currency" ? j += W[0] + Ct(k[R[dt]], 2) + W[1] : j += Ct(k[R[dt]]), Wt && (j += "</span>"), At.key) {
          case "orderstotal":
          case "orderstotalvalue":
            k[R[dt]] != 0 && (j += `<a href="${h}/forecast/demand/?noautofilter&item__name__ico=` + qt(U.item) + "&location__name__ico=" + qt(U.location) + "&customer__name__ico=" + qt(U.customer) + "&o=5a&due__gte=" + z.colModel.startdate + "&due__lt=" + z.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), k[2] && (j += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + u("Demand outlier") + '"></span>');
            break;
          case "ordersopen":
          case "ordersopenvalue":
            k[R[dt]] != 0 && (j += `<a href="${h}/forecast/demand/?noautofilter&item__name__ico=` + qt(U.item) + "&location__name__ico=" + qt(U.location) + "&customer__name__ico=" + qt(U.customer) + "&o=5a&due__gte=" + z.colModel.startdate + "&due__lt=" + z.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "ordersplanned":
          case "ordersplannedvalue":
            k[1] === 1 && k[R[dt]] != 0 && (j += `<a href="${h}/data/input/deliveryorder/?noautofilter&item=` + qt(U.item) + "&location=" + qt(U.location) + "&cust=" + qt(U.customer) + "&o=5a&enddate__gte=" + z.colModel.startdate + "&enddate__lt=" + z.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "forecastplanned":
          case "forecastplannedvalue":
            k[1] === 1 && k[R[dt]] != 0 && U.hasForecastRecord == "True" && (j += `<a href="${h}/demandpegging/forecast/` + qt(U.forecast) + "/?noautofilter&startdate=" + z.colModel.startdate + "&enddate=" + z.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
        }
        At.editable && (j += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), j += "<br>";
      } else
        At.editable ? j += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : j += '<span class="invisible">-</span><br>';
    }
    return j;
  }
  function yt(k, z = null) {
    z && (B = z);
    const U = z || B, j = L;
    if (!j) return;
    const dt = A, At = window.jQuery;
    At("#curerror").html("");
    const Wt = ur(U), St = !!Wt, Jt = St ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, it = St ? cr(Wt, "#graph", "#graph") : { width: Yn(U, "#grid_graph"), height: 80 }, ut = it.width - Jt.left - Jt.right, ct = it.height - Jt.top - Jt.bottom, st = {};
    for (const pt of R) st[P[pt].key] = 0;
    const Pt = [];
    let Ut = 0;
    for (const pt in q)
      Pt.push(q[pt].name), Ut = Math.max(q[pt].name.length, Ut);
    const te = j.scale.ordinal().domain(Pt).rangeRoundBands([0, ut], 0), Ht = te.rangeBand();
    dt && dt.header && dt.header(Jt.left, te);
    const rt = j.scale.linear().rangeRound([ct, 0]);
    fr({ hostEl: U, singleEl: Wt, single: St }).forEach((pt, bt) => {
      At(pt).html("");
      const Tt = j.select(pt).append("svg").attr("class", "graphcell").attr("width", ut + Jt.left + Jt.right).attr("height", ct + Jt.top + Jt.bottom).append("g").attr("transform", "translate(" + Jt.left + "," + Jt.top + ")");
      let Yt = 0;
      const xt = 0, ee = [];
      for (const _t in q) {
        const It = k.rows[bt][q[_t].name], vt = { forecast: k.rows[bt].forecast, bucket: _t };
        for (const jt in P) vt[P[jt].key] = It[jt];
        ee.push(vt), vt.forecastoverride > Yt && ("forecastoverride" in st || "forecastoverridevalue" in st) && (Yt = vt.forecastoverride), vt.forecasttotal > Yt && ("forecasttotal" in st || "forecasttotalvalue" in st) && (Yt = vt.forecasttotal), vt.orderstotal > Yt && ("orderstotal" in st || "orderstotalvalue" in st) && (Yt = vt.orderstotal), vt.ordersplanned + vt.forecastplanned > Yt && ("ordersplanned" in st || "ordersplannedvalue" in st) && ("forecastplanned" in st || "forecastplannedvalue" in st) ? Yt = vt.ordersplanned + vt.forecastplanned : vt.ordersplanned > Yt && ("ordersplanned" in st || "ordersplannedvalue" in st) ? Yt = vt.ordersplanned : vt.forecastplanned > Yt && ("forecastplanned" in st || "forecastplannedvalue" in st) && (Yt = vt.forecastplanned), vt.backlog > Yt && ("backlog" in st || "backlogvalue" in st) && (Yt = vt.backlog);
      }
      rt.domain([xt, Yt]);
      const et = rt(0);
      Tt.selectAll("g").data(ee).enter().append("g").attr("transform", (_t) => "translate(" + te(q[_t.bucket].name) + ",0)").each(function(_t) {
        const It = j.select(this);
        _t.ordersopen > 0 && ("ordersopen" in st || "ordersopenvalue" in st) && It.append("rect").attr("width", Ht / 2).attr("height", et - rt(_t.ordersopen)).attr("x", Ht / 2).attr("y", rt(_t.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), _t.ordersplanned > 0 && ("ordersplanned" in st || "ordersplannedvalue" in st) && It.append("rect").attr("width", Ht / 2).attr("y", rt(_t.ordersplanned)).attr("height", et - rt(_t.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), _t.forecastplanned > 0 && ("forecastplanned" in st || "forecastplannedvalue" in st) && It.append("rect").attr("width", Ht / 2).attr("y", rt(_t.forecastplanned + _t.ordersplanned)).attr("height", rt(_t.ordersplanned) - rt(_t.forecastplanned + _t.ordersplanned)).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), It.append("rect").attr("height", ct).attr("width", Ht).attr("fill-opacity", 0).on("click", function() {
          j.event.defaultPrevented || _t.orderstotal === 0 || (j.select("#tooltip").style("display", "none"), window.location = `${h}/forecast/demand/?noautofilter&item__name__ico=` + qt(k.rows[bt].item) + "&location__name__ico=" + qt(k.rows[bt].location) + "&customer__name__ico=" + qt(k.rows[bt].customer) + "&o=5a&due__gte=" + q[_t.bucket].startdate + "&o=5a&due__lt=" + q[_t.bucket].enddate, j.event.stopPropagation());
        }).on("mouseenter", function() {
          let vt = '<div style="text-align:center; font-weight:bold">' + q[_t.bucket].name + "</div><table>";
          for (const jt of R) {
            const ue = P[jt];
            (_t.future == 1 && ue.mode_future != "hide" || _t.past == 1 && ue.mode_past != "hide") && (ue.formatter == "currency" ? vt += "<tr><td>" + ue.name + '</td><td style="text-align:right">' + W[0] + Ct(_t[ue.key], 2) + W[1] + "</td></tr>" : vt += "<tr><td>" + ue.name + '</td><td style="text-align:right">' + Ct(_t[ue.key]) + "</td></tr>");
          }
          vt += "</table>", dt && dt.showTooltip(vt);
        }).on("mouseleave", () => dt && dt.hideTooltip()).on("mousemove", () => dt && dt.moveTooltip());
      });
      const Z = (_t, It, vt) => {
        const jt = j.svg.line().x((ue) => te(q[ue.bucket].name) + Ht / 2).y((ue) => rt(It(ue)));
        Tt.append("svg:path").attr("class", "graphline").attr("stroke", vt).attr("d", jt(ee));
      };
      ("orderstotal" in st || "orderstotalvalue" in st) && Z("orderstotal", (_t) => _t.orderstotal, "var(--frepple-color-orders-total, #8BBA00)"), ("forecasttotal" in st || "forecasttotalvalue" in st || "forecastoverride" in st || "forecastoverridevalue" in st) && (Z("forecasttotal", (_t) => _t.future == 1 ? _t.forecasttotal : 0, "var(--frepple-color-forecast, #FF0000)"), Z("forecasttotal", (_t) => _t.future != 1 ? _t.forecasttotal : 0, "var(--frepple-color-forecast-past, #FF7B00)")), ("backlog" in st || "backlogvalue" in st) && Z("backlog", (_t) => _t.backlog, "#090808");
      const Gt = j.svg.axis().scale(rt).orient("left").tickFormat(j.format("s"));
      if (!St && dt && dt.miniAxis)
        Tt.append("g").attr("class", "miniaxis").call(dt.miniAxis.bind(Gt));
      else {
        Tt.append("g").attr("class", "y axis").call(Gt);
        const _t = Math.ceil(q.length / ut * Ut * 10) || 1, It = [];
        for (const ge in q) ge % _t === 0 && It.push(q[ge].name);
        const vt = j.svg.axis().scale(te).tickValues(It).orient("bottom");
        Tt.append("g").attr("class", "x axis").attr("transform", "translate(0," + ct + ")").call(vt);
        const jt = Tt.append("g"), ue = [
          [Gn(u("open orders")), "var(--frepple-color-orders-open, #2B95EC)", "ordersopen"],
          [Gn(u("total orders")), "var(--frepple-color-orders-total, #8BBA00)", "orderstotal"],
          [Gn(u("forecast total")), "var(--frepple-color-forecast, #FF0000)", "forecasttotal"],
          [Gn(u("planned orders")), "var(--frepple-color-orders-planned, #7B5E08)", "ordersplanned"],
          [Gn(u("planned net forecast")), "var(--frepple-color-forecast-planned, #F6BD0F)", "forecastplanned"],
          [Gn(u("past forecast")), "var(--frepple-color-forecast-past, #FF7B00)", "forecasttotal"],
          [Gn(u("backlog")), "var(--frepple-color-backlog, #090808)", "backlog"]
        ];
        let ve = 0;
        for (const ge of ue)
          !(ge[2] in st) && !(ge[2] + "value" in st) || (jt.append("rect").attr("x", ut + 82).attr("width", 18).attr("height", 18).style("fill", ge[1]).attr("transform", "translate(0," + (ve * 20 + 10) + ")"), jt.append("text").attr("x", ut + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(ge[0]).attr("transform", "translate(0," + (ve * 20 + 10) + ")"), ve += 1);
      }
    });
  }
  function at(k, z) {
    B = k || null, z && yt(z, k);
  }
  function $t(k) {
    k && yt(k, B);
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
      window.assureVisible = wt, window.getDirtyData = Bt, window.onChange = V, window.saveData = Q;
    }
  };
}
function Gn(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
const Dd = {
  buffer: (h) => Rd(h),
  resource: (h) => Od(h),
  demand: (h) => Pd(h),
  demand_forecast: (h) => Fd(h),
  operation: (h) => Ld(h),
  purchase_order_summary: (h) => Ml({ ...h, kind: "purchase" }),
  distribution_order_summary: (h) => Ml({ ...h, kind: "distribution" }),
  forecast: (h) => qd(h)
};
function Bd(h, u) {
  const M = Dd[h];
  return M ? M(u) : null;
}
const Id = { class: "row mt-3" }, jd = { class: "col" }, Hd = { style: { position: "relative" } }, Ud = {
  key: 0,
  id: "filterform"
}, Gd = { class: "input-group d-inline-flex w-auto" }, Wd = ["placeholder"], Yd = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, Vd = ["innerHTML"], Qd = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Xd = { class: "col-auto d-flex ms-auto" }, Zd = { key: 0 }, Jd = ["href"], Kd = { class: "row" }, tp = {
  id: "save_undo",
  class: "col-auto"
}, ep = { class: "d-inline-block" }, np = ["innerHTML"], rp = { class: "d-inline-block" }, ip = ["innerHTML"], op = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, ap = {
  key: 0,
  class: "btn-group",
  role: "group"
}, sp = {
  __name: "FrepplePivotGrid",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    rendererFactory: { type: Function, default: null }
  },
  setup(h) {
    const u = h, M = zr(), C = Cf(), L = dn(null), A = dn(null), q = _e(() => u.meta.report || {}), B = _e(() => u.meta.permissions || {}), P = _e(() => ae(u.meta.post_title || u.meta.title || "")), R = _e(() => u.meta.help_url), W = _e(() => u.meta.mode || "table"), gt = _e(() => Array.isArray(u.meta.args) && u.meta.args.length > 0);
    let G = null, Lt = null;
    const Ct = _e(() => {
      const it = u.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(it).sort().map(
        (ct) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${ct}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${ae(Kt("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function qt() {
      const it = u.search && u.search.length > 0;
      return u.origin + (it ? u.search + "&format=json" : "?format=json");
    }
    function wt(it, ut) {
      return !it || !it.trim() ? ut : new Function("return [" + it + "];")();
    }
    function Bt(it, ut) {
      return !it || !it.trim() ? ut : new Function("return (" + it + ");")();
    }
    function V() {
      const it = wt(u.meta.colmodel, []), ut = u.meta.preferences || {};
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
      const ct = [
        ...it,
        {
          name: "columns",
          label: " ",
          sortable: !1,
          width: ut.label_width || 150,
          align: "left",
          formatter: window.grid.pivotcolumns,
          search: !1,
          frozen: !0,
          title: !1
        }
      ];
      for (const st of u.meta.timebuckets || [])
        ct.push({
          name: st.name,
          label: st.history ? `<i style="font-weight:normal">${st.name}</i>` : st.name,
          history: !!st.history,
          startdate: st.startdate,
          enddate: st.enddate,
          sortable: !1,
          width: 90,
          align: "center",
          formatter: (Pt, Ut, te) => G.crosses(Pt, Ut, te),
          search: !1,
          title: !1,
          headerTitle: st.header
        });
      return ct;
    }
    function Q() {
      var Ut;
      window.reportkey = u.meta.reportkey, Li(u.meta), window.initialfilter = u.meta.filters || void 0, window.default_sort = u.meta.default_sort || "", window.currency = "";
      const it = Bt(
        u.meta.cross_list ? "[" + u.meta.cross_list + "]" : "",
        []
      ), ut = Bt(u.meta.cross_idx, []), ct = u.meta.timebuckets || [];
      window.cross = it, window.cross_idx = ut, window.timebuckets = ct, Wo({ timebuckets: ct, formatNumber: (Ut = window.grid) == null ? void 0 : Ut.formatNumber });
      const st = {
        prefix: M.prefix,
        t: Kt,
        dateStyleWithHours: !!u.meta.date_style_with_hours,
        store: M,
        extra: u.meta.extra || {},
        d3: Ae,
        graph: vn
      }, Pt = u.rendererFactory || ((te) => Bd(u.meta.renderer, te));
      G = Al(Pt, st), G && (G.init(it, ut, ct), typeof G.installGlobals == "function" && G.installGlobals());
    }
    function tt() {
      const it = window.jQuery, ut = q.value.editable && B.value.haschangeperm, ct = gt.value || W.value === "graph", st = {
        url: qt(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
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
              for (const Ut of window.pivotTooltipList)
                Ut && typeof Ut.dispose == "function" && Ut.dispose();
            window.pivotTooltipList = [];
            const Pt = document.querySelectorAll('#grid .fa-warning[data-bs-toggle="tooltip"]');
            window.pivotTooltipList = [...Pt].map(
              (Ut) => window.bootstrap.Tooltip.getOrCreateInstance(Ut, {
                container: "body",
                trigger: "hover",
                placement: Ut.getAttribute("data-bs-placement") || "left",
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
        onPaging: (Pt) => window.grid.saveColumnConfiguration(Pt),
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
        loadError: function(Pt) {
          if (Pt.status === 401) {
            window.location.reload();
            return;
          }
          it("#load_grid").show(), Pt.status === 200 ? (it("#curerror").html(Kt("Warning: no data found")), it("#grid").clearGridData()) : it("#curerror").html(Kt("Error") + ":&nbsp;" + Pt.status + "&nbsp;" + Pt.statusText);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (Pt) => Pt.item[Pt.cmName] === void 0 || Pt.item[Pt.cmName] === null || Pt.item[Pt.cmName] === ""
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (Pt) => Pt.item[Pt.cmName] === void 0 || Pt.item[Pt.cmName] === null || Pt.item[Pt.cmName] === ""
          }
        },
        height: q.value.height ? q.value.height : Math.max(150, it(window).height() - it("#grid").offset().top - q.value.heightmargin)
      };
      ut ? (st.cellsubmit = "clientArray", st.editurl = u.origin, st.beforeSaveCell = window.upload.select) : (st.onSelectRow = function() {
        it(this).resetSelection();
      }, st.formatCell = function(Pt, Ut, te, Ht, rt) {
        return window.editrow = Ht, window.editcol = rt, te;
      }), u.meta.filters && (st.postData = { filters: JSON.stringify(u.meta.filters) }, st.search = !0), ct && G && (st.loadComplete = (Pt) => {
        try {
          Pt && Pt.meta && M.setReportMeta(u.origin, Pt.meta);
        } catch {
        }
        try {
          Pt && Pt.preferences && (M.preferences = { ...M.preferences || {}, [u.meta.reportkey]: Pt.preferences }, Li({ preferences: Pt.preferences, favorites: Pt.preferences.favorites || {} }));
        } catch {
        }
        try {
          Zo(G, L.value, Pt);
        } catch (Ut) {
          console.error("Failed to draw pivot graphs", Ut);
        }
      }), it("#grid").jqGrid(st), W.value === "table" && it("#grid").jqGrid("setFrozenColumns"), u.meta.filters && window.grid.getFilterGroup(it("#grid"), u.meta.filters, !0, it("#curfilter")), ut && it("th").bindFirst("click", window.upload.validateSort);
    }
    function yt(it) {
      u.search && u.search.length;
      const ut = (u.search || "").replace(/[?&]mode=(table|graph)/, ""), ct = `${ut}${ut.length ? "&" : "?"}mode=${it}`;
      C.push(C.currentRoute.value.path + ct);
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
    function dt() {
      window.grid.showFilter();
    }
    function At(it) {
      window.grid.showFieldList(it.target);
    }
    function Wt(it) {
      window.grid.keyDownSearch(it);
    }
    Vo(async () => {
      if (await Nr(), Q(), gt.value && St(), tt(), q.value.height) {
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
      var st, Pt;
      const it = window.jQuery, ut = A.value || (((Pt = (st = L.value) == null ? void 0 : st.querySelector) == null ? void 0 : Pt.call(st, "#graph")) ?? document.getElementById("graph"));
      if (!ut) return;
      const ct = it(window).height();
      it(ut).width(it(window).width() - 60).height(ct > 800 || ct < 550 ? W.value === "graph" ? 360 : 400 : ct - 450);
    }
    function Jt() {
      const it = window.jQuery;
      (gt.value || W.value === "graph") && it("#grid").jqGrid("getGridParam", "width") !== it("#content-main").width() && (St(), clearTimeout(Lt), Lt = setTimeout(() => it("#grid").trigger("reloadGrid"), 200)), it("#grid").setGridWidth(it("#content-main").width());
    }
    return qi(() => {
      const it = window.jQuery;
      if (window.removeEventListener("resize", Jt), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const ut of window.pivotTooltipList)
          ut && typeof ut.dispose == "function" && ut.dispose();
        window.pivotTooltipList = [];
      }
      try {
        Jo(G, L.value);
      } catch {
      }
      G = null, Wo();
      try {
        it("#grid").data("jqGrid") && it("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (it, ut) => {
      const ct = kl("tooltip");
      return Qt(), Zt("div", {
        ref_key: "rootEl",
        ref: L
      }, [
        Dt("div", Id, [
          Dt("div", jd, [
            Dt("h1", Hd, [
              rn(je(P.value), 1),
              Dt("small", null, [
                ut[5] || (ut[5] = rn("  ", -1)),
                q.value.filterable && !gt.value ? (Qt(), Zt("span", Ud, [
                  ut[3] || (ut[3] = Dt("span", { id: "curfilter" }, null, -1)),
                  ut[4] || (ut[4] = rn("   ", -1)),
                  Dt("div", Gd, [
                    Dt("input", {
                      id: "addsearch",
                      class: "form-control",
                      placeholder: kt(Kt)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: At,
                      onKeydown: Wt
                    }, null, 40, Wd),
                    pe((Qt(), Zt("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: dt
                    }, [...ut[2] || (ut[2] = [
                      Dt("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [ct, kt(Kt)("Filter editor")]
                    ]),
                    pe((Qt(), Zt("span", Yd, [
                      Dt("span", { innerHTML: Ct.value }, null, 8, Vd)
                    ])), [
                      [ct, kt(ae)(kt(Kt)("Bookmark your favorite report configurations"))]
                    ])
                  ]),
                  pe((Qt(), Zt("div", Qd, [
                    Dt("div", null, [
                      Dt("i", {
                        id: "resetfilter",
                        onClick: j,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [ct, kt(ae)(kt(Kt)("clear filters"))]
                  ])
                ])) : we("", !0),
                ut[6] || (ut[6] = rn("   ", -1)),
                ut[7] || (ut[7] = Dt("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          Dt("div", Xd, [
            R.value ? (Qt(), Zt("h1", Zd, [
              pe((Qt(), Zt("a", {
                class: "ms-1",
                href: "/static/doc/" + R.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...ut[8] || (ut[8] = [
                Dt("span", { class: "fa fa-question" }, null, -1)
              ])], 8, Jd)), [
                [ct, kt(ae)(kt(Kt)("help"))]
              ])
            ])) : we("", !0)
          ])
        ]),
        Dt("div", Kd, [
          Dt("div", tp, [
            !h.meta.is_popup && q.value.editable && B.value.haschangeperm ? (Qt(), Zt(Wn, { key: 0 }, [
              pe((Qt(), Zt("span", ep, [
                Dt("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: at,
                  innerHTML: kt(ae)(kt(Kt)("Save"))
                }, null, 8, np)
              ])), [
                [ct, kt(ae)(kt(Kt)("save changes"))]
              ]),
              pe((Qt(), Zt("span", rp, [
                Dt("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: $t,
                  innerHTML: kt(ae)(kt(Kt)("Undo"))
                }, null, 8, ip)
              ])), [
                [ct, kt(ae)(kt(Kt)("undo changes"))]
              ])
            ], 64)) : we("", !0)
          ]),
          Dt("div", op, [
            q.value.hasTimeBuckets && !gt.value ? (Qt(), Zt("div", ap, [
              pe((Qt(), Zt("button", {
                "data-bs-placement": "top",
                class: pl(["btn", "btn-sm", "btn-primary", W.value === "table" ? "active" : ""]),
                type: "button",
                id: "gridmode",
                name: "mode",
                onClick: ut[0] || (ut[0] = (st) => yt("table"))
              }, [...ut[9] || (ut[9] = [
                Dt("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [ct, kt(ae)(kt(Kt)("display table"))]
              ]),
              pe((Qt(), Zt("button", {
                "data-bs-placement": "top",
                class: pl(["btn", "btn-sm", "btn-primary", W.value === "graph" ? "active" : ""]),
                type: "button",
                id: "graphmode",
                name: "mode",
                onClick: ut[1] || (ut[1] = (st) => yt("graph"))
              }, [...ut[10] || (ut[10] = [
                Dt("span", {
                  class: "fa fa-picture-o fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [ct, kt(ae)(kt(Kt)("display graph"))]
              ])
            ])) : we("", !0),
            q.value.hasTimeBuckets ? pe((Qt(), Zt("button", {
              key: 1,
              class: "btn btn-sm btn-primary",
              onClick: Ft,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...ut[11] || (ut[11] = [
              Dt("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [ct, kt(ae)(kt(Kt)("set time horizon"))]
            ]) : we("", !0),
            q.value.editable && B.value.haschangeperm ? pe((Qt(), Zt("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary",
              onClick: U,
              "data-bs-placement": "top"
            }, [...ut[12] || (ut[12] = [
              Dt("span", {
                id: "csvimport",
                class: "fa fa-arrow-up"
              }, null, -1)
            ])])), [
              [ct, kt(ae)(kt(Kt)("Import CSV or Excel file"))]
            ]) : we("", !0),
            pe((Qt(), Zt("button", {
              class: "btn btn-sm btn-primary",
              onClick: k,
              "data-bs-placement": "top"
            }, [...ut[13] || (ut[13] = [
              Dt("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [ct, kt(ae)(kt(Kt)("export as CSV or Excel file"))]
            ]),
            pe((Qt(), Zt("button", {
              class: "btn btn-sm btn-primary",
              onClick: z,
              "data-bs-placement": "top"
            }, [...ut[14] || (ut[14] = [
              Dt("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [ct, kt(ae)(kt(Kt)("customize"))]
            ])
          ])
        ]),
        gt.value ? (Qt(), Zt("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: A,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : we("", !0),
        ut[15] || (ut[15] = kf('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ], 512);
    };
  }
}, lp = {
  key: 0,
  class: "alert alert-warning m-2",
  role: "alert"
}, Sp = {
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
    const C = h, L = M, { el: A, renderer: q, error: B, mount: P, update: R, remount: W } = Ff({
      factory: (gt) => C.factory(gt),
      rendererOptions: () => C.rendererOptions,
      data: () => C.data,
      mountArgs: () => C.mountArgs,
      autoResize: C.autoResize,
      onMount: (gt) => {
        L("mounted", gt), L("ready", gt);
      },
      onUpdate: (gt) => L("updated", gt)
    });
    return Tr(B, (gt) => {
      gt && L("error", gt);
    }), u({ el: A, renderer: q, mount: P, update: R, remount: W }), (gt, G) => (Qt(), Zt("div", {
      ref_key: "el",
      ref: A,
      class: "d3-chart",
      style: Cl(h.style)
    }, [
      Sl(gt.$slots, "default"),
      kt(B) ? (Qt(), Zt("div", lp, je(kt(Kt)("Chart could not be rendered.")), 1)) : we("", !0)
    ], 4));
  }
}, up = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, cp = ["href"], zl = {
  __name: "NotFound",
  setup(h) {
    const u = zr(), M = _e(() => u.base);
    return (C, L) => (Qt(), Zt("div", up, [
      rn(je(kt(Kt)("Page not found:")) + " " + je(C.$route.path) + ". ", 1),
      Dt("a", {
        href: M.value + "/",
        class: "text-decoration-underline ms-2"
      }, je(kt(Kt)("Back to dashboard")), 9, cp)
    ]));
  }
}, fp = {
  key: 0,
  class: "text-center mt-5"
}, dp = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Cp = {
  __name: "GridReportView",
  setup(h) {
    const { meta: u, loading: M, error: C, isNotFound: L, reload: A, origin: q, search: B } = $l(["grid", "pegging"]);
    return (P, R) => (Qt(), Zt("div", null, [
      kt(M) ? (Qt(), Zt("div", fp, [...R[1] || (R[1] = [
        Dt("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : kt(L) ? (Qt(), Fi(zl, { key: 1 })) : kt(C) ? (Qt(), Zt("div", dp, [
        rn(je(kt(Kt)("Failed to load this report.")) + " ", 1),
        Dt("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: R[0] || (R[0] = Qo((...W) => kt(A) && kt(A)(...W), ["prevent"]))
        }, je(kt(Kt)("Retry")), 1)
      ])) : kt(u) ? (Qt(), Fi(zd, {
        key: 3,
        meta: kt(u),
        origin: kt(q),
        search: kt(B)
      }, null, 8, ["meta", "origin", "search"])) : we("", !0)
    ]));
  }
}, pp = {
  key: 0,
  class: "text-center mt-5"
}, hp = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Ap = {
  __name: "PivotReportView",
  setup(h) {
    const { meta: u, loading: M, error: C, isNotFound: L, reload: A, origin: q, search: B } = $l(["pivot"]);
    return (P, R) => (Qt(), Zt("div", null, [
      kt(M) ? (Qt(), Zt("div", pp, [...R[1] || (R[1] = [
        Dt("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : kt(L) ? (Qt(), Fi(zl, { key: 1 })) : kt(C) ? (Qt(), Zt("div", hp, [
        rn(je(kt(Kt)("Failed to load this report.")) + " ", 1),
        Dt("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: R[0] || (R[0] = Qo((...W) => kt(A) && kt(A)(...W), ["prevent"]))
        }, je(kt(Kt)("Retry")), 1)
      ])) : kt(u) ? (Qt(), Fi(sp, {
        key: 3,
        meta: kt(u),
        origin: kt(q),
        search: kt(B)
      }, null, 8, ["meta", "origin", "search"])) : we("", !0)
    ]));
  }
};
export {
  Sp as D3Chart,
  zd as FreppleGrid,
  sp as FrepplePivotGrid,
  Cp as GridReportView,
  zl as NotFound,
  yp as OP_MOUNT,
  wp as OP_MOUNTED,
  bp as OP_UNMOUNT,
  xp as OP_UNMOUNTED,
  Ap as PivotReportView,
  gl as THEME_BOOTSTRAP_ID,
  ml as THEME_FONTS_ID,
  An as apiFetch,
  hl as apiGet,
  $f as apiPost,
  vl as applyTheme,
  ae as capfirst,
  En as clearScopedSvgs,
  Lf as consumeEmbeddedBootstrap,
  Ae as d3,
  Df as fetchReportPreferences,
  Af as getCsrfToken,
  Ko as getEmbeddedBootstrap,
  vn as graph,
  vp as interpolate,
  cr as measureSingle,
  Yn as measureWidth,
  Li as publishPreferences,
  Mp as requestWidget,
  ur as resolveSingleElement,
  fr as resolveTargets,
  Kt as t,
  Ff as useD3Chart,
  qf as useReportMeta,
  $l as useReportScreen,
  zr as useSpaStore,
  kp as useWidgetSnippet
};
