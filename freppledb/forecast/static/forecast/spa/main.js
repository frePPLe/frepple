import { toValue as Ha, ref as Be, effectScope as ng, computed as Ae, watch as zr, isRef as rg, shallowRef as ig, defineComponent as ol, h as is, getCurrentInstance as og, getCurrentScope as sg, onScopeDispose as ag, Fragment as Le, inject as lg, onMounted as Hi, onUnmounted as sl, createVNode as tr, Text as ug, toRaw as We, resolveDirective as Vi, openBlock as gt, createElementBlock as wt, unref as U, normalizeStyle as $i, createElementVNode as z, toDisplayString as vt, renderList as bn, normalizeClass as Ze, withDirectives as En, createTextVNode as Ce, createCommentVNode as Gt, onBeforeUnmount as al, nextTick as os, createBlock as Dn, withModifiers as ll, vShow as Xf, vModelText as cg, renderSlot as tn, withCtx as un, provide as bs, normalizeProps as mn, guardReactiveProps as gn, createApp as fg } from "vue";
import { defineStore as dg, createPinia as hg } from "pinia";
import { FreppleGrid as pg, TreeCreatorKey as Gf, useReportScreen as mg, NotFound as gg, t as hi, FormatterCreatorKey as bg, GridReportView as ul, useSpaStore as _g, TitleRow as yg, apiGet as vg, fetchReportPreferences as wg, callWidget as Fc, publishPreferences as Eg, PivotRendererKey as Sg, PivotReportView as kg } from "@spa";
import { useRoute as xg } from "vue-router";
const Cg = (r) => r == null, Mg = (r) => r && typeof r == "object", Ag = (r) => Cg(r) || Array.isArray(r) && r.length === 0 || Mg(r) && Object.keys(r).length === 0 || typeof r == "string" && r.trim().length === 0, Yo = (r) => r === "" || r === null || r === void 0 ? !1 : !isNaN(parseFloat(r)) && isFinite(r), Tg = (r, n) => {
  if (!r) return "";
  const s = new Date(r);
  return moment(s).format(n || window.dateformat);
}, Rg = (r) => {
  if (!r) return "";
  const n = new Date(r);
  return moment(n).format("HH:mm:ss");
};
function cl(r, n = 300) {
  let s;
  return function(...f) {
    const p = () => {
      s = null, r.apply(this, f);
    };
    clearTimeout(s), s = setTimeout(p, n), s || r.apply(this, f);
  };
}
function $c(r) {
  return r ? String(r).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function zc(r) {
  return String(r ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function Ng(r) {
  return r ? {
    showTooltip: function(n) {
      let s = r.select("#tooltip");
      s.empty() && (s = r.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), s.html("" + n).style("display", "block"), this.moveTooltip();
    },
    hideTooltip: function() {
      r.select("#tooltip").style("display", "none"), r.event.stopPropagation();
    },
    moveTooltip: function() {
      const n = r.event.pageX + 5;
      let s = r.event.pageY - 28;
      const u = r.select("#tooltip"), f = window.innerWidth - u.node().offsetWidth - 20, p = window.innerHeight - u.node().offsetHeight - 20;
      n > f && (s = r.event.pageY + 5), s > p && (s = r.event.pageY - u.node().offsetHeight - 25), u.style("left", n + "px"), u.style("top", s + "px"), r.event.stopPropagation();
    }
  } : (console.warn("Graph tooltip helper created without d3 instance"), {
    showTooltip: () => {
    },
    hideTooltip: () => {
    },
    moveTooltip: () => {
    }
  });
}
function Jf(r, n) {
  return function() {
    return r.apply(n, arguments);
  };
}
const { toString: Og } = Object.prototype, { getPrototypeOf: gr } = Object, { iterator: Wi, toStringTag: Qf } = Symbol, zi = (({ hasOwnProperty: r }) => (n, s) => r.call(n, s))(Object.prototype), Zf = (r) => typeof r == "string" && (r === "__proto__" || r === "constructor" || r === "prototype"), td = (r, n, s) => r === Object.prototype || !s && n === null, Lg = (r) => {
  if (!Object.isExtensible(r))
    return !1;
  const n = Object.getOwnPropertyNames(r);
  return Object.getOwnPropertySymbols && n.push(...Object.getOwnPropertySymbols(r)), n.every((s) => {
    if (Zf(s))
      return !1;
    const u = Object.getOwnPropertyDescriptor(r, s);
    return !!u && u.configurable && u.writable === !0;
  });
}, Ui = (r, n) => {
  let s = r;
  const u = [];
  for (; s != null; ) {
    if (u.indexOf(s) !== -1)
      return !1;
    u.push(s);
    const f = gr(s);
    if (td(s, f, s === r))
      return !1;
    if (zi(s, n))
      return !0;
    s = f;
  }
  return !1;
}, Ig = (r, n) => r != null && Ui(r, n) ? r[n] : void 0, Pg = (r) => {
  if (r == null || typeof r != "object" && typeof r != "function")
    return r;
  const n = gr(r);
  if (n === null && Lg(r))
    return r;
  const s = /* @__PURE__ */ Object.create(null), u = /* @__PURE__ */ Object.create(null), f = [];
  let p = r;
  for (; p != null && f.indexOf(p) === -1; ) {
    f.push(p);
    const b = p === r ? n : gr(p);
    if (td(p, b, p === r))
      break;
    const _ = Object.getOwnPropertyNames(p);
    Object.getOwnPropertySymbols && _.push(...Object.getOwnPropertySymbols(p));
    for (const w of _)
      Zf(w) || zi(u, w) || (s[w] = r[w], u[w] = !0);
    p = b;
  }
  return s;
}, fl = /* @__PURE__ */ ((r) => (n) => {
  const s = Og.call(n);
  return r[s] || (r[s] = s.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), $n = (r) => (r = r.toLowerCase(), (n) => fl(n) === r), _s = (r) => (n) => typeof n === r, { isArray: Br } = Array, jr = _s("undefined");
function gi(r) {
  return r !== null && !jr(r) && r.constructor !== null && !jr(r.constructor) && Sn(r.constructor.isBuffer) && r.constructor.isBuffer(r);
}
const ed = $n("ArrayBuffer");
function Dg(r) {
  let n;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? n = ArrayBuffer.isView(r) : n = r && r.buffer && ed(r.buffer), n;
}
const Fg = _s("string"), Sn = _s("function"), nd = _s("number"), bi = (r) => r !== null && typeof r == "object", $g = (r) => r === !0 || r === !1, Zo = (r) => {
  if (!bi(r))
    return !1;
  const n = gr(r);
  return (n === null || n === Object.prototype || gr(n) === null) && // Treat safe own/inherited Symbol.toStringTag or Symbol.iterator members as
  // evidence the value is tagged/iterable, while ignoring members reachable
  // only through shared or terminal prototype boundaries.
  !Ui(r, Qf) && !Ui(r, Wi);
}, zg = (r) => {
  if (!bi(r) || gi(r))
    return !1;
  try {
    return Object.keys(r).length === 0 && Object.getPrototypeOf(r) === Object.prototype;
  } catch {
    return !1;
  }
}, Ug = $n("Date"), Bg = $n("File"), jg = (r) => !!(r && typeof r.uri < "u"), qg = (r) => r && typeof r.getParts < "u", Hg = $n("Blob"), Vg = $n("FileList"), Wg = $n("Set"), Yg = (r) => bi(r) && Sn(r.pipe);
function Kg() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Uc = Kg(), Bc = typeof Uc.FormData < "u" ? Uc.FormData : void 0, Xg = (r) => {
  if (!r) return !1;
  if (Bc && r instanceof Bc) return !0;
  const n = gr(r);
  if (!n || n === Object.prototype || !Sn(r.append)) return !1;
  const s = fl(r);
  return s === "formdata" || // detect form-data instance
  s === "object" && Sn(r.toString) && r.toString() === "[object FormData]";
}, Gg = $n("URLSearchParams"), [Jg, Qg, Zg, t0] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map($n), e0 = (r) => r.trim ? r.trim() : r.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Yi(r, n, { allOwnKeys: s = !1 } = {}) {
  if (r === null || typeof r > "u")
    return;
  let u, f;
  if (typeof r != "object" && (r = [r]), Br(r))
    for (u = 0, f = r.length; u < f; u++)
      n.call(null, r[u], u, r);
  else {
    if (gi(r))
      return;
    const p = s ? Object.getOwnPropertyNames(r) : Object.keys(r), b = p.length;
    let _;
    for (u = 0; u < b; u++)
      _ = p[u], n.call(null, r[_], _, r);
  }
}
function rd(r, n) {
  if (gi(r))
    return null;
  n = n.toLowerCase();
  const s = Object.keys(r);
  let u = s.length, f;
  for (; u-- > 0; )
    if (f = s[u], n === f.toLowerCase())
      return f;
  return null;
}
const $r = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, id = (r) => !jr(r) && r !== $r;
function Va(...r) {
  const { caseless: n, skipUndefined: s } = id(this) && this || {}, u = {}, f = (p, b) => {
    if (b === "__proto__" || b === "constructor" || b === "prototype")
      return;
    const _ = n && typeof b == "string" && rd(u, b) || b, w = zi(u, _) ? u[_] : void 0;
    Zo(w) && Zo(p) ? u[_] = Va(w, p) : Zo(p) ? u[_] = Va({}, p) : Br(p) ? u[_] = p.slice() : (!s || !jr(p)) && (u[_] = p);
  };
  for (let p = 0, b = r.length; p < b; p++) {
    const _ = r[p];
    if (!_ || gi(_) || (Yi(_, f), typeof _ != "object" || Br(_)))
      continue;
    const w = Object.getOwnPropertySymbols(_);
    for (let S = 0; S < w.length; S++) {
      const T = w[S];
      h0.call(_, T) && f(_[T], T);
    }
  }
  return u;
}
const n0 = (r, n, s, { allOwnKeys: u } = {}) => (Yi(
  n,
  (f, p) => {
    s && Sn(f) ? Object.defineProperty(r, p, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: Jf(f, s),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(r, p, {
      __proto__: null,
      value: f,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: u }
), r), r0 = (r) => (r.charCodeAt(0) === 65279 && (r = r.slice(1)), r), i0 = (r, n, s, u) => {
  r.prototype = Object.create(n.prototype, u), Object.defineProperty(r.prototype, "constructor", {
    __proto__: null,
    value: r,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(r, "super", {
    __proto__: null,
    value: n.prototype
  }), s && Object.assign(r.prototype, s);
}, o0 = (r, n, s, u) => {
  let f, p, b;
  const _ = {};
  if (n = n || {}, r == null) return n;
  do {
    for (f = Object.getOwnPropertyNames(r), p = f.length; p-- > 0; )
      b = f[p], (!u || u(b, r, n)) && !_[b] && (n[b] = r[b], _[b] = !0);
    r = s !== !1 && gr(r);
  } while (r && (!s || s(r, n)) && r !== Object.prototype);
  return n;
}, s0 = (r, n, s) => {
  r = String(r), (s === void 0 || s > r.length) && (s = r.length), s -= n.length;
  const u = r.indexOf(n, s);
  return u !== -1 && u === s;
}, a0 = (r) => {
  if (!r) return null;
  if (Br(r)) return r;
  let n = r.length;
  if (!nd(n)) return null;
  const s = new Array(n);
  for (; n-- > 0; )
    s[n] = r[n];
  return s;
}, l0 = /* @__PURE__ */ ((r) => (n) => r && n instanceof r)(typeof Uint8Array < "u" && gr(Uint8Array)), u0 = (r, n) => {
  const u = (r && r[Wi]).call(r);
  let f;
  for (; (f = u.next()) && !f.done; ) {
    const p = f.value;
    n.call(r, p[0], p[1]);
  }
}, c0 = (r, n) => {
  let s;
  const u = [];
  for (; (s = r.exec(n)) !== null; )
    u.push(s);
  return u;
}, f0 = $n("HTMLFormElement"), d0 = (r) => r.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(s, u, f) {
  return u.toUpperCase() + f;
}), { propertyIsEnumerable: h0 } = Object.prototype, p0 = $n("RegExp"), od = (r, n) => {
  const s = Object.getOwnPropertyDescriptors(r), u = {};
  Yi(s, (f, p) => {
    let b;
    (b = n(f, p, r)) !== !1 && (u[p] = b || f);
  }), Object.defineProperties(r, u);
}, m0 = (r) => {
  od(r, (n, s) => {
    if (Sn(r) && ["arguments", "caller", "callee"].includes(s))
      return !1;
    const u = r[s];
    if (Sn(u)) {
      if (n.enumerable = !1, "writable" in n) {
        n.writable = !1;
        return;
      }
      n.set || (n.set = () => {
        throw Error("Can not rewrite read-only method '" + s + "'");
      });
    }
  });
}, g0 = (r, n) => {
  const s = {}, u = (f) => {
    f.forEach((p) => {
      s[p] = !0;
    });
  };
  return Br(r) ? u(r) : u(String(r).split(n)), s;
}, b0 = () => {
}, _0 = (r, n) => r != null && Number.isFinite(r = +r) ? r : n;
function y0(r) {
  return !!(r && Sn(r.append) && r[Qf] === "FormData" && r[Wi]);
}
const v0 = (r) => {
  const n = /* @__PURE__ */ new WeakSet(), s = (u) => {
    if (bi(u)) {
      if (n.has(u))
        return;
      if (gi(u))
        return u;
      if (!("toJSON" in u)) {
        n.add(u);
        let f;
        if (Wg(u)) {
          f = [];
          for (const p of u) {
            const b = s(p);
            !jr(b) && f.push(b);
          }
        } else
          f = Br(u) ? [] : {}, Yi(u, (p, b) => {
            const _ = s(p);
            !jr(_) && (f[b] = _);
          });
        return n.delete(u), f;
      }
    }
    return u;
  };
  return s(r);
}, w0 = $n("AsyncFunction"), E0 = (r) => r && (bi(r) || Sn(r)) && Sn(r.then) && Sn(r.catch), sd = ((r, n) => r ? setImmediate : n ? ((s, u) => ($r.addEventListener(
  "message",
  ({ source: f, data: p }) => {
    f === $r && p === s && u.length && u.shift()();
  },
  !1
), (f) => {
  u.push(f), $r.postMessage(s, "*");
}))(`axios@${Math.random()}`, []) : (s) => setTimeout(s))(typeof setImmediate == "function", Sn($r.postMessage)), S0 = typeof queueMicrotask < "u" ? queueMicrotask.bind($r) : typeof process < "u" && process.nextTick || sd, ad = (r) => r != null && Sn(r[Wi]), k0 = (r) => r != null && Ui(r, Wi) && ad(r), q = {
  isArray: Br,
  isArrayBuffer: ed,
  isBuffer: gi,
  isFormData: Xg,
  isArrayBufferView: Dg,
  isString: Fg,
  isNumber: nd,
  isBoolean: $g,
  isObject: bi,
  isPlainObject: Zo,
  isEmptyObject: zg,
  isReadableStream: Jg,
  isRequest: Qg,
  isResponse: Zg,
  isHeaders: t0,
  isUndefined: jr,
  isDate: Ug,
  isFile: Bg,
  isReactNativeBlob: jg,
  isReactNative: qg,
  isBlob: Hg,
  isRegExp: p0,
  isFunction: Sn,
  isStream: Yg,
  isURLSearchParams: Gg,
  isTypedArray: l0,
  isFileList: Vg,
  forEach: Yi,
  merge: Va,
  extend: n0,
  trim: e0,
  stripBOM: r0,
  inherits: i0,
  toFlatObject: o0,
  kindOf: fl,
  kindOfTest: $n,
  endsWith: s0,
  toArray: a0,
  forEachEntry: u0,
  matchAll: c0,
  isHTMLForm: f0,
  hasOwnProperty: zi,
  hasOwnProp: zi,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: Ui,
  getSafeProp: Ig,
  toSafeFlatObject: Pg,
  reduceDescriptors: od,
  freezeMethods: m0,
  toObjectSet: g0,
  toCamelCase: d0,
  noop: b0,
  toFiniteNumber: _0,
  findKey: rd,
  global: $r,
  isContextDefined: id,
  isSpecCompliantForm: y0,
  toJSONObject: v0,
  isAsyncFn: w0,
  isThenable: E0,
  setImmediate: sd,
  asap: S0,
  isIterable: ad,
  isSafeIterable: k0
}, x0 = q.toObjectSet([
  "age",
  "authorization",
  "content-length",
  "content-type",
  "etag",
  "expires",
  "from",
  "host",
  "if-modified-since",
  "if-unmodified-since",
  "last-modified",
  "location",
  "max-forwards",
  "proxy-authorization",
  "referer",
  "retry-after",
  "user-agent"
]), C0 = (r) => {
  const n = {};
  let s, u, f;
  return r && r.split(`
`).forEach(function(b) {
    f = b.indexOf(":"), s = b.substring(0, f).trim().toLowerCase(), u = b.substring(f + 1).trim();
    const _ = q.hasOwnProp(n, s);
    !s || _ && q.hasOwnProp(x0, s) || (s === "set-cookie" ? _ ? n[s].push(u) : n[s] = [u] : n[s] = _ ? n[s] + ", " + u : u);
  }), n;
};
function M0(r) {
  let n = 0, s = r.length;
  for (; n < s; ) {
    const u = r.charCodeAt(n);
    if (u !== 9 && u !== 32)
      break;
    n += 1;
  }
  for (; s > n; ) {
    const u = r.charCodeAt(s - 1);
    if (u !== 9 && u !== 32)
      break;
    s -= 1;
  }
  return n === 0 && s === r.length ? r : r.slice(n, s);
}
const A0 = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), T0 = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function dl(r, n) {
  return q.isArray(r) ? r.map((s) => dl(s, n)) : M0(String(r).replace(n, ""));
}
const R0 = (r) => dl(r, A0), N0 = (r) => dl(r, T0);
function ld(r) {
  const n = /* @__PURE__ */ Object.create(null);
  return q.forEach(r.toJSON(), (s, u) => {
    n[u] = N0(s);
  }), n;
}
const jc = Symbol("internals");
function Pi(r) {
  return r && String(r).trim().toLowerCase();
}
function ts(r) {
  return r === !1 || r == null ? r : q.isArray(r) ? r.map(ts) : R0(String(r));
}
function O0(r) {
  const n = /* @__PURE__ */ Object.create(null), s = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let u;
  for (; u = s.exec(r); )
    n[u[1]] = u[2];
  return n;
}
const L0 = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function Ca(r) {
  let n = 0, s = r.length;
  for (; n < s; ) {
    const u = r.charCodeAt(n);
    if (u !== 9 && u !== 32)
      break;
    n += 1;
  }
  for (; s > n; ) {
    const u = r.charCodeAt(s - 1);
    if (u !== 9 && u !== 32)
      break;
    s -= 1;
  }
  return n === 0 && s === r.length ? r : r.slice(n, s);
}
function I0(r) {
  const n = r.length - 1;
  if (n < 1 || r.charCodeAt(0) !== 34 || r.charCodeAt(n) !== 34)
    return r;
  let s = "";
  for (let u = 1; u < n; u++) {
    const f = r.charCodeAt(u);
    if (f === 34 || f === 92 && (u += 1, u >= n))
      return r;
    s += r[u];
  }
  return s;
}
function P0(r) {
  const n = /* @__PURE__ */ Object.create(null), s = String(r);
  let u = 0, f = !1, p = !1;
  function b(_) {
    const w = Ca(s.slice(u, _)), S = w.indexOf("=");
    if (S < 1)
      return;
    const T = Ca(w.slice(0, S));
    if (!L0.test(T))
      return;
    const L = T.toLowerCase();
    if (L === "__proto__" || L === "constructor" || L === "prototype")
      return;
    const M = Ca(w.slice(S + 1));
    n[L] = I0(M);
  }
  for (let _ = 0; _ < s.length; _++) {
    const w = s.charCodeAt(_);
    f ? p ? p = !1 : w === 92 ? p = !0 : w === 34 && (f = !1) : w === 34 ? f = !0 : (w === 44 || w === 59) && (b(_), u = _ + 1);
  }
  return b(s.length), n;
}
const D0 = (r) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(r.trim());
function Ma(r, n, s, u, f) {
  if (q.isFunction(u))
    return u.call(this, n, s);
  if (f && (n = s), !!q.isString(n)) {
    if (q.isString(u))
      return n.indexOf(u) !== -1;
    if (q.isRegExp(u))
      return u.test(n);
  }
}
function F0(r) {
  return r.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (n, s, u) => s.toUpperCase() + u);
}
function $0(r, n) {
  const s = q.toCamelCase(" " + n);
  ["get", "set", "has"].forEach((u) => {
    Object.defineProperty(r, u + s, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: function(f, p, b) {
        return this[u].call(this, n, f, p, b);
      },
      configurable: !0
    });
  });
}
let cn = class {
  constructor(n) {
    n && this.set(n);
  }
  set(n, s, u) {
    const f = this;
    function p(_, w, S) {
      const T = Pi(w);
      if (!T)
        return;
      const L = q.findKey(f, T);
      (!L || f[L] === void 0 || S === !0 || S === void 0 && f[L] !== !1) && (f[L || w] = ts(_));
    }
    const b = (_, w) => q.forEach(_, (S, T) => p(S, T, w));
    if (q.isPlainObject(n) || n instanceof this.constructor)
      b(n, s);
    else if (q.isString(n) && (n = n.trim()) && !D0(n))
      b(C0(n), s);
    else if (q.isObject(n) && q.isSafeIterable(n)) {
      let _ = /* @__PURE__ */ Object.create(null), w, S;
      for (const T of n) {
        if (!q.isArray(T))
          throw new TypeError("Object iterator must return a key-value pair");
        S = T[0], q.hasOwnProp(_, S) ? (w = _[S], _[S] = q.isArray(w) ? [...w, T[1]] : [w, T[1]]) : _[S] = T[1];
      }
      b(_, s);
    } else
      n != null && p(s, n, u);
    return this;
  }
  get(n, s) {
    if (n = Pi(n), n) {
      const u = q.findKey(this, n);
      if (u) {
        const f = this[u];
        if (!s)
          return f;
        if (s === !0)
          return O0(f);
        if (q.isFunction(s))
          return s.call(this, f, u);
        if (q.isRegExp(s))
          return s.exec(f);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(n, s) {
    if (n = Pi(n), n) {
      const u = q.findKey(this, n);
      return !!(u && this[u] !== void 0 && (!s || Ma(this, this[u], u, s)));
    }
    return !1;
  }
  delete(n, s) {
    const u = this;
    let f = !1;
    function p(b) {
      if (b = Pi(b), b) {
        const _ = q.findKey(u, b);
        _ && (!s || Ma(u, u[_], _, s)) && (delete u[_], f = !0);
      }
    }
    return q.isArray(n) ? n.forEach(p) : p(n), f;
  }
  clear(n) {
    const s = Object.keys(this);
    let u = s.length, f = !1;
    for (; u--; ) {
      const p = s[u];
      (!n || Ma(this, this[p], p, n, !0)) && (delete this[p], f = !0);
    }
    return f;
  }
  normalize(n) {
    const s = this, u = {};
    return q.forEach(this, (f, p) => {
      const b = q.findKey(u, p);
      if (b) {
        s[b] = ts(f), delete s[p];
        return;
      }
      const _ = n ? F0(p) : String(p).trim();
      _ !== p && delete s[p], s[_] = ts(f), u[_] = !0;
    }), this;
  }
  concat(...n) {
    return this.constructor.concat(this, ...n);
  }
  toJSON(n) {
    const s = /* @__PURE__ */ Object.create(null);
    return q.forEach(this, (u, f) => {
      u != null && u !== !1 && (s[f] = n && q.isArray(u) ? u.join(", ") : u);
    }), s;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([n, s]) => n + ": " + s).join(`
`);
  }
  getSetCookie() {
    const n = this.get("set-cookie");
    return q.isArray(n) ? n : n == null || n === !1 ? [] : [n];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(n) {
    return n instanceof this ? n : new this(n);
  }
  static parseParameters(n) {
    return P0(n);
  }
  static concat(n, ...s) {
    const u = new this(n);
    return s.forEach((f) => u.set(f)), u;
  }
  static accessor(n) {
    const u = (this[jc] = this[jc] = {
      accessors: {}
    }).accessors, f = this.prototype;
    function p(b) {
      const _ = Pi(b);
      u[_] || ($0(f, b), u[_] = !0);
    }
    return q.isArray(n) ? n.forEach(p) : p(n), this;
  }
};
cn.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
q.reduceDescriptors(cn.prototype, ({ value: r }, n) => {
  let s = n[0].toUpperCase() + n.slice(1);
  return {
    get: () => r,
    set(u) {
      this[s] = u;
    }
  };
});
q.freezeMethods(cn);
const ss = "[REDACTED ****]";
function z0(r) {
  if (q.hasOwnProp(r, "toJSON"))
    return !0;
  let n = Object.getPrototypeOf(r);
  for (; n && n !== Object.prototype; ) {
    if (q.hasOwnProp(n, "toJSON"))
      return !0;
    n = Object.getPrototypeOf(n);
  }
  return !1;
}
function U0(r, n) {
  const s = new Set(n.map((p) => String(p).toLowerCase())), u = [], f = (p) => {
    if (p === null || typeof p != "object" || q.isBuffer(p)) return p;
    if (u.indexOf(p) !== -1) return;
    p instanceof cn && (p = p.toJSON()), u.push(p);
    let b;
    if (q.isArray(p))
      b = [], p.forEach((_, w) => {
        const S = f(_);
        q.isUndefined(S) || (b[w] = S);
      });
    else {
      if (!q.isPlainObject(p) && z0(p))
        return u.pop(), p;
      b = /* @__PURE__ */ Object.create(null);
      for (const [_, w] of Object.entries(p)) {
        const S = s.has(_.toLowerCase()) ? ss : f(w);
        q.isUndefined(S) || (b[_] = S);
      }
    }
    return u.pop(), b;
  };
  return f(r);
}
function qc(r) {
  try {
    return String(r);
  } catch {
    return "";
  }
}
function B0(r) {
  return r.errors.map((s) => {
    try {
      return s && s.message ? qc(s.message) : qc(s);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || r.name || "AggregateError";
}
let Ot = class ud extends Error {
  static from(n, s, u, f, p, b) {
    let _ = n.message;
    !_ && q.isArray(n.errors) && n.errors.length && (_ = B0(n));
    const w = new ud(_, s || n.code, u, f, p);
    return Object.defineProperty(w, "cause", {
      __proto__: null,
      value: n,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), w.name = n.name, n.status != null && w.status == null && (w.status = n.status), b && Object.assign(w, b), w;
  }
  /**
   * Create an Error with the specified message, config, error code, request and response.
   *
   * @param {string} message The error message.
   * @param {string} [code] The error code (for example, 'ECONNABORTED').
   * @param {Object} [config] The config.
   * @param {Object} [request] The request.
   * @param {Object} [response] The response.
   *
   * @returns {Error} The created error.
   */
  constructor(n, s, u, f, p) {
    super(n), Object.defineProperty(this, "message", {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: n,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, s && (this.code = s), u && (this.config = u), f && (this.request = f), p && (this.response = p, this.status = p.status);
  }
  toJSON() {
    const n = this.config, s = n && q.hasOwnProp(n, "redact") ? n.redact : void 0, u = q.isArray(s) && s.length > 0 ? U0(n, s) : q.toJSONObject(n);
    return {
      // Standard
      message: this.message,
      name: this.name,
      // Microsoft
      description: this.description,
      number: this.number,
      // Mozilla
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      // Axios
      config: u,
      code: this.code,
      status: this.status
    };
  }
};
Ot.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
Ot.ERR_BAD_OPTION = "ERR_BAD_OPTION";
Ot.ECONNABORTED = "ECONNABORTED";
Ot.ETIMEDOUT = "ETIMEDOUT";
Ot.ECONNREFUSED = "ECONNREFUSED";
Ot.ERR_NETWORK = "ERR_NETWORK";
Ot.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
Ot.ERR_DEPRECATED = "ERR_DEPRECATED";
Ot.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
Ot.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
Ot.ERR_CANCELED = "ERR_CANCELED";
Ot.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
Ot.ERR_INVALID_URL = "ERR_INVALID_URL";
Ot.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const j0 = null, cd = 100;
function Wa(r) {
  return q.isPlainObject(r) || q.isArray(r);
}
function fd(r) {
  return q.endsWith(r, "[]") ? r.slice(0, -2) : r;
}
function Aa(r, n, s) {
  return r ? r.concat(n).map(function(f, p) {
    return f = fd(f), !s && p ? "[" + f + "]" : f;
  }).join(s ? "." : "") : n;
}
function q0(r) {
  return q.isArray(r) && !r.some(Wa);
}
const H0 = q.toFlatObject(q, {}, null, function(n) {
  return /^is[A-Z]/.test(n);
});
function ys(r, n, s) {
  if (!q.isObject(r))
    throw new TypeError("target must be an object");
  n = n || new FormData();
  const u = (D, nt) => {
    const G = q.getSafeProp(s, D);
    return q.isUndefined(G) ? nt : G;
  }, f = u("metaTokens", !0), p = u("visitor") || W, b = u("dots", !1), _ = u("indexes", !1), w = u("Blob") || typeof Blob < "u" && Blob, S = u("maxDepth", cd), T = w && q.isSpecCompliantForm(n), L = [];
  if (!q.isFunction(p))
    throw new TypeError("visitor must be a function");
  function M(D) {
    if (D === null) return "";
    if (q.isDate(D))
      return D.toISOString();
    if (q.isBoolean(D))
      return D.toString();
    if (!T && q.isBlob(D))
      throw new Ot("Blob is not supported. Use a Buffer instead.");
    if (q.isArrayBuffer(D) || q.isTypedArray(D)) {
      if (T && typeof w == "function")
        return new w([D]);
      throw new Ot(
        "Blob is not supported. Use a Buffer instead.",
        Ot.ERR_NOT_SUPPORT
      );
    }
    return D;
  }
  function et(D) {
    if (D > S)
      throw new Ot(
        "Object is too deeply nested (" + D + " levels). Max depth: " + S,
        Ot.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function ot(D, nt) {
    if (S === 1 / 0)
      return JSON.stringify(D);
    const G = [];
    return JSON.stringify(D, function(at, F) {
      if (!q.isObject(F))
        return F;
      for (; G.length && G[G.length - 1] !== this; )
        G.pop();
      return G.push(F), et(nt + G.length - 1), F;
    });
  }
  function W(D, nt, G) {
    let J = D;
    if (q.isReactNative(n) && q.isReactNativeBlob(D))
      return n.append(Aa(G, nt, b), M(D)), !1;
    if (D && !G && typeof D == "object") {
      if (q.endsWith(nt, "{}"))
        nt = f ? nt : nt.slice(0, -2), D = ot(D, 1);
      else if (q.isArray(D) && q0(D) || (q.isFileList(D) || q.endsWith(nt, "[]")) && (J = q.toArray(D)))
        return nt = fd(nt), J.forEach(function(F, Z) {
          !(q.isUndefined(F) || F === null) && n.append(
            // eslint-disable-next-line no-nested-ternary
            _ === !0 ? Aa([nt], Z, b) : _ === null ? nt : nt + "[]",
            M(F)
          );
        }), !1;
    }
    return Wa(D) ? !0 : (n.append(Aa(G, nt, b), M(D)), !1);
  }
  const it = Object.assign(H0, {
    defaultVisitor: W,
    convertValue: M,
    isVisitable: Wa
  });
  function I(D, nt, G = 0) {
    if (!q.isUndefined(D)) {
      if (et(G), L.indexOf(D) !== -1)
        throw new Error("Circular reference detected in " + nt.join("."));
      L.push(D), q.forEach(D, function(at, F) {
        (!(q.isUndefined(at) || at === null) && p.call(n, at, q.isString(F) ? F.trim() : F, nt, it)) === !0 && I(at, nt ? nt.concat(F) : [F], G + 1);
      }), L.pop();
    }
  }
  if (!q.isObject(r))
    throw new TypeError("data must be an object");
  return I(r), n;
}
function Hc(r) {
  const n = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+"
  };
  return encodeURIComponent(r).replace(/[!'()~]|%20/g, function(u) {
    return n[u];
  });
}
function hl(r, n) {
  this._pairs = [], r && ys(r, this, n);
}
const dd = hl.prototype;
dd.append = function(n, s) {
  this._pairs.push([n, s]);
};
dd.toString = function(n) {
  const s = n ? (u) => n.call(this, u, Hc) : Hc;
  return this._pairs.map(function(f) {
    return s(f[0]) + "=" + s(f[1]);
  }, "").join("&");
};
function V0(r) {
  return encodeURIComponent(r).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function hd(r, n, s) {
  if (!n)
    return r;
  r = r || "";
  const u = q.isFunction(s) ? {
    serialize: s
  } : s, f = q.getSafeProp(u, "encode") || V0, p = q.getSafeProp(u, "serialize");
  let b;
  if (p ? b = p(n, u) : b = q.isURLSearchParams(n) ? n.toString() : new hl(n, u).toString(f), b) {
    const _ = r.indexOf("#");
    _ !== -1 && (r = r.slice(0, _)), r += (r.indexOf("?") === -1 ? "?" : "&") + b;
  }
  return r;
}
const Di = Symbol("internals");
function pd(r) {
  return r ? r.length : 0;
}
function Vc(r) {
  if (r)
    for (; r.length && r[r.length - 1] === null; )
      r.pop();
}
function Fi(r, n) {
  const s = r.handlers, u = pd(s);
  s !== n.handlersRef ? (n.handlersRef = s, n.handlerEntries.clear()) : u !== n.handlersLength && (u ? n.handlerEntries.forEach(function(p, b) {
    s[p.index] !== p.handler && n.handlerEntries.delete(b);
  }) : n.handlerEntries.clear()), n.handlersLength = u;
}
class Wc {
  constructor() {
    this.handlers = [], this[Di] = {
      handlersRef: this.handlers,
      handlersLength: this.handlers.length,
      handlerEntries: /* @__PURE__ */ new Map(),
      iterationDepth: 0,
      nextId: 0
    };
  }
  /**
   * Add a new interceptor to the stack
   *
   * @param {Function} fulfilled The function to handle `then` for a `Promise`
   * @param {Function} rejected The function to handle `reject` for a `Promise`
   * @param {Object} options The options for the interceptor, synchronous and runWhen
   *
   * @return {Number} An ID used to remove interceptor later
   */
  use(n, s, u) {
    const f = {
      fulfilled: n,
      rejected: s,
      synchronous: u ? u.synchronous : !1,
      runWhen: u ? u.runWhen : null
    }, p = this[Di];
    this.handlers == null && (this.handlers = []), Fi(this, p);
    const b = p.nextId++;
    return this.handlers.push(f), p.handlerEntries.set(b, {
      handler: f,
      index: this.handlers.length - 1
    }), p.handlersLength = this.handlers.length, b;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(n) {
    const s = this[Di];
    Fi(this, s);
    const u = s.handlerEntries.get(n);
    if (u) {
      if (s.handlerEntries.delete(n), this.handlers[u.index] !== u.handler)
        return;
      this.handlers[u.index] = null, s.iterationDepth || (Vc(this.handlers), s.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], Fi(this, this[Di]));
  }
  /**
   * Iterate over all the registered interceptors
   *
   * This method is particularly useful for skipping over any
   * interceptors that may have become `null` calling `eject`.
   *
   * @param {Function} fn The function to call for each interceptor
   *
   * @returns {void}
   */
  forEach(n) {
    const s = this[Di];
    Fi(this, s), s.iterationDepth++;
    try {
      q.forEach(this.handlers, function(f) {
        f !== null && n(f);
      });
    } finally {
      --s.iterationDepth || (Fi(this, s), Vc(this.handlers), s.handlersLength = pd(this.handlers));
    }
  }
}
const pl = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0
}, W0 = typeof URLSearchParams < "u" ? URLSearchParams : hl, Y0 = typeof FormData < "u" ? FormData : null, K0 = typeof Blob < "u" ? Blob : null, X0 = {
  isBrowser: !0,
  classes: {
    URLSearchParams: W0,
    FormData: Y0,
    Blob: K0
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, ml = typeof window < "u" && typeof document < "u", Ya = typeof navigator == "object" && navigator || void 0, G0 = ml && (!Ya || ["ReactNative", "NativeScript", "NS"].indexOf(Ya.product) < 0), J0 = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Q0 = ml && window.location.href || "http://localhost", Z0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: ml,
  hasStandardBrowserEnv: G0,
  hasStandardBrowserWebWorkerEnv: J0,
  navigator: Ya,
  origin: Q0
}, Symbol.toStringTag, { value: "Module" })), Ye = {
  ...Z0,
  ...X0
};
function tb(r, n) {
  return ys(r, new Ye.classes.URLSearchParams(), {
    visitor: function(s, u, f, p) {
      return Ye.isNode && q.isBuffer(s) ? (this.append(u, s.toString("base64")), !1) : p.defaultVisitor.apply(this, arguments);
    },
    ...n
  });
}
const Yc = cd;
function md(r) {
  if (r > Yc)
    throw new Ot(
      "FormData field is too deeply nested (" + r + " levels). Max depth: " + Yc,
      Ot.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function eb(r) {
  const n = [], s = /[^.[\]]+|\[([^.[\]]*)]/g;
  let u;
  for (; (u = s.exec(r)) !== null; )
    md(n.length), n.push(u[0] === "[]" ? "" : u[1] || u[0]);
  return n;
}
function nb(r) {
  const n = {}, s = Object.keys(r);
  let u;
  const f = s.length;
  let p;
  for (u = 0; u < f; u++)
    p = s[u], n[p] = r[p];
  return n;
}
function gd(r) {
  function n(s, u, f, p) {
    md(p);
    let b = s[p++];
    if (b === "__proto__") return !0;
    const _ = Number.isFinite(+b), w = p >= s.length;
    return b = !b && q.isArray(f) ? f.length : b, w ? (q.hasOwnProp(f, b) ? f[b] = q.isArray(f[b]) ? f[b].concat(u) : [f[b], u] : f[b] = u, !_) : ((!q.hasOwnProp(f, b) || !q.isObject(f[b])) && (f[b] = []), n(s, u, f[b], p) && q.isArray(f[b]) && (f[b] = nb(f[b])), !_);
  }
  if (q.isFormData(r) && q.isFunction(r.entries)) {
    const s = {};
    return q.forEachEntry(r, (u, f) => {
      n(eb(u), f, s, 0);
    }), s;
  }
  return null;
}
const bd = Object.freeze([
  "get",
  "delete",
  "head",
  "options",
  "post",
  "put",
  "patch",
  "purge",
  "link",
  "unlink",
  "query"
]), ui = (r, n) => r != null && q.hasOwnProp(r, n) ? r[n] : void 0;
function rb(r, n, s) {
  if (q.isString(r))
    try {
      return (n || JSON.parse)(r), q.trim(r);
    } catch (u) {
      if (u.name !== "SyntaxError")
        throw u;
    }
  return (s || JSON.stringify)(r);
}
const Ki = {
  transitional: pl,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(n, s) {
      const u = s.getContentType() || "", f = u.indexOf("application/json") > -1, p = q.isObject(n);
      if (p && q.isHTMLForm(n) && (n = new FormData(n)), q.isFormData(n))
        return f ? JSON.stringify(gd(n)) : n;
      if (q.isArrayBuffer(n) || q.isBuffer(n) || q.isStream(n) || q.isFile(n) || q.isBlob(n) || q.isReadableStream(n))
        return n;
      if (q.isArrayBufferView(n))
        return n.buffer;
      if (q.isURLSearchParams(n))
        return s.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), n.toString();
      let _;
      if (p) {
        const w = ui(this, "formSerializer");
        if (u.indexOf("application/x-www-form-urlencoded") > -1)
          return tb(n, w).toString();
        if ((_ = q.isFileList(n)) || u.indexOf("multipart/form-data") > -1) {
          const S = ui(this, "env"), T = S && S.FormData;
          return ys(
            _ ? { "files[]": n } : n,
            T && new T(),
            w
          );
        }
      }
      return p || f ? (s.setContentType("application/json", !1), rb(n)) : n;
    }
  ],
  transformResponse: [
    function(n) {
      const s = ui(this, "transitional") || Ki.transitional, u = s && s.forcedJSONParsing, f = ui(this, "responseType"), p = f === "json";
      if (q.isResponse(n) || q.isReadableStream(n))
        return n;
      if (n && q.isString(n) && (u && !f || p)) {
        const _ = !(s && s.silentJSONParsing) && p;
        try {
          return JSON.parse(n, ui(this, "parseReviver"));
        } catch (w) {
          if (_)
            throw w.name === "SyntaxError" ? Ot.from(w, Ot.ERR_BAD_RESPONSE, this, null, ui(this, "response")) : w;
        }
      }
      return n;
    }
  ],
  /**
   * A timeout in milliseconds to abort a request. If set to 0 (default) a
   * timeout is not created.
   */
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: {
    FormData: Ye.classes.FormData,
    Blob: Ye.classes.Blob
  },
  validateStatus: function(n) {
    return n >= 200 && n < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
q.forEach(bd, (r) => {
  Ki.headers[r] = {};
});
function Ta(r, n) {
  const s = this || Ki, u = n || s, f = cn.from(u.headers);
  let p = u.data;
  return q.forEach(r, function(_) {
    p = _.call(s, p, f.normalize(), n ? n.status : void 0);
  }), f.normalize(), p;
}
function _d(r) {
  return !!(r && r.__CANCEL__);
}
let Xi = class extends Ot {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(n, s, u) {
    super(n ?? "canceled", Ot.ERR_CANCELED, s, u), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function yd(r, n, s) {
  const u = s.config.validateStatus;
  !s.status || !u || u(s.status) ? r(s) : n(new Ot(
    "Request failed with status code " + s.status,
    s.status >= 400 && s.status < 500 ? Ot.ERR_BAD_REQUEST : Ot.ERR_BAD_RESPONSE,
    s.config,
    s.request,
    s
  ));
}
const ib = /[\t\n\r]/g;
function vd(r) {
  if (typeof r != "string")
    return r;
  let n = 0;
  for (; n < r.length && r.charCodeAt(n) <= 32; )
    n++;
  return r.slice(n).replace(ib, "");
}
function Ra(r) {
  const n = /^([-+\w]{1,25}):(?:\/\/)?/.exec(r);
  return n && n[1] || "";
}
function ob(r, n) {
  r = r || 10;
  const s = new Array(r), u = new Array(r);
  let f = 0, p = 0, b;
  return n = n !== void 0 ? n : 1e3, function(w) {
    const S = Date.now(), T = u[p];
    b || (b = S), s[f] = w, u[f] = S;
    let L = p, M = 0;
    for (; L !== f; )
      M += s[L++], L = L % r;
    if (f = (f + 1) % r, f === p && (p = (p + 1) % r), S - b < n)
      return;
    const et = T && S - T;
    return et ? Math.round(M * 1e3 / et) : void 0;
  };
}
function sb(r, n) {
  let s = 0, u = 1e3 / n, f, p;
  const b = (T, L = Date.now()) => {
    s = L, f = null, p && (clearTimeout(p), p = null), r(...T);
  };
  return [(...T) => {
    const L = Date.now(), M = L - s;
    M >= u ? b(T, L) : (f = T, p || (p = setTimeout(() => {
      p = null, b(f);
    }, u - M)));
  }, () => f && b(f), (...T) => b(T)];
}
const as = (r, n, s = 3) => {
  let u = 0;
  const f = ob(50, 250);
  return sb((p) => {
    if (!p || !q.isNumber(p.loaded))
      return;
    const b = p.loaded, _ = p.lengthComputable ? p.total : void 0, w = Math.max(0, _ != null ? Math.min(b, _) : b), S = Math.max(0, w - u), T = f(S);
    u = Math.max(u, w);
    const L = {
      loaded: w,
      total: _,
      progress: _ ? w / _ : void 0,
      bytes: S,
      rate: T || void 0,
      estimated: T && _ ? (_ - w) / T : void 0,
      event: p,
      lengthComputable: _ != null,
      [n ? "download" : "upload"]: !0
    };
    r(L);
  }, s);
}, Kc = (r, n) => {
  const s = r != null;
  return [
    (u) => n[0]({
      lengthComputable: s,
      total: r,
      loaded: u
    }),
    n[1]
  ];
}, Xc = (r, n = q.asap) => (...s) => n(() => r(...s)), ab = Ye.hasStandardBrowserEnv ? /* @__PURE__ */ ((r, n) => (s) => (s = new URL(s, Ye.origin), r.protocol === s.protocol && r.host === s.host && (n || r.port === s.port)))(
  new URL(Ye.origin),
  Ye.navigator && /(msie|trident)/i.test(Ye.navigator.userAgent)
) : () => !0, lb = Ye.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(r, n, s, u, f, p, b) {
      if (typeof document > "u") return;
      const _ = [`${r}=${encodeURIComponent(n)}`];
      q.isNumber(s) && _.push(`expires=${new Date(s).toUTCString()}`), q.isString(u) && _.push(`path=${u}`), q.isString(f) && _.push(`domain=${f}`), p === !0 && _.push("secure"), q.isString(b) && _.push(`SameSite=${b}`), document.cookie = _.join("; ");
    },
    read(r) {
      if (typeof document > "u") return null;
      const n = document.cookie.split(";");
      for (let s = 0; s < n.length; s++) {
        const u = n[s].replace(/^\s+/, ""), f = u.indexOf("=");
        if (f !== -1 && u.slice(0, f) === r)
          try {
            return decodeURIComponent(u.slice(f + 1));
          } catch {
            return u.slice(f + 1);
          }
      }
      return null;
    },
    remove(r) {
      this.write(r, "", Date.now() - 864e5, "/");
    }
  }
) : (
  // Non-standard browser env (web workers, react-native) lack needed support.
  {
    write() {
    },
    read() {
      return null;
    },
    remove() {
    }
  }
);
function ub(r) {
  return typeof r != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(r);
}
function cb(r, n) {
  if (!n)
    return r;
  let s = r.length;
  for (; s > 0 && r.charCodeAt(s - 1) === 47; )
    s--;
  return r.slice(0, s) + "/" + n.replace(/^\/+/, "");
}
const fb = /^https?:(?!\/\/)/i;
function db(r) {
  return r && r.replace(/(^|&)([^=&]*=)?[^&]+/g, (n, s, u = "") => `${s}${u}${ss}`);
}
function hb(r) {
  const n = r.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${ss}@`), s = n.indexOf("#"), f = (s === -1 ? n : n.slice(0, s)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${ss}`
  );
  return s === -1 ? f : `${f}#${db(n.slice(s + 1))}`;
}
function Gc(r, n) {
  if (typeof r == "string") {
    const s = vd(r);
    if (fb.test(s))
      throw new Ot(
        `Invalid URL ${JSON.stringify(hb(s))}: missing "//" after protocol`,
        Ot.ERR_INVALID_URL,
        n
      );
  }
}
function wd(r, n, s, u) {
  Gc(n, u);
  let f = !ub(n);
  return r && (f || s === !1) ? (Gc(r, u), cb(r, n)) : n;
}
const Jc = (r) => r instanceof cn ? { ...r } : r, pb = (r) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(r).concat(
  Object.getOwnPropertySymbols(r).filter(
    (n) => Object.getOwnPropertyDescriptor(r, n).enumerable
  )
) : Object.keys(r);
function qr(r, n) {
  r = r || {}, n = n || {};
  const s = /* @__PURE__ */ Object.create(null);
  Object.defineProperty(s, "hasOwnProperty", {
    // Null-proto descriptor so a polluted Object.prototype.get cannot turn
    // this data descriptor into an accessor descriptor on the way in.
    __proto__: null,
    value: Object.prototype.hasOwnProperty,
    enumerable: !1,
    writable: !0,
    configurable: !0
  });
  function u(T, L, M, et) {
    return q.isPlainObject(T) && q.isPlainObject(L) ? q.merge.call({ caseless: et }, T, L) : q.isPlainObject(L) ? q.merge({}, L) : q.isArray(L) ? L.slice() : L;
  }
  function f(T, L, M, et) {
    if (q.isUndefined(L)) {
      if (!q.isUndefined(T))
        return u(void 0, T, M, et);
    } else return u(T, L, M, et);
  }
  function p(T, L) {
    if (!q.isUndefined(L))
      return u(void 0, L);
  }
  function b(T, L) {
    if (q.isUndefined(L)) {
      if (!q.isUndefined(T))
        return u(void 0, T);
    } else return u(void 0, L);
  }
  function _(T) {
    const L = q.hasOwnProp(n, "transitional") ? n.transitional : void 0;
    if (!q.isUndefined(L))
      if (q.isPlainObject(L)) {
        if (q.hasOwnProp(L, T))
          return L[T];
      } else
        return;
    const M = q.hasOwnProp(r, "transitional") ? r.transitional : void 0;
    if (q.isPlainObject(M) && q.hasOwnProp(M, T))
      return M[T];
  }
  function w(T, L, M) {
    if (q.hasOwnProp(n, M))
      return u(T, L);
    if (q.hasOwnProp(r, M))
      return u(void 0, T);
  }
  const S = {
    url: p,
    method: p,
    data: p,
    baseURL: b,
    transformRequest: b,
    transformResponse: b,
    paramsSerializer: b,
    timeout: b,
    timeoutErrorMessage: b,
    withCredentials: b,
    withXSRFToken: b,
    adapter: b,
    responseType: b,
    xsrfCookieName: b,
    xsrfHeaderName: b,
    onUploadProgress: b,
    onDownloadProgress: b,
    decompress: b,
    maxContentLength: b,
    maxBodyLength: b,
    beforeRedirect: b,
    transport: b,
    httpAgent: b,
    httpsAgent: b,
    cancelToken: b,
    socketPath: b,
    allowedSocketPaths: b,
    responseEncoding: b,
    validateStatus: w,
    headers: (T, L, M) => f(Jc(T), Jc(L), M, !0)
  };
  return q.forEach(pb({ ...r, ...n }), function(L) {
    if (L === "__proto__" || L === "constructor" || L === "prototype") return;
    const M = q.hasOwnProp(S, L) ? S[L] : f, et = q.hasOwnProp(r, L) ? r[L] : void 0, ot = q.hasOwnProp(n, L) ? n[L] : void 0, W = M(et, ot, L);
    q.isUndefined(W) && M !== w || (s[L] = W);
  }), q.hasOwnProp(n, "validateStatus") && q.isUndefined(n.validateStatus) && _("validateStatusUndefinedResolves") === !1 && (q.hasOwnProp(r, "validateStatus") ? s.validateStatus = u(void 0, r.validateStatus) : delete s.validateStatus), s;
}
const mb = ["content-type", "content-length"];
function gb(r, n, s) {
  if (s !== "content-only") {
    r.set(n);
    return;
  }
  Object.entries(n || {}).forEach(([u, f]) => {
    mb.includes(u.toLowerCase()) && r.set(u, f);
  });
}
const bb = (r) => encodeURIComponent(r).replace(
  /%([0-9A-F]{2})/gi,
  (n, s) => String.fromCharCode(parseInt(s, 16))
);
function Ed(r) {
  const n = qr({}, r), s = (M) => q.hasOwnProp(n, M) ? n[M] : void 0, u = s("data");
  let f = s("withXSRFToken");
  const p = s("xsrfHeaderName"), b = s("xsrfCookieName");
  let _ = s("headers");
  const w = s("auth"), S = s("baseURL"), T = s("allowAbsoluteUrls"), L = s("url");
  if (n.headers = _ = cn.from(_), n.url = hd(
    wd(S, L, T, n),
    s("params"),
    s("paramsSerializer")
  ), w) {
    const M = q.getSafeProp(w, "username") || "", et = q.getSafeProp(w, "password") || "";
    try {
      _.set(
        "Authorization",
        "Basic " + btoa(M + ":" + (et ? bb(et) : ""))
      );
    } catch (ot) {
      throw Ot.from(ot, Ot.ERR_BAD_OPTION_VALUE, r);
    }
  }
  if (q.isFormData(u)) {
    const M = q.getSafeProp(u, "getHeaders");
    Ye.hasStandardBrowserEnv || Ye.hasStandardBrowserWebWorkerEnv || q.isReactNative(u) ? _.setContentType(void 0) : q.isFunction(M) && gb(_, M.call(u), s("formDataHeaderPolicy"));
  }
  if (Ye.hasStandardBrowserEnv && (q.isFunction(f) && (f = f(n)), f === !0 || f == null && ab(n.url))) {
    const et = p && b && lb.read(b);
    et && _.set(p, et);
  }
  return n;
}
const _b = typeof XMLHttpRequest < "u", yb = _b && function(r) {
  return new Promise(function(s, u) {
    const f = Ed(r);
    let p = f.data;
    const b = cn.from(f.headers).normalize();
    let { responseType: _, onUploadProgress: w, onDownloadProgress: S } = f, T, L, M, et, ot, W;
    function it() {
      et && et(), ot && ot(), f.cancelToken && f.cancelToken.unsubscribe(T), f.signal && f.signal.removeEventListener("abort", T);
    }
    let I = new XMLHttpRequest();
    I.open(f.method.toUpperCase(), f.url, !0), I.timeout = f.timeout;
    function D(G) {
      if (!I)
        return;
      if (I.status === 0 && (Ra(vd(f.url)) || Ra(Ye.origin)) !== "file" && !(I.responseURL && I.responseURL.startsWith("file:"))) {
        u(new Ot("Request aborted", Ot.ECONNABORTED, r, I)), it(), I = null;
        return;
      }
      try {
        G ? W && W(G) : ot && ot();
      } catch (Z) {
        setTimeout(() => {
          throw Z;
        });
      }
      if (!I)
        return;
      const J = cn.from(
        "getAllResponseHeaders" in I && I.getAllResponseHeaders()
      ), F = {
        data: !_ || _ === "text" || _ === "json" ? I.responseText : I.response,
        status: I.status,
        statusText: I.statusText,
        headers: J,
        config: r,
        request: I
      };
      yd(
        function(dt) {
          s(dt), it();
        },
        function(dt) {
          u(dt), it();
        },
        F
      ), I = null;
    }
    "onloadend" in I ? I.onloadend = D : I.onreadystatechange = function() {
      !I || I.readyState !== 4 || I.status === 0 && !(I.responseURL && I.responseURL.startsWith("file:")) || setTimeout(D);
    }, I.onabort = function() {
      I && (u(new Ot("Request aborted", Ot.ECONNABORTED, r, I)), it(), I = null);
    }, I.onerror = function(J) {
      const at = J && J.message ? J.message : "Network Error", F = new Ot(at, Ot.ERR_NETWORK, r, I);
      F.event = J || null, u(F), it(), I = null;
    }, I.ontimeout = function() {
      let J = f.timeout ? "timeout of " + f.timeout + "ms exceeded" : "timeout exceeded";
      const at = f.transitional || pl;
      f.timeoutErrorMessage && (J = f.timeoutErrorMessage), u(
        new Ot(
          J,
          at.clarifyTimeoutError ? Ot.ETIMEDOUT : Ot.ECONNABORTED,
          r,
          I
        )
      ), it(), I = null;
    }, p === void 0 && b.setContentType(null), "setRequestHeader" in I && q.forEach(ld(b), function(J, at) {
      I.setRequestHeader(at, J);
    }), q.isUndefined(f.withCredentials) || (I.withCredentials = !!f.withCredentials), _ && _ !== "json" && (I.responseType = f.responseType), S && ([M, ot, W] = as(
      S,
      !0
    ), I.addEventListener("progress", M)), w && I.upload && ([L, et] = as(w), I.upload.addEventListener("progress", L), I.upload.addEventListener("loadend", et)), (f.cancelToken || f.signal) && (T = (G) => {
      I && (u(!G || G.type ? new Xi(null, r, I) : G), I.abort(), it(), I = null);
    }, f.cancelToken && f.cancelToken.subscribe(T), f.signal && (f.signal.aborted ? T() : f.signal.addEventListener("abort", T)));
    const nt = Ra(f.url);
    if (nt && !Ye.protocols.includes(nt)) {
      u(
        new Ot(
          "Unsupported protocol " + nt + ":",
          Ot.ERR_BAD_REQUEST,
          r
        )
      ), it();
      return;
    }
    I.send(p || null);
  });
}, vb = (r, n) => {
  if (r = r ? r.filter(Boolean) : [], !n && !r.length)
    return;
  const s = new AbortController();
  let u = !1;
  const f = function(w) {
    if (!u) {
      u = !0, b();
      const S = w instanceof Error ? w : this.reason;
      s.abort(
        S instanceof Ot ? S : new Xi(S instanceof Error ? S.message : S)
      );
    }
  };
  let p = n && setTimeout(() => {
    p = null, f(new Ot(`timeout of ${n}ms exceeded`, Ot.ETIMEDOUT));
  }, n);
  const b = () => {
    r && (p && clearTimeout(p), p = null, r.forEach((w) => {
      w.unsubscribe ? w.unsubscribe(f) : w.removeEventListener("abort", f);
    }), r = null);
  };
  r.forEach((w) => {
    if (!u) {
      if (w.aborted) {
        f.call(w);
        return;
      }
      w.addEventListener("abort", f, { once: !0 });
    }
  });
  const { signal: _ } = s;
  return _.unsubscribe = () => q.asap(b), _;
}, wb = function* (r, n) {
  let s = r.byteLength;
  if (s < n) {
    yield r;
    return;
  }
  let u = 0, f;
  for (; u < s; )
    f = u + n, yield r.slice(u, f), u = f;
}, Eb = async function* (r, n) {
  for await (const s of Sb(r))
    yield* wb(s, n);
}, Sb = async function* (r) {
  if (r[Symbol.asyncIterator]) {
    yield* r;
    return;
  }
  const n = r.getReader();
  try {
    for (; ; ) {
      const { done: s, value: u } = await n.read();
      if (s)
        break;
      yield u;
    }
  } finally {
    await n.cancel();
  }
}, Qc = (r, n, s, u) => {
  const f = Eb(r, n);
  let p = 0, b, _ = (w) => {
    b || (b = !0, u && u(w));
  };
  return new ReadableStream(
    {
      async pull(w) {
        try {
          const { done: S, value: T } = await f.next();
          if (S) {
            _(), w.close();
            return;
          }
          let L = T.byteLength;
          if (s) {
            let M = p += L;
            s(M);
          }
          w.enqueue(new Uint8Array(T));
        } catch (S) {
          throw _(S), S;
        }
      },
      cancel(w) {
        return _(w), f.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, Zc = (r) => r >= 48 && r <= 57 || r >= 65 && r <= 70 || r >= 97 && r <= 102, Sd = (r, n, s) => n + 2 < s && Zc(r.charCodeAt(n + 1)) && Zc(r.charCodeAt(n + 2)), tf = (r) => r <= 57 ? r - 48 : (r & 223) - 55, kb = (r) => r >= 65 && r <= 90 || // A-Z
r >= 97 && r <= 122 || // a-z
r >= 48 && r <= 57 || // 0-9
r === 43 || // +
r === 47 || // /
r === 45 || // - (base64url)
r === 95, xb = (r) => r === 9 || r === 10 || r === 12 || r === 13 || r === 32, Cb = (r) => {
  const n = Math.floor(r / 4), s = r % 4;
  return n * 3 + (s === 2 ? 1 : s === 3 ? 2 : 0);
}, Mb = (r) => {
  const n = r.length;
  let s = 0;
  return n > 0 && r.charCodeAt(n - 1) === 61 && (s++, n > 1 && r.charCodeAt(n - 2) === 61 && s++), Math.floor((n - s) * 3 / 4);
}, Ab = (r) => {
  const n = r.length;
  let s = 0, u = 0, f = !1;
  for (let p = 0; p < n; p++) {
    let b = r.charCodeAt(p);
    if (b === 37 && Sd(r, p, n) && (b = tf(r.charCodeAt(p + 1)) * 16 + tf(r.charCodeAt(p + 2)), p += 2), !xb(b)) {
      if (b === 61) {
        u++;
        continue;
      }
      if (!kb(b) || u > 0) {
        f = !0;
        continue;
      }
      s++;
    }
  }
  return f || u > 2 || u > 0 && (s + u) % 4 !== 0 || s % 4 === 1 ? Mb(r) : Cb(s);
}, Tb = (r, n) => {
  if (!r || typeof r != "string" || !r.startsWith("data:")) return 0;
  const s = r.indexOf(",");
  if (s < 0) return 0;
  const u = r.slice(5, s), f = r.slice(s + 1);
  if (/;base64/i.test(u))
    return n(f);
  let b = 0;
  for (let _ = 0, w = f.length; _ < w; _++) {
    const S = f.charCodeAt(_);
    if (S === 37 && Sd(f, _, w))
      b += 1, _ += 2;
    else if (S < 128)
      b += 1;
    else if (S < 2048)
      b += 2;
    else if (S >= 55296 && S <= 56319 && _ + 1 < w) {
      const T = f.charCodeAt(_ + 1);
      T >= 56320 && T <= 57343 ? (b += 4, _++) : b += 3;
    } else
      b += 3;
  }
  return b;
};
function Rb(r) {
  const n = typeof r == "string" ? r.indexOf("#") : -1;
  return Tb(
    n === -1 ? r : r.slice(0, n),
    Ab
  );
}
const gl = "1.20.0", ef = 64 * 1024, Nb = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: Ko } = q, Ob = (r) => encodeURIComponent(r).replace(
  /%([0-9A-F]{2})/gi,
  (n, s) => String.fromCharCode(parseInt(s, 16))
), nf = (r) => {
  if (!q.isString(r))
    return r;
  try {
    return decodeURIComponent(r);
  } catch {
    return r;
  }
}, rf = (r, ...n) => {
  try {
    return !!r(...n);
  } catch {
    return !1;
  }
}, Lb = (r) => {
  const n = r.indexOf("://");
  let s = r;
  return n !== -1 && (s = s.slice(n + 3)), s.includes("@") || s.includes(":");
}, Ib = (r) => {
  const n = q.global !== void 0 && q.global !== null ? q.global : globalThis, { ReadableStream: s, TextEncoder: u } = n;
  r = q.merge.call(
    {
      skipUndefined: !0
    },
    {
      Request: n.Request,
      Response: n.Response
    },
    r
  );
  const { fetch: f, Request: p, Response: b } = r, _ = f ? Ko(f) : typeof fetch == "function", w = Ko(p), S = Ko(b);
  if (!_)
    return !1;
  const T = _ && Ko(s), L = _ && (typeof u == "function" ? /* @__PURE__ */ ((I) => (D) => I.encode(D))(new u()) : async (I) => new Uint8Array(await new p(I).arrayBuffer())), M = w && T && rf(() => {
    let I = !1;
    const D = new p(Ye.origin, {
      body: new s(),
      method: "POST",
      get duplex() {
        return I = !0, "half";
      }
    }), nt = D.headers.has("Content-Type");
    return D.body != null && D.body.cancel(), I && !nt;
  }), et = S && T && rf(() => q.isReadableStream(new b("").body)), ot = {
    stream: et && ((I) => I.body)
  };
  _ && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((I) => {
    !ot[I] && (ot[I] = (D, nt) => {
      let G = D && D[I];
      if (G)
        return G.call(D);
      throw new Ot(
        `Response type '${I}' is not supported`,
        Ot.ERR_NOT_SUPPORT,
        nt
      );
    });
  });
  const W = async (I) => {
    if (I == null)
      return 0;
    if (q.isBlob(I))
      return I.size;
    if (q.isSpecCompliantForm(I))
      return (await new p(Ye.origin, {
        method: "POST",
        body: I
      }).arrayBuffer()).byteLength;
    if (q.isArrayBufferView(I) || q.isArrayBuffer(I))
      return I.byteLength;
    if (q.isURLSearchParams(I) && (I = I + ""), q.isString(I))
      return (await L(I)).byteLength;
  }, it = async (I, D) => {
    const nt = q.toFiniteNumber(I.getContentLength());
    return nt ?? W(D);
  };
  return async (I) => {
    let {
      url: D,
      method: nt,
      data: G,
      signal: J,
      cancelToken: at,
      timeout: F,
      onDownloadProgress: Z,
      onUploadProgress: dt,
      responseType: ct,
      headers: It,
      withCredentials: lt = "same-origin",
      fetchOptions: Mt,
      maxContentLength: At,
      maxBodyLength: Pt,
      maxRedirects: Lt
    } = Ed(I);
    const Qt = q.isNumber(At) && At > -1, we = q.isNumber(Pt) && Pt > -1, Se = (Kt) => q.hasOwnProp(I, Kt) ? I[Kt] : void 0;
    let Ht = f || fetch;
    ct = ct ? (ct + "").toLowerCase() : "text";
    let re = vb(
      [J, at && at.toAbortSignal()],
      F
    ), Xt = null;
    const ge = re && re.unsubscribe && (() => {
      re.unsubscribe();
    });
    let jt, Wt = null;
    const ae = () => new Ot(
      "Request body larger than maxBodyLength limit",
      Ot.ERR_BAD_REQUEST,
      I,
      Xt
    );
    try {
      let Kt;
      const Jt = Se("auth");
      if (Jt) {
        const P = q.getSafeProp(Jt, "username") || "", $ = q.getSafeProp(Jt, "password") || "";
        Kt = {
          username: P,
          password: $
        };
      }
      if (Lb(D)) {
        const P = new URL(D, Ye.origin);
        if (!Kt && (P.username || P.password)) {
          const $ = nf(P.username), rt = nf(P.password);
          Kt = {
            username: $,
            password: rt
          };
        }
        (P.username || P.password) && (P.username = "", P.password = "", D = P.href);
      }
      if (Kt && (It.delete("authorization"), It.set(
        "Authorization",
        "Basic " + btoa(Ob((Kt.username || "") + ":" + (Kt.password || "")))
      )), Qt && typeof D == "string" && D.startsWith("data:") && Rb(D) > At)
        throw new Ot(
          "maxContentLength size of " + At + " exceeded",
          Ot.ERR_BAD_RESPONSE,
          I,
          Xt
        );
      if (we && nt !== "get" && nt !== "head") {
        const P = await W(G);
        if (typeof P == "number" && isFinite(P) && (jt = P, P > Pt))
          throw ae();
      }
      const Vt = we && (q.isReadableStream(G) || q.isStream(G)), Ke = (P, $, rt) => Qc(
        P,
        ef,
        (kt) => {
          if (we && kt > Pt)
            throw Wt = ae();
          $ && $(kt);
        },
        rt
      );
      if (M && nt !== "get" && nt !== "head" && (dt || Vt)) {
        if (jt = jt ?? await it(It, G), jt !== 0 || Vt) {
          let P = new p(D, {
            method: "POST",
            body: G,
            duplex: "half"
          }), $;
          if (q.isFormData(G) && ($ = P.headers.get("content-type")) && It.setContentType($), P.body) {
            const [rt, kt] = dt && Kc(
              jt,
              as(Xc(dt))
            ) || [];
            G = Ke(P.body, rt, kt);
          }
        }
      } else if (Vt && !w && T && nt !== "get" && nt !== "head")
        G = Ke(G);
      else if (Vt && w && !M && nt !== "get" && nt !== "head")
        throw new Ot(
          "Stream request bodies are not supported by the current fetch implementation",
          Ot.ERR_NOT_SUPPORT,
          I,
          Xt
        );
      q.isString(lt) || (lt = lt ? "include" : "omit");
      const Fe = w && "credentials" in p.prototype;
      if (q.isFormData(G)) {
        const P = It.getContentType();
        P && /^multipart\/form-data/i.test(P) && !/boundary=/i.test(P) && It.delete("content-type");
      }
      It.set("User-Agent", "axios/" + gl, !1);
      const $t = Mt == null ? Mt : Object.assign(/* @__PURE__ */ Object.create(null), Mt);
      $t && (delete $t.body, delete $t.headers, delete $t.method, delete $t.signal, delete $t.duplex, delete $t.credentials);
      const be = Object.assign(/* @__PURE__ */ Object.create(null), $t, {
        signal: re,
        method: nt.toUpperCase(),
        headers: ld(It.normalize()),
        body: G,
        duplex: "half",
        credentials: Fe ? lt : void 0
      });
      w && (q.forEach(Nb, (P, $) => {
        be[$] === void 0 && (be[$] = P);
      }), be.signal === void 0 && (be.signal = null), be.body === void 0 && (be.body = null)), Lt === 0 && (be.redirect = "manual", $t && ($t.redirect = "manual")), Xt = w && new p(D, be);
      let ie = await (w ? Ht(Xt, $t) : Ht(D, be));
      const Xe = cn.from(ie.headers);
      if (Qt) {
        const P = q.toFiniteNumber(Xe.getContentLength());
        if (P != null && P > At)
          throw new Ot(
            "maxContentLength size of " + At + " exceeded",
            Ot.ERR_BAD_RESPONSE,
            I,
            Xt
          );
      }
      const $e = et && (ct === "stream" || ct === "response");
      if (et && ie.body && (Z || Qt || $e && ge)) {
        const P = {};
        ["status", "statusText", "headers"].forEach((ne) => {
          P[ne] = ie[ne];
        });
        const $ = q.toFiniteNumber(Xe.getContentLength()), [rt, kt] = Z && Kc(
          $,
          as(Xc(Z), !0)
        ) || [];
        let zt = 0;
        const ee = (ne) => {
          if (Qt && (zt = ne, zt > At))
            throw new Ot(
              "maxContentLength size of " + At + " exceeded",
              Ot.ERR_BAD_RESPONSE,
              I,
              Xt
            );
          rt && rt(ne);
        };
        ie = new b(
          Qc(ie.body, ef, ee, () => {
            kt && kt(), ge && ge();
          }),
          P
        );
      }
      ct = ct || "text";
      let Oe = await ot[q.findKey(ot, ct) || "text"](
        ie,
        I
      );
      if (Qt && !et && !$e) {
        let P;
        if (Oe != null && (typeof Oe.byteLength == "number" ? P = Oe.byteLength : typeof Oe.size == "number" ? P = Oe.size : typeof Oe == "string" && (P = typeof u == "function" ? new u().encode(Oe).byteLength : Oe.length)), typeof P == "number" && P > At)
          throw new Ot(
            "maxContentLength size of " + At + " exceeded",
            Ot.ERR_BAD_RESPONSE,
            I,
            Xt
          );
      }
      return !$e && ge && ge(), await new Promise((P, $) => {
        yd(P, $, {
          data: Oe,
          headers: cn.from(ie.headers),
          status: ie.status,
          statusText: ie.statusText,
          config: I,
          request: Xt
        });
      });
    } catch (Kt) {
      if (ge && ge(), re && re.aborted && re.reason instanceof Ot) {
        const Jt = re.reason;
        throw Jt.config = I, Xt && (Jt.request = Xt), Kt !== Jt && Object.defineProperty(Jt, "cause", {
          __proto__: null,
          value: Kt,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), Jt;
      }
      if (Wt)
        throw Xt && !Wt.request && (Wt.request = Xt), Wt;
      if (Kt instanceof Ot)
        throw Xt && !Kt.request && (Kt.request = Xt), Kt;
      if (Kt && Kt.name === "TypeError" && /Load failed|fetch/i.test(Kt.message)) {
        const Jt = new Ot(
          "Network Error",
          Ot.ERR_NETWORK,
          I,
          Xt,
          Kt && Kt.response
        );
        throw Object.defineProperty(Jt, "cause", {
          __proto__: null,
          value: Kt.cause || Kt,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), Jt;
      }
      throw Ot.from(Kt, Kt && Kt.code, I, Xt, Kt && Kt.response);
    }
  };
}, Pb = /* @__PURE__ */ new Map(), kd = (r) => {
  let n = r && r.env || {};
  const { fetch: s, Request: u, Response: f } = n, p = [u, f, s];
  let b = p.length, _ = b, w, S, T = Pb;
  for (; _--; )
    w = p[_], S = T.get(w), S === void 0 && T.set(w, S = _ ? /* @__PURE__ */ new Map() : Ib(n)), T = S;
  return S;
};
kd();
const bl = {
  http: j0,
  xhr: yb,
  fetch: {
    get: kd
  }
};
q.forEach(bl, (r, n) => {
  if (r) {
    try {
      Object.defineProperty(r, "name", { __proto__: null, value: n });
    } catch {
    }
    Object.defineProperty(r, "adapterName", { __proto__: null, value: n });
  }
});
const of = (r) => `- ${r}`, Db = (r) => q.isFunction(r) || r === null || r === !1;
function Fb(r, n) {
  r = q.isArray(r) ? r : [r];
  const { length: s } = r;
  let u, f;
  const p = {};
  for (let b = 0; b < s; b++) {
    u = r[b];
    let _;
    if (f = u, !Db(u) && (f = bl[(_ = String(u)).toLowerCase()], f === void 0))
      throw new Ot(`Unknown adapter '${_}'`);
    if (f && (q.isFunction(f) || (f = f.get(n))))
      break;
    p[_ || "#" + b] = f;
  }
  if (!f) {
    const b = Object.entries(p).map(
      ([w, S]) => `adapter ${w} ` + (S === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let _ = s ? b.length > 1 ? `since :
` + b.map(of).join(`
`) : " " + of(b[0]) : "as no adapter specified";
    throw new Ot(
      "There is no suitable adapter to dispatch the request " + _,
      Ot.ERR_NOT_SUPPORT
    );
  }
  return f;
}
const xd = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: Fb,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: bl
};
function Na(r) {
  if (r.cancelToken && r.cancelToken.throwIfRequested(), r.signal && r.signal.aborted)
    throw new Xi(null, r);
}
function Oa(r) {
  const n = q.toSafeFlatObject(r);
  return Na(n), n.headers = cn.from(q.getSafeProp(n, "headers")), n.data = Ta.call(n, n.transformRequest), ["post", "put", "patch"].indexOf(n.method) !== -1 && n.headers.setContentType("application/x-www-form-urlencoded", !1), xd.getAdapter(n.adapter || Ki.adapter, n)(n).then(
    function(f) {
      Na(n), n.response = f;
      try {
        f.data = Ta.call(n, n.transformResponse, f);
      } finally {
        delete n.response;
      }
      return f.headers = cn.from(f.headers), f;
    },
    function(f) {
      if (!_d(f) && (Na(n), f && f.response)) {
        n.response = f.response;
        try {
          f.response.data = Ta.call(
            n,
            n.transformResponse,
            f.response
          );
        } finally {
          delete n.response;
        }
        f.response.headers = cn.from(f.response.headers);
      }
      return Promise.reject(f);
    }
  );
}
const vs = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((r, n) => {
  vs[r] = function(u) {
    return typeof u === r || "a" + (n < 1 ? "n " : " ") + r;
  };
});
const sf = {};
vs.transitional = function(n, s, u) {
  function f(p, b) {
    return "[Axios v" + gl + "] Transitional option '" + p + "'" + b + (u ? ". " + u : "");
  }
  return (p, b, _) => {
    if (n === !1)
      throw new Ot(
        f(b, " has been removed" + (s ? " in " + s : "")),
        Ot.ERR_DEPRECATED
      );
    return s && !sf[b] && (sf[b] = !0, console.warn(
      f(
        b,
        " has been deprecated since v" + s + " and will be removed in the near future"
      )
    )), n ? n(p, b, _) : !0;
  };
};
vs.spelling = function(n) {
  return (s, u) => (console.warn(`${u} is likely a misspelling of ${n}`), !0);
};
function $b(r, n, s) {
  if (typeof r != "object" || r === null)
    throw new Ot("options must be an object", Ot.ERR_BAD_OPTION_VALUE);
  const u = Object.keys(r);
  let f = u.length;
  for (; f-- > 0; ) {
    const p = u[f], b = Object.prototype.hasOwnProperty.call(n, p) ? n[p] : void 0;
    if (b) {
      const _ = r[p], w = _ === void 0 || b(_, p, r);
      if (w !== !0)
        throw new Ot(
          "option " + p + " must be " + w,
          Ot.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (s !== !0)
      throw new Ot("Unknown option " + p, Ot.ERR_BAD_OPTION);
  }
}
const es = {
  assertOptions: $b,
  validators: vs
}, an = es.validators;
let Ur = class {
  constructor(n) {
    this.defaults = n || {}, this.interceptors = {
      request: new Wc(),
      response: new Wc()
    };
  }
  /**
   * Dispatch a request
   *
   * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
   * @param {?Object} config
   *
   * @returns {Promise} The Promise to be fulfilled
   */
  async request(n, s) {
    try {
      return await this._request(n, s);
    } catch (u) {
      if (u instanceof Error)
        try {
          let f = {};
          Error.captureStackTrace ? Error.captureStackTrace(f) : f = new Error();
          const p = f.stack;
          let b = "";
          if (typeof p == "string") {
            const _ = p.indexOf(`
`);
            b = _ === -1 ? "" : p.slice(_ + 1);
          }
          if (!u.stack)
            u.stack = b;
          else if (b) {
            const _ = b.indexOf(`
`), w = _ === -1 ? -1 : b.indexOf(`
`, _ + 1), S = w === -1 ? "" : b.slice(w + 1);
            String(u.stack).endsWith(S) || (u.stack += `
` + b);
          }
        } catch {
        }
      throw u;
    }
  }
  _request(n, s) {
    typeof n == "string" ? (s = s || {}, s.url = n) : s = n || {}, s = qr(this.defaults, s);
    const { transitional: u, paramsSerializer: f, headers: p } = s;
    u !== void 0 && es.assertOptions(
      u,
      {
        silentJSONParsing: an.transitional(an.boolean),
        forcedJSONParsing: an.transitional(an.boolean),
        clarifyTimeoutError: an.transitional(an.boolean),
        legacyInterceptorReqResOrdering: an.transitional(an.boolean),
        advertiseZstdAcceptEncoding: an.transitional(an.boolean),
        validateStatusUndefinedResolves: an.transitional(an.boolean)
      },
      !1
    ), f != null && (q.isFunction(f) ? s.paramsSerializer = {
      serialize: f
    } : es.assertOptions(
      f,
      {
        encode: an.function,
        serialize: an.function
      },
      !0
    )), s.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? s.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : s.allowAbsoluteUrls = !0), es.assertOptions(
      s,
      {
        baseUrl: an.spelling("baseURL"),
        withXsrfToken: an.spelling("withXSRFToken")
      },
      !0
    ), s.method = (q.getSafeProp(s, "method") || q.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    let b = p && q.merge(p.common, p[s.method]);
    p && q.forEach(bd.concat("common"), (ot) => {
      delete p[ot];
    }), s.headers = cn.concat(b, p);
    const _ = [];
    let w = !0;
    this.interceptors.request.forEach(function(W) {
      if (typeof W.runWhen == "function" && W.runWhen(s) === !1)
        return;
      w = w && W.synchronous;
      const it = s.transitional || pl;
      it && it.legacyInterceptorReqResOrdering ? _.unshift(W.fulfilled, W.rejected) : _.push(W.fulfilled, W.rejected);
    });
    const S = [];
    this.interceptors.response.forEach(function(W) {
      S.push(W.fulfilled, W.rejected);
    });
    let T, L = 0, M;
    if (!w) {
      const ot = [Oa.bind(this), void 0];
      for (ot.unshift(..._), ot.push(...S), M = ot.length, T = Promise.resolve(s); L < M; )
        T = T.then(ot[L++], ot[L++]);
      return T;
    }
    M = _.length;
    let et = s;
    for (; L < M; ) {
      const ot = _[L++], W = _[L++];
      try {
        et = ot ? ot(et) : et;
      } catch (it) {
        if (!W) {
          T = Promise.reject(it);
          break;
        }
        try {
          const I = W.call(this, it);
          q.isThenable(I) && (T = Promise.resolve(I).then(
            () => Oa.call(this, et)
          ));
        } catch (I) {
          T = Promise.reject(I);
        }
        break;
      }
    }
    if (!T)
      try {
        T = Oa.call(this, et);
      } catch (ot) {
        T = Promise.reject(ot);
      }
    for (L = 0, M = S.length; L < M; )
      T = T.then(S[L++], S[L++]);
    return T;
  }
  getUri(n) {
    n = qr(this.defaults, n);
    const s = wd(n.baseURL, n.url, n.allowAbsoluteUrls, n);
    return hd(s, n.params, n.paramsSerializer);
  }
};
q.forEach(["delete", "get", "head", "options"], function(n) {
  Ur.prototype[n] = function(s, u) {
    return this.request(
      qr(u || {}, {
        method: n,
        url: s,
        data: u && q.hasOwnProp(u, "data") ? u.data : void 0
      })
    );
  };
});
q.forEach(["post", "put", "patch", "query"], function(n) {
  function s(u) {
    return function(p, b, _) {
      return this.request(
        qr(_ || {}, {
          method: n,
          headers: u ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: p,
          data: b
        })
      );
    };
  }
  Ur.prototype[n] = s(), n !== "query" && (Ur.prototype[n + "Form"] = s(!0));
});
let zb = class Cd {
  constructor(n) {
    if (typeof n != "function")
      throw new TypeError("executor must be a function.");
    let s;
    this.promise = new Promise(function(p) {
      s = p;
    });
    const u = this;
    this.promise.then((f) => {
      if (!u._listeners) return;
      let p = u._listeners.length;
      for (; p-- > 0; )
        u._listeners[p](f);
      u._listeners = null;
    }), this.promise.then = (f) => {
      let p;
      const b = new Promise((_) => {
        u.subscribe(_), p = _;
      }).then(f);
      return b.cancel = function() {
        u.unsubscribe(p);
      }, b;
    }, n(function(p, b, _) {
      u.reason || (u.reason = new Xi(p, b, _), s(u.reason));
    });
  }
  /**
   * Throws a `CanceledError` if cancellation has been requested.
   */
  throwIfRequested() {
    if (this.reason)
      throw this.reason;
  }
  /**
   * Subscribe to the cancel signal
   */
  subscribe(n) {
    if (this.reason) {
      n(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(n) : this._listeners = [n];
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(n) {
    if (!this._listeners)
      return;
    const s = this._listeners.indexOf(n);
    s !== -1 && this._listeners.splice(s, 1);
  }
  toAbortSignal() {
    const n = new AbortController(), s = (u) => {
      n.abort(u);
    };
    return this.subscribe(s), n.signal.unsubscribe = () => this.unsubscribe(s), n.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let n;
    return {
      token: new Cd(function(f) {
        n = f;
      }),
      cancel: n
    };
  }
};
function Ub(r) {
  return function(s) {
    return r.apply(null, s);
  };
}
function Bb(r) {
  return q.isObject(r) && r.isAxiosError === !0;
}
const ns = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  /**
   * @deprecated Use `ContentTooLarge` instead.
   */
  PayloadTooLarge: 413,
  ContentTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  /**
   * @deprecated Use `UnprocessableContent` instead.
   */
  UnprocessableEntity: 422,
  UnprocessableContent: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerReturnsAnUnknownError: 520,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526
};
Object.entries(ns).forEach(([r, n]) => {
  ns[n] === void 0 && (ns[n] = r);
});
function Md(r) {
  const n = new Ur(r), s = Jf(Ur.prototype.request, n);
  return q.extend(s, Ur.prototype, n, { allOwnKeys: !0 }), q.extend(s, n, null, { allOwnKeys: !0 }), s.create = function(f) {
    return Md(qr(r, f));
  }, s;
}
const De = Md(Ki);
De.Axios = Ur;
De.CanceledError = Xi;
De.CancelToken = zb;
De.isCancel = _d;
De.VERSION = gl;
De.toFormData = ys;
De.AxiosError = Ot;
De.Cancel = De.CanceledError;
De.all = function(n) {
  return Promise.all(n);
};
De.spread = Ub;
De.isAxiosError = Bb;
De.mergeConfig = qr;
De.AxiosHeaders = cn;
De.formToJSON = (r) => gd(q.isHTMLForm(r) ? new FormData(r) : r);
De.getAdapter = xd.getAdapter;
De.HttpStatusCode = ns;
De.default = De;
const {
  Axios: m2,
  AxiosError: g2,
  CanceledError: b2,
  isCancel: _2,
  CancelToken: y2,
  VERSION: v2,
  all: w2,
  Cancel: E2,
  isAxiosError: S2,
  spread: k2,
  toFormData: x2,
  AxiosHeaders: C2,
  HttpStatusCode: M2,
  formToJSON: A2,
  getAdapter: T2,
  mergeConfig: R2,
  create: N2
} = De, ws = De.create({
  withCredentials: !0,
  timeout: 18e4,
  // Add a timeout of 3 minutes
  headers: {
    "Content-Type": "application/json"
  }
});
function af() {
  const r = "csrftoken=", s = decodeURIComponent(document.cookie).split(";");
  for (let u of s)
    if (u = u.trim(), u.indexOf(r) === 0)
      return u.substring(r.length);
  return "";
}
ws.interceptors.request.use(
  (r) => r,
  (r) => Promise.reject(r)
);
ws.interceptors.response.use(
  (r) => r,
  (r) => {
    if (r.response)
      switch (r.response.status) {
        case 401:
          console.error("Unauthorized: Please log in", r.response.data);
          break;
        case 403:
          console.error(
            "Forbidden: You don't have permission",
            r.response.data
          );
          break;
        case 404:
          console.error(
            "Not Found: The requested resource doesn't exist",
            r.response.data
          );
          break;
        case 422:
          console.error("Validation Error:", r.response.data);
          break;
        case 500:
          console.error(
            "Server Error: Please try again later",
            r.response.data
          );
          break;
        default:
          console.error(
            `Error ${r.response.status}: ${r.response.data}`
          );
      }
    else r.request ? console.error("Network Error: No response received") : console.error("Request Error:", r.message);
    return Promise.reject(r);
  }
);
function lf(r, n = {}) {
  const s = Ha(r), u = Be(null), f = Be(null), p = Be(!0), b = ws.get(s, {
    headers: n
  }).then((_) => (f.value = _.data, p.value = !1, { loading: p, backendError: u, responseData: f })).catch((_) => (u.value = _, p.value = !1, { loading: p, backendError: u, responseData: f }));
  return {
    loading: p,
    backendError: u,
    responseData: f,
    then: (_, w) => b.then(_, w)
  };
}
function uf(r, n, s = {}) {
  const u = Ha(r), f = Be(null), p = Be(null), b = Be(!0), _ = ws.post(u, Ha(n), {
    headers: s
  }).then((w) => (p.value = w.data, b.value = !1, { loading: b, backendError: f, responseData: p })).catch((w) => (f.value = w, b.value = !1, { loading: b, backendError: f, responseData: p }));
  return {
    loading: b,
    backendError: f,
    responseData: p,
    then: (w, S) => _.then(w, S)
  };
}
const ci = {
  async wspost(r, n, s = {}) {
    const u = {
      Authorization: "Bearer " + window.service_token
    }, { loading: f, backendError: p, responseData: b } = await uf(
      window.service_url + r,
      n,
      { ...u, ...s }
    );
    if (p.value)
      throw new Error(p.value);
    return { loading: f, responseData: b };
  },
  async wsget(r, n = {}) {
    const s = {
      Authorization: "Bearer " + window.service_token
    }, { loading: u, backendError: f, responseData: p } = await lf(
      window.service_url + r,
      { ...s, ...n }
    );
    if (f.value)
      throw new Error(f.value);
    return { loading: u, responseData: p };
  },
  async post(r, n, s = {}) {
    const u = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": af(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: f, backendError: p, responseData: b } = await uf(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + r,
      n,
      { ...u, ...s }
    );
    if (p.value)
      throw new Error(p.value);
    return { loading: f, responseData: b };
  },
  async get(r, n = {}) {
    const s = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": af(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: u, backendError: f, responseData: p } = await lf(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + r,
      { ...s, ...n }
    );
    if (f.value)
      throw new Error(f.value);
    return { loading: u, responseData: p };
  }
}, La = (r) => r && typeof r == "object" && !Array.isArray(r), Ka = (r, ...n) => {
  if (!n.length) return r;
  const s = n.shift();
  if (La(r) && La(s))
    for (const u in s)
      La(s[u]) ? (r[u] || Object.assign(r, { [u]: {} }), Ka(r[u], s[u])) : Object.assign(r, { [u]: s[u] });
  return Ka(r, ...n);
}, jb = Ka(
  {},
  { de: {
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bedarfs-Ausreißer" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Artikel" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Standort" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Kunde" } },
    "Select panel sequence": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel sequence" } },
    "Select panel measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel measure" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Lesezeichen für bevorzugte Berichtskonfigurationen" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "speichern" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "CSV oder Excel-Datei importieren" } },
    Customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Anpassen" } },
    parameters: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Parameter" } },
    "Forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Vorhersage-Methode" } },
    "Select forecast method, only possible at single item/location/customer level": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select forecast method, only possible at single item/location/customer level" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Gleitender Mittelwert" } },
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automatisch" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Konstant" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Trend" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saisonal" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Periodisch" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manuell" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Selected forecast method" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Geschätzter Prognosefehler" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Alle Bestellungen" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Offene Aufträge" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bestellunganpassung" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prognose Basis" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prognose überschreiben" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prognose gesamt" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prognose Netto" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prognose verbraucht" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Vergangene Prognose" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Übernehmen" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Aktualisieren" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Überschreibungsmaßnahme" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "von" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bis" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bearbeiten" } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Änderungen speichern" } },
    "Undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Änderungen rückgängig machen" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Rückgängig" } },
    attributes: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Attribute" } },
    forecast: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prognose" } },
    comments: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Kommentare" } },
    "Available Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Verfügbares Kreuz" } },
    "Selected Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ausgewähltes Kreuz" } },
    "Show descriptions": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Zeige die Beschreibungen" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Abbruch" } },
    Reset: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Zurücksetzen" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "item-location": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Standort" } },
    "new item comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Kommentar neuer Artikel" } },
    "new item-location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Kommentar neuer Artikelstandort" } },
    "new location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Kommentar neuer Standort" } },
    "new customer comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "new customer comment" } },
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Geben Sie Ihre Suchbegriffe ein" } }
  } },
  { en: {
    "Select panel sequence": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel sequence" } },
    "Select panel measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel measure" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "item" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "location" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "customer" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Import CSV or Excel file" } },
    Customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Customize" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } }
  } },
  { es: {
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Demanda atípica" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ítem" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ubicación" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cliente" } },
    "Select panel sequence": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Seleccionar la secuencia de los paneles" } },
    "Select panel measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel measure" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Guarda como marcadores tus configuraciones de informes favoritas" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "guardar" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importar archivo CSV o Excel" } },
    Customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Personalizar" } },
    parameters: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "parámetros" } },
    "Forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Método de pronóstico" } },
    "Select forecast method, only possible at single item/location/customer level": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select forecast method, only possible at single item/location/customer level" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Media móvil" } },
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automático" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Constante" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tendencia" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Estacional" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Intermitente" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manual" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Método de pronóstico seleccionado" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error de pronóstico estimado" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de pedidos" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pedidos abiertas" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ajuste pedidos" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pronóstico base" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pronóstico anulado" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "planificación total" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pronóstico neto" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pronóstico consumido" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "planificación pasado" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Actualizar" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "medida de sobrescritura" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "desde" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "hasta" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "editar" } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "guardar cambios" } },
    "Undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deshacer cambios" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deshacer" } },
    attributes: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "atributos" } },
    forecast: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pronóstico" } },
    comments: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "comentarios" } },
    "Available Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cruces disponibles" } },
    "Selected Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cruce seleccionado" } },
    "Show descriptions": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Mostrar descripciones" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancelar" } },
    Reset: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Resetear" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "item-location": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ubicación" } },
    "new item comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "comentario de nuevo ítem" } },
    "new item-location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "comentario de nuevo ítem-ubicación" } },
    "new location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "comentario de nueva ubicación" } },
    "new customer comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nuevo comentario de cliente" } },
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Introduzca un valor completo." } }
  } },
  { fr: {
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exception de la demande" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "article" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "emplacement" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "client" } },
    "Select panel sequence": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sélectionner la séquence des panneaux" } },
    "Select panel measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sélectionner le panneau des mesures" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Régler l'horizon de temps" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ajoutez vos configurations de rapports préférées à vos favoris" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sauvegarder" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importer un fichier CSV ou Excel" } },
    Customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Personaliser" } },
    parameters: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "paramètres" } },
    "Forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Methode de prévision" } },
    "Select forecast method, only possible at single item/location/customer level": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select forecast method, only possible at single item/location/customer level" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Moyenne mobile" } },
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automatique" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Constant" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tendance" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saisonnal" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Intermittent" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manuel" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sélectionner la méthode de calcul de prévisions" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erreur de prévision estimée" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total des ordres" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordres ouverts" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ajustement des commandes" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prévision de base" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ajustement de prévision" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prévision totale" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prévision nette" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prévision consommée" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prévision passée" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Appliquer" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Mettre à jour" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sélectionner le panneau des mesures" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "de" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "jusqu'à" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "modifier" } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "enregistrer les modifications" } },
    "Undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Annuler les modifications" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Annuler" } },
    attributes: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "attributs" } },
    forecast: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prévision" } },
    comments: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "commentaires" } },
    "Available Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Croix disponible" } },
    "Selected Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Croix sélectionnée" } },
    "Show descriptions": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Monter les descriptions" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Annuler" } },
    Reset: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Réinitialiser" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "item-location": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "emplacement" } },
    "new item comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nouveau commentaire pièce" } },
    "new item-location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nouveau commentaire emplacement-pièce" } },
    "new location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nouveau commentaire emplacement" } },
    "new customer comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nouveau commentaire client" } },
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Entrez vos termes de recherche" } }
  } },
  { he: {
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ביקוש קיצוני" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מוצר" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מיקום" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "לקוח" } },
    "Select panel sequence": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בחר רצף לוח" } },
    "Select panel measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel measure" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ייבא קובץ CSV או Excel" } },
    Customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "התאמה אישית" } },
    parameters: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "פרמטרים" } },
    "Forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שיטת התחזית" } },
    "Select forecast method, only possible at single item/location/customer level": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select forecast method, only possible at single item/location/customer level" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ממוצע נע" } },
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אוטומטי" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "קבוע" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מגמה" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "עונתי" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "לסירוגין" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ידני" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שיטת התחזית שנבחרה" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Estimated forecast error" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סה\\" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הזמנות פתוחות" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "התאמת הזמנות" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תחזית בסיס" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "דריסת תחזית" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סה\\" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תחזית נטו" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תחזית נצרכת" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "past forecast" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בחירת %s" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "-מ" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שמור שינויים" } },
    "Undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אל תשמור את השינויים" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בטל" } },
    attributes: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תכונות" } },
    forecast: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תחזית" } },
    comments: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תגובות" } },
    "Available Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הצטלבות זמינה" } },
    "Selected Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הצטלבות נבחרת" } },
    "Show descriptions": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Show descriptions" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בטל" } },
    Reset: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אפס" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "item-location": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מיקום" } },
    "new item comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תגובה חדשה על פריט" } },
    "new item-location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תגובה חדשה על פריט-מיקום" } },
    "new location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תגובה חדשה על מיקום" } },
    "new customer comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תגובה חדשה של לקוח" } },
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הכנס את מונחי החיפוש" } }
  } },
  { hr: {
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Demand outlier" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "artikal" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lokacija" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "kupac" } },
    "Select panel sequence": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel sequence" } },
    "Select panel measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel measure" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uvezi CSV ili Excel datoteku" } },
    Customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prilagodi" } },
    parameters: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Parametri" } },
    "Forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Metod prognoze" } },
    "Select forecast method, only possible at single item/location/customer level": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select forecast method, only possible at single item/location/customer level" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Pomični prosjek" } },
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automatski" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Stalno" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Trend" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sezonski" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Isprekidano" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ručno" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Selected forecast method" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Estimated forecast error" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ukupno narudžbi" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "otvorene narudžbe" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prilagodba narudžbi" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vremenska prognoza" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "override prognoze" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ukupno prognozirano" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "netto prognoza" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prognoza, potrošeno" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "past forecast" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Datum/vrijeme" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odaberi %s" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "od" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "spremite promjene" } },
    "Undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Poništavanje promjena" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Poništi" } },
    attributes: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Atributi" } },
    forecast: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prognoza" } },
    comments: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Komentar" } },
    "Available Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Dostupni križ" } },
    "Selected Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Izabrani križ" } },
    "Show descriptions": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Show descriptions" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odustani" } },
    Reset: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Poništi" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "item-location": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lokacija" } },
    "new item comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Komentar novog artikla" } },
    "new item-location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Komentar novog artikla-lokacije" } },
    "new location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Komentar nove lokacije" } },
    "new customer comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "new customer comment" } },
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unesite kompletnu vrijednost." } }
  } },
  { it: {
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deviazione della domanda" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "articolo" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sede" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cliente" } },
    "Select panel sequence": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Selezione la sequenza dei pannelli" } },
    "Select panel measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel measure" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Salva la visualizzazione del report" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "salva" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importa file CSV o Excel" } },
    Customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Personalizza" } },
    parameters: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "parametri" } },
    "Forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Metodo di previsione" } },
    "Select forecast method, only possible at single item/location/customer level": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select forecast method, only possible at single item/location/customer level" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Media mobile" } },
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automatico" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Costante [procedura di previsione]" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tendenza" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Stagionale" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Intermittente" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manuale" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Metodo di previsione selezionato" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Errore di previsione stimato" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordini totali" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordini aperti" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "adattamento degli ordini" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forecast baseline" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsione prevalente" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsione totale" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsione netta" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsione consumata" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forecast passato" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Applica" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Aggiorna" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "misura" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "da" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "a" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "modifica" } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "salvare le modifiche" } },
    "Undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Annulla le modifiche" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Annulla" } },
    attributes: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "attributi" } },
    forecast: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsione" } },
    comments: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "commenti" } },
    "Available Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Disponibilità trasversale" } },
    "Selected Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Selezione trasversale" } },
    "Show descriptions": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Mostra descrizioni" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancella" } },
    Reset: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ripristina" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "item-location": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sede" } },
    "new item comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nuovo commento sull'articolo" } },
    "new item-location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nuovo commento su articolo-sede" } },
    "new location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nuovo commento sulla sede" } },
    "new customer comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "new customer comment" } },
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Inserisci un valore completo." } }
  } },
  { ja: {
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Demand outlier" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "商品" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "地域" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "顧客" } },
    "Select panel sequence": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel sequence" } },
    "Select panel measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel measure" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "CSVまたはExcelファイルのインポート" } },
    Customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "カスタマイズ" } },
    parameters: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "パラメーター" } },
    "Forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "予測方式" } },
    "Select forecast method, only possible at single item/location/customer level": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select forecast method, only possible at single item/location/customer level" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "移動平均" } },
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "自動" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "一定" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "傾向" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "季節の" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "断続する" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "マニュアル" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "選択された予測方式" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "予測の誤差を見積もり" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "注文の合計" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "注文を開く" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "注文の修正" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ベースライン予測" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "予測を上書き" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "合計予測" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "正味予測" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "消費された予測" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "past forecast" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "更新" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s を選択" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "から" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "編集" } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "変更を保存" } },
    "Undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "変更を元に戻す" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "元に戻す" } },
    attributes: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "属性" } },
    forecast: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "予測" } },
    comments: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "コメント" } },
    "Available Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "選択可能なクロス" } },
    "Selected Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "選択されたクロス" } },
    "Show descriptions": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Show descriptions" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "キャンセル" } },
    Reset: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "リセット" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "item-location": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "地域" } },
    "new item comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新規項目コメント" } },
    "new item-location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新規商品ロケーションコメント" } },
    "new location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新規ロケーションコメント" } },
    "new customer comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "new customer comment" } },
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "すべての値を入力してください。" } }
  } },
  { nl: {
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exceptionele vraag" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "product" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "locatie" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "klant" } },
    "Select panel sequence": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Selecteer panel sequentie" } },
    "Select panel measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Selecteer panel measure" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "instellen tijdshorizon" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark je favoriete rapport configuraties" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importeer CSV of Excel bestand" } },
    Customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Personaliseer" } },
    parameters: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "parameters" } },
    "Forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Forecastmethode" } },
    "Select forecast method, only possible at single item/location/customer level": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select forecast method, only possible at single item/location/customer level" } },
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automatisch" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Constant" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Trend" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Seizoensgebonden" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Intermitterend" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Voortschrijdend gemiddelde" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manueel" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Geselecteerde forecastmethode" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Geschatte forecast error" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "totale orders" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "open orders" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "order correctie" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forecast baseline" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forecast override" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "totale forecast" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "netto forecast" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geconsumeerde forecast" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "historische forecast" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uitvoeren" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "selecteer measure" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "van" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tot" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update naar" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Vermeerder met" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sla wijzigingen op" } },
    "Undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Undo wijzigingen" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Undo" } },
    attributes: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "eigenschappen" } },
    forecast: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forecast" } },
    comments: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "commentaar" } },
    "Available Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Beschikbaar kruis" } },
    "Selected Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Geselecteerde kruis" } },
    "Show descriptions": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Toon omschrijvingen" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Annuleer" } },
    Reset: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Reset" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "item-location": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "product-locatie" } },
    "new item comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nieuwe productcommentaar" } },
    "new item-location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nieuw product-locatie commentaar" } },
    "new location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nieuwe locatiecommentaar" } },
    "new customer comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "new customer comment" } },
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Geef je commentaar hier..." } }
  } },
  { "pt-br": {
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Demanda atípica" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "artigo" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "localização" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cliente" } },
    "Select panel sequence": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Seleccionar sequência dos painéis" } },
    "Select panel measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel measure" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "salvar" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importar ficheiro Excel ou CSV" } },
    Customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Customizar" } },
    parameters: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "parâmetros" } },
    "Forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Método de previsão" } },
    "Select forecast method, only possible at single item/location/customer level": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select forecast method, only possible at single item/location/customer level" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Média móvel" } },
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automático" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Constante" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tendência" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sazonal" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Intermitente" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manual" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Seleccionar método de previsão" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erro estimado da previsão" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de ordens" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordens abertas" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ajuste de ordens" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "linha de base das previsões" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forçar previsão" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de previsões" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsão líquida" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsão consumida" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsão passada" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Atualizar" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "medida de substituição" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "de" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "até" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "editar" } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "guardar alterações" } },
    "Undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Reverter alterações" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Desfazer" } },
    attributes: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "atributos" } },
    forecast: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsão" } },
    comments: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "comentários" } },
    "Available Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cruzamentos disponíveis" } },
    "Selected Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cruzamento selecionado" } },
    "Show descriptions": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Show descriptions" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancelar" } },
    Reset: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Reset" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "item-location": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "localização" } },
    "new item comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "novo comentário de artigo" } },
    "new item-location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "novo comentário de artigo-localização" } },
    "new location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "novo comentário de localização" } },
    "new customer comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "novo comentário de cliente" } },
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Insira um valor completo." } }
  } },
  { pt: {
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Procura atípica" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "artigo" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "localização" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cliente" } },
    "Select panel sequence": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Seleccionar sequência dos painéis" } },
    "Select panel measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel measure" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importar ficheiro Excel ou CSV" } },
    Customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Customizar" } },
    parameters: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "parâmetros" } },
    "Forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Método de previsão" } },
    "Select forecast method, only possible at single item/location/customer level": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select forecast method, only possible at single item/location/customer level" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Média móvel" } },
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automático" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Constante" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tendência" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sazonal" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Intermitente" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manual" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Seleccionar método de previsão" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erro estimado da previsão" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de ordens" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordens abertas" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ajuste de ordens" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "linha de base das previsões" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forçar previsão" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de previsões" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsão líquida" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsão consumida" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "past forecast" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Selecionar %s" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "de" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "guardar alterações" } },
    "Undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Reverter alterações" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Desfazer" } },
    attributes: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "atributos" } },
    forecast: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsão" } },
    comments: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "comentários" } },
    "Available Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cruzamentos disponíveis" } },
    "Selected Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cruzamento seleccionado" } },
    "Show descriptions": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Show descriptions" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancelar" } },
    Reset: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Reset" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "item-location": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "localização" } },
    "new item comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "novo comentário de artigo" } },
    "new item-location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "novo comentário de artigo-localização" } },
    "new location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "novo comentário de localização" } },
    "new customer comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "novo comentário de cliente" } },
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Introduza um valor completo." } }
  } },
  { ru: {
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Отклонение спроса" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "товарная позиция" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "местоположение" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "клиент" } },
    "Select panel sequence": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "выберите последовательность панелей" } },
    "Select panel measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Выберите панель меры" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "сохранить" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "импорт из CSV или Excel" } },
    Customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Настроить" } },
    parameters: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "параметры" } },
    "Forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "метод прогноза" } },
    "Select forecast method, only possible at single item/location/customer level": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select forecast method, only possible at single item/location/customer level" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Скользящее среднее" } },
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Автоматический" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Постоянный" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Тренд" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Сезонный" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Циклический" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ручной" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "выбранный метод прогноза" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "расчетная ошибка прогноза" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "итого заказов" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "закаы открытые" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "корректировка заказов" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "базовый прогноз" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "переопределение прогноза" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "общий прогноз" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "чистый прогноз" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "потребленный прогноз" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "прошлый прогноз" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Применить" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Выберите панель меры" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "из" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "изменить" } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "сохранить изменения" } },
    "Undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "отменить изменения" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Отменить" } },
    attributes: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "атрибуты" } },
    forecast: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "прогноз" } },
    comments: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "комментарии" } },
    "Available Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Доступный кросс" } },
    "Selected Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Выбранный кросс" } },
    "Show descriptions": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Show descriptions" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Отмена" } },
    Reset: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Сброс" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "item-location": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "местоположение" } },
    "new item comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "по товарной позиции" } },
    "new item-location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "по месоположению запаса" } },
    "new location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "по местоположению" } },
    "new customer comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "по клиенту" } },
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Введите условия поиска" } }
  } },
  { uk: {
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "відхилення попиту" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "товар" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "місце розташування" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "замовник" } },
    "Select panel sequence": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel sequence" } },
    "Select panel measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel measure" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "збережіть" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Імпорт файлу CSV або Excel" } },
    Customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Налаштувати" } },
    parameters: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "параметри" } },
    "Forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Метод прогнозу" } },
    "Select forecast method, only possible at single item/location/customer level": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select forecast method, only possible at single item/location/customer level" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ковзна середня" } },
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Автоматичний" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Постійний" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Тенденція" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Сезонні" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Переривчастий" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "вручну" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Selected forecast method" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Estimated forecast error" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "загальна кількість замовлень" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "відкриті замовлення" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "коригування замовлень" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "базовий прогноз" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "перевизначення прогнозу" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "прогноз загальний" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "чистий прогноз" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "споживаний прогноз" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "минулий прогноз" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "переоцінка міри" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "з" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "змінити" } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "зберегти зміни" } },
    "Undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "скасувати зміни" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Скасувати" } },
    attributes: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "атрибути" } },
    forecast: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "прогноз" } },
    comments: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "коментарі" } },
    "Available Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Доступний крос" } },
    "Selected Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Вибраний крос" } },
    "Show descriptions": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Show descriptions" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Скасувати" } },
    Reset: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Скидання" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "OK" } },
    "item-location": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "місце розташування" } },
    "new item comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "новий елемент коментаря" } },
    "new item-location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "новий коментар до місця розташування" } },
    "new location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "новий коментар про місцезнаходження" } },
    "new customer comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "new customer comment" } },
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Введіть значення повністю." } }
  } },
  { "zh-hans": {
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "需求异常值" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "对象" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "地点" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "客户" } },
    "Select panel sequence": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "选择面板序列" } },
    "Select panel measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel measure" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "为您喜爱的报告配置添加书签" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "导入CSV或Excel文件" } },
    Customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "自定义" } },
    parameters: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "参数（多个）" } },
    "Forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预测方法" } },
    "Select forecast method, only possible at single item/location/customer level": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select forecast method, only possible at single item/location/customer level" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "移动平均数" } },
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "自动" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "常项" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "趋势" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "周期性的" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "间歇的" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "手动" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已选择预报的方法" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "估计预报错误" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "订单总数" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "未完成订单" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "订单调整" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预测基线" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预测覆盖" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预测总数" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预测淨数" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预测消耗" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "past forecast" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "日期" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "选择 %s" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "从" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "直至" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存更改" } },
    "Undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "取消更改" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "撤销" } },
    attributes: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "属性" } },
    forecast: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预测" } },
    comments: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "评论" } },
    "Available Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "可用的交叉" } },
    "Selected Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "选定的交叉" } },
    "Show descriptions": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Show descriptions" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "取消" } },
    Reset: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "重置" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "确定" } },
    "item-location": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "地点" } },
    "new item comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新产品的注释" } },
    "new item-location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新产品-地点的注释" } },
    "new location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新地点的注释" } },
    "new customer comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新客户的注释" } },
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "请输入完整的值。" } }
  } },
  { "zh-hant": {
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "需求異常值" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "對象" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "地點" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "客戶" } },
    "Select panel sequence": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "選擇面板序列" } },
    "Select panel measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel measure" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "set time horizon" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bookmark your favorite report configurations" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "save" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "導入CSV或Excel文件" } },
    Customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "定制" } },
    parameters: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "參數" } },
    "Forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预报方法" } },
    "Select forecast method, only possible at single item/location/customer level": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select forecast method, only possible at single item/location/customer level" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "移動平均數" } },
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "自動" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "常數" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "趨勢" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "週期性的" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "間歇的" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "手動" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已選擇預报的方法" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "估計預报錯誤" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "訂單總數" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "打開訂單" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "訂單調整" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预报基線" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预报忽视" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预报总数" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预报淨數" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预报消耗" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "past forecast" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "選擇 %s" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "從" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存更改" } },
    "Undo changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "取消更改" } },
    Undo: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "撤銷" } },
    attributes: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "屬性" } },
    forecast: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预报" } },
    comments: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "評論" } },
    "Available Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "可用的交叉" } },
    "Selected Cross": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "選定的交叉" } },
    "Show descriptions": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Show descriptions" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "取消" } },
    Reset: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "重置" } },
    OK: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "確定" } },
    "item-location": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "地點" } },
    "new item comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新產品的註釋" } },
    "new item-location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新產品-地點的註釋" } },
    "new location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新地點的註釋" } },
    "new customer comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新客戶的註釋" } },
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "請輸入完整的值。" } }
  } }
);
/*!
  * shared v11.4.17
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const ls = typeof window < "u", br = (r, n = !1) => n ? Symbol.for(r) : Symbol(r), qb = (r, n, s) => Hb({ l: r, k: n, s }), Hb = (r) => JSON.stringify(r).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), je = (r) => typeof r == "number" && isFinite(r), Ad = (r) => yl(r) === "[object Date]", us = (r) => yl(r) === "[object RegExp]", _l = (r) => Te(r) && Object.keys(r).length === 0, qe = Object.assign, Vb = Object.create, ye = (r = null) => Vb(r);
let cf;
const Es = () => cf || (cf = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : ye()), Wb = Object.prototype.hasOwnProperty;
function Pn(r, n) {
  return Wb.call(r, n);
}
function Qe(r, n) {
  const s = r[n];
  return Pn(r, n) ? s : void 0;
}
function Td(r) {
  return Pn(Object.prototype, r);
}
const Me = Array.isArray, Re = (r) => typeof r == "function", Ft = (r) => typeof r == "string", Ne = (r) => typeof r == "boolean", se = (r) => r !== null && typeof r == "object", Yb = (r) => se(r) && Re(r.then) && Re(r.catch), Rd = Object.prototype.toString, yl = (r) => Rd.call(r), Te = (r) => yl(r) === "[object Object]", Kb = (r) => r == null ? "" : Me(r) || Te(r) && r.toString === Rd ? JSON.stringify(r, null, 2) : String(r);
function vl(r, n = "") {
  return r.reduce((s, u, f) => f === 0 ? s + u : s + n + u, "");
}
function Xb(r, n) {
  typeof console < "u" && (console.warn("[intlify] " + r), n && console.warn(n.stack));
}
function ff(r) {
  return r.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function Gb(r) {
  return r.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const Jb = /^javascript:/i, Qb = /^(?:href|xlink:href|src|action|formaction)$/i, Zb = /&#(?:x([0-9a-f]+)|(\d+));?/gi, t_ = /&(?:Tab|NewLine);/g, e_ = /&colon;?/gi, n_ = /[\u0000-\u0020\u007f-\u009f]/g, r_ = /(?:^|[\s"'<>/])on\w+\s*=\s*["']?[^"'>]+["']?/i, i_ = /(^|[\s"'<>/])on(\w+\s*=)/gi, o_ = /(?:^|[\s"'<>/])srcdoc\s*=/i, s_ = /(^|[\s"'<>/])s(rcdoc\s*=)/gi, a_ = /<(?:base|animate|set)(?=[\s/>]|$)/i, l_ = /<(base|animate|set)(?=[\s/>]|$)/gi, u_ = /(^|[\s"'<>/])((?:href|xlink:href|src|action|formaction)\s*=\s*)([^\s"'=<>`]+)/gi;
function c_(r, n, s) {
  const u = n || s;
  if (!u)
    return r;
  const f = Number.parseInt(u, n ? 16 : 10);
  return f <= 127 ? String.fromCharCode(f) : r;
}
function wl(r) {
  const n = r.replace(Zb, c_).replace(t_, "").replace(e_, ":").replace(n_, "");
  return Jb.test(n);
}
function f_(r) {
  const n = /url\s*\(/gi;
  let s = "", u = 0, f;
  for (; (f = n.exec(r)) !== null; ) {
    const p = f.index, b = n.lastIndex - 1;
    let _ = b + 1, w = 1, S = null;
    for (; _ < r.length; _++) {
      const M = r[_];
      if (S) {
        M === S && (S = null);
        continue;
      }
      if (M === '"' || M === "'")
        S = M;
      else if (M === "(")
        w++;
      else if (M === ")" && (w--, w === 0))
        break;
    }
    if (w !== 0)
      break;
    const T = r.slice(b + 1, _).trim(), L = T.startsWith('"') && T.endsWith('"') || T.startsWith("'") && T.endsWith("'") ? T.slice(1, -1).trim() : T;
    s += r.slice(u, p), s += wl(L) ? "url(about:blank)" : r.slice(p, _ + 1), u = _ + 1;
  }
  return s + r.slice(u);
}
function df(r, n) {
  if (Qb.test(r) && wl(n))
    return "about:blank";
  const s = r.toLowerCase() === "style" ? f_(n) : n;
  return Gb(s);
}
function d_(r) {
  return r = r.replace(/([\w:-]+)\s*=\s*"([^"]*)"/g, (n, s, u) => `${s}="${df(s, u)}"`), r = r.replace(/([\w:-]+)\s*=\s*'([^']*)'/g, (n, s, u) => `${s}='${df(s, u)}'`), r_.test(r) && (r = r.replace(i_, "$1&#111;n$2")), o_.test(r) && (r = r.replace(s_, "$1&#115;$2")), a_.test(r) && (r = r.replace(l_, "&lt;$1")), r = r.replace(u_, (n, s, u, f) => wl(f) ? `${s}${u}about:blank` : n), r;
}
const hf = (r) => !se(r) || Me(r);
function rs(r, n) {
  if (hf(r) || hf(n) || n === Object.prototype)
    throw new Error("Invalid value");
  const s = [{ src: r, des: n }];
  for (; s.length; ) {
    const { src: u, des: f } = s.pop();
    Object.keys(u).forEach((p) => {
      if (p === "__proto__")
        return;
      const b = u[p];
      if (Me(b)) {
        const _ = [];
        _.length = b.length, f[p] = _, s.push({ src: b, des: _ });
      } else se(b) ? ((!se(f[p]) || Me(f[p])) && (f[p] = ye()), s.push({ src: b, des: f[p] })) : f[p] = b;
    });
  }
}
/*!
  * message-compiler v11.4.17
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function h_(r, n, s) {
  return { line: r, column: n, offset: s };
}
function Xa(r, n, s) {
  return { start: r, end: n };
}
const me = {
  // tokenizer error codes
  EXPECTED_TOKEN: 1,
  INVALID_TOKEN_IN_PLACEHOLDER: 2,
  UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER: 3,
  UNKNOWN_ESCAPE_SEQUENCE: 4,
  INVALID_UNICODE_ESCAPE_SEQUENCE: 5,
  UNBALANCED_CLOSING_BRACE: 6,
  UNTERMINATED_CLOSING_BRACE: 7,
  EMPTY_PLACEHOLDER: 8,
  NOT_ALLOW_NEST_PLACEHOLDER: 9,
  INVALID_LINKED_FORMAT: 10,
  // parser error codes
  MUST_HAVE_MESSAGES_IN_PLURAL: 11,
  UNEXPECTED_EMPTY_LINKED_MODIFIER: 12,
  UNEXPECTED_EMPTY_LINKED_KEY: 13,
  UNEXPECTED_LEXICAL_ANALYSIS: 14
}, p_ = 17;
function Ss(r, n, s = {}) {
  const { domain: u, messages: f, args: p } = s, b = r, _ = new SyntaxError(String(b));
  return _.code = r, n && (_.location = n), _.domain = u, _;
}
function m_(r) {
  throw r;
}
const Qn = " ", g_ = "\r", ln = `
`, b_ = "\u2028", __ = "\u2029";
function y_(r) {
  const n = r;
  let s = 0, u = 1, f = 1, p = 0;
  const b = (F) => n[F] === g_ && n[F + 1] === ln, _ = (F) => n[F] === ln, w = (F) => n[F] === __, S = (F) => n[F] === b_, T = (F) => b(F) || _(F) || w(F) || S(F), L = () => s, M = () => u, et = () => f, ot = () => p, W = (F) => b(F) || w(F) || S(F) ? ln : n[F], it = () => W(s), I = () => W(s + p);
  function D() {
    return p = 0, T(s) && (u++, f = 0), b(s) && s++, s++, f++, n[s];
  }
  function nt() {
    return b(s + p) && p++, p++, n[s + p];
  }
  function G() {
    s = 0, u = 1, f = 1, p = 0;
  }
  function J(F = 0) {
    p = F;
  }
  function at() {
    const F = s + p;
    for (; F !== s; )
      D();
    p = 0;
  }
  return {
    index: L,
    line: M,
    column: et,
    peekOffset: ot,
    charAt: W,
    currentChar: it,
    currentPeek: I,
    next: D,
    peek: nt,
    reset: G,
    resetPeek: J,
    skipToPeek: at
  };
}
const or = void 0, v_ = ".", pf = "'", w_ = "tokenizer";
function E_(r, n = {}) {
  const s = n.location !== !1, u = y_(r), f = () => u.index(), p = () => h_(u.line(), u.column(), u.index()), b = p(), _ = f(), w = {
    currentType: 13,
    offset: _,
    startLoc: b,
    endLoc: b,
    lastType: 13,
    lastOffset: _,
    lastStartLoc: b,
    lastEndLoc: b,
    braceNest: 0,
    inLinked: !1,
    text: ""
  }, S = () => w, { onError: T } = n;
  function L(P, $, rt, ...kt) {
    const zt = S();
    if ($.column += rt, $.offset += rt, T) {
      const ee = s ? Xa(zt.startLoc, $) : null, ne = Ss(P, ee, {
        domain: w_,
        args: kt
      });
      T(ne);
    }
  }
  function M(P, $, rt) {
    P.endLoc = p(), P.currentType = $;
    const kt = { type: $ };
    return s && (kt.loc = Xa(P.startLoc, P.endLoc)), rt != null && (kt.value = rt), kt;
  }
  const et = (P) => M(
    P,
    13
    /* TokenTypes.EOF */
  );
  function ot(P, $) {
    return P.currentChar() === $ ? (P.next(), $) : (L(me.EXPECTED_TOKEN, p(), 0, $), "");
  }
  function W(P) {
    let $ = "";
    for (; P.currentPeek() === Qn || P.currentPeek() === ln; )
      $ += P.currentPeek(), P.peek();
    return $;
  }
  function it(P) {
    const $ = W(P);
    return P.skipToPeek(), $;
  }
  function I(P) {
    if (P === or)
      return !1;
    const $ = P.charCodeAt(0);
    return $ >= 97 && $ <= 122 || // a-z
    $ >= 65 && $ <= 90 || // A-Z
    $ === 95;
  }
  function D(P) {
    if (P === or)
      return !1;
    const $ = P.charCodeAt(0);
    return $ >= 48 && $ <= 57;
  }
  function nt(P, $) {
    const { currentType: rt } = $;
    if (rt !== 2)
      return !1;
    W(P);
    const kt = I(P.currentPeek());
    return P.resetPeek(), kt;
  }
  function G(P, $) {
    const { currentType: rt } = $;
    if (rt !== 2)
      return !1;
    W(P);
    const kt = P.currentPeek() === "-" ? P.peek() : P.currentPeek(), zt = D(kt);
    return P.resetPeek(), zt;
  }
  function J(P, $) {
    const { currentType: rt } = $;
    if (rt !== 2)
      return !1;
    W(P);
    const kt = P.currentPeek() === pf;
    return P.resetPeek(), kt;
  }
  function at(P, $) {
    const { currentType: rt } = $;
    if (rt !== 7)
      return !1;
    W(P);
    const kt = P.currentPeek() === ".";
    return P.resetPeek(), kt;
  }
  function F(P, $) {
    const { currentType: rt } = $;
    if (rt !== 8)
      return !1;
    W(P);
    const kt = I(P.currentPeek());
    return P.resetPeek(), kt;
  }
  function Z(P, $) {
    const { currentType: rt } = $;
    if (!(rt === 7 || rt === 11))
      return !1;
    W(P);
    const kt = P.currentPeek() === ":";
    return P.resetPeek(), kt;
  }
  function dt(P, $) {
    const { currentType: rt } = $;
    if (rt !== 9)
      return !1;
    const kt = () => {
      const ee = P.currentPeek();
      return ee === "{" ? I(P.peek()) : ee === "@" || ee === "|" || ee === ":" || ee === "." || ee === Qn || !ee ? !1 : ee === ln ? (P.peek(), kt()) : It(P, !1);
    }, zt = kt();
    return P.resetPeek(), zt;
  }
  function ct(P) {
    W(P);
    const $ = P.currentPeek() === "|";
    return P.resetPeek(), $;
  }
  function It(P, $ = !0) {
    const rt = (zt = !1, ee = "") => {
      const ne = P.currentPeek();
      return ne === "{" || ne === "@" || !ne ? zt : ne === "|" ? !(ee === Qn || ee === ln) : ne === Qn ? (P.peek(), rt(!0, Qn)) : ne === ln ? (P.peek(), rt(!0, ln)) : !0;
    }, kt = rt();
    return $ && P.resetPeek(), kt;
  }
  function lt(P, $) {
    const rt = P.currentChar();
    return rt === or ? or : $(rt) ? (P.next(), rt) : null;
  }
  function Mt(P) {
    const $ = P.charCodeAt(0);
    return $ >= 97 && $ <= 122 || // a-z
    $ >= 65 && $ <= 90 || // A-Z
    $ >= 48 && $ <= 57 || // 0-9
    $ === 95 || // _
    $ === 36;
  }
  function At(P) {
    return lt(P, Mt);
  }
  function Pt(P) {
    const $ = P.charCodeAt(0);
    return $ >= 97 && $ <= 122 || // a-z
    $ >= 65 && $ <= 90 || // A-Z
    $ >= 48 && $ <= 57 || // 0-9
    $ === 95 || // _
    $ === 36 || // $
    $ === 45;
  }
  function Lt(P) {
    return lt(P, Pt);
  }
  function Qt(P) {
    const $ = P.charCodeAt(0);
    return $ >= 48 && $ <= 57;
  }
  function we(P) {
    return lt(P, Qt);
  }
  function Se(P) {
    const $ = P.charCodeAt(0);
    return $ >= 48 && $ <= 57 || // 0-9
    $ >= 65 && $ <= 70 || // A-F
    $ >= 97 && $ <= 102;
  }
  function Ht(P) {
    return lt(P, Se);
  }
  function re(P) {
    let $ = "", rt = "";
    for (; $ = we(P); )
      rt += $;
    return rt;
  }
  function Xt(P) {
    let $ = "";
    for (; ; ) {
      const rt = P.currentChar();
      if (rt === "\\") {
        const kt = P.peek();
        kt === "{" || kt === "}" || kt === "@" || kt === "|" || kt === "\\" ? ($ += rt + kt, P.next(), P.next()) : (P.resetPeek(), $ += rt, P.next());
      } else {
        if (rt === "{" || rt === "}" || rt === "@" || rt === "|" || !rt)
          break;
        if (rt === Qn || rt === ln)
          if (It(P))
            $ += rt, P.next();
          else {
            if (ct(P))
              break;
            $ += rt, P.next();
          }
        else
          $ += rt, P.next();
      }
    }
    return $;
  }
  function ge(P) {
    it(P);
    let $ = "", rt = "";
    for (; $ = Lt(P); )
      rt += $;
    const kt = P.currentChar();
    if (kt && kt !== "}" && kt !== or && kt !== Qn && kt !== ln && kt !== "　") {
      const zt = Ke(P);
      return L(me.INVALID_TOKEN_IN_PLACEHOLDER, p(), 0, rt + zt), rt + zt;
    }
    return P.currentChar() === or && L(me.UNTERMINATED_CLOSING_BRACE, p(), 0), rt;
  }
  function jt(P) {
    it(P);
    let $ = "";
    return P.currentChar() === "-" ? (P.next(), $ += `-${re(P)}`) : $ += re(P), P.currentChar() === or && L(me.UNTERMINATED_CLOSING_BRACE, p(), 0), $;
  }
  function Wt(P) {
    return P !== pf && P !== ln;
  }
  function ae(P) {
    it(P), ot(P, "'");
    let $ = "", rt = "";
    for (; $ = lt(P, Wt); )
      $ === "\\" ? rt += Kt(P) : rt += $;
    const kt = P.currentChar();
    return kt === ln || kt === or ? (L(me.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, p(), 0), kt === ln && (P.next(), ot(P, "'")), rt) : (ot(P, "'"), rt);
  }
  function Kt(P) {
    const $ = P.currentChar();
    switch ($) {
      case "\\":
      case "'":
        return P.next(), `\\${$}`;
      case "u":
        return Jt(P, $, 4);
      case "U":
        return Jt(P, $, 6);
      default:
        return L(me.UNKNOWN_ESCAPE_SEQUENCE, p(), 0, $), "";
    }
  }
  function Jt(P, $, rt) {
    ot(P, $);
    let kt = "";
    for (let zt = 0; zt < rt; zt++) {
      const ee = Ht(P);
      if (!ee) {
        L(me.INVALID_UNICODE_ESCAPE_SEQUENCE, p(), 0, `\\${$}${kt}${P.currentChar()}`);
        break;
      }
      kt += ee;
    }
    return `\\${$}${kt}`;
  }
  function Vt(P) {
    return P !== "{" && P !== "}" && P !== Qn && P !== ln;
  }
  function Ke(P) {
    it(P);
    let $ = "", rt = "";
    for (; $ = lt(P, Vt); )
      rt += $;
    return rt;
  }
  function Fe(P) {
    let $ = "", rt = "";
    for (; $ = At(P); )
      rt += $;
    return rt;
  }
  function $t(P) {
    const $ = (rt) => {
      const kt = P.currentChar();
      return kt === "{" || kt === "@" || kt === "|" || kt === "(" || kt === ")" || !kt || kt === Qn ? rt : (rt += kt, P.next(), $(rt));
    };
    return $("");
  }
  function be(P) {
    it(P);
    const $ = ot(
      P,
      "|"
      /* TokenChars.Pipe */
    );
    return it(P), $;
  }
  function ie(P, $) {
    let rt = null;
    switch (P.currentChar()) {
      case "{":
        return $.braceNest >= 1 && L(me.NOT_ALLOW_NEST_PLACEHOLDER, p(), 0), P.next(), rt = M(
          $,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), it(P), $.braceNest++, rt;
      case "}":
        return $.braceNest > 0 && $.currentType === 2 && L(me.EMPTY_PLACEHOLDER, p(), 0), P.next(), rt = M(
          $,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), $.braceNest--, $.braceNest > 0 && it(P), $.inLinked && $.braceNest === 0 && ($.inLinked = !1), rt;
      case "@":
        return $.braceNest > 0 && L(me.UNTERMINATED_CLOSING_BRACE, p(), 0), rt = Xe(P, $) || et($), $.braceNest = 0, rt;
      default: {
        let zt = !0, ee = !0, ne = !0;
        if (ct(P))
          return $.braceNest > 0 && L(me.UNTERMINATED_CLOSING_BRACE, p(), 0), rt = M($, 1, be(P)), $.braceNest = 0, $.inLinked = !1, rt;
        if ($.braceNest > 0 && ($.currentType === 4 || $.currentType === 5 || $.currentType === 6))
          return L(me.UNTERMINATED_CLOSING_BRACE, p(), 0), $.braceNest = 0, $e(P, $);
        if (zt = nt(P, $))
          return rt = M($, 4, ge(P)), it(P), rt;
        if (ee = G(P, $))
          return rt = M($, 5, jt(P)), it(P), rt;
        if (ne = J(P, $))
          return rt = M($, 6, ae(P)), it(P), rt;
        if (!zt && !ee && !ne)
          return rt = M($, 12, Ke(P)), L(me.INVALID_TOKEN_IN_PLACEHOLDER, p(), 0, rt.value), it(P), rt;
        break;
      }
    }
    return rt;
  }
  function Xe(P, $) {
    const { currentType: rt } = $;
    let kt = null;
    const zt = P.currentChar();
    switch ((rt === 7 || rt === 8 || rt === 11 || rt === 9) && (zt === ln || zt === Qn) && L(me.INVALID_LINKED_FORMAT, p(), 0), zt) {
      case "@":
        return P.next(), kt = M(
          $,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), $.inLinked = !0, kt;
      case ".":
        return it(P), P.next(), M(
          $,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return it(P), P.next(), M(
          $,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return ct(P) ? (kt = M($, 1, be(P)), $.braceNest = 0, $.inLinked = !1, kt) : at(P, $) || Z(P, $) ? (it(P), Xe(P, $)) : F(P, $) ? (it(P), M($, 11, Fe(P))) : dt(P, $) ? (it(P), zt === "{" ? ie(P, $) || kt : M($, 10, $t(P))) : (rt === 7 && L(me.INVALID_LINKED_FORMAT, p(), 0), $.braceNest = 0, $.inLinked = !1, $e(P, $));
    }
  }
  function $e(P, $) {
    let rt = {
      type: 13
      /* TokenTypes.EOF */
    };
    if ($.braceNest > 0)
      return ie(P, $) || et($);
    if ($.inLinked)
      return Xe(P, $) || et($);
    switch (P.currentChar()) {
      case "{":
        return ie(P, $) || et($);
      case "}":
        return L(me.UNBALANCED_CLOSING_BRACE, p(), 0), P.next(), M(
          $,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return Xe(P, $) || et($);
      default: {
        if (ct(P))
          return rt = M($, 1, be(P)), $.braceNest = 0, $.inLinked = !1, rt;
        if (It(P))
          return M($, 0, Xt(P));
        break;
      }
    }
    return rt;
  }
  function Oe() {
    const { currentType: P, offset: $, startLoc: rt, endLoc: kt } = w;
    return w.lastType = P, w.lastOffset = $, w.lastStartLoc = rt, w.lastEndLoc = kt, w.offset = f(), w.startLoc = p(), u.currentChar() === or ? M(
      w,
      13
      /* TokenTypes.EOF */
    ) : $e(u, w);
  }
  return {
    nextToken: Oe,
    currentOffset: f,
    currentPosition: p,
    context: S
  };
}
const S_ = "parser", k_ = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, x_ = /\\([\\@{}|])/g;
function C_(r, n) {
  return n;
}
function M_(r, n, s) {
  switch (r) {
    case "\\\\":
      return "\\";
    // eslint-disable-next-line no-useless-escape
    case "\\'":
      return "'";
    default: {
      const u = parseInt(n || s, 16);
      return u <= 55295 || u >= 57344 ? String.fromCodePoint(u) : "�";
    }
  }
}
function A_(r = {}) {
  const n = r.location !== !1, { onError: s } = r;
  function u(I, D, nt, G, ...J) {
    const at = I.currentPosition();
    if (at.offset += G, at.column += G, s) {
      const F = n ? Xa(nt, at) : null, Z = Ss(D, F, {
        domain: S_,
        args: J
      });
      s(Z);
    }
  }
  function f(I, D, nt) {
    const G = { type: I };
    return n && (G.start = D, G.end = D, G.loc = { start: nt, end: nt }), G;
  }
  function p(I, D, nt, G) {
    n && (I.end = D, I.loc && (I.loc.end = nt));
  }
  function b(I, D) {
    const nt = I.context(), G = f(3, nt.offset, nt.startLoc);
    return G.value = D.replace(x_, C_), p(G, I.currentOffset(), I.currentPosition()), G;
  }
  function _(I, D) {
    const nt = I.context(), { lastOffset: G, lastStartLoc: J } = nt, at = f(5, G, J);
    return at.index = parseInt(D, 10), I.nextToken(), p(at, I.currentOffset(), I.currentPosition()), at;
  }
  function w(I, D) {
    const nt = I.context(), { lastOffset: G, lastStartLoc: J } = nt, at = f(4, G, J);
    return at.key = D, I.nextToken(), p(at, I.currentOffset(), I.currentPosition()), at;
  }
  function S(I, D) {
    const nt = I.context(), { lastOffset: G, lastStartLoc: J } = nt, at = f(9, G, J);
    return at.value = D.replace(k_, M_), I.nextToken(), p(at, I.currentOffset(), I.currentPosition()), at;
  }
  function T(I) {
    const D = I.nextToken(), nt = I.context(), { lastOffset: G, lastStartLoc: J } = nt, at = f(8, G, J);
    return D.type !== 11 ? (u(I, me.UNEXPECTED_EMPTY_LINKED_MODIFIER, nt.lastStartLoc, 0), at.value = "", p(at, G, J), {
      nextConsumeToken: D,
      node: at
    }) : (D.value == null && u(I, me.UNEXPECTED_LEXICAL_ANALYSIS, nt.lastStartLoc, 0, Zn(D)), at.value = D.value || "", p(at, I.currentOffset(), I.currentPosition()), {
      node: at
    });
  }
  function L(I, D) {
    const nt = I.context(), G = f(7, nt.offset, nt.startLoc);
    return G.value = D, p(G, I.currentOffset(), I.currentPosition()), G;
  }
  function M(I) {
    const D = I.context(), nt = f(6, D.offset, D.startLoc);
    let G = I.nextToken();
    if (G.type === 8) {
      const J = T(I);
      nt.modifier = J.node, G = J.nextConsumeToken || I.nextToken();
    }
    switch (G.type !== 9 && u(I, me.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Zn(G)), G = I.nextToken(), G.type === 2 && (G = I.nextToken()), G.type) {
      case 10:
        G.value == null && u(I, me.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Zn(G)), nt.key = L(I, G.value || "");
        break;
      case 4:
        G.value == null && u(I, me.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Zn(G)), nt.key = w(I, G.value || "");
        break;
      case 5:
        G.value == null && u(I, me.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Zn(G)), nt.key = _(I, G.value || "");
        break;
      case 6:
        G.value == null && u(I, me.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Zn(G)), nt.key = S(I, G.value || "");
        break;
      default: {
        u(I, me.UNEXPECTED_EMPTY_LINKED_KEY, D.lastStartLoc, 0);
        const J = I.context(), at = f(7, J.offset, J.startLoc);
        return at.value = "", p(at, J.offset, J.startLoc), nt.key = at, p(nt, J.offset, J.startLoc), {
          nextConsumeToken: G,
          node: nt
        };
      }
    }
    return p(nt, I.currentOffset(), I.currentPosition()), {
      node: nt
    };
  }
  function et(I) {
    const D = I.context(), nt = D.currentType === 1 ? I.currentOffset() : D.offset, G = D.currentType === 1 ? D.endLoc : D.startLoc, J = f(2, nt, G);
    J.items = [];
    let at = null;
    do {
      const dt = at || I.nextToken();
      switch (at = null, dt.type) {
        case 0:
          dt.value == null && u(I, me.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Zn(dt)), J.items.push(b(I, dt.value || ""));
          break;
        case 5:
          dt.value == null && u(I, me.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Zn(dt)), J.items.push(_(I, dt.value || ""));
          break;
        case 4:
          dt.value == null && u(I, me.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Zn(dt)), J.items.push(w(I, dt.value || ""));
          break;
        case 6:
          dt.value == null && u(I, me.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Zn(dt)), J.items.push(S(I, dt.value || ""));
          break;
        case 7: {
          const ct = M(I);
          J.items.push(ct.node), at = ct.nextConsumeToken || null;
          break;
        }
      }
    } while (D.currentType !== 13 && D.currentType !== 1);
    const F = D.currentType === 1 ? D.lastOffset : I.currentOffset(), Z = D.currentType === 1 ? D.lastEndLoc : I.currentPosition();
    return p(J, F, Z), J;
  }
  function ot(I, D, nt, G) {
    const J = I.context();
    let at = G.items.length === 0;
    const F = f(1, D, nt);
    F.cases = [], F.cases.push(G);
    do {
      const Z = et(I);
      at || (at = Z.items.length === 0), F.cases.push(Z);
    } while (J.currentType !== 13);
    return at && u(I, me.MUST_HAVE_MESSAGES_IN_PLURAL, nt, 0), p(F, I.currentOffset(), I.currentPosition()), F;
  }
  function W(I) {
    const D = I.context(), { offset: nt, startLoc: G } = D, J = et(I);
    return D.currentType === 13 ? J : ot(I, nt, G, J);
  }
  function it(I) {
    const D = E_(I, qe({}, r)), nt = D.context(), G = f(0, nt.offset, nt.startLoc);
    return n && G.loc && (G.loc.source = I), G.body = W(D), r.onCacheKey && (G.cacheKey = r.onCacheKey(I)), nt.currentType !== 13 && u(D, me.UNEXPECTED_LEXICAL_ANALYSIS, nt.lastStartLoc, 0, I[nt.offset] || ""), p(G, D.currentOffset(), D.currentPosition()), G;
  }
  return { parse: it };
}
function Zn(r) {
  if (r.type === 13)
    return "EOF";
  const n = (r.value || "").replace(/\r?\n/gu, "\\n");
  return n.length > 10 ? n.slice(0, 9) + "…" : n;
}
function T_(r, n = {}) {
  const s = {
    ast: r,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => s, helper: (p) => (s.helpers.add(p), p) };
}
function mf(r, n) {
  for (let s = 0; s < r.length; s++)
    El(r[s], n);
}
function El(r, n) {
  switch (r.type) {
    case 1:
      mf(r.cases, n), n.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      mf(r.items, n);
      break;
    case 6: {
      El(r.key, n), n.helper(
        "linked"
        /* HelperNameMap.LINKED */
      ), n.helper(
        "type"
        /* HelperNameMap.TYPE */
      );
      break;
    }
    case 5:
      n.helper(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      ), n.helper(
        "list"
        /* HelperNameMap.LIST */
      );
      break;
    case 4:
      n.helper(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      ), n.helper(
        "named"
        /* HelperNameMap.NAMED */
      );
      break;
  }
}
function R_(r, n = {}) {
  const s = T_(r);
  s.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), r.body && El(r.body, s);
  const u = s.context();
  r.helpers = Array.from(u.helpers);
}
function N_(r) {
  const n = r.body;
  return n.type === 2 ? gf(n) : n.cases.forEach((s) => gf(s)), r;
}
function gf(r) {
  if (r.items.length === 1) {
    const n = r.items[0];
    (n.type === 3 || n.type === 9) && (r.static = n.value, delete n.value);
  } else {
    const n = [];
    for (let s = 0; s < r.items.length; s++) {
      const u = r.items[s];
      if (!(u.type === 3 || u.type === 9) || u.value == null)
        break;
      n.push(u.value);
    }
    if (n.length === r.items.length) {
      r.static = vl(n);
      for (let s = 0; s < r.items.length; s++) {
        const u = r.items[s];
        (u.type === 3 || u.type === 9) && delete u.value;
      }
    }
  }
}
function fi(r) {
  switch (r.t = r.type, r.type) {
    case 0: {
      const n = r;
      fi(n.body), n.b = n.body, delete n.body;
      break;
    }
    case 1: {
      const n = r, s = n.cases;
      for (let u = 0; u < s.length; u++)
        fi(s[u]);
      n.c = s, delete n.cases;
      break;
    }
    case 2: {
      const n = r, s = n.items;
      for (let u = 0; u < s.length; u++)
        fi(s[u]);
      n.i = s, delete n.items, n.static && (n.s = n.static, delete n.static);
      break;
    }
    case 3:
    case 9:
    case 8:
    case 7: {
      const n = r;
      n.value && (n.v = n.value, delete n.value);
      break;
    }
    case 6: {
      const n = r;
      fi(n.key), n.k = n.key, delete n.key, n.modifier && (fi(n.modifier), n.m = n.modifier, delete n.modifier);
      break;
    }
    case 5: {
      const n = r;
      n.i = n.index, delete n.index;
      break;
    }
    case 4: {
      const n = r;
      n.k = n.key, delete n.key;
      break;
    }
  }
  delete r.type;
}
function O_(r, n) {
  const { filename: s, breakLineCode: u, needIndent: f } = n, p = n.location !== !1, b = {
    filename: s,
    code: "",
    column: 1,
    line: 1,
    offset: 0,
    map: void 0,
    breakLineCode: u,
    needIndent: f,
    indentLevel: 0
  };
  p && r.loc && (b.source = r.loc.source);
  const _ = () => b;
  function w(W, it) {
    b.code += W;
  }
  function S(W, it = !0) {
    const I = it ? u : "";
    w(f ? I + "  ".repeat(W) : I);
  }
  function T(W = !0) {
    const it = ++b.indentLevel;
    W && S(it);
  }
  function L(W = !0) {
    const it = --b.indentLevel;
    W && S(it);
  }
  function M() {
    S(b.indentLevel);
  }
  return {
    context: _,
    push: w,
    indent: T,
    deindent: L,
    newline: M,
    helper: (W) => `_${W}`,
    needIndent: () => b.needIndent
  };
}
function L_(r, n) {
  const { helper: s } = r;
  r.push(`${s(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), mi(r, n.key), n.modifier ? (r.push(", "), mi(r, n.modifier), r.push(", _type")) : r.push(", undefined, _type"), r.push(")");
}
function I_(r, n) {
  const { helper: s, needIndent: u } = r;
  r.push(`${s(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), r.indent(u());
  const f = n.items.length;
  for (let p = 0; p < f && (mi(r, n.items[p]), p !== f - 1); p++)
    r.push(", ");
  r.deindent(u()), r.push("])");
}
function P_(r, n) {
  const { helper: s, needIndent: u } = r;
  if (n.cases.length > 1) {
    r.push(`${s(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), r.indent(u());
    const f = n.cases.length;
    for (let p = 0; p < f && (mi(r, n.cases[p]), p !== f - 1); p++)
      r.push(", ");
    r.deindent(u()), r.push("])");
  }
}
function D_(r, n) {
  n.body ? mi(r, n.body) : r.push("null");
}
function mi(r, n) {
  const { helper: s } = r;
  switch (n.type) {
    case 0:
      D_(r, n);
      break;
    case 1:
      P_(r, n);
      break;
    case 2:
      I_(r, n);
      break;
    case 6:
      L_(r, n);
      break;
    case 8:
      r.push(JSON.stringify(n.value), n);
      break;
    case 7:
      r.push(JSON.stringify(n.value), n);
      break;
    case 5:
      r.push(`${s(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${s(
        "list"
        /* HelperNameMap.LIST */
      )}(${n.index}))`, n);
      break;
    case 4:
      r.push(`${s(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${s(
        "named"
        /* HelperNameMap.NAMED */
      )}(${JSON.stringify(n.key)}))`, n);
      break;
    case 9:
      r.push(JSON.stringify(n.value), n);
      break;
    case 3:
      r.push(JSON.stringify(n.value), n);
      break;
  }
}
const F_ = (r, n = {}) => {
  const s = Ft(n.mode) ? n.mode : "normal", u = Ft(n.filename) ? n.filename : "message.intl";
  n.sourceMap;
  const f = n.breakLineCode != null ? n.breakLineCode : s === "arrow" ? ";" : `
`, p = n.needIndent ? n.needIndent : s !== "arrow", b = r.helpers || [], _ = O_(r, {
    filename: u,
    breakLineCode: f,
    needIndent: p
  });
  _.push(s === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), _.indent(p), b.length > 0 && (_.push(`const { ${vl(b.map((T) => `${T}: _${T}`), ", ")} } = ctx`), _.newline()), _.push("return "), mi(_, r), _.deindent(p), _.push("}"), delete r.helpers;
  const { code: w, map: S } = _.context();
  return {
    ast: r,
    code: w,
    map: S ? S.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function $_(r, n = {}) {
  const s = qe({}, n), u = !!s.jit, f = !!s.minify, p = s.optimize == null ? !0 : s.optimize, _ = A_(s).parse(r);
  return u ? (p && N_(_), f && fi(_), { ast: _, code: "" }) : (R_(_, s), F_(_, s));
}
/*!
  * core-base v11.4.17
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function z_() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Es().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function Hr(r) {
  return se(r) && Sl(r) === 0 && (Pn(r, "b") || Pn(r, "body"));
}
const Nd = ["b", "body"];
function U_(r) {
  return _r(r, Nd);
}
const Od = ["c", "cases"];
function B_(r) {
  return _r(r, Od, []);
}
const Ld = ["s", "static"];
function j_(r) {
  return _r(r, Ld);
}
const Id = ["i", "items"];
function q_(r) {
  return _r(r, Id, []);
}
const Pd = ["t", "type"];
function Sl(r) {
  return _r(r, Pd);
}
const Dd = ["v", "value"];
function Xo(r, n) {
  const s = _r(r, Dd);
  if (s != null)
    return s;
  throw Bi(n);
}
const Fd = ["m", "modifier"];
function H_(r) {
  return _r(r, Fd);
}
const $d = ["k", "key"];
function V_(r) {
  const n = _r(r, $d);
  if (n)
    return n;
  throw Bi(
    6
    /* NodeTypes.Linked */
  );
}
function _r(r, n, s) {
  for (let u = 0; u < n.length; u++) {
    const f = n[u];
    if (Pn(r, f) && r[f] != null)
      return r[f];
  }
  return s;
}
const zd = [
  ...Nd,
  ...Od,
  ...Ld,
  ...Id,
  ...$d,
  ...Fd,
  ...Dd,
  ...Pd
];
function Bi(r) {
  return new Error(`unhandled node type: ${r}`);
}
function Ia(r) {
  return (s) => W_(s, r);
}
function W_(r, n) {
  const s = U_(n);
  if (s == null)
    throw Bi(
      0
      /* NodeTypes.Resource */
    );
  if (Sl(s) === 1) {
    const p = B_(s);
    return r.plural(p.reduce((b, _) => [
      ...b,
      bf(r, _)
    ], []));
  } else
    return bf(r, s);
}
function bf(r, n) {
  const s = j_(n);
  if (s != null)
    return r.type === "text" ? s : r.normalize([s]);
  {
    const u = q_(n).reduce((f, p) => [...f, Ga(r, p)], []);
    return r.normalize(u);
  }
}
function Ga(r, n) {
  const s = Sl(n);
  switch (s) {
    case 3:
      return Xo(n, s);
    case 9:
      return Xo(n, s);
    case 4: {
      const u = n;
      if (Pn(u, "k") && u.k)
        return r.interpolate(r.named(u.k));
      if (Pn(u, "key") && u.key)
        return r.interpolate(r.named(u.key));
      throw Bi(s);
    }
    case 5: {
      const u = n;
      if (Pn(u, "i") && je(u.i))
        return r.interpolate(r.list(u.i));
      if (Pn(u, "index") && je(u.index))
        return r.interpolate(r.list(u.index));
      throw Bi(s);
    }
    case 6: {
      const u = n, f = H_(u), p = V_(u);
      return r.linked(Ga(r, p), f ? Ga(r, f) : void 0, r.type);
    }
    case 7:
      return Xo(n, s);
    case 8:
      return Xo(n, s);
    default:
      throw new Error(`unhandled node on format message part: ${s}`);
  }
}
const Y_ = (r) => r;
let Go = ye();
function K_(r, n = {}) {
  let s = !1;
  const u = n.onError || m_;
  return n.onError = (f) => {
    s = !0, u(f);
  }, { ...$_(r, n), detectError: s };
}
// @__NO_SIDE_EFFECTS__
function X_(r, n) {
  if (Ft(r)) {
    Ne(n.warnHtmlMessage) && n.warnHtmlMessage;
    const u = (n.onCacheKey || Y_)(r), f = Go[u];
    if (f)
      return f;
    const { ast: p, detectError: b } = K_(r, {
      ...n,
      location: !1,
      jit: !0
    }), _ = Ia(p);
    return b ? _ : Go[u] = _;
  } else {
    if (!Hr(r))
      return (() => r);
    const s = r.cacheKey;
    if (s) {
      const u = Go[s];
      return u || (Go[s] = Ia(r));
    } else
      return Ia(r);
  }
}
let ji = null;
function G_(r) {
  ji = r;
}
function J_(r, n, s) {
  ji && ji.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: r,
    version: n,
    meta: s
  });
}
const Q_ = /* @__PURE__ */ Z_("function:translate");
function Z_(r) {
  return (n) => ji && ji.emit(r, n);
}
const sr = {
  INVALID_ARGUMENT: p_,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, ty = 24;
function ar(r) {
  return Ss(r, null, void 0);
}
function kl(r, n) {
  return n.locale != null ? _f(n.locale) : _f(r.locale);
}
let Pa;
function _f(r) {
  if (Ft(r))
    return r;
  if (Re(r)) {
    if (r.resolvedOnce && Pa != null)
      return Pa;
    if (r.constructor.name === "Function") {
      const n = r();
      if (Yb(n))
        throw ar(sr.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return Pa = n;
    } else
      throw ar(sr.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw ar(sr.NOT_SUPPORT_LOCALE_TYPE);
}
function ey(r, n, s) {
  return [.../* @__PURE__ */ new Set([
    s,
    ...Me(n) ? n : se(n) ? Object.keys(n).filter((u) => u !== "default") : Ft(n) ? [n] : [s]
  ])];
}
function ny(r, n, s) {
  const u = Ft(s) ? s : cs, f = r;
  let p;
  se(n) ? (f.__localeChainObjectCache || (f.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), p = f.__localeChainObjectCache.get(n), p || (p = /* @__PURE__ */ new Map(), f.__localeChainObjectCache.set(n, p))) : (f.__localeChainCache || (f.__localeChainCache = /* @__PURE__ */ new Map()), p = f.__localeChainCache.get(n), p || (p = /* @__PURE__ */ new Map(), f.__localeChainCache.set(n, p)));
  const b = p.get(u);
  if (b)
    return b;
  const _ = [];
  let w = [s];
  for (; Me(w); )
    w = yf(_, w, n);
  const S = Me(n) || !Te(n) ? n : n.default ? n.default : null;
  return w = Ft(S) ? [S] : S, Me(w) && yf(_, w, !1), p.set(u, _), _;
}
function yf(r, n, s) {
  let u = !0;
  for (let f = 0; f < n.length && Ne(u); f++) {
    const p = n[f];
    Ft(p) && (u = ry(r, n[f], s));
  }
  return u;
}
function ry(r, n, s) {
  let u;
  const f = n.split("-");
  do {
    const p = f.join("-");
    u = iy(r, p, s), f.splice(-1, 1);
  } while (f.length && u === !0);
  return u;
}
function iy(r, n, s) {
  let u = !1;
  if (!r.includes(n) && (u = !0, n)) {
    u = n[n.length - 1] !== "!";
    const f = n.replace(/!/g, "");
    r.push(f), (Me(s) || Te(s)) && s[f] && (u = s[f]);
  }
  return u;
}
const yr = [];
yr[
  0
  /* States.BEFORE_PATH */
] = {
  w: [
    0
    /* States.BEFORE_PATH */
  ],
  i: [
    3,
    0
    /* Actions.APPEND */
  ],
  "[": [
    4
    /* States.IN_SUB_PATH */
  ],
  o: [
    7
    /* States.AFTER_PATH */
  ]
};
yr[
  1
  /* States.IN_PATH */
] = {
  w: [
    1
    /* States.IN_PATH */
  ],
  ".": [
    2
    /* States.BEFORE_IDENT */
  ],
  "[": [
    4
    /* States.IN_SUB_PATH */
  ],
  o: [
    7
    /* States.AFTER_PATH */
  ]
};
yr[
  2
  /* States.BEFORE_IDENT */
] = {
  w: [
    2
    /* States.BEFORE_IDENT */
  ],
  i: [
    3,
    0
    /* Actions.APPEND */
  ],
  0: [
    3,
    0
    /* Actions.APPEND */
  ]
};
yr[
  3
  /* States.IN_IDENT */
] = {
  i: [
    3,
    0
    /* Actions.APPEND */
  ],
  0: [
    3,
    0
    /* Actions.APPEND */
  ],
  w: [
    1,
    1
    /* Actions.PUSH */
  ],
  ".": [
    2,
    1
    /* Actions.PUSH */
  ],
  "[": [
    4,
    1
    /* Actions.PUSH */
  ],
  o: [
    7,
    1
    /* Actions.PUSH */
  ]
};
yr[
  4
  /* States.IN_SUB_PATH */
] = {
  "'": [
    5,
    0
    /* Actions.APPEND */
  ],
  '"': [
    6,
    0
    /* Actions.APPEND */
  ],
  "[": [
    4,
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ],
  "]": [
    1,
    3
    /* Actions.PUSH_SUB_PATH */
  ],
  o: 8,
  l: [
    4,
    0
    /* Actions.APPEND */
  ]
};
yr[
  5
  /* States.IN_SINGLE_QUOTE */
] = {
  "'": [
    4,
    0
    /* Actions.APPEND */
  ],
  o: 8,
  l: [
    5,
    0
    /* Actions.APPEND */
  ]
};
yr[
  6
  /* States.IN_DOUBLE_QUOTE */
] = {
  '"': [
    4,
    0
    /* Actions.APPEND */
  ],
  o: 8,
  l: [
    6,
    0
    /* Actions.APPEND */
  ]
};
const oy = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function sy(r) {
  return oy.test(r);
}
function ay(r) {
  const n = r.charCodeAt(0), s = r.charCodeAt(r.length - 1);
  return n === s && (n === 34 || n === 39) ? r.slice(1, -1) : r;
}
function ly(r) {
  if (r == null)
    return "o";
  switch (r.charCodeAt(0)) {
    case 91:
    // [
    case 93:
    // ]
    case 46:
    // .
    case 34:
    // "
    case 39:
      return r;
    case 95:
    // _
    case 36:
    // $
    case 45:
      return "i";
    case 9:
    // Tab (HT)
    case 10:
    // Newline (LF)
    case 13:
    // Return (CR)
    case 160:
    // No-break space (NBSP)
    case 65279:
    // Byte Order Mark (BOM)
    case 8232:
    // Line Separator (LS)
    case 8233:
      return "w";
  }
  return "i";
}
function uy(r) {
  const n = r.trim();
  return r.charAt(0) === "0" && isNaN(parseInt(r)) ? !1 : sy(n) ? ay(n) : "*" + n;
}
function cy(r) {
  const n = [];
  let s = -1, u = 0, f = 0, p, b, _, w, S, T, L;
  const M = [];
  M[
    0
    /* Actions.APPEND */
  ] = () => {
    b === void 0 ? b = _ : b += _;
  }, M[
    1
    /* Actions.PUSH */
  ] = () => {
    b !== void 0 && (n.push(b), b = void 0);
  }, M[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    M[
      0
      /* Actions.APPEND */
    ](), f++;
  }, M[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (f > 0)
      f--, u = 4, M[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (f = 0, b === void 0 || (b = uy(b), b === !1))
        return !1;
      M[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function et() {
    const ot = r[s + 1];
    if (u === 5 && ot === "'" || u === 6 && ot === '"')
      return s++, _ = "\\" + ot, M[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; u !== null; )
    if (s++, p = r[s], !(p === "\\" && et())) {
      if (w = ly(p), L = yr[u], S = L[w] || L.l || 8, S === 8 || (u = S[0], S[1] !== void 0 && (T = M[S[1]], T && (_ = p, T() === !1))))
        return;
      if (u === 7)
        return n;
    }
}
const vf = /* @__PURE__ */ new Map();
function fy(r, n) {
  return se(r) ? Qe(r, n) : null;
}
function dy(r, n) {
  if (!se(r))
    return null;
  let s = vf.get(n);
  if (s || (s = cy(n), s && vf.set(n, s)), !s)
    return null;
  const u = s.length;
  let f = r, p = 0;
  for (; p < u; ) {
    const b = s[p];
    if (zd.includes(b) && Hr(f) || !se(f) || !Pn(f, b))
      return null;
    const _ = f[b];
    if (_ === void 0 || Re(f))
      return null;
    f = _, p++;
  }
  return f;
}
const hy = "11.4.17", ks = -1, cs = "en-US", fs = "", wf = (r) => `${r.charAt(0).toLocaleUpperCase()}${r.substr(1)}`;
function py() {
  return {
    upper: (r, n) => n === "text" && Ft(r) ? r.toUpperCase() : n === "vnode" && se(r) && "__v_isVNode" in r ? r.children.toUpperCase() : r,
    lower: (r, n) => n === "text" && Ft(r) ? r.toLowerCase() : n === "vnode" && se(r) && "__v_isVNode" in r ? r.children.toLowerCase() : r,
    capitalize: (r, n) => n === "text" && Ft(r) ? wf(r) : n === "vnode" && se(r) && "__v_isVNode" in r ? wf(r.children) : r
  };
}
let Ud;
function my(r) {
  Ud = r;
}
let Bd;
function gy(r) {
  Bd = r;
}
let jd;
function by(r) {
  jd = r;
}
let qd = null;
const _y = /* @__NO_SIDE_EFFECTS__ */ (r) => {
  qd = r;
}, yy = /* @__NO_SIDE_EFFECTS__ */ () => qd;
let Hd = null;
const Ef = (r) => {
  Hd = r;
}, vy = () => Hd;
let Sf = 0;
function wy(r = {}) {
  const n = Re(r.onWarn) ? r.onWarn : Xb, s = Ft(r.version) ? r.version : hy, u = Ft(r.locale) || Re(r.locale) ? r.locale : cs, f = Re(u) ? cs : u, p = Me(r.fallbackLocale) || Te(r.fallbackLocale) || Ft(r.fallbackLocale) || r.fallbackLocale === !1 ? r.fallbackLocale : f, b = Te(r.messages) ? r.messages : Da(f), _ = Te(r.datetimeFormats) ? r.datetimeFormats : Da(f), w = Te(r.numberFormats) ? r.numberFormats : Da(f), S = qe(ye(), r.modifiers, py()), T = r.pluralRules || ye(), L = Re(r.missing) ? r.missing : null, M = Ne(r.missingWarn) || us(r.missingWarn) ? r.missingWarn : !0, et = Ne(r.fallbackWarn) || us(r.fallbackWarn) ? r.fallbackWarn : !0, ot = !!r.fallbackFormat, W = !!r.unresolving, it = Re(r.postTranslation) ? r.postTranslation : null, I = Te(r.processor) ? r.processor : null, D = Ne(r.warnHtmlMessage) ? r.warnHtmlMessage : !0, nt = !!r.escapeParameter, G = Re(r.messageCompiler) ? r.messageCompiler : Ud, J = Re(r.messageResolver) ? r.messageResolver : Bd || fy, at = Re(r.localeFallbacker) ? r.localeFallbacker : jd || ey, F = se(r.fallbackContext) ? r.fallbackContext : void 0, Z = r, dt = se(Z.__datetimeFormatters) ? Z.__datetimeFormatters : /* @__PURE__ */ new Map(), ct = se(Z.__numberFormatters) ? Z.__numberFormatters : /* @__PURE__ */ new Map(), It = se(Z.__meta) ? Z.__meta : {};
  Sf++;
  const lt = {
    version: s,
    cid: Sf,
    locale: u,
    fallbackLocale: p,
    messages: b,
    modifiers: S,
    pluralRules: T,
    missing: L,
    missingWarn: M,
    fallbackWarn: et,
    fallbackFormat: ot,
    unresolving: W,
    postTranslation: it,
    processor: I,
    warnHtmlMessage: D,
    escapeParameter: nt,
    messageCompiler: G,
    messageResolver: J,
    localeFallbacker: at,
    fallbackContext: F,
    onWarn: n,
    __meta: It
  };
  return lt.datetimeFormats = _, lt.numberFormats = w, lt.__datetimeFormatters = dt, lt.__numberFormatters = ct, __INTLIFY_PROD_DEVTOOLS__ && J_(lt, s, It), lt;
}
const Da = (r) => ({ [r]: ye() });
function Vd(r, n, s, u, f) {
  const { missing: p, onWarn: b } = r;
  if (p !== null) {
    const _ = p(r, s, n, f);
    return Ft(_) ? _ : n;
  } else
    return n;
}
function kf(r, n) {
  var u, f;
  const s = r;
  se(n) ? (u = s.__localeChainObjectCache) == null || u.delete(n) : (f = s.__localeChainCache) == null || f.delete(n);
}
function Jo(r, n, s) {
  kf(r, s), r.fallbackContext && kf(r.fallbackContext, s), r.localeFallbacker(r, s, n);
}
function Ey(r, n) {
  return r === n ? !1 : r.split("-")[0] === n.split("-")[0];
}
function Sy(r, n) {
  const s = n.indexOf(r);
  if (s === -1)
    return !1;
  for (let u = s + 1; u < n.length; u++)
    if (Ey(r, n[u]))
      return !0;
  return !1;
}
function Wd(r, n, s, u, f, p, b) {
  const { fallbackLocale: _, localeFallbacker: w, onWarn: S } = r, T = w(
    r,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    _,
    s
  );
  for (let L = 0; L < T.length; L++) {
    const M = T[L], et = Qe(Qe(u, M) || {}, n);
    if (Te(et) && Ft(M))
      return M;
    Vd(r, n, M, f, b);
  }
  return null;
}
function Yd(r, n, s) {
  let u = `${r}__${n}`;
  return Te(s) && !_l(s) && (u = `${u}__${JSON.stringify(s)}`), u;
}
function Kd(r, n, s) {
  for (const u in s) {
    const f = `${n}__${u}`;
    for (const p of r.keys())
      (p === f || p.startsWith(`${f}__`)) && r.delete(p);
  }
}
function Xd(r, n, s, u) {
  const [, f, p, b] = r;
  let _ = s;
  return Ft(f) ? n.key = f : Te(f) && Object.keys(f).forEach((w) => {
    u.includes(w) ? _[w] = f[w] : n[w] = f[w];
  }), Ft(p) ? n.locale = p : Te(p) && (_ = p), Te(b) && (_ = b), _;
}
function xf(r, ...n) {
  const { datetimeFormats: s, unresolving: u, onWarn: f } = r, { __datetimeFormatters: p } = r;
  if (!Ft(n[0]) && !Ad(n[0]) && !je(n[0]))
    return fs;
  const [b, _, w, S] = Ja(...n), T = Ne(w.missingWarn) ? w.missingWarn : r.missingWarn, L = Ne(w.fallbackWarn) ? w.fallbackWarn : r.fallbackWarn, M = !!w.part, et = kl(r, w);
  if (!Ft(b) || b === "") {
    const D = new Intl.DateTimeFormat(et.replace(/!/g, ""), S);
    return M ? D.formatToParts(_) : D.format(_);
  }
  const ot = Wd(r, b, et, s, T, L, "datetime format");
  if (!Ft(ot))
    return u ? ks : b;
  const W = s[ot][b], it = Yd(ot, b, S);
  let I = p.get(it);
  return I || (I = new Intl.DateTimeFormat(ot, qe({}, W, S)), p.set(it, I)), M ? I.formatToParts(_) : I.format(_);
}
const Gd = [
  "localeMatcher",
  "weekday",
  "era",
  "year",
  "month",
  "day",
  "hour",
  "minute",
  "second",
  "timeZoneName",
  "formatMatcher",
  "hour12",
  "timeZone",
  "dateStyle",
  "timeStyle",
  "calendar",
  "dayPeriod",
  "numberingSystem",
  "hourCycle",
  "fractionalSecondDigits"
];
function Ja(...r) {
  const [n] = r, s = ye(), u = ye();
  let f;
  if (Ft(n)) {
    const b = n.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!b)
      throw ar(sr.INVALID_ISO_DATE_ARGUMENT);
    const _ = b[3] ? b[3].trim().startsWith("T") ? `${b[1].trim()}${b[3].trim()}` : `${b[1].trim()}T${b[3].trim()}` : b[1].trim();
    f = new Date(_);
    try {
      f.toISOString();
    } catch {
      throw ar(sr.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (Ad(n)) {
    if (isNaN(n.getTime()))
      throw ar(sr.INVALID_DATE_ARGUMENT);
    f = n;
  } else if (je(n))
    f = n;
  else
    throw ar(sr.INVALID_ARGUMENT);
  const p = Xd(r, s, u, Gd);
  return [s.key || "", f, s, p];
}
function Cf(r, n, s) {
  Kd(r.__datetimeFormatters, n, s);
}
function Mf(r, ...n) {
  const { numberFormats: s, unresolving: u, onWarn: f } = r, { __numberFormatters: p } = r;
  if (!je(n[0]))
    return fs;
  const [b, _, w, S] = Qa(...n), T = Ne(w.missingWarn) ? w.missingWarn : r.missingWarn, L = Ne(w.fallbackWarn) ? w.fallbackWarn : r.fallbackWarn, M = !!w.part, et = kl(r, w);
  if (!Ft(b) || b === "") {
    const D = new Intl.NumberFormat(et.replace(/!/g, ""), S);
    return M ? D.formatToParts(_) : D.format(_);
  }
  const ot = Wd(r, b, et, s, T, L, "number format");
  if (!Ft(ot))
    return u ? ks : b;
  const W = s[ot][b], it = Yd(ot, b, S);
  let I = p.get(it);
  return I || (I = new Intl.NumberFormat(ot, qe({}, W, S)), p.set(it, I)), M ? I.formatToParts(_) : I.format(_);
}
const Jd = [
  "localeMatcher",
  "style",
  "currency",
  "currencyDisplay",
  "currencySign",
  "useGrouping",
  "minimumIntegerDigits",
  "minimumFractionDigits",
  "maximumFractionDigits",
  "minimumSignificantDigits",
  "maximumSignificantDigits",
  "compactDisplay",
  "notation",
  "signDisplay",
  "unit",
  "unitDisplay",
  "roundingMode",
  "roundingPriority",
  "roundingIncrement",
  "trailingZeroDisplay"
];
function Qa(...r) {
  const [n] = r, s = ye(), u = ye();
  if (!je(n))
    throw ar(sr.INVALID_ARGUMENT);
  const f = n, p = Xd(r, s, u, Jd);
  return [s.key || "", f, s, p];
}
function Af(r, n, s) {
  Kd(r.__numberFormatters, n, s);
}
const ky = (r) => r, xy = (r) => "", Cy = "text", My = (r) => r.length === 0 ? "" : vl(r), Ay = Kb;
function Fa(r, n) {
  return r = Math.abs(r), n === 2 ? r === 1 ? 0 : 1 : Math.min(r, 2);
}
function Ty(r) {
  var s, u;
  const n = je(r.pluralIndex) ? r.pluralIndex : -1;
  return je((s = r.named) == null ? void 0 : s.count) ? r.named.count : je((u = r.named) == null ? void 0 : u.n) ? r.named.n : n;
}
function Ry(r = {}) {
  var D, nt, G;
  const n = r.locale, s = Ty(r), u = Ft(n) && r.pluralRules && Re(Qe(r.pluralRules, n)) ? r.pluralRules[n] : Fa, f = u === Fa ? void 0 : Fa, p = (J) => J[u(s, J.length, f)], b = r.list || [], _ = (J) => b[J], w = r.named || ye(), S = je(r.pluralIndex), T = (J) => {
    const at = Td(J) ? Qe(w, J) : w[J];
    return S && !at && (J === "count" || J === "n") ? r.pluralIndex : at;
  };
  function L(J, at) {
    const F = Re(r.messages) ? r.messages(J, !!at) : se(r.messages) ? r.messages[J] : !1;
    return F || (r.parent ? r.parent.message(J) : xy);
  }
  const M = (J) => r.modifiers ? Qe(r.modifiers, J) : ky, et = Re((D = r.processor) == null ? void 0 : D.normalize) ? r.processor.normalize : My, ot = Re((nt = r.processor) == null ? void 0 : nt.interpolate) ? r.processor.interpolate : Ay, W = Ft((G = r.processor) == null ? void 0 : G.type) ? r.processor.type : Cy, I = {
    list: _,
    named: T,
    plural: p,
    linked: (J, ...at) => {
      const [F, Z] = at;
      let dt = "text", ct = "";
      at.length === 1 ? se(F) ? (ct = F.modifier || ct, dt = F.type || dt) : Ft(F) && (ct = F || ct) : at.length === 2 && (Ft(F) && (ct = F || ct), Ft(Z) && (dt = Z || dt));
      const It = L(J, !0)(I), lt = It === "" || It === void 0 ? J : It, Mt = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        dt === "vnode" && Me(lt) && ct ? lt[0] : lt
      );
      if (!ct)
        return Mt;
      const At = M(ct);
      return Re(At) ? At(Mt, dt) : Mt;
    },
    message: L,
    type: W,
    interpolate: ot,
    normalize: et,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: qe(ye(), b, w, S ? { count: T("count"), n: T("n") } : {})
  };
  return I;
}
const Tf = () => "", lr = (r) => Re(r), ds = (r) => Ft(r) || Hr(r) || lr(r);
function Rf(r, ...n) {
  const { fallbackFormat: s, postTranslation: u, unresolving: f, messageCompiler: p, fallbackLocale: b, messages: _ } = r, [w, S] = Za(...n), T = Ne(S.missingWarn) ? S.missingWarn : r.missingWarn, L = Ne(S.fallbackWarn) ? S.fallbackWarn : r.fallbackWarn, M = Ne(S.escapeParameter) ? S.escapeParameter : r.escapeParameter, et = !!S.resolvedMessage, ot = Ft(S.default) || Ne(S.default) ? Ne(S.default) ? p ? w : () => w : S.default : s ? p ? w : () => w : null, W = s || ot != null && (Ft(ot) || Re(ot)), it = kl(r, S);
  M && Ny(S);
  let [I, D, nt] = et ? [w, it, Qe(_, it) || ye()] : Qd(r, w, it, b, L, T), G = I, J = w;
  if (!et && !ds(G) && W && (G = ot, J = G), !et && (!ds(G) || !Ft(D)))
    return f ? ks : w;
  let at = !1;
  const F = () => {
    at = !0;
  }, Z = lr(G) ? G : Zd(r, w, D, G, J, F);
  if (at)
    return G;
  const dt = Iy(r, D, nt, S), ct = Ry(dt), It = Oy(r, Z, ct);
  let lt = u ? u(It, w) : It;
  if (M && Ft(lt) && (lt = d_(lt)), __INTLIFY_PROD_DEVTOOLS__) {
    const Mt = {
      timestamp: Date.now(),
      key: Ft(w) ? w : lr(G) ? G.key : "",
      locale: D || (lr(G) ? G.locale : ""),
      format: Ft(G) ? G : lr(G) ? G.source : "",
      message: lt
    };
    Mt.meta = qe({}, r.__meta, /* @__PURE__ */ yy() || {}), Q_(Mt);
  }
  return lt;
}
function Ny(r) {
  if (Me(r.list) && (r.list = r.list.map((n) => Ft(n) ? ff(n) : n)), se(r.named)) {
    const n = r.named, s = ye();
    for (const u of Object.keys(n)) {
      const f = n[u];
      s[u] = Ft(f) ? ff(f) : f;
    }
    r.named = s;
  }
}
function Qd(r, n, s, u, f, p) {
  const { messages: b, onWarn: _, messageResolver: w, localeFallbacker: S } = r, T = S(r, u, s);
  let L = ye(), M, et = null;
  const ot = "translate";
  for (let W = 0; W < T.length && (M = T[W], L = Qe(b, M) || ye(), (et = w(L, n)) === null && (et = Qe(L, n)), !ds(et)); W++)
    if (!Sy(M, T)) {
      const it = Vd(
        r,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        n,
        M,
        p,
        ot
      );
      it !== n && (et = it);
    }
  return [et, M, L];
}
function Zd(r, n, s, u, f, p) {
  const { messageCompiler: b, warnHtmlMessage: _ } = r;
  if (lr(u)) {
    const S = u;
    return S.locale = S.locale || s, S.key = S.key || n, S;
  }
  if (b == null) {
    const S = (() => u);
    return S.locale = s, S.key = n, S;
  }
  const w = b(u, Ly(r, s, f, u, _, p));
  return w.locale = s, w.key = n, w.source = u, w;
}
function Oy(r, n, s) {
  return n(s);
}
function Za(...r) {
  const [n, s, u] = r, f = ye();
  if (!Ft(n) && !je(n) && !lr(n) && !Hr(n))
    throw ar(sr.INVALID_ARGUMENT);
  const p = je(n) ? String(n) : (lr(n), n);
  return je(s) ? f.plural = s : Ft(s) ? f.default = s : Te(s) && !_l(s) ? f.named = s : Me(s) && (f.list = s), je(u) ? f.plural = u : Ft(u) ? f.default = u : Te(u) && qe(f, u), [p, f];
}
function Ly(r, n, s, u, f, p) {
  return {
    locale: n,
    key: s,
    warnHtmlMessage: f,
    onError: (b) => {
      throw p && p(b), b;
    },
    onCacheKey: (b) => qb(n, s, b)
  };
}
function Iy(r, n, s, u) {
  const { modifiers: f, pluralRules: p, messageResolver: b, fallbackLocale: _, fallbackWarn: w, missingWarn: S, fallbackContext: T } = r, M = {
    locale: n,
    modifiers: f,
    pluralRules: p,
    messages: (et, ot) => {
      let W = b(s, et);
      if (W == null && (T || ot)) {
        const [it, , I] = Qd(
          T || r,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          et,
          n,
          _,
          w,
          S
        );
        W = it ?? b(I, et);
      }
      if (Ft(W) || Hr(W)) {
        let it = !1;
        const D = Zd(r, et, n, W, et, () => {
          it = !0;
        });
        return it ? Tf : D;
      } else return lr(W) ? W : Tf;
    }
  };
  return r.processor && (M.processor = r.processor), u.list && (M.list = u.list), u.named && (M.named = u.named), je(u.plural) && (M.pluralIndex = u.plural), M;
}
z_();
/*!
  * vue-i18n v11.4.17
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const Py = "11.4.17";
function Dy() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Es().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const Tn = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: ty,
  // 24
  // legacy module errors
  INVALID_ARGUMENT: 25,
  // i18n module errors
  MUST_BE_CALL_SETUP_TOP: 26,
  NOT_INSTALLED: 27,
  // directive module errors
  REQUIRED_VALUE: 28,
  INVALID_VALUE: 29,
  NOT_INSTALLED_WITH_PROVIDE: 31,
  // unexpected error
  UNEXPECTED_ERROR: 32,
  // Not available Compostion API in Legacy API mode. Please make sure that the legacy API mode is working properly
  NOT_AVAILABLE_COMPOSITION_IN_LEGACY: 34
};
function Fn(r, ...n) {
  return Ss(r, null, void 0);
}
const tl = /* @__PURE__ */ br("__translateVNode"), el = /* @__PURE__ */ br("__datetimeParts"), nl = /* @__PURE__ */ br("__numberParts"), Fy = br("__setPluralRules"), $y = /* @__PURE__ */ br("__injectWithOption"), di = /* @__PURE__ */ br("__dispose");
let th = null;
{
  const r = Es().__VUE_INSTANCE_SETTERS__;
  Me(r) && r.push((n) => {
    th = n;
  });
}
function Fr(r) {
  return !!Td(r);
}
function qi(r) {
  if (!se(r) || Hr(r))
    return r;
  for (const n in r)
    if (Pn(r, n))
      if (!n.includes("."))
        se(r[n]) && qi(r[n]);
      else {
        const s = n.split("."), u = s.length - 1;
        let f = r, p = !1;
        for (let _ = 0; _ < u; _++) {
          if (s[_] === "__proto__")
            throw new Error(`unsafe key: ${s[_]}`);
          if (s[_] in f || (f[s[_]] = ye()), !se(f[s[_]])) {
            p = !0;
            break;
          }
          if (Hr(f[s[_]]) && (zd.includes(s[_ + 1]) || s[_ + 1] === "cacheKey")) {
            p = !0;
            break;
          }
          f = f[s[_]];
        }
        p || (f[s[u]] = r[n], delete r[n]);
        const b = f[s[u]];
        se(b) && qi(b);
      }
  return r;
}
function eh(r, n) {
  const { messages: s, __i18n: u, messageResolver: f, flatJson: p } = n, b = Te(s) ? s : Me(u) ? ye() : { [r]: ye() };
  if (Me(u) && u.forEach((_) => {
    if ("locale" in _ && "resource" in _) {
      const { locale: w, resource: S } = _;
      if (w) {
        if (Fr(w))
          return;
        b[w] = Qe(b, w) || ye(), rs(S, b[w]);
      } else
        rs(S, b);
    } else
      Ft(_) && rs(JSON.parse(_), b);
  }), f == null && p)
    for (const _ in b)
      Pn(b, _) && qi(b[_]);
  return b;
}
function nh(r) {
  return r.type;
}
function zy(r, n, s) {
  let u = se(n.messages) ? n.messages : ye();
  "__i18nGlobal" in s && (u = eh(r.locale.value, {
    messages: u,
    __i18n: s.__i18nGlobal
  }));
  const f = Object.keys(u);
  f.length && f.forEach((p) => {
    r.mergeLocaleMessage(p, u[p]);
  });
  {
    if (se(n.datetimeFormats)) {
      const p = Object.keys(n.datetimeFormats);
      p.length && p.forEach((b) => {
        r.mergeDateTimeFormat(b, n.datetimeFormats[b]);
      });
    }
    if (se(n.numberFormats)) {
      const p = Object.keys(n.numberFormats);
      p.length && p.forEach((b) => {
        r.mergeNumberFormat(b, n.numberFormats[b]);
      });
    }
  }
}
function Nf(r) {
  return tr(ug, null, r, 0);
}
function xl() {
  return th ?? og();
}
const Of = "__INTLIFY_META__", Lf = () => [], Uy = () => !1;
let If = 0;
function Pf(r) {
  return ((n, s, u, f) => r(s, u, xl() || void 0, f));
}
const By = /* @__NO_SIDE_EFFECTS__ */ () => {
  const r = xl();
  let n = null;
  return r && (n = nh(r)[Of]) ? { [Of]: n } : null;
};
function rl(r = {}) {
  const { __root: n, __injectWithOption: s } = r, u = n === void 0, f = r.flatJson, p = ls ? Be : ig;
  let b = Ne(r.inheritLocale) ? r.inheritLocale : !0;
  const _ = p(
    // prettier-ignore
    n && b ? n.locale.value : Ft(r.locale) ? r.locale : cs
  ), w = p(
    // prettier-ignore
    n && b ? n.fallbackLocale.value : Ft(r.fallbackLocale) || Me(r.fallbackLocale) || Te(r.fallbackLocale) || r.fallbackLocale === !1 ? r.fallbackLocale : _.value
  ), S = p(eh(_.value, r)), T = p(Te(r.datetimeFormats) ? r.datetimeFormats : { [_.value]: {} }), L = p(Te(r.numberFormats) ? r.numberFormats : { [_.value]: {} });
  let M = n ? n.missingWarn : Ne(r.missingWarn) || us(r.missingWarn) ? r.missingWarn : !0, et = n ? n.fallbackWarn : Ne(r.fallbackWarn) || us(r.fallbackWarn) ? r.fallbackWarn : !0, ot = n ? n.fallbackRoot : Ne(r.fallbackRoot) ? r.fallbackRoot : !0, W = !!r.fallbackFormat, it = Re(r.missing) ? r.missing : null, I = Re(r.missing) ? Pf(r.missing) : null, D = Re(r.postTranslation) ? r.postTranslation : null, nt = n ? n.warnHtmlMessage : Ne(r.warnHtmlMessage) ? r.warnHtmlMessage : !0, G = !!r.escapeParameter;
  const J = n ? n.modifiers : Te(r.modifiers) ? r.modifiers : {};
  let at = r.pluralRules || n && n.pluralRules, F;
  F = (() => {
    u && Ef(null);
    const ht = {
      version: Py,
      locale: _.value,
      fallbackLocale: w.value,
      messages: S.value,
      modifiers: J,
      pluralRules: at,
      missing: I === null ? void 0 : I,
      missingWarn: M,
      fallbackWarn: et,
      fallbackFormat: W,
      unresolving: !0,
      postTranslation: D === null ? void 0 : D,
      warnHtmlMessage: nt,
      escapeParameter: G,
      messageResolver: r.messageResolver,
      messageCompiler: r.messageCompiler,
      __meta: { framework: "vue" }
    };
    ht.datetimeFormats = T.value, ht.numberFormats = L.value;
    const St = wy(ht);
    return u && Ef(St), St;
  })(), Jo(F, _.value, w.value);
  function dt() {
    return [
      _.value,
      w.value,
      S.value,
      T.value,
      L.value
    ];
  }
  const ct = Ae({
    get: () => _.value,
    set: (ht) => {
      F.locale = ht, _.value = ht;
    }
  });
  function It(ht) {
    u || (F.fallbackContext = vy());
    try {
      return ht();
    } finally {
      u || (F.fallbackContext = void 0);
    }
  }
  function lt(ht) {
    It(() => Jo(F, _.value, ht));
  }
  const Mt = Ae({
    get: () => w.value,
    set: (ht) => {
      w.value = ht, F.fallbackLocale = w.value, lt(w.value);
    }
  }), At = Ae(() => S.value), Pt = /* @__PURE__ */ Ae(() => T.value), Lt = /* @__PURE__ */ Ae(() => L.value);
  function Qt() {
    return Re(D) ? D : null;
  }
  function we(ht) {
    D = ht, F.postTranslation = ht;
  }
  function Se() {
    return it;
  }
  function Ht(ht) {
    ht !== null && (I = Pf(ht)), it = ht, F.missing = I;
  }
  const re = (ht, St, ke, ue, He, _n) => {
    dt();
    let Un;
    try {
      __INTLIFY_PROD_DEVTOOLS__, Un = It(() => ht(F));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (ke !== "translate exists" && // for not `te` (e.g `t`)
    je(Un) && Un === ks || ke === "translate exists" && !Un) {
      const [Vr, Wr] = St();
      return n && ot ? ue(n) : He(Vr);
    } else {
      if (_n(Un))
        return Un;
      throw Fn(Tn.UNEXPECTED_RETURN_TYPE);
    }
  };
  function Xt(...ht) {
    return re((St) => Reflect.apply(Rf, null, [St, ...ht]), () => Za(...ht), "translate", (St) => Reflect.apply(St.t, St, [...ht]), (St) => St, (St) => Ft(St));
  }
  function ge(...ht) {
    const [St, ke, ue] = ht;
    if (ue && !se(ue))
      throw Fn(Tn.INVALID_ARGUMENT);
    return Xt(St, ke, qe({ resolvedMessage: !0 }, ue || {}));
  }
  function jt(...ht) {
    return re((St) => Reflect.apply(xf, null, [St, ...ht]), () => Ja(...ht), "datetime format", (St) => Reflect.apply(St.d, St, [...ht]), () => fs, (St) => Ft(St) || Me(St));
  }
  function Wt(...ht) {
    return re((St) => Reflect.apply(Mf, null, [St, ...ht]), () => Qa(...ht), "number format", (St) => Reflect.apply(St.n, St, [...ht]), () => fs, (St) => Ft(St) || Me(St));
  }
  function ae(ht) {
    return ht.map((St) => Ft(St) || je(St) || Ne(St) ? Nf(String(St)) : St);
  }
  const Jt = {
    normalize: ae,
    interpolate: (ht) => ht,
    type: "vnode"
  };
  function Vt(...ht) {
    return re((St) => {
      let ke;
      const ue = St;
      try {
        ue.processor = Jt, ke = Reflect.apply(Rf, null, [ue, ...ht]);
      } finally {
        ue.processor = null;
      }
      return ke;
    }, () => Za(...ht), "translate", (St) => St[tl](...ht), (St) => [Nf(St)], (St) => Me(St));
  }
  function Ke(...ht) {
    return re((St) => Reflect.apply(Mf, null, [St, ...ht]), () => Qa(...ht), "number format", (St) => St[nl](...ht), Lf, (St) => Ft(St) || Me(St));
  }
  function Fe(...ht) {
    return re((St) => Reflect.apply(xf, null, [St, ...ht]), () => Ja(...ht), "datetime format", (St) => St[el](...ht), Lf, (St) => Ft(St) || Me(St));
  }
  function $t(ht) {
    at = ht, F.pluralRules = at;
  }
  function be(ht, St) {
    const ke = Oe(ht), ue = F.messageResolver(ke, St);
    return ue === null ? Qe(ke, St) : ue;
  }
  function ie(ht, St) {
    return re(() => {
      if (!ht)
        return !1;
      const ke = Ft(St) ? St : _.value, ue = Ft(St) ? [ke] : F.localeFallbacker(F, w.value, ke);
      for (let He = 0; He < ue.length; He++)
        if (ds(be(ue[He], ht)))
          return !0;
      return !1;
    }, () => [ht], "translate exists", (ke) => Reflect.apply(ke.te, ke, [ht, St]), Uy, (ke) => Ne(ke));
  }
  function Xe(ht) {
    let St = null;
    const ke = F.localeFallbacker(F, w.value, _.value);
    for (let ue = 0; ue < ke.length; ue++) {
      const He = be(ke[ue], ht);
      if (He != null) {
        St = He;
        break;
      }
    }
    return St;
  }
  function $e(ht) {
    const St = Xe(ht);
    return St ?? (n ? n.tm(ht) || {} : {});
  }
  function Oe(ht) {
    return Qe(S.value, ht) || {};
  }
  function P(ht, St) {
    Fr(ht) || (f && qi(St), S.value[ht] = St, F.messages = S.value);
  }
  function $(ht, St) {
    Fr(ht) || (S.value[ht] = Qe(S.value, ht) || {}, f && qi(St), rs(St, S.value[ht]), F.messages = S.value);
  }
  function rt(ht) {
    return Qe(T.value, ht) || {};
  }
  function kt(ht, St) {
    Fr(ht) || (T.value[ht] = St, F.datetimeFormats = T.value, Cf(F, ht, St));
  }
  function zt(ht, St) {
    Fr(ht) || (T.value[ht] = qe(Qe(T.value, ht) || {}, St), F.datetimeFormats = T.value, Cf(F, ht, St));
  }
  function ee(ht) {
    return Qe(L.value, ht) || {};
  }
  function ne(ht, St) {
    Fr(ht) || (L.value[ht] = St, F.numberFormats = L.value, Af(F, ht, St));
  }
  function Rn(ht, St) {
    Fr(ht) || (L.value[ht] = qe(Qe(L.value, ht) || {}, St), F.numberFormats = L.value, Af(F, ht, St));
  }
  If++, zr(w, () => lt(w.value), { deep: !0, flush: "sync" }), n && ls && (zr(n.locale, (ht) => {
    b && (_.value = ht, F.locale = ht, Jo(F, _.value, w.value));
  }), zr(n.fallbackLocale, (ht) => {
    b && (w.value = ht, F.fallbackLocale = w.value, Jo(F, _.value, w.value));
  }));
  const fe = {
    id: If,
    locale: ct,
    fallbackLocale: Mt,
    get inheritLocale() {
      return b;
    },
    set inheritLocale(ht) {
      b = ht, ht && n && (ct.value = n.locale.value, Mt.value = n.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(S.value).sort();
    },
    messages: At,
    get modifiers() {
      return J;
    },
    get pluralRules() {
      return at || {};
    },
    get isGlobal() {
      return u;
    },
    get missingWarn() {
      return M;
    },
    set missingWarn(ht) {
      M = ht, F.missingWarn = M;
    },
    get fallbackWarn() {
      return et;
    },
    set fallbackWarn(ht) {
      et = ht, F.fallbackWarn = et;
    },
    get fallbackRoot() {
      return ot;
    },
    set fallbackRoot(ht) {
      ot = ht;
    },
    get fallbackFormat() {
      return W;
    },
    set fallbackFormat(ht) {
      W = ht, F.fallbackFormat = W;
    },
    get warnHtmlMessage() {
      return nt;
    },
    set warnHtmlMessage(ht) {
      nt = ht, F.warnHtmlMessage = ht;
    },
    get escapeParameter() {
      return G;
    },
    set escapeParameter(ht) {
      G = ht, F.escapeParameter = ht;
    },
    t: Xt,
    getLocaleMessage: Oe,
    setLocaleMessage: P,
    mergeLocaleMessage: $,
    getPostTranslationHandler: Qt,
    setPostTranslationHandler: we,
    getMissingHandler: Se,
    setMissingHandler: Ht,
    [Fy]: $t
  };
  return fe.datetimeFormats = Pt, fe.numberFormats = Lt, fe.rt = ge, fe.te = ie, fe.tm = $e, fe.d = jt, fe.n = Wt, fe.getDateTimeFormat = rt, fe.setDateTimeFormat = kt, fe.mergeDateTimeFormat = zt, fe.getNumberFormat = ee, fe.setNumberFormat = ne, fe.mergeNumberFormat = Rn, fe[$y] = s, fe[tl] = Vt, fe[el] = Fe, fe[nl] = Ke, fe;
}
const Cl = {
  tag: {
    type: [String, Object]
  },
  locale: {
    type: String
  },
  scope: {
    type: String,
    // NOTE: avoid https://github.com/microsoft/rushstack/issues/1050
    validator: (r) => r === "parent" || r === "global",
    default: "parent"
    /* ComponentI18nScope */
  },
  i18n: {
    type: Object
  }
};
function jy({ slots: r }, n) {
  return n.length === 1 && n[0] === "default" ? (r.default ? r.default() : []).reduce((u, f) => [
    ...u,
    // prettier-ignore
    ...f.type === Le ? f.children : [f]
  ], []) : n.reduce((s, u) => {
    const f = r[u];
    return f && (s[u] = f()), s;
  }, ye());
}
function rh() {
  return Le;
}
const qy = /* @__PURE__ */ ol({
  /* eslint-disable */
  name: "i18n-t",
  props: qe({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (r) => je(r) || !isNaN(r)
    }
  }, Cl),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(r, n) {
    const { slots: s, attrs: u } = n, f = r.i18n || kn({
      useScope: r.scope,
      __useComponent: !0
    });
    return () => {
      const p = () => {
        const w = Object.keys(s).filter((L) => L[0] !== "_"), S = ye();
        r.locale && (S.locale = r.locale), r.plural !== void 0 && (S.plural = Ft(r.plural) ? +r.plural : r.plural);
        const T = jy(n, w);
        return f[tl](r.keypath, T, S);
      }, b = qe(ye(), u), _ = Ft(r.tag) || se(r.tag) ? r.tag : rh();
      return se(_) ? is(_, b, { default: p }) : is(_, b, p());
    };
  }
}), Df = qy;
function Hy(r) {
  return Me(r) && !Ft(r[0]);
}
function ih(r, n, s, u) {
  const { slots: f, attrs: p } = n;
  return () => {
    const b = () => {
      const S = { part: !0 };
      let T = ye();
      r.locale && (S.locale = r.locale), Ft(r.format) ? S.key = r.format : se(r.format) && (Ft(r.format.key) && (S.key = r.format.key), T = Object.keys(r.format).reduce((et, ot) => s.includes(ot) ? qe(ye(), et, { [ot]: r.format[ot] }) : et, ye()));
      const L = u(r.value, S, T);
      let M = [S.key];
      return Me(L) ? M = L.map((et, ot) => {
        const W = f[et.type], it = W ? W({ [et.type]: et.value, index: ot, parts: L }) : [et.value];
        return Hy(it) && (it[0].key = `${et.type}-${ot}`), it;
      }) : Ft(L) && (M = [L]), M;
    }, _ = qe(ye(), p), w = Ft(r.tag) || se(r.tag) ? r.tag : rh();
    return se(w) ? is(w, _, { default: b }) : is(w, _, b());
  };
}
const Vy = /* @__PURE__ */ ol({
  /* eslint-disable */
  name: "i18n-n",
  props: qe({
    value: {
      type: Number,
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, Cl),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(r, n) {
    const s = r.i18n || kn({
      useScope: r.scope,
      __useComponent: !0
    });
    return ih(r, n, Jd, (...u) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      s[nl](...u)
    ));
  }
}), Ff = Vy;
function Wy(r, n) {
  const s = r;
  if (r.mode === "composition")
    return s.__getInstance(n) || r.global;
  {
    const u = s.__getInstance(n);
    return u != null ? u.__composer : r.global.__composer;
  }
}
function Yy(r) {
  const n = (b) => {
    const { instance: _, value: w } = b;
    if (!_ || !_.$)
      throw Fn(Tn.UNEXPECTED_ERROR);
    const S = Wy(r, _.$), T = $f(w);
    return [
      Reflect.apply(S.t, S, [...zf(T)]),
      S
    ];
  };
  return {
    created: (b, _) => {
      const [w, S] = n(_);
      ls && (b.__i18nWatcher = zr(S.locale, () => {
        _.instance && _.instance.$forceUpdate();
      })), b.__composer = S, b.textContent = w;
    },
    unmounted: (b) => {
      ls && b.__i18nWatcher && (b.__i18nWatcher(), b.__i18nWatcher = void 0, delete b.__i18nWatcher), b.__composer && (b.__composer = void 0, delete b.__composer);
    },
    beforeUpdate: (b, { value: _ }) => {
      if (b.__composer) {
        const w = b.__composer, S = $f(_);
        b.textContent = Reflect.apply(w.t, w, [
          ...zf(S)
        ]);
      }
    },
    getSSRProps: (b) => {
      const [_] = n(b);
      return { textContent: _ };
    }
  };
}
function $f(r) {
  if (Ft(r))
    return { path: r };
  if (Te(r)) {
    if (!("path" in r))
      throw Fn(Tn.REQUIRED_VALUE, "path");
    return r;
  } else
    throw Fn(Tn.INVALID_VALUE);
}
function zf(r) {
  const { path: n, locale: s, args: u, choice: f, plural: p } = r, b = {}, _ = u || {};
  return Ft(s) && (b.locale = s), je(f) && (b.plural = f), je(p) && (b.plural = p), [n, _, b];
}
function Ky(r, n, ...s) {
  const u = Te(s[0]) ? s[0] : {};
  (Ne(u.globalInstall) ? u.globalInstall : !0) && ([Df.name, "I18nT"].forEach((p) => r.component(p, Df)), [Ff.name, "I18nN"].forEach((p) => r.component(p, Ff)), [jf.name, "I18nD"].forEach((p) => r.component(p, jf))), r.directive("t", Yy(n));
}
const Xy = /* @__PURE__ */ br("global-vue-i18n");
function Gy(r = {}) {
  const n = Ne(r.globalInjection) ? r.globalInjection : !0, s = /* @__PURE__ */ new Map(), [u, f] = Jy(r), p = /* @__PURE__ */ br("");
  function b(T) {
    return s.get(T) || null;
  }
  function _(T, L) {
    s.set(T, L);
  }
  function w(T) {
    s.delete(T);
  }
  const S = {
    // mode
    get mode() {
      return "composition";
    },
    // install plugin
    install(T, ...L) {
      if (T.__VUE_I18N_SYMBOL__ = p, T.provide(T.__VUE_I18N_SYMBOL__, S), Te(L[0])) {
        const ot = L[0];
        S.__composerExtend = ot.__composerExtend, S.__vueI18nExtend = ot.__vueI18nExtend;
      }
      let M = null;
      n && (M = iv(T, S.global)), Ky(T, S, ...L);
      const et = T.unmount;
      T.unmount = () => {
        M && M(), S.dispose(), et();
      };
    },
    // global accessor
    get global() {
      return f;
    },
    dispose() {
      u.stop();
    },
    // @internal
    __instances: s,
    // @internal
    __getInstance: b,
    // @internal
    __setInstance: _,
    // @internal
    __deleteInstance: w
  };
  return S;
}
function kn(r = {}) {
  const n = xl();
  if (n == null)
    throw Fn(Tn.MUST_BE_CALL_SETUP_TOP);
  if (!n.isCE && n.appContext.app != null && !n.appContext.app.__VUE_I18N_SYMBOL__)
    throw Fn(Tn.NOT_INSTALLED);
  const s = Qy(n), u = tv(s), f = nh(n), p = Zy(r, f);
  if (p === "global")
    return zy(u, r, f), u;
  if (p === "parent") {
    let w = Uf(s, n, r.__useComponent);
    return w == null && (w = u), w;
  }
  if (p === "isolated") {
    if (s.mode !== "composition")
      throw Fn(Tn.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const w = s, S = qe({}, r), T = Uf(s, n);
    S.__root = T || u;
    const L = rl(S);
    return w.__composerExtend && (L[di] = w.__composerExtend(L)), sg() && ag(() => {
      const et = L[di];
      et && (et(), delete L[di]);
    }), L;
  }
  const b = s;
  let _ = b.__getInstance(n);
  if (_ == null) {
    const w = qe({}, r);
    "__i18n" in f && (w.__i18n = f.__i18n), u && (w.__root = u), _ = rl(w), b.__composerExtend && (_[di] = b.__composerExtend(_)), nv(b, n, _), b.__setInstance(n, _);
  }
  return _;
}
function Jy(r, n) {
  const s = ng(), u = s.run(() => rl(r));
  if (u == null)
    throw Fn(Tn.UNEXPECTED_ERROR);
  return [s, u];
}
function Qy(r) {
  const n = lg(r.isCE ? Xy : r.appContext.app.__VUE_I18N_SYMBOL__);
  if (!n)
    throw Fn(r.isCE ? Tn.NOT_INSTALLED_WITH_PROVIDE : Tn.UNEXPECTED_ERROR);
  return n;
}
function Zy(r, n) {
  return _l(r) ? "__i18n" in n ? "local" : "global" : r.useScope ? r.useScope : "local";
}
function tv(r) {
  return r.mode === "composition" ? r.global : r.global.__composer;
}
function Uf(r, n, s = !1) {
  let u = null;
  const f = n.root;
  let p = ev(n, s);
  for (; p != null; ) {
    const b = r;
    if (r.mode === "composition" && (u = b.__getInstance(p)), u != null || f === p)
      break;
    p = p.parent;
  }
  return u;
}
function ev(r, n = !1) {
  return r == null ? null : n && r.vnode.ctx || r.parent;
}
function nv(r, n, s) {
  Hi(() => {
  }, n), sl(() => {
    const u = s;
    r.__deleteInstance(n);
    const f = u[di];
    f && (f(), delete u[di]);
  }, n);
}
const rv = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], Bf = ["t", "rt", "d", "n", "tm", "te"];
function iv(r, n) {
  const s = /* @__PURE__ */ Object.create(null);
  return rv.forEach((f) => {
    const p = Object.getOwnPropertyDescriptor(n, f);
    if (!p)
      throw Fn(Tn.UNEXPECTED_ERROR);
    const b = rg(p.value) ? {
      get() {
        return p.value.value;
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      set(_) {
        p.value.value = _;
      }
    } : {
      get() {
        return p.get && p.get();
      }
    };
    Object.defineProperty(s, f, b);
  }), r.config.globalProperties.$i18n = s, Bf.forEach((f) => {
    const p = Object.getOwnPropertyDescriptor(n, f);
    if (!p || !p.value)
      throw Fn(Tn.UNEXPECTED_ERROR);
    Object.defineProperty(r.config.globalProperties, `$${f}`, p);
  }), () => {
    delete r.config.globalProperties.$i18n, Bf.forEach((f) => {
      delete r.config.globalProperties[`$${f}`];
    });
  };
}
const ov = /* @__PURE__ */ ol({
  /* eslint-disable */
  name: "i18n-d",
  props: qe({
    value: {
      type: [Number, Date],
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, Cl),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(r, n) {
    const s = r.i18n || kn({
      useScope: r.scope,
      __useComponent: !0
    });
    return ih(r, n, Gd, (...u) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      s[el](...u)
    ));
  }
}), jf = ov;
Dy();
my(X_);
gy(dy);
by(ny);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const r = Es();
  r.__INTLIFY__ = !0, G_(r.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
function sv(r) {
  return Gy({
    globalInjection: !0,
    locale: document.documentElement.lang,
    fallbackLocale: "en",
    messages: r,
    missingWarn: !1,
    fallbackWarn: !1
  });
}
const hs = sv(jb), $a = {
  Name: ""
};
class ps {
  constructor(n = {}) {
    Object.assign(this, $a), Object.assign(this, n);
  }
  // Get only the required properties
  getRequiredProperties() {
    const { name: n, description: s, category: u, subcategory: f } = this;
    return { name: n, description: s, category: u, subcategory: f };
  }
  // Get all custom/optional properties (everything except the required ones)
  getCustomProperties() {
    const n = {}, s = Object.keys($a);
    for (const [u, f] of Object.entries(this))
      s.includes(u) || (n[u] = f);
    return n;
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Item instance from API data
  static fromJSON(n) {
    return new ps(n);
  }
  // Clone the item with all its properties
  clone() {
    return new ps({ ...this });
  }
  // Check if all required properties are present and valid
  isValid() {
    return Object.keys($a).every(
      (n) => this[n] !== void 0 && this[n] !== null
    );
  }
  // Update properties while preserving existing ones
  update(n = []) {
    return Object.assign(this, Object.fromEntries(n)), this;
  }
}
const za = {
  Name: ""
};
class ms {
  constructor(n = {}) {
    Object.assign(this, za), Object.assign(this, n);
  }
  // Get only the required properties
  getRequiredProperties() {
    const { name: n, description: s, category: u, subcategory: f } = this;
    return { name: n, description: s, category: u, subcategory: f };
  }
  // Get all custom/optional properties (everything except the required ones)
  getCustomProperties() {
    const n = {}, s = Object.keys(za);
    for (const [u, f] of Object.entries(this))
      s.includes(u) || (n[u] = f);
    return n;
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Location instance from API data
  static fromJSON(n) {
    return new ms(n);
  }
  // Clone the item with all its properties
  clone() {
    return new ms({ ...this });
  }
  // Check if all required properties are present and valid
  isValid() {
    return Object.keys(za).every(
      (n) => this[n] !== void 0 && this[n] !== null
    );
  }
  // Update properties while preserving existing ones
  update(n = []) {
    return Object.assign(this, Object.fromEntries(n)), this;
  }
}
const av = {
  Name: ""
};
class gs {
  constructor(n = {}) {
    Object.assign(this, av), Ag(n) || Object.assign(this, n);
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Customer instance from API data
  static fromJSON(n) {
    return new gs(n);
  }
  // Clone the item with all its properties
  clone() {
    return new gs({ ...this });
  }
  // Update properties while preserving existing ones
  update(n = []) {
    return Object.assign(this, Object.fromEntries(n)), this;
  }
}
const Mn = {
  async getItemtree(r, n = null, s = null, u = null) {
    let f = "";
    return n && (f += "&item=" + window.admin_escape(n)), s && (f += "&location=" + window.admin_escape(s)), u && (f += "&customer=" + window.admin_escape(u)), ci.get("forecast/itemtree/?measure=" + r + f);
  },
  async getLocationtree(r, n = null, s = null, u = null) {
    let f = "";
    return n && (f += "&item=" + window.admin_escape(n)), s && (f += "&location=" + window.admin_escape(s)), u && (f += "&customer=" + window.admin_escape(u)), ci.get("forecast/locationtree/?measure=" + r + f);
  },
  async getCustomertree(r, n = null, s = null, u = null) {
    let f = "";
    return n && (f += "&item=" + window.admin_escape(n)), s && (f += "&location=" + window.admin_escape(s)), u && (f += "&customer=" + window.admin_escape(u)), ci.get("forecast/customertree/?measure=" + r + f);
  },
  async getForecastDetails(r, n = null, s = null, u = null) {
    let f = "";
    return n && (f += "&item=" + window.admin_escape(n)), s && (f += "&location=" + window.admin_escape(s)), u && (f += "&customer=" + window.admin_escape(u)), ci.get("forecast/detail/?measure=" + r + f);
  },
  async postForecastDetails(r) {
    return ci.wspost("forecast/detail/", r);
  },
  async savePreferences(r) {
    return ci.post("settings/", r);
  }
}, _e = hs.global.t, zn = dg("forecasts", {
  state: () => ({
    item: new ps(),
    location: new ms(),
    customer: new gs(),
    itemTree: {},
    locationTree: {},
    customerTree: {},
    treeBuckets: [],
    // bucket labels for selection cards
    treeExpansion: {
      item: { 0: /* @__PURE__ */ new Set() },
      location: { 0: /* @__PURE__ */ new Set() },
      customer: { 0: /* @__PURE__ */ new Set() }
    },
    currentSequence: null,
    currentMeasure: null,
    currentBucket: null,
    preselectedBucketIndexes: [],
    loading: !1,
    error: {
      title: "",
      showError: !1,
      message: "",
      details: "",
      type: "error"
    },
    dataRowHeight: null,
    showTab: "forecast",
    bucketChanges: {},
    // buckets changed in the UI
    history: [],
    comments: [],
    commentType: "",
    newComment: "",
    hasChanges: !1,
    horizon: "month",
    buckets: [],
    // buckets arriving from backend
    horizonbuckets: "month",
    forecastAttributes: {
      oldForecastmethod: "aggregated",
      forecastmethod: "",
      forecast_out_method: "",
      forecast_out_smape: 0
    },
    currency: [],
    editForm: {
      selectedMeasure: null,
      startDate: "",
      // new Date().toISOString().split('T')[0], // Format as YYYY-MM-DD for date input
      endDate: "",
      // new Date().toISOString().split('T')[0], // Format as YYYY-MM-DD for date input
      mode: "set",
      // 'set', 'increase', or 'increasePercent'
      setTo: 0,
      increaseBy: 0,
      increaseByPercent: 0
    },
    tableRows: [],
    showDescription: !1,
    isItemFilteredUrlLeaf: !1
  }),
  getters: {
    measures: () => window.measures,
    bucketsperyear(r) {
      switch (window.bucketsperyear[0].bucketcount) {
        case 12:
          r.horizonbuckets = "month";
          break;
        case 4:
          r.horizonbuckets = "quarter";
          break;
        case 1:
          r.horizonbuckets = "year";
          break;
        case "default":
          r.horizonbuckets = "week";
          break;
      }
    },
    preferences(r) {
      const n = [
        "orderstotal3ago",
        "orderstotal2ago",
        "orderstotal1ago",
        "ordersadjustment1ago",
        "orderstotal",
        "ordersadjustment",
        "forecastbaseline",
        "forecastoverride",
        "ordersplanned",
        "forecastplanned",
        "forecasttotal"
      ];
      return r.tableRows = window.preferences.rows === void 0 ? n : window.preferences.rows, r.showDescription = window.preferences.showdescription === void 0 ? !1 : window.preferences.showdescription, window.location.pathname.split("/editor/")[1] !== "" && (r.currentSequence = "ILC"), window.preferences;
    },
    currentBucketName: () => window.currentbucket
  },
  actions: {
    createFilteredRoot(r) {
      const n = {
        item: r,
        description: null,
        values: [],
        lvl: 0,
        children: !1,
        visible: !0,
        expanded: 0
      };
      return We(this.itemTree).length > 0 ? (n.values = [
        {
          bucketname: this.treeBuckets[0],
          value: We(this.itemTree).map((s) => s.values[0].value).reduce((s, u) => u = s + u)
        },
        {
          bucketname: this.treeBuckets[1],
          value: We(this.itemTree).map((s) => s.values[1].value).reduce((s, u) => u = s + u)
        },
        {
          bucketname: this.treeBuckets[2],
          value: We(this.itemTree).map((s) => s.values[2].value).reduce((s, u) => u = s + u)
        }
      ], n.children = !0) : We(this.locationTree).length > 0 ? n.values = We(this.locationTree)[0].values : We(this.customerTree).length > 0 && (n.values = We(this.customerTree)[0].values), n;
    },
    // fetch trees and forecast details in parallel
    async loadForecasts(r = null, n = null, s = null) {
      this.loading = !0, this.error = null;
      try {
        const [u, f, p, b] = await Promise.all([
          Mn.getItemtree(
            this.currentMeasure,
            r,
            n,
            s
          ),
          Mn.getLocationtree(
            this.currentMeasure,
            r,
            n,
            s
          ),
          Mn.getCustomertree(
            this.currentMeasure,
            r,
            n,
            s
          ),
          Mn.getForecastDetails(
            this.currentMeasure,
            r,
            n,
            s
          )
        ]);
        return this.processItemTree(u), this.processLocationTree(f), this.processCustomerTree(p), this.processForecastDetails(b), { itemResult: u, locationResult: f, customerResult: p, detailsResult: b };
      } catch (u) {
        throw console.error("Batch API Error:", u), this.setError({
          title: _e("Error"),
          message: _e("Unable to fetch forecast data"),
          details: u.message,
          type: "error"
        }), u;
      } finally {
        this.loading = !1;
      }
    },
    // Extract processing logic for item tree
    processItemTree(r) {
      const { loading: n, backendError: s, responseData: u } = r;
      if (this.loading = n, s)
        throw this.setError({
          title: _e("Error"),
          message: _e("API Error"),
          details: "",
          type: "error"
        }), new Error(s.value.message || _e("API Error"));
      if (u.value) {
        const f = We(u.value);
        if (f.length === 0) {
          this.itemTree = f;
          return;
        }
        this.treeBuckets = f[0].values.map((p) => p.bucketname), f[0].lvl === 0 && (this.item.Name = f[0].item, f[0].children && (this.treeExpansion.item[0].add(f[0].item), f[0].expanded = 1)), this.itemTree = f;
      }
    },
    // Extract processing logic for location tree
    processLocationTree(r) {
      const { loading: n, backendError: s, responseData: u } = r;
      if (this.loading = n, s)
        throw this.setError({
          title: _e("Error"),
          message: _e("API Error"),
          details: "",
          type: "error"
        }), new Error(s.value.message || _e("API Error"));
      if (u.value) {
        const f = We(u.value);
        f.length > 0 && (this.treeBuckets = f[0].values.map((p) => p.bucketname)), f[0] && f[0].lvl === 0 && (this.location.Name = f[0].location, f[0].children && (this.treeExpansion.location[0].add(f[0].location), f[0].expanded = 1)), this.locationTree = f;
      }
    },
    // Extract processing logic for customer tree
    processCustomerTree(r) {
      const { loading: n, backendError: s, responseData: u } = r;
      if (this.loading = n, s)
        throw this.setError({
          title: _e("Error"),
          message: _e("API Error"),
          details: "",
          type: "error"
        }), new Error(s.value.message || _e("API Error"));
      if (u.value) {
        const f = We(u.value);
        f.length > 0 && (this.treeBuckets = f[0].values.map((p) => p.bucketname)), f[0] && f[0].lvl === 0 && (this.customer.Name = f[0].customer, f[0].children && (this.treeExpansion.customer[0].add(f[0].customer), f[0].expanded = 1)), this.customerTree = f;
      }
    },
    // Extract processing logic for forecast details
    processForecastDetails(r) {
      const { loading: n, backendError: s, responseData: u } = r;
      this.loading = n;
      const f = hs.global.t;
      if (s)
        throw this.setError({
          title: f("Error"),
          message: f("API Error"),
          details: "",
          type: "error"
        }), new Error(s.value.message || f("API Error"));
      if (u.value) {
        const p = We(u.value);
        if (this.item.update(p.attributes.item), this.itemTree[0] && this.itemTree[0].item === this.item.Name) {
          const b = p.attributes.item.find(
            (_) => [f("Description").toLowerCase(), "description"].includes(
              _[0].toLowerCase()
            )
          );
          b && (this.itemTree[0].description = b[1]);
        }
        this.location.update(p.attributes.location), this.customer.update(p.attributes.customer), this.comments = p.comments, this.buckets = p.forecast, this.forecastAttributes.forecastmethod = p.attributes.forecast.forecastmethod, this.forecastAttributes.oldForecastmethod = p.attributes.forecast.forecastmethod, this.forecastAttributes.forecast_out_method = p.attributes.forecast.forecast_out_method, this.forecastAttributes.forecast_out_smape = p.attributes.forecast.forecast_out_smape, this.currency.length = 0, this.currency.push(...p.attributes.currency);
      }
    },
    /*
     * Reload the trees and the details for the current measure and sequence.
     *
     * A failure is already reported in the error dialog by loadForecasts().
     * It is swallowed here so that the callers (a computed getter, a click
     * handler) never end up with an unhandled promise rejection.
     */
    async reloadForecasts() {
      try {
        const r = window.location.pathname.split("/editor/")[1];
        if (r !== "") {
          const n = decodeURIComponent(
            window.admin_unescape(r.replace(/\/$/, ""))
          );
          await this.loadForecasts(n, null, null), this.itemTree.unshift(this.createFilteredRoot(n)), this.itemTree[0].expanded = 1;
        } else
          await this.loadForecasts(), this.itemTree[0].expanded = 1, this.locationTree[0].expanded = 1, this.customerTree[0].expanded = 1;
        return !0;
      } catch {
        return !1;
      }
    },
    async setCurrentMeasure(r, n = !0) {
      this.currentMeasure !== r && (this.currentMeasure = r, this.currentSequence !== null && await this.reloadForecasts() && n && await this.savePreferences());
    },
    async setCurrentSequence(r, n = !0) {
      this.currentSequence !== r && (this.currentSequence = r, this.currentMeasure !== null && await this.reloadForecasts() && n && await this.savePreferences());
    },
    setCurrentHeight(r) {
      this.dataRowHeight = r, this.preferences.height = r;
    },
    async setItemLocationCustomer(r, n, s, u, f = !1) {
      let p = [];
      const b = n.Name;
      this[r].Name = b, this[r].Description = n.Description;
      const _ = this.currentSequence.split("").map((L) => L === "I" ? "item" : L === "L" ? "location" : "customer");
      let w = !1;
      const S = { item: null, location: null, customer: null }, T = { item: null, location: null, customer: null };
      for (let L of _) {
        if (w) {
          const M = _.slice(_.indexOf(L));
          if (M.length > 0) {
            const et = M.map((W) => {
              switch (W) {
                case "item":
                  return Mn.getItemtree(
                    this.currentMeasure,
                    S.item,
                    S.location,
                    S.customer
                  );
                case "location":
                  return Mn.getLocationtree(
                    this.currentMeasure,
                    S.item,
                    S.location,
                    S.customer
                  );
                case "customer":
                  return Mn.getCustomertree(
                    this.currentMeasure,
                    S.item,
                    S.location,
                    S.customer
                  );
              }
            }), ot = await Promise.all(et);
            for (let W = 0; W < M.length; W++) {
              const it = M[W];
              it === "item" ? this.processItemTree(ot[W]) : it === "location" ? this.processLocationTree(ot[W]) : it === "customer" && this.processCustomerTree(ot[W]);
            }
            w = !1;
          }
        }
        S[L] = this[L].Name, L === r ? (w = !0, T[L] = b) : T[L] = this[L].Name;
      }
      if (!f) {
        this.treeExpansion[r][u].delete(b), await this.getForecastDetails(
          T.item,
          T.location,
          T.customer
        );
        return;
      }
      if (s) {
        let L = 0;
        switch (r) {
          case "item": {
            L = this.itemTree.findIndex((M) => M.item === b) + 1, p = await this.getItemtree(
              T.item,
              T.location,
              T.customer
            ), this.itemTree.splice(L, 0, ...p), Object.prototype.hasOwnProperty.call(
              this.treeExpansion.item,
              u
            ) || (this.treeExpansion.item[u] = /* @__PURE__ */ new Set()), this.treeExpansion.item[u].add(b);
            break;
          }
          case "location":
            L = this.locationTree.findIndex((M) => M.location === b) + 1, p = await this.getLocationtree(
              T.item,
              T.location,
              T.customer
            ), this.locationTree.splice(L, 0, ...p), Object.prototype.hasOwnProperty.call(
              this.treeExpansion.location,
              u
            ) || (this.treeExpansion.location[u] = /* @__PURE__ */ new Set()), this.treeExpansion.location[u].add(b);
            break;
          case "customer":
            L = this.customerTree.findIndex((M) => M.customer === b) + 1, p = await this.getCustomertree(
              T.item,
              T.location,
              T.customer
            ), this.customerTree.splice(L, 0, ...p), Object.prototype.hasOwnProperty.call(
              this.treeExpansion.customer,
              u
            ) || (this.treeExpansion.customer[u] = /* @__PURE__ */ new Set()), this.treeExpansion.customer[u].add(b);
            break;
        }
      }
      await this.getForecastDetails(
        T.item,
        T.location,
        T.customer
      ), await this.savePreferences();
    },
    async getItemtree(r = null, n = null, s = null) {
      this.loading = !0, this.error = null;
      try {
        const u = await Mn.getItemtree(
          this.currentMeasure,
          r,
          n,
          s
        ), { loading: f, backendError: p, responseData: b } = u;
        if (this.loading = f, p)
          throw this.setError({
            title: _e("Error"),
            message: _e("API Error"),
            details: "",
            type: "error"
          }), new Error(p.value.message || _e("API Error"));
        if (b.value) {
          const _ = We(b.value);
          return _.length === 0 || (this.treeBuckets = _[0].values.map((w) => w.bucketname), _[0].lvl === 0 && (this.item.Name = _[0].item, _[0].children && (this.treeExpansion.item[0].add(_[0].item), _[0].expanded = 1))), _;
        } else
          return console.warn("⚠️ No data received from API"), {};
      } catch (u) {
        throw console.error("API Error:", u), this.error = u.message, u;
      } finally {
        this.loading = !1;
      }
    },
    async getLocationtree(r = null, n = null, s = null) {
      this.error = null;
      try {
        const u = await Mn.getLocationtree(
          this.currentMeasure,
          r,
          n,
          s
        ), { loading: f, backendError: p, responseData: b } = u;
        if (this.loading = f, p)
          throw this.setError({
            title: _e("Error"),
            message: _e("API Error"),
            details: "",
            type: "error"
          }), new Error(p.value.message || _e("API Error"));
        if (b.value) {
          const _ = We(b.value);
          return _.length > 0 && (this.treeBuckets = _[0].values.map((w) => w.bucketname)), _[0].lvl === 0 && (this.location.Name = _[0].location, _[0].children && (this.treeExpansion.location[0].add(_[0].location), _[0].expanded = 1)), _;
        } else
          return console.warn("⚠️ No data received from API"), this.setError({
            title: _e("warning"),
            error: null,
            message: _e("⚠️ No data received from API"),
            details: "",
            type: "error"
          }), {};
      } catch (u) {
        throw console.error("API Error:", u), this.error = u.message, u;
      } finally {
        this.loading = !1;
      }
    },
    async getCustomertree(r = null, n = null, s = null) {
      this.error = null;
      try {
        const u = await Mn.getCustomertree(
          this.currentMeasure,
          r,
          n,
          s
        ), { loading: f, backendError: p, responseData: b } = u;
        if (this.loading = f, p)
          throw this.setError({
            title: _e("Error"),
            message: _e("API Error"),
            details: "",
            type: "error"
          }), new Error(p.value.message || _e("API Error"));
        if (b.value) {
          const _ = We(b.value);
          return _.length > 0 && (this.treeBuckets = _[0].values.map((w) => w.bucketname)), _[0].lvl === 0 && (this.customer.Name = _[0].customer, _[0].children && (this.treeExpansion.customer[0].add(_[0].customer), _[0].expanded = 1)), _;
        } else
          return console.warn("⚠️ No data received from API"), {};
      } catch (u) {
        throw console.error("API Error:", u), this.error = u.message, u;
      } finally {
        this.loading = !1;
      }
    },
    async getForecastDetails(r = null, n = null, s = null) {
      this.error = null;
      const u = hs.global.t;
      try {
        const f = await Mn.getForecastDetails(
          this.currentMeasure,
          r,
          n,
          s
        ), { loading: p, backendError: b, responseData: _ } = f;
        if (this.loading = p, b)
          throw this.setError({
            title: u("Error"),
            message: u("API Error"),
            details: "",
            type: "error"
          }), new Error(b.value.message || u("API Error"));
        if (_.value) {
          const w = We(_.value);
          if (this.item.update(w.attributes.item), this.itemTree[0].item === this.item.Name) {
            const S = w.attributes.item.find(
              (T) => [u("Description").toLowerCase(), "description"].includes(
                T[0].toLowerCase()
              )
            );
            S && (this.itemTree[0].description = S[1]);
          }
          return this.location.update(w.attributes.location), this.customer.update(w.attributes.customer), this.comments = w.comments, this.buckets = w.forecast, this.forecastAttributes.forecastmethod = w.attributes.forecast.forecastmethod, this.forecastAttributes.oldForecastmethod = w.attributes.forecast.forecastmethod, this.forecastAttributes.forecast_out_method = w.attributes.forecast.forecast_out_method, this.forecastAttributes.forecast_out_smape = w.attributes.forecast.forecast_out_smape, this.currency.length = 0, this.currency.push(...w.attributes.currency), w;
        } else
          return console.warn("⚠️ No data received from API"), {};
      } catch (f) {
        throw console.error("API Error:", f), this.error = f.message, f;
      } finally {
        this.loading = !1;
      }
    },
    async setForecastMethod(r) {
      r !== this.forecastAttributes.oldForecastmethod && (this.hasChanges = !0, this.forecastAttributes.forecastmethod = r);
    },
    setCommentType(r) {
      this.commentType = r;
    },
    updateCommentContent(r) {
      this.newComment = r, this.hasChanges = !0;
    },
    async undo() {
      this.newComment = "", this.commentType = "", this.forecastAttributes.forecastmethod = this.forecastAttributes.oldForecastmethod, this.editForm = {
        selectedMeasure: this.editForm.selectedMeasure,
        startDate: "",
        endDate: "",
        mode: "set",
        setTo: 0,
        increaseBy: 0,
        increaseByPercent: 0
      }, this.hasChanges = !1, this.bucketChanges = {}, await this.getForecastDetails(
        this.item.Name,
        this.location.Name,
        this.customer.Name
      );
    },
    getBucketIndexesFromFormDates() {
      let r = [];
      for (const n in this.buckets) {
        const s = /* @__PURE__ */ new Date(
          this.buckets[n].startdate.replace(" ", "T") + "Z"
        ), u = /* @__PURE__ */ new Date(
          this.buckets[n].enddate.replace(" ", "T") + "Z"
        ), f = new Date(this.editForm.startDate), p = new Date(this.editForm.endDate);
        if (s.getTime() < p.getTime() && u.getTime() > f.getTime() && r.push(parseInt(n)), s > p) break;
      }
      return r;
    },
    setPreselectedBucketIndexes() {
      this.preselectedBucketIndexes.length = 0, this.preselectedBucketIndexes.push(
        ...this.getBucketIndexesFromFormDates()
      );
    },
    getBucketIndexFromName(r) {
      return r ? this.buckets.findIndex((n) => n.bucket === r) : 0;
    },
    getBucket(r, n) {
      if (!this.buckets[r]) return;
      const s = this.buckets[r], u = new Date(s.startdate), f = new Date(s.enddate), p = new Date(
        Math.round(
          u.getTime() + (f.getTime() - u.getTime()) / 2
        ) - 365 * 24 * 3600 * 1e3 * n
      );
      for (const [b, _] of this.buckets.entries()) {
        const w = new Date(_.startdate), S = new Date(_.enddate);
        if (p >= w && p < S)
          return b;
      }
    },
    getBaseMeasureName(r) {
      return r.replace(/[123]ago$/, "");
    },
    setEditFormValues(r, n) {
      switch (r) {
        case "selectedMeasure":
          this.editForm.selectedMeasure = n;
          break;
        case "startDate":
          this.editForm.startDate = n;
          break;
        case "endDate":
          this.editForm.endDate = n;
          break;
        case "setTo":
          this.editForm.setTo = n;
          break;
        case "mode":
          this.editForm.mode = n;
          break;
        case "increaseBy":
          this.editForm.increaseBy = n;
          break;
        case "increaseByPercent":
          this.editForm.increaseByPercent = n;
          break;
      }
    },
    logChange: function(r, n, s) {
      if (this.buckets[r][n] = s, r in this.bucketChanges ? this.bucketChanges[r][n] = s : this.bucketChanges[r] = {
        bucket: this.buckets[r].bucket,
        [n]: s
      }, n.endsWith("1ago")) {
        const u = this.getBucket(r, 1);
        if (u >= 0 && this.buckets[u]) {
          const f = this.getBaseMeasureName(n);
          u in this.bucketChanges ? this.bucketChanges[u][f] = s : this.bucketChanges[u] = {
            bucket: this.buckets[u].bucket,
            [f]: s
          };
        }
      } else if (n.endsWith("2ago")) {
        const u = this.getBucket(r, 2);
        if (u >= 0 && this.buckets[u]) {
          const f = this.getBaseMeasureName(n);
          u in this.bucketChanges ? this.bucketChanges[u][f] = s : this.bucketChanges[u] = {
            bucket: this.buckets[u].bucket,
            [f]: s
          };
        }
      } else if (n.endsWith("3ago")) {
        const u = this.getBucket(r, 3);
        if (u >= 0 && this.buckets[u]) {
          const f = this.getBaseMeasureName(n);
          u in this.bucketChanges ? this.bucketChanges[u][f] = s : this.bucketChanges[u] = {
            bucket: this.buckets[u].bucket,
            [f]: s
          };
        }
      }
    },
    applyForecastChanges: function() {
      const r = this.editForm.selectedMeasure.name, n = r === "forecastoverride" ? "forecasttotal" : r, s = this.editForm.selectedMeasure.discrete;
      for (const u of this.getBucketIndexesFromFormDates()) {
        switch (this.editForm.mode) {
          case "set":
            this.logChange(
              u,
              r,
              s ? Math.round(this.editForm.setTo) : this.editForm.setTo
            );
            break;
          case "increase": {
            this.logChange(
              u,
              n,
              s ? Math.round(
                parseInt(this.buckets[u][n]) + this.editForm.increaseBy
              ) : parseFloat(this.buckets[u][n]) + this.editForm.increaseBy
            ), r === "forecastoverride" && this.logChange(
              u,
              "forecastoverride",
              this.buckets[u][n]
            );
            break;
          }
          case "increasePercent": {
            const f = 1 + this.editForm.increaseByPercent / 100;
            this.logChange(
              u,
              n,
              s ? Math.round(this.buckets[u][n] * f) : this.buckets[u][n] * f
            ), r === "forecastoverride" && this.logChange(
              u,
              "forecastoverride",
              this.buckets[u][n]
            );
            break;
          }
          default:
            return;
        }
        r === "forecastoverride" && (this.buckets[u].forecasttotal = this.buckets[u].forecastoverride !== -1 && this.buckets[u].forecastoverride != null && this.buckets[u].forecastoverride != "" ? this.buckets[u].forecastoverride : this.buckets[u].forecastbaseline), this.hasChanges = !0;
      }
    },
    async saveForecastChanges(r = !1) {
      var u, f;
      this.loading = !0, this.clearError();
      let n = Object.values(We(this.bucketChanges));
      n.forEach((p) => {
        Object.keys(p).forEach((b) => {
          Object.hasOwn(window.measures, b) && (p[b] === "" || p[b] == null) && (p[b] = window.measures[b].defaultvalue);
        });
      });
      let s = {
        item: this.item.Name,
        location: this.location.Name,
        customer: this.customer.Name,
        units: this.currentMeasure,
        horizon: this.horizon,
        buckets: n,
        horizonbuckets: this.horizonbuckets,
        forecastmethod: this.forecastAttributes.forecastmethod,
        recalculate: r
      };
      this.newComment != "" && (s.comment = this.newComment, s.commenttype = this.commentType);
      for (const p in s.buckets)
        for (const b of Object.keys(s.buckets[p]))
          b != "bucket" && ((b.endsWith("1ago") || b.endsWith("2ago") || b.endsWith("3ago")) && delete s.buckets[p][b], window.measures[b].editable != null && window.measures[b].editable === !1 && delete s.buckets[p][b]);
      s.buckets = s.buckets.filter(
        (p) => Object.keys(p).length > 1
      );
      try {
        const p = await Mn.postForecastDetails(s), { loading: b, backendError: _, responseData: w } = p;
        if (this.loading = b, _)
          throw this.setError({
            title: _e("API Error"),
            message: _e("Error in forecast changes"),
            details: "",
            type: "error"
          }), new Error(
            _.value.message || "API Error in forecast changes"
          );
        w.value ? await this.undo() : console.warn("Forecast changes not saved");
      } catch (p) {
        this.setError({
          title: _e("Error"),
          message: _e("Unable to apply forecast changes"),
          details: ((f = (u = p.response) == null ? void 0 : u.data) == null ? void 0 : f.message) || p.message,
          type: "error"
        });
      } finally {
        this.loading = !1;
      }
    },
    async savePreferences() {
      var r, n;
      this.loading = !0, this.error = null, this.preferences.sequence = this.currentSequence, this.preferences.measure = this.currentMeasure, this.preferences.showdescription = this.showDescription, this.preferences.rows = this.tableRows, this.dataRowHeight !== null && (this.preferences.height = this.dataRowHeight);
      try {
        const s = await Mn.savePreferences({
          "freppledb.forecast.planning": this.preferences
        }), { loading: u, backendError: f, responseData: p } = s;
        if (this.loading = u, f)
          throw new Error(f.value.message || _e("API Error"));
        p.value || console.warn("Preferences not saved");
      } catch (s) {
        this.setError({
          title: _e("Error"),
          message: _e("Unable to save preferences"),
          details: ((n = (r = s.response) == null ? void 0 : r.data) == null ? void 0 : n.message) || s.message,
          type: "error"
        });
      } finally {
        this.loading = !1;
      }
    },
    setShowTab(r) {
      this.showTab = r;
    },
    setError(r) {
      this.error && this.error.showError && this.error.message === (r.message || "An error occurred") && this.error.title === (r.title || "Error") || (this.error = {
        showError: !0,
        title: r.title || "Error",
        message: r.message || "An error occurred",
        details: r.details || "",
        type: r.type || "error"
      });
    },
    clearError() {
      this.error = {
        showError: !1,
        message: "",
        details: "",
        type: "error",
        title: ""
      };
    }
  }
}), lv = ["id"], uv = { class: "card-header" }, cv = {
  class: "card-title text-capitalize mb-0",
  translate: ""
}, fv = {
  class: "card-body ps-0 pe-0 pt-2 pb-2 scrollbar",
  style: { overflow: "auto" }
}, dv = { class: "" }, hv = ["id"], pv = { class: "d-flex w-100" }, mv = { class: "w-100 d-flex justify-content-end text-start" }, gv = ["onClick"], bv = {
  key: 0,
  class: "ms-auto d-flex justify-content-end text-start"
}, _v = {
  __name: "ForecastSelectionCard",
  props: {
    panelid: {
      type: String,
      default: null
    }
  },
  setup(r) {
    const { t: n } = kn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = zn(), u = r, f = Ae(
      () => u.panelid === "I" ? s.itemTree : u.panelid === "L" ? s.locationTree : s.customerTree
    ), p = u.panelid === "I" ? "item" : u.panelid === "L" ? "location" : "customer", b = Ae(() => s.dataRowHeight || 240);
    function _(S, T) {
      s.setItemLocationCustomer(
        S,
        {
          Name: f.value[T][S],
          Description: f.value[T].description
        },
        f.value[T].children,
        f.value[T].lvl,
        f.value[T].expanded === 0
      ), f.value[T].children && w(T);
    }
    function w(S) {
      f.value[S].expanded = f.value[S].expanded === 1 ? 0 : 1;
      const T = f.value[S].expanded === 1;
      let L = 0;
      for (let M = S + 1; M < f.value.length && !(f.value[M].lvl < f.value[S].lvl + 1); M++)
        f.value[M].lvl > f.value[S].lvl + 1 && T || (T ? f.value[M].visible = T : L++);
      L > 0 && f.value.splice(S + 1, L);
    }
    return (S, T) => {
      const L = Vi("tooltip");
      return gt(), wt("div", {
        class: "card",
        style: $i([{ height: b.value - 31 + "px" }, { "min-height": "100px", "max-height": "50vh" }]),
        id: U(p) + "panel"
      }, [
        z("div", uv, [
          z("h5", cv, [
            z("span", null, vt(U(n)(U(p))), 1)
          ])
        ]),
        z("div", fv, [
          z("div", dv, [
            z("div", {
              id: U(p) + "table"
            }, [
              z("div", pv, [
                z("div", mv, [
                  (gt(!0), wt(Le, null, bn(U(s).treeBuckets, (M) => (gt(), wt("span", {
                    key: M,
                    class: "numbervalues"
                  }, [
                    z("strong", null, [
                      z("small", null, vt(M), 1)
                    ])
                  ]))), 128))
                ])
              ]),
              (gt(!0), wt(Le, null, bn(f.value, (M, et) => (gt(), wt("div", {
                key: M[U(p)],
                class: Ze([M[U(p)] === U(s)[U(p)].Name ? "bg-light" : "", "d-flex evtitemrow"]),
                onClick: (ot) => _(U(p), et)
              }, [
                En((gt(), wt("div", {
                  class: "overflow-hidden text-nowrap me-3",
                  style: $i("padding-left: " + M.lvl * 13 + "px")
                }, [
                  T[0] || (T[0] = Ce("  ", -1)),
                  M.children && M.visible ? (gt(), wt("span", {
                    key: 0,
                    class: Ze(["fa", M.expanded === 1 ? "fa-caret-down" : "fa-caret-right"])
                  }, null, 2)) : Gt("", !0),
                  Ce(" " + vt(M.visible ? M[U(p)] : "") + " ", 1),
                  U(s).showDescription && M.description ? (gt(), wt(Le, { key: 1 }, [
                    Ce("  - " + vt(M.description), 1)
                  ], 64)) : Gt("", !0)
                ], 4)), [
                  [L, M.description]
                ]),
                M.visible ? (gt(), wt("div", bv, [
                  (gt(!0), wt(Le, null, bn(M.values, (ot) => (gt(), wt("span", {
                    key: ot.bucketname,
                    class: "numbervalues"
                  }, vt(ot.value), 1))), 128))
                ])) : Gt("", !0)
              ], 10, gv))), 128))
            ], 8, hv)
          ])
        ])
      ], 12, lv);
    };
  }
}, yv = {
  __name: "CustomizeGrid",
  props: {
    show: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["close"],
  setup(r, { expose: n, emit: s }) {
    const { t: u } = kn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), f = zn(), p = r, b = s, _ = Ae(() => Object.values(f.measures).filter(
      (at) => !f.tableRows.includes(at.name)
    ).sort((at, F) => at.label.localeCompare(F.label))), w = Ae(() => f.tableRows.map((J) => {
      var at;
      return {
        name: J,
        label: ((at = f.measures[J]) == null ? void 0 : at.label) || J
      };
    })), S = () => {
      const J = document.getElementById("popup");
      J && (J.innerHTML = et(), window.showModal("popup"), os(() => {
        ot(), W();
      }));
    }, T = () => {
      window.hideModal("popup"), b("close");
    };
    let L = null, M = null;
    const et = () => `
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">${u("Customize")}</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" id="customize-close"></button>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-6">
              <div class="card">
                <div class="card-header">${u("Available Cross")}</div>
                <div class="card-body">
                  <ul id="available-measures" class="list-group" style="height: 160px; overflow-y: scroll; border: 0px;">
                    ${_.value.map(
      (J) => `<li class="list-group-item" style="cursor: move; border: 0px;" data-value="${J.name}">${J.label}</li>`
    ).join("")}
                  </ul>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div class="card">
                <div class="card-header">${u("Selected Cross")}</div>
                <div class="card-body">
                  <ul id="selected-measures" class="list-group" style="height: 160px; overflow-y: scroll;; border: 0px;">
                    ${w.value.map(
      (J) => `<li class="list-group-item" style="cursor: move;; border: 0px;" data-value="${J.name}">${J.label}</li>`
    ).join("")}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div class="row mt-3">
            <div class="col-12">
              <input class="form-check-input" type="checkbox" id="showdescription" ${f.showDescription ? "checked" : ""}>
              <label for="showdescription">&nbsp;&nbsp;${u("Show descriptions")}</label>
            </div>
          </div>
        </div>
        <div class="modal-footer justify-content-between">
          <input type="submit" id="cancelCustbutton" role="button" class="btn btn-gray" value="${u("Cancel")}">
          <input type="submit" id="resetCustbutton" role="button" class="btn btn-primary" value="${u("Reset")}">
          <input type="submit" id="okCustbutton" role="button" class="btn btn-primary" value="${u("OK")}">
        </div>
      </div>
    </div>
  `, ot = () => {
      const J = document.getElementById("selected-measures"), at = document.getElementById("available-measures");
      J && at && window.Sortable && (L && L.destroy(), M && M.destroy(), L = window.Sortable.create(J, {
        group: {
          name: "measures",
          put: ["available-measures"]
        },
        animation: 100,
        onAdd: () => it(),
        onSort: () => it()
      }), M = window.Sortable.create(at, {
        group: {
          name: "available-measures",
          put: ["measures"]
        },
        animation: 100,
        onAdd: () => it()
      }));
    }, W = () => {
      const J = document.getElementById("customize-close");
      J && J.addEventListener("click", T);
      const at = document.getElementById("cancelCustbutton");
      at && at.addEventListener("click", T);
      const F = document.getElementById("resetCustbutton");
      F && F.addEventListener("click", D);
      const Z = document.getElementById("okCustbutton");
      Z && Z.addEventListener("click", nt);
      const dt = document.getElementById("showdescription");
      dt && dt.addEventListener("change", I);
    }, it = () => {
      const J = document.getElementById("selected-measures");
      if (J) {
        const at = [];
        J.querySelectorAll("li").forEach((F) => {
          const Z = F.getAttribute("data-value");
          Z && at.push(Z);
        }), f.tableRows = at;
      }
    }, I = (J) => {
      f.showDescription = J.target.checked, f.preferences.showdescription = J.target.checked;
    }, D = () => {
      const J = [];
      Object.keys(f.measures).forEach((at) => {
        const F = f.measures[at];
        F.initially_hidden !== !0 && (F.mode_future !== "hidden" || F.mode_past !== "hidden") && J.push(at);
      }), f.tableRows = J, f.showDescription = event.target.checked, G(() => {
        window.location.reload();
      });
    }, nt = () => {
      it(), G(() => {
        window.location.reload();
      });
    }, G = (J) => {
      f.savePreferences().then(() => {
        T(), J && J();
      }).catch(() => {
        T(), J && J();
      });
    };
    return zr(
      () => p.show,
      (J) => {
        J && S();
      }
    ), al(() => {
      L && L.destroy(), M && M.destroy();
    }), n({
      showModal: S
    }), () => {
    };
  }
}, vv = { class: "row mb-1" }, wv = { class: "col-auto" }, Ev = { class: "dropdown d-inline w-auto" }, Sv = { class: "d-inline-block" }, kv = {
  id: "selectseq",
  class: "form-control d-inline w-auto dropdown-toggle text-capitalize",
  name: "sequence",
  type: "button",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, xv = { class: "dropdown-menu" }, Cv = { key: 0 }, Mv = { key: 1 }, Av = { key: 2 }, Tv = { key: 3 }, Rv = { key: 4 }, Nv = { key: 5 }, Ov = { key: 6 }, Lv = { key: 7 }, Iv = { key: 8 }, Pv = { key: 9 }, Dv = { class: "dropdown d-inline w-auto" }, Fv = { class: "d-inline-block" }, $v = ["value"], zv = { class: "dropdown-menu" }, Uv = ["onClick"], Bv = {
  id: "toolicons",
  class: "col-auto ms-auto hor-align-right ver-align-middle"
}, jv = {
  class: "d-inline-block",
  "data-bs-placement": "top"
}, qv = {
  class: "dropdown-menu dropdown-menu-end",
  id: "favoritelist"
}, Hv = ["onClick"], Vv = { style: { float: "right" } }, Wv = ["onClick"], Yv = { class: "dropdown-item d-flex" }, Kv = { class: "row" }, Xv = {
  __name: "ForecastSelection",
  setup(r) {
    var at;
    const { t: n } = kn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = zn(), u = { I: "item", L: "location", C: "customer" }, f = { I: n("item"), L: n("location"), C: n("customer") }, p = Be(null), b = Be(null), _ = Be(!1), w = Be(null), S = Ae(() => s.currentMeasure === null ? (s.setCurrentMeasure(s.preferences.measure || "nodata", !1), s.preferences.measure || "nodata") : s.currentMeasure), T = Ae(() => s.currentSequence === null ? (s.setCurrentSequence(s.preferences.sequence || "ILC", !1), s.preferences.sequence || "ILC") : s.currentSequence), L = Be(
      Object.keys(((at = s.preferences) == null ? void 0 : at.favorites) ?? {}) || []
    ), M = Ae(() => s.dataRowHeight === null ? (s.setCurrentHeight(s.preferences.height || 240), s.preferences.height || 240) : s.dataRowHeight), et = Ae(() => Object.values(s.measures).sort((F, Z) => F.label.localeCompare(Z.label))), ot = window.location.pathname.split("/editor/")[1] === "", W = () => window.grid.showBucket(), it = () => {
      typeof window.url_prefix < "u" && (window.url = window.url_prefix + "/forecast/"), window.import_show("", void 0, !0);
    }, I = (F) => {
      F.preventDefault(), w.value && w.value.showModal();
    }, D = () => {
      "favorites" in s.preferences || (s.preferences.favorites = {});
      const F = document.querySelector("#favoritename").value;
      F !== "" && (s.preferences.favorites[F] = {
        measure: s.currentMeasure,
        sequence: s.currentSequence,
        rows: We(s.tableRows)
      }, s.savePreferences(), L.value.includes(F) || L.value.push(F));
    }, nt = (F) => {
      if (!(F in s.preferences.favorites)) return;
      const Z = s.preferences.favorites[F].measure, dt = s.preferences.favorites[F].sequence, ct = s.preferences.favorites[F].rows;
      s.setCurrentMeasure(Z), s.setCurrentSequence(dt), s.tableRows = ct;
    }, G = (F) => {
      delete s.preferences.favorites[F], s.savePreferences(), L.value = L.value.filter((Z) => Z !== F);
    }, J = (F) => {
      if (!p.value) return;
      _.value = !0;
      const Z = F.clientY, dt = M.value, ct = (lt) => {
        if (!_.value) return;
        const Mt = lt.clientY - Z, At = dt + Mt, Pt = 150, Lt = window.innerHeight * 0.8;
        At >= Pt && At <= Lt && s.setCurrentHeight(At);
      }, It = () => {
        _.value = !1, document.removeEventListener("mousemove", ct), document.removeEventListener("mouseup", It), document.body.style.userSelect = "", document.body.style.cursor = "", s.savePreferences();
      };
      document.addEventListener("mousemove", ct), document.addEventListener("mouseup", It), document.body.style.userSelect = "none", document.body.style.cursor = "ns-resize", F.preventDefault();
    };
    return sl(() => {
      document.body.style.userSelect = "", document.body.style.cursor = "";
    }), (F, Z) => {
      const dt = Vi("tooltip");
      return gt(), wt("div", null, [
        z("div", vv, [
          z("div", wv, [
            z("div", Ev, [
              En((gt(), wt("span", Sv, [
                z("button", kv, [
                  Ce(vt(f[T.value[0]]) + vt(T.value.length > 1 ? "," : "") + " " + vt(f[T.value[1]]) + vt(T.value.length > 2 ? "," : "") + " " + vt(f[T.value[2]]) + "  ", 1),
                  Z[17] || (Z[17] = z("span", { class: "caret" }, null, -1))
                ]),
                z("ul", xv, [
                  z("li", null, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Z[0] || (Z[0] = (ct) => U(s).setCurrentSequence("ILC"))
                    }, vt(U(n)(u.I)) + ", " + vt(U(n)(u.L)) + ", " + vt(U(n)(u.C)), 1)
                  ]),
                  ot ? (gt(), wt("li", Cv, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Z[1] || (Z[1] = (ct) => U(s).setCurrentSequence("LIC"))
                    }, vt(U(n)(u.L)) + ", " + vt(U(n)(u.I)) + ", " + vt(U(n)(u.C)), 1)
                  ])) : Gt("", !0),
                  ot ? (gt(), wt("li", Mv, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Z[2] || (Z[2] = (ct) => U(s).setCurrentSequence("CLI"))
                    }, vt(U(n)(u.C)) + ", " + vt(U(n)(u.L)) + ", " + vt(U(n)(u.I)), 1)
                  ])) : Gt("", !0),
                  z("li", null, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Z[3] || (Z[3] = (ct) => U(s).setCurrentSequence("ICL"))
                    }, vt(U(n)(u.I)) + ", " + vt(U(n)(u.C)) + ", " + vt(U(n)(u.L)), 1)
                  ]),
                  ot ? (gt(), wt("li", Av, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Z[4] || (Z[4] = (ct) => U(s).setCurrentSequence("LCI"))
                    }, vt(U(n)(u.L)) + ", " + vt(U(n)(u.C)) + ", " + vt(U(n)(u.I)), 1)
                  ])) : Gt("", !0),
                  ot ? (gt(), wt("li", Tv, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Z[5] || (Z[5] = (ct) => U(s).setCurrentSequence("CIL"))
                    }, vt(U(n)(u.C)) + ", " + vt(U(n)(u.I)) + ", " + vt(U(n)(u.L)), 1)
                  ])) : Gt("", !0),
                  z("li", null, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Z[6] || (Z[6] = (ct) => U(s).setCurrentSequence("IL"))
                    }, vt(U(n)(u.I)) + ", " + vt(U(n)(u.L)), 1)
                  ]),
                  ot ? (gt(), wt("li", Rv, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Z[7] || (Z[7] = (ct) => U(s).setCurrentSequence("LI"))
                    }, vt(U(n)(u.L)) + ", " + vt(U(n)(u.I)), 1)
                  ])) : Gt("", !0),
                  z("li", null, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Z[8] || (Z[8] = (ct) => U(s).setCurrentSequence("IC"))
                    }, vt(U(n)(u.I)) + ", " + vt(U(n)(u.C)), 1)
                  ]),
                  ot ? (gt(), wt("li", Nv, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Z[9] || (Z[9] = (ct) => U(s).setCurrentSequence("CI"))
                    }, vt(U(n)(u.C)) + ", " + vt(U(n)(u.I)), 1)
                  ])) : Gt("", !0),
                  ot ? (gt(), wt("li", Ov, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Z[10] || (Z[10] = (ct) => U(s).setCurrentSequence("LC"))
                    }, vt(U(n)(u.L)) + ", " + vt(U(n)(u.C)), 1)
                  ])) : Gt("", !0),
                  ot ? (gt(), wt("li", Lv, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Z[11] || (Z[11] = (ct) => U(s).setCurrentSequence("CL"))
                    }, vt(U(n)(u.C)) + ", " + vt(U(n)(u.L)), 1)
                  ])) : Gt("", !0),
                  z("li", null, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Z[12] || (Z[12] = (ct) => U(s).setCurrentSequence("I"))
                    }, vt(U(n)(u.I)), 1)
                  ]),
                  ot ? (gt(), wt("li", Iv, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Z[13] || (Z[13] = (ct) => U(s).setCurrentSequence("L"))
                    }, vt(U(n)(u.L)), 1)
                  ])) : Gt("", !0),
                  ot ? (gt(), wt("li", Pv, [
                    z("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: Z[14] || (Z[14] = (ct) => U(s).setCurrentSequence("C"))
                    }, vt(U(n)(u.C)), 1)
                  ])) : Gt("", !0)
                ])
              ])), [
                [dt, U(n)("Select panel sequence")]
              ])
            ]),
            Z[19] || (Z[19] = Ce("    ", -1)),
            z("div", Dv, [
              En((gt(), wt("span", Fv, [
                z("button", {
                  id: "selectmeasure",
                  class: "dropdown-toggle form-control d-inline w-auto text-capitalize",
                  name: "measure",
                  value: F.measure,
                  type: "button",
                  "data-bs-toggle": "dropdown",
                  "aria-expanded": "false"
                }, [
                  Ce(vt(U(n)(U(s).measures[S.value].label)) + "  ", 1),
                  Z[18] || (Z[18] = z("span", { class: "caret" }, null, -1))
                ], 8, $v),
                z("ul", zv, [
                  (gt(!0), wt(Le, null, bn(et.value, (ct) => (gt(), wt("li", {
                    key: ct.name
                  }, [
                    ct.computed ? Gt("", !0) : (gt(), wt("a", {
                      key: 0,
                      href: "#",
                      class: "dropdown-item text-capitalize",
                      onClick: (It) => U(s).setCurrentMeasure(ct.name)
                    }, vt(U(n)(ct.label)), 9, Uv))
                  ]))), 128))
                ])
              ])), [
                [dt, U(n)("Select panel measure")]
              ])
            ])
          ]),
          z("div", Bv, [
            z("div", null, [
              En((gt(), wt("button", {
                type: "button",
                class: "btn btn-sm btn-primary me-1",
                onClick: W,
                "data-bs-placement": "top"
              }, [...Z[20] || (Z[20] = [
                z("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [dt, U(n)("set time horizon")]
              ]),
              En((gt(), wt("span", jv, [
                Z[21] || (Z[21] = z("button", {
                  type: "button",
                  class: "btn btn-sm btn-primary me-1",
                  "data-bs-toggle": "dropdown",
                  "aria-haspopup": "true",
                  "aria-expanded": "false"
                }, [
                  z("span", { class: "fa fa-star" })
                ], -1)),
                z("ul", qv, [
                  (gt(!0), wt(Le, null, bn(L.value, (ct) => (gt(), wt("li", { key: ct }, [
                    z("a", {
                      class: "dropdown-item",
                      onClick: (It) => nt(ct)
                    }, [
                      Ce(vt(ct) + " ", 1),
                      z("div", Vv, [
                        z("span", {
                          class: "fa fa-trash-o",
                          onClick: (It) => G(ct)
                        }, null, 8, Wv)
                      ])
                    ], 8, Hv)
                  ]))), 128)),
                  z("li", null, [
                    z("a", Yv, [
                      z("button", {
                        id: "favoritesave",
                        onClick: Z[15] || (Z[15] = (ct) => D()),
                        type: "button",
                        class: "flex-fill btn btn-primary btn-sm me-1 text-capitalize aaa"
                      }, vt(U(n)("save")), 1),
                      z("input", {
                        class: "form-control form-control-sm",
                        id: "favoritename",
                        onInput: Z[16] || (Z[16] = (...ct) => F.checkFavorite && F.checkFavorite(...ct)),
                        type: "text",
                        size: "15"
                      }, null, 32)
                    ])
                  ])
                ])
              ])), [
                [dt, U(n)("Bookmark your favorite report configurations")]
              ]),
              En((gt(), wt("button", {
                type: "button",
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                onClick: it,
                "data-bs-placement": "top"
              }, [...Z[22] || (Z[22] = [
                z("span", {
                  id: "csvimport",
                  class: "fa fa-arrow-up"
                }, null, -1)
              ])])), [
                [dt, U(n)("Import CSV or Excel file")]
              ]),
              En((gt(), wt("button", {
                type: "button",
                class: "btn btn-sm btn-primary me-1",
                onClick: I,
                "data-bs-placement": "top"
              }, [...Z[23] || (Z[23] = [
                z("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [dt, U(n)("Customize")]
              ])
            ])
          ])
        ]),
        T.value && S.value && M.value ? (gt(), wt("div", {
          key: 0,
          class: "row resizable",
          id: "data-row",
          style: $i([{ "max-height": "50vh", "min-height": "150px" }, { height: M.value - 31 + "px" }]),
          ref_key: "resizableContainer",
          ref: p
        }, [
          (gt(!0), wt(Le, null, bn(T.value, (ct) => (gt(), wt("div", {
            class: Ze({
              "col-sm-12": T.value.length === 1,
              "col-sm-6": T.value.length === 2,
              "col-sm-4": T.value.length === 3
            }),
            key: ct
          }, [
            z("div", null, [
              ct ? (gt(), Dn(_v, {
                key: 0,
                panelid: ct
              }, null, 8, ["panelid"])) : Gt("", !0)
            ])
          ], 2))), 128))
        ], 4)) : Gt("", !0),
        z("div", Kv, [
          z("div", {
            id: "resize-handle",
            ref_key: "resizeHandle",
            ref: b,
            class: "fa fa-bars handle col",
            style: { display: "block", "text-align": "center", clear: "both", "touch-action": "none" },
            onMousedown: J
          }, null, 544)
        ]),
        tr(yv, {
          ref_key: "customizeGridRef",
          ref: w
        }, null, 512)
      ]);
    };
  }
}, Gv = { class: "card" }, Jv = { class: "card-header" }, Qv = {
  class: "card-title text-capitalize mb-0",
  translate: ""
}, Zv = { class: "" }, t1 = { class: "card-body" }, e1 = { class: "table-responsive" }, n1 = { class: "table table-borderless table-sm table-hover" }, r1 = {
  key: 0,
  style: { width: "100px", "white-space": "nowrap" }
}, i1 = { key: 1 }, o1 = {
  key: 2,
  style: { width: "100px", "white-space": "nowrap" }
}, s1 = { key: 3 }, a1 = {
  __name: "AttributesCard",
  props: {
    panelid: {
      type: String,
      default: null
    }
  },
  setup(r) {
    const { t: n, locale: s } = kn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), u = zn(), f = r, p = f.panelid === "I" ? "item" : f.panelid === "L" ? "location" : "customer";
    return (b, _) => (gt(), wt("div", Gv, [
      z("div", Jv, [
        z("h5", Qv, [
          z("span", Zv, vt(U(n)(U(p))), 1)
        ])
      ]),
      z("div", t1, [
        z("div", e1, [
          z("table", n1, [
            z("tbody", null, [
              (gt(!0), wt(Le, null, bn(U(u)[U(p)], (w, S) => (gt(), wt("tr", { key: S }, [
                S === "Name" && (U(s) === "en" || U(s) === "de") ? (gt(), wt("td", r1, vt(S) + ": ", 1)) : Gt("", !0),
                S === "Name" && (U(s) === "en" || U(s) === "de") ? (gt(), wt("td", i1, vt(w), 1)) : Gt("", !0),
                S !== "Name" ? (gt(), wt("td", o1, vt(S) + ": ", 1)) : Gt("", !0),
                S !== "Name" ? (gt(), wt("td", s1, vt(w), 1)) : Gt("", !0)
              ]))), 128))
            ])
          ])
        ])
      ])
    ]));
  }
}, l1 = { class: "attributes-tab row" }, u1 = {
  __name: "AttributesTab",
  setup(r) {
    const n = zn(), s = Ae(() => n.currentSequence);
    return (u, f) => (gt(), wt("div", l1, [
      (gt(!0), wt(Le, null, bn(s.value, (p) => (gt(), wt("div", {
        class: "col-sm-4",
        key: p
      }, [
        z("div", null, [
          p ? (gt(), Dn(a1, {
            key: 0,
            panelid: p
          }, null, 8, ["panelid"])) : Gt("", !0)
        ])
      ]))), 128))
    ]));
  }
}, c1 = { class: "card" }, f1 = { class: "card-header" }, d1 = { class: "card-title text-capitalize mb-0" }, h1 = { class: "" }, p1 = { class: "card-body" }, m1 = { style: { "vertical-align": "top", padding: "15px" } }, g1 = ["disabled"], b1 = { class: "" }, _1 = { class: "mb-3 pristine valid" }, y1 = {
  class: "dropdown",
  style: { display: "inline-block" }
}, v1 = {
  type: "button",
  class: "dropdown-toggle form-control d-inline w-auto text-capitalize",
  "data-bs-toggle": "dropdown",
  id: "editmeasure",
  name: "editmeasure",
  "aria-haspopup": "true",
  "aria-expanded": "false",
  style: { "min-width": "200px" }
}, w1 = {
  class: "dropdown-menu",
  "aria-labelledby": "editmeasure"
}, E1 = ["onClick"], S1 = { class: "ng-binding ng-scope" }, k1 = ["value"], x1 = ["value", "min"], C1 = { class: "radio mb-3" }, M1 = ["checked", "value"], A1 = ["value"], T1 = {
  key: 0,
  class: "invalid-feedback d-block",
  style: { "font-size": "0.875em", "margin-left": "2rem" }
}, R1 = {
  key: 0,
  class: "radio mb-3"
}, N1 = ["checked"], O1 = ["value"], L1 = {
  key: 0,
  class: "invalid-feedback d-block",
  style: { "font-size": "0.875em", "margin-left": "2rem" }
}, I1 = {
  key: 1,
  class: "radio mb-3"
}, P1 = ["checked"], D1 = ["value"], F1 = {
  key: 0,
  class: "invalid-feedback d-block",
  style: { "font-size": "0.875em", "margin-left": "2rem" }
}, $1 = {
  __name: "ForecastEditFormCard",
  setup(r) {
    const { t: n } = kn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = zn();
    let u = Be(!1);
    const f = Be({
      setTo: "",
      increaseBy: "",
      increaseByPercent: ""
    }), p = Ae(() => Object.values(s.measures).filter((W) => W.editable).sort((W, it) => W.label.localeCompare(it.label)));
    Hi(() => {
      var W;
      p.value.length > 0 && !((W = s.editForm.selectedMeasure) != null && W.label) && (s.editForm.selectedMeasure = p.value[0]), s.editForm.mode = "set";
    });
    function b(W, it) {
      return Yo(it) ? (f.value[W] = "", !0) : (f.value[W] = "Please enter a valid number", !1);
    }
    function _(W) {
      s.setEditFormValues("selectedMeasure", W), ot();
    }
    function w(W) {
      s.setEditFormValues("startDate", W.target.value), ot();
    }
    function S(W) {
      s.setEditFormValues("endDate", W.target.value), ot();
    }
    function T(W) {
      s.setEditFormValues("mode", W), ot();
    }
    const L = cl((W, it) => {
      var I, D;
      it !== "" && (((I = s.editForm.selectedMeasure) == null ? void 0 : I.formatter) === "number" || ((D = s.editForm.selectedMeasure) == null ? void 0 : D.formatter) === "currency" ? (b(W, it), s.setEditFormValues(W, parseFloat(it))) : s.setEditFormValues(W, it), ot());
    }, 300);
    function M(W, it) {
      L(W, it);
    }
    function et() {
      s.applyForecastChanges();
    }
    function ot() {
      var I;
      if (((I = s.editForm.selectedMeasure) == null ? void 0 : I.label) === void 0) {
        u.value = !1;
        return;
      }
      let W = !1;
      switch (s.editForm.mode) {
        case "set":
          W = Yo(s.editForm.setTo) && parseFloat(s.editForm.setTo) >= 0;
          break;
        case "increase":
          W = Yo(s.editForm.increaseBy);
          break;
        case "increasePercent":
          W = Yo(s.editForm.increaseByPercent);
          break;
        default:
          W = !1;
          break;
      }
      const it = Object.values(f.value).some(
        (D) => D !== ""
      );
      u.value = W && !it, s.preselectedBucketIndexes.value = s.getBucketIndexesFromFormDates();
    }
    return (W, it) => {
      var I, D, nt, G, J;
      return gt(), wt("div", c1, [
        z("div", f1, [
          z("h5", d1, [
            z("span", h1, vt(U(n)("edit")), 1)
          ])
        ]),
        z("div", p1, [
          z("table", null, [
            z("tbody", null, [
              z("tr", null, [
                z("td", m1, [
                  z("button", {
                    id: "applyedit",
                    type: "submit",
                    onClick: it[0] || (it[0] = (at) => et()),
                    class: "btn btn-primary",
                    disabled: !U(u)
                  }, [
                    z("span", b1, vt(U(n)("Apply")), 1)
                  ], 8, g1)
                ]),
                z("td", null, [
                  z("form", _1, [
                    Ce(vt(U(n)("Update")) + " ", 1),
                    z("div", y1, [
                      z("button", v1, [
                        Ce(vt(((I = U(s).editForm.selectedMeasure) == null ? void 0 : I.label) || U(n)("select measure")) + "  ", 1),
                        it[10] || (it[10] = z("span", { class: "caret" }, null, -1))
                      ]),
                      z("ul", w1, [
                        (gt(!0), wt(Le, null, bn(p.value, (at) => (gt(), wt("li", {
                          key: at.label
                        }, [
                          z("a", {
                            class: "dropdown-item",
                            onClick: (F) => _(at),
                            href: "#"
                          }, [
                            z("span", S1, vt(at.label), 1)
                          ], 8, E1)
                        ]))), 128))
                      ])
                    ]),
                    Ce("  " + vt(U(n)("from")) + "  ", 1),
                    z("input", {
                      id: "editstartdate",
                      type: "date",
                      class: "form-control d-inline w-auto pristine untouched valid not-empty",
                      value: U(s).editForm.startDate,
                      onInput: w
                    }, null, 40, k1),
                    Ce("  " + vt(U(n)("till")) + "  ", 1),
                    z("input", {
                      id: "editenddate",
                      type: "date",
                      class: "form-control d-inline w-auto pristine untouched valid not-empty",
                      value: U(s).editForm.endDate,
                      onInput: S,
                      min: U(s).editForm.startDate
                    }, null, 40, x1)
                  ]),
                  z("div", C1, [
                    z("label", null, [
                      z("input", {
                        class: "form-check-input nodirty align-text-bottom pristine untouched valid not-empty",
                        type: "radio",
                        checked: U(s).editForm.mode === "set",
                        onChange: it[1] || (it[1] = (at) => T("set")),
                        name: "optradio",
                        value: W.set
                      }, null, 40, M1),
                      Ce(" " + vt(U(n)("Set to")) + " ", 1),
                      z("input", {
                        id: "editset",
                        type: "text",
                        class: Ze(["form-control d-inline pristine untouched valid empty", { "is-invalid": f.value.setTo }]),
                        value: U(s).editForm.setTo,
                        onInput: it[2] || (it[2] = (at) => M("setTo", at.target.value)),
                        onFocus: it[3] || (it[3] = (at) => T("set")),
                        style: { width: "8rem" }
                      }, null, 42, A1)
                    ]),
                    f.value.setTo ? (gt(), wt("div", T1, vt(f.value.setTo), 1)) : Gt("", !0)
                  ]),
                  ((D = U(s).editForm.selectedMeasure) == null ? void 0 : D.formatter) == "number" || ((nt = U(s).editForm.selectedMeasure) == null ? void 0 : nt.formatter) == "currency" ? (gt(), wt("div", R1, [
                    z("label", null, [
                      z("input", {
                        class: "form-check-input nodirty align-text-bottom pristine untouched valid not-empty",
                        type: "radio",
                        checked: U(s).editForm.mode === "increase",
                        onChange: it[4] || (it[4] = (at) => T("increase")),
                        name: "optradio",
                        value: "increase"
                      }, null, 40, N1),
                      Ce(" " + vt(U(n)("Increase by")) + " ", 1),
                      z("input", {
                        type: "text",
                        class: Ze(["form-control d-inline pristine untouched valid empty", { "is-invalid": f.value.increaseBy }]),
                        value: U(s).editForm.increaseBy,
                        onInput: it[5] || (it[5] = (at) => M("increaseBy", at.target.value)),
                        onFocus: it[6] || (it[6] = (at) => T("increase")),
                        style: { width: "8rem" }
                      }, null, 42, O1)
                    ]),
                    f.value.increaseBy ? (gt(), wt("div", L1, vt(f.value.increaseBy), 1)) : Gt("", !0)
                  ])) : Gt("", !0),
                  ((G = U(s).editForm.selectedMeasure) == null ? void 0 : G.formatter) == "number" || ((J = U(s).editForm.selectedMeasure) == null ? void 0 : J.formatter) == "currency" ? (gt(), wt("div", I1, [
                    z("label", null, [
                      z("input", {
                        class: "form-check-input nodirty align-text-bottom pristine untouched valid not-empty",
                        type: "radio",
                        checked: U(s).editForm.mode === "increasePercent",
                        onChange: it[7] || (it[7] = (at) => T("increasePercent")),
                        name: "optradio",
                        value: "increasePercent"
                      }, null, 40, P1),
                      Ce(" " + vt(U(n)("Increase by")) + " ", 1),
                      z("input", {
                        type: "text",
                        class: Ze(["form-control d-inline pristine untouched valid empty", {
                          "is-invalid": f.value.increaseByPercent
                        }]),
                        value: U(s).editForm.increaseByPercent,
                        onInput: it[8] || (it[8] = (at) => M("increaseByPercent", at.target.value)),
                        onFocus: it[9] || (it[9] = (at) => T("increasePercent")),
                        style: { width: "3rem" }
                      }, null, 42, D1),
                      it[11] || (it[11] = Ce(" % ", -1))
                    ]),
                    f.value.increaseByPercent ? (gt(), wt("div", F1, vt(f.value.increaseByPercent), 1)) : Gt("", !0)
                  ])) : Gt("", !0)
                ])
              ])
            ])
          ])
        ])
      ]);
    };
  }
}, z1 = { class: "card" }, U1 = { class: "card-header" }, B1 = {
  class: "card-title mb-0 text-capitalize",
  "data-translate": ""
}, j1 = { class: "card-body" }, q1 = { class: "table table-borderless" }, H1 = { style: { "white-space": "nowrap" } }, V1 = {
  key: 0,
  class: "dropdown d-inline w-auto"
}, W1 = { class: "d-inline-block" }, Y1 = {
  class: "dropdown-item text-capitalize",
  id: "automatic",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, K1 = {
  class: "dropdown-item text-capitalize",
  id: "constant",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, X1 = {
  class: "dropdown-item text-capitalize",
  id: "trend",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, G1 = {
  class: "dropdown-item text-capitalize",
  id: "seasonal",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, J1 = {
  class: "dropdown-item text-capitalize",
  id: "intermittent",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, Q1 = {
  class: "dropdown-item text-capitalize",
  id: "movingaverage",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, Z1 = {
  class: "dropdown-item text-capitalize",
  id: "manual",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, t3 = { key: 0 }, e3 = {
  translate: "",
  style: { "white-space": "nowrap" }
}, n3 = { class: "ng-binding" }, r3 = { key: 1 }, i3 = {
  translate: "",
  style: { "white-space": "nowrap" }
}, o3 = { class: "ng-binding" }, s3 = {
  __name: "ForecastParametersCard",
  setup(r) {
    const { t: n } = kn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = zn(), u = Ae(() => s.forecastAttributes);
    let f = Ae(
      () => u.value.oldForecastmethod !== u.value.forecastmethod
    );
    return (p, b) => {
      const _ = Vi("tooltip");
      return gt(), wt("div", z1, [
        z("div", U1, [
          z("h5", B1, [
            z("span", null, vt(U(n)("parameters")), 1)
          ])
        ]),
        z("div", j1, [
          z("table", q1, [
            z("tbody", null, [
              z("tr", null, [
                z("td", H1, [
                  z("span", null, vt(U(n)("Forecast method")), 1)
                ]),
                z("td", null, [
                  u.value.forecastmethod ? (gt(), wt("div", V1, [
                    En((gt(), wt("span", W1, [
                      z("button", {
                        style: $i(
                          U(f) ? "background-color: #ff5252 !important; box-shadow: none !important;" : ""
                        ),
                        class: "dropdown-toggle form-control d-inline w-auto text-capitalize",
                        name: "forecastmethod",
                        id: "forecastmethodbutton",
                        "aria-expanded": "false",
                        type: "button",
                        "data-bs-toggle": "dropdown",
                        "data-bs-auto-close": "true"
                      }, vt(U(n)(u.value.forecastmethod)) + "   ", 5),
                      z("ul", {
                        class: Ze([
                          u.value.forecastmethod === "aggregate" ? "d-none" : "",
                          "dropdown-menu"
                        ]),
                        "aria-labelledby": "forecastmethodbutton"
                      }, [
                        z("li", {
                          onClick: b[0] || (b[0] = (w) => U(s).setForecastMethod("automatic"))
                        }, [
                          z("a", Y1, [
                            z("span", null, vt(U(n)("Automatic")), 1)
                          ])
                        ]),
                        z("li", {
                          onClick: b[1] || (b[1] = (w) => U(s).setForecastMethod("constant"))
                        }, [
                          z("a", K1, [
                            z("span", null, vt(U(n)("Constant")), 1)
                          ])
                        ]),
                        z("li", {
                          onClick: b[2] || (b[2] = (w) => U(s).setForecastMethod("trend"))
                        }, [
                          z("a", X1, [
                            z("span", null, vt(U(n)("Trend")), 1)
                          ])
                        ]),
                        z("li", {
                          onClick: b[3] || (b[3] = (w) => U(s).setForecastMethod("seasonal"))
                        }, [
                          z("a", G1, [
                            z("span", null, vt(U(n)("Seasonal")), 1)
                          ])
                        ]),
                        z("li", {
                          onClick: b[4] || (b[4] = (w) => U(s).setForecastMethod("intermittent"))
                        }, [
                          z("a", J1, [
                            z("span", null, vt(U(n)("Intermittent")), 1)
                          ])
                        ]),
                        z("li", {
                          onClick: b[5] || (b[5] = (w) => U(s).setForecastMethod("moving average"))
                        }, [
                          z("a", Q1, [
                            z("span", null, vt(U(n)("Moving average")), 1)
                          ])
                        ]),
                        z("li", {
                          onClick: b[6] || (b[6] = (w) => U(s).setForecastMethod("manual"))
                        }, [
                          z("a", Z1, [
                            z("span", null, vt(U(n)("Manual")), 1)
                          ])
                        ])
                      ], 2)
                    ])), [
                      [
                        _,
                        U(n)(
                          "Select forecast method, only possible at single item/location/customer level"
                        )
                      ]
                    ])
                  ])) : Gt("", !0)
                ])
              ]),
              u.value.forecastmethod !== "aggregate" ? (gt(), wt("tr", t3, [
                z("td", e3, [
                  z("span", null, vt(U(n)("Selected forecast method")), 1)
                ]),
                z("td", n3, vt(U(n)(u.value.forecast_out_method)), 1)
              ])) : Gt("", !0),
              u.value.forecastmethod !== "aggregate" ? (gt(), wt("tr", r3, [
                z("td", i3, [
                  z("span", null, vt(U(n)("Estimated forecast error")), 1)
                ]),
                z("td", o3, vt(U(n)(u.value.forecast_out_smape)) + " % ", 1)
              ])) : Gt("", !0)
            ])
          ])
        ])
      ]);
    };
  }
};
function a3(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Ua = { exports: {} }, qf;
function l3() {
  return qf || (qf = 1, (function(r) {
    (function() {
      var n = {
        version: "3.5.17"
      }, s = [].slice, u = function(t) {
        return s.call(t);
      }, f = this.document;
      function p(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function b(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (f)
        try {
          u(f.documentElement.childNodes)[0].nodeType;
        } catch {
          u = function(e) {
            for (var i = e.length, o = new Array(i); i--; ) o[i] = e[i];
            return o;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), f)
        try {
          f.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var _ = this.Element.prototype, w = _.setAttribute, S = _.setAttributeNS, T = this.CSSStyleDeclaration.prototype, L = T.setProperty;
          _.setAttribute = function(e, i) {
            w.call(this, e, i + "");
          }, _.setAttributeNS = function(e, i, o) {
            S.call(this, e, i, o + "");
          }, T.setProperty = function(e, i, o) {
            L.call(this, e, i + "", o);
          };
        }
      n.ascending = M;
      function M(t, e) {
        return t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
      }
      n.descending = function(t, e) {
        return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
      }, n.min = function(t, e) {
        var i = -1, o = t.length, a, l;
        if (arguments.length === 1) {
          for (; ++i < o; ) if ((l = t[i]) != null && l >= l) {
            a = l;
            break;
          }
          for (; ++i < o; ) (l = t[i]) != null && a > l && (a = l);
        } else {
          for (; ++i < o; ) if ((l = e.call(t, t[i], i)) != null && l >= l) {
            a = l;
            break;
          }
          for (; ++i < o; ) (l = e.call(t, t[i], i)) != null && a > l && (a = l);
        }
        return a;
      }, n.max = function(t, e) {
        var i = -1, o = t.length, a, l;
        if (arguments.length === 1) {
          for (; ++i < o; ) if ((l = t[i]) != null && l >= l) {
            a = l;
            break;
          }
          for (; ++i < o; ) (l = t[i]) != null && l > a && (a = l);
        } else {
          for (; ++i < o; ) if ((l = e.call(t, t[i], i)) != null && l >= l) {
            a = l;
            break;
          }
          for (; ++i < o; ) (l = e.call(t, t[i], i)) != null && l > a && (a = l);
        }
        return a;
      }, n.extent = function(t, e) {
        var i = -1, o = t.length, a, l, d;
        if (arguments.length === 1) {
          for (; ++i < o; ) if ((l = t[i]) != null && l >= l) {
            a = d = l;
            break;
          }
          for (; ++i < o; ) (l = t[i]) != null && (a > l && (a = l), d < l && (d = l));
        } else {
          for (; ++i < o; ) if ((l = e.call(t, t[i], i)) != null && l >= l) {
            a = d = l;
            break;
          }
          for (; ++i < o; ) (l = e.call(t, t[i], i)) != null && (a > l && (a = l), d < l && (d = l));
        }
        return [a, d];
      };
      function et(t) {
        return t === null ? NaN : +t;
      }
      function ot(t) {
        return !isNaN(t);
      }
      n.sum = function(t, e) {
        var i = 0, o = t.length, a, l = -1;
        if (arguments.length === 1)
          for (; ++l < o; ) ot(a = +t[l]) && (i += a);
        else
          for (; ++l < o; ) ot(a = +e.call(t, t[l], l)) && (i += a);
        return i;
      }, n.mean = function(t, e) {
        var i = 0, o = t.length, a, l = -1, d = o;
        if (arguments.length === 1)
          for (; ++l < o; ) ot(a = et(t[l])) ? i += a : --d;
        else
          for (; ++l < o; ) ot(a = et(e.call(t, t[l], l))) ? i += a : --d;
        if (d) return i / d;
      }, n.quantile = function(t, e) {
        var i = (t.length - 1) * e + 1, o = Math.floor(i), a = +t[o - 1], l = i - o;
        return l ? a + l * (t[o] - a) : a;
      }, n.median = function(t, e) {
        var i = [], o = t.length, a, l = -1;
        if (arguments.length === 1)
          for (; ++l < o; ) ot(a = et(t[l])) && i.push(a);
        else
          for (; ++l < o; ) ot(a = et(e.call(t, t[l], l))) && i.push(a);
        if (i.length) return n.quantile(i.sort(M), 0.5);
      }, n.variance = function(t, e) {
        var i = t.length, o = 0, a, l, d = 0, c = -1, h = 0;
        if (arguments.length === 1)
          for (; ++c < i; )
            ot(a = et(t[c])) && (l = a - o, o += l / ++h, d += l * (a - o));
        else
          for (; ++c < i; )
            ot(a = et(e.call(t, t[c], c))) && (l = a - o, o += l / ++h, d += l * (a - o));
        if (h > 1) return d / (h - 1);
      }, n.deviation = function() {
        var t = n.variance.apply(this, arguments);
        return t && Math.sqrt(t);
      };
      function W(t) {
        return {
          left: function(e, i, o, a) {
            for (arguments.length < 3 && (o = 0), arguments.length < 4 && (a = e.length); o < a; ) {
              var l = o + a >>> 1;
              t(e[l], i) < 0 ? o = l + 1 : a = l;
            }
            return o;
          },
          right: function(e, i, o, a) {
            for (arguments.length < 3 && (o = 0), arguments.length < 4 && (a = e.length); o < a; ) {
              var l = o + a >>> 1;
              t(e[l], i) > 0 ? a = l : o = l + 1;
            }
            return o;
          }
        };
      }
      var it = W(M);
      n.bisectLeft = it.left, n.bisect = n.bisectRight = it.right, n.bisector = function(t) {
        return W(t.length === 1 ? function(e, i) {
          return M(t(e), i);
        } : t);
      }, n.shuffle = function(t, e, i) {
        (o = arguments.length) < 3 && (i = t.length, o < 2 && (e = 0));
        for (var o = i - e, a, l; o; )
          l = Math.random() * o-- | 0, a = t[o + e], t[o + e] = t[l + e], t[l + e] = a;
        return t;
      }, n.permute = function(t, e) {
        for (var i = e.length, o = new Array(i); i--; ) o[i] = t[e[i]];
        return o;
      }, n.pairs = function(t) {
        for (var e = 0, i = t.length - 1, o = t[0], a = new Array(i < 0 ? 0 : i); e < i; ) a[e] = [o, o = t[++e]];
        return a;
      }, n.transpose = function(t) {
        if (!(l = t.length)) return [];
        for (var e = -1, i = n.min(t, I), o = new Array(i); ++e < i; )
          for (var a = -1, l, d = o[e] = new Array(l); ++a < l; )
            d[a] = t[a][e];
        return o;
      };
      function I(t) {
        return t.length;
      }
      n.zip = function() {
        return n.transpose(arguments);
      }, n.keys = function(t) {
        var e = [];
        for (var i in t) e.push(i);
        return e;
      }, n.values = function(t) {
        var e = [];
        for (var i in t) e.push(t[i]);
        return e;
      }, n.entries = function(t) {
        var e = [];
        for (var i in t) e.push({
          key: i,
          value: t[i]
        });
        return e;
      }, n.merge = function(t) {
        for (var e = t.length, i, o = -1, a = 0, l, d; ++o < e; ) a += t[o].length;
        for (l = new Array(a); --e >= 0; )
          for (d = t[e], i = d.length; --i >= 0; )
            l[--a] = d[i];
        return l;
      };
      var D = Math.abs;
      n.range = function(t, e, i) {
        if (arguments.length < 3 && (i = 1, arguments.length < 2 && (e = t, t = 0)), (e - t) / i === 1 / 0) throw new Error("infinite range");
        var o = [], a = nt(D(i)), l = -1, d;
        if (t *= a, e *= a, i *= a, i < 0) for (; (d = t + i * ++l) > e; ) o.push(d / a);
        else for (; (d = t + i * ++l) < e; ) o.push(d / a);
        return o;
      };
      function nt(t) {
        for (var e = 1; t * e % 1; ) e *= 10;
        return e;
      }
      function G(t, e) {
        for (var i in e)
          Object.defineProperty(t.prototype, i, {
            value: e[i],
            enumerable: !1
          });
      }
      n.map = function(t, e) {
        var i = new J();
        if (t instanceof J)
          t.forEach(function(c, h) {
            i.set(c, h);
          });
        else if (Array.isArray(t)) {
          var o = -1, a = t.length, l;
          if (arguments.length === 1) for (; ++o < a; ) i.set(o, t[o]);
          else for (; ++o < a; ) i.set(e.call(t, l = t[o], o), l);
        } else
          for (var d in t) i.set(d, t[d]);
        return i;
      };
      function J() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var at = "__proto__", F = "\0";
      G(J, {
        has: ct,
        get: function(t) {
          return this._[Z(t)];
        },
        set: function(t, e) {
          return this._[Z(t)] = e;
        },
        remove: It,
        keys: lt,
        values: function() {
          var t = [];
          for (var e in this._) t.push(this._[e]);
          return t;
        },
        entries: function() {
          var t = [];
          for (var e in this._) t.push({
            key: dt(e),
            value: this._[e]
          });
          return t;
        },
        size: Mt,
        empty: At,
        forEach: function(t) {
          for (var e in this._) t.call(this, dt(e), this._[e]);
        }
      });
      function Z(t) {
        return (t += "") === at || t[0] === F ? F + t : t;
      }
      function dt(t) {
        return (t += "")[0] === F ? t.slice(1) : t;
      }
      function ct(t) {
        return Z(t) in this._;
      }
      function It(t) {
        return (t = Z(t)) in this._ && delete this._[t];
      }
      function lt() {
        var t = [];
        for (var e in this._) t.push(dt(e));
        return t;
      }
      function Mt() {
        var t = 0;
        for (var e in this._) ++t;
        return t;
      }
      function At() {
        for (var t in this._) return !1;
        return !0;
      }
      n.nest = function() {
        var t = {}, e = [], i = [], o, a;
        function l(c, h, m) {
          if (m >= e.length) return a ? a.call(t, h) : o ? h.sort(o) : h;
          for (var g = -1, y = h.length, v = e[m++], x, N, E, k = new J(), C; ++g < y; )
            (C = k.get(x = v(N = h[g]))) ? C.push(N) : k.set(x, [N]);
          return c ? (N = c(), E = function(O, A) {
            N.set(O, l(c, A, m));
          }) : (N = {}, E = function(O, A) {
            N[O] = l(c, A, m);
          }), k.forEach(E), N;
        }
        function d(c, h) {
          if (h >= e.length) return c;
          var m = [], g = i[h++];
          return c.forEach(function(y, v) {
            m.push({
              key: y,
              values: d(v, h)
            });
          }), g ? m.sort(function(y, v) {
            return g(y.key, v.key);
          }) : m;
        }
        return t.map = function(c, h) {
          return l(h, c, 0);
        }, t.entries = function(c) {
          return d(l(n.map, c, 0), 0);
        }, t.key = function(c) {
          return e.push(c), t;
        }, t.sortKeys = function(c) {
          return i[e.length - 1] = c, t;
        }, t.sortValues = function(c) {
          return o = c, t;
        }, t.rollup = function(c) {
          return a = c, t;
        }, t;
      }, n.set = function(t) {
        var e = new Pt();
        if (t) for (var i = 0, o = t.length; i < o; ++i) e.add(t[i]);
        return e;
      };
      function Pt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      G(Pt, {
        has: ct,
        add: function(t) {
          return this._[Z(t += "")] = !0, t;
        },
        remove: It,
        values: lt,
        size: Mt,
        empty: At,
        forEach: function(t) {
          for (var e in this._) t.call(this, dt(e));
        }
      }), n.behavior = {};
      function Lt(t) {
        return t;
      }
      n.rebind = function(t, e) {
        for (var i = 1, o = arguments.length, a; ++i < o; ) t[a = arguments[i]] = Qt(t, e, e[a]);
        return t;
      };
      function Qt(t, e, i) {
        return function() {
          var o = i.apply(e, arguments);
          return o === e ? t : o;
        };
      }
      function we(t, e) {
        if (e in t) return e;
        e = e.charAt(0).toUpperCase() + e.slice(1);
        for (var i = 0, o = Se.length; i < o; ++i) {
          var a = Se[i] + e;
          if (a in t) return a;
        }
      }
      var Se = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function Ht() {
      }
      n.dispatch = function() {
        for (var t = new re(), e = -1, i = arguments.length; ++e < i; ) t[arguments[e]] = Xt(t);
        return t;
      };
      function re() {
      }
      re.prototype.on = function(t, e) {
        var i = t.indexOf("."), o = "";
        if (i >= 0 && (o = t.slice(i + 1), t = t.slice(0, i)), t) return arguments.length < 2 ? this[t].on(o) : this[t].on(o, e);
        if (arguments.length === 2) {
          if (e == null) for (t in this)
            this.hasOwnProperty(t) && this[t].on(o, null);
          return this;
        }
      };
      function Xt(t) {
        var e = [], i = new J();
        function o() {
          for (var a = e, l = -1, d = a.length, c; ++l < d; ) (c = a[l].on) && c.apply(this, arguments);
          return t;
        }
        return o.on = function(a, l) {
          var d = i.get(a), c;
          return arguments.length < 2 ? d && d.on : (d && (d.on = null, e = e.slice(0, c = e.indexOf(d)).concat(e.slice(c + 1)), i.remove(a)), l && e.push(i.set(a, {
            on: l
          })), t);
        }, o;
      }
      n.event = null;
      function ge() {
        n.event.preventDefault();
      }
      function jt() {
        for (var t = n.event, e; e = t.sourceEvent; ) t = e;
        return t;
      }
      function Wt(t) {
        for (var e = new re(), i = 0, o = arguments.length; ++i < o; ) e[arguments[i]] = Xt(e);
        return e.of = function(a, l) {
          return function(d) {
            try {
              var c = d.sourceEvent = n.event;
              d.target = t, n.event = d, e[d.type].apply(a, l);
            } finally {
              n.event = c;
            }
          };
        }, e;
      }
      n.requote = function(t) {
        return t.replace(ae, "\\$&");
      };
      var ae = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, Kt = {}.__proto__ ? function(t, e) {
        t.__proto__ = e;
      } : function(t, e) {
        for (var i in e) t[i] = e[i];
      };
      function Jt(t) {
        return Kt(t, $t), t;
      }
      var Vt = function(t, e) {
        return e.querySelector(t);
      }, Ke = function(t, e) {
        return e.querySelectorAll(t);
      }, Fe = function(t, e) {
        var i = t.matches || t[we(t, "matchesSelector")];
        return Fe = function(o, a) {
          return i.call(o, a);
        }, Fe(t, e);
      };
      typeof Sizzle == "function" && (Vt = function(t, e) {
        return Sizzle(t, e)[0] || null;
      }, Ke = Sizzle, Fe = Sizzle.matchesSelector), n.selection = function() {
        return n.select(f.documentElement);
      };
      var $t = n.selection.prototype = [];
      $t.select = function(t) {
        var e = [], i, o, a, l;
        t = be(t);
        for (var d = -1, c = this.length; ++d < c; ) {
          e.push(i = []), i.parentNode = (a = this[d]).parentNode;
          for (var h = -1, m = a.length; ++h < m; )
            (l = a[h]) ? (i.push(o = t.call(l, l.__data__, h, d)), o && "__data__" in l && (o.__data__ = l.__data__)) : i.push(null);
        }
        return Jt(e);
      };
      function be(t) {
        return typeof t == "function" ? t : function() {
          return Vt(t, this);
        };
      }
      $t.selectAll = function(t) {
        var e = [], i, o;
        t = ie(t);
        for (var a = -1, l = this.length; ++a < l; )
          for (var d = this[a], c = -1, h = d.length; ++c < h; )
            (o = d[c]) && (e.push(i = u(t.call(o, o.__data__, c, a))), i.parentNode = o);
        return Jt(e);
      };
      function ie(t) {
        return typeof t == "function" ? t : function() {
          return Ke(t, this);
        };
      }
      var Xe = "http://www.w3.org/1999/xhtml", $e = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: Xe,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      n.ns = {
        prefix: $e,
        qualify: function(t) {
          var e = t.indexOf(":"), i = t;
          return e >= 0 && (i = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), $e.hasOwnProperty(i) ? {
            space: $e[i],
            local: t
          } : t;
        }
      }, $t.attr = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var i = this.node();
            return t = n.ns.qualify(t), t.local ? i.getAttributeNS(t.space, t.local) : i.getAttribute(t);
          }
          for (e in t) this.each(Oe(e, t[e]));
          return this;
        }
        return this.each(Oe(t, e));
      };
      function Oe(t, e) {
        t = n.ns.qualify(t);
        function i() {
          this.removeAttribute(t);
        }
        function o() {
          this.removeAttributeNS(t.space, t.local);
        }
        function a() {
          this.setAttribute(t, e);
        }
        function l() {
          this.setAttributeNS(t.space, t.local, e);
        }
        function d() {
          var h = e.apply(this, arguments);
          h == null ? this.removeAttribute(t) : this.setAttribute(t, h);
        }
        function c() {
          var h = e.apply(this, arguments);
          h == null ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, h);
        }
        return e == null ? t.local ? o : i : typeof e == "function" ? t.local ? c : d : t.local ? l : a;
      }
      function P(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      $t.classed = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var i = this.node(), o = (t = rt(t)).length, a = -1;
            if (e = i.classList) {
              for (; ++a < o; ) if (!e.contains(t[a])) return !1;
            } else
              for (e = i.getAttribute("class"); ++a < o; ) if (!$(t[a]).test(e)) return !1;
            return !0;
          }
          for (e in t) this.each(kt(e, t[e]));
          return this;
        }
        return this.each(kt(t, e));
      };
      function $(t) {
        return new RegExp("(?:^|\\s+)" + n.requote(t) + "(?:\\s+|$)", "g");
      }
      function rt(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function kt(t, e) {
        t = rt(t).map(zt);
        var i = t.length;
        function o() {
          for (var l = -1; ++l < i; ) t[l](this, e);
        }
        function a() {
          for (var l = -1, d = e.apply(this, arguments); ++l < i; ) t[l](this, d);
        }
        return typeof e == "function" ? a : o;
      }
      function zt(t) {
        var e = $(t);
        return function(i, o) {
          if (a = i.classList) return o ? a.add(t) : a.remove(t);
          var a = i.getAttribute("class") || "";
          o ? (e.lastIndex = 0, e.test(a) || i.setAttribute("class", P(a + " " + t))) : i.setAttribute("class", P(a.replace(e, " ")));
        };
      }
      $t.style = function(t, e, i) {
        var o = arguments.length;
        if (o < 3) {
          if (typeof t != "string") {
            o < 2 && (e = "");
            for (i in t) this.each(ee(i, t[i], e));
            return this;
          }
          if (o < 2) {
            var a = this.node();
            return b(a).getComputedStyle(a, null).getPropertyValue(t);
          }
          i = "";
        }
        return this.each(ee(t, e, i));
      };
      function ee(t, e, i) {
        function o() {
          this.style.removeProperty(t);
        }
        function a() {
          this.style.setProperty(t, e, i);
        }
        function l() {
          var d = e.apply(this, arguments);
          d == null ? this.style.removeProperty(t) : this.style.setProperty(t, d, i);
        }
        return e == null ? o : typeof e == "function" ? l : a;
      }
      $t.property = function(t, e) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (e in t) this.each(ne(e, t[e]));
          return this;
        }
        return this.each(ne(t, e));
      };
      function ne(t, e) {
        function i() {
          delete this[t];
        }
        function o() {
          this[t] = e;
        }
        function a() {
          var l = e.apply(this, arguments);
          l == null ? delete this[t] : this[t] = l;
        }
        return e == null ? i : typeof e == "function" ? a : o;
      }
      $t.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.textContent = e ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, $t.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var e = t.apply(this, arguments);
          this.innerHTML = e ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, $t.append = function(t) {
        return t = Rn(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function Rn(t) {
        function e() {
          var o = this.ownerDocument, a = this.namespaceURI;
          return a === Xe && o.documentElement.namespaceURI === Xe ? o.createElement(t) : o.createElementNS(a, t);
        }
        function i() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = n.ns.qualify(t)).local ? i : e;
      }
      $t.insert = function(t, e) {
        return t = Rn(t), e = be(e), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), e.apply(this, arguments) || null);
        });
      }, $t.remove = function() {
        return this.each(fe);
      };
      function fe() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      $t.data = function(t, e) {
        var i = -1, o = this.length, a, l;
        if (!arguments.length) {
          for (t = new Array(o = (a = this[0]).length); ++i < o; )
            (l = a[i]) && (t[i] = l.__data__);
          return t;
        }
        function d(g, y) {
          var v, x = g.length, N = y.length, E = Math.min(x, N), k = new Array(N), C = new Array(N), O = new Array(x), A, R;
          if (e) {
            var X = new J(), K = new Array(x), H;
            for (v = -1; ++v < x; )
              (A = g[v]) && (X.has(H = e.call(A, A.__data__, v)) ? O[v] = A : X.set(H, A), K[v] = H);
            for (v = -1; ++v < N; )
              (A = X.get(H = e.call(y, R = y[v], v))) ? A !== !0 && (k[v] = A, A.__data__ = R) : C[v] = ht(R), X.set(H, !0);
            for (v = -1; ++v < x; )
              v in K && X.get(K[v]) !== !0 && (O[v] = g[v]);
          } else {
            for (v = -1; ++v < E; )
              A = g[v], R = y[v], A ? (A.__data__ = R, k[v] = A) : C[v] = ht(R);
            for (; v < N; ++v)
              C[v] = ht(y[v]);
            for (; v < x; ++v)
              O[v] = g[v];
          }
          C.update = k, C.parentNode = k.parentNode = O.parentNode = g.parentNode, c.push(C), h.push(k), m.push(O);
        }
        var c = He([]), h = Jt([]), m = Jt([]);
        if (typeof t == "function")
          for (; ++i < o; )
            d(a = this[i], t.call(a, a.parentNode.__data__, i));
        else
          for (; ++i < o; )
            d(a = this[i], t);
        return h.enter = function() {
          return c;
        }, h.exit = function() {
          return m;
        }, h;
      };
      function ht(t) {
        return {
          __data__: t
        };
      }
      $t.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, $t.filter = function(t) {
        var e = [], i, o, a;
        typeof t != "function" && (t = St(t));
        for (var l = 0, d = this.length; l < d; l++) {
          e.push(i = []), i.parentNode = (o = this[l]).parentNode;
          for (var c = 0, h = o.length; c < h; c++)
            (a = o[c]) && t.call(a, a.__data__, c, l) && i.push(a);
        }
        return Jt(e);
      };
      function St(t) {
        return function() {
          return Fe(this, t);
        };
      }
      $t.order = function() {
        for (var t = -1, e = this.length; ++t < e; )
          for (var i = this[t], o = i.length - 1, a = i[o], l; --o >= 0; )
            (l = i[o]) && (a && a !== l.nextSibling && a.parentNode.insertBefore(l, a), a = l);
        return this;
      }, $t.sort = function(t) {
        t = ke.apply(this, arguments);
        for (var e = -1, i = this.length; ++e < i; ) this[e].sort(t);
        return this.order();
      };
      function ke(t) {
        return arguments.length || (t = M), function(e, i) {
          return e && i ? t(e.__data__, i.__data__) : !e - !i;
        };
      }
      $t.each = function(t) {
        return ue(this, function(e, i, o) {
          t.call(e, e.__data__, i, o);
        });
      };
      function ue(t, e) {
        for (var i = 0, o = t.length; i < o; i++)
          for (var a = t[i], l = 0, d = a.length, c; l < d; l++)
            (c = a[l]) && e(c, l, i);
        return t;
      }
      $t.call = function(t) {
        var e = u(arguments);
        return t.apply(e[0] = this, e), this;
      }, $t.empty = function() {
        return !this.node();
      }, $t.node = function() {
        for (var t = 0, e = this.length; t < e; t++)
          for (var i = this[t], o = 0, a = i.length; o < a; o++) {
            var l = i[o];
            if (l) return l;
          }
        return null;
      }, $t.size = function() {
        var t = 0;
        return ue(this, function() {
          ++t;
        }), t;
      };
      function He(t) {
        return Kt(t, _n), t;
      }
      var _n = [];
      n.selection.enter = He, n.selection.enter.prototype = _n, _n.append = $t.append, _n.empty = $t.empty, _n.node = $t.node, _n.call = $t.call, _n.size = $t.size, _n.select = function(t) {
        for (var e = [], i, o, a, l, d, c = -1, h = this.length; ++c < h; ) {
          a = (l = this[c]).update, e.push(i = []), i.parentNode = l.parentNode;
          for (var m = -1, g = l.length; ++m < g; )
            (d = l[m]) ? (i.push(a[m] = o = t.call(l.parentNode, d.__data__, m, c)), o.__data__ = d.__data__) : i.push(null);
        }
        return Jt(e);
      }, _n.insert = function(t, e) {
        return arguments.length < 2 && (e = Un(this)), $t.insert.call(this, t, e);
      };
      function Un(t) {
        var e, i;
        return function(o, a, l) {
          var d = t[l].update, c = d.length, h;
          for (l != i && (i = l, e = 0), a >= e && (e = a + 1); !(h = d[e]) && ++e < c; ) ;
          return h;
        };
      }
      n.select = function(t) {
        var e;
        return typeof t == "string" ? (e = [Vt(t, f)], e.parentNode = f.documentElement) : (e = [t], e.parentNode = p(t)), Jt([e]);
      }, n.selectAll = function(t) {
        var e;
        return typeof t == "string" ? (e = u(Ke(t, f)), e.parentNode = f.documentElement) : (e = u(t), e.parentNode = null), Jt([e]);
      }, $t.on = function(t, e, i) {
        var o = arguments.length;
        if (o < 3) {
          if (typeof t != "string") {
            o < 2 && (e = !1);
            for (i in t) this.each(Vr(i, t[i], e));
            return this;
          }
          if (o < 2) return (o = this.node()["__on" + t]) && o._;
          i = !1;
        }
        return this.each(Vr(t, e, i));
      };
      function Vr(t, e, i) {
        var o = "__on" + t, a = t.indexOf("."), l = _i;
        a > 0 && (t = t.slice(0, a));
        var d = Wr.get(t);
        d && (t = d, l = Gi);
        function c() {
          var g = this[o];
          g && (this.removeEventListener(t, g, g.$), delete this[o]);
        }
        function h() {
          var g = l(e, u(arguments));
          c.call(this), this.addEventListener(t, this[o] = g, g.$ = i), g._ = e;
        }
        function m() {
          var g = new RegExp("^__on([^.]+)" + n.requote(t) + "$"), y;
          for (var v in this)
            if (y = v.match(g)) {
              var x = this[v];
              this.removeEventListener(y[1], x, x.$), delete this[v];
            }
        }
        return a ? e ? h : c : e ? Ht : m;
      }
      var Wr = n.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      f && Wr.forEach(function(t) {
        "on" + t in f && Wr.remove(t);
      });
      function _i(t, e) {
        return function(i) {
          var o = n.event;
          n.event = i, e[0] = this.__data__;
          try {
            t.apply(this, e);
          } finally {
            n.event = o;
          }
        };
      }
      function Gi(t, e) {
        var i = _i(t, e);
        return function(o) {
          var a = this, l = o.relatedTarget;
          (!l || l !== a && !(l.compareDocumentPosition(a) & 8)) && i.call(a, o);
        };
      }
      var Wn, Ji = 0;
      function Yr(t) {
        var e = ".dragsuppress-" + ++Ji, i = "click" + e, o = n.select(b(t)).on("touchmove" + e, ge).on("dragstart" + e, ge).on("selectstart" + e, ge);
        if (Wn == null && (Wn = "onselectstart" in t ? !1 : we(t.style, "userSelect")), Wn) {
          var a = p(t).style, l = a[Wn];
          a[Wn] = "none";
        }
        return function(d) {
          if (o.on(e, null), Wn && (a[Wn] = l), d) {
            var c = function() {
              o.on(i, null);
            };
            o.on(i, function() {
              ge(), c();
            }, !0), setTimeout(c, 0);
          }
        };
      }
      n.mouse = function(t) {
        return yi(t, jt());
      };
      var Yn = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function yi(t, e) {
        e.changedTouches && (e = e.changedTouches[0]);
        var i = t.ownerSVGElement || t;
        if (i.createSVGPoint) {
          var o = i.createSVGPoint();
          if (Yn < 0) {
            var a = b(t);
            if (a.scrollX || a.scrollY) {
              i = n.select("body").append("svg").style({
                position: "absolute",
                top: 0,
                left: 0,
                margin: 0,
                padding: 0,
                border: "none"
              }, "important");
              var l = i[0][0].getScreenCTM();
              Yn = !(l.f || l.e), i.remove();
            }
          }
          return Yn ? (o.x = e.pageX, o.y = e.pageY) : (o.x = e.clientX, o.y = e.clientY), o = o.matrixTransform(t.getScreenCTM().inverse()), [o.x, o.y];
        }
        var d = t.getBoundingClientRect();
        return [e.clientX - d.left - t.clientLeft, e.clientY - d.top - t.clientTop];
      }
      n.touch = function(t, e, i) {
        if (arguments.length < 3 && (i = e, e = jt().changedTouches), e) {
          for (var o = 0, a = e.length, l; o < a; ++o)
            if ((l = e[o]).identifier === i)
              return yi(t, l);
        }
      }, n.behavior.drag = function() {
        var t = Wt(a, "drag", "dragstart", "dragend"), e = null, i = l(Ht, n.mouse, b, "mousemove", "mouseup"), o = l(xs, n.touch, Lt, "touchmove", "touchend");
        function a() {
          this.on("mousedown.drag", i).on("touchstart.drag", o);
        }
        function l(d, c, h, m, g) {
          return function() {
            var y = this, v = n.event.target.correspondingElement || n.event.target, x = y.parentNode, N = t.of(y, arguments), E = 0, k = d(), C = ".drag" + (k == null ? "" : "-" + k), O, A = n.select(h(v)).on(m + C, K).on(g + C, H), R = Yr(v), X = c(x, k);
            e ? (O = e.apply(y, arguments), O = [O.x - X[0], O.y - X[1]]) : O = [0, 0], N({
              type: "dragstart"
            });
            function K() {
              var j = c(x, k), ut, pt;
              j && (ut = j[0] - X[0], pt = j[1] - X[1], E |= ut | pt, X = j, N({
                type: "drag",
                x: j[0] + O[0],
                y: j[1] + O[1],
                dx: ut,
                dy: pt
              }));
            }
            function H() {
              c(x, k) && (A.on(m + C, null).on(g + C, null), R(E), N({
                type: "dragend"
              }));
            }
          };
        }
        return a.origin = function(d) {
          return arguments.length ? (e = d, a) : e;
        }, n.rebind(a, t, "on");
      };
      function xs() {
        return n.event.changedTouches[0].identifier;
      }
      n.touches = function(t, e) {
        return arguments.length < 2 && (e = jt().touches), e ? u(e).map(function(i) {
          var o = yi(t, i);
          return o.identifier = i.identifier, o;
        }) : [];
      };
      var Ct = 1e-6, vr = Ct * Ct, qt = Math.PI, fn = 2 * qt, Y = fn - Ct, st = qt / 2, B = qt / 180, V = 180 / qt;
      function Tt(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function Dt(t, e, i) {
        return (e[0] - t[0]) * (i[1] - t[1]) - (e[1] - t[1]) * (i[0] - t[0]);
      }
      function Ut(t) {
        return t > 1 ? 0 : t < -1 ? qt : Math.acos(t);
      }
      function Zt(t) {
        return t > 1 ? st : t < -1 ? -st : Math.asin(t);
      }
      function Ee(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function ze(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function en(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function de(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var Ue = Math.SQRT2, nn = 2, wr = 4;
      n.interpolateZoom = function(t, e) {
        var i = t[0], o = t[1], a = t[2], l = e[0], d = e[1], c = e[2], h = l - i, m = d - o, g = h * h + m * m, y, v;
        if (g < vr)
          v = Math.log(c / a) / Ue, y = function(O) {
            return [i + O * h, o + O * m, a * Math.exp(Ue * O * v)];
          };
        else {
          var x = Math.sqrt(g), N = (c * c - a * a + wr * g) / (2 * a * nn * x), E = (c * c - a * a - wr * g) / (2 * c * nn * x), k = Math.log(Math.sqrt(N * N + 1) - N), C = Math.log(Math.sqrt(E * E + 1) - E);
          v = (C - k) / Ue, y = function(O) {
            var A = O * v, R = ze(k), X = a / (nn * x) * (R * en(Ue * A + k) - Ee(k));
            return [i + X * h, o + X * m, a * R / ze(Ue * A + k)];
          };
        }
        return y.duration = v * 1e3, y;
      }, n.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, e, i, o, a = [960, 500], l = Er, d = 250, c = 0, h = "mousedown.zoom", m = "mousemove.zoom", g = "mouseup.zoom", y, v = "touchstart.zoom", x, N = Wt(A, "zoomstart", "zoom", "zoomend"), E, k, C, O;
        _t || (_t = "onwheel" in f ? (Sr = function() {
          return -n.event.deltaY * (n.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in f ? (Sr = function() {
          return n.event.wheelDelta;
        }, "mousewheel") : (Sr = function() {
          return -n.event.detail;
        }, "MozMousePixelScroll"));
        function A(tt) {
          tt.on(h, Et).on(_t + ".zoom", ft).on("dblclick.zoom", bt).on(v, Q);
        }
        A.event = function(tt) {
          tt.each(function() {
            var mt = N.of(this, arguments), Rt = t;
            Or ? n.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, pt(mt);
            }).tween("zoom:zoom", function() {
              var Bt = a[0], Yt = a[1], oe = i ? i[0] : Bt / 2, pe = i ? i[1] : Yt / 2, on = n.interpolateZoom([(oe - t.x) / t.k, (pe - t.y) / t.k, Bt / t.k], [(oe - Rt.x) / Rt.k, (pe - Rt.y) / Rt.k, Bt / Rt.k]);
              return function(pn) {
                var sn = on(pn), vn = Bt / sn[2];
                this.__chart__ = t = {
                  x: oe - sn[0] * vn,
                  y: pe - sn[1] * vn,
                  k: vn
                }, xt(mt);
              };
            }).each("interrupt.zoom", function() {
              yt(mt);
            }).each("end.zoom", function() {
              yt(mt);
            }) : (this.__chart__ = t, pt(mt), xt(mt), yt(mt));
          });
        }, A.translate = function(tt) {
          return arguments.length ? (t = {
            x: +tt[0],
            y: +tt[1],
            k: t.k
          }, ut(), A) : [t.x, t.y];
        }, A.scale = function(tt) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, K(+tt), ut(), A) : t.k;
        }, A.scaleExtent = function(tt) {
          return arguments.length ? (l = tt == null ? Er : [+tt[0], +tt[1]], A) : l;
        }, A.center = function(tt) {
          return arguments.length ? (o = tt && [+tt[0], +tt[1]], A) : o;
        }, A.size = function(tt) {
          return arguments.length ? (a = tt && [+tt[0], +tt[1]], A) : a;
        }, A.duration = function(tt) {
          return arguments.length ? (d = +tt, A) : d;
        }, A.x = function(tt) {
          return arguments.length ? (k = tt, E = tt.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, A) : k;
        }, A.y = function(tt) {
          return arguments.length ? (O = tt, C = tt.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, A) : O;
        };
        function R(tt) {
          return [(tt[0] - t.x) / t.k, (tt[1] - t.y) / t.k];
        }
        function X(tt) {
          return [tt[0] * t.k + t.x, tt[1] * t.k + t.y];
        }
        function K(tt) {
          t.k = Math.max(l[0], Math.min(l[1], tt));
        }
        function H(tt, mt) {
          mt = X(mt), t.x += tt[0] - mt[0], t.y += tt[1] - mt[1];
        }
        function j(tt, mt, Rt, Bt) {
          tt.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, K(Math.pow(2, Bt)), H(i = mt, Rt), tt = n.select(tt), d > 0 && (tt = tt.transition().duration(d)), tt.call(A.event);
        }
        function ut() {
          k && k.domain(E.range().map(function(tt) {
            return (tt - t.x) / t.k;
          }).map(E.invert)), O && O.domain(C.range().map(function(tt) {
            return (tt - t.y) / t.k;
          }).map(C.invert));
        }
        function pt(tt) {
          c++ || tt({
            type: "zoomstart"
          });
        }
        function xt(tt) {
          ut(), tt({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function yt(tt) {
          --c || (tt({
            type: "zoomend"
          }), i = null);
        }
        function Et() {
          var tt = this, mt = N.of(tt, arguments), Rt = 0, Bt = n.select(b(tt)).on(m, pe).on(g, on), Yt = R(n.mouse(tt)), oe = Yr(tt);
          jo.call(tt), pt(mt);
          function pe() {
            Rt = 1, H(n.mouse(tt), Yt), xt(mt);
          }
          function on() {
            Bt.on(m, null).on(g, null), oe(Rt), yt(mt);
          }
        }
        function Q() {
          var tt = this, mt = N.of(tt, arguments), Rt = {}, Bt = 0, Yt, oe = ".zoom-" + n.event.changedTouches[0].identifier, pe = "touchmove" + oe, on = "touchend" + oe, pn = [], sn = n.select(tt), vn = Yr(tt);
          wn(), pt(mt), sn.on(h, null).on(v, wn);
          function Je() {
            var Vn = n.touches(tt);
            return Yt = t.k, Vn.forEach(function(Ve) {
              Ve.identifier in Rt && (Rt[Ve.identifier] = R(Ve));
            }), Vn;
          }
          function wn() {
            var Vn = n.event.target;
            n.select(Vn).on(pe, Ir).on(on, eg), pn.push(Vn);
            for (var Ve = n.event.changedTouches, On = 0, Jn = Ve.length; On < Jn; ++On)
              Rt[Ve[On].identifier] = null;
            var Ln = Je(), li = Date.now();
            if (Ln.length === 1) {
              if (li - x < 500) {
                var Pr = Ln[0];
                j(tt, Pr, Rt[Pr.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), ge();
              }
              x = li;
            } else if (Ln.length > 1) {
              var Pr = Ln[0], mr = Ln[1], Wo = Pr[0] - mr[0], Dc = Pr[1] - mr[1];
              Bt = Wo * Wo + Dc * Dc;
            }
          }
          function Ir() {
            var Vn = n.touches(tt), Ve, On, Jn, Ln;
            jo.call(tt);
            for (var li = 0, Pr = Vn.length; li < Pr; ++li, Ln = null)
              if (Jn = Vn[li], Ln = Rt[Jn.identifier]) {
                if (On) break;
                Ve = Jn, On = Ln;
              }
            if (Ln) {
              var mr = (mr = Jn[0] - Ve[0]) * mr + (mr = Jn[1] - Ve[1]) * mr, Wo = Bt && Math.sqrt(mr / Bt);
              Ve = [(Ve[0] + Jn[0]) / 2, (Ve[1] + Jn[1]) / 2], On = [(On[0] + Ln[0]) / 2, (On[1] + Ln[1]) / 2], K(Wo * Yt);
            }
            x = null, H(Ve, On), xt(mt);
          }
          function eg() {
            if (n.event.touches.length) {
              for (var Vn = n.event.changedTouches, Ve = 0, On = Vn.length; Ve < On; ++Ve)
                delete Rt[Vn[Ve].identifier];
              for (var Jn in Rt)
                return void Je();
            }
            n.selectAll(pn).on(oe, null), sn.on(h, Et).on(v, Q), vn(), yt(mt);
          }
        }
        function ft() {
          var tt = N.of(this, arguments);
          y ? clearTimeout(y) : (jo.call(this), e = R(i = o || n.mouse(this)), pt(tt)), y = setTimeout(function() {
            y = null, yt(tt);
          }, 50), ge(), K(Math.pow(2, Sr() * 2e-3) * t.k), H(i, e), xt(tt);
        }
        function bt() {
          var tt = n.mouse(this), mt = Math.log(t.k) / Math.LN2;
          j(this, tt, R(tt), n.event.shiftKey ? Math.ceil(mt) - 1 : Math.floor(mt) + 1);
        }
        return n.rebind(A, N, "on");
      };
      var Er = [0, 1 / 0], Sr, _t;
      n.color = te;
      function te() {
      }
      te.prototype.toString = function() {
        return this.rgb() + "";
      }, n.hsl = ve;
      function ve(t, e, i) {
        return this instanceof ve ? (this.h = +t, this.s = +e, void (this.l = +i)) : arguments.length < 2 ? t instanceof ve ? new ve(t.h, t.s, t.l) : Nl("" + t, Ol, ve) : new ve(t, e, i);
      }
      var Bn = ve.prototype = new te();
      Bn.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new ve(this.h, this.s, this.l / t);
      }, Bn.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new ve(this.h, this.s, t * this.l);
      }, Bn.rgb = function() {
        return rn(this.h, this.s, this.l);
      };
      function rn(t, e, i) {
        var o, a;
        t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, e = isNaN(e) || e < 0 ? 0 : e > 1 ? 1 : e, i = i < 0 ? 0 : i > 1 ? 1 : i, a = i <= 0.5 ? i * (1 + e) : i + e - i * e, o = 2 * i - a;
        function l(c) {
          return c > 360 ? c -= 360 : c < 0 && (c += 360), c < 60 ? o + (a - o) * c / 60 : c < 180 ? a : c < 240 ? o + (a - o) * (240 - c) / 60 : o;
        }
        function d(c) {
          return Math.round(l(c) * 255);
        }
        return new yn(d(t + 120), d(t), d(t - 120));
      }
      n.hcl = dn;
      function dn(t, e, i) {
        return this instanceof dn ? (this.h = +t, this.c = +e, void (this.l = +i)) : arguments.length < 2 ? t instanceof dn ? new dn(t.h, t.c, t.l) : t instanceof le ? Tl(t.l, t.a, t.b) : Tl((t = Ll((t = n.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new dn(t, e, i);
      }
      var Ie = dn.prototype = new te();
      Ie.brighter = function(t) {
        return new dn(this.h, this.c, Math.min(100, this.l + xn * (arguments.length ? t : 1)));
      }, Ie.darker = function(t) {
        return new dn(this.h, this.c, Math.max(0, this.l - xn * (arguments.length ? t : 1)));
      }, Ie.rgb = function() {
        return he(this.h, this.c, this.l).rgb();
      };
      function he(t, e, i) {
        return isNaN(t) && (t = 0), isNaN(e) && (e = 0), new le(i, Math.cos(t *= B) * e, Math.sin(t) * e);
      }
      n.lab = le;
      function le(t, e, i) {
        return this instanceof le ? (this.l = +t, this.a = +e, void (this.b = +i)) : arguments.length < 2 ? t instanceof le ? new le(t.l, t.a, t.b) : t instanceof dn ? he(t.h, t.c, t.l) : Ll((t = yn(t)).r, t.g, t.b) : new le(t, e, i);
      }
      var xn = 18, vi = 0.95047, Kn = 1, Kr = 1.08883, Cs = le.prototype = new te();
      Cs.brighter = function(t) {
        return new le(Math.min(100, this.l + xn * (arguments.length ? t : 1)), this.a, this.b);
      }, Cs.darker = function(t) {
        return new le(Math.max(0, this.l - xn * (arguments.length ? t : 1)), this.a, this.b);
      }, Cs.rgb = function() {
        return Al(this.l, this.a, this.b);
      };
      function Al(t, e, i) {
        var o = (t + 16) / 116, a = o + e / 500, l = o - i / 200;
        return a = Ms(a) * vi, o = Ms(o) * Kn, l = Ms(l) * Kr, new yn(Ts(3.2404542 * a - 1.5371385 * o - 0.4985314 * l), Ts(-0.969266 * a + 1.8760108 * o + 0.041556 * l), Ts(0.0556434 * a - 0.2040259 * o + 1.0572252 * l));
      }
      function Tl(t, e, i) {
        return t > 0 ? new dn(Math.atan2(i, e) * V, Math.sqrt(e * e + i * i), t) : new dn(NaN, NaN, t);
      }
      function Ms(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function As(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function Ts(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      n.rgb = yn;
      function yn(t, e, i) {
        return this instanceof yn ? (this.r = ~~t, this.g = ~~e, void (this.b = ~~i)) : arguments.length < 2 ? t instanceof yn ? new yn(t.r, t.g, t.b) : Nl("" + t, yn, rn) : new yn(t, e, i);
      }
      function Rl(t) {
        return new yn(t >> 16, t >> 8 & 255, t & 255);
      }
      function Qi(t) {
        return Rl(t) + "";
      }
      var Zi = yn.prototype = new te();
      Zi.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var e = this.r, i = this.g, o = this.b, a = 30;
        return !e && !i && !o ? new yn(a, a, a) : (e && e < a && (e = a), i && i < a && (i = a), o && o < a && (o = a), new yn(Math.min(255, e / t), Math.min(255, i / t), Math.min(255, o / t)));
      }, Zi.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new yn(t * this.r, t * this.g, t * this.b);
      }, Zi.hsl = function() {
        return Ol(this.r, this.g, this.b);
      }, Zi.toString = function() {
        return "#" + Xr(this.r) + Xr(this.g) + Xr(this.b);
      };
      function Xr(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function Nl(t, e, i) {
        var o = 0, a = 0, l = 0, d, c, h;
        if (d = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), d)
          switch (c = d[2].split(","), d[1]) {
            case "hsl":
              return i(parseFloat(c[0]), parseFloat(c[1]) / 100, parseFloat(c[2]) / 100);
            case "rgb":
              return e(Ns(c[0]), Ns(c[1]), Ns(c[2]));
          }
        return (h = to.get(t)) ? e(h.r, h.g, h.b) : (t != null && t.charAt(0) === "#" && !isNaN(h = parseInt(t.slice(1), 16)) && (t.length === 4 ? (o = (h & 3840) >> 4, o = o >> 4 | o, a = h & 240, a = a >> 4 | a, l = h & 15, l = l << 4 | l) : t.length === 7 && (o = (h & 16711680) >> 16, a = (h & 65280) >> 8, l = h & 255)), e(o, a, l));
      }
      function Ol(t, e, i) {
        var o = Math.min(t /= 255, e /= 255, i /= 255), a = Math.max(t, e, i), l = a - o, d, c, h = (a + o) / 2;
        return l ? (c = h < 0.5 ? l / (a + o) : l / (2 - a - o), t == a ? d = (e - i) / l + (e < i ? 6 : 0) : e == a ? d = (i - t) / l + 2 : d = (t - e) / l + 4, d *= 60) : (d = NaN, c = h > 0 && h < 1 ? 0 : d), new ve(d, c, h);
      }
      function Ll(t, e, i) {
        t = Rs(t), e = Rs(e), i = Rs(i);
        var o = As((0.4124564 * t + 0.3575761 * e + 0.1804375 * i) / vi), a = As((0.2126729 * t + 0.7151522 * e + 0.072175 * i) / Kn), l = As((0.0193339 * t + 0.119192 * e + 0.9503041 * i) / Kr);
        return le(116 * a - 16, 500 * (o - a), 200 * (a - l));
      }
      function Rs(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function Ns(t) {
        var e = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(e * 2.55) : e;
      }
      var to = n.map({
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
      to.forEach(function(t, e) {
        to.set(t, Rl(e));
      });
      function ce(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      n.functor = ce, n.xhr = Os(Lt);
      function Os(t) {
        return function(e, i, o) {
          return arguments.length === 2 && typeof i == "function" && (o = i, i = null), eo(e, i, t, o);
        };
      }
      function eo(t, e, i, o) {
        var a = {}, l = n.dispatch("beforesend", "progress", "load", "error"), d = {}, c = new XMLHttpRequest(), h = null;
        this.XDomainRequest && !("withCredentials" in c) && /^(http(s)?:)?\/\//.test(t) && (c = new XDomainRequest()), "onload" in c ? c.onload = c.onerror = m : c.onreadystatechange = function() {
          c.readyState > 3 && m();
        };
        function m() {
          var g = c.status, y;
          if (!g && mh(c) || g >= 200 && g < 300 || g === 304) {
            try {
              y = i.call(a, c);
            } catch (v) {
              l.error.call(a, v);
              return;
            }
            l.load.call(a, y);
          } else
            l.error.call(a, c);
        }
        return c.onprogress = function(g) {
          var y = n.event;
          n.event = g;
          try {
            l.progress.call(a, c);
          } finally {
            n.event = y;
          }
        }, a.header = function(g, y) {
          return g = (g + "").toLowerCase(), arguments.length < 2 ? d[g] : (y == null ? delete d[g] : d[g] = y + "", a);
        }, a.mimeType = function(g) {
          return arguments.length ? (e = g == null ? null : g + "", a) : e;
        }, a.responseType = function(g) {
          return arguments.length ? (h = g, a) : h;
        }, a.response = function(g) {
          return i = g, a;
        }, ["get", "post"].forEach(function(g) {
          a[g] = function() {
            return a.send.apply(a, [g].concat(u(arguments)));
          };
        }), a.send = function(g, y, v) {
          if (arguments.length === 2 && typeof y == "function" && (v = y, y = null), c.open(g, t, !0), e != null && !("accept" in d) && (d.accept = e + ",*/*"), c.setRequestHeader) for (var x in d) c.setRequestHeader(x, d[x]);
          return e != null && c.overrideMimeType && c.overrideMimeType(e), h != null && (c.responseType = h), v != null && a.on("error", v).on("load", function(N) {
            v(null, N);
          }), l.beforesend.call(a, c), c.send(y ?? null), a;
        }, a.abort = function() {
          return c.abort(), a;
        }, n.rebind(a, l, "on"), o == null ? a : a.get(ph(o));
      }
      function ph(t) {
        return t.length === 1 ? function(e, i) {
          t(e == null ? i : null);
        } : t;
      }
      function mh(t) {
        var e = t.responseType;
        return e && e !== "text" ? t.response : t.responseText;
      }
      n.dsv = function(t, e) {
        var i = new RegExp('["' + t + `
]`), o = t.charCodeAt(0);
        function a(m, g, y) {
          arguments.length < 3 && (y = g, g = null);
          var v = eo(m, e, g == null ? l : d(g), y);
          return v.row = function(x) {
            return arguments.length ? v.response((g = x) == null ? l : d(x)) : g;
          }, v;
        }
        function l(m) {
          return a.parse(m.responseText);
        }
        function d(m) {
          return function(g) {
            return a.parse(g.responseText, m);
          };
        }
        a.parse = function(m, g) {
          var y;
          return a.parseRows(m, function(v, x) {
            if (y) return y(v, x - 1);
            var N = new Function("d", "return {" + v.map(function(E, k) {
              return JSON.stringify(E) + ": d[" + k + "]";
            }).join(",") + "}");
            y = g ? function(E, k) {
              return g(N(E), k);
            } : N;
          });
        }, a.parseRows = function(m, g) {
          var y = {}, v = {}, x = [], N = m.length, E = 0, k = 0, C, O;
          function A() {
            if (E >= N) return v;
            if (O) return O = !1, y;
            var X = E;
            if (m.charCodeAt(X) === 34) {
              for (var K = X; K++ < N; )
                if (m.charCodeAt(K) === 34) {
                  if (m.charCodeAt(K + 1) !== 34) break;
                  ++K;
                }
              E = K + 2;
              var H = m.charCodeAt(K + 1);
              return H === 13 ? (O = !0, m.charCodeAt(K + 2) === 10 && ++E) : H === 10 && (O = !0), m.slice(X + 1, K).replace(/""/g, '"');
            }
            for (; E < N; ) {
              var H = m.charCodeAt(E++), j = 1;
              if (H === 10) O = !0;
              else if (H === 13)
                O = !0, m.charCodeAt(E) === 10 && (++E, ++j);
              else if (H !== o) continue;
              return m.slice(X, E - j);
            }
            return m.slice(X);
          }
          for (; (C = A()) !== v; ) {
            for (var R = []; C !== y && C !== v; )
              R.push(C), C = A();
            g && (R = g(R, k++)) == null || x.push(R);
          }
          return x;
        }, a.format = function(m) {
          if (Array.isArray(m[0])) return a.formatRows(m);
          var g = new Pt(), y = [];
          return m.forEach(function(v) {
            for (var x in v)
              g.has(x) || y.push(g.add(x));
          }), [y.map(h).join(t)].concat(m.map(function(v) {
            return y.map(function(x) {
              return h(v[x]);
            }).join(t);
          })).join(`
`);
        }, a.formatRows = function(m) {
          return m.map(c).join(`
`);
        };
        function c(m) {
          return m.map(h).join(t);
        }
        function h(m) {
          return i.test(m) ? '"' + m.replace(/\"/g, '""') + '"' : m;
        }
        return a;
      }, n.csv = n.dsv(",", "text/csv"), n.tsv = n.dsv("	", "text/tab-separated-values");
      var no, ro, io, oo, Il = this[we(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      n.timer = function() {
        so.apply(this, arguments);
      };
      function so(t, e, i) {
        var o = arguments.length;
        o < 2 && (e = 0), o < 3 && (i = Date.now());
        var a = i + e, l = {
          c: t,
          t: a,
          n: null
        };
        return ro ? ro.n = l : no = l, ro = l, io || (oo = clearTimeout(oo), io = 1, Il(Ls)), l;
      }
      function Ls() {
        var t = Pl(), e = Dl() - t;
        e > 24 ? (isFinite(e) && (clearTimeout(oo), oo = setTimeout(Ls, e)), io = 0) : (io = 1, Il(Ls));
      }
      n.timer.flush = function() {
        Pl(), Dl();
      };
      function Pl() {
        for (var t = Date.now(), e = no; e; )
          t >= e.t && e.c(t - e.t) && (e.c = null), e = e.n;
        return t;
      }
      function Dl() {
        for (var t, e = no, i = 1 / 0; e; )
          e.c ? (e.t < i && (i = e.t), e = (t = e).n) : e = t ? t.n = e.n : no = e.n;
        return ro = t, i;
      }
      function Is(t, e) {
        return e - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      n.round = function(t, e) {
        return e ? Math.round(t * (e = Math.pow(10, e))) / e : Math.round(t);
      };
      var gh = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(bh);
      n.formatPrefix = function(t, e) {
        var i = 0;
        return (t = +t) && (t < 0 && (t *= -1), e && (t = n.round(t, Is(t, e))), i = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), i = Math.max(-24, Math.min(24, Math.floor((i - 1) / 3) * 3))), gh[8 + i / 3];
      };
      function bh(t, e) {
        var i = Math.pow(10, D(8 - e) * 3);
        return {
          scale: e > 8 ? function(o) {
            return o / i;
          } : function(o) {
            return o * i;
          },
          symbol: t
        };
      }
      function _h(t) {
        var e = t.decimal, i = t.thousands, o = t.grouping, a = t.currency, l = o && i ? function(d, c) {
          for (var h = d.length, m = [], g = 0, y = o[0], v = 0; h > 0 && y > 0 && (v + y + 1 > c && (y = Math.max(1, c - v)), m.push(d.substring(h -= y, h + y)), !((v += y + 1) > c)); )
            y = o[g = (g + 1) % o.length];
          return m.reverse().join(i);
        } : Lt;
        return function(d) {
          var c = Fl.exec(d), h = c[1] || " ", m = c[2] || ">", g = c[3] || "-", y = c[4] || "", v = c[5], x = +c[6], N = c[7], E = c[8], k = c[9], C = 1, O = "", A = "", R = !1, X = !0;
          switch (E && (E = +E.substring(1)), (v || h === "0" && m === "=") && (v = h = "0", m = "="), k) {
            case "n":
              N = !0, k = "g";
              break;
            case "%":
              C = 100, A = "%", k = "f";
              break;
            case "p":
              C = 100, A = "%", k = "r";
              break;
            case "b":
            case "o":
            case "x":
            case "X":
              y === "#" && (O = "0" + k.toLowerCase());
            case "c":
              X = !1;
            case "d":
              R = !0, E = 0;
              break;
            case "s":
              C = -1, k = "r";
              break;
          }
          y === "$" && (O = a[0], A = a[1]), k == "r" && !E && (k = "g"), E != null && (k == "g" ? E = Math.max(1, Math.min(21, E)) : (k == "e" || k == "f") && (E = Math.max(0, Math.min(20, E)))), k = yh.get(k) || vh;
          var K = v && N;
          return function(H) {
            var j = A;
            if (R && H % 1) return "";
            var ut = H < 0 || H === 0 && 1 / H < 0 ? (H = -H, "-") : g === "-" ? "" : g;
            if (C < 0) {
              var pt = n.formatPrefix(H, E);
              H = pt.scale(H), j = pt.symbol + A;
            } else
              H *= C;
            H = k(H, E);
            var xt = H.lastIndexOf("."), yt, Et;
            if (xt < 0) {
              var Q = X ? H.lastIndexOf("e") : -1;
              Q < 0 ? (yt = H, Et = "") : (yt = H.substring(0, Q), Et = H.substring(Q));
            } else
              yt = H.substring(0, xt), Et = e + H.substring(xt + 1);
            !v && N && (yt = l(yt, 1 / 0));
            var ft = O.length + yt.length + Et.length + (K ? 0 : ut.length), bt = ft < x ? new Array(ft = x - ft + 1).join(h) : "";
            return K && (yt = l(bt + yt, bt.length ? x - Et.length : 1 / 0)), ut += O, H = yt + Et, (m === "<" ? ut + H + bt : m === ">" ? bt + ut + H : m === "^" ? bt.substring(0, ft >>= 1) + ut + H + bt.substring(ft) : ut + (K ? H : bt + H)) + j;
          };
        };
      }
      var Fl = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, yh = n.map({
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
          return (t = n.round(t, Is(t, e))).toFixed(Math.max(0, Math.min(20, Is(t * (1 + 1e-15), e))));
        }
      });
      function vh(t) {
        return t + "";
      }
      var Nt = n.time = {}, Ge = Date;
      function er() {
        this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
      }
      er.prototype = {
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
          nr.setUTCDate.apply(this._, arguments);
        },
        setDay: function() {
          nr.setUTCDay.apply(this._, arguments);
        },
        setFullYear: function() {
          nr.setUTCFullYear.apply(this._, arguments);
        },
        setHours: function() {
          nr.setUTCHours.apply(this._, arguments);
        },
        setMilliseconds: function() {
          nr.setUTCMilliseconds.apply(this._, arguments);
        },
        setMinutes: function() {
          nr.setUTCMinutes.apply(this._, arguments);
        },
        setMonth: function() {
          nr.setUTCMonth.apply(this._, arguments);
        },
        setSeconds: function() {
          nr.setUTCSeconds.apply(this._, arguments);
        },
        setTime: function() {
          nr.setTime.apply(this._, arguments);
        }
      };
      var nr = Date.prototype;
      function kr(t, e, i) {
        function o(m) {
          var g = t(m), y = l(g, 1);
          return m - g < y - m ? g : y;
        }
        function a(m) {
          return e(m = t(new Ge(m - 1)), 1), m;
        }
        function l(m, g) {
          return e(m = new Ge(+m), g), m;
        }
        function d(m, g, y) {
          var v = a(m), x = [];
          if (y > 1)
            for (; v < g; )
              i(v) % y || x.push(/* @__PURE__ */ new Date(+v)), e(v, 1);
          else
            for (; v < g; ) x.push(/* @__PURE__ */ new Date(+v)), e(v, 1);
          return x;
        }
        function c(m, g, y) {
          try {
            Ge = er;
            var v = new er();
            return v._ = m, d(v, g, y);
          } finally {
            Ge = Date;
          }
        }
        t.floor = t, t.round = o, t.ceil = a, t.offset = l, t.range = d;
        var h = t.utc = ao(t);
        return h.floor = h, h.round = ao(o), h.ceil = ao(a), h.offset = ao(l), h.range = c, t;
      }
      function ao(t) {
        return function(e, i) {
          try {
            Ge = er;
            var o = new er();
            return o._ = e, t(o, i)._;
          } finally {
            Ge = Date;
          }
        };
      }
      Nt.year = kr(function(t) {
        return t = Nt.day(t), t.setMonth(0, 1), t;
      }, function(t, e) {
        t.setFullYear(t.getFullYear() + e);
      }, function(t) {
        return t.getFullYear();
      }), Nt.years = Nt.year.range, Nt.years.utc = Nt.year.utc.range, Nt.day = kr(function(t) {
        var e = new Ge(2e3, 0);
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
        var i = Nt[t] = kr(function(o) {
          return (o = Nt.day(o)).setDate(o.getDate() - (o.getDay() + e) % 7), o;
        }, function(o, a) {
          o.setDate(o.getDate() + Math.floor(a) * 7);
        }, function(o) {
          var a = Nt.year(o).getDay();
          return Math.floor((Nt.dayOfYear(o) + (a + e) % 7) / 7) - (a !== e);
        });
        Nt[t + "s"] = i.range, Nt[t + "s"].utc = i.utc.range, Nt[t + "OfYear"] = function(o) {
          var a = Nt.year(o).getDay();
          return Math.floor((Nt.dayOfYear(o) + (a + e) % 7) / 7);
        };
      }), Nt.week = Nt.sunday, Nt.weeks = Nt.sunday.range, Nt.weeks.utc = Nt.sunday.utc.range, Nt.weekOfYear = Nt.sundayOfYear;
      function wh(t) {
        var e = t.dateTime, i = t.date, o = t.time, a = t.periods, l = t.days, d = t.shortDays, c = t.months, h = t.shortMonths;
        function m(Q) {
          var ft = Q.length;
          function bt(tt) {
            for (var mt = [], Rt = -1, Bt = 0, Yt, oe, pe; ++Rt < ft; )
              Q.charCodeAt(Rt) === 37 && (mt.push(Q.slice(Bt, Rt)), (oe = $l[Yt = Q.charAt(++Rt)]) != null && (Yt = Q.charAt(++Rt)), (pe = R[Yt]) && (Yt = pe(tt, oe ?? (Yt === "e" ? " " : "0"))), mt.push(Yt), Bt = Rt + 1);
            return mt.push(Q.slice(Bt, Rt)), mt.join("");
          }
          return bt.parse = function(tt) {
            var mt = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, Rt = g(mt, Q, tt, 0);
            if (Rt != tt.length) return null;
            "p" in mt && (mt.H = mt.H % 12 + mt.p * 12);
            var Bt = mt.Z != null && Ge !== er, Yt = new (Bt ? er : Ge)();
            return "j" in mt ? Yt.setFullYear(mt.y, 0, mt.j) : "W" in mt || "U" in mt ? ("w" in mt || (mt.w = "W" in mt ? 1 : 0), Yt.setFullYear(mt.y, 0, 1), Yt.setFullYear(mt.y, 0, "W" in mt ? (mt.w + 6) % 7 + mt.W * 7 - (Yt.getDay() + 5) % 7 : mt.w + mt.U * 7 - (Yt.getDay() + 6) % 7)) : Yt.setFullYear(mt.y, mt.m, mt.d), Yt.setHours(mt.H + (mt.Z / 100 | 0), mt.M + mt.Z % 100, mt.S, mt.L), Bt ? Yt._ : Yt;
          }, bt.toString = function() {
            return Q;
          }, bt;
        }
        function g(Q, ft, bt, tt) {
          for (var mt, Rt, Bt, Yt = 0, oe = ft.length, pe = bt.length; Yt < oe; ) {
            if (tt >= pe) return -1;
            if (mt = ft.charCodeAt(Yt++), mt === 37) {
              if (Bt = ft.charAt(Yt++), Rt = X[Bt in $l ? ft.charAt(Yt++) : Bt], !Rt || (tt = Rt(Q, bt, tt)) < 0) return -1;
            } else if (mt != bt.charCodeAt(tt++))
              return -1;
          }
          return tt;
        }
        m.utc = function(Q) {
          var ft = m(Q);
          function bt(tt) {
            try {
              Ge = er;
              var mt = new Ge();
              return mt._ = tt, ft(mt);
            } finally {
              Ge = Date;
            }
          }
          return bt.parse = function(tt) {
            try {
              Ge = er;
              var mt = ft.parse(tt);
              return mt && mt._;
            } finally {
              Ge = Date;
            }
          }, bt.toString = ft.toString, bt;
        }, m.multi = m.utc.multi = Dh;
        var y = n.map(), v = lo(l), x = uo(l), N = lo(d), E = uo(d), k = lo(c), C = uo(c), O = lo(h), A = uo(h);
        a.forEach(function(Q, ft) {
          y.set(Q.toLowerCase(), ft);
        });
        var R = {
          a: function(Q) {
            return d[Q.getDay()];
          },
          A: function(Q) {
            return l[Q.getDay()];
          },
          b: function(Q) {
            return h[Q.getMonth()];
          },
          B: function(Q) {
            return c[Q.getMonth()];
          },
          c: m(e),
          d: function(Q, ft) {
            return hn(Q.getDate(), ft, 2);
          },
          e: function(Q, ft) {
            return hn(Q.getDate(), ft, 2);
          },
          H: function(Q, ft) {
            return hn(Q.getHours(), ft, 2);
          },
          I: function(Q, ft) {
            return hn(Q.getHours() % 12 || 12, ft, 2);
          },
          j: function(Q, ft) {
            return hn(1 + Nt.dayOfYear(Q), ft, 3);
          },
          L: function(Q, ft) {
            return hn(Q.getMilliseconds(), ft, 3);
          },
          m: function(Q, ft) {
            return hn(Q.getMonth() + 1, ft, 2);
          },
          M: function(Q, ft) {
            return hn(Q.getMinutes(), ft, 2);
          },
          p: function(Q) {
            return a[+(Q.getHours() >= 12)];
          },
          S: function(Q, ft) {
            return hn(Q.getSeconds(), ft, 2);
          },
          U: function(Q, ft) {
            return hn(Nt.sundayOfYear(Q), ft, 2);
          },
          w: function(Q) {
            return Q.getDay();
          },
          W: function(Q, ft) {
            return hn(Nt.mondayOfYear(Q), ft, 2);
          },
          x: m(i),
          X: m(o),
          y: function(Q, ft) {
            return hn(Q.getFullYear() % 100, ft, 2);
          },
          Y: function(Q, ft) {
            return hn(Q.getFullYear() % 1e4, ft, 4);
          },
          Z: Ih,
          "%": function() {
            return "%";
          }
        }, X = {
          a: K,
          A: H,
          b: j,
          B: ut,
          c: pt,
          d: Ul,
          e: Ul,
          H: Bl,
          I: Bl,
          j: Rh,
          L: Lh,
          m: Th,
          M: Nh,
          p: Et,
          S: Oh,
          U: Sh,
          w: Eh,
          W: kh,
          x: xt,
          X: yt,
          y: Ch,
          Y: xh,
          Z: Mh,
          "%": Ph
        };
        function K(Q, ft, bt) {
          N.lastIndex = 0;
          var tt = N.exec(ft.slice(bt));
          return tt ? (Q.w = E.get(tt[0].toLowerCase()), bt + tt[0].length) : -1;
        }
        function H(Q, ft, bt) {
          v.lastIndex = 0;
          var tt = v.exec(ft.slice(bt));
          return tt ? (Q.w = x.get(tt[0].toLowerCase()), bt + tt[0].length) : -1;
        }
        function j(Q, ft, bt) {
          O.lastIndex = 0;
          var tt = O.exec(ft.slice(bt));
          return tt ? (Q.m = A.get(tt[0].toLowerCase()), bt + tt[0].length) : -1;
        }
        function ut(Q, ft, bt) {
          k.lastIndex = 0;
          var tt = k.exec(ft.slice(bt));
          return tt ? (Q.m = C.get(tt[0].toLowerCase()), bt + tt[0].length) : -1;
        }
        function pt(Q, ft, bt) {
          return g(Q, R.c.toString(), ft, bt);
        }
        function xt(Q, ft, bt) {
          return g(Q, R.x.toString(), ft, bt);
        }
        function yt(Q, ft, bt) {
          return g(Q, R.X.toString(), ft, bt);
        }
        function Et(Q, ft, bt) {
          var tt = y.get(ft.slice(bt, bt += 2).toLowerCase());
          return tt == null ? -1 : (Q.p = tt, bt);
        }
        return m;
      }
      var $l = {
        "-": "",
        _: " ",
        0: "0"
      }, xe = /^\s*\d+/, zl = /^%/;
      function hn(t, e, i) {
        var o = t < 0 ? "-" : "", a = (o ? -t : t) + "", l = a.length;
        return o + (l < i ? new Array(i - l + 1).join(e) + a : a);
      }
      function lo(t) {
        return new RegExp("^(?:" + t.map(n.requote).join("|") + ")", "i");
      }
      function uo(t) {
        for (var e = new J(), i = -1, o = t.length; ++i < o; ) e.set(t[i].toLowerCase(), i);
        return e;
      }
      function Eh(t, e, i) {
        xe.lastIndex = 0;
        var o = xe.exec(e.slice(i, i + 1));
        return o ? (t.w = +o[0], i + o[0].length) : -1;
      }
      function Sh(t, e, i) {
        xe.lastIndex = 0;
        var o = xe.exec(e.slice(i));
        return o ? (t.U = +o[0], i + o[0].length) : -1;
      }
      function kh(t, e, i) {
        xe.lastIndex = 0;
        var o = xe.exec(e.slice(i));
        return o ? (t.W = +o[0], i + o[0].length) : -1;
      }
      function xh(t, e, i) {
        xe.lastIndex = 0;
        var o = xe.exec(e.slice(i, i + 4));
        return o ? (t.y = +o[0], i + o[0].length) : -1;
      }
      function Ch(t, e, i) {
        xe.lastIndex = 0;
        var o = xe.exec(e.slice(i, i + 2));
        return o ? (t.y = Ah(+o[0]), i + o[0].length) : -1;
      }
      function Mh(t, e, i) {
        return /^[+-]\d{4}$/.test(e = e.slice(i, i + 5)) ? (t.Z = -e, i + 5) : -1;
      }
      function Ah(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function Th(t, e, i) {
        xe.lastIndex = 0;
        var o = xe.exec(e.slice(i, i + 2));
        return o ? (t.m = o[0] - 1, i + o[0].length) : -1;
      }
      function Ul(t, e, i) {
        xe.lastIndex = 0;
        var o = xe.exec(e.slice(i, i + 2));
        return o ? (t.d = +o[0], i + o[0].length) : -1;
      }
      function Rh(t, e, i) {
        xe.lastIndex = 0;
        var o = xe.exec(e.slice(i, i + 3));
        return o ? (t.j = +o[0], i + o[0].length) : -1;
      }
      function Bl(t, e, i) {
        xe.lastIndex = 0;
        var o = xe.exec(e.slice(i, i + 2));
        return o ? (t.H = +o[0], i + o[0].length) : -1;
      }
      function Nh(t, e, i) {
        xe.lastIndex = 0;
        var o = xe.exec(e.slice(i, i + 2));
        return o ? (t.M = +o[0], i + o[0].length) : -1;
      }
      function Oh(t, e, i) {
        xe.lastIndex = 0;
        var o = xe.exec(e.slice(i, i + 2));
        return o ? (t.S = +o[0], i + o[0].length) : -1;
      }
      function Lh(t, e, i) {
        xe.lastIndex = 0;
        var o = xe.exec(e.slice(i, i + 3));
        return o ? (t.L = +o[0], i + o[0].length) : -1;
      }
      function Ih(t) {
        var e = t.getTimezoneOffset(), i = e > 0 ? "-" : "+", o = D(e) / 60 | 0, a = D(e) % 60;
        return i + hn(o, "0", 2) + hn(a, "0", 2);
      }
      function Ph(t, e, i) {
        zl.lastIndex = 0;
        var o = zl.exec(e.slice(i, i + 1));
        return o ? i + o[0].length : -1;
      }
      function Dh(t) {
        for (var e = t.length, i = -1; ++i < e; ) t[i][0] = this(t[i][0]);
        return function(o) {
          for (var a = 0, l = t[a]; !l[1](o); ) l = t[++a];
          return l[0](o);
        };
      }
      n.locale = function(t) {
        return {
          numberFormat: _h(t),
          timeFormat: wh(t)
        };
      };
      var jl = n.locale({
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
      n.format = jl.numberFormat, n.geo = {};
      function Ps() {
      }
      Ps.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          ql(t, this.t, co), ql(co.s, this.s, this), this.s ? this.t += co.t : this.s = co.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var co = new Ps();
      function ql(t, e, i) {
        var o = i.s = t + e, a = o - t, l = o - a;
        i.t = t - l + (e - a);
      }
      n.geo.stream = function(t, e) {
        t && Hl.hasOwnProperty(t.type) ? Hl[t.type](t, e) : fo(t, e);
      };
      function fo(t, e) {
        t && Vl.hasOwnProperty(t.type) && Vl[t.type](t, e);
      }
      var Hl = {
        Feature: function(t, e) {
          fo(t.geometry, e);
        },
        FeatureCollection: function(t, e) {
          for (var i = t.features, o = -1, a = i.length; ++o < a; ) fo(i[o].geometry, e);
        }
      }, Vl = {
        Sphere: function(t, e) {
          e.sphere();
        },
        Point: function(t, e) {
          t = t.coordinates, e.point(t[0], t[1], t[2]);
        },
        MultiPoint: function(t, e) {
          for (var i = t.coordinates, o = -1, a = i.length; ++o < a; ) t = i[o], e.point(t[0], t[1], t[2]);
        },
        LineString: function(t, e) {
          Ds(t.coordinates, e, 0);
        },
        MultiLineString: function(t, e) {
          for (var i = t.coordinates, o = -1, a = i.length; ++o < a; ) Ds(i[o], e, 0);
        },
        Polygon: function(t, e) {
          Wl(t.coordinates, e);
        },
        MultiPolygon: function(t, e) {
          for (var i = t.coordinates, o = -1, a = i.length; ++o < a; ) Wl(i[o], e);
        },
        GeometryCollection: function(t, e) {
          for (var i = t.geometries, o = -1, a = i.length; ++o < a; ) fo(i[o], e);
        }
      };
      function Ds(t, e, i) {
        var o = -1, a = t.length - i, l;
        for (e.lineStart(); ++o < a; ) l = t[o], e.point(l[0], l[1], l[2]);
        e.lineEnd();
      }
      function Wl(t, e) {
        var i = -1, o = t.length;
        for (e.polygonStart(); ++i < o; ) Ds(t[i], e, 1);
        e.polygonEnd();
      }
      n.geo.area = function(t) {
        return ho = 0, n.geo.stream(t, Cn), ho;
      };
      var ho, xr = new Ps(), Cn = {
        sphere: function() {
          ho += 4 * qt;
        },
        point: Ht,
        lineStart: Ht,
        lineEnd: Ht,
        polygonStart: function() {
          xr.reset(), Cn.lineStart = Fh;
        },
        polygonEnd: function() {
          var t = 2 * xr;
          ho += t < 0 ? 4 * qt + t : t, Cn.lineStart = Cn.lineEnd = Cn.point = Ht;
        }
      };
      function Fh() {
        var t, e, i, o, a;
        Cn.point = function(d, c) {
          Cn.point = l, i = (t = d) * B, o = Math.cos(c = (e = c) * B / 2 + qt / 4), a = Math.sin(c);
        };
        function l(d, c) {
          d *= B, c = c * B / 2 + qt / 4;
          var h = d - i, m = h >= 0 ? 1 : -1, g = m * h, y = Math.cos(c), v = Math.sin(c), x = a * v, N = o * y + x * Math.cos(g), E = x * m * Math.sin(g);
          xr.add(Math.atan2(E, N)), i = d, o = y, a = v;
        }
        Cn.lineEnd = function() {
          l(t, e);
        };
      }
      function Cr(t) {
        var e = t[0], i = t[1], o = Math.cos(i);
        return [o * Math.cos(e), o * Math.sin(e), Math.sin(i)];
      }
      function po(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
      }
      function Gr(t, e) {
        return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
      }
      function Fs(t, e) {
        t[0] += e[0], t[1] += e[1], t[2] += e[2];
      }
      function mo(t, e) {
        return [t[0] * e, t[1] * e, t[2] * e];
      }
      function go(t) {
        var e = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= e, t[1] /= e, t[2] /= e;
      }
      function bo(t) {
        return [Math.atan2(t[1], t[0]), Zt(t[2])];
      }
      function _o(t, e) {
        return D(t[0] - e[0]) < Ct && D(t[1] - e[1]) < Ct;
      }
      n.geo.bounds = /* @__PURE__ */ (function() {
        var t, e, i, o, a, l, d, c, h, m, g, y = {
          point: v,
          lineStart: N,
          lineEnd: E,
          polygonStart: function() {
            y.point = k, y.lineStart = C, y.lineEnd = O, h = 0, Cn.polygonStart();
          },
          polygonEnd: function() {
            Cn.polygonEnd(), y.point = v, y.lineStart = N, y.lineEnd = E, xr < 0 ? (t = -(i = 180), e = -(o = 90)) : h > Ct ? o = 90 : h < -Ct && (e = -90), g[0] = t, g[1] = i;
          }
        };
        function v(K, H) {
          m.push(g = [t = K, i = K]), H < e && (e = H), H > o && (o = H);
        }
        function x(K, H) {
          var j = Cr([K * B, H * B]);
          if (c) {
            var ut = Gr(c, j), pt = [ut[1], -ut[0], 0], xt = Gr(pt, ut);
            go(xt), xt = bo(xt);
            var yt = K - a, Et = yt > 0 ? 1 : -1, Q = xt[0] * V * Et, ft = D(yt) > 180;
            if (ft ^ (Et * a < Q && Q < Et * K)) {
              var bt = xt[1] * V;
              bt > o && (o = bt);
            } else if (Q = (Q + 360) % 360 - 180, ft ^ (Et * a < Q && Q < Et * K)) {
              var bt = -xt[1] * V;
              bt < e && (e = bt);
            } else
              H < e && (e = H), H > o && (o = H);
            ft ? K < a ? A(t, K) > A(t, i) && (i = K) : A(K, i) > A(t, i) && (t = K) : i >= t ? (K < t && (t = K), K > i && (i = K)) : K > a ? A(t, K) > A(t, i) && (i = K) : A(K, i) > A(t, i) && (t = K);
          } else
            v(K, H);
          c = j, a = K;
        }
        function N() {
          y.point = x;
        }
        function E() {
          g[0] = t, g[1] = i, y.point = v, c = null;
        }
        function k(K, H) {
          if (c) {
            var j = K - a;
            h += D(j) > 180 ? j + (j > 0 ? 360 : -360) : j;
          } else l = K, d = H;
          Cn.point(K, H), x(K, H);
        }
        function C() {
          Cn.lineStart();
        }
        function O() {
          k(l, d), Cn.lineEnd(), D(h) > Ct && (t = -(i = 180)), g[0] = t, g[1] = i, c = null;
        }
        function A(K, H) {
          return (H -= K) < 0 ? H + 360 : H;
        }
        function R(K, H) {
          return K[0] - H[0];
        }
        function X(K, H) {
          return H[0] <= H[1] ? H[0] <= K && K <= H[1] : K < H[0] || H[1] < K;
        }
        return function(K) {
          o = i = -(t = e = 1 / 0), m = [], n.geo.stream(K, y);
          var H = m.length;
          if (H) {
            m.sort(R);
            for (var j = 1, ut = m[0], pt, xt = [ut]; j < H; ++j)
              pt = m[j], X(pt[0], ut) || X(pt[1], ut) ? (A(ut[0], pt[1]) > A(ut[0], ut[1]) && (ut[1] = pt[1]), A(pt[0], ut[1]) > A(ut[0], ut[1]) && (ut[0] = pt[0])) : xt.push(ut = pt);
            for (var yt = -1 / 0, Et, H = xt.length - 1, j = 0, ut = xt[H], pt; j <= H; ut = pt, ++j)
              pt = xt[j], (Et = A(ut[1], pt[0])) > yt && (yt = Et, t = pt[0], i = ut[1]);
          }
          return m = g = null, t === 1 / 0 || e === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, e], [i, o]];
        };
      })(), n.geo.centroid = function(t) {
        wi = yo = Mr = Ar = rr = ur = cr = Xn = Jr = Qr = fr = 0, n.geo.stream(t, jn);
        var e = Jr, i = Qr, o = fr, a = e * e + i * i + o * o;
        return a < vr && (e = ur, i = cr, o = Xn, yo < Ct && (e = Mr, i = Ar, o = rr), a = e * e + i * i + o * o, a < vr) ? [NaN, NaN] : [Math.atan2(i, e) * V, Zt(o / Math.sqrt(a)) * V];
      };
      var wi, yo, Mr, Ar, rr, ur, cr, Xn, Jr, Qr, fr, jn = {
        sphere: Ht,
        point: $s,
        lineStart: Yl,
        lineEnd: Kl,
        polygonStart: function() {
          jn.lineStart = $h;
        },
        polygonEnd: function() {
          jn.lineStart = Yl;
        }
      };
      function $s(t, e) {
        t *= B;
        var i = Math.cos(e *= B);
        Ei(i * Math.cos(t), i * Math.sin(t), Math.sin(e));
      }
      function Ei(t, e, i) {
        ++wi, Mr += (t - Mr) / wi, Ar += (e - Ar) / wi, rr += (i - rr) / wi;
      }
      function Yl() {
        var t, e, i;
        jn.point = function(a, l) {
          a *= B;
          var d = Math.cos(l *= B);
          t = d * Math.cos(a), e = d * Math.sin(a), i = Math.sin(l), jn.point = o, Ei(t, e, i);
        };
        function o(a, l) {
          a *= B;
          var d = Math.cos(l *= B), c = d * Math.cos(a), h = d * Math.sin(a), m = Math.sin(l), g = Math.atan2(Math.sqrt((g = e * m - i * h) * g + (g = i * c - t * m) * g + (g = t * h - e * c) * g), t * c + e * h + i * m);
          yo += g, ur += g * (t + (t = c)), cr += g * (e + (e = h)), Xn += g * (i + (i = m)), Ei(t, e, i);
        }
      }
      function Kl() {
        jn.point = $s;
      }
      function $h() {
        var t, e, i, o, a;
        jn.point = function(d, c) {
          t = d, e = c, jn.point = l, d *= B;
          var h = Math.cos(c *= B);
          i = h * Math.cos(d), o = h * Math.sin(d), a = Math.sin(c), Ei(i, o, a);
        }, jn.lineEnd = function() {
          l(t, e), jn.lineEnd = Kl, jn.point = $s;
        };
        function l(d, c) {
          d *= B;
          var h = Math.cos(c *= B), m = h * Math.cos(d), g = h * Math.sin(d), y = Math.sin(c), v = o * y - a * g, x = a * m - i * y, N = i * g - o * m, E = Math.sqrt(v * v + x * x + N * N), k = i * m + o * g + a * y, C = E && -Ut(k) / E, O = Math.atan2(E, k);
          Jr += C * v, Qr += C * x, fr += C * N, yo += O, ur += O * (i + (i = m)), cr += O * (o + (o = g)), Xn += O * (a + (a = y)), Ei(i, o, a);
        }
      }
      function Xl(t, e) {
        function i(o, a) {
          return o = t(o, a), e(o[0], o[1]);
        }
        return t.invert && e.invert && (i.invert = function(o, a) {
          return o = e.invert(o, a), o && t.invert(o[0], o[1]);
        }), i;
      }
      function Si() {
        return !0;
      }
      function Gl(t, e, i, o, a) {
        var l = [], d = [];
        if (t.forEach(function(E) {
          if (!((k = E.length - 1) <= 0)) {
            var k, C = E[0], O = E[k];
            if (_o(C, O)) {
              a.lineStart();
              for (var A = 0; A < k; ++A) a.point((C = E[A])[0], C[1]);
              a.lineEnd();
              return;
            }
            var R = new vo(C, E, null, !0), X = new vo(C, null, R, !1);
            R.o = X, l.push(R), d.push(X), R = new vo(O, E, null, !1), X = new vo(O, null, R, !0), R.o = X, l.push(R), d.push(X);
          }
        }), d.sort(e), Jl(l), Jl(d), !!l.length) {
          for (var c = 0, h = i, m = d.length; c < m; ++c)
            d[c].e = h = !h;
          for (var g = l[0], y, v; ; ) {
            for (var x = g, N = !0; x.v; ) if ((x = x.n) === g) return;
            y = x.z, a.lineStart();
            do {
              if (x.v = x.o.v = !0, x.e) {
                if (N)
                  for (var c = 0, m = y.length; c < m; ++c) a.point((v = y[c])[0], v[1]);
                else
                  o(x.x, x.n.x, 1, a);
                x = x.n;
              } else {
                if (N) {
                  y = x.p.z;
                  for (var c = y.length - 1; c >= 0; --c) a.point((v = y[c])[0], v[1]);
                } else
                  o(x.x, x.p.x, -1, a);
                x = x.p;
              }
              x = x.o, y = x.z, N = !N;
            } while (!x.v);
            a.lineEnd();
          }
        }
      }
      function Jl(t) {
        if (e = t.length) {
          for (var e, i = 0, o = t[0], a; ++i < e; )
            o.n = a = t[i], a.p = o, o = a;
          o.n = a = t[0], a.p = o;
        }
      }
      function vo(t, e, i, o) {
        this.x = t, this.z = e, this.o = i, this.e = o, this.v = !1, this.n = this.p = null;
      }
      function Ql(t, e, i, o) {
        return function(a, l) {
          var d = e(l), c = a.invert(o[0], o[1]), h = {
            point: m,
            lineStart: y,
            lineEnd: v,
            polygonStart: function() {
              h.point = A, h.lineStart = R, h.lineEnd = X, x = [], C = [];
            },
            polygonEnd: function() {
              h.point = m, h.lineStart = y, h.lineEnd = v, x = n.merge(x);
              var K = Hh(c, C);
              x.length ? (k || (l.polygonStart(), k = !0), Gl(x, Uh, K, i, l)) : K && (k || (l.polygonStart(), k = !0), l.lineStart(), i(null, null, 1, l), l.lineEnd()), k && (l.polygonEnd(), k = !1), x = C = null;
            },
            sphere: function() {
              l.polygonStart(), l.lineStart(), i(null, null, 1, l), l.lineEnd(), l.polygonEnd();
            }
          };
          function m(K, H) {
            var j = a(K, H);
            t(K = j[0], H = j[1]) && l.point(K, H);
          }
          function g(K, H) {
            var j = a(K, H);
            d.point(j[0], j[1]);
          }
          function y() {
            h.point = g, d.lineStart();
          }
          function v() {
            h.point = m, d.lineEnd();
          }
          var x, N = Zl(), E = e(N), k = !1, C, O;
          function A(K, H) {
            O.push([K, H]);
            var j = a(K, H);
            E.point(j[0], j[1]);
          }
          function R() {
            E.lineStart(), O = [];
          }
          function X() {
            A(O[0][0], O[0][1]), E.lineEnd();
            var K = E.clean(), H = N.buffer(), j, ut = H.length;
            if (O.pop(), C.push(O), O = null, !!ut) {
              if (K & 1) {
                j = H[0];
                var ut = j.length - 1, pt = -1, xt;
                if (ut > 0) {
                  for (k || (l.polygonStart(), k = !0), l.lineStart(); ++pt < ut; ) l.point((xt = j[pt])[0], xt[1]);
                  l.lineEnd();
                }
                return;
              }
              ut > 1 && K & 2 && H.push(H.pop().concat(H.shift())), x.push(H.filter(zh));
            }
          }
          return h;
        };
      }
      function zh(t) {
        return t.length > 1;
      }
      function Zl() {
        var t = [], e;
        return {
          lineStart: function() {
            t.push(e = []);
          },
          point: function(i, o) {
            e.push([i, o]);
          },
          lineEnd: Ht,
          buffer: function() {
            var i = t;
            return t = [], e = null, i;
          },
          rejoin: function() {
            t.length > 1 && t.push(t.pop().concat(t.shift()));
          }
        };
      }
      function Uh(t, e) {
        return ((t = t.x)[0] < 0 ? t[1] - st - Ct : st - t[1]) - ((e = e.x)[0] < 0 ? e[1] - st - Ct : st - e[1]);
      }
      var tu = Ql(Si, Bh, qh, [-qt, -qt / 2]);
      function Bh(t) {
        var e = NaN, i = NaN, o = NaN, a;
        return {
          lineStart: function() {
            t.lineStart(), a = 1;
          },
          point: function(l, d) {
            var c = l > 0 ? qt : -qt, h = D(l - e);
            D(h - qt) < Ct ? (t.point(e, i = (i + d) / 2 > 0 ? st : -st), t.point(o, i), t.lineEnd(), t.lineStart(), t.point(c, i), t.point(l, i), a = 0) : o !== c && h >= qt && (D(e - o) < Ct && (e -= o * Ct), D(l - c) < Ct && (l -= c * Ct), i = jh(e, i, l, d), t.point(o, i), t.lineEnd(), t.lineStart(), t.point(c, i), a = 0), t.point(e = l, i = d), o = c;
          },
          lineEnd: function() {
            t.lineEnd(), e = i = NaN;
          },
          clean: function() {
            return 2 - a;
          }
        };
      }
      function jh(t, e, i, o) {
        var a, l, d = Math.sin(t - i);
        return D(d) > Ct ? Math.atan((Math.sin(e) * (l = Math.cos(o)) * Math.sin(i) - Math.sin(o) * (a = Math.cos(e)) * Math.sin(t)) / (a * l * d)) : (e + o) / 2;
      }
      function qh(t, e, i, o) {
        var a;
        if (t == null)
          a = i * st, o.point(-qt, a), o.point(0, a), o.point(qt, a), o.point(qt, 0), o.point(qt, -a), o.point(0, -a), o.point(-qt, -a), o.point(-qt, 0), o.point(-qt, a);
        else if (D(t[0] - e[0]) > Ct) {
          var l = t[0] < e[0] ? qt : -qt;
          a = i * l / 2, o.point(-l, a), o.point(0, a), o.point(l, a);
        } else
          o.point(e[0], e[1]);
      }
      function Hh(t, e) {
        var i = t[0], o = t[1], a = [Math.sin(i), -Math.cos(i), 0], l = 0, d = 0;
        xr.reset();
        for (var c = 0, h = e.length; c < h; ++c) {
          var m = e[c], g = m.length;
          if (g)
            for (var y = m[0], v = y[0], x = y[1] / 2 + qt / 4, N = Math.sin(x), E = Math.cos(x), k = 1; ; ) {
              k === g && (k = 0), t = m[k];
              var C = t[0], O = t[1] / 2 + qt / 4, A = Math.sin(O), R = Math.cos(O), X = C - v, K = X >= 0 ? 1 : -1, H = K * X, j = H > qt, ut = N * A;
              if (xr.add(Math.atan2(ut * K * Math.sin(H), E * R + ut * Math.cos(H))), l += j ? X + K * fn : X, j ^ v >= i ^ C >= i) {
                var pt = Gr(Cr(y), Cr(t));
                go(pt);
                var xt = Gr(a, pt);
                go(xt);
                var yt = (j ^ X >= 0 ? -1 : 1) * Zt(xt[2]);
                (o > yt || o === yt && (pt[0] || pt[1])) && (d += j ^ X >= 0 ? 1 : -1);
              }
              if (!k++) break;
              v = C, N = A, E = R, y = t;
            }
        }
        return (l < -Ct || l < Ct && xr < -Ct) ^ d & 1;
      }
      function Vh(t) {
        var e = Math.cos(t), i = e > 0, o = D(e) > Ct, a = Hs(t, 6 * B);
        return Ql(l, d, a, i ? [0, -t] : [-qt, t - qt]);
        function l(m, g) {
          return Math.cos(m) * Math.cos(g) > e;
        }
        function d(m) {
          var g, y, v, x, N;
          return {
            lineStart: function() {
              x = v = !1, N = 1;
            },
            point: function(E, k) {
              var C = [E, k], O, A = l(E, k), R = i ? A ? 0 : h(E, k) : A ? h(E + (E < 0 ? qt : -qt), k) : 0;
              if (!g && (x = v = A) && m.lineStart(), A !== v && (O = c(g, C), (_o(g, O) || _o(C, O)) && (C[0] += Ct, C[1] += Ct, A = l(C[0], C[1]))), A !== v)
                N = 0, A ? (m.lineStart(), O = c(C, g), m.point(O[0], O[1])) : (O = c(g, C), m.point(O[0], O[1]), m.lineEnd()), g = O;
              else if (o && g && i ^ A) {
                var X;
                !(R & y) && (X = c(C, g, !0)) && (N = 0, i ? (m.lineStart(), m.point(X[0][0], X[0][1]), m.point(X[1][0], X[1][1]), m.lineEnd()) : (m.point(X[1][0], X[1][1]), m.lineEnd(), m.lineStart(), m.point(X[0][0], X[0][1])));
              }
              A && (!g || !_o(g, C)) && m.point(C[0], C[1]), g = C, v = A, y = R;
            },
            lineEnd: function() {
              v && m.lineEnd(), g = null;
            },
            clean: function() {
              return N | (x && v) << 1;
            }
          };
        }
        function c(m, g, y) {
          var v = Cr(m), x = Cr(g), N = [1, 0, 0], E = Gr(v, x), k = po(E, E), C = E[0], O = k - C * C;
          if (!O) return !y && m;
          var A = e * k / O, R = -e * C / O, X = Gr(N, E), K = mo(N, A), H = mo(E, R);
          Fs(K, H);
          var j = X, ut = po(K, j), pt = po(j, j), xt = ut * ut - pt * (po(K, K) - 1);
          if (!(xt < 0)) {
            var yt = Math.sqrt(xt), Et = mo(j, (-ut - yt) / pt);
            if (Fs(Et, K), Et = bo(Et), !y) return Et;
            var Q = m[0], ft = g[0], bt = m[1], tt = g[1], mt;
            ft < Q && (mt = Q, Q = ft, ft = mt);
            var Rt = ft - Q, Bt = D(Rt - qt) < Ct, Yt = Bt || Rt < Ct;
            if (!Bt && tt < bt && (mt = bt, bt = tt, tt = mt), Yt ? Bt ? bt + tt > 0 ^ Et[1] < (D(Et[0] - Q) < Ct ? bt : tt) : bt <= Et[1] && Et[1] <= tt : Rt > qt ^ (Q <= Et[0] && Et[0] <= ft)) {
              var oe = mo(j, (-ut + yt) / pt);
              return Fs(oe, K), [Et, bo(oe)];
            }
          }
        }
        function h(m, g) {
          var y = i ? t : qt - t, v = 0;
          return m < -y ? v |= 1 : m > y && (v |= 2), g < -y ? v |= 4 : g > y && (v |= 8), v;
        }
      }
      function eu(t, e, i, o) {
        return function(a) {
          var l = a.a, d = a.b, c = l.x, h = l.y, m = d.x, g = d.y, y = 0, v = 1, x = m - c, N = g - h, E;
          if (E = t - c, !(!x && E > 0)) {
            if (E /= x, x < 0) {
              if (E < y) return;
              E < v && (v = E);
            } else if (x > 0) {
              if (E > v) return;
              E > y && (y = E);
            }
            if (E = i - c, !(!x && E < 0)) {
              if (E /= x, x < 0) {
                if (E > v) return;
                E > y && (y = E);
              } else if (x > 0) {
                if (E < y) return;
                E < v && (v = E);
              }
              if (E = e - h, !(!N && E > 0)) {
                if (E /= N, N < 0) {
                  if (E < y) return;
                  E < v && (v = E);
                } else if (N > 0) {
                  if (E > v) return;
                  E > y && (y = E);
                }
                if (E = o - h, !(!N && E < 0)) {
                  if (E /= N, N < 0) {
                    if (E > v) return;
                    E > y && (y = E);
                  } else if (N > 0) {
                    if (E < y) return;
                    E < v && (v = E);
                  }
                  return y > 0 && (a.a = {
                    x: c + y * x,
                    y: h + y * N
                  }), v < 1 && (a.b = {
                    x: c + v * x,
                    y: h + v * N
                  }), a;
                }
              }
            }
          }
        };
      }
      var wo = 1e9;
      n.geo.clipExtent = function() {
        var t, e, i, o, a, l, d = {
          stream: function(c) {
            return a && (a.valid = !1), a = l(c), a.valid = !0, a;
          },
          extent: function(c) {
            return arguments.length ? (l = nu(t = +c[0][0], e = +c[0][1], i = +c[1][0], o = +c[1][1]), a && (a.valid = !1, a = null), d) : [[t, e], [i, o]];
          }
        };
        return d.extent([[0, 0], [960, 500]]);
      };
      function nu(t, e, i, o) {
        return function(c) {
          var h = c, m = Zl(), g = eu(t, e, i, o), y, v, x, N = {
            point: O,
            lineStart: xt,
            lineEnd: yt,
            polygonStart: function() {
              c = m, y = [], v = [], pt = !0;
            },
            polygonEnd: function() {
              c = h, y = n.merge(y);
              var Q = E([t, o]), ft = pt && Q, bt = y.length;
              (ft || bt) && (c.polygonStart(), ft && (c.lineStart(), k(null, null, 1, c), c.lineEnd()), bt && Gl(y, l, Q, k, c), c.polygonEnd()), y = v = x = null;
            }
          };
          function E(Q) {
            for (var ft = 0, bt = v.length, tt = Q[1], mt = 0; mt < bt; ++mt)
              for (var Rt = 1, Bt = v[mt], Yt = Bt.length, oe = Bt[0], pe; Rt < Yt; ++Rt)
                pe = Bt[Rt], oe[1] <= tt ? pe[1] > tt && Dt(oe, pe, Q) > 0 && ++ft : pe[1] <= tt && Dt(oe, pe, Q) < 0 && --ft, oe = pe;
            return ft !== 0;
          }
          function k(Q, ft, bt, tt) {
            var mt = 0, Rt = 0;
            if (Q == null || (mt = a(Q, bt)) !== (Rt = a(ft, bt)) || d(Q, ft) < 0 ^ bt > 0)
              do
                tt.point(mt === 0 || mt === 3 ? t : i, mt > 1 ? o : e);
              while ((mt = (mt + bt + 4) % 4) !== Rt);
            else
              tt.point(ft[0], ft[1]);
          }
          function C(Q, ft) {
            return t <= Q && Q <= i && e <= ft && ft <= o;
          }
          function O(Q, ft) {
            C(Q, ft) && c.point(Q, ft);
          }
          var A, R, X, K, H, j, ut, pt;
          function xt() {
            N.point = Et, v && v.push(x = []), ut = !0, j = !1, K = H = NaN;
          }
          function yt() {
            y && (Et(A, R), X && j && m.rejoin(), y.push(m.buffer())), N.point = O, j && c.lineEnd();
          }
          function Et(Q, ft) {
            Q = Math.max(-wo, Math.min(wo, Q)), ft = Math.max(-wo, Math.min(wo, ft));
            var bt = C(Q, ft);
            if (v && x.push([Q, ft]), ut)
              A = Q, R = ft, X = bt, ut = !1, bt && (c.lineStart(), c.point(Q, ft));
            else if (bt && j) c.point(Q, ft);
            else {
              var tt = {
                a: {
                  x: K,
                  y: H
                },
                b: {
                  x: Q,
                  y: ft
                }
              };
              g(tt) ? (j || (c.lineStart(), c.point(tt.a.x, tt.a.y)), c.point(tt.b.x, tt.b.y), bt || c.lineEnd(), pt = !1) : bt && (c.lineStart(), c.point(Q, ft), pt = !1);
            }
            K = Q, H = ft, j = bt;
          }
          return N;
        };
        function a(c, h) {
          return D(c[0] - t) < Ct ? h > 0 ? 0 : 3 : D(c[0] - i) < Ct ? h > 0 ? 2 : 1 : D(c[1] - e) < Ct ? h > 0 ? 1 : 0 : h > 0 ? 3 : 2;
        }
        function l(c, h) {
          return d(c.x, h.x);
        }
        function d(c, h) {
          var m = a(c, 1), g = a(h, 1);
          return m !== g ? m - g : m === 0 ? h[1] - c[1] : m === 1 ? c[0] - h[0] : m === 2 ? c[1] - h[1] : h[0] - c[0];
        }
      }
      function zs(t) {
        var e = 0, i = qt / 3, o = js(t), a = o(e, i);
        return a.parallels = function(l) {
          return arguments.length ? o(e = l[0] * qt / 180, i = l[1] * qt / 180) : [e / qt * 180, i / qt * 180];
        }, a;
      }
      function ru(t, e) {
        var i = Math.sin(t), o = (i + Math.sin(e)) / 2, a = 1 + i * (2 * o - i), l = Math.sqrt(a) / o;
        function d(c, h) {
          var m = Math.sqrt(a - 2 * o * Math.sin(h)) / o;
          return [m * Math.sin(c *= o), l - m * Math.cos(c)];
        }
        return d.invert = function(c, h) {
          var m = l - h;
          return [Math.atan2(c, m) / o, Zt((a - (c * c + m * m) * o * o) / (2 * o))];
        }, d;
      }
      (n.geo.conicEqualArea = function() {
        return zs(ru);
      }).raw = ru, n.geo.albers = function() {
        return n.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
      }, n.geo.albersUsa = function() {
        var t = n.geo.albers(), e = n.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), i = n.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), o, a = {
          point: function(m, g) {
            o = [m, g];
          }
        }, l, d, c;
        function h(m) {
          var g = m[0], y = m[1];
          return o = null, l(g, y), o || (d(g, y), o) || c(g, y), o;
        }
        return h.invert = function(m) {
          var g = t.scale(), y = t.translate(), v = (m[0] - y[0]) / g, x = (m[1] - y[1]) / g;
          return (x >= 0.12 && x < 0.234 && v >= -0.425 && v < -0.214 ? e : x >= 0.166 && x < 0.234 && v >= -0.214 && v < -0.115 ? i : t).invert(m);
        }, h.stream = function(m) {
          var g = t.stream(m), y = e.stream(m), v = i.stream(m);
          return {
            point: function(x, N) {
              g.point(x, N), y.point(x, N), v.point(x, N);
            },
            sphere: function() {
              g.sphere(), y.sphere(), v.sphere();
            },
            lineStart: function() {
              g.lineStart(), y.lineStart(), v.lineStart();
            },
            lineEnd: function() {
              g.lineEnd(), y.lineEnd(), v.lineEnd();
            },
            polygonStart: function() {
              g.polygonStart(), y.polygonStart(), v.polygonStart();
            },
            polygonEnd: function() {
              g.polygonEnd(), y.polygonEnd(), v.polygonEnd();
            }
          };
        }, h.precision = function(m) {
          return arguments.length ? (t.precision(m), e.precision(m), i.precision(m), h) : t.precision();
        }, h.scale = function(m) {
          return arguments.length ? (t.scale(m), e.scale(m * 0.35), i.scale(m), h.translate(t.translate())) : t.scale();
        }, h.translate = function(m) {
          if (!arguments.length) return t.translate();
          var g = t.scale(), y = +m[0], v = +m[1];
          return l = t.translate(m).clipExtent([[y - 0.455 * g, v - 0.238 * g], [y + 0.455 * g, v + 0.238 * g]]).stream(a).point, d = e.translate([y - 0.307 * g, v + 0.201 * g]).clipExtent([[y - 0.425 * g + Ct, v + 0.12 * g + Ct], [y - 0.214 * g - Ct, v + 0.234 * g - Ct]]).stream(a).point, c = i.translate([y - 0.205 * g, v + 0.212 * g]).clipExtent([[y - 0.214 * g + Ct, v + 0.166 * g + Ct], [y - 0.115 * g - Ct, v + 0.234 * g - Ct]]).stream(a).point, h;
        }, h.scale(1070);
      };
      var Us, Bs, dr = {
        point: Ht,
        lineStart: Ht,
        lineEnd: Ht,
        polygonStart: function() {
          Bs = 0, dr.lineStart = Wh;
        },
        polygonEnd: function() {
          dr.lineStart = dr.lineEnd = dr.point = Ht, Us += D(Bs / 2);
        }
      };
      function Wh() {
        var t, e, i, o;
        dr.point = function(l, d) {
          dr.point = a, t = i = l, e = o = d;
        };
        function a(l, d) {
          Bs += o * l - i * d, i = l, o = d;
        }
        dr.lineEnd = function() {
          a(t, e);
        };
      }
      var Eo, So, ko, xo, Yh = {
        point: Kh,
        lineStart: Ht,
        lineEnd: Ht,
        polygonStart: Ht,
        polygonEnd: Ht
      };
      function Kh(t, e) {
        t < Eo && (Eo = t), t > ko && (ko = t), e < So && (So = e), e > xo && (xo = e);
      }
      function Xh() {
        var t = iu(4.5), e = [], i = {
          point: o,
          lineStart: function() {
            i.point = a;
          },
          lineEnd: d,
          polygonStart: function() {
            i.lineEnd = c;
          },
          polygonEnd: function() {
            i.lineEnd = d, i.point = o;
          },
          pointRadius: function(h) {
            return t = iu(h), i;
          },
          result: function() {
            if (e.length) {
              var h = e.join("");
              return e = [], h;
            }
          }
        };
        function o(h, m) {
          e.push("M", h, ",", m, t);
        }
        function a(h, m) {
          e.push("M", h, ",", m), i.point = l;
        }
        function l(h, m) {
          e.push("L", h, ",", m);
        }
        function d() {
          i.point = o;
        }
        function c() {
          e.push("Z");
        }
        return i;
      }
      function iu(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var qn = {
        point: Tr,
        lineStart: ou,
        lineEnd: su,
        polygonStart: function() {
          qn.lineStart = Gh;
        },
        polygonEnd: function() {
          qn.point = Tr, qn.lineStart = ou, qn.lineEnd = su;
        }
      };
      function Tr(t, e) {
        Mr += t, Ar += e, ++rr;
      }
      function ou() {
        var t, e;
        qn.point = function(o, a) {
          qn.point = i, Tr(t = o, e = a);
        };
        function i(o, a) {
          var l = o - t, d = a - e, c = Math.sqrt(l * l + d * d);
          ur += c * (t + o) / 2, cr += c * (e + a) / 2, Xn += c, Tr(t = o, e = a);
        }
      }
      function su() {
        qn.point = Tr;
      }
      function Gh() {
        var t, e, i, o;
        qn.point = function(l, d) {
          qn.point = a, Tr(t = i = l, e = o = d);
        };
        function a(l, d) {
          var c = l - i, h = d - o, m = Math.sqrt(c * c + h * h);
          ur += m * (i + l) / 2, cr += m * (o + d) / 2, Xn += m, m = o * l - i * d, Jr += m * (i + l), Qr += m * (o + d), fr += m * 3, Tr(i = l, o = d);
        }
        qn.lineEnd = function() {
          a(t, e);
        };
      }
      function Jh(t) {
        var e = 4.5, i = {
          point: o,
          lineStart: function() {
            i.point = a;
          },
          lineEnd: d,
          polygonStart: function() {
            i.lineEnd = c;
          },
          polygonEnd: function() {
            i.lineEnd = d, i.point = o;
          },
          pointRadius: function(h) {
            return e = h, i;
          },
          result: Ht
        };
        function o(h, m) {
          t.moveTo(h + e, m), t.arc(h, m, e, 0, fn);
        }
        function a(h, m) {
          t.moveTo(h, m), i.point = l;
        }
        function l(h, m) {
          t.lineTo(h, m);
        }
        function d() {
          i.point = o;
        }
        function c() {
          t.closePath();
        }
        return i;
      }
      function au(t) {
        var e = 0.5, i = Math.cos(30 * B), o = 16;
        function a(h) {
          return (o ? d : l)(h);
        }
        function l(h) {
          return uu(h, function(m, g) {
            m = t(m, g), h.point(m[0], m[1]);
          });
        }
        function d(h) {
          var m, g, y, v, x, N, E, k, C, O, A, R, X = {
            point: K,
            lineStart: H,
            lineEnd: ut,
            polygonStart: function() {
              h.polygonStart(), X.lineStart = pt;
            },
            polygonEnd: function() {
              h.polygonEnd(), X.lineStart = H;
            }
          };
          function K(Et, Q) {
            Et = t(Et, Q), h.point(Et[0], Et[1]);
          }
          function H() {
            k = NaN, X.point = j, h.lineStart();
          }
          function j(Et, Q) {
            var ft = Cr([Et, Q]), bt = t(Et, Q);
            c(k, C, E, O, A, R, k = bt[0], C = bt[1], E = Et, O = ft[0], A = ft[1], R = ft[2], o, h), h.point(k, C);
          }
          function ut() {
            X.point = K, h.lineEnd();
          }
          function pt() {
            H(), X.point = xt, X.lineEnd = yt;
          }
          function xt(Et, Q) {
            j(m = Et, Q), g = k, y = C, v = O, x = A, N = R, X.point = j;
          }
          function yt() {
            c(k, C, E, O, A, R, g, y, m, v, x, N, o, h), X.lineEnd = ut, ut();
          }
          return X;
        }
        function c(h, m, g, y, v, x, N, E, k, C, O, A, R, X) {
          var K = N - h, H = E - m, j = K * K + H * H;
          if (j > 4 * e && R--) {
            var ut = y + C, pt = v + O, xt = x + A, yt = Math.sqrt(ut * ut + pt * pt + xt * xt), Et = Math.asin(xt /= yt), Q = D(D(xt) - 1) < Ct || D(g - k) < Ct ? (g + k) / 2 : Math.atan2(pt, ut), ft = t(Q, Et), bt = ft[0], tt = ft[1], mt = bt - h, Rt = tt - m, Bt = H * mt - K * Rt;
            (Bt * Bt / j > e || D((K * mt + H * Rt) / j - 0.5) > 0.3 || y * C + v * O + x * A < i) && (c(h, m, g, y, v, x, bt, tt, Q, ut /= yt, pt /= yt, xt, R, X), X.point(bt, tt), c(bt, tt, Q, ut, pt, xt, N, E, k, C, O, A, R, X));
          }
        }
        return a.precision = function(h) {
          return arguments.length ? (o = (e = h * h) > 0 && 16, a) : Math.sqrt(e);
        }, a;
      }
      n.geo.path = function() {
        var t = 4.5, e, i, o, a, l;
        function d(h) {
          return h && (typeof t == "function" && a.pointRadius(+t.apply(this, arguments)), (!l || !l.valid) && (l = o(a)), n.geo.stream(h, l)), a.result();
        }
        d.area = function(h) {
          return Us = 0, n.geo.stream(h, o(dr)), Us;
        }, d.centroid = function(h) {
          return Mr = Ar = rr = ur = cr = Xn = Jr = Qr = fr = 0, n.geo.stream(h, o(qn)), fr ? [Jr / fr, Qr / fr] : Xn ? [ur / Xn, cr / Xn] : rr ? [Mr / rr, Ar / rr] : [NaN, NaN];
        }, d.bounds = function(h) {
          return ko = xo = -(Eo = So = 1 / 0), n.geo.stream(h, o(Yh)), [[Eo, So], [ko, xo]];
        }, d.projection = function(h) {
          return arguments.length ? (o = (e = h) ? h.stream || Qh(h) : Lt, c()) : e;
        }, d.context = function(h) {
          return arguments.length ? (a = (i = h) == null ? new Xh() : new Jh(h), typeof t != "function" && a.pointRadius(t), c()) : i;
        }, d.pointRadius = function(h) {
          return arguments.length ? (t = typeof h == "function" ? h : (a.pointRadius(+h), +h), d) : t;
        };
        function c() {
          return l = null, d;
        }
        return d.projection(n.geo.albersUsa()).context(null);
      };
      function Qh(t) {
        var e = au(function(i, o) {
          return t([i * V, o * V]);
        });
        return function(i) {
          return cu(e(i));
        };
      }
      n.geo.transform = function(t) {
        return {
          stream: function(e) {
            var i = new lu(e);
            for (var o in t) i[o] = t[o];
            return i;
          }
        };
      };
      function lu(t) {
        this.stream = t;
      }
      lu.prototype = {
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
      function uu(t, e) {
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
      n.geo.projection = hr, n.geo.projectionMutator = js;
      function hr(t) {
        return js(function() {
          return t;
        })();
      }
      function js(t) {
        var e, i, o, a = au(function(j, ut) {
          return j = e(j, ut), [j[0] * l + x, N - j[1] * l];
        }), l = 150, d = 480, c = 250, h = 0, m = 0, g = 0, y = 0, v = 0, x, N, E = tu, k = Lt, C = null, O = null, A;
        function R(j) {
          return j = o(j[0] * B, j[1] * B), [j[0] * l + x, N - j[1] * l];
        }
        function X(j) {
          return j = o.invert((j[0] - x) / l, (N - j[1]) / l), j && [j[0] * V, j[1] * V];
        }
        R.stream = function(j) {
          return A && (A.valid = !1), A = cu(E(i, a(k(j)))), A.valid = !0, A;
        }, R.clipAngle = function(j) {
          return arguments.length ? (E = j == null ? (C = j, tu) : Vh((C = +j) * B), H()) : C;
        }, R.clipExtent = function(j) {
          return arguments.length ? (O = j, k = j ? nu(j[0][0], j[0][1], j[1][0], j[1][1]) : Lt, H()) : O;
        }, R.scale = function(j) {
          return arguments.length ? (l = +j, K()) : l;
        }, R.translate = function(j) {
          return arguments.length ? (d = +j[0], c = +j[1], K()) : [d, c];
        }, R.center = function(j) {
          return arguments.length ? (h = j[0] % 360 * B, m = j[1] % 360 * B, K()) : [h * V, m * V];
        }, R.rotate = function(j) {
          return arguments.length ? (g = j[0] % 360 * B, y = j[1] % 360 * B, v = j.length > 2 ? j[2] % 360 * B : 0, K()) : [g * V, y * V, v * V];
        }, n.rebind(R, a, "precision");
        function K() {
          o = Xl(i = qs(g, y, v), e);
          var j = e(h, m);
          return x = d - j[0] * l, N = c + j[1] * l, H();
        }
        function H() {
          return A && (A.valid = !1, A = null), R;
        }
        return function() {
          return e = t.apply(this, arguments), R.invert = e.invert && X, K();
        };
      }
      function cu(t) {
        return uu(t, function(e, i) {
          t.point(e * B, i * B);
        });
      }
      function ki(t, e) {
        return [t, e];
      }
      (n.geo.equirectangular = function() {
        return hr(ki);
      }).raw = ki.invert = ki, n.geo.rotation = function(t) {
        t = qs(t[0] % 360 * B, t[1] * B, t.length > 2 ? t[2] * B : 0);
        function e(i) {
          return i = t(i[0] * B, i[1] * B), i[0] *= V, i[1] *= V, i;
        }
        return e.invert = function(i) {
          return i = t.invert(i[0] * B, i[1] * B), i[0] *= V, i[1] *= V, i;
        }, e;
      };
      function fu(t, e) {
        return [t > qt ? t - fn : t < -qt ? t + fn : t, e];
      }
      fu.invert = ki;
      function qs(t, e, i) {
        return t ? e || i ? Xl(hu(t), pu(e, i)) : hu(t) : e || i ? pu(e, i) : fu;
      }
      function du(t) {
        return function(e, i) {
          return e += t, [e > qt ? e - fn : e < -qt ? e + fn : e, i];
        };
      }
      function hu(t) {
        var e = du(t);
        return e.invert = du(-t), e;
      }
      function pu(t, e) {
        var i = Math.cos(t), o = Math.sin(t), a = Math.cos(e), l = Math.sin(e);
        function d(c, h) {
          var m = Math.cos(h), g = Math.cos(c) * m, y = Math.sin(c) * m, v = Math.sin(h), x = v * i + g * o;
          return [Math.atan2(y * a - x * l, g * i - v * o), Zt(x * a + y * l)];
        }
        return d.invert = function(c, h) {
          var m = Math.cos(h), g = Math.cos(c) * m, y = Math.sin(c) * m, v = Math.sin(h), x = v * a - y * l;
          return [Math.atan2(y * a + v * l, g * i + x * o), Zt(x * i - g * o)];
        }, d;
      }
      n.geo.circle = function() {
        var t = [0, 0], e, i = 6, o;
        function a() {
          var l = typeof t == "function" ? t.apply(this, arguments) : t, d = qs(-l[0] * B, -l[1] * B, 0).invert, c = [];
          return o(null, null, 1, {
            point: function(h, m) {
              c.push(h = d(h, m)), h[0] *= V, h[1] *= V;
            }
          }), {
            type: "Polygon",
            coordinates: [c]
          };
        }
        return a.origin = function(l) {
          return arguments.length ? (t = l, a) : t;
        }, a.angle = function(l) {
          return arguments.length ? (o = Hs((e = +l) * B, i * B), a) : e;
        }, a.precision = function(l) {
          return arguments.length ? (o = Hs(e * B, (i = +l) * B), a) : i;
        }, a.angle(90);
      };
      function Hs(t, e) {
        var i = Math.cos(t), o = Math.sin(t);
        return function(a, l, d, c) {
          var h = d * e;
          a != null ? (a = mu(i, a), l = mu(i, l), (d > 0 ? a < l : a > l) && (a += d * fn)) : (a = t + d * fn, l = t - 0.5 * h);
          for (var m, g = a; d > 0 ? g > l : g < l; g -= h)
            c.point((m = bo([i, -o * Math.cos(g), -o * Math.sin(g)]))[0], m[1]);
        };
      }
      function mu(t, e) {
        var i = Cr(e);
        i[0] -= t, go(i);
        var o = Ut(-i[1]);
        return ((-i[2] < 0 ? -o : o) + 2 * Math.PI - Ct) % (2 * Math.PI);
      }
      n.geo.distance = function(t, e) {
        var i = (e[0] - t[0]) * B, o = t[1] * B, a = e[1] * B, l = Math.sin(i), d = Math.cos(i), c = Math.sin(o), h = Math.cos(o), m = Math.sin(a), g = Math.cos(a), y;
        return Math.atan2(Math.sqrt((y = g * l) * y + (y = h * m - c * g * d) * y), c * m + h * g * d);
      }, n.geo.graticule = function() {
        var t, e, i, o, a, l, d, c, h = 10, m = h, g = 90, y = 360, v, x, N, E, k = 2.5;
        function C() {
          return {
            type: "MultiLineString",
            coordinates: O()
          };
        }
        function O() {
          return n.range(Math.ceil(o / g) * g, i, g).map(N).concat(n.range(Math.ceil(c / y) * y, d, y).map(E)).concat(n.range(Math.ceil(e / h) * h, t, h).filter(function(A) {
            return D(A % g) > Ct;
          }).map(v)).concat(n.range(Math.ceil(l / m) * m, a, m).filter(function(A) {
            return D(A % y) > Ct;
          }).map(x));
        }
        return C.lines = function() {
          return O().map(function(A) {
            return {
              type: "LineString",
              coordinates: A
            };
          });
        }, C.outline = function() {
          return {
            type: "Polygon",
            coordinates: [N(o).concat(E(d).slice(1), N(i).reverse().slice(1), E(c).reverse().slice(1))]
          };
        }, C.extent = function(A) {
          return arguments.length ? C.majorExtent(A).minorExtent(A) : C.minorExtent();
        }, C.majorExtent = function(A) {
          return arguments.length ? (o = +A[0][0], i = +A[1][0], c = +A[0][1], d = +A[1][1], o > i && (A = o, o = i, i = A), c > d && (A = c, c = d, d = A), C.precision(k)) : [[o, c], [i, d]];
        }, C.minorExtent = function(A) {
          return arguments.length ? (e = +A[0][0], t = +A[1][0], l = +A[0][1], a = +A[1][1], e > t && (A = e, e = t, t = A), l > a && (A = l, l = a, a = A), C.precision(k)) : [[e, l], [t, a]];
        }, C.step = function(A) {
          return arguments.length ? C.majorStep(A).minorStep(A) : C.minorStep();
        }, C.majorStep = function(A) {
          return arguments.length ? (g = +A[0], y = +A[1], C) : [g, y];
        }, C.minorStep = function(A) {
          return arguments.length ? (h = +A[0], m = +A[1], C) : [h, m];
        }, C.precision = function(A) {
          return arguments.length ? (k = +A, v = gu(l, a, 90), x = bu(e, t, k), N = gu(c, d, 90), E = bu(o, i, k), C) : k;
        }, C.majorExtent([[-180, -90 + Ct], [180, 90 - Ct]]).minorExtent([[-180, -80 - Ct], [180, 80 + Ct]]);
      };
      function gu(t, e, i) {
        var o = n.range(t, e - Ct, i).concat(e);
        return function(a) {
          return o.map(function(l) {
            return [a, l];
          });
        };
      }
      function bu(t, e, i) {
        var o = n.range(t, e - Ct, i).concat(e);
        return function(a) {
          return o.map(function(l) {
            return [l, a];
          });
        };
      }
      function Vs(t) {
        return t.source;
      }
      function Ws(t) {
        return t.target;
      }
      n.geo.greatArc = function() {
        var t = Vs, e, i = Ws, o;
        function a() {
          return {
            type: "LineString",
            coordinates: [e || t.apply(this, arguments), o || i.apply(this, arguments)]
          };
        }
        return a.distance = function() {
          return n.geo.distance(e || t.apply(this, arguments), o || i.apply(this, arguments));
        }, a.source = function(l) {
          return arguments.length ? (t = l, e = typeof l == "function" ? null : l, a) : t;
        }, a.target = function(l) {
          return arguments.length ? (i = l, o = typeof l == "function" ? null : l, a) : i;
        }, a.precision = function() {
          return arguments.length ? a : 0;
        }, a;
      }, n.geo.interpolate = function(t, e) {
        return Zh(t[0] * B, t[1] * B, e[0] * B, e[1] * B);
      };
      function Zh(t, e, i, o) {
        var a = Math.cos(e), l = Math.sin(e), d = Math.cos(o), c = Math.sin(o), h = a * Math.cos(t), m = a * Math.sin(t), g = d * Math.cos(i), y = d * Math.sin(i), v = 2 * Math.asin(Math.sqrt(de(o - e) + a * d * de(i - t))), x = 1 / Math.sin(v), N = v ? function(E) {
          var k = Math.sin(E *= v) * x, C = Math.sin(v - E) * x, O = C * h + k * g, A = C * m + k * y, R = C * l + k * c;
          return [Math.atan2(A, O) * V, Math.atan2(R, Math.sqrt(O * O + A * A)) * V];
        } : function() {
          return [t * V, e * V];
        };
        return N.distance = v, N;
      }
      n.geo.length = function(t) {
        return Ys = 0, n.geo.stream(t, Zr), Ys;
      };
      var Ys, Zr = {
        sphere: Ht,
        point: Ht,
        lineStart: tp,
        lineEnd: Ht,
        polygonStart: Ht,
        polygonEnd: Ht
      };
      function tp() {
        var t, e, i;
        Zr.point = function(a, l) {
          t = a * B, e = Math.sin(l *= B), i = Math.cos(l), Zr.point = o;
        }, Zr.lineEnd = function() {
          Zr.point = Zr.lineEnd = Ht;
        };
        function o(a, l) {
          var d = Math.sin(l *= B), c = Math.cos(l), h = D((a *= B) - t), m = Math.cos(h);
          Ys += Math.atan2(Math.sqrt((h = c * Math.sin(h)) * h + (h = i * d - e * c * m) * h), e * d + i * c * m), t = a, e = d, i = c;
        }
      }
      function xi(t, e) {
        function i(o, a) {
          var l = Math.cos(o), d = Math.cos(a), c = t(l * d);
          return [c * d * Math.sin(o), c * Math.sin(a)];
        }
        return i.invert = function(o, a) {
          var l = Math.sqrt(o * o + a * a), d = e(l), c = Math.sin(d), h = Math.cos(d);
          return [Math.atan2(o * c, l * h), Math.asin(l && a * c / l)];
        }, i;
      }
      var _u = xi(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (n.geo.azimuthalEqualArea = function() {
        return hr(_u);
      }).raw = _u;
      var yu = xi(function(t) {
        var e = Math.acos(t);
        return e && e / Math.sin(e);
      }, Lt);
      (n.geo.azimuthalEquidistant = function() {
        return hr(yu);
      }).raw = yu;
      function vu(t, e) {
        var i = Math.cos(t), o = function(c) {
          return Math.tan(qt / 4 + c / 2);
        }, a = t === e ? Math.sin(t) : Math.log(i / Math.cos(e)) / Math.log(o(e) / o(t)), l = i * Math.pow(o(t), a) / a;
        if (!a) return Co;
        function d(c, h) {
          l > 0 ? h < -st + Ct && (h = -st + Ct) : h > st - Ct && (h = st - Ct);
          var m = l / Math.pow(o(h), a);
          return [m * Math.sin(a * c), l - m * Math.cos(a * c)];
        }
        return d.invert = function(c, h) {
          var m = l - h, g = Tt(a) * Math.sqrt(c * c + m * m);
          return [Math.atan2(c, m) / a, 2 * Math.atan(Math.pow(l / g, 1 / a)) - st];
        }, d;
      }
      (n.geo.conicConformal = function() {
        return zs(vu);
      }).raw = vu;
      function wu(t, e) {
        var i = Math.cos(t), o = t === e ? Math.sin(t) : (i - Math.cos(e)) / (e - t), a = i / o + t;
        if (D(o) < Ct) return ki;
        function l(d, c) {
          var h = a - c;
          return [h * Math.sin(o * d), a - h * Math.cos(o * d)];
        }
        return l.invert = function(d, c) {
          var h = a - c;
          return [Math.atan2(d, h) / o, a - Tt(o) * Math.sqrt(d * d + h * h)];
        }, l;
      }
      (n.geo.conicEquidistant = function() {
        return zs(wu);
      }).raw = wu;
      var Eu = xi(function(t) {
        return 1 / t;
      }, Math.atan);
      (n.geo.gnomonic = function() {
        return hr(Eu);
      }).raw = Eu;
      function Co(t, e) {
        return [t, Math.log(Math.tan(qt / 4 + e / 2))];
      }
      Co.invert = function(t, e) {
        return [t, 2 * Math.atan(Math.exp(e)) - st];
      };
      function Su(t) {
        var e = hr(t), i = e.scale, o = e.translate, a = e.clipExtent, l;
        return e.scale = function() {
          var d = i.apply(e, arguments);
          return d === e ? l ? e.clipExtent(null) : e : d;
        }, e.translate = function() {
          var d = o.apply(e, arguments);
          return d === e ? l ? e.clipExtent(null) : e : d;
        }, e.clipExtent = function(d) {
          var c = a.apply(e, arguments);
          if (c === e) {
            if (l = d == null) {
              var h = qt * i(), m = o();
              a([[m[0] - h, m[1] - h], [m[0] + h, m[1] + h]]);
            }
          } else l && (c = null);
          return c;
        }, e.clipExtent(null);
      }
      (n.geo.mercator = function() {
        return Su(Co);
      }).raw = Co;
      var ku = xi(function() {
        return 1;
      }, Math.asin);
      (n.geo.orthographic = function() {
        return hr(ku);
      }).raw = ku;
      var xu = xi(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (n.geo.stereographic = function() {
        return hr(xu);
      }).raw = xu;
      function Ks(t, e) {
        return [Math.log(Math.tan(qt / 4 + e / 2)), -t];
      }
      Ks.invert = function(t, e) {
        return [-e, 2 * Math.atan(Math.exp(t)) - st];
      }, (n.geo.transverseMercator = function() {
        var t = Su(Ks), e = t.center, i = t.rotate;
        return t.center = function(o) {
          return o ? e([-o[1], o[0]]) : (o = e(), [o[1], -o[0]]);
        }, t.rotate = function(o) {
          return o ? i([o[0], o[1], o.length > 2 ? o[2] + 90 : 90]) : (o = i(), [o[0], o[1], o[2] - 90]);
        }, i([0, 0, 90]);
      }).raw = Ks, n.geom = {};
      function ti(t) {
        return t[0];
      }
      function Ci(t) {
        return t[1];
      }
      n.geom.hull = function(t) {
        var e = ti, i = Ci;
        if (arguments.length) return o(t);
        function o(a) {
          if (a.length < 3) return [];
          var l = ce(e), d = ce(i), c, h = a.length, m = [], g = [];
          for (c = 0; c < h; c++)
            m.push([+l.call(this, a[c], c), +d.call(this, a[c], c), c]);
          for (m.sort(ep), c = 0; c < h; c++) g.push([m[c][0], -m[c][1]]);
          var y = Cu(m), v = Cu(g), x = v[0] === y[0], N = v[v.length - 1] === y[y.length - 1], E = [];
          for (c = y.length - 1; c >= 0; --c) E.push(a[m[y[c]][2]]);
          for (c = +x; c < v.length - N; ++c) E.push(a[m[v[c]][2]]);
          return E;
        }
        return o.x = function(a) {
          return arguments.length ? (e = a, o) : e;
        }, o.y = function(a) {
          return arguments.length ? (i = a, o) : i;
        }, o;
      };
      function Cu(t) {
        for (var e = t.length, i = [0, 1], o = 2, a = 2; a < e; a++) {
          for (; o > 1 && Dt(t[i[o - 2]], t[i[o - 1]], t[a]) <= 0; ) --o;
          i[o++] = a;
        }
        return i.slice(0, o);
      }
      function ep(t, e) {
        return t[0] - e[0] || t[1] - e[1];
      }
      n.geom.polygon = function(t) {
        return Kt(t, Mo), t;
      };
      var Mo = n.geom.polygon.prototype = [];
      Mo.area = function() {
        for (var t = -1, e = this.length, i, o = this[e - 1], a = 0; ++t < e; )
          i = o, o = this[t], a += i[1] * o[0] - i[0] * o[1];
        return a * 0.5;
      }, Mo.centroid = function(t) {
        var e = -1, i = this.length, o = 0, a = 0, l, d = this[i - 1], c;
        for (arguments.length || (t = -1 / (6 * this.area())); ++e < i; )
          l = d, d = this[e], c = l[0] * d[1] - d[0] * l[1], o += (l[0] + d[0]) * c, a += (l[1] + d[1]) * c;
        return [o * t, a * t];
      }, Mo.clip = function(t) {
        for (var e, i = Mu(t), o = -1, a = this.length - Mu(this), l, d, c = this[a - 1], h, m, g; ++o < a; ) {
          for (e = t.slice(), t.length = 0, h = this[o], m = e[(d = e.length - i) - 1], l = -1; ++l < d; )
            g = e[l], Xs(g, c, h) ? (Xs(m, c, h) || t.push(Gs(m, g, c, h)), t.push(g)) : Xs(m, c, h) && t.push(Gs(m, g, c, h)), m = g;
          i && t.push(t[0]), c = h;
        }
        return t;
      };
      function Xs(t, e, i) {
        return (i[0] - e[0]) * (t[1] - e[1]) < (i[1] - e[1]) * (t[0] - e[0]);
      }
      function Gs(t, e, i, o) {
        var a = t[0], l = i[0], d = e[0] - a, c = o[0] - l, h = t[1], m = i[1], g = e[1] - h, y = o[1] - m, v = (c * (h - m) - y * (a - l)) / (y * d - c * g);
        return [a + v * d, h + v * g];
      }
      function Mu(t) {
        var e = t[0], i = t[t.length - 1];
        return !(e[0] - i[0] || e[1] - i[1]);
      }
      var ei, Rr, ni, Au = [], Js, Mi, Tu = [];
      function np() {
        Ro(this), this.edge = this.site = this.circle = null;
      }
      function Ru(t) {
        var e = Au.pop() || new np();
        return e.site = t, e;
      }
      function Qs(t) {
        ii(t), ni.remove(t), Au.push(t), Ro(t);
      }
      function rp(t) {
        var e = t.circle, i = e.x, o = e.cy, a = {
          x: i,
          y: o
        }, l = t.P, d = t.N, c = [t];
        Qs(t);
        for (var h = l; h.circle && D(i - h.circle.x) < Ct && D(o - h.circle.cy) < Ct; )
          l = h.P, c.unshift(h), Qs(h), h = l;
        c.unshift(h), ii(h);
        for (var m = d; m.circle && D(i - m.circle.x) < Ct && D(o - m.circle.cy) < Ct; )
          d = m.N, c.push(m), Qs(m), m = d;
        c.push(m), ii(m);
        var g = c.length, y;
        for (y = 1; y < g; ++y)
          m = c[y], h = c[y - 1], Ao(m.edge, h.site, m.site, a);
        h = c[0], m = c[g - 1], m.edge = Ai(h.site, m.site, null, a), ri(h), ri(m);
      }
      function ip(t) {
        for (var e = t.x, i = t.y, o, a, l, d, c = ni._; c; )
          if (l = Nu(c, i) - e, l > Ct) c = c.L;
          else if (d = e - op(c, i), d > Ct) {
            if (!c.R) {
              o = c;
              break;
            }
            c = c.R;
          } else {
            l > -Ct ? (o = c.P, a = c) : d > -Ct ? (o = c, a = c.N) : o = a = c;
            break;
          }
        var h = Ru(t);
        if (ni.insert(o, h), !(!o && !a)) {
          if (o === a) {
            ii(o), a = Ru(o.site), ni.insert(h, a), h.edge = a.edge = Ai(o.site, h.site), ri(o), ri(a);
            return;
          }
          if (!a) {
            h.edge = Ai(o.site, h.site);
            return;
          }
          ii(o), ii(a);
          var m = o.site, g = m.x, y = m.y, v = t.x - g, x = t.y - y, N = a.site, E = N.x - g, k = N.y - y, C = 2 * (v * k - x * E), O = v * v + x * x, A = E * E + k * k, R = {
            x: (k * O - x * A) / C + g,
            y: (v * A - E * O) / C + y
          };
          Ao(a.edge, m, N, R), h.edge = Ai(m, t, null, R), a.edge = Ai(t, N, null, R), ri(o), ri(a);
        }
      }
      function Nu(t, e) {
        var i = t.site, o = i.x, a = i.y, l = a - e;
        if (!l) return o;
        var d = t.P;
        if (!d) return -1 / 0;
        i = d.site;
        var c = i.x, h = i.y, m = h - e;
        if (!m) return c;
        var g = c - o, y = 1 / l - 1 / m, v = g / m;
        return y ? (-v + Math.sqrt(v * v - 2 * y * (g * g / (-2 * m) - h + m / 2 + a - l / 2))) / y + o : (o + c) / 2;
      }
      function op(t, e) {
        var i = t.N;
        if (i) return Nu(i, e);
        var o = t.site;
        return o.y === e ? o.x : 1 / 0;
      }
      function Ou(t) {
        this.site = t, this.edges = [];
      }
      Ou.prototype.prepare = function() {
        for (var t = this.edges, e = t.length, i; e--; )
          i = t[e].edge, (!i.b || !i.a) && t.splice(e, 1);
        return t.sort(Lu), t.length;
      };
      function sp(t) {
        for (var e = t[0][0], i = t[1][0], o = t[0][1], a = t[1][1], l, d, c, h, m = Rr, g = m.length, y, v, x, N, E, k; g--; )
          if (y = m[g], !(!y || !y.prepare()))
            for (x = y.edges, N = x.length, v = 0; v < N; )
              k = x[v].end(), c = k.x, h = k.y, E = x[++v % N].start(), l = E.x, d = E.y, (D(c - l) > Ct || D(h - d) > Ct) && (x.splice(v, 0, new To(cp(y.site, k, D(c - e) < Ct && a - h > Ct ? {
                x: e,
                y: D(l - e) < Ct ? d : a
              } : D(h - a) < Ct && i - c > Ct ? {
                x: D(d - a) < Ct ? l : i,
                y: a
              } : D(c - i) < Ct && h - o > Ct ? {
                x: i,
                y: D(l - i) < Ct ? d : o
              } : D(h - o) < Ct && c - e > Ct ? {
                x: D(d - o) < Ct ? l : e,
                y: o
              } : null), y.site, null)), ++N);
      }
      function Lu(t, e) {
        return e.angle - t.angle;
      }
      function ap() {
        Ro(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function ri(t) {
        var e = t.P, i = t.N;
        if (!(!e || !i)) {
          var o = e.site, a = t.site, l = i.site;
          if (o !== l) {
            var d = a.x, c = a.y, h = o.x - d, m = o.y - c, g = l.x - d, k = l.y - c, y = 2 * (h * k - m * g);
            if (!(y >= -vr)) {
              var v = h * h + m * m, x = g * g + k * k, N = (k * v - m * x) / y, E = (h * x - g * v) / y, k = E + c, C = Tu.pop() || new ap();
              C.arc = t, C.site = a, C.x = N + d, C.y = k + Math.sqrt(N * N + E * E), C.cy = k, t.circle = C;
              for (var O = null, A = Mi._; A; )
                if (C.y < A.y || C.y === A.y && C.x <= A.x)
                  if (A.L) A = A.L;
                  else {
                    O = A.P;
                    break;
                  }
                else if (A.R) A = A.R;
                else {
                  O = A;
                  break;
                }
              Mi.insert(O, C), O || (Js = C);
            }
          }
        }
      }
      function ii(t) {
        var e = t.circle;
        e && (e.P || (Js = e.N), Mi.remove(e), Tu.push(e), Ro(e), t.circle = null);
      }
      function lp(t) {
        for (var e = ei, i = eu(t[0][0], t[0][1], t[1][0], t[1][1]), o = e.length, a; o--; )
          a = e[o], (!up(a, t) || !i(a) || D(a.a.x - a.b.x) < Ct && D(a.a.y - a.b.y) < Ct) && (a.a = a.b = null, e.splice(o, 1));
      }
      function up(t, e) {
        var i = t.b;
        if (i) return !0;
        var o = t.a, a = e[0][0], l = e[1][0], d = e[0][1], c = e[1][1], h = t.l, m = t.r, g = h.x, y = h.y, v = m.x, x = m.y, N = (g + v) / 2, E = (y + x) / 2, k, C;
        if (x === y) {
          if (N < a || N >= l) return;
          if (g > v) {
            if (!o) o = {
              x: N,
              y: d
            };
            else if (o.y >= c) return;
            i = {
              x: N,
              y: c
            };
          } else {
            if (!o) o = {
              x: N,
              y: c
            };
            else if (o.y < d) return;
            i = {
              x: N,
              y: d
            };
          }
        } else if (k = (g - v) / (x - y), C = E - k * N, k < -1 || k > 1)
          if (g > v) {
            if (!o) o = {
              x: (d - C) / k,
              y: d
            };
            else if (o.y >= c) return;
            i = {
              x: (c - C) / k,
              y: c
            };
          } else {
            if (!o) o = {
              x: (c - C) / k,
              y: c
            };
            else if (o.y < d) return;
            i = {
              x: (d - C) / k,
              y: d
            };
          }
        else if (y < x) {
          if (!o) o = {
            x: a,
            y: k * a + C
          };
          else if (o.x >= l) return;
          i = {
            x: l,
            y: k * l + C
          };
        } else {
          if (!o) o = {
            x: l,
            y: k * l + C
          };
          else if (o.x < a) return;
          i = {
            x: a,
            y: k * a + C
          };
        }
        return t.a = o, t.b = i, !0;
      }
      function Iu(t, e) {
        this.l = t, this.r = e, this.a = this.b = null;
      }
      function Ai(t, e, i, o) {
        var a = new Iu(t, e);
        return ei.push(a), i && Ao(a, t, e, i), o && Ao(a, e, t, o), Rr[t.i].edges.push(new To(a, t, e)), Rr[e.i].edges.push(new To(a, e, t)), a;
      }
      function cp(t, e, i) {
        var o = new Iu(t, null);
        return o.a = e, o.b = i, ei.push(o), o;
      }
      function Ao(t, e, i, o) {
        !t.a && !t.b ? (t.a = o, t.l = e, t.r = i) : t.l === i ? t.b = o : t.a = o;
      }
      function To(t, e, i) {
        var o = t.a, a = t.b;
        this.edge = t, this.site = e, this.angle = i ? Math.atan2(i.y - e.y, i.x - e.x) : t.l === e ? Math.atan2(a.x - o.x, o.y - a.y) : Math.atan2(o.x - a.x, a.y - o.y);
      }
      To.prototype = {
        start: function() {
          return this.edge.l === this.site ? this.edge.a : this.edge.b;
        },
        end: function() {
          return this.edge.l === this.site ? this.edge.b : this.edge.a;
        }
      };
      function Zs() {
        this._ = null;
      }
      function Ro(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      Zs.prototype = {
        insert: function(t, e) {
          var i, o, a;
          if (t) {
            if (e.P = t, e.N = t.N, t.N && (t.N.P = e), t.N = e, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = e;
            } else
              t.R = e;
            i = t;
          } else this._ ? (t = Pu(this._), e.P = null, e.N = t, t.P = t.L = e, i = t) : (e.P = e.N = null, this._ = e, i = null);
          for (e.L = e.R = null, e.U = i, e.C = !0, t = e; i && i.C; )
            o = i.U, i === o.L ? (a = o.R, a && a.C ? (i.C = a.C = !1, o.C = !0, t = o) : (t === i.R && (Ti(this, i), t = i, i = t.U), i.C = !1, o.C = !0, Ri(this, o))) : (a = o.L, a && a.C ? (i.C = a.C = !1, o.C = !0, t = o) : (t === i.L && (Ri(this, i), t = i, i = t.U), i.C = !1, o.C = !0, Ti(this, o))), i = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var e = t.U, i, o = t.L, a = t.R, l, d;
          if (o ? a ? l = Pu(a) : l = o : l = a, e ? e.L === t ? e.L = l : e.R = l : this._ = l, o && a ? (d = l.C, l.C = t.C, l.L = o, o.U = l, l !== a ? (e = l.U, l.U = t.U, t = l.R, e.L = t, l.R = a, a.U = l) : (l.U = e, e = l, t = l.R)) : (d = t.C, t = l), t && (t.U = e), !d) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === e.L) {
                if (i = e.R, i.C && (i.C = !1, e.C = !0, Ti(this, e), i = e.R), i.L && i.L.C || i.R && i.R.C) {
                  (!i.R || !i.R.C) && (i.L.C = !1, i.C = !0, Ri(this, i), i = e.R), i.C = e.C, e.C = i.R.C = !1, Ti(this, e), t = this._;
                  break;
                }
              } else if (i = e.L, i.C && (i.C = !1, e.C = !0, Ri(this, e), i = e.L), i.L && i.L.C || i.R && i.R.C) {
                (!i.L || !i.L.C) && (i.R.C = !1, i.C = !0, Ti(this, i), i = e.L), i.C = e.C, e.C = i.L.C = !1, Ri(this, e), t = this._;
                break;
              }
              i.C = !0, t = e, e = e.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function Ti(t, e) {
        var i = e, o = e.R, a = i.U;
        a ? a.L === i ? a.L = o : a.R = o : t._ = o, o.U = a, i.U = o, i.R = o.L, i.R && (i.R.U = i), o.L = i;
      }
      function Ri(t, e) {
        var i = e, o = e.L, a = i.U;
        a ? a.L === i ? a.L = o : a.R = o : t._ = o, o.U = a, i.U = o, i.L = o.R, i.L && (i.L.U = i), o.R = i;
      }
      function Pu(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function ta(t, e) {
        var i = t.sort(fp).pop(), o, a, l;
        for (ei = [], Rr = new Array(t.length), ni = new Zs(), Mi = new Zs(); ; )
          if (l = Js, i && (!l || i.y < l.y || i.y === l.y && i.x < l.x))
            (i.x !== o || i.y !== a) && (Rr[i.i] = new Ou(i), ip(i), o = i.x, a = i.y), i = t.pop();
          else if (l)
            rp(l.arc);
          else
            break;
        e && (lp(e), sp(e));
        var d = {
          cells: Rr,
          edges: ei
        };
        return ni = Mi = ei = Rr = null, d;
      }
      function fp(t, e) {
        return e.y - t.y || e.x - t.x;
      }
      n.geom.voronoi = function(t) {
        var e = ti, i = Ci, o = e, a = i, l = No;
        if (t) return d(t);
        function d(h) {
          var m = new Array(h.length), g = l[0][0], y = l[0][1], v = l[1][0], x = l[1][1];
          return ta(c(h), l).cells.forEach(function(N, E) {
            var k = N.edges, C = N.site, O = m[E] = k.length ? k.map(function(A) {
              var R = A.start();
              return [R.x, R.y];
            }) : C.x >= g && C.x <= v && C.y >= y && C.y <= x ? [[g, x], [v, x], [v, y], [g, y]] : [];
            O.point = h[E];
          }), m;
        }
        function c(h) {
          return h.map(function(m, g) {
            return {
              x: Math.round(o(m, g) / Ct) * Ct,
              y: Math.round(a(m, g) / Ct) * Ct,
              i: g
            };
          });
        }
        return d.links = function(h) {
          return ta(c(h)).edges.filter(function(m) {
            return m.l && m.r;
          }).map(function(m) {
            return {
              source: h[m.l.i],
              target: h[m.r.i]
            };
          });
        }, d.triangles = function(h) {
          var m = [];
          return ta(c(h)).cells.forEach(function(g, y) {
            for (var v = g.site, x = g.edges.sort(Lu), N = -1, E = x.length, k, C = x[E - 1].edge, O = C.l === v ? C.r : C.l; ++N < E; )
              k = O, C = x[N].edge, O = C.l === v ? C.r : C.l, y < k.i && y < O.i && dp(v, k, O) < 0 && m.push([h[y], h[k.i], h[O.i]]);
          }), m;
        }, d.x = function(h) {
          return arguments.length ? (o = ce(e = h), d) : e;
        }, d.y = function(h) {
          return arguments.length ? (a = ce(i = h), d) : i;
        }, d.clipExtent = function(h) {
          return arguments.length ? (l = h ?? No, d) : l === No ? null : l;
        }, d.size = function(h) {
          return arguments.length ? d.clipExtent(h && [[0, 0], h]) : l === No ? null : l && l[1];
        }, d;
      };
      var No = [[-1e6, -1e6], [1e6, 1e6]];
      function dp(t, e, i) {
        return (t.x - i.x) * (e.y - t.y) - (t.x - e.x) * (i.y - t.y);
      }
      n.geom.delaunay = function(t) {
        return n.geom.voronoi().triangles(t);
      }, n.geom.quadtree = function(t, e, i, o, a) {
        var l = ti, d = Ci, c;
        if (c = arguments.length)
          return l = hp, d = pp, c === 3 && (a = i, o = e, i = e = 0), h(t);
        function h(m) {
          var g, y = ce(l), v = ce(d), x, N, E, k, C, O, A, R;
          if (e != null)
            C = e, O = i, A = o, R = a;
          else if (A = R = -(C = O = 1 / 0), x = [], N = [], k = m.length, c) for (E = 0; E < k; ++E)
            g = m[E], g.x < C && (C = g.x), g.y < O && (O = g.y), g.x > A && (A = g.x), g.y > R && (R = g.y), x.push(g.x), N.push(g.y);
          else for (E = 0; E < k; ++E) {
            var X = +y(g = m[E], E), K = +v(g, E);
            X < C && (C = X), K < O && (O = K), X > A && (A = X), K > R && (R = K), x.push(X), N.push(K);
          }
          var H = A - C, j = R - O;
          H > j ? R = O + H : A = C + j;
          function ut(yt, Et, Q, ft, bt, tt, mt, Rt) {
            if (!(isNaN(Q) || isNaN(ft)))
              if (yt.leaf) {
                var Bt = yt.x, Yt = yt.y;
                if (Bt != null)
                  if (D(Bt - Q) + D(Yt - ft) < 0.01)
                    pt(yt, Et, Q, ft, bt, tt, mt, Rt);
                  else {
                    var oe = yt.point;
                    yt.x = yt.y = yt.point = null, pt(yt, oe, Bt, Yt, bt, tt, mt, Rt), pt(yt, Et, Q, ft, bt, tt, mt, Rt);
                  }
                else
                  yt.x = Q, yt.y = ft, yt.point = Et;
              } else
                pt(yt, Et, Q, ft, bt, tt, mt, Rt);
          }
          function pt(yt, Et, Q, ft, bt, tt, mt, Rt) {
            var Bt = (bt + mt) * 0.5, Yt = (tt + Rt) * 0.5, oe = Q >= Bt, pe = ft >= Yt, on = pe << 1 | oe;
            yt.leaf = !1, yt = yt.nodes[on] || (yt.nodes[on] = Du()), oe ? bt = Bt : mt = Bt, pe ? tt = Yt : Rt = Yt, ut(yt, Et, Q, ft, bt, tt, mt, Rt);
          }
          var xt = Du();
          if (xt.add = function(yt) {
            ut(xt, yt, +y(yt, ++E), +v(yt, E), C, O, A, R);
          }, xt.visit = function(yt) {
            Ni(yt, xt, C, O, A, R);
          }, xt.find = function(yt) {
            return mp(xt, yt[0], yt[1], C, O, A, R);
          }, E = -1, e == null) {
            for (; ++E < k; )
              ut(xt, m[E], x[E], N[E], C, O, A, R);
            --E;
          } else m.forEach(xt.add);
          return x = N = m = g = null, xt;
        }
        return h.x = function(m) {
          return arguments.length ? (l = m, h) : l;
        }, h.y = function(m) {
          return arguments.length ? (d = m, h) : d;
        }, h.extent = function(m) {
          return arguments.length ? (m == null ? e = i = o = a = null : (e = +m[0][0], i = +m[0][1], o = +m[1][0], a = +m[1][1]), h) : e == null ? null : [[e, i], [o, a]];
        }, h.size = function(m) {
          return arguments.length ? (m == null ? e = i = o = a = null : (e = i = 0, o = +m[0], a = +m[1]), h) : e == null ? null : [o - e, a - i];
        }, h;
      };
      function hp(t) {
        return t.x;
      }
      function pp(t) {
        return t.y;
      }
      function Du() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function Ni(t, e, i, o, a, l) {
        if (!t(e, i, o, a, l)) {
          var d = (i + a) * 0.5, c = (o + l) * 0.5, h = e.nodes;
          h[0] && Ni(t, h[0], i, o, d, c), h[1] && Ni(t, h[1], d, o, a, c), h[2] && Ni(t, h[2], i, c, d, l), h[3] && Ni(t, h[3], d, c, a, l);
        }
      }
      function mp(t, e, i, o, a, l, d) {
        var c = 1 / 0, h;
        return (function m(g, y, v, x, N) {
          if (!(y > l || v > d || x < o || N < a)) {
            if (E = g.point) {
              var E, k = e - g.x, C = i - g.y, O = k * k + C * C;
              if (O < c) {
                var A = Math.sqrt(c = O);
                o = e - A, a = i - A, l = e + A, d = i + A, h = E;
              }
            }
            for (var R = g.nodes, X = (y + x) * 0.5, K = (v + N) * 0.5, H = e >= X, j = i >= K, ut = j << 1 | H, pt = ut + 4; ut < pt; ++ut)
              if (g = R[ut & 3]) switch (ut & 3) {
                case 0:
                  m(g, y, v, X, K);
                  break;
                case 1:
                  m(g, X, v, x, K);
                  break;
                case 2:
                  m(g, y, K, X, N);
                  break;
                case 3:
                  m(g, X, K, x, N);
                  break;
              }
          }
        })(t, o, a, l, d), h;
      }
      n.interpolateRgb = ea;
      function ea(t, e) {
        t = n.rgb(t), e = n.rgb(e);
        var i = t.r, o = t.g, a = t.b, l = e.r - i, d = e.g - o, c = e.b - a;
        return function(h) {
          return "#" + Xr(Math.round(i + l * h)) + Xr(Math.round(o + d * h)) + Xr(Math.round(a + c * h));
        };
      }
      n.interpolateObject = Fu;
      function Fu(t, e) {
        var i = {}, o = {}, a;
        for (a in t)
          a in e ? i[a] = Nr(t[a], e[a]) : o[a] = t[a];
        for (a in e)
          a in t || (o[a] = e[a]);
        return function(l) {
          for (a in i) o[a] = i[a](l);
          return o;
        };
      }
      n.interpolateNumber = ir;
      function ir(t, e) {
        return t = +t, e = +e, function(i) {
          return t * (1 - i) + e * i;
        };
      }
      n.interpolateString = $u;
      function $u(t, e) {
        var i = na.lastIndex = ra.lastIndex = 0, o, a, l, d = -1, c = [], h = [];
        for (t = t + "", e = e + ""; (o = na.exec(t)) && (a = ra.exec(e)); )
          (l = a.index) > i && (l = e.slice(i, l), c[d] ? c[d] += l : c[++d] = l), (o = o[0]) === (a = a[0]) ? c[d] ? c[d] += a : c[++d] = a : (c[++d] = null, h.push({
            i: d,
            x: ir(o, a)
          })), i = ra.lastIndex;
        return i < e.length && (l = e.slice(i), c[d] ? c[d] += l : c[++d] = l), c.length < 2 ? h[0] ? (e = h[0].x, function(m) {
          return e(m) + "";
        }) : function() {
          return e;
        } : (e = h.length, function(m) {
          for (var g = 0, y; g < e; ++g) c[(y = h[g]).i] = y.x(m);
          return c.join("");
        });
      }
      var na = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, ra = new RegExp(na.source, "g");
      n.interpolate = Nr;
      function Nr(t, e) {
        for (var i = n.interpolators.length, o; --i >= 0 && !(o = n.interpolators[i](t, e)); ) ;
        return o;
      }
      n.interpolators = [function(t, e) {
        var i = typeof e;
        return (i === "string" ? to.has(e.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(e) ? ea : $u : e instanceof te ? ea : Array.isArray(e) ? Oo : i === "object" && isNaN(e) ? Fu : ir)(t, e);
      }], n.interpolateArray = Oo;
      function Oo(t, e) {
        var i = [], o = [], a = t.length, l = e.length, d = Math.min(t.length, e.length), c;
        for (c = 0; c < d; ++c) i.push(Nr(t[c], e[c]));
        for (; c < a; ++c) o[c] = t[c];
        for (; c < l; ++c) o[c] = e[c];
        return function(h) {
          for (c = 0; c < d; ++c) o[c] = i[c](h);
          return o;
        };
      }
      var zu = function() {
        return Lt;
      }, gp = n.map({
        linear: zu,
        poly: Ep,
        quad: function() {
          return yp;
        },
        cubic: function() {
          return vp;
        },
        sin: function() {
          return Sp;
        },
        exp: function() {
          return kp;
        },
        circle: function() {
          return xp;
        },
        elastic: Cp,
        back: Mp,
        bounce: function() {
          return Ap;
        }
      }), bp = n.map({
        in: Lt,
        out: Uu,
        "in-out": Bu,
        "out-in": function(t) {
          return Bu(Uu(t));
        }
      });
      n.ease = function(t) {
        var e = t.indexOf("-"), i = e >= 0 ? t.slice(0, e) : t, o = e >= 0 ? t.slice(e + 1) : "in";
        return i = gp.get(i) || zu, o = bp.get(o) || Lt, _p(o(i.apply(null, s.call(arguments, 1))));
      };
      function _p(t) {
        return function(e) {
          return e <= 0 ? 0 : e >= 1 ? 1 : t(e);
        };
      }
      function Uu(t) {
        return function(e) {
          return 1 - t(1 - e);
        };
      }
      function Bu(t) {
        return function(e) {
          return 0.5 * (e < 0.5 ? t(2 * e) : 2 - t(2 - 2 * e));
        };
      }
      function yp(t) {
        return t * t;
      }
      function vp(t) {
        return t * t * t;
      }
      function wp(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var e = t * t, i = e * t;
        return 4 * (t < 0.5 ? i : 3 * (t - e) + i - 0.75);
      }
      function Ep(t) {
        return function(e) {
          return Math.pow(e, t);
        };
      }
      function Sp(t) {
        return 1 - Math.cos(t * st);
      }
      function kp(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function xp(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function Cp(t, e) {
        var i;
        return arguments.length < 2 && (e = 0.45), arguments.length ? i = e / fn * Math.asin(1 / t) : (t = 1, i = e / 4), function(o) {
          return 1 + t * Math.pow(2, -10 * o) * Math.sin((o - i) * fn / e);
        };
      }
      function Mp(t) {
        return t || (t = 1.70158), function(e) {
          return e * e * ((t + 1) * e - t);
        };
      }
      function Ap(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      n.interpolateHcl = Tp;
      function Tp(t, e) {
        t = n.hcl(t), e = n.hcl(e);
        var i = t.h, o = t.c, a = t.l, l = e.h - i, d = e.c - o, c = e.l - a;
        return isNaN(d) && (d = 0, o = isNaN(o) ? e.c : o), isNaN(l) ? (l = 0, i = isNaN(i) ? e.h : i) : l > 180 ? l -= 360 : l < -180 && (l += 360), function(h) {
          return he(i + l * h, o + d * h, a + c * h) + "";
        };
      }
      n.interpolateHsl = Rp;
      function Rp(t, e) {
        t = n.hsl(t), e = n.hsl(e);
        var i = t.h, o = t.s, a = t.l, l = e.h - i, d = e.s - o, c = e.l - a;
        return isNaN(d) && (d = 0, o = isNaN(o) ? e.s : o), isNaN(l) ? (l = 0, i = isNaN(i) ? e.h : i) : l > 180 ? l -= 360 : l < -180 && (l += 360), function(h) {
          return rn(i + l * h, o + d * h, a + c * h) + "";
        };
      }
      n.interpolateLab = Np;
      function Np(t, e) {
        t = n.lab(t), e = n.lab(e);
        var i = t.l, o = t.a, a = t.b, l = e.l - i, d = e.a - o, c = e.b - a;
        return function(h) {
          return Al(i + l * h, o + d * h, a + c * h) + "";
        };
      }
      n.interpolateRound = ju;
      function ju(t, e) {
        return e -= t, function(i) {
          return Math.round(t + e * i);
        };
      }
      n.transform = function(t) {
        var e = f.createElementNS(n.ns.prefix.svg, "g");
        return (n.transform = function(i) {
          if (i != null) {
            e.setAttribute("transform", i);
            var o = e.transform.baseVal.consolidate();
          }
          return new qu(o ? o.matrix : Lp);
        })(t);
      };
      function qu(t) {
        var e = [t.a, t.b], i = [t.c, t.d], o = Vu(e), a = Hu(e, i), l = Vu(Op(i, e, -a)) || 0;
        e[0] * i[1] < i[0] * e[1] && (e[0] *= -1, e[1] *= -1, o *= -1, a *= -1), this.rotate = (o ? Math.atan2(e[1], e[0]) : Math.atan2(-i[0], i[1])) * V, this.translate = [t.e, t.f], this.scale = [o, l], this.skew = l ? Math.atan2(a, l) * V : 0;
      }
      qu.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function Hu(t, e) {
        return t[0] * e[0] + t[1] * e[1];
      }
      function Vu(t) {
        var e = Math.sqrt(Hu(t, t));
        return e && (t[0] /= e, t[1] /= e), e;
      }
      function Op(t, e, i) {
        return t[0] += i * e[0], t[1] += i * e[1], t;
      }
      var Lp = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      n.interpolateTransform = Wu;
      function oi(t) {
        return t.length ? t.pop() + "," : "";
      }
      function Ip(t, e, i, o) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var a = i.push("translate(", null, ",", null, ")");
          o.push({
            i: a - 4,
            x: ir(t[0], e[0])
          }, {
            i: a - 2,
            x: ir(t[1], e[1])
          });
        } else (e[0] || e[1]) && i.push("translate(" + e + ")");
      }
      function Pp(t, e, i, o) {
        t !== e ? (t - e > 180 ? e += 360 : e - t > 180 && (t += 360), o.push({
          i: i.push(oi(i) + "rotate(", null, ")") - 2,
          x: ir(t, e)
        })) : e && i.push(oi(i) + "rotate(" + e + ")");
      }
      function Dp(t, e, i, o) {
        t !== e ? o.push({
          i: i.push(oi(i) + "skewX(", null, ")") - 2,
          x: ir(t, e)
        }) : e && i.push(oi(i) + "skewX(" + e + ")");
      }
      function Fp(t, e, i, o) {
        if (t[0] !== e[0] || t[1] !== e[1]) {
          var a = i.push(oi(i) + "scale(", null, ",", null, ")");
          o.push({
            i: a - 4,
            x: ir(t[0], e[0])
          }, {
            i: a - 2,
            x: ir(t[1], e[1])
          });
        } else (e[0] !== 1 || e[1] !== 1) && i.push(oi(i) + "scale(" + e + ")");
      }
      function Wu(t, e) {
        var i = [], o = [];
        return t = n.transform(t), e = n.transform(e), Ip(t.translate, e.translate, i, o), Pp(t.rotate, e.rotate, i, o), Dp(t.skew, e.skew, i, o), Fp(t.scale, e.scale, i, o), t = e = null, function(a) {
          for (var l = -1, d = o.length, c; ++l < d; ) i[(c = o[l]).i] = c.x(a);
          return i.join("");
        };
      }
      function $p(t, e) {
        return e = (e -= t = +t) || 1 / e, function(i) {
          return (i - t) / e;
        };
      }
      function zp(t, e) {
        return e = (e -= t = +t) || 1 / e, function(i) {
          return Math.max(0, Math.min(1, (i - t) / e));
        };
      }
      n.layout = {}, n.layout.bundle = function() {
        return function(t) {
          for (var e = [], i = -1, o = t.length; ++i < o; ) e.push(Up(t[i]));
          return e;
        };
      };
      function Up(t) {
        for (var e = t.source, i = t.target, o = Bp(e, i), a = [e]; e !== o; )
          e = e.parent, a.push(e);
        for (var l = a.length; i !== o; )
          a.splice(l, 0, i), i = i.parent;
        return a;
      }
      function Yu(t) {
        for (var e = [], i = t.parent; i != null; )
          e.push(t), t = i, i = i.parent;
        return e.push(t), e;
      }
      function Bp(t, e) {
        if (t === e) return t;
        for (var i = Yu(t), o = Yu(e), a = i.pop(), l = o.pop(), d = null; a === l; )
          d = a, a = i.pop(), l = o.pop();
        return d;
      }
      n.layout.chord = function() {
        var t = {}, e, i, o, a, l = 0, d, c, h;
        function m() {
          var y = {}, v = [], x = n.range(a), N = [], E, k, C, O, A;
          for (e = [], i = [], E = 0, O = -1; ++O < a; ) {
            for (k = 0, A = -1; ++A < a; )
              k += o[O][A];
            v.push(k), N.push(n.range(a)), E += k;
          }
          for (d && x.sort(function(xt, yt) {
            return d(v[xt], v[yt]);
          }), c && N.forEach(function(xt, yt) {
            xt.sort(function(Et, Q) {
              return c(o[yt][Et], o[yt][Q]);
            });
          }), E = (fn - l * a) / E, k = 0, O = -1; ++O < a; ) {
            for (C = k, A = -1; ++A < a; ) {
              var R = x[O], X = N[R][A], K = o[R][X], H = k, j = k += K * E;
              y[R + "-" + X] = {
                index: R,
                subindex: X,
                startAngle: H,
                endAngle: j,
                value: K
              };
            }
            i[R] = {
              index: R,
              startAngle: C,
              endAngle: k,
              value: v[R]
            }, k += l;
          }
          for (O = -1; ++O < a; )
            for (A = O - 1; ++A < a; ) {
              var ut = y[O + "-" + A], pt = y[A + "-" + O];
              (ut.value || pt.value) && e.push(ut.value < pt.value ? {
                source: pt,
                target: ut
              } : {
                source: ut,
                target: pt
              });
            }
          h && g();
        }
        function g() {
          e.sort(function(y, v) {
            return h((y.source.value + y.target.value) / 2, (v.source.value + v.target.value) / 2);
          });
        }
        return t.matrix = function(y) {
          return arguments.length ? (a = (o = y) && o.length, e = i = null, t) : o;
        }, t.padding = function(y) {
          return arguments.length ? (l = y, e = i = null, t) : l;
        }, t.sortGroups = function(y) {
          return arguments.length ? (d = y, e = i = null, t) : d;
        }, t.sortSubgroups = function(y) {
          return arguments.length ? (c = y, e = null, t) : c;
        }, t.sortChords = function(y) {
          return arguments.length ? (h = y, e && g(), t) : h;
        }, t.chords = function() {
          return e || m(), e;
        }, t.groups = function() {
          return i || m(), i;
        }, t;
      }, n.layout.force = function() {
        var t = {}, e = n.dispatch("start", "tick", "end"), i, o = [1, 1], a, l, d = 0.9, c = Wp, h = Yp, m = -30, g = Kp, y = 0.1, v = 0.64, x = [], N = [], E, k, C;
        function O(R) {
          return function(X, K, H, j) {
            if (X.point !== R) {
              var ut = X.cx - R.x, pt = X.cy - R.y, xt = j - K, yt = ut * ut + pt * pt;
              if (xt * xt / v < yt) {
                if (yt < g) {
                  var Et = X.charge / yt;
                  R.px -= ut * Et, R.py -= pt * Et;
                }
                return !0;
              }
              if (X.point && yt && yt < g) {
                var Et = X.pointCharge / yt;
                R.px -= ut * Et, R.py -= pt * Et;
              }
            }
            return !X.charge;
          };
        }
        t.tick = function() {
          if ((l *= 0.99) < 5e-3)
            return i = null, e.end({
              type: "end",
              alpha: l = 0
            }), !0;
          var R = x.length, X = N.length, K, H, j, ut, pt, xt, yt, Et, Q;
          for (H = 0; H < X; ++H)
            j = N[H], ut = j.source, pt = j.target, Et = pt.x - ut.x, Q = pt.y - ut.y, (xt = Et * Et + Q * Q) && (xt = l * k[H] * ((xt = Math.sqrt(xt)) - E[H]) / xt, Et *= xt, Q *= xt, pt.x -= Et * (yt = ut.weight + pt.weight ? ut.weight / (ut.weight + pt.weight) : 0.5), pt.y -= Q * yt, ut.x += Et * (yt = 1 - yt), ut.y += Q * yt);
          if ((yt = l * y) && (Et = o[0] / 2, Q = o[1] / 2, H = -1, yt))
            for (; ++H < R; )
              j = x[H], j.x += (Et - j.x) * yt, j.y += (Q - j.y) * yt;
          if (m)
            for (Ku(K = n.geom.quadtree(x), l, C), H = -1; ++H < R; )
              (j = x[H]).fixed || K.visit(O(j));
          for (H = -1; ++H < R; )
            j = x[H], j.fixed ? (j.x = j.px, j.y = j.py) : (j.x -= (j.px - (j.px = j.x)) * d, j.y -= (j.py - (j.py = j.y)) * d);
          e.tick({
            type: "tick",
            alpha: l
          });
        }, t.nodes = function(R) {
          return arguments.length ? (x = R, t) : x;
        }, t.links = function(R) {
          return arguments.length ? (N = R, t) : N;
        }, t.size = function(R) {
          return arguments.length ? (o = R, t) : o;
        }, t.linkDistance = function(R) {
          return arguments.length ? (c = typeof R == "function" ? R : +R, t) : c;
        }, t.distance = t.linkDistance, t.linkStrength = function(R) {
          return arguments.length ? (h = typeof R == "function" ? R : +R, t) : h;
        }, t.friction = function(R) {
          return arguments.length ? (d = +R, t) : d;
        }, t.charge = function(R) {
          return arguments.length ? (m = typeof R == "function" ? R : +R, t) : m;
        }, t.chargeDistance = function(R) {
          return arguments.length ? (g = R * R, t) : Math.sqrt(g);
        }, t.gravity = function(R) {
          return arguments.length ? (y = +R, t) : y;
        }, t.theta = function(R) {
          return arguments.length ? (v = R * R, t) : Math.sqrt(v);
        }, t.alpha = function(R) {
          return arguments.length ? (R = +R, l ? R > 0 ? l = R : (i.c = null, i.t = NaN, i = null, e.end({
            type: "end",
            alpha: l = 0
          })) : R > 0 && (e.start({
            type: "start",
            alpha: l = R
          }), i = so(t.tick)), t) : l;
        }, t.start = function() {
          var R, X = x.length, K = N.length, H = o[0], j = o[1], ut, pt;
          for (R = 0; R < X; ++R)
            (pt = x[R]).index = R, pt.weight = 0;
          for (R = 0; R < K; ++R)
            pt = N[R], typeof pt.source == "number" && (pt.source = x[pt.source]), typeof pt.target == "number" && (pt.target = x[pt.target]), ++pt.source.weight, ++pt.target.weight;
          for (R = 0; R < X; ++R)
            pt = x[R], isNaN(pt.x) && (pt.x = xt("x", H)), isNaN(pt.y) && (pt.y = xt("y", j)), isNaN(pt.px) && (pt.px = pt.x), isNaN(pt.py) && (pt.py = pt.y);
          if (E = [], typeof c == "function") for (R = 0; R < K; ++R) E[R] = +c.call(this, N[R], R);
          else for (R = 0; R < K; ++R) E[R] = c;
          if (k = [], typeof h == "function") for (R = 0; R < K; ++R) k[R] = +h.call(this, N[R], R);
          else for (R = 0; R < K; ++R) k[R] = h;
          if (C = [], typeof m == "function") for (R = 0; R < X; ++R) C[R] = +m.call(this, x[R], R);
          else for (R = 0; R < X; ++R) C[R] = m;
          function xt(yt, Et) {
            if (!ut) {
              for (ut = new Array(X), bt = 0; bt < X; ++bt)
                ut[bt] = [];
              for (bt = 0; bt < K; ++bt) {
                var Q = N[bt];
                ut[Q.source.index].push(Q.target), ut[Q.target.index].push(Q.source);
              }
            }
            for (var ft = ut[R], bt = -1, tt = ft.length, mt; ++bt < tt; ) if (!isNaN(mt = ft[bt][yt])) return mt;
            return Math.random() * Et;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (a || (a = n.behavior.drag().origin(Lt).on("dragstart.force", jp).on("drag.force", A).on("dragend.force", qp)), !arguments.length) return a;
          this.on("mouseover.force", Hp).on("mouseout.force", Vp).call(a);
        };
        function A(R) {
          R.px = n.event.x, R.py = n.event.y, t.resume();
        }
        return n.rebind(t, e, "on");
      };
      function jp(t) {
        t.fixed |= 2;
      }
      function qp(t) {
        t.fixed &= -7;
      }
      function Hp(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function Vp(t) {
        t.fixed &= -5;
      }
      function Ku(t, e, i) {
        var o = 0, a = 0;
        if (t.charge = 0, !t.leaf)
          for (var l = t.nodes, d = l.length, c = -1, h; ++c < d; )
            h = l[c], h != null && (Ku(h, e, i), t.charge += h.charge, o += h.charge * h.cx, a += h.charge * h.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var m = e * i[t.point.index];
          t.charge += t.pointCharge = m, o += m * t.point.x, a += m * t.point.y;
        }
        t.cx = o / t.charge, t.cy = a / t.charge;
      }
      var Wp = 20, Yp = 1, Kp = 1 / 0;
      n.layout.hierarchy = function() {
        var t = Jp, e = Xp, i = Gp;
        function o(a) {
          var l = [a], d = [], c;
          for (a.depth = 0; (c = l.pop()) != null; )
            if (d.push(c), (m = e.call(o, c, c.depth)) && (h = m.length)) {
              for (var h, m, g; --h >= 0; )
                l.push(g = m[h]), g.parent = c, g.depth = c.depth + 1;
              i && (c.value = 0), c.children = m;
            } else
              i && (c.value = +i.call(o, c, c.depth) || 0), delete c.children;
          return Gn(a, function(y) {
            var v, x;
            t && (v = y.children) && v.sort(t), i && (x = y.parent) && (x.value += y.value);
          }), d;
        }
        return o.sort = function(a) {
          return arguments.length ? (t = a, o) : t;
        }, o.children = function(a) {
          return arguments.length ? (e = a, o) : e;
        }, o.value = function(a) {
          return arguments.length ? (i = a, o) : i;
        }, o.revalue = function(a) {
          return i && (Li(a, function(l) {
            l.children && (l.value = 0);
          }), Gn(a, function(l) {
            var d;
            l.children || (l.value = +i.call(o, l, l.depth) || 0), (d = l.parent) && (d.value += l.value);
          })), a;
        }, o;
      };
      function Oi(t, e) {
        return n.rebind(t, e, "sort", "children", "value"), t.nodes = t, t.links = Qp, t;
      }
      function Li(t, e) {
        for (var i = [t]; (t = i.pop()) != null; )
          if (e(t), (a = t.children) && (o = a.length))
            for (var o, a; --o >= 0; ) i.push(a[o]);
      }
      function Gn(t, e) {
        for (var i = [t], o = []; (t = i.pop()) != null; )
          if (o.push(t), (d = t.children) && (l = d.length))
            for (var a = -1, l, d; ++a < l; ) i.push(d[a]);
        for (; (t = o.pop()) != null; )
          e(t);
      }
      function Xp(t) {
        return t.children;
      }
      function Gp(t) {
        return t.value;
      }
      function Jp(t, e) {
        return e.value - t.value;
      }
      function Qp(t) {
        return n.merge(t.map(function(e) {
          return (e.children || []).map(function(i) {
            return {
              source: e,
              target: i
            };
          });
        }));
      }
      n.layout.partition = function() {
        var t = n.layout.hierarchy(), e = [1, 1];
        function i(l, d, c, h) {
          var m = l.children;
          if (l.x = d, l.y = l.depth * h, l.dx = c, l.dy = h, m && (y = m.length)) {
            var g = -1, y, v, x;
            for (c = l.value ? c / l.value : 0; ++g < y; )
              i(v = m[g], d, x = v.value * c, h), d += x;
          }
        }
        function o(l) {
          var d = l.children, c = 0;
          if (d && (m = d.length))
            for (var h = -1, m; ++h < m; ) c = Math.max(c, o(d[h]));
          return 1 + c;
        }
        function a(l, d) {
          var c = t.call(this, l, d);
          return i(c[0], 0, e[0], e[1] / o(c[0])), c;
        }
        return a.size = function(l) {
          return arguments.length ? (e = l, a) : e;
        }, Oi(a, t);
      }, n.layout.pie = function() {
        var t = Number, e = Xu, i = 0, o = fn, a = 0;
        function l(d) {
          var c = d.length, h = d.map(function(O, A) {
            return +t.call(l, O, A);
          }), m = +(typeof i == "function" ? i.apply(this, arguments) : i), g = (typeof o == "function" ? o.apply(this, arguments) : o) - m, y = Math.min(Math.abs(g) / c, +(typeof a == "function" ? a.apply(this, arguments) : a)), v = y * (g < 0 ? -1 : 1), x = n.sum(h), N = x ? (g - c * v) / x : 0, E = n.range(c), k = [], C;
          return e != null && E.sort(e === Xu ? function(O, A) {
            return h[A] - h[O];
          } : function(O, A) {
            return e(d[O], d[A]);
          }), E.forEach(function(O) {
            k[O] = {
              data: d[O],
              value: C = h[O],
              startAngle: m,
              endAngle: m += C * N + v,
              padAngle: y
            };
          }), k;
        }
        return l.value = function(d) {
          return arguments.length ? (t = d, l) : t;
        }, l.sort = function(d) {
          return arguments.length ? (e = d, l) : e;
        }, l.startAngle = function(d) {
          return arguments.length ? (i = d, l) : i;
        }, l.endAngle = function(d) {
          return arguments.length ? (o = d, l) : o;
        }, l.padAngle = function(d) {
          return arguments.length ? (a = d, l) : a;
        }, l;
      };
      var Xu = {};
      n.layout.stack = function() {
        var t = Lt, e = ia, i = oa, o = em, a = Zp, l = tm;
        function d(c, h) {
          if (!(N = c.length)) return c;
          var m = c.map(function(O, A) {
            return t.call(d, O, A);
          }), g = m.map(function(O) {
            return O.map(function(A, R) {
              return [a.call(d, A, R), l.call(d, A, R)];
            });
          }), y = e.call(d, g, h);
          m = n.permute(m, y), g = n.permute(g, y);
          var v = i.call(d, g, h), x = m[0].length, N, E, k, C;
          for (k = 0; k < x; ++k)
            for (o.call(d, m[0][k], C = v[k], g[0][k][1]), E = 1; E < N; ++E)
              o.call(d, m[E][k], C += g[E - 1][k][1], g[E][k][1]);
          return c;
        }
        return d.values = function(c) {
          return arguments.length ? (t = c, d) : t;
        }, d.order = function(c) {
          return arguments.length ? (e = typeof c == "function" ? c : nm.get(c) || ia, d) : e;
        }, d.offset = function(c) {
          return arguments.length ? (i = typeof c == "function" ? c : rm.get(c) || oa, d) : i;
        }, d.x = function(c) {
          return arguments.length ? (a = c, d) : a;
        }, d.y = function(c) {
          return arguments.length ? (l = c, d) : l;
        }, d.out = function(c) {
          return arguments.length ? (o = c, d) : o;
        }, d;
      };
      function Zp(t) {
        return t.x;
      }
      function tm(t) {
        return t.y;
      }
      function em(t, e, i) {
        t.y0 = e, t.y = i;
      }
      var nm = n.map({
        "inside-out": function(t) {
          var e = t.length, i, o, a = t.map(im), l = t.map(om), d = n.range(e).sort(function(y, v) {
            return a[y] - a[v];
          }), c = 0, h = 0, m = [], g = [];
          for (i = 0; i < e; ++i)
            o = d[i], c < h ? (c += l[o], m.push(o)) : (h += l[o], g.push(o));
          return g.reverse().concat(m);
        },
        reverse: function(t) {
          return n.range(t.length).reverse();
        },
        default: ia
      }), rm = n.map({
        silhouette: function(t) {
          var e = t.length, i = t[0].length, o = [], a = 0, l, d, c, h = [];
          for (d = 0; d < i; ++d) {
            for (l = 0, c = 0; l < e; l++) c += t[l][d][1];
            c > a && (a = c), o.push(c);
          }
          for (d = 0; d < i; ++d)
            h[d] = (a - o[d]) / 2;
          return h;
        },
        wiggle: function(t) {
          var e = t.length, i = t[0], o = i.length, a, l, d, c, h, m, g, y, v, x = [];
          for (x[0] = y = v = 0, l = 1; l < o; ++l) {
            for (a = 0, c = 0; a < e; ++a) c += t[a][l][1];
            for (a = 0, h = 0, g = i[l][0] - i[l - 1][0]; a < e; ++a) {
              for (d = 0, m = (t[a][l][1] - t[a][l - 1][1]) / (2 * g); d < a; ++d)
                m += (t[d][l][1] - t[d][l - 1][1]) / g;
              h += m * t[a][l][1];
            }
            x[l] = y -= c ? h / c * g : 0, y < v && (v = y);
          }
          for (l = 0; l < o; ++l) x[l] -= v;
          return x;
        },
        expand: function(t) {
          var e = t.length, i = t[0].length, o = 1 / e, a, l, d, c = [];
          for (l = 0; l < i; ++l) {
            for (a = 0, d = 0; a < e; a++) d += t[a][l][1];
            if (d) for (a = 0; a < e; a++) t[a][l][1] /= d;
            else for (a = 0; a < e; a++) t[a][l][1] = o;
          }
          for (l = 0; l < i; ++l) c[l] = 0;
          return c;
        },
        zero: oa
      });
      function ia(t) {
        return n.range(t.length);
      }
      function oa(t) {
        for (var e = -1, i = t[0].length, o = []; ++e < i; ) o[e] = 0;
        return o;
      }
      function im(t) {
        for (var e = 1, i = 0, o = t[0][1], a, l = t.length; e < l; ++e)
          (a = t[e][1]) > o && (i = e, o = a);
        return i;
      }
      function om(t) {
        return t.reduce(sm, 0);
      }
      function sm(t, e) {
        return t + e[1];
      }
      n.layout.histogram = function() {
        var t = !0, e = Number, i = lm, o = am;
        function a(l, v) {
          for (var c = [], h = l.map(e, this), m = i.call(this, h, v), g = o.call(this, m, h, v), y, v = -1, x = h.length, N = g.length - 1, E = t ? 1 : 1 / x, k; ++v < N; )
            y = c[v] = [], y.dx = g[v + 1] - (y.x = g[v]), y.y = 0;
          if (N > 0)
            for (v = -1; ++v < x; )
              k = h[v], k >= m[0] && k <= m[1] && (y = c[n.bisect(g, k, 1, N) - 1], y.y += E, y.push(l[v]));
          return c;
        }
        return a.value = function(l) {
          return arguments.length ? (e = l, a) : e;
        }, a.range = function(l) {
          return arguments.length ? (i = ce(l), a) : i;
        }, a.bins = function(l) {
          return arguments.length ? (o = typeof l == "number" ? function(d) {
            return Gu(d, l);
          } : ce(l), a) : o;
        }, a.frequency = function(l) {
          return arguments.length ? (t = !!l, a) : t;
        }, a;
      };
      function am(t, e) {
        return Gu(t, Math.ceil(Math.log(e.length) / Math.LN2 + 1));
      }
      function Gu(t, e) {
        for (var i = -1, o = +t[0], a = (t[1] - o) / e, l = []; ++i <= e; ) l[i] = a * i + o;
        return l;
      }
      function lm(t) {
        return [n.min(t), n.max(t)];
      }
      n.layout.pack = function() {
        var t = n.layout.hierarchy().sort(um), e = 0, i = [1, 1], o;
        function a(l, d) {
          var c = t.call(this, l, d), h = c[0], m = i[0], g = i[1], y = o == null ? Math.sqrt : typeof o == "function" ? o : function() {
            return o;
          };
          if (h.x = h.y = 0, Gn(h, function(x) {
            x.r = +y(x.value);
          }), Gn(h, Zu), e) {
            var v = e * (o ? 1 : Math.max(2 * h.r / m, 2 * h.r / g)) / 2;
            Gn(h, function(x) {
              x.r += v;
            }), Gn(h, Zu), Gn(h, function(x) {
              x.r -= v;
            });
          }
          return tc(h, m / 2, g / 2, o ? 1 : 1 / Math.max(2 * h.r / m, 2 * h.r / g)), c;
        }
        return a.size = function(l) {
          return arguments.length ? (i = l, a) : i;
        }, a.radius = function(l) {
          return arguments.length ? (o = l == null || typeof l == "function" ? l : +l, a) : o;
        }, a.padding = function(l) {
          return arguments.length ? (e = +l, a) : e;
        }, Oi(a, t);
      };
      function um(t, e) {
        return t.value - e.value;
      }
      function sa(t, e) {
        var i = t._pack_next;
        t._pack_next = e, e._pack_prev = t, e._pack_next = i, i._pack_prev = e;
      }
      function Ju(t, e) {
        t._pack_next = e, e._pack_prev = t;
      }
      function Qu(t, e) {
        var i = e.x - t.x, o = e.y - t.y, a = t.r + e.r;
        return 0.999 * a * a > i * i + o * o;
      }
      function Zu(t) {
        if (!(e = t.children) || !(v = e.length)) return;
        var e, i = 1 / 0, o = -1 / 0, a = 1 / 0, l = -1 / 0, d, c, h, m, g, y, v;
        function x(R) {
          i = Math.min(R.x - R.r, i), o = Math.max(R.x + R.r, o), a = Math.min(R.y - R.r, a), l = Math.max(R.y + R.r, l);
        }
        if (e.forEach(cm), d = e[0], d.x = -d.r, d.y = 0, x(d), v > 1 && (c = e[1], c.x = c.r, c.y = 0, x(c), v > 2))
          for (h = e[2], ec(d, c, h), x(h), sa(d, h), d._pack_prev = h, sa(h, c), c = d._pack_next, m = 3; m < v; m++) {
            ec(d, c, h = e[m]);
            var N = 0, E = 1, k = 1;
            for (g = c._pack_next; g !== c; g = g._pack_next, E++)
              if (Qu(g, h)) {
                N = 1;
                break;
              }
            if (N == 1)
              for (y = d._pack_prev; y !== g._pack_prev && !Qu(y, h); y = y._pack_prev, k++)
                ;
            N ? (E < k || E == k && c.r < d.r ? Ju(d, c = g) : Ju(d = y, c), m--) : (sa(d, h), c = h, x(h));
          }
        var C = (i + o) / 2, O = (a + l) / 2, A = 0;
        for (m = 0; m < v; m++)
          h = e[m], h.x -= C, h.y -= O, A = Math.max(A, h.r + Math.sqrt(h.x * h.x + h.y * h.y));
        t.r = A, e.forEach(fm);
      }
      function cm(t) {
        t._pack_next = t._pack_prev = t;
      }
      function fm(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function tc(t, e, i, o) {
        var a = t.children;
        if (t.x = e += o * t.x, t.y = i += o * t.y, t.r *= o, a)
          for (var l = -1, d = a.length; ++l < d; ) tc(a[l], e, i, o);
      }
      function ec(t, e, i) {
        var o = t.r + i.r, a = e.x - t.x, l = e.y - t.y;
        if (o && (a || l)) {
          var d = e.r + i.r, c = a * a + l * l;
          d *= d, o *= o;
          var h = 0.5 + (o - d) / (2 * c), m = Math.sqrt(Math.max(0, 2 * d * (o + c) - (o -= c) * o - d * d)) / (2 * c);
          i.x = t.x + h * a + m * l, i.y = t.y + h * l - m * a;
        } else
          i.x = t.x + o, i.y = t.y;
      }
      n.layout.tree = function() {
        var t = n.layout.hierarchy().sort(null).value(null), e = nc, i = [1, 1], o = null;
        function a(g, y) {
          var v = t.call(this, g, y), x = v[0], N = l(x);
          if (Gn(N, d), N.parent.m = -N.z, Li(N, c), o) Li(x, m);
          else {
            var E = x, k = x, C = x;
            Li(x, function(X) {
              X.x < E.x && (E = X), X.x > k.x && (k = X), X.depth > C.depth && (C = X);
            });
            var O = e(E, k) / 2 - E.x, A = i[0] / (k.x + e(k, E) / 2 + O), R = i[1] / (C.depth || 1);
            Li(x, function(X) {
              X.x = (X.x + O) * A, X.y = X.depth * R;
            });
          }
          return v;
        }
        function l(g) {
          for (var y = {
            A: null,
            children: [g]
          }, v = [y], x; (x = v.pop()) != null; )
            for (var N = x.children, E, k = 0, C = N.length; k < C; ++k)
              v.push((N[k] = E = {
                _: N[k],
                parent: x,
                children: (E = N[k].children) && E.slice() || [],
                A: null,
                a: null,
                z: 0,
                m: 0,
                c: 0,
                s: 0,
                t: null,
                i: k
              }).a = E);
          return y.children[0];
        }
        function d(g) {
          var y = g.children, v = g.parent.children, x = g.i ? v[g.i - 1] : null;
          if (y.length) {
            hm(g);
            var N = (y[0].z + y[y.length - 1].z) / 2;
            x ? (g.z = x.z + e(g._, x._), g.m = g.z - N) : g.z = N;
          } else x && (g.z = x.z + e(g._, x._));
          g.parent.A = h(g, x, g.parent.A || v[0]);
        }
        function c(g) {
          g._.x = g.z + g.parent.m, g.m += g.parent.m;
        }
        function h(g, y, v) {
          if (y) {
            for (var x = g, N = g, E = y, k = x.parent.children[0], C = x.m, O = N.m, A = E.m, R = k.m, X; E = la(E), x = aa(x), E && x; )
              k = aa(k), N = la(N), N.a = g, X = E.z + A - x.z - C + e(E._, x._), X > 0 && (dm(pm(E, g, v), g, X), C += X, O += X), A += E.m, C += x.m, R += k.m, O += N.m;
            E && !la(N) && (N.t = E, N.m += A - O), x && !aa(k) && (k.t = x, k.m += C - R, v = g);
          }
          return v;
        }
        function m(g) {
          g.x *= i[0], g.y = g.depth * i[1];
        }
        return a.separation = function(g) {
          return arguments.length ? (e = g, a) : e;
        }, a.size = function(g) {
          return arguments.length ? (o = (i = g) == null ? m : null, a) : o ? null : i;
        }, a.nodeSize = function(g) {
          return arguments.length ? (o = (i = g) == null ? null : m, a) : o ? i : null;
        }, Oi(a, t);
      };
      function nc(t, e) {
        return t.parent == e.parent ? 1 : 2;
      }
      function aa(t) {
        var e = t.children;
        return e.length ? e[0] : t.t;
      }
      function la(t) {
        var e = t.children, i;
        return (i = e.length) ? e[i - 1] : t.t;
      }
      function dm(t, e, i) {
        var o = i / (e.i - t.i);
        e.c -= o, e.s += i, t.c += o, e.z += i, e.m += i;
      }
      function hm(t) {
        for (var e = 0, i = 0, o = t.children, a = o.length, l; --a >= 0; )
          l = o[a], l.z += e, l.m += e, e += l.s + (i += l.c);
      }
      function pm(t, e, i) {
        return t.a.parent === e.parent ? t.a : i;
      }
      n.layout.cluster = function() {
        var t = n.layout.hierarchy().sort(null).value(null), e = nc, i = [1, 1], o = !1;
        function a(l, d) {
          var c = t.call(this, l, d), h = c[0], m, g = 0;
          Gn(h, function(E) {
            var k = E.children;
            k && k.length ? (E.x = gm(k), E.y = mm(k)) : (E.x = m ? g += e(E, m) : 0, E.y = 0, m = E);
          });
          var y = rc(h), v = ic(h), x = y.x - e(y, v) / 2, N = v.x + e(v, y) / 2;
          return Gn(h, o ? function(E) {
            E.x = (E.x - h.x) * i[0], E.y = (h.y - E.y) * i[1];
          } : function(E) {
            E.x = (E.x - x) / (N - x) * i[0], E.y = (1 - (h.y ? E.y / h.y : 1)) * i[1];
          }), c;
        }
        return a.separation = function(l) {
          return arguments.length ? (e = l, a) : e;
        }, a.size = function(l) {
          return arguments.length ? (o = (i = l) == null, a) : o ? null : i;
        }, a.nodeSize = function(l) {
          return arguments.length ? (o = (i = l) != null, a) : o ? i : null;
        }, Oi(a, t);
      };
      function mm(t) {
        return 1 + n.max(t, function(e) {
          return e.y;
        });
      }
      function gm(t) {
        return t.reduce(function(e, i) {
          return e + i.x;
        }, 0) / t.length;
      }
      function rc(t) {
        var e = t.children;
        return e && e.length ? rc(e[0]) : t;
      }
      function ic(t) {
        var e = t.children, i;
        return e && (i = e.length) ? ic(e[i - 1]) : t;
      }
      n.layout.treemap = function() {
        var t = n.layout.hierarchy(), e = Math.round, i = [1, 1], o = null, a = ua, l = !1, d, c = "squarify", h = 0.5 * (1 + Math.sqrt(5));
        function m(E, k) {
          for (var C = -1, O = E.length, A, R; ++C < O; )
            R = (A = E[C]).value * (k < 0 ? 0 : k), A.area = isNaN(R) || R <= 0 ? 0 : R;
        }
        function g(E) {
          var k = E.children;
          if (k && k.length) {
            var C = a(E), O = [], A = k.slice(), R, X = 1 / 0, K, H = c === "slice" ? C.dx : c === "dice" ? C.dy : c === "slice-dice" ? E.depth & 1 ? C.dy : C.dx : Math.min(C.dx, C.dy), j;
            for (m(A, C.dx * C.dy / E.value), O.area = 0; (j = A.length) > 0; )
              O.push(R = A[j - 1]), O.area += R.area, c !== "squarify" || (K = v(O, H)) <= X ? (A.pop(), X = K) : (O.area -= O.pop().area, x(O, H, C, !1), H = Math.min(C.dx, C.dy), O.length = O.area = 0, X = 1 / 0);
            O.length && (x(O, H, C, !0), O.length = O.area = 0), k.forEach(g);
          }
        }
        function y(E) {
          var k = E.children;
          if (k && k.length) {
            var C = a(E), O = k.slice(), A, R = [];
            for (m(O, C.dx * C.dy / E.value), R.area = 0; A = O.pop(); )
              R.push(A), R.area += A.area, A.z != null && (x(R, A.z ? C.dx : C.dy, C, !O.length), R.length = R.area = 0);
            k.forEach(y);
          }
        }
        function v(E, k) {
          for (var C = E.area, O, A = 0, R = 1 / 0, X = -1, K = E.length; ++X < K; )
            (O = E[X].area) && (O < R && (R = O), O > A && (A = O));
          return C *= C, k *= k, C ? Math.max(k * A * h / C, C / (k * R * h)) : 1 / 0;
        }
        function x(E, k, C, O) {
          var A = -1, R = E.length, X = C.x, K = C.y, H = k ? e(E.area / k) : 0, j;
          if (k == C.dx) {
            for ((O || H > C.dy) && (H = C.dy); ++A < R; )
              j = E[A], j.x = X, j.y = K, j.dy = H, X += j.dx = Math.min(C.x + C.dx - X, H ? e(j.area / H) : 0);
            j.z = !0, j.dx += C.x + C.dx - X, C.y += H, C.dy -= H;
          } else {
            for ((O || H > C.dx) && (H = C.dx); ++A < R; )
              j = E[A], j.x = X, j.y = K, j.dx = H, K += j.dy = Math.min(C.y + C.dy - K, H ? e(j.area / H) : 0);
            j.z = !1, j.dy += C.y + C.dy - K, C.x += H, C.dx -= H;
          }
        }
        function N(E) {
          var k = d || t(E), C = k[0];
          return C.x = C.y = 0, C.value ? (C.dx = i[0], C.dy = i[1]) : C.dx = C.dy = 0, d && t.revalue(C), m([C], C.dx * C.dy / C.value), (d ? y : g)(C), l && (d = k), k;
        }
        return N.size = function(E) {
          return arguments.length ? (i = E, N) : i;
        }, N.padding = function(E) {
          if (!arguments.length) return o;
          function k(A) {
            var R = E.call(N, A, A.depth);
            return R == null ? ua(A) : oc(A, typeof R == "number" ? [R, R, R, R] : R);
          }
          function C(A) {
            return oc(A, E);
          }
          var O;
          return a = (o = E) == null ? ua : (O = typeof E) == "function" ? k : (O === "number" && (E = [E, E, E, E]), C), N;
        }, N.round = function(E) {
          return arguments.length ? (e = E ? Math.round : Number, N) : e != Number;
        }, N.sticky = function(E) {
          return arguments.length ? (l = E, d = null, N) : l;
        }, N.ratio = function(E) {
          return arguments.length ? (h = E, N) : h;
        }, N.mode = function(E) {
          return arguments.length ? (c = E + "", N) : c;
        }, Oi(N, t);
      };
      function ua(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function oc(t, e) {
        var i = t.x + e[3], o = t.y + e[0], a = t.dx - e[1] - e[3], l = t.dy - e[0] - e[2];
        return a < 0 && (i += a / 2, a = 0), l < 0 && (o += l / 2, l = 0), {
          x: i,
          y: o,
          dx: a,
          dy: l
        };
      }
      n.random = {
        normal: function(t, e) {
          var i = arguments.length;
          return i < 2 && (e = 1), i < 1 && (t = 0), function() {
            var o, a, l;
            do
              o = Math.random() * 2 - 1, a = Math.random() * 2 - 1, l = o * o + a * a;
            while (!l || l > 1);
            return t + e * o * Math.sqrt(-2 * Math.log(l) / l);
          };
        },
        logNormal: function() {
          var t = n.random.normal.apply(n, arguments);
          return function() {
            return Math.exp(t());
          };
        },
        bates: function(t) {
          var e = n.random.irwinHall(t);
          return function() {
            return e() / t;
          };
        },
        irwinHall: function(t) {
          return function() {
            for (var e = 0, i = 0; i < t; i++) e += Math.random();
            return e;
          };
        }
      }, n.scale = {};
      function si(t) {
        var e = t[0], i = t[t.length - 1];
        return e < i ? [e, i] : [i, e];
      }
      function Lo(t) {
        return t.rangeExtent ? t.rangeExtent() : si(t.range());
      }
      function bm(t, e, i, o) {
        var a = i(t[0], t[1]), l = o(e[0], e[1]);
        return function(d) {
          return l(a(d));
        };
      }
      function Io(t, e) {
        var i = 0, o = t.length - 1, a = t[i], l = t[o], d;
        return l < a && (d = i, i = o, o = d, d = a, a = l, l = d), t[i] = e.floor(a), t[o] = e.ceil(l), t;
      }
      function sc(t) {
        return t ? {
          floor: function(e) {
            return Math.floor(e / t) * t;
          },
          ceil: function(e) {
            return Math.ceil(e / t) * t;
          }
        } : _m;
      }
      var _m = {
        floor: Lt,
        ceil: Lt
      };
      function ym(t, e, i, o) {
        var a = [], l = [], d = 0, c = Math.min(t.length, e.length) - 1;
        for (t[c] < t[0] && (t = t.slice().reverse(), e = e.slice().reverse()); ++d <= c; )
          a.push(i(t[d - 1], t[d])), l.push(o(e[d - 1], e[d]));
        return function(h) {
          var m = n.bisect(t, h, 1, c) - 1;
          return l[m](a[m](h));
        };
      }
      n.scale.linear = function() {
        return ac([0, 1], [0, 1], Nr, !1);
      };
      function ac(t, e, i, o) {
        var a, l;
        function d() {
          var h = Math.min(t.length, e.length) > 2 ? ym : bm, m = o ? zp : $p;
          return a = h(t, e, m, i), l = h(e, t, m, Nr), c;
        }
        function c(h) {
          return a(h);
        }
        return c.invert = function(h) {
          return l(h);
        }, c.domain = function(h) {
          return arguments.length ? (t = h.map(Number), d()) : t;
        }, c.range = function(h) {
          return arguments.length ? (e = h, d()) : e;
        }, c.rangeRound = function(h) {
          return c.range(h).interpolate(ju);
        }, c.clamp = function(h) {
          return arguments.length ? (o = h, d()) : o;
        }, c.interpolate = function(h) {
          return arguments.length ? (i = h, d()) : i;
        }, c.ticks = function(h) {
          return fa(t, h);
        }, c.tickFormat = function(h, m) {
          return da(t, h, m);
        }, c.nice = function(h) {
          return lc(t, h), d();
        }, c.copy = function() {
          return ac(t, e, i, o);
        }, d();
      }
      function ca(t, e) {
        return n.rebind(t, e, "range", "rangeRound", "interpolate", "clamp");
      }
      function lc(t, e) {
        return Io(t, sc(ai(t, e)[2])), Io(t, sc(ai(t, e)[2])), t;
      }
      function ai(t, e) {
        e == null && (e = 10);
        var i = si(t), o = i[1] - i[0], a = Math.pow(10, Math.floor(Math.log(o / e) / Math.LN10)), l = e / o * a;
        return l <= 0.15 ? a *= 10 : l <= 0.35 ? a *= 5 : l <= 0.75 && (a *= 2), i[0] = Math.ceil(i[0] / a) * a, i[1] = Math.floor(i[1] / a) * a + a * 0.5, i[2] = a, i;
      }
      function fa(t, e) {
        return n.range.apply(n, ai(t, e));
      }
      function da(t, e, i) {
        var o = ai(t, e);
        if (i) {
          var a = Fl.exec(i);
          if (a.shift(), a[8] === "s") {
            var l = n.formatPrefix(Math.max(D(o[0]), D(o[1])));
            return a[7] || (a[7] = "." + Po(l.scale(o[2]))), a[8] = "f", i = n.format(a.join("")), function(d) {
              return i(l.scale(d)) + l.symbol;
            };
          }
          a[7] || (a[7] = "." + wm(a[8], o)), i = a.join("");
        } else
          i = ",." + Po(o[2]) + "f";
        return n.format(i);
      }
      var vm = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function Po(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function wm(t, e) {
        var i = Po(e[2]);
        return t in vm ? Math.abs(i - Po(Math.max(D(e[0]), D(e[1])))) + +(t !== "e") : i - (t === "%") * 2;
      }
      n.scale.log = function() {
        return uc(n.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function uc(t, e, i, o) {
        function a(c) {
          return (i ? Math.log(c < 0 ? 0 : c) : -Math.log(c > 0 ? 0 : -c)) / Math.log(e);
        }
        function l(c) {
          return i ? Math.pow(e, c) : -Math.pow(e, -c);
        }
        function d(c) {
          return t(a(c));
        }
        return d.invert = function(c) {
          return l(t.invert(c));
        }, d.domain = function(c) {
          return arguments.length ? (i = c[0] >= 0, t.domain((o = c.map(Number)).map(a)), d) : o;
        }, d.base = function(c) {
          return arguments.length ? (e = +c, t.domain(o.map(a)), d) : e;
        }, d.nice = function() {
          var c = Io(o.map(a), i ? Math : Em);
          return t.domain(c), o = c.map(l), d;
        }, d.ticks = function() {
          var c = si(o), h = [], m = c[0], g = c[1], y = Math.floor(a(m)), v = Math.ceil(a(g)), x = e % 1 ? 2 : e;
          if (isFinite(v - y)) {
            if (i) {
              for (; y < v; y++) for (var N = 1; N < x; N++) h.push(l(y) * N);
              h.push(l(y));
            } else
              for (h.push(l(y)); y++ < v; ) for (var N = x - 1; N > 0; N--) h.push(l(y) * N);
            for (y = 0; h[y] < m; y++)
              ;
            for (v = h.length; h[v - 1] > g; v--)
              ;
            h = h.slice(y, v);
          }
          return h;
        }, d.tickFormat = function(c, h) {
          if (!arguments.length) return cc;
          arguments.length < 2 ? h = cc : typeof h != "function" && (h = n.format(h));
          var m = Math.max(1, e * c / d.ticks().length);
          return function(g) {
            var y = g / l(Math.round(a(g)));
            return y * e < e - 0.5 && (y *= e), y <= m ? h(g) : "";
          };
        }, d.copy = function() {
          return uc(t.copy(), e, i, o);
        }, ca(d, t);
      }
      var cc = n.format(".0e"), Em = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      n.scale.pow = function() {
        return fc(n.scale.linear(), 1, [0, 1]);
      };
      function fc(t, e, i) {
        var o = Do(e), a = Do(1 / e);
        function l(d) {
          return t(o(d));
        }
        return l.invert = function(d) {
          return a(t.invert(d));
        }, l.domain = function(d) {
          return arguments.length ? (t.domain((i = d.map(Number)).map(o)), l) : i;
        }, l.ticks = function(d) {
          return fa(i, d);
        }, l.tickFormat = function(d, c) {
          return da(i, d, c);
        }, l.nice = function(d) {
          return l.domain(lc(i, d));
        }, l.exponent = function(d) {
          return arguments.length ? (o = Do(e = d), a = Do(1 / e), t.domain(i.map(o)), l) : e;
        }, l.copy = function() {
          return fc(t.copy(), e, i);
        }, ca(l, t);
      }
      function Do(t) {
        return function(e) {
          return e < 0 ? -Math.pow(-e, t) : Math.pow(e, t);
        };
      }
      n.scale.sqrt = function() {
        return n.scale.pow().exponent(0.5);
      }, n.scale.ordinal = function() {
        return dc([], {
          t: "range",
          a: [[]]
        });
      };
      function dc(t, e) {
        var i, o, a;
        function l(c) {
          return o[((i.get(c) || (e.t === "range" ? i.set(c, t.push(c)) : NaN)) - 1) % o.length];
        }
        function d(c, h) {
          return n.range(t.length).map(function(m) {
            return c + h * m;
          });
        }
        return l.domain = function(c) {
          if (!arguments.length) return t;
          t = [], i = new J();
          for (var h = -1, m = c.length, g; ++h < m; ) i.has(g = c[h]) || i.set(g, t.push(g));
          return l[e.t].apply(l, e.a);
        }, l.range = function(c) {
          return arguments.length ? (o = c, a = 0, e = {
            t: "range",
            a: arguments
          }, l) : o;
        }, l.rangePoints = function(c, h) {
          arguments.length < 2 && (h = 0);
          var m = c[0], g = c[1], y = t.length < 2 ? (m = (m + g) / 2, 0) : (g - m) / (t.length - 1 + h);
          return o = d(m + y * h / 2, y), a = 0, e = {
            t: "rangePoints",
            a: arguments
          }, l;
        }, l.rangeRoundPoints = function(c, h) {
          arguments.length < 2 && (h = 0);
          var m = c[0], g = c[1], y = t.length < 2 ? (m = g = Math.round((m + g) / 2), 0) : (g - m) / (t.length - 1 + h) | 0;
          return o = d(m + Math.round(y * h / 2 + (g - m - (t.length - 1 + h) * y) / 2), y), a = 0, e = {
            t: "rangeRoundPoints",
            a: arguments
          }, l;
        }, l.rangeBands = function(c, h, m) {
          arguments.length < 2 && (h = 0), arguments.length < 3 && (m = h);
          var g = c[1] < c[0], y = c[g - 0], v = c[1 - g], x = (v - y) / (t.length - h + 2 * m);
          return o = d(y + x * m, x), g && o.reverse(), a = x * (1 - h), e = {
            t: "rangeBands",
            a: arguments
          }, l;
        }, l.rangeRoundBands = function(c, h, m) {
          arguments.length < 2 && (h = 0), arguments.length < 3 && (m = h);
          var g = c[1] < c[0], y = c[g - 0], v = c[1 - g], x = Math.floor((v - y) / (t.length - h + 2 * m));
          return o = d(y + Math.round((v - y - (t.length - h) * x) / 2), x), g && o.reverse(), a = Math.round(x * (1 - h)), e = {
            t: "rangeRoundBands",
            a: arguments
          }, l;
        }, l.rangeBand = function() {
          return a;
        }, l.rangeExtent = function() {
          return si(e.a[0]);
        }, l.copy = function() {
          return dc(t, e);
        }, l.domain(t);
      }
      n.scale.category10 = function() {
        return n.scale.ordinal().range(Sm);
      }, n.scale.category20 = function() {
        return n.scale.ordinal().range(km);
      }, n.scale.category20b = function() {
        return n.scale.ordinal().range(xm);
      }, n.scale.category20c = function() {
        return n.scale.ordinal().range(Cm);
      };
      var Sm = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(Qi), km = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(Qi), xm = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(Qi), Cm = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(Qi);
      n.scale.quantile = function() {
        return hc([], []);
      };
      function hc(t, e) {
        var i;
        function o() {
          var l = 0, d = e.length;
          for (i = []; ++l < d; ) i[l - 1] = n.quantile(t, l / d);
          return a;
        }
        function a(l) {
          if (!isNaN(l = +l)) return e[n.bisect(i, l)];
        }
        return a.domain = function(l) {
          return arguments.length ? (t = l.map(et).filter(ot).sort(M), o()) : t;
        }, a.range = function(l) {
          return arguments.length ? (e = l, o()) : e;
        }, a.quantiles = function() {
          return i;
        }, a.invertExtent = function(l) {
          return l = e.indexOf(l), l < 0 ? [NaN, NaN] : [l > 0 ? i[l - 1] : t[0], l < i.length ? i[l] : t[t.length - 1]];
        }, a.copy = function() {
          return hc(t, e);
        }, o();
      }
      n.scale.quantize = function() {
        return pc(0, 1, [0, 1]);
      };
      function pc(t, e, i) {
        var o, a;
        function l(c) {
          return i[Math.max(0, Math.min(a, Math.floor(o * (c - t))))];
        }
        function d() {
          return o = i.length / (e - t), a = i.length - 1, l;
        }
        return l.domain = function(c) {
          return arguments.length ? (t = +c[0], e = +c[c.length - 1], d()) : [t, e];
        }, l.range = function(c) {
          return arguments.length ? (i = c, d()) : i;
        }, l.invertExtent = function(c) {
          return c = i.indexOf(c), c = c < 0 ? NaN : c / o + t, [c, c + 1 / o];
        }, l.copy = function() {
          return pc(t, e, i);
        }, d();
      }
      n.scale.threshold = function() {
        return mc([0.5], [0, 1]);
      };
      function mc(t, e) {
        function i(o) {
          if (o <= o) return e[n.bisect(t, o)];
        }
        return i.domain = function(o) {
          return arguments.length ? (t = o, i) : t;
        }, i.range = function(o) {
          return arguments.length ? (e = o, i) : e;
        }, i.invertExtent = function(o) {
          return o = e.indexOf(o), [t[o - 1], t[o]];
        }, i.copy = function() {
          return mc(t, e);
        }, i;
      }
      n.scale.identity = function() {
        return gc([0, 1]);
      };
      function gc(t) {
        function e(i) {
          return +i;
        }
        return e.invert = e, e.domain = e.range = function(i) {
          return arguments.length ? (t = i.map(e), e) : t;
        }, e.ticks = function(i) {
          return fa(t, i);
        }, e.tickFormat = function(i, o) {
          return da(t, i, o);
        }, e.copy = function() {
          return gc(t);
        }, e;
      }
      n.svg = {};
      function Mm() {
        return 0;
      }
      n.svg.arc = function() {
        var t = Am, e = Tm, i = Mm, o = Fo, a = bc, l = _c, d = Rm;
        function c() {
          var m = Math.max(0, +t.apply(this, arguments)), g = Math.max(0, +e.apply(this, arguments)), y = a.apply(this, arguments) - st, v = l.apply(this, arguments) - st, x = Math.abs(v - y), N = y > v ? 0 : 1;
          if (g < m && (E = g, g = m, m = E), x >= Y) return h(g, N) + (m ? h(m, 1 - N) : "") + "Z";
          var E, k, C, O, A = 0, R = 0, X, K, H, j, ut, pt, xt, yt, Et = [];
          if ((O = (+d.apply(this, arguments) || 0) / 2) && (C = o === Fo ? Math.sqrt(m * m + g * g) : +o.apply(this, arguments), N || (R *= -1), g && (R = Zt(C / g * Math.sin(O))), m && (A = Zt(C / m * Math.sin(O)))), g) {
            X = g * Math.cos(y + R), K = g * Math.sin(y + R), H = g * Math.cos(v - R), j = g * Math.sin(v - R);
            var Q = Math.abs(v - y - 2 * R) <= qt ? 0 : 1;
            if (R && $o(X, K, H, j) === N ^ Q) {
              var ft = (y + v) / 2;
              X = g * Math.cos(ft), K = g * Math.sin(ft), H = j = null;
            }
          } else
            X = K = 0;
          if (m) {
            ut = m * Math.cos(v - A), pt = m * Math.sin(v - A), xt = m * Math.cos(y + A), yt = m * Math.sin(y + A);
            var bt = Math.abs(y - v + 2 * A) <= qt ? 0 : 1;
            if (A && $o(ut, pt, xt, yt) === 1 - N ^ bt) {
              var tt = (y + v) / 2;
              ut = m * Math.cos(tt), pt = m * Math.sin(tt), xt = yt = null;
            }
          } else
            ut = pt = 0;
          if (x > Ct && (E = Math.min(Math.abs(g - m) / 2, +i.apply(this, arguments))) > 1e-3) {
            k = m < g ^ N ? 0 : 1;
            var mt = E, Rt = E;
            if (x < qt) {
              var Bt = xt == null ? [ut, pt] : H == null ? [X, K] : Gs([X, K], [xt, yt], [H, j], [ut, pt]), Yt = X - Bt[0], oe = K - Bt[1], pe = H - Bt[0], on = j - Bt[1], pn = 1 / Math.sin(Math.acos((Yt * pe + oe * on) / (Math.sqrt(Yt * Yt + oe * oe) * Math.sqrt(pe * pe + on * on))) / 2), sn = Math.sqrt(Bt[0] * Bt[0] + Bt[1] * Bt[1]);
              Rt = Math.min(E, (m - sn) / (pn - 1)), mt = Math.min(E, (g - sn) / (pn + 1));
            }
            if (H != null) {
              var vn = zo(xt == null ? [ut, pt] : [xt, yt], [X, K], g, mt, N), Je = zo([H, j], [ut, pt], g, mt, N);
              E === mt ? Et.push("M", vn[0], "A", mt, ",", mt, " 0 0,", k, " ", vn[1], "A", g, ",", g, " 0 ", 1 - N ^ $o(vn[1][0], vn[1][1], Je[1][0], Je[1][1]), ",", N, " ", Je[1], "A", mt, ",", mt, " 0 0,", k, " ", Je[0]) : Et.push("M", vn[0], "A", mt, ",", mt, " 0 1,", k, " ", Je[0]);
            } else
              Et.push("M", X, ",", K);
            if (xt != null) {
              var wn = zo([X, K], [xt, yt], m, -Rt, N), Ir = zo([ut, pt], H == null ? [X, K] : [H, j], m, -Rt, N);
              E === Rt ? Et.push("L", Ir[0], "A", Rt, ",", Rt, " 0 0,", k, " ", Ir[1], "A", m, ",", m, " 0 ", N ^ $o(Ir[1][0], Ir[1][1], wn[1][0], wn[1][1]), ",", 1 - N, " ", wn[1], "A", Rt, ",", Rt, " 0 0,", k, " ", wn[0]) : Et.push("L", Ir[0], "A", Rt, ",", Rt, " 0 0,", k, " ", wn[0]);
            } else
              Et.push("L", ut, ",", pt);
          } else
            Et.push("M", X, ",", K), H != null && Et.push("A", g, ",", g, " 0 ", Q, ",", N, " ", H, ",", j), Et.push("L", ut, ",", pt), xt != null && Et.push("A", m, ",", m, " 0 ", bt, ",", 1 - N, " ", xt, ",", yt);
          return Et.push("Z"), Et.join("");
        }
        function h(m, g) {
          return "M0," + m + "A" + m + "," + m + " 0 1," + g + " 0," + -m + "A" + m + "," + m + " 0 1," + g + " 0," + m;
        }
        return c.innerRadius = function(m) {
          return arguments.length ? (t = ce(m), c) : t;
        }, c.outerRadius = function(m) {
          return arguments.length ? (e = ce(m), c) : e;
        }, c.cornerRadius = function(m) {
          return arguments.length ? (i = ce(m), c) : i;
        }, c.padRadius = function(m) {
          return arguments.length ? (o = m == Fo ? Fo : ce(m), c) : o;
        }, c.startAngle = function(m) {
          return arguments.length ? (a = ce(m), c) : a;
        }, c.endAngle = function(m) {
          return arguments.length ? (l = ce(m), c) : l;
        }, c.padAngle = function(m) {
          return arguments.length ? (d = ce(m), c) : d;
        }, c.centroid = function() {
          var m = (+t.apply(this, arguments) + +e.apply(this, arguments)) / 2, g = (+a.apply(this, arguments) + +l.apply(this, arguments)) / 2 - st;
          return [Math.cos(g) * m, Math.sin(g) * m];
        }, c;
      };
      var Fo = "auto";
      function Am(t) {
        return t.innerRadius;
      }
      function Tm(t) {
        return t.outerRadius;
      }
      function bc(t) {
        return t.startAngle;
      }
      function _c(t) {
        return t.endAngle;
      }
      function Rm(t) {
        return t && t.padAngle;
      }
      function $o(t, e, i, o) {
        return (t - i) * e - (e - o) * t > 0 ? 0 : 1;
      }
      function zo(t, e, i, o, a) {
        var l = t[0] - e[0], d = t[1] - e[1], c = (a ? o : -o) / Math.sqrt(l * l + d * d), h = c * d, m = -c * l, g = t[0] + h, y = t[1] + m, v = e[0] + h, x = e[1] + m, N = (g + v) / 2, E = (y + x) / 2, k = v - g, C = x - y, O = k * k + C * C, A = i - o, R = g * x - v * y, X = (C < 0 ? -1 : 1) * Math.sqrt(Math.max(0, A * A * O - R * R)), K = (R * C - k * X) / O, H = (-R * k - C * X) / O, j = (R * C + k * X) / O, ut = (-R * k + C * X) / O, pt = K - N, xt = H - E, yt = j - N, Et = ut - E;
        return pt * pt + xt * xt > yt * yt + Et * Et && (K = j, H = ut), [[K - h, H - m], [K * i / A, H * i / A]];
      }
      function yc(t) {
        var e = ti, i = Ci, o = Si, a = Hn, l = a.key, d = 0.7;
        function c(h) {
          var m = [], g = [], y = -1, v = h.length, x, N = ce(e), E = ce(i);
          function k() {
            m.push("M", a(t(g), d));
          }
          for (; ++y < v; )
            o.call(this, x = h[y], y) ? g.push([+N.call(this, x, y), +E.call(this, x, y)]) : g.length && (k(), g = []);
          return g.length && k(), m.length ? m.join("") : null;
        }
        return c.x = function(h) {
          return arguments.length ? (e = h, c) : e;
        }, c.y = function(h) {
          return arguments.length ? (i = h, c) : i;
        }, c.defined = function(h) {
          return arguments.length ? (o = h, c) : o;
        }, c.interpolate = function(h) {
          return arguments.length ? (typeof h == "function" ? l = a = h : l = (a = ha.get(h) || Hn).key, c) : l;
        }, c.tension = function(h) {
          return arguments.length ? (d = h, c) : d;
        }, c;
      }
      n.svg.line = function() {
        return yc(Lt);
      };
      var ha = n.map({
        linear: Hn,
        "linear-closed": vc,
        step: Nm,
        "step-before": pa,
        "step-after": ma,
        basis: wc,
        "basis-open": Pm,
        "basis-closed": Dm,
        bundle: Fm,
        cardinal: Im,
        "cardinal-open": Om,
        "cardinal-closed": Lm,
        monotone: Um
      });
      ha.forEach(function(t, e) {
        e.key = t, e.closed = /-closed$/.test(t);
      });
      function Hn(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function vc(t) {
        return t.join("L") + "Z";
      }
      function Nm(t) {
        for (var e = 0, i = t.length, o = t[0], a = [o[0], ",", o[1]]; ++e < i; ) a.push("H", (o[0] + (o = t[e])[0]) / 2, "V", o[1]);
        return i > 1 && a.push("H", o[0]), a.join("");
      }
      function pa(t) {
        for (var e = 0, i = t.length, o = t[0], a = [o[0], ",", o[1]]; ++e < i; ) a.push("V", (o = t[e])[1], "H", o[0]);
        return a.join("");
      }
      function ma(t) {
        for (var e = 0, i = t.length, o = t[0], a = [o[0], ",", o[1]]; ++e < i; ) a.push("H", (o = t[e])[0], "V", o[1]);
        return a.join("");
      }
      function Om(t, e) {
        return t.length < 4 ? Hn(t) : t[1] + Uo(t.slice(1, -1), ga(t, e));
      }
      function Lm(t, e) {
        return t.length < 3 ? vc(t) : t[0] + Uo((t.push(t[0]), t), ga([t[t.length - 2]].concat(t, [t[1]]), e));
      }
      function Im(t, e) {
        return t.length < 3 ? Hn(t) : t[0] + Uo(t, ga(t, e));
      }
      function Uo(t, e) {
        if (e.length < 1 || t.length != e.length && t.length != e.length + 2)
          return Hn(t);
        var i = t.length != e.length, o = "", a = t[0], l = t[1], d = e[0], c = d, h = 1;
        if (i && (o += "Q" + (l[0] - d[0] * 2 / 3) + "," + (l[1] - d[1] * 2 / 3) + "," + l[0] + "," + l[1], a = t[1], h = 2), e.length > 1) {
          c = e[1], l = t[h], h++, o += "C" + (a[0] + d[0]) + "," + (a[1] + d[1]) + "," + (l[0] - c[0]) + "," + (l[1] - c[1]) + "," + l[0] + "," + l[1];
          for (var m = 2; m < e.length; m++, h++)
            l = t[h], c = e[m], o += "S" + (l[0] - c[0]) + "," + (l[1] - c[1]) + "," + l[0] + "," + l[1];
        }
        if (i) {
          var g = t[h];
          o += "Q" + (l[0] + c[0] * 2 / 3) + "," + (l[1] + c[1] * 2 / 3) + "," + g[0] + "," + g[1];
        }
        return o;
      }
      function ga(t, e) {
        for (var i = [], o = (1 - e) / 2, a, l = t[0], d = t[1], c = 1, h = t.length; ++c < h; )
          a = l, l = d, d = t[c], i.push([o * (d[0] - a[0]), o * (d[1] - a[1])]);
        return i;
      }
      function wc(t) {
        if (t.length < 3) return Hn(t);
        var e = 1, i = t.length, o = t[0], a = o[0], l = o[1], d = [a, a, a, (o = t[1])[0]], c = [l, l, l, o[1]], h = [a, ",", l, "L", Nn(pr, d), ",", Nn(pr, c)];
        for (t.push(t[i - 1]); ++e <= i; )
          o = t[e], d.shift(), d.push(o[0]), c.shift(), c.push(o[1]), ba(h, d, c);
        return t.pop(), h.push("L", o), h.join("");
      }
      function Pm(t) {
        if (t.length < 4) return Hn(t);
        for (var e = [], i = -1, o = t.length, a, l = [0], d = [0]; ++i < 3; )
          a = t[i], l.push(a[0]), d.push(a[1]);
        for (e.push(Nn(pr, l) + "," + Nn(pr, d)), --i; ++i < o; )
          a = t[i], l.shift(), l.push(a[0]), d.shift(), d.push(a[1]), ba(e, l, d);
        return e.join("");
      }
      function Dm(t) {
        for (var e, i = -1, o = t.length, a = o + 4, l, d = [], c = []; ++i < 4; )
          l = t[i % o], d.push(l[0]), c.push(l[1]);
        for (e = [Nn(pr, d), ",", Nn(pr, c)], --i; ++i < a; )
          l = t[i % o], d.shift(), d.push(l[0]), c.shift(), c.push(l[1]), ba(e, d, c);
        return e.join("");
      }
      function Fm(t, e) {
        var i = t.length - 1;
        if (i)
          for (var o = t[0][0], a = t[0][1], l = t[i][0] - o, d = t[i][1] - a, c = -1, h, m; ++c <= i; )
            h = t[c], m = c / i, h[0] = e * h[0] + (1 - e) * (o + m * l), h[1] = e * h[1] + (1 - e) * (a + m * d);
        return wc(t);
      }
      function Nn(t, e) {
        return t[0] * e[0] + t[1] * e[1] + t[2] * e[2] + t[3] * e[3];
      }
      var Ec = [0, 2 / 3, 1 / 3, 0], Sc = [0, 1 / 3, 2 / 3, 0], pr = [0, 1 / 6, 2 / 3, 1 / 6];
      function ba(t, e, i) {
        t.push("C", Nn(Ec, e), ",", Nn(Ec, i), ",", Nn(Sc, e), ",", Nn(Sc, i), ",", Nn(pr, e), ",", Nn(pr, i));
      }
      function _a(t, e) {
        return (e[1] - t[1]) / (e[0] - t[0]);
      }
      function $m(t) {
        for (var e = 0, i = t.length - 1, o = [], a = t[0], l = t[1], d = o[0] = _a(a, l); ++e < i; )
          o[e] = (d + (d = _a(a = l, l = t[e + 1]))) / 2;
        return o[e] = d, o;
      }
      function zm(t) {
        for (var e = [], i, o, a, l, d = $m(t), c = -1, h = t.length - 1; ++c < h; )
          i = _a(t[c], t[c + 1]), D(i) < Ct ? d[c] = d[c + 1] = 0 : (o = d[c] / i, a = d[c + 1] / i, l = o * o + a * a, l > 9 && (l = i * 3 / Math.sqrt(l), d[c] = l * o, d[c + 1] = l * a));
        for (c = -1; ++c <= h; )
          l = (t[Math.min(h, c + 1)][0] - t[Math.max(0, c - 1)][0]) / (6 * (1 + d[c] * d[c])), e.push([l || 0, d[c] * l || 0]);
        return e;
      }
      function Um(t) {
        return t.length < 3 ? Hn(t) : t[0] + Uo(t, zm(t));
      }
      n.svg.line.radial = function() {
        var t = yc(kc);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function kc(t) {
        for (var e, i = -1, o = t.length, a, l; ++i < o; )
          e = t[i], a = e[0], l = e[1] - st, e[0] = a * Math.cos(l), e[1] = a * Math.sin(l);
        return t;
      }
      function xc(t) {
        var e = ti, i = ti, o = 0, a = Ci, l = Si, d = Hn, c = d.key, h = d, m = "L", g = 0.7;
        function y(v) {
          var x = [], N = [], E = [], k = -1, C = v.length, O, A = ce(e), R = ce(o), X = e === i ? function() {
            return H;
          } : ce(i), K = o === a ? function() {
            return j;
          } : ce(a), H, j;
          function ut() {
            x.push("M", d(t(E), g), m, h(t(N.reverse()), g), "Z");
          }
          for (; ++k < C; )
            l.call(this, O = v[k], k) ? (N.push([H = +A.call(this, O, k), j = +R.call(this, O, k)]), E.push([+X.call(this, O, k), +K.call(this, O, k)])) : N.length && (ut(), N = [], E = []);
          return N.length && ut(), x.length ? x.join("") : null;
        }
        return y.x = function(v) {
          return arguments.length ? (e = i = v, y) : i;
        }, y.x0 = function(v) {
          return arguments.length ? (e = v, y) : e;
        }, y.x1 = function(v) {
          return arguments.length ? (i = v, y) : i;
        }, y.y = function(v) {
          return arguments.length ? (o = a = v, y) : a;
        }, y.y0 = function(v) {
          return arguments.length ? (o = v, y) : o;
        }, y.y1 = function(v) {
          return arguments.length ? (a = v, y) : a;
        }, y.defined = function(v) {
          return arguments.length ? (l = v, y) : l;
        }, y.interpolate = function(v) {
          return arguments.length ? (typeof v == "function" ? c = d = v : c = (d = ha.get(v) || Hn).key, h = d.reverse || d, m = d.closed ? "M" : "L", y) : c;
        }, y.tension = function(v) {
          return arguments.length ? (g = v, y) : g;
        }, y;
      }
      pa.reverse = ma, ma.reverse = pa, n.svg.area = function() {
        return xc(Lt);
      }, n.svg.area.radial = function() {
        var t = xc(kc);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, n.svg.chord = function() {
        var t = Vs, e = Ws, i = Bm, o = bc, a = _c;
        function l(g, y) {
          var v = d(this, t, g, y), x = d(this, e, g, y);
          return "M" + v.p0 + h(v.r, v.p1, v.a1 - v.a0) + (c(v, x) ? m(v.r, v.p1, v.r, v.p0) : m(v.r, v.p1, x.r, x.p0) + h(x.r, x.p1, x.a1 - x.a0) + m(x.r, x.p1, v.r, v.p0)) + "Z";
        }
        function d(g, y, v, x) {
          var N = y.call(g, v, x), E = i.call(g, N, x), k = o.call(g, N, x) - st, C = a.call(g, N, x) - st;
          return {
            r: E,
            a0: k,
            a1: C,
            p0: [E * Math.cos(k), E * Math.sin(k)],
            p1: [E * Math.cos(C), E * Math.sin(C)]
          };
        }
        function c(g, y) {
          return g.a0 == y.a0 && g.a1 == y.a1;
        }
        function h(g, y, v) {
          return "A" + g + "," + g + " 0 " + +(v > qt) + ",1 " + y;
        }
        function m(g, y, v, x) {
          return "Q 0,0 " + x;
        }
        return l.radius = function(g) {
          return arguments.length ? (i = ce(g), l) : i;
        }, l.source = function(g) {
          return arguments.length ? (t = ce(g), l) : t;
        }, l.target = function(g) {
          return arguments.length ? (e = ce(g), l) : e;
        }, l.startAngle = function(g) {
          return arguments.length ? (o = ce(g), l) : o;
        }, l.endAngle = function(g) {
          return arguments.length ? (a = ce(g), l) : a;
        }, l;
      };
      function Bm(t) {
        return t.radius;
      }
      n.svg.diagonal = function() {
        var t = Vs, e = Ws, i = Cc;
        function o(a, l) {
          var d = t.call(this, a, l), c = e.call(this, a, l), h = (d.y + c.y) / 2, m = [d, {
            x: d.x,
            y: h
          }, {
            x: c.x,
            y: h
          }, c];
          return m = m.map(i), "M" + m[0] + "C" + m[1] + " " + m[2] + " " + m[3];
        }
        return o.source = function(a) {
          return arguments.length ? (t = ce(a), o) : t;
        }, o.target = function(a) {
          return arguments.length ? (e = ce(a), o) : e;
        }, o.projection = function(a) {
          return arguments.length ? (i = a, o) : i;
        }, o;
      };
      function Cc(t) {
        return [t.x, t.y];
      }
      n.svg.diagonal.radial = function() {
        var t = n.svg.diagonal(), e = Cc, i = t.projection;
        return t.projection = function(o) {
          return arguments.length ? i(jm(e = o)) : e;
        }, t;
      };
      function jm(t) {
        return function() {
          var e = t.apply(this, arguments), i = e[0], o = e[1] - st;
          return [i * Math.cos(o), i * Math.sin(o)];
        };
      }
      n.svg.symbol = function() {
        var t = Hm, e = qm;
        function i(o, a) {
          return (Ac.get(t.call(this, o, a)) || Mc)(e.call(this, o, a));
        }
        return i.type = function(o) {
          return arguments.length ? (t = ce(o), i) : t;
        }, i.size = function(o) {
          return arguments.length ? (e = ce(o), i) : e;
        }, i;
      };
      function qm() {
        return 64;
      }
      function Hm() {
        return "circle";
      }
      function Mc(t) {
        var e = Math.sqrt(t / qt);
        return "M0," + e + "A" + e + "," + e + " 0 1,1 0," + -e + "A" + e + "," + e + " 0 1,1 0," + e + "Z";
      }
      var Ac = n.map({
        circle: Mc,
        cross: function(t) {
          var e = Math.sqrt(t / 5) / 2;
          return "M" + -3 * e + "," + -e + "H" + -e + "V" + -3 * e + "H" + e + "V" + -e + "H" + 3 * e + "V" + e + "H" + e + "V" + 3 * e + "H" + -e + "V" + e + "H" + -3 * e + "Z";
        },
        diamond: function(t) {
          var e = Math.sqrt(t / (2 * Tc)), i = e * Tc;
          return "M0," + -e + "L" + i + ",0 0," + e + " " + -i + ",0Z";
        },
        square: function(t) {
          var e = Math.sqrt(t) / 2;
          return "M" + -e + "," + -e + "L" + e + "," + -e + " " + e + "," + e + " " + -e + "," + e + "Z";
        },
        "triangle-down": function(t) {
          var e = Math.sqrt(t / Bo), i = e * Bo / 2;
          return "M0," + i + "L" + e + "," + -i + " " + -e + "," + -i + "Z";
        },
        "triangle-up": function(t) {
          var e = Math.sqrt(t / Bo), i = e * Bo / 2;
          return "M0," + -i + "L" + e + "," + i + " " + -e + "," + i + "Z";
        }
      });
      n.svg.symbolTypes = Ac.keys();
      var Bo = Math.sqrt(3), Tc = Math.tan(30 * B);
      $t.transition = function(t) {
        for (var e = Or || ++Nc, i = va(t), o = [], a, l, d = qo || {
          time: Date.now(),
          ease: wp,
          delay: 0,
          duration: 250
        }, c = -1, h = this.length; ++c < h; ) {
          o.push(a = []);
          for (var m = this[c], g = -1, y = m.length; ++g < y; )
            (l = m[g]) && Ho(l, g, i, e, d), a.push(l);
        }
        return Ii(o, i, e);
      }, $t.interrupt = function(t) {
        return this.each(t == null ? jo : Rc(va(t)));
      };
      var jo = Rc(va());
      function Rc(t) {
        return function() {
          var e, i, o;
          (e = this[t]) && (o = e[i = e.active]) && (o.timer.c = null, o.timer.t = NaN, --e.count ? delete e[i] : delete this[t], e.active += 0.5, o.event && o.event.interrupt.call(this, this.__data__, o.index));
        };
      }
      function Ii(t, e, i) {
        return Kt(t, Pe), t.namespace = e, t.id = i, t;
      }
      var Pe = [], Nc = 0, Or, qo;
      Pe.call = $t.call, Pe.empty = $t.empty, Pe.node = $t.node, Pe.size = $t.size, n.transition = function(t, e) {
        return t && t.transition ? Or ? t.transition(e) : t : n.selection().transition(t);
      }, n.transition.prototype = Pe, Pe.select = function(t) {
        var e = this.id, i = this.namespace, o = [], a, l, d;
        t = be(t);
        for (var c = -1, h = this.length; ++c < h; ) {
          o.push(a = []);
          for (var m = this[c], g = -1, y = m.length; ++g < y; )
            (d = m[g]) && (l = t.call(d, d.__data__, g, c)) ? ("__data__" in d && (l.__data__ = d.__data__), Ho(l, g, i, e, d[i][e]), a.push(l)) : a.push(null);
        }
        return Ii(o, i, e);
      }, Pe.selectAll = function(t) {
        var e = this.id, i = this.namespace, o = [], a, l, d, c, h;
        t = ie(t);
        for (var m = -1, g = this.length; ++m < g; )
          for (var y = this[m], v = -1, x = y.length; ++v < x; )
            if (d = y[v]) {
              h = d[i][e], l = t.call(d, d.__data__, v, m), o.push(a = []);
              for (var N = -1, E = l.length; ++N < E; )
                (c = l[N]) && Ho(c, N, i, e, h), a.push(c);
            }
        return Ii(o, i, e);
      }, Pe.filter = function(t) {
        var e = [], i, o, a;
        typeof t != "function" && (t = St(t));
        for (var l = 0, d = this.length; l < d; l++) {
          e.push(i = []);
          for (var o = this[l], c = 0, h = o.length; c < h; c++)
            (a = o[c]) && t.call(a, a.__data__, c, l) && i.push(a);
        }
        return Ii(e, this.namespace, this.id);
      }, Pe.tween = function(t, e) {
        var i = this.id, o = this.namespace;
        return arguments.length < 2 ? this.node()[o][i].tween.get(t) : ue(this, e == null ? function(a) {
          a[o][i].tween.remove(t);
        } : function(a) {
          a[o][i].tween.set(t, e);
        });
      };
      function ya(t, e, i, o) {
        var a = t.id, l = t.namespace;
        return ue(t, typeof i == "function" ? function(d, c, h) {
          d[l][a].tween.set(e, o(i.call(d, d.__data__, c, h)));
        } : (i = o(i), function(d) {
          d[l][a].tween.set(e, i);
        }));
      }
      Pe.attr = function(t, e) {
        if (arguments.length < 2) {
          for (e in t) this.attr(e, t[e]);
          return this;
        }
        var i = t == "transform" ? Wu : Nr, o = n.ns.qualify(t);
        function a() {
          this.removeAttribute(o);
        }
        function l() {
          this.removeAttributeNS(o.space, o.local);
        }
        function d(h) {
          return h == null ? a : (h += "", function() {
            var m = this.getAttribute(o), g;
            return m !== h && (g = i(m, h), function(y) {
              this.setAttribute(o, g(y));
            });
          });
        }
        function c(h) {
          return h == null ? l : (h += "", function() {
            var m = this.getAttributeNS(o.space, o.local), g;
            return m !== h && (g = i(m, h), function(y) {
              this.setAttributeNS(o.space, o.local, g(y));
            });
          });
        }
        return ya(this, "attr." + t, e, o.local ? c : d);
      }, Pe.attrTween = function(t, e) {
        var i = n.ns.qualify(t);
        function o(l, d) {
          var c = e.call(this, l, d, this.getAttribute(i));
          return c && function(h) {
            this.setAttribute(i, c(h));
          };
        }
        function a(l, d) {
          var c = e.call(this, l, d, this.getAttributeNS(i.space, i.local));
          return c && function(h) {
            this.setAttributeNS(i.space, i.local, c(h));
          };
        }
        return this.tween("attr." + t, i.local ? a : o);
      }, Pe.style = function(t, e, i) {
        var o = arguments.length;
        if (o < 3) {
          if (typeof t != "string") {
            o < 2 && (e = "");
            for (i in t) this.style(i, t[i], e);
            return this;
          }
          i = "";
        }
        function a() {
          this.style.removeProperty(t);
        }
        function l(d) {
          return d == null ? a : (d += "", function() {
            var c = b(this).getComputedStyle(this, null).getPropertyValue(t), h;
            return c !== d && (h = Nr(c, d), function(m) {
              this.style.setProperty(t, h(m), i);
            });
          });
        }
        return ya(this, "style." + t, e, l);
      }, Pe.styleTween = function(t, e, i) {
        arguments.length < 3 && (i = "");
        function o(a, l) {
          var d = e.call(this, a, l, b(this).getComputedStyle(this, null).getPropertyValue(t));
          return d && function(c) {
            this.style.setProperty(t, d(c), i);
          };
        }
        return this.tween("style." + t, o);
      }, Pe.text = function(t) {
        return ya(this, "text", t, Vm);
      };
      function Vm(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      Pe.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var e;
          this[t].count < 2 && (e = this.parentNode) && e.removeChild(this);
        });
      }, Pe.ease = function(t) {
        var e = this.id, i = this.namespace;
        return arguments.length < 1 ? this.node()[i][e].ease : (typeof t != "function" && (t = n.ease.apply(n, arguments)), ue(this, function(o) {
          o[i][e].ease = t;
        }));
      }, Pe.delay = function(t) {
        var e = this.id, i = this.namespace;
        return arguments.length < 1 ? this.node()[i][e].delay : ue(this, typeof t == "function" ? function(o, a, l) {
          o[i][e].delay = +t.call(o, o.__data__, a, l);
        } : (t = +t, function(o) {
          o[i][e].delay = t;
        }));
      }, Pe.duration = function(t) {
        var e = this.id, i = this.namespace;
        return arguments.length < 1 ? this.node()[i][e].duration : ue(this, typeof t == "function" ? function(o, a, l) {
          o[i][e].duration = Math.max(1, t.call(o, o.__data__, a, l));
        } : (t = Math.max(1, t), function(o) {
          o[i][e].duration = t;
        }));
      }, Pe.each = function(t, e) {
        var i = this.id, o = this.namespace;
        if (arguments.length < 2) {
          var a = qo, l = Or;
          try {
            Or = i, ue(this, function(d, c, h) {
              qo = d[o][i], t.call(d, d.__data__, c, h);
            });
          } finally {
            qo = a, Or = l;
          }
        } else
          ue(this, function(d) {
            var c = d[o][i];
            (c.event || (c.event = n.dispatch("start", "end", "interrupt"))).on(t, e);
          });
        return this;
      }, Pe.transition = function() {
        for (var t = this.id, e = ++Nc, i = this.namespace, o = [], a, l, d, c, h = 0, m = this.length; h < m; h++) {
          o.push(a = []);
          for (var l = this[h], g = 0, y = l.length; g < y; g++)
            (d = l[g]) && (c = d[i][t], Ho(d, g, i, e, {
              time: c.time,
              ease: c.ease,
              delay: c.delay + c.duration,
              duration: c.duration
            })), a.push(d);
        }
        return Ii(o, i, e);
      };
      function va(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function Ho(t, e, i, o, a) {
        var l = t[i] || (t[i] = {
          active: 0,
          count: 0
        }), d = l[o], c, h, m, g, y;
        function v(E) {
          var k = d.delay;
          if (h.t = k + c, k <= E) return x(E - k);
          h.c = x;
        }
        function x(E) {
          var k = l.active, C = l[k];
          C && (C.timer.c = null, C.timer.t = NaN, --l.count, delete l[k], C.event && C.event.interrupt.call(t, t.__data__, C.index));
          for (var O in l)
            if (+O < o) {
              var A = l[O];
              A.timer.c = null, A.timer.t = NaN, --l.count, delete l[O];
            }
          h.c = N, so(function() {
            return h.c && N(E || 1) && (h.c = null, h.t = NaN), 1;
          }, 0, c), l.active = o, d.event && d.event.start.call(t, t.__data__, e), y = [], d.tween.forEach(function(R, X) {
            (X = X.call(t, t.__data__, e)) && y.push(X);
          }), g = d.ease, m = d.duration;
        }
        function N(E) {
          for (var k = E / m, C = g(k), O = y.length; O > 0; )
            y[--O].call(t, C);
          if (k >= 1)
            return d.event && d.event.end.call(t, t.__data__, e), --l.count ? delete l[o] : delete t[i], 1;
        }
        d || (c = a.time, h = so(v, 0, c), d = l[o] = {
          tween: new J(),
          time: c,
          timer: h,
          delay: a.delay,
          duration: a.duration,
          ease: a.ease,
          index: e
        }, a = null, ++l.count);
      }
      n.svg.axis = function() {
        var t = n.scale.linear(), e = Oc, i = 6, o = 6, a = 3, l = [10], d = null, c;
        function h(m) {
          m.each(function() {
            var g = n.select(this), y = this.__chart__ || t, v = this.__chart__ = t.copy(), x = d ?? (v.ticks ? v.ticks.apply(v, l) : v.domain()), N = c ?? (v.tickFormat ? v.tickFormat.apply(v, l) : Lt), E = g.selectAll(".tick").data(x, v), k = E.enter().insert("g", ".domain").attr("class", "tick").style("opacity", Ct), C = n.transition(E.exit()).style("opacity", Ct).remove(), O = n.transition(E.order()).style("opacity", 1), A = Math.max(i, 0) + a, R, X = Lo(v), K = g.selectAll(".domain").data([0]), H = (K.enter().append("path").attr("class", "domain"), n.transition(K));
            k.append("line"), k.append("text");
            var j = k.select("line"), ut = O.select("line"), pt = E.select("text").text(N), xt = k.select("text"), yt = O.select("text"), Et = e === "top" || e === "left" ? -1 : 1, Q, ft, bt, tt;
            if (e === "bottom" || e === "top" ? (R = Ym, Q = "x", bt = "y", ft = "x2", tt = "y2", pt.attr("dy", Et < 0 ? "0em" : ".71em").style("text-anchor", "middle"), H.attr("d", "M" + X[0] + "," + Et * o + "V0H" + X[1] + "V" + Et * o)) : (R = Km, Q = "y", bt = "x", ft = "y2", tt = "x2", pt.attr("dy", ".32em").style("text-anchor", Et < 0 ? "end" : "start"), H.attr("d", "M" + Et * o + "," + X[0] + "H0V" + X[1] + "H" + Et * o)), j.attr(tt, Et * i), xt.attr(bt, Et * A), ut.attr(ft, 0).attr(tt, Et * i), yt.attr(Q, 0).attr(bt, Et * A), v.rangeBand) {
              var mt = v, Rt = mt.rangeBand() / 2;
              y = v = function(Bt) {
                return mt(Bt) + Rt;
              };
            } else y.rangeBand ? y = v : C.call(R, v, y);
            k.call(R, y, v), O.call(R, v, v);
          });
        }
        return h.scale = function(m) {
          return arguments.length ? (t = m, h) : t;
        }, h.orient = function(m) {
          return arguments.length ? (e = m in Wm ? m + "" : Oc, h) : e;
        }, h.ticks = function() {
          return arguments.length ? (l = u(arguments), h) : l;
        }, h.tickValues = function(m) {
          return arguments.length ? (d = m, h) : d;
        }, h.tickFormat = function(m) {
          return arguments.length ? (c = m, h) : c;
        }, h.tickSize = function(m) {
          var g = arguments.length;
          return g ? (i = +m, o = +arguments[g - 1], h) : i;
        }, h.innerTickSize = function(m) {
          return arguments.length ? (i = +m, h) : i;
        }, h.outerTickSize = function(m) {
          return arguments.length ? (o = +m, h) : o;
        }, h.tickPadding = function(m) {
          return arguments.length ? (a = +m, h) : a;
        }, h.tickSubdivide = function() {
          return arguments.length && h;
        }, h;
      };
      var Oc = "bottom", Wm = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function Ym(t, e, i) {
        t.attr("transform", function(o) {
          var a = e(o);
          return "translate(" + (isFinite(a) ? a : i(o)) + ",0)";
        });
      }
      function Km(t, e, i) {
        t.attr("transform", function(o) {
          var a = e(o);
          return "translate(0," + (isFinite(a) ? a : i(o)) + ")";
        });
      }
      n.svg.brush = function() {
        var t = Wt(g, "brushstart", "brush", "brushend"), e = null, i = null, o = [0, 0], a = [0, 0], l, d, c = !0, h = !0, m = wa[0];
        function g(E) {
          E.each(function() {
            var k = n.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", N).on("touchstart.brush", N), C = k.selectAll(".background").data([0]);
            C.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), k.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var O = k.selectAll(".resize").data(m, Lt);
            O.exit().remove(), O.enter().append("g").attr("class", function(K) {
              return "resize " + K;
            }).style("cursor", function(K) {
              return Xm[K];
            }).append("rect").attr("x", function(K) {
              return /[ew]$/.test(K) ? -3 : null;
            }).attr("y", function(K) {
              return /^[ns]/.test(K) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), O.style("display", g.empty() ? "none" : null);
            var A = n.transition(k), R = n.transition(C), X;
            e && (X = Lo(e), R.attr("x", X[0]).attr("width", X[1] - X[0]), v(A)), i && (X = Lo(i), R.attr("y", X[0]).attr("height", X[1] - X[0]), x(A)), y(A);
          });
        }
        g.event = function(E) {
          E.each(function() {
            var k = t.of(this, arguments), C = {
              x: o,
              y: a,
              i: l,
              j: d
            }, O = this.__chart__ || C;
            this.__chart__ = C, Or ? n.select(this).transition().each("start.brush", function() {
              l = O.i, d = O.j, o = O.x, a = O.y, k({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var A = Oo(o, C.x), R = Oo(a, C.y);
              return l = d = null, function(X) {
                o = C.x = A(X), a = C.y = R(X), k({
                  type: "brush",
                  mode: "resize"
                });
              };
            }).each("end.brush", function() {
              l = C.i, d = C.j, k({
                type: "brush",
                mode: "resize"
              }), k({
                type: "brushend"
              });
            }) : (k({
              type: "brushstart"
            }), k({
              type: "brush",
              mode: "resize"
            }), k({
              type: "brushend"
            }));
          });
        };
        function y(E) {
          E.selectAll(".resize").attr("transform", function(k) {
            return "translate(" + o[+/e$/.test(k)] + "," + a[+/^s/.test(k)] + ")";
          });
        }
        function v(E) {
          E.select(".extent").attr("x", o[0]), E.selectAll(".extent,.n>rect,.s>rect").attr("width", o[1] - o[0]);
        }
        function x(E) {
          E.select(".extent").attr("y", a[0]), E.selectAll(".extent,.e>rect,.w>rect").attr("height", a[1] - a[0]);
        }
        function N() {
          var E = this, k = n.select(n.event.target), C = t.of(E, arguments), O = n.select(E), A = k.datum(), R = !/^(n|s)$/.test(A) && e, X = !/^(e|w)$/.test(A) && i, K = k.classed("extent"), H = Yr(E), j, ut = n.mouse(E), pt, xt = n.select(b(E)).on("keydown.brush", Q).on("keyup.brush", ft);
          if (n.event.changedTouches ? xt.on("touchmove.brush", bt).on("touchend.brush", mt) : xt.on("mousemove.brush", bt).on("mouseup.brush", mt), O.interrupt().selectAll("*").interrupt(), K)
            ut[0] = o[0] - ut[0], ut[1] = a[0] - ut[1];
          else if (A) {
            var yt = +/w$/.test(A), Et = +/^n/.test(A);
            pt = [o[1 - yt] - ut[0], a[1 - Et] - ut[1]], ut[0] = o[yt], ut[1] = a[Et];
          } else n.event.altKey && (j = ut.slice());
          O.style("pointer-events", "none").selectAll(".resize").style("display", null), n.select("body").style("cursor", k.style("cursor")), C({
            type: "brushstart"
          }), bt();
          function Q() {
            n.event.keyCode == 32 && (K || (j = null, ut[0] -= o[1], ut[1] -= a[1], K = 2), ge());
          }
          function ft() {
            n.event.keyCode == 32 && K == 2 && (ut[0] += o[1], ut[1] += a[1], K = 0, ge());
          }
          function bt() {
            var Rt = n.mouse(E), Bt = !1;
            pt && (Rt[0] += pt[0], Rt[1] += pt[1]), K || (n.event.altKey ? (j || (j = [(o[0] + o[1]) / 2, (a[0] + a[1]) / 2]), ut[0] = o[+(Rt[0] < j[0])], ut[1] = a[+(Rt[1] < j[1])]) : j = null), R && tt(Rt, e, 0) && (v(O), Bt = !0), X && tt(Rt, i, 1) && (x(O), Bt = !0), Bt && (y(O), C({
              type: "brush",
              mode: K ? "move" : "resize"
            }));
          }
          function tt(Rt, Bt, Yt) {
            var oe = Lo(Bt), pe = oe[0], on = oe[1], pn = ut[Yt], sn = Yt ? a : o, vn = sn[1] - sn[0], Je, wn;
            if (K && (pe -= pn, on -= vn + pn), Je = (Yt ? h : c) ? Math.max(pe, Math.min(on, Rt[Yt])) : Rt[Yt], K ? wn = (Je += pn) + vn : (j && (pn = Math.max(pe, Math.min(on, 2 * j[Yt] - Je))), pn < Je ? (wn = Je, Je = pn) : wn = pn), sn[0] != Je || sn[1] != wn)
              return Yt ? d = null : l = null, sn[0] = Je, sn[1] = wn, !0;
          }
          function mt() {
            bt(), O.style("pointer-events", "all").selectAll(".resize").style("display", g.empty() ? "none" : null), n.select("body").style("cursor", null), xt.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), H(), C({
              type: "brushend"
            });
          }
        }
        return g.x = function(E) {
          return arguments.length ? (e = E, m = wa[!e << 1 | !i], g) : e;
        }, g.y = function(E) {
          return arguments.length ? (i = E, m = wa[!e << 1 | !i], g) : i;
        }, g.clamp = function(E) {
          return arguments.length ? (e && i ? (c = !!E[0], h = !!E[1]) : e ? c = !!E : i && (h = !!E), g) : e && i ? [c, h] : e ? c : i ? h : null;
        }, g.extent = function(E) {
          var k, C, O, A, R;
          return arguments.length ? (e && (k = E[0], C = E[1], i && (k = k[0], C = C[0]), l = [k, C], e.invert && (k = e(k), C = e(C)), C < k && (R = k, k = C, C = R), (k != o[0] || C != o[1]) && (o = [k, C])), i && (O = E[0], A = E[1], e && (O = O[1], A = A[1]), d = [O, A], i.invert && (O = i(O), A = i(A)), A < O && (R = O, O = A, A = R), (O != a[0] || A != a[1]) && (a = [O, A])), g) : (e && (l ? (k = l[0], C = l[1]) : (k = o[0], C = o[1], e.invert && (k = e.invert(k), C = e.invert(C)), C < k && (R = k, k = C, C = R))), i && (d ? (O = d[0], A = d[1]) : (O = a[0], A = a[1], i.invert && (O = i.invert(O), A = i.invert(A)), A < O && (R = O, O = A, A = R))), e && i ? [[k, O], [C, A]] : e ? [k, C] : i && [O, A]);
        }, g.clear = function() {
          return g.empty() || (o = [0, 0], a = [0, 0], l = d = null), g;
        }, g.empty = function() {
          return !!e && o[0] == o[1] || !!i && a[0] == a[1];
        }, n.rebind(g, t, "on");
      };
      var Xm = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, wa = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], Ea = Nt.format = jl.timeFormat, Lc = Ea.utc, Ic = Lc("%Y-%m-%dT%H:%M:%S.%LZ");
      Ea.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? Sa : Ic;
      function Sa(t) {
        return t.toISOString();
      }
      Sa.parse = function(t) {
        var e = new Date(t);
        return isNaN(e) ? null : e;
      }, Sa.toString = Ic.toString, Nt.second = kr(function(t) {
        return new Ge(Math.floor(t / 1e3) * 1e3);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), Nt.seconds = Nt.second.range, Nt.seconds.utc = Nt.second.utc.range, Nt.minute = kr(function(t) {
        return new Ge(Math.floor(t / 6e4) * 6e4);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), Nt.minutes = Nt.minute.range, Nt.minutes.utc = Nt.minute.utc.range, Nt.hour = kr(function(t) {
        var e = t.getTimezoneOffset() / 60;
        return new Ge((Math.floor(t / 36e5 - e) + e) * 36e5);
      }, function(t, e) {
        t.setTime(t.getTime() + Math.floor(e) * 36e5);
      }, function(t) {
        return t.getHours();
      }), Nt.hours = Nt.hour.range, Nt.hours.utc = Nt.hour.utc.range, Nt.month = kr(function(t) {
        return t = Nt.day(t), t.setDate(1), t;
      }, function(t, e) {
        t.setMonth(t.getMonth() + e);
      }, function(t) {
        return t.getMonth();
      }), Nt.months = Nt.month.range, Nt.months.utc = Nt.month.utc.range;
      function ka(t, e, i) {
        function o(l) {
          return t(l);
        }
        o.invert = function(l) {
          return Lr(t.invert(l));
        }, o.domain = function(l) {
          return arguments.length ? (t.domain(l), o) : t.domain().map(Lr);
        };
        function a(l, d) {
          var c = l[1] - l[0], h = c / d, m = n.bisect(Vo, h);
          return m == Vo.length ? [e.year, ai(l.map(function(g) {
            return g / 31536e6;
          }), d)[2]] : m ? e[h / Vo[m - 1] < Vo[m] / h ? m - 1 : m] : [Jm, ai(l, d)[2]];
        }
        return o.nice = function(l, d) {
          var c = o.domain(), h = si(c), m = l == null ? a(h, 10) : typeof l == "number" && a(h, l);
          m && (l = m[0], d = m[1]);
          function g(y) {
            return !isNaN(y) && !l.range(y, Lr(+y + 1), d).length;
          }
          return o.domain(Io(c, d > 1 ? {
            floor: function(y) {
              for (; g(y = l.floor(y)); ) y = Lr(y - 1);
              return y;
            },
            ceil: function(y) {
              for (; g(y = l.ceil(y)); ) y = Lr(+y + 1);
              return y;
            }
          } : l));
        }, o.ticks = function(l, d) {
          var c = si(o.domain()), h = l == null ? a(c, 10) : typeof l == "number" ? a(c, l) : !l.range && [{
            range: l
          }, d];
          return h && (l = h[0], d = h[1]), l.range(c[0], Lr(+c[1] + 1), d < 1 ? 1 : d);
        }, o.tickFormat = function() {
          return i;
        }, o.copy = function() {
          return ka(t.copy(), e, i);
        }, ca(o, t);
      }
      function Lr(t) {
        return new Date(t);
      }
      var Vo = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], xa = [[Nt.second, 1], [Nt.second, 5], [Nt.second, 15], [Nt.second, 30], [Nt.minute, 1], [Nt.minute, 5], [Nt.minute, 15], [Nt.minute, 30], [Nt.hour, 1], [Nt.hour, 3], [Nt.hour, 6], [Nt.hour, 12], [Nt.day, 1], [Nt.day, 2], [Nt.week, 1], [Nt.month, 1], [Nt.month, 3], [Nt.year, 1]], Gm = Ea.multi([[".%L", function(t) {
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
      }], ["%Y", Si]]), Jm = {
        range: function(t, e, i) {
          return n.range(Math.ceil(t / i) * i, +e, i).map(Lr);
        },
        floor: Lt,
        ceil: Lt
      };
      xa.year = Nt.year, Nt.scale = function() {
        return ka(n.scale.linear(), xa, Gm);
      };
      var Pc = xa.map(function(t) {
        return [t[0].utc, t[1]];
      }), Qm = Lc.multi([[".%L", function(t) {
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
      }], ["%Y", Si]]);
      Pc.year = Nt.year.utc, Nt.scale.utc = function() {
        return ka(n.scale.linear(), Pc, Qm);
      }, n.text = Os(function(t) {
        return t.responseText;
      }), n.json = function(t, e) {
        return eo(t, "application/json", Zm, e);
      };
      function Zm(t) {
        return JSON.parse(t.responseText);
      }
      n.html = function(t, e) {
        return eo(t, "text/html", tg, e);
      };
      function tg(t) {
        var e = f.createRange();
        return e.selectNode(f.body), e.createContextualFragment(t.responseText);
      }
      n.xml = Os(function(t) {
        return t.responseXML;
      }), r.exports ? r.exports = n : this.d3 = n;
    }).call(globalThis);
  })(Ua)), Ua.exports;
}
var u3 = l3();
const In = /* @__PURE__ */ a3(u3), c3 = { class: "row mb-3" }, f3 = { class: "col" }, d3 = {
  __name: "ForecastGraph",
  setup(r) {
    const { t: n } = kn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = zn(), u = Be(null), f = Ae(() => {
      const W = s.buckets;
      return s.bucketChanges, W;
    }), p = s.tableRows, b = Ng(In);
    let _ = null;
    const w = () => {
      clearTimeout(_), _ = setTimeout(() => {
        ot();
      }, 100);
    }, S = () => {
      if (!f.value || f.value.length === 0) return null;
      let W;
      if (p.includes("orderstotal3ago") || p.includes("ordersadjustment3ago") || p.includes("ordersadjustmentvalue3ago") || p.includes("ordersadjustmentvalue3ago"))
        return f.value[0].bucket;
      if (p.includes("orderstotal2ago") || p.includes("ordersadjustment2ago") || p.includes("ordersadjustmentvalue2ago") || p.includes("ordersadjustmentvalue2ago"))
        W = 2;
      else if (p.includes("orderstotal1ago") || p.includes("ordersadjustment1ago") || p.includes("ordersadjustmentvalue1ago") || p.includes("ordersadjustmentvalue1ago"))
        W = 1;
      else
        return window.currentbucket || f.value[0].bucket;
      let it = null;
      for (const G of f.value)
        if (G.bucket === (window.currentbucket || f.value[0].bucket)) {
          it = G;
          break;
        }
      if (!it) return f.value[0].bucket;
      const I = new Date(it.startdate), D = new Date(it.enddate), nt = new Date(
        -365 * 24 * 3600 * 1e3 * W + Math.round(
          I.getTime() + (D.getTime() - I.getTime()) / 2
        )
      );
      for (const G of f.value) {
        const J = new Date(G.startdate.substring(0, 10)), at = new Date(G.enddate.substring(0, 10));
        if (nt >= J && nt < at)
          return G.bucket;
      }
      return f.value[0].bucket;
    }, T = (W) => window.grid && window.grid.formatNumber ? window.grid.formatNumber(W) : (W == null ? void 0 : W.toLocaleString()) || "", L = (W) => {
      b.showTooltip(W);
    }, M = () => {
      b.hideTooltip();
    }, et = () => {
      b.moveTooltip();
    }, ot = () => {
      if (!f.value || !u.value || f.value.length === 0)
        return;
      const W = {
        top: 0,
        right: 130,
        bottom: 30,
        left: 50
      }, it = u.value.clientWidth, I = u.value.clientHeight || 400, D = it - W.left - W.right, nt = I - W.top - W.bottom;
      if (D <= 0 || nt <= 0) return;
      const G = S(), J = [];
      let at = 0, F = 0, Z = !1;
      const dt = [];
      if (f.value.forEach((Wt, ae) => {
        !Z && Wt.bucket === G && (F -= parseInt(ae), Z = !0), Z && (J.push(Wt.bucket), at = Math.max(Wt.bucket.length, at), dt.push(Wt), window.currentbucket == Wt.bucket && (F += parseInt(ae)));
      }), dt.length === 0) return;
      const ct = In.scale.ordinal().domain(J).rangeRoundBands([0, D], 0), It = ct.rangeBand(), lt = In.scale.linear().rangeRound([nt, 0]);
      In.select(u.value).selectAll("*").remove();
      const Mt = In.select(u.value).append("svg").attr("class", "graphcell").attr("width", D + W.left + W.right).attr("height", nt + W.top + W.bottom).append("g").attr("transform", `translate(${W.left},${W.top})`);
      let At = 0, Pt = 0;
      dt.forEach((Wt) => {
        const ae = Wt.orderstotal || 0, Kt = Wt.ordersadjustment || 0, Jt = Wt.forecasttotal || 0;
        ae + Kt > At && (At = ae + Kt), Jt > At && (At = Jt), ae < Pt && (Pt = ae), Jt < Pt && (Pt = Jt);
      }), lt.domain([Pt, At]);
      const Lt = lt(0);
      Mt.selectAll("g").data(dt).enter().append("g").attr("transform", (Wt) => `translate(${ct(Wt.bucket)},0)`).each(function(Wt, ae) {
        const Kt = In.select(this), Jt = Wt.ordersopen || 0;
        if (Jt > 0) {
          const Vt = lt(Jt);
          Kt.append("rect").attr("width", It).attr("height", Lt - Vt).attr("x", It / 2).attr("y", Vt).style("fill", "var(--frepple-color-orders-open, #2B95EC)");
        }
        Kt.append("rect").attr("height", nt).attr("width", It).attr("fill-opacity", 0).on("mouseenter", function(Vt) {
          const Ke = ae >= F ? `<div style="text-align:center"><strong>${Vt.bucket}</strong></div>
               <table style="margin: 5px;">
                 <tr><td>${n("total orders")}</td><td style="text-align:right">${T(Vt.orderstotal || 0)}</td></tr>
                 <tr><td>${n("open orders")}</td><td style="text-align:right">${T(Vt.ordersopen || 0)}</td></tr>
                 <tr><td>${n("orders adjustment")}</td><td style="text-align:right">${Vt.ordersadjustment === null || Vt.ordersadjustment === void 0 ? "" : T(Vt.ordersadjustment)}</td></tr>
                 <tr><td>${n("forecast baseline")}</td><td style="text-align:right">${T(Vt.forecastbaseline || 0)}</td></tr>
                 <tr><td>${n("forecast override")}</td><td style="text-align:right">${!Object.prototype.hasOwnProperty.call(Vt, "forecastoverride") || Vt.forecastoverride === null || Vt.forecastoverride === void 0 ? "" : T(Vt.forecastoverride)}</td></tr>
                 <tr><td>${n("forecast total")}</td><td style="text-align:right">${T(Vt.forecasttotal || 0)}</td></tr>
                 <tr><td>${n("forecast net")}</td><td style="text-align:right">${T(Vt.forecastnet || 0)}</td></tr>
                 <tr><td>${n("forecast consumed")}</td><td style="text-align:right">${T(Vt.forecastconsumed || 0)}</td></tr>
               </table>` : `<div style="text-align:center"><strong>${Vt.bucket}</strong></div>
               <table style="margin: 5px;">
                 <tr><td>${n("total orders")}</td><td style="text-align:right">${T(Vt.orderstotal || 0)}</td></tr>
                 <tr><td>${n("open orders")}</td><td style="text-align:right">${T(Vt.ordersopen || 0)}</td></tr>
                 <tr><td>${n("orders adjustment")}</td><td style="text-align:right">${Vt.ordersadjustment === null || Vt.ordersadjustment === void 0 ? "" : T(Vt.ordersadjustment)}</td></tr>
                 <tr><td>${n("past forecast")}</td><td style="text-align:right">${T(Vt.forecasttotal || 0)}</td></tr>
               </table>`;
          L(Ke);
        }).on("mouseleave", M).on("mousemove", et);
      });
      let Qt = In.svg.line().x((Wt) => ct(Wt.bucket) + It / 2).y((Wt) => lt(Math.max(0, (Wt.orderstotal || 0) + (Wt.ordersadjustment || 0))));
      Mt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-orders-total, #8BBA00)").attr("d", Qt(dt)), Qt = In.svg.line().x((Wt) => ct(Wt.bucket) + It / 2).y((Wt, ae) => lt(ae >= F && Wt.forecasttotal || 0)), Mt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-forecast, #FF0000)").attr("d", Qt(dt)), Qt = In.svg.line().x((Wt) => ct(Wt.bucket) + It / 2).y((Wt, ae) => lt(ae < F && Wt.forecasttotal || 0)), Mt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-forecast-past, #FF7B00)").attr("d", Qt(dt));
      const we = In.svg.axis().scale(lt).orient("left").tickFormat(In.format("s"));
      Mt.append("g").attr("class", "y axis").call(we);
      const Se = Math.ceil(
        dt.length / D * at * 10
      ), Ht = [];
      dt.forEach((Wt, ae) => {
        ae % Se === 0 && Ht.push(Wt.bucket);
      });
      const re = In.svg.axis().scale(ct).tickValues(Ht).orient("bottom");
      Mt.append("g").attr("class", "x axis").attr("transform", `translate(0,${nt})`).call(re);
      const Xt = Mt.append("g"), ge = [
        [n("open orders"), "var(--frepple-color-orders-open, #2B95EC)", 1],
        [n("total orders"), "var(--frepple-color-orders-total, #8BBA00)", 0],
        [n("forecast total"), "var(--frepple-color-forecast, #FF0000)", 5],
        [n("past forecast"), "var(--frepple-color-forecast-past, #FF7B00)", 6]
      ];
      let jt = 0;
      ge.forEach((Wt) => {
        Xt.append("rect").attr("x", D + 82).attr("width", 18).attr("height", 18).style("fill", Wt[1]).attr("transform", `translate(0,${jt * 20 + 10})`), Xt.append("text").attr("x", D + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Wt[0]).attr("transform", `translate(0,${jt * 20 + 10})`), jt += 1;
      });
    };
    return zr(
      f,
      () => {
        os(() => {
          ot();
        });
      },
      { deep: !0 }
    ), Hi(() => {
      window.addEventListener("resize", w), os(() => {
        ot();
      });
    }), sl(() => {
      window.removeEventListener("resize", w), _ && clearTimeout(_);
    }), (W, it) => (gt(), wt("div", c3, [
      z("div", f3, [
        z("div", {
          id: "forecastgraph",
          ref_key: "graphContainer",
          ref: u,
          style: { height: "250px" },
          class: "forecast-graph-container"
        }, null, 512)
      ])
    ]));
  }
}, h3 = { class: "row mb-3" }, p3 = { class: "col" }, m3 = {
  class: "card",
  id: "forecastgrid",
  style: { "background-color": "transparent" }
}, g3 = { class: "forecast-grid-container" }, b3 = {
  class: "pull-left",
  style: { "border-top-left-radius": "6px", "border-bottom-left-radius": "6px" }
}, _3 = {
  class: "table-sm table-hover",
  id: "forecasttabletags"
}, y3 = {
  key: 0,
  style: { "white-space": "nowrap", "text-transform": "capitalize" }
}, v3 = {
  key: 1,
  style: { "white-space": "nowrap", "text-transform": "capitalize" }
}, w3 = {
  id: "forecasttable",
  name: "forecasttable",
  class: "scrollbar",
  style: { "overflow-x": "scroll", "border-top-right-radius": "6px", "border-bottom-right-radius": "6px" }
}, E3 = {
  class: "table-sm table-hover",
  id: "fforecasttable"
}, S3 = {
  class: "thead-default",
  id: "fforecasttablehead"
}, k3 = { id: "row0" }, x3 = { id: "forecasttablebody" }, C3 = ["data-index", "data-measure", "value", "tabindex", "onInput", "onFocus"], M3 = {
  key: 1,
  class: "text-center text-nowrap"
}, A3 = {
  key: 0,
  class: "red"
}, T3 = { key: 1 }, R3 = ["href"], N3 = {
  key: 3,
  class: "fa fa-warning text-danger"
}, O3 = {
  __name: "ForecastTable",
  setup(r) {
    const { t: n } = kn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = zn(), u = window.grid.formatNumber, f = Ae(() => s.buckets), p = s.measures, b = n("Demand outlier"), _ = Ae(() => {
      if (!f.value) return [];
      const F = s.getBucketIndexFromName(s.currentBucketName) || 0;
      return f.value.slice(F);
    }), w = Ae(() => f.value ? (s.setPreselectedBucketIndexes(), s.preselectedBucketIndexes) : []), S = (F) => F ? new Date(F).toLocaleDateString() : "", T = (F, Z) => {
      const dt = p[Z];
      if (!dt) return;
      const ct = s.getBucketIndexFromName(F.bucket);
      let It, lt, Mt;
      if (dt.name.endsWith("1ago")) {
        const At = s.getBucket(ct, 1);
        if (At >= 0 && f.value[At]) {
          const Pt = s.getBaseMeasureName(dt.name);
          It = f.value[At][Pt], lt = At, Mt = f.value[At].outlier;
        }
      } else if (dt.name.endsWith("2ago")) {
        const At = s.getBucket(ct, 2);
        if (At >= 0 && f.value[At]) {
          const Pt = s.getBaseMeasureName(dt.name);
          It = f.value[At][Pt], lt = At, Mt = f.value[At].outlier;
        }
      } else if (dt.name.endsWith("3ago")) {
        const At = s.getBucket(ct, 3);
        if (At >= 0 && f.value[At]) {
          const Pt = s.getBaseMeasureName(dt.name);
          It = f.value[At][Pt], lt = At, Mt = f.value[At].outlier;
        }
      } else
        It = F[Z], lt = ct, Mt = F.outlier;
      return { value: It, idx: lt, outlier: Mt };
    }, L = (F, Z) => {
      const dt = s.getBucketIndexFromName(F);
      s.setEditFormValues(
        "startDate",
        f.value[dt].startdate.split(" ")[0]
      ), s.setEditFormValues(
        "endDate",
        f.value[dt].enddate.split(" ")[0]
      ), s.setEditFormValues("selectedMeasure", p[Z]), s.setEditFormValues("mode", "set"), s.setEditFormValues("setTo", f.value[dt][Z]), s.setPreselectedBucketIndexes();
    }, M = (F, Z) => {
      if (I(F.bucket, Z))
        return s.bucketChanges[s.getBucketIndexFromName(F.bucket)][Z];
      const dt = T(
        F,
        Z,
        _.value.indexOf(F)
      );
      return (dt == null ? void 0 : dt.value) ?? null;
    }, et = (F, Z) => F == null ? "" : Z.formatter === "currency" ? `${s.currency[0] || ""}${u(F, 0)}${s.currency[1] || ""}` : u(F), ot = (F) => F.includes("backlog"), W = (F, Z) => T(
      F,
      Z,
      _.value.indexOf(F)
    ).outlier === 1, it = (F, Z) => s.editForm.selectedMeasure ? w.value.indexOf(s.getBucketIndexFromName(F)) > -1 && Z === s.editForm.selectedMeasure.name : !1, I = (F, Z) => {
      if (!s.editForm.selectedMeasure) return !1;
      const dt = s.getBucketIndexFromName(F).toString();
      return Object.keys(s.bucketChanges).includes(dt) && s.bucketChanges[dt][Z] !== void 0;
    }, D = (F, Z) => {
      var It;
      const dt = M(Z, F);
      return !dt || dt === 0 ? !1 : [
        "ordersopen",
        "ordersopenvalue",
        "orderstotal",
        "orderstotalvalue",
        "orderstotal1ago",
        "orderstotalvalue1ago",
        "orderstotal2ago",
        "orderstotalvalue2ago",
        "orderstotal3ago",
        "orderstotalvalue3ago"
      ].includes((It = p[F]) == null ? void 0 : It.name);
    }, nt = (F, Z) => {
      if (!f.value) return "#";
      const dt = encodeURIComponent(s.item.Name || "All items"), ct = encodeURIComponent(s.location.Name || "All locations"), It = encodeURIComponent(
        s.customer.Name || "Generic customer"
      );
      let lt = Z.startdate.split("-"), Mt = Z.enddate.split("-");
      return F.endsWith("1ago") ? (lt[0] = parseInt(lt[0]) - 1, Mt[0] = parseInt(Mt[0]) - 1) : F.endsWith("2ago") ? (lt[0] = parseInt(lt[0]) - 2, Mt[0] = parseInt(Mt[0]) - 2) : F.endsWith("3ago") && (lt[0] = parseInt(lt[0]) - 3, Mt[0] = parseInt(Mt[0]) - 3), lt = lt.join("-"), Mt = Mt.join("-"), `${window.url_prefix || ""}/forecast/demand/?noautofilter&item__name__ico=${dt}&location__name__ico=${ct}&customer__name__ico=${It}&due__gte=${lt}&due__lt=${Mt}`;
    }, G = cl((F, Z, dt) => {
      s.setEditFormValues("mode", "set"), s.setEditFormValues("setTo", dt), s.applyForecastChanges();
    }, 300), J = (F, Z, dt) => {
      const ct = dt.target.value;
      G(F, Z, ct);
    };
    zr(
      () => JSON.stringify(s.bucketChanges),
      () => {
        os(() => {
          document.querySelectorAll("input.ng-dirty").forEach((Z) => {
            const dt = Z.getAttribute("data-index"), ct = Z.getAttribute("data-measure");
            dt && ct && s.bucketChanges[s.getBucketIndexFromName(
              _.value[dt].bucket
            )] && (Z.value = s.bucketChanges[s.getBucketIndexFromName(
              _.value[dt].bucket
            )][ct] || Z.value);
          });
        });
      }
    );
    const at = (F) => {
      var dt;
      const Z = (dt = F.target.closest("a")) == null ? void 0 : dt.getAttribute("href");
      Z && (window.location.href = Z);
    };
    return (F, Z) => {
      const dt = Vi("tooltip");
      return gt(), wt("div", h3, [
        z("div", p3, [
          z("div", m3, [
            z("div", g3, [
              z("div", b3, [
                z("table", _3, [
                  Z[1] || (Z[1] = z("thead", { class: "thead-default" }, [
                    z("tr", null, [
                      z("th", { style: { "background-color": "var(--bs-card-cap-bg)", "border-top-left-radius": "6px" } }, "   ")
                    ])
                  ], -1)),
                  z("tbody", null, [
                    (gt(!0), wt(Le, null, bn(U(s).tableRows, (ct) => (gt(), wt("tr", { key: ct }, [
                      U(p)[ct].mode_future !== "edit" ? (gt(), wt("td", y3, vt(U(p)[ct].label || ct), 1)) : (gt(), wt("td", v3, [
                        Ce(vt(U(p)[ct].label || ct) + " ", 1),
                        Z[0] || (Z[0] = z("input", {
                          style: { width: "0" },
                          class: "invisible"
                        }, null, -1))
                      ]))
                    ]))), 128))
                  ])
                ])
              ]),
              z("form", w3, [
                z("table", E3, [
                  z("thead", S3, [
                    z("tr", k3, [
                      (gt(!0), wt(Le, null, bn(_.value, (ct, It) => En((gt(), wt("th", {
                        key: It,
                        class: "text-center text-nowrap",
                        style: { "background-color": "var(--bs-card-cap-bg)" }
                      }, [
                        Ce(vt(ct.bucket), 1)
                      ])), [
                        [
                          dt,
                          `${S(ct.startdate)} - ${S(ct.enddate)}`
                        ]
                      ])), 128))
                    ])
                  ]),
                  z("tbody", x3, [
                    (gt(!0), wt(Le, null, bn(U(s).tableRows, (ct, It) => (gt(), wt("tr", { key: It }, [
                      (gt(!0), wt(Le, null, bn(_.value, (lt, Mt) => (gt(), wt("td", { key: Mt }, [
                        T(lt, ct) !== void 0 ? (gt(), wt(Le, { key: 0 }, [
                          U(p)[ct].mode_future === "edit" ? (gt(), wt(Le, { key: 0 }, [
                            z("input", {
                              class: Ze([{
                                "edit-cell": it(lt.bucket, ct),
                                "ng-dirty": I(lt.bucket, ct)
                              }, "smallpadding"]),
                              "data-index": Mt,
                              "data-measure": U(s).getBaseMeasureName(ct),
                              type: "number",
                              value: M(lt, ct),
                              tabindex: It,
                              onInput: (At) => J(lt, ct, At),
                              onFocus: (At) => L(lt.bucket, ct)
                            }, null, 42, C3),
                            Z[2] || (Z[2] = z("br", null, null, -1))
                          ], 64)) : (gt(), wt("div", M3, [
                            ot(ct) && M(lt, ct) > 0 ? (gt(), wt("span", A3, vt(et(
                              M(lt, ct),
                              U(p)[ct]
                            )), 1)) : (gt(), wt("span", T3, vt(et(
                              M(lt, ct),
                              U(p)[ct]
                            )), 1)),
                            D(ct, lt) ? (gt(), wt("a", {
                              key: 2,
                              href: nt(ct, lt),
                              onClick: ll(at, ["prevent", "stop"])
                            }, [...Z[3] || (Z[3] = [
                              z("span", { class: "ps-1 fa fa-caret-right" }, null, -1)
                            ])], 8, R3)) : Gt("", !0),
                            W(lt, ct) ? En((gt(), wt("span", N3, null, 512)), [
                              [dt, U(b)]
                            ]) : Gt("", !0)
                          ]))
                        ], 64)) : (gt(), wt(Le, { key: 1 }, [], 64))
                      ]))), 128))
                    ]))), 128))
                  ])
                ])
              ])
            ])
          ])
        ])
      ]);
    };
  }
}, L3 = {
  class: "row mb-3",
  "data-ng-show": "showtab=='forecast'"
}, I3 = { class: "col-12 col-lg-auto mb-3" }, P3 = { class: "col-12 col-lg-auto mb-3" }, D3 = {
  __name: "ForecastTab",
  setup(r) {
    return (n, s) => (gt(), wt("div", null, [
      tr(d3),
      tr(O3),
      z("div", L3, [
        z("div", I3, [
          tr($1)
        ]),
        z("div", P3, [
          tr(s3)
        ])
      ])
    ]));
  }
}, F3 = {
  id: "commentsdata",
  class: "clear"
}, $3 = { class: "row" }, z3 = { class: "col" }, U3 = { style: { clear: "both" } }, B3 = ["value"], j3 = ["value"], q3 = ["value"], H3 = ["value"], V3 = ["placeholder"], W3 = { key: 0 }, Y3 = ["id"], K3 = { class: "text-capitalize" }, X3 = { class: "float_right" }, G3 = {
  __name: "CommentsTab",
  setup(r) {
    const { t: n } = kn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = zn();
    function u() {
      return s.comments;
    }
    function f(_) {
      s.setCommentType(_);
    }
    const p = cl(() => {
      s.updateCommentContent(s.newComment);
    }, 300), b = (_) => {
      const w = _.split(" ");
      return w[0] = (w[0] === "itemlocation" ? n("item-location") : n(w[0])) + ":", w.join(" ");
    };
    return (_, w) => (gt(), wt("div", F3, [
      z("div", $3, [
        z("div", z3, [
          z("div", U3, [
            z("input", {
              type: "submit",
              role: "button",
              id: "commentitem",
              value: U(n)("new item comment"),
              onClick: w[0] || (w[0] = (S) => f("item")),
              "aria-disabled": "false",
              class: Ze([U(s).commentType === "item" ? "active" : "inactive", "btn btn-primary text-capitalize me-1"])
            }, null, 10, B3),
            z("input", {
              type: "submit",
              role: "button",
              id: "commentitemlocation",
              value: U(n)("new item-location comment"),
              onClick: w[1] || (w[1] = (S) => f("itemlocation")),
              "aria-disabled": "false",
              class: Ze([
                U(s).commentType === "itemlocation" ? "active" : "inactive",
                "btn btn-primary text-capitalize me-1"
              ])
            }, null, 10, j3),
            z("input", {
              type: "submit",
              role: "button",
              id: "commentlocation",
              value: U(n)("new location comment"),
              onClick: w[2] || (w[2] = (S) => f("location")),
              "aria-disabled": "false",
              class: Ze([U(s).commentType === "location" ? "active" : "inactive", "btn btn-primary text-capitalize me-1"])
            }, null, 10, q3),
            z("input", {
              type: "submit",
              role: "button",
              id: "commentcustomer",
              value: U(n)("new customer comment"),
              onClick: w[3] || (w[3] = (S) => f("customer")),
              "aria-disabled": "false",
              class: Ze([U(s).commentType === "customer" ? "active" : "inactive", "btn btn-primary text-capitalize me-1"])
            }, null, 10, H3),
            En(z("textarea", {
              class: "form-control mt-2 mb-2",
              style: { resize: "vertical", width: "100%" },
              id: "newcomment",
              rows: "5",
              "onUpdate:modelValue": w[4] || (w[4] = (S) => U(s).newComment = S),
              onInput: w[5] || (w[5] = (...S) => U(p) && U(p)(...S)),
              placeholder: U(n)("Enter your comment here...")
            }, "          ", 40, V3), [
              [Xf, U(s).commentType],
              [cg, U(s).newComment]
            ]),
            w[7] || (w[7] = z("br", null, null, -1)),
            u().length > 0 ? (gt(), wt("div", W3, [
              (gt(!0), wt(Le, null, bn(u(), (S, T) => (gt(), wt("div", {
                id: "pastcomments" + T,
                key: T
              }, [
                w[6] || (w[6] = z("hr", null, null, -1)),
                z("h3", K3, vt(S.user) + " - " + vt(b(S.type)), 1),
                z("span", X3, vt(U(Tg)(S.lastmodified)) + " " + vt(U(Rg)(S.lastmodified)), 1),
                z("pre", null, vt(S.comment), 1)
              ], 8, Y3))), 128))
            ])) : Gt("", !0)
          ])
        ])
      ])
    ]));
  }
}, J3 = { class: "row align-items-center" }, Q3 = { class: "col-auto" }, Z3 = { class: "form-inline" }, tw = ["disabled"], ew = ["disabled"], nw = { class: "col" }, rw = { key: 0 }, iw = { key: 1 }, ow = ["href"], sw = { key: 2 }, aw = ["href"], lw = { key: 3 }, uw = ["href"], cw = {
  id: "tabs",
  class: "col-auto form-inline"
}, fw = { class: "nav nav-tabs" }, dw = { class: "tab-content mt-3 mb-3" }, hw = {
  __name: "ForcastDetails",
  setup(r) {
    const { t: n } = kn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = zn(), u = Ae(() => window.database);
    function f() {
      s.hasChanges && s.saveForecastChanges();
    }
    function p() {
      s.hasChanges && s.undo();
    }
    return (b, _) => {
      const w = Vi("tooltip");
      return gt(), wt("div", null, [
        z("div", J3, [
          z("div", Q3, [
            z("div", Z3, [
              En((gt(), wt("button", {
                id: "save",
                class: Ze(["btn btn-primary me-1 text-capitalize", U(s).hasChanges ? "btn-danger" : ""]),
                onClick: _[0] || (_[0] = (S) => f()),
                disabled: !U(s).hasChanges
              }, [
                Ce(vt(U(n)("save")), 1)
              ], 10, tw)), [
                [w, U(n)("Save changes")]
              ]),
              En((gt(), wt("button", {
                id: "undo",
                class: Ze(["btn btn-primary text-capitalize", U(s).hasChanges ? "btn-danger" : ""]),
                onClick: _[1] || (_[1] = (S) => p()),
                disabled: !U(s).hasChanges
              }, [
                Ce(vt(U(n)("Undo")), 1)
              ], 10, ew)), [
                [w, U(n)("Undo changes")]
              ])
            ])
          ]),
          z("div", nw, [
            (gt(!0), wt(Le, null, bn(U(s).currentSequence, (S, T) => (gt(), wt("h1", {
              class: "d-inline",
              key: S
            }, [
              T > 0 ? (gt(), wt("span", rw, " - ")) : Gt("", !0),
              S === "I" ? (gt(), wt("span", iw, [
                Ce(vt(U(s).item.Name) + vt(U(s).item.Description ? " (" + U(s).item.Description + ")" : "") + " ", 1),
                z("a", {
                  href: "/" + u.value + "/detail/input/item/" + U(s).item.Name + "/",
                  "onclick.stop": ""
                }, [..._[5] || (_[5] = [
                  z("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, ow)
              ])) : Gt("", !0),
              S === "L" ? (gt(), wt("span", sw, [
                Ce(vt(U(s).location.Name) + vt(U(s).location.Description ? " (" + U(s).location.Description + ")" : "") + " ", 1),
                z("a", {
                  href: "/" + u.value + "/detail/input/location/" + U(s).location.Name + "/",
                  "onclick.stop": ""
                }, [..._[6] || (_[6] = [
                  z("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, aw)
              ])) : Gt("", !0),
              S === "C" ? (gt(), wt("span", lw, [
                Ce(vt(U(s).customer.Name) + vt(U(s).customer.Description ? " (" + U(s).customer.Description + ")" : "") + " ", 1),
                z("a", {
                  href: "/" + u.value + "/detail/input/customer/" + U(s).customer.Name + "/",
                  "onclick.stop": ""
                }, [..._[7] || (_[7] = [
                  z("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, uw)
              ])) : Gt("", !0)
            ]))), 128))
          ]),
          z("div", cw, [
            z("ul", fw, [
              z("li", {
                class: "nav-item",
                id: "attributestab",
                role: "presentation",
                onClick: _[2] || (_[2] = (S) => U(s).setShowTab("attributes"))
              }, [
                z("a", {
                  class: Ze([[
                    "text-capitalize",
                    { "nav-link": !0, active: U(s).showTab === "attributes" }
                  ], "text-capitalize nav-link"])
                }, [
                  z("span", null, vt(U(n)("attributes")), 1)
                ], 2)
              ]),
              z("li", {
                class: "nav-item",
                id: "forecasttab",
                role: "presentation",
                onClick: _[3] || (_[3] = (S) => U(s).setShowTab("forecast"))
              }, [
                z("a", {
                  class: Ze([[
                    "text-capitalize",
                    { "nav-link": !0, active: U(s).showTab === "forecast" }
                  ], "text-capitalize nav-link"])
                }, [
                  z("span", null, vt(U(n)("forecast")), 1)
                ], 2)
              ]),
              z("li", {
                class: "nav-item",
                id: "commentstab",
                role: "presentation",
                onClick: _[4] || (_[4] = (S) => U(s).setShowTab("comments"))
              }, [
                z("a", {
                  class: Ze([[
                    "text-capitalize",
                    { "nav-link": !0, active: U(s).showTab === "comments" }
                  ], "text-capitalize nav-link"])
                }, [
                  z("span", null, vt(U(n)("comments")), 1)
                ], 2)
              ])
            ])
          ])
        ]),
        z("div", dw, [
          U(s).showTab === "attributes" ? (gt(), Dn(u1, { key: 0 })) : Gt("", !0),
          U(s).showTab === "forecast" ? (gt(), Dn(D3, { key: 1 })) : Gt("", !0),
          U(s).showTab === "comments" ? (gt(), Dn(G3, { key: 2 })) : Gt("", !0)
        ])
      ]);
    };
  }
}, pw = { class: "modal-dialog modal-dialog-centered" }, mw = { class: "modal-content" }, gw = { class: "modal-header bg-danger" }, bw = { class: "modal-title" }, _w = {
  class: "modal-body",
  style: { "max-height": "350px", overflow: "auto" }
}, yw = {
  key: 0,
  class: "mb-3"
}, vw = { class: "mb-0" }, ww = {
  key: 1,
  class: "mt-3"
}, Ew = { class: "modal-footer" }, Sw = {
  key: 1,
  class: "modal-backdrop fade show"
}, kw = {
  __name: "ErrorDialog",
  props: {
    modelValue: {
      type: Boolean,
      default: !1
    },
    title: {
      type: String,
      default: "Error"
    },
    message: {
      type: String,
      default: ""
    },
    details: {
      type: String,
      default: ""
    },
    type: {
      type: String,
      default: "error",
      // 'error', 'warning', 'info'
      validator: (r) => ["error", "warning", "info"].includes(r)
    }
  },
  emits: ["update:modelValue", "close"],
  setup(r, { emit: n }) {
    const s = r, u = n, f = Ae({
      get: () => s.modelValue,
      set: (_) => u("update:modelValue", _)
    }), p = () => {
      f.value = !1, u("close");
    }, b = (_) => {
      _.target === _.currentTarget && p();
    };
    return (_, w) => (gt(), wt("div", null, [
      f.value ? (gt(), wt("div", {
        key: 0,
        class: "modal fade show",
        style: { display: "block", "z-index": "10000" },
        tabindex: "-1",
        role: "dialog",
        onClick: b
      }, [
        z("div", pw, [
          z("div", mw, [
            z("div", gw, [
              z("h5", bw, vt(r.title), 1),
              z("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                onClick: p
              })
            ]),
            z("div", _w, [
              r.message ? (gt(), wt("div", yw, [
                z("p", vw, vt(r.message), 1)
              ])) : Gt("", !0),
              r.details ? (gt(), wt("div", ww, vt(r.details), 1)) : Gt("", !0),
              tn(_.$slots, "content")
            ]),
            z("div", Ew, [
              tn(_.$slots, "actions", {}, () => [
                z("button", {
                  type: "button",
                  class: "btn btn-primary",
                  onClick: p
                }, " Close ")
              ])
            ])
          ])
        ])
      ])) : Gt("", !0),
      f.value ? (gt(), wt("div", Sw)) : Gt("", !0)
    ]));
  }
}, xw = { class: "row mb-3" }, Cw = { class: "row mb-3" }, Mw = {
  __name: "App",
  setup(r) {
    const { t: n } = kn(), s = zn(), u = Ae({
      get: () => !!s.error && s.error.showError,
      set: (f) => {
        f || (s.error = {
          showError: !1,
          message: "",
          details: "",
          type: "error",
          title: ""
        });
      }
    });
    return (f, p) => {
      var b, _, w, S, T;
      return gt(), wt("main", null, [
        z("div", null, [
          z("div", xw, [
            tr(Xv)
          ]),
          z("div", Cw, [
            tr(hw)
          ]),
          tr(kw, {
            modelValue: u.value,
            "onUpdate:modelValue": p[0] || (p[0] = (L) => u.value = L),
            title: ((b = U(s).error) == null ? void 0 : b.title) || U(n)("Error"),
            message: ((_ = U(s).error) == null ? void 0 : _.message) || "",
            details: ((w = U(s).error) == null ? void 0 : w.details) || "",
            type: ((S = U(s).error) == null ? void 0 : S.type) || "error",
            "show-details": !!((T = U(s).error) != null && T.details)
          }, null, 8, ["modelValue", "title", "message", "details", "type", "show-details"])
        ])
      ]);
    };
  }
}, Aw = { show: 500, hide: 100 };
function oh(r) {
  return typeof r == "string" ? { title: r } : { ...r || {} };
}
function sh(r, n) {
  return n.title ?? r.getAttribute("data-bs-title") ?? r.getAttribute("title") ?? "";
}
function ah(r, n) {
  if (r.hasAttribute("data-bs-delay"))
    try {
      return JSON.parse(r.getAttribute("data-bs-delay"));
    } catch {
    }
  return n.delay !== void 0 ? n.delay : { ...Aw };
}
function lh(r, n) {
  const s = oh(n);
  return JSON.stringify([
    sh(r, s),
    s.placement ?? r.getAttribute("data-bs-placement") ?? "top",
    s.trigger ?? "hover",
    ah(r, s),
    s.html ?? r.getAttribute("data-bs-html") ?? "false"
  ]);
}
function Tw(r, n) {
  const s = oh(n), u = sh(r, s);
  u && r.setAttribute("data-bs-title", u);
  const f = r.getAttribute("data-bs-html");
  return window.bootstrap.Tooltip.getOrCreateInstance(r, {
    container: "body",
    trigger: s.trigger ?? "hover",
    placement: s.placement ?? r.getAttribute("data-bs-placement") ?? "top",
    delay: ah(r, s),
    html: s.html ?? f === "true"
  });
}
function Rw(r) {
  return r == null || r === !1 ? !1 : typeof r == "string" ? r !== "" : r.title !== null && r.title !== void 0 && r.title !== "";
}
function Nw(r) {
  return uh(r).some(
    (n) => n.classList.contains("show") || n.getAttribute("aria-expanded") === "true"
  );
}
function Hf(r, n) {
  var u;
  const s = window.bootstrap.Tooltip.getInstance(r);
  if (s && s.dispose(), r.removeAttribute("data-bs-original-title"), !Rw(n)) {
    r._vTooltipSig = null;
    return;
  }
  Tw(r, n), Nw(r) && ((u = window.bootstrap.Tooltip.getInstance(r)) == null || u.disable()), r._vTooltipSig = lh(r, n);
}
function uh(r) {
  var n;
  return (n = r.matches) != null && n.call(r, '[data-bs-toggle="dropdown"]') ? [r] : [...r.querySelectorAll('[data-bs-toggle="dropdown"]')];
}
function Vf(r) {
  const n = uh(r);
  if (!n.length)
    return null;
  const s = () => {
    const f = window.bootstrap.Tooltip.getInstance(r);
    f && (f.hide(), f.disable());
  }, u = () => {
    var f;
    (f = window.bootstrap.Tooltip.getInstance(r)) == null || f.enable();
  };
  return n.forEach((f) => {
    f.addEventListener("show.bs.dropdown", s), f.addEventListener("hide.bs.dropdown", u);
  }), () => {
    n.forEach((f) => {
      f.removeEventListener("show.bs.dropdown", s), f.removeEventListener("hide.bs.dropdown", u);
    });
  };
}
function Ba(r) {
  typeof r._vTooltipDropdownCleanup == "function" && (r._vTooltipDropdownCleanup(), r._vTooltipDropdownCleanup = null);
}
const Ow = {
  mounted(r, n) {
    window.bootstrap && (Hf(r, n.value), Ba(r), r._vTooltipDropdownCleanup = Vf(r));
  },
  updated(r, n) {
    window.bootstrap && (lh(r, n.value) !== r._vTooltipSig && Hf(r, n.value), Ba(r), r._vTooltipDropdownCleanup = Vf(r));
  },
  unmounted(r) {
    if (Ba(r), !window.bootstrap) return;
    const n = window.bootstrap.Tooltip.getInstance(r);
    n && n.dispose(), r._vTooltipSig = null;
  }
}, Lw = { style: { "text-align": "center" } }, ja = 150, Iw = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(r) {
    const n = Be(null);
    function s() {
      return typeof window > "u" ? 345 : Math.max(ja, Math.min(345, window.innerHeight - 340));
    }
    function u() {
      return typeof window > "u" ? 1 / 0 : Math.max(ja, window.innerHeight - 150);
    }
    const f = Be(s());
    let p = !1, b = 0, _ = 0;
    function w(M) {
      p = !0, b = M.clientY, _ = f.value;
      try {
        M.target.setPointerCapture(M.pointerId);
      } catch {
      }
      M.preventDefault();
    }
    function S(M) {
      if (!p) return;
      const et = _ + (M.clientY - b);
      f.value = Math.max(ja, Math.min(u(), et));
    }
    function T() {
      p = !1;
    }
    function L() {
      f.value > u() && (f.value = u());
    }
    return Hi(() => {
      window.addEventListener("pointermove", S), window.addEventListener("pointerup", T), window.addEventListener("resize", L);
    }), al(() => {
      window.removeEventListener("pointermove", S), window.removeEventListener("pointerup", T), window.removeEventListener("resize", L);
    }), (M, et) => (gt(), Dn(U(pg), {
      meta: r.meta,
      origin: r.origin,
      search: r.search,
      "help-url": "user-interface/plan-analysis/supply-path-where-used.html"
    }, {
      "before-table": un(() => [
        z("div", {
          ref_key: "graphHost",
          ref: n,
          "data-d3-path": "",
          id: "svggraph",
          style: $i({
            clear: "both",
            height: f.value + "px",
            overflow: "hidden"
          })
        }, null, 4),
        z("div", Lw, [
          z("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: w
          }, null, 32)
        ]),
        et[0] || (et[0] = z("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
};
function Pw(r) {
  if (r)
    try {
      if (typeof r.matches == "function" && r.matches("#graph,[data-d3-single]"))
        return r;
      if (typeof r.querySelector == "function") {
        const n = r.querySelector("#graph,[data-d3-single]");
        if (n) return n;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function Ml() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function Dw(r, n, s) {
  const u = Ml();
  let f = 0, p = 0;
  if (r && (f = r.clientWidth || 0, p = r.clientHeight || 0), (!f || !p) && u)
    try {
      !f && n && (f = u(n).width() || 0), !p && s && (p = u(s).height() || 0);
    } catch {
    }
  return { width: f, height: p };
}
function Fw(r, n) {
  if (r && typeof r.querySelector == "function") {
    const u = r.querySelector(n);
    if (u && u.clientWidth) return u.clientWidth;
    if (r.clientWidth) return r.clientWidth;
  }
  const s = Ml();
  if (s)
    try {
      const u = s(n).width();
      if (u) return u;
    } catch {
    }
  return 0;
}
function $w({ hostEl: r, singleEl: n, single: s }) {
  if (s) return n ? [n] : [];
  const u = Ml(), f = r || (typeof document < "u" ? document : null);
  if (u && f)
    try {
      if (f === document) return u("#grid").find(".graph").toArray();
      const p = u(f).find(".graph").toArray();
      if (p.length) return p;
    } catch {
    }
  return f && typeof f.querySelectorAll == "function" ? Array.from(f.querySelectorAll(".graph")) : [];
}
function ch(r) {
  const n = r || (typeof document < "u" ? document : null);
  if (!(!n || typeof n.querySelectorAll != "function"))
    try {
      n.querySelectorAll("svg").forEach((s) => s.remove());
    } catch {
    }
}
const zw = {
  key: 0,
  class: "text-center mt-5"
}, Uw = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, Bw = {
  __name: "PathReportView",
  setup(r) {
    function n({
      prefix: S = "",
      t: T = (M) => M,
      d3: L = null
    } = {}) {
      let M = [], et = [], ot = {}, W = {}, it = {}, I = {}, D = 0, nt = 0, G = 150, J = null, at = null, F = null, Z = null, dt = null, ct = null, It = null, lt = null, Mt = { translate: [0, 0], scale: 1 }, At = null, Pt = null, Lt = null, Qt = null, we = !1;
      const Se = {}, Ht = {}, re = {};
      let Xt = null;
      function ge() {
        if (typeof document > "u" || document.getElementById("frepple-path-styles")) return;
        const Y = document.createElement("style");
        Y.id = "frepple-path-styles", Y.textContent = `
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
`, document.head.appendChild(Y);
      }
      const jt = () => {
        var Y, st;
        if (Xt) {
          if ((Y = Xt.matches) != null && Y.call(Xt, "#svggraph,[data-d3-single]")) return Xt;
          const B = (st = Xt.querySelector) == null ? void 0 : st.call(Xt, "#svggraph,[data-d3-path]");
          return B || Xt;
        }
        return typeof document < "u" ? document.getElementById("svggraph") : null;
      };
      function Wt(Y) {
        return Y && [
          "operation",
          "operation_alternate",
          "routing",
          "split",
          "alternate",
          "itemsupplier",
          "itemdistribution",
          "itemdistribution_alternate"
        ].includes(Y.type);
      }
      function ae(Y) {
        switch (Y) {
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
      function Kt(Y) {
        if (Y === void 0 || Y === "") return "";
        let st = "";
        for (const B in Y) {
          const V = Array.isArray(Y[B]) ? Y[B][0] : Y[B];
          st += V + `<a href="${S}/detail/input/resource/` + window.admin_escape(String(V)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
        }
        return st;
      }
      function Jt(Y) {
        return Y.type === "resource" ? "resource" : Y.type === "buffer" ? "buffer" : "operation";
      }
      function Vt() {
        return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
      }
      function Ke(Y) {
        if (!Y || !Y.operation || typeof document > "u")
          return "";
        const st = document.createElement("div");
        return st.innerHTML = Y.operation, (st.textContent || "").trim();
      }
      function Fe() {
        const Y = typeof window < "u" ? window.jQuery : null;
        if (!Y) return { jq: null, grid: null, ids: [] };
        const st = Y("#grid");
        if (!st.length) return { jq: Y, grid: null, ids: [] };
        try {
          return { jq: Y, grid: st, ids: st.jqGrid("getDataIDs") || [] };
        } catch {
          return { jq: Y, grid: null, ids: [] };
        }
      }
      function $t() {
        const Y = typeof window < "u" ? window.jQuery : null;
        Y && Y("#grid").find(".table-success").removeClass("table-success");
      }
      function be(Y) {
        const { jq: st, grid: B, ids: V } = Fe();
        if (!st || !B) return;
        let Tt = null;
        for (const en of V) {
          const de = Ke(B.jqGrid("getRowData", en));
          if (de && Y.indexOf(de) >= 0) {
            const Ue = B.find("#" + st.escapeSelector(String(en)));
            Ue.addClass("table-success"), Tt || (Tt = Ue);
          }
        }
        if (!Tt) return;
        const Dt = Tt.closest(".ui-jqgrid-bdiv");
        if (!Dt.length) return;
        const Ut = Tt[0].offsetTop, Zt = Dt.scrollTop(), Ee = Dt.height(), ze = Tt.outerHeight();
        (Ut < Zt || Ut + ze > Zt + Ee) && Dt.stop().animate({ scrollTop: Ut - Ee / 2 + ze / 2 }, 200);
      }
      function ie(Y) {
        const st = Vt();
        st && (st.textContent = Y.tooltip ? Y.tooltip.join(`
`) : Y.name, st.style.display = "block"), be(Y.operationNames || [Y.name]);
      }
      function Xe() {
        const Y = Vt(), st = typeof window < "u" ? window.jQuery : null, B = L.event;
        if (!Y || !st || !B) return;
        const V = st(Y).outerWidth(), Tt = st(Y).outerHeight();
        let Dt = B.clientX + 10, Ut = B.clientY - 32;
        Dt + V > window.innerWidth && (Dt = B.clientX - V - 10), Ut + Tt > window.innerHeight && (Ut = B.clientY - Tt - 8), Ut < 0 && (Ut = B.clientY + 16), Y.style.left = Dt + "px", Y.style.top = Ut + "px";
      }
      function $e() {
        const Y = Vt();
        Y && (Y.style.display = "none"), $t();
      }
      function Oe(Y) {
        if (!J || !It) return;
        const st = J.attr("viewBox");
        if (!st) return;
        const [B, V, Tt, Dt] = st.split(/[\s,]+/).map(Number), Ut = Mt.scale || 1, [Zt, Ee] = Mt.translate || [0, 0], ze = Y.x * Ut + Zt, en = Y.y * Ut + Ee, de = 60;
        if (ze > B + de && ze < B + Tt - de && en > V + de && en < V + Dt - de)
          return;
        const Ue = B + Tt / 2 - Y.x * Ut, nn = V + Dt / 2 - Y.y * Ut;
        It.translate([Ue, nn]), Mt = { translate: [Ue, nn], scale: Ut };
        const wr = "translate(" + Ue + "," + nn + ") scale(" + Ut + ")";
        for (const Er of [at, lt])
          Er && Er.transition().duration(300).attr("transform", wr);
      }
      function P(Y, st) {
        F && F.each(function(B) {
          if (!B || !(B.id === Y.id || B.operationNames && B.operationNames.indexOf(st) >= 0)) return;
          const Tt = L.select(this);
          this.style.setProperty(
            "--node-translate",
            Tt.attr("transform") || "translate(0,0)"
          ), Tt.classed("path-node-highlight", !0);
        });
      }
      function $() {
        F && L.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
      }
      function rt(Y) {
        const st = typeof window < "u" ? window.jQuery : null;
        if (!st) return;
        const B = st("#grid").jqGrid("getRowData", st(Y).attr("id")), V = Ke(B);
        if (!V || !(V in ot)) return;
        const Tt = M[ot[V]];
        Tt && (Oe(Tt), P(Tt, V));
      }
      function kt(Y) {
        const st = Y.currentTarget;
        Lt && clearTimeout(Lt), Qt = st, Lt = setTimeout(() => {
          Lt = null, Qt === st && rt(st);
        }, 1e3);
      }
      function zt() {
        Lt && (clearTimeout(Lt), Lt = null), Qt = null, $();
      }
      function ee() {
        const Y = typeof window < "u" ? window.jQuery : null;
        !Y || we || (Y(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", kt), Y(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", zt), we = !0);
      }
      function ne() {
        const Y = typeof window < "u" ? window.jQuery : null;
        !Y || !we || (Y(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), Y(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), we = !1);
      }
      function Rn() {
        const Y = jt();
        if (!Y) return null;
        const st = typeof getComputedStyle == "function" ? getComputedStyle(Y) : null, B = st ? (parseFloat(st.paddingLeft) || 0) + (parseFloat(st.paddingRight) || 0) : 0, V = st ? (parseFloat(st.paddingTop) || 0) + (parseFloat(st.paddingBottom) || 0) : 0;
        return {
          el: Y,
          width: Math.max(200, (Y.clientWidth || 800) - B),
          height: Math.max(150, (Y.clientHeight || 400) - V)
        };
      }
      function fe(Y) {
        let st = Y.halfW || 52, B = Y.halfH || 14;
        return (Y.type === "routing" || Y.type === "alternate" || Y.type === "split") && Y.numsuboperations > 0 && (Y.type === "alternate" || Y.type === "split" ? B = 13 * (2 + Y.numsuboperations) : B = 13 * 1.4), [st, B];
      }
      function ht() {
        if (!J) return;
        const Y = Rn();
        if (!Y) return;
        let st = 1 / 0, B = -1 / 0, V = 1 / 0, Tt = -1 / 0;
        for (const de of M) {
          if (!re[de.id]) continue;
          const [Ue, nn] = fe(de);
          de.x - Ue < st && (st = de.x - Ue), de.x + Ue > B && (B = de.x + Ue), de.y - nn < V && (V = de.y - nn), de.y + nn > Tt && (Tt = de.y + nn);
        }
        if (!isFinite(st) || !isFinite(V)) return;
        V -= 50;
        const Dt = 40;
        let Ut = st - Dt, Zt = V - Dt, Ee = B - st + 2 * Dt, ze = Tt - V + 2 * Dt;
        const en = Y.width / Y.height;
        if (Ee / ze < en) {
          const de = ze * en;
          Ut -= (de - Ee) / 2, Ee = de;
        } else {
          const de = Ee / en;
          Zt -= (de - ze) / 2, ze = de;
        }
        J.attr("width", Y.width).attr("height", Y.height).attr("viewBox", Ut + " " + Zt + " " + Ee + " " + ze), Y.el.scrollTop = 0, Y.el.scrollLeft = 0;
      }
      function St() {
        if (!J) return;
        const Y = Rn();
        Y && (J.attr("width", Y.width), ht());
      }
      function ke() {
        if (Pt && (clearTimeout(Pt), Pt = null), !!At) {
          try {
            At.disconnect();
          } catch {
          }
          At = null;
        }
      }
      function ue() {
        ke();
        const Y = jt();
        !Y || typeof ResizeObserver > "u" || (At = new ResizeObserver(() => {
          Pt && clearTimeout(Pt), Pt = setTimeout(() => {
            Pt = null, St();
          }, 120);
        }), At.observe(Y));
      }
      function He(Y, st) {
        const B = {}, V = [Y];
        for (B[Y] = !0; V.length; ) {
          const Tt = V.pop();
          for (const Dt of et) {
            const Ut = Dt.source.id, Zt = Dt.target.id;
            let Ee = -1;
            st ? Zt === Tt && (Ee = Ut) : Ut === Tt && (Ee = Zt), Ee >= 0 && !B[Ee] && (B[Ee] = !0, V.push(Ee));
          }
        }
        return B;
      }
      function _n(Y) {
        const st = {};
        for (const B of M) B.level === Y && (st[B.id] = !0);
        return st;
      }
      function Un(Y, st) {
        let B = !0;
        for (; B; ) {
          B = !1;
          for (const V of M) {
            if (!Y[V.id] || V.parent < 0) continue;
            const Tt = M[V.parent];
            if (!(!Tt || Tt.type !== "routing")) {
              Y[Tt.id] || (Y[Tt.id] = !0, B = !0);
              for (const Dt of M)
                if (Dt.parent === Tt.id) {
                  Y[Dt.id] || (Y[Dt.id] = !0, B = !0);
                  const Ut = He(Dt.id, st);
                  for (const Zt in Ut)
                    Y[Zt] || (Y[Zt] = !0, B = !0);
                }
            }
          }
        }
        return Y;
      }
      function Vr(Y, st) {
        let B = !0;
        for (; B; ) {
          B = !1;
          for (const V of M) {
            if (!Y[V.id] || V.parent < 0) continue;
            const Tt = M[V.parent];
            if (!Tt || Tt.type !== "routing") continue;
            const Dt = He(V.id, !0);
            for (const Ut in Dt) {
              const Zt = M[parseInt(Ut)];
              Zt && Zt.type === "buffer" && !st[Ut] && !Y[Ut] && (Y[Ut] = !0, B = !0);
            }
          }
        }
        return Y;
      }
      function Wr(Y, st) {
        let B = !0;
        for (; B; ) {
          B = !1;
          for (const V of M) {
            if (!Y[V.id] || !Wt(V)) continue;
            const Tt = He(V.id, !0);
            for (const Dt in Tt)
              !st[Dt] && !Y[Dt] && (Y[Dt] = !0, B = !0);
          }
        }
        return Y;
      }
      function _i(Y, st) {
        for (const B of M) {
          if (B.type !== "resource" || st && st[B.id]) continue;
          let V = !0, Tt = !1;
          for (const Dt of et)
            if (Dt.type === "load" && Dt.target.id === B.id && (Tt = !0, !Y[Dt.source.id])) {
              V = !1;
              break;
            }
          Tt && V && (Y[B.id] = !0);
        }
        return Y;
      }
      function Gi(Y, st) {
        let B = !0;
        for (; B; ) {
          B = !1;
          for (const V of M) {
            if (Y[V.id] || st && st[V.id] || !Wt(V)) continue;
            let Tt = !1, Dt = !0;
            for (const Ut of et) {
              if (Ut.type !== "flow") continue;
              let Zt = null;
              if (Ut.source.id === V.id && Ut.target.type === "buffer" ? Zt = Ut.target : Ut.target.id === V.id && Ut.source.type === "buffer" && (Zt = Ut.source), !!Zt && (Tt = !0, !Y[Zt.id])) {
                Dt = !1;
                break;
              }
            }
            Tt && Dt && (Y[V.id] = !0, B = !0);
          }
        }
        return Y;
      }
      function Wn(Y, st) {
        for (const B of M) {
          if (B.type !== "buffer" || st[B.id]) continue;
          let V = !1, Tt = !0;
          for (const Dt of et)
            if (Dt.type === "flow" && Dt.target.id === B.id && Wt(Dt.source) && (V = !0, !Y[Dt.source.id])) {
              Tt = !1;
              break;
            }
          V && Tt && (Y[B.id] = !0);
        }
        return Y;
      }
      function Ji() {
        for (const V of M) re[V.id] = !0;
        const Y = {};
        let st = null, B = null;
        for (const V in Se)
          Se[V] && (st === null || parseFloat(V) < st) && (st = parseFloat(V));
        for (const V in Ht)
          Ht[V] && (B === null || parseFloat(V) > B) && (B = parseFloat(V));
        if (st !== null) {
          let V = {};
          const Tt = _n(st);
          for (const Dt in Tt) Y[Dt] = !0;
          for (const Dt in Tt) {
            const Ut = He(parseInt(Dt), !0);
            for (const Zt in Ut)
              Tt[Zt] || (V[Zt] = !0);
          }
          V = Un(V, !0), V = Wn(
            V,
            Y
          ), V = Gi(
            V,
            Y
          ), V = _i(
            V,
            Y
          );
          for (const Dt in V)
            Y[Dt] || (re[Dt] = !1);
        }
        if (B !== null) {
          let V = {};
          const Tt = _n(B), Dt = {};
          for (const Ut in Tt) {
            Y[Ut] = !0;
            const Zt = He(parseInt(Ut), !0);
            for (const Ee in Zt) Dt[Ee] = !0;
          }
          for (const Ut in Tt) {
            const Zt = He(parseInt(Ut), !1);
            for (const Ee in Zt)
              Tt[Ee] || (V[Ee] = !0);
          }
          V = Un(
            V,
            !1
          ), V = Wr(
            V,
            Dt
          ), V = Vr(
            V,
            Dt
          ), V = Wn(
            V,
            Y
          ), V = Gi(
            V,
            Y
          ), V = _i(
            V,
            Y
          );
          for (const Ut in V)
            Y[Ut] || (re[Ut] = !1);
        }
        F && F.style("display", (V) => re[V.id] ? null : "none"), Z && Z.style(
          "display",
          (V) => re[V.source.id] && re[V.target.id] ? null : "none"
        ), dt && (dt.style("display", (V) => {
          for (const Tt in Se)
            if (Se[Tt] && V.level > parseFloat(Tt))
              return "none";
          for (const Tt in Ht)
            if (Ht[Tt] && V.level < parseFloat(Tt))
              return "none";
          return null;
        }), dt.selectAll("line.level-upstream-vertical").style(
          "display",
          (V) => V.show_upstream && !Se[V.level] ? null : "none"
        ), dt.selectAll("line.level-downstream-vertical").style(
          "display",
          (V) => V.show_downstream && !Ht[V.level] ? null : "none"
        )), vr();
      }
      function Yr(Y, st) {
        const B = st === "upstream" ? Se : Ht;
        if (B[Y]) delete B[Y];
        else {
          for (const V in B) B[V] && delete B[V];
          B[Y] = !0;
        }
        Ji();
      }
      function Yn(Y, st) {
        L.event.stopPropagation(), Yr(Y.level, st);
      }
      function yi(Y) {
        if (Y.parent >= 0 && Y.suboperindex >= 0) {
          const st = M[Y.parent], B = st && st.halfW ? 2 * st.halfW : 105, V = st && st.numsuboperations > 0 ? st.numsuboperations : 1, Tt = 8, Dt = 4, Ut = (B - 2 * Tt) / V;
          Y._subopW = Ut - 2 * Dt;
        }
        return "translate(" + Y.x + " " + Y.y + ")";
      }
      function xs(Y) {
        const st = 2 * Y.alpha / 10;
        F.attr("transform", (B) => {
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
          ].includes(B.type))
            if (B.parent >= 0)
              if (B.suboperindex < 0)
                B.x = M[B.parent].x, B.y = M[B.parent].y + (B.suboperindex + M[B.parent].numsuboperations + 1) * 30 - 5;
              else {
                const V = M[B.parent], Tt = V && V.halfW ? 2 * V.halfW : 105, Dt = Tt / 2, Ut = 8;
                B.y = M[B.parent].y, B.x = M[B.parent].x - Dt + Ut + (B.suboperindex - 0.5) * (Tt - 2 * Ut) / M[B.parent].numsuboperations;
              }
            else
              B.x = G * (0.5 + nt - B.level), B.type !== "buffer" && (B.y += (1e3 - B.y) * st);
          else B.parent < 0 && (B.type !== "resource" && (B.x = G * (0.5 + nt - B.level)), B.y += (1e3 - B.y) * st);
          return yi(B);
        }), Ct();
      }
      function Ct() {
        Z && Z.attr("d", function(Y) {
          const st = Y.source, B = Y.target, V = (st.x + B.x) / 2;
          return `M${st.x},${st.y} C${V},${st.y} ${V},${B.y} ${B.x},${B.y}`;
        });
      }
      function vr() {
        if (!dt) return;
        let Y = 1 / 0;
        for (const B of M) {
          let V = B.y;
          B.type === "resource" ? V = B.y - (B.halfH || 14) : (B.type === "routing" || B.type === "alternate" || B.type === "split") && B.numsuboperations && (V = B.type === "routing" ? B.y - 40 : B.y - 13), V < Y && (Y = V);
        }
        isFinite(Y) || (Y = 60);
        const st = Y - 40;
        dt.attr(
          "transform",
          (B) => "translate(" + B.x + " " + st + ")"
        );
      }
      function qt(Y) {
        const st = L, B = jt();
        if (!st || !B) return;
        M = [], et = [], ot = {}, W = {}, it = {}, I = {}, D = 0, nt = 0;
        for (const _t in Se) delete Se[_t];
        for (const _t in Ht) delete Ht[_t];
        const V = Y && Y.rows || [];
        let Tt = -1;
        const Dt = {};
        for (const _t of V) {
          const te = _t.operation || _t.item || _t.id;
          if (!te || te in ot && _t.type !== "purchase") continue;
          const ve = parseInt(_t.realdepth) || 0;
          I[ve] = !0, ve < D && (D = ve), ve > nt && (nt = ve);
          let Bn = -1;
          _t.parentoper != null && _t.parentoper in ot && (Bn = ot[_t.parentoper]);
          let rn = "operation";
          (_t.alternate === "true" || _t.alternate === !0) && (rn = "operation_alternate"), ["alternate", "routing", "split"].includes(_t.type) ? rn = _t.type : _t.type === "purchase" ? rn = "itemsupplier" : _t.type === "distribution" && (rn = _t.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
          const dn = _t.numsuboperations != null ? Math.abs(parseInt(_t.numsuboperations)) : 0;
          let Ie = -1;
          if (rn === "itemsupplier" && Array.isArray(_t.buffers)) {
            const he = _t.buffers.map((le) => le[0]).sort().join("|");
            he && he in Dt && (Ie = Dt[he]);
          }
          if (Ie < 0)
            Tt += 1, Ie = M.push({
              id: Tt,
              level: ve,
              name: te,
              operationNames: [te],
              item: _t.item || te,
              tooltip: _t.type === "purchase" ? [
                te.replace(" from ", ` from:
`) + " (" + (_t.priority || 1) + ")"
              ] : [te],
              weight: 1,
              type: rn,
              parent: Bn,
              suboperindex: _t.suboperation != null ? parseInt(_t.suboperation) : 0,
              numsuboperations: dn,
              halfW: 52,
              halfH: 13,
              y: 1e3 + Tt,
              charge: Bn > -1 ? 0 : -200
            }) - 1;
          else if (rn === "itemsupplier") {
            const he = te.split(" from "), le = (he.length > 1 ? he[1] : te) + " (" + (_t.priority || 1) + ")", xn = M[Ie];
            xn.tooltip.indexOf(le) < 0 && xn.tooltip.push(le), xn.operationNames.indexOf(te) < 0 && xn.operationNames.push(te);
          }
          if (ot[te] = M[Ie].id, Array.isArray(_t.blockedby))
            for (const he of _t.blockedby)
              he && he[0] in ot && et.push({
                source: M[ot[he[0]]],
                target: M[Ie],
                type: "depends"
              });
          if (Array.isArray(_t.blocking))
            for (const he of _t.blocking)
              he && he[0] in ot && et.push({
                source: M[Ie],
                target: M[ot[he[0]]],
                type: "depends"
              });
          if (Array.isArray(_t.resources))
            for (const he of _t.resources) {
              const le = he && he[0];
              le && (le in W || (Tt += 1, W[le] = M.push({
                id: Tt,
                level: ve,
                name: le,
                weight: 1,
                type: "resource",
                parent: -1,
                suboperindex: 0,
                numsuboperations: 0,
                halfW: 34,
                halfH: 14,
                y: 900 + Tt,
                charge: -200
              }) - 1), et.push({
                source: M[Ie],
                target: M[W[le]],
                type: "load"
              }));
            }
          if (Array.isArray(_t.buffers))
            for (const he of _t.buffers) {
              const le = he && he[0];
              if (!le) continue;
              const xn = he[1] > 0, vi = he[2] === "infinite", Kn = xn ? ve - 0.5 : ve + 0.5;
              if (Kn < D && (D = Kn), Kn > nt && (nt = Kn), le in it) {
                const Kr = M[it[le]];
                Kr.level < Kn && (Kr.level = Kn), vi && (Kr.infinite = !0), xn ? et.push({
                  source: M[Ie],
                  target: M[it[le]],
                  type: "flow"
                }) : et.push({
                  source: M[it[le]],
                  target: M[Ie],
                  type: "flow"
                });
              } else
                Tt += 1, it[le] = M.push({
                  id: Tt,
                  level: Kn,
                  name: le,
                  weight: 1,
                  type: "buffer",
                  infinite: vi,
                  parent: -1,
                  suboperindex: 0,
                  numsuboperations: 0,
                  halfW: 30,
                  halfH: 10,
                  y: 1050,
                  charge: -200
                }) - 1, xn ? et.push({
                  source: M[Ie],
                  target: M[it[le]],
                  type: "flow"
                }) : et.push({
                  source: M[it[le]],
                  target: M[Ie],
                  type: "flow"
                });
            }
        }
        if (!M.length) return;
        let Ut = !0, Zt = 50;
        for (; Ut && Zt-- > 0; ) {
          Ut = !1;
          for (const _t of et) {
            if (_t.type !== "flow" && _t.type !== "depends") continue;
            const te = _t.source, ve = _t.target;
            if (_t.type === "depends" && te.parent >= 0 && te.parent === ve.parent)
              continue;
            let Bn = te.level;
            te.parent >= 0 && M[te.parent] && (Bn = Math.max(Bn, M[te.parent].level));
            let rn = ve.level;
            if (ve.parent >= 0 && M[ve.parent] && (rn = Math.max(rn, M[ve.parent].level)), Bn > rn) continue;
            const dn = te.type === "buffer" || ve.type === "buffer" ? 0.5 : 1, Ie = rn + dn;
            let he = te;
            te.parent >= 0 && M[te.parent] && (he = M[te.parent]), he.level < Ie && (he.level = Ie, Ie > nt && (nt = Ie), Ut = !0);
          }
        }
        const Ee = {};
        for (const _t of M) Ee[_t.level] = !0;
        const ze = Object.keys(Ee).map(parseFloat).sort((_t, te) => _t - te), en = {};
        for (let _t = 0; _t < ze.length; _t++)
          en[ze[_t]] = _t * 0.5;
        for (const _t of M) _t.level = en[_t.level];
        const de = {};
        for (const _t in I) {
          const te = parseFloat(_t);
          en[te] !== void 0 && (de[en[te]] = !0);
        }
        I = de, D = ze.length > 0 ? 0 : D, nt = ze.length > 0 ? (ze.length - 1) * 0.5 : nt, B.innerHTML = "", ge();
        const Ue = Rn(), nn = Ue ? Ue.width : B.clientWidth || 800, wr = 2e3;
        G = nn / (nt - D + 1), G < 500 && (G = 500);
        for (const _t of M) _t.x = G * (0.5 + nt - _t.level);
        ct = st.layout.force().charge((_t) => _t.charge || -200).linkDistance(70).size([nn, wr]).nodes(M).links(et).start(), J = st.select(B).append("svg").attr("width", nn).attr("height", wr).attr("preserveAspectRatio", "xMinYMin meet"), at = J.append("g");
        const Er = J.append("defs"), Sr = (_t, te) => {
          Er.append("marker").attr("id", _t).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", te);
        };
        Sr("path-arrow", "#475569"), Sr("path-arrow-load", "#94a3b8"), Z = at.selectAll("path.graphlink").data(et).enter().append("path").attr("class", (_t) => "graphlink " + _t.type).attr("fill", "none").attr(
          "stroke",
          (_t) => _t.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
        ).attr("stroke-width", (_t) => _t.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (_t) => _t.type === "load" ? "5,4" : null).attr(
          "marker-end",
          (_t) => _t.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
        ), F = at.selectAll("g.path-node").data(M).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(_t) {
          st.event && st.event.defaultPrevented || (window.location.href = `${S}/detail/input/${Jt(_t)}/${window.admin_escape(_t.name)}/`);
        }).on("mouseover", function(_t) {
          ie(_t);
        }).on("mousemove", function() {
          Xe();
        }).on("mouseout", function() {
          const _t = L.event;
          _t && _t.relatedTarget && this.contains(_t.relatedTarget) || $e();
        }).call(ct.drag), F.filter((_t) => _t.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (_t) => ae(_t.type)), F.filter((_t) => _t.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (_t) => ae(_t.type)), F.filter((_t) => _t.type !== "resource" && _t.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (_t) => ae(_t.type)), F.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text(
          (_t) => _t.name && _t.name.length > 16 ? _t.name.slice(0, 15) + "…" : _t.name
        ), ct.on("tick", xs), fn(), It = st.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
          Mt = {
            translate: [st.event.translate[0], st.event.translate[1]],
            scale: st.event.scale
          };
          const _t = "translate(" + Mt.translate + ") scale(" + Mt.scale + ")";
          at.attr("transform", _t), lt && lt.attr("transform", _t);
        }), J.call(It).on("dblclick.zoom", null), Ji(), ee(), ue(), ht();
      }
      function fn(Y) {
        const st = [];
        for (const V in I) st.push(parseFloat(V));
        st.sort((V, Tt) => V - Tt);
        const B = [];
        for (let V = 0; V < st.length; V++)
          B.push({
            level: st[V],
            x: G * (0.5 + nt - st[V]),
            y: 900,
            show_upstream: V < st.length - 1,
            show_downstream: V > 0
          });
        lt = J.append("svg:g"), dt = lt.selectAll("g.level-control").data(B).enter().append("svg:g").attr("class", "level-control").attr("transform", (V) => "translate(" + V.x + " " + V.y + ")"), dt.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (V) => V.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (V) => Yn(V, "upstream")).append("svg:title").text(T("Collapse/expand upstream")), dt.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-upstream-horizontal"
        ).attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (V) => V.show_upstream ? null : "none").on("click", (V) => Yn(V, "upstream")), dt.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-upstream-vertical"
        ).attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (V) => V.show_upstream ? null : "none").on("click", (V) => Yn(V, "upstream")), dt.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (V) => V.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (V) => Yn(V, "downstream")).append("svg:title").text(T("Collapse/expand downstream")), dt.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-downstream-horizontal"
        ).attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (V) => V.show_downstream ? null : "none").on("click", (V) => Yn(V, "downstream")), dt.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-downstream-vertical"
        ).attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (V) => V.show_downstream ? null : "none").on("click", (V) => Yn(V, "downstream")), vr();
      }
      return {
        id: "path",
        globals: { reslistfmt: Kt },
        mount(Y, st) {
          if (Y && (Xt = Y), st)
            try {
              qt(st);
            } catch (B) {
              console.error("Failed to draw the supply path graph", B);
            }
        },
        update(Y) {
          if (Y)
            try {
              qt(Y);
            } catch (st) {
              console.error("Failed to draw the supply path graph", st);
            }
        },
        resize: St,
        destroy(Y = null) {
          if (ne(), ke(), Lt && (clearTimeout(Lt), Lt = null), Qt = null, $e(), $(), ct && ct.stop(), J)
            try {
              J.remove();
            } catch {
            }
          try {
            ch(Y || Xt);
          } catch {
          }
          F = null, Z = null, dt = null, lt = null, J = null, at = null, Mt = { translate: [0, 0], scale: 1 }, (!Y || Y === Xt) && (Xt = null);
        }
      };
    }
    bs(Gf, n);
    const { meta: s, loading: u, error: f, isNotFound: p, reload: b, origin: _, search: w } = mg(["path"]);
    return (S, T) => (gt(), wt("div", null, [
      U(u) ? (gt(), wt("div", zw, [...T[1] || (T[1] = [
        z("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : U(p) ? (gt(), Dn(U(gg), { key: 1 })) : U(f) ? (gt(), wt("div", Uw, [
        Ce(vt(U(hi)("Failed to load this report.")) + " ", 1),
        z("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: T[0] || (T[0] = ll((...L) => U(b) && U(b)(...L), ["prevent"]))
        }, vt(U(hi)("Retry")), 1)
      ])) : U(s) ? (gt(), Dn(Iw, {
        key: 3,
        meta: U(s),
        origin: U(_),
        search: U(w)
      }, null, 8, ["meta", "origin", "search"])) : Gt("", !0)
    ]));
  }
}, jw = {
  __name: "ProblemReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(r) {
    function n({ prefix: s = "" } = {}) {
      function u(f, p, b) {
        let _;
        if (b.entity === "material") _ = "input/buffer";
        else if (b.entity === "capacity") _ = "input/resource";
        else if (b.entity === "forecast") {
          const w = b.owner.substring(0, b.owner.lastIndexOf(" - "));
          return zc(f) + '<a href="' + s + "/detail/forecast/forecast/" + $c(w) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
        } else b.entity === "demand" ? _ = "input/demand" : _ = "input/operation";
        return zc(f) + '<a href="' + s + "/detail/" + _ + "/" + $c(f) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
      }
      return { globals: { probfmt: u } };
    }
    return bs(bg, n), (s, u) => (gt(), Dn(U(ul), {
      title: r.title,
      "post-title": r.postTitle,
      "help-url": r.helpUrl
    }, {
      save_undo_buttons: un((f) => [
        tn(s.$slots, "save_undo_buttons", mn(gn(f)))
      ]),
      toolicons: un((f) => [
        tn(s.$slots, "toolicons", mn(gn(f)))
      ]),
      "toolicons-extra": un((f) => [
        tn(s.$slots, "toolicons-extra", mn(gn(f)))
      ]),
      after_table: un((f) => [
        tn(s.$slots, "after_table", mn(gn(f)))
      ]),
      "empty-message": un((f) => [
        tn(s.$slots, "empty-message", mn(gn(f)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, qw = {
  key: 0,
  class: "text-center mt-5"
}, Hw = {
  key: 1,
  class: "alert alert-warning m-3",
  role: "alert"
}, Vw = "freppledb.forecast.planning", Ww = "/static/forecast/spa/main.js", Yw = "/static/forecast/editor.css", Wf = {
  __name: "ForecastEditorView",
  setup(r) {
    const n = xg(), s = _g(), u = Be(null), f = Be(!1), p = Be(null);
    let b = !1;
    function _(L) {
      return new Promise((M, et) => {
        if (document.querySelector(
          `script[data-forecast-editor="${L}"]`
        )) {
          M();
          return;
        }
        const W = document.createElement("script");
        W.type = "module", W.src = L, W.dataset.forecastEditor = L, W.onload = () => M(), W.onerror = () => et(new Error(`failed to load ${L}`)), document.head.appendChild(W);
      });
    }
    function w(L) {
      if (document.querySelector(`link[data-forecast-editor="${L}"]`)) return;
      const M = document.createElement("link");
      M.rel = "stylesheet", M.href = L, M.dataset.forecastEditor = L, document.head.appendChild(M);
    }
    function S(L, M) {
      window.measures = L.measures || {}, window.bucketsperyear = L.bucketsperyear || [], window.currentbucket = L.currentbucket || "", window.currentdate = L.currentdate || "", window.language = s.language, window.service_token = L.token || "", window.service_url = L.proxied ? `/svc/${s.database}/` : `${location.protocol}//${L.port}/`, Eg({ preferences: M, favorites: M.favorites || {} });
    }
    async function T() {
      f.value = !0, p.value = null;
      try {
        w(Yw);
        const [L, M] = await Promise.all([
          vg(`${n.path}?format=json`, s),
          wg(s, Vw),
          _(Ww)
        ]);
        S(L, M), L.title && s.pushCrumb(L.title, n.fullPath), await Fc("forecast:mount-request", "forecast:mounted", {
          target: u.value
        }), b = !0;
      } catch (L) {
        p.value = L, b = !1;
      } finally {
        f.value = !1;
      }
    }
    return Hi(T), al(() => {
      b && (b = !1, Fc("forecast:unmount-request", "forecast:unmounted", {}, 2e3).catch(
        () => {
        }
      ));
    }), (L, M) => (gt(), wt(Le, null, [
      tr(U(yg), {
        title: U(hi)("Forecast editor"),
        "help-url": "user-interface/plan-analysis/forecast-editor.html"
      }, null, 8, ["title"]),
      z("div", null, [
        f.value ? (gt(), wt("div", qw, [...M[0] || (M[0] = [
          z("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : p.value ? (gt(), wt("div", Hw, [
          Ce(vt(U(hi)("The forecast editor could not be loaded.")) + " ", 1),
          z("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: ll(T, ["prevent"])
          }, vt(U(hi)("Retry")), 1)
        ])) : Gt("", !0),
        En(z("div", {
          ref_key: "host",
          ref: u
        }, null, 512), [
          [Xf, !p.value]
        ])
      ])
    ], 64));
  }
}, Dr = (r) => r && r.charAt(0).toUpperCase() + r.slice(1), Qo = (r, n) => window.grid.formatNumber(r, n), An = (r) => window.admin_escape(r);
function Kw(r = "table") {
  return { mountRoot: null, currentMode: r || "table" };
}
function Xw(r, n, s, u) {
  r.mountRoot = n || null, s && u(s, n);
}
function Gw(r, n, s) {
  n && s(n, r.mountRoot);
}
function Jw(r, n) {
  try {
    ch(n || r.mountRoot);
  } catch {
  }
  r.mountRoot = null;
}
function Qw(r, n) {
  r.currentMode = n || "table";
}
const Zw = {
  __name: "ForecastPivotView",
  setup(r) {
    function n({
      prefix: s = "",
      t: u = (S) => S,
      store: f = null,
      extra: p = {},
      mode: b = "table",
      d3: _ = null,
      graph: w = null
    } = {}) {
      let S = [];
      const T = Kw(b);
      let L = [], M = [], et = ["", ""];
      const ot = p && p.proxied ? `/svc/${f && f.database || "default"}/` : `${location.protocol}//${p.port}/`, W = p.token || "";
      function it(lt, Mt, At) {
        L = lt || [], M = Mt || [], S = At || [];
        try {
          et = p.currency ? JSON.parse(p.currency) : ["", ""];
        } catch {
          et = ["", ""];
        }
        window.currency = et;
      }
      function I() {
        const lt = window.jQuery, Mt = window.event;
        if (!Mt || !Mt.target) return;
        const At = lt(Mt.target).offset().left, Pt = lt("#grid_frozen").offset().left + lt("#grid_frozen").width(), Lt = lt("#gbox_grid").offset().left + lt("#gbox_grid").width();
        if (At < Pt || At + lt(Mt.target).width() > Lt) {
          const Qt = lt(".ui-jqgrid-bdiv");
          Qt.scrollLeft(Qt.scrollLeft() + At - Pt - 3);
        }
      }
      function D() {
        const lt = window.jQuery, Mt = [];
        return lt(".dirty-cell").each(function() {
          const At = window.jQuery.jgrid.getCellIndex(lt(this).closest("td,th")), Pt = lt(this).closest("tr").attr("id"), Lt = lt("#grid").jqGrid("getRowData", Pt), Qt = lt("#grid").jqGrid("getGridParam", "colModel")[At], we = lt(this).attr("data-measure"), Se = lt(this).attr("tabindex");
          Mt.push({
            id: Pt,
            item: Lt.item,
            location: Lt.location,
            customer: Lt.customer,
            startdate: Qt.startdate,
            enddate: Qt.enddate,
            [we]: lt(this).val() ? lt(this).val() : L[M[Se]].defaultvalue
          });
        }), Mt;
      }
      function nt(lt) {
        const Mt = window.jQuery;
        Mt(lt.target).addClass("dirty-cell"), window.upload.select();
      }
      function G(lt, Mt) {
        const At = window.jQuery;
        At.ajax({
          url: ot + "forecast/detail/",
          data: JSON.stringify(lt),
          type: "POST",
          headers: { Authorization: "Bearer " + W },
          contentType: "application/json",
          success: function() {
            window.upload.undo(), At("#save i").addClass("hidden"), At(".ng-dirty").removeClass("ng-dirty"), typeof Mt < "u" && Mt();
          },
          error: window.ajaxerror
        });
      }
      function J(lt, Mt, At) {
        let Pt = "";
        for (const Lt in M) {
          const Qt = L[M[Lt]];
          if (lt[0] == 1 && Qt.mode_past == "edit" || lt[1] == 1 && Qt.mode_future == "edit")
            Pt += '<input type="number" class="w-100 smallpadding" data-measure="' + Qt.key + '" value="' + (lt[M[Lt]] === null ? "" : lt[M[Lt]]) + '" tabindex="' + Lt + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
          else if (lt[0] == 1 && Qt.mode_past == "view" || lt[1] == 1 && Qt.mode_future == "view") {
            const we = Qt.key.includes("backlog") && lt[M[Lt]] !== null && lt[M[Lt]] > 0;
            switch (we && (Pt += "<span class='red'>"), Qt.formatter == "currency" ? Pt += et[0] + Qo(lt[M[Lt]], 2) + et[1] : Pt += Qo(lt[M[Lt]]), we && (Pt += "</span>"), Qt.key) {
              case "orderstotal":
              case "orderstotalvalue":
                lt[M[Lt]] != 0 && (Pt += `<a href="${s}/forecast/demand/?noautofilter&item__name__ico=` + An(At.item) + "&location__name__ico=" + An(At.location) + "&customer__name__ico=" + An(At.customer) + "&o=5a&due__gte=" + Mt.colModel.startdate + "&due__lt=" + Mt.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), lt[2] && (Pt += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + u("Demand outlier") + '"></span>');
                break;
              case "ordersopen":
              case "ordersopenvalue":
                lt[M[Lt]] != 0 && (Pt += `<a href="${s}/forecast/demand/?noautofilter&item__name__ico=` + An(At.item) + "&location__name__ico=" + An(At.location) + "&customer__name__ico=" + An(At.customer) + "&o=5a&due__gte=" + Mt.colModel.startdate + "&due__lt=" + Mt.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
              case "ordersplanned":
              case "ordersplannedvalue":
                lt[1] === 1 && lt[M[Lt]] != 0 && (Pt += `<a href="${s}/data/input/deliveryorder/?noautofilter&item=` + An(At.item) + "&location=" + An(At.location) + "&cust=" + An(At.customer) + "&o=5a&enddate__gte=" + Mt.colModel.startdate + "&enddate__lt=" + Mt.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
              case "forecastplanned":
              case "forecastplannedvalue":
                lt[1] === 1 && lt[M[Lt]] != 0 && At.hasForecastRecord == "True" && (Pt += `<a href="${s}/demandpegging/forecast/` + An(At.forecast) + "/?noautofilter&startdate=" + Mt.colModel.startdate + "&enddate=" + Mt.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
            }
            Qt.editable && (Pt += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), Pt += "<br>";
          } else
            Qt.editable ? Pt += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : Pt += '<span class="invisible">-</span><br>';
        }
        return Pt;
      }
      function at(lt, Mt = null) {
        Mt && (T.mountRoot = Mt);
        const At = Mt || T.mountRoot, Pt = _;
        if (!Pt) return;
        const Lt = w, Qt = window.jQuery;
        Qt("#curerror").html("");
        const we = Pw(At), Se = !!we, Ht = Se ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, re = Se ? Dw(we, "#graph", "#graph") : { width: Fw(At, "#grid_graph"), height: 80 }, Xt = re.width - Ht.left - Ht.right, ge = re.height - Ht.top - Ht.bottom, jt = {};
        for (const Fe of M) jt[L[Fe].key] = 0;
        const Wt = [];
        let ae = 0;
        for (const Fe in S)
          Wt.push(S[Fe].name), ae = Math.max(S[Fe].name.length, ae);
        const Kt = Pt.scale.ordinal().domain(Wt).rangeRoundBands([0, Xt], 0), Jt = Kt.rangeBand();
        T.currentMode === "graph" && Lt && Lt.header && Lt.header(Ht.left, Kt);
        const Vt = Pt.scale.linear().rangeRound([ge, 0]);
        $w({ hostEl: At, singleEl: we, single: Se }).forEach((Fe, $t) => {
          Qt(Fe).html("");
          const be = Pt.select(Fe).append("svg").attr("class", "graphcell").attr("width", Xt + Ht.left + Ht.right).attr("height", ge + Ht.top + Ht.bottom).append("g").attr("transform", "translate(" + Ht.left + "," + Ht.top + ")");
          let ie = 0;
          const Xe = 0, $e = [];
          for (const rt in S) {
            const kt = lt.rows[$t][S[rt].name], zt = {
              forecast: lt.rows[$t].forecast,
              bucket: rt
            };
            for (const ee in L) zt[L[ee].key] = kt[ee];
            $e.push(zt), zt.forecastoverride > ie && ("forecastoverride" in jt || "forecastoverridevalue" in jt) && (ie = zt.forecastoverride), zt.forecasttotal > ie && ("forecasttotal" in jt || "forecasttotalvalue" in jt) && (ie = zt.forecasttotal), zt.orderstotal > ie && ("orderstotal" in jt || "orderstotalvalue" in jt) && (ie = zt.orderstotal), zt.ordersplanned + zt.forecastplanned > ie && ("ordersplanned" in jt || "ordersplannedvalue" in jt) && ("forecastplanned" in jt || "forecastplannedvalue" in jt) ? ie = zt.ordersplanned + zt.forecastplanned : zt.ordersplanned > ie && ("ordersplanned" in jt || "ordersplannedvalue" in jt) ? ie = zt.ordersplanned : zt.forecastplanned > ie && ("forecastplanned" in jt || "forecastplannedvalue" in jt) && (ie = zt.forecastplanned), zt.backlog > ie && ("backlog" in jt || "backlogvalue" in jt) && (ie = zt.backlog);
          }
          Vt.domain([Xe, ie]);
          const Oe = Vt(0);
          be.selectAll("g").data($e).enter().append("g").attr(
            "transform",
            (rt) => "translate(" + Kt(S[rt.bucket].name) + ",0)"
          ).each(function(rt) {
            const kt = Pt.select(this);
            rt.ordersopen > 0 && ("ordersopen" in jt || "ordersopenvalue" in jt) && kt.append("rect").attr("width", Jt / 2).attr("height", Oe - Vt(rt.ordersopen)).attr("x", Jt / 2).attr("y", Vt(rt.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), rt.ordersplanned > 0 && ("ordersplanned" in jt || "ordersplannedvalue" in jt) && kt.append("rect").attr("width", Jt / 2).attr("y", Vt(rt.ordersplanned)).attr("height", Oe - Vt(rt.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), rt.forecastplanned > 0 && ("forecastplanned" in jt || "forecastplannedvalue" in jt) && kt.append("rect").attr("width", Jt / 2).attr("y", Vt(rt.forecastplanned + rt.ordersplanned)).attr(
              "height",
              Vt(rt.ordersplanned) - Vt(rt.forecastplanned + rt.ordersplanned)
            ).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), kt.append("rect").attr("height", ge).attr("width", Jt).attr("fill-opacity", 0).on("click", function() {
              Pt.event.defaultPrevented || rt.orderstotal === 0 || (Pt.select("#tooltip").style("display", "none"), window.location = `${s}/forecast/demand/?noautofilter&item__name__ico=` + An(lt.rows[$t].item) + "&location__name__ico=" + An(lt.rows[$t].location) + "&customer__name__ico=" + An(lt.rows[$t].customer) + "&o=5a&due__gte=" + S[rt.bucket].startdate + "&o=5a&due__lt=" + S[rt.bucket].enddate, Pt.event.stopPropagation());
            }).on("mouseenter", function() {
              let zt = '<div style="text-align:center; font-weight:bold">' + S[rt.bucket].name + "</div><table>";
              for (const ee of M) {
                const ne = L[ee];
                (rt.future == 1 && ne.mode_future != "hide" || rt.past == 1 && ne.mode_past != "hide") && (ne.formatter == "currency" ? zt += "<tr><td>" + ne.name + '</td><td style="text-align:right">' + et[0] + Qo(rt[ne.key], 2) + et[1] + "</td></tr>" : zt += "<tr><td>" + ne.name + '</td><td style="text-align:right">' + Qo(rt[ne.key]) + "</td></tr>");
              }
              zt += "</table>", Lt && Lt.showTooltip(zt);
            }).on("mouseleave", () => Lt && Lt.hideTooltip()).on("mousemove", () => Lt && Lt.moveTooltip());
          });
          const P = (rt, kt, zt) => {
            const ee = Pt.svg.line().x((ne) => Kt(S[ne.bucket].name) + Jt / 2).y((ne) => Vt(kt(ne)));
            be.append("svg:path").attr("class", "graphline").attr("stroke", zt).attr("d", ee($e));
          };
          ("orderstotal" in jt || "orderstotalvalue" in jt) && P(
            "orderstotal",
            (rt) => rt.orderstotal,
            "var(--frepple-color-orders-total, #8BBA00)"
          ), ("forecasttotal" in jt || "forecasttotalvalue" in jt || "forecastoverride" in jt || "forecastoverridevalue" in jt) && (P(
            "forecasttotal",
            (rt) => rt.future == 1 ? rt.forecasttotal : 0,
            "var(--frepple-color-forecast, #FF0000)"
          ), P(
            "forecasttotal",
            (rt) => rt.future != 1 ? rt.forecasttotal : 0,
            "var(--frepple-color-forecast-past, #FF7B00)"
          )), ("backlog" in jt || "backlogvalue" in jt) && P("backlog", (rt) => rt.backlog, "#090808");
          const $ = Pt.svg.axis().scale(Vt).orient("left").tickFormat(Pt.format("s"));
          if (!Se && Lt && Lt.miniAxis)
            be.append("g").attr("class", "miniaxis").call(Lt.miniAxis.bind($));
          else {
            be.append("g").attr("class", "y axis").call($);
            const rt = Math.ceil(S.length / Xt * ae * 10) || 1, kt = [];
            for (const fe in S)
              fe % rt === 0 && kt.push(S[fe].name);
            const zt = Pt.svg.axis().scale(Kt).tickValues(kt).orient("bottom");
            be.append("g").attr("class", "x axis").attr("transform", "translate(0," + ge + ")").call(zt);
            const ee = be.append("g"), ne = [
              [
                Dr(u("open orders")),
                "var(--frepple-color-orders-open, #2B95EC)",
                "ordersopen"
              ],
              [
                Dr(u("total orders")),
                "var(--frepple-color-orders-total, #8BBA00)",
                "orderstotal"
              ],
              [
                Dr(u("forecast total")),
                "var(--frepple-color-forecast, #FF0000)",
                "forecasttotal"
              ],
              [
                Dr(u("planned orders")),
                "var(--frepple-color-orders-planned, #7B5E08)",
                "ordersplanned"
              ],
              [
                Dr(u("planned net forecast")),
                "var(--frepple-color-forecast-planned, #F6BD0F)",
                "forecastplanned"
              ],
              [
                Dr(u("past forecast")),
                "var(--frepple-color-forecast-past, #FF7B00)",
                "forecasttotal"
              ],
              [
                Dr(u("backlog")),
                "var(--frepple-color-backlog, #090808)",
                "backlog"
              ]
            ];
            let Rn = 0;
            for (const fe of ne)
              !(fe[2] in jt) && !(fe[2] + "value" in jt) || (ee.append("rect").attr("x", Xt + 82).attr("width", 18).attr("height", 18).style("fill", fe[1]).attr("transform", "translate(0," + (Rn * 20 + 10) + ")"), ee.append("text").attr("x", Xt + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(fe[0]).attr("transform", "translate(0," + (Rn * 20 + 10) + ")"), Rn += 1);
          }
        });
      }
      function F(lt, Mt) {
        Xw(T, lt, Mt, at);
      }
      function Z(lt) {
        Gw(T, lt, at);
      }
      function dt(lt) {
        Jw(T, lt);
      }
      function ct(lt) {
        Qw(T, lt);
      }
      function It() {
        if (typeof window > "u" || !window.jQuery) return null;
        const lt = window.jQuery(window).height();
        return {
          width: window.jQuery(window).width() - 55,
          height: lt > 800 || lt < 580 ? 280 : lt - 520
        };
      }
      return {
        init: it,
        setMode: ct,
        crosses: J,
        mount: F,
        update: Z,
        destroy: dt,
        singleSize: It,
        installGlobals() {
          window.assureVisible = I, window.getDirtyData = D, window.onChange = nt, window.saveData = G;
        }
      };
    }
    return bs(Sg, n), (s, u) => (gt(), Dn(U(kg), { "help-url": "user-interface/plan-analysis/forecast-report.html" }, {
      toolicons: un((f) => [
        tn(s.$slots, "toolicons", mn(gn(f)))
      ]),
      "toolicons-extra": un((f) => [
        tn(s.$slots, "toolicons-extra", mn(gn(f)))
      ]),
      _: 3
    }));
  }
};
function t2({ prefix: r = "", t: n = (s) => s } = {}) {
  function s(_) {
    let w = parseInt(_.color);
    if (_.inventory_item || _.leadtime) {
      if (!isNaN(w))
        return w >= 100 && w < 999999 ? "#008000" : w === 0 ? "#f00" : w === 999999 ? "white" : (w = Math.round(w / 100 * 255), "rgb(255," + w + ",0)");
    } else {
      const S = Math.round(parseInt(_.delay) / 8640) / 10;
      if (parseInt(_.criticality) === 999) return "#f00";
      if (S < 0 || S === 0) return "#008000";
      if (S > 0)
        return w > 100 || w < 0 ? "#f00" : "rgb(255," + Math.round(w / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function u(_) {
    return typeof _ == "string" || _ instanceof String ? _.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : _;
  }
  function f(_, w, S) {
    const T = window.gantt, L = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, M = window.jQuery("#jqgh_grid_operationplans").width() || 1, et = M / 1e4, ot = 1e4 / M * 0.5, W = [], it = (S.operationplans || []).slice().sort((D, nt) => {
      const G = Number(D.start_ts ?? D.startdate ?? D.x ?? 0), J = Number(nt.start_ts ?? nt.startdate ?? nt.x ?? 0);
      if (G !== J) return G - J;
      const at = Number(D.end_ts ?? D.enddate ?? (D.x ?? 0) + (D.w ?? 0)), F = Number(nt.end_ts ?? nt.enddate ?? (nt.x ?? 0) + (nt.w ?? 0));
      if (at !== F) return at - F;
      const Z = Number(D.x) || 0, dt = Number(nt.x) || 0;
      if (Z !== dt) return Z - dt;
      const ct = Number(D.w) || 0, It = Number(nt.w) || 0;
      return ct !== It ? ct - It : String(D.reference || "").localeCompare(String(nt.reference || ""));
    }), I = [];
    for (const D of it) {
      const nt = Number(D.x) || 0, G = Math.max(Number(D.w) || 0, 1), J = nt + G;
      let at = 0;
      for (; at < W.length; ++at)
        if (nt >= W[at] - ot) {
          W[at] = J;
          break;
        }
      at >= W.length && W.push(J);
      const F = L[D.type] || "";
      let dt = `<a href="${F ? `${r}/data/input/${F}/?reference=${encodeURIComponent(String(D.reference || ""))}` : "#"}"><rect class="opplan" x="${nt}" y="${-at * T.rowsize}" fill="${s(D)}" width="${G}" height="${T.rowsize - 3}"`;
      D.status === "proposed" && (dt += ' fill-opacity="0.5"');
      for (const [ct, It] of Object.entries(D))
        It != null && (ct === "w" || ct === "x" || (dt += ` data-${ct}="${u(String(It))}"`));
      dt += "/></a>", I.push(dt);
    }
    return I.push(
      `<line x1="${S.due}" y1="${T.rowsize}" x2="${S.due}" y2="-${W.length * T.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), I.push(
      `<line x1="${S.current}" y1="${T.rowsize}" x2="${S.current}" y2="-${W.length * T.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${T.rowsize * W.length + 3}px"><g class="transformer" transform="scale(${et},1) translate(0, ${(W.length - 1) * T.rowsize + 3})" title="${W.length}">` + I.join(`
`) + "</g></svg>";
  }
  function p(_) {
    if (_ === void 0 || _ === "") return "";
    let w = "";
    for (const S in _)
      w += _[S] + `<a href="${r}/detail/input/resource/` + window.admin_escape(_[S]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return w;
  }
  function b() {
    const _ = this, w = (W) => window.jQuery(_).attr("data-" + W), S = window.gettext || ((W) => W);
    let T = "", L = Math.round(parseFloat(parseInt(w("delay"))) / 8640) / 10;
    L < 0.1 ? L = "" + -L + " days early" : L > 0.1 ? L = "" + L + " days late" : L = "on time", w("description") && (T += S("description") + ": " + w("description") + "<br>"), w("batch") && (T += S("batch") + ": " + w("batch") + "<br>");
    const M = w("type"), et = (W) => window.grid ? window.grid.formatNumber(W) : W, ot = (W) => S(W) + "<br>" + (w("operation") ? w("operation") + "<br>" : "") + S("reference") + ": " + w("reference") + "<br>" + T + S("start") + ": " + w("startdate") + "<br>" + S("end") + ": " + w("enddate") + "<br>" + S("quantity") + ": " + et(parseFloat(w("quantity"))) + "<br>" + (w("required_quantity") != null ? S("required quantity") + ": " + et(parseFloat(w("required_quantity"))) + "<br>" : "") + S("criticality") + ": " + w("criticality") + "<br>" + S("delay") + ": " + L + "<br>" + S("status") + ": " + S(w("status")) + "<br>";
    return M === "MO" ? ot("manufacturing order") : M === "WO" ? ot("work order") : M === "PO" ? ot("purchase order").replace(
      "<br>",
      " " + w("item") + " @ " + w("location") + "<br>" + (w("supplier") ? S("supplier") + ": " + w("supplier") + "<br>" : "")
    ) : M === "DO" ? ot("distribution order").replace(
      "<br>",
      " " + w("item") + " @ " + w("location") + "<br>" + (w("origin") ? S("origin") + ": " + w("origin") + "<br>" : "")
    ) : M === "STCK" ? S("inventory") + "<br>" + w("item") + " @ " + w("location") + "<br>" + S("quantity") + ": " + et(parseFloat(w("quantity"))) + "<br>" : M === "DLVR" ? S("customer delivery") + "<br>" + T + w("item") + " @ " + w("location") + "<br>" + S("demand") + ": " + w("demand") + "<br>" + S("start") + ": " + w("startdate") + "<br>" + S("end") + ": " + w("enddate") + "<br>" + S("quantity") + ": " + et(parseFloat(w("quantity"))) + "<br>" + S("criticality") + ": " + w("criticality") + "<br>" + S("delay") + ": " + L + "<br>" + S("status") + ": " + S(w("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: {
      ganttcell: f,
      reslistfmt: p,
      buildcolor: s,
      escapeAttribute: u,
      buildtooltip: b
    },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(_) {
      if (window.jQuery("#curerror").html(""), _.rows && _.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(n("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: b,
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
const e2 = {
  __name: "ForecastPeggingView",
  setup(r) {
    return bs(Gf, t2), (n, s) => (gt(), Dn(U(ul), {
      "help-url": "user-interface/plan-analysis/demand-gantt-report.html",
      "post-title": U(hi)("plan")
    }, {
      save_undo_buttons: un((u) => [
        tn(n.$slots, "save_undo_buttons", mn(gn(u)))
      ]),
      toolicons: un((u) => [
        tn(n.$slots, "toolicons", mn(gn(u)))
      ]),
      "toolicons-extra": un((u) => [
        tn(n.$slots, "toolicons-extra", mn(gn(u)))
      ]),
      after_table: un((u) => [
        tn(n.$slots, "after_table", mn(gn(u)))
      ]),
      _: 3
    }, 8, ["post-title"]));
  }
}, n2 = {
  __name: "ForecastGridReportView",
  setup(r) {
    return (n, s) => (gt(), Dn(U(ul), null, {
      save_undo_buttons: un((u) => [
        tn(n.$slots, "save_undo_buttons", mn(gn(u)))
      ]),
      toolicons: un((u) => [
        tn(n.$slots, "toolicons", mn(gn(u)))
      ]),
      "toolicons-extra": un((u) => [
        tn(n.$slots, "toolicons-extra", mn(gn(u)))
      ]),
      after_table: un((u) => [
        tn(n.$slots, "after_table", mn(gn(u)))
      ]),
      _: 3
    }));
  }
};
let pi = null, il = null;
function fh(r) {
  const n = r instanceof HTMLElement ? r : document.getElementById("app");
  if (!n) throw new Error('forecast editor host "#app" not found');
  if (pi && il === n) return pi;
  dh();
  const s = fg(Mw);
  return s.use(hs), s.use(hg()), s.directive("tooltip", Ow), s.mount(n), pi = s, il = n, s;
}
function dh() {
  if (pi) {
    try {
      pi.unmount();
    } catch {
    }
    pi = null, il = null;
  }
}
function r2(r) {
  const n = r && r.detail ? r.detail : {}, s = n.requestId;
  let u = !0, f = "";
  try {
    fh(n.target);
  } catch (p) {
    u = !1, f = p && p.message || String(p);
  }
  document.dispatchEvent(
    new CustomEvent("forecast:mounted", { detail: { requestId: s, ok: u, error: f } })
  );
}
function i2(r) {
  const s = (r && r.detail ? r.detail : {}).requestId;
  let u = !0;
  try {
    dh();
  } catch {
    u = !1;
  }
  document.dispatchEvent(
    new CustomEvent("forecast:unmounted", { detail: { requestId: s, ok: u } })
  );
}
document.addEventListener("forecast:mount-request", r2);
document.addEventListener("forecast:unmount-request", i2);
const Yf = () => {
  try {
    fh();
  } catch {
  }
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Yf) : Yf();
const hh = (r) => (n, s, u) => ({
  path: n,
  name: s,
  component: r,
  meta: { app: "forecast", reportKey: u }
}), Kf = hh(Zw), qa = hh(n2), o2 = [
  // The forecast report. ForecastPivotView imports the D3 pivot renderer.
  Kf(
    "/forecast/",
    "forecast-overview",
    "freppledb.forecast.views.OverviewReport"
  ),
  Kf(
    "/forecast/:name(.+)/",
    "forecast-overview-detail",
    "freppledb.forecast.views.OverviewReport"
  ),
  // The forecast editor. These are static routes, so they win over the
  // forecast report route above (exactly like the url patterns of
  // freppledb/forecast/urls.py, where forecast/editor/ comes first).
  {
    path: "/forecast/editor/",
    name: "forecast-editor",
    component: Wf,
    meta: { app: "forecast" }
  },
  {
    path: "/forecast/editor/:item(.+)/",
    name: "forecast-editor-item",
    component: Wf,
    meta: { app: "forecast" }
  },
  // Forecast master data and the demand forecast.
  qa(
    "/data/forecast/forecast/",
    "forecast-list",
    "freppledb.forecast.views.ForecastList"
  ),
  qa(
    "/data/forecast/measure/",
    "forecast-measure-list",
    "freppledb.forecast.views.MeasureList"
  ),
  qa(
    "/forecast/demand/",
    "forecast-demand-list",
    "freppledb.forecast.views.OrderReport"
  ),
  // The forecast constraint report inherits output's constraint rows.
  // Output's ProblemReportView installs the probfmt globals it needs.
  {
    path: "/constraintforecast/:name(.+)/",
    name: "forecast-constraint",
    component: jw,
    meta: {
      app: "forecast",
      reportKey: "freppledb.forecast.views.ConstraintReport"
    }
  },
  // The pegging tree of a forecast.
  {
    path: "/demandpegging/forecast/:name(.+)/",
    name: "forecast-demandpegging",
    component: e2,
    meta: {
      app: "forecast",
      reportKey: "freppledb.forecast.views.PeggingReport"
    }
  },
  // The supply path of a forecast. Owned by the input app, which owns the
  // tree renderer; the forecast app reuses the view for its supply path.
  {
    path: "/supplypath/forecast/:name(.+)/",
    name: "forecast-supplypath",
    component: Bw,
    meta: {
      app: "forecast",
      reportKey: "freppledb.forecast.views.UpstreamForecastPath"
    }
  }
], s2 = "forecast", a2 = 300, O2 = { app: s2, order: a2, routes: o2 };
export {
  s2 as app,
  O2 as default,
  fh as mountWidget,
  a2 as order,
  o2 as routes,
  dh as unmountWidget
};
