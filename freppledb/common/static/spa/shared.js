import { defineStore as Mf, storeToRefs as kf } from "pinia";
import { shallowRef as Fi, onMounted as Qo, nextTick as Rr, watch as cr, toValue as Oi, onBeforeUnmount as Di, ref as Te, computed as me, resolveDirective as kl, openBlock as Qt, createElementBlock as Jt, createElementVNode as ct, createTextVNode as Se, toDisplayString as he, unref as at, withDirectives as ue, createCommentVNode as be, Fragment as Cn, renderList as Sl, withModifiers as Wn, renderSlot as Cl, normalizeStyle as $l, normalizeClass as pl, createStaticVNode as Sf, vModelText as Pi, createBlock as Li } from "vue";
import { useRoute as Cf, useRouter as $f } from "vue-router";
function Ef() {
  const h = "csrftoken=", u = decodeURIComponent(document.cookie);
  for (let M of u.split(";"))
    if (M = M.trim(), M.indexOf(h) === 0) return M.substring(h.length);
  return "";
}
function zf() {
  return "/data/login/?next=" + encodeURIComponent(location.pathname + location.search);
}
async function $n(h, u = {}, M = null) {
  const F = (M && M.prefix || "") + h, $ = (u.method || "GET").toUpperCase(), N = { "X-Requested-With": "XMLHttpRequest", ...u.headers || {} };
  u.body && !N["Content-Type"] && typeof u.body == "string" && (N["Content-Type"] = "application/json"), $ !== "GET" && $ !== "HEAD" && $ !== "OPTIONS" && (N["X-CSRFToken"] = Ef());
  const q = await fetch(F, {
    credentials: "same-origin",
    ...u,
    method: $,
    headers: N
  });
  if (q.status === 401)
    throw window.location.href = zf(), new Error("Session expired");
  if (!q.ok) {
    const R = await q.text().catch(() => ""), U = new Error(`Request failed (${q.status})`);
    throw U.status = q.status, U.detail = R, U;
  }
  return (q.headers.get("content-type") || "").includes("application/json") ? q.json() : q.text();
}
function hl(h, u = null, M = {}) {
  return $n(h, { ...M, method: "GET" }, u);
}
function Af(h, u, M = null, C = {}) {
  return $n(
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
const fr = Mf("spa", {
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
    preferences: {},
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
      this.prefix = h.prefix || "", this.database = h.database || "default", this.user = h.user || {}, this.scenario = h.scenario || { current: {}, available: [] }, this.ui = { ...this.ui || {}, ...h.ui || {} }, this.menu = h.menu || [], this.menuVersion = h.menu_version || 0, this.webservice = h.webservice || this.webservice, this.horizon = h.horizon || this.horizon, this.unreadMessages = h.unread_messages || 0, this.messages = h.messages || [], this.preferences = h.preferences || this.preferences || {}, vl(this.ui.theme);
    },
    async load() {
      this.loading = !0, this.error = null;
      try {
        const h = await $n("/spa/api/bootstrap/", {}, this);
        return this.apply(h), this.loaded = !0, h;
      } catch (h) {
        throw this.error = h, h;
      } finally {
        this.loading = !1;
      }
    },
    async refreshMenu() {
      try {
        const h = await $n("/spa/api/bootstrap/", {}, this);
        this.menu = h.menu || this.menu, this.menuVersion = h.menu_version || this.menuVersion, this.unreadMessages = h.unread_messages ?? this.unreadMessages;
      } catch (h) {
        console.warn("Failed to refresh the navigation menu", h);
      }
    },
    async refreshUnread() {
      try {
        const h = await $n("/inbox/", {}, this);
        h && typeof h.unread == "number" && (this.unreadMessages = h.unread);
      } catch {
      }
    },
    setTheme(h) {
      this.ui = { ...this.ui, theme: h }, vl(h);
    },
    pushCrumb(h, u) {
      if (!h) return;
      const M = h.charAt(0).toUpperCase() + h.slice(1), C = this.breadcrumbs.slice(), F = C.findIndex(($) => $.title.toLowerCase() === M.toLowerCase());
      if (F !== -1)
        C.splice(F, 1), C.push({ title: M, url: u });
      else
        for (C.push({ title: M, url: u }); C.length > Nf; ) C.shift();
      this.breadcrumbs = C;
    },
    setBreadcrumbs(h) {
      this.breadcrumbs = Array.isArray(h) ? h : [];
    },
    /**
     * Persist the time-bucket horizon for the current user (same endpoint
     * the legacy subtemplate_timebuckets.html posts to).
     */
    async saveHorizon(h) {
      const u = new URLSearchParams(h).toString();
      await $n(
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
      const u = await Af("/settings/", h, this);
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
function It(h) {
  return h ? typeof window < "u" && typeof window.gettext == "function" ? window.gettext(h) : h : "";
}
function Hp(h, u) {
  return typeof window < "u" && typeof window.interpolate == "function" ? window.interpolate(h, u) : h;
}
function ie(h) {
  return h ? h.charAt(0).toUpperCase() + h.slice(1) : "";
}
const Up = "operationplan:mount-request", Gp = "operationplan:mounted", Yp = "operationplan:unmount-request", Wp = "operationplan:unmounted";
function Vp(h, u, M = {}, C = 8e3) {
  return new Promise((F, $) => {
    const N = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let q = null;
    function P(R) {
      const U = R && R.detail ? R.detail : {};
      U.requestId === N && (q && clearTimeout(q), document.removeEventListener(u, P), U.ok ? F(U) : $(new Error(U.error || `operationplan widget ${h} failed`)));
    }
    document.addEventListener(u, P), q = setTimeout(() => {
      document.removeEventListener(u, P), $(new Error(`operationplan widget ${h} timed out`));
    }, C), document.dispatchEvent(new CustomEvent(h, { detail: { ...M, requestId: N } }));
  });
}
function Rf(h) {
  return h && h.__esModule && Object.prototype.hasOwnProperty.call(h, "default") ? h.default : h;
}
var Yo = { exports: {} }, yl;
function Of() {
  return yl || (yl = 1, (function(h) {
    (function() {
      var u = {
        version: "3.5.17"
      }, M = [].slice, C = function(t) {
        return M.call(t);
      }, F = this.document;
      function $(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function N(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (F)
        try {
          C(F.documentElement.childNodes)[0].nodeType;
        } catch {
          C = function(e) {
            for (var n = e.length, r = new Array(n); n--; ) r[n] = e[n];
            return r;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), F)
        try {
          F.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var q = this.Element.prototype, P = q.setAttribute, R = q.setAttributeNS, U = this.CSSStyleDeclaration.prototype, _t = U.setProperty;
          q.setAttribute = function(e, n) {
            P.call(this, e, n + "");
          }, q.setAttributeNS = function(e, n, r) {
            R.call(this, e, n, r + "");
          }, U.setProperty = function(e, n, r) {
            _t.call(this, e, n + "", r);
          };
        }
      u.ascending = lt;
      function lt(t, e) {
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
      function Dt(t) {
        return t === null ? NaN : +t;
      }
      function kt(t) {
        return !isNaN(t);
      }
      u.sum = function(t, e) {
        var n = 0, r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) kt(i = +t[o]) && (n += i);
        else
          for (; ++o < r; ) kt(i = +e.call(t, t[o], o)) && (n += i);
        return n;
      }, u.mean = function(t, e) {
        var n = 0, r = t.length, i, o = -1, s = r;
        if (arguments.length === 1)
          for (; ++o < r; ) kt(i = Dt(t[o])) ? n += i : --s;
        else
          for (; ++o < r; ) kt(i = Dt(e.call(t, t[o], o))) ? n += i : --s;
        if (s) return n / s;
      }, u.quantile = function(t, e) {
        var n = (t.length - 1) * e + 1, r = Math.floor(n), i = +t[r - 1], o = n - r;
        return o ? i + o * (t[r] - i) : i;
      }, u.median = function(t, e) {
        var n = [], r = t.length, i, o = -1;
        if (arguments.length === 1)
          for (; ++o < r; ) kt(i = Dt(t[o])) && n.push(i);
        else
          for (; ++o < r; ) kt(i = Dt(e.call(t, t[o], o))) && n.push(i);
        if (n.length) return u.quantile(n.sort(lt), 0.5);
      }, u.variance = function(t, e) {
        var n = t.length, r = 0, i, o, s = 0, a = -1, l = 0;
        if (arguments.length === 1)
          for (; ++a < n; )
            kt(i = Dt(t[a])) && (o = i - r, r += o / ++l, s += o * (i - r));
        else
          for (; ++a < n; )
            kt(i = Dt(e.call(t, t[a], a))) && (o = i - r, r += o / ++l, s += o * (i - r));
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
      var Mt = Et(lt);
      u.bisectLeft = Mt.left, u.bisect = u.bisectRight = Mt.right, u.bisector = function(t) {
        return Et(t.length === 1 ? function(e, n) {
          return lt(t(e), n);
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
        for (var e = -1, n = u.min(t, Ht), r = new Array(n); ++e < n; )
          for (var i = -1, o, s = r[e] = new Array(o); ++i < o; )
            s[i] = t[i][e];
        return r;
      };
      function Ht(t) {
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
      function K(t, e) {
        for (var n in e)
          Object.defineProperty(t.prototype, n, {
            value: e[n],
            enumerable: !1
          });
      }
      u.map = function(t, e) {
        var n = new bt();
        if (t instanceof bt)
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
      function bt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var ot = "__proto__", Nt = "\0";
      K(bt, {
        has: O,
        get: function(t) {
          return this._[qt(t)];
        },
        set: function(t, e) {
          return this._[qt(t)] = e;
        },
        remove: G,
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
        size: ht,
        empty: zt,
        forEach: function(t) {
          for (var e in this._) t.call(this, k(e), this._[e]);
        }
      });
      function qt(t) {
        return (t += "") === ot || t[0] === Nt ? Nt + t : t;
      }
      function k(t) {
        return (t += "")[0] === Nt ? t.slice(1) : t;
      }
      function O(t) {
        return qt(t) in this._;
      }
      function G(t) {
        return (t = qt(t)) in this._ && delete this._[t];
      }
      function j() {
        var t = [];
        for (var e in this._) t.push(k(e));
        return t;
      }
      function ht() {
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
          for (var f = -1, d = l.length, p = e[c++], _, b, g, m = new bt(), v; ++f < d; )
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
      K(Wt, {
        has: O,
        add: function(t) {
          return this._[qt(t += "")] = !0, t;
        },
        remove: G,
        values: j,
        size: ht,
        empty: zt,
        forEach: function(t) {
          for (var e in this._) t.call(this, k(e));
        }
      }), u.behavior = {};
      function $t(t) {
        return t;
      }
      u.rebind = function(t, e) {
        for (var n = 1, r = arguments.length, i; ++n < r; ) t[i = arguments[n]] = Kt(t, e, e[i]);
        return t;
      };
      function Kt(t, e, n) {
        return function() {
          var r = n.apply(e, arguments);
          return r === e ? t : r;
        };
      }
      function rt(t, e) {
        if (e in t) return e;
        e = e.charAt(0).toUpperCase() + e.slice(1);
        for (var n = 0, r = ft.length; n < r; ++n) {
          var i = ft[n] + e;
          if (i in t) return i;
        }
      }
      var ft = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function dt() {
      }
      u.dispatch = function() {
        for (var t = new st(), e = -1, n = arguments.length; ++e < n; ) t[arguments[e]] = Lt(t);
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
      function Lt(t) {
        var e = [], n = new bt();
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
      function Gt() {
        u.event.preventDefault();
      }
      function te() {
        for (var t = u.event, e; e = t.sourceEvent; ) t = e;
        return t;
      }
      function Ut(t) {
        for (var e = new st(), n = 0, r = arguments.length; ++n < r; ) e[arguments[n]] = Lt(e);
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
      var nt = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, vt = {}.__proto__ ? function(t, e) {
        t.__proto__ = e;
      } : function(t, e) {
        for (var n in e) t[n] = e[n];
      };
      function gt(t) {
        return vt(t, St), t;
      }
      var xt = function(t, e) {
        return e.querySelector(t);
      }, Rt = function(t, e) {
        return e.querySelectorAll(t);
      }, Vt = function(t, e) {
        var n = t.matches || t[rt(t, "matchesSelector")];
        return Vt = function(r, i) {
          return n.call(r, i);
        }, Vt(t, e);
      };
      typeof Sizzle == "function" && (xt = function(t, e) {
        return Sizzle(t, e)[0] || null;
      }, Rt = Sizzle, Vt = Sizzle.matchesSelector), u.selection = function() {
        return u.select(F.documentElement);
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
        return gt(e);
      };
      function ee(t) {
        return typeof t == "function" ? t : function() {
          return xt(t, this);
        };
      }
      St.selectAll = function(t) {
        var e = [], n, r;
        t = tt(t);
        for (var i = -1, o = this.length; ++i < o; )
          for (var s = this[i], a = -1, l = s.length; ++a < l; )
            (r = s[a]) && (e.push(n = C(t.call(r, r.__data__, a, i))), n.parentNode = r);
        return gt(e);
      };
      function tt(t) {
        return typeof t == "function" ? t : function() {
          return Rt(t, this);
        };
      }
      var X = "http://www.w3.org/1999/xhtml", Yt = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: X,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      u.ns = {
        prefix: Yt,
        qualify: function(t) {
          var e = t.indexOf(":"), n = t;
          return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), Yt.hasOwnProperty(n) ? {
            space: Yt[n],
            local: t
          } : t;
        }
      }, St.attr = function(t, e) {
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
      function Bt(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      St.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var n = this.node(), r = (t = jt(t)).length, i = -1;
            if (e = n.classList) {
              for (; ++i < r; ) if (!e.contains(t[i])) return !1;
            } else
              for (e = n.getAttribute("class"); ++i < r; ) if (!wt(t[i]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(ce(e, t[e]));
          return this;
        }
        return this.each(ce(t, e));
      };
      function wt(t) {
        return new RegExp("(?:^|\\s+)" + u.requote(t) + "(?:\\s+|$)", "g");
      }
      function jt(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function ce(t, e) {
        t = jt(t).map(ye);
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
        var e = wt(t);
        return function(n, r) {
          if (i = n.classList) return r ? i.add(t) : i.remove(t);
          var i = n.getAttribute("class") || "";
          r ? (e.lastIndex = 0, e.test(i) || n.setAttribute("class", Bt(i + " " + t))) : n.setAttribute("class", Bt(i.replace(e, " ")));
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
        return t = Or(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function Or(t) {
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
        return t = Or(t), e = ee(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, St.remove = function() {
        return this.each(Bi);
      };
      function Bi() {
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
          var p, _ = f.length, b = d.length, g = Math.min(_, b), m = new Array(b), v = new Array(b), x = new Array(_), y, w;
          if (e) {
            var T = new bt(), A = new Array(_), E;
            for (p = -1; ++p < _; )
              (y = f[p]) && (T.has(E = e.call(y, y.__data__, p)) ? x[p] = y : T.set(E, y), A[p] = E);
            for (p = -1; ++p < b; )
              (y = T.get(E = e.call(d, w = d[p], p))) ? y !== !0 && (m[p] = y, y.__data__ = w) : v[p] = Qn(w), T.set(E, !0);
            for (p = -1; ++p < _; )
              p in A && T.get(A[p]) !== !0 && (x[p] = f[p]);
          } else {
            for (p = -1; ++p < g; )
              y = f[p], w = d[p], y ? (y.__data__ = w, m[p] = y) : v[p] = Qn(w);
            for (; p < b; ++p)
              v[p] = Qn(d[p]);
            for (; p < _; ++p)
              x[p] = f[p];
          }
          v.update = m, v.parentNode = m.parentNode = x.parentNode = f.parentNode, a.push(v), l.push(m), c.push(x);
        }
        var a = Fr([]), l = gt([]), c = gt([]);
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
        return gt(e);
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
        t = Pr.apply(this, arguments);
        for (var e = -1, n = this.length; ++e < n; ) this[e].sort(t);
        return this.order();
      };
      function Pr(t) {
        return arguments.length || (t = lt), function(e, n) {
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
        var e = C(arguments);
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
      function Fr(t) {
        return vt(t, Re), t;
      }
      var Re = [];
      u.selection.enter = Fr, u.selection.enter.prototype = Re, Re.append = St.append, Re.empty = St.empty, Re.node = St.node, Re.call = St.call, Re.size = St.size, Re.select = function(t) {
        for (var e = [], n, r, i, o, s, a = -1, l = this.length; ++a < l; ) {
          i = (o = this[a]).update, e.push(n = []), n.parentNode = o.parentNode;
          for (var c = -1, f = o.length; ++c < f; )
            (s = o[c]) ? (n.push(i[c] = r = t.call(o.parentNode, s.__data__, c, a)), r.__data__ = s.__data__) : n.push(null);
        }
        return gt(e);
      }, Re.insert = function(t, e) {
        return arguments.length < 2 && (e = Ii(this)), St.insert.call(this, t, e);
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
        return typeof t == "string" ? (e = [xt(t, F)], e.parentNode = F.documentElement) : (e = [t], e.parentNode = $(t)), gt([e]);
      }, u.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = C(Rt(t, F)), e.parentNode = F.documentElement) : (e = C(t), e.parentNode = null), gt([e]);
      }, St.on = function(t, e, n) {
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
        return i ? e ? l : a : e ? dt : c;
      }
      var mr = u.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      F && mr.forEach(function(t) {
        "on" + t in F && mr.remove(t);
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
      var pn, z = 0;
      function Z(t) {
        var e = ".dragsuppress-" + ++z, n = "click" + e, r = u.select(N(t)).on("touchmove" + e, Gt).on("dragstart" + e, Gt).on("selectstart" + e, Gt);
        if (pn == null && (pn = "onselectstart" in t ? !1 : rt(t.style, "userSelect")), pn) {
          var i = $(t).style, o = i[pn];
          i[pn] = "none";
        }
        return function(s) {
          if (r.on(e, null), pn && (i[pn] = o), s) {
            var a = function() {
              r.on(n, null);
            };
            r.on(n, function() {
              Gt(), a();
            }, !0), setTimeout(a, 0);
          }
        };
      }
      u.mouse = function(t) {
        return L(t, te());
      };
      var I = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function L(t, e) {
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
              return L(t, o);
        }
      }, u.behavior.drag = function() {
        var t = Ut(i, "drag", "dragstart", "dragend"), e = null, n = o(dt, u.mouse, N, "mousemove", "mouseup"), r = o(Ot, u.touch, $t, "touchmove", "touchend");
        function i() {
          this.on("mousedown.drag", n).on("touchstart.drag", r);
        }
        function o(s, a, l, c, f) {
          return function() {
            var d = this, p = u.event.target.correspondingElement || u.event.target, _ = d.parentNode, b = t.of(d, arguments), g = 0, m = s(), v = ".drag" + (m == null ? "" : "-" + m), x, y = u.select(l(p)).on(c + v, A).on(f + v, E), w = Z(p), T = a(_, m);
            e ? (x = e.apply(d, arguments), x = [x.x - T[0], x.y - T[1]]) : x = [0, 0], b({
              type: "dragstart"
            });
            function A() {
              var S = a(_, m), Y, J;
              S && (Y = S[0] - T[0], J = S[1] - T[1], g |= Y | J, T = S, b({
                type: "drag",
                x: S[0] + x[0],
                y: S[1] + x[1],
                dx: Y,
                dy: J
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
      function Ot() {
        return u.event.changedTouches[0].identifier;
      }
      u.touches = function(t, e) {
        return arguments.length < 2 && (e = te().touches), e ? C(e).map(function(n) {
          var r = L(t, n);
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
      function pt(t) {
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
          var _ = Math.sqrt(f), b = (a * a - i * i + xe * f) / (2 * i * Nn * _), g = (a * a - i * i - xe * f) / (2 * a * Nn * _), m = Math.log(Math.sqrt(b * b + 1) - b), v = Math.log(Math.sqrt(g * g + 1) - g);
          p = (v - m) / Ce, d = function(x) {
            var y = x * p, w = le(m), T = i / (Nn * _) * (w * ke(Ce * y + m) - pt(m));
            return [n + T * l, r + T * c, i * w / le(Ce * y + m)];
          };
        }
        return d.duration = p * 1e3, d;
      }, u.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, n, r, i = [960, 500], o = pe, s = 250, a = 0, l = "mousedown.zoom", c = "mousemove.zoom", f = "mouseup.zoom", d, p = "touchstart.zoom", _, b = Ut(y, "zoomstart", "zoom", "zoomend"), g, m, v, x;
        Ye || (Ye = "onwheel" in F ? (ge = function() {
          return -u.event.deltaY * (u.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in F ? (ge = function() {
          return u.event.wheelDelta;
        }, "mousewheel") : (ge = function() {
          return -u.event.detail;
        }, "MozMousePixelScroll"));
        function y(B) {
          B.on(l, mt).on(Ye + ".zoom", Q).on("dblclick.zoom", it).on(p, D);
        }
        y.event = function(B) {
          B.each(function() {
            var et = b.of(this, arguments), Pt = t;
            In ? u.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, J(et);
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
              ut(et);
            }).each("end.zoom", function() {
              ut(et);
            }) : (this.__chart__ = t, J(et), Ct(et), ut(et));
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
          return arguments.length ? (m = B, g = B.copy(), t = {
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
          m && m.domain(g.range().map(function(B) {
            return (B - t.x) / t.k;
          }).map(g.invert)), x && x.domain(v.range().map(function(B) {
            return (B - t.y) / t.k;
          }).map(v.invert));
        }
        function J(B) {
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
        function ut(B) {
          --a || (B({
            type: "zoomend"
          }), n = null);
        }
        function mt() {
          var B = this, et = b.of(B, arguments), Pt = 0, Zt = u.select(N(B)).on(c, de).on(f, Oe), ne = w(u.mouse(B)), se = Z(B);
          zi.call(B), J(et);
          function de() {
            Pt = 1, E(u.mouse(B), ne), Ct(et);
          }
          function Oe() {
            Zt.on(c, null).on(f, null), se(Pt), ut(et);
          }
        }
        function D() {
          var B = this, et = b.of(B, arguments), Pt = {}, Zt = 0, ne, se = ".zoom-" + u.event.changedTouches[0].identifier, de = "touchmove" + se, Oe = "touchend" + se, De = [], Pe = u.select(B), Ie = Z(B);
          je(), J(et), Pe.on(l, null).on(p, je);
          function Ae() {
            var rn = u.touches(B);
            return ne = t.k, rn.forEach(function(Ee) {
              Ee.identifier in Pt && (Pt[Ee.identifier] = w(Ee));
            }), rn;
          }
          function je() {
            var rn = u.event.target;
            u.select(rn).on(de, Hn).on(Oe, xf), De.push(rn);
            for (var Ee = u.event.changedTouches, Ve = 0, cn = Ee.length; Ve < cn; ++Ve)
              Pt[Ee[Ve].identifier] = null;
            var Qe = Ae(), ur = Date.now();
            if (Qe.length === 1) {
              if (ur - _ < 500) {
                var Un = Qe[0];
                S(B, Un, Pt[Un.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), Gt();
              }
              _ = ur;
            } else if (Qe.length > 1) {
              var Un = Qe[0], Sn = Qe[1], Ri = Un[0] - Sn[0], dl = Un[1] - Sn[1];
              Zt = Ri * Ri + dl * dl;
            }
          }
          function Hn() {
            var rn = u.touches(B), Ee, Ve, cn, Qe;
            zi.call(B);
            for (var ur = 0, Un = rn.length; ur < Un; ++ur, Qe = null)
              if (cn = rn[ur], Qe = Pt[cn.identifier]) {
                if (Ve) break;
                Ee = cn, Ve = Qe;
              }
            if (Qe) {
              var Sn = (Sn = cn[0] - Ee[0]) * Sn + (Sn = cn[1] - Ee[1]) * Sn, Ri = Zt && Math.sqrt(Sn / Zt);
              Ee = [(Ee[0] + cn[0]) / 2, (Ee[1] + cn[1]) / 2], Ve = [(Ve[0] + Qe[0]) / 2, (Ve[1] + Qe[1]) / 2], A(Ri * ne);
            }
            _ = null, E(Ee, Ve), Ct(et);
          }
          function xf() {
            if (u.event.touches.length) {
              for (var rn = u.event.changedTouches, Ee = 0, Ve = rn.length; Ee < Ve; ++Ee)
                delete Pt[rn[Ee].identifier];
              for (var cn in Pt)
                return void Ae();
            }
            u.selectAll(De).on(se, null), Pe.on(l, mt).on(p, D), Ie(), ut(et);
          }
        }
        function Q() {
          var B = b.of(this, arguments);
          d ? clearTimeout(d) : (zi.call(this), e = w(n = r || u.mouse(this)), J(B)), d = setTimeout(function() {
            d = null, ut(B);
          }, 50), Gt(), A(Math.pow(2, ge() * 2e-3) * t.k), E(n, e), Ct(B);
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
        return this instanceof $e ? (this.h = +t, this.s = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof $e ? new $e(t.h, t.s, t.l) : sa("" + t, la, $e) : new $e(t, e, n);
      }
      var Tn = $e.prototype = new sn();
      Tn.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new $e(this.h, this.s, this.l / t);
      }, Tn.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new $e(this.h, this.s, t * this.l);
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
        return new Be(s(t + 120), s(t), s(t - 120));
      }
      u.hcl = Je;
      function Je(t, e, n) {
        return this instanceof Je ? (this.h = +t, this.c = +e, void (this.l = +n)) : arguments.length < 2 ? t instanceof Je ? new Je(t.h, t.c, t.l) : t instanceof Ke ? oa(t.l, t.a, t.b) : oa((t = ua((t = u.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new Je(t, e, n);
      }
      var Hi = Je.prototype = new sn();
      Hi.brighter = function(t) {
        return new Je(this.h, this.c, Math.min(100, this.l + Dr * (arguments.length ? t : 1)));
      }, Hi.darker = function(t) {
        return new Je(this.h, this.c, Math.max(0, this.l - Dr * (arguments.length ? t : 1)));
      }, Hi.rgb = function() {
        return Ui(this.h, this.c, this.l).rgb();
      };
      function Ui(t, e, n) {
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new Ke(n, Math.cos(t *= Tt) * e, Math.sin(t) * e);
      }
      u.lab = Ke;
      function Ke(t, e, n) {
        return this instanceof Ke ? (this.l = +t, this.a = +e, void (this.b = +n)) : arguments.length < 2 ? t instanceof Ke ? new Ke(t.l, t.a, t.b) : t instanceof Je ? Ui(t.h, t.c, t.l) : ua((t = Be(t)).r, t.g, t.b) : new Ke(t, e, n);
      }
      var Dr = 18, ea = 0.95047, na = 1, ra = 1.08883, Gi = Ke.prototype = new sn();
      Gi.brighter = function(t) {
        return new Ke(Math.min(100, this.l + Dr * (arguments.length ? t : 1)), this.a, this.b);
      }, Gi.darker = function(t) {
        return new Ke(Math.max(0, this.l - Dr * (arguments.length ? t : 1)), this.a, this.b);
      }, Gi.rgb = function() {
        return ia(this.l, this.a, this.b);
      };
      function ia(t, e, n) {
        var r = (t + 16) / 116, i = r + e / 500, o = r - n / 200;
        return i = Yi(i) * ea, r = Yi(r) * na, o = Yi(o) * ra, new Be(Vi(3.2404542 * i - 1.5371385 * r - 0.4985314 * o), Vi(-0.969266 * i + 1.8760108 * r + 0.041556 * o), Vi(0.0556434 * i - 0.2040259 * r + 1.0572252 * o));
      }
      function oa(t, e, n) {
        return t > 0 ? new Je(Math.atan2(n, e) * re, Math.sqrt(e * e + n * n), t) : new Je(NaN, NaN, t);
      }
      function Yi(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function Wi(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function Vi(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      u.rgb = Be;
      function Be(t, e, n) {
        return this instanceof Be ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~n)) : arguments.length < 2 ? t instanceof Be ? new Be(t.r, t.g, t.b) : sa("" + t, Be, ji) : new Be(t, e, n);
      }
      function aa(t) {
        return new Be(t >> 16, t >> 8 & 255, t & 255);
      }
      function Br(t) {
        return aa(t) + "";
      }
      var Ir = Be.prototype = new sn();
      Ir.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, n = this.g, r = this.b, i = 30;
        return !e && !n && !r ? new Be(i, i, i) : (e && e < i && (e = i), n && n < i && (n = i), r && r < i && (r = i), new Be(Math.min(255, e / t), Math.min(255, n / t), Math.min(255, r / t)));
      }, Ir.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Be(t * this.r, t * this.g, t * this.b);
      }, Ir.hsl = function() {
        return la(this.r, this.g, this.b);
      }, Ir.toString = function() {
        return "#" + Xn(this.r) + Xn(this.g) + Xn(this.b);
      };
      function Xn(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function sa(t, e, n) {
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
      function la(t, e, n) {
        var r = Math.min(t /= 255, e /= 255, n /= 255), i = Math.max(t, e, n), o = i - r, s, a, l = (i + r) / 2;
        return o ? (a = l < 0.5 ? o / (i + r) : o / (2 - i - r), t == i ? s = (e - n) / o + (e < n ? 6 : 0) : e == i ? s = (n - t) / o + 2 : s = (t - e) / o + 4, s *= 60) : (s = NaN, a = l > 0 && l < 1 ? 0 : s), new $e(s, a, l);
      }
      function ua(t, e, n) {
        t = Qi(t), e = Qi(e), n = Qi(n);
        var r = Wi((0.4124564 * t + 0.3575761 * e + 0.1804375 * n) / ea), i = Wi((0.2126729 * t + 0.7151522 * e + 0.072175 * n) / na), o = Wi((0.0193339 * t + 0.119192 * e + 0.9503041 * n) / ra);
        return Ke(116 * i - 16, 500 * (r - i), 200 * (i - o));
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
        jr.set(t, aa(e));
      });
      function fe(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      u.functor = fe, u.xhr = Zi($t);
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
            return i.send.apply(i, [f].concat(C(arguments)));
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
          var d = {}, p = {}, _ = [], b = c.length, g = 0, m = 0, v, x;
          function y() {
            if (g >= b) return p;
            if (x) return x = !1, d;
            var T = g;
            if (c.charCodeAt(T) === 34) {
              for (var A = T; A++ < b; )
                if (c.charCodeAt(A) === 34) {
                  if (c.charCodeAt(A + 1) !== 34) break;
                  ++A;
                }
              g = A + 2;
              var E = c.charCodeAt(A + 1);
              return E === 13 ? (x = !0, c.charCodeAt(A + 2) === 10 && ++g) : E === 10 && (x = !0), c.slice(T + 1, A).replace(/""/g, '"');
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
      var Ur, Gr, Yr, Wr, ca = this[rt(this, "requestAnimationFrame")] || function(t) {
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
        return Gr ? Gr.n = o : Ur = o, Gr = o, Yr || (Wr = clearTimeout(Wr), Yr = 1, ca(Ji)), o;
      }
      function Ji() {
        var t = fa(), e = da() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(Wr), Wr = setTimeout(Ji, e)), Yr = 0) : (Yr = 1, ca(Ji));
      }
      u.timer.flush = function() {
        fa(), da();
      };
      function fa() {
        for (var t = Date.now(), e = Ur; e; )
          t >= e.t && e.c(t - e.t) && (e.c = null), e = e.n;
        return t;
      }
      function da() {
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
      var Fl = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Ll);
      u.formatPrefix = function(t, e) {
        var n = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = u.round(t, Ki(t, e))), n = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), n = Math.max(-24, Math.min(24, Math.floor((n - 1) / 3) * 3))), Fl[8 + n / 3];
      };
      function Ll(t, e) {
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
      function ql(t) {
        var e = t.decimal, n = t.thousands, r = t.grouping, i = t.currency, o = r && n ? function(s, a) {
          for (var l = s.length, c = [], f = 0, d = r[0], p = 0; l > 0 && d > 0 && (p + d + 1 > a && (d = Math.max(1, a - p)), c.push(s.substring(l -= d, l + d)), !((p += d + 1) > a)); )
            d = r[f = (f + 1) % r.length];
          return c.reverse().join(n);
        } : $t;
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
          d === "$" && (x = i[0], y = i[1]), m == "r" && !g && (m = "g"), g != null && (m == "g" ? g = Math.max(1, Math.min(21, g)) : (m == "e" || m == "f") && (g = Math.max(0, Math.min(20, g)))), m = Dl.get(m) || Bl;
          var A = p && b;
          return function(E) {
            var S = y;
            if (w && E % 1) return "";
            var Y = E < 0 || E === 0 && 1 / E < 0 ? (E = -E, "-") : f === "-" ? "" : f;
            if (v < 0) {
              var J = u.formatPrefix(E, g);
              E = J.scale(E), S = J.symbol + y;
            } else
              E *= v;
            E = m(E, g);
            var Ct = E.lastIndexOf("."), ut, mt;
            if (Ct < 0) {
              var D = T ? E.lastIndexOf("e") : -1;
              D < 0 ? (ut = E, mt = "") : (ut = E.substring(0, D), mt = E.substring(D));
            } else
              ut = E.substring(0, Ct), mt = e + E.substring(Ct + 1);
            !p && b && (ut = o(ut, 1 / 0));
            var Q = x.length + ut.length + mt.length + (A ? 0 : Y.length), it = Q < _ ? new Array(Q = _ - Q + 1).join(l) : "";
            return A && (ut = o(it + ut, it.length ? _ - mt.length : 1 / 0)), Y += x, E = ut + mt, (c === "<" ? Y + E + it : c === ">" ? it + Y + E : c === "^" ? it.substring(0, Q >>= 1) + Y + E + it.substring(Q) : Y + (A ? E : it + E)) + S;
          };
        };
      }
      var pa = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Dl = u.map({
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
        var l = t.utc = Qr(t);
        return l.floor = l, l.round = Qr(r), l.ceil = Qr(i), l.offset = Qr(o), l.range = a, t;
      }
      function Qr(t) {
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
      function Il(t) {
        var e = t.dateTime, n = t.date, r = t.time, i = t.periods, o = t.days, s = t.shortDays, a = t.months, l = t.shortMonths;
        function c(D) {
          var Q = D.length;
          function it(B) {
            for (var et = [], Pt = -1, Zt = 0, ne, se, de; ++Pt < Q; )
              D.charCodeAt(Pt) === 37 && (et.push(D.slice(Zt, Pt)), (se = ha[ne = D.charAt(++Pt)]) != null && (ne = D.charAt(++Pt)), (de = w[ne]) && (ne = de(B, se ?? (ne === "e" ? " " : "0"))), et.push(ne), Zt = Pt + 1);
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
              if (Zt = Q.charAt(ne++), Pt = T[Zt in ha ? Q.charAt(ne++) : Zt], !Pt || (B = Pt(D, it, B)) < 0) return -1;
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
        }, c.multi = c.utc.multi = nu;
        var d = u.map(), p = Xr(o), _ = Zr(o), b = Xr(s), g = Zr(s), m = Xr(a), v = Zr(a), x = Xr(l), y = Zr(l);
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
          Z: tu,
          "%": function() {
            return "%";
          }
        }, T = {
          a: A,
          A: E,
          b: S,
          B: Y,
          c: J,
          d: ma,
          e: ma,
          H: _a,
          I: _a,
          j: Xl,
          L: Kl,
          m: Ql,
          M: Zl,
          p: mt,
          S: Jl,
          U: Hl,
          w: jl,
          W: Ul,
          x: Ct,
          X: ut,
          y: Yl,
          Y: Gl,
          Z: Wl,
          "%": eu
        };
        function A(D, Q, it) {
          b.lastIndex = 0;
          var B = b.exec(Q.slice(it));
          return B ? (D.w = g.get(B[0].toLowerCase()), it + B[0].length) : -1;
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
        function J(D, Q, it) {
          return f(D, w.c.toString(), Q, it);
        }
        function Ct(D, Q, it) {
          return f(D, w.x.toString(), Q, it);
        }
        function ut(D, Q, it) {
          return f(D, w.X.toString(), Q, it);
        }
        function mt(D, Q, it) {
          var B = d.get(Q.slice(it, it += 2).toLowerCase());
          return B == null ? -1 : (D.p = B, it);
        }
        return c;
      }
      var ha = {
        "-": "",
        _: " ",
        0: "0"
      }, ve = /^\s*\d+/, ga = /^%/;
      function qe(t, e, n) {
        var r = t < 0 ? "-" : "", i = (r ? -t : t) + "", o = i.length;
        return r + (o < n ? new Array(n - o + 1).join(e) + i : i);
      }
      function Xr(t) {
        return new RegExp("^(?:" + t.map(u.requote).join("|") + ")", "i");
      }
      function Zr(t) {
        for (var e = new bt(), n = -1, r = t.length; ++n < r; ) e.set(t[n].toLowerCase(), n);
        return e;
      }
      function jl(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 1));
        return r ? (t.w = +r[0], n + r[0].length) : -1;
      }
      function Hl(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n));
        return r ? (t.U = +r[0], n + r[0].length) : -1;
      }
      function Ul(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n));
        return r ? (t.W = +r[0], n + r[0].length) : -1;
      }
      function Gl(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 4));
        return r ? (t.y = +r[0], n + r[0].length) : -1;
      }
      function Yl(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 2));
        return r ? (t.y = Vl(+r[0]), n + r[0].length) : -1;
      }
      function Wl(t, e, n) {
        return /^[+-]\d{4}$/.test(e = e.slice(n, n + 5)) ? (t.Z = -e, n + 5) : -1;
      }
      function Vl(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function Ql(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 2));
        return r ? (t.m = r[0] - 1, n + r[0].length) : -1;
      }
      function ma(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 2));
        return r ? (t.d = +r[0], n + r[0].length) : -1;
      }
      function Xl(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 3));
        return r ? (t.j = +r[0], n + r[0].length) : -1;
      }
      function _a(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 2));
        return r ? (t.H = +r[0], n + r[0].length) : -1;
      }
      function Zl(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 2));
        return r ? (t.M = +r[0], n + r[0].length) : -1;
      }
      function Jl(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 2));
        return r ? (t.S = +r[0], n + r[0].length) : -1;
      }
      function Kl(t, e, n) {
        ve.lastIndex = 0;
        var r = ve.exec(e.slice(n, n + 3));
        return r ? (t.L = +r[0], n + r[0].length) : -1;
      }
      function tu(t) {
        var e = t.getTimezoneOffset(), n = e > 0 ? "-" : "+", r = W(e) / 60 | 0, i = W(e) % 60;
        return n + qe(r, "0", 2) + qe(i, "0", 2);
      }
      function eu(t, e, n) {
        ga.lastIndex = 0;
        var r = ga.exec(e.slice(n, n + 1));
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
          ya(t, this.t, Jr), ya(Jr.s, this.s, this), this.s ? this.t += Jr.t : this.s = Jr.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var Jr = new to();
      function ya(t, e, n) {
        var r = n.s = t + e, i = r - t, o = r - i;
        n.t = t - o + (e - i);
      }
      u.geo.stream = function(t, e) {
        t && wa.hasOwnProperty(t.type) ? wa[t.type](t, e) : Kr(t, e);
      };
      function Kr(t, e) {
        t && ba.hasOwnProperty(t.type) && ba[t.type](t, e);
      }
      var wa = {
        Feature: function(t, e) {
          Kr(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var n = t.features, r = -1, i = n.length; ++r < i; ) Kr(n[r].geometry, e);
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
          eo(t.coordinates, e, 0);
        },
        MultiLineString: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) eo(n[r], e, 0);
        },
        Polygon: function(t, e) {
          xa(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var n = t.coordinates, r = -1, i = n.length; ++r < i; ) xa(n[r], e);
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
      function xa(t, e) {
        var n = -1, r = t.length;
        for (e.polygonStart(); ++n < r; ) eo(t[n], e, 1);
        e.polygonEnd();
      }
      u.geo.area = function(t) {
        return ti = 0, u.geo.stream(t, Ue), ti;
      };
      var ti, On = new to(), Ue = {
        sphere: function() {
          ti += 4 * At;
        },
        point: dt,
        lineStart: dt,
        lineEnd: dt,
        polygonStart: function() {
          On.reset(), Ue.lineStart = ru;
        },
        polygonEnd: function() {
          var t = 2 * On;
          ti += t < 0 ? 4 * At + t : t, Ue.lineStart = Ue.lineEnd = Ue.point = dt;
        }
      };
      function ru() {
        var t, e, n, r, i;
        Ue.point = function(s, a) {
          Ue.point = o, n = (t = s) * Tt, r = Math.cos(a = (e = a) * Tt / 2 + At / 4), i = Math.sin(a);
        };
        function o(s, a) {
          s *= Tt, a = a * Tt / 2 + At / 4;
          var l = s - n, c = l >= 0 ? 1 : -1, f = c * l, d = Math.cos(a), p = Math.sin(a), _ = i * p, b = r * d + _ * Math.cos(f), g = _ * c * Math.sin(f);
          On.add(Math.atan2(g, b)), n = s, r = d, i = p;
        }
        Ue.lineEnd = function() {
          o(t, e);
        };
      }
      function Pn(t) {
        var e = t[0], n = t[1], r = Math.cos(n);
        return [r * Math.cos(e), r * Math.sin(e), Math.sin(n)];
      }
      function ei(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
      }
      function Zn(t, e) {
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
        return [Math.atan2(t[1], t[0]), Ze(t[2])];
      }
      function oi(t, e) {
        return W(t[0] - e[0]) < H && W(t[1] - e[1]) < H;
      }
      u.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, n, r, i, o, s, a, l, c, f, d = {
          point: p,
          lineStart: b,
          lineEnd: g,
          polygonStart: function() {
            d.point = m, d.lineStart = v, d.lineEnd = x, l = 0, Ue.polygonStart();
          },
          polygonEnd: function() {
            Ue.polygonEnd(), d.point = p, d.lineStart = b, d.lineEnd = g, On < 0 ? (t = -(n = 180), e = -(r = 90)) : l > H ? r = 90 : l < -H && (e = -90), f[0] = t, f[1] = n;
          }
        };
        function p(A, E) {
          c.push(f = [t = A, n = A]), E < e && (e = E), E > r && (r = E);
        }
        function _(A, E) {
          var S = Pn([A * Tt, E * Tt]);
          if (a) {
            var Y = Zn(a, S), J = [Y[1], -Y[0], 0], Ct = Zn(J, Y);
            ri(Ct), Ct = ii(Ct);
            var ut = A - i, mt = ut > 0 ? 1 : -1, D = Ct[0] * re * mt, Q = W(ut) > 180;
            if (Q ^ (mt * i < D && D < mt * A)) {
              var it = Ct[1] * re;
              it > r && (r = it);
            } else if (D = (D + 360) % 360 - 180, Q ^ (mt * i < D && D < mt * A)) {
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
        function g() {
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
            for (var S = 1, Y = c[0], J, Ct = [Y]; S < E; ++S)
              J = c[S], T(J[0], Y) || T(J[1], Y) ? (y(Y[0], J[1]) > y(Y[0], Y[1]) && (Y[1] = J[1]), y(J[0], Y[1]) > y(Y[0], Y[1]) && (Y[0] = J[0])) : Ct.push(Y = J);
            for (var ut = -1 / 0, mt, E = Ct.length - 1, S = 0, Y = Ct[E], J; S <= E; Y = J, ++S)
              J = Ct[S], (mt = y(Y[1], J[0])) > ut && (ut = mt, t = J[0], n = Y[1]);
          }
          return c = f = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [n, r]];
        };
      })(), u.geo.centroid = function(t) {
        vr = ai = Fn = Ln = mn = yn = wn = ln = Jn = Kn = bn = 0, u.geo.stream(t, tn);
        var e = Jn, n = Kn, r = bn, i = e * e + n * n + r * r;
        return i < Xt && (e = yn, n = wn, r = ln, ai < H && (e = Fn, n = Ln, r = mn), i = e * e + n * n + r * r, i < Xt) ? [NaN, NaN] : [Math.atan2(n, e) * re, Ze(r / Math.sqrt(i)) * re];
      };
      var vr, ai, Fn, Ln, mn, yn, wn, ln, Jn, Kn, bn, tn = {
        sphere: dt,
        point: ro,
        lineStart: Ma,
        lineEnd: ka,
        polygonStart: function() {
          tn.lineStart = iu;
        },
        polygonEnd: function() {
          tn.lineStart = Ma;
        }
      };
      function ro(t, e) {
        t *= Tt;
        var n = Math.cos(e *= Tt);
        yr(n * Math.cos(t), n * Math.sin(t), Math.sin(e));
      }
      function yr(t, e, n) {
        ++vr, Fn += (t - Fn) / vr, Ln += (e - Ln) / vr, mn += (n - mn) / vr;
      }
      function Ma() {
        var t, e, n;
        tn.point = function(i, o) {
          i *= Tt;
          var s = Math.cos(o *= Tt);
          t = s * Math.cos(i), e = s * Math.sin(i), n = Math.sin(o), tn.point = r, yr(t, e, n);
        };
        function r(i, o) {
          i *= Tt;
          var s = Math.cos(o *= Tt), a = s * Math.cos(i), l = s * Math.sin(i), c = Math.sin(o), f = Math.atan2(Math.sqrt((f = e * c - n * l) * f + (f = n * a - t * c) * f + (f = t * l - e * a) * f), t * a + e * l + n * c);
          ai += f, yn += f * (t + (t = a)), wn += f * (e + (e = l)), ln += f * (n + (n = c)), yr(t, e, n);
        }
      }
      function ka() {
        tn.point = ro;
      }
      function iu() {
        var t, e, n, r, i;
        tn.point = function(s, a) {
          t = s, e = a, tn.point = o, s *= Tt;
          var l = Math.cos(a *= Tt);
          n = l * Math.cos(s), r = l * Math.sin(s), i = Math.sin(a), yr(n, r, i);
        }, tn.lineEnd = function() {
          o(t, e), tn.lineEnd = ka, tn.point = ro;
        };
        function o(s, a) {
          s *= Tt;
          var l = Math.cos(a *= Tt), c = l * Math.cos(s), f = l * Math.sin(s), d = Math.sin(a), p = r * d - i * f, _ = i * c - n * d, b = n * f - r * c, g = Math.sqrt(p * p + _ * _ + b * b), m = n * c + r * f + i * d, v = g && -An(m) / g, x = Math.atan2(g, m);
          Jn += v * p, Kn += v * _, bn += v * b, ai += x, yn += x * (n + (n = c)), wn += x * (r + (r = f)), ln += x * (i + (i = d)), yr(n, r, i);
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
      function wr() {
        return !0;
      }
      function Ca(t, e, n, r, i) {
        var o = [], s = [];
        if (t.forEach(function(g) {
          if (!((m = g.length - 1) <= 0)) {
            var m, v = g[0], x = g[m];
            if (oi(v, x)) {
              i.lineStart();
              for (var y = 0; y < m; ++y) i.point((v = g[y])[0], v[1]);
              i.lineEnd();
              return;
            }
            var w = new si(v, g, null, !0), T = new si(v, null, w, !1);
            w.o = T, o.push(w), s.push(T), w = new si(x, g, null, !1), T = new si(x, null, w, !0), w.o = T, o.push(w), s.push(T);
          }
        }), s.sort(e), $a(o), $a(s), !!o.length) {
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
      function $a(t) {
        if (e = t.length) {
          for (var e, n = 0, r = t[0], i; ++n < e; )
            r.n = i = t[n], i.p = r, r = i;
          r.n = i = t[0], i.p = r;
        }
      }
      function si(t, e, n, r) {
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
              var A = cu(a, v);
              _.length ? (m || (o.polygonStart(), m = !0), Ca(_, au, A, n, o)) : A && (m || (o.polygonStart(), m = !0), o.lineStart(), n(null, null, 1, o), o.lineEnd()), m && (o.polygonEnd(), m = !1), _ = v = null;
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
          var _, b = za(), g = e(b), m = !1, v, x;
          function y(A, E) {
            x.push([A, E]);
            var S = i(A, E);
            g.point(S[0], S[1]);
          }
          function w() {
            g.lineStart(), x = [];
          }
          function T() {
            y(x[0][0], x[0][1]), g.lineEnd();
            var A = g.clean(), E = b.buffer(), S, Y = E.length;
            if (x.pop(), v.push(x), x = null, !!Y) {
              if (A & 1) {
                S = E[0];
                var Y = S.length - 1, J = -1, Ct;
                if (Y > 0) {
                  for (m || (o.polygonStart(), m = !0), o.lineStart(); ++J < Y; ) o.point((Ct = S[J])[0], Ct[1]);
                  o.lineEnd();
                }
                return;
              }
              Y > 1 && A & 2 && E.push(E.pop().concat(E.shift())), _.push(E.filter(ou));
            }
          }
          return l;
        };
      }
      function ou(t) {
        return t.length > 1;
      }
      function za() {
        var t = [], e;
        return {
          lineStart: function() {
            t.push(e = []);
          },
          point: function(n, r) {
            e.push([n, r]);
          },
          lineEnd: dt,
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
        return ((t = t.x)[0] < 0 ? t[1] - ae - H : ae - t[1]) - ((e = e.x)[0] < 0 ? e[1] - ae - H : ae - e[1]);
      }
      var Aa = Ea(wr, su, uu, [-At, -At / 2]);
      function su(t) {
        var e = NaN, n = NaN, r = NaN, i;
        return {
          lineStart: function() {
            t.lineStart(), i = 1;
          },
          point: function(o, s) {
            var a = o > 0 ? At : -At, l = W(o - e);
            W(l - At) < H ? (t.point(e, n = (n + s) / 2 > 0 ? ae : -ae), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), t.point(o, n), i = 0) : r !== a && l >= At && (W(e - r) < H && (e -= r * H), W(o - a) < H && (o -= a * H), n = lu(e, n, o, s), t.point(r, n), t.lineEnd(), t.lineStart(), t.point(a, n), i = 0), t.point(e = o, n = s), r = a;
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
        return W(s) > H ? Math.atan((Math.sin(e) * (o = Math.cos(r)) * Math.sin(n) - Math.sin(r) * (i = Math.cos(e)) * Math.sin(t)) / (i * o * s)) : (e + r) / 2;
      }
      function uu(t, e, n, r) {
        var i;
        if (t == null)
          i = n * ae, r.point(-At, i), r.point(0, i), r.point(At, i), r.point(At, 0), r.point(At, -i), r.point(0, -i), r.point(-At, -i), r.point(-At, 0), r.point(-At, i);
        else if (W(t[0] - e[0]) > H) {
          var o = t[0] < e[0] ? At : -At;
          i = n * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
        } else
          r.point(e[0], e[1]);
      }
      function cu(t, e) {
        var n = t[0], r = t[1], i = [Math.sin(n), -Math.cos(n), 0], o = 0, s = 0;
        On.reset();
        for (var a = 0, l = e.length; a < l; ++a) {
          var c = e[a], f = c.length;
          if (f)
            for (var d = c[0], p = d[0], _ = d[1] / 2 + At / 4, b = Math.sin(_), g = Math.cos(_), m = 1; ; ) {
              m === f && (m = 0), t = c[m];
              var v = t[0], x = t[1] / 2 + At / 4, y = Math.sin(x), w = Math.cos(x), T = v - p, A = T >= 0 ? 1 : -1, E = A * T, S = E > At, Y = b * y;
              if (On.add(Math.atan2(Y * A * Math.sin(E), g * w + Y * Math.cos(E))), o += S ? T + A * oe : T, S ^ p >= n ^ v >= n) {
                var J = Zn(Pn(d), Pn(t));
                ri(J);
                var Ct = Zn(i, J);
                ri(Ct);
                var ut = (S ^ T >= 0 ? -1 : 1) * Ze(Ct[2]);
                (r > ut || r === ut && (J[0] || J[1])) && (s += S ^ T >= 0 ? 1 : -1);
              }
              if (!m++) break;
              p = v, b = y, g = w, d = t;
            }
        }
        return (o < -H || o < H && On < -H) ^ s & 1;
      }
      function fu(t) {
        var e = Math.cos(t), n = e > 0, r = W(e) > H, i = uo(t, 6 * Tt);
        return Ea(o, s, i, n ? [0, -t] : [-At, t - At]);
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
              var v = [g, m], x, y = o(g, m), w = n ? y ? 0 : l(g, m) : y ? l(g + (g < 0 ? At : -At), m) : 0;
              if (!f && (_ = p = y) && c.lineStart(), y !== p && (x = a(f, v), (oi(f, x) || oi(v, x)) && (v[0] += H, v[1] += H, y = o(v[0], v[1]))), y !== p)
                b = 0, y ? (c.lineStart(), x = a(v, f), c.point(x[0], x[1])) : (x = a(f, v), c.point(x[0], x[1]), c.lineEnd()), f = x;
              else if (r && f && n ^ y) {
                var T;
                !(w & d) && (T = a(v, f, !0)) && (b = 0, n ? (c.lineStart(), c.point(T[0][0], T[0][1]), c.point(T[1][0], T[1][1]), c.lineEnd()) : (c.point(T[1][0], T[1][1]), c.lineEnd(), c.lineStart(), c.point(T[0][0], T[0][1])));
              }
              y && (!f || !oi(f, v)) && c.point(v[0], v[1]), f = v, p = y, d = w;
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
          var p = Pn(c), _ = Pn(f), b = [1, 0, 0], g = Zn(p, _), m = ei(g, g), v = g[0], x = m - v * v;
          if (!x) return !d && c;
          var y = e * m / x, w = -e * v / x, T = Zn(b, g), A = ni(b, y), E = ni(g, w);
          no(A, E);
          var S = T, Y = ei(A, S), J = ei(S, S), Ct = Y * Y - J * (ei(A, A) - 1);
          if (!(Ct < 0)) {
            var ut = Math.sqrt(Ct), mt = ni(S, (-Y - ut) / J);
            if (no(mt, A), mt = ii(mt), !d) return mt;
            var D = c[0], Q = f[0], it = c[1], B = f[1], et;
            Q < D && (et = D, D = Q, Q = et);
            var Pt = Q - D, Zt = W(Pt - At) < H, ne = Zt || Pt < H;
            if (!Zt && B < it && (et = it, it = B, B = et), ne ? Zt ? it + B > 0 ^ mt[1] < (W(mt[0] - D) < H ? it : B) : it <= mt[1] && mt[1] <= B : Pt > At ^ (D <= mt[0] && mt[0] <= Q)) {
              var se = ni(S, (-Y + ut) / J);
              return no(se, A), [mt, ii(se)];
            }
          }
        }
        function l(c, f) {
          var d = n ? t : At - t, p = 0;
          return c < -d ? p |= 1 : c > d && (p |= 2), f < -d ? p |= 4 : f > d && (p |= 8), p;
        }
      }
      function Na(t, e, n, r) {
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
            return arguments.length ? (o = Ta(t = +a[0][0], e = +a[0][1], n = +a[1][0], r = +a[1][1]), i && (i.valid = !1, i = null), s) : [[t, e], [n, r]];
          }
        };
        return s.extent([[0, 0], [960, 500]]);
      };
      function Ta(t, e, n, r) {
        return function(a) {
          var l = a, c = za(), f = Na(t, e, n, r), d, p, _, b = {
            point: x,
            lineStart: Ct,
            lineEnd: ut,
            polygonStart: function() {
              a = c, d = [], p = [], J = !0;
            },
            polygonEnd: function() {
              a = l, d = u.merge(d);
              var D = g([t, r]), Q = J && D, it = d.length;
              (Q || it) && (a.polygonStart(), Q && (a.lineStart(), m(null, null, 1, a), a.lineEnd()), it && Ca(d, o, D, m, a), a.polygonEnd()), d = p = _ = null;
            }
          };
          function g(D) {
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
          var y, w, T, A, E, S, Y, J;
          function Ct() {
            b.point = mt, p && p.push(_ = []), Y = !0, S = !1, A = E = NaN;
          }
          function ut() {
            d && (mt(y, w), T && S && c.rejoin(), d.push(c.buffer())), b.point = x, S && a.lineEnd();
          }
          function mt(D, Q) {
            D = Math.max(-li, Math.min(li, D)), Q = Math.max(-li, Math.min(li, Q));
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
              f(B) ? (S || (a.lineStart(), a.point(B.a.x, B.a.y)), a.point(B.b.x, B.b.y), it || a.lineEnd(), J = !1) : it && (a.lineStart(), a.point(D, Q), J = !1);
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
      function io(t) {
        var e = 0, n = At / 3, r = so(t), i = r(e, n);
        return i.parallels = function(o) {
          return arguments.length ? r(e = o[0] * At / 180, n = o[1] * At / 180) : [e / At * 180, n / At * 180];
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
          return [Math.atan2(a, c) / r, Ze((i - (a * a + c * c) * r * r) / (2 * r))];
        }, s;
      }
      (u.geo.conicEqualArea = function() {
        return io(Ra);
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
      var oo, ao, xn = {
        point: dt,
        lineStart: dt,
        lineEnd: dt,
        polygonStart: function() {
          ao = 0, xn.lineStart = du;
        },
        polygonEnd: function() {
          xn.lineStart = xn.lineEnd = xn.point = dt, oo += W(ao / 2);
        }
      };
      function du() {
        var t, e, n, r;
        xn.point = function(o, s) {
          xn.point = i, t = n = o, e = r = s;
        };
        function i(o, s) {
          ao += r * o - n * s, n = o, r = s;
        }
        xn.lineEnd = function() {
          i(t, e);
        };
      }
      var ui, ci, fi, di, pu = {
        point: hu,
        lineStart: dt,
        lineEnd: dt,
        polygonStart: dt,
        polygonEnd: dt
      };
      function hu(t, e) {
        t < ui && (ui = t), t > fi && (fi = t), e < ci && (ci = e), e > di && (di = e);
      }
      function gu() {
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
      var en = {
        point: qn,
        lineStart: Pa,
        lineEnd: Fa,
        polygonStart: function() {
          en.lineStart = mu;
        },
        polygonEnd: function() {
          en.point = qn, en.lineStart = Pa, en.lineEnd = Fa;
        }
      };
      function qn(t, e) {
        Fn += t, Ln += e, ++mn;
      }
      function Pa() {
        var t, e;
        en.point = function(r, i) {
          en.point = n, qn(t = r, e = i);
        };
        function n(r, i) {
          var o = r - t, s = i - e, a = Math.sqrt(o * o + s * s);
          yn += a * (t + r) / 2, wn += a * (e + i) / 2, ln += a, qn(t = r, e = i);
        }
      }
      function Fa() {
        en.point = qn;
      }
      function mu() {
        var t, e, n, r;
        en.point = function(o, s) {
          en.point = i, qn(t = n = o, e = r = s);
        };
        function i(o, s) {
          var a = o - n, l = s - r, c = Math.sqrt(a * a + l * l);
          yn += c * (n + o) / 2, wn += c * (r + s) / 2, ln += c, c = r * o - n * s, Jn += c * (n + o), Kn += c * (r + s), bn += c * 3, qn(n = o, r = s);
        }
        en.lineEnd = function() {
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
          result: dt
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
      function La(t) {
        var e = 0.5, n = Math.cos(30 * Tt), r = 16;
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
            point: A,
            lineStart: E,
            lineEnd: Y,
            polygonStart: function() {
              l.polygonStart(), T.lineStart = J;
            },
            polygonEnd: function() {
              l.polygonEnd(), T.lineStart = E;
            }
          };
          function A(mt, D) {
            mt = t(mt, D), l.point(mt[0], mt[1]);
          }
          function E() {
            m = NaN, T.point = S, l.lineStart();
          }
          function S(mt, D) {
            var Q = Pn([mt, D]), it = t(mt, D);
            a(m, v, g, x, y, w, m = it[0], v = it[1], g = mt, x = Q[0], y = Q[1], w = Q[2], r, l), l.point(m, v);
          }
          function Y() {
            T.point = A, l.lineEnd();
          }
          function J() {
            E(), T.point = Ct, T.lineEnd = ut;
          }
          function Ct(mt, D) {
            S(c = mt, D), f = m, d = v, p = x, _ = y, b = w, T.point = S;
          }
          function ut() {
            a(m, v, g, x, y, w, f, d, c, p, _, b, r, l), T.lineEnd = Y, Y();
          }
          return T;
        }
        function a(l, c, f, d, p, _, b, g, m, v, x, y, w, T) {
          var A = b - l, E = g - c, S = A * A + E * E;
          if (S > 4 * e && w--) {
            var Y = d + v, J = p + x, Ct = _ + y, ut = Math.sqrt(Y * Y + J * J + Ct * Ct), mt = Math.asin(Ct /= ut), D = W(W(Ct) - 1) < H || W(f - m) < H ? (f + m) / 2 : Math.atan2(J, Y), Q = t(D, mt), it = Q[0], B = Q[1], et = it - l, Pt = B - c, Zt = E * et - A * Pt;
            (Zt * Zt / S > e || W((A * et + E * Pt) / S - 0.5) > 0.3 || d * v + p * x + _ * y < n) && (a(l, c, f, d, p, _, it, B, D, Y /= ut, J /= ut, Ct, w, T), T.point(it, B), a(it, B, D, Y, J, Ct, b, g, m, v, x, y, w, T));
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
          return oo = 0, u.geo.stream(l, r(xn)), oo;
        }, s.centroid = function(l) {
          return Fn = Ln = mn = yn = wn = ln = Jn = Kn = bn = 0, u.geo.stream(l, r(en)), bn ? [Jn / bn, Kn / bn] : ln ? [yn / ln, wn / ln] : mn ? [Fn / mn, Ln / mn] : [NaN, NaN];
        }, s.bounds = function(l) {
          return fi = di = -(ui = ci = 1 / 0), u.geo.stream(l, r(pu)), [[ui, ci], [fi, di]];
        }, s.projection = function(l) {
          return arguments.length ? (r = (e = l) ? l.stream || vu(l) : $t, a()) : e;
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
      function vu(t) {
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
      u.geo.projection = Mn, u.geo.projectionMutator = so;
      function Mn(t) {
        return so(function() {
          return t;
        })();
      }
      function so(t) {
        var e, n, r, i = La(function(S, Y) {
          return S = e(S, Y), [S[0] * o + _, b - S[1] * o];
        }), o = 150, s = 480, a = 250, l = 0, c = 0, f = 0, d = 0, p = 0, _, b, g = Aa, m = $t, v = null, x = null, y;
        function w(S) {
          return S = r(S[0] * Tt, S[1] * Tt), [S[0] * o + _, b - S[1] * o];
        }
        function T(S) {
          return S = r.invert((S[0] - _) / o, (b - S[1]) / o), S && [S[0] * re, S[1] * re];
        }
        w.stream = function(S) {
          return y && (y.valid = !1), y = Ba(g(n, i(m(S)))), y.valid = !0, y;
        }, w.clipAngle = function(S) {
          return arguments.length ? (g = S == null ? (v = S, Aa) : fu((v = +S) * Tt), E()) : v;
        }, w.clipExtent = function(S) {
          return arguments.length ? (x = S, m = S ? Ta(S[0][0], S[0][1], S[1][0], S[1][1]) : $t, E()) : x;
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
          r = Sa(n = lo(f, d, p), e);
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
      function Ba(t) {
        return Da(t, function(e, n) {
          t.point(e * Tt, n * Tt);
        });
      }
      function br(t, e) {
        return [t, e];
      }
      (u.geo.equirectangular = function() {
        return Mn(br);
      }).raw = br.invert = br, u.geo.rotation = function(t) {
        t = lo(t[0] % 360 * Tt, t[1] * Tt, t.length > 2 ? t[2] * Tt : 0);
        function e(n) {
          return n = t(n[0] * Tt, n[1] * Tt), n[0] *= re, n[1] *= re, n;
        }
        return e.invert = function(n) {
          return n = t.invert(n[0] * Tt, n[1] * Tt), n[0] *= re, n[1] *= re, n;
        }, e;
      };
      function Ia(t, e) {
        return [t > At ? t - oe : t < -At ? t + oe : t, e];
      }
      Ia.invert = br;
      function lo(t, e, n) {
        return t ? e || n ? Sa(Ha(t), Ua(e, n)) : Ha(t) : e || n ? Ua(e, n) : Ia;
      }
      function ja(t) {
        return function(e, n) {
          return e += t, [e > At ? e - oe : e < -At ? e + oe : e, n];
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
          i != null ? (i = Ga(n, i), o = Ga(n, o), (s > 0 ? i < o : i > o) && (i += s * oe)) : (i = t + s * oe, o = t - 0.5 * l);
          for (var c, f = i; s > 0 ? f > o : f < o; f -= l)
            a.point((c = ii([n, -r * Math.cos(f), -r * Math.sin(f)]))[0], c[1]);
        };
      }
      function Ga(t, e) {
        var n = Pn(e);
        n[0] -= t, ri(n);
        var r = An(-n[1]);
        return ((-n[2] < 0 ? -r : r) + 2 * Math.PI - H) % (2 * Math.PI);
      }
      u.geo.distance = function(t, e) {
        var n = (e[0] - t[0]) * Tt, r = t[1] * Tt, i = e[1] * Tt, o = Math.sin(n), s = Math.cos(n), a = Math.sin(r), l = Math.cos(r), c = Math.sin(i), f = Math.cos(i), d;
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
          return arguments.length ? (m = +y, p = Ya(o, i, 90), _ = Wa(e, t, m), b = Ya(a, s, 90), g = Wa(r, n, m), v) : m;
        }, v.majorExtent([[-180, -90 + H], [180, 90 - H]]).minorExtent([[-180, -80 - H], [180, 80 + H]]);
      };
      function Ya(t, e, n) {
        var r = u.range(t, e - H, n).concat(e);
        return function(i) {
          return r.map(function(o) {
            return [i, o];
          });
        };
      }
      function Wa(t, e, n) {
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
        return yu(t[0] * Tt, t[1] * Tt, e[0] * Tt, e[1] * Tt);
      };
      function yu(t, e, n, r) {
        var i = Math.cos(e), o = Math.sin(e), s = Math.cos(r), a = Math.sin(r), l = i * Math.cos(t), c = i * Math.sin(t), f = s * Math.cos(n), d = s * Math.sin(n), p = 2 * Math.asin(Math.sqrt(an(r - e) + i * s * an(n - t))), _ = 1 / Math.sin(p), b = p ? function(g) {
          var m = Math.sin(g *= p) * _, v = Math.sin(p - g) * _, x = v * l + m * f, y = v * c + m * d, w = v * o + m * a;
          return [Math.atan2(y, x) * re, Math.atan2(w, Math.sqrt(x * x + y * y)) * re];
        } : function() {
          return [t * re, e * re];
        };
        return b.distance = p, b;
      }
      u.geo.length = function(t) {
        return po = 0, u.geo.stream(t, tr), po;
      };
      var po, tr = {
        sphere: dt,
        point: dt,
        lineStart: wu,
        lineEnd: dt,
        polygonStart: dt,
        polygonEnd: dt
      };
      function wu() {
        var t, e, n;
        tr.point = function(i, o) {
          t = i * Tt, e = Math.sin(o *= Tt), n = Math.cos(o), tr.point = r;
        }, tr.lineEnd = function() {
          tr.point = tr.lineEnd = dt;
        };
        function r(i, o) {
          var s = Math.sin(o *= Tt), a = Math.cos(o), l = W((i *= Tt) - t), c = Math.cos(l);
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
      var Va = xr(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (u.geo.azimuthalEqualArea = function() {
        return Mn(Va);
      }).raw = Va;
      var Qa = xr(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, $t);
      (u.geo.azimuthalEquidistant = function() {
        return Mn(Qa);
      }).raw = Qa;
      function Xa(t, e) {
        var n = Math.cos(t), r = function(a) {
          return Math.tan(At / 4 + a / 2);
        }, i = t === e ? Math.sin(t) : Math.log(n / Math.cos(e)) / Math.log(r(e) / r(t)), o = n * Math.pow(r(t), i) / i;
        if (!i) return pi;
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
        return io(Xa);
      }).raw = Xa;
      function Za(t, e) {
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
        return io(Za);
      }).raw = Za;
      var Ja = xr(function(t) {
        return 1 / t;
      }, Math.atan);
      (u.geo.gnomonic = function() {
        return Mn(Ja);
      }).raw = Ja;
      function pi(t, e) {
        return [t, Math.log(Math.tan(At / 4 + e / 2))];
      }
      pi.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - ae];
      };
      function Ka(t) {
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
        return Ka(pi);
      }).raw = pi;
      var ts = xr(function() {
        return 1;
      }, Math.asin);
      (u.geo.orthographic = function() {
        return Mn(ts);
      }).raw = ts;
      var es = xr(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (u.geo.stereographic = function() {
        return Mn(es);
      }).raw = es;
      function ho(t, e) {
        return [Math.log(Math.tan(At / 4 + e / 2)), -t];
      }
      ho.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - ae];
      }, (u.geo.transverseMercator = function() {
        var t = Ka(ho), e = t.center, n = t.rotate;
        return t.center = function(r) {
          return r ? e([-r[1], r[0]]) : (r = e(), [r[1], -r[0]]);
        }, t.rotate = function(r) {
          return r ? n([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = n(), [r[0], r[1], r[2] - 90]);
        }, n([0, 0, 90]);
      }).raw = ho, u.geom = {};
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
          for (c.sort(bu), a = 0; a < l; a++) f.push([c[a][0], -c[a][1]]);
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
          for (; r > 1 && vn(t[n[r - 2]], t[n[r - 1]], t[i]) <= 0; ) --r;
          n[r++] = i;
        }
        return n.slice(0, r);
      }
      function bu(t, e) {
        return t[0] - e[0] || t[1] - e[1];
      }
      u.geom.polygon = function(t) {
        return vt(t, hi), t;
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
        for (var e, n = rs(t), r = -1, i = this.length - rs(this), o, s, a = this[i - 1], l, c, f; ++r < i; ) {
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
      function rs(t) {
        var e = t[0], n = t[t.length - 1];
        return !(e[0] - n[0] || e[1] - n[1]);
      }
      var nr, Dn, rr, is = [], _o, kr, os = [];
      function xu() {
        _i(this), this.edge = this.site = this.circle = null;
      }
      function as(t) {
        var e = is.pop() || new xu();
        return e.site = t, e;
      }
      function vo(t) {
        or(t), rr.remove(t), is.push(t), _i(t);
      }
      function Mu(t) {
        var e = t.circle, n = e.x, r = e.cy, i = {
          x: n,
          y: r
        }, o = t.P, s = t.N, a = [t];
        vo(t);
        for (var l = o; l.circle && W(n - l.circle.x) < H && W(r - l.circle.cy) < H; )
          o = l.P, a.unshift(l), vo(l), l = o;
        a.unshift(l), or(l);
        for (var c = s; c.circle && W(n - c.circle.x) < H && W(r - c.circle.cy) < H; )
          s = c.N, a.push(c), vo(c), c = s;
        a.push(c), or(c);
        var f = a.length, d;
        for (d = 1; d < f; ++d)
          c = a[d], l = a[d - 1], gi(c.edge, l.site, c.site, i);
        l = a[0], c = a[f - 1], c.edge = Sr(l.site, c.site, null, i), ir(l), ir(c);
      }
      function ku(t) {
        for (var e = t.x, n = t.y, r, i, o, s, a = rr._; a; )
          if (o = ss(a, n) - e, o > H) a = a.L;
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
        var l = as(t);
        if (rr.insert(r, l), !(!r && !i)) {
          if (r === i) {
            or(r), i = as(r.site), rr.insert(l, i), l.edge = i.edge = Sr(r.site, l.site), ir(r), ir(i);
            return;
          }
          if (!i) {
            l.edge = Sr(r.site, l.site);
            return;
          }
          or(r), or(i);
          var c = r.site, f = c.x, d = c.y, p = t.x - f, _ = t.y - d, b = i.site, g = b.x - f, m = b.y - d, v = 2 * (p * m - _ * g), x = p * p + _ * _, y = g * g + m * m, w = {
            x: (m * x - _ * y) / v + f,
            y: (p * y - g * x) / v + d
          };
          gi(i.edge, c, b, w), l.edge = Sr(c, t, null, w), i.edge = Sr(t, b, null, w), ir(r), ir(i);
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
      function Su(t, e) {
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
      function Cu(t) {
        for (var e = t[0][0], n = t[1][0], r = t[0][1], i = t[1][1], o, s, a, l, c = Dn, f = c.length, d, p, _, b, g, m; f--; )
          if (d = c[f], !(!d || !d.prepare()))
            for (_ = d.edges, b = _.length, p = 0; p < b; )
              m = _[p].end(), a = m.x, l = m.y, g = _[++p % b].start(), o = g.x, s = g.y, (W(a - o) > H || W(l - s) > H) && (_.splice(p, 0, new mi(Au(d.site, m, W(a - e) < H && i - l > H ? {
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
      function us(t, e) {
        return e.angle - t.angle;
      }
      function $u() {
        _i(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function ir(t) {
        var e = t.P, n = t.N;
        if (!(!e || !n)) {
          var r = e.site, i = t.site, o = n.site;
          if (r !== o) {
            var s = i.x, a = i.y, l = r.x - s, c = r.y - a, f = o.x - s, m = o.y - a, d = 2 * (l * m - c * f);
            if (!(d >= -Xt)) {
              var p = l * l + c * c, _ = f * f + m * m, b = (m * p - c * _) / d, g = (l * _ - f * p) / d, m = g + a, v = os.pop() || new $u();
              v.arc = t, v.site = i, v.x = b + s, v.y = m + Math.sqrt(b * b + g * g), v.cy = m, t.circle = v;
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
              kr.insert(x, v), x || (_o = v);
            }
          }
        }
      }
      function or(t) {
        var e = t.circle;
        e && (e.P || (_o = e.N), kr.remove(e), os.push(e), _i(e), t.circle = null);
      }
      function Eu(t) {
        for (var e = nr, n = Na(t[0][0], t[0][1], t[1][0], t[1][1]), r = e.length, i; r--; )
          i = e[r], (!zu(i, t) || !n(i) || W(i.a.x - i.b.x) < H && W(i.a.y - i.b.y) < H) && (i.a = i.b = null, e.splice(r, 1));
      }
      function zu(t, e) {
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
      function Sr(t, e, n, r) {
        var i = new cs(t, e);
        return nr.push(i), n && gi(i, t, e, n), r && gi(i, e, t, r), Dn[t.i].edges.push(new mi(i, t, e)), Dn[e.i].edges.push(new mi(i, e, t)), i;
      }
      function Au(t, e, n) {
        var r = new cs(t, null);
        return r.a = e, r.b = n, nr.push(r), r;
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
      function yo() {
        this._ = null;
      }
      function _i(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      yo.prototype = {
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
            r = n.U, n === r.L ? (i = r.R, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.R && (Cr(this, n), t = n, n = t.U), n.C = !1, r.C = !0, $r(this, r))) : (i = r.L, i && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.L && ($r(this, n), t = n, n = t.U), n.C = !1, r.C = !0, Cr(this, r))), n = t.U;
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
      function fs(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function wo(t, e) {
        var n = t.sort(Nu).pop(), r, i, o;
        for (nr = [], Dn = new Array(t.length), rr = new yo(), kr = new yo(); ; )
          if (o = _o, n && (!o || n.y < o.y || n.y === o.y && n.x < o.x))
            (n.x !== r || n.y !== i) && (Dn[n.i] = new ls(n), ku(n), r = n.x, i = n.y), n = t.pop();
          else if (o)
            Mu(o.arc);
          else
            break;
        e && (Eu(e), Cu(e));
        var s = {
          cells: Dn,
          edges: nr
        };
        return rr = kr = nr = Dn = null, s;
      }
      function Nu(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      u.geom.voronoi = function(t) {
        var e = er, n = Mr, r = e, i = n, o = vi;
        if (t) return s(t);
        function s(l) {
          var c = new Array(l.length), f = o[0][0], d = o[0][1], p = o[1][0], _ = o[1][1];
          return wo(a(l), o).cells.forEach(function(b, g) {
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
            for (var p = f.site, _ = f.edges.sort(us), b = -1, g = _.length, m, v = _[g - 1].edge, x = v.l === p ? v.r : v.l; ++b < g; )
              m = x, v = _[b].edge, x = v.l === p ? v.r : v.l, d < m.i && d < x.i && Tu(p, m, x) < 0 && c.push([l[d], l[m.i], l[x.i]]);
          }), c;
        }, s.x = function(l) {
          return arguments.length ? (r = fe(e = l), s) : e;
        }, s.y = function(l) {
          return arguments.length ? (i = fe(n = l), s) : n;
        }, s.clipExtent = function(l) {
          return arguments.length ? (o = l ?? vi, s) : o === vi ? null : o;
        }, s.size = function(l) {
          return arguments.length ? s.clipExtent(l && [[0, 0], l]) : o === vi ? null : o && o[1];
        }, s;
      };
      var vi = [[-1e6, -1e6], [1e6, 1e6]];
      function Tu(t, e, n) {
        return (t.x - n.x) * (e.y - t.y) - (t.x - e.x) * (n.y - t.y);
      }
      u.geom.delaunay = function(t) {
        return u.geom.voronoi().triangles(t);
      }, u.geom.quadtree = function(t, e, n, r, i) {
        var o = er, s = Mr, a;
        if (a = arguments.length)
          return o = Ru, s = Ou, a === 3 && (i = n, r = e, n = e = 0), l(t);
        function l(c) {
          var f, d = fe(o), p = fe(s), _, b, g, m, v, x, y, w;
          if (e != null)
            v = e, x = n, y = r, w = i;
          else if (y = w = -(v = x = 1 / 0), _ = [], b = [], m = c.length, a) for (g = 0; g < m; ++g)
            f = c[g], f.x < v && (v = f.x), f.y < x && (x = f.y), f.x > y && (y = f.x), f.y > w && (w = f.y), _.push(f.x), b.push(f.y);
          else for (g = 0; g < m; ++g) {
            var T = +d(f = c[g], g), A = +p(f, g);
            T < v && (v = T), A < x && (x = A), T > y && (y = T), A > w && (w = A), _.push(T), b.push(A);
          }
          var E = y - v, S = w - x;
          E > S ? w = x + E : y = v + S;
          function Y(ut, mt, D, Q, it, B, et, Pt) {
            if (!(isNaN(D) || isNaN(Q)))
              if (ut.leaf) {
                var Zt = ut.x, ne = ut.y;
                if (Zt != null)
                  if (W(Zt - D) + W(ne - Q) < 0.01)
                    J(ut, mt, D, Q, it, B, et, Pt);
                  else {
                    var se = ut.point;
                    ut.x = ut.y = ut.point = null, J(ut, se, Zt, ne, it, B, et, Pt), J(ut, mt, D, Q, it, B, et, Pt);
                  }
                else
                  ut.x = D, ut.y = Q, ut.point = mt;
              } else
                J(ut, mt, D, Q, it, B, et, Pt);
          }
          function J(ut, mt, D, Q, it, B, et, Pt) {
            var Zt = (it + et) * 0.5, ne = (B + Pt) * 0.5, se = D >= Zt, de = Q >= ne, Oe = de << 1 | se;
            ut.leaf = !1, ut = ut.nodes[Oe] || (ut.nodes[Oe] = ds()), se ? it = Zt : et = Zt, de ? B = ne : Pt = ne, Y(ut, mt, D, Q, it, B, et, Pt);
          }
          var Ct = ds();
          if (Ct.add = function(ut) {
            Y(Ct, ut, +d(ut, ++g), +p(ut, g), v, x, y, w);
          }, Ct.visit = function(ut) {
            Er(ut, Ct, v, x, y, w);
          }, Ct.find = function(ut) {
            return Pu(Ct, ut[0], ut[1], v, x, y, w);
          }, g = -1, e == null) {
            for (; ++g < m; )
              Y(Ct, c[g], _[g], b[g], v, x, y, w);
            --g;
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
      function Ru(t) {
        return t.x;
      }
      function Ou(t) {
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
      function Er(t, e, n, r, i, o) {
        if (!t(e, n, r, i, o)) {
          var s = (n + i) * 0.5, a = (r + o) * 0.5, l = e.nodes;
          l[0] && Er(t, l[0], n, r, s, a), l[1] && Er(t, l[1], s, r, i, a), l[2] && Er(t, l[2], n, a, s, o), l[3] && Er(t, l[3], s, a, i, o);
        }
      }
      function Pu(t, e, n, r, i, o, s) {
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
            for (var w = f.nodes, T = (d + _) * 0.5, A = (p + b) * 0.5, E = e >= T, S = n >= A, Y = S << 1 | E, J = Y + 4; Y < J; ++Y)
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
      u.interpolateRgb = bo;
      function bo(t, e) {
        t = u.rgb(t), e = u.rgb(e);
        var n = t.r, r = t.g, i = t.b, o = e.r - n, s = e.g - r, a = e.b - i;
        return function(l) {
          return "#" + Xn(Math.round(n + o * l)) + Xn(Math.round(r + s * l)) + Xn(Math.round(i + a * l));
        };
      }
      u.interpolateObject = ps;
      function ps(t, e) {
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
      u.interpolateString = hs;
      function hs(t, e) {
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
      u.interpolate = Bn;
      function Bn(t, e) {
        for (var n = u.interpolators.length, r; --n >= 0 && !(r = u.interpolators[n](t, e)); ) ;
        return r;
      }
      u.interpolators = [function(t, e) {
        var n = typeof e;
        return (n === "string" ? jr.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? bo : hs : e instanceof sn ? bo : Array.isArray(e) ? yi : n === "object" && isNaN(e) ? ps : _n)(t, e);
      }], u.interpolateArray = yi;
      function yi(t, e) {
        var n = [], r = [], i = t.length, o = e.length, s = Math.min(t.length, e.length), a;
        for (a = 0; a < s; ++a) n.push(Bn(t[a], e[a]));
        for (; a < i; ++a) r[a] = t[a];
        for (; a < o; ++a) r[a] = e[a];
        return function(l) {
          for (a = 0; a < s; ++a) r[a] = n[a](l);
          return r;
        };
      }
      var gs = function() {
        return $t;
      }, Fu = u.map({
        linear: gs,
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
        elastic: Yu,
        back: Wu,
        bounce: function() {
          return Vu;
        }
      }), Lu = u.map({
        in: $t,
        out: ms,
        "in-out": _s,
        "out-in": function(t) {
          return _s(ms(t));
        }
      });
      u.ease = function(t) {
        var e = t.indexOf("-"), n = e >= 0 ? t.slice(0, e) : t, r = e >= 0 ? t.slice(e + 1) : "in";
        return n = Fu.get(n) || gs, r = Lu.get(r) || $t, qu(r(n.apply(null, M.call(arguments, 1))));
      };
      function qu(t) {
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
        return 1 - Math.cos(t * ae);
      }
      function Uu(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function Gu(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function Yu(t, e) {
        var n;
        return arguments.length < 2 && (e = 0.45), arguments.length ? n = e / oe * Math.asin(1 / t) : (t = 1, n = e / 4), function(r) {
          return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - n) * oe / e);
        };
      }
      function Wu(t) {
        return t || (t = 1.70158), function(e) {
          return e * e * ((t + 1) * e - t);
        };
      }
      function Vu(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      u.interpolateHcl = Qu;
      function Qu(t, e) {
        t = u.hcl(t), e = u.hcl(e);
        var n = t.h, r = t.c, i = t.l, o = e.h - n, s = e.c - r, a = e.l - i;
        return isNaN(s) && (s = 0, r = isNaN(r) ? e.c : r), isNaN(o) ? (o = 0, n = isNaN(n) ? e.h : n) : o > 180 ? o -= 360 : o < -180 && (o += 360), function(l) {
          return Ui(n + o * l, r + s * l, i + a * l) + "";
        };
      }
      u.interpolateHsl = Xu;
      function Xu(t, e) {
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
        var e = F.createElementNS(u.ns.prefix.svg, "g");
        return (u.transform = function(n) {
          if (n != null) {
            e.setAttribute("transform", n);
            var r = e.transform.baseVal.consolidate();
          }
          return new ys(r ? r.matrix : Ku);
        })(t);
      };
      function ys(t) {
        var e = [t.a, t.b], n = [t.c, t.d], r = bs(e), i = ws(e, n), o = bs(Ju(n, e, -i)) || 0;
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
      u.interpolateTransform = xs;
      function ar(t) {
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
          i: n.push(ar(n) + "rotate(", null, ")") - 2,
          x: _n(t, e)
        })) : e && n.push(ar(n) + "rotate(" + e + ")");
      }
      function nc(t, e, n, r) {
        t !== e ? r.push({
          i: n.push(ar(n) + "skewX(", null, ")") - 2,
          x: _n(t, e)
        }) : e && n.push(ar(n) + "skewX(" + e + ")");
      }
      function rc(t, e, n, r) {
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
      function xs(t, e) {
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
      function Ms(t) {
        for (var e = [], n = t.parent; n != null; )
          e.push(t), t = n, n = n.parent;
        return e.push(t), e;
      }
      function sc(t, e) {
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
          for (s && _.sort(function(Ct, ut) {
            return s(p[Ct], p[ut]);
          }), a && b.forEach(function(Ct, ut) {
            Ct.sort(function(mt, D) {
              return a(r[ut][mt], r[ut][D]);
            });
          }), g = (oe - o * i) / g, m = 0, x = -1; ++x < i; ) {
            for (v = m, y = -1; ++y < i; ) {
              var w = _[x], T = b[w][y], A = r[w][T], E = m, S = m += A * g;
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
              var Y = d[x + "-" + y], J = d[y + "-" + x];
              (Y.value || J.value) && e.push(Y.value < J.value ? {
                source: J,
                target: Y
              } : {
                source: Y,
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
        var t = {}, e = u.dispatch("start", "tick", "end"), n, r = [1, 1], i, o, s = 0.9, a = dc, l = pc, c = -30, f = hc, d = 0.1, p = 0.64, _ = [], b = [], g, m, v;
        function x(w) {
          return function(T, A, E, S) {
            if (T.point !== w) {
              var Y = T.cx - w.x, J = T.cy - w.y, Ct = S - A, ut = Y * Y + J * J;
              if (Ct * Ct / p < ut) {
                if (ut < f) {
                  var mt = T.charge / ut;
                  w.px -= Y * mt, w.py -= J * mt;
                }
                return !0;
              }
              if (T.point && ut && ut < f) {
                var mt = T.pointCharge / ut;
                w.px -= Y * mt, w.py -= J * mt;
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
          var w = _.length, T = b.length, A, E, S, Y, J, Ct, ut, mt, D;
          for (E = 0; E < T; ++E)
            S = b[E], Y = S.source, J = S.target, mt = J.x - Y.x, D = J.y - Y.y, (Ct = mt * mt + D * D) && (Ct = o * m[E] * ((Ct = Math.sqrt(Ct)) - g[E]) / Ct, mt *= Ct, D *= Ct, J.x -= mt * (ut = Y.weight + J.weight ? Y.weight / (Y.weight + J.weight) : 0.5), J.y -= D * ut, Y.x += mt * (ut = 1 - ut), Y.y += D * ut);
          if ((ut = o * d) && (mt = r[0] / 2, D = r[1] / 2, E = -1, ut))
            for (; ++E < w; )
              S = _[E], S.x += (mt - S.x) * ut, S.y += (D - S.y) * ut;
          if (c)
            for (ks(A = u.geom.quadtree(_), o, v), E = -1; ++E < w; )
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
          }), n = Vr(t.tick)), t) : o;
        }, t.start = function() {
          var w, T = _.length, A = b.length, E = r[0], S = r[1], Y, J;
          for (w = 0; w < T; ++w)
            (J = _[w]).index = w, J.weight = 0;
          for (w = 0; w < A; ++w)
            J = b[w], typeof J.source == "number" && (J.source = _[J.source]), typeof J.target == "number" && (J.target = _[J.target]), ++J.source.weight, ++J.target.weight;
          for (w = 0; w < T; ++w)
            J = _[w], isNaN(J.x) && (J.x = Ct("x", E)), isNaN(J.y) && (J.y = Ct("y", S)), isNaN(J.px) && (J.px = J.x), isNaN(J.py) && (J.py = J.y);
          if (g = [], typeof a == "function") for (w = 0; w < A; ++w) g[w] = +a.call(this, b[w], w);
          else for (w = 0; w < A; ++w) g[w] = a;
          if (m = [], typeof l == "function") for (w = 0; w < A; ++w) m[w] = +l.call(this, b[w], w);
          else for (w = 0; w < A; ++w) m[w] = l;
          if (v = [], typeof c == "function") for (w = 0; w < T; ++w) v[w] = +c.call(this, _[w], w);
          else for (w = 0; w < T; ++w) v[w] = c;
          function Ct(ut, mt) {
            if (!Y) {
              for (Y = new Array(T), it = 0; it < T; ++it)
                Y[it] = [];
              for (it = 0; it < A; ++it) {
                var D = b[it];
                Y[D.source.index].push(D.target), Y[D.target.index].push(D.source);
              }
            }
            for (var Q = Y[w], it = -1, B = Q.length, et; ++it < B; ) if (!isNaN(et = Q[it][ut])) return et;
            return Math.random() * mt;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (i || (i = u.behavior.drag().origin($t).on("dragstart.force", lc).on("drag.force", y).on("dragend.force", uc)), !arguments.length) return i;
          this.on("mouseover.force", cc).on("mouseout.force", fc).call(i);
        };
        function y(w) {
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
        return u.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = vc, t;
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
      function gc(t) {
        return t.children;
      }
      function mc(t) {
        return t.value;
      }
      function _c(t, e) {
        return e.value - t.value;
      }
      function vc(t) {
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
        var t = Number, e = Ss, n = 0, r = oe, i = 0;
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
        var t = $t, e = ko, n = So, r = bc, i = yc, o = wc;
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
      function yc(t) {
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
        var t = !0, e = Number, n = Ec, r = $c;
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
          return arguments.length ? (n = fe(o), i) : n;
        }, i.bins = function(o) {
          return arguments.length ? (r = typeof o == "number" ? function(s) {
            return Cs(s, o);
          } : fe(o), i) : r;
        }, i.frequency = function(o) {
          return arguments.length ? (t = !!o, i) : t;
        }, i;
      };
      function $c(t, e) {
        return Cs(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function Cs(t, e) {
        for (var n = -1, r = +t[0], i = (t[1] - r) / e, o = []; ++n <= e; ) o[n] = i * n + r;
        return o;
      }
      function Ec(t) {
        return [u.min(t), u.max(t)];
      }
      u.layout.pack = function() {
        var t = u.layout.hierarchy().sort(zc), e = 0, n = [1, 1], r;
        function i(o, s) {
          var a = t.call(this, o, s), l = a[0], c = n[0], f = n[1], d = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
            return r;
          };
          if (l.x = l.y = 0, un(l, function(_) {
            _.r = +d(_.value);
          }), un(l, zs), e) {
            var p = e * (r ? 1 : Math.max(2 * l.r / c, 2 * l.r / f)) / 2;
            un(l, function(_) {
              _.r += p;
            }), un(l, zs), un(l, function(_) {
              _.r -= p;
            });
          }
          return As(l, c / 2, f / 2, r ? 1 : 1 / Math.max(2 * l.r / c, 2 * l.r / f)), a;
        }
        return i.size = function(o) {
          return arguments.length ? (n = o, i) : n;
        }, i.radius = function(o) {
          return arguments.length ? (r = o == null || typeof o == "function" ? o : +o, i) : r;
        }, i.padding = function(o) {
          return arguments.length ? (e = +o, i) : e;
        }, zr(i, t);
      };
      function zc(t, e) {
        return t.value - e.value;
      }
      function Co(t, e) {
        var n = t._pack_next;
        t._pack_next = e, e._pack_prev = t, e._pack_next = n, n._pack_prev = e;
      }
      function $s(t, e) {
        t._pack_next = e, e._pack_prev = t;
      }
      function Es(t, e) {
        var n = e.x - t.x, r = e.y - t.y, i = t.r + e.r;
        return 0.999 * i * i > n * n + r * r;
      }
      function zs(t) {
        if (!(e = t.children) || !(p = e.length)) return;
        var e, n = 1 / 0, r = -1 / 0, i = 1 / 0, o = -1 / 0, s, a, l, c, f, d, p;
        function _(w) {
          n = Math.min(w.x - w.r, n), r = Math.max(w.x + w.r, r), i = Math.min(w.y - w.r, i), o = Math.max(w.y + w.r, o);
        }
        if (e.forEach(Ac), s = e[0], s.x = -s.r, s.y = 0, _(s), p > 1 && (a = e[1], a.x = a.r, a.y = 0, _(a), p > 2))
          for (l = e[2], Ns(s, a, l), _(l), Co(s, l), s._pack_prev = l, Co(l, a), a = s._pack_next, c = 3; c < p; c++) {
            Ns(s, a, l = e[c]);
            var b = 0, g = 1, m = 1;
            for (f = a._pack_next; f !== a; f = f._pack_next, g++)
              if (Es(f, l)) {
                b = 1;
                break;
              }
            if (b == 1)
              for (d = s._pack_prev; d !== f._pack_prev && !Es(d, l); d = d._pack_prev, m++)
                ;
            b ? (g < m || g == m && a.r < s.r ? $s(s, a = f) : $s(s = d, a), c--) : (Co(s, l), a = l, _(l));
          }
        var v = (n + r) / 2, x = (i + o) / 2, y = 0;
        for (c = 0; c < p; c++)
          l = e[c], l.x -= v, l.y -= x, y = Math.max(y, l.r + Math.sqrt(l.x * l.x + l.y * l.y));
        t.r = y, e.forEach(Nc);
      }
      function Ac(t) {
        t._pack_next = t._pack_prev = t;
      }
      function Nc(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function As(t, e, n, r) {
        var i = t.children;
        if (t.x = e += r * t.x, t.y = n += r * t.y, t.r *= r, i)
          for (var o = -1, s = i.length; ++o < s; ) As(i[o], e, n, r);
      }
      function Ns(t, e, n) {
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
        var t = u.layout.hierarchy().sort(null).value(null), e = Ts, n = [1, 1], r = null;
        function i(f, d) {
          var p = t.call(this, f, d), _ = p[0], b = o(_);
          if (un(b, s), b.parent.m = -b.z, Ar(b, a), r) Ar(_, c);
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
            Rc(f);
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
            for (var _ = f, b = f, g = d, m = _.parent.children[0], v = _.m, x = b.m, y = g.m, w = m.m, T; g = Eo(g), _ = $o(_), g && _; )
              m = $o(m), b = Eo(b), b.a = f, T = g.z + y - _.z - v + e(g._, _._), T > 0 && (Tc(Oc(g, f, p), f, T), v += T, x += T), y += g.m, v += _.m, w += m.m, x += b.m;
            g && !Eo(b) && (b.t = g, b.m += y - x), _ && !$o(m) && (m.t = _, m.m += v - w, p = f);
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
      function Ts(t, e) {
        return t.parent == e.parent ? 1 : 2;
      }
      function $o(t) {
        var e = t.children;
        return e.length ? e[0] : t.t;
      }
      function Eo(t) {
        var e = t.children, n;
        return (n = e.length) ? e[n - 1] : t.t;
      }
      function Tc(t, e, n) {
        var r = n / (e.i - t.i);
        e.c -= r, e.s += n, t.c += r, e.z += n, e.m += n;
      }
      function Rc(t) {
        for (var e = 0, n = 0, r = t.children, i = r.length, o; --i >= 0; )
          o = r[i], o.z += e, o.m += e, e += o.s + (n += o.c);
      }
      function Oc(t, e, n) {
        return t.a.parent === e.parent ? t.a : n;
      }
      u.layout.cluster = function() {
        var t = u.layout.hierarchy().sort(null).value(null), e = Ts, n = [1, 1], r = !1;
        function i(o, s) {
          var a = t.call(this, o, s), l = a[0], c, f = 0;
          un(l, function(g) {
            var m = g.children;
            m && m.length ? (g.x = Fc(m), g.y = Pc(m)) : (g.x = c ? f += e(g, c) : 0, g.y = 0, c = g);
          });
          var d = Rs(l), p = Os(l), _ = d.x - e(d, p) / 2, b = p.x + e(p, d) / 2;
          return un(l, r ? function(g) {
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
        }, zr(i, t);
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
      function Rs(t) {
        var e = t.children;
        return e && e.length ? Rs(e[0]) : t;
      }
      function Os(t) {
        var e = t.children, n;
        return e && (n = e.length) ? Os(e[n - 1]) : t;
      }
      u.layout.treemap = function() {
        var t = u.layout.hierarchy(), e = Math.round, n = [1, 1], r = null, i = zo, o = !1, s, a = "squarify", l = 0.5 * (1 + Math.sqrt(5));
        function c(g, m) {
          for (var v = -1, x = g.length, y, w; ++v < x; )
            w = (y = g[v]).value * (m < 0 ? 0 : m), y.area = isNaN(w) || w <= 0 ? 0 : w;
        }
        function f(g) {
          var m = g.children;
          if (m && m.length) {
            var v = i(g), x = [], y = m.slice(), w, T = 1 / 0, A, E = a === "slice" ? v.dx : a === "dice" ? v.dy : a === "slice-dice" ? g.depth & 1 ? v.dy : v.dx : Math.min(v.dx, v.dy), S;
            for (c(y, v.dx * v.dy / g.value), x.area = 0; (S = y.length) > 0; )
              x.push(w = y[S - 1]), x.area += w.area, a !== "squarify" || (A = p(x, E)) <= T ? (y.pop(), T = A) : (x.area -= x.pop().area, _(x, E, v, !1), E = Math.min(v.dx, v.dy), x.length = x.area = 0, T = 1 / 0);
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
          for (var v = g.area, x, y = 0, w = 1 / 0, T = -1, A = g.length; ++T < A; )
            (x = g[T].area) && (x < w && (w = x), x > y && (y = x));
          return v *= v, m *= m, v ? Math.max(m * y * l / v, v / (m * w * l)) : 1 / 0;
        }
        function _(g, m, v, x) {
          var y = -1, w = g.length, T = v.x, A = v.y, E = m ? e(g.area / m) : 0, S;
          if (m == v.dx) {
            for ((x || E > v.dy) && (E = v.dy); ++y < w; )
              S = g[y], S.x = T, S.y = A, S.dy = E, T += S.dx = Math.min(v.x + v.dx - T, E ? e(S.area / E) : 0);
            S.z = !0, S.dx += v.x + v.dx - T, v.y += E, v.dy -= E;
          } else {
            for ((x || E > v.dx) && (E = v.dx); ++y < w; )
              S = g[y], S.x = T, S.y = A, S.dx = E, A += S.dy = Math.min(v.y + v.dy - A, E ? e(S.area / E) : 0);
            S.z = !1, S.dy += v.y + v.dy - A, v.x += E, v.dx -= E;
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
            return w == null ? zo(y) : Ps(y, typeof w == "number" ? [w, w, w, w] : w);
          }
          function v(y) {
            return Ps(y, g);
          }
          var x;
          return i = (r = g) == null ? zo : (x = typeof g) == "function" ? m : (x === "number" && (g = [g, g, g, g]), v), b;
        }, b.round = function(g) {
          return arguments.length ? (e = g ? Math.round : Number, b) : e != Number;
        }, b.sticky = function(g) {
          return arguments.length ? (o = g, s = null, b) : o;
        }, b.ratio = function(g) {
          return arguments.length ? (l = g, b) : l;
        }, b.mode = function(g) {
          return arguments.length ? (a = g + "", b) : a;
        }, zr(b, t);
      };
      function zo(t) {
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
      function sr(t) {
        var e = t[0], n = t[t.length - 1];
        return e < n ? [e, n] : [n, e];
      }
      function wi(t) {
        return t.rangeExtent ? t.rangeExtent() : sr(t.range());
      }
      function Lc(t, e, n, r) {
        var i = n(t[0], t[1]), o = r(e[0], e[1]);
        return function(s) {
          return o(i(s));
        };
      }
      function bi(t, e) {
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
        } : qc;
      }
      var qc = {
        floor: $t,
        ceil: $t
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
        return Ls([0, 1], [0, 1], Bn, !1);
      };
      function Ls(t, e, n, r) {
        var i, o;
        function s() {
          var l = Math.min(t.length, e.length) > 2 ? Dc : Lc, c = r ? oc : ic;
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
      function Ao(t, e) {
        return u.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function qs(t, e) {
        return bi(t, Fs(lr(t, e)[2])), bi(t, Fs(lr(t, e)[2])), t;
      }
      function lr(t, e) {
        e == null && (e = 10);
        var n = sr(t), r = n[1] - n[0], i = Math.pow(10, Math.floor(Math.log(r / e) / Math.LN10)), o = e / r * i;
        return o <= 0.15 ? i *= 10 : o <= 0.35 ? i *= 5 : o <= 0.75 && (i *= 2), n[0] = Math.ceil(n[0] / i) * i, n[1] = Math.floor(n[1] / i) * i + i * 0.5, n[2] = i, n;
      }
      function No(t, e) {
        return u.range.apply(u, lr(t, e));
      }
      function To(t, e, n) {
        var r = lr(t, e);
        if (n) {
          var i = pa.exec(n);
          if (i.shift(), i[8] === "s") {
            var o = u.formatPrefix(Math.max(W(r[0]), W(r[1])));
            return i[7] || (i[7] = "." + xi(o.scale(r[2]))), i[8] = "f", n = u.format(i.join("")), function(s) {
              return n(o.scale(s)) + o.symbol;
            };
          }
          i[7] || (i[7] = "." + Ic(i[8], r)), n = i.join("");
        } else
          n = ",." + xi(r[2]) + "f";
        return u.format(n);
      }
      var Bc = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function xi(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Ic(t, e) {
        var n = xi(e[2]);
        return t in Bc ? Math.abs(n - xi(Math.max(W(e[0]), W(e[1])))) + +(t !== "e") : n - (t === "%") * 2;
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
          var a = bi(r.map(i), n ? Math : jc);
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
          if (!arguments.length) return Bs;
          arguments.length < 2 ? l = Bs : typeof l != "function" && (l = u.format(l));
          var c = Math.max(1, e * a / s.ticks().length);
          return function(f) {
            var d = f / o(Math.round(i(f)));
            return d * e < e - 0.5 && (d *= e), d <= c ? l(f) : "";
          };
        }, s.copy = function() {
          return Ds(t.copy(), e, n, r);
        }, Ao(s, t);
      }
      var Bs = u.format(".0e"), jc = {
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
        var r = Mi(e), i = Mi(1 / e);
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
          return arguments.length ? (r = Mi(e = s), i = Mi(1 / e), t.domain(n.map(r)), o) : e;
        }, o.copy = function() {
          return Is(t.copy(), e, n);
        }, Ao(o, t);
      }
      function Mi(t) {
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
          t = [], n = new bt();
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
          return js(t, e);
        }, o.domain(t);
      }
      u.scale.category10 = function() {
        return u.scale.ordinal().range(Hc);
      }, u.scale.category20 = function() {
        return u.scale.ordinal().range(Uc);
      }, u.scale.category20b = function() {
        return u.scale.ordinal().range(Gc);
      }, u.scale.category20c = function() {
        return u.scale.ordinal().range(Yc);
      };
      var Hc = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(Br), Uc = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(Br), Gc = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(Br), Yc = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(Br);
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
          return arguments.length ? (t = o.map(Dt).filter(kt).sort(lt), r()) : t;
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
        return Ys([0, 1]);
      };
      function Ys(t) {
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
          return Ys(t);
        }, e;
      }
      u.svg = {};
      function Wc() {
        return 0;
      }
      u.svg.arc = function() {
        var t = Vc, e = Qc, n = Wc, r = ki, i = Ws, o = Vs, s = Xc;
        function a() {
          var c = Math.max(0, +t.apply(this, arguments)), f = Math.max(0, +e.apply(this, arguments)), d = i.apply(this, arguments) - ae, p = o.apply(this, arguments) - ae, _ = Math.abs(p - d), b = d > p ? 0 : 1;
          if (f < c && (g = f, f = c, c = g), _ >= Me) return l(f, b) + (c ? l(c, 1 - b) : "") + "Z";
          var g, m, v, x, y = 0, w = 0, T, A, E, S, Y, J, Ct, ut, mt = [];
          if ((x = (+s.apply(this, arguments) || 0) / 2) && (v = r === ki ? Math.sqrt(c * c + f * f) : +r.apply(this, arguments), b || (w *= -1), f && (w = Ze(v / f * Math.sin(x))), c && (y = Ze(v / c * Math.sin(x)))), f) {
            T = f * Math.cos(d + w), A = f * Math.sin(d + w), E = f * Math.cos(p - w), S = f * Math.sin(p - w);
            var D = Math.abs(p - d - 2 * w) <= At ? 0 : 1;
            if (w && Si(T, A, E, S) === b ^ D) {
              var Q = (d + p) / 2;
              T = f * Math.cos(Q), A = f * Math.sin(Q), E = S = null;
            }
          } else
            T = A = 0;
          if (c) {
            Y = c * Math.cos(p - y), J = c * Math.sin(p - y), Ct = c * Math.cos(d + y), ut = c * Math.sin(d + y);
            var it = Math.abs(d - p + 2 * y) <= At ? 0 : 1;
            if (y && Si(Y, J, Ct, ut) === 1 - b ^ it) {
              var B = (d + p) / 2;
              Y = c * Math.cos(B), J = c * Math.sin(B), Ct = ut = null;
            }
          } else
            Y = J = 0;
          if (_ > H && (g = Math.min(Math.abs(f - c) / 2, +n.apply(this, arguments))) > 1e-3) {
            m = c < f ^ b ? 0 : 1;
            var et = g, Pt = g;
            if (_ < At) {
              var Zt = Ct == null ? [Y, J] : E == null ? [T, A] : mo([T, A], [Ct, ut], [E, S], [Y, J]), ne = T - Zt[0], se = A - Zt[1], de = E - Zt[0], Oe = S - Zt[1], De = 1 / Math.sin(Math.acos((ne * de + se * Oe) / (Math.sqrt(ne * ne + se * se) * Math.sqrt(de * de + Oe * Oe))) / 2), Pe = Math.sqrt(Zt[0] * Zt[0] + Zt[1] * Zt[1]);
              Pt = Math.min(g, (c - Pe) / (De - 1)), et = Math.min(g, (f - Pe) / (De + 1));
            }
            if (E != null) {
              var Ie = Ci(Ct == null ? [Y, J] : [Ct, ut], [T, A], f, et, b), Ae = Ci([E, S], [Y, J], f, et, b);
              g === et ? mt.push("M", Ie[0], "A", et, ",", et, " 0 0,", m, " ", Ie[1], "A", f, ",", f, " 0 ", 1 - b ^ Si(Ie[1][0], Ie[1][1], Ae[1][0], Ae[1][1]), ",", b, " ", Ae[1], "A", et, ",", et, " 0 0,", m, " ", Ae[0]) : mt.push("M", Ie[0], "A", et, ",", et, " 0 1,", m, " ", Ae[0]);
            } else
              mt.push("M", T, ",", A);
            if (Ct != null) {
              var je = Ci([T, A], [Ct, ut], c, -Pt, b), Hn = Ci([Y, J], E == null ? [T, A] : [E, S], c, -Pt, b);
              g === Pt ? mt.push("L", Hn[0], "A", Pt, ",", Pt, " 0 0,", m, " ", Hn[1], "A", c, ",", c, " 0 ", b ^ Si(Hn[1][0], Hn[1][1], je[1][0], je[1][1]), ",", 1 - b, " ", je[1], "A", Pt, ",", Pt, " 0 0,", m, " ", je[0]) : mt.push("L", Hn[0], "A", Pt, ",", Pt, " 0 0,", m, " ", je[0]);
            } else
              mt.push("L", Y, ",", J);
          } else
            mt.push("M", T, ",", A), E != null && mt.push("A", f, ",", f, " 0 ", D, ",", b, " ", E, ",", S), mt.push("L", Y, ",", J), Ct != null && mt.push("A", c, ",", c, " 0 ", it, ",", 1 - b, " ", Ct, ",", ut);
          return mt.push("Z"), mt.join("");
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
          return arguments.length ? (r = c == ki ? ki : fe(c), a) : r;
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
      var ki = "auto";
      function Vc(t) {
        return t.innerRadius;
      }
      function Qc(t) {
        return t.outerRadius;
      }
      function Ws(t) {
        return t.startAngle;
      }
      function Vs(t) {
        return t.endAngle;
      }
      function Xc(t) {
        return t && t.padAngle;
      }
      function Si(t, e, n, r) {
        return (t - n) * e - (e - r) * t > 0 ? 0 : 1;
      }
      function Ci(t, e, n, r, i) {
        var o = t[0] - e[0], s = t[1] - e[1], a = (i ? r : -r) / Math.sqrt(o * o + s * s), l = a * s, c = -a * o, f = t[0] + l, d = t[1] + c, p = e[0] + l, _ = e[1] + c, b = (f + p) / 2, g = (d + _) / 2, m = p - f, v = _ - d, x = m * m + v * v, y = n - r, w = f * _ - p * d, T = (v < 0 ? -1 : 1) * Math.sqrt(Math.max(0, y * y * x - w * w)), A = (w * v - m * T) / x, E = (-w * m - v * T) / x, S = (w * v + m * T) / x, Y = (-w * m + v * T) / x, J = A - b, Ct = E - g, ut = S - b, mt = Y - g;
        return J * J + Ct * Ct > ut * ut + mt * mt && (A = S, E = Y), [[A - l, E - c], [A * n / y, E * n / y]];
      }
      function Qs(t) {
        var e = er, n = Mr, r = wr, i = nn, o = i.key, s = 0.7;
        function a(l) {
          var c = [], f = [], d = -1, p = l.length, _, b = fe(e), g = fe(n);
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
          return arguments.length ? (typeof l == "function" ? o = i = l : o = (i = Ro.get(l) || nn).key, a) : o;
        }, a.tension = function(l) {
          return arguments.length ? (s = l, a) : s;
        }, a;
      }
      u.svg.line = function() {
        return Qs($t);
      };
      var Ro = u.map({
        linear: nn,
        "linear-closed": Xs,
        step: Zc,
        "step-before": Oo,
        "step-after": Po,
        basis: Zs,
        "basis-open": ef,
        "basis-closed": nf,
        bundle: rf,
        cardinal: tf,
        "cardinal-open": Jc,
        "cardinal-closed": Kc,
        monotone: sf
      });
      Ro.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function nn(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function Xs(t) {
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
        return t.length < 4 ? nn(t) : t[1] + $i(t.slice(1, -1), Fo(t, e));
      }
      function Kc(t, e) {
        return t.length < 3 ? Xs(t) : t[0] + $i((t.push(t[0]), t), Fo([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function tf(t, e) {
        return t.length < 3 ? nn(t) : t[0] + $i(t, Fo(t, e));
      }
      function $i(t, e) {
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
      function Fo(t, e) {
        for (var n = [], r = (1 - e) / 2, i, o = t[0], s = t[1], a = 1, l = t.length; ++a < l; )
          i = o, o = s, s = t[a], n.push([r * (s[0] - i[0]), r * (s[1] - i[1])]);
        return n;
      }
      function Zs(t) {
        if (t.length < 3) return nn(t);
        var e = 1, n = t.length, r = t[0], i = r[0], o = r[1], s = [i, i, i, (r = t[1])[0]], a = [o, o, o, r[1]], l = [i, ",", o, "L", We(kn, s), ",", We(kn, a)];
        for (t.push(t[n - 1]); ++e <= n; )
          r = t[e], s.shift(), s.push(r[0]), a.shift(), a.push(r[1]), Lo(l, s, a);
        return t.pop(), l.push("L", r), l.join("");
      }
      function ef(t) {
        if (t.length < 4) return nn(t);
        for (var e = [], n = -1, r = t.length, i, o = [0], s = [0]; ++n < 3; )
          i = t[n], o.push(i[0]), s.push(i[1]);
        for (e.push(We(kn, o) + "," + We(kn, s)), --n; ++n < r; )
          i = t[n], o.shift(), o.push(i[0]), s.shift(), s.push(i[1]), Lo(e, o, s);
        return e.join("");
      }
      function nf(t) {
        for (var e, n = -1, r = t.length, i = r + 4, o, s = [], a = []; ++n < 4; )
          o = t[n % r], s.push(o[0]), a.push(o[1]);
        for (e = [We(kn, s), ",", We(kn, a)], --n; ++n < i; )
          o = t[n % r], s.shift(), s.push(o[0]), a.shift(), a.push(o[1]), Lo(e, s, a);
        return e.join("");
      }
      function rf(t, e) {
        var n = t.length - 1;
        if (n)
          for (var r = t[0][0], i = t[0][1], o = t[n][0] - r, s = t[n][1] - i, a = -1, l, c; ++a <= n; )
            l = t[a], c = a / n, l[0] = e * l[0] + (1 - e) * (r + c * o), l[1] = e * l[1] + (1 - e) * (i + c * s);
        return Zs(t);
      }
      function We(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var Js = [0, 2 / 3, 1 / 3, 0], Ks = [0, 1 / 3, 2 / 3, 0], kn = [0, 1 / 6, 2 / 3, 1 / 6];
      function Lo(t, e, n) {
        t.push("C", We(Js, e), ",", We(Js, n), ",", We(Ks, e), ",", We(Ks, n), ",", We(kn, e), ",", We(kn, n));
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
          n = qo(t[a], t[a + 1]), W(n) < H ? s[a] = s[a + 1] = 0 : (r = s[a] / n, i = s[a + 1] / n, o = r * r + i * i, o > 9 && (o = n * 3 / Math.sqrt(o), s[a] = o * r, s[a + 1] = o * i));
        for (a = -1; ++a <= l; )
          o = (t[Math.min(l, a + 1)][0] - t[Math.max(0, a - 1)][0]) / (6 * (1 + s[a] * s[a])), e.push([o || 0, s[a] * o || 0]);
        return e;
      }
      function sf(t) {
        return t.length < 3 ? nn(t) : t[0] + $i(t, af(t));
      }
      u.svg.line.radial = function() {
        var t = Qs(tl);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function tl(t) {
        for (var e, n = -1, r = t.length, i, o; ++n < r; )
          e = t[n], i = e[0], o = e[1] - ae, e[0] = i * Math.cos(o), e[1] = i * Math.sin(o);
        return t;
      }
      function el(t) {
        var e = er, n = er, r = 0, i = Mr, o = wr, s = nn, a = s.key, l = s, c = "L", f = 0.7;
        function d(p) {
          var _ = [], b = [], g = [], m = -1, v = p.length, x, y = fe(e), w = fe(r), T = e === n ? function() {
            return E;
          } : fe(n), A = r === i ? function() {
            return S;
          } : fe(i), E, S;
          function Y() {
            _.push("M", s(t(g), f), c, l(t(b.reverse()), f), "Z");
          }
          for (; ++m < v; )
            o.call(this, x = p[m], m) ? (b.push([E = +y.call(this, x, m), S = +w.call(this, x, m)]), g.push([+T.call(this, x, m), +A.call(this, x, m)])) : b.length && (Y(), b = [], g = []);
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
          return arguments.length ? (typeof p == "function" ? a = s = p : a = (s = Ro.get(p) || nn).key, l = s.reverse || s, c = s.closed ? "M" : "L", d) : a;
        }, d.tension = function(p) {
          return arguments.length ? (f = p, d) : f;
        }, d;
      }
      Oo.reverse = Po, Po.reverse = Oo, u.svg.area = function() {
        return el($t);
      }, u.svg.area.radial = function() {
        var t = el(tl);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, u.svg.chord = function() {
        var t = co, e = fo, n = lf, r = Ws, i = Vs;
        function o(f, d) {
          var p = s(this, t, f, d), _ = s(this, e, f, d);
          return "M" + p.p0 + l(p.r, p.p1, p.a1 - p.a0) + (a(p, _) ? c(p.r, p.p1, p.r, p.p0) : c(p.r, p.p1, _.r, _.p0) + l(_.r, _.p1, _.a1 - _.a0) + c(_.r, _.p1, p.r, p.p0)) + "Z";
        }
        function s(f, d, p, _) {
          var b = d.call(f, p, _), g = n.call(f, b, _), m = r.call(f, b, _) - ae, v = i.call(f, b, _) - ae;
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
      function lf(t) {
        return t.radius;
      }
      u.svg.diagonal = function() {
        var t = co, e = fo, n = nl;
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
      function nl(t) {
        return [t.x, t.y];
      }
      u.svg.diagonal.radial = function() {
        var t = u.svg.diagonal(), e = nl, n = t.projection;
        return t.projection = function(r) {
          return arguments.length ? n(uf(e = r)) : e;
        }, t;
      };
      function uf(t) {
        return function() {
          var e = t.apply(this, arguments), n = e[0], r = e[1] - ae;
          return [n * Math.cos(r), n * Math.sin(r)];
        };
      }
      u.svg.symbol = function() {
        var t = ff, e = cf;
        function n(r, i) {
          return (il.get(t.call(this, r, i)) || rl)(e.call(this, r, i));
        }
        return n.type = function(r) {
          return arguments.length ? (t = fe(r), n) : t;
        }, n.size = function(r) {
          return arguments.length ? (e = fe(r), n) : e;
        }, n;
      };
      function cf() {
        return 64;
      }
      function ff() {
        return "circle";
      }
      function rl(t) {
        var e = Math.sqrt(t / At);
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
          var e = Math.sqrt(t / Ei), n = e * Ei / 2;
          return "M0," + n + "L" + e + "," + -n + " " + -e + "," + -n + "Z";
        },
        "triangle-up": function(t) {
          var e = Math.sqrt(t / Ei), n = e * Ei / 2;
          return "M0," + -n + "L" + e + "," + n + " " + -e + "," + n + "Z";
        }
      });
      u.svg.symbolTypes = il.keys();
      var Ei = Math.sqrt(3), ol = Math.tan(30 * Tt);
      St.transition = function(t) {
        for (var e = In || ++sl, n = Bo(t), r = [], i, o, s = Ai || {
          time: Date.now(),
          ease: Iu,
          delay: 0,
          duration: 250
        }, a = -1, l = this.length; ++a < l; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, d = c.length; ++f < d; )
            (o = c[f]) && Ni(o, f, n, e, s), i.push(o);
        }
        return Nr(r, n, e);
      }, St.interrupt = function(t) {
        return this.each(t == null ? zi : al(Bo(t)));
      };
      var zi = al(Bo());
      function al(t) {
        return function() {
          var e, n, r;
          (e = this[t]) && (r = e[n = e.active]) && (r.timer.c = null, r.timer.t = NaN, --e.count ? delete e[n] : delete this[t], e.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
        };
      }
      function Nr(t, e, n) {
        return vt(t, we), t.namespace = e, t.id = n, t;
      }
      var we = [], sl = 0, In, Ai;
      we.call = St.call, we.empty = St.empty, we.node = St.node, we.size = St.size, u.transition = function(t, e) {
        return t && t.transition ? In ? t.transition(e) : t : u.selection().transition(t);
      }, u.transition.prototype = we, we.select = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, s;
        t = ee(t);
        for (var a = -1, l = this.length; ++a < l; ) {
          r.push(i = []);
          for (var c = this[a], f = -1, d = c.length; ++f < d; )
            (s = c[f]) && (o = t.call(s, s.__data__, f, a)) ? ("__data__" in s && (o.__data__ = s.__data__), Ni(o, f, n, e, s[n][e]), i.push(o)) : i.push(null);
        }
        return Nr(r, n, e);
      }, we.selectAll = function(t) {
        var e = this.id, n = this.namespace, r = [], i, o, s, a, l;
        t = tt(t);
        for (var c = -1, f = this.length; ++c < f; )
          for (var d = this[c], p = -1, _ = d.length; ++p < _; )
            if (s = d[p]) {
              l = s[n][e], o = t.call(s, s.__data__, p, c), r.push(i = []);
              for (var b = -1, g = o.length; ++b < g; )
                (a = o[b]) && Ni(a, b, n, e, l), i.push(a);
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
      function Do(t, e, n, r) {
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
        var n = t == "transform" ? xs : Bn, r = u.ns.qualify(t);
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
        return Do(this, "style." + t, e, o);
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
        return Do(this, "text", t, df);
      };
      function df(t) {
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
          var i = Ai, o = In;
          try {
            In = n, Ge(this, function(s, a, l) {
              Ai = s[r][n], t.call(s, s.__data__, a, l);
            });
          } finally {
            Ai = i, In = o;
          }
        } else
          Ge(this, function(s) {
            var a = s[r][n];
            (a.event || (a.event = u.dispatch("start", "end", "interrupt"))).on(t, e);
          });
        return this;
      }, we.transition = function() {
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
        return Nr(r, n, e);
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
          var m = o.active, v = o[m];
          v && (v.timer.c = null, v.timer.t = NaN, --o.count, delete o[m], v.event && v.event.interrupt.call(t, t.__data__, v.index));
          for (var x in o)
            if (+x < r) {
              var y = o[x];
              y.timer.c = null, y.timer.t = NaN, --o.count, delete o[x];
            }
          l.c = b, Vr(function() {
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
        s || (a = i.time, l = Vr(p, 0, a), s = o[r] = {
          tween: new bt(),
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
            var f = u.select(this), d = this.__chart__ || t, p = this.__chart__ = t.copy(), _ = s ?? (p.ticks ? p.ticks.apply(p, o) : p.domain()), b = a ?? (p.tickFormat ? p.tickFormat.apply(p, o) : $t), g = f.selectAll(".tick").data(_, p), m = g.enter().insert("g", ".domain").attr("class", "tick").style("opacity", H), v = u.transition(g.exit()).style("opacity", H).remove(), x = u.transition(g.order()).style("opacity", 1), y = Math.max(n, 0) + i, w, T = wi(p), A = f.selectAll(".domain").data([0]), E = (A.enter().append("path").attr("class", "domain"), u.transition(A));
            m.append("line"), m.append("text");
            var S = m.select("line"), Y = x.select("line"), J = g.select("text").text(b), Ct = m.select("text"), ut = x.select("text"), mt = e === "top" || e === "left" ? -1 : 1, D, Q, it, B;
            if (e === "bottom" || e === "top" ? (w = hf, D = "x", it = "y", Q = "x2", B = "y2", J.attr("dy", mt < 0 ? "0em" : ".71em").style("text-anchor", "middle"), E.attr("d", "M" + T[0] + "," + mt * r + "V0H" + T[1] + "V" + mt * r)) : (w = gf, D = "y", it = "x", Q = "y2", B = "x2", J.attr("dy", ".32em").style("text-anchor", mt < 0 ? "end" : "start"), E.attr("d", "M" + mt * r + "," + T[0] + "H0V" + T[1] + "H" + mt * r)), S.attr(B, mt * n), Ct.attr(it, mt * y), Y.attr(Q, 0).attr(B, mt * n), ut.attr(D, 0).attr(it, mt * y), p.rangeBand) {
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
          return arguments.length ? (e = c in pf ? c + "" : ll, l) : e;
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
      var ll = "bottom", pf = {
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
            var m = u.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", b).on("touchstart.brush", b), v = m.selectAll(".background").data([0]);
            v.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), m.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var x = m.selectAll(".resize").data(c, $t);
            x.exit().remove(), x.enter().append("g").attr("class", function(A) {
              return "resize " + A;
            }).style("cursor", function(A) {
              return mf[A];
            }).append("rect").attr("x", function(A) {
              return /[ew]$/.test(A) ? -3 : null;
            }).attr("y", function(A) {
              return /^[ns]/.test(A) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), x.style("display", f.empty() ? "none" : null);
            var y = u.transition(m), w = u.transition(v), T;
            e && (T = wi(e), w.attr("x", T[0]).attr("width", T[1] - T[0]), p(y)), n && (T = wi(n), w.attr("y", T[0]).attr("height", T[1] - T[0]), _(y)), d(y);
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
            this.__chart__ = v, In ? u.select(this).transition().each("start.brush", function() {
              o = x.i, s = x.j, r = x.x, i = x.y, m({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var y = yi(r, v.x), w = yi(i, v.y);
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
          var g = this, m = u.select(u.event.target), v = t.of(g, arguments), x = u.select(g), y = m.datum(), w = !/^(n|s)$/.test(y) && e, T = !/^(e|w)$/.test(y) && n, A = m.classed("extent"), E = Z(g), S, Y = u.mouse(g), J, Ct = u.select(N(g)).on("keydown.brush", D).on("keyup.brush", Q);
          if (u.event.changedTouches ? Ct.on("touchmove.brush", it).on("touchend.brush", et) : Ct.on("mousemove.brush", it).on("mouseup.brush", et), x.interrupt().selectAll("*").interrupt(), A)
            Y[0] = r[0] - Y[0], Y[1] = i[0] - Y[1];
          else if (y) {
            var ut = +/w$/.test(y), mt = +/^n/.test(y);
            J = [r[1 - ut] - Y[0], i[1 - mt] - Y[1]], Y[0] = r[ut], Y[1] = i[mt];
          } else u.event.altKey && (S = Y.slice());
          x.style("pointer-events", "none").selectAll(".resize").style("display", null), u.select("body").style("cursor", m.style("cursor")), v({
            type: "brushstart"
          }), it();
          function D() {
            u.event.keyCode == 32 && (A || (S = null, Y[0] -= r[1], Y[1] -= i[1], A = 2), Gt());
          }
          function Q() {
            u.event.keyCode == 32 && A == 2 && (Y[0] += r[1], Y[1] += i[1], A = 0, Gt());
          }
          function it() {
            var Pt = u.mouse(g), Zt = !1;
            J && (Pt[0] += J[0], Pt[1] += J[1]), A || (u.event.altKey ? (S || (S = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), Y[0] = r[+(Pt[0] < S[0])], Y[1] = i[+(Pt[1] < S[1])]) : S = null), w && B(Pt, e, 0) && (p(x), Zt = !0), T && B(Pt, n, 1) && (_(x), Zt = !0), Zt && (d(x), v({
              type: "brush",
              mode: A ? "move" : "resize"
            }));
          }
          function B(Pt, Zt, ne) {
            var se = wi(Zt), de = se[0], Oe = se[1], De = Y[ne], Pe = ne ? i : r, Ie = Pe[1] - Pe[0], Ae, je;
            if (A && (de -= De, Oe -= Ie + De), Ae = (ne ? l : a) ? Math.max(de, Math.min(Oe, Pt[ne])) : Pt[ne], A ? je = (Ae += De) + Ie : (S && (De = Math.max(de, Math.min(Oe, 2 * S[ne] - Ae))), De < Ae ? (je = Ae, Ae = De) : je = De), Pe[0] != Ae || Pe[1] != je)
              return ne ? s = null : o = null, Pe[0] = Ae, Pe[1] = je, !0;
          }
          function et() {
            it(), x.style("pointer-events", "all").selectAll(".resize").style("display", f.empty() ? "none" : null), u.select("body").style("cursor", null), Ct.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), E(), v({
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
          var m, v, x, y, w;
          return arguments.length ? (e && (m = g[0], v = g[1], n && (m = m[0], v = v[0]), o = [m, v], e.invert && (m = e(m), v = e(v)), v < m && (w = m, m = v, v = w), (m != r[0] || v != r[1]) && (r = [m, v])), n && (x = g[0], y = g[1], e && (x = x[1], y = y[1]), s = [x, y], n.invert && (x = n(x), y = n(y)), y < x && (w = x, x = y, y = w), (x != i[0] || y != i[1]) && (i = [x, y])), f) : (e && (o ? (m = o[0], v = o[1]) : (m = r[0], v = r[1], e.invert && (m = e.invert(m), v = e.invert(v)), v < m && (w = m, m = v, v = w))), n && (s ? (x = s[0], y = s[1]) : (x = i[0], y = i[1], n.invert && (x = n.invert(x), y = n.invert(y)), y < x && (w = x, x = y, y = w))), e && n ? [[m, x], [v, y]] : e ? [m, v] : n && [x, y]);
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
      }, Io = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], jo = Ft.format = va.timeFormat, ul = jo.utc, cl = ul("%Y-%m-%dT%H:%M:%S.%LZ");
      jo.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? Ho : cl;
      function Ho(t) {
        return t.toISOString();
      }
      Ho.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, Ho.toString = cl.toString, Ft.second = Rn(function(t) {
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
      function Uo(t, e, n) {
        function r(o) {
          return t(o);
        }
        r.invert = function(o) {
          return jn(t.invert(o));
        }, r.domain = function(o) {
          return arguments.length ? (t.domain(o), r) : t.domain().map(jn);
        };
        function i(o, s) {
          var a = o[1] - o[0], l = a / s, c = u.bisect(Ti, l);
          return c == Ti.length ? [e.year, lr(o.map(function(f) {
            return f / 31536e6;
          }), s)[2]] : c ? e[l / Ti[c - 1] < Ti[c] / l ? c - 1 : c] : [vf, lr(o, s)[2]];
        }
        return r.nice = function(o, s) {
          var a = r.domain(), l = sr(a), c = o == null ? i(l, 10) : typeof o == "number" && i(l, o);
          c && (o = c[0], s = c[1]);
          function f(d) {
            return !isNaN(d) && !o.range(d, jn(+d + 1), s).length;
          }
          return r.domain(bi(a, s > 1 ? {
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
          return Uo(t.copy(), e, n);
        }, Ao(r, t);
      }
      function jn(t) {
        return new Date(t);
      }
      var Ti = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], Go = [[Ft.second, 1], [Ft.second, 5], [Ft.second, 15], [Ft.second, 30], [Ft.minute, 1], [Ft.minute, 5], [Ft.minute, 15], [Ft.minute, 30], [Ft.hour, 1], [Ft.hour, 3], [Ft.hour, 6], [Ft.hour, 12], [Ft.day, 1], [Ft.day, 2], [Ft.week, 1], [Ft.month, 1], [Ft.month, 3], [Ft.year, 1]], _f = jo.multi([[".%L", function(t) {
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
      }], ["%Y", wr]]), vf = {
        range: function(t, e, n) {
          return u.range(Math.ceil(t / n) * n, +e, n).map(jn);
        },
        floor: $t,
        ceil: $t
      };
      Go.year = Ft.year, Ft.scale = function() {
        return Uo(u.scale.linear(), Go, _f);
      };
      var fl = Go.map(function(t) {
        return [t[0].utc, t[1]];
      }), yf = ul.multi([[".%L", function(t) {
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
      fl.year = Ft.year.utc, Ft.scale.utc = function() {
        return Uo(u.scale.linear(), fl, yf);
      }, u.text = Zi(function(t) {
        return t.responseText;
      }), u.json = function(t, e) {
        return Hr(t, "application/json", wf, e);
      };
      function wf(t) {
        return JSON.parse(t.responseText);
      }
      u.html = function(t, e) {
        return Hr(t, "text/html", bf, e);
      };
      function bf(t) {
        var e = F.createRange();
        return e.selectNode(F.body), e.createContextualFragment(t.responseText);
      }
      u.xml = Zi(function(t) {
        return t.responseXML;
      }), h.exports ? h.exports = u : this.d3 = u;
    }).call(globalThis);
  })(Yo)), Yo.exports;
}
var Pf = Of();
const Ne = /* @__PURE__ */ Rf(Pf);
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
const En = {
  header(h, u) {
    const M = wl();
    if (!M) return;
    const C = M("#grid_graph");
    C.html("");
    const F = u.range(), $ = u.rangeBand(), N = Ne.select(C.get(0)).append("svg");
    N.attr("height", "15px"), N.attr("width", Math.max(C.width(), 0));
    const q = Xo.timebuckets;
    let P = 0;
    for (const R in q) {
      const U = h + F[R] + $ / 2;
      if (P <= U) {
        const _t = N.append("text").attr("class", q[R].history ? "svgheaderhistory" : "svgheadertext").attr("x", U).attr("y", "12").attr("data-bucket", R).text(q[R].name).on("mouseenter", function() {
          const lt = parseInt(M(this).attr("data-bucket")), Dt = "&nbsp;" + q[lt].startdate + " - " + q[lt].enddate + "&nbsp;";
          En.showTooltip(Dt.replaceAll(" 00:00:00", ""));
        }).on("mouseleave", En.hideTooltip).on("mousemove", En.moveTooltip);
        P = U + _t.node().getComputedTextLength() + 12;
      }
    }
  },
  showTooltip(h) {
    let u = Ne.select("#tooltip");
    u.empty() && (u = Ne.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), u.html("" + h).style("display", "block"), En.moveTooltip();
  },
  hideTooltip() {
    Ne.select("#tooltip").style("display", "none"), Ne.event && Ne.event.stopPropagation();
  },
  moveTooltip() {
    const h = wl();
    if (!h) return;
    let u = Ne.event.pageX + 5, M = Ne.event.pageY - 28;
    const C = h(window).width() - h("#tooltip").width() - 20, F = h(window).height() - h("#tooltip").height() - 20;
    u > C && (u = C, M = Ne.event.pageY + 5), M > F && (M = Ne.event.pageY - h("#tooltip").height() - 25), Ne.select("#tooltip").style({ left: u + "px", top: M + "px" }), Ne.event && Ne.event.stopPropagation();
  },
  miniAxis(h) {
    const u = this.scale().range(), M = this.scale().domain();
    h.append("path").attr("class", "domain").attr("d", "M-10 0 H0 V" + (u[0] - 2) + " H-10"), h.append("text").attr("x", -2).attr("y", 13).attr("text-anchor", "end").text(Ff(Math.round(M[1]))), h.append("text").attr("x", -2).attr("y", u[0] - 5).attr("text-anchor", "end").text(Math.round(M[0], 0));
  }
};
function Ff(h) {
  return Xo.formatNumber(h);
}
function El(h, u) {
  return h(u);
}
function Zo(h, u, M = null, C = null) {
  return !h || !u ? !1 : typeof h.mount == "function" ? (h.mount(u, M, C), !0) : M && typeof h.update == "function" ? (h.update(M), !0) : !1;
}
function zl(h, u) {
  return !h || typeof h.update != "function" ? !1 : (h.update(u), !0);
}
function Jo(h, u = null) {
  return !h || typeof h.destroy != "function" ? !1 : (h.destroy(u), !0);
}
function Lf({
  factory: h,
  rendererOptions: u = {},
  data: M = null,
  mountArgs: C = null,
  el: F = null,
  autoResize: $ = !0,
  enabled: N = !0,
  prepare: q = null,
  onMount: P = null,
  onUpdate: R = null
} = {}) {
  const U = F || Fi(null), _t = Fi(null), lt = Fi(null);
  let Dt = null, kt = null, Et = !1;
  const Mt = () => Oi(M), Ht = () => Oi(C), W = () => ({ el: U.value, renderer: _t.value });
  function V(O, G) {
    return console.error(O, G), lt.value = G, !1;
  }
  function K() {
    try {
      return El(h, { ...Oi(u), d3: Ne, graph: En });
    } catch (O) {
      return V("Failed to create D3 renderer", O), null;
    }
  }
  function bt(O) {
    if (!U.value || !_t.value && (_t.value = K(), !_t.value))
      return !1;
    lt.value = null;
    try {
      Zo(_t.value, U.value, Mt(), O ?? Ht());
    } catch (G) {
      return V("Failed to mount D3 chart", G);
    }
    if (!Et && (Et = !0, typeof q == "function"))
      try {
        q(_t.value, U.value);
      } catch (G) {
        V("Failed to prepare D3 chart", G);
      }
    return typeof P == "function" && P(W()), !0;
  }
  function ot(O) {
    if (!_t.value) return !1;
    try {
      if (!zl(_t.value, O ?? Mt())) return !1;
    } catch (G) {
      return V("Failed to update D3 chart", G);
    }
    return typeof R == "function" && R(W()), !0;
  }
  function Nt() {
    try {
      Jo(_t.value, U.value);
    } catch {
    }
    _t.value = null, Et = !1;
  }
  function qt() {
    return Nt(), bt();
  }
  function k() {
    !$ || typeof ResizeObserver > "u" || !U.value || (Dt = new ResizeObserver(() => {
      clearTimeout(kt), kt = setTimeout(() => ot(), 150);
    }), Dt.observe(U.value));
  }
  return Qo(async () => {
    await Rr(), N && bt(), k();
  }), cr(
    () => Oi(M),
    (O) => {
      _t.value && ot(O);
    }
  ), Di(() => {
    clearTimeout(kt), Dt && (Dt.disconnect(), Dt = null), Nt();
  }), { el: U, renderer: _t, error: lt, mount: bt, update: ot, remount: qt };
}
function Qp() {
  const h = fr(), u = [];
  let M = !0;
  function C(N) {
    N && new Function("d3", "graph", N)(Ne, En);
  }
  async function F(N) {
    if (M) {
      if (N.asynchronous)
        try {
          N.html = await hl(`/widget/${N.name}/${N.args || ""}`, h);
        } catch {
          N.html = ie(It("failed"));
        }
      if (M && (await Rr(), !!M)) {
        try {
          C(N.javascript);
        } catch (q) {
          console.error(`widget ${N.name} script failed`, q);
        }
        if (N.asynchronous && N.repeat) {
          const q = setInterval(async () => {
            if (M)
              try {
                const P = await hl(`/widget/${N.name}/${N.args || ""}`, h);
                if (!M || (C(N.javascript_before_repeat), N.html = P, await Rr(), !M)) return;
                C(N.javascript_after_repeat);
              } catch {
              }
          }, 5e3);
          u.push(q);
        }
      }
    }
  }
  async function $(N) {
    await Promise.all(N.map((q) => F(q)));
  }
  return Di(() => {
    for (M = !1; u.length; ) clearInterval(u.pop());
  }), { runScript: C, loadWidget: F, loadWidgets: $ };
}
let Tr = null, Vo = !1;
function Ko() {
  if (Vo) return null;
  if (Tr !== null) return Tr;
  if (typeof document > "u") return null;
  const h = document.getElementById("frepple-report-bootstrap");
  if (!h)
    return null;
  try {
    const u = h.textContent || h.innerText || "";
    return u ? (Tr = JSON.parse(u), Tr) : null;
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
  Vo = !0, Tr = null;
}
function Df(h, u) {
  const M = Te(null), C = Te(!1), F = Te(null), $ = Te(null);
  function N(P) {
    return (P || "").split("?")[0];
  }
  async function q() {
    const P = u.value, R = N(P);
    if (!P || P === "/") {
      $.value = P || "/";
      return;
    }
    C.value = !0, F.value = null, $.value = null, M.value = null;
    const U = Ko();
    if (U && U.meta) {
      M.value = U.meta;
      try {
        h.setReportMeta(R, U.meta);
      } catch {
      }
      C.value = !1;
      return;
    }
    try {
      const lt = h.getReportMeta ? h.getReportMeta(R) : (h.reportMeta || {})[R];
      if (lt) {
        M.value = lt, C.value = !1;
        return;
      }
    } catch {
    }
    const _t = P.includes("?") ? "&" : "?";
    try {
      const lt = await $n(P + _t + "format=meta", {}, h);
      if (typeof lt == "string") {
        $.value = P;
        return;
      }
      M.value = lt;
      try {
        h.setReportMeta(R, lt);
      } catch {
      }
    } catch (lt) {
      lt && lt.status === 404 ? $.value = P : F.value = lt;
    } finally {
      C.value = !1;
    }
  }
  return cr(u, q, { immediate: !0 }), { meta: M, loading: C, error: F, htmlFallback: $, reload: q };
}
async function Bf(h, u) {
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
    const M = await $n(
      "/settings/?reportkey=" + encodeURIComponent(u),
      {},
      h
    );
    return M && typeof M == "object" ? M : {};
  } catch {
    return {};
  }
}
function Al(h) {
  const u = Cf(), M = fr(), C = me(() => u.fullPath), {
    meta: F,
    loading: $,
    error: N,
    htmlFallback: q,
    reload: P
  } = Df(M, C), R = Fi(null), U = Te(!1);
  async function _t() {
    const Mt = u.meta.reportKey;
    if (!Mt) {
      R.value = null;
      return;
    }
    const Ht = Ko();
    if (Ht && Object.prototype.hasOwnProperty.call(Ht, "preferences")) {
      R.value = Ht.preferences || {}, U.value = !1;
      try {
        qf();
      } catch {
      }
      return;
    }
    U.value = !0;
    try {
      R.value = await Bf(M, Mt);
    } finally {
      U.value = !1;
    }
  }
  cr(C, _t, { immediate: !0 });
  const lt = me(() => M.prefix + u.path), Dt = me(() => u.fullPath.slice(u.path.length)), kt = me(() => {
    const Mt = F.value;
    if (!Mt || U.value) return null;
    const Ht = R.value || {};
    return { ...Mt, preferences: Ht, favorites: Ht.favorites || {} };
  }), Et = me(
    () => !!q.value || !!kt.value && !h.includes(kt.value.report_type)
  );
  return cr(
    () => F.value,
    (Mt) => {
      Mt && Mt.title && M.pushCrumb(Mt.title, u.fullPath);
    }
  ), { meta: kt, loading: $, error: N, isNotFound: Et, reload: P, origin: lt, search: Dt, route: u };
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
function ta() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function pr(h, u, M) {
  const C = ta();
  let F = 0, $ = 0;
  if (h && (F = h.clientWidth || 0, $ = h.clientHeight || 0), (!F || !$) && C)
    try {
      !F && u && (F = C(u).width() || 0), !$ && M && ($ = C(M).height() || 0);
    } catch {
    }
  return { width: F, height: $ };
}
function Vn(h, u) {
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
function hr({ hostEl: h, singleEl: u, single: M }) {
  if (M) return u ? [u] : [];
  const C = ta(), F = h || (typeof document < "u" ? document : null);
  if (C && F)
    try {
      if (F === document) return C("#grid").find(".graph").toArray();
      const $ = C(F).find(".graph").toArray();
      if ($.length) return $;
    } catch {
    }
  return F && typeof F.querySelectorAll == "function" ? Array.from(F.querySelectorAll(".graph")) : [];
}
function zn(h) {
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
  function M(q) {
    let P = parseInt(q.color);
    if (q.inventory_item || q.leadtime) {
      if (!isNaN(P))
        return P >= 100 && P < 999999 ? "#008000" : P === 0 ? "#f00" : P === 999999 ? "white" : (P = Math.round(P / 100 * 255), "rgb(255," + P + ",0)");
    } else {
      const R = Math.round(parseInt(q.delay) / 8640) / 10;
      if (parseInt(q.criticality) === 999) return "#f00";
      if (R < 0 || R === 0) return "#008000";
      if (R > 0)
        return P > 100 || P < 0 ? "#f00" : "rgb(255," + Math.round(P / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function C(q) {
    return typeof q == "string" || q instanceof String ? q.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : q;
  }
  function F(q, P, R) {
    const U = window.gantt, _t = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, lt = window.jQuery("#jqgh_grid_operationplans").width() || 1, Dt = lt / 1e4, kt = 1e4 / lt * 0.5, Et = [], Mt = (R.operationplans || []).slice().sort((W, V) => {
      const K = Number(W.start_ts ?? W.startdate ?? W.x ?? 0), bt = Number(V.start_ts ?? V.startdate ?? V.x ?? 0);
      if (K !== bt) return K - bt;
      const ot = Number(W.end_ts ?? W.enddate ?? (W.x ?? 0) + (W.w ?? 0)), Nt = Number(V.end_ts ?? V.enddate ?? (V.x ?? 0) + (V.w ?? 0));
      if (ot !== Nt) return ot - Nt;
      const qt = Number(W.x) || 0, k = Number(V.x) || 0;
      if (qt !== k) return qt - k;
      const O = Number(W.w) || 0, G = Number(V.w) || 0;
      return O !== G ? O - G : String(W.reference || "").localeCompare(String(V.reference || ""));
    }), Ht = [];
    for (const W of Mt) {
      const V = Number(W.x) || 0, K = Math.max(Number(W.w) || 0, 1), bt = V + K;
      let ot = 0;
      for (; ot < Et.length; ++ot)
        if (V >= Et[ot] - kt) {
          Et[ot] = bt;
          break;
        }
      ot >= Et.length && Et.push(bt);
      const Nt = _t[W.type] || "";
      let k = `<a href="${Nt ? `${h}/data/input/${Nt}/?reference=${encodeURIComponent(String(W.reference || ""))}` : "#"}"><rect class="opplan" x="${V}" y="${-ot * U.rowsize}" fill="${M(W)}" width="${K}" height="${U.rowsize - 3}"`;
      W.status === "proposed" && (k += ' fill-opacity="0.5"');
      for (const [O, G] of Object.entries(W))
        G != null && (O === "w" || O === "x" || (k += ` data-${O}="${C(String(G))}"`));
      k += "/></a>", Ht.push(k);
    }
    return Ht.push(
      `<line x1="${R.due}" y1="${U.rowsize}" x2="${R.due}" y2="-${Et.length * U.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), Ht.push(
      `<line x1="${R.current}" y1="${U.rowsize}" x2="${R.current}" y2="-${Et.length * U.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${U.rowsize * Et.length + 3}px"><g class="transformer" transform="scale(${Dt},1) translate(0, ${(Et.length - 1) * U.rowsize + 3})" title="${Et.length}">` + Ht.join(`
`) + "</g></svg>";
  }
  function $(q) {
    if (q === void 0 || q === "") return "";
    let P = "";
    for (const R in q)
      P += q[R] + `<a href="${h}/detail/input/resource/` + window.admin_escape(q[R]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return P;
  }
  function N() {
    const q = this, P = (Et) => window.jQuery(q).attr("data-" + Et), R = window.gettext || ((Et) => Et);
    let U = "", _t = Math.round(parseFloat(parseInt(P("delay"))) / 8640) / 10;
    _t < 0.1 ? _t = "" + -_t + " days early" : _t > 0.1 ? _t = "" + _t + " days late" : _t = "on time", P("description") && (U += R("description") + ": " + P("description") + "<br>"), P("batch") && (U += R("batch") + ": " + P("batch") + "<br>");
    const lt = P("type"), Dt = (Et) => window.grid ? window.grid.formatNumber(Et) : Et, kt = (Et) => R(Et) + "<br>" + (P("operation") ? P("operation") + "<br>" : "") + R("reference") + ": " + P("reference") + "<br>" + U + R("start") + ": " + P("startdate") + "<br>" + R("end") + ": " + P("enddate") + "<br>" + R("quantity") + ": " + Dt(parseFloat(P("quantity"))) + "<br>" + (P("required_quantity") != null ? R("required quantity") + ": " + Dt(parseFloat(P("required_quantity"))) + "<br>" : "") + R("criticality") + ": " + P("criticality") + "<br>" + R("delay") + ": " + _t + "<br>" + R("status") + ": " + R(P("status")) + "<br>";
    return lt === "MO" ? kt("manufacturing order") : lt === "WO" ? kt("work order") : lt === "PO" ? kt("purchase order").replace(
      "<br>",
      " " + P("item") + " @ " + P("location") + "<br>" + (P("supplier") ? R("supplier") + ": " + P("supplier") + "<br>" : "")
    ) : lt === "DO" ? kt("distribution order").replace(
      "<br>",
      " " + P("item") + " @ " + P("location") + "<br>" + (P("origin") ? R("origin") + ": " + P("origin") + "<br>" : "")
    ) : lt === "STCK" ? R("inventory") + "<br>" + P("item") + " @ " + P("location") + "<br>" + R("quantity") + ": " + Dt(parseFloat(P("quantity"))) + "<br>" : lt === "DLVR" ? R("customer delivery") + "<br>" + U + P("item") + " @ " + P("location") + "<br>" + R("demand") + ": " + P("demand") + "<br>" + R("start") + ": " + P("startdate") + "<br>" + R("end") + ": " + P("enddate") + "<br>" + R("quantity") + ": " + Dt(parseFloat(P("quantity"))) + "<br>" + R("criticality") + ": " + P("criticality") + "<br>" + R("delay") + ": " + _t + "<br>" + R("status") + ": " + R(P("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: { ganttcell: F, reslistfmt: $, buildcolor: M, escapeAttribute: C, buildtooltip: N },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(q) {
      if (window.jQuery("#curerror").html(""), q.rows && q.rows.length === 0) {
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
function jf({
  prefix: h = "",
  t: u = (C) => C,
  d3: M = null
} = {}) {
  let C = [], F = [], $ = {}, N = {}, q = {}, P = {}, R = 0, U = 0, _t = 150, lt = null, Dt = null, kt = null, Et = null, Mt = null, Ht = null, W = null, V = null, K = { translate: [0, 0], scale: 1 }, bt = null, ot = null, Nt = null, qt = null, k = !1;
  const O = {}, G = {}, j = {};
  let ht = null;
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
  const Wt = () => {
    var z, Z;
    if (ht) {
      if ((z = ht.matches) != null && z.call(ht, "#svggraph,[data-d3-single]")) return ht;
      const I = (Z = ht.querySelector) == null ? void 0 : Z.call(ht, "#svggraph,[data-d3-path]");
      return I || ht;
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
  function Kt(z) {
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
      const L = Array.isArray(z[I]) ? z[I][0] : z[I];
      Z += L + `<a href="${h}/detail/input/resource/` + window.admin_escape(String(L)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    }
    return Z;
  }
  function ft(z) {
    return z.type === "resource" ? "resource" : z.type === "buffer" ? "buffer" : "operation";
  }
  function dt() {
    return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
  }
  function st(z) {
    if (!z || !z.operation || typeof document > "u") return "";
    const Z = document.createElement("div");
    return Z.innerHTML = z.operation, (Z.textContent || "").trim();
  }
  function Lt() {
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
  function Gt() {
    const z = typeof window < "u" ? window.jQuery : null;
    z && z("#grid").find(".table-success").removeClass("table-success");
  }
  function te(z) {
    const { jq: Z, grid: I, ids: L } = Lt();
    if (!Z || !I) return;
    let Ot = null;
    for (const ae of L) {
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
  function Ut(z) {
    const Z = dt();
    Z && (Z.textContent = z.tooltip ? z.tooltip.join(`
`) : z.name, Z.style.display = "block"), te(z.operationNames || [z.name]);
  }
  function nt() {
    const z = dt(), Z = typeof window < "u" ? window.jQuery : null, I = M.event;
    if (!z || !Z || !I) return;
    const L = Z(z).outerWidth(), Ot = Z(z).outerHeight();
    let H = I.clientX + 10, Xt = I.clientY - 32;
    H + L > window.innerWidth && (H = I.clientX - L - 10), Xt + Ot > window.innerHeight && (Xt = I.clientY - Ot - 8), Xt < 0 && (Xt = I.clientY + 16), z.style.left = H + "px", z.style.top = Xt + "px";
  }
  function vt() {
    const z = dt();
    z && (z.style.display = "none"), Gt();
  }
  function gt(z) {
    if (!lt || !W) return;
    const Z = lt.attr("viewBox");
    if (!Z) return;
    const [I, L, Ot, H] = Z.split(/[\s,]+/).map(Number), Xt = K.scale || 1, [At, oe] = K.translate || [0, 0], Me = z.x * Xt + At, ae = z.y * Xt + oe, Tt = 60;
    if (Me > I + Tt && Me < I + Ot - Tt && ae > L + Tt && ae < L + H - Tt)
      return;
    const re = I + Ot / 2 - z.x * Xt, Le = L + H / 2 - z.y * Xt;
    W.translate([re, Le]), K = { translate: [re, Le], scale: Xt };
    const vn = "translate(" + re + "," + Le + ") scale(" + Xt + ")";
    for (const An of [Dt, V])
      An && An.transition().duration(300).attr("transform", vn);
  }
  function xt(z, Z) {
    kt && kt.each(function(I) {
      if (!I || !(I.id === z.id || I.operationNames && I.operationNames.indexOf(Z) >= 0)) return;
      const Ot = M.select(this);
      this.style.setProperty(
        "--node-translate",
        Ot.attr("transform") || "translate(0,0)"
      ), Ot.classed("path-node-highlight", !0);
    });
  }
  function Rt() {
    kt && M.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
  }
  function Vt(z) {
    const Z = typeof window < "u" ? window.jQuery : null;
    if (!Z) return;
    const I = Z("#grid").jqGrid("getRowData", Z(z).attr("id")), L = st(I);
    if (!L || !(L in $)) return;
    const Ot = C[$[L]];
    Ot && (gt(Ot), xt(Ot, L));
  }
  function St(z) {
    const Z = z.currentTarget;
    Nt && clearTimeout(Nt), qt = Z, Nt = setTimeout(() => {
      Nt = null, qt === Z && Vt(Z);
    }, 1e3);
  }
  function ee() {
    Nt && (clearTimeout(Nt), Nt = null), qt = null, Rt();
  }
  function tt() {
    const z = typeof window < "u" ? window.jQuery : null;
    !z || k || (z(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", St), z(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", ee), k = !0);
  }
  function X() {
    const z = typeof window < "u" ? window.jQuery : null;
    !z || !k || (z(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), z(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), k = !1);
  }
  function Yt() {
    const z = Wt();
    if (!z) return null;
    const Z = typeof getComputedStyle == "function" ? getComputedStyle(z) : null, I = Z ? (parseFloat(Z.paddingLeft) || 0) + (parseFloat(Z.paddingRight) || 0) : 0, L = Z ? (parseFloat(Z.paddingTop) || 0) + (parseFloat(Z.paddingBottom) || 0) : 0;
    return {
      el: z,
      width: Math.max(200, (z.clientWidth || 800) - I),
      height: Math.max(150, (z.clientHeight || 400) - L)
    };
  }
  function yt(z) {
    let Z = z.halfW || 52, I = z.halfH || 14;
    return (z.type === "routing" || z.type === "alternate" || z.type === "split") && z.numsuboperations > 0 && (z.type === "alternate" || z.type === "split" ? I = 13 * (2 + z.numsuboperations) : I = 13 * 1.4), [Z, I];
  }
  function Bt() {
    if (!lt) return;
    const z = Yt();
    if (!z) return;
    let Z = 1 / 0, I = -1 / 0, L = 1 / 0, Ot = -1 / 0;
    for (const Tt of C) {
      if (!j[Tt.id]) continue;
      const [re, Le] = yt(Tt);
      Tt.x - re < Z && (Z = Tt.x - re), Tt.x + re > I && (I = Tt.x + re), Tt.y - Le < L && (L = Tt.y - Le), Tt.y + Le > Ot && (Ot = Tt.y + Le);
    }
    if (!isFinite(Z) || !isFinite(L)) return;
    L -= 50;
    const H = 40;
    let Xt = Z - H, At = L - H, oe = I - Z + 2 * H, Me = Ot - L + 2 * H;
    const ae = z.width / z.height;
    if (oe / Me < ae) {
      const Tt = Me * ae;
      Xt -= (Tt - oe) / 2, oe = Tt;
    } else {
      const Tt = oe / ae;
      At -= (Tt - Me) / 2, Me = Tt;
    }
    lt.attr("width", z.width).attr("height", z.height).attr("viewBox", Xt + " " + At + " " + oe + " " + Me), z.el.scrollTop = 0, z.el.scrollLeft = 0;
  }
  function wt() {
    if (!lt) return;
    const z = Yt();
    z && (lt.attr("width", z.width), Bt());
  }
  function jt() {
    if (ot && (clearTimeout(ot), ot = null), !!bt) {
      try {
        bt.disconnect();
      } catch {
      }
      bt = null;
    }
  }
  function ce() {
    jt();
    const z = Wt();
    !z || typeof ResizeObserver > "u" || (bt = new ResizeObserver(() => {
      ot && clearTimeout(ot), ot = setTimeout(() => {
        ot = null, wt();
      }, 120);
    }), bt.observe(z));
  }
  function ye(z, Z) {
    const I = {}, L = [z];
    for (I[z] = !0; L.length; ) {
      const Ot = L.pop();
      for (const H of F) {
        const Xt = H.source.id, At = H.target.id;
        let oe = -1;
        Z ? At === Ot && (oe = Xt) : Xt === Ot && (oe = At), oe >= 0 && !I[oe] && (I[oe] = !0, L.push(oe));
      }
    }
    return I;
  }
  function _e(z) {
    const Z = {};
    for (const I of C) I.level === z && (Z[I.id] = !0);
    return Z;
  }
  function He(z, Z) {
    let I = !0;
    for (; I; ) {
      I = !1;
      for (const L of C) {
        if (!z[L.id] || L.parent < 0) continue;
        const Ot = C[L.parent];
        if (!(!Ot || Ot.type !== "routing")) {
          z[Ot.id] || (z[Ot.id] = !0, I = !0);
          for (const H of C)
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
  function Or(z, Z) {
    let I = !0;
    for (; I; ) {
      I = !1;
      for (const L of C) {
        if (!z[L.id] || L.parent < 0) continue;
        const Ot = C[L.parent];
        if (!Ot || Ot.type !== "routing") continue;
        const H = ye(L.id, !0);
        for (const Xt in H) {
          const At = C[parseInt(Xt)];
          At && At.type === "buffer" && !Z[Xt] && !z[Xt] && (z[Xt] = !0, I = !0);
        }
      }
    }
    return z;
  }
  function Bi(z, Z) {
    let I = !0;
    for (; I; ) {
      I = !1;
      for (const L of C) {
        if (!z[L.id] || !$t(L)) continue;
        const Ot = ye(L.id, !0);
        for (const H in Ot)
          !Z[H] && !z[H] && (z[H] = !0, I = !0);
      }
    }
    return z;
  }
  function Qn(z, Z) {
    for (const I of C) {
      if (I.type !== "resource" || Z && Z[I.id]) continue;
      let L = !0, Ot = !1;
      for (const H of F)
        if (H.type === "load" && H.target.id === I.id && (Ot = !0, !z[H.source.id])) {
          L = !1;
          break;
        }
      Ot && L && (z[I.id] = !0);
    }
    return z;
  }
  function gr(z, Z) {
    let I = !0;
    for (; I; ) {
      I = !1;
      for (const L of C) {
        if (z[L.id] || Z && Z[L.id] || !$t(L)) continue;
        let Ot = !1, H = !0;
        for (const Xt of F) {
          if (Xt.type !== "flow") continue;
          let At = null;
          if (Xt.source.id === L.id && Xt.target.type === "buffer" ? At = Xt.target : Xt.target.id === L.id && Xt.source.type === "buffer" && (At = Xt.source), !!At && (Ot = !0, !z[At.id])) {
            H = !1;
            break;
          }
        }
        Ot && H && (z[L.id] = !0, I = !0);
      }
    }
    return z;
  }
  function Pr(z, Z) {
    for (const I of C) {
      if (I.type !== "buffer" || Z[I.id]) continue;
      let L = !1, Ot = !0;
      for (const H of F)
        if (H.type === "flow" && H.target.id === I.id && $t(H.source) && (L = !0, !z[H.source.id])) {
          Ot = !1;
          break;
        }
      L && Ot && (z[I.id] = !0);
    }
    return z;
  }
  function Ge() {
    for (const L of C) j[L.id] = !0;
    const z = {};
    let Z = null, I = null;
    for (const L in O)
      O[L] && (Z === null || parseFloat(L) < Z) && (Z = parseFloat(L));
    for (const L in G)
      G[L] && (I === null || parseFloat(L) > I) && (I = parseFloat(L));
    if (Z !== null) {
      let L = {};
      const Ot = _e(Z);
      for (const H in Ot) z[H] = !0;
      for (const H in Ot) {
        const Xt = ye(parseInt(H), !0);
        for (const At in Xt) Ot[At] || (L[At] = !0);
      }
      L = He(L, !0), L = Pr(L, z), L = gr(L, z), L = Qn(L, z);
      for (const H in L)
        z[H] || (j[H] = !1);
    }
    if (I !== null) {
      let L = {};
      const Ot = _e(I), H = {};
      for (const Xt in Ot) {
        z[Xt] = !0;
        const At = ye(parseInt(Xt), !0);
        for (const oe in At) H[oe] = !0;
      }
      for (const Xt in Ot) {
        const At = ye(parseInt(Xt), !1);
        for (const oe in At) Ot[oe] || (L[oe] = !0);
      }
      L = He(L, !1), L = Bi(L, H), L = Or(L, H), L = Pr(L, z), L = gr(L, z), L = Qn(L, z);
      for (const Xt in L)
        z[Xt] || (j[Xt] = !1);
    }
    kt && kt.style("display", (L) => j[L.id] ? null : "none"), Et && Et.style(
      "display",
      (L) => j[L.source.id] && j[L.target.id] ? null : "none"
    ), Mt && (Mt.style("display", (L) => {
      for (const Ot in O)
        if (O[Ot] && L.level > parseFloat(Ot)) return "none";
      for (const Ot in G)
        if (G[Ot] && L.level < parseFloat(Ot)) return "none";
      return null;
    }), Mt.selectAll("line.level-upstream-vertical").style(
      "display",
      (L) => L.show_upstream && !O[L.level] ? null : "none"
    ), Mt.selectAll("line.level-downstream-vertical").style(
      "display",
      (L) => L.show_downstream && !G[L.level] ? null : "none"
    )), _r();
  }
  function Fr(z, Z) {
    const I = Z === "upstream" ? O : G;
    if (I[z]) delete I[z];
    else {
      for (const L in I) I[L] && delete I[L];
      I[z] = !0;
    }
    Ge();
  }
  function Re(z, Z) {
    M.event.stopPropagation(), Fr(z.level, Z);
  }
  function Ii(z) {
    if (z.parent >= 0 && z.suboperindex >= 0) {
      const Z = C[z.parent], I = Z && Z.halfW ? 2 * Z.halfW : 105, L = Z && Z.numsuboperations > 0 ? Z.numsuboperations : 1, Ot = 8, H = 4, Xt = (I - 2 * Ot) / L;
      z._subopW = Xt - 2 * H;
    }
    return "translate(" + z.x + " " + z.y + ")";
  }
  function Lr(z) {
    const Z = 2 * z.alpha / 10;
    kt.attr("transform", (I) => {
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
            const L = C[I.parent], Ot = L && L.halfW ? 2 * L.halfW : 105, H = Ot / 2, Xt = 8;
            I.y = C[I.parent].y, I.x = C[I.parent].x - H + Xt + (I.suboperindex - 0.5) * (Ot - 2 * Xt) / C[I.parent].numsuboperations;
          }
        else
          I.x = _t * (0.5 + U - I.level), I.type !== "buffer" && (I.y += (1e3 - I.y) * Z);
      else I.parent < 0 && (I.type !== "resource" && (I.x = _t * (0.5 + U - I.level)), I.y += (1e3 - I.y) * Z);
      return Ii(I);
    }), mr();
  }
  function mr() {
    Et && Et.attr("d", function(z) {
      const Z = z.source, I = z.target, L = (Z.x + I.x) / 2;
      return `M${Z.x},${Z.y} C${L},${Z.y} ${L},${I.y} ${I.x},${I.y}`;
    });
  }
  function _r() {
    if (!Mt) return;
    let z = 1 / 0;
    for (const I of C) {
      let L = I.y;
      I.type === "resource" ? L = I.y - (I.halfH || 14) : (I.type === "routing" || I.type === "alternate" || I.type === "split") && I.numsuboperations && (L = I.type === "routing" ? I.y - 40 : I.y - 13), L < z && (z = L);
    }
    isFinite(z) || (z = 60);
    const Z = z - 40;
    Mt.attr("transform", (I) => "translate(" + I.x + " " + Z + ")");
  }
  function qr(z) {
    const Z = M, I = Wt();
    if (!Z || !I) return;
    C = [], F = [], $ = {}, N = {}, q = {}, P = {}, R = 0, U = 0;
    for (const pt in O) delete O[pt];
    for (const pt in G) delete G[pt];
    const L = z && z.rows || [];
    let Ot = -1;
    const H = {};
    for (const pt of L) {
      const le = pt.operation || pt.item || pt.id;
      if (!le || le in $ && pt.type !== "purchase") continue;
      const ke = parseInt(pt.realdepth) || 0;
      P[ke] = !0, ke < R && (R = ke), ke > U && (U = ke);
      let an = -1;
      pt.parentoper != null && pt.parentoper in $ && (an = $[pt.parentoper]);
      let Ce = "operation";
      (pt.alternate === "true" || pt.alternate === !0) && (Ce = "operation_alternate"), ["alternate", "routing", "split"].includes(pt.type) ? Ce = pt.type : pt.type === "purchase" ? Ce = "itemsupplier" : pt.type === "distribution" && (Ce = pt.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
      const Nn = pt.numsuboperations != null ? Math.abs(parseInt(pt.numsuboperations)) : 0;
      let xe = -1;
      if (Ce === "itemsupplier" && Array.isArray(pt.buffers)) {
        const pe = pt.buffers.map((ge) => ge[0]).sort().join("|");
        pe && pe in H && (xe = H[pe]);
      }
      if (xe < 0)
        Ot += 1, xe = C.push({
          id: Ot,
          level: ke,
          name: le,
          operationNames: [le],
          item: pt.item || le,
          tooltip: pt.type === "purchase" ? [le.replace(" from ", ` from:
`) + " (" + (pt.priority || 1) + ")"] : [le],
          weight: 1,
          type: Ce,
          parent: an,
          suboperindex: pt.suboperation != null ? parseInt(pt.suboperation) : 0,
          numsuboperations: Nn,
          halfW: 52,
          halfH: 13,
          y: 1e3 + Ot,
          charge: an > -1 ? 0 : -200
        }) - 1;
      else if (Ce === "itemsupplier") {
        const pe = le.split(" from "), ge = (pe.length > 1 ? pe[1] : le) + " (" + (pt.priority || 1) + ")", Ye = C[xe];
        Ye.tooltip.indexOf(ge) < 0 && Ye.tooltip.push(ge), Ye.operationNames.indexOf(le) < 0 && Ye.operationNames.push(le);
      }
      if ($[le] = C[xe].id, Array.isArray(pt.blockedby))
        for (const pe of pt.blockedby)
          pe && pe[0] in $ && F.push({ source: C[$[pe[0]]], target: C[xe], type: "depends" });
      if (Array.isArray(pt.blocking))
        for (const pe of pt.blocking)
          pe && pe[0] in $ && F.push({ source: C[xe], target: C[$[pe[0]]], type: "depends" });
      if (Array.isArray(pt.resources))
        for (const pe of pt.resources) {
          const ge = pe && pe[0];
          ge && (ge in N || (Ot += 1, N[ge] = C.push({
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
          }) - 1), F.push({ source: C[xe], target: C[N[ge]], type: "load" }));
        }
      if (Array.isArray(pt.buffers))
        for (const pe of pt.buffers) {
          const ge = pe && pe[0];
          if (!ge) continue;
          const Ye = pe[1] > 0, sn = pe[2] === "infinite", $e = Ye ? ke - 0.5 : ke + 0.5;
          if ($e < R && (R = $e), $e > U && (U = $e), ge in q) {
            const Tn = C[q[ge]];
            Tn.level < $e && (Tn.level = $e), sn && (Tn.infinite = !0), Ye ? F.push({ source: C[xe], target: C[q[ge]], type: "flow" }) : F.push({ source: C[q[ge]], target: C[xe], type: "flow" });
          } else
            Ot += 1, q[ge] = C.push({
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
            }) - 1, Ye ? F.push({ source: C[xe], target: C[q[ge]], type: "flow" }) : F.push({ source: C[q[ge]], target: C[xe], type: "flow" });
        }
    }
    if (!C.length) return;
    let Xt = !0, At = 50;
    for (; Xt && At-- > 0; ) {
      Xt = !1;
      for (const pt of F) {
        if (pt.type !== "flow" && pt.type !== "depends") continue;
        const le = pt.source, ke = pt.target;
        if (pt.type === "depends" && le.parent >= 0 && le.parent === ke.parent) continue;
        let an = le.level;
        le.parent >= 0 && C[le.parent] && (an = Math.max(an, C[le.parent].level));
        let Ce = ke.level;
        if (ke.parent >= 0 && C[ke.parent] && (Ce = Math.max(Ce, C[ke.parent].level)), an > Ce) continue;
        const Nn = le.type === "buffer" || ke.type === "buffer" ? 0.5 : 1, xe = Ce + Nn;
        let pe = le;
        le.parent >= 0 && C[le.parent] && (pe = C[le.parent]), pe.level < xe && (pe.level = xe, xe > U && (U = xe), Xt = !0);
      }
    }
    const oe = {};
    for (const pt of C) oe[pt.level] = !0;
    const Me = Object.keys(oe).map(parseFloat).sort((pt, le) => pt - le), ae = {};
    for (let pt = 0; pt < Me.length; pt++) ae[Me[pt]] = pt * 0.5;
    for (const pt of C) pt.level = ae[pt.level];
    const Tt = {};
    for (const pt in P) {
      const le = parseFloat(pt);
      ae[le] !== void 0 && (Tt[ae[le]] = !0);
    }
    P = Tt, R = Me.length > 0 ? 0 : R, U = Me.length > 0 ? (Me.length - 1) * 0.5 : U, I.innerHTML = "", zt();
    const re = Yt(), Le = re ? re.width : I.clientWidth || 800, vn = 2e3;
    _t = Le / (U - R + 1), _t < 500 && (_t = 500);
    for (const pt of C) pt.x = _t * (0.5 + U - pt.level);
    Ht = Z.layout.force().charge((pt) => pt.charge || -200).linkDistance(70).size([Le, vn]).nodes(C).links(F).start(), lt = Z.select(I).append("svg").attr("width", Le).attr("height", vn).attr("preserveAspectRatio", "xMinYMin meet"), Dt = lt.append("g");
    const An = lt.append("defs"), Ze = (pt, le) => {
      An.append("marker").attr("id", pt).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", le);
    };
    Ze("path-arrow", "#475569"), Ze("path-arrow-load", "#94a3b8"), Et = Dt.selectAll("path.graphlink").data(F).enter().append("path").attr("class", (pt) => "graphlink " + pt.type).attr("fill", "none").attr(
      "stroke",
      (pt) => pt.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
    ).attr("stroke-width", (pt) => pt.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (pt) => pt.type === "load" ? "5,4" : null).attr(
      "marker-end",
      (pt) => pt.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
    ), kt = Dt.selectAll("g.path-node").data(C).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(pt) {
      Z.event && Z.event.defaultPrevented || (window.location.href = `${h}/detail/input/${ft(pt)}/${window.admin_escape(pt.name)}/`);
    }).on("mouseover", function(pt) {
      Ut(pt);
    }).on("mousemove", function() {
      nt();
    }).on("mouseout", function() {
      const pt = M.event;
      pt && pt.relatedTarget && this.contains(pt.relatedTarget) || vt();
    }).call(Ht.drag), kt.filter((pt) => pt.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (pt) => Kt(pt.type)), kt.filter((pt) => pt.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (pt) => Kt(pt.type)), kt.filter((pt) => pt.type !== "resource" && pt.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (pt) => Kt(pt.type)), kt.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text((pt) => pt.name && pt.name.length > 16 ? pt.name.slice(0, 15) + "…" : pt.name), Ht.on("tick", Lr), pn(), W = Z.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
      K = {
        translate: [Z.event.translate[0], Z.event.translate[1]],
        scale: Z.event.scale
      };
      const pt = "translate(" + K.translate + ") scale(" + K.scale + ")";
      Dt.attr("transform", pt), V && V.attr("transform", pt);
    }), lt.call(W).on("dblclick.zoom", null), Ge(), tt(), ce(), Bt();
  }
  function pn(z) {
    const Z = [];
    for (const L in P) Z.push(parseFloat(L));
    Z.sort((L, Ot) => L - Ot);
    const I = [];
    for (let L = 0; L < Z.length; L++)
      I.push({
        level: Z[L],
        x: _t * (0.5 + U - Z[L]),
        y: 900,
        show_upstream: L < Z.length - 1,
        show_downstream: L > 0
      });
    V = lt.append("svg:g"), Mt = V.selectAll("g.level-control").data(I).enter().append("svg:g").attr("class", "level-control").attr("transform", (L) => "translate(" + L.x + " " + L.y + ")"), Mt.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (L) => L.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (L) => Re(L, "upstream")).append("svg:title").text(u("Collapse/expand upstream")), Mt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-horizontal").attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (L) => L.show_upstream ? null : "none").on("click", (L) => Re(L, "upstream")), Mt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-upstream-vertical").attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (L) => L.show_upstream ? null : "none").on("click", (L) => Re(L, "upstream")), Mt.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (L) => L.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (L) => Re(L, "downstream")).append("svg:title").text(u("Collapse/expand downstream")), Mt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-horizontal").attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (L) => L.show_downstream ? null : "none").on("click", (L) => Re(L, "downstream")), Mt.append("svg:line").attr("class", "collapse-control collapse-control-icon level-downstream-vertical").attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (L) => L.show_downstream ? null : "none").on("click", (L) => Re(L, "downstream")), _r();
  }
  return {
    id: "path",
    globals: { reslistfmt: rt },
    mount(z, Z) {
      if (z && (ht = z), Z)
        try {
          qr(Z);
        } catch (I) {
          console.error("Failed to draw the supply path graph", I);
        }
    },
    update(z) {
      if (z)
        try {
          qr(z);
        } catch (Z) {
          console.error("Failed to draw the supply path graph", Z);
        }
    },
    resize: wt,
    destroy(z = null) {
      if (X(), jt(), Nt && (clearTimeout(Nt), Nt = null), qt = null, vt(), Rt(), Ht && Ht.stop(), lt)
        try {
          lt.remove();
        } catch {
        }
      try {
        zn(z || ht);
      } catch {
      }
      kt = null, Et = null, Mt = null, V = null, lt = null, Dt = null, K = { translate: [0, 0], scale: 1 }, (!z || z === ht) && (ht = null);
    }
  };
}
const Nl = {
  pegging: (h) => If(h),
  path: (h) => jf(h)
};
function Hf(h) {
  return !!h && Object.prototype.hasOwnProperty.call(Nl, h);
}
function Uf(h, u) {
  const M = Nl[h];
  return M ? M(u) : null;
}
function Gf(h, u, M) {
  let C;
  if (M.entity === "material") C = "input/buffer";
  else if (M.entity === "capacity") C = "input/resource";
  else if (M.entity === "forecast") {
    const F = M.owner.substring(0, M.owner.lastIndexOf(" - "));
    return h + '<a href="' + window.url_prefix + "/detail/forecast/forecast/" + window.admin_escape(F) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
  } else M.entity === "demand" ? C = "input/demand" : C = "input/operation";
  return window.jQuery.jgrid.htmlEncode(h) + '<a href="' + window.url_prefix + "/detail/" + C + "/" + window.admin_escape(h) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
}
function Yf(h, u, M) {
  const C = window.gettext ? window.gettext("days") : "days";
  let F = 0, $ = 0, N, q = [], P = [];
  if (h === void 0 || h === "" || h === null) return "";
  if (typeof h == "number")
    $ = h, N = Math.sign($);
  else
    switch (N = h.indexOf("-") > -1 ? -1 : 1, q = h.replace(/ +/g, " ").split(" "), q.length === 1 ? (P = h.split(":"), F = 0) : (P = q[1].split(":"), F = q[0] !== "" ? parseFloat(q[0]) : 0), P.length) {
      case 0:
        $ = Math.abs(F) * 86400;
        break;
      case 1:
        $ = Math.abs(F) * 86400 + (P[0] !== "" ? Math.abs(parseFloat(P[0])) : 0);
        break;
      case 2:
        $ = Math.abs(F) * 86400 + (P[0] !== "" ? Math.abs(parseFloat(P[0])) : 0) * 60 + (P[1] !== "" ? parseFloat(P[1]) : 0);
        break;
      default:
        $ = Math.abs(F) * 86400 + (P[0] !== "" ? Math.abs(parseFloat(P[0])) : 0) * 3600 + (P[1] !== "" ? parseFloat(P[1]) : 0) * 60 + (P[2] !== "" ? parseFloat(P[2]) : 0);
    }
  $ = Math.abs($), F = N < 0 ? Math.floor($ / 86400) : Math.ceil($ / 86400);
  let R = "";
  const U = N * F;
  return U <= 0 ? R = '<div class="invStatus" style="background-color: #008000">' : U > 7 ? R = '<div class="invStatus" style="background-color: #f00">' : R = '<div class="invStatus" style="background-color: rgb(255,' + Math.round((1 - U / 7) * 255) + ',0)">', R + (N * F).toString() + " " + C + "</div>";
}
function Wf(h, u, M) {
  const C = parseFloat(M.plannedquantity);
  return (isNaN(C) || parseFloat(M.quantity) - C > 0) && M.status !== "closed" && M.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(h) + "</div>" : window.grid.formatNumber(h);
}
function Vf(h, u, M) {
  const C = parseFloat(M.delay);
  return isNaN(C) || M.status === "closed" || M.status === "canceled" ? "" : C <= 0 ? 'style="background-color: #008000"' : C > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - C / 7) * 255) + ',0)"';
}
function Qf(h, u, M) {
  if (h === void 0 || h === "") return "";
  if (u.colModel.popup) return h;
  let C = "";
  const F = h.length;
  for (let $ = 0; $ < F; $++)
    C !== "" && (C += "&nbsp;&nbsp;"), C += '<span><span class="listdetailkey">' + window.jQuery.jgrid.htmlEncode(h[$][1]) + '</span><a href="' + window.url_prefix + "/detail/auth/group/" + h[$][0] + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="auth/group"></span></a></span>&nbsp;';
  return C;
}
function Xf(h, u, M) {
  return h ? '<a class="text-decoration-underline" href="/uploads/' + h + '" target="_blank">.' + h.split(".").pop().toLowerCase() + '&nbsp;<i class="fa fa-paperclip"></i></a>' : "";
}
function bl(h, u, M) {
  const C = M.app + "/" + M.model;
  return h + '<a href="' + window.url_prefix + "/detail/" + C + "/" + window.admin_escape(h) + '/" onclick="event.stopPropagation()"><span class="ps-2 fa fa-caret-right" role="' + C + '"></span></a>';
}
function dn(h) {
  return window.gettext ? window.gettext(h) : h;
}
function Zf(h, u, M) {
  const C = "<button class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%' onclick='cancelTask(" + M.id + ")'>" + dn("Cancel") + "</button>";
  return h === "Failed" ? "<span class='bg-danger' style='display:block; margin:-5px; line-height:32px'>" + dn("failed") + "</span>" : h === "Waiting" ? dn("waiting") + "&nbsp;&nbsp;" + C : h === "Done" ? dn("done") : h === "Canceled" ? dn("canceled") : M.cancelable === "True" || M.cancelable === !0 ? h + "&nbsp;&nbsp;" + C : h;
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
  const C = M.id, F = "class='btn btn-primary' style='padding:0 0.5em 0 0.5em; font-size:66%'";
  return M.name === "backup" ? "<a " + F + ' href="' + window.url_prefix + "/execute/logdownload/" + C + '/">' + dn("download") + "</a>&nbsp;<a " + F + ` onclick="deletebutton('` + window.url_prefix + "/execute/logdelete/" + C + `/')">` + dn("Delete") + "</a>" : "<a " + F + ' href="' + window.url_prefix + "/execute/logfrepple/" + C + '/">' + dn("view") + "</a>";
}
function td(h) {
  const u = window.interpolate ? window.interpolate(dn("You are about to cancel task %s"), [h]) : dn("You are about to cancel task") + " " + h;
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
const Tl = {
  problem: () => ({ globals: { probfmt: Gf } }),
  demand: () => ({ globals: { delayfmt: Yf, plannedquantitycellattr: Wf } }),
  deliveryorder: () => ({ globals: { enddatecellattr: Vf } }),
  userlist: () => ({ globals: { grouplistformatter: Qf } }),
  commentlist: () => ({ globals: { attachment: Xf, objectfmt: bl } }),
  follower: () => ({ globals: { objectfmt: bl } }),
  execute: () => ({ globals: { status: Zf, logbutton: Kf, cancelTask: td, deletebutton: Jf } }),
  reportlist: () => ({ globals: { reportlink: ed, dont_show_related_objects_for_deletion: !0 } })
};
function nd(h) {
  return !!h && Object.prototype.hasOwnProperty.call(Tl, h);
}
function rd(h, u) {
  const M = Tl[h];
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
}, vd = { class: "d-inline-block" }, yd = ["innerHTML"], wd = { class: "d-inline-block" }, bd = ["innerHTML"], xd = ["value"], Md = ["name"], kd = { class: "dropdown d-inline" }, Sd = {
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
}, $d = ["name", "onClick"], Ed = {
  id: "toolicons",
  class: "col-auto ms-auto ver-align-middle"
}, zd = { class: "d-inline-block" }, Ad = { class: "d-inline-block" }, Nd = { class: "d-inline-block" }, Td = { style: { "text-align": "center" } }, Rd = {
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
    const M = h, C = u, F = fr(), $ = Te(null), N = me(() => M.meta.report || {}), q = me(() => M.meta.preferences || {}), P = me(() => N.value.variableheight !== !1), R = me(
      () => !!N.value.height && (!P.value || !q.value.details || q.value.details === "bottom")
    ), U = me(() => M.meta.permissions || {}), _t = me(() => M.meta.actions || []), lt = me(() => ie(M.meta.title || "")), Dt = me(() => M.meta.help_url), kt = me(() => {
      const tt = M.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(tt).sort().map(
        (Yt) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${Yt}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${ie(It("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    let Et = null, Mt = null;
    const Ht = Te(!1);
    let W = 0, V = 0, K = null;
    const bt = Te(null), ot = me(() => !!(bt.value && bt.value.zoom));
    function Nt() {
      const tt = M.search && M.search.length > 0;
      return M.origin + (tt ? M.search + "&format=json" : "?format=json");
    }
    function qt() {
      const tt = M.meta.colmodel || "";
      return tt.trim() ? new Function("return [" + tt + "];")() : [];
    }
    function k() {
      var tt;
      window.reportkey = M.meta.reportkey, Wo({
        timebuckets: M.meta.timebuckets || [],
        formatNumber: (tt = window.grid) == null ? void 0 : tt.formatNumber
      }), qi(M.meta), window.initialfilter = M.meta.filters || void 0, window.default_sort = M.meta.default_sort || "", window.currency = "", window.actions = {};
      for (const X of _t.value)
        try {
          window.actions[X.name] = new Function(X.function);
        } catch (Yt) {
          console.error("Invalid action function for", X.name, Yt);
        }
      if (M.meta.report_startdate && M.meta.report_enddate) {
        const X = (Yt) => new Date(String(Yt).replace(" ", "T"));
        window.horizonstart = X(M.meta.report_startdate), window.horizonend = X(M.meta.report_enddate), window.viewstart = new Date(window.horizonstart.getTime()), window.viewend = new Date(window.horizonend.getTime());
      }
      if (N.value.isTreeView && Hf(M.meta.report_type) && (bt.value = Uf(M.meta.report_type, {
        prefix: F.prefix,
        t: It,
        d3: Ne,
        graph: En
      }), bt.value && bt.value.globals && Object.assign(window, bt.value.globals)), nd(M.meta.spa_renderer)) {
        const X = rd(M.meta.spa_renderer, {
          prefix: F.prefix,
          t: It
        });
        X && X.globals && Object.assign(window, X.globals);
      }
    }
    function O() {
      const tt = window.jQuery, X = N.value.editable && U.value.haschangeperm, Yt = N.value.editable && N.value.multiselect && !M.meta.is_popup && U.value.hasaddperm, yt = {
        url: Nt(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        colModel: qt(),
        rowNum: M.meta.pagesize,
        rowList: [
          `${M.meta.pagesize}:${M.meta.pagesize}`,
          `${5 * M.meta.pagesize}:${5 * M.meta.pagesize}`,
          `${10 * M.meta.pagesize}:${10 * M.meta.pagesize}`,
          `9999999:${It("All")}`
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
        onPaging: (wt) => window.grid.saveColumnConfiguration(wt),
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
          const wt = document.querySelectorAll('#grid [data-bs-toggle="tooltip"]');
          window.gridTooltipList = [...wt].map(
            (jt) => new window.bootstrap.Tooltip(jt, {
              container: "body",
              trigger: "hover",
              delay: jt.hasAttribute("data-bs-delay") ? JSON.parse(jt.getAttribute("data-bs-delay")) : { show: 500, hide: 1e3 }
            })
          );
        },
        loadError: function(wt) {
          if (wt.status === 401) {
            window.location.reload();
            return;
          }
          wt.status === 200 ? (tt("#curerror").html(It("Warning: no data found")), tt("#grid").clearGridData()) : tt("#curerror").html(It("Error") + ":&nbsp;" + wt.status + "&nbsp;" + wt.statusText);
        },
        loadComplete: function(wt) {
          try {
            wt && wt.meta && F.setReportMeta(M.origin, wt.meta);
          } catch {
          }
          try {
            wt && wt.preferences && (F.preferences = { ...F.preferences || {}, [M.meta.reportkey]: wt.preferences }, qi({ preferences: wt.preferences, favorites: wt.preferences.favorites || {} }));
          } catch {
          }
          M.meta.message_when_empty && (tt("#grid_empty_message").remove(), wt.records === 0 && tt(this).getGridParam("postData").filters === void 0 && tt(this).parent().append(
            `<div id="grid_empty_message" style="text-align:center; margin-top:5em">${M.meta.message_when_empty}</div>`
          )), tt("#curerror").html(""), bt.value && zl(bt.value, wt), window.upload.restoreSelection();
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (wt) => {
              const jt = wt.item[wt.cmName];
              return jt == null || jt === "";
            }
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (wt) => {
              const jt = wt.item[wt.cmName];
              return jt == null || jt === "";
            }
          },
          isnull: {
            operand: "is null",
            text: "is null",
            filter: (wt) => {
              const jt = wt.item[wt.cmName];
              return jt == null || jt === "";
            }
          }
        },
        height: N.value.height && (!P.value || !q.value.details || q.value.details === "bottom") ? q.value.height ? Math.max(150, q.value.height) : N.value.height : Math.max(150, tt(window).height() - tt("#grid").offset().top - (N.value.heightmargin || 85))
      };
      M.meta.is_popup ? yt.onSelectRow = window.grid.setSelectedRow : X ? (yt.cellEdit = !0, yt.cellsubmit = "clientArray", yt.editurl = M.origin, yt.afterEditCell = window.grid.afterEditCell, yt.beforeSaveCell = window.upload.select) : (yt.onSelectRow = null, yt.singleSelectClickMode = "toggle", yt.multiselect = !1), Yt && (yt.multiselect = !0, yt.multiboxonly = !1, yt.noCellSelection = !0, yt.onSelectRow = function() {
        const wt = tt(this).jqGrid("getGridParam", "selarrrow").slice();
        window.grid.markSelectedRow(wt.length), C("row-selected", wt);
      }, yt.onSelectAll = function(wt, jt) {
        C("row-selected", jt ? wt || [] : []);
      }, yt.formatCell = function(wt, jt, ce, ye, _e) {
        return window.editrow = ye, window.editcol = _e, ce;
      }, yt.beforeSelectRow = G), M.meta.filters && (yt.postData = { filters: JSON.stringify(M.meta.filters) }), N.value.isTreeView && Object.assign(yt, {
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
      }), tt("#grid").jqGrid(yt), N.value.frozenColumns > 0 && tt("#grid").jqGrid("setFrozenColumns"), N.value.multiselect && !M.meta.is_popup && tt("#cb_grid.cbox").click(window.grid.markAllRows), X && tt("th").bindFirst("click", window.upload.validateSort);
      const Bt = tt("#curfilter");
      window.grid.getFilterGroup(tt("#grid"), window.initialfilter, !0, Bt);
    }
    function G(tt, X) {
      const Yt = window.jQuery(this), yt = this.rows, Bt = Yt.jqGrid("getGridParam", "selrow");
      if (!X.shiftKey && !X.ctrlKey && !X.target.matches('[type="checkbox"]') && Yt.jqGrid("resetSelection"), !X.shiftKey || !Bt) return !0;
      const wt = yt.namedItem(Bt), jt = yt.namedItem(tt), ce = Yt.jqGrid("getGridParam", "selarrrow"), ye = wt.rowIndex, _e = jt.rowIndex;
      for (let He = Math.min(ye, _e); He <= Math.max(ye, _e); He++)
        He !== jt.rowIndex ? window.jQuery.inArray(yt[He].id, ce) < 0 && Yt.jqGrid("setSelection", yt[He].id, !1) : window.jQuery.inArray(yt[He].id, ce) >= 0 && Yt.jqGrid("setSelection", yt[He].id, !1);
      return !0;
    }
    function j() {
      window.upload.save(M.saveCallback || void 0);
    }
    function ht() {
      window.upload.undo();
    }
    function zt(tt) {
      window.jQuery("#actions").val(tt), window.jQuery("#actions1 span").text(tt), window.grid.runAction(tt);
    }
    function Wt() {
      window.grid.showCopy();
    }
    function $t() {
      window.grid.showUpdate(M.origin);
    }
    function Kt() {
      window.grid.showDelete(M.origin);
    }
    function rt() {
      window.grid.showBucket();
    }
    function ft() {
      window.grid.showExport(!0, M.meta.scenario_permissions);
    }
    function dt() {
      window.grid.showCustomize(!1);
    }
    function st() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(0.5);
    }
    function Lt() {
      window.gantt && window.gantt.zoom && window.gantt.zoom(2);
    }
    function Gt() {
      window.import_show("", void 0, !0);
    }
    function te() {
      window.grid.resetFilter();
    }
    function Ut() {
      window.grid.showFilter();
    }
    function nt(tt) {
      window.grid.showFieldList(tt.target);
    }
    function vt(tt) {
      window.grid.keyDownSearch(tt);
    }
    function gt() {
      const tt = M.meta.model;
      tt && (window.location.href = `${F.prefix}/data/${tt.app_label}/${tt.model_name}/add/`);
    }
    function xt() {
      const tt = window.jQuery, X = document.getElementById("content-main");
      X && (Et = new ResizeObserver(() => {
        tt("#grid").setGridWidth(tt("#content-main").width());
      }), Et.observe(X), Mt = () => {
        let Yt = tt(window).height() - tt("#grid").offset().top - 63;
        Yt < 150 && (Yt = 150), tt("#grid").setGridWidth(tt("#content-main").width()), N.value.height || tt("#grid").setGridHeight(Yt);
      }, tt(window).bind("resize", Mt));
    }
    function Rt(tt) {
      if (R.value) {
        Ht.value = !0, W = tt.clientY, K = document.getElementById("content-main"), V = K ? K.getBoundingClientRect().height : 0;
        try {
          tt.target.setPointerCapture(tt.pointerId);
        } catch {
        }
      }
    }
    function Vt(tt) {
      var yt;
      if (!Ht.value || !K) return;
      const X = Math.max(150, V + (tt.clientY - W));
      K.style.height = X + "px";
      const Yt = (yt = window.jQuery) == null ? void 0 : yt.call(window, "#grid");
      Yt && typeof Yt.setGridHeight == "function" && Yt.setGridHeight(X - 52);
    }
    function St() {
      var tt, X;
      if (Ht.value) {
        Ht.value = !1, K = null;
        try {
          (X = (tt = window.grid) == null ? void 0 : tt.saveColumnConfiguration) == null || X.call(tt);
        } catch {
        }
      }
    }
    function ee() {
      if (!U.value.hasaddperm || typeof window.isDragnDropUploadCapable == "function" && !window.isDragnDropUploadCapable()) return;
      const tt = window.jQuery;
      tt("#content-main").on("dragover", function(X) {
        if (X.originalEvent.dataTransfer.types)
          for (const Yt of X.originalEvent.dataTransfer.types)
            Yt === "Files" && (tt("#content-main").addClass("dropfile"), X.stopPropagation(), X.preventDefault());
      }).on("dragleave", function(X) {
        tt("#content-main").removeClass("dropfile"), X.stopPropagation(), X.preventDefault();
      }).on("drop", function(X) {
        X.originalEvent.dataTransfer.files.length > 0 && (window.import_show("", void 0, !0, void 0, X.originalEvent.dataTransfer.files), X.preventDefault());
      });
    }
    return Qo(async () => {
      if (await Rr(), k(), O(), bt.value && bt.value.init && bt.value.init(), bt.value && $.value)
        try {
          Zo(bt.value, $.value);
        } catch {
        }
      xt(), ee(), window.addEventListener("pointermove", Vt), window.addEventListener("pointerup", St), C("grid-ready");
    }), Di(() => {
      const tt = window.jQuery;
      if (window.gridTooltipList && window.gridTooltipList.length) {
        for (const X of window.gridTooltipList)
          X && typeof X.dispose == "function" && X.dispose();
        window.gridTooltipList = [];
      }
      try {
        Jo(bt.value, $.value);
      } catch {
      }
      bt.value = null, Et && (Et.disconnect(), Et = null), window.removeEventListener("pointermove", Vt), window.removeEventListener("pointerup", St), Mt && (tt(window).unbind("resize", Mt), Mt = null);
      try {
        tt("#grid").data("jqGrid") && tt("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (tt, X) => {
      const Yt = kl("tooltip");
      return Qt(), Jt("div", {
        ref_key: "rootEl",
        ref: $
      }, [
        ct("div", id, [
          ct("div", od, [
            ct("h1", ad, [
              Se(he(lt.value), 1),
              ct("small", null, [
                X[3] || (X[3] = Se("  ", -1)),
                N.value.filterable ? (Qt(), Jt("span", sd, [
                  X[1] || (X[1] = ct("span", { id: "curfilter" }, null, -1)),
                  X[2] || (X[2] = Se("   ", -1)),
                  ct("div", ld, [
                    ct("input", {
                      id: "addsearch",
                      class: "form-control ps-2 pe-2",
                      placeholder: at(It)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: nt,
                      onKeydown: vt
                    }, null, 40, ud),
                    ue((Qt(), Jt("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: Ut
                    }, [...X[0] || (X[0] = [
                      ct("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [Yt, at(It)("Filter editor")]
                    ]),
                    ue((Qt(), Jt("span", cd, [
                      ct("span", { innerHTML: kt.value }, null, 8, fd)
                    ])), [
                      [Yt, at(ie)(at(It)("Bookmark your favorite report configurations"))]
                    ])
                  ]),
                  ue((Qt(), Jt("div", dd, [
                    ct("div", null, [
                      ct("i", {
                        id: "resetfilter",
                        onClick: te,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [Yt, at(ie)(at(It)("clear filters"))]
                  ])
                ])) : be("", !0),
                X[4] || (X[4] = Se("   ", -1)),
                X[5] || (X[5] = ct("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          ct("div", pd, [
            Dt.value ? (Qt(), Jt("h1", hd, [
              ue((Qt(), Jt("a", {
                class: "ms-1",
                href: "/static/doc/" + Dt.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...X[6] || (X[6] = [
                ct("span", { class: "fa fa-question" }, null, -1)
              ])], 8, gd)), [
                [Yt, at(ie)(at(It)("help"))]
              ])
            ])) : be("", !0)
          ])
        ]),
        ct("div", md, [
          ct("div", _d, [
            !N.value.is_popup && N.value.editable && U.value.haschangeperm ? (Qt(), Jt(Cn, { key: 0 }, [
              ue((Qt(), Jt("span", vd, [
                ct("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: j,
                  innerHTML: at(ie)(at(It)("Save"))
                }, null, 8, yd)
              ])), [
                [Yt, at(ie)(at(It)("save changes"))]
              ]),
              ue((Qt(), Jt("span", wd, [
                ct("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: ht,
                  innerHTML: at(ie)(at(It)("Undo"))
                }, null, 8, bd)
              ])), [
                [Yt, at(ie)(at(It)("undo changes"))]
              ]),
              _t.value.length ? (Qt(), Jt(Cn, { key: 0 }, [
                _t.value.length === 1 ? (Qt(), Jt(Cn, { key: 0 }, [
                  ct("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: _t.value[0].name
                  }, null, 8, xd),
                  ct("button", {
                    class: "btn btn-primary",
                    disabled: "",
                    id: "actions1",
                    name: _t.value[0].name
                  }, he(at(ie)(_t.value[0].label)), 9, Md)
                ], 64)) : (Qt(), Jt(Cn, { key: 1 }, [
                  X[7] || (X[7] = ct("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  ct("div", kd, [
                    ct("button", Sd, [
                      ct("span", null, he(at(ie)(at(It)("select action"))), 1)
                    ]),
                    ct("ul", Cd, [
                      (Qt(!0), Jt(Cn, null, Sl(_t.value, (yt) => (Qt(), Jt("li", {
                        key: yt.name
                      }, [
                        ct("a", {
                          class: "dropdown-item",
                          name: yt.name,
                          onClick: Wn((Bt) => zt(yt.name), ["prevent"])
                        }, he(at(ie)(yt.label)), 9, $d)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : be("", !0)
            ], 64)) : be("", !0)
          ]),
          ct("div", Ed, [
            U.value.hasaddperm ? ue((Qt(), Jt("button", {
              key: 0,
              class: "btn btn-sm btn-primary",
              onClick: gt,
              "data-bs-placement": "top"
            }, [...X[8] || (X[8] = [
              ct("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [Yt, at(It)("Create new object")]
            ]) : be("", !0),
            ue((Qt(), Jt("span", zd, [
              U.value.hasaddperm && !N.value.is_popup && N.value.canDuplicate ? (Qt(), Jt("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                disabled: "",
                id: "copy_selected",
                onClick: Wt,
                "data-bs-placement": "top"
              }, [...X[9] || (X[9] = [
                ct("span", { class: "fa fa-copy" }, null, -1)
              ])])) : be("", !0)
            ])), [
              [Yt, at(ie)(at(It)("Copy selected objects"))]
            ]),
            ue((Qt(), Jt("span", Ad, [
              U.value.haschangeperm && !N.value.is_popup ? (Qt(), Jt("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                id: "edit_selected",
                disabled: "",
                onClick: $t,
                "data-bs-placement": "top"
              }, [...X[10] || (X[10] = [
                ct("span", { class: "fa fa-edit" }, null, -1)
              ])])) : be("", !0)
            ])), [
              [Yt, at(It)("Update objects")]
            ]),
            ue((Qt(), Jt("span", Nd, [
              U.value.hasdeleteperm && !N.value.is_popup ? (Qt(), Jt("button", {
                key: 0,
                class: "btn btn-sm btn-primary",
                id: "delete_selected",
                disabled: "",
                "data-bs-placement": "top",
                onClick: Kt
              }, [...X[11] || (X[11] = [
                ct("span", { class: "fa fa-minus" }, null, -1)
              ])])) : be("", !0)
            ])), [
              [Yt, at(ie)(at(It)("Delete selected objects"))]
            ]),
            N.value.hasTimeBuckets ? ue((Qt(), Jt("button", {
              key: 1,
              class: "btn btn-sm btn-primary",
              onClick: rt,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...X[12] || (X[12] = [
              ct("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [Yt, at(ie)(at(It)("set time horizon"))]
            ]) : be("", !0),
            U.value.hasaddperm ? ue((Qt(), Jt("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: Gt
            }, [...X[13] || (X[13] = [
              ct("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [Yt, at(ie)(at(It)("Import CSV or Excel file"))]
            ]) : be("", !0),
            ue((Qt(), Jt("button", {
              class: "btn btn-sm btn-primary",
              onClick: ft,
              "data-bs-placement": "top"
            }, [...X[14] || (X[14] = [
              ct("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [Yt, at(ie)(at(It)("export as CSV or Excel file"))]
            ]),
            ue((Qt(), Jt("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: dt,
              "data-bs-placement": "top"
            }, [...X[15] || (X[15] = [
              ct("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [Yt, at(ie)(at(It)("customize"))]
            ]),
            ot.value ? (Qt(), Jt(Cn, { key: 3 }, [
              ue((Qt(), Jt("button", {
                id: "zoomin",
                class: "btn btn-sm btn-primary",
                onClick: st,
                "data-bs-placement": "top"
              }, [...X[16] || (X[16] = [
                ct("span", { class: "fa fa-search-plus" }, null, -1)
              ])])), [
                [Yt, at(ie)(at(It)("zoom in"))]
              ]),
              ue((Qt(), Jt("button", {
                id: "zoomout",
                class: "btn btn-sm btn-primary",
                onClick: Lt,
                "data-bs-placement": "top"
              }, [...X[17] || (X[17] = [
                ct("span", { class: "fa fa-search-minus" }, null, -1)
              ])])), [
                [Yt, at(ie)(at(It)("zoom out"))]
              ])
            ], 64)) : be("", !0)
          ])
        ]),
        Cl(tt.$slots, "before-table"),
        X[18] || (X[18] = ct("div", {
          class: "row",
          id: "main-row",
          style: { "text-align": "center" }
        }, [
          ct("div", {
            id: "content-main",
            class: "col",
            style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
          }, [
            ct("table", {
              id: "grid",
              class: "table table-striped",
              style: { "background-color": "white" }
            }),
            ct("div", { id: "gridpager" })
          ])
        ], -1)),
        ct("div", Td, [
          ct("span", {
            id: "resize-handle",
            class: "fa fa-bars handle",
            style: $l({ display: R.value ? "inline-block" : "none", touchAction: "none", cursor: "ns-resize" }),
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
function Od({ prefix: h = "", t: u = (F) => F, d3: M = null, graph: C = null } = {}) {
  const F = {}, $ = {};
  let N = [], q = null, P = [], R = [];
  function U(k, O, G) {
    P = k || [], R = O || [], N = G || [];
    for (const j in F) delete F[j];
    for (const j in $) delete $[j];
    for (let j = 0; j < P.length; j++)
      F[j] = P[j].key, $[P[j].key] = j;
  }
  const _t = (k) => window.grid.formatNumber(k), lt = (k) => window.admin_escape(k);
  function Dt(k, O, G) {
    return `${h}/data/input/operationplanmaterial/buffer/${lt(k.buffer)}/?flowdate__gte=${O.colModel.startdate}&flowdate__lt=${O.colModel.enddate}` + (G ? `&${G}` : "") + "&noautofilter";
  }
  function kt(k) {
    return k.batch === void 0 || k.batch === "" ? "" : "&batch=" + lt(k.batch);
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
  function Mt(k, O, G) {
    if (k === "consumedSO" || k === "consumedFcst") {
      const j = k === "consumedSO";
      return `${h}/data/input/deliveryorder/consumed/${lt(O.item)}/${lt(O.location)}/${G.colModel.startdate}/${G.colModel.enddate}/?noautofilter${kt(O)}&orders=${j ? "True" : "False"}`;
    }
    if (k.startsWith("work_in_progress_mo")) {
      let j = "";
      return k === "work_in_progress_mo_confirmed" ? j = "&operationplan__status__in=confirmed,approved,completed&noautofilter" : k === "work_in_progress_mo_proposed" && (j = "&operationplan__status=proposed&noautofilter"), `${h}/data/input/manufacturingorder/operationplanmaterial/${lt(O.item)}/${lt(O.location)}/${G.colModel.enddate}/?noautofilter${kt(O)}${j}`;
    }
    if (k.startsWith("on_order_po") || k === "proposed_ordering") {
      if (k === "proposed_ordering")
        return `${h}/data/input/purchaseorder/?noautofilter&item=${lt(O.item)}&location=${lt(O.location)}&startdate__lt=${G.colModel.enddate}&startdate__gte=${G.colModel.startdate}&status=proposed${kt(O)}`;
      let j = "";
      return k === "on_order_po_confirmed" ? j = "&operationplan__status__in=confirmed,approved,completed" : k === "on_order_po_proposed" && (j = "&operationplan__status=proposed"), `${h}/data/input/purchaseorder/operationplanmaterial/${lt(O.item)}/${lt(O.location)}/${G.colModel.enddate}/?noautofilter${kt(O)}${j}`;
    }
    if (k.startsWith("in_transit_do")) {
      let j = "";
      return k === "in_transit_do_confirmed" ? j = "&operationplan__status__in=confirmed,approved,completed" : k === "in_transit_do_proposed" && (j = "&operationplan__status=proposed"), `${h}/data/input/distributionorder/operationplanmaterial/${lt(O.item)}/${lt(O.location)}/${G.colModel.enddate}/?noautofilter${kt(O)}${j}`;
    }
    if (k === "open_orders" || k === "total_demand") {
      const j = k === "open_orders" ? "due__" : "demand__due__", ht = G.colModel.startdate;
      return `${h}/data/input/demand/?noautofilter&item=${lt(O.item)}&location=${lt(O.location)}&${j}gte=${ht}&${j}${G.colModel.enddate ? "lt" : "lte"}=${G.colModel.enddate}${kt(O)}`;
    }
    if (k === "net_forecast")
      return `${h}/forecast/?noautofilter&item=${lt(O.item)}&location=${lt(O.location)}`;
    if (k === "order_backlog" || k === "forecast_backlog" || k === "total_backlog") {
      const j = k === "forecast_backlog" ? "orders=False&" : "";
      return `${h}/data/input/deliveryorder/?noautofilter&item=${lt(O.item)}&location=${lt(O.location)}&${j}duedate__lt=${G.colModel.enddate}&enddate__gte=${G.colModel.enddate}${kt(O)}`;
    }
    return Et[k] ? Dt(O, G, Et[k]) : null;
  }
  function Ht(k, O, G) {
    const j = k[$.startoh], ht = k[$.safetystock];
    let zt;
    j < 0 && !O.colModel.history ? zt = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,0,0,0.2) 40%, rgba(255,0,0,0.2) 60%, #f0f0f0 100%)">' : j >= ht || ht === 0 || O.colModel.history ? zt = "<div>" : zt = '<div style="margin: -5px; background: linear-gradient(white 0%, rgba(255,' + Math.round(j / ht * 165) + ",0,0.2) 40%, rgba(255," + Math.round(j / ht * 165) + ',0,0.2) 60%, white 100%)">';
    for (const Wt in R) {
      const $t = F[R[Wt]];
      switch ($t) {
        case "startohdoc":
          O.colModel.history || (zt += k[R[Wt]]), zt += "<br>";
          break;
        case "startoh":
          k[R[Wt]] !== null && (j < 0 || !(j >= ht || ht === 0) ? zt += '<span style="color: red; font-weight: bold">' + _t(k[R[Wt]]) + "</span>" : zt += _t(k[R[Wt]])), zt += "<br>";
          break;
        case "safetystock":
          k[R[Wt]] !== null && (zt += _t(k[R[Wt]])), zt += "<br>";
          break;
        case "color":
          O.colModel.history ? zt += "<br>" : k[$.color] !== 0 ? zt += _t(
            G.is_ip_buffer === "True" ? k[$.color] : Math.abs(k[$.color])
          ) + (G.is_ip_buffer === "True" ? " %" : " days " + (k[$.color] < 0 ? "early" : "late")) + "<br>" : zt += "0" + (G.is_ip_buffer === "True" ? " %" : "") + "<br>";
          break;
        default: {
          const Kt = P[R[Wt]];
          if (O.colModel.history) {
            zt += "<br>";
            break;
          }
          if (Kt && Kt.hidden) {
            zt += "<br>";
            break;
          }
          const rt = k[$[$t]];
          if (rt !== 0 && rt !== null && rt !== void 0) {
            const ft = Mt($t, G, O);
            zt += _t(rt) + (ft ? W(ft) : "") + "<br>";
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
    O && (q = O);
    const G = O || q, j = M;
    if (!j) return;
    const ht = C;
    window.jQuery("#curerror").html("");
    const zt = dr(G), Wt = !!zt, $t = Wt ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, Kt = Wt ? zt : null, rt = Wt ? pr(zt, "#graph", "#graph") : { width: Vn(G, "#grid_graph"), height: 80 }, ft = Math.max(rt.width - $t.left - $t.right, 0), dt = rt.height - $t.top - $t.bottom, st = /* @__PURE__ */ new Set();
    for (const gt of R) st.add(P[gt].key);
    const Lt = [];
    let Gt = 0;
    for (const gt in N)
      Lt.push(N[gt].name), Gt = Math.max(N[gt].name.length, Gt);
    const te = j.scale.ordinal().domain(Lt).rangeRoundBands([0, ft], 0), Ut = te.rangeBand();
    !Wt && ht && ht.header && ht.header($t.left, te);
    const nt = j.scale.linear().rangeRound([dt, 0]);
    (Wt ? [Kt] : hr({ hostEl: G, singleEl: zt, single: Wt })).forEach((gt, xt) => {
      window.jQuery(gt).html("");
      const Rt = j.select(gt).append("svg").attr("class", "graphcell").attr("width", ft + $t.left + $t.right).attr("height", dt + $t.top + $t.bottom).append("g").attr("transform", "translate(" + $t.left + "," + $t.top + ")");
      let Vt = 0, St = 0;
      const ee = [];
      for (const yt in N) {
        const Bt = k.rows[xt][N[yt].name];
        ee.push({
          buffer: k.rows[xt].buffer,
          bucket: yt,
          startinv: Bt[$.startoh],
          startohdoc: Bt[$.startohdoc],
          safetystock: Bt[$.safetystock],
          consumed: Bt[$.consumed],
          consumed_proposed: Bt[$.consumed_proposed],
          consumed_confirmed: Bt[$.consumed_confirmed],
          consumedMO: Bt[$.consumedMO],
          consumedDO: Bt[$.consumedDO],
          consumedMO_confirmed: Bt[$.consumedMO_confirmed],
          consumedMO_proposed: Bt[$.consumedMO_proposed],
          consumedDO_confirmed: Bt[$.consumedDO_confirmed],
          consumedDO_proposed: Bt[$.consumedDO_proposed],
          consumedSO: Bt[$.consumedSO],
          consumedFcst: Bt[$.consumedFcst],
          produced: Bt[$.produced],
          produced_confirmed: Bt[$.produced_confirmed],
          produced_proposed: Bt[$.produced_proposed],
          producedMO: Bt[$.producedMO],
          producedDO: Bt[$.producedDO],
          producedPO: Bt[$.producedPO],
          producedMO_proposed: Bt[$.producedMO_proposed],
          producedDO_proposed: Bt[$.producedDO_proposed],
          producedPO_proposed: Bt[$.producedPO_proposed],
          producedMO_confirmed: Bt[$.producedMO_confirmed],
          producedDO_confirmed: Bt[$.producedDO_confirmed],
          producedPO_confirmed: Bt[$.producedPO_confirmed],
          endinv: Bt[$.endoh],
          total_in_progress: Bt[$.total_in_progress],
          work_in_progress_mo: Bt[$.work_in_progress_mo],
          on_order_po: Bt[$.on_order_po],
          in_transit_do: Bt[$.in_transit_do],
          total_demand: Bt[$.total_demand],
          total_backlog: Bt[$.total_backlog],
          reasons: Bt[$.reasons]
        });
        for (const wt of R) {
          const jt = F[wt];
          if (jt === "startoh" || jt === "safetystock" || jt === "consumed" || jt === "produced" || jt === "endoh" || jt === "total_backlog") {
            const ce = Bt[wt];
            ce < St && (St = ce), ce > Vt && (Vt = ce);
          }
        }
      }
      nt.domain([St, Vt]);
      const tt = nt(0);
      let X;
      Rt.selectAll("g").data(ee).enter().append("g").attr("transform", (yt) => "translate(" + te(N[yt.bucket].name) + ",0)").each(function(yt) {
        const Bt = j.select(this);
        if (yt.produced > 0 && st.has("produced")) {
          X = nt(yt.produced);
          const wt = nt(yt.produced_confirmed);
          yt.produced_confirmed > 0 && Bt.append("rect").attr("width", Ut / 2).attr("height", tt - wt).attr("x", Ut / 2).attr("y", wt).style("fill", Fe.producedConfirmed), yt.produced_proposed > 0 && Bt.append("rect").attr("width", Ut / 2).attr("height", wt - X).attr("x", Ut / 2).attr("y", X).style("fill", Fe.produced);
        }
        if (yt.consumed > 0 && st.has("consumed")) {
          X = nt(yt.consumed);
          const wt = nt(yt.consumed_confirmed);
          yt.consumed_confirmed > 0 && Bt.append("rect").attr("width", Ut / 2).attr("height", tt - wt).attr("y", wt).style("fill", Fe.consumedConfirmed), yt.consumed_proposed > 0 && Bt.append("rect").attr("width", Ut / 2).attr("height", wt - X).attr("y", X).style("fill", Fe.consumed);
        }
        Bt.append("rect").attr("height", dt).attr("width", Ut).attr(
          "fill-opacity",
          (wt) => wt.startinv >= 0 && (wt.startinv >= wt.safetystock || wt.safetystock === 0) ? 0 : 0.2
        ).attr("fill", (wt) => wt.startinv < 0 ? "url(#gradient_0)" : wt.startinv >= wt.safetystock || wt.safetystock === 0 ? null : "url(#gradient_undefined)").on("click", function(wt) {
          j.event.defaultPrevented || wt.produced === 0 && wt.consumed === 0 || (window.location = `${h}/data/input/operationplanmaterial/buffer/${lt(wt.buffer)}/?noautofilter&flowdate__gte=${N[wt.bucket].startdate}&flowdate__lt=${N[wt.bucket].enddate}`, j.event.stopPropagation());
        }).on("mouseenter", function(wt) {
          const jt = bt(wt, N[wt.bucket]);
          ht && ht.showTooltip && ht.showTooltip(jt);
        }).on("mouseleave", () => ht && ht.hideTooltip()).on("mousemove", () => ht && ht.moveTooltip());
      }), K(Rt, ee, st, "total_backlog", "total_backlog", Fe.backlog, te, nt, Ut), K(Rt, ee, st, "safetystock", "safetystock", Fe.safetystock, te, nt, Ut), st.has("startoh") ? K(Rt, ee, st, "startoh", "startinv", Fe.inventory, te, nt, Ut) : st.has("endoh") && K(Rt, ee, st, "endoh", "endinv", Fe.inventory, te, nt, Ut);
      const Yt = j.svg.axis().scale(nt).orient("left").tickFormat(j.format("s"));
      if (!Wt && ht && ht.miniAxis)
        Rt.append("g").attr("class", "miniaxis").call(ht.miniAxis.bind(Yt));
      else {
        Rt.append("g").attr("class", "y axis").call(Yt), St < 0 && Vt > 0 && Rt.append("line").attr("x1", 0).attr("x2", ft).attr("y1", nt(0)).attr("y2", nt(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
        const yt = Math.ceil(N.length / ft * Gt * 10) || 1, Bt = [];
        for (const _e in N) _e % yt === 0 && Bt.push(N[_e].name);
        const wt = j.svg.axis().scale(te).tickValues(Bt).orient("bottom");
        Rt.append("g").attr("class", "x axis").attr("transform", "translate(0," + dt + ")").call(wt);
        const jt = [];
        R.includes(parseInt($.startoh)) ? jt.push([u("start inventory"), Fe.inventory]) : R.includes(parseInt($.endoh)) && jt.push([u("end inventory"), Fe.inventory]), R.includes(parseInt($.safetystock)) && jt.push([u("safety stock"), Fe.safetystock]), jt.push([u("consumed"), Fe.consumed]), jt.push([u("consumed confirmed"), Fe.consumedConfirmed]), jt.push([u("produced"), Fe.produced]), jt.push([u("produced confirmed"), Fe.producedConfirmed]), R.includes(parseInt($.total_backlog)) && jt.push([u("total backlog"), Fe.backlog]);
        const ce = Rt.append("g");
        let ye = 0;
        for (const _e of jt)
          ce.append("rect").attr("x", ft + 82).attr("width", 18).attr("height", 18).style("fill", _e[1]).attr("transform", "translate(0," + (ye * 20 + 10) + ")"), ce.append("text").attr("x", ft + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(_e[0]).attr("transform", "translate(0," + (ye * 20 + 10) + ")"), ++ye;
      }
    });
  }
  function K(k, O, G, j, ht, zt, Wt, $t, Kt) {
    if (!G.has(j)) return;
    const rt = M;
    if (!rt) return;
    const ft = rt.svg.line().x((dt) => Wt(N[dt.bucket].name) + Kt / 2).y((dt) => $t(dt[ht]));
    k.append("svg:path").attr("class", "graphline").attr("stroke", zt).attr("d", ft(O));
  }
  function bt(k, O) {
    const G = _t;
    if (O.history)
      return '<div style="text-align:center; font-style:italic">' + u("Archived") + " " + O.name + "</div><table><tr><td>" + u("start inventory") + '</td><td class="text-end">' + G(k.startinv) + "</td></tr><tr><td>" + u("safety stock") + '</td><td class="text-end">' + G(k.safetystock) + "</td></tr></table>";
    let j = '<div style="text-align:center; font-weight:bold">' + O.name + "</div><table><tr><td>" + u("start inventory days of cover") + '</td><td class="text-end">' + k.startohdoc + " " + u("days") + "</td></tr><tr><td>" + u("start inventory") + '</td><td class="text-end">' + G(k.startinv);
    const ht = [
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
    for (const [zt, Wt, $t] of ht)
      Wt && (j += `</td></tr><tr><td>${u(zt)}</td><td class="text-end">${$t} ${G(Wt)}`);
    if (j += "</td></tr><tr><td>" + u("end inventory") + '</td><td class="text-end">= ' + G(k.startinv + k.produced - k.consumed), k.safetystock && (j += "</td></tr><tr><td>" + u("safety stock") + '</td><td class="text-end">' + G(k.safetystock)), k.total_in_progress && (j += "</td></tr><tr><td>" + u("total in progress") + '</td><td class="text-end">' + G(k.total_in_progress)), k.work_in_progress_mo && (j += "</td></tr><tr><td>" + u("work in progress MO") + '</td><td class="text-end">' + G(k.work_in_progress_mo)), k.on_order_po && (j += "</td></tr><tr><td>" + u("on order PO") + '</td><td class="text-end">' + G(k.on_order_po)), k.in_transit_do && (j += "</td></tr><tr><td>" + u("in transit DO") + '</td><td class="text-end">' + G(k.in_transit_do)), k.total_demand && (j += "</td></tr><tr><td>" + u("total demand") + '</td><td class="text-end">' + G(k.total_demand)), k.total_backlog && (j += "</td></tr><tr><td>" + u("total backlog") + '</td><td class="text-end">' + G(k.total_backlog)), j += "</td></tr></table>", k.reasons) {
      j += '<div style="text-align:center; font-weight:bold">' + u("constraints") + '</div><table style="white-space:nowrap">';
      for (const zt of k.reasons) j += "<tr><td>" + zt[0] + "</td><td>" + zt[1] + "</td></tr>";
      j += "</table>";
    }
    return j;
  }
  function ot(k, O) {
    q = k || null, O && V(O, k);
  }
  function Nt(k) {
    k && V(k, q);
  }
  function qt(k) {
    try {
      zn(k || q);
    } catch {
    }
    q = null;
  }
  return { init: U, crosses: Ht, mount: ot, update: Nt, destroy: qt, id_by_field: $, field_by_id: F };
}
function Pd({ prefix: h = "", t: u = ($) => $, dateStyleWithHours: M = !1, d3: C = null, graph: F = null } = {}) {
  let $ = [], N = [], q = {}, P = null;
  function R(W, V, K) {
    N = V || [], $ = K || [], q = {};
    for (const bt of N) q[bt] = 0;
  }
  const U = (W) => window.grid.formatNumber(W), _t = (W) => window.admin_escape(W), lt = () => M;
  function Dt(W, V, K) {
    let bt = "";
    for (const ot in N)
      switch (N[ot]) {
        case 3:
          if (W[3] != 0) {
            const qt = K.type, O = typeof qt < "u" && String(qt).includes("bucket") ? "&operationplan__startdate__gte=" : lt() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=";
            bt += U(W[3]) + `<a href="${h}/data/input/operationplanresource/resource/${_t(K.resource)}/?noautofilter&operationplan__startdate__lt=` + V.colModel.enddate + O + V.colModel.startdate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>';
          } else bt += "0<br>";
          break;
        case 4:
          W[4] > 95 ? bt += '<span class="highutil">' + W[4] + "%</span><br>" : bt += W[4] + "%<br>";
          break;
        default:
          bt += U(W[N[ot]]) + "<br>";
      }
    return bt;
  }
  function kt(W, V = null) {
    V && (P = V);
    const K = V || P, bt = C;
    if (!bt) return;
    const ot = F, Nt = window.jQuery;
    Nt("#curerror").html("");
    const qt = dr(K), k = !!qt, O = k ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, G = k ? pr(qt, "#graph", "#graph") : { width: Vn(K, "#grid_graph"), height: 80 }, j = Math.max(G.width - O.left - O.right, 0), ht = G.height - O.top - O.bottom, zt = [];
    let Wt = 0;
    for (const dt in $)
      zt.push($[dt].name), Wt = Math.max($[dt].name.length, Wt);
    const $t = bt.scale.ordinal().domain(zt).rangeRoundBands([0, j], 0), Kt = $t.rangeBand();
    !k && ot && ot.header && ot.header(O.left, $t);
    const rt = bt.scale.linear().rangeRound([ht, 0]);
    hr({ hostEl: K, singleEl: qt, single: k }).forEach((dt, st) => {
      Nt(dt).html("");
      const Lt = bt.select(dt).append("svg").attr("class", "graphcell").attr("width", j + O.left + O.right).attr("height", ht + O.top + O.bottom).append("g").attr("transform", "translate(" + O.left + "," + O.top + ")");
      let Gt = 0;
      const te = [], Ut = [];
      for (const vt in $) {
        const gt = W.rows[st][$[vt].name];
        te.push({
          resource: W.rows[st].resource,
          type: W.rows[st].type,
          bucket: vt,
          available: gt[0],
          unavailable: gt[1],
          setup: gt[2],
          load: gt[3],
          perc: gt[4],
          load_confirmed: gt[5]
        }), 1 in q ? (gt[0] + gt[1] > Gt && (Gt = gt[0] + gt[1]), gt[1] + gt[2] + gt[3] > Gt && (Gt = gt[1] + gt[2] + gt[3])) : (gt[0] > Gt && (Gt = gt[0]), gt[2] + gt[3] > Gt && (Gt = gt[2] + gt[3]));
      }
      if (rt.domain([0, Gt]), Lt.selectAll("g").data(te).enter().append("g").attr("transform", (vt) => "translate(" + $t($[vt.bucket].name) + ",0)").each(function(vt) {
        const gt = bt.select(this);
        let xt = 0, Rt = 0, Vt = vt.load, St = vt.available - vt.setup - Vt, ee = 0;
        if (St < 0 && (ee = -St, St = 0, Vt = vt.available - vt.setup), vt.unavailable > 0 && 1 in q && (xt = Rt + vt.unavailable, gt.append("rect").attr("width", Kt).attr("y", rt(xt)).attr("height", rt(Rt) - rt(xt)).style("fill", "var(--frepple-color-capacity-unavailable, #F6BD0F)"), Rt = xt), vt.setup > 0 && 2 in q && (xt = Rt + vt.setup, gt.append("rect").attr("width", Kt).attr("y", rt(xt)).attr("height", rt(Rt) - rt(xt)).style("fill", "var(--frepple-color-capacity-setup, #2B95EC)"), Rt = xt), vt.load_confirmed > 0 && 5 in q && (xt = Rt + vt.load_confirmed, gt.append("rect").attr("width", Kt).attr("y", rt(xt)).attr("height", rt(Rt) - rt(xt)).style("fill", "var(--frepple-color-capacity-confirmed, #113C5E)"), Rt = xt), Vt > 0 && 3 in q && (xt = Rt + Vt, 5 in q && (xt -= vt.load_confirmed), gt.append("rect").attr("width", Kt).attr("y", rt(xt)).attr("height", rt(Rt) - rt(xt)).style("fill", "var(--frepple-color-capacity-load, #AFD8F8)"), Rt = xt), ee > 0 && (xt = Rt + ee, gt.append("rect").attr("width", Kt).attr("y", rt(xt)).attr("height", rt(Rt) - rt(xt)).style("fill", "var(--frepple-color-capacity-overload, #FF0000)")), 0 in q) {
          const tt = 1 in q ? vt.available + vt.unavailable : vt.available;
          Ut.push([$t($[vt.bucket].name), rt(tt)]), Ut.push([$t($[vt.bucket].name) + Kt, rt(tt)]);
        }
        gt.append("rect").attr("height", ht).attr("width", Kt).attr("fill-opacity", 0).on("click", function(tt) {
          if (bt.event.defaultPrevented || tt.load + tt.setup == 0) return;
          bt.select("#tooltip").style("display", "none");
          const X = tt.type, Yt = typeof X < "u" && String(X).includes("bucket");
          window.location = `${h}/data/input/operationplanresource/resource/${_t(tt.resource)}/?noautofilter&operationplan__startdate__lt=${$[tt.bucket].enddate}` + (Yt ? "&operationplan__startdate__gte=" : lt() ? "&operationplan__enddate__gt=" : "&operationplan__enddate__gte=") + $[tt.bucket].startdate, bt.event.stopPropagation();
        }).on("mouseenter", function(tt) {
          ot && ot.showTooltip && ot.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + $[tt.bucket].name + "&nbsp;" + tt.perc + "%</div><table><tr><td>" + fn(u("available")) + '</td><td style="text-align:center">' + U(tt.available) + "</td></tr><tr><td>" + fn(u("unavailable")) + '</td><td style="text-align:center">' + U(tt.unavailable) + "</td></tr><tr><td>" + fn(u("setup")) + '</td><td style="text-align:center">' + U(tt.setup) + "</td></tr><tr><td>" + fn(u("load")) + '</td><td style="text-align:center">' + U(tt.load) + "</td></tr><tr><td>" + fn(u("load confirmed")) + '</td><td style="text-align:center">' + U(tt.load_confirmed) + "</td></tr></table>"
          );
        }).on("mouseleave", () => ot && ot.hideTooltip()).on("mousemove", () => ot && ot.moveTooltip());
      }), 0 in q) {
        const vt = bt.svg.line().x((gt) => gt[0]).y((gt) => gt[1]);
        Lt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-capacity-available, #8BBA00)").attr("d", vt(Ut));
      }
      const nt = bt.svg.axis().scale(rt).orient("left").tickFormat(bt.format("s"));
      if (!k)
        ot && ot.miniAxis && Lt.append("g").attr("class", "miniaxis").call(ot.miniAxis.bind(nt));
      else {
        Lt.append("g").attr("class", "y axis").call(nt);
        const vt = Math.ceil($.length / j * Wt * 10) || 1, gt = [];
        for (const ee in $) ee % vt === 0 && gt.push($[ee].name);
        const xt = bt.svg.axis().scale($t).tickValues(gt).orient("bottom");
        Lt.append("g").attr("class", "x axis").attr("transform", "translate(0," + ht + ")").call(xt);
        const Rt = Lt.append("g"), Vt = [
          [fn(u("available")), "var(--frepple-color-capacity-available, #8BBA00)", 0],
          [fn(u("unavailable")), "var(--frepple-color-capacity-unavailable, #F6BD0F)", 1],
          [fn(u("setup")), "var(--frepple-color-capacity-setup, #2B95EC)", 2],
          [fn(u("load")), "var(--frepple-color-capacity-load, #AFD8F8)", 3],
          [fn(u("load confirmed")), "var(--frepple-color-capacity-confirmed, #113C5E)", 4]
        ];
        let St = 0;
        for (const ee of Vt)
          ee[2] >= 0 && !(ee[2] in q) || (Rt.append("rect").attr("x", j + 82).attr("width", 18).attr("height", 18).style("fill", ee[1]).attr("transform", "translate(0," + (St * 20 + 10) + ")"), Rt.append("text").attr("x", j + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(ee[0]).attr("transform", "translate(0," + (St * 20 + 10) + ")"), St += 1);
      }
    });
  }
  function Et(W, V) {
    P = W || null, V && kt(V, W);
  }
  function Mt(W) {
    W && kt(W, P);
  }
  function Ht(W) {
    try {
      zn(W || P);
    } catch {
    }
    P = null;
  }
  return { init: R, crosses: Dt, mount: Et, update: Mt, destroy: Ht };
}
function fn(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
function Fd({ prefix: h = "", t: u = (F) => F, d3: M = null, graph: C = null } = {}) {
  let F = [], $ = null, N = [], q = {};
  function P(Mt, Ht, W) {
    N = Ht || [], F = W || [], q = {};
    for (const V of N) q[V] = 0;
  }
  const R = (Mt) => window.grid.formatNumber(Mt), U = (Mt) => window.admin_escape(Mt);
  function _t(Mt, Ht, W) {
    let V = "";
    for (const K in N)
      switch (N[K]) {
        case 0:
          Mt[N[K]] != 0 ? V += R(Mt[N[K]]) + `<a href="${h}/data/input/demand/?noautofilter&due__gte=` + Ht.colModel.startdate + "&due__lt=" + Ht.colModel.enddate + "&item__name__ico=" + U(W.item) + "&status__in=" + U("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : V += "0<br>";
          break;
        case 2:
          Mt[N[K]] != 0 ? V += R(Mt[N[K]]) + `<a href="${h}/data/input/demand/?noautofilter&deliverydate__gte=` + Ht.colModel.enddate + "&due__lt=" + Ht.colModel.enddate + "&item__name__ico=" + U(W.item) + "&status__in=" + U("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : V += "0<br>";
          break;
        default:
          V += R(Mt[N[K]]) + "<br>";
      }
    return V;
  }
  function lt(Mt, Ht = null) {
    Ht && ($ = Ht);
    const W = Ht || $, V = M;
    if (!V) return;
    const K = C, bt = window.jQuery;
    bt("#curerror").html("");
    const ot = dr(W), Nt = !!ot, qt = Nt ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, k = Nt ? pr(ot, "#graph", "#graph") : { width: Vn(W, "#grid_graph"), height: 80 }, O = Math.max(k.width - qt.left - qt.right, 0), G = k.height - qt.top - qt.bottom, j = [];
    let ht = 0;
    for (const rt in F)
      j.push(F[rt].name), ht = Math.max(F[rt].name.length, ht);
    const zt = V.scale.ordinal().domain(j).rangeRoundBands([0, O], 0), Wt = zt.rangeBand();
    !Nt && K && K.header && K.header(qt.left, zt);
    const $t = V.scale.linear().rangeRound([G, 0]);
    hr({ hostEl: W, singleEl: ot, single: Nt }).forEach((rt, ft) => {
      bt(rt).html("");
      const dt = V.select(rt).append("svg").attr("class", "graphcell").attr("width", O + qt.left + qt.right).attr("height", G + qt.top + qt.bottom).append("g").attr("transform", "translate(" + qt.left + "," + qt.top + ")");
      let st = 0, Lt = 0;
      const Gt = [];
      for (const nt in F) {
        const vt = Mt.rows[ft][F[nt].name];
        Gt.push({
          item: Mt.rows[ft].item,
          bucket: nt,
          demand: vt[0],
          supply: vt[1],
          backlog: vt[2],
          reasons: vt[3]
        }), vt[2] < Lt && 2 in q && (Lt = vt[2]), vt[0] > st && 0 in q && (st = vt[0]), vt[1] > st && 1 in q && (st = vt[1]), vt[2] > st && 2 in q && (st = vt[2]);
      }
      $t.domain([Lt, st]);
      const te = $t(0);
      if (dt.selectAll("g").data(Gt).enter().append("g").attr("transform", (nt) => "translate(" + zt(F[nt.bucket].name) + ",0)").each(function(nt) {
        const vt = V.select(this);
        nt.demand > 0 && 0 in q && vt.append("rect").attr("width", Wt / 2).attr("height", te - $t(nt.demand)).attr("x", Wt / 2).attr("y", $t(nt.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), nt.supply > 0 && 1 in q && vt.append("rect").attr("width", Wt / 2).attr("height", te - $t(nt.supply)).attr("y", $t(nt.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), vt.append("rect").attr("height", G).attr("width", Wt).attr("fill-opacity", 0).on("click", function(gt) {
          V.event.defaultPrevented || gt.demand == 0 && gt.backlog == 0 || (V.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/demand/?noautofilter&deliverydate__gte=${F[gt.bucket].startdate}&due__lt=${F[gt.bucket].enddate}&item__name=${U(gt.item)}&status__in=open,quote`, V.event.stopPropagation());
        }).on("mouseenter", function(gt) {
          let xt = '<div style="text-align:center; font-weight:bold">' + F[gt.bucket].name + "</div><table><tr><td>" + Gn(u("sales orders")) + '</td><td style="text-align:center">' + R(gt.demand) + "</td></tr><tr><td>" + Gn(u("supply")) + '</td><td style="text-align:center">' + R(gt.supply) + "</td></tr><tr><td>" + Gn(u("backlog")) + '</td><td style="text-align:center">' + R(gt.backlog) + "</td></tr></table>";
          if (gt.reasons) {
            xt += '<div style="text-align:center; font-weight:bold">' + Gn(u("constraints")) + '</div><table style="white-space:nowrap">';
            for (const Rt of gt.reasons) xt += "<tr><td>" + Rt[0] + "</td><td>" + Rt[1] + "</td></tr>";
            xt += "</table>";
          }
          K && K.showTooltip(xt);
        }).on("mouseleave", () => K && K.hideTooltip()).on("mousemove", () => K && K.moveTooltip());
      }), 2 in q) {
        const nt = V.svg.line().x((vt) => zt(F[vt.bucket].name) + Wt / 2).y((vt) => $t(vt.backlog));
        dt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", nt(Gt));
      }
      const Ut = V.svg.axis().scale($t).orient("left").tickFormat(V.format("s"));
      if (!Nt && K && K.miniAxis)
        dt.append("g").attr("class", "miniaxis").call(K.miniAxis.bind(Ut));
      else {
        dt.append("g").attr("class", "y axis").call(Ut);
        const nt = Math.ceil(F.length / O * ht * 10) || 1, vt = [];
        for (const St in F) St % nt === 0 && vt.push(F[St].name);
        const gt = V.svg.axis().scale(zt).tickValues(vt).orient("bottom");
        dt.append("g").attr("class", "x axis").attr("transform", "translate(0," + G + ")").call(gt);
        const xt = dt.append("g"), Rt = [
          [1, Gn(u("sales orders")), "var(--frepple-color-consumed, #F6BD0F)"],
          [2, Gn(u("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [3, Gn(u("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let Vt = 0;
        for (const St of Rt)
          St[0] in q && (xt.append("rect").attr("x", O + 82).attr("width", 18).attr("height", 18).style("fill", St[2]).attr("transform", "translate(0," + (Vt * 20 + 10) + ")"), xt.append("text").attr("x", O + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(St[1]).attr("transform", "translate(0," + (Vt * 20 + 10) + ")"), Vt += 1);
      }
    });
  }
  function Dt(Mt, Ht) {
    $ = Mt || null, Ht && lt(Ht, Mt);
  }
  function kt(Mt) {
    Mt && lt(Mt, $);
  }
  function Et(Mt) {
    try {
      zn(Mt || $);
    } catch {
    }
    $ = null;
  }
  return { init: P, crosses: _t, mount: Dt, update: kt, destroy: Et };
}
function Gn(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
function Ld({ prefix: h = "", t: u = (F) => F, d3: M = null, graph: C = null } = {}) {
  let F = [], $ = null, N = [], q = {};
  function P(Mt, Ht, W) {
    N = Ht || [], F = W || [], q = {};
    for (const V of N) q[V] = 0;
  }
  const R = (Mt) => window.grid.formatNumber(Mt), U = (Mt) => window.admin_escape(Mt);
  function _t(Mt, Ht, W) {
    let V = "";
    for (const K in N)
      switch (N[K]) {
        case 1:
          Mt[N[K]] != 0 ? V += R(Mt[N[K]]) + `<a href="${h}/data/input/demand/?noautofilter&due__gte=` + Ht.colModel.startdate + "&due__lt=" + Ht.colModel.enddate + "&item__name=" + U(W.item) + "&status_in=" + U("quote,open") + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : V += "0<br>";
          break;
        case 4:
          Mt[N[K]] != 0 ? V += R(Mt[N[K]]) + `<a href="${h}/data/input/demand/?noautofilter&item__name=` + U(W.item) + "&deliverydate__gte=" + Ht.colModel.enddate + "&due__lt=" + Ht.colModel.enddate + '">&nbsp;<span class="context cross fa fa-caret-right"></span></a><br>' : V += "0<br>";
          break;
        default:
          V += R(Mt[N[K]]) + "<br>";
      }
    return V;
  }
  function lt(Mt, Ht = null) {
    Ht && ($ = Ht);
    const W = Ht || $, V = M;
    if (!V) return;
    const K = C, bt = window.jQuery;
    bt("#curerror").html("");
    const ot = dr(W), Nt = !!ot, qt = Nt ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, k = Nt ? pr(ot, "#graph", "#graph") : { width: Vn(W, "#grid_graph"), height: 80 }, O = Math.max(k.width - qt.left - qt.right, 0), G = k.height - qt.top - qt.bottom, j = [];
    let ht = 0;
    for (const rt in F)
      j.push(F[rt].name), ht = Math.max(F[rt].name.length, ht);
    const zt = V.scale.ordinal().domain(j).rangeRoundBands([0, O], 0), Wt = zt.rangeBand();
    !Nt && K && K.header && K.header(qt.left, zt);
    const $t = V.scale.linear().rangeRound([G, 0]);
    hr({ hostEl: W, singleEl: ot, single: Nt }).forEach((rt, ft) => {
      bt(rt).html("");
      const dt = V.select(rt).append("svg").attr("class", "graphcell").attr("width", O + qt.left + qt.right).attr("height", G + qt.top + qt.bottom).append("g").attr("transform", "translate(" + qt.left + "," + qt.top + ")");
      let st = 0, Lt = 0;
      const Gt = [];
      for (const nt in F) {
        const vt = Mt.rows[ft][F[nt].name];
        Gt.push({
          item: Mt.rows[ft].item,
          bucket: nt,
          forecast: vt[0],
          orders: vt[1],
          demand: vt[2],
          supply: vt[3],
          backlog_o: vt[4],
          backlog_f: vt[5],
          backlog: vt[6],
          reasons: vt[7]
        }), vt[6] < Lt && 6 in q && (Lt = vt[6]), vt[2] > st && 2 in q && (st = vt[2]), vt[3] > st && 3 in q && (st = vt[3]), vt[6] > st && 6 in q && (st = vt[6]);
      }
      $t.domain([Lt, st]);
      const te = $t(0);
      if (dt.selectAll("g").data(Gt).enter().append("g").attr("transform", (nt) => "translate(" + zt(F[nt.bucket].name) + ",0)").on("click", function(nt) {
        V.event.defaultPrevented || nt.orders == 0 && nt.backlog_o == 0 || (V.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/demand/?noautofilter&item__name=${U(nt.item)}&deliverydate__gte=${F[nt.bucket].startdate}&due__lt=${F[nt.bucket].enddate}&status__in=open,quote`, V.event.stopPropagation());
      }).each(function(nt) {
        const vt = V.select(this);
        nt.demand > 0 && 2 in q && vt.append("rect").attr("width", Wt / 2).attr("height", te - $t(nt.demand)).attr("x", Wt / 2).attr("y", $t(nt.demand)).style("fill", "var(--frepple-color-consumed, #F6BD0F)"), nt.supply > 0 && 3 in q && vt.append("rect").attr("width", Wt / 2).attr("height", te - $t(nt.supply)).attr("y", $t(nt.supply)).style("fill", "var(--frepple-color-produced, #2B95EC)"), vt.append("rect").attr("height", G).attr("width", Wt).attr("fill-opacity", 0).on("mouseenter", function() {
          let gt = '<div style="text-align:center; font-weight:bold">' + F[nt.bucket].name + "</div><table>";
          if (nt.forecast != 0 && (gt += "<tr><td>" + on(u("net forecast")) + '</td><td style="text-align:center">' + R(nt.forecast) + "</td></tr>"), nt.orders != 0 && (gt += "<tr><td>" + on(u("sales orders")) + '</td><td style="text-align:center">' + R(nt.orders) + "</td></tr>"), nt.demand == 0 && (gt += "<tr><td>" + on(u("demand")) + '</td><td style="text-align:center">0</td></tr>'), gt += "</td></tr><tr><td>" + on(u("supply")) + '</td><td style="text-align:center">' + R(nt.supply) + "</td></tr>", nt.backlog_o != 0 && (gt += "<tr><td>" + on(u("sales order backlog")) + '</td><td style="text-align:center">' + R(nt.backlog_o) + "</td></tr>"), nt.backlog_f != 0 && (gt += "<tr><td>" + on(u("forecast backlog")) + '</td><td style="text-align:center">' + R(nt.backlog_f) + "</td></tr>"), nt.backlog == 0 && (gt += "<tr><td>" + on(u("backlog")) + '</td><td style="text-align:center">0</td></tr>'), gt += "</table>", nt.reasons) {
            gt += '<div style="text-align:center; font-weight:bold">' + on(u("constraints")) + '</div><table style="white-space:nowrap">';
            for (const xt of nt.reasons) gt += "<tr><td>" + xt[0] + "</td><td>" + xt[1] + "</td></tr>";
            gt += "</table>";
          }
          K && K.showTooltip(gt);
        }).on("mouseleave", () => K && K.hideTooltip()).on("mousemove", () => K && K.moveTooltip());
      }), 6 in q || 4 in q || 5 in q) {
        const nt = V.svg.line().x((vt) => zt(F[vt.bucket].name) + Wt / 2).y((vt) => $t(vt.backlog));
        dt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-backlog, #000000)").attr("d", nt(Gt));
      }
      const Ut = V.svg.axis().scale($t).orient("left").tickFormat(V.format("s"));
      if (!Nt && K && K.miniAxis)
        dt.append("g").attr("class", "miniaxis").call(K.miniAxis.bind(Ut));
      else {
        dt.append("g").attr("class", "y axis").call(Ut);
        const nt = Math.ceil(F.length / O * ht * 10) || 1, vt = [];
        for (const St in F) St % nt === 0 && vt.push(F[St].name);
        const gt = V.svg.axis().scale(zt).tickValues(vt).orient("bottom");
        dt.append("g").attr("class", "x axis").attr("transform", "translate(0," + G + ")").call(gt);
        const xt = dt.append("g"), Rt = [
          [2, on(u("demand")), "var(--frepple-color-consumed, #F6BD0F)"],
          [3, on(u("supply")), "var(--frepple-color-produced, #2B95EC)"],
          [6, on(u("backlog")), "var(--frepple-color-backlog, #000000)"]
        ];
        let Vt = 0;
        for (const St of Rt)
          St[0] in q && (xt.append("rect").attr("x", O + 82).attr("width", 18).attr("height", 18).style("fill", St[2]).attr("transform", "translate(0," + (Vt * 20 + 10) + ")"), xt.append("text").attr("x", O + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(St[1]).attr("transform", "translate(0," + (Vt * 20 + 10) + ")"), Vt += 1);
      }
    });
  }
  function Dt(Mt, Ht) {
    $ = Mt || null, Ht && lt(Ht, Mt);
  }
  function kt(Mt) {
    Mt && lt(Mt, $);
  }
  function Et(Mt) {
    try {
      zn(Mt || $);
    } catch {
    }
    $ = null;
  }
  return { init: P, crosses: _t, mount: Dt, update: kt, destroy: Et };
}
function on(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
function qd({ prefix: h = "", t: u = ($) => $, dateStyleWithHours: M = !1, d3: C = null, graph: F = null } = {}) {
  let $ = [], N = null, q = [], P = {};
  function R(V, K, bt) {
    q = K || [], $ = bt || [], P = {};
    for (const ot of q) P[ot] = 0;
  }
  const U = (V) => window.grid.formatNumber(V), _t = (V) => window.admin_escape(V), lt = (V, K) => `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${_t(V)}${K}`;
  function Dt(V, K, bt) {
    let ot = "";
    for (const Nt in q) {
      const qt = q[Nt], k = bt.operation, O = K.colModel.startdate, G = K.colModel.enddate, j = M ? "lte=" : "lt=", ht = M ? "gt=" : "gte=";
      switch (qt) {
        case 0:
          V[0] != 0 ? ot += U(V[0]) + kt(lt(k, `&startdate__gte=${O}&startdate__lt=${G}&status=proposed`)) : ot += "0";
          break;
        case 1:
          V[1] != 0 ? ot += U(V[1]) + kt(lt(k, `&startdate__gte=${O}&startdate__lt=${G}`)) : ot += "0";
          break;
        case 2:
          V[2] != 0 ? ot += U(V[2]) + kt(lt(k, `&enddate__gte=${O}&enddate__lt=${G}&status=proposed`)) : ot += "0";
          break;
        case 3:
          V[3] != 0 ? ot += U(V[3]) + kt(lt(k, `&enddate__gte=${O}&enddate__lt=${G}`)) : ot += "0";
          break;
        case 4:
          V[4] != 0 ? ot += U(V[4]) + kt(lt(k, `&startdate__${j}${G}&enddate__${ht}${O}&status=proposed`)) : ot += "0";
          break;
        case 5:
          V[5] != 0 ? ot += U(V[5]) + kt(lt(k, `&startdate__${j}${G}&enddate__${ht}${O}`)) : ot += "0";
          break;
        default:
          ot += U(V[qt]);
      }
      ot += "<br>";
    }
    return ot;
  }
  function kt(V) {
    return `&nbsp;<a href="${V}"><span class="context cross fa fa-caret-right"></span></a>`;
  }
  function Et(V, K = null) {
    K && (N = K);
    const bt = K || N, ot = C;
    if (!ot) return;
    const Nt = F, qt = window.jQuery;
    qt("#curerror").html("");
    const k = dr(bt), O = !!k, G = O ? { top: 0, right: 100, bottom: 30, left: 50 } : { top: 0, right: 0, bottom: 0, left: 50 }, j = O ? pr(k, "#graph", "#graph") : { width: Vn(bt, "#grid_graph"), height: 80 }, ht = Math.max(j.width - G.left - G.right, 0), zt = j.height - G.top - G.bottom, Wt = [];
    let $t = 0;
    for (const st in $)
      Wt.push($[st].name), $t = Math.max($[st].name.length, $t);
    const Kt = ot.scale.ordinal().domain(Wt).rangeRoundBands([0, ht], 0), rt = Kt.rangeBand();
    !O && Nt && Nt.header && Nt.header(G.left, Kt);
    const ft = ot.scale.linear().rangeRound([zt, 0]);
    hr({ hostEl: bt, singleEl: k, single: O }).forEach((st, Lt) => {
      qt(st).html("");
      const Gt = ot.select(st).append("svg").attr("class", "graphcell").attr("width", ht + G.left + G.right).attr("height", zt + G.top + G.bottom).append("g").attr("transform", "translate(" + G.left + "," + G.top + ")");
      let te = 0;
      const Ut = [];
      for (const xt in $) {
        const Rt = V.rows[Lt][$[xt].name];
        Ut.push({
          operation: V.rows[Lt].operation,
          bucket: xt,
          proposed_start: Rt[0],
          total_start: Rt[1],
          proposed_end: Rt[2],
          total_end: Rt[3],
          proposed_production: Rt[4],
          total_production: Rt[5]
        }), Rt[1] > te && 1 in P ? te = Rt[1] : Rt[0] > te && 0 in P && (te = Rt[0]), Rt[3] > te && 3 in P ? te = Rt[3] : Rt[2] > te && 2 in P && (te = Rt[2]), Rt[5] > te && 5 in P ? te = Rt[5] : Rt[4] > te && 4 in P && (te = Rt[4]);
      }
      ft.domain([0, te]);
      let nt = 0;
      const vt = [0, 1, 2];
      0 in P || 1 in P ? nt++ : (vt[1]--, vt[2]--), 2 in P || 3 in P ? nt++ : vt[2]--, (4 in P || 5 in P) && nt++, Gt.selectAll("g").data(Ut).enter().append("g").attr("transform", (xt) => "translate(" + Kt($[xt.bucket].name) + ",0)").each(function(xt) {
        const Rt = ot.select(this), Vt = xt.operation, St = $[xt.bucket];
        let ee = ft(0);
        const tt = (X, Yt, yt) => {
          const Bt = Rt.append("rect").attr("width", rt / nt).attr("x", X * rt / nt).attr("y", ee).attr("height", ft(0) - ee).style("fill", Yt);
          return yt && Bt.on("click", yt), Bt;
        };
        if (xt.total_start > xt.proposed_start && 1 in P && (ee = ft(xt.total_start - xt.proposed_start), tt(vt[0], "var(--frepple-color-produced-confirmed, #113C5E)", function() {
          ot.event.defaultPrevented || xt.total_start == 0 || (ot.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${_t(Vt)}&startdate__lt=${St.enddate}&startdate__gte=${St.startdate}`, ot.event.stopPropagation());
        })), xt.proposed_start > 0 && (0 in P || 1 in P)) {
          const X = ft(xt.total_start), Yt = ee;
          ee = X, tt(vt[0], "var(--frepple-color-produced, #2B95EC)", function() {
            ot.event.defaultPrevented || xt.total_start == 0 || (ot.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${_t(Vt)}&startdate__lt=${St.enddate}&startdate__gte=${St.startdate}`, ot.event.stopPropagation());
          }).attr("height", Yt - X);
        }
        if (ee = ft(0), xt.total_production > xt.proposed_production && 5 in P && (ee = ft(xt.total_production - xt.proposed_production), tt(vt[1], "#0C3B00", function() {
          ot.event.defaultPrevented || xt.total_production == 0 || (ot.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${_t(Vt)}&startdate__${M ? "lte=" : "lt="}${St.enddate}&enddate__${M ? "gt=" : "gte="}${St.startdate}`, ot.event.stopPropagation());
        })), xt.proposed_production > 0 && (4 in P || 5 in P)) {
          const X = ft(xt.total_production), Yt = ee;
          ee = X, tt(vt[1], "var(--frepple-color-inventory, #8BBA00)", function() {
            ot.event.defaultPrevented || xt.total_production == 0 || (ot.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${_t(Vt)}&startdate__lt=${St.enddate}&enddate__gt=${St.startdate}`, ot.event.stopPropagation());
          }).attr("height", Yt - X);
        }
        if (ee = ft(0), xt.total_end > xt.proposed_end && 3 in P && (ee = ft(xt.total_end - xt.proposed_end), tt(vt[2], "var(--frepple-color-consumed-confirmed, #7B5E08)", function() {
          ot.event.defaultPrevented || xt.total_end == 0 || (ot.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${_t(Vt)}&enddate__lte=${St.enddate}&enddate__gt=${St.startdate}`, ot.event.stopPropagation());
        })), xt.proposed_end > 0 && (2 in P || 3 in P)) {
          const X = ft(xt.total_end), Yt = ee;
          ee = X, tt(vt[2], "var(--frepple-color-consumed, #F6BD0F)", function() {
            ot.event.defaultPrevented || xt.total_end == 0 || (ot.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${_t(Vt)}&enddate__lte=${St.enddate}&enddate__gt=${St.startdate}`, ot.event.stopPropagation());
          }).attr("height", Yt - X);
        }
        Rt.append("rect").attr("height", zt).attr("width", rt).attr("fill-opacity", 0).on("click", function() {
          ot.event.defaultPrevented || xt.total_start == 0 || (ot.select("#tooltip").style("display", "none"), window.location = `${h}/data/input/manufacturingorder/?noautofilter&operation__name=${_t(Vt)}&startdate__lt=${St.enddate}&enddate__gte=${St.startdate}`, ot.event.stopPropagation());
        }).on("mouseenter", function() {
          Nt && Nt.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + St.name + "</div><table><tr><td>" + Xe(u("proposed starts")) + '</td><td style="text-align:center">' + U(xt.proposed_start) + "</td></tr><tr><td>" + Xe(u("total starts")) + '</td><td style="text-align:center">' + U(xt.total_start) + "</td></tr><tr><td>" + Xe(u("proposed ends")) + '</td><td style="text-align:center">' + U(xt.proposed_end) + "</td></tr><tr><td>" + Xe(u("total ends")) + '</td><td style="text-align:center">' + U(xt.total_end) + "</td></tr><tr><td>" + Xe(u("proposed production")) + '</td><td style="text-align:center">' + U(xt.proposed_production) + "</td></tr><tr><td>" + Xe(u("total production")) + '</td><td style="text-align:center">' + U(xt.total_production) + "</td></tr></table>"
          );
        }).on("mouseleave", () => Nt && Nt.hideTooltip()).on("mousemove", () => Nt && Nt.moveTooltip());
      });
      const gt = ot.svg.axis().scale(ft).orient("left").tickFormat(ot.format("s"));
      if (!O && Nt && Nt.miniAxis)
        Gt.append("g").attr("class", "miniaxis").call(Nt.miniAxis.bind(gt));
      else {
        Gt.append("g").attr("class", "y axis").call(gt);
        const xt = Math.ceil($.length / ht * $t * 10) || 1, Rt = [];
        for (const X in $) X % xt === 0 && Rt.push($[X].name);
        const Vt = ot.svg.axis().scale(Kt).tickValues(Rt).orient("bottom");
        Gt.append("g").attr("class", "x axis").attr("transform", "translate(0," + zt + ")").call(Vt);
        const St = Gt.append("g"), ee = [
          [Xe(u("approved and confirmed starts")), "var(--frepple-color-produced-confirmed, #113C5E)"],
          [Xe(u("proposed starts")), "var(--frepple-color-produced, #2B95EC)"],
          [Xe(u("approved and confirmed ends")), "var(--frepple-color-consumed-confirmed, #7B5E08)"],
          [Xe(u("proposed ends")), "var(--frepple-color-consumed, #F6BD0F)"],
          [Xe(u("approved and confirmed production")), "#0C3B00"],
          [Xe(u("proposed production")), "var(--frepple-color-inventory, #8BBA00)"]
        ];
        let tt = 0;
        for (const X of q)
          St.append("rect").attr("x", ht + 82).attr("width", 18).attr("height", 18).style("fill", ee[X][1]).attr("transform", "translate(0," + (tt * 20 + 10) + ")"), St.append("text").attr("x", ht + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(ee[X][0]).attr("transform", "translate(0," + (tt * 20 + 10) + ")"), tt++;
      }
    });
  }
  function Mt(V, K) {
    N = V || null, K && Et(K, V);
  }
  function Ht(V) {
    V && Et(V, N);
  }
  function W(V) {
    try {
      zn(V || N);
    } catch {
    }
    N = null;
  }
  return { init: R, crosses: Dt, mount: Mt, update: Ht, destroy: W };
}
function Xe(h) {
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
function Ml({ prefix: h = "", t: u = ($) => $, kind: M = "purchase", d3: C = null, graph: F = null } = {}) {
  const $ = xl[M] || xl.purchase;
  let N = [], q = null, P = [], R = {};
  function U(K, bt, ot) {
    P = bt || [], N = ot || [], R = {};
    for (const Nt of P) R[Nt] = 0;
  }
  const _t = (K) => window.grid.formatNumber(K), lt = (K) => window.admin_escape(K), Dt = (K) => K && K.charAt(0).toUpperCase() + K.slice(1);
  function kt(K) {
    let bt = `${h}/data/input/${$.path}/?noautofilter`;
    return $.query.forEach((ot, Nt) => {
      bt += `&${ot}=${lt(K[$.idFields[Nt]])}`;
    }), bt;
  }
  function Et(K, bt, ot) {
    let Nt = "";
    for (const qt in P) {
      const k = P[qt], O = bt.colModel.startdate, G = bt.colModel.enddate;
      let j = null;
      switch (k) {
        case 0:
          j = `&startdate__gte=${O}&startdate__lt=${G}&status=proposed`;
          break;
        case 1:
          j = `&startdate__gte=${O}&startdate__lt=${G}`;
          break;
        case 2:
          j = `&enddate__gte=${O}&enddate__lt=${G}&status=proposed`;
          break;
        case 3:
          j = `&enddate__gte=${O}&enddate__lt=${G}`;
          break;
        case 4:
          j = `&startdate__lt=${G}&enddate__gte=${G}&status=proposed`;
          break;
        case 5:
          j = `&startdate__lt=${G}&enddate__gte=${G}`;
          break;
        default:
          j = null;
      }
      if (j === null) {
        Nt += _t(K[k]) + "<br>";
        continue;
      }
      K[k] != 0 ? Nt += _t(K[k]) + `&nbsp;<a href="${kt(ot)}${j}"><span class="context cross fa fa-caret-right"></span></a><br>` : Nt += "0<br>";
    }
    return Nt;
  }
  function Mt(K, bt = null) {
    bt && (q = bt);
    const ot = bt || q, Nt = C;
    if (!Nt) return;
    const qt = F, k = window.jQuery;
    k("#curerror").html("");
    const O = { top: 0, right: 0, bottom: 0, left: 50 }, G = Math.max(Vn(ot, "#grid_graph") - O.left - O.right, 0), j = 80 - O.top - O.bottom, ht = [];
    let zt = 0;
    for (const rt in N)
      ht.push(N[rt].name), zt = Math.max(N[rt].name.length, zt);
    const Wt = Nt.scale.ordinal().domain(ht).rangeRoundBands([0, G], 0), $t = Wt.rangeBand();
    qt && qt.header && qt.header(O.left, Wt);
    const Kt = Nt.scale.linear().rangeRound([j, 0]);
    k(ot || "#grid").find(".graph").each(function(rt) {
      k(this).html("");
      const ft = Nt.select(this).append("svg").attr("class", "graphcell").attr("width", G + O.left + O.right).attr("height", j + O.top + O.bottom).append("g").attr("transform", "translate(" + O.left + "," + O.top + ")");
      let dt = 0;
      const st = [];
      for (const Ut in N) {
        const nt = K.rows[rt][N[Ut].name];
        st.push({
          _row: K.rows[rt],
          bucket: Ut,
          proposed_start: nt[0],
          total_start: nt[1],
          proposed_end: nt[2],
          total_end: nt[3],
          proposed_x: nt[4],
          total_x: nt[5]
        }), nt[1] > dt && 1 in R ? dt = nt[1] : nt[0] > dt && 0 in R && (dt = nt[0]), nt[3] > dt && 3 in R ? dt = nt[3] : nt[2] > dt && 2 in R && (dt = nt[2]), nt[5] > dt && 5 in R && (dt = nt[5]);
      }
      Kt.domain([0, dt]);
      let Lt = 0;
      const Gt = [0, 1];
      if (0 in R || 1 in R ? Lt++ : Gt[1]--, (2 in R || 3 in R) && Lt++, ft.selectAll("g").data(st).enter().append("g").attr("transform", (Ut) => "translate(" + Wt(N[Ut.bucket].name) + ",0)").each(function(Ut) {
        const nt = Nt.select(this), vt = Ut._row, gt = N[Ut.bucket], xt = `${kt(vt)}&startdate__lt=${gt.enddate}&startdate__gte=${gt.startdate}`, Rt = `${kt(vt)}&enddate__lt=${gt.enddate}&enddate__gte=${gt.startdate}`;
        let Vt = Kt(0);
        const St = (tt, X, Yt) => {
          const yt = nt.append("rect").attr("width", $t / Lt).attr("x", tt * $t / Lt).attr("y", Vt).attr("height", Kt(0) - Vt).style("fill", X);
          return Yt && yt.on("click", Yt), yt;
        }, ee = (tt) => function() {
          Nt.select("#tooltip").style("display", "none"), window.location = tt, Nt.event.stopPropagation();
        };
        if (Ut.total_start > Ut.proposed_start && 1 in R && (Vt = Kt(Ut.total_start - Ut.proposed_start), St(Gt[0], "var(--frepple-color-produced-confirmed, #113C5E)", ee(xt))), Ut.proposed_start > 0 && (0 in R || 1 in R)) {
          const tt = Kt(Ut.total_start), X = Vt;
          Vt = tt, St(Gt[0], "var(--frepple-color-produced, #2B95EC)", ee(xt)).attr("height", X - tt);
        }
        if (Vt = Kt(0), Ut.total_end > Ut.proposed_end && 3 in R && (Vt = Kt(Ut.total_end - Ut.proposed_end), St(Gt[1], "var(--frepple-color-consumed-confirmed, #7B5E08)", ee(Rt))), Ut.proposed_end > 0 && (2 in R || 3 in R)) {
          const tt = Kt(Ut.total_end), X = Vt;
          Vt = tt, St(Gt[1], "var(--frepple-color-consumed, #F6BD0F)", ee(Rt)).attr("height", X - tt);
        }
        nt.append("rect").attr("height", j).attr("width", $t).attr("fill-opacity", 0).on("click", ee(xt)).on("mouseenter", function() {
          qt && qt.showTooltip(
            '<div style="text-align:center; font-weight:bold">' + gt.name + "</div><table><tr><td>" + Dt(u($.labels[0])) + '</td><td style="text-align:center">' + _t(Ut.proposed_start) + "</td></tr><tr><td>" + Dt(u($.labels[1])) + '</td><td style="text-align:center">' + _t(Ut.total_start) + "</td></tr><tr><td>" + Dt(u($.labels[2])) + '</td><td style="text-align:center">' + _t(Ut.proposed_end) + "</td></tr><tr><td>" + Dt(u($.labels[3])) + '</td><td style="text-align:center">' + _t(Ut.total_end) + "</td></tr><tr><td>" + Dt(u($.labels[4])) + '</td><td style="text-align:center">' + _t(Ut.proposed_x) + "</td></tr><tr><td>" + Dt(u($.labels[5])) + '</td><td style="text-align:center">' + _t(Ut.total_x) + "</td></tr></table>"
          );
        }).on("mouseleave", () => qt && qt.hideTooltip()).on("mousemove", () => qt && qt.moveTooltip());
      }), 5 in R) {
        const Ut = Nt.svg.line().x((nt) => Wt(N[nt.bucket].name) + $t / 2).y((nt) => Kt(nt.total_x));
        ft.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", Ut(st));
      }
      const te = Nt.svg.axis().scale(Kt).orient("left").tickFormat(Nt.format("s"));
      ft.append("g").attr("class", "miniaxis").call(qt.miniAxis.bind(te));
    });
  }
  function Ht(K, bt) {
    q = K || null, bt && Mt(bt, K);
  }
  function W(K) {
    K && Mt(K, q);
  }
  function V(K) {
    try {
      zn(K || q);
    } catch {
    }
    q = null;
  }
  return { init: U, crosses: Et, mount: Ht, update: W, destroy: V };
}
function Dd({ prefix: h = "", t: u = (N) => N, store: M = null, extra: C = {}, d3: F = null, graph: $ = null } = {}) {
  let N = [], q = null, P = [], R = [], U = ["", ""];
  const _t = C && C.proxied ? `/svc/${M && M.database || "default"}/` : `${location.protocol}//${C.port}/`, lt = C.token || "";
  function Dt(k, O, G) {
    P = k || [], R = O || [], N = G || [];
    try {
      U = C.currency ? JSON.parse(C.currency) : ["", ""];
    } catch {
      U = ["", ""];
    }
    window.currency = U;
  }
  const kt = (k, O) => window.grid.formatNumber(k, O), Et = (k) => window.admin_escape(k);
  function Mt() {
    const k = window.jQuery, O = window.event;
    if (!O || !O.target) return;
    const G = k(O.target).offset().left, j = k("#grid_frozen").offset().left + k("#grid_frozen").width(), ht = k("#gbox_grid").offset().left + k("#gbox_grid").width();
    if (G < j || G + k(O.target).width() > ht) {
      const zt = k(".ui-jqgrid-bdiv");
      zt.scrollLeft(zt.scrollLeft() + G - j - 3);
    }
  }
  function Ht() {
    const k = window.jQuery, O = [];
    return k(".dirty-cell").each(function() {
      const G = window.jQuery.jgrid.getCellIndex(k(this).closest("td,th")), j = k(this).closest("tr").attr("id"), ht = k("#grid").jqGrid("getRowData", j), zt = k("#grid").jqGrid("getGridParam", "colModel")[G], Wt = k(this).attr("data-measure"), $t = k(this).attr("tabindex");
      O.push({
        id: j,
        item: ht.item,
        location: ht.location,
        customer: ht.customer,
        startdate: zt.startdate,
        enddate: zt.enddate,
        [Wt]: k(this).val() ? k(this).val() : P[R[$t]].defaultvalue
      });
    }), O;
  }
  function W(k) {
    const O = window.jQuery;
    O(k.target).addClass("dirty-cell"), window.upload.select();
  }
  function V(k, O) {
    const G = window.jQuery;
    G.ajax({
      url: _t + "forecast/detail/",
      data: JSON.stringify(k),
      type: "POST",
      headers: { Authorization: "Bearer " + lt },
      contentType: "application/json",
      success: function() {
        window.upload.undo(), G("#save i").addClass("hidden"), G(".ng-dirty").removeClass("ng-dirty"), typeof O < "u" && O();
      },
      error: window.ajaxerror
    });
  }
  function K(k, O, G) {
    let j = "";
    for (const ht in R) {
      const zt = P[R[ht]];
      if (k[0] == 1 && zt.mode_past == "edit" || k[1] == 1 && zt.mode_future == "edit")
        j += '<input type="number" class="w-100 smallpadding" data-measure="' + zt.key + '" value="' + (k[R[ht]] === null ? "" : k[R[ht]]) + '" tabindex="' + ht + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
      else if (k[0] == 1 && zt.mode_past == "view" || k[1] == 1 && zt.mode_future == "view") {
        const Wt = zt.key.includes("backlog") && k[R[ht]] !== null && k[R[ht]] > 0;
        switch (Wt && (j += "<span class='red'>"), zt.formatter == "currency" ? j += U[0] + kt(k[R[ht]], 2) + U[1] : j += kt(k[R[ht]]), Wt && (j += "</span>"), zt.key) {
          case "orderstotal":
          case "orderstotalvalue":
            k[R[ht]] != 0 && (j += `<a href="${h}/forecast/demand/?noautofilter&item__name__ico=` + Et(G.item) + "&location__name__ico=" + Et(G.location) + "&customer__name__ico=" + Et(G.customer) + "&o=5a&due__gte=" + O.colModel.startdate + "&due__lt=" + O.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), k[2] && (j += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + u("Demand outlier") + '"></span>');
            break;
          case "ordersopen":
          case "ordersopenvalue":
            k[R[ht]] != 0 && (j += `<a href="${h}/forecast/demand/?noautofilter&item__name__ico=` + Et(G.item) + "&location__name__ico=" + Et(G.location) + "&customer__name__ico=" + Et(G.customer) + "&o=5a&due__gte=" + O.colModel.startdate + "&due__lt=" + O.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "ordersplanned":
          case "ordersplannedvalue":
            k[1] === 1 && k[R[ht]] != 0 && (j += `<a href="${h}/data/input/deliveryorder/?noautofilter&item=` + Et(G.item) + "&location=" + Et(G.location) + "&cust=" + Et(G.customer) + "&o=5a&enddate__gte=" + O.colModel.startdate + "&enddate__lt=" + O.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
          case "forecastplanned":
          case "forecastplannedvalue":
            k[1] === 1 && k[R[ht]] != 0 && G.hasForecastRecord == "True" && (j += `<a href="${h}/demandpegging/forecast/` + Et(G.forecast) + "/?noautofilter&startdate=" + O.colModel.startdate + "&enddate=" + O.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
            break;
        }
        zt.editable && (j += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), j += "<br>";
      } else
        zt.editable ? j += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : j += '<span class="invisible">-</span><br>';
    }
    return j;
  }
  function bt(k, O = null) {
    O && (q = O);
    const G = O || q, j = F;
    if (!j) return;
    const ht = $, zt = window.jQuery;
    zt("#curerror").html("");
    const Wt = dr(G), $t = !!Wt, Kt = $t ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, rt = $t ? pr(Wt, "#graph", "#graph") : { width: Vn(G, "#grid_graph"), height: 80 }, ft = rt.width - Kt.left - Kt.right, dt = rt.height - Kt.top - Kt.bottom, st = {};
    for (const gt of R) st[P[gt].key] = 0;
    const Lt = [];
    let Gt = 0;
    for (const gt in N)
      Lt.push(N[gt].name), Gt = Math.max(N[gt].name.length, Gt);
    const te = j.scale.ordinal().domain(Lt).rangeRoundBands([0, ft], 0), Ut = te.rangeBand();
    ht && ht.header && ht.header(Kt.left, te);
    const nt = j.scale.linear().rangeRound([dt, 0]);
    hr({ hostEl: G, singleEl: Wt, single: $t }).forEach((gt, xt) => {
      zt(gt).html("");
      const Rt = j.select(gt).append("svg").attr("class", "graphcell").attr("width", ft + Kt.left + Kt.right).attr("height", dt + Kt.top + Kt.bottom).append("g").attr("transform", "translate(" + Kt.left + "," + Kt.top + ")");
      let Vt = 0;
      const St = 0, ee = [];
      for (const yt in N) {
        const Bt = k.rows[xt][N[yt].name], wt = { forecast: k.rows[xt].forecast, bucket: yt };
        for (const jt in P) wt[P[jt].key] = Bt[jt];
        ee.push(wt), wt.forecastoverride > Vt && ("forecastoverride" in st || "forecastoverridevalue" in st) && (Vt = wt.forecastoverride), wt.forecasttotal > Vt && ("forecasttotal" in st || "forecasttotalvalue" in st) && (Vt = wt.forecasttotal), wt.orderstotal > Vt && ("orderstotal" in st || "orderstotalvalue" in st) && (Vt = wt.orderstotal), wt.ordersplanned + wt.forecastplanned > Vt && ("ordersplanned" in st || "ordersplannedvalue" in st) && ("forecastplanned" in st || "forecastplannedvalue" in st) ? Vt = wt.ordersplanned + wt.forecastplanned : wt.ordersplanned > Vt && ("ordersplanned" in st || "ordersplannedvalue" in st) ? Vt = wt.ordersplanned : wt.forecastplanned > Vt && ("forecastplanned" in st || "forecastplannedvalue" in st) && (Vt = wt.forecastplanned), wt.backlog > Vt && ("backlog" in st || "backlogvalue" in st) && (Vt = wt.backlog);
      }
      nt.domain([St, Vt]);
      const tt = nt(0);
      Rt.selectAll("g").data(ee).enter().append("g").attr("transform", (yt) => "translate(" + te(N[yt.bucket].name) + ",0)").each(function(yt) {
        const Bt = j.select(this);
        yt.ordersopen > 0 && ("ordersopen" in st || "ordersopenvalue" in st) && Bt.append("rect").attr("width", Ut / 2).attr("height", tt - nt(yt.ordersopen)).attr("x", Ut / 2).attr("y", nt(yt.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), yt.ordersplanned > 0 && ("ordersplanned" in st || "ordersplannedvalue" in st) && Bt.append("rect").attr("width", Ut / 2).attr("y", nt(yt.ordersplanned)).attr("height", tt - nt(yt.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), yt.forecastplanned > 0 && ("forecastplanned" in st || "forecastplannedvalue" in st) && Bt.append("rect").attr("width", Ut / 2).attr("y", nt(yt.forecastplanned + yt.ordersplanned)).attr("height", nt(yt.ordersplanned) - nt(yt.forecastplanned + yt.ordersplanned)).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), Bt.append("rect").attr("height", dt).attr("width", Ut).attr("fill-opacity", 0).on("click", function() {
          j.event.defaultPrevented || yt.orderstotal === 0 || (j.select("#tooltip").style("display", "none"), window.location = `${h}/forecast/demand/?noautofilter&item__name__ico=` + Et(k.rows[xt].item) + "&location__name__ico=" + Et(k.rows[xt].location) + "&customer__name__ico=" + Et(k.rows[xt].customer) + "&o=5a&due__gte=" + N[yt.bucket].startdate + "&o=5a&due__lt=" + N[yt.bucket].enddate, j.event.stopPropagation());
        }).on("mouseenter", function() {
          let wt = '<div style="text-align:center; font-weight:bold">' + N[yt.bucket].name + "</div><table>";
          for (const jt of R) {
            const ce = P[jt];
            (yt.future == 1 && ce.mode_future != "hide" || yt.past == 1 && ce.mode_past != "hide") && (ce.formatter == "currency" ? wt += "<tr><td>" + ce.name + '</td><td style="text-align:right">' + U[0] + kt(yt[ce.key], 2) + U[1] + "</td></tr>" : wt += "<tr><td>" + ce.name + '</td><td style="text-align:right">' + kt(yt[ce.key]) + "</td></tr>");
          }
          wt += "</table>", ht && ht.showTooltip(wt);
        }).on("mouseleave", () => ht && ht.hideTooltip()).on("mousemove", () => ht && ht.moveTooltip());
      });
      const X = (yt, Bt, wt) => {
        const jt = j.svg.line().x((ce) => te(N[ce.bucket].name) + Ut / 2).y((ce) => nt(Bt(ce)));
        Rt.append("svg:path").attr("class", "graphline").attr("stroke", wt).attr("d", jt(ee));
      };
      ("orderstotal" in st || "orderstotalvalue" in st) && X("orderstotal", (yt) => yt.orderstotal, "var(--frepple-color-orders-total, #8BBA00)"), ("forecasttotal" in st || "forecasttotalvalue" in st || "forecastoverride" in st || "forecastoverridevalue" in st) && (X("forecasttotal", (yt) => yt.future == 1 ? yt.forecasttotal : 0, "var(--frepple-color-forecast, #FF0000)"), X("forecasttotal", (yt) => yt.future != 1 ? yt.forecasttotal : 0, "var(--frepple-color-forecast-past, #FF7B00)")), ("backlog" in st || "backlogvalue" in st) && X("backlog", (yt) => yt.backlog, "#090808");
      const Yt = j.svg.axis().scale(nt).orient("left").tickFormat(j.format("s"));
      if (!$t && ht && ht.miniAxis)
        Rt.append("g").attr("class", "miniaxis").call(ht.miniAxis.bind(Yt));
      else {
        Rt.append("g").attr("class", "y axis").call(Yt);
        const yt = Math.ceil(N.length / ft * Gt * 10) || 1, Bt = [];
        for (const _e in N) _e % yt === 0 && Bt.push(N[_e].name);
        const wt = j.svg.axis().scale(te).tickValues(Bt).orient("bottom");
        Rt.append("g").attr("class", "x axis").attr("transform", "translate(0," + dt + ")").call(wt);
        const jt = Rt.append("g"), ce = [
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
          !(_e[2] in st) && !(_e[2] + "value" in st) || (jt.append("rect").attr("x", ft + 82).attr("width", 18).attr("height", 18).style("fill", _e[1]).attr("transform", "translate(0," + (ye * 20 + 10) + ")"), jt.append("text").attr("x", ft + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(_e[0]).attr("transform", "translate(0," + (ye * 20 + 10) + ")"), ye += 1);
      }
    });
  }
  function ot(k, O) {
    q = k || null, O && bt(O, k);
  }
  function Nt(k) {
    k && bt(k, q);
  }
  function qt(k) {
    try {
      zn(k || q);
    } catch {
    }
    q = null;
  }
  return {
    init: Dt,
    crosses: K,
    mount: ot,
    update: Nt,
    destroy: qt,
    installGlobals() {
      window.assureVisible = Mt, window.getDirtyData = Ht, window.onChange = W, window.saveData = V;
    }
  };
}
function Yn(h) {
  return h && h.charAt(0).toUpperCase() + h.slice(1);
}
const Bd = {
  buffer: (h) => Od(h),
  resource: (h) => Pd(h),
  demand: (h) => Fd(h),
  demand_forecast: (h) => Ld(h),
  operation: (h) => qd(h),
  purchase_order_summary: (h) => Ml({ ...h, kind: "purchase" }),
  distribution_order_summary: (h) => Ml({ ...h, kind: "distribution" }),
  forecast: (h) => Dd(h)
};
function Id(h, u) {
  const M = Bd[h];
  return M ? M(u) : null;
}
const jd = { class: "row mt-3" }, Hd = { class: "col" }, Ud = { style: { position: "relative" } }, Gd = {
  key: 0,
  id: "filterform"
}, Yd = { class: "input-group d-inline-flex w-auto" }, Wd = ["placeholder"], Vd = {
  "data-bs-placement": "top",
  "data-bs-offset": "0,12",
  class: "d-inline-flex"
}, Qd = ["innerHTML"], Xd = {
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
  class: "btn-group",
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
    const u = h, M = fr(), C = $f(), F = Te(null), $ = Te(null), N = me(() => u.meta.report || {}), q = me(() => u.meta.permissions || {}), P = me(() => ie(u.meta.post_title || u.meta.title || "")), R = me(() => u.meta.help_url), U = me(() => u.meta.mode || "table"), _t = me(() => Array.isArray(u.meta.args) && u.meta.args.length > 0);
    let lt = null, Dt = null;
    const kt = me(() => {
      const rt = u.meta.favorites || {};
      return `<ul class="dropdown-menu dropdown-menu-end" id="favoritelist">${Object.keys(rt).sort().map(
        (dt) => `<li><a class="dropdown-item" onclick="event.stopPropagation(); favorite.open(event)">${dt}<div style="float:right"><span class="fa fa-trash-o" onclick="favorite.remove(event)"></span></div></a></li>`
      ).join("")}<li><a class="dropdown-item d-flex"><button id="favoritesave" onclick="favorite.save()" type="button" disabled class="flex-fill btn btn-primary btn-sm me-1">${ie(It("save"))}</button><input class="form-control form-control-sm" id="favoritename" oninput="favorite.check()" type="text" size="15"></a></li></ul><button class="input-group-text" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><div><i class="fa fa-star"></i></div></button>`;
    });
    function Et() {
      const rt = u.search && u.search.length > 0;
      return u.origin + (rt ? u.search + "&format=json" : "?format=json");
    }
    function Mt(rt, ft) {
      return !rt || !rt.trim() ? ft : new Function("return [" + rt + "];")();
    }
    function Ht(rt, ft) {
      return !rt || !rt.trim() ? ft : new Function("return (" + rt + ");")();
    }
    function W() {
      const rt = Mt(u.meta.colmodel, []), ft = u.meta.preferences || {};
      if (U.value === "graph")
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
      const dt = [
        ...rt,
        {
          name: "columns",
          label: " ",
          sortable: !1,
          width: ft.label_width || 150,
          align: "left",
          formatter: window.grid.pivotcolumns,
          search: !1,
          frozen: !0,
          title: !1
        }
      ];
      for (const st of u.meta.timebuckets || [])
        dt.push({
          name: st.name,
          label: st.history ? `<i style="font-weight:normal">${st.name}</i>` : st.name,
          history: !!st.history,
          startdate: st.startdate,
          enddate: st.enddate,
          sortable: !1,
          width: 90,
          align: "center",
          formatter: (Lt, Gt, te) => lt.crosses(Lt, Gt, te),
          search: !1,
          title: !1,
          headerTitle: st.header
        });
      return dt;
    }
    function V() {
      var Gt;
      window.reportkey = u.meta.reportkey, qi(u.meta), window.initialfilter = u.meta.filters || void 0, window.default_sort = u.meta.default_sort || "", window.currency = "";
      const rt = Ht(
        u.meta.cross_list ? "[" + u.meta.cross_list + "]" : "",
        []
      ), ft = Ht(u.meta.cross_idx, []), dt = u.meta.timebuckets || [];
      window.cross = rt, window.cross_idx = ft, window.timebuckets = dt, Wo({ timebuckets: dt, formatNumber: (Gt = window.grid) == null ? void 0 : Gt.formatNumber });
      const st = {
        prefix: M.prefix,
        t: It,
        dateStyleWithHours: !!u.meta.date_style_with_hours,
        store: M,
        extra: u.meta.extra || {},
        d3: Ne,
        graph: En
      }, Lt = u.rendererFactory || ((te) => Id(u.meta.renderer, te));
      lt = El(Lt, st), lt && (lt.init(rt, ft, dt), typeof lt.installGlobals == "function" && lt.installGlobals());
    }
    function K() {
      const rt = window.jQuery, ft = N.value.editable && q.value.haschangeperm, dt = _t.value || U.value === "graph", st = {
        url: Et(),
        datatype: "json",
        jsonReader: { repeatitems: !1 },
        colModel: W(),
        rowNum: u.meta.pagesize,
        rowList: [
          `${u.meta.pagesize}:${u.meta.pagesize}`,
          `${5 * u.meta.pagesize}:${5 * u.meta.pagesize}`,
          `${10 * u.meta.pagesize}:${10 * u.meta.pagesize}`,
          `9999999:${It("All")}`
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
              for (const Gt of window.pivotTooltipList)
                Gt && typeof Gt.dispose == "function" && Gt.dispose();
            window.pivotTooltipList = [];
            const Lt = document.querySelectorAll('#grid .fa-warning[data-bs-toggle="tooltip"]');
            window.pivotTooltipList = [...Lt].map(
              (Gt) => window.bootstrap.Tooltip.getOrCreateInstance(Gt, {
                container: "body",
                trigger: "hover",
                placement: Gt.getAttribute("data-bs-placement") || "left",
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
        onPaging: (Lt) => window.grid.saveColumnConfiguration(Lt),
        autowidth: !0,
        shrinkToFit: U.value !== "table",
        searching: {
          multipleSearch: !0,
          multipleGroup: !0,
          closeOnEscape: !0,
          searchOnEnter: !0,
          searchOperators: !0,
          zIndex: 5e3,
          width: 700
        },
        loadError: function(Lt) {
          if (Lt.status === 401) {
            window.location.reload();
            return;
          }
          rt("#load_grid").show(), Lt.status === 200 ? (rt("#curerror").html(It("Warning: no data found")), rt("#grid").clearGridData()) : rt("#curerror").html(It("Error") + ":&nbsp;" + Lt.status + "&nbsp;" + Lt.statusText);
        },
        customSortOperations: {
          win: {
            operand: "within",
            text: "within days",
            filter: (Lt) => Lt.item[Lt.cmName] === void 0 || Lt.item[Lt.cmName] === null || Lt.item[Lt.cmName] === ""
          },
          ico: {
            operand: "is child of",
            text: "is child of",
            filter: (Lt) => Lt.item[Lt.cmName] === void 0 || Lt.item[Lt.cmName] === null || Lt.item[Lt.cmName] === ""
          }
        },
        height: N.value.height ? N.value.height : Math.max(150, rt(window).height() - rt("#grid").offset().top - N.value.heightmargin)
      };
      ft ? (st.cellsubmit = "clientArray", st.editurl = u.origin, st.beforeSaveCell = window.upload.select) : (st.onSelectRow = function() {
        rt(this).resetSelection();
      }, st.formatCell = function(Lt, Gt, te, Ut, nt) {
        return window.editrow = Ut, window.editcol = nt, te;
      }), u.meta.filters && (st.postData = { filters: JSON.stringify(u.meta.filters) }, st.search = !0), dt && lt && (st.loadComplete = (Lt) => {
        try {
          Lt && Lt.meta && M.setReportMeta(u.origin, Lt.meta);
        } catch {
        }
        try {
          Lt && Lt.preferences && (M.preferences = { ...M.preferences || {}, [u.meta.reportkey]: Lt.preferences }, qi({ preferences: Lt.preferences, favorites: Lt.preferences.favorites || {} }));
        } catch {
        }
        try {
          Zo(lt, F.value, Lt);
        } catch (Gt) {
          console.error("Failed to draw pivot graphs", Gt);
        }
      }), rt("#grid").jqGrid(st), U.value === "table" && rt("#grid").jqGrid("setFrozenColumns"), u.meta.filters && window.grid.getFilterGroup(rt("#grid"), u.meta.filters, !0, rt("#curfilter")), ft && rt("th").bindFirst("click", window.upload.validateSort);
    }
    function bt(rt) {
      u.search && u.search.length;
      const ft = (u.search || "").replace(/[?&]mode=(table|graph)/, ""), dt = `${ft}${ft.length ? "&" : "?"}mode=${rt}`;
      C.push(C.currentRoute.value.path + dt);
    }
    function ot() {
      window.upload.save();
    }
    function Nt() {
      window.upload.undo();
    }
    function qt() {
      window.grid.showBucket();
    }
    function k() {
      window.grid.showExport(!1, u.meta.scenario_permissions);
    }
    function O() {
      window.grid.showCustomize(!0);
    }
    function G() {
      window.import_show("", void 0, !0);
    }
    function j() {
      window.grid.resetFilter();
    }
    function ht() {
      window.grid.showFilter();
    }
    function zt(rt) {
      window.grid.showFieldList(rt.target);
    }
    function Wt(rt) {
      window.grid.keyDownSearch(rt);
    }
    Qo(async () => {
      if (await Rr(), V(), _t.value && $t(), K(), N.value.height) {
        const rt = window.jQuery;
        rt("#grid").gridResize({
          handles: "s",
          minHeight: N.value.height,
          resize: () => {
            clearTimeout(Dt), Dt = setTimeout(() => window.grid.saveColumnConfiguration(), 200);
          }
        });
      }
      window.addEventListener("resize", Kt);
    });
    function $t() {
      var st, Lt;
      const rt = window.jQuery, ft = $.value || (((Lt = (st = F.value) == null ? void 0 : st.querySelector) == null ? void 0 : Lt.call(st, "#graph")) ?? document.getElementById("graph"));
      if (!ft) return;
      const dt = rt(window).height();
      rt(ft).width(rt(window).width() - 60).height(dt > 800 || dt < 550 ? U.value === "graph" ? 360 : 400 : dt - 450);
    }
    function Kt() {
      const rt = window.jQuery;
      (_t.value || U.value === "graph") && rt("#grid").jqGrid("getGridParam", "width") !== rt("#content-main").width() && ($t(), clearTimeout(Dt), Dt = setTimeout(() => rt("#grid").trigger("reloadGrid"), 200)), rt("#grid").setGridWidth(rt("#content-main").width());
    }
    return Di(() => {
      const rt = window.jQuery;
      if (window.removeEventListener("resize", Kt), window.pivotTooltipList && window.pivotTooltipList.length) {
        for (const ft of window.pivotTooltipList)
          ft && typeof ft.dispose == "function" && ft.dispose();
        window.pivotTooltipList = [];
      }
      try {
        Jo(lt, F.value);
      } catch {
      }
      lt = null, Wo();
      try {
        rt("#grid").data("jqGrid") && rt("#grid").jqGrid("GridDestroy");
      } catch {
      }
      window.reportkey = void 0;
    }), (rt, ft) => {
      const dt = kl("tooltip");
      return Qt(), Jt("div", {
        ref_key: "rootEl",
        ref: F
      }, [
        ct("div", jd, [
          ct("div", Hd, [
            ct("h1", Ud, [
              Se(he(P.value), 1),
              ct("small", null, [
                ft[5] || (ft[5] = Se("  ", -1)),
                N.value.filterable && !_t.value ? (Qt(), Jt("span", Gd, [
                  ft[3] || (ft[3] = ct("span", { id: "curfilter" }, null, -1)),
                  ft[4] || (ft[4] = Se("   ", -1)),
                  ct("div", Yd, [
                    ct("input", {
                      id: "addsearch",
                      class: "form-control",
                      placeholder: at(It)("Filter"),
                      role: "searchbox",
                      type: "text",
                      size: "15",
                      onInput: zt,
                      onKeydown: Wt
                    }, null, 40, Wd),
                    ue((Qt(), Jt("button", {
                      class: "input-group-text",
                      type: "button",
                      "data-bs-placement": "top",
                      "data-bs-offset": "0,5",
                      onClick: ht
                    }, [...ft[2] || (ft[2] = [
                      ct("i", { class: "fa fa-filter" }, null, -1)
                    ])])), [
                      [dt, at(It)("Filter editor")]
                    ]),
                    ue((Qt(), Jt("span", Vd, [
                      ct("span", { innerHTML: kt.value }, null, 8, Qd)
                    ])), [
                      [dt, at(ie)(at(It)("Bookmark your favorite report configurations"))]
                    ])
                  ]),
                  ue((Qt(), Jt("div", Xd, [
                    ct("div", null, [
                      ct("i", {
                        id: "resetfilter",
                        onClick: j,
                        class: "fa fa-times fs-6"
                      })
                    ])
                  ])), [
                    [dt, at(ie)(at(It)("clear filters"))]
                  ])
                ])) : be("", !0),
                ft[6] || (ft[6] = Se("   ", -1)),
                ft[7] || (ft[7] = ct("span", { id: "curerror" }, null, -1))
              ])
            ])
          ]),
          ct("div", Zd, [
            R.value ? (Qt(), Jt("h1", Jd, [
              ue((Qt(), Jt("a", {
                class: "ms-1",
                href: "/static/doc/" + R.value,
                target: "_blank",
                "data-bs-placement": "top",
                "data-bs-offset": "0,7"
              }, [...ft[8] || (ft[8] = [
                ct("span", { class: "fa fa-question" }, null, -1)
              ])], 8, Kd)), [
                [dt, at(ie)(at(It)("help"))]
              ])
            ])) : be("", !0)
          ])
        ]),
        ct("div", tp, [
          ct("div", ep, [
            !h.meta.is_popup && N.value.editable && q.value.haschangeperm ? (Qt(), Jt(Cn, { key: 0 }, [
              ue((Qt(), Jt("span", np, [
                ct("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "save",
                  onClick: ot,
                  innerHTML: at(ie)(at(It)("Save"))
                }, null, 8, rp)
              ])), [
                [dt, at(ie)(at(It)("save changes"))]
              ]),
              ue((Qt(), Jt("span", ip, [
                ct("button", {
                  class: "btn btn-primary",
                  disabled: "",
                  id: "undo",
                  onClick: Nt,
                  innerHTML: at(ie)(at(It)("Undo"))
                }, null, 8, op)
              ])), [
                [dt, at(ie)(at(It)("undo changes"))]
              ])
            ], 64)) : be("", !0)
          ]),
          ct("div", ap, [
            N.value.hasTimeBuckets && !_t.value ? (Qt(), Jt("div", sp, [
              ue((Qt(), Jt("button", {
                "data-bs-placement": "top",
                class: pl(["btn", "btn-sm", "btn-primary", U.value === "table" ? "active" : ""]),
                type: "button",
                id: "gridmode",
                name: "mode",
                onClick: ft[0] || (ft[0] = (st) => bt("table"))
              }, [...ft[9] || (ft[9] = [
                ct("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [dt, at(ie)(at(It)("display table"))]
              ]),
              ue((Qt(), Jt("button", {
                "data-bs-placement": "top",
                class: pl(["btn", "btn-sm", "btn-primary", U.value === "graph" ? "active" : ""]),
                type: "button",
                id: "graphmode",
                name: "mode",
                onClick: ft[1] || (ft[1] = (st) => bt("graph"))
              }, [...ft[10] || (ft[10] = [
                ct("span", {
                  class: "fa fa-picture-o fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])], 2)), [
                [dt, at(ie)(at(It)("display graph"))]
              ])
            ])) : be("", !0),
            N.value.hasTimeBuckets ? ue((Qt(), Jt("button", {
              key: 1,
              class: "btn btn-sm btn-primary",
              onClick: qt,
              "data-bs-placement": "top"
            }, [...ft[11] || (ft[11] = [
              ct("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [dt, at(ie)(at(It)("set time horizon"))]
            ]) : be("", !0),
            N.value.editable && q.value.haschangeperm ? ue((Qt(), Jt("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary",
              onClick: G,
              "data-bs-placement": "top"
            }, [...ft[12] || (ft[12] = [
              ct("span", {
                id: "csvimport",
                class: "fa fa-arrow-up"
              }, null, -1)
            ])])), [
              [dt, at(ie)(at(It)("Import CSV or Excel file"))]
            ]) : be("", !0),
            ue((Qt(), Jt("button", {
              class: "btn btn-sm btn-primary",
              onClick: k,
              "data-bs-placement": "top"
            }, [...ft[13] || (ft[13] = [
              ct("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [dt, at(ie)(at(It)("export as CSV or Excel file"))]
            ]),
            ue((Qt(), Jt("button", {
              class: "btn btn-sm btn-primary",
              onClick: O,
              "data-bs-placement": "top"
            }, [...ft[14] || (ft[14] = [
              ct("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [dt, at(ie)(at(It)("customize"))]
            ])
          ])
        ]),
        _t.value ? (Qt(), Jt("div", {
          key: 0,
          ref_key: "singleGraphEl",
          ref: $,
          id: "graph",
          "data-d3-single": "",
          style: { clear: "both", height: "400px", padding: "10px" }
        }, null, 512)) : be("", !0),
        ft[15] || (ft[15] = Sf('<div class="row"><div id="content-main" class="col-md-12" style="min-height:150px;margin-top:0.7em;"><table id="grid" class="table table-striped pivotgrid"></table></div><div id="gridpager" class="col-md-12"></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
      ], 512);
    };
  }
}, up = {
  key: 0,
  class: "alert alert-warning m-2",
  role: "alert"
}, Xp = {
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
    const C = h, F = M, { el: $, renderer: N, error: q, mount: P, update: R, remount: U } = Lf({
      factory: (_t) => C.factory(_t),
      rendererOptions: () => C.rendererOptions,
      data: () => C.data,
      mountArgs: () => C.mountArgs,
      autoResize: C.autoResize,
      onMount: (_t) => {
        F("mounted", _t), F("ready", _t);
      },
      onUpdate: (_t) => F("updated", _t)
    });
    return cr(q, (_t) => {
      _t && F("error", _t);
    }), u({ el: $, renderer: N, mount: P, update: R, remount: U }), (_t, lt) => (Qt(), Jt("div", {
      ref_key: "el",
      ref: $,
      class: "d3-chart",
      style: $l(h.style)
    }, [
      Cl(_t.$slots, "default"),
      at(q) ? (Qt(), Jt("div", up, he(at(It)("Chart could not be rendered.")), 1)) : be("", !0)
    ], 4));
  }
}, cp = {
  id: "timebuckets",
  class: "modal fade",
  role: "dialog",
  tabindex: "-1"
}, fp = { class: "modal-dialog" }, dp = {
  class: "modal-content",
  style: { width: "500px" }
}, pp = { class: "modal-header" }, hp = { class: "modal-title" }, gp = ["aria-label"], mp = { class: "modal-body" }, _p = {
  class: "row",
  style: { "padding-bottom": "15px" }
}, vp = { class: "col" }, yp = {
  class: "dropdown",
  style: { display: "inline" }
}, wp = {
  class: "form-control d-inline w-auto dropdown-toggle",
  type: "button",
  id: "horizonbuckets1",
  "data-bs-toggle": "dropdown",
  "aria-haspopup": "true",
  "aria-expanded": "true"
}, bp = {
  class: "dropdown-menu",
  id: "horizonbucketsul"
}, xp = ["onClick"], Mp = { class: "row mb-3" }, kp = { class: "col" }, Sp = ["checked"], Cp = { class: "row" }, $p = { class: "col" }, Ep = ["checked"], zp = {
  class: "dropdown",
  style: { display: "inline" }
}, Ap = {
  style: { "padding-left": "6px", "padding-right": "6px" },
  class: "form-control w-auto d-inline dropdown-toggle",
  type: "button",
  id: "horizonunit1",
  "data-bs-toggle": "dropdown",
  "aria-haspopup": "true",
  "aria-expanded": "false"
}, Np = {
  class: "dropdown-menu",
  id: "horizonunitul",
  style: { top: "auto" }
}, Tp = { class: "modal-footer justify-content-between" }, Rp = {
  type: "button",
  class: "btn btn-secondary",
  "data-bs-dismiss": "modal"
}, Zp = {
  __name: "TimeBucketsModal",
  setup(h) {
    const u = fr(), { horizon: M } = kf(u), C = me(() => M.value.buckets || []), F = Te(M.value.user.horizonbuckets || ""), $ = Te(M.value.user.horizonstart || ""), N = Te(M.value.user.horizonend || ""), q = Te(!!M.value.user.horizontype), P = Te(M.value.user.horizonbefore || 0), R = Te(M.value.user.horizonlength || 12), U = Te(M.value.user.horizonunit || "day"), _t = me(() => U.value === "week" ? It("weeks") : U.value === "month" ? It("months") : It("days"));
    cr(
      () => M.value.user,
      (Dt) => {
        Dt && (F.value = Dt.horizonbuckets || F.value, $.value = Dt.horizonstart || $.value, N.value = Dt.horizonend || N.value, q.value = !!Dt.horizontype, P.value = Dt.horizonbefore ?? P.value, R.value = Dt.horizonlength ?? R.value, U.value = Dt.horizonunit || U.value);
      }
    );
    async function lt() {
      try {
        await u.saveHorizon({
          horizonbuckets: F.value,
          horizonstart: $.value || "",
          horizonend: N.value || "",
          horizontype: q.value ? "1" : "0",
          horizonbefore: String(P.value ?? 0),
          horizonlength: String(R.value ?? 1),
          horizonunit: U.value
        });
      } catch (Dt) {
        console.error("Failed to save the time horizon", Dt);
      }
      window.location.reload();
    }
    return (Dt, kt) => (Qt(), Jt("div", cp, [
      ct("div", fp, [
        ct("div", dp, [
          ct("div", pp, [
            ct("h5", hp, he(at(ie)(at(It)("time buckets"))), 1),
            ct("button", {
              type: "button",
              class: "btn-close",
              "data-bs-dismiss": "modal",
              "aria-label": at(It)("Close")
            }, null, 8, gp)
          ]),
          ct("div", mp, [
            ct("div", _p, [
              ct("div", vp, [
                Se(he(at(ie)(at(It)("bucket size"))) + "   ", 1),
                ct("div", yp, [
                  ct("button", wp, [
                    Se(he(F.value) + "  ", 1),
                    kt[9] || (kt[9] = ct("span", { class: "caret" }, null, -1))
                  ]),
                  ct("ul", bp, [
                    (Qt(!0), Jt(Cn, null, Sl(C.value, (Et) => (Qt(), Jt("li", { key: Et }, [
                      ct("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: Wn((Mt) => F.value = Et, ["prevent"])
                      }, he(at(It)(Et)), 9, xp)
                    ]))), 128))
                  ])
                ])
              ])
            ]),
            ct("div", Mp, [
              ct("div", kp, [
                ct("input", {
                  type: "radio",
                  class: "ms-0 form-check-input align-text-bottom",
                  name: "horizontype",
                  value: "0",
                  checked: !q.value,
                  onChange: kt[0] || (kt[0] = (Et) => q.value = !1)
                }, null, 40, Sp),
                Se("   " + he(at(ie)(at(It)("from"))) + "  ", 1),
                ue(ct("input", {
                  name: "horizonstart",
                  type: "date",
                  class: "form-control w-auto d-inline",
                  "onUpdate:modelValue": kt[1] || (kt[1] = (Et) => $.value = Et)
                }, null, 512), [
                  [Pi, $.value]
                ]),
                Se("  " + he(at(It)("till")) + "  ", 1),
                ue(ct("input", {
                  name: "horizonend",
                  type: "date",
                  class: "form-control w-auto d-inline",
                  "onUpdate:modelValue": kt[2] || (kt[2] = (Et) => N.value = Et)
                }, null, 512), [
                  [Pi, N.value]
                ])
              ])
            ]),
            ct("div", Cp, [
              ct("div", $p, [
                ct("input", {
                  type: "radio",
                  class: "ms-0 form-check-input align-text-bottom",
                  name: "horizontype",
                  value: "1",
                  checked: q.value,
                  onChange: kt[3] || (kt[3] = (Et) => q.value = !0)
                }, null, 40, Ep),
                Se("   " + he(at(ie)(at(It)("from"))) + " ", 1),
                ue(ct("input", {
                  style: { width: "4.5em" },
                  name: "horizonbefore",
                  type: "number",
                  class: "form-control d-inline arrows ps-2 pe-2",
                  min: "0",
                  max: "99",
                  "onUpdate:modelValue": kt[4] || (kt[4] = (Et) => P.value = Et)
                }, null, 512), [
                  [
                    Pi,
                    P.value,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                Se("  " + he(at(It)("before till")) + " ", 1),
                ue(ct("input", {
                  style: { width: "4.5em" },
                  name: "horizonlength",
                  type: "number",
                  class: "form-control d-inline arrows ps-2 pe-2",
                  min: "1",
                  max: "99",
                  "onUpdate:modelValue": kt[5] || (kt[5] = (Et) => R.value = Et)
                }, null, 512), [
                  [
                    Pi,
                    R.value,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                kt[10] || (kt[10] = Se("  ", -1)),
                ct("div", zp, [
                  ct("button", Ap, he(_t.value), 1),
                  ct("ul", Np, [
                    ct("li", null, [
                      ct("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: kt[6] || (kt[6] = Wn((Et) => U.value = "day", ["prevent"]))
                      }, he(at(It)("days")), 1)
                    ]),
                    ct("li", null, [
                      ct("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: kt[7] || (kt[7] = Wn((Et) => U.value = "week", ["prevent"]))
                      }, he(at(It)("weeks")), 1)
                    ]),
                    ct("li", null, [
                      ct("a", {
                        class: "dropdown-item",
                        href: "#",
                        onClick: kt[8] || (kt[8] = Wn((Et) => U.value = "month", ["prevent"]))
                      }, he(at(It)("months")), 1)
                    ])
                  ])
                ]),
                Se("  " + he(at(It)("after current date")), 1)
              ])
            ])
          ]),
          ct("div", Tp, [
            ct("button", Rp, he(at(ie)(at(It)("Cancel"))), 1),
            ct("button", {
              type: "button",
              class: "btn btn-primary",
              onClick: lt
            }, he(at(It)("OK")), 1)
          ])
        ])
      ])
    ]));
  }
}, Op = {
  class: "alert alert-warning mt-4",
  role: "alert"
}, Pp = ["href"], Rl = {
  __name: "NotFound",
  setup(h) {
    const u = fr(), M = me(() => u.base);
    return (C, F) => (Qt(), Jt("div", Op, [
      Se(he(at(It)("Page not found:")) + " " + he(C.$route.path) + ". ", 1),
      ct("a", {
        href: M.value + "/",
        class: "text-decoration-underline ms-2"
      }, he(at(It)("Back to dashboard")), 9, Pp)
    ]));
  }
}, Fp = {
  key: 0,
  class: "text-center mt-5"
}, Lp = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Jp = {
  __name: "GridReportView",
  setup(h) {
    const { meta: u, loading: M, error: C, isNotFound: F, reload: $, origin: N, search: q } = Al(["grid", "pegging"]);
    return (P, R) => (Qt(), Jt("div", null, [
      at(M) ? (Qt(), Jt("div", Fp, [...R[1] || (R[1] = [
        ct("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : at(F) ? (Qt(), Li(Rl, { key: 1 })) : at(C) ? (Qt(), Jt("div", Lp, [
        Se(he(at(It)("Failed to load this report.")) + " ", 1),
        ct("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: R[0] || (R[0] = Wn((...U) => at($) && at($)(...U), ["prevent"]))
        }, he(at(It)("Retry")), 1)
      ])) : at(u) ? (Qt(), Li(Rd, {
        key: 3,
        meta: at(u),
        origin: at(N),
        search: at(q)
      }, null, 8, ["meta", "origin", "search"])) : be("", !0)
    ]));
  }
}, qp = {
  key: 0,
  class: "text-center mt-5"
}, Dp = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Kp = {
  __name: "PivotReportView",
  setup(h) {
    const { meta: u, loading: M, error: C, isNotFound: F, reload: $, origin: N, search: q } = Al(["pivot"]);
    return (P, R) => (Qt(), Jt("div", null, [
      at(M) ? (Qt(), Jt("div", qp, [...R[1] || (R[1] = [
        ct("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : at(F) ? (Qt(), Li(Rl, { key: 1 })) : at(C) ? (Qt(), Jt("div", Dp, [
        Se(he(at(It)("Failed to load this report.")) + " ", 1),
        ct("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: R[0] || (R[0] = Wn((...U) => at($) && at($)(...U), ["prevent"]))
        }, he(at(It)("Retry")), 1)
      ])) : at(u) ? (Qt(), Li(lp, {
        key: 3,
        meta: at(u),
        origin: at(N),
        search: at(q)
      }, null, 8, ["meta", "origin", "search"])) : be("", !0)
    ]));
  }
};
export {
  Xp as D3Chart,
  Rd as FreppleGrid,
  lp as FrepplePivotGrid,
  Jp as GridReportView,
  Rl as NotFound,
  Up as OP_MOUNT,
  Gp as OP_MOUNTED,
  Yp as OP_UNMOUNT,
  Wp as OP_UNMOUNTED,
  Kp as PivotReportView,
  gl as THEME_BOOTSTRAP_ID,
  ml as THEME_FONTS_ID,
  Zp as TimeBucketsModal,
  $n as apiFetch,
  hl as apiGet,
  Af as apiPost,
  vl as applyTheme,
  ie as capfirst,
  zn as clearScopedSvgs,
  qf as consumeEmbeddedBootstrap,
  Ne as d3,
  Bf as fetchReportPreferences,
  Ef as getCsrfToken,
  Ko as getEmbeddedBootstrap,
  En as graph,
  Hp as interpolate,
  pr as measureSingle,
  Vn as measureWidth,
  qi as publishPreferences,
  Vp as requestWidget,
  dr as resolveSingleElement,
  hr as resolveTargets,
  It as t,
  Lf as useD3Chart,
  Df as useReportMeta,
  Al as useReportScreen,
  fr as useSpaStore,
  Qp as useWidgetSnippet
};
