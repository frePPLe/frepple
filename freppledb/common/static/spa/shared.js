import { defineStore as wf, storeToRefs as bf } from "pinia";
import { shallowRef as Pi, onMounted as Yo, nextTick as Tr, watch as cr, toValue as Ri, onBeforeUnmount as Li, ref as Te, computed as me, resolveDirective as wl, openBlock as Qt, createElementBlock as Kt, createElementVNode as ut, createTextVNode as Se, toDisplayString as he, unref as at, withDirectives as ue, createCommentVNode as be, Fragment as Cn, renderList as bl, withModifiers as Wn, renderSlot as xl, normalizeStyle as Ml, normalizeClass as ul, createStaticVNode as xf, vModelText as Oi, createBlock as Fi } from "vue";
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
async function $n(g, u = {}, M = null) {
  const L = (M && M.prefix || "") + g, C = (u.method || "GET").toUpperCase(), N = { "X-Requested-With": "XMLHttpRequest", ...u.headers || {} };
  u.body && !N["Content-Type"] && typeof u.body == "string" && (N["Content-Type"] = "application/json"), C !== "GET" && C !== "HEAD" && C !== "OPTIONS" && (N["X-CSRFToken"] = Sf());
  const P = await fetch(L, {
    credentials: "same-origin",
    ...u,
    method: C,
    headers: N
  });
  if (P.status === 401)
    throw window.location.href = Cf(), new Error("Session expired");
  if (!P.ok) {
    const R = await P.text().catch(() => ""), G = new Error(`Request failed (${P.status})`);
    throw G.status = P.status, G.detail = R, G;
  }
  return (P.headers.get("content-type") || "").includes("application/json") ? P.json() : P.text();
}
function cl(g, u = null, M = {}) {
  return $n(g, { ...M, method: "GET" }, u);
}
function $f(g, u, M = null, $ = {}) {
  return $n(
    g,
    {
      ...$,
      method: "POST",
      body: typeof u == "string" ? u : JSON.stringify(u)
    },
    M
  );
}
const fl = "spa-theme-bootstrap", dl = "spa-theme-fonts";
function pl(g) {
  return `/static/${g.replace(/^\/+/, "")}`;
}
function hl(g) {
  if (!g || typeof document > "u") return;
  let u = document.getElementById(fl);
  u || (u = document.createElement("link"), u.id = fl, u.rel = "stylesheet", document.head.appendChild(u)), u.href = pl(`css/${g}/bootstrap.min.css`);
  let M = document.getElementById(dl);
  M || (M = document.createElement("link"), M.id = dl, M.rel = "stylesheet", document.head.appendChild(M)), M.href = pl(`css/${g}/fonts.css`);
}
const Ef = 10;
function zf() {
  const g = window.__SPA__ && window.__SPA__.breadcrumbs || [];
  return Array.isArray(g) ? g : [];
}
const fr = wf("spa", {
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
    breadcrumbs: zf(),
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
      this.prefix = g.prefix || "", this.database = g.database || "default", this.user = g.user || {}, this.scenario = g.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...g.ui || {} }, this.menu = g.menu || [], this.menuVersion = g.menu_version || 0, this.webservice = g.webservice || this.webservice, this.horizon = g.horizon || this.horizon, this.unreadMessages = g.unread_messages || 0, this.messages = g.messages || [], hl(this.ui.theme);
    },
    async load() {
      this.loading = !0, this.error = null;
      try {
        const g = await $n("/spa/api/bootstrap/", {}, this);
        return this.apply(g), this.loaded = !0, g;
      } catch (g) {
        throw this.error = g, g;
      } finally {
        this.loading = !1;
      }
    },
    async refreshMenu() {
      try {
        const g = await $n("/spa/api/bootstrap/", {}, this);
        this.menu = g.menu || this.menu, this.menuVersion = g.menu_version || this.menuVersion, this.unreadMessages = g.unread_messages ?? this.unreadMessages;
      } catch (g) {
        console.warn("Failed to refresh the navigation menu", g);
      }
    },
    async refreshUnread() {
      try {
        const g = await $n("/inbox/", {}, this);
        g && typeof g.unread == "number" && (this.unreadMessages = g.unread);
      } catch {
      }
    },
    setTheme(g) {
      this.ui = { ...this.ui, theme: g }, hl(g);
    },
    pushCrumb(g, u) {
      if (!g) return;
      const M = g.charAt(0).toUpperCase() + g.slice(1), $ = this.breadcrumbs.slice(), L = $.findIndex((C) => C.title.toLowerCase() === M.toLowerCase());
      if (L !== -1)
        $.splice(L, 1), $.push({ title: M, url: u });
      else
        for ($.push({ title: M, url: u }); $.length > Ef; ) $.shift();
      this.breadcrumbs = $;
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
      await $n(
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
function Dt(g) {
  return g ? typeof window < "u" && typeof window.gettext == "function" ? window.gettext(g) : g : "";
}
function Dp(g, u) {
  return typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(g, u) : g;
}
function ie(g) {
  return g ? g.charAt(0).toUpperCase() + g.slice(1) : "";
}
const Bp = "operationplan:mount-request", Ip = "operationplan:mounted", jp = "operationplan:unmount-request", Hp = "operationplan:unmounted";
function Up(g, u, M = {}, $ = 8e3) {
  return new Promise((L, C) => {
    const N = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let P = null;
    function q(R) {
      const G = R && R.detail ? R.detail : {};
      G.requestId === N && (P && clearTimeout(P), document.removeEventListener(u, q), G.ok ? L(G) : C(new Error(G.error || `operationplan widget ${g} failed`)));
    }
    document.addEventListener(u, q), P = setTimeout(() => {
      document.removeEventListener(u, q), C(new Error(`operationplan widget ${g} timed out`));
    }, $), document.dispatchEvent(new CustomEvent(g, { detail: { ...M, requestId: N } }));
  });
}
function Af(g) {
  return g && g.__esModule && Object.prototype.hasOwnProperty.call(g, "default") ? g.default : g;
}
var Uo = { exports: {} }, gl;
function Nf() {
  return gl || (gl = 1, (function(g) {
    (function() {
      var u = {
        version: "3.5.17"
      }, M = [].slice, $ = function(t) {
        return M.call(t);
      }, L = this.document;
      function C(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function N(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (L)
        try {
          $(L.documentElement.childNodes)[0].nodeType;
        } catch {
          $ = function(e) {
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
          var P = this.Element.prototype, q = P.setAttribute, R = P.setAttributeNS, G = this.CSSStyleDeclaration.prototype, vt = G.setProperty;
          P.setAttribute = function(e, n) {
            q.call(this, e, n + "");
          }, P.setAttributeNS = function(e, n, r) {
            R.call(this, e, n, r + "");
          }, G.setProperty = function(e, n, r) {
            vt.call(this, e, n + "", r);
          };
        }
      u.ascending = bt;
      function bt(t, e) {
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
      function Bt(t) {
        return t === null ? NaN : +t;
      }
      function Mt(t) {
        return !isNaN(t);
      }
      u.sum = function(t, e) {
        var n = 0, r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) Mt(i = +t[o]) && (n += i);
        else
          for (; ++o < r; ) Mt(i = +e.call(t, t[o], o)) && (n += i);
        return n;
      }, u.mean = function(t, e) {
        var n = 0, r = t.length, i, o = -1, s = r;
        if (arguments.length === 1)
          for (; ++o < r; ) Mt(i = Bt(t[o])) ? n += i : --s;
        else
          for (; ++o < r; ) Mt(i = Bt(e.call(t, t[o], o))) ? n += i : --s;
        if (s) return n / s;
      }, u.quantile = function(t, e) {
        var n = (t.length - 1) * e + 1, r = Math.floor(n), i = +t[r - 1], o = n - r;
        return o ? i + o * (t[r] - i) : i;
      }, u.median = function(t, e) {
        var n = [], r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) Mt(i = Bt(t[o])) && n.push(i);
        else
          for (; ++o < r; ) Mt(i = Bt(e.call(t, t[o], o))) && n.push(i);
        if (n.length) return u.quantile(n.sort(bt), 0.5);
      }, u.variance = function(t, e) {
        var n = t.length, r = 0, i, o, s = 0, a = -1, l = 0;
        if (arguments.length === 1)
          for (; ++a < n; )
            Mt(i = Bt(t[a])) && (o = i - r, r += o / ++l, s += o * (i - r));
        else
          for (; ++a < n; )
            Mt(i = Bt(e.call(t, t[a], a))) && (o = i - r, r += o / ++l, s += o * (i - r));
        if (l > 1) return s / (l - 1);
      }, u.deviation = function() {
        var t = u.variance.apply(this, arguments);
        return t && Math.sqrt(t);
      };
      function Et(t) {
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
      var xt = Et(bt);
      u.bisectLeft = xt.left, u.bisect = u.bisectRight = xt.right, u.bisector = function(t) {
        return Et(t.length === 1 ? function(e, n) {
          return bt(t(e), n);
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
        for (var e = -1, n = u.min(t, Yt), r = new Array(n); ++e < n; )
          for (var i = -1, o, s = r[e] = new Array(o); ++i < o; )
            s[i] = t[i][e];
        return r;
      };
      function Yt(t) {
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
      var W = Math.abs;
      u.range = function(t, e, n) {
        if (arguments.length < 3 && (n = 1, arguments.length < 2 && (e = t, t = 0)), (e - t) / n === 1 / 0) throw new Error("infinite range");
        var r = [], i = V(W(n)), o = -1, s;
        if (t *= i, e *= i, n *= i, n < 0) for (; (s = t + n * ++o) > e; ) r.push(s / i);
        else for (; (s = t + n * ++o) < e; ) r.push(s / i);
        return r;
      };
      function V(t) {
        for (var e = 1; t * e % 1; ) e *= 10;
        return e;
      }
      function J(t, e) {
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
      var ot = "__proto__", Nt = "\0";
      J(yt, {
        has: O,
        get: function(t) {
          return this._[Lt(t)];
        },
        set: function(t, e) {
          return this._[Lt(t)] = e;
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
        empty: zt,
        forEach: function(t) {
          for (var e in this._) t.call(this, k(e), this._[e]);
        }
      });
      function Lt(t) {
        return (t += "") === ot || t[0] === Nt ? Nt + t : t;
      }
      function k(t) {
        return (t += "")[0] === Nt ? t.slice(1) : t;
      }
      function O(t) {
        return Lt(t) in this._;
      }
      function U(t) {
        return (t = Lt(t)) in this._ && delete this._[t];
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
      function zt() {
        for (var t in this._) return !1;
        return !0;
      }
      u.nest = function() {
        var t = {}, e = [], n = [], r, i;
        function o(a, l, c) {
          if (c >= e.length) return i ? i.call(t, l) : r ? l.sort(r) : l;
          for (var f = -1, d = l.length, p = e[c++], _, b, h, m = new yt(), v; ++f < d; )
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
        var e = new Gt();
        if (t) for (var n = 0, r = t.length; n < r; ++n) e.add(t[n]);
        return e;
      };
      function Gt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      J(Gt, {
        has: O,
        add: function(t) {
          return this._[Lt(t += "")] = !0, t;
        },
        remove: U,
        values: j,
        size: pt,
        empty: zt,
        forEach: function(t) {
          for (var e in this._) t.call(this, k(e));
        }
      }), u.behavior = {};
      function $t(t) {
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
        for (var t = new st(), e = -1, n = arguments.length; ++e < n; ) t[arguments[e]] = jt(t);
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
      function jt(t) {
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
      function Wt() {
        u.event.preventDefault();
      }
      function te() {
        for (var t = u.event, e; e = t.sourceEvent; ) t = e;
        return t;
      }
      function It(t) {
        for (var e = new st(), n = 0, r = arguments.length; ++n < r; ) e[arguments[n]] = jt(e);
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
        return t.replace(nt, "\\$&");
      };
      var nt = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, mt = {}.__proto__ ? function(t, e) {
        t.__proto__ = e;
      } : function(t, e) {
        for (var n in e) t[n] = e[n];
      };
      function ht(t) {
        return mt(t, St), t;
      }
      var wt = function(t, e) {
        return e.querySelector(t);
      }, Rt = function(t, e) {
        return e.querySelectorAll(t);
      }, Vt = function(t, e) {
        var n = t.matches || t[rt(t, "matchesSelector")];
        return Vt = function(r, i) {
          return n.call(r, i);
        }, Vt(t, e);
      };
      typeof Sizzle == "function" && (wt = function(t, e) {
        return Sizzle(t, e)[0] || null;
      }, Rt = Sizzle, Vt = Sizzle.matchesSelector), u.selection = function() {
        return u.select(L.documentElement);
      };
      var St = u.selection.prototype = [];
      St.select = function(t) {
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
          return wt(t, this);
        };
      }
      St.selectAll = function(t) {
        var e = [], n, r;
        t = tt(t);
        for (var i = -1, o = this.length; ++i < o; )
          for (var s = this[i], a = -1, l = s.length; ++a < l; )
            (r = s[a]) && (e.push(n = $(t.call(r, r.__data__, a, i))), n.parentNode = r);
        return ht(e);
      };
      function tt(t) {
        return typeof t == "function" ? t : function() {
          return Rt(t, this);
        };
      }
      var X = "http://www.w3.org/1999/xhtml", Ut = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: X,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      u.ns = {
        prefix: Ut,
        qualify: function(t) {
          var e = t.indexOf(":"), n = t;
          return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), Ut.hasOwnProperty(n) ? {
            space: Ut[n],
            local: t
          } : t;
        }
      }, St.attr = function(t, e) {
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
      function qt(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      St.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node(), r = (t = Ht(t)).length, i = -1;
            if (e = n.classList) {
              for (; ++i < r; ) if (!e.contains(t[i])) return !1;
            } else
              for (e = n.getAttribute("class"); ++i < r; ) if (!kt(t[i]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(ce(e, t[e]));
          return this;
        }
        return this.each(ce(t, e));
      };
      function kt(t) {
        return new RegExp("(?:^|\\s+)" + u.requote(t) + "(?:\\s+|$)", "g");
      }
      function Ht(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function ce(t, e) {
        t = Ht(t).map(ye);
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
        var e = kt(t);
        return function(n, r) {
          if (i = n.classList) return r ? i.add(t) : i.remove(t);
          var i = n.getAttribute("class") || "";
          r ? (e.lastIndex = 0, e.test(i) || n.setAttribute("class", qt(i + " " + t))) : n.setAttribute("class", qt(i.replace(e, " ")));
        };
      }
      St.style = function(t, e, n) {
        var r = arguments.length;
        if (r < 3) {
          if (typeof t != "string") {
            r < 2 && (e = "");
            for (n in t) this.each(_e(n, t[n], e));
            return this;
          }
          if (r < 2) {
            var i = this.node();
            return N(i).getComputedStyle(i, null).getPropertyValue(t);
          }
          n = "";
        }
        return this.each(_e(t, e, n));
      };
      function _e(t, e, n) {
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
      St.property = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (e in t) this.each(He(e, t[e]));
          return this;
        }
        return this.each(He(t, e));
      };
      function He(t, e) {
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
      St.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.textContent = e ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, St.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.innerHTML = e ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, St.append = function(t) {
        return t = Rr(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function Rr(t) {
        function e() {
          var r = this.ownerDocument, i = this.namespaceURI;
          return i === X && r.documentElement.namespaceURI === X ? r.createElement(t) : r.createElementNS(i, t);
        }
        function n() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = u.ns.qualify(t)).local ? n : e;
      }
      St.insert = function(t, e) {
        return t = Rr(t), e = ee(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, St.remove = function() {
        return this.each(qi);
      };
      function qi() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      St.data = function(t, e) {
        var n = -1, r = this.length, i, o;
        if (!arguments.length) {
          for (t = new Array(r = (i = this[0]).length); ++n < r; )
            (o = i[n]) && (t[n] = o.__data__);
          return t;
        }
        function s(f, d) {
          var p, _ = f.length, b = d.length, h = Math.min(_, b), m = new Array(b), v = new Array(b), x = new Array(_), y, w;
          if (e) {
            var T = new yt(), A = new Array(_), E;
            for (p = -1; ++p < _; )
              (y = f[p]) && (T.has(E = e.call(y, y.__data__, p)) ? x[p] = y : T.set(E, y), A[p] = E);
            for (p = -1; ++p < b; )
              (y = T.get(E = e.call(d, w = d[p], p))) ? y !== !0 && (m[p] = y, y.__data__ = w) : v[p] = Qn(w), T.set(E, !0);
            for (p = -1; ++p < _; )
              p in A && T.get(A[p]) !== !0 && (x[p] = f[p]);
          } else {
            for (p = -1; ++p < h; )
              y = f[p], w = d[p], y ? (y.__data__ = w, m[p] = y) : v[p] = Qn(w);
            for (; p < b; ++p)
              v[p] = Qn(d[p]);
            for (; p < _; ++p)
              x[p] = f[p];
          }
          v.update = m, v.parentNode = m.parentNode = x.parentNode = f.parentNode, a.push(v), l.push(m), c.push(x);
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
      function Qn(t) {
        return {
          __data__: t
        };
      }
      St.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, St.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = gr(t));
        for (var o = 0, s = this.length; o < s; o++) {
          e.push(n = []), n.parentNode = (r = this[o]).parentNode;
          for (var a = 0, l = r.length; a < l; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return ht(e);
      };
      function gr(t) {
        return function() {
          return Vt(this, t);
        };
      }
      St.order = function() {
        for (var t = -1, e = this.length; ++t < e; )
          for (var n = this[t], r = n.length - 1, i = n[r], o; --r >= 0; )
            (o = n[r]) && (i && i !== o.nextSibling && i.parentNode.insertBefore(o, i), i = o);
        return this;
      }, St.sort = function(t) {
        t = Or.apply(this, arguments);
        for (var e = -1, n = this.length; ++e < n; ) this[e].sort(t);
        return this.order();
      };
      function Or(t) {
        return arguments.length || (t = bt), function(e, n) {
          return e && n ? t(e.__data__, n.__data__) : !e - !n;
        };
      }
      St.each = function(t) {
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
      St.call = function(t) {
        var e = $(arguments);
        return t.apply(e[0] = this, e), this;
      }, St.empty = function() {
        return !this.node();
      }, St.node = function() {
        for (var t = 0, e = this.length; t < e; t++)
          for (var n = this[t], r = 0, i = n.length; r < i; r++) {
            var o = n[r];
            if (o) return o;
          }
        return null;
      }, St.size = function() {
        var t = 0;
        return Ge(this, function() {
          ++t;
        }), t;
      };
      function Pr(t) {
        return mt(t, Re), t;
      }
      var Re = [];
      u.selection.enter = Pr, u.selection.enter.prototype = Re, Re.append = St.append, Re.empty = St.empty, Re.node = St.node, Re.call = St.call, Re.size = St.size, Re.select = function(t) {
        for (var e = [], n, r, i, o, s, a = -1, l = this.length; ++a < l; ) {
          i = (o = this[a]).update, e.push(n = []), n.parentNode = o.parentNode;
          for (var c = -1, f = o.length; ++c < f; )
            (s = o[c]) ? (n.push(i[c] = r = t.call(o.parentNode, s.__data__, c, a)), r.__data__ = s.__data__) : n.push(null);
        }
        return ht(e);
      }, Re.insert = function(t, e) {
        return arguments.length < 2 && (e = Di(this)), St.insert.call(this, t, e);
      };
      function Di(t) {
        var e, n;
        return function(r, i, o) {
          var s = t[o].update, a = s.length, l;
          for (o != n && (n = o, e = 0), i >= e && (e = i + 1); !(l = s[e]) && ++e < a; ) ;
          return l;
        };
      }
      u.select = function(t) {
        var e;
        return typeof t == "string" ? (e = [wt(t, L)], e.parentNode = L.documentElement) : (e = [t], e.parentNode = C(t)), ht([e]);
      }, u.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = $(Rt(t, L)), e.parentNode = L.documentElement) : (e = $(t), e.parentNode = null), ht([e]);
      }, St.on = function(t, e, n) {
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
        var r = "__on" + t, i = t.indexOf("."), o = _r;
        i > 0 && (t = t.slice(0, i));
        var s = mr.get(t);
        s && (t = s, o = Lr);
        function a() {
          var f = this[r];
          f && (this.removeEventListener(t, f, f.$), delete this[r]);
        }
        function l() {
          var f = o(e, $(arguments));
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
      var mr = u.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      L && mr.forEach(function(t) {
        "on" + t in L && mr.remove(t);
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
      function Lr(t, e) {
        var n = _r(t, e);
        return function(r) {
          var i = this, o = r.relatedTarget;
          (!o || o !== i && !(o.compareDocumentPosition(i) & 8)) && n.call(i, r);
        };
      }
      var pn, z = 0;
      function Z(t) {
        var e = ".dragsuppress-" + ++z, n = "click" + e, r = u.select(N(t)).on("touchmove" + e, Wt).on("dragstart" + e, Wt).on("selectstart" + e, Wt);
        if (pn == null && (pn = "onselectstart" in t ? !1 : rt(t.style, "userSelect")), pn) {
          var i = C(t).style, o = i[pn];
          i[pn] = "none";
        }
        return function(s) {
          if (r.on(e, null), pn && (i[pn] = o), s) {
            var a = function() {
              r.on(n, null);
            };
            r.on(n, function() {
              Wt(), a();
            }, !0), setTimeout(a, 0);
          }
        };
      }
      u.mouse = function(t) {
        return F(t, te());
      };
      var I = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function F(t, e) {
        e.changedTouches && (e = e.changedTouches[0]);
        var n = t.ownerSVGElement || t;
        if (n.createSVGPoint) {
          var r = n.createSVGPoint();
          if (I < 0) {
            var i = N(t);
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
              return F(t, o);
        }
      }, u.behavior.drag = function() {
        var t = It(i, "drag", "dragstart", "dragend"), e = null, n = o(ft, u.mouse, N, "mousemove", "mouseup"), r = o(Ot, u.touch, $t, "touchmove", "touchend");
        function i() {
          this.on("mousedown.drag", n).on("touchstart.drag", r);
        }
        function o(s, a, l, c, f) {
          return function() {
            var d = this, p = u.event.target.correspondingElement || u.event.target, _ = d.parentNode, b = t.of(d, arguments), h = 0, m = s(), v = ".drag" + (m == null ? "" : "-" + m), x, y = u.select(l(p)).on(c + v, A).on(f + v, E), w = Z(p), T = a(_, m);
            e ? (x = e.apply(d, arguments), x = [x.x - T[0], x.y - T[1]]) : x = [0, 0], b({
              type: "dragstart"
            });
            function A() {
              var S = a(_, m), Y, K;
              S && (Y = S[0] - T[0], K = S[1] - T[1], h |= Y | K, T = S, b({
                type: "drag",
                x: S[0] + x[0],
                y: S[1] + x[1],
                dx: Y,
                dy: K
              }));
            }
            function E() {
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
      function Ot() {
        return u.event.changedTouches[0].identifier;
      }
      u.touches = function(t, e) {
        return arguments.length < 2 && (e = te().touches), e ? $(e).map(function(n) {
          var r = F(t, n);
          return r.identifier = n.identifier, r;
        }) : [];
      };
      var H = 1e-6, Xt = H * H, At = Math.PI, oe = 2 * At, Me = oe - H, ae = At / 2, Tt = At / 180, re = 180 / At;
      function Le(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function vn(t, e, n) {
        return (e[0] - t[0]) * (n[1] - t[1]) - (e[1] - t[1]) * (n[0] - t[0]);
      }
      function An(t) {
        return t > 1 ? 0 : t < -1 ? At : Math.acos(t);
      }
      function Ze(t) {
        return t > 1 ? ae : t < -1 ? -ae : Math.asin(t);
      }
      function dt(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function le(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function ke(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function an(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var Ce = Math.SQRT2, Nn = 2, xe = 4;
      u.interpolateZoom = function(t, e) {
        var n = t[0], r = t[1], i = t[2], o = e[0], s = e[1], a = e[2], l = o - n, c = s - r, f = l * l + c * c, d, p;
        if (f < Xt)
          p = Math.log(a / i) / Ce, d = function(x) {
            return [n + x * l, r + x * c, i * Math.exp(Ce * x * p)];
          };
        else {
          var _ = Math.sqrt(f), b = (a * a - i * i + xe * f) / (2 * i * Nn * _), h = (a * a - i * i - xe * f) / (2 * a * Nn * _), m = Math.log(Math.sqrt(b * b + 1) - b), v = Math.log(Math.sqrt(h * h + 1) - h);
          p = (v - m) / Ce, d = function(x) {
            var y = x * p, w = le(m), T = i / (Nn * _) * (w * ke(Ce * y + m) - dt(m));
            return [n + T * l, r + T * c, i * w / le(Ce * y + m)];
          };
        }
        return d.duration = p * 1e3, d;
      }, u.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, r, i = [960, 500], o = pe, s = 250, a = 0, l = "mousedown.zoom", c = "mousemove.zoom", f = "mouseup.zoom", d, p = "touchstart.zoom", _, b = It(y, "zoomstart", "zoom", "zoomend"), h, m, v, x;
        Ye || (Ye = "onwheel" in L ? (ge = function() {
          return -u.event.deltaY * (u.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in L ? (ge = function() {
          return u.event.wheelDelta;
        }, "mousewheel") : (ge = function() {
          return -u.event.detail;
        }, "MozMousePixelScroll"));
        function y(B) {
          B.on(l, gt).on(Ye + ".zoom", Q).on("dblclick.zoom", it).on(p, D);
        }
        y.event = function(B) {
          B.each(function() {
            var et = b.of(this, arguments), Pt = t;
            In ? u.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, K(et);
            }).tween("zoom:zoom", function() {
              var Zt = i[0], ne = i[1], se = n ? n[0] : Zt / 2, de = n ? n[1] : ne / 2, Oe = u.interpolateZoom([(se - t.x) / t.k, (de - t.y) / t.k, Zt / t.k], [(se - Pt.x) / Pt.k, (de - Pt.y) / Pt.k, Zt / Pt.k]);
              return function(De) {
                var Pe = Oe(De), Ie = Zt / Pe[2];
                this.__chart__ = t = {
                  x: se - Pe[0] * Ie,
                  y: de - Pe[1] * Ie,
                  k: Ie
                }, Ct(et);
              };
            }).each("interrupt.zoom", function() {
              lt(et);
            }).each("end.zoom", function() {
              lt(et);
            }) : (this.__chart__ = t, K(et), Ct(et), lt(et));
          });
        }, y.translate = function(B) {
          return arguments.length ? (t = {
            x: +B[0],
            y: +B[1],
            k: t.k
          }, Y(), y) : [t.x, t.y];
        }, y.scale = function(B) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, A(+B), Y(), y) : t.k;
        }, y.scaleExtent = function(B) {
          return arguments.length ? (o = B == null ? pe : [+B[0], +B[1]], y) : o;
        }, y.center = function(B) {
          return arguments.length ? (r = B && [+B[0], +B[1]], y) : r;
        }, y.size = function(B) {
          return arguments.length ? (i = B && [+B[0], +B[1]], y) : i;
        }, y.duration = function(B) {
          return arguments.length ? (s = +B, y) : s;
        }, y.x = function(B) {
          return arguments.length ? (m = B, h = B.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, y) : m;
        }, y.y = function(B) {
          return arguments.length ? (x = B, v = B.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, y) : x;
        };
        function w(B) {
          return [(B[0] - t.x) / t.k, (B[1] - t.y) / t.k];
        }
        function T(B) {
          return [B[0] * t.k + t.x, B[1] * t.k + t.y];
        }
        function A(B) {
          t.k = Math.max(o[0], Math.min(o[1], B));
        }
        function E(B, et) {
          et = T(et), t.x += B[0] - et[0], t.y += B[1] - et[1];
        }
        function S(B, et, Pt, Zt) {
          B.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, A(Math.pow(2, Zt)), E(n = et, Pt), B = u.select(B), s > 0 && (B = B.transition().duration(s)), B.call(y.event);
        }
        function Y() {
          m && m.domain(h.range().map(function(B) {
            return (B - t.x) / t.k;
          }).map(h.invert)), x && x.domain(v.range().map(function(B) {
            return (B - t.y) / t.k;
          }).map(v.invert));
        }
        function K(B) {
          a++ || B({
            type: "zoomstart"
          });
        }
        function Ct(B) {
          Y(), B({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function lt(B) {
          --a || (B({
            type: "zoomend"
          }), n = null);
        }
        function gt() {
          var B = this, et = b.of(B, arguments), Pt = 0, Zt = u.select(N(B)).on(c, de).on(f, Oe), ne = w(u.mouse(B)), se = Z(B);
          Ei.call(B), K(et);
          function de() {
            Pt = 1, E(u.mouse(B), ne), Ct(et);
          }
          function Oe() {
            Zt.on(c, null).on(f, null), se(Pt), lt(et);
          }
        }
        function D() {
          var B = this, et = b.of(B, arguments), Pt = {}, Zt = 0, ne, se = ".zoom-" + u.event.changedTouches[0].identifier, de = "touchmove" + se, Oe = "touchend" + se, De = [], Pe = u.select(B), Ie = Z(B);
          je(), K(et), Pe.on(l, null).on(p, je);
          function Ae() {
            var rn = u.touches(B);
            return ne = t.k, rn.forEach(function(Ee) {
              Ee.identifier in Pt && (Pt[Ee.identifier] = w(Ee));
            }), rn;
          }
          function je() {
            var rn = u.event.target;
            u.select(rn).on(de, Hn).on(Oe, yf), De.push(rn);
            for (var Ee = u.event.changedTouches, Ve = 0, cn = Ee.length; Ve < cn; ++Ve)
              Pt[Ee[Ve].identifier] = null;
            var Qe = Ae(), ur = Date.now();
            if (Qe.length === 1) {
              if (ur - _ < 500) {
                var Un = Qe[0];
                S(B, Un, Pt[Un.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), Wt();
              }
              _ = ur;
            } else if (Qe.length > 1) {
              var Un = Qe[0], Sn = Qe[1], Ti = Un[0] - Sn[0], ll = Un[1] - Sn[1];
              Zt = Ti * Ti + ll * ll;
            }
          }
          function Hn() {
            var rn = u.touches(B), Ee, Ve, cn, Qe;
            Ei.call(B);
            for (var ur = 0, Un = rn.length; ur < Un; ++ur, Qe = null)
              if (cn = rn[ur], Qe = Pt[cn.identifier]) {
                if (Ve) break;
                Ee = cn, Ve = Qe;
              }
            if (Qe) {
              var Sn = (Sn = cn[0] - Ee[0]) * Sn + (Sn = cn[1] - Ee[1]) * Sn, Ti = Zt && Math.sqrt(Sn / Zt);
              Ee = [(Ee[0] + cn[0]) / 2, (Ee[1] + cn[1]) / 2], Ve = [(Ve[0] + Qe[0]) / 2, (Ve[1] + Qe[1]) / 2], A(Ti * ne);
            }
            _ = null, E(Ee, Ve), Ct(et);
          }
          function yf() {
            if (u.event.touches.length) {
              for (var rn = u.event.changedTouches, Ee = 0, Ve = rn.length; Ee < Ve; ++Ee)
                delete Pt[rn[Ee].identifier];
              for (var cn in Pt)
                return void Ae();
            }
            u.selectAll(De).on(se, null), Pe.on(l, gt).on(p, D), Ie(), lt(et);
          }
        }
        function Q() {
          var B = b.of(this, arguments);
          d ? clearTimeout(d) : (Ei.call(this), e = w(n = r || u.mouse(this)), K(B)), d = setTimeout(function() {
            d = null, lt(B);
          }, 50), Wt(), A(Math.pow(2, ge() * 2e-3) * t.k), E(n, e), Ct(B);
        }
        function it() {
          var B = u.mouse(this), et = Math.log(t.k) / Math.LN2;
          S(this, B, w(B), u.event.shiftKey ? Math.ceil(et) - 1 : Math.floor(et) + 1);
        }
        return u.rebind(y, b, "on");
      };
      var pe = [0, 1 / 0], ge, Ye;
      u.color = sn;
      function sn() {
      }
      sn.prototype.toString = function() {
        return this.rgb() + "";
      }, u.hsl = $e;
      function $e(t, e, n) {
        return this instanceof $e ? (this.h = +t, this.s = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof $e ? new $e(t.h, t.s, t.l) : ra("" + t, ia, $e) : new $e(t, e, n);
      }
      var Tn = $e.prototype = new sn();
      Tn.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new $e(this.h, this.s, this.l / t);
      }, Tn.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new $e(this.h, this.s, t * this.l);
      }, Tn.rgb = function() {
        return Bi(this.h, this.s, this.l);
      };
      function Bi(t, e, n) {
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
        return this instanceof Ke ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof Ke ? new Ke(t.h, t.c, t.l) : t instanceof Je ? ea(t.l, t.a, t.b) : ea((t = oa((t = u.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new Ke(t, e, n);
      }
      var Ii = Ke.prototype = new sn();
      Ii.brighter = function(t) {
        return new Ke(this.h, this.c, Math.min(100, this.l + qr * (arguments.length ? t : 1)));
      }, Ii.darker = function(t) {
        return new Ke(this.h, this.c, Math.max(0, this.l - qr * (arguments.length ? t : 1)));
      }, Ii.rgb = function() {
        return ji(this.h, this.c, this.l).rgb();
      };
      function ji(t, e, n) {
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new Je(n, Math.cos(t *= Tt) * e, Math.sin(t) * e);
      }
      u.lab = Je;
      function Je(t, e, n) {
        return this instanceof Je ? (this.l = +t, this.a = +e, void (this.b = +n)) : arguments.length < 2 ? t instanceof Je ? new Je(t.l, t.a, t.b) : t instanceof Ke ? ji(t.h, t.c, t.l) : oa((t = Be(t)).r, t.g, t.b) : new Je(t, e, n);
      }
      var qr = 18, Zo = 0.95047, Ko = 1, Jo = 1.08883, Hi = Je.prototype = new sn();
      Hi.brighter = function(t) {
        return new Je(Math.min(100, this.l + qr * (arguments.length ? t : 1)), this.a, this.b);
      }, Hi.darker = function(t) {
        return new Je(Math.max(0, this.l - qr * (arguments.length ? t : 1)), this.a, this.b);
      }, Hi.rgb = function() {
        return ta(this.l, this.a, this.b);
      };
      function ta(t, e, n) {
        var r = (t + 16) / 116, i = r + e / 500, o = r - n / 200;
        return i = Ui(i) * Zo, r = Ui(r) * Ko, o = Ui(o) * Jo, new Be(Yi(3.2404542 * i - 1.5371385 * r - 0.4985314 * o), Yi(-0.969266 * i + 1.8760108 * r + 0.041556 * o), Yi(0.0556434 * i - 0.2040259 * r + 1.0572252 * o));
      }
      function ea(t, e, n) {
        return t > 0 ? new Ke(Math.atan2(n, e) * re, Math.sqrt(e * e + n * n), t) : new Ke(NaN, NaN, t);
      }
      function Ui(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function Gi(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function Yi(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      u.rgb = Be;
      function Be(t, e, n) {
        return this instanceof Be ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~n)) : arguments.length < 2 ? t instanceof Be ? new Be(t.r, t.g, t.b) : ra("" + t, Be, Bi) : new Be(t, e, n);
      }
      function na(t) {
        return new Be(t >> 16, t >> 8 & 255, t & 255);
      }
      function Dr(t) {
        return na(t) + "";
      }
      var Br = Be.prototype = new sn();
      Br.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, n = this.g, r = this.b, i = 30;
        return !e && !n && !r ? new Be(i, i, i) : (e && e < i && (e = i), n && n < i && (n = i), r && r < i && (r = i), new Be(Math.min(255, e / t), Math.min(255, n / t), Math.min(255, r / t)));
      }, Br.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Be(t * this.r, t * this.g, t * this.b);
      }, Br.hsl = function() {
        return ia(this.r, this.g, this.b);
      }, Br.toString = function() {
        return "#" + Xn(this.r) + Xn(this.g) + Xn(this.b);
      };
      function Xn(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function ra(t, e, n) {
        var r = 0, i = 0, o = 0, s, a, l;
        if (s = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), s)
          switch (a = s[2].split(","), s[1]) {
            case "hsl":
              return n(parseFloat(a[0]), parseFloat(a[1]) / 100, parseFloat(a[2]) / 100);
            case "rgb":
              return e(Vi(a[0]), Vi(a[1]), Vi(a[2]));
          }
        return (l = Ir.get(t)) ? e(l.r, l.g, l.b) : (t != null && t.charAt(0) === "#" && !isNaN(l = parseInt(t.slice(1), 16)) && (t.length === 4 ? (r = (l & 3840) >> 4, r = r >> 4 | r, i = l & 240, i = i >> 4 | i, o = l & 15, o = o << 4 | o) : t.length === 7 && (r = (l & 16711680) >> 16, i = (l & 65280) >> 8, o = l & 255)), e(r, i, o));
      }
      function ia(t, e, n) {
        var r = Math.min(t /= 255, e /= 255, n /= 255), i = Math.max(t, e, n), o = i - r, s, a, l = (i + r) / 2;
        return o ? (a = l < 0.5 ? o / (i + r) : o / (2 - i - r), t == i ? s = (e - n) / o + (e < n ? 6 : 0) : e == i ? s = (n - t) / o + 2 : s = (t - e) / o + 4, s *= 60) : (s = NaN, a = l > 0 && l < 1 ? 0 : s), new $e(s, a, l);
      }
      function oa(t, e, n) {
        t = Wi(t), e = Wi(e), n = Wi(n);
        var r = Gi((0.4124564 * t + 0.3575761 * e + 0.1804375 * n) / Zo), i = Gi((0.2126729 * t + 0.7151522 * e + 0.072175 * n) / Ko), o = Gi((0.0193339 * t + 0.119192 * e + 0.9503041 * n) / Jo);
        return Je(116 * i - 16, 500 * (r - i), 200 * (i - o));
      }
      function Wi(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function Vi(t) {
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
        Ir.set(t, na(e));
      });
      function fe(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      u.functor = fe, u.xhr = Qi($t);
      function Qi(t) {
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
            return i.send.apply(i, [f].concat($(arguments)));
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
            var T = h;
            if (c.charCodeAt(T) === 34) {
              for (var A = T; A++ < b; )
                if (c.charCodeAt(A) === 34) {
                  if (c.charCodeAt(A + 1) !== 34) break;
                  ++A;
                }
              h = A + 2;
              var E = c.charCodeAt(A + 1);
              return E === 13 ? (x = !0, c.charCodeAt(A + 2) === 10 && ++h) : E === 10 && (x = !0), c.slice(T + 1, A).replace(/""/g, '"');
            }
            for (; h < b; ) {
              var E = c.charCodeAt(h++), S = 1;
              if (E === 10) x = !0;
              else if (E === 13)
                x = !0, c.charCodeAt(h) === 10 && (++h, ++S);
              else if (E !== r) continue;
              return c.slice(T, h - S);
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
          var f = new Gt(), d = [];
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
      var Hr, Ur, Gr, Yr, aa = this[rt(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      u.timer = function() {
        Wr.apply(this, arguments);
      };
      function Wr(t, e, n) {
        var r = arguments.length;
        r < 2 && (e = 0), r < 3 && (n = Date.now());
        var i = n + e, o = {
          c: t,
          t: i,
          n: null
        };
        return Ur ? Ur.n = o : Hr = o, Ur = o, Gr || (Yr = clearTimeout(Yr), Gr = 1, aa(Xi)), o;
      }
      function Xi() {
        var t = sa(), e = la() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(Yr), Yr = setTimeout(Xi, e)), Gr = 0) : (Gr = 1, aa(Xi));
      }
      u.timer.flush = function() {
        sa(), la();
      };
      function sa() {
        for (var t = Date.now(), e = Hr; e; )
          t >= e.t && e.c(t - e.t) && (e.c = null), e = e.n;
        return t;
      }
      function la() {
        for (var t, e = Hr, n = 1 / 0; e; )
          e.c ? (e.t < n && (n = e.t), e = (t = e).n) : e = t ? t.n = e.n : Hr = e.n;
        return Ur = t, n;
      }
      function Zi(t, e) {
        return e - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      u.round = function(t, e) {
        return e ? Math.round(t * (e = Math.pow(10, e))) / e : Math.round(t);
      };
      var Rl = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Ol);
      u.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = u.round(t, Zi(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), Rl[8 + n / 3];
      };
      function Ol(t, e) {
        var n = Math.pow(10, W(8 - e) * 3);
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
        } : $t;
        return function(s) {
          var a = ua.exec(s), l = a[1] || " ", c = a[2] || ">", f = a[3] || "-", d = a[4] || "", p = a[5], _ = +a[6], b = a[7], h = a[8], m = a[9], v = 1, x = "", y = "", w = !1, T = !0;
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
              T = !1;
            case "d":
              w = !0, h = 0;
              break;
            case "s":
              v = -1, m = "r";
              break;
          }
          d === "$" && (x = i[0], y = i[1]), m == "r" && !h && (m = "g"), h != null && (m == "g" ? h = Math.max(1, Math.min(21, h)) : (m == "e" || m == "f") && (h = Math.max(0, Math.min(20, h)))), m = Fl.get(m) || Ll;
          var A = p && b;
          return function(E) {
            var S = y;
            if (w && E % 1) return "";
            var Y = E < 0 || E === 0 && 1 / E < 0 ? (E = -E, "-") : f === "-" ? "" : f;
            if (v < 0) {
              var K = u.formatPrefix(E, h);
              E = K.scale(E), S = K.symbol + y;
            } else
              E *= v;
            E = m(E, h);
            var Ct = E.lastIndexOf("."), lt, gt;
            if (Ct < 0) {
              var D = T ? E.lastIndexOf("e") : -1;
              D < 0 ? (lt = E, gt = "") : (lt = E.substring(0, D), gt = E.substring(D));
            } else
              lt = E.substring(0, Ct), gt = e + E.substring(Ct + 1);
            !p && b && (lt = o(lt, 1 / 0));
            var Q = x.length + lt.length + gt.length + (A ? 0 : Y.length), it = Q < _ ? new Array(Q = _ - Q + 1).join(l) : "";
            return A && (lt = o(it + lt, it.length ? _ - gt.length : 1 / 0)), Y += x, E = lt + gt, (c === "<" ? Y + E + it : c === ">" ? it + Y + E : c === "^" ? it.substring(0, Q >>= 1) + Y + E + it.substring(Q) : Y + (A ? E : it + E)) + S;
          };
        };
      }
      var ua = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Fl = u.map({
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
          return (t = u.round(t, Zi(t, e))).toFixed(Math.max(0, Math.min(20, Zi(t * (1 + 1e-15), e))));
        }
      });
      function Ll(t) {
        return t + "";
      }
      var Ft = u.time = {}, ze = Date;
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
          return e(c = t(new ze(c - 1)), 1), c;
        }
        function o(c, f) {
          return e(c = new ze(+c), f), c;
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
            ze = hn;
            var p = new hn();
            return p._ = c, s(p, f, d);
          } finally {
            ze = Date;
          }
        }
        t.floor = t, t.round = r, t.ceil = i, t.offset = o, t.range = s;
        var l = t.utc = Vr(t);
        return l.floor = l, l.round = Vr(r), l.ceil = Vr(i), l.offset = Vr(o), l.range = a, t;
      }
      function Vr(t) {
        return function(e, n) {
          try {
            ze = hn;
            var r = new hn();
            return r._ = e, t(r, n)._;
          } finally {
            ze = Date;
          }
        };
      }
      Ft.year = Rn(function(t) {
        return t = Ft.day(t), t.setMonth(0, 1), t;
      }, function(t, e) {
        t.setFullYear(t.getFullYear() + e);
      }, function(t) {
        return t.getFullYear();
      }), Ft.years = Ft.year.range, Ft.years.utc = Ft.year.utc.range, Ft.day = Rn(function(t) {
        var e = new ze(2e3, 0);
        return e.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), e;
      }, function(t, e) {
        t.setDate(t.getDate() + e);
      }, function(t) {
        return t.getDate() - 1;
      }), Ft.days = Ft.day.range, Ft.days.utc = Ft.day.utc.range, Ft.dayOfYear = function(t) {
        var e = Ft.year(t);
        return Math.floor((t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, e) {
        e = 7 - e;
        var n = Ft[t] = Rn(function(r) {
          return (r = Ft.day(r)).setDate(r.getDate() - (r.getDay() + e) % 7), r;
        }, function(r, i) {
          r.setDate(r.getDate() + Math.floor(i) * 7);
        }, function(r) {
          var i = Ft.year(r).getDay();
          return Math.floor((Ft.dayOfYear(r) + (i + e) % 7) / 7) - (i !== e);
        });
        Ft[t + "s"] = n.range, Ft[t + "s"].utc = n.utc.range, Ft[t + "OfYear"] = function(r) {
          var i = Ft.year(r).getDay();
          return Math.floor((Ft.dayOfYear(r) + (i + e) % 7) / 7);
        };
      }), Ft.week = Ft.sunday, Ft.weeks = Ft.sunday.range, Ft.weeks.utc = Ft.sunday.utc.range, Ft.weekOfYear = Ft.sundayOfYear;
      function ql(t) {
        var e = t.dateTime, n = t.date, r = t.time, i = t.periods, o = t.days, s = t.shortDays, a = t.months, l = t.shortMonths;
        function c(D) {
          var Q = D.length;
          function it(B) {
            for (var et = [], Pt = -1, Zt = 0, ne, se, de; ++Pt < Q; )
              D.charCodeAt(Pt) === 37 && (et.push(D.slice(Zt, Pt)), (se = ca[ne = D.charAt(++Pt)]) != null && (ne = D.charAt(++Pt)), (de = w[ne]) && (ne = de(B, se ?? (ne === "e" ? " " : "0"))), et.push(ne), Zt = Pt + 1);
            return et.push(D.slice(Zt, Pt)), et.join("");
          }
          return it.parse = function(B) {
            var et = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, Pt = f(et, D, B, 0);
            if (Pt != B.length) return null;
            "p" in et && (et.H = et.H % 12 + et.p * 12);
            var Zt = et.Z != null && ze !== hn, ne = new (Zt ? hn : ze)();
            return "j" in et ? ne.setFullYear(et.y, 0, et.j) : "W" in et || "U" in et ? ("w" in et || (et.w = "W" in et ? 1 : 0), ne.setFullYear(et.y, 0, 1), ne.setFullYear(et.y, 0, "W" in et ? (et.w + 6) % 7 + et.W * 7 - (ne.getDay() + 5) % 7 : et.w + et.U * 7 - (ne.getDay() + 6) % 7)) : ne.setFullYear(et.y, et.m, et.d), ne.setHours(et.H + (et.Z / 100 | 0), et.M + et.Z % 100, et.S, et.L), Zt ? ne._ : ne;
          }, it.toString = function() {
            return D;
          }, it;
        }
        function f(D, Q, it, B) {
          for (var et, Pt, Zt, ne = 0, se = Q.length, de = it.length; ne < se; ) {
            if (B >= de) return -1;
            if (et = Q.charCodeAt(ne++), et === 37) {
              if (Zt = Q.charAt(ne++), Pt = T[Zt in ca ? Q.charAt(ne++) : Zt], !Pt || (B = Pt(D, it, B)) < 0) return -1;
            } else if (et != it.charCodeAt(B++))
              return -1;
          }
          return B;
        }
        c.utc = function(D) {
          var Q = c(D);
          function it(B) {
            try {
              ze = hn;
              var et = new ze();
              return et._ = B, Q(et);
            } finally {
              ze = Date;
            }
          }
          return it.parse = function(B) {
            try {
              ze = hn;
              var et = Q.parse(B);
              return et && et._;
            } finally {
              ze = Date;
            }
          }, it.toString = Q.toString, it;
        }, c.multi = c.utc.multi = Jl;
        var d = u.map(), p = Qr(o), _ = Xr(o), b = Qr(s), h = Xr(s), m = Qr(a), v = Xr(a), x = Qr(l), y = Xr(l);
        i.forEach(function(D, Q) {
          d.set(D.toLowerCase(), Q);
        });
        var w = {
          a: function(D) {
            return s[D.getDay()];
          },
          A: function(D) {
            return o[D.getDay()];
          },
          b: function(D) {
            return l[D.getMonth()];
          },
          B: function(D) {
            return a[D.getMonth()];
          },
          c: c(e),
          d: function(D, Q) {
            return qe(D.getDate(), Q, 2);
          },
          e: function(D, Q) {
            return qe(D.getDate(), Q, 2);
          },
          H: function(D, Q) {
            return qe(D.getHours(), Q, 2);
          },
          I: function(D, Q) {
            return qe(D.getHours() % 12 || 12, Q, 2);
          },
          j: function(D, Q) {
            return qe(1 + Ft.dayOfYear(D), Q, 3);
          },
          L: function(D, Q) {
            return qe(D.getMilliseconds(), Q, 3);
          },
          m: function(D, Q) {
            return qe(D.getMonth() + 1, Q, 2);
          },
          M: function(D, Q) {
            return qe(D.getMinutes(), Q, 2);
          },
          p: function(D) {
            return i[+(D.getHours() >= 12)];
          },
          S: function(D, Q) {
            return qe(D.getSeconds(), Q, 2);
          },
          U: function(D, Q) {
            return qe(Ft.sundayOfYear(D), Q, 2);
          },
          w: function(D) {
            return D.getDay();
          },
          W: function(D, Q) {
            return qe(Ft.mondayOfYear(D), Q, 2);
          },
          x: c(n),
          X: c(r),
          y: function(D, Q) {
            return qe(D.getFullYear() % 100, Q, 2);
          },
          Y: function(D, Q) {
            return qe(D.getFullYear() % 1e4, Q, 4);
          },
          Z: Zl,
          "%": function() {
            return "%";
          }
        }, T = {
          a: A,
          A: E,
          b: S,
          B: Y,
          c: K,
          d: da,
          e: da,
          H: pa,
          I: pa,
          j: Wl,
          L: Xl,
          m: Yl,
          M: Vl,
          p: gt,
          S: Ql,
          U: Bl,
          w: Dl,
          W: Il,
          x: Ct,
          X: lt,
          y: Hl,
          Y: jl,
          Z: Ul,
          "%": Kl
        };
        function A(D, Q, it) {
          b.lastIndex = 0;
          var B = b.exec(Q.slice(it));
          return B ? (D.w = h.get(B[0].toLowerCase()), it + B[0].length) : -1;
        }
        function E(D, Q, it) {
          p.lastIndex = 0;
          var B = p.exec(Q.slice(it));
          return B ? (D.w = _.get(B[0].toLowerCase()), it + B[0].length) : -1;
        }
        function S(D, Q, it) {
          x.lastIndex = 0;
          var B = x.exec(Q.slice(it));
          return B ? (D.m = y.get(B[0].toLowerCase()), it + B[0].length) : -1;
        }
        function Y(D, Q, it) {
          m.lastIndex = 0;
          var B = m.exec(Q.slice(it));
          return B ? (D.m = v.get(B[0].toLowerCase()), it + B[0].length) : -1;
        }
        function K(D, Q, it) {
          return f(D, w.c.toString(), Q, it);
        }
        function Ct(D, Q, it) {
          return f(D, w.x.toString(), Q, it);
        }
        function lt(D, Q, it) {
          return f(D, w.X.toString(), Q, it);
        }
        function gt(D, Q, it) {
          var B = d.get(Q.slice(it, it += 2).toLowerCase());
          return B == null ? -1 : (D.p = B, it);
        }
        return c;
      }
      var ca = {
        "-": "",
        _: " ",
        0: "0"
      }, ve = /^\s*\d+/, fa = /^%/;
      function qe(t, e, n) {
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
      function Dl(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 1));
        return r ? (t.w = +r[0], n + r[0].length) : -1;
      }
      function Bl(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n));
        return r ? (t.U = +r[0], n + r[0].length) : -1;
      }
      function Il(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n));
        return r ? (t.W = +r[0], n + r[0].length) : -1;
      }
      function jl(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 4));
        return r ? (t.y = +r[0], n + r[0].length) : -1;
      }
      function Hl(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 2));
        return r ? (t.y = Gl(+r[0]), n + r[0].length) : -1;
      }
      function Ul(t, e, n) {
        return /^[+-]\d{4}$/.test(e = e.slice(n, n + 5)) ? (t.Z = -e, n + 5) : -1;
      }
      function Gl(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function Yl(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 2));
        return r ? (t.m = r[0] - 1, n + r[0].length) : -1;
      }
      function da(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 2));
        return r ? (t.d = +r[0], n + r[0].length) : -1;
      }
      function Wl(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 3));
        return r ? (t.j = +r[0], n + r[0].length) : -1;
      }
      function pa(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 2));
        return r ? (t.H = +r[0], n + r[0].length) : -1;
      }
      function Vl(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 2));
        return r ? (t.M = +r[0], n + r[0].length) : -1;
      }
      function Ql(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 2));
        return r ? (t.S = +r[0], n + r[0].length) : -1;
      }
      function Xl(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 3));
        return r ? (t.L = +r[0], n + r[0].length) : -1;
      }
      function Zl(t) {
        var e = t.getTimezoneOffset(), n = e > 0 ? "-" : "+", r = W(e) / 60 | 0, i = W(e) % 60;
        return n + qe(r, "0", 2) + qe(i, "0", 2);
      }
      function Kl(t, e, n) {
        fa.lastIndex = 0;
        var r = fa.exec(e.slice(n, n + 1));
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
          timeFormat: ql(t)
        };
      };
      var ha = u.locale({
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
      u.format = ha.numberFormat, u.geo = {};
      function Ki() {
      }
      Ki.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          ga(t, this.t, Zr), ga(Zr.s, this.s, this), this.s ? this.t += Zr.t : this.s = Zr.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var Zr = new Ki();
      function ga(t, e, n) {
        var r = n.s = t + e, i = r - t, o = r - i;
        n.t = t - o + (e - i);
      }
      u.geo.stream = function(t, e) {
        t && ma.hasOwnProperty(t.type) ? ma[t.type](t, e) : Kr(t, e);
      };
      function Kr(t, e) {
        t && _a.hasOwnProperty(t.type) && _a[t.type](t, e);
      }
      var ma = {
        Feature: function(t, e) {
          Kr(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var n = t.features, r = -1, i = n.length; ++r < i; ) Kr(n[r].geometry, e);
        }
      }, _a = {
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
          Ji(t.coordinates, e, 0);
        },
        MultiLineString: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) Ji(n[r], e, 0);
        },
        Polygon: function(t, e) {
          va(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) va(n[r], e);
        },
        GeometryCollection: function(t, e) {
          for (var n = t.geometries, r = -1, i = n.length; ++r < i; ) Kr(n[r], e);
        }
      };
      function Ji(t, e, n) {
        var r = -1, i = t.length - n, o;
        for (e.lineStart(); ++r < i; ) o = t[r], e.point(o[0], o[1], o[2]);
        e.lineEnd();
      }
      function va(t, e) {
        var n = -1, r = t.length;
        for (e.polygonStart(); ++n < r; ) Ji(t[n], e, 1);
        e.polygonEnd();
      }
      u.geo.area = function(t) {
        return Jr = 0, u.geo.stream(t, Ue), Jr;
      };
      var Jr, On = new Ki(), Ue = {
        sphere: function() {
          Jr += 4 * At;
        },
        point: ft,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: function() {
          On.reset(), Ue.lineStart = tu;
        },
        polygonEnd: function() {
          var t = 2 * On;
          Jr += t < 0 ? 4 * At + t : t, Ue.lineStart = Ue.lineEnd = Ue.point = ft;
        }
      };
      function tu() {
        var t, e, n, r, i;
        Ue.point = function(s, a) {
          Ue.point = o, n = (t = s) * Tt, r = Math.cos(a = (e = a) * Tt / 2 + At / 4), i = Math.sin(a);
        };
        function o(s, a) {
          s *= Tt, a = a * Tt / 2 + At / 4;
          var l = s - n, c = l >= 0 ? 1 : -1, f = c * l, d = Math.cos(a), p = Math.sin(a), _ = i * p, b = r * d + _ * Math.cos(f), h = _ * c * Math.sin(f);
          On.add(Math.atan2(h, b)), n = s, r = d, i = p;
        }
        Ue.lineEnd = function() {
          o(t, e);
        };
      }
      function Pn(t) {
        var e = t[0], n = t[1], r = Math.cos(n);
        return [r * Math.cos(e), r * Math.sin(e), Math.sin(n)];
      }
      function ti(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
      }
      function Zn(t, e) {
        return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
      }
      function to(t, e) {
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
        return [Math.atan2(t[1], t[0]), Ze(t[2])];
      }
      function ii(t, e) {
        return W(t[0] - e[0]) < H && W(t[1] - e[1]) < H;
      }
      u.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, n, r, i, o, s, a, l, c, f, d = {
          point: p,
          lineStart: b,
          lineEnd: h,
          polygonStart: function() {
            d.point = m, d.lineStart = v, d.lineEnd = x, l = 0, Ue.polygonStart();
          },
          polygonEnd: function() {
            Ue.polygonEnd(), d.point = p, d.lineStart = b, d.lineEnd = h, On < 0 ? (t = -(n = 180), e = -(r = 90)) : l > H ? r = 90 : l < -H && (e = -90), f[0] = t, f[1] = n;
          }
        };
        function p(A, E) {
          c.push(f = [t = A, n = A]), E < e && (e = E), E > r && (r = E);
        }
        function _(A, E) {
          var S = Pn([A * Tt, E * Tt]);
          if (a) {
            var Y = Zn(a, S), K = [Y[1], -Y[0], 0], Ct = Zn(K, Y);
            ni(Ct), Ct = ri(Ct);
            var lt = A - i, gt = lt > 0 ? 1 : -1, D = Ct[0] * re * gt, Q = W(lt) > 180;
            if (Q ^ (gt * i < D && D < gt * A)) {
              var it = Ct[1] * re;
              it > r && (r = it);
            } else if (D = (D + 360) % 360 - 180, Q ^ (gt * i < D && D < gt * A)) {
              var it = -Ct[1] * re;
              it < e && (e = it);
            } else
              E < e && (e = E), E > r && (r = E);
            Q ? A < i ? y(t, A) > y(t, n) && (n = A) : y(A, n) > y(t, n) && (t = A) : n >= t ? (A < t && (t = A), A > n && (n = A)) : A > i ? y(t, A) > y(t, n) && (n = A) : y(A, n) > y(t, n) && (t = A);
          } else
            p(A, E);
          a = S, i = A;
        }
        function b() {
          d.point = _;
        }
        function h() {
          f[0] = t, f[1] = n, d.point = p, a = null;
        }
        function m(A, E) {
          if (a) {
            var S = A - i;
            l += W(S) > 180 ? S + (S > 0 ? 360 : -360) : S;
          } else o = A, s = E;
          Ue.point(A, E), _(A, E);
        }
        function v() {
          Ue.lineStart();
        }
        function x() {
          m(o, s), Ue.lineEnd(), W(l) > H && (t = -(n = 180)), f[0] = t, f[1] = n, a = null;
        }
        function y(A, E) {
          return (E -= A) < 0 ? E + 360 : E;
        }
        function w(A, E) {
          return A[0] - E[0];
        }
        function T(A, E) {
          return E[0] <= E[1] ? E[0] <= A && A <= E[1] : A < E[0] || E[1] < A;
        }
        return function(A) {
          r = n = -(t = e = 1 / 0), c = [], u.geo.stream(A, d);
          var E = c.length;
          if (E) {
            c.sort(w);
            for (var S = 1, Y = c[0], K, Ct = [Y]; S < E; ++S)
              K = c[S], T(K[0], Y) || T(K[1], Y) ? (y(Y[0], K[1]) > y(Y[0], Y[1]) && (Y[1] = K[1]), y(K[0], Y[1]) > y(Y[0], Y[1]) && (Y[0] = K[0])) : Ct.push(Y = K);
            for (var lt = -1 / 0, gt, E = Ct.length - 1, S = 0, Y = Ct[E], K; S <= E; Y = K, ++S)
              K = Ct[S], (gt = y(Y[1], K[0])) > lt && (lt = gt, t = K[0], n = Y[1]);
          }
          return c = f = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, r]];
        };
      })(), u.geo.centroid = function(t) {
        vr = oi = Fn = Ln = mn = yn = wn = ln = Kn = Jn = bn = 0, u.geo.stream(t, tn);
        var e = Kn, n = Jn, r = bn, i = e * e + n * n + r * r;
        return i < Xt && (e = yn, n = wn, r = ln, oi < H && (e = Fn, n = Ln, r = mn), i = e * e + n * n + r * r, i < Xt) ? [NaN, NaN] : [Math.atan2(n, e) * re, Ze(r / Math.sqrt(i)) * re];
      };
      var vr, oi, Fn, Ln, mn, yn, wn, ln, Kn, Jn, bn, tn = {
        sphere: ft,
        point: eo,
        lineStart: ya,
        lineEnd: wa,
        polygonStart: function() {
          tn.lineStart = eu;
        },
        polygonEnd: function() {
          tn.lineStart = ya;
        }
      };
      function eo(t, e) {
        t *= Tt;
        var n = Math.cos(e *= Tt);
        yr(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function yr(t, e, n) {
        ++vr, Fn += (t - Fn) / vr, Ln += (e - Ln) / vr, mn += (n - mn) / vr;
      }
      function ya() {
        var t, e, n;
        tn.point = function(i, o) {
          i *= Tt;
          var s = Math.cos(o *= Tt);
          t = s * Math.cos(i), e = s * Math.sin(i), n = Math.sin(o), tn.point = r, yr(t, e, n);
        };
        function r(i, o) {
          i *= Tt;
          var s = Math.cos(o *= Tt), a = s * Math.cos(i), l = s * Math.sin(i), c = Math.sin(o), f = Math.atan2(Math.sqrt((f = e * c - n * l) * f + (f = n * a - t * c) * f + (f = t * l - e * a) * f), t * a + e * l + n * c);
          oi += f, yn += f * (t + (t = a)), wn += f * (e + (e = l)), ln += f * (n + (n = c)), yr(t, e, n);
        }
      }
      function wa() {
        tn.point = eo;
      }
      function eu() {
        var t, e, n, r, i;
        tn.point = function(s, a) {
          t = s, e = a, tn.point = o, s *= Tt;
          var l = Math.cos(a *= Tt);
          n = l * Math.cos(s), r = l * Math.sin(s), i = Math.sin(a), yr(n, r, i);
        }, tn.lineEnd = function() {
          o(t, e), tn.lineEnd = wa, tn.point = eo;
        };
        function o(s, a) {
          s *= Tt;
          var l = Math.cos(a *= Tt), c = l * Math.cos(s), f = l * Math.sin(s), d = Math.sin(a), p = r * d - i * f, _ = i * c - n * d, b = n * f - r * c, h = Math.sqrt(p * p + _ * _ + b * b), m = n * c + r * f + i * d, v = h && -An(m) / h, x = Math.atan2(h, m);
          Kn += v * p, Jn += v * _, bn += v * b, oi += x, yn += x * (n + (n = c)), wn += x * (r + (r = f)), ln += x * (i + (i = d)), yr(n, r, i);
        }
      }
      function ba(t, e) {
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
      function xa(t, e, n, r, i) {
        var o = [], s = [];
        if (t.forEach(function(h) {
          if (!((m = h.length - 1) <= 0)) {
            var m, v = h[0], x = h[m];
            if (ii(v, x)) {
              i.lineStart();
              for (var y = 0; y < m; ++y) i.point((v = h[y])[0], v[1]);
              i.lineEnd();
              return;
            }
            var w = new ai(v, h, null, !0), T = new ai(v, null, w, !1);
            w.o = T, o.push(w), s.push(T), w = new ai(x, h, null, !1), T = new ai(x, null, w, !0), w.o = T, o.push(w), s.push(T);
          }
        }), s.sort(e), Ma(o), Ma(s), !!o.length) {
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
      function Ma(t) {
        if (e = t.length) {
          for (var e, n = 0, r = t[0], i; ++n < e; )
            r.n = i = t[n], i.p = r, r = i;
          r.n = i = t[0], i.p = r;
        }
      }
      function ai(t, e, n, r) {
        this.x = t, this.z = e, this.o = n, this.e = r, this.v = !1, this.n = this.p = null;
      }
      function ka(t, e, n, r) {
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
              var A = su(a, v);
              _.length ? (m || (o.polygonStart(), m = !0), xa(_, ru, A, n, o)) : A && (m || (o.polygonStart(), m = !0), o.lineStart(), n(null, null, 1, o), o.lineEnd()), m && (o.polygonEnd(), m = !1), _ = v = null;
            },
            sphere: function() {
              o.polygonStart(), o.lineStart(), n(null, null, 1, o), o.lineEnd(), o.polygonEnd();
            }
          };
          function c(A, E) {
            var S = i(A, E);
            t(A = S[0], E = S[1]) && o.point(A, E);
          }
          function f(A, E) {
            var S = i(A, E);
            s.point(S[0], S[1]);
          }
          function d() {
            l.point = f, s.lineStart();
          }
          function p() {
            l.point = c, s.lineEnd();
          }
          var _, b = Sa(), h = e(b), m = !1, v, x;
          function y(A, E) {
            x.push([A, E]);
            var S = i(A, E);
            h.point(S[0], S[1]);
          }
          function w() {
            h.lineStart(), x = [];
          }
          function T() {
            y(x[0][0], x[0][1]), h.lineEnd();
            var A = h.clean(), E = b.buffer(), S, Y = E.length;
            if (x.pop(), v.push(x), x = null, !!Y) {
              if (A & 1) {
                S = E[0];
                var Y = S.length - 1, K = -1, Ct;
                if (Y > 0) {
                  for (m || (o.polygonStart(), m = !0), o.lineStart(); ++K < Y; ) o.point((Ct = S[K])[0], Ct[1]);
                  o.lineEnd();
                }
                return;
              }
              Y > 1 && A & 2 && E.push(E.pop().concat(E.shift())), _.push(E.filter(nu));
            }
          }
          return l;
        };
      }
      function nu(t) {
        return t.length > 1;
      }
      function Sa() {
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
        return ((t = t.x)[0] < 0 ? t[1] - ae - H : ae - t[1]) - ((e = e.x)[0] < 0 ? e[1] - ae - H : ae - e[1]);
      }
      var Ca = ka(wr, iu, au, [-At, -At / 2]);
      function iu(t) {
        var e = NaN, n = NaN, r = NaN, i;
        return {
          lineStart: function() {
            t.lineStart(), i = 1;
          },
          point: function(o, s) {
            var a = o > 0 ? At : -At, l = W(o - e);
            W(l - At) < H ? (t.point(e, n = (n + s) / 2 > 0 ? ae : -ae), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), t.point(o, n), i = 0) : r !== a && l >= At && (W(e - r) < H && (e -= r * H), W(o - a) < H && (o -= a * H), n = ou(e, n, o, s), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), i = 0), t.point(e = o, n = s), r = a;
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
        return W(s) > H ? Math.atan((Math.sin(e) * (o = Math.cos(r)) * Math.sin(n) - Math.sin(r) * (i = Math.cos(e)) * Math.sin(t)) / (i * o * s)) : (e + r) / 2;
      }
      function au(t, e, n, r) {
        var i;
        if (t == null)
          i = n * ae, r.point(-At, i), r.point(0, i), r.point(At, i), r.point(At, 0), r.point(At, -i), r.point(0, -i), r.point(-At, -i), r.point(-At, 0), r.point(-At, i);
        else if (W(t[0] - e[0]) > H) {
          var o = t[0] < e[0] ? At : -At;
          i = n * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
        } else
          r.point(e[0], e[1]);
      }
      function su(t, e) {
        var n = t[0], r = t[1], i = [Math.sin(n), -Math.cos(n), 0], o = 0, s = 0;
        On.reset();
        for (var a = 0, l = e.length; a < l; ++a) {
          var c = e[a], f = c.length;
          if (f)
            for (var d = c[0], p = d[0], _ = d[1] / 2 + At / 4, b = Math.sin(_), h = Math.cos(_), m = 1; ; ) {
              m === f && (m = 0), t = c[m];
              var v = t[0], x = t[1] / 2 + At / 4, y = Math.sin(x), w = Math.cos(x), T = v - p, A = T >= 0 ? 1 : -1, E = A * T, S = E > At, Y = b * y;
              if (On.add(Math.atan2(Y * A * Math.sin(E), h * w + Y * Math.cos(E))), o += S ? T + A * oe : T, S ^ p >= n ^ v >= n) {
                var K = Zn(Pn(d), Pn(t));
                ni(K);
                var Ct = Zn(i, K);
                ni(Ct);
                var lt = (S ^ T >= 0 ? -1 : 1) * Ze(Ct[2]);
                (r > lt || r === lt && (K[0] || K[1])) && (s += S ^ T >= 0 ? 1 : -1);
              }
              if (!m++) break;
              p = v, b = y, h = w, d = t;
            }
        }
        return (o < -H || o < H && On < -H) ^ s & 1;
      }
      function lu(t) {
        var e = Math.cos(t), n = e > 0, r = W(e) > H, i = so(t, 6 * Tt);
        return ka(o, s, i, n ? [0, -t] : [-At, t - At]);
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
              var v = [h, m], x, y = o(h, m), w = n ? y ? 0 : l(h, m) : y ? l(h + (h < 0 ? At : -At), m) : 0;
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
          var p = Pn(c), _ = Pn(f), b = [1, 0, 0], h = Zn(p, _), m = ti(h, h), v = h[0], x = m - v * v;
          if (!x) return !d && c;
          var y = e * m / x, w = -e * v / x, T = Zn(b, h), A = ei(b, y), E = ei(h, w);
          to(A, E);
          var S = T, Y = ti(A, S), K = ti(S, S), Ct = Y * Y - K * (ti(A, A) - 1);
          if (!(Ct < 0)) {
            var lt = Math.sqrt(Ct), gt = ei(S, (-Y - lt) / K);
            if (to(gt, A), gt = ri(gt), !d) return gt;
            var D = c[0], Q = f[0], it = c[1], B = f[1], et;
            Q < D && (et = D, D = Q, Q = et);
            var Pt = Q - D, Zt = W(Pt - At) < H, ne = Zt || Pt < H;
            if (!Zt && B < it && (et = it, it = B, B = et), ne ? Zt ? it + B > 0 ^ gt[1] < (W(gt[0] - D) < H ? it : B) : it <= gt[1] && gt[1] <= B : Pt > At ^ (D <= gt[0] && gt[0] <= Q)) {
              var se = ei(S, (-Y + lt) / K);
              return to(se, A), [gt, ri(se)];
            }
          }
        }
        function l(c, f) {
          var d = n ? t : At - t, p = 0;
          return c < -d ? p |= 1 : c > d && (p |= 2), f < -d ? p |= 4 : f > d && (p |= 8), p;
        }
      }
      function $a(t, e, n, r) {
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
      var si = 1e9;
      u.geo.clipExtent = function() {
        var t, e, n, r, i, o, s = {
          stream: function(a) {
            return i && (i.valid = !1), i = o(a), i.valid = !0, i;
          },
          extent: function(a) {
            return arguments.length ? (o = Ea(t = +a[0][0], e = +a[0][1], n = +a[1][0], r = +a[1][1]), i && (i.valid = !1, i = null), s) : [[t, e], [n, r]];
          }
        };
        return s.extent([[0, 0], [960, 500]]);
      };
      function Ea(t, e, n, r) {
        return function(a) {
          var l = a, c = Sa(), f = $a(t, e, n, r), d, p, _, b = {
            point: x,
            lineStart: Ct,
            lineEnd: lt,
            polygonStart: function() {
              a = c, d = [], p = [], K = !0;
            },
            polygonEnd: function() {
              a = l, d = u.merge(d);
              var D = h([t, r]), Q = K && D, it = d.length;
              (Q || it) && (a.polygonStart(), Q && (a.lineStart(), m(null, null, 1, a), a.lineEnd()), it && xa(d, o, D, m, a), a.polygonEnd()), d = p = _ = null;
            }
          };
          function h(D) {
            for (var Q = 0, it = p.length, B = D[1], et = 0; et < it; ++et)
              for (var Pt = 1, Zt = p[et], ne = Zt.length, se = Zt[0], de; Pt < ne; ++Pt)
                de = Zt[Pt], se[1] <= B ? de[1] > B && vn(se, de, D) > 0 && ++Q : de[1] <= B && vn(se, de, D) < 0 && --Q, se = de;
            return Q !== 0;
          }
          function m(D, Q, it, B) {
            var et = 0, Pt = 0;
            if (D == null || (et = i(D, it)) !== (Pt = i(Q, it)) || s(D, Q) < 0 ^ it > 0)
              do
                B.point(et === 0 || et === 3 ? t : n, et > 1 ? r : e);
              while ((et = (et + it + 4) % 4) !== Pt);
            else
              B.point(Q[0], Q[1]);
          }
          function v(D, Q) {
            return t <= D && D <= n && e <= Q && Q <= r;
          }
          function x(D, Q) {
            v(D, Q) && a.point(D, Q);
          }
          var y, w, T, A, E, S, Y, K;
          function Ct() {
            b.point = gt, p && p.push(_ = []), Y = !0, S = !1, A = E = NaN;
          }
          function lt() {
            d && (gt(y, w), T && S && c.rejoin(), d.push(c.buffer())), b.point = x, S && a.lineEnd();
          }
          function gt(D, Q) {
            D = Math.max(-si, Math.min(si, D)), Q = Math.max(-si, Math.min(si, Q));
            var it = v(D, Q);
            if (p && _.push([D, Q]), Y)
              y = D, w = Q, T = it, Y = !1, it && (a.lineStart(), a.point(D, Q));
            else if (it && S) a.point(D, Q);
            else {
              var B = {
                a: {
                  x: A,
                  y: E
                },
                b: {
                  x: D,
                  y: Q
                }
              };
              f(B) ? (S || (a.lineStart(), a.point(B.a.x, B.a.y)), a.point(B.b.x, B.b.y), it || a.lineEnd(), K = !1) : it && (a.lineStart(), a.point(D, Q), K = !1);
            }
            A = D, E = Q, S = it;
          }
          return b;
        };
        function i(a, l) {
          return W(a[0] - t) < H ? l > 0 ? 0 : 3 : W(a[0] - n) < H ? l > 0 ? 2 : 1 : W(a[1] - e) < H ? l > 0 ? 1 : 0 : l > 0 ? 3 : 2;
        }
        function o(a, l) {
          return s(a.x, l.x);
        }
        function s(a, l) {
          var c = i(a, 1), f = i(l, 1);
          return c !== f ? c - f : c === 0 ? l[1] - a[1] : c === 1 ? a[0] - l[0] : c === 2 ? a[1] - l[1] : l[0] - a[0];
        }
      }
      function no(t) {
        var e = 0, n = At / 3, r = oo(t), i = r(e, n);
        return i.parallels = function(o) {
          return arguments.length ? r(e = o[0] * At / 180, n = o[1] * At / 180) : [e / At * 180, n / At * 180];
        }, i;
      }
      function za(t, e) {
        var n = Math.sin(t), r = (n + Math.sin(e)) / 2, i = 1 + n * (2 * r - n), o = Math.sqrt(i) / r;
        function s(a, l) {
          var c = Math.sqrt(i - 2 * r * Math.sin(l)) / r;
          return [c * Math.sin(a *= r), o - c * Math.cos(a)];
        }
        return s.invert = function(a, l) {
          var c = o - l;
          return [Math.atan2(a, c) / r, Ze((i - (a * a + c * c) * r * r) / (2 * r))];
        }, s;
      }
      (u.geo.conicEqualArea = function() {
        return no(za);
      }).raw = za, u.geo.albers = function() {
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
      var ro, io, xn = {
        point: ft,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: function() {
          io = 0, xn.lineStart = uu;
        },
        polygonEnd: function() {
          xn.lineStart = xn.lineEnd = xn.point = ft, ro += W(io / 2);
        }
      };
      function uu() {
        var t, e, n, r;
        xn.point = function(o, s) {
          xn.point = i, t = n = o, e = r = s;
        };
        function i(o, s) {
          io += r * o - n * s, n = o, r = s;
        }
        xn.lineEnd = function() {
          i(t, e);
        };
      }
      var li, ui, ci, fi, cu = {
        point: fu,
        lineStart: ft,
        lineEnd: ft,
        polygonStart: ft,
        polygonEnd: ft
      };
      function fu(t, e) {
        t < li && (li = t), t > ci && (ci = t), e < ui && (ui = e), e > fi && (fi = e);
      }
      function du() {
        var t = Aa(4.5), e = [], n = {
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
            return t = Aa(l), n;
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
      function Aa(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var en = {
        point: qn,
        lineStart: Na,
        lineEnd: Ta,
        polygonStart: function() {
          en.lineStart = pu;
        },
        polygonEnd: function() {
          en.point = qn, en.lineStart = Na, en.lineEnd = Ta;
        }
      };
      function qn(t, e) {
        Fn += t, Ln += e, ++mn;
      }
      function Na() {
        var t, e;
        en.point = function(r, i) {
          en.point = n, qn(t = r, e = i);
        };
        function n(r, i) {
          var o = r - t, s = i - e, a = Math.sqrt(o * o + s * s);
          yn += a * (t + r) / 2, wn += a * (e + i) / 2, ln += a, qn(t = r, e = i);
        }
      }
      function Ta() {
        en.point = qn;
      }
      function pu() {
        var t, e, n, r;
        en.point = function(o, s) {
          en.point = i, qn(t = n = o, e = r = s);
        };
        function i(o, s) {
          var a = o - n, l = s - r, c = Math.sqrt(a * a + l * l);
          yn += c * (n + o) / 2, wn += c * (r + s) / 2, ln += c, c = r * o - n * s, Kn += c * (n + o), Jn += c * (r + s), bn += c * 3, qn(n = o, r = s);
        }
        en.lineEnd = function() {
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
      function Ra(t) {
        var e = 0.5, n = Math.cos(30 * Tt), r = 16;
        function i(l) {
          return (r ? s : o)(l);
        }
        function o(l) {
          return Pa(l, function(c, f) {
            c = t(c, f), l.point(c[0], c[1]);
          });
        }
        function s(l) {
          var c, f, d, p, _, b, h, m, v, x, y, w, T = {
            point: A,
            lineStart: E,
            lineEnd: Y,
            polygonStart: function() {
              l.polygonStart(), T.lineStart = K;
            },
            polygonEnd: function() {
              l.polygonEnd(), T.lineStart = E;
            }
          };
          function A(gt, D) {
            gt = t(gt, D), l.point(gt[0], gt[1]);
          }
          function E() {
            m = NaN, T.point = S, l.lineStart();
          }
          function S(gt, D) {
            var Q = Pn([gt, D]), it = t(gt, D);
            a(m, v, h, x, y, w, m = it[0], v = it[1], h = gt, x = Q[0], y = Q[1], w = Q[2], r, l), l.point(m, v);
          }
          function Y() {
            T.point = A, l.lineEnd();
          }
          function K() {
            E(), T.point = Ct, T.lineEnd = lt;
          }
          function Ct(gt, D) {
            S(c = gt, D), f = m, d = v, p = x, _ = y, b = w, T.point = S;
          }
          function lt() {
            a(m, v, h, x, y, w, f, d, c, p, _, b, r, l), T.lineEnd = Y, Y();
          }
          return T;
        }
        function a(l, c, f, d, p, _, b, h, m, v, x, y, w, T) {
          var A = b - l, E = h - c, S = A * A + E * E;
          if (S > 4 * e && w--) {
            var Y = d + v, K = p + x, Ct = _ + y, lt = Math.sqrt(Y * Y + K * K + Ct * Ct), gt = Math.asin(Ct /= lt), D = W(W(Ct) - 1) < H || W(f - m) < H ? (f + m) / 2 : Math.atan2(K, Y), Q = t(D, gt), it = Q[0], B = Q[1], et = it - l, Pt = B - c, Zt = E * et - A * Pt;
            (Zt * Zt / S > e || W((A * et + E * Pt) / S - 0.5) > 0.3 || d * v + p * x + _ * y < n) && (a(l, c, f, d, p, _, it, B, D, Y /= lt, K /= lt, Ct, w, T), T.point(it, B), a(it, B, D, Y, K, Ct, b, h, m, v, x, y, w, T));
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
          return ro = 0, u.geo.stream(l, r(xn)), ro;
        }, s.centroid = function(l) {
          return Fn = Ln = mn = yn = wn = ln = Kn = Jn = bn = 0, u.geo.stream(l, r(en)), bn ? [Kn / bn, Jn / bn] : ln ? [yn / ln, wn / ln] : mn ? [Fn / mn, Ln / mn] : [NaN, NaN];
        }, s.bounds = function(l) {
          return ci = fi = -(li = ui = 1 / 0), u.geo.stream(l, r(cu)), [[li, ui], [ci, fi]];
        }, s.projection = function(l) {
          return arguments.length ? (r = (e = l) ? l.stream || gu(l) : $t, a()) : e;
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
        var e = Ra(function(n, r) {
          return t([n * re, r * re]);
        });
        return function(n) {
          return Fa(e(n));
        };
      }
      u.geo.transform = function(t) {
        return {
          stream: function(e) {
            var n = new Oa(e);
            for (var r in t) n[r] = t[r];
            return n;
          }
        };
      };
      function Oa(t) {
        this.stream = t;
      }
      Oa.prototype = {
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
      function Pa(t, e) {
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
      u.geo.projection = Mn, u.geo.projectionMutator = oo;
      function Mn(t) {
        return oo(function() {
          return t;
        })();
      }
      function oo(t) {
        var e, n, r, i = Ra(function(S, Y) {
          return S = e(S, Y), [S[0] * o + _, b - S[1] * o];
        }), o = 150, s = 480, a = 250, l = 0, c = 0, f = 0, d = 0, p = 0, _, b, h = Ca, m = $t, v = null, x = null, y;
        function w(S) {
          return S = r(S[0] * Tt, S[1] * Tt), [S[0] * o + _, b - S[1] * o];
        }
        function T(S) {
          return S = r.invert((S[0] - _) / o, (b - S[1]) / o), S && [S[0] * re, S[1] * re];
        }
        w.stream = function(S) {
          return y && (y.valid = !1), y = Fa(h(n, i(m(S)))), y.valid = !0, y;
        }, w.clipAngle = function(S) {
          return arguments.length ? (h = S == null ? (v = S, Ca) : lu((v = +S) * Tt), E()) : v;
        }, w.clipExtent = function(S) {
          return arguments.length ? (x = S, m = S ? Ea(S[0][0], S[0][1], S[1][0], S[1][1]) : $t, E()) : x;
        }, w.scale = function(S) {
          return arguments.length ? (o = +S, A()) : o;
        }, w.translate = function(S) {
          return arguments.length ? (s = +S[0], a = +S[1], A()) : [s, a];
        }, w.center = function(S) {
          return arguments.length ? (l = S[0] % 360 * Tt, c = S[1] % 360 * Tt, A()) : [l * re, c * re];
        }, w.rotate = function(S) {
          return arguments.length ? (f = S[0] % 360 * Tt, d = S[1] % 360 * Tt, p = S.length > 2 ? S[2] % 360 * Tt : 0, A()) : [f * re, d * re, p * re];
        }, u.rebind(w, i, "precision");
        function A() {
          r = ba(n = ao(f, d, p), e);
          var S = e(l, c);
          return _ = s - S[0] * o, b = a + S[1] * o, E();
        }
        function E() {
          return y && (y.valid = !1, y = null), w;
        }
        return function() {
          return e = t.apply(this, arguments), w.invert = e.invert && T, A();
        };
      }
      function Fa(t) {
        return Pa(t, function(e, n) {
          t.point(e * Tt, n * Tt);
        });
      }
      function br(t, e) {
        return [t, e];
      }
      (u.geo.equirectangular = function() {
        return Mn(br);
      }).raw = br.invert = br, u.geo.rotation = function(t) {
        t = ao(t[0] % 360 * Tt, t[1] * Tt, t.length > 2 ? t[2] * Tt : 0);
        function e(n) {
          return n = t(n[0] * Tt, n[1] * Tt), n[0] *= re, n[1] *= re, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * Tt, n[1] * Tt), n[0] *= re, n[1] *= re, n;
        }, e;
      };
      function La(t, e) {
        return [t > At ? t - oe : t < -At ? t + oe : t, e];
      }
      La.invert = br;
      function ao(t, e, n) {
        return t ? e || n ? ba(Da(t), Ba(e, n)) : Da(t) : e || n ? Ba(e, n) : La;
      }
      function qa(t) {
        return function(e, n) {
          return e += t, [e > At ? e - oe : e < -At ? e + oe : e, n];
        };
      }
      function Da(t) {
        var e = qa(t);
        return e.invert = qa(-t), e;
      }
      function Ba(t, e) {
        var n = Math.cos(t), r = Math.sin(t), i = Math.cos(e), o = Math.sin(e);
        function s(a, l) {
          var c = Math.cos(l), f = Math.cos(a) * c, d = Math.sin(a) * c, p = Math.sin(l), _ = p * n + f * r;
          return [Math.atan2(d * i - _ * o, f * n - p * r), Ze(_ * i + d * o)];
        }
        return s.invert = function(a, l) {
          var c = Math.cos(l), f = Math.cos(a) * c, d = Math.sin(a) * c, p = Math.sin(l), _ = p * i - d * o;
          return [Math.atan2(d * i + p * o, f * n + _ * r), Ze(_ * n - f * r)];
        }, s;
      }
      u.geo.circle = function() {
        var t = [0, 0], e, n = 6, r;
        function i() {
          var o = typeof t == "function" ? t.apply(this, arguments) : t, s = ao(-o[0] * Tt, -o[1] * Tt, 0).invert, a = [];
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
          return arguments.length ? (r = so((e = +o) * Tt, n * Tt), i) : e;
        }, i.precision = function(o) {
          return arguments.length ? (r = so(e * Tt, (n = +o) * Tt), i) : n;
        }, i.angle(90);
      };
      function so(t, e) {
        var n = Math.cos(t), r = Math.sin(t);
        return function(i, o, s, a) {
          var l = s * e;
          i != null ? (i = Ia(n, i), o = Ia(n, o), (s > 0 ? i < o : i > o) && (i += s * oe)) : (i = t + s * oe, o = t - 0.5 * l);
          for (var c, f = i; s > 0 ? f > o : f < o; f -= l)
            a.point((c = ri([n, -r * Math.cos(f), -r * Math.sin(f)]))[0], c[1]);
        };
      }
      function Ia(t, e) {
        var n = Pn(e);
        n[0] -= t, ni(n);
        var r = An(-n[1]);
        return ((-n[2] < 0 ? -r : r) + 2 * Math.PI - H) % (2 * Math.PI);
      }
      u.geo.distance = function(t, e) {
        var n = (e[0] - t[0]) * Tt, r = t[1] * Tt, i = e[1] * Tt, o = Math.sin(n), s = Math.cos(n), a = Math.sin(r), l = Math.cos(r), c = Math.sin(i), f = Math.cos(i), d;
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
            return W(y % f) > H;
          }).map(p)).concat(u.range(Math.ceil(o / c) * c, i, c).filter(function(y) {
            return W(y % d) > H;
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
          return arguments.length ? (m = +y, p = ja(o, i, 90), _ = Ha(e, t, m), b = ja(a, s, 90), h = Ha(r, n, m), v) : m;
        }, v.majorExtent([[-180, -90 + H], [180, 90 - H]]).minorExtent([[-180, -80 - H], [180, 80 + H]]);
      };
      function ja(t, e, n) {
        var r = u.range(t, e - H, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [i, o];
          });
        };
      }
      function Ha(t, e, n) {
        var r = u.range(t, e - H, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [o, i];
          });
        };
      }
      function lo(t) {
        return t.source;
      }
      function uo(t) {
        return t.target;
      }
      u.geo.greatArc = function() {
        var t = lo, e, n = uo, r;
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
        return mu(t[0] * Tt, t[1] * Tt, e[0] * Tt, e[1] * Tt);
      };
      function mu(t, e, n, r) {
        var i = Math.cos(e), o = Math.sin(e), s = Math.cos(r), a = Math.sin(r), l = i * Math.cos(t), c = i * Math.sin(t), f = s * Math.cos(n), d = s * Math.sin(n), p = 2 * Math.asin(Math.sqrt(an(r - e) + i * s * an(n - t))), _ = 1 / Math.sin(p), b = p ? function(h) {
          var m = Math.sin(h *= p) * _, v = Math.sin(p - h) * _, x = v * l + m * f, y = v * c + m * d, w = v * o + m * a;
          return [Math.atan2(y, x) * re, Math.atan2(w, Math.sqrt(x * x + y * y)) * re];
        } : function() {
          return [t * re, e * re];
        };
        return b.distance = p, b;
      }
      u.geo.length = function(t) {
        return co = 0, u.geo.stream(t, tr), co;
      };
      var co, tr = {
        sphere: ft,
        point: ft,
        lineStart: _u,
        lineEnd: ft,
        polygonStart: ft,
        polygonEnd: ft
      };
      function _u() {
        var t, e, n;
        tr.point = function(i, o) {
          t = i * Tt, e = Math.sin(o *= Tt), n = Math.cos(o), tr.point = r;
        }, tr.lineEnd = function() {
          tr.point = tr.lineEnd = ft;
        };
        function r(i, o) {
          var s = Math.sin(o *= Tt), a = Math.cos(o), l = W((i *= Tt) - t), c = Math.cos(l);
          co += Math.atan2(Math.sqrt((l = a * Math.sin(l)) * l + (l = n * s - e * a * c) * l), e * s + n * a * c), t = i, e = s, n = a;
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
      var Ua = xr(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (u.geo.azimuthalEqualArea = function() {
        return Mn(Ua);
      }).raw = Ua;
      var Ga = xr(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, $t);
      (u.geo.azimuthalEquidistant = function() {
        return Mn(Ga);
      }).raw = Ga;
      function Ya(t, e) {
        var n = Math.cos(t), r = function(a) {
          return Math.tan(At / 4 + a / 2);
        }, i = t === e ? Math.sin(t) : Math.log(n / Math.cos(e)) / Math.log(r(e) / r(t)), o = n * Math.pow(r(t), i) / i;
        if (!i) return di;
        function s(a, l) {
          o > 0 ? l < -ae + H && (l = -ae + H) : l > ae - H && (l = ae - H);
          var c = o / Math.pow(r(l), i);
          return [c * Math.sin(i * a), o - c * Math.cos(i * a)];
        }
        return s.invert = function(a, l) {
          var c = o - l, f = Le(i) * Math.sqrt(a * a + c * c);
          return [Math.atan2(a, c) / i, 2 * Math.atan(Math.pow(o / f, 1 / i)) - ae];
        }, s;
      }
      (u.geo.conicConformal = function() {
        return no(Ya);
      }).raw = Ya;
      function Wa(t, e) {
        var n = Math.cos(t), r = t === e ? Math.sin(t) : (n - Math.cos(e)) / (e - t), i = n / r + t;
        if (W(r) < H) return br;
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
        return no(Wa);
      }).raw = Wa;
      var Va = xr(function(t) {
        return 1 / t;
      }, Math.atan);
      (u.geo.gnomonic = function() {
        return Mn(Va);
      }).raw = Va;
      function di(t, e) {
        return [t, Math.log(Math.tan(At / 4 + e / 2))];
      }
      di.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - ae];
      };
      function Qa(t) {
        var e = Mn(t), n = e.scale, r = e.translate, i = e.clipExtent, o;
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
              var l = At * n(), c = r();
              i([[c[0] - l, c[1] - l], [c[0] + l, c[1] + l]]);
            }
          } else o && (a = null);
          return a;
        }, e.clipExtent(null);
      }
      (u.geo.mercator = function() {
        return Qa(di);
      }).raw = di;
      var Xa = xr(function() {
        return 1;
      }, Math.asin);
      (u.geo.orthographic = function() {
        return Mn(Xa);
      }).raw = Xa;
      var Za = xr(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (u.geo.stereographic = function() {
        return Mn(Za);
      }).raw = Za;
      function fo(t, e) {
        return [Math.log(Math.tan(At / 4 + e / 2)), -t];
      }
      fo.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - ae];
      }, (u.geo.transverseMercator = function() {
        var t = Qa(fo), e = t.center, n = t.rotate;
        return t.center = function(r) {
          return r ? e([-r[1], r[0]]) : (r = e(), [r[1], -r[0]]);
        }, t.rotate = function(r) {
          return r ? n([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = n(), [r[0], r[1], r[2] - 90]);
        }, n([0, 0, 90]);
      }).raw = fo, u.geom = {};
      function er(t) {
        return t[0];
      }
      function Mr(t) {
        return t[1];
      }
      u.geom.hull = function(t) {
        var e = er, n = Mr;
        if (arguments.length) return r(t);
        function r(i) {
          if (i.length < 3) return [];
          var o = fe(e), s = fe(n), a, l = i.length, c = [], f = [];
          for (a = 0; a < l; a++)
            c.push([+o.call(this, i[a], a), +s.call(this, i[a], a), a]);
          for (c.sort(vu), a = 0; a < l; a++) f.push([c[a][0], -c[a][1]]);
          var d = Ka(c), p = Ka(f), _ = p[0] === d[0], b = p[p.length - 1] === d[d.length - 1], h = [];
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
      function Ka(t) {
        for (var e = t.length, n = [0, 1], r = 2, i = 2; i < e; i++) {
          for (; r > 1 && vn(t[n[r - 2]], t[n[r - 1]], t[i]) <= 0; ) --r;
          n[r++] = i;
        }
        return n.slice(0, r);
      }
      function vu(t, e) {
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
        for (var e, n = Ja(t), r = -1, i = this.length - Ja(this), o, s, a = this[i - 1], l, c, f; ++r < i; ) {
          for (e = t.slice(), t.length = 0, l = this[r], c = e[(s = e.length - n) - 1], o = -1; ++o < s; )
            f = e[o], po(f, a, l) ? (po(c, a, l) || t.push(ho(c, f, a, l)), t.push(f)) : po(c, a, l) && t.push(ho(c, f, a, l)), c = f;
          n && t.push(t[0]), a = l;
        }
        return t;
      };
      function po(t, e, n) {
        return (n[0] - e[0]) * (t[1] - e[1]) < (n[1] - e[1]) * (t[0] - e[0]);
      }
      function ho(t, e, n, r) {
        var i = t[0], o = n[0], s = e[0] - i, a = r[0] - o, l = t[1], c = n[1], f = e[1] - l, d = r[1] - c, p = (a * (l - c) - d * (i - o)) / (d * s - a * f);
        return [i + p * s, l + p * f];
      }
      function Ja(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var nr, Dn, rr, ts = [], go, kr, es = [];
      function yu() {
        mi(this), this.edge = this.site = this.circle = null;
      }
      function ns(t) {
        var e = ts.pop() || new yu();
        return e.site = t, e;
      }
      function mo(t) {
        or(t), rr.remove(t), ts.push(t), mi(t);
      }
      function wu(t) {
        var e = t.circle, n = e.x, r = e.cy, i = {
          x: n,
          y: r
        }, o = t.P, s = t.N, a = [t];
        mo(t);
        for (var l = o; l.circle && W(n - l.circle.x) < H && W(r - l.circle.cy) < H; )
          o = l.P, a.unshift(l), mo(l), l = o;
        a.unshift(l), or(l);
        for (var c = s; c.circle && W(n - c.circle.x) < H && W(r - c.circle.cy) < H; )
          s = c.N, a.push(c), mo(c), c = s;
        a.push(c), or(c);
        var f = a.length, d;
        for (d = 1; d < f; ++d)
          c = a[d], l = a[d - 1], hi(c.edge, l.site, c.site, i);
        l = a[0], c = a[f - 1], c.edge = Sr(l.site, c.site, null, i), ir(l), ir(c);
      }
      function bu(t) {
        for (var e = t.x, n = t.y, r, i, o, s, a = rr._; a; )
          if (o = rs(a, n) - e, o > H) a = a.L;
          else if (s = e - xu(a, n), s > H) {
            if (!a.R) {
              r = a;
              break;
            }
            a = a.R;
          } else {
            o > -H ? (r = a.P, i = a) : s > -H ? (r = a, i = a.N) : r = i = a;
            break;
          }
        var l = ns(t);
        if (rr.insert(r, l), !(!r && !i)) {
          if (r === i) {
            or(r), i = ns(r.site), rr.insert(l, i), l.edge = i.edge = Sr(r.site, l.site), ir(r), ir(i);
            return;
          }
          if (!i) {
            l.edge = Sr(r.site, l.site);
            return;
          }
          or(r), or(i);
          var c = r.site, f = c.x, d = c.y, p = t.x - f, _ = t.y - d, b = i.site, h = b.x - f, m = b.y - d, v = 2 * (p * m - _ * h), x = p * p + _ * _, y = h * h + m * m, w = {
            x: (m * x - _ * y) / v + f,
            y: (p * y - h * x) / v + d
          };
          hi(i.edge, c, b, w), l.edge = Sr(c, t, null, w), i.edge = Sr(t, b, null, w), ir(r), ir(i);
        }
      }
      function rs(t, e) {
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
        if (n) return rs(n, e);
        var r = t.site;
        return r.y === e ? r.x : 1 / 0;
      }
      function is(t) {
        this.site = t, this.edges = [];
      }
      is.prototype.prepare = function() {
        for (var t = this.edges, e = t.length, n; e--; )
          n = t[e].edge, (!n.b || !n.a) && t.splice(e, 1);
        return t.sort(os), t.length;
      };
      function Mu(t) {
        for (var e = t[0][0], n = t[1][0], r = t[0][1], i = t[1][1], o, s, a, l, c = Dn, f = c.length, d, p, _, b, h, m; f--; )
          if (d = c[f], !(!d || !d.prepare()))
            for (_ = d.edges, b = _.length, p = 0; p < b; )
              m = _[p].end(), a = m.x, l = m.y, h = _[++p % b].start(), o = h.x, s = h.y, (W(a - o) > H || W(l - s) > H) && (_.splice(p, 0, new gi($u(d.site, m, W(a - e) < H && i - l > H ? {
                x: e,
                y: W(o - e) < H ? s : i
              } : W(l - i) < H && n - a > H ? {
                x: W(s - i) < H ? o : n,
                y: i
              } : W(a - n) < H && l - r > H ? {
                x: n,
                y: W(o - n) < H ? s : r
              } : W(l - r) < H && a - e > H ? {
                x: W(s - r) < H ? o : e,
                y: r
              } : null), d.site, null)), ++b);
      }
      function os(t, e) {
        return e.angle - t.angle;
      }
      function ku() {
        mi(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function ir(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var r = e.site, i = t.site, o = n.site;
          if (r !== o) {
            var s = i.x, a = i.y, l = r.x - s, c = r.y - a, f = o.x - s, m = o.y - a, d = 2 * (l * m - c * f);
            if (!(d >= -Xt)) {
              var p = l * l + c * c, _ = f * f + m * m, b = (m * p - c * _) / d, h = (l * _ - f * p) / d, m = h + a, v = es.pop() || new ku();
              v.arc = t, v.site = i, v.x = b + s, v.y = m + Math.sqrt(b * b + h * h), v.cy = m, t.circle = v;
              for (var x = null, y = kr._; y; )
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
              kr.insert(x, v), x || (go = v);
            }
          }
        }
      }
      function or(t) {
        var e = t.circle;
        e && (e.P || (go = e.N), kr.remove(e), es.push(e), mi(e), t.circle = null);
      }
      function Su(t) {
        for (var e = nr, n = $a(t[0][0], t[0][1], t[1][0], t[1][1]), r = e.length, i; r--; )
          i = e[r], (!Cu(i, t) || !n(i) || W(i.a.x - i.b.x) < H && W(i.a.y - i.b.y) < H) && (i.a = i.b = null, e.splice(r, 1));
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
      function as(t, e) {
        this.l = t, this.r = e, this.a = this.b = null;
      }
      function Sr(t, e, n, r) {
        var i = new as(t, e);
        return nr.push(i), n && hi(i, t, e, n), r && hi(i, e, t, r), Dn[t.i].edges.push(new gi(i, t, e)), Dn[e.i].edges.push(new gi(i, e, t)), i;
      }
      function $u(t, e, n) {
        var r = new as(t, null);
        return r.a = e, r.b = n, nr.push(r), r;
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
      function _o() {
        this._ = null;
      }
      function mi(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      _o.prototype = {
        insert: function(t, e) {
          var n, r, i;
          if (t) {
            if (e.P = t, e.N = t.N, t.N && (t.N.P = e), t.N = e, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = e;
            } else
              t.R = e;
            n = t;
          } else this._ ? (t = ss(this._), e.P = null, e.N = t, t.P = t.L = e, n = t) : (e.P = e.N = null, this._ = e, n = null);
          for (e.L = e.R = null, e.U = n, e.C = !0, t = e; n && n.C; )
            r = n.U, n === r.L ? (i = r.R, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.R && (Cr(this, n), t = n, n = t.U), n.C = !1, r.C = !0, $r(this, r))) : (i = r.L, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.L && ($r(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Cr(this, r))), n = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var e = t.U, n, r = t.L, i = t.R, o, s;
          if (r ? i ? o = ss(i) : o = r : o = i, e ? e.L === t ? e.L = o : e.R = o : this._ = o, r && i ? (s = o.C, o.C = t.C, o.L = r, r.U = o, o !== i ? (e = o.U, o.U = t.U, t = o.R, e.L = t, o.R = i, i.U = o) : (o.U = e, e = o, t = o.R)) : (s = t.C, t = o), t && (t.U = e), !s) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === e.L) {
                if (n = e.R, n.C && (n.C = !1, e.C = !0, Cr(this, e), n = e.R), n.L && n.L.C || n.R && n.R.C) {
                  (!n.R || !n.R.C) && (n.L.C = !1, n.C = !0, $r(this, n), n = e.R), n.C = e.C, e.C = n.R.C = !1, Cr(this, e), t = this._;
                  break;
                }
              } else if (n = e.L, n.C && (n.C = !1, e.C = !0, $r(this, e), n = e.L), n.L && n.L.C || n.R && n.R.C) {
                (!n.L || !n.L.C) && (n.R.C = !1, n.C = !0, Cr(this, n), n = e.L), n.C = e.C, e.C = n.L.C = !1, $r(this, e), t = this._;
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
      function $r(t, e) {
        var n = e, r = e.L, i = n.U;
        i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.L = r.R, n.L && (n.L.U = n), r.R = n;
      }
      function ss(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function vo(t, e) {
        var n = t.sort(Eu).pop(), r, i, o;
        for (nr = [], Dn = new Array(t.length), rr = new _o(), kr = new _o(); ; )
          if (o = go, n && (!o || n.y < o.y || n.y === o.y && n.x < o.x))
            (n.x !== r || n.y !== i) && (Dn[n.i] = new is(n), bu(n), r = n.x, i = n.y), n = t.pop();
          else if (o)
            wu(o.arc);
          else
            break;
        e && (Su(e), Mu(e));
        var s = {
          cells: Dn,
          edges: nr
        };
        return rr = kr = nr = Dn = null, s;
      }
      function Eu(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      u.geom.voronoi = function(t) {
        var e = er, n = Mr, r = e, i = n, o = _i;
        if (t) return s(t);
        function s(l) {
          var c = new Array(l.length), f = o[0][0], d = o[0][1], p = o[1][0], _ = o[1][1];
          return vo(a(l), o).cells.forEach(function(b, h) {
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
              x: Math.round(r(c, f) / H) * H,
              y: Math.round(i(c, f) / H) * H,
              i: f
            };
          });
        }
        return s.links = function(l) {
          return vo(a(l)).edges.filter(function(c) {
            return c.l && c.r;
          }).map(function(c) {
            return {
              source: l[c.l.i],
              target: l[c.r.i]
            };
          });
        }, s.triangles = function(l) {
          var c = [];
          return vo(a(l)).cells.forEach(function(f, d) {
            for (var p = f.site, _ = f.edges.sort(os), b = -1, h = _.length, m, v = _[h - 1].edge, x = v.l === p ? v.r : v.l; ++b < h; )
              m = x, v = _[b].edge, x = v.l === p ? v.r : v.l, d < m.i && d < x.i && zu(p, m, x) < 0 && c.push([l[d], l[m.i], l[x.i]]);
          }), c;
        }, s.x = function(l) {
          return arguments.length ? (r = fe(e = l), s) : e;
        }, s.y = function(l) {
          return arguments.length ? (i = fe(n = l), s) : n;
        }, s.clipExtent = function(l) {
          return arguments.length ? (o = l ?? _i, s) : o === _i ? null : o;
        }, s.size = function(l) {
          return arguments.length ? s.clipExtent(l && [[0, 0], l]) : o === _i ? null : o && o[1];
        }, s;
      };
      var _i = [[-1e6, -1e6], [1e6, 1e6]];
      function zu(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      u.geom.delaunay = function(t) {
        return u.geom.voronoi().triangles(t);
      }, u.geom.quadtree = function(t, e, n, r, i) {
        var o = er, s = Mr, a;
        if (a = arguments.length)
          return o = Au, s = Nu, a === 3 && (i = n, r = e, n = e = 0), l(t);
        function l(c) {
          var f, d = fe(o), p = fe(s), _, b, h, m, v, x, y, w;
          if (e != null)
            v = e, x = n, y = r, w = i;
          else if (y = w = -(v = x = 1 / 0), _ = [], b = [], m = c.length, a) for (h = 0; h < m; ++h)
            f = c[h], f.x < v && (v = f.x), f.y < x && (x = f.y), f.x > y && (y = f.x), f.y > w && (w = f.y), _.push(f.x), b.push(f.y);
          else for (h = 0; h < m; ++h) {
            var T = +d(f = c[h], h), A = +p(f, h);
            T < v && (v = T), A < x && (x = A), T > y && (y = T), A > w && (w = A), _.push(T), b.push(A);
          }
          var E = y - v, S = w - x;
          E > S ? w = x + E : y = v + S;
          function Y(lt, gt, D, Q, it, B, et, Pt) {
            if (!(isNaN(D) || isNaN(Q)))
              if (lt.leaf) {
                var Zt = lt.x, ne = lt.y;
                if (Zt != null)
                  if (W(Zt - D) + W(ne - Q) < 0.01)
                    K(lt, gt, D, Q, it, B, et, Pt);
                  else {
                    var se = lt.point;
                    lt.x = lt.y = lt.point = null, K(lt, se, Zt, ne, it, B, et, Pt), K(lt, gt, D, Q, it, B, et, Pt);
                  }
                else
                  lt.x = D, lt.y = Q, lt.point = gt;
              } else
                K(lt, gt, D, Q, it, B, et, Pt);
          }
          function K(lt, gt, D, Q, it, B, et, Pt) {
            var Zt = (it + et) * 0.5, ne = (B + Pt) * 0.5, se = D >= Zt, de = Q >= ne, Oe = de << 1 | se;
            lt.leaf = !1, lt = lt.nodes[Oe] || (lt.nodes[Oe] = ls()), se ? it = Zt : et = Zt, de ? B = ne : Pt = ne, Y(lt, gt, D, Q, it, B, et, Pt);
          }
          var Ct = ls();
          if (Ct.add = function(lt) {
            Y(Ct, lt, +d(lt, ++h), +p(lt, h), v, x, y, w);
          }, Ct.visit = function(lt) {
            Er(lt, Ct, v, x, y, w);
          }, Ct.find = function(lt) {
            return Tu(Ct, lt[0], lt[1], v, x, y, w);
          }, h = -1, e == null) {
            for (; ++h < m; )
              Y(Ct, c[h], _[h], b[h], v, x, y, w);
            --h;
          } else c.forEach(Ct.add);
          return _ = b = c = f = null, Ct;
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
      function Au(t) {
        return t.x;
      }
      function Nu(t) {
        return t.y;
      }
      function ls() {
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
            for (var w = f.nodes, T = (d + _) * 0.5, A = (p + b) * 0.5, E = e >= T, S = n >= A, Y = S << 1 | E, K = Y + 4; Y < K; ++Y)
              if (f = w[Y & 3]) switch (Y & 3) {
                case 0:
                  c(f, d, p, T, A);
                  break;
                case 1:
                  c(f, T, p, _, A);
                  break;
                case 2:
                  c(f, d, A, T, b);
                  break;
                case 3:
                  c(f, T, A, _, b);
                  break;
              }
          }
        })(t, r, i, o, s), l;
      }
      u.interpolateRgb = yo;
      function yo(t, e) {
        t = u.rgb(t), e = u.rgb(e);
        var n = t.r, r = t.g, i = t.b, o = e.r - n, s = e.g - r, a = e.b - i;
        return function(l) {
          return "#" + Xn(Math.round(n + o * l)) + Xn(Math.round(r + s * l)) + Xn(Math.round(i + a * l));
        };
      }
      u.interpolateObject = us;
      function us(t, e) {
        var n = {}, r = {}, i;
        for (i in t)
          i in e ? n[i] = Bn(t[i], e[i]) : r[i] = t[i];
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
      u.interpolateString = cs;
      function cs(t, e) {
        var n = wo.lastIndex = bo.lastIndex = 0, r, i, o, s = -1, a = [], l = [];
        for (t = t + "", e = e + ""; (r = wo.exec(t)) && (i = bo.exec(e)); )
          (o = i.index) > n && (o = e.slice(n, o), a[s] ? a[s] += o : a[++s] = o), (r = r[0]) === (i = i[0]) ? a[s] ? a[s] += i : a[++s] = i : (a[++s] = null, l.push({
            i: s,
            x: _n(r, i)
          })), n = bo.lastIndex;
        return n < e.length && (o = e.slice(n), a[s] ? a[s] += o : a[++s] = o), a.length < 2 ? l[0] ? (e = l[0].x, function(c) {
          return e(c) + "";
        }) : function() {
          return e;
        } : (e = l.length, function(c) {
          for (var f = 0, d; f < e; ++f) a[(d = l[f]).i] = d.x(c);
          return a.join("");
        });
      }
      var wo = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, bo = new RegExp(wo.source, "g");
      u.interpolate = Bn;
      function Bn(t, e) {
        for (var n = u.interpolators.length, r; --n >= 0 && !(r = u.interpolators[n](t, e)); ) ;
        return r;
      }
      u.interpolators = [function(t, e) {
        var n = typeof e;
        return (n === "string" ? Ir.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? yo : cs : e instanceof sn ? yo : Array.isArray(e) ? vi : n === "object" && isNaN(e) ? us : _n)(t, e);
      }], u.interpolateArray = vi;
      function vi(t, e) {
        var n = [], r = [], i = t.length, o = e.length, s = Math.min(t.length, e.length), a;
        for (a = 0; a < s; ++a) n.push(Bn(t[a], e[a]));
        for (; a < i; ++a) r[a] = t[a];
        for (; a < o; ++a) r[a] = e[a];
        return function(l) {
          for (a = 0; a < s; ++a) r[a] = n[a](l);
          return r;
        };
      }
      var fs = function() {
        return $t;
      }, Ru = u.map({
        linear: fs,
        poly: Du,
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
        elastic: Hu,
        back: Uu,
        bounce: function() {
          return Gu;
        }
      }), Ou = u.map({
        in: $t,
        out: ds,
        "in-out": ps,
        "out-in": function(t) {
          return ps(ds(t));
        }
      });
      u.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, r = e >= 0 ? t.slice(e + 1) : "in";
        return n = Ru.get(n) || fs, r = Ou.get(r) || $t, Pu(r(n.apply(null, M.call(arguments, 1))));
      };
      function Pu(t) {
        return function(e) {
          return e <= 0 ? 0 : e >= 1 ? 1 : t(e);
        };
      }
      function ds(t) {
        return function(e) {
          return 1 - t(1 - e);
        };
      }
      function ps(t) {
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
      function qu(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var e = t * t, n = e * t;
        return 4 * (t < 0.5 ? n : 3 * (t - e) + n - 0.75);
      }
      function Du(t) {
        return function(e) {
          return Math.pow(e, t);
        };
      }
      function Bu(t) {
        return 1 - Math.cos(t * ae);
      }
      function Iu(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function ju(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function Hu(t, e) {
        var n;
        return arguments.length < 2 && (e = 0.45), arguments.length ? n = e / oe * Math.asin(1 / t) : (t = 1, n = e / 4), function(r) {
          return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - n) * oe / e);
        };
      }
      function Uu(t) {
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
          return ji(n + o * l, r + s * l, i + a * l) + "";
        };
      }
      u.interpolateHsl = Wu;
      function Wu(t, e) {
        t = u.hsl(t), e = u.hsl(e);
        var n = t.h, r = t.s, i = t.l, o = e.h - n, s = e.s - r, a = e.l - i;
        return isNaN(s) && (s = 0, r = isNaN(r) ? e.s : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(l) {
          return Bi(n + o * l, r + s * l, i + a * l) + "";
        };
      }
      u.interpolateLab = Vu;
      function Vu(t, e) {
        t = u.lab(t), e = u.lab(e);
        var n = t.l, r = t.a, i = t.b, o = e.l - n, s = e.a - r, a = e.b - i;
        return function(l) {
          return ta(n + o * l, r + s * l, i + a * l) + "";
        };
      }
      u.interpolateRound = hs;
      function hs(t, e) {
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
          return new gs(r ? r.matrix : Xu);
        })(t);
      };
      function gs(t) {
        var e = [t.a, t.b], n = [t.c, t.d], r = _s(e), i = ms(e, n), o = _s(Qu(n, e, -i)) || 0;
        e[0] * n[1] < n[0] * e[1] && (e[0] *= -1, e[1] *= -1, r *= -1, i *= -1), this.rotate = (r ? Math.atan2(e[1], e[0]) : Math.atan2(-n[0], n[1])) * re, this.translate = [t.e, t.f], this.scale = [r, o], this.skew = o ? Math.atan2(i, o) * re : 0;
      }
      gs.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function ms(t, e) {
        return t[0] * e[0] + t[1] * e[1];
      }
      function _s(t) {
        var e = Math.sqrt(ms(t, t));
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
      u.interpolateTransform = vs;
      function ar(t) {
        return t.length ? t.pop() + "," : "";
      }
      function Zu(t, e, n, r) {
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
      function Ku(t, e, n, r) {
        t !== e ? (t - e > 180 ? e += 360 : e - t > 180 && (t += 360), r.push({
          i: n.push(ar(n) + "rotate(", null, ")") - 2,
          x: _n(t, e)
        })) : e && n.push(ar(n) + "rotate(" + e + ")");
      }
      function Ju(t, e, n, r) {
        t !== e ? r.push({
          i: n.push(ar(n) + "skewX(", null, ")") - 2,
          x: _n(t, e)
        }) : e && n.push(ar(n) + "skewX(" + e + ")");
      }
      function tc(t, e, n, r) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var i = n.push(ar(n) + "scale(", null, ",", null, ")");
          r.push({
            i: i - 4,
            x: _n(t[0], e[0])
          }, {
            i: i - 2,
            x: _n(t[1], e[1])
          });
        } else (e[0] !== 1 || e[1] !== 1) && n.push(ar(n) + "scale(" + e + ")");
      }
      function vs(t, e) {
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
      function ys(t) {
        for (var e = [], n = t.parent; n != null; )
          e.push(t), t = n, n = n.parent;
        return e.push(t), e;
      }
      function ic(t, e) {
        if (t === e) return t;
        for (var n = ys(t), r = ys(e), i = n.pop(), o = r.pop(), s = null; i === o; )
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
          for (s && _.sort(function(Ct, lt) {
            return s(p[Ct], p[lt]);
          }), a && b.forEach(function(Ct, lt) {
            Ct.sort(function(gt, D) {
              return a(r[lt][gt], r[lt][D]);
            });
          }), h = (oe - o * i) / h, m = 0, x = -1; ++x < i; ) {
            for (v = m, y = -1; ++y < i; ) {
              var w = _[x], T = b[w][y], A = r[w][T], E = m, S = m += A * h;
              d[w + "-" + T] = {
                index: w,
                subindex: T,
                startAngle: E,
                endAngle: S,
                value: A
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
        var t = {}, e = u.dispatch("start", "tick", "end"), n, r = [1, 1], i, o, s = 0.9, a = uc, l = cc, c = -30, f = fc, d = 0.1, p = 0.64, _ = [], b = [], h, m, v;
        function x(w) {
          return function(T, A, E, S) {
            if (T.point !== w) {
              var Y = T.cx - w.x, K = T.cy - w.y, Ct = S - A, lt = Y * Y + K * K;
              if (Ct * Ct / p < lt) {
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
          var w = _.length, T = b.length, A, E, S, Y, K, Ct, lt, gt, D;
          for (E = 0; E < T; ++E)
            S = b[E], Y = S.source, K = S.target, gt = K.x - Y.x, D = K.y - Y.y, (Ct = gt * gt + D * D) && (Ct = o * m[E] * ((Ct = Math.sqrt(Ct)) - h[E]) / Ct, gt *= Ct, D *= Ct, K.x -= gt * (lt = Y.weight + K.weight ? Y.weight / (Y.weight + K.weight) : 0.5), K.y -= D * lt, Y.x += gt * (lt = 1 - lt), Y.y += D * lt);
          if ((lt = o * d) && (gt = r[0] / 2, D = r[1] / 2, E = -1, lt))
            for (; ++E < w; )
              S = _[E], S.x += (gt - S.x) * lt, S.y += (D - S.y) * lt;
          if (c)
            for (ws(A = u.geom.quadtree(_), o, v), E = -1; ++E < w; )
              (S = _[E]).fixed || A.visit(x(S));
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
          }), n = Wr(t.tick)), t) : o;
        }, t.start = function() {
          var w, T = _.length, A = b.length, E = r[0], S = r[1], Y, K;
          for (w = 0; w < T; ++w)
            (K = _[w]).index = w, K.weight = 0;
          for (w = 0; w < A; ++w)
            K = b[w], typeof K.source == "number" && (K.source = _[K.source]), typeof K.target == "number" && (K.target = _[K.target]), ++K.source.weight, ++K.target.weight;
          for (w = 0; w < T; ++w)
            K = _[w], isNaN(K.x) && (K.x = Ct("x", E)), isNaN(K.y) && (K.y = Ct("y", S)), isNaN(K.px) && (K.px = K.x), isNaN(K.py) && (K.py = K.y);
          if (h = [], typeof a == "function") for (w = 0; w < A; ++w) h[w] = +a.call(this, b[w], w);
          else for (w = 0; w < A; ++w) h[w] = a;
          if (m = [], typeof l == "function") for (w = 0; w < A; ++w) m[w] = +l.call(this, b[w], w);
          else for (w = 0; w < A; ++w) m[w] = l;
          if (v = [], typeof c == "function") for (w = 0; w < T; ++w) v[w] = +c.call(this, _[w], w);
          else for (w = 0; w < T; ++w) v[w] = c;
          function Ct(lt, gt) {
            if (!Y) {
              for (Y = new Array(T), it = 0; it < T; ++it)
                Y[it] = [];
              for (it = 0; it < A; ++it) {
                var D = b[it];
                Y[D.source.index].push(D.target), Y[D.target.index].push(D.source);
              }
            }
            for (var Q = Y[w], it = -1, B = Q.length, et; ++it < B; ) if (!isNaN(et = Q[it][lt])) return et;
            return Math.random() * gt;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (i || (i = u.behavior.drag().origin($t).on("dragstart.force", oc).on("drag.force", y).on("dragend.force", ac)), !arguments.length) return i;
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
      function ws(t, e, n) {
        var r = 0, i = 0;
        if (t.charge = 0, !t.leaf)
          for (var o = t.nodes, s = o.length, a = -1, l; ++a < s; )
            l = o[a], l != null && (ws(l, e, n), t.charge += l.charge, r += l.charge * l.cx, i += l.charge * l.cy);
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
          return un(i, function(d) {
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
          }), un(i, function(o) {
            var s;
            o.children || (o.value = +n.call(r, o, o.depth) || 0), (s = o.parent) && (s.value += o.value);
          })), i;
        }, r;
      };
      function zr(t, e) {
        return u.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = gc, t;
      }
      function Ar(t, e) {
        for (var n = [t]; (t = n.pop()) != null; )
          if (e(t), (i = t.children) && (r = i.length))
            for (var r, i; --r >= 0; ) n.push(i[r]);
      }
      function un(t, e) {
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
        }, zr(i, t);
      }, u.layout.pie = function() {
        var t = Number, e = bs, n = 0, r = oe, i = 0;
        function o(s) {
          var a = s.length, l = s.map(function(x, y) {
            return +t.call(o, x, y);
          }), c = +(typeof n == "function" ? n.apply(this, arguments) : n), f = (typeof r == "function" ? r.apply(this, arguments) : r) - c, d = Math.min(Math.abs(f) / a, +(typeof i == "function" ? i.apply(this, arguments) : i)), p = d * (f < 0 ? -1 : 1), _ = u.sum(l), b = _ ? (f - a * p) / _ : 0, h = u.range(a), m = [], v;
          return e != null && h.sort(e === bs ? function(x, y) {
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
      var bs = {};
      u.layout.stack = function() {
        var t = $t, e = xo, n = Mo, r = vc, i = mc, o = _c;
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
          return arguments.length ? (e = typeof a == "function" ? a : yc.get(a) || xo, s) : e;
        }, s.offset = function(a) {
          return arguments.length ? (n = typeof a == "function" ? a : wc.get(a) || Mo, s) : n;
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
        default: xo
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
        zero: Mo
      });
      function xo(t) {
        return u.range(t.length);
      }
      function Mo(t) {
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
          return arguments.length ? (n = fe(o), i) : n;
        }, i.bins = function(o) {
          return arguments.length ? (r = typeof o == "number" ? function(s) {
            return xs(s, o);
          } : fe(o), i) : r;
        }, i.frequency = function(o) {
          return arguments.length ? (t = !!o, i) : t;
        }, i;
      };
      function kc(t, e) {
        return xs(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function xs(t, e) {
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
          if (l.x = l.y = 0, un(l, function(_) {
            _.r = +d(_.value);
          }), un(l, Ss), e) {
            var p = e * (r ? 1 : Math.max(2 * l.r / c, 2 * l.r / f)) / 2;
            un(l, function(_) {
              _.r += p;
            }), un(l, Ss), un(l, function(_) {
              _.r -= p;
            });
          }
          return Cs(l, c / 2, f / 2, r ? 1 : 1 / Math.max(2 * l.r / c, 2 * l.r / f)), a;
        }
        return i.size = function(o) {
          return arguments.length ? (n = o, i) : n;
        }, i.radius = function(o) {
          return arguments.length ? (r = o == null || typeof o == "function" ? o : +o, i) : r;
        }, i.padding = function(o) {
          return arguments.length ? (e = +o, i) : e;
        }, zr(i, t);
      };
      function Cc(t, e) {
        return t.value - e.value;
      }
      function ko(t, e) {
        var n = t._pack_next;
        t._pack_next = e, e._pack_prev = t, e._pack_next = n, n._pack_prev = e;
      }
      function Ms(t, e) {
        t._pack_next = e, e._pack_prev = t;
      }
      function ks(t, e) {
        var n = e.x - t.x, r = e.y - t.y, i = t.r + e.r;
        return 0.999 * i * i > n * n + r * r;
      }
      function Ss(t) {
        if (!(e = t.children) || !(p = e.length)) return;
        var e, n = 1 / 0, r = -1 / 0, i = 1 / 0, o = -1 / 0, s, a, l, c, f, d, p;
        function _(w) {
          n = Math.min(w.x - w.r, n), r = Math.max(w.x + w.r, r), i = Math.min(w.y - w.r, i), o = Math.max(w.y + w.r, o);
        }
        if (e.forEach($c), s = e[0], s.x = -s.r, s.y = 0, _(s), p > 1 && (a = e[1], a.x = a.r, a.y = 0, _(a), p > 2))
          for (l = e[2], $s(s, a, l), _(l), ko(s, l), s._pack_prev = l, ko(l, a), a = s._pack_next, c = 3; c < p; c++) {
            $s(s, a, l = e[c]);
            var b = 0, h = 1, m = 1;
            for (f = a._pack_next; f !== a; f = f._pack_next, h++)
              if (ks(f, l)) {
                b = 1;
                break;
              }
            if (b == 1)
              for (d = s._pack_prev; d !== f._pack_prev && !ks(d, l); d = d._pack_prev, m++)
                ;
            b ? (h < m || h == m && a.r < s.r ? Ms(s, a = f) : Ms(s = d, a), c--) : (ko(s, l), a = l, _(l));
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
      function Cs(t, e, n, r) {
        var i = t.children;
        if (t.x = e += r * t.x, t.y = n += r * t.y, t.r *= r, i)
          for (var o = -1, s = i.length; ++o < s; ) Cs(i[o], e, n, r);
      }
      function $s(t, e, n) {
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
        var t = u.layout.hierarchy().sort(null).value(null), e = Es, n = [1, 1], r = null;
        function i(f, d) {
          var p = t.call(this, f, d), _ = p[0], b = o(_);
          if (un(b, s), b.parent.m = -b.z, Ar(b, a), r) Ar(_, c);
          else {
            var h = _, m = _, v = _;
            Ar(_, function(T) {
              T.x < h.x && (h = T), T.x > m.x && (m = T), T.depth > v.depth && (v = T);
            });
            var x = e(h, m) / 2 - h.x, y = n[0] / (m.x + e(m, h) / 2 + x), w = n[1] / (v.depth || 1);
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
            Ac(f);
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
            for (var _ = f, b = f, h = d, m = _.parent.children[0], v = _.m, x = b.m, y = h.m, w = m.m, T; h = Co(h), _ = So(_), h && _; )
              m = So(m), b = Co(b), b.a = f, T = h.z + y - _.z - v + e(h._, _._), T > 0 && (zc(Nc(h, f, p), f, T), v += T, x += T), y += h.m, v += _.m, w += m.m, x += b.m;
            h && !Co(b) && (b.t = h, b.m += y - x), _ && !So(m) && (m.t = _, m.m += v - w, p = f);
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
        }, zr(i, t);
      };
      function Es(t, e) {
        return t.parent == e.parent ? 1 : 2;
      }
      function So(t) {
        var e = t.children;
        return e.length ? e[0] : t.t;
      }
      function Co(t) {
        var e = t.children, n;
        return (n = e.length) ? e[n - 1] : t.t;
      }
      function zc(t, e, n) {
        var r = n / (e.i - t.i);
        e.c -= r, e.s += n, t.c += r, e.z += n, e.m += n;
      }
      function Ac(t) {
        for (var e = 0, n = 0, r = t.children, i = r.length, o; --i >= 0; )
          o = r[i], o.z += e, o.m += e, e += o.s + (n += o.c);
      }
      function Nc(t, e, n) {
        return t.a.parent === e.parent ? t.a : n;
      }
      u.layout.cluster = function() {
        var t = u.layout.hierarchy().sort(null).value(null), e = Es, n = [1, 1], r = !1;
        function i(o, s) {
          var a = t.call(this, o, s), l = a[0], c, f = 0;
          un(l, function(h) {
            var m = h.children;
            m && m.length ? (h.x = Rc(m), h.y = Tc(m)) : (h.x = c ? f += e(h, c) : 0, h.y = 0, c = h);
          });
          var d = zs(l), p = As(l), _ = d.x - e(d, p) / 2, b = p.x + e(p, d) / 2;
          return un(l, r ? function(h) {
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
        }, zr(i, t);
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
      function zs(t) {
        var e = t.children;
        return e && e.length ? zs(e[0]) : t;
      }
      function As(t) {
        var e = t.children, n;
        return e && (n = e.length) ? As(e[n - 1]) : t;
      }
      u.layout.treemap = function() {
        var t = u.layout.hierarchy(), e = Math.round, n = [1, 1], r = null, i = $o, o = !1, s, a = "squarify", l = 0.5 * (1 + Math.sqrt(5));
        function c(h, m) {
          for (var v = -1, x = h.length, y, w; ++v < x; )
            w = (y = h[v]).value * (m < 0 ? 0 : m), y.area = isNaN(w) || w <= 0 ? 0 : w;
        }
        function f(h) {
          var m = h.children;
          if (m && m.length) {
            var v = i(h), x = [], y = m.slice(), w, T = 1 / 0, A, E = a === "slice" ? v.dx : a === "dice" ? v.dy : a === "slice-dice" ? h.depth & 1 ? v.dy : v.dx : Math.min(v.dx, v.dy), S;
            for (c(y, v.dx * v.dy / h.value), x.area = 0; (S = y.length) > 0; )
              x.push(w = y[S - 1]), x.area += w.area, a !== "squarify" || (A = p(x, E)) <= T ? (y.pop(), T = A) : (x.area -= x.pop().area, _(x, E, v, !1), E = Math.min(v.dx, v.dy), x.length = x.area = 0, T = 1 / 0);
            x.length && (_(x, E, v, !0), x.length = x.area = 0), m.forEach(f);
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
          for (var v = h.area, x, y = 0, w = 1 / 0, T = -1, A = h.length; ++T < A; )
            (x = h[T].area) && (x < w && (w = x), x > y && (y = x));
          return v *= v, m *= m, v ? Math.max(m * y * l / v, v / (m * w * l)) : 1 / 0;
        }
        function _(h, m, v, x) {
          var y = -1, w = h.length, T = v.x, A = v.y, E = m ? e(h.area / m) : 0, S;
          if (m == v.dx) {
            for ((x || E > v.dy) && (E = v.dy); ++y < w; )
              S = h[y], S.x = T, S.y = A, S.dy = E, T += S.dx = Math.min(v.x + v.dx - T, E ? e(S.area / E) : 0);
            S.z = !0, S.dx += v.x + v.dx - T, v.y += E, v.dy -= E;
          } else {
            for ((x || E > v.dx) && (E = v.dx); ++y < w; )
              S = h[y], S.x = T, S.y = A, S.dx = E, A += S.dy = Math.min(v.y + v.dy - A, E ? e(S.area / E) : 0);
            S.z = !1, S.dy += v.y + v.dy - A, v.x += E, v.dx -= E;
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
            return w == null ? $o(y) : Ns(y, typeof w == "number" ? [w, w, w, w] : w);
          }
          function v(y) {
            return Ns(y, h);
          }
          var x;
          return i = (r = h) == null ? $o : (x = typeof h) == "function" ? m : (x === "number" && (h = [h, h, h, h]), v), b;
        }, b.round = function(h) {
          return arguments.length ? (e = h ? Math.round : Number, b) : e != Number;
        }, b.sticky = function(h) {
          return arguments.length ? (o = h, s = null, b) : o;
        }, b.ratio = function(h) {
          return arguments.length ? (l = h, b) : l;
        }, b.mode = function(h) {
          return arguments.length ? (a = h + "", b) : a;
        }, zr(b, t);
      };
      function $o(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function Ns(t, e) {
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
      function sr(t) {
        var e = t[0], n = t[t.length - 1];
        return e < n ? [e, n] : [n, e];
      }
      function yi(t) {
        return t.rangeExtent ? t.rangeExtent() : sr(t.range());
      }
      function Oc(t, e, n, r) {
        var i = n(t[0], t[1]), o = r(e[0], e[1]);
        return function(s) {
          return o(i(s));
        };
      }
      function wi(t, e) {
        var n = 0, r = t.length - 1, i = t[n], o = t[r], s;
        return o < i && (s = n, n = r, r = s, s = i, i = o, o = s), t[n] = e.floor(i), t[r] = e.ceil(o), t;
      }
      function Ts(t) {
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
        floor: $t,
        ceil: $t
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
        return Rs([0, 1], [0, 1], Bn, !1);
      };
      function Rs(t, e, n, r) {
        var i, o;
        function s() {
          var l = Math.min(t.length, e.length) > 2 ? Fc : Oc, c = r ? nc : ec;
          return i = l(t, e, c, n), o = l(e, t, c, Bn), a;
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
          return a.range(l).interpolate(hs);
        }, a.clamp = function(l) {
          return arguments.length ? (r = l, s()) : r;
        }, a.interpolate = function(l) {
          return arguments.length ? (n = l, s()) : n;
        }, a.ticks = function(l) {
          return zo(t, l);
        }, a.tickFormat = function(l, c) {
          return Ao(t, l, c);
        }, a.nice = function(l) {
          return Os(t, l), s();
        }, a.copy = function() {
          return Rs(t, e, n, r);
        }, s();
      }
      function Eo(t, e) {
        return u.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function Os(t, e) {
        return wi(t, Ts(lr(t, e)[2])), wi(t, Ts(lr(t, e)[2])), t;
      }
      function lr(t, e) {
        e == null && (e = 10);
        var n = sr(t), r = n[1] - n[0], i = Math.pow(10, Math.floor(Math.log(r / e) / Math.LN10)), o = e / r * i;
        return o <= 0.15 ? i *= 10 : o <= 0.35 ? i *= 5 : o <= 0.75 && (i *= 2), n[0] = Math.ceil(n[0] / i) * i, n[1] = Math.floor(n[1] / i) * i + i * 0.5, n[2] = i, n;
      }
      function zo(t, e) {
        return u.range.apply(u, lr(t, e));
      }
      function Ao(t, e, n) {
        var r = lr(t, e);
        if (n) {
          var i = ua.exec(n);
          if (i.shift(), i[8] === "s") {
            var o = u.formatPrefix(Math.max(W(r[0]), W(r[1])));
            return i[7] || (i[7] = "." + bi(o.scale(r[2]))), i[8] = "f", n = u.format(i.join("")), function(s) {
              return n(o.scale(s)) + o.symbol;
            };
          }
          i[7] || (i[7] = "." + qc(i[8], r)), n = i.join("");
        } else
          n = ",." + bi(r[2]) + "f";
        return u.format(n);
      }
      var Lc = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function bi(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function qc(t, e) {
        var n = bi(e[2]);
        return t in Lc ? Math.abs(n - bi(Math.max(W(e[0]), W(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
      }
      u.scale.log = function() {
        return Ps(u.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function Ps(t, e, n, r) {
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
          var a = wi(r.map(i), n ? Math : Dc);
          return t.domain(a), r = a.map(o), s;
        }, s.ticks = function() {
          var a = sr(r), l = [], c = a[0], f = a[1], d = Math.floor(i(c)), p = Math.ceil(i(f)), _ = e % 1 ? 2 : e;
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
          if (!arguments.length) return Fs;
          arguments.length < 2 ? l = Fs : typeof l != "function" && (l = u.format(l));
          var c = Math.max(1, e * a / s.ticks().length);
          return function(f) {
            var d = f / o(Math.round(i(f)));
            return d * e < e - 0.5 && (d *= e), d <= c ? l(f) : "";
          };
        }, s.copy = function() {
          return Ps(t.copy(), e, n, r);
        }, Eo(s, t);
      }
      var Fs = u.format(".0e"), Dc = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      u.scale.pow = function() {
        return Ls(u.scale.linear(), 1, [0, 1]);
      };
      function Ls(t, e, n) {
        var r = xi(e), i = xi(1 / e);
        function o(s) {
          return t(r(s));
        }
        return o.invert = function(s) {
          return i(t.invert(s));
        }, o.domain = function(s) {
          return arguments.length ? (t.domain((n = s.map(Number)).map(r)), o) : n;
        }, o.ticks = function(s) {
          return zo(n, s);
        }, o.tickFormat = function(s, a) {
          return Ao(n, s, a);
        }, o.nice = function(s) {
          return o.domain(Os(n, s));
        }, o.exponent = function(s) {
          return arguments.length ? (r = xi(e = s), i = xi(1 / e), t.domain(n.map(r)), o) : e;
        }, o.copy = function() {
          return Ls(t.copy(), e, n);
        }, Eo(o, t);
      }
      function xi(t) {
        return function(e) {
          return e < 0 ? -Math.pow(-e, t) : Math.pow(e, t);
        };
      }
      u.scale.sqrt = function() {
        return u.scale.pow().exponent(0.5);
      }, u.scale.ordinal = function() {
        return qs([], {
          t: "range",
          a: [[]]
        });
      };
      function qs(t, e) {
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
          return sr(e.a[0]);
        }, o.copy = function() {
          return qs(t, e);
        }, o.domain(t);
      }
      u.scale.category10 = function() {
        return u.scale.ordinal().range(Bc);
      }, u.scale.category20 = function() {
        return u.scale.ordinal().range(Ic);
      }, u.scale.category20b = function() {
        return u.scale.ordinal().range(jc);
      }, u.scale.category20c = function() {
        return u.scale.ordinal().range(Hc);
      };
      var Bc = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(Dr), Ic = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(Dr), jc = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(Dr), Hc = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(Dr);
      u.scale.quantile = function() {
        return Ds([], []);
      };
      function Ds(t, e) {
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
          return arguments.length ? (t = o.map(Bt).filter(Mt).sort(bt), r()) : t;
        }, i.range = function(o) {
          return arguments.length ? (e = o, r()) : e;
        }, i.quantiles = function() {
          return n;
        }, i.invertExtent = function(o) {
          return o = e.indexOf(o), o < 0 ? [NaN, NaN] : [o > 0 ? n[o - 1] : t[0], o < n.length ? n[o] : t[t.length - 1]];
        }, i.copy = function() {
          return Ds(t, e);
        }, r();
      }
      u.scale.quantize = function() {
        return Bs(0, 1, [0, 1]);
      };
      function Bs(t, e, n) {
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
          return Bs(t, e, n);
        }, s();
      }
      u.scale.threshold = function() {
        return Is([0.5], [0, 1]);
      };
      function Is(t, e) {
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
          return Is(t, e);
        }, n;
      }
      u.scale.identity = function() {
        return js([0, 1]);
      };
      function js(t) {
        function e(n) {
          return +n;
        }
        return e.invert = e, e.domain = e.range = function(n) {
          return arguments.length ? (t = n.map(e), e) : t;
        }, e.ticks = function(n) {
          return zo(t, n);
        }, e.tickFormat = function(n, r) {
          return Ao(t, n, r);
        }, e.copy = function() {
          return js(t);
        }, e;
      }
      u.svg = {};
      function Uc() {
        return 0;
      }
      u.svg.arc = function() {
        var t = Gc, e = Yc, n = Uc, r = Mi, i = Hs, o = Us, s = Wc;
        function a() {
          var c = Math.max(0, +t.apply(this, arguments)), f = Math.max(0, +e.apply(this, arguments)), d = i.apply(this, arguments) - ae, p = o.apply(this, arguments) - ae, _ = Math.abs(p - d), b = d > p ? 0 : 1;
          if (f < c && (h = f, f = c, c = h), _ >= Me) return l(f, b) + (c ? l(c, 1 - b) : "") + "Z";
          var h, m, v, x, y = 0, w = 0, T, A, E, S, Y, K, Ct, lt, gt = [];
          if ((x = (+s.apply(this, arguments) || 0) / 2) && (v = r === Mi ? Math.sqrt(c * c + f * f) : +r.apply(this, arguments), b || (w *= -1), f && (w = Ze(v / f * Math.sin(x))), c && (y = Ze(v / c * Math.sin(x)))), f) {
            T = f * Math.cos(d + w), A = f * Math.sin(d + w), E = f * Math.cos(p - w), S = f * Math.sin(p - w);
            var D = Math.abs(p - d - 2 * w) <= At ? 0 : 1;
            if (w && ki(T, A, E, S) === b ^ D) {
              var Q = (d + p) / 2;
              T = f * Math.cos(Q), A = f * Math.sin(Q), E = S = null;
            }
          } else
            T = A = 0;
          if (c) {
            Y = c * Math.cos(p - y), K = c * Math.sin(p - y), Ct = c * Math.cos(d + y), lt = c * Math.sin(d + y);
            var it = Math.abs(d - p + 2 * y) <= At ? 0 : 1;
            if (y && ki(Y, K, Ct, lt) === 1 - b ^ it) {
              var B = (d + p) / 2;
              Y = c * Math.cos(B), K = c * Math.sin(B), Ct = lt = null;
            }
          } else
            Y = K = 0;
          if (_ > H && (h = Math.min(Math.abs(f - c) / 2, +n.apply(this, arguments))) > 1e-3) {
            m = c < f ^ b ? 0 : 1;
            var et = h, Pt = h;
            if (_ < At) {
              var Zt = Ct == null ? [Y, K] : E == null ? [T, A] : ho([T, A], [Ct, lt], [E, S], [Y, K]), ne = T - Zt[0], se = A - Zt[1], de = E - Zt[0], Oe = S - Zt[1], De = 1 / Math.sin(Math.acos((ne * de + se * Oe) / (Math.sqrt(ne * ne + se * se) * Math.sqrt(de * de + Oe * Oe))) / 2), Pe = Math.sqrt(Zt[0] * Zt[0] + Zt[1] * Zt[1]);
              Pt = Math.min(h, (c - Pe) / (De - 1)), et = Math.min(h, (f - Pe) / (De + 1));
            }
            if (E != null) {
              var Ie = Si(Ct == null ? [Y, K] : [Ct, lt], [T, A], f, et, b), Ae = Si([E, S], [Y, K], f, et, b);
              h === et ? gt.push("M", Ie[0], "A", et, ",", et, " 0 0,", m, " ", Ie[1], "A", f, ",", f, " 0 ", 1 - b ^ ki(Ie[1][0], Ie[1][1], Ae[1][0], Ae[1][1]), ",", b, " ", Ae[1], "A", et, ",", et, " 0 0,", m, " ", Ae[0]) : gt.push("M", Ie[0], "A", et, ",", et, " 0 1,", m, " ", Ae[0]);
            } else
              gt.push("M", T, ",", A);
            if (Ct != null) {
              var je = Si([T, A], [Ct, lt], c, -Pt, b), Hn = Si([Y, K], E == null ? [T, A] : [E, S], c, -Pt, b);
              h === Pt ? gt.push("L", Hn[0], "A", Pt, ",", Pt, " 0 0,", m, " ", Hn[1], "A", c, ",", c, " 0 ", b ^ ki(Hn[1][0], Hn[1][1], je[1][0], je[1][1]), ",", 1 - b, " ", je[1], "A", Pt, ",", Pt, " 0 0,", m, " ", je[0]) : gt.push("L", Hn[0], "A", Pt, ",", Pt, " 0 0,", m, " ", je[0]);
            } else
              gt.push("L", Y, ",", K);
          } else
            gt.push("M", T, ",", A), E != null && gt.push("A", f, ",", f, " 0 ", D, ",", b, " ", E, ",", S), gt.push("L", Y, ",", K), Ct != null && gt.push("A", c, ",", c, " 0 ", it, ",", 1 - b, " ", Ct, ",", lt);
          return gt.push("Z"), gt.join("");
        }
        function l(c, f) {
          return "M0," + c + "A" + c + "," + c + " 0 1," + f + " 0," + -c + "A" + c + "," + c + " 0 1," + f + " 0," + c;
        }
        return a.innerRadius = function(c) {
          return arguments.length ? (t = fe(c), a) : t;
        }, a.outerRadius = function(c) {
          return arguments.length ? (e = fe(c), a) : e;
        }, a.cornerRadius = function(c) {
          return arguments.length ? (n = fe(c), a) : n;
        }, a.padRadius = function(c) {
          return arguments.length ? (r = c == Mi ? Mi : fe(c), a) : r;
        }, a.startAngle = function(c) {
          return arguments.length ? (i = fe(c), a) : i;
        }, a.endAngle = function(c) {
          return arguments.length ? (o = fe(c), a) : o;
        }, a.padAngle = function(c) {
          return arguments.length ? (s = fe(c), a) : s;
        }, a.centroid = function() {
          var c = (+t.apply(this, arguments) + +e.apply(this, arguments)) / 2, f = (+i.apply(this, arguments) + +o.apply(this, arguments)) / 2 - ae;
          return [Math.cos(f) * c, Math.sin(f) * c];
        }, a;
      };
      var Mi = "auto";
      function Gc(t) {
        return t.innerRadius;
      }
      function Yc(t) {
        return t.outerRadius;
      }
      function Hs(t) {
        return t.startAngle;
      }
      function Us(t) {
        return t.endAngle;
      }
      function Wc(t) {
        return t && t.padAngle;
      }
      function ki(t, e, n, r) {
        return (t - n) * e - (e - r) * t > 0 ? 0 : 1;
      }
      function Si(t, e, n, r, i) {
        var o = t[0] - e[0], s = t[1] - e[1], a = (i ? r : -r) / Math.sqrt(o * o + s * s), l = a * s, c = -a * o, f = t[0] + l, d = t[1] + c, p = e[0] + l, _ = e[1] + c, b = (f + p) / 2, h = (d + _) / 2, m = p - f, v = _ - d, x = m * m + v * v, y = n - r, w = f * _ - p * d, T = (v < 0 ? -1 : 1) * Math.sqrt(Math.max(0, y * y * x - w * w)), A = (w * v - m * T) / x, E = (-w * m - v * T) / x, S = (w * v + m * T) / x, Y = (-w * m + v * T) / x, K = A - b, Ct = E - h, lt = S - b, gt = Y - h;
        return K * K + Ct * Ct > lt * lt + gt * gt && (A = S, E = Y), [[A - l, E - c], [A * n / y, E * n / y]];
      }
      function Gs(t) {
        var e = er, n = Mr, r = wr, i = nn, o = i.key, s = 0.7;
        function a(l) {
          var c = [], f = [], d = -1, p = l.length, _, b = fe(e), h = fe(n);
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
          return arguments.length ? (typeof l == "function" ? o = i = l : o = (i = No.get(l) || nn).key, a) : o;
        }, a.tension = function(l) {
          return arguments.length ? (s = l, a) : s;
        }, a;
      }
      u.svg.line = function() {
        return Gs($t);
      };
      var No = u.map({
        linear: nn,
        "linear-closed": Ys,
        step: Vc,
        "step-before": To,
        "step-after": Ro,
        basis: Ws,
        "basis-open": Kc,
        "basis-closed": Jc,
        bundle: tf,
        cardinal: Zc,
        "cardinal-open": Qc,
        "cardinal-closed": Xc,
        monotone: rf
      });
      No.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function nn(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function Ys(t) {
        return t.join("L") + "Z";
      }
      function Vc(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r[0] + (r = t[e])[0]) / 2, "V", r[1]);
        return n > 1 && i.push("H", r[0]), i.join("");
      }
      function To(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("V", (r = t[e])[1], "H", r[0]);
        return i.join("");
      }
      function Ro(t) {
        for (var e = 0, n = t.length, r = t[0], i = [r[0], ",", r[1]]; ++e < n; ) i.push("H", (r = t[e])[0], "V", r[1]);
        return i.join("");
      }
      function Qc(t, e) {
        return t.length < 4 ? nn(t) : t[1] + Ci(t.slice(1, -1), Oo(t, e));
      }
      function Xc(t, e) {
        return t.length < 3 ? Ys(t) : t[0] + Ci((t.push(t[0]), t), Oo([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function Zc(t, e) {
        return t.length < 3 ? nn(t) : t[0] + Ci(t, Oo(t, e));
      }
      function Ci(t, e) {
        if (e.length < 1 || t.length != e.length && t.length != e.length + 2)
          return nn(t);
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
      function Oo(t, e) {
        for (var n = [], r = (1 - e) / 2, i, o = t[0], s = t[1], a = 1, l = t.length; ++a < l; )
          i = o, o = s, s = t[a], n.push([r * (s[0] - i[0]), r * (s[1] - i[1])]);
        return n;
      }
      function Ws(t) {
        if (t.length < 3) return nn(t);
        var e = 1, n = t.length, r = t[0], i = r[0], o = r[1], s = [i, i, i, (r = t[1])[0]], a = [o, o, o, r[1]], l = [i, ",", o, "L", We(kn, s), ",", We(kn, a)];
        for (t.push(t[n - 1]); ++e <= n; )
          r = t[e], s.shift(), s.push(r[0]), a.shift(), a.push(r[1]), Po(l, s, a);
        return t.pop(), l.push("L", r), l.join("");
      }
      function Kc(t) {
        if (t.length < 4) return nn(t);
        for (var e = [], n = -1, r = t.length, i, o = [0], s = [0]; ++n < 3; )
          i = t[n], o.push(i[0]), s.push(i[1]);
        for (e.push(We(kn, o) + "," + We(kn, s)), --n; ++n < r; )
          i = t[n], o.shift(), o.push(i[0]), s.shift(), s.push(i[1]), Po(e, o, s);
        return e.join("");
      }
      function Jc(t) {
        for (var e, n = -1, r = t.length, i = r + 4, o, s = [], a = []; ++n < 4; )
          o = t[n % r], s.push(o[0]), a.push(o[1]);
        for (e = [We(kn, s), ",", We(kn, a)], --n; ++n < i; )
          o = t[n % r], s.shift(), s.push(o[0]), a.shift(), a.push(o[1]), Po(e, s, a);
        return e.join("");
      }
      function tf(t, e) {
        var n = t.length - 1;
        if (n)
          for (var r = t[0][0], i = t[0][1], o = t[n][0] - r, s = t[n][1] - i, a = -1, l, c; ++a <= n; )
            l = t[a], c = a / n, l[0] = e * l[0] + (1 - e) * (r + c * o), l[1] = e * l[1] + (1 - e) * (i + c * s);
        return Ws(t);
      }
      function We(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var Vs = [0, 2 / 3, 1 / 3, 0], Qs = [0, 1 / 3, 2 / 3, 0], kn = [0, 1 / 6, 2 / 3, 1 / 6];
      function Po(t, e, n) {
        t.push("C", We(Vs, e), ",", We(Vs, n), ",", We(Qs, e), ",", We(Qs, n), ",", We(kn, e), ",", We(kn, n));
      }
      function Fo(t, e) {
        return (e[1] - t[1]) / (e[0] - t[0]);
      }
      function ef(t) {
        for (var e = 0, n = t.length - 1, r = [], i = t[0], o = t[1], s = r[0] = Fo(i, o); ++e < n; )
          r[e] = (s + (s = Fo(i = o, o = t[e + 1]))) / 2;
        return r[e] = s, r;
      }
      function nf(t) {
        for (var e = [], n, r, i, o, s = ef(t), a = -1, l = t.length - 1; ++a < l; )
          n = Fo(t[a], t[a + 1]), W(n) < H ? s[a] = s[a + 1] = 0 : (r = s[a] / n, i = s[a + 1] / n, o = r * r + i * i, o > 9 && (o = n * 3 / Math.sqrt(o), s[a] = o * r, s[a + 1] = o * i));
        for (a = -1; ++a <= l; )
          o = (t[Math.min(l, a + 1)][0] - t[Math.max(0, a - 1)][0]) / (6 * (1 + s[a] * s[a])), e.push([o || 0, s[a] * o || 0]);
        return e;
      }
      function rf(t) {
        return t.length < 3 ? nn(t) : t[0] + Ci(t, nf(t));
      }
      u.svg.line.radial = function() {
        var t = Gs(Xs);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function Xs(t) {
        for (var e, n = -1, r = t.length, i, o; ++n < r; )
          e = t[n], i = e[0], o = e[1] - ae, e[0] = i * Math.cos(o), e[1] = i * Math.sin(o);
        return t;
      }
      function Zs(t) {
        var e = er, n = er, r = 0, i = Mr, o = wr, s = nn, a = s.key, l = s, c = "L", f = 0.7;
        function d(p) {
          var _ = [], b = [], h = [], m = -1, v = p.length, x, y = fe(e), w = fe(r), T = e === n ? function() {
            return E;
          } : fe(n), A = r === i ? function() {
            return S;
          } : fe(i), E, S;
          function Y() {
            _.push("M", s(t(h), f), c, l(t(b.reverse()), f), "Z");
          }
          for (; ++m < v; )
            o.call(this, x = p[m], m) ? (b.push([E = +y.call(this, x, m), S = +w.call(this, x, m)]), h.push([+T.call(this, x, m), +A.call(this, x, m)])) : b.length && (Y(), b = [], h = []);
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
          return arguments.length ? (typeof p == "function" ? a = s = p : a = (s = No.get(p) || nn).key, l = s.reverse || s, c = s.closed ? "M" : "L", d) : a;
        }, d.tension = function(p) {
          return arguments.length ? (f = p, d) : f;
        }, d;
      }
      To.reverse = Ro, Ro.reverse = To, u.svg.area = function() {
        return Zs($t);
      }, u.svg.area.radial = function() {
        var t = Zs(Xs);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, u.svg.chord = function() {
        var t = lo, e = uo, n = of, r = Hs, i = Us;
        function o(f, d) {
          var p = s(this, t, f, d), _ = s(this, e, f, d);
          return "M" + p.p0 + l(p.r, p.p1, p.a1 - p.a0) + (a(p, _) ? c(p.r, p.p1, p.r, p.p0) : c(p.r, p.p1, _.r, _.p0) + l(_.r, _.p1, _.a1 - _.a0) + c(_.r, _.p1, p.r, p.p0)) + "Z";
        }
        function s(f, d, p, _) {
          var b = d.call(f, p, _), h = n.call(f, b, _), m = r.call(f, b, _) - ae, v = i.call(f, b, _) - ae;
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
          return "A" + f + "," + f + " 0 " + +(p > At) + ",1 " + d;
        }
        function c(f, d, p, _) {
          return "Q 0,0 " + _;
        }
        return o.radius = function(f) {
          return arguments.length ? (n = fe(f), o) : n;
        }, o.source = function(f) {
          return arguments.length ? (t = fe(f), o) : t;
        }, o.target = function(f) {
          return arguments.length ? (e = fe(f), o) : e;
        }, o.startAngle = function(f) {
          return arguments.length ? (r = fe(f), o) : r;
        }, o.endAngle = function(f) {
          return arguments.length ? (i = fe(f), o) : i;
        }, o;
      };
      function of(t) {
        return t.radius;
      }
      u.svg.diagonal = function() {
        var t = lo, e = uo, n = Ks;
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
          return arguments.length ? (t = fe(i), r) : t;
        }, r.target = function(i) {
          return arguments.length ? (e = fe(i), r) : e;
        }, r.projection = function(i) {
          return arguments.length ? (n = i, r) : n;
        }, r;
      };
      function Ks(t) {
        return [t.x, t.y];
      }
      u.svg.diagonal.radial = function() {
        var t = u.svg.diagonal(), e = Ks, n = t.projection;
        return t.projection = function(r) {
          return arguments.length ? n(af(e = r)) : e;
        }, t;
      };
      function af(t) {
        return function() {
          var e = t.apply(this, arguments), n = e[0], r = e[1] - ae;
          return [n * Math.cos(r), n * Math.sin(r)];
        };
      }
      u.svg.symbol = function() {
        var t = lf, e = sf;
        function n(r, i) {
          return (tl.get(t.call(this, r, i)) || Js)(e.call(this, r, i));
        }
        return n.type = function(r) {
          return arguments.length ? (t = fe(r), n) : t;
        }, n.size = function(r) {
          return arguments.length ? (e = fe(r), n) : e;
        }, n;
      };
      function sf() {
        return 64;
      }
      function lf() {
        return "circle";
      }
      function Js(t) {
        var e = Math.sqrt(t / At);
        return "M0," + e + "A" + e + "," + e + " 0 1,1 0," + -e + "A" + e + "," + e + " 0 1,1 0," + e + "Z";
      }
      var tl = u.map({
        circle: Js,
        cross: function(t) {
          var e = Math.sqrt(t / 5) / 2;
          return "M" + -3 * e + "," + -e + "H" + -e + "V" + -3 * e + "H" + e + "V" + -e + "H" + 3 * e + "V" + e + "H" + e + "V" + 3 * e + "H" + -e + "V" + e + "H" + -3 * e + "Z";
        },
        diamond: function(t) {
          var e = Math.sqrt(t / (2 * el)), n = e * el;
          return "M0," + -e + "L" + n + ",0 0," + e + " " + -n + ",0Z";
        },
        square: function(t) {
          var e = Math.sqrt(t) / 2;
          return "M" + -e + "," + -e + "L" + e + "," + -e + " " + e + "," + e + " " + -e + "," + e + "Z";
        },
        "triangle-down": function(t) {
          var e = Math.sqrt(t / $i), n = e * $i / 2;
          return "M0," + n + "L" + e + "," + -n + " " + -e + "," + -n + "Z";
        },
        "triangle-up": function(t) {
          var e = Math.sqrt(t / $i), n = e * $i / 2;
          return "M0," + -n + "L" + e + "," + n + " " + -e + "," + n + "Z";
        }
      });
      u.svg.symbolTypes = tl.keys();
      var $i = Math.sqrt(3), el = Math.tan(30 * Tt);
      St.transition = function(t) {
        for (var e = In || ++rl, n = qo(t), r = [], i, o, s = zi || {
          time: Date.now(),
          ease: qu,
          delay: 0,
          duration: 250
        }, a = -1, l = this.length; ++a < l; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, d = c.length; ++f < d; )
            (o = c[f]) && Ai(o, f, n, e, s), i.push(o);
        }
        return Nr(r, n, e);
      }, St.interrupt = function(t) {
        return this.each(t == null ? Ei : nl(qo(t)));
      };
      var Ei = nl(qo());
      function nl(t) {
        return function() {
          var e, n, r;
          (e = this[t]) && (r = e[n = e.active]) && (r.timer.c = null, r.timer.t = NaN, --e.count ? delete e[n] : delete this[t], e.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
        };
      }
      function Nr(t, e, n) {
        return mt(t, we), t.namespace = e, t.id = n, t;
      }
      var we = [], rl = 0, In, zi;
      we.call = St.call, we.empty = St.empty, we.node = St.node, we.size = St.size, u.transition = function(t, e) {
        return t && t.transition ? In ? t.transition(e) : t : u.selection().transition(t);
      }, u.transition.prototype = we, we.select = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, s;
        t = ee(t);
        for (var a = -1, l = this.length; ++a < l; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, d = c.length; ++f < d; )
            (s = c[f]) && (o = t.call(s, s.__data__, f, a)) ? ("__data__" in s && (o.__data__ = s.__data__), Ai(o, f, n, e, s[n][e]), i.push(o)) : i.push(null);
        }
        return Nr(r, n, e);
      }, we.selectAll = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, s, a, l;
        t = tt(t);
        for (var c = -1, f = this.length; ++c < f; )
          for (var d = this[c], p = -1, _ = d.length; ++p < _; )
            if (s = d[p]) {
              l = s[n][e], o = t.call(s, s.__data__, p, c), r.push(i = []);
              for (var b = -1, h = o.length; ++b < h; )
                (a = o[b]) && Ai(a, b, n, e, l), i.push(a);
            }
        return Nr(r, n, e);
      }, we.filter = function(t) {
        var e = [], n, r, i;
        typeof t != "function" && (t = gr(t));
        for (var o = 0, s = this.length; o < s; o++) {
          e.push(n = []);
          for (var r = this[o], a = 0, l = r.length; a < l; a++)
            (i = r[a]) && t.call(i, i.__data__, a, o) && n.push(i);
        }
        return Nr(e, this.namespace, this.id);
      }, we.tween = function(t, e) {
        var n = this.id, r = this.namespace;
        return arguments.length < 2 ? this.node()[r][n].tween.get(t) : Ge(this, e == null ? function(i) {
          i[r][n].tween.remove(t);
        } : function(i) {
          i[r][n].tween.set(t, e);
        });
      };
      function Lo(t, e, n, r) {
        var i = t.id, o = t.namespace;
        return Ge(t, typeof n == "function" ? function(s, a, l) {
          s[o][i].tween.set(e, r(n.call(s, s.__data__, a, l)));
        } : (n = r(n), function(s) {
          s[o][i].tween.set(e, n);
        }));
      }
      we.attr = function(t, e) {
        if (arguments.length < 2) {
          for (e in t) this.attr(e, t[e]);
          return this;
        }
        var n = t == "transform" ? vs : Bn, r = u.ns.qualify(t);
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
        return Lo(this, "attr." + t, e, r.local ? a : s);
      }, we.attrTween = function(t, e) {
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
      }, we.style = function(t, e, n) {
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
            var a = N(this).getComputedStyle(this, null).getPropertyValue(t), l;
            return a !== s && (l = Bn(a, s), function(c) {
              this.style.setProperty(t, l(c), n);
            });
          });
        }
        return Lo(this, "style." + t, e, o);
      }, we.styleTween = function(t, e, n) {
        arguments.length < 3 && (n = "");
        function r(i, o) {
          var s = e.call(this, i, o, N(this).getComputedStyle(this, null).getPropertyValue(t));
          return s && function(a) {
            this.style.setProperty(t, s(a), n);
          };
        }
        return this.tween("style." + t, r);
      }, we.text = function(t) {
        return Lo(this, "text", t, uf);
      };
      function uf(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      we.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var e;
          this[t].count < 2 && (e = this.parentNode) && e.removeChild(this);
        });
      }, we.ease = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].ease : (typeof t != "function" && (t = u.ease.apply(u, arguments)), Ge(this, function(r) {
          r[n][e].ease = t;
        }));
      }, we.delay = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].delay : Ge(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].delay = +t.call(r, r.__data__, i, o);
        } : (t = +t, function(r) {
          r[n][e].delay = t;
        }));
      }, we.duration = function(t) {
        var e = this.id, n = this.namespace;
        return arguments.length < 1 ? this.node()[n][e].duration : Ge(this, typeof t == "function" ? function(r, i, o) {
          r[n][e].duration = Math.max(1, t.call(r, r.__data__, i, o));
        } : (t = Math.max(1, t), function(r) {
          r[n][e].duration = t;
        }));
      }, we.each = function(t, e) {
        var n = this.id, r = this.namespace;
        if (arguments.length < 2) {
          var i = zi, o = In;
          try {
            In = n, Ge(this, function(s, a, l) {
              zi = s[r][n], t.call(s, s.__data__, a, l);
            });
          } finally {
            zi = i, In = o;
          }
        } else
          Ge(this, function(s) {
            var a = s[r][n];
            (a.event || (a.event = u.dispatch("start", "end", "interrupt"))).on(t, e);
          });
        return this;
      }, we.transition = function() {
        for (var t = this.id, e = ++rl, n = this.namespace, r = [], i, o, s, a, l = 0, c = this.length; l < c; l++) {
          r.push(i = []);
          for (var o = this[l], f = 0, d = o.length; f < d; f++)
            (s = o[f]) && (a = s[n][t], Ai(s, f, n, e, {
              time: a.time,
              ease: a.ease,
              delay: a.delay + a.duration,
              duration: a.duration
            })), i.push(s);
        }
        return Nr(r, n, e);
      };
      function qo(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function Ai(t, e, n, r, i) {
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
          l.c = b, Wr(function() {
            return l.c && b(h || 1) && (l.c = null, l.t = NaN), 1;
          }, 0, a), o.active = r, s.event && s.event.start.call(t, t.__data__, e), d = [], s.tween.forEach(function(w, T) {
            (T = T.call(t, t.__data__, e)) && d.push(T);
          }), f = s.ease, c = s.duration;
        }
        function b(h) {
          for (var m = h / c, v = f(m), x = d.length; x > 0; )
            d[--x].call(t, v);
          if (m >= 1)
            return s.event && s.event.end.call(t, t.__data__, e), --o.count ? delete o[r] : delete t[n], 1;
        }
        s || (a = i.time, l = Wr(p, 0, a), s = o[r] = {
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
        var t = u.scale.linear(), e = il, n = 6, r = 6, i = 3, o = [10], s = null, a;
        function l(c) {
          c.each(function() {
            var f = u.select(this), d = this.__chart__ || t, p = this.__chart__ = t.copy(), _ = s ?? (p.ticks ? p.ticks.apply(p, o) : p.domain()), b = a ?? (p.tickFormat ? p.tickFormat.apply(p, o) : $t), h = f.selectAll(".tick").data(_, p), m = h.enter().insert("g", ".domain").attr("class", "tick").style("opacity", H), v = u.transition(h.exit()).style("opacity", H).remove(), x = u.transition(h.order()).style("opacity", 1), y = Math.max(n, 0) + i, w, T = yi(p), A = f.selectAll(".domain").data([0]), E = (A.enter().append("path").attr("class", "domain"), u.transition(A));
            m.append("line"), m.append("text");
            var S = m.select("line"), Y = x.select("line"), K = h.select("text").text(b), Ct = m.select("text"), lt = x.select("text"), gt = e === "top" || e === "left" ? -1 : 1, D, Q, it, B;
            if (e === "bottom" || e === "top" ? (w = ff, D = "x", it = "y", Q = "x2", B = "y2", K.attr("dy", gt < 0 ? "0em" : ".71em").style("text-anchor", "middle"), E.attr("d", "M" + T[0] + "," + gt * r + "V0H" + T[1] + "V" + gt * r)) : (w = df, D = "y", it = "x", Q = "y2", B = "x2", K.attr("dy", ".32em").style("text-anchor", gt < 0 ? "end" : "start"), E.attr("d", "M" + gt * r + "," + T[0] + "H0V" + T[1] + "H" + gt * r)), S.attr(B, gt * n), Ct.attr(it, gt * y), Y.attr(Q, 0).attr(B, gt * n), lt.attr(D, 0).attr(it, gt * y), p.rangeBand) {
              var et = p, Pt = et.rangeBand() / 2;
              d = p = function(Zt) {
                return et(Zt) + Pt;
              };
            } else d.rangeBand ? d = p : v.call(w, p, d);
            m.call(w, d, p), x.call(w, p, p);
          });
        }
        return l.scale = function(c) {
          return arguments.length ? (t = c, l) : t;
        }, l.orient = function(c) {
          return arguments.length ? (e = c in cf ? c + "" : il, l) : e;
        }, l.ticks = function() {
          return arguments.length ? (o = $(arguments), l) : o;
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
      var il = "bottom", cf = {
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
        var t = It(f, "brushstart", "brush", "brushend"), e = null, n = null, r = [0, 0], i = [0, 0], o, s, a = !0, l = !0, c = Do[0];
        function f(h) {
          h.each(function() {
            var m = u.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", b).on("touchstart.brush", b), v = m.selectAll(".background").data([0]);
            v.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), m.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var x = m.selectAll(".resize").data(c, $t);
            x.exit().remove(), x.enter().append("g").attr("class", function(A) {
              return "resize " + A;
            }).style("cursor", function(A) {
              return pf[A];
            }).append("rect").attr("x", function(A) {
              return /[ew]$/.test(A) ? -3 : null;
            }).attr("y", function(A) {
              return /^[ns]/.test(A) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), x.style("display", f.empty() ? "none" : null);
            var y = u.transition(m), w = u.transition(v), T;
            e && (T = yi(e), w.attr("x", T[0]).attr("width", T[1] - T[0]), p(y)), n && (T = yi(n), w.attr("y", T[0]).attr("height", T[1] - T[0]), _(y)), d(y);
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
            this.__chart__ = v, In ? u.select(this).transition().each("start.brush", function() {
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
          var h = this, m = u.select(u.event.target), v = t.of(h, arguments), x = u.select(h), y = m.datum(), w = !/^(n|s)$/.test(y) && e, T = !/^(e|w)$/.test(y) && n, A = m.classed("extent"), E = Z(h), S, Y = u.mouse(h), K, Ct = u.select(N(h)).on("keydown.brush", D).on("keyup.brush", Q);
          if (u.event.changedTouches ? Ct.on("touchmove.brush", it).on("touchend.brush", et) : Ct.on("mousemove.brush", it).on("mouseup.brush", et), x.interrupt().selectAll("*").interrupt(), A)
            Y[0] = r[0] - Y[0], Y[1] = i[0] - Y[1];
          else if (y) {
            var lt = +/w$/.test(y), gt = +/^n/.test(y);
            K = [r[1 - lt] - Y[0], i[1 - gt] - Y[1]], Y[0] = r[lt], Y[1] = i[gt];
          } else u.event.altKey && (S = Y.slice());
          x.style("pointer-events", "none").selectAll(".resize").style("display", null), u.select("body").style("cursor", m.style("cursor")), v({
            type: "brushstart"
          }), it();
          function D() {
            u.event.keyCode == 32 && (A || (S = null, Y[0] -= r[1], Y[1] -= i[1], A = 2), Wt());
          }
          function Q() {
            u.event.keyCode == 32 && A == 2 && (Y[0] += r[1], Y[1] += i[1], A = 0, Wt());
          }
          function it() {
            var Pt = u.mouse(h), Zt = !1;
            K && (Pt[0] += K[0], Pt[1] += K[1]), A || (u.event.altKey ? (S || (S = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), Y[0] = r[+(Pt[0] < S[0])], Y[1] = i[+(Pt[1] < S[1])]) : S = null), w && B(Pt, e, 0) && (p(x), Zt = !0), T && B(Pt, n, 1) && (_(x), Zt = !0), Zt && (d(x), v({
              type: "brush",
              mode: A ? "move" : "resize"
            }));
          }
          function B(Pt, Zt, ne) {
            var se = yi(Zt), de = se[0], Oe = se[1], De = Y[ne], Pe = ne ? i : r, Ie = Pe[1] - Pe[0], Ae, je;
            if (A && (de -= De, Oe -= Ie + De), Ae = (ne ? l : a) ? Math.max(de, Math.min(Oe, Pt[ne])) : Pt[ne], A ? je = (Ae += De) + Ie : (S && (De = Math.max(de, Math.min(Oe, 2 * S[ne] - Ae))), De < Ae ? (je = Ae, Ae = De) : je = De), Pe[0] != Ae || Pe[1] != je)
              return ne ? s = null : o = null, Pe[0] = Ae, Pe[1] = je, !0;
          }
          function et() {
            it(), x.style("pointer-events", "all").selectAll(".resize").style("display", f.empty() ? "none" : null), u.select("body").style("cursor", null), Ct.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), E(), v({
              type: "brushend"
            });
          }
        }
        return f.x = function(h) {
          return arguments.length ? (e = h, c = Do[!e << 1 | !n], f) : e;
        }, f.y = function(h) {
          return arguments.length ? (n = h, c = Do[!e << 1 | !n], f) : n;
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
      }, Do = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], Bo = Ft.format = ha.timeFormat, ol = Bo.utc, al = ol("%Y-%m-%dT%H:%M:%S.%LZ");
      Bo.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? Io : al;
      function Io(t) {
        return t.toISOString();
      }
      Io.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, Io.toString = al.toString, Ft.second = Rn(function(t) {
        return new ze(Math.floor(t / 1e3) * 1e3);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), Ft.seconds = Ft.second.range, Ft.seconds.utc = Ft.second.utc.range, Ft.minute = Rn(function(t) {
        return new ze(Math.floor(t / 6e4) * 6e4);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), Ft.minutes = Ft.minute.range, Ft.minutes.utc = Ft.minute.utc.range, Ft.hour = Rn(function(t) {
        var e = t.getTimezoneOffset() / 60;
        return new ze((Math.floor(t / 36e5 - e) + e) * 36e5);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 36e5);
      }, function(t) {
        return t.getHours();
      }), Ft.hours = Ft.hour.range, Ft.hours.utc = Ft.hour.utc.range, Ft.month = Rn(function(t) {
        return t = Ft.day(t), t.setDate(1), t;
      }, function(t, e) {
        t.setMonth(t.getMonth() + e);
      }, function(t) {
        return t.getMonth();
      }), Ft.months = Ft.month.range, Ft.months.utc = Ft.month.utc.range;
      function jo(t, e, n) {
        function r(o) {
          return t(o);
        }
        r.invert = function(o) {
          return jn(t.invert(o));
        }, r.domain = function(o) {
          return arguments.length ? (t.domain(o), r) : t.domain().map(jn);
        };
        function i(o, s) {
          var a = o[1] - o[0], l = a / s, c = u.bisect(Ni, l);
          return c == Ni.length ? [e.year, lr(o.map(function(f) {
            return f / 31536e6;
          }), s)[2]] : c ? e[l / Ni[c - 1] < Ni[c] / l ? c - 1 : c] : [gf, lr(o, s)[2]];
        }
        return r.nice = function(o, s) {
          var a = r.domain(), l = sr(a), c = o == null ? i(l, 10) : typeof o == "number" && i(l, o);
          c && (o = c[0], s = c[1]);
          function f(d) {
            return !isNaN(d) && !o.range(d, jn(+d + 1), s).length;
          }
          return r.domain(wi(a, s > 1 ? {
            floor: function(d) {
              for (; f(d = o.floor(d)); ) d = jn(d - 1);
              return d;
            },
            ceil: function(d) {
              for (; f(d = o.ceil(d)); ) d = jn(+d + 1);
              return d;
            }
          } : o));
        }, r.ticks = function(o, s) {
          var a = sr(r.domain()), l = o == null ? i(a, 10) : typeof o == "number" ? i(a, o) : !o.range && [{
            range: o
          }, s];
          return l && (o = l[0], s = l[1]), o.range(a[0], jn(+a[1] + 1), s < 1 ? 1 : s);
        }, r.tickFormat = function() {
          return n;
        }, r.copy = function() {
          return jo(t.copy(), e, n);
        }, Eo(r, t);
      }
      function jn(t) {
        return new Date(t);
      }
      var Ni = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], Ho = [[Ft.second, 1], [Ft.second, 5], [Ft.second, 15], [Ft.second, 30], [Ft.minute, 1], [Ft.minute, 5], [Ft.minute, 15], [Ft.minute, 30], [Ft.hour, 1], [Ft.hour, 3], [Ft.hour, 6], [Ft.hour, 12], [Ft.day, 1], [Ft.day, 2], [Ft.week, 1], [Ft.month, 1], [Ft.month, 3], [Ft.year, 1]], hf = Bo.multi([[".%L", function(t) {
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
      }], ["%Y", wr]]), gf = {
        range: function(t, e, n) {
          return u.range(Math.ceil(t / n) * n, +e, n).map(jn);
        },
        floor: $t,
        ceil: $t
      };
      Ho.year = Ft.year, Ft.scale = function() {
        return jo(u.scale.linear(), Ho, hf);
      };
      var sl = Ho.map(function(t) {
        return [t[0].utc, t[1]];
      }), mf = ol.multi([[".%L", function(t) {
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
      sl.year = Ft.year.utc, Ft.scale.utc = function() {
        return jo(u.scale.linear(), sl, mf);
      }, u.text = Qi(function(t) {
        return t.responseText;
      }), u.json = function(t, e) {
        return jr(t, "application/json", _f, e);
      };
      function _f(t) {
        return JSON.parse(t.responseText);
      }
      u.html = function(t, e) {
        return jr(t, "text/html", vf, e);
      };
      function vf(t) {
        var e = L.createRange();
        return e.selectNode(L.body), e.createContextualFragment(t.responseText);
      }
      u.xml = Qi(function(t) {
        return t.responseXML;
      }), g.exports ? g.exports = u : this.d3 = u;
    }).call(globalThis);
  })(Uo)), Uo.exports;
}
var Tf = Nf();
const Ne = /* @__PURE__ */ Af(Tf);
let Wo = { timebuckets: [], formatNumber: (g) => g };
function Go({ timebuckets: g = [], formatNumber: u = null } = {}) {
  Wo = {
    timebuckets: g,
    formatNumber: typeof u == "function" ? u : (M) => M
  };
}
function ml() {
  return typeof window < "u" ? window.jQuery : null;
}
const En = {
  header(g, u) {
    const M = ml();
    if (!M) return;
    const $ = M("#grid_graph");
    $.html("");
    const L = u.range(), C = u.rangeBand(), N = Ne.select($.get(0)).append("svg");
    N.attr("height", "15px"), N.attr("width", Math.max($.width(), 0));
    const P = Wo.timebuckets;
    let q = 0;
    for (const R in P) {
      const G = g + L[R] + C / 2;
      if (q <= G) {
        const vt = N.append("text").attr("class", P[R].history ? "svgheaderhistory" : "svgheadertext").attr("x", G).attr("y", "12").attr("data-bucket", R).text(P[R].name).on("mouseenter", function() {
          const bt = parseInt(M(this).attr("data-bucket")), Bt = "&nbsp;" + P[bt].startdate + " - " + P[bt].enddate + "&nbsp;";
          En.showTooltip(Bt.replaceAll(" 00:00:00", ""));
        }).on("mouseleave", En.hideTooltip).on("mousemove", En.moveTooltip);
        q = G + vt.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(g) {
    let u = Ne.select("#tooltip");
    u.empty() && (u = Ne.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), u.html("" + g).style("display", "block"), En.moveTooltip();
  },
  hideTooltip() {
    Ne.select("#tooltip").style("display", "none"), Ne.event && Ne.event.stopPropagation();
  },
  moveTooltip() {
    const g = ml();
    if (!g) return;
    let u = Ne.event.pageX + 5, M = Ne.event.pageY - 28;
    const $ = g(window).width() - g("#tooltip").width() - 20, L = g(window).height() - g("#tooltip").height() - 20;
    u > $ && (u = $, M = Ne.event.pageY + 5), M > L && (M = Ne.event.pageY - g("#tooltip").height() - 25), Ne.select("#tooltip").style({ left: u + "px", top: M + "px" }), Ne.event && Ne.event.stopPropagation();
  },
  miniAxis(g) {
    const u = this.scale().range(), M = this.scale().domain();
    g.append("path").attr("class", "domain").attr("d", "M-10 0 H0 V" + (u[0] - 2) + " H-10"), g.append("text").attr("x", -2).attr("y", 13).attr("text-anchor", "end").text(Rf(Math.round(M[1]))), g.append("text").attr("x", -2).attr("y", u[0] - 5).attr("text-anchor", "end").text(Math.round(M[0], 0));
  }
};
function Rf(g) {
  return Wo.formatNumber(g);
}
function kl(g, u) {
  return g(u);
}
function Vo(g, u, M = null, $ = null) {
  return !g || !u ? !1 : typeof g.mount == "function" ? (g.mount(u, M, $), !0) : M && typeof g.update == "function" ? (g.update(M), !0) : !1;
}
function Sl(g, u) {
  return !g || typeof g.update != "function" ? !1 : (g.update(u), !0);
}
function Qo(g, u = null) {
  return !g || typeof g.destroy != "function" ? !1 : (g.destroy(u), !0);
}
function Of({
  factory: g,
  rendererOptions: u = {},
  data: M = null,
  mountArgs: $ = null,
  el: L = null,
  autoResize: C = !0,
  enabled: N = !0,
  prepare: P = null,
  onMount: q = null,
  onUpdate: R = null
} = {}) {
  const G = L || Pi(null), vt = Pi(null), bt = Pi(null);
  let Bt = null, Mt = null, Et = !1;
  const xt = () => Ri(M), Yt = () => Ri($), W = () => ({ el: G.value, renderer: vt.value });
  function V(O, U) {
    return console.error(O, U), bt.value = U, !1;
  }
  function J() {
    try {
      return kl(g, { ...Ri(u), d3: Ne, graph: En });
    } catch (O) {
      return V("Failed to create D3 renderer", O), null;
    }
  }
  function yt(O) {
    if (!G.value || !vt.value && (vt.value = J(), !vt.value))
      return !1;
    bt.value = null;
    try {
      Vo(vt.value, G.value, xt(), O ?? Yt());
    } catch (U) {
      return V("Failed to mount D3 chart", U);
    }
    if (!Et && (Et = !0, typeof P == "function"))
      try {
        P(vt.value, G.value);
      } catch (U) {
        V("Failed to prepare D3 chart", U);
      }
    return typeof q == "function" && q(W()), !0;
  }
  function ot(O) {
    if (!vt.value) return !1;
    try {
      if (!Sl(vt.value, O ?? xt())) return !1;
    } catch (U) {
      return V("Failed to update D3 chart", U);
    }
    return typeof R == "function" && R(W()), !0;
  }
  function Nt() {
    try {
      Qo(vt.value, G.value);
    } catch {
    }
    vt.value = null, Et = !1;
  }
  function Lt() {
    return Nt(), yt();
  }
  function k() {
    !C || typeof ResizeObserver > "u" || !G.value || (Bt = new ResizeObserver(() => {
      clearTimeout(Mt), Mt = setTimeout(() => ot(), 150);
    }), Bt.observe(G.value));
  }
  return Yo(async () => {
    await Tr(), N && yt(), k();
  }), cr(
    () => Ri(M),
    (O) => {
      vt.value && ot(O);
    }
  ), Li(() => {
    clearTimeout(Mt), Bt && (Bt.disconnect(), Bt = null), Nt();
  }), { el: G, renderer: vt, error: bt, mount: yt, update: ot, remount: Lt };
}
function Gp() {
  const g = fr(), u = [];
  let M = !0;
  function $(N) {
    N && new Function("d3", "graph", N)(Ne, En);
  }
  async function L(N) {
    if (M) {
      if (N.asynchronous)
        try {
          N.html = await cl(`/widget/${N.name}/${N.args || ""}`, g);
        } catch {
          N.html = ie(Dt("failed"));
        }
      if (M && (await Tr(), !!M)) {
        try {
          $(N.javascript);
        } catch (P) {
          console.error(`widget ${N.name} script failed`, P);
        }
        if (N.asynchronous && N.repeat) {
          const P = setInterval(async () => {
            if (M)
              try {
                const q = await cl(`/widget/${N.name}/${N.args || ""}`, g);
                if (!M || ($(N.javascript_before_repeat), N.html = q, await Tr(), !M)) return;
                $(N.javascript_after_repeat);
              } catch {
              }
          }, 5e3);
          u.push(P);
        }
      }
    }
  }
  async function C(N) {
    await Promise.all(N.map((P) => L(P)));
  }
  return Li(() => {
    for (M = !1; u.length; ) clearInterval(u.pop());
  }), { runScript: $, loadWidget: L, loadWidgets: C };
}
function Pf(g, u) {
  const M = Te(null), $ = Te(!1), L = Te(null), C = Te(null);
  async function N() {
    const P = u.value;
    if (!P || P === "/") {
      C.value = P || "/";
      return;
    }
    $.value = !0, L.value = null, C.value = null, M.value = null;
    const q = P.includes("?") ? "&" : "?";
    try {
      const R = await $n(P + q + "format=meta", {}, g);
      if (typeof R == "string") {
        C.value = P;
        return;
      }
      M.value = R;
    } catch (R) {
      R && R.status === 404 ? C.value = P : L.value = R;
    } finally {
      $.value = !1;
    }
  }
  return cr(u, N, { immediate: !0 }), { meta: M, loading: $, error: L, htmlFallback: C, reload: N };
}
async function Ff(g, u) {
  if (!u) return {};
  try {
    const M = await $n(
      "/settings/?reportkey=" + encodeURIComponent(u),
      {},
      g
    );
    return M && typeof M == "object" ? M : {};
  } catch {
    return {};
  }
}
function Cl(g) {
  const u = Mf(), M = fr(), $ = me(() => u.fullPath), {
    meta: L,
    loading: C,
    error: N,
    htmlFallback: P,
    reload: q
  } = Pf(M, $), R = Pi(null), G = Te(!1);
  async function vt() {
    const xt = u.meta.reportKey;
    if (!xt) {
      R.value = null;
      return;
    }
    G.value = !0;
    try {
      R.value = await Ff(M, xt);
    } finally {
      G.value = !1;
    }
  }
  cr($, vt, { immediate: !0 });
  const bt = me(() => M.prefix + u.path), Bt = me(() => u.fullPath.slice(u.path.length)), Mt = me(() => {
    const xt = L.value;
    if (!xt || G.value) return null;
    const Yt = R.value || {};
    return { ...xt, preferences: Yt, favorites: Yt.favorites || {} };
  }), Et = me(
    () => !!P.value || !!Mt.value && !g.includes(Mt.value.report_type)
  );
  return cr(
    () => L.value,
    (xt) => {
      xt && xt.title && M.pushCrumb(xt.title, u.fullPath);
    }
  ), { meta: Mt, loading: C, error: N, isNotFound: Et, reload: q, origin: bt, search: Bt, route: u };
}
function dr(g) {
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
function Xo() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function pr(g, u, M) {
  const $ = Xo();
  let L = 0, C = 0;
  if (g && (L = g.clientWidth || 0, C = g.clientHeight || 0), (!L || !C) && $)
    try {
      !L && u && (L = $(u).width() || 0), !C && M && (C = $(M).height() || 0);
    } catch {
    }
  return { width: L, height: C };
}
function Vn(g, u) {
  if (g && typeof g.querySelector == "function") {
    const $ = g.querySelector(u);
    if ($ && $.clientWidth) return $.clientWidth;
    if (g.clientWidth) return g.clientWidth;
  }
  const M = Xo();
  if (M)
    try {
      const $ = M(u).width();
      if ($) return $;
    } catch {
    }
  return 0;
}
function hr({ hostEl: g, singleEl: u, single: M }) {
  if (M) return u ? [u] : [];
  const $ = Xo(), L = g || (typeof document < "u" ? document : null);
  if ($ && L)
    try {
      if (L === document) return $("#grid").find(".graph").toArray();
      const C = $(L).find(".graph").toArray();
      if (C.length) return C;
    } catch {
    }
  return L && typeof L.querySelectorAll == "function" ? Array.from(L.querySelectorAll(".graph")) : [];
}
function zn(g) {
  const u = g || (typeof document < "u" ? document : null);
  if (!(!u || typeof u.querySelectorAll != "function"))
    try {
      u.querySelectorAll("svg").forEach((M) => M.remove());
    } catch {
    }
}
function $l(g) {
  const u = g && g.preferences || {}, M = u.favorites || g && g.favorites || {};
  return u.favorites = M, window.preferences = u, window.favorites = u.favorites, { preferences: u, favorites: u.favorites };
}
function Lf({ prefix: g = "", t: u = (M) => M } = {}) {
  function M(P) {
    let q = parseInt(P.color);
    if (P.inventory_item || P.leadtime) {
      if (!isNaN(q))
        return q >= 100 && q < 999999 ? "#008000" : q === 0 ? "#f00" : q === 999999 ? "white" : (q = Math.round(q / 100 * 255), "rgb(255," + q + ",0)");
    } else {
      const R = Math.round(parseInt(P.delay) / 8640) / 10;
      if (parseInt(P.criticality) === 999) return "#f00";
      if (R < 0 || R === 0) return "#008000";
      if (R > 0)
        return q > 100 || q < 0 ? "#f00" : "rgb(255," + Math.round(q / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function $(P) {
    return typeof P == "string" || P instanceof String ? P.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : P;
  }
  function L(P, q, R) {
    const G = window.gantt, vt = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, bt = window.jQuery("#jqgh_grid_operationplans").width() || 1, Bt = bt / 1e4, Mt = 1e4 / bt * 0.5, Et = [], xt = (R.operationplans || []).slice().sort((W, V) => {
      const J = Number(W.start_ts ?? W.startdate ?? W.x ?? 0), yt = Number(V.start_ts ?? V.startdate ?? V.x ?? 0);
      if (J !== yt) return J - yt;
      const ot = Number(W.end_ts ?? W.enddate ?? (W.x ?? 0) + (W.w ?? 0)), Nt = Number(V.end_ts ?? V.enddate ?? (V.x ?? 0) + (V.w ?? 0));
      if (ot !== Nt) return ot - Nt;
      const Lt = Number(W.x) || 0, k = Number(V.x) || 0;
      if (Lt !== k) return Lt - k;
      const O = Number(W.w) || 0, U = Number(V.w) || 0;
      return O !== U ? O - U : String(W.reference || "").localeCompare(String(V.reference || ""));
    }), Yt = [];
    for (const W of xt) {
      const V = Number(W.x) || 0, J = Math.max(Number(W.w) || 0, 1), yt = V + J;
      let ot = 0;
      for (; ot < Et.length; ++ot)
        if (V >= Et[ot] - Mt) {
          Et[ot] = yt;
          break;
        }
      ot >= Et.length && Et.push(yt);
      const Nt = vt[W.type] || "";
      let k = `<a href="${Nt ? `${g}/data/input/${Nt}/?reference=${encodeURIComponent(String(W.reference || ""))}` : "#"}"><rect class="opplan" x="${V}" y="${-ot * G.rowsize}" fill="${M(W)}" width="${J}" height="${G.rowsize - 3}"`;
      W.status === "proposed" && (k += ' fill-opacity="0.5"');
      for (const [O, U] of Object.entries(W))
        U != null && (O === "w" || O === "x" || (k += ` data-${O}="${$(String(U))}"`));
      k += "/></a>", Yt.push(k);
    }
    return Yt.push(
      `<line x1="${R.due}" y1="${G.rowsize}" x2="${R.due}" y2="-${Et.length * G.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), Yt.push(
      `<line x1="${R.current}" y1="${G.rowsize}" x2="${R.current}" y2="-${Et.length * G.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${G.rowsize * Et.length + 3}px"><g class="transformer" transform="scale(${Bt},1) translate(0, ${(Et.length - 1) * G.rowsize + 3})" title="${Et.length}">` + Yt.join(`
`) + "</g></svg>";
  }
  function C(P) {
    if (P === void 0 || P === "") return "";
    let q = "";
    for (const R in P)
      q += P[R] + `<a href="${g}/detail/input/resource/` + window.admin_escape(P[R]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return q;
  }
  function N() {
    const P = this, q = (Et) => window.jQuery(P).attr("data-" + Et), R = window.gettext || ((Et) => Et);
    let G = "", vt = Math.round(parseFloat(parseInt(q("delay"))) / 8640) / 10;
    vt < 0.1 ? vt = "" + -vt + " days early" : vt > 0.1 ? vt = "" + vt + " days late" : vt = "on time", q("description") && (G += R("description") + ": " + q("description") + "<br>"), q("batch") && (G += R("batch") + ": " + q("batch") + "<br>");
    const bt = q("type"), Bt = (Et) => window.grid ? window.grid.formatNumber(Et) : Et, Mt = (Et) => R(Et) + "<br>" + (q("operation") ? q("operation") + "<br>" : "") + R("reference") + ": " + q("reference") + "<br>" + G + R("start") + ": " + q("startdate") + "<br>" + R("end") + ": " + q("enddate") + "<br>" + R("quantity") + ": " + Bt(parseFloat(q("quantity"))) + "<br>" + (q("required_quantity") != null ? R("required quantity") + ": " + Bt(parseFloat(q("required_quantity"))) + "<br>" : "") + R("criticality") + ": " + q("criticality") + "<br>" + R("delay") + ": " + vt + "<br>" + R("status") + ": " + R(q("status")) + "<br>";
    return bt === "MO" ? Mt("manufacturing order") : bt === "WO" ? Mt("work order") : bt === "PO" ? Mt("purchase order").replace(
      "<br>",
      " " + q("item") + " @ " + q("location") + "<br>" + (q("supplier") ? R("supplier") + ": " + q("supplier") + "<br>" : "")
    ) : bt === "DO" ? Mt("distribution order").replace(
      "<br>",
      " " + q("item") + " @ " + q("location") + "<br>" + (q("origin") ? R("origin") + ": " + q("origin") + "<br>" : "")
    ) : bt === "STCK" ? R("inventory") + "<br>" + q("item") + " @ " + q("location") + "<br>" + R("quantity") + ": " + Bt(parseFloat(q("quantity"))) + "<br>" : bt === "DLVR" ? R("customer delivery") + "<br>" + G + q("item") + " @ " + q("location") + "<br>" + R("demand") + ": " + q("demand") + "<br>" + R("start") + ": " + q("startdate") + "<br>" + R("end") + ": " + q("enddate") + "<br>" + R("quantity") + ": " + Bt(parseFloat(q("quantity"))) + "<br>" + R("criticality") + ": " + q("criticality") + "<br>" + R("delay") + ": " + vt + "<br>" + R("status") + ": " + R(q("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: { ganttcell: L, reslistfmt: C, buildcolor: M, escapeAttribute: $, buildtooltip: N },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(P) {
      if (window.jQuery("#curerror").html(""), P.rows && P.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(u("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: N,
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
function qf({
  prefix: g = "",
  t: u = ($) => $,
  d3: M = null
} = {}) {
  let $ = [], L = [], C = {}, N = {}, P = {}, q = {}, R = 0, G = 0, vt = 150, bt = null, Bt = null, Mt = null, Et = null, xt = null, Yt = null, W = null, V = null, J = { translate: [0, 0], scale: 1 }, yt = null, ot = null, Nt = null, Lt = null, k = !1;
  const O = {}, U = {}, j = {};
  let pt = null;
  function zt() {
    if (typeof document > "u" || document.getElementById("frepple-path-styles")) return;
    const z = document.createElement("style");
    z.id = "frepple-path-styles", z.textContent = `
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
`, document.head.appendChild(z);
  }
  const Gt = () => {
    var z, Z;
    if (pt) {
      if ((z = pt.matches) != null && z.call(pt, "#svggraph,[data-d3-single]")) return pt;
      const I = (Z = pt.querySelector) == null ? void 0 : Z.call(pt, "#svggraph,[data-d3-path]");
      return I || pt;
    }
    return typeof document < "u" ? document.getElementById("svggraph") : null;
  };
  function $t(z) {
    return z && [
      "operation",
      "operation_alternate",
      "routing",
      "split",
      "alternate",
      "itemsupplier",
      "itemdistribution",
      "itemdistribution_alternate"
    ].includes(z.type);
  }
  function Jt(z) {
    switch (z) {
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
  function rt(z) {
    if (z === void 0 || z === "") return "";
    let Z = "";
    for (const I in z) {
      const F = Array.isArray(z[I]) ? z[I][0] : z[I];
      Z += F + `<a href="${g}/detail/input/resource/` + window.admin_escape(String(F)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    }
    return Z;
  }
  function ct(z) {
    return z.type === "resource" ? "resource" : z.type === "buffer" ? "buffer" : "operation";
  }
  function ft() {
    return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
  }
  function st(z) {
    if (!z || !z.operation || typeof document > "u") return "";
    const Z = document.createElement("div");
    return Z.innerHTML = z.operation, (Z.textContent || "").trim();
  }
  function jt() {
    const z = typeof window < "u" ? window.jQuery : null;
    if (!z) return { jq: null, grid: null, ids: [] };
    const Z = z("#grid");
    if (!Z.length) return { jq: z, grid: null, ids: [] };
    try {
      return { jq: z, grid: Z, ids: Z.jqGrid("getDataIDs") || [] };
    } catch {
      return { jq: z, grid: null, ids: [] };
    }
  }
  function Wt() {
    const z = typeof window < "u" ? window.jQuery : null;
    z && z("#grid").find(".table-success").removeClass("table-success");
  }
  function te(z) {
    const { jq: Z, grid: I, ids: F } = jt();
    if (!Z || !I) return;
    let Ot = null;
    for (const ae of F) {
      const Tt = st(I.jqGrid("getRowData", ae));
      if (Tt && z.indexOf(Tt) >= 0) {
        const re = I.find("#" + Z.escapeSelector(String(ae)));
        re.addClass("table-success"), Ot || (Ot = re);
      }
    }
    if (!Ot) return;
    const H = Ot.closest(".ui-jqgrid-bdiv");
    if (!H.length) return;
    const Xt = Ot[0].offsetTop, At = H.scrollTop(), oe = H.height(), Me = Ot.outerHeight();
    (Xt < At || Xt + Me > At + oe) && H.stop().animate({ scrollTop: Xt - oe / 2 + Me / 2 }, 200);
  }
  function It(z) {
    const Z = ft();
    Z && (Z.textContent = z.tooltip ? z.tooltip.join(`
`) : z.name, Z.style.display = "block"), te(z.operationNames || [z.name]);
  }
  function nt() {
    const z = ft(), Z = typeof window < "u" ? window.jQuery : null, I = M.event;
    if (!z || !Z || !I) return;
    const F = Z(z).outerWidth(), Ot = Z(z).outerHeight();
    let H = I.clientX + 10, Xt = I.clientY - 32;
    H + F > window.innerWidth && (H = I.clientX - F - 10), Xt + Ot > window.innerHeight && (Xt = I.clientY - Ot - 8), Xt < 0 && (Xt = I.clientY + 16), z.style.left = H + "px", z.style.top = Xt + "px";
  }
  function mt() {
    const z = ft();
    z && (z.style.display = "none"), Wt();
  }
  function ht(z) {
    if (!bt || !W) return;
    const Z = bt.attr("viewBox");
    if (!Z) return;
    const [I, F, Ot, H] = Z.split(/[\s,]+/).map(Number), Xt = J.scale || 1, [At, oe] = J.translate || [0, 0], Me = z.x * Xt + At, ae = z.y * Xt + oe, Tt = 60;
    if (Me > I + Tt && Me < I + Ot - Tt && ae > F + Tt && ae < F + H - Tt)
      return;
    const re = I + Ot / 2 - z.x * Xt, Le = F + H / 2 - z.y * Xt;
    W.translate([re, Le]), J = { translate: [re, Le], scale: Xt };
    const vn = "translate(" + re + "," + Le + ") scale(" + Xt + ")";
    for (const An of [Bt, V])
      An && An.transition().duration(300).attr("transform", vn);
  }
  function wt(z, Z) {
    Mt && Mt.each(function(I) {
      if (!I || !(I.id === z.id || I.operationNames && I.operationNames.indexOf(Z) >= 0)) return;
      const Ot = M.select(this);
      this.style.setProperty(
        "--node-translate",
        Ot.attr("transform") || "translate(0,0)"
      ), Ot.classed("path-node-highlight", !0);
    });
  }
  function Rt() {
    Mt && M.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
  }
  function Vt(z) {
    const Z = typeof window < "u" ? window.jQuery : null;
    if (!Z) return;
    const I = Z("#grid").jqGrid("getRowData", Z(z).attr("id")), F = st(I);
    if (!F || !(F in C)) return;
    const Ot = $[C[F]];
    Ot && (ht(Ot), wt(Ot, F));
  }
  function St(z) {
    const Z = z.currentTarget;
    Nt && clearTimeout(Nt), Lt = Z, Nt = setTimeout(() => {
      Nt = null, Lt === Z && Vt(Z);
    }, 1e3);
  }
  function ee() {
    Nt && (clearTimeout(Nt), Nt = null), Lt = null, Rt();
  }
  function tt() {
    const z = typeof window < "u" ? window.jQuery : null;
    !z || k || (z(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", St), z(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", ee), k = !0);
  }
  function X() {
    const z = typeof window < "u" ? window.jQuery : null;
    !z || !k || (z(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), z(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), k = !1);
  }
  function Ut() {
    const z = Gt();
    if (!z) return null;
    const Z = typeof getComputedStyle == "function" ? getComputedStyle(z) : null, I = Z ? (parseFloat(Z.paddingLeft) || 0) + (parseFloat(Z.paddingRight) || 0) : 0, F = Z ? (parseFloat(Z.paddingTop) || 0) + (parseFloat(Z.paddingBottom) || 0) : 0;
    return {
      el: z,
      width: Math.max(200, (z.clientWidth || 800) - I),
      height: Math.max(150, (z.clientHeight || 400) - F)
    };
  }
  function _t(z) {
    let Z = z.halfW || 52, I = z.halfH || 14;
    return (z.type === "routing" || z.type === "alternate" || z.type === "split") && z.numsuboperations > 0 && (z.type === "alternate" || z.type === "split" ? I = 13 * (2 + z.numsuboperations) : I = 13 * 1.4), [Z, I];
  }
  function qt() {
    if (!bt) return;
    const z = Ut();
    if (!z) return;
    let Z = 1 / 0, I = -1 / 0, F = 1 / 0, Ot = -1 / 0;
    for (const Tt of $) {
      if (!j[Tt.id]) continue;
      const [re, Le] = _t(Tt);
      Tt.x - re < Z && (Z = Tt.x - re), Tt.x + re > I && (I = Tt.x + re), Tt.y - Le < F && (F = Tt.y - Le), Tt.y + Le > Ot && (Ot = Tt.y + Le);
    }
    if (!isFinite(Z) || !isFinite(F)) return;
    F -= 50;
    const H = 40;
    let Xt = Z - H, At = F - H, oe = I - Z + 2 * H, Me = Ot - F + 2 * H;
    const ae = z.width / z.height;
    if (oe / Me < ae) {
      const Tt = Me * ae;
      Xt -= (Tt - oe) / 2, oe = Tt;
    } else {
      const Tt = oe / ae;
      At -= (Tt - Me) / 2, Me = Tt;
    }
    bt.attr("width", z.width).attr("height", z.height).attr("viewBox", Xt + " " + At + " " + oe + " " + Me), z.el.scrollTop = 0, z.el.scrollLeft = 0;
  }
  function kt() {
    if (!bt) return;
    const z = Ut();
    z && (bt.attr("width", z.width), qt());
  }
  function Ht() {
    if (ot && (clearTimeout(ot), ot = null), !!yt) {
      try {
        yt.disconnect();
      } catch {
      }
      yt = null;
    }
  }
  function ce() {
    Ht();
    const z = Gt();
    !z || typeof ResizeObserver > "u" || (yt = new ResizeObserver(() => {
      ot && clearTimeout(ot), ot = setTimeout(() => {
        ot = null, kt();
      }, 120);
    }), yt.observe(z));
  }
  function ye(z, Z) {
    const I = {}, F = [z];
    for (I[z] = !0; F.length; ) {
      const Ot = F.pop();
      for (const H of L) {
        const Xt = H.source.id, At = H.target.id;
        let oe = -1;
        Z ? At === Ot && (oe = Xt) : Xt === Ot && (oe = At), oe >= 0 && !I[oe] && (I[oe] = !0, F.push(oe));
      }
    }
    return I;
  }
  function _e(z) {
    const Z = {};
    for (const I of $) I.level === z && (Z[I.id] = !0);
    return Z;
  }
  function He(z, Z) {
    let I = !0;
    for (; I; ) {
      I = !1;
      for (const F of $) {
        if (!z[F.id] || F.parent < 0) continue;
        const Ot = $[F.parent];
        if (!(!Ot || Ot.type !== "routing")) {
          z[Ot.id] || (z[Ot.id] = !0, I = !0);
          for (const H of $)
            if (H.parent === Ot.id) {
              z[H.id] || (z[H.id] = !0, I = !0);
              const Xt = ye(H.id, Z);
              for (const At in Xt)
                z[At] || (z[At] = !0, I = !0);
            }
        }
      }
    }
    return z;
  }
  function Rr(z, Z) {
    let I = !0;
    for (; I; ) {
      I = !1;
      for (const F of $) {
        if (!z[F.id] || F.parent < 0) continue;
        const Ot = $[F.parent];
        if (!Ot || Ot.type !== "routing") continue;
        const H = ye(F.id, !0);
        for (const Xt in H) {
          const At = $[parseInt(Xt)];
          At && At.type === "buffer" && !Z[Xt] && !z[Xt] && (z[Xt] = !0, I = !0);
        }
      }
    }
    return z;
  }
  function qi(z, Z) {
    let I = !0;
    for (; I; ) {
      I = !1;
      for (const F of $) {
        if (!z[F.id] || !$t(F)) continue;
        const Ot = ye(F.id, !0);
        for (const H in Ot)
          !Z[H] && !z[H] && (z[H] = !0, I = !0);
      }
    }
    return z;
  }
  function Qn(z, Z) {
    for (const I of $) {
      if (I.type !== "resource" || Z && Z[I.id]) continue;
      let F = !0, Ot = !1;
      for (const H of L)
        if (H.type === "load" && H.target.id === I.id && (Ot = !0, !z[H.source.id])) {
          F = !1;
          break;
        }
      Ot && F && (z[I.id] = !0);
    }
    return z;
  }
  function gr(z, Z) {
    let I = !0;
    for (; I; ) {
      I = !1;
      for (const F of $) {
        if (z[F.id] || Z && Z[F.id] || !$t(F)) continue;
        let Ot = !1, H = !0;
        for (const Xt of L) {
          if (Xt.type !== "flow") continue;
          let At = null;
          if (Xt.source.id === F.id && Xt.target.type === "buffer" ? At = Xt.target : Xt.target.id === F.id && Xt.source.type === "buffer" && (At = Xt.source), !!At && (Ot = !0, !z[At.id])) {
            H = !1;
            break;
          }
        }
        Ot && H && (z[F.id] = !0, I = !0);
      }
    }
    return z;
  }
  function Or(z, Z) {
    for (const I of $) {
      if (I.type !== "buffer" || Z[I.id]) continue;
      let F = !1, Ot = !0;
      for (const H of L)
        if (H.type === "flow" && H.target.id === I.id && $t(H.source) && (F = !0, !z[H.source.id])) {
          Ot = !1;
          break;
        }
      F && Ot && (z[I.id] = !0);
    }
    return z;
  }
  function Ge() {
    for (const F of $) j[F.id] = !0;
    const z = {};
    let Z = null, I = null;
    for (const F in O)
      O[F] && (Z === null || parseFloat(F) < Z) && (Z = parseFloat(F));
    for (const F in U)
      U[F] && (I === null || parseFloat(F) > I) && (I = parseFloat(F));
    if (Z !== null) {
      let F = {};
      const Ot = _e(Z);
      for (const H in Ot) z[H] = !0;
      for (const H in Ot) {
        const Xt = ye(parseInt(H), !0);
        for (const At in Xt) Ot[At] || (F[At] = !0);
      }
      F = He(F, !0), F = Or(F, z), F = gr(F, z), F = Qn(F, z);
      for (const H in F)
        z[H] || (j[H] = !1);
    }
    if (I !== null) {
      let F = {};
      const Ot = _e(I), H = {};
      for (const Xt in Ot) {
        z[Xt] = !0;
        const At = ye(parseInt(Xt), !0);
        for (const oe in At) H[oe] = !0;
      }
      for (const Xt in Ot) {
        const At = ye(parseInt(Xt), !1);
        for (const oe in At) Ot[oe] || (F[oe] = !0);
      }
      F = He(F, !1), F = qi(F, H), F = Rr(F, H), F = Or(F, z), F = gr(F, z), F = Qn(F, z);
      for (const Xt in F)
        z[Xt] || (j[Xt] = !1);
    }
    Mt && Mt.style("display", (F) => j[F.id] ? null : "none"), Et && Et.style(
      "display",
      (F) => j[F.source.id] && j[F.target.id] ? null : "none"
    ), xt && (xt.style("display", (F) => {
      for (const Ot in O)
        if (O[Ot] && F.level > parseFloat(Ot)) return "none";
      for (const Ot in U)
        if (U[Ot] && F.level < parseFloat(Ot)) return "none";
      return null;
    }), xt.selectAll("line.level-upstream-vertical").style(
      "display",
      (F) => F.show_upstream && !O[F.level] ? null : "none"
    ), xt.selectAll("line.level-downstream-vertical").style(
      "display",
      (F) => F.show_downstream && !U[F.level] ? null : "none"
    )), _r();
  }
  function Pr(z, Z) {
    const I = Z === "upstream" ? O : U;
    if (I[z]) delete I[z];
    else {
      for (const F in I) I[F] && delete I[F];
      I[z] = !0;
    }
    Ge();
  }
  function Re(z, Z) {
    M.event.stopPropagation(), Pr(z.level, Z);
  }
  function Di(z) {
    if (z.parent >= 0 && z.suboperindex >= 0) {
      const Z = $[z.parent], I = Z && Z.halfW ? 2 * Z.halfW : 105, F = Z && Z.numsuboperations > 0 ? Z.numsuboperations : 1, Ot = 8, H = 4, Xt = (I - 2 * Ot) / F;
      z._subopW = Xt - 2 * H;
    }
    return "translate(" + z.x + " " + z.y + ")";
  }
  function Fr(z) {
    const Z = 2 * z.alpha / 10;
    Mt.attr("transform", (I) => {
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
            I.x = $[I.parent].x, I.y = $[I.parent].y + (I.suboperindex + $[I.parent].numsuboperations + 1) * 30 - 5;
          else {
            const F = $[I.parent], Ot = F && F.halfW ? 2 * F.halfW : 105, H = Ot / 2, Xt = 8;
            I.y = $[I.parent].y, I.x = $[I.parent].x - H + Xt + (I.suboperindex - 0.5) * (Ot - 2 * Xt) / $[I.parent].numsuboperations;
          }
        else
          I.x = vt * (0.5 + G - I.level), I.type !== "buffer" && (I.y += (1e3 - I.y) * Z);
      else I.parent < 0 && (I.type !== "resource" && (I.x = vt * (0.5 + G - I.level)), I.y += (1e3 - I.y) * Z);
      return Di(I);
    }), mr();
  }
  function mr() {
    Et && Et.attr("d", function(z) {
      const Z = z.source, I = z.target, F = (Z.x + I.x) / 2;
      return `M${Z.x},${Z.y} C${F},${Z.y} ${F},${I.y} ${I.x},${I.y}`;
    });
  }
  function _r() {
    if (!xt) return;
    let z = 1 / 0;
    for (const I of $) {
      let F = I.y;
      I.type === "resource" ? F = I.y - (I.halfH || 14) : (I.type === "routing" || I.type === "alternate" || I.type === "split") && I.numsuboperations && (F = I.type === "routing" ? I.y - 40 : I.y - 13), F < z && (z = F);
    }
    isFinite(z) || (z = 60);
    const Z = z - 40;
    xt.attr("transform", (I) => "translate(" + I.x + " " + Z + ")");
  }
  function Lr(z) {
    const Z = M, I = Gt();
    if (!Z || !I) return;
    $ = [], L = [], C = {}, N = {}, P = {}, q = {}, R = 0, G = 0;
    for (const dt in O) delete O[dt];
    for (const dt in U) delete U[dt];
    const F = z && z.rows || [];
    let Ot = -1;
    const H = {};
    for (const dt of F) {
      const le = dt.operation || dt.item || dt.id;
      if (!le || le in C && dt.type !== "purchase") continue;
      const ke = parseInt(dt.realdepth) || 0;
      q[ke] = !0, ke < R && (R = ke), ke > G && (G = ke);
      let an = -1;
      dt.parentoper != null && dt.parentoper in C && (an = C[dt.parentoper]);
      let Ce = "operation";
      (dt.alternate === "true" || dt.alternate === !0) && (Ce = "operation_alternate"), ["alternate", "routing", "split"].includes(dt.type) ? Ce = dt.type : dt.type === "purchase" ? Ce = "itemsupplier" : dt.type === "distribution" && (Ce = dt.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
      const Nn = dt.numsuboperations != null ? Math.abs(parseInt(dt.numsuboperations)) : 0;
      let xe = -1;
      if (Ce === "itemsupplier" && Array.isArray(dt.buffers)) {
        const pe = dt.buffers.map((ge) => ge[0]).sort().join("|");
        pe && pe in H && (xe = H[pe]);
      }
      if (xe < 0)
        Ot += 1, xe = $.push({
          id: Ot,
          level: ke,
          name: le,
          operationNames: [le],
          item: dt.item || le,
          tooltip: dt.type === "purchase" ? [le.replace(" from ", ` from:
`) + " (" + (dt.priority || 1) + ")"] : [le],
          weight: 1,
          type: Ce,
          parent: an,
          suboperindex: dt.suboperation != null ? parseInt(dt.suboperation) : 0,
          numsuboperations: Nn,
          halfW: 52,
          halfH: 13,
          y: 1e3 + Ot,
          charge: an > -1 ? 0 : -200
        }) - 1;
      else if (Ce === "itemsupplier") {
        const pe = le.split(" from "), ge = (pe.length > 1 ? pe[1] : le) + " (" + (dt.priority || 1) + ")", Ye = $[xe];
        Ye.tooltip.indexOf(ge) < 0 && Ye.tooltip.push(ge), Ye.operationNames.indexOf(le) < 0 && Ye.operationNames.push(le);
      }
      if (C[le] = $[xe].id, Array.isArray(dt.blockedby))
        for (const pe of dt.blockedby)
          pe && pe[0] in C && L.push({ source: $[C[pe[0]]], target: $[xe], type: "depends" });
      if (Array.isArray(dt.blocking))
        for (const pe of dt.blocking)
          pe && pe[0] in C && L.push({ source: $[xe], target: $[C[pe[0]]], type: "depends" });
      if (Array.isArray(dt.resources))
        for (const pe of dt.resources) {
          const ge = pe && pe[0];
          ge && (ge in N || (Ot += 1, N[ge] = $.push({
            id: Ot,
            level: ke,
            name: ge,
            weight: 1,
            type: "resource",
            parent: -1,
            suboperindex: 0,
            numsuboperations: 0,
            halfW: 34,
            halfH: 14,
            y: 900 + Ot,
            charge: -200
          }) - 1), L.push({ source: $[xe], target: $[N[ge]], type: "load" }));
        }
      if (Array.isArray(dt.buffers))
        for (const pe of dt.buffers) {
          const ge = pe && pe[0];
          if (!ge) continue;
          const Ye = pe[1] > 0, sn = pe[2] === "infinite", $e = Ye ? ke - 0.5 : ke + 0.5;
          if ($e < R && (R = $e), $e > G && (G = $e), ge in P) {
            const Tn = $[P[ge]];
            Tn.level < $e && (Tn.level = $e), sn && (Tn.infinite = !0), Ye ? L.push({ source: $[xe], target: $[P[ge]], type: "flow" }) : L.push({ source: $[P[ge]], target: $[xe], type: "flow" });
          } else
            Ot += 1, P[ge] = $.push({
              id: Ot,
              level: $e,
              name: ge,
              weight: 1,
              type: "buffer",
              infinite: sn,
              parent: -1,
              suboperindex: 0,
              numsuboperations: 0,
              halfW: 30,
              halfH: 10,
              y: 1050,
              charge: -200
            }) - 1, Ye ? L.push({ source: $[xe], target: $[P[ge]], type: "flow" }) : L.push({ source: $[P[ge]], target: $[xe], type: "flow" });
        }
    }
    if (!$.length) return;
    let Xt = !0, At = 50;
    for (; Xt && At-- > 0; ) {
      Xt = !1;
      for (const dt of L) {
        if (dt.type !== "flow" && dt.type !== "depends") continue;
        const le = dt.source, ke = dt.target;
        if (dt.type === "depends" && le.parent >= 0 && le.parent === ke.parent) continue;
        let an = le.level;
        le.parent >= 0 && $[le.parent] && (an = Math.max(an, $[le.parent].level));
        let Ce = ke.level;
        if (ke.parent >= 0 && $[ke.parent] && (Ce = Math.max(Ce, $[ke.parent].level)), an > Ce) continue;
        const Nn = le.type === "buffer" || ke.type === "buffer" ? 0.5 : 1, xe = Ce + Nn;
        let pe = le;
        le.parent >= 0 && $[le.parent] && (pe = $[le.parent]), pe.level < xe && (pe.level = xe, xe > G && (G = xe), Xt = !0);
      }
    }
    const oe = {};
    for (const dt of $) oe[dt.level] = !0;
    const Me = Object.keys(oe).map(parseFloat).sort((dt, le) => dt - le), ae = {};
    for (let dt = 0; dt < Me.length; dt++) ae[Me[dt]] = dt * 0.5;
    for (const dt of $) dt.level = ae[dt.level];
    const Tt = {};
    for (const dt in q) {
      const le = parseFloat(dt);
      ae[le] !== void 0 && (Tt[ae[le]] = !0);
    }
    q = Tt, R = Me.length > 0 ? 0 : R, G = Me.length > 0 ? (Me.length - 1) * 0.5 : G, I.innerHTML = "", zt();
    const re = Ut(), Le = re ? re.width : I.clientWidth || 800, vn = 2e3;
    vt = Le / (G - R + 1), vt < 500 && (vt = 500);
    for (const dt of $) dt.x = vt * (0.5 + G - dt.level);
    Yt = Z.layout.force().charge((dt) => dt.charge || -200).linkDistance(70).size([Le, vn]).nodes($).links(L).start(), bt = Z.select(I).append("svg").attr("width", Le).attr("height", vn).attr("preserveAspectRatio", "xMinYMin meet"), Bt = bt.append("g");
    const An = bt.append("defs"), Ze = (dt, le) => {
      An.append("marker").attr("id", dt).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", le);
    };
    Ze("path-arrow", "#475569"), Ze("path-arrow-load", "#94a3b8"), Et = Bt.selectAll("path.graphlink").data(L).enter().append("path").attr("class", (dt) => "graphlink " + dt.type).attr("fill", "none").attr(
      "stroke",
      (dt) => dt.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
    ).attr("stroke-width", (dt) => dt.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (dt) => dt.type === "load" ? "5,4" : null).attr(
      "marker-end",
      (dt) => dt.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
    ), Mt = Bt.selectAll("g.path-node").data($).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(dt) {
      Z.event && Z.event.defaultPrevented || (window.location.href = `${g}/detail/input/${ct(dt)}/${window.admin_escape(dt.name)}/`);
    }).on("mouseover", function(dt) {
      It(dt);
    }).on("mousemove", function() {
      nt();
    }).on("mouseout", function() {
      const dt = M.event;
      dt && dt.relatedTarget && this.contains(dt.relatedTarget) || mt();
    }).call(Yt.drag), Mt.filter((dt) => dt.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (dt) => Jt(dt.type)), Mt.filter((dt) => dt.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (dt) => Jt(dt.type)), Mt.filter((dt) => dt.type !== "resource" && dt.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (dt) => Jt(dt.type)), Mt.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((dt) => dt.name && dt.name.length > 16 ? dt.name.slice(0, 15) + "…" : dt.name), Yt.on("tick", Fr), pn(), W = Z.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
      J = {
        translate: [Z.event.translate[0], Z.event.translate[1]],
        scale: Z.event.scale
      };
      const dt = "translate(" + J.translate + ") scale(" + J.scale + ")";
      Bt.attr("transform", dt), V && V.attr("transform", dt);
    }), bt.call(W).on("dblclick.zoom", null), Ge(), tt(), ce(), qt();
  }
  function pn(z) {
    const Z = [];
    for (const F in q) Z.push(parseFloat(F));
    Z.sort((F, Ot) => F - Ot);
    const I = [];
    for (let F = 0; F < Z.length; F++)
      I.push({
        level: Z[F],
        x: vt * (0.5 + G - Z[F]),
        y: 900,
        show_upstream: F < Z.length - 1,
        show_downstream: F > 0
      });
    V = bt.append("svg:g"), xt = V.selectAll("g.level-control").data(I).enter().append("svg:g").attr("class", "level-control").attr("transform", (F) => "translate(" + F.x + " " + F.y + ")"), xt.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (F) => F.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (F) => Re(F, "upstream")).append("svg:title").text(u("Collapse/expand upstream")), xt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-horizontal").attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (F) => F.show_upstream ? null : "none").on("click", (F) => Re(F, "upstream")), xt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (F) => F.show_upstream ? null : "none").on("click", (F) => Re(F, "upstream")), xt.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (F) => F.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (F) => Re(F, "downstream")).append("svg:title").text(u("Collapse/expand downstream")), xt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-horizontal").attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (F) => F.show_downstream ? null : "none").on("click", (F) => Re(F, "downstream")), xt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (F) => F.show_downstream ? null : "none").on("click", (F) => Re(F, "downstream")), _r();
  }
  return {
    id: "path",
    globals: { reslistfmt: rt },
    mount(z, Z) {
      if (z && (pt = z), Z)
        try {
          Lr(Z);
        } catch (I) {
          console.error("Failed to draw the supply path graph", I);
        }
    },
    update(z) {
      if (z)
        try {
          Lr(z);
        } catch (Z) {
          console.error("Failed to draw the supply path graph", Z);
        }
    },
    resize: kt,
    destroy(z = null) {
      if (X(), Ht(), Nt && (clearTimeout(Nt), Nt = null), Lt = null, mt(), Rt(), Yt && Yt.stop(), bt)
        try {
          bt.remove();
        } catch {
        }
      try {
        zn(z || pt);
      } catch {
      }
      Mt = null, Et = null, xt = null, V = null, bt = null, Bt = null, J = { translate: [0, 0], scale: 1 }, (!z || z === pt) && (pt = null);
    }
  };
}
const El = {
  pegging: (g) => Lf(g),
  path: (g) => qf(g)
};
function Df(g) {
  return !!g && Object.prototype.hasOwnProperty.call(El, g);
}
function Bf(g, u) {
  const M = El[g];
  return M ? M(u) : null;
}
function If(g, u, M) {
  let $;
  if (M.entity === "material") $ = "input/buffer";
  else if (M.entity === "capacity") $ = "input/resource";
  else if (M.entity === "forecast") {
    const L = M.owner.substring(0, M.owner.lastIndexOf(" - "));
    return g + '<a href="' + window.url_prefix + "/detail/forecast/forecast/" + window.admin_escape(L) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
  } else M.entity === "demand" ? $ = "input/demand" : $ = "input/operation";
  return window.jQuery.jgrid.htmlEncode(g) + '<a href="' + window.url_prefix + "/detail/" + $ + "/" + window.admin_escape(g) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
}
function jf(g, u, M) {
  const $ = window.gettext ? window.gettext("days") : "days";
  let L = 0, C = 0, N, P = [], q = [];
  if (g === void 0 || g === "" || g === null) return "";
  if (typeof g == "number")
    C = g, N = Math.sign(C);
  else
    switch (N = g.indexOf("-") > -1 ? -1 : 1, P = g.replace(/ +/g, " ").split(" "), P.length === 1 ? (q = g.split(":"), L = 0) : (q = P[1].split(":"), L = P[0] !== "" ? parseFloat(P[0]) : 0), q.length) {
      case 0:
        C = Math.abs(L) * 86400;
        break;
      case 1:
        C = Math.abs(L) * 86400 + (q[0] !== "" ? Math.abs(parseFloat(q[0])) : 0);
        break;
      case 2:
        C = Math.abs(L) * 86400 + (q[0] !== "" ? Math.abs(parseFloat(q[0])) : 0) * 60 + (q[1] !== "" ? parseFloat(q[1]) : 0);
        break;
      default:
        C = Math.abs(L) * 86400 + (q[0] !== "" ? Math.abs(parseFloat(q[0])) : 0) * 3600 + (q[1] !== "" ? parseFloat(q[1]) : 0) * 60 + (q[2] !== "" ? parseFloat(q[2]) : 0);
    }
  C = Math.abs(C), L = N < 0 ? Math.floor(C / 86400) : Math.ceil(C / 86400);
  let R = "";
  const G = N * L;
  return G <= 0 ? R = '<div class="invStatus" style="background-color: #008000">' : G > 7 ? R = '<div class="invStatus" style="background-color: #f00">' : R = '<div class="invStatus" style="background-color: rgb(255,' + Math.round((1 - G / 7) * 255) + ',0)">', R + (N * L).toString() + " " + $ + "</div>";
}
function Hf(g, u, M) {
  const $ = parseFloat(M.plannedquantity);
  return (isNaN($) || parseFloat(M.quantity) - $ > 0) && M.status !== "closed" && M.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(g) + "</div>" : window.grid.formatNumber(g);
}
function Uf(g, u, M) {
  const $ = parseFloat(M.delay);
  return isNaN($) || M.status === "closed" || M.status === "canceled" ? "" : $ <= 0 ? 'style="background-color: #008000"' : $ > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - $ / 7) * 255) + ',0)"';
}
function Gf(g, u, M) {
  if (g === void 0 || g === "") return "";
  if (u.colModel.popup) return g;
  let $ = "";
  const L = g.length;
  for (let C = 0; C < L; C++)
    $ !== "" && ($ += "&nbsp;&nbsp;"), $ += '<span><span class="listdetailkey">' + window.jQuery.jgrid.htmlEncode(g[C][1]) + '</span><a href="' + window.url_prefix + "/detail/auth/group/" + g[C][0] + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="auth/group"></span></a></span>&nbsp;';
  return $;
}
function Yf(g, u, M) {
  return g ? '<a class="text-decoration-underline" href="/uploads/' + g + '" target="_blank">.' + g.split(".").pop().toLowerCase() + '&nbsp;<i class="fa fa-paperclip"></i></a>' : "";
}
function _l(g, u, M) {
  const $ = M.app + "/" + M.model;
  return g + '<a href="' + window.url_prefix + "/detail/" + $ + "/" + window.admin_escape(g) + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="' + $ + '"></span></a>';
}
function dn(g) {
  return window.gettext ? window.gettext(g) : g;
}
function Wf(g, u, M) {
  const $ = "<button class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%' onclick='cancelTask(" + M.id + ")'>" + dn("Cancel") + "</button>";
  return g === "Failed" ? "<span class='bg-danger' style='display:block; margin:-5px; line-height:32px'>" + dn("failed") + "</span>" : g === "Waiting" ? dn("waiting") + "&nbsp;&nbsp;" + $ : g === "Done" ? dn("done") : g === "Canceled" ? dn("canceled") : M.cancelable === "True" || M.cancelable === !0 ? g + "&nbsp;&nbsp;" + $ : g;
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
  const $ = M.id, L = "class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%'";
  return M.name === "backup" ? "<a " + L + ' href="' + window.url_prefix + "/execute/logdownload/" + $ + '/">' + dn("download") + "</a>&nbsp;<a " + L + ` onclick="deletebutton('` + window.url_prefix + "/execute/logdelete/" + $ + `/')">` + dn("Delete") + "</a>" : "<a " + L + ' href="' + window.url_prefix + "/execute/logfrepple/" + $ + '/">' + dn("view") + "</a>";
}
function Xf(g) {
  const u = window.interpolate ? window.interpolate(dn("You are about to cancel task %s"), [g]) : dn("You are about to cancel task") + " " + g;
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
const zl = {
  problem: () => ({ globals: { probfmt: If } }),
  demand: () => ({ globals: { delayfmt: jf, plannedquantitycellattr: Hf } }),
  deliveryorder: () => ({ globals: { enddatecellattr: Uf } }),
  userlist: () => ({ globals: { grouplistformatter: Gf } }),
  commentlist: () => ({ globals: { attachment: Yf, objectfmt: _l } }),
  follower: () => ({ globals: { objectfmt: _l } }),
  execute: () => ({ globals: { status: Wf, logbutton: Qf, cancelTask: Xf, deletebutton: Vf } }),
  reportlist: () => ({ globals: { reportlink: Zf, dont_show_related_objects_for_deletion: !0 } })
};
function Kf(g) {
  return !!g && Object.prototype.hasOwnProperty.call(zl, g);
}
function Jf(g, u) {
  const M = zl[g];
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
}, Sd = { class: "d-inline-block" }, Cd = { class: "d-inline-block" }, $d = { class: "d-inline-block" }, Ed = { style: { "text-align": "center" } }, zd = {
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
    const M = g, $ = u, L = fr(), C = Te(null), N = me(() => M.meta.report || {}), P = me(() => M.meta.preferences || {}), q = me(() => N.value.variableheight !== !1), R = me(
      () => !!N.value.height && (!q.value || !P.value.details || P.value.details === "bottom")
    ), G = me(() => M.meta.permissions || {}), vt = me(() => M.meta.actions || []), bt = me(() => ie(M.meta.title || "")), Bt = me(() => M.meta.help_url), Mt = me(() => {
      const tt = M.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(tt).sort().map(
        (Ut) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${Ut}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${ie(Dt("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let Et = null, xt = null;
    const Yt = Te(!1);
    let W = 0, V = 0, J = null;
    const yt = Te(null), ot = me(() => !!(yt.value && yt.value.zoom));
    function Nt() {
      const tt = M.search && M.search.length > 0;
      return M.origin + (tt ? M.search + "&format=json" : "?format=json");
    }
    function Lt() {
      const tt = M.meta.colmodel || "";
      return tt.trim() ? new Function("return [" + tt + "];")() : [];
    }
    function k() {
      var tt;
      window.reportkey = M.meta.reportkey, Go({
        timebuckets: M.meta.timebuckets || [],
        formatNumber: (tt = window.grid) == null ? void 0 : tt.formatNumber
      }), $l(M.meta), window.initialfilter = M.meta.filters || void 0, window.default_sort = M.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const X of vt.value)
        try {
          window.actions[X.name] = new Function(X.function);
        } catch (Ut) {
          console.error("Invalid action function for", X.name, Ut);
        }
      if (M.meta.report_startdate && M.meta.report_enddate) {
        const X = (Ut) => new Date(String(Ut).replace(" ", "T"));
        window.horizonstart = X(M.meta.report_startdate), window.horizonend = X(M.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (N.value.isTreeView && Df(M.meta.report_type) && (yt.value = Bf(M.meta.report_type, {
        prefix: L.prefix,
        t: Dt,
        d3: Ne,
        graph: En
      }), yt.value && yt.value.globals && Object.assign(window, yt.value.globals)), Kf(M.meta.spa_renderer)) {
        const X = Jf(M.meta.spa_renderer, {
          prefix: L.prefix,
          t: Dt
        });
        X && X.globals && Object.assign(window, X.globals);
      }
    }
    function O() {
      const tt = window.jQuery, X = N.value.editable && G.value.haschangeperm, Ut = N.value.editable && N.value.multiselect && !M.meta.is_popup && G.value.hasaddperm, _t = {
        url: Nt(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        colModel: Lt(),
        rowNum: M.meta.pagesize,
        rowList: [
          `${M.meta.pagesize}:${M.meta.pagesize}`,
          `${5 * M.meta.pagesize}:${5 * M.meta.pagesize}`,
          `${10 * M.meta.pagesize}:${10 * M.meta.pagesize}`,
          `9999999:${Dt("All")}`
        ],
        autoencode: !0,
        pager: N.value.isTreeView ? null : "#gridpager",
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
          N.value.isTreeView && window.gantt && window.gantt.redraw && window.gantt.redraw(), window.grid.saveColumnConfiguration();
        },
        scrollRows: !0,
        onSortCol: () => window.grid.saveColumnConfiguration(),
        onPaging: (kt) => window.grid.saveColumnConfiguration(kt),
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
            for (const Ht of window.gridTooltipList)
              Ht && typeof Ht.dispose == "function" && Ht.dispose();
          window.gridTooltipList = [];
          for (const Ht of document.querySelectorAll("#grid td"))
            !Ht.hasAttribute("data-bs-toggle") && Ht.scrollWidth > Ht.clientWidth && (Ht.setAttribute("data-bs-toggle", "tooltip"), Ht.setAttribute("data-bs-title", Ht.textContent), Ht.setAttribute("data-bs-placement", "left"));
          const kt = document.querySelectorAll('#grid [data-bs-toggle="tooltip"]');
          window.gridTooltipList = [...kt].map(
            (Ht) => new window.bootstrap.Tooltip(Ht, {
              container: "body",
              trigger: "hover",
              delay: Ht.hasAttribute("data-bs-delay") ? JSON.parse(Ht.getAttribute("data-bs-delay")) : { show: 500, hide: 1e3 }
            })
          );
        },
        loadError: function(kt) {
          if (kt.status === 401) {
            window.location.reload();
            return;
          }
          kt.status === 200 ? (tt("#curerror").html(Dt("Warning: no data found")), tt("#grid").clearGridData()) : tt("#curerror").html(Dt("Error") + ":&nbsp;" + kt.status + "&nbsp;" + kt.statusText);
        },
        loadComplete: function(kt) {
          M.meta.message_when_empty && (tt("#grid_empty_message").remove(), kt.records === 0 && tt(this).getGridParam("postData").filters === void 0 && tt(this).parent().append(
            `<div id="grid_empty_message" style="text-align:center; margin-top:5em">${M.meta.message_when_empty}</div>`
          )), tt("#curerror").html(""), yt.value && Sl(yt.value, kt), window.upload.restoreSelection();
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (kt) => {
              const Ht = kt.item[kt.cmName];
              return Ht == null || Ht === "";
            }
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (kt) => {
              const Ht = kt.item[kt.cmName];
              return Ht == null || Ht === "";
            }
          },
          isnull: {
            operand: "is null",
            text: "is null",
            filter: (kt) => {
              const Ht = kt.item[kt.cmName];
              return Ht == null || Ht === "";
            }
          }
        },
        height: N.value.height && (!q.value || !P.value.details || P.value.details === "bottom") ? P.value.height ? Math.max(150, P.value.height) : N.value.height : Math.max(150, tt(window).height() - tt("#grid").offset().top - (N.value.heightmargin || 85))
      };
      M.meta.is_popup ? _t.onSelectRow = window.grid.setSelectedRow : X ? (_t.cellEdit = !0, _t.cellsubmit = "clientArray", _t.editurl = M.origin, _t.afterEditCell = window.grid.afterEditCell, _t.beforeSaveCell = window.upload.select) : (_t.onSelectRow = null, _t.singleSelectClickMode = "toggle", _t.multiselect = !1), Ut && (_t.multiselect = !0, _t.multiboxonly = !1, _t.noCellSelection = !0, _t.onSelectRow = function() {
        const kt = tt(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(kt.length), $("row-selected", kt);
      }, _t.onSelectAll = function(kt, Ht) {
        $("row-selected", Ht ? kt || [] : []);
      }, _t.formatCell = function(kt, Ht, ce, ye, _e) {
        return window.editrow = ye, window.editcol = _e, ce;
      }, _t.beforeSelectRow = U), M.meta.filters && (_t.postData = { filters: JSON.stringify(M.meta.filters) }), N.value.isTreeView && Object.assign(_t, {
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
      }), tt("#grid").jqGrid(_t), N.value.frozenColumns > 0 && tt("#grid").jqGrid("setFrozenColumns"), N.value.multiselect && !M.meta.is_popup && tt("#cb_grid.cbox").click(window.grid.markAllRows), X && tt("th").bindFirst("click", window.upload.validateSort);
      const qt = tt("#curfilter");
      window.grid.getFilterGroup(tt("#grid"), window.initialfilter, !0, qt);
    }
    function U(tt, X) {
      const Ut = window.jQuery(this), _t = this.rows, qt = Ut.jqGrid("getGridParam", "selrow");
      if (!X.shiftKey && !X.ctrlKey && !X.target.matches('[type="checkbox"]') && Ut.jqGrid("resetSelection"), !X.shiftKey || !qt) return !0;
      const kt = _t.namedItem(qt), Ht = _t.namedItem(tt), ce = Ut.jqGrid("getGridParam", "selarrrow"), ye = kt.rowIndex, _e = Ht.rowIndex;
      for (let He = Math.min(ye, _e); He <= Math.max(ye, _e); He++)
        He !== Ht.rowIndex ? window.jQuery.inArray(_t[He].id, ce) < 0 && Ut.jqGrid("setSelection", _t[He].id, !1) : window.jQuery.inArray(_t[He].id, ce) >= 0 && Ut.jqGrid("setSelection", _t[He].id, !1);
      return !0;
    }
    function j() {
      window.upload.save(M.saveCallback || void 0);
    }
    function pt() {
      window.upload.undo();
    }
    function zt(tt) {
      window.jQuery("#actions").val(tt), window.jQuery("#actions1 span").text(tt), window.grid.runAction(tt);
    }
    function Gt() {
      window.grid.showCopy();
    }
    function $t() {
      window.grid.showUpdate(M.origin);
    }
    function Jt() {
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
    function jt() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function Wt() {
      window.import_show("", void 0, !0);
    }
    function te() {
      window.grid.resetFilter();
    }
    function It() {
      window.grid.showFilter();
    }
    function nt(tt) {
      window.grid.showFieldList(tt.target);
    }
    function mt(tt) {
      window.grid.keyDownSearch(tt);
    }
    function ht() {
      const tt = M.meta.model;
      tt && (window.location.href = `${L.prefix}/data/${tt.app_label}/${tt.model_name}/add/`);
    }
    function wt() {
      const tt = window.jQuery, X = document.getElementById("content-main");
      X && (Et = new ResizeObserver(() => {
        tt("#grid").setGridWidth(tt("#content-main").width());
      }), Et.observe(X), xt = () => {
        let Ut = tt(window).height() - tt("#grid").offset().top - 63;
        Ut < 150 && (Ut = 150), tt("#grid").setGridWidth(tt("#content-main").width()), N.value.height || tt("#grid").setGridHeight(Ut);
      }, tt(window).bind("resize", xt));
    }
    function Rt(tt) {
      if (R.value) {
        Yt.value = !0, W = tt.clientY, J = document.getElementById("content-main"), V = J ? J.getBoundingClientRect().height : 0;
        try {
          tt.target.setPointerCapture(tt.pointerId);
        } catch {
        }
      }
    }
    function Vt(tt) {
      var _t;
      if (!Yt.value || !J) return;
      const X = Math.max(150, V + (tt.clientY - W));
      J.style.height = X + "px";
      const Ut = (_t = window.jQuery) == null ? void 0 : _t.call(window, "#grid");
      Ut && typeof Ut.setGridHeight == "function" && Ut.setGridHeight(X - 52);
    }
    function St() {
      var tt, X;
      if (Yt.value) {
        Yt.value = !1, J = null;
        try {
          (X = (tt = window.grid) == null ? void 0 : tt.saveColumnConfiguration) == null || X.call(tt);
        } catch {
        }
      }
    }
    function ee() {
      if (!G.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable()) return;
      const tt = window.jQuery;
      tt("#content-main").on("dragover", function(X) {
        if (X.originalEvent.dataTransfer.types)
          for (const Ut of X.originalEvent.dataTransfer.types)
            Ut === "Files" && (tt("#content-main").addClass("dropfile"), X.stopPropagation(), X.preventDefault());
      }).on("dragleave", function(X) {
        tt("#content-main").removeClass("dropfile"), X.stopPropagation(), X.preventDefault();
      }).on("drop", function(X) {
        X.originalEvent.dataTransfer.files.length > 0 && (window.import_show("", void 0, !0, void 0, X.originalEvent.dataTransfer.files), X.preventDefault());
      });
    }
    return Yo(async () => {
      if (await Tr(), k(), O(), yt.value && yt.value.init && yt.value.init(), yt.value && C.value)
        try {
          Vo(yt.value, C.value);
        } catch {
        }
      wt(), ee(), window.addEventListener("pointermove", Vt), window.addEventListener("pointerup", St), $("grid-ready");
    }), Li(() => {
      const tt = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const X of window.gridTooltipList)
          X && typeof X.dispose == "function" && X.dispose();
        window.gridTooltipList = [];
      }
      try {
        Qo(yt.value, C.value);
      } catch {
      }
      yt.value = null, Et && (Et.disconnect(), Et = null), window.removeEventListener("pointermove", Vt), window.removeEventListener("pointerup", St), xt && (tt(window).unbind("resize", xt), xt = null);
      try {
        tt("#grid").data("jqGrid") && tt("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (tt, X) => {
      const Ut = wl("tooltip");
      return Qt(), Kt("div", {
        ref_key: "rootEl",
        ref: C
      }, [
        ut("div", td, [
          ut("div", ed, [
            ut("h1", nd, [
              Se(he(bt.value), 1),
              ut("small", null, [
                X[3] || (X[3] = Se("  ", -1)),
                N.value.filterable ? (Qt(), Kt("span", rd, [
                  X[1] || (X[1] = ut("span", { id: "curfilter" }, null, -1)),
                  X[2] || (X[2] = Se("   ", -1)),
                  ut("div", id, [
                    ut("input", {
                      id: "addsearch",
                      class: "form-control ps-2 pe-2",
                      placeholder: at(Dt)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: nt,
                      onKeydown: mt
                    }, null, 40, od),
                    ue((Qt(), Kt("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: It
                    }, [...X[0] || (X[0] = [
                      ut("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [Ut, at(Dt)("Filter editor")]
                    ]),
                    ue((Qt(), Kt("span", ad, [
                      ut("span", { innerHTML: Mt.value }, null, 8, sd)
                    ])), [
                      [Ut, at(ie)(at(Dt)("Bookmark your favorite report configurations"))]
                    ])
                  ]),
                  ue((Qt(), Kt("div", ld, [
                    ut("div", null, [
                      ut("i", {
                        id: "resetfilter",
                        onClick: te,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [Ut, at(ie)(at(Dt)("clear filters"))]
                  ])
                ])) : be("", !0),
                X[4] || (X[4] = Se("   ", -1)),
                X[5] || (X[5] = ut("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          ut("div", ud, [
            Bt.value ? (Qt(), Kt("h1", cd, [
              ue((Qt(), Kt("a", {
                class: "ms-1",
                href: "/static/doc/" + Bt.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...X[6] || (X[6] = [
                ut("span", { class: "fa fa-question" }, null, -1)
              ])], 8, fd)), [
                [Ut, at(ie)(at(Dt)("help"))]
              ])
            ])) : be("", !0)
          ])
        ]),
        ut("div", dd, [
          ut("div", pd, [
            !N.value.is_popup && N.value.editable && G.value.haschangeperm ? (Qt(), Kt(Cn, { key: 0 }, [
              ue((Qt(), Kt("span", hd, [
                ut("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: j,
                  innerHTML: at(ie)(at(Dt)("Save"))
                }, null, 8, gd)
              ])), [
                [Ut, at(ie)(at(Dt)("save changes"))]
              ]),
              ue((Qt(), Kt("span", md, [
                ut("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: pt,
                  innerHTML: at(ie)(at(Dt)("Undo"))
                }, null, 8, _d)
              ])), [
                [Ut, at(ie)(at(Dt)("undo changes"))]
              ]),
              vt.value.length ? (Qt(), Kt(Cn, { key: 0 }, [
                vt.value.length === 1 ? (Qt(), Kt(Cn, { key: 0 }, [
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
                  }, he(at(ie)(vt.value[0].label)), 9, yd)
                ], 64)) : (Qt(), Kt(Cn, { key: 1 }, [
                  X[7] || (X[7] = ut("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  ut("div", wd, [
                    ut("button", bd, [
                      ut("span", null, he(at(ie)(at(Dt)("select action"))), 1)
                    ]),
                    ut("ul", xd, [
                      (Qt(!0), Kt(Cn, null, bl(vt.value, (_t) => (Qt(), Kt("li", {
                        key: _t.name
                      }, [
                        ut("a", {
                          class: "dropdown-item",
                          name: _t.name,
                          onClick: Wn((qt) => zt(_t.name), ["prevent"])
                        }, he(at(ie)(_t.label)), 9, Md)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : be("", !0)
            ], 64)) : be("", !0)
          ]),
          ut("div", kd, [
            G.value.hasaddperm ? ue((Qt(), Kt("button", {
              key: 0,
              class: "btn btn-sm btn-primary",
              onClick: ht,
              "data-bs-placement": "top"
            }, [...X[8] || (X[8] = [
              ut("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [Ut, at(Dt)("Create new object")]
            ]) : be("", !0),
            ue((Qt(), Kt("span", Sd, [
              G.value.hasaddperm && !N.value.is_popup && N.value.canDuplicate ? (Qt(), Kt("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                disabled: "",
                id: "copy_selected",
                onClick: Gt,
                "data-bs-placement": "top"
              }, [...X[9] || (X[9] = [
                ut("span", { class: "fa fa-copy" }, null, -1)
              ])])) : be("", !0)
            ])), [
              [Ut, at(ie)(at(Dt)("Copy selected objects"))]
            ]),
            ue((Qt(), Kt("span", Cd, [
              G.value.haschangeperm && !N.value.is_popup ? (Qt(), Kt("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                id: "edit_selected",
                disabled: "",
                onClick: $t,
                "data-bs-placement": "top"
              }, [...X[10] || (X[10] = [
                ut("span", { class: "fa fa-edit" }, null, -1)
              ])])) : be("", !0)
            ])), [
              [Ut, at(Dt)("Update objects")]
            ]),
            ue((Qt(), Kt("span", $d, [
              G.value.hasdeleteperm && !N.value.is_popup ? (Qt(), Kt("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                id: "delete_selected",
                disabled: "",
                "data-bs-placement": "top",
                onClick: Jt
              }, [...X[11] || (X[11] = [
                ut("span", { class: "fa fa-minus" }, null, -1)
              ])])) : be("", !0)
            ])), [
              [Ut, at(ie)(at(Dt)("Delete selected objects"))]
            ]),
            N.value.hasTimeBuckets ? ue((Qt(), Kt("button", {
              key: 1,
              class: "btn btn-sm btn-primary",
              onClick: rt,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...X[12] || (X[12] = [
              ut("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [Ut, at(ie)(at(Dt)("set time horizon"))]
            ]) : be("", !0),
            G.value.hasaddperm ? ue((Qt(), Kt("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: Wt
            }, [...X[13] || (X[13] = [
              ut("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [Ut, at(ie)(at(Dt)("Import CSV or Excel file"))]
            ]) : be("", !0),
            ue((Qt(), Kt("button", {
              class: "btn btn-sm btn-primary",
              onClick: ct,
              "data-bs-placement": "top"
            }, [...X[14] || (X[14] = [
              ut("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [Ut, at(ie)(at(Dt)("export as CSV or Excel file"))]
            ]),
            ue((Qt(), Kt("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: ft,
              "data-bs-placement": "top"
            }, [...X[15] || (X[15] = [
              ut("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [Ut, at(ie)(at(Dt)("customize"))]
            ]),
            ot.value ? (Qt(), Kt(Cn, { key: 3 }, [
              ue((Qt(), Kt("button", {
                id: "zoomin",
                class: "btn btn-sm btn-primary",
                onClick: st,
                "data-bs-placement": "top"
              }, [...X[16] || (X[16] = [
                ut("span", { class: "fa fa-search-plus" }, null, -1)
              ])])), [
                [Ut, at(ie)(at(Dt)("zoom in"))]
              ]),
              ue((Qt(), Kt("button", {
                id: "zoomout",
                class: "btn btn-sm btn-primary",
                onClick: jt,
                "data-bs-placement": "top"
              }, [...X[17] || (X[17] = [
                ut("span", { class: "fa fa-search-minus" }, null, -1)
              ])])), [
                [Ut, at(ie)(at(Dt)("zoom out"))]
              ])
            ], 64)) : be("", !0)
          ])
        ]),
        xl(tt.$slots, "before-table"),
        X[18] || (X[18] = ut("div", {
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
            style: Ml({ display: R.value ? "inline-block" : "none", touchAction: "none", cursor: "ns-resize" }),
            onPointerdown: Rt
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
function Ad({ prefix: g = "", t: u = (L) => L, d3: M = null, graph: $ = null } = {}) {
  const L = {}, C = {};
  let N = [], P = null, q = [], R = [];
  function G(k, O, U) {
    q = k || [], R = O || [], N = U || [];
    for (const j in L) delete L[j];
    for (const j in C) delete C[j];
    for (let j = 0; j < q.length; j++)
      L[j] = q[j].key, C[q[j].key] = j;
  }
  const vt = (k) => window.grid.formatNumber(k), bt = (k) => window.admin_escape(k);
  function Bt(k, O, U) {
    return `${g}/data/input/operationplanmaterial/buffer/${bt(k.buffer)}/?flowdate__gte=${O.colModel.startdate}&flowdate__lt=${O.colModel.enddate}` + (U ? `&${U}` : "") + "&noautofilter";
  }
  function Mt(k) {
    return k.batch === void 0 || k.batch === "" ? "" : "&batch=" + bt(k.batch);
  }
  const Et = {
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
  function xt(k, O, U) {
    if (k === "consumedSO" || k === "consumedFcst") {
      const j = k === "consumedSO";
      return `${g}/data/input/deliveryorder/consumed/${bt(O.item)}/${bt(O.location)}/${U.colModel.startdate}/${U.colModel.enddate}/?noautofilter${Mt(O)}&orders=${j ? "True" : "False"}`;
    }
    if (k.startsWith("work_in_progress_mo")) {
      let j = "";
      return k === "work_in_progress_mo_confirmed" ? j = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : k === "work_in_progress_mo_proposed" && (j = "&operationplan__status=proposed&noautofilter"), `${g}/data/input/manufacturingorder/operationplanmaterial/${bt(O.item)}/${bt(O.location)}/${U.colModel.enddate}/?noautofilter${Mt(O)}${j}`;
    }
    if (k.startsWith("on_order_po") || k === "proposed_ordering") {
      if (k === "proposed_ordering")
        return `${g}/data/input/purchaseorder/?noautofilter&item=${bt(O.item)}&location=${bt(O.location)}&startdate__lt=${U.colModel.enddate}&startdate__gte=${U.colModel.startdate}&status=proposed${Mt(O)}`;
      let j = "";
      return k === "on_order_po_confirmed" ? j = "&operationplan__status__in=confirmed,approved,completed" : k === "on_order_po_proposed" && (j = "&operationplan__status=proposed"), `${g}/data/input/purchaseorder/operationplanmaterial/${bt(O.item)}/${bt(O.location)}/${U.colModel.enddate}/?noautofilter${Mt(O)}${j}`;
    }
    if (k.startsWith("in_transit_do")) {
      let j = "";
      return k === "in_transit_do_confirmed" ? j = "&operationplan__status__in=confirmed,approved,completed" : k === "in_transit_do_proposed" && (j = "&operationplan__status=proposed"), `${g}/data/input/distributionorder/operationplanmaterial/${bt(O.item)}/${bt(O.location)}/${U.colModel.enddate}/?noautofilter${Mt(O)}${j}`;
    }
    if (k === "open_orders" || k === "total_demand") {
      const j = k === "open_orders" ? "due__" : "demand__due__", pt = U.colModel.startdate;
      return `${g}/data/input/demand/?noautofilter&item=${bt(O.item)}&location=${bt(O.location)}&${j}gte=${pt}&${j}${U.colModel.enddate ? "lt" : "lte"}=${U.colModel.enddate}${Mt(O)}`;
    }
    if (k === "net_forecast")
      return `${g}/forecast/?noautofilter&item=${bt(O.item)}&location=${bt(O.location)}`;
    if (k === "order_backlog" || k === "forecast_backlog" || k === "total_backlog") {
      const j = k === "forecast_backlog" ? "orders=False&" : "";
      return `${g}/data/input/deliveryorder/?noautofilter&item=${bt(O.item)}&location=${bt(O.location)}&${j}duedate__lt=${U.colModel.enddate}&enddate__gte=${U.colModel.enddate}${Mt(O)}`;
    }
    return Et[k] ? Bt(O, U, Et[k]) : null;
  }
  function Yt(k, O, U) {
    const j = k[C.startoh], pt = k[C.safetystock];
    let zt;
    j < 0 && !O.colModel.history ? zt = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : j >= pt || pt === 0 || O.colModel.history ? zt = "<div>" : zt = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(j / pt * 165) + ",0,0.2) 40%, rgba(255," + Math.round(j / pt * 165) + ',0,0.2) 60%, white 100%)">';
    for (const Gt in R) {
      const $t = L[R[Gt]];
      switch ($t) {
        case "startohdoc":
          O.colModel.history || (zt += k[R[Gt]]), zt += "<br>";
          break;
        case "startoh":
          k[R[Gt]] !== null && (j < 0 || !(j >= pt || pt === 0) ? zt += '<span style="color: red; font-weight: bold">' + vt(k[R[Gt]]) + "</span>" : zt += vt(k[R[Gt]])), zt += "<br>";
          break;
        case "safetystock":
          k[R[Gt]] !== null && (zt += vt(k[R[Gt]])), zt += "<br>";
          break;
        case "color":
          O.colModel.history ? zt += "<br>" : k[C.color] !== 0 ? zt += vt(
            U.is_ip_buffer === "True" ? k[C.color] : Math.abs(k[C.color])
          ) + (U.is_ip_buffer === "True" ? " %" : " days " + (k[C.color] < 0 ? "early" : "late")) + "<br>" : zt += "0" + (U.is_ip_buffer === "True" ? " %" : "") + "<br>";
          break;
        default: {
          const Jt = q[R[Gt]];
          if (O.colModel.history) {
            zt += "<br>";
            break;
          }
          if (Jt && Jt.hidden) {
            zt += "<br>";
            break;
          }
          const rt = k[C[$t]];
          if (rt !== 0 && rt !== null && rt !== void 0) {
            const ct = xt($t, U, O);
            zt += vt(rt) + (ct ? W(ct) : "") + "<br>";
          } else zt += "0<br>";
        }
      }
    }
    return zt += "</div>", zt;
  }
  function W(k) {
    return `&nbsp;<a href="${k}"><span class='context cross fa fa-caret-right'></span></a>`;
  }
  function V(k, O = null) {
    O && (P = O);
    const U = O || P, j = M;
    if (!j) return;
    const pt = $;
    window.jQuery("#curerror").html("");
    const zt = dr(U), Gt = !!zt, $t = Gt ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, Jt = Gt ? zt : null, rt = Gt ? pr(zt, "#graph", "#graph") : { width: Vn(U, "#grid_graph"), height: 80 }, ct = Math.max(rt.width - $t.left - $t.right, 0), ft = rt.height - $t.top - $t.bottom, st = /* @__PURE__ */ new Set();
    for (const ht of R) st.add(q[ht].key);
    const jt = [];
    let Wt = 0;
    for (const ht in N)
      jt.push(N[ht].name), Wt = Math.max(N[ht].name.length, Wt);
    const te = j.scale.ordinal().domain(jt).rangeRoundBands([0, ct], 0), It = te.rangeBand();
    !Gt && pt && pt.header && pt.header($t.left, te);
    const nt = j.scale.linear().rangeRound([ft, 0]);
    (Gt ? [Jt] : hr({ hostEl: U, singleEl: zt, single: Gt })).forEach((ht, wt) => {
      window.jQuery(ht).html("");
      const Rt = j.select(ht).append("svg").attr("class", "graphcell").attr("width", ct + $t.left + $t.right).attr("height", ft + $t.top + $t.bottom).append("g").attr("transform", "translate(" + $t.left + "," + $t.top + ")");
      let Vt = 0, St = 0;
      const ee = [];
      for (const _t in N) {
        const qt = k.rows[wt][N[_t].name];
        ee.push({
          buffer: k.rows[wt].buffer,
          bucket: _t,
          startinv: qt[C.startoh],
          startohdoc: qt[C.startohdoc],
          safetystock: qt[C.safetystock],
          consumed: qt[C.consumed],
          consumed_proposed: qt[C.consumed_proposed],
          consumed_confirmed: qt[C.consumed_confirmed],
          consumedMO: qt[C.consumedMO],
          consumedDO: qt[C.consumedDO],
          consumedMO_confirmed: qt[C.consumedMO_confirmed],
          consumedMO_proposed: qt[C.consumedMO_proposed],
          consumedDO_confirmed: qt[C.consumedDO_confirmed],
          consumedDO_proposed: qt[C.consumedDO_proposed],
          consumedSO: qt[C.consumedSO],
          consumedFcst: qt[C.consumedFcst],
          produced: qt[C.produced],
          produced_confirmed: qt[C.produced_confirmed],
          produced_proposed: qt[C.produced_proposed],
          producedMO: qt[C.producedMO],
          producedDO: qt[C.producedDO],
          producedPO: qt[C.producedPO],
          producedMO_proposed: qt[C.producedMO_proposed],
          producedDO_proposed: qt[C.producedDO_proposed],
          producedPO_proposed: qt[C.producedPO_proposed],
          producedMO_confirmed: qt[C.producedMO_confirmed],
          producedDO_confirmed: qt[C.producedDO_confirmed],
          producedPO_confirmed: qt[C.producedPO_confirmed],
          endinv: qt[C.endoh],
          total_in_progress: qt[C.total_in_progress],
          work_in_progress_mo: qt[C.work_in_progress_mo],
          on_order_po: qt[C.on_order_po],
          in_transit_do: qt[C.in_transit_do],
          total_demand: qt[C.total_demand],
          total_backlog: qt[C.total_backlog],
          reasons: qt[C.reasons]
        });
        for (const kt of R) {
          const Ht = L[kt];
          if (Ht === "startoh" || Ht === "safetystock" || Ht === "consumed" || Ht === "produced" || Ht === "endoh" || Ht === "total_backlog") {
            const ce = qt[kt];
            ce < St && (St = ce), ce > Vt && (Vt = ce);
          }
        }
      }
      nt.domain([St, Vt]);
      const tt = nt(0);
      let X;
      Rt.selectAll("g").data(ee).enter().append("g").attr("transform", (_t) => "translate(" + te(N[_t.bucket].name) + ",0)").each(function(_t) {
        const qt = j.select(this);
        if (_t.produced > 0 && st.has("produced")) {
          X = nt(_t.produced);
          const kt = nt(_t.produced_confirmed);
          _t.produced_confirmed > 0 && qt.append("rect").attr("width", It / 2).attr("height", tt - kt).attr("x", It / 2).attr("y", kt).style("fill", Fe.producedConfirmed), _t.produced_proposed > 0 && qt.append("rect").attr("width", It / 2).attr("height", kt - X).attr("x", It / 2).attr("y", X).style("fill", Fe.produced);
        }
        if (_t.consumed > 0 && st.has("consumed")) {
          X = nt(_t.consumed);
          const kt = nt(_t.consumed_confirmed);
          _t.consumed_confirmed > 0 && qt.append("rect").attr("width", It / 2).attr("height", tt - kt).attr("y", kt).style("fill", Fe.consumedConfirmed), _t.consumed_proposed > 0 && qt.append("rect").attr("width", It / 2).attr("height", kt - X).attr("y", X).style("fill", Fe.consumed);
        }
        qt.append("rect").attr("height", ft).attr("width", It).attr(
          "fill-opacity",
          (kt) => kt.startinv >= 0 && (kt.startinv >= kt.safetystock || kt.safetystock === 0) ? 0 : 0.2
        ).attr("fill", (kt) => kt.startinv < 0 ? "url(#gradient_0)" : kt.startinv >= kt.safetystock || kt.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(kt) {
          j.event.defaultPrevented || kt.produced === 0 && kt.consumed === 0 || (window.location = `${g}/data/input/operationplanmaterial/buffer/${bt(kt.buffer)}/?noautofilter&flowdate__gte=${N[kt.bucket].startdate}&flowdate__lt=${N[kt.bucket].enddate}`, j.event.stopPropagation());
        }).on("mouseenter", function(kt) {
          const Ht = yt(kt, N[kt.bucket]);
          pt && pt.showTooltip && pt.showTooltip(Ht);
        }).on("mouseleave", () => pt && pt.hideTooltip()).on("mousemove", () => pt && pt.moveTooltip());
      }), J(Rt, ee, st, "total_backlog", "total_backlog", Fe.backlog, te, nt, It), J(Rt, ee, st, "safetystock", "safetystock", Fe.safetystock, te, nt, It), st.has("startoh") ? J(Rt, ee, st, "startoh", "startinv", Fe.inventory, te, nt, It) : st.has("endoh") && J(Rt, ee, st, "endoh", "endinv", Fe.inventory, te, nt, It);
      const Ut = j.svg.axis().scale(nt).orient("left").tickFormat(j.format("s"));
      if (!Gt && pt && pt.miniAxis)
        Rt.append("g").attr("class", "miniaxis").call(pt.miniAxis.bind(Ut));
      else {
        Rt.append("g").attr("class", "y axis").call(Ut), St < 0 && Vt > 0 && Rt.append("line").attr("x1", 0).attr("x2", ct).attr("y1", nt(0)).attr("y2", nt(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
        const _t = Math.ceil(N.length / ct * Wt * 10) || 1, qt = [];
        for (const _e in N) _e % _t === 0 && qt.push(N[_e].name);
        const kt = j.svg.axis().scale(te).tickValues(qt).orient("bottom");
        Rt.append("g").attr("class", "x axis").attr("transform", "translate(0," + ft + ")").call(kt);
        const Ht = [];
        R.includes(parseInt(C.startoh)) ? Ht.push([u("start inventory"), Fe.inventory]) : R.includes(parseInt(C.endoh)) && Ht.push([u("end inventory"), Fe.inventory]), R.includes(parseInt(C.safetystock)) && Ht.push([u("safety stock"), Fe.safetystock]), Ht.push([u("consumed"), Fe.consumed]), Ht.push([u("consumed confirmed"), Fe.consumedConfirmed]), Ht.push([u("produced"), Fe.produced]), Ht.push([u("produced confirmed"), Fe.producedConfirmed]), R.includes(parseInt(C.total_backlog)) && Ht.push([u("total backlog"), Fe.backlog]);
        const ce = Rt.append("g");
        let ye = 0;
        for (const _e of Ht)
          ce.append("rect").attr("x", ct + 82).attr("width", 18).attr("height", 18).style("fill", _e[1]).attr("transform", "translate(0," + (ye * 20 + 10) + ")"), ce.append("text").attr("x", ct + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(_e[0]).attr("transform", "translate(0," + (ye * 20 + 10) + ")"), ++ye;
      }
    });
  }
  function J(k, O, U, j, pt, zt, Gt, $t, Jt) {
    if (!U.has(j)) return;
    const rt = M;
    if (!rt) return;
    const ct = rt.svg.line().x((ft) => Gt(N[ft.bucket].name) + Jt / 2).y((ft) => $t(ft[pt]));
    k.append("svg:path").attr("class", "graphline").attr("stroke", zt).attr("d", ct(O));
  }
  function yt(k, O) {
    const U = vt;
    if (O.history)
      return '<div style="text-align:center; font-style:italic">' + u("Archived") + " " + O.name + "</div><table><tr><td>" + u("start inventory") + '</td><td class="text-end">' + U(k.startinv) + "</td></tr><tr><td>" + u("safety stock") + '</td><td class="text-end">' + U(k.safetystock) + "</td></tr></table>";
    let j = '<div style="text-align:center; font-weight:bold">' + O.name + "</div><table><tr><td>" + u("start inventory days of cover") + '</td><td class="text-end">' + k.startohdoc + " " + u("days") + "</td></tr><tr><td>" + u("start inventory") + '</td><td class="text-end">' + U(k.startinv);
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
    for (const [zt, Gt, $t] of pt)
      Gt && (j += `</td></tr><tr><td>${u(zt)}</td><td class="text-end">${$t} ${U(Gt)}`);
    if (j += "</td></tr><tr><td>" + u("end inventory") + '</td><td class="text-end">= ' + U(k.startinv + k.produced - k.consumed), k.safetystock && (j += "</td></tr><tr><td>" + u("safety stock") + '</td><td class="text-end">' + U(k.safetystock)), k.total_in_progress && (j += "</td></tr><tr><td>" + u("total in progress") + '</td><td class="text-end">' + U(k.total_in_progress)), k.work_in_progress_mo && (j += "</td></tr><tr><td>" + u("work in progress MO") + '</td><td class="text-end">' + U(k.work_in_progress_mo)), k.on_order_po && (j += "</td></tr><tr><td>" + u("on order PO") + '</td><td class="text-end">' + U(k.on_order_po)), k.in_transit_do && (j += "</td></tr><tr><td>" + u("in transit DO") + '</td><td class="text-end">' + U(k.in_transit_do)), k.total_demand && (j += "</td></tr><tr><td>" + u("total demand") + '</td><td class="text-end">' + U(k.total_demand)), k.total_backlog && (j += "</td></tr><tr><td>" + u("total backlog") + '</td><td class="text-end">' + U(k.total_backlog)), j += "</td></tr></table>", k.reasons) {
      j += '<div style="text-align:center; font-weight:bold">' + u("constraints") + '</div><table style="white-space:nowrap">';
      for (const zt of k.reasons) j += "<tr><td>" + zt[0] + "</td><td>" + zt[1] + "</td></tr>";
      j += "</table>";
    }
    return j;
  }
  function ot(k, O) {
    P = k || null, O && V(O, k);
  }
  function Nt(k) {
    k && V(k, P);
  }
  function Lt(k) {
    try {
      zn(k || P);
    } catch {
    }
    P = null;
  }
  return { init: G, crosses: Yt, mount: ot, update: Nt, destroy: Lt, id_by_field: C, field_by_id: L };
}
function Nd({ prefix: g = "", t: u = (C) => C, dateStyleWithHours: M = !1, d3: $ = null, graph: L = null } = {}) {
  let C = [], N = [], P = {}, q = null;
  function R(W, V, J) {
    N = V || [], C = J || [], P = {};
    for (const yt of N) P[yt] = 0;
  }
  const G = (W) => window.grid.formatNumber(W), vt = (W) => window.admin_escape(W), bt = () => M;
  function Bt(W, V, J) {
    let yt = "";
    for (const ot in N)
      switch (N[ot]) {
        case 3:
          if (W[3] != 0) {
            const Lt = J.type, O = typeof Lt < "u" && String(Lt).includes("bucket") ? "&operationplan__startdate__gte=" : bt() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
            yt += G(W[3]) + `<a href="${g}/data/input/operationplanresource/resource/${vt(J.resource)}/?noautofilter&operationplan__startdate__lt=` + V.colModel.enddate + O + V.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else yt += "0<br>";
          break;
        case 4:
          W[4] > 95 ? yt += '<span class="highutil">' + W[4] + "%</span><br>" : yt += W[4] + "%<br>";
          break;
        default:
          yt += G(W[N[ot]]) + "<br>";
      }
    return yt;
  }
  function Mt(W, V = null) {
    V && (q = V);
    const J = V || q, yt = $;
    if (!yt) return;
    const ot = L, Nt = window.jQuery;
    Nt("#curerror").html("");
    const Lt = dr(J), k = !!Lt, O = k ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, U = k ? pr(Lt, "#graph", "#graph") : { width: Vn(J, "#grid_graph"), height: 80 }, j = Math.max(U.width - O.left - O.right, 0), pt = U.height - O.top - O.bottom, zt = [];
    let Gt = 0;
    for (const ft in C)
      zt.push(C[ft].name), Gt = Math.max(C[ft].name.length, Gt);
    const $t = yt.scale.ordinal().domain(zt).rangeRoundBands([0, j], 0), Jt = $t.rangeBand();
    !k && ot && ot.header && ot.header(O.left, $t);
    const rt = yt.scale.linear().rangeRound([pt, 0]);
    hr({ hostEl: J, singleEl: Lt, single: k }).forEach((ft, st) => {
      Nt(ft).html("");
      const jt = yt.select(ft).append("svg").attr("class", "graphcell").attr("width", j + O.left + O.right).attr("height", pt + O.top + O.bottom).append("g").attr("transform", "translate(" + O.left + "," + O.top + ")");
      let Wt = 0;
      const te = [], It = [];
      for (const mt in C) {
        const ht = W.rows[st][C[mt].name];
        te.push({
          resource: W.rows[st].resource,
          type: W.rows[st].type,
          bucket: mt,
          available: ht[0],
          unavailable: ht[1],
          setup: ht[2],
          load: ht[3],
          perc: ht[4],
          load_confirmed: ht[5]
        }), 1 in P ? (ht[0] + ht[1] > Wt && (Wt = ht[0] + ht[1]), ht[1] + ht[2] + ht[3] > Wt && (Wt = ht[1] + ht[2] + ht[3])) : (ht[0] > Wt && (Wt = ht[0]), ht[2] + ht[3] > Wt && (Wt = ht[2] + ht[3]));
      }
      if (rt.domain([0, Wt]), jt.selectAll("g").data(te).enter().append("g").attr("transform", (mt) => "translate(" + $t(C[mt.bucket].name) + ",0)").each(function(mt) {
        const ht = yt.select(this);
        let wt = 0, Rt = 0, Vt = mt.load, St = mt.available - mt.setup - Vt, ee = 0;
        if (St < 0 && (ee = -St, St = 0, Vt = mt.available - mt.setup), mt.unavailable > 0 && 1 in P && (wt = Rt + mt.unavailable, ht.append("rect").attr("width", Jt).attr("y", rt(wt)).attr("height", rt(Rt) - rt(wt)).style("fill", "var(--frepple-color-capacity-unavailable, #F6BD0F)"), Rt = wt), mt.setup > 0 && 2 in P && (wt = Rt + mt.setup, ht.append("rect").attr("width", Jt).attr("y", rt(wt)).attr("height", rt(Rt) - rt(wt)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), Rt = wt), mt.load_confirmed > 0 && 5 in P && (wt = Rt + mt.load_confirmed, ht.append("rect").attr("width", Jt).attr("y", rt(wt)).attr("height", rt(Rt) - rt(wt)).style("fill", "var(--frepple-color-capacity-confirmed, #113C5E)"), Rt = wt), Vt > 0 && 3 in P && (wt = Rt + Vt, 5 in P && (wt -= mt.load_confirmed), ht.append("rect").attr("width", Jt).attr("y", rt(wt)).attr("height", rt(Rt) - rt(wt)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), Rt = wt), ee > 0 && (wt = Rt + ee, ht.append("rect").attr("width", Jt).attr("y", rt(wt)).attr("height", rt(Rt) - rt(wt)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in P) {
          const tt = 1 in P ? mt.available + mt.unavailable : mt.available;
          It.push([$t(C[mt.bucket].name), rt(tt)]), It.push([$t(C[mt.bucket].name) + Jt, rt(tt)]);
        }
        ht.append("rect").attr("height", pt).attr("width", Jt).attr("fill-opacity", 0).on("click", function(tt) {
          if (yt.event.defaultPrevented || tt.load + tt.setup == 0) return;
          yt.select("#tooltip").style("display", "none");
          const X = tt.type, Ut = typeof X < "u" && String(X).includes("bucket");
          window.location = `${g}/data/input/operationplanresource/resource/${vt(tt.resource)}/?noautofilter&operationplan__startdate__lt=${C[tt.bucket].enddate}` + (Ut ? "&operationplan__startdate__gte=" : bt() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + C[tt.bucket].startdate, yt.event.stopPropagation();
        }).on("mouseenter", function(tt) {
          ot && ot.showTooltip && ot.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + C[tt.bucket].name + "&nbsp;" + tt.perc + "%</div><table><tr><td>" + fn(u("available")) + '</td><td style="text-align:center">' + G(tt.available) + "</td></tr><tr><td>" + fn(u("unavailable")) + '</td><td style="text-align:center">' + G(tt.unavailable) + "</td></tr><tr><td>" + fn(u("setup")) + '</td><td style="text-align:center">' + G(tt.setup) + "</td></tr><tr><td>" + fn(u("load")) + '</td><td style="text-align:center">' + G(tt.load) + "</td></tr><tr><td>" + fn(u("load confirmed")) + '</td><td style="text-align:center">' + G(tt.load_confirmed) + "</td></tr></table>"
          );
        }).on("mouseleave", () => ot && ot.hideTooltip()).on("mousemove", () => ot && ot.moveTooltip());
      }), 0 in P) {
        const mt = yt.svg.line().x((ht) => ht[0]).y((ht) => ht[1]);
        jt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", mt(It));
      }
      const nt = yt.svg.axis().scale(rt).orient("left").tickFormat(yt.format("s"));
      if (!k)
        ot && ot.miniAxis && jt.append("g").attr("class", "miniaxis").call(ot.miniAxis.bind(nt));
      else {
        jt.append("g").attr("class", "y axis").call(nt);
        const mt = Math.ceil(C.length / j * Gt * 10) || 1, ht = [];
        for (const ee in C) ee % mt === 0 && ht.push(C[ee].name);
        const wt = yt.svg.axis().scale($t).tickValues(ht).orient("bottom");
        jt.append("g").attr("class", "x axis").attr("transform", "translate(0," + pt + ")").call(wt);
        const Rt = jt.append("g"), Vt = [
          [fn(u("available")), "var(--frepple-color-capacity-available, #8BBA00)", 0],
          [fn(u("unavailable")), "var(--frepple-color-capacity-unavailable, #F6BD0F)", 1],
          [fn(u("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
          [fn(u("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
          [fn(u("load confirmed")), "var(--frepple-color-capacity-confirmed, #113C5E)", 4]
        ];
        let St = 0;
        for (const ee of Vt)
          ee[2] >= 0 && !(ee[2] in P) || (Rt.append("rect").attr("x", j + 82).attr("width", 18).attr("height", 18).style("fill", ee[1]).attr("transform", "translate(0," + (St * 20 + 10) + ")"), Rt.append("text").attr("x", j + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(ee[0]).attr("transform", "translate(0," + (St * 20 + 10) + ")"), St += 1);
      }
    });
  }
  function Et(W, V) {
    q = W || null, V && Mt(V, W);
  }
  function xt(W) {
    W && Mt(W, q);
  }
  function Yt(W) {
    try {
      zn(W || q);
    } catch {
    }
    q = null;
  }
  return { init: R, crosses: Bt, mount: Et, update: xt, destroy: Yt };
}
function fn(g) {
  return g && g.charAt(0).toUpperCase() + g.slice(1);
}
function Td({ prefix: g = "", t: u = (L) => L, d3: M = null, graph: $ = null } = {}) {
  let L = [], C = null, N = [], P = {};
  function q(xt, Yt, W) {
    N = Yt || [], L = W || [], P = {};
    for (const V of N) P[V] = 0;
  }
  const R = (xt) => window.grid.formatNumber(xt), G = (xt) => window.admin_escape(xt);
  function vt(xt, Yt, W) {
    let V = "";
    for (const J in N)
      switch (N[J]) {
        case 0:
          xt[N[J]] != 0 ? V += R(xt[N[J]]) + `<a href="${g}/data/input/demand/?noautofilter&due__gte=` + Yt.colModel.startdate + "&due__lt=" + Yt.colModel.enddate + "&item__name__ico=" + G(W.item) + "&status__in=" + G("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : V += "0<br>";
          break;
        case 2:
          xt[N[J]] != 0 ? V += R(xt[N[J]]) + `<a href="${g}/data/input/demand/?noautofilter&deliverydate__gte=` + Yt.colModel.enddate + "&due__lt=" + Yt.colModel.enddate + "&item__name__ico=" + G(W.item) + "&status__in=" + G("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : V += "0<br>";
          break;
        default:
          V += R(xt[N[J]]) + "<br>";
      }
    return V;
  }
  function bt(xt, Yt = null) {
    Yt && (C = Yt);
    const W = Yt || C, V = M;
    if (!V) return;
    const J = $, yt = window.jQuery;
    yt("#curerror").html("");
    const ot = dr(W), Nt = !!ot, Lt = Nt ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, k = Nt ? pr(ot, "#graph", "#graph") : { width: Vn(W, "#grid_graph"), height: 80 }, O = Math.max(k.width - Lt.left - Lt.right, 0), U = k.height - Lt.top - Lt.bottom, j = [];
    let pt = 0;
    for (const rt in L)
      j.push(L[rt].name), pt = Math.max(L[rt].name.length, pt);
    const zt = V.scale.ordinal().domain(j).rangeRoundBands([0, O], 0), Gt = zt.rangeBand();
    !Nt && J && J.header && J.header(Lt.left, zt);
    const $t = V.scale.linear().rangeRound([U, 0]);
    hr({ hostEl: W, singleEl: ot, single: Nt }).forEach((rt, ct) => {
      yt(rt).html("");
      const ft = V.select(rt).append("svg").attr("class", "graphcell").attr("width", O + Lt.left + Lt.right).attr("height", U + Lt.top + Lt.bottom).append("g").attr("transform", "translate(" + Lt.left + "," + Lt.top + ")");
      let st = 0, jt = 0;
      const Wt = [];
      for (const nt in L) {
        const mt = xt.rows[ct][L[nt].name];
        Wt.push({
          item: xt.rows[ct].item,
          bucket: nt,
          demand: mt[0],
          supply: mt[1],
          backlog: mt[2],
          reasons: mt[3]
        }), mt[2] < jt && 2 in P && (jt = mt[2]), mt[0] > st && 0 in P && (st = mt[0]), mt[1] > st && 1 in P && (st = mt[1]), mt[2] > st && 2 in P && (st = mt[2]);
      }
      $t.domain([jt, st]);
      const te = $t(0);
      if (ft.selectAll("g").data(Wt).enter().append("g").attr("transform", (nt) => "translate(" + zt(L[nt.bucket].name) + ",0)").each(function(nt) {
        const mt = V.select(this);
        nt.demand > 0 && 0 in P && mt.append("rect").attr("width", Gt / 2).attr("height", te - $t(nt.demand)).attr("x", Gt / 2).attr("y", $t(nt.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), nt.supply > 0 && 1 in P && mt.append("rect").attr("width", Gt / 2).attr("height", te - $t(nt.supply)).attr("y", $t(nt.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), mt.append("rect").attr("height", U).attr("width", Gt).attr("fill-opacity", 0).on("click", function(ht) {
          V.event.defaultPrevented || ht.demand == 0 && ht.backlog == 0 || (V.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/demand/?noautofilter&deliverydate__gte=${L[ht.bucket].startdate}&due__lt=${L[ht.bucket].enddate}&item__name=${G(ht.item)}&status__in=open,quote`, V.event.stopPropagation());
        }).on("mouseenter", function(ht) {
          let wt = '<div style="text-align:center; font-weight:bold">' + L[ht.bucket].name + "</div><table><tr><td>" + Gn(u("sales orders")) + '</td><td style="text-align:center">' + R(ht.demand) + "</td></tr><tr><td>" + Gn(u("supply")) + '</td><td style="text-align:center">' + R(ht.supply) + "</td></tr><tr><td>" + Gn(u("backlog")) + '</td><td style="text-align:center">' + R(ht.backlog) + "</td></tr></table>";
          if (ht.reasons) {
            wt += '<div style="text-align:center; font-weight:bold">' + Gn(u("constraints")) + '</div><table style="white-space:nowrap">';
            for (const Rt of ht.reasons) wt += "<tr><td>" + Rt[0] + "</td><td>" + Rt[1] + "</td></tr>";
            wt += "</table>";
          }
          J && J.showTooltip(wt);
        }).on("mouseleave", () => J && J.hideTooltip()).on("mousemove", () => J && J.moveTooltip());
      }), 2 in P) {
        const nt = V.svg.line().x((mt) => zt(L[mt.bucket].name) + Gt / 2).y((mt) => $t(mt.backlog));
        ft.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", nt(Wt));
      }
      const It = V.svg.axis().scale($t).orient("left").tickFormat(V.format("s"));
      if (!Nt && J && J.miniAxis)
        ft.append("g").attr("class", "miniaxis").call(J.miniAxis.bind(It));
      else {
        ft.append("g").attr("class", "y axis").call(It);
        const nt = Math.ceil(L.length / O * pt * 10) || 1, mt = [];
        for (const St in L) St % nt === 0 && mt.push(L[St].name);
        const ht = V.svg.axis().scale(zt).tickValues(mt).orient("bottom");
        ft.append("g").attr("class", "x axis").attr("transform", "translate(0," + U + ")").call(ht);
        const wt = ft.append("g"), Rt = [
          [1, Gn(u("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
          [2, Gn(u("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [3, Gn(u("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let Vt = 0;
        for (const St of Rt)
          St[0] in P && (wt.append("rect").attr("x", O + 82).attr("width", 18).attr("height", 18).style("fill", St[2]).attr("transform", "translate(0," + (Vt * 20 + 10) + ")"), wt.append("text").attr("x", O + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(St[1]).attr("transform", "translate(0," + (Vt * 20 + 10) + ")"), Vt += 1);
      }
    });
  }
  function Bt(xt, Yt) {
    C = xt || null, Yt && bt(Yt, xt);
  }
  function Mt(xt) {
    xt && bt(xt, C);
  }
  function Et(xt) {
    try {
      zn(xt || C);
    } catch {
    }
    C = null;
  }
  return { init: q, crosses: vt, mount: Bt, update: Mt, destroy: Et };
}
function Gn(g) {
  return g && g.charAt(0).toUpperCase() + g.slice(1);
}
function Rd({ prefix: g = "", t: u = (L) => L, d3: M = null, graph: $ = null } = {}) {
  let L = [], C = null, N = [], P = {};
  function q(xt, Yt, W) {
    N = Yt || [], L = W || [], P = {};
    for (const V of N) P[V] = 0;
  }
  const R = (xt) => window.grid.formatNumber(xt), G = (xt) => window.admin_escape(xt);
  function vt(xt, Yt, W) {
    let V = "";
    for (const J in N)
      switch (N[J]) {
        case 1:
          xt[N[J]] != 0 ? V += R(xt[N[J]]) + `<a href="${g}/data/input/demand/?noautofilter&due__gte=` + Yt.colModel.startdate + "&due__lt=" + Yt.colModel.enddate + "&item__name=" + G(W.item) + "&status_in=" + G("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : V += "0<br>";
          break;
        case 4:
          xt[N[J]] != 0 ? V += R(xt[N[J]]) + `<a href="${g}/data/input/demand/?noautofilter&item__name=` + G(W.item) + "&deliverydate__gte=" + Yt.colModel.enddate + "&due__lt=" + Yt.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : V += "0<br>";
          break;
        default:
          V += R(xt[N[J]]) + "<br>";
      }
    return V;
  }
  function bt(xt, Yt = null) {
    Yt && (C = Yt);
    const W = Yt || C, V = M;
    if (!V) return;
    const J = $, yt = window.jQuery;
    yt("#curerror").html("");
    const ot = dr(W), Nt = !!ot, Lt = Nt ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, k = Nt ? pr(ot, "#graph", "#graph") : { width: Vn(W, "#grid_graph"), height: 80 }, O = Math.max(k.width - Lt.left - Lt.right, 0), U = k.height - Lt.top - Lt.bottom, j = [];
    let pt = 0;
    for (const rt in L)
      j.push(L[rt].name), pt = Math.max(L[rt].name.length, pt);
    const zt = V.scale.ordinal().domain(j).rangeRoundBands([0, O], 0), Gt = zt.rangeBand();
    !Nt && J && J.header && J.header(Lt.left, zt);
    const $t = V.scale.linear().rangeRound([U, 0]);
    hr({ hostEl: W, singleEl: ot, single: Nt }).forEach((rt, ct) => {
      yt(rt).html("");
      const ft = V.select(rt).append("svg").attr("class", "graphcell").attr("width", O + Lt.left + Lt.right).attr("height", U + Lt.top + Lt.bottom).append("g").attr("transform", "translate(" + Lt.left + "," + Lt.top + ")");
      let st = 0, jt = 0;
      const Wt = [];
      for (const nt in L) {
        const mt = xt.rows[ct][L[nt].name];
        Wt.push({
          item: xt.rows[ct].item,
          bucket: nt,
          forecast: mt[0],
          orders: mt[1],
          demand: mt[2],
          supply: mt[3],
          backlog_o: mt[4],
          backlog_f: mt[5],
          backlog: mt[6],
          reasons: mt[7]
        }), mt[6] < jt && 6 in P && (jt = mt[6]), mt[2] > st && 2 in P && (st = mt[2]), mt[3] > st && 3 in P && (st = mt[3]), mt[6] > st && 6 in P && (st = mt[6]);
      }
      $t.domain([jt, st]);
      const te = $t(0);
      if (ft.selectAll("g").data(Wt).enter().append("g").attr("transform", (nt) => "translate(" + zt(L[nt.bucket].name) + ",0)").on("click", function(nt) {
        V.event.defaultPrevented || nt.orders == 0 && nt.backlog_o == 0 || (V.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/demand/?noautofilter&item__name=${G(nt.item)}&deliverydate__gte=${L[nt.bucket].startdate}&due__lt=${L[nt.bucket].enddate}&status__in=open,quote`, V.event.stopPropagation());
      }).each(function(nt) {
        const mt = V.select(this);
        nt.demand > 0 && 2 in P && mt.append("rect").attr("width", Gt / 2).attr("height", te - $t(nt.demand)).attr("x", Gt / 2).attr("y", $t(nt.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), nt.supply > 0 && 3 in P && mt.append("rect").attr("width", Gt / 2).attr("height", te - $t(nt.supply)).attr("y", $t(nt.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), mt.append("rect").attr("height", U).attr("width", Gt).attr("fill-opacity", 0).on("mouseenter", function() {
          let ht = '<div style="text-align:center; font-weight:bold">' + L[nt.bucket].name + "</div><table>";
          if (nt.forecast != 0 && (ht += "<tr><td>" + on(u("net forecast")) + '</td><td style="text-align:center">' + R(nt.forecast) + "</td></tr>"), nt.orders != 0 && (ht += "<tr><td>" + on(u("sales orders")) + '</td><td style="text-align:center">' + R(nt.orders) + "</td></tr>"), nt.demand == 0 && (ht += "<tr><td>" + on(u("demand")) + '</td><td style="text-align:center">0</td></tr>'), ht += "</td></tr><tr><td>" + on(u("supply")) + '</td><td style="text-align:center">' + R(nt.supply) + "</td></tr>", nt.backlog_o != 0 && (ht += "<tr><td>" + on(u("sales order backlog")) + '</td><td style="text-align:center">' + R(nt.backlog_o) + "</td></tr>"), nt.backlog_f != 0 && (ht += "<tr><td>" + on(u("forecast backlog")) + '</td><td style="text-align:center">' + R(nt.backlog_f) + "</td></tr>"), nt.backlog == 0 && (ht += "<tr><td>" + on(u("backlog")) + '</td><td style="text-align:center">0</td></tr>'), ht += "</table>", nt.reasons) {
            ht += '<div style="text-align:center; font-weight:bold">' + on(u("constraints")) + '</div><table style="white-space:nowrap">';
            for (const wt of nt.reasons) ht += "<tr><td>" + wt[0] + "</td><td>" + wt[1] + "</td></tr>";
            ht += "</table>";
          }
          J && J.showTooltip(ht);
        }).on("mouseleave", () => J && J.hideTooltip()).on("mousemove", () => J && J.moveTooltip());
      }), 6 in P || 4 in P || 5 in P) {
        const nt = V.svg.line().x((mt) => zt(L[mt.bucket].name) + Gt / 2).y((mt) => $t(mt.backlog));
        ft.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", nt(Wt));
      }
      const It = V.svg.axis().scale($t).orient("left").tickFormat(V.format("s"));
      if (!Nt && J && J.miniAxis)
        ft.append("g").attr("class", "miniaxis").call(J.miniAxis.bind(It));
      else {
        ft.append("g").attr("class", "y axis").call(It);
        const nt = Math.ceil(L.length / O * pt * 10) || 1, mt = [];
        for (const St in L) St % nt === 0 && mt.push(L[St].name);
        const ht = V.svg.axis().scale(zt).tickValues(mt).orient("bottom");
        ft.append("g").attr("class", "x axis").attr("transform", "translate(0," + U + ")").call(ht);
        const wt = ft.append("g"), Rt = [
          [2, on(u("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
          [3, on(u("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [6, on(u("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let Vt = 0;
        for (const St of Rt)
          St[0] in P && (wt.append("rect").attr("x", O + 82).attr("width", 18).attr("height", 18).style("fill", St[2]).attr("transform", "translate(0," + (Vt * 20 + 10) + ")"), wt.append("text").attr("x", O + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(St[1]).attr("transform", "translate(0," + (Vt * 20 + 10) + ")"), Vt += 1);
      }
    });
  }
  function Bt(xt, Yt) {
    C = xt || null, Yt && bt(Yt, xt);
  }
  function Mt(xt) {
    xt && bt(xt, C);
  }
  function Et(xt) {
    try {
      zn(xt || C);
    } catch {
    }
    C = null;
  }
  return { init: q, crosses: vt, mount: Bt, update: Mt, destroy: Et };
}
function on(g) {
  return g && g.charAt(0).toUpperCase() + g.slice(1);
}
function Od({ prefix: g = "", t: u = (C) => C, dateStyleWithHours: M = !1, d3: $ = null, graph: L = null } = {}) {
  let C = [], N = null, P = [], q = {};
  function R(V, J, yt) {
    P = J || [], C = yt || [], q = {};
    for (const ot of P) q[ot] = 0;
  }
  const G = (V) => window.grid.formatNumber(V), vt = (V) => window.admin_escape(V), bt = (V, J) => `${g}/data/input/manufacturingorder/?noautofilter&operation__name=${vt(V)}${J}`;
  function Bt(V, J, yt) {
    let ot = "";
    for (const Nt in P) {
      const Lt = P[Nt], k = yt.operation, O = J.colModel.startdate, U = J.colModel.enddate, j = M ? "lte=" : "lt=", pt = M ? "gt=" : "gte=";
      switch (Lt) {
        case 0:
          V[0] != 0 ? ot += G(V[0]) + Mt(bt(k, `&startdate__gte=${O}&startdate__lt=${U}&status=proposed`)) : ot += "0";
          break;
        case 1:
          V[1] != 0 ? ot += G(V[1]) + Mt(bt(k, `&startdate__gte=${O}&startdate__lt=${U}`)) : ot += "0";
          break;
        case 2:
          V[2] != 0 ? ot += G(V[2]) + Mt(bt(k, `&enddate__gte=${O}&enddate__lt=${U}&status=proposed`)) : ot += "0";
          break;
        case 3:
          V[3] != 0 ? ot += G(V[3]) + Mt(bt(k, `&enddate__gte=${O}&enddate__lt=${U}`)) : ot += "0";
          break;
        case 4:
          V[4] != 0 ? ot += G(V[4]) + Mt(bt(k, `&startdate__${j}${U}&enddate__${pt}${O}&status=proposed`)) : ot += "0";
          break;
        case 5:
          V[5] != 0 ? ot += G(V[5]) + Mt(bt(k, `&startdate__${j}${U}&enddate__${pt}${O}`)) : ot += "0";
          break;
        default:
          ot += G(V[Lt]);
      }
      ot += "<br>";
    }
    return ot;
  }
  function Mt(V) {
    return `&nbsp;<a href="${V}"><span class="context cross fa fa-caret-right"></span></a>`;
  }
  function Et(V, J = null) {
    J && (N = J);
    const yt = J || N, ot = $;
    if (!ot) return;
    const Nt = L, Lt = window.jQuery;
    Lt("#curerror").html("");
    const k = dr(yt), O = !!k, U = O ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, j = O ? pr(k, "#graph", "#graph") : { width: Vn(yt, "#grid_graph"), height: 80 }, pt = Math.max(j.width - U.left - U.right, 0), zt = j.height - U.top - U.bottom, Gt = [];
    let $t = 0;
    for (const st in C)
      Gt.push(C[st].name), $t = Math.max(C[st].name.length, $t);
    const Jt = ot.scale.ordinal().domain(Gt).rangeRoundBands([0, pt], 0), rt = Jt.rangeBand();
    !O && Nt && Nt.header && Nt.header(U.left, Jt);
    const ct = ot.scale.linear().rangeRound([zt, 0]);
    hr({ hostEl: yt, singleEl: k, single: O }).forEach((st, jt) => {
      Lt(st).html("");
      const Wt = ot.select(st).append("svg").attr("class", "graphcell").attr("width", pt + U.left + U.right).attr("height", zt + U.top + U.bottom).append("g").attr("transform", "translate(" + U.left + "," + U.top + ")");
      let te = 0;
      const It = [];
      for (const wt in C) {
        const Rt = V.rows[jt][C[wt].name];
        It.push({
          operation: V.rows[jt].operation,
          bucket: wt,
          proposed_start: Rt[0],
          total_start: Rt[1],
          proposed_end: Rt[2],
          total_end: Rt[3],
          proposed_production: Rt[4],
          total_production: Rt[5]
        }), Rt[1] > te && 1 in q ? te = Rt[1] : Rt[0] > te && 0 in q && (te = Rt[0]), Rt[3] > te && 3 in q ? te = Rt[3] : Rt[2] > te && 2 in q && (te = Rt[2]), Rt[5] > te && 5 in q ? te = Rt[5] : Rt[4] > te && 4 in q && (te = Rt[4]);
      }
      ct.domain([0, te]);
      let nt = 0;
      const mt = [0, 1, 2];
      0 in q || 1 in q ? nt++ : (mt[1]--, mt[2]--), 2 in q || 3 in q ? nt++ : mt[2]--, (4 in q || 5 in q) && nt++, Wt.selectAll("g").data(It).enter().append("g").attr("transform", (wt) => "translate(" + Jt(C[wt.bucket].name) + ",0)").each(function(wt) {
        const Rt = ot.select(this), Vt = wt.operation, St = C[wt.bucket];
        let ee = ct(0);
        const tt = (X, Ut, _t) => {
          const qt = Rt.append("rect").attr("width", rt / nt).attr("x", X * rt / nt).attr("y", ee).attr("height", ct(0) - ee).style("fill", Ut);
          return _t && qt.on("click", _t), qt;
        };
        if (wt.total_start > wt.proposed_start && 1 in q && (ee = ct(wt.total_start - wt.proposed_start), tt(mt[0], "var(--frepple-color-produced-confirmed, #113C5E)", function() {
          ot.event.defaultPrevented || wt.total_start == 0 || (ot.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/manufacturingorder/?noautofilter&operation__name=${vt(Vt)}&startdate__lt=${St.enddate}&startdate__gte=${St.startdate}`, ot.event.stopPropagation());
        })), wt.proposed_start > 0 && (0 in q || 1 in q)) {
          const X = ct(wt.total_start), Ut = ee;
          ee = X, tt(mt[0], "var(--frepple-color-produced, #2B95EC)", function() {
            ot.event.defaultPrevented || wt.total_start == 0 || (ot.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/manufacturingorder/?noautofilter&operation__name=${vt(Vt)}&startdate__lt=${St.enddate}&startdate__gte=${St.startdate}`, ot.event.stopPropagation());
          }).attr("height", Ut - X);
        }
        if (ee = ct(0), wt.total_production > wt.proposed_production && 5 in q && (ee = ct(wt.total_production - wt.proposed_production), tt(mt[1], "#0C3B00", function() {
          ot.event.defaultPrevented || wt.total_production == 0 || (ot.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/manufacturingorder/?noautofilter&operation__name=${vt(Vt)}&startdate__${M ? "lte=" : "lt="}${St.enddate}&enddate__${M ? "gt=" : "gte="}${St.startdate}`, ot.event.stopPropagation());
        })), wt.proposed_production > 0 && (4 in q || 5 in q)) {
          const X = ct(wt.total_production), Ut = ee;
          ee = X, tt(mt[1], "var(--frepple-color-inventory, #8BBA00)", function() {
            ot.event.defaultPrevented || wt.total_production == 0 || (ot.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/manufacturingorder/?noautofilter&operation__name=${vt(Vt)}&startdate__lt=${St.enddate}&enddate__gt=${St.startdate}`, ot.event.stopPropagation());
          }).attr("height", Ut - X);
        }
        if (ee = ct(0), wt.total_end > wt.proposed_end && 3 in q && (ee = ct(wt.total_end - wt.proposed_end), tt(mt[2], "var(--frepple-color-consumed-confirmed, #7B5E08)", function() {
          ot.event.defaultPrevented || wt.total_end == 0 || (ot.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/manufacturingorder/?noautofilter&operation__name=${vt(Vt)}&enddate__lte=${St.enddate}&enddate__gt=${St.startdate}`, ot.event.stopPropagation());
        })), wt.proposed_end > 0 && (2 in q || 3 in q)) {
          const X = ct(wt.total_end), Ut = ee;
          ee = X, tt(mt[2], "var(--frepple-color-consumed, #F6BD0F)", function() {
            ot.event.defaultPrevented || wt.total_end == 0 || (ot.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/manufacturingorder/?noautofilter&operation__name=${vt(Vt)}&enddate__lte=${St.enddate}&enddate__gt=${St.startdate}`, ot.event.stopPropagation());
          }).attr("height", Ut - X);
        }
        Rt.append("rect").attr("height", zt).attr("width", rt).attr("fill-opacity", 0).on("click", function() {
          ot.event.defaultPrevented || wt.total_start == 0 || (ot.select("#tooltip").style("display", "none"), window.location = `${g}/data/input/manufacturingorder/?noautofilter&operation__name=${vt(Vt)}&startdate__lt=${St.enddate}&enddate__gte=${St.startdate}`, ot.event.stopPropagation());
        }).on("mouseenter", function() {
          Nt && Nt.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + St.name + "</div><table><tr><td>" + Xe(u("proposed starts")) + '</td><td style="text-align:center">' + G(wt.proposed_start) + "</td></tr><tr><td>" + Xe(u("total starts")) + '</td><td style="text-align:center">' + G(wt.total_start) + "</td></tr><tr><td>" + Xe(u("proposed ends")) + '</td><td style="text-align:center">' + G(wt.proposed_end) + "</td></tr><tr><td>" + Xe(u("total ends")) + '</td><td style="text-align:center">' + G(wt.total_end) + "</td></tr><tr><td>" + Xe(u("proposed production")) + '</td><td style="text-align:center">' + G(wt.proposed_production) + "</td></tr><tr><td>" + Xe(u("total production")) + '</td><td style="text-align:center">' + G(wt.total_production) + "</td></tr></table>"
          );
        }).on("mouseleave", () => Nt && Nt.hideTooltip()).on("mousemove", () => Nt && Nt.moveTooltip());
      });
      const ht = ot.svg.axis().scale(ct).orient("left").tickFormat(ot.format("s"));
      if (!O && Nt && Nt.miniAxis)
        Wt.append("g").attr("class", "miniaxis").call(Nt.miniAxis.bind(ht));
      else {
        Wt.append("g").attr("class", "y axis").call(ht);
        const wt = Math.ceil(C.length / pt * $t * 10) || 1, Rt = [];
        for (const X in C) X % wt === 0 && Rt.push(C[X].name);
        const Vt = ot.svg.axis().scale(Jt).tickValues(Rt).orient("bottom");
        Wt.append("g").attr("class", "x axis").attr("transform", "translate(0," + zt + ")").call(Vt);
        const St = Wt.append("g"), ee = [
          [Xe(u("approved and confirmed starts")), "var(--frepple-color-produced-confirmed, #113C5E)"],
          [Xe(u("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
          [Xe(u("approved and confirmed ends")), "var(--frepple-color-consumed-confirmed, #7B5E08)"],
          [Xe(u("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
          [Xe(u("approved and confirmed production")), "#0C3B00"],
          [Xe(u("proposed production")), "var(--frepple-color-inventory, #8BBA00)"]
        ];
        let tt = 0;
        for (const X of P)
          St.append("rect").attr("x", pt + 82).attr("width", 18).attr("height", 18).style("fill", ee[X][1]).attr("transform", "translate(0," + (tt * 20 + 10) + ")"), St.append("text").attr("x", pt + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(ee[X][0]).attr("transform", "translate(0," + (tt * 20 + 10) + ")"), tt++;
      }
    });
  }
  function xt(V, J) {
    N = V || null, J && Et(J, V);
  }
  function Yt(V) {
    V && Et(V, N);
  }
  function W(V) {
    try {
      zn(V || N);
    } catch {
    }
    N = null;
  }
  return { init: R, crosses: Bt, mount: xt, update: Yt, destroy: W };
}
function Xe(g) {
  return g && g.charAt(0).toUpperCase() + g.slice(1);
}
const vl = {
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
function yl({ prefix: g = "", t: u = (C) => C, kind: M = "purchase", d3: $ = null, graph: L = null } = {}) {
  const C = vl[M] || vl.purchase;
  let N = [], P = null, q = [], R = {};
  function G(J, yt, ot) {
    q = yt || [], N = ot || [], R = {};
    for (const Nt of q) R[Nt] = 0;
  }
  const vt = (J) => window.grid.formatNumber(J), bt = (J) => window.admin_escape(J), Bt = (J) => J && J.charAt(0).toUpperCase() + J.slice(1);
  function Mt(J) {
    let yt = `${g}/data/input/${C.path}/?noautofilter`;
    return C.query.forEach((ot, Nt) => {
      yt += `&${ot}=${bt(J[C.idFields[Nt]])}`;
    }), yt;
  }
  function Et(J, yt, ot) {
    let Nt = "";
    for (const Lt in q) {
      const k = q[Lt], O = yt.colModel.startdate, U = yt.colModel.enddate;
      let j = null;
      switch (k) {
        case 0:
          j = `&startdate__gte=${O}&startdate__lt=${U}&status=proposed`;
          break;
        case 1:
          j = `&startdate__gte=${O}&startdate__lt=${U}`;
          break;
        case 2:
          j = `&enddate__gte=${O}&enddate__lt=${U}&status=proposed`;
          break;
        case 3:
          j = `&enddate__gte=${O}&enddate__lt=${U}`;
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
        Nt += vt(J[k]) + "<br>";
        continue;
      }
      J[k] != 0 ? Nt += vt(J[k]) + `&nbsp;<a href="${Mt(ot)}${j}"><span class="context cross fa fa-caret-right"></span></a><br>` : Nt += "0<br>";
    }
    return Nt;
  }
  function xt(J, yt = null) {
    yt && (P = yt);
    const ot = yt || P, Nt = $;
    if (!Nt) return;
    const Lt = L, k = window.jQuery;
    k("#curerror").html("");
    const O = { top: 0, right: 0, bottom: 0, left: 50 }, U = Math.max(Vn(ot, "#grid_graph") - O.left - O.right, 0), j = 80 - O.top - O.bottom, pt = [];
    let zt = 0;
    for (const rt in N)
      pt.push(N[rt].name), zt = Math.max(N[rt].name.length, zt);
    const Gt = Nt.scale.ordinal().domain(pt).rangeRoundBands([0, U], 0), $t = Gt.rangeBand();
    Lt && Lt.header && Lt.header(O.left, Gt);
    const Jt = Nt.scale.linear().rangeRound([j, 0]);
    k(ot || "#grid").find(".graph").each(function(rt) {
      k(this).html("");
      const ct = Nt.select(this).append("svg").attr("class", "graphcell").attr("width", U + O.left + O.right).attr("height", j + O.top + O.bottom).append("g").attr("transform", "translate(" + O.left + "," + O.top + ")");
      let ft = 0;
      const st = [];
      for (const It in N) {
        const nt = J.rows[rt][N[It].name];
        st.push({
          _row: J.rows[rt],
          bucket: It,
          proposed_start: nt[0],
          total_start: nt[1],
          proposed_end: nt[2],
          total_end: nt[3],
          proposed_x: nt[4],
          total_x: nt[5]
        }), nt[1] > ft && 1 in R ? ft = nt[1] : nt[0] > ft && 0 in R && (ft = nt[0]), nt[3] > ft && 3 in R ? ft = nt[3] : nt[2] > ft && 2 in R && (ft = nt[2]), nt[5] > ft && 5 in R && (ft = nt[5]);
      }
      Jt.domain([0, ft]);
      let jt = 0;
      const Wt = [0, 1];
      if (0 in R || 1 in R ? jt++ : Wt[1]--, (2 in R || 3 in R) && jt++, ct.selectAll("g").data(st).enter().append("g").attr("transform", (It) => "translate(" + Gt(N[It.bucket].name) + ",0)").each(function(It) {
        const nt = Nt.select(this), mt = It._row, ht = N[It.bucket], wt = `${Mt(mt)}&startdate__lt=${ht.enddate}&startdate__gte=${ht.startdate}`, Rt = `${Mt(mt)}&enddate__lt=${ht.enddate}&enddate__gte=${ht.startdate}`;
        let Vt = Jt(0);
        const St = (tt, X, Ut) => {
          const _t = nt.append("rect").attr("width", $t / jt).attr("x", tt * $t / jt).attr("y", Vt).attr("height", Jt(0) - Vt).style("fill", X);
          return Ut && _t.on("click", Ut), _t;
        }, ee = (tt) => function() {
          Nt.select("#tooltip").style("display", "none"), window.location = tt, Nt.event.stopPropagation();
        };
        if (It.total_start > It.proposed_start && 1 in R && (Vt = Jt(It.total_start - It.proposed_start), St(Wt[0], "var(--frepple-color-produced-confirmed, #113C5E)", ee(wt))), It.proposed_start > 0 && (0 in R || 1 in R)) {
          const tt = Jt(It.total_start), X = Vt;
          Vt = tt, St(Wt[0], "var(--frepple-color-produced, #2B95EC)", ee(wt)).attr("height", X - tt);
        }
        if (Vt = Jt(0), It.total_end > It.proposed_end && 3 in R && (Vt = Jt(It.total_end - It.proposed_end), St(Wt[1], "var(--frepple-color-consumed-confirmed, #7B5E08)", ee(Rt))), It.proposed_end > 0 && (2 in R || 3 in R)) {
          const tt = Jt(It.total_end), X = Vt;
          Vt = tt, St(Wt[1], "var(--frepple-color-consumed, #F6BD0F)", ee(Rt)).attr("height", X - tt);
        }
        nt.append("rect").attr("height", j).attr("width", $t).attr("fill-opacity", 0).on("click", ee(wt)).on("mouseenter", function() {
          Lt && Lt.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + ht.name + "</div><table><tr><td>" + Bt(u(C.labels[0])) + '</td><td style="text-align:center">' + vt(It.proposed_start) + "</td></tr><tr><td>" + Bt(u(C.labels[1])) + '</td><td style="text-align:center">' + vt(It.total_start) + "</td></tr><tr><td>" + Bt(u(C.labels[2])) + '</td><td style="text-align:center">' + vt(It.proposed_end) + "</td></tr><tr><td>" + Bt(u(C.labels[3])) + '</td><td style="text-align:center">' + vt(It.total_end) + "</td></tr><tr><td>" + Bt(u(C.labels[4])) + '</td><td style="text-align:center">' + vt(It.proposed_x) + "</td></tr><tr><td>" + Bt(u(C.labels[5])) + '</td><td style="text-align:center">' + vt(It.total_x) + "</td></tr></table>"
          );
        }).on("mouseleave", () => Lt && Lt.hideTooltip()).on("mousemove", () => Lt && Lt.moveTooltip());
      }), 5 in R) {
        const It = Nt.svg.line().x((nt) => Gt(N[nt.bucket].name) + $t / 2).y((nt) => Jt(nt.total_x));
        ct.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", It(st));
      }
      const te = Nt.svg.axis().scale(Jt).orient("left").tickFormat(Nt.format("s"));
      ct.append("g").attr("class", "miniaxis").call(Lt.miniAxis.bind(te));
    });
  }
  function Yt(J, yt) {
    P = J || null, yt && xt(yt, J);
  }
  function W(J) {
    J && xt(J, P);
  }
  function V(J) {
    try {
      zn(J || P);
    } catch {
    }
    P = null;
  }
  return { init: G, crosses: Et, mount: Yt, update: W, destroy: V };
}
function Pd({ prefix: g = "", t: u = (N) => N, store: M = null, extra: $ = {}, d3: L = null, graph: C = null } = {}) {
  let N = [], P = null, q = [], R = [], G = ["", ""];
  const vt = $ && $.proxied ? `/svc/${M && M.database || "default"}/` : `${location.protocol}//${$.port}/`, bt = $.token || "";
  function Bt(k, O, U) {
    q = k || [], R = O || [], N = U || [];
    try {
      G = $.currency ? JSON.parse($.currency) : ["", ""];
    } catch {
      G = ["", ""];
    }
    window.currency = G;
  }
  const Mt = (k, O) => window.grid.formatNumber(k, O), Et = (k) => window.admin_escape(k);
  function xt() {
    const k = window.jQuery, O = window.event;
    if (!O || !O.target) return;
    const U = k(O.target).offset().left, j = k("#grid_frozen").offset().left + k("#grid_frozen").width(), pt = k("#gbox_grid").offset().left + k("#gbox_grid").width();
    if (U < j || U + k(O.target).width() > pt) {
      const zt = k(".ui-jqgrid-bdiv");
      zt.scrollLeft(zt.scrollLeft() + U - j - 3);
    }
  }
  function Yt() {
    const k = window.jQuery, O = [];
    return k(".dirty-cell").each(function() {
      const U = window.jQuery.jgrid.getCellIndex(k(this).closest("td,th")), j = k(this).closest("tr").attr("id"), pt = k("#grid").jqGrid("getRowData", j), zt = k("#grid").jqGrid("getGridParam", "colModel")[U], Gt = k(this).attr("data-measure"), $t = k(this).attr("tabindex");
      O.push({
        id: j,
        item: pt.item,
        location: pt.location,
        customer: pt.customer,
        startdate: zt.startdate,
        enddate: zt.enddate,
        [Gt]: k(this).val() ? k(this).val() : q[R[$t]].defaultvalue
      });
    }), O;
  }
  function W(k) {
    const O = window.jQuery;
    O(k.target).addClass("dirty-cell"), window.upload.select();
  }
  function V(k, O) {
    const U = window.jQuery;
    U.ajax({
      url: vt + "forecast/detail/",
      data: JSON.stringify(k),
      type: "POST",
      headers: { Authorization: "Bearer " + bt },
      contentType: "application/json",
      success: function() {
        window.upload.undo(), U("#save i").addClass("hidden"), U(".ng-dirty").removeClass("ng-dirty"), typeof O < "u" && O();
      },
      error: window.ajaxerror
    });
  }
  function J(k, O, U) {
    let j = "";
    for (const pt in R) {
      const zt = q[R[pt]];
      if (k[0] == 1 && zt.mode_past == "edit" || k[1] == 1 && zt.mode_future == "edit")
        j += '<input type="number" class="w-100 smallpadding" data-measure="' + zt.key + '" value="' + (k[R[pt]] === null ? "" : k[R[pt]]) + '" tabindex="' + pt + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
      else if (k[0] == 1 && zt.mode_past == "view" || k[1] == 1 && zt.mode_future == "view") {
        const Gt = zt.key.includes("backlog") && k[R[pt]] !== null && k[R[pt]] > 0;
        switch (Gt && (j += "<span class='red'>"), zt.formatter == "currency" ? j += G[0] + Mt(k[R[pt]], 2) + G[1] : j += Mt(k[R[pt]]), Gt && (j += "</span>"), zt.key) {
          case "orderstotal":
          case "orderstotalvalue":
            k[R[pt]] != 0 && (j += `<a href="${g}/forecast/demand/?noautofilter&item__name__ico=` + Et(U.item) + "&location__name__ico=" + Et(U.location) + "&customer__name__ico=" + Et(U.customer) + "&o=5a&due__gte=" + O.colModel.startdate + "&due__lt=" + O.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), k[2] && (j += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + u("Demand outlier") + '"></span>');
            break;
          case "ordersopen":
          case "ordersopenvalue":
            k[R[pt]] != 0 && (j += `<a href="${g}/forecast/demand/?noautofilter&item__name__ico=` + Et(U.item) + "&location__name__ico=" + Et(U.location) + "&customer__name__ico=" + Et(U.customer) + "&o=5a&due__gte=" + O.colModel.startdate + "&due__lt=" + O.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "ordersplanned":
          case "ordersplannedvalue":
            k[1] === 1 && k[R[pt]] != 0 && (j += `<a href="${g}/data/input/deliveryorder/?noautofilter&item=` + Et(U.item) + "&location=" + Et(U.location) + "&cust=" + Et(U.customer) + "&o=5a&enddate__gte=" + O.colModel.startdate + "&enddate__lt=" + O.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "forecastplanned":
          case "forecastplannedvalue":
            k[1] === 1 && k[R[pt]] != 0 && U.hasForecastRecord == "True" && (j += `<a href="${g}/demandpegging/forecast/` + Et(U.forecast) + "/?noautofilter&startdate=" + O.colModel.startdate + "&enddate=" + O.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
        }
        zt.editable && (j += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), j += "<br>";
      } else
        zt.editable ? j += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : j += '<span class="invisible">-</span><br>';
    }
    return j;
  }
  function yt(k, O = null) {
    O && (P = O);
    const U = O || P, j = L;
    if (!j) return;
    const pt = C, zt = window.jQuery;
    zt("#curerror").html("");
    const Gt = dr(U), $t = !!Gt, Jt = $t ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, rt = $t ? pr(Gt, "#graph", "#graph") : { width: Vn(U, "#grid_graph"), height: 80 }, ct = rt.width - Jt.left - Jt.right, ft = rt.height - Jt.top - Jt.bottom, st = {};
    for (const ht of R) st[q[ht].key] = 0;
    const jt = [];
    let Wt = 0;
    for (const ht in N)
      jt.push(N[ht].name), Wt = Math.max(N[ht].name.length, Wt);
    const te = j.scale.ordinal().domain(jt).rangeRoundBands([0, ct], 0), It = te.rangeBand();
    pt && pt.header && pt.header(Jt.left, te);
    const nt = j.scale.linear().rangeRound([ft, 0]);
    hr({ hostEl: U, singleEl: Gt, single: $t }).forEach((ht, wt) => {
      zt(ht).html("");
      const Rt = j.select(ht).append("svg").attr("class", "graphcell").attr("width", ct + Jt.left + Jt.right).attr("height", ft + Jt.top + Jt.bottom).append("g").attr("transform", "translate(" + Jt.left + "," + Jt.top + ")");
      let Vt = 0;
      const St = 0, ee = [];
      for (const _t in N) {
        const qt = k.rows[wt][N[_t].name], kt = { forecast: k.rows[wt].forecast, bucket: _t };
        for (const Ht in q) kt[q[Ht].key] = qt[Ht];
        ee.push(kt), kt.forecastoverride > Vt && ("forecastoverride" in st || "forecastoverridevalue" in st) && (Vt = kt.forecastoverride), kt.forecasttotal > Vt && ("forecasttotal" in st || "forecasttotalvalue" in st) && (Vt = kt.forecasttotal), kt.orderstotal > Vt && ("orderstotal" in st || "orderstotalvalue" in st) && (Vt = kt.orderstotal), kt.ordersplanned + kt.forecastplanned > Vt && ("ordersplanned" in st || "ordersplannedvalue" in st) && ("forecastplanned" in st || "forecastplannedvalue" in st) ? Vt = kt.ordersplanned + kt.forecastplanned : kt.ordersplanned > Vt && ("ordersplanned" in st || "ordersplannedvalue" in st) ? Vt = kt.ordersplanned : kt.forecastplanned > Vt && ("forecastplanned" in st || "forecastplannedvalue" in st) && (Vt = kt.forecastplanned), kt.backlog > Vt && ("backlog" in st || "backlogvalue" in st) && (Vt = kt.backlog);
      }
      nt.domain([St, Vt]);
      const tt = nt(0);
      Rt.selectAll("g").data(ee).enter().append("g").attr("transform", (_t) => "translate(" + te(N[_t.bucket].name) + ",0)").each(function(_t) {
        const qt = j.select(this);
        _t.ordersopen > 0 && ("ordersopen" in st || "ordersopenvalue" in st) && qt.append("rect").attr("width", It / 2).attr("height", tt - nt(_t.ordersopen)).attr("x", It / 2).attr("y", nt(_t.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), _t.ordersplanned > 0 && ("ordersplanned" in st || "ordersplannedvalue" in st) && qt.append("rect").attr("width", It / 2).attr("y", nt(_t.ordersplanned)).attr("height", tt - nt(_t.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), _t.forecastplanned > 0 && ("forecastplanned" in st || "forecastplannedvalue" in st) && qt.append("rect").attr("width", It / 2).attr("y", nt(_t.forecastplanned + _t.ordersplanned)).attr("height", nt(_t.ordersplanned) - nt(_t.forecastplanned + _t.ordersplanned)).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), qt.append("rect").attr("height", ft).attr("width", It).attr("fill-opacity", 0).on("click", function() {
          j.event.defaultPrevented || _t.orderstotal === 0 || (j.select("#tooltip").style("display", "none"), window.location = `${g}/forecast/demand/?noautofilter&item__name__ico=` + Et(k.rows[wt].item) + "&location__name__ico=" + Et(k.rows[wt].location) + "&customer__name__ico=" + Et(k.rows[wt].customer) + "&o=5a&due__gte=" + N[_t.bucket].startdate + "&o=5a&due__lt=" + N[_t.bucket].enddate, j.event.stopPropagation());
        }).on("mouseenter", function() {
          let kt = '<div style="text-align:center; font-weight:bold">' + N[_t.bucket].name + "</div><table>";
          for (const Ht of R) {
            const ce = q[Ht];
            (_t.future == 1 && ce.mode_future != "hide" || _t.past == 1 && ce.mode_past != "hide") && (ce.formatter == "currency" ? kt += "<tr><td>" + ce.name + '</td><td style="text-align:right">' + G[0] + Mt(_t[ce.key], 2) + G[1] + "</td></tr>" : kt += "<tr><td>" + ce.name + '</td><td style="text-align:right">' + Mt(_t[ce.key]) + "</td></tr>");
          }
          kt += "</table>", pt && pt.showTooltip(kt);
        }).on("mouseleave", () => pt && pt.hideTooltip()).on("mousemove", () => pt && pt.moveTooltip());
      });
      const X = (_t, qt, kt) => {
        const Ht = j.svg.line().x((ce) => te(N[ce.bucket].name) + It / 2).y((ce) => nt(qt(ce)));
        Rt.append("svg:path").attr("class", "graphline").attr("stroke", kt).attr("d", Ht(ee));
      };
      ("orderstotal" in st || "orderstotalvalue" in st) && X("orderstotal", (_t) => _t.orderstotal, "var(--frepple-color-orders-total, #8BBA00)"), ("forecasttotal" in st || "forecasttotalvalue" in st || "forecastoverride" in st || "forecastoverridevalue" in st) && (X("forecasttotal", (_t) => _t.future == 1 ? _t.forecasttotal : 0, "var(--frepple-color-forecast, #FF0000)"), X("forecasttotal", (_t) => _t.future != 1 ? _t.forecasttotal : 0, "var(--frepple-color-forecast-past, #FF7B00)")), ("backlog" in st || "backlogvalue" in st) && X("backlog", (_t) => _t.backlog, "#090808");
      const Ut = j.svg.axis().scale(nt).orient("left").tickFormat(j.format("s"));
      if (!$t && pt && pt.miniAxis)
        Rt.append("g").attr("class", "miniaxis").call(pt.miniAxis.bind(Ut));
      else {
        Rt.append("g").attr("class", "y axis").call(Ut);
        const _t = Math.ceil(N.length / ct * Wt * 10) || 1, qt = [];
        for (const _e in N) _e % _t === 0 && qt.push(N[_e].name);
        const kt = j.svg.axis().scale(te).tickValues(qt).orient("bottom");
        Rt.append("g").attr("class", "x axis").attr("transform", "translate(0," + ft + ")").call(kt);
        const Ht = Rt.append("g"), ce = [
          [Yn(u("open orders")), "var(--frepple-color-orders-open, #2B95EC)", "ordersopen"],
          [Yn(u("total orders")), "var(--frepple-color-orders-total, #8BBA00)", "orderstotal"],
          [Yn(u("forecast total")), "var(--frepple-color-forecast, #FF0000)", "forecasttotal"],
          [Yn(u("planned orders")), "var(--frepple-color-orders-planned, #7B5E08)", "ordersplanned"],
          [Yn(u("planned net forecast")), "var(--frepple-color-forecast-planned, #F6BD0F)", "forecastplanned"],
          [Yn(u("past forecast")), "var(--frepple-color-forecast-past, #FF7B00)", "forecasttotal"],
          [Yn(u("backlog")), "var(--frepple-color-backlog, #090808)", "backlog"]
        ];
        let ye = 0;
        for (const _e of ce)
          !(_e[2] in st) && !(_e[2] + "value" in st) || (Ht.append("rect").attr("x", ct + 82).attr("width", 18).attr("height", 18).style("fill", _e[1]).attr("transform", "translate(0," + (ye * 20 + 10) + ")"), Ht.append("text").attr("x", ct + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(_e[0]).attr("transform", "translate(0," + (ye * 20 + 10) + ")"), ye += 1);
      }
    });
  }
  function ot(k, O) {
    P = k || null, O && yt(O, k);
  }
  function Nt(k) {
    k && yt(k, P);
  }
  function Lt(k) {
    try {
      zn(k || P);
    } catch {
    }
    P = null;
  }
  return {
    init: Bt,
    crosses: J,
    mount: ot,
    update: Nt,
    destroy: Lt,
    installGlobals() {
      window.assureVisible = xt, window.getDirtyData = Yt, window.onChange = W, window.saveData = V;
    }
  };
}
function Yn(g) {
  return g && g.charAt(0).toUpperCase() + g.slice(1);
}
const Fd = {
  buffer: (g) => Ad(g),
  resource: (g) => Nd(g),
  demand: (g) => Td(g),
  demand_forecast: (g) => Rd(g),
  operation: (g) => Od(g),
  purchase_order_summary: (g) => yl({ ...g, kind: "purchase" }),
  distribution_order_summary: (g) => yl({ ...g, kind: "distribution" }),
  forecast: (g) => Pd(g)
};
function Ld(g, u) {
  const M = Fd[g];
  return M ? M(u) : null;
}
const qd = { class: "row mt-3" }, Dd = { class: "col" }, Bd = { style: { position: "relative" } }, Id = {
  key: 0,
  id: "filterform"
}, jd = { class: "input-group d-inline-flex w-auto" }, Hd = ["placeholder"], Ud = {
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
    const u = g, M = fr(), $ = kf(), L = Te(null), C = Te(null), N = me(() => u.meta.report || {}), P = me(() => u.meta.permissions || {}), q = me(() => ie(u.meta.post_title || u.meta.title || "")), R = me(() => u.meta.help_url), G = me(() => u.meta.mode || "table"), vt = me(() => Array.isArray(u.meta.args) && u.meta.args.length > 0);
    let bt = null, Bt = null;
    const Mt = me(() => {
      const rt = u.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(rt).sort().map(
        (ft) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${ft}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${ie(Dt("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function Et() {
      const rt = u.search && u.search.length > 0;
      return u.origin + (rt ? u.search + "&format=json" : "?format=json");
    }
    function xt(rt, ct) {
      return !rt || !rt.trim() ? ct : new Function("return [" + rt + "];")();
    }
    function Yt(rt, ct) {
      return !rt || !rt.trim() ? ct : new Function("return (" + rt + ");")();
    }
    function W() {
      const rt = xt(u.meta.colmodel, []), ct = u.meta.preferences || {};
      if (G.value === "graph")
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
          formatter: (jt, Wt, te) => bt.crosses(jt, Wt, te),
          search: !1,
          title: !1,
          headerTitle: st.header
        });
      return ft;
    }
    function V() {
      var Wt;
      window.reportkey = u.meta.reportkey, $l(u.meta), window.initialfilter = u.meta.filters || void 0, window.default_sort = u.meta.default_sort || "", window.currency = "";
      const rt = Yt(
        u.meta.cross_list ? "[" + u.meta.cross_list + "]" : "",
        []
      ), ct = Yt(u.meta.cross_idx, []), ft = u.meta.timebuckets || [];
      window.cross = rt, window.cross_idx = ct, window.timebuckets = ft, Go({ timebuckets: ft, formatNumber: (Wt = window.grid) == null ? void 0 : Wt.formatNumber });
      const st = {
        prefix: M.prefix,
        t: Dt,
        dateStyleWithHours: !!u.meta.date_style_with_hours,
        store: M,
        extra: u.meta.extra || {},
        d3: Ne,
        graph: En
      }, jt = u.rendererFactory || ((te) => Ld(u.meta.renderer, te));
      bt = kl(jt, st), bt && (bt.init(rt, ct, ft), typeof bt.installGlobals == "function" && bt.installGlobals());
    }
    function J() {
      const rt = window.jQuery, ct = N.value.editable && P.value.haschangeperm, ft = vt.value || G.value === "graph", st = {
        url: Et(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        colModel: W(),
        rowNum: u.meta.pagesize,
        rowList: [
          `${u.meta.pagesize}:${u.meta.pagesize}`,
          `${5 * u.meta.pagesize}:${5 * u.meta.pagesize}`,
          `${10 * u.meta.pagesize}:${10 * u.meta.pagesize}`,
          `9999999:${Dt("All")}`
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
              for (const Wt of window.pivotTooltipList)
                Wt && typeof Wt.dispose == "function" && Wt.dispose();
            window.pivotTooltipList = [];
            const jt = document.querySelectorAll('#grid .fa-warning[data-bs-toggle="tooltip"]');
            window.pivotTooltipList = [...jt].map(
              (Wt) => window.bootstrap.Tooltip.getOrCreateInstance(Wt, {
                container: "body",
                trigger: "hover",
                placement: Wt.getAttribute("data-bs-placement") || "left",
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
        onPaging: (jt) => window.grid.saveColumnConfiguration(jt),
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
        loadError: function(jt) {
          if (jt.status === 401) {
            window.location.reload();
            return;
          }
          rt("#load_grid").show(), jt.status === 200 ? (rt("#curerror").html(Dt("Warning: no data found")), rt("#grid").clearGridData()) : rt("#curerror").html(Dt("Error") + ":&nbsp;" + jt.status + "&nbsp;" + jt.statusText);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (jt) => jt.item[jt.cmName] === void 0 || jt.item[jt.cmName] === null || jt.item[jt.cmName] === ""
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (jt) => jt.item[jt.cmName] === void 0 || jt.item[jt.cmName] === null || jt.item[jt.cmName] === ""
          }
        },
        height: N.value.height ? N.value.height : Math.max(150, rt(window).height() - rt("#grid").offset().top - N.value.heightmargin)
      };
      ct ? (st.cellsubmit = "clientArray", st.editurl = u.origin, st.beforeSaveCell = window.upload.select) : (st.onSelectRow = function() {
        rt(this).resetSelection();
      }, st.formatCell = function(jt, Wt, te, It, nt) {
        return window.editrow = It, window.editcol = nt, te;
      }), u.meta.filters && (st.postData = { filters: JSON.stringify(u.meta.filters) }, st.search = !0), ft && bt && (st.loadComplete = (jt) => {
        try {
          Vo(bt, L.value, jt);
        } catch (Wt) {
          console.error("Failed to draw pivot graphs", Wt);
        }
      }), rt("#grid").jqGrid(st), G.value === "table" && rt("#grid").jqGrid("setFrozenColumns"), u.meta.filters && window.grid.getFilterGroup(rt("#grid"), u.meta.filters, !0, rt("#curfilter")), ct && rt("th").bindFirst("click", window.upload.validateSort);
    }
    function yt(rt) {
      u.search && u.search.length;
      const ct = (u.search || "").replace(/[?&]mode=(table|graph)/, ""), ft = `${ct}${ct.length ? "&" : "?"}mode=${rt}`;
      $.push($.currentRoute.value.path + ft);
    }
    function ot() {
      window.upload.save();
    }
    function Nt() {
      window.upload.undo();
    }
    function Lt() {
      window.grid.showBucket();
    }
    function k() {
      window.grid.showExport(!1, u.meta.scenario_permissions);
    }
    function O() {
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
    function zt(rt) {
      window.grid.showFieldList(rt.target);
    }
    function Gt(rt) {
      window.grid.keyDownSearch(rt);
    }
    Yo(async () => {
      if (await Tr(), V(), vt.value && $t(), J(), N.value.height) {
        const rt = window.jQuery;
        rt("#grid").gridResize({
          handles: "s",
          minHeight: N.value.height,
          resize: () => {
            clearTimeout(Bt), Bt = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", Jt);
    });
    function $t() {
      var st, jt;
      const rt = window.jQuery, ct = C.value || (((jt = (st = L.value) == null ? void 0 : st.querySelector) == null ? void 0 : jt.call(st, "#graph")) ?? document.getElementById("graph"));
      if (!ct) return;
      const ft = rt(window).height();
      rt(ct).width(rt(window).width() - 60).height(ft > 800 || ft < 550 ? G.value === "graph" ? 360 : 400 : ft - 450);
    }
    function Jt() {
      const rt = window.jQuery;
      (vt.value || G.value === "graph") && rt("#grid").jqGrid("getGridParam", "width") !== rt("#content-main").width() && ($t(), clearTimeout(Bt), Bt = setTimeout(() => rt("#grid").trigger("reloadGrid"), 200)), rt("#grid").setGridWidth(rt("#content-main").width());
    }
    return Li(() => {
      const rt = window.jQuery;
      if (window.removeEventListener("resize", Jt), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const ct of window.pivotTooltipList)
          ct && typeof ct.dispose == "function" && ct.dispose();
        window.pivotTooltipList = [];
      }
      try {
        Qo(bt, L.value);
      } catch {
      }
      bt = null, Go();
      try {
        rt("#grid").data("jqGrid") && rt("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (rt, ct) => {
      const ft = wl("tooltip");
      return Qt(), Kt("div", {
        ref_key: "rootEl",
        ref: L
      }, [
        ut("div", qd, [
          ut("div", Dd, [
            ut("h1", Bd, [
              Se(he(q.value), 1),
              ut("small", null, [
                ct[5] || (ct[5] = Se("  ", -1)),
                N.value.filterable && !vt.value ? (Qt(), Kt("span", Id, [
                  ct[3] || (ct[3] = ut("span", { id: "curfilter" }, null, -1)),
                  ct[4] || (ct[4] = Se("   ", -1)),
                  ut("div", jd, [
                    ut("input", {
                      id: "addsearch",
                      class: "form-control",
                      placeholder: at(Dt)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: zt,
                      onKeydown: Gt
                    }, null, 40, Hd),
                    ue((Qt(), Kt("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: pt
                    }, [...ct[2] || (ct[2] = [
                      ut("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [ft, at(Dt)("Filter editor")]
                    ]),
                    ue((Qt(), Kt("span", Ud, [
                      ut("span", { innerHTML: Mt.value }, null, 8, Gd)
                    ])), [
                      [ft, at(ie)(at(Dt)("Bookmark your favorite report configurations"))]
                    ])
                  ]),
                  ue((Qt(), Kt("div", Yd, [
                    ut("div", null, [
                      ut("i", {
                        id: "resetfilter",
                        onClick: j,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [ft, at(ie)(at(Dt)("clear filters"))]
                  ])
                ])) : be("", !0),
                ct[6] || (ct[6] = Se("   ", -1)),
                ct[7] || (ct[7] = ut("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          ut("div", Wd, [
            R.value ? (Qt(), Kt("h1", Vd, [
              ue((Qt(), Kt("a", {
                class: "ms-1",
                href: "/static/doc/" + R.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...ct[8] || (ct[8] = [
                ut("span", { class: "fa fa-question" }, null, -1)
              ])], 8, Qd)), [
                [ft, at(ie)(at(Dt)("help"))]
              ])
            ])) : be("", !0)
          ])
        ]),
        ut("div", Xd, [
          ut("div", Zd, [
            !g.meta.is_popup && N.value.editable && P.value.haschangeperm ? (Qt(), Kt(Cn, { key: 0 }, [
              ue((Qt(), Kt("span", Kd, [
                ut("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: ot,
                  innerHTML: at(ie)(at(Dt)("Save"))
                }, null, 8, Jd)
              ])), [
                [ft, at(ie)(at(Dt)("save changes"))]
              ]),
              ue((Qt(), Kt("span", tp, [
                ut("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: Nt,
                  innerHTML: at(ie)(at(Dt)("Undo"))
                }, null, 8, ep)
              ])), [
                [ft, at(ie)(at(Dt)("undo changes"))]
              ])
            ], 64)) : be("", !0)
          ]),
          ut("div", np, [
            N.value.hasTimeBuckets && !vt.value ? (Qt(), Kt("div", rp, [
              ue((Qt(), Kt("button", {
                "data-bs-placement": "top",
                class: ul(["btn", "btn-sm", "btn-primary", G.value === "table" ? "active" : ""]),
                type: "button",
                id: "gridmode",
                name: "mode",
                onClick: ct[0] || (ct[0] = (st) => yt("table"))
              }, [...ct[9] || (ct[9] = [
                ut("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [ft, at(ie)(at(Dt)("display table"))]
              ]),
              ue((Qt(), Kt("button", {
                "data-bs-placement": "top",
                class: ul(["btn", "btn-sm", "btn-primary", G.value === "graph" ? "active" : ""]),
                type: "button",
                id: "graphmode",
                name: "mode",
                onClick: ct[1] || (ct[1] = (st) => yt("graph"))
              }, [...ct[10] || (ct[10] = [
                ut("span", {
                  class: "fa fa-picture-o fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [ft, at(ie)(at(Dt)("display graph"))]
              ])
            ])) : be("", !0),
            N.value.hasTimeBuckets ? ue((Qt(), Kt("button", {
              key: 1,
              class: "btn btn-sm btn-primary",
              onClick: Lt,
              "data-bs-placement": "top"
            }, [...ct[11] || (ct[11] = [
              ut("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [ft, at(ie)(at(Dt)("set time horizon"))]
            ]) : be("", !0),
            N.value.editable && P.value.haschangeperm ? ue((Qt(), Kt("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary",
              onClick: U,
              "data-bs-placement": "top"
            }, [...ct[12] || (ct[12] = [
              ut("span", {
                id: "csvimport",
                class: "fa fa-arrow-up"
              }, null, -1)
            ])])), [
              [ft, at(ie)(at(Dt)("Import CSV or Excel file"))]
            ]) : be("", !0),
            ue((Qt(), Kt("button", {
              class: "btn btn-sm btn-primary",
              onClick: k,
              "data-bs-placement": "top"
            }, [...ct[13] || (ct[13] = [
              ut("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [ft, at(ie)(at(Dt)("export as CSV or Excel file"))]
            ]),
            ue((Qt(), Kt("button", {
              class: "btn btn-sm btn-primary",
              onClick: O,
              "data-bs-placement": "top"
            }, [...ct[14] || (ct[14] = [
              ut("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [ft, at(ie)(at(Dt)("customize"))]
            ])
          ])
        ]),
        vt.value ? (Qt(), Kt("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: C,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : be("", !0),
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
    const $ = g, L = M, { el: C, renderer: N, error: P, mount: q, update: R, remount: G } = Of({
      factory: (vt) => $.factory(vt),
      rendererOptions: () => $.rendererOptions,
      data: () => $.data,
      mountArgs: () => $.mountArgs,
      autoResize: $.autoResize,
      onMount: (vt) => {
        L("mounted", vt), L("ready", vt);
      },
      onUpdate: (vt) => L("updated", vt)
    });
    return cr(P, (vt) => {
      vt && L("error", vt);
    }), u({ el: C, renderer: N, mount: q, update: R, remount: G }), (vt, bt) => (Qt(), Kt("div", {
      ref_key: "el",
      ref: C,
      class: "d3-chart",
      style: Ml(g.style)
    }, [
      xl(vt.$slots, "default"),
      at(P) ? (Qt(), Kt("div", op, he(at(Dt)("Chart could not be rendered.")), 1)) : be("", !0)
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
}, Ep = { class: "modal-footer justify-content-between" }, zp = {
  type: "button",
  class: "btn btn-secondary",
  "data-bs-dismiss": "modal"
}, Wp = {
  __name: "TimeBucketsModal",
  setup(g) {
    const u = fr(), { horizon: M } = bf(u), $ = me(() => M.value.buckets || []), L = Te(M.value.user.horizonbuckets || ""), C = Te(M.value.user.horizonstart || ""), N = Te(M.value.user.horizonend || ""), P = Te(!!M.value.user.horizontype), q = Te(M.value.user.horizonbefore || 0), R = Te(M.value.user.horizonlength || 12), G = Te(M.value.user.horizonunit || "day"), vt = me(() => G.value === "week" ? Dt("weeks") : G.value === "month" ? Dt("months") : Dt("days"));
    cr(
      () => M.value.user,
      (Bt) => {
        Bt && (L.value = Bt.horizonbuckets || L.value, C.value = Bt.horizonstart || C.value, N.value = Bt.horizonend || N.value, P.value = !!Bt.horizontype, q.value = Bt.horizonbefore ?? q.value, R.value = Bt.horizonlength ?? R.value, G.value = Bt.horizonunit || G.value);
      }
    );
    async function bt() {
      try {
        await u.saveHorizon({
          horizonbuckets: L.value,
          horizonstart: C.value || "",
          horizonend: N.value || "",
          horizontype: P.value ? "1" : "0",
          horizonbefore: String(q.value ?? 0),
          horizonlength: String(R.value ?? 1),
          horizonunit: G.value
        });
      } catch (Bt) {
        console.error("Failed to save the time horizon", Bt);
      }
      window.location.reload();
    }
    return (Bt, Mt) => (Qt(), Kt("div", ap, [
      ut("div", sp, [
        ut("div", lp, [
          ut("div", up, [
            ut("h5", cp, he(at(ie)(at(Dt)("time buckets"))), 1),
            ut("button", {
              type: "button",
              class: "btn-close",
              "data-bs-dismiss": "modal",
              "aria-label": at(Dt)("Close")
            }, null, 8, fp)
          ]),
          ut("div", dp, [
            ut("div", pp, [
              ut("div", hp, [
                Se(he(at(ie)(at(Dt)("bucket size"))) + "   ", 1),
                ut("div", gp, [
                  ut("button", mp, [
                    Se(he(L.value) + "  ", 1),
                    Mt[9] || (Mt[9] = ut("span", { class: "caret" }, null, -1))
                  ]),
                  ut("ul", _p, [
                    (Qt(!0), Kt(Cn, null, bl($.value, (Et) => (Qt(), Kt("li", { key: Et }, [
                      ut("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: Wn((xt) => L.value = Et, ["prevent"])
                      }, he(at(Dt)(Et)), 9, vp)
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
                  checked: !P.value,
                  onChange: Mt[0] || (Mt[0] = (Et) => P.value = !1)
                }, null, 40, bp),
                Se("   " + he(at(ie)(at(Dt)("from"))) + "  ", 1),
                ue(ut("input", {
                  name: "horizonstart",
                  type: "date",
                  class: "form-control w-auto d-inline",
                  "onUpdate:modelValue": Mt[1] || (Mt[1] = (Et) => C.value = Et)
                }, null, 512), [
                  [Oi, C.value]
                ]),
                Se("  " + he(at(Dt)("till")) + "  ", 1),
                ue(ut("input", {
                  name: "horizonend",
                  type: "date",
                  class: "form-control w-auto d-inline",
                  "onUpdate:modelValue": Mt[2] || (Mt[2] = (Et) => N.value = Et)
                }, null, 512), [
                  [Oi, N.value]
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
                  checked: P.value,
                  onChange: Mt[3] || (Mt[3] = (Et) => P.value = !0)
                }, null, 40, kp),
                Se("   " + he(at(ie)(at(Dt)("from"))) + " ", 1),
                ue(ut("input", {
                  style: { width: "4.5em" },
                  name: "horizonbefore",
                  type: "number",
                  class: "form-control d-inline arrows ps-2 pe-2",
                  min: "0",
                  max: "99",
                  "onUpdate:modelValue": Mt[4] || (Mt[4] = (Et) => q.value = Et)
                }, null, 512), [
                  [
                    Oi,
                    q.value,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                Se("  " + he(at(Dt)("before till")) + " ", 1),
                ue(ut("input", {
                  style: { width: "4.5em" },
                  name: "horizonlength",
                  type: "number",
                  class: "form-control d-inline arrows ps-2 pe-2",
                  min: "1",
                  max: "99",
                  "onUpdate:modelValue": Mt[5] || (Mt[5] = (Et) => R.value = Et)
                }, null, 512), [
                  [
                    Oi,
                    R.value,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                Mt[10] || (Mt[10] = Se("  ", -1)),
                ut("div", Sp, [
                  ut("button", Cp, he(vt.value), 1),
                  ut("ul", $p, [
                    ut("li", null, [
                      ut("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: Mt[6] || (Mt[6] = Wn((Et) => G.value = "day", ["prevent"]))
                      }, he(at(Dt)("days")), 1)
                    ]),
                    ut("li", null, [
                      ut("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: Mt[7] || (Mt[7] = Wn((Et) => G.value = "week", ["prevent"]))
                      }, he(at(Dt)("weeks")), 1)
                    ]),
                    ut("li", null, [
                      ut("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: Mt[8] || (Mt[8] = Wn((Et) => G.value = "month", ["prevent"]))
                      }, he(at(Dt)("months")), 1)
                    ])
                  ])
                ]),
                Se("  " + he(at(Dt)("after current date")), 1)
              ])
            ])
          ]),
          ut("div", Ep, [
            ut("button", zp, he(at(ie)(at(Dt)("Cancel"))), 1),
            ut("button", {
              type: "button",
              class: "btn btn-primary",
              onClick: bt
            }, he(at(Dt)("OK")), 1)
          ])
        ])
      ])
    ]));
  }
}, Ap = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, Np = ["href"], Al = {
  __name: "NotFound",
  setup(g) {
    const u = fr(), M = me(() => u.base);
    return ($, L) => (Qt(), Kt("div", Ap, [
      Se(he(at(Dt)("Page not found:")) + " " + he($.$route.path) + ". ", 1),
      ut("a", {
        href: M.value + "/",
        class: "text-decoration-underline ms-2"
      }, he(at(Dt)("Back to dashboard")), 9, Np)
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
    const { meta: u, loading: M, error: $, isNotFound: L, reload: C, origin: N, search: P } = Cl(["grid", "pegging"]);
    return (q, R) => (Qt(), Kt("div", null, [
      at(M) ? (Qt(), Kt("div", Tp, [...R[1] || (R[1] = [
        ut("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : at(L) ? (Qt(), Fi(Al, { key: 1 })) : at($) ? (Qt(), Kt("div", Rp, [
        Se(he(at(Dt)("Failed to load this report.")) + " ", 1),
        ut("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: R[0] || (R[0] = Wn((...G) => at(C) && at(C)(...G), ["prevent"]))
        }, he(at(Dt)("Retry")), 1)
      ])) : at(u) ? (Qt(), Fi(zd, {
        key: 3,
        meta: at(u),
        origin: at(N),
        search: at(P)
      }, null, 8, ["meta", "origin", "search"])) : be("", !0)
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
    const { meta: u, loading: M, error: $, isNotFound: L, reload: C, origin: N, search: P } = Cl(["pivot"]);
    return (q, R) => (Qt(), Kt("div", null, [
      at(M) ? (Qt(), Kt("div", Op, [...R[1] || (R[1] = [
        ut("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : at(L) ? (Qt(), Fi(Al, { key: 1 })) : at($) ? (Qt(), Kt("div", Pp, [
        Se(he(at(Dt)("Failed to load this report.")) + " ", 1),
        ut("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: R[0] || (R[0] = Wn((...G) => at(C) && at(C)(...G), ["prevent"]))
        }, he(at(Dt)("Retry")), 1)
      ])) : at(u) ? (Qt(), Fi(ip, {
        key: 3,
        meta: at(u),
        origin: at(N),
        search: at(P)
      }, null, 8, ["meta", "origin", "search"])) : be("", !0)
    ]));
  }
};
export {
  Yp as D3Chart,
  zd as FreppleGrid,
  ip as FrepplePivotGrid,
  Vp as GridReportView,
  Al as NotFound,
  Bp as OP_MOUNT,
  Ip as OP_MOUNTED,
  jp as OP_UNMOUNT,
  Hp as OP_UNMOUNTED,
  Qp as PivotReportView,
  fl as THEME_BOOTSTRAP_ID,
  dl as THEME_FONTS_ID,
  Wp as TimeBucketsModal,
  $n as apiFetch,
  cl as apiGet,
  $f as apiPost,
  hl as applyTheme,
  ie as capfirst,
  zn as clearScopedSvgs,
  Ne as d3,
  Ff as fetchReportPreferences,
  Sf as getCsrfToken,
  En as graph,
  Dp as interpolate,
  pr as measureSingle,
  Vn as measureWidth,
  $l as publishPreferences,
  Up as requestWidget,
  dr as resolveSingleElement,
  hr as resolveTargets,
  Dt as t,
  Of as useD3Chart,
  Pf as useReportMeta,
  Cl as useReportScreen,
  fr as useSpaStore,
  Gp as useWidgetSnippet
};
