import { defineStore as wf, storeToRefs as bf } from "pinia";
import { shallowRef as wi, onMounted as Po, nextTick as yr, watch as Kn, toValue as vi, onBeforeUnmount as xi, ref as xe, computed as se, resolveDirective as gl, openBlock as Ut, createElementBlock as Gt, createElementVNode as ut, createTextVNode as me, toDisplayString as oe, unref as at, withDirectives as ee, createCommentVNode as pe, Fragment as hn, renderList as ml, withModifiers as On, renderSlot as _l, normalizeStyle as vl, normalizeClass as il, createStaticVNode as xf, vModelText as yi, createBlock as bi } from "vue";
import { useRoute as Mf, useRouter as kf } from "vue-router";
function Sf() {
  const g = "csrftoken=", u = decodeURIComponent(document.cookie);
  for (let M of u.split(";"))
    if (M = M.trim(), M.indexOf(g) === 0) return M.substring(g.length);
  return "";
}
function Cf() {
  return "/data/login/?next=" + encodeURIComponent(location.pathname + location.search);
}
async function gn(g, u = {}, M = null) {
  const D = (M && M.prefix || "") + g, E = (u.method || "GET").toUpperCase(), T = { "X-Requested-With": "XMLHttpRequest", ...u.headers || {} };
  u.body && !T["Content-Type"] && typeof u.body == "string" && (T["Content-Type"] = "application/json"), E !== "GET" && E !== "HEAD" && E !== "OPTIONS" && (T["X-CSRFToken"] = Sf());
  const F = await fetch(D, {
    credentials: "same-origin",
    ...u,
    method: E,
    headers: T
  });
  if (F.status === 401)
    throw window.location.href = Cf(), new Error("Session expired");
  if (!F.ok) {
    const P = await F.text().catch(() => ""), Y = new Error(`Request failed (${F.status})`);
    throw Y.status = F.status, Y.detail = P, Y;
  }
  return (F.headers.get("content-type") || "").includes("application/json") ? F.json() : F.text();
}
function ol(g, u = null, M = {}) {
  return gn(g, { ...M, method: "GET" }, u);
}
function $f(g, u, M = null, z = {}) {
  return gn(
    g,
    {
      ...z,
      method: "POST",
      body: typeof u == "string" ? u : JSON.stringify(u)
    },
    M
  );
}
const al = "spa-theme-bootstrap", sl = "spa-theme-fonts";
function ll(g) {
  return `/static/${g.replace(/^\/+/, "")}`;
}
function ul(g) {
  if (!g || typeof document > "u") return;
  let u = document.getElementById(al);
  u || (u = document.createElement("link"), u.id = al, u.rel = "stylesheet", document.head.appendChild(u)), u.href = ll(`css/${g}/bootstrap.min.css`);
  let M = document.getElementById(sl);
  M || (M = document.createElement("link"), M.id = sl, M.rel = "stylesheet", document.head.appendChild(M)), M.href = ll(`css/${g}/fonts.css`);
}
const Ef = 10;
function Af() {
  const g = window.__SPA__ && window.__SPA__.breadcrumbs || [];
  return Array.isArray(g) ? g : [];
}
const Jn = wf("spa", {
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
    unreadMessages: 0,
    messages: [],
    breadcrumbs: Af(),
    loaded: !1,
    loading: !1,
    error: null
  }),
  getters: {
    themes: (g) => g.ui.themes || [],
    theme: (g) => g.ui.theme || "earth",
    language: (g) => g.ui.language || "en",
    isStaff: (g) => !!(g.user && g.user.is_staff),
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
          const u = g.base.endsWith("/") && g.base.length > 1 ? g.base.slice(0, -1) : g.base;
          this.prefix = u === "/" ? "" : u;
        }
        typeof g.menu_version < "u" && (this.menuVersion = g.menu_version), g.version && (this.ui = { ...this.ui, version: g.version });
      }
    },
    apply(g) {
      this.prefix = g.prefix || "", this.database = g.database || "default", this.user = g.user || {}, this.scenario = g.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...g.ui || {} }, this.menu = g.menu || [], this.menuVersion = g.menu_version || 0, this.webservice = g.webservice || this.webservice, this.horizon = g.horizon || this.horizon, this.unreadMessages = g.unread_messages || 0, this.messages = g.messages || [], ul(this.ui.theme);
    },
    async load() {
      this.loading = !0, this.error = null;
      try {
        const g = await gn("/spa/api/bootstrap/", {}, this);
        return this.apply(g), this.loaded = !0, g;
      } catch (g) {
        throw this.error = g, g;
      } finally {
        this.loading = !1;
      }
    },
    async refreshMenu() {
      try {
        const g = await gn("/spa/api/bootstrap/", {}, this);
        this.menu = g.menu || this.menu, this.menuVersion = g.menu_version || this.menuVersion, this.unreadMessages = g.unread_messages ?? this.unreadMessages;
      } catch (g) {
        console.warn("Failed to refresh the navigation menu", g);
      }
    },
    async refreshUnread() {
      try {
        const g = await gn("/inbox/", {}, this);
        g && typeof g.unread == "number" && (this.unreadMessages = g.unread);
      } catch {
      }
    },
    setTheme(g) {
      this.ui = { ...this.ui, theme: g }, ul(g);
    },
    pushCrumb(g, u) {
      if (!g) return;
      const M = g.charAt(0).toUpperCase() + g.slice(1), z = this.breadcrumbs.slice(), D = z.findIndex((E) => E.title.toLowerCase() === M.toLowerCase());
      if (D !== -1)
        z.splice(D, 1), z.push({ title: M, url: u });
      else
        for (z.push({ title: M, url: u }); z.length > Ef; ) z.shift();
      this.breadcrumbs = z;
    },
    setBreadcrumbs(g) {
      this.breadcrumbs = Array.isArray(g) ? g : [];
    },
    /**
     * Persist the time-bucket horizon for the current user (same endpoint
     * the legacy subtemplate_timebuckets.html posts to).
     */
    async saveHorizon(g) {
      const u = new URLSearchParams(g).toString();
      await gn(
        "/horizon/",
        {
          method: "POST",
          body: u,
          headers: { "Content-Type": "application/x-www-form-urlencoded" }
        },
        this
      ), this.horizon = { ...this.horizon, user: { ...this.horizon.user, ...g } };
    },
    async saveSettings(g) {
      return $f("/settings/", g, this);
    }
  }
});
function Ft(g) {
  return g ? typeof window < "u" && typeof window.gettext == "function" ? window.gettext(g) : g : "";
}
function qp(g, u) {
  return typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(g, u) : g;
}
function Zt(g) {
  return g ? g.charAt(0).toUpperCase() + g.slice(1) : "";
}
const Bp = "operationplan:mount-request", Ip = "operationplan:mounted", jp = "operationplan:unmount-request", Up = "operationplan:unmounted";
function Hp(g, u, M = {}, z = 8e3) {
  return new Promise((D, E) => {
    const T = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let F = null;
    function B(P) {
      const Y = P && P.detail ? P.detail : {};
      Y.requestId === T && (F && clearTimeout(F), document.removeEventListener(u, B), Y.ok ? D(Y) : E(new Error(Y.error || `operationplan widget ${g} failed`)));
    }
    document.addEventListener(u, B), F = setTimeout(() => {
      document.removeEventListener(u, B), E(new Error(`operationplan widget ${g} timed out`));
    }, z), document.dispatchEvent(new CustomEvent(g, { detail: { ...M, requestId: T } }));
  });
}
function zf(g) {
  return g && g.__esModule && Object.prototype.hasOwnProperty.call(g, "default") ? g.default : g;
}
var Ro = { exports: {} }, cl;
function Nf() {
  return cl || (cl = 1, (function(g) {
    (function() {
      var u = {
        version: "3.5.17"
      }, M = [].slice, z = function(t) {
        return M.call(t);
      }, D = this.document;
      function E(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function T(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (D)
        try {
          z(D.documentElement.childNodes)[0].nodeType;
        } catch {
          z = function(e) {
            for (var n = e.length, r = new Array(n); n--; ) r[n] = e[n];
            return r;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), D)
        try {
          D.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var F = this.Element.prototype, B = F.setAttribute, P = F.setAttributeNS, Y = this.CSSStyleDeclaration.prototype, vt = Y.setProperty;
          F.setAttribute = function(e, n) {
            B.call(this, e, n + "");
          }, F.setAttributeNS = function(e, n, r) {
            P.call(this, e, n, r + "");
          }, Y.setProperty = function(e, n, r) {
            vt.call(this, e, n + "", r);
          };
        }
      u.ascending = kt;
      function kt(t, e) {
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
      function xt(t) {
        return !isNaN(t);
      }
      u.sum = function(t, e) {
        var n = 0, r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) xt(i = +t[o]) && (n += i);
        else
          for (; ++o < r; ) xt(i = +e.call(t, t[o], o)) && (n += i);
        return n;
      }, u.mean = function(t, e) {
        var n = 0, r = t.length, i, o = -1, s = r;
        if (arguments.length === 1)
          for (; ++o < r; ) xt(i = Lt(t[o])) ? n += i : --s;
        else
          for (; ++o < r; ) xt(i = Lt(e.call(t, t[o], o))) ? n += i : --s;
        if (s) return n / s;
      }, u.quantile = function(t, e) {
        var n = (t.length - 1) * e + 1, r = Math.floor(n), i = +t[r - 1], o = n - r;
        return o ? i + o * (t[r] - i) : i;
      }, u.median = function(t, e) {
        var n = [], r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) xt(i = Lt(t[o])) && n.push(i);
        else
          for (; ++o < r; ) xt(i = Lt(e.call(t, t[o], o))) && n.push(i);
        if (n.length) return u.quantile(n.sort(kt), 0.5);
      }, u.variance = function(t, e) {
        var n = t.length, r = 0, i, o, s = 0, a = -1, l = 0;
        if (arguments.length === 1)
          for (; ++a < n; )
            xt(i = Lt(t[a])) && (o = i - r, r += o / ++l, s += o * (i - r));
        else
          for (; ++a < n; )
            xt(i = Lt(e.call(t, t[a], a))) && (o = i - r, r += o / ++l, s += o * (i - r));
        if (l > 1) return s / (l - 1);
      }, u.deviation = function() {
        var t = u.variance.apply(this, arguments);
        return t && Math.sqrt(t);
      };
      function St(t) {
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
      var wt = St(kt);
      u.bisectLeft = wt.left, u.bisect = u.bisectRight = wt.right, u.bisector = function(t) {
        return St(t.length === 1 ? function(e, n) {
          return kt(t(e), n);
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
      var Q = Math.abs;
      u.range = function(t, e, n) {
        if (arguments.length < 3 && (n = 1, arguments.length < 2 && (e = t, t = 0)), (e - t) / n === 1 / 0) throw new Error("infinite range");
        var r = [], i = X(Q(n)), o = -1, s;
        if (t *= i, e *= i, n *= i, n < 0) for (; (s = t + n * ++o) > e; ) r.push(s / i);
        else for (; (s = t + n * ++o) < e; ) r.push(s / i);
        return r;
      };
      function X(t) {
        for (var e = 1; t * e % 1; ) e *= 10;
        return e;
      }
      function K(t, e) {
        for (var n in e)
          Object.defineProperty(t.prototype, n, {
            value: e[n],
            enumerable: !1
          });
      }
      u.map = function(t, e) {
        var n = new _t();
        if (t instanceof _t)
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
      function _t() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var tt = "__proto__", Rt = "\0";
      K(_t, {
        has: L,
        get: function(t) {
          return this._[Ot(t)];
        },
        set: function(t, e) {
          return this._[Ot(t)] = e;
        },
        remove: V,
        keys: G,
        values: function() {
          var t = [];
          for (var e in this._) t.push(this._[e]);
          return t;
        },
        entries: function() {
          var t = [];
          for (var e in this._) t.push({
            key: S(e),
            value: this._[e]
          });
          return t;
        },
        size: bt,
        empty: At,
        forEach: function(t) {
          for (var e in this._) t.call(this, S(e), this._[e]);
        }
      });
      function Ot(t) {
        return (t += "") === tt || t[0] === Rt ? Rt + t : t;
      }
      function S(t) {
        return (t += "")[0] === Rt ? t.slice(1) : t;
      }
      function L(t) {
        return Ot(t) in this._;
      }
      function V(t) {
        return (t = Ot(t)) in this._ && delete this._[t];
      }
      function G() {
        var t = [];
        for (var e in this._) t.push(S(e));
        return t;
      }
      function bt() {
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
          for (var f = -1, d = l.length, p = e[c++], _, b, h, m = new _t(), v; ++f < d; )
            (v = m.get(_ = p(b = l[f]))) ? v.push(b) : m.set(_, [b]);
          return a ? (b = a(), h = function(x, y) {
            b.set(x, o(a, y, c));
          }) : (b = {}, h = function(x, y) {
            b[x] = o(a, y, c);
          }), m.forEach(h), b;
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
        var e = new jt();
        if (t) for (var n = 0, r = t.length; n < r; ++n) e.add(t[n]);
        return e;
      };
      function jt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      K(jt, {
        has: L,
        add: function(t) {
          return this._[Ot(t += "")] = !0, t;
        },
        remove: V,
        values: G,
        size: bt,
        empty: At,
        forEach: function(t) {
          for (var e in this._) t.call(this, S(e));
        }
      }), u.behavior = {};
      function Ct(t) {
        return t;
      }
      u.rebind = function(t, e) {
        for (var n = 1, r = arguments.length, i; ++n < r; ) t[i = arguments[n]] = Yt(t, e, e[i]);
        return t;
      };
      function Yt(t, e, n) {
        return function() {
          var r = n.apply(e, arguments);
          return r === e ? t : r;
        };
      }
      function rt(t, e) {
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
        var e = [], n = new _t();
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
      function It() {
        u.event.preventDefault();
      }
      function Vt() {
        for (var t = u.event, e; e = t.sourceEvent; ) t = e;
        return t;
      }
      function Dt(t) {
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
        return t.replace(et, "\\$&");
      };
      var et = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, mt = {}.__proto__ ? function(t, e) {
        t.__proto__ = e;
      } : function(t, e) {
        for (var n in e) t[n] = e[n];
      };
      function dt(t) {
        return mt(t, k), t;
      }
      var $ = function(t, e) {
        return e.querySelector(t);
      }, H = function(t, e) {
        return e.querySelectorAll(t);
      }, O = function(t, e) {
        var n = t.matches || t[rt(t, "matchesSelector")];
        return O = function(r, i) {
          return n.call(r, i);
        }, O(t, e);
      };
      typeof Sizzle == "function" && ($ = function(t, e) {
        return Sizzle(t, e)[0] || null;
      }, H = Sizzle, O = Sizzle.matchesSelector), u.selection = function() {
        return u.select(D.documentElement);
      };
      var k = u.selection.prototype = [];
      k.select = function(t) {
        var e = [], n, r, i, o;
        t = pt(t);
        for (var s = -1, a = this.length; ++s < a; ) {
          e.push(n = []), n.parentNode = (i = this[s]).parentNode;
          for (var l = -1, c = i.length; ++l < c; )
            (o = i[l]) ? (n.push(r = t.call(o, o.__data__, l, s)), r && "__data__" in o && (r.__data__ = o.__data__)) : n.push(null);
        }
        return dt(e);
      };
      function pt(t) {
        return typeof t == "function" ? t : function() {
          return $(t, this);
        };
      }
      k.selectAll = function(t) {
        var e = [], n, r;
        t = I(t);
        for (var i = -1, o = this.length; ++i < o; )
          for (var s = this[i], a = -1, l = s.length; ++a < l; )
            (r = s[a]) && (e.push(n = z(t.call(r, r.__data__, a, i))), n.parentNode = r);
        return dt(e);
      };
      function I(t) {
        return typeof t == "function" ? t : function() {
          return H(t, this);
        };
      }
      var q = "http://www.w3.org/1999/xhtml", $t = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: q,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      u.ns = {
        prefix: $t,
        qualify: function(t) {
          var e = t.indexOf(":"), n = t;
          return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), $t.hasOwnProperty(n) ? {
            space: $t[n],
            local: t
          } : t;
        }
      }, k.attr = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node();
            return t = u.ns.qualify(t), t.local ? n.getAttributeNS(t.space, t.local) : n.getAttribute(t);
          }
          for (e in t) this.each(it(e, t[e]));
          return this;
        }
        return this.each(it(t, e));
      };
      function it(t, e) {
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
      function Tt(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      k.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node(), r = (t = qt(t)).length, i = -1;
            if (e = n.classList) {
              for (; ++i < r; ) if (!e.contains(t[i])) return !1;
            } else
              for (e = n.getAttribute("class"); ++i < r; ) if (!yt(t[i]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(Jt(e, t[e]));
          return this;
        }
        return this.each(Jt(t, e));
      };
      function yt(t) {
        return new RegExp("(?:^|\\s+)" + u.requote(t) + "(?:\\s+|$)", "g");
      }
      function qt(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function Jt(t, e) {
        t = qt(t).map(ve);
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
        var e = yt(t);
        return function(n, r) {
          if (i = n.classList) return r ? i.add(t) : i.remove(t);
          var i = n.getAttribute("class") || "";
          r ? (e.lastIndex = 0, e.test(i) || n.setAttribute("class", Tt(i + " " + t))) : n.setAttribute("class", Tt(i.replace(e, " ")));
        };
      }
      k.style = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = "");
            for (n in t) this.each(ce(n, t[n], e));
            return this;
          }
          if (r < 2) {
            var i = this.node();
            return T(i).getComputedStyle(i, null).getPropertyValue(t);
          }
          n = "";
        }
        return this.each(ce(t, e, n));
      };
      function ce(t, e, n) {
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
      k.property = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (e in t) this.each(Ne(e, t[e]));
          return this;
        }
        return this.each(Ne(t, e));
      };
      function Ne(t, e) {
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
      k.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.textContent = e ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, k.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.innerHTML = e ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, k.append = function(t) {
        return t = ht(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function ht(t) {
        function e() {
          var r = this.ownerDocument, i = this.namespaceURI;
          return i === q && r.documentElement.namespaceURI === q ? r.createElement(t) : r.createElementNS(i, t);
        }
        function n() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = u.ns.qualify(t)).local ? n : e;
      }
      k.insert = function(t, e) {
        return t = ht(t), e = pt(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, k.remove = function() {
        return this.each(ne);
      };
      function ne() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      k.data = function(t, e) {
        var n = -1, r = this.length, i, o;
        if (!arguments.length) {
          for (t = new Array(r = (i = this[0]).length); ++n < r; )
            (o = i[n]) && (t[n] = o.__data__);
          return t;
        }
        function s(f, d) {
          var p, _ = f.length, b = d.length, h = Math.min(_, b), m = new Array(b), v = new Array(b), x = new Array(_), y, w;
          if (e) {
            var R = new _t(), N = new Array(_), A;
            for (p = -1; ++p < _; )
              (y = f[p]) && (R.has(A = e.call(y, y.__data__, p)) ? x[p] = y : R.set(A, y), N[p] = A);
            for (p = -1; ++p < b; )
              (y = R.get(A = e.call(d, w = d[p], p))) ? y !== !0 && (m[p] = y, y.__data__ = w) : v[p] = fe(w), R.set(A, !0);
            for (p = -1; ++p < _; )
              p in N && R.get(N[p]) !== !0 && (x[p] = f[p]);
          } else {
            for (p = -1; ++p < h; )
              y = f[p], w = d[p], y ? (y.__data__ = w, m[p] = y) : v[p] = fe(w);
            for (; p < b; ++p)
              v[p] = fe(d[p]);
            for (; p < _; ++p)
              x[p] = f[p];
          }
          v.update = m, v.parentNode = m.parentNode = x.parentNode = f.parentNode, a.push(v), l.push(m), c.push(x);
        }
        var a = he([]), l = dt([]), c = dt([]);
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
      function fe(t) {
        return {
          __data__: t
        };
      }
      k.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, k.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = We(t));
        for (var o = 0, s = this.length; o < s; o++) {
          e.push(n = []), n.parentNode = (r = this[o]).parentNode;
          for (var a = 0, l = r.length; a < l; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return dt(e);
      };
      function We(t) {
        return function() {
          return O(this, t);
        };
      }
      k.order = function() {
        for (var t = -1, e = this.length; ++t < e; )
          for (var n = this[t], r = n.length - 1, i = n[r], o; --r >= 0; )
            (o = n[r]) && (i && i !== o.nextSibling && i.parentNode.insertBefore(o, i), i = o);
        return this;
      }, k.sort = function(t) {
        t = Te.apply(this, arguments);
        for (var e = -1, n = this.length; ++e < n; ) this[e].sort(t);
        return this.order();
      };
      function Te(t) {
        return arguments.length || (t = kt), function(e, n) {
          return e && n ? t(e.__data__, n.__data__) : !e - !n;
        };
      }
      k.each = function(t) {
        return Re(this, function(e, n, r) {
          t.call(e, e.__data__, n, r);
        });
      };
      function Re(t, e) {
        for (var n = 0, r = t.length; n < r; n++)
          for (var i = t[n], o = 0, s = i.length, a; o < s; o++)
            (a = i[o]) && e(a, o, n);
        return t;
      }
      k.call = function(t) {
        var e = z(arguments);
        return t.apply(e[0] = this, e), this;
      }, k.empty = function() {
        return !this.node();
      }, k.node = function() {
        for (var t = 0, e = this.length; t < e; t++)
          for (var n = this[t], r = 0, i = n.length; r < i; r++) {
            var o = n[r];
            if (o) return o;
          }
        return null;
      }, k.size = function() {
        var t = 0;
        return Re(this, function() {
          ++t;
        }), t;
      };
      function he(t) {
        return mt(t, te), t;
      }
      var te = [];
      u.selection.enter = he, u.selection.enter.prototype = te, te.append = k.append, te.empty = k.empty, te.node = k.node, te.call = k.call, te.size = k.size, te.select = function(t) {
        for (var e = [], n, r, i, o, s, a = -1, l = this.length; ++a < l; ) {
          i = (o = this[a]).update, e.push(n = []), n.parentNode = o.parentNode;
          for (var c = -1, f = o.length; ++c < f; )
            (s = o[c]) ? (n.push(i[c] = r = t.call(o.parentNode, s.__data__, c, a)), r.__data__ = s.__data__) : n.push(null);
        }
        return dt(e);
      }, te.insert = function(t, e) {
        return arguments.length < 2 && (e = ge(this)), k.insert.call(this, t, e);
      };
      function ge(t) {
        var e, n;
        return function(r, i, o) {
          var s = t[o].update, a = s.length, l;
          for (o != n && (n = o, e = 0), i >= e && (e = i + 1); !(l = s[e]) && ++e < a; ) ;
          return l;
        };
      }
      u.select = function(t) {
        var e;
        return typeof t == "string" ? (e = [$(t, D)], e.parentNode = D.documentElement) : (e = [t], e.parentNode = E(t)), dt([e]);
      }, u.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = z(H(t, D)), e.parentNode = D.documentElement) : (e = z(t), e.parentNode = null), dt([e]);
      }, k.on = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = !1);
            for (n in t) this.each(Fn(n, t[n], e));
            return this;
          }
          if (r < 2) return (r = this.node()["__on" + t]) && r._;
          n = !1;
        }
        return this.each(Fn(t, e, n));
      };
      function Fn(t, e, n) {
        var r = "__on" + t, i = t.indexOf("."), o = Ve;
        i > 0 && (t = t.slice(0, i));
        var s = Ln.get(t);
        s && (t = s, o = rr);
        function a() {
          var f = this[r];
          f && (this.removeEventListener(t, f, f.$), delete this[r]);
        }
        function l() {
          var f = o(e, z(arguments));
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
      var Ln = u.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      D && Ln.forEach(function(t) {
        "on" + t in D && Ln.remove(t);
      });
      function Ve(t, e) {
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
      function rr(t, e) {
        var n = Ve(t, e);
        return function(r) {
          var i = this, o = r.relatedTarget;
          (!o || o !== i && !(o.compareDocumentPosition(i) & 8)) && n.call(i, r);
        };
      }
      var vn, Cl = 0;
      function wr(t) {
        var e = ".dragsuppress-" + ++Cl, n = "click" + e, r = u.select(T(t)).on("touchmove" + e, It).on("dragstart" + e, It).on("selectstart" + e, It);
        if (vn == null && (vn = "onselectstart" in t ? !1 : rt(t.style, "userSelect")), vn) {
          var i = E(t).style, o = i[vn];
          i[vn] = "none";
        }
        return function(s) {
          if (r.on(e, null), vn && (i[vn] = o), s) {
            var a = function() {
              r.on(n, null);
            };
            r.on(n, function() {
              It(), a();
            }, !0), setTimeout(a, 0);
          }
        };
      }
      u.mouse = function(t) {
        return ki(t, Vt());
      };
      var Mi = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function ki(t, e) {
        e.changedTouches && (e = e.changedTouches[0]);
        var n = t.ownerSVGElement || t;
        if (n.createSVGPoint) {
          var r = n.createSVGPoint();
          if (Mi < 0) {
            var i = T(t);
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
              Mi = !(o.f || o.e), n.remove();
            }
          }
          return Mi ? (r.x = e.pageX, r.y = e.pageY) : (r.x = e.clientX, r.y = e.clientY), r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
        }
        var s = t.getBoundingClientRect();
        return [e.clientX - s.left - t.clientLeft, e.clientY - s.top - t.clientTop];
      }
      u.touch = function(t, e, n) {
        if (arguments.length < 3 && (n = e, e = Vt().changedTouches), e) {
          for (var r = 0, i = e.length, o; r < i; ++r)
            if ((o = e[r]).identifier === n)
              return ki(t, o);
        }
      }, u.behavior.drag = function() {
        var t = Dt(i, "drag", "dragstart", "dragend"), e = null, n = o(ft, u.mouse, T, "mousemove", "mouseup"), r = o($l, u.touch, Ct, "touchmove", "touchend");
        function i() {
          this.on("mousedown.drag", n).on("touchstart.drag", r);
        }
        function o(s, a, l, c, f) {
          return function() {
            var d = this, p = u.event.target.correspondingElement || u.event.target, _ = d.parentNode, b = t.of(d, arguments), h = 0, m = s(), v = ".drag" + (m == null ? "" : "-" + m), x, y = u.select(l(p)).on(c + v, N).on(f + v, A), w = wr(p), R = a(_, m);
            e ? (x = e.apply(d, arguments), x = [x.x - R[0], x.y - R[1]]) : x = [0, 0], b({
              type: "dragstart"
            });
            function N() {
              var C = a(_, m), W, J;
              C && (W = C[0] - R[0], J = C[1] - R[1], h |= W | J, R = C, b({
                type: "drag",
                x: C[0] + x[0],
                y: C[1] + x[1],
                dx: W,
                dy: J
              }));
            }
            function A() {
              a(_, m) && (y.on(c + v, null).on(f + v, null), w(h), b({
                type: "dragend"
              }));
            }
          };
        }
        return i.origin = function(s) {
          return arguments.length ? (e = s, i) : e;
        }, u.rebind(i, t, "on");
      };
      function $l() {
        return u.event.changedTouches[0].identifier;
      }
      u.touches = function(t, e) {
        return arguments.length < 2 && (e = Vt().touches), e ? z(e).map(function(n) {
          var r = ki(t, n);
          return r.identifier = n.identifier, r;
        }) : [];
      };
      var Et = 1e-6, br = Et * Et, Qt = Math.PI, Oe = 2 * Qt, El = Oe - Et, le = Qt / 2, Wt = Qt / 180, ae = 180 / Qt;
      function Bo(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function Si(t, e, n) {
        return (e[0] - t[0]) * (n[1] - t[1]) - (e[1] - t[1]) * (n[0] - t[0]);
      }
      function Io(t) {
        return t > 1 ? 0 : t < -1 ? Qt : Math.acos(t);
      }
      function an(t) {
        return t > 1 ? le : t < -1 ? -le : Math.asin(t);
      }
      function Al(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function jo(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function zl(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function Uo(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var ir = Math.SQRT2, Ci = 2, Ho = 4;
      u.interpolateZoom = function(t, e) {
        var n = t[0], r = t[1], i = t[2], o = e[0], s = e[1], a = e[2], l = o - n, c = s - r, f = l * l + c * c, d, p;
        if (f < br)
          p = Math.log(a / i) / ir, d = function(x) {
            return [n + x * l, r + x * c, i * Math.exp(ir * x * p)];
          };
        else {
          var _ = Math.sqrt(f), b = (a * a - i * i + Ho * f) / (2 * i * Ci * _), h = (a * a - i * i - Ho * f) / (2 * a * Ci * _), m = Math.log(Math.sqrt(b * b + 1) - b), v = Math.log(Math.sqrt(h * h + 1) - h);
          p = (v - m) / ir, d = function(x) {
            var y = x * p, w = jo(m), R = i / (Ci * _) * (w * zl(ir * y + m) - Al(m));
            return [n + R * l, r + R * c, i * w / jo(ir * y + m)];
          };
        }
        return d.duration = p * 1e3, d;
      }, u.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, r, i = [960, 500], o = Go, s = 250, a = 0, l = "mousedown.zoom", c = "mousemove.zoom", f = "mouseup.zoom", d, p = "touchstart.zoom", _, b = Dt(y, "zoomstart", "zoom", "zoomend"), h, m, v, x;
        $i || ($i = "onwheel" in D ? (xr = function() {
          return -u.event.deltaY * (u.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in D ? (xr = function() {
          return u.event.wheelDelta;
        }, "mousewheel") : (xr = function() {
          return -u.event.detail;
        }, "MozMousePixelScroll"));
        function y(U) {
          U.on(l, gt).on($i + ".zoom", Z).on("dblclick.zoom", ot).on(p, j);
        }
        y.event = function(U) {
          U.each(function() {
            var nt = b.of(this, arguments), zt = t;
            En ? u.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, J(nt);
            }).tween("zoom:zoom", function() {
              var Ht = i[0], Xt = i[1], Kt = n ? n[0] : Ht / 2, ie = n ? n[1] : Xt / 2, Me = u.interpolateZoom([(Kt - t.x) / t.k, (ie - t.y) / t.k, Ht / t.k], [(Kt - zt.x) / zt.k, (ie - zt.y) / zt.k, Ht / zt.k]);
              return function($e) {
                var ke = Me($e), Ae = Ht / ke[2];
                this.__chart__ = t = {
                  x: Kt - ke[0] * Ae,
                  y: ie - ke[1] * Ae,
                  k: Ae
                }, Mt(nt);
              };
            }).each("interrupt.zoom", function() {
              lt(nt);
            }).each("end.zoom", function() {
              lt(nt);
            }) : (this.__chart__ = t, J(nt), Mt(nt), lt(nt));
          });
        }, y.translate = function(U) {
          return arguments.length ? (t = {
            x: +U[0],
            y: +U[1],
            k: t.k
          }, W(), y) : [t.x, t.y];
        }, y.scale = function(U) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, N(+U), W(), y) : t.k;
        }, y.scaleExtent = function(U) {
          return arguments.length ? (o = U == null ? Go : [+U[0], +U[1]], y) : o;
        }, y.center = function(U) {
          return arguments.length ? (r = U && [+U[0], +U[1]], y) : r;
        }, y.size = function(U) {
          return arguments.length ? (i = U && [+U[0], +U[1]], y) : i;
        }, y.duration = function(U) {
          return arguments.length ? (s = +U, y) : s;
        }, y.x = function(U) {
          return arguments.length ? (m = U, h = U.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, y) : m;
        }, y.y = function(U) {
          return arguments.length ? (x = U, v = U.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, y) : x;
        };
        function w(U) {
          return [(U[0] - t.x) / t.k, (U[1] - t.y) / t.k];
        }
        function R(U) {
          return [U[0] * t.k + t.x, U[1] * t.k + t.y];
        }
        function N(U) {
          t.k = Math.max(o[0], Math.min(o[1], U));
        }
        function A(U, nt) {
          nt = R(nt), t.x += U[0] - nt[0], t.y += U[1] - nt[1];
        }
        function C(U, nt, zt, Ht) {
          U.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, N(Math.pow(2, Ht)), A(n = nt, zt), U = u.select(U), s > 0 && (U = U.transition().duration(s)), U.call(y.event);
        }
        function W() {
          m && m.domain(h.range().map(function(U) {
            return (U - t.x) / t.k;
          }).map(h.invert)), x && x.domain(v.range().map(function(U) {
            return (U - t.y) / t.k;
          }).map(v.invert));
        }
        function J(U) {
          a++ || U({
            type: "zoomstart"
          });
        }
        function Mt(U) {
          W(), U({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function lt(U) {
          --a || (U({
            type: "zoomend"
          }), n = null);
        }
        function gt() {
          var U = this, nt = b.of(U, arguments), zt = 0, Ht = u.select(T(U)).on(c, ie).on(f, Me), Xt = w(u.mouse(U)), Kt = wr(U);
          pi.call(U), J(nt);
          function ie() {
            zt = 1, A(u.mouse(U), Xt), Mt(nt);
          }
          function Me() {
            Ht.on(c, null).on(f, null), Kt(zt), lt(nt);
          }
        }
        function j() {
          var U = this, nt = b.of(U, arguments), zt = {}, Ht = 0, Xt, Kt = ".zoom-" + u.event.changedTouches[0].identifier, ie = "touchmove" + Kt, Me = "touchend" + Kt, $e = [], ke = u.select(U), Ae = wr(U);
          ze(), J(nt), ke.on(l, null).on(p, ze);
          function we() {
            var Ge = u.touches(U);
            return Xt = t.k, Ge.forEach(function(_e) {
              _e.identifier in zt && (zt[_e.identifier] = w(_e));
            }), Ge;
          }
          function ze() {
            var Ge = u.event.target;
            u.select(Ge).on(ie, zn).on(Me, yf), $e.push(Ge);
            for (var _e = u.event.changedTouches, Le = 0, Ke = _e.length; Le < Ke; ++Le)
              zt[_e[Le].identifier] = null;
            var De = we(), Zn = Date.now();
            if (De.length === 1) {
              if (Zn - _ < 500) {
                var Nn = De[0];
                C(U, Nn, zt[Nn.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), It();
              }
              _ = Zn;
            } else if (De.length > 1) {
              var Nn = De[0], pn = De[1], _i = Nn[0] - pn[0], rl = Nn[1] - pn[1];
              Ht = _i * _i + rl * rl;
            }
          }
          function zn() {
            var Ge = u.touches(U), _e, Le, Ke, De;
            pi.call(U);
            for (var Zn = 0, Nn = Ge.length; Zn < Nn; ++Zn, De = null)
              if (Ke = Ge[Zn], De = zt[Ke.identifier]) {
                if (Le) break;
                _e = Ke, Le = De;
              }
            if (De) {
              var pn = (pn = Ke[0] - _e[0]) * pn + (pn = Ke[1] - _e[1]) * pn, _i = Ht && Math.sqrt(pn / Ht);
              _e = [(_e[0] + Ke[0]) / 2, (_e[1] + Ke[1]) / 2], Le = [(Le[0] + De[0]) / 2, (Le[1] + De[1]) / 2], N(_i * Xt);
            }
            _ = null, A(_e, Le), Mt(nt);
          }
          function yf() {
            if (u.event.touches.length) {
              for (var Ge = u.event.changedTouches, _e = 0, Le = Ge.length; _e < Le; ++_e)
                delete zt[Ge[_e].identifier];
              for (var Ke in zt)
                return void we();
            }
            u.selectAll($e).on(Kt, null), ke.on(l, gt).on(p, j), Ae(), lt(nt);
          }
        }
        function Z() {
          var U = b.of(this, arguments);
          d ? clearTimeout(d) : (pi.call(this), e = w(n = r || u.mouse(this)), J(U)), d = setTimeout(function() {
            d = null, lt(U);
          }, 50), It(), N(Math.pow(2, xr() * 2e-3) * t.k), A(n, e), Mt(U);
        }
        function ot() {
          var U = u.mouse(this), nt = Math.log(t.k) / Math.LN2;
          C(this, U, w(U), u.event.shiftKey ? Math.ceil(nt) - 1 : Math.floor(nt) + 1);
        }
        return u.rebind(y, b, "on");
      };
      var Go = [0, 1 / 0], xr, $i;
      u.color = yn;
      function yn() {
      }
      yn.prototype.toString = function() {
        return this.rgb() + "";
      }, u.hsl = Qe;
      function Qe(t, e, n) {
        return this instanceof Qe ? (this.h = +t, this.s = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof Qe ? new Qe(t.h, t.s, t.l) : Ko("" + t, Jo, Qe) : new Qe(t, e, n);
      }
      var Ei = Qe.prototype = new yn();
      Ei.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Qe(this.h, this.s, this.l / t);
      }, Ei.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Qe(this.h, this.s, t * this.l);
      }, Ei.rgb = function() {
        return Ai(this.h, this.s, this.l);
      };
      function Ai(t, e, n) {
        var r, i;
        t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, e = isNaN(e) || e < 0 ? 0 : e > 1 ? 1 : e, n = n < 0 ? 0 : n > 1 ? 1 : n, i = n <= 0.5 ? n * (1 + e) : n + e - n * e, r = 2 * n - i;
        function o(a) {
          return a > 360 ? a -= 360 : a < 0 && (a += 360), a < 60 ? r + (i - r) * a / 60 : a < 180 ? i : a < 240 ? r + (i - r) * (240 - a) / 60 : r;
        }
        function s(a) {
          return Math.round(o(a) * 255);
        }
        return new Ee(s(t + 120), s(t), s(t - 120));
      }
      u.hcl = Be;
      function Be(t, e, n) {
        return this instanceof Be ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof Be ? new Be(t.h, t.c, t.l) : t instanceof Ie ? Xo(t.l, t.a, t.b) : Xo((t = ta((t = u.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new Be(t, e, n);
      }
      var zi = Be.prototype = new yn();
      zi.brighter = function(t) {
        return new Be(this.h, this.c, Math.min(100, this.l + Mr * (arguments.length ? t : 1)));
      }, zi.darker = function(t) {
        return new Be(this.h, this.c, Math.max(0, this.l - Mr * (arguments.length ? t : 1)));
      }, zi.rgb = function() {
        return Ni(this.h, this.c, this.l).rgb();
      };
      function Ni(t, e, n) {
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new Ie(n, Math.cos(t *= Wt) * e, Math.sin(t) * e);
      }
      u.lab = Ie;
      function Ie(t, e, n) {
        return this instanceof Ie ? (this.l = +t, this.a = +e, void (this.b = +n)) : arguments.length < 2 ? t instanceof Ie ? new Ie(t.l, t.a, t.b) : t instanceof Be ? Ni(t.h, t.c, t.l) : ta((t = Ee(t)).r, t.g, t.b) : new Ie(t, e, n);
      }
      var Mr = 18, Yo = 0.95047, Wo = 1, Vo = 1.08883, Ti = Ie.prototype = new yn();
      Ti.brighter = function(t) {
        return new Ie(Math.min(100, this.l + Mr * (arguments.length ? t : 1)), this.a, this.b);
      }, Ti.darker = function(t) {
        return new Ie(Math.max(0, this.l - Mr * (arguments.length ? t : 1)), this.a, this.b);
      }, Ti.rgb = function() {
        return Qo(this.l, this.a, this.b);
      };
      function Qo(t, e, n) {
        var r = (t + 16) / 116, i = r + e / 500, o = r - n / 200;
        return i = Ri(i) * Yo, r = Ri(r) * Wo, o = Ri(o) * Vo, new Ee(Pi(3.2404542 * i - 1.5371385 * r - 0.4985314 * o), Pi(-0.969266 * i + 1.8760108 * r + 0.041556 * o), Pi(0.0556434 * i - 0.2040259 * r + 1.0572252 * o));
      }
      function Xo(t, e, n) {
        return t > 0 ? new Be(Math.atan2(n, e) * ae, Math.sqrt(e * e + n * n), t) : new Be(NaN, NaN, t);
      }
      function Ri(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function Oi(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function Pi(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      u.rgb = Ee;
      function Ee(t, e, n) {
        return this instanceof Ee ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~n)) : arguments.length < 2 ? t instanceof Ee ? new Ee(t.r, t.g, t.b) : Ko("" + t, Ee, Ai) : new Ee(t, e, n);
      }
      function Zo(t) {
        return new Ee(t >> 16, t >> 8 & 255, t & 255);
      }
      function kr(t) {
        return Zo(t) + "";
      }
      var Sr = Ee.prototype = new yn();
      Sr.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, n = this.g, r = this.b, i = 30;
        return !e && !n && !r ? new Ee(i, i, i) : (e && e < i && (e = i), n && n < i && (n = i), r && r < i && (r = i), new Ee(Math.min(255, e / t), Math.min(255, n / t), Math.min(255, r / t)));
      }, Sr.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Ee(t * this.r, t * this.g, t * this.b);
      }, Sr.hsl = function() {
        return Jo(this.r, this.g, this.b);
      }, Sr.toString = function() {
        return "#" + Dn(this.r) + Dn(this.g) + Dn(this.b);
      };
      function Dn(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function Ko(t, e, n) {
        var r = 0, i = 0, o = 0, s, a, l;
        if (s = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), s)
          switch (a = s[2].split(","), s[1]) {
            case "hsl":
              return n(parseFloat(a[0]), parseFloat(a[1]) / 100, parseFloat(a[2]) / 100);
            case "rgb":
              return e(Li(a[0]), Li(a[1]), Li(a[2]));
          }
        return (l = Cr.get(t)) ? e(l.r, l.g, l.b) : (t != null && t.charAt(0) === "#" && !isNaN(l = parseInt(t.slice(1), 16)) && (t.length === 4 ? (r = (l & 3840) >> 4, r = r >> 4 | r, i = l & 240, i = i >> 4 | i, o = l & 15, o = o << 4 | o) : t.length === 7 && (r = (l & 16711680) >> 16, i = (l & 65280) >> 8, o = l & 255)), e(r, i, o));
      }
      function Jo(t, e, n) {
        var r = Math.min(t /= 255, e /= 255, n /= 255), i = Math.max(t, e, n), o = i - r, s, a, l = (i + r) / 2;
        return o ? (a = l < 0.5 ? o / (i + r) : o / (2 - i - r), t == i ? s = (e - n) / o + (e < n ? 6 : 0) : e == i ? s = (n - t) / o + 2 : s = (t - e) / o + 4, s *= 60) : (s = NaN, a = l > 0 && l < 1 ? 0 : s), new Qe(s, a, l);
      }
      function ta(t, e, n) {
        t = Fi(t), e = Fi(e), n = Fi(n);
        var r = Oi((0.4124564 * t + 0.3575761 * e + 0.1804375 * n) / Yo), i = Oi((0.2126729 * t + 0.7151522 * e + 0.072175 * n) / Wo), o = Oi((0.0193339 * t + 0.119192 * e + 0.9503041 * n) / Vo);
        return Ie(116 * i - 16, 500 * (r - i), 200 * (i - o));
      }
      function Fi(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function Li(t) {
        var e = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(e * 2.55) : e;
      }
      var Cr = u.map({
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
      Cr.forEach(function(t, e) {
        Cr.set(t, Zo(e));
      });
      function re(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      u.functor = re, u.xhr = Di(Ct);
      function Di(t) {
        return function(e, n, r) {
          return arguments.length === 2 && typeof n == "function" && (r = n, n = null), $r(e, n, t, r);
        };
      }
      function $r(t, e, n, r) {
        var i = {}, o = u.dispatch("beforesend", "progress", "load", "error"), s = {}, a = new XMLHttpRequest(), l = null;
        this.XDomainRequest && !("withCredentials" in a) && /^(http(s)?:)?\/\//.test(t) && (a = new XDomainRequest()), "onload" in a ? a.onload = a.onerror = c : a.onreadystatechange = function() {
          a.readyState > 3 && c();
        };
        function c() {
          var f = a.status, d;
          if (!f && Tl(a) || f >= 200 && f < 300 || f === 304) {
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
            return i.send.apply(i, [f].concat(z(arguments)));
          };
        }), i.send = function(f, d, p) {
          if (arguments.length === 2 && typeof d == "function" && (p = d, d = null), a.open(f, t, !0), e != null && !("accept" in s) && (s.accept = e + ",*/*"), a.setRequestHeader) for (var _ in s) a.setRequestHeader(_, s[_]);
          return e != null && a.overrideMimeType && a.overrideMimeType(e), l != null && (a.responseType = l), p != null && i.on("error", p).on("load", function(b) {
            p(null, b);
          }), o.beforesend.call(i, a), a.send(d ?? null), i;
        }, i.abort = function() {
          return a.abort(), i;
        }, u.rebind(i, o, "on"), r == null ? i : i.get(Nl(r));
      }
      function Nl(t) {
        return t.length === 1 ? function(e, n) {
          t(e == null ? n : null);
        } : t;
      }
      function Tl(t) {
        var e = t.responseType;
        return e && e !== "text" ? t.response : t.responseText;
      }
      u.dsv = function(t, e) {
        var n = new RegExp('["' + t + `
]`), r = t.charCodeAt(0);
        function i(c, f, d) {
          arguments.length < 3 && (d = f, f = null);
          var p = $r(c, e, f == null ? o : s(f), d);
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
            var b = new Function("d", "return {" + p.map(function(h, m) {
              return JSON.stringify(h) + ": d[" + m + "]";
            }).join(",") + "}");
            d = f ? function(h, m) {
              return f(b(h), m);
            } : b;
          });
        }, i.parseRows = function(c, f) {
          var d = {}, p = {}, _ = [], b = c.length, h = 0, m = 0, v, x;
          function y() {
            if (h >= b) return p;
            if (x) return x = !1, d;
            var R = h;
            if (c.charCodeAt(R) === 34) {
              for (var N = R; N++ < b; )
                if (c.charCodeAt(N) === 34) {
                  if (c.charCodeAt(N + 1) !== 34) break;
                  ++N;
                }
              h = N + 2;
              var A = c.charCodeAt(N + 1);
              return A === 13 ? (x = !0, c.charCodeAt(N + 2) === 10 && ++h) : A === 10 && (x = !0), c.slice(R + 1, N).replace(/""/g, '"');
            }
            for (; h < b; ) {
              var A = c.charCodeAt(h++), C = 1;
              if (A === 10) x = !0;
              else if (A === 13)
                x = !0, c.charCodeAt(h) === 10 && (++h, ++C);
              else if (A !== r) continue;
              return c.slice(R, h - C);
            }
            return c.slice(R);
          }
          for (; (v = y()) !== p; ) {
            for (var w = []; v !== d && v !== p; )
              w.push(v), v = y();
            f && (w = f(w, m++)) == null || _.push(w);
          }
          return _;
        }, i.format = function(c) {
          if (Array.isArray(c[0])) return i.formatRows(c);
          var f = new jt(), d = [];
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
      var Er, Ar, zr, Nr, ea = this[rt(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      u.timer = function() {
        Tr.apply(this, arguments);
      };
      function Tr(t, e, n) {
        var r = arguments.length;
        r < 2 && (e = 0), r < 3 && (n = Date.now());
        var i = n + e, o = {
          c: t,
          t: i,
          n: null
        };
        return Ar ? Ar.n = o : Er = o, Ar = o, zr || (Nr = clearTimeout(Nr), zr = 1, ea(qi)), o;
      }
      function qi() {
        var t = na(), e = ra() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(Nr), Nr = setTimeout(qi, e)), zr = 0) : (zr = 1, ea(qi));
      }
      u.timer.flush = function() {
        na(), ra();
      };
      function na() {
        for (var t = Date.now(), e = Er; e; )
          t >= e.t && e.c(t - e.t) && (e.c = null), e = e.n;
        return t;
      }
      function ra() {
        for (var t, e = Er, n = 1 / 0; e; )
          e.c ? (e.t < n && (n = e.t), e = (t = e).n) : e = t ? t.n = e.n : Er = e.n;
        return Ar = t, n;
      }
      function Bi(t, e) {
        return e - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      u.round = function(t, e) {
        return e ? Math.round(t * (e = Math.pow(10, e))) / e : Math.round(t);
      };
      var Rl = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Ol);
      u.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = u.round(t, Bi(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), Rl[8 + n / 3];
      };
      function Ol(t, e) {
        var n = Math.pow(10, Q(8 - e) * 3);
        return {
          scale: e > 8 ? function(r) {
            return r / n;
          } : function(r) {
            return r * n;
          },
          symbol: t
        };
      }
      function Pl(t) {
        var e = t.decimal, n = t.thousands, r = t.grouping, i = t.currency, o = r && n ? function(s, a) {
          for (var l = s.length, c = [], f = 0, d = r[0], p = 0; l > 0 && d > 0 && (p + d + 1 > a && (d = Math.max(1, a - p)), c.push(s.substring(l -= d, l + d)), !((p += d + 1) > a)); )
            d = r[f = (f + 1) % r.length];
          return c.reverse().join(n);
        } : Ct;
        return function(s) {
          var a = ia.exec(s), l = a[1] || " ", c = a[2] || ">", f = a[3] || "-", d = a[4] || "", p = a[5], _ = +a[6], b = a[7], h = a[8], m = a[9], v = 1, x = "", y = "", w = !1, R = !0;
          switch (h && (h = +h.substring(1)), (p || l === "0" && c === "=") && (p = l = "0", c = "="), m) {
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
              R = !1;
            case "d":
              w = !0, h = 0;
              break;
            case "s":
              v = -1, m = "r";
              break;
          }
          d === "$" && (x = i[0], y = i[1]), m == "r" && !h && (m = "g"), h != null && (m == "g" ? h = Math.max(1, Math.min(21, h)) : (m == "e" || m == "f") && (h = Math.max(0, Math.min(20, h)))), m = Fl.get(m) || Ll;
          var N = p && b;
          return function(A) {
            var C = y;
            if (w && A % 1) return "";
            var W = A < 0 || A === 0 && 1 / A < 0 ? (A = -A, "-") : f === "-" ? "" : f;
            if (v < 0) {
              var J = u.formatPrefix(A, h);
              A = J.scale(A), C = J.symbol + y;
            } else
              A *= v;
            A = m(A, h);
            var Mt = A.lastIndexOf("."), lt, gt;
            if (Mt < 0) {
              var j = R ? A.lastIndexOf("e") : -1;
              j < 0 ? (lt = A, gt = "") : (lt = A.substring(0, j), gt = A.substring(j));
            } else
              lt = A.substring(0, Mt), gt = e + A.substring(Mt + 1);
            !p && b && (lt = o(lt, 1 / 0));
            var Z = x.length + lt.length + gt.length + (N ? 0 : W.length), ot = Z < _ ? new Array(Z = _ - Z + 1).join(l) : "";
            return N && (lt = o(ot + lt, ot.length ? _ - gt.length : 1 / 0)), W += x, A = lt + gt, (c === "<" ? W + A + ot : c === ">" ? ot + W + A : c === "^" ? ot.substring(0, Z >>= 1) + W + A + ot.substring(Z) : W + (N ? A : ot + A)) + C;
          };
        };
      }
      var ia = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Fl = u.map({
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
          return (t = u.round(t, Bi(t, e))).toFixed(Math.max(0, Math.min(20, Bi(t * (1 + 1e-15), e))));
        }
      });
      function Ll(t) {
        return t + "";
      }
      var Nt = u.time = {}, ye = Date;
      function en() {
        this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
      }
      en.prototype = {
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
          nn.setUTCDate.apply(this._, arguments);
        },
        setDay: function() {
          nn.setUTCDay.apply(this._, arguments);
        },
        setFullYear: function() {
          nn.setUTCFullYear.apply(this._, arguments);
        },
        setHours: function() {
          nn.setUTCHours.apply(this._, arguments);
        },
        setMilliseconds: function() {
          nn.setUTCMilliseconds.apply(this._, arguments);
        },
        setMinutes: function() {
          nn.setUTCMinutes.apply(this._, arguments);
        },
        setMonth: function() {
          nn.setUTCMonth.apply(this._, arguments);
        },
        setSeconds: function() {
          nn.setUTCSeconds.apply(this._, arguments);
        },
        setTime: function() {
          nn.setTime.apply(this._, arguments);
        }
      };
      var nn = Date.prototype;
      function wn(t, e, n) {
        function r(c) {
          var f = t(c), d = o(f, 1);
          return c - f < d - c ? f : d;
        }
        function i(c) {
          return e(c = t(new ye(c - 1)), 1), c;
        }
        function o(c, f) {
          return e(c = new ye(+c), f), c;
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
            ye = en;
            var p = new en();
            return p._ = c, s(p, f, d);
          } finally {
            ye = Date;
          }
        }
        t.floor = t, t.round = r, t.ceil = i, t.offset = o, t.range = s;
        var l = t.utc = Rr(t);
        return l.floor = l, l.round = Rr(r), l.ceil = Rr(i), l.offset = Rr(o), l.range = a, t;
      }
      function Rr(t) {
        return function(e, n) {
          try {
            ye = en;
            var r = new en();
            return r._ = e, t(r, n)._;
          } finally {
            ye = Date;
          }
        };
      }
      Nt.year = wn(function(t) {
        return t = Nt.day(t), t.setMonth(0, 1), t;
      }, function(t, e) {
        t.setFullYear(t.getFullYear() + e);
      }, function(t) {
        return t.getFullYear();
      }), Nt.years = Nt.year.range, Nt.years.utc = Nt.year.utc.range, Nt.day = wn(function(t) {
        var e = new ye(2e3, 0);
        return e.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), e;
      }, function(t, e) {
        t.setDate(t.getDate() + e);
      }, function(t) {
        return t.getDate() - 1;
      }), Nt.days = Nt.day.range, Nt.days.utc = Nt.day.utc.range, Nt.dayOfYear = function(t) {
        var e = Nt.year(t);
        return Math.floor((t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, e) {
        e = 7 - e;
        var n = Nt[t] = wn(function(r) {
          return (r = Nt.day(r)).setDate(r.getDate() - (r.getDay() + e) % 7), r;
        }, function(r, i) {
          r.setDate(r.getDate() + Math.floor(i) * 7);
        }, function(r) {
          var i = Nt.year(r).getDay();
          return Math.floor((Nt.dayOfYear(r) + (i + e) % 7) / 7) - (i !== e);
        });
        Nt[t + "s"] = n.range, Nt[t + "s"].utc = n.utc.range, Nt[t + "OfYear"] = function(r) {
          var i = Nt.year(r).getDay();
          return Math.floor((Nt.dayOfYear(r) + (i + e) % 7) / 7);
        };
      }), Nt.week = Nt.sunday, Nt.weeks = Nt.sunday.range, Nt.weeks.utc = Nt.sunday.utc.range, Nt.weekOfYear = Nt.sundayOfYear;
      function Dl(t) {
        var e = t.dateTime, n = t.date, r = t.time, i = t.periods, o = t.days, s = t.shortDays, a = t.months, l = t.shortMonths;
        function c(j) {
          var Z = j.length;
          function ot(U) {
            for (var nt = [], zt = -1, Ht = 0, Xt, Kt, ie; ++zt < Z; )
              j.charCodeAt(zt) === 37 && (nt.push(j.slice(Ht, zt)), (Kt = oa[Xt = j.charAt(++zt)]) != null && (Xt = j.charAt(++zt)), (ie = w[Xt]) && (Xt = ie(U, Kt ?? (Xt === "e" ? " " : "0"))), nt.push(Xt), Ht = zt + 1);
            return nt.push(j.slice(Ht, zt)), nt.join("");
          }
          return ot.parse = function(U) {
            var nt = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, zt = f(nt, j, U, 0);
            if (zt != U.length) return null;
            "p" in nt && (nt.H = nt.H % 12 + nt.p * 12);
            var Ht = nt.Z != null && ye !== en, Xt = new (Ht ? en : ye)();
            return "j" in nt ? Xt.setFullYear(nt.y, 0, nt.j) : "W" in nt || "U" in nt ? ("w" in nt || (nt.w = "W" in nt ? 1 : 0), Xt.setFullYear(nt.y, 0, 1), Xt.setFullYear(nt.y, 0, "W" in nt ? (nt.w + 6) % 7 + nt.W * 7 - (Xt.getDay() + 5) % 7 : nt.w + nt.U * 7 - (Xt.getDay() + 6) % 7)) : Xt.setFullYear(nt.y, nt.m, nt.d), Xt.setHours(nt.H + (nt.Z / 100 | 0), nt.M + nt.Z % 100, nt.S, nt.L), Ht ? Xt._ : Xt;
          }, ot.toString = function() {
            return j;
          }, ot;
        }
        function f(j, Z, ot, U) {
          for (var nt, zt, Ht, Xt = 0, Kt = Z.length, ie = ot.length; Xt < Kt; ) {
            if (U >= ie) return -1;
            if (nt = Z.charCodeAt(Xt++), nt === 37) {
              if (Ht = Z.charAt(Xt++), zt = R[Ht in oa ? Z.charAt(Xt++) : Ht], !zt || (U = zt(j, ot, U)) < 0) return -1;
            } else if (nt != ot.charCodeAt(U++))
              return -1;
          }
          return U;
        }
        c.utc = function(j) {
          var Z = c(j);
          function ot(U) {
            try {
              ye = en;
              var nt = new ye();
              return nt._ = U, Z(nt);
            } finally {
              ye = Date;
            }
          }
          return ot.parse = function(U) {
            try {
              ye = en;
              var nt = Z.parse(U);
              return nt && nt._;
            } finally {
              ye = Date;
            }
          }, ot.toString = Z.toString, ot;
        }, c.multi = c.utc.multi = Jl;
        var d = u.map(), p = Or(o), _ = Pr(o), b = Or(s), h = Pr(s), m = Or(a), v = Pr(a), x = Or(l), y = Pr(l);
        i.forEach(function(j, Z) {
          d.set(j.toLowerCase(), Z);
        });
        var w = {
          a: function(j) {
            return s[j.getDay()];
          },
          A: function(j) {
            return o[j.getDay()];
          },
          b: function(j) {
            return l[j.getMonth()];
          },
          B: function(j) {
            return a[j.getMonth()];
          },
          c: c(e),
          d: function(j, Z) {
            return Ce(j.getDate(), Z, 2);
          },
          e: function(j, Z) {
            return Ce(j.getDate(), Z, 2);
          },
          H: function(j, Z) {
            return Ce(j.getHours(), Z, 2);
          },
          I: function(j, Z) {
            return Ce(j.getHours() % 12 || 12, Z, 2);
          },
          j: function(j, Z) {
            return Ce(1 + Nt.dayOfYear(j), Z, 3);
          },
          L: function(j, Z) {
            return Ce(j.getMilliseconds(), Z, 3);
          },
          m: function(j, Z) {
            return Ce(j.getMonth() + 1, Z, 2);
          },
          M: function(j, Z) {
            return Ce(j.getMinutes(), Z, 2);
          },
          p: function(j) {
            return i[+(j.getHours() >= 12)];
          },
          S: function(j, Z) {
            return Ce(j.getSeconds(), Z, 2);
          },
          U: function(j, Z) {
            return Ce(Nt.sundayOfYear(j), Z, 2);
          },
          w: function(j) {
            return j.getDay();
          },
          W: function(j, Z) {
            return Ce(Nt.mondayOfYear(j), Z, 2);
          },
          x: c(n),
          X: c(r),
          y: function(j, Z) {
            return Ce(j.getFullYear() % 100, Z, 2);
          },
          Y: function(j, Z) {
            return Ce(j.getFullYear() % 1e4, Z, 4);
          },
          Z: Zl,
          "%": function() {
            return "%";
          }
        }, R = {
          a: N,
          A,
          b: C,
          B: W,
          c: J,
          d: sa,
          e: sa,
          H: la,
          I: la,
          j: Wl,
          L: Xl,
          m: Yl,
          M: Vl,
          p: gt,
          S: Ql,
          U: Bl,
          w: ql,
          W: Il,
          x: Mt,
          X: lt,
          y: Ul,
          Y: jl,
          Z: Hl,
          "%": Kl
        };
        function N(j, Z, ot) {
          b.lastIndex = 0;
          var U = b.exec(Z.slice(ot));
          return U ? (j.w = h.get(U[0].toLowerCase()), ot + U[0].length) : -1;
        }
        function A(j, Z, ot) {
          p.lastIndex = 0;
          var U = p.exec(Z.slice(ot));
          return U ? (j.w = _.get(U[0].toLowerCase()), ot + U[0].length) : -1;
        }
        function C(j, Z, ot) {
          x.lastIndex = 0;
          var U = x.exec(Z.slice(ot));
          return U ? (j.m = y.get(U[0].toLowerCase()), ot + U[0].length) : -1;
        }
        function W(j, Z, ot) {
          m.lastIndex = 0;
          var U = m.exec(Z.slice(ot));
          return U ? (j.m = v.get(U[0].toLowerCase()), ot + U[0].length) : -1;
        }
        function J(j, Z, ot) {
          return f(j, w.c.toString(), Z, ot);
        }
        function Mt(j, Z, ot) {
          return f(j, w.x.toString(), Z, ot);
        }
        function lt(j, Z, ot) {
          return f(j, w.X.toString(), Z, ot);
        }
        function gt(j, Z, ot) {
          var U = d.get(Z.slice(ot, ot += 2).toLowerCase());
          return U == null ? -1 : (j.p = U, ot);
        }
        return c;
      }
      var oa = {
        "-": "",
        _: " ",
        0: "0"
      }, ue = /^\s*\d+/, aa = /^%/;
      function Ce(t, e, n) {
        var r = t < 0 ? "-" : "", i = (r ? -t : t) + "", o = i.length;
        return r + (o < n ? new Array(n - o + 1).join(e) + i : i);
      }
      function Or(t) {
        return new RegExp("^(?:" + t.map(u.requote).join("|") + ")", "i");
      }
      function Pr(t) {
        for (var e = new _t(), n = -1, r = t.length; ++n < r; ) e.set(t[n].toLowerCase(), n);
        return e;
      }
      function ql(t, e, n) {
        ue.lastIndex = 0;
        var r = ue.exec(e.slice(n, n + 1));
        return r ? (t.w = +r[0], n + r[0].length) : -1;
      }
      function Bl(t, e, n) {
        ue.lastIndex = 0;
        var r = ue.exec(e.slice(n));
        return r ? (t.U = +r[0], n + r[0].length) : -1;
      }
      function Il(t, e, n) {
        ue.lastIndex = 0;
        var r = ue.exec(e.slice(n));
        return r ? (t.W = +r[0], n + r[0].length) : -1;
      }
      function jl(t, e, n) {
        ue.lastIndex = 0;
        var r = ue.exec(e.slice(n, n + 4));
        return r ? (t.y = +r[0], n + r[0].length) : -1;
      }
      function Ul(t, e, n) {
        ue.lastIndex = 0;
        var r = ue.exec(e.slice(n, n + 2));
        return r ? (t.y = Gl(+r[0]), n + r[0].length) : -1;
      }
      function Hl(t, e, n) {
        return /^[+-]\d{4}$/.test(e = e.slice(n, n + 5)) ? (t.Z = -e, n + 5) : -1;
      }
      function Gl(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function Yl(t, e, n) {
        ue.lastIndex = 0;
        var r = ue.exec(e.slice(n, n + 2));
        return r ? (t.m = r[0] - 1, n + r[0].length) : -1;
      }
      function sa(t, e, n) {
        ue.lastIndex = 0;
        var r = ue.exec(e.slice(n, n + 2));
        return r ? (t.d = +r[0], n + r[0].length) : -1;
      }
      function Wl(t, e, n) {
        ue.lastIndex = 0;
        var r = ue.exec(e.slice(n, n + 3));
        return r ? (t.j = +r[0], n + r[0].length) : -1;
      }
      function la(t, e, n) {
        ue.lastIndex = 0;
        var r = ue.exec(e.slice(n, n + 2));
        return r ? (t.H = +r[0], n + r[0].length) : -1;
      }
      function Vl(t, e, n) {
        ue.lastIndex = 0;
        var r = ue.exec(e.slice(n, n + 2));
        return r ? (t.M = +r[0], n + r[0].length) : -1;
      }
      function Ql(t, e, n) {
        ue.lastIndex = 0;
        var r = ue.exec(e.slice(n, n + 2));
        return r ? (t.S = +r[0], n + r[0].length) : -1;
      }
      function Xl(t, e, n) {
        ue.lastIndex = 0;
        var r = ue.exec(e.slice(n, n + 3));
        return r ? (t.L = +r[0], n + r[0].length) : -1;
      }
      function Zl(t) {
        var e = t.getTimezoneOffset(), n = e > 0 ? "-" : "+", r = Q(e) / 60 | 0, i = Q(e) % 60;
        return n + Ce(r, "0", 2) + Ce(i, "0", 2);
      }
      function Kl(t, e, n) {
        aa.lastIndex = 0;
        var r = aa.exec(e.slice(n, n + 1));
        return r ? n + r[0].length : -1;
      }
      function Jl(t) {
        for (var e = t.length, n = -1; ++n < e; ) t[n][0] = this(t[n][0]);
        return function(r) {
          for (var i = 0, o = t[i]; !o[1](r); ) o = t[++i];
          return o[0](r);
        };
      }
      u.locale = function(t) {
        return {
          numberFormat: Pl(t),
          timeFormat: Dl(t)
        };
      };
      var ua = u.locale({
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
      u.format = ua.numberFormat, u.geo = {};
      function Ii() {
      }
      Ii.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          ca(t, this.t, Fr), ca(Fr.s, this.s, this), this.s ? this.t += Fr.t : this.s = Fr.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var Fr = new Ii();
      function ca(t, e, n) {
        var r = n.s = t + e, i = r - t, o = r - i;
        n.t = t - o + (e - i);
      }
      u.geo.stream = function(t, e) {
        t && fa.hasOwnProperty(t.type) ? fa[t.type](t, e) : Lr(t, e);
      };
      function Lr(t, e) {
        t && da.hasOwnProperty(t.type) && da[t.type](t, e);
      }
      var fa = {
        Feature: function(t, e) {
          Lr(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var n = t.features, r = -1, i = n.length; ++r < i; ) Lr(n[r].geometry, e);
        }
      }, da = {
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
          ji(t.coordinates, e, 0);
        },
        MultiLineString: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) ji(n[r], e, 0);
        },
        Polygon: function(t, e) {
          pa(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) pa(n[r], e);
        },
        GeometryCollection: function(t, e) {
          for (var n = t.geometries, r = -1, i = n.length; ++r < i; ) Lr(n[r], e);
        }
      };
      function ji(t, e, n) {
        var r = -1, i = t.length - n, o;
        for (e.lineStart(); ++r < i; ) o = t[r], e.point(o[0], o[1], o[2]);
        e.lineEnd();
      }
      function pa(t, e) {
        var n = -1, r = t.length;
        for (e.polygonStart(); ++n < r; ) ji(t[n], e, 1);
        e.polygonEnd();
      }
      u.geo.area = function(t) {
        return Dr = 0, u.geo.stream(t, Pe), Dr;
      };
      var Dr, bn = new Ii(), Pe = {
        sphere: function() {
          Dr += 4 * Qt;
        },
        point: ft,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: function() {
          bn.reset(), Pe.lineStart = tu;
        },
        polygonEnd: function() {
          var t = 2 * bn;
          Dr += t < 0 ? 4 * Qt + t : t, Pe.lineStart = Pe.lineEnd = Pe.point = ft;
        }
      };
      function tu() {
        var t, e, n, r, i;
        Pe.point = function(s, a) {
          Pe.point = o, n = (t = s) * Wt, r = Math.cos(a = (e = a) * Wt / 2 + Qt / 4), i = Math.sin(a);
        };
        function o(s, a) {
          s *= Wt, a = a * Wt / 2 + Qt / 4;
          var l = s - n, c = l >= 0 ? 1 : -1, f = c * l, d = Math.cos(a), p = Math.sin(a), _ = i * p, b = r * d + _ * Math.cos(f), h = _ * c * Math.sin(f);
          bn.add(Math.atan2(h, b)), n = s, r = d, i = p;
        }
        Pe.lineEnd = function() {
          o(t, e);
        };
      }
      function xn(t) {
        var e = t[0], n = t[1], r = Math.cos(n);
        return [r * Math.cos(e), r * Math.sin(e), Math.sin(n)];
      }
      function qr(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
      }
      function qn(t, e) {
        return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
      }
      function Ui(t, e) {
        t[0] += e[0], t[1] += e[1], t[2] += e[2];
      }
      function Br(t, e) {
        return [t[0] * e, t[1] * e, t[2] * e];
      }
      function Ir(t) {
        var e = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= e, t[1] /= e, t[2] /= e;
      }
      function jr(t) {
        return [Math.atan2(t[1], t[0]), an(t[2])];
      }
      function Ur(t, e) {
        return Q(t[0] - e[0]) < Et && Q(t[1] - e[1]) < Et;
      }
      u.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, n, r, i, o, s, a, l, c, f, d = {
          point: p,
          lineStart: b,
          lineEnd: h,
          polygonStart: function() {
            d.point = m, d.lineStart = v, d.lineEnd = x, l = 0, Pe.polygonStart();
          },
          polygonEnd: function() {
            Pe.polygonEnd(), d.point = p, d.lineStart = b, d.lineEnd = h, bn < 0 ? (t = -(n = 180), e = -(r = 90)) : l > Et ? r = 90 : l < -Et && (e = -90), f[0] = t, f[1] = n;
          }
        };
        function p(N, A) {
          c.push(f = [t = N, n = N]), A < e && (e = A), A > r && (r = A);
        }
        function _(N, A) {
          var C = xn([N * Wt, A * Wt]);
          if (a) {
            var W = qn(a, C), J = [W[1], -W[0], 0], Mt = qn(J, W);
            Ir(Mt), Mt = jr(Mt);
            var lt = N - i, gt = lt > 0 ? 1 : -1, j = Mt[0] * ae * gt, Z = Q(lt) > 180;
            if (Z ^ (gt * i < j && j < gt * N)) {
              var ot = Mt[1] * ae;
              ot > r && (r = ot);
            } else if (j = (j + 360) % 360 - 180, Z ^ (gt * i < j && j < gt * N)) {
              var ot = -Mt[1] * ae;
              ot < e && (e = ot);
            } else
              A < e && (e = A), A > r && (r = A);
            Z ? N < i ? y(t, N) > y(t, n) && (n = N) : y(N, n) > y(t, n) && (t = N) : n >= t ? (N < t && (t = N), N > n && (n = N)) : N > i ? y(t, N) > y(t, n) && (n = N) : y(N, n) > y(t, n) && (t = N);
          } else
            p(N, A);
          a = C, i = N;
        }
        function b() {
          d.point = _;
        }
        function h() {
          f[0] = t, f[1] = n, d.point = p, a = null;
        }
        function m(N, A) {
          if (a) {
            var C = N - i;
            l += Q(C) > 180 ? C + (C > 0 ? 360 : -360) : C;
          } else o = N, s = A;
          Pe.point(N, A), _(N, A);
        }
        function v() {
          Pe.lineStart();
        }
        function x() {
          m(o, s), Pe.lineEnd(), Q(l) > Et && (t = -(n = 180)), f[0] = t, f[1] = n, a = null;
        }
        function y(N, A) {
          return (A -= N) < 0 ? A + 360 : A;
        }
        function w(N, A) {
          return N[0] - A[0];
        }
        function R(N, A) {
          return A[0] <= A[1] ? A[0] <= N && N <= A[1] : N < A[0] || A[1] < N;
        }
        return function(N) {
          r = n = -(t = e = 1 / 0), c = [], u.geo.stream(N, d);
          var A = c.length;
          if (A) {
            c.sort(w);
            for (var C = 1, W = c[0], J, Mt = [W]; C < A; ++C)
              J = c[C], R(J[0], W) || R(J[1], W) ? (y(W[0], J[1]) > y(W[0], W[1]) && (W[1] = J[1]), y(J[0], W[1]) > y(W[0], W[1]) && (W[0] = J[0])) : Mt.push(W = J);
            for (var lt = -1 / 0, gt, A = Mt.length - 1, C = 0, W = Mt[A], J; C <= A; W = J, ++C)
              J = Mt[C], (gt = y(W[1], J[0])) > lt && (lt = gt, t = J[0], n = W[1]);
          }
          return c = f = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, r]];
        };
      })(), u.geo.centroid = function(t) {
        or = Hr = Mn = kn = rn = sn = ln = Xe = Bn = In = un = 0, u.geo.stream(t, je);
        var e = Bn, n = In, r = un, i = e * e + n * n + r * r;
        return i < br && (e = sn, n = ln, r = Xe, Hr < Et && (e = Mn, n = kn, r = rn), i = e * e + n * n + r * r, i < br) ? [NaN, NaN] : [Math.atan2(n, e) * ae, an(r / Math.sqrt(i)) * ae];
      };
      var or, Hr, Mn, kn, rn, sn, ln, Xe, Bn, In, un, je = {
        sphere: ft,
        point: Hi,
        lineStart: ha,
        lineEnd: ga,
        polygonStart: function() {
          je.lineStart = eu;
        },
        polygonEnd: function() {
          je.lineStart = ha;
        }
      };
      function Hi(t, e) {
        t *= Wt;
        var n = Math.cos(e *= Wt);
        ar(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function ar(t, e, n) {
        ++or, Mn += (t - Mn) / or, kn += (e - kn) / or, rn += (n - rn) / or;
      }
      function ha() {
        var t, e, n;
        je.point = function(i, o) {
          i *= Wt;
          var s = Math.cos(o *= Wt);
          t = s * Math.cos(i), e = s * Math.sin(i), n = Math.sin(o), je.point = r, ar(t, e, n);
        };
        function r(i, o) {
          i *= Wt;
          var s = Math.cos(o *= Wt), a = s * Math.cos(i), l = s * Math.sin(i), c = Math.sin(o), f = Math.atan2(Math.sqrt((f = e * c - n * l) * f + (f = n * a - t * c) * f + (f = t * l - e * a) * f), t * a + e * l + n * c);
          Hr += f, sn += f * (t + (t = a)), ln += f * (e + (e = l)), Xe += f * (n + (n = c)), ar(t, e, n);
        }
      }
      function ga() {
        je.point = Hi;
      }
      function eu() {
        var t, e, n, r, i;
        je.point = function(s, a) {
          t = s, e = a, je.point = o, s *= Wt;
          var l = Math.cos(a *= Wt);
          n = l * Math.cos(s), r = l * Math.sin(s), i = Math.sin(a), ar(n, r, i);
        }, je.lineEnd = function() {
          o(t, e), je.lineEnd = ga, je.point = Hi;
        };
        function o(s, a) {
          s *= Wt;
          var l = Math.cos(a *= Wt), c = l * Math.cos(s), f = l * Math.sin(s), d = Math.sin(a), p = r * d - i * f, _ = i * c - n * d, b = n * f - r * c, h = Math.sqrt(p * p + _ * _ + b * b), m = n * c + r * f + i * d, v = h && -Io(m) / h, x = Math.atan2(h, m);
          Bn += v * p, In += v * _, un += v * b, Hr += x, sn += x * (n + (n = c)), ln += x * (r + (r = f)), Xe += x * (i + (i = d)), ar(n, r, i);
        }
      }
      function ma(t, e) {
        function n(r, i) {
          return r = t(r, i), e(r[0], r[1]);
        }
        return t.invert && e.invert && (n.invert = function(r, i) {
          return r = e.invert(r, i), r && t.invert(r[0], r[1]);
        }), n;
      }
      function sr() {
        return !0;
      }
      function _a(t, e, n, r, i) {
        var o = [], s = [];
        if (t.forEach(function(h) {
          if (!((m = h.length - 1) <= 0)) {
            var m, v = h[0], x = h[m];
            if (Ur(v, x)) {
              i.lineStart();
              for (var y = 0; y < m; ++y) i.point((v = h[y])[0], v[1]);
              i.lineEnd();
              return;
            }
            var w = new Gr(v, h, null, !0), R = new Gr(v, null, w, !1);
            w.o = R, o.push(w), s.push(R), w = new Gr(x, h, null, !1), R = new Gr(x, null, w, !0), w.o = R, o.push(w), s.push(R);
          }
        }), s.sort(e), va(o), va(s), !!o.length) {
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
      function va(t) {
        if (e = t.length) {
          for (var e, n = 0, r = t[0], i; ++n < e; )
            r.n = i = t[n], i.p = r, r = i;
          r.n = i = t[0], i.p = r;
        }
      }
      function Gr(t, e, n, r) {
        this.x = t, this.z = e, this.o = n, this.e = r, this.v = !1, this.n = this.p = null;
      }
      function ya(t, e, n, r) {
        return function(i, o) {
          var s = e(o), a = i.invert(r[0], r[1]), l = {
            point: c,
            lineStart: d,
            lineEnd: p,
            polygonStart: function() {
              l.point = y, l.lineStart = w, l.lineEnd = R, _ = [], v = [];
            },
            polygonEnd: function() {
              l.point = c, l.lineStart = d, l.lineEnd = p, _ = u.merge(_);
              var N = su(a, v);
              _.length ? (m || (o.polygonStart(), m = !0), _a(_, ru, N, n, o)) : N && (m || (o.polygonStart(), m = !0), o.lineStart(), n(null, null, 1, o), o.lineEnd()), m && (o.polygonEnd(), m = !1), _ = v = null;
            },
            sphere: function() {
              o.polygonStart(), o.lineStart(), n(null, null, 1, o), o.lineEnd(), o.polygonEnd();
            }
          };
          function c(N, A) {
            var C = i(N, A);
            t(N = C[0], A = C[1]) && o.point(N, A);
          }
          function f(N, A) {
            var C = i(N, A);
            s.point(C[0], C[1]);
          }
          function d() {
            l.point = f, s.lineStart();
          }
          function p() {
            l.point = c, s.lineEnd();
          }
          var _, b = wa(), h = e(b), m = !1, v, x;
          function y(N, A) {
            x.push([N, A]);
            var C = i(N, A);
            h.point(C[0], C[1]);
          }
          function w() {
            h.lineStart(), x = [];
          }
          function R() {
            y(x[0][0], x[0][1]), h.lineEnd();
            var N = h.clean(), A = b.buffer(), C, W = A.length;
            if (x.pop(), v.push(x), x = null, !!W) {
              if (N & 1) {
                C = A[0];
                var W = C.length - 1, J = -1, Mt;
                if (W > 0) {
                  for (m || (o.polygonStart(), m = !0), o.lineStart(); ++J < W; ) o.point((Mt = C[J])[0], Mt[1]);
                  o.lineEnd();
                }
                return;
              }
              W > 1 && N & 2 && A.push(A.pop().concat(A.shift())), _.push(A.filter(nu));
            }
          }
          return l;
        };
      }
      function nu(t) {
        return t.length > 1;
      }
      function wa() {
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
      function ru(t, e) {
        return ((t = t.x)[0] < 0 ? t[1] - le - Et : le - t[1]) - ((e = e.x)[0] < 0 ? e[1] - le - Et : le - e[1]);
      }
      var ba = ya(sr, iu, au, [-Qt, -Qt / 2]);
      function iu(t) {
        var e = NaN, n = NaN, r = NaN, i;
        return {
          lineStart: function() {
            t.lineStart(), i = 1;
          },
          point: function(o, s) {
            var a = o > 0 ? Qt : -Qt, l = Q(o - e);
            Q(l - Qt) < Et ? (t.point(e, n = (n + s) / 2 > 0 ? le : -le), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), t.point(o, n), i = 0) : r !== a && l >= Qt && (Q(e - r) < Et && (e -= r * Et), Q(o - a) < Et && (o -= a * Et), n = ou(e, n, o, s), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), i = 0), t.point(e = o, n = s), r = a;
          },
          lineEnd: function() {
            t.lineEnd(), e = n = NaN;
          },
          clean: function() {
            return 2 - i;
          }
        };
      }
      function ou(t, e, n, r) {
        var i, o, s = Math.sin(t - n);
        return Q(s) > Et ? Math.atan((Math.sin(e) * (o = Math.cos(r)) * Math.sin(n) - Math.sin(r) * (i = Math.cos(e)) * Math.sin(t)) / (i * o * s)) : (e + r) / 2;
      }
      function au(t, e, n, r) {
        var i;
        if (t == null)
          i = n * le, r.point(-Qt, i), r.point(0, i), r.point(Qt, i), r.point(Qt, 0), r.point(Qt, -i), r.point(0, -i), r.point(-Qt, -i), r.point(-Qt, 0), r.point(-Qt, i);
        else if (Q(t[0] - e[0]) > Et) {
          var o = t[0] < e[0] ? Qt : -Qt;
          i = n * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
        } else
          r.point(e[0], e[1]);
      }
      function su(t, e) {
        var n = t[0], r = t[1], i = [Math.sin(n), -Math.cos(n), 0], o = 0, s = 0;
        bn.reset();
        for (var a = 0, l = e.length; a < l; ++a) {
          var c = e[a], f = c.length;
          if (f)
            for (var d = c[0], p = d[0], _ = d[1] / 2 + Qt / 4, b = Math.sin(_), h = Math.cos(_), m = 1; ; ) {
              m === f && (m = 0), t = c[m];
              var v = t[0], x = t[1] / 2 + Qt / 4, y = Math.sin(x), w = Math.cos(x), R = v - p, N = R >= 0 ? 1 : -1, A = N * R, C = A > Qt, W = b * y;
              if (bn.add(Math.atan2(W * N * Math.sin(A), h * w + W * Math.cos(A))), o += C ? R + N * Oe : R, C ^ p >= n ^ v >= n) {
                var J = qn(xn(d), xn(t));
                Ir(J);
                var Mt = qn(i, J);
                Ir(Mt);
                var lt = (C ^ R >= 0 ? -1 : 1) * an(Mt[2]);
                (r > lt || r === lt && (J[0] || J[1])) && (s += C ^ R >= 0 ? 1 : -1);
              }
              if (!m++) break;
              p = v, b = y, h = w, d = t;
            }
        }
        return (o < -Et || o < Et && bn < -Et) ^ s & 1;
      }
      function lu(t) {
        var e = Math.cos(t), n = e > 0, r = Q(e) > Et, i = Xi(t, 6 * Wt);
        return ya(o, s, i, n ? [0, -t] : [-Qt, t - Qt]);
        function o(c, f) {
          return Math.cos(c) * Math.cos(f) > e;
        }
        function s(c) {
          var f, d, p, _, b;
          return {
            lineStart: function() {
              _ = p = !1, b = 1;
            },
            point: function(h, m) {
              var v = [h, m], x, y = o(h, m), w = n ? y ? 0 : l(h, m) : y ? l(h + (h < 0 ? Qt : -Qt), m) : 0;
              if (!f && (_ = p = y) && c.lineStart(), y !== p && (x = a(f, v), (Ur(f, x) || Ur(v, x)) && (v[0] += Et, v[1] += Et, y = o(v[0], v[1]))), y !== p)
                b = 0, y ? (c.lineStart(), x = a(v, f), c.point(x[0], x[1])) : (x = a(f, v), c.point(x[0], x[1]), c.lineEnd()), f = x;
              else if (r && f && n ^ y) {
                var R;
                !(w & d) && (R = a(v, f, !0)) && (b = 0, n ? (c.lineStart(), c.point(R[0][0], R[0][1]), c.point(R[1][0], R[1][1]), c.lineEnd()) : (c.point(R[1][0], R[1][1]), c.lineEnd(), c.lineStart(), c.point(R[0][0], R[0][1])));
              }
              y && (!f || !Ur(f, v)) && c.point(v[0], v[1]), f = v, p = y, d = w;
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
          var p = xn(c), _ = xn(f), b = [1, 0, 0], h = qn(p, _), m = qr(h, h), v = h[0], x = m - v * v;
          if (!x) return !d && c;
          var y = e * m / x, w = -e * v / x, R = qn(b, h), N = Br(b, y), A = Br(h, w);
          Ui(N, A);
          var C = R, W = qr(N, C), J = qr(C, C), Mt = W * W - J * (qr(N, N) - 1);
          if (!(Mt < 0)) {
            var lt = Math.sqrt(Mt), gt = Br(C, (-W - lt) / J);
            if (Ui(gt, N), gt = jr(gt), !d) return gt;
            var j = c[0], Z = f[0], ot = c[1], U = f[1], nt;
            Z < j && (nt = j, j = Z, Z = nt);
            var zt = Z - j, Ht = Q(zt - Qt) < Et, Xt = Ht || zt < Et;
            if (!Ht && U < ot && (nt = ot, ot = U, U = nt), Xt ? Ht ? ot + U > 0 ^ gt[1] < (Q(gt[0] - j) < Et ? ot : U) : ot <= gt[1] && gt[1] <= U : zt > Qt ^ (j <= gt[0] && gt[0] <= Z)) {
              var Kt = Br(C, (-W + lt) / J);
              return Ui(Kt, N), [gt, jr(Kt)];
            }
          }
        }
        function l(c, f) {
          var d = n ? t : Qt - t, p = 0;
          return c < -d ? p |= 1 : c > d && (p |= 2), f < -d ? p |= 4 : f > d && (p |= 8), p;
        }
      }
      function xa(t, e, n, r) {
        return function(i) {
          var o = i.a, s = i.b, a = o.x, l = o.y, c = s.x, f = s.y, d = 0, p = 1, _ = c - a, b = f - l, h;
          if (h = t - a, !(!_ && h > 0)) {
            if (h /= _, _ < 0) {
              if (h < d) return;
              h < p && (p = h);
            } else if (_ > 0) {
              if (h > p) return;
              h > d && (d = h);
            }
            if (h = n - a, !(!_ && h < 0)) {
              if (h /= _, _ < 0) {
                if (h > p) return;
                h > d && (d = h);
              } else if (_ > 0) {
                if (h < d) return;
                h < p && (p = h);
              }
              if (h = e - l, !(!b && h > 0)) {
                if (h /= b, b < 0) {
                  if (h < d) return;
                  h < p && (p = h);
                } else if (b > 0) {
                  if (h > p) return;
                  h > d && (d = h);
                }
                if (h = r - l, !(!b && h < 0)) {
                  if (h /= b, b < 0) {
                    if (h > p) return;
                    h > d && (d = h);
                  } else if (b > 0) {
                    if (h < d) return;
                    h < p && (p = h);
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
      var Yr = 1e9;
      u.geo.clipExtent = function() {
        var t, e, n, r, i, o, s = {
          stream: function(a) {
            return i && (i.valid = !1), i = o(a), i.valid = !0, i;
          },
          extent: function(a) {
            return arguments.length ? (o = Ma(t = +a[0][0], e = +a[0][1], n = +a[1][0], r = +a[1][1]), i && (i.valid = !1, i = null), s) : [[t, e], [n, r]];
          }
        };
        return s.extent([[0, 0], [960, 500]]);
      };
      function Ma(t, e, n, r) {
        return function(a) {
          var l = a, c = wa(), f = xa(t, e, n, r), d, p, _, b = {
            point: x,
            lineStart: Mt,
            lineEnd: lt,
            polygonStart: function() {
              a = c, d = [], p = [], J = !0;
            },
            polygonEnd: function() {
              a = l, d = u.merge(d);
              var j = h([t, r]), Z = J && j, ot = d.length;
              (Z || ot) && (a.polygonStart(), Z && (a.lineStart(), m(null, null, 1, a), a.lineEnd()), ot && _a(d, o, j, m, a), a.polygonEnd()), d = p = _ = null;
            }
          };
          function h(j) {
            for (var Z = 0, ot = p.length, U = j[1], nt = 0; nt < ot; ++nt)
              for (var zt = 1, Ht = p[nt], Xt = Ht.length, Kt = Ht[0], ie; zt < Xt; ++zt)
                ie = Ht[zt], Kt[1] <= U ? ie[1] > U && Si(Kt, ie, j) > 0 && ++Z : ie[1] <= U && Si(Kt, ie, j) < 0 && --Z, Kt = ie;
            return Z !== 0;
          }
          function m(j, Z, ot, U) {
            var nt = 0, zt = 0;
            if (j == null || (nt = i(j, ot)) !== (zt = i(Z, ot)) || s(j, Z) < 0 ^ ot > 0)
              do
                U.point(nt === 0 || nt === 3 ? t : n, nt > 1 ? r : e);
              while ((nt = (nt + ot + 4) % 4) !== zt);
            else
              U.point(Z[0], Z[1]);
          }
          function v(j, Z) {
            return t <= j && j <= n && e <= Z && Z <= r;
          }
          function x(j, Z) {
            v(j, Z) && a.point(j, Z);
          }
          var y, w, R, N, A, C, W, J;
          function Mt() {
            b.point = gt, p && p.push(_ = []), W = !0, C = !1, N = A = NaN;
          }
          function lt() {
            d && (gt(y, w), R && C && c.rejoin(), d.push(c.buffer())), b.point = x, C && a.lineEnd();
          }
          function gt(j, Z) {
            j = Math.max(-Yr, Math.min(Yr, j)), Z = Math.max(-Yr, Math.min(Yr, Z));
            var ot = v(j, Z);
            if (p && _.push([j, Z]), W)
              y = j, w = Z, R = ot, W = !1, ot && (a.lineStart(), a.point(j, Z));
            else if (ot && C) a.point(j, Z);
            else {
              var U = {
                a: {
                  x: N,
                  y: A
                },
                b: {
                  x: j,
                  y: Z
                }
              };
              f(U) ? (C || (a.lineStart(), a.point(U.a.x, U.a.y)), a.point(U.b.x, U.b.y), ot || a.lineEnd(), J = !1) : ot && (a.lineStart(), a.point(j, Z), J = !1);
            }
            N = j, A = Z, C = ot;
          }
          return b;
        };
        function i(a, l) {
          return Q(a[0] - t) < Et ? l > 0 ? 0 : 3 : Q(a[0] - n) < Et ? l > 0 ? 2 : 1 : Q(a[1] - e) < Et ? l > 0 ? 1 : 0 : l > 0 ? 3 : 2;
        }
        function o(a, l) {
          return s(a.x, l.x);
        }
        function s(a, l) {
          var c = i(a, 1), f = i(l, 1);
          return c !== f ? c - f : c === 0 ? l[1] - a[1] : c === 1 ? a[0] - l[0] : c === 2 ? a[1] - l[1] : l[0] - a[0];
        }
      }
      function Gi(t) {
        var e = 0, n = Qt / 3, r = Vi(t), i = r(e, n);
        return i.parallels = function(o) {
          return arguments.length ? r(e = o[0] * Qt / 180, n = o[1] * Qt / 180) : [e / Qt * 180, n / Qt * 180];
        }, i;
      }
      function ka(t, e) {
        var n = Math.sin(t), r = (n + Math.sin(e)) / 2, i = 1 + n * (2 * r - n), o = Math.sqrt(i) / r;
        function s(a, l) {
          var c = Math.sqrt(i - 2 * r * Math.sin(l)) / r;
          return [c * Math.sin(a *= r), o - c * Math.cos(a)];
        }
        return s.invert = function(a, l) {
          var c = o - l;
          return [Math.atan2(a, c) / r, an((i - (a * a + c * c) * r * r) / (2 * r))];
        }, s;
      }
      (u.geo.conicEqualArea = function() {
        return Gi(ka);
      }).raw = ka, u.geo.albers = function() {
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
          return o = t.translate(c).clipExtent([[d - 0.455 * f, p - 0.238 * f], [d + 0.455 * f, p + 0.238 * f]]).stream(i).point, s = e.translate([d - 0.307 * f, p + 0.201 * f]).clipExtent([[d - 0.425 * f + Et, p + 0.12 * f + Et], [d - 0.214 * f - Et, p + 0.234 * f - Et]]).stream(i).point, a = n.translate([d - 0.205 * f, p + 0.212 * f]).clipExtent([[d - 0.214 * f + Et, p + 0.166 * f + Et], [d - 0.115 * f - Et, p + 0.234 * f - Et]]).stream(i).point, l;
        }, l.scale(1070);
      };
      var Yi, Wi, cn = {
        point: ft,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: function() {
          Wi = 0, cn.lineStart = uu;
        },
        polygonEnd: function() {
          cn.lineStart = cn.lineEnd = cn.point = ft, Yi += Q(Wi / 2);
        }
      };
      function uu() {
        var t, e, n, r;
        cn.point = function(o, s) {
          cn.point = i, t = n = o, e = r = s;
        };
        function i(o, s) {
          Wi += r * o - n * s, n = o, r = s;
        }
        cn.lineEnd = function() {
          i(t, e);
        };
      }
      var Wr, Vr, Qr, Xr, cu = {
        point: fu,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: ft,
        polygonEnd: ft
      };
      function fu(t, e) {
        t < Wr && (Wr = t), t > Qr && (Qr = t), e < Vr && (Vr = e), e > Xr && (Xr = e);
      }
      function du() {
        var t = Sa(4.5), e = [], n = {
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
            return t = Sa(l), n;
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
      function Sa(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var Ue = {
        point: Sn,
        lineStart: Ca,
        lineEnd: $a,
        polygonStart: function() {
          Ue.lineStart = pu;
        },
        polygonEnd: function() {
          Ue.point = Sn, Ue.lineStart = Ca, Ue.lineEnd = $a;
        }
      };
      function Sn(t, e) {
        Mn += t, kn += e, ++rn;
      }
      function Ca() {
        var t, e;
        Ue.point = function(r, i) {
          Ue.point = n, Sn(t = r, e = i);
        };
        function n(r, i) {
          var o = r - t, s = i - e, a = Math.sqrt(o * o + s * s);
          sn += a * (t + r) / 2, ln += a * (e + i) / 2, Xe += a, Sn(t = r, e = i);
        }
      }
      function $a() {
        Ue.point = Sn;
      }
      function pu() {
        var t, e, n, r;
        Ue.point = function(o, s) {
          Ue.point = i, Sn(t = n = o, e = r = s);
        };
        function i(o, s) {
          var a = o - n, l = s - r, c = Math.sqrt(a * a + l * l);
          sn += c * (n + o) / 2, ln += c * (r + s) / 2, Xe += c, c = r * o - n * s, Bn += c * (n + o), In += c * (r + s), un += c * 3, Sn(n = o, r = s);
        }
        Ue.lineEnd = function() {
          i(t, e);
        };
      }
      function hu(t) {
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
          t.moveTo(l + e, c), t.arc(l, c, e, 0, Oe);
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
      function Ea(t) {
        var e = 0.5, n = Math.cos(30 * Wt), r = 16;
        function i(l) {
          return (r ? s : o)(l);
        }
        function o(l) {
          return za(l, function(c, f) {
            c = t(c, f), l.point(c[0], c[1]);
          });
        }
        function s(l) {
          var c, f, d, p, _, b, h, m, v, x, y, w, R = {
            point: N,
            lineStart: A,
            lineEnd: W,
            polygonStart: function() {
              l.polygonStart(), R.lineStart = J;
            },
            polygonEnd: function() {
              l.polygonEnd(), R.lineStart = A;
            }
          };
          function N(gt, j) {
            gt = t(gt, j), l.point(gt[0], gt[1]);
          }
          function A() {
            m = NaN, R.point = C, l.lineStart();
          }
          function C(gt, j) {
            var Z = xn([gt, j]), ot = t(gt, j);
            a(m, v, h, x, y, w, m = ot[0], v = ot[1], h = gt, x = Z[0], y = Z[1], w = Z[2], r, l), l.point(m, v);
          }
          function W() {
            R.point = N, l.lineEnd();
          }
          function J() {
            A(), R.point = Mt, R.lineEnd = lt;
          }
          function Mt(gt, j) {
            C(c = gt, j), f = m, d = v, p = x, _ = y, b = w, R.point = C;
          }
          function lt() {
            a(m, v, h, x, y, w, f, d, c, p, _, b, r, l), R.lineEnd = W, W();
          }
          return R;
        }
        function a(l, c, f, d, p, _, b, h, m, v, x, y, w, R) {
          var N = b - l, A = h - c, C = N * N + A * A;
          if (C > 4 * e && w--) {
            var W = d + v, J = p + x, Mt = _ + y, lt = Math.sqrt(W * W + J * J + Mt * Mt), gt = Math.asin(Mt /= lt), j = Q(Q(Mt) - 1) < Et || Q(f - m) < Et ? (f + m) / 2 : Math.atan2(J, W), Z = t(j, gt), ot = Z[0], U = Z[1], nt = ot - l, zt = U - c, Ht = A * nt - N * zt;
            (Ht * Ht / C > e || Q((N * nt + A * zt) / C - 0.5) > 0.3 || d * v + p * x + _ * y < n) && (a(l, c, f, d, p, _, ot, U, j, W /= lt, J /= lt, Mt, w, R), R.point(ot, U), a(ot, U, j, W, J, Mt, b, h, m, v, x, y, w, R));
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
          return Yi = 0, u.geo.stream(l, r(cn)), Yi;
        }, s.centroid = function(l) {
          return Mn = kn = rn = sn = ln = Xe = Bn = In = un = 0, u.geo.stream(l, r(Ue)), un ? [Bn / un, In / un] : Xe ? [sn / Xe, ln / Xe] : rn ? [Mn / rn, kn / rn] : [NaN, NaN];
        }, s.bounds = function(l) {
          return Qr = Xr = -(Wr = Vr = 1 / 0), u.geo.stream(l, r(cu)), [[Wr, Vr], [Qr, Xr]];
        }, s.projection = function(l) {
          return arguments.length ? (r = (e = l) ? l.stream || gu(l) : Ct, a()) : e;
        }, s.context = function(l) {
          return arguments.length ? (i = (n = l) == null ? new du() : new hu(l), typeof t != "function" && i.pointRadius(t), a()) : n;
        }, s.pointRadius = function(l) {
          return arguments.length ? (t = typeof l == "function" ? l : (i.pointRadius(+l), +l), s) : t;
        };
        function a() {
          return o = null, s;
        }
        return s.projection(u.geo.albersUsa()).context(null);
      };
      function gu(t) {
        var e = Ea(function(n, r) {
          return t([n * ae, r * ae]);
        });
        return function(n) {
          return Na(e(n));
        };
      }
      u.geo.transform = function(t) {
        return {
          stream: function(e) {
            var n = new Aa(e);
            for (var r in t) n[r] = t[r];
            return n;
          }
        };
      };
      function Aa(t) {
        this.stream = t;
      }
      Aa.prototype = {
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
      function za(t, e) {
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
      u.geo.projection = fn, u.geo.projectionMutator = Vi;
      function fn(t) {
        return Vi(function() {
          return t;
        })();
      }
      function Vi(t) {
        var e, n, r, i = Ea(function(C, W) {
          return C = e(C, W), [C[0] * o + _, b - C[1] * o];
        }), o = 150, s = 480, a = 250, l = 0, c = 0, f = 0, d = 0, p = 0, _, b, h = ba, m = Ct, v = null, x = null, y;
        function w(C) {
          return C = r(C[0] * Wt, C[1] * Wt), [C[0] * o + _, b - C[1] * o];
        }
        function R(C) {
          return C = r.invert((C[0] - _) / o, (b - C[1]) / o), C && [C[0] * ae, C[1] * ae];
        }
        w.stream = function(C) {
          return y && (y.valid = !1), y = Na(h(n, i(m(C)))), y.valid = !0, y;
        }, w.clipAngle = function(C) {
          return arguments.length ? (h = C == null ? (v = C, ba) : lu((v = +C) * Wt), A()) : v;
        }, w.clipExtent = function(C) {
          return arguments.length ? (x = C, m = C ? Ma(C[0][0], C[0][1], C[1][0], C[1][1]) : Ct, A()) : x;
        }, w.scale = function(C) {
          return arguments.length ? (o = +C, N()) : o;
        }, w.translate = function(C) {
          return arguments.length ? (s = +C[0], a = +C[1], N()) : [s, a];
        }, w.center = function(C) {
          return arguments.length ? (l = C[0] % 360 * Wt, c = C[1] % 360 * Wt, N()) : [l * ae, c * ae];
        }, w.rotate = function(C) {
          return arguments.length ? (f = C[0] % 360 * Wt, d = C[1] % 360 * Wt, p = C.length > 2 ? C[2] % 360 * Wt : 0, N()) : [f * ae, d * ae, p * ae];
        }, u.rebind(w, i, "precision");
        function N() {
          r = ma(n = Qi(f, d, p), e);
          var C = e(l, c);
          return _ = s - C[0] * o, b = a + C[1] * o, A();
        }
        function A() {
          return y && (y.valid = !1, y = null), w;
        }
        return function() {
          return e = t.apply(this, arguments), w.invert = e.invert && R, N();
        };
      }
      function Na(t) {
        return za(t, function(e, n) {
          t.point(e * Wt, n * Wt);
        });
      }
      function lr(t, e) {
        return [t, e];
      }
      (u.geo.equirectangular = function() {
        return fn(lr);
      }).raw = lr.invert = lr, u.geo.rotation = function(t) {
        t = Qi(t[0] % 360 * Wt, t[1] * Wt, t.length > 2 ? t[2] * Wt : 0);
        function e(n) {
          return n = t(n[0] * Wt, n[1] * Wt), n[0] *= ae, n[1] *= ae, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * Wt, n[1] * Wt), n[0] *= ae, n[1] *= ae, n;
        }, e;
      };
      function Ta(t, e) {
        return [t > Qt ? t - Oe : t < -Qt ? t + Oe : t, e];
      }
      Ta.invert = lr;
      function Qi(t, e, n) {
        return t ? e || n ? ma(Oa(t), Pa(e, n)) : Oa(t) : e || n ? Pa(e, n) : Ta;
      }
      function Ra(t) {
        return function(e, n) {
          return e += t, [e > Qt ? e - Oe : e < -Qt ? e + Oe : e, n];
        };
      }
      function Oa(t) {
        var e = Ra(t);
        return e.invert = Ra(-t), e;
      }
      function Pa(t, e) {
        var n = Math.cos(t), r = Math.sin(t), i = Math.cos(e), o = Math.sin(e);
        function s(a, l) {
          var c = Math.cos(l), f = Math.cos(a) * c, d = Math.sin(a) * c, p = Math.sin(l), _ = p * n + f * r;
          return [Math.atan2(d * i - _ * o, f * n - p * r), an(_ * i + d * o)];
        }
        return s.invert = function(a, l) {
          var c = Math.cos(l), f = Math.cos(a) * c, d = Math.sin(a) * c, p = Math.sin(l), _ = p * i - d * o;
          return [Math.atan2(d * i + p * o, f * n + _ * r), an(_ * n - f * r)];
        }, s;
      }
      u.geo.circle = function() {
        var t = [0, 0], e, n = 6, r;
        function i() {
          var o = typeof t == "function" ? t.apply(this, arguments) : t, s = Qi(-o[0] * Wt, -o[1] * Wt, 0).invert, a = [];
          return r(null, null, 1, {
            point: function(l, c) {
              a.push(l = s(l, c)), l[0] *= ae, l[1] *= ae;
            }
          }), {
            type: "Polygon",
            coordinates: [a]
          };
        }
        return i.origin = function(o) {
          return arguments.length ? (t = o, i) : t;
        }, i.angle = function(o) {
          return arguments.length ? (r = Xi((e = +o) * Wt, n * Wt), i) : e;
        }, i.precision = function(o) {
          return arguments.length ? (r = Xi(e * Wt, (n = +o) * Wt), i) : n;
        }, i.angle(90);
      };
      function Xi(t, e) {
        var n = Math.cos(t), r = Math.sin(t);
        return function(i, o, s, a) {
          var l = s * e;
          i != null ? (i = Fa(n, i), o = Fa(n, o), (s > 0 ? i < o : i > o) && (i += s * Oe)) : (i = t + s * Oe, o = t - 0.5 * l);
          for (var c, f = i; s > 0 ? f > o : f < o; f -= l)
            a.point((c = jr([n, -r * Math.cos(f), -r * Math.sin(f)]))[0], c[1]);
        };
      }
      function Fa(t, e) {
        var n = xn(e);
        n[0] -= t, Ir(n);
        var r = Io(-n[1]);
        return ((-n[2] < 0 ? -r : r) + 2 * Math.PI - Et) % (2 * Math.PI);
      }
      u.geo.distance = function(t, e) {
        var n = (e[0] - t[0]) * Wt, r = t[1] * Wt, i = e[1] * Wt, o = Math.sin(n), s = Math.cos(n), a = Math.sin(r), l = Math.cos(r), c = Math.sin(i), f = Math.cos(i), d;
        return Math.atan2(Math.sqrt((d = f * o) * d + (d = l * c - a * f * s) * d), a * c + l * f * s);
      }, u.geo.graticule = function() {
        var t, e, n, r, i, o, s, a, l = 10, c = l, f = 90, d = 360, p, _, b, h, m = 2.5;
        function v() {
          return {
            type: "MultiLineString",
            coordinates: x()
          };
        }
        function x() {
          return u.range(Math.ceil(r / f) * f, n, f).map(b).concat(u.range(Math.ceil(a / d) * d, s, d).map(h)).concat(u.range(Math.ceil(e / l) * l, t, l).filter(function(y) {
            return Q(y % f) > Et;
          }).map(p)).concat(u.range(Math.ceil(o / c) * c, i, c).filter(function(y) {
            return Q(y % d) > Et;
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
            coordinates: [b(r).concat(h(s).slice(1), b(n).reverse().slice(1), h(a).reverse().slice(1))]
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
          return arguments.length ? (m = +y, p = La(o, i, 90), _ = Da(e, t, m), b = La(a, s, 90), h = Da(r, n, m), v) : m;
        }, v.majorExtent([[-180, -90 + Et], [180, 90 - Et]]).minorExtent([[-180, -80 - Et], [180, 80 + Et]]);
      };
      function La(t, e, n) {
        var r = u.range(t, e - Et, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [i, o];
          });
        };
      }
      function Da(t, e, n) {
        var r = u.range(t, e - Et, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [o, i];
          });
        };
      }
      function Zi(t) {
        return t.source;
      }
      function Ki(t) {
        return t.target;
      }
      u.geo.greatArc = function() {
        var t = Zi, e, n = Ki, r;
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
        return mu(t[0] * Wt, t[1] * Wt, e[0] * Wt, e[1] * Wt);
      };
      function mu(t, e, n, r) {
        var i = Math.cos(e), o = Math.sin(e), s = Math.cos(r), a = Math.sin(r), l = i * Math.cos(t), c = i * Math.sin(t), f = s * Math.cos(n), d = s * Math.sin(n), p = 2 * Math.asin(Math.sqrt(Uo(r - e) + i * s * Uo(n - t))), _ = 1 / Math.sin(p), b = p ? function(h) {
          var m = Math.sin(h *= p) * _, v = Math.sin(p - h) * _, x = v * l + m * f, y = v * c + m * d, w = v * o + m * a;
          return [Math.atan2(y, x) * ae, Math.atan2(w, Math.sqrt(x * x + y * y)) * ae];
        } : function() {
          return [t * ae, e * ae];
        };
        return b.distance = p, b;
      }
      u.geo.length = function(t) {
        return Ji = 0, u.geo.stream(t, jn), Ji;
      };
      var Ji, jn = {
        sphere: ft,
        point: ft,
        lineStart: _u,
        lineEnd: ft,
        polygonStart: ft,
        polygonEnd: ft
      };
      function _u() {
        var t, e, n;
        jn.point = function(i, o) {
          t = i * Wt, e = Math.sin(o *= Wt), n = Math.cos(o), jn.point = r;
        }, jn.lineEnd = function() {
          jn.point = jn.lineEnd = ft;
        };
        function r(i, o) {
          var s = Math.sin(o *= Wt), a = Math.cos(o), l = Q((i *= Wt) - t), c = Math.cos(l);
          Ji += Math.atan2(Math.sqrt((l = a * Math.sin(l)) * l + (l = n * s - e * a * c) * l), e * s + n * a * c), t = i, e = s, n = a;
        }
      }
      function ur(t, e) {
        function n(r, i) {
          var o = Math.cos(r), s = Math.cos(i), a = t(o * s);
          return [a * s * Math.sin(r), a * Math.sin(i)];
        }
        return n.invert = function(r, i) {
          var o = Math.sqrt(r * r + i * i), s = e(o), a = Math.sin(s), l = Math.cos(s);
          return [Math.atan2(r * a, o * l), Math.asin(o && i * a / o)];
        }, n;
      }
      var qa = ur(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (u.geo.azimuthalEqualArea = function() {
        return fn(qa);
      }).raw = qa;
      var Ba = ur(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, Ct);
      (u.geo.azimuthalEquidistant = function() {
        return fn(Ba);
      }).raw = Ba;
      function Ia(t, e) {
        var n = Math.cos(t), r = function(a) {
          return Math.tan(Qt / 4 + a / 2);
        }, i = t === e ? Math.sin(t) : Math.log(n / Math.cos(e)) / Math.log(r(e) / r(t)), o = n * Math.pow(r(t), i) / i;
        if (!i) return Zr;
        function s(a, l) {
          o > 0 ? l < -le + Et && (l = -le + Et) : l > le - Et && (l = le - Et);
          var c = o / Math.pow(r(l), i);
          return [c * Math.sin(i * a), o - c * Math.cos(i * a)];
        }
        return s.invert = function(a, l) {
          var c = o - l, f = Bo(i) * Math.sqrt(a * a + c * c);
          return [Math.atan2(a, c) / i, 2 * Math.atan(Math.pow(o / f, 1 / i)) - le];
        }, s;
      }
      (u.geo.conicConformal = function() {
        return Gi(Ia);
      }).raw = Ia;
      function ja(t, e) {
        var n = Math.cos(t), r = t === e ? Math.sin(t) : (n - Math.cos(e)) / (e - t), i = n / r + t;
        if (Q(r) < Et) return lr;
        function o(s, a) {
          var l = i - a;
          return [l * Math.sin(r * s), i - l * Math.cos(r * s)];
        }
        return o.invert = function(s, a) {
          var l = i - a;
          return [Math.atan2(s, l) / r, i - Bo(r) * Math.sqrt(s * s + l * l)];
        }, o;
      }
      (u.geo.conicEquidistant = function() {
        return Gi(ja);
      }).raw = ja;
      var Ua = ur(function(t) {
        return 1 / t;
      }, Math.atan);
      (u.geo.gnomonic = function() {
        return fn(Ua);
      }).raw = Ua;
      function Zr(t, e) {
        return [t, Math.log(Math.tan(Qt / 4 + e / 2))];
      }
      Zr.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - le];
      };
      function Ha(t) {
        var e = fn(t), n = e.scale, r = e.translate, i = e.clipExtent, o;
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
              var l = Qt * n(), c = r();
              i([[c[0] - l, c[1] - l], [c[0] + l, c[1] + l]]);
            }
          } else o && (a = null);
          return a;
        }, e.clipExtent(null);
      }
      (u.geo.mercator = function() {
        return Ha(Zr);
      }).raw = Zr;
      var Ga = ur(function() {
        return 1;
      }, Math.asin);
      (u.geo.orthographic = function() {
        return fn(Ga);
      }).raw = Ga;
      var Ya = ur(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (u.geo.stereographic = function() {
        return fn(Ya);
      }).raw = Ya;
      function to(t, e) {
        return [Math.log(Math.tan(Qt / 4 + e / 2)), -t];
      }
      to.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - le];
      }, (u.geo.transverseMercator = function() {
        var t = Ha(to), e = t.center, n = t.rotate;
        return t.center = function(r) {
          return r ? e([-r[1], r[0]]) : (r = e(), [r[1], -r[0]]);
        }, t.rotate = function(r) {
          return r ? n([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = n(), [r[0], r[1], r[2] - 90]);
        }, n([0, 0, 90]);
      }).raw = to, u.geom = {};
      function Un(t) {
        return t[0];
      }
      function cr(t) {
        return t[1];
      }
      u.geom.hull = function(t) {
        var e = Un, n = cr;
        if (arguments.length) return r(t);
        function r(i) {
          if (i.length < 3) return [];
          var o = re(e), s = re(n), a, l = i.length, c = [], f = [];
          for (a = 0; a < l; a++)
            c.push([+o.call(this, i[a], a), +s.call(this, i[a], a), a]);
          for (c.sort(vu), a = 0; a < l; a++) f.push([c[a][0], -c[a][1]]);
          var d = Wa(c), p = Wa(f), _ = p[0] === d[0], b = p[p.length - 1] === d[d.length - 1], h = [];
          for (a = d.length - 1; a >= 0; --a) h.push(i[c[d[a]][2]]);
          for (a = +_; a < p.length - b; ++a) h.push(i[c[p[a]][2]]);
          return h;
        }
        return r.x = function(i) {
          return arguments.length ? (e = i, r) : e;
        }, r.y = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r;
      };
      function Wa(t) {
        for (var e = t.length, n = [0, 1], r = 2, i = 2; i < e; i++) {
          for (; r > 1 && Si(t[n[r - 2]], t[n[r - 1]], t[i]) <= 0; ) --r;
          n[r++] = i;
        }
        return n.slice(0, r);
      }
      function vu(t, e) {
        return t[0] - e[0] || t[1] - e[1];
      }
      u.geom.polygon = function(t) {
        return mt(t, Kr), t;
      };
      var Kr = u.geom.polygon.prototype = [];
      Kr.area = function() {
        for (var t = -1, e = this.length, n, r = this[e - 1], i = 0; ++t < e; )
          n = r, r = this[t], i += n[1] * r[0] - n[0] * r[1];
        return i * 0.5;
      }, Kr.centroid = function(t) {
        var e = -1, n = this.length, r = 0, i = 0, o, s = this[n - 1], a;
        for (arguments.length || (t = -1 / (6 * this.area())); ++e < n; )
          o = s, s = this[e], a = o[0] * s[1] - s[0] * o[1], r += (o[0] + s[0]) * a, i += (o[1] + s[1]) * a;
        return [r * t, i * t];
      }, Kr.clip = function(t) {
        for (var e, n = Va(t), r = -1, i = this.length - Va(this), o, s, a = this[i - 1], l, c, f; ++r < i; ) {
          for (e = t.slice(), t.length = 0, l = this[r], c = e[(s = e.length - n) - 1], o = -1; ++o < s; )
            f = e[o], eo(f, a, l) ? (eo(c, a, l) || t.push(no(c, f, a, l)), t.push(f)) : eo(c, a, l) && t.push(no(c, f, a, l)), c = f;
          n && t.push(t[0]), a = l;
        }
        return t;
      };
      function eo(t, e, n) {
        return (n[0] - e[0]) * (t[1] - e[1]) < (n[1] - e[1]) * (t[0] - e[0]);
      }
      function no(t, e, n, r) {
        var i = t[0], o = n[0], s = e[0] - i, a = r[0] - o, l = t[1], c = n[1], f = e[1] - l, d = r[1] - c, p = (a * (l - c) - d * (i - o)) / (d * s - a * f);
        return [i + p * s, l + p * f];
      }
      function Va(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var Hn, Cn, Gn, Qa = [], ro, fr, Xa = [];
      function yu() {
        ei(this), this.edge = this.site = this.circle = null;
      }
      function Za(t) {
        var e = Qa.pop() || new yu();
        return e.site = t, e;
      }
      function io(t) {
        Wn(t), Gn.remove(t), Qa.push(t), ei(t);
      }
      function wu(t) {
        var e = t.circle, n = e.x, r = e.cy, i = {
          x: n,
          y: r
        }, o = t.P, s = t.N, a = [t];
        io(t);
        for (var l = o; l.circle && Q(n - l.circle.x) < Et && Q(r - l.circle.cy) < Et; )
          o = l.P, a.unshift(l), io(l), l = o;
        a.unshift(l), Wn(l);
        for (var c = s; c.circle && Q(n - c.circle.x) < Et && Q(r - c.circle.cy) < Et; )
          s = c.N, a.push(c), io(c), c = s;
        a.push(c), Wn(c);
        var f = a.length, d;
        for (d = 1; d < f; ++d)
          c = a[d], l = a[d - 1], Jr(c.edge, l.site, c.site, i);
        l = a[0], c = a[f - 1], c.edge = dr(l.site, c.site, null, i), Yn(l), Yn(c);
      }
      function bu(t) {
        for (var e = t.x, n = t.y, r, i, o, s, a = Gn._; a; )
          if (o = Ka(a, n) - e, o > Et) a = a.L;
          else if (s = e - xu(a, n), s > Et) {
            if (!a.R) {
              r = a;
              break;
            }
            a = a.R;
          } else {
            o > -Et ? (r = a.P, i = a) : s > -Et ? (r = a, i = a.N) : r = i = a;
            break;
          }
        var l = Za(t);
        if (Gn.insert(r, l), !(!r && !i)) {
          if (r === i) {
            Wn(r), i = Za(r.site), Gn.insert(l, i), l.edge = i.edge = dr(r.site, l.site), Yn(r), Yn(i);
            return;
          }
          if (!i) {
            l.edge = dr(r.site, l.site);
            return;
          }
          Wn(r), Wn(i);
          var c = r.site, f = c.x, d = c.y, p = t.x - f, _ = t.y - d, b = i.site, h = b.x - f, m = b.y - d, v = 2 * (p * m - _ * h), x = p * p + _ * _, y = h * h + m * m, w = {
            x: (m * x - _ * y) / v + f,
            y: (p * y - h * x) / v + d
          };
          Jr(i.edge, c, b, w), l.edge = dr(c, t, null, w), i.edge = dr(t, b, null, w), Yn(r), Yn(i);
        }
      }
      function Ka(t, e) {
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
      function xu(t, e) {
        var n = t.N;
        if (n) return Ka(n, e);
        var r = t.site;
        return r.y === e ? r.x : 1 / 0;
      }
      function Ja(t) {
        this.site = t, this.edges = [];
      }
      Ja.prototype.prepare = function() {
        for (var t = this.edges, e = t.length, n; e--; )
          n = t[e].edge, (!n.b || !n.a) && t.splice(e, 1);
        return t.sort(ts), t.length;
      };
      function Mu(t) {
        for (var e = t[0][0], n = t[1][0], r = t[0][1], i = t[1][1], o, s, a, l, c = Cn, f = c.length, d, p, _, b, h, m; f--; )
          if (d = c[f], !(!d || !d.prepare()))
            for (_ = d.edges, b = _.length, p = 0; p < b; )
              m = _[p].end(), a = m.x, l = m.y, h = _[++p % b].start(), o = h.x, s = h.y, (Q(a - o) > Et || Q(l - s) > Et) && (_.splice(p, 0, new ti($u(d.site, m, Q(a - e) < Et && i - l > Et ? {
                x: e,
                y: Q(o - e) < Et ? s : i
              } : Q(l - i) < Et && n - a > Et ? {
                x: Q(s - i) < Et ? o : n,
                y: i
              } : Q(a - n) < Et && l - r > Et ? {
                x: n,
                y: Q(o - n) < Et ? s : r
              } : Q(l - r) < Et && a - e > Et ? {
                x: Q(s - r) < Et ? o : e,
                y: r
              } : null), d.site, null)), ++b);
      }
      function ts(t, e) {
        return e.angle - t.angle;
      }
      function ku() {
        ei(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function Yn(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var r = e.site, i = t.site, o = n.site;
          if (r !== o) {
            var s = i.x, a = i.y, l = r.x - s, c = r.y - a, f = o.x - s, m = o.y - a, d = 2 * (l * m - c * f);
            if (!(d >= -br)) {
              var p = l * l + c * c, _ = f * f + m * m, b = (m * p - c * _) / d, h = (l * _ - f * p) / d, m = h + a, v = Xa.pop() || new ku();
              v.arc = t, v.site = i, v.x = b + s, v.y = m + Math.sqrt(b * b + h * h), v.cy = m, t.circle = v;
              for (var x = null, y = fr._; y; )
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
              fr.insert(x, v), x || (ro = v);
            }
          }
        }
      }
      function Wn(t) {
        var e = t.circle;
        e && (e.P || (ro = e.N), fr.remove(e), Xa.push(e), ei(e), t.circle = null);
      }
      function Su(t) {
        for (var e = Hn, n = xa(t[0][0], t[0][1], t[1][0], t[1][1]), r = e.length, i; r--; )
          i = e[r], (!Cu(i, t) || !n(i) || Q(i.a.x - i.b.x) < Et && Q(i.a.y - i.b.y) < Et) && (i.a = i.b = null, e.splice(r, 1));
      }
      function Cu(t, e) {
        var n = t.b;
        if (n) return !0;
        var r = t.a, i = e[0][0], o = e[1][0], s = e[0][1], a = e[1][1], l = t.l, c = t.r, f = l.x, d = l.y, p = c.x, _ = c.y, b = (f + p) / 2, h = (d + _) / 2, m, v;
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
        } else if (m = (f - p) / (_ - d), v = h - m * b, m < -1 || m > 1)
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
      function es(t, e) {
        this.l = t, this.r = e, this.a = this.b = null;
      }
      function dr(t, e, n, r) {
        var i = new es(t, e);
        return Hn.push(i), n && Jr(i, t, e, n), r && Jr(i, e, t, r), Cn[t.i].edges.push(new ti(i, t, e)), Cn[e.i].edges.push(new ti(i, e, t)), i;
      }
      function $u(t, e, n) {
        var r = new es(t, null);
        return r.a = e, r.b = n, Hn.push(r), r;
      }
      function Jr(t, e, n, r) {
        !t.a && !t.b ? (t.a = r, t.l = e, t.r = n) : t.l === n ? t.b = r : t.a = r;
      }
      function ti(t, e, n) {
        var r = t.a, i = t.b;
        this.edge = t, this.site = e, this.angle = n ? Math.atan2(n.y - e.y, n.x - e.x) : t.l === e ? Math.atan2(i.x - r.x, r.y - i.y) : Math.atan2(r.x - i.x, i.y - r.y);
      }
      ti.prototype = {
        start: function() {
          return this.edge.l === this.site ? this.edge.a : this.edge.b;
        },
        end: function() {
          return this.edge.l === this.site ? this.edge.b : this.edge.a;
        }
      };
      function oo() {
        this._ = null;
      }
      function ei(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      oo.prototype = {
        insert: function(t, e) {
          var n, r, i;
          if (t) {
            if (e.P = t, e.N = t.N, t.N && (t.N.P = e), t.N = e, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = e;
            } else
              t.R = e;
            n = t;
          } else this._ ? (t = ns(this._), e.P = null, e.N = t, t.P = t.L = e, n = t) : (e.P = e.N = null, this._ = e, n = null);
          for (e.L = e.R = null, e.U = n, e.C = !0, t = e; n && n.C; )
            r = n.U, n === r.L ? (i = r.R, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.R && (pr(this, n), t = n, n = t.U), n.C = !1, r.C = !0, hr(this, r))) : (i = r.L, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.L && (hr(this, n), t = n, n = t.U), n.C = !1, r.C = !0, pr(this, r))), n = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var e = t.U, n, r = t.L, i = t.R, o, s;
          if (r ? i ? o = ns(i) : o = r : o = i, e ? e.L === t ? e.L = o : e.R = o : this._ = o, r && i ? (s = o.C, o.C = t.C, o.L = r, r.U = o, o !== i ? (e = o.U, o.U = t.U, t = o.R, e.L = t, o.R = i, i.U = o) : (o.U = e, e = o, t = o.R)) : (s = t.C, t = o), t && (t.U = e), !s) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === e.L) {
                if (n = e.R, n.C && (n.C = !1, e.C = !0, pr(this, e), n = e.R), n.L && n.L.C || n.R && n.R.C) {
                  (!n.R || !n.R.C) && (n.L.C = !1, n.C = !0, hr(this, n), n = e.R), n.C = e.C, e.C = n.R.C = !1, pr(this, e), t = this._;
                  break;
                }
              } else if (n = e.L, n.C && (n.C = !1, e.C = !0, hr(this, e), n = e.L), n.L && n.L.C || n.R && n.R.C) {
                (!n.L || !n.L.C) && (n.R.C = !1, n.C = !0, pr(this, n), n = e.L), n.C = e.C, e.C = n.L.C = !1, hr(this, e), t = this._;
                break;
              }
              n.C = !0, t = e, e = e.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function pr(t, e) {
        var n = e, r = e.R, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.R = r.L, n.R && (n.R.U = n), r.L = n;
      }
      function hr(t, e) {
        var n = e, r = e.L, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.L = r.R, n.L && (n.L.U = n), r.R = n;
      }
      function ns(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function ao(t, e) {
        var n = t.sort(Eu).pop(), r, i, o;
        for (Hn = [], Cn = new Array(t.length), Gn = new oo(), fr = new oo(); ; )
          if (o = ro, n && (!o || n.y < o.y || n.y === o.y && n.x < o.x))
            (n.x !== r || n.y !== i) && (Cn[n.i] = new Ja(n), bu(n), r = n.x, i = n.y), n = t.pop();
          else if (o)
            wu(o.arc);
          else
            break;
        e && (Su(e), Mu(e));
        var s = {
          cells: Cn,
          edges: Hn
        };
        return Gn = fr = Hn = Cn = null, s;
      }
      function Eu(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      u.geom.voronoi = function(t) {
        var e = Un, n = cr, r = e, i = n, o = ni;
        if (t) return s(t);
        function s(l) {
          var c = new Array(l.length), f = o[0][0], d = o[0][1], p = o[1][0], _ = o[1][1];
          return ao(a(l), o).cells.forEach(function(b, h) {
            var m = b.edges, v = b.site, x = c[h] = m.length ? m.map(function(y) {
              var w = y.start();
              return [w.x, w.y];
            }) : v.x >= f && v.x <= p && v.y >= d && v.y <= _ ? [[f, _], [p, _], [p, d], [f, d]] : [];
            x.point = l[h];
          }), c;
        }
        function a(l) {
          return l.map(function(c, f) {
            return {
              x: Math.round(r(c, f) / Et) * Et,
              y: Math.round(i(c, f) / Et) * Et,
              i: f
            };
          });
        }
        return s.links = function(l) {
          return ao(a(l)).edges.filter(function(c) {
            return c.l && c.r;
          }).map(function(c) {
            return {
              source: l[c.l.i],
              target: l[c.r.i]
            };
          });
        }, s.triangles = function(l) {
          var c = [];
          return ao(a(l)).cells.forEach(function(f, d) {
            for (var p = f.site, _ = f.edges.sort(ts), b = -1, h = _.length, m, v = _[h - 1].edge, x = v.l === p ? v.r : v.l; ++b < h; )
              m = x, v = _[b].edge, x = v.l === p ? v.r : v.l, d < m.i && d < x.i && Au(p, m, x) < 0 && c.push([l[d], l[m.i], l[x.i]]);
          }), c;
        }, s.x = function(l) {
          return arguments.length ? (r = re(e = l), s) : e;
        }, s.y = function(l) {
          return arguments.length ? (i = re(n = l), s) : n;
        }, s.clipExtent = function(l) {
          return arguments.length ? (o = l ?? ni, s) : o === ni ? null : o;
        }, s.size = function(l) {
          return arguments.length ? s.clipExtent(l && [[0, 0], l]) : o === ni ? null : o && o[1];
        }, s;
      };
      var ni = [[-1e6, -1e6], [1e6, 1e6]];
      function Au(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      u.geom.delaunay = function(t) {
        return u.geom.voronoi().triangles(t);
      }, u.geom.quadtree = function(t, e, n, r, i) {
        var o = Un, s = cr, a;
        if (a = arguments.length)
          return o = zu, s = Nu, a === 3 && (i = n, r = e, n = e = 0), l(t);
        function l(c) {
          var f, d = re(o), p = re(s), _, b, h, m, v, x, y, w;
          if (e != null)
            v = e, x = n, y = r, w = i;
          else if (y = w = -(v = x = 1 / 0), _ = [], b = [], m = c.length, a) for (h = 0; h < m; ++h)
            f = c[h], f.x < v && (v = f.x), f.y < x && (x = f.y), f.x > y && (y = f.x), f.y > w && (w = f.y), _.push(f.x), b.push(f.y);
          else for (h = 0; h < m; ++h) {
            var R = +d(f = c[h], h), N = +p(f, h);
            R < v && (v = R), N < x && (x = N), R > y && (y = R), N > w && (w = N), _.push(R), b.push(N);
          }
          var A = y - v, C = w - x;
          A > C ? w = x + A : y = v + C;
          function W(lt, gt, j, Z, ot, U, nt, zt) {
            if (!(isNaN(j) || isNaN(Z)))
              if (lt.leaf) {
                var Ht = lt.x, Xt = lt.y;
                if (Ht != null)
                  if (Q(Ht - j) + Q(Xt - Z) < 0.01)
                    J(lt, gt, j, Z, ot, U, nt, zt);
                  else {
                    var Kt = lt.point;
                    lt.x = lt.y = lt.point = null, J(lt, Kt, Ht, Xt, ot, U, nt, zt), J(lt, gt, j, Z, ot, U, nt, zt);
                  }
                else
                  lt.x = j, lt.y = Z, lt.point = gt;
              } else
                J(lt, gt, j, Z, ot, U, nt, zt);
          }
          function J(lt, gt, j, Z, ot, U, nt, zt) {
            var Ht = (ot + nt) * 0.5, Xt = (U + zt) * 0.5, Kt = j >= Ht, ie = Z >= Xt, Me = ie << 1 | Kt;
            lt.leaf = !1, lt = lt.nodes[Me] || (lt.nodes[Me] = rs()), Kt ? ot = Ht : nt = Ht, ie ? U = Xt : zt = Xt, W(lt, gt, j, Z, ot, U, nt, zt);
          }
          var Mt = rs();
          if (Mt.add = function(lt) {
            W(Mt, lt, +d(lt, ++h), +p(lt, h), v, x, y, w);
          }, Mt.visit = function(lt) {
            gr(lt, Mt, v, x, y, w);
          }, Mt.find = function(lt) {
            return Tu(Mt, lt[0], lt[1], v, x, y, w);
          }, h = -1, e == null) {
            for (; ++h < m; )
              W(Mt, c[h], _[h], b[h], v, x, y, w);
            --h;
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
      function Nu(t) {
        return t.y;
      }
      function rs() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function gr(t, e, n, r, i, o) {
        if (!t(e, n, r, i, o)) {
          var s = (n + i) * 0.5, a = (r + o) * 0.5, l = e.nodes;
          l[0] && gr(t, l[0], n, r, s, a), l[1] && gr(t, l[1], s, r, i, a), l[2] && gr(t, l[2], n, a, s, o), l[3] && gr(t, l[3], s, a, i, o);
        }
      }
      function Tu(t, e, n, r, i, o, s) {
        var a = 1 / 0, l;
        return (function c(f, d, p, _, b) {
          if (!(d > o || p > s || _ < r || b < i)) {
            if (h = f.point) {
              var h, m = e - f.x, v = n - f.y, x = m * m + v * v;
              if (x < a) {
                var y = Math.sqrt(a = x);
                r = e - y, i = n - y, o = e + y, s = n + y, l = h;
              }
            }
            for (var w = f.nodes, R = (d + _) * 0.5, N = (p + b) * 0.5, A = e >= R, C = n >= N, W = C << 1 | A, J = W + 4; W < J; ++W)
              if (f = w[W & 3]) switch (W & 3) {
                case 0:
                  c(f, d, p, R, N);
                  break;
                case 1:
                  c(f, R, p, _, N);
                  break;
                case 2:
                  c(f, d, N, R, b);
                  break;
                case 3:
                  c(f, R, N, _, b);
                  break;
              }
          }
        })(t, r, i, o, s), l;
      }
      u.interpolateRgb = so;
      function so(t, e) {
        t = u.rgb(t), e = u.rgb(e);
        var n = t.r, r = t.g, i = t.b, o = e.r - n, s = e.g - r, a = e.b - i;
        return function(l) {
          return "#" + Dn(Math.round(n + o * l)) + Dn(Math.round(r + s * l)) + Dn(Math.round(i + a * l));
        };
      }
      u.interpolateObject = is;
      function is(t, e) {
        var n = {}, r = {}, i;
        for (i in t)
          i in e ? n[i] = $n(t[i], e[i]) : r[i] = t[i];
        for (i in e)
          i in t || (r[i] = e[i]);
        return function(o) {
          for (i in n) r[i] = n[i](o);
          return r;
        };
      }
      u.interpolateNumber = on;
      function on(t, e) {
        return t = +t, e = +e, function(n) {
          return t * (1 - n) + e * n;
        };
      }
      u.interpolateString = os;
      function os(t, e) {
        var n = lo.lastIndex = uo.lastIndex = 0, r, i, o, s = -1, a = [], l = [];
        for (t = t + "", e = e + ""; (r = lo.exec(t)) && (i = uo.exec(e)); )
          (o = i.index) > n && (o = e.slice(n, o), a[s] ? a[s] += o : a[++s] = o), (r = r[0]) === (i = i[0]) ? a[s] ? a[s] += i : a[++s] = i : (a[++s] = null, l.push({
            i: s,
            x: on(r, i)
          })), n = uo.lastIndex;
        return n < e.length && (o = e.slice(n), a[s] ? a[s] += o : a[++s] = o), a.length < 2 ? l[0] ? (e = l[0].x, function(c) {
          return e(c) + "";
        }) : function() {
          return e;
        } : (e = l.length, function(c) {
          for (var f = 0, d; f < e; ++f) a[(d = l[f]).i] = d.x(c);
          return a.join("");
        });
      }
      var lo = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, uo = new RegExp(lo.source, "g");
      u.interpolate = $n;
      function $n(t, e) {
        for (var n = u.interpolators.length, r; --n >= 0 && !(r = u.interpolators[n](t, e)); ) ;
        return r;
      }
      u.interpolators = [function(t, e) {
        var n = typeof e;
        return (n === "string" ? Cr.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? so : os : e instanceof yn ? so : Array.isArray(e) ? ri : n === "object" && isNaN(e) ? is : on)(t, e);
      }], u.interpolateArray = ri;
      function ri(t, e) {
        var n = [], r = [], i = t.length, o = e.length, s = Math.min(t.length, e.length), a;
        for (a = 0; a < s; ++a) n.push($n(t[a], e[a]));
        for (; a < i; ++a) r[a] = t[a];
        for (; a < o; ++a) r[a] = e[a];
        return function(l) {
          for (a = 0; a < s; ++a) r[a] = n[a](l);
          return r;
        };
      }
      var as = function() {
        return Ct;
      }, Ru = u.map({
        linear: as,
        poly: qu,
        quad: function() {
          return Fu;
        },
        cubic: function() {
          return Lu;
        },
        sin: function() {
          return Bu;
        },
        exp: function() {
          return Iu;
        },
        circle: function() {
          return ju;
        },
        elastic: Uu,
        back: Hu,
        bounce: function() {
          return Gu;
        }
      }), Ou = u.map({
        in: Ct,
        out: ss,
        "in-out": ls,
        "out-in": function(t) {
          return ls(ss(t));
        }
      });
      u.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, r = e >= 0 ? t.slice(e + 1) : "in";
        return n = Ru.get(n) || as, r = Ou.get(r) || Ct, Pu(r(n.apply(null, M.call(arguments, 1))));
      };
      function Pu(t) {
        return function(e) {
          return e <= 0 ? 0 : e >= 1 ? 1 : t(e);
        };
      }
      function ss(t) {
        return function(e) {
          return 1 - t(1 - e);
        };
      }
      function ls(t) {
        return function(e) {
          return 0.5 * (e < 0.5 ? t(2 * e) : 2 - t(2 - 2 * e));
        };
      }
      function Fu(t) {
        return t * t;
      }
      function Lu(t) {
        return t * t * t;
      }
      function Du(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var e = t * t, n = e * t;
        return 4 * (t < 0.5 ? n : 3 * (t - e) + n - 0.75);
      }
      function qu(t) {
        return function(e) {
          return Math.pow(e, t);
        };
      }
      function Bu(t) {
        return 1 - Math.cos(t * le);
      }
      function Iu(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function ju(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function Uu(t, e) {
        var n;
        return arguments.length < 2 && (e = 0.45), arguments.length ? n = e / Oe * Math.asin(1 / t) : (t = 1, n = e / 4), function(r) {
          return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - n) * Oe / e);
        };
      }
      function Hu(t) {
        return t || (t = 1.70158), function(e) {
          return e * e * ((t + 1) * e - t);
        };
      }
      function Gu(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      u.interpolateHcl = Yu;
      function Yu(t, e) {
        t = u.hcl(t), e = u.hcl(e);
        var n = t.h, r = t.c, i = t.l, o = e.h - n, s = e.c - r, a = e.l - i;
        return isNaN(s) && (s = 0, r = isNaN(r) ? e.c : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(l) {
          return Ni(n + o * l, r + s * l, i + a * l) + "";
        };
      }
      u.interpolateHsl = Wu;
      function Wu(t, e) {
        t = u.hsl(t), e = u.hsl(e);
        var n = t.h, r = t.s, i = t.l, o = e.h - n, s = e.s - r, a = e.l - i;
        return isNaN(s) && (s = 0, r = isNaN(r) ? e.s : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(l) {
          return Ai(n + o * l, r + s * l, i + a * l) + "";
        };
      }
      u.interpolateLab = Vu;
      function Vu(t, e) {
        t = u.lab(t), e = u.lab(e);
        var n = t.l, r = t.a, i = t.b, o = e.l - n, s = e.a - r, a = e.b - i;
        return function(l) {
          return Qo(n + o * l, r + s * l, i + a * l) + "";
        };
      }
      u.interpolateRound = us;
      function us(t, e) {
        return e -= t, function(n) {
          return Math.round(t + e * n);
        };
      }
      u.transform = function(t) {
        var e = D.createElementNS(u.ns.prefix.svg, "g");
        return (u.transform = function(n) {
          if (n != null) {
            e.setAttribute("transform", n);
            var r = e.transform.baseVal.consolidate();
          }
          return new cs(r ? r.matrix : Xu);
        })(t);
      };
      function cs(t) {
        var e = [t.a, t.b], n = [t.c, t.d], r = ds(e), i = fs(e, n), o = ds(Qu(n, e, -i)) || 0;
        e[0] * n[1] < n[0] * e[1] && (e[0] *= -1, e[1] *= -1, r *= -1, i *= -1), this.rotate = (r ? Math.atan2(e[1], e[0]) : Math.atan2(-n[0], n[1])) * ae, this.translate = [t.e, t.f], this.scale = [r, o], this.skew = o ? Math.atan2(i, o) * ae : 0;
      }
      cs.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function fs(t, e) {
        return t[0] * e[0] + t[1] * e[1];
      }
      function ds(t) {
        var e = Math.sqrt(fs(t, t));
        return e && (t[0] /= e, t[1] /= e), e;
      }
      function Qu(t, e, n) {
        return t[0] += n * e[0], t[1] += n * e[1], t;
      }
      var Xu = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      u.interpolateTransform = ps;
      function Vn(t) {
        return t.length ? t.pop() + "," : "";
      }
      function Zu(t, e, n, r) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var i = n.push("translate(", null, ",", null, ")");
          r.push({
            i: i - 4,
            x: on(t[0], e[0])
          }, {
            i: i - 2,
            x: on(t[1], e[1])
          });
        } else (e[0] || e[1]) && n.push("translate(" + e + ")");
      }
      function Ku(t, e, n, r) {
        t !== e ? (t - e > 180 ? e += 360 : e - t > 180 && (t += 360), r.push({
          i: n.push(Vn(n) + "rotate(", null, ")") - 2,
          x: on(t, e)
        })) : e && n.push(Vn(n) + "rotate(" + e + ")");
      }
      function Ju(t, e, n, r) {
        t !== e ? r.push({
          i: n.push(Vn(n) + "skewX(", null, ")") - 2,
          x: on(t, e)
        }) : e && n.push(Vn(n) + "skewX(" + e + ")");
      }
      function tc(t, e, n, r) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var i = n.push(Vn(n) + "scale(", null, ",", null, ")");
          r.push({
            i: i - 4,
            x: on(t[0], e[0])
          }, {
            i: i - 2,
            x: on(t[1], e[1])
          });
        } else (e[0] !== 1 || e[1] !== 1) && n.push(Vn(n) + "scale(" + e + ")");
      }
      function ps(t, e) {
        var n = [], r = [];
        return t = u.transform(t), e = u.transform(e), Zu(t.translate, e.translate, n, r), Ku(t.rotate, e.rotate, n, r), Ju(t.skew, e.skew, n, r), tc(t.scale, e.scale, n, r), t = e = null, function(i) {
          for (var o = -1, s = r.length, a; ++o < s; ) n[(a = r[o]).i] = a.x(i);
          return n.join("");
        };
      }
      function ec(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return (n - t) / e;
        };
      }
      function nc(t, e) {
        return e = (e -= t = +t) || 1 / e, function(n) {
          return Math.max(0, Math.min(1, (n - t) / e));
        };
      }
      u.layout = {}, u.layout.bundle = function() {
        return function(t) {
          for (var e = [], n = -1, r = t.length; ++n < r; ) e.push(rc(t[n]));
          return e;
        };
      };
      function rc(t) {
        for (var e = t.source, n = t.target, r = ic(e, n), i = [e]; e !== r; )
          e = e.parent, i.push(e);
        for (var o = i.length; n !== r; )
          i.splice(o, 0, n), n = n.parent;
        return i;
      }
      function hs(t) {
        for (var e = [], n = t.parent; n != null; )
          e.push(t), t = n, n = n.parent;
        return e.push(t), e;
      }
      function ic(t, e) {
        if (t === e) return t;
        for (var n = hs(t), r = hs(e), i = n.pop(), o = r.pop(), s = null; i === o; )
          s = i, i = n.pop(), o = r.pop();
        return s;
      }
      u.layout.chord = function() {
        var t = {}, e, n, r, i, o = 0, s, a, l;
        function c() {
          var d = {}, p = [], _ = u.range(i), b = [], h, m, v, x, y;
          for (e = [], n = [], h = 0, x = -1; ++x < i; ) {
            for (m = 0, y = -1; ++y < i; )
              m += r[x][y];
            p.push(m), b.push(u.range(i)), h += m;
          }
          for (s && _.sort(function(Mt, lt) {
            return s(p[Mt], p[lt]);
          }), a && b.forEach(function(Mt, lt) {
            Mt.sort(function(gt, j) {
              return a(r[lt][gt], r[lt][j]);
            });
          }), h = (Oe - o * i) / h, m = 0, x = -1; ++x < i; ) {
            for (v = m, y = -1; ++y < i; ) {
              var w = _[x], R = b[w][y], N = r[w][R], A = m, C = m += N * h;
              d[w + "-" + R] = {
                index: w,
                subindex: R,
                startAngle: A,
                endAngle: C,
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
              var W = d[x + "-" + y], J = d[y + "-" + x];
              (W.value || J.value) && e.push(W.value < J.value ? {
                source: J,
                target: W
              } : {
                source: W,
                target: J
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
        var t = {}, e = u.dispatch("start", "tick", "end"), n, r = [1, 1], i, o, s = 0.9, a = uc, l = cc, c = -30, f = fc, d = 0.1, p = 0.64, _ = [], b = [], h, m, v;
        function x(w) {
          return function(R, N, A, C) {
            if (R.point !== w) {
              var W = R.cx - w.x, J = R.cy - w.y, Mt = C - N, lt = W * W + J * J;
              if (Mt * Mt / p < lt) {
                if (lt < f) {
                  var gt = R.charge / lt;
                  w.px -= W * gt, w.py -= J * gt;
                }
                return !0;
              }
              if (R.point && lt && lt < f) {
                var gt = R.pointCharge / lt;
                w.px -= W * gt, w.py -= J * gt;
              }
            }
            return !R.charge;
          };
        }
        t.tick = function() {
          if ((o *= 0.99) < 5e-3)
            return n = null, e.end({
              type: "end",
              alpha: o = 0
            }), !0;
          var w = _.length, R = b.length, N, A, C, W, J, Mt, lt, gt, j;
          for (A = 0; A < R; ++A)
            C = b[A], W = C.source, J = C.target, gt = J.x - W.x, j = J.y - W.y, (Mt = gt * gt + j * j) && (Mt = o * m[A] * ((Mt = Math.sqrt(Mt)) - h[A]) / Mt, gt *= Mt, j *= Mt, J.x -= gt * (lt = W.weight + J.weight ? W.weight / (W.weight + J.weight) : 0.5), J.y -= j * lt, W.x += gt * (lt = 1 - lt), W.y += j * lt);
          if ((lt = o * d) && (gt = r[0] / 2, j = r[1] / 2, A = -1, lt))
            for (; ++A < w; )
              C = _[A], C.x += (gt - C.x) * lt, C.y += (j - C.y) * lt;
          if (c)
            for (gs(N = u.geom.quadtree(_), o, v), A = -1; ++A < w; )
              (C = _[A]).fixed || N.visit(x(C));
          for (A = -1; ++A < w; )
            C = _[A], C.fixed ? (C.x = C.px, C.y = C.py) : (C.x -= (C.px - (C.px = C.x)) * s, C.y -= (C.py - (C.py = C.y)) * s);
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
          }), n = Tr(t.tick)), t) : o;
        }, t.start = function() {
          var w, R = _.length, N = b.length, A = r[0], C = r[1], W, J;
          for (w = 0; w < R; ++w)
            (J = _[w]).index = w, J.weight = 0;
          for (w = 0; w < N; ++w)
            J = b[w], typeof J.source == "number" && (J.source = _[J.source]), typeof J.target == "number" && (J.target = _[J.target]), ++J.source.weight, ++J.target.weight;
          for (w = 0; w < R; ++w)
            J = _[w], isNaN(J.x) && (J.x = Mt("x", A)), isNaN(J.y) && (J.y = Mt("y", C)), isNaN(J.px) && (J.px = J.x), isNaN(J.py) && (J.py = J.y);
          if (h = [], typeof a == "function") for (w = 0; w < N; ++w) h[w] = +a.call(this, b[w], w);
          else for (w = 0; w < N; ++w) h[w] = a;
          if (m = [], typeof l == "function") for (w = 0; w < N; ++w) m[w] = +l.call(this, b[w], w);
          else for (w = 0; w < N; ++w) m[w] = l;
          if (v = [], typeof c == "function") for (w = 0; w < R; ++w) v[w] = +c.call(this, _[w], w);
          else for (w = 0; w < R; ++w) v[w] = c;
          function Mt(lt, gt) {
            if (!W) {
              for (W = new Array(R), ot = 0; ot < R; ++ot)
                W[ot] = [];
              for (ot = 0; ot < N; ++ot) {
                var j = b[ot];
                W[j.source.index].push(j.target), W[j.target.index].push(j.source);
              }
            }
            for (var Z = W[w], ot = -1, U = Z.length, nt; ++ot < U; ) if (!isNaN(nt = Z[ot][lt])) return nt;
            return Math.random() * gt;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (i || (i = u.behavior.drag().origin(Ct).on("dragstart.force", oc).on("drag.force", y).on("dragend.force", ac)), !arguments.length) return i;
          this.on("mouseover.force", sc).on("mouseout.force", lc).call(i);
        };
        function y(w) {
          w.px = u.event.x, w.py = u.event.y, t.resume();
        }
        return u.rebind(t, e, "on");
      };
      function oc(t) {
        t.fixed |= 2;
      }
      function ac(t) {
        t.fixed &= -7;
      }
      function sc(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function lc(t) {
        t.fixed &= -5;
      }
      function gs(t, e, n) {
        var r = 0, i = 0;
        if (t.charge = 0, !t.leaf)
          for (var o = t.nodes, s = o.length, a = -1, l; ++a < s; )
            l = o[a], l != null && (gs(l, e, n), t.charge += l.charge, r += l.charge * l.cx, i += l.charge * l.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var c = e * n[t.point.index];
          t.charge += t.pointCharge = c, r += c * t.point.x, i += c * t.point.y;
        }
        t.cx = r / t.charge, t.cy = i / t.charge;
      }
      var uc = 20, cc = 1, fc = 1 / 0;
      u.layout.hierarchy = function() {
        var t = hc, e = dc, n = pc;
        function r(i) {
          var o = [i], s = [], a;
          for (i.depth = 0; (a = o.pop()) != null; )
            if (s.push(a), (c = e.call(r, a, a.depth)) && (l = c.length)) {
              for (var l, c, f; --l >= 0; )
                o.push(f = c[l]), f.parent = a, f.depth = a.depth + 1;
              n && (a.value = 0), a.children = c;
            } else
              n && (a.value = +n.call(r, a, a.depth) || 0), delete a.children;
          return Ze(i, function(d) {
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
          return n && (_r(i, function(o) {
            o.children && (o.value = 0);
          }), Ze(i, function(o) {
            var s;
            o.children || (o.value = +n.call(r, o, o.depth) || 0), (s = o.parent) && (s.value += o.value);
          })), i;
        }, r;
      };
      function mr(t, e) {
        return u.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = gc, t;
      }
      function _r(t, e) {
        for (var n = [t]; (t = n.pop()) != null; )
          if (e(t), (i = t.children) && (r = i.length))
            for (var r, i; --r >= 0; ) n.push(i[r]);
      }
      function Ze(t, e) {
        for (var n = [t], r = []; (t = n.pop()) != null; )
          if (r.push(t), (s = t.children) && (o = s.length))
            for (var i = -1, o, s; ++i < o; ) n.push(s[i]);
        for (; (t = r.pop()) != null; )
          e(t);
      }
      function dc(t) {
        return t.children;
      }
      function pc(t) {
        return t.value;
      }
      function hc(t, e) {
        return e.value - t.value;
      }
      function gc(t) {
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
        }, mr(i, t);
      }, u.layout.pie = function() {
        var t = Number, e = ms, n = 0, r = Oe, i = 0;
        function o(s) {
          var a = s.length, l = s.map(function(x, y) {
            return +t.call(o, x, y);
          }), c = +(typeof n == "function" ? n.apply(this, arguments) : n), f = (typeof r == "function" ? r.apply(this, arguments) : r) - c, d = Math.min(Math.abs(f) / a, +(typeof i == "function" ? i.apply(this, arguments) : i)), p = d * (f < 0 ? -1 : 1), _ = u.sum(l), b = _ ? (f - a * p) / _ : 0, h = u.range(a), m = [], v;
          return e != null && h.sort(e === ms ? function(x, y) {
            return l[y] - l[x];
          } : function(x, y) {
            return e(s[x], s[y]);
          }), h.forEach(function(x) {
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
      var ms = {};
      u.layout.stack = function() {
        var t = Ct, e = co, n = fo, r = vc, i = mc, o = _c;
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
          var p = n.call(s, f, l), _ = c[0].length, b, h, m, v;
          for (m = 0; m < _; ++m)
            for (r.call(s, c[0][m], v = p[m], f[0][m][1]), h = 1; h < b; ++h)
              r.call(s, c[h][m], v += f[h - 1][m][1], f[h][m][1]);
          return a;
        }
        return s.values = function(a) {
          return arguments.length ? (t = a, s) : t;
        }, s.order = function(a) {
          return arguments.length ? (e = typeof a == "function" ? a : yc.get(a) || co, s) : e;
        }, s.offset = function(a) {
          return arguments.length ? (n = typeof a == "function" ? a : wc.get(a) || fo, s) : n;
        }, s.x = function(a) {
          return arguments.length ? (i = a, s) : i;
        }, s.y = function(a) {
          return arguments.length ? (o = a, s) : o;
        }, s.out = function(a) {
          return arguments.length ? (r = a, s) : r;
        }, s;
      };
      function mc(t) {
        return t.x;
      }
      function _c(t) {
        return t.y;
      }
      function vc(t, e, n) {
        t.y0 = e, t.y = n;
      }
      var yc = u.map({
        "inside-out": function(t) {
          var e = t.length, n, r, i = t.map(bc), o = t.map(xc), s = u.range(e).sort(function(d, p) {
            return i[d] - i[p];
          }), a = 0, l = 0, c = [], f = [];
          for (n = 0; n < e; ++n)
            r = s[n], a < l ? (a += o[r], c.push(r)) : (l += o[r], f.push(r));
          return f.reverse().concat(c);
        },
        reverse: function(t) {
          return u.range(t.length).reverse();
        },
        default: co
      }), wc = u.map({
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
        zero: fo
      });
      function co(t) {
        return u.range(t.length);
      }
      function fo(t) {
        for (var e = -1, n = t[0].length, r = []; ++e < n; ) r[e] = 0;
        return r;
      }
      function bc(t) {
        for (var e = 1, n = 0, r = t[0][1], i, o = t.length; e < o; ++e)
          (i = t[e][1]) > r && (n = e, r = i);
        return n;
      }
      function xc(t) {
        return t.reduce(Mc, 0);
      }
      function Mc(t, e) {
        return t + e[1];
      }
      u.layout.histogram = function() {
        var t = !0, e = Number, n = Sc, r = kc;
        function i(o, p) {
          for (var a = [], l = o.map(e, this), c = n.call(this, l, p), f = r.call(this, c, l, p), d, p = -1, _ = l.length, b = f.length - 1, h = t ? 1 : 1 / _, m; ++p < b; )
            d = a[p] = [], d.dx = f[p + 1] - (d.x = f[p]), d.y = 0;
          if (b > 0)
            for (p = -1; ++p < _; )
              m = l[p], m >= c[0] && m <= c[1] && (d = a[u.bisect(f, m, 1, b) - 1], d.y += h, d.push(o[p]));
          return a;
        }
        return i.value = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, i.range = function(o) {
          return arguments.length ? (n = re(o), i) : n;
        }, i.bins = function(o) {
          return arguments.length ? (r = typeof o == "number" ? function(s) {
            return _s(s, o);
          } : re(o), i) : r;
        }, i.frequency = function(o) {
          return arguments.length ? (t = !!o, i) : t;
        }, i;
      };
      function kc(t, e) {
        return _s(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function _s(t, e) {
        for (var n = -1, r = +t[0], i = (t[1] - r) / e, o = []; ++n <= e; ) o[n] = i * n + r;
        return o;
      }
      function Sc(t) {
        return [u.min(t), u.max(t)];
      }
      u.layout.pack = function() {
        var t = u.layout.hierarchy().sort(Cc), e = 0, n = [1, 1], r;
        function i(o, s) {
          var a = t.call(this, o, s), l = a[0], c = n[0], f = n[1], d = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
            return r;
          };
          if (l.x = l.y = 0, Ze(l, function(_) {
            _.r = +d(_.value);
          }), Ze(l, ws), e) {
            var p = e * (r ? 1 : Math.max(2 * l.r / c, 2 * l.r / f)) / 2;
            Ze(l, function(_) {
              _.r += p;
            }), Ze(l, ws), Ze(l, function(_) {
              _.r -= p;
            });
          }
          return bs(l, c / 2, f / 2, r ? 1 : 1 / Math.max(2 * l.r / c, 2 * l.r / f)), a;
        }
        return i.size = function(o) {
          return arguments.length ? (n = o, i) : n;
        }, i.radius = function(o) {
          return arguments.length ? (r = o == null || typeof o == "function" ? o : +o, i) : r;
        }, i.padding = function(o) {
          return arguments.length ? (e = +o, i) : e;
        }, mr(i, t);
      };
      function Cc(t, e) {
        return t.value - e.value;
      }
      function po(t, e) {
        var n = t._pack_next;
        t._pack_next = e, e._pack_prev = t, e._pack_next = n, n._pack_prev = e;
      }
      function vs(t, e) {
        t._pack_next = e, e._pack_prev = t;
      }
      function ys(t, e) {
        var n = e.x - t.x, r = e.y - t.y, i = t.r + e.r;
        return 0.999 * i * i > n * n + r * r;
      }
      function ws(t) {
        if (!(e = t.children) || !(p = e.length)) return;
        var e, n = 1 / 0, r = -1 / 0, i = 1 / 0, o = -1 / 0, s, a, l, c, f, d, p;
        function _(w) {
          n = Math.min(w.x - w.r, n), r = Math.max(w.x + w.r, r), i = Math.min(w.y - w.r, i), o = Math.max(w.y + w.r, o);
        }
        if (e.forEach($c), s = e[0], s.x = -s.r, s.y = 0, _(s), p > 1 && (a = e[1], a.x = a.r, a.y = 0, _(a), p > 2))
          for (l = e[2], xs(s, a, l), _(l), po(s, l), s._pack_prev = l, po(l, a), a = s._pack_next, c = 3; c < p; c++) {
            xs(s, a, l = e[c]);
            var b = 0, h = 1, m = 1;
            for (f = a._pack_next; f !== a; f = f._pack_next, h++)
              if (ys(f, l)) {
                b = 1;
                break;
              }
            if (b == 1)
              for (d = s._pack_prev; d !== f._pack_prev && !ys(d, l); d = d._pack_prev, m++)
                ;
            b ? (h < m || h == m && a.r < s.r ? vs(s, a = f) : vs(s = d, a), c--) : (po(s, l), a = l, _(l));
          }
        var v = (n + r) / 2, x = (i + o) / 2, y = 0;
        for (c = 0; c < p; c++)
          l = e[c], l.x -= v, l.y -= x, y = Math.max(y, l.r + Math.sqrt(l.x * l.x + l.y * l.y));
        t.r = y, e.forEach(Ec);
      }
      function $c(t) {
        t._pack_next = t._pack_prev = t;
      }
      function Ec(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function bs(t, e, n, r) {
        var i = t.children;
        if (t.x = e += r * t.x, t.y = n += r * t.y, t.r *= r, i)
          for (var o = -1, s = i.length; ++o < s; ) bs(i[o], e, n, r);
      }
      function xs(t, e, n) {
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
        var t = u.layout.hierarchy().sort(null).value(null), e = Ms, n = [1, 1], r = null;
        function i(f, d) {
          var p = t.call(this, f, d), _ = p[0], b = o(_);
          if (Ze(b, s), b.parent.m = -b.z, _r(b, a), r) _r(_, c);
          else {
            var h = _, m = _, v = _;
            _r(_, function(R) {
              R.x < h.x && (h = R), R.x > m.x && (m = R), R.depth > v.depth && (v = R);
            });
            var x = e(h, m) / 2 - h.x, y = n[0] / (m.x + e(m, h) / 2 + x), w = n[1] / (v.depth || 1);
            _r(_, function(R) {
              R.x = (R.x + x) * y, R.y = R.depth * w;
            });
          }
          return p;
        }
        function o(f) {
          for (var d = {
            A: null,
            children: [f]
          }, p = [d], _; (_ = p.pop()) != null; )
            for (var b = _.children, h, m = 0, v = b.length; m < v; ++m)
              p.push((b[m] = h = {
                _: b[m],
                parent: _,
                children: (h = b[m].children) && h.slice() || [],
                A: null,
                a: null,
                z: 0,
                m: 0,
                c: 0,
                s: 0,
                t: null,
                i: m
              }).a = h);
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
            for (var _ = f, b = f, h = d, m = _.parent.children[0], v = _.m, x = b.m, y = h.m, w = m.m, R; h = go(h), _ = ho(_), h && _; )
              m = ho(m), b = go(b), b.a = f, R = h.z + y - _.z - v + e(h._, _._), R > 0 && (Ac(Nc(h, f, p), f, R), v += R, x += R), y += h.m, v += _.m, w += m.m, x += b.m;
            h && !go(b) && (b.t = h, b.m += y - x), _ && !ho(m) && (m.t = _, m.m += v - w, p = f);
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
        }, mr(i, t);
      };
      function Ms(t, e) {
        return t.parent == e.parent ? 1 : 2;
      }
      function ho(t) {
        var e = t.children;
        return e.length ? e[0] : t.t;
      }
      function go(t) {
        var e = t.children, n;
        return (n = e.length) ? e[n - 1] : t.t;
      }
      function Ac(t, e, n) {
        var r = n / (e.i - t.i);
        e.c -= r, e.s += n, t.c += r, e.z += n, e.m += n;
      }
      function zc(t) {
        for (var e = 0, n = 0, r = t.children, i = r.length, o; --i >= 0; )
          o = r[i], o.z += e, o.m += e, e += o.s + (n += o.c);
      }
      function Nc(t, e, n) {
        return t.a.parent === e.parent ? t.a : n;
      }
      u.layout.cluster = function() {
        var t = u.layout.hierarchy().sort(null).value(null), e = Ms, n = [1, 1], r = !1;
        function i(o, s) {
          var a = t.call(this, o, s), l = a[0], c, f = 0;
          Ze(l, function(h) {
            var m = h.children;
            m && m.length ? (h.x = Rc(m), h.y = Tc(m)) : (h.x = c ? f += e(h, c) : 0, h.y = 0, c = h);
          });
          var d = ks(l), p = Ss(l), _ = d.x - e(d, p) / 2, b = p.x + e(p, d) / 2;
          return Ze(l, r ? function(h) {
            h.x = (h.x - l.x) * n[0], h.y = (l.y - h.y) * n[1];
          } : function(h) {
            h.x = (h.x - _) / (b - _) * n[0], h.y = (1 - (l.y ? h.y / l.y : 1)) * n[1];
          }), a;
        }
        return i.separation = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, i.size = function(o) {
          return arguments.length ? (r = (n = o) == null, i) : r ? null : n;
        }, i.nodeSize = function(o) {
          return arguments.length ? (r = (n = o) != null, i) : r ? n : null;
        }, mr(i, t);
      };
      function Tc(t) {
        return 1 + u.max(t, function(e) {
          return e.y;
        });
      }
      function Rc(t) {
        return t.reduce(function(e, n) {
          return e + n.x;
        }, 0) / t.length;
      }
      function ks(t) {
        var e = t.children;
        return e && e.length ? ks(e[0]) : t;
      }
      function Ss(t) {
        var e = t.children, n;
        return e && (n = e.length) ? Ss(e[n - 1]) : t;
      }
      u.layout.treemap = function() {
        var t = u.layout.hierarchy(), e = Math.round, n = [1, 1], r = null, i = mo, o = !1, s, a = "squarify", l = 0.5 * (1 + Math.sqrt(5));
        function c(h, m) {
          for (var v = -1, x = h.length, y, w; ++v < x; )
            w = (y = h[v]).value * (m < 0 ? 0 : m), y.area = isNaN(w) || w <= 0 ? 0 : w;
        }
        function f(h) {
          var m = h.children;
          if (m && m.length) {
            var v = i(h), x = [], y = m.slice(), w, R = 1 / 0, N, A = a === "slice" ? v.dx : a === "dice" ? v.dy : a === "slice-dice" ? h.depth & 1 ? v.dy : v.dx : Math.min(v.dx, v.dy), C;
            for (c(y, v.dx * v.dy / h.value), x.area = 0; (C = y.length) > 0; )
              x.push(w = y[C - 1]), x.area += w.area, a !== "squarify" || (N = p(x, A)) <= R ? (y.pop(), R = N) : (x.area -= x.pop().area, _(x, A, v, !1), A = Math.min(v.dx, v.dy), x.length = x.area = 0, R = 1 / 0);
            x.length && (_(x, A, v, !0), x.length = x.area = 0), m.forEach(f);
          }
        }
        function d(h) {
          var m = h.children;
          if (m && m.length) {
            var v = i(h), x = m.slice(), y, w = [];
            for (c(x, v.dx * v.dy / h.value), w.area = 0; y = x.pop(); )
              w.push(y), w.area += y.area, y.z != null && (_(w, y.z ? v.dx : v.dy, v, !x.length), w.length = w.area = 0);
            m.forEach(d);
          }
        }
        function p(h, m) {
          for (var v = h.area, x, y = 0, w = 1 / 0, R = -1, N = h.length; ++R < N; )
            (x = h[R].area) && (x < w && (w = x), x > y && (y = x));
          return v *= v, m *= m, v ? Math.max(m * y * l / v, v / (m * w * l)) : 1 / 0;
        }
        function _(h, m, v, x) {
          var y = -1, w = h.length, R = v.x, N = v.y, A = m ? e(h.area / m) : 0, C;
          if (m == v.dx) {
            for ((x || A > v.dy) && (A = v.dy); ++y < w; )
              C = h[y], C.x = R, C.y = N, C.dy = A, R += C.dx = Math.min(v.x + v.dx - R, A ? e(C.area / A) : 0);
            C.z = !0, C.dx += v.x + v.dx - R, v.y += A, v.dy -= A;
          } else {
            for ((x || A > v.dx) && (A = v.dx); ++y < w; )
              C = h[y], C.x = R, C.y = N, C.dx = A, N += C.dy = Math.min(v.y + v.dy - N, A ? e(C.area / A) : 0);
            C.z = !1, C.dy += v.y + v.dy - N, v.x += A, v.dx -= A;
          }
        }
        function b(h) {
          var m = s || t(h), v = m[0];
          return v.x = v.y = 0, v.value ? (v.dx = n[0], v.dy = n[1]) : v.dx = v.dy = 0, s && t.revalue(v), c([v], v.dx * v.dy / v.value), (s ? d : f)(v), o && (s = m), m;
        }
        return b.size = function(h) {
          return arguments.length ? (n = h, b) : n;
        }, b.padding = function(h) {
          if (!arguments.length) return r;
          function m(y) {
            var w = h.call(b, y, y.depth);
            return w == null ? mo(y) : Cs(y, typeof w == "number" ? [w, w, w, w] : w);
          }
          function v(y) {
            return Cs(y, h);
          }
          var x;
          return i = (r = h) == null ? mo : (x = typeof h) == "function" ? m : (x === "number" && (h = [h, h, h, h]), v), b;
        }, b.round = function(h) {
          return arguments.length ? (e = h ? Math.round : Number, b) : e != Number;
        }, b.sticky = function(h) {
          return arguments.length ? (o = h, s = null, b) : o;
        }, b.ratio = function(h) {
          return arguments.length ? (l = h, b) : l;
        }, b.mode = function(h) {
          return arguments.length ? (a = h + "", b) : a;
        }, mr(b, t);
      };
      function mo(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function Cs(t, e) {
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
      function Qn(t) {
        var e = t[0], n = t[t.length - 1];
        return e < n ? [e, n] : [n, e];
      }
      function ii(t) {
        return t.rangeExtent ? t.rangeExtent() : Qn(t.range());
      }
      function Oc(t, e, n, r) {
        var i = n(t[0], t[1]), o = r(e[0], e[1]);
        return function(s) {
          return o(i(s));
        };
      }
      function oi(t, e) {
        var n = 0, r = t.length - 1, i = t[n], o = t[r], s;
        return o < i && (s = n, n = r, r = s, s = i, i = o, o = s), t[n] = e.floor(i), t[r] = e.ceil(o), t;
      }
      function $s(t) {
        return t ? {
          floor: function(e) {
            return Math.floor(e / t) * t;
          },
          ceil: function(e) {
            return Math.ceil(e / t) * t;
          }
        } : Pc;
      }
      var Pc = {
        floor: Ct,
        ceil: Ct
      };
      function Fc(t, e, n, r) {
        var i = [], o = [], s = 0, a = Math.min(t.length, e.length) - 1;
        for (t[a] < t[0] && (t = t.slice().reverse(), e = e.slice().reverse()); ++s <= a; )
          i.push(n(t[s - 1], t[s])), o.push(r(e[s - 1], e[s]));
        return function(l) {
          var c = u.bisect(t, l, 1, a) - 1;
          return o[c](i[c](l));
        };
      }
      u.scale.linear = function() {
        return Es([0, 1], [0, 1], $n, !1);
      };
      function Es(t, e, n, r) {
        var i, o;
        function s() {
          var l = Math.min(t.length, e.length) > 2 ? Fc : Oc, c = r ? nc : ec;
          return i = l(t, e, c, n), o = l(e, t, c, $n), a;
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
          return a.range(l).interpolate(us);
        }, a.clamp = function(l) {
          return arguments.length ? (r = l, s()) : r;
        }, a.interpolate = function(l) {
          return arguments.length ? (n = l, s()) : n;
        }, a.ticks = function(l) {
          return vo(t, l);
        }, a.tickFormat = function(l, c) {
          return yo(t, l, c);
        }, a.nice = function(l) {
          return As(t, l), s();
        }, a.copy = function() {
          return Es(t, e, n, r);
        }, s();
      }
      function _o(t, e) {
        return u.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function As(t, e) {
        return oi(t, $s(Xn(t, e)[2])), oi(t, $s(Xn(t, e)[2])), t;
      }
      function Xn(t, e) {
        e == null && (e = 10);
        var n = Qn(t), r = n[1] - n[0], i = Math.pow(10, Math.floor(Math.log(r / e) / Math.LN10)), o = e / r * i;
        return o <= 0.15 ? i *= 10 : o <= 0.35 ? i *= 5 : o <= 0.75 && (i *= 2), n[0] = Math.ceil(n[0] / i) * i, n[1] = Math.floor(n[1] / i) * i + i * 0.5, n[2] = i, n;
      }
      function vo(t, e) {
        return u.range.apply(u, Xn(t, e));
      }
      function yo(t, e, n) {
        var r = Xn(t, e);
        if (n) {
          var i = ia.exec(n);
          if (i.shift(), i[8] === "s") {
            var o = u.formatPrefix(Math.max(Q(r[0]), Q(r[1])));
            return i[7] || (i[7] = "." + ai(o.scale(r[2]))), i[8] = "f", n = u.format(i.join("")), function(s) {
              return n(o.scale(s)) + o.symbol;
            };
          }
          i[7] || (i[7] = "." + Dc(i[8], r)), n = i.join("");
        } else
          n = ",." + ai(r[2]) + "f";
        return u.format(n);
      }
      var Lc = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function ai(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Dc(t, e) {
        var n = ai(e[2]);
        return t in Lc ? Math.abs(n - ai(Math.max(Q(e[0]), Q(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
      }
      u.scale.log = function() {
        return zs(u.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function zs(t, e, n, r) {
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
          var a = oi(r.map(i), n ? Math : qc);
          return t.domain(a), r = a.map(o), s;
        }, s.ticks = function() {
          var a = Qn(r), l = [], c = a[0], f = a[1], d = Math.floor(i(c)), p = Math.ceil(i(f)), _ = e % 1 ? 2 : e;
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
          if (!arguments.length) return Ns;
          arguments.length < 2 ? l = Ns : typeof l != "function" && (l = u.format(l));
          var c = Math.max(1, e * a / s.ticks().length);
          return function(f) {
            var d = f / o(Math.round(i(f)));
            return d * e < e - 0.5 && (d *= e), d <= c ? l(f) : "";
          };
        }, s.copy = function() {
          return zs(t.copy(), e, n, r);
        }, _o(s, t);
      }
      var Ns = u.format(".0e"), qc = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      u.scale.pow = function() {
        return Ts(u.scale.linear(), 1, [0, 1]);
      };
      function Ts(t, e, n) {
        var r = si(e), i = si(1 / e);
        function o(s) {
          return t(r(s));
        }
        return o.invert = function(s) {
          return i(t.invert(s));
        }, o.domain = function(s) {
          return arguments.length ? (t.domain((n = s.map(Number)).map(r)), o) : n;
        }, o.ticks = function(s) {
          return vo(n, s);
        }, o.tickFormat = function(s, a) {
          return yo(n, s, a);
        }, o.nice = function(s) {
          return o.domain(As(n, s));
        }, o.exponent = function(s) {
          return arguments.length ? (r = si(e = s), i = si(1 / e), t.domain(n.map(r)), o) : e;
        }, o.copy = function() {
          return Ts(t.copy(), e, n);
        }, _o(o, t);
      }
      function si(t) {
        return function(e) {
          return e < 0 ? -Math.pow(-e, t) : Math.pow(e, t);
        };
      }
      u.scale.sqrt = function() {
        return u.scale.pow().exponent(0.5);
      }, u.scale.ordinal = function() {
        return Rs([], {
          t: "range",
          a: [[]]
        });
      };
      function Rs(t, e) {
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
          t = [], n = new _t();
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
          return Qn(e.a[0]);
        }, o.copy = function() {
          return Rs(t, e);
        }, o.domain(t);
      }
      u.scale.category10 = function() {
        return u.scale.ordinal().range(Bc);
      }, u.scale.category20 = function() {
        return u.scale.ordinal().range(Ic);
      }, u.scale.category20b = function() {
        return u.scale.ordinal().range(jc);
      }, u.scale.category20c = function() {
        return u.scale.ordinal().range(Uc);
      };
      var Bc = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(kr), Ic = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(kr), jc = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(kr), Uc = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(kr);
      u.scale.quantile = function() {
        return Os([], []);
      };
      function Os(t, e) {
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
          return arguments.length ? (t = o.map(Lt).filter(xt).sort(kt), r()) : t;
        }, i.range = function(o) {
          return arguments.length ? (e = o, r()) : e;
        }, i.quantiles = function() {
          return n;
        }, i.invertExtent = function(o) {
          return o = e.indexOf(o), o < 0 ? [NaN, NaN] : [o > 0 ? n[o - 1] : t[0], o < n.length ? n[o] : t[t.length - 1]];
        }, i.copy = function() {
          return Os(t, e);
        }, r();
      }
      u.scale.quantize = function() {
        return Ps(0, 1, [0, 1]);
      };
      function Ps(t, e, n) {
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
          return Ps(t, e, n);
        }, s();
      }
      u.scale.threshold = function() {
        return Fs([0.5], [0, 1]);
      };
      function Fs(t, e) {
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
          return Fs(t, e);
        }, n;
      }
      u.scale.identity = function() {
        return Ls([0, 1]);
      };
      function Ls(t) {
        function e(n) {
          return +n;
        }
        return e.invert = e, e.domain = e.range = function(n) {
          return arguments.length ? (t = n.map(e), e) : t;
        }, e.ticks = function(n) {
          return vo(t, n);
        }, e.tickFormat = function(n, r) {
          return yo(t, n, r);
        }, e.copy = function() {
          return Ls(t);
        }, e;
      }
      u.svg = {};
      function Hc() {
        return 0;
      }
      u.svg.arc = function() {
        var t = Gc, e = Yc, n = Hc, r = li, i = Ds, o = qs, s = Wc;
        function a() {
          var c = Math.max(0, +t.apply(this, arguments)), f = Math.max(0, +e.apply(this, arguments)), d = i.apply(this, arguments) - le, p = o.apply(this, arguments) - le, _ = Math.abs(p - d), b = d > p ? 0 : 1;
          if (f < c && (h = f, f = c, c = h), _ >= El) return l(f, b) + (c ? l(c, 1 - b) : "") + "Z";
          var h, m, v, x, y = 0, w = 0, R, N, A, C, W, J, Mt, lt, gt = [];
          if ((x = (+s.apply(this, arguments) || 0) / 2) && (v = r === li ? Math.sqrt(c * c + f * f) : +r.apply(this, arguments), b || (w *= -1), f && (w = an(v / f * Math.sin(x))), c && (y = an(v / c * Math.sin(x)))), f) {
            R = f * Math.cos(d + w), N = f * Math.sin(d + w), A = f * Math.cos(p - w), C = f * Math.sin(p - w);
            var j = Math.abs(p - d - 2 * w) <= Qt ? 0 : 1;
            if (w && ui(R, N, A, C) === b ^ j) {
              var Z = (d + p) / 2;
              R = f * Math.cos(Z), N = f * Math.sin(Z), A = C = null;
            }
          } else
            R = N = 0;
          if (c) {
            W = c * Math.cos(p - y), J = c * Math.sin(p - y), Mt = c * Math.cos(d + y), lt = c * Math.sin(d + y);
            var ot = Math.abs(d - p + 2 * y) <= Qt ? 0 : 1;
            if (y && ui(W, J, Mt, lt) === 1 - b ^ ot) {
              var U = (d + p) / 2;
              W = c * Math.cos(U), J = c * Math.sin(U), Mt = lt = null;
            }
          } else
            W = J = 0;
          if (_ > Et && (h = Math.min(Math.abs(f - c) / 2, +n.apply(this, arguments))) > 1e-3) {
            m = c < f ^ b ? 0 : 1;
            var nt = h, zt = h;
            if (_ < Qt) {
              var Ht = Mt == null ? [W, J] : A == null ? [R, N] : no([R, N], [Mt, lt], [A, C], [W, J]), Xt = R - Ht[0], Kt = N - Ht[1], ie = A - Ht[0], Me = C - Ht[1], $e = 1 / Math.sin(Math.acos((Xt * ie + Kt * Me) / (Math.sqrt(Xt * Xt + Kt * Kt) * Math.sqrt(ie * ie + Me * Me))) / 2), ke = Math.sqrt(Ht[0] * Ht[0] + Ht[1] * Ht[1]);
              zt = Math.min(h, (c - ke) / ($e - 1)), nt = Math.min(h, (f - ke) / ($e + 1));
            }
            if (A != null) {
              var Ae = ci(Mt == null ? [W, J] : [Mt, lt], [R, N], f, nt, b), we = ci([A, C], [W, J], f, nt, b);
              h === nt ? gt.push("M", Ae[0], "A", nt, ",", nt, " 0 0,", m, " ", Ae[1], "A", f, ",", f, " 0 ", 1 - b ^ ui(Ae[1][0], Ae[1][1], we[1][0], we[1][1]), ",", b, " ", we[1], "A", nt, ",", nt, " 0 0,", m, " ", we[0]) : gt.push("M", Ae[0], "A", nt, ",", nt, " 0 1,", m, " ", we[0]);
            } else
              gt.push("M", R, ",", N);
            if (Mt != null) {
              var ze = ci([R, N], [Mt, lt], c, -zt, b), zn = ci([W, J], A == null ? [R, N] : [A, C], c, -zt, b);
              h === zt ? gt.push("L", zn[0], "A", zt, ",", zt, " 0 0,", m, " ", zn[1], "A", c, ",", c, " 0 ", b ^ ui(zn[1][0], zn[1][1], ze[1][0], ze[1][1]), ",", 1 - b, " ", ze[1], "A", zt, ",", zt, " 0 0,", m, " ", ze[0]) : gt.push("L", zn[0], "A", zt, ",", zt, " 0 0,", m, " ", ze[0]);
            } else
              gt.push("L", W, ",", J);
          } else
            gt.push("M", R, ",", N), A != null && gt.push("A", f, ",", f, " 0 ", j, ",", b, " ", A, ",", C), gt.push("L", W, ",", J), Mt != null && gt.push("A", c, ",", c, " 0 ", ot, ",", 1 - b, " ", Mt, ",", lt);
          return gt.push("Z"), gt.join("");
        }
        function l(c, f) {
          return "M0," + c + "A" + c + "," + c + " 0 1," + f + " 0," + -c + "A" + c + "," + c + " 0 1," + f + " 0," + c;
        }
        return a.innerRadius = function(c) {
          return arguments.length ? (t = re(c), a) : t;
        }, a.outerRadius = function(c) {
          return arguments.length ? (e = re(c), a) : e;
        }, a.cornerRadius = function(c) {
          return arguments.length ? (n = re(c), a) : n;
        }, a.padRadius = function(c) {
          return arguments.length ? (r = c == li ? li : re(c), a) : r;
        }, a.startAngle = function(c) {
          return arguments.length ? (i = re(c), a) : i;
        }, a.endAngle = function(c) {
          return arguments.length ? (o = re(c), a) : o;
        }, a.padAngle = function(c) {
          return arguments.length ? (s = re(c), a) : s;
        }, a.centroid = function() {
          var c = (+t.apply(this, arguments) + +e.apply(this, arguments)) / 2, f = (+i.apply(this, arguments) + +o.apply(this, arguments)) / 2 - le;
          return [Math.cos(f) * c, Math.sin(f) * c];
        }, a;
      };
      var li = "auto";
      function Gc(t) {
        return t.innerRadius;
      }
      function Yc(t) {
        return t.outerRadius;
      }
      function Ds(t) {
        return t.startAngle;
      }
      function qs(t) {
        return t.endAngle;
      }
      function Wc(t) {
        return t && t.padAngle;
      }
      function ui(t, e, n, r) {
        return (t - n) * e - (e - r) * t > 0 ? 0 : 1;
      }
      function ci(t, e, n, r, i) {
        var o = t[0] - e[0], s = t[1] - e[1], a = (i ? r : -r) / Math.sqrt(o * o + s * s), l = a * s, c = -a * o, f = t[0] + l, d = t[1] + c, p = e[0] + l, _ = e[1] + c, b = (f + p) / 2, h = (d + _) / 2, m = p - f, v = _ - d, x = m * m + v * v, y = n - r, w = f * _ - p * d, R = (v < 0 ? -1 : 1) * Math.sqrt(Math.max(0, y * y * x - w * w)), N = (w * v - m * R) / x, A = (-w * m - v * R) / x, C = (w * v + m * R) / x, W = (-w * m + v * R) / x, J = N - b, Mt = A - h, lt = C - b, gt = W - h;
        return J * J + Mt * Mt > lt * lt + gt * gt && (N = C, A = W), [[N - l, A - c], [N * n / y, A * n / y]];
      }
      function Bs(t) {
        var e = Un, n = cr, r = sr, i = He, o = i.key, s = 0.7;
        function a(l) {
          var c = [], f = [], d = -1, p = l.length, _, b = re(e), h = re(n);
          function m() {
            c.push("M", i(t(f), s));
          }
          for (; ++d < p; )
            r.call(this, _ = l[d], d) ? f.push([+b.call(this, _, d), +h.call(this, _, d)]) : f.length && (m(), f = []);
          return f.length && m(), c.length ? c.join("") : null;
        }
        return a.x = function(l) {
          return arguments.length ? (e = l, a) : e;
        }, a.y = function(l) {
          return arguments.length ? (n = l, a) : n;
        }, a.defined = function(l) {
          return arguments.length ? (r = l, a) : r;
        }, a.interpolate = function(l) {
          return arguments.length ? (typeof l == "function" ? o = i = l : o = (i = wo.get(l) || He).key, a) : o;
        }, a.tension = function(l) {
          return arguments.length ? (s = l, a) : s;
        }, a;
      }
      u.svg.line = function() {
        return Bs(Ct);
      };
      var wo = u.map({
        linear: He,
        "linear-closed": Is,
        step: Vc,
        "step-before": bo,
        "step-after": xo,
        basis: js,
        "basis-open": Kc,
        "basis-closed": Jc,
        bundle: tf,
        cardinal: Zc,
        "cardinal-open": Qc,
        "cardinal-closed": Xc,
        monotone: rf
      });
      wo.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function He(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function Is(t) {
        return t.join("L") + "Z";
      }
      function Vc(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r[0] + (r = t[e])[0]) / 2, "V", r[1]);
        return n > 1 && i.push("H", r[0]), i.join("");
      }
      function bo(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("V", (r = t[e])[1], "H", r[0]);
        return i.join("");
      }
      function xo(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r = t[e])[0], "V", r[1]);
        return i.join("");
      }
      function Qc(t, e) {
        return t.length < 4 ? He(t) : t[1] + fi(t.slice(1, -1), Mo(t, e));
      }
      function Xc(t, e) {
        return t.length < 3 ? Is(t) : t[0] + fi((t.push(t[0]), t), Mo([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function Zc(t, e) {
        return t.length < 3 ? He(t) : t[0] + fi(t, Mo(t, e));
      }
      function fi(t, e) {
        if (e.length < 1 || t.length != e.length && t.length != e.length + 2)
          return He(t);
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
      function Mo(t, e) {
        for (var n = [], r = (1 - e) / 2, i, o = t[0], s = t[1], a = 1, l = t.length; ++a < l; )
          i = o, o = s, s = t[a], n.push([r * (s[0] - i[0]), r * (s[1] - i[1])]);
        return n;
      }
      function js(t) {
        if (t.length < 3) return He(t);
        var e = 1, n = t.length, r = t[0], i = r[0], o = r[1], s = [i, i, i, (r = t[1])[0]], a = [o, o, o, r[1]], l = [i, ",", o, "L", Fe(dn, s), ",", Fe(dn, a)];
        for (t.push(t[n - 1]); ++e <= n; )
          r = t[e], s.shift(), s.push(r[0]), a.shift(), a.push(r[1]), ko(l, s, a);
        return t.pop(), l.push("L", r), l.join("");
      }
      function Kc(t) {
        if (t.length < 4) return He(t);
        for (var e = [], n = -1, r = t.length, i, o = [0], s = [0]; ++n < 3; )
          i = t[n], o.push(i[0]), s.push(i[1]);
        for (e.push(Fe(dn, o) + "," + Fe(dn, s)), --n; ++n < r; )
          i = t[n], o.shift(), o.push(i[0]), s.shift(), s.push(i[1]), ko(e, o, s);
        return e.join("");
      }
      function Jc(t) {
        for (var e, n = -1, r = t.length, i = r + 4, o, s = [], a = []; ++n < 4; )
          o = t[n % r], s.push(o[0]), a.push(o[1]);
        for (e = [Fe(dn, s), ",", Fe(dn, a)], --n; ++n < i; )
          o = t[n % r], s.shift(), s.push(o[0]), a.shift(), a.push(o[1]), ko(e, s, a);
        return e.join("");
      }
      function tf(t, e) {
        var n = t.length - 1;
        if (n)
          for (var r = t[0][0], i = t[0][1], o = t[n][0] - r, s = t[n][1] - i, a = -1, l, c; ++a <= n; )
            l = t[a], c = a / n, l[0] = e * l[0] + (1 - e) * (r + c * o), l[1] = e * l[1] + (1 - e) * (i + c * s);
        return js(t);
      }
      function Fe(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var Us = [0, 2 / 3, 1 / 3, 0], Hs = [0, 1 / 3, 2 / 3, 0], dn = [0, 1 / 6, 2 / 3, 1 / 6];
      function ko(t, e, n) {
        t.push("C", Fe(Us, e), ",", Fe(Us, n), ",", Fe(Hs, e), ",", Fe(Hs, n), ",", Fe(dn, e), ",", Fe(dn, n));
      }
      function So(t, e) {
        return (e[1] - t[1]) / (e[0] - t[0]);
      }
      function ef(t) {
        for (var e = 0, n = t.length - 1, r = [], i = t[0], o = t[1], s = r[0] = So(i, o); ++e < n; )
          r[e] = (s + (s = So(i = o, o = t[e + 1]))) / 2;
        return r[e] = s, r;
      }
      function nf(t) {
        for (var e = [], n, r, i, o, s = ef(t), a = -1, l = t.length - 1; ++a < l; )
          n = So(t[a], t[a + 1]), Q(n) < Et ? s[a] = s[a + 1] = 0 : (r = s[a] / n, i = s[a + 1] / n, o = r * r + i * i, o > 9 && (o = n * 3 / Math.sqrt(o), s[a] = o * r, s[a + 1] = o * i));
        for (a = -1; ++a <= l; )
          o = (t[Math.min(l, a + 1)][0] - t[Math.max(0, a - 1)][0]) / (6 * (1 + s[a] * s[a])), e.push([o || 0, s[a] * o || 0]);
        return e;
      }
      function rf(t) {
        return t.length < 3 ? He(t) : t[0] + fi(t, nf(t));
      }
      u.svg.line.radial = function() {
        var t = Bs(Gs);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function Gs(t) {
        for (var e, n = -1, r = t.length, i, o; ++n < r; )
          e = t[n], i = e[0], o = e[1] - le, e[0] = i * Math.cos(o), e[1] = i * Math.sin(o);
        return t;
      }
      function Ys(t) {
        var e = Un, n = Un, r = 0, i = cr, o = sr, s = He, a = s.key, l = s, c = "L", f = 0.7;
        function d(p) {
          var _ = [], b = [], h = [], m = -1, v = p.length, x, y = re(e), w = re(r), R = e === n ? function() {
            return A;
          } : re(n), N = r === i ? function() {
            return C;
          } : re(i), A, C;
          function W() {
            _.push("M", s(t(h), f), c, l(t(b.reverse()), f), "Z");
          }
          for (; ++m < v; )
            o.call(this, x = p[m], m) ? (b.push([A = +y.call(this, x, m), C = +w.call(this, x, m)]), h.push([+R.call(this, x, m), +N.call(this, x, m)])) : b.length && (W(), b = [], h = []);
          return b.length && W(), _.length ? _.join("") : null;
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
          return arguments.length ? (typeof p == "function" ? a = s = p : a = (s = wo.get(p) || He).key, l = s.reverse || s, c = s.closed ? "M" : "L", d) : a;
        }, d.tension = function(p) {
          return arguments.length ? (f = p, d) : f;
        }, d;
      }
      bo.reverse = xo, xo.reverse = bo, u.svg.area = function() {
        return Ys(Ct);
      }, u.svg.area.radial = function() {
        var t = Ys(Gs);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, u.svg.chord = function() {
        var t = Zi, e = Ki, n = of, r = Ds, i = qs;
        function o(f, d) {
          var p = s(this, t, f, d), _ = s(this, e, f, d);
          return "M" + p.p0 + l(p.r, p.p1, p.a1 - p.a0) + (a(p, _) ? c(p.r, p.p1, p.r, p.p0) : c(p.r, p.p1, _.r, _.p0) + l(_.r, _.p1, _.a1 - _.a0) + c(_.r, _.p1, p.r, p.p0)) + "Z";
        }
        function s(f, d, p, _) {
          var b = d.call(f, p, _), h = n.call(f, b, _), m = r.call(f, b, _) - le, v = i.call(f, b, _) - le;
          return {
            r: h,
            a0: m,
            a1: v,
            p0: [h * Math.cos(m), h * Math.sin(m)],
            p1: [h * Math.cos(v), h * Math.sin(v)]
          };
        }
        function a(f, d) {
          return f.a0 == d.a0 && f.a1 == d.a1;
        }
        function l(f, d, p) {
          return "A" + f + "," + f + " 0 " + +(p > Qt) + ",1 " + d;
        }
        function c(f, d, p, _) {
          return "Q 0,0 " + _;
        }
        return o.radius = function(f) {
          return arguments.length ? (n = re(f), o) : n;
        }, o.source = function(f) {
          return arguments.length ? (t = re(f), o) : t;
        }, o.target = function(f) {
          return arguments.length ? (e = re(f), o) : e;
        }, o.startAngle = function(f) {
          return arguments.length ? (r = re(f), o) : r;
        }, o.endAngle = function(f) {
          return arguments.length ? (i = re(f), o) : i;
        }, o;
      };
      function of(t) {
        return t.radius;
      }
      u.svg.diagonal = function() {
        var t = Zi, e = Ki, n = Ws;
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
          return arguments.length ? (t = re(i), r) : t;
        }, r.target = function(i) {
          return arguments.length ? (e = re(i), r) : e;
        }, r.projection = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r;
      };
      function Ws(t) {
        return [t.x, t.y];
      }
      u.svg.diagonal.radial = function() {
        var t = u.svg.diagonal(), e = Ws, n = t.projection;
        return t.projection = function(r) {
          return arguments.length ? n(af(e = r)) : e;
        }, t;
      };
      function af(t) {
        return function() {
          var e = t.apply(this, arguments), n = e[0], r = e[1] - le;
          return [n * Math.cos(r), n * Math.sin(r)];
        };
      }
      u.svg.symbol = function() {
        var t = lf, e = sf;
        function n(r, i) {
          return (Qs.get(t.call(this, r, i)) || Vs)(e.call(this, r, i));
        }
        return n.type = function(r) {
          return arguments.length ? (t = re(r), n) : t;
        }, n.size = function(r) {
          return arguments.length ? (e = re(r), n) : e;
        }, n;
      };
      function sf() {
        return 64;
      }
      function lf() {
        return "circle";
      }
      function Vs(t) {
        var e = Math.sqrt(t / Qt);
        return "M0," + e + "A" + e + "," + e + " 0 1,1 0," + -e + "A" + e + "," + e + " 0 1,1 0," + e + "Z";
      }
      var Qs = u.map({
        circle: Vs,
        cross: function(t) {
          var e = Math.sqrt(t / 5) / 2;
          return "M" + -3 * e + "," + -e + "H" + -e + "V" + -3 * e + "H" + e + "V" + -e + "H" + 3 * e + "V" + e + "H" + e + "V" + 3 * e + "H" + -e + "V" + e + "H" + -3 * e + "Z";
        },
        diamond: function(t) {
          var e = Math.sqrt(t / (2 * Xs)), n = e * Xs;
          return "M0," + -e + "L" + n + ",0 0," + e + " " + -n + ",0Z";
        },
        square: function(t) {
          var e = Math.sqrt(t) / 2;
          return "M" + -e + "," + -e + "L" + e + "," + -e + " " + e + "," + e + " " + -e + "," + e + "Z";
        },
        "triangle-down": function(t) {
          var e = Math.sqrt(t / di), n = e * di / 2;
          return "M0," + n + "L" + e + "," + -n + " " + -e + "," + -n + "Z";
        },
        "triangle-up": function(t) {
          var e = Math.sqrt(t / di), n = e * di / 2;
          return "M0," + -n + "L" + e + "," + n + " " + -e + "," + n + "Z";
        }
      });
      u.svg.symbolTypes = Qs.keys();
      var di = Math.sqrt(3), Xs = Math.tan(30 * Wt);
      k.transition = function(t) {
        for (var e = En || ++Ks, n = $o(t), r = [], i, o, s = hi || {
          time: Date.now(),
          ease: Du,
          delay: 0,
          duration: 250
        }, a = -1, l = this.length; ++a < l; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, d = c.length; ++f < d; )
            (o = c[f]) && gi(o, f, n, e, s), i.push(o);
        }
        return vr(r, n, e);
      }, k.interrupt = function(t) {
        return this.each(t == null ? pi : Zs($o(t)));
      };
      var pi = Zs($o());
      function Zs(t) {
        return function() {
          var e, n, r;
          (e = this[t]) && (r = e[n = e.active]) && (r.timer.c = null, r.timer.t = NaN, --e.count ? delete e[n] : delete this[t], e.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
        };
      }
      function vr(t, e, n) {
        return mt(t, de), t.namespace = e, t.id = n, t;
      }
      var de = [], Ks = 0, En, hi;
      de.call = k.call, de.empty = k.empty, de.node = k.node, de.size = k.size, u.transition = function(t, e) {
        return t && t.transition ? En ? t.transition(e) : t : u.selection().transition(t);
      }, u.transition.prototype = de, de.select = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, s;
        t = pt(t);
        for (var a = -1, l = this.length; ++a < l; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, d = c.length; ++f < d; )
            (s = c[f]) && (o = t.call(s, s.__data__, f, a)) ? ("__data__" in s && (o.__data__ = s.__data__), gi(o, f, n, e, s[n][e]), i.push(o)) : i.push(null);
        }
        return vr(r, n, e);
      }, de.selectAll = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, s, a, l;
        t = I(t);
        for (var c = -1, f = this.length; ++c < f; )
          for (var d = this[c], p = -1, _ = d.length; ++p < _; )
            if (s = d[p]) {
              l = s[n][e], o = t.call(s, s.__data__, p, c), r.push(i = []);
              for (var b = -1, h = o.length; ++b < h; )
                (a = o[b]) && gi(a, b, n, e, l), i.push(a);
            }
        return vr(r, n, e);
      }, de.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = We(t));
        for (var o = 0, s = this.length; o < s; o++) {
          e.push(n = []);
          for (var r = this[o], a = 0, l = r.length; a < l; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return vr(e, this.namespace, this.id);
      }, de.tween = function(t, e) {
        var n = this.id, r = this.namespace;
        return arguments.length < 2 ? this.node()[r][n].tween.get(t) : Re(this, e == null ? function(i) {
          i[r][n].tween.remove(t);
        } : function(i) {
          i[r][n].tween.set(t, e);
        });
      };
      function Co(t, e, n, r) {
        var i = t.id, o = t.namespace;
        return Re(t, typeof n == "function" ? function(s, a, l) {
          s[o][i].tween.set(e, r(n.call(s, s.__data__, a, l)));
        } : (n = r(n), function(s) {
          s[o][i].tween.set(e, n);
        }));
      }
      de.attr = function(t, e) {
        if (arguments.length < 2) {
          for (e in t) this.attr(e, t[e]);
          return this;
        }
        var n = t == "transform" ? ps : $n, r = u.ns.qualify(t);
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
        return Co(this, "attr." + t, e, r.local ? a : s);
      }, de.attrTween = function(t, e) {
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
      }, de.style = function(t, e, n) {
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
            var a = T(this).getComputedStyle(this, null).getPropertyValue(t), l;
            return a !== s && (l = $n(a, s), function(c) {
              this.style.setProperty(t, l(c), n);
            });
          });
        }
        return Co(this, "style." + t, e, o);
      }, de.styleTween = function(t, e, n) {
        arguments.length < 3 && (n = "");
        function r(i, o) {
          var s = e.call(this, i, o, T(this).getComputedStyle(this, null).getPropertyValue(t));
          return s && function(a) {
            this.style.setProperty(t, s(a), n);
          };
        }
        return this.tween("style." + t, r);
      }, de.text = function(t) {
        return Co(this, "text", t, uf);
      };
      function uf(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      de.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var e;
          this[t].count < 2 && (e = this.parentNode) && e.removeChild(this);
        });
      }, de.ease = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].ease : (typeof t != "function" && (t = u.ease.apply(u, arguments)), Re(this, function(r) {
          r[n][e].ease = t;
        }));
      }, de.delay = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].delay : Re(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].delay = +t.call(r, r.__data__, i, o);
        } : (t = +t, function(r) {
          r[n][e].delay = t;
        }));
      }, de.duration = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].duration : Re(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].duration = Math.max(1, t.call(r, r.__data__, i, o));
        } : (t = Math.max(1, t), function(r) {
          r[n][e].duration = t;
        }));
      }, de.each = function(t, e) {
        var n = this.id, r = this.namespace;
        if (arguments.length < 2) {
          var i = hi, o = En;
          try {
            En = n, Re(this, function(s, a, l) {
              hi = s[r][n], t.call(s, s.__data__, a, l);
            });
          } finally {
            hi = i, En = o;
          }
        } else
          Re(this, function(s) {
            var a = s[r][n];
            (a.event || (a.event = u.dispatch("start", "end", "interrupt"))).on(t, e);
          });
        return this;
      }, de.transition = function() {
        for (var t = this.id, e = ++Ks, n = this.namespace, r = [], i, o, s, a, l = 0, c = this.length; l < c; l++) {
          r.push(i = []);
          for (var o = this[l], f = 0, d = o.length; f < d; f++)
            (s = o[f]) && (a = s[n][t], gi(s, f, n, e, {
              time: a.time,
              ease: a.ease,
              delay: a.delay + a.duration,
              duration: a.duration
            })), i.push(s);
        }
        return vr(r, n, e);
      };
      function $o(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function gi(t, e, n, r, i) {
        var o = t[n] || (t[n] = {
          active: 0,
          count: 0
        }), s = o[r], a, l, c, f, d;
        function p(h) {
          var m = s.delay;
          if (l.t = m + a, m <= h) return _(h - m);
          l.c = _;
        }
        function _(h) {
          var m = o.active, v = o[m];
          v && (v.timer.c = null, v.timer.t = NaN, --o.count, delete o[m], v.event && v.event.interrupt.call(t, t.__data__, v.index));
          for (var x in o)
            if (+x < r) {
              var y = o[x];
              y.timer.c = null, y.timer.t = NaN, --o.count, delete o[x];
            }
          l.c = b, Tr(function() {
            return l.c && b(h || 1) && (l.c = null, l.t = NaN), 1;
          }, 0, a), o.active = r, s.event && s.event.start.call(t, t.__data__, e), d = [], s.tween.forEach(function(w, R) {
            (R = R.call(t, t.__data__, e)) && d.push(R);
          }), f = s.ease, c = s.duration;
        }
        function b(h) {
          for (var m = h / c, v = f(m), x = d.length; x > 0; )
            d[--x].call(t, v);
          if (m >= 1)
            return s.event && s.event.end.call(t, t.__data__, e), --o.count ? delete o[r] : delete t[n], 1;
        }
        s || (a = i.time, l = Tr(p, 0, a), s = o[r] = {
          tween: new _t(),
          time: a,
          timer: l,
          delay: i.delay,
          duration: i.duration,
          ease: i.ease,
          index: e
        }, i = null, ++o.count);
      }
      u.svg.axis = function() {
        var t = u.scale.linear(), e = Js, n = 6, r = 6, i = 3, o = [10], s = null, a;
        function l(c) {
          c.each(function() {
            var f = u.select(this), d = this.__chart__ || t, p = this.__chart__ = t.copy(), _ = s ?? (p.ticks ? p.ticks.apply(p, o) : p.domain()), b = a ?? (p.tickFormat ? p.tickFormat.apply(p, o) : Ct), h = f.selectAll(".tick").data(_, p), m = h.enter().insert("g", ".domain").attr("class", "tick").style("opacity", Et), v = u.transition(h.exit()).style("opacity", Et).remove(), x = u.transition(h.order()).style("opacity", 1), y = Math.max(n, 0) + i, w, R = ii(p), N = f.selectAll(".domain").data([0]), A = (N.enter().append("path").attr("class", "domain"), u.transition(N));
            m.append("line"), m.append("text");
            var C = m.select("line"), W = x.select("line"), J = h.select("text").text(b), Mt = m.select("text"), lt = x.select("text"), gt = e === "top" || e === "left" ? -1 : 1, j, Z, ot, U;
            if (e === "bottom" || e === "top" ? (w = ff, j = "x", ot = "y", Z = "x2", U = "y2", J.attr("dy", gt < 0 ? "0em" : ".71em").style("text-anchor", "middle"), A.attr("d", "M" + R[0] + "," + gt * r + "V0H" + R[1] + "V" + gt * r)) : (w = df, j = "y", ot = "x", Z = "y2", U = "x2", J.attr("dy", ".32em").style("text-anchor", gt < 0 ? "end" : "start"), A.attr("d", "M" + gt * r + "," + R[0] + "H0V" + R[1] + "H" + gt * r)), C.attr(U, gt * n), Mt.attr(ot, gt * y), W.attr(Z, 0).attr(U, gt * n), lt.attr(j, 0).attr(ot, gt * y), p.rangeBand) {
              var nt = p, zt = nt.rangeBand() / 2;
              d = p = function(Ht) {
                return nt(Ht) + zt;
              };
            } else d.rangeBand ? d = p : v.call(w, p, d);
            m.call(w, d, p), x.call(w, p, p);
          });
        }
        return l.scale = function(c) {
          return arguments.length ? (t = c, l) : t;
        }, l.orient = function(c) {
          return arguments.length ? (e = c in cf ? c + "" : Js, l) : e;
        }, l.ticks = function() {
          return arguments.length ? (o = z(arguments), l) : o;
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
      var Js = "bottom", cf = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function ff(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(" + (isFinite(i) ? i : n(r)) + ",0)";
        });
      }
      function df(t, e, n) {
        t.attr("transform", function(r) {
          var i = e(r);
          return "translate(0," + (isFinite(i) ? i : n(r)) + ")";
        });
      }
      u.svg.brush = function() {
        var t = Dt(f, "brushstart", "brush", "brushend"), e = null, n = null, r = [0, 0], i = [0, 0], o, s, a = !0, l = !0, c = Eo[0];
        function f(h) {
          h.each(function() {
            var m = u.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", b).on("touchstart.brush", b), v = m.selectAll(".background").data([0]);
            v.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), m.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var x = m.selectAll(".resize").data(c, Ct);
            x.exit().remove(), x.enter().append("g").attr("class", function(N) {
              return "resize " + N;
            }).style("cursor", function(N) {
              return pf[N];
            }).append("rect").attr("x", function(N) {
              return /[ew]$/.test(N) ? -3 : null;
            }).attr("y", function(N) {
              return /^[ns]/.test(N) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), x.style("display", f.empty() ? "none" : null);
            var y = u.transition(m), w = u.transition(v), R;
            e && (R = ii(e), w.attr("x", R[0]).attr("width", R[1] - R[0]), p(y)), n && (R = ii(n), w.attr("y", R[0]).attr("height", R[1] - R[0]), _(y)), d(y);
          });
        }
        f.event = function(h) {
          h.each(function() {
            var m = t.of(this, arguments), v = {
              x: r,
              y: i,
              i: o,
              j: s
            }, x = this.__chart__ || v;
            this.__chart__ = v, En ? u.select(this).transition().each("start.brush", function() {
              o = x.i, s = x.j, r = x.x, i = x.y, m({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var y = ri(r, v.x), w = ri(i, v.y);
              return o = s = null, function(R) {
                r = v.x = y(R), i = v.y = w(R), m({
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
        function d(h) {
          h.selectAll(".resize").attr("transform", function(m) {
            return "translate(" + r[+/e$/.test(m)] + "," + i[+/^s/.test(m)] + ")";
          });
        }
        function p(h) {
          h.select(".extent").attr("x", r[0]), h.selectAll(".extent,.n>rect,.s>rect").attr("width", r[1] - r[0]);
        }
        function _(h) {
          h.select(".extent").attr("y", i[0]), h.selectAll(".extent,.e>rect,.w>rect").attr("height", i[1] - i[0]);
        }
        function b() {
          var h = this, m = u.select(u.event.target), v = t.of(h, arguments), x = u.select(h), y = m.datum(), w = !/^(n|s)$/.test(y) && e, R = !/^(e|w)$/.test(y) && n, N = m.classed("extent"), A = wr(h), C, W = u.mouse(h), J, Mt = u.select(T(h)).on("keydown.brush", j).on("keyup.brush", Z);
          if (u.event.changedTouches ? Mt.on("touchmove.brush", ot).on("touchend.brush", nt) : Mt.on("mousemove.brush", ot).on("mouseup.brush", nt), x.interrupt().selectAll("*").interrupt(), N)
            W[0] = r[0] - W[0], W[1] = i[0] - W[1];
          else if (y) {
            var lt = +/w$/.test(y), gt = +/^n/.test(y);
            J = [r[1 - lt] - W[0], i[1 - gt] - W[1]], W[0] = r[lt], W[1] = i[gt];
          } else u.event.altKey && (C = W.slice());
          x.style("pointer-events", "none").selectAll(".resize").style("display", null), u.select("body").style("cursor", m.style("cursor")), v({
            type: "brushstart"
          }), ot();
          function j() {
            u.event.keyCode == 32 && (N || (C = null, W[0] -= r[1], W[1] -= i[1], N = 2), It());
          }
          function Z() {
            u.event.keyCode == 32 && N == 2 && (W[0] += r[1], W[1] += i[1], N = 0, It());
          }
          function ot() {
            var zt = u.mouse(h), Ht = !1;
            J && (zt[0] += J[0], zt[1] += J[1]), N || (u.event.altKey ? (C || (C = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), W[0] = r[+(zt[0] < C[0])], W[1] = i[+(zt[1] < C[1])]) : C = null), w && U(zt, e, 0) && (p(x), Ht = !0), R && U(zt, n, 1) && (_(x), Ht = !0), Ht && (d(x), v({
              type: "brush",
              mode: N ? "move" : "resize"
            }));
          }
          function U(zt, Ht, Xt) {
            var Kt = ii(Ht), ie = Kt[0], Me = Kt[1], $e = W[Xt], ke = Xt ? i : r, Ae = ke[1] - ke[0], we, ze;
            if (N && (ie -= $e, Me -= Ae + $e), we = (Xt ? l : a) ? Math.max(ie, Math.min(Me, zt[Xt])) : zt[Xt], N ? ze = (we += $e) + Ae : (C && ($e = Math.max(ie, Math.min(Me, 2 * C[Xt] - we))), $e < we ? (ze = we, we = $e) : ze = $e), ke[0] != we || ke[1] != ze)
              return Xt ? s = null : o = null, ke[0] = we, ke[1] = ze, !0;
          }
          function nt() {
            ot(), x.style("pointer-events", "all").selectAll(".resize").style("display", f.empty() ? "none" : null), u.select("body").style("cursor", null), Mt.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), A(), v({
              type: "brushend"
            });
          }
        }
        return f.x = function(h) {
          return arguments.length ? (e = h, c = Eo[!e << 1 | !n], f) : e;
        }, f.y = function(h) {
          return arguments.length ? (n = h, c = Eo[!e << 1 | !n], f) : n;
        }, f.clamp = function(h) {
          return arguments.length ? (e && n ? (a = !!h[0], l = !!h[1]) : e ? a = !!h : n && (l = !!h), f) : e && n ? [a, l] : e ? a : n ? l : null;
        }, f.extent = function(h) {
          var m, v, x, y, w;
          return arguments.length ? (e && (m = h[0], v = h[1], n && (m = m[0], v = v[0]), o = [m, v], e.invert && (m = e(m), v = e(v)), v < m && (w = m, m = v, v = w), (m != r[0] || v != r[1]) && (r = [m, v])), n && (x = h[0], y = h[1], e && (x = x[1], y = y[1]), s = [x, y], n.invert && (x = n(x), y = n(y)), y < x && (w = x, x = y, y = w), (x != i[0] || y != i[1]) && (i = [x, y])), f) : (e && (o ? (m = o[0], v = o[1]) : (m = r[0], v = r[1], e.invert && (m = e.invert(m), v = e.invert(v)), v < m && (w = m, m = v, v = w))), n && (s ? (x = s[0], y = s[1]) : (x = i[0], y = i[1], n.invert && (x = n.invert(x), y = n.invert(y)), y < x && (w = x, x = y, y = w))), e && n ? [[m, x], [v, y]] : e ? [m, v] : n && [x, y]);
        }, f.clear = function() {
          return f.empty() || (r = [0, 0], i = [0, 0], o = s = null), f;
        }, f.empty = function() {
          return !!e && r[0] == r[1] || !!n && i[0] == i[1];
        }, u.rebind(f, t, "on");
      };
      var pf = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, Eo = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], Ao = Nt.format = ua.timeFormat, tl = Ao.utc, el = tl("%Y-%m-%dT%H:%M:%S.%LZ");
      Ao.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? zo : el;
      function zo(t) {
        return t.toISOString();
      }
      zo.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, zo.toString = el.toString, Nt.second = wn(function(t) {
        return new ye(Math.floor(t / 1e3) * 1e3);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), Nt.seconds = Nt.second.range, Nt.seconds.utc = Nt.second.utc.range, Nt.minute = wn(function(t) {
        return new ye(Math.floor(t / 6e4) * 6e4);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), Nt.minutes = Nt.minute.range, Nt.minutes.utc = Nt.minute.utc.range, Nt.hour = wn(function(t) {
        var e = t.getTimezoneOffset() / 60;
        return new ye((Math.floor(t / 36e5 - e) + e) * 36e5);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 36e5);
      }, function(t) {
        return t.getHours();
      }), Nt.hours = Nt.hour.range, Nt.hours.utc = Nt.hour.utc.range, Nt.month = wn(function(t) {
        return t = Nt.day(t), t.setDate(1), t;
      }, function(t, e) {
        t.setMonth(t.getMonth() + e);
      }, function(t) {
        return t.getMonth();
      }), Nt.months = Nt.month.range, Nt.months.utc = Nt.month.utc.range;
      function No(t, e, n) {
        function r(o) {
          return t(o);
        }
        r.invert = function(o) {
          return An(t.invert(o));
        }, r.domain = function(o) {
          return arguments.length ? (t.domain(o), r) : t.domain().map(An);
        };
        function i(o, s) {
          var a = o[1] - o[0], l = a / s, c = u.bisect(mi, l);
          return c == mi.length ? [e.year, Xn(o.map(function(f) {
            return f / 31536e6;
          }), s)[2]] : c ? e[l / mi[c - 1] < mi[c] / l ? c - 1 : c] : [gf, Xn(o, s)[2]];
        }
        return r.nice = function(o, s) {
          var a = r.domain(), l = Qn(a), c = o == null ? i(l, 10) : typeof o == "number" && i(l, o);
          c && (o = c[0], s = c[1]);
          function f(d) {
            return !isNaN(d) && !o.range(d, An(+d + 1), s).length;
          }
          return r.domain(oi(a, s > 1 ? {
            floor: function(d) {
              for (; f(d = o.floor(d)); ) d = An(d - 1);
              return d;
            },
            ceil: function(d) {
              for (; f(d = o.ceil(d)); ) d = An(+d + 1);
              return d;
            }
          } : o));
        }, r.ticks = function(o, s) {
          var a = Qn(r.domain()), l = o == null ? i(a, 10) : typeof o == "number" ? i(a, o) : !o.range && [{
            range: o
          }, s];
          return l && (o = l[0], s = l[1]), o.range(a[0], An(+a[1] + 1), s < 1 ? 1 : s);
        }, r.tickFormat = function() {
          return n;
        }, r.copy = function() {
          return No(t.copy(), e, n);
        }, _o(r, t);
      }
      function An(t) {
        return new Date(t);
      }
      var mi = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], To = [[Nt.second, 1], [Nt.second, 5], [Nt.second, 15], [Nt.second, 30], [Nt.minute, 1], [Nt.minute, 5], [Nt.minute, 15], [Nt.minute, 30], [Nt.hour, 1], [Nt.hour, 3], [Nt.hour, 6], [Nt.hour, 12], [Nt.day, 1], [Nt.day, 2], [Nt.week, 1], [Nt.month, 1], [Nt.month, 3], [Nt.year, 1]], hf = Ao.multi([[".%L", function(t) {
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
      }], ["%Y", sr]]), gf = {
        range: function(t, e, n) {
          return u.range(Math.ceil(t / n) * n, +e, n).map(An);
        },
        floor: Ct,
        ceil: Ct
      };
      To.year = Nt.year, Nt.scale = function() {
        return No(u.scale.linear(), To, hf);
      };
      var nl = To.map(function(t) {
        return [t[0].utc, t[1]];
      }), mf = tl.multi([[".%L", function(t) {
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
      }], ["%Y", sr]]);
      nl.year = Nt.year.utc, Nt.scale.utc = function() {
        return No(u.scale.linear(), nl, mf);
      }, u.text = Di(function(t) {
        return t.responseText;
      }), u.json = function(t, e) {
        return $r(t, "application/json", _f, e);
      };
      function _f(t) {
        return JSON.parse(t.responseText);
      }
      u.html = function(t, e) {
        return $r(t, "text/html", vf, e);
      };
      function vf(t) {
        var e = D.createRange();
        return e.selectNode(D.body), e.createContextualFragment(t.responseText);
      }
      u.xml = Di(function(t) {
        return t.responseXML;
      }), g.exports ? g.exports = u : this.d3 = u;
    }).call(globalThis);
  })(Ro)), Ro.exports;
}
var Tf = Nf();
const be = /* @__PURE__ */ zf(Tf);
let Fo = { timebuckets: [], formatNumber: (g) => g };
function Oo({ timebuckets: g = [], formatNumber: u = null } = {}) {
  Fo = {
    timebuckets: g,
    formatNumber: typeof u == "function" ? u : (M) => M
  };
}
function fl() {
  return typeof window < "u" ? window.jQuery : null;
}
const mn = {
  header(g, u) {
    const M = fl();
    if (!M) return;
    const z = M("#grid_graph");
    z.html("");
    const D = u.range(), E = u.rangeBand(), T = be.select(z.get(0)).append("svg");
    T.attr("height", "15px"), T.attr("width", Math.max(z.width(), 0));
    const F = Fo.timebuckets;
    let B = 0;
    for (const P in F) {
      const Y = g + D[P] + E / 2;
      if (B <= Y) {
        const vt = T.append("text").attr("class", F[P].history ? "svgheaderhistory" : "svgheadertext").attr("x", Y).attr("y", "12").attr("data-bucket", P).text(F[P].name).on("mouseenter", function() {
          const kt = parseInt(M(this).attr("data-bucket")), Lt = "&nbsp;" + F[kt].startdate + " - " + F[kt].enddate + "&nbsp;";
          mn.showTooltip(Lt.replaceAll(" 00:00:00", ""));
        }).on("mouseleave", mn.hideTooltip).on("mousemove", mn.moveTooltip);
        B = Y + vt.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(g) {
    let u = be.select("#tooltip");
    u.empty() && (u = be.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), u.html("" + g).style("display", "block"), mn.moveTooltip();
  },
  hideTooltip() {
    be.select("#tooltip").style("display", "none"), be.event && be.event.stopPropagation();
  },
  moveTooltip() {
    const g = fl();
    if (!g) return;
    let u = be.event.pageX + 5, M = be.event.pageY - 28;
    const z = g(window).width() - g("#tooltip").width() - 20, D = g(window).height() - g("#tooltip").height() - 20;
    u > z && (u = z, M = be.event.pageY + 5), M > D && (M = be.event.pageY - g("#tooltip").height() - 25), be.select("#tooltip").style({ left: u + "px", top: M + "px" }), be.event && be.event.stopPropagation();
  },
  miniAxis(g) {
    const u = this.scale().range(), M = this.scale().domain();
    g.append("path").attr("class", "domain").attr("d", "M-10 0 H0 V" + (u[0] - 2) + " H-10"), g.append("text").attr("x", -2).attr("y", 13).attr("text-anchor", "end").text(Rf(Math.round(M[1]))), g.append("text").attr("x", -2).attr("y", u[0] - 5).attr("text-anchor", "end").text(Math.round(M[0], 0));
  }
};
function Rf(g) {
  return Fo.formatNumber(g);
}
function yl(g, u) {
  return g(u);
}
function Lo(g, u, M = null, z = null) {
  return !g || !u ? !1 : typeof g.mount == "function" ? (g.mount(u, M, z), !0) : M && typeof g.update == "function" ? (g.update(M), !0) : !1;
}
function wl(g, u) {
  return !g || typeof g.update != "function" ? !1 : (g.update(u), !0);
}
function Do(g, u = null) {
  return !g || typeof g.destroy != "function" ? !1 : (g.destroy(u), !0);
}
function Of({
  factory: g,
  rendererOptions: u = {},
  data: M = null,
  mountArgs: z = null,
  el: D = null,
  autoResize: E = !0,
  enabled: T = !0,
  prepare: F = null,
  onMount: B = null,
  onUpdate: P = null
} = {}) {
  const Y = D || wi(null), vt = wi(null), kt = wi(null);
  let Lt = null, xt = null, St = !1;
  const wt = () => vi(M), Bt = () => vi(z), Q = () => ({ el: Y.value, renderer: vt.value });
  function X(L, V) {
    return console.error(L, V), kt.value = V, !1;
  }
  function K() {
    try {
      return yl(g, { ...vi(u), d3: be, graph: mn });
    } catch (L) {
      return X("Failed to create D3 renderer", L), null;
    }
  }
  function _t(L) {
    if (!Y.value || !vt.value && (vt.value = K(), !vt.value))
      return !1;
    kt.value = null;
    try {
      Lo(vt.value, Y.value, wt(), L ?? Bt());
    } catch (V) {
      return X("Failed to mount D3 chart", V);
    }
    if (!St && (St = !0, typeof F == "function"))
      try {
        F(vt.value, Y.value);
      } catch (V) {
        X("Failed to prepare D3 chart", V);
      }
    return typeof B == "function" && B(Q()), !0;
  }
  function tt(L) {
    if (!vt.value) return !1;
    try {
      if (!wl(vt.value, L ?? wt())) return !1;
    } catch (V) {
      return X("Failed to update D3 chart", V);
    }
    return typeof P == "function" && P(Q()), !0;
  }
  function Rt() {
    try {
      Do(vt.value, Y.value);
    } catch {
    }
    vt.value = null, St = !1;
  }
  function Ot() {
    return Rt(), _t();
  }
  function S() {
    !E || typeof ResizeObserver > "u" || !Y.value || (Lt = new ResizeObserver(() => {
      clearTimeout(xt), xt = setTimeout(() => tt(), 150);
    }), Lt.observe(Y.value));
  }
  return Po(async () => {
    await yr(), T && _t(), S();
  }), Kn(
    () => vi(M),
    (L) => {
      vt.value && tt(L);
    }
  ), xi(() => {
    clearTimeout(xt), Lt && (Lt.disconnect(), Lt = null), Rt();
  }), { el: Y, renderer: vt, error: kt, mount: _t, update: tt, remount: Ot };
}
function Gp() {
  const g = Jn(), u = [];
  let M = !0;
  function z(T) {
    T && new Function("d3", "graph", T)(be, mn);
  }
  async function D(T) {
    if (M) {
      if (T.asynchronous)
        try {
          T.html = await ol(`/widget/${T.name}/${T.args || ""}`, g);
        } catch {
          T.html = Zt(Ft("failed"));
        }
      if (M && (await yr(), !!M)) {
        try {
          z(T.javascript);
        } catch (F) {
          console.error(`widget ${T.name} script failed`, F);
        }
        if (T.asynchronous && T.repeat) {
          const F = setInterval(async () => {
            if (M)
              try {
                const B = await ol(`/widget/${T.name}/${T.args || ""}`, g);
                if (!M || (z(T.javascript_before_repeat), T.html = B, await yr(), !M)) return;
                z(T.javascript_after_repeat);
              } catch {
              }
          }, 5e3);
          u.push(F);
        }
      }
    }
  }
  async function E(T) {
    await Promise.all(T.map((F) => D(F)));
  }
  return xi(() => {
    for (M = !1; u.length; ) clearInterval(u.pop());
  }), { runScript: z, loadWidget: D, loadWidgets: E };
}
function Pf(g, u) {
  const M = xe(null), z = xe(!1), D = xe(null), E = xe(null);
  async function T() {
    const F = u.value;
    if (!F || F === "/") {
      E.value = F || "/";
      return;
    }
    z.value = !0, D.value = null, E.value = null, M.value = null;
    const B = F.includes("?") ? "&" : "?";
    try {
      const P = await gn(F + B + "format=meta", {}, g);
      if (typeof P == "string") {
        E.value = F;
        return;
      }
      M.value = P;
    } catch (P) {
      P && P.status === 404 ? E.value = F : D.value = P;
    } finally {
      z.value = !1;
    }
  }
  return Kn(u, T, { immediate: !0 }), { meta: M, loading: z, error: D, htmlFallback: E, reload: T };
}
async function Ff(g, u) {
  if (!u) return {};
  try {
    const M = await gn(
      "/settings/?reportkey=" + encodeURIComponent(u),
      {},
      g
    );
    return M && typeof M == "object" ? M : {};
  } catch {
    return {};
  }
}
function bl(g) {
  const u = Mf(), M = Jn(), z = se(() => u.fullPath), {
    meta: D,
    loading: E,
    error: T,
    htmlFallback: F,
    reload: B
  } = Pf(M, z), P = wi(null), Y = xe(!1);
  async function vt() {
    const wt = u.meta.reportKey;
    if (!wt) {
      P.value = null;
      return;
    }
    Y.value = !0;
    try {
      P.value = await Ff(M, wt);
    } finally {
      Y.value = !1;
    }
  }
  Kn(z, vt, { immediate: !0 });
  const kt = se(() => M.prefix + u.path), Lt = se(() => u.fullPath.slice(u.path.length)), xt = se(() => {
    const wt = D.value;
    if (!wt || Y.value) return null;
    const Bt = P.value || {};
    return { ...wt, preferences: Bt, favorites: Bt.favorites || {} };
  }), St = se(
    () => !!F.value || !!xt.value && !g.includes(xt.value.report_type)
  );
  return Kn(
    () => D.value,
    (wt) => {
      wt && wt.title && M.pushCrumb(wt.title, u.fullPath);
    }
  ), { meta: xt, loading: E, error: T, isNotFound: St, reload: B, origin: kt, search: Lt, route: u };
}
function tr(g) {
  if (g)
    try {
      if (typeof g.matches == "function" && g.matches("#graph,[data-d3-single]"))
        return g;
      if (typeof g.querySelector == "function") {
        const u = g.querySelector("#graph,[data-d3-single]");
        if (u) return u;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function qo() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function er(g, u, M) {
  const z = qo();
  let D = 0, E = 0;
  if (g && (D = g.clientWidth || 0, E = g.clientHeight || 0), (!D || !E) && z)
    try {
      !D && u && (D = z(u).width() || 0), !E && M && (E = z(M).height() || 0);
    } catch {
    }
  return { width: D, height: E };
}
function Pn(g, u) {
  if (g && typeof g.querySelector == "function") {
    const z = g.querySelector(u);
    if (z && z.clientWidth) return z.clientWidth;
    if (g.clientWidth) return g.clientWidth;
  }
  const M = qo();
  if (M)
    try {
      const z = M(u).width();
      if (z) return z;
    } catch {
    }
  return 0;
}
function nr({ hostEl: g, singleEl: u, single: M }) {
  if (M) return u ? [u] : [];
  const z = qo(), D = g || (typeof document < "u" ? document : null);
  if (z && D)
    try {
      if (D === document) return z("#grid").find(".graph").toArray();
      const E = z(D).find(".graph").toArray();
      if (E.length) return E;
    } catch {
    }
  return D && typeof D.querySelectorAll == "function" ? Array.from(D.querySelectorAll(".graph")) : [];
}
function _n(g) {
  const u = g || (typeof document < "u" ? document : null);
  if (!(!u || typeof u.querySelectorAll != "function"))
    try {
      u.querySelectorAll("svg").forEach((M) => M.remove());
    } catch {
    }
}
function xl(g) {
  const u = g && g.preferences || {}, M = u.favorites || g && g.favorites || {};
  return u.favorites = M, window.preferences = u, window.favorites = u.favorites, { preferences: u, favorites: u.favorites };
}
function Lf({ prefix: g = "", t: u = (M) => M } = {}) {
  function M(F) {
    let B = parseInt(F.color);
    if (F.inventory_item || F.leadtime) {
      if (!isNaN(B))
        return B >= 100 && B < 999999 ? "#008000" : B === 0 ? "#f00" : B === 999999 ? "white" : (B = Math.round(B / 100 * 255), "rgb(255," + B + ",0)");
    } else {
      const P = Math.round(parseInt(F.delay) / 8640) / 10;
      if (parseInt(F.criticality) === 999) return "#f00";
      if (P < 0 || P === 0) return "#008000";
      if (P > 0)
        return B > 100 || B < 0 ? "#f00" : "rgb(255," + Math.round(B / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function z(F) {
    return typeof F == "string" || F instanceof String ? F.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : F;
  }
  function D(F, B, P) {
    const Y = window.gantt, vt = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, kt = window.jQuery("#jqgh_grid_operationplans").width() || 1, Lt = kt / 1e4, xt = 1e4 / kt * 0.5, St = [], wt = (P.operationplans || []).slice().sort((Q, X) => {
      const K = Number(Q.start_ts ?? Q.startdate ?? Q.x ?? 0), _t = Number(X.start_ts ?? X.startdate ?? X.x ?? 0);
      if (K !== _t) return K - _t;
      const tt = Number(Q.end_ts ?? Q.enddate ?? (Q.x ?? 0) + (Q.w ?? 0)), Rt = Number(X.end_ts ?? X.enddate ?? (X.x ?? 0) + (X.w ?? 0));
      if (tt !== Rt) return tt - Rt;
      const Ot = Number(Q.x) || 0, S = Number(X.x) || 0;
      if (Ot !== S) return Ot - S;
      const L = Number(Q.w) || 0, V = Number(X.w) || 0;
      return L !== V ? L - V : String(Q.reference || "").localeCompare(String(X.reference || ""));
    }), Bt = [];
    for (const Q of wt) {
      const X = Number(Q.x) || 0, K = Math.max(Number(Q.w) || 0, 1), _t = X + K;
      let tt = 0;
      for (; tt < St.length; ++tt)
        if (X >= St[tt] - xt) {
          St[tt] = _t;
          break;
        }
      tt >= St.length && St.push(_t);
      const Rt = vt[Q.type] || "";
      let S = `<a href="${Rt ? `${g}/data/input/${Rt}/?reference=${encodeURIComponent(String(Q.reference || ""))}` : "#"}"><rect class="opplan" x="${X}" y="${-tt * Y.rowsize}" fill="${M(Q)}" width="${K}" height="${Y.rowsize - 3}"`;
      Q.status === "proposed" && (S += ' fill-opacity="0.5"');
      for (const [L, V] of Object.entries(Q))
        V != null && (L === "w" || L === "x" || (S += ` data-${L}="${z(String(V))}"`));
      S += "/></a>", Bt.push(S);
    }
    return Bt.push(
      `<line x1="${P.due}" y1="${Y.rowsize}" x2="${P.due}" y2="-${St.length * Y.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), Bt.push(
      `<line x1="${P.current}" y1="${Y.rowsize}" x2="${P.current}" y2="-${St.length * Y.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${Y.rowsize * St.length + 3}px"><g class="transformer" transform="scale(${Lt},1) translate(0, ${(St.length - 1) * Y.rowsize + 3})" title="${St.length}">` + Bt.join(`
`) + "</g></svg>";
  }
  function E(F) {
    if (F === void 0 || F === "") return "";
    let B = "";
    for (const P in F)
      B += F[P] + `<a href="${g}/detail/input/resource/` + window.admin_escape(F[P]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return B;
  }
  function T() {
    const F = this, B = (St) => window.jQuery(F).attr("data-" + St), P = window.gettext || ((St) => St);
    let Y = "", vt = Math.round(parseFloat(parseInt(B("delay"))) / 8640) / 10;
    vt < 0.1 ? vt = "" + -vt + " days early" : vt > 0.1 ? vt = "" + vt + " days late" : vt = "on time", B("description") && (Y += P("description") + ": " + B("description") + "<br>"), B("batch") && (Y += P("batch") + ": " + B("batch") + "<br>");
    const kt = B("type"), Lt = (St) => window.grid ? window.grid.formatNumber(St) : St, xt = (St) => P(St) + "<br>" + (B("operation") ? B("operation") + "<br>" : "") + P("reference") + ": " + B("reference") + "<br>" + Y + P("start") + ": " + B("startdate") + "<br>" + P("end") + ": " + B("enddate") + "<br>" + P("quantity") + ": " + Lt(parseFloat(B("quantity"))) + "<br>" + (B("required_quantity") != null ? P("required quantity") + ": " + Lt(parseFloat(B("required_quantity"))) + "<br>" : "") + P("criticality") + ": " + B("criticality") + "<br>" + P("delay") + ": " + vt + "<br>" + P("status") + ": " + P(B("status")) + "<br>";
    return kt === "MO" ? xt("manufacturing order") : kt === "WO" ? xt("work order") : kt === "PO" ? xt("purchase order").replace(
      "<br>",
      " " + B("item") + " @ " + B("location") + "<br>" + (B("supplier") ? P("supplier") + ": " + B("supplier") + "<br>" : "")
    ) : kt === "DO" ? xt("distribution order").replace(
      "<br>",
      " " + B("item") + " @ " + B("location") + "<br>" + (B("origin") ? P("origin") + ": " + B("origin") + "<br>" : "")
    ) : kt === "STCK" ? P("inventory") + "<br>" + B("item") + " @ " + B("location") + "<br>" + P("quantity") + ": " + Lt(parseFloat(B("quantity"))) + "<br>" : kt === "DLVR" ? P("customer delivery") + "<br>" + Y + B("item") + " @ " + B("location") + "<br>" + P("demand") + ": " + B("demand") + "<br>" + P("start") + ": " + B("startdate") + "<br>" + P("end") + ": " + B("enddate") + "<br>" + P("quantity") + ": " + Lt(parseFloat(B("quantity"))) + "<br>" + P("criticality") + ": " + B("criticality") + "<br>" + P("delay") + ": " + vt + "<br>" + P("status") + ": " + P(B("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: { ganttcell: D, reslistfmt: E, buildcolor: M, escapeAttribute: z, buildtooltip: T },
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
          title: T,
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
function Df({ prefix: g = "", d3: u = null, graph: M = null } = {}) {
  let z = [], D = [], E = {}, T = {}, F = {}, B = {}, P = 0, Y = 0, vt = 150, kt = null, Lt = null, xt = null, St = null, wt = null, Bt = null, Q = null;
  const X = {}, K = {}, _t = {};
  let tt = null;
  const Rt = () => {
    var $, H;
    if (tt) {
      if (($ = tt.matches) != null && $.call(tt, "#svggraph,[data-d3-single]")) return tt;
      const O = (H = tt.querySelector) == null ? void 0 : H.call(tt, "#svggraph,[data-d3-path]");
      return O || tt;
    }
    return typeof document < "u" ? document.getElementById("svggraph") : null;
  };
  function Ot($) {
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
  function S($) {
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
  function L($) {
    if ($ === void 0 || $ === "") return "";
    let H = "";
    for (const O in $) {
      const k = Array.isArray($[O]) ? $[O][0] : $[O];
      H += k + `<a href="${g}/detail/input/resource/` + window.admin_escape(String(k)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    }
    return H;
  }
  function V($) {
    return $.type === "resource" ? "resource" : $.type === "buffer" ? "buffer" : "operation";
  }
  function G($, H) {
    const O = {}, k = [$];
    for (O[$] = !0; k.length; ) {
      const pt = k.pop();
      for (const I of D) {
        const q = I.source.id, $t = I.target.id;
        let it = -1;
        H ? $t === pt && (it = q) : q === pt && (it = $t), it >= 0 && !O[it] && (O[it] = !0, k.push(it));
      }
    }
    return O;
  }
  function bt($) {
    const H = {};
    for (const O of z) O.level === $ && (H[O.id] = !0);
    return H;
  }
  function At($, H) {
    let O = !0;
    for (; O; ) {
      O = !1;
      for (const k of z) {
        if (!$[k.id] || k.parent < 0) continue;
        const pt = z[k.parent];
        if (!(!pt || pt.type !== "routing")) {
          $[pt.id] || ($[pt.id] = !0, O = !0);
          for (const I of z)
            if (I.parent === pt.id) {
              $[I.id] || ($[I.id] = !0, O = !0);
              const q = G(I.id, H);
              for (const $t in q)
                $[$t] || ($[$t] = !0, O = !0);
            }
        }
      }
    }
    return $;
  }
  function jt($, H) {
    let O = !0;
    for (; O; ) {
      O = !1;
      for (const k of z) {
        if (!$[k.id] || k.parent < 0) continue;
        const pt = z[k.parent];
        if (!pt || pt.type !== "routing") continue;
        const I = G(k.id, !0);
        for (const q in I) {
          const $t = z[parseInt(q)];
          $t && $t.type === "buffer" && !H[q] && !$[q] && ($[q] = !0, O = !0);
        }
      }
    }
    return $;
  }
  function Ct($, H) {
    let O = !0;
    for (; O; ) {
      O = !1;
      for (const k of z) {
        if (!$[k.id] || !Ot(k)) continue;
        const pt = G(k.id, !0);
        for (const I in pt)
          !H[I] && !$[I] && ($[I] = !0, O = !0);
      }
    }
    return $;
  }
  function Yt($, H) {
    for (const O of z) {
      if (O.type !== "resource" || H && H[O.id]) continue;
      let k = !0, pt = !1;
      for (const I of D)
        if (I.type === "load" && I.target.id === O.id && (pt = !0, !$[I.source.id])) {
          k = !1;
          break;
        }
      pt && k && ($[O.id] = !0);
    }
    return $;
  }
  function rt($, H) {
    let O = !0;
    for (; O; ) {
      O = !1;
      for (const k of z) {
        if ($[k.id] || H && H[k.id] || !Ot(k)) continue;
        let pt = !1, I = !0;
        for (const q of D) {
          if (q.type !== "flow") continue;
          let $t = null;
          if (q.source.id === k.id && q.target.type === "buffer" ? $t = q.target : q.target.id === k.id && q.source.type === "buffer" && ($t = q.source), !!$t && (pt = !0, !$[$t.id])) {
            I = !1;
            break;
          }
        }
        pt && I && ($[k.id] = !0, O = !0);
      }
    }
    return $;
  }
  function ct($, H) {
    for (const O of z) {
      if (O.type !== "buffer" || H[O.id]) continue;
      let k = !1, pt = !0;
      for (const I of D)
        if (I.type === "flow" && I.target.id === O.id && Ot(I.source) && (k = !0, !$[I.source.id])) {
          pt = !1;
          break;
        }
      k && pt && ($[O.id] = !0);
    }
    return $;
  }
  function ft() {
    for (const k of z) _t[k.id] = !0;
    const $ = {};
    let H = null, O = null;
    for (const k in X)
      X[k] && (H === null || parseFloat(k) < H) && (H = parseFloat(k));
    for (const k in K)
      K[k] && (O === null || parseFloat(k) > O) && (O = parseFloat(k));
    if (H !== null) {
      let k = {};
      const pt = bt(H);
      for (const I in pt) $[I] = !0;
      for (const I in pt) {
        const q = G(parseInt(I), !0);
        for (const $t in q) pt[$t] || (k[$t] = !0);
      }
      k = At(k, !0), k = ct(k, $), k = rt(k, $), k = Yt(k, $);
      for (const I in k)
        $[I] || (_t[I] = !1);
    }
    if (O !== null) {
      let k = {};
      const pt = bt(O), I = {};
      for (const q in pt) {
        $[q] = !0;
        const $t = G(parseInt(q), !0);
        for (const it in $t) I[it] = !0;
      }
      for (const q in pt) {
        const $t = G(parseInt(q), !1);
        for (const it in $t) pt[it] || (k[it] = !0);
      }
      k = At(k, !1), k = Ct(k, I), k = jt(k, I), k = ct(k, $), k = rt(k, $), k = Yt(k, $);
      for (const q in k)
        $[q] || (_t[q] = !1);
    }
    xt && xt.style("display", (k) => _t[k.id] ? null : "none"), St && St.style(
      "display",
      (k) => _t[k.source.id] && _t[k.target.id] ? null : "none"
    ), wt && (wt.style("display", (k) => {
      for (const pt in X)
        if (X[pt] && k.level > parseFloat(pt)) return "none";
      for (const pt in K)
        if (K[pt] && k.level < parseFloat(pt)) return "none";
      return null;
    }), wt.selectAll("line.level-upstream-vertical").style(
      "display",
      (k) => k.show_upstream && !X[k.level] ? null : "none"
    ), wt.selectAll("line.level-downstream-vertical").style(
      "display",
      (k) => k.show_downstream && !K[k.level] ? null : "none"
    )), et();
  }
  function st($, H) {
    const O = H === "upstream" ? X : K;
    if (O[$]) delete O[$];
    else {
      for (const k in O) O[k] && delete O[k];
      O[$] = !0;
    }
    ft();
  }
  function Pt($, H) {
    u.event.stopPropagation(), st($.level, H);
  }
  function It($) {
    if ($.parent >= 0 && $.suboperindex >= 0) {
      const H = z[$.parent], O = H && H.halfW ? 2 * H.halfW : 105, k = H && H.numsuboperations > 0 ? H.numsuboperations : 1, pt = 8, I = 4, q = (O - 2 * pt) / k;
      $._subopW = q - 2 * I;
    }
    return "translate(" + $.x + " " + $.y + ")";
  }
  function Vt($) {
    const H = 2 * $.alpha / 10;
    xt.attr("transform", (O) => {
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
      ].includes(O.type))
        if (O.parent >= 0)
          if (O.suboperindex < 0)
            O.x = z[O.parent].x, O.y = z[O.parent].y + (O.suboperindex + z[O.parent].numsuboperations + 1) * 30 - 5;
          else {
            const k = z[O.parent], pt = k && k.halfW ? 2 * k.halfW : 105, I = pt / 2, q = 8;
            O.y = z[O.parent].y, O.x = z[O.parent].x - I + q + (O.suboperindex - 0.5) * (pt - 2 * q) / z[O.parent].numsuboperations;
          }
        else
          O.x = vt * (0.5 + Y - O.level), O.type !== "buffer" && (O.y += (1e3 - O.y) * H);
      else O.parent < 0 && (O.type !== "resource" && (O.x = vt * (0.5 + Y - O.level)), O.y += (1e3 - O.y) * H);
      return It(O);
    }), Dt();
  }
  function Dt() {
    St && St.attr("d", function($) {
      const H = $.source, O = $.target, k = (H.x + O.x) / 2;
      return `M${H.x},${H.y} C${k},${H.y} ${k},${O.y} ${O.x},${O.y}`;
    });
  }
  function et() {
    if (!wt) return;
    let $ = 1 / 0;
    for (const O of z) {
      let k = O.y;
      O.type === "resource" ? k = O.y - (O.halfH || 14) : (O.type === "routing" || O.type === "alternate" || O.type === "split") && O.numsuboperations && (k = O.type === "routing" ? O.y - 40 : O.y - 13), k < $ && ($ = k);
    }
    isFinite($) || ($ = 60);
    const H = $ - 40;
    wt.attr("transform", (O) => "translate(" + O.x + " " + H + ")");
  }
  function mt($) {
    const H = u, O = Rt();
    if (!H || !O) return;
    z = [], D = [], E = {}, T = {}, F = {}, B = {}, P = 0, Y = 0;
    for (const ht in X) delete X[ht];
    for (const ht in K) delete K[ht];
    const k = $ && $.rows || [];
    let pt = -1;
    const I = {};
    for (const ht of k) {
      const ne = ht.operation || ht.item || ht.id;
      if (!ne || ne in E && ht.type !== "purchase") continue;
      const fe = parseInt(ht.realdepth) || 0;
      B[fe] = !0, fe < P && (P = fe), fe > Y && (Y = fe);
      let We = -1;
      ht.parentoper != null && ht.parentoper in E && (We = E[ht.parentoper]);
      let Te = "operation";
      (ht.alternate === "true" || ht.alternate === !0) && (Te = "operation_alternate"), ["alternate", "routing", "split"].includes(ht.type) ? Te = ht.type : ht.type === "purchase" ? Te = "itemsupplier" : ht.type === "distribution" && (Te = ht.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
      const Re = ht.numsuboperations != null ? Math.abs(parseInt(ht.numsuboperations)) : 0;
      let he = -1;
      if (Te === "itemsupplier" && Array.isArray(ht.buffers)) {
        const te = ht.buffers.map((ge) => ge[0]).sort().join("|");
        te && te in I && (he = I[te]);
      }
      if (he < 0 && (pt += 1, he = z.push({
        id: pt,
        level: fe,
        name: ne,
        item: ht.item || ne,
        tooltip: ne,
        weight: 1,
        type: Te,
        parent: We,
        suboperindex: ht.suboperation != null ? parseInt(ht.suboperation) : 0,
        numsuboperations: Re,
        halfW: 52,
        halfH: 13,
        y: 1e3 + pt,
        charge: We > -1 ? 0 : -200
      }) - 1), E[ne] = z[he].id, Array.isArray(ht.blockedby))
        for (const te of ht.blockedby)
          te && te[0] in E && D.push({ source: z[E[te[0]]], target: z[he], type: "depends" });
      if (Array.isArray(ht.blocking))
        for (const te of ht.blocking)
          te && te[0] in E && D.push({ source: z[he], target: z[E[te[0]]], type: "depends" });
      if (Array.isArray(ht.resources))
        for (const te of ht.resources) {
          const ge = te && te[0];
          ge && (ge in T || (pt += 1, T[ge] = z.push({
            id: pt,
            level: fe,
            name: ge,
            weight: 1,
            type: "resource",
            parent: -1,
            suboperindex: 0,
            numsuboperations: 0,
            halfW: 34,
            halfH: 14,
            y: 900 + pt,
            charge: -200
          }) - 1), D.push({ source: z[he], target: z[T[ge]], type: "load" }));
        }
      if (Array.isArray(ht.buffers))
        for (const te of ht.buffers) {
          const ge = te && te[0];
          if (!ge) continue;
          const Fn = te[1] > 0, Ln = te[2] === "infinite", Ve = Fn ? fe - 0.5 : fe + 0.5;
          if (Ve < P && (P = Ve), Ve > Y && (Y = Ve), ge in F) {
            const rr = z[F[ge]];
            rr.level < Ve && (rr.level = Ve), Ln && (rr.infinite = !0), Fn ? D.push({ source: z[he], target: z[F[ge]], type: "flow" }) : D.push({ source: z[F[ge]], target: z[he], type: "flow" });
          } else
            pt += 1, F[ge] = z.push({
              id: pt,
              level: Ve,
              name: ge,
              weight: 1,
              type: "buffer",
              infinite: Ln,
              parent: -1,
              suboperindex: 0,
              numsuboperations: 0,
              halfW: 30,
              halfH: 10,
              y: 1050,
              charge: -200
            }) - 1, Fn ? D.push({ source: z[he], target: z[F[ge]], type: "flow" }) : D.push({ source: z[F[ge]], target: z[he], type: "flow" });
        }
    }
    if (!z.length) return;
    let q = !0, $t = 50;
    for (; q && $t-- > 0; ) {
      q = !1;
      for (const ht of D) {
        if (ht.type !== "flow" && ht.type !== "depends") continue;
        const ne = ht.source, fe = ht.target;
        if (ht.type === "depends" && ne.parent >= 0 && ne.parent === fe.parent) continue;
        let We = ne.level;
        ne.parent >= 0 && z[ne.parent] && (We = Math.max(We, z[ne.parent].level));
        let Te = fe.level;
        if (fe.parent >= 0 && z[fe.parent] && (Te = Math.max(Te, z[fe.parent].level)), We > Te) continue;
        const Re = ne.type === "buffer" || fe.type === "buffer" ? 0.5 : 1, he = Te + Re;
        let te = ne;
        ne.parent >= 0 && z[ne.parent] && (te = z[ne.parent]), te.level < he && (te.level = he, he > Y && (Y = he), q = !0);
      }
    }
    const it = {};
    for (const ht of z) it[ht.level] = !0;
    const Tt = Object.keys(it).map(parseFloat).sort((ht, ne) => ht - ne), yt = {};
    for (let ht = 0; ht < Tt.length; ht++) yt[Tt[ht]] = ht * 0.5;
    for (const ht of z) ht.level = yt[ht.level];
    const qt = {};
    for (const ht in B) {
      const ne = parseFloat(ht);
      yt[ne] !== void 0 && (qt[yt[ne]] = !0);
    }
    B = qt, P = Tt.length > 0 ? 0 : P, Y = Tt.length > 0 ? (Tt.length - 1) * 0.5 : Y, O.innerHTML = "";
    const Jt = O.clientWidth || 800, ve = 2e3;
    vt = Jt / (Y - P + 1), vt < 500 && (vt = 500);
    for (const ht of z) ht.x = vt * (0.5 + Y - ht.level);
    Bt = H.layout.force().charge((ht) => ht.charge || -200).linkDistance(70).size([Jt, ve]).nodes(z).links(D).start(), kt = H.select(O).append("svg").attr("width", Jt).attr("height", ve), Lt = kt.append("g");
    const ce = kt.append("defs"), Ne = (ht, ne) => {
      ce.append("marker").attr("id", ht).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", ne);
    };
    Ne("path-arrow", "#475569"), Ne("path-arrow-load", "#94a3b8"), St = Lt.selectAll("path.graphlink").data(D).enter().append("path").attr("class", (ht) => "graphlink " + ht.type).attr("fill", "none").attr(
      "stroke",
      (ht) => ht.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
    ).attr("stroke-width", (ht) => ht.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (ht) => ht.type === "load" ? "5,4" : null).attr(
      "marker-end",
      (ht) => ht.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
    ), xt = Lt.selectAll("g.path-node").data(z).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(ht) {
      H.event && H.event.defaultPrevented || (window.location.href = `${g}/detail/input/${V(ht)}/${window.admin_escape(ht.name)}/`);
    }).on("mouseenter", function(ht) {
      const ne = M;
      ne && ne.showTooltip && ne.showTooltip(ht.tooltip || ht.name);
    }).on("mouseleave", () => {
      const ht = M;
      ht && ht.hideTooltip();
    }).on("mousemove", () => {
      const ht = M;
      ht && ht.moveTooltip();
    }).call(Bt.drag), xt.filter((ht) => ht.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (ht) => S(ht.type)), xt.filter((ht) => ht.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (ht) => S(ht.type)), xt.filter((ht) => ht.type !== "resource" && ht.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (ht) => S(ht.type)), xt.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((ht) => ht.name && ht.name.length > 16 ? ht.name.slice(0, 15) + "…" : ht.name), Bt.on("tick", Vt), dt(), Q = H.behavior.zoom().scaleExtent([0.2, 4]).on(
      "zoom",
      () => Lt.attr(
        "transform",
        `translate(${H.event.translate}) scale(${H.event.scale})`
      )
    ), kt.call(Q).on("dblclick.zoom", null), ft(), O.scrollTop = 900;
  }
  function dt($) {
    const H = [];
    for (const k in B) H.push(parseFloat(k));
    H.sort((k, pt) => k - pt);
    const O = [];
    for (let k = 0; k < H.length; k++)
      O.push({
        level: H[k],
        x: vt * (0.5 + Y - H[k]),
        y: 900,
        show_upstream: k < H.length - 1,
        show_downstream: k > 0
      });
    wt = kt.append("svg:g").selectAll("g.level-control").data(O).enter().append("svg:g").attr("class", "level-control").attr("transform", (k) => "translate(" + k.x + " " + k.y + ")"), wt.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (k) => k.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (k) => Pt(k, "upstream")), wt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (k) => k.show_upstream ? null : "none").on("click", (k) => Pt(k, "upstream")), wt.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (k) => k.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (k) => Pt(k, "downstream")), wt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (k) => k.show_downstream ? null : "none").on("click", (k) => Pt(k, "downstream")), et();
  }
  return {
    id: "path",
    globals: { reslistfmt: L },
    mount($, H) {
      if ($ && (tt = $), H)
        try {
          mt(H);
        } catch (O) {
          console.error("Failed to draw the supply path graph", O);
        }
    },
    update($) {
      if ($)
        try {
          mt($);
        } catch (H) {
          console.error("Failed to draw the supply path graph", H);
        }
    },
    destroy($ = null) {
      if (Bt && Bt.stop(), kt)
        try {
          kt.remove();
        } catch {
        }
      try {
        _n($ || tt);
      } catch {
      }
      xt = null, St = null, wt = null, kt = null, Lt = null, (!$ || $ === tt) && (tt = null);
    }
  };
}
const Ml = {
  pegging: (g) => Lf(g),
  path: (g) => Df(g)
};
function qf(g) {
  return !!g && Object.prototype.hasOwnProperty.call(Ml, g);
}
function Bf(g, u) {
  const M = Ml[g];
  return M ? M(u) : null;
}
function If(g, u, M) {
  let z;
  if (M.entity === "material") z = "input/buffer";
  else if (M.entity === "capacity") z = "input/resource";
  else if (M.entity === "forecast") {
    const D = M.owner.substring(0, M.owner.lastIndexOf(" - "));
    return g + '<a href="' + window.url_prefix + "/detail/forecast/forecast/" + window.admin_escape(D) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
  } else M.entity === "demand" ? z = "input/demand" : z = "input/operation";
  return window.jQuery.jgrid.htmlEncode(g) + '<a href="' + window.url_prefix + "/detail/" + z + "/" + window.admin_escape(g) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
}
function jf(g, u, M) {
  const z = window.gettext ? window.gettext("days") : "days";
  let D = 0, E = 0, T, F = [], B = [];
  if (g === void 0 || g === "" || g === null) return "";
  if (typeof g == "number")
    E = g, T = Math.sign(E);
  else
    switch (T = g.indexOf("-") > -1 ? -1 : 1, F = g.replace(/ +/g, " ").split(" "), F.length === 1 ? (B = g.split(":"), D = 0) : (B = F[1].split(":"), D = F[0] !== "" ? parseFloat(F[0]) : 0), B.length) {
      case 0:
        E = Math.abs(D) * 86400;
        break;
      case 1:
        E = Math.abs(D) * 86400 + (B[0] !== "" ? Math.abs(parseFloat(B[0])) : 0);
        break;
      case 2:
        E = Math.abs(D) * 86400 + (B[0] !== "" ? Math.abs(parseFloat(B[0])) : 0) * 60 + (B[1] !== "" ? parseFloat(B[1]) : 0);
        break;
      default:
        E = Math.abs(D) * 86400 + (B[0] !== "" ? Math.abs(parseFloat(B[0])) : 0) * 3600 + (B[1] !== "" ? parseFloat(B[1]) : 0) * 60 + (B[2] !== "" ? parseFloat(B[2]) : 0);
    }
  E = Math.abs(E), D = T < 0 ? Math.floor(E / 86400) : Math.ceil(E / 86400);
  let P = "";
  const Y = T * D;
  return Y <= 0 ? P = '<div class="invStatus" style="background-color: #008000">' : Y > 7 ? P = '<div class="invStatus" style="background-color: #f00">' : P = '<div class="invStatus" style="background-color: rgb(255,' + Math.round((1 - Y / 7) * 255) + ',0)">', P + (T * D).toString() + " " + z + "</div>";
}
function Uf(g, u, M) {
  const z = parseFloat(M.plannedquantity);
  return (isNaN(z) || parseFloat(M.quantity) - z > 0) && M.status !== "closed" && M.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(g) + "</div>" : window.grid.formatNumber(g);
}
function Hf(g, u, M) {
  const z = parseFloat(M.delay);
  return isNaN(z) || M.status === "closed" || M.status === "canceled" ? "" : z <= 0 ? 'style="background-color: #008000"' : z > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - z / 7) * 255) + ',0)"';
}
function Gf(g, u, M) {
  if (g === void 0 || g === "") return "";
  if (u.colModel.popup) return g;
  let z = "";
  const D = g.length;
  for (let E = 0; E < D; E++)
    z !== "" && (z += "&nbsp;&nbsp;"), z += '<span><span class="listdetailkey">' + window.jQuery.jgrid.htmlEncode(g[E][1]) + '</span><a href="' + window.url_prefix + "/detail/auth/group/" + g[E][0] + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="auth/group"></span></a></span>&nbsp;';
  return z;
}
function Yf(g, u, M) {
  return g ? '<a class="text-decoration-underline" href="/uploads/' + g + '" target="_blank">.' + g.split(".").pop().toLowerCase() + '&nbsp;<i class="fa fa-paperclip"></i></a>' : "";
}
function dl(g, u, M) {
  const z = M.app + "/" + M.model;
  return g + '<a href="' + window.url_prefix + "/detail/" + z + "/" + window.admin_escape(g) + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="' + z + '"></span></a>';
}
function tn(g) {
  return window.gettext ? window.gettext(g) : g;
}
function Wf(g, u, M) {
  const z = "<button class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%' onclick='cancelTask(" + M.id + ")'>" + tn("Cancel") + "</button>";
  return g === "Failed" ? "<span class='bg-danger' style='display:block; margin:-5px; line-height:32px'>" + tn("failed") + "</span>" : g === "Waiting" ? tn("waiting") + "&nbsp;&nbsp;" + z : g === "Done" ? tn("done") : g === "Canceled" ? tn("canceled") : M.cancelable === "True" || M.cancelable === !0 ? g + "&nbsp;&nbsp;" + z : g;
}
function Vf(g) {
  window.jQuery.ajax({
    url: g,
    type: "POST",
    error: window.ajaxerror || function() {
    }
  });
}
function Qf(g, u, M) {
  if (typeof g > "u" || g === null) return "";
  const z = M.id, D = "class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%'";
  return M.name === "backup" ? "<a " + D + ' href="' + window.url_prefix + "/execute/logdownload/" + z + '/">' + tn("download") + "</a>&nbsp;<a " + D + ` onclick="deletebutton('` + window.url_prefix + "/execute/logdelete/" + z + `/')">` + tn("Delete") + "</a>" : "<a " + D + ' href="' + window.url_prefix + "/execute/logfrepple/" + z + '/">' + tn("view") + "</a>";
}
function Xf(g) {
  const u = window.interpolate ? window.interpolate(tn("You are about to cancel task %s"), [g]) : tn("You are about to cancel task") + " " + g;
  window.confirm(u) && window.jQuery.ajax({
    url: window.url_prefix + "/execute/cancel/" + g + "/",
    type: "POST",
    success: () => window.jQuery("#grid").trigger("reloadGrid", [{ current: !0 }]),
    error: (M) => {
      M.status === 401 ? window.location.reload() : window.alert(M.responseText);
    }
  });
}
function Zf(g, u, M) {
  return '<a href="' + window.url_prefix + "/reportmanager/" + M.id + '/">' + g + '<span class="ps-2 fa fa-caret-right"></span></a><br>';
}
const kl = {
  problem: () => ({ globals: { probfmt: If } }),
  demand: () => ({ globals: { delayfmt: jf, plannedquantitycellattr: Uf } }),
  deliveryorder: () => ({ globals: { enddatecellattr: Hf } }),
  userlist: () => ({ globals: { grouplistformatter: Gf } }),
  commentlist: () => ({ globals: { attachment: Yf, objectfmt: dl } }),
  follower: () => ({ globals: { objectfmt: dl } }),
  execute: () => ({ globals: { status: Wf, logbutton: Qf, cancelTask: Xf, deletebutton: Vf } }),
  reportlist: () => ({ globals: { reportlink: Zf, dont_show_related_objects_for_deletion: !0 } })
};
function Kf(g) {
  return !!g && Object.prototype.hasOwnProperty.call(kl, g);
}
function Jf(g, u) {
  const M = kl[g];
  return M ? M(u) : null;
}
const td = { class: "row mt-3" }, ed = { class: "col" }, nd = { style: { position: "relative" } }, rd = {
  key: 0,
  id: "filterform"
}, id = { class: "input-group d-inline-flex w-auto" }, od = ["placeholder"], ad = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, sd = ["innerHTML"], ld = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, ud = { class: "col-auto d-flex ms-auto" }, cd = { key: 0 }, fd = ["href"], dd = { class: "row" }, pd = {
  id: "save_undo",
  class: "col-auto"
}, hd = { class: "d-inline-block" }, gd = ["innerHTML"], md = { class: "d-inline-block" }, _d = ["innerHTML"], vd = ["value"], yd = ["name"], wd = { class: "dropdown d-inline" }, bd = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, xd = {
  class: "dropdown-menu",
  id: "actionsul"
}, Md = ["name", "onClick"], kd = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, Sd = { class: "d-inline-block" }, Cd = { class: "d-inline-block" }, $d = { class: "d-inline-block" }, Ed = { style: { "text-align": "center" } }, Ad = {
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
  setup(g, { emit: u }) {
    const M = g, z = u, D = Jn(), E = xe(null), T = se(() => M.meta.report || {}), F = se(() => M.meta.preferences || {}), B = se(() => T.value.variableheight !== !1), P = se(
      () => !!T.value.height && (!B.value || !F.value.details || F.value.details === "bottom")
    ), Y = se(() => M.meta.permissions || {}), vt = se(() => M.meta.actions || []), kt = se(() => Zt(M.meta.title || "")), Lt = se(() => M.meta.help_url), xt = se(() => {
      const I = M.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(I).sort().map(
        ($t) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${$t}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${Zt(Ft("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let St = null, wt = null;
    const Bt = xe(!1);
    let Q = 0, X = 0, K = null;
    const _t = xe(null), tt = se(() => !!(_t.value && _t.value.zoom));
    function Rt() {
      const I = M.search && M.search.length > 0;
      return M.origin + (I ? M.search + "&format=json" : "?format=json");
    }
    function Ot() {
      const I = M.meta.colmodel || "";
      return I.trim() ? new Function("return [" + I + "];")() : [];
    }
    function S() {
      var I;
      window.reportkey = M.meta.reportkey, Oo({
        timebuckets: M.meta.timebuckets || [],
        formatNumber: (I = window.grid) == null ? void 0 : I.formatNumber
      }), xl(M.meta), window.initialfilter = M.meta.filters || void 0, window.default_sort = M.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const q of vt.value)
        try {
          window.actions[q.name] = new Function(q.function);
        } catch ($t) {
          console.error("Invalid action function for", q.name, $t);
        }
      if (M.meta.report_startdate && M.meta.report_enddate) {
        const q = ($t) => new Date(String($t).replace(" ", "T"));
        window.horizonstart = q(M.meta.report_startdate), window.horizonend = q(M.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (T.value.isTreeView && qf(M.meta.report_type) && (_t.value = Bf(M.meta.report_type, {
        prefix: D.prefix,
        t: Ft,
        d3: be,
        graph: mn
      }), _t.value && _t.value.globals && Object.assign(window, _t.value.globals)), Kf(M.meta.spa_renderer)) {
        const q = Jf(M.meta.spa_renderer, {
          prefix: D.prefix,
          t: Ft
        });
        q && q.globals && Object.assign(window, q.globals);
      }
    }
    function L() {
      const I = window.jQuery, q = T.value.editable && Y.value.haschangeperm, $t = T.value.editable && T.value.multiselect && !M.meta.is_popup && Y.value.hasaddperm, it = {
        url: Rt(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        colModel: Ot(),
        rowNum: M.meta.pagesize,
        rowList: [
          `${M.meta.pagesize}:${M.meta.pagesize}`,
          `${5 * M.meta.pagesize}:${5 * M.meta.pagesize}`,
          `${10 * M.meta.pagesize}:${10 * M.meta.pagesize}`,
          `9999999:${Ft("All")}`
        ],
        autoencode: !0,
        pager: T.value.isTreeView ? null : "#gridpager",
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
          T.value.isTreeView && window.gantt && window.gantt.redraw && window.gantt.redraw(), window.grid.saveColumnConfiguration();
        },
        scrollRows: !0,
        onSortCol: () => window.grid.saveColumnConfiguration(),
        onPaging: (yt) => window.grid.saveColumnConfiguration(yt),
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
            for (const qt of window.gridTooltipList)
              qt && typeof qt.dispose == "function" && qt.dispose();
          window.gridTooltipList = [];
          for (const qt of document.querySelectorAll("#grid td"))
            !qt.hasAttribute("data-bs-toggle") && qt.scrollWidth > qt.clientWidth && (qt.setAttribute("data-bs-toggle", "tooltip"), qt.setAttribute("data-bs-title", qt.textContent), qt.setAttribute("data-bs-placement", "left"));
          const yt = document.querySelectorAll('#grid [data-bs-toggle="tooltip"]');
          window.gridTooltipList = [...yt].map(
            (qt) => new window.bootstrap.Tooltip(qt, {
              container: "body",
              trigger: "hover",
              delay: qt.hasAttribute("data-bs-delay") ? JSON.parse(qt.getAttribute("data-bs-delay")) : { show: 500, hide: 1e3 }
            })
          );
        },
        loadError: function(yt) {
          if (yt.status === 401) {
            window.location.reload();
            return;
          }
          yt.status === 200 ? (I("#curerror").html(Ft("Warning: no data found")), I("#grid").clearGridData()) : I("#curerror").html(Ft("Error") + ":&nbsp;" + yt.status + "&nbsp;" + yt.statusText);
        },
        loadComplete: function(yt) {
          M.meta.message_when_empty && (I("#grid_empty_message").remove(), yt.records === 0 && I(this).getGridParam("postData").filters === void 0 && I(this).parent().append(
            `<div id="grid_empty_message" style="text-align:center; margin-top:5em">${M.meta.message_when_empty}</div>`
          )), I("#curerror").html(""), _t.value && wl(_t.value, yt), window.upload.restoreSelection();
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (yt) => {
              const qt = yt.item[yt.cmName];
              return qt == null || qt === "";
            }
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (yt) => {
              const qt = yt.item[yt.cmName];
              return qt == null || qt === "";
            }
          },
          isnull: {
            operand: "is null",
            text: "is null",
            filter: (yt) => {
              const qt = yt.item[yt.cmName];
              return qt == null || qt === "";
            }
          }
        },
        height: T.value.height && (!B.value || !F.value.details || F.value.details === "bottom") ? F.value.height ? Math.max(150, F.value.height) : T.value.height : Math.max(150, I(window).height() - I("#grid").offset().top - (T.value.heightmargin || 85))
      };
      M.meta.is_popup ? it.onSelectRow = window.grid.setSelectedRow : q ? (it.cellEdit = !0, it.cellsubmit = "clientArray", it.editurl = M.origin, it.afterEditCell = window.grid.afterEditCell, it.beforeSaveCell = window.upload.select) : (it.onSelectRow = null, it.singleSelectClickMode = "toggle", it.multiselect = !1), $t && (it.multiselect = !0, it.multiboxonly = !1, it.noCellSelection = !0, it.onSelectRow = function() {
        const yt = I(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(yt.length), z("row-selected", yt);
      }, it.onSelectAll = function(yt, qt) {
        z("row-selected", qt ? yt || [] : []);
      }, it.formatCell = function(yt, qt, Jt, ve, ce) {
        return window.editrow = ve, window.editcol = ce, Jt;
      }, it.beforeSelectRow = V), M.meta.filters && (it.postData = { filters: JSON.stringify(M.meta.filters) }), T.value.isTreeView && Object.assign(it, {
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
      }), I("#grid").jqGrid(it), T.value.frozenColumns > 0 && I("#grid").jqGrid("setFrozenColumns"), T.value.multiselect && !M.meta.is_popup && I("#cb_grid.cbox").click(window.grid.markAllRows), q && I("th").bindFirst("click", window.upload.validateSort);
      const Tt = I("#curfilter");
      window.grid.getFilterGroup(I("#grid"), window.initialfilter, !0, Tt);
    }
    function V(I, q) {
      const $t = window.jQuery(this), it = this.rows, Tt = $t.jqGrid("getGridParam", "selrow");
      if (!q.shiftKey && !q.ctrlKey && !q.target.matches('[type="checkbox"]') && $t.jqGrid("resetSelection"), !q.shiftKey || !Tt) return !0;
      const yt = it.namedItem(Tt), qt = it.namedItem(I), Jt = $t.jqGrid("getGridParam", "selarrrow"), ve = yt.rowIndex, ce = qt.rowIndex;
      for (let Ne = Math.min(ve, ce); Ne <= Math.max(ve, ce); Ne++)
        Ne !== qt.rowIndex ? window.jQuery.inArray(it[Ne].id, Jt) < 0 && $t.jqGrid("setSelection", it[Ne].id, !1) : window.jQuery.inArray(it[Ne].id, Jt) >= 0 && $t.jqGrid("setSelection", it[Ne].id, !1);
      return !0;
    }
    function G() {
      window.upload.save(M.saveCallback || void 0);
    }
    function bt() {
      window.upload.undo();
    }
    function At(I) {
      window.jQuery("#actions").val(I), window.jQuery("#actions1 span").text(I), window.grid.runAction(I);
    }
    function jt() {
      window.grid.showCopy();
    }
    function Ct() {
      window.grid.showUpdate(M.origin);
    }
    function Yt() {
      window.grid.showDelete(M.origin);
    }
    function rt() {
      window.grid.showBucket();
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
    function Pt() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function It() {
      window.import_show("", void 0, !0);
    }
    function Vt() {
      window.grid.resetFilter();
    }
    function Dt() {
      window.grid.showFilter();
    }
    function et(I) {
      window.grid.showFieldList(I.target);
    }
    function mt(I) {
      window.grid.keyDownSearch(I);
    }
    function dt() {
      const I = M.meta.model;
      I && (window.location.href = `${D.prefix}/data/${I.app_label}/${I.model_name}/add/`);
    }
    function $() {
      const I = window.jQuery, q = document.getElementById("content-main");
      q && (St = new ResizeObserver(() => {
        I("#grid").setGridWidth(I("#content-main").width());
      }), St.observe(q), wt = () => {
        let $t = I(window).height() - I("#grid").offset().top - 63;
        $t < 150 && ($t = 150), I("#grid").setGridWidth(I("#content-main").width()), T.value.height || I("#grid").setGridHeight($t);
      }, I(window).bind("resize", wt));
    }
    function H(I) {
      if (P.value) {
        Bt.value = !0, Q = I.clientY, K = document.getElementById("content-main"), X = K ? K.getBoundingClientRect().height : 0;
        try {
          I.target.setPointerCapture(I.pointerId);
        } catch {
        }
      }
    }
    function O(I) {
      var it;
      if (!Bt.value || !K) return;
      const q = Math.max(150, X + (I.clientY - Q));
      K.style.height = q + "px";
      const $t = (it = window.jQuery) == null ? void 0 : it.call(window, "#grid");
      $t && typeof $t.setGridHeight == "function" && $t.setGridHeight(q - 52);
    }
    function k() {
      var I, q;
      if (Bt.value) {
        Bt.value = !1, K = null;
        try {
          (q = (I = window.grid) == null ? void 0 : I.saveColumnConfiguration) == null || q.call(I);
        } catch {
        }
      }
    }
    function pt() {
      if (!Y.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable()) return;
      const I = window.jQuery;
      I("#content-main").on("dragover", function(q) {
        if (q.originalEvent.dataTransfer.types)
          for (const $t of q.originalEvent.dataTransfer.types)
            $t === "Files" && (I("#content-main").addClass("dropfile"), q.stopPropagation(), q.preventDefault());
      }).on("dragleave", function(q) {
        I("#content-main").removeClass("dropfile"), q.stopPropagation(), q.preventDefault();
      }).on("drop", function(q) {
        q.originalEvent.dataTransfer.files.length > 0 && (window.import_show("", void 0, !0, void 0, q.originalEvent.dataTransfer.files), q.preventDefault());
      });
    }
    return Po(async () => {
      if (await yr(), S(), L(), _t.value && _t.value.init && _t.value.init(), _t.value && E.value)
        try {
          Lo(_t.value, E.value);
        } catch {
        }
      $(), pt(), window.addEventListener("pointermove", O), window.addEventListener("pointerup", k), z("grid-ready");
    }), xi(() => {
      const I = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const q of window.gridTooltipList)
          q && typeof q.dispose == "function" && q.dispose();
        window.gridTooltipList = [];
      }
      try {
        Do(_t.value, E.value);
      } catch {
      }
      _t.value = null, St && (St.disconnect(), St = null), window.removeEventListener("pointermove", O), window.removeEventListener("pointerup", k), wt && (I(window).unbind("resize", wt), wt = null);
      try {
        I("#grid").data("jqGrid") && I("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (I, q) => {
      const $t = gl("tooltip");
      return Ut(), Gt("div", {
        ref_key: "rootEl",
        ref: E
      }, [
        ut("div", td, [
          ut("div", ed, [
            ut("h1", nd, [
              me(oe(kt.value), 1),
              ut("small", null, [
                q[3] || (q[3] = me("  ", -1)),
                T.value.filterable ? (Ut(), Gt("span", rd, [
                  q[1] || (q[1] = ut("span", { id: "curfilter" }, null, -1)),
                  q[2] || (q[2] = me("   ", -1)),
                  ut("div", id, [
                    ut("input", {
                      id: "addsearch",
                      class: "form-control ps-2 pe-2",
                      placeholder: at(Ft)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: et,
                      onKeydown: mt
                    }, null, 40, od),
                    ee((Ut(), Gt("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: Dt
                    }, [...q[0] || (q[0] = [
                      ut("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [$t, at(Ft)("Filter editor")]
                    ]),
                    ee((Ut(), Gt("span", ad, [
                      ut("span", { innerHTML: xt.value }, null, 8, sd)
                    ])), [
                      [$t, at(Zt)(at(Ft)("Bookmark your favorite report configurations"))]
                    ])
                  ]),
                  ee((Ut(), Gt("div", ld, [
                    ut("div", null, [
                      ut("i", {
                        id: "resetfilter",
                        onClick: Vt,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [$t, at(Zt)(at(Ft)("clear filters"))]
                  ])
                ])) : pe("", !0),
                q[4] || (q[4] = me("   ", -1)),
                q[5] || (q[5] = ut("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          ut("div", ud, [
            Lt.value ? (Ut(), Gt("h1", cd, [
              ee((Ut(), Gt("a", {
                class: "ms-1",
                href: "/static/doc/" + Lt.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...q[6] || (q[6] = [
                ut("span", { class: "fa fa-question" }, null, -1)
              ])], 8, fd)), [
                [$t, at(Zt)(at(Ft)("help"))]
              ])
            ])) : pe("", !0)
          ])
        ]),
        ut("div", dd, [
          ut("div", pd, [
            !T.value.is_popup && T.value.editable && Y.value.haschangeperm ? (Ut(), Gt(hn, { key: 0 }, [
              ee((Ut(), Gt("span", hd, [
                ut("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: G,
                  innerHTML: at(Zt)(at(Ft)("Save"))
                }, null, 8, gd)
              ])), [
                [$t, at(Zt)(at(Ft)("save changes"))]
              ]),
              ee((Ut(), Gt("span", md, [
                ut("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: bt,
                  innerHTML: at(Zt)(at(Ft)("Undo"))
                }, null, 8, _d)
              ])), [
                [$t, at(Zt)(at(Ft)("undo changes"))]
              ]),
              vt.value.length ? (Ut(), Gt(hn, { key: 0 }, [
                vt.value.length === 1 ? (Ut(), Gt(hn, { key: 0 }, [
                  ut("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: vt.value[0].name
                  }, null, 8, vd),
                  ut("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "actions1",
                    name: vt.value[0].name
                  }, oe(at(Zt)(vt.value[0].label)), 9, yd)
                ], 64)) : (Ut(), Gt(hn, { key: 1 }, [
                  q[7] || (q[7] = ut("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  ut("div", wd, [
                    ut("button", bd, [
                      ut("span", null, oe(at(Zt)(at(Ft)("select action"))), 1)
                    ]),
                    ut("ul", xd, [
                      (Ut(!0), Gt(hn, null, ml(vt.value, (it) => (Ut(), Gt("li", {
                        key: it.name
                      }, [
                        ut("a", {
                          class: "dropdown-item",
                          name: it.name,
                          onClick: On((Tt) => At(it.name), ["prevent"])
                        }, oe(at(Zt)(it.label)), 9, Md)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : pe("", !0)
            ], 64)) : pe("", !0)
          ]),
          ut("div", kd, [
            Y.value.hasaddperm ? ee((Ut(), Gt("button", {
              key: 0,
              class: "btn btn-sm btn-primary",
              onClick: dt,
              "data-bs-placement": "top"
            }, [...q[8] || (q[8] = [
              ut("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [$t, at(Ft)("Create new object")]
            ]) : pe("", !0),
            ee((Ut(), Gt("span", Sd, [
              Y.value.hasaddperm && !T.value.is_popup && T.value.canDuplicate ? (Ut(), Gt("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                disabled: "",
                id: "copy_selected",
                onClick: jt,
                "data-bs-placement": "top"
              }, [...q[9] || (q[9] = [
                ut("span", { class: "fa fa-copy" }, null, -1)
              ])])) : pe("", !0)
            ])), [
              [$t, at(Zt)(at(Ft)("Copy selected objects"))]
            ]),
            ee((Ut(), Gt("span", Cd, [
              Y.value.haschangeperm && !T.value.is_popup ? (Ut(), Gt("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                id: "edit_selected",
                disabled: "",
                onClick: Ct,
                "data-bs-placement": "top"
              }, [...q[10] || (q[10] = [
                ut("span", { class: "fa fa-edit" }, null, -1)
              ])])) : pe("", !0)
            ])), [
              [$t, at(Ft)("Update objects")]
            ]),
            ee((Ut(), Gt("span", $d, [
              Y.value.hasdeleteperm && !T.value.is_popup ? (Ut(), Gt("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                id: "delete_selected",
                disabled: "",
                "data-bs-placement": "top",
                onClick: Yt
              }, [...q[11] || (q[11] = [
                ut("span", { class: "fa fa-minus" }, null, -1)
              ])])) : pe("", !0)
            ])), [
              [$t, at(Zt)(at(Ft)("Delete selected objects"))]
            ]),
            T.value.hasTimeBuckets ? ee((Ut(), Gt("button", {
              key: 1,
              class: "btn btn-sm btn-primary",
              onClick: rt,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...q[12] || (q[12] = [
              ut("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [$t, at(Zt)(at(Ft)("set time horizon"))]
            ]) : pe("", !0),
            Y.value.hasaddperm ? ee((Ut(), Gt("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: It
            }, [...q[13] || (q[13] = [
              ut("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [$t, at(Zt)(at(Ft)("Import CSV or Excel file"))]
            ]) : pe("", !0),
            ee((Ut(), Gt("button", {
              class: "btn btn-sm btn-primary",
              onClick: ct,
              "data-bs-placement": "top"
            }, [...q[14] || (q[14] = [
              ut("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [$t, at(Zt)(at(Ft)("export as CSV or Excel file"))]
            ]),
            ee((Ut(), Gt("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: ft,
              "data-bs-placement": "top"
            }, [...q[15] || (q[15] = [
              ut("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [$t, at(Zt)(at(Ft)("customize"))]
            ]),
            tt.value ? (Ut(), Gt(hn, { key: 3 }, [
              ee((Ut(), Gt("button", {
                id: "zoomin",
                class: "btn btn-sm btn-primary",
                onClick: st,
                "data-bs-placement": "top"
              }, [...q[16] || (q[16] = [
                ut("span", { class: "fa fa-search-plus" }, null, -1)
              ])])), [
                [$t, at(Zt)(at(Ft)("zoom in"))]
              ]),
              ee((Ut(), Gt("button", {
                id: "zoomout",
                class: "btn btn-sm btn-primary",
                onClick: Pt,
                "data-bs-placement": "top"
              }, [...q[17] || (q[17] = [
                ut("span", { class: "fa fa-search-minus" }, null, -1)
              ])])), [
                [$t, at(Zt)(at(Ft)("zoom out"))]
              ])
            ], 64)) : pe("", !0)
          ])
        ]),
        _l(I.$slots, "before-table"),
        q[18] || (q[18] = ut("div", {
          class: "row",
          id: "main-row",
          style: { "text-align": "center" }
        }, [
          ut("div", {
            id: "content-main",
            class: "col",
            style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
          }, [
            ut("table", {
              id: "grid",
              class: "table table-striped",
              style: { "background-color": "white" }
            }),
            ut("div", { id: "gridpager" })
          ])
        ], -1)),
        ut("div", Ed, [
          ut("span", {
            id: "resize-handle",
            class: "fa fa-bars handle",
            style: vl({ display: P.value ? "inline-block" : "none", touchAction: "none", cursor: "ns-resize" }),
            onPointerdown: H
          }, null, 36)
        ])
      ], 512);
    };
  }
}, Se = {
  inventory: "var(--frepple-color-inventory, #8BBA00)",
  safetystock: "var(--frepple-color-safetystock, #FF0000)",
  consumed: "var(--frepple-color-consumed, #F6BD0F)",
  consumedConfirmed: "var(--frepple-color-consumed-confirmed, #7B5E08)",
  produced: "var(--frepple-color-produced, #2B95EC)",
  producedConfirmed: "var(--frepple-color-produced-confirmed, #113C5E)",
  backlog: "var(--frepple-color-backlog, #000000)"
};
function zd({ prefix: g = "", t: u = (D) => D, d3: M = null, graph: z = null } = {}) {
  const D = {}, E = {};
  let T = [], F = null, B = [], P = [];
  function Y(S, L, V) {
    B = S || [], P = L || [], T = V || [];
    for (const G in D) delete D[G];
    for (const G in E) delete E[G];
    for (let G = 0; G < B.length; G++)
      D[G] = B[G].key, E[B[G].key] = G;
  }
  const vt = (S) => window.grid.formatNumber(S), kt = (S) => window.admin_escape(S);
  function Lt(S, L, V) {
    return `${g}/data/input/operationplanmaterial/buffer/${kt(S.buffer)}/?flowdate__gte=${L.colModel.startdate}&flowdate__lt=${L.colModel.enddate}` + (V ? `&${V}` : "") + "&noautofilter";
  }
  function xt(S) {
    return S.batch === void 0 || S.batch === "" ? "" : "&batch=" + kt(S.batch);
  }
  const St = {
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
  function wt(S, L, V) {
    if (S === "consumedSO" || S === "consumedFcst") {
      const G = S === "consumedSO";
      return `${g}/data/input/deliveryorder/consumed/${kt(L.item)}/${kt(L.location)}/${V.colModel.startdate}/${V.colModel.enddate}/?noautofilter${xt(L)}&orders=${G ? "True" : "False"}`;
    }
    if (S.startsWith("work_in_progress_mo")) {
      let G = "";
      return S === "work_in_progress_mo_confirmed" ? G = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : S === "work_in_progress_mo_proposed" && (G = "&operationplan__status=proposed&noautofilter"), `${g}/data/input/manufacturingorder/operationplanmaterial/${kt(L.item)}/${kt(L.location)}/${V.colModel.enddate}/?noautofilter${xt(L)}${G}`;
    }
    if (S.startsWith("on_order_po") || S === "proposed_ordering") {
      if (S === "proposed_ordering")
        return `${g}/data/input/purchaseorder/?noautofilter&item=${kt(L.item)}&location=${kt(L.location)}&startdate__lt=${V.colModel.enddate}&startdate__gte=${V.colModel.startdate}&status=proposed${xt(L)}`;
      let G = "";
      return S === "on_order_po_confirmed" ? G = "&operationplan__status__in=confirmed,approved,completed" : S === "on_order_po_proposed" && (G = "&operationplan__status=proposed"), `${g}/data/input/purchaseorder/operationplanmaterial/${kt(L.item)}/${kt(L.location)}/${V.colModel.enddate}/?noautofilter${xt(L)}${G}`;
    }
    if (S.startsWith("in_transit_do")) {
      let G = "";
      return S === "in_transit_do_confirmed" ? G = "&operationplan__status__in=confirmed,approved,completed" : S === "in_transit_do_proposed" && (G = "&operationplan__status=proposed"), `${g}/data/input/distributionorder/operationplanmaterial/${kt(L.item)}/${kt(L.location)}/${V.colModel.enddate}/?noautofilter${xt(L)}${G}`;
    }
    if (S === "open_orders" || S === "total_demand") {
      const G = S === "open_orders" ? "due__" : "demand__due__", bt = V.colModel.startdate;
      return `${g}/data/input/demand/?noautofilter&item=${kt(L.item)}&location=${kt(L.location)}&${G}gte=${bt}&${G}${V.colModel.enddate ? "lt" : "lte"}=${V.colModel.enddate}${xt(L)}`;
    }
    if (S === "net_forecast")
      return `${g}/forecast/?noautofilter&item=${kt(L.item)}&location=${kt(L.location)}`;
    if (S === "order_backlog" || S === "forecast_backlog" || S === "total_backlog") {
      const G = S === "forecast_backlog" ? "orders=False&" : "";
      return `${g}/data/input/deliveryorder/?noautofilter&item=${kt(L.item)}&location=${kt(L.location)}&${G}duedate__lt=${V.colModel.enddate}&enddate__gte=${V.colModel.enddate}${xt(L)}`;
    }
    return St[S] ? Lt(L, V, St[S]) : null;
  }
  function Bt(S, L, V) {
    const G = S[E.startoh], bt = S[E.safetystock];
    let At;
    G < 0 && !L.colModel.history ? At = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : G >= bt || bt === 0 || L.colModel.history ? At = "<div>" : At = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(G / bt * 165) + ",0,0.2) 40%, rgba(255," + Math.round(G / bt * 165) + ',0,0.2) 60%, white 100%)">';
    for (const jt in P) {
      const Ct = D[P[jt]];
      switch (Ct) {
        case "startohdoc":
          L.colModel.history || (At += S[P[jt]]), At += "<br>";
          break;
        case "startoh":
          S[P[jt]] !== null && (G < 0 || !(G >= bt || bt === 0) ? At += '<span style="color: red; font-weight: bold">' + vt(S[P[jt]]) + "</span>" : At += vt(S[P[jt]])), At += "<br>";
          break;
        case "safetystock":
          S[P[jt]] !== null && (At += vt(S[P[jt]])), At += "<br>";
          break;
        case "color":
          L.colModel.history ? At += "<br>" : S[E.color] !== 0 ? At += vt(
            V.is_ip_buffer === "True" ? S[E.color] : Math.abs(S[E.color])
          ) + (V.is_ip_buffer === "True" ? " %" : " days " + (S[E.color] < 0 ? "early" : "late")) + "<br>" : At += "0" + (V.is_ip_buffer === "True" ? " %" : "") + "<br>";
          break;
        default: {
          const Yt = B[P[jt]];
          if (L.colModel.history) {
            At += "<br>";
            break;
          }
          if (Yt && Yt.hidden) {
            At += "<br>";
            break;
          }
          const rt = S[E[Ct]];
          if (rt !== 0 && rt !== null && rt !== void 0) {
            const ct = wt(Ct, V, L);
            At += vt(rt) + (ct ? Q(ct) : "") + "<br>";
          } else At += "0<br>";
        }
      }
    }
    return At += "</div>", At;
  }
  function Q(S) {
    return `&nbsp;<a href="${S}"><span class='context cross fa fa-caret-right'></span></a>`;
  }
  function X(S, L = null) {
    L && (F = L);
    const V = L || F, G = M;
    if (!G) return;
    const bt = z;
    window.jQuery("#curerror").html("");
    const At = tr(V), jt = !!At, Ct = jt ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, Yt = jt ? At : null, rt = jt ? er(At, "#graph", "#graph") : { width: Pn(V, "#grid_graph"), height: 80 }, ct = Math.max(rt.width - Ct.left - Ct.right, 0), ft = rt.height - Ct.top - Ct.bottom, st = /* @__PURE__ */ new Set();
    for (const dt of P) st.add(B[dt].key);
    const Pt = [];
    let It = 0;
    for (const dt in T)
      Pt.push(T[dt].name), It = Math.max(T[dt].name.length, It);
    const Vt = G.scale.ordinal().domain(Pt).rangeRoundBands([0, ct], 0), Dt = Vt.rangeBand();
    !jt && bt && bt.header && bt.header(Ct.left, Vt);
    const et = G.scale.linear().rangeRound([ft, 0]);
    (jt ? [Yt] : nr({ hostEl: V, singleEl: At, single: jt })).forEach((dt, $) => {
      window.jQuery(dt).html("");
      const H = G.select(dt).append("svg").attr("class", "graphcell").attr("width", ct + Ct.left + Ct.right).attr("height", ft + Ct.top + Ct.bottom).append("g").attr("transform", "translate(" + Ct.left + "," + Ct.top + ")");
      let O = 0, k = 0;
      const pt = [];
      for (const it in T) {
        const Tt = S.rows[$][T[it].name];
        pt.push({
          buffer: S.rows[$].buffer,
          bucket: it,
          startinv: Tt[E.startoh],
          startohdoc: Tt[E.startohdoc],
          safetystock: Tt[E.safetystock],
          consumed: Tt[E.consumed],
          consumed_proposed: Tt[E.consumed_proposed],
          consumed_confirmed: Tt[E.consumed_confirmed],
          consumedMO: Tt[E.consumedMO],
          consumedDO: Tt[E.consumedDO],
          consumedMO_confirmed: Tt[E.consumedMO_confirmed],
          consumedMO_proposed: Tt[E.consumedMO_proposed],
          consumedDO_confirmed: Tt[E.consumedDO_confirmed],
          consumedDO_proposed: Tt[E.consumedDO_proposed],
          consumedSO: Tt[E.consumedSO],
          consumedFcst: Tt[E.consumedFcst],
          produced: Tt[E.produced],
          produced_confirmed: Tt[E.produced_confirmed],
          produced_proposed: Tt[E.produced_proposed],
          producedMO: Tt[E.producedMO],
          producedDO: Tt[E.producedDO],
          producedPO: Tt[E.producedPO],
          producedMO_proposed: Tt[E.producedMO_proposed],
          producedDO_proposed: Tt[E.producedDO_proposed],
          producedPO_proposed: Tt[E.producedPO_proposed],
          producedMO_confirmed: Tt[E.producedMO_confirmed],
          producedDO_confirmed: Tt[E.producedDO_confirmed],
          producedPO_confirmed: Tt[E.producedPO_confirmed],
          endinv: Tt[E.endoh],
          total_in_progress: Tt[E.total_in_progress],
          work_in_progress_mo: Tt[E.work_in_progress_mo],
          on_order_po: Tt[E.on_order_po],
          in_transit_do: Tt[E.in_transit_do],
          total_demand: Tt[E.total_demand],
          total_backlog: Tt[E.total_backlog],
          reasons: Tt[E.reasons]
        });
        for (const yt of P) {
          const qt = D[yt];
          if (qt === "startoh" || qt === "safetystock" || qt === "consumed" || qt === "produced" || qt === "endoh" || qt === "total_backlog") {
            const Jt = Tt[yt];
            Jt < k && (k = Jt), Jt > O && (O = Jt);
          }
        }
      }
      et.domain([k, O]);
      const I = et(0);
      let q;
      H.selectAll("g").data(pt).enter().append("g").attr("transform", (it) => "translate(" + Vt(T[it.bucket].name) + ",0)").each(function(it) {
        const Tt = G.select(this);
        if (it.produced > 0 && st.has("produced")) {
          q = et(it.produced);
          const yt = et(it.produced_confirmed);
          it.produced_confirmed > 0 && Tt.append("rect").attr("width", Dt / 2).attr("height", I - yt).attr("x", Dt / 2).attr("y", yt).style("fill", Se.producedConfirmed), it.produced_proposed > 0 && Tt.append("rect").attr("width", Dt / 2).attr("height", yt - q).attr("x", Dt / 2).attr("y", q).style("fill", Se.produced);
        }
        if (it.consumed > 0 && st.has("consumed")) {
          q = et(it.consumed);
          const yt = et(it.consumed_confirmed);
          it.consumed_confirmed > 0 && Tt.append("rect").attr("width", Dt / 2).attr("height", I - yt).attr("y", yt).style("fill", Se.consumedConfirmed), it.consumed_proposed > 0 && Tt.append("rect").attr("width", Dt / 2).attr("height", yt - q).attr("y", q).style("fill", Se.consumed);
        }
        Tt.append("rect").attr("height", ft).attr("width", Dt).attr(
          "fill-opacity",
          (yt) => yt.startinv >= 0 && (yt.startinv >= yt.safetystock || yt.safetystock === 0) ? 0 : 0.2
        ).attr("fill", (yt) => yt.startinv < 0 ? "url(#gradient_0)" : yt.startinv >= yt.safetystock || yt.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(yt) {
          G.event.defaultPrevented || yt.produced === 0 && yt.consumed === 0 || (window.location = `${g}/data/input/operationplanmaterial/buffer/${kt(yt.buffer)}/?noautofilter&flowdate__gte=${T[yt.bucket].startdate}&flowdate__lt=${T[yt.bucket].enddate}`, G.event.stopPropagation());
        }).on("mouseenter", function(yt) {
          const qt = _t(yt, T[yt.bucket]);
          bt && bt.showTooltip && bt.showTooltip(qt);
        }).on("mouseleave", () => bt && bt.hideTooltip()).on("mousemove", () => bt && bt.moveTooltip());
      }), K(H, pt, st, "total_backlog", "total_backlog", Se.backlog, Vt, et, Dt), K(H, pt, st, "safetystock", "safetystock", Se.safetystock, Vt, et, Dt), st.has("startoh") ? K(H, pt, st, "startoh", "startinv", Se.inventory, Vt, et, Dt) : st.has("endoh") && K(H, pt, st, "endoh", "endinv", Se.inventory, Vt, et, Dt);
      const $t = G.svg.axis().scale(et).orient("left").tickFormat(G.format("s"));
      if (!jt && bt && bt.miniAxis)
        H.append("g").attr("class", "miniaxis").call(bt.miniAxis.bind($t));
      else {
        H.append("g").attr("class", "y axis").call($t), k < 0 && O > 0 && H.append("line").attr("x1", 0).attr("x2", ct).attr("y1", et(0)).attr("y2", et(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
        const it = Math.ceil(T.length / ct * It * 10) || 1, Tt = [];
        for (const ce in T) ce % it === 0 && Tt.push(T[ce].name);
        const yt = G.svg.axis().scale(Vt).tickValues(Tt).orient("bottom");
        H.append("g").attr("class", "x axis").attr("transform", "translate(0," + ft + ")").call(yt);
        const qt = [];
        P.includes(parseInt(E.startoh)) ? qt.push([u("start inventory"), Se.inventory]) : P.includes(parseInt(E.endoh)) && qt.push([u("end inventory"), Se.inventory]), P.includes(parseInt(E.safetystock)) && qt.push([u("safety stock"), Se.safetystock]), qt.push([u("consumed"), Se.consumed]), qt.push([u("consumed confirmed"), Se.consumedConfirmed]), qt.push([u("produced"), Se.produced]), qt.push([u("produced confirmed"), Se.producedConfirmed]), P.includes(parseInt(E.total_backlog)) && qt.push([u("total backlog"), Se.backlog]);
        const Jt = H.append("g");
        let ve = 0;
        for (const ce of qt)
          Jt.append("rect").attr("x", ct + 82).attr("width", 18).attr("height", 18).style("fill", ce[1]).attr("transform", "translate(0," + (ve * 20 + 10) + ")"), Jt.append("text").attr("x", ct + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(ce[0]).attr("transform", "translate(0," + (ve * 20 + 10) + ")"), ++ve;
      }
    });
  }
  function K(S, L, V, G, bt, At, jt, Ct, Yt) {
    if (!V.has(G)) return;
    const rt = M;
    if (!rt) return;
    const ct = rt.svg.line().x((ft) => jt(T[ft.bucket].name) + Yt / 2).y((ft) => Ct(ft[bt]));
    S.append("svg:path").attr("class", "graphline").attr("stroke", At).attr("d", ct(L));
  }
  function _t(S, L) {
    const V = vt;
    if (L.history)
      return '<div style="text-align:center; font-style:italic">' + u("Archived") + " " + L.name + "</div><table><tr><td>" + u("start inventory") + '</td><td class="text-end">' + V(S.startinv) + "</td></tr><tr><td>" + u("safety stock") + '</td><td class="text-end">' + V(S.safetystock) + "</td></tr></table>";
    let G = '<div style="text-align:center; font-weight:bold">' + L.name + "</div><table><tr><td>" + u("start inventory days of cover") + '</td><td class="text-end">' + S.startohdoc + " " + u("days") + "</td></tr><tr><td>" + u("start inventory") + '</td><td class="text-end">' + V(S.startinv);
    const bt = [
      ["produced by PO confirmed", S.producedPO_confirmed, "+"],
      ["produced by PO proposed", S.producedPO_proposed, "+"],
      ["produced by MO confirmed", S.producedMO_confirmed, "+"],
      ["produced by MO proposed", S.producedMO_proposed, "+"],
      ["produced by DO confirmed", S.producedDO_confirmed, "+"],
      ["produced by DO proposed", S.producedDO_proposed, "+"],
      ["consumed by MO confirmed", S.consumedMO_confirmed, "-"],
      ["consumed by MO proposed", S.consumedMO_proposed, "-"],
      ["consumed by SO", S.consumedSO, "-"],
      ["consumed by Fcst", S.consumedFcst, "-"],
      ["consumed by DO confirmed", S.consumedDO_confirmed, "-"],
      ["consumed by DO proposed", S.consumedDO_proposed, "-"]
    ];
    for (const [At, jt, Ct] of bt)
      jt && (G += `</td></tr><tr><td>${u(At)}</td><td class="text-end">${Ct} ${V(jt)}`);
    if (G += "</td></tr><tr><td>" + u("end inventory") + '</td><td class="text-end">= ' + V(S.startinv + S.produced - S.consumed), S.safetystock && (G += "</td></tr><tr><td>" + u("safety stock") + '</td><td class="text-end">' + V(S.safetystock)), S.total_in_progress && (G += "</td></tr><tr><td>" + u("total in progress") + '</td><td class="text-end">' + V(S.total_in_progress)), S.work_in_progress_mo && (G += "</td></tr><tr><td>" + u("work in progress MO") + '</td><td class="text-end">' + V(S.work_in_progress_mo)), S.on_order_po && (G += "</td></tr><tr><td>" + u("on order PO") + '</td><td class="text-end">' + V(S.on_order_po)), S.in_transit_do && (G += "</td></tr><tr><td>" + u("in transit DO") + '</td><td class="text-end">' + V(S.in_transit_do)), S.total_demand && (G += "</td></tr><tr><td>" + u("total demand") + '</td><td class="text-end">' + V(S.total_demand)), S.total_backlog && (G += "</td></tr><tr><td>" + u("total backlog") + '</td><td class="text-end">' + V(S.total_backlog)), G += "</td></tr></table>", S.reasons) {
      G += '<div style="text-align:center; font-weight:bold">' + u("constraints") + '</div><table style="white-space:nowrap">';
      for (const At of S.reasons) G += "<tr><td>" + At[0] + "</td><td>" + At[1] + "</td></tr>";
      G += "</table>";
    }
    return G;
  }
  function tt(S, L) {
    F = S || null, L && X(L, S);
  }
  function Rt(S) {
    S && X(S, F);
  }
  function Ot(S) {
    try {
      _n(S || F);
    } catch {
    }
    F = null;
  }
  return { init: Y, crosses: Bt, mount: tt, update: Rt, destroy: Ot, id_by_field: E, field_by_id: D };
}
function Nd({ prefix: g = "", t: u = (E) => E, dateStyleWithHours: M = !1, d3: z = null, graph: D = null } = {}) {
  let E = [], T = [], F = {}, B = null;
  function P(Q, X, K) {
    T = X || [], E = K || [], F = {};
    for (const _t of T) F[_t] = 0;
  }
  const Y = (Q) => window.grid.formatNumber(Q), vt = (Q) => window.admin_escape(Q), kt = () => M;
  function Lt(Q, X, K) {
    let _t = "";
    for (const tt in T)
      switch (T[tt]) {
        case 3:
          if (Q[3] != 0) {
            const Ot = K.type, L = typeof Ot < "u" && String(Ot).includes("bucket") ? "&operationplan__startdate__gte=" : kt() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
            _t += Y(Q[3]) + `<a href="${g}/data/input/operationplanresource/resource/${vt(K.resource)}/?noautofilter&operationplan__startdate__lt=` + X.colModel.enddate + L + X.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else _t += "0<br>";
          break;
        case 4:
          Q[4] > 95 ? _t += '<span class="highutil">' + Q[4] + "%</span><br>" : _t += Q[4] + "%<br>";
          break;
        default:
          _t += Y(Q[T[tt]]) + "<br>";
      }
    return _t;
  }
  function xt(Q, X = null) {
    X && (B = X);
    const K = X || B, _t = z;
    if (!_t) return;
    const tt = D, Rt = window.jQuery;
    Rt("#curerror").html("");
    const Ot = tr(K), S = !!Ot, L = S ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, V = S ? er(Ot, "#graph", "#graph") : { width: Pn(K, "#grid_graph"), height: 80 }, G = Math.max(V.width - L.left - L.right, 0), bt = V.height - L.top - L.bottom, At = [];
    let jt = 0;
    for (const ft in E)
      At.push(E[ft].name), jt = Math.max(E[ft].name.length, jt);
    const Ct = _t.scale.ordinal().domain(At).rangeRoundBands([0, G], 0), Yt = Ct.rangeBand();
    !S && tt && tt.header && tt.header(L.left, Ct);
    const rt = _t.scale.linear().rangeRound([bt, 0]);
    nr({ hostEl: K, singleEl: Ot, single: S }).forEach((ft, st) => {
      Rt(ft).html("");
      const Pt = _t.select(ft).append("svg").attr("class", "graphcell").attr("width", G + L.left + L.right).attr("height", bt + L.top + L.bottom).append("g").attr("transform", "translate(" + L.left + "," + L.top + ")");
      let It = 0;
      const Vt = [], Dt = [];
      for (const mt in E) {
        const dt = Q.rows[st][E[mt].name];
        Vt.push({
          resource: Q.rows[st].resource,
          type: Q.rows[st].type,
          bucket: mt,
          available: dt[0],
          unavailable: dt[1],
          setup: dt[2],
          load: dt[3],
          perc: dt[4],
          load_confirmed: dt[5]
        }), 1 in F ? (dt[0] + dt[1] > It && (It = dt[0] + dt[1]), dt[1] + dt[2] + dt[3] > It && (It = dt[1] + dt[2] + dt[3])) : (dt[0] > It && (It = dt[0]), dt[2] + dt[3] > It && (It = dt[2] + dt[3]));
      }
      if (rt.domain([0, It]), Pt.selectAll("g").data(Vt).enter().append("g").attr("transform", (mt) => "translate(" + Ct(E[mt.bucket].name) + ",0)").each(function(mt) {
        const dt = _t.select(this);
        let $ = 0, H = 0, O = mt.load, k = mt.available - mt.setup - O, pt = 0;
        if (k < 0 && (pt = -k, k = 0, O = mt.available - mt.setup), mt.unavailable > 0 && 1 in F && ($ = H + mt.unavailable, dt.append("rect").attr("width", Yt).attr("y", rt($)).attr("height", rt(H) - rt($)).style("fill", "var(--frepple-color-capacity-unavailable, #F6BD0F)"), H = $), mt.setup > 0 && 2 in F && ($ = H + mt.setup, dt.append("rect").attr("width", Yt).attr("y", rt($)).attr("height", rt(H) - rt($)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), H = $), mt.load_confirmed > 0 && 5 in F && ($ = H + mt.load_confirmed, dt.append("rect").attr("width", Yt).attr("y", rt($)).attr("height", rt(H) - rt($)).style("fill", "var(--frepple-color-capacity-confirmed, #113C5E)"), H = $), O > 0 && 3 in F && ($ = H + O, 5 in F && ($ -= mt.load_confirmed), dt.append("rect").attr("width", Yt).attr("y", rt($)).attr("height", rt(H) - rt($)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), H = $), pt > 0 && ($ = H + pt, dt.append("rect").attr("width", Yt).attr("y", rt($)).attr("height", rt(H) - rt($)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in F) {
          const I = 1 in F ? mt.available + mt.unavailable : mt.available;
          Dt.push([Ct(E[mt.bucket].name), rt(I)]), Dt.push([Ct(E[mt.bucket].name) + Yt, rt(I)]);
        }
        dt.append("rect").attr("height", bt).attr("width", Yt).attr("fill-opacity", 0).on("click", function(I) {
          if (_t.event.defaultPrevented || I.load + I.setup == 0) return;
          _t.select("#tooltip").style("display", "none");
          const q = I.type, $t = typeof q < "u" && String(q).includes("bucket");
          window.location = `${g}/data/input/operationplanresource/resource/${vt(I.resource)}/?noautofilter&operationplan__startdate__lt=${E[I.bucket].enddate}` + ($t ? "&operationplan__startdate__gte=" : kt() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + E[I.bucket].startdate, _t.event.stopPropagation();
        }).on("mouseenter", function(I) {
          tt && tt.showTooltip && tt.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + E[I.bucket].name + "&nbsp;" + I.perc + "%</div><table><tr><td>" + Je(u("available")) + '</td><td style="text-align:center">' + Y(I.available) + "</td></tr><tr><td>" + Je(u("unavailable")) + '</td><td style="text-align:center">' + Y(I.unavailable) + "</td></tr><tr><td>" + Je(u("setup")) + '</td><td style="text-align:center">' + Y(I.setup) + "</td></tr><tr><td>" + Je(u("load")) + '</td><td style="text-align:center">' + Y(I.load) + "</td></tr><tr><td>" + Je(u("load confirmed")) + '</td><td style="text-align:center">' + Y(I.load_confirmed) + "</td></tr></table>"
          );
        }).on("mouseleave", () => tt && tt.hideTooltip()).on("mousemove", () => tt && tt.moveTooltip());
      }), 0 in F) {
        const mt = _t.svg.line().x((dt) => dt[0]).y((dt) => dt[1]);
        Pt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", mt(Dt));
      }
      const et = _t.svg.axis().scale(rt).orient("left").tickFormat(_t.format("s"));
      if (!S)
        tt && tt.miniAxis && Pt.append("g").attr("class", "miniaxis").call(tt.miniAxis.bind(et));
      else {
        Pt.append("g").attr("class", "y axis").call(et);
        const mt = Math.ceil(E.length / G * jt * 10) || 1, dt = [];
        for (const pt in E) pt % mt === 0 && dt.push(E[pt].name);
        const $ = _t.svg.axis().scale(Ct).tickValues(dt).orient("bottom");
        Pt.append("g").attr("class", "x axis").attr("transform", "translate(0," + bt + ")").call($);
        const H = Pt.append("g"), O = [
          [Je(u("available")), "var(--frepple-color-capacity-available, #8BBA00)", 0],
          [Je(u("unavailable")), "var(--frepple-color-capacity-unavailable, #F6BD0F)", 1],
          [Je(u("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
          [Je(u("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
          [Je(u("load confirmed")), "var(--frepple-color-capacity-confirmed, #113C5E)", 4]
        ];
        let k = 0;
        for (const pt of O)
          pt[2] >= 0 && !(pt[2] in F) || (H.append("rect").attr("x", G + 82).attr("width", 18).attr("height", 18).style("fill", pt[1]).attr("transform", "translate(0," + (k * 20 + 10) + ")"), H.append("text").attr("x", G + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(pt[0]).attr("transform", "translate(0," + (k * 20 + 10) + ")"), k += 1);
      }
    });
  }
  function St(Q, X) {
    B = Q || null, X && xt(X, Q);
  }
  function wt(Q) {
    Q && xt(Q, B);
  }
  function Bt(Q) {
    try {
      _n(Q || B);
    } catch {
    }
    B = null;
  }
  return { init: P, crosses: Lt, mount: St, update: wt, destroy: Bt };
}
function Je(g) {
  return g && g.charAt(0).toUpperCase() + g.slice(1);
}
function Td({ prefix: g = "", t: u = (D) => D, d3: M = null, graph: z = null } = {}) {
  let D = [], E = null, T = [], F = {};
  function B(wt, Bt, Q) {
    T = Bt || [], D = Q || [], F = {};
    for (const X of T) F[X] = 0;
  }
  const P = (wt) => window.grid.formatNumber(wt), Y = (wt) => window.admin_escape(wt);
  function vt(wt, Bt, Q) {
    let X = "";
    for (const K in T)
      switch (T[K]) {
        case 0:
          wt[T[K]] != 0 ? X += P(wt[T[K]]) + `<a href="${g}/data/input/demand/?noautofilter&due__gte=` + Bt.colModel.startdate + "&due__lt=" + Bt.colModel.enddate + "&item__name__ico=" + Y(Q.item) + "&status__in=" + Y("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : X += "0<br>";
          break;
        case 2:
          wt[T[K]] != 0 ? X += P(wt[T[K]]) + `<a href="${g}/data/input/demand/?noautofilter&deliverydate__gte=` + Bt.colModel.enddate + "&due__lt=" + Bt.colModel.enddate + "&item__name__ico=" + Y(Q.item) + "&status__in=" + Y("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : X += "0<br>";
          break;
        default:
          X += P(wt[T[K]]) + "<br>";
      }
    return X;
  }
  function kt(wt, Bt = null) {
    Bt && (E = Bt);
    const Q = Bt || E, X = M;
    if (!X) return;
    const K = z, _t = window.jQuery;
    _t("#curerror").html("");
    const tt = tr(Q), Rt = !!tt, Ot = Rt ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, S = Rt ? er(tt, "#graph", "#graph") : { width: Pn(Q, "#grid_graph"), height: 80 }, L = Math.max(S.width - Ot.left - Ot.right, 0), V = S.height - Ot.top - Ot.bottom, G = [];
    let bt = 0;
    for (const rt in D)
      G.push(D[rt].name), bt = Math.max(D[rt].name.length, bt);
    const At = X.scale.ordinal().domain(G).rangeRoundBands([0, L], 0), jt = At.rangeBand();
    !Rt && K && K.header && K.header(Ot.left, At);
    const Ct = X.scale.linear().rangeRound([V, 0]);
    nr({ hostEl: Q, singleEl: tt, single: Rt }).forEach((rt, ct) => {
      _t(rt).html("");
      const ft = X.select(rt).append("svg").attr("class", "graphcell").attr("width", L + Ot.left + Ot.right).attr("height", V + Ot.top + Ot.bottom).append("g").attr("transform", "translate(" + Ot.left + "," + Ot.top + ")");
      let st = 0, Pt = 0;
      const It = [];
      for (const et in D) {
        const mt = wt.rows[ct][D[et].name];
        It.push({
          item: wt.rows[ct].item,
          bucket: et,
          demand: mt[0],
          supply: mt[1],
          backlog: mt[2],
          reasons: mt[3]
        }), mt[2] < Pt && 2 in F && (Pt = mt[2]), mt[0] > st && 0 in F && (st = mt[0]), mt[1] > st && 1 in F && (st = mt[1]), mt[2] > st && 2 in F && (st = mt[2]);
      }
      Ct.domain([Pt, st]);
      const Vt = Ct(0);
      if (ft.selectAll("g").data(It).enter().append("g").attr("transform", (et) => "translate(" + At(D[et.bucket].name) + ",0)").each(function(et) {
        const mt = X.select(this);
        et.demand > 0 && 0 in F && mt.append("rect").attr("width", jt / 2).attr("height", Vt - Ct(et.demand)).attr("x", jt / 2).attr("y", Ct(et.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), et.supply > 0 && 1 in F && mt.append("rect").attr("width", jt / 2).attr("height", Vt - Ct(et.supply)).attr("y", Ct(et.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), mt.append("rect").attr("height", V).attr("width", jt).attr("fill-opacity", 0).on("click", function(dt) {
          X.event.defaultPrevented || dt.demand == 0 && dt.backlog == 0 || (X.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/demand/?noautofilter&deliverydate__gte=${D[dt.bucket].startdate}&due__lt=${D[dt.bucket].enddate}&item__name=${Y(dt.item)}&status__in=open,quote`, X.event.stopPropagation());
        }).on("mouseenter", function(dt) {
          let $ = '<div style="text-align:center; font-weight:bold">' + D[dt.bucket].name + "</div><table><tr><td>" + Tn(u("sales orders")) + '</td><td style="text-align:center">' + P(dt.demand) + "</td></tr><tr><td>" + Tn(u("supply")) + '</td><td style="text-align:center">' + P(dt.supply) + "</td></tr><tr><td>" + Tn(u("backlog")) + '</td><td style="text-align:center">' + P(dt.backlog) + "</td></tr></table>";
          if (dt.reasons) {
            $ += '<div style="text-align:center; font-weight:bold">' + Tn(u("constraints")) + '</div><table style="white-space:nowrap">';
            for (const H of dt.reasons) $ += "<tr><td>" + H[0] + "</td><td>" + H[1] + "</td></tr>";
            $ += "</table>";
          }
          K && K.showTooltip($);
        }).on("mouseleave", () => K && K.hideTooltip()).on("mousemove", () => K && K.moveTooltip());
      }), 2 in F) {
        const et = X.svg.line().x((mt) => At(D[mt.bucket].name) + jt / 2).y((mt) => Ct(mt.backlog));
        ft.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", et(It));
      }
      const Dt = X.svg.axis().scale(Ct).orient("left").tickFormat(X.format("s"));
      if (!Rt && K && K.miniAxis)
        ft.append("g").attr("class", "miniaxis").call(K.miniAxis.bind(Dt));
      else {
        ft.append("g").attr("class", "y axis").call(Dt);
        const et = Math.ceil(D.length / L * bt * 10) || 1, mt = [];
        for (const k in D) k % et === 0 && mt.push(D[k].name);
        const dt = X.svg.axis().scale(At).tickValues(mt).orient("bottom");
        ft.append("g").attr("class", "x axis").attr("transform", "translate(0," + V + ")").call(dt);
        const $ = ft.append("g"), H = [
          [1, Tn(u("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
          [2, Tn(u("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [3, Tn(u("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let O = 0;
        for (const k of H)
          k[0] in F && ($.append("rect").attr("x", L + 82).attr("width", 18).attr("height", 18).style("fill", k[2]).attr("transform", "translate(0," + (O * 20 + 10) + ")"), $.append("text").attr("x", L + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(k[1]).attr("transform", "translate(0," + (O * 20 + 10) + ")"), O += 1);
      }
    });
  }
  function Lt(wt, Bt) {
    E = wt || null, Bt && kt(Bt, wt);
  }
  function xt(wt) {
    wt && kt(wt, E);
  }
  function St(wt) {
    try {
      _n(wt || E);
    } catch {
    }
    E = null;
  }
  return { init: B, crosses: vt, mount: Lt, update: xt, destroy: St };
}
function Tn(g) {
  return g && g.charAt(0).toUpperCase() + g.slice(1);
}
function Rd({ prefix: g = "", t: u = (D) => D, d3: M = null, graph: z = null } = {}) {
  let D = [], E = null, T = [], F = {};
  function B(wt, Bt, Q) {
    T = Bt || [], D = Q || [], F = {};
    for (const X of T) F[X] = 0;
  }
  const P = (wt) => window.grid.formatNumber(wt), Y = (wt) => window.admin_escape(wt);
  function vt(wt, Bt, Q) {
    let X = "";
    for (const K in T)
      switch (T[K]) {
        case 1:
          wt[T[K]] != 0 ? X += P(wt[T[K]]) + `<a href="${g}/data/input/demand/?noautofilter&due__gte=` + Bt.colModel.startdate + "&due__lt=" + Bt.colModel.enddate + "&item__name=" + Y(Q.item) + "&status_in=" + Y("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : X += "0<br>";
          break;
        case 4:
          wt[T[K]] != 0 ? X += P(wt[T[K]]) + `<a href="${g}/data/input/demand/?noautofilter&item__name=` + Y(Q.item) + "&deliverydate__gte=" + Bt.colModel.enddate + "&due__lt=" + Bt.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : X += "0<br>";
          break;
        default:
          X += P(wt[T[K]]) + "<br>";
      }
    return X;
  }
  function kt(wt, Bt = null) {
    Bt && (E = Bt);
    const Q = Bt || E, X = M;
    if (!X) return;
    const K = z, _t = window.jQuery;
    _t("#curerror").html("");
    const tt = tr(Q), Rt = !!tt, Ot = Rt ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, S = Rt ? er(tt, "#graph", "#graph") : { width: Pn(Q, "#grid_graph"), height: 80 }, L = Math.max(S.width - Ot.left - Ot.right, 0), V = S.height - Ot.top - Ot.bottom, G = [];
    let bt = 0;
    for (const rt in D)
      G.push(D[rt].name), bt = Math.max(D[rt].name.length, bt);
    const At = X.scale.ordinal().domain(G).rangeRoundBands([0, L], 0), jt = At.rangeBand();
    !Rt && K && K.header && K.header(Ot.left, At);
    const Ct = X.scale.linear().rangeRound([V, 0]);
    nr({ hostEl: Q, singleEl: tt, single: Rt }).forEach((rt, ct) => {
      _t(rt).html("");
      const ft = X.select(rt).append("svg").attr("class", "graphcell").attr("width", L + Ot.left + Ot.right).attr("height", V + Ot.top + Ot.bottom).append("g").attr("transform", "translate(" + Ot.left + "," + Ot.top + ")");
      let st = 0, Pt = 0;
      const It = [];
      for (const et in D) {
        const mt = wt.rows[ct][D[et].name];
        It.push({
          item: wt.rows[ct].item,
          bucket: et,
          forecast: mt[0],
          orders: mt[1],
          demand: mt[2],
          supply: mt[3],
          backlog_o: mt[4],
          backlog_f: mt[5],
          backlog: mt[6],
          reasons: mt[7]
        }), mt[6] < Pt && 6 in F && (Pt = mt[6]), mt[2] > st && 2 in F && (st = mt[2]), mt[3] > st && 3 in F && (st = mt[3]), mt[6] > st && 6 in F && (st = mt[6]);
      }
      Ct.domain([Pt, st]);
      const Vt = Ct(0);
      if (ft.selectAll("g").data(It).enter().append("g").attr("transform", (et) => "translate(" + At(D[et.bucket].name) + ",0)").on("click", function(et) {
        X.event.defaultPrevented || et.orders == 0 && et.backlog_o == 0 || (X.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/demand/?noautofilter&item__name=${Y(et.item)}&deliverydate__gte=${D[et.bucket].startdate}&due__lt=${D[et.bucket].enddate}&status__in=open,quote`, X.event.stopPropagation());
      }).each(function(et) {
        const mt = X.select(this);
        et.demand > 0 && 2 in F && mt.append("rect").attr("width", jt / 2).attr("height", Vt - Ct(et.demand)).attr("x", jt / 2).attr("y", Ct(et.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), et.supply > 0 && 3 in F && mt.append("rect").attr("width", jt / 2).attr("height", Vt - Ct(et.supply)).attr("y", Ct(et.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), mt.append("rect").attr("height", V).attr("width", jt).attr("fill-opacity", 0).on("mouseenter", function() {
          let dt = '<div style="text-align:center; font-weight:bold">' + D[et.bucket].name + "</div><table>";
          if (et.forecast != 0 && (dt += "<tr><td>" + Ye(u("net forecast")) + '</td><td style="text-align:center">' + P(et.forecast) + "</td></tr>"), et.orders != 0 && (dt += "<tr><td>" + Ye(u("sales orders")) + '</td><td style="text-align:center">' + P(et.orders) + "</td></tr>"), et.demand == 0 && (dt += "<tr><td>" + Ye(u("demand")) + '</td><td style="text-align:center">0</td></tr>'), dt += "</td></tr><tr><td>" + Ye(u("supply")) + '</td><td style="text-align:center">' + P(et.supply) + "</td></tr>", et.backlog_o != 0 && (dt += "<tr><td>" + Ye(u("sales order backlog")) + '</td><td style="text-align:center">' + P(et.backlog_o) + "</td></tr>"), et.backlog_f != 0 && (dt += "<tr><td>" + Ye(u("forecast backlog")) + '</td><td style="text-align:center">' + P(et.backlog_f) + "</td></tr>"), et.backlog == 0 && (dt += "<tr><td>" + Ye(u("backlog")) + '</td><td style="text-align:center">0</td></tr>'), dt += "</table>", et.reasons) {
            dt += '<div style="text-align:center; font-weight:bold">' + Ye(u("constraints")) + '</div><table style="white-space:nowrap">';
            for (const $ of et.reasons) dt += "<tr><td>" + $[0] + "</td><td>" + $[1] + "</td></tr>";
            dt += "</table>";
          }
          K && K.showTooltip(dt);
        }).on("mouseleave", () => K && K.hideTooltip()).on("mousemove", () => K && K.moveTooltip());
      }), 6 in F || 4 in F || 5 in F) {
        const et = X.svg.line().x((mt) => At(D[mt.bucket].name) + jt / 2).y((mt) => Ct(mt.backlog));
        ft.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", et(It));
      }
      const Dt = X.svg.axis().scale(Ct).orient("left").tickFormat(X.format("s"));
      if (!Rt && K && K.miniAxis)
        ft.append("g").attr("class", "miniaxis").call(K.miniAxis.bind(Dt));
      else {
        ft.append("g").attr("class", "y axis").call(Dt);
        const et = Math.ceil(D.length / L * bt * 10) || 1, mt = [];
        for (const k in D) k % et === 0 && mt.push(D[k].name);
        const dt = X.svg.axis().scale(At).tickValues(mt).orient("bottom");
        ft.append("g").attr("class", "x axis").attr("transform", "translate(0," + V + ")").call(dt);
        const $ = ft.append("g"), H = [
          [2, Ye(u("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
          [3, Ye(u("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [6, Ye(u("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let O = 0;
        for (const k of H)
          k[0] in F && ($.append("rect").attr("x", L + 82).attr("width", 18).attr("height", 18).style("fill", k[2]).attr("transform", "translate(0," + (O * 20 + 10) + ")"), $.append("text").attr("x", L + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(k[1]).attr("transform", "translate(0," + (O * 20 + 10) + ")"), O += 1);
      }
    });
  }
  function Lt(wt, Bt) {
    E = wt || null, Bt && kt(Bt, wt);
  }
  function xt(wt) {
    wt && kt(wt, E);
  }
  function St(wt) {
    try {
      _n(wt || E);
    } catch {
    }
    E = null;
  }
  return { init: B, crosses: vt, mount: Lt, update: xt, destroy: St };
}
function Ye(g) {
  return g && g.charAt(0).toUpperCase() + g.slice(1);
}
function Od({ prefix: g = "", t: u = (E) => E, dateStyleWithHours: M = !1, d3: z = null, graph: D = null } = {}) {
  let E = [], T = null, F = [], B = {};
  function P(X, K, _t) {
    F = K || [], E = _t || [], B = {};
    for (const tt of F) B[tt] = 0;
  }
  const Y = (X) => window.grid.formatNumber(X), vt = (X) => window.admin_escape(X), kt = (X, K) => `${g}/data/input/manufacturingorder/?noautofilter&operation__name=${vt(X)}${K}`;
  function Lt(X, K, _t) {
    let tt = "";
    for (const Rt in F) {
      const Ot = F[Rt], S = _t.operation, L = K.colModel.startdate, V = K.colModel.enddate, G = M ? "lte=" : "lt=", bt = M ? "gt=" : "gte=";
      switch (Ot) {
        case 0:
          X[0] != 0 ? tt += Y(X[0]) + xt(kt(S, `&startdate__gte=${L}&startdate__lt=${V}&status=proposed`)) : tt += "0";
          break;
        case 1:
          X[1] != 0 ? tt += Y(X[1]) + xt(kt(S, `&startdate__gte=${L}&startdate__lt=${V}`)) : tt += "0";
          break;
        case 2:
          X[2] != 0 ? tt += Y(X[2]) + xt(kt(S, `&enddate__gte=${L}&enddate__lt=${V}&status=proposed`)) : tt += "0";
          break;
        case 3:
          X[3] != 0 ? tt += Y(X[3]) + xt(kt(S, `&enddate__gte=${L}&enddate__lt=${V}`)) : tt += "0";
          break;
        case 4:
          X[4] != 0 ? tt += Y(X[4]) + xt(kt(S, `&startdate__${G}${V}&enddate__${bt}${L}&status=proposed`)) : tt += "0";
          break;
        case 5:
          X[5] != 0 ? tt += Y(X[5]) + xt(kt(S, `&startdate__${G}${V}&enddate__${bt}${L}`)) : tt += "0";
          break;
        default:
          tt += Y(X[Ot]);
      }
      tt += "<br>";
    }
    return tt;
  }
  function xt(X) {
    return `&nbsp;<a href="${X}"><span class="context cross fa fa-caret-right"></span></a>`;
  }
  function St(X, K = null) {
    K && (T = K);
    const _t = K || T, tt = z;
    if (!tt) return;
    const Rt = D, Ot = window.jQuery;
    Ot("#curerror").html("");
    const S = tr(_t), L = !!S, V = L ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, G = L ? er(S, "#graph", "#graph") : { width: Pn(_t, "#grid_graph"), height: 80 }, bt = Math.max(G.width - V.left - V.right, 0), At = G.height - V.top - V.bottom, jt = [];
    let Ct = 0;
    for (const st in E)
      jt.push(E[st].name), Ct = Math.max(E[st].name.length, Ct);
    const Yt = tt.scale.ordinal().domain(jt).rangeRoundBands([0, bt], 0), rt = Yt.rangeBand();
    !L && Rt && Rt.header && Rt.header(V.left, Yt);
    const ct = tt.scale.linear().rangeRound([At, 0]);
    nr({ hostEl: _t, singleEl: S, single: L }).forEach((st, Pt) => {
      Ot(st).html("");
      const It = tt.select(st).append("svg").attr("class", "graphcell").attr("width", bt + V.left + V.right).attr("height", At + V.top + V.bottom).append("g").attr("transform", "translate(" + V.left + "," + V.top + ")");
      let Vt = 0;
      const Dt = [];
      for (const $ in E) {
        const H = X.rows[Pt][E[$].name];
        Dt.push({
          operation: X.rows[Pt].operation,
          bucket: $,
          proposed_start: H[0],
          total_start: H[1],
          proposed_end: H[2],
          total_end: H[3],
          proposed_production: H[4],
          total_production: H[5]
        }), H[1] > Vt && 1 in B ? Vt = H[1] : H[0] > Vt && 0 in B && (Vt = H[0]), H[3] > Vt && 3 in B ? Vt = H[3] : H[2] > Vt && 2 in B && (Vt = H[2]), H[5] > Vt && 5 in B ? Vt = H[5] : H[4] > Vt && 4 in B && (Vt = H[4]);
      }
      ct.domain([0, Vt]);
      let et = 0;
      const mt = [0, 1, 2];
      0 in B || 1 in B ? et++ : (mt[1]--, mt[2]--), 2 in B || 3 in B ? et++ : mt[2]--, (4 in B || 5 in B) && et++, It.selectAll("g").data(Dt).enter().append("g").attr("transform", ($) => "translate(" + Yt(E[$.bucket].name) + ",0)").each(function($) {
        const H = tt.select(this), O = $.operation, k = E[$.bucket];
        let pt = ct(0);
        const I = (q, $t, it) => {
          const Tt = H.append("rect").attr("width", rt / et).attr("x", q * rt / et).attr("y", pt).attr("height", ct(0) - pt).style("fill", $t);
          return it && Tt.on("click", it), Tt;
        };
        if ($.total_start > $.proposed_start && 1 in B && (pt = ct($.total_start - $.proposed_start), I(mt[0], "var(--frepple-color-produced-confirmed, #113C5E)", function() {
          tt.event.defaultPrevented || $.total_start == 0 || (tt.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/manufacturingorder/?noautofilter&operation__name=${vt(O)}&startdate__lt=${k.enddate}&startdate__gte=${k.startdate}`, tt.event.stopPropagation());
        })), $.proposed_start > 0 && (0 in B || 1 in B)) {
          const q = ct($.total_start), $t = pt;
          pt = q, I(mt[0], "var(--frepple-color-produced, #2B95EC)", function() {
            tt.event.defaultPrevented || $.total_start == 0 || (tt.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/manufacturingorder/?noautofilter&operation__name=${vt(O)}&startdate__lt=${k.enddate}&startdate__gte=${k.startdate}`, tt.event.stopPropagation());
          }).attr("height", $t - q);
        }
        if (pt = ct(0), $.total_production > $.proposed_production && 5 in B && (pt = ct($.total_production - $.proposed_production), I(mt[1], "#0C3B00", function() {
          tt.event.defaultPrevented || $.total_production == 0 || (tt.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/manufacturingorder/?noautofilter&operation__name=${vt(O)}&startdate__${M ? "lte=" : "lt="}${k.enddate}&enddate__${M ? "gt=" : "gte="}${k.startdate}`, tt.event.stopPropagation());
        })), $.proposed_production > 0 && (4 in B || 5 in B)) {
          const q = ct($.total_production), $t = pt;
          pt = q, I(mt[1], "var(--frepple-color-inventory, #8BBA00)", function() {
            tt.event.defaultPrevented || $.total_production == 0 || (tt.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/manufacturingorder/?noautofilter&operation__name=${vt(O)}&startdate__lt=${k.enddate}&enddate__gt=${k.startdate}`, tt.event.stopPropagation());
          }).attr("height", $t - q);
        }
        if (pt = ct(0), $.total_end > $.proposed_end && 3 in B && (pt = ct($.total_end - $.proposed_end), I(mt[2], "var(--frepple-color-consumed-confirmed, #7B5E08)", function() {
          tt.event.defaultPrevented || $.total_end == 0 || (tt.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/manufacturingorder/?noautofilter&operation__name=${vt(O)}&enddate__lte=${k.enddate}&enddate__gt=${k.startdate}`, tt.event.stopPropagation());
        })), $.proposed_end > 0 && (2 in B || 3 in B)) {
          const q = ct($.total_end), $t = pt;
          pt = q, I(mt[2], "var(--frepple-color-consumed, #F6BD0F)", function() {
            tt.event.defaultPrevented || $.total_end == 0 || (tt.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/manufacturingorder/?noautofilter&operation__name=${vt(O)}&enddate__lte=${k.enddate}&enddate__gt=${k.startdate}`, tt.event.stopPropagation());
          }).attr("height", $t - q);
        }
        H.append("rect").attr("height", At).attr("width", rt).attr("fill-opacity", 0).on("click", function() {
          tt.event.defaultPrevented || $.total_start == 0 || (tt.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/manufacturingorder/?noautofilter&operation__name=${vt(O)}&startdate__lt=${k.enddate}&enddate__gte=${k.startdate}`, tt.event.stopPropagation());
        }).on("mouseenter", function() {
          Rt && Rt.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + k.name + "</div><table><tr><td>" + qe(u("proposed starts")) + '</td><td style="text-align:center">' + Y($.proposed_start) + "</td></tr><tr><td>" + qe(u("total starts")) + '</td><td style="text-align:center">' + Y($.total_start) + "</td></tr><tr><td>" + qe(u("proposed ends")) + '</td><td style="text-align:center">' + Y($.proposed_end) + "</td></tr><tr><td>" + qe(u("total ends")) + '</td><td style="text-align:center">' + Y($.total_end) + "</td></tr><tr><td>" + qe(u("proposed production")) + '</td><td style="text-align:center">' + Y($.proposed_production) + "</td></tr><tr><td>" + qe(u("total production")) + '</td><td style="text-align:center">' + Y($.total_production) + "</td></tr></table>"
          );
        }).on("mouseleave", () => Rt && Rt.hideTooltip()).on("mousemove", () => Rt && Rt.moveTooltip());
      });
      const dt = tt.svg.axis().scale(ct).orient("left").tickFormat(tt.format("s"));
      if (!L && Rt && Rt.miniAxis)
        It.append("g").attr("class", "miniaxis").call(Rt.miniAxis.bind(dt));
      else {
        It.append("g").attr("class", "y axis").call(dt);
        const $ = Math.ceil(E.length / bt * Ct * 10) || 1, H = [];
        for (const q in E) q % $ === 0 && H.push(E[q].name);
        const O = tt.svg.axis().scale(Yt).tickValues(H).orient("bottom");
        It.append("g").attr("class", "x axis").attr("transform", "translate(0," + At + ")").call(O);
        const k = It.append("g"), pt = [
          [qe(u("approved and confirmed starts")), "var(--frepple-color-produced-confirmed, #113C5E)"],
          [qe(u("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
          [qe(u("approved and confirmed ends")), "var(--frepple-color-consumed-confirmed, #7B5E08)"],
          [qe(u("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
          [qe(u("approved and confirmed production")), "#0C3B00"],
          [qe(u("proposed production")), "var(--frepple-color-inventory, #8BBA00)"]
        ];
        let I = 0;
        for (const q of F)
          k.append("rect").attr("x", bt + 82).attr("width", 18).attr("height", 18).style("fill", pt[q][1]).attr("transform", "translate(0," + (I * 20 + 10) + ")"), k.append("text").attr("x", bt + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(pt[q][0]).attr("transform", "translate(0," + (I * 20 + 10) + ")"), I++;
      }
    });
  }
  function wt(X, K) {
    T = X || null, K && St(K, X);
  }
  function Bt(X) {
    X && St(X, T);
  }
  function Q(X) {
    try {
      _n(X || T);
    } catch {
    }
    T = null;
  }
  return { init: P, crosses: Lt, mount: wt, update: Bt, destroy: Q };
}
function qe(g) {
  return g && g.charAt(0).toUpperCase() + g.slice(1);
}
const pl = {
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
function hl({ prefix: g = "", t: u = (E) => E, kind: M = "purchase", d3: z = null, graph: D = null } = {}) {
  const E = pl[M] || pl.purchase;
  let T = [], F = null, B = [], P = {};
  function Y(K, _t, tt) {
    B = _t || [], T = tt || [], P = {};
    for (const Rt of B) P[Rt] = 0;
  }
  const vt = (K) => window.grid.formatNumber(K), kt = (K) => window.admin_escape(K), Lt = (K) => K && K.charAt(0).toUpperCase() + K.slice(1);
  function xt(K) {
    let _t = `${g}/data/input/${E.path}/?noautofilter`;
    return E.query.forEach((tt, Rt) => {
      _t += `&${tt}=${kt(K[E.idFields[Rt]])}`;
    }), _t;
  }
  function St(K, _t, tt) {
    let Rt = "";
    for (const Ot in B) {
      const S = B[Ot], L = _t.colModel.startdate, V = _t.colModel.enddate;
      let G = null;
      switch (S) {
        case 0:
          G = `&startdate__gte=${L}&startdate__lt=${V}&status=proposed`;
          break;
        case 1:
          G = `&startdate__gte=${L}&startdate__lt=${V}`;
          break;
        case 2:
          G = `&enddate__gte=${L}&enddate__lt=${V}&status=proposed`;
          break;
        case 3:
          G = `&enddate__gte=${L}&enddate__lt=${V}`;
          break;
        case 4:
          G = `&startdate__lt=${V}&enddate__gte=${V}&status=proposed`;
          break;
        case 5:
          G = `&startdate__lt=${V}&enddate__gte=${V}`;
          break;
        default:
          G = null;
      }
      if (G === null) {
        Rt += vt(K[S]) + "<br>";
        continue;
      }
      K[S] != 0 ? Rt += vt(K[S]) + `&nbsp;<a href="${xt(tt)}${G}"><span class="context cross fa fa-caret-right"></span></a><br>` : Rt += "0<br>";
    }
    return Rt;
  }
  function wt(K, _t = null) {
    _t && (F = _t);
    const tt = _t || F, Rt = z;
    if (!Rt) return;
    const Ot = D, S = window.jQuery;
    S("#curerror").html("");
    const L = { top: 0, right: 0, bottom: 0, left: 50 }, V = Math.max(Pn(tt, "#grid_graph") - L.left - L.right, 0), G = 80 - L.top - L.bottom, bt = [];
    let At = 0;
    for (const rt in T)
      bt.push(T[rt].name), At = Math.max(T[rt].name.length, At);
    const jt = Rt.scale.ordinal().domain(bt).rangeRoundBands([0, V], 0), Ct = jt.rangeBand();
    Ot && Ot.header && Ot.header(L.left, jt);
    const Yt = Rt.scale.linear().rangeRound([G, 0]);
    S(tt || "#grid").find(".graph").each(function(rt) {
      S(this).html("");
      const ct = Rt.select(this).append("svg").attr("class", "graphcell").attr("width", V + L.left + L.right).attr("height", G + L.top + L.bottom).append("g").attr("transform", "translate(" + L.left + "," + L.top + ")");
      let ft = 0;
      const st = [];
      for (const Dt in T) {
        const et = K.rows[rt][T[Dt].name];
        st.push({
          _row: K.rows[rt],
          bucket: Dt,
          proposed_start: et[0],
          total_start: et[1],
          proposed_end: et[2],
          total_end: et[3],
          proposed_x: et[4],
          total_x: et[5]
        }), et[1] > ft && 1 in P ? ft = et[1] : et[0] > ft && 0 in P && (ft = et[0]), et[3] > ft && 3 in P ? ft = et[3] : et[2] > ft && 2 in P && (ft = et[2]), et[5] > ft && 5 in P && (ft = et[5]);
      }
      Yt.domain([0, ft]);
      let Pt = 0;
      const It = [0, 1];
      if (0 in P || 1 in P ? Pt++ : It[1]--, (2 in P || 3 in P) && Pt++, ct.selectAll("g").data(st).enter().append("g").attr("transform", (Dt) => "translate(" + jt(T[Dt.bucket].name) + ",0)").each(function(Dt) {
        const et = Rt.select(this), mt = Dt._row, dt = T[Dt.bucket], $ = `${xt(mt)}&startdate__lt=${dt.enddate}&startdate__gte=${dt.startdate}`, H = `${xt(mt)}&enddate__lt=${dt.enddate}&enddate__gte=${dt.startdate}`;
        let O = Yt(0);
        const k = (I, q, $t) => {
          const it = et.append("rect").attr("width", Ct / Pt).attr("x", I * Ct / Pt).attr("y", O).attr("height", Yt(0) - O).style("fill", q);
          return $t && it.on("click", $t), it;
        }, pt = (I) => function() {
          Rt.select("#tooltip").style("display", "none"), window.location = I, Rt.event.stopPropagation();
        };
        if (Dt.total_start > Dt.proposed_start && 1 in P && (O = Yt(Dt.total_start - Dt.proposed_start), k(It[0], "var(--frepple-color-produced-confirmed, #113C5E)", pt($))), Dt.proposed_start > 0 && (0 in P || 1 in P)) {
          const I = Yt(Dt.total_start), q = O;
          O = I, k(It[0], "var(--frepple-color-produced, #2B95EC)", pt($)).attr("height", q - I);
        }
        if (O = Yt(0), Dt.total_end > Dt.proposed_end && 3 in P && (O = Yt(Dt.total_end - Dt.proposed_end), k(It[1], "var(--frepple-color-consumed-confirmed, #7B5E08)", pt(H))), Dt.proposed_end > 0 && (2 in P || 3 in P)) {
          const I = Yt(Dt.total_end), q = O;
          O = I, k(It[1], "var(--frepple-color-consumed, #F6BD0F)", pt(H)).attr("height", q - I);
        }
        et.append("rect").attr("height", G).attr("width", Ct).attr("fill-opacity", 0).on("click", pt($)).on("mouseenter", function() {
          Ot && Ot.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + dt.name + "</div><table><tr><td>" + Lt(u(E.labels[0])) + '</td><td style="text-align:center">' + vt(Dt.proposed_start) + "</td></tr><tr><td>" + Lt(u(E.labels[1])) + '</td><td style="text-align:center">' + vt(Dt.total_start) + "</td></tr><tr><td>" + Lt(u(E.labels[2])) + '</td><td style="text-align:center">' + vt(Dt.proposed_end) + "</td></tr><tr><td>" + Lt(u(E.labels[3])) + '</td><td style="text-align:center">' + vt(Dt.total_end) + "</td></tr><tr><td>" + Lt(u(E.labels[4])) + '</td><td style="text-align:center">' + vt(Dt.proposed_x) + "</td></tr><tr><td>" + Lt(u(E.labels[5])) + '</td><td style="text-align:center">' + vt(Dt.total_x) + "</td></tr></table>"
          );
        }).on("mouseleave", () => Ot && Ot.hideTooltip()).on("mousemove", () => Ot && Ot.moveTooltip());
      }), 5 in P) {
        const Dt = Rt.svg.line().x((et) => jt(T[et.bucket].name) + Ct / 2).y((et) => Yt(et.total_x));
        ct.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", Dt(st));
      }
      const Vt = Rt.svg.axis().scale(Yt).orient("left").tickFormat(Rt.format("s"));
      ct.append("g").attr("class", "miniaxis").call(Ot.miniAxis.bind(Vt));
    });
  }
  function Bt(K, _t) {
    F = K || null, _t && wt(_t, K);
  }
  function Q(K) {
    K && wt(K, F);
  }
  function X(K) {
    try {
      _n(K || F);
    } catch {
    }
    F = null;
  }
  return { init: Y, crosses: St, mount: Bt, update: Q, destroy: X };
}
function Pd({ prefix: g = "", t: u = (T) => T, store: M = null, extra: z = {}, d3: D = null, graph: E = null } = {}) {
  let T = [], F = null, B = [], P = [], Y = ["", ""];
  const vt = z && z.proxied ? `/svc/${M && M.database || "default"}/` : `${location.protocol}//${z.port}/`, kt = z.token || "";
  function Lt(S, L, V) {
    B = S || [], P = L || [], T = V || [];
    try {
      Y = z.currency ? JSON.parse(z.currency) : ["", ""];
    } catch {
      Y = ["", ""];
    }
    window.currency = Y;
  }
  const xt = (S, L) => window.grid.formatNumber(S, L), St = (S) => window.admin_escape(S);
  function wt() {
    const S = window.jQuery, L = window.event;
    if (!L || !L.target) return;
    const V = S(L.target).offset().left, G = S("#grid_frozen").offset().left + S("#grid_frozen").width(), bt = S("#gbox_grid").offset().left + S("#gbox_grid").width();
    if (V < G || V + S(L.target).width() > bt) {
      const At = S(".ui-jqgrid-bdiv");
      At.scrollLeft(At.scrollLeft() + V - G - 3);
    }
  }
  function Bt() {
    const S = window.jQuery, L = [];
    return S(".dirty-cell").each(function() {
      const V = window.jQuery.jgrid.getCellIndex(S(this).closest("td,th")), G = S(this).closest("tr").attr("id"), bt = S("#grid").jqGrid("getRowData", G), At = S("#grid").jqGrid("getGridParam", "colModel")[V], jt = S(this).attr("data-measure"), Ct = S(this).attr("tabindex");
      L.push({
        id: G,
        item: bt.item,
        location: bt.location,
        customer: bt.customer,
        startdate: At.startdate,
        enddate: At.enddate,
        [jt]: S(this).val() ? S(this).val() : B[P[Ct]].defaultvalue
      });
    }), L;
  }
  function Q(S) {
    const L = window.jQuery;
    L(S.target).addClass("dirty-cell"), window.upload.select();
  }
  function X(S, L) {
    const V = window.jQuery;
    V.ajax({
      url: vt + "forecast/detail/",
      data: JSON.stringify(S),
      type: "POST",
      headers: { Authorization: "Bearer " + kt },
      contentType: "application/json",
      success: function() {
        window.upload.undo(), V("#save i").addClass("hidden"), V(".ng-dirty").removeClass("ng-dirty"), typeof L < "u" && L();
      },
      error: window.ajaxerror
    });
  }
  function K(S, L, V) {
    let G = "";
    for (const bt in P) {
      const At = B[P[bt]];
      if (S[0] == 1 && At.mode_past == "edit" || S[1] == 1 && At.mode_future == "edit")
        G += '<input type="number" class="w-100 smallpadding" data-measure="' + At.key + '" value="' + (S[P[bt]] === null ? "" : S[P[bt]]) + '" tabindex="' + bt + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
      else if (S[0] == 1 && At.mode_past == "view" || S[1] == 1 && At.mode_future == "view") {
        const jt = At.key.includes("backlog") && S[P[bt]] !== null && S[P[bt]] > 0;
        switch (jt && (G += "<span class='red'>"), At.formatter == "currency" ? G += Y[0] + xt(S[P[bt]], 2) + Y[1] : G += xt(S[P[bt]]), jt && (G += "</span>"), At.key) {
          case "orderstotal":
          case "orderstotalvalue":
            S[P[bt]] != 0 && (G += `<a href="${g}/forecast/demand/?noautofilter&item__name__ico=` + St(V.item) + "&location__name__ico=" + St(V.location) + "&customer__name__ico=" + St(V.customer) + "&o=5a&due__gte=" + L.colModel.startdate + "&due__lt=" + L.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), S[2] && (G += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + u("Demand outlier") + '"></span>');
            break;
          case "ordersopen":
          case "ordersopenvalue":
            S[P[bt]] != 0 && (G += `<a href="${g}/forecast/demand/?noautofilter&item__name__ico=` + St(V.item) + "&location__name__ico=" + St(V.location) + "&customer__name__ico=" + St(V.customer) + "&o=5a&due__gte=" + L.colModel.startdate + "&due__lt=" + L.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "ordersplanned":
          case "ordersplannedvalue":
            S[1] === 1 && S[P[bt]] != 0 && (G += `<a href="${g}/data/input/deliveryorder/?noautofilter&item=` + St(V.item) + "&location=" + St(V.location) + "&cust=" + St(V.customer) + "&o=5a&enddate__gte=" + L.colModel.startdate + "&enddate__lt=" + L.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "forecastplanned":
          case "forecastplannedvalue":
            S[1] === 1 && S[P[bt]] != 0 && V.hasForecastRecord == "True" && (G += `<a href="${g}/demandpegging/forecast/` + St(V.forecast) + "/?noautofilter&startdate=" + L.colModel.startdate + "&enddate=" + L.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
        }
        At.editable && (G += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), G += "<br>";
      } else
        At.editable ? G += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : G += '<span class="invisible">-</span><br>';
    }
    return G;
  }
  function _t(S, L = null) {
    L && (F = L);
    const V = L || F, G = D;
    if (!G) return;
    const bt = E, At = window.jQuery;
    At("#curerror").html("");
    const jt = tr(V), Ct = !!jt, Yt = Ct ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, rt = Ct ? er(jt, "#graph", "#graph") : { width: Pn(V, "#grid_graph"), height: 80 }, ct = rt.width - Yt.left - Yt.right, ft = rt.height - Yt.top - Yt.bottom, st = {};
    for (const dt of P) st[B[dt].key] = 0;
    const Pt = [];
    let It = 0;
    for (const dt in T)
      Pt.push(T[dt].name), It = Math.max(T[dt].name.length, It);
    const Vt = G.scale.ordinal().domain(Pt).rangeRoundBands([0, ct], 0), Dt = Vt.rangeBand();
    bt && bt.header && bt.header(Yt.left, Vt);
    const et = G.scale.linear().rangeRound([ft, 0]);
    nr({ hostEl: V, singleEl: jt, single: Ct }).forEach((dt, $) => {
      At(dt).html("");
      const H = G.select(dt).append("svg").attr("class", "graphcell").attr("width", ct + Yt.left + Yt.right).attr("height", ft + Yt.top + Yt.bottom).append("g").attr("transform", "translate(" + Yt.left + "," + Yt.top + ")");
      let O = 0;
      const k = 0, pt = [];
      for (const it in T) {
        const Tt = S.rows[$][T[it].name], yt = { forecast: S.rows[$].forecast, bucket: it };
        for (const qt in B) yt[B[qt].key] = Tt[qt];
        pt.push(yt), yt.forecastoverride > O && ("forecastoverride" in st || "forecastoverridevalue" in st) && (O = yt.forecastoverride), yt.forecasttotal > O && ("forecasttotal" in st || "forecasttotalvalue" in st) && (O = yt.forecasttotal), yt.orderstotal > O && ("orderstotal" in st || "orderstotalvalue" in st) && (O = yt.orderstotal), yt.ordersplanned + yt.forecastplanned > O && ("ordersplanned" in st || "ordersplannedvalue" in st) && ("forecastplanned" in st || "forecastplannedvalue" in st) ? O = yt.ordersplanned + yt.forecastplanned : yt.ordersplanned > O && ("ordersplanned" in st || "ordersplannedvalue" in st) ? O = yt.ordersplanned : yt.forecastplanned > O && ("forecastplanned" in st || "forecastplannedvalue" in st) && (O = yt.forecastplanned), yt.backlog > O && ("backlog" in st || "backlogvalue" in st) && (O = yt.backlog);
      }
      et.domain([k, O]);
      const I = et(0);
      H.selectAll("g").data(pt).enter().append("g").attr("transform", (it) => "translate(" + Vt(T[it.bucket].name) + ",0)").each(function(it) {
        const Tt = G.select(this);
        it.ordersopen > 0 && ("ordersopen" in st || "ordersopenvalue" in st) && Tt.append("rect").attr("width", Dt / 2).attr("height", I - et(it.ordersopen)).attr("x", Dt / 2).attr("y", et(it.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), it.ordersplanned > 0 && ("ordersplanned" in st || "ordersplannedvalue" in st) && Tt.append("rect").attr("width", Dt / 2).attr("y", et(it.ordersplanned)).attr("height", I - et(it.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), it.forecastplanned > 0 && ("forecastplanned" in st || "forecastplannedvalue" in st) && Tt.append("rect").attr("width", Dt / 2).attr("y", et(it.forecastplanned + it.ordersplanned)).attr("height", et(it.ordersplanned) - et(it.forecastplanned + it.ordersplanned)).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), Tt.append("rect").attr("height", ft).attr("width", Dt).attr("fill-opacity", 0).on("click", function() {
          G.event.defaultPrevented || it.orderstotal === 0 || (G.select("#tooltip").style("display", "none"), window.location = `${g}/forecast/demand/?noautofilter&item__name__ico=` + St(S.rows[$].item) + "&location__name__ico=" + St(S.rows[$].location) + "&customer__name__ico=" + St(S.rows[$].customer) + "&o=5a&due__gte=" + T[it.bucket].startdate + "&o=5a&due__lt=" + T[it.bucket].enddate, G.event.stopPropagation());
        }).on("mouseenter", function() {
          let yt = '<div style="text-align:center; font-weight:bold">' + T[it.bucket].name + "</div><table>";
          for (const qt of P) {
            const Jt = B[qt];
            (it.future == 1 && Jt.mode_future != "hide" || it.past == 1 && Jt.mode_past != "hide") && (Jt.formatter == "currency" ? yt += "<tr><td>" + Jt.name + '</td><td style="text-align:right">' + Y[0] + xt(it[Jt.key], 2) + Y[1] + "</td></tr>" : yt += "<tr><td>" + Jt.name + '</td><td style="text-align:right">' + xt(it[Jt.key]) + "</td></tr>");
          }
          yt += "</table>", bt && bt.showTooltip(yt);
        }).on("mouseleave", () => bt && bt.hideTooltip()).on("mousemove", () => bt && bt.moveTooltip());
      });
      const q = (it, Tt, yt) => {
        const qt = G.svg.line().x((Jt) => Vt(T[Jt.bucket].name) + Dt / 2).y((Jt) => et(Tt(Jt)));
        H.append("svg:path").attr("class", "graphline").attr("stroke", yt).attr("d", qt(pt));
      };
      ("orderstotal" in st || "orderstotalvalue" in st) && q("orderstotal", (it) => it.orderstotal, "var(--frepple-color-orders-total, #8BBA00)"), ("forecasttotal" in st || "forecasttotalvalue" in st || "forecastoverride" in st || "forecastoverridevalue" in st) && (q("forecasttotal", (it) => it.future == 1 ? it.forecasttotal : 0, "var(--frepple-color-forecast, #FF0000)"), q("forecasttotal", (it) => it.future != 1 ? it.forecasttotal : 0, "var(--frepple-color-forecast-past, #FF7B00)")), ("backlog" in st || "backlogvalue" in st) && q("backlog", (it) => it.backlog, "#090808");
      const $t = G.svg.axis().scale(et).orient("left").tickFormat(G.format("s"));
      if (!Ct && bt && bt.miniAxis)
        H.append("g").attr("class", "miniaxis").call(bt.miniAxis.bind($t));
      else {
        H.append("g").attr("class", "y axis").call($t);
        const it = Math.ceil(T.length / ct * It * 10) || 1, Tt = [];
        for (const ce in T) ce % it === 0 && Tt.push(T[ce].name);
        const yt = G.svg.axis().scale(Vt).tickValues(Tt).orient("bottom");
        H.append("g").attr("class", "x axis").attr("transform", "translate(0," + ft + ")").call(yt);
        const qt = H.append("g"), Jt = [
          [Rn(u("open orders")), "var(--frepple-color-orders-open, #2B95EC)", "ordersopen"],
          [Rn(u("total orders")), "var(--frepple-color-orders-total, #8BBA00)", "orderstotal"],
          [Rn(u("forecast total")), "var(--frepple-color-forecast, #FF0000)", "forecasttotal"],
          [Rn(u("planned orders")), "var(--frepple-color-orders-planned, #7B5E08)", "ordersplanned"],
          [Rn(u("planned net forecast")), "var(--frepple-color-forecast-planned, #F6BD0F)", "forecastplanned"],
          [Rn(u("past forecast")), "var(--frepple-color-forecast-past, #FF7B00)", "forecasttotal"],
          [Rn(u("backlog")), "var(--frepple-color-backlog, #090808)", "backlog"]
        ];
        let ve = 0;
        for (const ce of Jt)
          !(ce[2] in st) && !(ce[2] + "value" in st) || (qt.append("rect").attr("x", ct + 82).attr("width", 18).attr("height", 18).style("fill", ce[1]).attr("transform", "translate(0," + (ve * 20 + 10) + ")"), qt.append("text").attr("x", ct + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(ce[0]).attr("transform", "translate(0," + (ve * 20 + 10) + ")"), ve += 1);
      }
    });
  }
  function tt(S, L) {
    F = S || null, L && _t(L, S);
  }
  function Rt(S) {
    S && _t(S, F);
  }
  function Ot(S) {
    try {
      _n(S || F);
    } catch {
    }
    F = null;
  }
  return {
    init: Lt,
    crosses: K,
    mount: tt,
    update: Rt,
    destroy: Ot,
    installGlobals() {
      window.assureVisible = wt, window.getDirtyData = Bt, window.onChange = Q, window.saveData = X;
    }
  };
}
function Rn(g) {
  return g && g.charAt(0).toUpperCase() + g.slice(1);
}
const Fd = {
  buffer: (g) => zd(g),
  resource: (g) => Nd(g),
  demand: (g) => Td(g),
  demand_forecast: (g) => Rd(g),
  operation: (g) => Od(g),
  purchase_order_summary: (g) => hl({ ...g, kind: "purchase" }),
  distribution_order_summary: (g) => hl({ ...g, kind: "distribution" }),
  forecast: (g) => Pd(g)
};
function Ld(g, u) {
  const M = Fd[g];
  return M ? M(u) : null;
}
const Dd = { class: "row mt-3" }, qd = { class: "col" }, Bd = { style: { position: "relative" } }, Id = {
  key: 0,
  id: "filterform"
}, jd = { class: "input-group d-inline-flex w-auto" }, Ud = ["placeholder"], Hd = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, Gd = ["innerHTML"], Yd = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, Wd = { class: "col-auto d-flex ms-auto" }, Vd = { key: 0 }, Qd = ["href"], Xd = { class: "row" }, Zd = {
  id: "save_undo",
  class: "col-auto"
}, Kd = { class: "d-inline-block" }, Jd = ["innerHTML"], tp = { class: "d-inline-block" }, ep = ["innerHTML"], np = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, rp = {
  key: 0,
  class: "btn-group",
  role: "group"
}, ip = {
  __name: "FrepplePivotGrid",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" },
    rendererFactory: { type: Function, default: null }
  },
  setup(g) {
    const u = g, M = Jn(), z = kf(), D = xe(null), E = xe(null), T = se(() => u.meta.report || {}), F = se(() => u.meta.permissions || {}), B = se(() => Zt(u.meta.post_title || u.meta.title || "")), P = se(() => u.meta.help_url), Y = se(() => u.meta.mode || "table"), vt = se(() => Array.isArray(u.meta.args) && u.meta.args.length > 0);
    let kt = null, Lt = null;
    const xt = se(() => {
      const rt = u.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(rt).sort().map(
        (ft) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${ft}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${Zt(Ft("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function St() {
      const rt = u.search && u.search.length > 0;
      return u.origin + (rt ? u.search + "&format=json" : "?format=json");
    }
    function wt(rt, ct) {
      return !rt || !rt.trim() ? ct : new Function("return [" + rt + "];")();
    }
    function Bt(rt, ct) {
      return !rt || !rt.trim() ? ct : new Function("return (" + rt + ");")();
    }
    function Q() {
      const rt = wt(u.meta.colmodel, []), ct = u.meta.preferences || {};
      if (Y.value === "graph")
        return [
          ...rt,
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
        ...rt,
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
          formatter: (Pt, It, Vt) => kt.crosses(Pt, It, Vt),
          search: !1,
          title: !1,
          headerTitle: st.header
        });
      return ft;
    }
    function X() {
      var It;
      window.reportkey = u.meta.reportkey, xl(u.meta), window.initialfilter = u.meta.filters || void 0, window.default_sort = u.meta.default_sort || "", window.currency = "";
      const rt = Bt(
        u.meta.cross_list ? "[" + u.meta.cross_list + "]" : "",
        []
      ), ct = Bt(u.meta.cross_idx, []), ft = u.meta.timebuckets || [];
      window.cross = rt, window.cross_idx = ct, window.timebuckets = ft, Oo({ timebuckets: ft, formatNumber: (It = window.grid) == null ? void 0 : It.formatNumber });
      const st = {
        prefix: M.prefix,
        t: Ft,
        dateStyleWithHours: !!u.meta.date_style_with_hours,
        store: M,
        extra: u.meta.extra || {},
        d3: be,
        graph: mn
      }, Pt = u.rendererFactory || ((Vt) => Ld(u.meta.renderer, Vt));
      kt = yl(Pt, st), kt && (kt.init(rt, ct, ft), typeof kt.installGlobals == "function" && kt.installGlobals());
    }
    function K() {
      const rt = window.jQuery, ct = T.value.editable && F.value.haschangeperm, ft = vt.value || Y.value === "graph", st = {
        url: St(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        colModel: Q(),
        rowNum: u.meta.pagesize,
        rowList: [
          `${u.meta.pagesize}:${u.meta.pagesize}`,
          `${5 * u.meta.pagesize}:${5 * u.meta.pagesize}`,
          `${10 * u.meta.pagesize}:${10 * u.meta.pagesize}`,
          `9999999:${Ft("All")}`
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
          if (rt("#tooltip").css("display", "none"), window.bootstrap && window.bootstrap.Tooltip) {
            if (window.pivotTooltipList && window.pivotTooltipList.length)
              for (const It of window.pivotTooltipList)
                It && typeof It.dispose == "function" && It.dispose();
            window.pivotTooltipList = [];
            const Pt = document.querySelectorAll('#grid .fa-warning[data-bs-toggle="tooltip"]');
            window.pivotTooltipList = [...Pt].map(
              (It) => window.bootstrap.Tooltip.getOrCreateInstance(It, {
                container: "body",
                trigger: "hover",
                placement: It.getAttribute("data-bs-placement") || "left",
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
        shrinkToFit: Y.value !== "table",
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
          rt("#load_grid").show(), Pt.status === 200 ? (rt("#curerror").html(Ft("Warning: no data found")), rt("#grid").clearGridData()) : rt("#curerror").html(Ft("Error") + ":&nbsp;" + Pt.status + "&nbsp;" + Pt.statusText);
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
        height: T.value.height ? T.value.height : Math.max(150, rt(window).height() - rt("#grid").offset().top - T.value.heightmargin)
      };
      ct ? (st.cellsubmit = "clientArray", st.editurl = u.origin, st.beforeSaveCell = window.upload.select) : (st.onSelectRow = function() {
        rt(this).resetSelection();
      }, st.formatCell = function(Pt, It, Vt, Dt, et) {
        return window.editrow = Dt, window.editcol = et, Vt;
      }), u.meta.filters && (st.postData = { filters: JSON.stringify(u.meta.filters) }, st.search = !0), ft && kt && (st.loadComplete = (Pt) => {
        try {
          Lo(kt, D.value, Pt);
        } catch (It) {
          console.error("Failed to draw pivot graphs", It);
        }
      }), rt("#grid").jqGrid(st), Y.value === "table" && rt("#grid").jqGrid("setFrozenColumns"), u.meta.filters && window.grid.getFilterGroup(rt("#grid"), u.meta.filters, !0, rt("#curfilter")), ct && rt("th").bindFirst("click", window.upload.validateSort);
    }
    function _t(rt) {
      u.search && u.search.length;
      const ct = (u.search || "").replace(/[?&]mode=(table|graph)/, ""), ft = `${ct}${ct.length ? "&" : "?"}mode=${rt}`;
      z.push(z.currentRoute.value.path + ft);
    }
    function tt() {
      window.upload.save();
    }
    function Rt() {
      window.upload.undo();
    }
    function Ot() {
      window.grid.showBucket();
    }
    function S() {
      window.grid.showExport(!1, u.meta.scenario_permissions);
    }
    function L() {
      window.grid.showCustomize(!0);
    }
    function V() {
      window.import_show("", void 0, !0);
    }
    function G() {
      window.grid.resetFilter();
    }
    function bt() {
      window.grid.showFilter();
    }
    function At(rt) {
      window.grid.showFieldList(rt.target);
    }
    function jt(rt) {
      window.grid.keyDownSearch(rt);
    }
    Po(async () => {
      if (await yr(), X(), vt.value && Ct(), K(), T.value.height) {
        const rt = window.jQuery;
        rt("#grid").gridResize({
          handles: "s",
          minHeight: T.value.height,
          resize: () => {
            clearTimeout(Lt), Lt = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", Yt);
    });
    function Ct() {
      var st, Pt;
      const rt = window.jQuery, ct = E.value || (((Pt = (st = D.value) == null ? void 0 : st.querySelector) == null ? void 0 : Pt.call(st, "#graph")) ?? document.getElementById("graph"));
      if (!ct) return;
      const ft = rt(window).height();
      rt(ct).width(rt(window).width() - 60).height(ft > 800 || ft < 550 ? Y.value === "graph" ? 360 : 400 : ft - 450);
    }
    function Yt() {
      const rt = window.jQuery;
      (vt.value || Y.value === "graph") && rt("#grid").jqGrid("getGridParam", "width") !== rt("#content-main").width() && (Ct(), clearTimeout(Lt), Lt = setTimeout(() => rt("#grid").trigger("reloadGrid"), 200)), rt("#grid").setGridWidth(rt("#content-main").width());
    }
    return xi(() => {
      const rt = window.jQuery;
      if (window.removeEventListener("resize", Yt), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const ct of window.pivotTooltipList)
          ct && typeof ct.dispose == "function" && ct.dispose();
        window.pivotTooltipList = [];
      }
      try {
        Do(kt, D.value);
      } catch {
      }
      kt = null, Oo();
      try {
        rt("#grid").data("jqGrid") && rt("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (rt, ct) => {
      const ft = gl("tooltip");
      return Ut(), Gt("div", {
        ref_key: "rootEl",
        ref: D
      }, [
        ut("div", Dd, [
          ut("div", qd, [
            ut("h1", Bd, [
              me(oe(B.value), 1),
              ut("small", null, [
                ct[5] || (ct[5] = me("  ", -1)),
                T.value.filterable && !vt.value ? (Ut(), Gt("span", Id, [
                  ct[3] || (ct[3] = ut("span", { id: "curfilter" }, null, -1)),
                  ct[4] || (ct[4] = me("   ", -1)),
                  ut("div", jd, [
                    ut("input", {
                      id: "addsearch",
                      class: "form-control",
                      placeholder: at(Ft)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: At,
                      onKeydown: jt
                    }, null, 40, Ud),
                    ee((Ut(), Gt("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: bt
                    }, [...ct[2] || (ct[2] = [
                      ut("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [ft, at(Ft)("Filter editor")]
                    ]),
                    ee((Ut(), Gt("span", Hd, [
                      ut("span", { innerHTML: xt.value }, null, 8, Gd)
                    ])), [
                      [ft, at(Zt)(at(Ft)("Bookmark your favorite report configurations"))]
                    ])
                  ]),
                  ee((Ut(), Gt("div", Yd, [
                    ut("div", null, [
                      ut("i", {
                        id: "resetfilter",
                        onClick: G,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [ft, at(Zt)(at(Ft)("clear filters"))]
                  ])
                ])) : pe("", !0),
                ct[6] || (ct[6] = me("   ", -1)),
                ct[7] || (ct[7] = ut("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          ut("div", Wd, [
            P.value ? (Ut(), Gt("h1", Vd, [
              ee((Ut(), Gt("a", {
                class: "ms-1",
                href: "/static/doc/" + P.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...ct[8] || (ct[8] = [
                ut("span", { class: "fa fa-question" }, null, -1)
              ])], 8, Qd)), [
                [ft, at(Zt)(at(Ft)("help"))]
              ])
            ])) : pe("", !0)
          ])
        ]),
        ut("div", Xd, [
          ut("div", Zd, [
            !g.meta.is_popup && T.value.editable && F.value.haschangeperm ? (Ut(), Gt(hn, { key: 0 }, [
              ee((Ut(), Gt("span", Kd, [
                ut("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: tt,
                  innerHTML: at(Zt)(at(Ft)("Save"))
                }, null, 8, Jd)
              ])), [
                [ft, at(Zt)(at(Ft)("save changes"))]
              ]),
              ee((Ut(), Gt("span", tp, [
                ut("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: Rt,
                  innerHTML: at(Zt)(at(Ft)("Undo"))
                }, null, 8, ep)
              ])), [
                [ft, at(Zt)(at(Ft)("undo changes"))]
              ])
            ], 64)) : pe("", !0)
          ]),
          ut("div", np, [
            T.value.hasTimeBuckets && !vt.value ? (Ut(), Gt("div", rp, [
              ee((Ut(), Gt("button", {
                "data-bs-placement": "top",
                class: il(["btn", "btn-sm", "btn-primary", Y.value === "table" ? "active" : ""]),
                type: "button",
                id: "gridmode",
                name: "mode",
                onClick: ct[0] || (ct[0] = (st) => _t("table"))
              }, [...ct[9] || (ct[9] = [
                ut("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [ft, at(Zt)(at(Ft)("display table"))]
              ]),
              ee((Ut(), Gt("button", {
                "data-bs-placement": "top",
                class: il(["btn", "btn-sm", "btn-primary", Y.value === "graph" ? "active" : ""]),
                type: "button",
                id: "graphmode",
                name: "mode",
                onClick: ct[1] || (ct[1] = (st) => _t("graph"))
              }, [...ct[10] || (ct[10] = [
                ut("span", {
                  class: "fa fa-picture-o fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [ft, at(Zt)(at(Ft)("display graph"))]
              ])
            ])) : pe("", !0),
            T.value.hasTimeBuckets ? ee((Ut(), Gt("button", {
              key: 1,
              class: "btn btn-sm btn-primary",
              onClick: Ot,
              "data-bs-placement": "top"
            }, [...ct[11] || (ct[11] = [
              ut("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [ft, at(Zt)(at(Ft)("set time horizon"))]
            ]) : pe("", !0),
            T.value.editable && F.value.haschangeperm ? ee((Ut(), Gt("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary",
              onClick: V,
              "data-bs-placement": "top"
            }, [...ct[12] || (ct[12] = [
              ut("span", {
                id: "csvimport",
                class: "fa fa-arrow-up"
              }, null, -1)
            ])])), [
              [ft, at(Zt)(at(Ft)("Import CSV or Excel file"))]
            ]) : pe("", !0),
            ee((Ut(), Gt("button", {
              class: "btn btn-sm btn-primary",
              onClick: S,
              "data-bs-placement": "top"
            }, [...ct[13] || (ct[13] = [
              ut("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [ft, at(Zt)(at(Ft)("export as CSV or Excel file"))]
            ]),
            ee((Ut(), Gt("button", {
              class: "btn btn-sm btn-primary",
              onClick: L,
              "data-bs-placement": "top"
            }, [...ct[14] || (ct[14] = [
              ut("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [ft, at(Zt)(at(Ft)("customize"))]
            ])
          ])
        ]),
        vt.value ? (Ut(), Gt("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: E,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : pe("", !0),
        ct[15] || (ct[15] = xf('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ], 512);
    };
  }
}, op = {
  key: 0,
  class: "alert alert-warning m-2",
  role: "alert"
}, Yp = {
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
  setup(g, { expose: u, emit: M }) {
    const z = g, D = M, { el: E, renderer: T, error: F, mount: B, update: P, remount: Y } = Of({
      factory: (vt) => z.factory(vt),
      rendererOptions: () => z.rendererOptions,
      data: () => z.data,
      mountArgs: () => z.mountArgs,
      autoResize: z.autoResize,
      onMount: (vt) => {
        D("mounted", vt), D("ready", vt);
      },
      onUpdate: (vt) => D("updated", vt)
    });
    return Kn(F, (vt) => {
      vt && D("error", vt);
    }), u({ el: E, renderer: T, mount: B, update: P, remount: Y }), (vt, kt) => (Ut(), Gt("div", {
      ref_key: "el",
      ref: E,
      class: "d3-chart",
      style: vl(g.style)
    }, [
      _l(vt.$slots, "default"),
      at(F) ? (Ut(), Gt("div", op, oe(at(Ft)("Chart could not be rendered.")), 1)) : pe("", !0)
    ], 4));
  }
}, ap = {
  id: "timebuckets",
  class: "modal fade",
  role: "dialog",
  tabindex: "-1"
}, sp = { class: "modal-dialog" }, lp = {
  class: "modal-content",
  style: { width: "500px" }
}, up = { class: "modal-header" }, cp = { class: "modal-title" }, fp = ["aria-label"], dp = { class: "modal-body" }, pp = {
  class: "row",
  style: { "padding-bottom": "15px" }
}, hp = { class: "col" }, gp = {
  class: "dropdown",
  style: { display: "inline" }
}, mp = {
  class: "form-control d-inline w-auto dropdown-toggle",
  type: "button",
  id: "horizonbuckets1",
  "data-bs-toggle": "dropdown",
  "aria-haspopup": "true",
  "aria-expanded": "true"
}, _p = {
  class: "dropdown-menu",
  id: "horizonbucketsul"
}, vp = ["onClick"], yp = { class: "row mb-3" }, wp = { class: "col" }, bp = ["checked"], xp = { class: "row" }, Mp = { class: "col" }, kp = ["checked"], Sp = {
  class: "dropdown",
  style: { display: "inline" }
}, Cp = {
  style: { "padding-left": "6px", "padding-right": "6px" },
  class: "form-control w-auto d-inline dropdown-toggle",
  type: "button",
  id: "horizonunit1",
  "data-bs-toggle": "dropdown",
  "aria-haspopup": "true",
  "aria-expanded": "false"
}, $p = {
  class: "dropdown-menu",
  id: "horizonunitul",
  style: { top: "auto" }
}, Ep = { class: "modal-footer justify-content-between" }, Ap = {
  type: "button",
  class: "btn btn-secondary",
  "data-bs-dismiss": "modal"
}, Wp = {
  __name: "TimeBucketsModal",
  setup(g) {
    const u = Jn(), { horizon: M } = bf(u), z = se(() => M.value.buckets || []), D = xe(M.value.user.horizonbuckets || ""), E = xe(M.value.user.horizonstart || ""), T = xe(M.value.user.horizonend || ""), F = xe(!!M.value.user.horizontype), B = xe(M.value.user.horizonbefore || 0), P = xe(M.value.user.horizonlength || 12), Y = xe(M.value.user.horizonunit || "day"), vt = se(() => Y.value === "week" ? Ft("weeks") : Y.value === "month" ? Ft("months") : Ft("days"));
    Kn(
      () => M.value.user,
      (Lt) => {
        Lt && (D.value = Lt.horizonbuckets || D.value, E.value = Lt.horizonstart || E.value, T.value = Lt.horizonend || T.value, F.value = !!Lt.horizontype, B.value = Lt.horizonbefore ?? B.value, P.value = Lt.horizonlength ?? P.value, Y.value = Lt.horizonunit || Y.value);
      }
    );
    async function kt() {
      try {
        await u.saveHorizon({
          horizonbuckets: D.value,
          horizonstart: E.value || "",
          horizonend: T.value || "",
          horizontype: F.value ? "1" : "0",
          horizonbefore: String(B.value ?? 0),
          horizonlength: String(P.value ?? 1),
          horizonunit: Y.value
        });
      } catch (Lt) {
        console.error("Failed to save the time horizon", Lt);
      }
      window.location.reload();
    }
    return (Lt, xt) => (Ut(), Gt("div", ap, [
      ut("div", sp, [
        ut("div", lp, [
          ut("div", up, [
            ut("h5", cp, oe(at(Zt)(at(Ft)("time buckets"))), 1),
            ut("button", {
              type: "button",
              class: "btn-close",
              "data-bs-dismiss": "modal",
              "aria-label": at(Ft)("Close")
            }, null, 8, fp)
          ]),
          ut("div", dp, [
            ut("div", pp, [
              ut("div", hp, [
                me(oe(at(Zt)(at(Ft)("bucket size"))) + "   ", 1),
                ut("div", gp, [
                  ut("button", mp, [
                    me(oe(D.value) + "  ", 1),
                    xt[9] || (xt[9] = ut("span", { class: "caret" }, null, -1))
                  ]),
                  ut("ul", _p, [
                    (Ut(!0), Gt(hn, null, ml(z.value, (St) => (Ut(), Gt("li", { key: St }, [
                      ut("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: On((wt) => D.value = St, ["prevent"])
                      }, oe(at(Ft)(St)), 9, vp)
                    ]))), 128))
                  ])
                ])
              ])
            ]),
            ut("div", yp, [
              ut("div", wp, [
                ut("input", {
                  type: "radio",
                  class: "ms-0 form-check-input align-text-bottom",
                  name: "horizontype",
                  value: "0",
                  checked: !F.value,
                  onChange: xt[0] || (xt[0] = (St) => F.value = !1)
                }, null, 40, bp),
                me("   " + oe(at(Zt)(at(Ft)("from"))) + "  ", 1),
                ee(ut("input", {
                  name: "horizonstart",
                  type: "date",
                  class: "form-control w-auto d-inline",
                  "onUpdate:modelValue": xt[1] || (xt[1] = (St) => E.value = St)
                }, null, 512), [
                  [yi, E.value]
                ]),
                me("  " + oe(at(Ft)("till")) + "  ", 1),
                ee(ut("input", {
                  name: "horizonend",
                  type: "date",
                  class: "form-control w-auto d-inline",
                  "onUpdate:modelValue": xt[2] || (xt[2] = (St) => T.value = St)
                }, null, 512), [
                  [yi, T.value]
                ])
              ])
            ]),
            ut("div", xp, [
              ut("div", Mp, [
                ut("input", {
                  type: "radio",
                  class: "ms-0 form-check-input align-text-bottom",
                  name: "horizontype",
                  value: "1",
                  checked: F.value,
                  onChange: xt[3] || (xt[3] = (St) => F.value = !0)
                }, null, 40, kp),
                me("   " + oe(at(Zt)(at(Ft)("from"))) + " ", 1),
                ee(ut("input", {
                  style: { width: "4.5em" },
                  name: "horizonbefore",
                  type: "number",
                  class: "form-control d-inline arrows ps-2 pe-2",
                  min: "0",
                  max: "99",
                  "onUpdate:modelValue": xt[4] || (xt[4] = (St) => B.value = St)
                }, null, 512), [
                  [
                    yi,
                    B.value,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                me("  " + oe(at(Ft)("before till")) + " ", 1),
                ee(ut("input", {
                  style: { width: "4.5em" },
                  name: "horizonlength",
                  type: "number",
                  class: "form-control d-inline arrows ps-2 pe-2",
                  min: "1",
                  max: "99",
                  "onUpdate:modelValue": xt[5] || (xt[5] = (St) => P.value = St)
                }, null, 512), [
                  [
                    yi,
                    P.value,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                xt[10] || (xt[10] = me("  ", -1)),
                ut("div", Sp, [
                  ut("button", Cp, oe(vt.value), 1),
                  ut("ul", $p, [
                    ut("li", null, [
                      ut("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: xt[6] || (xt[6] = On((St) => Y.value = "day", ["prevent"]))
                      }, oe(at(Ft)("days")), 1)
                    ]),
                    ut("li", null, [
                      ut("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: xt[7] || (xt[7] = On((St) => Y.value = "week", ["prevent"]))
                      }, oe(at(Ft)("weeks")), 1)
                    ]),
                    ut("li", null, [
                      ut("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: xt[8] || (xt[8] = On((St) => Y.value = "month", ["prevent"]))
                      }, oe(at(Ft)("months")), 1)
                    ])
                  ])
                ]),
                me("  " + oe(at(Ft)("after current date")), 1)
              ])
            ])
          ]),
          ut("div", Ep, [
            ut("button", Ap, oe(at(Zt)(at(Ft)("Cancel"))), 1),
            ut("button", {
              type: "button",
              class: "btn btn-primary",
              onClick: kt
            }, oe(at(Ft)("OK")), 1)
          ])
        ])
      ])
    ]));
  }
}, zp = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, Np = ["href"], Sl = {
  __name: "NotFound",
  setup(g) {
    const u = Jn(), M = se(() => u.base);
    return (z, D) => (Ut(), Gt("div", zp, [
      me(oe(at(Ft)("Page not found:")) + " " + oe(z.$route.path) + ". ", 1),
      ut("a", {
        href: M.value + "/",
        class: "text-decoration-underline ms-2"
      }, oe(at(Ft)("Back to dashboard")), 9, Np)
    ]));
  }
}, Tp = {
  key: 0,
  class: "text-center mt-5"
}, Rp = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Vp = {
  __name: "GridReportView",
  setup(g) {
    const { meta: u, loading: M, error: z, isNotFound: D, reload: E, origin: T, search: F } = bl(["grid", "pegging"]);
    return (B, P) => (Ut(), Gt("div", null, [
      at(M) ? (Ut(), Gt("div", Tp, [...P[1] || (P[1] = [
        ut("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : at(D) ? (Ut(), bi(Sl, { key: 1 })) : at(z) ? (Ut(), Gt("div", Rp, [
        me(oe(at(Ft)("Failed to load this report.")) + " ", 1),
        ut("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: P[0] || (P[0] = On((...Y) => at(E) && at(E)(...Y), ["prevent"]))
        }, oe(at(Ft)("Retry")), 1)
      ])) : at(u) ? (Ut(), bi(Ad, {
        key: 3,
        meta: at(u),
        origin: at(T),
        search: at(F)
      }, null, 8, ["meta", "origin", "search"])) : pe("", !0)
    ]));
  }
}, Op = {
  key: 0,
  class: "text-center mt-5"
}, Pp = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Qp = {
  __name: "PivotReportView",
  setup(g) {
    const { meta: u, loading: M, error: z, isNotFound: D, reload: E, origin: T, search: F } = bl(["pivot"]);
    return (B, P) => (Ut(), Gt("div", null, [
      at(M) ? (Ut(), Gt("div", Op, [...P[1] || (P[1] = [
        ut("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : at(D) ? (Ut(), bi(Sl, { key: 1 })) : at(z) ? (Ut(), Gt("div", Pp, [
        me(oe(at(Ft)("Failed to load this report.")) + " ", 1),
        ut("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: P[0] || (P[0] = On((...Y) => at(E) && at(E)(...Y), ["prevent"]))
        }, oe(at(Ft)("Retry")), 1)
      ])) : at(u) ? (Ut(), bi(ip, {
        key: 3,
        meta: at(u),
        origin: at(T),
        search: at(F)
      }, null, 8, ["meta", "origin", "search"])) : pe("", !0)
    ]));
  }
};
export {
  Yp as D3Chart,
  Ad as FreppleGrid,
  ip as FrepplePivotGrid,
  Vp as GridReportView,
  Sl as NotFound,
  Bp as OP_MOUNT,
  Ip as OP_MOUNTED,
  jp as OP_UNMOUNT,
  Up as OP_UNMOUNTED,
  Qp as PivotReportView,
  al as THEME_BOOTSTRAP_ID,
  sl as THEME_FONTS_ID,
  Wp as TimeBucketsModal,
  gn as apiFetch,
  ol as apiGet,
  $f as apiPost,
  ul as applyTheme,
  Zt as capfirst,
  _n as clearScopedSvgs,
  be as d3,
  Ff as fetchReportPreferences,
  Sf as getCsrfToken,
  mn as graph,
  qp as interpolate,
  er as measureSingle,
  Pn as measureWidth,
  xl as publishPreferences,
  Hp as requestWidget,
  tr as resolveSingleElement,
  nr as resolveTargets,
  Ft as t,
  Of as useD3Chart,
  Pf as useReportMeta,
  bl as useReportScreen,
  Jn as useSpaStore,
  Gp as useWidgetSnippet
};
