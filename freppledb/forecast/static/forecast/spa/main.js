import { toValue as $u, ref as yn, effectScope as h0, computed as Ke, watch as ps, isRef as p0, shallowRef as m0, defineComponent as of, h as hc, getCurrentInstance as g0, getCurrentScope as b0, onScopeDispose as Qh, Fragment as en, inject as y0, onMounted as sl, createVNode as Ri, Text as v0, toRaw as In, resolveDirective as al, openBlock as vt, createElementBlock as St, unref as q, normalizeStyle as Qa, createElementVNode as B, toDisplayString as Et, renderList as nr, normalizeClass as Un, withDirectives as hr, createTextVNode as He, createCommentVNode as ee, onBeforeUnmount as sf, nextTick as Za, onUnmounted as Zh, createBlock as Hr, withModifiers as af, vShow as tp, vModelText as _0, renderSlot as $n, withCtx as Kn, provide as xc, normalizeProps as tr, guardReactiveProps as er, createApp as w0 } from "vue";
import { defineStore as E0, createPinia as S0 } from "pinia";
import { FreppleGrid as x0, TreeCreatorKey as ep, useReportScreen as k0, NotFound as C0, FormatterCreatorKey as M0, GridReportView as lf, useSpaStore as A0, TitleRow as T0, apiGet as R0, preferenceVersionHeaders as P0, applyPreferenceEnvelope as O0, fetchReportPreferences as N0, callWidget as wd, publishPreferences as I0, PivotRendererKey as L0, PivotReportView as D0 } from "@spa";
import { useRoute as F0 } from "vue-router";
/*!
 * Copyright (c) 2007-2026 frepple bv
 * MIT license
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */
const U0 = (e) => e == null, $0 = (e) => e && typeof e == "object", z0 = (e) => U0(e) || Array.isArray(e) && e.length === 0 || $0(e) && Object.keys(e).length === 0 || typeof e == "string" && e.trim().length === 0, Ql = (e) => e === "" || e === null || e === void 0 ? !1 : !isNaN(parseFloat(e)) && isFinite(e), B0 = (e, n) => {
  if (!e) return "";
  const o = new Date(e);
  return moment(o).format(n || window.dateformat);
}, j0 = (e) => {
  if (!e) return "";
  const n = new Date(e);
  return moment(n).format("HH:mm:ss");
};
function cf(e, n = 300) {
  let o;
  return function(...u) {
    const p = () => {
      o = null, e.apply(this, u);
    };
    clearTimeout(o), o = setTimeout(p, n), o || e.apply(this, u);
  };
}
function Ed(e) {
  return e ? String(e).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function pc(e) {
  return String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function q0(e) {
  return e ? {
    showTooltip: function(n, o) {
      let l = e.select("#tooltip");
      l.empty() && (l = e.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), l.html("" + n).style("display", "block"), this.moveTooltip(o);
    },
    hideTooltip: function(n) {
      e.select("#tooltip").style("display", "none");
      const o = n || e.event;
      if (o && typeof o.stopPropagation == "function")
        try {
          o.stopPropagation();
        } catch {
        }
    },
    moveTooltip: function(n) {
      const o = n || e.event || (typeof window < "u" ? window.event : null);
      if (!o) return;
      const l = o.pageX != null ? o.pageX : 0, u = o.pageY != null ? o.pageY : 0, p = l + 5;
      let m = u - 28;
      const b = e.select("#tooltip");
      if (b.empty() || !b.node()) return;
      const v = window.innerWidth - b.node().offsetWidth - 20, E = window.innerHeight - b.node().offsetHeight - 20;
      if (p > v && (m = u + 5), m > E && (m = u - b.node().offsetHeight - 25), b.style("left", p + "px"), b.style("top", m + "px"), typeof o.stopPropagation == "function")
        try {
          o.stopPropagation();
        } catch {
        }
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
function np(e, n) {
  return function() {
    return e.apply(n, arguments);
  };
}
const { toString: H0 } = Object.prototype, { getPrototypeOf: Yi } = Object, { iterator: ll, toStringTag: rp } = Symbol, Gi = (({ hasOwnProperty: e }) => (n, o) => e.call(n, o))(Object.prototype), ip = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), kc = (e, n, o) => e === Object.prototype || !o && n === null, W0 = (e) => {
  if (!Object.isExtensible(e))
    return !1;
  const n = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && n.push(...Object.getOwnPropertySymbols(e)), n.every((o) => {
    if (ip(o))
      return !1;
    const l = Object.getOwnPropertyDescriptor(e, o);
    return !!l && l.configurable && l.writable === !0;
  });
}, uf = (e, n) => {
  let o = e;
  const l = [];
  for (; o != null; ) {
    if (l.indexOf(o) !== -1)
      return !1;
    l.push(o);
    const u = Yi(o);
    if (kc(o, u, o === e))
      return !1;
    if (Gi(o, n))
      return !0;
    o = u;
  }
  return !1;
}, V0 = (e, n) => e != null && uf(e, n) ? e[n] : void 0, K0 = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const n = Yi(e);
  if (n === null && W0(e))
    return e;
  const o = /* @__PURE__ */ Object.create(null), l = /* @__PURE__ */ Object.create(null), u = [];
  let p = e;
  for (; p != null && u.indexOf(p) === -1; ) {
    u.push(p);
    const m = p === e ? n : Yi(p);
    if (kc(p, m, p === e))
      break;
    const b = Object.getOwnPropertyNames(p);
    Object.getOwnPropertySymbols && b.push(...Object.getOwnPropertySymbols(p));
    for (const v of b)
      ip(v) || Gi(l, v) || (o[v] = e[v], l[v] = !0);
    p = m;
  }
  return o;
}, ff = /* @__PURE__ */ ((e) => (n) => {
  const o = H0.call(n);
  return e[o] || (e[o] = o.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), Vr = (e) => (e = e.toLowerCase(), (n) => ff(n) === e), Cc = (e) => (n) => typeof n === e, { isArray: bs } = Array, ys = Cc("undefined");
function fa(e) {
  return e !== null && !ys(e) && e.constructor !== null && !ys(e.constructor) && rr(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const op = Vr("ArrayBuffer");
function Y0(e) {
  let n;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? n = ArrayBuffer.isView(e) : n = e && e.buffer && op(e.buffer), n;
}
const G0 = Cc("string"), rr = Cc("function"), X0 = Cc("number"), da = (e) => e !== null && typeof e == "object", J0 = (e) => e === !0 || e === !1, ac = (e) => {
  if (!da(e))
    return !1;
  const n = Yi(e);
  return (n === null || n === Object.prototype || Yi(n) === null) && // Treat own Symbol.toStringTag or Symbol.iterator members as evidence the
  // value is tagged/iterable, ignoring members reachable only through shared
  // or terminal prototype boundaries. This is exactly what
  // hasOwnInPrototypeChain(val, prop) computes here: every prototype admitted
  // above (null, Object.prototype, or a terminal null-prototype template) is
  // a boundary, so the walk never inspects anything but `val`'s own members,
  // and stops before even those when `val` is itself the boundary
  // Object.prototype. Checking that inline avoids allocating the walker's
  // `seen` list twice per call on the mergeConfig / merge hot path.
  (kc(e, n, !0) || !Gi(e, rp) && !Gi(e, ll));
}, Q0 = (e) => {
  if (!da(e) || fa(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, Z0 = Vr("Date"), tb = Vr("File"), eb = (e) => !!(e && typeof e.uri < "u"), nb = (e) => e && typeof e.getParts < "u", rb = Vr("Blob"), ib = Vr("FileList"), ob = Vr("Set"), sb = (e) => da(e) && rr(e.pipe);
function ab() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Sd = ab(), xd = typeof Sd.FormData < "u" ? Sd.FormData : void 0, lb = (e) => {
  if (!e) return !1;
  if (xd && e instanceof xd) return !0;
  const n = Yi(e);
  if (!n || n === Object.prototype || !rr(e.append)) return !1;
  const o = ff(e);
  return o === "formdata" || // detect form-data instance
  o === "object" && rr(e.toString) && e.toString() === "[object FormData]";
}, cb = Vr("URLSearchParams"), [ub, fb, db, hb] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(Vr), pb = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function cl(e, n, { allOwnKeys: o = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let l, u;
  if (typeof e != "object" && (e = [e]), bs(e))
    for (l = 0, u = e.length; l < u; l++)
      n.call(null, e[l], l, e);
  else {
    if (fa(e))
      return;
    const p = o ? Object.getOwnPropertyNames(e) : Object.keys(e), m = p.length;
    let b;
    for (l = 0; l < m; l++)
      b = p[l], n.call(null, e[b], b, e);
  }
}
function mb(e, n) {
  if (fa(e))
    return null;
  n = n.toLowerCase();
  const o = Object.keys(e);
  let l = o.length, u;
  for (; l-- > 0; )
    if (u = o[l], n === u.toLowerCase())
      return u;
  return null;
}
const hs = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, sp = (e) => !ys(e) && e !== hs;
function zu(...e) {
  const { caseless: n, skipUndefined: o } = sp(this) && this || {}, l = {}, u = n ? /* @__PURE__ */ Object.create(null) : null, p = (m, b) => {
    if (b === "__proto__" || b === "constructor" || b === "prototype")
      return;
    let v = b;
    if (u && typeof b == "string") {
      const A = b.toLowerCase(), R = u[A];
      R !== void 0 && Gi(l, R) ? v = R : u[A] = b;
    }
    const E = Gi(l, v) ? l[v] : void 0;
    ac(E) && ac(m) ? l[v] = zu(E, m) : ac(m) ? l[v] = zu({}, m) : bs(m) ? l[v] = m.slice() : (!o || !ys(m)) && (l[v] = m);
  };
  for (let m = 0, b = e.length; m < b; m++) {
    const v = e[m];
    if (!v || fa(v))
      continue;
    if (typeof v != "object" || bs(v)) {
      cl(v, p);
      continue;
    }
    const E = Object.keys(v);
    for (let R = 0, S = E.length; R < S; R++)
      p(v[E[R]], E[R]);
    if (!Object.getOwnPropertySymbols)
      continue;
    const A = Object.getOwnPropertySymbols(v);
    for (let R = 0; R < A.length; R++) {
      const S = A[R];
      Mb.call(v, S) && p(v[S], S);
    }
  }
  return l;
}
const gb = (e, n, o, { allOwnKeys: l } = {}) => (cl(
  n,
  (u, p) => {
    o && rr(u) ? Object.defineProperty(e, p, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: np(u, o),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(e, p, {
      __proto__: null,
      value: u,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: l }
), e), bb = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), yb = (e, n, o, l) => {
  e.prototype = Object.create(n.prototype, l), Object.defineProperty(e.prototype, "constructor", {
    __proto__: null,
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    __proto__: null,
    value: n.prototype
  }), o && Object.assign(e.prototype, o);
}, vb = (e, n, o, l) => {
  let u, p, m;
  const b = {};
  if (n = n || {}, e == null) return n;
  do {
    for (u = Object.getOwnPropertyNames(e), p = u.length; p-- > 0; )
      m = u[p], (!l || l(m, e, n)) && !b[m] && (n[m] = e[m], b[m] = !0);
    e = o !== !1 && Yi(e);
  } while (e && (!o || o(e, n)) && e !== Object.prototype);
  return n;
}, _b = (e, n, o) => {
  e = String(e), (o === void 0 || o > e.length) && (o = e.length), o -= n.length;
  const l = e.indexOf(n, o);
  return l !== -1 && l === o;
}, wb = (e) => {
  if (!e) return null;
  if (bs(e)) return e;
  let n = e.length;
  if (!Number.isSafeInteger(n) || n < 0 || n > 4294967295) return null;
  const o = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set();
  let u = e;
  for (; u != null && o.size < n; ) {
    if (l.has(u)) return null;
    l.add(u);
    const m = Yi(u);
    if (kc(u, m, u === e)) break;
    Object.getOwnPropertyNames(u).forEach((b) => {
      const v = +b;
      Number.isInteger(v) && v >= 0 && v < n && String(v) === b && Gi(u, b) && o.add(v);
    }), u = m;
  }
  if (o.size !== n) return null;
  const p = new Array(n);
  for (; n-- > 0; )
    p[n] = e[n];
  return p;
}, Eb = /* @__PURE__ */ ((e) => (n) => e && n instanceof e)(typeof Uint8Array < "u" && Yi(Uint8Array)), Sb = (e, n) => {
  const l = (e && e[ll]).call(e);
  let u;
  for (; (u = l.next()) && !u.done; ) {
    const p = u.value;
    n.call(e, p[0], p[1]);
  }
}, xb = (e, n) => {
  let o;
  const l = [];
  for (; (o = e.exec(n)) !== null; )
    l.push(o);
  return l;
}, kb = Vr("HTMLFormElement"), Cb = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(o, l, u) {
  return l.toUpperCase() + u;
}), { propertyIsEnumerable: Mb } = Object.prototype, Ab = Vr("RegExp"), ap = (e, n) => {
  const o = Object.getOwnPropertyDescriptors(e), l = {};
  cl(o, (u, p) => {
    let m;
    (m = n(u, p, e)) !== !1 && (l[p] = m || u);
  }), Object.defineProperties(e, l);
}, Tb = (e) => {
  ap(e, (n, o) => {
    if (rr(e) && ["arguments", "caller", "callee"].includes(o))
      return !1;
    const l = e[o];
    if (rr(l)) {
      if (n.enumerable = !1, "writable" in n) {
        n.writable = !1;
        return;
      }
      n.set || (n.set = () => {
        throw Error("Can not rewrite read-only method '" + o + "'");
      });
    }
  });
}, Rb = (e, n) => {
  const o = {}, l = (u) => {
    u.forEach((p) => {
      o[p] = !0;
    });
  };
  return bs(e) ? l(e) : l(String(e).split(n)), o;
}, Pb = () => {
}, Ob = (e, n) => e != null && Number.isFinite(e = +e) ? e : n;
function Nb(e) {
  return !!(e && rr(e.append) && e[rp] === "FormData" && e[ll]);
}
const Ib = (e, n) => {
  const o = /* @__PURE__ */ new WeakSet(), l = rr(n) ? n : null, u = (p) => {
    if (da(p)) {
      if (o.has(p))
        return;
      if (fa(p))
        return p;
      if (!("toJSON" in p)) {
        o.add(p);
        let m;
        if (ob(p)) {
          m = [];
          for (const b of p) {
            const v = u(l ? l(b, void 0) : b);
            !ys(v) && m.push(v);
          }
        } else
          m = bs(p) ? [] : {}, cl(p, (b, v) => {
            const E = u(l ? l(b, v) : b);
            !ys(E) && (m[v] = E);
          });
        return o.delete(p), m;
      }
    }
    return p;
  };
  return u(e);
}, Lb = Vr("AsyncFunction"), Db = (e) => e && (da(e) || rr(e)) && rr(e.then) && rr(e.catch), lp = ((e, n) => e ? setImmediate : n ? ((o, l) => (hs.addEventListener(
  "message",
  ({ source: u, data: p }) => {
    u === hs && p === o && l.length && l.shift()();
  },
  !1
), (u) => {
  l.push(u), hs.postMessage(o, "*");
}))(`axios@${Math.random()}`, []) : (o) => setTimeout(o))(typeof setImmediate == "function", rr(hs.postMessage)), Fb = typeof queueMicrotask < "u" ? queueMicrotask.bind(hs) : typeof process < "u" && process.nextTick || lp, cp = (e) => e != null && rr(e[ll]), Ub = (e) => e != null && uf(e, ll) && cp(e), P = {
  isArray: bs,
  isArrayBuffer: op,
  isBuffer: fa,
  isFormData: lb,
  isArrayBufferView: Y0,
  isString: G0,
  isNumber: X0,
  isBoolean: J0,
  isObject: da,
  isPlainObject: ac,
  isEmptyObject: Q0,
  isReadableStream: ub,
  isRequest: fb,
  isResponse: db,
  isHeaders: hb,
  isUndefined: ys,
  isDate: Z0,
  isFile: tb,
  isReactNativeBlob: eb,
  isReactNative: nb,
  isBlob: rb,
  isRegExp: Ab,
  isFunction: rr,
  isStream: sb,
  isURLSearchParams: cb,
  isTypedArray: Eb,
  isFileList: ib,
  forEach: cl,
  merge: zu,
  extend: gb,
  trim: pb,
  stripBOM: bb,
  inherits: yb,
  toFlatObject: vb,
  kindOf: ff,
  kindOfTest: Vr,
  endsWith: _b,
  toArray: wb,
  forEachEntry: Sb,
  matchAll: xb,
  isHTMLForm: kb,
  hasOwnProperty: Gi,
  hasOwnProp: Gi,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: uf,
  getSafeProp: V0,
  toSafeFlatObject: K0,
  reduceDescriptors: ap,
  freezeMethods: Tb,
  toObjectSet: Rb,
  toCamelCase: Cb,
  noop: Pb,
  toFiniteNumber: Ob,
  findKey: mb,
  global: hs,
  isContextDefined: sp,
  isSpecCompliantForm: Nb,
  toJSONObject: Ib,
  isAsyncFn: Lb,
  isThenable: Db,
  setImmediate: lp,
  asap: Fb,
  isIterable: cp,
  isSafeIterable: Ub
}, $b = P.toObjectSet([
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
]), zb = (e) => {
  const n = /* @__PURE__ */ Object.create(null);
  let o, l, u;
  return e && e.split(`
`).forEach(function(m) {
    u = m.indexOf(":"), o = m.substring(0, u).trim().toLowerCase(), l = m.substring(u + 1).trim();
    const b = P.hasOwnProp(n, o);
    !o || b && P.hasOwnProp($b, o) || (o === "set-cookie" ? b ? n[o].push(l) : n[o] = [l] : n[o] = b ? n[o] + ", " + l : l);
  }), n;
};
function Bb(e) {
  let n = 0, o = e.length;
  for (; n < o; ) {
    const l = e.charCodeAt(n);
    if (l !== 9 && l !== 32)
      break;
    n += 1;
  }
  for (; o > n; ) {
    const l = e.charCodeAt(o - 1);
    if (l !== 9 && l !== 32)
      break;
    o -= 1;
  }
  return n === 0 && o === e.length ? e : e.slice(n, o);
}
const jb = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), qb = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function df(e, n) {
  return P.isArray(e) ? e.map((o) => df(o, n)) : Bb(String(e).replace(n, ""));
}
const Hb = (e) => df(e, jb), Wb = (e) => df(e, qb);
function up(e) {
  const n = /* @__PURE__ */ Object.create(null);
  return P.forEach(e.toJSON(), (o, l) => {
    n[l] = Wb(o);
  }), n;
}
const kd = Symbol("internals");
function Ya(e) {
  return e && String(e).trim().toLowerCase();
}
function lc(e) {
  return e === !1 || e == null ? e : P.isArray(e) ? e.map(lc) : Hb(String(e));
}
function Vb(e) {
  const n = /* @__PURE__ */ Object.create(null), o = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let l;
  for (; l = o.exec(e); )
    n[l[1]] = l[2];
  return n;
}
const Kb = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function mu(e) {
  let n = 0, o = e.length;
  for (; n < o; ) {
    const l = e.charCodeAt(n);
    if (l !== 9 && l !== 32)
      break;
    n += 1;
  }
  for (; o > n; ) {
    const l = e.charCodeAt(o - 1);
    if (l !== 9 && l !== 32)
      break;
    o -= 1;
  }
  return n === 0 && o === e.length ? e : e.slice(n, o);
}
function Yb(e) {
  const n = e.length - 1;
  if (n < 1 || e.charCodeAt(0) !== 34 || e.charCodeAt(n) !== 34)
    return e;
  let o = "";
  for (let l = 1; l < n; l++) {
    const u = e.charCodeAt(l);
    if (u === 34 || u === 92 && (l += 1, l >= n))
      return e;
    o += e[l];
  }
  return o;
}
function Gb(e) {
  const n = /* @__PURE__ */ Object.create(null), o = String(e);
  let l = 0, u = !1, p = !1;
  function m(b) {
    const v = mu(o.slice(l, b)), E = v.indexOf("=");
    if (E < 1)
      return;
    const A = mu(v.slice(0, E));
    if (!Kb.test(A))
      return;
    const R = A.toLowerCase();
    if (R === "__proto__" || R === "constructor" || R === "prototype")
      return;
    const S = mu(v.slice(E + 1));
    n[R] = Yb(S);
  }
  for (let b = 0; b < o.length; b++) {
    const v = o.charCodeAt(b);
    u ? p ? p = !1 : v === 92 ? p = !0 : v === 34 && (u = !1) : v === 34 ? u = !0 : (v === 44 || v === 59) && (m(b), l = b + 1);
  }
  return m(o.length), n;
}
const Xb = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim()), Jb = "__Proto__", Cd = (e) => e === "__proto__" ? Jb : e;
function gu(e, n, o, l, u) {
  if (P.isFunction(l))
    return l.call(e, n, o);
  if (u && (n = o), !!P.isString(n)) {
    if (P.isString(l))
      return n.indexOf(l) !== -1;
    if (P.isRegExp(l))
      return l.test(n);
  }
}
function Qb(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (n, o, l) => o.toUpperCase() + l);
}
function Zb(e, n) {
  const o = P.toCamelCase(" " + n);
  ["get", "set", "has"].forEach((l) => {
    Object.defineProperty(e, l + o, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: function(u, p, m) {
        return this[l].call(this, n, u, p, m);
      },
      configurable: !0
    });
  });
}
let kn = class {
  constructor(n) {
    n && this.set(n);
  }
  set(n, o, l) {
    const u = this;
    function p(b, v, E) {
      const A = Ya(v);
      if (!A)
        return;
      const R = P.findKey(u, A);
      (!R || u[R] === void 0 || E === !0 || E === void 0 && u[R] !== !1) && (u[Cd(R || v)] = lc(b));
    }
    const m = (b, v) => P.forEach(b, (E, A) => p(E, A, v));
    if (P.isPlainObject(n) || n instanceof this.constructor)
      m(n, o);
    else if (P.isString(n) && (n = n.trim()) && !Xb(n))
      m(zb(n), o);
    else if (P.isObject(n) && P.isSafeIterable(n)) {
      let b = /* @__PURE__ */ Object.create(null), v, E;
      for (const A of n) {
        if (!P.isArray(A))
          throw new TypeError("Object iterator must return a key-value pair");
        E = A[0], P.hasOwnProp(b, E) ? (v = b[E], b[E] = P.isArray(v) ? [...v, A[1]] : [v, A[1]]) : b[E] = A[1];
      }
      m(b, o);
    } else
      n != null && p(o, n, l);
    return this;
  }
  get(n, o) {
    if (n = Ya(n), n) {
      const l = P.findKey(this, n);
      if (l) {
        const u = this[l];
        if (!o)
          return u;
        if (o === !0)
          return Vb(u);
        if (P.isFunction(o))
          return o.call(this, u, l);
        if (P.isRegExp(o))
          return o.exec(u);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(n, o) {
    if (n = Ya(n), n) {
      const l = P.findKey(this, n);
      return !!(l && this[l] !== void 0 && (!o || gu(this, this[l], l, o)));
    }
    return !1;
  }
  delete(n, o) {
    const l = this;
    let u = !1;
    function p(m) {
      if (m = Ya(m), m) {
        const b = P.findKey(l, m);
        b && (!o || gu(l, l[b], b, o)) && (delete l[b], u = !0);
      }
    }
    return P.isArray(n) ? n.forEach(p) : p(n), u;
  }
  clear(n) {
    const o = Object.keys(this);
    let l = o.length, u = !1;
    for (; l--; ) {
      const p = o[l];
      (!n || gu(this, this[p], p, n, !0)) && (delete this[p], u = !0);
    }
    return u;
  }
  normalize(n) {
    const o = this, l = /* @__PURE__ */ Object.create(null);
    return P.forEach(this, (u, p) => {
      const m = P.findKey(l, p);
      if (m) {
        o[m] = lc(u), delete o[p];
        return;
      }
      const b = Cd(n ? Qb(p) : String(p).trim());
      b !== p && delete o[p], o[b] = lc(u), l[b] = !0;
    }), this;
  }
  concat(...n) {
    return this.constructor.concat(this, ...n);
  }
  toJSON(n) {
    const o = /* @__PURE__ */ Object.create(null);
    return P.forEach(this, (l, u) => {
      l != null && l !== !1 && (o[u] = n && P.isArray(l) ? l.join(", ") : l);
    }), o;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([n, o]) => n + ": " + o).join(`
`);
  }
  getSetCookie() {
    const n = this.get("set-cookie");
    return P.isArray(n) ? n : n == null || n === !1 ? [] : [n];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(n) {
    return n instanceof this ? n : new this(n);
  }
  static parseParameters(n) {
    return Gb(n);
  }
  static concat(n, ...o) {
    const l = new this(n);
    return o.forEach((u) => l.set(u)), l;
  }
  static accessor(n) {
    const l = (this[kd] = this[kd] = {
      accessors: {}
    }).accessors, u = this.prototype;
    function p(m) {
      const b = Ya(m);
      l[b] || (Zb(u, m), l[b] = !0);
    }
    return P.isArray(n) ? n.forEach(p) : p(n), this;
  }
};
kn.accessor([
  "Content-Type",
  "Content-Length",
  "Content-Encoding",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
P.reduceDescriptors(kn.prototype, ({ value: e }, n) => {
  let o = n[0].toUpperCase() + n.slice(1);
  return {
    get: () => e,
    set(l) {
      this[o] = l;
    }
  };
});
P.freezeMethods(kn);
const Ki = "[REDACTED ****]", Md = ["httpAgent", "httpsAgent"], ty = 100;
function Mc(e) {
  if (P.hasOwnProp(e, "toJSON"))
    return !0;
  const n = /* @__PURE__ */ new Set([e]);
  let o = Object.getPrototypeOf(e);
  for (; o && o !== Object.prototype && o !== Array.prototype && !n.has(o); ) {
    if (P.hasOwnProp(o, "toJSON"))
      return !0;
    n.add(o), o = Object.getPrototypeOf(o);
  }
  return !1;
}
function Ad(e) {
  if (!P.isObject(e))
    return !1;
  try {
    return !(P.isPlainObject(e) || P.isArray(e) || Mc(e) || P.isDate(e) || P.isRegExp(e) || P.isURLSearchParams(e));
  } catch {
    return !0;
  }
}
function Zl(e, n, o) {
  const l = /* @__PURE__ */ new Set();
  let u = e;
  for (; u && !l.has(u); ) {
    l.add(u);
    const p = Object.getOwnPropertyDescriptor(u, n);
    if (p)
      return "value" in p ? p.value : void 0;
    if (!o)
      return;
    u = Object.getPrototypeOf(u);
  }
}
function ey(e) {
  try {
    return P.isObject(Zl(e, "sockets")) && P.isObject(Zl(e, "freeSockets")) && P.isObject(Zl(e, "requests")) && P.isFunction(Zl(e, "addRequest", !0)) && !P.isPlainObject(e) && !Mc(e);
  } catch {
    return !1;
  }
}
function ny(e) {
  let n;
  try {
    const l = e.constructor;
    n = l && l.name;
  } catch {
  }
  return `[${typeof n == "string" && n.length > 0 && n.length <= ty ? n : "Agent"}]`;
}
function ry(e) {
  const n = /* @__PURE__ */ new Set();
  if (P.isObject(e))
    for (const o of Md) {
      let l;
      try {
        l = Object.getOwnPropertyDescriptor(e, o);
      } catch {
        continue;
      }
      l && "value" in l && Ad(l.value) && n.add(l.value);
    }
  return (o, l) => P.isObject(o) && (n.has(o) || Md.includes(l) && Ad(o) || ey(o)) ? ny(o) : o;
}
function iy(e, n, o) {
  const l = new Set(n.map((m) => String(m).toLowerCase())), u = [], p = (m) => {
    if (m === null || typeof m != "object" || P.isBuffer(m)) return m;
    if (u.indexOf(m) !== -1) return;
    m instanceof kn && (m = m.toJSON()), u.push(m);
    let b;
    if (P.isArray(m))
      b = [], m.forEach((v, E) => {
        const A = p(o(v, E));
        P.isUndefined(A) || (b[E] = A);
      });
    else {
      if (!P.isPlainObject(m) && Mc(m))
        return u.pop(), m;
      b = /* @__PURE__ */ Object.create(null);
      for (const v of Object.keys(m)) {
        const E = l.has(v.toLowerCase()) ? Ki : p(o(m[v], v));
        P.isUndefined(E) || (b[v] = E);
      }
    }
    return u.pop(), b;
  };
  return p(e);
}
function oy(e) {
  return e instanceof Rt ? !0 : !(e instanceof Error) && Object.prototype.toString.call(e) !== "[object Error]" ? !1 : P.hasOwnProp(e, "isAxiosError") && e.isAxiosError === !0;
}
function sy(e) {
  return e === "__proto__" || e === "constructor" || e === "prototype";
}
const ay = 100;
function ly(e) {
  return P.isArrayBuffer(e) || P.isArrayBufferView(e) || P.isBlob(e) || P.isFile(e);
}
function Td(e) {
  const n = new Array(e);
  return Object.defineProperty(n, "toJSON", { __proto__: null, value: void 0 }), n;
}
function Rd(e, n, o) {
  Object.defineProperty(e, n, {
    __proto__: null,
    value: o,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
const Pd = typeof Set < "u" ? Set.prototype.values : null, fp = {
  "[object Number]": Number.prototype.valueOf,
  "[object String]": String.prototype.valueOf,
  "[object Boolean]": Boolean.prototype.valueOf
};
P.isFunction(P.global.BigInt) && (fp["[object BigInt]"] = P.global.BigInt.prototype.valueOf);
function cy(e) {
  const n = fp[Object.prototype.toString.call(e)];
  if (n)
    try {
      return { value: n.call(e) };
    } catch {
      return;
    }
}
function Od(e, n, o) {
  const l = new Set((o || []).map((m) => String(m).toLowerCase())), u = /* @__PURE__ */ new Set(), p = (m, b, v, E) => {
    if (typeof m == "bigint")
      return m.toString();
    if (typeof m == "function" || typeof m == "symbol")
      return;
    if (m === null || typeof m != "object")
      return m;
    if (v > ay || ly(m) || P.isStream(m) || P.isReadableStream(m) || oy(m) || u.has(m))
      return;
    let A;
    if (!E && Mc(m))
      try {
        A = m.toJSON;
      } catch {
        return;
      }
    if (P.isFunction(A)) {
      let j;
      try {
        j = A.call(m, b);
      } catch {
        return;
      }
      if (j !== m) {
        u.add(m);
        const Z = p(j, b, v, !0);
        return u.delete(m), Z;
      }
    }
    const R = cy(m);
    if (R)
      return p(R.value, b, v, !0);
    let S;
    if (Pd && (m instanceof Set || Object.prototype.toString.call(m) === "[object Set]"))
      try {
        S = Pd.call(m);
      } catch {
      }
    u.add(m);
    const W = (j, Z) => {
      const $ = String(Z);
      if (l.has($))
        return Ki;
      const D = p(j, $, v + 1, !1);
      return P.isUndefined(D) ? null : D;
    };
    let et;
    if (S) {
      et = Td(0);
      for (const j of S)
        Rd(et, et.length, W(j, et.length));
    } else if (P.isArray(m)) {
      et = Td(m.length);
      for (let j = 0; j < et.length; j++)
        Rd(et, j, P.hasOwnProp(m, j) ? W(m[j], j) : null);
    } else {
      et = /* @__PURE__ */ Object.create(null);
      for (const [j, Z] of Object.entries(m)) {
        if (sy(j))
          continue;
        const $ = l.has(j.toLowerCase()) ? Ki : p(Z, j, v + 1, !1);
        P.isUndefined($) || (et[j] = $);
      }
    }
    return u.delete(m), et;
  };
  try {
    return p(e, n, 0, !1);
  } catch {
    return;
  }
}
function uy(e, n) {
  if (!e || typeof e != "object")
    return;
  const o = P.isArray(n) ? n : [], l = new Set(o.map((p) => String(p).toLowerCase())), u = /* @__PURE__ */ Object.create(null);
  if (P.hasOwnProp(e, "status") && (u.status = e.status), P.hasOwnProp(e, "statusText") && (u.statusText = l.has("statustext") ? Ki : e.statusText), P.hasOwnProp(e, "headers") && e.headers != null)
    if (l.has("headers"))
      u.headers = Ki;
    else {
      const p = Od(e.headers, "headers", o);
      P.isUndefined(p) || (u.headers = p);
    }
  if (P.hasOwnProp(e, "data"))
    if (l.has("data"))
      u.data = Ki;
    else {
      const p = Od(e.data, "data", o);
      P.isUndefined(p) || (u.data = p);
    }
  return u;
}
function Nd(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function fy(e) {
  return e.errors.map((o) => {
    try {
      return o && o.message ? Nd(o.message) : Nd(o);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
const dy = `
Caused by: `, Bu = Symbol("causeStack");
function hy(e, n) {
  const o = P.hasOwnProp(e, Bu) && e[Bu];
  return o && n.endsWith(o) ? n.length - o.length : -1;
}
function py(e, n) {
  try {
    const o = n && n.stack;
    if (typeof o != "string" || !o)
      return;
    const l = e.stack;
    if (typeof l != "string" || !l)
      return;
    const u = dy + o;
    e.stack = l + u, Object.defineProperty(e, Bu, { __proto__: null, value: u });
  } catch {
  }
}
let Rt = class dp extends Error {
  static from(n, o, l, u, p, m) {
    let b = n.message;
    !b && P.isArray(n.errors) && n.errors.length && (b = fy(n));
    const v = new dp(b, o || n.code, l, u, p);
    return Object.defineProperty(v, "cause", {
      __proto__: null,
      value: n,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), v.name = n.name, py(v, n), n.status != null && v.status == null && (v.status = n.status), m && Object.assign(v, m), v;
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
  constructor(n, o, l, u, p) {
    super(n), Object.defineProperty(this, "message", {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: n,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, o && (this.code = o), l && (this.config = l), u && (this.request = u), p && (this.response = p, this.status = p.status);
  }
  toJSON() {
    const n = this.config, o = n && P.hasOwnProp(n, "redact") ? n.redact : void 0, l = ry(n), u = P.isArray(o) && o.length > 0 ? iy(n, o, l) : P.toJSONObject(n, l), p = n && P.hasOwnProp(n, "serializeErrorResponse") && n.serializeErrorResponse === !0, m = {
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
    if (p) {
      let b;
      try {
        const v = this.response;
        b = v ? uy(v, o) : void 0;
      } catch {
        b = void 0;
      }
      b !== void 0 && (m.response = b);
    }
    return m;
  }
};
Rt.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
Rt.ERR_BAD_OPTION = "ERR_BAD_OPTION";
Rt.ECONNABORTED = "ECONNABORTED";
Rt.ETIMEDOUT = "ETIMEDOUT";
Rt.ECONNREFUSED = "ECONNREFUSED";
Rt.ERR_NETWORK = "ERR_NETWORK";
Rt.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
Rt.ERR_DEPRECATED = "ERR_DEPRECATED";
Rt.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
Rt.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
Rt.ERR_CANCELED = "ERR_CANCELED";
Rt.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
Rt.ERR_INVALID_URL = "ERR_INVALID_URL";
Rt.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const my = null, hp = 100;
function ju(e) {
  return P.isPlainObject(e) || P.isArray(e);
}
function pp(e) {
  return P.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function bu(e, n, o) {
  return e ? e.concat(n).map(function(u, p) {
    return u = pp(u), !o && p ? "[" + u + "]" : u;
  }).join(o ? "." : "") : n;
}
function gy(e) {
  return P.isArray(e) && !e.some(ju);
}
const by = P.toFlatObject(P, {}, null, function(n) {
  return /^is[A-Z]/.test(n);
});
function Ac(e, n, o) {
  if (!P.isObject(e))
    throw new TypeError("target must be an object");
  n = n || new FormData();
  const l = (D, J) => {
    const F = P.getSafeProp(o, D);
    return P.isUndefined(F) ? J : F;
  }, u = l("metaTokens", !0), p = l("visitor") || j, m = l("dots", !1), b = l("indexes", !1), v = l("Blob") || typeof Blob < "u" && Blob, E = l("maxDepth", hp), A = v && P.isSpecCompliantForm(n), R = [];
  if (!P.isFunction(p))
    throw new TypeError("visitor must be a function");
  function S(D) {
    if (D === null) return "";
    if (P.isDate(D))
      return D.toISOString();
    if (P.isBoolean(D))
      return D.toString();
    if (!A && P.isBlob(D))
      throw new Rt("Blob is not supported. Use a Buffer instead.");
    if (P.isArrayBuffer(D) || P.isTypedArray(D)) {
      if (A && typeof v == "function")
        return new v([D]);
      throw new Rt(
        "Blob is not supported. Use a Buffer instead.",
        Rt.ERR_NOT_SUPPORT
      );
    }
    return D;
  }
  function W(D) {
    if (D > E)
      throw new Rt(
        "Object is too deeply nested (" + D + " levels). Max depth: " + E,
        Rt.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function et(D, J) {
    if (E === 1 / 0)
      return JSON.stringify(D);
    const F = [];
    return JSON.stringify(D, function(nt, U) {
      if (!P.isObject(U))
        return U;
      for (; F.length && F[F.length - 1] !== this; )
        F.pop();
      return F.push(U), W(J + F.length - 1), U;
    });
  }
  function j(D, J, F) {
    let rt = D;
    if (P.isReactNative(n) && P.isReactNativeBlob(D))
      return n.append(bu(F, J, m), S(D)), !1;
    if (D && !F && typeof D == "object") {
      if (P.endsWith(J, "{}"))
        J = u ? J : J.slice(0, -2), D = et(D, 1);
      else if (P.isArray(D) && gy(D) || (P.isFileList(D) || P.endsWith(J, "[]")) && (rt = P.toArray(D)))
        return J = pp(J), rt.forEach(function(U, G) {
          !(P.isUndefined(U) || U === null) && n.append(
            // eslint-disable-next-line no-nested-ternary
            b === !0 ? bu([J], G, m) : b === null ? J : J + "[]",
            S(U)
          );
        }), !1;
    }
    return ju(D) ? !0 : (n.append(bu(F, J, m), S(D)), !1);
  }
  const Z = Object.assign(by, {
    defaultVisitor: j,
    convertValue: S,
    isVisitable: ju
  });
  function $(D, J, F = 0) {
    if (!P.isUndefined(D)) {
      if (W(F), R.indexOf(D) !== -1)
        throw new Error("Circular reference detected in " + J.join("."));
      R.push(D), P.forEach(D, function(nt, U) {
        (!(P.isUndefined(nt) || nt === null) && p.call(n, nt, P.isString(U) ? U.trim() : U, J, Z)) === !0 && $(nt, J ? J.concat(U) : [U], F + 1);
      }), R.pop();
    }
  }
  if (!P.isObject(e))
    throw new TypeError("data must be an object");
  return $(e), n;
}
function Id(e) {
  const n = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+"
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20/g, function(l) {
    return n[l];
  });
}
function hf(e, n) {
  this._pairs = [], e && Ac(e, this, n);
}
const mp = hf.prototype;
mp.append = function(n, o) {
  this._pairs.push([n, o]);
};
mp.toString = function(n) {
  const o = n ? (l) => n.call(this, l, Id) : Id;
  return this._pairs.map(function(u) {
    return o(u[0]) + "=" + o(u[1]);
  }, "").join("&");
};
function yy(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function gp(e, n, o) {
  if (!n)
    return e;
  e = e || "";
  const l = P.isFunction(o) ? {
    serialize: o
  } : o, u = P.getSafeProp(l, "encode") || yy, p = P.getSafeProp(l, "serialize");
  let m;
  if (p ? m = p(n, l) : m = P.isURLSearchParams(n) ? n.toString() : new hf(n, l).toString(u), m) {
    const b = e.indexOf("#");
    b !== -1 && (e = e.slice(0, b)), e += (e.indexOf("?") === -1 ? "?" : "&") + m;
  }
  return e;
}
const Ga = Symbol("internals");
function bp(e) {
  return e ? e.length : 0;
}
function Ld(e) {
  if (e)
    for (; e.length && e[e.length - 1] === null; )
      e.pop();
}
function vy(e) {
  return typeof e == "string" && e !== "" && String(Number(e)) === e ? Number(e) : e;
}
function Xa(e, n) {
  const o = e.handlers, l = bp(o);
  o !== n.handlersRef ? (n.handlersRef = o, n.handlerEntries.clear()) : l !== n.handlersLength && (l ? n.handlerEntries.forEach(function(p, m) {
    o[p.index] !== p.handler && n.handlerEntries.delete(m);
  }) : n.handlerEntries.clear()), n.handlersLength = l;
}
class Dd {
  constructor() {
    this.handlers = [], this[Ga] = {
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
  use(n, o, l) {
    const u = {
      fulfilled: n,
      rejected: o,
      // Options from a class or template object are read as usual; a value
      // only inherited from Object.prototype is ignored.
      synchronous: l && P.hasOwnInPrototypeChain(l, "synchronous") ? l.synchronous : !1,
      runWhen: l && P.hasOwnInPrototypeChain(l, "runWhen") ? l.runWhen : null
    }, p = this[Ga];
    this.handlers == null && (this.handlers = []), Xa(this, p);
    const m = p.nextId++;
    return this.handlers.push(u), p.handlerEntries.set(m, {
      handler: u,
      index: this.handlers.length - 1
    }), p.handlersLength = this.handlers.length, m;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(n) {
    const o = this[Ga];
    Xa(this, o);
    const l = vy(n), u = o.handlerEntries.get(l);
    if (u) {
      if (o.handlerEntries.delete(l), this.handlers[u.index] !== u.handler)
        return;
      this.handlers[u.index] = null, o.iterationDepth || (Ld(this.handlers), o.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], Xa(this, this[Ga]));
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
    const o = this[Ga];
    Xa(this, o), o.iterationDepth++;
    try {
      P.forEach(this.handlers, function(u) {
        u !== null && n(u);
      });
    } finally {
      --o.iterationDepth || (Xa(this, o), Ld(this.handlers), o.handlersLength = bp(this.handlers));
    }
  }
}
const pf = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0,
  encodeBasicAuthUsername: !1
}, _y = typeof URLSearchParams < "u" ? URLSearchParams : hf, wy = typeof FormData < "u" ? FormData : null, Ey = typeof Blob < "u" ? Blob : null, Sy = {
  isBrowser: !0,
  classes: {
    URLSearchParams: _y,
    FormData: wy,
    Blob: Ey
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, mf = typeof window < "u" && typeof document < "u", qu = typeof navigator == "object" && navigator || void 0, xy = mf && (!qu || ["ReactNative", "NativeScript", "NS"].indexOf(qu.product) < 0), ky = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Cy = mf && window.location.href || "http://localhost", My = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: mf,
  hasStandardBrowserEnv: xy,
  hasStandardBrowserWebWorkerEnv: ky,
  navigator: qu,
  origin: Cy
}, Symbol.toStringTag, { value: "Module" })), nn = {
  ...My,
  ...Sy
};
function Ay(e, n) {
  return Ac(e, new nn.classes.URLSearchParams(), {
    visitor: function(o, l, u, p) {
      return nn.isNode && P.isBuffer(o) ? (this.append(l, o.toString("base64")), !1) : p.defaultVisitor.apply(this, arguments);
    },
    ...n
  });
}
const Fd = hp;
function yp(e) {
  if (e > Fd)
    throw new Rt(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + Fd,
      Rt.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function Ty(e) {
  const n = [], o = /[^.[\]]+|\[([^.[\]]*)]/g;
  let l;
  for (; (l = o.exec(e)) !== null; )
    yp(n.length), n.push(l[0] === "[]" ? "" : l[1] || l[0]);
  return n;
}
function vp(e) {
  const n = {}, o = Object.keys(e);
  let l;
  const u = o.length;
  let p;
  for (l = 0; l < u; l++)
    p = o[l], n[p] = e[p];
  return n;
}
function _p(e) {
  if (!P.isArray(e)) return e;
  const n = Object.keys(e);
  return n.length !== e.length || n.some((o, l) => o !== String(l)) ? vp(e) : e;
}
function Ry(e) {
  const n = [e];
  for (; n.length; ) {
    const o = n.pop();
    Object.keys(o).forEach((l) => {
      const u = o[l] = _p(o[l]);
      (P.isArray(u) || P.isPlainObject(u)) && n.push(u);
    });
  }
  return e;
}
function wp(e) {
  function n(o, l, u, p) {
    yp(p);
    let m = o[p++];
    if (m === "__proto__") return !0;
    const b = Number.isFinite(+m), v = p >= o.length;
    return m = !m && P.isArray(u) ? u.length : m, v ? (P.hasOwnProp(u, m) ? (u[m] = _p(u[m]), u[m] = P.isArray(u[m]) ? u[m].concat(l) : [u[m], l]) : u[m] = l, !b) : ((!P.hasOwnProp(u, m) || !P.isObject(u[m])) && (u[m] = []), n(o, l, u[m], p) && P.isArray(u[m]) && (u[m] = vp(u[m])), !b);
  }
  if (P.isFormData(e) && P.isFunction(e.entries)) {
    const o = {};
    return P.forEachEntry(e, (l, u) => {
      n(Ty(l), u, o, 0);
    }), Ry(o);
  }
  return null;
}
const Ep = Object.freeze([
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
]), ia = (e, n) => e != null && P.hasOwnProp(e, n) ? e[n] : void 0;
function Py(e, n, o) {
  if (P.isString(e))
    try {
      return (n || JSON.parse)(e), P.trim(e);
    } catch (l) {
      if (l.name !== "SyntaxError")
        throw l;
    }
  return (o || JSON.stringify)(e);
}
const ha = {
  transitional: pf,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(n, o) {
      const l = o.getContentType() || "", u = l.indexOf("application/json") > -1, p = P.isObject(n);
      if (p && P.isHTMLForm(n) && (n = new FormData(n)), P.isFormData(n))
        return u ? JSON.stringify(wp(n)) : n;
      if (P.isArrayBuffer(n) || P.isBuffer(n) || P.isStream(n) || P.isFile(n) || P.isBlob(n) || P.isReadableStream(n))
        return n;
      if (P.isArrayBufferView(n))
        return n.buffer;
      if (P.isURLSearchParams(n))
        return o.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), n.toString();
      let b;
      if (p) {
        const v = ia(this, "formSerializer");
        if (l.indexOf("application/x-www-form-urlencoded") > -1)
          return Ay(n, v).toString();
        if ((b = P.isFileList(n)) || l.indexOf("multipart/form-data") > -1) {
          const E = ia(this, "env"), A = E && E.FormData;
          return Ac(
            b ? { "files[]": n } : n,
            A && new A(),
            v
          );
        }
      }
      return p || u ? (o.setContentType("application/json", !1), Py(n)) : n;
    }
  ],
  transformResponse: [
    function(n) {
      const o = ia(this, "transitional") || ha.transitional, l = o && o.forcedJSONParsing, u = ia(this, "responseType"), p = u === "json";
      if (P.isResponse(n) || P.isReadableStream(n))
        return n;
      if (n && P.isString(n) && (l && !u || p)) {
        const b = !(o && o.silentJSONParsing) && p;
        try {
          return JSON.parse(n, ia(this, "parseReviver"));
        } catch (v) {
          if (b)
            throw v.name === "SyntaxError" ? Rt.from(v, Rt.ERR_BAD_RESPONSE, this, null, ia(this, "response")) : v;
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
    FormData: nn.classes.FormData,
    Blob: nn.classes.Blob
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
P.forEach(Ep, (e) => {
  ha.headers[e] = {};
});
function yu(e, n) {
  const o = this || ha, l = n || o, u = kn.from(l.headers);
  let p = l.data;
  return P.forEach(e, function(b) {
    p = b.call(o, p, u.normalize(), n ? n.status : void 0);
  }), u.normalize(), p;
}
function Sp(e) {
  return !!(e && e.__CANCEL__);
}
let ul = class extends Rt {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(n, o, l) {
    super(n ?? "canceled", Rt.ERR_CANCELED, o, l), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function xp(e, n, o) {
  const l = o.config.validateStatus;
  !o.status || !l || l(o.status) ? e(o) : n(new Rt(
    "Request failed with status code " + o.status,
    o.status >= 400 && o.status < 500 ? Rt.ERR_BAD_REQUEST : Rt.ERR_BAD_RESPONSE,
    o.config,
    o.request,
    o
  ));
}
const Oy = /[\t\n\r]/g;
function kp(e) {
  if (typeof e != "string")
    return e;
  let n = 0;
  for (; n < e.length && e.charCodeAt(n) <= 32; )
    n++;
  return e.slice(n).replace(Oy, "");
}
function vu(e) {
  const n = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return n && n[1].toLowerCase() || "";
}
const Ud = (e) => {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, Cp = nn.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, n, o, l, u, p, m) {
      if (typeof document > "u") return;
      const b = [`${e}=${encodeURIComponent(n)}`];
      P.isNumber(o) && b.push(`expires=${new Date(o).toUTCString()}`), P.isString(l) && b.push(`path=${l}`), P.isString(u) && b.push(`domain=${u}`), p === !0 && b.push("secure"), P.isString(m) && b.push(`SameSite=${m}`), document.cookie = b.join("; ");
    },
    read(e) {
      if (typeof document > "u") return null;
      const n = document.cookie;
      if (!n) return null;
      const o = n.split(";");
      for (let l = 0; l < o.length; l++) {
        const u = o[l].replace(/^\s+/, ""), p = u.indexOf("=");
        if (p !== -1 && u.slice(0, p) === e)
          return Ud(u.slice(p + 1));
      }
      return null;
    },
    async readAsync(e) {
      try {
        const n = typeof window < "u" && window.cookieStore;
        if (n && P.isFunction(n.get)) {
          const o = await n.get(e);
          return o ? Ud(o.value) : null;
        }
      } catch {
      }
      return this.read(e);
    },
    remove(e) {
      this.write(e, "", Date.now() - 864e5, "/");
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
    async readAsync() {
      return null;
    },
    remove() {
    }
  }
);
function Ny(e, n) {
  e = e || 10;
  const o = new Array(e), l = new Array(e);
  let u = 0, p = 0, m;
  return n = n !== void 0 ? n : 1e3, function(v) {
    const E = Date.now(), A = l[p];
    m || (m = E), o[u] = v, l[u] = E;
    let R = p, S = 0;
    for (; R !== u; )
      S += o[R++], R = R % e;
    if (u = (u + 1) % e, u === p && (p = (p + 1) % e), E - m < n)
      return;
    const W = A && E - A;
    return W ? Math.round(S * 1e3 / W) : void 0;
  };
}
function Iy(e, n) {
  let o = 0, l = 1e3 / n, u, p;
  const m = (A, R = Date.now()) => {
    o = R, u = null, p && (clearTimeout(p), p = null), e(...A);
  };
  return [(...A) => {
    const R = Date.now(), S = R - o;
    S >= l ? m(A, R) : (u = A, p || (p = setTimeout(() => {
      p = null, m(u);
    }, l - S)));
  }, () => u && m(u), (...A) => m(A)];
}
const mc = (e, n, o = 3) => {
  let l = 0;
  const u = Ny(50, 250);
  return Iy((p) => {
    if (!p || !P.isNumber(p.loaded))
      return;
    const m = p.loaded, b = p.lengthComputable ? p.total : void 0, v = Math.max(0, b != null ? Math.min(m, b) : m), E = Math.max(0, v - l), A = u(E);
    l = Math.max(l, v);
    const R = {
      loaded: v,
      total: b,
      progress: b ? v / b : void 0,
      bytes: E,
      rate: A || void 0,
      estimated: A && b ? (b - v) / A : void 0,
      event: p,
      lengthComputable: b != null,
      [n ? "download" : "upload"]: !0
    };
    e(R);
  }, o);
}, $d = (e, n) => {
  const o = e != null;
  return [
    (l) => n[0]({
      lengthComputable: o,
      total: e,
      loaded: l
    }),
    n[1]
  ];
}, zd = (e, n = P.asap) => (...o) => n(() => e(...o)), Ly = nn.hasStandardBrowserEnv ? /* @__PURE__ */ ((e) => (n) => (n = new URL(n, document.baseURI || nn.origin), e.protocol === n.protocol && e.host === n.host && e.port === n.port))(new URL(nn.origin)) : () => !0;
function Dy(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function Fy(e, n) {
  if (!n)
    return e;
  let o = e.length;
  for (; o > 0 && e.charCodeAt(o - 1) === 47; )
    o--;
  return o === 0 ? "/" + n.replace(/^[/\\\t\n\r]+/, "") : e.slice(0, o) + "/" + n.replace(/^\/+/, "");
}
const Uy = /^https?:(?!\/\/)/i;
function $y(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (n, o, l = "") => `${o}${l}${Ki}`);
}
function zy(e) {
  const n = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${Ki}@`), o = n.indexOf("#"), u = (o === -1 ? n : n.slice(0, o)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${Ki}`
  );
  return o === -1 ? u : `${u}#${$y(n.slice(o + 1))}`;
}
function Bd(e, n) {
  if (typeof e == "string") {
    const o = kp(e);
    if (Uy.test(o))
      throw new Rt(
        `Invalid URL ${JSON.stringify(zy(o))}: missing "//" after protocol`,
        Rt.ERR_INVALID_URL,
        n
      );
  }
}
function Mp(e, n, o, l) {
  Bd(n, l);
  let u = !Dy(n);
  return e && (u || o === !1) ? (Bd(e, l), Fy(e, n)) : n;
}
function By(e) {
  const n = [{ value: e }], o = /* @__PURE__ */ new WeakSet(), l = /* @__PURE__ */ new WeakSet();
  for (; n.length; ) {
    const { value: u, done: p } = n.pop();
    if (!P.isPlainObject(u) && !P.isArray(u)) continue;
    if (p) {
      o.delete(u);
      continue;
    }
    if (o.has(u))
      throw new Rt(
        "Circular reference detected in params",
        Rt.ERR_BAD_OPTION_VALUE
      );
    if (l.has(u)) continue;
    l.add(u), o.add(u), n.push({ value: u, done: !0 });
    const m = Object.keys(u);
    Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor && Object.getOwnPropertySymbols(u).forEach((b) => {
      const v = Object.getOwnPropertyDescriptor(u, b);
      v && v.enumerable && m.push(b);
    }), m.forEach((b) => {
      if (b === "__proto__" || b === "constructor" || b === "prototype") {
        const v = Object.getOwnPropertyDescriptor(u, b);
        v && P.hasOwnProp(v, "value") && n.push({ value: v.value });
      } else
        n.push({ value: u[b] });
    });
  }
}
const { propertyIsEnumerable: jy } = Object.prototype, jd = (e) => e instanceof kn ? { ...e } : e, gc = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
  Object.getOwnPropertySymbols(e).filter((n) => {
    const o = Object.getOwnPropertyDescriptor(e, n);
    return o && o.enumerable;
  })
) : Object.keys(e), qy = (e, n) => {
  const o = gc(e), l = gc(n);
  if (o.length === 0) return l;
  for (let u = 0, p = l.length; u < p; u++)
    jy.call(e, l[u]) || o.push(l[u]);
  return o;
};
function Hy(e, n) {
  const o = [], l = /* @__PURE__ */ new WeakMap(), u = {};
  function p(b, v) {
    if (!P.isPlainObject(v))
      return P.isArray(v) ? v.slice() : v;
    const E = P.isPlainObject(b) ? b : u;
    let A = l.get(v);
    if (A || (A = /* @__PURE__ */ new WeakMap(), l.set(v, A)), A.has(E)) return A.get(E);
    const R = {};
    return A.set(E, R), o.push({ base: E, source: v, result: R }), R;
  }
  const m = P.isUndefined(n) ? p(void 0, e) : p(e, n);
  for (; o.length; ) {
    const { base: b, source: v, result: E } = o.pop(), A = new Set(gc(b)), R = new Set(gc(v));
    (/* @__PURE__ */ new Set([...A, ...R])).forEach((W) => {
      if (W === "__proto__" || W === "constructor" || W === "prototype") return;
      const et = R.has(W), j = et ? v[W] : void 0, Z = (!et || P.isPlainObject(j)) && A.has(W) ? b[W] : void 0;
      E[W] = et ? p(Z, j) : p(void 0, Z);
    });
  }
  return By(m), m;
}
function xo(e, n, o, l) {
  return P.isPlainObject(e) && P.isPlainObject(n) ? P.merge.call({ caseless: l }, e, n) : P.isPlainObject(n) ? P.merge({}, n) : P.isArray(n) ? n.slice() : n;
}
function Ap(e, n, o, l) {
  if (P.isUndefined(n)) {
    if (!P.isUndefined(e))
      return xo(void 0, e, o, l);
  } else return xo(e, n, o, l);
}
function _u(e, n) {
  if (!P.isUndefined(n))
    return xo(void 0, n);
}
function je(e, n) {
  if (P.isUndefined(n)) {
    if (!P.isUndefined(e))
      return xo(void 0, e);
  } else return xo(void 0, n);
}
function Wy(e, n, o) {
  const l = P.hasOwnProp(n, "transitional") ? n.transitional : void 0;
  if (!P.isUndefined(l))
    if (P.isPlainObject(l)) {
      if (P.hasOwnProp(l, o))
        return l[o];
    } else
      return;
  const u = P.hasOwnProp(e, "transitional") ? e.transitional : void 0;
  if (P.isPlainObject(u) && P.hasOwnProp(u, o))
    return u[o];
}
function Hu(e, n, o, l, u) {
  if (P.hasOwnProp(u, o))
    return xo(e, n);
  if (P.hasOwnProp(l, o))
    return xo(void 0, e);
}
function Vy(e, n, o) {
  return Ap(jd(e), jd(n), o, !0);
}
const Ky = Object.freeze({
  __proto__: null,
  value: Object.prototype.hasOwnProperty,
  enumerable: !1,
  writable: !0,
  configurable: !0
}), qd = {
  url: _u,
  method: _u,
  data: _u,
  baseURL: je,
  transformRequest: je,
  transformResponse: je,
  params: Hy,
  paramsSerializer: je,
  timeout: je,
  timeoutErrorMessage: je,
  withCredentials: je,
  withXSRFToken: je,
  adapter: je,
  responseType: je,
  xsrfCookieName: je,
  xsrfHeaderName: je,
  onUploadProgress: je,
  onDownloadProgress: je,
  decompress: je,
  maxContentLength: je,
  maxBodyLength: je,
  beforeRedirect: je,
  transport: je,
  httpAgent: je,
  httpsAgent: je,
  cancelToken: je,
  socketPath: je,
  allowedSocketPaths: je,
  responseEncoding: je,
  validateStatus: Hu,
  headers: Vy
};
function vs(e, n) {
  return Tp(e, n, !1);
}
function Yy(e, n, o) {
  const l = Tp(e, n, !0);
  return l.url = o, l;
}
function Tp(e, n, o) {
  e = e || {}, n = n || {};
  const l = /* @__PURE__ */ Object.create(null);
  Object.defineProperty(l, "hasOwnProperty", Ky);
  const u = qy(e, n);
  for (let p = 0, m = u.length; p < m; p++) {
    const b = u[p];
    if (b === "__proto__" || b === "constructor" || b === "prototype" || o && b === "url") continue;
    const v = P.hasOwnProp(qd, b) ? qd[b] : Ap, E = P.hasOwnProp(e, b) ? e[b] : void 0, A = P.hasOwnProp(n, b) ? n[b] : void 0, R = v === Hu ? v(E, A, b, e, n) : v(E, A, b);
    P.isUndefined(R) && v !== Hu || (l[b] = R);
  }
  return P.hasOwnProp(n, "validateStatus") && P.isUndefined(n.validateStatus) && Wy(e, n, "validateStatusUndefinedResolves") === !1 && (P.hasOwnProp(e, "validateStatus") ? l.validateStatus = xo(void 0, e.validateStatus) : delete l.validateStatus), l;
}
const Gy = ["content-type", "content-length"];
function Xy(e, n, o) {
  if (o !== "content-only") {
    e.set(n);
    return;
  }
  Object.entries(n || {}).forEach(([l, u]) => {
    Gy.includes(l.toLowerCase()) && e.set(l, u);
  });
}
const Hd = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (n, o) => String.fromCharCode(parseInt(o, 16))
), Jy = (e) => Cp.read(e);
function Rp(e, n = Jy) {
  const o = vs({}, e), l = (W) => P.hasOwnProp(o, W) ? o[W] : void 0, u = l("data");
  let p = l("withXSRFToken");
  const m = l("xsrfHeaderName"), b = l("xsrfCookieName");
  let v = l("headers");
  const E = l("auth"), A = l("baseURL"), R = l("allowAbsoluteUrls"), S = l("url");
  if (o.headers = v = kn.from(v), o.url = gp(
    Mp(A, S, R, o),
    l("params"),
    l("paramsSerializer")
  ), E) {
    const W = P.getSafeProp(E, "username") || "", et = P.getSafeProp(E, "password") || "", j = l("transitional"), Z = j && P.hasOwnProp(j, "encodeBasicAuthUsername") && j.encodeBasicAuthUsername === !0;
    try {
      v.set(
        "Authorization",
        // Preserve legacy username bytes unless the caller opts in to UTF-8.
        "Basic " + btoa(
          (Z ? Hd(W) : W) + ":" + (et ? Hd(et) : "")
        )
      );
    } catch ($) {
      throw Rt.from($, Rt.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (P.isFormData(u)) {
    const W = P.getSafeProp(u, "getHeaders");
    nn.hasStandardBrowserEnv || nn.hasStandardBrowserWebWorkerEnv || P.isReactNative(u) ? v.setContentType(void 0) : P.isFunction(W) && Xy(v, W.call(u), l("formDataHeaderPolicy"));
  }
  if (nn.hasStandardBrowserEnv && (P.isFunction(p) && (p = p(o)), p === !0 || p == null && Ly(o.url))) {
    const et = m && b && n(b);
    et && v.set(m, et);
  }
  return o;
}
const Qy = typeof XMLHttpRequest < "u", Zy = Qy && function(e) {
  return new Promise(function(o, l) {
    let u;
    try {
      const G = nn.hasStandardBrowserEnv && typeof window < "u" && window.cookieStore;
      u = G && P.isFunction(G.get);
    } catch {
    }
    let p;
    const m = Rp(
      e,
      u ? (G) => (p = G, null) : void 0
    );
    let b = m.data;
    const v = kn.from(m.headers).normalize();
    let { responseType: E, onUploadProgress: A, onDownloadProgress: R } = m, S, W, et, j, Z, $, D;
    function J() {
      clearTimeout(W);
      try {
        Z && Z();
      } catch (G) {
        setTimeout(() => {
          throw G;
        });
      }
      try {
        $ && $();
      } catch (G) {
        setTimeout(() => {
          throw G;
        });
      }
      F && (j && F.removeEventListener("progress", j), F.upload && (et && F.upload.removeEventListener("progress", et), Z && F.upload.removeEventListener("loadend", Z))), m.cancelToken && m.cancelToken.unsubscribe(S), m.signal && m.signal.removeEventListener("abort", S);
    }
    let F = new XMLHttpRequest();
    F.open(m.method.toUpperCase(), m.url, !0), F.timeout = m.timeout;
    function rt(G) {
      if (!F)
        return;
      if (F.status === 0 && (vu(kp(m.url)) || vu(nn.origin)) !== "file" && !(F.responseURL && F.responseURL.startsWith("file:"))) {
        l(new Rt("Request aborted", Rt.ECONNABORTED, e, F)), J(), F = null;
        return;
      }
      try {
        G ? D && D(G) : $ && $();
      } catch (gt) {
        setTimeout(() => {
          throw gt;
        });
      }
      if (!F)
        return;
      const dt = kn.from(
        "getAllResponseHeaders" in F && F.getAllResponseHeaders()
      ), at = {
        data: !E || E === "text" || E === "json" ? F.responseText : F.response,
        status: F.status,
        statusText: F.statusText,
        headers: dt,
        config: e,
        request: F
      };
      xp(
        function(Mt) {
          o(Mt), J();
        },
        function(Mt) {
          l(Mt), J();
        },
        at
      ), F = null;
    }
    if ("onloadend" in F ? F.onloadend = rt : F.onreadystatechange = function() {
      !F || F.readyState !== 4 || F.status === 0 && !(F.responseURL && F.responseURL.startsWith("file:")) || setTimeout(rt);
    }, F.onabort = function() {
      F && (l(new Rt("Request aborted", Rt.ECONNABORTED, e, F)), J(), F = null);
    }, F.onerror = function(dt) {
      const st = dt && dt.message ? dt.message : "Network Error", at = new Rt(st, Rt.ERR_NETWORK, e, F);
      at.event = dt || null, l(at), J(), F = null;
    }, F.ontimeout = function() {
      if (!F) return;
      let dt = m.timeout ? "timeout of " + m.timeout + "ms exceeded" : "timeout exceeded";
      const st = m.transitional || pf;
      m.timeoutErrorMessage && (dt = m.timeoutErrorMessage), l(
        new Rt(
          dt,
          st.clarifyTimeoutError ? Rt.ETIMEDOUT : Rt.ECONNABORTED,
          e,
          F
        )
      ), J(), F = null;
    }, b === void 0 && v.setContentType(null), P.isUndefined(m.withCredentials) || (F.withCredentials = !!m.withCredentials), E && E !== "json" && (F.responseType = m.responseType), R && ([j, $, D] = mc(
      R,
      !0
    ), F.addEventListener("progress", j)), A && F.upload && ([et, Z] = mc(A), F.upload.addEventListener("progress", et), F.upload.addEventListener("loadend", Z)), m.cancelToken || m.signal) {
      if (S = (G) => {
        if (!F)
          return;
        l(!G || G.type ? new ul(null, e, F) : G);
        const dt = F;
        J(), F = null, dt.abort();
      }, m.cancelToken && m.cancelToken.subscribe(S), !F) return;
      m.signal && (m.signal.aborted ? S() : m.signal.addEventListener("abort", S));
    }
    if (!F) return;
    const nt = vu(m.url);
    if (nt && !nn.protocols.includes(nt)) {
      l(
        new Rt(
          "Unsupported protocol " + nt + ":",
          Rt.ERR_BAD_REQUEST,
          e
        )
      ), J();
      return;
    }
    const U = () => {
      F && ("setRequestHeader" in F && P.forEach(
        up(v),
        function(dt, st) {
          F.setRequestHeader(st, dt);
        }
      ), F.send(b || null));
    };
    if (p) {
      const G = typeof performance < "u" && P.isFunction(performance.now) ? () => performance.now() : Date.now, dt = F.timeout > 0 ? G() + Number(F.timeout) : void 0, st = () => {
        if (!F) return;
        const at = F;
        at.ontimeout(), at.abort();
      };
      if (dt !== void 0) {
        const at = () => {
          const gt = dt - G();
          gt > 0 ? W = setTimeout(at, Math.min(gt, 2147483647)) : st();
        };
        at();
      }
      Cp.readAsync(p).then((at) => {
        if (F) {
          if (dt !== void 0 && G() >= dt) {
            st();
            return;
          }
          if (at) {
            const gt = P.hasOwnProp(m, "xsrfHeaderName") && m.xsrfHeaderName;
            v.set(gt, at);
          }
          U();
        }
      }).catch((at) => {
        F && (l(Rt.from(at, null, e, F)), J(), F = null);
      });
    } else
      U();
  });
}, tv = (e, n) => {
  if (e = e ? e.filter(Boolean) : [], !n && !e.length)
    return;
  const o = new AbortController();
  let l = !1;
  const u = function(v) {
    if (!l) {
      l = !0, m();
      const E = v instanceof Error ? v : this.reason;
      o.abort(
        E instanceof Rt ? E : new ul(E instanceof Error ? E.message : E)
      );
    }
  };
  let p = n && setTimeout(() => {
    p = null, u(new Rt(`timeout of ${n}ms exceeded`, Rt.ETIMEDOUT));
  }, n);
  const m = () => {
    e && (p && clearTimeout(p), p = null, e.forEach((v) => {
      const E = P.getSafeProp(v, "unsubscribe");
      P.isFunction(E) ? E.call(v, u) : v.removeEventListener("abort", u);
    }), e = null);
  };
  e.forEach((v) => {
    if (!l) {
      if (v.aborted) {
        u.call(v);
        return;
      }
      v.addEventListener("abort", u, { once: !0 });
    }
  });
  const { signal: b } = o;
  return b.unsubscribe = () => P.asap(m), b;
}, ev = function* (e, n) {
  let o = e.byteLength;
  if (o < n) {
    yield e;
    return;
  }
  let l = 0, u;
  for (; l < o; )
    u = l + n, yield e.slice(l, u), l = u;
}, nv = async function* (e, n) {
  for await (const o of rv(e))
    yield* ev(o, n);
}, rv = async function* (e) {
  if (e[Symbol.asyncIterator]) {
    yield* e;
    return;
  }
  const n = e.getReader();
  try {
    for (; ; ) {
      const { done: o, value: l } = await n.read();
      if (o)
        break;
      yield l;
    }
  } finally {
    await n.cancel();
  }
}, Wd = (e, n, o, l) => {
  const u = nv(e, n);
  let p = 0, m, b = (v) => {
    m || (m = !0, l && l(v));
  };
  return new ReadableStream(
    {
      async pull(v) {
        try {
          const { done: E, value: A } = await u.next();
          if (E) {
            b(), v.close();
            return;
          }
          let R = A.byteLength;
          if (o) {
            let S = p += R;
            o(S);
          }
          v.enqueue(new Uint8Array(A));
        } catch (E) {
          throw u.return().catch(() => {
          }), b(E), E;
        }
      },
      cancel(v) {
        return b(v), u.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, So = `\r
`, Vd = (e) => String(e).replace(/\r\n|\r|\n/g, So), Kd = (e) => String(e).replace(
  /[\r\n"]/g,
  (n) => n === "\r" ? "%0D" : n === `
` ? "%0A" : "%22"
), Ja = (e, n) => {
  let o = 0;
  for (let l = 0; l < e.length; l++) {
    const u = e.charCodeAt(l);
    n && (u === 13 || u === 10) ? (u === 13 && e.charCodeAt(l + 1) === 10 && l++, o += 2) : u < 128 ? o++ : u < 2048 ? o += 2 : u >= 55296 && u <= 56319 && e.charCodeAt(l + 1) >= 56320 && e.charCodeAt(l + 1) <= 57343 ? (o += 4, l++) : o += 3;
  }
  return o;
};
class cc extends TypeError {
  constructor(n, o) {
    super(n), this.name = "FormDataError", this.reason = o;
  }
}
function iv(e, n, o, l, u) {
  if (!P.isFunction(n))
    throw new cc("Blob is not supported", "blob");
  if (!P.isString(u) || !/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(u) || / $/.test(u))
    throw new cc("Invalid multipart boundary", "boundary");
  const p = "--" + u + "--" + So;
  let m = p.length;
  const b = [], v = (A) => {
    if (m + A > o) throw l();
  };
  v(0);
  for (const [A, R] of e) {
    const S = P.isString(R), W = S ? Ja(R, !0) : R.size;
    if (!Number.isFinite(W) || W < 0)
      throw new cc("Unsupported FormData part size", "part");
    v(
      W + Ja(A, !0) + (!S && R.name ? Ja(R.name, !1) : 0) + (!S && R.type ? Ja(R.type, !1) : 0)
    );
    let et = "--" + u + So + 'Content-Disposition: form-data; name="' + Kd(Vd(A)) + '"';
    S || (et += '; filename="' + Kd(P.isString(R.name) ? R.name : "blob") + '"' + So + "Content-Type: " + String(R.type || "application/octet-stream").replace(/[\r\n]/g, "")), et += So + So;
    const j = Ja(et, !1) + W + So.length;
    v(j), m += j, b.push({ header: et, value: R, isString: S });
  }
  const E = [];
  for (const A of b)
    E.push(A.header, A.isString ? Vd(A.value) : A.value, So);
  return E.push(p), new n(E, { type: "multipart/form-data; boundary=" + u });
}
function ov(e, n, o, l, u) {
  if (!P.isFunction(n))
    throw new Rt("Blob is not supported", Rt.ERR_NOT_SUPPORT);
  if (u === void 0)
    if (P.isFunction(nn.generateString))
      u = "axios-" + nn.generateString(36, "0123456789abcdef");
    else {
      const p = P.global.crypto;
      if (!p || !P.isFunction(p.getRandomValues))
        throw new Rt("Random byte generation is not supported", Rt.ERR_NOT_SUPPORT);
      const m = new Uint8Array(18);
      p.getRandomValues(m), u = "axios-" + Array.from(m, (b) => ("0" + b.toString(16)).slice(-2)).join("");
    }
  try {
    return iv(e, n, o, l, u);
  } catch (p) {
    if (p instanceof cc) {
      const m = p.reason === "boundary" ? Rt.ERR_BAD_OPTION_VALUE : Rt.ERR_BAD_REQUEST;
      throw new Rt(p.message, m);
    }
    throw p;
  }
}
const Yd = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, Pp = (e, n, o) => n + 2 < o && Yd(e.charCodeAt(n + 1)) && Yd(e.charCodeAt(n + 2)), Gd = (e) => e <= 57 ? e - 48 : (e & 223) - 55, sv = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, av = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, lv = (e) => {
  const n = Math.floor(e / 4), o = e % 4;
  return n * 3 + (o === 2 ? 1 : o === 3 ? 2 : 0);
}, cv = (e) => {
  const n = e.length;
  let o = 0;
  return n > 0 && e.charCodeAt(n - 1) === 61 && (o++, n > 1 && e.charCodeAt(n - 2) === 61 && o++), Math.floor((n - o) * 3 / 4);
}, uv = (e) => {
  const n = e.length;
  let o = 0, l = 0, u = !1;
  for (let p = 0; p < n; p++) {
    let m = e.charCodeAt(p);
    if (m === 37 && Pp(e, p, n) && (m = Gd(e.charCodeAt(p + 1)) * 16 + Gd(e.charCodeAt(p + 2)), p += 2), !av(m)) {
      if (m === 61) {
        l++;
        continue;
      }
      if (!sv(m) || l > 0) {
        u = !0;
        continue;
      }
      o++;
    }
  }
  return u || l > 2 || l > 0 && (o + l) % 4 !== 0 || o % 4 === 1 ? cv(e) : lv(o);
}, fv = (e, n, o) => {
  if (!e || typeof e != "string" || !/^data:/i.test(e)) return 0;
  const l = e.indexOf(",");
  if (l < 0) return 0;
  const u = e.slice(5, l), p = e.slice(l + 1);
  if (o.test(u))
    return n(p);
  let b = 0;
  for (let v = 0, E = p.length; v < E; v++) {
    const A = p.charCodeAt(v);
    if (A === 37 && Pp(p, v, E))
      b += 1, v += 2;
    else if (A < 128)
      b += 1;
    else if (A < 2048)
      b += 2;
    else if (A >= 55296 && A <= 56319 && v + 1 < E) {
      const R = p.charCodeAt(v + 1);
      R >= 56320 && R <= 57343 ? (b += 4, v++) : b += 3;
    } else
      b += 3;
  }
  return b;
};
function dv(e) {
  const n = typeof e == "string" ? e.indexOf("#") : -1;
  return fv(
    n === -1 ? e : e.slice(0, n),
    uv,
    /; *base64[\t\n\f\r ]*$/i
  );
}
const gf = "1.23.0", Xd = 64 * 1024, Jd = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: aa } = P, hv = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (n, o) => String.fromCharCode(parseInt(o, 16))
), Qd = (e) => {
  if (!P.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, tc = (e, ...n) => {
  try {
    return !!e(...n);
  } catch {
    return !1;
  }
}, Zd = (e) => {
  if (!P.isString(e) || !/^multipart\/form-data(?:\s*;|$)/i.test(e.trim()))
    return;
  const n = kn.parseParameters(e);
  return P.hasOwnProp(n, "boundary") && n.boundary !== "" ? n.boundary : void 0;
}, Op = (e) => {
  try {
    if (e !== null && (typeof e == "object" || typeof e == "function")) {
      const n = e.then;
      aa(n) && n.call(e, void 0, P.noop);
    }
  } catch {
  }
}, pv = (e) => {
  if (e != null)
    try {
      const n = e.cancel;
      aa(n) && Op(n.call(e));
    } catch {
    }
}, mv = (e) => {
  const n = e.indexOf("://");
  let o = e;
  return n !== -1 && (o = o.slice(n + 3)), o.includes("@") || o.includes(":");
}, gv = (e) => {
  const n = P.global !== void 0 && P.global !== null ? P.global : globalThis, { ReadableStream: o, TextEncoder: l } = n;
  e = P.merge.call(
    {
      skipUndefined: !0
    },
    {
      Request: n.Request,
      Response: n.Response,
      Blob: n.Blob
    },
    e
  );
  const u = P.hasOwnProp(e, "fetch") ? e.fetch : void 0, { Request: p, Response: m, Blob: b } = e, v = u ? aa(u) : typeof fetch == "function", E = aa(p), A = aa(m);
  if (!v)
    return !1;
  const R = v && aa(o), S = v && (typeof l == "function" ? /* @__PURE__ */ ((J) => (F) => J.encode(F))(new l()) : async (J) => new Uint8Array(await new p(J).arrayBuffer())), W = E && R && tc(() => {
    let J = !1;
    const F = new p(nn.origin, {
      body: new o(),
      method: "POST",
      get duplex() {
        return J = !0, "half";
      }
    }), rt = F.headers.has("Content-Type");
    return F.body != null && Op(F.body.cancel()), J && !rt;
  }), et = A && R && tc(() => {
    const J = new m("").body;
    try {
      return P.isReadableStream(J);
    } finally {
      pv(J);
    }
  }), j = Object.assign(/* @__PURE__ */ Object.create(null), Jd);
  E && !tc(() => new p(nn.origin, j)) && (delete j.cache, tc(() => new p(nn.origin, j)) || (j.cache = Jd.cache));
  const Z = {
    stream: et && ((J) => J.body)
  };
  v && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((J) => {
    !Z[J] && (Z[J] = (F, rt) => {
      let nt = F && F[J];
      if (nt)
        return nt.call(F);
      throw new Rt(
        `Response type '${J}' is not supported`,
        Rt.ERR_NOT_SUPPORT,
        rt
      );
    });
  });
  const $ = async (J) => {
    if (J == null)
      return 0;
    if (P.isBlob(J))
      return J.size;
    if (P.isArrayBufferView(J) || P.isArrayBuffer(J))
      return J.byteLength;
    if (P.isURLSearchParams(J) && (J = J + ""), P.isString(J))
      return (await S(J)).byteLength;
  }, D = async (J, F) => {
    const rt = P.toFiniteNumber(J.getContentLength());
    return rt ?? $(F);
  };
  return async (J) => {
    let {
      url: F,
      method: rt,
      data: nt,
      signal: U,
      cancelToken: G,
      timeout: dt,
      onDownloadProgress: st,
      onUploadProgress: at,
      responseType: gt,
      headers: Mt,
      withCredentials: Ct = "same-origin",
      fetchOptions: $t,
      maxContentLength: Ut,
      maxBodyLength: ce,
      maxRedirects: Ge
    } = Rp(J);
    const _e = P.isNumber(Ut) && Ut > -1, Qt = P.isNumber(ce) && ce > -1, fe = (Zt) => P.hasOwnProp(J, Zt) ? J[Zt] : void 0;
    let Me = u || fetch;
    gt = gt ? (gt + "").toLowerCase() : "text";
    let Ft = tv(
      [U, G && G.toAbortSignal()],
      dt
    ), ge = null;
    const Yt = Ft && Ft.unsubscribe && (() => {
      Ft.unsubscribe();
    });
    let re, Ee = null, se = null;
    const ie = () => new Rt(
      "Request body larger than maxBodyLength limit",
      Rt.ERR_BAD_REQUEST,
      J,
      ge
    );
    try {
      let Zt;
      const we = fe("auth");
      if (we) {
        const qt = P.getSafeProp(we, "username") || "", de = P.getSafeProp(we, "password") || "";
        Zt = {
          username: qt,
          password: de
        };
      }
      let jt;
      if (mv(F)) {
        if (jt = new URL(F, nn.origin), !Zt && (jt.username || jt.password)) {
          const qt = Qd(jt.username), de = Qd(jt.password);
          Zt = {
            username: qt,
            password: de
          };
        }
        (jt.username || jt.password) && (jt.username = "", jt.password = "", F = jt.href);
      }
      if (Zt && (Mt.delete("authorization"), Mt.set(
        "Authorization",
        "Basic " + btoa(hv((Zt.username || "") + ":" + (Zt.password || "")))
      )), _e && jt && jt.protocol === "data:" && dv(jt.href) > Ut)
        throw new Rt(
          "maxContentLength size of " + Ut + " exceeded",
          Rt.ERR_BAD_RESPONSE,
          J,
          ge
        );
      const Ae = P.isSpecCompliantForm(nt) && kn.from(fe("headers")).getContentType(), zn = Zd(Ae);
      if (P.isSpecCompliantForm(nt) && rt !== "get" && rt !== "head" && (Qt || at && W || zn !== void 0) && (nt = ov(
        nt,
        b,
        Qt ? ce : 1 / 0,
        ie,
        zn
      ), Mt.setContentType(zn === void 0 ? nt.type : Ae), re = nt.size), Qt && rt !== "get" && rt !== "head") {
        const qt = await $(nt);
        if (typeof qt == "number" && isFinite(qt) && (re = qt, qt > ce))
          throw ie();
      }
      const fn = Qt && (P.isReadableStream(nt) || P.isStream(nt)), Cn = (qt, de, Te) => Wd(
        qt,
        Xd,
        (ft) => {
          if (Qt && ft > ce)
            throw Ee = ie();
          de && de(ft);
        },
        Te
      );
      if (W && rt !== "get" && rt !== "head" && (at || fn)) {
        if (re = re ?? await D(Mt, nt), re !== 0 || fn) {
          let qt = new p(F, {
            method: "POST",
            body: nt,
            duplex: "half"
          }), de;
          if (P.isFormData(nt) && (de = qt.headers.get("content-type")) && Mt.setContentType(de), qt.body) {
            const [Te, ft] = at && $d(
              re,
              mc(zd(at))
            ) || [];
            nt = Cn(qt.body, Te, ft);
          }
        }
      } else if (fn && !E && R && rt !== "get" && rt !== "head")
        nt = Cn(nt);
      else if (fn && E && !W && rt !== "get" && rt !== "head")
        throw new Rt(
          "Stream request bodies are not supported by the current fetch implementation",
          Rt.ERR_NOT_SUPPORT,
          J,
          ge
        );
      P.isString(Ct) || (Ct = Ct ? "include" : "omit");
      const Mn = E && "credentials" in p.prototype;
      P.isFormData(nt) && Zd(Mt.getContentType()) === void 0 && Mt.delete("content-type"), !nn.hasStandardBrowserEnv && !nn.hasStandardBrowserWebWorkerEnv && Mt.set("User-Agent", "axios/" + gf, !1);
      const ze = $t == null ? $t : Object.assign(/* @__PURE__ */ Object.create(null), $t);
      ze && (delete ze.body, delete ze.headers, delete ze.method, delete ze.signal, delete ze.duplex, delete ze.credentials);
      const N = Object.assign(/* @__PURE__ */ Object.create(null), ze, {
        signal: Ft,
        method: rt.toUpperCase(),
        headers: up(Mt.normalize()),
        body: nt,
        duplex: "half",
        credentials: Mn ? Ct : void 0
      });
      E && (P.forEach(j, (qt, de) => {
        N[de] === void 0 && (N[de] = qt);
      }), N.signal === void 0 && (N.signal = null), N.body === void 0 && (N.body = null)), Ge === 0 && (N.redirect = "manual", ze && (ze.redirect = "manual")), ge = E && new p(F, N);
      let z = await (E ? Me(ge, ze) : Me(F, N));
      const ut = kn.from(z.headers);
      if (_e) {
        const qt = P.toFiniteNumber(ut.getContentLength());
        if (qt != null && qt > Ut)
          throw new Rt(
            "maxContentLength size of " + Ut + " exceeded",
            Rt.ERR_BAD_RESPONSE,
            J,
            ge
          );
      }
      const Nt = et && (gt === "stream" || gt === "response");
      if (et && z.body && (st || _e || Nt && Yt)) {
        const qt = {};
        ["status", "statusText", "headers"].forEach((ae) => {
          qt[ae] = z[ae];
        });
        const de = P.toFiniteNumber(ut.getContentLength()), [Te, ft] = st && $d(
          de,
          mc(zd(st), !0)
        ) || [];
        let kt = 0;
        const Oe = (ae) => {
          if (_e && (kt = ae, kt > Ut))
            throw se = new Rt(
              "maxContentLength size of " + Ut + " exceeded",
              Rt.ERR_BAD_RESPONSE,
              J,
              ge
            );
          Te && Te(ae);
        };
        z = new m(
          Wd(z.body, Xd, Oe, () => {
            ft && ft(), Yt && Yt();
          }),
          qt
        );
      }
      gt = gt || "text";
      let Gt = await Z[P.findKey(Z, gt) || "text"](
        z,
        J
      );
      if (_e && !et && !Nt) {
        let qt;
        if (Gt != null && (typeof Gt.byteLength == "number" ? qt = Gt.byteLength : typeof Gt.size == "number" ? qt = Gt.size : typeof Gt == "string" && (qt = typeof l == "function" ? new l().encode(Gt).byteLength : Gt.length)), typeof qt == "number" && qt > Ut)
          throw new Rt(
            "maxContentLength size of " + Ut + " exceeded",
            Rt.ERR_BAD_RESPONSE,
            J,
            ge
          );
      }
      return !Nt && Yt && Yt(), await new Promise((qt, de) => {
        xp(qt, de, {
          data: Gt,
          headers: kn.from(z.headers),
          status: z.status,
          statusText: z.statusText,
          config: J,
          request: ge
        });
      });
    } catch (Zt) {
      if (Yt && Yt(), Ft && Ft.aborted && Ft.reason instanceof Rt) {
        const we = Ft.reason;
        throw we.config = J, ge && (we.request = ge), Zt !== we && Object.defineProperty(we, "cause", {
          __proto__: null,
          value: Zt,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), we;
      }
      if (Ee)
        throw ge && !Ee.request && (Ee.request = ge), Ee;
      if (se)
        throw se;
      if (Zt instanceof Rt)
        throw ge && !Zt.request && (Zt.request = ge), Zt;
      if (Zt && Zt.name === "TypeError" && /Load failed|fetch/i.test(Zt.message)) {
        const we = new Rt(
          "Network Error",
          Rt.ERR_NETWORK,
          J,
          ge,
          Zt && Zt.response
        );
        throw Object.defineProperty(we, "cause", {
          __proto__: null,
          value: Zt.cause || Zt,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), we;
      }
      throw Rt.from(Zt, Zt && Zt.code, J, ge, Zt && Zt.response);
    }
  };
}, bv = /* @__PURE__ */ new Map(), Np = /* @__PURE__ */ new WeakSet(), yv = (e) => {
  const n = gv(e);
  return n && Np.add(n), n;
}, vv = (e) => Np.has(e), Ip = (e) => {
  const n = /* @__PURE__ */ Object.create(null), o = e && P.hasOwnProp(e, "env") && e.env;
  ["fetch", "Request", "Response", "Blob"].forEach((W) => {
    o && P.hasOwnProp(o, W) && (n[W] = o[W]);
  });
  const { fetch: l, Request: u, Response: p, Blob: m } = n, b = [u, p, l, m];
  let v = b.length, E = v, A, R, S = bv;
  for (; E--; )
    A = b[E], R = S.get(A), R === void 0 && S.set(A, R = E ? /* @__PURE__ */ new Map() : yv(n)), S = R;
  return R;
};
Ip();
const tl = {
  http: my,
  xhr: Zy,
  fetch: {
    get: Ip
  }
};
P.forEach(tl, (e, n) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: n });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: n });
  }
});
const th = (e) => `- ${e}`, _v = (e) => P.isFunction(e) || e === null || e === !1;
function wv(e, n) {
  e = P.isArray(e) ? e : [e];
  const { length: o } = e;
  let l, u;
  const p = {};
  for (let m = 0; m < o; m++) {
    l = e[m];
    let b;
    if (u = l, !_v(l) && (u = tl[(b = String(l)).toLowerCase()], u === void 0))
      throw new Rt(`Unknown adapter '${b}'`);
    if (u && (P.isFunction(u) || (u = u.get(n))))
      break;
    p[b || "#" + m] = u;
  }
  if (!u) {
    const m = Object.entries(p).map(
      ([v, E]) => `adapter ${v} ` + (E === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let b = o ? m.length > 1 ? `since :
` + m.map(th).join(`
`) : " " + th(m[0]) : "as no adapter specified";
    throw new Rt(
      "There is no suitable adapter to dispatch the request " + b,
      Rt.ERR_NOT_SUPPORT
    );
  }
  return u;
}
function Ev(e) {
  return !!e && (e === tl.xhr || e === tl.http || vv(e));
}
const el = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: wv,
  /**
   * Check whether a resolved adapter is a built-in one.
   * @type {Function}
   */
  isBuiltinAdapter: Ev,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: tl
};
function Lp(e, n) {
  const o = P.getSafeProp(e, "url");
  if (o != null || P.getSafeProp(e, "baseURL"))
    return;
  const l = n(), u = el.adapters.http;
  if (!(u && l === u && P.getSafeProp(e, "socketPath")) && el.isBuiltinAdapter(l))
    throw new Rt(
      `Invalid URL: url cannot be ${o === null ? "null" : "undefined"} when baseURL is not set`,
      Rt.ERR_INVALID_URL,
      e
    );
}
function wu(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new ul(null, e);
}
function Sv() {
  return typeof performance < "u" && P.isFunction(performance.now) ? () => performance.now() : Date.now;
}
function eh(e, n) {
  return Math.max(0, Math.round(e() - n));
}
function Eu(e) {
  const n = P.toSafeFlatObject(e);
  if (wu(n), n.headers = kn.from(P.getSafeProp(n, "headers")), n.data = yu.call(n, n.transformRequest), ["post", "put", "patch"].indexOf(n.method) !== -1) {
    const p = n.data;
    n.headers.setContentType(
      P.isBlob(p) || P.isFile(p) ? p.type || "application/octet-stream" : "application/x-www-form-urlencoded",
      !1
    );
  }
  const o = el.getAdapter(n.adapter || ha.adapter, n);
  Lp(n, () => o);
  const l = Sv(), u = l();
  return o(n).then(
    function(m) {
      wu(n), m.duration = eh(l, u), n.response = m;
      try {
        m.data = yu.call(n, n.transformResponse, m);
      } finally {
        delete n.response;
      }
      return m.headers = kn.from(m.headers), m;
    },
    function(m) {
      if (!Sp(m) && (wu(n), m && m.response)) {
        m.response.duration = eh(l, u), n.response = m.response;
        try {
          m.response.data = yu.call(
            n,
            n.transformResponse,
            m.response
          );
        } finally {
          delete n.response;
        }
        m.response.headers = kn.from(m.response.headers);
      }
      return Promise.reject(m);
    }
  );
}
const Tc = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, n) => {
  Tc[e] = function(l) {
    return typeof l === e || "a" + (n < 1 ? "n " : " ") + e;
  };
});
const nh = {};
Tc.transitional = function(n, o, l) {
  function u(p, m) {
    return "[Axios v" + gf + "] Transitional option '" + p + "'" + m + (l ? ". " + l : "");
  }
  return (p, m, b) => {
    if (n === !1)
      throw new Rt(
        u(m, " has been removed" + (o ? " in " + o : "")),
        Rt.ERR_DEPRECATED
      );
    return o && !nh[m] && (nh[m] = !0, console.warn(
      u(
        m,
        " has been deprecated since v" + o + " and will be removed in the near future"
      )
    )), n ? n(p, m, b) : !0;
  };
};
Tc.spelling = function(n) {
  return (o, l) => (console.warn(`${l} is likely a misspelling of ${n}`), !0);
};
function xv(e, n, o) {
  if (typeof e != "object" || e === null)
    throw new Rt("options must be an object", Rt.ERR_BAD_OPTION_VALUE);
  const l = Object.keys(e);
  let u = l.length;
  for (; u-- > 0; ) {
    const p = l[u], m = Object.prototype.hasOwnProperty.call(n, p) ? n[p] : void 0;
    if (m) {
      const b = e[p], v = b === void 0 || m(b, p, e);
      if (v !== !0)
        throw new Rt(
          "option " + p + " must be " + v,
          Rt.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (o !== !0)
      throw new Rt("Unknown option " + p, Rt.ERR_BAD_OPTION);
  }
}
const uc = {
  assertOptions: xv,
  validators: Tc
}, xn = uc.validators, Su = (e) => {
  if (e == null || P.isPlainObject(e) || e instanceof kn)
    return !0;
  try {
    return P.isObject(e) && P.getSafeProp(e, Symbol.toStringTag) === "AxiosHeaders" && [
      "toJSON",
      "set",
      "get",
      "has",
      "delete",
      "clear",
      "normalize",
      "concat",
      "toString",
      Symbol.iterator
    ].every((n) => P.isFunction(P.getSafeProp(e, n)));
  } catch {
    return !1;
  }
};
let ms = class {
  constructor(n) {
    this.defaults = n || {}, this.interceptors = {
      request: new Dd(),
      response: new Dd()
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
  async request(n, o) {
    try {
      return await this._request(n, o);
    } catch (l) {
      if (l instanceof Error)
        try {
          let u = {};
          Error.captureStackTrace ? Error.captureStackTrace(u) : u = new Error();
          const p = u.stack;
          let m = "";
          if (typeof p == "string") {
            const b = p.indexOf(`
`);
            m = b === -1 ? "" : p.slice(b + 1);
          }
          if (!l.stack)
            l.stack = m;
          else if (m) {
            const b = m.indexOf(`
`), v = b === -1 ? -1 : m.indexOf(`
`, b + 1), E = v === -1 ? m : m.slice(v + 1), A = String(l.stack), R = hy(l, A), S = R === -1 ? A : A.slice(0, R), W = R === -1 ? "" : A.slice(R);
            S.endsWith(E) || (l.stack = S + `
` + m + W);
          }
        } catch {
        }
      throw l;
    }
  }
  _request(n, o) {
    typeof n == "string" ? o = Yy(
      this.defaults,
      P.isObject(o) || P.isFunction(o) ? o : {},
      n
    ) : o = vs(this.defaults, n || {});
    const { transitional: l, paramsSerializer: u, headers: p } = o;
    l !== void 0 && uc.assertOptions(
      l,
      {
        silentJSONParsing: xn.transitional(xn.boolean),
        forcedJSONParsing: xn.transitional(xn.boolean),
        clarifyTimeoutError: xn.transitional(xn.boolean),
        legacyInterceptorReqResOrdering: xn.transitional(xn.boolean),
        advertiseZstdAcceptEncoding: xn.transitional(xn.boolean),
        validateStatusUndefinedResolves: xn.transitional(xn.boolean),
        encodeBasicAuthUsername: xn.transitional(xn.boolean)
      },
      !1
    ), u != null && (P.isFunction(u) ? o.paramsSerializer = {
      serialize: u
    } : uc.assertOptions(
      u,
      {
        encode: xn.function,
        serialize: xn.function
      },
      !0
    )), o.allowAbsoluteUrls !== void 0 || (P.hasOwnProp(this.defaults, "allowAbsoluteUrls") && this.defaults.allowAbsoluteUrls !== void 0 ? o.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : o.allowAbsoluteUrls = !0), uc.assertOptions(
      o,
      {
        baseUrl: xn.spelling("baseURL"),
        withXsrfToken: xn.spelling("withXSRFToken"),
        serializeErrorResponse: xn.boolean
      },
      !0
    ), o.method = (P.getSafeProp(o, "method") || P.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    const m = P.getSafeProp(p, "common"), b = P.getSafeProp(p, o.method), v = p && P.merge(
      Su(m) ? m : void 0,
      Su(b) ? b : void 0
    );
    p && P.forEach(Ep.concat("common"), (Z) => {
      Su(P.getSafeProp(p, Z)) && delete p[Z];
    }), o.headers = kn.concat(v, p);
    const E = [];
    let A = !0;
    this.interceptors.request.forEach(function($) {
      if (typeof $.runWhen == "function" && $.runWhen(o) === !1)
        return;
      A = A && $.synchronous;
      const D = o.transitional || pf;
      D && D.legacyInterceptorReqResOrdering ? E.unshift($.fulfilled, $.rejected) : E.push($.fulfilled, $.rejected);
    });
    const R = [];
    this.interceptors.response.forEach(function($) {
      R.push($.fulfilled, $.rejected);
    });
    let S, W = 0, et;
    if (!A) {
      const Z = [Eu.bind(this), void 0];
      for (Z.unshift(...E), Z.push(...R), et = Z.length, S = Promise.resolve(o); W < et; )
        S = S.then(Z[W++], Z[W++]);
      return S;
    }
    et = E.length;
    let j = o;
    for (; W < et; ) {
      const Z = E[W++], $ = E[W++];
      try {
        j = Z ? Z(j) : j;
      } catch (D) {
        if (!$) {
          S = Promise.reject(D);
          break;
        }
        try {
          const J = $.call(this, D);
          P.isThenable(J) && (S = Promise.resolve(J).then(
            () => Eu.call(this, j)
          ));
        } catch (J) {
          S = Promise.reject(J);
        }
        break;
      }
    }
    if (!S)
      try {
        S = Eu.call(this, j);
      } catch (Z) {
        S = Promise.reject(Z);
      }
    for (W = 0, et = R.length; W < et; )
      S = S.then(R[W++], R[W++]);
    return S;
  }
  getUri(n) {
    n = vs(this.defaults, n), Lp(
      n,
      () => el.getAdapter(n.adapter || ha.adapter, n)
    );
    const o = Mp(n.baseURL, n.url, n.allowAbsoluteUrls, n);
    return gp(o, n.params, n.paramsSerializer);
  }
};
P.forEach(["delete", "get", "head", "options"], function(n) {
  ms.prototype[n] = async function(o, l) {
    return this.request(
      vs(l || {}, {
        method: n,
        url: o,
        data: l && P.hasOwnProp(l, "data") ? l.data : void 0
      })
    );
  };
});
P.forEach(["post", "put", "patch", "query"], function(n) {
  function o(l) {
    return async function(p, m, b) {
      return this.request(
        vs(b || {}, {
          method: n,
          headers: l ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: p,
          data: m
        })
      );
    };
  }
  ms.prototype[n] = o(), n !== "query" && (ms.prototype[n + "Form"] = o(!0));
});
let kv = class Dp {
  constructor(n) {
    if (typeof n != "function")
      throw new TypeError("executor must be a function.");
    let o;
    this.promise = new Promise(function(p) {
      o = p;
    });
    const l = this;
    this.promise.then((u) => {
      if (!l._listeners) return;
      let p = l._listeners.length;
      for (; p-- > 0; )
        l._listeners[p](u);
      l._listeners = null;
    }), this.promise.then = (u) => {
      let p;
      const m = new Promise((b) => {
        l.subscribe(b), p = b;
      }).then(u);
      return m.cancel = function() {
        l.unsubscribe(p);
      }, m;
    }, n(function(p, m, b) {
      l.reason || (l.reason = new ul(p, m, b), o(l.reason));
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
    const o = this._listeners.indexOf(n);
    o !== -1 && this._listeners.splice(o, 1);
  }
  toAbortSignal() {
    const n = new AbortController(), o = (l) => {
      n.abort(l);
    };
    return this.subscribe(o), n.signal.unsubscribe = () => this.unsubscribe(o), n.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let n;
    return {
      token: new Dp(function(u) {
        n = u;
      }),
      cancel: n
    };
  }
};
function Cv(e) {
  return function(o) {
    return e.apply(null, o);
  };
}
function Mv(e) {
  return P.isObject(e) && e.isAxiosError === !0;
}
const fc = {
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
Object.entries(fc).forEach(([e, n]) => {
  fc[n] === void 0 && (fc[n] = e);
});
function Fp(e) {
  const n = new ms(e), o = np(ms.prototype.request, n);
  return P.extend(o, ms.prototype, n, { allOwnKeys: !0 }), P.extend(o, n, null, { allOwnKeys: !0 }), o.create = function(u) {
    return Fp(vs(e, u));
  }, o;
}
const un = Fp(ha);
un.Axios = ms;
un.CanceledError = ul;
un.CancelToken = kv;
un.isCancel = Sp;
un.VERSION = gf;
un.toFormData = Ac;
un.AxiosError = Rt;
un.Cancel = un.CanceledError;
un.all = function(n) {
  return Promise.all(n);
};
un.spread = Cv;
un.isAxiosError = Mv;
un.mergeConfig = vs;
un.AxiosHeaders = kn;
un.formToJSON = (e) => wp(P.isHTMLForm(e) ? new FormData(e) : e);
un.getAdapter = el.getAdapter;
un.HttpStatusCode = fc;
un.default = un;
const {
  Axios: gS,
  AxiosError: bS,
  CanceledError: yS,
  isCancel: vS,
  CancelToken: _S,
  VERSION: wS,
  all: ES,
  Cancel: SS,
  isAxiosError: xS,
  spread: kS,
  toFormData: CS,
  AxiosHeaders: MS,
  HttpStatusCode: AS,
  formToJSON: TS,
  getAdapter: RS,
  mergeConfig: PS,
  create: OS
} = un, Rc = un.create({
  withCredentials: !0,
  timeout: 18e4,
  // Add a timeout of 3 minutes
  headers: {
    "Content-Type": "application/json"
  }
});
function rh() {
  const e = "csrftoken=", o = decodeURIComponent(document.cookie).split(";");
  for (let l of o)
    if (l = l.trim(), l.indexOf(e) === 0)
      return l.substring(e.length);
  return "";
}
Rc.interceptors.request.use(
  (e) => e,
  (e) => Promise.reject(e)
);
Rc.interceptors.response.use(
  (e) => e,
  (e) => {
    if (e.response)
      switch (e.response.status) {
        case 401:
          console.error("Unauthorized: Please log in", e.response.data);
          break;
        case 403:
          console.error(
            "Forbidden: You don't have permission",
            e.response.data
          );
          break;
        case 404:
          console.error(
            "Not Found: The requested resource doesn't exist",
            e.response.data
          );
          break;
        case 422:
          console.error("Validation Error:", e.response.data);
          break;
        case 500:
          console.error(
            "Server Error: Please try again later",
            e.response.data
          );
          break;
        default:
          console.error(
            `Error ${e.response.status}: ${e.response.data}`
          );
      }
    else e.request ? console.error("Network Error: No response received") : console.error("Request Error:", e.message);
    return Promise.reject(e);
  }
);
function ih(e, n = {}) {
  const o = $u(e), l = yn(null), u = yn(null), p = yn(!0), m = Rc.get(o, {
    headers: n
  }).then((b) => (u.value = b.data, p.value = !1, { loading: p, backendError: l, responseData: u })).catch((b) => (l.value = b, p.value = !1, { loading: p, backendError: l, responseData: u }));
  return {
    loading: p,
    backendError: l,
    responseData: u,
    then: (b, v) => m.then(b, v)
  };
}
function oh(e, n, o = {}) {
  const l = $u(e), u = yn(null), p = yn(null), m = yn(!0), b = Rc.post(l, $u(n), {
    headers: o
  }).then((v) => (p.value = v.data, m.value = !1, { loading: m, backendError: u, responseData: p })).catch((v) => (u.value = v, m.value = !1, { loading: m, backendError: u, responseData: p }));
  return {
    loading: m,
    backendError: u,
    responseData: p,
    then: (v, E) => b.then(v, E)
  };
}
const oa = {
  async wspost(e, n, o = {}) {
    const l = {
      Authorization: "Bearer " + window.service_token
    }, { loading: u, backendError: p, responseData: m } = await oh(
      window.service_url + e,
      n,
      { ...l, ...o }
    );
    if (p.value)
      throw new Error(p.value);
    return { loading: u, responseData: m };
  },
  async wsget(e, n = {}) {
    const o = {
      Authorization: "Bearer " + window.service_token
    }, { loading: l, backendError: u, responseData: p } = await ih(
      window.service_url + e,
      { ...o, ...n }
    );
    if (u.value)
      throw new Error(u.value);
    return { loading: l, responseData: p };
  },
  async post(e, n, o = {}) {
    const l = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": rh(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: u, backendError: p, responseData: m } = await oh(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      n,
      { ...l, ...o }
    );
    if (p.value)
      throw new Error(p.value);
    return { loading: u, responseData: m };
  },
  async get(e, n = {}) {
    const o = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": rh(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: l, backendError: u, responseData: p } = await ih(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      { ...o, ...n }
    );
    if (u.value)
      throw new Error(u.value);
    return { loading: l, responseData: p };
  }
}, xu = (e) => e && typeof e == "object" && !Array.isArray(e), Wu = (e, ...n) => {
  if (!n.length) return e;
  const o = n.shift();
  if (xu(e) && xu(o))
    for (const l in o)
      xu(o[l]) ? (e[l] || Object.assign(e, { [l]: {} }), Wu(e[l], o[l])) : Object.assign(e, { [l]: o[l] });
  return Wu(e, ...n);
}, Av = Wu(
  {},
  { de: {
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Fehler" } },
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bedarfs-Ausreißer" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Offene Aufträge" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Alle Bestellungen" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prognose gesamt" } },
    "planned orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geplante Aufträge" } },
    "planned net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geplante Netto Vorschau" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Vergangene Prognose" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Rückstand" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Plan" } },
    "Forecast editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prognose bearbeiten" } },
    "The forecast editor could not be loaded.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "The forecast editor could not be loaded." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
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
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automatisch" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Konstant" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Trend" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saisonal" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Periodisch" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Gleitender Mittelwert" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manuell" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Selected forecast method" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Geschätzter Prognosefehler" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bestellunganpassung" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prognose Basis" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prognose überschreiben" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prognose Netto" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Prognose verbraucht" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bearbeiten" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Übernehmen" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Aktualisieren" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Überschreibungsmaßnahme" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "von" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bis" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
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
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Geben Sie Ihre Suchbegriffe ein" } },
    "Unable to fetch forecast data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to fetch forecast data" } },
    "API Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "API Error" } },
    Description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Description" } },
    warning: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Warnung" } },
    "⚠️ No data received from API": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "⚠️ No data received from API" } },
    "Error in forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error in forecast changes" } },
    "Unable to apply forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to apply forecast changes" } },
    "Unable to save preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to save preferences" } }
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
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error" } },
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Demanda atípica" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pedidos abiertas" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de pedidos" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "planificación total" } },
    "planned orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pedidos planificadas" } },
    "planned net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pronóstico neto planificado" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "planificación pasado" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "atraso" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "plan" } },
    "Forecast editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Editor de pronóstico" } },
    "The forecast editor could not be loaded.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "The forecast editor could not be loaded." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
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
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automático" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Constante" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tendencia" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Estacional" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Intermitente" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Media móvil" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manual" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Método de pronóstico seleccionado" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error de pronóstico estimado" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ajuste pedidos" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pronóstico base" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pronóstico anulado" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pronóstico neto" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pronóstico consumido" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "editar" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Actualizar" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "medida de sobrescritura" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "desde" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "hasta" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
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
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Introduzca un valor completo." } },
    "Unable to fetch forecast data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to fetch forecast data" } },
    "API Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "API Error" } },
    Description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Description" } },
    warning: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "advertencia" } },
    "⚠️ No data received from API": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "⚠️ No data received from API" } },
    "Error in forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error in forecast changes" } },
    "Unable to apply forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to apply forecast changes" } },
    "Unable to save preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to save preferences" } }
  } },
  { fr: {
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erreur" } },
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exception de la demande" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordres ouverts" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total des ordres" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prévision totale" } },
    "planned orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "commandes planifiées" } },
    "planned net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "demande nette planifiée" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prévision passée" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "backlog" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "plan" } },
    "Forecast editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Editeur de prévision" } },
    "The forecast editor could not be loaded.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "The forecast editor could not be loaded." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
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
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automatique" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Constant" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tendance" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Saisonnal" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Intermittent" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Moyenne mobile" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manuel" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sélectionner la méthode de calcul de prévisions" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erreur de prévision estimée" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ajustement des commandes" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prévision de base" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ajustement de prévision" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prévision nette" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prévision consommée" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "modifier" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Appliquer" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Mettre à jour" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sélectionner une mesure" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "de" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "jusqu'à" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Positionner à" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Augmenter de" } },
    "Save changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Enregistrer les modifications" } },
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
    "item-location": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "article-emplacement" } },
    "new item comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nouveau commentaire pièce" } },
    "new item-location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nouveau commentaire emplacement-pièce" } },
    "new location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nouveau commentaire emplacement" } },
    "new customer comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nouveau commentaire client" } },
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Entrez vos commentaires ici..." } },
    "Unable to fetch forecast data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to fetch forecast data" } },
    "API Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "API Error" } },
    Description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Description" } },
    warning: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "avertissement" } },
    "⚠️ No data received from API": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "⚠️ No data received from API" } },
    "Error in forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error in forecast changes" } },
    "Unable to apply forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to apply forecast changes" } },
    "Unable to save preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to save preferences" } }
  } },
  { he: {
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שגיאה" } },
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ביקוש קיצוני" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הזמנות פתוחות" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סה\\" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סה\\" } },
    "planned orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הזמנות מתוכננות" } },
    "planned net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תחזית נטו מתוכננת" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "past forecast" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "צבר" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תכנון" } },
    "Forecast editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "עורך תחזית" } },
    "The forecast editor could not be loaded.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "The forecast editor could not be loaded." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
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
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אוטומטי" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "קבוע" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מגמה" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "עונתי" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "לסירוגין" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ממוצע נע" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ידני" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שיטת התחזית שנבחרה" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Estimated forecast error" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "התאמת הזמנות" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תחזית בסיס" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "דריסת תחזית" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תחזית נטו" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תחזית נצרכת" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בחירת %s" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "-מ" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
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
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הכנס את מונחי החיפוש" } },
    "Unable to fetch forecast data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to fetch forecast data" } },
    "API Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "API Error" } },
    Description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Description" } },
    warning: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אזהרה" } },
    "⚠️ No data received from API": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "⚠️ No data received from API" } },
    "Error in forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error in forecast changes" } },
    "Unable to apply forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to apply forecast changes" } },
    "Unable to save preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to save preferences" } }
  } },
  { hr: {
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error" } },
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Demand outlier" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "otvorene narudžbe" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ukupno narudžbi" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ukupno prognozirano" } },
    "planned orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "planirane narudžbe" } },
    "planned net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "planirana neto prognoza" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "past forecast" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "zaostatak" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Plan" } },
    "Forecast editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uređivač prognoze" } },
    "The forecast editor could not be loaded.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "The forecast editor could not be loaded." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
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
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automatski" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Stalno" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Trend" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sezonski" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Isprekidano" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Pomični prosjek" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ručno" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Selected forecast method" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Estimated forecast error" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prilagodba narudžbi" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vremenska prognoza" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "override prognoze" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "netto prognoza" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prognoza, potrošeno" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Datum/vrijeme" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odaberi %s" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "od" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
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
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unesite kompletnu vrijednost." } },
    "Unable to fetch forecast data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to fetch forecast data" } },
    "API Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "API Error" } },
    Description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Description" } },
    warning: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "upozorenje" } },
    "⚠️ No data received from API": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "⚠️ No data received from API" } },
    "Error in forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error in forecast changes" } },
    "Unable to apply forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to apply forecast changes" } },
    "Unable to save preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to save preferences" } }
  } },
  { it: {
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Errore" } },
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Deviazione della domanda" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordini aperti" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordini totali" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsione totale" } },
    "planned orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordini pianificati" } },
    "planned net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsione netta pianificata" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forecast passato" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "backlog" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "piano" } },
    "Forecast editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Editor delle previsioni" } },
    "The forecast editor could not be loaded.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "The forecast editor could not be loaded." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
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
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automatico" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Costante [procedura di previsione]" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tendenza" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Stagionale" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Intermittente" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Media mobile" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manuale" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Metodo di previsione selezionato" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Errore di previsione stimato" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "adattamento degli ordini" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forecast baseline" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsione prevalente" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsione netta" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsione consumata" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "modifica" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Applica" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Aggiorna" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "misura" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "da" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "a" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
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
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Inserisci un valore completo." } },
    "Unable to fetch forecast data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to fetch forecast data" } },
    "API Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "API Error" } },
    Description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Description" } },
    warning: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "attenzione" } },
    "⚠️ No data received from API": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "⚠️ No data received from API" } },
    "Error in forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error in forecast changes" } },
    "Unable to apply forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to apply forecast changes" } },
    "Unable to save preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to save preferences" } }
  } },
  { ja: {
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "エラー" } },
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Demand outlier" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "注文を開く" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "注文の合計" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "合計予測" } },
    "planned orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "計画済みオーダー" } },
    "planned net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "計画済みのトータル予測" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "past forecast" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "バックログ" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "計画" } },
    "Forecast editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "予測エディタ" } },
    "The forecast editor could not be loaded.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "The forecast editor could not be loaded." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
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
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "自動" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "一定" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "傾向" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "季節の" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "断続する" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "移動平均" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "マニュアル" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "選択された予測方式" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "予測の誤差を見積もり" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "注文の修正" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ベースライン予測" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "予測を上書き" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "正味予測" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "消費された予測" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "編集" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "更新" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s を選択" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "から" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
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
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "すべての値を入力してください。" } },
    "Unable to fetch forecast data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to fetch forecast data" } },
    "API Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "API Error" } },
    Description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Description" } },
    warning: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "警告" } },
    "⚠️ No data received from API": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "⚠️ No data received from API" } },
    "Error in forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error in forecast changes" } },
    "Unable to apply forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to apply forecast changes" } },
    "Unable to save preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to save preferences" } }
  } },
  { nl: {
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Fout" } },
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exceptionele vraag" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "open orders" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "totale orders" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "totale forecast" } },
    "planned orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geplande orders" } },
    "planned net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ingeplande netto forecast" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "historische forecast" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "achterstand" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "plan" } },
    "Forecast editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Forecast editor" } },
    "The forecast editor could not be loaded.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "The forecast editor could not be loaded." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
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
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automatisch" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Constant" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Trend" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Seizoensgebonden" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Intermitterend" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Voortschrijdend gemiddelde" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manueel" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Geselecteerde forecastmethode" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Geschatte forecast error" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "order correctie" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forecast baseline" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forecast override" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "netto forecast" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geconsumeerde forecast" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uitvoeren" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "selecteer measure" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "van" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tot" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update naar" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Vermeerder met" } },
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
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Geef je commentaar hier..." } },
    "Unable to fetch forecast data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to fetch forecast data" } },
    "API Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "API Error" } },
    Description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Description" } },
    warning: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "waarschuwing" } },
    "⚠️ No data received from API": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "⚠️ No data received from API" } },
    "Error in forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error in forecast changes" } },
    "Unable to apply forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to apply forecast changes" } },
    "Unable to save preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to save preferences" } }
  } },
  { "pt-br": {
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erro" } },
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Demanda atípica" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordens abertas" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de ordens" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de previsões" } },
    "planned orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordens planejadas" } },
    "planned net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsão líquida planejada" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsão passada" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "existências" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "plano" } },
    "Forecast editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Editor de previsões" } },
    "The forecast editor could not be loaded.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "The forecast editor could not be loaded." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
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
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automático" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Constante" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tendência" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sazonal" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Intermitente" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Média móvel" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manual" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Seleccionar método de previsão" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erro estimado da previsão" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ajuste de ordens" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "linha de base das previsões" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forçar previsão" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsão líquida" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsão consumida" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "editar" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Atualizar" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "medida de substituição" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "de" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "até" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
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
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Insira um valor completo." } },
    "Unable to fetch forecast data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to fetch forecast data" } },
    "API Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "API Error" } },
    Description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Description" } },
    warning: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "aviso" } },
    "⚠️ No data received from API": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "⚠️ No data received from API" } },
    "Error in forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error in forecast changes" } },
    "Unable to apply forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to apply forecast changes" } },
    "Unable to save preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to save preferences" } }
  } },
  { pt: {
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erro" } },
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Procura atípica" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordens abertas" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de ordens" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total de previsões" } },
    "planned orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordens planeadas" } },
    "planned net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsão líquida planeada" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "past forecast" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "existências" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "plano" } },
    "Forecast editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Editor de previsões" } },
    "The forecast editor could not be loaded.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "The forecast editor could not be loaded." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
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
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Automático" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Constante" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tendência" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sazonal" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Intermitente" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Média móvel" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Manual" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Seleccionar método de previsão" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erro estimado da previsão" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ajuste de ordens" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "linha de base das previsões" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "forçar previsão" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsão líquida" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "previsão consumida" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Selecionar %s" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "de" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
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
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Introduza um valor completo." } },
    "Unable to fetch forecast data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to fetch forecast data" } },
    "API Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "API Error" } },
    Description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Description" } },
    warning: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "aviso" } },
    "⚠️ No data received from API": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "⚠️ No data received from API" } },
    "Error in forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error in forecast changes" } },
    "Unable to apply forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to apply forecast changes" } },
    "Unable to save preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to save preferences" } }
  } },
  { ru: {
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ошибка" } },
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Отклонение спроса" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "закаы открытые" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "итого заказов" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "общий прогноз" } },
    "planned orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "плановые заказы" } },
    "planned net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "плановый чистый прогноз" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "прошлый прогноз" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "отставание" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "план" } },
    "Forecast editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Редактор прогноза" } },
    "The forecast editor could not be loaded.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "The forecast editor could not be loaded." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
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
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Автоматический" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Постоянный" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Тренд" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Сезонный" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Циклический" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Скользящее среднее" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ручной" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "выбранный метод прогноза" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "расчетная ошибка прогноза" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "корректировка заказов" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "базовый прогноз" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "переопределение прогноза" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "чистый прогноз" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "потребленный прогноз" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "изменить" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Применить" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Выберите панель меры" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "из" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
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
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Введите условия поиска" } },
    "Unable to fetch forecast data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to fetch forecast data" } },
    "API Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "API Error" } },
    Description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Description" } },
    warning: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "предупреждение" } },
    "⚠️ No data received from API": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "⚠️ No data received from API" } },
    "Error in forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error in forecast changes" } },
    "Unable to apply forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to apply forecast changes" } },
    "Unable to save preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to save preferences" } }
  } },
  { uk: {
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "помилка" } },
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "відхилення попиту" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "відкриті замовлення" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "загальна кількість замовлень" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "прогноз загальний" } },
    "planned orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "планові замовлення" } },
    "planned net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "апланований чистий прогноз" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "минулий прогноз" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "відставання" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "план" } },
    "Forecast editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Редактор прогнозів" } },
    "The forecast editor could not be loaded.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "The forecast editor could not be loaded." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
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
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Автоматичний" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Постійний" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Тенденція" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Сезонні" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Переривчастий" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ковзна середня" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "вручну" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Selected forecast method" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Estimated forecast error" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "коригування замовлень" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "базовий прогноз" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "перевизначення прогнозу" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "чистий прогноз" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "споживаний прогноз" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "змінити" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "переоцінка міри" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "з" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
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
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Введіть значення повністю." } },
    "Unable to fetch forecast data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to fetch forecast data" } },
    "API Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "API Error" } },
    Description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Description" } },
    warning: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "попередження" } },
    "⚠️ No data received from API": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "⚠️ No data received from API" } },
    "Error in forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error in forecast changes" } },
    "Unable to apply forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to apply forecast changes" } },
    "Unable to save preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to save preferences" } }
  } },
  { "zh-hans": {
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "错误" } },
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "需求异常值" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "未完成订单" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "订单总数" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预测总数" } },
    "planned orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已计划的订单" } },
    "planned net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已计划淨预测" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "past forecast" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "积压" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "计划" } },
    "Forecast editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预测编辑器" } },
    "The forecast editor could not be loaded.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "The forecast editor could not be loaded." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "对象" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "地点" } },
    customer: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "客户" } },
    "Select panel sequence": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "选择面板序列" } },
    "Select panel measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Select panel measure" } },
    "set time horizon": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "设置时间范围" } },
    "Bookmark your favorite report configurations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "为您喜爱的报告配置添加书签" } },
    save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存" } },
    "Import CSV or Excel file": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "导入CSV或Excel文件" } },
    Customize: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "自定义" } },
    parameters: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "参数（多个）" } },
    "Forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预测方法" } },
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "自动" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "常项" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "趋势" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "周期性的" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "间歇的" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "移动平均数" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "手动" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已选择预报的方法" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "估计预报错误" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "订单调整" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预测基线" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预测覆盖" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预测淨数" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预测消耗" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "更新" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "选择度量" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "从" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "直至" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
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
    "item-location": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "产品-地点" } },
    "new item comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新产品的注释" } },
    "new item-location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新产品-地点的注释" } },
    "new location comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新地点的注释" } },
    "new customer comment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "新客户的注释" } },
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "在此输入你的评论..." } },
    "Unable to fetch forecast data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to fetch forecast data" } },
    "API Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "API Error" } },
    Description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Description" } },
    warning: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "warning" } },
    "⚠️ No data received from API": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "⚠️ No data received from API" } },
    "Error in forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error in forecast changes" } },
    "Unable to apply forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to apply forecast changes" } },
    "Unable to save preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to save preferences" } }
  } },
  { "zh-hant": {
    Error: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "錯誤" } },
    "Demand outlier": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "需求異常值" } },
    "open orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "打開訂單" } },
    "total orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "訂單總數" } },
    "forecast total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预报总数" } },
    "planned orders": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已計畫的訂單" } },
    "planned net forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已計畫淨预报" } },
    "past forecast": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "past forecast" } },
    backlog: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "積壓" } },
    plan: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "計畫" } },
    "Forecast editor": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "預報編輯器" } },
    "The forecast editor could not be loaded.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "The forecast editor could not be loaded." } },
    Retry: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retry" } },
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
    Automatic: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "自動" } },
    Constant: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "常數" } },
    Trend: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "趨勢" } },
    Seasonal: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "週期性的" } },
    Intermittent: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "間歇的" } },
    "Moving average": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "移動平均數" } },
    Manual: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "手動" } },
    "Selected forecast method": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已選擇預报的方法" } },
    "Estimated forecast error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "估計預报錯誤" } },
    "orders adjustment": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "訂單調整" } },
    "forecast baseline": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预报基線" } },
    "forecast override": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预报忽视" } },
    "forecast net": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预报淨數" } },
    "forecast consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "预报消耗" } },
    edit: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "edit" } },
    Apply: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apply" } },
    Update: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Update" } },
    "select measure": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "選擇 %s" } },
    from: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "從" } },
    till: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "till" } },
    "Set to": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Set to" } },
    "Increase by": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Increase by" } },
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
    "Enter your comment here...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "請輸入完整的值。" } },
    "Unable to fetch forecast data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to fetch forecast data" } },
    "API Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "API Error" } },
    Description: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Description" } },
    warning: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "warning" } },
    "⚠️ No data received from API": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "⚠️ No data received from API" } },
    "Error in forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error in forecast changes" } },
    "Unable to apply forecast changes": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to apply forecast changes" } },
    "Unable to save preferences": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Unable to save preferences" } }
  } }
);
/*!
  * shared v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const bc = typeof window < "u", ko = (e, n = !1) => n ? Symbol.for(e) : Symbol(e), Tv = (e, n, o) => Rv({ l: e, k: n, s: o }), Rv = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), vn = (e) => typeof e == "number" && isFinite(e), Up = (e) => yf(e) === "[object Date]", yc = (e) => yf(e) === "[object RegExp]", bf = (e) => Ye(e) && Object.keys(e).length === 0, _n = Object.assign, Pv = Object.create, Ce = (e = null) => Pv(e);
let sh;
const Pc = () => sh || (sh = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : Ce()), Ov = Object.prototype.hasOwnProperty;
function li(e, n) {
  return Ov.call(e, n);
}
function bn(e, n) {
  const o = e[n];
  return li(e, n) ? o : void 0;
}
function $p(e) {
  return li(Object.prototype, e);
}
const Ve = Array.isArray, $e = (e) => typeof e == "function", zt = (e) => typeof e == "string", We = (e) => typeof e == "boolean", ve = (e) => e !== null && typeof e == "object", Nv = (e) => ve(e) && $e(e.then) && $e(e.catch), zp = Object.prototype.toString, yf = (e) => zp.call(e), Ye = (e) => yf(e) === "[object Object]", Bp = (e) => e == null ? "" : Ve(e) || Ye(e) && e.toString === zp ? JSON.stringify(e, null, 2) : String(e);
function vf(e, n = "") {
  return e.reduce((o, l, u) => u === 0 ? o + l : o + n + l, "");
}
function Iv(e, n) {
  typeof console < "u" && (console.warn("[intlify] " + e), n && console.warn(n.stack));
}
function Oc(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function Lv(e) {
  return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const jp = /^javascript:/i, Dv = /^data:/i, Fv = /^(?:href|xlink:href|src|data|action|formaction)$/i, Uv = /^use$/i, $v = /^(?:href|xlink:href)$/i, qp = /&#(?:x([0-9a-f]+)|(\d+));?/gi, zv = /&(?:Tab|NewLine);/g, Bv = /&colon;?/gi, jv = /[\u0000-\u0020\u007f-\u009f]/g, qv = /^on\w/i, Hv = /^srcdoc$/i, Wv = /^(?:base|animate|set|script|plaintext)$/i, Vv = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, ku = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, Cu = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, ec = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function Hp(e, n, o) {
  const l = n || o;
  if (!l)
    return e;
  const u = Number.parseInt(l, n ? 16 : 10);
  return u <= 127 ? String.fromCharCode(u) : e;
}
function Wp(e) {
  return e.replace(qp, Hp).replace(zv, "").replace(Bv, ":").replace(jv, "");
}
function Kv(e) {
  return jp.test(Wp(e));
}
function Yv(e) {
  const n = /url\s*\(/gi;
  let o = "", l = 0, u;
  for (; (u = n.exec(e)) !== null; ) {
    const p = u.index, m = n.lastIndex - 1;
    let b = m + 1, v = 1, E = null;
    for (; b < e.length; b++) {
      const S = e[b];
      if (E) {
        S === E && (E = null);
        continue;
      }
      if (S === '"' || S === "'")
        E = S;
      else if (S === "(")
        v++;
      else if (S === ")" && (v--, v === 0))
        break;
    }
    if (v !== 0)
      break;
    const A = e.slice(m + 1, b).trim(), R = A.startsWith('"') && A.endsWith('"') || A.startsWith("'") && A.endsWith("'") ? A.slice(1, -1).trim() : A;
    o += e.slice(l, p), o += Kv(R) ? "url(about:blank)" : e.slice(p, b + 1), l = b + 1;
  }
  return o + e.slice(l);
}
function Vp(e, n, o = "") {
  if (Fv.test(e)) {
    const u = Wp(n);
    if (jp.test(u) || Dv.test(u) && $v.test(e) && Uv.test(o))
      return "about:blank";
  }
  const l = e.toLowerCase() === "style" ? Yv(n) : n;
  return Lv(l);
}
function fs(e) {
  return e.replace(/</g, "&lt;");
}
function Gv(e, n, o, l, u) {
  let p = n;
  if (qv.test(n) ? (u.eventHandler = !0, p = `&#111;n${n.slice(2)}`) : Hv.test(n) && (u.srcdoc = !0, p = `&#115;${n.slice(1)}`), o === void 0)
    return p;
  const m = l || "";
  return `${p}=${m}${Vp(n, o, e)}${m}`;
}
const Pi = 0, ah = 1, lh = 2, Xv = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, Jv = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, Qv = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, Zv = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, t_ = /^(?:foreignobject|desc|title)$/, e_ = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, Kp = /^(?:mi|mo|mn|ms|mtext)$/, n_ = /^(?:text\/html|application\/xhtml\+xml)$/i;
function Vu(e) {
  return e.replace(/[A-Z]+/g, (n) => n.toLowerCase());
}
function r_(e, n) {
  return !!e && e.namespace !== Pi && (!e.integration || Kp.test(e.name) && (n === "mglyph" || n === "malignmark")) && !(e.name === "annotation-xml" && n === "svg");
}
function i_(e, n) {
  return Jv.test(e) || e === "font" && (n.has("color") || n.has("face") || n.has("size"));
}
function _f(e, n, o) {
  let l = "";
  for (let u = e.length - 1; u >= n; u--) {
    const p = e[u];
    p.namespace === Pi && p.name === "form" ? o[p.part] = fs(o[p.part]) : l += `</${p.name}>`;
  }
  return e.length = n, l;
}
function Yp(e, n) {
  let o = e.length;
  for (; o > 0 && e[o - 1].namespace !== Pi && !e[o - 1].integration; )
    o--;
  return _f(e, o, n);
}
function o_(e, n, o, l, u, p) {
  const m = n.length + 1;
  let b = "";
  const v = e[e.length - 1];
  if (r_(v, o)) {
    if (!i_(o, l)) {
      const E = v.namespace === lh && o === "annotation-xml" ? Vp("encoding", l.get("encoding") || "").replace(qp, Hp) : "";
      if (E.includes("&")) {
        p.encoding = !0;
        return;
      }
      return u || e.push({
        name: o,
        namespace: v.namespace,
        integration: v.namespace === ah ? t_.test(o) : Kp.test(o) || n_.test(E),
        part: m
      }), b;
    }
    b = Yp(e, n);
  }
  if (Qv.test(o))
    for (let E = e.length - 1; E >= 0; E--) {
      const A = e[E];
      if (A.namespace === Pi ? Zv.test(A.name) : A.integration)
        break;
      if (A.namespace === Pi && A.name === "p") {
        b += _f(e, E, n);
        break;
      }
    }
  if (!e_.test(o))
    return o === "svg" || o === "math" ? u || e.push({
      name: o,
      namespace: o === "svg" ? ah : lh,
      integration: !1,
      part: m
    }) : Xv.test(o) || e.push({ name: o, namespace: Pi, integration: !1, part: m }), b;
}
function s_(e, n, o) {
  let l = "";
  (o === "p" || o === "br") && (l = Yp(e, n));
  let u = e.length - 1;
  for (; u >= 0 && e[u].namespace !== Pi && e[u].name !== o; )
    u--;
  if (!(u >= 0 && e[u].namespace !== Pi)) for (; u >= 0 && !(e[u].namespace === Pi && e[u].name === o); )
    u--;
  return u < 0 ? o === "br" || o === "p" ? l : void 0 : (l += _f(e, u + 1, n), e.length = u, l);
}
function Gp(e, n, o) {
  ku.lastIndex = n;
  const l = ku.exec(e);
  if (!l)
    return;
  const [, u, p] = l;
  let m = l[0];
  const b = /* @__PURE__ */ new Map();
  let v;
  for (Cu.lastIndex = ku.lastIndex; v = Cu.exec(e); ) {
    const [E, A, R, S, W, et, j, Z] = v;
    if (R) {
      const $ = Cu.lastIndex;
      return [
        u ? e.slice(n, $) : m + E,
        p,
        $,
        !u && A.endsWith("/"),
        b
      ];
    }
    if (W && !j)
      break;
    if (!u) {
      const $ = W ? et : Z, D = Vu(S);
      b.has(D) || b.set(D, $ || ""), m += A + Gv(p, S, $, W, o);
    }
  }
  return [m, p, -1, !1, b];
}
function a_(e, n, o) {
  for (let l = e.indexOf("</", n); l !== -1; l = e.indexOf("</", l + 2)) {
    const u = Gp(e, l, {});
    if (u && u[1].toLowerCase() === o.toLowerCase())
      return u[2] === -1 ? -1 : l;
  }
  return -1;
}
function l_(e) {
  const n = {}, o = [], l = [];
  let u = 0, p;
  for (; (p = e.indexOf("<", u)) !== -1; ) {
    o.push(e.slice(u, p)), u = p + 1;
    const m = Gp(e, p, n);
    if (m) {
      const [b, v, E, A, R] = m;
      if (E === -1) {
        n.unclosed = !0, o.push(fs(e.slice(p))), u = e.length;
        break;
      }
      if (u = E, b[1] === "/") {
        const S = s_(l, o, Vu(v));
        S === void 0 ? n.closed = !0 : (S && (n.closed = !0), o.push(S + b));
      } else if (Wv.test(v))
        n.element = !0, o.push(fs(b));
      else {
        let S = "", W = b, et = A;
        if (Vv.test(v)) {
          const Z = a_(e, E, v);
          if (Z === -1) {
            n.unclosed = !0, o.push(fs(b));
            continue;
          }
          S = fs(e.slice(E, Z)), u = Z, A && (n.selfClosing = !0, W = b.replace(/\/+>$/, ">"), et = !1);
        }
        const j = o_(l, o, Vu(v), R, et, n);
        j === void 0 ? (n.closed = !0, o.push(fs(b) + S)) : o.push(j, W + S);
      }
      continue;
    }
    if (ec.lastIndex = p, ec.test(e)) {
      o.push(e.slice(p, ec.lastIndex)), u = ec.lastIndex;
      continue;
    }
    e.startsWith("<!--", p) && (n.unclosed = !0), o.push("&lt;");
  }
  o.push(e.slice(u));
  for (let m = l.length - 1; m >= 0; m--) {
    const b = l[m];
    n.closed = !0, b.namespace === Pi && b.name === "form" ? o[b.part] = fs(o[b.part]) : o.push(`</${b.name}>`);
  }
  return o.join("");
}
const ch = (e) => !ve(e) || Ve(e);
function dc(e, n) {
  if (ch(e) || ch(n) || n === Object.prototype)
    throw new Error("Invalid value");
  const o = [{ src: e, des: n }];
  for (; o.length; ) {
    const { src: l, des: u } = o.pop();
    Object.keys(l).forEach((p) => {
      if (p === "__proto__")
        return;
      const m = l[p];
      if (Ve(m)) {
        const b = [];
        b.length = m.length, u[p] = b, o.push({ src: m, des: b });
      } else ve(m) ? ((!ve(u[p]) || Ve(u[p])) && (u[p] = Ce()), o.push({ src: m, des: u[p] })) : u[p] = m;
    });
  }
}
/*!
  * message-compiler v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function c_(e, n, o) {
  return { line: e, column: n, offset: o };
}
function Ku(e, n, o) {
  return { start: e, end: n };
}
const ke = {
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
}, u_ = 17;
function Nc(e, n, o = {}) {
  const { domain: l, messages: u, args: p } = o, m = e, b = new SyntaxError(String(m));
  return b.code = e, n && (b.location = n), b.domain = l, b;
}
function f_(e) {
  throw e;
}
const ji = " ", d_ = "\r", Zn = `
`, h_ = "\u2028", p_ = "\u2029";
function m_(e) {
  const n = e;
  let o = 0, l = 1, u = 1, p = 0;
  const m = (U) => n[U] === d_ && n[U + 1] === Zn, b = (U) => n[U] === Zn, v = (U) => n[U] === p_, E = (U) => n[U] === h_, A = (U) => m(U) || b(U) || v(U) || E(U), R = () => o, S = () => l, W = () => u, et = () => p, j = (U) => m(U) || v(U) || E(U) ? Zn : n[U], Z = () => j(o), $ = () => j(o + p);
  function D() {
    return p = 0, A(o) && (l++, u = 0), m(o) && o++, o++, u++, n[o];
  }
  function J() {
    return m(o + p) && p++, p++, n[o + p];
  }
  function F() {
    o = 0, l = 1, u = 1, p = 0;
  }
  function rt(U = 0) {
    p = U;
  }
  function nt() {
    const U = o + p;
    for (; U !== o; )
      D();
    p = 0;
  }
  return {
    index: R,
    line: S,
    column: W,
    peekOffset: et,
    charAt: j,
    currentChar: Z,
    currentPeek: $,
    next: D,
    peek: J,
    reset: F,
    resetPeek: rt,
    skipToPeek: nt
  };
}
const qi = void 0, uh = "	", fh = "'", g_ = "tokenizer";
function b_(e, n = {}) {
  const o = n.location !== !1, l = m_(e), u = () => l.index(), p = () => c_(l.line(), l.column(), l.index()), m = p(), b = u(), v = {
    currentType: 13,
    offset: b,
    startLoc: m,
    endLoc: m,
    lastType: 13,
    lastOffset: b,
    lastStartLoc: m,
    lastEndLoc: m,
    braceNest: 0,
    inLinked: !1,
    text: ""
  }, E = () => v, { onError: A } = n;
  function R(N, z, ut, ...Nt) {
    const Gt = E();
    if (z.column += ut, z.offset += ut, A) {
      const qt = o ? Ku(Gt.startLoc, z) : null, de = Nc(N, qt, {
        domain: g_,
        args: Nt
      });
      A(de);
    }
  }
  function S(N, z, ut) {
    N.endLoc = p(), N.currentType = z;
    const Nt = { type: z };
    return o && (Nt.loc = Ku(N.startLoc, N.endLoc)), ut != null && (Nt.value = ut), Nt;
  }
  const W = (N) => S(
    N,
    13
    /* TokenTypes.EOF */
  );
  function et(N, z) {
    return N.currentChar() === z ? (N.next(), z) : (R(ke.EXPECTED_TOKEN, p(), 0, z), "");
  }
  function j(N) {
    let z = "";
    for (; N.currentPeek() === ji || N.currentPeek() === Zn; )
      z += N.currentPeek(), N.peek();
    return z;
  }
  function Z(N) {
    const z = j(N);
    return N.skipToPeek(), z;
  }
  function $(N) {
    if (N === qi)
      return !1;
    const z = N.charCodeAt(0);
    return z >= 97 && z <= 122 || // a-z
    z >= 65 && z <= 90 || // A-Z
    z === 95;
  }
  function D(N) {
    if (N === qi)
      return !1;
    const z = N.charCodeAt(0);
    return z >= 48 && z <= 57;
  }
  function J(N, z) {
    const { currentType: ut } = z;
    if (ut !== 2)
      return !1;
    j(N);
    const Nt = $(N.currentPeek());
    return N.resetPeek(), Nt;
  }
  function F(N, z) {
    const { currentType: ut } = z;
    if (ut !== 2)
      return !1;
    j(N);
    const Nt = N.currentPeek() === "-" ? N.peek() : N.currentPeek(), Gt = D(Nt);
    return N.resetPeek(), Gt;
  }
  function rt(N, z) {
    const { currentType: ut } = z;
    if (ut !== 2)
      return !1;
    j(N);
    const Nt = N.currentPeek() === fh;
    return N.resetPeek(), Nt;
  }
  function nt(N, z) {
    const { currentType: ut } = z;
    if (ut !== 7)
      return !1;
    j(N);
    const Nt = N.currentPeek() === ".";
    return N.resetPeek(), Nt;
  }
  function U(N, z) {
    const { currentType: ut } = z;
    if (ut !== 8)
      return !1;
    j(N);
    const Nt = $(N.currentPeek());
    return N.resetPeek(), Nt;
  }
  function G(N, z) {
    const { currentType: ut } = z;
    if (!(ut === 7 || ut === 11))
      return !1;
    j(N);
    const Nt = N.currentPeek() === ":";
    return N.resetPeek(), Nt;
  }
  function dt(N, z) {
    const { currentType: ut } = z;
    if (ut !== 9)
      return !1;
    const Gt = (() => {
      for (; N.currentPeek() === Zn; )
        N.peek();
      const qt = N.currentPeek();
      return qt === "{" ? $(N.peek()) : qt === "@" || qt === "|" || qt === ":" || qt === "." || qt === ji || !qt ? !1 : at(N, !1);
    })();
    return N.resetPeek(), Gt;
  }
  function st(N) {
    j(N);
    const z = N.currentPeek() === "|";
    return N.resetPeek(), z;
  }
  function at(N, z = !0) {
    let ut = !1, Nt = N.currentPeek();
    for (; Nt === ji || Nt === Zn; )
      ut = !0, N.peek(), Nt = N.currentPeek();
    let Gt = !0;
    return Nt === "{" || Nt === "@" || !Nt ? Gt = ut : Nt === "|" && (Gt = !ut), z && N.resetPeek(), Gt;
  }
  function gt(N, z) {
    const ut = N.currentChar();
    return ut === qi ? qi : z(ut) ? (N.next(), ut) : null;
  }
  function Mt(N) {
    const z = N.charCodeAt(0);
    return z >= 97 && z <= 122 || // a-z
    z >= 65 && z <= 90 || // A-Z
    z >= 48 && z <= 57 || // 0-9
    z === 95 || // _
    z === 36;
  }
  function Ct(N) {
    return gt(N, Mt);
  }
  function $t(N) {
    const z = N.charCodeAt(0);
    return z >= 97 && z <= 122 || // a-z
    z >= 65 && z <= 90 || // A-Z
    z >= 48 && z <= 57 || // 0-9
    z === 95 || // _
    z === 36 || // $
    z === 45;
  }
  function Ut(N) {
    return gt(N, $t);
  }
  function ce(N) {
    const z = N.charCodeAt(0);
    return z >= 48 && z <= 57;
  }
  function Ge(N) {
    return gt(N, ce);
  }
  function _e(N) {
    const z = N.charCodeAt(0);
    return z >= 48 && z <= 57 || // 0-9
    z >= 65 && z <= 70 || // A-F
    z >= 97 && z <= 102;
  }
  function Qt(N) {
    return gt(N, _e);
  }
  function fe(N) {
    let z = "", ut = "";
    for (; z = Ge(N); )
      ut += z;
    return ut;
  }
  function Me(N) {
    let z = "";
    for (; ; ) {
      const ut = N.currentChar();
      if (ut === "\\") {
        const Nt = N.peek();
        Nt === "{" || Nt === "}" || Nt === "@" || Nt === "|" || Nt === "\\" ? (z += ut + Nt, N.next(), N.next()) : (N.resetPeek(), z += ut, N.next());
      } else {
        if (ut === "{" || ut === "}" || ut === "@" || ut === "|" || !ut)
          break;
        if (ut === ji || ut === Zn)
          if (at(N)) {
            let Nt = ut;
            do
              z += Nt, N.next(), Nt = N.currentChar();
            while (Nt === ji || Nt === Zn);
          } else {
            if (st(N))
              break;
            z += ut, N.next();
          }
        else
          z += ut, N.next();
      }
    }
    return z;
  }
  function Ft(N) {
    Z(N);
    let z = "", ut = "";
    for (; z = Ut(N); )
      ut += z;
    const Nt = N.currentChar();
    if (Nt && Nt !== "}" && Nt !== qi && Nt !== ji && Nt !== Zn && Nt !== "　") {
      const Gt = Zt(N);
      return R(ke.INVALID_TOKEN_IN_PLACEHOLDER, p(), 0, ut + Gt), ut + Gt;
    }
    return N.currentChar() === qi && R(ke.UNTERMINATED_CLOSING_BRACE, p(), 0), ut;
  }
  function ge(N) {
    Z(N);
    let z = "";
    return N.currentChar() === "-" ? (N.next(), z += `-${fe(N)}`) : z += fe(N), N.currentChar() === qi && R(ke.UNTERMINATED_CLOSING_BRACE, p(), 0), z;
  }
  function Yt(N) {
    return N !== fh && N !== Zn;
  }
  function re(N) {
    Z(N), et(N, "'");
    let z = "", ut = "";
    for (; z = gt(N, Yt); )
      z === "\\" ? ut += Ee(N) : ut += z;
    const Nt = N.currentChar();
    return Nt === Zn || Nt === qi ? (R(ke.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, p(), 0), Nt === Zn && (N.next(), et(N, "'")), ut) : (et(N, "'"), ut);
  }
  function Ee(N) {
    const z = N.currentChar();
    switch (z) {
      case "\\":
      case "'":
        return N.next(), `\\${z}`;
      case "u":
        return se(N, z, 4);
      case "U":
        return se(N, z, 6);
      default:
        return R(ke.UNKNOWN_ESCAPE_SEQUENCE, p(), 0, z), "";
    }
  }
  function se(N, z, ut) {
    et(N, z);
    let Nt = "";
    for (let Gt = 0; Gt < ut; Gt++) {
      const qt = Qt(N);
      if (!qt) {
        R(ke.INVALID_UNICODE_ESCAPE_SEQUENCE, p(), 0, `\\${z}${Nt}${N.currentChar()}`);
        break;
      }
      Nt += qt;
    }
    return `\\${z}${Nt}`;
  }
  function ie(N) {
    return N !== "{" && N !== "}" && N !== ji && N !== Zn;
  }
  function Zt(N) {
    Z(N);
    let z = "", ut = "";
    for (; z = gt(N, ie); )
      ut += z;
    return ut;
  }
  function we(N) {
    let z = "", ut = "";
    for (; z = Ct(N); )
      ut += z;
    return ut;
  }
  function jt(N) {
    return !(N === "{" || N === "@" || N === "|" || N === "(" || N === ")" || N === ji || N === uh || N === Zn);
  }
  function Ae(N) {
    for (; N.currentChar() === uh; )
      N.next();
    let z = "", ut;
    for (; (ut = N.currentChar()) && jt(ut); )
      z += ut, N.next();
    return z;
  }
  function zn(N) {
    Z(N);
    const z = et(
      N,
      "|"
      /* TokenChars.Pipe */
    );
    return Z(N), z;
  }
  function fn(N, z) {
    let ut = null;
    switch (N.currentChar()) {
      case "{":
        return z.braceNest >= 1 && R(ke.NOT_ALLOW_NEST_PLACEHOLDER, p(), 0), N.next(), ut = S(
          z,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), Z(N), z.braceNest++, ut;
      case "}":
        return z.braceNest > 0 && z.currentType === 2 && R(ke.EMPTY_PLACEHOLDER, p(), 0), N.next(), ut = S(
          z,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), z.braceNest--, z.braceNest > 0 && Z(N), z.inLinked && z.braceNest === 0 && (z.inLinked = !1), ut;
      case "@":
        return z.braceNest > 0 && R(ke.UNTERMINATED_CLOSING_BRACE, p(), 0), ut = Cn(N, z) || W(z), z.braceNest = 0, ut;
      default: {
        let Gt = !0, qt = !0, de = !0;
        if (st(N))
          return z.braceNest > 0 && R(ke.UNTERMINATED_CLOSING_BRACE, p(), 0), ut = S(z, 1, zn(N)), z.braceNest = 0, z.inLinked = !1, ut;
        if (z.braceNest > 0 && (z.currentType === 4 || z.currentType === 5 || z.currentType === 6))
          return R(ke.UNTERMINATED_CLOSING_BRACE, p(), 0), z.braceNest = 0, Mn(N, z);
        if (Gt = J(N, z))
          return ut = S(z, 4, Ft(N)), Z(N), ut;
        if (qt = F(N, z))
          return ut = S(z, 5, ge(N)), Z(N), ut;
        if (de = rt(N, z))
          return ut = S(z, 6, re(N)), Z(N), ut;
        if (!Gt && !qt && !de)
          return ut = S(z, 12, Zt(N)), R(ke.INVALID_TOKEN_IN_PLACEHOLDER, p(), 0, ut.value), Z(N), ut;
        break;
      }
    }
    return ut;
  }
  function Cn(N, z) {
    const { currentType: ut } = z;
    let Nt = null;
    const Gt = N.currentChar();
    switch ((ut === 7 || ut === 8 || ut === 11 || ut === 9) && (Gt === Zn || Gt === ji) && R(ke.INVALID_LINKED_FORMAT, p(), 0), Gt) {
      case "@":
        return N.next(), Nt = S(
          z,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), z.inLinked = !0, Nt;
      case ".":
        return Z(N), N.next(), S(
          z,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return Z(N), N.next(), S(
          z,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return st(N) ? (Nt = S(z, 1, zn(N)), z.braceNest = 0, z.inLinked = !1, Nt) : nt(N, z) || G(N, z) ? (Z(N), Cn(N, z)) : U(N, z) ? (Z(N), S(z, 11, we(N))) : dt(N, z) ? (Z(N), Gt === "{" ? fn(N, z) || Nt : S(z, 10, Ae(N))) : (ut === 7 && R(ke.INVALID_LINKED_FORMAT, p(), 0), z.braceNest = 0, z.inLinked = !1, Mn(N, z));
    }
  }
  function Mn(N, z) {
    let ut = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (z.braceNest > 0)
      return fn(N, z) || W(z);
    if (z.inLinked)
      return Cn(N, z) || W(z);
    switch (N.currentChar()) {
      case "{":
        return fn(N, z) || W(z);
      case "}":
        return R(ke.UNBALANCED_CLOSING_BRACE, p(), 0), N.next(), S(
          z,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return Cn(N, z) || W(z);
      default: {
        if (st(N))
          return ut = S(z, 1, zn(N)), z.braceNest = 0, z.inLinked = !1, ut;
        if (at(N))
          return S(z, 0, Me(N));
        break;
      }
    }
    return ut;
  }
  function ze() {
    const { currentType: N, offset: z, startLoc: ut, endLoc: Nt } = v;
    return v.lastType = N, v.lastOffset = z, v.lastStartLoc = ut, v.lastEndLoc = Nt, v.offset = u(), v.startLoc = p(), l.currentChar() === qi ? S(
      v,
      13
      /* TokenTypes.EOF */
    ) : Mn(l, v);
  }
  return {
    nextToken: ze,
    currentOffset: u,
    currentPosition: p,
    context: E
  };
}
const y_ = "parser", v_ = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, __ = /\\([\\@{}|])/g;
function w_(e, n) {
  return n;
}
function E_(e, n, o) {
  switch (e) {
    case "\\\\":
      return "\\";
    // eslint-disable-next-line no-useless-escape
    case "\\'":
      return "'";
    default: {
      const l = parseInt(n || o, 16);
      return l <= 55295 || l >= 57344 ? String.fromCodePoint(l) : "�";
    }
  }
}
function S_(e = {}) {
  const n = e.location !== !1, { onError: o } = e;
  function l($, D, J, F, ...rt) {
    const nt = $.currentPosition();
    if (nt.offset += F, nt.column += F, o) {
      const U = n ? Ku(J, nt) : null, G = Nc(D, U, {
        domain: y_,
        args: rt
      });
      o(G);
    }
  }
  function u($, D, J) {
    const F = { type: $ };
    return n && (F.start = D, F.end = D, F.loc = { start: J, end: J }), F;
  }
  function p($, D, J, F) {
    n && ($.end = D, $.loc && ($.loc.end = J));
  }
  function m($, D) {
    const J = $.context(), F = u(3, J.offset, J.startLoc);
    return F.value = D.replace(__, w_), p(F, $.currentOffset(), $.currentPosition()), F;
  }
  function b($, D) {
    const J = $.context(), { lastOffset: F, lastStartLoc: rt } = J, nt = u(5, F, rt);
    return nt.index = parseInt(D, 10), $.nextToken(), p(nt, $.currentOffset(), $.currentPosition()), nt;
  }
  function v($, D) {
    const J = $.context(), { lastOffset: F, lastStartLoc: rt } = J, nt = u(4, F, rt);
    return nt.key = D, $.nextToken(), p(nt, $.currentOffset(), $.currentPosition()), nt;
  }
  function E($, D) {
    const J = $.context(), { lastOffset: F, lastStartLoc: rt } = J, nt = u(9, F, rt);
    return nt.value = D.replace(v_, E_), $.nextToken(), p(nt, $.currentOffset(), $.currentPosition()), nt;
  }
  function A($) {
    const D = $.nextToken(), J = $.context(), { lastOffset: F, lastStartLoc: rt } = J, nt = u(8, F, rt);
    return D.type !== 11 ? (l($, ke.UNEXPECTED_EMPTY_LINKED_MODIFIER, J.lastStartLoc, 0), nt.value = "", p(nt, F, rt), {
      nextConsumeToken: D,
      node: nt
    }) : (D.value == null && l($, ke.UNEXPECTED_LEXICAL_ANALYSIS, J.lastStartLoc, 0, Ti(D)), nt.value = D.value || "", p(nt, $.currentOffset(), $.currentPosition()), {
      node: nt
    });
  }
  function R($, D) {
    const J = $.context(), F = u(7, J.offset, J.startLoc);
    return F.value = D, p(F, $.currentOffset(), $.currentPosition()), F;
  }
  function S($) {
    const D = $.context(), J = u(6, D.offset, D.startLoc);
    let F = $.nextToken();
    if (F.type === 8) {
      const rt = A($);
      J.modifier = rt.node, F = rt.nextConsumeToken || $.nextToken();
    }
    switch (F.type !== 9 && l($, ke.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Ti(F)), F = $.nextToken(), F.type === 2 && (F = $.nextToken()), F.type) {
      case 10:
        F.value == null && l($, ke.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Ti(F)), J.key = R($, F.value || "");
        break;
      case 4:
        F.value == null && l($, ke.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Ti(F)), J.key = v($, F.value || "");
        break;
      case 5:
        F.value == null && l($, ke.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Ti(F)), J.key = b($, F.value || "");
        break;
      case 6:
        F.value == null && l($, ke.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Ti(F)), J.key = E($, F.value || "");
        break;
      default: {
        l($, ke.UNEXPECTED_EMPTY_LINKED_KEY, D.lastStartLoc, 0);
        const rt = $.context(), nt = u(7, rt.offset, rt.startLoc);
        return nt.value = "", p(nt, rt.offset, rt.startLoc), J.key = nt, p(J, rt.offset, rt.startLoc), {
          nextConsumeToken: F,
          node: J
        };
      }
    }
    return p(J, $.currentOffset(), $.currentPosition()), {
      node: J
    };
  }
  function W($) {
    const D = $.context(), J = D.currentType === 1 ? $.currentOffset() : D.offset, F = D.currentType === 1 ? D.endLoc : D.startLoc, rt = u(2, J, F);
    rt.items = [];
    let nt = null;
    do {
      const dt = nt || $.nextToken();
      switch (nt = null, dt.type) {
        case 0:
          dt.value == null && l($, ke.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Ti(dt)), rt.items.push(m($, dt.value || ""));
          break;
        case 5:
          dt.value == null && l($, ke.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Ti(dt)), rt.items.push(b($, dt.value || ""));
          break;
        case 4:
          dt.value == null && l($, ke.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Ti(dt)), rt.items.push(v($, dt.value || ""));
          break;
        case 6:
          dt.value == null && l($, ke.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, Ti(dt)), rt.items.push(E($, dt.value || ""));
          break;
        case 7: {
          const st = S($);
          rt.items.push(st.node), nt = st.nextConsumeToken || null;
          break;
        }
      }
    } while (D.currentType !== 13 && D.currentType !== 1);
    const U = D.currentType === 1 ? D.lastOffset : $.currentOffset(), G = D.currentType === 1 ? D.lastEndLoc : $.currentPosition();
    return p(rt, U, G), rt;
  }
  function et($, D, J, F) {
    const rt = $.context();
    let nt = F.items.length === 0;
    const U = u(1, D, J);
    U.cases = [], U.cases.push(F);
    do {
      const G = W($);
      nt || (nt = G.items.length === 0), U.cases.push(G);
    } while (rt.currentType !== 13);
    return nt && l($, ke.MUST_HAVE_MESSAGES_IN_PLURAL, J, 0), p(U, $.currentOffset(), $.currentPosition()), U;
  }
  function j($) {
    const D = $.context(), { offset: J, startLoc: F } = D, rt = W($);
    return D.currentType === 13 ? rt : et($, J, F, rt);
  }
  function Z($) {
    const D = b_($, _n({}, e)), J = D.context(), F = u(0, J.offset, J.startLoc);
    return n && F.loc && (F.loc.source = $), F.body = j(D), e.onCacheKey && (F.cacheKey = e.onCacheKey($)), J.currentType !== 13 && l(D, ke.UNEXPECTED_LEXICAL_ANALYSIS, J.lastStartLoc, 0, $[J.offset] || ""), p(F, D.currentOffset(), D.currentPosition()), F;
  }
  return { parse: Z };
}
function Ti(e) {
  if (e.type === 13)
    return "EOF";
  const n = (e.value || "").replace(/\r?\n/gu, "\\n");
  return n.length > 10 ? n.slice(0, 9) + "…" : n;
}
function x_(e, n = {}) {
  const o = {
    ast: e,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => o, helper: (p) => (o.helpers.add(p), p) };
}
function dh(e, n) {
  for (let o = 0; o < e.length; o++)
    wf(e[o], n);
}
function wf(e, n) {
  switch (e.type) {
    case 1:
      dh(e.cases, n), n.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      dh(e.items, n);
      break;
    case 6: {
      wf(e.key, n), n.helper(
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
function k_(e, n = {}) {
  const o = x_(e);
  o.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), e.body && wf(e.body, o);
  const l = o.context();
  e.helpers = Array.from(l.helpers);
}
function C_(e) {
  const n = e.body;
  return n.type === 2 ? hh(n) : n.cases.forEach((o) => hh(o)), e;
}
function hh(e) {
  if (e.items.length === 1) {
    const n = e.items[0];
    (n.type === 3 || n.type === 9) && (e.static = n.value, delete n.value);
  } else {
    const n = [];
    for (let o = 0; o < e.items.length; o++) {
      const l = e.items[o];
      if (!(l.type === 3 || l.type === 9) || l.value == null)
        break;
      n.push(l.value);
    }
    if (n.length === e.items.length) {
      e.static = vf(n);
      for (let o = 0; o < e.items.length; o++) {
        const l = e.items[o];
        (l.type === 3 || l.type === 9) && delete l.value;
      }
    }
  }
}
function sa(e) {
  switch (e.t = e.type, e.type) {
    case 0: {
      const n = e;
      sa(n.body), n.b = n.body, delete n.body;
      break;
    }
    case 1: {
      const n = e, o = n.cases;
      for (let l = 0; l < o.length; l++)
        sa(o[l]);
      n.c = o, delete n.cases;
      break;
    }
    case 2: {
      const n = e, o = n.items;
      for (let l = 0; l < o.length; l++)
        sa(o[l]);
      n.i = o, delete n.items, n.static && (n.s = n.static, delete n.static);
      break;
    }
    case 3:
    case 9:
    case 8:
    case 7: {
      const n = e;
      n.value && (n.v = n.value, delete n.value);
      break;
    }
    case 6: {
      const n = e;
      sa(n.key), n.k = n.key, delete n.key, n.modifier && (sa(n.modifier), n.m = n.modifier, delete n.modifier);
      break;
    }
    case 5: {
      const n = e;
      n.i = n.index, delete n.index;
      break;
    }
    case 4: {
      const n = e;
      n.k = n.key, delete n.key;
      break;
    }
  }
  delete e.type;
}
function M_(e, n) {
  const { filename: o, breakLineCode: l, needIndent: u } = n, p = n.location !== !1, m = {
    filename: o,
    code: "",
    column: 1,
    line: 1,
    offset: 0,
    map: void 0,
    breakLineCode: l,
    needIndent: u,
    indentLevel: 0
  };
  p && e.loc && (m.source = e.loc.source);
  const b = () => m;
  function v(j, Z) {
    m.code += j;
  }
  function E(j, Z = !0) {
    const $ = Z ? l : "";
    v(u ? $ + "  ".repeat(j) : $);
  }
  function A(j = !0) {
    const Z = ++m.indentLevel;
    j && E(Z);
  }
  function R(j = !0) {
    const Z = --m.indentLevel;
    j && E(Z);
  }
  function S() {
    E(m.indentLevel);
  }
  return {
    context: b,
    push: v,
    indent: A,
    deindent: R,
    newline: S,
    helper: (j) => `_${j}`,
    needIndent: () => m.needIndent
  };
}
function A_(e, n) {
  const { helper: o } = e;
  e.push(`${o(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), ua(e, n.key), n.modifier ? (e.push(", "), ua(e, n.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function T_(e, n) {
  const { helper: o, needIndent: l } = e;
  e.push(`${o(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), e.indent(l());
  const u = n.items.length;
  for (let p = 0; p < u && (ua(e, n.items[p]), p !== u - 1); p++)
    e.push(", ");
  e.deindent(l()), e.push("])");
}
function R_(e, n) {
  const { helper: o, needIndent: l } = e;
  if (n.cases.length > 1) {
    e.push(`${o(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), e.indent(l());
    const u = n.cases.length;
    for (let p = 0; p < u && (ua(e, n.cases[p]), p !== u - 1); p++)
      e.push(", ");
    e.deindent(l()), e.push("])");
  }
}
function P_(e, n) {
  n.body ? ua(e, n.body) : e.push("null");
}
function ua(e, n) {
  const { helper: o } = e;
  switch (n.type) {
    case 0:
      P_(e, n);
      break;
    case 1:
      R_(e, n);
      break;
    case 2:
      T_(e, n);
      break;
    case 6:
      A_(e, n);
      break;
    case 8:
      e.push(JSON.stringify(n.value), n);
      break;
    case 7:
      e.push(JSON.stringify(n.value), n);
      break;
    case 5:
      e.push(`${o(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${o(
        "list"
        /* HelperNameMap.LIST */
      )}(${n.index}))`, n);
      break;
    case 4:
      e.push(`${o(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${o(
        "named"
        /* HelperNameMap.NAMED */
      )}(${JSON.stringify(n.key)}))`, n);
      break;
    case 9:
      e.push(JSON.stringify(n.value), n);
      break;
    case 3:
      e.push(JSON.stringify(n.value), n);
      break;
  }
}
const O_ = (e, n = {}) => {
  const o = zt(n.mode) ? n.mode : "normal", l = zt(n.filename) ? n.filename : "message.intl";
  n.sourceMap;
  const u = n.breakLineCode != null ? n.breakLineCode : o === "arrow" ? ";" : `
`, p = n.needIndent ? n.needIndent : o !== "arrow", m = e.helpers || [], b = M_(e, {
    filename: l,
    breakLineCode: u,
    needIndent: p
  });
  b.push(o === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), b.indent(p), m.length > 0 && (b.push(`const { ${vf(m.map((A) => `${A}: _${A}`), ", ")} } = ctx`), b.newline()), b.push("return "), ua(b, e), b.deindent(p), b.push("}"), delete e.helpers;
  const { code: v, map: E } = b.context();
  return {
    ast: e,
    code: v,
    map: E ? E.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function N_(e, n = {}) {
  const o = _n({}, n), l = !!o.jit, u = !!o.minify, p = o.optimize == null ? !0 : o.optimize, b = S_(o).parse(e);
  return l ? (p && C_(b), u && sa(b), { ast: b, code: "" }) : (k_(b, o), O_(b, o));
}
/*!
  * core-base v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function I_() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Pc().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function _s(e) {
  return ve(e) && Ic(e) === 0 && (li(e, "b") || li(e, "body"));
}
const Xp = ["b", "body"];
function Jp(e) {
  return Co(e, Xp);
}
const Qp = ["c", "cases"];
function L_(e) {
  return Co(e, Qp, []);
}
const Zp = ["s", "static"];
function tm(e) {
  return Co(e, Zp);
}
const em = ["i", "items"];
function D_(e) {
  return Co(e, em, []);
}
const nm = ["t", "type"];
function Ic(e) {
  return Co(e, nm);
}
const rm = ["v", "value"];
function nc(e, n) {
  const o = Co(e, rm);
  if (o != null)
    return o;
  throw nl(n);
}
const im = ["m", "modifier"];
function F_(e) {
  return Co(e, im);
}
const om = ["k", "key"];
function U_(e) {
  const n = Co(e, om);
  if (n)
    return n;
  throw nl(
    6
    /* NodeTypes.Linked */
  );
}
function Co(e, n, o) {
  for (let l = 0; l < n.length; l++) {
    const u = n[l];
    if (li(e, u) && e[u] != null)
      return e[u];
  }
  return o;
}
const sm = [
  ...Xp,
  ...Qp,
  ...Zp,
  ...em,
  ...om,
  ...im,
  ...rm,
  ...nm,
  // the props that a message AST can have besides those for the evaluation: the locations of an AST
  // compiled with `location` (such as in development), and the key to cache the compiled message
  "start",
  "end",
  "loc",
  "cacheKey"
];
function nl(e) {
  return new Error(`unhandled node type: ${e}`);
}
function Mu(e) {
  return (o) => $_(o, e);
}
function $_(e, n) {
  const o = Jp(n);
  if (o == null)
    throw nl(
      0
      /* NodeTypes.Resource */
    );
  if (Ic(o) === 1) {
    const p = L_(o);
    return e.plural(p.reduce((m, b) => [
      ...m,
      ph(e, b)
    ], []));
  } else
    return ph(e, o);
}
function ph(e, n) {
  const o = tm(n);
  if (o != null)
    return e.type === "text" ? o : e.normalize([o]);
  {
    const l = D_(n).reduce((u, p) => [...u, Yu(e, p)], []);
    return e.normalize(l);
  }
}
function Yu(e, n) {
  const o = Ic(n);
  switch (o) {
    case 3:
      return nc(n, o);
    case 9:
      return nc(n, o);
    case 4: {
      const l = n;
      if (li(l, "k") && l.k)
        return e.interpolate(e.named(l.k));
      if (li(l, "key") && l.key)
        return e.interpolate(e.named(l.key));
      throw nl(o);
    }
    case 5: {
      const l = n;
      if (li(l, "i") && vn(l.i))
        return e.interpolate(e.list(l.i));
      if (li(l, "index") && vn(l.index))
        return e.interpolate(e.list(l.index));
      throw nl(o);
    }
    case 6: {
      const l = n, u = F_(l), p = U_(l);
      return e.linked(Yu(e, p), u ? Yu(e, u) : void 0, e.type);
    }
    case 7:
      return nc(n, o);
    case 8:
      return nc(n, o);
    default:
      throw new Error(`unhandled node on format message part: ${o}`);
  }
}
const am = /* @__PURE__ */ Symbol("__staticMessage");
let mh = Ce(), gh = /* @__PURE__ */ new Map(), Au = /* @__PURE__ */ new Map(), bh = [], rc = 0;
const z_ = 1e4, B_ = 256;
function yh(e, n) {
  const o = Jp(n);
  if (o != null && Ic(o) !== 1) {
    const l = tm(o);
    zt(l) && (e[am] = l);
  }
  return e;
}
function j_(e, n = {}) {
  let o = !1;
  const l = n.onError || f_;
  return n.onError = (u) => {
    o = !0, l(u);
  }, { ...N_(e, n), detectError: o };
}
// @__NO_SIDE_EFFECTS__
function q_(e, n) {
  if (zt(e)) {
    We(n.warnHtmlMessage) && n.warnHtmlMessage;
    const o = n.key === e, u = (o ? Au : gh).get(e);
    if (u)
      return u;
    const { ast: p, detectError: m } = j_(e, {
      ...n,
      location: !1,
      jit: !0
    }), b = Mu(p);
    if (!m) {
      const v = yh(b, p);
      if (!o)
        gh.set(e, v);
      else if (e.length <= B_) {
        const E = bh[rc];
        E !== void 0 && Au.delete(E), Au.set(e, v), bh[rc] = e, rc = (rc + 1) % z_;
      }
    }
    return b;
  } else {
    if (!_s(e))
      return (() => e);
    const o = e.cacheKey;
    if (o) {
      const l = mh[o];
      return l || (mh[o] = yh(Mu(e), e));
    } else
      return Mu(e);
  }
}
let rl = null;
function H_(e) {
  rl = e;
}
function W_(e, n, o) {
  rl && rl.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: e,
    version: n,
    meta: o
  });
}
const V_ = /* @__PURE__ */ K_("function:translate");
function K_(e) {
  return (n) => rl && rl.emit(e, n);
}
const Hi = {
  INVALID_ARGUMENT: u_,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, Y_ = 24;
function Wi(e) {
  return Nc(e, null, void 0);
}
function Ef(e, n) {
  return n.locale != null ? _h(n.locale) : _h(e.locale);
}
const vh = /* @__PURE__ */ new WeakMap();
function _h(e) {
  if (zt(e))
    return e;
  if ($e(e)) {
    const n = e.resolvedOnce ? vh.get(e) : void 0;
    if (n != null)
      return n;
    if (e.constructor.name === "Function") {
      const o = e();
      if (Nv(o))
        throw Wi(Hi.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return e.resolvedOnce && vh.set(e, o), o;
    } else
      throw Wi(Hi.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw Wi(Hi.NOT_SUPPORT_LOCALE_TYPE);
}
function G_(e, n, o) {
  return [.../* @__PURE__ */ new Set([
    o,
    ...Ve(n) ? n : ve(n) ? Object.keys(n).filter((l) => l !== "default") : zt(n) ? [n] : [o]
  ])];
}
function X_(e, n, o) {
  const l = zt(o) ? o : vc, u = e;
  let p;
  ve(n) ? (u.__localeChainObjectCache || (u.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), p = u.__localeChainObjectCache.get(n), p || (p = /* @__PURE__ */ new Map(), u.__localeChainObjectCache.set(n, p))) : (u.__localeChainCache || (u.__localeChainCache = /* @__PURE__ */ new Map()), p = u.__localeChainCache.get(n), p || (p = /* @__PURE__ */ new Map(), u.__localeChainCache.set(n, p)));
  const m = p.get(l);
  if (m)
    return m;
  const b = [];
  let v = [o];
  for (; Ve(v); )
    v = wh(b, v, n);
  const E = Ve(n) || !Ye(n) ? n : n.default ? n.default : null;
  return v = zt(E) ? [E] : E, Ve(v) && wh(b, v, !1), p.set(l, b), b;
}
function wh(e, n, o) {
  let l = !0;
  for (let u = 0; u < n.length && We(l); u++) {
    const p = n[u];
    zt(p) && (l = J_(e, n[u], o));
  }
  return l;
}
function J_(e, n, o) {
  let l;
  const u = n.split("-");
  do {
    const p = u.join("-");
    l = Q_(e, p, o), u.splice(-1, 1);
  } while (u.length && l === !0);
  return l;
}
function Q_(e, n, o) {
  let l = !1;
  if (!e.includes(n) && (l = !0, n)) {
    l = n[n.length - 1] !== "!";
    const u = n.replace(/!/g, "");
    e.push(u), (Ve(o) || Ye(o)) && o[u] && (l = o[u]);
  }
  return l;
}
const Eh = /* @__PURE__ */ new Set(sm), Mo = [];
Mo[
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
Mo[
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
Mo[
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
Mo[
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
Mo[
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
Mo[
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
Mo[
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
const Z_ = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function t1(e) {
  return Z_.test(e);
}
function e1(e) {
  const n = e.charCodeAt(0), o = e.charCodeAt(e.length - 1);
  return n === o && (n === 34 || n === 39) ? e.slice(1, -1) : e;
}
function n1(e) {
  if (e == null)
    return "o";
  switch (e.charCodeAt(0)) {
    case 91:
    // [
    case 93:
    // ]
    case 46:
    // .
    case 34:
    // "
    case 39:
      return e;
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
function r1(e) {
  const n = e.trim();
  return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : t1(n) ? e1(n) : "*" + n;
}
function i1(e) {
  const n = [];
  let o = -1, l = 0, u = 0, p, m, b, v, E, A, R, S = 0;
  const W = [];
  W[
    0
    /* Actions.APPEND */
  ] = () => {
    m === void 0 ? m = b : m += b;
  }, W[
    1
    /* Actions.PUSH */
  ] = () => {
    m !== void 0 && (n.push(m), m = void 0);
  }, W[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    W[
      0
      /* Actions.APPEND */
    ](), u++;
  }, W[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (u > 0)
      u--, l = 4, W[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (u = 0, m === void 0 || (m = r1(m), m === !1))
        return !1;
      W[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function et() {
    const j = e[o + 1];
    if (l === 5 && j === "'" || l === 6 && j === '"')
      return o++, b = "\\" + j, W[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; l !== null; ) {
    if (o++, p = e[o], p === "\\" && et())
      continue;
    if (v = n1(p), R = Mo[l], E = R[v] || R.l || 8, E === 8)
      return;
    const j = l;
    if (l = E[0], l === 3 && j !== 3 && (S = o), E[1] !== void 0 && (A = W[E[1]], A)) {
      if (b = p, A() === !1)
        return;
      E[1] === 1 && j === 3 && (n[n.length - 1] = e.slice(S, o));
    }
    if (l === 7)
      return n;
  }
}
const Tu = /* @__PURE__ */ new Map(), o1 = 1e4, s1 = 1e3, Sh = [];
let ic = 0;
function a1(e, n) {
  return ve(e) ? bn(e, n) : null;
}
function l1(e, n) {
  if (!ve(e))
    return null;
  let o = Tu.get(n);
  if (!o) {
    const v = i1(n);
    if (v && (o = { keys: v, ast: v.some((E) => Eh.has(E)) }, n.length <= s1)) {
      const E = Sh[ic];
      E !== void 0 && Tu.delete(E), Tu.set(n, o), Sh[ic] = n, ic = (ic + 1) % o1;
    }
  }
  if (!o)
    return null;
  const { keys: l, ast: u } = o, p = l.length;
  let m = e, b = 0;
  for (; b < p; ) {
    const v = l[b];
    if (u && Eh.has(v) && _s(m) || !ve(m))
      return null;
    const E = bn(m, v);
    if (E === void 0 || $e(m))
      return null;
    m = E, b++;
  }
  return m;
}
const c1 = "11.4.27", Lc = -1, vc = "en-US", _c = "", xh = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function u1() {
  return {
    upper: (e, n) => n === "text" && zt(e) ? e.toUpperCase() : n === "vnode" && ve(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
    lower: (e, n) => n === "text" && zt(e) ? e.toLowerCase() : n === "vnode" && ve(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
    capitalize: (e, n) => n === "text" && zt(e) ? xh(e) : n === "vnode" && ve(e) && "__v_isVNode" in e ? xh(e.children) : e
  };
}
let lm;
function f1(e) {
  lm = e;
}
let cm;
function d1(e) {
  cm = e;
}
let um;
function h1(e) {
  um = e;
}
let fm = null;
const p1 = /* @__NO_SIDE_EFFECTS__ */ (e) => {
  fm = e;
}, m1 = /* @__NO_SIDE_EFFECTS__ */ () => fm;
let dm = null;
const kh = (e) => {
  dm = e;
}, g1 = () => dm;
let Ch = 0;
function b1(e = {}) {
  const n = $e(e.onWarn) ? e.onWarn : Iv, o = zt(e.version) ? e.version : c1, l = zt(e.locale) || $e(e.locale) ? e.locale : vc, u = $e(l) ? vc : l, p = Ve(e.fallbackLocale) || Ye(e.fallbackLocale) || zt(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : u, m = Ye(e.messages) ? e.messages : Ru(u), b = Ye(e.datetimeFormats) ? e.datetimeFormats : Ru(u), v = Ye(e.numberFormats) ? e.numberFormats : Ru(u), E = _n(Ce(), e.modifiers, u1()), A = e.pluralRules || Ce(), R = $e(e.missing) ? e.missing : null, S = We(e.missingWarn) || yc(e.missingWarn) ? e.missingWarn : !0, W = We(e.fallbackWarn) || yc(e.fallbackWarn) ? e.fallbackWarn : !0, et = !!e.fallbackFormat, j = !!e.unresolving, Z = $e(e.postTranslation) ? e.postTranslation : null, $ = Ye(e.processor) ? e.processor : null, D = We(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, J = !!e.escapeParameter, F = $e(e.messageCompiler) ? e.messageCompiler : lm, rt = $e(e.messageResolver) ? e.messageResolver : cm || a1, nt = $e(e.localeFallbacker) ? e.localeFallbacker : um || G_, U = ve(e.fallbackContext) ? e.fallbackContext : void 0, G = e, dt = ve(G.__datetimeFormatters) ? G.__datetimeFormatters : /* @__PURE__ */ new Map(), st = ve(G.__numberFormatters) ? G.__numberFormatters : /* @__PURE__ */ new Map(), at = ve(G.__meta) ? G.__meta : {};
  Ch++;
  const gt = {
    version: o,
    cid: Ch,
    locale: l,
    fallbackLocale: p,
    messages: m,
    modifiers: E,
    pluralRules: A,
    missing: R,
    missingWarn: S,
    fallbackWarn: W,
    fallbackFormat: et,
    unresolving: j,
    postTranslation: Z,
    processor: $,
    warnHtmlMessage: D,
    escapeParameter: J,
    messageCompiler: F,
    messageResolver: rt,
    localeFallbacker: nt,
    fallbackContext: U,
    onWarn: n,
    __meta: at
  };
  return gt.datetimeFormats = b, gt.numberFormats = v, gt.__datetimeFormatters = dt, gt.__numberFormatters = st, __INTLIFY_PROD_DEVTOOLS__ && W_(gt, o, at), gt;
}
const Ru = (e) => ({ [e]: Ce() });
function hm(e, n, o, l, u) {
  const { missing: p, onWarn: m } = e;
  if (p !== null) {
    const b = p(e, o, n, u);
    return zt(b) ? b : n;
  } else
    return n;
}
function Mh(e, n) {
  var l, u;
  const o = e;
  ve(n) ? (l = o.__localeChainObjectCache) == null || l.delete(n) : (u = o.__localeChainCache) == null || u.delete(n);
}
function oc(e, n, o) {
  Mh(e, o), e.fallbackContext && Mh(e.fallbackContext, o), e.localeFallbacker(e, o, n);
}
function y1(e, n) {
  return e === n ? !1 : e.split("-")[0] === n.split("-")[0];
}
function v1(e, n) {
  const o = n.indexOf(e);
  if (o === -1)
    return !1;
  for (let l = o + 1; l < n.length; l++)
    if (y1(e, n[l]))
      return !0;
  return !1;
}
function pm(e, n, o, l, u, p, m) {
  const { fallbackLocale: b, localeFallbacker: v, onWarn: E } = e, A = v(
    e,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    b,
    o
  );
  for (let R = 0; R < A.length; R++) {
    const S = A[R], W = bn(bn(l, S) || {}, n);
    if (Ye(W) && zt(S))
      return S;
    hm(e, n, S, u, m);
  }
  return null;
}
function mm(e, n, o) {
  let l = `${e}__${n}`;
  return Ye(o) && !bf(o) && (l = `${l}__${JSON.stringify(o)}`), l;
}
function gm(e, n, o) {
  for (const l in o) {
    const u = `${n}__${l}`;
    for (const p of e.keys())
      (p === u || p.startsWith(`${u}__`)) && e.delete(p);
  }
}
function bm(e, n, o, l) {
  const [, u, p, m] = e;
  let b = o;
  return zt(u) ? n.key = u : Ye(u) && Object.keys(u).forEach((v) => {
    l.includes(v) ? b[v] = u[v] : n[v] = u[v];
  }), zt(p) ? n.locale = p : Ye(p) && (b = p), Ye(m) && (b = m), b;
}
function Ah(e, ...n) {
  const { datetimeFormats: o, unresolving: l, onWarn: u } = e, { __datetimeFormatters: p } = e;
  if (!zt(n[0]) && !Up(n[0]) && !vn(n[0]))
    return _c;
  const [m, b, v, E] = Gu(...n), A = We(v.missingWarn) ? v.missingWarn : e.missingWarn, R = We(v.fallbackWarn) ? v.fallbackWarn : e.fallbackWarn, S = !!v.part, W = Ef(e, v);
  if (!zt(m) || m === "") {
    const D = new Intl.DateTimeFormat(W.replace(/!/g, ""), E);
    return S ? D.formatToParts(b) : D.format(b);
  }
  const et = pm(e, m, W, o, A, R, "datetime format");
  if (!zt(et))
    return l ? Lc : m;
  const j = o[et][m], Z = mm(et, m, E);
  let $ = p.get(Z);
  return $ || ($ = new Intl.DateTimeFormat(et, _n({}, j, E)), p.set(Z, $)), S ? $.formatToParts(b) : $.format(b);
}
const ym = [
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
function Gu(...e) {
  const [n] = e, o = Ce(), l = Ce();
  let u;
  if (zt(n)) {
    const m = n.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!m)
      throw Wi(Hi.INVALID_ISO_DATE_ARGUMENT);
    const b = m[3] ? m[3].trim().startsWith("T") ? `${m[1].trim()}${m[3].trim()}` : `${m[1].trim()}T${m[3].trim()}` : m[1].trim();
    u = new Date(b);
    try {
      u.toISOString();
    } catch {
      throw Wi(Hi.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (Up(n)) {
    if (isNaN(n.getTime()))
      throw Wi(Hi.INVALID_DATE_ARGUMENT);
    u = n;
  } else if (vn(n))
    u = n;
  else
    throw Wi(Hi.INVALID_ARGUMENT);
  const p = bm(e, o, l, ym);
  return [o.key || "", u, o, p];
}
function Th(e, n, o) {
  gm(e.__datetimeFormatters, n, o);
}
function Rh(e, ...n) {
  const { numberFormats: o, unresolving: l, onWarn: u } = e, { __numberFormatters: p } = e;
  if (!vn(n[0]))
    return _c;
  const [m, b, v, E] = Xu(...n), A = We(v.missingWarn) ? v.missingWarn : e.missingWarn, R = We(v.fallbackWarn) ? v.fallbackWarn : e.fallbackWarn, S = !!v.part, W = Ef(e, v);
  if (!zt(m) || m === "") {
    const D = new Intl.NumberFormat(W.replace(/!/g, ""), E);
    return S ? D.formatToParts(b) : D.format(b);
  }
  const et = pm(e, m, W, o, A, R, "number format");
  if (!zt(et))
    return l ? Lc : m;
  const j = o[et][m], Z = mm(et, m, E);
  let $ = p.get(Z);
  return $ || ($ = new Intl.NumberFormat(et, _n({}, j, E)), p.set(Z, $)), S ? $.formatToParts(b) : $.format(b);
}
const vm = [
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
function Xu(...e) {
  const [n] = e, o = Ce(), l = Ce();
  if (!vn(n))
    throw Wi(Hi.INVALID_ARGUMENT);
  const u = n, p = bm(e, o, l, vm);
  return [o.key || "", u, o, p];
}
function Ph(e, n, o) {
  gm(e.__numberFormatters, n, o);
}
const _1 = (e) => e, w1 = (e) => "", E1 = "text", S1 = (e) => e.length === 0 ? "" : vf(e), x1 = Bp;
function Pu(e, n) {
  return e = Math.abs(e), n === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function k1(e) {
  var o, l;
  const n = vn(e.pluralIndex) ? e.pluralIndex : -1;
  return vn((o = e.named) == null ? void 0 : o.count) ? e.named.count : vn((l = e.named) == null ? void 0 : l.n) ? e.named.n : n;
}
function C1(e) {
  const n = Ce();
  for (const o of Object.keys(e)) {
    const l = e[o];
    n[o] = zt(l) ? Oc(l) : l;
  }
  return n;
}
function M1(e = {}) {
  var J, F, rt;
  const n = e.locale, o = k1(e), l = zt(n) && e.pluralRules && $e(bn(e.pluralRules, n)) ? e.pluralRules[n] : Pu, u = l === Pu ? void 0 : Pu, p = (nt) => nt[l(o, nt.length, u)], m = e.list || [], b = (nt) => m[nt], v = e.named || Ce(), E = vn(e.pluralIndex), A = e.escapeNamed ? C1(v) : null, R = (nt) => {
    let U;
    return A && nt in A ? U = A[nt] : (U = $p(nt) ? bn(v, nt) : v[nt], A && zt(U) && (U = Oc(U))), E && !U && (nt === "count" || nt === "n") ? e.pluralIndex : U;
  };
  function S(nt, U) {
    const G = $e(e.messages) ? e.messages(nt, !!U) : ve(e.messages) ? e.messages[nt] : !1;
    return G || (e.parent ? e.parent.message(nt) : w1);
  }
  const W = (nt) => e.modifiers ? bn(e.modifiers, nt) : _1, et = $e((J = e.processor) == null ? void 0 : J.normalize) ? e.processor.normalize : S1, j = $e((F = e.processor) == null ? void 0 : F.interpolate) ? e.processor.interpolate : x1, Z = zt((rt = e.processor) == null ? void 0 : rt.type) ? e.processor.type : E1, D = {
    list: b,
    named: R,
    plural: p,
    linked: (nt, ...U) => {
      const [G, dt] = U;
      let st = "text", at = "";
      U.length === 1 ? ve(G) ? (at = G.modifier || at, st = G.type || st) : zt(G) && (at = G || at) : U.length === 2 && (zt(G) && (at = G || at), zt(dt) && (st = dt || st));
      const gt = S(nt, !0)(D), Mt = gt === "" || gt === void 0 ? nt : gt, Ct = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        st === "vnode" && Ve(Mt) && at ? Mt[0] : Mt
      );
      if (!at)
        return Ct;
      const $t = W(at);
      return $e($t) ? $t(Ct, st) : Ct;
    },
    message: S,
    type: Z,
    interpolate: j,
    normalize: et,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: _n(Ce(), m, A || v, E ? { count: R("count"), n: R("n") } : {})
  };
  return D;
}
const Oh = () => "", A1 = Object.freeze(Ce()), Vi = (e) => $e(e), il = (e) => zt(e) || _s(e) || Vi(e);
function Nh(e, ...n) {
  const { fallbackFormat: o, postTranslation: l, unresolving: u, messageCompiler: p, fallbackLocale: m, messages: b } = e, [v, E] = Qu(...n), A = We(E.missingWarn) ? E.missingWarn : e.missingWarn, R = We(E.fallbackWarn) ? E.fallbackWarn : e.fallbackWarn, S = We(E.escapeParameter) ? E.escapeParameter : e.escapeParameter, W = !!E.resolvedMessage, et = zt(E.default) ? E.default : (We(E.default) ? E.default : o) ? p ? v : () => v : null, j = et != null && (zt(et) || $e(et)), Z = Ef(e, E);
  S && T1(E);
  let [$, D, J] = W ? [v, Z, bn(b, Z) || Ce()] : Ju(e, v, Z, m, R, A), F = $, rt = v;
  if (!W && !il(F) && j && (F = et, rt = F), !W && (!il(F) || !zt(D)))
    return u ? Lc : v;
  let nt = !1;
  const U = () => {
    nt = !0;
  }, G = Vi(F) ? F : _m(e, v, D, F, rt, U);
  if (nt)
    return F;
  const dt = e.processor == null ? G[am] : void 0, st = dt === void 0 ? M1(D1(e, D, J, E, S)) : void 0, at = O1(e, G, st, dt);
  let gt = l ? l(at, v) : at;
  if (S && zt(gt) && (gt = l_(gt)), __INTLIFY_PROD_DEVTOOLS__) {
    const Mt = {
      timestamp: Date.now(),
      key: zt(v) ? v : Vi(F) ? F.key : "",
      locale: D || (Vi(F) ? F.locale : ""),
      format: zt(F) ? F : Vi(F) ? F.source : "",
      message: gt
    };
    Mt.meta = _n({}, e.__meta, /* @__PURE__ */ m1() || {}), V_(Mt);
  }
  return gt;
}
function T1(e) {
  Ve(e.list) && (e.list = e.list.map((n) => zt(n) ? Oc(n) : n));
}
function R1(e) {
  return zt(e) ? e : Oc(Bp(e));
}
function P1(e, n) {
  return !n || $e(e == null ? void 0 : e.interpolate) ? e : _n({}, e, {
    interpolate: R1
  });
}
function Ju(e, n, o, l, u, p) {
  const { messages: m, onWarn: b, messageResolver: v, localeFallbacker: E } = e, A = E(e, l, o);
  let R = Ce(), S, W = null;
  const et = "translate";
  for (let j = 0; j < A.length && (S = A[j], R = bn(m, S) || Ce(), (W = v(R, n)) === null && (W = bn(R, n)), !il(W)); j++)
    if (!v1(S, A)) {
      const Z = hm(
        e,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        n,
        S,
        p,
        et
      );
      Z !== n && (W = Z);
    }
  return [W, S, R];
}
function _m(e, n, o, l, u, p) {
  const { messageCompiler: m, warnHtmlMessage: b } = e;
  if (Vi(l)) {
    const E = l;
    return E.locale = E.locale || o, E.key = E.key || n, E;
  }
  if (m == null) {
    const E = (() => l);
    return E.locale = o, E.key = n, E;
  }
  const v = m(l, I1(e, o, u, l, b, p));
  return v.locale = o, v.key = n, v.source = l, v;
}
function O1(e, n, o, l) {
  return o ? n(o) : l;
}
function N1(e) {
  const n = Object.getPrototypeOf(e);
  return n === Object.prototype || n === null;
}
function Qu(...e) {
  const [n, o, l] = e;
  if (!zt(n) && !vn(n) && !Vi(n) && !_s(n))
    throw Wi(Hi.INVALID_ARGUMENT);
  const u = vn(n) ? String(n) : (Vi(n), n);
  if (o === void 0 && l === void 0)
    return [u, A1];
  const p = Ce();
  return vn(o) ? p.plural = o : zt(o) ? p.default = o : Ye(o) && !(bf(o) && N1(o)) ? p.named = o : Ve(o) && (p.list = o), vn(l) ? p.plural = l : zt(l) ? p.default = l : Ye(l) && _n(p, l), [u, p];
}
function I1(e, n, o, l, u, p) {
  return {
    locale: n,
    key: o,
    warnHtmlMessage: u,
    onError: (m) => {
      throw p && p(m), m;
    },
    onCacheKey: (m) => Tv(n, o, m)
  };
}
function L1(e, n, o, l, u) {
  const { messages: p, messageResolver: m, localeFallbacker: b } = e, v = b(e, l, o);
  for (let E = 0; E < v.length; E++) {
    const A = bn(p, v[E]);
    if (A == null)
      continue;
    let R = A === u ? null : m(A, n);
    if (R === null && (R = bn(A, n)), il(R))
      return R;
  }
  return null;
}
function D1(e, n, o, l, u) {
  const { modifiers: p, pluralRules: m, messageResolver: b, fallbackLocale: v, fallbackContext: E } = e, A = We(l.fallbackWarn) ? l.fallbackWarn : e.fallbackWarn, R = We(l.missingWarn) ? l.missingWarn : e.missingWarn, W = {
    locale: n,
    modifiers: p,
    pluralRules: m,
    messages: (j, Z) => {
      let $ = b(o, j);
      if ($ == null && Z && E && L1(e, j, n, v, o) != null && ($ = Ju(e, j, n, v, A, R)[0]), $ == null && (E || Z)) {
        const [D, , J] = Ju(
          E || e,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          j,
          n,
          v,
          A,
          R
        );
        $ = D ?? b(J, j);
      }
      if (zt($) || _s($)) {
        let D = !1;
        const F = _m(e, j, n, $, j, () => {
          D = !0;
        });
        return D ? Oh : F;
      } else return Vi($) ? $ : Oh;
    }
  }, et = P1(e.processor, u);
  return et && (W.processor = et), l.list && (W.list = l.list), l.named && (W.named = l.named, u && (W.escapeNamed = !0)), vn(l.plural) && (W.pluralIndex = l.plural), W;
}
I_();
/*!
  * vue-i18n v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const F1 = "11.4.27";
function U1() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Pc().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const Cr = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: Y_,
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
function Wr(e, ...n) {
  return Nc(e, null, void 0);
}
const Zu = /* @__PURE__ */ ko("__translateVNode"), tf = /* @__PURE__ */ ko("__datetimeParts"), ef = /* @__PURE__ */ ko("__numberParts"), $1 = ko("__setPluralRules"), z1 = /* @__PURE__ */ ko("__injectWithOption"), la = /* @__PURE__ */ ko("__dispose");
let wm = null;
{
  const e = Pc().__VUE_INSTANCE_SETTERS__;
  Ve(e) && e.push((n) => {
    wm = n;
  });
}
function ds(e) {
  return !!$p(e);
}
function ol(e) {
  if (!ve(e) || _s(e))
    return e;
  for (const n in e)
    if (li(e, n))
      if (!n.includes("."))
        ve(e[n]) && ol(e[n]);
      else {
        const o = n.split("."), l = o.length - 1;
        let u = e, p = !1;
        for (let b = 0; b < l; b++) {
          if (o[b] === "__proto__")
            throw new Error(`unsafe key: ${o[b]}`);
          if (o[b] in u || (u[o[b]] = Ce()), !ve(u[o[b]])) {
            p = !0;
            break;
          }
          if (_s(u[o[b]]) && sm.includes(o[b + 1])) {
            p = !0;
            break;
          }
          u = u[o[b]];
        }
        p || (u[o[l]] = e[n], delete e[n]);
        const m = u[o[l]];
        ve(m) && ol(m);
      }
  return e;
}
function Em(e, n) {
  const { messages: o, __i18n: l, messageResolver: u, flatJson: p } = n, m = Ye(o) ? o : Ve(l) ? Ce() : { [e]: Ce() };
  if (Ve(l) && l.forEach((b) => {
    if ("locale" in b && "resource" in b) {
      const { locale: v, resource: E } = b;
      if (v) {
        if (ds(v))
          return;
        m[v] = bn(m, v) || Ce(), dc(E, m[v]);
      } else
        dc(E, m);
    } else
      zt(b) && dc(JSON.parse(b), m);
  }), u == null && p)
    for (const b in m)
      li(m, b) && ol(m[b]);
  return m;
}
function Sm(e) {
  return e.type;
}
function B1(e, n, o) {
  let l = ve(n.messages) ? n.messages : Ce();
  "__i18nGlobal" in o && (l = Em(e.locale.value, {
    messages: l,
    __i18n: o.__i18nGlobal
  }));
  const u = Object.keys(l);
  u.length && u.forEach((p) => {
    e.mergeLocaleMessage(p, l[p]);
  });
  {
    if (ve(n.datetimeFormats)) {
      const p = Object.keys(n.datetimeFormats);
      p.length && p.forEach((m) => {
        e.mergeDateTimeFormat(m, n.datetimeFormats[m]);
      });
    }
    if (ve(n.numberFormats)) {
      const p = Object.keys(n.numberFormats);
      p.length && p.forEach((m) => {
        e.mergeNumberFormat(m, n.numberFormats[m]);
      });
    }
  }
}
function Ih(e) {
  return Ri(v0, null, e, 0);
}
function Sf() {
  return wm ?? g0();
}
function xm(e) {
  return e.scope;
}
function j1(e, n) {
  const o = xm(e);
  o.active ? o.run(() => Qh(n)) : n();
}
const Lh = "__INTLIFY_META__", Dh = () => [], q1 = () => !1;
let Fh = 0;
function Uh(e) {
  return ((n, o, l, u) => e(o, l, Sf() || void 0, u));
}
const H1 = /* @__NO_SIDE_EFFECTS__ */ () => {
  const e = Sf();
  let n = null;
  return e && (n = Sm(e)[Lh]) ? { [Lh]: n } : null;
};
function nf(e = {}) {
  const { __root: n, __injectWithOption: o } = e, l = n === void 0, u = e.flatJson, p = bc ? yn : m0;
  let m = We(e.inheritLocale) ? e.inheritLocale : !0;
  const b = p(
    // prettier-ignore
    n && m ? n.locale.value : zt(e.locale) ? e.locale : vc
  ), v = p(
    // prettier-ignore
    n && m ? n.fallbackLocale.value : zt(e.fallbackLocale) || Ve(e.fallbackLocale) || Ye(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : b.value
  ), E = p(Em(b.value, e)), A = p(Ye(e.datetimeFormats) ? e.datetimeFormats : { [b.value]: {} }), R = p(Ye(e.numberFormats) ? e.numberFormats : { [b.value]: {} });
  let S = n ? n.missingWarn : We(e.missingWarn) || yc(e.missingWarn) ? e.missingWarn : !0, W = n ? n.fallbackWarn : We(e.fallbackWarn) || yc(e.fallbackWarn) ? e.fallbackWarn : !0, et = n ? n.fallbackRoot : We(e.fallbackRoot) ? e.fallbackRoot : !0, j = !!e.fallbackFormat, Z = $e(e.missing) ? e.missing : null, $ = $e(e.missing) ? Uh(e.missing) : null, D = $e(e.postTranslation) ? e.postTranslation : null, J = n ? n.warnHtmlMessage : We(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, F = !!e.escapeParameter;
  const rt = n ? n.modifiers : Ye(e.modifiers) ? e.modifiers : {};
  let nt = e.pluralRules || n && n.pluralRules, U;
  U = (() => {
    l && kh(null);
    const ft = {
      version: F1,
      locale: b.value,
      fallbackLocale: v.value,
      messages: E.value,
      modifiers: rt,
      pluralRules: nt,
      missing: $ === null ? void 0 : $,
      missingWarn: S,
      fallbackWarn: W,
      fallbackFormat: j,
      unresolving: !0,
      postTranslation: D === null ? void 0 : D,
      warnHtmlMessage: J,
      escapeParameter: F,
      messageResolver: e.messageResolver,
      messageCompiler: e.messageCompiler,
      __meta: { framework: "vue" }
    };
    ft.datetimeFormats = A.value, ft.numberFormats = R.value;
    const kt = b1(ft);
    return l && kh(kt), kt;
  })(), oc(U, b.value, v.value);
  function dt() {
    return [
      b.value,
      v.value,
      E.value,
      A.value,
      R.value
    ];
  }
  const st = Ke({
    get: () => b.value,
    set: (ft) => {
      U.locale = ft, b.value = ft;
    }
  });
  function at(ft) {
    l || (U.fallbackContext = g1());
    try {
      return ft();
    } finally {
      l || (U.fallbackContext = void 0);
    }
  }
  function gt(ft) {
    at(() => oc(U, b.value, ft));
  }
  const Mt = Ke({
    get: () => v.value,
    set: (ft) => {
      v.value = ft, U.fallbackLocale = v.value, gt(v.value);
    }
  }), Ct = Ke(() => E.value), $t = /* @__PURE__ */ Ke(() => A.value), Ut = /* @__PURE__ */ Ke(() => R.value);
  function ce() {
    return $e(D) ? D : null;
  }
  function Ge(ft) {
    D = ft, U.postTranslation = ft;
  }
  function _e() {
    return Z;
  }
  function Qt(ft) {
    $ = $e(ft) ? Uh(ft) : null, Z = $e(ft) ? ft : null, U.missing = $;
  }
  const fe = (ft, kt, Oe, ae, mr, An) => {
    dt();
    let Yr;
    try {
      __INTLIFY_PROD_DEVTOOLS__, Yr = at(() => ft(U));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (Oe !== "translate exists" && // for not `te` (e.g `t`)
    vn(Yr) && Yr === Lc || Oe === "translate exists" && !Yr) {
      const [Ao, ws, pa] = kt();
      return n && et ? ae(n) : mr(Ao);
    } else {
      if (An(Yr))
        return Yr;
      throw Wr(Cr.UNEXPECTED_RETURN_TYPE);
    }
  };
  function Me(...ft) {
    return fe((kt) => Reflect.apply(Nh, null, [kt, ...ft]), () => Qu(...ft), "translate", (kt) => Reflect.apply(kt.t, kt, [...ft]), (kt) => kt, (kt) => zt(kt));
  }
  function Ft(...ft) {
    const [kt, Oe, ae] = ft;
    if (ae && !ve(ae))
      throw Wr(Cr.INVALID_ARGUMENT);
    return Me(kt, Oe, _n({ resolvedMessage: !0 }, ae || {}));
  }
  function ge(...ft) {
    return fe((kt) => Reflect.apply(Ah, null, [kt, ...ft]), () => Gu(...ft), "datetime format", (kt) => Reflect.apply(kt.d, kt, [...ft]), () => _c, (kt) => zt(kt) || Ve(kt));
  }
  function Yt(...ft) {
    return fe((kt) => Reflect.apply(Rh, null, [kt, ...ft]), () => Xu(...ft), "number format", (kt) => Reflect.apply(kt.n, kt, [...ft]), () => _c, (kt) => zt(kt) || Ve(kt));
  }
  function re(ft) {
    return ft.map((kt) => zt(kt) || vn(kt) || We(kt) ? Ih(String(kt)) : kt);
  }
  const se = {
    normalize: re,
    interpolate: (ft) => ft,
    type: "vnode"
  };
  function ie(...ft) {
    return fe((kt) => {
      let Oe;
      const ae = kt;
      try {
        ae.processor = se, Oe = Reflect.apply(Nh, null, [ae, ...ft]);
      } finally {
        ae.processor = null;
      }
      return Oe;
    }, () => Qu(...ft), "translate", (kt) => kt[Zu](...ft), (kt) => [Ih(kt)], (kt) => Ve(kt));
  }
  function Zt(...ft) {
    return fe((kt) => Reflect.apply(Rh, null, [kt, ...ft]), () => Xu(...ft), "number format", (kt) => kt[ef](...ft), Dh, (kt) => zt(kt) || Ve(kt));
  }
  function we(...ft) {
    return fe((kt) => Reflect.apply(Ah, null, [kt, ...ft]), () => Gu(...ft), "datetime format", (kt) => kt[tf](...ft), Dh, (kt) => zt(kt) || Ve(kt));
  }
  function jt(ft) {
    nt = ft, U.pluralRules = nt;
  }
  function Ae(ft, kt) {
    const Oe = Mn(ft), ae = U.messageResolver(Oe, kt);
    return ae === null ? bn(Oe, kt) : ae;
  }
  function zn(ft, kt) {
    return fe(() => {
      if (!ft)
        return !1;
      const Oe = zt(kt) ? kt : b.value, ae = zt(kt) ? [Oe] : U.localeFallbacker(U, v.value, Oe);
      for (let mr = 0; mr < ae.length; mr++)
        if (il(Ae(ae[mr], ft)))
          return !0;
      return !1;
    }, () => [ft], "translate exists", (Oe) => Reflect.apply(Oe.te, Oe, [ft, kt]), q1, (Oe) => We(Oe));
  }
  function fn(ft) {
    let kt = null;
    const Oe = U.localeFallbacker(U, v.value, b.value);
    for (let ae = 0; ae < Oe.length; ae++) {
      const mr = Ae(Oe[ae], ft);
      if (mr != null) {
        kt = mr;
        break;
      }
    }
    return kt;
  }
  function Cn(ft) {
    const kt = fn(ft);
    return kt ?? (n && et ? n.tm(ft) || {} : {});
  }
  function Mn(ft) {
    return bn(E.value, ft) || {};
  }
  function ze(ft, kt) {
    ds(ft) || (u && ol(kt), E.value[ft] = kt, U.messages = E.value);
  }
  function N(ft, kt) {
    ds(ft) || (E.value[ft] = bn(E.value, ft) || {}, u && ol(kt), dc(kt, E.value[ft]), U.messages = E.value);
  }
  function z(ft) {
    return bn(A.value, ft) || {};
  }
  function ut(ft, kt) {
    ds(ft) || (A.value[ft] = kt, U.datetimeFormats = A.value, Th(U, ft, kt));
  }
  function Nt(ft, kt) {
    ds(ft) || (A.value[ft] = _n(bn(A.value, ft) || {}, kt), U.datetimeFormats = A.value, Th(U, ft, kt));
  }
  function Gt(ft) {
    return bn(R.value, ft) || {};
  }
  function qt(ft, kt) {
    ds(ft) || (R.value[ft] = kt, U.numberFormats = R.value, Ph(U, ft, kt));
  }
  function de(ft, kt) {
    ds(ft) || (R.value[ft] = _n(bn(R.value, ft) || {}, kt), U.numberFormats = R.value, Ph(U, ft, kt));
  }
  Fh++, ps(v, () => gt(v.value), { deep: !0, flush: "sync" }), n && bc && (ps(n.locale, (ft) => {
    m && (b.value = ft, U.locale = ft, oc(U, b.value, v.value));
  }), ps(n.fallbackLocale, (ft) => {
    m && (v.value = ft, U.fallbackLocale = v.value, oc(U, b.value, v.value));
  }));
  const Te = {
    id: Fh,
    locale: st,
    fallbackLocale: Mt,
    get inheritLocale() {
      return m;
    },
    set inheritLocale(ft) {
      m = ft, ft && n && (st.value = n.locale.value, Mt.value = n.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(E.value).sort();
    },
    messages: Ct,
    get modifiers() {
      return rt;
    },
    get pluralRules() {
      return nt || {};
    },
    get isGlobal() {
      return l;
    },
    get missingWarn() {
      return S;
    },
    set missingWarn(ft) {
      S = ft, U.missingWarn = S;
    },
    get fallbackWarn() {
      return W;
    },
    set fallbackWarn(ft) {
      W = ft, U.fallbackWarn = W;
    },
    get fallbackRoot() {
      return et;
    },
    set fallbackRoot(ft) {
      et = ft;
    },
    get fallbackFormat() {
      return j;
    },
    set fallbackFormat(ft) {
      j = ft, U.fallbackFormat = j;
    },
    get warnHtmlMessage() {
      return J;
    },
    set warnHtmlMessage(ft) {
      J = ft, U.warnHtmlMessage = ft;
    },
    get escapeParameter() {
      return F;
    },
    set escapeParameter(ft) {
      F = ft, U.escapeParameter = ft;
    },
    t: Me,
    getLocaleMessage: Mn,
    setLocaleMessage: ze,
    mergeLocaleMessage: N,
    getPostTranslationHandler: ce,
    setPostTranslationHandler: Ge,
    getMissingHandler: _e,
    setMissingHandler: Qt,
    [$1]: jt
  };
  return Te.datetimeFormats = $t, Te.numberFormats = Ut, Te.rt = Ft, Te.te = zn, Te.tm = Cn, Te.d = ge, Te.n = Yt, Te.getDateTimeFormat = z, Te.setDateTimeFormat = ut, Te.mergeDateTimeFormat = Nt, Te.getNumberFormat = Gt, Te.setNumberFormat = qt, Te.mergeNumberFormat = de, Te[z1] = o, Te[Zu] = ie, Te[tf] = we, Te[ef] = Zt, Te;
}
const xf = {
  tag: {
    type: [String, Object]
  },
  locale: {
    type: String
  },
  scope: {
    type: String,
    // NOTE: avoid https://github.com/microsoft/rushstack/issues/1050
    validator: (e) => e === "parent" || e === "global",
    default: "parent"
    /* ComponentI18nScope */
  },
  i18n: {
    type: Object
  }
};
function W1({ slots: e }, n) {
  return n.length === 1 && n[0] === "default" ? (e.default ? e.default() : []).reduce((l, u) => [
    ...l,
    // prettier-ignore
    ...u.type === en ? u.children : [u]
  ], []) : n.reduce((o, l) => {
    const u = e[l];
    return u && (o[l] = u()), o;
  }, Ce());
}
function km() {
  return en;
}
const V1 = /* @__PURE__ */ of({
  /* eslint-disable */
  name: "i18n-t",
  props: _n({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (e) => vn(e) || !isNaN(e)
    }
  }, xf),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const { slots: o, attrs: l } = n, u = e.i18n || pr({
      useScope: e.scope,
      __useComponent: !0
    });
    return () => {
      const p = () => {
        const v = Object.keys(o).filter((R) => R[0] !== "_"), E = Ce();
        e.locale && (E.locale = e.locale), e.plural !== void 0 && (E.plural = zt(e.plural) ? +e.plural : e.plural);
        const A = W1(n, v);
        return u[Zu](e.keypath, A, E);
      }, m = _n(Ce(), l), b = zt(e.tag) || ve(e.tag) ? e.tag : km();
      return ve(b) ? hc(b, m, { default: p }) : hc(b, m, p());
    };
  }
}), $h = V1;
function K1(e) {
  return Ve(e) && !zt(e[0]);
}
function Cm(e, n, o, l) {
  const { slots: u, attrs: p } = n;
  return () => {
    const m = () => {
      const E = { part: !0 };
      let A = Ce();
      e.locale && (E.locale = e.locale), zt(e.format) ? E.key = e.format : ve(e.format) && (zt(e.format.key) && (E.key = e.format.key), A = Object.keys(e.format).reduce((W, et) => o.includes(et) ? _n(Ce(), W, { [et]: e.format[et] }) : W, Ce()));
      const R = l(e.value, E, A);
      let S = [E.key];
      return Ve(R) ? S = R.map((W, et) => {
        const j = u[W.type], Z = j ? j({ [W.type]: W.value, index: et, parts: R }) : [W.value];
        return K1(Z) && (Z[0].key = `${W.type}-${et}`), Z;
      }) : zt(R) && (S = [R]), S;
    }, b = _n(Ce(), p), v = zt(e.tag) || ve(e.tag) ? e.tag : km();
    return ve(v) ? hc(v, b, { default: m }) : hc(v, b, m());
  };
}
const Y1 = /* @__PURE__ */ of({
  /* eslint-disable */
  name: "i18n-n",
  props: _n({
    value: {
      type: Number,
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, xf),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const o = e.i18n || pr({
      useScope: e.scope,
      __useComponent: !0
    });
    return Cm(e, n, vm, (...l) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      o[ef](...l)
    ));
  }
}), zh = Y1;
function G1(e, n) {
  const o = e;
  if (e.mode === "composition")
    return o.__getInstance(n) || e.global;
  {
    const l = o.__getInstance(n);
    return l != null ? l.__composer : e.global.__composer;
  }
}
function X1(e) {
  const n = (m) => {
    const { instance: b, value: v } = m;
    if (!b || !b.$)
      throw Wr(Cr.UNEXPECTED_ERROR);
    const E = G1(e, b.$), A = Bh(v);
    return [
      Reflect.apply(E.t, E, [...jh(A)]),
      E
    ];
  };
  return {
    created: (m, b) => {
      const [v, E] = n(b);
      if (bc) {
        const A = xm(b.instance.$);
        A.active && (m.__i18nWatcher = A.run(() => ps(E.locale, () => {
          b.instance && b.instance.$forceUpdate();
        })));
      }
      m.__composer = E, m.textContent = v;
    },
    unmounted: (m) => {
      bc && m.__i18nWatcher && (m.__i18nWatcher(), m.__i18nWatcher = void 0, delete m.__i18nWatcher), m.__composer && (m.__composer = void 0, delete m.__composer);
    },
    beforeUpdate: (m, { value: b }) => {
      if (m.__composer) {
        const v = m.__composer, E = Bh(b);
        m.textContent = Reflect.apply(v.t, v, [
          ...jh(E)
        ]);
      }
    },
    getSSRProps: (m) => {
      const [b] = n(m);
      return { textContent: b };
    }
  };
}
function Bh(e) {
  if (zt(e))
    return { path: e };
  if (Ye(e)) {
    if (!("path" in e))
      throw Wr(Cr.REQUIRED_VALUE, "path");
    return e;
  } else
    throw Wr(Cr.INVALID_VALUE);
}
function jh(e) {
  const { path: n, locale: o, args: l, choice: u, plural: p } = e, m = {}, b = l || {};
  return zt(o) && (m.locale = o), vn(u) && (m.plural = u), vn(p) && (m.plural = p), [n, b, m];
}
function J1(e, n, ...o) {
  const l = Ye(o[0]) ? o[0] : {};
  (We(l.globalInstall) ? l.globalInstall : !0) && ([$h.name, "I18nT"].forEach((p) => e.component(p, $h)), [zh.name, "I18nN"].forEach((p) => e.component(p, zh)), [Wh.name, "I18nD"].forEach((p) => e.component(p, Wh))), e.directive("t", X1(n));
}
const Q1 = /* @__PURE__ */ ko("global-vue-i18n");
function Z1(e = {}) {
  const n = We(e.globalInjection) ? e.globalInjection : !0, o = /* @__PURE__ */ new Map(), [l, u] = t3(e), p = /* @__PURE__ */ ko("");
  function m(A) {
    return o.get(A) || null;
  }
  function b(A, R) {
    o.set(A, R);
  }
  function v(A) {
    o.delete(A);
  }
  const E = {
    // mode
    get mode() {
      return "composition";
    },
    // install plugin
    install(A, ...R) {
      if (A.__VUE_I18N_SYMBOL__ = p, A.provide(A.__VUE_I18N_SYMBOL__, E), Ye(R[0])) {
        const et = R[0];
        E.__composerExtend = et.__composerExtend, E.__vueI18nExtend = et.__vueI18nExtend;
      }
      let S = null;
      n && (S = a3(A, E.global)), J1(A, E, ...R);
      const W = A.unmount;
      A.unmount = () => {
        S && S(), E.dispose(), W();
      };
    },
    // global accessor
    get global() {
      return u;
    },
    dispose() {
      l.stop();
    },
    // @internal
    __instances: o,
    // @internal
    __getInstance: m,
    // @internal
    __setInstance: b,
    // @internal
    __deleteInstance: v
  };
  return E;
}
function pr(e = {}) {
  const n = Sf();
  if (n == null)
    throw Wr(Cr.MUST_BE_CALL_SETUP_TOP);
  if (!n.isCE && n.appContext.app != null && !n.appContext.app.__VUE_I18N_SYMBOL__)
    throw Wr(Cr.NOT_INSTALLED);
  const o = e3(n), l = r3(o), u = Sm(n), p = n3(e, u);
  if (p === "global")
    return B1(l, e, u), l;
  if (p === "parent") {
    let v = qh(o, n, e.__useComponent);
    return v == null && (v = l), v;
  }
  if (p === "isolated") {
    if (o.mode !== "composition")
      throw Wr(Cr.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const v = o, E = _n({}, e), A = qh(o, n);
    E.__root = A || l;
    const R = nf(E);
    return v.__composerExtend && (R[la] = v.__composerExtend(R)), b0() && Qh(() => {
      const W = R[la];
      W && (W(), delete R[la]);
    }), R;
  }
  const m = o;
  let b = m.__getInstance(n);
  if (b == null) {
    const v = _n({}, e);
    "__i18n" in u && (v.__i18n = u.__i18n), l && (v.__root = l), b = nf(v), m.__composerExtend && (b[la] = m.__composerExtend(b)), m.__setInstance(n, b), o3(m, n, b);
  }
  return b;
}
function t3(e, n) {
  const o = h0(), l = o.run(() => nf(e));
  if (l == null)
    throw Wr(Cr.UNEXPECTED_ERROR);
  return [o, l];
}
function e3(e) {
  const n = y0(e.isCE ? Q1 : e.appContext.app.__VUE_I18N_SYMBOL__);
  if (!n)
    throw Wr(e.isCE ? Cr.NOT_INSTALLED_WITH_PROVIDE : Cr.UNEXPECTED_ERROR);
  return n;
}
function n3(e, n) {
  return bf(e) ? "__i18n" in n ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function r3(e) {
  return e.mode === "composition" ? e.global : e.global.__composer;
}
function qh(e, n, o = !1) {
  let l = null;
  const u = n.root;
  let p = i3(n, o);
  for (; p != null; ) {
    const m = e;
    if (e.mode === "composition" && (l = m.__getInstance(p)), l != null || u === p)
      break;
    p = p.parent;
  }
  return l;
}
function i3(e, n = !1) {
  return e == null ? null : n && e.vnode.ctx || e.parent;
}
function o3(e, n, o) {
  sl(() => {
  }, n), j1(n, () => {
    const l = o;
    e.__deleteInstance(n);
    const u = l[la];
    u && (u(), delete l[la]);
  });
}
const s3 = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], Hh = ["t", "rt", "d", "n", "tm", "te"];
function a3(e, n) {
  const o = /* @__PURE__ */ Object.create(null);
  return s3.forEach((u) => {
    const p = Object.getOwnPropertyDescriptor(n, u);
    if (!p)
      throw Wr(Cr.UNEXPECTED_ERROR);
    const m = p0(p.value) ? {
      get() {
        return p.value.value;
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      set(b) {
        p.value.value = b;
      }
    } : {
      get() {
        return p.get && p.get();
      }
    };
    Object.defineProperty(o, u, m);
  }), e.config.globalProperties.$i18n = o, Hh.forEach((u) => {
    const p = Object.getOwnPropertyDescriptor(n, u);
    if (!p || !p.value)
      throw Wr(Cr.UNEXPECTED_ERROR);
    Object.defineProperty(e.config.globalProperties, `$${u}`, p);
  }), () => {
    delete e.config.globalProperties.$i18n, Hh.forEach((u) => {
      delete e.config.globalProperties[`$${u}`];
    });
  };
}
const l3 = /* @__PURE__ */ of({
  /* eslint-disable */
  name: "i18n-d",
  props: _n({
    value: {
      type: [Number, Date],
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, xf),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const o = e.i18n || pr({
      useScope: e.scope,
      __useComponent: !0
    });
    return Cm(e, n, ym, (...l) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      o[tf](...l)
    ));
  }
}), Wh = l3;
U1();
f1(q_);
d1(l1);
h1(X_);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const e = Pc();
  e.__INTLIFY__ = !0, H_(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const gs = Z1({
  globalInjection: !0,
  locale: typeof document > "u" ? "en" : document.documentElement.lang || "en",
  fallbackLocale: "en",
  messages: Av,
  missingWarn: !1,
  fallbackWarn: !1
});
function ne(e, ...n) {
  if (!e) return "";
  const o = typeof document > "u" ? "" : document.documentElement.lang;
  o && gs.global.locale.value !== o && (gs.global.locale.value = o);
  const l = gs.global.t(e, ...n);
  return l !== e ? l : typeof window < "u" && typeof window.gettext == "function" ? window.gettext(e) : e;
}
const Ou = {
  Name: ""
};
class wc {
  constructor(n = {}) {
    Object.assign(this, Ou), Object.assign(this, n);
  }
  // Get only the required properties
  getRequiredProperties() {
    const { name: n, description: o, category: l, subcategory: u } = this;
    return { name: n, description: o, category: l, subcategory: u };
  }
  // Get all custom/optional properties (everything except the required ones)
  getCustomProperties() {
    const n = {}, o = Object.keys(Ou);
    for (const [l, u] of Object.entries(this))
      o.includes(l) || (n[l] = u);
    return n;
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Item instance from API data
  static fromJSON(n) {
    return new wc(n);
  }
  // Clone the item with all its properties
  clone() {
    return new wc({ ...this });
  }
  // Check if all required properties are present and valid
  isValid() {
    return Object.keys(Ou).every(
      (n) => this[n] !== void 0 && this[n] !== null
    );
  }
  // Update properties while preserving existing ones
  update(n = []) {
    return Object.assign(this, Object.fromEntries(n)), this;
  }
}
const Nu = {
  Name: ""
};
class Ec {
  constructor(n = {}) {
    Object.assign(this, Nu), Object.assign(this, n);
  }
  // Get only the required properties
  getRequiredProperties() {
    const { name: n, description: o, category: l, subcategory: u } = this;
    return { name: n, description: o, category: l, subcategory: u };
  }
  // Get all custom/optional properties (everything except the required ones)
  getCustomProperties() {
    const n = {}, o = Object.keys(Nu);
    for (const [l, u] of Object.entries(this))
      o.includes(l) || (n[l] = u);
    return n;
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Location instance from API data
  static fromJSON(n) {
    return new Ec(n);
  }
  // Clone the item with all its properties
  clone() {
    return new Ec({ ...this });
  }
  // Check if all required properties are present and valid
  isValid() {
    return Object.keys(Nu).every(
      (n) => this[n] !== void 0 && this[n] !== null
    );
  }
  // Update properties while preserving existing ones
  update(n = []) {
    return Object.assign(this, Object.fromEntries(n)), this;
  }
}
const c3 = {
  Name: ""
};
class Sc {
  constructor(n = {}) {
    Object.assign(this, c3), z0(n) || Object.assign(this, n);
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Customer instance from API data
  static fromJSON(n) {
    return new Sc(n);
  }
  // Clone the item with all its properties
  clone() {
    return new Sc({ ...this });
  }
  // Update properties while preserving existing ones
  update(n = []) {
    return Object.assign(this, Object.fromEntries(n)), this;
  }
}
const xr = {
  async getItemtree(e, n = null, o = null, l = null) {
    let u = "";
    return n && (u += "&item=" + window.admin_escape(n)), o && (u += "&location=" + window.admin_escape(o)), l && (u += "&customer=" + window.admin_escape(l)), oa.get("forecast/itemtree/?measure=" + e + u);
  },
  async getLocationtree(e, n = null, o = null, l = null) {
    let u = "";
    return n && (u += "&item=" + window.admin_escape(n)), o && (u += "&location=" + window.admin_escape(o)), l && (u += "&customer=" + window.admin_escape(l)), oa.get("forecast/locationtree/?measure=" + e + u);
  },
  async getCustomertree(e, n = null, o = null, l = null) {
    let u = "";
    return n && (u += "&item=" + window.admin_escape(n)), o && (u += "&location=" + window.admin_escape(o)), l && (u += "&customer=" + window.admin_escape(l)), oa.get("forecast/customertree/?measure=" + e + u);
  },
  async getForecastDetails(e, n = null, o = null, l = null) {
    let u = "";
    return n && (u += "&item=" + window.admin_escape(n)), o && (u += "&location=" + window.admin_escape(o)), l && (u += "&customer=" + window.admin_escape(l)), oa.get("forecast/detail/?measure=" + e + u);
  },
  async postForecastDetails(e) {
    return oa.wspost("forecast/detail/", e);
  },
  async savePreferences(e) {
    return oa.post("settings/", e);
  }
}, Pe = gs.global.t, Kr = E0("forecasts", {
  state: () => ({
    item: new wc(),
    location: new Ec(),
    customer: new Sc(),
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
    bucketsperyear(e) {
      switch (window.bucketsperyear[0].bucketcount) {
        case 12:
          e.horizonbuckets = "month";
          break;
        case 4:
          e.horizonbuckets = "quarter";
          break;
        case 1:
          e.horizonbuckets = "year";
          break;
        case "default":
          e.horizonbuckets = "week";
          break;
      }
    },
    preferences(e) {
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
      return e.tableRows = window.preferences.rows === void 0 ? n : window.preferences.rows, e.showDescription = window.preferences.showdescription === void 0 ? !1 : window.preferences.showdescription, window.location.pathname.split("/editor/")[1] !== "" && (e.currentSequence = "ILC"), window.preferences;
    },
    currentBucketName: () => window.currentbucket
  },
  actions: {
    createFilteredRoot(e) {
      const n = {
        item: e,
        description: null,
        values: [],
        lvl: 0,
        children: !1,
        visible: !0,
        expanded: 0
      };
      return In(this.itemTree).length > 0 ? (n.values = [
        {
          bucketname: this.treeBuckets[0],
          value: In(this.itemTree).map((o) => o.values[0].value).reduce((o, l) => l = o + l)
        },
        {
          bucketname: this.treeBuckets[1],
          value: In(this.itemTree).map((o) => o.values[1].value).reduce((o, l) => l = o + l)
        },
        {
          bucketname: this.treeBuckets[2],
          value: In(this.itemTree).map((o) => o.values[2].value).reduce((o, l) => l = o + l)
        }
      ], n.children = !0) : In(this.locationTree).length > 0 ? n.values = In(this.locationTree)[0].values : In(this.customerTree).length > 0 && (n.values = In(this.customerTree)[0].values), n;
    },
    // fetch trees and forecast details in parallel
    async loadForecasts(e = null, n = null, o = null) {
      this.loading = !0, this.error = null;
      try {
        const [l, u, p, m] = await Promise.all([
          xr.getItemtree(
            this.currentMeasure,
            e,
            n,
            o
          ),
          xr.getLocationtree(
            this.currentMeasure,
            e,
            n,
            o
          ),
          xr.getCustomertree(
            this.currentMeasure,
            e,
            n,
            o
          ),
          xr.getForecastDetails(
            this.currentMeasure,
            e,
            n,
            o
          )
        ]);
        return this.processItemTree(l), this.processLocationTree(u), this.processCustomerTree(p), this.processForecastDetails(m), { itemResult: l, locationResult: u, customerResult: p, detailsResult: m };
      } catch (l) {
        throw console.error("Batch API Error:", l), this.setError({
          title: Pe("Error"),
          message: Pe("Unable to fetch forecast data"),
          details: l.message,
          type: "error"
        }), l;
      } finally {
        this.loading = !1;
      }
    },
    // Extract processing logic for item tree
    processItemTree(e) {
      const { loading: n, backendError: o, responseData: l } = e;
      if (this.loading = n, o)
        throw this.setError({
          title: Pe("Error"),
          message: Pe("API Error"),
          details: "",
          type: "error"
        }), new Error(o.value.message || Pe("API Error"));
      if (l.value) {
        const u = In(l.value);
        if (u.length === 0) {
          this.itemTree = u;
          return;
        }
        this.treeBuckets = u[0].values.map((p) => p.bucketname), u[0].lvl === 0 && (this.item.Name = u[0].item, u[0].children && (this.treeExpansion.item[0].add(u[0].item), u[0].expanded = 1)), this.itemTree = u;
      }
    },
    // Extract processing logic for location tree
    processLocationTree(e) {
      const { loading: n, backendError: o, responseData: l } = e;
      if (this.loading = n, o)
        throw this.setError({
          title: Pe("Error"),
          message: Pe("API Error"),
          details: "",
          type: "error"
        }), new Error(o.value.message || Pe("API Error"));
      if (l.value) {
        const u = In(l.value);
        u.length > 0 && (this.treeBuckets = u[0].values.map((p) => p.bucketname)), u[0] && u[0].lvl === 0 && (this.location.Name = u[0].location, u[0].children && (this.treeExpansion.location[0].add(u[0].location), u[0].expanded = 1)), this.locationTree = u;
      }
    },
    // Extract processing logic for customer tree
    processCustomerTree(e) {
      const { loading: n, backendError: o, responseData: l } = e;
      if (this.loading = n, o)
        throw this.setError({
          title: Pe("Error"),
          message: Pe("API Error"),
          details: "",
          type: "error"
        }), new Error(o.value.message || Pe("API Error"));
      if (l.value) {
        const u = In(l.value);
        u.length > 0 && (this.treeBuckets = u[0].values.map((p) => p.bucketname)), u[0] && u[0].lvl === 0 && (this.customer.Name = u[0].customer, u[0].children && (this.treeExpansion.customer[0].add(u[0].customer), u[0].expanded = 1)), this.customerTree = u;
      }
    },
    // Extract processing logic for forecast details
    processForecastDetails(e) {
      const { loading: n, backendError: o, responseData: l } = e;
      this.loading = n;
      const u = gs.global.t;
      if (o)
        throw this.setError({
          title: u("Error"),
          message: u("API Error"),
          details: "",
          type: "error"
        }), new Error(o.value.message || u("API Error"));
      if (l.value) {
        const p = In(l.value);
        if (this.item.update(p.attributes.item), this.itemTree[0] && this.itemTree[0].item === this.item.Name) {
          const m = p.attributes.item.find(
            (b) => [u("Description").toLowerCase(), "description"].includes(
              b[0].toLowerCase()
            )
          );
          m && (this.itemTree[0].description = m[1]);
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
        const e = window.location.pathname.split("/editor/")[1];
        if (e !== "") {
          const n = decodeURIComponent(
            window.admin_unescape(e.replace(/\/$/, ""))
          );
          await this.loadForecasts(n, null, null), this.itemTree.unshift(this.createFilteredRoot(n)), this.itemTree[0].expanded = 1;
        } else
          await this.loadForecasts(), this.itemTree[0].expanded = 1, this.locationTree[0].expanded = 1, this.customerTree[0].expanded = 1;
        return !0;
      } catch {
        return !1;
      }
    },
    async setCurrentMeasure(e, n = !0) {
      this.currentMeasure !== e && (this.currentMeasure = e, this.currentSequence !== null && await this.reloadForecasts() && n && await this.savePreferences());
    },
    async setCurrentSequence(e, n = !0) {
      this.currentSequence !== e && (this.currentSequence = e, this.currentMeasure !== null && await this.reloadForecasts() && n && await this.savePreferences());
    },
    setCurrentHeight(e) {
      this.dataRowHeight = e, this.preferences.height = e;
    },
    async setItemLocationCustomer(e, n, o, l, u = !1) {
      let p = [];
      const m = n.Name;
      this[e].Name = m, this[e].Description = n.Description;
      const b = this.currentSequence.split("").map((R) => R === "I" ? "item" : R === "L" ? "location" : "customer");
      let v = !1;
      const E = { item: null, location: null, customer: null }, A = { item: null, location: null, customer: null };
      for (let R of b) {
        if (v) {
          const S = b.slice(b.indexOf(R));
          if (S.length > 0) {
            const W = S.map((j) => {
              switch (j) {
                case "item":
                  return xr.getItemtree(
                    this.currentMeasure,
                    E.item,
                    E.location,
                    E.customer
                  );
                case "location":
                  return xr.getLocationtree(
                    this.currentMeasure,
                    E.item,
                    E.location,
                    E.customer
                  );
                case "customer":
                  return xr.getCustomertree(
                    this.currentMeasure,
                    E.item,
                    E.location,
                    E.customer
                  );
              }
            }), et = await Promise.all(W);
            for (let j = 0; j < S.length; j++) {
              const Z = S[j];
              Z === "item" ? this.processItemTree(et[j]) : Z === "location" ? this.processLocationTree(et[j]) : Z === "customer" && this.processCustomerTree(et[j]);
            }
            v = !1;
          }
        }
        E[R] = this[R].Name, R === e ? (v = !0, A[R] = m) : A[R] = this[R].Name;
      }
      if (!u) {
        this.treeExpansion[e][l].delete(m), await this.getForecastDetails(
          A.item,
          A.location,
          A.customer
        );
        return;
      }
      if (o) {
        let R = 0;
        switch (e) {
          case "item": {
            R = this.itemTree.findIndex((S) => S.item === m) + 1, p = await this.getItemtree(
              A.item,
              A.location,
              A.customer
            ), this.itemTree.splice(R, 0, ...p), Object.prototype.hasOwnProperty.call(
              this.treeExpansion.item,
              l
            ) || (this.treeExpansion.item[l] = /* @__PURE__ */ new Set()), this.treeExpansion.item[l].add(m);
            break;
          }
          case "location":
            R = this.locationTree.findIndex((S) => S.location === m) + 1, p = await this.getLocationtree(
              A.item,
              A.location,
              A.customer
            ), this.locationTree.splice(R, 0, ...p), Object.prototype.hasOwnProperty.call(
              this.treeExpansion.location,
              l
            ) || (this.treeExpansion.location[l] = /* @__PURE__ */ new Set()), this.treeExpansion.location[l].add(m);
            break;
          case "customer":
            R = this.customerTree.findIndex((S) => S.customer === m) + 1, p = await this.getCustomertree(
              A.item,
              A.location,
              A.customer
            ), this.customerTree.splice(R, 0, ...p), Object.prototype.hasOwnProperty.call(
              this.treeExpansion.customer,
              l
            ) || (this.treeExpansion.customer[l] = /* @__PURE__ */ new Set()), this.treeExpansion.customer[l].add(m);
            break;
        }
      }
      await this.getForecastDetails(
        A.item,
        A.location,
        A.customer
      ), await this.savePreferences();
    },
    async getItemtree(e = null, n = null, o = null) {
      this.loading = !0, this.error = null;
      try {
        const l = await xr.getItemtree(
          this.currentMeasure,
          e,
          n,
          o
        ), { loading: u, backendError: p, responseData: m } = l;
        if (this.loading = u, p)
          throw this.setError({
            title: Pe("Error"),
            message: Pe("API Error"),
            details: "",
            type: "error"
          }), new Error(p.value.message || Pe("API Error"));
        if (m.value) {
          const b = In(m.value);
          return b.length === 0 || (this.treeBuckets = b[0].values.map((v) => v.bucketname), b[0].lvl === 0 && (this.item.Name = b[0].item, b[0].children && (this.treeExpansion.item[0].add(b[0].item), b[0].expanded = 1))), b;
        } else
          return console.warn("⚠️ No data received from API"), {};
      } catch (l) {
        throw console.error("API Error:", l), this.error = l.message, l;
      } finally {
        this.loading = !1;
      }
    },
    async getLocationtree(e = null, n = null, o = null) {
      this.error = null;
      try {
        const l = await xr.getLocationtree(
          this.currentMeasure,
          e,
          n,
          o
        ), { loading: u, backendError: p, responseData: m } = l;
        if (this.loading = u, p)
          throw this.setError({
            title: Pe("Error"),
            message: Pe("API Error"),
            details: "",
            type: "error"
          }), new Error(p.value.message || Pe("API Error"));
        if (m.value) {
          const b = In(m.value);
          return b.length > 0 && (this.treeBuckets = b[0].values.map((v) => v.bucketname)), b[0].lvl === 0 && (this.location.Name = b[0].location, b[0].children && (this.treeExpansion.location[0].add(b[0].location), b[0].expanded = 1)), b;
        } else
          return console.warn("⚠️ No data received from API"), this.setError({
            title: Pe("warning"),
            error: null,
            message: Pe("⚠️ No data received from API"),
            details: "",
            type: "error"
          }), {};
      } catch (l) {
        throw console.error("API Error:", l), this.error = l.message, l;
      } finally {
        this.loading = !1;
      }
    },
    async getCustomertree(e = null, n = null, o = null) {
      this.error = null;
      try {
        const l = await xr.getCustomertree(
          this.currentMeasure,
          e,
          n,
          o
        ), { loading: u, backendError: p, responseData: m } = l;
        if (this.loading = u, p)
          throw this.setError({
            title: Pe("Error"),
            message: Pe("API Error"),
            details: "",
            type: "error"
          }), new Error(p.value.message || Pe("API Error"));
        if (m.value) {
          const b = In(m.value);
          return b.length > 0 && (this.treeBuckets = b[0].values.map((v) => v.bucketname)), b[0].lvl === 0 && (this.customer.Name = b[0].customer, b[0].children && (this.treeExpansion.customer[0].add(b[0].customer), b[0].expanded = 1)), b;
        } else
          return console.warn("⚠️ No data received from API"), {};
      } catch (l) {
        throw console.error("API Error:", l), this.error = l.message, l;
      } finally {
        this.loading = !1;
      }
    },
    async getForecastDetails(e = null, n = null, o = null) {
      this.error = null;
      const l = gs.global.t;
      try {
        const u = await xr.getForecastDetails(
          this.currentMeasure,
          e,
          n,
          o
        ), { loading: p, backendError: m, responseData: b } = u;
        if (this.loading = p, m)
          throw this.setError({
            title: l("Error"),
            message: l("API Error"),
            details: "",
            type: "error"
          }), new Error(m.value.message || l("API Error"));
        if (b.value) {
          const v = In(b.value);
          if (this.item.update(v.attributes.item), this.itemTree[0].item === this.item.Name) {
            const E = v.attributes.item.find(
              (A) => [l("Description").toLowerCase(), "description"].includes(
                A[0].toLowerCase()
              )
            );
            E && (this.itemTree[0].description = E[1]);
          }
          return this.location.update(v.attributes.location), this.customer.update(v.attributes.customer), this.comments = v.comments, this.buckets = v.forecast, this.forecastAttributes.forecastmethod = v.attributes.forecast.forecastmethod, this.forecastAttributes.oldForecastmethod = v.attributes.forecast.forecastmethod, this.forecastAttributes.forecast_out_method = v.attributes.forecast.forecast_out_method, this.forecastAttributes.forecast_out_smape = v.attributes.forecast.forecast_out_smape, this.currency.length = 0, this.currency.push(...v.attributes.currency), v;
        } else
          return console.warn("⚠️ No data received from API"), {};
      } catch (u) {
        throw console.error("API Error:", u), this.error = u.message, u;
      } finally {
        this.loading = !1;
      }
    },
    async setForecastMethod(e) {
      e !== this.forecastAttributes.oldForecastmethod && (this.hasChanges = !0, this.forecastAttributes.forecastmethod = e);
    },
    setCommentType(e) {
      this.commentType = e;
    },
    updateCommentContent(e) {
      this.newComment = e, this.hasChanges = !0;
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
      let e = [];
      for (const n in this.buckets) {
        const o = /* @__PURE__ */ new Date(
          this.buckets[n].startdate.replace(" ", "T") + "Z"
        ), l = /* @__PURE__ */ new Date(
          this.buckets[n].enddate.replace(" ", "T") + "Z"
        ), u = new Date(this.editForm.startDate), p = new Date(this.editForm.endDate);
        if (o.getTime() < p.getTime() && l.getTime() > u.getTime() && e.push(parseInt(n)), o > p) break;
      }
      return e;
    },
    setPreselectedBucketIndexes() {
      this.preselectedBucketIndexes.length = 0, this.preselectedBucketIndexes.push(
        ...this.getBucketIndexesFromFormDates()
      );
    },
    getBucketIndexFromName(e) {
      return e ? this.buckets.findIndex((n) => n.bucket === e) : 0;
    },
    getBucket(e, n) {
      if (!this.buckets[e]) return;
      const o = this.buckets[e], l = new Date(o.startdate), u = new Date(o.enddate), p = new Date(
        Math.round(
          l.getTime() + (u.getTime() - l.getTime()) / 2
        ) - 365 * 24 * 3600 * 1e3 * n
      );
      for (const [m, b] of this.buckets.entries()) {
        const v = new Date(b.startdate), E = new Date(b.enddate);
        if (p >= v && p < E)
          return m;
      }
    },
    getBaseMeasureName(e) {
      return e.replace(/[123]ago$/, "");
    },
    setEditFormValues(e, n) {
      switch (e) {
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
    logChange: function(e, n, o) {
      if (this.buckets[e][n] = o, e in this.bucketChanges ? this.bucketChanges[e][n] = o : this.bucketChanges[e] = {
        bucket: this.buckets[e].bucket,
        [n]: o
      }, n.endsWith("1ago")) {
        const l = this.getBucket(e, 1);
        if (l >= 0 && this.buckets[l]) {
          const u = this.getBaseMeasureName(n);
          l in this.bucketChanges ? this.bucketChanges[l][u] = o : this.bucketChanges[l] = {
            bucket: this.buckets[l].bucket,
            [u]: o
          };
        }
      } else if (n.endsWith("2ago")) {
        const l = this.getBucket(e, 2);
        if (l >= 0 && this.buckets[l]) {
          const u = this.getBaseMeasureName(n);
          l in this.bucketChanges ? this.bucketChanges[l][u] = o : this.bucketChanges[l] = {
            bucket: this.buckets[l].bucket,
            [u]: o
          };
        }
      } else if (n.endsWith("3ago")) {
        const l = this.getBucket(e, 3);
        if (l >= 0 && this.buckets[l]) {
          const u = this.getBaseMeasureName(n);
          l in this.bucketChanges ? this.bucketChanges[l][u] = o : this.bucketChanges[l] = {
            bucket: this.buckets[l].bucket,
            [u]: o
          };
        }
      }
    },
    applyForecastChanges: function() {
      const e = this.editForm.selectedMeasure.name, n = e === "forecastoverride" ? "forecasttotal" : e, o = this.editForm.selectedMeasure.discrete;
      for (const l of this.getBucketIndexesFromFormDates()) {
        switch (this.editForm.mode) {
          case "set":
            this.logChange(
              l,
              e,
              o ? Math.round(this.editForm.setTo) : this.editForm.setTo
            );
            break;
          case "increase": {
            this.logChange(
              l,
              n,
              o ? Math.round(
                parseInt(this.buckets[l][n]) + this.editForm.increaseBy
              ) : parseFloat(this.buckets[l][n]) + this.editForm.increaseBy
            ), e === "forecastoverride" && this.logChange(
              l,
              "forecastoverride",
              this.buckets[l][n]
            );
            break;
          }
          case "increasePercent": {
            const u = 1 + this.editForm.increaseByPercent / 100;
            this.logChange(
              l,
              n,
              o ? Math.round(this.buckets[l][n] * u) : this.buckets[l][n] * u
            ), e === "forecastoverride" && this.logChange(
              l,
              "forecastoverride",
              this.buckets[l][n]
            );
            break;
          }
          default:
            return;
        }
        e === "forecastoverride" && (this.buckets[l].forecasttotal = this.buckets[l].forecastoverride !== -1 && this.buckets[l].forecastoverride != null && this.buckets[l].forecastoverride != "" ? this.buckets[l].forecastoverride : this.buckets[l].forecastbaseline), this.hasChanges = !0;
      }
    },
    async saveForecastChanges(e = !1) {
      var l, u;
      this.loading = !0, this.clearError();
      let n = Object.values(In(this.bucketChanges));
      n.forEach((p) => {
        Object.keys(p).forEach((m) => {
          Object.hasOwn(window.measures, m) && (p[m] === "" || p[m] == null) && (p[m] = window.measures[m].defaultvalue);
        });
      });
      let o = {
        item: this.item.Name,
        location: this.location.Name,
        customer: this.customer.Name,
        units: this.currentMeasure,
        horizon: this.horizon,
        buckets: n,
        horizonbuckets: this.horizonbuckets,
        forecastmethod: this.forecastAttributes.forecastmethod,
        recalculate: e
      };
      this.newComment != "" && (o.comment = this.newComment, o.commenttype = this.commentType);
      for (const p in o.buckets)
        for (const m of Object.keys(o.buckets[p]))
          m != "bucket" && ((m.endsWith("1ago") || m.endsWith("2ago") || m.endsWith("3ago")) && delete o.buckets[p][m], window.measures[m].editable != null && window.measures[m].editable === !1 && delete o.buckets[p][m]);
      o.buckets = o.buckets.filter(
        (p) => Object.keys(p).length > 1
      );
      try {
        const p = await xr.postForecastDetails(o), { loading: m, backendError: b, responseData: v } = p;
        if (this.loading = m, b)
          throw this.setError({
            title: Pe("API Error"),
            message: Pe("Error in forecast changes"),
            details: "",
            type: "error"
          }), new Error(
            b.value.message || "API Error in forecast changes"
          );
        v.value ? await this.undo() : console.warn("Forecast changes not saved");
      } catch (p) {
        this.setError({
          title: Pe("Error"),
          message: Pe("Unable to apply forecast changes"),
          details: ((u = (l = p.response) == null ? void 0 : l.data) == null ? void 0 : u.message) || p.message,
          type: "error"
        });
      } finally {
        this.loading = !1;
      }
    },
    async savePreferences() {
      var e, n;
      this.loading = !0, this.error = null, this.preferences.sequence = this.currentSequence, this.preferences.measure = this.currentMeasure, this.preferences.showdescription = this.showDescription, this.preferences.rows = this.tableRows, this.dataRowHeight !== null && (this.preferences.height = this.dataRowHeight);
      try {
        const o = await xr.savePreferences({
          "freppledb.forecast.planning": this.preferences
        }), { loading: l, backendError: u, responseData: p } = o;
        if (this.loading = l, u)
          throw new Error(u.value.message || Pe("API Error"));
        p.value || console.warn("Preferences not saved");
      } catch (o) {
        this.setError({
          title: Pe("Error"),
          message: Pe("Unable to save preferences"),
          details: ((n = (e = o.response) == null ? void 0 : e.data) == null ? void 0 : n.message) || o.message,
          type: "error"
        });
      } finally {
        this.loading = !1;
      }
    },
    setShowTab(e) {
      this.showTab = e;
    },
    setError(e) {
      this.error && this.error.showError && this.error.message === (e.message || "An error occurred") && this.error.title === (e.title || "Error") || (this.error = {
        showError: !0,
        title: e.title || "Error",
        message: e.message || "An error occurred",
        details: e.details || "",
        type: e.type || "error"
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
}), u3 = ["id"], f3 = { class: "card-header" }, d3 = {
  class: "card-title text-capitalize mb-0",
  translate: ""
}, h3 = {
  class: "card-body ps-0 pe-0 pt-2 pb-2 scrollbar",
  style: { overflow: "auto" }
}, p3 = { class: "" }, m3 = ["id"], g3 = { class: "d-flex w-100" }, b3 = { class: "w-100 d-flex justify-content-end text-start" }, y3 = ["onClick"], v3 = {
  key: 0,
  class: "ms-auto d-flex justify-content-end text-start"
}, _3 = {
  __name: "ForecastSelectionCard",
  props: {
    panelid: {
      type: String,
      default: null
    }
  },
  setup(e) {
    const { t: n } = pr({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), o = Kr(), l = e, u = Ke(
      () => l.panelid === "I" ? o.itemTree : l.panelid === "L" ? o.locationTree : o.customerTree
    ), p = l.panelid === "I" ? "item" : l.panelid === "L" ? "location" : "customer", m = Ke(() => o.dataRowHeight || 240);
    function b(E, A) {
      o.setItemLocationCustomer(
        E,
        {
          Name: u.value[A][E],
          Description: u.value[A].description
        },
        u.value[A].children,
        u.value[A].lvl,
        u.value[A].expanded === 0
      ), u.value[A].children && v(A);
    }
    function v(E) {
      u.value[E].expanded = u.value[E].expanded === 1 ? 0 : 1;
      const A = u.value[E].expanded === 1;
      let R = 0;
      for (let S = E + 1; S < u.value.length && !(u.value[S].lvl < u.value[E].lvl + 1); S++)
        u.value[S].lvl > u.value[E].lvl + 1 && A || (A ? u.value[S].visible = A : R++);
      R > 0 && u.value.splice(E + 1, R);
    }
    return (E, A) => {
      const R = al("tooltip");
      return vt(), St("div", {
        class: "card",
        style: Qa([{ height: m.value - 31 + "px" }, { "min-height": "100px", "max-height": "50vh" }]),
        id: q(p) + "panel"
      }, [
        B("div", f3, [
          B("h5", d3, [
            B("span", null, Et(q(n)(q(p))), 1)
          ])
        ]),
        B("div", h3, [
          B("div", p3, [
            B("div", {
              id: q(p) + "table"
            }, [
              B("div", g3, [
                B("div", b3, [
                  (vt(!0), St(en, null, nr(q(o).treeBuckets, (S) => (vt(), St("span", {
                    key: S,
                    class: "numbervalues"
                  }, [
                    B("strong", null, [
                      B("small", null, Et(S), 1)
                    ])
                  ]))), 128))
                ])
              ]),
              (vt(!0), St(en, null, nr(u.value, (S, W) => (vt(), St("div", {
                key: S[q(p)],
                class: Un([S[q(p)] === q(o)[q(p)].Name ? "bg-light" : "", "d-flex evtitemrow"]),
                onClick: (et) => b(q(p), W)
              }, [
                hr((vt(), St("div", {
                  class: "overflow-hidden text-nowrap me-3",
                  style: Qa("padding-left: " + S.lvl * 13 + "px")
                }, [
                  A[0] || (A[0] = He("  ", -1)),
                  S.children && S.visible ? (vt(), St("span", {
                    key: 0,
                    class: Un(["fa", S.expanded === 1 ? "fa-caret-down" : "fa-caret-right"])
                  }, null, 2)) : ee("", !0),
                  He(" " + Et(S.visible ? S[q(p)] : "") + " ", 1),
                  q(o).showDescription && S.description ? (vt(), St(en, { key: 1 }, [
                    He("  - " + Et(S.description), 1)
                  ], 64)) : ee("", !0)
                ], 4)), [
                  [R, S.description]
                ]),
                S.visible ? (vt(), St("div", v3, [
                  (vt(!0), St(en, null, nr(S.values, (et) => (vt(), St("span", {
                    key: et.bucketname,
                    class: "numbervalues"
                  }, Et(et.value), 1))), 128))
                ])) : ee("", !0)
              ], 10, y3))), 128))
            ], 8, m3)
          ])
        ])
      ], 12, u3);
    };
  }
}, w3 = {
  __name: "CustomizeGrid",
  props: {
    show: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["close"],
  setup(e, { expose: n, emit: o }) {
    const { t: l } = pr({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), u = Kr(), p = e, m = o, b = Ke(() => Object.values(u.measures).filter(
      (nt) => !u.tableRows.includes(nt.name)
    ).sort((nt, U) => nt.label.localeCompare(U.label))), v = Ke(() => u.tableRows.map((rt) => {
      var nt;
      return {
        name: rt,
        label: ((nt = u.measures[rt]) == null ? void 0 : nt.label) || rt
      };
    })), E = () => {
      const rt = document.getElementById("popup");
      rt && (rt.innerHTML = W(), window.showModal("popup"), Za(() => {
        et(), j();
      }));
    }, A = () => {
      window.hideModal("popup"), m("close");
    };
    let R = null, S = null;
    const W = () => `
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">${l("Customize")}</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" id="customize-close"></button>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-6">
              <div class="card">
                <div class="card-header">${l("Available Cross")}</div>
                <div class="card-body">
                  <ul id="available-measures" class="list-group" style="height: 160px; overflow-y: scroll; border: 0px;">
                    ${b.value.map(
      (rt) => `<li class="list-group-item" style="cursor: move; border: 0px;" data-value="${rt.name}">${rt.label}</li>`
    ).join("")}
                  </ul>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div class="card">
                <div class="card-header">${l("Selected Cross")}</div>
                <div class="card-body">
                  <ul id="selected-measures" class="list-group" style="height: 160px; overflow-y: scroll;; border: 0px;">
                    ${v.value.map(
      (rt) => `<li class="list-group-item" style="cursor: move;; border: 0px;" data-value="${rt.name}">${rt.label}</li>`
    ).join("")}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div class="row mt-3">
            <div class="col-12">
              <input class="form-check-input" type="checkbox" id="showdescription" ${u.showDescription ? "checked" : ""}>
              <label for="showdescription">&nbsp;&nbsp;${l("Show descriptions")}</label>
            </div>
          </div>
        </div>
        <div class="modal-footer justify-content-between">
          <input type="submit" id="cancelCustbutton" role="button" class="btn btn-gray" value="${l("Cancel")}">
          <input type="submit" id="resetCustbutton" role="button" class="btn btn-primary" value="${l("Reset")}">
          <input type="submit" id="okCustbutton" role="button" class="btn btn-primary" value="${l("OK")}">
        </div>
      </div>
    </div>
  `, et = () => {
      const rt = document.getElementById("selected-measures"), nt = document.getElementById("available-measures");
      rt && nt && window.Sortable && (R && R.destroy(), S && S.destroy(), R = window.Sortable.create(rt, {
        group: {
          name: "measures",
          put: ["available-measures"]
        },
        animation: 100,
        onAdd: () => Z(),
        onSort: () => Z()
      }), S = window.Sortable.create(nt, {
        group: {
          name: "available-measures",
          put: ["measures"]
        },
        animation: 100,
        onAdd: () => Z()
      }));
    }, j = () => {
      const rt = document.getElementById("customize-close");
      rt && rt.addEventListener("click", A);
      const nt = document.getElementById("cancelCustbutton");
      nt && nt.addEventListener("click", A);
      const U = document.getElementById("resetCustbutton");
      U && U.addEventListener("click", D);
      const G = document.getElementById("okCustbutton");
      G && G.addEventListener("click", J);
      const dt = document.getElementById("showdescription");
      dt && dt.addEventListener("change", $);
    }, Z = () => {
      const rt = document.getElementById("selected-measures");
      if (rt) {
        const nt = [];
        rt.querySelectorAll("li").forEach((U) => {
          const G = U.getAttribute("data-value");
          G && nt.push(G);
        }), u.tableRows = nt;
      }
    }, $ = (rt) => {
      u.showDescription = rt.target.checked, u.preferences.showdescription = rt.target.checked;
    }, D = () => {
      const rt = [];
      Object.keys(u.measures).forEach((nt) => {
        const U = u.measures[nt];
        U.initially_hidden !== !0 && (U.mode_future !== "hidden" || U.mode_past !== "hidden") && rt.push(nt);
      }), u.tableRows = rt, u.showDescription = event.target.checked, F(() => {
        window.location.reload();
      });
    }, J = () => {
      Z(), F(() => {
        window.location.reload();
      });
    }, F = (rt) => {
      u.savePreferences().then(() => {
        A(), rt && rt();
      }).catch(() => {
        A(), rt && rt();
      });
    };
    return ps(
      () => p.show,
      (rt) => {
        rt && E();
      }
    ), sf(() => {
      R && R.destroy(), S && S.destroy();
    }), n({
      showModal: E
    }), () => {
    };
  }
}, E3 = { class: "row mb-1" }, S3 = { class: "col-auto" }, x3 = { class: "dropdown d-inline w-auto" }, k3 = { class: "d-inline-block" }, C3 = {
  id: "selectseq",
  class: "form-control d-inline w-auto dropdown-toggle text-capitalize",
  name: "sequence",
  type: "button",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, M3 = { class: "dropdown-menu" }, A3 = { key: 0 }, T3 = { key: 1 }, R3 = { key: 2 }, P3 = { key: 3 }, O3 = { key: 4 }, N3 = { key: 5 }, I3 = { key: 6 }, L3 = { key: 7 }, D3 = { key: 8 }, F3 = { key: 9 }, U3 = { class: "dropdown d-inline w-auto" }, $3 = { class: "d-inline-block" }, z3 = ["value"], B3 = { class: "dropdown-menu" }, j3 = ["onClick"], q3 = {
  id: "toolicons",
  class: "col-auto ms-auto hor-align-right ver-align-middle"
}, H3 = {
  class: "d-inline-block",
  "data-bs-placement": "top"
}, W3 = {
  class: "dropdown-menu dropdown-menu-end",
  id: "favoritelist"
}, V3 = ["onClick"], K3 = { style: { float: "right" } }, Y3 = ["onClick"], G3 = { class: "dropdown-item d-flex" }, X3 = { class: "row" }, J3 = {
  __name: "ForecastSelection",
  setup(e) {
    var nt;
    const { t: n } = pr({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), o = Kr(), l = { I: "item", L: "location", C: "customer" }, u = { I: n("item"), L: n("location"), C: n("customer") }, p = yn(null), m = yn(null), b = yn(!1), v = yn(null), E = Ke(() => o.currentMeasure === null ? (o.setCurrentMeasure(o.preferences.measure || "nodata", !1), o.preferences.measure || "nodata") : o.currentMeasure), A = Ke(() => o.currentSequence === null ? (o.setCurrentSequence(o.preferences.sequence || "ILC", !1), o.preferences.sequence || "ILC") : o.currentSequence), R = yn(
      Object.keys(((nt = o.preferences) == null ? void 0 : nt.favorites) ?? {}) || []
    ), S = Ke(() => o.dataRowHeight === null ? (o.setCurrentHeight(o.preferences.height || 240), o.preferences.height || 240) : o.dataRowHeight), W = Ke(() => Object.values(o.measures).sort((U, G) => U.label.localeCompare(G.label))), et = window.location.pathname.split("/editor/")[1] === "", j = () => window.grid.showBucket(), Z = () => {
      typeof window.url_prefix < "u" && (window.url = window.url_prefix + "/forecast/"), window.import_show("", void 0, !0);
    }, $ = (U) => {
      U.preventDefault(), v.value && v.value.showModal();
    }, D = () => {
      "favorites" in o.preferences || (o.preferences.favorites = {});
      const U = document.querySelector("#favoritename").value;
      U !== "" && (o.preferences.favorites[U] = {
        measure: o.currentMeasure,
        sequence: o.currentSequence,
        rows: In(o.tableRows)
      }, o.savePreferences(), R.value.includes(U) || R.value.push(U));
    }, J = (U) => {
      if (!(U in o.preferences.favorites)) return;
      const G = o.preferences.favorites[U].measure, dt = o.preferences.favorites[U].sequence, st = o.preferences.favorites[U].rows;
      o.setCurrentMeasure(G), o.setCurrentSequence(dt), o.tableRows = st;
    }, F = (U) => {
      delete o.preferences.favorites[U], o.savePreferences(), R.value = R.value.filter((G) => G !== U);
    }, rt = (U) => {
      if (!p.value) return;
      b.value = !0;
      const G = U.clientY, dt = S.value, st = (gt) => {
        if (!b.value) return;
        const Mt = gt.clientY - G, Ct = dt + Mt, $t = 150, Ut = window.innerHeight * 0.8;
        Ct >= $t && Ct <= Ut && o.setCurrentHeight(Ct);
      }, at = () => {
        b.value = !1, document.removeEventListener("mousemove", st), document.removeEventListener("mouseup", at), document.body.style.userSelect = "", document.body.style.cursor = "", o.savePreferences();
      };
      document.addEventListener("mousemove", st), document.addEventListener("mouseup", at), document.body.style.userSelect = "none", document.body.style.cursor = "ns-resize", U.preventDefault();
    };
    return Zh(() => {
      document.body.style.userSelect = "", document.body.style.cursor = "";
    }), (U, G) => {
      const dt = al("tooltip");
      return vt(), St("div", null, [
        B("div", E3, [
          B("div", S3, [
            B("div", x3, [
              hr((vt(), St("span", k3, [
                B("button", C3, [
                  He(Et(u[A.value[0]]) + Et(A.value.length > 1 ? "," : "") + " " + Et(u[A.value[1]]) + Et(A.value.length > 2 ? "," : "") + " " + Et(u[A.value[2]]) + "  ", 1),
                  G[17] || (G[17] = B("span", { class: "caret" }, null, -1))
                ]),
                B("ul", M3, [
                  B("li", null, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: G[0] || (G[0] = (st) => q(o).setCurrentSequence("ILC"))
                    }, Et(q(n)(l.I)) + ", " + Et(q(n)(l.L)) + ", " + Et(q(n)(l.C)), 1)
                  ]),
                  et ? (vt(), St("li", A3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: G[1] || (G[1] = (st) => q(o).setCurrentSequence("LIC"))
                    }, Et(q(n)(l.L)) + ", " + Et(q(n)(l.I)) + ", " + Et(q(n)(l.C)), 1)
                  ])) : ee("", !0),
                  et ? (vt(), St("li", T3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: G[2] || (G[2] = (st) => q(o).setCurrentSequence("CLI"))
                    }, Et(q(n)(l.C)) + ", " + Et(q(n)(l.L)) + ", " + Et(q(n)(l.I)), 1)
                  ])) : ee("", !0),
                  B("li", null, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: G[3] || (G[3] = (st) => q(o).setCurrentSequence("ICL"))
                    }, Et(q(n)(l.I)) + ", " + Et(q(n)(l.C)) + ", " + Et(q(n)(l.L)), 1)
                  ]),
                  et ? (vt(), St("li", R3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: G[4] || (G[4] = (st) => q(o).setCurrentSequence("LCI"))
                    }, Et(q(n)(l.L)) + ", " + Et(q(n)(l.C)) + ", " + Et(q(n)(l.I)), 1)
                  ])) : ee("", !0),
                  et ? (vt(), St("li", P3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: G[5] || (G[5] = (st) => q(o).setCurrentSequence("CIL"))
                    }, Et(q(n)(l.C)) + ", " + Et(q(n)(l.I)) + ", " + Et(q(n)(l.L)), 1)
                  ])) : ee("", !0),
                  B("li", null, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: G[6] || (G[6] = (st) => q(o).setCurrentSequence("IL"))
                    }, Et(q(n)(l.I)) + ", " + Et(q(n)(l.L)), 1)
                  ]),
                  et ? (vt(), St("li", O3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: G[7] || (G[7] = (st) => q(o).setCurrentSequence("LI"))
                    }, Et(q(n)(l.L)) + ", " + Et(q(n)(l.I)), 1)
                  ])) : ee("", !0),
                  B("li", null, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: G[8] || (G[8] = (st) => q(o).setCurrentSequence("IC"))
                    }, Et(q(n)(l.I)) + ", " + Et(q(n)(l.C)), 1)
                  ]),
                  et ? (vt(), St("li", N3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: G[9] || (G[9] = (st) => q(o).setCurrentSequence("CI"))
                    }, Et(q(n)(l.C)) + ", " + Et(q(n)(l.I)), 1)
                  ])) : ee("", !0),
                  et ? (vt(), St("li", I3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: G[10] || (G[10] = (st) => q(o).setCurrentSequence("LC"))
                    }, Et(q(n)(l.L)) + ", " + Et(q(n)(l.C)), 1)
                  ])) : ee("", !0),
                  et ? (vt(), St("li", L3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: G[11] || (G[11] = (st) => q(o).setCurrentSequence("CL"))
                    }, Et(q(n)(l.C)) + ", " + Et(q(n)(l.L)), 1)
                  ])) : ee("", !0),
                  B("li", null, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: G[12] || (G[12] = (st) => q(o).setCurrentSequence("I"))
                    }, Et(q(n)(l.I)), 1)
                  ]),
                  et ? (vt(), St("li", D3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: G[13] || (G[13] = (st) => q(o).setCurrentSequence("L"))
                    }, Et(q(n)(l.L)), 1)
                  ])) : ee("", !0),
                  et ? (vt(), St("li", F3, [
                    B("a", {
                      class: "dropdown-item text-capitalize",
                      href: "#",
                      onClick: G[14] || (G[14] = (st) => q(o).setCurrentSequence("C"))
                    }, Et(q(n)(l.C)), 1)
                  ])) : ee("", !0)
                ])
              ])), [
                [dt, q(n)("Select panel sequence")]
              ])
            ]),
            G[19] || (G[19] = He("    ", -1)),
            B("div", U3, [
              hr((vt(), St("span", $3, [
                B("button", {
                  id: "selectmeasure",
                  class: "dropdown-toggle form-control d-inline w-auto text-capitalize",
                  name: "measure",
                  value: U.measure,
                  type: "button",
                  "data-bs-toggle": "dropdown",
                  "aria-expanded": "false"
                }, [
                  He(Et(q(n)(q(o).measures[E.value].label)) + "  ", 1),
                  G[18] || (G[18] = B("span", { class: "caret" }, null, -1))
                ], 8, z3),
                B("ul", B3, [
                  (vt(!0), St(en, null, nr(W.value, (st) => (vt(), St("li", {
                    key: st.name
                  }, [
                    st.computed ? ee("", !0) : (vt(), St("a", {
                      key: 0,
                      href: "#",
                      class: "dropdown-item text-capitalize",
                      onClick: (at) => q(o).setCurrentMeasure(st.name)
                    }, Et(q(n)(st.label)), 9, j3))
                  ]))), 128))
                ])
              ])), [
                [dt, q(n)("Select panel measure")]
              ])
            ])
          ]),
          B("div", q3, [
            B("div", null, [
              hr((vt(), St("button", {
                type: "button",
                class: "btn btn-sm btn-primary me-1",
                onClick: j,
                "data-bs-placement": "top"
              }, [...G[20] || (G[20] = [
                B("span", { class: "fa fa-clock-o" }, null, -1)
              ])])), [
                [dt, q(n)("set time horizon")]
              ]),
              hr((vt(), St("span", H3, [
                G[21] || (G[21] = B("button", {
                  type: "button",
                  class: "btn btn-sm btn-primary me-1",
                  "data-bs-toggle": "dropdown",
                  "aria-haspopup": "true",
                  "aria-expanded": "false"
                }, [
                  B("span", { class: "fa fa-star" })
                ], -1)),
                B("ul", W3, [
                  (vt(!0), St(en, null, nr(R.value, (st) => (vt(), St("li", { key: st }, [
                    B("a", {
                      class: "dropdown-item",
                      onClick: (at) => J(st)
                    }, [
                      He(Et(st) + " ", 1),
                      B("div", K3, [
                        B("span", {
                          class: "fa fa-trash-o",
                          onClick: (at) => F(st)
                        }, null, 8, Y3)
                      ])
                    ], 8, V3)
                  ]))), 128)),
                  B("li", null, [
                    B("a", G3, [
                      B("button", {
                        id: "favoritesave",
                        onClick: G[15] || (G[15] = (st) => D()),
                        type: "button",
                        class: "flex-fill btn btn-primary btn-sm me-1 text-capitalize aaa"
                      }, Et(q(n)("save")), 1),
                      B("input", {
                        class: "form-control form-control-sm",
                        id: "favoritename",
                        onInput: G[16] || (G[16] = (...st) => U.checkFavorite && U.checkFavorite(...st)),
                        type: "text",
                        size: "15"
                      }, null, 32)
                    ])
                  ])
                ])
              ])), [
                [dt, q(n)("Bookmark your favorite report configurations")]
              ]),
              hr((vt(), St("button", {
                type: "button",
                class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
                onClick: Z,
                "data-bs-placement": "top"
              }, [...G[22] || (G[22] = [
                B("span", {
                  id: "csvimport",
                  class: "fa fa-arrow-up"
                }, null, -1)
              ])])), [
                [dt, q(n)("Import CSV or Excel file")]
              ]),
              hr((vt(), St("button", {
                type: "button",
                class: "btn btn-sm btn-primary me-1",
                onClick: $,
                "data-bs-placement": "top"
              }, [...G[23] || (G[23] = [
                B("span", { class: "fa fa-wrench" }, null, -1)
              ])])), [
                [dt, q(n)("Customize")]
              ])
            ])
          ])
        ]),
        A.value && E.value && S.value ? (vt(), St("div", {
          key: 0,
          class: "row resizable",
          id: "data-row",
          style: Qa([{ "max-height": "50vh", "min-height": "150px" }, { height: S.value - 31 + "px" }]),
          ref_key: "resizableContainer",
          ref: p
        }, [
          (vt(!0), St(en, null, nr(A.value, (st) => (vt(), St("div", {
            class: Un({
              "col-sm-12": A.value.length === 1,
              "col-sm-6": A.value.length === 2,
              "col-sm-4": A.value.length === 3
            }),
            key: st
          }, [
            B("div", null, [
              st ? (vt(), Hr(_3, {
                key: 0,
                panelid: st
              }, null, 8, ["panelid"])) : ee("", !0)
            ])
          ], 2))), 128))
        ], 4)) : ee("", !0),
        B("div", X3, [
          B("div", {
            id: "resize-handle",
            ref_key: "resizeHandle",
            ref: m,
            class: "fa fa-bars handle col",
            style: { display: "block", "text-align": "center", clear: "both", "touch-action": "none" },
            onMousedown: rt
          }, null, 544)
        ]),
        Ri(w3, {
          ref_key: "customizeGridRef",
          ref: v
        }, null, 512)
      ]);
    };
  }
}, Q3 = { class: "card" }, Z3 = { class: "card-header" }, tw = {
  class: "card-title text-capitalize mb-0",
  translate: ""
}, ew = { class: "" }, nw = { class: "card-body" }, rw = { class: "table-responsive" }, iw = { class: "table table-borderless table-sm table-hover" }, ow = {
  key: 0,
  style: { width: "100px", "white-space": "nowrap" }
}, sw = { key: 1 }, aw = {
  key: 2,
  style: { width: "100px", "white-space": "nowrap" }
}, lw = { key: 3 }, cw = {
  __name: "AttributesCard",
  props: {
    panelid: {
      type: String,
      default: null
    }
  },
  setup(e) {
    const { t: n, locale: o } = pr({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), l = Kr(), u = e, p = u.panelid === "I" ? "item" : u.panelid === "L" ? "location" : "customer";
    return (m, b) => (vt(), St("div", Q3, [
      B("div", Z3, [
        B("h5", tw, [
          B("span", ew, Et(q(n)(q(p))), 1)
        ])
      ]),
      B("div", nw, [
        B("div", rw, [
          B("table", iw, [
            B("tbody", null, [
              (vt(!0), St(en, null, nr(q(l)[q(p)], (v, E) => (vt(), St("tr", { key: E }, [
                E === "Name" && (q(o) === "en" || q(o) === "de") ? (vt(), St("td", ow, Et(E) + ": ", 1)) : ee("", !0),
                E === "Name" && (q(o) === "en" || q(o) === "de") ? (vt(), St("td", sw, Et(v), 1)) : ee("", !0),
                E !== "Name" ? (vt(), St("td", aw, Et(E) + ": ", 1)) : ee("", !0),
                E !== "Name" ? (vt(), St("td", lw, Et(v), 1)) : ee("", !0)
              ]))), 128))
            ])
          ])
        ])
      ])
    ]));
  }
}, uw = { class: "attributes-tab row" }, fw = {
  __name: "AttributesTab",
  setup(e) {
    const n = Kr(), o = Ke(() => n.currentSequence);
    return (l, u) => (vt(), St("div", uw, [
      (vt(!0), St(en, null, nr(o.value, (p) => (vt(), St("div", {
        class: "col-sm-4",
        key: p
      }, [
        B("div", null, [
          p ? (vt(), Hr(cw, {
            key: 0,
            panelid: p
          }, null, 8, ["panelid"])) : ee("", !0)
        ])
      ]))), 128))
    ]));
  }
}, dw = { class: "card" }, hw = { class: "card-header" }, pw = { class: "card-title text-capitalize mb-0" }, mw = { class: "" }, gw = { class: "card-body" }, bw = { style: { "vertical-align": "top", padding: "15px" } }, yw = ["disabled"], vw = { class: "" }, _w = { class: "mb-3 pristine valid" }, ww = {
  class: "dropdown",
  style: { display: "inline-block" }
}, Ew = {
  type: "button",
  class: "dropdown-toggle form-control d-inline w-auto text-capitalize",
  "data-bs-toggle": "dropdown",
  id: "editmeasure",
  name: "editmeasure",
  "aria-haspopup": "true",
  "aria-expanded": "false",
  style: { "min-width": "200px" }
}, Sw = {
  class: "dropdown-menu",
  "aria-labelledby": "editmeasure"
}, xw = ["onClick"], kw = { class: "ng-binding ng-scope" }, Cw = ["value"], Mw = ["value", "min"], Aw = { class: "radio mb-3" }, Tw = ["checked", "value"], Rw = ["value"], Pw = {
  key: 0,
  class: "invalid-feedback d-block",
  style: { "font-size": "0.875em", "margin-left": "2rem" }
}, Ow = {
  key: 0,
  class: "radio mb-3"
}, Nw = ["checked"], Iw = ["value"], Lw = {
  key: 0,
  class: "invalid-feedback d-block",
  style: { "font-size": "0.875em", "margin-left": "2rem" }
}, Dw = {
  key: 1,
  class: "radio mb-3"
}, Fw = ["checked"], Uw = ["value"], $w = {
  key: 0,
  class: "invalid-feedback d-block",
  style: { "font-size": "0.875em", "margin-left": "2rem" }
}, zw = {
  __name: "ForecastEditFormCard",
  setup(e) {
    const { t: n } = pr({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), o = Kr();
    let l = yn(!1);
    const u = yn({
      setTo: "",
      increaseBy: "",
      increaseByPercent: ""
    }), p = Ke(() => Object.values(o.measures).filter((j) => j.editable).sort((j, Z) => j.label.localeCompare(Z.label)));
    sl(() => {
      var j;
      p.value.length > 0 && !((j = o.editForm.selectedMeasure) != null && j.label) && (o.editForm.selectedMeasure = p.value[0]), o.editForm.mode = "set";
    });
    function m(j, Z) {
      return Ql(Z) ? (u.value[j] = "", !0) : (u.value[j] = "Please enter a valid number", !1);
    }
    function b(j) {
      o.setEditFormValues("selectedMeasure", j), et();
    }
    function v(j) {
      o.setEditFormValues("startDate", j.target.value), et();
    }
    function E(j) {
      o.setEditFormValues("endDate", j.target.value), et();
    }
    function A(j) {
      o.setEditFormValues("mode", j), et();
    }
    const R = cf((j, Z) => {
      var $, D;
      Z !== "" && ((($ = o.editForm.selectedMeasure) == null ? void 0 : $.formatter) === "number" || ((D = o.editForm.selectedMeasure) == null ? void 0 : D.formatter) === "currency" ? (m(j, Z), o.setEditFormValues(j, parseFloat(Z))) : o.setEditFormValues(j, Z), et());
    }, 300);
    function S(j, Z) {
      R(j, Z);
    }
    function W() {
      o.applyForecastChanges();
    }
    function et() {
      var $;
      if ((($ = o.editForm.selectedMeasure) == null ? void 0 : $.label) === void 0) {
        l.value = !1;
        return;
      }
      let j = !1;
      switch (o.editForm.mode) {
        case "set":
          j = Ql(o.editForm.setTo) && parseFloat(o.editForm.setTo) >= 0;
          break;
        case "increase":
          j = Ql(o.editForm.increaseBy);
          break;
        case "increasePercent":
          j = Ql(o.editForm.increaseByPercent);
          break;
        default:
          j = !1;
          break;
      }
      const Z = Object.values(u.value).some(
        (D) => D !== ""
      );
      l.value = j && !Z, o.preselectedBucketIndexes.value = o.getBucketIndexesFromFormDates();
    }
    return (j, Z) => {
      var $, D, J, F, rt;
      return vt(), St("div", dw, [
        B("div", hw, [
          B("h5", pw, [
            B("span", mw, Et(q(n)("edit")), 1)
          ])
        ]),
        B("div", gw, [
          B("table", null, [
            B("tbody", null, [
              B("tr", null, [
                B("td", bw, [
                  B("button", {
                    id: "applyedit",
                    type: "submit",
                    onClick: Z[0] || (Z[0] = (nt) => W()),
                    class: "btn btn-primary",
                    disabled: !q(l)
                  }, [
                    B("span", vw, Et(q(n)("Apply")), 1)
                  ], 8, yw)
                ]),
                B("td", null, [
                  B("form", _w, [
                    He(Et(q(n)("Update")) + " ", 1),
                    B("div", ww, [
                      B("button", Ew, [
                        He(Et((($ = q(o).editForm.selectedMeasure) == null ? void 0 : $.label) || q(n)("select measure")) + "  ", 1),
                        Z[10] || (Z[10] = B("span", { class: "caret" }, null, -1))
                      ]),
                      B("ul", Sw, [
                        (vt(!0), St(en, null, nr(p.value, (nt) => (vt(), St("li", {
                          key: nt.label
                        }, [
                          B("a", {
                            class: "dropdown-item",
                            onClick: (U) => b(nt),
                            href: "#"
                          }, [
                            B("span", kw, Et(nt.label), 1)
                          ], 8, xw)
                        ]))), 128))
                      ])
                    ]),
                    He("  " + Et(q(n)("from")) + "  ", 1),
                    B("input", {
                      id: "editstartdate",
                      type: "date",
                      class: "form-control d-inline w-auto pristine untouched valid not-empty",
                      value: q(o).editForm.startDate,
                      onInput: v
                    }, null, 40, Cw),
                    He("  " + Et(q(n)("till")) + "  ", 1),
                    B("input", {
                      id: "editenddate",
                      type: "date",
                      class: "form-control d-inline w-auto pristine untouched valid not-empty",
                      value: q(o).editForm.endDate,
                      onInput: E,
                      min: q(o).editForm.startDate
                    }, null, 40, Mw)
                  ]),
                  B("div", Aw, [
                    B("label", null, [
                      B("input", {
                        class: "form-check-input nodirty align-text-bottom pristine untouched valid not-empty",
                        type: "radio",
                        checked: q(o).editForm.mode === "set",
                        onChange: Z[1] || (Z[1] = (nt) => A("set")),
                        name: "optradio",
                        value: j.set
                      }, null, 40, Tw),
                      He(" " + Et(q(n)("Set to")) + " ", 1),
                      B("input", {
                        id: "editset",
                        type: "text",
                        class: Un(["form-control d-inline pristine untouched valid empty", { "is-invalid": u.value.setTo }]),
                        value: q(o).editForm.setTo,
                        onInput: Z[2] || (Z[2] = (nt) => S("setTo", nt.target.value)),
                        onFocus: Z[3] || (Z[3] = (nt) => A("set")),
                        style: { width: "8rem" }
                      }, null, 42, Rw)
                    ]),
                    u.value.setTo ? (vt(), St("div", Pw, Et(u.value.setTo), 1)) : ee("", !0)
                  ]),
                  ((D = q(o).editForm.selectedMeasure) == null ? void 0 : D.formatter) == "number" || ((J = q(o).editForm.selectedMeasure) == null ? void 0 : J.formatter) == "currency" ? (vt(), St("div", Ow, [
                    B("label", null, [
                      B("input", {
                        class: "form-check-input nodirty align-text-bottom pristine untouched valid not-empty",
                        type: "radio",
                        checked: q(o).editForm.mode === "increase",
                        onChange: Z[4] || (Z[4] = (nt) => A("increase")),
                        name: "optradio",
                        value: "increase"
                      }, null, 40, Nw),
                      He(" " + Et(q(n)("Increase by")) + " ", 1),
                      B("input", {
                        type: "text",
                        class: Un(["form-control d-inline pristine untouched valid empty", { "is-invalid": u.value.increaseBy }]),
                        value: q(o).editForm.increaseBy,
                        onInput: Z[5] || (Z[5] = (nt) => S("increaseBy", nt.target.value)),
                        onFocus: Z[6] || (Z[6] = (nt) => A("increase")),
                        style: { width: "8rem" }
                      }, null, 42, Iw)
                    ]),
                    u.value.increaseBy ? (vt(), St("div", Lw, Et(u.value.increaseBy), 1)) : ee("", !0)
                  ])) : ee("", !0),
                  ((F = q(o).editForm.selectedMeasure) == null ? void 0 : F.formatter) == "number" || ((rt = q(o).editForm.selectedMeasure) == null ? void 0 : rt.formatter) == "currency" ? (vt(), St("div", Dw, [
                    B("label", null, [
                      B("input", {
                        class: "form-check-input nodirty align-text-bottom pristine untouched valid not-empty",
                        type: "radio",
                        checked: q(o).editForm.mode === "increasePercent",
                        onChange: Z[7] || (Z[7] = (nt) => A("increasePercent")),
                        name: "optradio",
                        value: "increasePercent"
                      }, null, 40, Fw),
                      He(" " + Et(q(n)("Increase by")) + " ", 1),
                      B("input", {
                        type: "text",
                        class: Un(["form-control d-inline pristine untouched valid empty", {
                          "is-invalid": u.value.increaseByPercent
                        }]),
                        value: q(o).editForm.increaseByPercent,
                        onInput: Z[8] || (Z[8] = (nt) => S("increaseByPercent", nt.target.value)),
                        onFocus: Z[9] || (Z[9] = (nt) => A("increasePercent")),
                        style: { width: "3rem" }
                      }, null, 42, Uw),
                      Z[11] || (Z[11] = He(" % ", -1))
                    ]),
                    u.value.increaseByPercent ? (vt(), St("div", $w, Et(u.value.increaseByPercent), 1)) : ee("", !0)
                  ])) : ee("", !0)
                ])
              ])
            ])
          ])
        ])
      ]);
    };
  }
}, Bw = { class: "card" }, jw = { class: "card-header" }, qw = {
  class: "card-title mb-0 text-capitalize",
  "data-translate": ""
}, Hw = { class: "card-body" }, Ww = { class: "table table-borderless" }, Vw = { style: { "white-space": "nowrap" } }, Kw = {
  key: 0,
  class: "dropdown d-inline w-auto"
}, Yw = { class: "d-inline-block" }, Gw = {
  class: "dropdown-item text-capitalize",
  id: "automatic",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, Xw = {
  class: "dropdown-item text-capitalize",
  id: "constant",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, Jw = {
  class: "dropdown-item text-capitalize",
  id: "trend",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, Qw = {
  class: "dropdown-item text-capitalize",
  id: "seasonal",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, Zw = {
  class: "dropdown-item text-capitalize",
  id: "intermittent",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, t2 = {
  class: "dropdown-item text-capitalize",
  id: "movingaverage",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, e2 = {
  class: "dropdown-item text-capitalize",
  id: "manual",
  href: "#",
  "data-bs-dismiss": "dropdown"
}, n2 = { key: 0 }, r2 = {
  translate: "",
  style: { "white-space": "nowrap" }
}, i2 = { class: "ng-binding" }, o2 = { key: 1 }, s2 = {
  translate: "",
  style: { "white-space": "nowrap" }
}, a2 = { class: "ng-binding" }, l2 = {
  __name: "ForecastParametersCard",
  setup(e) {
    const { t: n } = pr({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), o = Kr(), l = Ke(() => o.forecastAttributes);
    let u = Ke(
      () => l.value.oldForecastmethod !== l.value.forecastmethod
    );
    return (p, m) => {
      const b = al("tooltip");
      return vt(), St("div", Bw, [
        B("div", jw, [
          B("h5", qw, [
            B("span", null, Et(q(n)("parameters")), 1)
          ])
        ]),
        B("div", Hw, [
          B("table", Ww, [
            B("tbody", null, [
              B("tr", null, [
                B("td", Vw, [
                  B("span", null, Et(q(n)("Forecast method")), 1)
                ]),
                B("td", null, [
                  l.value.forecastmethod ? (vt(), St("div", Kw, [
                    hr((vt(), St("span", Yw, [
                      B("button", {
                        style: Qa(
                          q(u) ? "background-color: #ff5252 !important; box-shadow: none !important;" : ""
                        ),
                        class: "dropdown-toggle form-control d-inline w-auto text-capitalize",
                        name: "forecastmethod",
                        id: "forecastmethodbutton",
                        "aria-expanded": "false",
                        type: "button",
                        "data-bs-toggle": "dropdown",
                        "data-bs-auto-close": "true"
                      }, Et(q(n)(l.value.forecastmethod)) + "   ", 5),
                      B("ul", {
                        class: Un([
                          l.value.forecastmethod === "aggregate" ? "d-none" : "",
                          "dropdown-menu"
                        ]),
                        "aria-labelledby": "forecastmethodbutton"
                      }, [
                        B("li", {
                          onClick: m[0] || (m[0] = (v) => q(o).setForecastMethod("automatic"))
                        }, [
                          B("a", Gw, [
                            B("span", null, Et(q(n)("Automatic")), 1)
                          ])
                        ]),
                        B("li", {
                          onClick: m[1] || (m[1] = (v) => q(o).setForecastMethod("constant"))
                        }, [
                          B("a", Xw, [
                            B("span", null, Et(q(n)("Constant")), 1)
                          ])
                        ]),
                        B("li", {
                          onClick: m[2] || (m[2] = (v) => q(o).setForecastMethod("trend"))
                        }, [
                          B("a", Jw, [
                            B("span", null, Et(q(n)("Trend")), 1)
                          ])
                        ]),
                        B("li", {
                          onClick: m[3] || (m[3] = (v) => q(o).setForecastMethod("seasonal"))
                        }, [
                          B("a", Qw, [
                            B("span", null, Et(q(n)("Seasonal")), 1)
                          ])
                        ]),
                        B("li", {
                          onClick: m[4] || (m[4] = (v) => q(o).setForecastMethod("intermittent"))
                        }, [
                          B("a", Zw, [
                            B("span", null, Et(q(n)("Intermittent")), 1)
                          ])
                        ]),
                        B("li", {
                          onClick: m[5] || (m[5] = (v) => q(o).setForecastMethod("moving average"))
                        }, [
                          B("a", t2, [
                            B("span", null, Et(q(n)("Moving average")), 1)
                          ])
                        ]),
                        B("li", {
                          onClick: m[6] || (m[6] = (v) => q(o).setForecastMethod("manual"))
                        }, [
                          B("a", e2, [
                            B("span", null, Et(q(n)("Manual")), 1)
                          ])
                        ])
                      ], 2)
                    ])), [
                      [
                        b,
                        q(n)(
                          "Select forecast method, only possible at single item/location/customer level"
                        )
                      ]
                    ])
                  ])) : ee("", !0)
                ])
              ]),
              l.value.forecastmethod !== "aggregate" ? (vt(), St("tr", n2, [
                B("td", r2, [
                  B("span", null, Et(q(n)("Selected forecast method")), 1)
                ]),
                B("td", i2, Et(q(n)(l.value.forecast_out_method)), 1)
              ])) : ee("", !0),
              l.value.forecastmethod !== "aggregate" ? (vt(), St("tr", o2, [
                B("td", s2, [
                  B("span", null, Et(q(n)("Estimated forecast error")), 1)
                ]),
                B("td", a2, Et(q(n)(l.value.forecast_out_smape)) + " % ", 1)
              ])) : ee("", !0)
            ])
          ])
        ])
      ]);
    };
  }
};
function c2(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Iu = { exports: {} }, Vh;
function u2() {
  return Vh || (Vh = 1, (function(e) {
    (function() {
      var n = {
        version: "3.5.17"
      }, o = [].slice, l = function(t) {
        return o.call(t);
      }, u = this.document;
      function p(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function m(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (u)
        try {
          l(u.documentElement.childNodes)[0].nodeType;
        } catch {
          l = function(r) {
            for (var i = r.length, s = new Array(i); i--; ) s[i] = r[i];
            return s;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), u)
        try {
          u.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var b = this.Element.prototype, v = b.setAttribute, E = b.setAttributeNS, A = this.CSSStyleDeclaration.prototype, R = A.setProperty;
          b.setAttribute = function(r, i) {
            v.call(this, r, i + "");
          }, b.setAttributeNS = function(r, i, s) {
            E.call(this, r, i, s + "");
          }, A.setProperty = function(r, i, s) {
            R.call(this, r, i + "", s);
          };
        }
      n.ascending = S;
      function S(t, r) {
        return t < r ? -1 : t > r ? 1 : t >= r ? 0 : NaN;
      }
      n.descending = function(t, r) {
        return r < t ? -1 : r > t ? 1 : r >= t ? 0 : NaN;
      }, n.min = function(t, r) {
        var i = -1, s = t.length, a, c;
        if (arguments.length === 1) {
          for (; ++i < s; ) if ((c = t[i]) != null && c >= c) {
            a = c;
            break;
          }
          for (; ++i < s; ) (c = t[i]) != null && a > c && (a = c);
        } else {
          for (; ++i < s; ) if ((c = r.call(t, t[i], i)) != null && c >= c) {
            a = c;
            break;
          }
          for (; ++i < s; ) (c = r.call(t, t[i], i)) != null && a > c && (a = c);
        }
        return a;
      }, n.max = function(t, r) {
        var i = -1, s = t.length, a, c;
        if (arguments.length === 1) {
          for (; ++i < s; ) if ((c = t[i]) != null && c >= c) {
            a = c;
            break;
          }
          for (; ++i < s; ) (c = t[i]) != null && c > a && (a = c);
        } else {
          for (; ++i < s; ) if ((c = r.call(t, t[i], i)) != null && c >= c) {
            a = c;
            break;
          }
          for (; ++i < s; ) (c = r.call(t, t[i], i)) != null && c > a && (a = c);
        }
        return a;
      }, n.extent = function(t, r) {
        var i = -1, s = t.length, a, c, d;
        if (arguments.length === 1) {
          for (; ++i < s; ) if ((c = t[i]) != null && c >= c) {
            a = d = c;
            break;
          }
          for (; ++i < s; ) (c = t[i]) != null && (a > c && (a = c), d < c && (d = c));
        } else {
          for (; ++i < s; ) if ((c = r.call(t, t[i], i)) != null && c >= c) {
            a = d = c;
            break;
          }
          for (; ++i < s; ) (c = r.call(t, t[i], i)) != null && (a > c && (a = c), d < c && (d = c));
        }
        return [a, d];
      };
      function W(t) {
        return t === null ? NaN : +t;
      }
      function et(t) {
        return !isNaN(t);
      }
      n.sum = function(t, r) {
        var i = 0, s = t.length, a, c = -1;
        if (arguments.length === 1)
          for (; ++c < s; ) et(a = +t[c]) && (i += a);
        else
          for (; ++c < s; ) et(a = +r.call(t, t[c], c)) && (i += a);
        return i;
      }, n.mean = function(t, r) {
        var i = 0, s = t.length, a, c = -1, d = s;
        if (arguments.length === 1)
          for (; ++c < s; ) et(a = W(t[c])) ? i += a : --d;
        else
          for (; ++c < s; ) et(a = W(r.call(t, t[c], c))) ? i += a : --d;
        if (d) return i / d;
      }, n.quantile = function(t, r) {
        var i = (t.length - 1) * r + 1, s = Math.floor(i), a = +t[s - 1], c = i - s;
        return c ? a + c * (t[s] - a) : a;
      }, n.median = function(t, r) {
        var i = [], s = t.length, a, c = -1;
        if (arguments.length === 1)
          for (; ++c < s; ) et(a = W(t[c])) && i.push(a);
        else
          for (; ++c < s; ) et(a = W(r.call(t, t[c], c))) && i.push(a);
        if (i.length) return n.quantile(i.sort(S), 0.5);
      }, n.variance = function(t, r) {
        var i = t.length, s = 0, a, c, d = 0, f = -1, h = 0;
        if (arguments.length === 1)
          for (; ++f < i; )
            et(a = W(t[f])) && (c = a - s, s += c / ++h, d += c * (a - s));
        else
          for (; ++f < i; )
            et(a = W(r.call(t, t[f], f))) && (c = a - s, s += c / ++h, d += c * (a - s));
        if (h > 1) return d / (h - 1);
      }, n.deviation = function() {
        var t = n.variance.apply(this, arguments);
        return t && Math.sqrt(t);
      };
      function j(t) {
        return {
          left: function(r, i, s, a) {
            for (arguments.length < 3 && (s = 0), arguments.length < 4 && (a = r.length); s < a; ) {
              var c = s + a >>> 1;
              t(r[c], i) < 0 ? s = c + 1 : a = c;
            }
            return s;
          },
          right: function(r, i, s, a) {
            for (arguments.length < 3 && (s = 0), arguments.length < 4 && (a = r.length); s < a; ) {
              var c = s + a >>> 1;
              t(r[c], i) > 0 ? a = c : s = c + 1;
            }
            return s;
          }
        };
      }
      var Z = j(S);
      n.bisectLeft = Z.left, n.bisect = n.bisectRight = Z.right, n.bisector = function(t) {
        return j(t.length === 1 ? function(r, i) {
          return S(t(r), i);
        } : t);
      }, n.shuffle = function(t, r, i) {
        (s = arguments.length) < 3 && (i = t.length, s < 2 && (r = 0));
        for (var s = i - r, a, c; s; )
          c = Math.random() * s-- | 0, a = t[s + r], t[s + r] = t[c + r], t[c + r] = a;
        return t;
      }, n.permute = function(t, r) {
        for (var i = r.length, s = new Array(i); i--; ) s[i] = t[r[i]];
        return s;
      }, n.pairs = function(t) {
        for (var r = 0, i = t.length - 1, s = t[0], a = new Array(i < 0 ? 0 : i); r < i; ) a[r] = [s, s = t[++r]];
        return a;
      }, n.transpose = function(t) {
        if (!(c = t.length)) return [];
        for (var r = -1, i = n.min(t, $), s = new Array(i); ++r < i; )
          for (var a = -1, c, d = s[r] = new Array(c); ++a < c; )
            d[a] = t[a][r];
        return s;
      };
      function $(t) {
        return t.length;
      }
      n.zip = function() {
        return n.transpose(arguments);
      }, n.keys = function(t) {
        var r = [];
        for (var i in t) r.push(i);
        return r;
      }, n.values = function(t) {
        var r = [];
        for (var i in t) r.push(t[i]);
        return r;
      }, n.entries = function(t) {
        var r = [];
        for (var i in t) r.push({
          key: i,
          value: t[i]
        });
        return r;
      }, n.merge = function(t) {
        for (var r = t.length, i, s = -1, a = 0, c, d; ++s < r; ) a += t[s].length;
        for (c = new Array(a); --r >= 0; )
          for (d = t[r], i = d.length; --i >= 0; )
            c[--a] = d[i];
        return c;
      };
      var D = Math.abs;
      n.range = function(t, r, i) {
        if (arguments.length < 3 && (i = 1, arguments.length < 2 && (r = t, t = 0)), (r - t) / i === 1 / 0) throw new Error("infinite range");
        var s = [], a = J(D(i)), c = -1, d;
        if (t *= a, r *= a, i *= a, i < 0) for (; (d = t + i * ++c) > r; ) s.push(d / a);
        else for (; (d = t + i * ++c) < r; ) s.push(d / a);
        return s;
      };
      function J(t) {
        for (var r = 1; t * r % 1; ) r *= 10;
        return r;
      }
      function F(t, r) {
        for (var i in r)
          Object.defineProperty(t.prototype, i, {
            value: r[i],
            enumerable: !1
          });
      }
      n.map = function(t, r) {
        var i = new rt();
        if (t instanceof rt)
          t.forEach(function(f, h) {
            i.set(f, h);
          });
        else if (Array.isArray(t)) {
          var s = -1, a = t.length, c;
          if (arguments.length === 1) for (; ++s < a; ) i.set(s, t[s]);
          else for (; ++s < a; ) i.set(r.call(t, c = t[s], s), c);
        } else
          for (var d in t) i.set(d, t[d]);
        return i;
      };
      function rt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var nt = "__proto__", U = "\0";
      F(rt, {
        has: st,
        get: function(t) {
          return this._[G(t)];
        },
        set: function(t, r) {
          return this._[G(t)] = r;
        },
        remove: at,
        keys: gt,
        values: function() {
          var t = [];
          for (var r in this._) t.push(this._[r]);
          return t;
        },
        entries: function() {
          var t = [];
          for (var r in this._) t.push({
            key: dt(r),
            value: this._[r]
          });
          return t;
        },
        size: Mt,
        empty: Ct,
        forEach: function(t) {
          for (var r in this._) t.call(this, dt(r), this._[r]);
        }
      });
      function G(t) {
        return (t += "") === nt || t[0] === U ? U + t : t;
      }
      function dt(t) {
        return (t += "")[0] === U ? t.slice(1) : t;
      }
      function st(t) {
        return G(t) in this._;
      }
      function at(t) {
        return (t = G(t)) in this._ && delete this._[t];
      }
      function gt() {
        var t = [];
        for (var r in this._) t.push(dt(r));
        return t;
      }
      function Mt() {
        var t = 0;
        for (var r in this._) ++t;
        return t;
      }
      function Ct() {
        for (var t in this._) return !1;
        return !0;
      }
      n.nest = function() {
        var t = {}, r = [], i = [], s, a;
        function c(f, h, g) {
          if (g >= r.length) return a ? a.call(t, h) : s ? h.sort(s) : h;
          for (var y = -1, _ = h.length, w = r[g++], C, I, x, k = new rt(), M; ++y < _; )
            (M = k.get(C = w(I = h[y]))) ? M.push(I) : k.set(C, [I]);
          return f ? (I = f(), x = function(L, T) {
            I.set(L, c(f, T, g));
          }) : (I = {}, x = function(L, T) {
            I[L] = c(f, T, g);
          }), k.forEach(x), I;
        }
        function d(f, h) {
          if (h >= r.length) return f;
          var g = [], y = i[h++];
          return f.forEach(function(_, w) {
            g.push({
              key: _,
              values: d(w, h)
            });
          }), y ? g.sort(function(_, w) {
            return y(_.key, w.key);
          }) : g;
        }
        return t.map = function(f, h) {
          return c(h, f, 0);
        }, t.entries = function(f) {
          return d(c(n.map, f, 0), 0);
        }, t.key = function(f) {
          return r.push(f), t;
        }, t.sortKeys = function(f) {
          return i[r.length - 1] = f, t;
        }, t.sortValues = function(f) {
          return s = f, t;
        }, t.rollup = function(f) {
          return a = f, t;
        }, t;
      }, n.set = function(t) {
        var r = new $t();
        if (t) for (var i = 0, s = t.length; i < s; ++i) r.add(t[i]);
        return r;
      };
      function $t() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      F($t, {
        has: st,
        add: function(t) {
          return this._[G(t += "")] = !0, t;
        },
        remove: at,
        values: gt,
        size: Mt,
        empty: Ct,
        forEach: function(t) {
          for (var r in this._) t.call(this, dt(r));
        }
      }), n.behavior = {};
      function Ut(t) {
        return t;
      }
      n.rebind = function(t, r) {
        for (var i = 1, s = arguments.length, a; ++i < s; ) t[a = arguments[i]] = ce(t, r, r[a]);
        return t;
      };
      function ce(t, r, i) {
        return function() {
          var s = i.apply(r, arguments);
          return s === r ? t : s;
        };
      }
      function Ge(t, r) {
        if (r in t) return r;
        r = r.charAt(0).toUpperCase() + r.slice(1);
        for (var i = 0, s = _e.length; i < s; ++i) {
          var a = _e[i] + r;
          if (a in t) return a;
        }
      }
      var _e = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function Qt() {
      }
      n.dispatch = function() {
        for (var t = new fe(), r = -1, i = arguments.length; ++r < i; ) t[arguments[r]] = Me(t);
        return t;
      };
      function fe() {
      }
      fe.prototype.on = function(t, r) {
        var i = t.indexOf("."), s = "";
        if (i >= 0 && (s = t.slice(i + 1), t = t.slice(0, i)), t) return arguments.length < 2 ? this[t].on(s) : this[t].on(s, r);
        if (arguments.length === 2) {
          if (r == null) for (t in this)
            this.hasOwnProperty(t) && this[t].on(s, null);
          return this;
        }
      };
      function Me(t) {
        var r = [], i = new rt();
        function s() {
          for (var a = r, c = -1, d = a.length, f; ++c < d; ) (f = a[c].on) && f.apply(this, arguments);
          return t;
        }
        return s.on = function(a, c) {
          var d = i.get(a), f;
          return arguments.length < 2 ? d && d.on : (d && (d.on = null, r = r.slice(0, f = r.indexOf(d)).concat(r.slice(f + 1)), i.remove(a)), c && r.push(i.set(a, {
            on: c
          })), t);
        }, s;
      }
      n.event = null;
      function Ft() {
        n.event.preventDefault();
      }
      function ge() {
        for (var t = n.event, r; r = t.sourceEvent; ) t = r;
        return t;
      }
      function Yt(t) {
        for (var r = new fe(), i = 0, s = arguments.length; ++i < s; ) r[arguments[i]] = Me(r);
        return r.of = function(a, c) {
          return function(d) {
            try {
              var f = d.sourceEvent = n.event;
              d.target = t, n.event = d, r[d.type].apply(a, c);
            } finally {
              n.event = f;
            }
          };
        }, r;
      }
      n.requote = function(t) {
        return t.replace(re, "\\$&");
      };
      var re = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, Ee = {}.__proto__ ? function(t, r) {
        t.__proto__ = r;
      } : function(t, r) {
        for (var i in r) t[i] = r[i];
      };
      function se(t) {
        return Ee(t, jt), t;
      }
      var ie = function(t, r) {
        return r.querySelector(t);
      }, Zt = function(t, r) {
        return r.querySelectorAll(t);
      }, we = function(t, r) {
        var i = t.matches || t[Ge(t, "matchesSelector")];
        return we = function(s, a) {
          return i.call(s, a);
        }, we(t, r);
      };
      typeof Sizzle == "function" && (ie = function(t, r) {
        return Sizzle(t, r)[0] || null;
      }, Zt = Sizzle, we = Sizzle.matchesSelector), n.selection = function() {
        return n.select(u.documentElement);
      };
      var jt = n.selection.prototype = [];
      jt.select = function(t) {
        var r = [], i, s, a, c;
        t = Ae(t);
        for (var d = -1, f = this.length; ++d < f; ) {
          r.push(i = []), i.parentNode = (a = this[d]).parentNode;
          for (var h = -1, g = a.length; ++h < g; )
            (c = a[h]) ? (i.push(s = t.call(c, c.__data__, h, d)), s && "__data__" in c && (s.__data__ = c.__data__)) : i.push(null);
        }
        return se(r);
      };
      function Ae(t) {
        return typeof t == "function" ? t : function() {
          return ie(t, this);
        };
      }
      jt.selectAll = function(t) {
        var r = [], i, s;
        t = zn(t);
        for (var a = -1, c = this.length; ++a < c; )
          for (var d = this[a], f = -1, h = d.length; ++f < h; )
            (s = d[f]) && (r.push(i = l(t.call(s, s.__data__, f, a))), i.parentNode = s);
        return se(r);
      };
      function zn(t) {
        return typeof t == "function" ? t : function() {
          return Zt(t, this);
        };
      }
      var fn = "http://www.w3.org/1999/xhtml", Cn = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: fn,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      n.ns = {
        prefix: Cn,
        qualify: function(t) {
          var r = t.indexOf(":"), i = t;
          return r >= 0 && (i = t.slice(0, r)) !== "xmlns" && (t = t.slice(r + 1)), Cn.hasOwnProperty(i) ? {
            space: Cn[i],
            local: t
          } : t;
        }
      }, jt.attr = function(t, r) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var i = this.node();
            return t = n.ns.qualify(t), t.local ? i.getAttributeNS(t.space, t.local) : i.getAttribute(t);
          }
          for (r in t) this.each(Mn(r, t[r]));
          return this;
        }
        return this.each(Mn(t, r));
      };
      function Mn(t, r) {
        t = n.ns.qualify(t);
        function i() {
          this.removeAttribute(t);
        }
        function s() {
          this.removeAttributeNS(t.space, t.local);
        }
        function a() {
          this.setAttribute(t, r);
        }
        function c() {
          this.setAttributeNS(t.space, t.local, r);
        }
        function d() {
          var h = r.apply(this, arguments);
          h == null ? this.removeAttribute(t) : this.setAttribute(t, h);
        }
        function f() {
          var h = r.apply(this, arguments);
          h == null ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, h);
        }
        return r == null ? t.local ? s : i : typeof r == "function" ? t.local ? f : d : t.local ? c : a;
      }
      function ze(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      jt.classed = function(t, r) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var i = this.node(), s = (t = z(t)).length, a = -1;
            if (r = i.classList) {
              for (; ++a < s; ) if (!r.contains(t[a])) return !1;
            } else
              for (r = i.getAttribute("class"); ++a < s; ) if (!N(t[a]).test(r)) return !1;
            return !0;
          }
          for (r in t) this.each(ut(r, t[r]));
          return this;
        }
        return this.each(ut(t, r));
      };
      function N(t) {
        return new RegExp("(?:^|\\s+)" + n.requote(t) + "(?:\\s+|$)", "g");
      }
      function z(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function ut(t, r) {
        t = z(t).map(Nt);
        var i = t.length;
        function s() {
          for (var c = -1; ++c < i; ) t[c](this, r);
        }
        function a() {
          for (var c = -1, d = r.apply(this, arguments); ++c < i; ) t[c](this, d);
        }
        return typeof r == "function" ? a : s;
      }
      function Nt(t) {
        var r = N(t);
        return function(i, s) {
          if (a = i.classList) return s ? a.add(t) : a.remove(t);
          var a = i.getAttribute("class") || "";
          s ? (r.lastIndex = 0, r.test(a) || i.setAttribute("class", ze(a + " " + t))) : i.setAttribute("class", ze(a.replace(r, " ")));
        };
      }
      jt.style = function(t, r, i) {
        var s = arguments.length;
        if (s < 3) {
          if (typeof t != "string") {
            s < 2 && (r = "");
            for (i in t) this.each(Gt(i, t[i], r));
            return this;
          }
          if (s < 2) {
            var a = this.node();
            return m(a).getComputedStyle(a, null).getPropertyValue(t);
          }
          i = "";
        }
        return this.each(Gt(t, r, i));
      };
      function Gt(t, r, i) {
        function s() {
          this.style.removeProperty(t);
        }
        function a() {
          this.style.setProperty(t, r, i);
        }
        function c() {
          var d = r.apply(this, arguments);
          d == null ? this.style.removeProperty(t) : this.style.setProperty(t, d, i);
        }
        return r == null ? s : typeof r == "function" ? c : a;
      }
      jt.property = function(t, r) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (r in t) this.each(qt(r, t[r]));
          return this;
        }
        return this.each(qt(t, r));
      };
      function qt(t, r) {
        function i() {
          delete this[t];
        }
        function s() {
          this[t] = r;
        }
        function a() {
          var c = r.apply(this, arguments);
          c == null ? delete this[t] : this[t] = c;
        }
        return r == null ? i : typeof r == "function" ? a : s;
      }
      jt.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var r = t.apply(this, arguments);
          this.textContent = r ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, jt.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var r = t.apply(this, arguments);
          this.innerHTML = r ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, jt.append = function(t) {
        return t = de(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function de(t) {
        function r() {
          var s = this.ownerDocument, a = this.namespaceURI;
          return a === fn && s.documentElement.namespaceURI === fn ? s.createElement(t) : s.createElementNS(a, t);
        }
        function i() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = n.ns.qualify(t)).local ? i : r;
      }
      jt.insert = function(t, r) {
        return t = de(t), r = Ae(r), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), r.apply(this, arguments) || null);
        });
      }, jt.remove = function() {
        return this.each(Te);
      };
      function Te() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      jt.data = function(t, r) {
        var i = -1, s = this.length, a, c;
        if (!arguments.length) {
          for (t = new Array(s = (a = this[0]).length); ++i < s; )
            (c = a[i]) && (t[i] = c.__data__);
          return t;
        }
        function d(y, _) {
          var w, C = y.length, I = _.length, x = Math.min(C, I), k = new Array(I), M = new Array(I), L = new Array(C), T, O;
          if (r) {
            var tt = new rt(), Q = new Array(C), X;
            for (w = -1; ++w < C; )
              (T = y[w]) && (tt.has(X = r.call(T, T.__data__, w)) ? L[w] = T : tt.set(X, T), Q[w] = X);
            for (w = -1; ++w < I; )
              (T = tt.get(X = r.call(_, O = _[w], w))) ? T !== !0 && (k[w] = T, T.__data__ = O) : M[w] = ft(O), tt.set(X, !0);
            for (w = -1; ++w < C; )
              w in Q && tt.get(Q[w]) !== !0 && (L[w] = y[w]);
          } else {
            for (w = -1; ++w < x; )
              T = y[w], O = _[w], T ? (T.__data__ = O, k[w] = T) : M[w] = ft(O);
            for (; w < I; ++w)
              M[w] = ft(_[w]);
            for (; w < C; ++w)
              L[w] = y[w];
          }
          M.update = k, M.parentNode = k.parentNode = L.parentNode = y.parentNode, f.push(M), h.push(k), g.push(L);
        }
        var f = mr([]), h = se([]), g = se([]);
        if (typeof t == "function")
          for (; ++i < s; )
            d(a = this[i], t.call(a, a.parentNode.__data__, i));
        else
          for (; ++i < s; )
            d(a = this[i], t);
        return h.enter = function() {
          return f;
        }, h.exit = function() {
          return g;
        }, h;
      };
      function ft(t) {
        return {
          __data__: t
        };
      }
      jt.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, jt.filter = function(t) {
        var r = [], i, s, a;
        typeof t != "function" && (t = kt(t));
        for (var c = 0, d = this.length; c < d; c++) {
          r.push(i = []), i.parentNode = (s = this[c]).parentNode;
          for (var f = 0, h = s.length; f < h; f++)
            (a = s[f]) && t.call(a, a.__data__, f, c) && i.push(a);
        }
        return se(r);
      };
      function kt(t) {
        return function() {
          return we(this, t);
        };
      }
      jt.order = function() {
        for (var t = -1, r = this.length; ++t < r; )
          for (var i = this[t], s = i.length - 1, a = i[s], c; --s >= 0; )
            (c = i[s]) && (a && a !== c.nextSibling && a.parentNode.insertBefore(c, a), a = c);
        return this;
      }, jt.sort = function(t) {
        t = Oe.apply(this, arguments);
        for (var r = -1, i = this.length; ++r < i; ) this[r].sort(t);
        return this.order();
      };
      function Oe(t) {
        return arguments.length || (t = S), function(r, i) {
          return r && i ? t(r.__data__, i.__data__) : !r - !i;
        };
      }
      jt.each = function(t) {
        return ae(this, function(r, i, s) {
          t.call(r, r.__data__, i, s);
        });
      };
      function ae(t, r) {
        for (var i = 0, s = t.length; i < s; i++)
          for (var a = t[i], c = 0, d = a.length, f; c < d; c++)
            (f = a[c]) && r(f, c, i);
        return t;
      }
      jt.call = function(t) {
        var r = l(arguments);
        return t.apply(r[0] = this, r), this;
      }, jt.empty = function() {
        return !this.node();
      }, jt.node = function() {
        for (var t = 0, r = this.length; t < r; t++)
          for (var i = this[t], s = 0, a = i.length; s < a; s++) {
            var c = i[s];
            if (c) return c;
          }
        return null;
      }, jt.size = function() {
        var t = 0;
        return ae(this, function() {
          ++t;
        }), t;
      };
      function mr(t) {
        return Ee(t, An), t;
      }
      var An = [];
      n.selection.enter = mr, n.selection.enter.prototype = An, An.append = jt.append, An.empty = jt.empty, An.node = jt.node, An.call = jt.call, An.size = jt.size, An.select = function(t) {
        for (var r = [], i, s, a, c, d, f = -1, h = this.length; ++f < h; ) {
          a = (c = this[f]).update, r.push(i = []), i.parentNode = c.parentNode;
          for (var g = -1, y = c.length; ++g < y; )
            (d = c[g]) ? (i.push(a[g] = s = t.call(c.parentNode, d.__data__, g, f)), s.__data__ = d.__data__) : i.push(null);
        }
        return se(r);
      }, An.insert = function(t, r) {
        return arguments.length < 2 && (r = Yr(this)), jt.insert.call(this, t, r);
      };
      function Yr(t) {
        var r, i;
        return function(s, a, c) {
          var d = t[c].update, f = d.length, h;
          for (c != i && (i = c, r = 0), a >= r && (r = a + 1); !(h = d[r]) && ++r < f; ) ;
          return h;
        };
      }
      n.select = function(t) {
        var r;
        return typeof t == "string" ? (r = [ie(t, u)], r.parentNode = u.documentElement) : (r = [t], r.parentNode = p(t)), se([r]);
      }, n.selectAll = function(t) {
        var r;
        return typeof t == "string" ? (r = l(Zt(t, u)), r.parentNode = u.documentElement) : (r = l(t), r.parentNode = null), se([r]);
      }, jt.on = function(t, r, i) {
        var s = arguments.length;
        if (s < 3) {
          if (typeof t != "string") {
            s < 2 && (r = !1);
            for (i in t) this.each(Ao(i, t[i], r));
            return this;
          }
          if (s < 2) return (s = this.node()["__on" + t]) && s._;
          i = !1;
        }
        return this.each(Ao(t, r, i));
      };
      function Ao(t, r, i) {
        var s = "__on" + t, a = t.indexOf("."), c = pa;
        a > 0 && (t = t.slice(0, a));
        var d = ws.get(t);
        d && (t = d, c = fl);
        function f() {
          var y = this[s];
          y && (this.removeEventListener(t, y, y.$), delete this[s]);
        }
        function h() {
          var y = c(r, l(arguments));
          f.call(this), this.addEventListener(t, this[s] = y, y.$ = i), y._ = r;
        }
        function g() {
          var y = new RegExp("^__on([^.]+)" + n.requote(t) + "$"), _;
          for (var w in this)
            if (_ = w.match(y)) {
              var C = this[w];
              this.removeEventListener(_[1], C, C.$), delete this[w];
            }
        }
        return a ? r ? h : f : r ? Qt : g;
      }
      var ws = n.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      u && ws.forEach(function(t) {
        "on" + t in u && ws.remove(t);
      });
      function pa(t, r) {
        return function(i) {
          var s = n.event;
          n.event = i, r[0] = this.__data__;
          try {
            t.apply(this, r);
          } finally {
            n.event = s;
          }
        };
      }
      function fl(t, r) {
        var i = pa(t, r);
        return function(s) {
          var a = this, c = s.relatedTarget;
          (!c || c !== a && !(c.compareDocumentPosition(a) & 8)) && i.call(a, s);
        };
      }
      var ci, dl = 0;
      function To(t) {
        var r = ".dragsuppress-" + ++dl, i = "click" + r, s = n.select(m(t)).on("touchmove" + r, Ft).on("dragstart" + r, Ft).on("selectstart" + r, Ft);
        if (ci == null && (ci = "onselectstart" in t ? !1 : Ge(t.style, "userSelect")), ci) {
          var a = p(t).style, c = a[ci];
          a[ci] = "none";
        }
        return function(d) {
          if (s.on(r, null), ci && (a[ci] = c), d) {
            var f = function() {
              s.on(i, null);
            };
            s.on(i, function() {
              Ft(), f();
            }, !0), setTimeout(f, 0);
          }
        };
      }
      n.mouse = function(t) {
        return ui(t, ge());
      };
      var ma = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function ui(t, r) {
        r.changedTouches && (r = r.changedTouches[0]);
        var i = t.ownerSVGElement || t;
        if (i.createSVGPoint) {
          var s = i.createSVGPoint();
          if (ma < 0) {
            var a = m(t);
            if (a.scrollX || a.scrollY) {
              i = n.select("body").append("svg").style({
                position: "absolute",
                top: 0,
                left: 0,
                margin: 0,
                padding: 0,
                border: "none"
              }, "important");
              var c = i[0][0].getScreenCTM();
              ma = !(c.f || c.e), i.remove();
            }
          }
          return ma ? (s.x = r.pageX, s.y = r.pageY) : (s.x = r.clientX, s.y = r.clientY), s = s.matrixTransform(t.getScreenCTM().inverse()), [s.x, s.y];
        }
        var d = t.getBoundingClientRect();
        return [r.clientX - d.left - t.clientLeft, r.clientY - d.top - t.clientTop];
      }
      n.touch = function(t, r, i) {
        if (arguments.length < 3 && (i = r, r = ge().changedTouches), r) {
          for (var s = 0, a = r.length, c; s < a; ++s)
            if ((c = r[s]).identifier === i)
              return ui(t, c);
        }
      }, n.behavior.drag = function() {
        var t = Yt(a, "drag", "dragstart", "dragend"), r = null, i = c(Qt, n.mouse, m, "mousemove", "mouseup"), s = c(Dc, n.touch, Ut, "touchmove", "touchend");
        function a() {
          this.on("mousedown.drag", i).on("touchstart.drag", s);
        }
        function c(d, f, h, g, y) {
          return function() {
            var _ = this, w = n.event.target.correspondingElement || n.event.target, C = _.parentNode, I = t.of(_, arguments), x = 0, k = d(), M = ".drag" + (k == null ? "" : "-" + k), L, T = n.select(h(w)).on(g + M, Q).on(y + M, X), O = To(w), tt = f(C, k);
            r ? (L = r.apply(_, arguments), L = [L.x - tt[0], L.y - tt[1]]) : L = [0, 0], I({
              type: "dragstart"
            });
            function Q() {
              var K = f(C, k), lt, mt;
              K && (lt = K[0] - tt[0], mt = K[1] - tt[1], x |= lt | mt, tt = K, I({
                type: "drag",
                x: K[0] + L[0],
                y: K[1] + L[1],
                dx: lt,
                dy: mt
              }));
            }
            function X() {
              f(C, k) && (T.on(g + M, null).on(y + M, null), O(x), I({
                type: "dragend"
              }));
            }
          };
        }
        return a.origin = function(d) {
          return arguments.length ? (r = d, a) : r;
        }, n.rebind(a, t, "on");
      };
      function Dc() {
        return n.event.changedTouches[0].identifier;
      }
      n.touches = function(t, r) {
        return arguments.length < 2 && (r = ge().touches), r ? l(r).map(function(i) {
          var s = ui(t, i);
          return s.identifier = i.identifier, s;
        }) : [];
      };
      var Pt = 1e-6, Ro = Pt * Pt, Wt = Math.PI, Yn = 2 * Wt, hl = Yn - Pt, Le = Wt / 2, Vt = Wt / 180, Re = 180 / Wt;
      function V(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function ct(t, r, i) {
        return (r[0] - t[0]) * (i[1] - t[1]) - (r[1] - t[1]) * (i[0] - t[0]);
      }
      function pt(t) {
        return t > 1 ? 0 : t < -1 ? Wt : Math.acos(t);
      }
      function H(t) {
        return t > 1 ? Le : t < -1 ? -Le : Math.asin(t);
      }
      function bt(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function At(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function Dt(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function Kt(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var Bt = Math.SQRT2, he = 2, Xe = 4;
      n.interpolateZoom = function(t, r) {
        var i = t[0], s = t[1], a = t[2], c = r[0], d = r[1], f = r[2], h = c - i, g = d - s, y = h * h + g * g, _, w;
        if (y < Ro)
          w = Math.log(f / a) / Bt, _ = function(L) {
            return [i + L * h, s + L * g, a * Math.exp(Bt * L * w)];
          };
        else {
          var C = Math.sqrt(y), I = (f * f - a * a + Xe * y) / (2 * a * he * C), x = (f * f - a * a - Xe * y) / (2 * f * he * C), k = Math.log(Math.sqrt(I * I + 1) - I), M = Math.log(Math.sqrt(x * x + 1) - x);
          w = (M - k) / Bt, _ = function(L) {
            var T = L * w, O = At(k), tt = a / (he * C) * (O * Dt(Bt * T + k) - bt(k));
            return [i + tt * h, s + tt * g, a * O / At(Bt * T + k)];
          };
        }
        return _.duration = w * 1e3, _;
      }, n.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, r, i, s, a = [960, 500], c = Ue, d = 250, f = 0, h = "mousedown.zoom", g = "mousemove.zoom", y = "mouseup.zoom", _, w = "touchstart.zoom", C, I = Yt(T, "zoomstart", "zoom", "zoomend"), x, k, M, L;
        rn || (rn = "onwheel" in u ? (De = function() {
          return -n.event.deltaY * (n.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in u ? (De = function() {
          return n.event.wheelDelta;
        }, "mousewheel") : (De = function() {
          return -n.event.detail;
        }, "MozMousePixelScroll"));
        function T(ot) {
          ot.on(h, xt).on(rn + ".zoom", ht).on("dblclick.zoom", _t).on(w, it);
        }
        T.event = function(ot) {
          ot.each(function() {
            var yt = I.of(this, arguments), Lt = t;
            ss ? n.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, mt(yt);
            }).tween("zoom:zoom", function() {
              var Ht = a[0], Jt = a[1], me = i ? i[0] : Ht / 2, xe = i ? i[1] : Jt / 2, Wn = n.interpolateZoom([(me - t.x) / t.k, (xe - t.y) / t.k, Ht / t.k], [(me - Lt.x) / Lt.k, (xe - Lt.y) / Lt.k, Ht / Lt.k]);
              return function(Qn) {
                var Vn = Wn(Qn), fr = Ht / Vn[2];
                this.__chart__ = t = {
                  x: me - Vn[0] * fr,
                  y: xe - Vn[1] * fr,
                  k: fr
                }, Tt(yt);
              };
            }).each("interrupt.zoom", function() {
              wt(yt);
            }).each("end.zoom", function() {
              wt(yt);
            }) : (this.__chart__ = t, mt(yt), Tt(yt), wt(yt));
          });
        }, T.translate = function(ot) {
          return arguments.length ? (t = {
            x: +ot[0],
            y: +ot[1],
            k: t.k
          }, lt(), T) : [t.x, t.y];
        }, T.scale = function(ot) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, Q(+ot), lt(), T) : t.k;
        }, T.scaleExtent = function(ot) {
          return arguments.length ? (c = ot == null ? Ue : [+ot[0], +ot[1]], T) : c;
        }, T.center = function(ot) {
          return arguments.length ? (s = ot && [+ot[0], +ot[1]], T) : s;
        }, T.size = function(ot) {
          return arguments.length ? (a = ot && [+ot[0], +ot[1]], T) : a;
        }, T.duration = function(ot) {
          return arguments.length ? (d = +ot, T) : d;
        }, T.x = function(ot) {
          return arguments.length ? (k = ot, x = ot.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, T) : k;
        }, T.y = function(ot) {
          return arguments.length ? (L = ot, M = ot.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, T) : L;
        };
        function O(ot) {
          return [(ot[0] - t.x) / t.k, (ot[1] - t.y) / t.k];
        }
        function tt(ot) {
          return [ot[0] * t.k + t.x, ot[1] * t.k + t.y];
        }
        function Q(ot) {
          t.k = Math.max(c[0], Math.min(c[1], ot));
        }
        function X(ot, yt) {
          yt = tt(yt), t.x += ot[0] - yt[0], t.y += ot[1] - yt[1];
        }
        function K(ot, yt, Lt, Ht) {
          ot.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, Q(Math.pow(2, Ht)), X(i = yt, Lt), ot = n.select(ot), d > 0 && (ot = ot.transition().duration(d)), ot.call(T.event);
        }
        function lt() {
          k && k.domain(x.range().map(function(ot) {
            return (ot - t.x) / t.k;
          }).map(x.invert)), L && L.domain(M.range().map(function(ot) {
            return (ot - t.y) / t.k;
          }).map(M.invert));
        }
        function mt(ot) {
          f++ || ot({
            type: "zoomstart"
          });
        }
        function Tt(ot) {
          lt(), ot({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function wt(ot) {
          --f || (ot({
            type: "zoomend"
          }), i = null);
        }
        function xt() {
          var ot = this, yt = I.of(ot, arguments), Lt = 0, Ht = n.select(m(ot)).on(g, xe).on(y, Wn), Jt = O(n.mouse(ot)), me = To(ot);
          Kl.call(ot), mt(yt);
          function xe() {
            Lt = 1, X(n.mouse(ot), Jt), Tt(yt);
          }
          function Wn() {
            Ht.on(g, null).on(y, null), me(Lt), wt(yt);
          }
        }
        function it() {
          var ot = this, yt = I.of(ot, arguments), Lt = {}, Ht = 0, Jt, me = ".zoom-" + n.event.changedTouches[0].identifier, xe = "touchmove" + me, Wn = "touchend" + me, Qn = [], Vn = n.select(ot), fr = To(ot);
          dr(), mt(yt), Vn.on(h, null).on(w, dr);
          function Fn() {
            var ai = n.touches(ot);
            return Jt = t.k, ai.forEach(function(On) {
              On.identifier in Lt && (Lt[On.identifier] = O(On));
            }), ai;
          }
          function dr() {
            var ai = n.event.target;
            n.select(ai).on(xe, ls).on(Wn, d0), Qn.push(ai);
            for (var On = n.event.changedTouches, jr = 0, Ai = On.length; jr < Ai; ++jr)
              Lt[On[jr].identifier] = null;
            var qr = Fn(), ra = Date.now();
            if (qr.length === 1) {
              if (ra - C < 500) {
                var cs = qr[0];
                K(ot, cs, Lt[cs.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), Ft();
              }
              C = ra;
            } else if (qr.length > 1) {
              var cs = qr[0], Eo = qr[1], Jl = cs[0] - Eo[0], _d = cs[1] - Eo[1];
              Ht = Jl * Jl + _d * _d;
            }
          }
          function ls() {
            var ai = n.touches(ot), On, jr, Ai, qr;
            Kl.call(ot);
            for (var ra = 0, cs = ai.length; ra < cs; ++ra, qr = null)
              if (Ai = ai[ra], qr = Lt[Ai.identifier]) {
                if (jr) break;
                On = Ai, jr = qr;
              }
            if (qr) {
              var Eo = (Eo = Ai[0] - On[0]) * Eo + (Eo = Ai[1] - On[1]) * Eo, Jl = Ht && Math.sqrt(Eo / Ht);
              On = [(On[0] + Ai[0]) / 2, (On[1] + Ai[1]) / 2], jr = [(jr[0] + qr[0]) / 2, (jr[1] + qr[1]) / 2], Q(Jl * Jt);
            }
            C = null, X(On, jr), Tt(yt);
          }
          function d0() {
            if (n.event.touches.length) {
              for (var ai = n.event.changedTouches, On = 0, jr = ai.length; On < jr; ++On)
                delete Lt[ai[On].identifier];
              for (var Ai in Lt)
                return void Fn();
            }
            n.selectAll(Qn).on(me, null), Vn.on(h, xt).on(w, it), fr(), wt(yt);
          }
        }
        function ht() {
          var ot = I.of(this, arguments);
          _ ? clearTimeout(_) : (Kl.call(this), r = O(i = s || n.mouse(this)), mt(ot)), _ = setTimeout(function() {
            _ = null, wt(ot);
          }, 50), Ft(), Q(Math.pow(2, De() * 2e-3) * t.k), X(i, r), Tt(ot);
        }
        function _t() {
          var ot = n.mouse(this), yt = Math.log(t.k) / Math.LN2;
          K(this, ot, O(ot), n.event.shiftKey ? Math.ceil(yt) - 1 : Math.floor(yt) + 1);
        }
        return n.rebind(T, I, "on");
      };
      var Ue = [0, 1 / 0], De, rn;
      n.color = ue;
      function ue() {
      }
      ue.prototype.toString = function() {
        return this.rgb() + "";
      }, n.hsl = te;
      function te(t, r, i) {
        return this instanceof te ? (this.h = +t, this.s = +r, void (this.l = +i)) : arguments.length < 2 ? t instanceof te ? new te(t.h, t.s, t.l) : Po("" + t, Gr, te) : new te(t, r, i);
      }
      var on = te.prototype = new ue();
      on.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new te(this.h, this.s, this.l / t);
      }, on.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new te(this.h, this.s, t * this.l);
      }, on.rgb = function() {
        return wn(this.h, this.s, this.l);
      };
      function wn(t, r, i) {
        var s, a;
        t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, r = isNaN(r) || r < 0 ? 0 : r > 1 ? 1 : r, i = i < 0 ? 0 : i > 1 ? 1 : i, a = i <= 0.5 ? i * (1 + r) : i + r - i * r, s = 2 * i - a;
        function c(f) {
          return f > 360 ? f -= 360 : f < 0 && (f += 360), f < 60 ? s + (a - s) * f / 60 : f < 180 ? a : f < 240 ? s + (a - s) * (240 - f) / 60 : s;
        }
        function d(f) {
          return Math.round(c(f) * 255);
        }
        return new Je(d(t + 120), d(t), d(t - 120));
      }
      n.hcl = Ze;
      function Ze(t, r, i) {
        return this instanceof Ze ? (this.h = +t, this.c = +r, void (this.l = +i)) : arguments.length < 2 ? t instanceof Ze ? new Ze(t.h, t.c, t.l) : t instanceof Y ? Fe(t.l, t.a, t.b) : Fe((t = fi((t = n.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new Ze(t, r, i);
      }
      var Tn = Ze.prototype = new ue();
      Tn.brighter = function(t) {
        return new Ze(this.h, this.c, Math.min(100, this.l + Xt * (arguments.length ? t : 1)));
      }, Tn.darker = function(t) {
        return new Ze(this.h, this.c, Math.max(0, this.l - Xt * (arguments.length ? t : 1)));
      }, Tn.rgb = function() {
        return dn(this.h, this.c, this.l).rgb();
      };
      function dn(t, r, i) {
        return isNaN(t) && (t = 0), isNaN(r) && (r = 0), new Y(i, Math.cos(t *= Vt) * r, Math.sin(t) * r);
      }
      n.lab = Y;
      function Y(t, r, i) {
        return this instanceof Y ? (this.l = +t, this.a = +r, void (this.b = +i)) : arguments.length < 2 ? t instanceof Y ? new Y(t.l, t.a, t.b) : t instanceof Ze ? dn(t.h, t.c, t.l) : fi((t = Je(t)).r, t.g, t.b) : new Y(t, r, i);
      }
      var Xt = 18, pe = 0.95047, Be = 1, be = 1.08883, hn = Y.prototype = new ue();
      hn.brighter = function(t) {
        return new Y(Math.min(100, this.l + Xt * (arguments.length ? t : 1)), this.a, this.b);
      }, hn.darker = function(t) {
        return new Y(Math.max(0, this.l - Xt * (arguments.length ? t : 1)), this.a, this.b);
      }, hn.rgb = function() {
        return tn(this.l, this.a, this.b);
      };
      function tn(t, r, i) {
        var s = (t + 16) / 116, a = s + r / 500, c = s - i / 200;
        return a = ye(a) * pe, s = ye(s) * Be, c = ye(c) * be, new Je(pn(3.2404542 * a - 1.5371385 * s - 0.4985314 * c), pn(-0.969266 * a + 1.8760108 * s + 0.041556 * c), pn(0.0556434 * a - 0.2040259 * s + 1.0572252 * c));
      }
      function Fe(t, r, i) {
        return t > 0 ? new Ze(Math.atan2(i, r) * Re, Math.sqrt(r * r + i * i), t) : new Ze(NaN, NaN, t);
      }
      function ye(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function Ne(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function pn(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      n.rgb = Je;
      function Je(t, r, i) {
        return this instanceof Je ? (this.r = ~~t, this.g = ~~r, void (this.b = ~~i)) : arguments.length < 2 ? t instanceof Je ? new Je(t.r, t.g, t.b) : Po("" + t, Je, wn) : new Je(t, r, i);
      }
      function En(t) {
        return new Je(t >> 16, t >> 8 & 255, t & 255);
      }
      function Mr(t) {
        return En(t) + "";
      }
      var Xi = Je.prototype = new ue();
      Xi.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var r = this.r, i = this.g, s = this.b, a = 30;
        return !r && !i && !s ? new Je(a, a, a) : (r && r < a && (r = a), i && i < a && (i = a), s && s < a && (s = a), new Je(Math.min(255, r / t), Math.min(255, i / t), Math.min(255, s / t)));
      }, Xi.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Je(t * this.r, t * this.g, t * this.b);
      }, Xi.hsl = function() {
        return Gr(this.r, this.g, this.b);
      }, Xi.toString = function() {
        return "#" + Ar(this.r) + Ar(this.g) + Ar(this.b);
      };
      function Ar(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function Po(t, r, i) {
        var s = 0, a = 0, c = 0, d, f, h;
        if (d = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), d)
          switch (f = d[2].split(","), d[1]) {
            case "hsl":
              return i(parseFloat(f[0]), parseFloat(f[1]) / 100, parseFloat(f[2]) / 100);
            case "rgb":
              return r(Tr(f[0]), Tr(f[1]), Tr(f[2]));
          }
        return (h = Rr.get(t)) ? r(h.r, h.g, h.b) : (t != null && t.charAt(0) === "#" && !isNaN(h = parseInt(t.slice(1), 16)) && (t.length === 4 ? (s = (h & 3840) >> 4, s = s >> 4 | s, a = h & 240, a = a >> 4 | a, c = h & 15, c = c << 4 | c) : t.length === 7 && (s = (h & 16711680) >> 16, a = (h & 65280) >> 8, c = h & 255)), r(s, a, c));
      }
      function Gr(t, r, i) {
        var s = Math.min(t /= 255, r /= 255, i /= 255), a = Math.max(t, r, i), c = a - s, d, f, h = (a + s) / 2;
        return c ? (f = h < 0.5 ? c / (a + s) : c / (2 - a - s), t == a ? d = (r - i) / c + (r < i ? 6 : 0) : r == a ? d = (i - t) / c + 2 : d = (t - r) / c + 4, d *= 60) : (d = NaN, f = h > 0 && h < 1 ? 0 : d), new te(d, f, h);
      }
      function fi(t, r, i) {
        t = Oi(t), r = Oi(r), i = Oi(i);
        var s = Ne((0.4124564 * t + 0.3575761 * r + 0.1804375 * i) / pe), a = Ne((0.2126729 * t + 0.7151522 * r + 0.072175 * i) / Be), c = Ne((0.0193339 * t + 0.119192 * r + 0.9503041 * i) / be);
        return Y(116 * a - 16, 500 * (s - a), 200 * (a - c));
      }
      function Oi(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function Tr(t) {
        var r = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(r * 2.55) : r;
      }
      var Rr = n.map({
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
      Rr.forEach(function(t, r) {
        Rr.set(t, En(r));
      });
      function le(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      n.functor = le, n.xhr = Pr(Ut);
      function Pr(t) {
        return function(r, i, s) {
          return arguments.length === 2 && typeof i == "function" && (s = i, i = null), Ji(r, i, t, s);
        };
      }
      function Ji(t, r, i, s) {
        var a = {}, c = n.dispatch("beforesend", "progress", "load", "error"), d = {}, f = new XMLHttpRequest(), h = null;
        this.XDomainRequest && !("withCredentials" in f) && /^(http(s)?:)?\/\//.test(t) && (f = new XDomainRequest()), "onload" in f ? f.onload = f.onerror = g : f.onreadystatechange = function() {
          f.readyState > 3 && g();
        };
        function g() {
          var y = f.status, _;
          if (!y && Ss(f) || y >= 200 && y < 300 || y === 304) {
            try {
              _ = i.call(a, f);
            } catch (w) {
              c.error.call(a, w);
              return;
            }
            c.load.call(a, _);
          } else
            c.error.call(a, f);
        }
        return f.onprogress = function(y) {
          var _ = n.event;
          n.event = y;
          try {
            c.progress.call(a, f);
          } finally {
            n.event = _;
          }
        }, a.header = function(y, _) {
          return y = (y + "").toLowerCase(), arguments.length < 2 ? d[y] : (_ == null ? delete d[y] : d[y] = _ + "", a);
        }, a.mimeType = function(y) {
          return arguments.length ? (r = y == null ? null : y + "", a) : r;
        }, a.responseType = function(y) {
          return arguments.length ? (h = y, a) : h;
        }, a.response = function(y) {
          return i = y, a;
        }, ["get", "post"].forEach(function(y) {
          a[y] = function() {
            return a.send.apply(a, [y].concat(l(arguments)));
          };
        }), a.send = function(y, _, w) {
          if (arguments.length === 2 && typeof _ == "function" && (w = _, _ = null), f.open(y, t, !0), r != null && !("accept" in d) && (d.accept = r + ",*/*"), f.setRequestHeader) for (var C in d) f.setRequestHeader(C, d[C]);
          return r != null && f.overrideMimeType && f.overrideMimeType(r), h != null && (f.responseType = h), w != null && a.on("error", w).on("load", function(I) {
            w(null, I);
          }), c.beforesend.call(a, f), f.send(_ ?? null), a;
        }, a.abort = function() {
          return f.abort(), a;
        }, n.rebind(a, c, "on"), s == null ? a : a.get(Es(s));
      }
      function Es(t) {
        return t.length === 1 ? function(r, i) {
          t(r == null ? i : null);
        } : t;
      }
      function Ss(t) {
        var r = t.responseType;
        return r && r !== "text" ? t.response : t.responseText;
      }
      n.dsv = function(t, r) {
        var i = new RegExp('["' + t + `
]`), s = t.charCodeAt(0);
        function a(g, y, _) {
          arguments.length < 3 && (_ = y, y = null);
          var w = Ji(g, r, y == null ? c : d(y), _);
          return w.row = function(C) {
            return arguments.length ? w.response((y = C) == null ? c : d(C)) : y;
          }, w;
        }
        function c(g) {
          return a.parse(g.responseText);
        }
        function d(g) {
          return function(y) {
            return a.parse(y.responseText, g);
          };
        }
        a.parse = function(g, y) {
          var _;
          return a.parseRows(g, function(w, C) {
            if (_) return _(w, C - 1);
            var I = new Function("d", "return {" + w.map(function(x, k) {
              return JSON.stringify(x) + ": d[" + k + "]";
            }).join(",") + "}");
            _ = y ? function(x, k) {
              return y(I(x), k);
            } : I;
          });
        }, a.parseRows = function(g, y) {
          var _ = {}, w = {}, C = [], I = g.length, x = 0, k = 0, M, L;
          function T() {
            if (x >= I) return w;
            if (L) return L = !1, _;
            var tt = x;
            if (g.charCodeAt(tt) === 34) {
              for (var Q = tt; Q++ < I; )
                if (g.charCodeAt(Q) === 34) {
                  if (g.charCodeAt(Q + 1) !== 34) break;
                  ++Q;
                }
              x = Q + 2;
              var X = g.charCodeAt(Q + 1);
              return X === 13 ? (L = !0, g.charCodeAt(Q + 2) === 10 && ++x) : X === 10 && (L = !0), g.slice(tt + 1, Q).replace(/""/g, '"');
            }
            for (; x < I; ) {
              var X = g.charCodeAt(x++), K = 1;
              if (X === 10) L = !0;
              else if (X === 13)
                L = !0, g.charCodeAt(x) === 10 && (++x, ++K);
              else if (X !== s) continue;
              return g.slice(tt, x - K);
            }
            return g.slice(tt);
          }
          for (; (M = T()) !== w; ) {
            for (var O = []; M !== _ && M !== w; )
              O.push(M), M = T();
            y && (O = y(O, k++)) == null || C.push(O);
          }
          return C;
        }, a.format = function(g) {
          if (Array.isArray(g[0])) return a.formatRows(g);
          var y = new $t(), _ = [];
          return g.forEach(function(w) {
            for (var C in w)
              y.has(C) || _.push(y.add(C));
          }), [_.map(h).join(t)].concat(g.map(function(w) {
            return _.map(function(C) {
              return h(w[C]);
            }).join(t);
          })).join(`
`);
        }, a.formatRows = function(g) {
          return g.map(f).join(`
`);
        };
        function f(g) {
          return g.map(h).join(t);
        }
        function h(g) {
          return i.test(g) ? '"' + g.replace(/\"/g, '""') + '"' : g;
        }
        return a;
      }, n.csv = n.dsv(",", "text/csv"), n.tsv = n.dsv("	", "text/tab-separated-values");
      var Or, gr, Qi, Zi, xs = this[Ge(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      n.timer = function() {
        ks.apply(this, arguments);
      };
      function ks(t, r, i) {
        var s = arguments.length;
        s < 2 && (r = 0), s < 3 && (i = Date.now());
        var a = i + r, c = {
          c: t,
          t: a,
          n: null
        };
        return gr ? gr.n = c : Or = c, gr = c, Qi || (Zi = clearTimeout(Zi), Qi = 1, xs(Rn)), c;
      }
      function Rn() {
        var t = Cs(), r = Ms() - t;
        r > 24 ? (isFinite(r) && (clearTimeout(Zi), Zi = setTimeout(Rn, r)), Qi = 0) : (Qi = 1, xs(Rn));
      }
      n.timer.flush = function() {
        Cs(), Ms();
      };
      function Cs() {
        for (var t = Date.now(), r = Or; r; )
          t >= r.t && r.c(t - r.t) && (r.c = null), r = r.n;
        return t;
      }
      function Ms() {
        for (var t, r = Or, i = 1 / 0; r; )
          r.c ? (r.t < i && (i = r.t), r = (t = r).n) : r = t ? t.n = r.n : Or = r.n;
        return gr = t, i;
      }
      function Ni(t, r) {
        return r - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      n.round = function(t, r) {
        return r ? Math.round(t * (r = Math.pow(10, r))) / r : Math.round(t);
      };
      var pl = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(ga);
      n.formatPrefix = function(t, r) {
        var i = 0;
        return (t = +t) && (t < 0 && (t *= -1), r && (t = n.round(t, Ni(t, r))), i = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), i = Math.max(-24, Math.min(24, Math.floor((i - 1) / 3) * 3))), pl[8 + i / 3];
      };
      function ga(t, r) {
        var i = Math.pow(10, D(8 - r) * 3);
        return {
          scale: r > 8 ? function(s) {
            return s / i;
          } : function(s) {
            return s * i;
          },
          symbol: t
        };
      }
      function ba(t) {
        var r = t.decimal, i = t.thousands, s = t.grouping, a = t.currency, c = s && i ? function(d, f) {
          for (var h = d.length, g = [], y = 0, _ = s[0], w = 0; h > 0 && _ > 0 && (w + _ + 1 > f && (_ = Math.max(1, f - w)), g.push(d.substring(h -= _, h + _)), !((w += _ + 1) > f)); )
            _ = s[y = (y + 1) % s.length];
          return g.reverse().join(i);
        } : Ut;
        return function(d) {
          var f = ml.exec(d), h = f[1] || " ", g = f[2] || ">", y = f[3] || "-", _ = f[4] || "", w = f[5], C = +f[6], I = f[7], x = f[8], k = f[9], M = 1, L = "", T = "", O = !1, tt = !0;
          switch (x && (x = +x.substring(1)), (w || h === "0" && g === "=") && (w = h = "0", g = "="), k) {
            case "n":
              I = !0, k = "g";
              break;
            case "%":
              M = 100, T = "%", k = "f";
              break;
            case "p":
              M = 100, T = "%", k = "r";
              break;
            case "b":
            case "o":
            case "x":
            case "X":
              _ === "#" && (L = "0" + k.toLowerCase());
            case "c":
              tt = !1;
            case "d":
              O = !0, x = 0;
              break;
            case "s":
              M = -1, k = "r";
              break;
          }
          _ === "$" && (L = a[0], T = a[1]), k == "r" && !x && (k = "g"), x != null && (k == "g" ? x = Math.max(1, Math.min(21, x)) : (k == "e" || k == "f") && (x = Math.max(0, Math.min(20, x)))), k = ya.get(k) || Ii;
          var Q = w && I;
          return function(X) {
            var K = T;
            if (O && X % 1) return "";
            var lt = X < 0 || X === 0 && 1 / X < 0 ? (X = -X, "-") : y === "-" ? "" : y;
            if (M < 0) {
              var mt = n.formatPrefix(X, x);
              X = mt.scale(X), K = mt.symbol + T;
            } else
              X *= M;
            X = k(X, x);
            var Tt = X.lastIndexOf("."), wt, xt;
            if (Tt < 0) {
              var it = tt ? X.lastIndexOf("e") : -1;
              it < 0 ? (wt = X, xt = "") : (wt = X.substring(0, it), xt = X.substring(it));
            } else
              wt = X.substring(0, Tt), xt = r + X.substring(Tt + 1);
            !w && I && (wt = c(wt, 1 / 0));
            var ht = L.length + wt.length + xt.length + (Q ? 0 : lt.length), _t = ht < C ? new Array(ht = C - ht + 1).join(h) : "";
            return Q && (wt = c(_t + wt, _t.length ? C - xt.length : 1 / 0)), lt += L, X = wt + xt, (g === "<" ? lt + X + _t : g === ">" ? _t + lt + X : g === "^" ? _t.substring(0, ht >>= 1) + lt + X + _t.substring(ht) : lt + (Q ? X : _t + X)) + K;
          };
        };
      }
      var ml = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, ya = n.map({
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
        g: function(t, r) {
          return t.toPrecision(r);
        },
        e: function(t, r) {
          return t.toExponential(r);
        },
        f: function(t, r) {
          return t.toFixed(r);
        },
        r: function(t, r) {
          return (t = n.round(t, Ni(t, r))).toFixed(Math.max(0, Math.min(20, Ni(t * (1 + 1e-15), r))));
        }
      });
      function Ii(t) {
        return t + "";
      }
      var It = n.time = {}, sn = Date;
      function qe() {
        this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
      }
      qe.prototype = {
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
          Sn.setUTCDate.apply(this._, arguments);
        },
        setDay: function() {
          Sn.setUTCDay.apply(this._, arguments);
        },
        setFullYear: function() {
          Sn.setUTCFullYear.apply(this._, arguments);
        },
        setHours: function() {
          Sn.setUTCHours.apply(this._, arguments);
        },
        setMilliseconds: function() {
          Sn.setUTCMilliseconds.apply(this._, arguments);
        },
        setMinutes: function() {
          Sn.setUTCMinutes.apply(this._, arguments);
        },
        setMonth: function() {
          Sn.setUTCMonth.apply(this._, arguments);
        },
        setSeconds: function() {
          Sn.setUTCSeconds.apply(this._, arguments);
        },
        setTime: function() {
          Sn.setTime.apply(this._, arguments);
        }
      };
      var Sn = Date.prototype;
      function br(t, r, i) {
        function s(g) {
          var y = t(g), _ = c(y, 1);
          return g - y < _ - g ? y : _;
        }
        function a(g) {
          return r(g = t(new sn(g - 1)), 1), g;
        }
        function c(g, y) {
          return r(g = new sn(+g), y), g;
        }
        function d(g, y, _) {
          var w = a(g), C = [];
          if (_ > 1)
            for (; w < y; )
              i(w) % _ || C.push(/* @__PURE__ */ new Date(+w)), r(w, 1);
          else
            for (; w < y; ) C.push(/* @__PURE__ */ new Date(+w)), r(w, 1);
          return C;
        }
        function f(g, y, _) {
          try {
            sn = qe;
            var w = new qe();
            return w._ = g, d(w, y, _);
          } finally {
            sn = Date;
          }
        }
        t.floor = t, t.round = s, t.ceil = a, t.offset = c, t.range = d;
        var h = t.utc = As(t);
        return h.floor = h, h.round = As(s), h.ceil = As(a), h.offset = As(c), h.range = f, t;
      }
      function As(t) {
        return function(r, i) {
          try {
            sn = qe;
            var s = new qe();
            return s._ = r, t(s, i)._;
          } finally {
            sn = Date;
          }
        };
      }
      It.year = br(function(t) {
        return t = It.day(t), t.setMonth(0, 1), t;
      }, function(t, r) {
        t.setFullYear(t.getFullYear() + r);
      }, function(t) {
        return t.getFullYear();
      }), It.years = It.year.range, It.years.utc = It.year.utc.range, It.day = br(function(t) {
        var r = new sn(2e3, 0);
        return r.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), r;
      }, function(t, r) {
        t.setDate(t.getDate() + r);
      }, function(t) {
        return t.getDate() - 1;
      }), It.days = It.day.range, It.days.utc = It.day.utc.range, It.dayOfYear = function(t) {
        var r = It.year(t);
        return Math.floor((t - r - (t.getTimezoneOffset() - r.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, r) {
        r = 7 - r;
        var i = It[t] = br(function(s) {
          return (s = It.day(s)).setDate(s.getDate() - (s.getDay() + r) % 7), s;
        }, function(s, a) {
          s.setDate(s.getDate() + Math.floor(a) * 7);
        }, function(s) {
          var a = It.year(s).getDay();
          return Math.floor((It.dayOfYear(s) + (a + r) % 7) / 7) - (a !== r);
        });
        It[t + "s"] = i.range, It[t + "s"].utc = i.utc.range, It[t + "OfYear"] = function(s) {
          var a = It.year(s).getDay();
          return Math.floor((It.dayOfYear(s) + (a + r) % 7) / 7);
        };
      }), It.week = It.sunday, It.weeks = It.sunday.range, It.weeks.utc = It.sunday.utc.range, It.weekOfYear = It.sundayOfYear;
      function Oo(t) {
        var r = t.dateTime, i = t.date, s = t.time, a = t.periods, c = t.days, d = t.shortDays, f = t.months, h = t.shortMonths;
        function g(it) {
          var ht = it.length;
          function _t(ot) {
            for (var yt = [], Lt = -1, Ht = 0, Jt, me, xe; ++Lt < ht; )
              it.charCodeAt(Lt) === 37 && (yt.push(it.slice(Ht, Lt)), (me = No[Jt = it.charAt(++Lt)]) != null && (Jt = it.charAt(++Lt)), (xe = O[Jt]) && (Jt = xe(ot, me ?? (Jt === "e" ? " " : "0"))), yt.push(Jt), Ht = Lt + 1);
            return yt.push(it.slice(Ht, Lt)), yt.join("");
          }
          return _t.parse = function(ot) {
            var yt = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, Lt = y(yt, it, ot, 0);
            if (Lt != ot.length) return null;
            "p" in yt && (yt.H = yt.H % 12 + yt.p * 12);
            var Ht = yt.Z != null && sn !== qe, Jt = new (Ht ? qe : sn)();
            return "j" in yt ? Jt.setFullYear(yt.y, 0, yt.j) : "W" in yt || "U" in yt ? ("w" in yt || (yt.w = "W" in yt ? 1 : 0), Jt.setFullYear(yt.y, 0, 1), Jt.setFullYear(yt.y, 0, "W" in yt ? (yt.w + 6) % 7 + yt.W * 7 - (Jt.getDay() + 5) % 7 : yt.w + yt.U * 7 - (Jt.getDay() + 6) % 7)) : Jt.setFullYear(yt.y, yt.m, yt.d), Jt.setHours(yt.H + (yt.Z / 100 | 0), yt.M + yt.Z % 100, yt.S, yt.L), Ht ? Jt._ : Jt;
          }, _t.toString = function() {
            return it;
          }, _t;
        }
        function y(it, ht, _t, ot) {
          for (var yt, Lt, Ht, Jt = 0, me = ht.length, xe = _t.length; Jt < me; ) {
            if (ot >= xe) return -1;
            if (yt = ht.charCodeAt(Jt++), yt === 37) {
              if (Ht = ht.charAt(Jt++), Lt = tt[Ht in No ? ht.charAt(Jt++) : Ht], !Lt || (ot = Lt(it, _t, ot)) < 0) return -1;
            } else if (yt != _t.charCodeAt(ot++))
              return -1;
          }
          return ot;
        }
        g.utc = function(it) {
          var ht = g(it);
          function _t(ot) {
            try {
              sn = qe;
              var yt = new sn();
              return yt._ = ot, ht(yt);
            } finally {
              sn = Date;
            }
          }
          return _t.parse = function(ot) {
            try {
              sn = qe;
              var yt = ht.parse(ot);
              return yt && yt._;
            } finally {
              sn = Date;
            }
          }, _t.toString = ht.toString, _t;
        }, g.multi = g.utc.multi = Ts;
        var _ = n.map(), w = to(c), C = eo(c), I = to(d), x = eo(d), k = to(f), M = eo(f), L = to(h), T = eo(h);
        a.forEach(function(it, ht) {
          _.set(it.toLowerCase(), ht);
        });
        var O = {
          a: function(it) {
            return d[it.getDay()];
          },
          A: function(it) {
            return c[it.getDay()];
          },
          b: function(it) {
            return h[it.getMonth()];
          },
          B: function(it) {
            return f[it.getMonth()];
          },
          c: g(r),
          d: function(it, ht) {
            return Se(it.getDate(), ht, 2);
          },
          e: function(it, ht) {
            return Se(it.getDate(), ht, 2);
          },
          H: function(it, ht) {
            return Se(it.getHours(), ht, 2);
          },
          I: function(it, ht) {
            return Se(it.getHours() % 12 || 12, ht, 2);
          },
          j: function(it, ht) {
            return Se(1 + It.dayOfYear(it), ht, 3);
          },
          L: function(it, ht) {
            return Se(it.getMilliseconds(), ht, 3);
          },
          m: function(it, ht) {
            return Se(it.getMonth() + 1, ht, 2);
          },
          M: function(it, ht) {
            return Se(it.getMinutes(), ht, 2);
          },
          p: function(it) {
            return a[+(it.getHours() >= 12)];
          },
          S: function(it, ht) {
            return Se(it.getSeconds(), ht, 2);
          },
          U: function(it, ht) {
            return Se(It.sundayOfYear(it), ht, 2);
          },
          w: function(it) {
            return it.getDay();
          },
          W: function(it, ht) {
            return Se(It.mondayOfYear(it), ht, 2);
          },
          x: g(i),
          X: g(s),
          y: function(it, ht) {
            return Se(it.getFullYear() % 100, ht, 2);
          },
          Y: function(it, ht) {
            return Se(it.getFullYear() % 1e4, ht, 4);
          },
          Z: no,
          "%": function() {
            return "%";
          }
        }, tt = {
          a: Q,
          A: X,
          b: K,
          B: lt,
          c: mt,
          d: Nr,
          e: Nr,
          H: Ea,
          I: Ea,
          j: yl,
          L: Sa,
          m: vr,
          M: vl,
          p: xt,
          S: Lo,
          U: bl,
          w: Io,
          W: va,
          x: Tt,
          X: wt,
          y: Fc,
          Y: _a,
          Z: wa,
          "%": Do
        };
        function Q(it, ht, _t) {
          I.lastIndex = 0;
          var ot = I.exec(ht.slice(_t));
          return ot ? (it.w = x.get(ot[0].toLowerCase()), _t + ot[0].length) : -1;
        }
        function X(it, ht, _t) {
          w.lastIndex = 0;
          var ot = w.exec(ht.slice(_t));
          return ot ? (it.w = C.get(ot[0].toLowerCase()), _t + ot[0].length) : -1;
        }
        function K(it, ht, _t) {
          L.lastIndex = 0;
          var ot = L.exec(ht.slice(_t));
          return ot ? (it.m = T.get(ot[0].toLowerCase()), _t + ot[0].length) : -1;
        }
        function lt(it, ht, _t) {
          k.lastIndex = 0;
          var ot = k.exec(ht.slice(_t));
          return ot ? (it.m = M.get(ot[0].toLowerCase()), _t + ot[0].length) : -1;
        }
        function mt(it, ht, _t) {
          return y(it, O.c.toString(), ht, _t);
        }
        function Tt(it, ht, _t) {
          return y(it, O.x.toString(), ht, _t);
        }
        function wt(it, ht, _t) {
          return y(it, O.X.toString(), ht, _t);
        }
        function xt(it, ht, _t) {
          var ot = _.get(ht.slice(_t, _t += 2).toLowerCase());
          return ot == null ? -1 : (it.p = ot, _t);
        }
        return g;
      }
      var No = {
        "-": "",
        _: " ",
        0: "0"
      }, Ie = /^\s*\d+/, gl = /^%/;
      function Se(t, r, i) {
        var s = t < 0 ? "-" : "", a = (s ? -t : t) + "", c = a.length;
        return s + (c < i ? new Array(i - c + 1).join(r) + a : a);
      }
      function to(t) {
        return new RegExp("^(?:" + t.map(n.requote).join("|") + ")", "i");
      }
      function eo(t) {
        for (var r = new rt(), i = -1, s = t.length; ++i < s; ) r.set(t[i].toLowerCase(), i);
        return r;
      }
      function Io(t, r, i) {
        Ie.lastIndex = 0;
        var s = Ie.exec(r.slice(i, i + 1));
        return s ? (t.w = +s[0], i + s[0].length) : -1;
      }
      function bl(t, r, i) {
        Ie.lastIndex = 0;
        var s = Ie.exec(r.slice(i));
        return s ? (t.U = +s[0], i + s[0].length) : -1;
      }
      function va(t, r, i) {
        Ie.lastIndex = 0;
        var s = Ie.exec(r.slice(i));
        return s ? (t.W = +s[0], i + s[0].length) : -1;
      }
      function _a(t, r, i) {
        Ie.lastIndex = 0;
        var s = Ie.exec(r.slice(i, i + 4));
        return s ? (t.y = +s[0], i + s[0].length) : -1;
      }
      function Fc(t, r, i) {
        Ie.lastIndex = 0;
        var s = Ie.exec(r.slice(i, i + 2));
        return s ? (t.y = yr(+s[0]), i + s[0].length) : -1;
      }
      function wa(t, r, i) {
        return /^[+-]\d{4}$/.test(r = r.slice(i, i + 5)) ? (t.Z = -r, i + 5) : -1;
      }
      function yr(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function vr(t, r, i) {
        Ie.lastIndex = 0;
        var s = Ie.exec(r.slice(i, i + 2));
        return s ? (t.m = s[0] - 1, i + s[0].length) : -1;
      }
      function Nr(t, r, i) {
        Ie.lastIndex = 0;
        var s = Ie.exec(r.slice(i, i + 2));
        return s ? (t.d = +s[0], i + s[0].length) : -1;
      }
      function yl(t, r, i) {
        Ie.lastIndex = 0;
        var s = Ie.exec(r.slice(i, i + 3));
        return s ? (t.j = +s[0], i + s[0].length) : -1;
      }
      function Ea(t, r, i) {
        Ie.lastIndex = 0;
        var s = Ie.exec(r.slice(i, i + 2));
        return s ? (t.H = +s[0], i + s[0].length) : -1;
      }
      function vl(t, r, i) {
        Ie.lastIndex = 0;
        var s = Ie.exec(r.slice(i, i + 2));
        return s ? (t.M = +s[0], i + s[0].length) : -1;
      }
      function Lo(t, r, i) {
        Ie.lastIndex = 0;
        var s = Ie.exec(r.slice(i, i + 2));
        return s ? (t.S = +s[0], i + s[0].length) : -1;
      }
      function Sa(t, r, i) {
        Ie.lastIndex = 0;
        var s = Ie.exec(r.slice(i, i + 3));
        return s ? (t.L = +s[0], i + s[0].length) : -1;
      }
      function no(t) {
        var r = t.getTimezoneOffset(), i = r > 0 ? "-" : "+", s = D(r) / 60 | 0, a = D(r) % 60;
        return i + Se(s, "0", 2) + Se(a, "0", 2);
      }
      function Do(t, r, i) {
        gl.lastIndex = 0;
        var s = gl.exec(r.slice(i, i + 1));
        return s ? i + s[0].length : -1;
      }
      function Ts(t) {
        for (var r = t.length, i = -1; ++i < r; ) t[i][0] = this(t[i][0]);
        return function(s) {
          for (var a = 0, c = t[a]; !c[1](s); ) c = t[++a];
          return c[0](s);
        };
      }
      n.locale = function(t) {
        return {
          numberFormat: ba(t),
          timeFormat: Oo(t)
        };
      };
      var Rs = n.locale({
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
      n.format = Rs.numberFormat, n.geo = {};
      function Bn() {
      }
      Bn.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          xa(t, this.t, Li), xa(Li.s, this.s, this), this.s ? this.t += Li.t : this.s = Li.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var Li = new Bn();
      function xa(t, r, i) {
        var s = i.s = t + r, a = s - t, c = s - a;
        i.t = t - c + (r - a);
      }
      n.geo.stream = function(t, r) {
        t && io.hasOwnProperty(t.type) ? io[t.type](t, r) : ro(t, r);
      };
      function ro(t, r) {
        t && Ps.hasOwnProperty(t.type) && Ps[t.type](t, r);
      }
      var io = {
        Feature: function(t, r) {
          ro(t.geometry, r);
        },
        FeatureCollection: function(t, r) {
          for (var i = t.features, s = -1, a = i.length; ++s < a; ) ro(i[s].geometry, r);
        }
      }, Ps = {
        Sphere: function(t, r) {
          r.sphere();
        },
        Point: function(t, r) {
          t = t.coordinates, r.point(t[0], t[1], t[2]);
        },
        MultiPoint: function(t, r) {
          for (var i = t.coordinates, s = -1, a = i.length; ++s < a; ) t = i[s], r.point(t[0], t[1], t[2]);
        },
        LineString: function(t, r) {
          Fo(t.coordinates, r, 0);
        },
        MultiLineString: function(t, r) {
          for (var i = t.coordinates, s = -1, a = i.length; ++s < a; ) Fo(i[s], r, 0);
        },
        Polygon: function(t, r) {
          Os(t.coordinates, r);
        },
        MultiPolygon: function(t, r) {
          for (var i = t.coordinates, s = -1, a = i.length; ++s < a; ) Os(i[s], r);
        },
        GeometryCollection: function(t, r) {
          for (var i = t.geometries, s = -1, a = i.length; ++s < a; ) ro(i[s], r);
        }
      };
      function Fo(t, r, i) {
        var s = -1, a = t.length - i, c;
        for (r.lineStart(); ++s < a; ) c = t[s], r.point(c[0], c[1], c[2]);
        r.lineEnd();
      }
      function Os(t, r) {
        var i = -1, s = t.length;
        for (r.polygonStart(); ++i < s; ) Fo(t[i], r, 1);
        r.polygonEnd();
      }
      n.geo.area = function(t) {
        return Uo = 0, n.geo.stream(t, Ln), Uo;
      };
      var Uo, di = new Bn(), Ln = {
        sphere: function() {
          Uo += 4 * Wt;
        },
        point: Qt,
        lineStart: Qt,
        lineEnd: Qt,
        polygonStart: function() {
          di.reset(), Ln.lineStart = ir;
        },
        polygonEnd: function() {
          var t = 2 * di;
          Uo += t < 0 ? 4 * Wt + t : t, Ln.lineStart = Ln.lineEnd = Ln.point = Qt;
        }
      };
      function ir() {
        var t, r, i, s, a;
        Ln.point = function(d, f) {
          Ln.point = c, i = (t = d) * Vt, s = Math.cos(f = (r = f) * Vt / 2 + Wt / 4), a = Math.sin(f);
        };
        function c(d, f) {
          d *= Vt, f = f * Vt / 2 + Wt / 4;
          var h = d - i, g = h >= 0 ? 1 : -1, y = g * h, _ = Math.cos(f), w = Math.sin(f), C = a * w, I = s * _ + C * Math.cos(y), x = C * g * Math.sin(y);
          di.add(Math.atan2(x, I)), i = d, s = _, a = w;
        }
        Ln.lineEnd = function() {
          c(t, r);
        };
      }
      function or(t) {
        var r = t[0], i = t[1], s = Math.cos(i);
        return [s * Math.cos(r), s * Math.sin(r), Math.sin(i)];
      }
      function Dn(t, r) {
        return t[0] * r[0] + t[1] * r[1] + t[2] * r[2];
      }
      function hi(t, r) {
        return [t[1] * r[2] - t[2] * r[1], t[2] * r[0] - t[0] * r[2], t[0] * r[1] - t[1] * r[0]];
      }
      function pi(t, r) {
        t[0] += r[0], t[1] += r[1], t[2] += r[2];
      }
      function an(t, r) {
        return [t[0] * r, t[1] * r, t[2] * r];
      }
      function _r(t) {
        var r = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= r, t[1] /= r, t[2] /= r;
      }
      function wr(t) {
        return [Math.atan2(t[1], t[0]), H(t[2])];
      }
      function Qe(t, r) {
        return D(t[0] - r[0]) < Pt && D(t[1] - r[1]) < Pt;
      }
      n.geo.bounds = /* @__PURE__ */ (function() {
        var t, r, i, s, a, c, d, f, h, g, y, _ = {
          point: w,
          lineStart: I,
          lineEnd: x,
          polygonStart: function() {
            _.point = k, _.lineStart = M, _.lineEnd = L, h = 0, Ln.polygonStart();
          },
          polygonEnd: function() {
            Ln.polygonEnd(), _.point = w, _.lineStart = I, _.lineEnd = x, di < 0 ? (t = -(i = 180), r = -(s = 90)) : h > Pt ? s = 90 : h < -Pt && (r = -90), y[0] = t, y[1] = i;
          }
        };
        function w(Q, X) {
          g.push(y = [t = Q, i = Q]), X < r && (r = X), X > s && (s = X);
        }
        function C(Q, X) {
          var K = or([Q * Vt, X * Vt]);
          if (f) {
            var lt = hi(f, K), mt = [lt[1], -lt[0], 0], Tt = hi(mt, lt);
            _r(Tt), Tt = wr(Tt);
            var wt = Q - a, xt = wt > 0 ? 1 : -1, it = Tt[0] * Re * xt, ht = D(wt) > 180;
            if (ht ^ (xt * a < it && it < xt * Q)) {
              var _t = Tt[1] * Re;
              _t > s && (s = _t);
            } else if (it = (it + 360) % 360 - 180, ht ^ (xt * a < it && it < xt * Q)) {
              var _t = -Tt[1] * Re;
              _t < r && (r = _t);
            } else
              X < r && (r = X), X > s && (s = X);
            ht ? Q < a ? T(t, Q) > T(t, i) && (i = Q) : T(Q, i) > T(t, i) && (t = Q) : i >= t ? (Q < t && (t = Q), Q > i && (i = Q)) : Q > a ? T(t, Q) > T(t, i) && (i = Q) : T(Q, i) > T(t, i) && (t = Q);
          } else
            w(Q, X);
          f = K, a = Q;
        }
        function I() {
          _.point = C;
        }
        function x() {
          y[0] = t, y[1] = i, _.point = w, f = null;
        }
        function k(Q, X) {
          if (f) {
            var K = Q - a;
            h += D(K) > 180 ? K + (K > 0 ? 360 : -360) : K;
          } else c = Q, d = X;
          Ln.point(Q, X), C(Q, X);
        }
        function M() {
          Ln.lineStart();
        }
        function L() {
          k(c, d), Ln.lineEnd(), D(h) > Pt && (t = -(i = 180)), y[0] = t, y[1] = i, f = null;
        }
        function T(Q, X) {
          return (X -= Q) < 0 ? X + 360 : X;
        }
        function O(Q, X) {
          return Q[0] - X[0];
        }
        function tt(Q, X) {
          return X[0] <= X[1] ? X[0] <= Q && Q <= X[1] : Q < X[0] || X[1] < Q;
        }
        return function(Q) {
          s = i = -(t = r = 1 / 0), g = [], n.geo.stream(Q, _);
          var X = g.length;
          if (X) {
            g.sort(O);
            for (var K = 1, lt = g[0], mt, Tt = [lt]; K < X; ++K)
              mt = g[K], tt(mt[0], lt) || tt(mt[1], lt) ? (T(lt[0], mt[1]) > T(lt[0], lt[1]) && (lt[1] = mt[1]), T(mt[0], lt[1]) > T(lt[0], lt[1]) && (lt[0] = mt[0])) : Tt.push(lt = mt);
            for (var wt = -1 / 0, xt, X = Tt.length - 1, K = 0, lt = Tt[X], mt; K <= X; lt = mt, ++K)
              mt = Tt[K], (xt = T(lt[1], mt[0])) > wt && (wt = xt, t = mt[0], i = lt[1]);
          }
          return g = y = null, t === 1 / 0 || r === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, r], [i, s]];
        };
      })(), n.geo.centroid = function(t) {
        mi = Ns = Gn = Xr = Jr = Ir = Lr = Dr = gi = bi = yi = 0, n.geo.stream(t, Xn);
        var r = gi, i = bi, s = yi, a = r * r + i * i + s * s;
        return a < Ro && (r = Ir, i = Lr, s = Dr, Ns < Pt && (r = Gn, i = Xr, s = Jr), a = r * r + i * i + s * s, a < Ro) ? [NaN, NaN] : [Math.atan2(i, r) * Re, H(s / Math.sqrt(a)) * Re];
      };
      var mi, Ns, Gn, Xr, Jr, Ir, Lr, Dr, gi, bi, yi, Xn = {
        sphere: Qt,
        point: $o,
        lineStart: Is,
        lineEnd: Ls,
        polygonStart: function() {
          Xn.lineStart = Uc;
        },
        polygonEnd: function() {
          Xn.lineStart = Is;
        }
      };
      function $o(t, r) {
        t *= Vt;
        var i = Math.cos(r *= Vt);
        zo(i * Math.cos(t), i * Math.sin(t), Math.sin(r));
      }
      function zo(t, r, i) {
        ++mi, Gn += (t - Gn) / mi, Xr += (r - Xr) / mi, Jr += (i - Jr) / mi;
      }
      function Is() {
        var t, r, i;
        Xn.point = function(a, c) {
          a *= Vt;
          var d = Math.cos(c *= Vt);
          t = d * Math.cos(a), r = d * Math.sin(a), i = Math.sin(c), Xn.point = s, zo(t, r, i);
        };
        function s(a, c) {
          a *= Vt;
          var d = Math.cos(c *= Vt), f = d * Math.cos(a), h = d * Math.sin(a), g = Math.sin(c), y = Math.atan2(Math.sqrt((y = r * g - i * h) * y + (y = i * f - t * g) * y + (y = t * h - r * f) * y), t * f + r * h + i * g);
          Ns += y, Ir += y * (t + (t = f)), Lr += y * (r + (r = h)), Dr += y * (i + (i = g)), zo(t, r, i);
        }
      }
      function Ls() {
        Xn.point = $o;
      }
      function Uc() {
        var t, r, i, s, a;
        Xn.point = function(d, f) {
          t = d, r = f, Xn.point = c, d *= Vt;
          var h = Math.cos(f *= Vt);
          i = h * Math.cos(d), s = h * Math.sin(d), a = Math.sin(f), zo(i, s, a);
        }, Xn.lineEnd = function() {
          c(t, r), Xn.lineEnd = Ls, Xn.point = $o;
        };
        function c(d, f) {
          d *= Vt;
          var h = Math.cos(f *= Vt), g = h * Math.cos(d), y = h * Math.sin(d), _ = Math.sin(f), w = s * _ - a * y, C = a * g - i * _, I = i * y - s * g, x = Math.sqrt(w * w + C * C + I * I), k = i * g + s * y + a * _, M = x && -pt(k) / x, L = Math.atan2(x, k);
          gi += M * w, bi += M * C, yi += M * I, Ns += L, Ir += L * (i + (i = g)), Lr += L * (s + (s = y)), Dr += L * (a + (a = _)), zo(i, s, a);
        }
      }
      function Ds(t, r) {
        function i(s, a) {
          return s = t(s, a), r(s[0], s[1]);
        }
        return t.invert && r.invert && (i.invert = function(s, a) {
          return s = r.invert(s, a), s && t.invert(s[0], s[1]);
        }), i;
      }
      function Di() {
        return !0;
      }
      function _l(t, r, i, s, a) {
        var c = [], d = [];
        if (t.forEach(function(x) {
          if (!((k = x.length - 1) <= 0)) {
            var k, M = x[0], L = x[k];
            if (Qe(M, L)) {
              a.lineStart();
              for (var T = 0; T < k; ++T) a.point((M = x[T])[0], M[1]);
              a.lineEnd();
              return;
            }
            var O = new oo(M, x, null, !0), tt = new oo(M, null, O, !1);
            O.o = tt, c.push(O), d.push(tt), O = new oo(L, x, null, !1), tt = new oo(L, null, O, !0), O.o = tt, c.push(O), d.push(tt);
          }
        }), d.sort(r), Fs(c), Fs(d), !!c.length) {
          for (var f = 0, h = i, g = d.length; f < g; ++f)
            d[f].e = h = !h;
          for (var y = c[0], _, w; ; ) {
            for (var C = y, I = !0; C.v; ) if ((C = C.n) === y) return;
            _ = C.z, a.lineStart();
            do {
              if (C.v = C.o.v = !0, C.e) {
                if (I)
                  for (var f = 0, g = _.length; f < g; ++f) a.point((w = _[f])[0], w[1]);
                else
                  s(C.x, C.n.x, 1, a);
                C = C.n;
              } else {
                if (I) {
                  _ = C.p.z;
                  for (var f = _.length - 1; f >= 0; --f) a.point((w = _[f])[0], w[1]);
                } else
                  s(C.x, C.p.x, -1, a);
                C = C.p;
              }
              C = C.o, _ = C.z, I = !I;
            } while (!C.v);
            a.lineEnd();
          }
        }
      }
      function Fs(t) {
        if (r = t.length) {
          for (var r, i = 0, s = t[0], a; ++i < r; )
            s.n = a = t[i], a.p = s, s = a;
          s.n = a = t[0], a.p = s;
        }
      }
      function oo(t, r, i, s) {
        this.x = t, this.z = r, this.o = i, this.e = s, this.v = !1, this.n = this.p = null;
      }
      function wl(t, r, i, s) {
        return function(a, c) {
          var d = r(c), f = a.invert(s[0], s[1]), h = {
            point: g,
            lineStart: _,
            lineEnd: w,
            polygonStart: function() {
              h.point = T, h.lineStart = O, h.lineEnd = tt, C = [], M = [];
            },
            polygonEnd: function() {
              h.point = g, h.lineStart = _, h.lineEnd = w, C = n.merge(C);
              var Q = xl(f, M);
              C.length ? (k || (c.polygonStart(), k = !0), _l(C, $c, Q, i, c)) : Q && (k || (c.polygonStart(), k = !0), c.lineStart(), i(null, null, 1, c), c.lineEnd()), k && (c.polygonEnd(), k = !1), C = M = null;
            },
            sphere: function() {
              c.polygonStart(), c.lineStart(), i(null, null, 1, c), c.lineEnd(), c.polygonEnd();
            }
          };
          function g(Q, X) {
            var K = a(Q, X);
            t(Q = K[0], X = K[1]) && c.point(Q, X);
          }
          function y(Q, X) {
            var K = a(Q, X);
            d.point(K[0], K[1]);
          }
          function _() {
            h.point = y, d.lineStart();
          }
          function w() {
            h.point = g, d.lineEnd();
          }
          var C, I = Us(), x = r(I), k = !1, M, L;
          function T(Q, X) {
            L.push([Q, X]);
            var K = a(Q, X);
            x.point(K[0], K[1]);
          }
          function O() {
            x.lineStart(), L = [];
          }
          function tt() {
            T(L[0][0], L[0][1]), x.lineEnd();
            var Q = x.clean(), X = I.buffer(), K, lt = X.length;
            if (L.pop(), M.push(L), L = null, !!lt) {
              if (Q & 1) {
                K = X[0];
                var lt = K.length - 1, mt = -1, Tt;
                if (lt > 0) {
                  for (k || (c.polygonStart(), k = !0), c.lineStart(); ++mt < lt; ) c.point((Tt = K[mt])[0], Tt[1]);
                  c.lineEnd();
                }
                return;
              }
              lt > 1 && Q & 2 && X.push(X.pop().concat(X.shift())), C.push(X.filter(ka));
            }
          }
          return h;
        };
      }
      function ka(t) {
        return t.length > 1;
      }
      function Us() {
        var t = [], r;
        return {
          lineStart: function() {
            t.push(r = []);
          },
          point: function(i, s) {
            r.push([i, s]);
          },
          lineEnd: Qt,
          buffer: function() {
            var i = t;
            return t = [], r = null, i;
          },
          rejoin: function() {
            t.length > 1 && t.push(t.pop().concat(t.shift()));
          }
        };
      }
      function $c(t, r) {
        return ((t = t.x)[0] < 0 ? t[1] - Le - Pt : Le - t[1]) - ((r = r.x)[0] < 0 ? r[1] - Le - Pt : Le - r[1]);
      }
      var $s = wl(Di, El, Sl, [-Wt, -Wt / 2]);
      function El(t) {
        var r = NaN, i = NaN, s = NaN, a;
        return {
          lineStart: function() {
            t.lineStart(), a = 1;
          },
          point: function(c, d) {
            var f = c > 0 ? Wt : -Wt, h = D(c - r);
            D(h - Wt) < Pt ? (t.point(r, i = (i + d) / 2 > 0 ? Le : -Le), t.point(s, i), t.lineEnd(), t.lineStart(), t.point(f, i), t.point(c, i), a = 0) : s !== f && h >= Wt && (D(r - s) < Pt && (r -= s * Pt), D(c - f) < Pt && (c -= f * Pt), i = so(r, i, c, d), t.point(s, i), t.lineEnd(), t.lineStart(), t.point(f, i), a = 0), t.point(r = c, i = d), s = f;
          },
          lineEnd: function() {
            t.lineEnd(), r = i = NaN;
          },
          clean: function() {
            return 2 - a;
          }
        };
      }
      function so(t, r, i, s) {
        var a, c, d = Math.sin(t - i);
        return D(d) > Pt ? Math.atan((Math.sin(r) * (c = Math.cos(s)) * Math.sin(i) - Math.sin(s) * (a = Math.cos(r)) * Math.sin(t)) / (a * c * d)) : (r + s) / 2;
      }
      function Sl(t, r, i, s) {
        var a;
        if (t == null)
          a = i * Le, s.point(-Wt, a), s.point(0, a), s.point(Wt, a), s.point(Wt, 0), s.point(Wt, -a), s.point(0, -a), s.point(-Wt, -a), s.point(-Wt, 0), s.point(-Wt, a);
        else if (D(t[0] - r[0]) > Pt) {
          var c = t[0] < r[0] ? Wt : -Wt;
          a = i * c / 2, s.point(-c, a), s.point(0, a), s.point(c, a);
        } else
          s.point(r[0], r[1]);
      }
      function xl(t, r) {
        var i = t[0], s = t[1], a = [Math.sin(i), -Math.cos(i), 0], c = 0, d = 0;
        di.reset();
        for (var f = 0, h = r.length; f < h; ++f) {
          var g = r[f], y = g.length;
          if (y)
            for (var _ = g[0], w = _[0], C = _[1] / 2 + Wt / 4, I = Math.sin(C), x = Math.cos(C), k = 1; ; ) {
              k === y && (k = 0), t = g[k];
              var M = t[0], L = t[1] / 2 + Wt / 4, T = Math.sin(L), O = Math.cos(L), tt = M - w, Q = tt >= 0 ? 1 : -1, X = Q * tt, K = X > Wt, lt = I * T;
              if (di.add(Math.atan2(lt * Q * Math.sin(X), x * O + lt * Math.cos(X))), c += K ? tt + Q * Yn : tt, K ^ w >= i ^ M >= i) {
                var mt = hi(or(_), or(t));
                _r(mt);
                var Tt = hi(a, mt);
                _r(Tt);
                var wt = (K ^ tt >= 0 ? -1 : 1) * H(Tt[2]);
                (s > wt || s === wt && (mt[0] || mt[1])) && (d += K ^ tt >= 0 ? 1 : -1);
              }
              if (!k++) break;
              w = M, I = T, x = O, _ = t;
            }
        }
        return (c < -Pt || c < Pt && di < -Pt) ^ d & 1;
      }
      function kl(t) {
        var r = Math.cos(t), i = r > 0, s = D(r) > Pt, a = Jo(t, 6 * Vt);
        return wl(c, d, a, i ? [0, -t] : [-Wt, t - Wt]);
        function c(g, y) {
          return Math.cos(g) * Math.cos(y) > r;
        }
        function d(g) {
          var y, _, w, C, I;
          return {
            lineStart: function() {
              C = w = !1, I = 1;
            },
            point: function(x, k) {
              var M = [x, k], L, T = c(x, k), O = i ? T ? 0 : h(x, k) : T ? h(x + (x < 0 ? Wt : -Wt), k) : 0;
              if (!y && (C = w = T) && g.lineStart(), T !== w && (L = f(y, M), (Qe(y, L) || Qe(M, L)) && (M[0] += Pt, M[1] += Pt, T = c(M[0], M[1]))), T !== w)
                I = 0, T ? (g.lineStart(), L = f(M, y), g.point(L[0], L[1])) : (L = f(y, M), g.point(L[0], L[1]), g.lineEnd()), y = L;
              else if (s && y && i ^ T) {
                var tt;
                !(O & _) && (tt = f(M, y, !0)) && (I = 0, i ? (g.lineStart(), g.point(tt[0][0], tt[0][1]), g.point(tt[1][0], tt[1][1]), g.lineEnd()) : (g.point(tt[1][0], tt[1][1]), g.lineEnd(), g.lineStart(), g.point(tt[0][0], tt[0][1])));
              }
              T && (!y || !Qe(y, M)) && g.point(M[0], M[1]), y = M, w = T, _ = O;
            },
            lineEnd: function() {
              w && g.lineEnd(), y = null;
            },
            clean: function() {
              return I | (C && w) << 1;
            }
          };
        }
        function f(g, y, _) {
          var w = or(g), C = or(y), I = [1, 0, 0], x = hi(w, C), k = Dn(x, x), M = x[0], L = k - M * M;
          if (!L) return !_ && g;
          var T = r * k / L, O = -r * M / L, tt = hi(I, x), Q = an(I, T), X = an(x, O);
          pi(Q, X);
          var K = tt, lt = Dn(Q, K), mt = Dn(K, K), Tt = lt * lt - mt * (Dn(Q, Q) - 1);
          if (!(Tt < 0)) {
            var wt = Math.sqrt(Tt), xt = an(K, (-lt - wt) / mt);
            if (pi(xt, Q), xt = wr(xt), !_) return xt;
            var it = g[0], ht = y[0], _t = g[1], ot = y[1], yt;
            ht < it && (yt = it, it = ht, ht = yt);
            var Lt = ht - it, Ht = D(Lt - Wt) < Pt, Jt = Ht || Lt < Pt;
            if (!Ht && ot < _t && (yt = _t, _t = ot, ot = yt), Jt ? Ht ? _t + ot > 0 ^ xt[1] < (D(xt[0] - it) < Pt ? _t : ot) : _t <= xt[1] && xt[1] <= ot : Lt > Wt ^ (it <= xt[0] && xt[0] <= ht)) {
              var me = an(K, (-lt + wt) / mt);
              return pi(me, Q), [xt, wr(me)];
            }
          }
        }
        function h(g, y) {
          var _ = i ? t : Wt - t, w = 0;
          return g < -_ ? w |= 1 : g > _ && (w |= 2), y < -_ ? w |= 4 : y > _ && (w |= 8), w;
        }
      }
      function Ca(t, r, i, s) {
        return function(a) {
          var c = a.a, d = a.b, f = c.x, h = c.y, g = d.x, y = d.y, _ = 0, w = 1, C = g - f, I = y - h, x;
          if (x = t - f, !(!C && x > 0)) {
            if (x /= C, C < 0) {
              if (x < _) return;
              x < w && (w = x);
            } else if (C > 0) {
              if (x > w) return;
              x > _ && (_ = x);
            }
            if (x = i - f, !(!C && x < 0)) {
              if (x /= C, C < 0) {
                if (x > w) return;
                x > _ && (_ = x);
              } else if (C > 0) {
                if (x < _) return;
                x < w && (w = x);
              }
              if (x = r - h, !(!I && x > 0)) {
                if (x /= I, I < 0) {
                  if (x < _) return;
                  x < w && (w = x);
                } else if (I > 0) {
                  if (x > w) return;
                  x > _ && (_ = x);
                }
                if (x = s - h, !(!I && x < 0)) {
                  if (x /= I, I < 0) {
                    if (x > w) return;
                    x > _ && (_ = x);
                  } else if (I > 0) {
                    if (x < _) return;
                    x < w && (w = x);
                  }
                  return _ > 0 && (a.a = {
                    x: f + _ * C,
                    y: h + _ * I
                  }), w < 1 && (a.b = {
                    x: f + w * C,
                    y: h + w * I
                  }), a;
                }
              }
            }
          }
        };
      }
      var Bo = 1e9;
      n.geo.clipExtent = function() {
        var t, r, i, s, a, c, d = {
          stream: function(f) {
            return a && (a.valid = !1), a = c(f), a.valid = !0, a;
          },
          extent: function(f) {
            return arguments.length ? (c = jo(t = +f[0][0], r = +f[0][1], i = +f[1][0], s = +f[1][1]), a && (a.valid = !1, a = null), d) : [[t, r], [i, s]];
          }
        };
        return d.extent([[0, 0], [960, 500]]);
      };
      function jo(t, r, i, s) {
        return function(f) {
          var h = f, g = Us(), y = Ca(t, r, i, s), _, w, C, I = {
            point: L,
            lineStart: Tt,
            lineEnd: wt,
            polygonStart: function() {
              f = g, _ = [], w = [], mt = !0;
            },
            polygonEnd: function() {
              f = h, _ = n.merge(_);
              var it = x([t, s]), ht = mt && it, _t = _.length;
              (ht || _t) && (f.polygonStart(), ht && (f.lineStart(), k(null, null, 1, f), f.lineEnd()), _t && _l(_, c, it, k, f), f.polygonEnd()), _ = w = C = null;
            }
          };
          function x(it) {
            for (var ht = 0, _t = w.length, ot = it[1], yt = 0; yt < _t; ++yt)
              for (var Lt = 1, Ht = w[yt], Jt = Ht.length, me = Ht[0], xe; Lt < Jt; ++Lt)
                xe = Ht[Lt], me[1] <= ot ? xe[1] > ot && ct(me, xe, it) > 0 && ++ht : xe[1] <= ot && ct(me, xe, it) < 0 && --ht, me = xe;
            return ht !== 0;
          }
          function k(it, ht, _t, ot) {
            var yt = 0, Lt = 0;
            if (it == null || (yt = a(it, _t)) !== (Lt = a(ht, _t)) || d(it, ht) < 0 ^ _t > 0)
              do
                ot.point(yt === 0 || yt === 3 ? t : i, yt > 1 ? s : r);
              while ((yt = (yt + _t + 4) % 4) !== Lt);
            else
              ot.point(ht[0], ht[1]);
          }
          function M(it, ht) {
            return t <= it && it <= i && r <= ht && ht <= s;
          }
          function L(it, ht) {
            M(it, ht) && f.point(it, ht);
          }
          var T, O, tt, Q, X, K, lt, mt;
          function Tt() {
            I.point = xt, w && w.push(C = []), lt = !0, K = !1, Q = X = NaN;
          }
          function wt() {
            _ && (xt(T, O), tt && K && g.rejoin(), _.push(g.buffer())), I.point = L, K && f.lineEnd();
          }
          function xt(it, ht) {
            it = Math.max(-Bo, Math.min(Bo, it)), ht = Math.max(-Bo, Math.min(Bo, ht));
            var _t = M(it, ht);
            if (w && C.push([it, ht]), lt)
              T = it, O = ht, tt = _t, lt = !1, _t && (f.lineStart(), f.point(it, ht));
            else if (_t && K) f.point(it, ht);
            else {
              var ot = {
                a: {
                  x: Q,
                  y: X
                },
                b: {
                  x: it,
                  y: ht
                }
              };
              y(ot) ? (K || (f.lineStart(), f.point(ot.a.x, ot.a.y)), f.point(ot.b.x, ot.b.y), _t || f.lineEnd(), mt = !1) : _t && (f.lineStart(), f.point(it, ht), mt = !1);
            }
            Q = it, X = ht, K = _t;
          }
          return I;
        };
        function a(f, h) {
          return D(f[0] - t) < Pt ? h > 0 ? 0 : 3 : D(f[0] - i) < Pt ? h > 0 ? 2 : 1 : D(f[1] - r) < Pt ? h > 0 ? 1 : 0 : h > 0 ? 3 : 2;
        }
        function c(f, h) {
          return d(f.x, h.x);
        }
        function d(f, h) {
          var g = a(f, 1), y = a(h, 1);
          return g !== y ? g - y : g === 0 ? h[1] - f[1] : g === 1 ? f[0] - h[0] : g === 2 ? f[1] - h[1] : h[0] - f[0];
        }
      }
      function vi(t) {
        var r = 0, i = Wt / 3, s = cr(t), a = s(r, i);
        return a.parallels = function(c) {
          return arguments.length ? s(r = c[0] * Wt / 180, i = c[1] * Wt / 180) : [r / Wt * 180, i / Wt * 180];
        }, a;
      }
      function zs(t, r) {
        var i = Math.sin(t), s = (i + Math.sin(r)) / 2, a = 1 + i * (2 * s - i), c = Math.sqrt(a) / s;
        function d(f, h) {
          var g = Math.sqrt(a - 2 * s * Math.sin(h)) / s;
          return [g * Math.sin(f *= s), c - g * Math.cos(f)];
        }
        return d.invert = function(f, h) {
          var g = c - h;
          return [Math.atan2(f, g) / s, H((a - (f * f + g * g) * s * s) / (2 * s))];
        }, d;
      }
      (n.geo.conicEqualArea = function() {
        return vi(zs);
      }).raw = zs, n.geo.albers = function() {
        return n.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
      }, n.geo.albersUsa = function() {
        var t = n.geo.albers(), r = n.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), i = n.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), s, a = {
          point: function(g, y) {
            s = [g, y];
          }
        }, c, d, f;
        function h(g) {
          var y = g[0], _ = g[1];
          return s = null, c(y, _), s || (d(y, _), s) || f(y, _), s;
        }
        return h.invert = function(g) {
          var y = t.scale(), _ = t.translate(), w = (g[0] - _[0]) / y, C = (g[1] - _[1]) / y;
          return (C >= 0.12 && C < 0.234 && w >= -0.425 && w < -0.214 ? r : C >= 0.166 && C < 0.234 && w >= -0.214 && w < -0.115 ? i : t).invert(g);
        }, h.stream = function(g) {
          var y = t.stream(g), _ = r.stream(g), w = i.stream(g);
          return {
            point: function(C, I) {
              y.point(C, I), _.point(C, I), w.point(C, I);
            },
            sphere: function() {
              y.sphere(), _.sphere(), w.sphere();
            },
            lineStart: function() {
              y.lineStart(), _.lineStart(), w.lineStart();
            },
            lineEnd: function() {
              y.lineEnd(), _.lineEnd(), w.lineEnd();
            },
            polygonStart: function() {
              y.polygonStart(), _.polygonStart(), w.polygonStart();
            },
            polygonEnd: function() {
              y.polygonEnd(), _.polygonEnd(), w.polygonEnd();
            }
          };
        }, h.precision = function(g) {
          return arguments.length ? (t.precision(g), r.precision(g), i.precision(g), h) : t.precision();
        }, h.scale = function(g) {
          return arguments.length ? (t.scale(g), r.scale(g * 0.35), i.scale(g), h.translate(t.translate())) : t.scale();
        }, h.translate = function(g) {
          if (!arguments.length) return t.translate();
          var y = t.scale(), _ = +g[0], w = +g[1];
          return c = t.translate(g).clipExtent([[_ - 0.455 * y, w - 0.238 * y], [_ + 0.455 * y, w + 0.238 * y]]).stream(a).point, d = r.translate([_ - 0.307 * y, w + 0.201 * y]).clipExtent([[_ - 0.425 * y + Pt, w + 0.12 * y + Pt], [_ - 0.214 * y - Pt, w + 0.234 * y - Pt]]).stream(a).point, f = i.translate([_ - 0.205 * y, w + 0.212 * y]).clipExtent([[_ - 0.214 * y + Pt, w + 0.166 * y + Pt], [_ - 0.115 * y - Pt, w + 0.234 * y - Pt]]).stream(a).point, h;
        }, h.scale(1070);
      };
      var Pn, Ma, _i = {
        point: Qt,
        lineStart: Qt,
        lineEnd: Qt,
        polygonStart: function() {
          Ma = 0, _i.lineStart = Cl;
        },
        polygonEnd: function() {
          _i.lineStart = _i.lineEnd = _i.point = Qt, Pn += D(Ma / 2);
        }
      };
      function Cl() {
        var t, r, i, s;
        _i.point = function(c, d) {
          _i.point = a, t = i = c, r = s = d;
        };
        function a(c, d) {
          Ma += s * c - i * d, i = c, s = d;
        }
        _i.lineEnd = function() {
          a(t, r);
        };
      }
      var qo, Ho, Wo, Vo, Ml = {
        point: zc,
        lineStart: Qt,
        lineEnd: Qt,
        polygonStart: Qt,
        polygonEnd: Qt
      };
      function zc(t, r) {
        t < qo && (qo = t), t > Wo && (Wo = t), r < Ho && (Ho = r), r > Vo && (Vo = r);
      }
      function Er() {
        var t = Ko(4.5), r = [], i = {
          point: s,
          lineStart: function() {
            i.point = a;
          },
          lineEnd: d,
          polygonStart: function() {
            i.lineEnd = f;
          },
          polygonEnd: function() {
            i.lineEnd = d, i.point = s;
          },
          pointRadius: function(h) {
            return t = Ko(h), i;
          },
          result: function() {
            if (r.length) {
              var h = r.join("");
              return r = [], h;
            }
          }
        };
        function s(h, g) {
          r.push("M", h, ",", g, t);
        }
        function a(h, g) {
          r.push("M", h, ",", g), i.point = c;
        }
        function c(h, g) {
          r.push("L", h, ",", g);
        }
        function d() {
          i.point = s;
        }
        function f() {
          r.push("Z");
        }
        return i;
      }
      function Ko(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var sr = {
        point: wi,
        lineStart: Yo,
        lineEnd: Bs,
        polygonStart: function() {
          sr.lineStart = ar;
        },
        polygonEnd: function() {
          sr.point = wi, sr.lineStart = Yo, sr.lineEnd = Bs;
        }
      };
      function wi(t, r) {
        Gn += t, Xr += r, ++Jr;
      }
      function Yo() {
        var t, r;
        sr.point = function(s, a) {
          sr.point = i, wi(t = s, r = a);
        };
        function i(s, a) {
          var c = s - t, d = a - r, f = Math.sqrt(c * c + d * d);
          Ir += f * (t + s) / 2, Lr += f * (r + a) / 2, Dr += f, wi(t = s, r = a);
        }
      }
      function Bs() {
        sr.point = wi;
      }
      function ar() {
        var t, r, i, s;
        sr.point = function(c, d) {
          sr.point = a, wi(t = i = c, r = s = d);
        };
        function a(c, d) {
          var f = c - i, h = d - s, g = Math.sqrt(f * f + h * h);
          Ir += g * (i + c) / 2, Lr += g * (s + d) / 2, Dr += g, g = s * c - i * d, gi += g * (i + c), bi += g * (s + d), yi += g * 3, wi(i = c, s = d);
        }
        sr.lineEnd = function() {
          a(t, r);
        };
      }
      function lr(t) {
        var r = 4.5, i = {
          point: s,
          lineStart: function() {
            i.point = a;
          },
          lineEnd: d,
          polygonStart: function() {
            i.lineEnd = f;
          },
          polygonEnd: function() {
            i.lineEnd = d, i.point = s;
          },
          pointRadius: function(h) {
            return r = h, i;
          },
          result: Qt
        };
        function s(h, g) {
          t.moveTo(h + r, g), t.arc(h, g, r, 0, Yn);
        }
        function a(h, g) {
          t.moveTo(h, g), i.point = c;
        }
        function c(h, g) {
          t.lineTo(h, g);
        }
        function d() {
          i.point = s;
        }
        function f() {
          t.closePath();
        }
        return i;
      }
      function Al(t) {
        var r = 0.5, i = Math.cos(30 * Vt), s = 16;
        function a(h) {
          return (s ? d : c)(h);
        }
        function c(h) {
          return Ta(h, function(g, y) {
            g = t(g, y), h.point(g[0], g[1]);
          });
        }
        function d(h) {
          var g, y, _, w, C, I, x, k, M, L, T, O, tt = {
            point: Q,
            lineStart: X,
            lineEnd: lt,
            polygonStart: function() {
              h.polygonStart(), tt.lineStart = mt;
            },
            polygonEnd: function() {
              h.polygonEnd(), tt.lineStart = X;
            }
          };
          function Q(xt, it) {
            xt = t(xt, it), h.point(xt[0], xt[1]);
          }
          function X() {
            k = NaN, tt.point = K, h.lineStart();
          }
          function K(xt, it) {
            var ht = or([xt, it]), _t = t(xt, it);
            f(k, M, x, L, T, O, k = _t[0], M = _t[1], x = xt, L = ht[0], T = ht[1], O = ht[2], s, h), h.point(k, M);
          }
          function lt() {
            tt.point = Q, h.lineEnd();
          }
          function mt() {
            X(), tt.point = Tt, tt.lineEnd = wt;
          }
          function Tt(xt, it) {
            K(g = xt, it), y = k, _ = M, w = L, C = T, I = O, tt.point = K;
          }
          function wt() {
            f(k, M, x, L, T, O, y, _, g, w, C, I, s, h), tt.lineEnd = lt, lt();
          }
          return tt;
        }
        function f(h, g, y, _, w, C, I, x, k, M, L, T, O, tt) {
          var Q = I - h, X = x - g, K = Q * Q + X * X;
          if (K > 4 * r && O--) {
            var lt = _ + M, mt = w + L, Tt = C + T, wt = Math.sqrt(lt * lt + mt * mt + Tt * Tt), xt = Math.asin(Tt /= wt), it = D(D(Tt) - 1) < Pt || D(y - k) < Pt ? (y + k) / 2 : Math.atan2(mt, lt), ht = t(it, xt), _t = ht[0], ot = ht[1], yt = _t - h, Lt = ot - g, Ht = X * yt - Q * Lt;
            (Ht * Ht / K > r || D((Q * yt + X * Lt) / K - 0.5) > 0.3 || _ * M + w * L + C * T < i) && (f(h, g, y, _, w, C, _t, ot, it, lt /= wt, mt /= wt, Tt, O, tt), tt.point(_t, ot), f(_t, ot, it, lt, mt, Tt, I, x, k, M, L, T, O, tt));
          }
        }
        return a.precision = function(h) {
          return arguments.length ? (s = (r = h * h) > 0 && 16, a) : Math.sqrt(r);
        }, a;
      }
      n.geo.path = function() {
        var t = 4.5, r, i, s, a, c;
        function d(h) {
          return h && (typeof t == "function" && a.pointRadius(+t.apply(this, arguments)), (!c || !c.valid) && (c = s(a)), n.geo.stream(h, c)), a.result();
        }
        d.area = function(h) {
          return Pn = 0, n.geo.stream(h, s(_i)), Pn;
        }, d.centroid = function(h) {
          return Gn = Xr = Jr = Ir = Lr = Dr = gi = bi = yi = 0, n.geo.stream(h, s(sr)), yi ? [gi / yi, bi / yi] : Dr ? [Ir / Dr, Lr / Dr] : Jr ? [Gn / Jr, Xr / Jr] : [NaN, NaN];
        }, d.bounds = function(h) {
          return Wo = Vo = -(qo = Ho = 1 / 0), n.geo.stream(h, s(Ml)), [[qo, Ho], [Wo, Vo]];
        }, d.projection = function(h) {
          return arguments.length ? (s = (r = h) ? h.stream || Qr(h) : Ut, f()) : r;
        }, d.context = function(h) {
          return arguments.length ? (a = (i = h) == null ? new Er() : new lr(h), typeof t != "function" && a.pointRadius(t), f()) : i;
        }, d.pointRadius = function(h) {
          return arguments.length ? (t = typeof h == "function" ? h : (a.pointRadius(+h), +h), d) : t;
        };
        function f() {
          return c = null, d;
        }
        return d.projection(n.geo.albersUsa()).context(null);
      };
      function Qr(t) {
        var r = Al(function(i, s) {
          return t([i * Re, s * Re]);
        });
        return function(i) {
          return Tl(r(i));
        };
      }
      n.geo.transform = function(t) {
        return {
          stream: function(r) {
            var i = new Aa(r);
            for (var s in t) i[s] = t[s];
            return i;
          }
        };
      };
      function Aa(t) {
        this.stream = t;
      }
      Aa.prototype = {
        point: function(t, r) {
          this.stream.point(t, r);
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
      function Ta(t, r) {
        return {
          point: r,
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
      n.geo.projection = Fr, n.geo.projectionMutator = cr;
      function Fr(t) {
        return cr(function() {
          return t;
        })();
      }
      function cr(t) {
        var r, i, s, a = Al(function(K, lt) {
          return K = r(K, lt), [K[0] * c + C, I - K[1] * c];
        }), c = 150, d = 480, f = 250, h = 0, g = 0, y = 0, _ = 0, w = 0, C, I, x = $s, k = Ut, M = null, L = null, T;
        function O(K) {
          return K = s(K[0] * Vt, K[1] * Vt), [K[0] * c + C, I - K[1] * c];
        }
        function tt(K) {
          return K = s.invert((K[0] - C) / c, (I - K[1]) / c), K && [K[0] * Re, K[1] * Re];
        }
        O.stream = function(K) {
          return T && (T.valid = !1), T = Tl(x(i, a(k(K)))), T.valid = !0, T;
        }, O.clipAngle = function(K) {
          return arguments.length ? (x = K == null ? (M = K, $s) : kl((M = +K) * Vt), X()) : M;
        }, O.clipExtent = function(K) {
          return arguments.length ? (L = K, k = K ? jo(K[0][0], K[0][1], K[1][0], K[1][1]) : Ut, X()) : L;
        }, O.scale = function(K) {
          return arguments.length ? (c = +K, Q()) : c;
        }, O.translate = function(K) {
          return arguments.length ? (d = +K[0], f = +K[1], Q()) : [d, f];
        }, O.center = function(K) {
          return arguments.length ? (h = K[0] % 360 * Vt, g = K[1] % 360 * Vt, Q()) : [h * Re, g * Re];
        }, O.rotate = function(K) {
          return arguments.length ? (y = K[0] % 360 * Vt, _ = K[1] % 360 * Vt, w = K.length > 2 ? K[2] % 360 * Vt : 0, Q()) : [y * Re, _ * Re, w * Re];
        }, n.rebind(O, a, "precision");
        function Q() {
          s = Ds(i = Go(y, _, w), r);
          var K = r(h, g);
          return C = d - K[0] * c, I = f + K[1] * c, X();
        }
        function X() {
          return T && (T.valid = !1, T = null), O;
        }
        return function() {
          return r = t.apply(this, arguments), O.invert = r.invert && tt, Q();
        };
      }
      function Tl(t) {
        return Ta(t, function(r, i) {
          t.point(r * Vt, i * Vt);
        });
      }
      function ao(t, r) {
        return [t, r];
      }
      (n.geo.equirectangular = function() {
        return Fr(ao);
      }).raw = ao.invert = ao, n.geo.rotation = function(t) {
        t = Go(t[0] % 360 * Vt, t[1] * Vt, t.length > 2 ? t[2] * Vt : 0);
        function r(i) {
          return i = t(i[0] * Vt, i[1] * Vt), i[0] *= Re, i[1] *= Re, i;
        }
        return r.invert = function(i) {
          return i = t.invert(i[0] * Vt, i[1] * Vt), i[0] *= Re, i[1] *= Re, i;
        }, r;
      };
      function js(t, r) {
        return [t > Wt ? t - Yn : t < -Wt ? t + Yn : t, r];
      }
      js.invert = ao;
      function Go(t, r, i) {
        return t ? r || i ? Ds(Xo(t), Ra(r, i)) : Xo(t) : r || i ? Ra(r, i) : js;
      }
      function Zr(t) {
        return function(r, i) {
          return r += t, [r > Wt ? r - Yn : r < -Wt ? r + Yn : r, i];
        };
      }
      function Xo(t) {
        var r = Zr(t);
        return r.invert = Zr(-t), r;
      }
      function Ra(t, r) {
        var i = Math.cos(t), s = Math.sin(t), a = Math.cos(r), c = Math.sin(r);
        function d(f, h) {
          var g = Math.cos(h), y = Math.cos(f) * g, _ = Math.sin(f) * g, w = Math.sin(h), C = w * i + y * s;
          return [Math.atan2(_ * a - C * c, y * i - w * s), H(C * a + _ * c)];
        }
        return d.invert = function(f, h) {
          var g = Math.cos(h), y = Math.cos(f) * g, _ = Math.sin(f) * g, w = Math.sin(h), C = w * a - _ * c;
          return [Math.atan2(_ * a + w * c, y * i + C * s), H(C * i - y * s)];
        }, d;
      }
      n.geo.circle = function() {
        var t = [0, 0], r, i = 6, s;
        function a() {
          var c = typeof t == "function" ? t.apply(this, arguments) : t, d = Go(-c[0] * Vt, -c[1] * Vt, 0).invert, f = [];
          return s(null, null, 1, {
            point: function(h, g) {
              f.push(h = d(h, g)), h[0] *= Re, h[1] *= Re;
            }
          }), {
            type: "Polygon",
            coordinates: [f]
          };
        }
        return a.origin = function(c) {
          return arguments.length ? (t = c, a) : t;
        }, a.angle = function(c) {
          return arguments.length ? (s = Jo((r = +c) * Vt, i * Vt), a) : r;
        }, a.precision = function(c) {
          return arguments.length ? (s = Jo(r * Vt, (i = +c) * Vt), a) : i;
        }, a.angle(90);
      };
      function Jo(t, r) {
        var i = Math.cos(t), s = Math.sin(t);
        return function(a, c, d, f) {
          var h = d * r;
          a != null ? (a = Rl(i, a), c = Rl(i, c), (d > 0 ? a < c : a > c) && (a += d * Yn)) : (a = t + d * Yn, c = t - 0.5 * h);
          for (var g, y = a; d > 0 ? y > c : y < c; y -= h)
            f.point((g = wr([i, -s * Math.cos(y), -s * Math.sin(y)]))[0], g[1]);
        };
      }
      function Rl(t, r) {
        var i = or(r);
        i[0] -= t, _r(i);
        var s = pt(-i[1]);
        return ((-i[2] < 0 ? -s : s) + 2 * Math.PI - Pt) % (2 * Math.PI);
      }
      n.geo.distance = function(t, r) {
        var i = (r[0] - t[0]) * Vt, s = t[1] * Vt, a = r[1] * Vt, c = Math.sin(i), d = Math.cos(i), f = Math.sin(s), h = Math.cos(s), g = Math.sin(a), y = Math.cos(a), _;
        return Math.atan2(Math.sqrt((_ = y * c) * _ + (_ = h * g - f * y * d) * _), f * g + h * y * d);
      }, n.geo.graticule = function() {
        var t, r, i, s, a, c, d, f, h = 10, g = h, y = 90, _ = 360, w, C, I, x, k = 2.5;
        function M() {
          return {
            type: "MultiLineString",
            coordinates: L()
          };
        }
        function L() {
          return n.range(Math.ceil(s / y) * y, i, y).map(I).concat(n.range(Math.ceil(f / _) * _, d, _).map(x)).concat(n.range(Math.ceil(r / h) * h, t, h).filter(function(T) {
            return D(T % y) > Pt;
          }).map(w)).concat(n.range(Math.ceil(c / g) * g, a, g).filter(function(T) {
            return D(T % _) > Pt;
          }).map(C));
        }
        return M.lines = function() {
          return L().map(function(T) {
            return {
              type: "LineString",
              coordinates: T
            };
          });
        }, M.outline = function() {
          return {
            type: "Polygon",
            coordinates: [I(s).concat(x(d).slice(1), I(i).reverse().slice(1), x(f).reverse().slice(1))]
          };
        }, M.extent = function(T) {
          return arguments.length ? M.majorExtent(T).minorExtent(T) : M.minorExtent();
        }, M.majorExtent = function(T) {
          return arguments.length ? (s = +T[0][0], i = +T[1][0], f = +T[0][1], d = +T[1][1], s > i && (T = s, s = i, i = T), f > d && (T = f, f = d, d = T), M.precision(k)) : [[s, f], [i, d]];
        }, M.minorExtent = function(T) {
          return arguments.length ? (r = +T[0][0], t = +T[1][0], c = +T[0][1], a = +T[1][1], r > t && (T = r, r = t, t = T), c > a && (T = c, c = a, a = T), M.precision(k)) : [[r, c], [t, a]];
        }, M.step = function(T) {
          return arguments.length ? M.majorStep(T).minorStep(T) : M.minorStep();
        }, M.majorStep = function(T) {
          return arguments.length ? (y = +T[0], _ = +T[1], M) : [y, _];
        }, M.minorStep = function(T) {
          return arguments.length ? (h = +T[0], g = +T[1], M) : [h, g];
        }, M.precision = function(T) {
          return arguments.length ? (k = +T, w = Pl(c, a, 90), C = Ol(r, t, k), I = Pl(f, d, 90), x = Ol(s, i, k), M) : k;
        }, M.majorExtent([[-180, -90 + Pt], [180, 90 - Pt]]).minorExtent([[-180, -80 - Pt], [180, 80 + Pt]]);
      };
      function Pl(t, r, i) {
        var s = n.range(t, r - Pt, i).concat(r);
        return function(a) {
          return s.map(function(c) {
            return [a, c];
          });
        };
      }
      function Ol(t, r, i) {
        var s = n.range(t, r - Pt, i).concat(r);
        return function(a) {
          return s.map(function(c) {
            return [c, a];
          });
        };
      }
      function lo(t) {
        return t.source;
      }
      function Pa(t) {
        return t.target;
      }
      n.geo.greatArc = function() {
        var t = lo, r, i = Pa, s;
        function a() {
          return {
            type: "LineString",
            coordinates: [r || t.apply(this, arguments), s || i.apply(this, arguments)]
          };
        }
        return a.distance = function() {
          return n.geo.distance(r || t.apply(this, arguments), s || i.apply(this, arguments));
        }, a.source = function(c) {
          return arguments.length ? (t = c, r = typeof c == "function" ? null : c, a) : t;
        }, a.target = function(c) {
          return arguments.length ? (i = c, s = typeof c == "function" ? null : c, a) : i;
        }, a.precision = function() {
          return arguments.length ? a : 0;
        }, a;
      }, n.geo.interpolate = function(t, r) {
        return Bc(t[0] * Vt, t[1] * Vt, r[0] * Vt, r[1] * Vt);
      };
      function Bc(t, r, i, s) {
        var a = Math.cos(r), c = Math.sin(r), d = Math.cos(s), f = Math.sin(s), h = a * Math.cos(t), g = a * Math.sin(t), y = d * Math.cos(i), _ = d * Math.sin(i), w = 2 * Math.asin(Math.sqrt(Kt(s - r) + a * d * Kt(i - t))), C = 1 / Math.sin(w), I = w ? function(x) {
          var k = Math.sin(x *= w) * C, M = Math.sin(w - x) * C, L = M * h + k * y, T = M * g + k * _, O = M * c + k * f;
          return [Math.atan2(T, L) * Re, Math.atan2(O, Math.sqrt(L * L + T * T)) * Re];
        } : function() {
          return [t * Re, r * Re];
        };
        return I.distance = w, I;
      }
      n.geo.length = function(t) {
        return co = 0, n.geo.stream(t, jn), co;
      };
      var co, jn = {
        sphere: Qt,
        point: Qt,
        lineStart: ti,
        lineEnd: Qt,
        polygonStart: Qt,
        polygonEnd: Qt
      };
      function ti() {
        var t, r, i;
        jn.point = function(a, c) {
          t = a * Vt, r = Math.sin(c *= Vt), i = Math.cos(c), jn.point = s;
        }, jn.lineEnd = function() {
          jn.point = jn.lineEnd = Qt;
        };
        function s(a, c) {
          var d = Math.sin(c *= Vt), f = Math.cos(c), h = D((a *= Vt) - t), g = Math.cos(h);
          co += Math.atan2(Math.sqrt((h = f * Math.sin(h)) * h + (h = i * d - r * f * g) * h), r * d + i * f * g), t = a, r = d, i = f;
        }
      }
      function uo(t, r) {
        function i(s, a) {
          var c = Math.cos(s), d = Math.cos(a), f = t(c * d);
          return [f * d * Math.sin(s), f * Math.sin(a)];
        }
        return i.invert = function(s, a) {
          var c = Math.sqrt(s * s + a * a), d = r(c), f = Math.sin(d), h = Math.cos(d);
          return [Math.atan2(s * f, c * h), Math.asin(c && a * f / c)];
        }, i;
      }
      var Nl = uo(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (n.geo.azimuthalEqualArea = function() {
        return Fr(Nl);
      }).raw = Nl;
      var Oa = uo(function(t) {
        var r = Math.acos(t);
        return r && r / Math.sin(r);
      }, Ut);
      (n.geo.azimuthalEquidistant = function() {
        return Fr(Oa);
      }).raw = Oa;
      function Fi(t, r) {
        var i = Math.cos(t), s = function(f) {
          return Math.tan(Wt / 4 + f / 2);
        }, a = t === r ? Math.sin(t) : Math.log(i / Math.cos(r)) / Math.log(s(r) / s(t)), c = i * Math.pow(s(t), a) / a;
        if (!a) return Qo;
        function d(f, h) {
          c > 0 ? h < -Le + Pt && (h = -Le + Pt) : h > Le - Pt && (h = Le - Pt);
          var g = c / Math.pow(s(h), a);
          return [g * Math.sin(a * f), c - g * Math.cos(a * f)];
        }
        return d.invert = function(f, h) {
          var g = c - h, y = V(a) * Math.sqrt(f * f + g * g);
          return [Math.atan2(f, g) / a, 2 * Math.atan(Math.pow(c / y, 1 / a)) - Le];
        }, d;
      }
      (n.geo.conicConformal = function() {
        return vi(Fi);
      }).raw = Fi;
      function qs(t, r) {
        var i = Math.cos(t), s = t === r ? Math.sin(t) : (i - Math.cos(r)) / (r - t), a = i / s + t;
        if (D(s) < Pt) return ao;
        function c(d, f) {
          var h = a - f;
          return [h * Math.sin(s * d), a - h * Math.cos(s * d)];
        }
        return c.invert = function(d, f) {
          var h = a - f;
          return [Math.atan2(d, h) / s, a - V(s) * Math.sqrt(d * d + h * h)];
        }, c;
      }
      (n.geo.conicEquidistant = function() {
        return vi(qs);
      }).raw = qs;
      var Ei = uo(function(t) {
        return 1 / t;
      }, Math.atan);
      (n.geo.gnomonic = function() {
        return Fr(Ei);
      }).raw = Ei;
      function Qo(t, r) {
        return [t, Math.log(Math.tan(Wt / 4 + r / 2))];
      }
      Qo.invert = function(t, r) {
        return [t, 2 * Math.atan(Math.exp(r)) - Le];
      };
      function Hs(t) {
        var r = Fr(t), i = r.scale, s = r.translate, a = r.clipExtent, c;
        return r.scale = function() {
          var d = i.apply(r, arguments);
          return d === r ? c ? r.clipExtent(null) : r : d;
        }, r.translate = function() {
          var d = s.apply(r, arguments);
          return d === r ? c ? r.clipExtent(null) : r : d;
        }, r.clipExtent = function(d) {
          var f = a.apply(r, arguments);
          if (f === r) {
            if (c = d == null) {
              var h = Wt * i(), g = s();
              a([[g[0] - h, g[1] - h], [g[0] + h, g[1] + h]]);
            }
          } else c && (f = null);
          return f;
        }, r.clipExtent(null);
      }
      (n.geo.mercator = function() {
        return Hs(Qo);
      }).raw = Qo;
      var fo = uo(function() {
        return 1;
      }, Math.asin);
      (n.geo.orthographic = function() {
        return Fr(fo);
      }).raw = fo;
      var Na = uo(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (n.geo.stereographic = function() {
        return Fr(Na);
      }).raw = Na;
      function Ws(t, r) {
        return [Math.log(Math.tan(Wt / 4 + r / 2)), -t];
      }
      Ws.invert = function(t, r) {
        return [-r, 2 * Math.atan(Math.exp(t)) - Le];
      }, (n.geo.transverseMercator = function() {
        var t = Hs(Ws), r = t.center, i = t.rotate;
        return t.center = function(s) {
          return s ? r([-s[1], s[0]]) : (s = r(), [s[1], -s[0]]);
        }, t.rotate = function(s) {
          return s ? i([s[0], s[1], s.length > 2 ? s[2] + 90 : 90]) : (s = i(), [s[0], s[1], s[2] - 90]);
        }, i([0, 0, 90]);
      }).raw = Ws, n.geom = {};
      function ei(t) {
        return t[0];
      }
      function Ui(t) {
        return t[1];
      }
      n.geom.hull = function(t) {
        var r = ei, i = Ui;
        if (arguments.length) return s(t);
        function s(a) {
          if (a.length < 3) return [];
          var c = le(r), d = le(i), f, h = a.length, g = [], y = [];
          for (f = 0; f < h; f++)
            g.push([+c.call(this, a[f], f), +d.call(this, a[f], f), f]);
          for (g.sort(Ks), f = 0; f < h; f++) y.push([g[f][0], -g[f][1]]);
          var _ = Vs(g), w = Vs(y), C = w[0] === _[0], I = w[w.length - 1] === _[_.length - 1], x = [];
          for (f = _.length - 1; f >= 0; --f) x.push(a[g[_[f]][2]]);
          for (f = +C; f < w.length - I; ++f) x.push(a[g[w[f]][2]]);
          return x;
        }
        return s.x = function(a) {
          return arguments.length ? (r = a, s) : r;
        }, s.y = function(a) {
          return arguments.length ? (i = a, s) : i;
        }, s;
      };
      function Vs(t) {
        for (var r = t.length, i = [0, 1], s = 2, a = 2; a < r; a++) {
          for (; s > 1 && ct(t[i[s - 2]], t[i[s - 1]], t[a]) <= 0; ) --s;
          i[s++] = a;
        }
        return i.slice(0, s);
      }
      function Ks(t, r) {
        return t[0] - r[0] || t[1] - r[1];
      }
      n.geom.polygon = function(t) {
        return Ee(t, Ys), t;
      };
      var Ys = n.geom.polygon.prototype = [];
      Ys.area = function() {
        for (var t = -1, r = this.length, i, s = this[r - 1], a = 0; ++t < r; )
          i = s, s = this[t], a += i[1] * s[0] - i[0] * s[1];
        return a * 0.5;
      }, Ys.centroid = function(t) {
        var r = -1, i = this.length, s = 0, a = 0, c, d = this[i - 1], f;
        for (arguments.length || (t = -1 / (6 * this.area())); ++r < i; )
          c = d, d = this[r], f = c[0] * d[1] - d[0] * c[1], s += (c[0] + d[0]) * f, a += (c[1] + d[1]) * f;
        return [s * t, a * t];
      }, Ys.clip = function(t) {
        for (var r, i = Ur(t), s = -1, a = this.length - Ur(this), c, d, f = this[a - 1], h, g, y; ++s < a; ) {
          for (r = t.slice(), t.length = 0, h = this[s], g = r[(d = r.length - i) - 1], c = -1; ++c < d; )
            y = r[c], Zo(y, f, h) ? (Zo(g, f, h) || t.push(ho(g, y, f, h)), t.push(y)) : Zo(g, f, h) && t.push(ho(g, y, f, h)), g = y;
          i && t.push(t[0]), f = h;
        }
        return t;
      };
      function Zo(t, r, i) {
        return (i[0] - r[0]) * (t[1] - r[1]) < (i[1] - r[1]) * (t[0] - r[0]);
      }
      function ho(t, r, i, s) {
        var a = t[0], c = i[0], d = r[0] - a, f = s[0] - c, h = t[1], g = i[1], y = r[1] - h, _ = s[1] - g, w = (f * (h - g) - _ * (a - c)) / (_ * d - f * y);
        return [a + w * d, h + w * y];
      }
      function Ur(t) {
        var r = t[0], i = t[t.length - 1];
        return !(r[0] - i[0] || r[1] - i[1]);
      }
      var qn, Si, po, Ia = [], La, mo, Da = [];
      function Gs() {
        Js(this), this.edge = this.site = this.circle = null;
      }
      function Xs(t) {
        var r = Ia.pop() || new Gs();
        return r.site = t, r;
      }
      function Hn(t) {
        xi(t), po.remove(t), Ia.push(t), Js(t);
      }
      function ur(t) {
        var r = t.circle, i = r.x, s = r.cy, a = {
          x: i,
          y: s
        }, c = t.P, d = t.N, f = [t];
        Hn(t);
        for (var h = c; h.circle && D(i - h.circle.x) < Pt && D(s - h.circle.cy) < Pt; )
          c = h.P, f.unshift(h), Hn(h), h = c;
        f.unshift(h), xi(h);
        for (var g = d; g.circle && D(i - g.circle.x) < Pt && D(s - g.circle.cy) < Pt; )
          d = g.N, f.push(g), Hn(g), g = d;
        f.push(g), xi(g);
        var y = f.length, _;
        for (_ = 1; _ < y; ++_)
          g = f[_], h = f[_ - 1], ii(g.edge, h.site, g.site, a);
        h = f[0], g = f[y - 1], g.edge = zi(h.site, g.site, null, a), $i(h), $i(g);
      }
      function jc(t) {
        for (var r = t.x, i = t.y, s, a, c, d, f = po._; f; )
          if (c = $r(f, i) - r, c > Pt) f = f.L;
          else if (d = r - Fa(f, i), d > Pt) {
            if (!f.R) {
              s = f;
              break;
            }
            f = f.R;
          } else {
            c > -Pt ? (s = f.P, a = f) : d > -Pt ? (s = f, a = f.N) : s = a = f;
            break;
          }
        var h = Xs(t);
        if (po.insert(s, h), !(!s && !a)) {
          if (s === a) {
            xi(s), a = Xs(s.site), po.insert(h, a), h.edge = a.edge = zi(s.site, h.site), $i(s), $i(a);
            return;
          }
          if (!a) {
            h.edge = zi(s.site, h.site);
            return;
          }
          xi(s), xi(a);
          var g = s.site, y = g.x, _ = g.y, w = t.x - y, C = t.y - _, I = a.site, x = I.x - y, k = I.y - _, M = 2 * (w * k - C * x), L = w * w + C * C, T = x * x + k * k, O = {
            x: (k * L - C * T) / M + y,
            y: (w * T - x * L) / M + _
          };
          ii(a.edge, g, I, O), h.edge = zi(g, t, null, O), a.edge = zi(t, I, null, O), $i(s), $i(a);
        }
      }
      function $r(t, r) {
        var i = t.site, s = i.x, a = i.y, c = a - r;
        if (!c) return s;
        var d = t.P;
        if (!d) return -1 / 0;
        i = d.site;
        var f = i.x, h = i.y, g = h - r;
        if (!g) return f;
        var y = f - s, _ = 1 / c - 1 / g, w = y / g;
        return _ ? (-w + Math.sqrt(w * w - 2 * _ * (y * y / (-2 * g) - h + g / 2 + a - c / 2))) / _ + s : (s + f) / 2;
      }
      function Fa(t, r) {
        var i = t.N;
        if (i) return $r(i, r);
        var s = t.site;
        return s.y === r ? s.x : 1 / 0;
      }
      function zr(t) {
        this.site = t, this.edges = [];
      }
      zr.prototype.prepare = function() {
        for (var t = this.edges, r = t.length, i; r--; )
          i = t[r].edge, (!i.b || !i.a) && t.splice(r, 1);
        return t.sort(Ua), t.length;
      };
      function ni(t) {
        for (var r = t[0][0], i = t[1][0], s = t[0][1], a = t[1][1], c, d, f, h, g = Si, y = g.length, _, w, C, I, x, k; y--; )
          if (_ = g[y], !(!_ || !_.prepare()))
            for (C = _.edges, I = C.length, w = 0; w < I; )
              k = C[w].end(), f = k.x, h = k.y, x = C[++w % I].start(), c = x.x, d = x.y, (D(f - c) > Pt || D(h - d) > Pt) && (C.splice(w, 0, new go($a(_.site, k, D(f - r) < Pt && a - h > Pt ? {
                x: r,
                y: D(c - r) < Pt ? d : a
              } : D(h - a) < Pt && i - f > Pt ? {
                x: D(d - a) < Pt ? c : i,
                y: a
              } : D(f - i) < Pt && h - s > Pt ? {
                x: i,
                y: D(c - i) < Pt ? d : s
              } : D(h - s) < Pt && f - r > Pt ? {
                x: D(d - s) < Pt ? c : r,
                y: s
              } : null), _.site, null)), ++I);
      }
      function Ua(t, r) {
        return r.angle - t.angle;
      }
      function qc() {
        Js(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function $i(t) {
        var r = t.P, i = t.N;
        if (!(!r || !i)) {
          var s = r.site, a = t.site, c = i.site;
          if (s !== c) {
            var d = a.x, f = a.y, h = s.x - d, g = s.y - f, y = c.x - d, k = c.y - f, _ = 2 * (h * k - g * y);
            if (!(_ >= -Ro)) {
              var w = h * h + g * g, C = y * y + k * k, I = (k * w - g * C) / _, x = (h * C - y * w) / _, k = x + f, M = Da.pop() || new qc();
              M.arc = t, M.site = a, M.x = I + d, M.y = k + Math.sqrt(I * I + x * x), M.cy = k, t.circle = M;
              for (var L = null, T = mo._; T; )
                if (M.y < T.y || M.y === T.y && M.x <= T.x)
                  if (T.L) T = T.L;
                  else {
                    L = T.P;
                    break;
                  }
                else if (T.R) T = T.R;
                else {
                  L = T;
                  break;
                }
              mo.insert(L, M), L || (La = M);
            }
          }
        }
      }
      function xi(t) {
        var r = t.circle;
        r && (r.P || (La = r.N), mo.remove(r), Da.push(r), Js(r), t.circle = null);
      }
      function Jn(t) {
        for (var r = qn, i = Ca(t[0][0], t[0][1], t[1][0], t[1][1]), s = r.length, a; s--; )
          a = r[s], (!ts(a, t) || !i(a) || D(a.a.x - a.b.x) < Pt && D(a.a.y - a.b.y) < Pt) && (a.a = a.b = null, r.splice(s, 1));
      }
      function ts(t, r) {
        var i = t.b;
        if (i) return !0;
        var s = t.a, a = r[0][0], c = r[1][0], d = r[0][1], f = r[1][1], h = t.l, g = t.r, y = h.x, _ = h.y, w = g.x, C = g.y, I = (y + w) / 2, x = (_ + C) / 2, k, M;
        if (C === _) {
          if (I < a || I >= c) return;
          if (y > w) {
            if (!s) s = {
              x: I,
              y: d
            };
            else if (s.y >= f) return;
            i = {
              x: I,
              y: f
            };
          } else {
            if (!s) s = {
              x: I,
              y: f
            };
            else if (s.y < d) return;
            i = {
              x: I,
              y: d
            };
          }
        } else if (k = (y - w) / (C - _), M = x - k * I, k < -1 || k > 1)
          if (y > w) {
            if (!s) s = {
              x: (d - M) / k,
              y: d
            };
            else if (s.y >= f) return;
            i = {
              x: (f - M) / k,
              y: f
            };
          } else {
            if (!s) s = {
              x: (f - M) / k,
              y: f
            };
            else if (s.y < d) return;
            i = {
              x: (d - M) / k,
              y: d
            };
          }
        else if (_ < C) {
          if (!s) s = {
            x: a,
            y: k * a + M
          };
          else if (s.x >= c) return;
          i = {
            x: c,
            y: k * c + M
          };
        } else {
          if (!s) s = {
            x: c,
            y: k * c + M
          };
          else if (s.x < a) return;
          i = {
            x: a,
            y: k * a + M
          };
        }
        return t.a = s, t.b = i, !0;
      }
      function ri(t, r) {
        this.l = t, this.r = r, this.a = this.b = null;
      }
      function zi(t, r, i, s) {
        var a = new ri(t, r);
        return qn.push(a), i && ii(a, t, r, i), s && ii(a, r, t, s), Si[t.i].edges.push(new go(a, t, r)), Si[r.i].edges.push(new go(a, r, t)), a;
      }
      function $a(t, r, i) {
        var s = new ri(t, null);
        return s.a = r, s.b = i, qn.push(s), s;
      }
      function ii(t, r, i, s) {
        !t.a && !t.b ? (t.a = s, t.l = r, t.r = i) : t.l === i ? t.b = s : t.a = s;
      }
      function go(t, r, i) {
        var s = t.a, a = t.b;
        this.edge = t, this.site = r, this.angle = i ? Math.atan2(i.y - r.y, i.x - r.x) : t.l === r ? Math.atan2(a.x - s.x, s.y - a.y) : Math.atan2(s.x - a.x, a.y - s.y);
      }
      go.prototype = {
        start: function() {
          return this.edge.l === this.site ? this.edge.a : this.edge.b;
        },
        end: function() {
          return this.edge.l === this.site ? this.edge.b : this.edge.a;
        }
      };
      function za() {
        this._ = null;
      }
      function Js(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      za.prototype = {
        insert: function(t, r) {
          var i, s, a;
          if (t) {
            if (r.P = t, r.N = t.N, t.N && (t.N.P = r), t.N = r, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = r;
            } else
              t.R = r;
            i = t;
          } else this._ ? (t = es(this._), r.P = null, r.N = t, t.P = t.L = r, i = t) : (r.P = r.N = null, this._ = r, i = null);
          for (r.L = r.R = null, r.U = i, r.C = !0, t = r; i && i.C; )
            s = i.U, i === s.L ? (a = s.R, a && a.C ? (i.C = a.C = !1, s.C = !0, t = s) : (t === i.R && (bo(this, i), t = i, i = t.U), i.C = !1, s.C = !0, yo(this, s))) : (a = s.L, a && a.C ? (i.C = a.C = !1, s.C = !0, t = s) : (t === i.L && (yo(this, i), t = i, i = t.U), i.C = !1, s.C = !0, bo(this, s))), i = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var r = t.U, i, s = t.L, a = t.R, c, d;
          if (s ? a ? c = es(a) : c = s : c = a, r ? r.L === t ? r.L = c : r.R = c : this._ = c, s && a ? (d = c.C, c.C = t.C, c.L = s, s.U = c, c !== a ? (r = c.U, c.U = t.U, t = c.R, r.L = t, c.R = a, a.U = c) : (c.U = r, r = c, t = c.R)) : (d = t.C, t = c), t && (t.U = r), !d) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === r.L) {
                if (i = r.R, i.C && (i.C = !1, r.C = !0, bo(this, r), i = r.R), i.L && i.L.C || i.R && i.R.C) {
                  (!i.R || !i.R.C) && (i.L.C = !1, i.C = !0, yo(this, i), i = r.R), i.C = r.C, r.C = i.R.C = !1, bo(this, r), t = this._;
                  break;
                }
              } else if (i = r.L, i.C && (i.C = !1, r.C = !0, yo(this, r), i = r.L), i.L && i.L.C || i.R && i.R.C) {
                (!i.L || !i.L.C) && (i.R.C = !1, i.C = !0, bo(this, i), i = r.L), i.C = r.C, r.C = i.L.C = !1, yo(this, r), t = this._;
                break;
              }
              i.C = !0, t = r, r = r.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function bo(t, r) {
        var i = r, s = r.R, a = i.U;
        a ? a.L === i ? a.L = s : a.R = s : t._ = s, s.U = a, i.U = s, i.R = s.L, i.R && (i.R.U = i), s.L = i;
      }
      function yo(t, r) {
        var i = r, s = r.L, a = i.U;
        a ? a.L === i ? a.L = s : a.R = s : t._ = s, s.U = a, i.U = s, i.L = s.R, i.L && (i.L.U = i), s.R = i;
      }
      function es(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function vo(t, r) {
        var i = t.sort(ns).pop(), s, a, c;
        for (qn = [], Si = new Array(t.length), po = new za(), mo = new za(); ; )
          if (c = La, i && (!c || i.y < c.y || i.y === c.y && i.x < c.x))
            (i.x !== s || i.y !== a) && (Si[i.i] = new zr(i), jc(i), s = i.x, a = i.y), i = t.pop();
          else if (c)
            ur(c.arc);
          else
            break;
        r && (Jn(r), ni(r));
        var d = {
          cells: Si,
          edges: qn
        };
        return po = mo = qn = Si = null, d;
      }
      function ns(t, r) {
        return r.y - t.y || r.x - t.x;
      }
      n.geom.voronoi = function(t) {
        var r = ei, i = Ui, s = r, a = i, c = ki;
        if (t) return d(t);
        function d(h) {
          var g = new Array(h.length), y = c[0][0], _ = c[0][1], w = c[1][0], C = c[1][1];
          return vo(f(h), c).cells.forEach(function(I, x) {
            var k = I.edges, M = I.site, L = g[x] = k.length ? k.map(function(T) {
              var O = T.start();
              return [O.x, O.y];
            }) : M.x >= y && M.x <= w && M.y >= _ && M.y <= C ? [[y, C], [w, C], [w, _], [y, _]] : [];
            L.point = h[x];
          }), g;
        }
        function f(h) {
          return h.map(function(g, y) {
            return {
              x: Math.round(s(g, y) / Pt) * Pt,
              y: Math.round(a(g, y) / Pt) * Pt,
              i: y
            };
          });
        }
        return d.links = function(h) {
          return vo(f(h)).edges.filter(function(g) {
            return g.l && g.r;
          }).map(function(g) {
            return {
              source: h[g.l.i],
              target: h[g.r.i]
            };
          });
        }, d.triangles = function(h) {
          var g = [];
          return vo(f(h)).cells.forEach(function(y, _) {
            for (var w = y.site, C = y.edges.sort(Ua), I = -1, x = C.length, k, M = C[x - 1].edge, L = M.l === w ? M.r : M.l; ++I < x; )
              k = L, M = C[I].edge, L = M.l === w ? M.r : M.l, _ < k.i && _ < L.i && Ba(w, k, L) < 0 && g.push([h[_], h[k.i], h[L.i]]);
          }), g;
        }, d.x = function(h) {
          return arguments.length ? (s = le(r = h), d) : r;
        }, d.y = function(h) {
          return arguments.length ? (a = le(i = h), d) : i;
        }, d.clipExtent = function(h) {
          return arguments.length ? (c = h ?? ki, d) : c === ki ? null : c;
        }, d.size = function(h) {
          return arguments.length ? d.clipExtent(h && [[0, 0], h]) : c === ki ? null : c && c[1];
        }, d;
      };
      var ki = [[-1e6, -1e6], [1e6, 1e6]];
      function Ba(t, r, i) {
        return (t.x - i.x) * (r.y - t.y) - (t.x - r.x) * (i.y - t.y);
      }
      n.geom.delaunay = function(t) {
        return n.geom.voronoi().triangles(t);
      }, n.geom.quadtree = function(t, r, i, s, a) {
        var c = ei, d = Ui, f;
        if (f = arguments.length)
          return c = Qs, d = Il, f === 3 && (a = i, s = r, i = r = 0), h(t);
        function h(g) {
          var y, _ = le(c), w = le(d), C, I, x, k, M, L, T, O;
          if (r != null)
            M = r, L = i, T = s, O = a;
          else if (T = O = -(M = L = 1 / 0), C = [], I = [], k = g.length, f) for (x = 0; x < k; ++x)
            y = g[x], y.x < M && (M = y.x), y.y < L && (L = y.y), y.x > T && (T = y.x), y.y > O && (O = y.y), C.push(y.x), I.push(y.y);
          else for (x = 0; x < k; ++x) {
            var tt = +_(y = g[x], x), Q = +w(y, x);
            tt < M && (M = tt), Q < L && (L = Q), tt > T && (T = tt), Q > O && (O = Q), C.push(tt), I.push(Q);
          }
          var X = T - M, K = O - L;
          X > K ? O = L + X : T = M + K;
          function lt(wt, xt, it, ht, _t, ot, yt, Lt) {
            if (!(isNaN(it) || isNaN(ht)))
              if (wt.leaf) {
                var Ht = wt.x, Jt = wt.y;
                if (Ht != null)
                  if (D(Ht - it) + D(Jt - ht) < 0.01)
                    mt(wt, xt, it, ht, _t, ot, yt, Lt);
                  else {
                    var me = wt.point;
                    wt.x = wt.y = wt.point = null, mt(wt, me, Ht, Jt, _t, ot, yt, Lt), mt(wt, xt, it, ht, _t, ot, yt, Lt);
                  }
                else
                  wt.x = it, wt.y = ht, wt.point = xt;
              } else
                mt(wt, xt, it, ht, _t, ot, yt, Lt);
          }
          function mt(wt, xt, it, ht, _t, ot, yt, Lt) {
            var Ht = (_t + yt) * 0.5, Jt = (ot + Lt) * 0.5, me = it >= Ht, xe = ht >= Jt, Wn = xe << 1 | me;
            wt.leaf = !1, wt = wt.nodes[Wn] || (wt.nodes[Wn] = Ll()), me ? _t = Ht : yt = Ht, xe ? ot = Jt : Lt = Jt, lt(wt, xt, it, ht, _t, ot, yt, Lt);
          }
          var Tt = Ll();
          if (Tt.add = function(wt) {
            lt(Tt, wt, +_(wt, ++x), +w(wt, x), M, L, T, O);
          }, Tt.visit = function(wt) {
            Bi(wt, Tt, M, L, T, O);
          }, Tt.find = function(wt) {
            return Dl(Tt, wt[0], wt[1], M, L, T, O);
          }, x = -1, r == null) {
            for (; ++x < k; )
              lt(Tt, g[x], C[x], I[x], M, L, T, O);
            --x;
          } else g.forEach(Tt.add);
          return C = I = g = y = null, Tt;
        }
        return h.x = function(g) {
          return arguments.length ? (c = g, h) : c;
        }, h.y = function(g) {
          return arguments.length ? (d = g, h) : d;
        }, h.extent = function(g) {
          return arguments.length ? (g == null ? r = i = s = a = null : (r = +g[0][0], i = +g[0][1], s = +g[1][0], a = +g[1][1]), h) : r == null ? null : [[r, i], [s, a]];
        }, h.size = function(g) {
          return arguments.length ? (g == null ? r = i = s = a = null : (r = i = 0, s = +g[0], a = +g[1]), h) : r == null ? null : [s - r, a - i];
        }, h;
      };
      function Qs(t) {
        return t.x;
      }
      function Il(t) {
        return t.y;
      }
      function Ll() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function Bi(t, r, i, s, a, c) {
        if (!t(r, i, s, a, c)) {
          var d = (i + a) * 0.5, f = (s + c) * 0.5, h = r.nodes;
          h[0] && Bi(t, h[0], i, s, d, f), h[1] && Bi(t, h[1], d, s, a, f), h[2] && Bi(t, h[2], i, f, d, c), h[3] && Bi(t, h[3], d, f, a, c);
        }
      }
      function Dl(t, r, i, s, a, c, d) {
        var f = 1 / 0, h;
        return (function g(y, _, w, C, I) {
          if (!(_ > c || w > d || C < s || I < a)) {
            if (x = y.point) {
              var x, k = r - y.x, M = i - y.y, L = k * k + M * M;
              if (L < f) {
                var T = Math.sqrt(f = L);
                s = r - T, a = i - T, c = r + T, d = i + T, h = x;
              }
            }
            for (var O = y.nodes, tt = (_ + C) * 0.5, Q = (w + I) * 0.5, X = r >= tt, K = i >= Q, lt = K << 1 | X, mt = lt + 4; lt < mt; ++lt)
              if (y = O[lt & 3]) switch (lt & 3) {
                case 0:
                  g(y, _, w, tt, Q);
                  break;
                case 1:
                  g(y, tt, w, C, Q);
                  break;
                case 2:
                  g(y, _, Q, tt, I);
                  break;
                case 3:
                  g(y, tt, Q, C, I);
                  break;
              }
          }
        })(t, s, a, c, d), h;
      }
      n.interpolateRgb = Zs;
      function Zs(t, r) {
        t = n.rgb(t), r = n.rgb(r);
        var i = t.r, s = t.g, a = t.b, c = r.r - i, d = r.g - s, f = r.b - a;
        return function(h) {
          return "#" + Ar(Math.round(i + c * h)) + Ar(Math.round(s + d * h)) + Ar(Math.round(a + f * h));
        };
      }
      n.interpolateObject = Fl;
      function Fl(t, r) {
        var i = {}, s = {}, a;
        for (a in t)
          a in r ? i[a] = ln(t[a], r[a]) : s[a] = t[a];
        for (a in r)
          a in t || (s[a] = r[a]);
        return function(c) {
          for (a in i) s[a] = i[a](c);
          return s;
        };
      }
      n.interpolateNumber = Sr;
      function Sr(t, r) {
        return t = +t, r = +r, function(i) {
          return t * (1 - i) + r * i;
        };
      }
      n.interpolateString = ja;
      function ja(t, r) {
        var i = Ot.lastIndex = oe.lastIndex = 0, s, a, c, d = -1, f = [], h = [];
        for (t = t + "", r = r + ""; (s = Ot.exec(t)) && (a = oe.exec(r)); )
          (c = a.index) > i && (c = r.slice(i, c), f[d] ? f[d] += c : f[++d] = c), (s = s[0]) === (a = a[0]) ? f[d] ? f[d] += a : f[++d] = a : (f[++d] = null, h.push({
            i: d,
            x: Sr(s, a)
          })), i = oe.lastIndex;
        return i < r.length && (c = r.slice(i), f[d] ? f[d] += c : f[++d] = c), f.length < 2 ? h[0] ? (r = h[0].x, function(g) {
          return r(g) + "";
        }) : function() {
          return r;
        } : (r = h.length, function(g) {
          for (var y = 0, _; y < r; ++y) f[(_ = h[y]).i] = _.x(g);
          return f.join("");
        });
      }
      var Ot = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, oe = new RegExp(Ot.source, "g");
      n.interpolate = ln;
      function ln(t, r) {
        for (var i = n.interpolators.length, s; --i >= 0 && !(s = n.interpolators[i](t, r)); ) ;
        return s;
      }
      n.interpolators = [function(t, r) {
        var i = typeof r;
        return (i === "string" ? Rr.has(r.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(r) ? Zs : ja : r instanceof ue ? Zs : Array.isArray(r) ? oi : i === "object" && isNaN(r) ? Fl : Sr)(t, r);
      }], n.interpolateArray = oi;
      function oi(t, r) {
        var i = [], s = [], a = t.length, c = r.length, d = Math.min(t.length, r.length), f;
        for (f = 0; f < d; ++f) i.push(ln(t[f], r[f]));
        for (; f < a; ++f) s[f] = t[f];
        for (; f < c; ++f) s[f] = r[f];
        return function(h) {
          for (f = 0; f < d; ++f) s[f] = i[f](h);
          return s;
        };
      }
      var _o = function() {
        return Ut;
      }, mn = n.map({
        linear: _o,
        poly: Ha,
        quad: function() {
          return os;
        },
        cubic: function() {
          return qa;
        },
        sin: function() {
          return Wc;
        },
        exp: function() {
          return Vc;
        },
        circle: function() {
          return Dm;
        },
        elastic: Fm,
        back: Um,
        bounce: function() {
          return $m;
        }
      }), gn = n.map({
        in: Ut,
        out: Ci,
        "in-out": is,
        "out-in": function(t) {
          return is(Ci(t));
        }
      });
      n.ease = function(t) {
        var r = t.indexOf("-"), i = r >= 0 ? t.slice(0, r) : t, s = r >= 0 ? t.slice(r + 1) : "in";
        return i = mn.get(i) || _o, s = gn.get(s) || Ut, rs(s(i.apply(null, o.call(arguments, 1))));
      };
      function rs(t) {
        return function(r) {
          return r <= 0 ? 0 : r >= 1 ? 1 : t(r);
        };
      }
      function Ci(t) {
        return function(r) {
          return 1 - t(1 - r);
        };
      }
      function is(t) {
        return function(r) {
          return 0.5 * (r < 0.5 ? t(2 * r) : 2 - t(2 - 2 * r));
        };
      }
      function os(t) {
        return t * t;
      }
      function qa(t) {
        return t * t * t;
      }
      function Hc(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var r = t * t, i = r * t;
        return 4 * (t < 0.5 ? i : 3 * (t - r) + i - 0.75);
      }
      function Ha(t) {
        return function(r) {
          return Math.pow(r, t);
        };
      }
      function Wc(t) {
        return 1 - Math.cos(t * Le);
      }
      function Vc(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function Dm(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function Fm(t, r) {
        var i;
        return arguments.length < 2 && (r = 0.45), arguments.length ? i = r / Yn * Math.asin(1 / t) : (t = 1, i = r / 4), function(s) {
          return 1 + t * Math.pow(2, -10 * s) * Math.sin((s - i) * Yn / r);
        };
      }
      function Um(t) {
        return t || (t = 1.70158), function(r) {
          return r * r * ((t + 1) * r - t);
        };
      }
      function $m(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      n.interpolateHcl = zm;
      function zm(t, r) {
        t = n.hcl(t), r = n.hcl(r);
        var i = t.h, s = t.c, a = t.l, c = r.h - i, d = r.c - s, f = r.l - a;
        return isNaN(d) && (d = 0, s = isNaN(s) ? r.c : s), isNaN(c) ? (c = 0, i = isNaN(i) ? r.h : i) : c > 180 ? c -= 360 : c < -180 && (c += 360), function(h) {
          return dn(i + c * h, s + d * h, a + f * h) + "";
        };
      }
      n.interpolateHsl = Bm;
      function Bm(t, r) {
        t = n.hsl(t), r = n.hsl(r);
        var i = t.h, s = t.s, a = t.l, c = r.h - i, d = r.s - s, f = r.l - a;
        return isNaN(d) && (d = 0, s = isNaN(s) ? r.s : s), isNaN(c) ? (c = 0, i = isNaN(i) ? r.h : i) : c > 180 ? c -= 360 : c < -180 && (c += 360), function(h) {
          return wn(i + c * h, s + d * h, a + f * h) + "";
        };
      }
      n.interpolateLab = jm;
      function jm(t, r) {
        t = n.lab(t), r = n.lab(r);
        var i = t.l, s = t.a, a = t.b, c = r.l - i, d = r.a - s, f = r.b - a;
        return function(h) {
          return tn(i + c * h, s + d * h, a + f * h) + "";
        };
      }
      n.interpolateRound = Cf;
      function Cf(t, r) {
        return r -= t, function(i) {
          return Math.round(t + r * i);
        };
      }
      n.transform = function(t) {
        var r = u.createElementNS(n.ns.prefix.svg, "g");
        return (n.transform = function(i) {
          if (i != null) {
            r.setAttribute("transform", i);
            var s = r.transform.baseVal.consolidate();
          }
          return new Mf(s ? s.matrix : Hm);
        })(t);
      };
      function Mf(t) {
        var r = [t.a, t.b], i = [t.c, t.d], s = Tf(r), a = Af(r, i), c = Tf(qm(i, r, -a)) || 0;
        r[0] * i[1] < i[0] * r[1] && (r[0] *= -1, r[1] *= -1, s *= -1, a *= -1), this.rotate = (s ? Math.atan2(r[1], r[0]) : Math.atan2(-i[0], i[1])) * Re, this.translate = [t.e, t.f], this.scale = [s, c], this.skew = c ? Math.atan2(a, c) * Re : 0;
      }
      Mf.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function Af(t, r) {
        return t[0] * r[0] + t[1] * r[1];
      }
      function Tf(t) {
        var r = Math.sqrt(Af(t, t));
        return r && (t[0] /= r, t[1] /= r), r;
      }
      function qm(t, r, i) {
        return t[0] += i * r[0], t[1] += i * r[1], t;
      }
      var Hm = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      n.interpolateTransform = Rf;
      function ta(t) {
        return t.length ? t.pop() + "," : "";
      }
      function Wm(t, r, i, s) {
        if (t[0] !== r[0] || t[1] !== r[1]) {
          var a = i.push("translate(", null, ",", null, ")");
          s.push({
            i: a - 4,
            x: Sr(t[0], r[0])
          }, {
            i: a - 2,
            x: Sr(t[1], r[1])
          });
        } else (r[0] || r[1]) && i.push("translate(" + r + ")");
      }
      function Vm(t, r, i, s) {
        t !== r ? (t - r > 180 ? r += 360 : r - t > 180 && (t += 360), s.push({
          i: i.push(ta(i) + "rotate(", null, ")") - 2,
          x: Sr(t, r)
        })) : r && i.push(ta(i) + "rotate(" + r + ")");
      }
      function Km(t, r, i, s) {
        t !== r ? s.push({
          i: i.push(ta(i) + "skewX(", null, ")") - 2,
          x: Sr(t, r)
        }) : r && i.push(ta(i) + "skewX(" + r + ")");
      }
      function Ym(t, r, i, s) {
        if (t[0] !== r[0] || t[1] !== r[1]) {
          var a = i.push(ta(i) + "scale(", null, ",", null, ")");
          s.push({
            i: a - 4,
            x: Sr(t[0], r[0])
          }, {
            i: a - 2,
            x: Sr(t[1], r[1])
          });
        } else (r[0] !== 1 || r[1] !== 1) && i.push(ta(i) + "scale(" + r + ")");
      }
      function Rf(t, r) {
        var i = [], s = [];
        return t = n.transform(t), r = n.transform(r), Wm(t.translate, r.translate, i, s), Vm(t.rotate, r.rotate, i, s), Km(t.skew, r.skew, i, s), Ym(t.scale, r.scale, i, s), t = r = null, function(a) {
          for (var c = -1, d = s.length, f; ++c < d; ) i[(f = s[c]).i] = f.x(a);
          return i.join("");
        };
      }
      function Gm(t, r) {
        return r = (r -= t = +t) || 1 / r, function(i) {
          return (i - t) / r;
        };
      }
      function Xm(t, r) {
        return r = (r -= t = +t) || 1 / r, function(i) {
          return Math.max(0, Math.min(1, (i - t) / r));
        };
      }
      n.layout = {}, n.layout.bundle = function() {
        return function(t) {
          for (var r = [], i = -1, s = t.length; ++i < s; ) r.push(Jm(t[i]));
          return r;
        };
      };
      function Jm(t) {
        for (var r = t.source, i = t.target, s = Qm(r, i), a = [r]; r !== s; )
          r = r.parent, a.push(r);
        for (var c = a.length; i !== s; )
          a.splice(c, 0, i), i = i.parent;
        return a;
      }
      function Pf(t) {
        for (var r = [], i = t.parent; i != null; )
          r.push(t), t = i, i = i.parent;
        return r.push(t), r;
      }
      function Qm(t, r) {
        if (t === r) return t;
        for (var i = Pf(t), s = Pf(r), a = i.pop(), c = s.pop(), d = null; a === c; )
          d = a, a = i.pop(), c = s.pop();
        return d;
      }
      n.layout.chord = function() {
        var t = {}, r, i, s, a, c = 0, d, f, h;
        function g() {
          var _ = {}, w = [], C = n.range(a), I = [], x, k, M, L, T;
          for (r = [], i = [], x = 0, L = -1; ++L < a; ) {
            for (k = 0, T = -1; ++T < a; )
              k += s[L][T];
            w.push(k), I.push(n.range(a)), x += k;
          }
          for (d && C.sort(function(Tt, wt) {
            return d(w[Tt], w[wt]);
          }), f && I.forEach(function(Tt, wt) {
            Tt.sort(function(xt, it) {
              return f(s[wt][xt], s[wt][it]);
            });
          }), x = (Yn - c * a) / x, k = 0, L = -1; ++L < a; ) {
            for (M = k, T = -1; ++T < a; ) {
              var O = C[L], tt = I[O][T], Q = s[O][tt], X = k, K = k += Q * x;
              _[O + "-" + tt] = {
                index: O,
                subindex: tt,
                startAngle: X,
                endAngle: K,
                value: Q
              };
            }
            i[O] = {
              index: O,
              startAngle: M,
              endAngle: k,
              value: w[O]
            }, k += c;
          }
          for (L = -1; ++L < a; )
            for (T = L - 1; ++T < a; ) {
              var lt = _[L + "-" + T], mt = _[T + "-" + L];
              (lt.value || mt.value) && r.push(lt.value < mt.value ? {
                source: mt,
                target: lt
              } : {
                source: lt,
                target: mt
              });
            }
          h && y();
        }
        function y() {
          r.sort(function(_, w) {
            return h((_.source.value + _.target.value) / 2, (w.source.value + w.target.value) / 2);
          });
        }
        return t.matrix = function(_) {
          return arguments.length ? (a = (s = _) && s.length, r = i = null, t) : s;
        }, t.padding = function(_) {
          return arguments.length ? (c = _, r = i = null, t) : c;
        }, t.sortGroups = function(_) {
          return arguments.length ? (d = _, r = i = null, t) : d;
        }, t.sortSubgroups = function(_) {
          return arguments.length ? (f = _, r = null, t) : f;
        }, t.sortChords = function(_) {
          return arguments.length ? (h = _, r && y(), t) : h;
        }, t.chords = function() {
          return r || g(), r;
        }, t.groups = function() {
          return i || g(), i;
        }, t;
      }, n.layout.force = function() {
        var t = {}, r = n.dispatch("start", "tick", "end"), i, s = [1, 1], a, c, d = 0.9, f = rg, h = ig, g = -30, y = og, _ = 0.1, w = 0.64, C = [], I = [], x, k, M;
        function L(O) {
          return function(tt, Q, X, K) {
            if (tt.point !== O) {
              var lt = tt.cx - O.x, mt = tt.cy - O.y, Tt = K - Q, wt = lt * lt + mt * mt;
              if (Tt * Tt / w < wt) {
                if (wt < y) {
                  var xt = tt.charge / wt;
                  O.px -= lt * xt, O.py -= mt * xt;
                }
                return !0;
              }
              if (tt.point && wt && wt < y) {
                var xt = tt.pointCharge / wt;
                O.px -= lt * xt, O.py -= mt * xt;
              }
            }
            return !tt.charge;
          };
        }
        t.tick = function() {
          if ((c *= 0.99) < 5e-3)
            return i = null, r.end({
              type: "end",
              alpha: c = 0
            }), !0;
          var O = C.length, tt = I.length, Q, X, K, lt, mt, Tt, wt, xt, it;
          for (X = 0; X < tt; ++X)
            K = I[X], lt = K.source, mt = K.target, xt = mt.x - lt.x, it = mt.y - lt.y, (Tt = xt * xt + it * it) && (Tt = c * k[X] * ((Tt = Math.sqrt(Tt)) - x[X]) / Tt, xt *= Tt, it *= Tt, mt.x -= xt * (wt = lt.weight + mt.weight ? lt.weight / (lt.weight + mt.weight) : 0.5), mt.y -= it * wt, lt.x += xt * (wt = 1 - wt), lt.y += it * wt);
          if ((wt = c * _) && (xt = s[0] / 2, it = s[1] / 2, X = -1, wt))
            for (; ++X < O; )
              K = C[X], K.x += (xt - K.x) * wt, K.y += (it - K.y) * wt;
          if (g)
            for (Of(Q = n.geom.quadtree(C), c, M), X = -1; ++X < O; )
              (K = C[X]).fixed || Q.visit(L(K));
          for (X = -1; ++X < O; )
            K = C[X], K.fixed ? (K.x = K.px, K.y = K.py) : (K.x -= (K.px - (K.px = K.x)) * d, K.y -= (K.py - (K.py = K.y)) * d);
          r.tick({
            type: "tick",
            alpha: c
          });
        }, t.nodes = function(O) {
          return arguments.length ? (C = O, t) : C;
        }, t.links = function(O) {
          return arguments.length ? (I = O, t) : I;
        }, t.size = function(O) {
          return arguments.length ? (s = O, t) : s;
        }, t.linkDistance = function(O) {
          return arguments.length ? (f = typeof O == "function" ? O : +O, t) : f;
        }, t.distance = t.linkDistance, t.linkStrength = function(O) {
          return arguments.length ? (h = typeof O == "function" ? O : +O, t) : h;
        }, t.friction = function(O) {
          return arguments.length ? (d = +O, t) : d;
        }, t.charge = function(O) {
          return arguments.length ? (g = typeof O == "function" ? O : +O, t) : g;
        }, t.chargeDistance = function(O) {
          return arguments.length ? (y = O * O, t) : Math.sqrt(y);
        }, t.gravity = function(O) {
          return arguments.length ? (_ = +O, t) : _;
        }, t.theta = function(O) {
          return arguments.length ? (w = O * O, t) : Math.sqrt(w);
        }, t.alpha = function(O) {
          return arguments.length ? (O = +O, c ? O > 0 ? c = O : (i.c = null, i.t = NaN, i = null, r.end({
            type: "end",
            alpha: c = 0
          })) : O > 0 && (r.start({
            type: "start",
            alpha: c = O
          }), i = ks(t.tick)), t) : c;
        }, t.start = function() {
          var O, tt = C.length, Q = I.length, X = s[0], K = s[1], lt, mt;
          for (O = 0; O < tt; ++O)
            (mt = C[O]).index = O, mt.weight = 0;
          for (O = 0; O < Q; ++O)
            mt = I[O], typeof mt.source == "number" && (mt.source = C[mt.source]), typeof mt.target == "number" && (mt.target = C[mt.target]), ++mt.source.weight, ++mt.target.weight;
          for (O = 0; O < tt; ++O)
            mt = C[O], isNaN(mt.x) && (mt.x = Tt("x", X)), isNaN(mt.y) && (mt.y = Tt("y", K)), isNaN(mt.px) && (mt.px = mt.x), isNaN(mt.py) && (mt.py = mt.y);
          if (x = [], typeof f == "function") for (O = 0; O < Q; ++O) x[O] = +f.call(this, I[O], O);
          else for (O = 0; O < Q; ++O) x[O] = f;
          if (k = [], typeof h == "function") for (O = 0; O < Q; ++O) k[O] = +h.call(this, I[O], O);
          else for (O = 0; O < Q; ++O) k[O] = h;
          if (M = [], typeof g == "function") for (O = 0; O < tt; ++O) M[O] = +g.call(this, C[O], O);
          else for (O = 0; O < tt; ++O) M[O] = g;
          function Tt(wt, xt) {
            if (!lt) {
              for (lt = new Array(tt), _t = 0; _t < tt; ++_t)
                lt[_t] = [];
              for (_t = 0; _t < Q; ++_t) {
                var it = I[_t];
                lt[it.source.index].push(it.target), lt[it.target.index].push(it.source);
              }
            }
            for (var ht = lt[O], _t = -1, ot = ht.length, yt; ++_t < ot; ) if (!isNaN(yt = ht[_t][wt])) return yt;
            return Math.random() * xt;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (a || (a = n.behavior.drag().origin(Ut).on("dragstart.force", Zm).on("drag.force", T).on("dragend.force", tg)), !arguments.length) return a;
          this.on("mouseover.force", eg).on("mouseout.force", ng).call(a);
        };
        function T(O) {
          O.px = n.event.x, O.py = n.event.y, t.resume();
        }
        return n.rebind(t, r, "on");
      };
      function Zm(t) {
        t.fixed |= 2;
      }
      function tg(t) {
        t.fixed &= -7;
      }
      function eg(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function ng(t) {
        t.fixed &= -5;
      }
      function Of(t, r, i) {
        var s = 0, a = 0;
        if (t.charge = 0, !t.leaf)
          for (var c = t.nodes, d = c.length, f = -1, h; ++f < d; )
            h = c[f], h != null && (Of(h, r, i), t.charge += h.charge, s += h.charge * h.cx, a += h.charge * h.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var g = r * i[t.point.index];
          t.charge += t.pointCharge = g, s += g * t.point.x, a += g * t.point.y;
        }
        t.cx = s / t.charge, t.cy = a / t.charge;
      }
      var rg = 20, ig = 1, og = 1 / 0;
      n.layout.hierarchy = function() {
        var t = lg, r = sg, i = ag;
        function s(a) {
          var c = [a], d = [], f;
          for (a.depth = 0; (f = c.pop()) != null; )
            if (d.push(f), (g = r.call(s, f, f.depth)) && (h = g.length)) {
              for (var h, g, y; --h >= 0; )
                c.push(y = g[h]), y.parent = f, y.depth = f.depth + 1;
              i && (f.value = 0), f.children = g;
            } else
              i && (f.value = +i.call(s, f, f.depth) || 0), delete f.children;
          return Mi(a, function(_) {
            var w, C;
            t && (w = _.children) && w.sort(t), i && (C = _.parent) && (C.value += _.value);
          }), d;
        }
        return s.sort = function(a) {
          return arguments.length ? (t = a, s) : t;
        }, s.children = function(a) {
          return arguments.length ? (r = a, s) : r;
        }, s.value = function(a) {
          return arguments.length ? (i = a, s) : i;
        }, s.revalue = function(a) {
          return i && (Va(a, function(c) {
            c.children && (c.value = 0);
          }), Mi(a, function(c) {
            var d;
            c.children || (c.value = +i.call(s, c, c.depth) || 0), (d = c.parent) && (d.value += c.value);
          })), a;
        }, s;
      };
      function Wa(t, r) {
        return n.rebind(t, r, "sort", "children", "value"), t.nodes = t, t.links = cg, t;
      }
      function Va(t, r) {
        for (var i = [t]; (t = i.pop()) != null; )
          if (r(t), (a = t.children) && (s = a.length))
            for (var s, a; --s >= 0; ) i.push(a[s]);
      }
      function Mi(t, r) {
        for (var i = [t], s = []; (t = i.pop()) != null; )
          if (s.push(t), (d = t.children) && (c = d.length))
            for (var a = -1, c, d; ++a < c; ) i.push(d[a]);
        for (; (t = s.pop()) != null; )
          r(t);
      }
      function sg(t) {
        return t.children;
      }
      function ag(t) {
        return t.value;
      }
      function lg(t, r) {
        return r.value - t.value;
      }
      function cg(t) {
        return n.merge(t.map(function(r) {
          return (r.children || []).map(function(i) {
            return {
              source: r,
              target: i
            };
          });
        }));
      }
      n.layout.partition = function() {
        var t = n.layout.hierarchy(), r = [1, 1];
        function i(c, d, f, h) {
          var g = c.children;
          if (c.x = d, c.y = c.depth * h, c.dx = f, c.dy = h, g && (_ = g.length)) {
            var y = -1, _, w, C;
            for (f = c.value ? f / c.value : 0; ++y < _; )
              i(w = g[y], d, C = w.value * f, h), d += C;
          }
        }
        function s(c) {
          var d = c.children, f = 0;
          if (d && (g = d.length))
            for (var h = -1, g; ++h < g; ) f = Math.max(f, s(d[h]));
          return 1 + f;
        }
        function a(c, d) {
          var f = t.call(this, c, d);
          return i(f[0], 0, r[0], r[1] / s(f[0])), f;
        }
        return a.size = function(c) {
          return arguments.length ? (r = c, a) : r;
        }, Wa(a, t);
      }, n.layout.pie = function() {
        var t = Number, r = Nf, i = 0, s = Yn, a = 0;
        function c(d) {
          var f = d.length, h = d.map(function(L, T) {
            return +t.call(c, L, T);
          }), g = +(typeof i == "function" ? i.apply(this, arguments) : i), y = (typeof s == "function" ? s.apply(this, arguments) : s) - g, _ = Math.min(Math.abs(y) / f, +(typeof a == "function" ? a.apply(this, arguments) : a)), w = _ * (y < 0 ? -1 : 1), C = n.sum(h), I = C ? (y - f * w) / C : 0, x = n.range(f), k = [], M;
          return r != null && x.sort(r === Nf ? function(L, T) {
            return h[T] - h[L];
          } : function(L, T) {
            return r(d[L], d[T]);
          }), x.forEach(function(L) {
            k[L] = {
              data: d[L],
              value: M = h[L],
              startAngle: g,
              endAngle: g += M * I + w,
              padAngle: _
            };
          }), k;
        }
        return c.value = function(d) {
          return arguments.length ? (t = d, c) : t;
        }, c.sort = function(d) {
          return arguments.length ? (r = d, c) : r;
        }, c.startAngle = function(d) {
          return arguments.length ? (i = d, c) : i;
        }, c.endAngle = function(d) {
          return arguments.length ? (s = d, c) : s;
        }, c.padAngle = function(d) {
          return arguments.length ? (a = d, c) : a;
        }, c;
      };
      var Nf = {};
      n.layout.stack = function() {
        var t = Ut, r = Kc, i = Yc, s = dg, a = ug, c = fg;
        function d(f, h) {
          if (!(I = f.length)) return f;
          var g = f.map(function(L, T) {
            return t.call(d, L, T);
          }), y = g.map(function(L) {
            return L.map(function(T, O) {
              return [a.call(d, T, O), c.call(d, T, O)];
            });
          }), _ = r.call(d, y, h);
          g = n.permute(g, _), y = n.permute(y, _);
          var w = i.call(d, y, h), C = g[0].length, I, x, k, M;
          for (k = 0; k < C; ++k)
            for (s.call(d, g[0][k], M = w[k], y[0][k][1]), x = 1; x < I; ++x)
              s.call(d, g[x][k], M += y[x - 1][k][1], y[x][k][1]);
          return f;
        }
        return d.values = function(f) {
          return arguments.length ? (t = f, d) : t;
        }, d.order = function(f) {
          return arguments.length ? (r = typeof f == "function" ? f : hg.get(f) || Kc, d) : r;
        }, d.offset = function(f) {
          return arguments.length ? (i = typeof f == "function" ? f : pg.get(f) || Yc, d) : i;
        }, d.x = function(f) {
          return arguments.length ? (a = f, d) : a;
        }, d.y = function(f) {
          return arguments.length ? (c = f, d) : c;
        }, d.out = function(f) {
          return arguments.length ? (s = f, d) : s;
        }, d;
      };
      function ug(t) {
        return t.x;
      }
      function fg(t) {
        return t.y;
      }
      function dg(t, r, i) {
        t.y0 = r, t.y = i;
      }
      var hg = n.map({
        "inside-out": function(t) {
          var r = t.length, i, s, a = t.map(mg), c = t.map(gg), d = n.range(r).sort(function(_, w) {
            return a[_] - a[w];
          }), f = 0, h = 0, g = [], y = [];
          for (i = 0; i < r; ++i)
            s = d[i], f < h ? (f += c[s], g.push(s)) : (h += c[s], y.push(s));
          return y.reverse().concat(g);
        },
        reverse: function(t) {
          return n.range(t.length).reverse();
        },
        default: Kc
      }), pg = n.map({
        silhouette: function(t) {
          var r = t.length, i = t[0].length, s = [], a = 0, c, d, f, h = [];
          for (d = 0; d < i; ++d) {
            for (c = 0, f = 0; c < r; c++) f += t[c][d][1];
            f > a && (a = f), s.push(f);
          }
          for (d = 0; d < i; ++d)
            h[d] = (a - s[d]) / 2;
          return h;
        },
        wiggle: function(t) {
          var r = t.length, i = t[0], s = i.length, a, c, d, f, h, g, y, _, w, C = [];
          for (C[0] = _ = w = 0, c = 1; c < s; ++c) {
            for (a = 0, f = 0; a < r; ++a) f += t[a][c][1];
            for (a = 0, h = 0, y = i[c][0] - i[c - 1][0]; a < r; ++a) {
              for (d = 0, g = (t[a][c][1] - t[a][c - 1][1]) / (2 * y); d < a; ++d)
                g += (t[d][c][1] - t[d][c - 1][1]) / y;
              h += g * t[a][c][1];
            }
            C[c] = _ -= f ? h / f * y : 0, _ < w && (w = _);
          }
          for (c = 0; c < s; ++c) C[c] -= w;
          return C;
        },
        expand: function(t) {
          var r = t.length, i = t[0].length, s = 1 / r, a, c, d, f = [];
          for (c = 0; c < i; ++c) {
            for (a = 0, d = 0; a < r; a++) d += t[a][c][1];
            if (d) for (a = 0; a < r; a++) t[a][c][1] /= d;
            else for (a = 0; a < r; a++) t[a][c][1] = s;
          }
          for (c = 0; c < i; ++c) f[c] = 0;
          return f;
        },
        zero: Yc
      });
      function Kc(t) {
        return n.range(t.length);
      }
      function Yc(t) {
        for (var r = -1, i = t[0].length, s = []; ++r < i; ) s[r] = 0;
        return s;
      }
      function mg(t) {
        for (var r = 1, i = 0, s = t[0][1], a, c = t.length; r < c; ++r)
          (a = t[r][1]) > s && (i = r, s = a);
        return i;
      }
      function gg(t) {
        return t.reduce(bg, 0);
      }
      function bg(t, r) {
        return t + r[1];
      }
      n.layout.histogram = function() {
        var t = !0, r = Number, i = vg, s = yg;
        function a(c, w) {
          for (var f = [], h = c.map(r, this), g = i.call(this, h, w), y = s.call(this, g, h, w), _, w = -1, C = h.length, I = y.length - 1, x = t ? 1 : 1 / C, k; ++w < I; )
            _ = f[w] = [], _.dx = y[w + 1] - (_.x = y[w]), _.y = 0;
          if (I > 0)
            for (w = -1; ++w < C; )
              k = h[w], k >= g[0] && k <= g[1] && (_ = f[n.bisect(y, k, 1, I) - 1], _.y += x, _.push(c[w]));
          return f;
        }
        return a.value = function(c) {
          return arguments.length ? (r = c, a) : r;
        }, a.range = function(c) {
          return arguments.length ? (i = le(c), a) : i;
        }, a.bins = function(c) {
          return arguments.length ? (s = typeof c == "number" ? function(d) {
            return If(d, c);
          } : le(c), a) : s;
        }, a.frequency = function(c) {
          return arguments.length ? (t = !!c, a) : t;
        }, a;
      };
      function yg(t, r) {
        return If(t, Math.ceil(Math.log(r.length) / Math.LN2 + 1));
      }
      function If(t, r) {
        for (var i = -1, s = +t[0], a = (t[1] - s) / r, c = []; ++i <= r; ) c[i] = a * i + s;
        return c;
      }
      function vg(t) {
        return [n.min(t), n.max(t)];
      }
      n.layout.pack = function() {
        var t = n.layout.hierarchy().sort(_g), r = 0, i = [1, 1], s;
        function a(c, d) {
          var f = t.call(this, c, d), h = f[0], g = i[0], y = i[1], _ = s == null ? Math.sqrt : typeof s == "function" ? s : function() {
            return s;
          };
          if (h.x = h.y = 0, Mi(h, function(C) {
            C.r = +_(C.value);
          }), Mi(h, Ff), r) {
            var w = r * (s ? 1 : Math.max(2 * h.r / g, 2 * h.r / y)) / 2;
            Mi(h, function(C) {
              C.r += w;
            }), Mi(h, Ff), Mi(h, function(C) {
              C.r -= w;
            });
          }
          return Uf(h, g / 2, y / 2, s ? 1 : 1 / Math.max(2 * h.r / g, 2 * h.r / y)), f;
        }
        return a.size = function(c) {
          return arguments.length ? (i = c, a) : i;
        }, a.radius = function(c) {
          return arguments.length ? (s = c == null || typeof c == "function" ? c : +c, a) : s;
        }, a.padding = function(c) {
          return arguments.length ? (r = +c, a) : r;
        }, Wa(a, t);
      };
      function _g(t, r) {
        return t.value - r.value;
      }
      function Gc(t, r) {
        var i = t._pack_next;
        t._pack_next = r, r._pack_prev = t, r._pack_next = i, i._pack_prev = r;
      }
      function Lf(t, r) {
        t._pack_next = r, r._pack_prev = t;
      }
      function Df(t, r) {
        var i = r.x - t.x, s = r.y - t.y, a = t.r + r.r;
        return 0.999 * a * a > i * i + s * s;
      }
      function Ff(t) {
        if (!(r = t.children) || !(w = r.length)) return;
        var r, i = 1 / 0, s = -1 / 0, a = 1 / 0, c = -1 / 0, d, f, h, g, y, _, w;
        function C(O) {
          i = Math.min(O.x - O.r, i), s = Math.max(O.x + O.r, s), a = Math.min(O.y - O.r, a), c = Math.max(O.y + O.r, c);
        }
        if (r.forEach(wg), d = r[0], d.x = -d.r, d.y = 0, C(d), w > 1 && (f = r[1], f.x = f.r, f.y = 0, C(f), w > 2))
          for (h = r[2], $f(d, f, h), C(h), Gc(d, h), d._pack_prev = h, Gc(h, f), f = d._pack_next, g = 3; g < w; g++) {
            $f(d, f, h = r[g]);
            var I = 0, x = 1, k = 1;
            for (y = f._pack_next; y !== f; y = y._pack_next, x++)
              if (Df(y, h)) {
                I = 1;
                break;
              }
            if (I == 1)
              for (_ = d._pack_prev; _ !== y._pack_prev && !Df(_, h); _ = _._pack_prev, k++)
                ;
            I ? (x < k || x == k && f.r < d.r ? Lf(d, f = y) : Lf(d = _, f), g--) : (Gc(d, h), f = h, C(h));
          }
        var M = (i + s) / 2, L = (a + c) / 2, T = 0;
        for (g = 0; g < w; g++)
          h = r[g], h.x -= M, h.y -= L, T = Math.max(T, h.r + Math.sqrt(h.x * h.x + h.y * h.y));
        t.r = T, r.forEach(Eg);
      }
      function wg(t) {
        t._pack_next = t._pack_prev = t;
      }
      function Eg(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function Uf(t, r, i, s) {
        var a = t.children;
        if (t.x = r += s * t.x, t.y = i += s * t.y, t.r *= s, a)
          for (var c = -1, d = a.length; ++c < d; ) Uf(a[c], r, i, s);
      }
      function $f(t, r, i) {
        var s = t.r + i.r, a = r.x - t.x, c = r.y - t.y;
        if (s && (a || c)) {
          var d = r.r + i.r, f = a * a + c * c;
          d *= d, s *= s;
          var h = 0.5 + (s - d) / (2 * f), g = Math.sqrt(Math.max(0, 2 * d * (s + f) - (s -= f) * s - d * d)) / (2 * f);
          i.x = t.x + h * a + g * c, i.y = t.y + h * c - g * a;
        } else
          i.x = t.x + s, i.y = t.y;
      }
      n.layout.tree = function() {
        var t = n.layout.hierarchy().sort(null).value(null), r = zf, i = [1, 1], s = null;
        function a(y, _) {
          var w = t.call(this, y, _), C = w[0], I = c(C);
          if (Mi(I, d), I.parent.m = -I.z, Va(I, f), s) Va(C, g);
          else {
            var x = C, k = C, M = C;
            Va(C, function(tt) {
              tt.x < x.x && (x = tt), tt.x > k.x && (k = tt), tt.depth > M.depth && (M = tt);
            });
            var L = r(x, k) / 2 - x.x, T = i[0] / (k.x + r(k, x) / 2 + L), O = i[1] / (M.depth || 1);
            Va(C, function(tt) {
              tt.x = (tt.x + L) * T, tt.y = tt.depth * O;
            });
          }
          return w;
        }
        function c(y) {
          for (var _ = {
            A: null,
            children: [y]
          }, w = [_], C; (C = w.pop()) != null; )
            for (var I = C.children, x, k = 0, M = I.length; k < M; ++k)
              w.push((I[k] = x = {
                _: I[k],
                parent: C,
                children: (x = I[k].children) && x.slice() || [],
                A: null,
                a: null,
                z: 0,
                m: 0,
                c: 0,
                s: 0,
                t: null,
                i: k
              }).a = x);
          return _.children[0];
        }
        function d(y) {
          var _ = y.children, w = y.parent.children, C = y.i ? w[y.i - 1] : null;
          if (_.length) {
            xg(y);
            var I = (_[0].z + _[_.length - 1].z) / 2;
            C ? (y.z = C.z + r(y._, C._), y.m = y.z - I) : y.z = I;
          } else C && (y.z = C.z + r(y._, C._));
          y.parent.A = h(y, C, y.parent.A || w[0]);
        }
        function f(y) {
          y._.x = y.z + y.parent.m, y.m += y.parent.m;
        }
        function h(y, _, w) {
          if (_) {
            for (var C = y, I = y, x = _, k = C.parent.children[0], M = C.m, L = I.m, T = x.m, O = k.m, tt; x = Jc(x), C = Xc(C), x && C; )
              k = Xc(k), I = Jc(I), I.a = y, tt = x.z + T - C.z - M + r(x._, C._), tt > 0 && (Sg(kg(x, y, w), y, tt), M += tt, L += tt), T += x.m, M += C.m, O += k.m, L += I.m;
            x && !Jc(I) && (I.t = x, I.m += T - L), C && !Xc(k) && (k.t = C, k.m += M - O, w = y);
          }
          return w;
        }
        function g(y) {
          y.x *= i[0], y.y = y.depth * i[1];
        }
        return a.separation = function(y) {
          return arguments.length ? (r = y, a) : r;
        }, a.size = function(y) {
          return arguments.length ? (s = (i = y) == null ? g : null, a) : s ? null : i;
        }, a.nodeSize = function(y) {
          return arguments.length ? (s = (i = y) == null ? null : g, a) : s ? i : null;
        }, Wa(a, t);
      };
      function zf(t, r) {
        return t.parent == r.parent ? 1 : 2;
      }
      function Xc(t) {
        var r = t.children;
        return r.length ? r[0] : t.t;
      }
      function Jc(t) {
        var r = t.children, i;
        return (i = r.length) ? r[i - 1] : t.t;
      }
      function Sg(t, r, i) {
        var s = i / (r.i - t.i);
        r.c -= s, r.s += i, t.c += s, r.z += i, r.m += i;
      }
      function xg(t) {
        for (var r = 0, i = 0, s = t.children, a = s.length, c; --a >= 0; )
          c = s[a], c.z += r, c.m += r, r += c.s + (i += c.c);
      }
      function kg(t, r, i) {
        return t.a.parent === r.parent ? t.a : i;
      }
      n.layout.cluster = function() {
        var t = n.layout.hierarchy().sort(null).value(null), r = zf, i = [1, 1], s = !1;
        function a(c, d) {
          var f = t.call(this, c, d), h = f[0], g, y = 0;
          Mi(h, function(x) {
            var k = x.children;
            k && k.length ? (x.x = Mg(k), x.y = Cg(k)) : (x.x = g ? y += r(x, g) : 0, x.y = 0, g = x);
          });
          var _ = Bf(h), w = jf(h), C = _.x - r(_, w) / 2, I = w.x + r(w, _) / 2;
          return Mi(h, s ? function(x) {
            x.x = (x.x - h.x) * i[0], x.y = (h.y - x.y) * i[1];
          } : function(x) {
            x.x = (x.x - C) / (I - C) * i[0], x.y = (1 - (h.y ? x.y / h.y : 1)) * i[1];
          }), f;
        }
        return a.separation = function(c) {
          return arguments.length ? (r = c, a) : r;
        }, a.size = function(c) {
          return arguments.length ? (s = (i = c) == null, a) : s ? null : i;
        }, a.nodeSize = function(c) {
          return arguments.length ? (s = (i = c) != null, a) : s ? i : null;
        }, Wa(a, t);
      };
      function Cg(t) {
        return 1 + n.max(t, function(r) {
          return r.y;
        });
      }
      function Mg(t) {
        return t.reduce(function(r, i) {
          return r + i.x;
        }, 0) / t.length;
      }
      function Bf(t) {
        var r = t.children;
        return r && r.length ? Bf(r[0]) : t;
      }
      function jf(t) {
        var r = t.children, i;
        return r && (i = r.length) ? jf(r[i - 1]) : t;
      }
      n.layout.treemap = function() {
        var t = n.layout.hierarchy(), r = Math.round, i = [1, 1], s = null, a = Qc, c = !1, d, f = "squarify", h = 0.5 * (1 + Math.sqrt(5));
        function g(x, k) {
          for (var M = -1, L = x.length, T, O; ++M < L; )
            O = (T = x[M]).value * (k < 0 ? 0 : k), T.area = isNaN(O) || O <= 0 ? 0 : O;
        }
        function y(x) {
          var k = x.children;
          if (k && k.length) {
            var M = a(x), L = [], T = k.slice(), O, tt = 1 / 0, Q, X = f === "slice" ? M.dx : f === "dice" ? M.dy : f === "slice-dice" ? x.depth & 1 ? M.dy : M.dx : Math.min(M.dx, M.dy), K;
            for (g(T, M.dx * M.dy / x.value), L.area = 0; (K = T.length) > 0; )
              L.push(O = T[K - 1]), L.area += O.area, f !== "squarify" || (Q = w(L, X)) <= tt ? (T.pop(), tt = Q) : (L.area -= L.pop().area, C(L, X, M, !1), X = Math.min(M.dx, M.dy), L.length = L.area = 0, tt = 1 / 0);
            L.length && (C(L, X, M, !0), L.length = L.area = 0), k.forEach(y);
          }
        }
        function _(x) {
          var k = x.children;
          if (k && k.length) {
            var M = a(x), L = k.slice(), T, O = [];
            for (g(L, M.dx * M.dy / x.value), O.area = 0; T = L.pop(); )
              O.push(T), O.area += T.area, T.z != null && (C(O, T.z ? M.dx : M.dy, M, !L.length), O.length = O.area = 0);
            k.forEach(_);
          }
        }
        function w(x, k) {
          for (var M = x.area, L, T = 0, O = 1 / 0, tt = -1, Q = x.length; ++tt < Q; )
            (L = x[tt].area) && (L < O && (O = L), L > T && (T = L));
          return M *= M, k *= k, M ? Math.max(k * T * h / M, M / (k * O * h)) : 1 / 0;
        }
        function C(x, k, M, L) {
          var T = -1, O = x.length, tt = M.x, Q = M.y, X = k ? r(x.area / k) : 0, K;
          if (k == M.dx) {
            for ((L || X > M.dy) && (X = M.dy); ++T < O; )
              K = x[T], K.x = tt, K.y = Q, K.dy = X, tt += K.dx = Math.min(M.x + M.dx - tt, X ? r(K.area / X) : 0);
            K.z = !0, K.dx += M.x + M.dx - tt, M.y += X, M.dy -= X;
          } else {
            for ((L || X > M.dx) && (X = M.dx); ++T < O; )
              K = x[T], K.x = tt, K.y = Q, K.dx = X, Q += K.dy = Math.min(M.y + M.dy - Q, X ? r(K.area / X) : 0);
            K.z = !1, K.dy += M.y + M.dy - Q, M.x += X, M.dx -= X;
          }
        }
        function I(x) {
          var k = d || t(x), M = k[0];
          return M.x = M.y = 0, M.value ? (M.dx = i[0], M.dy = i[1]) : M.dx = M.dy = 0, d && t.revalue(M), g([M], M.dx * M.dy / M.value), (d ? _ : y)(M), c && (d = k), k;
        }
        return I.size = function(x) {
          return arguments.length ? (i = x, I) : i;
        }, I.padding = function(x) {
          if (!arguments.length) return s;
          function k(T) {
            var O = x.call(I, T, T.depth);
            return O == null ? Qc(T) : qf(T, typeof O == "number" ? [O, O, O, O] : O);
          }
          function M(T) {
            return qf(T, x);
          }
          var L;
          return a = (s = x) == null ? Qc : (L = typeof x) == "function" ? k : (L === "number" && (x = [x, x, x, x]), M), I;
        }, I.round = function(x) {
          return arguments.length ? (r = x ? Math.round : Number, I) : r != Number;
        }, I.sticky = function(x) {
          return arguments.length ? (c = x, d = null, I) : c;
        }, I.ratio = function(x) {
          return arguments.length ? (h = x, I) : h;
        }, I.mode = function(x) {
          return arguments.length ? (f = x + "", I) : f;
        }, Wa(I, t);
      };
      function Qc(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function qf(t, r) {
        var i = t.x + r[3], s = t.y + r[0], a = t.dx - r[1] - r[3], c = t.dy - r[0] - r[2];
        return a < 0 && (i += a / 2, a = 0), c < 0 && (s += c / 2, c = 0), {
          x: i,
          y: s,
          dx: a,
          dy: c
        };
      }
      n.random = {
        normal: function(t, r) {
          var i = arguments.length;
          return i < 2 && (r = 1), i < 1 && (t = 0), function() {
            var s, a, c;
            do
              s = Math.random() * 2 - 1, a = Math.random() * 2 - 1, c = s * s + a * a;
            while (!c || c > 1);
            return t + r * s * Math.sqrt(-2 * Math.log(c) / c);
          };
        },
        logNormal: function() {
          var t = n.random.normal.apply(n, arguments);
          return function() {
            return Math.exp(t());
          };
        },
        bates: function(t) {
          var r = n.random.irwinHall(t);
          return function() {
            return r() / t;
          };
        },
        irwinHall: function(t) {
          return function() {
            for (var r = 0, i = 0; i < t; i++) r += Math.random();
            return r;
          };
        }
      }, n.scale = {};
      function ea(t) {
        var r = t[0], i = t[t.length - 1];
        return r < i ? [r, i] : [i, r];
      }
      function Ul(t) {
        return t.rangeExtent ? t.rangeExtent() : ea(t.range());
      }
      function Ag(t, r, i, s) {
        var a = i(t[0], t[1]), c = s(r[0], r[1]);
        return function(d) {
          return c(a(d));
        };
      }
      function $l(t, r) {
        var i = 0, s = t.length - 1, a = t[i], c = t[s], d;
        return c < a && (d = i, i = s, s = d, d = a, a = c, c = d), t[i] = r.floor(a), t[s] = r.ceil(c), t;
      }
      function Hf(t) {
        return t ? {
          floor: function(r) {
            return Math.floor(r / t) * t;
          },
          ceil: function(r) {
            return Math.ceil(r / t) * t;
          }
        } : Tg;
      }
      var Tg = {
        floor: Ut,
        ceil: Ut
      };
      function Rg(t, r, i, s) {
        var a = [], c = [], d = 0, f = Math.min(t.length, r.length) - 1;
        for (t[f] < t[0] && (t = t.slice().reverse(), r = r.slice().reverse()); ++d <= f; )
          a.push(i(t[d - 1], t[d])), c.push(s(r[d - 1], r[d]));
        return function(h) {
          var g = n.bisect(t, h, 1, f) - 1;
          return c[g](a[g](h));
        };
      }
      n.scale.linear = function() {
        return Wf([0, 1], [0, 1], ln, !1);
      };
      function Wf(t, r, i, s) {
        var a, c;
        function d() {
          var h = Math.min(t.length, r.length) > 2 ? Rg : Ag, g = s ? Xm : Gm;
          return a = h(t, r, g, i), c = h(r, t, g, ln), f;
        }
        function f(h) {
          return a(h);
        }
        return f.invert = function(h) {
          return c(h);
        }, f.domain = function(h) {
          return arguments.length ? (t = h.map(Number), d()) : t;
        }, f.range = function(h) {
          return arguments.length ? (r = h, d()) : r;
        }, f.rangeRound = function(h) {
          return f.range(h).interpolate(Cf);
        }, f.clamp = function(h) {
          return arguments.length ? (s = h, d()) : s;
        }, f.interpolate = function(h) {
          return arguments.length ? (i = h, d()) : i;
        }, f.ticks = function(h) {
          return tu(t, h);
        }, f.tickFormat = function(h, g) {
          return eu(t, h, g);
        }, f.nice = function(h) {
          return Vf(t, h), d();
        }, f.copy = function() {
          return Wf(t, r, i, s);
        }, d();
      }
      function Zc(t, r) {
        return n.rebind(t, r, "range", "rangeRound", "interpolate", "clamp");
      }
      function Vf(t, r) {
        return $l(t, Hf(na(t, r)[2])), $l(t, Hf(na(t, r)[2])), t;
      }
      function na(t, r) {
        r == null && (r = 10);
        var i = ea(t), s = i[1] - i[0], a = Math.pow(10, Math.floor(Math.log(s / r) / Math.LN10)), c = r / s * a;
        return c <= 0.15 ? a *= 10 : c <= 0.35 ? a *= 5 : c <= 0.75 && (a *= 2), i[0] = Math.ceil(i[0] / a) * a, i[1] = Math.floor(i[1] / a) * a + a * 0.5, i[2] = a, i;
      }
      function tu(t, r) {
        return n.range.apply(n, na(t, r));
      }
      function eu(t, r, i) {
        var s = na(t, r);
        if (i) {
          var a = ml.exec(i);
          if (a.shift(), a[8] === "s") {
            var c = n.formatPrefix(Math.max(D(s[0]), D(s[1])));
            return a[7] || (a[7] = "." + zl(c.scale(s[2]))), a[8] = "f", i = n.format(a.join("")), function(d) {
              return i(c.scale(d)) + c.symbol;
            };
          }
          a[7] || (a[7] = "." + Og(a[8], s)), i = a.join("");
        } else
          i = ",." + zl(s[2]) + "f";
        return n.format(i);
      }
      var Pg = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function zl(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Og(t, r) {
        var i = zl(r[2]);
        return t in Pg ? Math.abs(i - zl(Math.max(D(r[0]), D(r[1])))) + +(t !== "e") : i - (t === "%") * 2;
      }
      n.scale.log = function() {
        return Kf(n.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function Kf(t, r, i, s) {
        function a(f) {
          return (i ? Math.log(f < 0 ? 0 : f) : -Math.log(f > 0 ? 0 : -f)) / Math.log(r);
        }
        function c(f) {
          return i ? Math.pow(r, f) : -Math.pow(r, -f);
        }
        function d(f) {
          return t(a(f));
        }
        return d.invert = function(f) {
          return c(t.invert(f));
        }, d.domain = function(f) {
          return arguments.length ? (i = f[0] >= 0, t.domain((s = f.map(Number)).map(a)), d) : s;
        }, d.base = function(f) {
          return arguments.length ? (r = +f, t.domain(s.map(a)), d) : r;
        }, d.nice = function() {
          var f = $l(s.map(a), i ? Math : Ng);
          return t.domain(f), s = f.map(c), d;
        }, d.ticks = function() {
          var f = ea(s), h = [], g = f[0], y = f[1], _ = Math.floor(a(g)), w = Math.ceil(a(y)), C = r % 1 ? 2 : r;
          if (isFinite(w - _)) {
            if (i) {
              for (; _ < w; _++) for (var I = 1; I < C; I++) h.push(c(_) * I);
              h.push(c(_));
            } else
              for (h.push(c(_)); _++ < w; ) for (var I = C - 1; I > 0; I--) h.push(c(_) * I);
            for (_ = 0; h[_] < g; _++)
              ;
            for (w = h.length; h[w - 1] > y; w--)
              ;
            h = h.slice(_, w);
          }
          return h;
        }, d.tickFormat = function(f, h) {
          if (!arguments.length) return Yf;
          arguments.length < 2 ? h = Yf : typeof h != "function" && (h = n.format(h));
          var g = Math.max(1, r * f / d.ticks().length);
          return function(y) {
            var _ = y / c(Math.round(a(y)));
            return _ * r < r - 0.5 && (_ *= r), _ <= g ? h(y) : "";
          };
        }, d.copy = function() {
          return Kf(t.copy(), r, i, s);
        }, Zc(d, t);
      }
      var Yf = n.format(".0e"), Ng = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      n.scale.pow = function() {
        return Gf(n.scale.linear(), 1, [0, 1]);
      };
      function Gf(t, r, i) {
        var s = Bl(r), a = Bl(1 / r);
        function c(d) {
          return t(s(d));
        }
        return c.invert = function(d) {
          return a(t.invert(d));
        }, c.domain = function(d) {
          return arguments.length ? (t.domain((i = d.map(Number)).map(s)), c) : i;
        }, c.ticks = function(d) {
          return tu(i, d);
        }, c.tickFormat = function(d, f) {
          return eu(i, d, f);
        }, c.nice = function(d) {
          return c.domain(Vf(i, d));
        }, c.exponent = function(d) {
          return arguments.length ? (s = Bl(r = d), a = Bl(1 / r), t.domain(i.map(s)), c) : r;
        }, c.copy = function() {
          return Gf(t.copy(), r, i);
        }, Zc(c, t);
      }
      function Bl(t) {
        return function(r) {
          return r < 0 ? -Math.pow(-r, t) : Math.pow(r, t);
        };
      }
      n.scale.sqrt = function() {
        return n.scale.pow().exponent(0.5);
      }, n.scale.ordinal = function() {
        return Xf([], {
          t: "range",
          a: [[]]
        });
      };
      function Xf(t, r) {
        var i, s, a;
        function c(f) {
          return s[((i.get(f) || (r.t === "range" ? i.set(f, t.push(f)) : NaN)) - 1) % s.length];
        }
        function d(f, h) {
          return n.range(t.length).map(function(g) {
            return f + h * g;
          });
        }
        return c.domain = function(f) {
          if (!arguments.length) return t;
          t = [], i = new rt();
          for (var h = -1, g = f.length, y; ++h < g; ) i.has(y = f[h]) || i.set(y, t.push(y));
          return c[r.t].apply(c, r.a);
        }, c.range = function(f) {
          return arguments.length ? (s = f, a = 0, r = {
            t: "range",
            a: arguments
          }, c) : s;
        }, c.rangePoints = function(f, h) {
          arguments.length < 2 && (h = 0);
          var g = f[0], y = f[1], _ = t.length < 2 ? (g = (g + y) / 2, 0) : (y - g) / (t.length - 1 + h);
          return s = d(g + _ * h / 2, _), a = 0, r = {
            t: "rangePoints",
            a: arguments
          }, c;
        }, c.rangeRoundPoints = function(f, h) {
          arguments.length < 2 && (h = 0);
          var g = f[0], y = f[1], _ = t.length < 2 ? (g = y = Math.round((g + y) / 2), 0) : (y - g) / (t.length - 1 + h) | 0;
          return s = d(g + Math.round(_ * h / 2 + (y - g - (t.length - 1 + h) * _) / 2), _), a = 0, r = {
            t: "rangeRoundPoints",
            a: arguments
          }, c;
        }, c.rangeBands = function(f, h, g) {
          arguments.length < 2 && (h = 0), arguments.length < 3 && (g = h);
          var y = f[1] < f[0], _ = f[y - 0], w = f[1 - y], C = (w - _) / (t.length - h + 2 * g);
          return s = d(_ + C * g, C), y && s.reverse(), a = C * (1 - h), r = {
            t: "rangeBands",
            a: arguments
          }, c;
        }, c.rangeRoundBands = function(f, h, g) {
          arguments.length < 2 && (h = 0), arguments.length < 3 && (g = h);
          var y = f[1] < f[0], _ = f[y - 0], w = f[1 - y], C = Math.floor((w - _) / (t.length - h + 2 * g));
          return s = d(_ + Math.round((w - _ - (t.length - h) * C) / 2), C), y && s.reverse(), a = Math.round(C * (1 - h)), r = {
            t: "rangeRoundBands",
            a: arguments
          }, c;
        }, c.rangeBand = function() {
          return a;
        }, c.rangeExtent = function() {
          return ea(r.a[0]);
        }, c.copy = function() {
          return Xf(t, r);
        }, c.domain(t);
      }
      n.scale.category10 = function() {
        return n.scale.ordinal().range(Ig);
      }, n.scale.category20 = function() {
        return n.scale.ordinal().range(Lg);
      }, n.scale.category20b = function() {
        return n.scale.ordinal().range(Dg);
      }, n.scale.category20c = function() {
        return n.scale.ordinal().range(Fg);
      };
      var Ig = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(Mr), Lg = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(Mr), Dg = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(Mr), Fg = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(Mr);
      n.scale.quantile = function() {
        return Jf([], []);
      };
      function Jf(t, r) {
        var i;
        function s() {
          var c = 0, d = r.length;
          for (i = []; ++c < d; ) i[c - 1] = n.quantile(t, c / d);
          return a;
        }
        function a(c) {
          if (!isNaN(c = +c)) return r[n.bisect(i, c)];
        }
        return a.domain = function(c) {
          return arguments.length ? (t = c.map(W).filter(et).sort(S), s()) : t;
        }, a.range = function(c) {
          return arguments.length ? (r = c, s()) : r;
        }, a.quantiles = function() {
          return i;
        }, a.invertExtent = function(c) {
          return c = r.indexOf(c), c < 0 ? [NaN, NaN] : [c > 0 ? i[c - 1] : t[0], c < i.length ? i[c] : t[t.length - 1]];
        }, a.copy = function() {
          return Jf(t, r);
        }, s();
      }
      n.scale.quantize = function() {
        return Qf(0, 1, [0, 1]);
      };
      function Qf(t, r, i) {
        var s, a;
        function c(f) {
          return i[Math.max(0, Math.min(a, Math.floor(s * (f - t))))];
        }
        function d() {
          return s = i.length / (r - t), a = i.length - 1, c;
        }
        return c.domain = function(f) {
          return arguments.length ? (t = +f[0], r = +f[f.length - 1], d()) : [t, r];
        }, c.range = function(f) {
          return arguments.length ? (i = f, d()) : i;
        }, c.invertExtent = function(f) {
          return f = i.indexOf(f), f = f < 0 ? NaN : f / s + t, [f, f + 1 / s];
        }, c.copy = function() {
          return Qf(t, r, i);
        }, d();
      }
      n.scale.threshold = function() {
        return Zf([0.5], [0, 1]);
      };
      function Zf(t, r) {
        function i(s) {
          if (s <= s) return r[n.bisect(t, s)];
        }
        return i.domain = function(s) {
          return arguments.length ? (t = s, i) : t;
        }, i.range = function(s) {
          return arguments.length ? (r = s, i) : r;
        }, i.invertExtent = function(s) {
          return s = r.indexOf(s), [t[s - 1], t[s]];
        }, i.copy = function() {
          return Zf(t, r);
        }, i;
      }
      n.scale.identity = function() {
        return td([0, 1]);
      };
      function td(t) {
        function r(i) {
          return +i;
        }
        return r.invert = r, r.domain = r.range = function(i) {
          return arguments.length ? (t = i.map(r), r) : t;
        }, r.ticks = function(i) {
          return tu(t, i);
        }, r.tickFormat = function(i, s) {
          return eu(t, i, s);
        }, r.copy = function() {
          return td(t);
        }, r;
      }
      n.svg = {};
      function Ug() {
        return 0;
      }
      n.svg.arc = function() {
        var t = $g, r = zg, i = Ug, s = jl, a = ed, c = nd, d = Bg;
        function f() {
          var g = Math.max(0, +t.apply(this, arguments)), y = Math.max(0, +r.apply(this, arguments)), _ = a.apply(this, arguments) - Le, w = c.apply(this, arguments) - Le, C = Math.abs(w - _), I = _ > w ? 0 : 1;
          if (y < g && (x = y, y = g, g = x), C >= hl) return h(y, I) + (g ? h(g, 1 - I) : "") + "Z";
          var x, k, M, L, T = 0, O = 0, tt, Q, X, K, lt, mt, Tt, wt, xt = [];
          if ((L = (+d.apply(this, arguments) || 0) / 2) && (M = s === jl ? Math.sqrt(g * g + y * y) : +s.apply(this, arguments), I || (O *= -1), y && (O = H(M / y * Math.sin(L))), g && (T = H(M / g * Math.sin(L)))), y) {
            tt = y * Math.cos(_ + O), Q = y * Math.sin(_ + O), X = y * Math.cos(w - O), K = y * Math.sin(w - O);
            var it = Math.abs(w - _ - 2 * O) <= Wt ? 0 : 1;
            if (O && ql(tt, Q, X, K) === I ^ it) {
              var ht = (_ + w) / 2;
              tt = y * Math.cos(ht), Q = y * Math.sin(ht), X = K = null;
            }
          } else
            tt = Q = 0;
          if (g) {
            lt = g * Math.cos(w - T), mt = g * Math.sin(w - T), Tt = g * Math.cos(_ + T), wt = g * Math.sin(_ + T);
            var _t = Math.abs(_ - w + 2 * T) <= Wt ? 0 : 1;
            if (T && ql(lt, mt, Tt, wt) === 1 - I ^ _t) {
              var ot = (_ + w) / 2;
              lt = g * Math.cos(ot), mt = g * Math.sin(ot), Tt = wt = null;
            }
          } else
            lt = mt = 0;
          if (C > Pt && (x = Math.min(Math.abs(y - g) / 2, +i.apply(this, arguments))) > 1e-3) {
            k = g < y ^ I ? 0 : 1;
            var yt = x, Lt = x;
            if (C < Wt) {
              var Ht = Tt == null ? [lt, mt] : X == null ? [tt, Q] : ho([tt, Q], [Tt, wt], [X, K], [lt, mt]), Jt = tt - Ht[0], me = Q - Ht[1], xe = X - Ht[0], Wn = K - Ht[1], Qn = 1 / Math.sin(Math.acos((Jt * xe + me * Wn) / (Math.sqrt(Jt * Jt + me * me) * Math.sqrt(xe * xe + Wn * Wn))) / 2), Vn = Math.sqrt(Ht[0] * Ht[0] + Ht[1] * Ht[1]);
              Lt = Math.min(x, (g - Vn) / (Qn - 1)), yt = Math.min(x, (y - Vn) / (Qn + 1));
            }
            if (X != null) {
              var fr = Hl(Tt == null ? [lt, mt] : [Tt, wt], [tt, Q], y, yt, I), Fn = Hl([X, K], [lt, mt], y, yt, I);
              x === yt ? xt.push("M", fr[0], "A", yt, ",", yt, " 0 0,", k, " ", fr[1], "A", y, ",", y, " 0 ", 1 - I ^ ql(fr[1][0], fr[1][1], Fn[1][0], Fn[1][1]), ",", I, " ", Fn[1], "A", yt, ",", yt, " 0 0,", k, " ", Fn[0]) : xt.push("M", fr[0], "A", yt, ",", yt, " 0 1,", k, " ", Fn[0]);
            } else
              xt.push("M", tt, ",", Q);
            if (Tt != null) {
              var dr = Hl([tt, Q], [Tt, wt], g, -Lt, I), ls = Hl([lt, mt], X == null ? [tt, Q] : [X, K], g, -Lt, I);
              x === Lt ? xt.push("L", ls[0], "A", Lt, ",", Lt, " 0 0,", k, " ", ls[1], "A", g, ",", g, " 0 ", I ^ ql(ls[1][0], ls[1][1], dr[1][0], dr[1][1]), ",", 1 - I, " ", dr[1], "A", Lt, ",", Lt, " 0 0,", k, " ", dr[0]) : xt.push("L", ls[0], "A", Lt, ",", Lt, " 0 0,", k, " ", dr[0]);
            } else
              xt.push("L", lt, ",", mt);
          } else
            xt.push("M", tt, ",", Q), X != null && xt.push("A", y, ",", y, " 0 ", it, ",", I, " ", X, ",", K), xt.push("L", lt, ",", mt), Tt != null && xt.push("A", g, ",", g, " 0 ", _t, ",", 1 - I, " ", Tt, ",", wt);
          return xt.push("Z"), xt.join("");
        }
        function h(g, y) {
          return "M0," + g + "A" + g + "," + g + " 0 1," + y + " 0," + -g + "A" + g + "," + g + " 0 1," + y + " 0," + g;
        }
        return f.innerRadius = function(g) {
          return arguments.length ? (t = le(g), f) : t;
        }, f.outerRadius = function(g) {
          return arguments.length ? (r = le(g), f) : r;
        }, f.cornerRadius = function(g) {
          return arguments.length ? (i = le(g), f) : i;
        }, f.padRadius = function(g) {
          return arguments.length ? (s = g == jl ? jl : le(g), f) : s;
        }, f.startAngle = function(g) {
          return arguments.length ? (a = le(g), f) : a;
        }, f.endAngle = function(g) {
          return arguments.length ? (c = le(g), f) : c;
        }, f.padAngle = function(g) {
          return arguments.length ? (d = le(g), f) : d;
        }, f.centroid = function() {
          var g = (+t.apply(this, arguments) + +r.apply(this, arguments)) / 2, y = (+a.apply(this, arguments) + +c.apply(this, arguments)) / 2 - Le;
          return [Math.cos(y) * g, Math.sin(y) * g];
        }, f;
      };
      var jl = "auto";
      function $g(t) {
        return t.innerRadius;
      }
      function zg(t) {
        return t.outerRadius;
      }
      function ed(t) {
        return t.startAngle;
      }
      function nd(t) {
        return t.endAngle;
      }
      function Bg(t) {
        return t && t.padAngle;
      }
      function ql(t, r, i, s) {
        return (t - i) * r - (r - s) * t > 0 ? 0 : 1;
      }
      function Hl(t, r, i, s, a) {
        var c = t[0] - r[0], d = t[1] - r[1], f = (a ? s : -s) / Math.sqrt(c * c + d * d), h = f * d, g = -f * c, y = t[0] + h, _ = t[1] + g, w = r[0] + h, C = r[1] + g, I = (y + w) / 2, x = (_ + C) / 2, k = w - y, M = C - _, L = k * k + M * M, T = i - s, O = y * C - w * _, tt = (M < 0 ? -1 : 1) * Math.sqrt(Math.max(0, T * T * L - O * O)), Q = (O * M - k * tt) / L, X = (-O * k - M * tt) / L, K = (O * M + k * tt) / L, lt = (-O * k + M * tt) / L, mt = Q - I, Tt = X - x, wt = K - I, xt = lt - x;
        return mt * mt + Tt * Tt > wt * wt + xt * xt && (Q = K, X = lt), [[Q - h, X - g], [Q * i / T, X * i / T]];
      }
      function rd(t) {
        var r = ei, i = Ui, s = Di, a = si, c = a.key, d = 0.7;
        function f(h) {
          var g = [], y = [], _ = -1, w = h.length, C, I = le(r), x = le(i);
          function k() {
            g.push("M", a(t(y), d));
          }
          for (; ++_ < w; )
            s.call(this, C = h[_], _) ? y.push([+I.call(this, C, _), +x.call(this, C, _)]) : y.length && (k(), y = []);
          return y.length && k(), g.length ? g.join("") : null;
        }
        return f.x = function(h) {
          return arguments.length ? (r = h, f) : r;
        }, f.y = function(h) {
          return arguments.length ? (i = h, f) : i;
        }, f.defined = function(h) {
          return arguments.length ? (s = h, f) : s;
        }, f.interpolate = function(h) {
          return arguments.length ? (typeof h == "function" ? c = a = h : c = (a = nu.get(h) || si).key, f) : c;
        }, f.tension = function(h) {
          return arguments.length ? (d = h, f) : d;
        }, f;
      }
      n.svg.line = function() {
        return rd(Ut);
      };
      var nu = n.map({
        linear: si,
        "linear-closed": id,
        step: jg,
        "step-before": ru,
        "step-after": iu,
        basis: od,
        "basis-open": Vg,
        "basis-closed": Kg,
        bundle: Yg,
        cardinal: Wg,
        "cardinal-open": qg,
        "cardinal-closed": Hg,
        monotone: Jg
      });
      nu.forEach(function(t, r) {
        r.key = t, r.closed = /-closed$/.test(t);
      });
      function si(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function id(t) {
        return t.join("L") + "Z";
      }
      function jg(t) {
        for (var r = 0, i = t.length, s = t[0], a = [s[0], ",", s[1]]; ++r < i; ) a.push("H", (s[0] + (s = t[r])[0]) / 2, "V", s[1]);
        return i > 1 && a.push("H", s[0]), a.join("");
      }
      function ru(t) {
        for (var r = 0, i = t.length, s = t[0], a = [s[0], ",", s[1]]; ++r < i; ) a.push("V", (s = t[r])[1], "H", s[0]);
        return a.join("");
      }
      function iu(t) {
        for (var r = 0, i = t.length, s = t[0], a = [s[0], ",", s[1]]; ++r < i; ) a.push("H", (s = t[r])[0], "V", s[1]);
        return a.join("");
      }
      function qg(t, r) {
        return t.length < 4 ? si(t) : t[1] + Wl(t.slice(1, -1), ou(t, r));
      }
      function Hg(t, r) {
        return t.length < 3 ? id(t) : t[0] + Wl((t.push(t[0]), t), ou([t[t.length - 2]].concat(t, [t[1]]), r));
      }
      function Wg(t, r) {
        return t.length < 3 ? si(t) : t[0] + Wl(t, ou(t, r));
      }
      function Wl(t, r) {
        if (r.length < 1 || t.length != r.length && t.length != r.length + 2)
          return si(t);
        var i = t.length != r.length, s = "", a = t[0], c = t[1], d = r[0], f = d, h = 1;
        if (i && (s += "Q" + (c[0] - d[0] * 2 / 3) + "," + (c[1] - d[1] * 2 / 3) + "," + c[0] + "," + c[1], a = t[1], h = 2), r.length > 1) {
          f = r[1], c = t[h], h++, s += "C" + (a[0] + d[0]) + "," + (a[1] + d[1]) + "," + (c[0] - f[0]) + "," + (c[1] - f[1]) + "," + c[0] + "," + c[1];
          for (var g = 2; g < r.length; g++, h++)
            c = t[h], f = r[g], s += "S" + (c[0] - f[0]) + "," + (c[1] - f[1]) + "," + c[0] + "," + c[1];
        }
        if (i) {
          var y = t[h];
          s += "Q" + (c[0] + f[0] * 2 / 3) + "," + (c[1] + f[1] * 2 / 3) + "," + y[0] + "," + y[1];
        }
        return s;
      }
      function ou(t, r) {
        for (var i = [], s = (1 - r) / 2, a, c = t[0], d = t[1], f = 1, h = t.length; ++f < h; )
          a = c, c = d, d = t[f], i.push([s * (d[0] - a[0]), s * (d[1] - a[1])]);
        return i;
      }
      function od(t) {
        if (t.length < 3) return si(t);
        var r = 1, i = t.length, s = t[0], a = s[0], c = s[1], d = [a, a, a, (s = t[1])[0]], f = [c, c, c, s[1]], h = [a, ",", c, "L", Br(wo, d), ",", Br(wo, f)];
        for (t.push(t[i - 1]); ++r <= i; )
          s = t[r], d.shift(), d.push(s[0]), f.shift(), f.push(s[1]), su(h, d, f);
        return t.pop(), h.push("L", s), h.join("");
      }
      function Vg(t) {
        if (t.length < 4) return si(t);
        for (var r = [], i = -1, s = t.length, a, c = [0], d = [0]; ++i < 3; )
          a = t[i], c.push(a[0]), d.push(a[1]);
        for (r.push(Br(wo, c) + "," + Br(wo, d)), --i; ++i < s; )
          a = t[i], c.shift(), c.push(a[0]), d.shift(), d.push(a[1]), su(r, c, d);
        return r.join("");
      }
      function Kg(t) {
        for (var r, i = -1, s = t.length, a = s + 4, c, d = [], f = []; ++i < 4; )
          c = t[i % s], d.push(c[0]), f.push(c[1]);
        for (r = [Br(wo, d), ",", Br(wo, f)], --i; ++i < a; )
          c = t[i % s], d.shift(), d.push(c[0]), f.shift(), f.push(c[1]), su(r, d, f);
        return r.join("");
      }
      function Yg(t, r) {
        var i = t.length - 1;
        if (i)
          for (var s = t[0][0], a = t[0][1], c = t[i][0] - s, d = t[i][1] - a, f = -1, h, g; ++f <= i; )
            h = t[f], g = f / i, h[0] = r * h[0] + (1 - r) * (s + g * c), h[1] = r * h[1] + (1 - r) * (a + g * d);
        return od(t);
      }
      function Br(t, r) {
        return t[0] * r[0] + t[1] * r[1] + t[2] * r[2] + t[3] * r[3];
      }
      var sd = [0, 2 / 3, 1 / 3, 0], ad = [0, 1 / 3, 2 / 3, 0], wo = [0, 1 / 6, 2 / 3, 1 / 6];
      function su(t, r, i) {
        t.push("C", Br(sd, r), ",", Br(sd, i), ",", Br(ad, r), ",", Br(ad, i), ",", Br(wo, r), ",", Br(wo, i));
      }
      function au(t, r) {
        return (r[1] - t[1]) / (r[0] - t[0]);
      }
      function Gg(t) {
        for (var r = 0, i = t.length - 1, s = [], a = t[0], c = t[1], d = s[0] = au(a, c); ++r < i; )
          s[r] = (d + (d = au(a = c, c = t[r + 1]))) / 2;
        return s[r] = d, s;
      }
      function Xg(t) {
        for (var r = [], i, s, a, c, d = Gg(t), f = -1, h = t.length - 1; ++f < h; )
          i = au(t[f], t[f + 1]), D(i) < Pt ? d[f] = d[f + 1] = 0 : (s = d[f] / i, a = d[f + 1] / i, c = s * s + a * a, c > 9 && (c = i * 3 / Math.sqrt(c), d[f] = c * s, d[f + 1] = c * a));
        for (f = -1; ++f <= h; )
          c = (t[Math.min(h, f + 1)][0] - t[Math.max(0, f - 1)][0]) / (6 * (1 + d[f] * d[f])), r.push([c || 0, d[f] * c || 0]);
        return r;
      }
      function Jg(t) {
        return t.length < 3 ? si(t) : t[0] + Wl(t, Xg(t));
      }
      n.svg.line.radial = function() {
        var t = rd(ld);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function ld(t) {
        for (var r, i = -1, s = t.length, a, c; ++i < s; )
          r = t[i], a = r[0], c = r[1] - Le, r[0] = a * Math.cos(c), r[1] = a * Math.sin(c);
        return t;
      }
      function cd(t) {
        var r = ei, i = ei, s = 0, a = Ui, c = Di, d = si, f = d.key, h = d, g = "L", y = 0.7;
        function _(w) {
          var C = [], I = [], x = [], k = -1, M = w.length, L, T = le(r), O = le(s), tt = r === i ? function() {
            return X;
          } : le(i), Q = s === a ? function() {
            return K;
          } : le(a), X, K;
          function lt() {
            C.push("M", d(t(x), y), g, h(t(I.reverse()), y), "Z");
          }
          for (; ++k < M; )
            c.call(this, L = w[k], k) ? (I.push([X = +T.call(this, L, k), K = +O.call(this, L, k)]), x.push([+tt.call(this, L, k), +Q.call(this, L, k)])) : I.length && (lt(), I = [], x = []);
          return I.length && lt(), C.length ? C.join("") : null;
        }
        return _.x = function(w) {
          return arguments.length ? (r = i = w, _) : i;
        }, _.x0 = function(w) {
          return arguments.length ? (r = w, _) : r;
        }, _.x1 = function(w) {
          return arguments.length ? (i = w, _) : i;
        }, _.y = function(w) {
          return arguments.length ? (s = a = w, _) : a;
        }, _.y0 = function(w) {
          return arguments.length ? (s = w, _) : s;
        }, _.y1 = function(w) {
          return arguments.length ? (a = w, _) : a;
        }, _.defined = function(w) {
          return arguments.length ? (c = w, _) : c;
        }, _.interpolate = function(w) {
          return arguments.length ? (typeof w == "function" ? f = d = w : f = (d = nu.get(w) || si).key, h = d.reverse || d, g = d.closed ? "M" : "L", _) : f;
        }, _.tension = function(w) {
          return arguments.length ? (y = w, _) : y;
        }, _;
      }
      ru.reverse = iu, iu.reverse = ru, n.svg.area = function() {
        return cd(Ut);
      }, n.svg.area.radial = function() {
        var t = cd(ld);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, n.svg.chord = function() {
        var t = lo, r = Pa, i = Qg, s = ed, a = nd;
        function c(y, _) {
          var w = d(this, t, y, _), C = d(this, r, y, _);
          return "M" + w.p0 + h(w.r, w.p1, w.a1 - w.a0) + (f(w, C) ? g(w.r, w.p1, w.r, w.p0) : g(w.r, w.p1, C.r, C.p0) + h(C.r, C.p1, C.a1 - C.a0) + g(C.r, C.p1, w.r, w.p0)) + "Z";
        }
        function d(y, _, w, C) {
          var I = _.call(y, w, C), x = i.call(y, I, C), k = s.call(y, I, C) - Le, M = a.call(y, I, C) - Le;
          return {
            r: x,
            a0: k,
            a1: M,
            p0: [x * Math.cos(k), x * Math.sin(k)],
            p1: [x * Math.cos(M), x * Math.sin(M)]
          };
        }
        function f(y, _) {
          return y.a0 == _.a0 && y.a1 == _.a1;
        }
        function h(y, _, w) {
          return "A" + y + "," + y + " 0 " + +(w > Wt) + ",1 " + _;
        }
        function g(y, _, w, C) {
          return "Q 0,0 " + C;
        }
        return c.radius = function(y) {
          return arguments.length ? (i = le(y), c) : i;
        }, c.source = function(y) {
          return arguments.length ? (t = le(y), c) : t;
        }, c.target = function(y) {
          return arguments.length ? (r = le(y), c) : r;
        }, c.startAngle = function(y) {
          return arguments.length ? (s = le(y), c) : s;
        }, c.endAngle = function(y) {
          return arguments.length ? (a = le(y), c) : a;
        }, c;
      };
      function Qg(t) {
        return t.radius;
      }
      n.svg.diagonal = function() {
        var t = lo, r = Pa, i = ud;
        function s(a, c) {
          var d = t.call(this, a, c), f = r.call(this, a, c), h = (d.y + f.y) / 2, g = [d, {
            x: d.x,
            y: h
          }, {
            x: f.x,
            y: h
          }, f];
          return g = g.map(i), "M" + g[0] + "C" + g[1] + " " + g[2] + " " + g[3];
        }
        return s.source = function(a) {
          return arguments.length ? (t = le(a), s) : t;
        }, s.target = function(a) {
          return arguments.length ? (r = le(a), s) : r;
        }, s.projection = function(a) {
          return arguments.length ? (i = a, s) : i;
        }, s;
      };
      function ud(t) {
        return [t.x, t.y];
      }
      n.svg.diagonal.radial = function() {
        var t = n.svg.diagonal(), r = ud, i = t.projection;
        return t.projection = function(s) {
          return arguments.length ? i(Zg(r = s)) : r;
        }, t;
      };
      function Zg(t) {
        return function() {
          var r = t.apply(this, arguments), i = r[0], s = r[1] - Le;
          return [i * Math.cos(s), i * Math.sin(s)];
        };
      }
      n.svg.symbol = function() {
        var t = e0, r = t0;
        function i(s, a) {
          return (dd.get(t.call(this, s, a)) || fd)(r.call(this, s, a));
        }
        return i.type = function(s) {
          return arguments.length ? (t = le(s), i) : t;
        }, i.size = function(s) {
          return arguments.length ? (r = le(s), i) : r;
        }, i;
      };
      function t0() {
        return 64;
      }
      function e0() {
        return "circle";
      }
      function fd(t) {
        var r = Math.sqrt(t / Wt);
        return "M0," + r + "A" + r + "," + r + " 0 1,1 0," + -r + "A" + r + "," + r + " 0 1,1 0," + r + "Z";
      }
      var dd = n.map({
        circle: fd,
        cross: function(t) {
          var r = Math.sqrt(t / 5) / 2;
          return "M" + -3 * r + "," + -r + "H" + -r + "V" + -3 * r + "H" + r + "V" + -r + "H" + 3 * r + "V" + r + "H" + r + "V" + 3 * r + "H" + -r + "V" + r + "H" + -3 * r + "Z";
        },
        diamond: function(t) {
          var r = Math.sqrt(t / (2 * hd)), i = r * hd;
          return "M0," + -r + "L" + i + ",0 0," + r + " " + -i + ",0Z";
        },
        square: function(t) {
          var r = Math.sqrt(t) / 2;
          return "M" + -r + "," + -r + "L" + r + "," + -r + " " + r + "," + r + " " + -r + "," + r + "Z";
        },
        "triangle-down": function(t) {
          var r = Math.sqrt(t / Vl), i = r * Vl / 2;
          return "M0," + i + "L" + r + "," + -i + " " + -r + "," + -i + "Z";
        },
        "triangle-up": function(t) {
          var r = Math.sqrt(t / Vl), i = r * Vl / 2;
          return "M0," + -i + "L" + r + "," + i + " " + -r + "," + i + "Z";
        }
      });
      n.svg.symbolTypes = dd.keys();
      var Vl = Math.sqrt(3), hd = Math.tan(30 * Vt);
      jt.transition = function(t) {
        for (var r = ss || ++md, i = cu(t), s = [], a, c, d = Yl || {
          time: Date.now(),
          ease: Hc,
          delay: 0,
          duration: 250
        }, f = -1, h = this.length; ++f < h; ) {
          s.push(a = []);
          for (var g = this[f], y = -1, _ = g.length; ++y < _; )
            (c = g[y]) && Gl(c, y, i, r, d), a.push(c);
        }
        return Ka(s, i, r);
      }, jt.interrupt = function(t) {
        return this.each(t == null ? Kl : pd(cu(t)));
      };
      var Kl = pd(cu());
      function pd(t) {
        return function() {
          var r, i, s;
          (r = this[t]) && (s = r[i = r.active]) && (s.timer.c = null, s.timer.t = NaN, --r.count ? delete r[i] : delete this[t], r.active += 0.5, s.event && s.event.interrupt.call(this, this.__data__, s.index));
        };
      }
      function Ka(t, r, i) {
        return Ee(t, cn), t.namespace = r, t.id = i, t;
      }
      var cn = [], md = 0, ss, Yl;
      cn.call = jt.call, cn.empty = jt.empty, cn.node = jt.node, cn.size = jt.size, n.transition = function(t, r) {
        return t && t.transition ? ss ? t.transition(r) : t : n.selection().transition(t);
      }, n.transition.prototype = cn, cn.select = function(t) {
        var r = this.id, i = this.namespace, s = [], a, c, d;
        t = Ae(t);
        for (var f = -1, h = this.length; ++f < h; ) {
          s.push(a = []);
          for (var g = this[f], y = -1, _ = g.length; ++y < _; )
            (d = g[y]) && (c = t.call(d, d.__data__, y, f)) ? ("__data__" in d && (c.__data__ = d.__data__), Gl(c, y, i, r, d[i][r]), a.push(c)) : a.push(null);
        }
        return Ka(s, i, r);
      }, cn.selectAll = function(t) {
        var r = this.id, i = this.namespace, s = [], a, c, d, f, h;
        t = zn(t);
        for (var g = -1, y = this.length; ++g < y; )
          for (var _ = this[g], w = -1, C = _.length; ++w < C; )
            if (d = _[w]) {
              h = d[i][r], c = t.call(d, d.__data__, w, g), s.push(a = []);
              for (var I = -1, x = c.length; ++I < x; )
                (f = c[I]) && Gl(f, I, i, r, h), a.push(f);
            }
        return Ka(s, i, r);
      }, cn.filter = function(t) {
        var r = [], i, s, a;
        typeof t != "function" && (t = kt(t));
        for (var c = 0, d = this.length; c < d; c++) {
          r.push(i = []);
          for (var s = this[c], f = 0, h = s.length; f < h; f++)
            (a = s[f]) && t.call(a, a.__data__, f, c) && i.push(a);
        }
        return Ka(r, this.namespace, this.id);
      }, cn.tween = function(t, r) {
        var i = this.id, s = this.namespace;
        return arguments.length < 2 ? this.node()[s][i].tween.get(t) : ae(this, r == null ? function(a) {
          a[s][i].tween.remove(t);
        } : function(a) {
          a[s][i].tween.set(t, r);
        });
      };
      function lu(t, r, i, s) {
        var a = t.id, c = t.namespace;
        return ae(t, typeof i == "function" ? function(d, f, h) {
          d[c][a].tween.set(r, s(i.call(d, d.__data__, f, h)));
        } : (i = s(i), function(d) {
          d[c][a].tween.set(r, i);
        }));
      }
      cn.attr = function(t, r) {
        if (arguments.length < 2) {
          for (r in t) this.attr(r, t[r]);
          return this;
        }
        var i = t == "transform" ? Rf : ln, s = n.ns.qualify(t);
        function a() {
          this.removeAttribute(s);
        }
        function c() {
          this.removeAttributeNS(s.space, s.local);
        }
        function d(h) {
          return h == null ? a : (h += "", function() {
            var g = this.getAttribute(s), y;
            return g !== h && (y = i(g, h), function(_) {
              this.setAttribute(s, y(_));
            });
          });
        }
        function f(h) {
          return h == null ? c : (h += "", function() {
            var g = this.getAttributeNS(s.space, s.local), y;
            return g !== h && (y = i(g, h), function(_) {
              this.setAttributeNS(s.space, s.local, y(_));
            });
          });
        }
        return lu(this, "attr." + t, r, s.local ? f : d);
      }, cn.attrTween = function(t, r) {
        var i = n.ns.qualify(t);
        function s(c, d) {
          var f = r.call(this, c, d, this.getAttribute(i));
          return f && function(h) {
            this.setAttribute(i, f(h));
          };
        }
        function a(c, d) {
          var f = r.call(this, c, d, this.getAttributeNS(i.space, i.local));
          return f && function(h) {
            this.setAttributeNS(i.space, i.local, f(h));
          };
        }
        return this.tween("attr." + t, i.local ? a : s);
      }, cn.style = function(t, r, i) {
        var s = arguments.length;
        if (s < 3) {
          if (typeof t != "string") {
            s < 2 && (r = "");
            for (i in t) this.style(i, t[i], r);
            return this;
          }
          i = "";
        }
        function a() {
          this.style.removeProperty(t);
        }
        function c(d) {
          return d == null ? a : (d += "", function() {
            var f = m(this).getComputedStyle(this, null).getPropertyValue(t), h;
            return f !== d && (h = ln(f, d), function(g) {
              this.style.setProperty(t, h(g), i);
            });
          });
        }
        return lu(this, "style." + t, r, c);
      }, cn.styleTween = function(t, r, i) {
        arguments.length < 3 && (i = "");
        function s(a, c) {
          var d = r.call(this, a, c, m(this).getComputedStyle(this, null).getPropertyValue(t));
          return d && function(f) {
            this.style.setProperty(t, d(f), i);
          };
        }
        return this.tween("style." + t, s);
      }, cn.text = function(t) {
        return lu(this, "text", t, n0);
      };
      function n0(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      cn.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var r;
          this[t].count < 2 && (r = this.parentNode) && r.removeChild(this);
        });
      }, cn.ease = function(t) {
        var r = this.id, i = this.namespace;
        return arguments.length < 1 ? this.node()[i][r].ease : (typeof t != "function" && (t = n.ease.apply(n, arguments)), ae(this, function(s) {
          s[i][r].ease = t;
        }));
      }, cn.delay = function(t) {
        var r = this.id, i = this.namespace;
        return arguments.length < 1 ? this.node()[i][r].delay : ae(this, typeof t == "function" ? function(s, a, c) {
          s[i][r].delay = +t.call(s, s.__data__, a, c);
        } : (t = +t, function(s) {
          s[i][r].delay = t;
        }));
      }, cn.duration = function(t) {
        var r = this.id, i = this.namespace;
        return arguments.length < 1 ? this.node()[i][r].duration : ae(this, typeof t == "function" ? function(s, a, c) {
          s[i][r].duration = Math.max(1, t.call(s, s.__data__, a, c));
        } : (t = Math.max(1, t), function(s) {
          s[i][r].duration = t;
        }));
      }, cn.each = function(t, r) {
        var i = this.id, s = this.namespace;
        if (arguments.length < 2) {
          var a = Yl, c = ss;
          try {
            ss = i, ae(this, function(d, f, h) {
              Yl = d[s][i], t.call(d, d.__data__, f, h);
            });
          } finally {
            Yl = a, ss = c;
          }
        } else
          ae(this, function(d) {
            var f = d[s][i];
            (f.event || (f.event = n.dispatch("start", "end", "interrupt"))).on(t, r);
          });
        return this;
      }, cn.transition = function() {
        for (var t = this.id, r = ++md, i = this.namespace, s = [], a, c, d, f, h = 0, g = this.length; h < g; h++) {
          s.push(a = []);
          for (var c = this[h], y = 0, _ = c.length; y < _; y++)
            (d = c[y]) && (f = d[i][t], Gl(d, y, i, r, {
              time: f.time,
              ease: f.ease,
              delay: f.delay + f.duration,
              duration: f.duration
            })), a.push(d);
        }
        return Ka(s, i, r);
      };
      function cu(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function Gl(t, r, i, s, a) {
        var c = t[i] || (t[i] = {
          active: 0,
          count: 0
        }), d = c[s], f, h, g, y, _;
        function w(x) {
          var k = d.delay;
          if (h.t = k + f, k <= x) return C(x - k);
          h.c = C;
        }
        function C(x) {
          var k = c.active, M = c[k];
          M && (M.timer.c = null, M.timer.t = NaN, --c.count, delete c[k], M.event && M.event.interrupt.call(t, t.__data__, M.index));
          for (var L in c)
            if (+L < s) {
              var T = c[L];
              T.timer.c = null, T.timer.t = NaN, --c.count, delete c[L];
            }
          h.c = I, ks(function() {
            return h.c && I(x || 1) && (h.c = null, h.t = NaN), 1;
          }, 0, f), c.active = s, d.event && d.event.start.call(t, t.__data__, r), _ = [], d.tween.forEach(function(O, tt) {
            (tt = tt.call(t, t.__data__, r)) && _.push(tt);
          }), y = d.ease, g = d.duration;
        }
        function I(x) {
          for (var k = x / g, M = y(k), L = _.length; L > 0; )
            _[--L].call(t, M);
          if (k >= 1)
            return d.event && d.event.end.call(t, t.__data__, r), --c.count ? delete c[s] : delete t[i], 1;
        }
        d || (f = a.time, h = ks(w, 0, f), d = c[s] = {
          tween: new rt(),
          time: f,
          timer: h,
          delay: a.delay,
          duration: a.duration,
          ease: a.ease,
          index: r
        }, a = null, ++c.count);
      }
      n.svg.axis = function() {
        var t = n.scale.linear(), r = gd, i = 6, s = 6, a = 3, c = [10], d = null, f;
        function h(g) {
          g.each(function() {
            var y = n.select(this), _ = this.__chart__ || t, w = this.__chart__ = t.copy(), C = d ?? (w.ticks ? w.ticks.apply(w, c) : w.domain()), I = f ?? (w.tickFormat ? w.tickFormat.apply(w, c) : Ut), x = y.selectAll(".tick").data(C, w), k = x.enter().insert("g", ".domain").attr("class", "tick").style("opacity", Pt), M = n.transition(x.exit()).style("opacity", Pt).remove(), L = n.transition(x.order()).style("opacity", 1), T = Math.max(i, 0) + a, O, tt = Ul(w), Q = y.selectAll(".domain").data([0]), X = (Q.enter().append("path").attr("class", "domain"), n.transition(Q));
            k.append("line"), k.append("text");
            var K = k.select("line"), lt = L.select("line"), mt = x.select("text").text(I), Tt = k.select("text"), wt = L.select("text"), xt = r === "top" || r === "left" ? -1 : 1, it, ht, _t, ot;
            if (r === "bottom" || r === "top" ? (O = i0, it = "x", _t = "y", ht = "x2", ot = "y2", mt.attr("dy", xt < 0 ? "0em" : ".71em").style("text-anchor", "middle"), X.attr("d", "M" + tt[0] + "," + xt * s + "V0H" + tt[1] + "V" + xt * s)) : (O = o0, it = "y", _t = "x", ht = "y2", ot = "x2", mt.attr("dy", ".32em").style("text-anchor", xt < 0 ? "end" : "start"), X.attr("d", "M" + xt * s + "," + tt[0] + "H0V" + tt[1] + "H" + xt * s)), K.attr(ot, xt * i), Tt.attr(_t, xt * T), lt.attr(ht, 0).attr(ot, xt * i), wt.attr(it, 0).attr(_t, xt * T), w.rangeBand) {
              var yt = w, Lt = yt.rangeBand() / 2;
              _ = w = function(Ht) {
                return yt(Ht) + Lt;
              };
            } else _.rangeBand ? _ = w : M.call(O, w, _);
            k.call(O, _, w), L.call(O, w, w);
          });
        }
        return h.scale = function(g) {
          return arguments.length ? (t = g, h) : t;
        }, h.orient = function(g) {
          return arguments.length ? (r = g in r0 ? g + "" : gd, h) : r;
        }, h.ticks = function() {
          return arguments.length ? (c = l(arguments), h) : c;
        }, h.tickValues = function(g) {
          return arguments.length ? (d = g, h) : d;
        }, h.tickFormat = function(g) {
          return arguments.length ? (f = g, h) : f;
        }, h.tickSize = function(g) {
          var y = arguments.length;
          return y ? (i = +g, s = +arguments[y - 1], h) : i;
        }, h.innerTickSize = function(g) {
          return arguments.length ? (i = +g, h) : i;
        }, h.outerTickSize = function(g) {
          return arguments.length ? (s = +g, h) : s;
        }, h.tickPadding = function(g) {
          return arguments.length ? (a = +g, h) : a;
        }, h.tickSubdivide = function() {
          return arguments.length && h;
        }, h;
      };
      var gd = "bottom", r0 = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function i0(t, r, i) {
        t.attr("transform", function(s) {
          var a = r(s);
          return "translate(" + (isFinite(a) ? a : i(s)) + ",0)";
        });
      }
      function o0(t, r, i) {
        t.attr("transform", function(s) {
          var a = r(s);
          return "translate(0," + (isFinite(a) ? a : i(s)) + ")";
        });
      }
      n.svg.brush = function() {
        var t = Yt(y, "brushstart", "brush", "brushend"), r = null, i = null, s = [0, 0], a = [0, 0], c, d, f = !0, h = !0, g = uu[0];
        function y(x) {
          x.each(function() {
            var k = n.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", I).on("touchstart.brush", I), M = k.selectAll(".background").data([0]);
            M.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), k.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var L = k.selectAll(".resize").data(g, Ut);
            L.exit().remove(), L.enter().append("g").attr("class", function(Q) {
              return "resize " + Q;
            }).style("cursor", function(Q) {
              return s0[Q];
            }).append("rect").attr("x", function(Q) {
              return /[ew]$/.test(Q) ? -3 : null;
            }).attr("y", function(Q) {
              return /^[ns]/.test(Q) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), L.style("display", y.empty() ? "none" : null);
            var T = n.transition(k), O = n.transition(M), tt;
            r && (tt = Ul(r), O.attr("x", tt[0]).attr("width", tt[1] - tt[0]), w(T)), i && (tt = Ul(i), O.attr("y", tt[0]).attr("height", tt[1] - tt[0]), C(T)), _(T);
          });
        }
        y.event = function(x) {
          x.each(function() {
            var k = t.of(this, arguments), M = {
              x: s,
              y: a,
              i: c,
              j: d
            }, L = this.__chart__ || M;
            this.__chart__ = M, ss ? n.select(this).transition().each("start.brush", function() {
              c = L.i, d = L.j, s = L.x, a = L.y, k({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var T = oi(s, M.x), O = oi(a, M.y);
              return c = d = null, function(tt) {
                s = M.x = T(tt), a = M.y = O(tt), k({
                  type: "brush",
                  mode: "resize"
                });
              };
            }).each("end.brush", function() {
              c = M.i, d = M.j, k({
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
        function _(x) {
          x.selectAll(".resize").attr("transform", function(k) {
            return "translate(" + s[+/e$/.test(k)] + "," + a[+/^s/.test(k)] + ")";
          });
        }
        function w(x) {
          x.select(".extent").attr("x", s[0]), x.selectAll(".extent,.n>rect,.s>rect").attr("width", s[1] - s[0]);
        }
        function C(x) {
          x.select(".extent").attr("y", a[0]), x.selectAll(".extent,.e>rect,.w>rect").attr("height", a[1] - a[0]);
        }
        function I() {
          var x = this, k = n.select(n.event.target), M = t.of(x, arguments), L = n.select(x), T = k.datum(), O = !/^(n|s)$/.test(T) && r, tt = !/^(e|w)$/.test(T) && i, Q = k.classed("extent"), X = To(x), K, lt = n.mouse(x), mt, Tt = n.select(m(x)).on("keydown.brush", it).on("keyup.brush", ht);
          if (n.event.changedTouches ? Tt.on("touchmove.brush", _t).on("touchend.brush", yt) : Tt.on("mousemove.brush", _t).on("mouseup.brush", yt), L.interrupt().selectAll("*").interrupt(), Q)
            lt[0] = s[0] - lt[0], lt[1] = a[0] - lt[1];
          else if (T) {
            var wt = +/w$/.test(T), xt = +/^n/.test(T);
            mt = [s[1 - wt] - lt[0], a[1 - xt] - lt[1]], lt[0] = s[wt], lt[1] = a[xt];
          } else n.event.altKey && (K = lt.slice());
          L.style("pointer-events", "none").selectAll(".resize").style("display", null), n.select("body").style("cursor", k.style("cursor")), M({
            type: "brushstart"
          }), _t();
          function it() {
            n.event.keyCode == 32 && (Q || (K = null, lt[0] -= s[1], lt[1] -= a[1], Q = 2), Ft());
          }
          function ht() {
            n.event.keyCode == 32 && Q == 2 && (lt[0] += s[1], lt[1] += a[1], Q = 0, Ft());
          }
          function _t() {
            var Lt = n.mouse(x), Ht = !1;
            mt && (Lt[0] += mt[0], Lt[1] += mt[1]), Q || (n.event.altKey ? (K || (K = [(s[0] + s[1]) / 2, (a[0] + a[1]) / 2]), lt[0] = s[+(Lt[0] < K[0])], lt[1] = a[+(Lt[1] < K[1])]) : K = null), O && ot(Lt, r, 0) && (w(L), Ht = !0), tt && ot(Lt, i, 1) && (C(L), Ht = !0), Ht && (_(L), M({
              type: "brush",
              mode: Q ? "move" : "resize"
            }));
          }
          function ot(Lt, Ht, Jt) {
            var me = Ul(Ht), xe = me[0], Wn = me[1], Qn = lt[Jt], Vn = Jt ? a : s, fr = Vn[1] - Vn[0], Fn, dr;
            if (Q && (xe -= Qn, Wn -= fr + Qn), Fn = (Jt ? h : f) ? Math.max(xe, Math.min(Wn, Lt[Jt])) : Lt[Jt], Q ? dr = (Fn += Qn) + fr : (K && (Qn = Math.max(xe, Math.min(Wn, 2 * K[Jt] - Fn))), Qn < Fn ? (dr = Fn, Fn = Qn) : dr = Qn), Vn[0] != Fn || Vn[1] != dr)
              return Jt ? d = null : c = null, Vn[0] = Fn, Vn[1] = dr, !0;
          }
          function yt() {
            _t(), L.style("pointer-events", "all").selectAll(".resize").style("display", y.empty() ? "none" : null), n.select("body").style("cursor", null), Tt.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), X(), M({
              type: "brushend"
            });
          }
        }
        return y.x = function(x) {
          return arguments.length ? (r = x, g = uu[!r << 1 | !i], y) : r;
        }, y.y = function(x) {
          return arguments.length ? (i = x, g = uu[!r << 1 | !i], y) : i;
        }, y.clamp = function(x) {
          return arguments.length ? (r && i ? (f = !!x[0], h = !!x[1]) : r ? f = !!x : i && (h = !!x), y) : r && i ? [f, h] : r ? f : i ? h : null;
        }, y.extent = function(x) {
          var k, M, L, T, O;
          return arguments.length ? (r && (k = x[0], M = x[1], i && (k = k[0], M = M[0]), c = [k, M], r.invert && (k = r(k), M = r(M)), M < k && (O = k, k = M, M = O), (k != s[0] || M != s[1]) && (s = [k, M])), i && (L = x[0], T = x[1], r && (L = L[1], T = T[1]), d = [L, T], i.invert && (L = i(L), T = i(T)), T < L && (O = L, L = T, T = O), (L != a[0] || T != a[1]) && (a = [L, T])), y) : (r && (c ? (k = c[0], M = c[1]) : (k = s[0], M = s[1], r.invert && (k = r.invert(k), M = r.invert(M)), M < k && (O = k, k = M, M = O))), i && (d ? (L = d[0], T = d[1]) : (L = a[0], T = a[1], i.invert && (L = i.invert(L), T = i.invert(T)), T < L && (O = L, L = T, T = O))), r && i ? [[k, L], [M, T]] : r ? [k, M] : i && [L, T]);
        }, y.clear = function() {
          return y.empty() || (s = [0, 0], a = [0, 0], c = d = null), y;
        }, y.empty = function() {
          return !!r && s[0] == s[1] || !!i && a[0] == a[1];
        }, n.rebind(y, t, "on");
      };
      var s0 = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, uu = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], fu = It.format = Rs.timeFormat, bd = fu.utc, yd = bd("%Y-%m-%dT%H:%M:%S.%LZ");
      fu.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? du : yd;
      function du(t) {
        return t.toISOString();
      }
      du.parse = function(t) {
        var r = new Date(t);
        return isNaN(r) ? null : r;
      }, du.toString = yd.toString, It.second = br(function(t) {
        return new sn(Math.floor(t / 1e3) * 1e3);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), It.seconds = It.second.range, It.seconds.utc = It.second.utc.range, It.minute = br(function(t) {
        return new sn(Math.floor(t / 6e4) * 6e4);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), It.minutes = It.minute.range, It.minutes.utc = It.minute.utc.range, It.hour = br(function(t) {
        var r = t.getTimezoneOffset() / 60;
        return new sn((Math.floor(t / 36e5 - r) + r) * 36e5);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 36e5);
      }, function(t) {
        return t.getHours();
      }), It.hours = It.hour.range, It.hours.utc = It.hour.utc.range, It.month = br(function(t) {
        return t = It.day(t), t.setDate(1), t;
      }, function(t, r) {
        t.setMonth(t.getMonth() + r);
      }, function(t) {
        return t.getMonth();
      }), It.months = It.month.range, It.months.utc = It.month.utc.range;
      function hu(t, r, i) {
        function s(c) {
          return t(c);
        }
        s.invert = function(c) {
          return as(t.invert(c));
        }, s.domain = function(c) {
          return arguments.length ? (t.domain(c), s) : t.domain().map(as);
        };
        function a(c, d) {
          var f = c[1] - c[0], h = f / d, g = n.bisect(Xl, h);
          return g == Xl.length ? [r.year, na(c.map(function(y) {
            return y / 31536e6;
          }), d)[2]] : g ? r[h / Xl[g - 1] < Xl[g] / h ? g - 1 : g] : [l0, na(c, d)[2]];
        }
        return s.nice = function(c, d) {
          var f = s.domain(), h = ea(f), g = c == null ? a(h, 10) : typeof c == "number" && a(h, c);
          g && (c = g[0], d = g[1]);
          function y(_) {
            return !isNaN(_) && !c.range(_, as(+_ + 1), d).length;
          }
          return s.domain($l(f, d > 1 ? {
            floor: function(_) {
              for (; y(_ = c.floor(_)); ) _ = as(_ - 1);
              return _;
            },
            ceil: function(_) {
              for (; y(_ = c.ceil(_)); ) _ = as(+_ + 1);
              return _;
            }
          } : c));
        }, s.ticks = function(c, d) {
          var f = ea(s.domain()), h = c == null ? a(f, 10) : typeof c == "number" ? a(f, c) : !c.range && [{
            range: c
          }, d];
          return h && (c = h[0], d = h[1]), c.range(f[0], as(+f[1] + 1), d < 1 ? 1 : d);
        }, s.tickFormat = function() {
          return i;
        }, s.copy = function() {
          return hu(t.copy(), r, i);
        }, Zc(s, t);
      }
      function as(t) {
        return new Date(t);
      }
      var Xl = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], pu = [[It.second, 1], [It.second, 5], [It.second, 15], [It.second, 30], [It.minute, 1], [It.minute, 5], [It.minute, 15], [It.minute, 30], [It.hour, 1], [It.hour, 3], [It.hour, 6], [It.hour, 12], [It.day, 1], [It.day, 2], [It.week, 1], [It.month, 1], [It.month, 3], [It.year, 1]], a0 = fu.multi([[".%L", function(t) {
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
      }], ["%Y", Di]]), l0 = {
        range: function(t, r, i) {
          return n.range(Math.ceil(t / i) * i, +r, i).map(as);
        },
        floor: Ut,
        ceil: Ut
      };
      pu.year = It.year, It.scale = function() {
        return hu(n.scale.linear(), pu, a0);
      };
      var vd = pu.map(function(t) {
        return [t[0].utc, t[1]];
      }), c0 = bd.multi([[".%L", function(t) {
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
      }], ["%Y", Di]]);
      vd.year = It.year.utc, It.scale.utc = function() {
        return hu(n.scale.linear(), vd, c0);
      }, n.text = Pr(function(t) {
        return t.responseText;
      }), n.json = function(t, r) {
        return Ji(t, "application/json", u0, r);
      };
      function u0(t) {
        return JSON.parse(t.responseText);
      }
      n.html = function(t, r) {
        return Ji(t, "text/html", f0, r);
      };
      function f0(t) {
        var r = u.createRange();
        return r.selectNode(u.body), r.createContextualFragment(t.responseText);
      }
      n.xml = Pr(function(t) {
        return t.responseXML;
      }), e.exports ? e.exports = n : this.d3 = n;
    }).call(globalThis);
  })(Iu)), Iu.exports;
}
var f2 = u2();
const Nn = /* @__PURE__ */ c2(f2), d2 = { class: "row mb-3" }, h2 = { class: "col" }, p2 = {
  __name: "ForecastGraph",
  setup(e) {
    const { t: n } = pr({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), o = Kr(), l = yn(null), u = Ke(() => {
      const j = o.buckets;
      return o.bucketChanges, j;
    }), p = o.tableRows, m = q0(Nn);
    let b = null;
    const v = () => {
      clearTimeout(b), b = setTimeout(() => {
        et();
      }, 100);
    }, E = () => {
      if (!u.value || u.value.length === 0) return null;
      let j;
      if (p.includes("orderstotal3ago") || p.includes("ordersadjustment3ago") || p.includes("ordersadjustmentvalue3ago") || p.includes("ordersadjustmentvalue3ago"))
        return u.value[0].bucket;
      if (p.includes("orderstotal2ago") || p.includes("ordersadjustment2ago") || p.includes("ordersadjustmentvalue2ago") || p.includes("ordersadjustmentvalue2ago"))
        j = 2;
      else if (p.includes("orderstotal1ago") || p.includes("ordersadjustment1ago") || p.includes("ordersadjustmentvalue1ago") || p.includes("ordersadjustmentvalue1ago"))
        j = 1;
      else
        return window.currentbucket || u.value[0].bucket;
      let Z = null;
      for (const F of u.value)
        if (F.bucket === (window.currentbucket || u.value[0].bucket)) {
          Z = F;
          break;
        }
      if (!Z) return u.value[0].bucket;
      const $ = new Date(Z.startdate), D = new Date(Z.enddate), J = new Date(
        -365 * 24 * 3600 * 1e3 * j + Math.round(
          $.getTime() + (D.getTime() - $.getTime()) / 2
        )
      );
      for (const F of u.value) {
        const rt = new Date(F.startdate.substring(0, 10)), nt = new Date(F.enddate.substring(0, 10));
        if (J >= rt && J < nt)
          return F.bucket;
      }
      return u.value[0].bucket;
    }, A = (j) => window.grid && window.grid.formatNumber ? window.grid.formatNumber(j) : (j == null ? void 0 : j.toLocaleString()) || "", R = (j, Z) => {
      m.showTooltip(j, Z || Nn.event);
    }, S = (j) => {
      m.hideTooltip(j || Nn.event);
    }, W = (j) => {
      m.moveTooltip(j || Nn.event);
    }, et = () => {
      if (!u.value || !l.value || u.value.length === 0)
        return;
      const j = {
        top: 0,
        right: 130,
        bottom: 30,
        left: 50
      }, Z = l.value.clientWidth, $ = l.value.clientHeight || 400, D = Z - j.left - j.right, J = $ - j.top - j.bottom;
      if (D <= 0 || J <= 0) return;
      const F = E(), rt = [];
      let nt = 0, U = 0, G = !1;
      const dt = [];
      if (u.value.forEach((Yt, re) => {
        !G && Yt.bucket === F && (U -= parseInt(re), G = !0), G && (rt.push(Yt.bucket), nt = Math.max(Yt.bucket.length, nt), dt.push(Yt), window.currentbucket == Yt.bucket && (U += parseInt(re)));
      }), dt.length === 0) return;
      const st = Nn.scale.ordinal().domain(rt).rangeRoundBands([0, D], 0), at = st.rangeBand(), gt = Nn.scale.linear().rangeRound([J, 0]);
      Nn.select(l.value).selectAll("*").remove();
      const Mt = Nn.select(l.value).append("svg").attr("class", "graphcell").attr("width", D + j.left + j.right).attr("height", J + j.top + j.bottom).append("g").attr("transform", `translate(${j.left},${j.top})`);
      let Ct = 0, $t = 0;
      dt.forEach((Yt) => {
        const re = Yt.orderstotal || 0, Ee = Yt.ordersadjustment || 0, se = Yt.forecasttotal || 0;
        re + Ee > Ct && (Ct = re + Ee), se > Ct && (Ct = se), re < $t && ($t = re), se < $t && ($t = se);
      }), gt.domain([$t, Ct]);
      const Ut = gt(0);
      Mt.selectAll("g").data(dt).enter().append("g").attr("transform", (Yt) => `translate(${st(Yt.bucket)},0)`).each(function(Yt, re) {
        const Ee = Nn.select(this), se = Yt.ordersopen || 0;
        if (se > 0) {
          const ie = gt(se);
          Ee.append("rect").attr("width", at).attr("height", Ut - ie).attr("x", at / 2).attr("y", ie).style("fill", "var(--frepple-color-orders-open, #2B95EC)");
        }
        Ee.append("rect").attr("height", J).attr("width", at).attr("fill-opacity", 0).on("mouseenter", function(ie) {
          const Zt = re >= U ? `<div style="text-align:center"><strong>${ie.bucket}</strong></div>
               <table style="margin: 5px;">
                 <tr><td>${n("total orders")}</td><td style="text-align:right">${A(ie.orderstotal || 0)}</td></tr>
                 <tr><td>${n("open orders")}</td><td style="text-align:right">${A(ie.ordersopen || 0)}</td></tr>
                 <tr><td>${n("orders adjustment")}</td><td style="text-align:right">${ie.ordersadjustment === null || ie.ordersadjustment === void 0 ? "" : A(ie.ordersadjustment)}</td></tr>
                 <tr><td>${n("forecast baseline")}</td><td style="text-align:right">${A(ie.forecastbaseline || 0)}</td></tr>
                 <tr><td>${n("forecast override")}</td><td style="text-align:right">${!Object.prototype.hasOwnProperty.call(ie, "forecastoverride") || ie.forecastoverride === null || ie.forecastoverride === void 0 ? "" : A(ie.forecastoverride)}</td></tr>
                 <tr><td>${n("forecast total")}</td><td style="text-align:right">${A(ie.forecasttotal || 0)}</td></tr>
                 <tr><td>${n("forecast net")}</td><td style="text-align:right">${A(ie.forecastnet || 0)}</td></tr>
                 <tr><td>${n("forecast consumed")}</td><td style="text-align:right">${A(ie.forecastconsumed || 0)}</td></tr>
               </table>` : `<div style="text-align:center"><strong>${ie.bucket}</strong></div>
               <table style="margin: 5px;">
                 <tr><td>${n("total orders")}</td><td style="text-align:right">${A(ie.orderstotal || 0)}</td></tr>
                 <tr><td>${n("open orders")}</td><td style="text-align:right">${A(ie.ordersopen || 0)}</td></tr>
                 <tr><td>${n("orders adjustment")}</td><td style="text-align:right">${ie.ordersadjustment === null || ie.ordersadjustment === void 0 ? "" : A(ie.ordersadjustment)}</td></tr>
                 <tr><td>${n("past forecast")}</td><td style="text-align:right">${A(ie.forecasttotal || 0)}</td></tr>
               </table>`;
          R(Zt, Nn.event);
        }).on("mouseleave", function() {
          S(Nn.event);
        }).on("mousemove", function() {
          W(Nn.event);
        });
      });
      let ce = Nn.svg.line().x((Yt) => st(Yt.bucket) + at / 2).y((Yt) => gt(Math.max(0, (Yt.orderstotal || 0) + (Yt.ordersadjustment || 0))));
      Mt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-orders-total, #8BBA00)").attr("d", ce(dt)), ce = Nn.svg.line().x((Yt) => st(Yt.bucket) + at / 2).y((Yt, re) => gt(re >= U && Yt.forecasttotal || 0)), Mt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-forecast, #FF0000)").attr("d", ce(dt)), ce = Nn.svg.line().x((Yt) => st(Yt.bucket) + at / 2).y((Yt, re) => gt(re < U && Yt.forecasttotal || 0)), Mt.append("svg:path").attr("class", "graphline").attr("stroke", "var(--frepple-color-forecast-past, #FF7B00)").attr("d", ce(dt));
      const Ge = Nn.svg.axis().scale(gt).orient("left").tickFormat(Nn.format("s"));
      Mt.append("g").attr("class", "y axis").call(Ge);
      const _e = Math.ceil(
        dt.length / D * nt * 10
      ), Qt = [];
      dt.forEach((Yt, re) => {
        re % _e === 0 && Qt.push(Yt.bucket);
      });
      const fe = Nn.svg.axis().scale(st).tickValues(Qt).orient("bottom");
      Mt.append("g").attr("class", "x axis").attr("transform", `translate(0,${J})`).call(fe);
      const Me = Mt.append("g"), Ft = [
        [n("open orders"), "var(--frepple-color-orders-open, #2B95EC)", 1],
        [n("total orders"), "var(--frepple-color-orders-total, #8BBA00)", 0],
        [n("forecast total"), "var(--frepple-color-forecast, #FF0000)", 5],
        [n("past forecast"), "var(--frepple-color-forecast-past, #FF7B00)", 6]
      ];
      let ge = 0;
      Ft.forEach((Yt) => {
        Me.append("rect").attr("x", D + 82).attr("width", 18).attr("height", 18).style("fill", Yt[1]).attr("transform", `translate(0,${ge * 20 + 10})`), Me.append("text").attr("x", D + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(Yt[0]).attr("transform", `translate(0,${ge * 20 + 10})`), ge += 1;
      });
    };
    return ps(
      u,
      () => {
        Za(() => {
          et();
        });
      },
      { deep: !0 }
    ), sl(() => {
      window.addEventListener("resize", v), Za(() => {
        et();
      });
    }), Zh(() => {
      window.removeEventListener("resize", v), b && clearTimeout(b);
    }), (j, Z) => (vt(), St("div", d2, [
      B("div", h2, [
        B("div", {
          id: "forecastgraph",
          ref_key: "graphContainer",
          ref: l,
          style: { height: "250px" },
          class: "forecast-graph-container"
        }, null, 512)
      ])
    ]));
  }
}, m2 = { class: "row mb-3" }, g2 = { class: "col" }, b2 = {
  class: "card",
  id: "forecastgrid",
  style: { "background-color": "transparent" }
}, y2 = { class: "forecast-grid-container" }, v2 = {
  class: "pull-left",
  style: { "border-top-left-radius": "6px", "border-bottom-left-radius": "6px" }
}, _2 = {
  class: "table-sm table-hover",
  id: "forecasttabletags"
}, w2 = {
  key: 0,
  style: { "white-space": "nowrap", "text-transform": "capitalize" }
}, E2 = {
  key: 1,
  style: { "white-space": "nowrap", "text-transform": "capitalize" }
}, S2 = {
  id: "forecasttable",
  name: "forecasttable",
  class: "scrollbar",
  style: { "overflow-x": "scroll", "border-top-right-radius": "6px", "border-bottom-right-radius": "6px" }
}, x2 = {
  class: "table-sm table-hover",
  id: "fforecasttable"
}, k2 = {
  class: "thead-default",
  id: "fforecasttablehead"
}, C2 = { id: "row0" }, M2 = { id: "forecasttablebody" }, A2 = ["data-index", "data-measure", "value", "tabindex", "onInput", "onFocus"], T2 = {
  key: 1,
  class: "text-center text-nowrap"
}, R2 = {
  key: 0,
  class: "red"
}, P2 = { key: 1 }, O2 = ["href"], N2 = {
  key: 3,
  class: "fa fa-warning text-danger"
}, I2 = {
  __name: "ForecastTable",
  setup(e) {
    const { t: n } = pr({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), o = Kr(), l = window.grid.formatNumber, u = Ke(() => o.buckets), p = o.measures, m = n("Demand outlier"), b = Ke(() => {
      if (!u.value) return [];
      const U = o.getBucketIndexFromName(o.currentBucketName) || 0;
      return u.value.slice(U);
    }), v = Ke(() => u.value ? (o.setPreselectedBucketIndexes(), o.preselectedBucketIndexes) : []), E = (U) => U ? new Date(U).toLocaleDateString() : "", A = (U, G) => {
      const dt = p[G];
      if (!dt) return;
      const st = o.getBucketIndexFromName(U.bucket);
      let at, gt, Mt;
      if (dt.name.endsWith("1ago")) {
        const Ct = o.getBucket(st, 1);
        if (Ct >= 0 && u.value[Ct]) {
          const $t = o.getBaseMeasureName(dt.name);
          at = u.value[Ct][$t], gt = Ct, Mt = u.value[Ct].outlier;
        }
      } else if (dt.name.endsWith("2ago")) {
        const Ct = o.getBucket(st, 2);
        if (Ct >= 0 && u.value[Ct]) {
          const $t = o.getBaseMeasureName(dt.name);
          at = u.value[Ct][$t], gt = Ct, Mt = u.value[Ct].outlier;
        }
      } else if (dt.name.endsWith("3ago")) {
        const Ct = o.getBucket(st, 3);
        if (Ct >= 0 && u.value[Ct]) {
          const $t = o.getBaseMeasureName(dt.name);
          at = u.value[Ct][$t], gt = Ct, Mt = u.value[Ct].outlier;
        }
      } else
        at = U[G], gt = st, Mt = U.outlier;
      return { value: at, idx: gt, outlier: Mt };
    }, R = (U, G) => {
      const dt = o.getBucketIndexFromName(U);
      o.setEditFormValues(
        "startDate",
        u.value[dt].startdate.split(" ")[0]
      ), o.setEditFormValues(
        "endDate",
        u.value[dt].enddate.split(" ")[0]
      ), o.setEditFormValues("selectedMeasure", p[G]), o.setEditFormValues("mode", "set"), o.setEditFormValues("setTo", u.value[dt][G]), o.setPreselectedBucketIndexes();
    }, S = (U, G) => {
      if ($(U.bucket, G))
        return o.bucketChanges[o.getBucketIndexFromName(U.bucket)][G];
      const dt = A(
        U,
        G,
        b.value.indexOf(U)
      );
      return (dt == null ? void 0 : dt.value) ?? null;
    }, W = (U, G) => U == null ? "" : G.formatter === "currency" ? `${o.currency[0] || ""}${l(U, 0)}${o.currency[1] || ""}` : l(U), et = (U) => U.includes("backlog"), j = (U, G) => A(
      U,
      G,
      b.value.indexOf(U)
    ).outlier === 1, Z = (U, G) => o.editForm.selectedMeasure ? v.value.indexOf(o.getBucketIndexFromName(U)) > -1 && G === o.editForm.selectedMeasure.name : !1, $ = (U, G) => {
      if (!o.editForm.selectedMeasure) return !1;
      const dt = o.getBucketIndexFromName(U).toString();
      return Object.keys(o.bucketChanges).includes(dt) && o.bucketChanges[dt][G] !== void 0;
    }, D = (U, G) => {
      var at;
      const dt = S(G, U);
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
      ].includes((at = p[U]) == null ? void 0 : at.name);
    }, J = (U, G) => {
      if (!u.value) return "#";
      const dt = encodeURIComponent(o.item.Name || "All items"), st = encodeURIComponent(o.location.Name || "All locations"), at = encodeURIComponent(
        o.customer.Name || "Generic customer"
      );
      let gt = G.startdate.split("-"), Mt = G.enddate.split("-");
      return U.endsWith("1ago") ? (gt[0] = parseInt(gt[0]) - 1, Mt[0] = parseInt(Mt[0]) - 1) : U.endsWith("2ago") ? (gt[0] = parseInt(gt[0]) - 2, Mt[0] = parseInt(Mt[0]) - 2) : U.endsWith("3ago") && (gt[0] = parseInt(gt[0]) - 3, Mt[0] = parseInt(Mt[0]) - 3), gt = gt.join("-"), Mt = Mt.join("-"), `${window.url_prefix || ""}/forecast/demand/?noautofilter&item__name__ico=${dt}&location__name__ico=${st}&customer__name__ico=${at}&due__gte=${gt}&due__lt=${Mt}`;
    }, F = cf((U, G, dt) => {
      o.setEditFormValues("mode", "set"), o.setEditFormValues("setTo", dt), o.applyForecastChanges();
    }, 300), rt = (U, G, dt) => {
      const st = dt.target.value;
      F(U, G, st);
    };
    ps(
      () => JSON.stringify(o.bucketChanges),
      () => {
        Za(() => {
          document.querySelectorAll("input.ng-dirty").forEach((G) => {
            const dt = G.getAttribute("data-index"), st = G.getAttribute("data-measure");
            dt && st && o.bucketChanges[o.getBucketIndexFromName(
              b.value[dt].bucket
            )] && (G.value = o.bucketChanges[o.getBucketIndexFromName(
              b.value[dt].bucket
            )][st] || G.value);
          });
        });
      }
    );
    const nt = (U) => {
      var dt;
      const G = (dt = U.target.closest("a")) == null ? void 0 : dt.getAttribute("href");
      G && (window.location.href = G);
    };
    return (U, G) => {
      const dt = al("tooltip");
      return vt(), St("div", m2, [
        B("div", g2, [
          B("div", b2, [
            B("div", y2, [
              B("div", v2, [
                B("table", _2, [
                  G[1] || (G[1] = B("thead", { class: "thead-default" }, [
                    B("tr", null, [
                      B("th", { style: { "background-color": "var(--bs-card-cap-bg)", "border-top-left-radius": "6px" } }, "   ")
                    ])
                  ], -1)),
                  B("tbody", null, [
                    (vt(!0), St(en, null, nr(q(o).tableRows, (st) => (vt(), St("tr", { key: st }, [
                      q(p)[st].mode_future !== "edit" ? (vt(), St("td", w2, Et(q(p)[st].label || st), 1)) : (vt(), St("td", E2, [
                        He(Et(q(p)[st].label || st) + " ", 1),
                        G[0] || (G[0] = B("input", {
                          style: { width: "0" },
                          class: "invisible"
                        }, null, -1))
                      ]))
                    ]))), 128))
                  ])
                ])
              ]),
              B("form", S2, [
                B("table", x2, [
                  B("thead", k2, [
                    B("tr", C2, [
                      (vt(!0), St(en, null, nr(b.value, (st, at) => hr((vt(), St("th", {
                        key: at,
                        class: "text-center text-nowrap",
                        style: { "background-color": "var(--bs-card-cap-bg)" }
                      }, [
                        He(Et(st.bucket), 1)
                      ])), [
                        [
                          dt,
                          `${E(st.startdate)} - ${E(st.enddate)}`
                        ]
                      ])), 128))
                    ])
                  ]),
                  B("tbody", M2, [
                    (vt(!0), St(en, null, nr(q(o).tableRows, (st, at) => (vt(), St("tr", { key: at }, [
                      (vt(!0), St(en, null, nr(b.value, (gt, Mt) => (vt(), St("td", { key: Mt }, [
                        A(gt, st) !== void 0 ? (vt(), St(en, { key: 0 }, [
                          q(p)[st].mode_future === "edit" ? (vt(), St(en, { key: 0 }, [
                            B("input", {
                              class: Un([{
                                "edit-cell": Z(gt.bucket, st),
                                "ng-dirty": $(gt.bucket, st)
                              }, "smallpadding"]),
                              "data-index": Mt,
                              "data-measure": q(o).getBaseMeasureName(st),
                              type: "number",
                              value: S(gt, st),
                              tabindex: at,
                              onInput: (Ct) => rt(gt, st, Ct),
                              onFocus: (Ct) => R(gt.bucket, st)
                            }, null, 42, A2),
                            G[2] || (G[2] = B("br", null, null, -1))
                          ], 64)) : (vt(), St("div", T2, [
                            et(st) && S(gt, st) > 0 ? (vt(), St("span", R2, Et(W(
                              S(gt, st),
                              q(p)[st]
                            )), 1)) : (vt(), St("span", P2, Et(W(
                              S(gt, st),
                              q(p)[st]
                            )), 1)),
                            D(st, gt) ? (vt(), St("a", {
                              key: 2,
                              href: J(st, gt),
                              onClick: af(nt, ["prevent", "stop"])
                            }, [...G[3] || (G[3] = [
                              B("span", { class: "ps-1 fa fa-caret-right" }, null, -1)
                            ])], 8, O2)) : ee("", !0),
                            j(gt, st) ? hr((vt(), St("span", N2, null, 512)), [
                              [dt, q(m)]
                            ]) : ee("", !0)
                          ]))
                        ], 64)) : (vt(), St(en, { key: 1 }, [], 64))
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
}, L2 = {
  class: "row mb-3",
  "data-ng-show": "showtab=='forecast'"
}, D2 = { class: "col-12 col-lg-auto mb-3" }, F2 = { class: "col-12 col-lg-auto mb-3" }, U2 = {
  __name: "ForecastTab",
  setup(e) {
    return (n, o) => (vt(), St("div", null, [
      Ri(p2),
      Ri(I2),
      B("div", L2, [
        B("div", D2, [
          Ri(zw)
        ]),
        B("div", F2, [
          Ri(l2)
        ])
      ])
    ]));
  }
}, $2 = {
  id: "commentsdata",
  class: "clear"
}, z2 = { class: "row" }, B2 = { class: "col" }, j2 = { style: { clear: "both" } }, q2 = ["value"], H2 = ["value"], W2 = ["value"], V2 = ["value"], K2 = ["placeholder"], Y2 = { key: 0 }, G2 = ["id"], X2 = { class: "text-capitalize" }, J2 = { class: "float_right" }, Q2 = {
  __name: "CommentsTab",
  setup(e) {
    const { t: n } = pr({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), o = Kr();
    function l() {
      return o.comments;
    }
    function u(b) {
      o.setCommentType(b);
    }
    const p = cf(() => {
      o.updateCommentContent(o.newComment);
    }, 300), m = (b) => {
      const v = b.split(" ");
      return v[0] = (v[0] === "itemlocation" ? n("item-location") : n(v[0])) + ":", v.join(" ");
    };
    return (b, v) => (vt(), St("div", $2, [
      B("div", z2, [
        B("div", B2, [
          B("div", j2, [
            B("input", {
              type: "submit",
              role: "button",
              id: "commentitem",
              value: q(n)("new item comment"),
              onClick: v[0] || (v[0] = (E) => u("item")),
              "aria-disabled": "false",
              class: Un([q(o).commentType === "item" ? "active" : "inactive", "btn btn-primary text-capitalize me-1"])
            }, null, 10, q2),
            B("input", {
              type: "submit",
              role: "button",
              id: "commentitemlocation",
              value: q(n)("new item-location comment"),
              onClick: v[1] || (v[1] = (E) => u("itemlocation")),
              "aria-disabled": "false",
              class: Un([
                q(o).commentType === "itemlocation" ? "active" : "inactive",
                "btn btn-primary text-capitalize me-1"
              ])
            }, null, 10, H2),
            B("input", {
              type: "submit",
              role: "button",
              id: "commentlocation",
              value: q(n)("new location comment"),
              onClick: v[2] || (v[2] = (E) => u("location")),
              "aria-disabled": "false",
              class: Un([q(o).commentType === "location" ? "active" : "inactive", "btn btn-primary text-capitalize me-1"])
            }, null, 10, W2),
            B("input", {
              type: "submit",
              role: "button",
              id: "commentcustomer",
              value: q(n)("new customer comment"),
              onClick: v[3] || (v[3] = (E) => u("customer")),
              "aria-disabled": "false",
              class: Un([q(o).commentType === "customer" ? "active" : "inactive", "btn btn-primary text-capitalize me-1"])
            }, null, 10, V2),
            hr(B("textarea", {
              class: "form-control mt-2 mb-2",
              style: { resize: "vertical", width: "100%" },
              id: "newcomment",
              rows: "5",
              "onUpdate:modelValue": v[4] || (v[4] = (E) => q(o).newComment = E),
              onInput: v[5] || (v[5] = (...E) => q(p) && q(p)(...E)),
              placeholder: q(n)("Enter your comment here...")
            }, "          ", 40, K2), [
              [tp, q(o).commentType],
              [_0, q(o).newComment]
            ]),
            v[7] || (v[7] = B("br", null, null, -1)),
            l().length > 0 ? (vt(), St("div", Y2, [
              (vt(!0), St(en, null, nr(l(), (E, A) => (vt(), St("div", {
                id: "pastcomments" + A,
                key: A
              }, [
                v[6] || (v[6] = B("hr", null, null, -1)),
                B("h3", X2, Et(E.user) + " - " + Et(m(E.type)), 1),
                B("span", J2, Et(q(B0)(E.lastmodified)) + " " + Et(q(j0)(E.lastmodified)), 1),
                B("pre", null, Et(E.comment), 1)
              ], 8, G2))), 128))
            ])) : ee("", !0)
          ])
        ])
      ])
    ]));
  }
}, Z2 = { class: "row align-items-center" }, tE = { class: "col-auto" }, eE = { class: "form-inline" }, nE = ["disabled"], rE = ["disabled"], iE = { class: "col" }, oE = { key: 0 }, sE = { key: 1 }, aE = ["href"], lE = { key: 2 }, cE = ["href"], uE = { key: 3 }, fE = ["href"], dE = {
  id: "tabs",
  class: "col-auto form-inline"
}, hE = { class: "nav nav-tabs" }, pE = { class: "tab-content mt-3 mb-3" }, mE = {
  __name: "ForcastDetails",
  setup(e) {
    const { t: n } = pr({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), o = Kr(), l = Ke(() => window.database);
    function u() {
      o.hasChanges && o.saveForecastChanges();
    }
    function p() {
      o.hasChanges && o.undo();
    }
    return (m, b) => {
      const v = al("tooltip");
      return vt(), St("div", null, [
        B("div", Z2, [
          B("div", tE, [
            B("div", eE, [
              hr((vt(), St("button", {
                id: "save",
                class: Un(["btn btn-primary me-1 text-capitalize", q(o).hasChanges ? "btn-danger" : ""]),
                onClick: b[0] || (b[0] = (E) => u()),
                disabled: !q(o).hasChanges
              }, [
                He(Et(q(n)("save")), 1)
              ], 10, nE)), [
                [v, q(n)("Save changes")]
              ]),
              hr((vt(), St("button", {
                id: "undo",
                class: Un(["btn btn-primary text-capitalize", q(o).hasChanges ? "btn-danger" : ""]),
                onClick: b[1] || (b[1] = (E) => p()),
                disabled: !q(o).hasChanges
              }, [
                He(Et(q(n)("Undo")), 1)
              ], 10, rE)), [
                [v, q(n)("Undo changes")]
              ])
            ])
          ]),
          B("div", iE, [
            (vt(!0), St(en, null, nr(q(o).currentSequence, (E, A) => (vt(), St("h1", {
              class: "d-inline",
              key: E
            }, [
              A > 0 ? (vt(), St("span", oE, " - ")) : ee("", !0),
              E === "I" ? (vt(), St("span", sE, [
                He(Et(q(o).item.Name) + Et(q(o).item.Description ? " (" + q(o).item.Description + ")" : "") + " ", 1),
                B("a", {
                  href: "/" + l.value + "/detail/input/item/" + q(o).item.Name + "/",
                  "onclick.stop": ""
                }, [...b[5] || (b[5] = [
                  B("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, aE)
              ])) : ee("", !0),
              E === "L" ? (vt(), St("span", lE, [
                He(Et(q(o).location.Name) + Et(q(o).location.Description ? " (" + q(o).location.Description + ")" : "") + " ", 1),
                B("a", {
                  href: "/" + l.value + "/detail/input/location/" + q(o).location.Name + "/",
                  "onclick.stop": ""
                }, [...b[6] || (b[6] = [
                  B("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, cE)
              ])) : ee("", !0),
              E === "C" ? (vt(), St("span", uE, [
                He(Et(q(o).customer.Name) + Et(q(o).customer.Description ? " (" + q(o).customer.Description + ")" : "") + " ", 1),
                B("a", {
                  href: "/" + l.value + "/detail/input/customer/" + q(o).customer.Name + "/",
                  "onclick.stop": ""
                }, [...b[7] || (b[7] = [
                  B("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, fE)
              ])) : ee("", !0)
            ]))), 128))
          ]),
          B("div", dE, [
            B("ul", hE, [
              B("li", {
                class: "nav-item",
                id: "attributestab",
                role: "presentation",
                onClick: b[2] || (b[2] = (E) => q(o).setShowTab("attributes"))
              }, [
                B("a", {
                  class: Un([[
                    "text-capitalize",
                    { "nav-link": !0, active: q(o).showTab === "attributes" }
                  ], "text-capitalize nav-link"])
                }, [
                  B("span", null, Et(q(n)("attributes")), 1)
                ], 2)
              ]),
              B("li", {
                class: "nav-item",
                id: "forecasttab",
                role: "presentation",
                onClick: b[3] || (b[3] = (E) => q(o).setShowTab("forecast"))
              }, [
                B("a", {
                  class: Un([[
                    "text-capitalize",
                    { "nav-link": !0, active: q(o).showTab === "forecast" }
                  ], "text-capitalize nav-link"])
                }, [
                  B("span", null, Et(q(n)("forecast")), 1)
                ], 2)
              ]),
              B("li", {
                class: "nav-item",
                id: "commentstab",
                role: "presentation",
                onClick: b[4] || (b[4] = (E) => q(o).setShowTab("comments"))
              }, [
                B("a", {
                  class: Un([[
                    "text-capitalize",
                    { "nav-link": !0, active: q(o).showTab === "comments" }
                  ], "text-capitalize nav-link"])
                }, [
                  B("span", null, Et(q(n)("comments")), 1)
                ], 2)
              ])
            ])
          ])
        ]),
        B("div", pE, [
          q(o).showTab === "attributes" ? (vt(), Hr(fw, { key: 0 })) : ee("", !0),
          q(o).showTab === "forecast" ? (vt(), Hr(U2, { key: 1 })) : ee("", !0),
          q(o).showTab === "comments" ? (vt(), Hr(Q2, { key: 2 })) : ee("", !0)
        ])
      ]);
    };
  }
}, gE = { class: "modal-dialog modal-dialog-centered" }, bE = { class: "modal-content" }, yE = { class: "modal-header bg-danger" }, vE = { class: "modal-title" }, _E = {
  class: "modal-body",
  style: { "max-height": "350px", overflow: "auto" }
}, wE = {
  key: 0,
  class: "mb-3"
}, EE = { class: "mb-0" }, SE = {
  key: 1,
  class: "mt-3"
}, xE = { class: "modal-footer" }, kE = {
  key: 1,
  class: "modal-backdrop fade show"
}, CE = {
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
      validator: (e) => ["error", "warning", "info"].includes(e)
    }
  },
  emits: ["update:modelValue", "close"],
  setup(e, { emit: n }) {
    const o = e, l = n, u = Ke({
      get: () => o.modelValue,
      set: (b) => l("update:modelValue", b)
    }), p = () => {
      u.value = !1, l("close");
    }, m = (b) => {
      b.target === b.currentTarget && p();
    };
    return (b, v) => (vt(), St("div", null, [
      u.value ? (vt(), St("div", {
        key: 0,
        class: "modal fade show",
        style: { display: "block", "z-index": "10000" },
        tabindex: "-1",
        role: "dialog",
        onClick: m
      }, [
        B("div", gE, [
          B("div", bE, [
            B("div", yE, [
              B("h5", vE, Et(e.title), 1),
              B("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                onClick: p
              })
            ]),
            B("div", _E, [
              e.message ? (vt(), St("div", wE, [
                B("p", EE, Et(e.message), 1)
              ])) : ee("", !0),
              e.details ? (vt(), St("div", SE, Et(e.details), 1)) : ee("", !0),
              $n(b.$slots, "content")
            ]),
            B("div", xE, [
              $n(b.$slots, "actions", {}, () => [
                B("button", {
                  type: "button",
                  class: "btn btn-primary",
                  onClick: p
                }, " Close ")
              ])
            ])
          ])
        ])
      ])) : ee("", !0),
      u.value ? (vt(), St("div", kE)) : ee("", !0)
    ]));
  }
}, ME = { class: "row mb-3" }, AE = { class: "row mb-3" }, TE = {
  __name: "App",
  setup(e) {
    const { t: n } = pr(), o = Kr(), l = Ke({
      get: () => !!o.error && o.error.showError,
      set: (u) => {
        u || (o.error = {
          showError: !1,
          message: "",
          details: "",
          type: "error",
          title: ""
        });
      }
    });
    return (u, p) => {
      var m, b, v, E, A;
      return vt(), St("main", null, [
        B("div", null, [
          B("div", ME, [
            Ri(J3)
          ]),
          B("div", AE, [
            Ri(mE)
          ]),
          Ri(CE, {
            modelValue: l.value,
            "onUpdate:modelValue": p[0] || (p[0] = (R) => l.value = R),
            title: ((m = q(o).error) == null ? void 0 : m.title) || q(n)("Error"),
            message: ((b = q(o).error) == null ? void 0 : b.message) || "",
            details: ((v = q(o).error) == null ? void 0 : v.details) || "",
            type: ((E = q(o).error) == null ? void 0 : E.type) || "error",
            "show-details": !!((A = q(o).error) != null && A.details)
          }, null, 8, ["modelValue", "title", "message", "details", "type", "show-details"])
        ])
      ]);
    };
  }
}, RE = { show: 500, hide: 100 };
function Mm(e) {
  return typeof e == "string" ? { title: e } : { ...e || {} };
}
function Am(e, n) {
  return n.title ?? e.getAttribute("data-bs-title") ?? e.getAttribute("title") ?? "";
}
function Tm(e, n) {
  if (e.hasAttribute("data-bs-delay"))
    try {
      return JSON.parse(e.getAttribute("data-bs-delay"));
    } catch {
    }
  return n.delay !== void 0 ? n.delay : { ...RE };
}
function Rm(e, n) {
  const o = Mm(n);
  return JSON.stringify([
    Am(e, o),
    o.placement ?? e.getAttribute("data-bs-placement") ?? "top",
    o.trigger ?? "hover",
    Tm(e, o),
    o.html ?? e.getAttribute("data-bs-html") ?? "false"
  ]);
}
function PE(e, n) {
  const o = Mm(n), l = Am(e, o);
  l && e.setAttribute("data-bs-title", l);
  const u = e.getAttribute("data-bs-html");
  return window.bootstrap.Tooltip.getOrCreateInstance(e, {
    container: "body",
    trigger: o.trigger ?? "hover",
    placement: o.placement ?? e.getAttribute("data-bs-placement") ?? "top",
    delay: Tm(e, o),
    html: o.html ?? u === "true"
  });
}
function OE(e) {
  return e == null || e === !1 ? !1 : typeof e == "string" ? e !== "" : e.title !== null && e.title !== void 0 && e.title !== "";
}
function NE(e) {
  return Pm(e).some(
    (n) => n.classList.contains("show") || n.getAttribute("aria-expanded") === "true"
  );
}
function Kh(e, n) {
  var l;
  const o = window.bootstrap.Tooltip.getInstance(e);
  if (o && o.dispose(), e.removeAttribute("data-bs-original-title"), !OE(n)) {
    e._vTooltipSig = null;
    return;
  }
  PE(e, n), NE(e) && ((l = window.bootstrap.Tooltip.getInstance(e)) == null || l.disable()), e._vTooltipSig = Rm(e, n);
}
function Pm(e) {
  var n;
  return (n = e.matches) != null && n.call(e, '[data-bs-toggle="dropdown"]') ? [e] : [...e.querySelectorAll('[data-bs-toggle="dropdown"]')];
}
function Yh(e) {
  const n = Pm(e);
  if (!n.length)
    return null;
  const o = () => {
    const u = window.bootstrap.Tooltip.getInstance(e);
    u && (u.hide(), u.disable());
  }, l = () => {
    var u;
    (u = window.bootstrap.Tooltip.getInstance(e)) == null || u.enable();
  };
  return n.forEach((u) => {
    u.addEventListener("show.bs.dropdown", o), u.addEventListener("hide.bs.dropdown", l);
  }), () => {
    n.forEach((u) => {
      u.removeEventListener("show.bs.dropdown", o), u.removeEventListener("hide.bs.dropdown", l);
    });
  };
}
function Lu(e) {
  typeof e._vTooltipDropdownCleanup == "function" && (e._vTooltipDropdownCleanup(), e._vTooltipDropdownCleanup = null);
}
const IE = {
  mounted(e, n) {
    window.bootstrap && (Kh(e, n.value), Lu(e), e._vTooltipDropdownCleanup = Yh(e));
  },
  updated(e, n) {
    window.bootstrap && (Rm(e, n.value) !== e._vTooltipSig && Kh(e, n.value), Lu(e), e._vTooltipDropdownCleanup = Yh(e));
  },
  unmounted(e) {
    if (Lu(e), !window.bootstrap) return;
    const n = window.bootstrap.Tooltip.getInstance(e);
    n && n.dispose(), e._vTooltipSig = null;
  }
}, LE = { style: { "text-align": "center" } }, Du = 100, DE = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const n = yn(null);
    function o() {
      return typeof window > "u" ? 345 : Math.max(Du, Math.min(345, window.innerHeight - 340));
    }
    const l = yn(o());
    let u = !1, p = 0, m = 0;
    function b(R) {
      u = !0, p = R.clientY, m = l.value;
      try {
        R.target.setPointerCapture(R.pointerId);
      } catch {
      }
      R.preventDefault();
    }
    function v(R) {
      if (!u) return;
      const S = m + (R.clientY - p);
      l.value = Math.max(Du, S), Za(() => {
        const W = window.jQuery;
        let et = W(window).height() - W("#content-main").offset().top - 40;
        et < 200 && (et = 200), W("#grid").setGridHeight(et);
      });
    }
    function E() {
      u = !1;
    }
    function A() {
      l.value > window.innerHeight - 350 && (l.value = Math.max(Du, window.innerHeight - 350));
    }
    return sl(() => {
      window.addEventListener("pointermove", v), window.addEventListener("pointerup", E), window.addEventListener("resize", A);
    }), sf(() => {
      window.removeEventListener("pointermove", v), window.removeEventListener("pointerup", E), window.removeEventListener("resize", A);
    }), (R, S) => (vt(), Hr(q(x0), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "help-url": "user-interface/plan-analysis/supply-path-where-used.html"
    }, {
      "before-table": Kn(() => [
        B("div", {
          ref_key: "graphHost",
          ref: n,
          "data-d3-path": "",
          id: "svggraph",
          style: Qa({
            clear: "both",
            height: l.value + "px",
            overflow: "hidden"
          })
        }, null, 4),
        B("div", LE, [
          B("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: b
          }, null, 32)
        ]),
        S[0] || (S[0] = B("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
};
function FE(e) {
  if (e)
    try {
      if (typeof e.matches == "function" && e.matches("#graph,[data-d3-single]"))
        return e;
      if (typeof e.querySelector == "function") {
        const n = e.querySelector("#graph,[data-d3-single]");
        if (n) return n;
      }
    } catch {
    }
  return typeof document < "u" ? document.getElementById("graph") : null;
}
function kf() {
  return typeof window < "u" && window.jQuery ? window.jQuery : null;
}
function UE(e, n, o) {
  const l = kf();
  let u = 0, p = 0;
  if (e && (u = e.clientWidth || 0, p = e.clientHeight || 0), (!u || !p) && l)
    try {
      !u && n && (u = l(n).width() || 0), !p && o && (p = l(o).height() || 0);
    } catch {
    }
  return { width: u, height: p };
}
function $E(e, n) {
  if (e && typeof e.querySelector == "function") {
    const l = e.querySelector(n);
    if (l && l.clientWidth) return l.clientWidth;
    if (e.clientWidth) return e.clientWidth;
  }
  const o = kf();
  if (o)
    try {
      const l = o(n).width();
      if (l) return l;
    } catch {
    }
  return 0;
}
function zE({ hostEl: e, singleEl: n, single: o }) {
  if (o) return n ? [n] : [];
  const l = kf(), u = e || (typeof document < "u" ? document : null);
  if (l && u)
    try {
      if (u === document) return l("#grid").find(".graph").toArray();
      const p = l(u).find(".graph").toArray();
      if (p.length) return p;
    } catch {
    }
  return u && typeof u.querySelectorAll == "function" ? Array.from(u.querySelectorAll(".graph")) : [];
}
function Om(e) {
  const n = e || (typeof document < "u" ? document : null);
  if (!(!n || typeof n.querySelectorAll != "function"))
    try {
      n.querySelectorAll("svg").forEach((o) => o.remove());
    } catch {
    }
}
const BE = {
  key: 0,
  class: "text-center mt-5"
}, jE = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, qE = {
  __name: "PathReportView",
  setup(e) {
    function n({ prefix: E = "", d3: A = null } = {}) {
      const R = A;
      let S = [], W = [], et = {}, j = {}, Z = {}, $ = {}, D = 0, J = 0, F = 150, rt = null, nt = null, U = null, G = null, dt = null, st = null, at = null, gt = null, Mt = null, Ct = { translate: [0, 0], scale: 1 }, $t = null, Ut = null, ce = null, Ge = null, _e = !1;
      const Qt = {}, fe = {}, Me = {};
      let Ft = null;
      function ge() {
        if (typeof document > "u" || document.getElementById("frepple-path-styles")) return;
        const V = document.createElement("style");
        V.id = "frepple-path-styles", V.textContent = `
#svggraph {
  background-color: var(--bs-card-bg);
  cursor: default;
  user-select: none;
}
#svggraph svg {
  cursor: move;
}
#svggraph text.id {
  pointer-events: none;
  text-anchor: middle;
  fill: #fff;
  font-weight: 600;
  letter-spacing: 0.01em;
}
#svggraph g.node-routing text.id,
#svggraph g.node-alternate text.id,
#svggraph g.node-split text.id {
  font-weight: 700;
  paint-order: stroke;
  stroke: rgba(15, 23, 42, 0.55);
  stroke-width: 2.5px;
  stroke-linejoin: round;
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
`, document.head.appendChild(V);
      }
      const Yt = () => {
        var V, ct;
        if (Ft) {
          if ((V = Ft.matches) != null && V.call(Ft, "#svggraph,[data-d3-single]")) return Ft;
          const pt = (ct = Ft.querySelector) == null ? void 0 : ct.call(Ft, "#svggraph,[data-d3-path]");
          return pt || Ft;
        }
        return typeof document < "u" ? document.getElementById("svggraph") : null;
      };
      function re(V) {
        return V && [
          "operation",
          "operation_alternate",
          "routing",
          "split",
          "alternate",
          "itemsupplier",
          "itemdistribution",
          "itemdistribution_alternate"
        ].includes(V.type);
      }
      function Ee(V) {
        switch (V) {
          case "buffer":
            return "var(--frepple-color-buffer, #059669)";
          case "resource":
            return "var(--frepple-color-resource, #f97316)";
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
      function se(V) {
        if (V === void 0 || V === "") return "";
        let ct = "";
        for (const pt in V) {
          const H = Array.isArray(V[pt]) ? V[pt][0] : V[pt];
          ct += pc(H) + `<a href="${E}/detail/input/resource/` + window.admin_escape(String(H)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
        }
        return ct;
      }
      function ie(V) {
        return [
          "purchase",
          "itemsupplier",
          "itemdistribution",
          "itemdistribution_alternate"
        ].includes(V);
      }
      function Zt(V) {
        ie(V.type) || (window.location.href = `${E}/detail/input/${V.type.replace("_alternate", "").replace("routing", "operation")}/${window.admin_escape(V.name)}/`);
      }
      function we() {
        return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
      }
      function jt(V) {
        const ct = V == null ? void 0 : V.querySelector('td[aria-describedby="grid_operation"]');
        return ((ct == null ? void 0 : ct.textContent) || "").trim();
      }
      function Ae() {
        const V = typeof window < "u" ? window.jQuery : null;
        if (!V) return { jq: null, grid: null, ids: [] };
        const ct = V("#grid");
        if (!ct.length) return { jq: V, grid: null, ids: [] };
        try {
          return { jq: V, grid: ct, ids: ct.jqGrid("getDataIDs") || [] };
        } catch {
          return { jq: V, grid: null, ids: [] };
        }
      }
      function zn() {
        const V = typeof window < "u" ? window.jQuery : null;
        V && V("#grid").find(".table-success").removeClass("table-success");
      }
      function fn(V) {
        const { jq: ct, grid: pt, ids: H } = Ae();
        if (!ct || !pt) return;
        let bt = null;
        for (const Xe of H) {
          const Ue = pt.find("#" + ct.escapeSelector(String(Xe))), De = jt(Ue[0]);
          De && V.indexOf(De) >= 0 && (Ue.addClass("table-success"), bt || (bt = Ue));
        }
        if (!bt) return;
        const At = bt.closest(".ui-jqgrid-bdiv");
        if (!At.length) return;
        const Dt = bt[0].offsetTop, Kt = At.scrollTop(), Bt = At.height(), he = bt.outerHeight();
        (Dt < Kt || Dt + he > Kt + Bt) && At.stop().animate({ scrollTop: Dt - Bt / 2 + he / 2 }, 200);
      }
      function Cn(V) {
        const ct = we();
        ct && (ct.textContent = V.tooltip ? V.tooltip.join(`
`) : V.name, ct.style.display = "block"), fn(V.operationNames || [V.name]);
      }
      function Mn() {
        const V = we(), ct = typeof window < "u" ? window.jQuery : null, pt = A.event;
        if (!V || !ct || !pt) return;
        const H = ct(V).outerWidth(), bt = ct(V).outerHeight();
        let At = pt.clientX + 10, Dt = pt.clientY - 32;
        At + H > window.innerWidth && (At = pt.clientX - H - 10), Dt + bt > window.innerHeight && (Dt = pt.clientY - bt - 8), Dt < 0 && (Dt = pt.clientY + 16), V.style.left = At + "px", V.style.top = Dt + "px";
      }
      function ze() {
        const V = we();
        V && (V.style.display = "none"), zn();
      }
      function N(V) {
        if (!rt || !gt) return;
        const ct = rt.attr("viewBox");
        if (!ct) return;
        const [pt, H, bt, At] = ct.split(/[\s,]+/).map(Number), Dt = Ct.scale || 1, [Kt, Bt] = Ct.translate || [0, 0], he = V.x * Dt + Kt, Xe = V.y * Dt + Bt, Ue = 60;
        if (he > pt + Ue && he < pt + bt - Ue && Xe > H + Ue && Xe < H + At - Ue)
          return;
        const De = pt + bt / 2 - V.x * Dt, rn = H + At / 2 - V.y * Dt;
        gt.translate([De, rn]), Ct = { translate: [De, rn], scale: Dt };
        const ue = "translate(" + De + "," + rn + ") scale(" + Dt + ")";
        for (const te of [nt, Mt])
          te && te.transition().duration(300).attr("transform", ue);
      }
      function z(V, ct) {
        U && U.each(function(pt) {
          if (!pt || !(pt.id === V.id || pt.operationNames && pt.operationNames.indexOf(ct) >= 0)) return;
          const bt = A.select(this);
          this.style.setProperty(
            "--node-translate",
            bt.attr("transform") || "translate(0,0)"
          ), bt.classed("path-node-highlight", !0);
        });
      }
      function ut() {
        U && A.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
      }
      function Nt(V) {
        const ct = jt(V);
        if (!ct || !(ct in et)) return;
        const pt = S[et[ct]];
        pt && (N(pt), z(pt, ct));
      }
      function Gt(V) {
        const ct = V.currentTarget;
        ce && clearTimeout(ce), Ge = ct, ce = setTimeout(() => {
          ce = null, Ge === ct && Nt(ct);
        }, 1e3);
      }
      function qt() {
        ce && (clearTimeout(ce), ce = null), Ge = null, ut();
      }
      function de() {
        const V = typeof window < "u" ? window.jQuery : null;
        !V || _e || (V(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", Gt), V(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", qt), _e = !0);
      }
      function Te() {
        const V = typeof window < "u" ? window.jQuery : null;
        !V || !_e || (V(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), V(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), _e = !1);
      }
      function ft() {
        const V = Yt();
        if (!V) return null;
        const ct = typeof getComputedStyle == "function" ? getComputedStyle(V) : null, pt = ct ? (parseFloat(ct.paddingLeft) || 0) + (parseFloat(ct.paddingRight) || 0) : 0, H = ct ? (parseFloat(ct.paddingTop) || 0) + (parseFloat(ct.paddingBottom) || 0) : 0;
        return {
          el: V,
          width: (V.clientWidth || 800) - pt,
          height: (V.clientHeight || 400) - H
        };
      }
      function kt() {
        if (!rt) return;
        const V = ft();
        if (!V) return;
        let ct = 1 / 0, pt = -1 / 0, H = 1 / 0, bt = -1 / 0;
        for (let ue = 0; ue < S.length; ue++) {
          const te = S[ue];
          if (!Me[te.id]) continue;
          const on = te.halfW || 52;
          let wn = te.halfH || 14;
          (te.type === "routing" || te.type === "alternate" || te.type === "split") && te.numsuboperations > 0 && (te.type === "alternate" || te.type === "split" ? wn = 13 * (2 + te.numsuboperations) : wn = 13 * 1.4), te.x - on < ct && (ct = te.x - on), te.x + on > pt && (pt = te.x + on), te.y - wn < H && (H = te.y - wn), te.y + wn > bt && (bt = te.y + wn);
        }
        if (!isFinite(ct) || !isFinite(H)) return;
        const At = 40;
        let Dt = ct - At, Kt = H - At, Bt = pt - ct + 2 * At, he = bt - H + 2 * At;
        const Xe = V.width, Ue = V.height, De = Xe / Ue;
        if (Bt / he < De) {
          const ue = he * De;
          Dt -= (ue - Bt) / 2, Bt = ue;
        } else {
          const ue = Bt / De;
          Kt -= (ue - he) / 2, he = ue;
        }
        rt.attr("width", Xe).attr("height", Ue).attr("viewBox", Dt + " " + Kt + " " + Bt + " " + he), V.el.scrollTop = 0, V.el.scrollLeft = 0;
      }
      function Oe() {
        if (!rt) return;
        const V = ft();
        V && rt.attr("width", V.width).attr("height", V.height);
      }
      function ae() {
        if (Ut && (clearTimeout(Ut), Ut = null), !!$t) {
          try {
            $t.disconnect();
          } catch {
          }
          $t = null;
        }
      }
      function mr() {
        ae();
        const V = Yt();
        !V || typeof ResizeObserver > "u" || ($t = new ResizeObserver(() => {
          Ut && clearTimeout(Ut), Ut = setTimeout(() => {
            Ut = null, Oe();
          }, 120);
        }), $t.observe(V));
      }
      function An(V, ct) {
        const pt = {}, H = [V];
        for (pt[V] = !0; H.length; ) {
          const bt = H.pop();
          for (const At of W) {
            const Dt = At.source.id, Kt = At.target.id;
            let Bt = -1;
            ct ? Kt === bt && (Bt = Dt) : Dt === bt && (Bt = Kt), Bt >= 0 && !pt[Bt] && (pt[Bt] = !0, H.push(Bt));
          }
        }
        return pt;
      }
      function Yr(V) {
        const ct = {};
        for (const pt of S) pt.level === V && (ct[pt.id] = !0);
        return ct;
      }
      function Ao(V, ct) {
        let pt = !0;
        for (; pt; ) {
          pt = !1;
          for (const H of S) {
            if (!V[H.id] || H.parent < 0) continue;
            const bt = S[H.parent];
            if (!(!bt || bt.type !== "routing")) {
              V[bt.id] || (V[bt.id] = !0, pt = !0);
              for (const At of S)
                if (At.parent === bt.id) {
                  V[At.id] || (V[At.id] = !0, pt = !0);
                  const Dt = An(At.id, ct);
                  for (const Kt in Dt)
                    V[Kt] || (V[Kt] = !0, pt = !0);
                }
            }
          }
        }
        return V;
      }
      function ws(V, ct) {
        let pt = !0;
        for (; pt; ) {
          pt = !1;
          for (const H of S) {
            if (!V[H.id] || H.parent < 0) continue;
            const bt = S[H.parent];
            if (!bt || bt.type !== "routing") continue;
            const At = An(H.id, !0);
            for (const Dt in At) {
              const Kt = S[parseInt(Dt)];
              Kt && Kt.type === "buffer" && !ct[Dt] && !V[Dt] && (V[Dt] = !0, pt = !0);
            }
          }
        }
        return V;
      }
      function pa(V, ct) {
        let pt = !0;
        for (; pt; ) {
          pt = !1;
          for (const H of S) {
            if (!V[H.id] || !re(H)) continue;
            const bt = An(H.id, !0);
            for (const At in bt)
              !ct[At] && !V[At] && (V[At] = !0, pt = !0);
          }
        }
        return V;
      }
      function fl(V, ct) {
        for (const pt of S) {
          if (pt.type !== "resource" || ct && ct[pt.id]) continue;
          let H = !0, bt = !1;
          for (const At of W)
            if (At.type === "load" && At.target.id === pt.id && (bt = !0, !V[At.source.id])) {
              H = !1;
              break;
            }
          bt && H && (V[pt.id] = !0);
        }
        return V;
      }
      function ci(V, ct) {
        let pt = !0;
        for (; pt; ) {
          pt = !1;
          for (const H of S) {
            if (V[H.id] || ct && ct[H.id] || !re(H)) continue;
            let bt = !1, At = !0;
            for (const Dt of W) {
              if (Dt.type !== "flow") continue;
              let Kt = null;
              if (Dt.source.id === H.id && Dt.target.type === "buffer" ? Kt = Dt.target : Dt.target.id === H.id && Dt.source.type === "buffer" && (Kt = Dt.source), !!Kt && (bt = !0, !V[Kt.id])) {
                At = !1;
                break;
              }
            }
            bt && At && (V[H.id] = !0, pt = !0);
          }
        }
        return V;
      }
      function dl(V, ct) {
        for (const pt of S) {
          if (pt.type !== "buffer" || ct[pt.id]) continue;
          let H = !1, bt = !0;
          for (const At of W)
            if (At.type === "flow" && At.target.id === pt.id && re(At.source) && (H = !0, !V[At.source.id])) {
              bt = !1;
              break;
            }
          H && bt && (V[pt.id] = !0);
        }
        return V;
      }
      function To() {
        for (const H of S) Me[H.id] = !0;
        const V = {};
        let ct = null, pt = null;
        for (const H in Qt)
          Qt[H] && (ct === null || parseFloat(H) < ct) && (ct = parseFloat(H));
        for (const H in fe)
          fe[H] && (pt === null || parseFloat(H) > pt) && (pt = parseFloat(H));
        if (ct !== null) {
          let H = {};
          const bt = Yr(ct);
          for (const At in bt) V[At] = !0;
          for (const At in bt) {
            const Dt = An(parseInt(At), !0);
            for (const Kt in Dt)
              bt[Kt] || (H[Kt] = !0);
          }
          H = Ao(H, !0), H = dl(
            H,
            V
          ), H = ci(
            H,
            V
          ), H = fl(
            H,
            V
          );
          for (const At in H)
            V[At] || (Me[At] = !1);
        }
        if (pt !== null) {
          let H = {};
          const bt = Yr(pt), At = {};
          for (const Dt in bt) {
            V[Dt] = !0;
            const Kt = An(parseInt(Dt), !0);
            for (const Bt in Kt) At[Bt] = !0;
          }
          for (const Dt in bt) {
            const Kt = An(parseInt(Dt), !1);
            for (const Bt in Kt)
              bt[Bt] || (H[Bt] = !0);
          }
          H = Ao(
            H,
            !1
          ), H = pa(
            H,
            At
          ), H = ws(
            H,
            At
          ), H = dl(
            H,
            V
          ), H = ci(
            H,
            V
          ), H = fl(
            H,
            V
          );
          for (const Dt in H)
            V[Dt] || (Me[Dt] = !1);
        }
        U && U.style("display", (H) => Me[H.id] ? null : "none"), dt && dt.style(
          "display",
          (H) => Me[H.source.id] && Me[H.target.id] ? null : "none"
        ), st && (st.style("display", (H) => {
          for (const bt in Qt)
            if (Qt[bt] && H.level > parseFloat(bt))
              return "none";
          for (const bt in fe)
            if (fe[bt] && H.level < parseFloat(bt))
              return "none";
          return null;
        }), st.selectAll("line.level-upstream-vertical").style(
          "display",
          (H) => H.show_upstream && !Qt[H.level] ? null : "none"
        ), st.selectAll("line.level-downstream-vertical").style(
          "display",
          (H) => H.show_downstream && !fe[H.level] ? null : "none"
        )), Wt();
      }
      function ma(V, ct) {
        const pt = ct === "upstream" ? Qt : fe;
        if (pt[V]) delete pt[V];
        else {
          for (const H in pt) pt[H] && delete pt[H];
          pt[V] = !0;
        }
        To();
      }
      function ui(V, ct) {
        A.event.stopPropagation(), ma(V.level, ct);
      }
      function Dc(V) {
        if (V.parent >= 0 && V.suboperindex >= 0) {
          var ct = S[V.parent], pt = ct && ct.halfW ? 2 * ct.halfW : 105, H = ct && ct.numsuboperations > 0 ? ct.numsuboperations : 1, bt = 8, At = 4, Dt = (pt - 2 * bt) / H;
          V._subopW = Dt - 2 * At;
        }
        return "translate(" + V.x + " " + V.y + ")";
      }
      function Pt() {
        U && U.each(function(V) {
          if (V.parent >= 0 && V.suboperindex >= 0 && V._subopW) {
            var ct = R.select(this).select("rect.bg-rect");
            ct.empty() || (ct.attr("width", V._subopW).attr("x", -V._subopW / 2).attr("rx", 13).attr("ry", 13), V.halfW = V._subopW / 2);
          }
        });
      }
      function Ro() {
        U && U.attr("transform", Dc), Pt(), hl(), Wt(), G && G.selectAll("text.id").attr("x", function(V) {
          return V.x;
        }).attr("y", function(V) {
          return V.y + 4;
        });
      }
      function Wt() {
        if (st) {
          for (var V = 1 / 0, ct = 0; ct < S.length; ct++) {
            var pt = S[ct], H = pt.y;
            pt.type === "resource" ? H = pt.y - (pt.halfH || 14) : (pt.type === "routing" || pt.type === "alternate" || pt.type === "split") && pt.numsuboperations && (pt.type === "alternate" || pt.type === "split" ? H = pt.y - 13 : H = pt.y - 40), H < V && (V = H);
          }
          isFinite(V) || (V = 60);
          var bt = V - 40;
          st.attr("transform", function(At) {
            return "translate(" + At.x + " " + bt + ")";
          });
        }
      }
      function Yn(V) {
        var ct = 2 * V.alpha;
        U.attr("transform", function(H) {
          if (H.type == "operation" || H.type == "operation_alternate" || H.type == "routing" || H.type == "split" || H.type == "alternate" || H.type == "buffer")
            if (H.parent >= 0)
              if (H.suboperindex < 0)
                H.x = S[H.parent].x, H.y = S[H.parent].y + (H.suboperindex + S[H.parent].numsuboperations + 1) * 30 - 5;
              else {
                var bt = S[H.parent], At = bt && bt.halfW ? 2 * bt.halfW : 105, Dt = At / 2, Kt = 8;
                H.y = S[H.parent].y, H.x = S[H.parent].x - Dt + Kt + (H.suboperindex - 0.5) * (At - 2 * Kt) / S[H.parent].numsuboperations;
              }
            else {
              var Bt = F * (0.5 + J - H.level);
              H.x = Bt, H.type != "buffer" && (H.y += (1e3 - H.y) * ct / 10);
            }
          else H.parent < 0 && (H.type !== "resource" && (H.x = F * (0.5 + J - H.level)), H.y += (1e3 - H.y) * ct / 10);
          if (H.parent >= 0 && H.suboperindex >= 0) {
            var he = S[H.parent], Xe = he && he.halfW ? 2 * he.halfW : 105, Ue = he && he.numsuboperations > 0 ? he.numsuboperations : 1, De = 8, rn = 4, ue = (Xe - 2 * De) / Ue;
            H._subopW = ue - 2 * rn;
          }
          return "translate(" + H.x + " " + H.y + ")";
        }), Pt();
        for (var pt in V.charges)
          V.charges[pt] && (V.charges[pt] -= (2e3 * (S[pt].numsuboperations + 1) + V.charges[pt]) * 0.3);
        hl();
      }
      function hl() {
        if (dt) {
          var V = {};
          dt.each(function(bt) {
            if (bt.type === "load") {
              var At = bt.source.id;
              V[At] || (V[At] = []), V[At].push(bt);
            }
          });
          for (var ct in V) {
            var pt = V[ct];
            pt.sort(function(bt, At) {
              return bt.target.y - At.target.y;
            });
            for (var H = 0; H < pt.length; H++)
              pt[H]._loadIndex = H, pt[H]._loadCount = pt.length;
          }
          dt.attr("d", function(bt) {
            var At = bt.source.x, Dt = bt.source.y, Kt = bt.target.x, Bt = bt.target.y;
            if (bt.source.type == "itemsupplier") {
              var he = Kt - At, Xe = Bt - Dt, Ue = bt.source.halfW || 52, De = Math.max(Math.abs(he) / Ue, Math.abs(Xe) / 13);
              De > 0 && (At += he / De, Dt += Xe / De);
            }
            if (bt.target.type == "itemsupplier") {
              var rn = At - Kt, ue = Dt - Bt, te = bt.target.halfW || 52, on = Math.max(Math.abs(rn) / te, Math.abs(ue) / 13);
              on > 0 && (Kt += rn / on, Bt += ue / on);
            }
            if (bt.source.type == "itemdistribution" || bt.source.type == "itemdistribution_alternate") {
              var wn = Kt - At, Ze = Bt - Dt, Tn = bt.source.halfW || 52, dn = Math.max(Math.abs(wn) / Tn, Math.abs(Ze) / 13);
              dn > 0 && (At += wn / dn, Dt += Ze / dn);
            }
            if (bt.target.type == "itemdistribution" || bt.target.type == "itemdistribution_alternate") {
              var Y = At - Kt, Xt = Dt - Bt, pe = bt.target.halfW || 52, Be = Math.max(Math.abs(Y) / pe, Math.abs(Xt) / 13);
              Be > 0 && (Kt += Y / Be, Bt += Xt / Be);
            }
            var be = [
              "operation",
              "operation_alternate",
              "routing",
              "alternate",
              "split"
            ];
            if (be.indexOf(bt.source.type) >= 0 && bt.source.halfW) {
              var hn = Kt - At, tn = Bt - Dt, Fe = Math.max(
                Math.abs(hn) / bt.source.halfW,
                Math.abs(tn) / 13
              );
              Fe > 0 && (At += hn / Fe, Dt += tn / Fe);
            }
            if (be.indexOf(bt.target.type) >= 0 && bt.target.halfW) {
              var ye = At - Kt, Ne = Dt - Bt, pn = Math.max(
                Math.abs(ye) / bt.target.halfW,
                Math.abs(Ne) / 13
              );
              pn > 0 && (Kt += ye / pn, Bt += Ne / pn);
            }
            if (bt.source.type == "resource") {
              var Je = Kt - At, En = Bt - Dt, Mr = bt.source.halfW || 22, Xi = bt.source.halfH || 14, Ar = Math.max(Math.abs(Je) / Mr, Math.abs(En) / Xi);
              Ar > 0 && (At += Je / Ar, Dt += En / Ar);
            }
            if (bt.target.type == "resource") {
              var Po = At - Kt, Gr = Dt - Bt, fi = bt.target.halfW || 22, Oi = bt.target.halfH || 14, Tr = Math.max(Math.abs(Po) / fi, Math.abs(Gr) / Oi);
              Tr > 0 && (Kt += Po / Tr, Bt += Gr / Tr);
            }
            var Rr = (At + Kt) / 2, le = (Dt + Bt) / 2;
            if (bt.type === "load" && bt._loadCount > 1) {
              var Pr = 12 * (bt._loadCount - 1), Ji = -Pr / 2 + bt._loadIndex * 12;
              le += Ji;
            }
            var Es = (At + Rr) / 2, Ss = le, Or = (Rr + Kt) / 2, gr = le;
            return "M" + At + "," + Dt + "C" + Es + "," + Ss + " " + Es + "," + Ss + " " + Rr + "," + le + "C" + Or + "," + gr + " " + Or + "," + gr + " " + Kt + "," + Bt;
          });
        }
      }
      function Le(V) {
        const ct = A, pt = Yt();
        if (!ct || !pt) return;
        at && at.stop(), S = [], W = [], et = {}, j = {}, Z = {}, $ = {}, D = 0, J = 0;
        for (const Y in Me) delete Me[Y];
        const H = V && V.rows || [];
        let bt = -1;
        const At = {};
        for (const Y of H) {
          const Xt = Y.operation || Y.item || Y.id;
          if (!Xt || Xt in et && Y.type !== "purchase") continue;
          const pe = parseInt(Y.realdepth) || 0;
          $[pe] = !0, pe < D && (D = pe), pe > J && (J = pe);
          let Be = -1;
          Y.parentoper != null && Y.parentoper in et && (Be = et[Y.parentoper]);
          let be = "operation";
          (Y.alternate === "true" || Y.alternate === !0) && (be = "operation_alternate"), ["alternate", "routing", "split"].includes(Y.type) ? be = Y.type : Y.type === "purchase" ? be = "itemsupplier" : Y.type === "distribution" && (be = Y.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
          const hn = Y.numsuboperations != null ? Math.abs(parseInt(Y.numsuboperations)) : 0;
          let tn = null, Fe = -1;
          if (be === "itemsupplier" && Array.isArray(Y.buffers) && (tn = Y.buffers.map((ye) => ye[0]).sort().join("|"), tn && tn in At && (Fe = At[tn])), Fe < 0)
            bt += 1, Fe = S.push({
              id: bt,
              level: pe,
              name: Xt,
              operationNames: [Xt],
              item: Y.item || Xt,
              tooltip: Y.type === "purchase" ? [
                Xt.replace(" from ", ` from:
`) + " (" + (Y.priority || 1) + ")"
              ] : [Xt],
              weight: 1,
              type: be,
              parent: Be,
              suboperindex: Y.suboperation != null ? parseInt(Y.suboperation) : 0,
              numsuboperations: hn,
              halfW: 52,
              halfH: 13,
              y: 1e3 + bt,
              charge: Be > -1 ? 0 : -200
            }) - 1, tn && (At[tn] = Fe);
          else if (be === "itemsupplier") {
            const ye = Xt.split(" from "), Ne = (ye.length > 1 ? ye[1] : Xt) + " (" + (Y.priority || 1) + ")", pn = S[Fe];
            pn.tooltip.indexOf(Ne) < 0 && pn.tooltip.push(Ne), pn.operationNames.indexOf(Xt) < 0 && pn.operationNames.push(Xt);
          }
          if (et[Xt] = S[Fe].id, Array.isArray(Y.blockedby))
            for (const ye of Y.blockedby)
              ye && ye[0] in et && W.push({
                source: S[et[ye[0]]],
                target: S[Fe],
                type: "depends"
              });
          if (Array.isArray(Y.blocking))
            for (const ye of Y.blocking)
              ye && ye[0] in et && W.push({
                source: S[Fe],
                target: S[et[ye[0]]],
                type: "depends"
              });
          if (Array.isArray(Y.resources))
            for (const ye of Y.resources) {
              const Ne = ye && ye[0];
              Ne && (Ne in j || (bt += 1, j[Ne] = S.push({
                id: bt,
                level: pe,
                name: Ne,
                weight: 1,
                type: "resource",
                numsuboperations: 0,
                halfW: 34,
                halfH: 14,
                y: 950 + bt,
                charge: -200
              }) - 1), W.push({
                source: S[Fe],
                target: S[j[Ne]],
                type: "load"
              }));
            }
          if (Array.isArray(Y.buffers))
            for (const ye of Y.buffers) {
              const Ne = ye && ye[0];
              if (!Ne) continue;
              const pn = ye[1] > 0, Je = ye[2] === "infinite", En = pn ? pe - 0.5 : pe + 0.5;
              if (En < D && (D = En), En > J && (J = En), Ne in Z) {
                const Mr = S[Z[Ne]];
                Mr.level < En && (Mr.level = En), Je && (Mr.infinite = !0), pn ? W.push({
                  source: S[Fe],
                  target: S[Z[Ne]],
                  type: "flow"
                }) : W.push({
                  source: S[Z[Ne]],
                  target: S[Fe],
                  type: "flow"
                });
              } else
                bt += 1, Z[Ne] = S.push({
                  id: bt,
                  level: En,
                  name: Ne,
                  weight: 1,
                  type: "buffer",
                  infinite: Je,
                  numsuboperations: 0,
                  y: 1050,
                  charge: -200
                }) - 1, pn ? W.push({
                  source: S[Fe],
                  target: S[Z[Ne]],
                  type: "flow"
                }) : W.push({
                  source: S[Z[Ne]],
                  target: S[Fe],
                  type: "flow"
                });
            }
        }
        if (!S.length) {
          ae(), qt(), ze(), pt.innerHTML = "", rt = null, nt = null, U = null, G = null, dt = null, st = null, Mt = null;
          return;
        }
        let Dt = !0, Kt = 50;
        for (; Dt && Kt-- > 0; ) {
          Dt = !1;
          for (const Y of W) {
            if (Y.type !== "flow" && Y.type !== "depends") continue;
            const Xt = Y.source, pe = Y.target;
            if (Y.type === "depends" && Xt.parent >= 0 && Xt.parent === pe.parent)
              continue;
            let Be = Xt.level;
            Xt.parent >= 0 && S[Xt.parent] && (Be = Math.max(Be, S[Xt.parent].level));
            let be = pe.level;
            if (pe.parent >= 0 && S[pe.parent] && (be = Math.max(be, S[pe.parent].level)), Be > be) continue;
            const hn = Xt.type === "buffer" || pe.type === "buffer" ? 0.5 : 1, tn = be + hn;
            let Fe = Xt;
            Xt.parent >= 0 && S[Xt.parent] && (Fe = S[Xt.parent]), Fe.level < tn && (Fe.level = tn, tn > J && (J = tn), Dt = !0);
          }
        }
        const Bt = {};
        for (const Y of S) Bt[Y.level] = !0;
        const he = Object.keys(Bt).map(parseFloat).sort((Y, Xt) => Y - Xt), Xe = {};
        for (let Y = 0; Y < he.length; Y++)
          Xe[he[Y]] = Y * 0.5;
        for (const Y of S) Y.level = Xe[Y.level];
        const Ue = {};
        for (const Y in $) {
          const Xt = parseFloat(Y);
          Xe[Xt] !== void 0 && (Ue[Xe[Xt]] = !0);
        }
        $ = Ue;
        for (const Y in Qt)
          Y in $ || delete Qt[Y];
        for (const Y in fe)
          Y in $ || delete fe[Y];
        D = he.length > 0 ? 0 : D, J = he.length > 0 ? (he.length - 1) * 0.5 : J, pt.innerHTML = "", ge();
        const De = ft(), rn = De ? De.width : pt.clientWidth || 800, ue = 2e3;
        F = rn / (J - D + 1), F < 500 && (F = 500);
        for (const Y of S) Y.x = F * (0.5 + J - Y.level);
        at = ct.layout.force().gravity(0).charge((Y) => Y.charge).linkStrength((Y) => Y.type === "load" ? 0.5 : 1).size([rn, ue]).nodes(S).links(W).on("tick", Yn).stop(), rt = ct.select(pt).append("svg").attr("width", rn).attr("height", ue).attr("preserveAspectRatio", "xMinYMin meet"), nt = rt.append("g");
        const te = rt.append("defs");
        te.html(`
      <filter id="dropshadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#00000028"/>
      </filter>
      <filter id="glowfilter" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#ff8c3a55"/>
      </filter>
      <g id="icon-itemsupplier" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">
        <path d="M-44,-5 h2 l2.5,7 h7 l2,-5 h-9.5" stroke-width="1.5"/>
        <path d="M-40,-3 v5 M-36.5,-3 v5 M-43,3.5 h11" stroke-width="1.1"/>
        <circle cx="-40.5" cy="6.5" r="1.8" fill="#fff" stroke="none"/>
        <circle cx="-34" cy="6.5" r="1.8" fill="#fff" stroke="none"/>
      </g>
      <g id="icon-itemdistribution" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">
        <path d="M-47,-2.5 h12 v-3.5 h5.5 l4,4 v6 h-2.5 M-47,-2.5 v7 M-47,4.5 h2.5 M-36.5,4.5 h3 M-27.5,4.5 h3" stroke-width="1.4"/>
        <path d="M-30.5,-5.5 l3,3" stroke-width="1.1"/>
        <circle cx="-40.5" cy="5" r="2.1" fill="#fff" stroke="none"/>
        <circle cx="-30.5" cy="5" r="2.1" fill="#fff" stroke="none"/>
      </g>
      <g id="icon-itemdistribution_alternate" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">
        <path d="M-47,-2.5 h12 v-3.5 h5.5 l4,4 v6 h-2.5 M-47,-2.5 v7 M-47,4.5 h2.5 M-36.5,4.5 h3 M-27.5,4.5 h3" stroke-width="1.4"/>
        <path d="M-30.5,-5.5 l3,3" stroke-width="1.1"/>
        <circle cx="-40.5" cy="5" r="2.1" fill="#fff" stroke="none"/>
        <circle cx="-30.5" cy="5" r="2.1" fill="#fff" stroke="none"/>
      </g>
    `);
        for (const [Y, Xt] of [
          ["arrow", "0,-4 10,0 0,4"],
          ["dependsmarker", "0,-4 10,0 0,4 5,0"]
        ])
          te.append("marker").attr("id", Y).attr("viewBox", "0 -5 10 10").attr("refX", 6).attr("markerWidth", 5).attr("markerHeight", 5).attr("orient", "auto").append("polygon").attr("points", Xt).style("fill", "var(--frepple-color-flow, #475569)");
        dt = nt.selectAll("path.graphlink").data(W).enter().append("path").attr("class", (Y) => "graphlink " + Y.type).attr("fill", "none").attr(
          "stroke",
          (Y) => Y.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
        ).attr("stroke-width", (Y) => Y.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (Y) => Y.type === "load" ? "5,4" : null).attr(
          "marker-mid",
          (Y) => Y.type === "load" ? null : Y.type === "depends" ? "url(#dependsmarker)" : "url(#arrow)"
        );
        const on = R.behavior.drag().on("dragstart", function(Y) {
          Y.parent >= 0 || R.event.sourceEvent.stopPropagation();
        }).on("drag", function(Y) {
          if (Y.parent >= 0) return;
          Y.x += R.event.dx, Y.y += R.event.dy;
          const Xt = Y.halfW ? 2 * Y.halfW : 105, pe = Xt / 2;
          for (let Be = 0; Be < S.length; Be++) {
            const be = S[Be];
            be.parent === Y.id && (be.suboperindex >= 0 ? (be.y = Y.y, be.x = Y.x - pe + 8 + (be.suboperindex - 0.5) * (Xt - 16) / Y.numsuboperations) : (be.x = Y.x, be.y = Y.y + (be.suboperindex + Y.numsuboperations + 1) * 30 - 5));
          }
          Ro();
        });
        U = nt.selectAll("g.path-node").data(S).enter().append("g").attr("class", (Y) => "path-node node-" + Y.type).style(
          "cursor",
          (Y) => ie(Y.type) ? "default" : "pointer"
        ).on("click", function(Y) {
          ct.event && ct.event.defaultPrevented || Zt(Y);
        }).on("mouseover", function(Y) {
          Cn(Y);
        }).on("mousemove", function() {
          Mn();
        }).on("mouseout", function() {
          const Y = A.event;
          Y && Y.relatedTarget && this.contains(Y.relatedTarget) || ze();
        }).call(on), U.filter((Y) => Y.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 22).attr("ry", 14).style("fill", (Y) => Ee(Y.type)).style("filter", "url(#glowfilter)"), U.filter((Y) => Y.type === "buffer").append("polygon").attr("points", "0,-14 16,0 0,14 -16,0").style("fill", (Y) => Ee(Y.type)).style("filter", "url(#dropshadow)");
        const wn = U.filter(
          (Y) => Y.type === "buffer" && Y.infinite
        );
        for (const Y of [-4, 4])
          wn.append("circle").attr("cx", Y).attr("cy", 0).attr("r", 4).attr("fill", "none").attr("stroke", "#fff").attr("stroke-width", 1.5).style("pointer-events", "none");
        U.filter((Y) => Y.type !== "resource" && Y.type !== "buffer").append("rect").attr("class", (Y) => "bg-rect " + Y.type).attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).attr("ry", 13).attr(
          "transform",
          (Y) => Y.numsuboperations && ["routing", "alternate", "split"].includes(Y.type) ? `scale(1,${Y.type === "routing" ? 1.4 : 2 + Y.numsuboperations})` : null
        ).style("fill", (Y) => Ee(Y.type)).style(
          "stroke",
          (Y) => Y.type === "routing" ? "var(--frepple-color-routing-stroke, #64748b)" : ["alternate", "split"].includes(Y.type) ? "var(--frepple-color-alternate-stroke, #475569)" : "none"
        ).style(
          "stroke-width",
          (Y) => ["routing", "alternate", "split"].includes(Y.type) ? 1.5 : 0
        ).style("filter", "url(#dropshadow)").style("opacity", (Y) => Y.suboperindex > 0 ? 0.75 : 1), U.filter(
          (Y) => [
            "itemsupplier",
            "itemdistribution",
            "itemdistribution_alternate"
          ].includes(Y.type)
        ).append("use").attr("xlink:href", (Y) => "#icon-" + Y.type).style("pointer-events", "none"), U.filter(
          (Y) => Y.type !== "buffer" && (!["operation", "operation_alternate"].includes(Y.type) || Y.suboperindex <= 0)
        ).append("text").attr("class", "id").attr("x", 0).attr("y", 4).text(
          (Y) => [
            "itemsupplier",
            "itemdistribution",
            "itemdistribution_alternate"
          ].includes(Y.type) ? Y.item : Y.name
        ), U.each(function(Y) {
          const Xt = ct.select(this), pe = Xt.select("text.id");
          if (pe.empty()) return;
          const Be = pe.node().getBBox().width;
          if (Y.type === "resource")
            Y.halfW = Math.max(22, Be / 2 + 18), Xt.select("ellipse.bg-ellipse").attr("rx", Y.halfW);
          else {
            const be = [
              "itemsupplier",
              "itemdistribution",
              "itemdistribution_alternate"
            ].includes(Y.type), hn = be ? 40 : 16;
            Y.halfW = Math.max(60, hn + Be + 16) / 2, Xt.select("rect.bg-rect").attr("width", 2 * Y.halfW).attr("x", -Y.halfW), be && (Xt.select("use").attr("transform", `translate(${-Y.halfW + 52} 0)`), pe.attr("x", -Y.halfW + hn + Be / 2));
          }
        });
        let Ze = 0;
        for (const Y of S) Ze = Math.max(Ze, Y.halfW || 0);
        const Tn = (Ze + 20) * 2;
        if (Tn > F) {
          F = Tn;
          for (const Y of S) Y.x = F * (0.5 + J - Y.level);
        }
        U.filter((Y) => ["routing", "alternate", "split"].includes(Y.type)).select("text.id").remove(), G = nt.append("g").attr("class", "routing-label-overlay"), G.selectAll("text").data(
          S.filter((Y) => ["routing", "alternate", "split"].includes(Y.type))
        ).enter().append("text").attr("class", "id routing-label").attr("x", (Y) => Y.x).attr("y", (Y) => Y.y + 4).text((Y) => Y.name), Re(), gt = ct.behavior.zoom().translate(Ct.translate).scale(Ct.scale).on("zoom", () => {
          Ct = {
            translate: [ct.event.translate[0], ct.event.translate[1]],
            scale: ct.event.scale
          };
          const Y = "translate(" + Ct.translate + ") scale(" + Ct.scale + ")";
          nt.attr("transform", Y), Mt && Mt.attr("transform", Y);
        }), rt.call(gt).on("dblclick.zoom", null);
        const dn = "translate(" + Ct.translate + ") scale(" + Ct.scale + ")";
        nt.attr("transform", dn), Mt && Mt.attr("transform", dn), Vt(), To(), de(), mr(), kt();
      }
      function Vt() {
        at.start();
        for (var V = 0; V < 300; ++V) at.tick();
        at.stop();
        for (var ct = 42, pt = [
          "itemsupplier",
          "itemdistribution",
          "itemdistribution_alternate",
          "buffer"
        ], H = {}, bt = {}, At = {}, Dt = {}, Kt = 0; Kt < W.length; Kt++) {
          var Bt = W[Kt];
          if (Bt.type === "flow") {
            if (Bt.source.type === "buffer") {
              var he = Bt.target, Xe = he.y;
              he.parent >= 0 && S[he.parent] && (Xe = S[he.parent].y), H[Bt.source.id] === void 0 && (H[Bt.source.id] = 0, bt[Bt.source.id] = 0), H[Bt.source.id] += Xe, bt[Bt.source.id]++;
            }
            if (Bt.target.type === "buffer") {
              var Ue = Bt.source, De = Ue.y;
              Ue.parent >= 0 && S[Ue.parent] && (De = S[Ue.parent].y), At[Bt.target.id] === void 0 && (At[Bt.target.id] = 0, Dt[Bt.target.id] = 0), At[Bt.target.id] += De, Dt[Bt.target.id]++;
            }
          }
        }
        for (var rn = 0; rn < S.length; rn++) {
          var ue = S[rn];
          ue.type === "buffer" && (bt[ue.id] > 0 ? ue.y = H[ue.id] / bt[ue.id] : Dt[ue.id] > 0 && (ue.y = At[ue.id] / Dt[ue.id]));
        }
        for (var te = {}, on = {}, wn = 0; wn < W.length; wn++) {
          var Ze = W[wn];
          if (Ze.type === "flow") {
            var Tn = Ze.source, dn = Ze.target;
            pt.indexOf(Tn.type) >= 0 && Tn.type !== "buffer" && dn.type === "buffer" && (te[Tn.id] === void 0 && (te[Tn.id] = 0, on[Tn.id] = 0), te[Tn.id] += dn.y, on[Tn.id]++), pt.indexOf(dn.type) >= 0 && dn.type !== "buffer" && Tn.type === "buffer" && (te[dn.id] === void 0 && (te[dn.id] = 0, on[dn.id] = 0), te[dn.id] += Tn.y, on[dn.id]++);
          }
        }
        for (var Y = 0; Y < S.length; Y++) {
          var Xt = S[Y];
          Xt.type !== "buffer" && (pt.indexOf(Xt.type) < 0 || on[Xt.id] > 0 && (Xt.y = te[Xt.id] / on[Xt.id]));
        }
        for (var pe = {}, Be = {}, be = 0; be < W.length; be++) {
          var hn = W[be];
          if (hn.type === "flow" && hn.source.type === "buffer") {
            var tn = hn.target, Fe = tn;
            tn.parent >= 0 && S[tn.parent] && (Fe = S[tn.parent]);
            var ye = Fe.id;
            pe[ye] || (pe[ye] = []);
            for (var Ne = !1, pn = 0; pn < pe[ye].length; pn++)
              if (pe[ye][pn].id === hn.source.id) {
                Ne = !0;
                break;
              }
            Ne || pe[ye].push(hn.source);
          }
        }
        for (var Je in pe) {
          var En = pe[Je], Mr = S[parseInt(Je)], Xi = Mr.y;
          En.sort(function(Ot, oe) {
            return Ot.y - oe.y;
          });
          for (var Ar = (En.length - 1) * ct, Po = Xi - Ar / 2, Gr = 0; Gr < En.length; Gr++)
            En[Gr].y = Po + Gr * ct, Be[En[Gr].id] = !0;
        }
        for (var fi = {}, Oi = 0; Oi < S.length; Oi++) {
          var Tr = S[Oi];
          if (Tr.type === "buffer" && !Be[Tr.id]) {
            var Rr = Tr.level;
            fi[Rr] || (fi[Rr] = []), fi[Rr].push(Tr);
          }
        }
        for (var le in fi) {
          var Pr = fi[le];
          Pr.sort(function(Ot, oe) {
            return Ot.y - oe.y;
          });
          for (var Ji = (Pr.length - 1) * ct, Es = Pr.reduce(function(Ot, oe) {
            return Ot + oe.y;
          }, 0) / Pr.length, Ss = Es - Ji / 2, Or = 0; Or < Pr.length; Or++)
            Pr[Or].y = Ss + Or * ct;
        }
        for (var gr = {}, Qi = 0; Qi < S.length; Qi++) {
          var Zi = S[Qi];
          if (Zi.type === "buffer") {
            var xs = Zi.level;
            gr[xs] || (gr[xs] = []), gr[xs].push(Zi);
          }
        }
        for (var ks in gr) {
          var Rn = gr[ks];
          if (!(Rn.length < 2)) {
            Rn.sort(function(Ot, oe) {
              return Ot.y - oe.y;
            });
            for (var Cs = 0, Ms = 0; Ms < Rn.length; Ms++) Cs += Rn[Ms].y;
            Cs /= Rn.length;
            for (var Ni = 1; Ni < Rn.length; Ni++) {
              var pl = Rn[Ni - 1].y + ct;
              Rn[Ni].y < pl && (Rn[Ni].y = pl);
            }
            for (var ga = 0, ba = 0; ba < Rn.length; ba++) ga += Rn[ba].y;
            ga /= Rn.length;
            for (var ml = Cs - ga, ya = 0; ya < Rn.length; ya++) Rn[ya].y += ml;
          }
        }
        for (var Ii = {}, It = {}, sn = 0; sn < W.length; sn++) {
          var qe = W[sn];
          if (qe.type === "flow") {
            if (qe.target.type === "buffer" && re(qe.source)) {
              var Sn = qe.source;
              Sn.parent >= 0 && S[Sn.parent] && (Sn = S[Sn.parent]), Ii[Sn.id] || (Ii[Sn.id] = []), Ii[Sn.id].push(qe.target.y), It[Sn.id] = Sn;
            }
            qe.target.type === "buffer" && pt.indexOf(qe.source.type) >= 0 && qe.source.type !== "buffer" && (Ii[qe.source.id] || (Ii[qe.source.id] = []), Ii[qe.source.id].push(qe.target.y), It[qe.source.id] = qe.source);
          }
        }
        var br = {};
        for (var As in It) {
          var Oo = It[As];
          if (!(Oo.parent >= 0)) {
            var No = Ii[Oo.id];
            No && No.length > 0 && (Oo.y = No.reduce(function(Ot, oe) {
              return Ot + oe;
            }, 0) / No.length);
            var Ie = Oo.level;
            br[Ie] || (br[Ie] = []), br[Ie].push(Oo);
          }
        }
        for (var gl in br) {
          var Se = br[gl];
          if (!(Se.length < 2)) {
            Se.sort(function(Ot, oe) {
              return Ot.y - oe.y;
            });
            for (var to = 0, eo = 0; eo < Se.length; eo++) to += Se[eo].y;
            to /= Se.length;
            for (var Io = 1; Io < Se.length; Io++) {
              var bl = Se[Io - 1].y + ct;
              Se[Io].y < bl && (Se[Io].y = bl);
            }
            for (var va = 0, _a = 0; _a < Se.length; _a++) va += Se[_a].y;
            va /= Se.length;
            for (var Fc = to - va, wa = 0; wa < Se.length; wa++) Se[wa].y += Fc;
          }
        }
        function yr(Ot) {
          return Ot.halfW ? Ot.halfW : Ot.type === "operation" || Ot.type === "operation_alternate" || Ot.type === "itemsupplier" || Ot.type === "itemdistribution" || Ot.type === "itemdistribution_alternate" ? 52 : Ot.type === "routing" || Ot.type === "alternate" || Ot.type === "split" ? 57 : Ot.type === "buffer" ? 16 : Ot.type === "resource" ? 22 : 52;
        }
        function vr(Ot) {
          return Ot.halfH ? Ot.halfH : Ot.type === "resource" || Ot.type === "buffer" ? 14 : 13;
        }
        for (var Nr = 6, yl = 18, Ea = 72, vl = 32, Lo = {}, Sa = 0; Sa < W.length; Sa++) {
          var no = W[Sa];
          no.type === "load" && no.target.type === "resource" && (Lo[no.target.id] || (Lo[no.target.id] = []), Lo[no.target.id].push(no.source));
        }
        for (var Do = {}, Ts = 1 / 0, Rs = 0; Rs < S.length; Rs++) {
          var Bn = S[Rs];
          if (Bn.type !== "resource" && !(Bn.parent >= 0) && Me[Bn.id] !== !1) {
            var Li = Bn.y;
            (Bn.type === "routing" || Bn.type === "alternate" || Bn.type === "split") && Bn.numsuboperations && (Bn.type === "alternate" || Bn.type === "split" ? Li = Bn.y - 13 : Li = Bn.y - 40), Li < Ts && (Ts = Li);
          }
        }
        var xa = isFinite(Ts) ? Ts - 260 : -1 / 0;
        function ro(Ot, oe, ln) {
          for (var oi = yr(Ot), _o = vr(Ot), mn = 0; mn < S.length; mn++) {
            var gn = S[mn];
            if (!(gn.id === Ot.id || gn.parent >= 0) && !(gn.type === "resource" && !Do[gn.id])) {
              var rs = oi + yr(gn) + Nr, Ci = _o + vr(gn) + Nr;
              if (rs - Math.abs(oe - gn.x) > 0 && Ci - Math.abs(ln - gn.y) > 0)
                return !0;
              if (gn.type === "resource" && Do[gn.id]) {
                var is = oi + yr(gn) + Ea, os = _o + vr(gn) + vl;
                if (Math.abs(oe - gn.x) < is && Math.abs(ln - gn.y) < os)
                  return !0;
              }
            }
          }
          return !!(isFinite(xa) && ln - _o < xa);
        }
        for (var io = [], Ps = 0; Ps < S.length; Ps++) {
          var Fo = S[Ps];
          Fo.parent >= 0 || re(Fo) && io.push(Fo.y);
        }
        io.sort(function(Ot, oe) {
          return Ot - oe;
        });
        var Os = 1e3;
        io.length && (Os = io[Math.floor(io.length / 2)]);
        for (var Uo = 0, di = {}, Ln = 0; Ln < S.length; Ln++) {
          var ir = S[Ln];
          if (ir.type !== "resource") continue;
          var or = Lo[ir.id] || [];
          if (!or.length) continue;
          let Ot = 0;
          for (var Dn = 0, hi = 0; hi < or.length; hi++) {
            var pi = or[hi];
            pi.parent >= 0 && S[pi.parent] && (pi = S[pi.parent]), Ot += pi.y, Dn += pi.x;
          }
          Ot /= or.length, Dn /= or.length;
          for (var an = [], _r = [152, 192, 232, 272, 320, 376, 440, 512, 600], wr = [220, 280, 360, 460, 580, 720, 880], Qe = [0], mi = 1; mi <= 4; mi++)
            Qe.push(-mi * F * 0.1), Qe.push(mi * F * 0.1);
          var Ns = or.length === 1, Gn;
          if (Ot > Os ? Gn = !0 : Ot < Os ? Gn = !1 : Gn = Uo % 2 === 1, di[ir.id] = Gn ? 1 : -1, Ns)
            if (Gn) {
              for (var Xr = 0; Xr < Qe.length; Xr++)
                for (var Jr = Dn + Qe[Xr], Ir = 0; Ir < wr.length; Ir++)
                  an.push({ x: Jr, y: Ot + wr[Ir] });
              for (var Lr = 0; Lr < Qe.length; Lr++)
                for (var Dr = Dn + Qe[Lr], gi = 0; gi < _r.length; gi++)
                  an.push({ x: Dr, y: Ot - _r[gi] });
            } else {
              for (var bi = 0; bi < Qe.length; bi++)
                for (var yi = Dn + Qe[bi], Xn = 0; Xn < _r.length; Xn++)
                  an.push({ x: yi, y: Ot - _r[Xn] });
              for (var $o = 0; $o < Qe.length; $o++)
                for (var zo = Dn + Qe[$o], Is = 0; Is < wr.length; Is++)
                  an.push({ x: zo, y: Ot + wr[Is] });
            }
          else if (Gn) {
            for (var Ls = 0; Ls < Qe.length; Ls++)
              for (var Uc = Dn + Qe[Ls], Ds = 0; Ds < wr.length; Ds++)
                an.push({ x: Uc, y: Ot + wr[Ds] });
            for (var Di = 0; Di < Qe.length; Di++)
              for (var _l = Dn + Qe[Di], Fs = 0; Fs < _r.length; Fs++)
                an.push({ x: _l, y: Ot - _r[Fs] });
          } else {
            for (var oo = 0; oo < Qe.length; oo++)
              for (var wl = Dn + Qe[oo], ka = 0; ka < _r.length; ka++)
                an.push({ x: wl, y: Ot - _r[ka] });
            for (var Us = 0; Us < Qe.length; Us++)
              for (var $c = Dn + Qe[Us], $s = 0; $s < wr.length; $s++)
                an.push({ x: $c, y: Ot + wr[$s] });
          }
          for (var El = !1, so = 0; so < an.length; so++)
            if (!ro(ir, an[so].x, an[so].y)) {
              ir.x = an[so].x, ir.y = an[so].y, El = !0;
              break;
            }
          if (!El) {
            for (var Sl = Number.POSITIVE_INFINITY, xl = Dn, kl = Ot + (Gn ? 28 : -28), Ca = yr(ir), Bo = vr(ir), jo = 0; jo < an.length; jo++) {
              var vi = 0;
              let oe = an[jo].x, ln = an[jo].y;
              for (var zs = 0; zs < S.length; zs++) {
                var Pn = S[zs];
                if (!(Pn.id === ir.id || Pn.parent >= 0) && !(Pn.type === "resource" && !Do[Pn.id])) {
                  var Ma = Ca + yr(Pn) + Nr, _i = Bo + vr(Pn) + Nr, Cl = Ma - Math.abs(oe - Pn.x), qo = _i - Math.abs(ln - Pn.y);
                  if (Cl > 0 && qo > 0 && (vi += Cl * qo), Pn.type === "resource" && Do[Pn.id]) {
                    var Ho = Math.abs(oe - Pn.x), Wo = Math.abs(ln - Pn.y), Vo = Ca + yr(Pn) + Ea, Ml = Bo + vr(Pn) + vl;
                    Ho < Vo && (vi += (Vo - Ho) * yl), Wo < Ml && (vi += (Ml - Wo) * yl);
                  }
                }
              }
              var zc = Math.abs(oe - Dn) + Math.abs(ln - Ot);
              vi += zc * 0.01, vi < Sl && (Sl = vi, xl = oe, kl = ln);
            }
            ir.x = xl, ir.y = kl;
          }
          Do[ir.id] = !0, Uo++;
        }
        for (var Er = [], Ko = 0; Ko < S.length; Ko++)
          S[Ko].parent < 0 && Er.push(S[Ko]);
        for (var sr = 0; sr < 100; sr++) {
          for (var wi = !1, Yo = 0; Yo < Er.length; Yo++)
            for (var Bs = Yo + 1; Bs < Er.length; Bs++) {
              var ar = Er[Yo], lr = Er[Bs], Al = yr(ar) + yr(lr) + Nr - Math.abs(ar.x - lr.x), Qr = vr(ar) + vr(lr) + Nr - Math.abs(ar.y - lr.y);
              Al > 0 && Qr > 0 && (ar.type === "resource" && lr.type !== "resource" ? ar.y += ar.y <= lr.y ? -Qr : Qr : lr.type === "resource" && ar.type !== "resource" ? lr.y += lr.y <= ar.y ? -Qr : Qr : ar.y <= lr.y ? (ar.y -= Qr / 2, lr.y += Qr / 2) : (ar.y += Qr / 2, lr.y -= Qr / 2), wi = !0);
            }
          if (!wi) break;
        }
        for (var Aa = 0; Aa < 50; Aa++) {
          for (var Ta = !1, Fr = 0; Fr < Er.length; Fr++) {
            var cr = Er[Fr];
            if (cr.type === "resource")
              for (var Tl = vr(cr), ao = yr(cr), js = Tl + 8, Go = 0; Go < W.length; Go++) {
                var Zr = W[Go];
                if (!(Zr.type !== "flow" && Zr.type !== "depends") && !(Zr.source.id === cr.id || Zr.target.id === cr.id)) {
                  var Xo = Zr.source.x, Ra = Zr.source.y, Jo = Zr.target.x, Rl = Zr.target.y, Pl = Math.min(Xo, Jo), Ol = Math.max(Xo, Jo);
                  if (!(cr.x + ao < Pl - Nr || cr.x - ao > Ol + Nr)) {
                    var lo = Jo - Xo;
                    Math.abs(lo) < 1 && (lo = lo >= 0 ? 1 : -1);
                    var Pa = Math.max(0, Math.min(1, (cr.x - Xo) / lo)), Bc = Ra + (Rl - Ra) * Pa, co = Bc - cr.y;
                    Math.abs(co) < js && (cr.y += co >= 0 ? -(js - Math.abs(co)) : js - Math.abs(co), Ta = !0);
                  }
                }
              }
          }
          if (!Ta) break;
        }
        for (let Ot = 0; Ot < S.length; Ot++) {
          var jn = S[Ot];
          if (!(jn.parent < 0)) {
            var ti = S[jn.parent];
            if (ti)
              if (jn.suboperindex >= 0) {
                var uo = ti.halfW ? 2 * ti.halfW : 105, Nl = uo / 2, Oa = 8;
                jn.y = ti.y, jn.x = ti.x - Nl + Oa + (jn.suboperindex - 0.5) * (uo - 2 * Oa) / ti.numsuboperations;
              } else
                jn.x = ti.x, jn.y = ti.y + (jn.suboperindex + ti.numsuboperations + 1) * 30 - 5;
          }
        }
        for (var Fi = {}, qs = 0; qs < W.length; qs++) {
          var Ei = W[qs];
          if (Ei.type !== "flow") continue;
          let Ot, oe;
          if (Ei.source.type === "buffer")
            Ot = Ei.source, oe = Ei.target;
          else if (Ei.target.type === "buffer")
            Ot = Ei.target, oe = Ei.source;
          else continue;
          var Qo = oe.y;
          oe.parent >= 0 && S[oe.parent] && (Qo = S[oe.parent].y), Fi[Ot.id] || (Fi[Ot.id] = []), Fi[Ot.id].push(Qo);
        }
        for (var Hs = 0; Hs < S.length; Hs++) {
          var fo = S[Hs];
          if (fo.type === "buffer" && Fi[fo.id] && Fi[fo.id].length > 0) {
            var Na = Fi[fo.id];
            fo.y = Na.reduce(function(Ot, oe) {
              return Ot + oe;
            }, 0) / Na.length;
          }
        }
        function Ws() {
          for (var Ot = {}, oe = 0; oe < S.length; oe++) {
            var ln = S[oe];
            if (!(ln.parent >= 0) && ln.type !== "resource") {
              var oi = ln.level;
              Ot[oi] || (Ot[oi] = []), Ot[oi].push(ln);
            }
          }
          for (var _o in Ot) {
            var mn = Ot[_o];
            if (!(mn.length < 2)) {
              mn.sort(function(Wc, Vc) {
                return Wc.y - Vc.y;
              });
              for (var gn = 0, rs = 0; rs < mn.length; rs++) gn += mn[rs].y;
              gn /= mn.length;
              for (var Ci = 1; Ci < mn.length; Ci++) {
                var is = mn[Ci - 1].y + ct;
                mn[Ci].y < is && (mn[Ci].y = is);
              }
              for (var os = 0, qa = 0; qa < mn.length; qa++) os += mn[qa].y;
              os /= mn.length;
              for (var Hc = gn - os, Ha = 0; Ha < mn.length; Ha++) mn[Ha].y += Hc;
            }
          }
        }
        Ws();
        for (var ei = {}, Ui = {}, Vs = 0; Vs < W.length; Vs++) {
          var Ks = W[Vs];
          if (Ks.type !== "flow" || Ks.target.type !== "buffer") continue;
          let Ot = Ks.source;
          Ot.parent >= 0 && S[Ot.parent] && (Ot = S[Ot.parent]), ei[Ot.id] || (ei[Ot.id] = []), ei[Ot.id].push(Ks.target.y), Ui[Ot.id] = Ot;
        }
        for (var Ys in Ui) {
          var Zo = Ui[Ys];
          if (!(Zo.parent >= 0)) {
            var ho = ei[Zo.id];
            ho && ho.length > 0 && (Zo.y = ho.reduce(function(Ot, oe) {
              return Ot + oe;
            }, 0) / ho.length);
          }
        }
        Ws();
        for (let Ot = 0; Ot < S.length; Ot++) {
          var Ur = S[Ot];
          if (!(Ur.parent < 0)) {
            var qn = S[Ur.parent];
            if (qn)
              if (Ur.suboperindex >= 0) {
                var Si = qn.halfW ? 2 * qn.halfW : 105, po = Si / 2, Ia = 8;
                Ur.y = qn.y, Ur.x = qn.x - po + Ia + (Ur.suboperindex - 0.5) * (Si - 2 * Ia) / qn.numsuboperations;
              } else
                Ur.x = qn.x, Ur.y = qn.y + (Ur.suboperindex + qn.numsuboperations + 1) * 30 - 5;
          }
        }
        for (var La = ct / 2, mo = 0; mo < 100; mo++) {
          for (var Da = !1, Gs = 0; Gs < Er.length; Gs++)
            for (var Xs = Gs + 1; Xs < Er.length; Xs++) {
              var Hn = Er[Gs], ur = Er[Xs], jc = yr(Hn) + yr(ur) + Nr - Math.abs(Hn.x - ur.x), $r = vr(Hn) + vr(ur) + La - Math.abs(Hn.y - ur.y);
              jc > 0 && $r > 0 && (Hn.type === "resource" && ur.type !== "resource" ? Hn.y += Hn.y <= ur.y ? -$r : $r : ur.type === "resource" && Hn.type !== "resource" ? ur.y += ur.y <= Hn.y ? -$r : $r : Hn.y <= ur.y ? (Hn.y -= $r / 2, ur.y += $r / 2) : (Hn.y += $r / 2, ur.y -= $r / 2), Da = !0);
            }
          if (!Da) break;
        }
        for (var Fa = 0; Fa < S.length; Fa++) {
          var zr = S[Fa];
          if (!(zr.parent < 0)) {
            var ni = S[zr.parent];
            if (ni)
              if (zr.suboperindex >= 0) {
                var Ua = ni.halfW ? 2 * ni.halfW : 105, qc = Ua / 2, $i = 8;
                zr.y = ni.y, zr.x = ni.x - qc + $i + (zr.suboperindex - 0.5) * (Ua - 2 * $i) / ni.numsuboperations;
              } else
                zr.x = ni.x, zr.y = ni.y + (zr.suboperindex + ni.numsuboperations + 1) * 30 - 5;
          }
        }
        for (var xi = 0; xi < S.length; xi++) {
          var Jn = S[xi];
          if (Jn.type === "resource") {
            var ts = Lo[Jn.id] || [];
            if (ts.length) {
              for (var ri = 0, zi = 0, $a = 0; $a < ts.length; $a++) {
                var ii = ts[$a];
                ii.parent >= 0 && S[ii.parent] && (ii = S[ii.parent]), ri += ii.y, zi += ii.x;
              }
              ri /= ts.length, zi /= ts.length;
              var go = di[Jn.id] || -1, za = Math.abs(Jn.y - ri) < 80, Js = go < 0 && Jn.y >= ri - 10 || go > 0 && Jn.y <= ri + 10;
              if (za || Js) {
                for (var bo = [152, 192, 232, 272, 320, 376, 440, 512, 600], yo = [220, 280, 360, 460, 580, 720, 880], es = [0], vo = 1; vo <= 4; vo++)
                  es.push(-vo * F * 0.1), es.push(vo * F * 0.1);
                for (var ns = go > 0, ki = !1, Ba = 0; Ba < es.length; Ba++) {
                  for (var Qs = zi + es[Ba], Il = ns ? yo : bo, Ll = ns ? 1 : -1, Bi = 0; Bi < Il.length; Bi++) {
                    var Dl = ri + Ll * Il[Bi];
                    if (!ro(Jn, Qs, Dl)) {
                      Jn.x = Qs, Jn.y = Dl, ki = !0;
                      break;
                    }
                  }
                  if (ki) break;
                  for (var Zs = ns ? bo : yo, Fl = ns ? -1 : 1, Sr = 0; Sr < Zs.length; Sr++) {
                    var ja = ri + Fl * Zs[Sr];
                    if (!ro(Jn, Qs, ja)) {
                      Jn.x = Qs, Jn.y = ja, ki = !0;
                      break;
                    }
                  }
                  if (ki) break;
                }
                ki || (Jn.y = ri + (ns ? 152 : -152));
              }
            }
          }
        }
        Ro();
      }
      function Re(V) {
        const ct = [];
        for (const H in $) ct.push(parseFloat(H));
        ct.sort((H, bt) => H - bt);
        const pt = [];
        for (let H = 0; H < ct.length; H++)
          pt.push({
            level: ct[H],
            x: F * (0.5 + J - ct[H]),
            y: 900,
            show_upstream: H < ct.length - 1,
            show_downstream: H > 0
          });
        Mt = rt.append("svg:g"), st = Mt.selectAll("g.level-control").data(pt).enter().append("svg:g").attr("class", "level-control").attr("transform", (H) => "translate(" + H.x + " " + H.y + ")"), st.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (H) => H.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (H) => ui(H, "upstream")).append("svg:title").text(ne("Collapse/expand upstream")), st.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-upstream-horizontal"
        ).attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (H) => H.show_upstream ? null : "none").on("click", (H) => ui(H, "upstream")), st.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-upstream-vertical"
        ).attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (H) => H.show_upstream ? null : "none").on("click", (H) => ui(H, "upstream")), st.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (H) => H.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (H) => ui(H, "downstream")).append("svg:title").text(ne("Collapse/expand downstream")), st.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-downstream-horizontal"
        ).attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (H) => H.show_downstream ? null : "none").on("click", (H) => ui(H, "downstream")), st.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-downstream-vertical"
        ).attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (H) => H.show_downstream ? null : "none").on("click", (H) => ui(H, "downstream")), Wt();
      }
      return {
        id: "path",
        globals: { reslistfmt: se },
        mount(V, ct) {
          if (V && (Ft = V), ct)
            try {
              Le(ct);
            } catch (pt) {
              console.error("Failed to draw the supply path graph", pt);
            }
        },
        update(V) {
          if (V)
            try {
              Le(V);
            } catch (ct) {
              console.error("Failed to draw the supply path graph", ct);
            }
        },
        resize: Oe,
        destroy(V = null) {
          if (Te(), ae(), ce && (clearTimeout(ce), ce = null), Ge = null, ze(), ut(), at && at.stop(), rt)
            try {
              rt.remove();
            } catch {
            }
          try {
            Om(V || Ft);
          } catch {
          }
          U = null, G = null, dt = null, st = null, Mt = null, rt = null, nt = null, gt = null, Ct = { translate: [0, 0], scale: 1 };
          for (const ct in Qt) delete Qt[ct];
          for (const ct in fe) delete fe[ct];
          (!V || V === Ft) && (Ft = null);
        }
      };
    }
    xc(ep, n);
    const { meta: o, loading: l, error: u, isNotFound: p, reload: m, origin: b, search: v } = k0(["path"]);
    return (E, A) => (vt(), St("div", null, [
      q(l) ? (vt(), St("div", BE, [...A[1] || (A[1] = [
        B("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : q(p) ? (vt(), Hr(q(C0), { key: 1 })) : q(u) ? (vt(), St("div", jE, [
        He(Et(q(ne)("Failed to load this report.")) + " ", 1),
        B("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: A[0] || (A[0] = af((...R) => q(m) && q(m)(...R), ["prevent"]))
        }, Et(q(ne)("Retry")), 1)
      ])) : q(o) ? (vt(), Hr(DE, {
        key: 3,
        meta: q(o),
        origin: q(b),
        search: q(v)
      }, null, 8, ["meta", "origin", "search"])) : ee("", !0)
    ]));
  }
}, HE = {
  __name: "ProblemReportView",
  props: {
    title: { type: String, default: null },
    postTitle: { type: String, default: null },
    helpUrl: { type: String, default: null }
  },
  setup(e) {
    function n({ prefix: o = "" } = {}) {
      function l(u, p, m) {
        let b;
        if (m.entity === "material") b = "input/buffer";
        else if (m.entity === "capacity") b = "input/resource";
        else if (m.entity === "forecast") {
          const v = m.owner.substring(0, m.owner.lastIndexOf(" - "));
          return pc(u) + '<a href="' + o + "/detail/forecast/forecast/" + Ed(v) + '/"><span class="ps-1 context fa fa-caret-right"></span></a>';
        } else m.entity === "demand" ? b = "input/demand" : b = "input/operation";
        return pc(u) + '<a href="' + o + "/detail/" + b + "/" + Ed(u) + '/"><span class="ps-2 context fa fa-caret-right"></span></a>';
      }
      return { globals: { probfmt: l } };
    }
    return xc(M0, n), (o, l) => (vt(), Hr(q(lf), {
      title: e.title,
      "post-title": e.postTitle,
      "help-url": e.helpUrl
    }, {
      save_undo_buttons: Kn((u) => [
        $n(o.$slots, "save_undo_buttons", tr(er(u)))
      ]),
      toolicons: Kn((u) => [
        $n(o.$slots, "toolicons", tr(er(u)))
      ]),
      "toolicons-extra": Kn((u) => [
        $n(o.$slots, "toolicons-extra", tr(er(u)))
      ]),
      after_table: Kn((u) => [
        $n(o.$slots, "after_table", tr(er(u)))
      ]),
      "empty-message": Kn((u) => [
        $n(o.$slots, "empty-message", tr(er(u)))
      ]),
      _: 3
    }, 8, ["title", "post-title", "help-url"]));
  }
}, WE = {
  key: 0,
  class: "text-center mt-5"
}, VE = {
  key: 1,
  class: "alert alert-warning m-3",
  role: "alert"
}, Fu = "freppledb.forecast.planning", KE = "/static/forecast/spa/main.js", YE = "/static/forecast/editor.css", Gh = {
  __name: "ForecastEditorView",
  setup(e) {
    const n = F0(), o = A0(), l = yn(null), u = yn(!1), p = yn(null);
    let m = !1;
    function b(R) {
      return new Promise((S, W) => {
        if (document.querySelector(
          `script[data-forecast-editor="${R}"]`
        )) {
          S();
          return;
        }
        const j = document.createElement("script");
        j.type = "module", j.src = R, j.dataset.forecastEditor = R, j.onload = () => S(), j.onerror = () => W(new Error(`failed to load ${R}`)), document.head.appendChild(j);
      });
    }
    function v(R) {
      if (document.querySelector(`link[data-forecast-editor="${R}"]`)) return;
      const S = document.createElement("link");
      S.rel = "stylesheet", S.href = R, S.dataset.forecastEditor = R, document.head.appendChild(S);
    }
    function E(R, S) {
      window.measures = R.measures || {}, window.bucketsperyear = R.bucketsperyear || [], window.currentbucket = R.currentbucket || "", window.currentdate = R.currentdate || "", window.language = o.language, window.service_token = R.token || "", window.service_url = R.proxied ? `/svc/${o.database}/` : `${location.protocol}//${R.port}/`, I0({ preferences: S, favorites: S.favorites || {} });
    }
    async function A() {
      u.value = !0, p.value = null;
      try {
        v(YE);
        const [R] = await Promise.all([
          R0(`${n.path}?format=json`, o, {
            headers: P0(o, Fu)
          }),
          b(KE)
        ]);
        O0(o, Fu, R);
        const S = await N0(o, Fu);
        E(R, S), R.title && o.pushCrumb(R.title, n.fullPath), await wd("forecast:mount-request", "forecast:mounted", {
          target: l.value
        }), m = !0;
      } catch (R) {
        p.value = R, m = !1;
      } finally {
        u.value = !1;
      }
    }
    return sl(A), sf(() => {
      m && (m = !1, wd("forecast:unmount-request", "forecast:unmounted", {}, 2e3).catch(
        () => {
        }
      ));
    }), (R, S) => (vt(), St(en, null, [
      Ri(q(T0), {
        title: q(ne)("Forecast editor"),
        "help-url": "user-interface/plan-analysis/forecast-editor.html"
      }, null, 8, ["title"]),
      B("div", null, [
        u.value ? (vt(), St("div", WE, [...S[0] || (S[0] = [
          B("div", {
            class: "spinner-border",
            role: "status",
            "aria-hidden": "true"
          }, null, -1)
        ])])) : p.value ? (vt(), St("div", VE, [
          He(Et(q(ne)("The forecast editor could not be loaded.")) + " ", 1),
          B("a", {
            href: "",
            class: "text-decoration-underline ms-2",
            onClick: af(A, ["prevent"])
          }, Et(q(ne)("Retry")), 1)
        ])) : ee("", !0),
        hr(B("div", {
          ref_key: "host",
          ref: l
        }, null, 512), [
          [tp, !p.value]
        ])
      ])
    ], 64));
  }
}, us = (e) => e && e.charAt(0).toUpperCase() + e.slice(1), sc = (e, n) => window.grid.formatNumber(e, n), kr = (e) => window.admin_escape(e);
function GE(e = "table") {
  return { mountRoot: null, currentMode: e || "table" };
}
function XE(e, n, o, l) {
  e.mountRoot = n || null, o && l(o, n);
}
function JE(e, n, o) {
  n && o(n, e.mountRoot);
}
function QE(e, n) {
  try {
    Om(n || e.mountRoot);
  } catch {
  }
  e.mountRoot = null;
}
function ZE(e, n) {
  e.currentMode = n || "table";
}
const tS = {
  __name: "ForecastPivotView",
  setup(e) {
    function n({
      prefix: o = "",
      store: l = null,
      extra: u = {},
      mode: p = "table",
      d3: m = null,
      graph: b = null
    } = {}) {
      let v = [];
      const E = GE(p);
      let A = [], R = [], S = ["", ""];
      const W = u && u.proxied ? `/svc/${l && l.database || "default"}/` : `${location.protocol}//${u.port}/`, et = u.token || "";
      function j(at, gt, Mt) {
        A = at || [], R = gt || [], v = Mt || [];
        try {
          S = u.currency ? JSON.parse(u.currency) : ["", ""];
        } catch {
          S = ["", ""];
        }
        window.currency = S;
      }
      function Z() {
        const at = window.jQuery, gt = window.event;
        if (!gt || !gt.target) return;
        const Mt = at(gt.target).offset().left, Ct = at("#grid_frozen").offset().left + at("#grid_frozen").width(), $t = at("#gbox_grid").offset().left + at("#gbox_grid").width();
        if (Mt < Ct || Mt + at(gt.target).width() > $t) {
          const Ut = at(".ui-jqgrid-bdiv");
          Ut.scrollLeft(Ut.scrollLeft() + Mt - Ct - 3);
        }
      }
      function $() {
        const at = window.jQuery, gt = [];
        return at(".dirty-cell").each(function() {
          const Mt = window.jQuery.jgrid.getCellIndex(at(this).closest("td,th")), Ct = at(this).closest("tr").attr("id"), $t = at("#grid").jqGrid("getRowData", Ct), Ut = at("#grid").jqGrid("getGridParam", "colModel")[Mt], ce = at(this).attr("data-measure"), Ge = at(this).attr("tabindex");
          gt.push({
            id: Ct,
            item: $t.item,
            location: $t.location,
            customer: $t.customer,
            startdate: Ut.startdate,
            enddate: Ut.enddate,
            [ce]: at(this).val() ? at(this).val() : A[R[Ge]].defaultvalue
          });
        }), gt;
      }
      function D(at) {
        const gt = window.jQuery;
        gt(at.target).addClass("dirty-cell"), window.upload.select();
      }
      function J(at, gt) {
        const Mt = window.jQuery;
        Mt.ajax({
          url: W + "forecast/detail/",
          data: JSON.stringify(at),
          type: "POST",
          headers: { Authorization: "Bearer " + et },
          contentType: "application/json",
          success: function() {
            window.upload.undo(), Mt("#save i").addClass("hidden"), Mt(".ng-dirty").removeClass("ng-dirty"), typeof gt < "u" && gt();
          },
          error: window.ajaxerror
        });
      }
      function F(at, gt, Mt) {
        let Ct = "";
        for (const $t in R) {
          const Ut = A[R[$t]];
          if (at[0] == 1 && Ut.mode_past == "edit" || at[1] == 1 && Ut.mode_future == "edit")
            Ct += '<input type="number" class="w-100 smallpadding" data-measure="' + Ut.key + '" value="' + (at[R[$t]] === null ? "" : at[R[$t]]) + '" tabindex="' + $t + '" oninput="onChange(event)" onclick="$(this).select();" onfocus="assureVisible()"/><br>';
          else if (at[0] == 1 && Ut.mode_past == "view" || at[1] == 1 && Ut.mode_future == "view") {
            const ce = Ut.key.includes("backlog") && at[R[$t]] !== null && at[R[$t]] > 0;
            switch (ce && (Ct += "<span class='red'>"), Ut.formatter == "currency" ? Ct += S[0] + sc(at[R[$t]], 2) + S[1] : Ct += sc(at[R[$t]]), ce && (Ct += "</span>"), Ut.key) {
              case "orderstotal":
              case "orderstotalvalue":
                at[R[$t]] != 0 && (Ct += `<a href="${o}/forecast/demand/?noautofilter&item__name__ico=` + kr(Mt.item) + "&location__name__ico=" + kr(Mt.location) + "&customer__name__ico=" + kr(Mt.customer) + "&o=5a&due__gte=" + gt.colModel.startdate + "&due__lt=" + gt.colModel.enddate + '">&nbsp;<span class="fa fa-caret-right"></span></a>'), at[2] && (Ct += '&nbsp;<span class="fa fa-warning text-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="' + ne("Demand outlier") + '"></span>');
                break;
              case "ordersopen":
              case "ordersopenvalue":
                at[R[$t]] != 0 && (Ct += `<a href="${o}/forecast/demand/?noautofilter&item__name__ico=` + kr(Mt.item) + "&location__name__ico=" + kr(Mt.location) + "&customer__name__ico=" + kr(Mt.customer) + "&o=5a&due__gte=" + gt.colModel.startdate + "&due__lt=" + gt.colModel.enddate + '&status=open" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
              case "ordersplanned":
              case "ordersplannedvalue":
                at[1] === 1 && at[R[$t]] != 0 && (Ct += `<a href="${o}/data/input/deliveryorder/?noautofilter&item=` + kr(Mt.item) + "&location=" + kr(Mt.location) + "&cust=" + kr(Mt.customer) + "&o=5a&enddate__gte=" + gt.colModel.startdate + "&enddate__lt=" + gt.colModel.enddate + '&orders=True" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
              case "forecastplanned":
              case "forecastplannedvalue":
                at[1] === 1 && at[R[$t]] != 0 && Mt.hasForecastRecord == "True" && (Ct += `<a href="${o}/demandpegging/forecast/` + kr(Mt.forecast) + "/?noautofilter&startdate=" + gt.colModel.startdate + "&enddate=" + gt.colModel.enddate + '" tabindex="-1">&nbsp;<span class="fa fa-caret-right"></span></a>');
                break;
            }
            Ut.editable && (Ct += '<input type="number" style="width: 0; padding-left: 0 !important; padding-right: 0 !important;" class="invisible border-start-0 border-end-0 smallpadding"/>'), Ct += "<br>";
          } else
            Ut.editable ? Ct += '<input type="number" style="width: 0" class="invisible smallpadding"></input><br>' : Ct += '<span class="invisible">-</span><br>';
        }
        return Ct;
      }
      function rt(at, gt = null) {
        gt && (E.mountRoot = gt);
        const Mt = gt || E.mountRoot, Ct = m;
        if (!Ct) return;
        const $t = b, Ut = window.jQuery;
        Ut("#curerror").html("");
        const ce = FE(Mt), Ge = !!ce, _e = Ge ? { top: 0, right: 100, bottom: 30, left: 70 } : { top: 0, right: 0, bottom: 0, left: 70 }, Qt = Ge ? UE(ce, "#graph", "#graph") : { width: $E(Mt, "#grid_graph"), height: 80 }, fe = Qt.width - _e.left - _e.right, Me = Qt.height - _e.top - _e.bottom, Ft = {};
        for (const Zt of R) Ft[A[Zt].key] = 0;
        const ge = [];
        let Yt = 0;
        for (const Zt in v)
          ge.push(v[Zt].name), Yt = Math.max(v[Zt].name.length, Yt);
        const re = Ct.scale.ordinal().domain(ge).rangeRoundBands([0, fe], 0), Ee = re.rangeBand();
        E.currentMode === "graph" && $t && $t.header && $t.header(_e.left, re);
        const se = Ct.scale.linear().rangeRound([Me, 0]);
        zE({ hostEl: Mt, singleEl: ce, single: Ge }).forEach((Zt, we) => {
          Ut(Zt).html("");
          const jt = Ct.select(Zt).append("svg").attr("class", "graphcell").attr("width", fe + _e.left + _e.right).attr("height", Me + _e.top + _e.bottom).append("g").attr("transform", "translate(" + _e.left + "," + _e.top + ")");
          let Ae = 0;
          const zn = 0, fn = [];
          for (const N in v) {
            const z = at.rows[we][v[N].name], ut = {
              forecast: at.rows[we].forecast,
              bucket: N
            };
            for (const Nt in A) ut[A[Nt].key] = z[Nt];
            fn.push(ut), ut.forecastoverride > Ae && ("forecastoverride" in Ft || "forecastoverridevalue" in Ft) && (Ae = ut.forecastoverride), ut.forecasttotal > Ae && ("forecasttotal" in Ft || "forecasttotalvalue" in Ft) && (Ae = ut.forecasttotal), ut.orderstotal > Ae && ("orderstotal" in Ft || "orderstotalvalue" in Ft) && (Ae = ut.orderstotal), ut.ordersplanned + ut.forecastplanned > Ae && ("ordersplanned" in Ft || "ordersplannedvalue" in Ft) && ("forecastplanned" in Ft || "forecastplannedvalue" in Ft) ? Ae = ut.ordersplanned + ut.forecastplanned : ut.ordersplanned > Ae && ("ordersplanned" in Ft || "ordersplannedvalue" in Ft) ? Ae = ut.ordersplanned : ut.forecastplanned > Ae && ("forecastplanned" in Ft || "forecastplannedvalue" in Ft) && (Ae = ut.forecastplanned), ut.backlog > Ae && ("backlog" in Ft || "backlogvalue" in Ft) && (Ae = ut.backlog);
          }
          se.domain([zn, Ae]);
          const Cn = se(0);
          jt.selectAll("g").data(fn).enter().append("g").attr(
            "transform",
            (N) => "translate(" + re(v[N.bucket].name) + ",0)"
          ).each(function(N) {
            const z = Ct.select(this);
            N.ordersopen > 0 && ("ordersopen" in Ft || "ordersopenvalue" in Ft) && z.append("rect").attr("width", Ee / 2).attr("height", Cn - se(N.ordersopen)).attr("x", Ee / 2).attr("y", se(N.ordersopen)).style("fill", "var(--frepple-color-orders-open, #2B95EC)"), N.ordersplanned > 0 && ("ordersplanned" in Ft || "ordersplannedvalue" in Ft) && z.append("rect").attr("width", Ee / 2).attr("y", se(N.ordersplanned)).attr("height", Cn - se(N.ordersplanned)).style("fill", "var(--frepple-color-orders-planned, #7B5E08)"), N.forecastplanned > 0 && ("forecastplanned" in Ft || "forecastplannedvalue" in Ft) && z.append("rect").attr("width", Ee / 2).attr("y", se(N.forecastplanned + N.ordersplanned)).attr(
              "height",
              se(N.ordersplanned) - se(N.forecastplanned + N.ordersplanned)
            ).style("fill", "var(--frepple-color-forecast-planned, #F6BD0F)"), z.append("rect").attr("height", Me).attr("width", Ee).attr("fill-opacity", 0).on("click", function() {
              Ct.event.defaultPrevented || N.orderstotal === 0 || (Ct.select("#tooltip").style("display", "none"), window.location = `${o}/forecast/demand/?noautofilter&item__name__ico=` + kr(at.rows[we].item) + "&location__name__ico=" + kr(at.rows[we].location) + "&customer__name__ico=" + kr(at.rows[we].customer) + "&o=5a&due__gte=" + v[N.bucket].startdate + "&o=5a&due__lt=" + v[N.bucket].enddate, Ct.event.stopPropagation());
            }).on("mouseenter", function() {
              let ut = '<div style="text-align:center; font-weight:bold">' + v[N.bucket].name + "</div><table>";
              for (const Nt of R) {
                const Gt = A[Nt];
                (N.future == 1 && Gt.mode_future != "hide" || N.past == 1 && Gt.mode_past != "hide") && (Gt.formatter == "currency" ? ut += "<tr><td>" + Gt.name + '</td><td style="text-align:right">' + S[0] + sc(N[Gt.key], 2) + S[1] + "</td></tr>" : ut += "<tr><td>" + Gt.name + '</td><td style="text-align:right">' + sc(N[Gt.key]) + "</td></tr>");
              }
              ut += "</table>", $t && $t.showTooltip(ut, Ct.event);
            }).on("mouseleave", () => $t && $t.hideTooltip(Ct.event)).on("mousemove", () => $t && $t.moveTooltip(Ct.event));
          });
          const Mn = (N, z, ut) => {
            const Nt = Ct.svg.line().x((Gt) => re(v[Gt.bucket].name) + Ee / 2).y((Gt) => se(z(Gt)));
            jt.append("svg:path").attr("class", "graphline").attr("stroke", ut).attr("d", Nt(fn));
          };
          ("orderstotal" in Ft || "orderstotalvalue" in Ft) && Mn(
            "orderstotal",
            (N) => N.orderstotal,
            "var(--frepple-color-orders-total, #8BBA00)"
          ), ("forecasttotal" in Ft || "forecasttotalvalue" in Ft || "forecastoverride" in Ft || "forecastoverridevalue" in Ft) && (Mn(
            "forecasttotal",
            (N) => N.future == 1 ? N.forecasttotal : 0,
            "var(--frepple-color-forecast, #FF0000)"
          ), Mn(
            "forecasttotal",
            (N) => N.future != 1 ? N.forecasttotal : 0,
            "var(--frepple-color-forecast-past, #FF7B00)"
          )), ("backlog" in Ft || "backlogvalue" in Ft) && Mn("backlog", (N) => N.backlog, "#090808");
          const ze = Ct.svg.axis().scale(se).orient("left").tickFormat(Ct.format("s"));
          if (!Ge && $t && $t.miniAxis)
            jt.append("g").attr("class", "miniaxis").call($t.miniAxis.bind(ze));
          else {
            jt.append("g").attr("class", "y axis").call(ze);
            const N = Math.ceil(v.length / fe * Yt * 10) || 1, z = [];
            for (const de in v)
              de % N === 0 && z.push(v[de].name);
            const ut = Ct.svg.axis().scale(re).tickValues(z).orient("bottom");
            jt.append("g").attr("class", "x axis").attr("transform", "translate(0," + Me + ")").call(ut);
            const Nt = jt.append("g"), Gt = [
              [
                us(ne("open orders")),
                "var(--frepple-color-orders-open, #2B95EC)",
                "ordersopen"
              ],
              [
                us(ne("total orders")),
                "var(--frepple-color-orders-total, #8BBA00)",
                "orderstotal"
              ],
              [
                us(ne("forecast total")),
                "var(--frepple-color-forecast, #FF0000)",
                "forecasttotal"
              ],
              [
                us(ne("planned orders")),
                "var(--frepple-color-orders-planned, #7B5E08)",
                "ordersplanned"
              ],
              [
                us(ne("planned net forecast")),
                "var(--frepple-color-forecast-planned, #F6BD0F)",
                "forecastplanned"
              ],
              [
                us(ne("past forecast")),
                "var(--frepple-color-forecast-past, #FF7B00)",
                "forecasttotal"
              ],
              [
                us(ne("backlog")),
                "var(--frepple-color-backlog, #090808)",
                "backlog"
              ]
            ];
            let qt = 0;
            for (const de of Gt)
              !(de[2] in Ft) && !(de[2] + "value" in Ft) || (Nt.append("rect").attr("x", fe + 82).attr("width", 18).attr("height", 18).style("fill", de[1]).attr("transform", "translate(0," + (qt * 20 + 10) + ")"), Nt.append("text").attr("x", fe + 76).attr("y", 9).attr("dy", ".35em").style("text-anchor", "end").text(de[0]).attr("transform", "translate(0," + (qt * 20 + 10) + ")"), qt += 1);
          }
        });
      }
      function nt(at, gt) {
        XE(E, at, gt, rt);
      }
      function U(at) {
        JE(E, at, rt);
      }
      function G(at) {
        QE(E, at);
      }
      function dt(at) {
        ZE(E, at);
      }
      function st() {
        if (typeof window > "u" || !window.jQuery) return null;
        const at = window.jQuery(window).height();
        return {
          width: window.jQuery(window).width() - 55,
          height: at > 800 || at < 580 ? 280 : at - 520
        };
      }
      return {
        init: j,
        setMode: dt,
        crosses: F,
        mount: nt,
        update: U,
        destroy: G,
        singleSize: st,
        installGlobals() {
          window.assureVisible = Z, window.getDirtyData = $, window.onChange = D, window.saveData = J;
        }
      };
    }
    return xc(L0, n), (o, l) => (vt(), Hr(q(D0), { "help-url": "user-interface/plan-analysis/forecast-report.html" }, {
      toolicons: Kn((u) => [
        $n(o.$slots, "toolicons", tr(er(u)))
      ]),
      "toolicons-extra": Kn((u) => [
        $n(o.$slots, "toolicons-extra", tr(er(u)))
      ]),
      _: 3
    }));
  }
};
function eS({ prefix: e = "" } = {}) {
  function n(m) {
    let b = parseInt(m.color);
    if (m.inventory_item || m.leadtime) {
      if (!isNaN(b))
        return b >= 100 && b < 999999 ? "#008000" : b === 0 ? "#f00" : b === 999999 ? "white" : (b = Math.round(b / 100 * 255), "rgb(255," + b + ",0)");
    } else {
      const v = Math.round(parseInt(m.delay) / 8640) / 10;
      if (parseInt(m.criticality) === 999) return "#f00";
      if (v < 0 || v === 0) return "#008000";
      if (v > 0)
        return b > 100 || b < 0 ? "#f00" : "rgb(255," + Math.round(b / 100 * 255) + ",0)";
    }
    return "rgb(111,111,255)";
  }
  function o(m) {
    return typeof m == "string" || m instanceof String ? m.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") : m;
  }
  function l(m, b, v) {
    const E = window.gantt, A = {
      MO: "manufacturingorder",
      WO: "workorder",
      PO: "purchaseorder",
      DO: "distributionorder",
      DLVR: "deliveryorder"
    }, R = window.jQuery("#jqgh_grid_operationplans").width() || 1, S = R / 1e4, W = 1e4 / R * 0.5, et = [], j = (v.operationplans || []).slice().sort(($, D) => {
      const J = Number($.start_ts ?? $.startdate ?? $.x ?? 0), F = Number(D.start_ts ?? D.startdate ?? D.x ?? 0);
      if (J !== F) return J - F;
      const rt = Number($.end_ts ?? $.enddate ?? ($.x ?? 0) + ($.w ?? 0)), nt = Number(D.end_ts ?? D.enddate ?? (D.x ?? 0) + (D.w ?? 0));
      if (rt !== nt) return rt - nt;
      const U = Number($.x) || 0, G = Number(D.x) || 0;
      if (U !== G) return U - G;
      const dt = Number($.w) || 0, st = Number(D.w) || 0;
      return dt !== st ? dt - st : String($.reference || "").localeCompare(String(D.reference || ""));
    }), Z = [];
    for (const $ of j) {
      const D = Number($.x) || 0, J = Math.max(Number($.w) || 0, 1), F = D + J;
      let rt = 0;
      for (; rt < et.length; ++rt)
        if (D >= et[rt] - W) {
          et[rt] = F;
          break;
        }
      rt >= et.length && et.push(F);
      const nt = A[$.type] || "";
      let G = `<a href="${nt ? `${e}/data/input/${nt}/?reference=${encodeURIComponent(String($.reference || ""))}` : "#"}"><rect class="opplan" x="${D}" y="${-rt * E.rowsize}" fill="${n($)}" width="${J}" height="${E.rowsize - 3}"`;
      $.status === "proposed" && (G += ' fill-opacity="0.5"');
      for (const [dt, st] of Object.entries($))
        st != null && (dt === "w" || dt === "x" || (G += ` data-${dt}="${o(String(st))}"`));
      G += "/></a>", Z.push(G);
    }
    return Z.push(
      `<line x1="${v.due}" y1="${E.rowsize}" x2="${v.due}" y2="-${et.length * E.rowsize}" vector-effect="non-scaling-stroke" stroke="red" stroke-width="1" />`
    ), Z.push(
      `<line x1="${v.current}" y1="${E.rowsize}" x2="${v.current}" y2="-${et.length * E.rowsize}" vector-effect="non-scaling-stroke" stroke="var(--bs-body-color, black)" stroke-width="1" />`
    ), `<svg width="100%" height="${E.rowsize * et.length + 3}px"><g class="transformer" transform="scale(${S},1) translate(0, ${(et.length - 1) * E.rowsize + 3})" title="${et.length}">` + Z.join(`
`) + "</g></svg>";
  }
  function u(m) {
    if (m === void 0 || m === "") return "";
    let b = "";
    for (const v in m)
      b += pc(m[v]) + `<a href="${e}/detail/input/resource/` + window.admin_escape(m[v]) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
    return b;
  }
  function p() {
    const m = this, b = (W) => window.jQuery(m).attr("data-" + W);
    let v = "", E = Math.round(parseFloat(parseInt(b("delay"))) / 8640) / 10;
    E < 0.1 ? E = "" + -E + " days early" : E > 0.1 ? E = "" + E + " days late" : E = "on time", b("description") && (v += ne("description") + ": " + b("description") + "<br>"), b("batch") && (v += ne("batch") + ": " + b("batch") + "<br>");
    const A = b("type"), R = (W) => window.grid ? window.grid.formatNumber(W) : W, S = (W) => ne(W) + "<br>" + (b("operation") ? b("operation") + "<br>" : "") + ne("reference") + ": " + b("reference") + "<br>" + v + ne("start") + ": " + b("startdate") + "<br>" + ne("end") + ": " + b("enddate") + "<br>" + ne("quantity") + ": " + R(parseFloat(b("quantity"))) + "<br>" + (b("required_quantity") != null ? ne("required quantity") + ": " + R(parseFloat(b("required_quantity"))) + "<br>" : "") + ne("criticality") + ": " + b("criticality") + "<br>" + ne("delay") + ": " + E + "<br>" + ne("status") + ": " + ne(b("status")) + "<br>";
    return A === "MO" ? S("manufacturing order") : A === "WO" ? S("work order") : A === "PO" ? S("purchase order").replace(
      "<br>",
      " " + b("item") + " @ " + b("location") + "<br>" + (b("supplier") ? ne("supplier") + ": " + b("supplier") + "<br>" : "")
    ) : A === "DO" ? S("distribution order").replace(
      "<br>",
      " " + b("item") + " @ " + b("location") + "<br>" + (b("origin") ? ne("origin") + ": " + b("origin") + "<br>" : "")
    ) : A === "STCK" ? ne("inventory") + "<br>" + b("item") + " @ " + b("location") + "<br>" + ne("quantity") + ": " + R(parseFloat(b("quantity"))) + "<br>" : A === "DLVR" ? ne("customer delivery") + "<br>" + v + b("item") + " @ " + b("location") + "<br>" + ne("demand") + ": " + b("demand") + "<br>" + ne("start") + ": " + b("startdate") + "<br>" + ne("end") + ": " + b("enddate") + "<br>" + ne("quantity") + ": " + R(parseFloat(b("quantity"))) + "<br>" + ne("criticality") + ": " + b("criticality") + "<br>" + ne("delay") + ": " + E + "<br>" + ne("status") + ": " + ne(b("status")) + "<br>" : "";
  }
  return {
    id: "pegging",
    zoom: !0,
    globals: {
      ganttcell: l,
      reslistfmt: u,
      buildcolor: n,
      escapeAttribute: o,
      buildtooltip: p
    },
    init() {
      window.gantt && window.gantt.header && window.gantt.header(), window.jQuery("#jqgh_grid_operationplans").css("overflow-x", "scroll").scroll(() => window.gantt && window.gantt.scroll());
    },
    update(m) {
      if (window.jQuery("#curerror").html(""), m.rows && m.rows.length === 0) {
        window.jQuery("#content-main").replaceWith(
          window.jQuery('<h2 style="padding:30px">').text(ne("This demand has not been planned"))
        );
        return;
      }
      window.jQuery("#grid").jqGrid("gridResize", { shrinkToFit: !1 }), window.jQuery("svg rect").each(function() {
        window.bootstrap.Tooltip.getOrCreateInstance(this, {
          title: p,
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
const nS = {
  __name: "ForecastPeggingView",
  setup(e) {
    return xc(ep, eS), (n, o) => (vt(), Hr(q(lf), {
      "help-url": "user-interface/plan-analysis/demand-gantt-report.html",
      "post-title": q(ne)("plan")
    }, {
      save_undo_buttons: Kn((l) => [
        $n(n.$slots, "save_undo_buttons", tr(er(l)))
      ]),
      toolicons: Kn((l) => [
        $n(n.$slots, "toolicons", tr(er(l)))
      ]),
      "toolicons-extra": Kn((l) => [
        $n(n.$slots, "toolicons-extra", tr(er(l)))
      ]),
      after_table: Kn((l) => [
        $n(n.$slots, "after_table", tr(er(l)))
      ]),
      _: 3
    }, 8, ["post-title"]));
  }
}, rS = {
  __name: "ForecastGridReportView",
  setup(e) {
    return (n, o) => (vt(), Hr(q(lf), null, {
      save_undo_buttons: Kn((l) => [
        $n(n.$slots, "save_undo_buttons", tr(er(l)))
      ]),
      toolicons: Kn((l) => [
        $n(n.$slots, "toolicons", tr(er(l)))
      ]),
      "toolicons-extra": Kn((l) => [
        $n(n.$slots, "toolicons-extra", tr(er(l)))
      ]),
      after_table: Kn((l) => [
        $n(n.$slots, "after_table", tr(er(l)))
      ]),
      _: 3
    }));
  }
};
let ca = null, rf = null;
function Nm(e) {
  const n = e instanceof HTMLElement ? e : document.getElementById("app");
  if (!n) throw new Error('forecast editor host "#app" not found');
  if (ca && rf === n) return ca;
  Im();
  const o = w0(TE);
  return o.use(gs), o.use(S0()), o.directive("tooltip", IE), o.mount(n), ca = o, rf = n, o;
}
function Im() {
  if (ca) {
    try {
      ca.unmount();
    } catch {
    }
    ca = null, rf = null;
  }
}
function iS(e) {
  const n = e && e.detail ? e.detail : {}, o = n.requestId;
  let l = !0, u = "";
  try {
    Nm(n.target);
  } catch (p) {
    l = !1, u = p && p.message || String(p);
  }
  document.dispatchEvent(
    new CustomEvent("forecast:mounted", { detail: { requestId: o, ok: l, error: u } })
  );
}
function oS(e) {
  const o = (e && e.detail ? e.detail : {}).requestId;
  let l = !0;
  try {
    Im();
  } catch {
    l = !1;
  }
  document.dispatchEvent(
    new CustomEvent("forecast:unmounted", { detail: { requestId: o, ok: l } })
  );
}
document.addEventListener("forecast:mount-request", iS);
document.addEventListener("forecast:unmount-request", oS);
const Xh = () => {
  try {
    Nm();
  } catch {
  }
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Xh) : Xh();
const Lm = (e) => (n, o, l, u) => ({
  path: n,
  name: o,
  component: e,
  meta: { app: "forecast", reportKey: l, ...u || {} }
}), Jh = Lm(tS), Uu = Lm(rS), sS = [
  // The forecast report. ForecastPivotView imports the D3 pivot renderer.
  Jh(
    "/forecast/",
    "forecast-overview",
    "freppledb.forecast.views.OverviewReport"
  ),
  Jh(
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
    component: Gh,
    meta: { app: "forecast" }
  },
  {
    path: "/forecast/editor/:item(.+)/",
    name: "forecast-editor-item",
    component: Gh,
    meta: { app: "forecast" }
  },
  // Forecast master data and the demand forecast.
  Uu(
    "/data/forecast/forecast/",
    "forecast-list",
    "freppledb.forecast.views.ForecastList"
  ),
  Uu(
    "/data/forecast/measure/",
    "forecast-measure-list",
    "freppledb.forecast.views.MeasureList"
  ),
  Uu(
    "/forecast/demand/",
    "forecast-demand-list",
    "freppledb.forecast.views.OrderReport"
  ),
  // The forecast constraint report inherits output's constraint rows.
  // Output's ProblemReportView installs the probfmt globals it needs.
  {
    path: "/constraintforecast/:name(.+)/",
    name: "forecast-constraint",
    component: HE,
    meta: {
      app: "forecast",
      reportKey: "freppledb.forecast.views.ConstraintReport"
    }
  },
  // The pegging tree of a forecast.
  {
    path: "/demandpegging/forecast/:name(.+)/",
    name: "forecast-demandpegging",
    component: nS,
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
    component: qE,
    meta: {
      app: "forecast",
      reportKey: "freppledb.forecast.views.UpstreamForecastPath"
    }
  }
], aS = "forecast", lS = 300, NS = { app: aS, order: lS, routes: sS };
export {
  aS as app,
  NS as default,
  Nm as mountWidget,
  lS as order,
  sS as routes,
  Im as unmountWidget
};
