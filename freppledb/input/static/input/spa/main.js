import { toValue as gl, ref as ye, toRaw as ca, getCurrentScope as zg, onScopeDispose as Ug, getCurrentInstance as jg, inject as Bg, computed as zt, watch as Kn, onMounted as bo, onUnmounted as Pl, shallowRef as Hg, effectScope as Vg, isRef as Wg, defineComponent as da, h as Ri, Fragment as ge, createVNode as We, Text as Yg, resolveDirective as ya, openBlock as R, createElementBlock as A, createElementVNode as g, toDisplayString as U, unref as w, createCommentVNode as dt, normalizeClass as Se, createTextVNode as Ut, withModifiers as Ee, withDirectives as Ce, vModelText as er, renderList as De, nextTick as uo, normalizeStyle as vr, createBlock as zn, Teleport as Gg, Transition as pd, withCtx as an, renderSlot as Nn, resolveDynamicComponent as Kg, reactive as Xg, onBeforeUnmount as $l, vShow as fd, createStaticVNode as Qg, vModelCheckbox as Jg, provide as Il, normalizeProps as nr, guardReactiveProps as rr, createApp as Zg } from "vue";
import { defineStore as t0, createPinia as e0 } from "pinia";
import { useSpaStore as pa, publishPreferences as Sp, t as pe, DetailHeader as n0, capfirst as Ve, callWidget as hd, useReportScreen as Fl, NotFound as ql, useD3Chart as r0, FreppleGrid as Cp, clearScopedSvgs as bi, apiFetch as md, TreeCreatorKey as o0, FormatterCreatorKey as Op, GridReportView as zl } from "@spa";
import { useRoute as a0 } from "vue-router";
function Dp(e, n) {
  return function() {
    return e.apply(n, arguments);
  };
}
const { toString: i0 } = Object.prototype, { getPrototypeOf: jr } = Object, { iterator: _a, toStringTag: Mp } = Symbol, fa = (({ hasOwnProperty: e }) => (n, i) => e.call(n, i))(Object.prototype), Rp = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), Tp = (e, n, i) => e === Object.prototype || !i && n === null, s0 = (e) => {
  if (!Object.isExtensible(e))
    return !1;
  const n = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && n.push(...Object.getOwnPropertySymbols(e)), n.every((i) => {
    if (Rp(i))
      return !1;
    const s = Object.getOwnPropertyDescriptor(e, i);
    return !!s && s.configurable && s.writable === !0;
  });
}, ha = (e, n) => {
  let i = e;
  const s = [];
  for (; i != null; ) {
    if (s.indexOf(i) !== -1)
      return !1;
    s.push(i);
    const d = jr(i);
    if (Tp(i, d, i === e))
      return !1;
    if (fa(i, n))
      return !0;
    i = d;
  }
  return !1;
}, l0 = (e, n) => e != null && ha(e, n) ? e[n] : void 0, u0 = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const n = jr(e);
  if (n === null && s0(e))
    return e;
  const i = /* @__PURE__ */ Object.create(null), s = /* @__PURE__ */ Object.create(null), d = [];
  let h = e;
  for (; h != null && d.indexOf(h) === -1; ) {
    d.push(h);
    const m = h === e ? n : jr(h);
    if (Tp(h, m, h === e))
      break;
    const y = Object.getOwnPropertyNames(h);
    Object.getOwnPropertySymbols && y.push(...Object.getOwnPropertySymbols(h));
    for (const v of y)
      Rp(v) || fa(s, v) || (i[v] = e[v], s[v] = !0);
    h = m;
  }
  return i;
}, Ul = /* @__PURE__ */ ((e) => (n) => {
  const i = i0.call(n);
  return e[i] || (e[i] = i.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), ir = (e) => (e = e.toLowerCase(), (n) => Ul(n) === e), Ui = (e) => (n) => typeof n === e, { isArray: po } = Array, fo = Ui("undefined");
function Uo(e) {
  return e !== null && !fo(e) && e.constructor !== null && !fo(e.constructor) && Hn(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Lp = ir("ArrayBuffer");
function c0(e) {
  let n;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? n = ArrayBuffer.isView(e) : n = e && e.buffer && Lp(e.buffer), n;
}
const d0 = Ui("string"), Hn = Ui("function"), Np = Ui("number"), jo = (e) => e !== null && typeof e == "object", p0 = (e) => e === !0 || e === !1, Ei = (e) => {
  if (!jo(e))
    return !1;
  const n = jr(e);
  return (n === null || n === Object.prototype || jr(n) === null) && // Treat safe own/inherited Symbol.toStringTag or Symbol.iterator members as
  // evidence the value is tagged/iterable, while ignoring members reachable
  // only through shared or terminal prototype boundaries.
  !ha(e, Mp) && !ha(e, _a);
}, f0 = (e) => {
  if (!jo(e) || Uo(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, h0 = ir("Date"), m0 = ir("File"), g0 = (e) => !!(e && typeof e.uri < "u"), b0 = (e) => e && typeof e.getParts < "u", y0 = ir("Blob"), _0 = ir("FileList"), v0 = ir("Set"), w0 = (e) => jo(e) && Hn(e.pipe);
function k0() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const gd = k0(), bd = typeof gd.FormData < "u" ? gd.FormData : void 0, x0 = (e) => {
  if (!e) return !1;
  if (bd && e instanceof bd) return !0;
  const n = jr(e);
  if (!n || n === Object.prototype || !Hn(e.append)) return !1;
  const i = Ul(e);
  return i === "formdata" || // detect form-data instance
  i === "object" && Hn(e.toString) && e.toString() === "[object FormData]";
}, E0 = ir("URLSearchParams"), [S0, C0, O0, D0] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(ir), M0 = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function va(e, n, { allOwnKeys: i = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let s, d;
  if (typeof e != "object" && (e = [e]), po(e))
    for (s = 0, d = e.length; s < d; s++)
      n.call(null, e[s], s, e);
  else {
    if (Uo(e))
      return;
    const h = i ? Object.getOwnPropertyNames(e) : Object.keys(e), m = h.length;
    let y;
    for (s = 0; s < m; s++)
      y = h[s], n.call(null, e[y], y, e);
  }
}
function Ap(e, n) {
  if (Uo(e))
    return null;
  n = n.toLowerCase();
  const i = Object.keys(e);
  let s = i.length, d;
  for (; s-- > 0; )
    if (d = i[s], n === d.toLowerCase())
      return d;
  return null;
}
const lo = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Pp = (e) => !fo(e) && e !== lo;
function bl(...e) {
  const { caseless: n, skipUndefined: i } = Pp(this) && this || {}, s = {}, d = (h, m) => {
    if (m === "__proto__" || m === "constructor" || m === "prototype")
      return;
    const y = n && typeof m == "string" && Ap(s, m) || m, v = fa(s, y) ? s[y] : void 0;
    Ei(v) && Ei(h) ? s[y] = bl(v, h) : Ei(h) ? s[y] = bl({}, h) : po(h) ? s[y] = h.slice() : (!i || !fo(h)) && (s[y] = h);
  };
  for (let h = 0, m = e.length; h < m; h++) {
    const y = e[h];
    if (!y || Uo(y) || (va(y, d), typeof y != "object" || po(y)))
      continue;
    const v = Object.getOwnPropertySymbols(y);
    for (let S = 0; S < v.length; S++) {
      const C = v[S];
      U0.call(y, C) && d(y[C], C);
    }
  }
  return s;
}
const R0 = (e, n, i, { allOwnKeys: s } = {}) => (va(
  n,
  (d, h) => {
    i && Hn(d) ? Object.defineProperty(e, h, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: Dp(d, i),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(e, h, {
      __proto__: null,
      value: d,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: s }
), e), T0 = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), L0 = (e, n, i, s) => {
  e.prototype = Object.create(n.prototype, s), Object.defineProperty(e.prototype, "constructor", {
    __proto__: null,
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    __proto__: null,
    value: n.prototype
  }), i && Object.assign(e.prototype, i);
}, N0 = (e, n, i, s) => {
  let d, h, m;
  const y = {};
  if (n = n || {}, e == null) return n;
  do {
    for (d = Object.getOwnPropertyNames(e), h = d.length; h-- > 0; )
      m = d[h], (!s || s(m, e, n)) && !y[m] && (n[m] = e[m], y[m] = !0);
    e = i !== !1 && jr(e);
  } while (e && (!i || i(e, n)) && e !== Object.prototype);
  return n;
}, A0 = (e, n, i) => {
  e = String(e), (i === void 0 || i > e.length) && (i = e.length), i -= n.length;
  const s = e.indexOf(n, i);
  return s !== -1 && s === i;
}, P0 = (e) => {
  if (!e) return null;
  if (po(e)) return e;
  let n = e.length;
  if (!Np(n)) return null;
  const i = new Array(n);
  for (; n-- > 0; )
    i[n] = e[n];
  return i;
}, $0 = /* @__PURE__ */ ((e) => (n) => e && n instanceof e)(typeof Uint8Array < "u" && jr(Uint8Array)), I0 = (e, n) => {
  const s = (e && e[_a]).call(e);
  let d;
  for (; (d = s.next()) && !d.done; ) {
    const h = d.value;
    n.call(e, h[0], h[1]);
  }
}, F0 = (e, n) => {
  let i;
  const s = [];
  for (; (i = e.exec(n)) !== null; )
    s.push(i);
  return s;
}, q0 = ir("HTMLFormElement"), z0 = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(i, s, d) {
  return s.toUpperCase() + d;
}), { propertyIsEnumerable: U0 } = Object.prototype, j0 = ir("RegExp"), $p = (e, n) => {
  const i = Object.getOwnPropertyDescriptors(e), s = {};
  va(i, (d, h) => {
    let m;
    (m = n(d, h, e)) !== !1 && (s[h] = m || d);
  }), Object.defineProperties(e, s);
}, B0 = (e) => {
  $p(e, (n, i) => {
    if (Hn(e) && ["arguments", "caller", "callee"].includes(i))
      return !1;
    const s = e[i];
    if (Hn(s)) {
      if (n.enumerable = !1, "writable" in n) {
        n.writable = !1;
        return;
      }
      n.set || (n.set = () => {
        throw Error("Can not rewrite read-only method '" + i + "'");
      });
    }
  });
}, H0 = (e, n) => {
  const i = {}, s = (d) => {
    d.forEach((h) => {
      i[h] = !0;
    });
  };
  return po(e) ? s(e) : s(String(e).split(n)), i;
}, V0 = () => {
}, W0 = (e, n) => e != null && Number.isFinite(e = +e) ? e : n;
function Y0(e) {
  return !!(e && Hn(e.append) && e[Mp] === "FormData" && e[_a]);
}
const G0 = (e) => {
  const n = /* @__PURE__ */ new WeakSet(), i = (s) => {
    if (jo(s)) {
      if (n.has(s))
        return;
      if (Uo(s))
        return s;
      if (!("toJSON" in s)) {
        n.add(s);
        let d;
        if (v0(s)) {
          d = [];
          for (const h of s) {
            const m = i(h);
            !fo(m) && d.push(m);
          }
        } else
          d = po(s) ? [] : {}, va(s, (h, m) => {
            const y = i(h);
            !fo(y) && (d[m] = y);
          });
        return n.delete(s), d;
      }
    }
    return s;
  };
  return i(e);
}, K0 = ir("AsyncFunction"), X0 = (e) => e && (jo(e) || Hn(e)) && Hn(e.then) && Hn(e.catch), Ip = ((e, n) => e ? setImmediate : n ? ((i, s) => (lo.addEventListener(
  "message",
  ({ source: d, data: h }) => {
    d === lo && h === i && s.length && s.shift()();
  },
  !1
), (d) => {
  s.push(d), lo.postMessage(i, "*");
}))(`axios@${Math.random()}`, []) : (i) => setTimeout(i))(typeof setImmediate == "function", Hn(lo.postMessage)), Q0 = typeof queueMicrotask < "u" ? queueMicrotask.bind(lo) : typeof process < "u" && process.nextTick || Ip, Fp = (e) => e != null && Hn(e[_a]), J0 = (e) => e != null && ha(e, _a) && Fp(e), ot = {
  isArray: po,
  isArrayBuffer: Lp,
  isBuffer: Uo,
  isFormData: x0,
  isArrayBufferView: c0,
  isString: d0,
  isNumber: Np,
  isBoolean: p0,
  isObject: jo,
  isPlainObject: Ei,
  isEmptyObject: f0,
  isReadableStream: S0,
  isRequest: C0,
  isResponse: O0,
  isHeaders: D0,
  isUndefined: fo,
  isDate: h0,
  isFile: m0,
  isReactNativeBlob: g0,
  isReactNative: b0,
  isBlob: y0,
  isRegExp: j0,
  isFunction: Hn,
  isStream: w0,
  isURLSearchParams: E0,
  isTypedArray: $0,
  isFileList: _0,
  forEach: va,
  merge: bl,
  extend: R0,
  trim: M0,
  stripBOM: T0,
  inherits: L0,
  toFlatObject: N0,
  kindOf: Ul,
  kindOfTest: ir,
  endsWith: A0,
  toArray: P0,
  forEachEntry: I0,
  matchAll: F0,
  isHTMLForm: q0,
  hasOwnProperty: fa,
  hasOwnProp: fa,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: ha,
  getSafeProp: l0,
  toSafeFlatObject: u0,
  reduceDescriptors: $p,
  freezeMethods: B0,
  toObjectSet: H0,
  toCamelCase: z0,
  noop: V0,
  toFiniteNumber: W0,
  findKey: Ap,
  global: lo,
  isContextDefined: Pp,
  isSpecCompliantForm: Y0,
  toJSONObject: G0,
  isAsyncFn: K0,
  isThenable: X0,
  setImmediate: Ip,
  asap: Q0,
  isIterable: Fp,
  isSafeIterable: J0
}, Z0 = ot.toObjectSet([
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
]), tb = (e) => {
  const n = {};
  let i, s, d;
  return e && e.split(`
`).forEach(function(m) {
    d = m.indexOf(":"), i = m.substring(0, d).trim().toLowerCase(), s = m.substring(d + 1).trim();
    const y = ot.hasOwnProp(n, i);
    !i || y && ot.hasOwnProp(Z0, i) || (i === "set-cookie" ? y ? n[i].push(s) : n[i] = [s] : n[i] = y ? n[i] + ", " + s : s);
  }), n;
};
function eb(e) {
  let n = 0, i = e.length;
  for (; n < i; ) {
    const s = e.charCodeAt(n);
    if (s !== 9 && s !== 32)
      break;
    n += 1;
  }
  for (; i > n; ) {
    const s = e.charCodeAt(i - 1);
    if (s !== 9 && s !== 32)
      break;
    i -= 1;
  }
  return n === 0 && i === e.length ? e : e.slice(n, i);
}
const nb = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), rb = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function jl(e, n) {
  return ot.isArray(e) ? e.map((i) => jl(i, n)) : eb(String(e).replace(n, ""));
}
const ob = (e) => jl(e, nb), ab = (e) => jl(e, rb);
function qp(e) {
  const n = /* @__PURE__ */ Object.create(null);
  return ot.forEach(e.toJSON(), (i, s) => {
    n[s] = ab(i);
  }), n;
}
const yd = Symbol("internals");
function aa(e) {
  return e && String(e).trim().toLowerCase();
}
function Si(e) {
  return e === !1 || e == null ? e : ot.isArray(e) ? e.map(Si) : ob(String(e));
}
function ib(e) {
  const n = /* @__PURE__ */ Object.create(null), i = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let s;
  for (; s = i.exec(e); )
    n[s[1]] = s[2];
  return n;
}
const sb = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function Xs(e) {
  let n = 0, i = e.length;
  for (; n < i; ) {
    const s = e.charCodeAt(n);
    if (s !== 9 && s !== 32)
      break;
    n += 1;
  }
  for (; i > n; ) {
    const s = e.charCodeAt(i - 1);
    if (s !== 9 && s !== 32)
      break;
    i -= 1;
  }
  return n === 0 && i === e.length ? e : e.slice(n, i);
}
function lb(e) {
  const n = e.length - 1;
  if (n < 1 || e.charCodeAt(0) !== 34 || e.charCodeAt(n) !== 34)
    return e;
  let i = "";
  for (let s = 1; s < n; s++) {
    const d = e.charCodeAt(s);
    if (d === 34 || d === 92 && (s += 1, s >= n))
      return e;
    i += e[s];
  }
  return i;
}
function ub(e) {
  const n = /* @__PURE__ */ Object.create(null), i = String(e);
  let s = 0, d = !1, h = !1;
  function m(y) {
    const v = Xs(i.slice(s, y)), S = v.indexOf("=");
    if (S < 1)
      return;
    const C = Xs(v.slice(0, S));
    if (!sb.test(C))
      return;
    const F = C.toLowerCase();
    if (F === "__proto__" || F === "constructor" || F === "prototype")
      return;
    const k = Xs(v.slice(S + 1));
    n[F] = lb(k);
  }
  for (let y = 0; y < i.length; y++) {
    const v = i.charCodeAt(y);
    d ? h ? h = !1 : v === 92 ? h = !0 : v === 34 && (d = !1) : v === 34 ? d = !0 : (v === 44 || v === 59) && (m(y), s = y + 1);
  }
  return m(i.length), n;
}
const cb = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Qs(e, n, i, s, d) {
  if (ot.isFunction(s))
    return s.call(this, n, i);
  if (d && (n = i), !!ot.isString(n)) {
    if (ot.isString(s))
      return n.indexOf(s) !== -1;
    if (ot.isRegExp(s))
      return s.test(n);
  }
}
function db(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (n, i, s) => i.toUpperCase() + s);
}
function pb(e, n) {
  const i = ot.toCamelCase(" " + n);
  ["get", "set", "has"].forEach((s) => {
    Object.defineProperty(e, s + i, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: function(d, h, m) {
        return this[s].call(this, n, d, h, m);
      },
      configurable: !0
    });
  });
}
let An = class {
  constructor(n) {
    n && this.set(n);
  }
  set(n, i, s) {
    const d = this;
    function h(y, v, S) {
      const C = aa(v);
      if (!C)
        return;
      const F = ot.findKey(d, C);
      (!F || d[F] === void 0 || S === !0 || S === void 0 && d[F] !== !1) && (d[F || v] = Si(y));
    }
    const m = (y, v) => ot.forEach(y, (S, C) => h(S, C, v));
    if (ot.isPlainObject(n) || n instanceof this.constructor)
      m(n, i);
    else if (ot.isString(n) && (n = n.trim()) && !cb(n))
      m(tb(n), i);
    else if (ot.isObject(n) && ot.isSafeIterable(n)) {
      let y = /* @__PURE__ */ Object.create(null), v, S;
      for (const C of n) {
        if (!ot.isArray(C))
          throw new TypeError("Object iterator must return a key-value pair");
        S = C[0], ot.hasOwnProp(y, S) ? (v = y[S], y[S] = ot.isArray(v) ? [...v, C[1]] : [v, C[1]]) : y[S] = C[1];
      }
      m(y, i);
    } else
      n != null && h(i, n, s);
    return this;
  }
  get(n, i) {
    if (n = aa(n), n) {
      const s = ot.findKey(this, n);
      if (s) {
        const d = this[s];
        if (!i)
          return d;
        if (i === !0)
          return ib(d);
        if (ot.isFunction(i))
          return i.call(this, d, s);
        if (ot.isRegExp(i))
          return i.exec(d);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(n, i) {
    if (n = aa(n), n) {
      const s = ot.findKey(this, n);
      return !!(s && this[s] !== void 0 && (!i || Qs(this, this[s], s, i)));
    }
    return !1;
  }
  delete(n, i) {
    const s = this;
    let d = !1;
    function h(m) {
      if (m = aa(m), m) {
        const y = ot.findKey(s, m);
        y && (!i || Qs(s, s[y], y, i)) && (delete s[y], d = !0);
      }
    }
    return ot.isArray(n) ? n.forEach(h) : h(n), d;
  }
  clear(n) {
    const i = Object.keys(this);
    let s = i.length, d = !1;
    for (; s--; ) {
      const h = i[s];
      (!n || Qs(this, this[h], h, n, !0)) && (delete this[h], d = !0);
    }
    return d;
  }
  normalize(n) {
    const i = this, s = {};
    return ot.forEach(this, (d, h) => {
      const m = ot.findKey(s, h);
      if (m) {
        i[m] = Si(d), delete i[h];
        return;
      }
      const y = n ? db(h) : String(h).trim();
      y !== h && delete i[h], i[y] = Si(d), s[y] = !0;
    }), this;
  }
  concat(...n) {
    return this.constructor.concat(this, ...n);
  }
  toJSON(n) {
    const i = /* @__PURE__ */ Object.create(null);
    return ot.forEach(this, (s, d) => {
      s != null && s !== !1 && (i[d] = n && ot.isArray(s) ? s.join(", ") : s);
    }), i;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([n, i]) => n + ": " + i).join(`
`);
  }
  getSetCookie() {
    const n = this.get("set-cookie");
    return ot.isArray(n) ? n : n == null || n === !1 ? [] : [n];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(n) {
    return n instanceof this ? n : new this(n);
  }
  static parseParameters(n) {
    return ub(n);
  }
  static concat(n, ...i) {
    const s = new this(n);
    return i.forEach((d) => s.set(d)), s;
  }
  static accessor(n) {
    const s = (this[yd] = this[yd] = {
      accessors: {}
    }).accessors, d = this.prototype;
    function h(m) {
      const y = aa(m);
      s[y] || (pb(d, m), s[y] = !0);
    }
    return ot.isArray(n) ? n.forEach(h) : h(n), this;
  }
};
An.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
ot.reduceDescriptors(An.prototype, ({ value: e }, n) => {
  let i = n[0].toUpperCase() + n.slice(1);
  return {
    get: () => e,
    set(s) {
      this[i] = s;
    }
  };
});
ot.freezeMethods(An);
const Ti = "[REDACTED ****]";
function fb(e) {
  if (ot.hasOwnProp(e, "toJSON"))
    return !0;
  let n = Object.getPrototypeOf(e);
  for (; n && n !== Object.prototype; ) {
    if (ot.hasOwnProp(n, "toJSON"))
      return !0;
    n = Object.getPrototypeOf(n);
  }
  return !1;
}
function hb(e, n) {
  const i = new Set(n.map((h) => String(h).toLowerCase())), s = [], d = (h) => {
    if (h === null || typeof h != "object" || ot.isBuffer(h)) return h;
    if (s.indexOf(h) !== -1) return;
    h instanceof An && (h = h.toJSON()), s.push(h);
    let m;
    if (ot.isArray(h))
      m = [], h.forEach((y, v) => {
        const S = d(y);
        ot.isUndefined(S) || (m[v] = S);
      });
    else {
      if (!ot.isPlainObject(h) && fb(h))
        return s.pop(), h;
      m = /* @__PURE__ */ Object.create(null);
      for (const [y, v] of Object.entries(h)) {
        const S = i.has(y.toLowerCase()) ? Ti : d(v);
        ot.isUndefined(S) || (m[y] = S);
      }
    }
    return s.pop(), m;
  };
  return d(e);
}
function _d(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function mb(e) {
  return e.errors.map((i) => {
    try {
      return i && i.message ? _d(i.message) : _d(i);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
let Jt = class zp extends Error {
  static from(n, i, s, d, h, m) {
    let y = n.message;
    !y && ot.isArray(n.errors) && n.errors.length && (y = mb(n));
    const v = new zp(y, i || n.code, s, d, h);
    return Object.defineProperty(v, "cause", {
      __proto__: null,
      value: n,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), v.name = n.name, n.status != null && v.status == null && (v.status = n.status), m && Object.assign(v, m), v;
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
  constructor(n, i, s, d, h) {
    super(n), Object.defineProperty(this, "message", {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: n,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, i && (this.code = i), s && (this.config = s), d && (this.request = d), h && (this.response = h, this.status = h.status);
  }
  toJSON() {
    const n = this.config, i = n && ot.hasOwnProp(n, "redact") ? n.redact : void 0, s = ot.isArray(i) && i.length > 0 ? hb(n, i) : ot.toJSONObject(n);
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
      config: s,
      code: this.code,
      status: this.status
    };
  }
};
Jt.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
Jt.ERR_BAD_OPTION = "ERR_BAD_OPTION";
Jt.ECONNABORTED = "ECONNABORTED";
Jt.ETIMEDOUT = "ETIMEDOUT";
Jt.ECONNREFUSED = "ECONNREFUSED";
Jt.ERR_NETWORK = "ERR_NETWORK";
Jt.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
Jt.ERR_DEPRECATED = "ERR_DEPRECATED";
Jt.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
Jt.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
Jt.ERR_CANCELED = "ERR_CANCELED";
Jt.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
Jt.ERR_INVALID_URL = "ERR_INVALID_URL";
Jt.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const gb = null, Up = 100;
function yl(e) {
  return ot.isPlainObject(e) || ot.isArray(e);
}
function jp(e) {
  return ot.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Js(e, n, i) {
  return e ? e.concat(n).map(function(d, h) {
    return d = jp(d), !i && h ? "[" + d + "]" : d;
  }).join(i ? "." : "") : n;
}
function bb(e) {
  return ot.isArray(e) && !e.some(yl);
}
const yb = ot.toFlatObject(ot, {}, null, function(n) {
  return /^is[A-Z]/.test(n);
});
function ji(e, n, i) {
  if (!ot.isObject(e))
    throw new TypeError("target must be an object");
  n = n || new FormData();
  const s = (M, Q) => {
    const X = ot.getSafeProp(i, M);
    return ot.isUndefined(X) ? Q : X;
  }, d = s("metaTokens", !0), h = s("visitor") || T, m = s("dots", !1), y = s("indexes", !1), v = s("Blob") || typeof Blob < "u" && Blob, S = s("maxDepth", Up), C = v && ot.isSpecCompliantForm(n), F = [];
  if (!ot.isFunction(h))
    throw new TypeError("visitor must be a function");
  function k(M) {
    if (M === null) return "";
    if (ot.isDate(M))
      return M.toISOString();
    if (ot.isBoolean(M))
      return M.toString();
    if (!C && ot.isBlob(M))
      throw new Jt("Blob is not supported. Use a Buffer instead.");
    if (ot.isArrayBuffer(M) || ot.isTypedArray(M)) {
      if (C && typeof v == "function")
        return new v([M]);
      throw new Jt(
        "Blob is not supported. Use a Buffer instead.",
        Jt.ERR_NOT_SUPPORT
      );
    }
    return M;
  }
  function j(M) {
    if (M > S)
      throw new Jt(
        "Object is too deeply nested (" + M + " levels). Max depth: " + S,
        Jt.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function H(M, Q) {
    if (S === 1 / 0)
      return JSON.stringify(M);
    const X = [];
    return JSON.stringify(M, function(vt, J) {
      if (!ot.isObject(J))
        return J;
      for (; X.length && X[X.length - 1] !== this; )
        X.pop();
      return X.push(J), j(Q + X.length - 1), J;
    });
  }
  function T(M, Q, X) {
    let lt = M;
    if (ot.isReactNative(n) && ot.isReactNativeBlob(M))
      return n.append(Js(X, Q, m), k(M)), !1;
    if (M && !X && typeof M == "object") {
      if (ot.endsWith(Q, "{}"))
        Q = d ? Q : Q.slice(0, -2), M = H(M, 1);
      else if (ot.isArray(M) && bb(M) || (ot.isFileList(M) || ot.endsWith(Q, "[]")) && (lt = ot.toArray(M)))
        return Q = jp(Q), lt.forEach(function(J, $t) {
          !(ot.isUndefined(J) || J === null) && n.append(
            // eslint-disable-next-line no-nested-ternary
            y === !0 ? Js([Q], $t, m) : y === null ? Q : Q + "[]",
            k(J)
          );
        }), !1;
    }
    return yl(M) ? !0 : (n.append(Js(X, Q, m), k(M)), !1);
  }
  const V = Object.assign(yb, {
    defaultVisitor: T,
    convertValue: k,
    isVisitable: yl
  });
  function D(M, Q, X = 0) {
    if (!ot.isUndefined(M)) {
      if (j(X), F.indexOf(M) !== -1)
        throw new Error("Circular reference detected in " + Q.join("."));
      F.push(M), ot.forEach(M, function(vt, J) {
        (!(ot.isUndefined(vt) || vt === null) && h.call(n, vt, ot.isString(J) ? J.trim() : J, Q, V)) === !0 && D(vt, Q ? Q.concat(J) : [J], X + 1);
      }), F.pop();
    }
  }
  if (!ot.isObject(e))
    throw new TypeError("data must be an object");
  return D(e), n;
}
function vd(e) {
  const n = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+"
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20/g, function(s) {
    return n[s];
  });
}
function Bl(e, n) {
  this._pairs = [], e && ji(e, this, n);
}
const Bp = Bl.prototype;
Bp.append = function(n, i) {
  this._pairs.push([n, i]);
};
Bp.toString = function(n) {
  const i = n ? (s) => n.call(this, s, vd) : vd;
  return this._pairs.map(function(d) {
    return i(d[0]) + "=" + i(d[1]);
  }, "").join("&");
};
function _b(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function Hp(e, n, i) {
  if (!n)
    return e;
  e = e || "";
  const s = ot.isFunction(i) ? {
    serialize: i
  } : i, d = ot.getSafeProp(s, "encode") || _b, h = ot.getSafeProp(s, "serialize");
  let m;
  if (h ? m = h(n, s) : m = ot.isURLSearchParams(n) ? n.toString() : new Bl(n, s).toString(d), m) {
    const y = e.indexOf("#");
    y !== -1 && (e = e.slice(0, y)), e += (e.indexOf("?") === -1 ? "?" : "&") + m;
  }
  return e;
}
const ia = Symbol("internals");
function Vp(e) {
  return e ? e.length : 0;
}
function wd(e) {
  if (e)
    for (; e.length && e[e.length - 1] === null; )
      e.pop();
}
function sa(e, n) {
  const i = e.handlers, s = Vp(i);
  i !== n.handlersRef ? (n.handlersRef = i, n.handlerEntries.clear()) : s !== n.handlersLength && (s ? n.handlerEntries.forEach(function(h, m) {
    i[h.index] !== h.handler && n.handlerEntries.delete(m);
  }) : n.handlerEntries.clear()), n.handlersLength = s;
}
class kd {
  constructor() {
    this.handlers = [], this[ia] = {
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
  use(n, i, s) {
    const d = {
      fulfilled: n,
      rejected: i,
      synchronous: s ? s.synchronous : !1,
      runWhen: s ? s.runWhen : null
    }, h = this[ia];
    this.handlers == null && (this.handlers = []), sa(this, h);
    const m = h.nextId++;
    return this.handlers.push(d), h.handlerEntries.set(m, {
      handler: d,
      index: this.handlers.length - 1
    }), h.handlersLength = this.handlers.length, m;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(n) {
    const i = this[ia];
    sa(this, i);
    const s = i.handlerEntries.get(n);
    if (s) {
      if (i.handlerEntries.delete(n), this.handlers[s.index] !== s.handler)
        return;
      this.handlers[s.index] = null, i.iterationDepth || (wd(this.handlers), i.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], sa(this, this[ia]));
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
    const i = this[ia];
    sa(this, i), i.iterationDepth++;
    try {
      ot.forEach(this.handlers, function(d) {
        d !== null && n(d);
      });
    } finally {
      --i.iterationDepth || (sa(this, i), wd(this.handlers), i.handlersLength = Vp(this.handlers));
    }
  }
}
const Hl = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0
}, vb = typeof URLSearchParams < "u" ? URLSearchParams : Bl, wb = typeof FormData < "u" ? FormData : null, kb = typeof Blob < "u" ? Blob : null, xb = {
  isBrowser: !0,
  classes: {
    URLSearchParams: vb,
    FormData: wb,
    Blob: kb
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Vl = typeof window < "u" && typeof document < "u", _l = typeof navigator == "object" && navigator || void 0, Eb = Vl && (!_l || ["ReactNative", "NativeScript", "NS"].indexOf(_l.product) < 0), Sb = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Cb = Vl && window.location.href || "http://localhost", Ob = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Vl,
  hasStandardBrowserEnv: Eb,
  hasStandardBrowserWebWorkerEnv: Sb,
  navigator: _l,
  origin: Cb
}, Symbol.toStringTag, { value: "Module" })), yn = {
  ...Ob,
  ...xb
};
function Db(e, n) {
  return ji(e, new yn.classes.URLSearchParams(), {
    visitor: function(i, s, d, h) {
      return yn.isNode && ot.isBuffer(i) ? (this.append(s, i.toString("base64")), !1) : h.defaultVisitor.apply(this, arguments);
    },
    ...n
  });
}
const xd = Up;
function Wp(e) {
  if (e > xd)
    throw new Jt(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + xd,
      Jt.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function Mb(e) {
  const n = [], i = /[^.[\]]+|\[([^.[\]]*)]/g;
  let s;
  for (; (s = i.exec(e)) !== null; )
    Wp(n.length), n.push(s[0] === "[]" ? "" : s[1] || s[0]);
  return n;
}
function Rb(e) {
  const n = {}, i = Object.keys(e);
  let s;
  const d = i.length;
  let h;
  for (s = 0; s < d; s++)
    h = i[s], n[h] = e[h];
  return n;
}
function Yp(e) {
  function n(i, s, d, h) {
    Wp(h);
    let m = i[h++];
    if (m === "__proto__") return !0;
    const y = Number.isFinite(+m), v = h >= i.length;
    return m = !m && ot.isArray(d) ? d.length : m, v ? (ot.hasOwnProp(d, m) ? d[m] = ot.isArray(d[m]) ? d[m].concat(s) : [d[m], s] : d[m] = s, !y) : ((!ot.hasOwnProp(d, m) || !ot.isObject(d[m])) && (d[m] = []), n(i, s, d[m], h) && ot.isArray(d[m]) && (d[m] = Rb(d[m])), !y);
  }
  if (ot.isFormData(e) && ot.isFunction(e.entries)) {
    const i = {};
    return ot.forEachEntry(e, (s, d) => {
      n(Mb(s), d, i, 0);
    }), i;
  }
  return null;
}
const Gp = Object.freeze([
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
]), No = (e, n) => e != null && ot.hasOwnProp(e, n) ? e[n] : void 0;
function Tb(e, n, i) {
  if (ot.isString(e))
    try {
      return (n || JSON.parse)(e), ot.trim(e);
    } catch (s) {
      if (s.name !== "SyntaxError")
        throw s;
    }
  return (i || JSON.stringify)(e);
}
const wa = {
  transitional: Hl,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(n, i) {
      const s = i.getContentType() || "", d = s.indexOf("application/json") > -1, h = ot.isObject(n);
      if (h && ot.isHTMLForm(n) && (n = new FormData(n)), ot.isFormData(n))
        return d ? JSON.stringify(Yp(n)) : n;
      if (ot.isArrayBuffer(n) || ot.isBuffer(n) || ot.isStream(n) || ot.isFile(n) || ot.isBlob(n) || ot.isReadableStream(n))
        return n;
      if (ot.isArrayBufferView(n))
        return n.buffer;
      if (ot.isURLSearchParams(n))
        return i.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), n.toString();
      let y;
      if (h) {
        const v = No(this, "formSerializer");
        if (s.indexOf("application/x-www-form-urlencoded") > -1)
          return Db(n, v).toString();
        if ((y = ot.isFileList(n)) || s.indexOf("multipart/form-data") > -1) {
          const S = No(this, "env"), C = S && S.FormData;
          return ji(
            y ? { "files[]": n } : n,
            C && new C(),
            v
          );
        }
      }
      return h || d ? (i.setContentType("application/json", !1), Tb(n)) : n;
    }
  ],
  transformResponse: [
    function(n) {
      const i = No(this, "transitional") || wa.transitional, s = i && i.forcedJSONParsing, d = No(this, "responseType"), h = d === "json";
      if (ot.isResponse(n) || ot.isReadableStream(n))
        return n;
      if (n && ot.isString(n) && (s && !d || h)) {
        const y = !(i && i.silentJSONParsing) && h;
        try {
          return JSON.parse(n, No(this, "parseReviver"));
        } catch (v) {
          if (y)
            throw v.name === "SyntaxError" ? Jt.from(v, Jt.ERR_BAD_RESPONSE, this, null, No(this, "response")) : v;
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
    FormData: yn.classes.FormData,
    Blob: yn.classes.Blob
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
ot.forEach(Gp, (e) => {
  wa.headers[e] = {};
});
function Zs(e, n) {
  const i = this || wa, s = n || i, d = An.from(s.headers);
  let h = s.data;
  return ot.forEach(e, function(y) {
    h = y.call(i, h, d.normalize(), n ? n.status : void 0);
  }), d.normalize(), h;
}
function Kp(e) {
  return !!(e && e.__CANCEL__);
}
let ka = class extends Jt {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(n, i, s) {
    super(n ?? "canceled", Jt.ERR_CANCELED, i, s), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function Xp(e, n, i) {
  const s = i.config.validateStatus;
  !i.status || !s || s(i.status) ? e(i) : n(new Jt(
    "Request failed with status code " + i.status,
    i.status >= 400 && i.status < 500 ? Jt.ERR_BAD_REQUEST : Jt.ERR_BAD_RESPONSE,
    i.config,
    i.request,
    i
  ));
}
const Lb = /[\t\n\r]/g;
function Qp(e) {
  if (typeof e != "string")
    return e;
  let n = 0;
  for (; n < e.length && e.charCodeAt(n) <= 32; )
    n++;
  return e.slice(n).replace(Lb, "");
}
function tl(e) {
  const n = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return n && n[1] || "";
}
function Nb(e, n) {
  e = e || 10;
  const i = new Array(e), s = new Array(e);
  let d = 0, h = 0, m;
  return n = n !== void 0 ? n : 1e3, function(v) {
    const S = Date.now(), C = s[h];
    m || (m = S), i[d] = v, s[d] = S;
    let F = h, k = 0;
    for (; F !== d; )
      k += i[F++], F = F % e;
    if (d = (d + 1) % e, d === h && (h = (h + 1) % e), S - m < n)
      return;
    const j = C && S - C;
    return j ? Math.round(k * 1e3 / j) : void 0;
  };
}
function Ab(e, n) {
  let i = 0, s = 1e3 / n, d, h;
  const m = (C, F = Date.now()) => {
    i = F, d = null, h && (clearTimeout(h), h = null), e(...C);
  };
  return [(...C) => {
    const F = Date.now(), k = F - i;
    k >= s ? m(C, F) : (d = C, h || (h = setTimeout(() => {
      h = null, m(d);
    }, s - k)));
  }, () => d && m(d), (...C) => m(C)];
}
const Li = (e, n, i = 3) => {
  let s = 0;
  const d = Nb(50, 250);
  return Ab((h) => {
    if (!h || !ot.isNumber(h.loaded))
      return;
    const m = h.loaded, y = h.lengthComputable ? h.total : void 0, v = Math.max(0, y != null ? Math.min(m, y) : m), S = Math.max(0, v - s), C = d(S);
    s = Math.max(s, v);
    const F = {
      loaded: v,
      total: y,
      progress: y ? v / y : void 0,
      bytes: S,
      rate: C || void 0,
      estimated: C && y ? (y - v) / C : void 0,
      event: h,
      lengthComputable: y != null,
      [n ? "download" : "upload"]: !0
    };
    e(F);
  }, i);
}, Ed = (e, n) => {
  const i = e != null;
  return [
    (s) => n[0]({
      lengthComputable: i,
      total: e,
      loaded: s
    }),
    n[1]
  ];
}, Sd = (e, n = ot.asap) => (...i) => n(() => e(...i)), Pb = yn.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, n) => (i) => (i = new URL(i, yn.origin), e.protocol === i.protocol && e.host === i.host && (n || e.port === i.port)))(
  new URL(yn.origin),
  yn.navigator && /(msie|trident)/i.test(yn.navigator.userAgent)
) : () => !0, $b = yn.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, n, i, s, d, h, m) {
      if (typeof document > "u") return;
      const y = [`${e}=${encodeURIComponent(n)}`];
      ot.isNumber(i) && y.push(`expires=${new Date(i).toUTCString()}`), ot.isString(s) && y.push(`path=${s}`), ot.isString(d) && y.push(`domain=${d}`), h === !0 && y.push("secure"), ot.isString(m) && y.push(`SameSite=${m}`), document.cookie = y.join("; ");
    },
    read(e) {
      if (typeof document > "u") return null;
      const n = document.cookie.split(";");
      for (let i = 0; i < n.length; i++) {
        const s = n[i].replace(/^\s+/, ""), d = s.indexOf("=");
        if (d !== -1 && s.slice(0, d) === e)
          try {
            return decodeURIComponent(s.slice(d + 1));
          } catch {
            return s.slice(d + 1);
          }
      }
      return null;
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
    remove() {
    }
  }
);
function Ib(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function Fb(e, n) {
  if (!n)
    return e;
  let i = e.length;
  for (; i > 0 && e.charCodeAt(i - 1) === 47; )
    i--;
  return e.slice(0, i) + "/" + n.replace(/^\/+/, "");
}
const qb = /^https?:(?!\/\/)/i;
function zb(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (n, i, s = "") => `${i}${s}${Ti}`);
}
function Ub(e) {
  const n = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${Ti}@`), i = n.indexOf("#"), d = (i === -1 ? n : n.slice(0, i)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${Ti}`
  );
  return i === -1 ? d : `${d}#${zb(n.slice(i + 1))}`;
}
function Cd(e, n) {
  if (typeof e == "string") {
    const i = Qp(e);
    if (qb.test(i))
      throw new Jt(
        `Invalid URL ${JSON.stringify(Ub(i))}: missing "//" after protocol`,
        Jt.ERR_INVALID_URL,
        n
      );
  }
}
function Jp(e, n, i, s) {
  Cd(n, s);
  let d = !Ib(n);
  return e && (d || i === !1) ? (Cd(e, s), Fb(e, n)) : n;
}
const Od = (e) => e instanceof An ? { ...e } : e, jb = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
  Object.getOwnPropertySymbols(e).filter(
    (n) => Object.getOwnPropertyDescriptor(e, n).enumerable
  )
) : Object.keys(e);
function ho(e, n) {
  e = e || {}, n = n || {};
  const i = /* @__PURE__ */ Object.create(null);
  Object.defineProperty(i, "hasOwnProperty", {
    // Null-proto descriptor so a polluted Object.prototype.get cannot turn
    // this data descriptor into an accessor descriptor on the way in.
    __proto__: null,
    value: Object.prototype.hasOwnProperty,
    enumerable: !1,
    writable: !0,
    configurable: !0
  });
  function s(C, F, k, j) {
    return ot.isPlainObject(C) && ot.isPlainObject(F) ? ot.merge.call({ caseless: j }, C, F) : ot.isPlainObject(F) ? ot.merge({}, F) : ot.isArray(F) ? F.slice() : F;
  }
  function d(C, F, k, j) {
    if (ot.isUndefined(F)) {
      if (!ot.isUndefined(C))
        return s(void 0, C, k, j);
    } else return s(C, F, k, j);
  }
  function h(C, F) {
    if (!ot.isUndefined(F))
      return s(void 0, F);
  }
  function m(C, F) {
    if (ot.isUndefined(F)) {
      if (!ot.isUndefined(C))
        return s(void 0, C);
    } else return s(void 0, F);
  }
  function y(C) {
    const F = ot.hasOwnProp(n, "transitional") ? n.transitional : void 0;
    if (!ot.isUndefined(F))
      if (ot.isPlainObject(F)) {
        if (ot.hasOwnProp(F, C))
          return F[C];
      } else
        return;
    const k = ot.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (ot.isPlainObject(k) && ot.hasOwnProp(k, C))
      return k[C];
  }
  function v(C, F, k) {
    if (ot.hasOwnProp(n, k))
      return s(C, F);
    if (ot.hasOwnProp(e, k))
      return s(void 0, C);
  }
  const S = {
    url: h,
    method: h,
    data: h,
    baseURL: m,
    transformRequest: m,
    transformResponse: m,
    paramsSerializer: m,
    timeout: m,
    timeoutErrorMessage: m,
    withCredentials: m,
    withXSRFToken: m,
    adapter: m,
    responseType: m,
    xsrfCookieName: m,
    xsrfHeaderName: m,
    onUploadProgress: m,
    onDownloadProgress: m,
    decompress: m,
    maxContentLength: m,
    maxBodyLength: m,
    beforeRedirect: m,
    transport: m,
    httpAgent: m,
    httpsAgent: m,
    cancelToken: m,
    socketPath: m,
    allowedSocketPaths: m,
    responseEncoding: m,
    validateStatus: v,
    headers: (C, F, k) => d(Od(C), Od(F), k, !0)
  };
  return ot.forEach(jb({ ...e, ...n }), function(F) {
    if (F === "__proto__" || F === "constructor" || F === "prototype") return;
    const k = ot.hasOwnProp(S, F) ? S[F] : d, j = ot.hasOwnProp(e, F) ? e[F] : void 0, H = ot.hasOwnProp(n, F) ? n[F] : void 0, T = k(j, H, F);
    ot.isUndefined(T) && k !== v || (i[F] = T);
  }), ot.hasOwnProp(n, "validateStatus") && ot.isUndefined(n.validateStatus) && y("validateStatusUndefinedResolves") === !1 && (ot.hasOwnProp(e, "validateStatus") ? i.validateStatus = s(void 0, e.validateStatus) : delete i.validateStatus), i;
}
const Bb = ["content-type", "content-length"];
function Hb(e, n, i) {
  if (i !== "content-only") {
    e.set(n);
    return;
  }
  Object.entries(n || {}).forEach(([s, d]) => {
    Bb.includes(s.toLowerCase()) && e.set(s, d);
  });
}
const Vb = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (n, i) => String.fromCharCode(parseInt(i, 16))
);
function Zp(e) {
  const n = ho({}, e), i = (k) => ot.hasOwnProp(n, k) ? n[k] : void 0, s = i("data");
  let d = i("withXSRFToken");
  const h = i("xsrfHeaderName"), m = i("xsrfCookieName");
  let y = i("headers");
  const v = i("auth"), S = i("baseURL"), C = i("allowAbsoluteUrls"), F = i("url");
  if (n.headers = y = An.from(y), n.url = Hp(
    Jp(S, F, C, n),
    i("params"),
    i("paramsSerializer")
  ), v) {
    const k = ot.getSafeProp(v, "username") || "", j = ot.getSafeProp(v, "password") || "";
    try {
      y.set(
        "Authorization",
        "Basic " + btoa(k + ":" + (j ? Vb(j) : ""))
      );
    } catch (H) {
      throw Jt.from(H, Jt.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (ot.isFormData(s)) {
    const k = ot.getSafeProp(s, "getHeaders");
    yn.hasStandardBrowserEnv || yn.hasStandardBrowserWebWorkerEnv || ot.isReactNative(s) ? y.setContentType(void 0) : ot.isFunction(k) && Hb(y, k.call(s), i("formDataHeaderPolicy"));
  }
  if (yn.hasStandardBrowserEnv && (ot.isFunction(d) && (d = d(n)), d === !0 || d == null && Pb(n.url))) {
    const j = h && m && $b.read(m);
    j && y.set(h, j);
  }
  return n;
}
const Wb = typeof XMLHttpRequest < "u", Yb = Wb && function(e) {
  return new Promise(function(i, s) {
    const d = Zp(e);
    let h = d.data;
    const m = An.from(d.headers).normalize();
    let { responseType: y, onUploadProgress: v, onDownloadProgress: S } = d, C, F, k, j, H, T;
    function V() {
      j && j(), H && H(), d.cancelToken && d.cancelToken.unsubscribe(C), d.signal && d.signal.removeEventListener("abort", C);
    }
    let D = new XMLHttpRequest();
    D.open(d.method.toUpperCase(), d.url, !0), D.timeout = d.timeout;
    function M(X) {
      if (!D)
        return;
      if (D.status === 0 && (tl(Qp(d.url)) || tl(yn.origin)) !== "file" && !(D.responseURL && D.responseURL.startsWith("file:"))) {
        s(new Jt("Request aborted", Jt.ECONNABORTED, e, D)), V(), D = null;
        return;
      }
      try {
        X ? T && T(X) : H && H();
      } catch ($t) {
        setTimeout(() => {
          throw $t;
        });
      }
      if (!D)
        return;
      const lt = An.from(
        "getAllResponseHeaders" in D && D.getAllResponseHeaders()
      ), J = {
        data: !y || y === "text" || y === "json" ? D.responseText : D.response,
        status: D.status,
        statusText: D.statusText,
        headers: lt,
        config: e,
        request: D
      };
      Xp(
        function(_t) {
          i(_t), V();
        },
        function(_t) {
          s(_t), V();
        },
        J
      ), D = null;
    }
    "onloadend" in D ? D.onloadend = M : D.onreadystatechange = function() {
      !D || D.readyState !== 4 || D.status === 0 && !(D.responseURL && D.responseURL.startsWith("file:")) || setTimeout(M);
    }, D.onabort = function() {
      D && (s(new Jt("Request aborted", Jt.ECONNABORTED, e, D)), V(), D = null);
    }, D.onerror = function(lt) {
      const vt = lt && lt.message ? lt.message : "Network Error", J = new Jt(vt, Jt.ERR_NETWORK, e, D);
      J.event = lt || null, s(J), V(), D = null;
    }, D.ontimeout = function() {
      let lt = d.timeout ? "timeout of " + d.timeout + "ms exceeded" : "timeout exceeded";
      const vt = d.transitional || Hl;
      d.timeoutErrorMessage && (lt = d.timeoutErrorMessage), s(
        new Jt(
          lt,
          vt.clarifyTimeoutError ? Jt.ETIMEDOUT : Jt.ECONNABORTED,
          e,
          D
        )
      ), V(), D = null;
    }, h === void 0 && m.setContentType(null), "setRequestHeader" in D && ot.forEach(qp(m), function(lt, vt) {
      D.setRequestHeader(vt, lt);
    }), ot.isUndefined(d.withCredentials) || (D.withCredentials = !!d.withCredentials), y && y !== "json" && (D.responseType = d.responseType), S && ([k, H, T] = Li(
      S,
      !0
    ), D.addEventListener("progress", k)), v && D.upload && ([F, j] = Li(v), D.upload.addEventListener("progress", F), D.upload.addEventListener("loadend", j)), (d.cancelToken || d.signal) && (C = (X) => {
      D && (s(!X || X.type ? new ka(null, e, D) : X), D.abort(), V(), D = null);
    }, d.cancelToken && d.cancelToken.subscribe(C), d.signal && (d.signal.aborted ? C() : d.signal.addEventListener("abort", C)));
    const Q = tl(d.url);
    if (Q && !yn.protocols.includes(Q)) {
      s(
        new Jt(
          "Unsupported protocol " + Q + ":",
          Jt.ERR_BAD_REQUEST,
          e
        )
      ), V();
      return;
    }
    D.send(h || null);
  });
}, Gb = (e, n) => {
  if (e = e ? e.filter(Boolean) : [], !n && !e.length)
    return;
  const i = new AbortController();
  let s = !1;
  const d = function(v) {
    if (!s) {
      s = !0, m();
      const S = v instanceof Error ? v : this.reason;
      i.abort(
        S instanceof Jt ? S : new ka(S instanceof Error ? S.message : S)
      );
    }
  };
  let h = n && setTimeout(() => {
    h = null, d(new Jt(`timeout of ${n}ms exceeded`, Jt.ETIMEDOUT));
  }, n);
  const m = () => {
    e && (h && clearTimeout(h), h = null, e.forEach((v) => {
      v.unsubscribe ? v.unsubscribe(d) : v.removeEventListener("abort", d);
    }), e = null);
  };
  e.forEach((v) => {
    if (!s) {
      if (v.aborted) {
        d.call(v);
        return;
      }
      v.addEventListener("abort", d, { once: !0 });
    }
  });
  const { signal: y } = i;
  return y.unsubscribe = () => ot.asap(m), y;
}, Kb = function* (e, n) {
  let i = e.byteLength;
  if (i < n) {
    yield e;
    return;
  }
  let s = 0, d;
  for (; s < i; )
    d = s + n, yield e.slice(s, d), s = d;
}, Xb = async function* (e, n) {
  for await (const i of Qb(e))
    yield* Kb(i, n);
}, Qb = async function* (e) {
  if (e[Symbol.asyncIterator]) {
    yield* e;
    return;
  }
  const n = e.getReader();
  try {
    for (; ; ) {
      const { done: i, value: s } = await n.read();
      if (i)
        break;
      yield s;
    }
  } finally {
    await n.cancel();
  }
}, Dd = (e, n, i, s) => {
  const d = Xb(e, n);
  let h = 0, m, y = (v) => {
    m || (m = !0, s && s(v));
  };
  return new ReadableStream(
    {
      async pull(v) {
        try {
          const { done: S, value: C } = await d.next();
          if (S) {
            y(), v.close();
            return;
          }
          let F = C.byteLength;
          if (i) {
            let k = h += F;
            i(k);
          }
          v.enqueue(new Uint8Array(C));
        } catch (S) {
          throw y(S), S;
        }
      },
      cancel(v) {
        return y(v), d.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, Md = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, tf = (e, n, i) => n + 2 < i && Md(e.charCodeAt(n + 1)) && Md(e.charCodeAt(n + 2)), Rd = (e) => e <= 57 ? e - 48 : (e & 223) - 55, Jb = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, Zb = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, ty = (e) => {
  const n = Math.floor(e / 4), i = e % 4;
  return n * 3 + (i === 2 ? 1 : i === 3 ? 2 : 0);
}, ey = (e) => {
  const n = e.length;
  let i = 0;
  return n > 0 && e.charCodeAt(n - 1) === 61 && (i++, n > 1 && e.charCodeAt(n - 2) === 61 && i++), Math.floor((n - i) * 3 / 4);
}, ny = (e) => {
  const n = e.length;
  let i = 0, s = 0, d = !1;
  for (let h = 0; h < n; h++) {
    let m = e.charCodeAt(h);
    if (m === 37 && tf(e, h, n) && (m = Rd(e.charCodeAt(h + 1)) * 16 + Rd(e.charCodeAt(h + 2)), h += 2), !Zb(m)) {
      if (m === 61) {
        s++;
        continue;
      }
      if (!Jb(m) || s > 0) {
        d = !0;
        continue;
      }
      i++;
    }
  }
  return d || s > 2 || s > 0 && (i + s) % 4 !== 0 || i % 4 === 1 ? ey(e) : ty(i);
}, ry = (e, n) => {
  if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
  const i = e.indexOf(",");
  if (i < 0) return 0;
  const s = e.slice(5, i), d = e.slice(i + 1);
  if (/;base64/i.test(s))
    return n(d);
  let m = 0;
  for (let y = 0, v = d.length; y < v; y++) {
    const S = d.charCodeAt(y);
    if (S === 37 && tf(d, y, v))
      m += 1, y += 2;
    else if (S < 128)
      m += 1;
    else if (S < 2048)
      m += 2;
    else if (S >= 55296 && S <= 56319 && y + 1 < v) {
      const C = d.charCodeAt(y + 1);
      C >= 56320 && C <= 57343 ? (m += 4, y++) : m += 3;
    } else
      m += 3;
  }
  return m;
};
function oy(e) {
  const n = typeof e == "string" ? e.indexOf("#") : -1;
  return ry(
    n === -1 ? e : e.slice(0, n),
    ny
  );
}
const Wl = "1.20.0", Td = 64 * 1024, ay = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: yi } = ot, iy = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (n, i) => String.fromCharCode(parseInt(i, 16))
), Ld = (e) => {
  if (!ot.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, Nd = (e, ...n) => {
  try {
    return !!e(...n);
  } catch {
    return !1;
  }
}, sy = (e) => {
  const n = e.indexOf("://");
  let i = e;
  return n !== -1 && (i = i.slice(n + 3)), i.includes("@") || i.includes(":");
}, ly = (e) => {
  const n = ot.global !== void 0 && ot.global !== null ? ot.global : globalThis, { ReadableStream: i, TextEncoder: s } = n;
  e = ot.merge.call(
    {
      skipUndefined: !0
    },
    {
      Request: n.Request,
      Response: n.Response
    },
    e
  );
  const { fetch: d, Request: h, Response: m } = e, y = d ? yi(d) : typeof fetch == "function", v = yi(h), S = yi(m);
  if (!y)
    return !1;
  const C = y && yi(i), F = y && (typeof s == "function" ? /* @__PURE__ */ ((D) => (M) => D.encode(M))(new s()) : async (D) => new Uint8Array(await new h(D).arrayBuffer())), k = v && C && Nd(() => {
    let D = !1;
    const M = new h(yn.origin, {
      body: new i(),
      method: "POST",
      get duplex() {
        return D = !0, "half";
      }
    }), Q = M.headers.has("Content-Type");
    return M.body != null && M.body.cancel(), D && !Q;
  }), j = S && C && Nd(() => ot.isReadableStream(new m("").body)), H = {
    stream: j && ((D) => D.body)
  };
  y && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((D) => {
    !H[D] && (H[D] = (M, Q) => {
      let X = M && M[D];
      if (X)
        return X.call(M);
      throw new Jt(
        `Response type '${D}' is not supported`,
        Jt.ERR_NOT_SUPPORT,
        Q
      );
    });
  });
  const T = async (D) => {
    if (D == null)
      return 0;
    if (ot.isBlob(D))
      return D.size;
    if (ot.isSpecCompliantForm(D))
      return (await new h(yn.origin, {
        method: "POST",
        body: D
      }).arrayBuffer()).byteLength;
    if (ot.isArrayBufferView(D) || ot.isArrayBuffer(D))
      return D.byteLength;
    if (ot.isURLSearchParams(D) && (D = D + ""), ot.isString(D))
      return (await F(D)).byteLength;
  }, V = async (D, M) => {
    const Q = ot.toFiniteNumber(D.getContentLength());
    return Q ?? T(M);
  };
  return async (D) => {
    let {
      url: M,
      method: Q,
      data: X,
      signal: lt,
      cancelToken: vt,
      timeout: J,
      onDownloadProgress: $t,
      onUploadProgress: _t,
      responseType: Tt,
      headers: jt,
      withCredentials: te = "same-origin",
      fetchOptions: ee,
      maxContentLength: pt,
      maxBodyLength: ve,
      maxRedirects: bt
    } = Zp(D);
    const Mt = ot.isNumber(pt) && pt > -1, ne = ot.isNumber(ve) && ve > -1, ke = (ie) => ot.hasOwnProp(D, ie) ? D[ie] : void 0;
    let Et = d || fetch;
    Tt = Tt ? (Tt + "").toLowerCase() : "text";
    let se = Gb(
      [lt, vt && vt.toAbortSignal()],
      J
    ), It = null;
    const he = se && se.unsubscribe && (() => {
      se.unsubscribe();
    });
    let Me, $e = null;
    const Te = () => new Jt(
      "Request body larger than maxBodyLength limit",
      Jt.ERR_BAD_REQUEST,
      D,
      It
    );
    try {
      let ie;
      const be = ke("auth");
      if (be) {
        const L = ot.getSafeProp(be, "username") || "", G = ot.getSafeProp(be, "password") || "";
        ie = {
          username: L,
          password: G
        };
      }
      if (sy(M)) {
        const L = new URL(M, yn.origin);
        if (!ie && (L.username || L.password)) {
          const G = Ld(L.username), nt = Ld(L.password);
          ie = {
            username: G,
            password: nt
          };
        }
        (L.username || L.password) && (L.username = "", L.password = "", M = L.href);
      }
      if (ie && (jt.delete("authorization"), jt.set(
        "Authorization",
        "Basic " + btoa(iy((ie.username || "") + ":" + (ie.password || "")))
      )), Mt && typeof M == "string" && M.startsWith("data:") && oy(M) > pt)
        throw new Jt(
          "maxContentLength size of " + pt + " exceeded",
          Jt.ERR_BAD_RESPONSE,
          D,
          It
        );
      if (ne && Q !== "get" && Q !== "head") {
        const L = await T(X);
        if (typeof L == "number" && isFinite(L) && (Me = L, L > ve))
          throw Te();
      }
      const yt = ne && (ot.isReadableStream(X) || ot.isStream(X)), z = (L, G, nt) => Dd(
        L,
        Td,
        (kt) => {
          if (ne && kt > ve)
            throw $e = Te();
          G && G(kt);
        },
        nt
      );
      if (k && Q !== "get" && Q !== "head" && (_t || yt)) {
        if (Me = Me ?? await V(jt, X), Me !== 0 || yt) {
          let L = new h(M, {
            method: "POST",
            body: X,
            duplex: "half"
          }), G;
          if (ot.isFormData(X) && (G = L.headers.get("content-type")) && jt.setContentType(G), L.body) {
            const [nt, kt] = _t && Ed(
              Me,
              Li(Sd(_t))
            ) || [];
            X = z(L.body, nt, kt);
          }
        }
      } else if (yt && !v && C && Q !== "get" && Q !== "head")
        X = z(X);
      else if (yt && v && !k && Q !== "get" && Q !== "head")
        throw new Jt(
          "Stream request bodies are not supported by the current fetch implementation",
          Jt.ERR_NOT_SUPPORT,
          D,
          It
        );
      ot.isString(te) || (te = te ? "include" : "omit");
      const at = v && "credentials" in h.prototype;
      if (ot.isFormData(X)) {
        const L = jt.getContentType();
        L && /^multipart\/form-data/i.test(L) && !/boundary=/i.test(L) && jt.delete("content-type");
      }
      jt.set("User-Agent", "axios/" + Wl, !1);
      const it = ee == null ? ee : Object.assign(/* @__PURE__ */ Object.create(null), ee);
      it && (delete it.body, delete it.headers, delete it.method, delete it.signal, delete it.duplex, delete it.credentials);
      const Nt = Object.assign(/* @__PURE__ */ Object.create(null), it, {
        signal: se,
        method: Q.toUpperCase(),
        headers: qp(jt.normalize()),
        body: X,
        duplex: "half",
        credentials: at ? te : void 0
      });
      v && (ot.forEach(ay, (L, G) => {
        Nt[G] === void 0 && (Nt[G] = L);
      }), Nt.signal === void 0 && (Nt.signal = null), Nt.body === void 0 && (Nt.body = null)), bt === 0 && (Nt.redirect = "manual", it && (it.redirect = "manual")), It = v && new h(M, Nt);
      let Zt = await (v ? Et(It, it) : Et(M, Nt));
      const Gt = An.from(Zt.headers);
      if (Mt) {
        const L = ot.toFiniteNumber(Gt.getContentLength());
        if (L != null && L > pt)
          throw new Jt(
            "maxContentLength size of " + pt + " exceeded",
            Jt.ERR_BAD_RESPONSE,
            D,
            It
          );
      }
      const Bt = j && (Tt === "stream" || Tt === "response");
      if (j && Zt.body && ($t || Mt || Bt && he)) {
        const L = {};
        ["status", "statusText", "headers"].forEach((ce) => {
          L[ce] = Zt[ce];
        });
        const G = ot.toFiniteNumber(Gt.getContentLength()), [nt, kt] = $t && Ed(
          G,
          Li(Sd($t), !0)
        ) || [];
        let ae = 0;
        const ue = (ce) => {
          if (Mt && (ae = ce, ae > pt))
            throw new Jt(
              "maxContentLength size of " + pt + " exceeded",
              Jt.ERR_BAD_RESPONSE,
              D,
              It
            );
          nt && nt(ce);
        };
        Zt = new m(
          Dd(Zt.body, Td, ue, () => {
            kt && kt(), he && he();
          }),
          L
        );
      }
      Tt = Tt || "text";
      let Ft = await H[ot.findKey(H, Tt) || "text"](
        Zt,
        D
      );
      if (Mt && !j && !Bt) {
        let L;
        if (Ft != null && (typeof Ft.byteLength == "number" ? L = Ft.byteLength : typeof Ft.size == "number" ? L = Ft.size : typeof Ft == "string" && (L = typeof s == "function" ? new s().encode(Ft).byteLength : Ft.length)), typeof L == "number" && L > pt)
          throw new Jt(
            "maxContentLength size of " + pt + " exceeded",
            Jt.ERR_BAD_RESPONSE,
            D,
            It
          );
      }
      return !Bt && he && he(), await new Promise((L, G) => {
        Xp(L, G, {
          data: Ft,
          headers: An.from(Zt.headers),
          status: Zt.status,
          statusText: Zt.statusText,
          config: D,
          request: It
        });
      });
    } catch (ie) {
      if (he && he(), se && se.aborted && se.reason instanceof Jt) {
        const be = se.reason;
        throw be.config = D, It && (be.request = It), ie !== be && Object.defineProperty(be, "cause", {
          __proto__: null,
          value: ie,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), be;
      }
      if ($e)
        throw It && !$e.request && ($e.request = It), $e;
      if (ie instanceof Jt)
        throw It && !ie.request && (ie.request = It), ie;
      if (ie && ie.name === "TypeError" && /Load failed|fetch/i.test(ie.message)) {
        const be = new Jt(
          "Network Error",
          Jt.ERR_NETWORK,
          D,
          It,
          ie && ie.response
        );
        throw Object.defineProperty(be, "cause", {
          __proto__: null,
          value: ie.cause || ie,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), be;
      }
      throw Jt.from(ie, ie && ie.code, D, It, ie && ie.response);
    }
  };
}, uy = /* @__PURE__ */ new Map(), ef = (e) => {
  let n = e && e.env || {};
  const { fetch: i, Request: s, Response: d } = n, h = [s, d, i];
  let m = h.length, y = m, v, S, C = uy;
  for (; y--; )
    v = h[y], S = C.get(v), S === void 0 && C.set(v, S = y ? /* @__PURE__ */ new Map() : ly(n)), C = S;
  return S;
};
ef();
const Yl = {
  http: gb,
  xhr: Yb,
  fetch: {
    get: ef
  }
};
ot.forEach(Yl, (e, n) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: n });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: n });
  }
});
const Ad = (e) => `- ${e}`, cy = (e) => ot.isFunction(e) || e === null || e === !1;
function dy(e, n) {
  e = ot.isArray(e) ? e : [e];
  const { length: i } = e;
  let s, d;
  const h = {};
  for (let m = 0; m < i; m++) {
    s = e[m];
    let y;
    if (d = s, !cy(s) && (d = Yl[(y = String(s)).toLowerCase()], d === void 0))
      throw new Jt(`Unknown adapter '${y}'`);
    if (d && (ot.isFunction(d) || (d = d.get(n))))
      break;
    h[y || "#" + m] = d;
  }
  if (!d) {
    const m = Object.entries(h).map(
      ([v, S]) => `adapter ${v} ` + (S === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let y = i ? m.length > 1 ? `since :
` + m.map(Ad).join(`
`) : " " + Ad(m[0]) : "as no adapter specified";
    throw new Jt(
      "There is no suitable adapter to dispatch the request " + y,
      Jt.ERR_NOT_SUPPORT
    );
  }
  return d;
}
const nf = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: dy,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Yl
};
function el(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new ka(null, e);
}
function nl(e) {
  const n = ot.toSafeFlatObject(e);
  return el(n), n.headers = An.from(ot.getSafeProp(n, "headers")), n.data = Zs.call(n, n.transformRequest), ["post", "put", "patch"].indexOf(n.method) !== -1 && n.headers.setContentType("application/x-www-form-urlencoded", !1), nf.getAdapter(n.adapter || wa.adapter, n)(n).then(
    function(d) {
      el(n), n.response = d;
      try {
        d.data = Zs.call(n, n.transformResponse, d);
      } finally {
        delete n.response;
      }
      return d.headers = An.from(d.headers), d;
    },
    function(d) {
      if (!Kp(d) && (el(n), d && d.response)) {
        n.response = d.response;
        try {
          d.response.data = Zs.call(
            n,
            n.transformResponse,
            d.response
          );
        } finally {
          delete n.response;
        }
        d.response.headers = An.from(d.response.headers);
      }
      return Promise.reject(d);
    }
  );
}
const Bi = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, n) => {
  Bi[e] = function(s) {
    return typeof s === e || "a" + (n < 1 ? "n " : " ") + e;
  };
});
const Pd = {};
Bi.transitional = function(n, i, s) {
  function d(h, m) {
    return "[Axios v" + Wl + "] Transitional option '" + h + "'" + m + (s ? ". " + s : "");
  }
  return (h, m, y) => {
    if (n === !1)
      throw new Jt(
        d(m, " has been removed" + (i ? " in " + i : "")),
        Jt.ERR_DEPRECATED
      );
    return i && !Pd[m] && (Pd[m] = !0, console.warn(
      d(
        m,
        " has been deprecated since v" + i + " and will be removed in the near future"
      )
    )), n ? n(h, m, y) : !0;
  };
};
Bi.spelling = function(n) {
  return (i, s) => (console.warn(`${s} is likely a misspelling of ${n}`), !0);
};
function py(e, n, i) {
  if (typeof e != "object" || e === null)
    throw new Jt("options must be an object", Jt.ERR_BAD_OPTION_VALUE);
  const s = Object.keys(e);
  let d = s.length;
  for (; d-- > 0; ) {
    const h = s[d], m = Object.prototype.hasOwnProperty.call(n, h) ? n[h] : void 0;
    if (m) {
      const y = e[h], v = y === void 0 || m(y, h, e);
      if (v !== !0)
        throw new Jt(
          "option " + h + " must be " + v,
          Jt.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (i !== !0)
      throw new Jt("Unknown option " + h, Jt.ERR_BAD_OPTION);
  }
}
const Ci = {
  assertOptions: py,
  validators: Bi
}, Tn = Ci.validators;
let co = class {
  constructor(n) {
    this.defaults = n || {}, this.interceptors = {
      request: new kd(),
      response: new kd()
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
  async request(n, i) {
    try {
      return await this._request(n, i);
    } catch (s) {
      if (s instanceof Error)
        try {
          let d = {};
          Error.captureStackTrace ? Error.captureStackTrace(d) : d = new Error();
          const h = d.stack;
          let m = "";
          if (typeof h == "string") {
            const y = h.indexOf(`
`);
            m = y === -1 ? "" : h.slice(y + 1);
          }
          if (!s.stack)
            s.stack = m;
          else if (m) {
            const y = m.indexOf(`
`), v = y === -1 ? -1 : m.indexOf(`
`, y + 1), S = v === -1 ? "" : m.slice(v + 1);
            String(s.stack).endsWith(S) || (s.stack += `
` + m);
          }
        } catch {
        }
      throw s;
    }
  }
  _request(n, i) {
    typeof n == "string" ? (i = i || {}, i.url = n) : i = n || {}, i = ho(this.defaults, i);
    const { transitional: s, paramsSerializer: d, headers: h } = i;
    s !== void 0 && Ci.assertOptions(
      s,
      {
        silentJSONParsing: Tn.transitional(Tn.boolean),
        forcedJSONParsing: Tn.transitional(Tn.boolean),
        clarifyTimeoutError: Tn.transitional(Tn.boolean),
        legacyInterceptorReqResOrdering: Tn.transitional(Tn.boolean),
        advertiseZstdAcceptEncoding: Tn.transitional(Tn.boolean),
        validateStatusUndefinedResolves: Tn.transitional(Tn.boolean)
      },
      !1
    ), d != null && (ot.isFunction(d) ? i.paramsSerializer = {
      serialize: d
    } : Ci.assertOptions(
      d,
      {
        encode: Tn.function,
        serialize: Tn.function
      },
      !0
    )), i.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? i.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : i.allowAbsoluteUrls = !0), Ci.assertOptions(
      i,
      {
        baseUrl: Tn.spelling("baseURL"),
        withXsrfToken: Tn.spelling("withXSRFToken")
      },
      !0
    ), i.method = (ot.getSafeProp(i, "method") || ot.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    let m = h && ot.merge(h.common, h[i.method]);
    h && ot.forEach(Gp.concat("common"), (H) => {
      delete h[H];
    }), i.headers = An.concat(m, h);
    const y = [];
    let v = !0;
    this.interceptors.request.forEach(function(T) {
      if (typeof T.runWhen == "function" && T.runWhen(i) === !1)
        return;
      v = v && T.synchronous;
      const V = i.transitional || Hl;
      V && V.legacyInterceptorReqResOrdering ? y.unshift(T.fulfilled, T.rejected) : y.push(T.fulfilled, T.rejected);
    });
    const S = [];
    this.interceptors.response.forEach(function(T) {
      S.push(T.fulfilled, T.rejected);
    });
    let C, F = 0, k;
    if (!v) {
      const H = [nl.bind(this), void 0];
      for (H.unshift(...y), H.push(...S), k = H.length, C = Promise.resolve(i); F < k; )
        C = C.then(H[F++], H[F++]);
      return C;
    }
    k = y.length;
    let j = i;
    for (; F < k; ) {
      const H = y[F++], T = y[F++];
      try {
        j = H ? H(j) : j;
      } catch (V) {
        if (!T) {
          C = Promise.reject(V);
          break;
        }
        try {
          const D = T.call(this, V);
          ot.isThenable(D) && (C = Promise.resolve(D).then(
            () => nl.call(this, j)
          ));
        } catch (D) {
          C = Promise.reject(D);
        }
        break;
      }
    }
    if (!C)
      try {
        C = nl.call(this, j);
      } catch (H) {
        C = Promise.reject(H);
      }
    for (F = 0, k = S.length; F < k; )
      C = C.then(S[F++], S[F++]);
    return C;
  }
  getUri(n) {
    n = ho(this.defaults, n);
    const i = Jp(n.baseURL, n.url, n.allowAbsoluteUrls, n);
    return Hp(i, n.params, n.paramsSerializer);
  }
};
ot.forEach(["delete", "get", "head", "options"], function(n) {
  co.prototype[n] = function(i, s) {
    return this.request(
      ho(s || {}, {
        method: n,
        url: i,
        data: s && ot.hasOwnProp(s, "data") ? s.data : void 0
      })
    );
  };
});
ot.forEach(["post", "put", "patch", "query"], function(n) {
  function i(s) {
    return function(h, m, y) {
      return this.request(
        ho(y || {}, {
          method: n,
          headers: s ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: h,
          data: m
        })
      );
    };
  }
  co.prototype[n] = i(), n !== "query" && (co.prototype[n + "Form"] = i(!0));
});
let fy = class rf {
  constructor(n) {
    if (typeof n != "function")
      throw new TypeError("executor must be a function.");
    let i;
    this.promise = new Promise(function(h) {
      i = h;
    });
    const s = this;
    this.promise.then((d) => {
      if (!s._listeners) return;
      let h = s._listeners.length;
      for (; h-- > 0; )
        s._listeners[h](d);
      s._listeners = null;
    }), this.promise.then = (d) => {
      let h;
      const m = new Promise((y) => {
        s.subscribe(y), h = y;
      }).then(d);
      return m.cancel = function() {
        s.unsubscribe(h);
      }, m;
    }, n(function(h, m, y) {
      s.reason || (s.reason = new ka(h, m, y), i(s.reason));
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
    const i = this._listeners.indexOf(n);
    i !== -1 && this._listeners.splice(i, 1);
  }
  toAbortSignal() {
    const n = new AbortController(), i = (s) => {
      n.abort(s);
    };
    return this.subscribe(i), n.signal.unsubscribe = () => this.unsubscribe(i), n.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let n;
    return {
      token: new rf(function(d) {
        n = d;
      }),
      cancel: n
    };
  }
};
function hy(e) {
  return function(i) {
    return e.apply(null, i);
  };
}
function my(e) {
  return ot.isObject(e) && e.isAxiosError === !0;
}
const Oi = {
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
Object.entries(Oi).forEach(([e, n]) => {
  Oi[n] === void 0 && (Oi[n] = e);
});
function of(e) {
  const n = new co(e), i = Dp(co.prototype.request, n);
  return ot.extend(i, co.prototype, n, { allOwnKeys: !0 }), ot.extend(i, n, null, { allOwnKeys: !0 }), i.create = function(d) {
    return of(ho(e, d));
  }, i;
}
const un = of(wa);
un.Axios = co;
un.CanceledError = ka;
un.CancelToken = fy;
un.isCancel = Kp;
un.VERSION = Wl;
un.toFormData = ji;
un.AxiosError = Jt;
un.Cancel = un.CanceledError;
un.all = function(n) {
  return Promise.all(n);
};
un.spread = hy;
un.isAxiosError = my;
un.mergeConfig = ho;
un.AxiosHeaders = An;
un.formToJSON = (e) => Yp(ot.isHTMLForm(e) ? new FormData(e) : e);
un.getAdapter = nf.getAdapter;
un.HttpStatusCode = Oi;
un.default = un;
const {
  Axios: lD,
  AxiosError: uD,
  CanceledError: cD,
  isCancel: dD,
  CancelToken: pD,
  VERSION: fD,
  all: hD,
  Cancel: mD,
  isAxiosError: gD,
  spread: bD,
  toFormData: yD,
  AxiosHeaders: _D,
  HttpStatusCode: vD,
  formToJSON: wD,
  getAdapter: kD,
  mergeConfig: xD,
  create: ED
} = un, Hi = un.create({
  withCredentials: !0,
  timeout: 18e4,
  // Add a timeout of 3 minutes
  headers: {
    "Content-Type": "application/json"
  }
});
function $d() {
  const e = "csrftoken=", i = decodeURIComponent(document.cookie).split(";");
  for (let s of i)
    if (s = s.trim(), s.indexOf(e) === 0)
      return s.substring(e.length);
  return "";
}
Hi.interceptors.request.use(
  (e) => e,
  (e) => Promise.reject(e)
);
Hi.interceptors.response.use(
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
function Id(e, n = {}) {
  const i = gl(e), s = ye(null), d = ye(null), h = ye(!0), m = Hi.get(i, {
    headers: n
  }).then((y) => (d.value = y.data, h.value = !1, { loading: h, backendError: s, responseData: d })).catch((y) => (s.value = y, h.value = !1, { loading: h, backendError: s, responseData: d }));
  return {
    loading: h,
    backendError: s,
    responseData: d,
    then: (y, v) => m.then(y, v)
  };
}
function vl(e, n, i = {}) {
  const s = gl(e), d = ye(null), h = ye(null), m = ye(!0), y = Hi.post(s, gl(n), {
    headers: i
  }).then((v) => (h.value = v.data, m.value = !1, { loading: m, backendError: d, responseData: h })).catch((v) => (d.value = v, m.value = !1, { loading: m, backendError: d, responseData: h }));
  return {
    loading: m,
    backendError: d,
    responseData: h,
    then: (v, S) => y.then(v, S)
  };
}
const Ao = {
  async wspost(e, n, i = {}) {
    const s = {
      Authorization: "Bearer " + window.service_token
    }, { loading: d, backendError: h, responseData: m } = await vl(
      window.service_url + e,
      n,
      { ...s, ...i }
    );
    if (h.value)
      throw new Error(h.value);
    return { loading: d, responseData: m };
  },
  async wsget(e, n = {}) {
    const i = {
      Authorization: "Bearer " + window.service_token
    }, { loading: s, backendError: d, responseData: h } = await Id(
      window.service_url + e,
      { ...i, ...n }
    );
    if (d.value)
      throw new Error(d.value);
    return { loading: s, responseData: h };
  },
  async post(e, n, i = {}) {
    const s = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": $d(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: d, backendError: h, responseData: m } = await vl(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      n,
      { ...s, ...i }
    );
    if (h.value)
      throw new Error(h.value);
    return { loading: d, responseData: m };
  },
  async get(e, n = {}) {
    const i = {
      "X-Requested-With": "XMLHttpRequest",
      "X-CSRFToken": $d(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: s, backendError: d, responseData: h } = await Id(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      { ...i, ...n }
    );
    if (d.value)
      throw new Error(d.value);
    return { loading: s, responseData: h };
  }
}, wr = {
  async getOperationplanDetails(e) {
    return Ao.get(
      "operationplan/?reference=" + encodeURIComponent(e.reference),
      {}
    );
  },
  async getOperationplanDetailsBatch(e) {
    const n = e.map((i) => "reference=" + encodeURIComponent(i)).join("&");
    return Ao.get("operationplan/?" + n, {});
  },
  async postToEngine(e) {
    const n = {
      Authorization: "Bearer " + window.service_token
    }, { backendError: i } = await vl(
      (window.svc_url || window.service_url) + "operationplan/",
      e,
      n
    );
    if (i.value)
      throw new Error(i.value);
  },
  async postOperationplanDetails(e) {
    return Ao.wspost("operationplan/", e);
  },
  async exportToERP(e) {
    return Ao.post("erp/upload/", JSON.stringify(e));
  },
  async getKanbanData(e) {
    const n = new URLSearchParams(e).toString(), i = (location.pathname.startsWith(window.url_prefix) ? location.pathname.substring(window.url_prefix.length) : location.pathname) + "?" + n;
    return Ao.get(
      i.startsWith("/") ? i.substring(1) : i,
      {}
    );
  },
  async getCalendarData(e) {
    return Ao.get(e, {});
  }
}, Fd = {
  id: -1
};
class _r {
  constructor(n = {}) {
    Object.assign(this, Fd), Object.assign(this, n);
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Item instance from API data
  static fromJSON(n) {
    return new _r(n);
  }
  // Clone the item with all its properties
  clone() {
    return new _r({ ...this });
  }
  // Check if all required properties are present and valid
  isValid() {
    return Object.keys(Fd).every(
      (n) => this[n] !== void 0 && this[n] !== null
    );
  }
  // Update properties while preserving existing ones
  update(n = []) {
    return Object.assign(this, Object.fromEntries(n)), this;
  }
}
const Ur = {
  get reportKey() {
    return window.reportkey || "";
  },
  get editable() {
    return window.editable || !1;
  },
  get urlPrefix() {
    return window.url_prefix || "";
  },
  get serviceUrl() {
    return window.service_url || "";
  },
  get svcUrl() {
    return window.svc_url || window.service_url || "";
  },
  get preferences() {
    return window.preferences || {};
  },
  get datetimeFormat() {
    return window.datetimeformat || "YYYY-MM-DDTHH:mm:ss";
  }
}, qr = (e, n) => {
  if (!e) return "";
  const i = new Date(e);
  return moment(i).format(n || window.datetimeformat);
}, gy = (e, n) => {
  if (!e) return "";
  const i = new Date(e);
  return moment(i).format(n || window.dateformat);
}, _i = (e) => {
  if (!e) return "";
  if (e instanceof Date) return moment(e).format("YYYY-MM-DDTHH:mm:ss");
  const n = window.datetimeformat || "YYYY-MM-DDTHH:mm:ss", i = moment(e, n, !0);
  if (i.isValid()) return i.format("YYYY-MM-DDTHH:mm:ss");
  const s = window.dateformat || "YYYY-MM-DD", d = moment(e, s, !0);
  if (d.isValid()) return d.format("YYYY-MM-DDTHH:mm:ss");
  const h = moment(e);
  return h.isValid() ? h.format("YYYY-MM-DDTHH:mm:ss") : e;
};
function by(e, n = 300) {
  let i;
  return function(...d) {
    const h = () => {
      i = null, e.apply(this, d);
    };
    clearTimeout(i), i = setTimeout(h, n), i || e.apply(this, d);
  };
}
const Je = (e, n = 6) => {
  if (typeof e > "u" || e === "") return "";
  if (e !== "" && e !== null && !isNaN(e) && isFinite(e)) {
    e *= 1;
    const s = e < 0, d = Math.abs(e);
    let h = 0;
    d > 1e5 || n <= 0 ? h = String(parseFloat(d.toFixed())) : d > 1e4 || n <= 1 ? h = String(parseFloat(d.toFixed(1))) : d > 1e3 || n <= 2 ? h = String(parseFloat(d.toFixed(2))) : d > 100 || n <= 3 ? h = String(parseFloat(d.toFixed(3))) : d > 10 || n <= 4 ? h = String(parseFloat(d.toFixed(4))) : d > 1 || n <= 5 ? h = String(parseFloat(d.toFixed(5))) : h = String(parseFloat(d.toFixed(n))), h = (s ? "-" : "") + h;
    const m = jQuery("#grid").jqGrid(
      "getGridRes",
      "formatter.number.decimalSeparator"
    ) || ".";
    m !== "." && (h = h.replace(".", m));
    const y = jQuery("#grid").jqGrid(
      "getGridRes",
      "formatter.number.thousandsSeparator"
    ) || ",";
    if (d >= 1e3) {
      let v = h.lastIndexOf(m);
      v = v > -1 ? v : h.length;
      let S = m === void 0 ? "" : h.substring(v), C = -1, F;
      for (F = v; F > 0; F--)
        C++, C % 3 === 0 && F !== v && (!s || F > 1) && (S = y + S), S = h.charAt(F - 1) + S;
      h = S;
    }
    return h;
  }
  return (e ? e.toLocaleString() : null) || "0";
};
function wl(e, n = 150) {
  let i;
  return (...s) => {
    clearTimeout(i), i = setTimeout(() => e(...s), n);
  };
}
function bn(e) {
  return e ? String(e).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function yy(e) {
  return e ? {
    showTooltip: function(n) {
      let i = e.select("#tooltip");
      i.empty() && (i = e.select("body").append("div").attr("id", "tooltip").attr("role", "tooltip").attr("class", "card p-2").style("position", "absolute")), i.html("" + n).style("display", "block"), this.moveTooltip();
    },
    hideTooltip: function() {
      e.select("#tooltip").style("display", "none"), e.event.stopPropagation();
    },
    moveTooltip: function() {
      const n = e.event.pageX + 5;
      let i = e.event.pageY - 28;
      const s = e.select("#tooltip"), d = window.innerWidth - s.node().offsetWidth - 20, h = window.innerHeight - s.node().offsetHeight - 20;
      n > d && (i = e.event.pageY + 5), i > h && (i = e.event.pageY - s.node().offsetHeight - 25), s.style("left", n + "px"), s.style("top", i + "px"), e.event.stopPropagation();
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
function xn(e, n) {
  const i = { key: e, fallback: n };
  return document.dispatchEvent(new CustomEvent("preferences:get", { detail: i })), i.value;
}
function Sn(e) {
  document.dispatchEvent(
    new CustomEvent("preferences:set", { detail: { patch: e } })
  );
}
function af(e, n) {
  if (!(!e || typeof e != "object")) {
    try {
      if (e.preferences && n) {
        const i = pa();
        i.preferences = {
          ...i.preferences || {},
          [n]: e.preferences
        }, Sp({
          preferences: e.preferences,
          favorites: e.preferences.favorites || {}
        });
      }
    } catch {
    }
    try {
      const i = pa();
      i.syncMenu && i.syncMenu(e);
    } catch {
    }
  }
}
function kl(e) {
  function n() {
    const h = [];
    for (const [m, y] of Object.entries(e.operationplanChanges))
      y.id = m, h.push(ca({ ...y, id: m }));
    return h;
  }
  function i(h) {
    return h.map((m) => {
      const y = { ...m };
      return delete y.end, delete y.start, y.startdate && (y.startdate = _i(y.startdate)), y.enddate && (y.enddate = _i(y.enddate)), y.operationplan__startdate && (y.operationplan__startdate = _i(y.operationplan__startdate)), y.operationplan__enddate && (y.operationplan__enddate = _i(y.operationplan__enddate)), y;
    });
  }
  async function s() {
    var S, C;
    const h = n();
    if (h.length === 0) return !1;
    const m = xn("resolveConstraints", 1);
    Ur.isPlanningBoard && m ? await wr.postToEngine({
      resolveConstraints: m === 1,
      propagateFwd: !h.some(
        (F) => "end" in F || "enddate" in F || "operationplan__enddate" in F
      ),
      operationplans: i(h)
    }) : await wr.postToEngine(i(h)), e.operationplanChanges = {}, window.operationplanChanges = {};
    const y = document.getElementById("app"), v = ((S = e.operationplan) == null ? void 0 : S.reference) || ((C = e.operationplan) == null ? void 0 : C.operationplan__reference);
    return y && v && y.dispatchEvent(
      new CustomEvent("saved", { detail: { reference: v } })
    ), !0;
  }
  async function d() {
    const h = n();
    if (!(!h || h.length === 0))
      if (Ur.isPlanningBoard)
        await wr.postToEngine(h), e.undo();
      else {
        const m = i(h);
        try {
          await wr.postOperationplanDetails(m), e.undo();
        } catch (y) {
          e.setError({
            title: "Save failed",
            message: y.message || "Unknown error",
            type: "error"
          });
        }
      }
  }
  return { saveBatchChanges: s, savePendingChanges: d };
}
const rl = window.moment;
function Di(e) {
  const { saveBatchChanges: n } = kl(e);
  function i(y, v) {
    ["status", "operationplan__status"].includes(y) ? e.operationplan.status = v : y === "startdate" || y === "operationplan__startdate" ? (e.operationplan.start = v, e.operationplan[y] = v) : y === "enddate" || y === "operationplan__enddate" ? (e.operationplan.end = v, e.operationplan[y] = v) : y === "quantity" || y === "operationplan__quantity" ? (e.operationplan.quantity = parseFloat(v), e.operationplan[y] = parseFloat(v)) : y === "quantity_completed" || y === "operationplan__quantity_completed" ? (e.operationplan.quantity_completed = parseFloat(v), e.operationplan[y] = parseFloat(v)) : ((y === "remark" || y === "operationplan__remark") && (e.operationplan.remark = v), e.operationplan[y] = v);
  }
  function s(y, v) {
    switch (e.mode) {
      case "table":
        if (typeof window.displayongrid == "function") {
          let S = [];
          if (window.jQuery && (S = (window.jQuery("#grid").jqGrid("getGridParam", "selarrrow") || []).filter(Boolean)), S.length === 0 && (S = e.selectedOperationplans.map(
            (C) => typeof C == "string" ? C : C.id || C.reference || C.operationplan__reference
          ).filter(Boolean)), S.length === 0) {
            const C = e.operationplan.reference || e.operationplan.id;
            C && C !== -1 && S.push(C);
          }
          S.forEach((C) => window.displayongrid(C, y, v));
        }
        break;
      case "kanban":
        e.setKanbanCardValue(
          e.operationplan.reference,
          y,
          e.operationplan.status,
          v
        );
        break;
    }
  }
  async function d(y, v) {
    s(y, v), e.editForm[y] = v;
    const S = e.operationplan.status;
    if (i(y, v), ["status", "operationplan__status"].includes(y) && e.mode === "kanban" && e.moveKanbanCard(e.operationplan.reference, S, v), e.selectedOperationplans.forEach((C) => {
      const F = typeof C == "string" ? C : C.id || C.reference || C.operationplan__reference;
      F && e.trackOperationplanChanges(F, y, v);
    }), e.selectedOperationplans.length === 0) {
      const C = e.operationplan.reference || e.operationplan.id;
      C && C !== -1 && e.trackOperationplanChanges(C, y, v);
    }
    Ur.isPlanningBoard && await n();
  }
  async function h(y) {
    return y === "no_action" || y === "erp_incr_export" ? !1 : (e.selectedOperationplans.forEach((v) => {
      const S = typeof v == "string" ? v : v.id || v.reference || v.operationplan__reference, C = typeof v == "object" && Object.prototype.hasOwnProperty.call(v, "operationplan__status") ? "operationplan__status" : "status";
      e.trackOperationplanChanges(S, C, y), typeof window.displayongrid == "function" && window.displayongrid(S, C, y);
    }), e.operationplan.status = y, e.selectedStatusCounts = {}, e.selectedOperationplans.forEach((v) => {
      var j;
      const S = typeof v == "string" ? v : v.reference || v.operationplan__reference, C = typeof v == "object" && Object.prototype.hasOwnProperty.call(v, "operationplan__status") ? "operationplan__status" : "status", F = typeof v == "string" ? void 0 : v[C], k = ((j = e.operationplanChanges[S]) == null ? void 0 : j[C]) || F || "proposed";
      e.selectedStatusCounts[k] = (e.selectedStatusCounts[k] || 0) + 1;
    }), Ur.isPlanningBoard ? await n() : !1);
  }
  async function m(y, v) {
    if (e.selectedOperationplans.length === 0 || !v) return !1;
    const S = y === "startdate" ? (j) => j.startdate || j.operationplan__startdate || j.start : (j) => j.enddate || j.operationplan__enddate || j.end;
    let C = null;
    if (e.selectedOperationplans.forEach((j) => {
      const H = S(j);
      if (!H) return;
      const T = new rl(H);
      T.isValid() && (C === null ? C = T : y === "startdate" ? T.isBefore(C) && (C = T) : T.isAfter(C) && (C = T));
    }), C === null) return !1;
    const F = new rl(v, "YYYY-MM-DDTHH:mm:ss");
    if (!F.isValid()) return !1;
    const k = F.diff(C);
    return e.selectedOperationplans.forEach((j) => {
      const H = typeof j == "string" ? j : j.reference || j.operationplan__reference, T = S(j);
      if (!T) return;
      const V = new rl(T);
      if (!V.isValid()) return;
      const M = V.clone().add(k, "milliseconds").format("YYYY-MM-DDTHH:mm:ss");
      e.trackOperationplanChanges(H, y, M);
    }), y === "startdate" ? (e.operationplan.start = v, e.operationplan.startdate = v, e.operationplan.operationplan__startdate = v) : (e.operationplan.end = v, e.operationplan.enddate = v, e.operationplan.operationplan__enddate = v), Ur.isPlanningBoard ? await n() : !1;
  }
  return { setEditFormValues: d, setStatus: h, shiftGroupDates: m };
}
const Fr = window.moment, Pn = t0("operationplans", {
  state: () => ({
    // Data
    operationplan: new _r(),
    operationplans: {},
    selectedOperationplans: [],
    selectedStatusCounts: {},
    operationplanChanges: {},
    editForm: { quantity: null, startdate: "", enddate: "", remark: "" },
    mode: (() => {
      const e = xn("mode") ?? window.mode ?? "table";
      return e === "gantt" ? "table" : e;
    })(),
    calendarmode: "month",
    grouping: null,
    groupingdir: "asc",
    showTop: !0,
    showChildren: !0,
    page: 1,
    rows: [],
    // table columns to be (de)selected
    frozen: 0,
    currentFilter: "",
    widgets: {},
    sidx: "batch",
    sord: "asc",
    segment: "",
    columns: [],
    // ['proposed', 'approved', 'confirmed', 'completed', 'closed']
    // UI state
    loading: !1,
    exporting: !1,
    exportError: null,
    exportSuccess: null,
    error: {
      title: "",
      showError: !1,
      message: "",
      details: "",
      type: "error"
    },
    dataRowHeight: xn("height", null),
    width: 300,
    detailwidth: 300,
    height: 300,
    // Calendar
    horizonstart: /* @__PURE__ */ new Date(),
    horizonend: /* @__PURE__ */ new Date(),
    viewstart: /* @__PURE__ */ new Date(),
    viewend: /* @__PURE__ */ new Date(),
    currentdate: /* @__PURE__ */ new Date(),
    // Kanban
    kanbanoperationplans: {},
    kanbancolumns: xn("columns") ?? [
      "proposed",
      "approved",
      "confirmed",
      "completed",
      "closed"
    ],
    groupBy: window.groupBy || "status",
    groupOperator: window.groupOperator || "eq",
    ganttoperationplans: [],
    calendarevents: [],
    multipleGanttSelectData: null,
    multiSelectLoadplans: {}
  }),
  getters: {
    isTableMode: (e) => e.mode === "table",
    isKanbanMode: (e) => e.mode === "kanban",
    isCalendarMode: (e) => e.mode.startsWith("calendar"),
    hasSelected: (e) => {
      var n;
      return ((n = e.selectedOperationplans) == null ? void 0 : n.length) > 0;
    },
    hasChanges(e) {
      return Object.keys(e.operationplanChanges).length > 0;
    }
  },
  actions: {
    setMode(e) {
      this.undo(!1, !1), this.mode = e, window.mode = e, Sn({ mode: e });
    },
    setCalendarMode(e) {
      this.calendarmode = e, Sn({ calendarmode: e });
    },
    setMultipleGanttSelectData(e) {
      this.multipleGanttSelectData = e;
    },
    setGrouping(e) {
      this.grouping = e, Sn({ grouping: e });
    },
    isChanged(e, n = null) {
      return e ? n ? Object.prototype.hasOwnProperty.call(
        this.operationplanChanges,
        e
      ) && Object.prototype.hasOwnProperty.call(
        this.operationplanChanges[e],
        n
      ) : Object.keys(this.operationplanChanges).includes(e) : !1;
    },
    async loadOperationplans(e = [], n, i) {
      var s, d;
      if (this.selectedOperationplans.length = 0, this.selectedOperationplans.push(...ca(i)), e.length === 0)
        this.operationplan = new _r();
      else if (n === !1)
        this.selectedOperationplans.length === 1 && await this.loadOperationplans(i, !0, i);
      else {
        const h = e[0];
        this.loading = !0, this.error.showError = !1;
        try {
          const m = await wr.getOperationplanDetails({
            reference: h
          }), y = ca(m.responseData.value), v = Array.isArray(y) ? y == null ? void 0 : y[0] : y;
          this.selectedOperationplans.length === 1 ? this.operationplan = v ? new _r(v) : new _r() : this.operationplan = new _r();
        } catch (m) {
          console.error("[loadOperationplans] error:", m), this.error = {
            title: "Failed to load operation plans",
            showError: !0,
            message: ((d = (s = m.response) == null ? void 0 : s.data) == null ? void 0 : d.message) || "An error occurred while loading operation plans",
            details: m.message,
            type: "error"
          };
        } finally {
          this.loading = !1;
        }
      }
      if (this.operationplanChanges[this.operationplan.reference] !== void 0 && !window.isDataSaved)
        for (const h in this.operationplanChanges[this.operationplan.reference])
          this.operationplan[h] = this.operationplanChanges[this.operationplan.reference][h];
    },
    async loadKanbanData(e) {
      if (this.mode !== "kanban") return;
      try {
        await window.kanban_card_template_promise;
      } catch (s) {
        console.warn("Kanban card template failed to load", s);
      }
      e || (e = this.currentFilter || window.initialfilter);
      const n = {
        format: "kanban",
        sidx: this.sidx,
        sord: this.sord
      }, i = this.kanbancolumns.map(async (s) => {
        let d = e ? JSON.parse(JSON.stringify(e)) : void 0;
        const h = {
          field: this.groupBy,
          op: this.groupOperator,
          data: s
        };
        d == null ? d = {
          groupOp: "AND",
          rules: [h],
          groups: []
        } : d.groupOp === "AND" ? d.rules.push(h) : d = {
          groupOp: "AND",
          rules: [h],
          groups: [d]
        };
        try {
          const { responseData: m } = await wr.getKanbanData({
            ...n,
            filters: JSON.stringify(d)
          });
          this.kanbanoperationplans[s] = m.value, af(m.value, Ur.reportKey);
        } catch (m) {
          throw m.response && m.response.status === 401 && location.reload(), m;
        }
        if (this.operationplanChanges[this.operationplan.reference] !== void 0 && !window.isDataSaved) {
          for (const m in this.operationplanChanges[this.operationplan.reference])
            this.kanbanoperationplans[s][this.operationplan.reference][m] = this.operationplanChanges[this.operationplan.reference][m];
          for (const m in this.operationplanChanges[this.operationplan.reference])
            this.kanbanoperationplans[s][this.operationplan.reference][m] = this.operationplanChanges[this.operationplan.reference][m];
        }
      });
      await Promise.all(i);
    },
    // Filter and search actions
    setCurrentFilter(e) {
      this.currentFilter = e, this.page = 1;
    },
    resetFilter() {
      this.currentFilter = "", this.page = 1, this.sidx = "batch", this.sord = "asc";
    },
    async setStatus(e) {
      return this._editComposable || (this._editComposable = Di(this)), this._editComposable.setStatus(e);
    },
    setKanbanStatus(e, n, i, s, d) {
      var m, y;
      if (!this.kanbancolumns.includes(i)) return;
      (((m = this.operationplan) == null ? void 0 : m.reference) || ((y = this.operationplan) == null ? void 0 : y.operationplan__reference)) === d && (this.operationplan.status = i, Object.prototype.hasOwnProperty.call(
        this.operationplan,
        "operationplan__status"
      ) && (this.operationplan.operationplan__status = i));
    },
    // Move all cards sharing a reference between Kanban columns when the status
    // changes. A status applies to the whole operationplan, so every card of
    // that operationplan has to move along.
    // The optional insertIndex places the moved group at that position in the
    // target column (used by drag-and-drop); omit it to insert at the top.
    moveKanbanCard(e, n, i, s = null) {
      if (!this.kanbancolumns.includes(i) || n === i) return;
      const d = this.kanbanoperationplans[n];
      if (!d || !d.rows) return;
      const h = (S) => S.reference == e || S.operationplan__reference == e || S.id == e, m = [];
      for (let S = d.rows.length - 1; S >= 0; S--)
        h(d.rows[S]) && m.unshift(d.rows.splice(S, 1)[0]);
      if (m.length === 0) return;
      for (const S of m)
        S.status = i, Object.prototype.hasOwnProperty.call(
          S,
          "operationplan__status"
        ) && (S.operationplan__status = i), S.dirty = !0;
      this.kanbanoperationplans[i] || (this.kanbanoperationplans[i] = { rows: [], records: 0 });
      const y = this.kanbanoperationplans[i];
      let v = s;
      (v === null || v < 0 || v > y.rows.length) && (v = v === null ? 0 : y.rows.length), y.rows.splice(v, 0, ...m), d.records -= m.length, y.records += m.length;
    },
    setFrozenColumns(e) {
      this.frozen = e;
    },
    // Calendar and view actions
    setViewRange(e, n) {
      this.viewstart = e, this.viewend = n;
    },
    setHorizonRange(e, n) {
      this.horizonstart = e, this.horizonend = n;
    },
    setCurrentDate(e) {
      this.currentdate = e;
    },
    // Initialize UI state from the server-rendered preference document. It is
    // the source of truth; there is no localStorage cache and no store-owned
    // copy of it.
    async initialize() {
      const e = xn("mode");
      e && (this.mode = e);
      const n = xn("calendarmode");
      n && (this.calendarmode = n);
      const i = xn("grouping");
      i && (this.grouping = i);
      const s = xn("groupingdir");
      s && (this.groupingdir = s);
      const d = xn("sidx");
      d && (this.sidx = d);
      const h = xn("sord");
      h && (this.sord = h), await this.loadOperationplans();
    },
    setShowTop(e) {
      this.showTop = e, Sn({ showTop: e });
    },
    setShowChildren(e) {
      this.showChildren = e, Sn({ showChildren: e });
    },
    setDataRowHeight(e) {
      this.dataRowHeight = e, Sn({ height: e });
    },
    setViewDates(e, n) {
      this.viewstart = new Date(e), this.viewend = new Date(n);
    },
    clearSelection() {
      this.selectedOperationplan = null, this.selectedOperationplans = [];
    },
    setCalendarEvents(e) {
      this.calendarevents = e;
    },
    async loadCalendarData(e) {
      if (!this.mode.startsWith("calendar")) return;
      e || (e = this.currentFilter || window.initialfilter);
      const n = {
        format: "calendar",
        sidx: this.sidx,
        sord: this.sord
      };
      e && (n.filters = JSON.stringify(e));
      try {
        const i = (location.pathname.startsWith(window.url_prefix) ? location.pathname.substring(window.url_prefix.length) : location.pathname) + "?" + new URLSearchParams(n).toString(), s = await wr.getCalendarData(
          i.startsWith("/") ? i.substring(1) : i
        );
        this.calendarevents = s.responseData.value || [];
      } catch (i) {
        throw i.response && i.response.status === 401 && location.reload(), i;
      }
    },
    setExporting(e) {
      this.exporting = e;
    },
    undo(e = !1, n = !0) {
      var d, h;
      const i = ((d = this.operationplan) == null ? void 0 : d.reference) || ((h = this.operationplan) == null ? void 0 : h.operationplan__reference);
      this.operationplan = new _r(), this.editForm = {
        setQuantity: null,
        setStart: "",
        setEnd: "",
        setRemark: ""
      }, this.selectedOperationplans = [], this.selectedStatusCounts = {}, this.operationplanChanges = {}, this.multipleGanttSelectData = null, this.multiSelectOperationplans = {}, window.operationplanChanges = ca(this.operationplanChanges);
      const s = document.getElementById("app");
      !e && s && i && s.dispatchEvent(
        new CustomEvent("saved", { detail: { reference: i } })
      ), this.mode === "kanban" && n && this.loadKanbanData();
    },
    async saveOperationplanChanges() {
      return this._saveComposable || (this._saveComposable = kl(this)), this._saveComposable.savePendingChanges();
    },
    async saveBatchChanges() {
      return this._saveComposable || (this._saveComposable = kl(this)), this._saveComposable.saveBatchChanges();
    },
    async erpExport() {
      var e, n, i, s, d;
      try {
        const h = [], m = (v) => {
          var C;
          const S = v.operationplan || v;
          return {
            reference: v.reference || S.reference || v.operationplan__reference,
            type: v.type || S.type || v.operationplan__type || v.ordertype || S.ordertype || ((C = this.multiSelectOperationplans[v.reference || S.reference]) == null ? void 0 : C.type),
            quantity: v.quantity ?? S.quantity ?? v.operationplan__quantity,
            enddate: v.end || S.end || v.enddate || v.operationplan__enddate
          };
        };
        if (this.selectedOperationplans.length > 0)
          for (const v of this.selectedOperationplans)
            if (typeof v == "string") {
              const S = this.operationplans[v];
              S && h.push(m(S));
            } else
              h.push(m(v));
        if (h.length === 0 && ((e = this.operationplan) != null && e.reference) && h.push(m(this.operationplan)), h.length === 0) {
          this.exportError = "No records to export.";
          return;
        }
        const y = await wr.exportToERP(h);
        ((n = y.responseData) == null ? void 0 : n.value) === "OK" ? (this.exportError = null, this.exportSuccess = !0) : (s = (i = y.responseData) == null ? void 0 : i.value[0]) != null && s.messages ? this.exportError = y.responseData.value[0].messages.join(`
`) : (d = y.responseData) != null && d.value.messages ? this.exportError = y.responseData.value.messages.join(`
`) : this.exportError = "Export failed: Unexpected response format from server";
      } catch (h) {
        h.response ? h.response.data && h.response.data.detail ? this.exportError = h.response.data.detail : h.response.data && h.response.data.message ? this.exportError = h.response.data.message : this.exportError = "Server error: " + (h.response.status || "Unknown") : h.request ? this.exportError = "No response from server" : this.exportError = h.message || "Export failed: Unknown error";
      } finally {
        this.setExporting(!1);
      }
    },
    // Error handling
    setError(e) {
      this.error = {
        showError: !0,
        title: e.title || "Error",
        message: e.message || "An error occurred",
        details: e.details || "",
        type: e.type || "error"
      };
    },
    clearError() {
      this.error = {
        showError: !1,
        message: "",
        details: "",
        type: "error",
        title: ""
      };
    },
    // Process aggregated info for multiple selections
    processAggregatedInfo(e, n) {
      if (this.selectedOperationplans = e, this.selectedStatusCounts = {}, e.forEach((y) => {
        const v = y.status || y.operationplan__status || "proposed";
        this.selectedStatusCounts[v] = (this.selectedStatusCounts[v] || 0) + 1;
      }), !n) return;
      const i = [], s = { colmodel: {} };
      let d;
      n.forEach((y, v) => {
        Object.prototype.hasOwnProperty.call(y, "summaryType") && (i.push([
          v,
          y.name,
          y.summaryType,
          y.formatter
        ]), s[y.name] = null, s.colmodel[y.name] = {
          type: y.summaryType,
          label: y.label,
          formatter: y.formatter
        });
      });
      const h = /* @__PURE__ */ new Set(["end", "start"]);
      e.forEach((y) => {
        i.forEach((v) => {
          if (v[2] === "sum")
            v[3] === "duration" ? (d = new Fr.duration(y[v[1]]).asSeconds(), d._d !== "Invalid Date" && (s[v[1]] === null ? s[v[1]] = d : s[v[1]] += d)) : isNaN(parseFloat(y[v[1]])) || (s[v[1]] === null ? s[v[1]] = parseFloat(y[v[1]]) : s[v[1]] += parseFloat(y[v[1]]));
          else if (v[2] === "max")
            ["color", "number", "currency"].indexOf(v[3]) !== -1 && y[v[1]] !== "" ? parseFloat(y[v[1]]) && (s[v[1]] === null ? s[v[1]] = parseFloat(y[v[1]]) : s[v[1]] = Math.max(
              s[v[1]],
              parseFloat(y[v[1]])
            )) : v[3] === "duration" ? (d = new Fr.duration(y[v[1]]).asSeconds(), d._d !== "Invalid Date" && (s[v[1]] === null ? s[v[1]] = d : s[v[1]] = Math.max(
              s[v[1]],
              d
            ))) : v[3] === "date" && (h.add(v[1]), d = new Fr(y[v[1]], [
              window.datetimeformat,
              Fr.ISO_8601
            ]), d._d !== "Invalid Date" && (s[v[1]] === null || d.isAfter(s[v[1]])) && (s[v[1]] = d));
          else if (v[2] === "min") {
            if (["color", "number"].indexOf(v[3]) !== -1 && y[v[1]] !== "")
              d = parseFloat(y[v[1]]), isNaN(d) || (s[v[1]] === null ? s[v[1]] = d : s[v[1]] = Math.min(
                s[v[1]],
                d
              ));
            else if (v[3] === "duration")
              d = new Fr.duration(y[v[1]]).asSeconds(), d._d !== "Invalid Date" && (s[v[1]] === null ? s[v[1]] = d : s[v[1]] = Math.min(
                s[v[1]],
                d
              ));
            else if (v[3] === "date") {
              h.add(v[1]);
              const S = new Fr(y[v[1]], [
                window.datetimeformat,
                Fr.ISO_8601
              ]);
              S._d !== "Invalid Date" && (s[v[1]] === null ? s[v[1]] = S : s[v[1]] = Fr.min(
                s[v[1]],
                S
              ));
            }
          }
        });
      }), s.start = s.startdate || s.operationplan__startdate, s.end = s.enddate || s.operationplan__enddate, h.forEach((y) => {
        s[y] != null && typeof s[y].format == "function" && (s[y] = s[y].format(
          "YYYY-MM-DD[T]HH:mm:ss"
        ));
      });
      const m = /* @__PURE__ */ new Map();
      e.forEach((y) => {
        (y.loadplans || []).forEach((S) => {
          var F;
          const C = (F = S.resource) == null ? void 0 : F.name;
          if (C)
            if (m.has(C)) {
              const k = m.get(C);
              (S.alternates || []).forEach(
                (j) => k.alternates.add(j.name)
              );
            } else {
              const k = /* @__PURE__ */ new Set();
              (S.alternates || []).forEach((j) => k.add(j.name)), m.set(C, {
                resource: S.resource,
                alternates: k
              });
            }
        });
        const v = y.resource || y.resources;
        v && Array.isArray(v) && v.forEach((S) => {
          if (!Array.isArray(S) || S.length < 2) return;
          const C = String(S[0]);
          !C || m.has(C) || m.set(C, {
            resource: { name: C },
            alternates: /* @__PURE__ */ new Set()
          });
        });
      }), s.loadplans = Array.from(m.entries()).sort((y, v) => y[0].localeCompare(v[0])).map(([, y]) => ({
        resource: y.resource,
        alternates: Array.from(y.alternates).map((v) => ({ name: v }))
      })), this.operationplan = new _r(s);
    },
    async fetchMultiSelectLoadplans(e) {
      var s;
      const i = e.map(
        (d) => typeof d == "string" ? d : d.reference || d.operationplan__reference
      ).filter(Boolean).filter((d) => !this.multiSelectLoadplans[d]);
      if (i.length !== 0)
        try {
          const d = await wr.getOperationplanDetailsBatch(i);
          (((s = d.responseData) == null ? void 0 : s.value) || d.data || []).forEach((m) => {
            m.loadplans && (this.multiSelectLoadplans[m.reference] = m.loadplans);
          });
        } catch (d) {
          console.error("Failed to fetch multi-select loadplans", d);
        }
    },
    expandOrCollapse(e, n) {
      const i = n === "downstream" ? this.operationplan.downstreamoperationplans : n === "upstream" ? this.operationplan.upstreamoperationplans : [];
      let s = e + 1;
      const d = i[e][0];
      for (i[e][11] === 0 ? i[e][11] = 1 : i[e][11] = 0; s < i.length && !(i[s][0] <= d); )
        i[s][0] > d + 1 || i[e][11] === 0 ? i[s][11] = 2 : s === i.length - 1 || i[s][0] >= i[s + 1][0] ? i[s][12] != null && i[s][12] === i[s + 1][12] ? i[s][11] = 1 : i[s][11] = 3 : i[s][0] === d + 1 && i[e][11] === 1 && (i[s][11] = 0), ++s;
    },
    setKanbanCardValue(e, n, i, s) {
      for (const d in this.kanbanoperationplans) {
        const h = this.kanbanoperationplans[d];
        if (!h || !h.rows) continue;
        h.rows.filter((y) => y.reference === e).forEach((y) => {
          let S = Object.keys(y).includes(n) ? n : n.includes("operationplan__") ? n.replace("operationplan__", "") : "operationplan__" + n;
          ["DO", "MO", "WO"].includes(y.type) && (S === "quantity" || S === "quantity_completed") && (["ResourceDetail", "InventoryDetail"].includes(
            Ur.reportKey.split(".").pop()
          ) || y.type === "DO") && (S = "operationplan__" + S.replace("operationplan__", "")), y[S] = s;
        });
      }
    },
    async setEditFormValues(e, n) {
      return this._editComposable || (this._editComposable = Di(this)), this._editComposable.setEditFormValues(e, n);
    },
    async shiftGroupDates(e, n) {
      return this._editComposable || (this._editComposable = Di(this)), this._editComposable.shiftGroupDates(e, n);
    },
    applyGridCellEdit: function({ reference: e, field: n, value: i }) {
      var d, h;
      const s = ((d = this.operationplan) == null ? void 0 : d.reference) || ((h = this.operationplan) == null ? void 0 : h.operationplan__reference);
      if (!(s && e && String(s) !== String(e)))
        switch (this.trackOperationplanChanges(e, n, i), n) {
          case "operationplan__quantity":
            this.operationplan.operationplan__quantity = parseFloat(i), this.operationplan.quantity = parseFloat(i);
            break;
          case "quantity":
            this.operationplan.quantity = parseFloat(i);
            break;
          case "operationplan__startdate":
            this.operationplan.operationplan__startdate = i, this.operationplan.start = i;
            break;
          case "startdate":
            this.operationplan.start = i;
            break;
          case "operationplan__enddate":
            this.operationplan.operationplan__enddate = i, this.operationplan.end = i;
            break;
          case "enddate":
            this.operationplan.end = i;
            break;
          case "operationplan__status":
            this.operationplan.operationplan__status = i, this.operationplan.status = i;
            break;
          case "status":
            this.operationplan.status = i;
            break;
          case "remark":
            this.operationplan.remark = i;
            break;
          default:
            this.operationplan[n] = i;
            break;
        }
    },
    trackOperationplanChanges(e, n, i) {
      if (this.operationplanChanges[e] = this.operationplanChanges[e] || {}, n === "quantity" || n === "operationplan__quantity") {
        const s = parseFloat(i), d = isNaN(s) ? i : s;
        this.operationplanChanges[e].operationplan__quantity = d, this.operationplanChanges[e].quantity = d;
      } else n === "startdate" || n === "operationplan__startdate" || n === "start" ? (this.operationplanChanges[e].operationplan__startdate = i, this.operationplanChanges[e].start = i, this.operationplanChanges[e].startdate = i) : n === "enddate" || n === "operationplan__enddate" || n === "end" ? (this.operationplanChanges[e].operationplan__enddate = i, this.operationplanChanges[e].end = i, this.operationplanChanges[e].enddate = i) : this.operationplanChanges[e][n] = i;
      window.operationplanChanges = ca(this.operationplanChanges);
    }
  }
});
/*!
  * shared v11.4.17
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const Ni = typeof window < "u", Br = (e, n = !1) => n ? Symbol.for(e) : Symbol(e), _y = (e, n, i) => vy({ l: e, k: n, s: i }), vy = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), pn = (e) => typeof e == "number" && isFinite(e), sf = (e) => Kl(e) === "[object Date]", Ai = (e) => Kl(e) === "[object RegExp]", Gl = (e) => en(e) && Object.keys(e).length === 0, hn = Object.assign, wy = Object.create, Ye = (e = null) => wy(e);
let qd;
const Vi = () => qd || (qd = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : Ye()), ky = Object.prototype.hasOwnProperty;
function or(e, n) {
  return ky.call(e, n);
}
function En(e, n) {
  const i = e[n];
  return or(e, n) ? i : void 0;
}
function lf(e) {
  return or(Object.prototype, e);
}
const tn = Array.isArray, nn = (e) => typeof e == "function", le = (e) => typeof e == "string", rn = (e) => typeof e == "boolean", Ae = (e) => e !== null && typeof e == "object", xy = (e) => Ae(e) && nn(e.then) && nn(e.catch), uf = Object.prototype.toString, Kl = (e) => uf.call(e), en = (e) => Kl(e) === "[object Object]", Ey = (e) => e == null ? "" : tn(e) || en(e) && e.toString === uf ? JSON.stringify(e, null, 2) : String(e);
function Xl(e, n = "") {
  return e.reduce((i, s, d) => d === 0 ? i + s : i + n + s, "");
}
function Sy(e, n) {
  typeof console < "u" && (console.warn("[intlify] " + e), n && console.warn(n.stack));
}
function zd(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function Cy(e) {
  return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const Oy = /^javascript:/i, Dy = /^(?:href|xlink:href|src|action|formaction)$/i, My = /&#(?:x([0-9a-f]+)|(\d+));?/gi, Ry = /&(?:Tab|NewLine);/g, Ty = /&colon;?/gi, Ly = /[\u0000-\u0020\u007f-\u009f]/g, Ny = /(?:^|[\s"'<>/])on\w+\s*=\s*["']?[^"'>]+["']?/i, Ay = /(^|[\s"'<>/])on(\w+\s*=)/gi, Py = /(?:^|[\s"'<>/])srcdoc\s*=/i, $y = /(^|[\s"'<>/])s(rcdoc\s*=)/gi, Iy = /<(?:base|animate|set)(?=[\s/>]|$)/i, Fy = /<(base|animate|set)(?=[\s/>]|$)/gi, qy = /(^|[\s"'<>/])((?:href|xlink:href|src|action|formaction)\s*=\s*)([^\s"'=<>`]+)/gi;
function zy(e, n, i) {
  const s = n || i;
  if (!s)
    return e;
  const d = Number.parseInt(s, n ? 16 : 10);
  return d <= 127 ? String.fromCharCode(d) : e;
}
function Ql(e) {
  const n = e.replace(My, zy).replace(Ry, "").replace(Ty, ":").replace(Ly, "");
  return Oy.test(n);
}
function Uy(e) {
  const n = /url\s*\(/gi;
  let i = "", s = 0, d;
  for (; (d = n.exec(e)) !== null; ) {
    const h = d.index, m = n.lastIndex - 1;
    let y = m + 1, v = 1, S = null;
    for (; y < e.length; y++) {
      const k = e[y];
      if (S) {
        k === S && (S = null);
        continue;
      }
      if (k === '"' || k === "'")
        S = k;
      else if (k === "(")
        v++;
      else if (k === ")" && (v--, v === 0))
        break;
    }
    if (v !== 0)
      break;
    const C = e.slice(m + 1, y).trim(), F = C.startsWith('"') && C.endsWith('"') || C.startsWith("'") && C.endsWith("'") ? C.slice(1, -1).trim() : C;
    i += e.slice(s, h), i += Ql(F) ? "url(about:blank)" : e.slice(h, y + 1), s = y + 1;
  }
  return i + e.slice(s);
}
function Ud(e, n) {
  if (Dy.test(e) && Ql(n))
    return "about:blank";
  const i = e.toLowerCase() === "style" ? Uy(n) : n;
  return Cy(i);
}
function jy(e) {
  return e = e.replace(/([\w:-]+)\s*=\s*"([^"]*)"/g, (n, i, s) => `${i}="${Ud(i, s)}"`), e = e.replace(/([\w:-]+)\s*=\s*'([^']*)'/g, (n, i, s) => `${i}='${Ud(i, s)}'`), Ny.test(e) && (e = e.replace(Ay, "$1&#111;n$2")), Py.test(e) && (e = e.replace($y, "$1&#115;$2")), Iy.test(e) && (e = e.replace(Fy, "&lt;$1")), e = e.replace(qy, (n, i, s, d) => Ql(d) ? `${i}${s}about:blank` : n), e;
}
const jd = (e) => !Ae(e) || tn(e);
function Mi(e, n) {
  if (jd(e) || jd(n) || n === Object.prototype)
    throw new Error("Invalid value");
  const i = [{ src: e, des: n }];
  for (; i.length; ) {
    const { src: s, des: d } = i.pop();
    Object.keys(s).forEach((h) => {
      if (h === "__proto__")
        return;
      const m = s[h];
      if (tn(m)) {
        const y = [];
        y.length = m.length, d[h] = y, i.push({ src: m, des: y });
      } else Ae(m) ? ((!Ae(d[h]) || tn(d[h])) && (d[h] = Ye()), i.push({ src: m, des: d[h] })) : d[h] = m;
    });
  }
}
/*!
  * message-compiler v11.4.17
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function By(e, n, i) {
  return { line: e, column: n, offset: i };
}
function xl(e, n, i) {
  return { start: e, end: n };
}
const He = {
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
}, Hy = 17;
function Wi(e, n, i = {}) {
  const { domain: s, messages: d, args: h } = i, m = e, y = new SyntaxError(String(m));
  return y.code = e, n && (y.location = n), y.domain = s, y;
}
function Vy(e) {
  throw e;
}
const br = " ", Wy = "\r", Ln = `
`, Yy = "\u2028", Gy = "\u2029";
function Ky(e) {
  const n = e;
  let i = 0, s = 1, d = 1, h = 0;
  const m = (J) => n[J] === Wy && n[J + 1] === Ln, y = (J) => n[J] === Ln, v = (J) => n[J] === Gy, S = (J) => n[J] === Yy, C = (J) => m(J) || y(J) || v(J) || S(J), F = () => i, k = () => s, j = () => d, H = () => h, T = (J) => m(J) || v(J) || S(J) ? Ln : n[J], V = () => T(i), D = () => T(i + h);
  function M() {
    return h = 0, C(i) && (s++, d = 0), m(i) && i++, i++, d++, n[i];
  }
  function Q() {
    return m(i + h) && h++, h++, n[i + h];
  }
  function X() {
    i = 0, s = 1, d = 1, h = 0;
  }
  function lt(J = 0) {
    h = J;
  }
  function vt() {
    const J = i + h;
    for (; J !== i; )
      M();
    h = 0;
  }
  return {
    index: F,
    line: k,
    column: j,
    peekOffset: H,
    charAt: T,
    currentChar: V,
    currentPeek: D,
    next: M,
    peek: Q,
    reset: X,
    resetPeek: lt,
    skipToPeek: vt
  };
}
const Cr = void 0, Xy = ".", Bd = "'", Qy = "tokenizer";
function Jy(e, n = {}) {
  const i = n.location !== !1, s = Ky(e), d = () => s.index(), h = () => By(s.line(), s.column(), s.index()), m = h(), y = d(), v = {
    currentType: 13,
    offset: y,
    startLoc: m,
    endLoc: m,
    lastType: 13,
    lastOffset: y,
    lastStartLoc: m,
    lastEndLoc: m,
    braceNest: 0,
    inLinked: !1,
    text: ""
  }, S = () => v, { onError: C } = n;
  function F(L, G, nt, ...kt) {
    const ae = S();
    if (G.column += nt, G.offset += nt, C) {
      const ue = i ? xl(ae.startLoc, G) : null, ce = Wi(L, ue, {
        domain: Qy,
        args: kt
      });
      C(ce);
    }
  }
  function k(L, G, nt) {
    L.endLoc = h(), L.currentType = G;
    const kt = { type: G };
    return i && (kt.loc = xl(L.startLoc, L.endLoc)), nt != null && (kt.value = nt), kt;
  }
  const j = (L) => k(
    L,
    13
    /* TokenTypes.EOF */
  );
  function H(L, G) {
    return L.currentChar() === G ? (L.next(), G) : (F(He.EXPECTED_TOKEN, h(), 0, G), "");
  }
  function T(L) {
    let G = "";
    for (; L.currentPeek() === br || L.currentPeek() === Ln; )
      G += L.currentPeek(), L.peek();
    return G;
  }
  function V(L) {
    const G = T(L);
    return L.skipToPeek(), G;
  }
  function D(L) {
    if (L === Cr)
      return !1;
    const G = L.charCodeAt(0);
    return G >= 97 && G <= 122 || // a-z
    G >= 65 && G <= 90 || // A-Z
    G === 95;
  }
  function M(L) {
    if (L === Cr)
      return !1;
    const G = L.charCodeAt(0);
    return G >= 48 && G <= 57;
  }
  function Q(L, G) {
    const { currentType: nt } = G;
    if (nt !== 2)
      return !1;
    T(L);
    const kt = D(L.currentPeek());
    return L.resetPeek(), kt;
  }
  function X(L, G) {
    const { currentType: nt } = G;
    if (nt !== 2)
      return !1;
    T(L);
    const kt = L.currentPeek() === "-" ? L.peek() : L.currentPeek(), ae = M(kt);
    return L.resetPeek(), ae;
  }
  function lt(L, G) {
    const { currentType: nt } = G;
    if (nt !== 2)
      return !1;
    T(L);
    const kt = L.currentPeek() === Bd;
    return L.resetPeek(), kt;
  }
  function vt(L, G) {
    const { currentType: nt } = G;
    if (nt !== 7)
      return !1;
    T(L);
    const kt = L.currentPeek() === ".";
    return L.resetPeek(), kt;
  }
  function J(L, G) {
    const { currentType: nt } = G;
    if (nt !== 8)
      return !1;
    T(L);
    const kt = D(L.currentPeek());
    return L.resetPeek(), kt;
  }
  function $t(L, G) {
    const { currentType: nt } = G;
    if (!(nt === 7 || nt === 11))
      return !1;
    T(L);
    const kt = L.currentPeek() === ":";
    return L.resetPeek(), kt;
  }
  function _t(L, G) {
    const { currentType: nt } = G;
    if (nt !== 9)
      return !1;
    const kt = () => {
      const ue = L.currentPeek();
      return ue === "{" ? D(L.peek()) : ue === "@" || ue === "|" || ue === ":" || ue === "." || ue === br || !ue ? !1 : ue === Ln ? (L.peek(), kt()) : jt(L, !1);
    }, ae = kt();
    return L.resetPeek(), ae;
  }
  function Tt(L) {
    T(L);
    const G = L.currentPeek() === "|";
    return L.resetPeek(), G;
  }
  function jt(L, G = !0) {
    const nt = (ae = !1, ue = "") => {
      const ce = L.currentPeek();
      return ce === "{" || ce === "@" || !ce ? ae : ce === "|" ? !(ue === br || ue === Ln) : ce === br ? (L.peek(), nt(!0, br)) : ce === Ln ? (L.peek(), nt(!0, Ln)) : !0;
    }, kt = nt();
    return G && L.resetPeek(), kt;
  }
  function te(L, G) {
    const nt = L.currentChar();
    return nt === Cr ? Cr : G(nt) ? (L.next(), nt) : null;
  }
  function ee(L) {
    const G = L.charCodeAt(0);
    return G >= 97 && G <= 122 || // a-z
    G >= 65 && G <= 90 || // A-Z
    G >= 48 && G <= 57 || // 0-9
    G === 95 || // _
    G === 36;
  }
  function pt(L) {
    return te(L, ee);
  }
  function ve(L) {
    const G = L.charCodeAt(0);
    return G >= 97 && G <= 122 || // a-z
    G >= 65 && G <= 90 || // A-Z
    G >= 48 && G <= 57 || // 0-9
    G === 95 || // _
    G === 36 || // $
    G === 45;
  }
  function bt(L) {
    return te(L, ve);
  }
  function Mt(L) {
    const G = L.charCodeAt(0);
    return G >= 48 && G <= 57;
  }
  function ne(L) {
    return te(L, Mt);
  }
  function ke(L) {
    const G = L.charCodeAt(0);
    return G >= 48 && G <= 57 || // 0-9
    G >= 65 && G <= 70 || // A-F
    G >= 97 && G <= 102;
  }
  function Et(L) {
    return te(L, ke);
  }
  function se(L) {
    let G = "", nt = "";
    for (; G = ne(L); )
      nt += G;
    return nt;
  }
  function It(L) {
    let G = "";
    for (; ; ) {
      const nt = L.currentChar();
      if (nt === "\\") {
        const kt = L.peek();
        kt === "{" || kt === "}" || kt === "@" || kt === "|" || kt === "\\" ? (G += nt + kt, L.next(), L.next()) : (L.resetPeek(), G += nt, L.next());
      } else {
        if (nt === "{" || nt === "}" || nt === "@" || nt === "|" || !nt)
          break;
        if (nt === br || nt === Ln)
          if (jt(L))
            G += nt, L.next();
          else {
            if (Tt(L))
              break;
            G += nt, L.next();
          }
        else
          G += nt, L.next();
      }
    }
    return G;
  }
  function he(L) {
    V(L);
    let G = "", nt = "";
    for (; G = bt(L); )
      nt += G;
    const kt = L.currentChar();
    if (kt && kt !== "}" && kt !== Cr && kt !== br && kt !== Ln && kt !== "　") {
      const ae = z(L);
      return F(He.INVALID_TOKEN_IN_PLACEHOLDER, h(), 0, nt + ae), nt + ae;
    }
    return L.currentChar() === Cr && F(He.UNTERMINATED_CLOSING_BRACE, h(), 0), nt;
  }
  function Me(L) {
    V(L);
    let G = "";
    return L.currentChar() === "-" ? (L.next(), G += `-${se(L)}`) : G += se(L), L.currentChar() === Cr && F(He.UNTERMINATED_CLOSING_BRACE, h(), 0), G;
  }
  function $e(L) {
    return L !== Bd && L !== Ln;
  }
  function Te(L) {
    V(L), H(L, "'");
    let G = "", nt = "";
    for (; G = te(L, $e); )
      G === "\\" ? nt += ie(L) : nt += G;
    const kt = L.currentChar();
    return kt === Ln || kt === Cr ? (F(He.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, h(), 0), kt === Ln && (L.next(), H(L, "'")), nt) : (H(L, "'"), nt);
  }
  function ie(L) {
    const G = L.currentChar();
    switch (G) {
      case "\\":
      case "'":
        return L.next(), `\\${G}`;
      case "u":
        return be(L, G, 4);
      case "U":
        return be(L, G, 6);
      default:
        return F(He.UNKNOWN_ESCAPE_SEQUENCE, h(), 0, G), "";
    }
  }
  function be(L, G, nt) {
    H(L, G);
    let kt = "";
    for (let ae = 0; ae < nt; ae++) {
      const ue = Et(L);
      if (!ue) {
        F(He.INVALID_UNICODE_ESCAPE_SEQUENCE, h(), 0, `\\${G}${kt}${L.currentChar()}`);
        break;
      }
      kt += ue;
    }
    return `\\${G}${kt}`;
  }
  function yt(L) {
    return L !== "{" && L !== "}" && L !== br && L !== Ln;
  }
  function z(L) {
    V(L);
    let G = "", nt = "";
    for (; G = te(L, yt); )
      nt += G;
    return nt;
  }
  function at(L) {
    let G = "", nt = "";
    for (; G = pt(L); )
      nt += G;
    return nt;
  }
  function it(L) {
    const G = (nt) => {
      const kt = L.currentChar();
      return kt === "{" || kt === "@" || kt === "|" || kt === "(" || kt === ")" || !kt || kt === br ? nt : (nt += kt, L.next(), G(nt));
    };
    return G("");
  }
  function Nt(L) {
    V(L);
    const G = H(
      L,
      "|"
      /* TokenChars.Pipe */
    );
    return V(L), G;
  }
  function Zt(L, G) {
    let nt = null;
    switch (L.currentChar()) {
      case "{":
        return G.braceNest >= 1 && F(He.NOT_ALLOW_NEST_PLACEHOLDER, h(), 0), L.next(), nt = k(
          G,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), V(L), G.braceNest++, nt;
      case "}":
        return G.braceNest > 0 && G.currentType === 2 && F(He.EMPTY_PLACEHOLDER, h(), 0), L.next(), nt = k(
          G,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), G.braceNest--, G.braceNest > 0 && V(L), G.inLinked && G.braceNest === 0 && (G.inLinked = !1), nt;
      case "@":
        return G.braceNest > 0 && F(He.UNTERMINATED_CLOSING_BRACE, h(), 0), nt = Gt(L, G) || j(G), G.braceNest = 0, nt;
      default: {
        let ae = !0, ue = !0, ce = !0;
        if (Tt(L))
          return G.braceNest > 0 && F(He.UNTERMINATED_CLOSING_BRACE, h(), 0), nt = k(G, 1, Nt(L)), G.braceNest = 0, G.inLinked = !1, nt;
        if (G.braceNest > 0 && (G.currentType === 4 || G.currentType === 5 || G.currentType === 6))
          return F(He.UNTERMINATED_CLOSING_BRACE, h(), 0), G.braceNest = 0, Bt(L, G);
        if (ae = Q(L, G))
          return nt = k(G, 4, he(L)), V(L), nt;
        if (ue = X(L, G))
          return nt = k(G, 5, Me(L)), V(L), nt;
        if (ce = lt(L, G))
          return nt = k(G, 6, Te(L)), V(L), nt;
        if (!ae && !ue && !ce)
          return nt = k(G, 12, z(L)), F(He.INVALID_TOKEN_IN_PLACEHOLDER, h(), 0, nt.value), V(L), nt;
        break;
      }
    }
    return nt;
  }
  function Gt(L, G) {
    const { currentType: nt } = G;
    let kt = null;
    const ae = L.currentChar();
    switch ((nt === 7 || nt === 8 || nt === 11 || nt === 9) && (ae === Ln || ae === br) && F(He.INVALID_LINKED_FORMAT, h(), 0), ae) {
      case "@":
        return L.next(), kt = k(
          G,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), G.inLinked = !0, kt;
      case ".":
        return V(L), L.next(), k(
          G,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return V(L), L.next(), k(
          G,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return Tt(L) ? (kt = k(G, 1, Nt(L)), G.braceNest = 0, G.inLinked = !1, kt) : vt(L, G) || $t(L, G) ? (V(L), Gt(L, G)) : J(L, G) ? (V(L), k(G, 11, at(L))) : _t(L, G) ? (V(L), ae === "{" ? Zt(L, G) || kt : k(G, 10, it(L))) : (nt === 7 && F(He.INVALID_LINKED_FORMAT, h(), 0), G.braceNest = 0, G.inLinked = !1, Bt(L, G));
    }
  }
  function Bt(L, G) {
    let nt = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (G.braceNest > 0)
      return Zt(L, G) || j(G);
    if (G.inLinked)
      return Gt(L, G) || j(G);
    switch (L.currentChar()) {
      case "{":
        return Zt(L, G) || j(G);
      case "}":
        return F(He.UNBALANCED_CLOSING_BRACE, h(), 0), L.next(), k(
          G,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return Gt(L, G) || j(G);
      default: {
        if (Tt(L))
          return nt = k(G, 1, Nt(L)), G.braceNest = 0, G.inLinked = !1, nt;
        if (jt(L))
          return k(G, 0, It(L));
        break;
      }
    }
    return nt;
  }
  function Ft() {
    const { currentType: L, offset: G, startLoc: nt, endLoc: kt } = v;
    return v.lastType = L, v.lastOffset = G, v.lastStartLoc = nt, v.lastEndLoc = kt, v.offset = d(), v.startLoc = h(), s.currentChar() === Cr ? k(
      v,
      13
      /* TokenTypes.EOF */
    ) : Bt(s, v);
  }
  return {
    nextToken: Ft,
    currentOffset: d,
    currentPosition: h,
    context: S
  };
}
const Zy = "parser", t_ = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, e_ = /\\([\\@{}|])/g;
function n_(e, n) {
  return n;
}
function r_(e, n, i) {
  switch (e) {
    case "\\\\":
      return "\\";
    // eslint-disable-next-line no-useless-escape
    case "\\'":
      return "'";
    default: {
      const s = parseInt(n || i, 16);
      return s <= 55295 || s >= 57344 ? String.fromCodePoint(s) : "�";
    }
  }
}
function o_(e = {}) {
  const n = e.location !== !1, { onError: i } = e;
  function s(D, M, Q, X, ...lt) {
    const vt = D.currentPosition();
    if (vt.offset += X, vt.column += X, i) {
      const J = n ? xl(Q, vt) : null, $t = Wi(M, J, {
        domain: Zy,
        args: lt
      });
      i($t);
    }
  }
  function d(D, M, Q) {
    const X = { type: D };
    return n && (X.start = M, X.end = M, X.loc = { start: Q, end: Q }), X;
  }
  function h(D, M, Q, X) {
    n && (D.end = M, D.loc && (D.loc.end = Q));
  }
  function m(D, M) {
    const Q = D.context(), X = d(3, Q.offset, Q.startLoc);
    return X.value = M.replace(e_, n_), h(X, D.currentOffset(), D.currentPosition()), X;
  }
  function y(D, M) {
    const Q = D.context(), { lastOffset: X, lastStartLoc: lt } = Q, vt = d(5, X, lt);
    return vt.index = parseInt(M, 10), D.nextToken(), h(vt, D.currentOffset(), D.currentPosition()), vt;
  }
  function v(D, M) {
    const Q = D.context(), { lastOffset: X, lastStartLoc: lt } = Q, vt = d(4, X, lt);
    return vt.key = M, D.nextToken(), h(vt, D.currentOffset(), D.currentPosition()), vt;
  }
  function S(D, M) {
    const Q = D.context(), { lastOffset: X, lastStartLoc: lt } = Q, vt = d(9, X, lt);
    return vt.value = M.replace(t_, r_), D.nextToken(), h(vt, D.currentOffset(), D.currentPosition()), vt;
  }
  function C(D) {
    const M = D.nextToken(), Q = D.context(), { lastOffset: X, lastStartLoc: lt } = Q, vt = d(8, X, lt);
    return M.type !== 11 ? (s(D, He.UNEXPECTED_EMPTY_LINKED_MODIFIER, Q.lastStartLoc, 0), vt.value = "", h(vt, X, lt), {
      nextConsumeToken: M,
      node: vt
    }) : (M.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, Q.lastStartLoc, 0, yr(M)), vt.value = M.value || "", h(vt, D.currentOffset(), D.currentPosition()), {
      node: vt
    });
  }
  function F(D, M) {
    const Q = D.context(), X = d(7, Q.offset, Q.startLoc);
    return X.value = M, h(X, D.currentOffset(), D.currentPosition()), X;
  }
  function k(D) {
    const M = D.context(), Q = d(6, M.offset, M.startLoc);
    let X = D.nextToken();
    if (X.type === 8) {
      const lt = C(D);
      Q.modifier = lt.node, X = lt.nextConsumeToken || D.nextToken();
    }
    switch (X.type !== 9 && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, M.lastStartLoc, 0, yr(X)), X = D.nextToken(), X.type === 2 && (X = D.nextToken()), X.type) {
      case 10:
        X.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, M.lastStartLoc, 0, yr(X)), Q.key = F(D, X.value || "");
        break;
      case 4:
        X.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, M.lastStartLoc, 0, yr(X)), Q.key = v(D, X.value || "");
        break;
      case 5:
        X.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, M.lastStartLoc, 0, yr(X)), Q.key = y(D, X.value || "");
        break;
      case 6:
        X.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, M.lastStartLoc, 0, yr(X)), Q.key = S(D, X.value || "");
        break;
      default: {
        s(D, He.UNEXPECTED_EMPTY_LINKED_KEY, M.lastStartLoc, 0);
        const lt = D.context(), vt = d(7, lt.offset, lt.startLoc);
        return vt.value = "", h(vt, lt.offset, lt.startLoc), Q.key = vt, h(Q, lt.offset, lt.startLoc), {
          nextConsumeToken: X,
          node: Q
        };
      }
    }
    return h(Q, D.currentOffset(), D.currentPosition()), {
      node: Q
    };
  }
  function j(D) {
    const M = D.context(), Q = M.currentType === 1 ? D.currentOffset() : M.offset, X = M.currentType === 1 ? M.endLoc : M.startLoc, lt = d(2, Q, X);
    lt.items = [];
    let vt = null;
    do {
      const _t = vt || D.nextToken();
      switch (vt = null, _t.type) {
        case 0:
          _t.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, M.lastStartLoc, 0, yr(_t)), lt.items.push(m(D, _t.value || ""));
          break;
        case 5:
          _t.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, M.lastStartLoc, 0, yr(_t)), lt.items.push(y(D, _t.value || ""));
          break;
        case 4:
          _t.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, M.lastStartLoc, 0, yr(_t)), lt.items.push(v(D, _t.value || ""));
          break;
        case 6:
          _t.value == null && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, M.lastStartLoc, 0, yr(_t)), lt.items.push(S(D, _t.value || ""));
          break;
        case 7: {
          const Tt = k(D);
          lt.items.push(Tt.node), vt = Tt.nextConsumeToken || null;
          break;
        }
      }
    } while (M.currentType !== 13 && M.currentType !== 1);
    const J = M.currentType === 1 ? M.lastOffset : D.currentOffset(), $t = M.currentType === 1 ? M.lastEndLoc : D.currentPosition();
    return h(lt, J, $t), lt;
  }
  function H(D, M, Q, X) {
    const lt = D.context();
    let vt = X.items.length === 0;
    const J = d(1, M, Q);
    J.cases = [], J.cases.push(X);
    do {
      const $t = j(D);
      vt || (vt = $t.items.length === 0), J.cases.push($t);
    } while (lt.currentType !== 13);
    return vt && s(D, He.MUST_HAVE_MESSAGES_IN_PLURAL, Q, 0), h(J, D.currentOffset(), D.currentPosition()), J;
  }
  function T(D) {
    const M = D.context(), { offset: Q, startLoc: X } = M, lt = j(D);
    return M.currentType === 13 ? lt : H(D, Q, X, lt);
  }
  function V(D) {
    const M = Jy(D, hn({}, e)), Q = M.context(), X = d(0, Q.offset, Q.startLoc);
    return n && X.loc && (X.loc.source = D), X.body = T(M), e.onCacheKey && (X.cacheKey = e.onCacheKey(D)), Q.currentType !== 13 && s(M, He.UNEXPECTED_LEXICAL_ANALYSIS, Q.lastStartLoc, 0, D[Q.offset] || ""), h(X, M.currentOffset(), M.currentPosition()), X;
  }
  return { parse: V };
}
function yr(e) {
  if (e.type === 13)
    return "EOF";
  const n = (e.value || "").replace(/\r?\n/gu, "\\n");
  return n.length > 10 ? n.slice(0, 9) + "…" : n;
}
function a_(e, n = {}) {
  const i = {
    ast: e,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => i, helper: (h) => (i.helpers.add(h), h) };
}
function Hd(e, n) {
  for (let i = 0; i < e.length; i++)
    Jl(e[i], n);
}
function Jl(e, n) {
  switch (e.type) {
    case 1:
      Hd(e.cases, n), n.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      Hd(e.items, n);
      break;
    case 6: {
      Jl(e.key, n), n.helper(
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
function i_(e, n = {}) {
  const i = a_(e);
  i.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), e.body && Jl(e.body, i);
  const s = i.context();
  e.helpers = Array.from(s.helpers);
}
function s_(e) {
  const n = e.body;
  return n.type === 2 ? Vd(n) : n.cases.forEach((i) => Vd(i)), e;
}
function Vd(e) {
  if (e.items.length === 1) {
    const n = e.items[0];
    (n.type === 3 || n.type === 9) && (e.static = n.value, delete n.value);
  } else {
    const n = [];
    for (let i = 0; i < e.items.length; i++) {
      const s = e.items[i];
      if (!(s.type === 3 || s.type === 9) || s.value == null)
        break;
      n.push(s.value);
    }
    if (n.length === e.items.length) {
      e.static = Xl(n);
      for (let i = 0; i < e.items.length; i++) {
        const s = e.items[i];
        (s.type === 3 || s.type === 9) && delete s.value;
      }
    }
  }
}
function Po(e) {
  switch (e.t = e.type, e.type) {
    case 0: {
      const n = e;
      Po(n.body), n.b = n.body, delete n.body;
      break;
    }
    case 1: {
      const n = e, i = n.cases;
      for (let s = 0; s < i.length; s++)
        Po(i[s]);
      n.c = i, delete n.cases;
      break;
    }
    case 2: {
      const n = e, i = n.items;
      for (let s = 0; s < i.length; s++)
        Po(i[s]);
      n.i = i, delete n.items, n.static && (n.s = n.static, delete n.static);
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
      Po(n.key), n.k = n.key, delete n.key, n.modifier && (Po(n.modifier), n.m = n.modifier, delete n.modifier);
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
function l_(e, n) {
  const { filename: i, breakLineCode: s, needIndent: d } = n, h = n.location !== !1, m = {
    filename: i,
    code: "",
    column: 1,
    line: 1,
    offset: 0,
    map: void 0,
    breakLineCode: s,
    needIndent: d,
    indentLevel: 0
  };
  h && e.loc && (m.source = e.loc.source);
  const y = () => m;
  function v(T, V) {
    m.code += T;
  }
  function S(T, V = !0) {
    const D = V ? s : "";
    v(d ? D + "  ".repeat(T) : D);
  }
  function C(T = !0) {
    const V = ++m.indentLevel;
    T && S(V);
  }
  function F(T = !0) {
    const V = --m.indentLevel;
    T && S(V);
  }
  function k() {
    S(m.indentLevel);
  }
  return {
    context: y,
    push: v,
    indent: C,
    deindent: F,
    newline: k,
    helper: (T) => `_${T}`,
    needIndent: () => m.needIndent
  };
}
function u_(e, n) {
  const { helper: i } = e;
  e.push(`${i(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), qo(e, n.key), n.modifier ? (e.push(", "), qo(e, n.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function c_(e, n) {
  const { helper: i, needIndent: s } = e;
  e.push(`${i(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), e.indent(s());
  const d = n.items.length;
  for (let h = 0; h < d && (qo(e, n.items[h]), h !== d - 1); h++)
    e.push(", ");
  e.deindent(s()), e.push("])");
}
function d_(e, n) {
  const { helper: i, needIndent: s } = e;
  if (n.cases.length > 1) {
    e.push(`${i(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), e.indent(s());
    const d = n.cases.length;
    for (let h = 0; h < d && (qo(e, n.cases[h]), h !== d - 1); h++)
      e.push(", ");
    e.deindent(s()), e.push("])");
  }
}
function p_(e, n) {
  n.body ? qo(e, n.body) : e.push("null");
}
function qo(e, n) {
  const { helper: i } = e;
  switch (n.type) {
    case 0:
      p_(e, n);
      break;
    case 1:
      d_(e, n);
      break;
    case 2:
      c_(e, n);
      break;
    case 6:
      u_(e, n);
      break;
    case 8:
      e.push(JSON.stringify(n.value), n);
      break;
    case 7:
      e.push(JSON.stringify(n.value), n);
      break;
    case 5:
      e.push(`${i(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${i(
        "list"
        /* HelperNameMap.LIST */
      )}(${n.index}))`, n);
      break;
    case 4:
      e.push(`${i(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${i(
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
const f_ = (e, n = {}) => {
  const i = le(n.mode) ? n.mode : "normal", s = le(n.filename) ? n.filename : "message.intl";
  n.sourceMap;
  const d = n.breakLineCode != null ? n.breakLineCode : i === "arrow" ? ";" : `
`, h = n.needIndent ? n.needIndent : i !== "arrow", m = e.helpers || [], y = l_(e, {
    filename: s,
    breakLineCode: d,
    needIndent: h
  });
  y.push(i === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), y.indent(h), m.length > 0 && (y.push(`const { ${Xl(m.map((C) => `${C}: _${C}`), ", ")} } = ctx`), y.newline()), y.push("return "), qo(y, e), y.deindent(h), y.push("}"), delete e.helpers;
  const { code: v, map: S } = y.context();
  return {
    ast: e,
    code: v,
    map: S ? S.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function h_(e, n = {}) {
  const i = hn({}, n), s = !!i.jit, d = !!i.minify, h = i.optimize == null ? !0 : i.optimize, y = o_(i).parse(e);
  return s ? (h && s_(y), d && Po(y), { ast: y, code: "" }) : (i_(y, i), f_(y, i));
}
/*!
  * core-base v11.4.17
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function m_() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Vi().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function mo(e) {
  return Ae(e) && Zl(e) === 0 && (or(e, "b") || or(e, "body"));
}
const cf = ["b", "body"];
function g_(e) {
  return Hr(e, cf);
}
const df = ["c", "cases"];
function b_(e) {
  return Hr(e, df, []);
}
const pf = ["s", "static"];
function y_(e) {
  return Hr(e, pf);
}
const ff = ["i", "items"];
function __(e) {
  return Hr(e, ff, []);
}
const hf = ["t", "type"];
function Zl(e) {
  return Hr(e, hf);
}
const mf = ["v", "value"];
function vi(e, n) {
  const i = Hr(e, mf);
  if (i != null)
    return i;
  throw ma(n);
}
const gf = ["m", "modifier"];
function v_(e) {
  return Hr(e, gf);
}
const bf = ["k", "key"];
function w_(e) {
  const n = Hr(e, bf);
  if (n)
    return n;
  throw ma(
    6
    /* NodeTypes.Linked */
  );
}
function Hr(e, n, i) {
  for (let s = 0; s < n.length; s++) {
    const d = n[s];
    if (or(e, d) && e[d] != null)
      return e[d];
  }
  return i;
}
const yf = [
  ...cf,
  ...df,
  ...pf,
  ...ff,
  ...bf,
  ...gf,
  ...mf,
  ...hf
];
function ma(e) {
  return new Error(`unhandled node type: ${e}`);
}
function ol(e) {
  return (i) => k_(i, e);
}
function k_(e, n) {
  const i = g_(n);
  if (i == null)
    throw ma(
      0
      /* NodeTypes.Resource */
    );
  if (Zl(i) === 1) {
    const h = b_(i);
    return e.plural(h.reduce((m, y) => [
      ...m,
      Wd(e, y)
    ], []));
  } else
    return Wd(e, i);
}
function Wd(e, n) {
  const i = y_(n);
  if (i != null)
    return e.type === "text" ? i : e.normalize([i]);
  {
    const s = __(n).reduce((d, h) => [...d, El(e, h)], []);
    return e.normalize(s);
  }
}
function El(e, n) {
  const i = Zl(n);
  switch (i) {
    case 3:
      return vi(n, i);
    case 9:
      return vi(n, i);
    case 4: {
      const s = n;
      if (or(s, "k") && s.k)
        return e.interpolate(e.named(s.k));
      if (or(s, "key") && s.key)
        return e.interpolate(e.named(s.key));
      throw ma(i);
    }
    case 5: {
      const s = n;
      if (or(s, "i") && pn(s.i))
        return e.interpolate(e.list(s.i));
      if (or(s, "index") && pn(s.index))
        return e.interpolate(e.list(s.index));
      throw ma(i);
    }
    case 6: {
      const s = n, d = v_(s), h = w_(s);
      return e.linked(El(e, h), d ? El(e, d) : void 0, e.type);
    }
    case 7:
      return vi(n, i);
    case 8:
      return vi(n, i);
    default:
      throw new Error(`unhandled node on format message part: ${i}`);
  }
}
const x_ = (e) => e;
let wi = Ye();
function E_(e, n = {}) {
  let i = !1;
  const s = n.onError || Vy;
  return n.onError = (d) => {
    i = !0, s(d);
  }, { ...h_(e, n), detectError: i };
}
// @__NO_SIDE_EFFECTS__
function S_(e, n) {
  if (le(e)) {
    rn(n.warnHtmlMessage) && n.warnHtmlMessage;
    const s = (n.onCacheKey || x_)(e), d = wi[s];
    if (d)
      return d;
    const { ast: h, detectError: m } = E_(e, {
      ...n,
      location: !1,
      jit: !0
    }), y = ol(h);
    return m ? y : wi[s] = y;
  } else {
    if (!mo(e))
      return (() => e);
    const i = e.cacheKey;
    if (i) {
      const s = wi[i];
      return s || (wi[i] = ol(e));
    } else
      return ol(e);
  }
}
let ga = null;
function C_(e) {
  ga = e;
}
function O_(e, n, i) {
  ga && ga.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: e,
    version: n,
    meta: i
  });
}
const D_ = /* @__PURE__ */ M_("function:translate");
function M_(e) {
  return (n) => ga && ga.emit(e, n);
}
const Dr = {
  INVALID_ARGUMENT: Hy,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, R_ = 24;
function Mr(e) {
  return Wi(e, null, void 0);
}
function tu(e, n) {
  return n.locale != null ? Yd(n.locale) : Yd(e.locale);
}
let al;
function Yd(e) {
  if (le(e))
    return e;
  if (nn(e)) {
    if (e.resolvedOnce && al != null)
      return al;
    if (e.constructor.name === "Function") {
      const n = e();
      if (xy(n))
        throw Mr(Dr.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return al = n;
    } else
      throw Mr(Dr.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw Mr(Dr.NOT_SUPPORT_LOCALE_TYPE);
}
function T_(e, n, i) {
  return [.../* @__PURE__ */ new Set([
    i,
    ...tn(n) ? n : Ae(n) ? Object.keys(n).filter((s) => s !== "default") : le(n) ? [n] : [i]
  ])];
}
function L_(e, n, i) {
  const s = le(i) ? i : Pi, d = e;
  let h;
  Ae(n) ? (d.__localeChainObjectCache || (d.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), h = d.__localeChainObjectCache.get(n), h || (h = /* @__PURE__ */ new Map(), d.__localeChainObjectCache.set(n, h))) : (d.__localeChainCache || (d.__localeChainCache = /* @__PURE__ */ new Map()), h = d.__localeChainCache.get(n), h || (h = /* @__PURE__ */ new Map(), d.__localeChainCache.set(n, h)));
  const m = h.get(s);
  if (m)
    return m;
  const y = [];
  let v = [i];
  for (; tn(v); )
    v = Gd(y, v, n);
  const S = tn(n) || !en(n) ? n : n.default ? n.default : null;
  return v = le(S) ? [S] : S, tn(v) && Gd(y, v, !1), h.set(s, y), y;
}
function Gd(e, n, i) {
  let s = !0;
  for (let d = 0; d < n.length && rn(s); d++) {
    const h = n[d];
    le(h) && (s = N_(e, n[d], i));
  }
  return s;
}
function N_(e, n, i) {
  let s;
  const d = n.split("-");
  do {
    const h = d.join("-");
    s = A_(e, h, i), d.splice(-1, 1);
  } while (d.length && s === !0);
  return s;
}
function A_(e, n, i) {
  let s = !1;
  if (!e.includes(n) && (s = !0, n)) {
    s = n[n.length - 1] !== "!";
    const d = n.replace(/!/g, "");
    e.push(d), (tn(i) || en(i)) && i[d] && (s = i[d]);
  }
  return s;
}
const Vr = [];
Vr[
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
Vr[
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
Vr[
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
Vr[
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
Vr[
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
Vr[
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
Vr[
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
const P_ = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function $_(e) {
  return P_.test(e);
}
function I_(e) {
  const n = e.charCodeAt(0), i = e.charCodeAt(e.length - 1);
  return n === i && (n === 34 || n === 39) ? e.slice(1, -1) : e;
}
function F_(e) {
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
function q_(e) {
  const n = e.trim();
  return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : $_(n) ? I_(n) : "*" + n;
}
function z_(e) {
  const n = [];
  let i = -1, s = 0, d = 0, h, m, y, v, S, C, F;
  const k = [];
  k[
    0
    /* Actions.APPEND */
  ] = () => {
    m === void 0 ? m = y : m += y;
  }, k[
    1
    /* Actions.PUSH */
  ] = () => {
    m !== void 0 && (n.push(m), m = void 0);
  }, k[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    k[
      0
      /* Actions.APPEND */
    ](), d++;
  }, k[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (d > 0)
      d--, s = 4, k[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (d = 0, m === void 0 || (m = q_(m), m === !1))
        return !1;
      k[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function j() {
    const H = e[i + 1];
    if (s === 5 && H === "'" || s === 6 && H === '"')
      return i++, y = "\\" + H, k[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; s !== null; )
    if (i++, h = e[i], !(h === "\\" && j())) {
      if (v = F_(h), F = Vr[s], S = F[v] || F.l || 8, S === 8 || (s = S[0], S[1] !== void 0 && (C = k[S[1]], C && (y = h, C() === !1))))
        return;
      if (s === 7)
        return n;
    }
}
const Kd = /* @__PURE__ */ new Map();
function U_(e, n) {
  return Ae(e) ? En(e, n) : null;
}
function j_(e, n) {
  if (!Ae(e))
    return null;
  let i = Kd.get(n);
  if (i || (i = z_(n), i && Kd.set(n, i)), !i)
    return null;
  const s = i.length;
  let d = e, h = 0;
  for (; h < s; ) {
    const m = i[h];
    if (yf.includes(m) && mo(d) || !Ae(d) || !or(d, m))
      return null;
    const y = d[m];
    if (y === void 0 || nn(d))
      return null;
    d = y, h++;
  }
  return d;
}
const B_ = "11.4.17", Yi = -1, Pi = "en-US", $i = "", Xd = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function H_() {
  return {
    upper: (e, n) => n === "text" && le(e) ? e.toUpperCase() : n === "vnode" && Ae(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
    lower: (e, n) => n === "text" && le(e) ? e.toLowerCase() : n === "vnode" && Ae(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
    capitalize: (e, n) => n === "text" && le(e) ? Xd(e) : n === "vnode" && Ae(e) && "__v_isVNode" in e ? Xd(e.children) : e
  };
}
let _f;
function V_(e) {
  _f = e;
}
let vf;
function W_(e) {
  vf = e;
}
let wf;
function Y_(e) {
  wf = e;
}
let kf = null;
const G_ = /* @__NO_SIDE_EFFECTS__ */ (e) => {
  kf = e;
}, K_ = /* @__NO_SIDE_EFFECTS__ */ () => kf;
let xf = null;
const Qd = (e) => {
  xf = e;
}, X_ = () => xf;
let Jd = 0;
function Q_(e = {}) {
  const n = nn(e.onWarn) ? e.onWarn : Sy, i = le(e.version) ? e.version : B_, s = le(e.locale) || nn(e.locale) ? e.locale : Pi, d = nn(s) ? Pi : s, h = tn(e.fallbackLocale) || en(e.fallbackLocale) || le(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : d, m = en(e.messages) ? e.messages : il(d), y = en(e.datetimeFormats) ? e.datetimeFormats : il(d), v = en(e.numberFormats) ? e.numberFormats : il(d), S = hn(Ye(), e.modifiers, H_()), C = e.pluralRules || Ye(), F = nn(e.missing) ? e.missing : null, k = rn(e.missingWarn) || Ai(e.missingWarn) ? e.missingWarn : !0, j = rn(e.fallbackWarn) || Ai(e.fallbackWarn) ? e.fallbackWarn : !0, H = !!e.fallbackFormat, T = !!e.unresolving, V = nn(e.postTranslation) ? e.postTranslation : null, D = en(e.processor) ? e.processor : null, M = rn(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, Q = !!e.escapeParameter, X = nn(e.messageCompiler) ? e.messageCompiler : _f, lt = nn(e.messageResolver) ? e.messageResolver : vf || U_, vt = nn(e.localeFallbacker) ? e.localeFallbacker : wf || T_, J = Ae(e.fallbackContext) ? e.fallbackContext : void 0, $t = e, _t = Ae($t.__datetimeFormatters) ? $t.__datetimeFormatters : /* @__PURE__ */ new Map(), Tt = Ae($t.__numberFormatters) ? $t.__numberFormatters : /* @__PURE__ */ new Map(), jt = Ae($t.__meta) ? $t.__meta : {};
  Jd++;
  const te = {
    version: i,
    cid: Jd,
    locale: s,
    fallbackLocale: h,
    messages: m,
    modifiers: S,
    pluralRules: C,
    missing: F,
    missingWarn: k,
    fallbackWarn: j,
    fallbackFormat: H,
    unresolving: T,
    postTranslation: V,
    processor: D,
    warnHtmlMessage: M,
    escapeParameter: Q,
    messageCompiler: X,
    messageResolver: lt,
    localeFallbacker: vt,
    fallbackContext: J,
    onWarn: n,
    __meta: jt
  };
  return te.datetimeFormats = y, te.numberFormats = v, te.__datetimeFormatters = _t, te.__numberFormatters = Tt, __INTLIFY_PROD_DEVTOOLS__ && O_(te, i, jt), te;
}
const il = (e) => ({ [e]: Ye() });
function Ef(e, n, i, s, d) {
  const { missing: h, onWarn: m } = e;
  if (h !== null) {
    const y = h(e, i, n, d);
    return le(y) ? y : n;
  } else
    return n;
}
function Zd(e, n) {
  var s, d;
  const i = e;
  Ae(n) ? (s = i.__localeChainObjectCache) == null || s.delete(n) : (d = i.__localeChainCache) == null || d.delete(n);
}
function ki(e, n, i) {
  Zd(e, i), e.fallbackContext && Zd(e.fallbackContext, i), e.localeFallbacker(e, i, n);
}
function J_(e, n) {
  return e === n ? !1 : e.split("-")[0] === n.split("-")[0];
}
function Z_(e, n) {
  const i = n.indexOf(e);
  if (i === -1)
    return !1;
  for (let s = i + 1; s < n.length; s++)
    if (J_(e, n[s]))
      return !0;
  return !1;
}
function Sf(e, n, i, s, d, h, m) {
  const { fallbackLocale: y, localeFallbacker: v, onWarn: S } = e, C = v(
    e,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    y,
    i
  );
  for (let F = 0; F < C.length; F++) {
    const k = C[F], j = En(En(s, k) || {}, n);
    if (en(j) && le(k))
      return k;
    Ef(e, n, k, d, m);
  }
  return null;
}
function Cf(e, n, i) {
  let s = `${e}__${n}`;
  return en(i) && !Gl(i) && (s = `${s}__${JSON.stringify(i)}`), s;
}
function Of(e, n, i) {
  for (const s in i) {
    const d = `${n}__${s}`;
    for (const h of e.keys())
      (h === d || h.startsWith(`${d}__`)) && e.delete(h);
  }
}
function Df(e, n, i, s) {
  const [, d, h, m] = e;
  let y = i;
  return le(d) ? n.key = d : en(d) && Object.keys(d).forEach((v) => {
    s.includes(v) ? y[v] = d[v] : n[v] = d[v];
  }), le(h) ? n.locale = h : en(h) && (y = h), en(m) && (y = m), y;
}
function tp(e, ...n) {
  const { datetimeFormats: i, unresolving: s, onWarn: d } = e, { __datetimeFormatters: h } = e;
  if (!le(n[0]) && !sf(n[0]) && !pn(n[0]))
    return $i;
  const [m, y, v, S] = Sl(...n), C = rn(v.missingWarn) ? v.missingWarn : e.missingWarn, F = rn(v.fallbackWarn) ? v.fallbackWarn : e.fallbackWarn, k = !!v.part, j = tu(e, v);
  if (!le(m) || m === "") {
    const M = new Intl.DateTimeFormat(j.replace(/!/g, ""), S);
    return k ? M.formatToParts(y) : M.format(y);
  }
  const H = Sf(e, m, j, i, C, F, "datetime format");
  if (!le(H))
    return s ? Yi : m;
  const T = i[H][m], V = Cf(H, m, S);
  let D = h.get(V);
  return D || (D = new Intl.DateTimeFormat(H, hn({}, T, S)), h.set(V, D)), k ? D.formatToParts(y) : D.format(y);
}
const Mf = [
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
function Sl(...e) {
  const [n] = e, i = Ye(), s = Ye();
  let d;
  if (le(n)) {
    const m = n.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!m)
      throw Mr(Dr.INVALID_ISO_DATE_ARGUMENT);
    const y = m[3] ? m[3].trim().startsWith("T") ? `${m[1].trim()}${m[3].trim()}` : `${m[1].trim()}T${m[3].trim()}` : m[1].trim();
    d = new Date(y);
    try {
      d.toISOString();
    } catch {
      throw Mr(Dr.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (sf(n)) {
    if (isNaN(n.getTime()))
      throw Mr(Dr.INVALID_DATE_ARGUMENT);
    d = n;
  } else if (pn(n))
    d = n;
  else
    throw Mr(Dr.INVALID_ARGUMENT);
  const h = Df(e, i, s, Mf);
  return [i.key || "", d, i, h];
}
function ep(e, n, i) {
  Of(e.__datetimeFormatters, n, i);
}
function np(e, ...n) {
  const { numberFormats: i, unresolving: s, onWarn: d } = e, { __numberFormatters: h } = e;
  if (!pn(n[0]))
    return $i;
  const [m, y, v, S] = Cl(...n), C = rn(v.missingWarn) ? v.missingWarn : e.missingWarn, F = rn(v.fallbackWarn) ? v.fallbackWarn : e.fallbackWarn, k = !!v.part, j = tu(e, v);
  if (!le(m) || m === "") {
    const M = new Intl.NumberFormat(j.replace(/!/g, ""), S);
    return k ? M.formatToParts(y) : M.format(y);
  }
  const H = Sf(e, m, j, i, C, F, "number format");
  if (!le(H))
    return s ? Yi : m;
  const T = i[H][m], V = Cf(H, m, S);
  let D = h.get(V);
  return D || (D = new Intl.NumberFormat(H, hn({}, T, S)), h.set(V, D)), k ? D.formatToParts(y) : D.format(y);
}
const Rf = [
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
function Cl(...e) {
  const [n] = e, i = Ye(), s = Ye();
  if (!pn(n))
    throw Mr(Dr.INVALID_ARGUMENT);
  const d = n, h = Df(e, i, s, Rf);
  return [i.key || "", d, i, h];
}
function rp(e, n, i) {
  Of(e.__numberFormatters, n, i);
}
const tv = (e) => e, ev = (e) => "", nv = "text", rv = (e) => e.length === 0 ? "" : Xl(e), ov = Ey;
function sl(e, n) {
  return e = Math.abs(e), n === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function av(e) {
  var i, s;
  const n = pn(e.pluralIndex) ? e.pluralIndex : -1;
  return pn((i = e.named) == null ? void 0 : i.count) ? e.named.count : pn((s = e.named) == null ? void 0 : s.n) ? e.named.n : n;
}
function iv(e = {}) {
  var M, Q, X;
  const n = e.locale, i = av(e), s = le(n) && e.pluralRules && nn(En(e.pluralRules, n)) ? e.pluralRules[n] : sl, d = s === sl ? void 0 : sl, h = (lt) => lt[s(i, lt.length, d)], m = e.list || [], y = (lt) => m[lt], v = e.named || Ye(), S = pn(e.pluralIndex), C = (lt) => {
    const vt = lf(lt) ? En(v, lt) : v[lt];
    return S && !vt && (lt === "count" || lt === "n") ? e.pluralIndex : vt;
  };
  function F(lt, vt) {
    const J = nn(e.messages) ? e.messages(lt, !!vt) : Ae(e.messages) ? e.messages[lt] : !1;
    return J || (e.parent ? e.parent.message(lt) : ev);
  }
  const k = (lt) => e.modifiers ? En(e.modifiers, lt) : tv, j = nn((M = e.processor) == null ? void 0 : M.normalize) ? e.processor.normalize : rv, H = nn((Q = e.processor) == null ? void 0 : Q.interpolate) ? e.processor.interpolate : ov, T = le((X = e.processor) == null ? void 0 : X.type) ? e.processor.type : nv, D = {
    list: y,
    named: C,
    plural: h,
    linked: (lt, ...vt) => {
      const [J, $t] = vt;
      let _t = "text", Tt = "";
      vt.length === 1 ? Ae(J) ? (Tt = J.modifier || Tt, _t = J.type || _t) : le(J) && (Tt = J || Tt) : vt.length === 2 && (le(J) && (Tt = J || Tt), le($t) && (_t = $t || _t));
      const jt = F(lt, !0)(D), te = jt === "" || jt === void 0 ? lt : jt, ee = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        _t === "vnode" && tn(te) && Tt ? te[0] : te
      );
      if (!Tt)
        return ee;
      const pt = k(Tt);
      return nn(pt) ? pt(ee, _t) : ee;
    },
    message: F,
    type: T,
    interpolate: H,
    normalize: j,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: hn(Ye(), m, v, S ? { count: C("count"), n: C("n") } : {})
  };
  return D;
}
const op = () => "", Rr = (e) => nn(e), Ii = (e) => le(e) || mo(e) || Rr(e);
function ap(e, ...n) {
  const { fallbackFormat: i, postTranslation: s, unresolving: d, messageCompiler: h, fallbackLocale: m, messages: y } = e, [v, S] = Ol(...n), C = rn(S.missingWarn) ? S.missingWarn : e.missingWarn, F = rn(S.fallbackWarn) ? S.fallbackWarn : e.fallbackWarn, k = rn(S.escapeParameter) ? S.escapeParameter : e.escapeParameter, j = !!S.resolvedMessage, H = le(S.default) || rn(S.default) ? rn(S.default) ? h ? v : () => v : S.default : i ? h ? v : () => v : null, T = i || H != null && (le(H) || nn(H)), V = tu(e, S);
  k && sv(S);
  let [D, M, Q] = j ? [v, V, En(y, V) || Ye()] : Tf(e, v, V, m, F, C), X = D, lt = v;
  if (!j && !Ii(X) && T && (X = H, lt = X), !j && (!Ii(X) || !le(M)))
    return d ? Yi : v;
  let vt = !1;
  const J = () => {
    vt = !0;
  }, $t = Rr(X) ? X : Lf(e, v, M, X, lt, J);
  if (vt)
    return X;
  const _t = cv(e, M, Q, S), Tt = iv(_t), jt = lv(e, $t, Tt);
  let te = s ? s(jt, v) : jt;
  if (k && le(te) && (te = jy(te)), __INTLIFY_PROD_DEVTOOLS__) {
    const ee = {
      timestamp: Date.now(),
      key: le(v) ? v : Rr(X) ? X.key : "",
      locale: M || (Rr(X) ? X.locale : ""),
      format: le(X) ? X : Rr(X) ? X.source : "",
      message: te
    };
    ee.meta = hn({}, e.__meta, /* @__PURE__ */ K_() || {}), D_(ee);
  }
  return te;
}
function sv(e) {
  if (tn(e.list) && (e.list = e.list.map((n) => le(n) ? zd(n) : n)), Ae(e.named)) {
    const n = e.named, i = Ye();
    for (const s of Object.keys(n)) {
      const d = n[s];
      i[s] = le(d) ? zd(d) : d;
    }
    e.named = i;
  }
}
function Tf(e, n, i, s, d, h) {
  const { messages: m, onWarn: y, messageResolver: v, localeFallbacker: S } = e, C = S(e, s, i);
  let F = Ye(), k, j = null;
  const H = "translate";
  for (let T = 0; T < C.length && (k = C[T], F = En(m, k) || Ye(), (j = v(F, n)) === null && (j = En(F, n)), !Ii(j)); T++)
    if (!Z_(k, C)) {
      const V = Ef(
        e,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        n,
        k,
        h,
        H
      );
      V !== n && (j = V);
    }
  return [j, k, F];
}
function Lf(e, n, i, s, d, h) {
  const { messageCompiler: m, warnHtmlMessage: y } = e;
  if (Rr(s)) {
    const S = s;
    return S.locale = S.locale || i, S.key = S.key || n, S;
  }
  if (m == null) {
    const S = (() => s);
    return S.locale = i, S.key = n, S;
  }
  const v = m(s, uv(e, i, d, s, y, h));
  return v.locale = i, v.key = n, v.source = s, v;
}
function lv(e, n, i) {
  return n(i);
}
function Ol(...e) {
  const [n, i, s] = e, d = Ye();
  if (!le(n) && !pn(n) && !Rr(n) && !mo(n))
    throw Mr(Dr.INVALID_ARGUMENT);
  const h = pn(n) ? String(n) : (Rr(n), n);
  return pn(i) ? d.plural = i : le(i) ? d.default = i : en(i) && !Gl(i) ? d.named = i : tn(i) && (d.list = i), pn(s) ? d.plural = s : le(s) ? d.default = s : en(s) && hn(d, s), [h, d];
}
function uv(e, n, i, s, d, h) {
  return {
    locale: n,
    key: i,
    warnHtmlMessage: d,
    onError: (m) => {
      throw h && h(m), m;
    },
    onCacheKey: (m) => _y(n, i, m)
  };
}
function cv(e, n, i, s) {
  const { modifiers: d, pluralRules: h, messageResolver: m, fallbackLocale: y, fallbackWarn: v, missingWarn: S, fallbackContext: C } = e, k = {
    locale: n,
    modifiers: d,
    pluralRules: h,
    messages: (j, H) => {
      let T = m(i, j);
      if (T == null && (C || H)) {
        const [V, , D] = Tf(
          C || e,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          j,
          n,
          y,
          v,
          S
        );
        T = V ?? m(D, j);
      }
      if (le(T) || mo(T)) {
        let V = !1;
        const M = Lf(e, j, n, T, j, () => {
          V = !0;
        });
        return V ? op : M;
      } else return Rr(T) ? T : op;
    }
  };
  return e.processor && (k.processor = e.processor), s.list && (k.list = s.list), s.named && (k.named = s.named), pn(s.plural) && (k.pluralIndex = s.plural), k;
}
m_();
/*!
  * vue-i18n v11.4.17
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const dv = "11.4.17";
function pv() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Vi().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const Xn = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: R_,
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
function ar(e, ...n) {
  return Wi(e, null, void 0);
}
const Dl = /* @__PURE__ */ Br("__translateVNode"), Ml = /* @__PURE__ */ Br("__datetimeParts"), Rl = /* @__PURE__ */ Br("__numberParts"), fv = Br("__setPluralRules"), hv = /* @__PURE__ */ Br("__injectWithOption"), $o = /* @__PURE__ */ Br("__dispose");
let Nf = null;
{
  const e = Vi().__VUE_INSTANCE_SETTERS__;
  tn(e) && e.push((n) => {
    Nf = n;
  });
}
function so(e) {
  return !!lf(e);
}
function ba(e) {
  if (!Ae(e) || mo(e))
    return e;
  for (const n in e)
    if (or(e, n))
      if (!n.includes("."))
        Ae(e[n]) && ba(e[n]);
      else {
        const i = n.split("."), s = i.length - 1;
        let d = e, h = !1;
        for (let y = 0; y < s; y++) {
          if (i[y] === "__proto__")
            throw new Error(`unsafe key: ${i[y]}`);
          if (i[y] in d || (d[i[y]] = Ye()), !Ae(d[i[y]])) {
            h = !0;
            break;
          }
          if (mo(d[i[y]]) && (yf.includes(i[y + 1]) || i[y + 1] === "cacheKey")) {
            h = !0;
            break;
          }
          d = d[i[y]];
        }
        h || (d[i[s]] = e[n], delete e[n]);
        const m = d[i[s]];
        Ae(m) && ba(m);
      }
  return e;
}
function Af(e, n) {
  const { messages: i, __i18n: s, messageResolver: d, flatJson: h } = n, m = en(i) ? i : tn(s) ? Ye() : { [e]: Ye() };
  if (tn(s) && s.forEach((y) => {
    if ("locale" in y && "resource" in y) {
      const { locale: v, resource: S } = y;
      if (v) {
        if (so(v))
          return;
        m[v] = En(m, v) || Ye(), Mi(S, m[v]);
      } else
        Mi(S, m);
    } else
      le(y) && Mi(JSON.parse(y), m);
  }), d == null && h)
    for (const y in m)
      or(m, y) && ba(m[y]);
  return m;
}
function Pf(e) {
  return e.type;
}
function mv(e, n, i) {
  let s = Ae(n.messages) ? n.messages : Ye();
  "__i18nGlobal" in i && (s = Af(e.locale.value, {
    messages: s,
    __i18n: i.__i18nGlobal
  }));
  const d = Object.keys(s);
  d.length && d.forEach((h) => {
    e.mergeLocaleMessage(h, s[h]);
  });
  {
    if (Ae(n.datetimeFormats)) {
      const h = Object.keys(n.datetimeFormats);
      h.length && h.forEach((m) => {
        e.mergeDateTimeFormat(m, n.datetimeFormats[m]);
      });
    }
    if (Ae(n.numberFormats)) {
      const h = Object.keys(n.numberFormats);
      h.length && h.forEach((m) => {
        e.mergeNumberFormat(m, n.numberFormats[m]);
      });
    }
  }
}
function ip(e) {
  return We(Yg, null, e, 0);
}
function eu() {
  return Nf ?? jg();
}
const sp = "__INTLIFY_META__", lp = () => [], gv = () => !1;
let up = 0;
function cp(e) {
  return ((n, i, s, d) => e(i, s, eu() || void 0, d));
}
const bv = /* @__NO_SIDE_EFFECTS__ */ () => {
  const e = eu();
  let n = null;
  return e && (n = Pf(e)[sp]) ? { [sp]: n } : null;
};
function Tl(e = {}) {
  const { __root: n, __injectWithOption: i } = e, s = n === void 0, d = e.flatJson, h = Ni ? ye : Hg;
  let m = rn(e.inheritLocale) ? e.inheritLocale : !0;
  const y = h(
    // prettier-ignore
    n && m ? n.locale.value : le(e.locale) ? e.locale : Pi
  ), v = h(
    // prettier-ignore
    n && m ? n.fallbackLocale.value : le(e.fallbackLocale) || tn(e.fallbackLocale) || en(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : y.value
  ), S = h(Af(y.value, e)), C = h(en(e.datetimeFormats) ? e.datetimeFormats : { [y.value]: {} }), F = h(en(e.numberFormats) ? e.numberFormats : { [y.value]: {} });
  let k = n ? n.missingWarn : rn(e.missingWarn) || Ai(e.missingWarn) ? e.missingWarn : !0, j = n ? n.fallbackWarn : rn(e.fallbackWarn) || Ai(e.fallbackWarn) ? e.fallbackWarn : !0, H = n ? n.fallbackRoot : rn(e.fallbackRoot) ? e.fallbackRoot : !0, T = !!e.fallbackFormat, V = nn(e.missing) ? e.missing : null, D = nn(e.missing) ? cp(e.missing) : null, M = nn(e.postTranslation) ? e.postTranslation : null, Q = n ? n.warnHtmlMessage : rn(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, X = !!e.escapeParameter;
  const lt = n ? n.modifiers : en(e.modifiers) ? e.modifiers : {};
  let vt = e.pluralRules || n && n.pluralRules, J;
  J = (() => {
    s && Qd(null);
    const gt = {
      version: dv,
      locale: y.value,
      fallbackLocale: v.value,
      messages: S.value,
      modifiers: lt,
      pluralRules: vt,
      missing: D === null ? void 0 : D,
      missingWarn: k,
      fallbackWarn: j,
      fallbackFormat: T,
      unresolving: !0,
      postTranslation: M === null ? void 0 : M,
      warnHtmlMessage: Q,
      escapeParameter: X,
      messageResolver: e.messageResolver,
      messageCompiler: e.messageCompiler,
      __meta: { framework: "vue" }
    };
    gt.datetimeFormats = C.value, gt.numberFormats = F.value;
    const St = Q_(gt);
    return s && Qd(St), St;
  })(), ki(J, y.value, v.value);
  function _t() {
    return [
      y.value,
      v.value,
      S.value,
      C.value,
      F.value
    ];
  }
  const Tt = zt({
    get: () => y.value,
    set: (gt) => {
      J.locale = gt, y.value = gt;
    }
  });
  function jt(gt) {
    s || (J.fallbackContext = X_());
    try {
      return gt();
    } finally {
      s || (J.fallbackContext = void 0);
    }
  }
  function te(gt) {
    jt(() => ki(J, y.value, gt));
  }
  const ee = zt({
    get: () => v.value,
    set: (gt) => {
      v.value = gt, J.fallbackLocale = v.value, te(v.value);
    }
  }), pt = zt(() => S.value), ve = /* @__PURE__ */ zt(() => C.value), bt = /* @__PURE__ */ zt(() => F.value);
  function Mt() {
    return nn(M) ? M : null;
  }
  function ne(gt) {
    M = gt, J.postTranslation = gt;
  }
  function ke() {
    return V;
  }
  function Et(gt) {
    gt !== null && (D = cp(gt)), V = gt, J.missing = D;
  }
  const se = (gt, St, Oe, xe, Pe, Ie) => {
    _t();
    let on;
    try {
      __INTLIFY_PROD_DEVTOOLS__, on = jt(() => gt(J));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (Oe !== "translate exists" && // for not `te` (e.g `t`)
    pn(on) && on === Yi || Oe === "translate exists" && !on) {
      const [Qn, Vn] = St();
      return n && H ? xe(n) : Pe(Qn);
    } else {
      if (Ie(on))
        return on;
      throw ar(Xn.UNEXPECTED_RETURN_TYPE);
    }
  };
  function It(...gt) {
    return se((St) => Reflect.apply(ap, null, [St, ...gt]), () => Ol(...gt), "translate", (St) => Reflect.apply(St.t, St, [...gt]), (St) => St, (St) => le(St));
  }
  function he(...gt) {
    const [St, Oe, xe] = gt;
    if (xe && !Ae(xe))
      throw ar(Xn.INVALID_ARGUMENT);
    return It(St, Oe, hn({ resolvedMessage: !0 }, xe || {}));
  }
  function Me(...gt) {
    return se((St) => Reflect.apply(tp, null, [St, ...gt]), () => Sl(...gt), "datetime format", (St) => Reflect.apply(St.d, St, [...gt]), () => $i, (St) => le(St) || tn(St));
  }
  function $e(...gt) {
    return se((St) => Reflect.apply(np, null, [St, ...gt]), () => Cl(...gt), "number format", (St) => Reflect.apply(St.n, St, [...gt]), () => $i, (St) => le(St) || tn(St));
  }
  function Te(gt) {
    return gt.map((St) => le(St) || pn(St) || rn(St) ? ip(String(St)) : St);
  }
  const be = {
    normalize: Te,
    interpolate: (gt) => gt,
    type: "vnode"
  };
  function yt(...gt) {
    return se((St) => {
      let Oe;
      const xe = St;
      try {
        xe.processor = be, Oe = Reflect.apply(ap, null, [xe, ...gt]);
      } finally {
        xe.processor = null;
      }
      return Oe;
    }, () => Ol(...gt), "translate", (St) => St[Dl](...gt), (St) => [ip(St)], (St) => tn(St));
  }
  function z(...gt) {
    return se((St) => Reflect.apply(np, null, [St, ...gt]), () => Cl(...gt), "number format", (St) => St[Rl](...gt), lp, (St) => le(St) || tn(St));
  }
  function at(...gt) {
    return se((St) => Reflect.apply(tp, null, [St, ...gt]), () => Sl(...gt), "datetime format", (St) => St[Ml](...gt), lp, (St) => le(St) || tn(St));
  }
  function it(gt) {
    vt = gt, J.pluralRules = vt;
  }
  function Nt(gt, St) {
    const Oe = Ft(gt), xe = J.messageResolver(Oe, St);
    return xe === null ? En(Oe, St) : xe;
  }
  function Zt(gt, St) {
    return se(() => {
      if (!gt)
        return !1;
      const Oe = le(St) ? St : y.value, xe = le(St) ? [Oe] : J.localeFallbacker(J, v.value, Oe);
      for (let Pe = 0; Pe < xe.length; Pe++)
        if (Ii(Nt(xe[Pe], gt)))
          return !0;
      return !1;
    }, () => [gt], "translate exists", (Oe) => Reflect.apply(Oe.te, Oe, [gt, St]), gv, (Oe) => rn(Oe));
  }
  function Gt(gt) {
    let St = null;
    const Oe = J.localeFallbacker(J, v.value, y.value);
    for (let xe = 0; xe < Oe.length; xe++) {
      const Pe = Nt(Oe[xe], gt);
      if (Pe != null) {
        St = Pe;
        break;
      }
    }
    return St;
  }
  function Bt(gt) {
    const St = Gt(gt);
    return St ?? (n ? n.tm(gt) || {} : {});
  }
  function Ft(gt) {
    return En(S.value, gt) || {};
  }
  function L(gt, St) {
    so(gt) || (d && ba(St), S.value[gt] = St, J.messages = S.value);
  }
  function G(gt, St) {
    so(gt) || (S.value[gt] = En(S.value, gt) || {}, d && ba(St), Mi(St, S.value[gt]), J.messages = S.value);
  }
  function nt(gt) {
    return En(C.value, gt) || {};
  }
  function kt(gt, St) {
    so(gt) || (C.value[gt] = St, J.datetimeFormats = C.value, ep(J, gt, St));
  }
  function ae(gt, St) {
    so(gt) || (C.value[gt] = hn(En(C.value, gt) || {}, St), J.datetimeFormats = C.value, ep(J, gt, St));
  }
  function ue(gt) {
    return En(F.value, gt) || {};
  }
  function ce(gt, St) {
    so(gt) || (F.value[gt] = St, J.numberFormats = F.value, rp(J, gt, St));
  }
  function Le(gt, St) {
    so(gt) || (F.value[gt] = hn(En(F.value, gt) || {}, St), J.numberFormats = F.value, rp(J, gt, St));
  }
  up++, Kn(v, () => te(v.value), { deep: !0, flush: "sync" }), n && Ni && (Kn(n.locale, (gt) => {
    m && (y.value = gt, J.locale = gt, ki(J, y.value, v.value));
  }), Kn(n.fallbackLocale, (gt) => {
    m && (v.value = gt, J.fallbackLocale = v.value, ki(J, y.value, v.value));
  }));
  const me = {
    id: up,
    locale: Tt,
    fallbackLocale: ee,
    get inheritLocale() {
      return m;
    },
    set inheritLocale(gt) {
      m = gt, gt && n && (Tt.value = n.locale.value, ee.value = n.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(S.value).sort();
    },
    messages: pt,
    get modifiers() {
      return lt;
    },
    get pluralRules() {
      return vt || {};
    },
    get isGlobal() {
      return s;
    },
    get missingWarn() {
      return k;
    },
    set missingWarn(gt) {
      k = gt, J.missingWarn = k;
    },
    get fallbackWarn() {
      return j;
    },
    set fallbackWarn(gt) {
      j = gt, J.fallbackWarn = j;
    },
    get fallbackRoot() {
      return H;
    },
    set fallbackRoot(gt) {
      H = gt;
    },
    get fallbackFormat() {
      return T;
    },
    set fallbackFormat(gt) {
      T = gt, J.fallbackFormat = T;
    },
    get warnHtmlMessage() {
      return Q;
    },
    set warnHtmlMessage(gt) {
      Q = gt, J.warnHtmlMessage = gt;
    },
    get escapeParameter() {
      return X;
    },
    set escapeParameter(gt) {
      X = gt, J.escapeParameter = gt;
    },
    t: It,
    getLocaleMessage: Ft,
    setLocaleMessage: L,
    mergeLocaleMessage: G,
    getPostTranslationHandler: Mt,
    setPostTranslationHandler: ne,
    getMissingHandler: ke,
    setMissingHandler: Et,
    [fv]: it
  };
  return me.datetimeFormats = ve, me.numberFormats = bt, me.rt = he, me.te = Zt, me.tm = Bt, me.d = Me, me.n = $e, me.getDateTimeFormat = nt, me.setDateTimeFormat = kt, me.mergeDateTimeFormat = ae, me.getNumberFormat = ue, me.setNumberFormat = ce, me.mergeNumberFormat = Le, me[hv] = i, me[Dl] = yt, me[Ml] = at, me[Rl] = z, me;
}
const nu = {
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
function yv({ slots: e }, n) {
  return n.length === 1 && n[0] === "default" ? (e.default ? e.default() : []).reduce((s, d) => [
    ...s,
    // prettier-ignore
    ...d.type === ge ? d.children : [d]
  ], []) : n.reduce((i, s) => {
    const d = e[s];
    return d && (i[s] = d()), i;
  }, Ye());
}
function $f() {
  return ge;
}
const _v = /* @__PURE__ */ da({
  /* eslint-disable */
  name: "i18n-t",
  props: hn({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (e) => pn(e) || !isNaN(e)
    }
  }, nu),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const { slots: i, attrs: s } = n, d = e.i18n || _n({
      useScope: e.scope,
      __useComponent: !0
    });
    return () => {
      const h = () => {
        const v = Object.keys(i).filter((F) => F[0] !== "_"), S = Ye();
        e.locale && (S.locale = e.locale), e.plural !== void 0 && (S.plural = le(e.plural) ? +e.plural : e.plural);
        const C = yv(n, v);
        return d[Dl](e.keypath, C, S);
      }, m = hn(Ye(), s), y = le(e.tag) || Ae(e.tag) ? e.tag : $f();
      return Ae(y) ? Ri(y, m, { default: h }) : Ri(y, m, h());
    };
  }
}), dp = _v;
function vv(e) {
  return tn(e) && !le(e[0]);
}
function If(e, n, i, s) {
  const { slots: d, attrs: h } = n;
  return () => {
    const m = () => {
      const S = { part: !0 };
      let C = Ye();
      e.locale && (S.locale = e.locale), le(e.format) ? S.key = e.format : Ae(e.format) && (le(e.format.key) && (S.key = e.format.key), C = Object.keys(e.format).reduce((j, H) => i.includes(H) ? hn(Ye(), j, { [H]: e.format[H] }) : j, Ye()));
      const F = s(e.value, S, C);
      let k = [S.key];
      return tn(F) ? k = F.map((j, H) => {
        const T = d[j.type], V = T ? T({ [j.type]: j.value, index: H, parts: F }) : [j.value];
        return vv(V) && (V[0].key = `${j.type}-${H}`), V;
      }) : le(F) && (k = [F]), k;
    }, y = hn(Ye(), h), v = le(e.tag) || Ae(e.tag) ? e.tag : $f();
    return Ae(v) ? Ri(v, y, { default: m }) : Ri(v, y, m());
  };
}
const wv = /* @__PURE__ */ da({
  /* eslint-disable */
  name: "i18n-n",
  props: hn({
    value: {
      type: Number,
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, nu),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const i = e.i18n || _n({
      useScope: e.scope,
      __useComponent: !0
    });
    return If(e, n, Rf, (...s) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      i[Rl](...s)
    ));
  }
}), pp = wv;
function kv(e, n) {
  const i = e;
  if (e.mode === "composition")
    return i.__getInstance(n) || e.global;
  {
    const s = i.__getInstance(n);
    return s != null ? s.__composer : e.global.__composer;
  }
}
function xv(e) {
  const n = (m) => {
    const { instance: y, value: v } = m;
    if (!y || !y.$)
      throw ar(Xn.UNEXPECTED_ERROR);
    const S = kv(e, y.$), C = fp(v);
    return [
      Reflect.apply(S.t, S, [...hp(C)]),
      S
    ];
  };
  return {
    created: (m, y) => {
      const [v, S] = n(y);
      Ni && (m.__i18nWatcher = Kn(S.locale, () => {
        y.instance && y.instance.$forceUpdate();
      })), m.__composer = S, m.textContent = v;
    },
    unmounted: (m) => {
      Ni && m.__i18nWatcher && (m.__i18nWatcher(), m.__i18nWatcher = void 0, delete m.__i18nWatcher), m.__composer && (m.__composer = void 0, delete m.__composer);
    },
    beforeUpdate: (m, { value: y }) => {
      if (m.__composer) {
        const v = m.__composer, S = fp(y);
        m.textContent = Reflect.apply(v.t, v, [
          ...hp(S)
        ]);
      }
    },
    getSSRProps: (m) => {
      const [y] = n(m);
      return { textContent: y };
    }
  };
}
function fp(e) {
  if (le(e))
    return { path: e };
  if (en(e)) {
    if (!("path" in e))
      throw ar(Xn.REQUIRED_VALUE, "path");
    return e;
  } else
    throw ar(Xn.INVALID_VALUE);
}
function hp(e) {
  const { path: n, locale: i, args: s, choice: d, plural: h } = e, m = {}, y = s || {};
  return le(i) && (m.locale = i), pn(d) && (m.plural = d), pn(h) && (m.plural = h), [n, y, m];
}
function Ev(e, n, ...i) {
  const s = en(i[0]) ? i[0] : {};
  (rn(s.globalInstall) ? s.globalInstall : !0) && ([dp.name, "I18nT"].forEach((h) => e.component(h, dp)), [pp.name, "I18nN"].forEach((h) => e.component(h, pp)), [bp.name, "I18nD"].forEach((h) => e.component(h, bp))), e.directive("t", xv(n));
}
const Sv = /* @__PURE__ */ Br("global-vue-i18n");
function Cv(e = {}) {
  const n = rn(e.globalInjection) ? e.globalInjection : !0, i = /* @__PURE__ */ new Map(), [s, d] = Ov(e), h = /* @__PURE__ */ Br("");
  function m(C) {
    return i.get(C) || null;
  }
  function y(C, F) {
    i.set(C, F);
  }
  function v(C) {
    i.delete(C);
  }
  const S = {
    // mode
    get mode() {
      return "composition";
    },
    // install plugin
    install(C, ...F) {
      if (C.__VUE_I18N_SYMBOL__ = h, C.provide(C.__VUE_I18N_SYMBOL__, S), en(F[0])) {
        const H = F[0];
        S.__composerExtend = H.__composerExtend, S.__vueI18nExtend = H.__vueI18nExtend;
      }
      let k = null;
      n && (k = Av(C, S.global)), Ev(C, S, ...F);
      const j = C.unmount;
      C.unmount = () => {
        k && k(), S.dispose(), j();
      };
    },
    // global accessor
    get global() {
      return d;
    },
    dispose() {
      s.stop();
    },
    // @internal
    __instances: i,
    // @internal
    __getInstance: m,
    // @internal
    __setInstance: y,
    // @internal
    __deleteInstance: v
  };
  return S;
}
function _n(e = {}) {
  const n = eu();
  if (n == null)
    throw ar(Xn.MUST_BE_CALL_SETUP_TOP);
  if (!n.isCE && n.appContext.app != null && !n.appContext.app.__VUE_I18N_SYMBOL__)
    throw ar(Xn.NOT_INSTALLED);
  const i = Dv(n), s = Rv(i), d = Pf(n), h = Mv(e, d);
  if (h === "global")
    return mv(s, e, d), s;
  if (h === "parent") {
    let v = mp(i, n, e.__useComponent);
    return v == null && (v = s), v;
  }
  if (h === "isolated") {
    if (i.mode !== "composition")
      throw ar(Xn.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const v = i, S = hn({}, e), C = mp(i, n);
    S.__root = C || s;
    const F = Tl(S);
    return v.__composerExtend && (F[$o] = v.__composerExtend(F)), zg() && Ug(() => {
      const j = F[$o];
      j && (j(), delete F[$o]);
    }), F;
  }
  const m = i;
  let y = m.__getInstance(n);
  if (y == null) {
    const v = hn({}, e);
    "__i18n" in d && (v.__i18n = d.__i18n), s && (v.__root = s), y = Tl(v), m.__composerExtend && (y[$o] = m.__composerExtend(y)), Lv(m, n, y), m.__setInstance(n, y);
  }
  return y;
}
function Ov(e, n) {
  const i = Vg(), s = i.run(() => Tl(e));
  if (s == null)
    throw ar(Xn.UNEXPECTED_ERROR);
  return [i, s];
}
function Dv(e) {
  const n = Bg(e.isCE ? Sv : e.appContext.app.__VUE_I18N_SYMBOL__);
  if (!n)
    throw ar(e.isCE ? Xn.NOT_INSTALLED_WITH_PROVIDE : Xn.UNEXPECTED_ERROR);
  return n;
}
function Mv(e, n) {
  return Gl(e) ? "__i18n" in n ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function Rv(e) {
  return e.mode === "composition" ? e.global : e.global.__composer;
}
function mp(e, n, i = !1) {
  let s = null;
  const d = n.root;
  let h = Tv(n, i);
  for (; h != null; ) {
    const m = e;
    if (e.mode === "composition" && (s = m.__getInstance(h)), s != null || d === h)
      break;
    h = h.parent;
  }
  return s;
}
function Tv(e, n = !1) {
  return e == null ? null : n && e.vnode.ctx || e.parent;
}
function Lv(e, n, i) {
  bo(() => {
  }, n), Pl(() => {
    const s = i;
    e.__deleteInstance(n);
    const d = s[$o];
    d && (d(), delete s[$o]);
  }, n);
}
const Nv = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], gp = ["t", "rt", "d", "n", "tm", "te"];
function Av(e, n) {
  const i = /* @__PURE__ */ Object.create(null);
  return Nv.forEach((d) => {
    const h = Object.getOwnPropertyDescriptor(n, d);
    if (!h)
      throw ar(Xn.UNEXPECTED_ERROR);
    const m = Wg(h.value) ? {
      get() {
        return h.value.value;
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      set(y) {
        h.value.value = y;
      }
    } : {
      get() {
        return h.get && h.get();
      }
    };
    Object.defineProperty(i, d, m);
  }), e.config.globalProperties.$i18n = i, gp.forEach((d) => {
    const h = Object.getOwnPropertyDescriptor(n, d);
    if (!h || !h.value)
      throw ar(Xn.UNEXPECTED_ERROR);
    Object.defineProperty(e.config.globalProperties, `$${d}`, h);
  }), () => {
    delete e.config.globalProperties.$i18n, gp.forEach((d) => {
      delete e.config.globalProperties[`$${d}`];
    });
  };
}
const Pv = /* @__PURE__ */ da({
  /* eslint-disable */
  name: "i18n-d",
  props: hn({
    value: {
      type: [Number, Date],
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, nu),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const i = e.i18n || _n({
      useScope: e.scope,
      __useComponent: !0
    });
    return If(e, n, Mf, (...s) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      i[Ml](...s)
    ));
  }
}), bp = Pv;
pv();
V_(S_);
W_(j_);
Y_(L_);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const e = Vi();
  e.__INTLIFY__ = !0, C_(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const $v = { class: "card" }, Iv = { class: "card-title text-capitalize me-auto" }, Fv = {
  key: 0,
  class: ""
}, qv = {
  key: 1,
  class: "pl3 text-capitalize"
}, zv = {
  style: { "table-layout": "fixed" },
  class: "table table-sm table-hover table-borderless",
  id: "opplan-attributes-drvtable"
}, Uv = { key: 0 }, jv = { style: { width: "120px" } }, Bv = {
  id: "thead1",
  class: "text-capitalize"
}, Hv = {
  key: 0,
  class: "text-capitalize"
}, Vv = ["href"], Wv = {
  key: 1,
  class: "text-capitalize"
}, Yv = { key: 1 }, Gv = { class: "text-capitalize" }, Kv = { id: "referencerow" }, Xv = { key: 2 }, Qv = { class: "text-capitalize" }, Jv = { id: "ownerrow" }, Zv = ["href"], tw = { key: 3 }, ew = { class: "text-capitalize" }, nw = { id: "itemrow" }, rw = ["href"], ow = { key: 4 }, aw = { style: { "max-width": "100%", "white-space": "nowrap", overflow: "hidden" } }, iw = { key: 5 }, sw = { class: "text-capitalize" }, lw = { id: "supplierrow" }, uw = ["href"], cw = { key: 6 }, dw = { style: { "max-width": "calc(100% - 120px)", "white-space": "nowrap", overflow: "hidden" } }, pw = { style: { "max-width": "100%", "white-space": "nowrap", overflow: "hidden" } }, fw = { key: 7 }, hw = { class: "text-capitalize" }, mw = { id: "locationrow" }, gw = ["href"], bw = { key: 8 }, yw = { class: "text-capitalize" }, _w = { key: 9 }, vw = { class: "text-capitalize" }, ww = { id: "originrow" }, kw = ["href"], xw = { key: 10 }, Ew = {
  key: 0,
  class: "text-capitalize"
}, Sw = {
  key: 1,
  class: "text-capitalize"
}, Cw = { id: "destinationrow" }, Ow = ["href"], Dw = { key: 11 }, Mw = {
  key: 0,
  class: "text-capitalize"
}, Rw = {
  key: 1,
  class: "text-capitalize"
}, Tw = {
  key: 2,
  class: "text-capitalize"
}, Lw = {
  key: 3,
  class: "text-capitalize"
}, Nw = {
  key: 4,
  class: "text-capitalize"
}, Aw = { key: 5 }, Pw = { key: 6 }, $w = ["value"], Iw = ["readonly"], Fw = ["readonly"], qw = { key: 12 }, zw = { class: "text-capitalize" }, Uw = { key: 13 }, jw = {
  key: 0,
  class: "text-capitalize"
}, Bw = {
  key: 1,
  class: "text-capitalize"
}, Hw = {
  key: 2,
  class: "text-capitalize"
}, Vw = {
  key: 3,
  class: "text-capitalize"
}, Ww = {
  key: 4,
  class: "text-capitalize"
}, Yw = { key: 5 }, Gw = { key: 6 }, Kw = ["value"], Xw = ["readonly"], Qw = ["readonly"], Jw = { class: "text-capitalize" }, Zw = { key: 0 }, t1 = { key: 1 }, e1 = { key: 0 }, n1 = ["readonly"], r1 = ["readonly"], o1 = { class: "text-capitalize" }, a1 = { key: 0 }, i1 = { key: 1 }, s1 = { key: 2 }, l1 = { key: 3 }, u1 = {
  key: 14,
  id: "statusrow"
}, c1 = { class: "text-capitalize" }, d1 = {
  key: 0,
  class: "btn-group",
  role: "group"
}, p1 = ["disabled", "onClick"], f1 = ["disabled"], h1 = {
  key: 1,
  class: "btn-group",
  role: "group"
}, m1 = ["disabled"], g1 = ["disabled"], b1 = ["disabled"], y1 = ["disabled"], _1 = ["disabled"], v1 = ["disabled"], w1 = { key: 15 }, k1 = { class: "text-capitalize" }, x1 = {
  __name: "OperationplanFormCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  emits: ["opplan-form-changed", "widget-toggle"],
  setup(e, { emit: n }) {
    const { t: i } = _n({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = Pn(), d = Di(s), h = zt(() => s.exporting), m = e, y = n, v = zt(() => {
      var ee;
      return ((ee = m.widget[1]) == null ? void 0 : ee.collapsed) ?? !1;
    }), S = () => {
      var ee;
      (ee = m.widget) != null && ee[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: m.widget[0], state: !v.value }
        })
      );
    }, C = (ee) => Object.prototype.hasOwnProperty.call(s.operationplan, ee), F = zt(() => {
      if (window.debug && console.log("filteredColmodel:", s.operationplan.colmodel), !s.operationplan || !s.operationplan.colmodel)
        return [];
      const ee = [
        "delay",
        "criticality",
        "quantity",
        "startdate",
        "enddate",
        "start",
        "end",
        "setupend",
        "color",
        "quantity_completed",
        "operationplan__delay",
        "operationplan__criticality",
        "operationplan__quantity",
        "operationplan__startdate",
        "operationplan__enddate",
        "operationplan__color",
        "operationplan__quantity_completed"
      ];
      return Object.entries(s.operationplan.colmodel || {}).filter(
        ([pt]) => !ee.includes(pt) && Object.prototype.hasOwnProperty.call(s.operationplan, pt) && s.operationplan[pt] != null
      ).sort().reverse();
    }), k = window.editable || !1, j = window.actions || {};
    function H() {
      const ee = document.getElementById("app");
      ee && ee.dispatchEvent(new CustomEvent("triggerERPExport"));
    }
    const T = {
      MO: i("manufacturing order"),
      WO: i("work order"),
      PO: i("purchase order"),
      DO: i("distribution order"),
      STCK: i("stock"),
      DLVR: i("delivery")
    }, V = zt(
      () => s.selectedOperationplans.length !== 1
    ), D = {
      proposed: "fa fa-unlock",
      approved: "fa fa-unlock-alt",
      confirmed: "fa fa-lock",
      completed: "fa fa-check",
      closed: "fa fa-times"
    }, M = ["proposed", "approved", "confirmed", "completed", "closed"], Q = zt(() => s.selectedStatusCounts), X = zt(() => s.selectedOperationplans.length), lt = zt(() => !!s.selectedStatusCounts.proposed), vt = by(async (ee, pt) => {
      if (pt !== "") {
        try {
          await d.setEditFormValues(ee, pt);
        } catch (ve) {
          console.error("Edit form save failed:", ve);
        }
        y("opplan-form-changed");
      }
    }, 300);
    function J(ee, pt) {
      vt(ee, pt);
    }
    async function $t(ee) {
      try {
        await d.setStatus(ee) && y("opplan-form-changed");
      } catch (pt) {
        console.error("Batch status change failed:", pt);
      }
    }
    async function _t(ee, pt) {
      try {
        await d.shiftGroupDates(ee, pt) && y("opplan-form-changed");
      } catch (ve) {
        console.error("Batch date shift failed:", ve);
      }
    }
    const Tt = window.formatDuration, jt = zt(() => window.url_prefix || "");
    function te(ee, pt = null) {
      if (pt == null || pt === "")
        return `${jt.value}${ee}`;
      const ve = encodeURIComponent(pt), bt = ee.endsWith("/") && !ee.includes("?") ? "/" : "";
      return `${jt.value}${ee}${ve}${bt}`;
    }
    return (ee, pt) => {
      var bt, Mt, ne, ke, Et, se, It, he, Me, $e, Te, ie, be, yt, z, at, it, Nt, Zt, Gt, Bt, Ft;
      const ve = ya("tooltip");
      return R(), A("div", $v, [
        g("div", {
          class: "card-header d-flex align-items-center",
          onClick: S,
          "data-bs-toggle": "collapse",
          "data-bs-target": "#widget_operationplanpanel",
          "aria-expanded": "false",
          "aria-controls": "widget_operationplanpanel"
        }, [
          g("h5", Iv, [
            V.value ? (R(), A("span", Fv, U(w(i)("selected")) + " " + U(w(s).selectedOperationplans.length), 1)) : dt("", !0),
            w(s).operationplan.type && !V.value ? (R(), A("span", qv, U(T[w(s).operationplan.type]), 1)) : dt("", !0)
          ]),
          pt[31] || (pt[31] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
        ]),
        ((bt = w(s).operationplan) == null ? void 0 : bt.quantity) !== void 0 ? (R(), A("div", {
          key: 0,
          class: Se(["card-body collapse", { show: !v.value }]),
          id: "widget_operationplanpanel",
          onShow: pt[30] || (pt[30] = (L) => w(s).operationplan.reference || w(s).operationplan.operationplan__reference)
        }, [
          g("table", zv, [
            g("tbody", null, [
              (Mt = w(s).operationplan.operation) != null && Mt.name || w(s).operationplan.name ? (R(), A("tr", Uv, [
                g("th", jv, [
                  g("b", Bv, U(w(i)("name")) + " ", 1)
                ]),
                g("th", null, [
                  C("operation") ? (R(), A("b", Hv, [
                    Ut(U(w(s).operationplan.operation.name) + " ", 1),
                    g("a", {
                      href: te(
                        "/detail/input/operation/",
                        (ne = w(s).operationplan.operation) == null ? void 0 : ne.name
                      ),
                      "data-entity": "input/operation",
                      onClick: pt[0] || (pt[0] = Ee(() => {
                      }, ["stop"]))
                    }, [...pt[32] || (pt[32] = [
                      g("span", { class: "fa fa-caret-right" }, null, -1)
                    ])], 8, Vv)
                  ])) : dt("", !0),
                  C("operation") ? dt("", !0) : (R(), A("b", Wv, U(w(s).operationplan.name), 1))
                ])
              ])) : dt("", !0),
              !V.value && w(s).operationplan.type !== "STCK" ? (R(), A("tr", Yv, [
                g("td", null, [
                  g("b", Gv, U(w(i)("reference")), 1)
                ]),
                g("td", Kv, U(w(s).operationplan.reference), 1)
              ])) : dt("", !0),
              w(s).operationplan.type === "MO" && w(s).operationplan.owner ? (R(), A("tr", Xv, [
                g("td", null, [
                  g("b", Qv, U(w(i)("owner")), 1)
                ]),
                g("td", Jv, [
                  Ut(U(w(s).operationplan.owner) + " ", 1),
                  g("a", {
                    href: te(
                      "/detail/input/manufacturingorder/",
                      w(s).operationplan.reference
                    ),
                    "data-entity": "input/manufacturingorder",
                    onClick: pt[1] || (pt[1] = Ee(() => {
                    }, ["stop"]))
                  }, [...pt[33] || (pt[33] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, Zv)
                ])
              ])) : dt("", !0),
              w(s).operationplan.item !== null && !V.value ? (R(), A("tr", tw, [
                g("td", null, [
                  g("b", ew, U(w(i)("item")), 1)
                ]),
                g("td", nw, [
                  Ut(U(w(s).operationplan.item) + " ", 1),
                  g("a", {
                    href: te(
                      "/detail/input/item/",
                      w(s).operationplan.item
                    ),
                    "data-entity": "input/item",
                    onClick: pt[2] || (pt[2] = Ee(() => {
                    }, ["stop"]))
                  }, [...pt[34] || (pt[34] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, rw)
                ])
              ])) : dt("", !0),
              w(s).operationplan.item__description !== null && !V.value ? (R(), A("tr", ow, [
                pt[35] || (pt[35] = g("td", null, null, -1)),
                g("td", null, [
                  Ce((R(), A("div", aw, [
                    Ut(U(w(s).operationplan.item__description), 1)
                  ])), [
                    [ve, w(s).operationplan.item__description]
                  ])
                ])
              ])) : dt("", !0),
              w(s).operationplan.type === "PO" ? (R(), A("tr", iw, [
                g("td", null, [
                  g("b", sw, U(w(i)("supplier")), 1)
                ]),
                g("td", lw, [
                  Ut(U(w(s).operationplan.supplier) + " ", 1),
                  g("a", {
                    href: te(
                      "/detail/input/supplier/",
                      w(s).operationplan.supplier
                    ),
                    "data-entity": "input/supplier",
                    onClick: pt[3] || (pt[3] = Ee(() => {
                    }, ["stop"]))
                  }, [...pt[36] || (pt[36] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, uw)
                ])
              ])) : dt("", !0),
              w(s).operationplan.supplier__description !== null && !V.value ? (R(), A("tr", cw, [
                pt[37] || (pt[37] = g("td", null, null, -1)),
                g("td", dw, [
                  Ce((R(), A("div", pw, [
                    Ut(U(w(s).operationplan.supplier__description), 1)
                  ])), [
                    [ve, w(s).operationplan.supplier__description]
                  ])
                ])
              ])) : dt("", !0),
              w(s).operationplan.location !== null && !V.value ? (R(), A("tr", fw, [
                g("td", null, [
                  g("b", hw, U(w(i)("location")), 1)
                ]),
                g("td", mw, [
                  Ut(U(w(s).operationplan.location) + " ", 1),
                  g("a", {
                    href: te(
                      "/detail/input/location/",
                      w(s).operationplan.location
                    ),
                    "data-entity": "input/location",
                    onClick: pt[4] || (pt[4] = Ee(() => {
                    }, ["stop"]))
                  }, [...pt[38] || (pt[38] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, gw)
                ])
              ])) : dt("", !0),
              w(s).operationplan.batch ? (R(), A("tr", bw, [
                g("td", null, [
                  g("b", yw, U(w(i)("batch")), 1)
                ]),
                g("td", null, U(w(s).operationplan.batch), 1)
              ])) : dt("", !0),
              w(s).operationplan.type === "DO" ? (R(), A("tr", _w, [
                g("td", null, [
                  g("b", vw, U(w(i)("origin")), 1)
                ]),
                g("td", ww, [
                  Ut(U(w(s).operationplan.origin) + " ", 1),
                  g("a", {
                    href: te(
                      "/detail/input/location/",
                      w(s).operationplan.origin
                    ),
                    "data-entity": "input/location",
                    onClick: pt[5] || (pt[5] = Ee(() => {
                    }, ["stop"]))
                  }, [...pt[39] || (pt[39] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, kw)
                ])
              ])) : dt("", !0),
              w(s).operationplan.type === "DO" ? (R(), A("tr", xw, [
                g("td", null, [
                  w(s).operationplan.type !== "STCK" ? (R(), A("b", Ew, U(w(i)("destination")), 1)) : dt("", !0),
                  w(s).operationplan.type === "STCK" ? (R(), A("b", Sw, U(w(i)("location")), 1)) : dt("", !0)
                ]),
                g("td", Cw, [
                  Ut(U(w(s).operationplan.destination) + " ", 1),
                  g("a", {
                    href: te(
                      "/detail/input/location/",
                      w(s).operationplan.destination
                    ),
                    "data-entity": "input/location",
                    onClick: pt[6] || (pt[6] = Ee(() => {
                    }, ["stop"]))
                  }, [...pt[40] || (pt[40] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, Ow)
                ])
              ])) : dt("", !0),
              w(s).operationplan.type !== "STCK" ? (R(), A("tr", Dw, [
                g("td", null, [
                  (w(s).operationplan.type === "MO" || w(s).operationplan.type === "WO") && !w(s).operationplan.colmodel ? (R(), A("b", Mw, U(w(i)("start date")), 1)) : dt("", !0),
                  w(s).operationplan.type === "PO" && !w(s).operationplan.colmodel ? (R(), A("b", Rw, U(w(i)("ordering date")), 1)) : dt("", !0),
                  w(s).operationplan.type === "DO" && !w(s).operationplan.colmodel ? (R(), A("b", Tw, U(w(i)("shipping date")), 1)) : dt("", !0),
                  (ke = w(s).operationplan.colmodel) != null && ke.operationplan__startdate ? (R(), A("b", Lw, U(w(i)(
                    w(s).operationplan.colmodel.operationplan__startdate.label
                  )), 1)) : dt("", !0),
                  (Et = w(s).operationplan.colmodel) != null && Et.startdate && !((se = w(s).operationplan.colmodel) != null && se.operationplan__startdate) ? (R(), A("b", Nw, U(w(i)(w(s).operationplan.colmodel.startdate.label)), 1)) : dt("", !0),
                  (It = w(s).operationplan.colmodel) != null && It.startdate && !((he = w(s).operationplan.colmodel) != null && he.operationplan__startdate) && ((Me = w(s).operationplan.colmodel) != null && Me.startdate || V.value) ? (R(), A("small", Aw, "  (" + U(w(i)((($e = w(s).operationplan.colmodel) == null ? void 0 : $e.startdate.type) || "min")) + ") ", 1)) : dt("", !0),
                  (Te = w(s).operationplan.colmodel) != null && Te.operationplan__startdate ? (R(), A("small", Pw, "  (" + U(w(i)(
                    (ie = w(s).operationplan.colmodel) == null ? void 0 : ie.operationplan__startdate.type
                  )) + ") ", 1)) : dt("", !0)
                ]),
                g("td", null, [
                  V.value ? (R(), A("input", {
                    key: 0,
                    class: "form-control border-0 bg-transparent",
                    type: "datetime-local",
                    value: w(s).operationplan.startdate || w(s).operationplan.start,
                    readonly: "",
                    onInput: pt[7] || (pt[7] = (L) => _t("startdate", L.target.value))
                  }, null, 40, $w)) : dt("", !0),
                  !V.value && !C("operationplan__startdate") ? Ce((R(), A("input", {
                    key: 1,
                    class: "form-control",
                    type: "datetime-local",
                    "onUpdate:modelValue": pt[8] || (pt[8] = (L) => w(s).operationplan.start = L),
                    onInput: pt[9] || (pt[9] = (L) => J("startdate", L.target.value)),
                    readonly: !w(k)
                  }, null, 40, Iw)), [
                    [er, w(s).operationplan.start]
                  ]) : dt("", !0),
                  !V.value && C("operationplan__startdate") ? Ce((R(), A("input", {
                    key: 2,
                    class: "form-control",
                    type: "datetime-local",
                    "onUpdate:modelValue": pt[10] || (pt[10] = (L) => w(s).operationplan.operationplan__startdate = L),
                    onInput: pt[11] || (pt[11] = (L) => J("startdate", L.target.value)),
                    readonly: !w(k)
                  }, null, 40, Fw)), [
                    [er, w(s).operationplan.operationplan__startdate]
                  ]) : dt("", !0)
                ])
              ])) : dt("", !0),
              w(s).operationplan.setupend && !V.value ? (R(), A("tr", qw, [
                g("td", null, [
                  g("b", zw, U(w(i)("setup end date")), 1)
                ]),
                g("td", null, U(w(qr)(
                  w(s).operationplan.setupend || w(s).operationplan.operationplan__setupend
                )), 1)
              ])) : dt("", !0),
              w(s).operationplan.type !== "STCK" ? (R(), A("tr", Uw, [
                g("td", null, [
                  w(s).operationplan.type === "MO" && !w(s).operationplan.colmodel ? (R(), A("b", jw, U(w(i)("end date")), 1)) : dt("", !0),
                  w(s).operationplan.type === "PO" && !w(s).operationplan.colmodel ? (R(), A("b", Bw, U(w(i)("receipt date")), 1)) : dt("", !0),
                  w(s).operationplan.type === "DO" && !w(s).operationplan.colmodel ? (R(), A("b", Hw, U(w(i)("receipt date")), 1)) : dt("", !0),
                  (be = w(s).operationplan.colmodel) != null && be.enddate && !((yt = w(s).operationplan.colmodel) != null && yt.operationplan__enddate) ? (R(), A("b", Vw, U(w(i)(w(s).operationplan.colmodel.enddate.label)), 1)) : dt("", !0),
                  (z = w(s).operationplan.colmodel) != null && z.operationplan__enddate ? (R(), A("b", Ww, U(w(i)(w(s).operationplan.colmodel.operationplan__enddate.label)), 1)) : dt("", !0),
                  pt[41] || (pt[41] = Ut("  ", -1)),
                  (at = w(s).operationplan.colmodel) != null && at.enddate && !((it = w(s).operationplan.colmodel) != null && it.operationplan__enddate) && ((Nt = w(s).operationplan.colmodel) != null && Nt.enddate || V.value) ? (R(), A("small", Yw, "  (" + U(w(i)(((Zt = w(s).operationplan.colmodel) == null ? void 0 : Zt.enddate.type) || "max")) + ") ", 1)) : dt("", !0),
                  (Gt = w(s).operationplan.colmodel) != null && Gt.operationplan__enddate ? (R(), A("small", Gw, " (" + U(w(i)(
                    (Bt = w(s).operationplan.colmodel) == null ? void 0 : Bt.operationplan__enddate.type
                  )) + ") ", 1)) : dt("", !0)
                ]),
                g("td", null, [
                  V.value ? (R(), A("input", {
                    key: 0,
                    class: "form-control border-0 bg-transparent",
                    type: "datetime-local",
                    value: w(s).operationplan.enddate || w(s).operationplan.end,
                    readonly: "",
                    onInput: pt[12] || (pt[12] = (L) => _t("enddate", L.target.value))
                  }, null, 40, Kw)) : dt("", !0),
                  !V.value && !C("operationplan__enddate") ? Ce((R(), A("input", {
                    key: 1,
                    class: "form-control",
                    type: "datetime-local",
                    "onUpdate:modelValue": pt[13] || (pt[13] = (L) => w(s).operationplan.end = L),
                    onInput: pt[14] || (pt[14] = (L) => J("enddate", L.target.value)),
                    readonly: !w(k)
                  }, null, 40, Xw)), [
                    [er, w(s).operationplan.end]
                  ]) : dt("", !0),
                  !V.value && C("operationplan__enddate") ? Ce((R(), A("input", {
                    key: 2,
                    class: "form-control",
                    type: "datetime-local",
                    "onUpdate:modelValue": pt[15] || (pt[15] = (L) => w(s).operationplan.operationplan__enddate = L),
                    onInput: pt[16] || (pt[16] = (L) => J("enddate", L.target.value)),
                    readonly: !w(k)
                  }, null, 40, Qw)), [
                    [er, w(s).operationplan.operationplan__enddate]
                  ]) : dt("", !0)
                ])
              ])) : dt("", !0),
              g("tr", null, [
                g("td", null, [
                  g("b", Jw, U(w(i)("quantity")), 1),
                  pt[42] || (pt[42] = Ut("  ", -1)),
                  V.value && w(s).operationplan.colmodel && !w(s).operationplan.colmodel.operationplan__quantity ? (R(), A("small", Zw, "(" + U(w(i)(w(s).operationplan.colmodel.quantity.type)) + ") ", 1)) : dt("", !0),
                  V.value && w(s).operationplan.colmodel && w(s).operationplan.colmodel.operationplan__quantity ? (R(), A("small", t1, "(" + U(w(i)(
                    w(s).operationplan.colmodel.operationplan__quantity.type
                  )) + ") ", 1)) : dt("", !0)
                ]),
                g("td", null, [
                  V.value || w(s).operationplan.type == "STCK" ? (R(), A("span", e1, U(w(Je)(
                    w(s).operationplan.operationplan__quantity || w(s).operationplan.quantity || 0
                  )), 1)) : dt("", !0),
                  !V.value && !C("operationplan__quantity") && w(s).operationplan.type !== "STCK" ? Ce((R(), A("input", {
                    key: 1,
                    class: "form-control",
                    type: "number",
                    "onUpdate:modelValue": pt[17] || (pt[17] = (L) => w(s).operationplan.quantity = L),
                    onInput: pt[18] || (pt[18] = (L) => J("quantity", L.target.value)),
                    readonly: !w(k)
                  }, null, 40, n1)), [
                    [er, w(s).operationplan.quantity]
                  ]) : dt("", !0),
                  !V.value && C("operationplan__quantity") && w(s).operationplan.type !== "STCK" ? Ce((R(), A("input", {
                    key: 2,
                    class: "form-control",
                    type: "number",
                    "onUpdate:modelValue": pt[19] || (pt[19] = (L) => w(s).operationplan.operationplan__quantity = L),
                    onInput: pt[20] || (pt[20] = (L) => J("quantity", L.target.value)),
                    readonly: !w(k)
                  }, null, 40, r1)), [
                    [er, w(s).operationplan.operationplan__quantity]
                  ]) : dt("", !0)
                ])
              ]),
              (R(!0), A(ge, null, De(F.value, ([L, G]) => (R(), A("tr", { key: L }, [
                g("td", null, [
                  g("b", o1, U(w(i)(G.label)), 1),
                  pt[43] || (pt[43] = Ut("   ", -1)),
                  g("small", null, "(" + U(w(i)(G.type)) + ")", 1)
                ]),
                ["number", "color", "currency", "currencyWithBlanks"].includes(
                  G.formatter
                ) ? (R(), A("td", a1, U(w(Je)(w(s).operationplan[L])), 1)) : dt("", !0),
                G.formatter === "date" ? (R(), A("td", i1, U(w(qr)(w(s).operationplan[L])), 1)) : dt("", !0),
                G.formatter === "duration" ? (R(), A("td", s1, U(w(Tt)(w(s).operationplan[L])), 1)) : dt("", !0),
                [
                  "date",
                  "number",
                  "color",
                  "currency",
                  "currencyWithBlanks",
                  "duration"
                ].includes(G.formatter) ? dt("", !0) : (R(), A("td", l1, U(w(s).operationplan[L]), 1))
              ]))), 128)),
              w(s).operationplan.type !== "STCK" && w(s).selectedOperationplans.length > 0 ? (R(), A("tr", u1, [
                g("td", null, [
                  g("b", c1, U(w(i)("status")), 1)
                ]),
                g("td", null, [
                  V.value ? (R(), A("div", d1, [
                    (R(), A(ge, null, De(M, (L) => Ce((R(), A("button", {
                      key: L,
                      type: "button",
                      class: Se([
                        "btn btn-sm text-capitalize",
                        Q.value[L] === X.value ? "btn-secondary" : "btn-primary"
                      ]),
                      disabled: w(j).hasOwnProperty("erp_incr_export") || Q.value[L] === X.value,
                      onClick: (G) => $t(L)
                    }, [
                      g("i", {
                        class: Se(D[L])
                      }, null, 2),
                      Ut(" " + U(Q.value[L] || 0), 1)
                    ], 10, p1)), [
                      [ve, w(i)(L)]
                    ])), 64)),
                    w(k) && w(j).hasOwnProperty("erp_incr_export") && lt.value ? (R(), A("button", {
                      key: 0,
                      id: "erp_incr_exportBtn",
                      type: "button",
                      class: "btn btn-primary text-capitalize",
                      disabled: h.value,
                      onClick: pt[21] || (pt[21] = (L) => H())
                    }, [
                      h.value ? (R(), A(ge, { key: 0 }, [
                        pt[44] || (pt[44] = g("span", { class: "spinner-border spinner-border-sm me-1" }, null, -1)),
                        Ut(" " + U(w(i)("Exporting...")), 1)
                      ], 64)) : (R(), A(ge, { key: 1 }, [
                        Ut(U(w(i)("Export")), 1)
                      ], 64))
                    ], 8, f1)) : dt("", !0)
                  ])) : (R(), A("div", h1, [
                    !w(k) && w(s).operationplan.status === w(i)("proposed") || w(k) ? Ce((R(), A("button", {
                      key: 0,
                      id: "proposedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        w(s).operationplan.status === "proposed" ? "active" : "",
                        w(s).isChanged(w(s).operationplan.reference, "status") && w(s).operationplan.status === "proposed" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: pt[22] || (pt[22] = (L) => J("status", "proposed")),
                      disabled: w(j).hasOwnProperty("erp_incr_export") || !w(k)
                    }, [...pt[45] || (pt[45] = [
                      g("i", { class: "fa fa-unlock" }, null, -1)
                    ])], 10, m1)), [
                      [ve, w(i)("proposed")]
                    ]) : dt("", !0),
                    !w(k) && w(s).operationplan.status === w(i)("approved") || w(k) ? Ce((R(), A("button", {
                      key: 1,
                      id: "approvedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        w(s).operationplan.status === "approved" ? "active" : "",
                        w(s).isChanged(w(s).operationplan.reference, "status") && w(s).operationplan.status === "approved" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: pt[23] || (pt[23] = (L) => J("status", "approved")),
                      disabled: w(j).hasOwnProperty("erp_incr_export") || !w(k)
                    }, [...pt[46] || (pt[46] = [
                      g("i", { class: "fa fa-unlock-alt" }, null, -1)
                    ])], 10, g1)), [
                      [ve, w(i)("approved")]
                    ]) : dt("", !0),
                    !w(k) && w(s).operationplan.status === w(i)("confirmed") || w(k) ? Ce((R(), A("button", {
                      key: 2,
                      id: "confirmedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        w(s).operationplan.status === "confirmed" ? "active" : "",
                        w(s).isChanged(w(s).operationplan.reference, "status") && w(s).operationplan.status === "confirmed" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: pt[24] || (pt[24] = (L) => J("status", "confirmed")),
                      disabled: w(j).hasOwnProperty("erp_incr_export") || !w(k)
                    }, [...pt[47] || (pt[47] = [
                      g("i", { class: "fa fa-lock" }, null, -1)
                    ])], 10, b1)), [
                      [ve, w(i)("confirmed")]
                    ]) : dt("", !0),
                    !w(k) && w(s).operationplan.status === w(i)("completed") || w(k) ? Ce((R(), A("button", {
                      key: 3,
                      id: "completedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        w(s).operationplan.status === "completed" ? "active" : "",
                        w(s).isChanged(w(s).operationplan.reference, "status") && w(s).operationplan.status === "completed" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: pt[25] || (pt[25] = (L) => J("status", "completed")),
                      disabled: w(j).hasOwnProperty("erp_incr_export") || !w(k)
                    }, [...pt[48] || (pt[48] = [
                      g("i", { class: "fa fa-check" }, null, -1)
                    ])], 10, y1)), [
                      [ve, w(i)("completed")]
                    ]) : dt("", !0),
                    !w(k) && w(s).operationplan.status === w(i)("closed") || w(k) ? Ce((R(), A("button", {
                      key: 4,
                      id: "closedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        w(s).operationplan.status === "closed" ? "active" : "",
                        w(s).isChanged(w(s).operationplan.reference, "status") && w(s).operationplan.status === "closed" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: pt[26] || (pt[26] = (L) => J("status", "closed")),
                      disabled: w(j).hasOwnProperty("erp_incr_export") || !w(k)
                    }, [...pt[49] || (pt[49] = [
                      g("i", { class: "fa fa-times" }, null, -1)
                    ])], 10, _1)), [
                      [ve, w(i)("closed")]
                    ]) : dt("", !0),
                    w(k) && w(j).hasOwnProperty("erp_incr_export") && (w(s).operationplan.status === "proposed" || w(s).operationplan.operationplan__status === "proposed") ? (R(), A("button", {
                      key: 5,
                      id: "erp_incr_exportBtn",
                      type: "button",
                      class: "btn btn-primary text-capitalize",
                      disabled: h.value || !((Ft = w(s).operationplan) != null && Ft.reference),
                      onClick: pt[27] || (pt[27] = (L) => H())
                    }, [
                      h.value ? (R(), A(ge, { key: 0 }, [
                        pt[50] || (pt[50] = g("span", { class: "spinner-border spinner-border-sm me-1" }, null, -1)),
                        Ut(" " + U(w(i)("Exporting...")), 1)
                      ], 64)) : (R(), A(ge, { key: 1 }, [
                        Ut(U(w(i)("Export")), 1)
                      ], 64))
                    ], 8, v1)) : dt("", !0)
                  ]))
                ])
              ])) : dt("", !0),
              C("remark") && w(s).operationplan.type !== "STCK" ? (R(), A("tr", w1, [
                g("td", null, [
                  g("b", k1, U(w(i)("remark")), 1)
                ]),
                g("td", null, [
                  Ce(g("input", {
                    class: "form-control",
                    "onUpdate:modelValue": pt[28] || (pt[28] = (L) => w(s).operationplan.remark = L),
                    onInput: pt[29] || (pt[29] = (L) => J("remark", L.target.value))
                  }, null, 544), [
                    [er, w(s).operationplan.remark]
                  ])
                ])
              ])) : dt("", !0)
            ])
          ])
        ], 34)) : dt("", !0)
      ]);
    };
  }
};
function E1(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var ll = { exports: {} }, yp;
function S1() {
  return yp || (yp = 1, (function(e) {
    (function() {
      var n = {
        version: "3.5.17"
      }, i = [].slice, s = function(t) {
        return i.call(t);
      }, d = this.document;
      function h(t) {
        return t && (t.ownerDocument || t.document || t).documentElement;
      }
      function m(t) {
        return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
      }
      if (d)
        try {
          s(d.documentElement.childNodes)[0].nodeType;
        } catch {
          s = function(r) {
            for (var o = r.length, a = new Array(o); o--; ) a[o] = r[o];
            return a;
          };
        }
      if (Date.now || (Date.now = function() {
        return +/* @__PURE__ */ new Date();
      }), d)
        try {
          d.createElement("DIV").style.setProperty("opacity", 0, "");
        } catch {
          var y = this.Element.prototype, v = y.setAttribute, S = y.setAttributeNS, C = this.CSSStyleDeclaration.prototype, F = C.setProperty;
          y.setAttribute = function(r, o) {
            v.call(this, r, o + "");
          }, y.setAttributeNS = function(r, o, a) {
            S.call(this, r, o, a + "");
          }, C.setProperty = function(r, o, a) {
            F.call(this, r, o + "", a);
          };
        }
      n.ascending = k;
      function k(t, r) {
        return t < r ? -1 : t > r ? 1 : t >= r ? 0 : NaN;
      }
      n.descending = function(t, r) {
        return r < t ? -1 : r > t ? 1 : r >= t ? 0 : NaN;
      }, n.min = function(t, r) {
        var o = -1, a = t.length, l, u;
        if (arguments.length === 1) {
          for (; ++o < a; ) if ((u = t[o]) != null && u >= u) {
            l = u;
            break;
          }
          for (; ++o < a; ) (u = t[o]) != null && l > u && (l = u);
        } else {
          for (; ++o < a; ) if ((u = r.call(t, t[o], o)) != null && u >= u) {
            l = u;
            break;
          }
          for (; ++o < a; ) (u = r.call(t, t[o], o)) != null && l > u && (l = u);
        }
        return l;
      }, n.max = function(t, r) {
        var o = -1, a = t.length, l, u;
        if (arguments.length === 1) {
          for (; ++o < a; ) if ((u = t[o]) != null && u >= u) {
            l = u;
            break;
          }
          for (; ++o < a; ) (u = t[o]) != null && u > l && (l = u);
        } else {
          for (; ++o < a; ) if ((u = r.call(t, t[o], o)) != null && u >= u) {
            l = u;
            break;
          }
          for (; ++o < a; ) (u = r.call(t, t[o], o)) != null && u > l && (l = u);
        }
        return l;
      }, n.extent = function(t, r) {
        var o = -1, a = t.length, l, u, p;
        if (arguments.length === 1) {
          for (; ++o < a; ) if ((u = t[o]) != null && u >= u) {
            l = p = u;
            break;
          }
          for (; ++o < a; ) (u = t[o]) != null && (l > u && (l = u), p < u && (p = u));
        } else {
          for (; ++o < a; ) if ((u = r.call(t, t[o], o)) != null && u >= u) {
            l = p = u;
            break;
          }
          for (; ++o < a; ) (u = r.call(t, t[o], o)) != null && (l > u && (l = u), p < u && (p = u));
        }
        return [l, p];
      };
      function j(t) {
        return t === null ? NaN : +t;
      }
      function H(t) {
        return !isNaN(t);
      }
      n.sum = function(t, r) {
        var o = 0, a = t.length, l, u = -1;
        if (arguments.length === 1)
          for (; ++u < a; ) H(l = +t[u]) && (o += l);
        else
          for (; ++u < a; ) H(l = +r.call(t, t[u], u)) && (o += l);
        return o;
      }, n.mean = function(t, r) {
        var o = 0, a = t.length, l, u = -1, p = a;
        if (arguments.length === 1)
          for (; ++u < a; ) H(l = j(t[u])) ? o += l : --p;
        else
          for (; ++u < a; ) H(l = j(r.call(t, t[u], u))) ? o += l : --p;
        if (p) return o / p;
      }, n.quantile = function(t, r) {
        var o = (t.length - 1) * r + 1, a = Math.floor(o), l = +t[a - 1], u = o - a;
        return u ? l + u * (t[a] - l) : l;
      }, n.median = function(t, r) {
        var o = [], a = t.length, l, u = -1;
        if (arguments.length === 1)
          for (; ++u < a; ) H(l = j(t[u])) && o.push(l);
        else
          for (; ++u < a; ) H(l = j(r.call(t, t[u], u))) && o.push(l);
        if (o.length) return n.quantile(o.sort(k), 0.5);
      }, n.variance = function(t, r) {
        var o = t.length, a = 0, l, u, p = 0, c = -1, f = 0;
        if (arguments.length === 1)
          for (; ++c < o; )
            H(l = j(t[c])) && (u = l - a, a += u / ++f, p += u * (l - a));
        else
          for (; ++c < o; )
            H(l = j(r.call(t, t[c], c))) && (u = l - a, a += u / ++f, p += u * (l - a));
        if (f > 1) return p / (f - 1);
      }, n.deviation = function() {
        var t = n.variance.apply(this, arguments);
        return t && Math.sqrt(t);
      };
      function T(t) {
        return {
          left: function(r, o, a, l) {
            for (arguments.length < 3 && (a = 0), arguments.length < 4 && (l = r.length); a < l; ) {
              var u = a + l >>> 1;
              t(r[u], o) < 0 ? a = u + 1 : l = u;
            }
            return a;
          },
          right: function(r, o, a, l) {
            for (arguments.length < 3 && (a = 0), arguments.length < 4 && (l = r.length); a < l; ) {
              var u = a + l >>> 1;
              t(r[u], o) > 0 ? l = u : a = u + 1;
            }
            return a;
          }
        };
      }
      var V = T(k);
      n.bisectLeft = V.left, n.bisect = n.bisectRight = V.right, n.bisector = function(t) {
        return T(t.length === 1 ? function(r, o) {
          return k(t(r), o);
        } : t);
      }, n.shuffle = function(t, r, o) {
        (a = arguments.length) < 3 && (o = t.length, a < 2 && (r = 0));
        for (var a = o - r, l, u; a; )
          u = Math.random() * a-- | 0, l = t[a + r], t[a + r] = t[u + r], t[u + r] = l;
        return t;
      }, n.permute = function(t, r) {
        for (var o = r.length, a = new Array(o); o--; ) a[o] = t[r[o]];
        return a;
      }, n.pairs = function(t) {
        for (var r = 0, o = t.length - 1, a = t[0], l = new Array(o < 0 ? 0 : o); r < o; ) l[r] = [a, a = t[++r]];
        return l;
      }, n.transpose = function(t) {
        if (!(u = t.length)) return [];
        for (var r = -1, o = n.min(t, D), a = new Array(o); ++r < o; )
          for (var l = -1, u, p = a[r] = new Array(u); ++l < u; )
            p[l] = t[l][r];
        return a;
      };
      function D(t) {
        return t.length;
      }
      n.zip = function() {
        return n.transpose(arguments);
      }, n.keys = function(t) {
        var r = [];
        for (var o in t) r.push(o);
        return r;
      }, n.values = function(t) {
        var r = [];
        for (var o in t) r.push(t[o]);
        return r;
      }, n.entries = function(t) {
        var r = [];
        for (var o in t) r.push({
          key: o,
          value: t[o]
        });
        return r;
      }, n.merge = function(t) {
        for (var r = t.length, o, a = -1, l = 0, u, p; ++a < r; ) l += t[a].length;
        for (u = new Array(l); --r >= 0; )
          for (p = t[r], o = p.length; --o >= 0; )
            u[--l] = p[o];
        return u;
      };
      var M = Math.abs;
      n.range = function(t, r, o) {
        if (arguments.length < 3 && (o = 1, arguments.length < 2 && (r = t, t = 0)), (r - t) / o === 1 / 0) throw new Error("infinite range");
        var a = [], l = Q(M(o)), u = -1, p;
        if (t *= l, r *= l, o *= l, o < 0) for (; (p = t + o * ++u) > r; ) a.push(p / l);
        else for (; (p = t + o * ++u) < r; ) a.push(p / l);
        return a;
      };
      function Q(t) {
        for (var r = 1; t * r % 1; ) r *= 10;
        return r;
      }
      function X(t, r) {
        for (var o in r)
          Object.defineProperty(t.prototype, o, {
            value: r[o],
            enumerable: !1
          });
      }
      n.map = function(t, r) {
        var o = new lt();
        if (t instanceof lt)
          t.forEach(function(c, f) {
            o.set(c, f);
          });
        else if (Array.isArray(t)) {
          var a = -1, l = t.length, u;
          if (arguments.length === 1) for (; ++a < l; ) o.set(a, t[a]);
          else for (; ++a < l; ) o.set(r.call(t, u = t[a], a), u);
        } else
          for (var p in t) o.set(p, t[p]);
        return o;
      };
      function lt() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var vt = "__proto__", J = "\0";
      X(lt, {
        has: Tt,
        get: function(t) {
          return this._[$t(t)];
        },
        set: function(t, r) {
          return this._[$t(t)] = r;
        },
        remove: jt,
        keys: te,
        values: function() {
          var t = [];
          for (var r in this._) t.push(this._[r]);
          return t;
        },
        entries: function() {
          var t = [];
          for (var r in this._) t.push({
            key: _t(r),
            value: this._[r]
          });
          return t;
        },
        size: ee,
        empty: pt,
        forEach: function(t) {
          for (var r in this._) t.call(this, _t(r), this._[r]);
        }
      });
      function $t(t) {
        return (t += "") === vt || t[0] === J ? J + t : t;
      }
      function _t(t) {
        return (t += "")[0] === J ? t.slice(1) : t;
      }
      function Tt(t) {
        return $t(t) in this._;
      }
      function jt(t) {
        return (t = $t(t)) in this._ && delete this._[t];
      }
      function te() {
        var t = [];
        for (var r in this._) t.push(_t(r));
        return t;
      }
      function ee() {
        var t = 0;
        for (var r in this._) ++t;
        return t;
      }
      function pt() {
        for (var t in this._) return !1;
        return !0;
      }
      n.nest = function() {
        var t = {}, r = [], o = [], a, l;
        function u(c, f, b) {
          if (b >= r.length) return l ? l.call(t, f) : a ? f.sort(a) : f;
          for (var _ = -1, x = f.length, E = r[b++], P, W, O, N = new lt(), I; ++_ < x; )
            (I = N.get(P = E(W = f[_]))) ? I.push(W) : N.set(P, [W]);
          return c ? (W = c(), O = function(Y, q) {
            W.set(Y, u(c, q, b));
          }) : (W = {}, O = function(Y, q) {
            W[Y] = u(c, q, b);
          }), N.forEach(O), W;
        }
        function p(c, f) {
          if (f >= r.length) return c;
          var b = [], _ = o[f++];
          return c.forEach(function(x, E) {
            b.push({
              key: x,
              values: p(E, f)
            });
          }), _ ? b.sort(function(x, E) {
            return _(x.key, E.key);
          }) : b;
        }
        return t.map = function(c, f) {
          return u(f, c, 0);
        }, t.entries = function(c) {
          return p(u(n.map, c, 0), 0);
        }, t.key = function(c) {
          return r.push(c), t;
        }, t.sortKeys = function(c) {
          return o[r.length - 1] = c, t;
        }, t.sortValues = function(c) {
          return a = c, t;
        }, t.rollup = function(c) {
          return l = c, t;
        }, t;
      }, n.set = function(t) {
        var r = new ve();
        if (t) for (var o = 0, a = t.length; o < a; ++o) r.add(t[o]);
        return r;
      };
      function ve() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      X(ve, {
        has: Tt,
        add: function(t) {
          return this._[$t(t += "")] = !0, t;
        },
        remove: jt,
        values: te,
        size: ee,
        empty: pt,
        forEach: function(t) {
          for (var r in this._) t.call(this, _t(r));
        }
      }), n.behavior = {};
      function bt(t) {
        return t;
      }
      n.rebind = function(t, r) {
        for (var o = 1, a = arguments.length, l; ++o < a; ) t[l = arguments[o]] = Mt(t, r, r[l]);
        return t;
      };
      function Mt(t, r, o) {
        return function() {
          var a = o.apply(r, arguments);
          return a === r ? t : a;
        };
      }
      function ne(t, r) {
        if (r in t) return r;
        r = r.charAt(0).toUpperCase() + r.slice(1);
        for (var o = 0, a = ke.length; o < a; ++o) {
          var l = ke[o] + r;
          if (l in t) return l;
        }
      }
      var ke = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function Et() {
      }
      n.dispatch = function() {
        for (var t = new se(), r = -1, o = arguments.length; ++r < o; ) t[arguments[r]] = It(t);
        return t;
      };
      function se() {
      }
      se.prototype.on = function(t, r) {
        var o = t.indexOf("."), a = "";
        if (o >= 0 && (a = t.slice(o + 1), t = t.slice(0, o)), t) return arguments.length < 2 ? this[t].on(a) : this[t].on(a, r);
        if (arguments.length === 2) {
          if (r == null) for (t in this)
            this.hasOwnProperty(t) && this[t].on(a, null);
          return this;
        }
      };
      function It(t) {
        var r = [], o = new lt();
        function a() {
          for (var l = r, u = -1, p = l.length, c; ++u < p; ) (c = l[u].on) && c.apply(this, arguments);
          return t;
        }
        return a.on = function(l, u) {
          var p = o.get(l), c;
          return arguments.length < 2 ? p && p.on : (p && (p.on = null, r = r.slice(0, c = r.indexOf(p)).concat(r.slice(c + 1)), o.remove(l)), u && r.push(o.set(l, {
            on: u
          })), t);
        }, a;
      }
      n.event = null;
      function he() {
        n.event.preventDefault();
      }
      function Me() {
        for (var t = n.event, r; r = t.sourceEvent; ) t = r;
        return t;
      }
      function $e(t) {
        for (var r = new se(), o = 0, a = arguments.length; ++o < a; ) r[arguments[o]] = It(r);
        return r.of = function(l, u) {
          return function(p) {
            try {
              var c = p.sourceEvent = n.event;
              p.target = t, n.event = p, r[p.type].apply(l, u);
            } finally {
              n.event = c;
            }
          };
        }, r;
      }
      n.requote = function(t) {
        return t.replace(Te, "\\$&");
      };
      var Te = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, ie = {}.__proto__ ? function(t, r) {
        t.__proto__ = r;
      } : function(t, r) {
        for (var o in r) t[o] = r[o];
      };
      function be(t) {
        return ie(t, it), t;
      }
      var yt = function(t, r) {
        return r.querySelector(t);
      }, z = function(t, r) {
        return r.querySelectorAll(t);
      }, at = function(t, r) {
        var o = t.matches || t[ne(t, "matchesSelector")];
        return at = function(a, l) {
          return o.call(a, l);
        }, at(t, r);
      };
      typeof Sizzle == "function" && (yt = function(t, r) {
        return Sizzle(t, r)[0] || null;
      }, z = Sizzle, at = Sizzle.matchesSelector), n.selection = function() {
        return n.select(d.documentElement);
      };
      var it = n.selection.prototype = [];
      it.select = function(t) {
        var r = [], o, a, l, u;
        t = Nt(t);
        for (var p = -1, c = this.length; ++p < c; ) {
          r.push(o = []), o.parentNode = (l = this[p]).parentNode;
          for (var f = -1, b = l.length; ++f < b; )
            (u = l[f]) ? (o.push(a = t.call(u, u.__data__, f, p)), a && "__data__" in u && (a.__data__ = u.__data__)) : o.push(null);
        }
        return be(r);
      };
      function Nt(t) {
        return typeof t == "function" ? t : function() {
          return yt(t, this);
        };
      }
      it.selectAll = function(t) {
        var r = [], o, a;
        t = Zt(t);
        for (var l = -1, u = this.length; ++l < u; )
          for (var p = this[l], c = -1, f = p.length; ++c < f; )
            (a = p[c]) && (r.push(o = s(t.call(a, a.__data__, c, l))), o.parentNode = a);
        return be(r);
      };
      function Zt(t) {
        return typeof t == "function" ? t : function() {
          return z(t, this);
        };
      }
      var Gt = "http://www.w3.org/1999/xhtml", Bt = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: Gt,
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
      n.ns = {
        prefix: Bt,
        qualify: function(t) {
          var r = t.indexOf(":"), o = t;
          return r >= 0 && (o = t.slice(0, r)) !== "xmlns" && (t = t.slice(r + 1)), Bt.hasOwnProperty(o) ? {
            space: Bt[o],
            local: t
          } : t;
        }
      }, it.attr = function(t, r) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var o = this.node();
            return t = n.ns.qualify(t), t.local ? o.getAttributeNS(t.space, t.local) : o.getAttribute(t);
          }
          for (r in t) this.each(Ft(r, t[r]));
          return this;
        }
        return this.each(Ft(t, r));
      };
      function Ft(t, r) {
        t = n.ns.qualify(t);
        function o() {
          this.removeAttribute(t);
        }
        function a() {
          this.removeAttributeNS(t.space, t.local);
        }
        function l() {
          this.setAttribute(t, r);
        }
        function u() {
          this.setAttributeNS(t.space, t.local, r);
        }
        function p() {
          var f = r.apply(this, arguments);
          f == null ? this.removeAttribute(t) : this.setAttribute(t, f);
        }
        function c() {
          var f = r.apply(this, arguments);
          f == null ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, f);
        }
        return r == null ? t.local ? a : o : typeof r == "function" ? t.local ? c : p : t.local ? u : l;
      }
      function L(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      it.classed = function(t, r) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var o = this.node(), a = (t = nt(t)).length, l = -1;
            if (r = o.classList) {
              for (; ++l < a; ) if (!r.contains(t[l])) return !1;
            } else
              for (r = o.getAttribute("class"); ++l < a; ) if (!G(t[l]).test(r)) return !1;
            return !0;
          }
          for (r in t) this.each(kt(r, t[r]));
          return this;
        }
        return this.each(kt(t, r));
      };
      function G(t) {
        return new RegExp("(?:^|\\s+)" + n.requote(t) + "(?:\\s+|$)", "g");
      }
      function nt(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function kt(t, r) {
        t = nt(t).map(ae);
        var o = t.length;
        function a() {
          for (var u = -1; ++u < o; ) t[u](this, r);
        }
        function l() {
          for (var u = -1, p = r.apply(this, arguments); ++u < o; ) t[u](this, p);
        }
        return typeof r == "function" ? l : a;
      }
      function ae(t) {
        var r = G(t);
        return function(o, a) {
          if (l = o.classList) return a ? l.add(t) : l.remove(t);
          var l = o.getAttribute("class") || "";
          a ? (r.lastIndex = 0, r.test(l) || o.setAttribute("class", L(l + " " + t))) : o.setAttribute("class", L(l.replace(r, " ")));
        };
      }
      it.style = function(t, r, o) {
        var a = arguments.length;
        if (a < 3) {
          if (typeof t != "string") {
            a < 2 && (r = "");
            for (o in t) this.each(ue(o, t[o], r));
            return this;
          }
          if (a < 2) {
            var l = this.node();
            return m(l).getComputedStyle(l, null).getPropertyValue(t);
          }
          o = "";
        }
        return this.each(ue(t, r, o));
      };
      function ue(t, r, o) {
        function a() {
          this.style.removeProperty(t);
        }
        function l() {
          this.style.setProperty(t, r, o);
        }
        function u() {
          var p = r.apply(this, arguments);
          p == null ? this.style.removeProperty(t) : this.style.setProperty(t, p, o);
        }
        return r == null ? a : typeof r == "function" ? u : l;
      }
      it.property = function(t, r) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (r in t) this.each(ce(r, t[r]));
          return this;
        }
        return this.each(ce(t, r));
      };
      function ce(t, r) {
        function o() {
          delete this[t];
        }
        function a() {
          this[t] = r;
        }
        function l() {
          var u = r.apply(this, arguments);
          u == null ? delete this[t] : this[t] = u;
        }
        return r == null ? o : typeof r == "function" ? l : a;
      }
      it.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var r = t.apply(this, arguments);
          this.textContent = r ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, it.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var r = t.apply(this, arguments);
          this.innerHTML = r ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, it.append = function(t) {
        return t = Le(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function Le(t) {
        function r() {
          var a = this.ownerDocument, l = this.namespaceURI;
          return l === Gt && a.documentElement.namespaceURI === Gt ? a.createElement(t) : a.createElementNS(l, t);
        }
        function o() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = n.ns.qualify(t)).local ? o : r;
      }
      it.insert = function(t, r) {
        return t = Le(t), r = Nt(r), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), r.apply(this, arguments) || null);
        });
      }, it.remove = function() {
        return this.each(me);
      };
      function me() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      it.data = function(t, r) {
        var o = -1, a = this.length, l, u;
        if (!arguments.length) {
          for (t = new Array(a = (l = this[0]).length); ++o < a; )
            (u = l[o]) && (t[o] = u.__data__);
          return t;
        }
        function p(_, x) {
          var E, P = _.length, W = x.length, O = Math.min(P, W), N = new Array(W), I = new Array(W), Y = new Array(P), q, B;
          if (r) {
            var ct = new lt(), ut = new Array(P), st;
            for (E = -1; ++E < P; )
              (q = _[E]) && (ct.has(st = r.call(q, q.__data__, E)) ? Y[E] = q : ct.set(st, q), ut[E] = st);
            for (E = -1; ++E < W; )
              (q = ct.get(st = r.call(x, B = x[E], E))) ? q !== !0 && (N[E] = q, q.__data__ = B) : I[E] = gt(B), ct.set(st, !0);
            for (E = -1; ++E < P; )
              E in ut && ct.get(ut[E]) !== !0 && (Y[E] = _[E]);
          } else {
            for (E = -1; ++E < O; )
              q = _[E], B = x[E], q ? (q.__data__ = B, N[E] = q) : I[E] = gt(B);
            for (; E < W; ++E)
              I[E] = gt(x[E]);
            for (; E < P; ++E)
              Y[E] = _[E];
          }
          I.update = N, I.parentNode = N.parentNode = Y.parentNode = _.parentNode, c.push(I), f.push(N), b.push(Y);
        }
        var c = Pe([]), f = be([]), b = be([]);
        if (typeof t == "function")
          for (; ++o < a; )
            p(l = this[o], t.call(l, l.parentNode.__data__, o));
        else
          for (; ++o < a; )
            p(l = this[o], t);
        return f.enter = function() {
          return c;
        }, f.exit = function() {
          return b;
        }, f;
      };
      function gt(t) {
        return {
          __data__: t
        };
      }
      it.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, it.filter = function(t) {
        var r = [], o, a, l;
        typeof t != "function" && (t = St(t));
        for (var u = 0, p = this.length; u < p; u++) {
          r.push(o = []), o.parentNode = (a = this[u]).parentNode;
          for (var c = 0, f = a.length; c < f; c++)
            (l = a[c]) && t.call(l, l.__data__, c, u) && o.push(l);
        }
        return be(r);
      };
      function St(t) {
        return function() {
          return at(this, t);
        };
      }
      it.order = function() {
        for (var t = -1, r = this.length; ++t < r; )
          for (var o = this[t], a = o.length - 1, l = o[a], u; --a >= 0; )
            (u = o[a]) && (l && l !== u.nextSibling && l.parentNode.insertBefore(u, l), l = u);
        return this;
      }, it.sort = function(t) {
        t = Oe.apply(this, arguments);
        for (var r = -1, o = this.length; ++r < o; ) this[r].sort(t);
        return this.order();
      };
      function Oe(t) {
        return arguments.length || (t = k), function(r, o) {
          return r && o ? t(r.__data__, o.__data__) : !r - !o;
        };
      }
      it.each = function(t) {
        return xe(this, function(r, o, a) {
          t.call(r, r.__data__, o, a);
        });
      };
      function xe(t, r) {
        for (var o = 0, a = t.length; o < a; o++)
          for (var l = t[o], u = 0, p = l.length, c; u < p; u++)
            (c = l[u]) && r(c, u, o);
        return t;
      }
      it.call = function(t) {
        var r = s(arguments);
        return t.apply(r[0] = this, r), this;
      }, it.empty = function() {
        return !this.node();
      }, it.node = function() {
        for (var t = 0, r = this.length; t < r; t++)
          for (var o = this[t], a = 0, l = o.length; a < l; a++) {
            var u = o[a];
            if (u) return u;
          }
        return null;
      }, it.size = function() {
        var t = 0;
        return xe(this, function() {
          ++t;
        }), t;
      };
      function Pe(t) {
        return ie(t, Ie), t;
      }
      var Ie = [];
      n.selection.enter = Pe, n.selection.enter.prototype = Ie, Ie.append = it.append, Ie.empty = it.empty, Ie.node = it.node, Ie.call = it.call, Ie.size = it.size, Ie.select = function(t) {
        for (var r = [], o, a, l, u, p, c = -1, f = this.length; ++c < f; ) {
          l = (u = this[c]).update, r.push(o = []), o.parentNode = u.parentNode;
          for (var b = -1, _ = u.length; ++b < _; )
            (p = u[b]) ? (o.push(l[b] = a = t.call(u.parentNode, p.__data__, b, c)), a.__data__ = p.__data__) : o.push(null);
        }
        return be(r);
      }, Ie.insert = function(t, r) {
        return arguments.length < 2 && (r = on(this)), it.insert.call(this, t, r);
      };
      function on(t) {
        var r, o;
        return function(a, l, u) {
          var p = t[u].update, c = p.length, f;
          for (u != o && (o = u, r = 0), l >= r && (r = l + 1); !(f = p[r]) && ++r < c; ) ;
          return f;
        };
      }
      n.select = function(t) {
        var r;
        return typeof t == "string" ? (r = [yt(t, d)], r.parentNode = d.documentElement) : (r = [t], r.parentNode = h(t)), be([r]);
      }, n.selectAll = function(t) {
        var r;
        return typeof t == "string" ? (r = s(z(t, d)), r.parentNode = d.documentElement) : (r = s(t), r.parentNode = null), be([r]);
      }, it.on = function(t, r, o) {
        var a = arguments.length;
        if (a < 3) {
          if (typeof t != "string") {
            a < 2 && (r = !1);
            for (o in t) this.each(Qn(o, t[o], r));
            return this;
          }
          if (a < 2) return (a = this.node()["__on" + t]) && a._;
          o = !1;
        }
        return this.each(Qn(t, r, o));
      };
      function Qn(t, r, o) {
        var a = "__on" + t, l = t.indexOf("."), u = sr;
        l > 0 && (t = t.slice(0, l));
        var p = Vn.get(t);
        p && (t = p, u = vn);
        function c() {
          var _ = this[a];
          _ && (this.removeEventListener(t, _, _.$), delete this[a]);
        }
        function f() {
          var _ = u(r, s(arguments));
          c.call(this), this.addEventListener(t, this[a] = _, _.$ = o), _._ = r;
        }
        function b() {
          var _ = new RegExp("^__on([^.]+)" + n.requote(t) + "$"), x;
          for (var E in this)
            if (x = E.match(_)) {
              var P = this[E];
              this.removeEventListener(x[1], P, P.$), delete this[E];
            }
        }
        return l ? r ? f : c : r ? Et : b;
      }
      var Vn = n.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      d && Vn.forEach(function(t) {
        "on" + t in d && Vn.remove(t);
      });
      function sr(t, r) {
        return function(o) {
          var a = n.event;
          n.event = o, r[0] = this.__data__;
          try {
            t.apply(this, r);
          } finally {
            n.event = a;
          }
        };
      }
      function vn(t, r) {
        var o = sr(t, r);
        return function(a) {
          var l = this, u = a.relatedTarget;
          (!u || u !== l && !(u.compareDocumentPosition(l) & 8)) && o.call(l, a);
        };
      }
      var Yt, Lt = 0;
      function oe(t) {
        var r = ".dragsuppress-" + ++Lt, o = "click" + r, a = n.select(m(t)).on("touchmove" + r, he).on("dragstart" + r, he).on("selectstart" + r, he);
        if (Yt == null && (Yt = "onselectstart" in t ? !1 : ne(t.style, "userSelect")), Yt) {
          var l = h(t).style, u = l[Yt];
          l[Yt] = "none";
        }
        return function(p) {
          if (a.on(r, null), Yt && (l[Yt] = u), p) {
            var c = function() {
              a.on(o, null);
            };
            a.on(o, function() {
              he(), c();
            }, !0), setTimeout(c, 0);
          }
        };
      }
      n.mouse = function(t) {
        return fn(t, Me());
      };
      var Xe = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function fn(t, r) {
        r.changedTouches && (r = r.changedTouches[0]);
        var o = t.ownerSVGElement || t;
        if (o.createSVGPoint) {
          var a = o.createSVGPoint();
          if (Xe < 0) {
            var l = m(t);
            if (l.scrollX || l.scrollY) {
              o = n.select("body").append("svg").style({
                position: "absolute",
                top: 0,
                left: 0,
                margin: 0,
                padding: 0,
                border: "none"
              }, "important");
              var u = o[0][0].getScreenCTM();
              Xe = !(u.f || u.e), o.remove();
            }
          }
          return Xe ? (a.x = r.pageX, a.y = r.pageY) : (a.x = r.clientX, a.y = r.clientY), a = a.matrixTransform(t.getScreenCTM().inverse()), [a.x, a.y];
        }
        var p = t.getBoundingClientRect();
        return [r.clientX - p.left - t.clientLeft, r.clientY - p.top - t.clientTop];
      }
      n.touch = function(t, r, o) {
        if (arguments.length < 3 && (o = r, r = Me().changedTouches), r) {
          for (var a = 0, l = r.length, u; a < l; ++a)
            if ((u = r[a]).identifier === o)
              return fn(t, u);
        }
      }, n.behavior.drag = function() {
        var t = $e(l, "drag", "dragstart", "dragend"), r = null, o = u(Et, n.mouse, m, "mousemove", "mouseup"), a = u(Ge, n.touch, bt, "touchmove", "touchend");
        function l() {
          this.on("mousedown.drag", o).on("touchstart.drag", a);
        }
        function u(p, c, f, b, _) {
          return function() {
            var x = this, E = n.event.target.correspondingElement || n.event.target, P = x.parentNode, W = t.of(x, arguments), O = 0, N = p(), I = ".drag" + (N == null ? "" : "-" + N), Y, q = n.select(f(E)).on(b + I, ut).on(_ + I, st), B = oe(E), ct = c(P, N);
            r ? (Y = r.apply(x, arguments), Y = [Y.x - ct[0], Y.y - ct[1]]) : Y = [0, 0], W({
              type: "dragstart"
            });
            function ut() {
              var rt = c(P, N), wt, Ct;
              rt && (wt = rt[0] - ct[0], Ct = rt[1] - ct[1], O |= wt | Ct, ct = rt, W({
                type: "drag",
                x: rt[0] + Y[0],
                y: rt[1] + Y[1],
                dx: wt,
                dy: Ct
              }));
            }
            function st() {
              c(P, N) && (q.on(b + I, null).on(_ + I, null), B(O), W({
                type: "dragend"
              }));
            }
          };
        }
        return l.origin = function(p) {
          return arguments.length ? (r = p, l) : r;
        }, n.rebind(l, t, "on");
      };
      function Ge() {
        return n.event.changedTouches[0].identifier;
      }
      n.touches = function(t, r) {
        return arguments.length < 2 && (r = Me().touches), r ? s(r).map(function(o) {
          var a = fn(t, o);
          return a.identifier = o.identifier, a;
        }) : [];
      };
      var et = 1e-6, Wt = et * et, Ot = Math.PI, de = 2 * Ot, Z = de - et, ft = Ot / 2, K = Ot / 180, tt = 180 / Ot;
      function Ht(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function Kt(t, r, o) {
        return (r[0] - t[0]) * (o[1] - t[1]) - (r[1] - t[1]) * (o[0] - t[0]);
      }
      function re(t) {
        return t > 1 ? 0 : t < -1 ? Ot : Math.acos(t);
      }
      function we(t) {
        return t > 1 ? ft : t < -1 ? -ft : Math.asin(t);
      }
      function Qe(t) {
        return ((t = Math.exp(t)) - 1 / t) / 2;
      }
      function cn(t) {
        return ((t = Math.exp(t)) + 1 / t) / 2;
      }
      function Cn(t) {
        return ((t = Math.exp(2 * t)) - 1) / (t + 1);
      }
      function Ue(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var dn = Math.SQRT2, On = 2, Wr = 4;
      n.interpolateZoom = function(t, r) {
        var o = t[0], a = t[1], l = t[2], u = r[0], p = r[1], c = r[2], f = u - o, b = p - a, _ = f * f + b * b, x, E;
        if (_ < Wt)
          E = Math.log(c / l) / dn, x = function(Y) {
            return [o + Y * f, a + Y * b, l * Math.exp(dn * Y * E)];
          };
        else {
          var P = Math.sqrt(_), W = (c * c - l * l + Wr * _) / (2 * l * On * P), O = (c * c - l * l - Wr * _) / (2 * c * On * P), N = Math.log(Math.sqrt(W * W + 1) - W), I = Math.log(Math.sqrt(O * O + 1) - O);
          E = (I - N) / dn, x = function(Y) {
            var q = Y * E, B = cn(N), ct = l / (On * P) * (B * Cn(dn * q + N) - Qe(N));
            return [o + ct * f, a + ct * b, l * B / cn(dn * q + N)];
          };
        }
        return x.duration = E * 1e3, x;
      }, n.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, r, o, a, l = [960, 500], u = Yr, p = 250, c = 0, f = "mousedown.zoom", b = "mousemove.zoom", _ = "mouseup.zoom", x, E = "touchstart.zoom", P, W = $e(q, "zoomstart", "zoom", "zoomend"), O, N, I, Y;
        At || (At = "onwheel" in d ? (Gr = function() {
          return -n.event.deltaY * (n.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in d ? (Gr = function() {
          return n.event.wheelDelta;
        }, "mousewheel") : (Gr = function() {
          return -n.event.detail;
        }, "MozMousePixelScroll"));
        function q(mt) {
          mt.on(f, qt).on(At + ".zoom", xt).on("dblclick.zoom", Rt).on(E, ht);
        }
        q.event = function(mt) {
          mt.each(function() {
            var Dt = W.of(this, arguments), Xt = t;
            ro ? n.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, Ct(Dt);
            }).tween("zoom:zoom", function() {
              var fe = l[0], _e = l[1], Ne = o ? o[0] : fe / 2, Be = o ? o[1] : _e / 2, Mn = n.interpolateZoom([(Ne - t.x) / t.k, (Be - t.y) / t.k, fe / t.k], [(Ne - Xt.x) / Xt.k, (Be - Xt.y) / Xt.k, fe / Xt.k]);
              return function(Fn) {
                var Rn = Mn(Fn), jn = fe / Rn[2];
                this.__chart__ = t = {
                  x: Ne - Rn[0] * jn,
                  y: Be - Rn[1] * jn,
                  k: jn
                }, Vt(Dt);
              };
            }).each("interrupt.zoom", function() {
              Pt(Dt);
            }).each("end.zoom", function() {
              Pt(Dt);
            }) : (this.__chart__ = t, Ct(Dt), Vt(Dt), Pt(Dt));
          });
        }, q.translate = function(mt) {
          return arguments.length ? (t = {
            x: +mt[0],
            y: +mt[1],
            k: t.k
          }, wt(), q) : [t.x, t.y];
        }, q.scale = function(mt) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, ut(+mt), wt(), q) : t.k;
        }, q.scaleExtent = function(mt) {
          return arguments.length ? (u = mt == null ? Yr : [+mt[0], +mt[1]], q) : u;
        }, q.center = function(mt) {
          return arguments.length ? (a = mt && [+mt[0], +mt[1]], q) : a;
        }, q.size = function(mt) {
          return arguments.length ? (l = mt && [+mt[0], +mt[1]], q) : l;
        }, q.duration = function(mt) {
          return arguments.length ? (p = +mt, q) : p;
        }, q.x = function(mt) {
          return arguments.length ? (N = mt, O = mt.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, q) : N;
        }, q.y = function(mt) {
          return arguments.length ? (Y = mt, I = mt.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, q) : Y;
        };
        function B(mt) {
          return [(mt[0] - t.x) / t.k, (mt[1] - t.y) / t.k];
        }
        function ct(mt) {
          return [mt[0] * t.k + t.x, mt[1] * t.k + t.y];
        }
        function ut(mt) {
          t.k = Math.max(u[0], Math.min(u[1], mt));
        }
        function st(mt, Dt) {
          Dt = ct(Dt), t.x += mt[0] - Dt[0], t.y += mt[1] - Dt[1];
        }
        function rt(mt, Dt, Xt, fe) {
          mt.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, ut(Math.pow(2, fe)), st(o = Dt, Xt), mt = n.select(mt), p > 0 && (mt = mt.transition().duration(p)), mt.call(q.event);
        }
        function wt() {
          N && N.domain(O.range().map(function(mt) {
            return (mt - t.x) / t.k;
          }).map(O.invert)), Y && Y.domain(I.range().map(function(mt) {
            return (mt - t.y) / t.k;
          }).map(I.invert));
        }
        function Ct(mt) {
          c++ || mt({
            type: "zoomstart"
          });
        }
        function Vt(mt) {
          wt(), mt({
            type: "zoom",
            scale: t.k,
            translate: [t.x, t.y]
          });
        }
        function Pt(mt) {
          --c || (mt({
            type: "zoomend"
          }), o = null);
        }
        function qt() {
          var mt = this, Dt = W.of(mt, arguments), Xt = 0, fe = n.select(m(mt)).on(b, Be).on(_, Mn), _e = B(n.mouse(mt)), Ne = oe(mt);
          pi.call(mt), Ct(Dt);
          function Be() {
            Xt = 1, st(n.mouse(mt), _e), Vt(Dt);
          }
          function Mn() {
            fe.on(b, null).on(_, null), Ne(Xt), Pt(Dt);
          }
        }
        function ht() {
          var mt = this, Dt = W.of(mt, arguments), Xt = {}, fe = 0, _e, Ne = ".zoom-" + n.event.changedTouches[0].identifier, Be = "touchmove" + Ne, Mn = "touchend" + Ne, Fn = [], Rn = n.select(mt), jn = oe(mt);
          Bn(), Ct(Dt), Rn.on(f, null).on(E, Bn);
          function kn() {
            var pr = n.touches(mt);
            return _e = t.k, pr.forEach(function(mn) {
              mn.identifier in Xt && (Xt[mn.identifier] = B(mn));
            }), pr;
          }
          function Bn() {
            var pr = n.event.target;
            n.select(pr).on(Be, ao).on(Mn, qg), Fn.push(pr);
            for (var mn = n.event.changedTouches, Zn = 0, gr = mn.length; Zn < gr; ++Zn)
              Xt[mn[Zn].identifier] = null;
            var tr = kn(), Lo = Date.now();
            if (tr.length === 1) {
              if (Lo - P < 500) {
                var io = tr[0];
                rt(mt, io, Xt[io.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), he();
              }
              P = Lo;
            } else if (tr.length > 1) {
              var io = tr[0], Ir = tr[1], gi = io[0] - Ir[0], dd = io[1] - Ir[1];
              fe = gi * gi + dd * dd;
            }
          }
          function ao() {
            var pr = n.touches(mt), mn, Zn, gr, tr;
            pi.call(mt);
            for (var Lo = 0, io = pr.length; Lo < io; ++Lo, tr = null)
              if (gr = pr[Lo], tr = Xt[gr.identifier]) {
                if (Zn) break;
                mn = gr, Zn = tr;
              }
            if (tr) {
              var Ir = (Ir = gr[0] - mn[0]) * Ir + (Ir = gr[1] - mn[1]) * Ir, gi = fe && Math.sqrt(Ir / fe);
              mn = [(mn[0] + gr[0]) / 2, (mn[1] + gr[1]) / 2], Zn = [(Zn[0] + tr[0]) / 2, (Zn[1] + tr[1]) / 2], ut(gi * _e);
            }
            P = null, st(mn, Zn), Vt(Dt);
          }
          function qg() {
            if (n.event.touches.length) {
              for (var pr = n.event.changedTouches, mn = 0, Zn = pr.length; mn < Zn; ++mn)
                delete Xt[pr[mn].identifier];
              for (var gr in Xt)
                return void kn();
            }
            n.selectAll(Fn).on(Ne, null), Rn.on(f, qt).on(E, ht), jn(), Pt(Dt);
          }
        }
        function xt() {
          var mt = W.of(this, arguments);
          x ? clearTimeout(x) : (pi.call(this), r = B(o = a || n.mouse(this)), Ct(mt)), x = setTimeout(function() {
            x = null, Pt(mt);
          }, 50), he(), ut(Math.pow(2, Gr() * 2e-3) * t.k), st(o, r), Vt(mt);
        }
        function Rt() {
          var mt = n.mouse(this), Dt = Math.log(t.k) / Math.LN2;
          rt(this, mt, B(mt), n.event.shiftKey ? Math.ceil(Dt) - 1 : Math.floor(Dt) + 1);
        }
        return n.rebind(q, W, "on");
      };
      var Yr = [0, 1 / 0], Gr, At;
      n.color = Re;
      function Re() {
      }
      Re.prototype.toString = function() {
        return this.rgb() + "";
      }, n.hsl = Ke;
      function Ke(t, r, o) {
        return this instanceof Ke ? (this.h = +t, this.s = +r, void (this.l = +o)) : arguments.length < 2 ? t instanceof Ke ? new Ke(t.h, t.s, t.l) : iu("" + t, su, Ke) : new Ke(t, r, o);
      }
      var lr = Ke.prototype = new Re();
      lr.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Ke(this.h, this.s, this.l / t);
      }, lr.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Ke(this.h, this.s, t * this.l);
      }, lr.rgb = function() {
        return Dn(this.h, this.s, this.l);
      };
      function Dn(t, r, o) {
        var a, l;
        t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, r = isNaN(r) || r < 0 ? 0 : r > 1 ? 1 : r, o = o < 0 ? 0 : o > 1 ? 1 : o, l = o <= 0.5 ? o * (1 + r) : o + r - o * r, a = 2 * o - l;
        function u(c) {
          return c > 360 ? c -= 360 : c < 0 && (c += 360), c < 60 ? a + (l - a) * c / 60 : c < 180 ? l : c < 240 ? a + (l - a) * (240 - c) / 60 : a;
        }
        function p(c) {
          return Math.round(u(c) * 255);
        }
        return new Un(p(t + 120), p(t), p(t - 120));
      }
      n.hcl = $n;
      function $n(t, r, o) {
        return this instanceof $n ? (this.h = +t, this.c = +r, void (this.l = +o)) : arguments.length < 2 ? t instanceof $n ? new $n(t.h, t.c, t.l) : t instanceof Fe ? ou(t.l, t.a, t.b) : ou((t = lu((t = n.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new $n(t, r, o);
      }
      var sn = $n.prototype = new Re();
      sn.brighter = function(t) {
        return new $n(this.h, this.c, Math.min(100, this.l + Wn * (arguments.length ? t : 1)));
      }, sn.darker = function(t) {
        return new $n(this.h, this.c, Math.max(0, this.l - Wn * (arguments.length ? t : 1)));
      }, sn.rgb = function() {
        return je(this.h, this.c, this.l).rgb();
      };
      function je(t, r, o) {
        return isNaN(t) && (t = 0), isNaN(r) && (r = 0), new Fe(o, Math.cos(t *= K) * r, Math.sin(t) * r);
      }
      n.lab = Fe;
      function Fe(t, r, o) {
        return this instanceof Fe ? (this.l = +t, this.a = +r, void (this.b = +o)) : arguments.length < 2 ? t instanceof Fe ? new Fe(t.l, t.a, t.b) : t instanceof $n ? je(t.h, t.c, t.l) : lu((t = Un(t)).r, t.g, t.b) : new Fe(t, r, o);
      }
      var Wn = 18, Ho = 0.95047, fr = 1, yo = 1.08883, Xi = Fe.prototype = new Re();
      Xi.brighter = function(t) {
        return new Fe(Math.min(100, this.l + Wn * (arguments.length ? t : 1)), this.a, this.b);
      }, Xi.darker = function(t) {
        return new Fe(Math.max(0, this.l - Wn * (arguments.length ? t : 1)), this.a, this.b);
      }, Xi.rgb = function() {
        return ru(this.l, this.a, this.b);
      };
      function ru(t, r, o) {
        var a = (t + 16) / 116, l = a + r / 500, u = a - o / 200;
        return l = Qi(l) * Ho, a = Qi(a) * fr, u = Qi(u) * yo, new Un(Zi(3.2404542 * l - 1.5371385 * a - 0.4985314 * u), Zi(-0.969266 * l + 1.8760108 * a + 0.041556 * u), Zi(0.0556434 * l - 0.2040259 * a + 1.0572252 * u));
      }
      function ou(t, r, o) {
        return t > 0 ? new $n(Math.atan2(o, r) * tt, Math.sqrt(r * r + o * o), t) : new $n(NaN, NaN, t);
      }
      function Qi(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function Ji(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function Zi(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      n.rgb = Un;
      function Un(t, r, o) {
        return this instanceof Un ? (this.r = ~~t, this.g = ~~r, void (this.b = ~~o)) : arguments.length < 2 ? t instanceof Un ? new Un(t.r, t.g, t.b) : iu("" + t, Un, Dn) : new Un(t, r, o);
      }
      function au(t) {
        return new Un(t >> 16, t >> 8 & 255, t & 255);
      }
      function xa(t) {
        return au(t) + "";
      }
      var Ea = Un.prototype = new Re();
      Ea.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var r = this.r, o = this.g, a = this.b, l = 30;
        return !r && !o && !a ? new Un(l, l, l) : (r && r < l && (r = l), o && o < l && (o = l), a && a < l && (a = l), new Un(Math.min(255, r / t), Math.min(255, o / t), Math.min(255, a / t)));
      }, Ea.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Un(t * this.r, t * this.g, t * this.b);
      }, Ea.hsl = function() {
        return su(this.r, this.g, this.b);
      }, Ea.toString = function() {
        return "#" + _o(this.r) + _o(this.g) + _o(this.b);
      };
      function _o(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function iu(t, r, o) {
        var a = 0, l = 0, u = 0, p, c, f;
        if (p = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), p)
          switch (c = p[2].split(","), p[1]) {
            case "hsl":
              return o(parseFloat(c[0]), parseFloat(c[1]) / 100, parseFloat(c[2]) / 100);
            case "rgb":
              return r(es(c[0]), es(c[1]), es(c[2]));
          }
        return (f = Sa.get(t)) ? r(f.r, f.g, f.b) : (t != null && t.charAt(0) === "#" && !isNaN(f = parseInt(t.slice(1), 16)) && (t.length === 4 ? (a = (f & 3840) >> 4, a = a >> 4 | a, l = f & 240, l = l >> 4 | l, u = f & 15, u = u << 4 | u) : t.length === 7 && (a = (f & 16711680) >> 16, l = (f & 65280) >> 8, u = f & 255)), r(a, l, u));
      }
      function su(t, r, o) {
        var a = Math.min(t /= 255, r /= 255, o /= 255), l = Math.max(t, r, o), u = l - a, p, c, f = (l + a) / 2;
        return u ? (c = f < 0.5 ? u / (l + a) : u / (2 - l - a), t == l ? p = (r - o) / u + (r < o ? 6 : 0) : r == l ? p = (o - t) / u + 2 : p = (t - r) / u + 4, p *= 60) : (p = NaN, c = f > 0 && f < 1 ? 0 : p), new Ke(p, c, f);
      }
      function lu(t, r, o) {
        t = ts(t), r = ts(r), o = ts(o);
        var a = Ji((0.4124564 * t + 0.3575761 * r + 0.1804375 * o) / Ho), l = Ji((0.2126729 * t + 0.7151522 * r + 0.072175 * o) / fr), u = Ji((0.0193339 * t + 0.119192 * r + 0.9503041 * o) / yo);
        return Fe(116 * l - 16, 500 * (a - l), 200 * (l - u));
      }
      function ts(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function es(t) {
        var r = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(r * 2.55) : r;
      }
      var Sa = n.map({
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
      Sa.forEach(function(t, r) {
        Sa.set(t, au(r));
      });
      function ze(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      n.functor = ze, n.xhr = ns(bt);
      function ns(t) {
        return function(r, o, a) {
          return arguments.length === 2 && typeof o == "function" && (a = o, o = null), Ca(r, o, t, a);
        };
      }
      function Ca(t, r, o, a) {
        var l = {}, u = n.dispatch("beforesend", "progress", "load", "error"), p = {}, c = new XMLHttpRequest(), f = null;
        this.XDomainRequest && !("withCredentials" in c) && /^(http(s)?:)?\/\//.test(t) && (c = new XDomainRequest()), "onload" in c ? c.onload = c.onerror = b : c.onreadystatechange = function() {
          c.readyState > 3 && b();
        };
        function b() {
          var _ = c.status, x;
          if (!_ && Zf(c) || _ >= 200 && _ < 300 || _ === 304) {
            try {
              x = o.call(l, c);
            } catch (E) {
              u.error.call(l, E);
              return;
            }
            u.load.call(l, x);
          } else
            u.error.call(l, c);
        }
        return c.onprogress = function(_) {
          var x = n.event;
          n.event = _;
          try {
            u.progress.call(l, c);
          } finally {
            n.event = x;
          }
        }, l.header = function(_, x) {
          return _ = (_ + "").toLowerCase(), arguments.length < 2 ? p[_] : (x == null ? delete p[_] : p[_] = x + "", l);
        }, l.mimeType = function(_) {
          return arguments.length ? (r = _ == null ? null : _ + "", l) : r;
        }, l.responseType = function(_) {
          return arguments.length ? (f = _, l) : f;
        }, l.response = function(_) {
          return o = _, l;
        }, ["get", "post"].forEach(function(_) {
          l[_] = function() {
            return l.send.apply(l, [_].concat(s(arguments)));
          };
        }), l.send = function(_, x, E) {
          if (arguments.length === 2 && typeof x == "function" && (E = x, x = null), c.open(_, t, !0), r != null && !("accept" in p) && (p.accept = r + ",*/*"), c.setRequestHeader) for (var P in p) c.setRequestHeader(P, p[P]);
          return r != null && c.overrideMimeType && c.overrideMimeType(r), f != null && (c.responseType = f), E != null && l.on("error", E).on("load", function(W) {
            E(null, W);
          }), u.beforesend.call(l, c), c.send(x ?? null), l;
        }, l.abort = function() {
          return c.abort(), l;
        }, n.rebind(l, u, "on"), a == null ? l : l.get(Jf(a));
      }
      function Jf(t) {
        return t.length === 1 ? function(r, o) {
          t(r == null ? o : null);
        } : t;
      }
      function Zf(t) {
        var r = t.responseType;
        return r && r !== "text" ? t.response : t.responseText;
      }
      n.dsv = function(t, r) {
        var o = new RegExp('["' + t + `
]`), a = t.charCodeAt(0);
        function l(b, _, x) {
          arguments.length < 3 && (x = _, _ = null);
          var E = Ca(b, r, _ == null ? u : p(_), x);
          return E.row = function(P) {
            return arguments.length ? E.response((_ = P) == null ? u : p(P)) : _;
          }, E;
        }
        function u(b) {
          return l.parse(b.responseText);
        }
        function p(b) {
          return function(_) {
            return l.parse(_.responseText, b);
          };
        }
        l.parse = function(b, _) {
          var x;
          return l.parseRows(b, function(E, P) {
            if (x) return x(E, P - 1);
            var W = new Function("d", "return {" + E.map(function(O, N) {
              return JSON.stringify(O) + ": d[" + N + "]";
            }).join(",") + "}");
            x = _ ? function(O, N) {
              return _(W(O), N);
            } : W;
          });
        }, l.parseRows = function(b, _) {
          var x = {}, E = {}, P = [], W = b.length, O = 0, N = 0, I, Y;
          function q() {
            if (O >= W) return E;
            if (Y) return Y = !1, x;
            var ct = O;
            if (b.charCodeAt(ct) === 34) {
              for (var ut = ct; ut++ < W; )
                if (b.charCodeAt(ut) === 34) {
                  if (b.charCodeAt(ut + 1) !== 34) break;
                  ++ut;
                }
              O = ut + 2;
              var st = b.charCodeAt(ut + 1);
              return st === 13 ? (Y = !0, b.charCodeAt(ut + 2) === 10 && ++O) : st === 10 && (Y = !0), b.slice(ct + 1, ut).replace(/""/g, '"');
            }
            for (; O < W; ) {
              var st = b.charCodeAt(O++), rt = 1;
              if (st === 10) Y = !0;
              else if (st === 13)
                Y = !0, b.charCodeAt(O) === 10 && (++O, ++rt);
              else if (st !== a) continue;
              return b.slice(ct, O - rt);
            }
            return b.slice(ct);
          }
          for (; (I = q()) !== E; ) {
            for (var B = []; I !== x && I !== E; )
              B.push(I), I = q();
            _ && (B = _(B, N++)) == null || P.push(B);
          }
          return P;
        }, l.format = function(b) {
          if (Array.isArray(b[0])) return l.formatRows(b);
          var _ = new ve(), x = [];
          return b.forEach(function(E) {
            for (var P in E)
              _.has(P) || x.push(_.add(P));
          }), [x.map(f).join(t)].concat(b.map(function(E) {
            return x.map(function(P) {
              return f(E[P]);
            }).join(t);
          })).join(`
`);
        }, l.formatRows = function(b) {
          return b.map(c).join(`
`);
        };
        function c(b) {
          return b.map(f).join(t);
        }
        function f(b) {
          return o.test(b) ? '"' + b.replace(/\"/g, '""') + '"' : b;
        }
        return l;
      }, n.csv = n.dsv(",", "text/csv"), n.tsv = n.dsv("	", "text/tab-separated-values");
      var Oa, Da, Ma, Ra, uu = this[ne(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      n.timer = function() {
        Ta.apply(this, arguments);
      };
      function Ta(t, r, o) {
        var a = arguments.length;
        a < 2 && (r = 0), a < 3 && (o = Date.now());
        var l = o + r, u = {
          c: t,
          t: l,
          n: null
        };
        return Da ? Da.n = u : Oa = u, Da = u, Ma || (Ra = clearTimeout(Ra), Ma = 1, uu(rs)), u;
      }
      function rs() {
        var t = cu(), r = du() - t;
        r > 24 ? (isFinite(r) && (clearTimeout(Ra), Ra = setTimeout(rs, r)), Ma = 0) : (Ma = 1, uu(rs));
      }
      n.timer.flush = function() {
        cu(), du();
      };
      function cu() {
        for (var t = Date.now(), r = Oa; r; )
          t >= r.t && r.c(t - r.t) && (r.c = null), r = r.n;
        return t;
      }
      function du() {
        for (var t, r = Oa, o = 1 / 0; r; )
          r.c ? (r.t < o && (o = r.t), r = (t = r).n) : r = t ? t.n = r.n : Oa = r.n;
        return Da = t, o;
      }
      function os(t, r) {
        return r - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      n.round = function(t, r) {
        return r ? Math.round(t * (r = Math.pow(10, r))) / r : Math.round(t);
      };
      var th = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(eh);
      n.formatPrefix = function(t, r) {
        var o = 0;
        return (t = +t) && (t < 0 && (t *= -1), r && (t = n.round(t, os(t, r))), o = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), o = Math.max(-24, Math.min(24, Math.floor((o - 1) / 3) * 3))), th[8 + o / 3];
      };
      function eh(t, r) {
        var o = Math.pow(10, M(8 - r) * 3);
        return {
          scale: r > 8 ? function(a) {
            return a / o;
          } : function(a) {
            return a * o;
          },
          symbol: t
        };
      }
      function nh(t) {
        var r = t.decimal, o = t.thousands, a = t.grouping, l = t.currency, u = a && o ? function(p, c) {
          for (var f = p.length, b = [], _ = 0, x = a[0], E = 0; f > 0 && x > 0 && (E + x + 1 > c && (x = Math.max(1, c - E)), b.push(p.substring(f -= x, f + x)), !((E += x + 1) > c)); )
            x = a[_ = (_ + 1) % a.length];
          return b.reverse().join(o);
        } : bt;
        return function(p) {
          var c = pu.exec(p), f = c[1] || " ", b = c[2] || ">", _ = c[3] || "-", x = c[4] || "", E = c[5], P = +c[6], W = c[7], O = c[8], N = c[9], I = 1, Y = "", q = "", B = !1, ct = !0;
          switch (O && (O = +O.substring(1)), (E || f === "0" && b === "=") && (E = f = "0", b = "="), N) {
            case "n":
              W = !0, N = "g";
              break;
            case "%":
              I = 100, q = "%", N = "f";
              break;
            case "p":
              I = 100, q = "%", N = "r";
              break;
            case "b":
            case "o":
            case "x":
            case "X":
              x === "#" && (Y = "0" + N.toLowerCase());
            case "c":
              ct = !1;
            case "d":
              B = !0, O = 0;
              break;
            case "s":
              I = -1, N = "r";
              break;
          }
          x === "$" && (Y = l[0], q = l[1]), N == "r" && !O && (N = "g"), O != null && (N == "g" ? O = Math.max(1, Math.min(21, O)) : (N == "e" || N == "f") && (O = Math.max(0, Math.min(20, O)))), N = rh.get(N) || oh;
          var ut = E && W;
          return function(st) {
            var rt = q;
            if (B && st % 1) return "";
            var wt = st < 0 || st === 0 && 1 / st < 0 ? (st = -st, "-") : _ === "-" ? "" : _;
            if (I < 0) {
              var Ct = n.formatPrefix(st, O);
              st = Ct.scale(st), rt = Ct.symbol + q;
            } else
              st *= I;
            st = N(st, O);
            var Vt = st.lastIndexOf("."), Pt, qt;
            if (Vt < 0) {
              var ht = ct ? st.lastIndexOf("e") : -1;
              ht < 0 ? (Pt = st, qt = "") : (Pt = st.substring(0, ht), qt = st.substring(ht));
            } else
              Pt = st.substring(0, Vt), qt = r + st.substring(Vt + 1);
            !E && W && (Pt = u(Pt, 1 / 0));
            var xt = Y.length + Pt.length + qt.length + (ut ? 0 : wt.length), Rt = xt < P ? new Array(xt = P - xt + 1).join(f) : "";
            return ut && (Pt = u(Rt + Pt, Rt.length ? P - qt.length : 1 / 0)), wt += Y, st = Pt + qt, (b === "<" ? wt + st + Rt : b === ">" ? Rt + wt + st : b === "^" ? Rt.substring(0, xt >>= 1) + wt + st + Rt.substring(xt) : wt + (ut ? st : Rt + st)) + rt;
          };
        };
      }
      var pu = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, rh = n.map({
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
          return (t = n.round(t, os(t, r))).toFixed(Math.max(0, Math.min(20, os(t * (1 + 1e-15), r))));
        }
      });
      function oh(t) {
        return t + "";
      }
      var Qt = n.time = {}, wn = Date;
      function kr() {
        this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
      }
      kr.prototype = {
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
          xr.setUTCDate.apply(this._, arguments);
        },
        setDay: function() {
          xr.setUTCDay.apply(this._, arguments);
        },
        setFullYear: function() {
          xr.setUTCFullYear.apply(this._, arguments);
        },
        setHours: function() {
          xr.setUTCHours.apply(this._, arguments);
        },
        setMilliseconds: function() {
          xr.setUTCMilliseconds.apply(this._, arguments);
        },
        setMinutes: function() {
          xr.setUTCMinutes.apply(this._, arguments);
        },
        setMonth: function() {
          xr.setUTCMonth.apply(this._, arguments);
        },
        setSeconds: function() {
          xr.setUTCSeconds.apply(this._, arguments);
        },
        setTime: function() {
          xr.setTime.apply(this._, arguments);
        }
      };
      var xr = Date.prototype;
      function Kr(t, r, o) {
        function a(b) {
          var _ = t(b), x = u(_, 1);
          return b - _ < x - b ? _ : x;
        }
        function l(b) {
          return r(b = t(new wn(b - 1)), 1), b;
        }
        function u(b, _) {
          return r(b = new wn(+b), _), b;
        }
        function p(b, _, x) {
          var E = l(b), P = [];
          if (x > 1)
            for (; E < _; )
              o(E) % x || P.push(/* @__PURE__ */ new Date(+E)), r(E, 1);
          else
            for (; E < _; ) P.push(/* @__PURE__ */ new Date(+E)), r(E, 1);
          return P;
        }
        function c(b, _, x) {
          try {
            wn = kr;
            var E = new kr();
            return E._ = b, p(E, _, x);
          } finally {
            wn = Date;
          }
        }
        t.floor = t, t.round = a, t.ceil = l, t.offset = u, t.range = p;
        var f = t.utc = La(t);
        return f.floor = f, f.round = La(a), f.ceil = La(l), f.offset = La(u), f.range = c, t;
      }
      function La(t) {
        return function(r, o) {
          try {
            wn = kr;
            var a = new kr();
            return a._ = r, t(a, o)._;
          } finally {
            wn = Date;
          }
        };
      }
      Qt.year = Kr(function(t) {
        return t = Qt.day(t), t.setMonth(0, 1), t;
      }, function(t, r) {
        t.setFullYear(t.getFullYear() + r);
      }, function(t) {
        return t.getFullYear();
      }), Qt.years = Qt.year.range, Qt.years.utc = Qt.year.utc.range, Qt.day = Kr(function(t) {
        var r = new wn(2e3, 0);
        return r.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), r;
      }, function(t, r) {
        t.setDate(t.getDate() + r);
      }, function(t) {
        return t.getDate() - 1;
      }), Qt.days = Qt.day.range, Qt.days.utc = Qt.day.utc.range, Qt.dayOfYear = function(t) {
        var r = Qt.year(t);
        return Math.floor((t - r - (t.getTimezoneOffset() - r.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, r) {
        r = 7 - r;
        var o = Qt[t] = Kr(function(a) {
          return (a = Qt.day(a)).setDate(a.getDate() - (a.getDay() + r) % 7), a;
        }, function(a, l) {
          a.setDate(a.getDate() + Math.floor(l) * 7);
        }, function(a) {
          var l = Qt.year(a).getDay();
          return Math.floor((Qt.dayOfYear(a) + (l + r) % 7) / 7) - (l !== r);
        });
        Qt[t + "s"] = o.range, Qt[t + "s"].utc = o.utc.range, Qt[t + "OfYear"] = function(a) {
          var l = Qt.year(a).getDay();
          return Math.floor((Qt.dayOfYear(a) + (l + r) % 7) / 7);
        };
      }), Qt.week = Qt.sunday, Qt.weeks = Qt.sunday.range, Qt.weeks.utc = Qt.sunday.utc.range, Qt.weekOfYear = Qt.sundayOfYear;
      function ah(t) {
        var r = t.dateTime, o = t.date, a = t.time, l = t.periods, u = t.days, p = t.shortDays, c = t.months, f = t.shortMonths;
        function b(ht) {
          var xt = ht.length;
          function Rt(mt) {
            for (var Dt = [], Xt = -1, fe = 0, _e, Ne, Be; ++Xt < xt; )
              ht.charCodeAt(Xt) === 37 && (Dt.push(ht.slice(fe, Xt)), (Ne = fu[_e = ht.charAt(++Xt)]) != null && (_e = ht.charAt(++Xt)), (Be = B[_e]) && (_e = Be(mt, Ne ?? (_e === "e" ? " " : "0"))), Dt.push(_e), fe = Xt + 1);
            return Dt.push(ht.slice(fe, Xt)), Dt.join("");
          }
          return Rt.parse = function(mt) {
            var Dt = {
              y: 1900,
              m: 0,
              d: 1,
              H: 0,
              M: 0,
              S: 0,
              L: 0,
              Z: null
            }, Xt = _(Dt, ht, mt, 0);
            if (Xt != mt.length) return null;
            "p" in Dt && (Dt.H = Dt.H % 12 + Dt.p * 12);
            var fe = Dt.Z != null && wn !== kr, _e = new (fe ? kr : wn)();
            return "j" in Dt ? _e.setFullYear(Dt.y, 0, Dt.j) : "W" in Dt || "U" in Dt ? ("w" in Dt || (Dt.w = "W" in Dt ? 1 : 0), _e.setFullYear(Dt.y, 0, 1), _e.setFullYear(Dt.y, 0, "W" in Dt ? (Dt.w + 6) % 7 + Dt.W * 7 - (_e.getDay() + 5) % 7 : Dt.w + Dt.U * 7 - (_e.getDay() + 6) % 7)) : _e.setFullYear(Dt.y, Dt.m, Dt.d), _e.setHours(Dt.H + (Dt.Z / 100 | 0), Dt.M + Dt.Z % 100, Dt.S, Dt.L), fe ? _e._ : _e;
          }, Rt.toString = function() {
            return ht;
          }, Rt;
        }
        function _(ht, xt, Rt, mt) {
          for (var Dt, Xt, fe, _e = 0, Ne = xt.length, Be = Rt.length; _e < Ne; ) {
            if (mt >= Be) return -1;
            if (Dt = xt.charCodeAt(_e++), Dt === 37) {
              if (fe = xt.charAt(_e++), Xt = ct[fe in fu ? xt.charAt(_e++) : fe], !Xt || (mt = Xt(ht, Rt, mt)) < 0) return -1;
            } else if (Dt != Rt.charCodeAt(mt++))
              return -1;
          }
          return mt;
        }
        b.utc = function(ht) {
          var xt = b(ht);
          function Rt(mt) {
            try {
              wn = kr;
              var Dt = new wn();
              return Dt._ = mt, xt(Dt);
            } finally {
              wn = Date;
            }
          }
          return Rt.parse = function(mt) {
            try {
              wn = kr;
              var Dt = xt.parse(mt);
              return Dt && Dt._;
            } finally {
              wn = Date;
            }
          }, Rt.toString = xt.toString, Rt;
        }, b.multi = b.utc.multi = vh;
        var x = n.map(), E = Na(u), P = Aa(u), W = Na(p), O = Aa(p), N = Na(c), I = Aa(c), Y = Na(f), q = Aa(f);
        l.forEach(function(ht, xt) {
          x.set(ht.toLowerCase(), xt);
        });
        var B = {
          a: function(ht) {
            return p[ht.getDay()];
          },
          A: function(ht) {
            return u[ht.getDay()];
          },
          b: function(ht) {
            return f[ht.getMonth()];
          },
          B: function(ht) {
            return c[ht.getMonth()];
          },
          c: b(r),
          d: function(ht, xt) {
            return In(ht.getDate(), xt, 2);
          },
          e: function(ht, xt) {
            return In(ht.getDate(), xt, 2);
          },
          H: function(ht, xt) {
            return In(ht.getHours(), xt, 2);
          },
          I: function(ht, xt) {
            return In(ht.getHours() % 12 || 12, xt, 2);
          },
          j: function(ht, xt) {
            return In(1 + Qt.dayOfYear(ht), xt, 3);
          },
          L: function(ht, xt) {
            return In(ht.getMilliseconds(), xt, 3);
          },
          m: function(ht, xt) {
            return In(ht.getMonth() + 1, xt, 2);
          },
          M: function(ht, xt) {
            return In(ht.getMinutes(), xt, 2);
          },
          p: function(ht) {
            return l[+(ht.getHours() >= 12)];
          },
          S: function(ht, xt) {
            return In(ht.getSeconds(), xt, 2);
          },
          U: function(ht, xt) {
            return In(Qt.sundayOfYear(ht), xt, 2);
          },
          w: function(ht) {
            return ht.getDay();
          },
          W: function(ht, xt) {
            return In(Qt.mondayOfYear(ht), xt, 2);
          },
          x: b(o),
          X: b(a),
          y: function(ht, xt) {
            return In(ht.getFullYear() % 100, xt, 2);
          },
          Y: function(ht, xt) {
            return In(ht.getFullYear() % 1e4, xt, 4);
          },
          Z: yh,
          "%": function() {
            return "%";
          }
        }, ct = {
          a: ut,
          A: st,
          b: rt,
          B: wt,
          c: Ct,
          d: mu,
          e: mu,
          H: gu,
          I: gu,
          j: hh,
          L: bh,
          m: fh,
          M: mh,
          p: qt,
          S: gh,
          U: sh,
          w: ih,
          W: lh,
          x: Vt,
          X: Pt,
          y: ch,
          Y: uh,
          Z: dh,
          "%": _h
        };
        function ut(ht, xt, Rt) {
          W.lastIndex = 0;
          var mt = W.exec(xt.slice(Rt));
          return mt ? (ht.w = O.get(mt[0].toLowerCase()), Rt + mt[0].length) : -1;
        }
        function st(ht, xt, Rt) {
          E.lastIndex = 0;
          var mt = E.exec(xt.slice(Rt));
          return mt ? (ht.w = P.get(mt[0].toLowerCase()), Rt + mt[0].length) : -1;
        }
        function rt(ht, xt, Rt) {
          Y.lastIndex = 0;
          var mt = Y.exec(xt.slice(Rt));
          return mt ? (ht.m = q.get(mt[0].toLowerCase()), Rt + mt[0].length) : -1;
        }
        function wt(ht, xt, Rt) {
          N.lastIndex = 0;
          var mt = N.exec(xt.slice(Rt));
          return mt ? (ht.m = I.get(mt[0].toLowerCase()), Rt + mt[0].length) : -1;
        }
        function Ct(ht, xt, Rt) {
          return _(ht, B.c.toString(), xt, Rt);
        }
        function Vt(ht, xt, Rt) {
          return _(ht, B.x.toString(), xt, Rt);
        }
        function Pt(ht, xt, Rt) {
          return _(ht, B.X.toString(), xt, Rt);
        }
        function qt(ht, xt, Rt) {
          var mt = x.get(xt.slice(Rt, Rt += 2).toLowerCase());
          return mt == null ? -1 : (ht.p = mt, Rt);
        }
        return b;
      }
      var fu = {
        "-": "",
        _: " ",
        0: "0"
      }, Ze = /^\s*\d+/, hu = /^%/;
      function In(t, r, o) {
        var a = t < 0 ? "-" : "", l = (a ? -t : t) + "", u = l.length;
        return a + (u < o ? new Array(o - u + 1).join(r) + l : l);
      }
      function Na(t) {
        return new RegExp("^(?:" + t.map(n.requote).join("|") + ")", "i");
      }
      function Aa(t) {
        for (var r = new lt(), o = -1, a = t.length; ++o < a; ) r.set(t[o].toLowerCase(), o);
        return r;
      }
      function ih(t, r, o) {
        Ze.lastIndex = 0;
        var a = Ze.exec(r.slice(o, o + 1));
        return a ? (t.w = +a[0], o + a[0].length) : -1;
      }
      function sh(t, r, o) {
        Ze.lastIndex = 0;
        var a = Ze.exec(r.slice(o));
        return a ? (t.U = +a[0], o + a[0].length) : -1;
      }
      function lh(t, r, o) {
        Ze.lastIndex = 0;
        var a = Ze.exec(r.slice(o));
        return a ? (t.W = +a[0], o + a[0].length) : -1;
      }
      function uh(t, r, o) {
        Ze.lastIndex = 0;
        var a = Ze.exec(r.slice(o, o + 4));
        return a ? (t.y = +a[0], o + a[0].length) : -1;
      }
      function ch(t, r, o) {
        Ze.lastIndex = 0;
        var a = Ze.exec(r.slice(o, o + 2));
        return a ? (t.y = ph(+a[0]), o + a[0].length) : -1;
      }
      function dh(t, r, o) {
        return /^[+-]\d{4}$/.test(r = r.slice(o, o + 5)) ? (t.Z = -r, o + 5) : -1;
      }
      function ph(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function fh(t, r, o) {
        Ze.lastIndex = 0;
        var a = Ze.exec(r.slice(o, o + 2));
        return a ? (t.m = a[0] - 1, o + a[0].length) : -1;
      }
      function mu(t, r, o) {
        Ze.lastIndex = 0;
        var a = Ze.exec(r.slice(o, o + 2));
        return a ? (t.d = +a[0], o + a[0].length) : -1;
      }
      function hh(t, r, o) {
        Ze.lastIndex = 0;
        var a = Ze.exec(r.slice(o, o + 3));
        return a ? (t.j = +a[0], o + a[0].length) : -1;
      }
      function gu(t, r, o) {
        Ze.lastIndex = 0;
        var a = Ze.exec(r.slice(o, o + 2));
        return a ? (t.H = +a[0], o + a[0].length) : -1;
      }
      function mh(t, r, o) {
        Ze.lastIndex = 0;
        var a = Ze.exec(r.slice(o, o + 2));
        return a ? (t.M = +a[0], o + a[0].length) : -1;
      }
      function gh(t, r, o) {
        Ze.lastIndex = 0;
        var a = Ze.exec(r.slice(o, o + 2));
        return a ? (t.S = +a[0], o + a[0].length) : -1;
      }
      function bh(t, r, o) {
        Ze.lastIndex = 0;
        var a = Ze.exec(r.slice(o, o + 3));
        return a ? (t.L = +a[0], o + a[0].length) : -1;
      }
      function yh(t) {
        var r = t.getTimezoneOffset(), o = r > 0 ? "-" : "+", a = M(r) / 60 | 0, l = M(r) % 60;
        return o + In(a, "0", 2) + In(l, "0", 2);
      }
      function _h(t, r, o) {
        hu.lastIndex = 0;
        var a = hu.exec(r.slice(o, o + 1));
        return a ? o + a[0].length : -1;
      }
      function vh(t) {
        for (var r = t.length, o = -1; ++o < r; ) t[o][0] = this(t[o][0]);
        return function(a) {
          for (var l = 0, u = t[l]; !u[1](a); ) u = t[++l];
          return u[0](a);
        };
      }
      n.locale = function(t) {
        return {
          numberFormat: nh(t),
          timeFormat: ah(t)
        };
      };
      var bu = n.locale({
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
      n.format = bu.numberFormat, n.geo = {};
      function as() {
      }
      as.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          yu(t, this.t, Pa), yu(Pa.s, this.s, this), this.s ? this.t += Pa.t : this.s = Pa.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var Pa = new as();
      function yu(t, r, o) {
        var a = o.s = t + r, l = a - t, u = a - l;
        o.t = t - u + (r - l);
      }
      n.geo.stream = function(t, r) {
        t && _u.hasOwnProperty(t.type) ? _u[t.type](t, r) : $a(t, r);
      };
      function $a(t, r) {
        t && vu.hasOwnProperty(t.type) && vu[t.type](t, r);
      }
      var _u = {
        Feature: function(t, r) {
          $a(t.geometry, r);
        },
        FeatureCollection: function(t, r) {
          for (var o = t.features, a = -1, l = o.length; ++a < l; ) $a(o[a].geometry, r);
        }
      }, vu = {
        Sphere: function(t, r) {
          r.sphere();
        },
        Point: function(t, r) {
          t = t.coordinates, r.point(t[0], t[1], t[2]);
        },
        MultiPoint: function(t, r) {
          for (var o = t.coordinates, a = -1, l = o.length; ++a < l; ) t = o[a], r.point(t[0], t[1], t[2]);
        },
        LineString: function(t, r) {
          is(t.coordinates, r, 0);
        },
        MultiLineString: function(t, r) {
          for (var o = t.coordinates, a = -1, l = o.length; ++a < l; ) is(o[a], r, 0);
        },
        Polygon: function(t, r) {
          wu(t.coordinates, r);
        },
        MultiPolygon: function(t, r) {
          for (var o = t.coordinates, a = -1, l = o.length; ++a < l; ) wu(o[a], r);
        },
        GeometryCollection: function(t, r) {
          for (var o = t.geometries, a = -1, l = o.length; ++a < l; ) $a(o[a], r);
        }
      };
      function is(t, r, o) {
        var a = -1, l = t.length - o, u;
        for (r.lineStart(); ++a < l; ) u = t[a], r.point(u[0], u[1], u[2]);
        r.lineEnd();
      }
      function wu(t, r) {
        var o = -1, a = t.length;
        for (r.polygonStart(); ++o < a; ) is(t[o], r, 1);
        r.polygonEnd();
      }
      n.geo.area = function(t) {
        return Ia = 0, n.geo.stream(t, Yn), Ia;
      };
      var Ia, Xr = new as(), Yn = {
        sphere: function() {
          Ia += 4 * Ot;
        },
        point: Et,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: function() {
          Xr.reset(), Yn.lineStart = wh;
        },
        polygonEnd: function() {
          var t = 2 * Xr;
          Ia += t < 0 ? 4 * Ot + t : t, Yn.lineStart = Yn.lineEnd = Yn.point = Et;
        }
      };
      function wh() {
        var t, r, o, a, l;
        Yn.point = function(p, c) {
          Yn.point = u, o = (t = p) * K, a = Math.cos(c = (r = c) * K / 2 + Ot / 4), l = Math.sin(c);
        };
        function u(p, c) {
          p *= K, c = c * K / 2 + Ot / 4;
          var f = p - o, b = f >= 0 ? 1 : -1, _ = b * f, x = Math.cos(c), E = Math.sin(c), P = l * E, W = a * x + P * Math.cos(_), O = P * b * Math.sin(_);
          Xr.add(Math.atan2(O, W)), o = p, a = x, l = E;
        }
        Yn.lineEnd = function() {
          u(t, r);
        };
      }
      function Qr(t) {
        var r = t[0], o = t[1], a = Math.cos(o);
        return [a * Math.cos(r), a * Math.sin(r), Math.sin(o)];
      }
      function Fa(t, r) {
        return t[0] * r[0] + t[1] * r[1] + t[2] * r[2];
      }
      function vo(t, r) {
        return [t[1] * r[2] - t[2] * r[1], t[2] * r[0] - t[0] * r[2], t[0] * r[1] - t[1] * r[0]];
      }
      function ss(t, r) {
        t[0] += r[0], t[1] += r[1], t[2] += r[2];
      }
      function qa(t, r) {
        return [t[0] * r, t[1] * r, t[2] * r];
      }
      function za(t) {
        var r = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= r, t[1] /= r, t[2] /= r;
      }
      function Ua(t) {
        return [Math.atan2(t[1], t[0]), we(t[2])];
      }
      function ja(t, r) {
        return M(t[0] - r[0]) < et && M(t[1] - r[1]) < et;
      }
      n.geo.bounds = /* @__PURE__ */ (function() {
        var t, r, o, a, l, u, p, c, f, b, _, x = {
          point: E,
          lineStart: W,
          lineEnd: O,
          polygonStart: function() {
            x.point = N, x.lineStart = I, x.lineEnd = Y, f = 0, Yn.polygonStart();
          },
          polygonEnd: function() {
            Yn.polygonEnd(), x.point = E, x.lineStart = W, x.lineEnd = O, Xr < 0 ? (t = -(o = 180), r = -(a = 90)) : f > et ? a = 90 : f < -et && (r = -90), _[0] = t, _[1] = o;
          }
        };
        function E(ut, st) {
          b.push(_ = [t = ut, o = ut]), st < r && (r = st), st > a && (a = st);
        }
        function P(ut, st) {
          var rt = Qr([ut * K, st * K]);
          if (c) {
            var wt = vo(c, rt), Ct = [wt[1], -wt[0], 0], Vt = vo(Ct, wt);
            za(Vt), Vt = Ua(Vt);
            var Pt = ut - l, qt = Pt > 0 ? 1 : -1, ht = Vt[0] * tt * qt, xt = M(Pt) > 180;
            if (xt ^ (qt * l < ht && ht < qt * ut)) {
              var Rt = Vt[1] * tt;
              Rt > a && (a = Rt);
            } else if (ht = (ht + 360) % 360 - 180, xt ^ (qt * l < ht && ht < qt * ut)) {
              var Rt = -Vt[1] * tt;
              Rt < r && (r = Rt);
            } else
              st < r && (r = st), st > a && (a = st);
            xt ? ut < l ? q(t, ut) > q(t, o) && (o = ut) : q(ut, o) > q(t, o) && (t = ut) : o >= t ? (ut < t && (t = ut), ut > o && (o = ut)) : ut > l ? q(t, ut) > q(t, o) && (o = ut) : q(ut, o) > q(t, o) && (t = ut);
          } else
            E(ut, st);
          c = rt, l = ut;
        }
        function W() {
          x.point = P;
        }
        function O() {
          _[0] = t, _[1] = o, x.point = E, c = null;
        }
        function N(ut, st) {
          if (c) {
            var rt = ut - l;
            f += M(rt) > 180 ? rt + (rt > 0 ? 360 : -360) : rt;
          } else u = ut, p = st;
          Yn.point(ut, st), P(ut, st);
        }
        function I() {
          Yn.lineStart();
        }
        function Y() {
          N(u, p), Yn.lineEnd(), M(f) > et && (t = -(o = 180)), _[0] = t, _[1] = o, c = null;
        }
        function q(ut, st) {
          return (st -= ut) < 0 ? st + 360 : st;
        }
        function B(ut, st) {
          return ut[0] - st[0];
        }
        function ct(ut, st) {
          return st[0] <= st[1] ? st[0] <= ut && ut <= st[1] : ut < st[0] || st[1] < ut;
        }
        return function(ut) {
          a = o = -(t = r = 1 / 0), b = [], n.geo.stream(ut, x);
          var st = b.length;
          if (st) {
            b.sort(B);
            for (var rt = 1, wt = b[0], Ct, Vt = [wt]; rt < st; ++rt)
              Ct = b[rt], ct(Ct[0], wt) || ct(Ct[1], wt) ? (q(wt[0], Ct[1]) > q(wt[0], wt[1]) && (wt[1] = Ct[1]), q(Ct[0], wt[1]) > q(wt[0], wt[1]) && (wt[0] = Ct[0])) : Vt.push(wt = Ct);
            for (var Pt = -1 / 0, qt, st = Vt.length - 1, rt = 0, wt = Vt[st], Ct; rt <= st; wt = Ct, ++rt)
              Ct = Vt[rt], (qt = q(wt[1], Ct[0])) > Pt && (Pt = qt, t = Ct[0], o = wt[1]);
          }
          return b = _ = null, t === 1 / 0 || r === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, r], [o, a]];
        };
      })(), n.geo.centroid = function(t) {
        Vo = Ba = Jr = Zr = Er = Tr = Lr = hr = wo = ko = Nr = 0, n.geo.stream(t, ur);
        var r = wo, o = ko, a = Nr, l = r * r + o * o + a * a;
        return l < Wt && (r = Tr, o = Lr, a = hr, Ba < et && (r = Jr, o = Zr, a = Er), l = r * r + o * o + a * a, l < Wt) ? [NaN, NaN] : [Math.atan2(o, r) * tt, we(a / Math.sqrt(l)) * tt];
      };
      var Vo, Ba, Jr, Zr, Er, Tr, Lr, hr, wo, ko, Nr, ur = {
        sphere: Et,
        point: ls,
        lineStart: ku,
        lineEnd: xu,
        polygonStart: function() {
          ur.lineStart = kh;
        },
        polygonEnd: function() {
          ur.lineStart = ku;
        }
      };
      function ls(t, r) {
        t *= K;
        var o = Math.cos(r *= K);
        Wo(o * Math.cos(t), o * Math.sin(t), Math.sin(r));
      }
      function Wo(t, r, o) {
        ++Vo, Jr += (t - Jr) / Vo, Zr += (r - Zr) / Vo, Er += (o - Er) / Vo;
      }
      function ku() {
        var t, r, o;
        ur.point = function(l, u) {
          l *= K;
          var p = Math.cos(u *= K);
          t = p * Math.cos(l), r = p * Math.sin(l), o = Math.sin(u), ur.point = a, Wo(t, r, o);
        };
        function a(l, u) {
          l *= K;
          var p = Math.cos(u *= K), c = p * Math.cos(l), f = p * Math.sin(l), b = Math.sin(u), _ = Math.atan2(Math.sqrt((_ = r * b - o * f) * _ + (_ = o * c - t * b) * _ + (_ = t * f - r * c) * _), t * c + r * f + o * b);
          Ba += _, Tr += _ * (t + (t = c)), Lr += _ * (r + (r = f)), hr += _ * (o + (o = b)), Wo(t, r, o);
        }
      }
      function xu() {
        ur.point = ls;
      }
      function kh() {
        var t, r, o, a, l;
        ur.point = function(p, c) {
          t = p, r = c, ur.point = u, p *= K;
          var f = Math.cos(c *= K);
          o = f * Math.cos(p), a = f * Math.sin(p), l = Math.sin(c), Wo(o, a, l);
        }, ur.lineEnd = function() {
          u(t, r), ur.lineEnd = xu, ur.point = ls;
        };
        function u(p, c) {
          p *= K;
          var f = Math.cos(c *= K), b = f * Math.cos(p), _ = f * Math.sin(p), x = Math.sin(c), E = a * x - l * _, P = l * b - o * x, W = o * _ - a * b, O = Math.sqrt(E * E + P * P + W * W), N = o * b + a * _ + l * x, I = O && -re(N) / O, Y = Math.atan2(O, N);
          wo += I * E, ko += I * P, Nr += I * W, Ba += Y, Tr += Y * (o + (o = b)), Lr += Y * (a + (a = _)), hr += Y * (l + (l = x)), Wo(o, a, l);
        }
      }
      function Eu(t, r) {
        function o(a, l) {
          return a = t(a, l), r(a[0], a[1]);
        }
        return t.invert && r.invert && (o.invert = function(a, l) {
          return a = r.invert(a, l), a && t.invert(a[0], a[1]);
        }), o;
      }
      function Yo() {
        return !0;
      }
      function Su(t, r, o, a, l) {
        var u = [], p = [];
        if (t.forEach(function(O) {
          if (!((N = O.length - 1) <= 0)) {
            var N, I = O[0], Y = O[N];
            if (ja(I, Y)) {
              l.lineStart();
              for (var q = 0; q < N; ++q) l.point((I = O[q])[0], I[1]);
              l.lineEnd();
              return;
            }
            var B = new Ha(I, O, null, !0), ct = new Ha(I, null, B, !1);
            B.o = ct, u.push(B), p.push(ct), B = new Ha(Y, O, null, !1), ct = new Ha(Y, null, B, !0), B.o = ct, u.push(B), p.push(ct);
          }
        }), p.sort(r), Cu(u), Cu(p), !!u.length) {
          for (var c = 0, f = o, b = p.length; c < b; ++c)
            p[c].e = f = !f;
          for (var _ = u[0], x, E; ; ) {
            for (var P = _, W = !0; P.v; ) if ((P = P.n) === _) return;
            x = P.z, l.lineStart();
            do {
              if (P.v = P.o.v = !0, P.e) {
                if (W)
                  for (var c = 0, b = x.length; c < b; ++c) l.point((E = x[c])[0], E[1]);
                else
                  a(P.x, P.n.x, 1, l);
                P = P.n;
              } else {
                if (W) {
                  x = P.p.z;
                  for (var c = x.length - 1; c >= 0; --c) l.point((E = x[c])[0], E[1]);
                } else
                  a(P.x, P.p.x, -1, l);
                P = P.p;
              }
              P = P.o, x = P.z, W = !W;
            } while (!P.v);
            l.lineEnd();
          }
        }
      }
      function Cu(t) {
        if (r = t.length) {
          for (var r, o = 0, a = t[0], l; ++o < r; )
            a.n = l = t[o], l.p = a, a = l;
          a.n = l = t[0], l.p = a;
        }
      }
      function Ha(t, r, o, a) {
        this.x = t, this.z = r, this.o = o, this.e = a, this.v = !1, this.n = this.p = null;
      }
      function Ou(t, r, o, a) {
        return function(l, u) {
          var p = r(u), c = l.invert(a[0], a[1]), f = {
            point: b,
            lineStart: x,
            lineEnd: E,
            polygonStart: function() {
              f.point = q, f.lineStart = B, f.lineEnd = ct, P = [], I = [];
            },
            polygonEnd: function() {
              f.point = b, f.lineStart = x, f.lineEnd = E, P = n.merge(P);
              var ut = Dh(c, I);
              P.length ? (N || (u.polygonStart(), N = !0), Su(P, Eh, ut, o, u)) : ut && (N || (u.polygonStart(), N = !0), u.lineStart(), o(null, null, 1, u), u.lineEnd()), N && (u.polygonEnd(), N = !1), P = I = null;
            },
            sphere: function() {
              u.polygonStart(), u.lineStart(), o(null, null, 1, u), u.lineEnd(), u.polygonEnd();
            }
          };
          function b(ut, st) {
            var rt = l(ut, st);
            t(ut = rt[0], st = rt[1]) && u.point(ut, st);
          }
          function _(ut, st) {
            var rt = l(ut, st);
            p.point(rt[0], rt[1]);
          }
          function x() {
            f.point = _, p.lineStart();
          }
          function E() {
            f.point = b, p.lineEnd();
          }
          var P, W = Du(), O = r(W), N = !1, I, Y;
          function q(ut, st) {
            Y.push([ut, st]);
            var rt = l(ut, st);
            O.point(rt[0], rt[1]);
          }
          function B() {
            O.lineStart(), Y = [];
          }
          function ct() {
            q(Y[0][0], Y[0][1]), O.lineEnd();
            var ut = O.clean(), st = W.buffer(), rt, wt = st.length;
            if (Y.pop(), I.push(Y), Y = null, !!wt) {
              if (ut & 1) {
                rt = st[0];
                var wt = rt.length - 1, Ct = -1, Vt;
                if (wt > 0) {
                  for (N || (u.polygonStart(), N = !0), u.lineStart(); ++Ct < wt; ) u.point((Vt = rt[Ct])[0], Vt[1]);
                  u.lineEnd();
                }
                return;
              }
              wt > 1 && ut & 2 && st.push(st.pop().concat(st.shift())), P.push(st.filter(xh));
            }
          }
          return f;
        };
      }
      function xh(t) {
        return t.length > 1;
      }
      function Du() {
        var t = [], r;
        return {
          lineStart: function() {
            t.push(r = []);
          },
          point: function(o, a) {
            r.push([o, a]);
          },
          lineEnd: Et,
          buffer: function() {
            var o = t;
            return t = [], r = null, o;
          },
          rejoin: function() {
            t.length > 1 && t.push(t.pop().concat(t.shift()));
          }
        };
      }
      function Eh(t, r) {
        return ((t = t.x)[0] < 0 ? t[1] - ft - et : ft - t[1]) - ((r = r.x)[0] < 0 ? r[1] - ft - et : ft - r[1]);
      }
      var Mu = Ou(Yo, Sh, Oh, [-Ot, -Ot / 2]);
      function Sh(t) {
        var r = NaN, o = NaN, a = NaN, l;
        return {
          lineStart: function() {
            t.lineStart(), l = 1;
          },
          point: function(u, p) {
            var c = u > 0 ? Ot : -Ot, f = M(u - r);
            M(f - Ot) < et ? (t.point(r, o = (o + p) / 2 > 0 ? ft : -ft), t.point(a, o), t.lineEnd(), t.lineStart(), t.point(c, o), t.point(u, o), l = 0) : a !== c && f >= Ot && (M(r - a) < et && (r -= a * et), M(u - c) < et && (u -= c * et), o = Ch(r, o, u, p), t.point(a, o), t.lineEnd(), t.lineStart(), t.point(c, o), l = 0), t.point(r = u, o = p), a = c;
          },
          lineEnd: function() {
            t.lineEnd(), r = o = NaN;
          },
          clean: function() {
            return 2 - l;
          }
        };
      }
      function Ch(t, r, o, a) {
        var l, u, p = Math.sin(t - o);
        return M(p) > et ? Math.atan((Math.sin(r) * (u = Math.cos(a)) * Math.sin(o) - Math.sin(a) * (l = Math.cos(r)) * Math.sin(t)) / (l * u * p)) : (r + a) / 2;
      }
      function Oh(t, r, o, a) {
        var l;
        if (t == null)
          l = o * ft, a.point(-Ot, l), a.point(0, l), a.point(Ot, l), a.point(Ot, 0), a.point(Ot, -l), a.point(0, -l), a.point(-Ot, -l), a.point(-Ot, 0), a.point(-Ot, l);
        else if (M(t[0] - r[0]) > et) {
          var u = t[0] < r[0] ? Ot : -Ot;
          l = o * u / 2, a.point(-u, l), a.point(0, l), a.point(u, l);
        } else
          a.point(r[0], r[1]);
      }
      function Dh(t, r) {
        var o = t[0], a = t[1], l = [Math.sin(o), -Math.cos(o), 0], u = 0, p = 0;
        Xr.reset();
        for (var c = 0, f = r.length; c < f; ++c) {
          var b = r[c], _ = b.length;
          if (_)
            for (var x = b[0], E = x[0], P = x[1] / 2 + Ot / 4, W = Math.sin(P), O = Math.cos(P), N = 1; ; ) {
              N === _ && (N = 0), t = b[N];
              var I = t[0], Y = t[1] / 2 + Ot / 4, q = Math.sin(Y), B = Math.cos(Y), ct = I - E, ut = ct >= 0 ? 1 : -1, st = ut * ct, rt = st > Ot, wt = W * q;
              if (Xr.add(Math.atan2(wt * ut * Math.sin(st), O * B + wt * Math.cos(st))), u += rt ? ct + ut * de : ct, rt ^ E >= o ^ I >= o) {
                var Ct = vo(Qr(x), Qr(t));
                za(Ct);
                var Vt = vo(l, Ct);
                za(Vt);
                var Pt = (rt ^ ct >= 0 ? -1 : 1) * we(Vt[2]);
                (a > Pt || a === Pt && (Ct[0] || Ct[1])) && (p += rt ^ ct >= 0 ? 1 : -1);
              }
              if (!N++) break;
              E = I, W = q, O = B, x = t;
            }
        }
        return (u < -et || u < et && Xr < -et) ^ p & 1;
      }
      function Mh(t) {
        var r = Math.cos(t), o = r > 0, a = M(r) > et, l = hs(t, 6 * K);
        return Ou(u, p, l, o ? [0, -t] : [-Ot, t - Ot]);
        function u(b, _) {
          return Math.cos(b) * Math.cos(_) > r;
        }
        function p(b) {
          var _, x, E, P, W;
          return {
            lineStart: function() {
              P = E = !1, W = 1;
            },
            point: function(O, N) {
              var I = [O, N], Y, q = u(O, N), B = o ? q ? 0 : f(O, N) : q ? f(O + (O < 0 ? Ot : -Ot), N) : 0;
              if (!_ && (P = E = q) && b.lineStart(), q !== E && (Y = c(_, I), (ja(_, Y) || ja(I, Y)) && (I[0] += et, I[1] += et, q = u(I[0], I[1]))), q !== E)
                W = 0, q ? (b.lineStart(), Y = c(I, _), b.point(Y[0], Y[1])) : (Y = c(_, I), b.point(Y[0], Y[1]), b.lineEnd()), _ = Y;
              else if (a && _ && o ^ q) {
                var ct;
                !(B & x) && (ct = c(I, _, !0)) && (W = 0, o ? (b.lineStart(), b.point(ct[0][0], ct[0][1]), b.point(ct[1][0], ct[1][1]), b.lineEnd()) : (b.point(ct[1][0], ct[1][1]), b.lineEnd(), b.lineStart(), b.point(ct[0][0], ct[0][1])));
              }
              q && (!_ || !ja(_, I)) && b.point(I[0], I[1]), _ = I, E = q, x = B;
            },
            lineEnd: function() {
              E && b.lineEnd(), _ = null;
            },
            clean: function() {
              return W | (P && E) << 1;
            }
          };
        }
        function c(b, _, x) {
          var E = Qr(b), P = Qr(_), W = [1, 0, 0], O = vo(E, P), N = Fa(O, O), I = O[0], Y = N - I * I;
          if (!Y) return !x && b;
          var q = r * N / Y, B = -r * I / Y, ct = vo(W, O), ut = qa(W, q), st = qa(O, B);
          ss(ut, st);
          var rt = ct, wt = Fa(ut, rt), Ct = Fa(rt, rt), Vt = wt * wt - Ct * (Fa(ut, ut) - 1);
          if (!(Vt < 0)) {
            var Pt = Math.sqrt(Vt), qt = qa(rt, (-wt - Pt) / Ct);
            if (ss(qt, ut), qt = Ua(qt), !x) return qt;
            var ht = b[0], xt = _[0], Rt = b[1], mt = _[1], Dt;
            xt < ht && (Dt = ht, ht = xt, xt = Dt);
            var Xt = xt - ht, fe = M(Xt - Ot) < et, _e = fe || Xt < et;
            if (!fe && mt < Rt && (Dt = Rt, Rt = mt, mt = Dt), _e ? fe ? Rt + mt > 0 ^ qt[1] < (M(qt[0] - ht) < et ? Rt : mt) : Rt <= qt[1] && qt[1] <= mt : Xt > Ot ^ (ht <= qt[0] && qt[0] <= xt)) {
              var Ne = qa(rt, (-wt + Pt) / Ct);
              return ss(Ne, ut), [qt, Ua(Ne)];
            }
          }
        }
        function f(b, _) {
          var x = o ? t : Ot - t, E = 0;
          return b < -x ? E |= 1 : b > x && (E |= 2), _ < -x ? E |= 4 : _ > x && (E |= 8), E;
        }
      }
      function Ru(t, r, o, a) {
        return function(l) {
          var u = l.a, p = l.b, c = u.x, f = u.y, b = p.x, _ = p.y, x = 0, E = 1, P = b - c, W = _ - f, O;
          if (O = t - c, !(!P && O > 0)) {
            if (O /= P, P < 0) {
              if (O < x) return;
              O < E && (E = O);
            } else if (P > 0) {
              if (O > E) return;
              O > x && (x = O);
            }
            if (O = o - c, !(!P && O < 0)) {
              if (O /= P, P < 0) {
                if (O > E) return;
                O > x && (x = O);
              } else if (P > 0) {
                if (O < x) return;
                O < E && (E = O);
              }
              if (O = r - f, !(!W && O > 0)) {
                if (O /= W, W < 0) {
                  if (O < x) return;
                  O < E && (E = O);
                } else if (W > 0) {
                  if (O > E) return;
                  O > x && (x = O);
                }
                if (O = a - f, !(!W && O < 0)) {
                  if (O /= W, W < 0) {
                    if (O > E) return;
                    O > x && (x = O);
                  } else if (W > 0) {
                    if (O < x) return;
                    O < E && (E = O);
                  }
                  return x > 0 && (l.a = {
                    x: c + x * P,
                    y: f + x * W
                  }), E < 1 && (l.b = {
                    x: c + E * P,
                    y: f + E * W
                  }), l;
                }
              }
            }
          }
        };
      }
      var Va = 1e9;
      n.geo.clipExtent = function() {
        var t, r, o, a, l, u, p = {
          stream: function(c) {
            return l && (l.valid = !1), l = u(c), l.valid = !0, l;
          },
          extent: function(c) {
            return arguments.length ? (u = Tu(t = +c[0][0], r = +c[0][1], o = +c[1][0], a = +c[1][1]), l && (l.valid = !1, l = null), p) : [[t, r], [o, a]];
          }
        };
        return p.extent([[0, 0], [960, 500]]);
      };
      function Tu(t, r, o, a) {
        return function(c) {
          var f = c, b = Du(), _ = Ru(t, r, o, a), x, E, P, W = {
            point: Y,
            lineStart: Vt,
            lineEnd: Pt,
            polygonStart: function() {
              c = b, x = [], E = [], Ct = !0;
            },
            polygonEnd: function() {
              c = f, x = n.merge(x);
              var ht = O([t, a]), xt = Ct && ht, Rt = x.length;
              (xt || Rt) && (c.polygonStart(), xt && (c.lineStart(), N(null, null, 1, c), c.lineEnd()), Rt && Su(x, u, ht, N, c), c.polygonEnd()), x = E = P = null;
            }
          };
          function O(ht) {
            for (var xt = 0, Rt = E.length, mt = ht[1], Dt = 0; Dt < Rt; ++Dt)
              for (var Xt = 1, fe = E[Dt], _e = fe.length, Ne = fe[0], Be; Xt < _e; ++Xt)
                Be = fe[Xt], Ne[1] <= mt ? Be[1] > mt && Kt(Ne, Be, ht) > 0 && ++xt : Be[1] <= mt && Kt(Ne, Be, ht) < 0 && --xt, Ne = Be;
            return xt !== 0;
          }
          function N(ht, xt, Rt, mt) {
            var Dt = 0, Xt = 0;
            if (ht == null || (Dt = l(ht, Rt)) !== (Xt = l(xt, Rt)) || p(ht, xt) < 0 ^ Rt > 0)
              do
                mt.point(Dt === 0 || Dt === 3 ? t : o, Dt > 1 ? a : r);
              while ((Dt = (Dt + Rt + 4) % 4) !== Xt);
            else
              mt.point(xt[0], xt[1]);
          }
          function I(ht, xt) {
            return t <= ht && ht <= o && r <= xt && xt <= a;
          }
          function Y(ht, xt) {
            I(ht, xt) && c.point(ht, xt);
          }
          var q, B, ct, ut, st, rt, wt, Ct;
          function Vt() {
            W.point = qt, E && E.push(P = []), wt = !0, rt = !1, ut = st = NaN;
          }
          function Pt() {
            x && (qt(q, B), ct && rt && b.rejoin(), x.push(b.buffer())), W.point = Y, rt && c.lineEnd();
          }
          function qt(ht, xt) {
            ht = Math.max(-Va, Math.min(Va, ht)), xt = Math.max(-Va, Math.min(Va, xt));
            var Rt = I(ht, xt);
            if (E && P.push([ht, xt]), wt)
              q = ht, B = xt, ct = Rt, wt = !1, Rt && (c.lineStart(), c.point(ht, xt));
            else if (Rt && rt) c.point(ht, xt);
            else {
              var mt = {
                a: {
                  x: ut,
                  y: st
                },
                b: {
                  x: ht,
                  y: xt
                }
              };
              _(mt) ? (rt || (c.lineStart(), c.point(mt.a.x, mt.a.y)), c.point(mt.b.x, mt.b.y), Rt || c.lineEnd(), Ct = !1) : Rt && (c.lineStart(), c.point(ht, xt), Ct = !1);
            }
            ut = ht, st = xt, rt = Rt;
          }
          return W;
        };
        function l(c, f) {
          return M(c[0] - t) < et ? f > 0 ? 0 : 3 : M(c[0] - o) < et ? f > 0 ? 2 : 1 : M(c[1] - r) < et ? f > 0 ? 1 : 0 : f > 0 ? 3 : 2;
        }
        function u(c, f) {
          return p(c.x, f.x);
        }
        function p(c, f) {
          var b = l(c, 1), _ = l(f, 1);
          return b !== _ ? b - _ : b === 0 ? f[1] - c[1] : b === 1 ? c[0] - f[0] : b === 2 ? c[1] - f[1] : f[0] - c[0];
        }
      }
      function us(t) {
        var r = 0, o = Ot / 3, a = ps(t), l = a(r, o);
        return l.parallels = function(u) {
          return arguments.length ? a(r = u[0] * Ot / 180, o = u[1] * Ot / 180) : [r / Ot * 180, o / Ot * 180];
        }, l;
      }
      function Lu(t, r) {
        var o = Math.sin(t), a = (o + Math.sin(r)) / 2, l = 1 + o * (2 * a - o), u = Math.sqrt(l) / a;
        function p(c, f) {
          var b = Math.sqrt(l - 2 * a * Math.sin(f)) / a;
          return [b * Math.sin(c *= a), u - b * Math.cos(c)];
        }
        return p.invert = function(c, f) {
          var b = u - f;
          return [Math.atan2(c, b) / a, we((l - (c * c + b * b) * a * a) / (2 * a))];
        }, p;
      }
      (n.geo.conicEqualArea = function() {
        return us(Lu);
      }).raw = Lu, n.geo.albers = function() {
        return n.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
      }, n.geo.albersUsa = function() {
        var t = n.geo.albers(), r = n.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), o = n.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), a, l = {
          point: function(b, _) {
            a = [b, _];
          }
        }, u, p, c;
        function f(b) {
          var _ = b[0], x = b[1];
          return a = null, u(_, x), a || (p(_, x), a) || c(_, x), a;
        }
        return f.invert = function(b) {
          var _ = t.scale(), x = t.translate(), E = (b[0] - x[0]) / _, P = (b[1] - x[1]) / _;
          return (P >= 0.12 && P < 0.234 && E >= -0.425 && E < -0.214 ? r : P >= 0.166 && P < 0.234 && E >= -0.214 && E < -0.115 ? o : t).invert(b);
        }, f.stream = function(b) {
          var _ = t.stream(b), x = r.stream(b), E = o.stream(b);
          return {
            point: function(P, W) {
              _.point(P, W), x.point(P, W), E.point(P, W);
            },
            sphere: function() {
              _.sphere(), x.sphere(), E.sphere();
            },
            lineStart: function() {
              _.lineStart(), x.lineStart(), E.lineStart();
            },
            lineEnd: function() {
              _.lineEnd(), x.lineEnd(), E.lineEnd();
            },
            polygonStart: function() {
              _.polygonStart(), x.polygonStart(), E.polygonStart();
            },
            polygonEnd: function() {
              _.polygonEnd(), x.polygonEnd(), E.polygonEnd();
            }
          };
        }, f.precision = function(b) {
          return arguments.length ? (t.precision(b), r.precision(b), o.precision(b), f) : t.precision();
        }, f.scale = function(b) {
          return arguments.length ? (t.scale(b), r.scale(b * 0.35), o.scale(b), f.translate(t.translate())) : t.scale();
        }, f.translate = function(b) {
          if (!arguments.length) return t.translate();
          var _ = t.scale(), x = +b[0], E = +b[1];
          return u = t.translate(b).clipExtent([[x - 0.455 * _, E - 0.238 * _], [x + 0.455 * _, E + 0.238 * _]]).stream(l).point, p = r.translate([x - 0.307 * _, E + 0.201 * _]).clipExtent([[x - 0.425 * _ + et, E + 0.12 * _ + et], [x - 0.214 * _ - et, E + 0.234 * _ - et]]).stream(l).point, c = o.translate([x - 0.205 * _, E + 0.212 * _]).clipExtent([[x - 0.214 * _ + et, E + 0.166 * _ + et], [x - 0.115 * _ - et, E + 0.234 * _ - et]]).stream(l).point, f;
        }, f.scale(1070);
      };
      var cs, ds, Ar = {
        point: Et,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: function() {
          ds = 0, Ar.lineStart = Rh;
        },
        polygonEnd: function() {
          Ar.lineStart = Ar.lineEnd = Ar.point = Et, cs += M(ds / 2);
        }
      };
      function Rh() {
        var t, r, o, a;
        Ar.point = function(u, p) {
          Ar.point = l, t = o = u, r = a = p;
        };
        function l(u, p) {
          ds += a * u - o * p, o = u, a = p;
        }
        Ar.lineEnd = function() {
          l(t, r);
        };
      }
      var Wa, Ya, Ga, Ka, Th = {
        point: Lh,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: Et,
        polygonEnd: Et
      };
      function Lh(t, r) {
        t < Wa && (Wa = t), t > Ga && (Ga = t), r < Ya && (Ya = r), r > Ka && (Ka = r);
      }
      function Nh() {
        var t = Nu(4.5), r = [], o = {
          point: a,
          lineStart: function() {
            o.point = l;
          },
          lineEnd: p,
          polygonStart: function() {
            o.lineEnd = c;
          },
          polygonEnd: function() {
            o.lineEnd = p, o.point = a;
          },
          pointRadius: function(f) {
            return t = Nu(f), o;
          },
          result: function() {
            if (r.length) {
              var f = r.join("");
              return r = [], f;
            }
          }
        };
        function a(f, b) {
          r.push("M", f, ",", b, t);
        }
        function l(f, b) {
          r.push("M", f, ",", b), o.point = u;
        }
        function u(f, b) {
          r.push("L", f, ",", b);
        }
        function p() {
          o.point = a;
        }
        function c() {
          r.push("Z");
        }
        return o;
      }
      function Nu(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var cr = {
        point: to,
        lineStart: Au,
        lineEnd: Pu,
        polygonStart: function() {
          cr.lineStart = Ah;
        },
        polygonEnd: function() {
          cr.point = to, cr.lineStart = Au, cr.lineEnd = Pu;
        }
      };
      function to(t, r) {
        Jr += t, Zr += r, ++Er;
      }
      function Au() {
        var t, r;
        cr.point = function(a, l) {
          cr.point = o, to(t = a, r = l);
        };
        function o(a, l) {
          var u = a - t, p = l - r, c = Math.sqrt(u * u + p * p);
          Tr += c * (t + a) / 2, Lr += c * (r + l) / 2, hr += c, to(t = a, r = l);
        }
      }
      function Pu() {
        cr.point = to;
      }
      function Ah() {
        var t, r, o, a;
        cr.point = function(u, p) {
          cr.point = l, to(t = o = u, r = a = p);
        };
        function l(u, p) {
          var c = u - o, f = p - a, b = Math.sqrt(c * c + f * f);
          Tr += b * (o + u) / 2, Lr += b * (a + p) / 2, hr += b, b = a * u - o * p, wo += b * (o + u), ko += b * (a + p), Nr += b * 3, to(o = u, a = p);
        }
        cr.lineEnd = function() {
          l(t, r);
        };
      }
      function Ph(t) {
        var r = 4.5, o = {
          point: a,
          lineStart: function() {
            o.point = l;
          },
          lineEnd: p,
          polygonStart: function() {
            o.lineEnd = c;
          },
          polygonEnd: function() {
            o.lineEnd = p, o.point = a;
          },
          pointRadius: function(f) {
            return r = f, o;
          },
          result: Et
        };
        function a(f, b) {
          t.moveTo(f + r, b), t.arc(f, b, r, 0, de);
        }
        function l(f, b) {
          t.moveTo(f, b), o.point = u;
        }
        function u(f, b) {
          t.lineTo(f, b);
        }
        function p() {
          o.point = a;
        }
        function c() {
          t.closePath();
        }
        return o;
      }
      function $u(t) {
        var r = 0.5, o = Math.cos(30 * K), a = 16;
        function l(f) {
          return (a ? p : u)(f);
        }
        function u(f) {
          return Fu(f, function(b, _) {
            b = t(b, _), f.point(b[0], b[1]);
          });
        }
        function p(f) {
          var b, _, x, E, P, W, O, N, I, Y, q, B, ct = {
            point: ut,
            lineStart: st,
            lineEnd: wt,
            polygonStart: function() {
              f.polygonStart(), ct.lineStart = Ct;
            },
            polygonEnd: function() {
              f.polygonEnd(), ct.lineStart = st;
            }
          };
          function ut(qt, ht) {
            qt = t(qt, ht), f.point(qt[0], qt[1]);
          }
          function st() {
            N = NaN, ct.point = rt, f.lineStart();
          }
          function rt(qt, ht) {
            var xt = Qr([qt, ht]), Rt = t(qt, ht);
            c(N, I, O, Y, q, B, N = Rt[0], I = Rt[1], O = qt, Y = xt[0], q = xt[1], B = xt[2], a, f), f.point(N, I);
          }
          function wt() {
            ct.point = ut, f.lineEnd();
          }
          function Ct() {
            st(), ct.point = Vt, ct.lineEnd = Pt;
          }
          function Vt(qt, ht) {
            rt(b = qt, ht), _ = N, x = I, E = Y, P = q, W = B, ct.point = rt;
          }
          function Pt() {
            c(N, I, O, Y, q, B, _, x, b, E, P, W, a, f), ct.lineEnd = wt, wt();
          }
          return ct;
        }
        function c(f, b, _, x, E, P, W, O, N, I, Y, q, B, ct) {
          var ut = W - f, st = O - b, rt = ut * ut + st * st;
          if (rt > 4 * r && B--) {
            var wt = x + I, Ct = E + Y, Vt = P + q, Pt = Math.sqrt(wt * wt + Ct * Ct + Vt * Vt), qt = Math.asin(Vt /= Pt), ht = M(M(Vt) - 1) < et || M(_ - N) < et ? (_ + N) / 2 : Math.atan2(Ct, wt), xt = t(ht, qt), Rt = xt[0], mt = xt[1], Dt = Rt - f, Xt = mt - b, fe = st * Dt - ut * Xt;
            (fe * fe / rt > r || M((ut * Dt + st * Xt) / rt - 0.5) > 0.3 || x * I + E * Y + P * q < o) && (c(f, b, _, x, E, P, Rt, mt, ht, wt /= Pt, Ct /= Pt, Vt, B, ct), ct.point(Rt, mt), c(Rt, mt, ht, wt, Ct, Vt, W, O, N, I, Y, q, B, ct));
          }
        }
        return l.precision = function(f) {
          return arguments.length ? (a = (r = f * f) > 0 && 16, l) : Math.sqrt(r);
        }, l;
      }
      n.geo.path = function() {
        var t = 4.5, r, o, a, l, u;
        function p(f) {
          return f && (typeof t == "function" && l.pointRadius(+t.apply(this, arguments)), (!u || !u.valid) && (u = a(l)), n.geo.stream(f, u)), l.result();
        }
        p.area = function(f) {
          return cs = 0, n.geo.stream(f, a(Ar)), cs;
        }, p.centroid = function(f) {
          return Jr = Zr = Er = Tr = Lr = hr = wo = ko = Nr = 0, n.geo.stream(f, a(cr)), Nr ? [wo / Nr, ko / Nr] : hr ? [Tr / hr, Lr / hr] : Er ? [Jr / Er, Zr / Er] : [NaN, NaN];
        }, p.bounds = function(f) {
          return Ga = Ka = -(Wa = Ya = 1 / 0), n.geo.stream(f, a(Th)), [[Wa, Ya], [Ga, Ka]];
        }, p.projection = function(f) {
          return arguments.length ? (a = (r = f) ? f.stream || $h(f) : bt, c()) : r;
        }, p.context = function(f) {
          return arguments.length ? (l = (o = f) == null ? new Nh() : new Ph(f), typeof t != "function" && l.pointRadius(t), c()) : o;
        }, p.pointRadius = function(f) {
          return arguments.length ? (t = typeof f == "function" ? f : (l.pointRadius(+f), +f), p) : t;
        };
        function c() {
          return u = null, p;
        }
        return p.projection(n.geo.albersUsa()).context(null);
      };
      function $h(t) {
        var r = $u(function(o, a) {
          return t([o * tt, a * tt]);
        });
        return function(o) {
          return qu(r(o));
        };
      }
      n.geo.transform = function(t) {
        return {
          stream: function(r) {
            var o = new Iu(r);
            for (var a in t) o[a] = t[a];
            return o;
          }
        };
      };
      function Iu(t) {
        this.stream = t;
      }
      Iu.prototype = {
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
      function Fu(t, r) {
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
      n.geo.projection = Pr, n.geo.projectionMutator = ps;
      function Pr(t) {
        return ps(function() {
          return t;
        })();
      }
      function ps(t) {
        var r, o, a, l = $u(function(rt, wt) {
          return rt = r(rt, wt), [rt[0] * u + P, W - rt[1] * u];
        }), u = 150, p = 480, c = 250, f = 0, b = 0, _ = 0, x = 0, E = 0, P, W, O = Mu, N = bt, I = null, Y = null, q;
        function B(rt) {
          return rt = a(rt[0] * K, rt[1] * K), [rt[0] * u + P, W - rt[1] * u];
        }
        function ct(rt) {
          return rt = a.invert((rt[0] - P) / u, (W - rt[1]) / u), rt && [rt[0] * tt, rt[1] * tt];
        }
        B.stream = function(rt) {
          return q && (q.valid = !1), q = qu(O(o, l(N(rt)))), q.valid = !0, q;
        }, B.clipAngle = function(rt) {
          return arguments.length ? (O = rt == null ? (I = rt, Mu) : Mh((I = +rt) * K), st()) : I;
        }, B.clipExtent = function(rt) {
          return arguments.length ? (Y = rt, N = rt ? Tu(rt[0][0], rt[0][1], rt[1][0], rt[1][1]) : bt, st()) : Y;
        }, B.scale = function(rt) {
          return arguments.length ? (u = +rt, ut()) : u;
        }, B.translate = function(rt) {
          return arguments.length ? (p = +rt[0], c = +rt[1], ut()) : [p, c];
        }, B.center = function(rt) {
          return arguments.length ? (f = rt[0] % 360 * K, b = rt[1] % 360 * K, ut()) : [f * tt, b * tt];
        }, B.rotate = function(rt) {
          return arguments.length ? (_ = rt[0] % 360 * K, x = rt[1] % 360 * K, E = rt.length > 2 ? rt[2] % 360 * K : 0, ut()) : [_ * tt, x * tt, E * tt];
        }, n.rebind(B, l, "precision");
        function ut() {
          a = Eu(o = fs(_, x, E), r);
          var rt = r(f, b);
          return P = p - rt[0] * u, W = c + rt[1] * u, st();
        }
        function st() {
          return q && (q.valid = !1, q = null), B;
        }
        return function() {
          return r = t.apply(this, arguments), B.invert = r.invert && ct, ut();
        };
      }
      function qu(t) {
        return Fu(t, function(r, o) {
          t.point(r * K, o * K);
        });
      }
      function Go(t, r) {
        return [t, r];
      }
      (n.geo.equirectangular = function() {
        return Pr(Go);
      }).raw = Go.invert = Go, n.geo.rotation = function(t) {
        t = fs(t[0] % 360 * K, t[1] * K, t.length > 2 ? t[2] * K : 0);
        function r(o) {
          return o = t(o[0] * K, o[1] * K), o[0] *= tt, o[1] *= tt, o;
        }
        return r.invert = function(o) {
          return o = t.invert(o[0] * K, o[1] * K), o[0] *= tt, o[1] *= tt, o;
        }, r;
      };
      function zu(t, r) {
        return [t > Ot ? t - de : t < -Ot ? t + de : t, r];
      }
      zu.invert = Go;
      function fs(t, r, o) {
        return t ? r || o ? Eu(ju(t), Bu(r, o)) : ju(t) : r || o ? Bu(r, o) : zu;
      }
      function Uu(t) {
        return function(r, o) {
          return r += t, [r > Ot ? r - de : r < -Ot ? r + de : r, o];
        };
      }
      function ju(t) {
        var r = Uu(t);
        return r.invert = Uu(-t), r;
      }
      function Bu(t, r) {
        var o = Math.cos(t), a = Math.sin(t), l = Math.cos(r), u = Math.sin(r);
        function p(c, f) {
          var b = Math.cos(f), _ = Math.cos(c) * b, x = Math.sin(c) * b, E = Math.sin(f), P = E * o + _ * a;
          return [Math.atan2(x * l - P * u, _ * o - E * a), we(P * l + x * u)];
        }
        return p.invert = function(c, f) {
          var b = Math.cos(f), _ = Math.cos(c) * b, x = Math.sin(c) * b, E = Math.sin(f), P = E * l - x * u;
          return [Math.atan2(x * l + E * u, _ * o + P * a), we(P * o - _ * a)];
        }, p;
      }
      n.geo.circle = function() {
        var t = [0, 0], r, o = 6, a;
        function l() {
          var u = typeof t == "function" ? t.apply(this, arguments) : t, p = fs(-u[0] * K, -u[1] * K, 0).invert, c = [];
          return a(null, null, 1, {
            point: function(f, b) {
              c.push(f = p(f, b)), f[0] *= tt, f[1] *= tt;
            }
          }), {
            type: "Polygon",
            coordinates: [c]
          };
        }
        return l.origin = function(u) {
          return arguments.length ? (t = u, l) : t;
        }, l.angle = function(u) {
          return arguments.length ? (a = hs((r = +u) * K, o * K), l) : r;
        }, l.precision = function(u) {
          return arguments.length ? (a = hs(r * K, (o = +u) * K), l) : o;
        }, l.angle(90);
      };
      function hs(t, r) {
        var o = Math.cos(t), a = Math.sin(t);
        return function(l, u, p, c) {
          var f = p * r;
          l != null ? (l = Hu(o, l), u = Hu(o, u), (p > 0 ? l < u : l > u) && (l += p * de)) : (l = t + p * de, u = t - 0.5 * f);
          for (var b, _ = l; p > 0 ? _ > u : _ < u; _ -= f)
            c.point((b = Ua([o, -a * Math.cos(_), -a * Math.sin(_)]))[0], b[1]);
        };
      }
      function Hu(t, r) {
        var o = Qr(r);
        o[0] -= t, za(o);
        var a = re(-o[1]);
        return ((-o[2] < 0 ? -a : a) + 2 * Math.PI - et) % (2 * Math.PI);
      }
      n.geo.distance = function(t, r) {
        var o = (r[0] - t[0]) * K, a = t[1] * K, l = r[1] * K, u = Math.sin(o), p = Math.cos(o), c = Math.sin(a), f = Math.cos(a), b = Math.sin(l), _ = Math.cos(l), x;
        return Math.atan2(Math.sqrt((x = _ * u) * x + (x = f * b - c * _ * p) * x), c * b + f * _ * p);
      }, n.geo.graticule = function() {
        var t, r, o, a, l, u, p, c, f = 10, b = f, _ = 90, x = 360, E, P, W, O, N = 2.5;
        function I() {
          return {
            type: "MultiLineString",
            coordinates: Y()
          };
        }
        function Y() {
          return n.range(Math.ceil(a / _) * _, o, _).map(W).concat(n.range(Math.ceil(c / x) * x, p, x).map(O)).concat(n.range(Math.ceil(r / f) * f, t, f).filter(function(q) {
            return M(q % _) > et;
          }).map(E)).concat(n.range(Math.ceil(u / b) * b, l, b).filter(function(q) {
            return M(q % x) > et;
          }).map(P));
        }
        return I.lines = function() {
          return Y().map(function(q) {
            return {
              type: "LineString",
              coordinates: q
            };
          });
        }, I.outline = function() {
          return {
            type: "Polygon",
            coordinates: [W(a).concat(O(p).slice(1), W(o).reverse().slice(1), O(c).reverse().slice(1))]
          };
        }, I.extent = function(q) {
          return arguments.length ? I.majorExtent(q).minorExtent(q) : I.minorExtent();
        }, I.majorExtent = function(q) {
          return arguments.length ? (a = +q[0][0], o = +q[1][0], c = +q[0][1], p = +q[1][1], a > o && (q = a, a = o, o = q), c > p && (q = c, c = p, p = q), I.precision(N)) : [[a, c], [o, p]];
        }, I.minorExtent = function(q) {
          return arguments.length ? (r = +q[0][0], t = +q[1][0], u = +q[0][1], l = +q[1][1], r > t && (q = r, r = t, t = q), u > l && (q = u, u = l, l = q), I.precision(N)) : [[r, u], [t, l]];
        }, I.step = function(q) {
          return arguments.length ? I.majorStep(q).minorStep(q) : I.minorStep();
        }, I.majorStep = function(q) {
          return arguments.length ? (_ = +q[0], x = +q[1], I) : [_, x];
        }, I.minorStep = function(q) {
          return arguments.length ? (f = +q[0], b = +q[1], I) : [f, b];
        }, I.precision = function(q) {
          return arguments.length ? (N = +q, E = Vu(u, l, 90), P = Wu(r, t, N), W = Vu(c, p, 90), O = Wu(a, o, N), I) : N;
        }, I.majorExtent([[-180, -90 + et], [180, 90 - et]]).minorExtent([[-180, -80 - et], [180, 80 + et]]);
      };
      function Vu(t, r, o) {
        var a = n.range(t, r - et, o).concat(r);
        return function(l) {
          return a.map(function(u) {
            return [l, u];
          });
        };
      }
      function Wu(t, r, o) {
        var a = n.range(t, r - et, o).concat(r);
        return function(l) {
          return a.map(function(u) {
            return [u, l];
          });
        };
      }
      function ms(t) {
        return t.source;
      }
      function gs(t) {
        return t.target;
      }
      n.geo.greatArc = function() {
        var t = ms, r, o = gs, a;
        function l() {
          return {
            type: "LineString",
            coordinates: [r || t.apply(this, arguments), a || o.apply(this, arguments)]
          };
        }
        return l.distance = function() {
          return n.geo.distance(r || t.apply(this, arguments), a || o.apply(this, arguments));
        }, l.source = function(u) {
          return arguments.length ? (t = u, r = typeof u == "function" ? null : u, l) : t;
        }, l.target = function(u) {
          return arguments.length ? (o = u, a = typeof u == "function" ? null : u, l) : o;
        }, l.precision = function() {
          return arguments.length ? l : 0;
        }, l;
      }, n.geo.interpolate = function(t, r) {
        return Ih(t[0] * K, t[1] * K, r[0] * K, r[1] * K);
      };
      function Ih(t, r, o, a) {
        var l = Math.cos(r), u = Math.sin(r), p = Math.cos(a), c = Math.sin(a), f = l * Math.cos(t), b = l * Math.sin(t), _ = p * Math.cos(o), x = p * Math.sin(o), E = 2 * Math.asin(Math.sqrt(Ue(a - r) + l * p * Ue(o - t))), P = 1 / Math.sin(E), W = E ? function(O) {
          var N = Math.sin(O *= E) * P, I = Math.sin(E - O) * P, Y = I * f + N * _, q = I * b + N * x, B = I * u + N * c;
          return [Math.atan2(q, Y) * tt, Math.atan2(B, Math.sqrt(Y * Y + q * q)) * tt];
        } : function() {
          return [t * tt, r * tt];
        };
        return W.distance = E, W;
      }
      n.geo.length = function(t) {
        return bs = 0, n.geo.stream(t, xo), bs;
      };
      var bs, xo = {
        sphere: Et,
        point: Et,
        lineStart: Fh,
        lineEnd: Et,
        polygonStart: Et,
        polygonEnd: Et
      };
      function Fh() {
        var t, r, o;
        xo.point = function(l, u) {
          t = l * K, r = Math.sin(u *= K), o = Math.cos(u), xo.point = a;
        }, xo.lineEnd = function() {
          xo.point = xo.lineEnd = Et;
        };
        function a(l, u) {
          var p = Math.sin(u *= K), c = Math.cos(u), f = M((l *= K) - t), b = Math.cos(f);
          bs += Math.atan2(Math.sqrt((f = c * Math.sin(f)) * f + (f = o * p - r * c * b) * f), r * p + o * c * b), t = l, r = p, o = c;
        }
      }
      function Ko(t, r) {
        function o(a, l) {
          var u = Math.cos(a), p = Math.cos(l), c = t(u * p);
          return [c * p * Math.sin(a), c * Math.sin(l)];
        }
        return o.invert = function(a, l) {
          var u = Math.sqrt(a * a + l * l), p = r(u), c = Math.sin(p), f = Math.cos(p);
          return [Math.atan2(a * c, u * f), Math.asin(u && l * c / u)];
        }, o;
      }
      var Yu = Ko(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (n.geo.azimuthalEqualArea = function() {
        return Pr(Yu);
      }).raw = Yu;
      var Gu = Ko(function(t) {
        var r = Math.acos(t);
        return r && r / Math.sin(r);
      }, bt);
      (n.geo.azimuthalEquidistant = function() {
        return Pr(Gu);
      }).raw = Gu;
      function Ku(t, r) {
        var o = Math.cos(t), a = function(c) {
          return Math.tan(Ot / 4 + c / 2);
        }, l = t === r ? Math.sin(t) : Math.log(o / Math.cos(r)) / Math.log(a(r) / a(t)), u = o * Math.pow(a(t), l) / l;
        if (!l) return Xa;
        function p(c, f) {
          u > 0 ? f < -ft + et && (f = -ft + et) : f > ft - et && (f = ft - et);
          var b = u / Math.pow(a(f), l);
          return [b * Math.sin(l * c), u - b * Math.cos(l * c)];
        }
        return p.invert = function(c, f) {
          var b = u - f, _ = Ht(l) * Math.sqrt(c * c + b * b);
          return [Math.atan2(c, b) / l, 2 * Math.atan(Math.pow(u / _, 1 / l)) - ft];
        }, p;
      }
      (n.geo.conicConformal = function() {
        return us(Ku);
      }).raw = Ku;
      function Xu(t, r) {
        var o = Math.cos(t), a = t === r ? Math.sin(t) : (o - Math.cos(r)) / (r - t), l = o / a + t;
        if (M(a) < et) return Go;
        function u(p, c) {
          var f = l - c;
          return [f * Math.sin(a * p), l - f * Math.cos(a * p)];
        }
        return u.invert = function(p, c) {
          var f = l - c;
          return [Math.atan2(p, f) / a, l - Ht(a) * Math.sqrt(p * p + f * f)];
        }, u;
      }
      (n.geo.conicEquidistant = function() {
        return us(Xu);
      }).raw = Xu;
      var Qu = Ko(function(t) {
        return 1 / t;
      }, Math.atan);
      (n.geo.gnomonic = function() {
        return Pr(Qu);
      }).raw = Qu;
      function Xa(t, r) {
        return [t, Math.log(Math.tan(Ot / 4 + r / 2))];
      }
      Xa.invert = function(t, r) {
        return [t, 2 * Math.atan(Math.exp(r)) - ft];
      };
      function Ju(t) {
        var r = Pr(t), o = r.scale, a = r.translate, l = r.clipExtent, u;
        return r.scale = function() {
          var p = o.apply(r, arguments);
          return p === r ? u ? r.clipExtent(null) : r : p;
        }, r.translate = function() {
          var p = a.apply(r, arguments);
          return p === r ? u ? r.clipExtent(null) : r : p;
        }, r.clipExtent = function(p) {
          var c = l.apply(r, arguments);
          if (c === r) {
            if (u = p == null) {
              var f = Ot * o(), b = a();
              l([[b[0] - f, b[1] - f], [b[0] + f, b[1] + f]]);
            }
          } else u && (c = null);
          return c;
        }, r.clipExtent(null);
      }
      (n.geo.mercator = function() {
        return Ju(Xa);
      }).raw = Xa;
      var Zu = Ko(function() {
        return 1;
      }, Math.asin);
      (n.geo.orthographic = function() {
        return Pr(Zu);
      }).raw = Zu;
      var tc = Ko(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (n.geo.stereographic = function() {
        return Pr(tc);
      }).raw = tc;
      function ys(t, r) {
        return [Math.log(Math.tan(Ot / 4 + r / 2)), -t];
      }
      ys.invert = function(t, r) {
        return [-r, 2 * Math.atan(Math.exp(t)) - ft];
      }, (n.geo.transverseMercator = function() {
        var t = Ju(ys), r = t.center, o = t.rotate;
        return t.center = function(a) {
          return a ? r([-a[1], a[0]]) : (a = r(), [a[1], -a[0]]);
        }, t.rotate = function(a) {
          return a ? o([a[0], a[1], a.length > 2 ? a[2] + 90 : 90]) : (a = o(), [a[0], a[1], a[2] - 90]);
        }, o([0, 0, 90]);
      }).raw = ys, n.geom = {};
      function Eo(t) {
        return t[0];
      }
      function Xo(t) {
        return t[1];
      }
      n.geom.hull = function(t) {
        var r = Eo, o = Xo;
        if (arguments.length) return a(t);
        function a(l) {
          if (l.length < 3) return [];
          var u = ze(r), p = ze(o), c, f = l.length, b = [], _ = [];
          for (c = 0; c < f; c++)
            b.push([+u.call(this, l[c], c), +p.call(this, l[c], c), c]);
          for (b.sort(qh), c = 0; c < f; c++) _.push([b[c][0], -b[c][1]]);
          var x = ec(b), E = ec(_), P = E[0] === x[0], W = E[E.length - 1] === x[x.length - 1], O = [];
          for (c = x.length - 1; c >= 0; --c) O.push(l[b[x[c]][2]]);
          for (c = +P; c < E.length - W; ++c) O.push(l[b[E[c]][2]]);
          return O;
        }
        return a.x = function(l) {
          return arguments.length ? (r = l, a) : r;
        }, a.y = function(l) {
          return arguments.length ? (o = l, a) : o;
        }, a;
      };
      function ec(t) {
        for (var r = t.length, o = [0, 1], a = 2, l = 2; l < r; l++) {
          for (; a > 1 && Kt(t[o[a - 2]], t[o[a - 1]], t[l]) <= 0; ) --a;
          o[a++] = l;
        }
        return o.slice(0, a);
      }
      function qh(t, r) {
        return t[0] - r[0] || t[1] - r[1];
      }
      n.geom.polygon = function(t) {
        return ie(t, Qa), t;
      };
      var Qa = n.geom.polygon.prototype = [];
      Qa.area = function() {
        for (var t = -1, r = this.length, o, a = this[r - 1], l = 0; ++t < r; )
          o = a, a = this[t], l += o[1] * a[0] - o[0] * a[1];
        return l * 0.5;
      }, Qa.centroid = function(t) {
        var r = -1, o = this.length, a = 0, l = 0, u, p = this[o - 1], c;
        for (arguments.length || (t = -1 / (6 * this.area())); ++r < o; )
          u = p, p = this[r], c = u[0] * p[1] - p[0] * u[1], a += (u[0] + p[0]) * c, l += (u[1] + p[1]) * c;
        return [a * t, l * t];
      }, Qa.clip = function(t) {
        for (var r, o = nc(t), a = -1, l = this.length - nc(this), u, p, c = this[l - 1], f, b, _; ++a < l; ) {
          for (r = t.slice(), t.length = 0, f = this[a], b = r[(p = r.length - o) - 1], u = -1; ++u < p; )
            _ = r[u], _s(_, c, f) ? (_s(b, c, f) || t.push(vs(b, _, c, f)), t.push(_)) : _s(b, c, f) && t.push(vs(b, _, c, f)), b = _;
          o && t.push(t[0]), c = f;
        }
        return t;
      };
      function _s(t, r, o) {
        return (o[0] - r[0]) * (t[1] - r[1]) < (o[1] - r[1]) * (t[0] - r[0]);
      }
      function vs(t, r, o, a) {
        var l = t[0], u = o[0], p = r[0] - l, c = a[0] - u, f = t[1], b = o[1], _ = r[1] - f, x = a[1] - b, E = (c * (f - b) - x * (l - u)) / (x * p - c * _);
        return [l + E * p, f + E * _];
      }
      function nc(t) {
        var r = t[0], o = t[t.length - 1];
        return !(r[0] - o[0] || r[1] - o[1]);
      }
      var So, eo, Co, rc = [], ws, Qo, oc = [];
      function zh() {
        ti(this), this.edge = this.site = this.circle = null;
      }
      function ac(t) {
        var r = rc.pop() || new zh();
        return r.site = t, r;
      }
      function ks(t) {
        Do(t), Co.remove(t), rc.push(t), ti(t);
      }
      function Uh(t) {
        var r = t.circle, o = r.x, a = r.cy, l = {
          x: o,
          y: a
        }, u = t.P, p = t.N, c = [t];
        ks(t);
        for (var f = u; f.circle && M(o - f.circle.x) < et && M(a - f.circle.cy) < et; )
          u = f.P, c.unshift(f), ks(f), f = u;
        c.unshift(f), Do(f);
        for (var b = p; b.circle && M(o - b.circle.x) < et && M(a - b.circle.cy) < et; )
          p = b.N, c.push(b), ks(b), b = p;
        c.push(b), Do(b);
        var _ = c.length, x;
        for (x = 1; x < _; ++x)
          b = c[x], f = c[x - 1], Ja(b.edge, f.site, b.site, l);
        f = c[0], b = c[_ - 1], b.edge = Jo(f.site, b.site, null, l), Oo(f), Oo(b);
      }
      function jh(t) {
        for (var r = t.x, o = t.y, a, l, u, p, c = Co._; c; )
          if (u = ic(c, o) - r, u > et) c = c.L;
          else if (p = r - Bh(c, o), p > et) {
            if (!c.R) {
              a = c;
              break;
            }
            c = c.R;
          } else {
            u > -et ? (a = c.P, l = c) : p > -et ? (a = c, l = c.N) : a = l = c;
            break;
          }
        var f = ac(t);
        if (Co.insert(a, f), !(!a && !l)) {
          if (a === l) {
            Do(a), l = ac(a.site), Co.insert(f, l), f.edge = l.edge = Jo(a.site, f.site), Oo(a), Oo(l);
            return;
          }
          if (!l) {
            f.edge = Jo(a.site, f.site);
            return;
          }
          Do(a), Do(l);
          var b = a.site, _ = b.x, x = b.y, E = t.x - _, P = t.y - x, W = l.site, O = W.x - _, N = W.y - x, I = 2 * (E * N - P * O), Y = E * E + P * P, q = O * O + N * N, B = {
            x: (N * Y - P * q) / I + _,
            y: (E * q - O * Y) / I + x
          };
          Ja(l.edge, b, W, B), f.edge = Jo(b, t, null, B), l.edge = Jo(t, W, null, B), Oo(a), Oo(l);
        }
      }
      function ic(t, r) {
        var o = t.site, a = o.x, l = o.y, u = l - r;
        if (!u) return a;
        var p = t.P;
        if (!p) return -1 / 0;
        o = p.site;
        var c = o.x, f = o.y, b = f - r;
        if (!b) return c;
        var _ = c - a, x = 1 / u - 1 / b, E = _ / b;
        return x ? (-E + Math.sqrt(E * E - 2 * x * (_ * _ / (-2 * b) - f + b / 2 + l - u / 2))) / x + a : (a + c) / 2;
      }
      function Bh(t, r) {
        var o = t.N;
        if (o) return ic(o, r);
        var a = t.site;
        return a.y === r ? a.x : 1 / 0;
      }
      function sc(t) {
        this.site = t, this.edges = [];
      }
      sc.prototype.prepare = function() {
        for (var t = this.edges, r = t.length, o; r--; )
          o = t[r].edge, (!o.b || !o.a) && t.splice(r, 1);
        return t.sort(lc), t.length;
      };
      function Hh(t) {
        for (var r = t[0][0], o = t[1][0], a = t[0][1], l = t[1][1], u, p, c, f, b = eo, _ = b.length, x, E, P, W, O, N; _--; )
          if (x = b[_], !(!x || !x.prepare()))
            for (P = x.edges, W = P.length, E = 0; E < W; )
              N = P[E].end(), c = N.x, f = N.y, O = P[++E % W].start(), u = O.x, p = O.y, (M(c - u) > et || M(f - p) > et) && (P.splice(E, 0, new Za(Gh(x.site, N, M(c - r) < et && l - f > et ? {
                x: r,
                y: M(u - r) < et ? p : l
              } : M(f - l) < et && o - c > et ? {
                x: M(p - l) < et ? u : o,
                y: l
              } : M(c - o) < et && f - a > et ? {
                x: o,
                y: M(u - o) < et ? p : a
              } : M(f - a) < et && c - r > et ? {
                x: M(p - a) < et ? u : r,
                y: a
              } : null), x.site, null)), ++W);
      }
      function lc(t, r) {
        return r.angle - t.angle;
      }
      function Vh() {
        ti(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function Oo(t) {
        var r = t.P, o = t.N;
        if (!(!r || !o)) {
          var a = r.site, l = t.site, u = o.site;
          if (a !== u) {
            var p = l.x, c = l.y, f = a.x - p, b = a.y - c, _ = u.x - p, N = u.y - c, x = 2 * (f * N - b * _);
            if (!(x >= -Wt)) {
              var E = f * f + b * b, P = _ * _ + N * N, W = (N * E - b * P) / x, O = (f * P - _ * E) / x, N = O + c, I = oc.pop() || new Vh();
              I.arc = t, I.site = l, I.x = W + p, I.y = N + Math.sqrt(W * W + O * O), I.cy = N, t.circle = I;
              for (var Y = null, q = Qo._; q; )
                if (I.y < q.y || I.y === q.y && I.x <= q.x)
                  if (q.L) q = q.L;
                  else {
                    Y = q.P;
                    break;
                  }
                else if (q.R) q = q.R;
                else {
                  Y = q;
                  break;
                }
              Qo.insert(Y, I), Y || (ws = I);
            }
          }
        }
      }
      function Do(t) {
        var r = t.circle;
        r && (r.P || (ws = r.N), Qo.remove(r), oc.push(r), ti(r), t.circle = null);
      }
      function Wh(t) {
        for (var r = So, o = Ru(t[0][0], t[0][1], t[1][0], t[1][1]), a = r.length, l; a--; )
          l = r[a], (!Yh(l, t) || !o(l) || M(l.a.x - l.b.x) < et && M(l.a.y - l.b.y) < et) && (l.a = l.b = null, r.splice(a, 1));
      }
      function Yh(t, r) {
        var o = t.b;
        if (o) return !0;
        var a = t.a, l = r[0][0], u = r[1][0], p = r[0][1], c = r[1][1], f = t.l, b = t.r, _ = f.x, x = f.y, E = b.x, P = b.y, W = (_ + E) / 2, O = (x + P) / 2, N, I;
        if (P === x) {
          if (W < l || W >= u) return;
          if (_ > E) {
            if (!a) a = {
              x: W,
              y: p
            };
            else if (a.y >= c) return;
            o = {
              x: W,
              y: c
            };
          } else {
            if (!a) a = {
              x: W,
              y: c
            };
            else if (a.y < p) return;
            o = {
              x: W,
              y: p
            };
          }
        } else if (N = (_ - E) / (P - x), I = O - N * W, N < -1 || N > 1)
          if (_ > E) {
            if (!a) a = {
              x: (p - I) / N,
              y: p
            };
            else if (a.y >= c) return;
            o = {
              x: (c - I) / N,
              y: c
            };
          } else {
            if (!a) a = {
              x: (c - I) / N,
              y: c
            };
            else if (a.y < p) return;
            o = {
              x: (p - I) / N,
              y: p
            };
          }
        else if (x < P) {
          if (!a) a = {
            x: l,
            y: N * l + I
          };
          else if (a.x >= u) return;
          o = {
            x: u,
            y: N * u + I
          };
        } else {
          if (!a) a = {
            x: u,
            y: N * u + I
          };
          else if (a.x < l) return;
          o = {
            x: l,
            y: N * l + I
          };
        }
        return t.a = a, t.b = o, !0;
      }
      function uc(t, r) {
        this.l = t, this.r = r, this.a = this.b = null;
      }
      function Jo(t, r, o, a) {
        var l = new uc(t, r);
        return So.push(l), o && Ja(l, t, r, o), a && Ja(l, r, t, a), eo[t.i].edges.push(new Za(l, t, r)), eo[r.i].edges.push(new Za(l, r, t)), l;
      }
      function Gh(t, r, o) {
        var a = new uc(t, null);
        return a.a = r, a.b = o, So.push(a), a;
      }
      function Ja(t, r, o, a) {
        !t.a && !t.b ? (t.a = a, t.l = r, t.r = o) : t.l === o ? t.b = a : t.a = a;
      }
      function Za(t, r, o) {
        var a = t.a, l = t.b;
        this.edge = t, this.site = r, this.angle = o ? Math.atan2(o.y - r.y, o.x - r.x) : t.l === r ? Math.atan2(l.x - a.x, a.y - l.y) : Math.atan2(a.x - l.x, l.y - a.y);
      }
      Za.prototype = {
        start: function() {
          return this.edge.l === this.site ? this.edge.a : this.edge.b;
        },
        end: function() {
          return this.edge.l === this.site ? this.edge.b : this.edge.a;
        }
      };
      function xs() {
        this._ = null;
      }
      function ti(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      xs.prototype = {
        insert: function(t, r) {
          var o, a, l;
          if (t) {
            if (r.P = t, r.N = t.N, t.N && (t.N.P = r), t.N = r, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = r;
            } else
              t.R = r;
            o = t;
          } else this._ ? (t = cc(this._), r.P = null, r.N = t, t.P = t.L = r, o = t) : (r.P = r.N = null, this._ = r, o = null);
          for (r.L = r.R = null, r.U = o, r.C = !0, t = r; o && o.C; )
            a = o.U, o === a.L ? (l = a.R, l && l.C ? (o.C = l.C = !1, a.C = !0, t = a) : (t === o.R && (Zo(this, o), t = o, o = t.U), o.C = !1, a.C = !0, ta(this, a))) : (l = a.L, l && l.C ? (o.C = l.C = !1, a.C = !0, t = a) : (t === o.L && (ta(this, o), t = o, o = t.U), o.C = !1, a.C = !0, Zo(this, a))), o = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var r = t.U, o, a = t.L, l = t.R, u, p;
          if (a ? l ? u = cc(l) : u = a : u = l, r ? r.L === t ? r.L = u : r.R = u : this._ = u, a && l ? (p = u.C, u.C = t.C, u.L = a, a.U = u, u !== l ? (r = u.U, u.U = t.U, t = u.R, r.L = t, u.R = l, l.U = u) : (u.U = r, r = u, t = u.R)) : (p = t.C, t = u), t && (t.U = r), !p) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === r.L) {
                if (o = r.R, o.C && (o.C = !1, r.C = !0, Zo(this, r), o = r.R), o.L && o.L.C || o.R && o.R.C) {
                  (!o.R || !o.R.C) && (o.L.C = !1, o.C = !0, ta(this, o), o = r.R), o.C = r.C, r.C = o.R.C = !1, Zo(this, r), t = this._;
                  break;
                }
              } else if (o = r.L, o.C && (o.C = !1, r.C = !0, ta(this, r), o = r.L), o.L && o.L.C || o.R && o.R.C) {
                (!o.L || !o.L.C) && (o.R.C = !1, o.C = !0, Zo(this, o), o = r.L), o.C = r.C, r.C = o.L.C = !1, ta(this, r), t = this._;
                break;
              }
              o.C = !0, t = r, r = r.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function Zo(t, r) {
        var o = r, a = r.R, l = o.U;
        l ? l.L === o ? l.L = a : l.R = a : t._ = a, a.U = l, o.U = a, o.R = a.L, o.R && (o.R.U = o), a.L = o;
      }
      function ta(t, r) {
        var o = r, a = r.L, l = o.U;
        l ? l.L === o ? l.L = a : l.R = a : t._ = a, a.U = l, o.U = a, o.L = a.R, o.L && (o.L.U = o), a.R = o;
      }
      function cc(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function Es(t, r) {
        var o = t.sort(Kh).pop(), a, l, u;
        for (So = [], eo = new Array(t.length), Co = new xs(), Qo = new xs(); ; )
          if (u = ws, o && (!u || o.y < u.y || o.y === u.y && o.x < u.x))
            (o.x !== a || o.y !== l) && (eo[o.i] = new sc(o), jh(o), a = o.x, l = o.y), o = t.pop();
          else if (u)
            Uh(u.arc);
          else
            break;
        r && (Wh(r), Hh(r));
        var p = {
          cells: eo,
          edges: So
        };
        return Co = Qo = So = eo = null, p;
      }
      function Kh(t, r) {
        return r.y - t.y || r.x - t.x;
      }
      n.geom.voronoi = function(t) {
        var r = Eo, o = Xo, a = r, l = o, u = ei;
        if (t) return p(t);
        function p(f) {
          var b = new Array(f.length), _ = u[0][0], x = u[0][1], E = u[1][0], P = u[1][1];
          return Es(c(f), u).cells.forEach(function(W, O) {
            var N = W.edges, I = W.site, Y = b[O] = N.length ? N.map(function(q) {
              var B = q.start();
              return [B.x, B.y];
            }) : I.x >= _ && I.x <= E && I.y >= x && I.y <= P ? [[_, P], [E, P], [E, x], [_, x]] : [];
            Y.point = f[O];
          }), b;
        }
        function c(f) {
          return f.map(function(b, _) {
            return {
              x: Math.round(a(b, _) / et) * et,
              y: Math.round(l(b, _) / et) * et,
              i: _
            };
          });
        }
        return p.links = function(f) {
          return Es(c(f)).edges.filter(function(b) {
            return b.l && b.r;
          }).map(function(b) {
            return {
              source: f[b.l.i],
              target: f[b.r.i]
            };
          });
        }, p.triangles = function(f) {
          var b = [];
          return Es(c(f)).cells.forEach(function(_, x) {
            for (var E = _.site, P = _.edges.sort(lc), W = -1, O = P.length, N, I = P[O - 1].edge, Y = I.l === E ? I.r : I.l; ++W < O; )
              N = Y, I = P[W].edge, Y = I.l === E ? I.r : I.l, x < N.i && x < Y.i && Xh(E, N, Y) < 0 && b.push([f[x], f[N.i], f[Y.i]]);
          }), b;
        }, p.x = function(f) {
          return arguments.length ? (a = ze(r = f), p) : r;
        }, p.y = function(f) {
          return arguments.length ? (l = ze(o = f), p) : o;
        }, p.clipExtent = function(f) {
          return arguments.length ? (u = f ?? ei, p) : u === ei ? null : u;
        }, p.size = function(f) {
          return arguments.length ? p.clipExtent(f && [[0, 0], f]) : u === ei ? null : u && u[1];
        }, p;
      };
      var ei = [[-1e6, -1e6], [1e6, 1e6]];
      function Xh(t, r, o) {
        return (t.x - o.x) * (r.y - t.y) - (t.x - r.x) * (o.y - t.y);
      }
      n.geom.delaunay = function(t) {
        return n.geom.voronoi().triangles(t);
      }, n.geom.quadtree = function(t, r, o, a, l) {
        var u = Eo, p = Xo, c;
        if (c = arguments.length)
          return u = Qh, p = Jh, c === 3 && (l = o, a = r, o = r = 0), f(t);
        function f(b) {
          var _, x = ze(u), E = ze(p), P, W, O, N, I, Y, q, B;
          if (r != null)
            I = r, Y = o, q = a, B = l;
          else if (q = B = -(I = Y = 1 / 0), P = [], W = [], N = b.length, c) for (O = 0; O < N; ++O)
            _ = b[O], _.x < I && (I = _.x), _.y < Y && (Y = _.y), _.x > q && (q = _.x), _.y > B && (B = _.y), P.push(_.x), W.push(_.y);
          else for (O = 0; O < N; ++O) {
            var ct = +x(_ = b[O], O), ut = +E(_, O);
            ct < I && (I = ct), ut < Y && (Y = ut), ct > q && (q = ct), ut > B && (B = ut), P.push(ct), W.push(ut);
          }
          var st = q - I, rt = B - Y;
          st > rt ? B = Y + st : q = I + rt;
          function wt(Pt, qt, ht, xt, Rt, mt, Dt, Xt) {
            if (!(isNaN(ht) || isNaN(xt)))
              if (Pt.leaf) {
                var fe = Pt.x, _e = Pt.y;
                if (fe != null)
                  if (M(fe - ht) + M(_e - xt) < 0.01)
                    Ct(Pt, qt, ht, xt, Rt, mt, Dt, Xt);
                  else {
                    var Ne = Pt.point;
                    Pt.x = Pt.y = Pt.point = null, Ct(Pt, Ne, fe, _e, Rt, mt, Dt, Xt), Ct(Pt, qt, ht, xt, Rt, mt, Dt, Xt);
                  }
                else
                  Pt.x = ht, Pt.y = xt, Pt.point = qt;
              } else
                Ct(Pt, qt, ht, xt, Rt, mt, Dt, Xt);
          }
          function Ct(Pt, qt, ht, xt, Rt, mt, Dt, Xt) {
            var fe = (Rt + Dt) * 0.5, _e = (mt + Xt) * 0.5, Ne = ht >= fe, Be = xt >= _e, Mn = Be << 1 | Ne;
            Pt.leaf = !1, Pt = Pt.nodes[Mn] || (Pt.nodes[Mn] = dc()), Ne ? Rt = fe : Dt = fe, Be ? mt = _e : Xt = _e, wt(Pt, qt, ht, xt, Rt, mt, Dt, Xt);
          }
          var Vt = dc();
          if (Vt.add = function(Pt) {
            wt(Vt, Pt, +x(Pt, ++O), +E(Pt, O), I, Y, q, B);
          }, Vt.visit = function(Pt) {
            ea(Pt, Vt, I, Y, q, B);
          }, Vt.find = function(Pt) {
            return Zh(Vt, Pt[0], Pt[1], I, Y, q, B);
          }, O = -1, r == null) {
            for (; ++O < N; )
              wt(Vt, b[O], P[O], W[O], I, Y, q, B);
            --O;
          } else b.forEach(Vt.add);
          return P = W = b = _ = null, Vt;
        }
        return f.x = function(b) {
          return arguments.length ? (u = b, f) : u;
        }, f.y = function(b) {
          return arguments.length ? (p = b, f) : p;
        }, f.extent = function(b) {
          return arguments.length ? (b == null ? r = o = a = l = null : (r = +b[0][0], o = +b[0][1], a = +b[1][0], l = +b[1][1]), f) : r == null ? null : [[r, o], [a, l]];
        }, f.size = function(b) {
          return arguments.length ? (b == null ? r = o = a = l = null : (r = o = 0, a = +b[0], l = +b[1]), f) : r == null ? null : [a - r, l - o];
        }, f;
      };
      function Qh(t) {
        return t.x;
      }
      function Jh(t) {
        return t.y;
      }
      function dc() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function ea(t, r, o, a, l, u) {
        if (!t(r, o, a, l, u)) {
          var p = (o + l) * 0.5, c = (a + u) * 0.5, f = r.nodes;
          f[0] && ea(t, f[0], o, a, p, c), f[1] && ea(t, f[1], p, a, l, c), f[2] && ea(t, f[2], o, c, p, u), f[3] && ea(t, f[3], p, c, l, u);
        }
      }
      function Zh(t, r, o, a, l, u, p) {
        var c = 1 / 0, f;
        return (function b(_, x, E, P, W) {
          if (!(x > u || E > p || P < a || W < l)) {
            if (O = _.point) {
              var O, N = r - _.x, I = o - _.y, Y = N * N + I * I;
              if (Y < c) {
                var q = Math.sqrt(c = Y);
                a = r - q, l = o - q, u = r + q, p = o + q, f = O;
              }
            }
            for (var B = _.nodes, ct = (x + P) * 0.5, ut = (E + W) * 0.5, st = r >= ct, rt = o >= ut, wt = rt << 1 | st, Ct = wt + 4; wt < Ct; ++wt)
              if (_ = B[wt & 3]) switch (wt & 3) {
                case 0:
                  b(_, x, E, ct, ut);
                  break;
                case 1:
                  b(_, ct, E, P, ut);
                  break;
                case 2:
                  b(_, x, ut, ct, W);
                  break;
                case 3:
                  b(_, ct, ut, P, W);
                  break;
              }
          }
        })(t, a, l, u, p), f;
      }
      n.interpolateRgb = Ss;
      function Ss(t, r) {
        t = n.rgb(t), r = n.rgb(r);
        var o = t.r, a = t.g, l = t.b, u = r.r - o, p = r.g - a, c = r.b - l;
        return function(f) {
          return "#" + _o(Math.round(o + u * f)) + _o(Math.round(a + p * f)) + _o(Math.round(l + c * f));
        };
      }
      n.interpolateObject = pc;
      function pc(t, r) {
        var o = {}, a = {}, l;
        for (l in t)
          l in r ? o[l] = no(t[l], r[l]) : a[l] = t[l];
        for (l in r)
          l in t || (a[l] = r[l]);
        return function(u) {
          for (l in o) a[l] = o[l](u);
          return a;
        };
      }
      n.interpolateNumber = Sr;
      function Sr(t, r) {
        return t = +t, r = +r, function(o) {
          return t * (1 - o) + r * o;
        };
      }
      n.interpolateString = fc;
      function fc(t, r) {
        var o = Cs.lastIndex = Os.lastIndex = 0, a, l, u, p = -1, c = [], f = [];
        for (t = t + "", r = r + ""; (a = Cs.exec(t)) && (l = Os.exec(r)); )
          (u = l.index) > o && (u = r.slice(o, u), c[p] ? c[p] += u : c[++p] = u), (a = a[0]) === (l = l[0]) ? c[p] ? c[p] += l : c[++p] = l : (c[++p] = null, f.push({
            i: p,
            x: Sr(a, l)
          })), o = Os.lastIndex;
        return o < r.length && (u = r.slice(o), c[p] ? c[p] += u : c[++p] = u), c.length < 2 ? f[0] ? (r = f[0].x, function(b) {
          return r(b) + "";
        }) : function() {
          return r;
        } : (r = f.length, function(b) {
          for (var _ = 0, x; _ < r; ++_) c[(x = f[_]).i] = x.x(b);
          return c.join("");
        });
      }
      var Cs = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Os = new RegExp(Cs.source, "g");
      n.interpolate = no;
      function no(t, r) {
        for (var o = n.interpolators.length, a; --o >= 0 && !(a = n.interpolators[o](t, r)); ) ;
        return a;
      }
      n.interpolators = [function(t, r) {
        var o = typeof r;
        return (o === "string" ? Sa.has(r.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(r) ? Ss : fc : r instanceof Re ? Ss : Array.isArray(r) ? ni : o === "object" && isNaN(r) ? pc : Sr)(t, r);
      }], n.interpolateArray = ni;
      function ni(t, r) {
        var o = [], a = [], l = t.length, u = r.length, p = Math.min(t.length, r.length), c;
        for (c = 0; c < p; ++c) o.push(no(t[c], r[c]));
        for (; c < l; ++c) a[c] = t[c];
        for (; c < u; ++c) a[c] = r[c];
        return function(f) {
          for (c = 0; c < p; ++c) a[c] = o[c](f);
          return a;
        };
      }
      var hc = function() {
        return bt;
      }, tm = n.map({
        linear: hc,
        poly: im,
        quad: function() {
          return rm;
        },
        cubic: function() {
          return om;
        },
        sin: function() {
          return sm;
        },
        exp: function() {
          return lm;
        },
        circle: function() {
          return um;
        },
        elastic: cm,
        back: dm,
        bounce: function() {
          return pm;
        }
      }), em = n.map({
        in: bt,
        out: mc,
        "in-out": gc,
        "out-in": function(t) {
          return gc(mc(t));
        }
      });
      n.ease = function(t) {
        var r = t.indexOf("-"), o = r >= 0 ? t.slice(0, r) : t, a = r >= 0 ? t.slice(r + 1) : "in";
        return o = tm.get(o) || hc, a = em.get(a) || bt, nm(a(o.apply(null, i.call(arguments, 1))));
      };
      function nm(t) {
        return function(r) {
          return r <= 0 ? 0 : r >= 1 ? 1 : t(r);
        };
      }
      function mc(t) {
        return function(r) {
          return 1 - t(1 - r);
        };
      }
      function gc(t) {
        return function(r) {
          return 0.5 * (r < 0.5 ? t(2 * r) : 2 - t(2 - 2 * r));
        };
      }
      function rm(t) {
        return t * t;
      }
      function om(t) {
        return t * t * t;
      }
      function am(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var r = t * t, o = r * t;
        return 4 * (t < 0.5 ? o : 3 * (t - r) + o - 0.75);
      }
      function im(t) {
        return function(r) {
          return Math.pow(r, t);
        };
      }
      function sm(t) {
        return 1 - Math.cos(t * ft);
      }
      function lm(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function um(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function cm(t, r) {
        var o;
        return arguments.length < 2 && (r = 0.45), arguments.length ? o = r / de * Math.asin(1 / t) : (t = 1, o = r / 4), function(a) {
          return 1 + t * Math.pow(2, -10 * a) * Math.sin((a - o) * de / r);
        };
      }
      function dm(t) {
        return t || (t = 1.70158), function(r) {
          return r * r * ((t + 1) * r - t);
        };
      }
      function pm(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      n.interpolateHcl = fm;
      function fm(t, r) {
        t = n.hcl(t), r = n.hcl(r);
        var o = t.h, a = t.c, l = t.l, u = r.h - o, p = r.c - a, c = r.l - l;
        return isNaN(p) && (p = 0, a = isNaN(a) ? r.c : a), isNaN(u) ? (u = 0, o = isNaN(o) ? r.h : o) : u > 180 ? u -= 360 : u < -180 && (u += 360), function(f) {
          return je(o + u * f, a + p * f, l + c * f) + "";
        };
      }
      n.interpolateHsl = hm;
      function hm(t, r) {
        t = n.hsl(t), r = n.hsl(r);
        var o = t.h, a = t.s, l = t.l, u = r.h - o, p = r.s - a, c = r.l - l;
        return isNaN(p) && (p = 0, a = isNaN(a) ? r.s : a), isNaN(u) ? (u = 0, o = isNaN(o) ? r.h : o) : u > 180 ? u -= 360 : u < -180 && (u += 360), function(f) {
          return Dn(o + u * f, a + p * f, l + c * f) + "";
        };
      }
      n.interpolateLab = mm;
      function mm(t, r) {
        t = n.lab(t), r = n.lab(r);
        var o = t.l, a = t.a, l = t.b, u = r.l - o, p = r.a - a, c = r.b - l;
        return function(f) {
          return ru(o + u * f, a + p * f, l + c * f) + "";
        };
      }
      n.interpolateRound = bc;
      function bc(t, r) {
        return r -= t, function(o) {
          return Math.round(t + r * o);
        };
      }
      n.transform = function(t) {
        var r = d.createElementNS(n.ns.prefix.svg, "g");
        return (n.transform = function(o) {
          if (o != null) {
            r.setAttribute("transform", o);
            var a = r.transform.baseVal.consolidate();
          }
          return new yc(a ? a.matrix : bm);
        })(t);
      };
      function yc(t) {
        var r = [t.a, t.b], o = [t.c, t.d], a = vc(r), l = _c(r, o), u = vc(gm(o, r, -l)) || 0;
        r[0] * o[1] < o[0] * r[1] && (r[0] *= -1, r[1] *= -1, a *= -1, l *= -1), this.rotate = (a ? Math.atan2(r[1], r[0]) : Math.atan2(-o[0], o[1])) * tt, this.translate = [t.e, t.f], this.scale = [a, u], this.skew = u ? Math.atan2(l, u) * tt : 0;
      }
      yc.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function _c(t, r) {
        return t[0] * r[0] + t[1] * r[1];
      }
      function vc(t) {
        var r = Math.sqrt(_c(t, t));
        return r && (t[0] /= r, t[1] /= r), r;
      }
      function gm(t, r, o) {
        return t[0] += o * r[0], t[1] += o * r[1], t;
      }
      var bm = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      n.interpolateTransform = wc;
      function Mo(t) {
        return t.length ? t.pop() + "," : "";
      }
      function ym(t, r, o, a) {
        if (t[0] !== r[0] || t[1] !== r[1]) {
          var l = o.push("translate(", null, ",", null, ")");
          a.push({
            i: l - 4,
            x: Sr(t[0], r[0])
          }, {
            i: l - 2,
            x: Sr(t[1], r[1])
          });
        } else (r[0] || r[1]) && o.push("translate(" + r + ")");
      }
      function _m(t, r, o, a) {
        t !== r ? (t - r > 180 ? r += 360 : r - t > 180 && (t += 360), a.push({
          i: o.push(Mo(o) + "rotate(", null, ")") - 2,
          x: Sr(t, r)
        })) : r && o.push(Mo(o) + "rotate(" + r + ")");
      }
      function vm(t, r, o, a) {
        t !== r ? a.push({
          i: o.push(Mo(o) + "skewX(", null, ")") - 2,
          x: Sr(t, r)
        }) : r && o.push(Mo(o) + "skewX(" + r + ")");
      }
      function wm(t, r, o, a) {
        if (t[0] !== r[0] || t[1] !== r[1]) {
          var l = o.push(Mo(o) + "scale(", null, ",", null, ")");
          a.push({
            i: l - 4,
            x: Sr(t[0], r[0])
          }, {
            i: l - 2,
            x: Sr(t[1], r[1])
          });
        } else (r[0] !== 1 || r[1] !== 1) && o.push(Mo(o) + "scale(" + r + ")");
      }
      function wc(t, r) {
        var o = [], a = [];
        return t = n.transform(t), r = n.transform(r), ym(t.translate, r.translate, o, a), _m(t.rotate, r.rotate, o, a), vm(t.skew, r.skew, o, a), wm(t.scale, r.scale, o, a), t = r = null, function(l) {
          for (var u = -1, p = a.length, c; ++u < p; ) o[(c = a[u]).i] = c.x(l);
          return o.join("");
        };
      }
      function km(t, r) {
        return r = (r -= t = +t) || 1 / r, function(o) {
          return (o - t) / r;
        };
      }
      function xm(t, r) {
        return r = (r -= t = +t) || 1 / r, function(o) {
          return Math.max(0, Math.min(1, (o - t) / r));
        };
      }
      n.layout = {}, n.layout.bundle = function() {
        return function(t) {
          for (var r = [], o = -1, a = t.length; ++o < a; ) r.push(Em(t[o]));
          return r;
        };
      };
      function Em(t) {
        for (var r = t.source, o = t.target, a = Sm(r, o), l = [r]; r !== a; )
          r = r.parent, l.push(r);
        for (var u = l.length; o !== a; )
          l.splice(u, 0, o), o = o.parent;
        return l;
      }
      function kc(t) {
        for (var r = [], o = t.parent; o != null; )
          r.push(t), t = o, o = o.parent;
        return r.push(t), r;
      }
      function Sm(t, r) {
        if (t === r) return t;
        for (var o = kc(t), a = kc(r), l = o.pop(), u = a.pop(), p = null; l === u; )
          p = l, l = o.pop(), u = a.pop();
        return p;
      }
      n.layout.chord = function() {
        var t = {}, r, o, a, l, u = 0, p, c, f;
        function b() {
          var x = {}, E = [], P = n.range(l), W = [], O, N, I, Y, q;
          for (r = [], o = [], O = 0, Y = -1; ++Y < l; ) {
            for (N = 0, q = -1; ++q < l; )
              N += a[Y][q];
            E.push(N), W.push(n.range(l)), O += N;
          }
          for (p && P.sort(function(Vt, Pt) {
            return p(E[Vt], E[Pt]);
          }), c && W.forEach(function(Vt, Pt) {
            Vt.sort(function(qt, ht) {
              return c(a[Pt][qt], a[Pt][ht]);
            });
          }), O = (de - u * l) / O, N = 0, Y = -1; ++Y < l; ) {
            for (I = N, q = -1; ++q < l; ) {
              var B = P[Y], ct = W[B][q], ut = a[B][ct], st = N, rt = N += ut * O;
              x[B + "-" + ct] = {
                index: B,
                subindex: ct,
                startAngle: st,
                endAngle: rt,
                value: ut
              };
            }
            o[B] = {
              index: B,
              startAngle: I,
              endAngle: N,
              value: E[B]
            }, N += u;
          }
          for (Y = -1; ++Y < l; )
            for (q = Y - 1; ++q < l; ) {
              var wt = x[Y + "-" + q], Ct = x[q + "-" + Y];
              (wt.value || Ct.value) && r.push(wt.value < Ct.value ? {
                source: Ct,
                target: wt
              } : {
                source: wt,
                target: Ct
              });
            }
          f && _();
        }
        function _() {
          r.sort(function(x, E) {
            return f((x.source.value + x.target.value) / 2, (E.source.value + E.target.value) / 2);
          });
        }
        return t.matrix = function(x) {
          return arguments.length ? (l = (a = x) && a.length, r = o = null, t) : a;
        }, t.padding = function(x) {
          return arguments.length ? (u = x, r = o = null, t) : u;
        }, t.sortGroups = function(x) {
          return arguments.length ? (p = x, r = o = null, t) : p;
        }, t.sortSubgroups = function(x) {
          return arguments.length ? (c = x, r = null, t) : c;
        }, t.sortChords = function(x) {
          return arguments.length ? (f = x, r && _(), t) : f;
        }, t.chords = function() {
          return r || b(), r;
        }, t.groups = function() {
          return o || b(), o;
        }, t;
      }, n.layout.force = function() {
        var t = {}, r = n.dispatch("start", "tick", "end"), o, a = [1, 1], l, u, p = 0.9, c = Rm, f = Tm, b = -30, _ = Lm, x = 0.1, E = 0.64, P = [], W = [], O, N, I;
        function Y(B) {
          return function(ct, ut, st, rt) {
            if (ct.point !== B) {
              var wt = ct.cx - B.x, Ct = ct.cy - B.y, Vt = rt - ut, Pt = wt * wt + Ct * Ct;
              if (Vt * Vt / E < Pt) {
                if (Pt < _) {
                  var qt = ct.charge / Pt;
                  B.px -= wt * qt, B.py -= Ct * qt;
                }
                return !0;
              }
              if (ct.point && Pt && Pt < _) {
                var qt = ct.pointCharge / Pt;
                B.px -= wt * qt, B.py -= Ct * qt;
              }
            }
            return !ct.charge;
          };
        }
        t.tick = function() {
          if ((u *= 0.99) < 5e-3)
            return o = null, r.end({
              type: "end",
              alpha: u = 0
            }), !0;
          var B = P.length, ct = W.length, ut, st, rt, wt, Ct, Vt, Pt, qt, ht;
          for (st = 0; st < ct; ++st)
            rt = W[st], wt = rt.source, Ct = rt.target, qt = Ct.x - wt.x, ht = Ct.y - wt.y, (Vt = qt * qt + ht * ht) && (Vt = u * N[st] * ((Vt = Math.sqrt(Vt)) - O[st]) / Vt, qt *= Vt, ht *= Vt, Ct.x -= qt * (Pt = wt.weight + Ct.weight ? wt.weight / (wt.weight + Ct.weight) : 0.5), Ct.y -= ht * Pt, wt.x += qt * (Pt = 1 - Pt), wt.y += ht * Pt);
          if ((Pt = u * x) && (qt = a[0] / 2, ht = a[1] / 2, st = -1, Pt))
            for (; ++st < B; )
              rt = P[st], rt.x += (qt - rt.x) * Pt, rt.y += (ht - rt.y) * Pt;
          if (b)
            for (xc(ut = n.geom.quadtree(P), u, I), st = -1; ++st < B; )
              (rt = P[st]).fixed || ut.visit(Y(rt));
          for (st = -1; ++st < B; )
            rt = P[st], rt.fixed ? (rt.x = rt.px, rt.y = rt.py) : (rt.x -= (rt.px - (rt.px = rt.x)) * p, rt.y -= (rt.py - (rt.py = rt.y)) * p);
          r.tick({
            type: "tick",
            alpha: u
          });
        }, t.nodes = function(B) {
          return arguments.length ? (P = B, t) : P;
        }, t.links = function(B) {
          return arguments.length ? (W = B, t) : W;
        }, t.size = function(B) {
          return arguments.length ? (a = B, t) : a;
        }, t.linkDistance = function(B) {
          return arguments.length ? (c = typeof B == "function" ? B : +B, t) : c;
        }, t.distance = t.linkDistance, t.linkStrength = function(B) {
          return arguments.length ? (f = typeof B == "function" ? B : +B, t) : f;
        }, t.friction = function(B) {
          return arguments.length ? (p = +B, t) : p;
        }, t.charge = function(B) {
          return arguments.length ? (b = typeof B == "function" ? B : +B, t) : b;
        }, t.chargeDistance = function(B) {
          return arguments.length ? (_ = B * B, t) : Math.sqrt(_);
        }, t.gravity = function(B) {
          return arguments.length ? (x = +B, t) : x;
        }, t.theta = function(B) {
          return arguments.length ? (E = B * B, t) : Math.sqrt(E);
        }, t.alpha = function(B) {
          return arguments.length ? (B = +B, u ? B > 0 ? u = B : (o.c = null, o.t = NaN, o = null, r.end({
            type: "end",
            alpha: u = 0
          })) : B > 0 && (r.start({
            type: "start",
            alpha: u = B
          }), o = Ta(t.tick)), t) : u;
        }, t.start = function() {
          var B, ct = P.length, ut = W.length, st = a[0], rt = a[1], wt, Ct;
          for (B = 0; B < ct; ++B)
            (Ct = P[B]).index = B, Ct.weight = 0;
          for (B = 0; B < ut; ++B)
            Ct = W[B], typeof Ct.source == "number" && (Ct.source = P[Ct.source]), typeof Ct.target == "number" && (Ct.target = P[Ct.target]), ++Ct.source.weight, ++Ct.target.weight;
          for (B = 0; B < ct; ++B)
            Ct = P[B], isNaN(Ct.x) && (Ct.x = Vt("x", st)), isNaN(Ct.y) && (Ct.y = Vt("y", rt)), isNaN(Ct.px) && (Ct.px = Ct.x), isNaN(Ct.py) && (Ct.py = Ct.y);
          if (O = [], typeof c == "function") for (B = 0; B < ut; ++B) O[B] = +c.call(this, W[B], B);
          else for (B = 0; B < ut; ++B) O[B] = c;
          if (N = [], typeof f == "function") for (B = 0; B < ut; ++B) N[B] = +f.call(this, W[B], B);
          else for (B = 0; B < ut; ++B) N[B] = f;
          if (I = [], typeof b == "function") for (B = 0; B < ct; ++B) I[B] = +b.call(this, P[B], B);
          else for (B = 0; B < ct; ++B) I[B] = b;
          function Vt(Pt, qt) {
            if (!wt) {
              for (wt = new Array(ct), Rt = 0; Rt < ct; ++Rt)
                wt[Rt] = [];
              for (Rt = 0; Rt < ut; ++Rt) {
                var ht = W[Rt];
                wt[ht.source.index].push(ht.target), wt[ht.target.index].push(ht.source);
              }
            }
            for (var xt = wt[B], Rt = -1, mt = xt.length, Dt; ++Rt < mt; ) if (!isNaN(Dt = xt[Rt][Pt])) return Dt;
            return Math.random() * qt;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (l || (l = n.behavior.drag().origin(bt).on("dragstart.force", Cm).on("drag.force", q).on("dragend.force", Om)), !arguments.length) return l;
          this.on("mouseover.force", Dm).on("mouseout.force", Mm).call(l);
        };
        function q(B) {
          B.px = n.event.x, B.py = n.event.y, t.resume();
        }
        return n.rebind(t, r, "on");
      };
      function Cm(t) {
        t.fixed |= 2;
      }
      function Om(t) {
        t.fixed &= -7;
      }
      function Dm(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function Mm(t) {
        t.fixed &= -5;
      }
      function xc(t, r, o) {
        var a = 0, l = 0;
        if (t.charge = 0, !t.leaf)
          for (var u = t.nodes, p = u.length, c = -1, f; ++c < p; )
            f = u[c], f != null && (xc(f, r, o), t.charge += f.charge, a += f.charge * f.cx, l += f.charge * f.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var b = r * o[t.point.index];
          t.charge += t.pointCharge = b, a += b * t.point.x, l += b * t.point.y;
        }
        t.cx = a / t.charge, t.cy = l / t.charge;
      }
      var Rm = 20, Tm = 1, Lm = 1 / 0;
      n.layout.hierarchy = function() {
        var t = Pm, r = Nm, o = Am;
        function a(l) {
          var u = [l], p = [], c;
          for (l.depth = 0; (c = u.pop()) != null; )
            if (p.push(c), (b = r.call(a, c, c.depth)) && (f = b.length)) {
              for (var f, b, _; --f >= 0; )
                u.push(_ = b[f]), _.parent = c, _.depth = c.depth + 1;
              o && (c.value = 0), c.children = b;
            } else
              o && (c.value = +o.call(a, c, c.depth) || 0), delete c.children;
          return mr(l, function(x) {
            var E, P;
            t && (E = x.children) && E.sort(t), o && (P = x.parent) && (P.value += x.value);
          }), p;
        }
        return a.sort = function(l) {
          return arguments.length ? (t = l, a) : t;
        }, a.children = function(l) {
          return arguments.length ? (r = l, a) : r;
        }, a.value = function(l) {
          return arguments.length ? (o = l, a) : o;
        }, a.revalue = function(l) {
          return o && (ra(l, function(u) {
            u.children && (u.value = 0);
          }), mr(l, function(u) {
            var p;
            u.children || (u.value = +o.call(a, u, u.depth) || 0), (p = u.parent) && (p.value += u.value);
          })), l;
        }, a;
      };
      function na(t, r) {
        return n.rebind(t, r, "sort", "children", "value"), t.nodes = t, t.links = $m, t;
      }
      function ra(t, r) {
        for (var o = [t]; (t = o.pop()) != null; )
          if (r(t), (l = t.children) && (a = l.length))
            for (var a, l; --a >= 0; ) o.push(l[a]);
      }
      function mr(t, r) {
        for (var o = [t], a = []; (t = o.pop()) != null; )
          if (a.push(t), (p = t.children) && (u = p.length))
            for (var l = -1, u, p; ++l < u; ) o.push(p[l]);
        for (; (t = a.pop()) != null; )
          r(t);
      }
      function Nm(t) {
        return t.children;
      }
      function Am(t) {
        return t.value;
      }
      function Pm(t, r) {
        return r.value - t.value;
      }
      function $m(t) {
        return n.merge(t.map(function(r) {
          return (r.children || []).map(function(o) {
            return {
              source: r,
              target: o
            };
          });
        }));
      }
      n.layout.partition = function() {
        var t = n.layout.hierarchy(), r = [1, 1];
        function o(u, p, c, f) {
          var b = u.children;
          if (u.x = p, u.y = u.depth * f, u.dx = c, u.dy = f, b && (x = b.length)) {
            var _ = -1, x, E, P;
            for (c = u.value ? c / u.value : 0; ++_ < x; )
              o(E = b[_], p, P = E.value * c, f), p += P;
          }
        }
        function a(u) {
          var p = u.children, c = 0;
          if (p && (b = p.length))
            for (var f = -1, b; ++f < b; ) c = Math.max(c, a(p[f]));
          return 1 + c;
        }
        function l(u, p) {
          var c = t.call(this, u, p);
          return o(c[0], 0, r[0], r[1] / a(c[0])), c;
        }
        return l.size = function(u) {
          return arguments.length ? (r = u, l) : r;
        }, na(l, t);
      }, n.layout.pie = function() {
        var t = Number, r = Ec, o = 0, a = de, l = 0;
        function u(p) {
          var c = p.length, f = p.map(function(Y, q) {
            return +t.call(u, Y, q);
          }), b = +(typeof o == "function" ? o.apply(this, arguments) : o), _ = (typeof a == "function" ? a.apply(this, arguments) : a) - b, x = Math.min(Math.abs(_) / c, +(typeof l == "function" ? l.apply(this, arguments) : l)), E = x * (_ < 0 ? -1 : 1), P = n.sum(f), W = P ? (_ - c * E) / P : 0, O = n.range(c), N = [], I;
          return r != null && O.sort(r === Ec ? function(Y, q) {
            return f[q] - f[Y];
          } : function(Y, q) {
            return r(p[Y], p[q]);
          }), O.forEach(function(Y) {
            N[Y] = {
              data: p[Y],
              value: I = f[Y],
              startAngle: b,
              endAngle: b += I * W + E,
              padAngle: x
            };
          }), N;
        }
        return u.value = function(p) {
          return arguments.length ? (t = p, u) : t;
        }, u.sort = function(p) {
          return arguments.length ? (r = p, u) : r;
        }, u.startAngle = function(p) {
          return arguments.length ? (o = p, u) : o;
        }, u.endAngle = function(p) {
          return arguments.length ? (a = p, u) : a;
        }, u.padAngle = function(p) {
          return arguments.length ? (l = p, u) : l;
        }, u;
      };
      var Ec = {};
      n.layout.stack = function() {
        var t = bt, r = Ds, o = Ms, a = qm, l = Im, u = Fm;
        function p(c, f) {
          if (!(W = c.length)) return c;
          var b = c.map(function(Y, q) {
            return t.call(p, Y, q);
          }), _ = b.map(function(Y) {
            return Y.map(function(q, B) {
              return [l.call(p, q, B), u.call(p, q, B)];
            });
          }), x = r.call(p, _, f);
          b = n.permute(b, x), _ = n.permute(_, x);
          var E = o.call(p, _, f), P = b[0].length, W, O, N, I;
          for (N = 0; N < P; ++N)
            for (a.call(p, b[0][N], I = E[N], _[0][N][1]), O = 1; O < W; ++O)
              a.call(p, b[O][N], I += _[O - 1][N][1], _[O][N][1]);
          return c;
        }
        return p.values = function(c) {
          return arguments.length ? (t = c, p) : t;
        }, p.order = function(c) {
          return arguments.length ? (r = typeof c == "function" ? c : zm.get(c) || Ds, p) : r;
        }, p.offset = function(c) {
          return arguments.length ? (o = typeof c == "function" ? c : Um.get(c) || Ms, p) : o;
        }, p.x = function(c) {
          return arguments.length ? (l = c, p) : l;
        }, p.y = function(c) {
          return arguments.length ? (u = c, p) : u;
        }, p.out = function(c) {
          return arguments.length ? (a = c, p) : a;
        }, p;
      };
      function Im(t) {
        return t.x;
      }
      function Fm(t) {
        return t.y;
      }
      function qm(t, r, o) {
        t.y0 = r, t.y = o;
      }
      var zm = n.map({
        "inside-out": function(t) {
          var r = t.length, o, a, l = t.map(jm), u = t.map(Bm), p = n.range(r).sort(function(x, E) {
            return l[x] - l[E];
          }), c = 0, f = 0, b = [], _ = [];
          for (o = 0; o < r; ++o)
            a = p[o], c < f ? (c += u[a], b.push(a)) : (f += u[a], _.push(a));
          return _.reverse().concat(b);
        },
        reverse: function(t) {
          return n.range(t.length).reverse();
        },
        default: Ds
      }), Um = n.map({
        silhouette: function(t) {
          var r = t.length, o = t[0].length, a = [], l = 0, u, p, c, f = [];
          for (p = 0; p < o; ++p) {
            for (u = 0, c = 0; u < r; u++) c += t[u][p][1];
            c > l && (l = c), a.push(c);
          }
          for (p = 0; p < o; ++p)
            f[p] = (l - a[p]) / 2;
          return f;
        },
        wiggle: function(t) {
          var r = t.length, o = t[0], a = o.length, l, u, p, c, f, b, _, x, E, P = [];
          for (P[0] = x = E = 0, u = 1; u < a; ++u) {
            for (l = 0, c = 0; l < r; ++l) c += t[l][u][1];
            for (l = 0, f = 0, _ = o[u][0] - o[u - 1][0]; l < r; ++l) {
              for (p = 0, b = (t[l][u][1] - t[l][u - 1][1]) / (2 * _); p < l; ++p)
                b += (t[p][u][1] - t[p][u - 1][1]) / _;
              f += b * t[l][u][1];
            }
            P[u] = x -= c ? f / c * _ : 0, x < E && (E = x);
          }
          for (u = 0; u < a; ++u) P[u] -= E;
          return P;
        },
        expand: function(t) {
          var r = t.length, o = t[0].length, a = 1 / r, l, u, p, c = [];
          for (u = 0; u < o; ++u) {
            for (l = 0, p = 0; l < r; l++) p += t[l][u][1];
            if (p) for (l = 0; l < r; l++) t[l][u][1] /= p;
            else for (l = 0; l < r; l++) t[l][u][1] = a;
          }
          for (u = 0; u < o; ++u) c[u] = 0;
          return c;
        },
        zero: Ms
      });
      function Ds(t) {
        return n.range(t.length);
      }
      function Ms(t) {
        for (var r = -1, o = t[0].length, a = []; ++r < o; ) a[r] = 0;
        return a;
      }
      function jm(t) {
        for (var r = 1, o = 0, a = t[0][1], l, u = t.length; r < u; ++r)
          (l = t[r][1]) > a && (o = r, a = l);
        return o;
      }
      function Bm(t) {
        return t.reduce(Hm, 0);
      }
      function Hm(t, r) {
        return t + r[1];
      }
      n.layout.histogram = function() {
        var t = !0, r = Number, o = Wm, a = Vm;
        function l(u, E) {
          for (var c = [], f = u.map(r, this), b = o.call(this, f, E), _ = a.call(this, b, f, E), x, E = -1, P = f.length, W = _.length - 1, O = t ? 1 : 1 / P, N; ++E < W; )
            x = c[E] = [], x.dx = _[E + 1] - (x.x = _[E]), x.y = 0;
          if (W > 0)
            for (E = -1; ++E < P; )
              N = f[E], N >= b[0] && N <= b[1] && (x = c[n.bisect(_, N, 1, W) - 1], x.y += O, x.push(u[E]));
          return c;
        }
        return l.value = function(u) {
          return arguments.length ? (r = u, l) : r;
        }, l.range = function(u) {
          return arguments.length ? (o = ze(u), l) : o;
        }, l.bins = function(u) {
          return arguments.length ? (a = typeof u == "number" ? function(p) {
            return Sc(p, u);
          } : ze(u), l) : a;
        }, l.frequency = function(u) {
          return arguments.length ? (t = !!u, l) : t;
        }, l;
      };
      function Vm(t, r) {
        return Sc(t, Math.ceil(Math.log(r.length) / Math.LN2 + 1));
      }
      function Sc(t, r) {
        for (var o = -1, a = +t[0], l = (t[1] - a) / r, u = []; ++o <= r; ) u[o] = l * o + a;
        return u;
      }
      function Wm(t) {
        return [n.min(t), n.max(t)];
      }
      n.layout.pack = function() {
        var t = n.layout.hierarchy().sort(Ym), r = 0, o = [1, 1], a;
        function l(u, p) {
          var c = t.call(this, u, p), f = c[0], b = o[0], _ = o[1], x = a == null ? Math.sqrt : typeof a == "function" ? a : function() {
            return a;
          };
          if (f.x = f.y = 0, mr(f, function(P) {
            P.r = +x(P.value);
          }), mr(f, Dc), r) {
            var E = r * (a ? 1 : Math.max(2 * f.r / b, 2 * f.r / _)) / 2;
            mr(f, function(P) {
              P.r += E;
            }), mr(f, Dc), mr(f, function(P) {
              P.r -= E;
            });
          }
          return Mc(f, b / 2, _ / 2, a ? 1 : 1 / Math.max(2 * f.r / b, 2 * f.r / _)), c;
        }
        return l.size = function(u) {
          return arguments.length ? (o = u, l) : o;
        }, l.radius = function(u) {
          return arguments.length ? (a = u == null || typeof u == "function" ? u : +u, l) : a;
        }, l.padding = function(u) {
          return arguments.length ? (r = +u, l) : r;
        }, na(l, t);
      };
      function Ym(t, r) {
        return t.value - r.value;
      }
      function Rs(t, r) {
        var o = t._pack_next;
        t._pack_next = r, r._pack_prev = t, r._pack_next = o, o._pack_prev = r;
      }
      function Cc(t, r) {
        t._pack_next = r, r._pack_prev = t;
      }
      function Oc(t, r) {
        var o = r.x - t.x, a = r.y - t.y, l = t.r + r.r;
        return 0.999 * l * l > o * o + a * a;
      }
      function Dc(t) {
        if (!(r = t.children) || !(E = r.length)) return;
        var r, o = 1 / 0, a = -1 / 0, l = 1 / 0, u = -1 / 0, p, c, f, b, _, x, E;
        function P(B) {
          o = Math.min(B.x - B.r, o), a = Math.max(B.x + B.r, a), l = Math.min(B.y - B.r, l), u = Math.max(B.y + B.r, u);
        }
        if (r.forEach(Gm), p = r[0], p.x = -p.r, p.y = 0, P(p), E > 1 && (c = r[1], c.x = c.r, c.y = 0, P(c), E > 2))
          for (f = r[2], Rc(p, c, f), P(f), Rs(p, f), p._pack_prev = f, Rs(f, c), c = p._pack_next, b = 3; b < E; b++) {
            Rc(p, c, f = r[b]);
            var W = 0, O = 1, N = 1;
            for (_ = c._pack_next; _ !== c; _ = _._pack_next, O++)
              if (Oc(_, f)) {
                W = 1;
                break;
              }
            if (W == 1)
              for (x = p._pack_prev; x !== _._pack_prev && !Oc(x, f); x = x._pack_prev, N++)
                ;
            W ? (O < N || O == N && c.r < p.r ? Cc(p, c = _) : Cc(p = x, c), b--) : (Rs(p, f), c = f, P(f));
          }
        var I = (o + a) / 2, Y = (l + u) / 2, q = 0;
        for (b = 0; b < E; b++)
          f = r[b], f.x -= I, f.y -= Y, q = Math.max(q, f.r + Math.sqrt(f.x * f.x + f.y * f.y));
        t.r = q, r.forEach(Km);
      }
      function Gm(t) {
        t._pack_next = t._pack_prev = t;
      }
      function Km(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function Mc(t, r, o, a) {
        var l = t.children;
        if (t.x = r += a * t.x, t.y = o += a * t.y, t.r *= a, l)
          for (var u = -1, p = l.length; ++u < p; ) Mc(l[u], r, o, a);
      }
      function Rc(t, r, o) {
        var a = t.r + o.r, l = r.x - t.x, u = r.y - t.y;
        if (a && (l || u)) {
          var p = r.r + o.r, c = l * l + u * u;
          p *= p, a *= a;
          var f = 0.5 + (a - p) / (2 * c), b = Math.sqrt(Math.max(0, 2 * p * (a + c) - (a -= c) * a - p * p)) / (2 * c);
          o.x = t.x + f * l + b * u, o.y = t.y + f * u - b * l;
        } else
          o.x = t.x + a, o.y = t.y;
      }
      n.layout.tree = function() {
        var t = n.layout.hierarchy().sort(null).value(null), r = Tc, o = [1, 1], a = null;
        function l(_, x) {
          var E = t.call(this, _, x), P = E[0], W = u(P);
          if (mr(W, p), W.parent.m = -W.z, ra(W, c), a) ra(P, b);
          else {
            var O = P, N = P, I = P;
            ra(P, function(ct) {
              ct.x < O.x && (O = ct), ct.x > N.x && (N = ct), ct.depth > I.depth && (I = ct);
            });
            var Y = r(O, N) / 2 - O.x, q = o[0] / (N.x + r(N, O) / 2 + Y), B = o[1] / (I.depth || 1);
            ra(P, function(ct) {
              ct.x = (ct.x + Y) * q, ct.y = ct.depth * B;
            });
          }
          return E;
        }
        function u(_) {
          for (var x = {
            A: null,
            children: [_]
          }, E = [x], P; (P = E.pop()) != null; )
            for (var W = P.children, O, N = 0, I = W.length; N < I; ++N)
              E.push((W[N] = O = {
                _: W[N],
                parent: P,
                children: (O = W[N].children) && O.slice() || [],
                A: null,
                a: null,
                z: 0,
                m: 0,
                c: 0,
                s: 0,
                t: null,
                i: N
              }).a = O);
          return x.children[0];
        }
        function p(_) {
          var x = _.children, E = _.parent.children, P = _.i ? E[_.i - 1] : null;
          if (x.length) {
            Qm(_);
            var W = (x[0].z + x[x.length - 1].z) / 2;
            P ? (_.z = P.z + r(_._, P._), _.m = _.z - W) : _.z = W;
          } else P && (_.z = P.z + r(_._, P._));
          _.parent.A = f(_, P, _.parent.A || E[0]);
        }
        function c(_) {
          _._.x = _.z + _.parent.m, _.m += _.parent.m;
        }
        function f(_, x, E) {
          if (x) {
            for (var P = _, W = _, O = x, N = P.parent.children[0], I = P.m, Y = W.m, q = O.m, B = N.m, ct; O = Ls(O), P = Ts(P), O && P; )
              N = Ts(N), W = Ls(W), W.a = _, ct = O.z + q - P.z - I + r(O._, P._), ct > 0 && (Xm(Jm(O, _, E), _, ct), I += ct, Y += ct), q += O.m, I += P.m, B += N.m, Y += W.m;
            O && !Ls(W) && (W.t = O, W.m += q - Y), P && !Ts(N) && (N.t = P, N.m += I - B, E = _);
          }
          return E;
        }
        function b(_) {
          _.x *= o[0], _.y = _.depth * o[1];
        }
        return l.separation = function(_) {
          return arguments.length ? (r = _, l) : r;
        }, l.size = function(_) {
          return arguments.length ? (a = (o = _) == null ? b : null, l) : a ? null : o;
        }, l.nodeSize = function(_) {
          return arguments.length ? (a = (o = _) == null ? null : b, l) : a ? o : null;
        }, na(l, t);
      };
      function Tc(t, r) {
        return t.parent == r.parent ? 1 : 2;
      }
      function Ts(t) {
        var r = t.children;
        return r.length ? r[0] : t.t;
      }
      function Ls(t) {
        var r = t.children, o;
        return (o = r.length) ? r[o - 1] : t.t;
      }
      function Xm(t, r, o) {
        var a = o / (r.i - t.i);
        r.c -= a, r.s += o, t.c += a, r.z += o, r.m += o;
      }
      function Qm(t) {
        for (var r = 0, o = 0, a = t.children, l = a.length, u; --l >= 0; )
          u = a[l], u.z += r, u.m += r, r += u.s + (o += u.c);
      }
      function Jm(t, r, o) {
        return t.a.parent === r.parent ? t.a : o;
      }
      n.layout.cluster = function() {
        var t = n.layout.hierarchy().sort(null).value(null), r = Tc, o = [1, 1], a = !1;
        function l(u, p) {
          var c = t.call(this, u, p), f = c[0], b, _ = 0;
          mr(f, function(O) {
            var N = O.children;
            N && N.length ? (O.x = tg(N), O.y = Zm(N)) : (O.x = b ? _ += r(O, b) : 0, O.y = 0, b = O);
          });
          var x = Lc(f), E = Nc(f), P = x.x - r(x, E) / 2, W = E.x + r(E, x) / 2;
          return mr(f, a ? function(O) {
            O.x = (O.x - f.x) * o[0], O.y = (f.y - O.y) * o[1];
          } : function(O) {
            O.x = (O.x - P) / (W - P) * o[0], O.y = (1 - (f.y ? O.y / f.y : 1)) * o[1];
          }), c;
        }
        return l.separation = function(u) {
          return arguments.length ? (r = u, l) : r;
        }, l.size = function(u) {
          return arguments.length ? (a = (o = u) == null, l) : a ? null : o;
        }, l.nodeSize = function(u) {
          return arguments.length ? (a = (o = u) != null, l) : a ? o : null;
        }, na(l, t);
      };
      function Zm(t) {
        return 1 + n.max(t, function(r) {
          return r.y;
        });
      }
      function tg(t) {
        return t.reduce(function(r, o) {
          return r + o.x;
        }, 0) / t.length;
      }
      function Lc(t) {
        var r = t.children;
        return r && r.length ? Lc(r[0]) : t;
      }
      function Nc(t) {
        var r = t.children, o;
        return r && (o = r.length) ? Nc(r[o - 1]) : t;
      }
      n.layout.treemap = function() {
        var t = n.layout.hierarchy(), r = Math.round, o = [1, 1], a = null, l = Ns, u = !1, p, c = "squarify", f = 0.5 * (1 + Math.sqrt(5));
        function b(O, N) {
          for (var I = -1, Y = O.length, q, B; ++I < Y; )
            B = (q = O[I]).value * (N < 0 ? 0 : N), q.area = isNaN(B) || B <= 0 ? 0 : B;
        }
        function _(O) {
          var N = O.children;
          if (N && N.length) {
            var I = l(O), Y = [], q = N.slice(), B, ct = 1 / 0, ut, st = c === "slice" ? I.dx : c === "dice" ? I.dy : c === "slice-dice" ? O.depth & 1 ? I.dy : I.dx : Math.min(I.dx, I.dy), rt;
            for (b(q, I.dx * I.dy / O.value), Y.area = 0; (rt = q.length) > 0; )
              Y.push(B = q[rt - 1]), Y.area += B.area, c !== "squarify" || (ut = E(Y, st)) <= ct ? (q.pop(), ct = ut) : (Y.area -= Y.pop().area, P(Y, st, I, !1), st = Math.min(I.dx, I.dy), Y.length = Y.area = 0, ct = 1 / 0);
            Y.length && (P(Y, st, I, !0), Y.length = Y.area = 0), N.forEach(_);
          }
        }
        function x(O) {
          var N = O.children;
          if (N && N.length) {
            var I = l(O), Y = N.slice(), q, B = [];
            for (b(Y, I.dx * I.dy / O.value), B.area = 0; q = Y.pop(); )
              B.push(q), B.area += q.area, q.z != null && (P(B, q.z ? I.dx : I.dy, I, !Y.length), B.length = B.area = 0);
            N.forEach(x);
          }
        }
        function E(O, N) {
          for (var I = O.area, Y, q = 0, B = 1 / 0, ct = -1, ut = O.length; ++ct < ut; )
            (Y = O[ct].area) && (Y < B && (B = Y), Y > q && (q = Y));
          return I *= I, N *= N, I ? Math.max(N * q * f / I, I / (N * B * f)) : 1 / 0;
        }
        function P(O, N, I, Y) {
          var q = -1, B = O.length, ct = I.x, ut = I.y, st = N ? r(O.area / N) : 0, rt;
          if (N == I.dx) {
            for ((Y || st > I.dy) && (st = I.dy); ++q < B; )
              rt = O[q], rt.x = ct, rt.y = ut, rt.dy = st, ct += rt.dx = Math.min(I.x + I.dx - ct, st ? r(rt.area / st) : 0);
            rt.z = !0, rt.dx += I.x + I.dx - ct, I.y += st, I.dy -= st;
          } else {
            for ((Y || st > I.dx) && (st = I.dx); ++q < B; )
              rt = O[q], rt.x = ct, rt.y = ut, rt.dx = st, ut += rt.dy = Math.min(I.y + I.dy - ut, st ? r(rt.area / st) : 0);
            rt.z = !1, rt.dy += I.y + I.dy - ut, I.x += st, I.dx -= st;
          }
        }
        function W(O) {
          var N = p || t(O), I = N[0];
          return I.x = I.y = 0, I.value ? (I.dx = o[0], I.dy = o[1]) : I.dx = I.dy = 0, p && t.revalue(I), b([I], I.dx * I.dy / I.value), (p ? x : _)(I), u && (p = N), N;
        }
        return W.size = function(O) {
          return arguments.length ? (o = O, W) : o;
        }, W.padding = function(O) {
          if (!arguments.length) return a;
          function N(q) {
            var B = O.call(W, q, q.depth);
            return B == null ? Ns(q) : Ac(q, typeof B == "number" ? [B, B, B, B] : B);
          }
          function I(q) {
            return Ac(q, O);
          }
          var Y;
          return l = (a = O) == null ? Ns : (Y = typeof O) == "function" ? N : (Y === "number" && (O = [O, O, O, O]), I), W;
        }, W.round = function(O) {
          return arguments.length ? (r = O ? Math.round : Number, W) : r != Number;
        }, W.sticky = function(O) {
          return arguments.length ? (u = O, p = null, W) : u;
        }, W.ratio = function(O) {
          return arguments.length ? (f = O, W) : f;
        }, W.mode = function(O) {
          return arguments.length ? (c = O + "", W) : c;
        }, na(W, t);
      };
      function Ns(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function Ac(t, r) {
        var o = t.x + r[3], a = t.y + r[0], l = t.dx - r[1] - r[3], u = t.dy - r[0] - r[2];
        return l < 0 && (o += l / 2, l = 0), u < 0 && (a += u / 2, u = 0), {
          x: o,
          y: a,
          dx: l,
          dy: u
        };
      }
      n.random = {
        normal: function(t, r) {
          var o = arguments.length;
          return o < 2 && (r = 1), o < 1 && (t = 0), function() {
            var a, l, u;
            do
              a = Math.random() * 2 - 1, l = Math.random() * 2 - 1, u = a * a + l * l;
            while (!u || u > 1);
            return t + r * a * Math.sqrt(-2 * Math.log(u) / u);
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
            for (var r = 0, o = 0; o < t; o++) r += Math.random();
            return r;
          };
        }
      }, n.scale = {};
      function Ro(t) {
        var r = t[0], o = t[t.length - 1];
        return r < o ? [r, o] : [o, r];
      }
      function ri(t) {
        return t.rangeExtent ? t.rangeExtent() : Ro(t.range());
      }
      function eg(t, r, o, a) {
        var l = o(t[0], t[1]), u = a(r[0], r[1]);
        return function(p) {
          return u(l(p));
        };
      }
      function oi(t, r) {
        var o = 0, a = t.length - 1, l = t[o], u = t[a], p;
        return u < l && (p = o, o = a, a = p, p = l, l = u, u = p), t[o] = r.floor(l), t[a] = r.ceil(u), t;
      }
      function Pc(t) {
        return t ? {
          floor: function(r) {
            return Math.floor(r / t) * t;
          },
          ceil: function(r) {
            return Math.ceil(r / t) * t;
          }
        } : ng;
      }
      var ng = {
        floor: bt,
        ceil: bt
      };
      function rg(t, r, o, a) {
        var l = [], u = [], p = 0, c = Math.min(t.length, r.length) - 1;
        for (t[c] < t[0] && (t = t.slice().reverse(), r = r.slice().reverse()); ++p <= c; )
          l.push(o(t[p - 1], t[p])), u.push(a(r[p - 1], r[p]));
        return function(f) {
          var b = n.bisect(t, f, 1, c) - 1;
          return u[b](l[b](f));
        };
      }
      n.scale.linear = function() {
        return $c([0, 1], [0, 1], no, !1);
      };
      function $c(t, r, o, a) {
        var l, u;
        function p() {
          var f = Math.min(t.length, r.length) > 2 ? rg : eg, b = a ? xm : km;
          return l = f(t, r, b, o), u = f(r, t, b, no), c;
        }
        function c(f) {
          return l(f);
        }
        return c.invert = function(f) {
          return u(f);
        }, c.domain = function(f) {
          return arguments.length ? (t = f.map(Number), p()) : t;
        }, c.range = function(f) {
          return arguments.length ? (r = f, p()) : r;
        }, c.rangeRound = function(f) {
          return c.range(f).interpolate(bc);
        }, c.clamp = function(f) {
          return arguments.length ? (a = f, p()) : a;
        }, c.interpolate = function(f) {
          return arguments.length ? (o = f, p()) : o;
        }, c.ticks = function(f) {
          return Ps(t, f);
        }, c.tickFormat = function(f, b) {
          return $s(t, f, b);
        }, c.nice = function(f) {
          return Ic(t, f), p();
        }, c.copy = function() {
          return $c(t, r, o, a);
        }, p();
      }
      function As(t, r) {
        return n.rebind(t, r, "range", "rangeRound", "interpolate", "clamp");
      }
      function Ic(t, r) {
        return oi(t, Pc(To(t, r)[2])), oi(t, Pc(To(t, r)[2])), t;
      }
      function To(t, r) {
        r == null && (r = 10);
        var o = Ro(t), a = o[1] - o[0], l = Math.pow(10, Math.floor(Math.log(a / r) / Math.LN10)), u = r / a * l;
        return u <= 0.15 ? l *= 10 : u <= 0.35 ? l *= 5 : u <= 0.75 && (l *= 2), o[0] = Math.ceil(o[0] / l) * l, o[1] = Math.floor(o[1] / l) * l + l * 0.5, o[2] = l, o;
      }
      function Ps(t, r) {
        return n.range.apply(n, To(t, r));
      }
      function $s(t, r, o) {
        var a = To(t, r);
        if (o) {
          var l = pu.exec(o);
          if (l.shift(), l[8] === "s") {
            var u = n.formatPrefix(Math.max(M(a[0]), M(a[1])));
            return l[7] || (l[7] = "." + ai(u.scale(a[2]))), l[8] = "f", o = n.format(l.join("")), function(p) {
              return o(u.scale(p)) + u.symbol;
            };
          }
          l[7] || (l[7] = "." + ag(l[8], a)), o = l.join("");
        } else
          o = ",." + ai(a[2]) + "f";
        return n.format(o);
      }
      var og = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function ai(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function ag(t, r) {
        var o = ai(r[2]);
        return t in og ? Math.abs(o - ai(Math.max(M(r[0]), M(r[1])))) + +(t !== "e") : o - (t === "%") * 2;
      }
      n.scale.log = function() {
        return Fc(n.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function Fc(t, r, o, a) {
        function l(c) {
          return (o ? Math.log(c < 0 ? 0 : c) : -Math.log(c > 0 ? 0 : -c)) / Math.log(r);
        }
        function u(c) {
          return o ? Math.pow(r, c) : -Math.pow(r, -c);
        }
        function p(c) {
          return t(l(c));
        }
        return p.invert = function(c) {
          return u(t.invert(c));
        }, p.domain = function(c) {
          return arguments.length ? (o = c[0] >= 0, t.domain((a = c.map(Number)).map(l)), p) : a;
        }, p.base = function(c) {
          return arguments.length ? (r = +c, t.domain(a.map(l)), p) : r;
        }, p.nice = function() {
          var c = oi(a.map(l), o ? Math : ig);
          return t.domain(c), a = c.map(u), p;
        }, p.ticks = function() {
          var c = Ro(a), f = [], b = c[0], _ = c[1], x = Math.floor(l(b)), E = Math.ceil(l(_)), P = r % 1 ? 2 : r;
          if (isFinite(E - x)) {
            if (o) {
              for (; x < E; x++) for (var W = 1; W < P; W++) f.push(u(x) * W);
              f.push(u(x));
            } else
              for (f.push(u(x)); x++ < E; ) for (var W = P - 1; W > 0; W--) f.push(u(x) * W);
            for (x = 0; f[x] < b; x++)
              ;
            for (E = f.length; f[E - 1] > _; E--)
              ;
            f = f.slice(x, E);
          }
          return f;
        }, p.tickFormat = function(c, f) {
          if (!arguments.length) return qc;
          arguments.length < 2 ? f = qc : typeof f != "function" && (f = n.format(f));
          var b = Math.max(1, r * c / p.ticks().length);
          return function(_) {
            var x = _ / u(Math.round(l(_)));
            return x * r < r - 0.5 && (x *= r), x <= b ? f(_) : "";
          };
        }, p.copy = function() {
          return Fc(t.copy(), r, o, a);
        }, As(p, t);
      }
      var qc = n.format(".0e"), ig = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      n.scale.pow = function() {
        return zc(n.scale.linear(), 1, [0, 1]);
      };
      function zc(t, r, o) {
        var a = ii(r), l = ii(1 / r);
        function u(p) {
          return t(a(p));
        }
        return u.invert = function(p) {
          return l(t.invert(p));
        }, u.domain = function(p) {
          return arguments.length ? (t.domain((o = p.map(Number)).map(a)), u) : o;
        }, u.ticks = function(p) {
          return Ps(o, p);
        }, u.tickFormat = function(p, c) {
          return $s(o, p, c);
        }, u.nice = function(p) {
          return u.domain(Ic(o, p));
        }, u.exponent = function(p) {
          return arguments.length ? (a = ii(r = p), l = ii(1 / r), t.domain(o.map(a)), u) : r;
        }, u.copy = function() {
          return zc(t.copy(), r, o);
        }, As(u, t);
      }
      function ii(t) {
        return function(r) {
          return r < 0 ? -Math.pow(-r, t) : Math.pow(r, t);
        };
      }
      n.scale.sqrt = function() {
        return n.scale.pow().exponent(0.5);
      }, n.scale.ordinal = function() {
        return Uc([], {
          t: "range",
          a: [[]]
        });
      };
      function Uc(t, r) {
        var o, a, l;
        function u(c) {
          return a[((o.get(c) || (r.t === "range" ? o.set(c, t.push(c)) : NaN)) - 1) % a.length];
        }
        function p(c, f) {
          return n.range(t.length).map(function(b) {
            return c + f * b;
          });
        }
        return u.domain = function(c) {
          if (!arguments.length) return t;
          t = [], o = new lt();
          for (var f = -1, b = c.length, _; ++f < b; ) o.has(_ = c[f]) || o.set(_, t.push(_));
          return u[r.t].apply(u, r.a);
        }, u.range = function(c) {
          return arguments.length ? (a = c, l = 0, r = {
            t: "range",
            a: arguments
          }, u) : a;
        }, u.rangePoints = function(c, f) {
          arguments.length < 2 && (f = 0);
          var b = c[0], _ = c[1], x = t.length < 2 ? (b = (b + _) / 2, 0) : (_ - b) / (t.length - 1 + f);
          return a = p(b + x * f / 2, x), l = 0, r = {
            t: "rangePoints",
            a: arguments
          }, u;
        }, u.rangeRoundPoints = function(c, f) {
          arguments.length < 2 && (f = 0);
          var b = c[0], _ = c[1], x = t.length < 2 ? (b = _ = Math.round((b + _) / 2), 0) : (_ - b) / (t.length - 1 + f) | 0;
          return a = p(b + Math.round(x * f / 2 + (_ - b - (t.length - 1 + f) * x) / 2), x), l = 0, r = {
            t: "rangeRoundPoints",
            a: arguments
          }, u;
        }, u.rangeBands = function(c, f, b) {
          arguments.length < 2 && (f = 0), arguments.length < 3 && (b = f);
          var _ = c[1] < c[0], x = c[_ - 0], E = c[1 - _], P = (E - x) / (t.length - f + 2 * b);
          return a = p(x + P * b, P), _ && a.reverse(), l = P * (1 - f), r = {
            t: "rangeBands",
            a: arguments
          }, u;
        }, u.rangeRoundBands = function(c, f, b) {
          arguments.length < 2 && (f = 0), arguments.length < 3 && (b = f);
          var _ = c[1] < c[0], x = c[_ - 0], E = c[1 - _], P = Math.floor((E - x) / (t.length - f + 2 * b));
          return a = p(x + Math.round((E - x - (t.length - f) * P) / 2), P), _ && a.reverse(), l = Math.round(P * (1 - f)), r = {
            t: "rangeRoundBands",
            a: arguments
          }, u;
        }, u.rangeBand = function() {
          return l;
        }, u.rangeExtent = function() {
          return Ro(r.a[0]);
        }, u.copy = function() {
          return Uc(t, r);
        }, u.domain(t);
      }
      n.scale.category10 = function() {
        return n.scale.ordinal().range(sg);
      }, n.scale.category20 = function() {
        return n.scale.ordinal().range(lg);
      }, n.scale.category20b = function() {
        return n.scale.ordinal().range(ug);
      }, n.scale.category20c = function() {
        return n.scale.ordinal().range(cg);
      };
      var sg = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(xa), lg = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(xa), ug = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(xa), cg = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(xa);
      n.scale.quantile = function() {
        return jc([], []);
      };
      function jc(t, r) {
        var o;
        function a() {
          var u = 0, p = r.length;
          for (o = []; ++u < p; ) o[u - 1] = n.quantile(t, u / p);
          return l;
        }
        function l(u) {
          if (!isNaN(u = +u)) return r[n.bisect(o, u)];
        }
        return l.domain = function(u) {
          return arguments.length ? (t = u.map(j).filter(H).sort(k), a()) : t;
        }, l.range = function(u) {
          return arguments.length ? (r = u, a()) : r;
        }, l.quantiles = function() {
          return o;
        }, l.invertExtent = function(u) {
          return u = r.indexOf(u), u < 0 ? [NaN, NaN] : [u > 0 ? o[u - 1] : t[0], u < o.length ? o[u] : t[t.length - 1]];
        }, l.copy = function() {
          return jc(t, r);
        }, a();
      }
      n.scale.quantize = function() {
        return Bc(0, 1, [0, 1]);
      };
      function Bc(t, r, o) {
        var a, l;
        function u(c) {
          return o[Math.max(0, Math.min(l, Math.floor(a * (c - t))))];
        }
        function p() {
          return a = o.length / (r - t), l = o.length - 1, u;
        }
        return u.domain = function(c) {
          return arguments.length ? (t = +c[0], r = +c[c.length - 1], p()) : [t, r];
        }, u.range = function(c) {
          return arguments.length ? (o = c, p()) : o;
        }, u.invertExtent = function(c) {
          return c = o.indexOf(c), c = c < 0 ? NaN : c / a + t, [c, c + 1 / a];
        }, u.copy = function() {
          return Bc(t, r, o);
        }, p();
      }
      n.scale.threshold = function() {
        return Hc([0.5], [0, 1]);
      };
      function Hc(t, r) {
        function o(a) {
          if (a <= a) return r[n.bisect(t, a)];
        }
        return o.domain = function(a) {
          return arguments.length ? (t = a, o) : t;
        }, o.range = function(a) {
          return arguments.length ? (r = a, o) : r;
        }, o.invertExtent = function(a) {
          return a = r.indexOf(a), [t[a - 1], t[a]];
        }, o.copy = function() {
          return Hc(t, r);
        }, o;
      }
      n.scale.identity = function() {
        return Vc([0, 1]);
      };
      function Vc(t) {
        function r(o) {
          return +o;
        }
        return r.invert = r, r.domain = r.range = function(o) {
          return arguments.length ? (t = o.map(r), r) : t;
        }, r.ticks = function(o) {
          return Ps(t, o);
        }, r.tickFormat = function(o, a) {
          return $s(t, o, a);
        }, r.copy = function() {
          return Vc(t);
        }, r;
      }
      n.svg = {};
      function dg() {
        return 0;
      }
      n.svg.arc = function() {
        var t = pg, r = fg, o = dg, a = si, l = Wc, u = Yc, p = hg;
        function c() {
          var b = Math.max(0, +t.apply(this, arguments)), _ = Math.max(0, +r.apply(this, arguments)), x = l.apply(this, arguments) - ft, E = u.apply(this, arguments) - ft, P = Math.abs(E - x), W = x > E ? 0 : 1;
          if (_ < b && (O = _, _ = b, b = O), P >= Z) return f(_, W) + (b ? f(b, 1 - W) : "") + "Z";
          var O, N, I, Y, q = 0, B = 0, ct, ut, st, rt, wt, Ct, Vt, Pt, qt = [];
          if ((Y = (+p.apply(this, arguments) || 0) / 2) && (I = a === si ? Math.sqrt(b * b + _ * _) : +a.apply(this, arguments), W || (B *= -1), _ && (B = we(I / _ * Math.sin(Y))), b && (q = we(I / b * Math.sin(Y)))), _) {
            ct = _ * Math.cos(x + B), ut = _ * Math.sin(x + B), st = _ * Math.cos(E - B), rt = _ * Math.sin(E - B);
            var ht = Math.abs(E - x - 2 * B) <= Ot ? 0 : 1;
            if (B && li(ct, ut, st, rt) === W ^ ht) {
              var xt = (x + E) / 2;
              ct = _ * Math.cos(xt), ut = _ * Math.sin(xt), st = rt = null;
            }
          } else
            ct = ut = 0;
          if (b) {
            wt = b * Math.cos(E - q), Ct = b * Math.sin(E - q), Vt = b * Math.cos(x + q), Pt = b * Math.sin(x + q);
            var Rt = Math.abs(x - E + 2 * q) <= Ot ? 0 : 1;
            if (q && li(wt, Ct, Vt, Pt) === 1 - W ^ Rt) {
              var mt = (x + E) / 2;
              wt = b * Math.cos(mt), Ct = b * Math.sin(mt), Vt = Pt = null;
            }
          } else
            wt = Ct = 0;
          if (P > et && (O = Math.min(Math.abs(_ - b) / 2, +o.apply(this, arguments))) > 1e-3) {
            N = b < _ ^ W ? 0 : 1;
            var Dt = O, Xt = O;
            if (P < Ot) {
              var fe = Vt == null ? [wt, Ct] : st == null ? [ct, ut] : vs([ct, ut], [Vt, Pt], [st, rt], [wt, Ct]), _e = ct - fe[0], Ne = ut - fe[1], Be = st - fe[0], Mn = rt - fe[1], Fn = 1 / Math.sin(Math.acos((_e * Be + Ne * Mn) / (Math.sqrt(_e * _e + Ne * Ne) * Math.sqrt(Be * Be + Mn * Mn))) / 2), Rn = Math.sqrt(fe[0] * fe[0] + fe[1] * fe[1]);
              Xt = Math.min(O, (b - Rn) / (Fn - 1)), Dt = Math.min(O, (_ - Rn) / (Fn + 1));
            }
            if (st != null) {
              var jn = ui(Vt == null ? [wt, Ct] : [Vt, Pt], [ct, ut], _, Dt, W), kn = ui([st, rt], [wt, Ct], _, Dt, W);
              O === Dt ? qt.push("M", jn[0], "A", Dt, ",", Dt, " 0 0,", N, " ", jn[1], "A", _, ",", _, " 0 ", 1 - W ^ li(jn[1][0], jn[1][1], kn[1][0], kn[1][1]), ",", W, " ", kn[1], "A", Dt, ",", Dt, " 0 0,", N, " ", kn[0]) : qt.push("M", jn[0], "A", Dt, ",", Dt, " 0 1,", N, " ", kn[0]);
            } else
              qt.push("M", ct, ",", ut);
            if (Vt != null) {
              var Bn = ui([ct, ut], [Vt, Pt], b, -Xt, W), ao = ui([wt, Ct], st == null ? [ct, ut] : [st, rt], b, -Xt, W);
              O === Xt ? qt.push("L", ao[0], "A", Xt, ",", Xt, " 0 0,", N, " ", ao[1], "A", b, ",", b, " 0 ", W ^ li(ao[1][0], ao[1][1], Bn[1][0], Bn[1][1]), ",", 1 - W, " ", Bn[1], "A", Xt, ",", Xt, " 0 0,", N, " ", Bn[0]) : qt.push("L", ao[0], "A", Xt, ",", Xt, " 0 0,", N, " ", Bn[0]);
            } else
              qt.push("L", wt, ",", Ct);
          } else
            qt.push("M", ct, ",", ut), st != null && qt.push("A", _, ",", _, " 0 ", ht, ",", W, " ", st, ",", rt), qt.push("L", wt, ",", Ct), Vt != null && qt.push("A", b, ",", b, " 0 ", Rt, ",", 1 - W, " ", Vt, ",", Pt);
          return qt.push("Z"), qt.join("");
        }
        function f(b, _) {
          return "M0," + b + "A" + b + "," + b + " 0 1," + _ + " 0," + -b + "A" + b + "," + b + " 0 1," + _ + " 0," + b;
        }
        return c.innerRadius = function(b) {
          return arguments.length ? (t = ze(b), c) : t;
        }, c.outerRadius = function(b) {
          return arguments.length ? (r = ze(b), c) : r;
        }, c.cornerRadius = function(b) {
          return arguments.length ? (o = ze(b), c) : o;
        }, c.padRadius = function(b) {
          return arguments.length ? (a = b == si ? si : ze(b), c) : a;
        }, c.startAngle = function(b) {
          return arguments.length ? (l = ze(b), c) : l;
        }, c.endAngle = function(b) {
          return arguments.length ? (u = ze(b), c) : u;
        }, c.padAngle = function(b) {
          return arguments.length ? (p = ze(b), c) : p;
        }, c.centroid = function() {
          var b = (+t.apply(this, arguments) + +r.apply(this, arguments)) / 2, _ = (+l.apply(this, arguments) + +u.apply(this, arguments)) / 2 - ft;
          return [Math.cos(_) * b, Math.sin(_) * b];
        }, c;
      };
      var si = "auto";
      function pg(t) {
        return t.innerRadius;
      }
      function fg(t) {
        return t.outerRadius;
      }
      function Wc(t) {
        return t.startAngle;
      }
      function Yc(t) {
        return t.endAngle;
      }
      function hg(t) {
        return t && t.padAngle;
      }
      function li(t, r, o, a) {
        return (t - o) * r - (r - a) * t > 0 ? 0 : 1;
      }
      function ui(t, r, o, a, l) {
        var u = t[0] - r[0], p = t[1] - r[1], c = (l ? a : -a) / Math.sqrt(u * u + p * p), f = c * p, b = -c * u, _ = t[0] + f, x = t[1] + b, E = r[0] + f, P = r[1] + b, W = (_ + E) / 2, O = (x + P) / 2, N = E - _, I = P - x, Y = N * N + I * I, q = o - a, B = _ * P - E * x, ct = (I < 0 ? -1 : 1) * Math.sqrt(Math.max(0, q * q * Y - B * B)), ut = (B * I - N * ct) / Y, st = (-B * N - I * ct) / Y, rt = (B * I + N * ct) / Y, wt = (-B * N + I * ct) / Y, Ct = ut - W, Vt = st - O, Pt = rt - W, qt = wt - O;
        return Ct * Ct + Vt * Vt > Pt * Pt + qt * qt && (ut = rt, st = wt), [[ut - f, st - b], [ut * o / q, st * o / q]];
      }
      function Gc(t) {
        var r = Eo, o = Xo, a = Yo, l = dr, u = l.key, p = 0.7;
        function c(f) {
          var b = [], _ = [], x = -1, E = f.length, P, W = ze(r), O = ze(o);
          function N() {
            b.push("M", l(t(_), p));
          }
          for (; ++x < E; )
            a.call(this, P = f[x], x) ? _.push([+W.call(this, P, x), +O.call(this, P, x)]) : _.length && (N(), _ = []);
          return _.length && N(), b.length ? b.join("") : null;
        }
        return c.x = function(f) {
          return arguments.length ? (r = f, c) : r;
        }, c.y = function(f) {
          return arguments.length ? (o = f, c) : o;
        }, c.defined = function(f) {
          return arguments.length ? (a = f, c) : a;
        }, c.interpolate = function(f) {
          return arguments.length ? (typeof f == "function" ? u = l = f : u = (l = Is.get(f) || dr).key, c) : u;
        }, c.tension = function(f) {
          return arguments.length ? (p = f, c) : p;
        }, c;
      }
      n.svg.line = function() {
        return Gc(bt);
      };
      var Is = n.map({
        linear: dr,
        "linear-closed": Kc,
        step: mg,
        "step-before": Fs,
        "step-after": qs,
        basis: Xc,
        "basis-open": _g,
        "basis-closed": vg,
        bundle: wg,
        cardinal: yg,
        "cardinal-open": gg,
        "cardinal-closed": bg,
        monotone: Eg
      });
      Is.forEach(function(t, r) {
        r.key = t, r.closed = /-closed$/.test(t);
      });
      function dr(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function Kc(t) {
        return t.join("L") + "Z";
      }
      function mg(t) {
        for (var r = 0, o = t.length, a = t[0], l = [a[0], ",", a[1]]; ++r < o; ) l.push("H", (a[0] + (a = t[r])[0]) / 2, "V", a[1]);
        return o > 1 && l.push("H", a[0]), l.join("");
      }
      function Fs(t) {
        for (var r = 0, o = t.length, a = t[0], l = [a[0], ",", a[1]]; ++r < o; ) l.push("V", (a = t[r])[1], "H", a[0]);
        return l.join("");
      }
      function qs(t) {
        for (var r = 0, o = t.length, a = t[0], l = [a[0], ",", a[1]]; ++r < o; ) l.push("H", (a = t[r])[0], "V", a[1]);
        return l.join("");
      }
      function gg(t, r) {
        return t.length < 4 ? dr(t) : t[1] + ci(t.slice(1, -1), zs(t, r));
      }
      function bg(t, r) {
        return t.length < 3 ? Kc(t) : t[0] + ci((t.push(t[0]), t), zs([t[t.length - 2]].concat(t, [t[1]]), r));
      }
      function yg(t, r) {
        return t.length < 3 ? dr(t) : t[0] + ci(t, zs(t, r));
      }
      function ci(t, r) {
        if (r.length < 1 || t.length != r.length && t.length != r.length + 2)
          return dr(t);
        var o = t.length != r.length, a = "", l = t[0], u = t[1], p = r[0], c = p, f = 1;
        if (o && (a += "Q" + (u[0] - p[0] * 2 / 3) + "," + (u[1] - p[1] * 2 / 3) + "," + u[0] + "," + u[1], l = t[1], f = 2), r.length > 1) {
          c = r[1], u = t[f], f++, a += "C" + (l[0] + p[0]) + "," + (l[1] + p[1]) + "," + (u[0] - c[0]) + "," + (u[1] - c[1]) + "," + u[0] + "," + u[1];
          for (var b = 2; b < r.length; b++, f++)
            u = t[f], c = r[b], a += "S" + (u[0] - c[0]) + "," + (u[1] - c[1]) + "," + u[0] + "," + u[1];
        }
        if (o) {
          var _ = t[f];
          a += "Q" + (u[0] + c[0] * 2 / 3) + "," + (u[1] + c[1] * 2 / 3) + "," + _[0] + "," + _[1];
        }
        return a;
      }
      function zs(t, r) {
        for (var o = [], a = (1 - r) / 2, l, u = t[0], p = t[1], c = 1, f = t.length; ++c < f; )
          l = u, u = p, p = t[c], o.push([a * (p[0] - l[0]), a * (p[1] - l[1])]);
        return o;
      }
      function Xc(t) {
        if (t.length < 3) return dr(t);
        var r = 1, o = t.length, a = t[0], l = a[0], u = a[1], p = [l, l, l, (a = t[1])[0]], c = [u, u, u, a[1]], f = [l, ",", u, "L", Jn($r, p), ",", Jn($r, c)];
        for (t.push(t[o - 1]); ++r <= o; )
          a = t[r], p.shift(), p.push(a[0]), c.shift(), c.push(a[1]), Us(f, p, c);
        return t.pop(), f.push("L", a), f.join("");
      }
      function _g(t) {
        if (t.length < 4) return dr(t);
        for (var r = [], o = -1, a = t.length, l, u = [0], p = [0]; ++o < 3; )
          l = t[o], u.push(l[0]), p.push(l[1]);
        for (r.push(Jn($r, u) + "," + Jn($r, p)), --o; ++o < a; )
          l = t[o], u.shift(), u.push(l[0]), p.shift(), p.push(l[1]), Us(r, u, p);
        return r.join("");
      }
      function vg(t) {
        for (var r, o = -1, a = t.length, l = a + 4, u, p = [], c = []; ++o < 4; )
          u = t[o % a], p.push(u[0]), c.push(u[1]);
        for (r = [Jn($r, p), ",", Jn($r, c)], --o; ++o < l; )
          u = t[o % a], p.shift(), p.push(u[0]), c.shift(), c.push(u[1]), Us(r, p, c);
        return r.join("");
      }
      function wg(t, r) {
        var o = t.length - 1;
        if (o)
          for (var a = t[0][0], l = t[0][1], u = t[o][0] - a, p = t[o][1] - l, c = -1, f, b; ++c <= o; )
            f = t[c], b = c / o, f[0] = r * f[0] + (1 - r) * (a + b * u), f[1] = r * f[1] + (1 - r) * (l + b * p);
        return Xc(t);
      }
      function Jn(t, r) {
        return t[0] * r[0] + t[1] * r[1] + t[2] * r[2] + t[3] * r[3];
      }
      var Qc = [0, 2 / 3, 1 / 3, 0], Jc = [0, 1 / 3, 2 / 3, 0], $r = [0, 1 / 6, 2 / 3, 1 / 6];
      function Us(t, r, o) {
        t.push("C", Jn(Qc, r), ",", Jn(Qc, o), ",", Jn(Jc, r), ",", Jn(Jc, o), ",", Jn($r, r), ",", Jn($r, o));
      }
      function js(t, r) {
        return (r[1] - t[1]) / (r[0] - t[0]);
      }
      function kg(t) {
        for (var r = 0, o = t.length - 1, a = [], l = t[0], u = t[1], p = a[0] = js(l, u); ++r < o; )
          a[r] = (p + (p = js(l = u, u = t[r + 1]))) / 2;
        return a[r] = p, a;
      }
      function xg(t) {
        for (var r = [], o, a, l, u, p = kg(t), c = -1, f = t.length - 1; ++c < f; )
          o = js(t[c], t[c + 1]), M(o) < et ? p[c] = p[c + 1] = 0 : (a = p[c] / o, l = p[c + 1] / o, u = a * a + l * l, u > 9 && (u = o * 3 / Math.sqrt(u), p[c] = u * a, p[c + 1] = u * l));
        for (c = -1; ++c <= f; )
          u = (t[Math.min(f, c + 1)][0] - t[Math.max(0, c - 1)][0]) / (6 * (1 + p[c] * p[c])), r.push([u || 0, p[c] * u || 0]);
        return r;
      }
      function Eg(t) {
        return t.length < 3 ? dr(t) : t[0] + ci(t, xg(t));
      }
      n.svg.line.radial = function() {
        var t = Gc(Zc);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function Zc(t) {
        for (var r, o = -1, a = t.length, l, u; ++o < a; )
          r = t[o], l = r[0], u = r[1] - ft, r[0] = l * Math.cos(u), r[1] = l * Math.sin(u);
        return t;
      }
      function td(t) {
        var r = Eo, o = Eo, a = 0, l = Xo, u = Yo, p = dr, c = p.key, f = p, b = "L", _ = 0.7;
        function x(E) {
          var P = [], W = [], O = [], N = -1, I = E.length, Y, q = ze(r), B = ze(a), ct = r === o ? function() {
            return st;
          } : ze(o), ut = a === l ? function() {
            return rt;
          } : ze(l), st, rt;
          function wt() {
            P.push("M", p(t(O), _), b, f(t(W.reverse()), _), "Z");
          }
          for (; ++N < I; )
            u.call(this, Y = E[N], N) ? (W.push([st = +q.call(this, Y, N), rt = +B.call(this, Y, N)]), O.push([+ct.call(this, Y, N), +ut.call(this, Y, N)])) : W.length && (wt(), W = [], O = []);
          return W.length && wt(), P.length ? P.join("") : null;
        }
        return x.x = function(E) {
          return arguments.length ? (r = o = E, x) : o;
        }, x.x0 = function(E) {
          return arguments.length ? (r = E, x) : r;
        }, x.x1 = function(E) {
          return arguments.length ? (o = E, x) : o;
        }, x.y = function(E) {
          return arguments.length ? (a = l = E, x) : l;
        }, x.y0 = function(E) {
          return arguments.length ? (a = E, x) : a;
        }, x.y1 = function(E) {
          return arguments.length ? (l = E, x) : l;
        }, x.defined = function(E) {
          return arguments.length ? (u = E, x) : u;
        }, x.interpolate = function(E) {
          return arguments.length ? (typeof E == "function" ? c = p = E : c = (p = Is.get(E) || dr).key, f = p.reverse || p, b = p.closed ? "M" : "L", x) : c;
        }, x.tension = function(E) {
          return arguments.length ? (_ = E, x) : _;
        }, x;
      }
      Fs.reverse = qs, qs.reverse = Fs, n.svg.area = function() {
        return td(bt);
      }, n.svg.area.radial = function() {
        var t = td(Zc);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, n.svg.chord = function() {
        var t = ms, r = gs, o = Sg, a = Wc, l = Yc;
        function u(_, x) {
          var E = p(this, t, _, x), P = p(this, r, _, x);
          return "M" + E.p0 + f(E.r, E.p1, E.a1 - E.a0) + (c(E, P) ? b(E.r, E.p1, E.r, E.p0) : b(E.r, E.p1, P.r, P.p0) + f(P.r, P.p1, P.a1 - P.a0) + b(P.r, P.p1, E.r, E.p0)) + "Z";
        }
        function p(_, x, E, P) {
          var W = x.call(_, E, P), O = o.call(_, W, P), N = a.call(_, W, P) - ft, I = l.call(_, W, P) - ft;
          return {
            r: O,
            a0: N,
            a1: I,
            p0: [O * Math.cos(N), O * Math.sin(N)],
            p1: [O * Math.cos(I), O * Math.sin(I)]
          };
        }
        function c(_, x) {
          return _.a0 == x.a0 && _.a1 == x.a1;
        }
        function f(_, x, E) {
          return "A" + _ + "," + _ + " 0 " + +(E > Ot) + ",1 " + x;
        }
        function b(_, x, E, P) {
          return "Q 0,0 " + P;
        }
        return u.radius = function(_) {
          return arguments.length ? (o = ze(_), u) : o;
        }, u.source = function(_) {
          return arguments.length ? (t = ze(_), u) : t;
        }, u.target = function(_) {
          return arguments.length ? (r = ze(_), u) : r;
        }, u.startAngle = function(_) {
          return arguments.length ? (a = ze(_), u) : a;
        }, u.endAngle = function(_) {
          return arguments.length ? (l = ze(_), u) : l;
        }, u;
      };
      function Sg(t) {
        return t.radius;
      }
      n.svg.diagonal = function() {
        var t = ms, r = gs, o = ed;
        function a(l, u) {
          var p = t.call(this, l, u), c = r.call(this, l, u), f = (p.y + c.y) / 2, b = [p, {
            x: p.x,
            y: f
          }, {
            x: c.x,
            y: f
          }, c];
          return b = b.map(o), "M" + b[0] + "C" + b[1] + " " + b[2] + " " + b[3];
        }
        return a.source = function(l) {
          return arguments.length ? (t = ze(l), a) : t;
        }, a.target = function(l) {
          return arguments.length ? (r = ze(l), a) : r;
        }, a.projection = function(l) {
          return arguments.length ? (o = l, a) : o;
        }, a;
      };
      function ed(t) {
        return [t.x, t.y];
      }
      n.svg.diagonal.radial = function() {
        var t = n.svg.diagonal(), r = ed, o = t.projection;
        return t.projection = function(a) {
          return arguments.length ? o(Cg(r = a)) : r;
        }, t;
      };
      function Cg(t) {
        return function() {
          var r = t.apply(this, arguments), o = r[0], a = r[1] - ft;
          return [o * Math.cos(a), o * Math.sin(a)];
        };
      }
      n.svg.symbol = function() {
        var t = Dg, r = Og;
        function o(a, l) {
          return (rd.get(t.call(this, a, l)) || nd)(r.call(this, a, l));
        }
        return o.type = function(a) {
          return arguments.length ? (t = ze(a), o) : t;
        }, o.size = function(a) {
          return arguments.length ? (r = ze(a), o) : r;
        }, o;
      };
      function Og() {
        return 64;
      }
      function Dg() {
        return "circle";
      }
      function nd(t) {
        var r = Math.sqrt(t / Ot);
        return "M0," + r + "A" + r + "," + r + " 0 1,1 0," + -r + "A" + r + "," + r + " 0 1,1 0," + r + "Z";
      }
      var rd = n.map({
        circle: nd,
        cross: function(t) {
          var r = Math.sqrt(t / 5) / 2;
          return "M" + -3 * r + "," + -r + "H" + -r + "V" + -3 * r + "H" + r + "V" + -r + "H" + 3 * r + "V" + r + "H" + r + "V" + 3 * r + "H" + -r + "V" + r + "H" + -3 * r + "Z";
        },
        diamond: function(t) {
          var r = Math.sqrt(t / (2 * od)), o = r * od;
          return "M0," + -r + "L" + o + ",0 0," + r + " " + -o + ",0Z";
        },
        square: function(t) {
          var r = Math.sqrt(t) / 2;
          return "M" + -r + "," + -r + "L" + r + "," + -r + " " + r + "," + r + " " + -r + "," + r + "Z";
        },
        "triangle-down": function(t) {
          var r = Math.sqrt(t / di), o = r * di / 2;
          return "M0," + o + "L" + r + "," + -o + " " + -r + "," + -o + "Z";
        },
        "triangle-up": function(t) {
          var r = Math.sqrt(t / di), o = r * di / 2;
          return "M0," + -o + "L" + r + "," + o + " " + -r + "," + o + "Z";
        }
      });
      n.svg.symbolTypes = rd.keys();
      var di = Math.sqrt(3), od = Math.tan(30 * K);
      it.transition = function(t) {
        for (var r = ro || ++id, o = Hs(t), a = [], l, u, p = fi || {
          time: Date.now(),
          ease: am,
          delay: 0,
          duration: 250
        }, c = -1, f = this.length; ++c < f; ) {
          a.push(l = []);
          for (var b = this[c], _ = -1, x = b.length; ++_ < x; )
            (u = b[_]) && hi(u, _, o, r, p), l.push(u);
        }
        return oa(a, o, r);
      }, it.interrupt = function(t) {
        return this.each(t == null ? pi : ad(Hs(t)));
      };
      var pi = ad(Hs());
      function ad(t) {
        return function() {
          var r, o, a;
          (r = this[t]) && (a = r[o = r.active]) && (a.timer.c = null, a.timer.t = NaN, --r.count ? delete r[o] : delete this[t], r.active += 0.5, a.event && a.event.interrupt.call(this, this.__data__, a.index));
        };
      }
      function oa(t, r, o) {
        return ie(t, ln), t.namespace = r, t.id = o, t;
      }
      var ln = [], id = 0, ro, fi;
      ln.call = it.call, ln.empty = it.empty, ln.node = it.node, ln.size = it.size, n.transition = function(t, r) {
        return t && t.transition ? ro ? t.transition(r) : t : n.selection().transition(t);
      }, n.transition.prototype = ln, ln.select = function(t) {
        var r = this.id, o = this.namespace, a = [], l, u, p;
        t = Nt(t);
        for (var c = -1, f = this.length; ++c < f; ) {
          a.push(l = []);
          for (var b = this[c], _ = -1, x = b.length; ++_ < x; )
            (p = b[_]) && (u = t.call(p, p.__data__, _, c)) ? ("__data__" in p && (u.__data__ = p.__data__), hi(u, _, o, r, p[o][r]), l.push(u)) : l.push(null);
        }
        return oa(a, o, r);
      }, ln.selectAll = function(t) {
        var r = this.id, o = this.namespace, a = [], l, u, p, c, f;
        t = Zt(t);
        for (var b = -1, _ = this.length; ++b < _; )
          for (var x = this[b], E = -1, P = x.length; ++E < P; )
            if (p = x[E]) {
              f = p[o][r], u = t.call(p, p.__data__, E, b), a.push(l = []);
              for (var W = -1, O = u.length; ++W < O; )
                (c = u[W]) && hi(c, W, o, r, f), l.push(c);
            }
        return oa(a, o, r);
      }, ln.filter = function(t) {
        var r = [], o, a, l;
        typeof t != "function" && (t = St(t));
        for (var u = 0, p = this.length; u < p; u++) {
          r.push(o = []);
          for (var a = this[u], c = 0, f = a.length; c < f; c++)
            (l = a[c]) && t.call(l, l.__data__, c, u) && o.push(l);
        }
        return oa(r, this.namespace, this.id);
      }, ln.tween = function(t, r) {
        var o = this.id, a = this.namespace;
        return arguments.length < 2 ? this.node()[a][o].tween.get(t) : xe(this, r == null ? function(l) {
          l[a][o].tween.remove(t);
        } : function(l) {
          l[a][o].tween.set(t, r);
        });
      };
      function Bs(t, r, o, a) {
        var l = t.id, u = t.namespace;
        return xe(t, typeof o == "function" ? function(p, c, f) {
          p[u][l].tween.set(r, a(o.call(p, p.__data__, c, f)));
        } : (o = a(o), function(p) {
          p[u][l].tween.set(r, o);
        }));
      }
      ln.attr = function(t, r) {
        if (arguments.length < 2) {
          for (r in t) this.attr(r, t[r]);
          return this;
        }
        var o = t == "transform" ? wc : no, a = n.ns.qualify(t);
        function l() {
          this.removeAttribute(a);
        }
        function u() {
          this.removeAttributeNS(a.space, a.local);
        }
        function p(f) {
          return f == null ? l : (f += "", function() {
            var b = this.getAttribute(a), _;
            return b !== f && (_ = o(b, f), function(x) {
              this.setAttribute(a, _(x));
            });
          });
        }
        function c(f) {
          return f == null ? u : (f += "", function() {
            var b = this.getAttributeNS(a.space, a.local), _;
            return b !== f && (_ = o(b, f), function(x) {
              this.setAttributeNS(a.space, a.local, _(x));
            });
          });
        }
        return Bs(this, "attr." + t, r, a.local ? c : p);
      }, ln.attrTween = function(t, r) {
        var o = n.ns.qualify(t);
        function a(u, p) {
          var c = r.call(this, u, p, this.getAttribute(o));
          return c && function(f) {
            this.setAttribute(o, c(f));
          };
        }
        function l(u, p) {
          var c = r.call(this, u, p, this.getAttributeNS(o.space, o.local));
          return c && function(f) {
            this.setAttributeNS(o.space, o.local, c(f));
          };
        }
        return this.tween("attr." + t, o.local ? l : a);
      }, ln.style = function(t, r, o) {
        var a = arguments.length;
        if (a < 3) {
          if (typeof t != "string") {
            a < 2 && (r = "");
            for (o in t) this.style(o, t[o], r);
            return this;
          }
          o = "";
        }
        function l() {
          this.style.removeProperty(t);
        }
        function u(p) {
          return p == null ? l : (p += "", function() {
            var c = m(this).getComputedStyle(this, null).getPropertyValue(t), f;
            return c !== p && (f = no(c, p), function(b) {
              this.style.setProperty(t, f(b), o);
            });
          });
        }
        return Bs(this, "style." + t, r, u);
      }, ln.styleTween = function(t, r, o) {
        arguments.length < 3 && (o = "");
        function a(l, u) {
          var p = r.call(this, l, u, m(this).getComputedStyle(this, null).getPropertyValue(t));
          return p && function(c) {
            this.style.setProperty(t, p(c), o);
          };
        }
        return this.tween("style." + t, a);
      }, ln.text = function(t) {
        return Bs(this, "text", t, Mg);
      };
      function Mg(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      ln.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var r;
          this[t].count < 2 && (r = this.parentNode) && r.removeChild(this);
        });
      }, ln.ease = function(t) {
        var r = this.id, o = this.namespace;
        return arguments.length < 1 ? this.node()[o][r].ease : (typeof t != "function" && (t = n.ease.apply(n, arguments)), xe(this, function(a) {
          a[o][r].ease = t;
        }));
      }, ln.delay = function(t) {
        var r = this.id, o = this.namespace;
        return arguments.length < 1 ? this.node()[o][r].delay : xe(this, typeof t == "function" ? function(a, l, u) {
          a[o][r].delay = +t.call(a, a.__data__, l, u);
        } : (t = +t, function(a) {
          a[o][r].delay = t;
        }));
      }, ln.duration = function(t) {
        var r = this.id, o = this.namespace;
        return arguments.length < 1 ? this.node()[o][r].duration : xe(this, typeof t == "function" ? function(a, l, u) {
          a[o][r].duration = Math.max(1, t.call(a, a.__data__, l, u));
        } : (t = Math.max(1, t), function(a) {
          a[o][r].duration = t;
        }));
      }, ln.each = function(t, r) {
        var o = this.id, a = this.namespace;
        if (arguments.length < 2) {
          var l = fi, u = ro;
          try {
            ro = o, xe(this, function(p, c, f) {
              fi = p[a][o], t.call(p, p.__data__, c, f);
            });
          } finally {
            fi = l, ro = u;
          }
        } else
          xe(this, function(p) {
            var c = p[a][o];
            (c.event || (c.event = n.dispatch("start", "end", "interrupt"))).on(t, r);
          });
        return this;
      }, ln.transition = function() {
        for (var t = this.id, r = ++id, o = this.namespace, a = [], l, u, p, c, f = 0, b = this.length; f < b; f++) {
          a.push(l = []);
          for (var u = this[f], _ = 0, x = u.length; _ < x; _++)
            (p = u[_]) && (c = p[o][t], hi(p, _, o, r, {
              time: c.time,
              ease: c.ease,
              delay: c.delay + c.duration,
              duration: c.duration
            })), l.push(p);
        }
        return oa(a, o, r);
      };
      function Hs(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function hi(t, r, o, a, l) {
        var u = t[o] || (t[o] = {
          active: 0,
          count: 0
        }), p = u[a], c, f, b, _, x;
        function E(O) {
          var N = p.delay;
          if (f.t = N + c, N <= O) return P(O - N);
          f.c = P;
        }
        function P(O) {
          var N = u.active, I = u[N];
          I && (I.timer.c = null, I.timer.t = NaN, --u.count, delete u[N], I.event && I.event.interrupt.call(t, t.__data__, I.index));
          for (var Y in u)
            if (+Y < a) {
              var q = u[Y];
              q.timer.c = null, q.timer.t = NaN, --u.count, delete u[Y];
            }
          f.c = W, Ta(function() {
            return f.c && W(O || 1) && (f.c = null, f.t = NaN), 1;
          }, 0, c), u.active = a, p.event && p.event.start.call(t, t.__data__, r), x = [], p.tween.forEach(function(B, ct) {
            (ct = ct.call(t, t.__data__, r)) && x.push(ct);
          }), _ = p.ease, b = p.duration;
        }
        function W(O) {
          for (var N = O / b, I = _(N), Y = x.length; Y > 0; )
            x[--Y].call(t, I);
          if (N >= 1)
            return p.event && p.event.end.call(t, t.__data__, r), --u.count ? delete u[a] : delete t[o], 1;
        }
        p || (c = l.time, f = Ta(E, 0, c), p = u[a] = {
          tween: new lt(),
          time: c,
          timer: f,
          delay: l.delay,
          duration: l.duration,
          ease: l.ease,
          index: r
        }, l = null, ++u.count);
      }
      n.svg.axis = function() {
        var t = n.scale.linear(), r = sd, o = 6, a = 6, l = 3, u = [10], p = null, c;
        function f(b) {
          b.each(function() {
            var _ = n.select(this), x = this.__chart__ || t, E = this.__chart__ = t.copy(), P = p ?? (E.ticks ? E.ticks.apply(E, u) : E.domain()), W = c ?? (E.tickFormat ? E.tickFormat.apply(E, u) : bt), O = _.selectAll(".tick").data(P, E), N = O.enter().insert("g", ".domain").attr("class", "tick").style("opacity", et), I = n.transition(O.exit()).style("opacity", et).remove(), Y = n.transition(O.order()).style("opacity", 1), q = Math.max(o, 0) + l, B, ct = ri(E), ut = _.selectAll(".domain").data([0]), st = (ut.enter().append("path").attr("class", "domain"), n.transition(ut));
            N.append("line"), N.append("text");
            var rt = N.select("line"), wt = Y.select("line"), Ct = O.select("text").text(W), Vt = N.select("text"), Pt = Y.select("text"), qt = r === "top" || r === "left" ? -1 : 1, ht, xt, Rt, mt;
            if (r === "bottom" || r === "top" ? (B = Tg, ht = "x", Rt = "y", xt = "x2", mt = "y2", Ct.attr("dy", qt < 0 ? "0em" : ".71em").style("text-anchor", "middle"), st.attr("d", "M" + ct[0] + "," + qt * a + "V0H" + ct[1] + "V" + qt * a)) : (B = Lg, ht = "y", Rt = "x", xt = "y2", mt = "x2", Ct.attr("dy", ".32em").style("text-anchor", qt < 0 ? "end" : "start"), st.attr("d", "M" + qt * a + "," + ct[0] + "H0V" + ct[1] + "H" + qt * a)), rt.attr(mt, qt * o), Vt.attr(Rt, qt * q), wt.attr(xt, 0).attr(mt, qt * o), Pt.attr(ht, 0).attr(Rt, qt * q), E.rangeBand) {
              var Dt = E, Xt = Dt.rangeBand() / 2;
              x = E = function(fe) {
                return Dt(fe) + Xt;
              };
            } else x.rangeBand ? x = E : I.call(B, E, x);
            N.call(B, x, E), Y.call(B, E, E);
          });
        }
        return f.scale = function(b) {
          return arguments.length ? (t = b, f) : t;
        }, f.orient = function(b) {
          return arguments.length ? (r = b in Rg ? b + "" : sd, f) : r;
        }, f.ticks = function() {
          return arguments.length ? (u = s(arguments), f) : u;
        }, f.tickValues = function(b) {
          return arguments.length ? (p = b, f) : p;
        }, f.tickFormat = function(b) {
          return arguments.length ? (c = b, f) : c;
        }, f.tickSize = function(b) {
          var _ = arguments.length;
          return _ ? (o = +b, a = +arguments[_ - 1], f) : o;
        }, f.innerTickSize = function(b) {
          return arguments.length ? (o = +b, f) : o;
        }, f.outerTickSize = function(b) {
          return arguments.length ? (a = +b, f) : a;
        }, f.tickPadding = function(b) {
          return arguments.length ? (l = +b, f) : l;
        }, f.tickSubdivide = function() {
          return arguments.length && f;
        }, f;
      };
      var sd = "bottom", Rg = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function Tg(t, r, o) {
        t.attr("transform", function(a) {
          var l = r(a);
          return "translate(" + (isFinite(l) ? l : o(a)) + ",0)";
        });
      }
      function Lg(t, r, o) {
        t.attr("transform", function(a) {
          var l = r(a);
          return "translate(0," + (isFinite(l) ? l : o(a)) + ")";
        });
      }
      n.svg.brush = function() {
        var t = $e(_, "brushstart", "brush", "brushend"), r = null, o = null, a = [0, 0], l = [0, 0], u, p, c = !0, f = !0, b = Vs[0];
        function _(O) {
          O.each(function() {
            var N = n.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", W).on("touchstart.brush", W), I = N.selectAll(".background").data([0]);
            I.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), N.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var Y = N.selectAll(".resize").data(b, bt);
            Y.exit().remove(), Y.enter().append("g").attr("class", function(ut) {
              return "resize " + ut;
            }).style("cursor", function(ut) {
              return Ng[ut];
            }).append("rect").attr("x", function(ut) {
              return /[ew]$/.test(ut) ? -3 : null;
            }).attr("y", function(ut) {
              return /^[ns]/.test(ut) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), Y.style("display", _.empty() ? "none" : null);
            var q = n.transition(N), B = n.transition(I), ct;
            r && (ct = ri(r), B.attr("x", ct[0]).attr("width", ct[1] - ct[0]), E(q)), o && (ct = ri(o), B.attr("y", ct[0]).attr("height", ct[1] - ct[0]), P(q)), x(q);
          });
        }
        _.event = function(O) {
          O.each(function() {
            var N = t.of(this, arguments), I = {
              x: a,
              y: l,
              i: u,
              j: p
            }, Y = this.__chart__ || I;
            this.__chart__ = I, ro ? n.select(this).transition().each("start.brush", function() {
              u = Y.i, p = Y.j, a = Y.x, l = Y.y, N({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var q = ni(a, I.x), B = ni(l, I.y);
              return u = p = null, function(ct) {
                a = I.x = q(ct), l = I.y = B(ct), N({
                  type: "brush",
                  mode: "resize"
                });
              };
            }).each("end.brush", function() {
              u = I.i, p = I.j, N({
                type: "brush",
                mode: "resize"
              }), N({
                type: "brushend"
              });
            }) : (N({
              type: "brushstart"
            }), N({
              type: "brush",
              mode: "resize"
            }), N({
              type: "brushend"
            }));
          });
        };
        function x(O) {
          O.selectAll(".resize").attr("transform", function(N) {
            return "translate(" + a[+/e$/.test(N)] + "," + l[+/^s/.test(N)] + ")";
          });
        }
        function E(O) {
          O.select(".extent").attr("x", a[0]), O.selectAll(".extent,.n>rect,.s>rect").attr("width", a[1] - a[0]);
        }
        function P(O) {
          O.select(".extent").attr("y", l[0]), O.selectAll(".extent,.e>rect,.w>rect").attr("height", l[1] - l[0]);
        }
        function W() {
          var O = this, N = n.select(n.event.target), I = t.of(O, arguments), Y = n.select(O), q = N.datum(), B = !/^(n|s)$/.test(q) && r, ct = !/^(e|w)$/.test(q) && o, ut = N.classed("extent"), st = oe(O), rt, wt = n.mouse(O), Ct, Vt = n.select(m(O)).on("keydown.brush", ht).on("keyup.brush", xt);
          if (n.event.changedTouches ? Vt.on("touchmove.brush", Rt).on("touchend.brush", Dt) : Vt.on("mousemove.brush", Rt).on("mouseup.brush", Dt), Y.interrupt().selectAll("*").interrupt(), ut)
            wt[0] = a[0] - wt[0], wt[1] = l[0] - wt[1];
          else if (q) {
            var Pt = +/w$/.test(q), qt = +/^n/.test(q);
            Ct = [a[1 - Pt] - wt[0], l[1 - qt] - wt[1]], wt[0] = a[Pt], wt[1] = l[qt];
          } else n.event.altKey && (rt = wt.slice());
          Y.style("pointer-events", "none").selectAll(".resize").style("display", null), n.select("body").style("cursor", N.style("cursor")), I({
            type: "brushstart"
          }), Rt();
          function ht() {
            n.event.keyCode == 32 && (ut || (rt = null, wt[0] -= a[1], wt[1] -= l[1], ut = 2), he());
          }
          function xt() {
            n.event.keyCode == 32 && ut == 2 && (wt[0] += a[1], wt[1] += l[1], ut = 0, he());
          }
          function Rt() {
            var Xt = n.mouse(O), fe = !1;
            Ct && (Xt[0] += Ct[0], Xt[1] += Ct[1]), ut || (n.event.altKey ? (rt || (rt = [(a[0] + a[1]) / 2, (l[0] + l[1]) / 2]), wt[0] = a[+(Xt[0] < rt[0])], wt[1] = l[+(Xt[1] < rt[1])]) : rt = null), B && mt(Xt, r, 0) && (E(Y), fe = !0), ct && mt(Xt, o, 1) && (P(Y), fe = !0), fe && (x(Y), I({
              type: "brush",
              mode: ut ? "move" : "resize"
            }));
          }
          function mt(Xt, fe, _e) {
            var Ne = ri(fe), Be = Ne[0], Mn = Ne[1], Fn = wt[_e], Rn = _e ? l : a, jn = Rn[1] - Rn[0], kn, Bn;
            if (ut && (Be -= Fn, Mn -= jn + Fn), kn = (_e ? f : c) ? Math.max(Be, Math.min(Mn, Xt[_e])) : Xt[_e], ut ? Bn = (kn += Fn) + jn : (rt && (Fn = Math.max(Be, Math.min(Mn, 2 * rt[_e] - kn))), Fn < kn ? (Bn = kn, kn = Fn) : Bn = Fn), Rn[0] != kn || Rn[1] != Bn)
              return _e ? p = null : u = null, Rn[0] = kn, Rn[1] = Bn, !0;
          }
          function Dt() {
            Rt(), Y.style("pointer-events", "all").selectAll(".resize").style("display", _.empty() ? "none" : null), n.select("body").style("cursor", null), Vt.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), st(), I({
              type: "brushend"
            });
          }
        }
        return _.x = function(O) {
          return arguments.length ? (r = O, b = Vs[!r << 1 | !o], _) : r;
        }, _.y = function(O) {
          return arguments.length ? (o = O, b = Vs[!r << 1 | !o], _) : o;
        }, _.clamp = function(O) {
          return arguments.length ? (r && o ? (c = !!O[0], f = !!O[1]) : r ? c = !!O : o && (f = !!O), _) : r && o ? [c, f] : r ? c : o ? f : null;
        }, _.extent = function(O) {
          var N, I, Y, q, B;
          return arguments.length ? (r && (N = O[0], I = O[1], o && (N = N[0], I = I[0]), u = [N, I], r.invert && (N = r(N), I = r(I)), I < N && (B = N, N = I, I = B), (N != a[0] || I != a[1]) && (a = [N, I])), o && (Y = O[0], q = O[1], r && (Y = Y[1], q = q[1]), p = [Y, q], o.invert && (Y = o(Y), q = o(q)), q < Y && (B = Y, Y = q, q = B), (Y != l[0] || q != l[1]) && (l = [Y, q])), _) : (r && (u ? (N = u[0], I = u[1]) : (N = a[0], I = a[1], r.invert && (N = r.invert(N), I = r.invert(I)), I < N && (B = N, N = I, I = B))), o && (p ? (Y = p[0], q = p[1]) : (Y = l[0], q = l[1], o.invert && (Y = o.invert(Y), q = o.invert(q)), q < Y && (B = Y, Y = q, q = B))), r && o ? [[N, Y], [I, q]] : r ? [N, I] : o && [Y, q]);
        }, _.clear = function() {
          return _.empty() || (a = [0, 0], l = [0, 0], u = p = null), _;
        }, _.empty = function() {
          return !!r && a[0] == a[1] || !!o && l[0] == l[1];
        }, n.rebind(_, t, "on");
      };
      var Ng = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, Vs = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], Ws = Qt.format = bu.timeFormat, ld = Ws.utc, ud = ld("%Y-%m-%dT%H:%M:%S.%LZ");
      Ws.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? Ys : ud;
      function Ys(t) {
        return t.toISOString();
      }
      Ys.parse = function(t) {
        var r = new Date(t);
        return isNaN(r) ? null : r;
      }, Ys.toString = ud.toString, Qt.second = Kr(function(t) {
        return new wn(Math.floor(t / 1e3) * 1e3);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), Qt.seconds = Qt.second.range, Qt.seconds.utc = Qt.second.utc.range, Qt.minute = Kr(function(t) {
        return new wn(Math.floor(t / 6e4) * 6e4);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), Qt.minutes = Qt.minute.range, Qt.minutes.utc = Qt.minute.utc.range, Qt.hour = Kr(function(t) {
        var r = t.getTimezoneOffset() / 60;
        return new wn((Math.floor(t / 36e5 - r) + r) * 36e5);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 36e5);
      }, function(t) {
        return t.getHours();
      }), Qt.hours = Qt.hour.range, Qt.hours.utc = Qt.hour.utc.range, Qt.month = Kr(function(t) {
        return t = Qt.day(t), t.setDate(1), t;
      }, function(t, r) {
        t.setMonth(t.getMonth() + r);
      }, function(t) {
        return t.getMonth();
      }), Qt.months = Qt.month.range, Qt.months.utc = Qt.month.utc.range;
      function Gs(t, r, o) {
        function a(u) {
          return t(u);
        }
        a.invert = function(u) {
          return oo(t.invert(u));
        }, a.domain = function(u) {
          return arguments.length ? (t.domain(u), a) : t.domain().map(oo);
        };
        function l(u, p) {
          var c = u[1] - u[0], f = c / p, b = n.bisect(mi, f);
          return b == mi.length ? [r.year, To(u.map(function(_) {
            return _ / 31536e6;
          }), p)[2]] : b ? r[f / mi[b - 1] < mi[b] / f ? b - 1 : b] : [Pg, To(u, p)[2]];
        }
        return a.nice = function(u, p) {
          var c = a.domain(), f = Ro(c), b = u == null ? l(f, 10) : typeof u == "number" && l(f, u);
          b && (u = b[0], p = b[1]);
          function _(x) {
            return !isNaN(x) && !u.range(x, oo(+x + 1), p).length;
          }
          return a.domain(oi(c, p > 1 ? {
            floor: function(x) {
              for (; _(x = u.floor(x)); ) x = oo(x - 1);
              return x;
            },
            ceil: function(x) {
              for (; _(x = u.ceil(x)); ) x = oo(+x + 1);
              return x;
            }
          } : u));
        }, a.ticks = function(u, p) {
          var c = Ro(a.domain()), f = u == null ? l(c, 10) : typeof u == "number" ? l(c, u) : !u.range && [{
            range: u
          }, p];
          return f && (u = f[0], p = f[1]), u.range(c[0], oo(+c[1] + 1), p < 1 ? 1 : p);
        }, a.tickFormat = function() {
          return o;
        }, a.copy = function() {
          return Gs(t.copy(), r, o);
        }, As(a, t);
      }
      function oo(t) {
        return new Date(t);
      }
      var mi = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], Ks = [[Qt.second, 1], [Qt.second, 5], [Qt.second, 15], [Qt.second, 30], [Qt.minute, 1], [Qt.minute, 5], [Qt.minute, 15], [Qt.minute, 30], [Qt.hour, 1], [Qt.hour, 3], [Qt.hour, 6], [Qt.hour, 12], [Qt.day, 1], [Qt.day, 2], [Qt.week, 1], [Qt.month, 1], [Qt.month, 3], [Qt.year, 1]], Ag = Ws.multi([[".%L", function(t) {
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
      }], ["%Y", Yo]]), Pg = {
        range: function(t, r, o) {
          return n.range(Math.ceil(t / o) * o, +r, o).map(oo);
        },
        floor: bt,
        ceil: bt
      };
      Ks.year = Qt.year, Qt.scale = function() {
        return Gs(n.scale.linear(), Ks, Ag);
      };
      var cd = Ks.map(function(t) {
        return [t[0].utc, t[1]];
      }), $g = ld.multi([[".%L", function(t) {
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
      }], ["%Y", Yo]]);
      cd.year = Qt.year.utc, Qt.scale.utc = function() {
        return Gs(n.scale.linear(), cd, $g);
      }, n.text = ns(function(t) {
        return t.responseText;
      }), n.json = function(t, r) {
        return Ca(t, "application/json", Ig, r);
      };
      function Ig(t) {
        return JSON.parse(t.responseText);
      }
      n.html = function(t, r) {
        return Ca(t, "text/html", Fg, r);
      };
      function Fg(t) {
        var r = d.createRange();
        return r.selectNode(d.body), r.createContextualFragment(t.responseText);
      }
      n.xml = ns(function(t) {
        return t.responseXML;
      }), e.exports ? e.exports = n : this.d3 = n;
    }).call(globalThis);
  })(ll)), ll.exports;
}
var C1 = S1();
const qn = /* @__PURE__ */ E1(C1), O1 = { id: "card_inventorygraph" }, D1 = { class: "card-title text-capitalize fs-5 me-auto" }, M1 = { class: "table table-sm table-borderless" }, R1 = {
  role: "gridcell",
  "aria-describedby": "grid_graph"
}, T1 = {
  __name: "InventoryGraphCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const n = yy(qn), { t: i } = _n({
      useScope: "global",
      inheritLocale: !0
    }), s = Pn(), d = e, h = ye(null);
    let m = null;
    const y = zt(() => {
      var H;
      return ((H = d.widget[1]) == null ? void 0 : H.collapsed) ?? !1;
    }), v = () => {
      var H;
      (H = d.widget) != null && H[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: d.widget[0], state: !y.value }
        })
      );
    }, S = zt(() => {
      var H;
      return ((H = s.operationplan) == null ? void 0 : H.inventoryreport) || [];
    }), C = zt(() => S.value.length > 0), F = zt(() => window.url_prefix || "");
    function k() {
      var ke;
      if (!h.value || (qn.select(h.value).select("svg").remove(), !C.value)) return;
      const H = S.value, T = { top: 10, right: 10, bottom: 30, left: 40 }, V = h.value.getBoundingClientRect(), D = Math.max((V.width || 600) - T.left - T.right, 0), M = (V.height || 400) - T.top - T.bottom, Q = [];
      let X = 0;
      for (const Et of H)
        Q.push(Et[0]), X = Math.max(Et[0].length, X);
      const lt = qn.scale.ordinal().domain(Q).rangeRoundBands([0, D], 0), vt = lt.rangeBand();
      let J = 0, $t = 0;
      const _t = [];
      for (const Et of H) {
        _t.push({
          bucket: Et[0],
          startinv: Et[4],
          safetystock: Et[5],
          consumed_total: Et[6],
          consumed_proposed: Et[7],
          consumed_confirmed: Et[8],
          produced_total: Et[9],
          produced_proposed: Et[10],
          produced_confirmed: Et[11],
          endinv: Et[12],
          buffer: (ke = s.operationplan) == null ? void 0 : ke.buffer,
          startdate: Et[1],
          enddate: Et[2]
        });
        const se = Et.slice(4), It = Math.min(...se), he = Math.max(...se);
        It < $t && ($t = It), he > J && (J = he);
      }
      const Tt = qn.scale.linear().domain([$t, J]).rangeRound([M, 0]), jt = Tt(0), te = qn.select(h.value).append("svg").attr("class", "graphcell").attr("width", D + T.left + T.right).attr("height", M + T.top + T.bottom).append("g").attr("transform", `translate(${T.left},${T.top})`);
      te.selectAll("g").data(_t).enter().append("g").attr("transform", (Et) => `translate(${lt(Et.bucket)},0)`).each(function(Et) {
        const se = qn.select(this);
        if (Et.produced_total > 0) {
          const It = Tt(Et.produced_total), he = Tt(Et.produced_confirmed);
          Et.produced_confirmed > 0 && se.append("rect").attr("width", vt / 2).attr("height", jt - he).attr("x", vt / 2).attr("y", he).style("fill", "var(--frepple-color-produced-confirmed, #113C5E)"), Et.produced_proposed > 0 && se.append("rect").attr("width", vt / 2).attr("height", he - It).attr("x", vt / 2).attr("y", It).style("fill", "var(--frepple-color-produced, #2B95EC)");
        }
        if (Et.consumed_total > 0) {
          const It = Tt(Et.consumed_total), he = Tt(Et.consumed_confirmed);
          Et.consumed_confirmed > 0 && se.append("rect").attr("width", vt / 2).attr("height", jt - he).attr("y", he).style("fill", "var(--frepple-color-consumed-confirmed, #7B5E08)"), Et.consumed_proposed > 0 && se.append("rect").attr("width", vt / 2).attr("height", he - It).attr("y", It).style("fill", "var(--frepple-color-consumed, #F6BD0F)");
        }
        se.append("rect").attr("height", M).attr("width", vt).attr("fill-opacity", (It) => It.startinv >= 0 && (It.startinv >= It.safetystock || It.safetystock === 0) ? 0 : 0.2).attr("fill", (It) => {
          let he;
          if (It.startinv < 0)
            he = 0;
          else {
            if (It.startinv >= It.safetystock || It.safetystock === 0)
              return null;
            he = Math.round(It.startinv / It.safetystock * 165);
          }
          const Me = `gradient_${he}`;
          if (qn.select(`#${Me}`).empty()) {
            const Te = qn.select("#gradients").append("linearGradient").attr("id", Me).attr("x1", 0).attr("x2", 0).attr("y1", 0).attr("y2", 1);
            Te.append("stop").attr("offset", "0%").attr("stop-color", `rgb(255,${he},0)`).attr("stop-opacity", 0), Te.append("stop").attr("offset", "40%").attr("stop-color", `rgb(255,${he},0)`).attr("stop-opacity", 1), Te.append("stop").attr("offset", "60%").attr("stop-color", `rgb(255,${he},0)`).attr("stop-opacity", 1), Te.append("stop").attr("offset", "100%").attr("stop-color", `rgb(255,${he},0)`).attr("stop-opacity", 0);
          }
          return `url(#${Me})`;
        }).on("click", (It) => {
          qn.event.defaultPrevented || It.produced_total === 0 && It.consumed_total === 0 || (n.hideTooltip(), window.location = `${F.value}/data/input/operationplanmaterial/buffer/${bn(It.buffer)}/?noautofilter&flowdate__gte=${It.startdate}&flowdate__lt=${It.enddate}`, qn.event.stopPropagation());
        }).on("mouseenter", (It) => {
          const he = `
            <div style="text-align:center; font-weight:bold">${It.bucket}</div>
            <table>
              <tr><td class="text-capitalize pe-3">${i("start inventory")}</td><td class="text-end">${Je(It.startinv)}</td></tr>
              <tr><td class="text-capitalize pe-3">${i("produced total")}</td><td class="text-end">+&nbsp;${Je(It.produced_total)}</td></tr>
              <tr><td class="text-capitalize pe-3 px-3">${i("produced proposed")}</td><td class="text-end">${Je(It.produced_proposed)}</td></tr>
              <tr><td class="text-capitalize pe-3 px-3">${i("produced confirmed")}</td><td class="text-end">${Je(It.produced_confirmed)}</td></tr>
              <tr><td class="text-capitalize pe-3">${i("consumed total")}</td><td class="text-end">-&nbsp;${Je(It.consumed_total)}</td></tr>
              <tr><td class="text-capitalize pe-3 px-3">${i("consumed proposed")}</td><td class="text-end">${Je(It.consumed_proposed)}</td></tr>
              <tr><td class="text-capitalize pe-3 px-3">${i("consumed confirmed")}</td><td class="text-end">${Je(It.consumed_confirmed)}</td></tr>
              <tr><td class="text-capitalize pe-3">${i("end inventory")}</td><td class="text-end">=&nbsp;${Je(It.endinv)}</td></tr>
              <tr><td class="text-capitalize pe-3">${i("safety stock")}</td><td class="text-end">${Je(It.safetystock)}</td></tr>
            </table>
          `;
          n.showTooltip(he);
        }).on("mouseleave", () => {
          n.hideTooltip();
        }).on("mousemove", () => {
          n.moveTooltip();
        });
      });
      const ee = qn.svg.axis().scale(Tt).orient("left").tickFormat(qn.format("s"));
      te.append("g").attr("class", "y axis").call(ee), $t < 0 && J > 0 && te.append("line").attr("x1", 0).attr("x2", D).attr("y1", Tt(0)).attr("y2", Tt(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
      const pt = qn.svg.line().x((Et) => lt(Et.bucket) + vt / 2).y((Et) => Tt(Et.startinv));
      te.append("path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", pt(_t));
      const ve = qn.svg.line().x((Et) => lt(Et.bucket) + vt / 2).y((Et) => Tt(Et.safetystock));
      te.append("path").attr("class", "graphline").attr("stroke", "var(--frepple-color-safetystock, #FF0000)").attr("d", ve(_t));
      const bt = Math.ceil(H.length / D * X * 10), Mt = [];
      for (let Et = 0; Et < H.length; Et++)
        Et % bt === 0 && Mt.push(H[Et][0]);
      const ne = qn.svg.axis().scale(lt).tickValues(Mt).orient("bottom");
      te.append("g").attr("class", "x axis").attr("transform", `translate(0,${M})`).call(ne);
    }
    const j = wl(k, 150);
    return Kn(
      () => {
        var H;
        return [(H = s.operationplan) == null ? void 0 : H.reference, S.value.length];
      },
      async () => {
        await uo(), k();
      }
    ), bo(async () => {
      if (h.value) {
        const H = document.getElementById("widget_inventorygraph");
        H && (m = new ResizeObserver((T) => {
          const { width: V, height: D } = T[0].contentRect;
          V > 0 && D > 0 && j();
        }), m.observe(H)), await uo(), k();
      }
    }), Pl(() => {
      m && m.disconnect();
    }), (H, T) => (R(), A("div", O1, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: v,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_inventorygraph",
        "aria-expanded": "false",
        "aria-controls": "widget_inventorygraph"
      }, [
        g("h5", D1, U(w(i)("inventory")), 1),
        T[0] || (T[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_inventorygraph",
        class: Se(["card-body collapse overflow-hidden", { show: !y.value }])
      }, [
        g("table", M1, [
          g("tbody", null, [
            g("tr", null, [
              g("td", R1, [
                g("div", {
                  ref_key: "graphContainer",
                  ref: h,
                  class: "graph overflow-hidden w-100"
                }, null, 512)
              ])
            ])
          ])
        ])
      ], 2)
    ]));
  }
}, L1 = { class: "card-title text-capitalize fs-5 me-auto" }, N1 = {
  id: "inventory_table",
  class: "table-responsive"
}, A1 = { class: "table table-sm table-hover table-borderless" }, P1 = ["id"], $1 = { class: "text-nowrap" }, I1 = { class: "text-center" }, F1 = {
  key: 0,
  class: "text-capitalize"
}, q1 = {
  key: 1,
  class: "text-capitalize"
}, z1 = { style: { position: "sticky", left: "0px", background: "var(--bs-card-bg)" } }, U1 = { class: "text-capitalize text-nowrap" }, j1 = {
  __name: "InventoryDataCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = _n({
      useScope: "global",
      inheritLocale: !0
    }), i = Pn(), s = zt(() => i.operationplan || {}), d = zt(() => s.value.inventoryreport || []), h = [
      n("start inventory"),
      n("safety stock"),
      n("total consumed"),
      n("consumed proposed"),
      n("consumed confirmed"),
      n("total produced"),
      n("produced proposed"),
      n("produced confirmed"),
      n("end inventory")
    ], m = e, y = zt(() => {
      var F;
      return ((F = m.widget[1]) == null ? void 0 : F.collapsed) ?? !1;
    }), v = () => {
      var F;
      (F = m.widget) != null && F[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: m.widget[0], state: !y.value }
        })
      );
    }, S = zt(() => (d.value || []).map((F) => {
      const k = Array.isArray(F) ? F.slice(4).map((X) => X ?? "") : [], j = k[0] ?? 0, H = k[1] ?? 0;
      let T = !1;
      (j < H || j < 0) && (T = !0);
      let V = !1, D = null;
      T ? (D = 0, V = !0) : k[0] >= k[1] || k[1] === 0 ? V = !1 : (D = Math.round(k[0] / k[1] * 165), V = !0);
      const M = V ? `background: linear-gradient(white 0%, rgba(255,${D},0,0.2) 40%, rgba(255,${D},0,0.2) 60%, white 100%);` : "background: var(--bs-card-bg);", Q = `${F[1] ? F[1] : ""} - ${F[2] ? F[2] : ""}`;
      return {
        label: F[0] || "",
        italic: !!F[3],
        title: Q,
        values: k,
        style: M,
        isRed: T
      };
    }));
    function C(F, k) {
      if (F === "" || F === null || F === void 0) return "";
      const j = Number(F);
      return k !== 0 && k !== 8 && j === 0 ? "" : Je(j);
    }
    return (F, k) => {
      const j = ya("tooltip");
      return R(), A("div", null, [
        g("div", {
          class: "card-header d-flex align-items-center",
          onClick: v,
          "data-bs-toggle": "collapse",
          "data-bs-target": "#widget_inventorydata",
          "aria-expanded": "false",
          "aria-controls": "widget_inventorydata"
        }, [
          g("h5", L1, U(w(n)("inventory")), 1),
          k[0] || (k[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
        ]),
        g("div", {
          class: Se(["card-body collapse", y.value ? "" : "show"]),
          id: "widget_inventorydata"
        }, [
          g("div", N1, [
            g("table", A1, [
              g("colgroup", null, [
                k[1] || (k[1] = g("col", null, null, -1)),
                (R(!0), A(ge, null, De(S.value, (H, T) => (R(), A("col", {
                  key: T,
                  id: `col${T}`,
                  style: vr(H.style)
                }, null, 12, P1))), 128))
              ]),
              g("thead", $1, [
                g("tr", I1, [
                  k[2] || (k[2] = g("td", { style: { position: "sticky", left: "0px", background: "var(--bs-card-bg)" } }, null, -1)),
                  (R(!0), A(ge, null, De(S.value, (H, T) => Ce((R(), A("td", {
                    key: T,
                    "data-bs-placement": "top",
                    style: { background: "var(--bs-card-bg)" }
                  }, [
                    H.italic ? (R(), A("span", F1, U(H.label), 1)) : (R(), A("b", q1, U(H.label), 1))
                  ])), [
                    [j, H.title]
                  ])), 128))
                ])
              ]),
              g("tbody", null, [
                (R(), A(ge, null, De(h, (H, T) => g("tr", { key: T }, [
                  g("td", z1, [
                    g("span", U1, U(H), 1)
                  ]),
                  (R(!0), A(ge, null, De(S.value, (V, D) => {
                    var M;
                    return R(), A("td", {
                      key: D,
                      class: "text-center",
                      style: vr(
                        V.isRed && T === 0 ? "color: red; font-weight: bold;" : ""
                      )
                    }, U(C((M = V.values) == null ? void 0 : M[T], T)), 5);
                  }), 128))
                ])), 64))
              ])
            ])
          ])
        ], 2)
      ]);
    };
  }
}, B1 = { class: "card-title text-capitalize fs-5 me-auto" }, H1 = { class: "table table-sm table-hover table-borderless" }, V1 = { class: "text-capitalize" }, W1 = { class: "text-capitalize" }, Y1 = { class: "text-capitalize" }, G1 = { key: 0 }, K1 = { colspan: "3" }, X1 = { colspan: "3" }, Q1 = {
  __name: "ProblemsCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = _n({
      useScope: "global",
      inheritLocale: !0
    }), i = Pn(), s = e, d = zt(() => {
      var k;
      return ((k = s.widget[1]) == null ? void 0 : k.collapsed) ?? !1;
    }), h = () => {
      var k;
      (k = s.widget) != null && k[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !d.value }
        })
      );
    }, m = zt(() => {
      var k;
      return ((k = i.operationplan) == null ? void 0 : k.problems) || [];
    }), y = zt(() => m.value.length > 0), v = zt(() => {
      var k;
      return ((k = i.operationplan) == null ? void 0 : k.info) || "";
    }), S = zt(() => v.value ? v.value.split(`
`).filter((k) => k.trim() !== "") : []), C = zt(() => S.value.length > 0), F = zt(() => y.value || C.value);
    return (k, j) => (R(), A("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_problems",
        "aria-expanded": "false",
        "aria-controls": "widget_problems"
      }, [
        g("h5", B1, U(w(n)("problems")), 1),
        j[0] || (j[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_problems",
        class: Se(["card-body collapse", { show: !d.value }])
      }, [
        g("table", H1, [
          g("thead", null, [
            g("tr", null, [
              g("td", null, [
                g("b", V1, U(w(n)("name")), 1)
              ]),
              g("td", null, [
                g("b", W1, U(w(n)("start")), 1)
              ]),
              g("td", null, [
                g("b", Y1, U(w(n)("end")), 1)
              ])
            ])
          ]),
          g("tbody", null, [
            F.value ? dt("", !0) : (R(), A("tr", G1, [
              g("td", K1, U(w(n)("no problems")), 1)
            ])),
            (R(!0), A(ge, null, De(m.value, (H, T) => (R(), A("tr", {
              key: `problem-${T}`
            }, [
              g("td", null, U(H.description), 1),
              g("td", null, U(H.start), 1),
              g("td", null, U(H.end), 1)
            ]))), 128)),
            (R(!0), A(ge, null, De(S.value, (H, T) => (R(), A("tr", {
              key: `info-${T}`
            }, [
              g("td", X1, U(H), 1)
            ]))), 128))
          ])
        ])
      ], 2)
    ]));
  }
}, J1 = { class: "card-title text-capitalize fs-5 me-auto" }, Z1 = { class: "table table-sm table-hover table-borderless" }, t3 = { class: "text-capitalize" }, e3 = { key: 0 }, n3 = { class: "text-capitalize" }, r3 = { key: 0 }, o3 = ["colspan"], a3 = { key: 0 }, i3 = ["href"], s3 = {
  key: 1,
  style: { "white-space": "nowrap" }
}, l3 = { class: "dropdown d-inline-flex align-items-center" }, u3 = {
  class: "form-control w-auto dropdown-toggle",
  "data-bs-toggle": "dropdown",
  type: "button",
  style: { "min-width": "150px" }
}, c3 = { class: "dropdown-menu" }, d3 = ["onClick"], p3 = ["onClick"], f3 = ["href"], h3 = { key: 2 }, m3 = {
  __name: "ResourcesCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = _n({
      useScope: "global",
      inheritLocale: !0
    }), i = Pn(), s = e, d = zt(() => {
      var H;
      return ((H = s.widget[1]) == null ? void 0 : H.collapsed) ?? !1;
    }), h = () => {
      var H;
      (H = s.widget) != null && H[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !d.value }
        })
      );
    }, m = zt(() => i.selectedOperationplans.length > 1), y = zt(() => i.multiSelectLoadplans), v = zt(() => {
      var H;
      if (m.value && i.selectedOperationplans.length > 0) {
        const T = /* @__PURE__ */ new Map();
        return i.selectedOperationplans.forEach((V) => {
          var Q;
          const D = typeof V == "string" ? V : V.reference || V.operationplan__reference, M = ((Q = y.value) == null ? void 0 : Q[D]) || V.loadplans;
          M && M.forEach((X) => {
            var vt;
            const lt = (vt = X.resource) == null ? void 0 : vt.name;
            if (lt)
              if (T.has(lt)) {
                const J = T.get(lt);
                J.quantity += X.quantity || 0, J.references.push(X.reference || D), (X.alternates || []).forEach(
                  ($t) => J.alternates.add($t.name)
                );
              } else
                T.set(lt, {
                  resource: X.resource,
                  quantity: X.quantity || 0,
                  references: [X.reference || D],
                  alternates: new Set((X.alternates || []).map((J) => J.name))
                });
          });
        }), Array.from(T.values()).map((V) => ({
          resource: V.resource,
          quantity: V.quantity,
          reference: V.references.join(", "),
          alternates: Array.from(V.alternates).map((D) => ({ name: D }))
        }));
      }
      return ((H = i.operationplan) == null ? void 0 : H.loadplans) || [];
    }), S = zt(() => v.value.length > 0);
    Kn(
      () => [m.value, i.selectedOperationplans],
      async ([H, T]) => {
        H && T && T.length > 0 && await i.fetchMultiSelectLoadplans(T);
      },
      { immediate: !0 }
    );
    const C = zt(() => window.url_prefix || "");
    function F(H, T) {
      var Q, X;
      const V = H.resource.name;
      if (T === V) return;
      const D = v.value.findIndex(
        (lt) => lt.resource.name === V
      );
      if (D === -1) return;
      const M = v.value[D];
      if (M.resource.name = T, M.alternates && (M.alternates = M.alternates.map((lt) => lt.name === T ? { ...lt, name: V } : lt)), s.mode && (s.mode.startsWith("calendar") || s.mode === "kanban")) {
        const lt = ((Q = i.operationplan) == null ? void 0 : Q.reference) || ((X = i.operationplan) == null ? void 0 : X.operationplan__reference);
        if (lt) {
          const vt = v.value.map((J) => {
            var $t;
            return [
              ($t = J.resource) == null ? void 0 : $t.name,
              J.quantity,
              lt
            ];
          });
          i.trackOperationplanChanges(lt, "resource", vt), window.isDataSaved = !1;
        }
      } else
        k(V, T);
    }
    function k(H, T) {
      if (typeof window.jQuery > "u") return;
      const V = window.jQuery("#grid");
      if (!V.length) return;
      const D = V.jqGrid("getGridParam", "selarrrow");
      if (!D || D.length === 0) return;
      const M = V.jqGrid("getGridParam", "colModel");
      let Q = M == null ? void 0 : M.find((lt) => lt.name === "resources");
      Q || (Q = M == null ? void 0 : M.find((lt) => lt.name === "resource"));
      let X = M == null ? void 0 : M.find((lt) => lt.name === "reference");
      if (X || (X = M == null ? void 0 : M.find((lt) => lt.name === "operationplan__reference")), !(!Q || !X))
        for (const lt of D) {
          const vt = V.jqGrid("getCell", lt, Q.name);
          if (Q.formatter === "detail" && vt === H)
            V.jqGrid("setCell", lt, Q.name, T, "dirty-cell"), V.jqGrid("setRowData", lt, !1, "edited"), j();
          else if (Q.formatter === "listdetail") {
            const J = V.jqGrid("getCell", lt, X.name), $t = vt.map((_t) => [
              _t[0] === H ? T : _t[0],
              _t[1],
              J
            ]);
            V.jqGrid("setCell", lt, Q.name, $t, "dirty-cell"), V.jqGrid("setRowData", lt, !1, "edited"), j();
          }
        }
    }
    function j() {
      var T;
      window.jQuery("#save, #undo").removeClass("btn-primary btn-danger").addClass("btn-danger").prop("disabled", !1);
      const H = (T = window.upload) == null ? void 0 : T.warnUnsavedChanges;
      typeof H == "function" && (window.jQuery(window).off("beforeunload", H), window.jQuery(window).on("beforeunload", H));
    }
    return (H, T) => (R(), A("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_resources",
        "aria-expanded": "false",
        "aria-controls": "widget_resources"
      }, [
        g("h5", J1, U(w(n)("resource")), 1),
        T[2] || (T[2] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_resources",
        class: Se(["card-body collapse", { show: !d.value }])
      }, [
        g("table", Z1, [
          g("thead", null, [
            g("tr", null, [
              g("td", null, [
                g("b", t3, U(w(n)("name")), 1)
              ]),
              m.value ? dt("", !0) : (R(), A("td", e3, [
                g("b", n3, U(w(n)("quantity")), 1)
              ]))
            ])
          ]),
          g("tbody", null, [
            S.value ? dt("", !0) : (R(), A("tr", r3, [
              g("td", {
                colspan: m.value ? 1 : 2
              }, U(w(n)("no resources")), 9, o3)
            ])),
            (R(!0), A(ge, null, De(v.value, (V, D) => {
              var M, Q, X, lt, vt;
              return R(), A("tr", { key: D }, [
                !V.alternates || V.alternates.length === 0 ? (R(), A("td", a3, [
                  Ut(U((M = V.resource) == null ? void 0 : M.name) + " ", 1),
                  g("a", {
                    href: `${C.value}/detail/input/resource/${w(bn)((Q = V.resource) == null ? void 0 : Q.name)}/`,
                    onClick: T[0] || (T[0] = Ee(() => {
                    }, ["stop"]))
                  }, [...T[3] || (T[3] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, i3)
                ])) : (R(), A("td", s3, [
                  g("div", l3, [
                    g("button", u3, U((X = V.resource) == null ? void 0 : X.name), 1),
                    g("ul", c3, [
                      g("li", null, [
                        g("a", {
                          role: "menuitem",
                          class: "dropdown-item text-capitalize",
                          onClick: Ee((J) => {
                            var $t;
                            return F(
                              V,
                              ($t = V.resource) == null ? void 0 : $t.name
                            );
                          }, ["prevent"])
                        }, U((lt = V.resource) == null ? void 0 : lt.name), 9, d3)
                      ]),
                      (R(!0), A(ge, null, De(V.alternates, (J, $t) => (R(), A("li", { key: $t }, [
                        g("a", {
                          role: "menuitem",
                          class: "dropdown-item text-capitalize",
                          onClick: Ee((_t) => F(V, J.name), ["prevent"])
                        }, U(J.name), 9, p3)
                      ]))), 128))
                    ]),
                    g("a", {
                      href: `${C.value}/detail/input/resource/${w(bn)((vt = V.resource) == null ? void 0 : vt.name)}/`,
                      onClick: T[1] || (T[1] = Ee(() => {
                      }, ["stop"]))
                    }, [...T[4] || (T[4] = [
                      g("span", { class: "fa fa-caret-right ps-1" }, null, -1)
                    ])], 8, f3)
                  ])
                ])),
                m.value ? dt("", !0) : (R(), A("td", h3, U(w(Je)(V.quantity || 0)), 1))
              ]);
            }), 128))
          ])
        ])
      ], 2)
    ]));
  }
}, g3 = { class: "card-title text-capitalize fs-5 me-auto" }, b3 = {
  class: "table table-sm table-hover table-borderless",
  style: { "table-layout": "auto", width: "100%" }
}, y3 = { key: 0 }, _3 = { style: { width: "100%", "max-width": "0", overflow: "hidden", "text-overflow": "ellipsis" } }, v3 = { class: "text-capitalize" }, w3 = { class: "w-auto text-center px-3" }, k3 = { class: "text-capitalize text-center" }, x3 = { class: "w-auto text-center px-3" }, E3 = { class: "text-capitalize text-center" }, S3 = { class: "w-auto text-center px-3" }, C3 = { class: "text-capitalize text-center" }, O3 = { class: "w-auto text-center px-3" }, D3 = { class: "text-capitalize text-center" }, M3 = { key: 1 }, R3 = { style: { width: "100%", "max-width": "0", overflow: "hidden", "text-overflow": "ellipsis" } }, T3 = { class: "text-capitalize" }, L3 = { class: "w-auto text-center px-3" }, N3 = { class: "text-capitalize" }, A3 = { class: "w-auto text-center px-3" }, P3 = { class: "text-capitalize" }, $3 = { class: "w-auto text-center px-3" }, I3 = { class: "text-capitalize" }, F3 = { key: 0 }, q3 = { colspan: "5" }, z3 = {
  key: 0,
  style: { width: "100%", "max-width": "0", overflow: "hidden", "text-overflow": "ellipsis" }
}, U3 = { class: "d-flex align-items-center" }, j3 = {
  key: 0,
  class: "text-truncate",
  style: { "min-width": "0", "padding-right": "3px" }
}, B3 = {
  key: 1,
  class: "text-truncate",
  style: { "min-width": "0", "padding-right": "3px" }
}, H3 = ["href"], V3 = {
  key: 1,
  style: { width: "100%", "max-width": "0", overflow: "hidden", "text-overflow": "ellipsis" }
}, W3 = { class: "dropdown d-flex w-100" }, Y3 = {
  class: "btn btn-primary text-capitalize",
  "data-bs-toggle": "dropdown",
  type: "button",
  style: { "min-width": "150px" }
}, G3 = { class: "dropdown-menu" }, K3 = ["onClick"], X3 = ["onClick"], Q3 = {
  key: 2,
  class: "w-auto text-center px-3"
}, J3 = { class: "w-auto text-center px-3" }, Z3 = { class: "w-auto text-center px-3" }, t2 = {
  class: "w-auto text-center px-3",
  style: { "white-space": "nowrap" }
}, e2 = {
  __name: "BuffersCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const n = zt(() => window.url_prefix || ""), { t: i } = _n({
      useScope: "global",
      inheritLocale: !0
    }), s = Pn(), d = e, h = zt(() => {
      var k;
      return ((k = d.widget[1]) == null ? void 0 : k.collapsed) ?? !1;
    }), m = () => {
      var k;
      (k = d.widget) != null && k[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: d.widget[0], state: !h.value }
        })
      );
    }, y = zt(() => {
      const k = s.operationplan;
      return k && k.flowplans && Array.isArray(k.flowplans) && k.flowplans.length > 0;
    }), v = zt(() => s.operationplan.flowplans || []);
    function S(k, j) {
      var T;
      const H = (T = k.buffer) == null ? void 0 : T.item;
      if (j !== H) {
        const V = s.operationplan;
        if (V && V.flowplans) {
          const D = V.flowplans.find(
            (M) => {
              var Q;
              return ((Q = M.buffer) == null ? void 0 : Q.item) === H;
            }
          );
          D && (D.buffer.item = j, C(H, j), F());
        }
      }
    }
    function C(k, j) {
      var Q;
      const H = document.querySelector("#grid");
      if (!H) return;
      const T = window.jQuery(H), V = T.jqGrid("getGridParam", "selarrrow"), D = (Q = T.jqGrid("getGridParam", "colModel")) == null ? void 0 : Q.find((X) => X.name === "material");
      if (!D || !V) return;
      const M = T.jqGrid("getCell", V, "material");
      if (D.formatter === "detail" && M === k)
        T.jqGrid("setCell", V, "material", j, "dirty-cell"), T.jqGrid("setRowData", V, !1, "edited");
      else if (D.formatter === "listdetail") {
        const X = [], lt = s.operationplan;
        lt && lt.flowplans && lt.flowplans.forEach((vt) => {
          var J;
          X.push([(J = vt.buffer) == null ? void 0 : J.item, vt.quantity]);
        }), T.jqGrid("setCell", V, "material", X, "dirty-cell"), T.jqGrid("setRowData", V, !1, "edited");
      }
    }
    function F() {
      const k = document.querySelector("#save"), j = document.querySelector("#undo");
      k && (k.classList.remove("btn-primary"), k.classList.add("btn-danger"), k.disabled = !1), j && (j.classList.remove("btn-primary"), j.classList.add("btn-danger"), j.disabled = !1);
    }
    return (k, j) => {
      const H = ya("tooltip");
      return R(), A("div", null, [
        g("div", {
          class: "card-header d-flex align-items-center",
          onClick: m,
          "data-bs-toggle": "collapse",
          "data-bs-target": "#widget_bufferspanel",
          "aria-expanded": "false",
          "aria-controls": "widget_bufferspanel"
        }, [
          g("h5", g3, U(w(i)("items")), 1),
          j[1] || (j[1] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
        ]),
        g("div", {
          id: "widget_bufferspanel",
          class: Se(["card-body collapse", { show: !h.value }]),
          style: { "max-height": "50vh", "overflow-y": "auto", "overflow-x": "hidden" }
        }, [
          g("table", b3, [
            g("thead", null, [
              w(s).operationplan.type === "DO" ? (R(), A("tr", y3, [
                g("th", _3, [
                  g("b", v3, U(w(i)("item")), 1)
                ]),
                g("th", w3, [
                  g("b", k3, U(w(i)("location")), 1)
                ]),
                g("th", x3, [
                  g("b", E3, U(w(i)("quantity")), 1)
                ]),
                g("th", S3, [
                  g("b", C3, U(w(i)("onhand")), 1)
                ]),
                g("th", O3, [
                  g("b", D3, U(w(i)("date")), 1)
                ])
              ])) : (R(), A("tr", M3, [
                g("th", R3, [
                  g("b", T3, U(w(i)("item")), 1)
                ]),
                g("th", L3, [
                  g("b", N3, U(w(i)("quantity")), 1)
                ]),
                g("th", A3, [
                  g("b", P3, U(w(i)("onhand")), 1)
                ]),
                g("th", $3, [
                  g("b", I3, U(w(i)("date")), 1)
                ])
              ]))
            ]),
            g("tbody", null, [
              y.value ? dt("", !0) : (R(), A("tr", F3, [
                g("td", q3, U(w(i)("no movements")), 1)
              ])),
              (R(!0), A(ge, null, De(v.value, (T, V) => {
                var D, M, Q, X, lt, vt, J, $t;
                return R(), A("tr", {
                  key: V,
                  class: Se(V === 0 && T.quantity > 0 ? "border-top" : "")
                }, [
                  T.alternates ? (R(), A("td", V3, [
                    g("div", W3, [
                      g("button", Y3, U((vt = T.buffer) == null ? void 0 : vt.item), 1),
                      g("ul", G3, [
                        g("li", null, [
                          g("a", {
                            role: "menuitem",
                            class: "dropdown-item text-capitalize",
                            onClick: Ee((_t) => {
                              var Tt;
                              return S(T, (Tt = T.buffer) == null ? void 0 : Tt.item);
                            }, ["prevent"])
                          }, U((J = T.buffer) == null ? void 0 : J.item), 9, K3)
                        ]),
                        (R(!0), A(ge, null, De(T.alternates, (_t, Tt) => (R(), A("li", { key: Tt }, [
                          g("a", {
                            role: "menuitem",
                            class: "dropdown-item text-capitalize",
                            onClick: Ee((jt) => S(T, _t), ["prevent"])
                          }, U(_t), 9, X3)
                        ]))), 128))
                      ])
                    ])
                  ])) : (R(), A("td", z3, [
                    g("div", U3, [
                      (D = T.buffer) != null && D.description ? Ce((R(), A("span", j3, [
                        Ut(U((M = T.buffer) == null ? void 0 : M.item), 1)
                      ])), [
                        [H, T.buffer.description]
                      ]) : Ce((R(), A("span", B3, [
                        Ut(U((Q = T.buffer) == null ? void 0 : Q.item), 1)
                      ])), [
                        [H, (X = T.buffer) == null ? void 0 : X.item]
                      ]),
                      g("a", {
                        href: `${n.value}/detail/input/item/${w(bn)((lt = T.buffer) == null ? void 0 : lt.item)}/`,
                        onClick: j[0] || (j[0] = Ee(() => {
                        }, ["stop"])),
                        class: "flex-shrink-0"
                      }, [...j[2] || (j[2] = [
                        g("span", { class: "fa fa-caret-right" }, null, -1)
                      ])], 8, H3)
                    ])
                  ])),
                  w(s).operationplan.type === "DO" ? (R(), A("td", Q3, U(($t = T.buffer) == null ? void 0 : $t.location), 1)) : dt("", !0),
                  g("td", J3, U(w(Je)(T.quantity)), 1),
                  g("td", Z3, U(w(Je)(T.onhand)), 1),
                  g("td", t2, U(w(qr)(T.date)), 1)
                ], 2);
              }), 128))
            ])
          ])
        ], 2)
      ]);
    };
  }
}, n2 = { class: "card-title text-capitalize fs-5 me-auto" }, r2 = { key: 0 }, o2 = {
  key: 1,
  class: "table-responsive"
}, a2 = { class: "table table-sm table-hover table-borderless" }, i2 = { class: "text-capitalize" }, s2 = { class: "text-capitalize" }, l2 = { class: "text-capitalize" }, u2 = { class: "text-capitalize" }, c2 = ["href"], d2 = { key: 0 }, p2 = {
  key: 1,
  style: { "padding-right": "3px" }
}, f2 = ["href"], h2 = {
  __name: "DemandPeggingCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = _n({
      useScope: "global",
      inheritLocale: !0
    }), i = Pn(), s = e, d = zt(() => {
      var S;
      return ((S = s.widget[1]) == null ? void 0 : S.collapsed) ?? !1;
    }), h = () => {
      var S;
      (S = s.widget) != null && S[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !d.value }
        })
      );
    }, m = zt(() => {
      var S;
      return ((S = i.operationplan) == null ? void 0 : S.pegging_demand) || [];
    }), y = zt(() => m.value.length > 0), v = zt(() => window.url_prefix || "");
    return (S, C) => {
      const F = ya("tooltip");
      return R(), A("div", null, [
        g("div", {
          class: "card-header d-flex align-items-center",
          onClick: h,
          "data-bs-toggle": "collapse",
          "data-bs-target": "#widget_demandpegging",
          "aria-expanded": "false",
          "aria-controls": "widget_demandpegging"
        }, [
          g("h5", n2, U(w(n)("demand")), 1),
          C[2] || (C[2] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
        ]),
        g("div", {
          id: "widget_demandpegging",
          class: Se(["card-body collapse mb-1", { show: !d.value }]),
          style: { "max-height": "15em", overflow: "auto" }
        }, [
          y.value ? (R(), A("div", o2, [
            g("table", a2, [
              g("thead", null, [
                g("tr", null, [
                  g("td", null, [
                    g("b", i2, U(w(n)("name")), 1)
                  ]),
                  g("td", null, [
                    g("b", s2, U(w(n)("item")), 1)
                  ]),
                  g("td", null, [
                    g("b", l2, U(w(n)("due")), 1)
                  ]),
                  g("td", null, [
                    g("b", u2, U(w(n)("quantity")), 1)
                  ])
                ])
              ]),
              g("tbody", null, [
                (R(!0), A(ge, null, De(m.value, (k, j) => {
                  var H, T, V, D, M, Q, X, lt, vt, J;
                  return R(), A("tr", { key: j }, [
                    g("td", null, [
                      Ut(U((H = k.demand) == null ? void 0 : H.name) + " ", 1),
                      g("a", {
                        href: `${v.value}${(T = k.demand) != null && T.forecast ? "/detail/forecast/forecast/" : "/detail/input/demand/"}${w(bn)((V = k.demand) == null ? void 0 : V.name)}/`,
                        onClick: C[0] || (C[0] = Ee(() => {
                        }, ["stop"]))
                      }, [...C[3] || (C[3] = [
                        g("span", { class: "fa fa-caret-right" }, null, -1)
                      ])], 8, c2)
                    ]),
                    g("td", null, [
                      (M = (D = k.demand) == null ? void 0 : D.item) != null && M.description ? Ce((R(), A("span", d2, [
                        Ut(U(k.demand.item.name), 1)
                      ])), [
                        [F, k.demand.item.description]
                      ]) : (R(), A("span", p2, U((X = (Q = k.demand) == null ? void 0 : Q.item) == null ? void 0 : X.name), 1)),
                      g("a", {
                        href: `${v.value}/detail/input/item/${w(bn)((vt = (lt = k.demand) == null ? void 0 : lt.item) == null ? void 0 : vt.name)}/`,
                        onClick: C[1] || (C[1] = Ee(() => {
                        }, ["stop"]))
                      }, [...C[4] || (C[4] = [
                        g("span", { class: "fa fa-caret-right" }, null, -1)
                      ])], 8, f2)
                    ]),
                    g("td", null, U((J = k.demand) == null ? void 0 : J.due), 1),
                    g("td", null, U(w(Je)(k.quantity)), 1)
                  ]);
                }), 128))
              ])
            ])
          ])) : (R(), A("div", r2, U(w(n)("There is no demand requiring this supply.")), 1))
        ], 2)
      ]);
    };
  }
}, m2 = { class: "card-title text-capitalize fs-5 me-auto" }, g2 = { class: "table table-sm table-hover table-borderless" }, b2 = { class: "text-capitalize" }, y2 = { key: 0 }, _2 = { colspan: "8" }, v2 = ["href"], w2 = { key: 0 }, k2 = ["href"], x2 = ["href"], E2 = ["href"], S2 = ["href"], C2 = ["href"], O2 = ["href"], D2 = {
  __name: "NetworkStatusCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = _n({
      useScope: "global",
      inheritLocale: !0
    }), i = Pn(), s = e, d = zt(() => {
      var V;
      return ((V = s.widget[1]) == null ? void 0 : V.collapsed) ?? !1;
    }), h = () => {
      var V;
      (V = s.widget) != null && V[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !d.value }
        })
      );
    }, m = zt(() => {
      var V;
      return ((V = i.operationplan) == null ? void 0 : V.network) || [];
    }), y = zt(() => m.value.length > 0), v = zt(() => window.url_prefix || "");
    function S(V, D) {
      return `${v.value}/data/input/operationplanmaterial/buffer/${bn(V + " @ " + D)}/`;
    }
    function C(V, D) {
      return `${S(V, D)}?noautofilter&operationplan__status__in=approved,confirmed&operationplan__type=PO&quantity__gt=0`;
    }
    function F(V, D) {
      return `${S(V, D)}?noautofilter&operationplan__status__in=approved,confirmed&operationplan__type=DO`;
    }
    function k(V, D) {
      return `${S(V, D)}?noautofilter&operationplan__status__in=approved,confirmed&operationplan__type__in=WO,MO&quantity__gt=0`;
    }
    function j(V, D, M) {
      return `${v.value}/data/input/demand/?noautofilter&status__in=open,quote&item=${bn(V)}&location=${bn(D)}&due__lt=${bn(M)}`;
    }
    function H(V, D, M) {
      return `${v.value}/data/input/demand/?noautofilter&status__in=open,quote&item=${bn(V)}&location=${bn(D)}&due__gte=${bn(M)}`;
    }
    const T = [
      "item",
      "location",
      "onhand",
      "purchase orders",
      "distribution orders",
      "manufacturing orders",
      "overdue sales orders",
      "sales orders"
    ];
    return (V, D) => (R(), A("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_networkstatus",
        "aria-expanded": "false",
        "aria-controls": "widget_networkstatus"
      }, [
        g("h5", m2, U(w(n)("network status")), 1),
        D[7] || (D[7] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_networkstatus",
        class: Se(["card-body collapse", { show: !d.value }])
      }, [
        g("table", g2, [
          g("thead", null, [
            g("tr", null, [
              (R(), A(ge, null, De(T, (M) => g("td", { key: M }, [
                g("b", b2, U(w(n)(M)), 1)
              ])), 64))
            ])
          ]),
          g("tbody", null, [
            y.value ? dt("", !0) : (R(), A("tr", y2, [
              g("td", _2, U(w(n)("no network information")), 1)
            ])),
            (R(!0), A(ge, null, De(m.value, (M, Q) => (R(), A("tr", { key: Q }, [
              g("td", null, [
                Ut(U(M[0]) + " ", 1),
                g("a", {
                  href: `${v.value}/detail/input/item/${w(bn)(M[0])}/`,
                  onClick: D[0] || (D[0] = Ee(() => {
                  }, ["stop"]))
                }, [...D[8] || (D[8] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, v2),
                M[1] === !0 ? (R(), A("small", w2, U(w(n)("superseded")), 1)) : dt("", !0)
              ]),
              g("td", null, [
                Ut(U(M[2]) + " ", 1),
                g("a", {
                  href: `${v.value}/detail/input/location/${w(bn)(M[2])}/`,
                  onClick: D[1] || (D[1] = Ee(() => {
                  }, ["stop"]))
                }, [...D[9] || (D[9] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, k2)
              ]),
              g("td", null, U(w(Je)(M[3])), 1),
              g("td", null, [
                Ut(U(w(Je)(M[4])) + " ", 1),
                M[4] > 0 ? (R(), A("a", {
                  key: 0,
                  href: C(M[0], M[2]),
                  onClick: D[2] || (D[2] = Ee(() => {
                  }, ["stop"]))
                }, [...D[10] || (D[10] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, x2)) : dt("", !0)
              ]),
              g("td", null, [
                Ut(U(w(Je)(M[5])) + " ", 1),
                M[5] != 0 ? (R(), A("a", {
                  key: 0,
                  href: F(M[0], M[2]),
                  onClick: D[3] || (D[3] = Ee(() => {
                  }, ["stop"]))
                }, [...D[11] || (D[11] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, E2)) : dt("", !0)
              ]),
              g("td", null, [
                Ut(U(w(Je)(M[6])) + " ", 1),
                M[6] > 0 ? (R(), A("a", {
                  key: 0,
                  href: k(M[0], M[2]),
                  onClick: D[4] || (D[4] = Ee(() => {
                  }, ["stop"]))
                }, [...D[12] || (D[12] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, S2)) : dt("", !0)
              ]),
              g("td", null, [
                Ut(U(w(Je)(M[7])) + " ", 1),
                M[7] > 0 ? (R(), A("a", {
                  key: 0,
                  href: j(M[0], M[2], M[9]),
                  onClick: D[5] || (D[5] = Ee(() => {
                  }, ["stop"]))
                }, [...D[13] || (D[13] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, C2)) : dt("", !0)
              ]),
              g("td", null, [
                Ut(U(w(Je)(M[8])) + " ", 1),
                M[8] > 0 ? (R(), A("a", {
                  key: 0,
                  href: H(M[0], M[2], M[9]),
                  onClick: D[6] || (D[6] = Ee(() => {
                  }, ["stop"]))
                }, [...D[14] || (D[14] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, O2)) : dt("", !0)
              ])
            ]))), 128))
          ])
        ])
      ], 2)
    ]));
  }
}, M2 = { class: "card-title text-capitalize fs-5 me-auto" }, R2 = { class: "table table-sm table-hover table-borderless" }, T2 = { class: "text-capitalize" }, L2 = { class: "text-capitalize" }, N2 = { class: "text-capitalize" }, A2 = { class: "text-capitalize" }, P2 = { class: "text-capitalize" }, $2 = { class: "text-capitalize" }, I2 = { class: "text-capitalize" }, F2 = { class: "text-capitalize" }, q2 = { class: "text-capitalize" }, z2 = { class: "text-capitalize" }, U2 = { key: 0 }, j2 = { colspan: "8" }, B2 = ["onClick"], H2 = ["onClick"], V2 = {
  key: 2,
  class: "fa fa-fw fa-circle-thin"
}, W2 = { key: 0 }, Y2 = ["href"], G2 = { key: 1 }, K2 = ["href"], X2 = { key: 2 }, Q2 = ["href"], J2 = { key: 3 }, Z2 = ["href"], tk = { key: 4 }, ek = ["href"], nk = { key: 5 }, rk = { key: 6 }, ok = ["href"], ak = { key: 7 }, ik = ["href"], sk = ["href"], lk = {
  __name: "DownstreamCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = _n({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), i = Pn(), s = i.operationplan, d = e, h = zt(() => {
      var C;
      return ((C = d.widget[1]) == null ? void 0 : C.collapsed) ?? !1;
    }), m = () => {
      var C;
      (C = d.widget) != null && C[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: d.widget[0], state: !h.value }
        })
      );
    }, y = zt(() => i.operationplan.downstreamoperationplans ? i.operationplan.downstreamoperationplans.filter(
      (C) => C[11] != 2
    ) : []), v = zt(() => window.url_prefix || "");
    function S(C, F = null) {
      if (F == null || F === "")
        return `${v.value}${C}`;
      const k = encodeURIComponent(F), j = C.endsWith("/") && !C.includes("?") ? "/" : "";
      return `${v.value}${C}${k}${j}`;
    }
    return (C, F) => (R(), A("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_downstream",
        "aria-expanded": "false",
        "aria-controls": "widget_downstream",
        onClick: m
      }, [
        g("h5", M2, U(w(n)("downstream operations")), 1),
        F[0] || (F[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_downstream",
        class: Se(["card-body collapse", { show: !h.value }]),
        style: { "max-height": "15em", "overflow-y": "auto", "overflow-x": "hidden" }
      }, [
        g("table", R2, [
          g("thead", null, [
            g("tr", null, [
              g("td", null, [
                g("b", T2, U(w(n)("level")), 1)
              ]),
              g("td", null, [
                g("b", L2, U(w(n)("reference")), 1)
              ]),
              g("td", null, [
                g("b", N2, U(w(n)("type")), 1)
              ]),
              g("td", null, [
                g("b", A2, U(w(n)("operation")), 1)
              ]),
              g("td", null, [
                g("b", P2, U(w(n)("status")), 1)
              ]),
              g("td", null, [
                g("b", $2, U(w(n)("item")), 1)
              ]),
              g("td", null, [
                g("b", I2, U(w(n)("location")), 1)
              ]),
              g("td", null, [
                g("b", F2, U(w(n)("start date")), 1)
              ]),
              g("td", null, [
                g("b", q2, U(w(n)("end date")), 1)
              ]),
              g("td", null, [
                g("b", z2, U(w(n)("quantity")), 1)
              ])
            ])
          ]),
          g("tbody", null, [
            w(s).downstreamoperationplans ? (R(!0), A(ge, { key: 1 }, De(y.value, (k, j) => (R(), A("tr", { key: j }, [
              g("td", null, [
                k[11] == 0 ? (R(), A("span", {
                  key: 0,
                  class: "fa fa-fw fa-caret-right",
                  onClick: (H) => w(i).expandOrCollapse(j, "downstream")
                }, null, 8, B2)) : dt("", !0),
                k[11] == 1 ? (R(), A("span", {
                  key: 1,
                  class: "fa fa-fw fa-caret-down",
                  onClick: (H) => w(i).expandOrCollapse(j, "downstream")
                }, null, 8, H2)) : dt("", !0),
                k[11] == 3 ? (R(), A("span", V2)) : dt("", !0),
                Ut("  " + U(k[0]), 1)
              ]),
              k[2] === "MO" ? (R(), A("td", W2, [
                Ut(U(k[1]) + " ", 1),
                g("a", {
                  href: S(
                    "/data/input/manufacturingorder/?noautofilter&parentreference=",
                    k[1]
                  )
                }, [...F[1] || (F[1] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Y2)
              ])) : dt("", !0),
              k[2] === "WO" ? (R(), A("td", G2, [
                Ut(U(k[1]) + " ", 1),
                g("a", {
                  href: S(
                    "/data/input/workorder/?noautofilter&parentreference=",
                    k[1]
                  )
                }, [...F[2] || (F[2] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, K2)
              ])) : dt("", !0),
              k[2] === "DO" ? (R(), A("td", X2, [
                Ut(U(k[1]) + " ", 1),
                g("a", {
                  href: S(
                    "/data/input/distributionorder/?noautofilter&parentreference=",
                    k[1]
                  )
                }, [...F[3] || (F[3] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Q2)
              ])) : dt("", !0),
              k[2] === "PO" ? (R(), A("td", J2, [
                Ut(U(k[1]) + " ", 1),
                g("a", {
                  href: S(
                    "/data/input/purchaseorder/?noautofilter&parentreference=",
                    k[1]
                  )
                }, [...F[4] || (F[4] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Z2)
              ])) : dt("", !0),
              k[2] === "DLVR" ? (R(), A("td", tk, [
                Ut(U(k[1]) + " ", 1),
                g("a", {
                  href: S(
                    "/data/input/deliveryorder/?noautofilter&parentreference=",
                    k[1]
                  )
                }, [...F[5] || (F[5] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, ek)
              ])) : dt("", !0),
              k[2] === "STCK" ? (R(), A("td", nk, U(k[1]), 1)) : dt("", !0),
              g("td", null, U(k[2]), 1),
              ["MO", "WO"].includes(k[2]) ? (R(), A("td", rk, [
                Ut(U(k[3]) + " ", 1),
                g("a", {
                  href: S("/detail/input/operation/", k[3]),
                  role: "input/operation"
                }, [...F[6] || (F[6] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, ok)
              ])) : dt("", !0),
              ["MO", "WO"].includes(k[2]) ? dt("", !0) : (R(), A("td", ak, U(k[3]), 1)),
              g("td", null, U(k[4]), 1),
              g("td", null, [
                Ut(U(k[5]) + " ", 1),
                k[5] ? (R(), A("a", {
                  key: 0,
                  href: S("/detail/input/item/", k[5]),
                  role: "input/item"
                }, [...F[7] || (F[7] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, ik)) : dt("", !0)
              ]),
              g("td", null, [
                Ut(U(k[6]) + " ", 1),
                k[6] ? (R(), A("a", {
                  key: 0,
                  href: S("/detail/input/location/", k[6]),
                  role: "input/location"
                }, [...F[8] || (F[8] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, sk)) : dt("", !0)
              ]),
              g("td", null, U(k[7]), 1),
              g("td", null, U(k[8]), 1),
              g("td", null, U(w(Je)(k[9])) + " / " + U(w(Je)(k[10])), 1)
            ]))), 128)) : (R(), A("tr", U2, [
              g("td", j2, U(w(n)("no downstream information")), 1)
            ]))
          ])
        ])
      ], 2)
    ]));
  }
}, uk = { class: "card-title fs-5 me-auto text-capitalize" }, ck = { class: "table table-sm table-hover table-borderless" }, dk = { class: "text-capitalize" }, pk = { class: "text-capitalize" }, fk = { class: "text-capitalize" }, hk = { class: "text-capitalize" }, mk = { class: "text-capitalize" }, gk = { class: "text-capitalize" }, bk = { class: "text-capitalize" }, yk = { class: "text-capitalize" }, _k = { class: "text-capitalize" }, vk = { class: "text-capitalize" }, wk = { key: 0 }, kk = { colspan: "8" }, xk = ["onClick"], Ek = ["onClick"], Sk = {
  key: 2,
  class: "fa fa-fw fa-circle-thin"
}, Ck = { key: 0 }, Ok = ["href"], Dk = { key: 1 }, Mk = ["href"], Rk = { key: 2 }, Tk = ["href"], Lk = { key: 3 }, Nk = ["href"], Ak = { key: 4 }, Pk = { key: 5 }, $k = ["href"], Ik = { key: 6 }, Fk = ["href"], qk = ["href"], zk = {
  __name: "UpstreamCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = _n({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), i = Pn(), s = i.operationplan, d = e, h = zt(() => {
      var C;
      return ((C = d.widget[1]) == null ? void 0 : C.collapsed) ?? !1;
    }), m = () => {
      var C;
      (C = d.widget) != null && C[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: d.widget[0], state: !h.value }
        })
      );
    }, y = zt(() => i.operationplan.upstreamoperationplans ? i.operationplan.upstreamoperationplans.filter(
      (C) => C[11] !== 2
    ) : []), v = zt(() => window.url_prefix || "");
    function S(C, F = null) {
      if (F == null || F === "")
        return `${v.value}${C}`;
      const k = encodeURIComponent(F), j = C.endsWith("/") && !C.includes("?") ? "/" : "";
      return `${v.value}${C}${k}${j}`;
    }
    return (C, F) => (R(), A("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        "data-bs-toggle": "collapse",
        onClick: m,
        "data-bs-target": "#widget_upstream",
        "aria-expanded": "false",
        "aria-controls": "widget_upstream"
      }, [
        g("h5", uk, U(w(n)("upstream operations")), 1),
        F[2] || (F[2] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_upstream",
        class: Se(["card-body collapse", { show: !h.value }]),
        style: { "max-height": "15em", "overflow-y": "auto", "overflow-x": "hidden" }
      }, [
        g("table", ck, [
          g("thead", null, [
            g("tr", null, [
              g("td", null, [
                g("b", dk, U(w(n)("level")), 1)
              ]),
              g("td", null, [
                g("b", pk, U(w(n)("reference")), 1)
              ]),
              g("td", null, [
                g("b", fk, U(w(n)("type")), 1)
              ]),
              g("td", null, [
                g("b", hk, U(w(n)("operation")), 1)
              ]),
              g("td", null, [
                g("b", mk, U(w(n)("status")), 1)
              ]),
              g("td", null, [
                g("b", gk, U(w(n)("item")), 1)
              ]),
              g("td", null, [
                g("b", bk, U(w(n)("location")), 1)
              ]),
              g("td", null, [
                g("b", yk, U(w(n)("start date")), 1)
              ]),
              g("td", null, [
                g("b", _k, U(w(n)("end date")), 1)
              ]),
              g("td", null, [
                g("b", vk, U(w(n)("quantity")), 1)
              ])
            ])
          ]),
          g("tbody", null, [
            w(s).upstreamoperationplans ? dt("", !0) : (R(), A("tr", wk, [
              g("td", kk, U(w(n)("no upstream information")), 1)
            ])),
            (R(!0), A(ge, null, De(y.value, (k, j) => (R(), A("tr", { key: j }, [
              g("td", null, [
                k[11] == 0 ? (R(), A("span", {
                  key: 0,
                  class: "fa fa-fw fa-caret-right",
                  onClick: (H) => w(i).expandOrCollapse(j, "upstream")
                }, null, 8, xk)) : dt("", !0),
                k[11] == 1 ? (R(), A("span", {
                  key: 1,
                  class: "fa fa-fw fa-caret-down",
                  onClick: (H) => w(i).expandOrCollapse(j, "upstream")
                }, null, 8, Ek)) : dt("", !0),
                k[11] == 3 ? (R(), A("span", Sk)) : dt("", !0),
                Ut("  " + U(k[0]), 1)
              ]),
              k[2] === "MO" ? (R(), A("td", Ck, [
                Ut(U(k[1]) + " ", 1),
                g("a", {
                  href: S(
                    "/data/input/manufacturingorder/?noautofilter&parentreference=",
                    k[1]
                  )
                }, [...F[3] || (F[3] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Ok)
              ])) : dt("", !0),
              k[2] === "WO" ? (R(), A("td", Dk, [
                Ut(U(k[1]) + " ", 1),
                g("a", {
                  href: S(
                    "/data/input/workorder/?noautofilter&parentreference=",
                    k[1]
                  )
                }, [...F[4] || (F[4] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Mk)
              ])) : dt("", !0),
              k[2] === "DO" ? (R(), A("td", Rk, [
                Ut(U(k[1]) + " ", 1),
                g("a", {
                  href: S(
                    "/data/input/distributionorder/?noautofilter&parentreference=",
                    k[1]
                  )
                }, [...F[5] || (F[5] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Tk)
              ])) : dt("", !0),
              k[2] === "PO" ? (R(), A("td", Lk, [
                Ut(U(k[1]) + " ", 1),
                g("a", {
                  href: S(
                    "/data/input/purchaseorder/?noautofilter&parentreference=",
                    k[1]
                  )
                }, [...F[6] || (F[6] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Nk)
              ])) : dt("", !0),
              k[2] === "STCK" ? (R(), A("td", Ak, U(k[1]), 1)) : dt("", !0),
              g("td", null, U(k[2]), 1),
              ["MO", "WO"].includes(k[2]) ? (R(), A("td", Pk, [
                Ut(U(k[3]) + " ", 1),
                g("a", {
                  href: S("/detail/input/operation/", k[3]),
                  role: "input/operation"
                }, [...F[7] || (F[7] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, $k)
              ])) : dt("", !0),
              ["MO", "WO"].includes(k[2]) ? dt("", !0) : (R(), A("td", Ik, U(k[3]), 1)),
              g("td", null, U(k[4]), 1),
              g("td", null, [
                Ut(U(k[5]) + " ", 1),
                k[5] ? (R(), A("a", {
                  key: 0,
                  href: S("/detail/input/item/", k[5]),
                  role: "input/item",
                  onClick: F[0] || (F[0] = (H) => w(i).opendetail(C.event))
                }, [...F[8] || (F[8] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Fk)) : dt("", !0)
              ]),
              g("td", null, [
                Ut(U(k[6]) + " ", 1),
                k[6] ? (R(), A("a", {
                  key: 0,
                  href: S("/detail/input/location/", k[6]),
                  role: "input/location",
                  onClick: F[1] || (F[1] = (H) => w(i).opendetail(C.event))
                }, [...F[9] || (F[9] = [
                  g("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, qk)) : dt("", !0)
              ]),
              g("td", null, U(k[7]), 1),
              g("td", null, U(k[8]), 1),
              g("td", null, U(w(Je)(k[9])) + " / " + U(w(Je)(k[10])), 1)
            ]))), 128))
          ])
        ])
      ], 2)
    ]));
  }
}, Uk = { class: "card-title text-capitalize fs-5 me-auto" }, jk = { class: "table-responsive" }, Bk = { class: "table table-hover table-sm" }, Hk = { class: "text-capitalize" }, Vk = { key: 0 }, Wk = { colspan: "9" }, Yk = {
  __name: "SupplyInformationCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = _n({
      useScope: "global",
      inheritLocale: !0
    }), i = Pn(), s = e, d = zt(() => {
      var S;
      return ((S = s.widget[1]) == null ? void 0 : S.collapsed) ?? !1;
    }), h = () => {
      var S;
      (S = s.widget) != null && S[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !d.value }
        })
      );
    }, m = zt(() => {
      var S, C;
      return ((C = (S = i.operationplan) == null ? void 0 : S.attributes) == null ? void 0 : C.supply) || [];
    }), y = zt(() => m.value.length > 0), v = [
      "priority",
      "types",
      "origin",
      "lead time",
      "cost",
      "size minimum",
      "size multiple",
      "effective start",
      "effective end"
    ];
    return (S, C) => (R(), A("div", null, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_supply",
        "aria-expanded": "false",
        "aria-controls": "widget_supply"
      }, [
        g("h5", Uk, U(w(n)("supply information")), 1),
        C[0] || (C[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_supply",
        class: Se(["card-body collapse", { show: !d.value }])
      }, [
        g("div", jk, [
          g("table", Bk, [
            g("thead", null, [
              g("tr", null, [
                (R(), A(ge, null, De(v, (F) => g("td", { key: F }, [
                  g("b", Hk, U(w(n)(F)), 1)
                ])), 64))
              ])
            ]),
            g("tbody", null, [
              y.value ? dt("", !0) : (R(), A("tr", Vk, [
                g("td", Wk, U(w(n)("no supply information")), 1)
              ])),
              (R(!0), A(ge, null, De(m.value, (F, k) => (R(), A("tr", { key: k }, [
                (R(!0), A(ge, null, De(F, (j, H) => (R(), A("td", { key: H }, U(j), 1))), 128))
              ]))), 128))
            ])
          ])
        ])
      ], 2)
    ]));
  }
}, Gk = { key: 0 }, Kk = { class: "card-title text-capitalize fs-5 me-auto" }, Xk = { class: "table-responsive" }, Qk = { class: "table table-hover table-sm table-borderless" }, Jk = { class: "text-capitalize" }, Zk = { class: "text-capitalize" }, tx = { class: "text-capitalize" }, ex = { key: 0 }, nx = { class: "text-capitalize" }, rx = { key: 1 }, ox = { class: "text-capitalize" }, ax = { key: 2 }, ix = { class: "text-capitalize" }, sx = { key: 3 }, lx = { class: "text-capitalize" }, ux = { key: 0 }, cx = ["colspan"], dx = ["href"], px = ["href"], fx = { key: 0 }, hx = { key: 1 }, mx = { key: 2 }, gx = { key: 3 }, bx = {
  __name: "MultipleOperationplansCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = _n({
      useScope: "global",
      inheritLocale: !0
    }), i = Pn(), s = e, d = zt(() => {
      var J;
      return ((J = s.widget[1]) == null ? void 0 : J.collapsed) ?? !1;
    }), h = () => {
      var J;
      (J = s.widget) != null && J[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !d.value }
        })
      );
    }, m = zt(() => i.multipleGanttSelectData), y = zt(() => {
      var J;
      return ((J = m.value) == null ? void 0 : J.entityType) || null;
    }), v = zt(() => y.value === "resource"), S = zt(() => y.value === "buffer"), C = zt(() => y.value === "demand"), F = zt(() => m.value ? v.value ? m.value.operationplans || [] : S.value ? m.value.flowplans || [] : C.value ? m.value.pegging || [] : [] : []), k = zt(() => F.value.length > 0);
    function j(J) {
      var $t, _t;
      return v.value ? J.reference : S.value ? ($t = J.operationplan) == null ? void 0 : $t.reference : C.value ? (_t = J.operationplan) == null ? void 0 : _t.reference : "";
    }
    function H(J) {
      var $t, _t, Tt, jt, te;
      return v.value ? ($t = J.operation) == null ? void 0 : $t.name : S.value ? (Tt = (_t = J.operationplan) == null ? void 0 : _t.operation) == null ? void 0 : Tt.name : C.value ? (te = (jt = J.operationplan) == null ? void 0 : jt.operation) == null ? void 0 : te.name : "";
    }
    function T(J) {
      return J.quantity;
    }
    function V(J) {
      return S.value ? J.onhand : "";
    }
    function D(J) {
      var $t;
      return v.value ? qr(J.start) : C.value ? qr(($t = J.operationplan) == null ? void 0 : $t.start) : "";
    }
    function M(J) {
      var $t;
      return v.value ? qr(J.end) : C.value ? qr(($t = J.operationplan) == null ? void 0 : $t.end) : "";
    }
    function Q(J) {
      return S.value ? J.date : "";
    }
    const X = window.url_prefix || "";
    function lt(J) {
      var jt, te;
      const $t = j(J);
      if (!$t) return "";
      let _t;
      if (v.value ? _t = J.ordertype : S.value ? _t = (jt = J.operationplan) == null ? void 0 : jt.ordertype : C.value && (_t = (te = J.operationplan) == null ? void 0 : te.ordertype), _t === "STCK") return "";
      const Tt = {
        PO: "purchaseorder",
        DO: "distributionorder",
        WO: "workorder"
      }[_t] || "manufacturingorder";
      return `${X}/detail/input/${Tt}/${bn($t)}/`;
    }
    function vt(J) {
      const $t = H(J);
      return $t ? `${X}/detail/input/operation/${bn($t)}/` : "";
    }
    return (J, $t) => m.value ? (R(), A("div", Gk, [
      g("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_multiple_gantt",
        "aria-expanded": "false",
        "aria-controls": "widget_multiple_gantt"
      }, [
        g("h5", Kk, U(w(n)("operationplans")), 1),
        $t[0] || ($t[0] = g("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      g("div", {
        id: "widget_multiple_gantt",
        class: Se(["card-body collapse", { show: !d.value }])
      }, [
        g("div", Xk, [
          g("table", Qk, [
            g("thead", null, [
              g("tr", null, [
                g("th", null, [
                  g("b", Jk, U(w(n)("reference")), 1)
                ]),
                g("th", null, [
                  g("b", Zk, U(w(n)("operation")), 1)
                ]),
                g("th", null, [
                  g("b", tx, U(w(n)("quantity")), 1)
                ]),
                S.value ? (R(), A("th", ex, [
                  g("b", nx, U(w(n)("onhand")), 1)
                ])) : dt("", !0),
                S.value ? (R(), A("th", rx, [
                  g("b", ox, U(w(n)("date")), 1)
                ])) : dt("", !0),
                S.value ? dt("", !0) : (R(), A("th", ax, [
                  g("b", ix, U(w(n)("start")), 1)
                ])),
                S.value ? dt("", !0) : (R(), A("th", sx, [
                  g("b", lx, U(w(n)("end")), 1)
                ]))
              ])
            ]),
            g("tbody", null, [
              k.value ? dt("", !0) : (R(), A("tr", ux, [
                g("td", {
                  colspan: (S.value, 5)
                }, U(w(n)("no operations planned")), 9, cx)
              ])),
              (R(!0), A(ge, null, De(F.value, (_t, Tt) => (R(), A("tr", { key: Tt }, [
                g("td", null, [
                  Ut(U(j(_t)) + " ", 1),
                  lt(_t) ? (R(), A("a", {
                    key: 0,
                    href: lt(_t)
                  }, [...$t[1] || ($t[1] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, dx)) : dt("", !0)
                ]),
                g("td", null, [
                  Ut(U(H(_t)) + " ", 1),
                  vt(_t) ? (R(), A("a", {
                    key: 0,
                    href: vt(_t)
                  }, [...$t[2] || ($t[2] = [
                    g("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, px)) : dt("", !0)
                ]),
                g("td", null, U(T(_t)), 1),
                S.value ? (R(), A("td", fx, U(V(_t)), 1)) : dt("", !0),
                S.value ? (R(), A("td", hx, U(Q(_t)), 1)) : dt("", !0),
                S.value ? dt("", !0) : (R(), A("td", mx, U(D(_t)), 1)),
                S.value ? dt("", !0) : (R(), A("td", gx, U(M(_t)), 1))
              ]))), 128))
            ])
          ])
        ])
      ], 2)
    ])) : dt("", !0);
  }
}, Fi = `<div
  :draggable="editable ? 'true' : 'false'"
  class="card"
  :class="
      (mode === 'calendarweek' || mode === 'calendarday') && calendarmode === 'duration'
        ? 'calendar-event-inner '
        : isSelected(opplan.reference)
          ? 'active '
          : store.isChanged(opplan.reference, null) ? 'dirty' : ''
        "
  :style="{ 'overflow-y': 'hidden', 'overflow-x': 'hidden', 'min-width': '0', 'background-color': opplan.color }"
  :data-index="props.opplan_index"
  :data-reference="opplan.id || opplan.reference"
>
  <div v-if="opplan.type === 'PO'">
    <p>
      <span
        v-if="store.isChanged(opplan.reference, null)  && !isSelected(opplan.reference)"
        class="badge bg-danger float-end"
      >
        {{ttt('unsaved')}}
      </span>
      <i
        class="fa fa-shopping-cart"
        data-bs-html="true"
        v-tooltip="ttt('Purchase Order')"
      ></i
      >&nbsp;
      <strong>{{ opplan.operationplan__reference || opplan.reference }}</strong
      >&nbsp;
      <i
        v-if="!editable || !isSelected(opplan.reference)"
        class="fa"
        :class="displayStatusIcon(opplan)"
        aria-hidden="true"
      ></i>
      <span
        class="btn-group"
        role="group"
        v-if="editable && isSelected(opplan.reference)"
      >
        <button
          v-for="s in ['proposed','approved','confirmed','completed','closed']"
          :key="s"
          type="button"
          class="btn btn-sm btn-primary"
          :class="[getStatus(opplan) === s ? 'active' : '', store.isChanged(opplan.reference, 'status') && s === opplan.status ? 'btn-danger' : '']"
          data-bs-html="true"
          v-tooltip="ttt(s)"
          :disabled="actions.hasOwnProperty('erp_incr_export') || !editable"
          @click="setStatus(opplan, s)"
        >
          <i class="fa" :class="getStatusIcon(s)"></i>
        </button>
      </span>
    </p>
    <p
      v-if="(opplan.item__description || opplan.operationplan__item__description) && editable && isSelected(opplan.reference)"
    >
      <span
        v-if="store.isChanged(opplan.reference, null)  && !isSelected(opplan.reference)"
        class="badge bg-danger float-end"
      >
        class="badge bg-danger float-end"> {{ttt('unsaved')}}
      </span>
      <span class="text-truncate d-block"
            data-bs-html="true"
            v-tooltip="opplan.item__description || opplan.operationplan__item__description">
        {{ opplan.item__description || opplan.operationplan__item__description }}
      </span>&nbsp;
    </p>
    <p class="d-flex align-items-baseline">
      <span class="text-truncate" style="min-width:0">{{ opplan.location }}</span><a
        class="flex-shrink-0 ps-1"
        @click.stop=""
        :href="urlPrefix + '/detail/input/location/' + adminEscape(opplan.location) + '/'"
      >
        <i class="fa fa-caret-right"></i>
      </a>
    </p>
    <p class="d-flex align-items-baseline">
      <span class="text-truncate"
            style="min-width:0"
            data-bs-html="true"
            v-tooltip="opplan.operationplan__supplier || opplan.supplier || opplan.operationplan__supplier__name">
        {{ opplan.operationplan__supplier || opplan.supplier ||
        opplan.operationplan__supplier__name }}
      </span><a
        class="flex-shrink-0 ps-1"
        @click.stop=""
        :href="urlPrefix + '/detail/input/supplier/' + adminEscape(opplan.operationplan__supplier || opplan.supplier || opplan.operationplan__supplier__name) + '/'"
      >
        <i class="fa fa-caret-right"></i>
      </a>
    </p>
    <p
      :class="(opplan.hasOwnProperty('quantityOriginal') || opplan.hasOwnProperty('operationplan__quantityOriginal'))?'dirty': ''"
    >
      <div class="row gx-2">
        <div class="col">
          <span v-if="!editable || !isSelected(opplan.reference)"
                data-bs-html="true"
                v-tooltip="ttt('Quantity')"
            >{{ numberFormat(opplan.operationplan__quantity || opplan.quantity)
            }}</span
          >
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('Quantity')"
            :class="store.isChanged(opplan.reference, 'quantity') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                opplan.hasOwnProperty('quantity')
              "
            type="number"
            step="0"
            min="0"
            @focus="oldValue = opplan.quantity"
            v-model="opplan.quantity"
            @input="changeCard(opplan, 'quantity', oldValue, opplan.quantity)"
          />
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('Quantity')"
            :class="store.isChanged(opplan.reference, 'operationplan__quantity') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                opplan.hasOwnProperty('operationplan__quantity')
              "
            type="number"
            step="0"
            min="0"
            @focus="oldValue = opplan.operationplan__quantity"
            v-model="opplan.operationplan__quantity"
            @input="changeCard(opplan, 'operationplan__quantity', oldValue, opplan.operationplan__quantity)"
          />
        </div>
        <div class="col">
        </div>
      </div>
    </p>
    <p
      :class="
          (
            opplan.hasOwnProperty('startdateOriginal') ||
            opplan.hasOwnProperty('operationplan__startdateOriginal') ||
            opplan.hasOwnProperty('enddateOriginal') ||
            opplan.hasOwnProperty('operationplan__enddateOriginal')
          )
            ? 'dirty'
            : ''
        "
    >
      <div class="row gx-2">
        <div class="col">
          <span v-if="!editable || !isSelected(opplan.reference)"
                data-bs-html="true"
                v-tooltip="ttt('Start date')">
            {{ dateFormat(opplan.operationplan__startdate || opplan.startdate) }}
          </span>
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('Start date')"
            :class="store.isChanged(opplan.reference, 'startdate') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                !opplan.hasOwnProperty('operationplan__startdate')
              "
            type="datetime-local"
            @focus="oldValue = opplan.startdate"
            v-model="opplan.startdate"
            @input="changeCard(opplan, 'startdate', oldValue, opplan.startdate)"
          />
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('Start date')"
            :class="store.isChanged(opplan.reference, 'operationplan__startdate') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                opplan.hasOwnProperty('operationplan__startdate')
              "
            type="datetime-local"
            @focus="oldValue = opplan.operationplan__startdate"
            v-model="opplan.operationplan__startdate"
            @input="
                changeCard(
                  opplan,
                  'operationplan__startdate',
                  oldValue,
                  opplan.operationplan__startdate
                )
              "
          />
        </div>
        <div class="col">
          <span v-if="!editable || !isSelected(opplan.reference)"
                data-bs-html="true"
                v-tooltip="ttt('End date')">
            {{ dateFormat(opplan.operationplan__enddate || opplan.enddate) }}
          </span>
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('End date')"
            :class="store.isChanged(opplan.reference, 'enddate') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                !opplan.hasOwnProperty('operationplan__enddate')
              "
            type="datetime-local"
            @focus="oldValue = opplan.enddate"
            v-model="opplan.enddate"
            @input="changeCard(opplan, 'enddate', oldValue, opplan.enddate)"
          />
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('End date')"
            :class="store.isChanged(opplan.reference, 'operationplan__enddate') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                opplan.hasOwnProperty('operationplan__enddate')
              "
            type="datetime-local"
            @focus="oldValue = opplan.operationplan__enddate"
            v-model="opplan.operationplan__enddate"
            @input="
                changeCard(opplan, 'operationplan__enddate', oldValue, opplan.operationplan__enddate)
              "
          />
        </div>
      </div>
    </p>
    <p v-if="isSelected(opplan.reference) || (opplan.remark || opplan.operationplan__remark)">
      <span v-if="(!editable || !isSelected(opplan.reference)) && ((opplan.remark && opplan.remark.length > 0) || (opplan.operationplan__remark && opplan.operationplan__remark.length > 0))"
        class="text-truncate d-block"
        data-bs-html="true"
        v-tooltip="opplan.remark || opplan.operationplan__remark"
      >{{ opplan.remark || opplan.operationplan__remark }}</span
      >
      <input
        class="form-control form-control-sm"
        data-bs-html="true"
        v-tooltip="ttt('Remark')"
        :class="store.isChanged(opplan.reference, 'remark') ? 'ng-dirty' : ''"
        v-if="
            editable &&
            isSelected(opplan.reference) &&
            !opplan.hasOwnProperty('operationplan__remark')
          "
        @focus="oldValue = opplan.remark"
        v-model="opplan.remark"
        @input="changeCard(opplan, 'remark', oldValue, opplan.remark)"
      />
      <input
        class="form-control form-control-sm"
        data-bs-html="true"
        v-tooltip="ttt('Remark')"
        :class="store.isChanged(opplan.reference, 'operationplan__remark') ? 'ng-dirty' : ''"
        v-if="
            editable &&
            isSelected(opplan.reference) &&
            opplan.hasOwnProperty('operationplan__remark')
          "
        @focus="oldValue = opplan.operationplan__remark"
        v-model="opplan.operationplan__remark"
        @input="
            changeCard(opplan, 'operationplan__remark', oldValue, opplan.operationplan__remark)
          "
      />
    </p>
  </div>
  <div v-if="(opplan.type || opplan.operationplan__type || type) === 'DO'">
    <p>
      <span
        v-if="store.isChanged(opplan.reference, null)  && !isSelected(opplan.reference)"
        class="badge bg-danger float-end"
      >
        {{ttt('unsaved')}}
      </span>
      <i
        class="fa fa-truck"
        data-bs-html="true"
        v-tooltip="ttt('Distribution Order')"
      ></i
      >&nbsp;
      <strong>{{ opplan.operationplan__reference || opplan.reference }}</strong
      >&nbsp;
      <i
        v-if="!editable || !isSelected(opplan.reference)"
        class="fa"
        :class="
            opplan.status ==='confirmed' || opplan.operationplan__status ==='confirmed'
              ? 'fa-lock'
              : '' +
                  ',' +
                  (opplan.status ==='approved' || opplan.operationplan__status ==='approved')
                ? 'fa-unlock-alt'
                : '' +
                    ',' +
                    (opplan.status ==='proposed' || opplan.operationplan__status ==='proposed')
                  ? 'fa-unlock'
                  : '' +
                      ',' +
                      (opplan.status ==='completed' || opplan.operationplan__status ==='completed')
                    ? 'fa-check'
                    : '' +
                        ',' +
                        (opplan.status ==='closed' || opplan.operationplan__status ==='closed')
                      ? 'fa-times'
                      : ''
          "
        aria-hidden="true"
      ></i>
        <span
          class="btn-group"
          role="group"
          v-if="editable && isSelected(opplan.reference) && !opplan.hasOwnProperty('operationplan__status')"
        >
        <button
          v-for="s in ['proposed','approved','confirmed','completed','closed']"
          :key="s"
          type="button"
          class="btn btn-sm"
          :class="[getStatus(opplan) === s ? 'active' : '', store.isChanged(opplan.reference, 'status') && s === opplan.status ? 'btn-danger' : 'btn-primary']"
          data-bs-html="true"
          v-tooltip="ttt(s)"
          :disabled="actions.hasOwnProperty('erp_incr_export') || !editable"
          @click="setStatus(opplan, s)"
        >
          <i class="fa" :class="getStatusIcon(s)"></i>
        </button>
      </span>

      <span
        class="btn-group"
        role="group"
        v-if="editable && isSelected(opplan.reference) && opplan.hasOwnProperty('operationplan__status')"
      >
        <button
          v-for="s in ['proposed','approved','confirmed','completed','closed']"
          :key="s"
          type="button"
          class="btn btn-sm"
          :class="[getStatus(opplan) === s ? 'active' : '', store.isChanged(opplan.reference, 'status') && s === opplan.operationplan__status ? 'btn-danger' : ' btn-primary']"
          data-bs-html="true"
          v-tooltip="ttt(s)"
          :disabled="actions.hasOwnProperty('erp_incr_export') || !editable"
          @click="setStatus(opplan, s)"
        >
          <i class="fa" :class="getStatusIcon(s)"></i>
        </button>
      </span>
    </p>
    <p class="d-flex align-items-baseline">
      <span class="text-truncate"
            style="min-width:0"
            data-bs-html="true"
            v-tooltip="opplan.item__name || opplan.item">
        {{ opplan.item__name || opplan.item }}
      </span><a
        class="flex-shrink-0 ps-1"
        @click.stop=""
        :href="
            urlPrefix +
            '/detail/input/item/' +
            adminEscape(opplan.item__name || opplan.item) +
            '/'
          "
      >
        <i class="fa fa-caret-right"></i>
      </a>
    </p>
    <p
      v-if="(opplan.item__description || opplan.operationplan__item__description) && editable && isSelected(opplan.reference)"
    >
      <span class="text-truncate d-block"
            data-bs-html="true"
            v-tooltip="opplan.item__description || opplan.operationplan__item__description">
        {{ opplan.item__description || opplan.operationplan__item__description }}
      </span>&nbsp;
    </p>
    <p class="d-flex align-items-baseline">
      <span class="text-truncate" style="min-width:0">{{ opplan.operationplan__origin || opplan.origin }}</span><a
        class="flex-shrink-0 ps-1"
        @click.stop=""
        :href="
            urlPrefix +
            '/detail/input/location/' +
            adminEscape(opplan.operationplan__origin || opplan.origin) +
            '/'
          "
      >
        <i class="fa fa-caret-right"></i>
      </a>
    </p>
    <p class="d-flex align-items-baseline">
      <span class="text-truncate" style="min-width:0">{{ opplan.destination || opplan.operationplan__destination ||
      opplan.operationplan__location || opplan.location }}</span><a
        class="flex-shrink-0 ps-1"
        @click.stop=""
        :href="
            urlPrefix +
            '/detail/input/location/' +
            adminEscape(
              opplan.destination ||
                opplan.operationplan__destination ||
                opplan.operationplan__location ||
                opplan.location
            ) +
            '/'
          "
      >
        <i class="fa fa-caret-right"></i>
      </a>
    </p>
    <p
      :class="
          opplan.hasOwnProperty('quantityOriginal') ||
          opplan.hasOwnProperty('operationplan__quantityOriginal')
            ? 'dirty'
            : ''
        "
    >
      <div class="row gx-2">
        <div class="col">
          <span v-if="!editable || !isSelected(opplan.reference)"
                data-bs-html="true"
                v-tooltip="ttt('Quantity')"
            >{{ numberFormat(opplan.operationplan__quantity || opplan.quantity)
            }}</span
          >
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('Quantity')"
            :class="store.isChanged(opplan.reference, 'quantity') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                !opplan.hasOwnProperty('operationplan__quantity')
              "
            type="number"
            step="0"
            min="0"
            @focus="oldValue = opplan.quantity"
            v-model="opplan.quantity"
            @input="changeCard(opplan, 'quantity', oldValue, opplan.quantity)"
          />
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('Quantity')"
            :class="store.isChanged(opplan.reference, 'operationplan__quantity') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                opplan.hasOwnProperty('operationplan__quantity')
              "
            type="number"
            step="0"
            min="0"
            @focus="oldValue = opplan.operationplan__quantity"
            v-model="opplan.operationplan__quantity"
            @input="changeCard(opplan, 'operationplan__quantity', oldValue, opplan.operationplan__quantity)"
          />
        </div>
        <div class="col">
        </div>
      </div>
    </p>
    <p
      :class="
          (
            opplan.hasOwnProperty('startdateOriginal') ||
            opplan.hasOwnProperty('operationplan__startdateOriginal') ||
            opplan.hasOwnProperty('enddateOriginal') ||
            opplan.hasOwnProperty('operationplan__enddateOriginal')
          )
            ? 'dirty'
            : ''
        "
    >
      <div class="row gx-2">
        <div class="col">
          <span v-if="!editable || !isSelected(opplan.reference)"
                data-bs-html="true"
                v-tooltip="ttt('Start date')">
            {{ dateFormat(opplan.operationplan__startdate || opplan.startdate) }}
          </span>
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('Start date')"
            :class="store.isChanged(opplan.reference, 'startdate') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                !opplan.hasOwnProperty('operationplan__startdate')
              "
            type="datetime-local"
            @focus="oldValue = opplan.startdate"
            v-model="opplan.startdate"
            @input="changeCard(opplan, 'startdate', oldValue, opplan.startdate)"
          />
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('Start date')"
            :class="store.isChanged(opplan.reference, 'operationplan__startdate') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                opplan.hasOwnProperty('operationplan__startdate')
              "
            type="datetime-local"
            @focus="oldValue = opplan.operationplan__startdate"
            v-model="opplan.operationplan__startdate"
            @input="
                changeCard(
                  opplan,
                  'operationplan__startdate',
                  oldValue,
                  opplan.operationplan__startdate
                )
              "
          />
        </div>
        <div class="col">
          <span v-if="!editable || !isSelected(opplan.reference)"
                data-bs-html="true"
                v-tooltip="ttt('End date')">
            {{ dateTimeFormat(opplan.operationplan__enddate || opplan.enddate) }}
          </span>
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('End date')"
            :class="store.isChanged(opplan.reference, 'enddate') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                !opplan.hasOwnProperty('operationplan__enddate')
              "
            type="datetime-local"
            @focus="oldValue = opplan.enddate"
            v-model="opplan.enddate"
            @input="changeCard(opplan, 'enddate', oldValue, opplan.enddate)"
          />
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('End date')"
            :class="store.isChanged(opplan.reference, 'operationplan__enddate') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                opplan.hasOwnProperty('operationplan__enddate')
              "
            type="datetime-local"
            @focus="oldValue = opplan.operationplan__enddate"
            v-model="opplan.operationplan__enddate"
            @input="
                changeCard(opplan, 'operationplan__enddate', oldValue, opplan.operationplan__enddate)
              "
          />
        </div>
      </div>
    </p>
    <p v-if="isSelected(opplan.reference) || (opplan.remark || opplan.operationplan__remark)">
      <span v-if="(!editable || !isSelected(opplan.reference)) && ((opplan.remark && opplan.remark.length > 0) || (opplan.operationplan__remark && opplan.operationplan__remark.length > 0))"
        class="text-truncate d-block"
        data-bs-html="true"
        v-tooltip="opplan.remark || opplan.operationplan__remark"
      >{{ opplan.remark || opplan.operationplan__remark }}</span
      >
      <input
        class="form-control form-control-sm"
        data-bs-html="true"
        v-tooltip="ttt('Remark')"
        :class="store.isChanged(opplan.reference, 'remark') ? 'ng-dirty' : ''"
        v-if="
            editable &&
            isSelected(opplan.reference) &&
            !opplan.hasOwnProperty('operationplan__remark')
          "
        @focus="oldValue = opplan.remark"
        v-model="opplan.remark"
        @input="changeCard(opplan, 'remark', oldValue, opplan.remark)"
      />
      <input
        class="form-control form-control-sm"
        data-bs-html="true"
        v-tooltip="ttt('Remark')"
        :class="store.isChanged(opplan.reference, 'operationplan__remark') ? 'ng-dirty' : ''"
        v-if="
            editable &&
            isSelected(opplan.reference) &&
            opplan.hasOwnProperty('operationplan__remark')
          "
        @focus="oldValue = opplan.operationplan__remark"
        v-model="opplan.operationplan__remark"
        @input="
            changeCard(opplan, 'operationplan__remark', oldValue, opplan.operationplan__remark)
          "
      />
    </p>
  </div>
  <div v-if="opplan.type === 'MO' || opplan.type === 'WO'">
    <p>
      <span
        v-if="store.isChanged(opplan.reference, null)  && !isSelected(opplan.reference)"
        class="badge bg-danger float-end"
      >
        {{ttt('unsaved')}}
      </span>
      <i
        class="fa fa-wrench"
        data-bs-html="true"
        v-tooltip="ttt('Manufacturing Order')"
      ></i
      >&nbsp;
      <strong>{{ opplan.operationplan__reference || opplan.reference }}</strong
      >&nbsp;
      <i
        v-if="!editable || !isSelected(opplan.reference)"
        class="fa"
        :class="displayStatusIcon(opplan)"
        aria-hidden="true"
      ></i>
      <span
        class="btn-group"
        role="group"
        v-if="editable && isSelected(opplan.reference)"
      >
        <button
          v-for="s in ['proposed','approved','confirmed','completed','closed']"
          :key="s"
          type="button"
          class="btn btn-sm btn-primary"
          :class="[getStatus(opplan) === s ? 'active' : '', store.isChanged(opplan.reference, 'status') && s === opplan.status ? 'btn-danger' : '']"
          data-bs-html="true"
          v-tooltip="ttt(s)"
          :disabled="actions.hasOwnProperty('erp_incr_export') || !editable"
          @click="setStatus(opplan, s)"
        >
          <i class="fa" :class="getStatusIcon(s)"></i>
        </button>
      </span>
    </p>
    <p
      v-if="opplan.item__name || opplan.operationplan__item__name || opplan.item"
      class="d-flex align-items-baseline"
    >
      <span class="text-truncate"
            style="min-width:0"
            data-bs-html="true"
            v-tooltip="opplan.item__name || opplan.operationplan__item__name || opplan.item">
        {{ opplan.item__name || opplan.operationplan__item__name || opplan.item }}
      </span><a
        class="flex-shrink-0 ps-1"
        @click.stop=""
        :href="urlPrefix + '/detail/input/item/' + adminEscape(opplan.item__name || opplan.operationplan__item__name || opplan.item) + '/'"
      >
        <i class="fa fa-caret-right"></i>
      </a>
    </p>
    <p
      v-if="(opplan.item__description || opplan.operationplan__item__description) && editable && isSelected(opplan.reference)"
    >
      <span class="text-truncate d-block"
            data-bs-html="true"
            v-tooltip="opplan.item__description || opplan.operationplan__item__description">
        {{ opplan.item__description || opplan.operationplan__item__description }}
      </span>&nbsp;
    </p>
    <p class="d-flex align-items-baseline">
      <span class="text-truncate"
            style="min-width:0"
            data-bs-html="true"
            v-tooltip="opplan.operationplan__name || opplan.operationplan__operation__name || opplan.operation">
        {{ opplan.operationplan__name || opplan.operationplan__operation__name ||
        opplan.operation }}
      </span><a
        class="flex-shrink-0 ps-1"
        @click.stop=""
        :href="urlPrefix + '/detail/input/operation/' + adminEscape(opplan.operationplan__name || opplan.operationplan__operation__name || opplan.operation) + '/'"
      >
        <i class="fa fa-caret-right"></i>
      </a>
    </p>
    <p
      v-if="(opplan.operation__description || opplan.operationplan__operation__description) && editable && isSelected(opplan.reference)"
    >
      <span class="text-truncate d-block"
            data-bs-html="true"
            v-tooltip="opplan.operation__description || opplan.operationplan__operation__description">
        {{ opplan.operation__description ||
        opplan.operationplan__operation__description }}
      </span>&nbsp;
    </p>
    <p
      :class="(opplan.hasOwnProperty('quantityOriginal') || opplan.hasOwnProperty('operationplan__quantityOriginal') || opplan.hasOwnProperty('quantity_completedOriginal') || opplan.hasOwnProperty('operationplan__quantity_completedOriginal'))?'dirty':''"
    >
      <div class="row gx-2">
        <div class="col">
          <span v-if="!editable || !isSelected(opplan.reference)"
                data-bs-html="true"
                v-tooltip="ttt('Quantity')"
            >{{ numberFormat(opplan.operationplan__quantity || opplan.quantity)
            }}</span
          >
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('Quantity')"
            :class="store.isChanged(opplan.reference, 'operationplan__quantity') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                opplan.hasOwnProperty('operationplan__quantity') &&
                !['ManufacturingOrderList', 'WorkOrderList'].includes(reportKey)
              "
            type="number"
            step="0"
            min="0"
            @focus="oldValue = opplan.operationplan__quantity"
            v-model="opplan.operationplan__quantity"
            @input="changeCard(opplan, 'operationplan__quantity', oldValue, opplan.operationplan__quantity)"
          />
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('Quantity')"
            :class="store.isChanged(opplan.reference, 'quantity') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                opplan.hasOwnProperty('quantity') &&
                ['ManufacturingOrderList', 'WorkOrderList'].includes(reportKey)
              "
            type="number"
            step="0"
            min="0"
            @focus="oldValue = opplan.quantity"
            v-model="opplan.quantity"
            @input="changeCard(opplan, 'quantity', oldValue, opplan.quantity)"
          />
        </div>
        <div class="col">
          <span v-if="!editable || !isSelected(opplan.reference)"
                data-bs-html="true"
                v-tooltip="ttt('Completed quantity')"
            >{{ numberFormat( opplan.operationplan__quantity_completed ||
            opplan.quantity_completed || 0 ) }}</span
          >
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('Completed quantity')"
            :class="store.isChanged(opplan.reference, 'operationplan__quantity_completed') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                opplan.hasOwnProperty('operationplan__quantity')
              "
            type="number"
            step="0"
            min="0"
            @focus="oldValue = opplan.operationplan__quantity_completed || 0"
            v-model="opplan.operationplan__quantity_completed"
            @input="
                changeCard(
                  opplan,
                  'operationplan__quantity_completed',
                  oldValue,
                  opplan.operationplan__quantity_completed
                )
              "
          />
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('Completed quantity')"
            :class="store.isChanged(opplan.reference, 'quantity_completed') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                !opplan.hasOwnProperty('operationplan__quantity')
              "
            type="number"
            step="0"
            min="0"
            @focus="oldValue = opplan.quantity_completed || 0"
            v-model="opplan.quantity_completed"
            @input="changeCard(opplan, 'quantity_completed', oldValue, opplan.quantity_completed)"
          />
        </div>
      </div>
    </p>
    <p
      :class="(opplan.hasOwnProperty('startdateOriginal') || opplan.hasOwnProperty('operationplan__startdateOriginal') || opplan.hasOwnProperty('enddateOriginal') || opplan.hasOwnProperty('operationplan__enddateOriginal'))?'dirty':''"
    >
      <div class="row gx-2">
        <div class="col">
          <span v-if="!editable || !isSelected(opplan.reference)"
                data-bs-html="true"
                v-tooltip="ttt('Start date')">
            {{ dateFormat(opplan.operationplan__startdate || opplan.startdate) }}
          </span>
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('Start date')"
            :class="store.isChanged(opplan.reference, 'startdate') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                !opplan.hasOwnProperty('operationplan__startdate')
              "
            type="datetime-local"
            @focus="oldValue = opplan.startdate"
            v-model="opplan.startdate"
            @input="changeCard(opplan, 'startdate', oldValue, opplan.startdate)"
          />
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('Start date')"
            :class="store.isChanged(opplan.reference, 'operationplan__startdate') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                opplan.hasOwnProperty('operationplan__startdate')
              "
            type="datetime-local"
            @focus="oldValue = opplan.operationplan__startdate"
            v-model="opplan.operationplan__startdate"
            @input="
                changeCard(
                  opplan,
                  'operationplan__startdate',
                  oldValue,
                  opplan.operationplan__startdate
                )
              "
          />
        </div>
        <div class="col">
          <span v-if="!editable || !isSelected(opplan.reference)"
                data-bs-html="true"
                v-tooltip="ttt('End date')">
            {{ dateFormat(opplan.operationplan__enddate || opplan.enddate) }}
          </span>
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('End date')"
            :class="store.isChanged(opplan.reference, 'enddate') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                !opplan.hasOwnProperty('operationplan__enddate')
              "
            type="datetime-local"
            @focus="oldValue = opplan.enddate"
            v-model="opplan.enddate"
            @input="changeCard(opplan, 'enddate', oldValue, opplan.enddate)"
          />
          <input
            class="form-control form-control-sm"
            data-bs-html="true"
            v-tooltip="ttt('End date')"
            :class="store.isChanged(opplan.reference, 'operationplan__enddate') ? 'ng-dirty' : ''"
            v-if="
                editable &&
                isSelected(opplan.reference) &&
                opplan.hasOwnProperty('operationplan__enddate')
              "
            type="datetime-local"
            @focus="oldValue = opplan.operationplan__enddate"
            v-model="opplan.operationplan__enddate"
            @input="
                changeCard(opplan, 'operationplan__enddate', oldValue, opplan.operationplan__enddate)
              "
          />
        </div>
      </div>
    </p>
    <p v-if="isSelected(opplan.reference) || (opplan.remark || opplan.operationplan__remark)">
      <span v-if="(!editable || !isSelected(opplan.reference)) && ((opplan.remark && opplan.remark.length > 0) || (opplan.operationplan__remark && opplan.operationplan__remark.length > 0))"
        class="text-truncate d-block"
        data-bs-html="true"
        v-tooltip="opplan.remark || opplan.operationplan__remark"
      >{{ opplan.remark || opplan.operationplan__remark }}</span
      >
      <input
        class="form-control form-control-sm"
        data-bs-html="true"
        v-tooltip="ttt('Remark')"
        :class="store.isChanged(opplan.reference, 'remark') ? 'ng-dirty' : ''"
        v-if="
            editable &&
            isSelected(opplan.reference) &&
            !opplan.hasOwnProperty('operationplan__remark')
          "
        @focus="oldValue = opplan.remark"
        v-model="opplan.remark"
        @input="changeCard(opplan, 'remark', oldValue, opplan.remark)"
      />
      <input
        class="form-control form-control-sm"
        data-bs-html="true"
        v-tooltip="ttt('Remark')"
        :class="store.isChanged(opplan.reference, 'operationplan__remark') ? 'ng-dirty' : ''"
        v-if="
            editable &&
            isSelected(opplan.reference) &&
            opplan.hasOwnProperty('operationplan__remark')
          "
        @focus="oldValue = opplan.operationplan__remark"
        v-model="opplan.operationplan__remark"
        @input="
            changeCard(opplan, 'operationplan__remark', oldValue, opplan.operationplan__remark)
          "
      />
    </p>
  </div>
  <div data-no-drag v-if="opplan.type === 'STCK'">
    <p>
      <span
        v-if="store.isChanged(opplan.reference, null)  && !isSelected(opplan.reference)"
        class="badge bg-danger float-end"
      >
        {{ttt('unsaved')}}
      </span>
      <i
        class="fa fa-box"
        data-bs-html="true"
        v-tooltip="ttt('Stock')"
      ></i
      >&nbsp;
      <strong class="text-truncate d-inline-block"
            style="min-width:0;max-width:calc(100% - 2em);vertical-align:baseline"
            data-bs-html="true"
            v-tooltip="(opplan.item__name || opplan.item) + ' @ ' + opplan.location">
        {{ opplan.item__name || opplan.item }} @ {{ opplan.location }}
      </strong><a
        class="flex-shrink-0 ps-1"
        @click.stop=""
        :href="urlPrefix + '/detail/input/buffer/' + adminEscape((opplan.item__name || opplan.item) + ' @ ' + opplan.location ) + '/'"
      >
        <i class="fa fa-caret-right"></i>
      </a>
    </p>
    <p
      v-if="opplan.item__description || opplan.operationplan__item__description"
    >
      <span class="text-truncate d-block"
            data-bs-html="true"
            v-tooltip="opplan.item__description || opplan.operationplan__item__description">
        {{ opplan.item__description || opplan.operationplan__item__description }}
      </span>&nbsp;
    </p>
    <p><span data-bs-html="true" v-tooltip="ttt('Quantity')">{{ numberFormat(opplan.operationplan__quantity || opplan.quantity) }}</span></p>
  </div>
  <div data-no-drag v-if="opplan.type === 'DLVR'">
    <p>
      <span
        v-if="store.isChanged(opplan.reference, null)"
        class="badge bg-danger float-end"
      >
        {{ttt('unsaved')}}
      </span>
      <i
        class="fa fa-truck"
        data-bs-html="true"
        v-tooltip="ttt('Delivery')"
      ></i
      >&nbsp;
      <strong>{{ opplan.demands[0][1] }}</strong>
    </p>
    <p v-if="opplan.item__name" class="d-flex align-items-baseline">
      <span class="text-truncate"
            style="min-width:0"
            data-bs-html="true"
            v-tooltip="opplan.item">
        {{ opplan.item }}
      </span><a
        class="flex-shrink-0 ps-1"
        @click.stop=""
        :href="urlPrefix + '/detail/input/item/' + adminEscape(opplan.item__name) + '/'"
      >
        <i class="fa fa-caret-right"></i>
      </a>
    </p>
    <p
      v-if="opplan.item__description || opplan.operationplan__item__description"
    >
      <span class="text-truncate d-block"
            data-bs-html="true"
            v-tooltip="opplan.item__description || opplan.operationplan__item__description">
        {{ opplan.item__description || opplan.operationplan__item__description }}
      </span>&nbsp;
    </p>
    <p class="d-flex align-items-baseline">
      <span class="text-truncate" style="min-width:0">{{ opplan.location }}</span><a
        class="flex-shrink-0 ps-1"
        @click.stop=""
        :href="urlPrefix + '/detail/input/location/' + adminEscape(opplan.location) + '/'"
      >
        <i class="fa fa-caret-right"></i>
      </a>
    </p>
    <p><span data-bs-html="true" v-tooltip="ttt('End date')">{{ dateFormat(opplan.operationplan__enddate || opplan.enddate) }}</span></p>
    <p><span data-bs-html="true" v-tooltip="ttt('Quantity')">{{ numberFormat(opplan.operationplan__quantity || opplan.quantity) }}</span></p>
  </div>
</div>
`;
typeof window < "u" && !window.kanban_card_template && (window.kanban_card_template = Fi, window.kanban_card_template_promise = Promise.resolve(Fi));
const yx = da({
  name: "KanbanCard",
  props: {
    opplan: {
      type: Object,
      default: () => ({})
    },
    opplan_index: {
      type: Number,
      default: 0
    }
  },
  setup(e) {
    const n = zt(() => window.url_prefix || ""), { t: i } = _n({
      useScope: "global",
      inheritLocale: !0
    }), s = Pn(), d = ye(0);
    Kn(
      () => {
        var M, Q;
        return [(M = e.opplan) == null ? void 0 : M.quantity, (Q = e.opplan) == null ? void 0 : Q.operationplan__quantity];
      },
      () => {
        d.value++;
      },
      { deep: !0 }
    );
    const h = window.mode, m = Ur.reportKey.split(".").pop(), y = !0, v = window.actions, S = "duration";
    function C(M, Q) {
      const X = M.startdate || M.operationplan__startdate;
      return X ? Q instanceof Date ? X.getFullYear() === Q.getFullYear() && X.getMonth() === Q.getMonth() && X.getDate() === Q.getDate() : window.moment(X).isSame(Q.date, "day") : !1;
    }
    function F(M, Q) {
      let X = M.enddate || M.operationplan__enddate;
      return X ? (X > (M.startdate || M.operationplan__startdate) && (X = new Date(X - 1)), Q instanceof Date ? X.getFullYear() === Q.getFullYear() && X.getMonth() === Q.getMonth() && X.getDate() === Q.getDate() : window.moment(X).isSame(Q.date, "day")) : !1;
    }
    function k(M) {
      return M === void 0 ? !1 : M === s.operationplan.reference;
    }
    function j(M) {
      return M && Object.prototype.hasOwnProperty.call(M, "operationplan__status") ? M.operationplan__status : M == null ? void 0 : M.status;
    }
    function H(M, Q) {
      if (!M) return;
      const X = Object.hasOwn(M, "operationplan__status") ? "operationplan__status" : "status", lt = M[X], vt = M.reference || M.operationplan__reference;
      s.setEditFormValues(X, Q), s.trackOperationplanChanges(vt, X, Q), M[X] = Q, s.moveKanbanCard(vt, lt, Q);
    }
    function T(M, Q, X, lt) {
      if (!M) return;
      const vt = M.reference || M.operationplan__reference;
      M.type === "WO" && M.operationplan__status && (Q = Q === "operationplan__status" ? "status" : Q);
      const J = M.status || M.operationplan__status;
      s.setKanbanCardValue(vt, Q, J, lt), s.setEditFormValues(Q, lt), s.trackOperationplanChanges(vt, Q, lt), Q === "status" && J !== lt && s.moveKanbanCard(vt, J, lt);
    }
    function V(M) {
      switch (M) {
        case "confirmed":
          return "fa-lock";
        case "approved":
          return "fa-unlock-alt";
        case "proposed":
          return "fa-unlock";
        case "completed":
          return "fa-check";
        case "closed":
          return "fa-times";
        default:
          return "";
      }
    }
    function D(M) {
      return V(j(M));
    }
    return {
      props: e,
      urlPrefix: n,
      ttt: i,
      store: s,
      cardVersion: d,
      mode: h,
      reportKey: m,
      editable: y,
      actions: v,
      calendarmode: S,
      isStart: C,
      isEnd: F,
      isSelected: k,
      getStatus: j,
      setStatus: H,
      changeCard: T,
      getStatusIcon: V,
      displayStatusIcon: D,
      numberFormat: Je,
      dateTimeFormat: qr,
      adminEscape: bn,
      dateFormat: gy
    };
  },
  template: `
    <component
      :is="innerComponent"
      :key="cardVersion"
      v-bind="$props"
      :urlPrefix="urlPrefix"
      :ttt="ttt"
      :store="store"
      :mode="mode"
      :reportKey="reportKey"
      :editable="editable"
      :actions="actions"
      :calendarmode="calendarmode"
      :isStart="isStart"
      :isEnd="isEnd"
      :isSelected="isSelected"
      :getStatus="getStatus"
      :setStatus="setStatus"
      :changeCard="changeCard"
      :getStatusIcon="getStatusIcon"
      :displayStatusIcon="displayStatusIcon"
      :numberFormat="numberFormat"
      :dateTimeFormat="dateTimeFormat"
      :adminEscape="adminEscape"
      :dateFormat="dateFormat"
    />
  `,
  computed: {
    innerComponent() {
      return window.kanban_card_template || (window.kanban_card_template = Fi), da({
        props: [
          "opplan",
          "opplan_index",
          "urlPrefix",
          "ttt",
          "store",
          "mode",
          "reportKey",
          "editable",
          "actions",
          "calendarmode",
          "isStart",
          "isEnd",
          "isSelected",
          "getStatus",
          "setStatus",
          "changeCard",
          "getStatusIcon",
          "displayStatusIcon",
          "numberFormat",
          "dateTimeFormat",
          "adminEscape",
          "dateFormat"
        ],
        setup(n) {
          return {
            props: n,
            opplan: n.opplan,
            opplan_index: n.opplan_index,
            urlPrefix: n.urlPrefix,
            ttt: n.ttt,
            store: n.store,
            mode: n.mode,
            reportKey: n.reportKey,
            editable: n.editable,
            actions: n.actions,
            calendarmode: n.calendarmode,
            isStart: n.isStart,
            isEnd: n.isEnd,
            isSelected: n.isSelected,
            getStatus: n.getStatus,
            setStatus: n.setStatus,
            changeCard: n.changeCard,
            getStatusIcon: n.getStatusIcon,
            displayStatusIcon: n.displayStatusIcon,
            numberFormat: n.numberFormat,
            dateTimeFormat: n.dateTimeFormat,
            adminEscape: n.adminEscape,
            dateFormat: n.dateFormat
          };
        },
        template: Fi
      });
    }
  }
}), _x = { class: "row kanban-columns" }, vx = ["data-column"], wx = {
  draggable: "true",
  class: "card-header"
}, kx = { class: "dropdown float-end" }, xx = {
  class: "dropdown-menu dropdown-menu-right",
  style: { "min-width": "0" }
}, Ex = ["onClick"], Sx = { class: "card-title text-capitalize" }, Cx = { class: "badge" }, Ox = {
  key: 0,
  style: { "font-size": "65%" }
}, Dx = ["data-column"], Mx = ["data-index", "onClick"], _p = !0, Rx = {
  __name: "KanbanBoard",
  setup(e) {
    const n = /* @__PURE__ */ new WeakMap(), { t: i } = _n({
      useScope: "global",
      inheritLocale: !0
    }), s = Pn(), d = window.actions;
    bo(async () => {
      window.setHeights();
      try {
        if (await s.loadKanbanData(), await uo(), window.setHeights(), typeof window.Sortable < "u") {
          document.querySelectorAll(".column-body").forEach((H) => {
            const T = n.get(H);
            if (T && typeof T.destroy == "function")
              try {
                T.destroy();
              } catch {
              }
            const V = window.Sortable.create(H, {
              group: "kanban",
              draggable: ".card-kanban",
              ghostClass: "sortable-ghost",
              dragClass: "sortable-drag",
              animation: 150,
              onMove: () => !(Object.hasOwn(d, "erp_incr_export") || !_p),
              onEnd: (D) => {
                var $t, _t, Tt;
                const M = (_t = ($t = D.item) == null ? void 0 : $t.querySelector("[data-reference]")) == null ? void 0 : _t.getAttribute("data-reference"), Q = D.from.getAttribute("data-column"), X = D.item.parentElement.getAttribute("data-column");
                if (!M || !X || !Q || Object.hasOwn(d, "erp_incr_export") || !_p) return;
                window.isDataSaved = !1;
                const lt = (Tt = s.kanbanoperationplans[Q]) == null ? void 0 : Tt.rows;
                if (!lt) return;
                const vt = lt.findIndex(
                  (jt) => jt.reference == M || jt.operationplan__reference == M || jt.id == M
                );
                if (vt === -1) {
                  console.error("Card not found in source column:", M);
                  return;
                }
                const J = lt[vt].reference || lt[vt].operationplan__reference || M;
                if (X !== Q) {
                  const jt = Object.prototype.hasOwnProperty.call(
                    lt[vt],
                    "operationplan__status"
                  ) ? "operationplan__status" : "status";
                  s.trackOperationplanChanges(
                    J,
                    jt,
                    X
                  ), s.setKanbanStatus(
                    Q,
                    D.oldIndex,
                    X,
                    D.newIndex,
                    J
                  ), s.moveKanbanCard(
                    J,
                    Q,
                    X,
                    D.newIndex
                  );
                } else {
                  const [jt] = lt.splice(D.oldIndex, 1);
                  lt.splice(D.newIndex, 0, jt);
                }
              }
            });
            n.set(H, V);
          });
          const j = document.querySelector(
            "#kanban .kanban-columns"
          );
          if (j) {
            const H = n.get(j);
            if (H && typeof H.destroy == "function")
              try {
                H.destroy();
              } catch {
              }
            const T = window.Sortable.create(j, {
              animation: 150,
              draggable: ".kanban-col",
              // direct children of the row
              handle: ".card-header",
              // drag columns by their header
              ghostClass: "sortable-ghost",
              dragClass: "sortable-drag",
              onEnd: (V) => {
                if (V.oldIndex === V.newIndex) return;
                const D = [...m.value], [M] = D.splice(V.oldIndex, 1);
                D.splice(V.newIndex, 0, M);
                const Q = s.kanbancolumns.filter(
                  (X) => y.value.includes(X) && !D.includes(X)
                );
                s.kanbancolumns = [...D, ...Q], Sn({ columns: [...D] });
              }
            });
            n.set(j, T);
          }
        }
      } catch (k) {
        console.error("Failed to load kanban data:", k);
      }
    });
    const h = zt(() => s.kanbancolumns), m = zt(() => h.value.filter(
      (k) => !y.value.includes(k)
    )), y = ye([]), v = zt(() => {
      const k = {};
      return h.value.forEach((j) => {
        const H = s.kanbanoperationplans[j];
        if (H && H.rows)
          for (const T of H.rows)
            T.type = T.operationplan__type || T.type || window.default_operationplan_type, T.reference = T.operationplan__reference || T.reference, Object.prototype.hasOwnProperty.call(T, "quantity") && (T.quantity = parseFloat(T.quantity)), Object.prototype.hasOwnProperty.call(T, "operationplan__quantity") && (T.operationplan__quantity = parseFloat(T.operationplan__quantity)), Object.prototype.hasOwnProperty.call(T, "quantity_completed") && (T.quantity_completed = parseFloat(T.quantity_completed)), Object.prototype.hasOwnProperty.call(
              T,
              "operationplan__quantity_completed"
            ) && (T.operationplan__quantity_completed = parseFloat(
              T.operationplan__quantity_completed
            )), Object.prototype.hasOwnProperty.call(T, "operationplan__status") && (T.status = T.operationplan__status), Object.prototype.hasOwnProperty.call(T, "operationplan__origin") && (T.origin = T.operationplan__origin), [T.color, T.inventory_status] = C(T);
        k[j] = H;
      }), k;
    });
    function S(k) {
      y.value.push(k), Sn({ columns: [...m.value] });
    }
    function C(k) {
      if (k.color === void 0 || k.color === "") return [void 0, ""];
      const j = parseInt(k.color);
      if (k.inventory_item || k.leadtime) {
        if (!isNaN(j))
          return j >= 100 && j < 999999 ? ["rgba(0,128,0,0.5)", Math.round(k.computed_color) + "%"] : j === 0 ? ["rgba(255,0,0,0.5)", Math.round(k.computed_color) + "%"] : j === 999999 ? [void 0, ""] : [
            "rgba(255," + Math.round(j / 100 * 255) + ",0,0.5)",
            Math.round(k.computed_color) + "%"
          ];
      } else {
        let H = Math.round(parseInt(k.delay) / 8640) / 10;
        if (isNaN(H) && (H = Math.round(parseInt(k.operationplan__delay) / 8640) / 10), parseInt(k.criticality) === 999 || parseInt(k.operationplan__criticality) === 999)
          return [void 0, ""];
        if (H < 0)
          return ["rgba(0,128,0,0.5)", -H + " " + i("days early")];
        if (H === 0) return ["rgba(0,128,0,0.5)", i("on time")];
        if (H > 0)
          return j > 100 || j < 0 ? ["rgba(255,0,0,0.5)", H + " " + i("days late")] : [
            "rgba(255," + Math.round(j / 100 * 255) + ",0,0.5)",
            H + " " + i("days late")
          ];
      }
      return [void 0, ""];
    }
    function F(k) {
      s.operationplan.reference && s.operationplan.reference == k.reference && k.selected || s.operationplan.operationplan__reference && s.operationplan.operationplan__reference == k.reference && k.selected || (k.selected = !0, s.loadOperationplans([k.reference], !0, [k.reference], !0));
    }
    return (k, j) => w(s).mode === "kanban" ? (R(), zn(Gg, {
      key: 0,
      to: "#kanban"
    }, [
      g("div", _x, [
        (R(!0), A(ge, null, De(m.value, (H) => {
          var T, V, D, M;
          return R(), A("div", {
            key: H,
            "data-column": H,
            class: "col gy-3 kanban-col"
          }, [
            g("div", {
              class: Se(["card kanbancolumn", { hidden: y.value.includes(H) }])
            }, [
              g("div", wx, [
                g("div", kx, [
                  j[0] || (j[0] = g("a", {
                    class: "dropdown-toggle",
                    style: { cursor: "pointer" },
                    "data-bs-toggle": "dropdown",
                    "aria-haspopup": "true",
                    "aria-expanded": "true"
                  }, [
                    g("i", { class: "fa fa-ellipsis-h" })
                  ], -1)),
                  g("ul", xx, [
                    g("li", null, [
                      g("a", {
                        class: "dropdown-item text-capitalize",
                        onClick: (Q) => S(H)
                      }, U(w(i)("hide")), 9, Ex)
                    ])
                  ])
                ]),
                g("h3", Sx, [
                  Ut(U(H) + "   ", 1),
                  g("span", Cx, [
                    Ut(U((T = v.value[H]) == null ? void 0 : T.records) + " ", 1),
                    ((V = v.value[H]) == null ? void 0 : V.records) > ((D = v.value[H]) == null ? void 0 : D.rows.length) ? (R(), A("span", Ox, U((M = v.value[H]) == null ? void 0 : M.rows.length) + " " + U(w(i)("shown")), 1)) : dt("", !0)
                  ])
                ])
              ]),
              g("div", {
                class: "card-body column-body",
                style: { "overflow-y": "auto" },
                "data-column": H
              }, [
                v.value[H] ? (R(!0), A(ge, { key: 0 }, De(v.value[H].rows, (Q, X) => (R(), A("div", {
                  class: "card-kanban",
                  key: Q.id || Q.reference,
                  "data-index": X,
                  onClick: (lt) => F(Q)
                }, [
                  We(yx, {
                    opplan: Q,
                    opplan_index: X
                  }, null, 8, ["opplan", "opplan_index"])
                ], 8, Mx))), 128)) : dt("", !0)
              ], 8, Dx)
            ], 2)
          ], 8, vx);
        }), 128))
      ])
    ])) : dt("", !0);
  }
}, Tx = { class: "modal-content" }, Lx = { class: "modal-header" }, Nx = { class: "modal-title" }, Ax = {
  key: 0,
  class: "mb-3"
}, Px = { class: "mb-0" }, $x = {
  key: 1,
  class: "mt-3"
}, Ix = { class: "modal-footer justify-content-between" }, Fx = {
  key: 0,
  class: "modal-backdrop fade show"
}, la = {
  __name: "InfoDialog",
  props: {
    modelValue: {
      type: Boolean,
      default: !1
    },
    title: {
      type: String,
      default: "Warning"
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
      default: "info",
      // 'error', 'warning', 'info'
      validator: (e) => ["error", "warning", "info"].includes(e)
    },
    closable: {
      type: Boolean,
      default: !1
    },
    scrollable: {
      type: Boolean,
      default: !0
    },
    centered: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:modelValue", "close"],
  setup(e, { emit: n }) {
    const i = e, s = n, d = zt({
      get: () => i.modelValue,
      set: (y) => s("update:modelValue", y)
    }), h = () => {
      d.value = !1, s("close");
    }, m = (y) => {
      y.target === y.currentTarget && h();
    };
    return (y, v) => (R(), A("div", null, [
      We(pd, { name: "modal-fade" }, {
        default: an(() => [
          d.value ? (R(), A("div", {
            key: 0,
            class: "modal fade show",
            style: { display: "block", "z-index": "10000" },
            tabindex: "-1",
            role: "dialog",
            onClick: m
          }, [
            g("div", {
              class: Se(["modal-dialog", { "modal-dialog-centered": e.centered }])
            }, [
              g("div", Tx, [
                g("div", Lx, [
                  g("h5", Nx, U(e.title), 1),
                  e.closable ? (R(), A("button", {
                    key: 0,
                    type: "button",
                    class: "btn-close",
                    "aria-label": "Close",
                    onClick: h
                  })) : dt("", !0)
                ]),
                g("div", {
                  class: "modal-body",
                  style: vr(
                    e.scrollable ? { maxHeight: "350px", overflow: "auto" } : null
                  )
                }, [
                  e.message ? (R(), A("div", Ax, [
                    g("p", Px, U(e.message), 1)
                  ])) : dt("", !0),
                  e.details ? (R(), A("div", $x, U(e.details), 1)) : dt("", !0),
                  Nn(y.$slots, "content")
                ], 4),
                g("div", Ix, [
                  Nn(y.$slots, "actions", {}, () => [
                    v[0] || (v[0] = g("div", null, null, -1)),
                    g("button", {
                      type: "button",
                      class: "btn btn-primary",
                      onClick: h
                    }, " Close ")
                  ])
                ])
              ])
            ], 2)
          ])) : dt("", !0)
        ]),
        _: 3
      }),
      We(pd, { name: "modal-backdrop-fade" }, {
        default: an(() => [
          d.value ? (R(), A("div", Fx)) : dt("", !0)
        ]),
        _: 1
      })
    ]));
  }
}, qx = { class: "modal-dialog modal-dialog-centered" }, zx = { class: "modal-content" }, Ux = { class: "modal-header bg-danger" }, jx = { class: "modal-title" }, Bx = {
  class: "modal-body",
  style: { "max-height": "350px", overflow: "auto" }
}, Hx = {
  key: 0,
  class: "mb-3"
}, Vx = { class: "mb-0" }, Wx = {
  key: 1,
  class: "mt-3"
}, Yx = { class: "modal-footer" }, Gx = {
  key: 1,
  class: "modal-backdrop fade show"
}, Ff = {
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
    const i = e, s = n, d = zt({
      get: () => i.modelValue,
      set: (y) => s("update:modelValue", y)
    }), h = () => {
      d.value = !1, s("close");
    }, m = (y) => {
      y.target === y.currentTarget && h();
    };
    return (y, v) => (R(), A("div", null, [
      d.value ? (R(), A("div", {
        key: 0,
        class: "modal fade show",
        style: { display: "block", "z-index": "10000" },
        tabindex: "-1",
        role: "dialog",
        onClick: m
      }, [
        g("div", qx, [
          g("div", zx, [
            g("div", Ux, [
              g("h5", jx, U(e.title), 1),
              g("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                onClick: h
              })
            ]),
            g("div", Bx, [
              e.message ? (R(), A("div", Hx, [
                g("p", Vx, U(e.message), 1)
              ])) : dt("", !0),
              e.details ? (R(), A("div", Wx, U(e.details), 1)) : dt("", !0),
              Nn(y.$slots, "content")
            ]),
            g("div", Yx, [
              Nn(y.$slots, "actions", {}, () => [
                g("button", {
                  type: "button",
                  class: "btn btn-primary",
                  onClick: h
                }, " Close ")
              ])
            ])
          ])
        ])
      ])) : dt("", !0),
      d.value ? (R(), A("div", Gx)) : dt("", !0)
    ]));
  }
}, Kx = { class: "row" }, Xx = ["data-widget", "data-widget-width"], Qx = ["data-widget"], Jx = {
  __name: "OperationplanDetails",
  emits: ["opplan-form-changed", "resource-changed"],
  setup(e, { emit: n }) {
    function i(z, at = {}) {
      let it = [];
      function Nt(Bt, Ft, L) {
        Bt.addEventListener(Ft, L), it.push({ el: Bt, event: Ft, handler: L });
      }
      function Zt(Bt) {
        const Ft = (Yt) => {
          try {
            return window.jQuery("#grid").getRowData(Yt);
          } catch (Lt) {
            console.log("Cannot get row data for id", Yt, ":", Lt);
          }
          return null;
        }, L = (Yt) => {
          const Lt = (Yt == null ? void 0 : Yt.detail) || {};
          if (z.setMultipleGanttSelectData(null), Lt.execute === "displayInfo") {
            if (Lt.selectedRows.length === 0)
              z.undo(!0);
            else if (Lt.selectedRows.length > 1)
              G(Yt, !0);
            else if (Lt.selectedRows.length < 2) {
              if (Lt.status !== !1 && !Lt.forceRefresh && Lt.reference == z.operationplan.reference)
                return;
              if (z._postSaveReference && z._postSaveReference === Lt.reference && !Lt.forceRefresh) {
                z._postSaveReference = null;
                return;
              }
              z._postSaveReference = null;
              const oe = Lt.selectedReferences || Lt.selectedRows;
              z.loadOperationplans(
                [Lt.reference],
                Lt.status,
                oe,
                window.savedData,
                Lt.forceRefresh || !1
              );
            }
          } else
            z.undo(!0);
        }, G = (Yt, Lt) => {
          const oe = (Yt == null ? void 0 : Yt.detail) || {};
          if (oe.status === !1 && !Lt) {
            if (z._postSaveReference) {
              z._postSaveReference = null;
              return;
            }
            z.undo(!0);
            return;
          }
          if (oe.operationplanData && oe.colModel) {
            z.processAggregatedInfo(oe.operationplanData, oe.colModel);
            return;
          }
          const Xe = oe.selectedRows || [], fn = [];
          try {
            for (const et of Xe) {
              const Wt = Ft(et);
              Wt && fn.push(Wt);
            }
            const Ge = window.jQuery("#grid").jqGrid ? window.jQuery("#grid").jqGrid("getGridParam", "colModel") : void 0;
            z.processAggregatedInfo(fn, Ge);
          } catch (Ge) {
            console.error("Error in All Select Event Handler", Ge);
          }
        }, nt = (Yt) => {
          const Lt = (Yt == null ? void 0 : Yt.detail) || {};
          Lt.selectiondata && z.processAggregatedInfo(Lt.selectiondata, Lt.colModel);
        }, kt = wl(
          ({ reference: Yt, field: Lt, value: oe }) => {
            z.applyGridCellEdit({ reference: Yt, field: Lt, value: oe }), window.isDataSaved = !1;
          },
          10
        ), ae = (Yt) => {
          const Lt = Yt == null ? void 0 : Yt.detail;
          if (Lt && Lt.field && typeof Lt.value < "u")
            try {
              kt({
                reference: Lt.reference,
                field: Lt.field,
                value: Lt.value
              });
            } catch (oe) {
              console.warn(
                "Failed to apply grid cell edit from displayonpanel event",
                oe
              );
            }
        }, ue = (Yt) => {
          const Lt = (Yt == null ? void 0 : Yt.detail) || {};
          Lt.field && (window.isDataSaved = !1, z.applyGridCellEdit({
            reference: Lt.reference,
            field: Lt.field,
            value: Lt.value
          }));
        }, ce = () => {
          var Yt;
          return (Yt = at.onTriggerSave) == null ? void 0 : Yt.call(at);
        }, Le = () => {
          var Yt;
          return (Yt = at.onTriggerCopy) == null ? void 0 : Yt.call(at);
        }, me = (Yt) => {
          var Lt;
          return (Lt = at.onTriggerDelete) == null ? void 0 : Lt.call(at, Yt);
        }, gt = () => z.undo(), St = (Yt) => {
          const Lt = (Yt == null ? void 0 : Yt.detail) || {};
          Lt.mode && z.setMode(Lt.mode);
        }, Oe = (Yt) => {
          const Lt = (Yt == null ? void 0 : Yt.detail) || {};
          Lt.status && z.setStatus(Lt.status);
        }, xe = wl(() => {
          try {
            z.dataRowHeight != null && Sn({ height: z.dataRowHeight });
          } catch (Yt) {
            console.warn("Failed to save row height preference", Yt);
          }
        }, 400), Pe = (Yt) => {
          ((Yt == null ? void 0 : Yt.detail) || {}).source === "dragend" && xe();
        }, Ie = (Yt) => {
          var oe;
          const Lt = (Yt == null ? void 0 : Yt.detail) || {};
          !Lt.mode || !Lt.modeChangeFunction || (z.hasChanges ? (oe = at.onAttemptModeChange) == null || oe.call(at, Lt) : Lt.modeChangeFunction());
        }, on = (Yt) => {
          const Lt = Yt == null ? void 0 : Yt.detail;
          Lt ? z.setMultipleGanttSelectData(Lt) : z.undo(!0);
        }, Qn = (Yt) => {
          var oe, Xe;
          const Lt = ((oe = Yt == null ? void 0 : Yt.detail) == null ? void 0 : oe.reference) || ((Xe = z.operationplan) == null ? void 0 : Xe.reference);
          if (Lt)
            if (z._postSaveReference = Lt, z.selectedOperationplans.length > 1) {
              const fn = z.selectedOperationplans.map(
                (Ge) => typeof Ge == "string" ? Ge : Ge.id || Ge.reference || Ge.operationplan__reference
              ).filter(Boolean);
              window.__pendingReselectionRefs = fn;
            } else
              z.loadOperationplans([Lt], !0, [Lt], !1, !0);
        }, Vn = (Yt) => {
          var Lt;
          return (Lt = at.onTriggerERPExport) == null ? void 0 : Lt.call(at, Yt);
        }, sr = (Yt) => {
          var fn;
          const oe = ((Yt == null ? void 0 : Yt.detail) || {}).fav || {}, Xe = () => {
            var et;
            const Ge = {};
            if (oe.columns && Array.isArray(oe.columns) && (z.kanbancolumns = oe.columns, window.columns = oe.columns, Ge.columns = oe.columns), typeof oe.grouping < "u" && (z.setGrouping(oe.grouping), window.grouping = oe.grouping, typeof oe.groupingdir < "u" && (z.groupingdir = oe.groupingdir, window.groupingdir = oe.groupingdir, Ge.groupingdir = oe.groupingdir)), oe.widgets) {
              Ge.widgets = oe.widgets;
              try {
                (et = at.onApplyFavoriteWidgets) == null || et.call(at, oe.widgets);
              } catch (Wt) {
                console.warn("Failed to apply favorite widgets", Wt);
              }
            }
            Object.keys(Ge).length && Sn(Ge), typeof oe.filter < "u" && vn(oe.filter);
          };
          try {
            z.hasChanges ? (fn = at.onAttemptModeChange) == null || fn.call(at, {
              mode: z.mode,
              modeChangeFunction: Xe
            }) : Xe();
          } catch (Ge) {
            console.warn("Failed to apply favorite detail prefs", Ge);
          }
        }, vn = (Yt) => {
          try {
            const Lt = typeof Yt == "string" ? Yt : JSON.stringify(Yt);
            let oe = null;
            try {
              oe = Lt ? JSON.parse(Lt) : null;
            } catch (Xe) {
              console.warn(
                "Failed to parse favorite filter, keeping current filter",
                Xe
              );
              return;
            }
            window.initialfilter = oe, window.thefilter = oe, typeof z.setCurrentFilter == "function" ? z.setCurrentFilter(oe || "") : z.currentFilter = oe || "", z.mode === "kanban" ? z.loadKanbanData(oe) : z.mode && z.mode.startsWith("calendar") && z.loadCalendarData(oe);
          } catch (Lt) {
            console.warn("Failed to apply favorite filter", Lt);
          }
        };
        Nt(Bt, "singleSelect", L), Nt(Bt, "allSelect", G), Nt(Bt, "processAggregatedInfo", nt), Nt(Bt, "displayonpanel", ae), Nt(Bt, "gridCellEdited", ue), Nt(Bt, "triggerSave", ce), Nt(Bt, "triggerCopy", Le), Nt(Bt, "triggerDelete", me), Nt(Bt, "triggerUndo", gt), Nt(Bt, "setMode", St), Nt(Bt, "refreshStatus", Oe), Nt(Bt, "setRowHeight", Pe), Nt(Bt, "attemptModeChange", Ie), Nt(Bt, "multipleGanttSelect", on), Nt(Bt, "saved", Qn), Nt(Bt, "triggerERPExport", Vn), Nt(Bt, "favorite-apply", sr);
      }
      function Gt() {
        for (const { el: Bt, event: Ft, handler: L } of it)
          Bt.removeEventListener(Ft, L);
        it = [];
      }
      return { attach: Zt, detach: Gt };
    }
    const { t: s } = _n({
      useScope: "global",
      inheritLocale: !0
    }), d = n, h = ye(null), m = Pn(), y = ye(!1), v = ye([]), S = ye(""), C = ye(!1), F = ye([]), k = ye(""), j = ye(""), H = async () => {
      const z = v.value;
      try {
        await $.ajax({
          url: location.pathname,
          data: JSON.stringify([{ copy: z }]),
          type: "POST",
          contentType: "application/json",
          success: function() {
            $("#delete_selected, #copy_selected, #edit_selected").prop(
              "disabled",
              !0
            ), $(".cbox, #cb_grid.cbox").prop("checked", !1), y.value = !1, v.value = [], m.loadKanbanData();
          },
          error: function(at) {
            if (at.status == 401) {
              location.reload();
              return;
            }
            S.value = at.responseText;
          }
        });
      } catch (at) {
        S.value = at.message || "Copy failed";
      }
    }, T = async () => {
      const z = F.value, at = j.value;
      try {
        await $.ajax({
          url: at,
          data: JSON.stringify([{ delete: z }]),
          type: "POST",
          contentType: "application/json",
          success: function() {
            $("#delete_selected, #copy_selected, #edit_selected").prop(
              "disabled",
              !0
            ), $(".cbox, #cb_grid.cbox").prop("checked", !1), C.value = !1, F.value = [], m.loadKanbanData();
          },
          error: function(it) {
            if (it.status == 401) {
              location.reload();
              return;
            }
            k.value = it.responseText;
          }
        });
      } catch (it) {
        console.error("Delete failed:", it), k.value = it.message || "Delete failed";
      }
    }, V = ye(0), D = ye({}), M = () => [
      {
        name: "column1",
        cols: [
          {
            width: 6,
            widgets: [
              ["operationplan", { collapsed: !1 }],
              ["inventorygraph", { collapsed: !1 }]
            ]
          }
        ]
      },
      {
        name: "column2",
        cols: [
          {
            width: 6,
            widgets: [
              ["multipleGanttOperationplans", { collapsed: !1 }],
              ["supplyposition", { collapsed: !1 }],
              ["inventorydata", { collapsed: !1 }],
              ["operationproblems", { collapsed: !1 }],
              ["operationresources", { collapsed: !1 }],
              ["operationflowplans", { collapsed: !1 }],
              ["operationdemandpegging", { collapsed: !1 }]
            ]
          }
        ]
      },
      {
        name: "column3",
        cols: [
          {
            width: 12,
            widgets: [
              ["networkstatus", { collapsed: !1 }],
              ["downstreamoperationplans", { collapsed: !1 }],
              ["upstreamoperationplans", { collapsed: !1 }]
            ]
          }
        ]
      }
    ], Q = (z, at) => (z && z.length > 0 ? z : M()).map((Zt) => ({
      ...Zt,
      cols: Zt.cols.map((Gt) => ({
        ...Gt,
        widgets: Gt.widgets.map(([Bt, Ft]) => [
          Bt,
          { ...Ft, collapsed: at[Bt] ?? Ft.collapsed ?? !1 }
        ])
      }))
    })), X = zt(() => (V.value, Q(xn("widgets"), D.value))), lt = zt(() => m.isKanbanMode), vt = ye(!1), J = ye(!1), $t = ye(!1), _t = ye(""), Tt = zt(() => m.exporting);
    let jt = null;
    const te = () => {
      vt.value = !1, jt && m.saveOperationplanChanges().then(() => {
        m.hasChanges || jt(), jt = null;
      }).catch((z) => {
        console.error("Failed to save operation plan before mode change:", z), jt = null;
      });
    }, ee = () => {
      vt.value = !1, jt = null;
    };
    Kn(
      () => m.hasChanges,
      (z) => {
        typeof jQuery < "u" && (z ? jQuery("#save, #undo").removeClass("btn-primary btn-danger").addClass("btn-danger").prop("disabled", !1) : jQuery("#save, #undo").removeClass("btn-danger").addClass("btn-primary").prop("disabled", !0));
      }
    ), Kn(
      () => m.selectedOperationplans,
      (z) => {
        if (typeof jQuery < "u" && m.mode === "kanban") {
          const at = z && z.length > 0;
          ["#actions1", "#actions2", "#copy_selected", "#delete_selected"].forEach(
            (it) => {
              const Nt = jQuery(it);
              Nt.length && Nt.prop("disabled", !at);
            }
          );
        }
      },
      { deep: !0 }
    ), Kn(
      () => m.selectedOperationplans,
      (z) => {
        (z == null ? void 0 : z.length) > 1 && m.fetchMultiSelectLoadplans(z);
      },
      { immediate: !0 }
    );
    function pt(z) {
      return {
        operationplan: x1,
        inventorygraph: T1,
        inventorydata: j1,
        operationproblems: Q1,
        operationresources: m3,
        operationflowplans: e2,
        operationdemandpegging: h2,
        networkstatus: D2,
        downstreamoperationplans: lk,
        upstreamoperationplans: zk,
        supplyinformation: Yk,
        multipleGanttOperationplans: bx
      }[z] || null;
    }
    function ve(z) {
      d("opplan-form-changed", z);
    }
    function bt(z) {
      d("resource-changed", z);
    }
    function Mt(z) {
      var it, Nt, Zt, Gt;
      if (z === "multipleGanttOperationplans")
        return m.multipleGanttSelectData !== null;
      if (z === "operationresources") {
        if (((Nt = (it = m.operationplan) == null ? void 0 : it.loadplans) == null ? void 0 : Nt.length) > 0) return !0;
        if (((Zt = m.selectedOperationplans) == null ? void 0 : Zt.length) > 1) {
          for (const Bt of m.selectedOperationplans) {
            const Ft = typeof Bt == "string" ? Bt : (Bt == null ? void 0 : Bt.reference) || (Bt == null ? void 0 : Bt.opplanerationplan__reference), L = Ft && ((Gt = m.multiSelectLoadplans) == null ? void 0 : Gt[Ft]) || (Bt == null ? void 0 : Bt.loadplans);
            if ((L == null ? void 0 : L.length) > 0) return !0;
            const G = (Bt == null ? void 0 : Bt.resource) || (Bt == null ? void 0 : Bt.resources);
            if (Array.isArray(G) && G.some(
              (nt) => Array.isArray(nt) && nt.length >= 2 && String(nt[0])
            ))
              return !0;
          }
          return !1;
        }
        return !1;
      }
      if (!m.operationplan || m.operationplan.id === "-1") return !1;
      const at = {
        operationplan: () => !0,
        inventorygraph: () => m.operationplan.inventoryreport !== void 0,
        inventorydata: () => m.operationplan.inventoryreport !== void 0,
        operationproblems: () => m.operationplan.problems !== void 0 || m.operationplan.info !== void 0,
        operationflowplans: () => m.operationplan.flowplans !== void 0,
        operationdemandpegging: () => m.operationplan.pegging_demand !== void 0,
        networkstatus: () => m.operationplan.network !== void 0,
        downstreamoperationplans: () => m.operationplan.downstreamoperationplans !== void 0,
        upstreamoperationplans: () => m.operationplan.upstreamoperationplans !== void 0,
        supplyinformation: () => m.operationplan !== void 0
      };
      return z === "operationplan" || at[z] && at[z]();
    }
    const ne = async () => {
      _t.value = "", await m.erpExport(), m.exportError ? (m.exportError === "No response from server" ? _t.value = s("No response from server") : m.exportError === "No records with status proposed, approved or confirmed" ? _t.value = s(
        "No records with status proposed, approved or confirmed"
      ) : m.exportError.startsWith("Server error: ") ? _t.value = s("Server error: ") + m.exportError.split(": ")[1] : m.exportError === "Export failed: Unexpected response format from server" ? _t.value = s(
        "Export failed: Unexpected response format from server"
      ) : m.exportError === "Export failed: Unknown error" ? _t.value = s("Export failed: Unknown error") : _t.value = m.exportError, m.exportError = null, J.value = !1, $t.value = !0) : J.value = !1;
    };
    function ke(z) {
      const at = D.value || {};
      return (z || []).map((it) => ({
        ...it,
        cols: (it.cols || []).map((Nt) => ({
          ...Nt,
          widgets: (Nt.widgets || []).map(([Zt, Gt]) => [
            Zt,
            {
              ...Gt || {},
              collapsed: at[Zt] ?? (Gt || {}).collapsed ?? !1
            }
          ])
        }))
      }));
    }
    function Et() {
      return ke(xn("widgets") || M());
    }
    function se() {
      var Zt, Gt, Bt, Ft;
      const z = xn("widgets") || [];
      if (typeof window.widget > "u" || typeof window.widget.getConfig != "function")
        return Et();
      const at = window.widget.getConfig();
      if (!at || !at.length) return Et();
      const it = {};
      for (const L of z)
        for (const [G, nt] of ((Gt = (Zt = L.cols) == null ? void 0 : Zt[0]) == null ? void 0 : Gt.widgets) || []) it[G] = nt;
      const Nt = /* @__PURE__ */ new Set();
      for (const L of at)
        for (const [G] of ((Ft = (Bt = L.cols) == null ? void 0 : Bt[0]) == null ? void 0 : Ft.widgets) || []) Nt.add(G);
      return ke(
        at.map((L) => {
          var kt, ae, ue, ce, Le;
          const G = (((ae = (kt = L.cols) == null ? void 0 : kt[0]) == null ? void 0 : ae.widgets) || []).filter(([me]) => it[me]).map(([me]) => [me, it[me]]), nt = z.find((me) => me.name === L.name);
          for (const [me, gt] of ((ce = (ue = nt == null ? void 0 : nt.cols) == null ? void 0 : ue[0]) == null ? void 0 : ce.widgets) || [])
            Nt.has(me) || G.push([me, gt]);
          return { ...L, cols: [{ ...((Le = L.cols) == null ? void 0 : Le[0]) || {}, widgets: G }] };
        })
      );
    }
    const It = /* @__PURE__ */ new WeakMap();
    function he(z) {
      try {
        const at = z && se();
        if (!at) return;
        Sn({ widgets: at }), V.value++, uo(() => {
          try {
            Me();
          } catch (it) {
            console.warn("Failed to re-init widgets after reorder", it);
          }
        });
      } catch (at) {
        console.warn("Failed to persist widget reorder", at);
      }
    }
    function Me() {
      typeof window.Sortable > "u" || document.querySelectorAll(".widget-list").forEach((z) => {
        const at = It.get(z);
        if (at && typeof at.destroy == "function")
          try {
            at.destroy();
          } catch {
          }
        try {
          It.set(
            z,
            window.Sortable.create(z, {
              group: "widgets",
              draggable: ".widget",
              handle: ".widget-handle",
              animation: 100,
              onEnd: he
            })
          );
        } catch (it) {
          console.warn("Failed to make widget column sortable", it);
        }
      });
    }
    function $e() {
      typeof document > "u" || document.querySelectorAll(".widget-list").forEach((z) => {
        const at = It.get(z);
        if (at && typeof at.destroy == "function")
          try {
            at.destroy();
          } catch {
          }
        It.delete(z);
      });
    }
    function Te(z) {
      if (!z || !z.length) return;
      const at = { ...D.value };
      for (const it of z)
        for (const Nt of it.cols || [])
          for (const [Zt, Gt] of Nt.widgets || [])
            Gt && typeof Gt.collapsed < "u" && (at[Zt] = Gt.collapsed);
      D.value = at, Sn({ widgets: z }), V.value++, uo(() => {
        try {
          Me();
        } catch (it) {
          console.warn("Failed to re-init widgets after favorite restore", it);
        }
      });
    }
    const ie = i(m, {
      onTriggerSave: () => {
        m.hasChanges && m.saveOperationplanChanges().catch((z) => {
          console.error("Failed to save operation plan:", z), m.error = {
            title: "Save Failed",
            showError: !0,
            message: "There was an error saving your changes.",
            details: z.message || "Unknown error",
            type: "error"
          };
        });
      },
      onTriggerCopy: () => {
        const z = m.selectedOperationplans || [];
        z.length > 0 && (v.value = z, S.value = "", y.value = !0);
      },
      onTriggerDelete: (z) => {
        var Nt;
        const at = m.selectedOperationplans || [], it = ((Nt = z == null ? void 0 : z.detail) == null ? void 0 : Nt.url) || window.url_prefix + "/data/operationplan/operationplan/";
        j.value = it, at.length === 1 ? location.href = it + encodeURIComponent(at[0]) + "/delete/" : at.length > 0 && (F.value = at, k.value = "", C.value = !0);
      },
      onAttemptModeChange: (z) => {
        jt = z.modeChangeFunction, vt.value = !0;
      },
      onTriggerERPExport: (z) => {
        var it;
        const at = ((it = z == null ? void 0 : z.detail) == null ? void 0 : it.mode) === "kanban";
        if (J.value = !0, _t.value = "", at) {
          const Nt = m.operationplan;
          if (!Nt || !Nt.reference) return;
          const Zt = (Nt == null ? void 0 : Nt.status) || (Nt == null ? void 0 : Nt.operationplan__status);
          ["proposed", "approved", "confirmed"].includes(Zt) || (_t.value = s(
            "No records with status proposed, approved or confirmed"
          ), m.setExporting(!1));
        }
      },
      onApplyFavoriteWidgets: (z) => Te(z)
    }), be = (z) => {
      const at = (z == null ? void 0 : z.detail) || {};
      at.widget && (D.value = {
        ...D.value,
        [at.widget]: at.state
      }, uo(() => {
        Sn({ widgets: Et() });
      }));
    }, yt = (z) => {
      const at = z == null ? void 0 : z.detail;
      if (at) {
        try {
          m.kanbancolumns && (at.columns = [...m.kanbancolumns]);
        } catch (it) {
          console.warn("Failed to collect kanban columns for preferences", it);
        }
        try {
          at.widgets = Et();
        } catch (it) {
          console.warn("Failed to collect widgets for preferences", it);
        }
        try {
          if (m.mode && m.mode !== "table") {
            const it = m.currentFilter || window.thefilter || window.initialfilter;
            it && (at.filter = typeof it == "string" ? it : JSON.stringify(it));
          }
        } catch (it) {
          console.warn("Failed to collect filter for preferences", it);
        }
      }
    };
    return bo(() => {
      var at;
      const z = document.getElementById("app") || document;
      ie.attach(z), h.value = z, z.addEventListener("widget-toggle", be), z.addEventListener("collect-preferences", yt), (at = xn("widgets")) != null && at.length || Sn({ widgets: M() }), Me();
    }), Pl(() => {
      ie.detach(), $e(), h.value && (h.value.removeEventListener("widget-toggle", be), h.value.removeEventListener(
        "collect-preferences",
        yt
      ));
    }), (z, at) => (R(), A("div", Kx, [
      We(la, {
        modelValue: vt.value,
        "onUpdate:modelValue": at[0] || (at[0] = (it) => vt.value = it),
        title: w(s)("Save or cancel your changes first"),
        message: w(s)("There are unsaved changes on this page."),
        type: "warning"
      }, {
        actions: an(() => [
          g("button", {
            type: "button",
            class: "btn btn-primary",
            onClick: ee
          }, U(w(s)("Return to page")), 1),
          g("button", {
            type: "button",
            class: "btn btn-danger",
            onClick: te
          }, U(w(s)("Save")), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "title", "message"]),
      We(la, {
        modelValue: y.value,
        "onUpdate:modelValue": at[2] || (at[2] = (it) => y.value = it),
        title: w(s)("Copy data"),
        message: w(s)("You are about to duplicate %s objects").replace(
          "%s",
          v.value.length
        ),
        details: S.value,
        type: S.value ? "error" : "info"
      }, {
        actions: an(() => [
          g("button", {
            type: "button",
            class: "btn btn-gray",
            onClick: at[1] || (at[1] = (it) => y.value = !1)
          }, U(w(s)("Cancel")), 1),
          g("button", {
            type: "button",
            class: "btn btn-primary",
            onClick: H
          }, U(w(s)("Confirm")), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "title", "message", "details", "type"]),
      We(la, {
        modelValue: C.value,
        "onUpdate:modelValue": at[4] || (at[4] = (it) => C.value = it),
        title: w(s)("Delete data"),
        message: w(s)(
          "You are about to delete %s objects AND ALL RELATED RECORDS!"
        ).replace("%s", F.value.length),
        details: k.value,
        type: k.value ? "error" : "warning"
      }, {
        actions: an(() => [
          g("button", {
            type: "button",
            class: "btn btn-gray",
            onClick: at[3] || (at[3] = (it) => C.value = !1)
          }, U(w(s)("Cancel")), 1),
          g("button", {
            type: "button",
            class: "btn btn-primary",
            onClick: T
          }, U(w(s)("Confirm")), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "title", "message", "details", "type"]),
      We(la, {
        modelValue: J.value,
        "onUpdate:modelValue": at[6] || (at[6] = (it) => J.value = it),
        title: w(s)("Export"),
        message: w(s)("Export selected records?")
      }, {
        actions: an(() => [
          g("button", {
            type: "button",
            class: "btn btn-gray",
            onClick: at[5] || (at[5] = (it) => J.value = !1)
          }, U(Tt.value ? w(s)("Close") : w(s)("Cancel")), 1),
          Tt.value ? dt("", !0) : (R(), A("button", {
            key: 0,
            type: "button",
            class: "btn btn-primary",
            onClick: ne
          }, U(w(s)("Confirm")), 1))
        ]),
        _: 1
      }, 8, ["modelValue", "title", "message"]),
      We(la, {
        modelValue: w(m).exportSuccess,
        "onUpdate:modelValue": at[7] || (at[7] = (it) => w(m).exportSuccess = it),
        title: w(s)("Export successful"),
        message: w(s)("Export successful"),
        type: "info"
      }, null, 8, ["modelValue", "title", "message"]),
      We(Ff, {
        modelValue: $t.value,
        "onUpdate:modelValue": at[8] || (at[8] = (it) => $t.value = it),
        title: w(s)("Export message"),
        details: _t.value
      }, null, 8, ["modelValue", "title", "details"]),
      lt.value ? (R(), zn(Rx, { key: 0 })) : dt("", !0),
      (R(!0), A(ge, null, De(X.value, (it) => {
        var Nt, Zt, Gt;
        return R(), A("div", {
          key: V.value + ":" + it.name,
          class: Se(["widget-list col-12", "col-lg-" + (((Nt = it.cols) == null ? void 0 : Nt[0].width) || "6")]),
          "data-widget": it.name,
          "data-widget-width": ((Zt = it.cols) == null ? void 0 : Zt[0].width) || "6"
        }, [
          (Gt = it.cols) != null && Gt[0] ? (R(!0), A(ge, { key: 0 }, De(it.cols[0].widgets || [], (Bt, Ft) => (R(), A(ge, {
            key: Bt[0] || Ft
          }, [
            Mt(Bt[0]) ? (R(), A("div", {
              key: 0,
              class: "card widget mb-3",
              "data-widget": Bt[0]
            }, [
              (R(), zn(Kg(pt(Bt[0])), {
                widget: Bt,
                onOpplanFormChanged: ve,
                onResourceChanged: bt
              }, null, 40, ["widget"]))
            ], 8, Qx)) : dt("", !0)
          ], 64))), 128)) : dt("", !0)
        ], 10, Xx);
      }), 128))
    ]));
  }
}, Zx = { class: "mb-3" }, tE = {
  __name: "App",
  setup(e) {
    const n = Pn(), i = zt({
      get: () => !!n.error && n.error.showError,
      set: (s) => {
        s || (n.error = {
          showError: !1,
          message: "",
          details: "",
          type: "error",
          title: ""
        });
      }
    });
    return (s, d) => {
      var h, m, y, v, S;
      return R(), A("main", null, [
        g("div", null, [
          g("div", Zx, [
            We(Jx)
          ]),
          We(Ff, {
            modelValue: i.value,
            "onUpdate:modelValue": d[0] || (d[0] = (C) => i.value = C),
            title: ((h = w(n).error) == null ? void 0 : h.title) || "Error",
            message: ((m = w(n).error) == null ? void 0 : m.message) || "",
            details: ((y = w(n).error) == null ? void 0 : y.details) || "",
            type: ((v = w(n).error) == null ? void 0 : v.type) || "error",
            "show-details": !!((S = w(n).error) != null && S.details)
          }, null, 8, ["modelValue", "title", "message", "details", "type", "show-details"])
        ])
      ]);
    };
  }
}, ul = (e) => e && typeof e == "object" && !Array.isArray(e), Ll = (e, ...n) => {
  if (!n.length) return e;
  const i = n.shift();
  if (ul(e) && ul(i))
    for (const s in i)
      ul(i[s]) ? (e[s] || Object.assign(e, { [s]: {} }), Ll(e[s], i[s])) : Object.assign(e, { [s]: i[s] });
  return Ll(e, ...n);
}, eE = Ll(
  {},
  { de: {
    "upstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "upstream operations" } },
    level: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ebene" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Referenz" } },
    type: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Typ" } },
    operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tätigkeit" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Status" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Artikel" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Standort" } },
    "start date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Startdatum" } },
    "end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Enddatum" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Menge" } },
    "no upstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no upstream information" } },
    "supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "supply information" } },
    "no supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no supply information" } },
    resource: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ressource" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Name" } },
    "no resources": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "keine Ressourcen" } },
    problems: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Probleme" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Start" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ende" } },
    "no problems": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "keine Probleme" } },
    "Operation Plans": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Vorgangspläne" } },
    ID: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ID" } },
    Operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tätigkeit" } },
    Quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Menge" } },
    Status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Status" } },
    "Start Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Startdatum" } },
    "End Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Datum:" } },
    "manufacturing order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Produktionsauftrag" } },
    "work order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "kurzfristige Bestellungen" } },
    "purchase order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bestellung" } },
    "distribution order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Lieferauftrag" } },
    stock: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Lager" } },
    delivery: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "delivery" } },
    selected: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ausgewählt" } },
    owner: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Verantwortlicher" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Lieferant" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Charge" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ursprung" } },
    destination: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ziel" } },
    "ordering date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bestelldatum" } },
    "shipping date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Versanddatum" } },
    "setup end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Rüsteende" } },
    "receipt date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Wareneingangsdatum" } },
    proposed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vorgeschlagen" } },
    approved: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "genehmigt" } },
    confirmed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bestätigt" } },
    completed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "abgeschlossen" } },
    closed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "abgeschlossen" } },
    "Exporting...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importiere..." } },
    Export: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exportieren" } },
    remark: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "remark" } },
    "No response from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No response from server" } },
    "No records with status proposed, approved or confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No records with status proposed, approved or confirmed" } },
    "Server error: ": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Serverfehler" } },
    "Export failed: Unexpected response format from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unexpected response format from server" } },
    "Export failed: Unknown error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unknown error" } },
    "Save or cancel your changes first": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bitte speichern oder brechen Sie Ihre Änderungen zuerst ab" } },
    "There are unsaved changes on this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ungespeicherte Änderungen auf dieser Seite." } },
    "Return to page": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Zurück" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Speichern" } },
    "Copy data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Daten kopieren" } },
    "You are about to duplicate %s objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sie sind dabei %s Objekte zu duplizieren" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Abbruch" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bestätigen" } },
    "Delete data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Daten löschen" } },
    "You are about to delete %s objects AND ALL RELATED RECORDS!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete %s objects AND ALL RELATED RECORDS!" } },
    "Export selected records?": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ausgewählte Datensätze exportieren?" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Schliessen" } },
    "Export successful": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export erfolgreich" } },
    "Export Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export-Format" } },
    "network status": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "network status" } },
    "no network information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no network information" } },
    superseded: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ersetzt" } },
    "days early": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tage zu früh" } },
    "on time": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Pünktlich" } },
    "days late": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Tage zu spät" } },
    hide: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "verbergen" } },
    shown: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shown" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Anfangsbestand" } },
    "produced total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produziert" } },
    "produced proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced proposed" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produziert und bestätigt" } },
    "consumed total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "verbraucht" } },
    "consumed proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed proposed" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "verbraucht und bestätigt" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Endbestand" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sicherheitsbestand" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bestand" } },
    "total consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "gesamt verbraucht" } },
    "total produced": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "gesamt produziert" } },
    "downstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "downstream operations" } },
    "no downstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no downstream information" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bedarf" } },
    "There is no demand requiring this supply.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "There is no demand requiring this supply." } },
    due: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fällig" } },
    items: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Artikel" } },
    onhand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vorhanden" } },
    date: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Datum" } },
    "no movements": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "keine Bewegungen" } }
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
    "upstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "upstream operations" } },
    level: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nivel" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "referencia" } },
    type: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tipo" } },
    operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "operación" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "estado" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ítem" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ubicación" } },
    "start date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fecha de inicio" } },
    "end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fecha final" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cantidad" } },
    "no upstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no upstream information" } },
    "supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "supply information" } },
    "no supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no supply information" } },
    resource: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "recurso" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nombre" } },
    "no resources": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sin recursos" } },
    problems: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "problemas" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inicio" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fin" } },
    "no problems": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no hay problemas" } },
    "Operation Plans": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Plan de operación" } },
    ID: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ID" } },
    Operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "operación" } },
    Quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cantidad" } },
    Status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "estado" } },
    "Start Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fecha de inicio" } },
    "End Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Fecha:" } },
    "manufacturing order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pedidos de producción" } },
    "work order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pedidos cortas" } },
    "purchase order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pedidos de compra" } },
    "distribution order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "orden de distribución" } },
    stock: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock" } },
    delivery: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "delivery" } },
    selected: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "selected" } },
    owner: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dueño" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "proveedor" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lote" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ubicación de origen" } },
    destination: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "destino" } },
    "ordering date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fecha de pedido" } },
    "shipping date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fecha de envío" } },
    "setup end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fecha de finalización de la configuración" } },
    "receipt date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fecha planeada" } },
    proposed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "propuesto" } },
    approved: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "aprobado" } },
    confirmed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "confirmado" } },
    completed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "completado" } },
    closed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cerrado" } },
    "Exporting...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importando..." } },
    Export: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exportar" } },
    remark: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "remarcar" } },
    "No response from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No response from server" } },
    "No records with status proposed, approved or confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No records with status proposed, approved or confirmed" } },
    "Server error: ": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Error del servidor" } },
    "Export failed: Unexpected response format from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unexpected response format from server" } },
    "Export failed: Unknown error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unknown error" } },
    "Save or cancel your changes first": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Guarde o cancele sus cambios primero" } },
    "There are unsaved changes on this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Hay cambios sin guardar en esta página." } },
    "Return to page": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Volver a la página" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Guardar" } },
    "Copy data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Copiar datos" } },
    "You are about to duplicate %s objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Está a punto de duplicar %s objetos" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancelar" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Confirmar" } },
    "Delete data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Eliminar datos" } },
    "You are about to delete %s objects AND ALL RELATED RECORDS!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete %s objects AND ALL RELATED RECORDS!" } },
    "Export selected records?": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exportar los registros seleccionados?" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cerrar" } },
    "Export successful": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exportación exitosa" } },
    "Export Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exportar formato" } },
    "network status": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "network status" } },
    "no network information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no network information" } },
    superseded: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reemplazado" } },
    "days early": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "días temprano" } },
    "on time": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "a tiempo" } },
    "days late": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "días tarde" } },
    hide: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ocultar" } },
    shown: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shown" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventario inicial" } },
    "produced total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "producido" } },
    "produced proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced proposed" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "producido confirmado" } },
    "consumed total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumido" } },
    "consumed proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed proposed" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventario final" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventario de seguridad" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventario" } },
    "total consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total consumido" } },
    "total produced": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "producido total" } },
    "downstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "downstream operations" } },
    "no downstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no downstream information" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "demanda" } },
    "There is no demand requiring this supply.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "There is no demand requiring this supply." } },
    due: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fecha de vencimiento" } },
    items: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ítems" } },
    onhand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "en mano" } },
    date: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fecha" } },
    "no movements": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sin movimientos" } }
  } },
  { fr: {
    "upstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "opérations en amont" } },
    level: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "niveau" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "référence" } },
    type: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "type" } },
    operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "opération" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "statut" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "article" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "emplacement" } },
    "start date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "date de début" } },
    "end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "date de fin" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "quantité" } },
    "no upstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "aucune information en amont" } },
    "supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "information de réapprovisionnement" } },
    "no supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "aucune information réapprovisionnement" } },
    resource: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ressource" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nom" } },
    "no resources": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pas de ressources" } },
    problems: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "problèmes" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "début" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fin" } },
    "no problems": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pas de problèmes" } },
    "Operation Plans": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Opération planifiée" } },
    ID: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ID" } },
    Operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "opération" } },
    Quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "quantité" } },
    Status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "statut" } },
    "Start Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "date de début" } },
    "End Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Date :" } },
    "manufacturing order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordre de fabrication" } },
    "work order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordre d'inventaire" } },
    "purchase order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordre d'achat" } },
    "distribution order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordre de distribution" } },
    stock: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock" } },
    delivery: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "livraison" } },
    selected: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sélectionné" } },
    owner: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "propriétaire" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fournisseur" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "origine" } },
    destination: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "destination" } },
    "ordering date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "date de commande" } },
    "shipping date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "date d'expédition" } },
    "setup end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "date de fin de configuration" } },
    "receipt date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "date de réception" } },
    proposed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "proposé" } },
    approved: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "approuvé" } },
    confirmed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "confirmé" } },
    completed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "terminé" } },
    closed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fermé" } },
    "Exporting...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importation..." } },
    Export: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exporter" } },
    remark: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "remarque" } },
    "No response from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No response from server" } },
    "No records with status proposed, approved or confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No records with status proposed, approved or confirmed" } },
    "Server error: ": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erreur du serveur" } },
    "Export failed: Unexpected response format from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unexpected response format from server" } },
    "Export failed: Unknown error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unknown error" } },
    "Save or cancel your changes first": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Enregistrer ou annuler vos modifications" } },
    "There are unsaved changes on this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Il y a des changements non enregistrés sur cette page." } },
    "Return to page": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Retourner à la page" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Enregistrer" } },
    "Copy data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Copier les données" } },
    "You are about to duplicate %s objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Vous êtes sur le point de dupliquer %s objets" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Annuler" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Confirmer" } },
    "Delete data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Effacer les données" } },
    "You are about to delete %s objects AND ALL RELATED RECORDS!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Vous allez effacer %s objets ET TOUTES LES LIGNES ASSOCIEES !" } },
    "Export selected records?": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exporter les lignes séléctionnées?" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Fermer" } },
    "Export successful": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export réussi" } },
    "Export Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Format d'export" } },
    "network status": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "statut de stock" } },
    "no network information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "aucune information réseau" } },
    superseded: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "remplacé" } },
    "days early": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "jours d'avance" } },
    "on time": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "à l'heure" } },
    "days late": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "jours de retard" } },
    hide: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "cacher" } },
    shown: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "montré" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock de début" } },
    "produced total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock produit" } },
    "produced proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produit proposé" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produit confirmé" } },
    "consumed total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock consommé" } },
    "consumed proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consommé proposé" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consommé confirmé" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock de fin" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock de sécurité" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock" } },
    "total consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total consommé" } },
    "total produced": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total produit" } },
    "downstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "opérations en aval" } },
    "no downstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Aucune information en aval" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "demande" } },
    "There is no demand requiring this supply.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ancune demande ne requiert ce réapprovisionnement." } },
    due: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "date d'échéance" } },
    items: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "articles" } },
    onhand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "disponible" } },
    date: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "date" } },
    "no movements": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "pas de movements" } }
  } },
  { he: {
    "upstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "upstream operations" } },
    level: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שלב" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הפנייה" } },
    type: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סוג" } },
    operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "פעולה" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סטאטוס" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מוצר" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מיקום" } },
    "start date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תאריך התחלה" } },
    "end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תאריך סיום" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "hoeveelheid" } },
    "no upstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no upstream information" } },
    "supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מידע על האספקה" } },
    "no supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אין מידע על אספקה" } },
    resource: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "resource" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שם" } },
    "no resources": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no resources" } },
    problems: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "problemen" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "start" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "eind" } },
    "no problems": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no problems" } },
    "Operation Plans": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תוכנית פעולה" } },
    ID: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ID" } },
    Operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "פעולה" } },
    Quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "hoeveelheid" } },
    Status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סטאטוס" } },
    "Start Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תאריך התחלה" } },
    "End Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תאריך:" } },
    "manufacturing order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הזמנת ייצור" } },
    "work order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הזמנות מקדימות" } },
    "purchase order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הזמנת רכש" } },
    "distribution order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הזמנת הפצב" } },
    stock: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock" } },
    delivery: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "delivery" } },
    selected: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "selected" } },
    owner: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בעלים" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ספק" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מיקום המקור" } },
    destination: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "יעד" } },
    "ordering date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תאריך הזמנה" } },
    "shipping date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תאריך משלוח" } },
    "setup end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תאריך סיום התקנה" } },
    "receipt date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תאריך קבלה" } },
    proposed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מוצע" } },
    approved: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אושר" } },
    confirmed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אושר" } },
    completed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "completed" } },
    closed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סגור" } },
    "Exporting...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מייבא ..." } },
    Export: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ייצא" } },
    remark: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "remark" } },
    "No response from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No response from server" } },
    "No records with status proposed, approved or confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No records with status proposed, approved or confirmed" } },
    "Server error: ": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שגיאת שרת" } },
    "Export failed: Unexpected response format from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unexpected response format from server" } },
    "Export failed: Unknown error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unknown error" } },
    "Save or cancel your changes first": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "תחילה שמור או בטל את השינויים" } },
    "There are unsaved changes on this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "יש שינויים שאינם נשמרו." } },
    "Return to page": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Return to page" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "שמור" } },
    "Copy data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "העתק נתונים" } },
    "You are about to duplicate %s objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אובייקטים %s אתה עומד לשכפל" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בטל" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אשר" } },
    "Delete data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מחק נתונים" } },
    "You are about to delete %s objects AND ALL RELATED RECORDS!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אובייקטים ואת כל ההקלטות הקשורות % s אתה עומד למחוק!" } },
    "Export selected records?": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ייצוא רשומות שנבחרו" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סגור" } },
    "Export successful": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ייוצא בהצלחה" } },
    "Export Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ייצוא פורמט" } },
    "network status": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סטטוס רשת" } },
    "no network information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "אין מידע ברשת" } },
    superseded: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הוחלף" } },
    "days early": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "הקדמה בימים" } },
    "on time": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "בזמן" } },
    "days late": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "איחור בימים" } },
    hide: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "hide" } },
    shown: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shown" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מלאי התחלתי" } },
    "produced total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מיוצר" } },
    "produced proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced proposed" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "consumed total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "נצרך" } },
    "consumed proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed proposed" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מלאי סופי" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מלאי ביטחון" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "מלאי" } },
    "total consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סה\\" } },
    "total produced": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "סה\\" } },
    "downstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "downstream operations" } },
    "no downstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no downstream information" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "demand" } },
    "There is no demand requiring this supply.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "There is no demand requiring this supply." } },
    due: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "זמן התחלה" } },
    items: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "פריטים" } },
    onhand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "במלאי" } },
    date: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "datum" } },
    "no movements": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no movements" } }
  } },
  { hr: {
    "upstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "upstream operations" } },
    level: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "razina" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "reference" } },
    type: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tip" } },
    operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "operacija" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Status" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "artikal" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lokacija" } },
    "start date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "datum početka" } },
    "end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "krajnji datum" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "količina" } },
    "no upstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no upstream information" } },
    "supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "supply information" } },
    "no supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no supply information" } },
    resource: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "resurs" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ime" } },
    "no resources": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no resources" } },
    problems: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Problemi" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "start" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "end" } },
    "no problems": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no problems" } },
    "Operation Plans": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "operativni planovi" } },
    ID: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ID" } },
    Operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "operacija" } },
    Quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "količina" } },
    Status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Status" } },
    "Start Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "datum početka" } },
    "End Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Datum:" } },
    "manufacturing order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "radni nalog" } },
    "work order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "kratke narudžbe" } },
    "purchase order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "narudžbenica" } },
    "distribution order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nalog za distribuciju" } },
    stock: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock" } },
    delivery: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "delivery" } },
    selected: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "selected" } },
    owner: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Vlasnik" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Artikellieferant" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "porijeklo" } },
    destination: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "odredište" } },
    "ordering date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordering date" } },
    "shipping date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shipping date" } },
    "setup end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "setup end date" } },
    "receipt date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "receipt date" } },
    proposed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "predloženo" } },
    approved: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "odobreno" } },
    confirmed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "potvrđeno" } },
    completed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "completed" } },
    closed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "zatvoreno" } },
    "Exporting...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Uvoz..." } },
    Export: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Izvezi" } },
    remark: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "remark" } },
    "No response from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No response from server" } },
    "No records with status proposed, approved or confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No records with status proposed, approved or confirmed" } },
    "Server error: ": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Greška na serveru" } },
    "Export failed: Unexpected response format from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unexpected response format from server" } },
    "Export failed: Unknown error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unknown error" } },
    "Save or cancel your changes first": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Spremite ili odustanite od izmjena." } },
    "There are unsaved changes on this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Niste spremili promjene." } },
    "Return to page": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Return to page" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Spremi" } },
    "Copy data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Kopiranje podataka" } },
    "You are about to duplicate %s objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Spremate se duplicirati objekte %s" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Odustani" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Potvrdi" } },
    "Delete data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Brisanje podataka" } },
    "You are about to delete %s objects AND ALL RELATED RECORDS!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Obrisati ćete %s objekata i sve vezane zapise!" } },
    "Export selected records?": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export selected records?" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Zatvori" } },
    "Export successful": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Izvoz je uspješan" } },
    "Export Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Format izvoza" } },
    "network status": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "network status" } },
    "no network information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no network information" } },
    superseded: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "superseded" } },
    "days early": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Dana preuranjeno" } },
    "on time": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "na vrijeme" } },
    "days late": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "kasni dana" } },
    hide: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "hide" } },
    shown: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shown" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "početna zaliha" } },
    "produced total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "proizvedeno" } },
    "produced proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced proposed" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "consumed total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "potrošeno" } },
    "consumed proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed proposed" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "završetak zalihe" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sigurnosna zaliha" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Zaliha" } },
    "total consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total consumed" } },
    "total produced": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total produced" } },
    "downstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "downstream operations" } },
    "no downstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no downstream information" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "potražnja" } },
    "There is no demand requiring this supply.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "There is no demand requiring this supply." } },
    due: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "rok" } },
    items: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "artikli" } },
    onhand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dostupno" } },
    date: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Datum/vrijeme" } },
    "no movements": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no movements" } }
  } },
  { it: {
    "upstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "upstream operations" } },
    level: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "livello" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "riferimento" } },
    type: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tipo" } },
    operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "operazione" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stato" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "articolo" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sede" } },
    "start date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data di inizio" } },
    "end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data di fine" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "quantità" } },
    "no upstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no upstream information" } },
    "supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "supply information" } },
    "no supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no supply information" } },
    resource: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "risorsa" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nome" } },
    "no resources": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "senza risorse" } },
    problems: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "problemi" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inizio" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fine" } },
    "no problems": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "senza problemi" } },
    "Operation Plans": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Piano operativo" } },
    ID: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ID" } },
    Operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "operazione" } },
    Quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "quantità" } },
    Status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stato" } },
    "Start Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data di inizio" } },
    "End Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Data:" } },
    "manufacturing order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordine di produzione" } },
    "work order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "accorcia gli ordini" } },
    "purchase order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordine di acquisto" } },
    "distribution order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordine di distribuzione" } },
    stock: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock" } },
    delivery: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "delivery" } },
    selected: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "selected" } },
    owner: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dipendenza" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fornitore" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "origine" } },
    destination: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "destinazione" } },
    "ordering date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data ordinazione" } },
    "shipping date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data spedizione" } },
    "setup end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data fine setup" } },
    "receipt date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data ricevimento" } },
    proposed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "proposto/a" } },
    approved: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "approvato/a" } },
    confirmed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "confermato/a" } },
    completed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "completato" } },
    closed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "chiuso" } },
    "Exporting...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importazione..." } },
    Export: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Esporta" } },
    remark: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "remark" } },
    "No response from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No response from server" } },
    "No records with status proposed, approved or confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No records with status proposed, approved or confirmed" } },
    "Server error: ": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Errore del server" } },
    "Export failed: Unexpected response format from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unexpected response format from server" } },
    "Export failed: Unknown error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unknown error" } },
    "Save or cancel your changes first": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Salva o cancella modifiche" } },
    "There are unsaved changes on this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "In questa pagina ci sono modifiche non salvate." } },
    "Return to page": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ritorna alla pagina" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Salva" } },
    "Copy data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Copiare i dati" } },
    "You are about to duplicate %s objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Stai per duplicare %s oggetti" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancella" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Conferma" } },
    "Delete data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancellare i dati" } },
    "You are about to delete %s objects AND ALL RELATED RECORDS!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Stai cancellando %s oggetti E TUTTI GLI INSERIMENTI COLLEGATI!" } },
    "Export selected records?": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export selected records?" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Chiuso" } },
    "Export successful": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Esportare con successo" } },
    "Export Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Esporta il formato" } },
    "network status": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stato del scorte" } },
    "no network information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no network information" } },
    superseded: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sostituito" } },
    "days early": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "days early" } },
    "on time": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "on time" } },
    "days late": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "days late" } },
    hide: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nascondi" } },
    shown: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shown" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "livello iniziale di scorte" } },
    "produced total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prodotto" } },
    "produced proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced proposed" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "prodotto confermato" } },
    "consumed total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumato" } },
    "consumed proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed proposed" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumo confermato" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "livello di scorte finale" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock di sicurezza" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "scorte" } },
    "total consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "totale consumato" } },
    "total produced": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "totale prodotto" } },
    "downstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "downstream operations" } },
    "no downstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no downstream information" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordine" } },
    "There is no demand requiring this supply.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "There is no demand requiring this supply." } },
    due: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "scadenza" } },
    items: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "articoli" } },
    onhand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "giacenza disponibile" } },
    date: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data" } },
    "no movements": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "senza movimentazioni" } }
  } },
  { ja: {
    "upstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "upstream operations" } },
    level: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "レベル" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "参照" } },
    type: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "種類" } },
    operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "作業" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ステータス" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "商品" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "地域" } },
    "start date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "開始日" } },
    "end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "終了日" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "数量" } },
    "no upstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no upstream information" } },
    "supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "supply information" } },
    "no supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no supply information" } },
    resource: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "リソース" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "名前" } },
    "no resources": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no resources" } },
    problems: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "問題" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "開始" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "終了" } },
    "no problems": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "没问题" } },
    "Operation Plans": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "作業計画" } },
    ID: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ID" } },
    Operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "作業" } },
    Quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "数量" } },
    Status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ステータス" } },
    "Start Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "開始日" } },
    "End Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "日付:" } },
    "manufacturing order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "製造オーダー" } },
    "work order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "即納オーダー" } },
    "purchase order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "購入注文" } },
    "distribution order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "配信順序" } },
    stock: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock" } },
    delivery: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "delivery" } },
    selected: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "selected" } },
    owner: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "所有者" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "供給者" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "起源" } },
    destination: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "宛先" } },
    "ordering date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordering date" } },
    "shipping date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shipping date" } },
    "setup end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "setup end date" } },
    "receipt date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "receipt date" } },
    proposed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "提案済み" } },
    approved: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "承認済み" } },
    confirmed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "確認済み" } },
    completed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "完了" } },
    closed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "クローズ" } },
    "Exporting...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "インポート…" } },
    Export: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "エクスポート" } },
    remark: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "remark" } },
    "No response from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No response from server" } },
    "No records with status proposed, approved or confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No records with status proposed, approved or confirmed" } },
    "Server error: ": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "サーバーエラー" } },
    "Export failed: Unexpected response format from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unexpected response format from server" } },
    "Export failed: Unknown error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unknown error" } },
    "Save or cancel your changes first": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "変更を保存またはキャンセルしてください" } },
    "There are unsaved changes on this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ページに未保存の変更があります." } },
    "Return to page": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Return to page" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存" } },
    "Copy data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "データをコピー" } },
    "You are about to duplicate %s objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s オブジェクトが重複してしまいます" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "キャンセル" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "確認" } },
    "Delete data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "データを削除" } },
    "You are about to delete %s objects AND ALL RELATED RECORDS!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "%s のオブジェクトと関連データが削除されます！" } },
    "Export selected records?": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export selected records?" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "閉じる" } },
    "Export successful": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "エクスポート成功" } },
    "Export Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "フォーマットをエクスポート" } },
    "network status": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "network status" } },
    "no network information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no network information" } },
    superseded: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "superseded" } },
    "days early": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "days early" } },
    "on time": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "on time" } },
    "days late": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "days late" } },
    hide: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "隠す" } },
    shown: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shown" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "棚卸の開始" } },
    "produced total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "生産された" } },
    "produced proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced proposed" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "consumed total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "消費された" } },
    "consumed proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed proposed" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "棚卸の終了" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "安全在庫" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "在庫" } },
    "total consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total consumed" } },
    "total produced": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total produced" } },
    "downstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "downstream operations" } },
    "no downstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no downstream information" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "需要" } },
    "There is no demand requiring this supply.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "There is no demand requiring this supply." } },
    due: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "納期" } },
    items: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "商品" } },
    onhand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "利用可能" } },
    date: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "日時" } },
    "no movements": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no movements" } }
  } },
  { nl: {
    "upstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "upstream operaties" } },
    level: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "niveau" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "referentie" } },
    type: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "type" } },
    operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "operatie" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "status" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "product" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "locatie" } },
    "start date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "startdatum" } },
    "end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "einddatum" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "hoeveelheid" } },
    "no upstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geen upstream informatie" } },
    "supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "supplyinformatie" } },
    "no supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geen supplyinformatie" } },
    resource: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "resource" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "naam" } },
    "no resources": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geen resource" } },
    problems: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "problemen" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "start" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "eind" } },
    "no problems": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geen problemen" } },
    "Operation Plans": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ingeplande operaties" } },
    ID: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ID" } },
    Operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Operatie" } },
    Quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Quantity" } },
    Status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Status" } },
    "Start Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Startdatum" } },
    "End Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Einddatum" } },
    "manufacturing order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "productieorder" } },
    "work order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "werkorder" } },
    "purchase order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "aankooporder" } },
    "distribution order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "distributieorder" } },
    stock: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock" } },
    delivery: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "levering" } },
    selected: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geselecteerd" } },
    owner: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "eigenaar" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "leverancier" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "oorsprong" } },
    destination: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bestemming" } },
    "ordering date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "besteldatum" } },
    "shipping date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "verzenddatum" } },
    "setup end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "einddatum omstelling" } },
    "receipt date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ontvangstdatum" } },
    proposed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "voorgesteld" } },
    approved: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "goedgekeurd" } },
    confirmed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bevestigd" } },
    completed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "complete" } },
    closed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "afgesloten" } },
    "Exporting...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exporteren..." } },
    Export: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exporteer" } },
    remark: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "opmerking" } },
    "No response from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Geen antwoord van de server" } },
    "No records with status proposed, approved or confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Geen records met status voorgesteld, goedgekeurd of bevestigd" } },
    "Server error: ": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Serverfout: " } },
    "Export failed: Unexpected response format from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export fout: Onverwacht antwoordformaat van de server" } },
    "Export failed: Unknown error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export fout: Onbekende error" } },
    "Save or cancel your changes first": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bewaar of annuleer eerst de wijzigingen" } },
    "There are unsaved changes on this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Er zijn onbewaarde wijzigingen op deze pagina." } },
    "Return to page": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Terug naar pagina" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bewaar" } },
    "Copy data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Kopieer gegevens" } },
    "You are about to duplicate %s objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "U staat op het punt %s objecten te kopieren" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Annuleer" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Bevestig" } },
    "Delete data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Verwijder gegevens" } },
    "You are about to delete %s objects AND ALL RELATED RECORDS!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "You are about to delete %s objects AND ALL RELATED RECORDS!" } },
    "Export selected records?": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exporteer geselecteerde records?" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Sluit" } },
    "Export successful": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export geslaagd" } },
    "Export Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export foutmelding" } },
    "network status": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "netwerkstatus" } },
    "no network information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geen netwerkinformatie" } },
    superseded: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vervangen" } },
    "days early": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dagen te vroeg" } },
    "on time": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "op tijd" } },
    "days late": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dagen late" } },
    hide: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "verberg" } },
    shown: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "getoond" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "beginvoorraad" } },
    "produced total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geproduceerde hoeveelheid" } },
    "produced proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geproduceerd voorgesteld" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bevestigde productie" } },
    "consumed total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "verbruikte hoeveelheid" } },
    "consumed proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geconsumeerd voorgesteld" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "bevestigde consumptie" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "eindvoorraad" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "safety stock" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "voorraad" } },
    "total consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "totale consumptie" } },
    "total produced": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "totale productie" } },
    "downstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "downstream operaties" } },
    "no downstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geen downstream informatie" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "verkooporder" } },
    "There is no demand requiring this supply.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Er is geen vraag naar deze supply." } },
    due: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "leverdatum" } },
    items: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "producten" } },
    onhand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "voorraad" } },
    date: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "datum" } },
    "no movements": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "geen verplaatsingen" } }
  } },
  { "pt-br": {
    "upstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "upstream operations" } },
    level: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nível" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "referência" } },
    type: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tipo" } },
    operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "operação" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "estado" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "artigo" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "localização" } },
    "start date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data de início" } },
    "end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data de fim" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "quantidade" } },
    "no upstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no upstream information" } },
    "supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "supply information" } },
    "no supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no supply information" } },
    resource: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "recurso" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nome" } },
    "no resources": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sem recursos" } },
    problems: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "problemas" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "início" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fim" } },
    "no problems": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sem problemas" } },
    "Operation Plans": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Plano de operação" } },
    ID: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ID" } },
    Operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "operação" } },
    Quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "quantidade" } },
    Status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "estado" } },
    "Start Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data de início" } },
    "End Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Data:" } },
    "manufacturing order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordem de produção" } },
    "work order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordens insuficientes" } },
    "purchase order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordem de compra" } },
    "distribution order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordem de distribuição" } },
    stock: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock" } },
    delivery: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "delivery" } },
    selected: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "selected" } },
    owner: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dono" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fornecedor" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "lote" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "origem" } },
    destination: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "destino" } },
    "ordering date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data de encomenda" } },
    "shipping date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data de envio" } },
    "setup end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data de fim de setup" } },
    "receipt date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data de recebimento" } },
    proposed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "proposta" } },
    approved: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "aprovado" } },
    confirmed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "confirmado" } },
    completed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "concluído" } },
    closed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fechada" } },
    "Exporting...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importando..." } },
    Export: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exportar" } },
    remark: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "remark" } },
    "No response from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No response from server" } },
    "No records with status proposed, approved or confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No records with status proposed, approved or confirmed" } },
    "Server error: ": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erro no servidor" } },
    "Export failed: Unexpected response format from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unexpected response format from server" } },
    "Export failed: Unknown error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unknown error" } },
    "Save or cancel your changes first": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Guarde ou cancele as alterações primeiro" } },
    "There are unsaved changes on this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Existem alterações por gravar nesta página." } },
    "Return to page": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Return to page" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Guardar" } },
    "Copy data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Copiar dados" } },
    "You are about to duplicate %s objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Está prestes a duplicar %s objectos" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancelar" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Confirmar" } },
    "Delete data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apagar dados" } },
    "You are about to delete %s objects AND ALL RELATED RECORDS!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Está prestes a apagar %s objects E TODOS OS REGISTOS RELACIONADOS!" } },
    "Export selected records?": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export selected records?" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Fechar" } },
    "Export successful": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exportação bem sucedida" } },
    "Export Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Formato de exportação" } },
    "network status": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "network status" } },
    "no network information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no network information" } },
    superseded: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "suplantado" } },
    "days early": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dias de adianto" } },
    "on time": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "a tempo" } },
    "days late": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dias de atraso" } },
    hide: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ocultar" } },
    shown: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shown" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventário inicial" } },
    "produced total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produzido" } },
    "produced proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced proposed" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "consumed total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumido" } },
    "consumed proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed proposed" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventário final" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "estoque de segurança" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventário" } },
    "total consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total consumido" } },
    "total produced": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total produzido" } },
    "downstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "downstream operations" } },
    "no downstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no downstream information" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordem de venda" } },
    "There is no demand requiring this supply.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "There is no demand requiring this supply." } },
    due: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vencimento" } },
    items: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "artigos" } },
    onhand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "em mãos" } },
    date: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data" } },
    "no movements": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sem movimentos" } }
  } },
  { pt: {
    "upstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "upstream operations" } },
    level: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nível" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "referência" } },
    type: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "tipo" } },
    operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "operação" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "estado" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "artigo" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "localização" } },
    "start date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data de início" } },
    "end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data de fim" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "quantidade" } },
    "no upstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no upstream information" } },
    "supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "supply information" } },
    "no supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no supply information" } },
    resource: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "recurso" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "nome" } },
    "no resources": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sem recursos" } },
    problems: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "problemas" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "início" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fim" } },
    "no problems": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sem problemas" } },
    "Operation Plans": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Plano de operação" } },
    ID: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ID" } },
    Operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "operação" } },
    Quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "quantidade" } },
    Status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "estado" } },
    "Start Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data de início" } },
    "End Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Data:" } },
    "manufacturing order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordem de produção" } },
    "work order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordens insuficientes" } },
    "purchase order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordem de compra" } },
    "distribution order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordem de distribuição" } },
    stock: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock" } },
    delivery: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "delivery" } },
    selected: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "selected" } },
    owner: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dono" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fornecedor" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "origem" } },
    destination: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "destino" } },
    "ordering date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordering date" } },
    "shipping date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shipping date" } },
    "setup end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data de fim de setup" } },
    "receipt date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "receipt date" } },
    proposed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "proposta" } },
    approved: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "aprovado" } },
    confirmed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "confirmado" } },
    completed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "completed" } },
    closed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "fechada" } },
    "Exporting...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Importando..." } },
    Export: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exportar" } },
    remark: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "remark" } },
    "No response from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No response from server" } },
    "No records with status proposed, approved or confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No records with status proposed, approved or confirmed" } },
    "Server error: ": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Erro do servidor" } },
    "Export failed: Unexpected response format from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unexpected response format from server" } },
    "Export failed: Unknown error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unknown error" } },
    "Save or cancel your changes first": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Guarde ou cancele as alterações primeiro" } },
    "There are unsaved changes on this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Existem alterações por gravar nesta página." } },
    "Return to page": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Return to page" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Guardar" } },
    "Copy data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Copiar dados" } },
    "You are about to duplicate %s objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Está prestes a duplicar %s objectos" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Cancelar" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Confirmar" } },
    "Delete data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Apagar dados" } },
    "You are about to delete %s objects AND ALL RELATED RECORDS!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Está prestes a apagar %s objects E TODOS OS REGISTOS RELACIONADOS!" } },
    "Export selected records?": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export selected records?" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Fechar" } },
    "Export successful": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Exportação bem sucedida" } },
    "Export Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Formato de exportação" } },
    "network status": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "network status" } },
    "no network information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no network information" } },
    superseded: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "suplantado" } },
    "days early": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dias de adianto" } },
    "on time": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "a tempo" } },
    "days late": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "dias de atraso" } },
    hide: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "hide" } },
    shown: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shown" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventário inicial" } },
    "produced total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produzido" } },
    "produced proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced proposed" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "consumed total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumido" } },
    "consumed proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed proposed" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventário final" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock de segurança" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "inventário" } },
    "total consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total consumed" } },
    "total produced": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total produced" } },
    "downstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "downstream operations" } },
    "no downstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no downstream information" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "procura" } },
    "There is no demand requiring this supply.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "There is no demand requiring this supply." } },
    due: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "vencimento" } },
    items: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "artigos" } },
    onhand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "em mãos" } },
    date: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "data" } },
    "no movements": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "sem movimentos" } }
  } },
  { ru: {
    "upstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "upstream operations" } },
    level: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "уровень" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ссылка" } },
    type: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "тип" } },
    operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "операция" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "состояние" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "товарная позиция" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "местоположение" } },
    "start date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата начала" } },
    "end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата окончания" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "количество" } },
    "no upstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no upstream information" } },
    "supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Информация о поставке" } },
    "no supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "нет информации о поставке" } },
    resource: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ресурс" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "наименование" } },
    "no resources": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "нет ресурсов" } },
    problems: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "проблемы" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "начало" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "окончание" } },
    "no problems": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "проблем не обнаружено" } },
    "Operation Plans": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "План операций" } },
    ID: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ID" } },
    Operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "операция" } },
    Quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "количество" } },
    Status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "состояние" } },
    "Start Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата начала" } },
    "End Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Дата:" } },
    "manufacturing order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "заказ в производство" } },
    "work order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "короткие заказы" } },
    "purchase order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "заказ на закупку" } },
    "distribution order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "заказ распределения" } },
    stock: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock" } },
    delivery: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "delivery" } },
    selected: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "selected" } },
    owner: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "владелец" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "поставщик" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "партия" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "передать из" } },
    destination: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "получатель" } },
    "ordering date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата заказа" } },
    "shipping date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Дата отгрузки" } },
    "setup end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата завершения наладки" } },
    "receipt date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "срок" } },
    proposed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "сформирован" } },
    approved: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "утвержден" } },
    confirmed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "исполняется" } },
    completed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "выполнено" } },
    closed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "закрыт" } },
    "Exporting...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "импорт ..." } },
    Export: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Экспорт" } },
    remark: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "remark" } },
    "No response from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No response from server" } },
    "No records with status proposed, approved or confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No records with status proposed, approved or confirmed" } },
    "Server error: ": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ошибка сервера" } },
    "Export failed: Unexpected response format from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unexpected response format from server" } },
    "Export failed: Unknown error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unknown error" } },
    "Save or cancel your changes first": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Сохранить или отменить изменения" } },
    "There are unsaved changes on this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "На этой странице есть несохраненные изменения." } },
    "Return to page": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Return to page" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Сохранить" } },
    "Copy data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Копировать данные" } },
    "You are about to duplicate %s objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Вы собираетесь дублировать объекты %s" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Отмена" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Выполнить" } },
    "Delete data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Удаление данных" } },
    "You are about to delete %s objects AND ALL RELATED RECORDS!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Вы собираетесь удалить объекты %s и ВСЕ СВЯЗАННЫЕ ЗАПИСИ!" } },
    "Export selected records?": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export selected records?" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Закрыть" } },
    "Export successful": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Экспорт выполнен" } },
    "Export Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Формат экспорта" } },
    "network status": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Состояние сети" } },
    "no network information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "нет информации о сети" } },
    superseded: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "заменено" } },
    "days early": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Дней раньше" } },
    "on time": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Вовремя" } },
    "days late": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Дней позже" } },
    hide: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "скрывать" } },
    shown: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shown" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "начальный запас" } },
    "produced total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "пополнение" } },
    "produced proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced proposed" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "consumed total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "потребление" } },
    "consumed proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed proposed" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "конечный запас" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "страховой запас" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "запасы" } },
    "total consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "всего потреблено" } },
    "total produced": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "всего выпущено" } },
    "downstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "downstream operations" } },
    "no downstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no downstream information" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "спрос" } },
    "There is no demand requiring this supply.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "There is no demand requiring this supply." } },
    due: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "срок" } },
    items: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "товарные позиции" } },
    onhand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "наличие" } },
    date: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата" } },
    "no movements": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "нет движения" } }
  } },
  { uk: {
    "upstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "upstream operations" } },
    level: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "рівень" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "рефер." } },
    type: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "тип" } },
    operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "операція" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "статус" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "товар" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "місце розташування" } },
    "start date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата початку" } },
    "end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Дата закінчення" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "кількість" } },
    "no upstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no upstream information" } },
    "supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "supply information" } },
    "no supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no supply information" } },
    resource: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ресурс" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "назва" } },
    "no resources": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no resources" } },
    problems: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "проблеми" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "start" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "end" } },
    "no problems": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no problems" } },
    "Operation Plans": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "плану операцій" } },
    ID: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ID" } },
    Operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "операція" } },
    Quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "кількість" } },
    Status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "статус" } },
    "Start Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата початку" } },
    "End Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Дата:" } },
    "manufacturing order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "замовлення в виробництво" } },
    "work order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "замовлення з дефіцитом" } },
    "purchase order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "замовлення на придбання" } },
    "distribution order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "замовлення розподілу" } },
    stock: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock" } },
    delivery: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "delivery" } },
    selected: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "selected" } },
    owner: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "власник" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "постачальник" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "партія" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "походження" } },
    destination: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "одержувач" } },
    "ordering date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата замовлення" } },
    "shipping date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата відправлення" } },
    "setup end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата завершення налаштування" } },
    "receipt date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата отримання" } },
    proposed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "запропоновано" } },
    approved: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "затверджено" } },
    confirmed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "підтверджено" } },
    completed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "виконано" } },
    closed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "зачинено" } },
    "Exporting...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Імпорт ..." } },
    Export: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Експорт" } },
    remark: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "remark" } },
    "No response from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No response from server" } },
    "No records with status proposed, approved or confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No records with status proposed, approved or confirmed" } },
    "Server error: ": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Помилка сервера" } },
    "Export failed: Unexpected response format from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unexpected response format from server" } },
    "Export failed: Unknown error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unknown error" } },
    "Save or cancel your changes first": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Спершу збережіть або скасуйте зміни" } },
    "There are unsaved changes on this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "На цій сторінці є збережені зміни." } },
    "Return to page": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Return to page" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Збережіть" } },
    "Copy data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Копіювати дані" } },
    "You are about to duplicate %s objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ви збираєтесь дублювати об’єкти %s" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Скасувати" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Підтвердіть" } },
    "Delete data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Видалити дані" } },
    "You are about to delete %s objects AND ALL RELATED RECORDS!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Ви збираєтесь видалити %s об’єкти та ВСІ ЗВ'ЯЗАНІ ЗАПИСИ!" } },
    "Export selected records?": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export selected records?" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Закрити" } },
    "Export successful": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Експорт вдалий" } },
    "Export Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Формат експорту" } },
    "network status": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "network status" } },
    "no network information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no network information" } },
    superseded: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "витіснили" } },
    "days early": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дні раніше" } },
    "on time": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "вчасно" } },
    "days late": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дні пізні" } },
    hide: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "приховати" } },
    shown: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shown" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "початковий запас" } },
    "produced total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "виробляється" } },
    "produced proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced proposed" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "consumed total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "споживається" } },
    "consumed proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed proposed" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "кінцевий запас" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "страховий запас" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "запаси" } },
    "total consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "всього спожитого" } },
    "total produced": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "загальна кількість вироблених" } },
    "downstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "downstream operations" } },
    "no downstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no downstream information" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "попит" } },
    "There is no demand requiring this supply.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "There is no demand requiring this supply." } },
    due: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "термін" } },
    items: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "товари" } },
    onhand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "під рукою" } },
    date: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "дата" } },
    "no movements": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no movements" } }
  } },
  { "zh-hans": {
    "upstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "upstream operations" } },
    level: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "级别" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "参考" } },
    type: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "类型" } },
    operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "操作" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "状态" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "对象" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "地点" } },
    "start date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "开始日期" } },
    "end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "结束日期" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "数量" } },
    "no upstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no upstream information" } },
    "supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "supply information" } },
    "no supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no supply information" } },
    resource: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "资源" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "名称" } },
    "no resources": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "没有资源" } },
    problems: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "问题" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "开始" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "结束" } },
    "no problems": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "没有任何问题" } },
    "Operation Plans": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "操作计划" } },
    ID: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ID" } },
    Operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "操作" } },
    Quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "数量" } },
    Status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "状态" } },
    "Start Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "开始日期" } },
    "End Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "日期：" } },
    "manufacturing order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "生产单" } },
    "work order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "短缺订单" } },
    "purchase order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "采购订单" } },
    "distribution order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "配送订单" } },
    stock: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock" } },
    delivery: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "delivery" } },
    selected: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "selected" } },
    owner: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "拥有者" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "供应商" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "转出地点" } },
    destination: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "转入地点" } },
    "ordering date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordering date" } },
    "shipping date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shipping date" } },
    "setup end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "setup end date" } },
    "receipt date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "receipt date" } },
    proposed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "提议" } },
    approved: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "经核准的" } },
    confirmed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已确定" } },
    completed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "completed" } },
    closed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已结束" } },
    "Exporting...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "导入中…" } },
    Export: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "导出" } },
    remark: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "remark" } },
    "No response from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No response from server" } },
    "No records with status proposed, approved or confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No records with status proposed, approved or confirmed" } },
    "Server error: ": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "服务器错误" } },
    "Export failed: Unexpected response format from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unexpected response format from server" } },
    "Export failed: Unknown error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unknown error" } },
    "Save or cancel your changes first": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "先保存或取消你的变动" } },
    "There are unsaved changes on this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "此页面有未保存的变动。" } },
    "Return to page": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "返回页面" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存" } },
    "Copy data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "复制数据" } },
    "You are about to duplicate %s objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "你将会复制 %s 对象" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "取消" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "确定" } },
    "Delete data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "删除数据" } },
    "You are about to delete %s objects AND ALL RELATED RECORDS!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "你将会删除 %s 对象和所有相关的数据记录！" } },
    "Export selected records?": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "是否导出已选记录？" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "关闭" } },
    "Export successful": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "导出成功" } },
    "Export Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "导出格式" } },
    "network status": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "network status" } },
    "no network information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no network information" } },
    superseded: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "superseded" } },
    "days early": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "提早的天数" } },
    "on time": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "准时" } },
    "days late": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "延迟的天数" } },
    hide: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "hide" } },
    shown: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shown" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "期初库存" } },
    "produced total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "生产" } },
    "produced proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced proposed" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "consumed total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "消耗" } },
    "consumed proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed proposed" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "期末库存" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "安全库存" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "库存" } },
    "total consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total consumed" } },
    "total produced": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total produced" } },
    "downstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "downstream operations" } },
    "no downstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no downstream information" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "需求" } },
    "There is no demand requiring this supply.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "There is no demand requiring this supply." } },
    due: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "交期" } },
    items: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "产品" } },
    onhand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "现有库存量" } },
    date: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "日期" } },
    "no movements": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "没有移动" } }
  } },
  { "zh-hant": {
    "upstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "upstream operations" } },
    level: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "級別" } },
    reference: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "參考" } },
    type: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "類型" } },
    operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "操作" } },
    status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "狀況" } },
    item: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "對象" } },
    location: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "地點" } },
    "start date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "開始日期" } },
    "end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "結束日期" } },
    quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "數量" } },
    "no upstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no upstream information" } },
    "supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "supply information" } },
    "no supply information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no supply information" } },
    resource: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "資源" } },
    name: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "名稱" } },
    "no resources": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "沒有資源" } },
    problems: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "問題" } },
    start: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "開始" } },
    end: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "結束" } },
    "no problems": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "沒有任何問題" } },
    "Operation Plans": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "工序計劃" } },
    ID: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ID" } },
    Operation: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "操作" } },
    Quantity: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "數量" } },
    Status: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "狀況" } },
    "Start Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "開始日期" } },
    "End Date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "日期" } },
    "manufacturing order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "生產單" } },
    "work order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "短缺訂單" } },
    "purchase order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "採購訂單" } },
    "distribution order": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "配送訂單" } },
    stock: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "stock" } },
    delivery: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "delivery" } },
    selected: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "selected" } },
    owner: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "擁有者" } },
    supplier: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "供應商" } },
    batch: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "batch" } },
    origin: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "來源" } },
    destination: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "目標" } },
    "ordering date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "ordering date" } },
    "shipping date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shipping date" } },
    "setup end date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "setup end date" } },
    "receipt date": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "receipt date" } },
    proposed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "提議" } },
    approved: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "經核准的" } },
    confirmed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已確定" } },
    completed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "completed" } },
    closed: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已結束" } },
    "Exporting...": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "導入中..." } },
    Export: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "輸出" } },
    remark: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "remark" } },
    "No response from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No response from server" } },
    "No records with status proposed, approved or confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "No records with status proposed, approved or confirmed" } },
    "Server error: ": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "伺服器錯誤" } },
    "Export failed: Unexpected response format from server": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unexpected response format from server" } },
    "Export failed: Unknown error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export failed: Unknown error" } },
    "Save or cancel your changes first": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "先保存或取消你的變動" } },
    "There are unsaved changes on this page.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "此頁面有未保存的變動。" } },
    "Return to page": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Return to page" } },
    Save: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "保存" } },
    "Copy data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "複製數據" } },
    "You are about to duplicate %s objects": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "你將會複製% s對象" } },
    Cancel: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "取消" } },
    Confirm: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "確定" } },
    "Delete data": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "刪除資料" } },
    "You are about to delete %s objects AND ALL RELATED RECORDS!": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "你將會刪除 %s 對象和所有相關的數據記錄！" } },
    "Export selected records?": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "Export selected records?" } },
    Close: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "關閉" } },
    "Export successful": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "輸出成功" } },
    "Export Error": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "匯出格式" } },
    "network status": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "network status" } },
    "no network information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no network information" } },
    superseded: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "superseded" } },
    "days early": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "提早的天数" } },
    "on time": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "準時" } },
    "days late": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "延遲的天數" } },
    hide: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "hide" } },
    shown: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "shown" } },
    "start inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "初始庫存" } },
    "produced total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已生產" } },
    "produced proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced proposed" } },
    "produced confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "produced confirmed" } },
    "consumed total": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "已消耗" } },
    "consumed proposed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed proposed" } },
    "consumed confirmed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "consumed confirmed" } },
    "end inventory": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "最終庫存" } },
    "safety stock": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "安全庫存" } },
    inventory: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "庫存" } },
    "total consumed": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total consumed" } },
    "total produced": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "total produced" } },
    "downstream operations": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "downstream operations" } },
    "no downstream information": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "no downstream information" } },
    demand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "需求" } },
    "There is no demand requiring this supply.": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "There is no demand requiring this supply." } },
    due: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "交期" } },
    items: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "產品" } },
    onhand: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "現有庫存量" } },
    date: { t: 0, b: { t: 2, i: [{ t: 3 }], s: "日期" } },
    "no movements": { t: 0, b: { t: 2, i: [{ t: 3 }], s: "沒有移動" } }
  } }
);
function nE(e) {
  return Cv({
    globalInjection: !0,
    locale: document.documentElement.lang,
    fallbackLocale: "en",
    messages: e,
    missingWarn: !1,
    fallbackWarn: !1
  });
}
const rE = nE(eE), oE = { show: 500, hide: 100 };
function qf(e) {
  return typeof e == "string" ? { title: e } : { ...e || {} };
}
function zf(e, n) {
  return n.title ?? e.getAttribute("data-bs-title") ?? e.getAttribute("title") ?? "";
}
function Uf(e, n) {
  if (e.hasAttribute("data-bs-delay"))
    try {
      return JSON.parse(e.getAttribute("data-bs-delay"));
    } catch {
    }
  return n.delay !== void 0 ? n.delay : { ...oE };
}
function jf(e, n) {
  const i = qf(n);
  return JSON.stringify([
    zf(e, i),
    i.placement ?? e.getAttribute("data-bs-placement") ?? "top",
    i.trigger ?? "hover",
    Uf(e, i),
    i.html ?? e.getAttribute("data-bs-html") ?? "false"
  ]);
}
function aE(e, n) {
  const i = qf(n), s = zf(e, i);
  s && e.setAttribute("data-bs-title", s);
  const d = e.getAttribute("data-bs-html");
  return window.bootstrap.Tooltip.getOrCreateInstance(e, {
    container: "body",
    trigger: i.trigger ?? "hover",
    placement: i.placement ?? e.getAttribute("data-bs-placement") ?? "top",
    delay: Uf(e, i),
    html: i.html ?? d === "true"
  });
}
function iE(e) {
  return e == null || e === !1 ? !1 : typeof e == "string" ? e !== "" : e.title !== null && e.title !== void 0 && e.title !== "";
}
function sE(e) {
  return Bf(e).some(
    (n) => n.classList.contains("show") || n.getAttribute("aria-expanded") === "true"
  );
}
function vp(e, n) {
  var s;
  const i = window.bootstrap.Tooltip.getInstance(e);
  if (i && i.dispose(), e.removeAttribute("data-bs-original-title"), !iE(n)) {
    e._vTooltipSig = null;
    return;
  }
  aE(e, n), sE(e) && ((s = window.bootstrap.Tooltip.getInstance(e)) == null || s.disable()), e._vTooltipSig = jf(e, n);
}
function Bf(e) {
  var n;
  return (n = e.matches) != null && n.call(e, '[data-bs-toggle="dropdown"]') ? [e] : [...e.querySelectorAll('[data-bs-toggle="dropdown"]')];
}
function wp(e) {
  const n = Bf(e);
  if (!n.length)
    return null;
  const i = () => {
    const d = window.bootstrap.Tooltip.getInstance(e);
    d && (d.hide(), d.disable());
  }, s = () => {
    var d;
    (d = window.bootstrap.Tooltip.getInstance(e)) == null || d.enable();
  };
  return n.forEach((d) => {
    d.addEventListener("show.bs.dropdown", i), d.addEventListener("hide.bs.dropdown", s);
  }), () => {
    n.forEach((d) => {
      d.removeEventListener("show.bs.dropdown", i), d.removeEventListener("hide.bs.dropdown", s);
    });
  };
}
function cl(e) {
  typeof e._vTooltipDropdownCleanup == "function" && (e._vTooltipDropdownCleanup(), e._vTooltipDropdownCleanup = null);
}
const lE = {
  mounted(e, n) {
    window.bootstrap && (vp(e, n.value), cl(e), e._vTooltipDropdownCleanup = wp(e));
  },
  updated(e, n) {
    window.bootstrap && (jf(e, n.value) !== e._vTooltipSig && vp(e, n.value), cl(e), e._vTooltipDropdownCleanup = wp(e));
  },
  unmounted(e) {
    if (cl(e), !window.bootstrap) return;
    const n = window.bootstrap.Tooltip.getInstance(e);
    n && n.dispose(), e._vTooltipSig = null;
  }
}, Hf = "operationplan:mount-request", Vf = "operationplan:mounted", Wf = "operationplan:unmount-request", Yf = "operationplan:unmounted", zo = Xg({
  dirty: {}
});
function ua(e) {
  return String(e).padStart(2, "0");
}
function uE(e) {
  const n = e instanceof Date ? e : new Date(e);
  return `${n.getFullYear()}-${ua(n.getMonth() + 1)}-${ua(n.getDate())} ${ua(n.getHours())}:${ua(n.getMinutes())}:${ua(n.getSeconds())}`;
}
function cE(e, n, i, s = {}) {
  if (!e || !n) return;
  const d = i instanceof Date ? uE(i) : i, h = zo.dirty[e] || { id: e };
  s.hasOperationplanReference && (h.operationplan__reference = e), h[n] = d, zo.dirty[e] = h;
}
function kp() {
  zo.dirty = {};
}
function dE() {
  return Object.values(zo.dirty);
}
function pE() {
  return Object.keys(zo.dirty).length > 0;
}
const fE = 864e5;
function Gi() {
  return typeof window < "u" ? window.moment : void 0;
}
function Bo(e) {
  const n = Gi();
  if (!n) return null;
  const i = n(e);
  return typeof i.locale == "function" ? i.locale("en") : i;
}
function qi(e) {
  return String(e).padStart(2, "0");
}
function xp(e) {
  const n = Gi();
  return n ? n(e).format("YYYY-MM-DD HH:MM:SS") : `${e.getFullYear()}-${qi(e.getMonth() + 1)}-${qi(e.getDate())} 00:00:00`;
}
function Io(e) {
  const n = new Date(e);
  return n.setHours(0, 0, 0, 0), n;
}
function zr(e, n) {
  return e.getFullYear() === n.getFullYear() && e.getMonth() === n.getMonth() && e.getDate() === n.getDate();
}
function dl(e) {
  return `${e.getFullYear()}-${qi(e.getMonth() + 1)}-${qi(e.getDate())}`;
}
const hE = {
  calendarmonth: { months: 1 },
  calendarweek: { days: 7 },
  calendarday: { days: 1 }
};
function mE(e, n, i) {
  const s = hE[e] || { days: 1 }, d = new Date(n), h = d.getFullYear() + i * (s.years || 0), m = d.getMonth() + i * (s.months || 0), y = d.getDate() + i * (s.days || 0);
  if (d.setFullYear(h, m, y), e === "calendarmonth") {
    const v = new Date(h, m + 1, 1);
    if (v.getTime() <= d.getTime())
      return new Date(v - fE);
  }
  return d;
}
function gE(e) {
  const n = e.getFullYear(), i = e.getMonth(), s = new Date(n, i, 1), d = 1 - s.getDay(), h = d > 0 ? 7 - d : -d, m = new Date(s);
  h > 0 && m.setDate(-h + 1);
  const y = new Date(m);
  return y.setDate(y.getDate() + 42), { start: m, end: y };
}
function bE(e) {
  const n = e.getFullYear(), i = e.getMonth(), s = e.getDate(), d = e.getDay(), h = new Date(n, i, s - d), m = new Date(n, i, s - d + 7);
  return { start: h, end: m };
}
function yE(e) {
  const n = e.getFullYear(), i = e.getMonth(), s = e.getDate();
  return {
    start: new Date(n, i, s),
    end: new Date(n, i, s + 1)
  };
}
function _E(e, n) {
  return e === "calendarmonth" ? gE(n) : e === "calendarweek" ? bE(n) : yE(n);
}
function pl(e, n) {
  const i = new Array(n), s = new Date(e);
  s.setHours(12);
  let d = 0;
  for (; d < n; )
    i[d++] = new Date(s), s.setDate(s.getDate() + 1);
  return i;
}
function Gf(e) {
  const n = new Date(e.getFullYear(), 0, 1).getDay(), i = new Date(
    e.getFullYear(),
    0,
    (n <= 4 ? 5 : 12) - n
  ), d = new Date(
    e.getFullYear(),
    e.getMonth(),
    e.getDate() + (4 - e.getDay())
  ) - i;
  return 1 + Math.round(d / 6048e5);
}
function vE(e) {
  const n = e.start, i = n.getDate(), s = (n.getMonth() + (i !== 1 ? 1 : 0)) % 12, d = n.getFullYear() + (i !== 1 && s === 0 ? 1 : 0), h = new Date(d, s, 1), m = Bo(h);
  return m ? m.format("MMMM YYYY") : h.toDateString();
}
function wE(e) {
  const n = Bo(e.start);
  return `${n ? n.format("MMMM YYYY") : e.start.toDateString()}, Week ${Gf(e.start)}`;
}
function kE(e) {
  const n = Bo(e.start);
  return n ? n.format("MMMM DD, YYYY") : e.start.toDateString();
}
function xE(e, n) {
  return e === "calendarmonth" ? vE(n) : e === "calendarweek" ? wE(n) : kE(n);
}
function EE(e) {
  const n = Bo(e);
  return n ? n.format("ddd") : e.toDateString().slice(0, 3);
}
function SE(e) {
  const n = Bo(e);
  return n ? n.format("D") : String(e.getDate());
}
function CE(e) {
  const n = Bo(e);
  return n ? n.format("ddd D") : e.toDateString();
}
function Kf(e) {
  if (!e) return "";
  const n = Gi();
  return n ? n(e).format(window.dateformat || "YYYY-MM-DD") : new Date(e).toLocaleDateString();
}
function OE(e) {
  if (!e) return "";
  const n = Gi();
  if (!n) return new Date(e).toLocaleString();
  const i = n(e);
  return i.year() > 1971 ? i.format(window.datetimeformat || "YYYY-MM-DD HH:mm:ss") : "";
}
function Nl(e, n = 6) {
  if (e == null || e === "") return "";
  const i = typeof window < "u" ? window.grid : void 0;
  if (i && typeof i.formatNumber == "function")
    return i.formatNumber(e, n);
  const s = Number(e);
  return Number.isNaN(s) ? String(e) : String(s);
}
function DE(e) {
  if (e.color === void 0 || e.color === "") return [void 0, ""];
  const n = parseInt(e.color);
  if (e.inventory_item || e.leadtime) {
    if (!Number.isNaN(n))
      return n >= 100 && n < 999999 ? ["rgba(0,128,0,0.5)", Math.round(e.computed_color) + "%"] : n === 0 ? ["rgba(255,0,0,0.5)", Math.round(e.computed_color) + "%"] : n === 999999 ? [void 0, ""] : [
        "rgba(255," + Math.round(n / 100 * 255) + ",0,0.5)",
        Math.round(e.computed_color) + "%"
      ];
  } else {
    let i = Math.round(parseInt(e.delay) / 8640) / 10;
    if (Number.isNaN(i) && (i = Math.round(parseInt(e.operationplan__delay) / 8640) / 10), parseInt(e.criticality) === 999 || parseInt(e.operationplan__criticality) === 999)
      return [void 0, ""];
    if (i < 0)
      return ["rgba(0,128,0,0.5)", -i + " " + xi("days early")];
    if (i === 0)
      return ["rgba(0,128,0,0.5)", xi("on time")];
    if (i > 0)
      return n > 100 || n < 0 ? ["rgba(255,0,0,0.5)", i + " " + xi("days late")] : [
        "rgba(255," + Math.round(n / 100 * 255) + ",0,0.5)",
        i + " " + xi("days late")
      ];
  }
  return [void 0, ""];
}
function xi(e) {
  try {
    if (typeof window < "u" && typeof window.gettext == "function")
      return window.gettext(e);
  } catch {
  }
  return e;
}
function go(e) {
  return e.startdate || e.operationplan__startdate || null;
}
function zi(e) {
  return e.enddate || e.operationplan__enddate || null;
}
function ME(e, n) {
  const i = go(e);
  if (!i) return !1;
  const s = new Date(i);
  return n instanceof Date ? zr(s, n) : zr(s, n.date);
}
function RE(e, n) {
  let i = zi(e);
  if (!i) return !1;
  i = new Date(i);
  const s = go(e);
  return s && i > new Date(s) && (i = new Date(i - 1)), n instanceof Date ? zr(i, n) : zr(i, n.date);
}
function TE(e, n, i, s = null) {
  const d = n instanceof Date ? n : n.date, h = go(e), m = zi(e), y = () => {
    if (!m) return null;
    const v = new Date(m);
    return h && v > new Date(h) ? new Date(v - 1) : v;
  };
  switch (i) {
    case "start":
      return h ? zr(new Date(h), d) : !1;
    case "end": {
      const v = y();
      return v ? zr(v, d) : !1;
    }
    case "start_end": {
      const v = y();
      return (h ? zr(new Date(h), d) : !1) || (v ? zr(v, d) : !1);
    }
    case "duration": {
      const v = s && s.start ? new Date(s.start) : null, S = h ? new Date(h) : v ? new Date(v) : null;
      if (!S) return !1;
      const C = v && S < v ? new Date(v) : S, F = m ? new Date(m) : new Date(S);
      let k = F;
      F > S && (k = new Date(F.getTime() - 1));
      const j = Io(C), H = Io(k), T = Io(new Date(d));
      return T.getTime() >= j.getTime() && T.getTime() <= H.getTime();
    }
    default:
      return !0;
  }
}
function LE(e, n) {
  const i = go(e) ? new Date(go(e)) : null, s = zi(e) ? new Date(zi(e)) : null, d = n.start, h = n.end;
  return !((s || i) <= d || (i || s) >= h);
}
function NE(e, n) {
  const i = go(e), s = go(n);
  return (i ? new Date(i).getTime() : 0) - (s ? new Date(s).getTime() : 0);
}
const AE = ["value"], PE = ["value"], $E = ["value"], IE = ["value"], FE = { key: 1 }, Gn = {
  __name: "CardField",
  props: {
    opplan: { type: Object, required: !0 },
    field: { type: String, required: !0 },
    kind: { type: String, default: "quantity" },
    editable: { type: Boolean, default: !1 },
    changeCard: { type: Function, required: !0 }
  },
  setup(e) {
    const n = e, i = ye(void 0), s = zt(
      () => Object.prototype.hasOwnProperty.call(
        n.opplan,
        "operationplan__" + n.field
      ) ? "operationplan__" + n.field : n.field
    ), d = zt(() => !!n.opplan.selected), h = zt(
      () => !!(n.opplan.__dirty && n.opplan.__dirty[s.value])
    ), m = zt(() => n.opplan[s.value]), y = zt(() => n.kind !== "remark" ? !0 : !!(m.value || n.editable && d.value)), v = zt(() => n.kind === "quantity" ? Nl(m.value !== void 0 ? m.value : 0) : n.kind === "datetime" ? OE(m.value) : Kf(m.value));
    function S(k) {
      return String(k).padStart(2, "0");
    }
    function C(k) {
      if (!k) return "";
      const j = new Date(k);
      if (Number.isNaN(j.getTime())) return "";
      const H = `${j.getFullYear()}-${S(j.getMonth() + 1)}-${S(j.getDate())}`;
      return n.kind === "date" ? H : `${H}T${S(j.getHours())}:${S(j.getMinutes())}`;
    }
    function F(k) {
      n.changeCard(n.opplan, s.value, i.value, k);
    }
    return (k, j) => y.value ? (R(), A("p", {
      key: 0,
      class: Se({ dirty: h.value })
    }, [
      e.editable && d.value ? (R(), A(ge, { key: 0 }, [
        e.kind === "quantity" ? (R(), A("input", {
          key: 0,
          class: "form-control",
          type: "number",
          step: "0",
          min: "0",
          value: m.value,
          onFocus: j[0] || (j[0] = (H) => i.value = m.value),
          onChange: j[1] || (j[1] = (H) => F(H.target.value))
        }, null, 40, AE)) : e.kind === "date" ? (R(), A("input", {
          key: 1,
          class: "form-control",
          type: "date",
          value: C(m.value),
          onFocus: j[2] || (j[2] = (H) => i.value = m.value),
          onChange: j[3] || (j[3] = (H) => F(H.target.value))
        }, null, 40, PE)) : e.kind === "datetime" ? (R(), A("input", {
          key: 2,
          class: "form-control",
          type: "datetime-local",
          value: C(m.value),
          onFocus: j[4] || (j[4] = (H) => i.value = m.value),
          onChange: j[5] || (j[5] = (H) => F(H.target.value))
        }, null, 40, $E)) : (R(), A("input", {
          key: 3,
          class: "form-control",
          value: m.value,
          onFocus: j[6] || (j[6] = (H) => i.value = m.value),
          onChange: j[7] || (j[7] = (H) => F(H.target.value))
        }, null, 40, IE))
      ], 64)) : (R(), A("span", FE, U(v.value), 1))
    ], 2)) : dt("", !0);
  }
}, qE = ["data-reference", "draggable"], zE = { key: 0 }, UE = {
  key: 0,
  class: "badge bg-danger float-end"
}, jE = {
  key: 1,
  class: "fa fa-step-backward"
}, BE = ["title"], HE = {
  key: 2,
  class: "fa fa-step-forward"
}, VE = {
  key: 4,
  class: "btn-group",
  role: "group"
}, WE = ["title", "onClick"], YE = ["title", "onClick"], GE = ["href"], KE = { key: 0 }, XE = ["href"], QE = ["href"], JE = { key: 1 }, ZE = {
  key: 0,
  class: "badge bg-danger float-end"
}, tS = {
  key: 1,
  class: "fa fa-step-backward"
}, eS = ["title"], nS = {
  key: 2,
  class: "fa fa-step-forward"
}, rS = {
  key: 4,
  class: "btn-group",
  role: "group"
}, oS = ["title", "onClick"], aS = ["title", "onClick"], iS = ["href"], sS = { key: 0 }, lS = ["href"], uS = ["href"], cS = { key: 2 }, dS = {
  key: 0,
  class: "badge bg-danger float-end"
}, pS = {
  key: 1,
  class: "fa fa-step-backward"
}, fS = ["title"], hS = {
  key: 2,
  class: "fa fa-step-forward"
}, mS = {
  key: 4,
  class: "btn-group",
  role: "group"
}, gS = ["title", "onClick"], bS = ["title", "onClick"], yS = { key: 0 }, _S = ["href"], vS = { key: 1 }, wS = ["href"], kS = { key: 2 }, xS = {
  key: 3,
  "data-no-drag": ""
}, ES = ["title"], SS = ["href"], CS = { key: 0 }, OS = {
  key: 4,
  "data-no-drag": ""
}, DS = ["title"], MS = { key: 0 }, RS = ["href"], TS = { key: 1 }, LS = ["href"], fl = {
  __name: "CalendarCard",
  props: {
    opplan: { type: Object, required: !0 },
    mode: { type: String, default: "calendarmonth" },
    calendarmode: { type: String, default: "duration" },
    editable: { type: Boolean, default: !1 },
    dt: { type: Object, required: !0 },
    changeCard: { type: Function, required: !0 }
  },
  setup(e) {
    const n = e, i = ["proposed", "approved", "confirmed", "completed", "closed"], s = zt(
      () => n.opplan.type || n.opplan.operationplan__type
    ), d = zt(
      () => Object.prototype.hasOwnProperty.call(n.opplan, "operationplan__status")
    ), h = zt(
      () => n.editable && !!n.opplan.selected
    );
    function m(H) {
      return pe(H);
    }
    function y(H, T) {
      return ME(H, T);
    }
    function v(H, T) {
      return RE(H, T);
    }
    function S(H) {
      switch (H) {
        case "approved":
          return "fa fa-unlock-alt";
        case "confirmed":
          return "fa fa-lock";
        case "completed":
          return "fa fa-check";
        case "closed":
          return "fa fa-times";
        default:
          return "fa fa-unlock";
      }
    }
    const C = zt(
      () => S(n.opplan.status || n.opplan.operationplan__status)
    );
    function F(H) {
      return typeof window < "u" && typeof window.admin_escape == "function" ? window.admin_escape(H) : encodeURIComponent(H ?? "");
    }
    function k(H, T) {
      return `${typeof window < "u" && window.url_prefix || ""}/detail/input/${H}/${F(T)}/`;
    }
    function j(H, T, V) {
      n.changeCard(n.opplan, H, T, V);
    }
    return (H, T) => (R(), A("div", {
      class: Se(["card", {
        "calendar-event-inner": (e.mode === "calendarweek" || e.mode === "calendarday") && e.calendarmode === "duration",
        active: !!e.opplan.selected,
        dirty: !!e.opplan.dirty
      }]),
      style: vr({ "overflow-y": "hidden", "background-color": e.opplan.color }),
      "data-reference": e.opplan.id || e.opplan.reference,
      draggable: e.editable
    }, [
      s.value === "PO" ? (R(), A("div", zE, [
        g("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (R(), A("span", UE, U(m("unsaved")), 1)) : dt("", !0),
          y(e.opplan, e.dt) ? (R(), A("i", jE)) : dt("", !0),
          T[11] || (T[11] = Ut("  ", -1)),
          g("i", {
            class: "fa fa-shopping-cart",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Purchase Order")
          }, null, 8, BE),
          T[12] || (T[12] = Ut("  ", -1)),
          g("strong", null, U(e.opplan.operationplan__reference || e.opplan.reference), 1),
          T[13] || (T[13] = Ut("  ", -1)),
          v(e.opplan, e.dt) ? (R(), A("i", HE)) : dt("", !0),
          T[14] || (T[14] = Ut("  ", -1)),
          h.value ? dt("", !0) : (R(), A("i", {
            key: 3,
            class: Se(C.value),
            "aria-hidden": "true"
          }, null, 2)),
          h.value ? (R(), A("span", VE, [
            (R(), A(ge, null, De(i, (V) => (R(), A(ge, { key: V }, [
              d.value ? (R(), A("button", {
                key: 1,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === V }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: m(V),
                onClick: Ee((D) => j(
                  "operationplan__status",
                  e.opplan.operationplan__status,
                  V
                ), ["stop"])
              }, [
                g("i", {
                  class: Se(S(V))
                }, null, 2)
              ], 10, YE)) : (R(), A("button", {
                key: 0,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.status === V }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: m(V),
                onClick: Ee((D) => j("status", e.opplan.status, V), ["stop"])
              }, [
                g("i", {
                  class: Se(S(V))
                }, null, 2)
              ], 10, WE))
            ], 64))), 64))
          ])) : dt("", !0)
        ]),
        g("p", null, [
          Ut(U(e.opplan.item__name || e.opplan.item) + "  ", 1),
          g("a", {
            href: k("item", e.opplan.item__name || e.opplan.item),
            onClick: T[0] || (T[0] = Ee(() => {
            }, ["stop"]))
          }, [...T[15] || (T[15] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, GE)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (R(), A("p", KE, U(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : dt("", !0),
        g("p", null, [
          Ut(U(e.opplan.location) + "  ", 1),
          g("a", {
            href: k("location", e.opplan.location),
            onClick: T[1] || (T[1] = Ee(() => {
            }, ["stop"]))
          }, [...T[16] || (T[16] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, XE)
        ]),
        g("p", null, [
          Ut(U(e.opplan.operationplan__supplier || e.opplan.supplier) + "  ", 1),
          g("a", {
            href: k("supplier", e.opplan.supplier),
            onClick: T[2] || (T[2] = Ee(() => {
            }, ["stop"]))
          }, [...T[17] || (T[17] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, QE)
        ]),
        We(Gn, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        We(Gn, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        We(Gn, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        We(Gn, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : s.value === "DO" ? (R(), A("div", JE, [
        g("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (R(), A("span", ZE, U(m("unsaved")), 1)) : dt("", !0),
          y(e.opplan, e.dt) ? (R(), A("i", tS)) : dt("", !0),
          T[18] || (T[18] = Ut("  ", -1)),
          g("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Distribution Order")
          }, null, 8, eS),
          T[19] || (T[19] = Ut("  ", -1)),
          g("strong", null, U(e.opplan.operationplan__reference || e.opplan.reference), 1),
          T[20] || (T[20] = Ut("  ", -1)),
          v(e.opplan, e.dt) ? (R(), A("i", nS)) : dt("", !0),
          T[21] || (T[21] = Ut("  ", -1)),
          h.value ? dt("", !0) : (R(), A("i", {
            key: 3,
            class: Se(C.value),
            "aria-hidden": "true"
          }, null, 2)),
          h.value ? (R(), A("span", rS, [
            (R(), A(ge, null, De(i, (V) => (R(), A(ge, { key: V }, [
              d.value ? (R(), A("button", {
                key: 1,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === V }]),
                title: m(V),
                onClick: Ee((D) => j(
                  "operationplan__status",
                  e.opplan.operationplan__status,
                  V
                ), ["stop"])
              }, [
                g("i", {
                  class: Se(S(V))
                }, null, 2)
              ], 10, aS)) : (R(), A("button", {
                key: 0,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.status === V }]),
                title: m(V),
                onClick: Ee((D) => j("status", e.opplan.status, V), ["stop"])
              }, [
                g("i", {
                  class: Se(S(V))
                }, null, 2)
              ], 10, oS))
            ], 64))), 64))
          ])) : dt("", !0)
        ]),
        g("p", null, [
          Ut(U(e.opplan.item__name || e.opplan.item) + "  ", 1),
          g("a", {
            href: k("item", e.opplan.item__name || e.opplan.item),
            onClick: T[3] || (T[3] = Ee(() => {
            }, ["stop"]))
          }, [...T[22] || (T[22] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, iS)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (R(), A("p", sS, U(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : dt("", !0),
        g("p", null, [
          Ut(U(e.opplan.operationplan__origin || e.opplan.origin) + "  ", 1),
          g("a", {
            href: k("location", e.opplan.operationplan__origin || e.opplan.origin),
            onClick: T[4] || (T[4] = Ee(() => {
            }, ["stop"]))
          }, [...T[23] || (T[23] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, lS)
        ]),
        g("p", null, [
          Ut(U(e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location) + "  ", 1),
          g("a", {
            href: k(
              "location",
              e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location
            ),
            onClick: T[5] || (T[5] = Ee(() => {
            }, ["stop"]))
          }, [...T[24] || (T[24] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, uS)
        ]),
        We(Gn, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        We(Gn, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        We(Gn, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        We(Gn, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : s.value === "MO" || s.value === "WO" ? (R(), A("div", cS, [
        g("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (R(), A("span", dS, U(m("unsaved")), 1)) : dt("", !0),
          y(e.opplan, e.dt) ? (R(), A("i", pS)) : dt("", !0),
          T[25] || (T[25] = Ut("  ", -1)),
          g("i", {
            class: "fa fa-wrench",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Manufacturing Order")
          }, null, 8, fS),
          T[26] || (T[26] = Ut("  ", -1)),
          g("strong", null, U(e.opplan.operationplan__reference || e.opplan.reference), 1),
          T[27] || (T[27] = Ut("  ", -1)),
          v(e.opplan, e.dt) ? (R(), A("i", hS)) : dt("", !0),
          T[28] || (T[28] = Ut("  ", -1)),
          h.value ? dt("", !0) : (R(), A("i", {
            key: 3,
            class: Se(C.value),
            "aria-hidden": "true"
          }, null, 2)),
          h.value ? (R(), A("span", mS, [
            (R(), A(ge, null, De(i, (V) => (R(), A(ge, { key: V }, [
              d.value ? (R(), A("button", {
                key: 1,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === V }]),
                title: m(V),
                onClick: Ee((D) => j(
                  "operationplan__status",
                  e.opplan.operationplan__status,
                  V
                ), ["stop"])
              }, [
                g("i", {
                  class: Se(S(V))
                }, null, 2)
              ], 10, bS)) : (R(), A("button", {
                key: 0,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.status === V }]),
                title: m(V),
                onClick: Ee((D) => j("status", e.opplan.status, V), ["stop"])
              }, [
                g("i", {
                  class: Se(S(V))
                }, null, 2)
              ], 10, gS))
            ], 64))), 64))
          ])) : dt("", !0)
        ]),
        e.opplan.item__name || e.opplan.operationplan__item__name ? (R(), A("p", yS, [
          Ut(U(e.opplan.item__name || e.opplan.operationplan__item__name) + "  ", 1),
          g("a", {
            href: k("item", e.opplan.item__name || e.opplan.operationplan__item__name),
            onClick: T[6] || (T[6] = Ee(() => {
            }, ["stop"]))
          }, [...T[29] || (T[29] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, _S)
        ])) : dt("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (R(), A("p", vS, U(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : dt("", !0),
        g("p", null, [
          Ut(U(e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation) + "  ", 1),
          g("a", {
            href: k(
              "operation",
              e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation
            ),
            onClick: T[7] || (T[7] = Ee(() => {
            }, ["stop"]))
          }, [...T[30] || (T[30] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, wS)
        ]),
        e.opplan.operation__description || e.opplan.operationplan__operation__description ? (R(), A("p", kS, U(e.opplan.operation__description || e.opplan.operationplan__operation__description) + "  ", 1)) : dt("", !0),
        We(Gn, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        We(Gn, {
          field: "quantity_completed",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        We(Gn, {
          field: "startdate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        We(Gn, {
          field: "enddate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        We(Gn, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : s.value === "STCK" ? (R(), A("div", xS, [
        g("p", null, [
          g("i", {
            class: "fa fa-box",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Stock")
          }, null, 8, ES),
          T[32] || (T[32] = Ut("  ", -1)),
          g("strong", null, U(e.opplan.item__name) + " @ " + U(e.opplan.location), 1),
          T[33] || (T[33] = Ut("  ", -1)),
          g("a", {
            href: k(
              "buffer",
              (e.opplan.item__name || e.opplan.item) + " @ " + e.opplan.location
            ),
            onClick: T[8] || (T[8] = Ee(() => {
            }, ["stop"]))
          }, [...T[31] || (T[31] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, SS)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (R(), A("p", CS, U(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : dt("", !0),
        g("p", null, U(w(Nl)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : s.value === "DLVR" ? (R(), A("div", OS, [
        g("p", null, [
          g("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Delivery")
          }, null, 8, DS),
          T[34] || (T[34] = Ut("  ", -1)),
          g("strong", null, U(e.opplan.demands && e.opplan.demands[0] ? e.opplan.demands[0][1] : ""), 1)
        ]),
        e.opplan.item__name ? (R(), A("p", MS, [
          Ut(U(e.opplan.item) + "  ", 1),
          g("a", {
            href: k("item", e.opplan.item__name),
            onClick: T[9] || (T[9] = Ee(() => {
            }, ["stop"]))
          }, [...T[35] || (T[35] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, RS)
        ])) : dt("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (R(), A("p", TS, U(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : dt("", !0),
        g("p", null, [
          Ut(U(e.opplan.location) + "  ", 1),
          g("a", {
            href: k("location", e.opplan.location),
            onClick: T[10] || (T[10] = Ee(() => {
            }, ["stop"]))
          }, [...T[36] || (T[36] = [
            g("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, LS)
        ]),
        g("p", null, U(w(Kf)(e.opplan.operationplan__enddate || e.opplan.enddate)), 1),
        g("p", null, U(w(Nl)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : dt("", !0)
    ], 14, qE));
  }
}, NS = {
  key: 0,
  class: "text-center mt-3"
}, AS = {
  key: 1,
  class: "alert alert-danger m-3",
  role: "alert"
}, PS = { key: 2 }, $S = { class: "row calendar-navbar" }, IS = { class: "col-auto me-auto ver-align-middle" }, FS = { key: 0 }, qS = {
  class: "dropdown-toggle form-control",
  style: { width: "auto" },
  type: "button",
  name: "grouping",
  "data-bs-toggle": "dropdown"
}, zS = {
  class: "dropdown-menu",
  "aria-labelledby": "grouping"
}, US = ["onClick"], jS = { class: "col-1 hor-align-right ver-align-middle" }, BS = { class: "calendar-header col-2" }, HS = { class: "badge bg-primary" }, VS = {
  key: 0,
  style: { "font-size": "65%" }
}, WS = { class: "col-1 alignleft ver-align-middle" }, YS = { class: "col-auto ms-auto ver-align-middle" }, GS = { class: "dropdown" }, KS = {
  class: "form-control dropdown-toggle w-auto",
  type: "button",
  "aria-expanded": "false",
  name: "calmode",
  "data-bs-toggle": "dropdown"
}, XS = {
  class: "dropdown-menu",
  "aria-labelledby": "calmode"
}, QS = { key: 0 }, JS = { class: "table table-bordered table-fixed monthview-datetable" }, ZS = {
  class: "calendar-week-column text-center",
  title: "week number"
}, tC = { class: "table table-bordered table-fixed monthview-datetable" }, eC = ["data-row"], nC = ["rowspan"], rC = { class: "calendar-week-column text-center" }, oC = ["data-date", "onDrop"], aC = ["onClick", "onDragstart"], iC = { key: 1 }, sC = { class: "table table-bordered table-fixed weekview-header" }, lC = { class: "table table-bordered table-fixed" }, uC = ["data-row"], cC = { key: 0 }, dC = ["data-date", "onDrop"], pC = ["onClick", "onDragstart"], fC = { key: 2 }, hC = { class: "table table-bordered table-fixed" }, mC = ["data-row"], gC = { key: 0 }, bC = ["data-date"], yC = ["onClick"], _C = {
  __name: "CalendarBoard",
  props: {
    reportPath: { type: String, required: !0 },
    search: { type: String, default: "" },
    calendarMode: { type: String, default: "month" },
    anchorDate: { type: String, default: null },
    defaultCalendarmode: { type: String, default: "duration" },
    horizonStart: { type: String, default: null },
    horizonEnd: { type: String, default: null },
    editable: { type: Boolean, default: !1 },
    store: { type: Object, default: null },
    height: { type: Number, default: null }
  },
  setup(e) {
    const n = e, i = zt(() => "calendar" + n.calendarMode), s = ye(!0), d = ye(null), h = ye([]), m = ye(0), y = ye(null), v = ye(te()), S = ye(!0), C = ye({}), F = zt(() => Object.keys(C.value).length > 0), k = typeof window < "u" && window.preferences || {}, j = ye(
      k.grouping ?? xn("grouping", null) ?? null
    ), H = ye(
      k.groupingdir || xn("groupingdir", "asc") || "asc"
    ), T = ye(
      k.calendarmode || xn("calendarmode", null) || n.defaultCalendarmode || "duration"
    ), V = zt(() => ({
      start: pe("View start events"),
      end: pe("View end events"),
      start_end: pe("View start and end events"),
      duration: pe("View full duration")
    }));
    function D() {
      if (n.anchorDate) {
        const yt = new Date(n.anchorDate);
        if (!Number.isNaN(yt.getTime())) return Io(yt);
      }
      if (typeof window < "u" && window.currentdate) {
        const yt = new Date(window.currentdate);
        if (!Number.isNaN(yt.getTime())) return Io(yt);
      }
      return Io(/* @__PURE__ */ new Date());
    }
    const M = ye(D()), Q = zt(
      () => _E(i.value, M.value)
    ), X = zt(() => xE(i.value, Q.value)), lt = zt(() => Q.value.start), vt = zt(
      () => pl(Q.value.start, 7).map((yt) => EE(yt))
    ), J = zt(
      () => pl(Q.value.start, 7).map((yt) => ({
        date: yt,
        key: dl(yt),
        label: CE(yt)
      }))
    ), $t = zt(() => {
      const yt = pl(Q.value.start, 42), z = Q.value.start, at = z.getDate(), it = (z.getMonth() + (at !== 1 ? 1 : 0)) % 12, Nt = yt.map((Gt) => ({
        date: Gt,
        key: dl(Gt),
        label: SE(Gt),
        secondary: Gt.getMonth() !== it
      })), Zt = [];
      for (let Gt = 0; Gt < 6; Gt++) {
        const Bt = Nt.slice(Gt * 7, Gt * 7 + 7);
        Zt.push({ days: Bt, week: Gf(Bt[3].date) });
      }
      return Zt;
    }), _t = zt(
      () => h.value.filter((yt) => LE(yt, Q.value))
    ), Tt = zt(() => {
      if (!j.value) return ["dummy"];
      const yt = [];
      for (const z of _t.value) {
        const at = z[j.value];
        at !== void 0 && !yt.includes(at) && yt.push(at);
      }
      return H.value === "desc" ? yt.sort().reverse() : yt.sort();
    });
    function jt(yt, z) {
      return yt instanceof Date ? _t.value.filter(
        (at) => (!j.value || (at[j.value] || "") === (z || "")) && TE(at, yt, T.value, Q.value)
      ).sort(NE) : [];
    }
    function te() {
      try {
        const yt = document.createElement("div");
        yt.style.visibility = "hidden", yt.style.width = "100px", yt.style.msOverflowStyle = "scrollbar", document.body.appendChild(yt);
        const z = yt.offsetWidth;
        yt.style.overflow = "scroll";
        const at = document.createElement("div");
        at.style.width = "100%", yt.appendChild(at);
        const it = at.offsetWidth;
        return yt.parentNode.removeChild(yt), z - it;
      } catch {
        return 0;
      }
    }
    function ee(yt) {
      if (n.height)
        return Math.max(150, n.height - yt);
      const z = typeof window < "u" && window.preferences || {}, at = typeof window < "u" ? window.jQuery : void 0;
      if (z.details && z.details !== "bottom" && at) {
        const it = at("#content-main");
        return Math.max(
          150,
          at(window).height() - it.offset().top - yt - 40
        );
      } else if (z && z.height)
        return z.height - yt;
      return 220 - yt;
    }
    function pt() {
      const yt = n.store && n.store.base || "/spa", z = n.store && n.store.prefix || "";
      return n.reportPath === yt || n.reportPath.startsWith(yt + "/") ? z + n.reportPath.slice(yt.length) : z + n.reportPath;
    }
    function ve(yt) {
      const z = { ...yt };
      return z.type = z.operationplan__type || z.type || (typeof window < "u" ? window.default_operationplan_type : void 0), Object.prototype.hasOwnProperty.call(z, "enddate") && (z.enddate = new Date(z.enddate)), Object.prototype.hasOwnProperty.call(z, "operationplan__enddate") && (z.operationplan__enddate = new Date(z.operationplan__enddate), z.enddate = z.operationplan__enddate), Object.prototype.hasOwnProperty.call(z, "startdate") && (z.startdate = new Date(z.startdate)), Object.prototype.hasOwnProperty.call(z, "operationplan__startdate") && (z.operationplan__startdate = new Date(z.operationplan__startdate), z.startdate = z.operationplan__startdate), Object.prototype.hasOwnProperty.call(z, "quantity") && (z.quantity = parseFloat(z.quantity)), Object.prototype.hasOwnProperty.call(z, "operationplan__quantity") && (z.operationplan__quantity = parseFloat(z.operationplan__quantity)), Object.prototype.hasOwnProperty.call(z, "quantity_completed") && (z.quantity_completed = parseFloat(z.quantity_completed)), Object.prototype.hasOwnProperty.call(
        z,
        "operationplan__quantity_completed"
      ) && (z.operationplan__quantity_completed = parseFloat(
        z.operationplan__quantity_completed
      )), Object.prototype.hasOwnProperty.call(z, "operationplan__status") && (z.status = z.operationplan__status), Object.prototype.hasOwnProperty.call(z, "operationplan__origin") && (z.origin = z.operationplan__origin), [z.color, z.inventory_status] = DE(z), z.id === void 0 && z.operationplan__reference !== void 0 && (z.id = z.operationplan__reference), z.reference === void 0 && z.operationplan__reference !== void 0 && (z.reference = z.operationplan__reference), z;
    }
    async function bt() {
      s.value = !0, d.value = null;
      try {
        const yt = n.search || "", z = new URLSearchParams(
          yt.startsWith("?") ? yt.slice(1) : yt
        );
        z.set("format", "calendar"), z.set("calendarstart", xp(Q.value.start)), z.set("calendarend", xp(Q.value.end));
        const at = typeof window < "u" && window.preferences || {};
        if (!z.has("sidx") && at.sidx && z.set("sidx", at.sidx), !z.has("sord") && at.sord && z.set("sord", at.sord), !z.has("filters")) {
          const Ft = typeof window < "u" && (window.thefilter || window.initialfilter) || null;
          Ft && z.set("filters", typeof Ft == "string" ? Ft : JSON.stringify(Ft));
        }
        const it = `${pt()}?${z.toString()}`.replace(/^\//, ""), Nt = await wr.getCalendarData(it), Zt = Nt && Nt.responseData ? Nt.responseData : Nt, Gt = Zt && Zt.value !== void 0 ? Zt.value : Zt, Bt = Gt && Gt.rows || [];
        m.value = Gt && Gt.records || Bt.length, af(Gt, window.reportkey), h.value = Bt.map(ve).filter((Ft) => Ft.reference || Ft.id), y.value && !h.value.some((Ft) => Ft === y.value) && (y.value = null);
      } catch (yt) {
        d.value = yt;
      } finally {
        s.value = !1;
      }
    }
    function Mt(yt) {
      M.value = mE(
        i.value,
        M.value,
        yt
      ), bt();
    }
    function ne(yt) {
      j.value = yt, Sn({ grouping: yt }), bt();
    }
    function ke(yt) {
      H.value = yt, Sn({ groupingdir: yt });
    }
    function Et(yt) {
      T.value = yt, Sn({ calendarmode: yt });
    }
    function se() {
      if (typeof document > "u") return;
      const yt = document.getElementById("save"), z = document.getElementById("undo");
      yt && (yt.classList.remove("btn-primary", "btn-danger"), yt.classList.add("btn-danger"), yt.disabled = !1), z && (z.classList.remove("btn-primary", "btn-danger"), z.classList.add("btn-danger"), z.disabled = !1);
    }
    function It(yt, z, at, it) {
      Object.prototype.hasOwnProperty.call(yt, z + "Original") || (yt[z + "Original"] = at), yt.dirty = !0, yt.__dirty || (yt.__dirty = {}), yt.__dirty[z] = !0, it !== void 0 && (yt[z] = it);
      const Nt = yt.id || yt.reference;
      cE(Nt, z, it, {
        hasOperationplanReference: Object.prototype.hasOwnProperty.call(
          yt,
          "operationplan__reference"
        )
      }), se();
    }
    function he(yt) {
      if (y.value) {
        if (y.value.reference && y.value.reference === yt.reference && yt.selected || y.value.operationplan__reference && y.value.operationplan__reference === yt.reference && yt.selected)
          return;
        delete y.value.selected;
      }
      yt.selected = !0, y.value = yt;
      const z = yt.reference || yt.id, at = typeof document < "u" ? document.getElementById("app") : null;
      at && at.dispatchEvent(
        new CustomEvent("singleSelect", {
          detail: {
            execute: "displayInfo",
            reference: z,
            selectedRows: [z],
            selectedReferences: [z],
            status: !0
          }
        })
      );
      for (const it of ["delete_selected", "copy_selected", "edit_selected"]) {
        const Nt = document.getElementById(it);
        Nt && (Nt.disabled = !1);
      }
    }
    function Me(yt, z, at) {
      if (!n.editable || n.calendarMode === "day") {
        yt.preventDefault();
        return;
      }
      yt.dataTransfer.effectAllowed = "move", yt.dataTransfer.setData("dragstart", at), yt.dataTransfer.setData(
        "dragreference",
        String(z.id || z.reference)
      );
      const it = yt.target && yt.target.closest ? yt.target.closest("[data-row]") : null;
      yt.dataTransfer.setData(
        "dragrow",
        it ? it.getAttribute("data-row") : ""
      ), yt.stopPropagation();
    }
    function $e(yt, z) {
      if (!n.editable || n.calendarMode === "day") return;
      const at = new Date(yt.dataTransfer.getData("dragstart")), it = new Date(z), Nt = yt.dataTransfer.getData("dragreference"), Zt = yt.dataTransfer.getData("dragrow"), Gt = yt.target && yt.target.closest ? yt.target.closest("[data-row]") : null;
      let Bt = Gt ? Gt.getAttribute("data-row") : Zt;
      if (j.value === "resource" && Zt === Bt && at.getTime() === it.getTime()) {
        yt.preventDefault();
        return;
      } else if (j.value !== "resource" && at.getTime() === it.getTime()) {
        yt.preventDefault(), Bt = Zt;
        return;
      }
      for (const Ft of h.value) {
        if ((Ft.id || Ft.reference) != Nt) continue;
        const L = (kt) => Object.prototype.hasOwnProperty.call(Ft, kt), G = Te(Ft, at), nt = ie(Ft, at);
        if (G)
          L("operationplan__startdate") ? (It(
            Ft,
            "operationplan__startdate",
            Ft.operationplan__startdate,
            it
          ), Ft.operationplan__startdate = it, Ft.startdate = it, Ft.operationplan__enddate < it && (Ft.operationplan__enddate = it)) : L("startdate") && (It(Ft, "startdate", Ft.startdate, it), Ft.startdate = it, Ft.enddate < it && (Ft.enddate = it));
        else if (nt)
          L("operationplan__enddate") ? (It(
            Ft,
            "operationplan__enddate",
            Ft.operationplan__enddate,
            it
          ), Ft.operationplan__enddate = it, Ft.enddate = it, Ft.operationplan__startdate > it && (Ft.operationplan__startdate = it)) : L("enddate") && (It(Ft, "enddate", Ft.enddate, it), Ft.enddate = it, Ft.startdate > it && (Ft.startdate = it));
        else {
          const kt = (it - at) / 864e5;
          if (L("operationplan__startdate")) {
            const ae = new Date(Ft.operationplan__startdate);
            ae.setDate(Ft.operationplan__startdate.getDate() + kt), It(
              Ft,
              "operationplan__startdate",
              Ft.operationplan__startdate,
              ae
            ), Ft.operationplan__startdate = ae, Ft.startdate = ae, Ft.operationplan__enddate < ae && (Ft.operationplan__enddate = it);
          } else if (L("startdate")) {
            const ae = new Date(Ft.startdate);
            ae.setDate(Ft.startdate.getDate() + kt), It(Ft, "startdate", Ft.startdate, ae), Ft.startdate = ae, Ft.enddate < ae && (Ft.enddate = ae);
          }
        }
        Zt !== Bt && Ft.resource == Zt && (It(Ft, "resource", Ft.resource, Bt), Ft.resource = Bt);
        break;
      }
      yt.preventDefault();
    }
    function Te(yt, z) {
      const at = yt.startdate || yt.operationplan__startdate;
      if (!at) return !1;
      const it = new Date(at);
      return it.getFullYear() === z.getFullYear() && it.getMonth() === z.getMonth() && it.getDate() === z.getDate();
    }
    function ie(yt, z) {
      let at = yt.enddate || yt.operationplan__enddate;
      if (!at) return !1;
      at = new Date(at);
      const it = yt.startdate || yt.operationplan__startdate;
      return it && at > new Date(it) && (at = new Date(at - 1)), at.getFullYear() === z.getFullYear() && at.getMonth() === z.getMonth() && at.getDate() === z.getDate();
    }
    function be() {
      bt();
    }
    return Kn(
      () => n.calendarMode,
      () => {
        M.value = D(), bt();
      }
    ), Kn(
      () => n.search,
      () => bt()
    ), bo(() => {
      C.value = typeof window < "u" && window.groupingcfg || {}, v.value = te(), window.addEventListener("spa-board-reload", be), bt();
    }), $l(() => {
      window.removeEventListener("spa-board-reload", be);
    }), (yt, z) => (R(), A("div", null, [
      s.value ? (R(), A("div", NS, [...z[13] || (z[13] = [
        g("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : d.value ? (R(), A("div", AS, [
        Ut(U(w(pe)("Failed to load calendar data.")) + " ", 1),
        g("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: Ee(bt, ["prevent"])
        }, U(w(pe)("Retry")), 1)
      ])) : (R(), A("div", PS, [
        g("div", $S, [
          g("div", IS, [
            F.value ? (R(), A("span", FS, [
              g("button", qS, [
                Ut(U(j.value ? w(pe)("Group by") + " " + C.value[j.value] : w(pe)("No grouping")) + "  ", 1),
                z[14] || (z[14] = g("i", { class: "caret" }, null, -1))
              ]),
              g("ul", zS, [
                g("li", null, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: z[0] || (z[0] = (at) => ne(null))
                  }, U(w(pe)("No grouping")), 1)
                ]),
                (R(!0), A(ge, null, De(C.value, (at, it) => (R(), A("li", { key: it }, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: (Nt) => ne(it)
                  }, U(w(pe)("Group by")) + " " + U(at), 9, US)
                ]))), 128))
              ])
            ])) : dt("", !0)
          ]),
          g("div", jS, [
            g("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: z[1] || (z[1] = (at) => Mt(-1))
            }, [...z[15] || (z[15] = [
              g("i", { class: "fa fa-chevron-left" }, null, -1)
            ])])
          ]),
          g("div", BS, [
            Ut(U(X.value) + " ", 1),
            g("span", HS, [
              Ut(U(m.value) + " ", 1),
              m.value > h.value.length ? (R(), A("span", VS, U(h.value.length) + " " + U(w(pe)("shown")), 1)) : dt("", !0)
            ])
          ]),
          g("div", WS, [
            g("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: z[2] || (z[2] = (at) => Mt(1))
            }, [...z[16] || (z[16] = [
              g("i", { class: "fa fa-chevron-right" }, null, -1)
            ])])
          ]),
          g("div", YS, [
            g("div", GS, [
              g("button", KS, [
                Ut(U(V.value[T.value]) + "  ", 1),
                z[17] || (z[17] = g("i", { class: "caret" }, null, -1))
              ]),
              g("ul", XS, [
                g("li", null, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: z[3] || (z[3] = (at) => Et("start"))
                  }, U(V.value.start), 1)
                ]),
                g("li", null, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: z[4] || (z[4] = (at) => Et("end"))
                  }, U(V.value.end), 1)
                ]),
                g("li", null, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: z[5] || (z[5] = (at) => Et("start_end"))
                  }, U(V.value.start_end), 1)
                ]),
                g("li", null, [
                  g("a", {
                    class: "dropdown-item",
                    onClick: z[6] || (z[6] = (at) => Et("duration"))
                  }, U(V.value.duration), 1)
                ])
              ])
            ])
          ])
        ]),
        e.calendarMode === "month" ? (R(), A("div", QS, [
          g("div", null, [
            g("table", JS, [
              g("thead", null, [
                g("tr", null, [
                  j.value && H.value !== "desc" ? (R(), A("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: z[7] || (z[7] = (at) => ke("desc"))
                  }, [
                    Ut(U(C.value[j.value]) + " ", 1),
                    z[18] || (z[18] = g("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : dt("", !0),
                  j.value && H.value === "desc" ? (R(), A("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: z[8] || (z[8] = (at) => ke("asc"))
                  }, [
                    Ut(U(C.value[j.value]) + " ", 1),
                    z[19] || (z[19] = g("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : dt("", !0),
                  Ce(g("th", ZS, " # ", 512), [
                    [fd, S.value]
                  ]),
                  (R(!0), A(ge, null, De(vt.value, (at, it) => (R(), A("th", {
                    key: it,
                    class: "text-center"
                  }, [
                    g("small", null, U(at), 1)
                  ]))), 128)),
                  g("th", {
                    class: "gutter-column",
                    style: vr({ width: v.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          g("div", {
            id: "scrollmonthview",
            class: "scrollable",
            style: vr({ height: ee(45) + "px" })
          }, [
            g("table", tC, [
              (R(!0), A(ge, null, De(Tt.value, (at) => (R(), A("tbody", { key: at }, [
                (R(!0), A(ge, null, De($t.value, (it, Nt) => (R(), A("tr", {
                  key: Nt,
                  "data-row": at
                }, [
                  j.value && Nt === 0 ? (R(), A("td", {
                    key: 0,
                    rowspan: $t.value.length
                  }, U(at), 9, nC)) : dt("", !0),
                  Ce(g("td", rC, [
                    g("small", null, U(it.week), 1)
                  ], 512), [
                    [fd, S.value]
                  ]),
                  (R(!0), A(ge, null, De(it.days, (Zt) => (R(), A("td", {
                    key: Zt.key,
                    class: Se(["text-center datecell", { "calendar-outside": Zt.secondary }]),
                    "data-date": Zt.key,
                    onDragover: z[9] || (z[9] = Ee(() => {
                    }, ["prevent"])),
                    onDrop: (Gt) => $e(Gt, Zt.key)
                  }, [
                    g("div", null, [
                      g("p", null, [
                        g("strong", null, U(Zt.label), 1)
                      ]),
                      (R(!0), A(ge, null, De(jt(Zt.date, at), (Gt) => (R(), A("div", {
                        key: Gt.id || Gt.reference,
                        class: "card-month",
                        onClick: (Bt) => he(Gt),
                        onDragstart: (Bt) => Me(Bt, Gt, Zt.key)
                      }, [
                        We(fl, {
                          opplan: Gt,
                          mode: i.value,
                          calendarmode: T.value,
                          editable: e.editable,
                          dt: Zt,
                          "change-card": It
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 40, aC))), 128))
                    ])
                  ], 42, oC))), 128))
                ], 8, eC))), 128))
              ]))), 128))
            ])
          ], 4)
        ])) : e.calendarMode === "week" ? (R(), A("div", iC, [
          g("div", null, [
            g("table", sC, [
              g("thead", null, [
                g("tr", null, [
                  j.value && H.value !== "desc" ? (R(), A("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: z[10] || (z[10] = (at) => ke("desc"))
                  }, [
                    Ut(U(C.value[j.value]) + " ", 1),
                    z[20] || (z[20] = g("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : dt("", !0),
                  j.value && H.value === "desc" ? (R(), A("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: z[11] || (z[11] = (at) => ke("asc"))
                  }, [
                    Ut(U(C.value[j.value]) + " ", 1),
                    z[21] || (z[21] = g("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : dt("", !0),
                  (R(!0), A(ge, null, De(J.value, (at) => (R(), A("th", {
                    key: at.key,
                    class: "text-center weekview-header-label"
                  }, U(at.label), 1))), 128)),
                  g("th", {
                    class: "gutter-column",
                    style: vr({ width: v.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          g("div", {
            id: "scrollweekview",
            class: "scrollable",
            style: vr({ height: ee(60) + "px" })
          }, [
            g("table", lC, [
              g("tbody", null, [
                (R(!0), A(ge, null, De(Tt.value, (at) => (R(), A("tr", {
                  key: at,
                  "data-row": at
                }, [
                  j.value ? (R(), A("td", cC, U(at), 1)) : dt("", !0),
                  (R(!0), A(ge, null, De(J.value, (it) => (R(), A("td", {
                    key: it.key,
                    class: "datecell",
                    "data-date": it.key,
                    onDragover: z[12] || (z[12] = Ee(() => {
                    }, ["prevent"])),
                    onDrop: (Nt) => $e(Nt, it.key)
                  }, [
                    (R(!0), A(ge, null, De(jt(it.date, at), (Nt) => (R(), A("div", {
                      key: Nt.id || Nt.reference,
                      class: "card-month",
                      onClick: (Zt) => he(Nt),
                      onDragstart: (Zt) => Me(Zt, Nt, it.key)
                    }, [
                      We(fl, {
                        opplan: Nt,
                        mode: i.value,
                        calendarmode: T.value,
                        editable: e.editable,
                        dt: it,
                        "change-card": It
                      }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                    ], 40, pC))), 128))
                  ], 40, dC))), 128))
                ], 8, uC))), 128))
              ])
            ])
          ], 4)
        ])) : (R(), A("div", fC, [
          g("div", {
            id: "scrolldayview",
            class: "scrollable",
            style: vr({ height: ee(25) + "px" })
          }, [
            g("table", hC, [
              g("tbody", null, [
                (R(!0), A(ge, null, De(Tt.value, (at) => (R(), A("tr", {
                  key: at,
                  "data-row": at
                }, [
                  j.value ? (R(), A("td", gC, U(at), 1)) : dt("", !0),
                  g("td", {
                    class: "datecell",
                    "data-date": w(dl)(lt.value)
                  }, [
                    g("div", null, [
                      (R(!0), A(ge, null, De(jt(lt.value, at), (it) => (R(), A("div", {
                        key: it.id || it.reference,
                        class: "card-month",
                        onClick: (Nt) => he(it)
                      }, [
                        We(fl, {
                          opplan: it,
                          mode: i.value,
                          calendarmode: T.value,
                          editable: e.editable,
                          dt: { date: lt.value },
                          "change-card": It
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 8, yC))), 128))
                    ])
                  ], 8, bC)
                ], 8, mC))), 128))
              ])
            ])
          ], 4)
        ]))
      ]))
    ]));
  }
}, vC = {
  key: 0,
  id: "filterform"
}, wC = { class: "input-group d-inline-flex w-auto" }, kC = ["placeholder"], xC = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, EC = { class: "row" }, SC = {
  id: "save_undo",
  class: "col-auto"
}, CC = { class: "d-inline-block me-1" }, OC = {
  class: "btn btn-primary",
  disabled: "",
  id: "save"
}, DC = { class: "d-inline-block me-1" }, MC = {
  class: "btn btn-primary",
  disabled: "",
  id: "undo"
}, RC = ["value"], TC = ["name"], LC = { class: "dropdown d-inline" }, NC = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, AC = {
  class: "dropdown-menu",
  id: "actionsul"
}, PC = ["name"], $C = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, IC = {
  class: "btn-group me-1",
  role: "group"
}, FC = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "gridmode",
  name: "mode"
}, qC = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "kanbanmode",
  name: "mode"
}, zC = {
  class: "btn-group dropdown",
  "data-bs-placement": "top"
}, UC = { class: "dropdown-menu" }, jC = {
  class: "dropdown-item",
  id: "calendarmonth"
}, BC = { href: "#" }, HC = {
  class: "dropdown-item",
  id: "calendarweek"
}, VC = { href: "#" }, WC = {
  class: "dropdown-item",
  id: "calendarday"
}, YC = { href: "#" }, GC = { class: "d-inline-block" }, KC = { class: "d-inline-block" }, XC = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomin",
  "data-bs-placement": "top"
}, QC = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomout",
  "data-bs-placement": "top"
}, JC = { class: "row text-center" }, ZC = {
  id: "content-main",
  class: "col-md-12",
  style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
}, tO = { style: { "min-height": "120px" } }, eO = {
  key: 0,
  class: "text-center py-4"
}, nO = {
  key: 1,
  class: "alert alert-warning py-2 mt-2"
}, rO = {
  __name: "OperationPlanView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const n = (bt) => {
      const Mt = bt && bt.ui && bt.ui.debug_js ? "" : ".min";
      return [
        { src: `/static/common/src/preferencesService${Mt}.js` },
        { src: `/static/common/src/favoritesService${Mt}.js` },
        // The widget is an ES module build: as a module it keeps its top-level
        // bindings private (a classic script leaks them as globals).
        { src: "/static/input/main.js", module: !0 },
        { src: "/static/js/frepple-favoritedetails.min.js" }
      ];
    };
    function i(bt, Mt = !1) {
      return new Promise((ne, ke) => {
        if (document.querySelector(`script[data-spa-op="${bt}"]`)) {
          ne();
          return;
        }
        const se = document.createElement("script");
        Mt && (se.type = "module"), se.src = bt, se.dataset.spaOp = bt, se.onload = () => ne(), se.onerror = () => ke(new Error(`failed to load ${bt}`)), document.head.appendChild(se);
      });
    }
    function s({ meta: bt, origin: Mt, store: ne, t: ke }) {
      let Et = "table";
      const se = ye("table");
      let It = "duration", he = "asc", Me = null, $e = null, Te = !1;
      const ie = ye("idle"), be = ye(null), yt = ye(null);
      let z = 0;
      const at = bt.extra && bt.extra.proxied ? `/svc/${ne.database}/` : `${location.protocol}//${bt.extra && bt.extra.port}/`, it = bt.extra && bt.extra.token || "";
      let Nt = bt.filters || void 0, Zt = Nt;
      const Gt = bt.report || {}, Bt = bt.permissions || {}, Ft = !!(Gt.editable && Bt.haschangeperm);
      function L() {
        window.reportkey = bt.reportkey, Sp(bt), window.initialfilter = Nt, window.default_sort = bt.default_sort || "", window.currency = "", window.editable = Ft, window.service_url = at, window.svc_url = at, window.operationplanChanges = {}, window.isDataSaved = !1, window.mode = Et, window.service_token = it, window.groupingcfg = bt.extra && bt.extra.groupingcfg || null, window.groupBy = bt.extra && bt.extra.groupBy || null, window.default_operationplan_type = bt.extra && bt.extra.default_operationplan_type || null, window.language = ne.language, window.currentdate = bt.extra && bt.extra.currentdate, window.actions = {};
        for (const Wt of bt.actions || [])
          try {
            window.actions[Wt.name] = new Function(Wt.function);
          } catch {
          }
        let et = null;
        try {
          et = new URLSearchParams(Mt.search || "").get("mode");
        } catch {
        }
        et && [
          "table",
          "kanban",
          "calendarmonth",
          "calendarweek",
          "calendarday"
        ].includes(et) ? Et = et : (Et = bt.preferences && bt.preferences.mode || "table", Et === "gantt" && (Et = "table")), It = bt.preferences && bt.preferences.calendarmode || Gt.calendarmode || "duration", Me = bt.preferences && bt.preferences.grouping || null, he = bt.preferences && bt.preferences.groupingdir || "asc", window.mode = Et, se.value = Et;
      }
      function G(et, Wt) {
        return !et || !et.trim() ? Wt : new Function("return [" + et + "];")();
      }
      function nt() {
        const et = Mt.search && Mt.search.length > 0;
        return Mt.path + Mt.prefix + (Mt.search || "") + (et ? "&format=json" : "?format=json");
      }
      function kt(et) {
        for (const Wt of ["#gridmode", "#kanbanmode", "#calendarmode"])
          window.jQuery(Wt).removeClass("active");
        window.jQuery(`#${et}`).addClass("active");
      }
      function ae(et) {
        window.__spaOpMode = et;
      }
      let ue = [];
      function ce(et, Wt) {
        const Ot = document.getElementById("app"), de = { detail: Wt };
        if (ie.value === "ready" && Ot) {
          Ot.dispatchEvent(new CustomEvent(et, de));
          return;
        }
        ue.push({ name: et, payload: de });
      }
      function Le() {
        const et = document.getElementById("app");
        if (et)
          for (; ue.length; ) {
            const Wt = ue.shift();
            et.dispatchEvent(new CustomEvent(Wt.name, Wt.payload));
          }
      }
      function me(et, Wt) {
        ce("attemptModeChange", {
          mode: et,
          modeChangeFunction: Wt
        });
      }
      function gt(et, Wt) {
        window.preferences.height = Math.floor(
          window.jQuery("#content-main").height()
        ), Et = et, window.mode = et, window.preferences.mode = et, se.value = et, ce("setMode", { mode: et }), ae(et), kt(Wt), window.grid.saveColumnConfiguration();
      }
      function St() {
        const et = window.jQuery, Wt = et("#grid").jqGrid && et("#grid").jqGrid("getDataIDs") || [], Ot = window.upload.selectedReferences || [];
        return Ot.length === 0 ? window.upload.selectedRows = [] : window.upload.selectedRows = Wt.filter((de) => {
          const Z = et("#grid").getRowData(de);
          return Ot.includes(Z.operationplan__reference);
        }), window.upload.selectedRows;
      }
      window.getVisibleSelectedIds = St;
      function Oe(et, Wt, Ot) {
        const de = window.jQuery;
        de("#" + et).removeClass("edited").addClass("edited");
        const Z = Wt.includes("__") ? Wt.substring(Wt.lastIndexOf("__") + 2) : Wt;
        if (Z === "startdate" || Z === "enddate" || Z === "quantity" || Z === "quantity_completed" || Z === "remark" || Z === "status" && ["proposed", "approved", "confirmed", "completed", "closed"].indexOf(
          Ot
        ) > -1) {
          let ft = Z;
          const K = de("#grid").jqGrid("getGridParam", "colModel") || [];
          let tt = null;
          const Ht = "operationplan__" + Z;
          for (const Kt of K)
            if (Kt.name === Wt) {
              ft = Wt, tt = Wt;
              break;
            }
          if (!tt)
            for (const Kt of K) {
              if (Kt.name === Ht) {
                tt = Ht;
                break;
              }
              Kt.name === Z && (tt = Z);
            }
          tt && (ft = tt), de("#grid").jqGrid("setCell", et, ft, Ot, "dirty-cell"), de("#save, #undo").removeClass("btn-primary btn-danger").addClass("btn-danger").prop("disabled", !1);
        }
      }
      window.displayongrid = Oe;
      function xe(et, Wt) {
        const Ot = window.jQuery, de = Wt && Wt.height ? Wt.height() : Ot("#content-main").height();
        Ot("#grid").setGridWidth(Ot("#content-main").width()), Ot("#grid").setGridHeight(de - 60), Ot(".column-body").removeClass("d-none").css("height", de - 60);
      }
      window.setHeights = xe;
      function Pe() {
        const et = window.jQuery, Wt = {
          height: Math.floor(et("#content-main").height()),
          width: Math.floor(et("#fields").width() || 0),
          mode: Et,
          calendarmode: It,
          columns: window.preferences && window.preferences.columns || void 0,
          grouping: Me,
          groupingdir: he,
          detailwidth: Math.floor(et("#detailspanel").width() || 0),
          widgets: window.preferences && window.preferences.widgets !== void 0 ? window.preferences.widgets : void 0
        }, Ot = document.getElementById("app");
        if (Ot)
          try {
            const de = new CustomEvent("collect-preferences", { detail: Wt });
            Ot.dispatchEvent(de);
            const Z = de.detail;
            Z && typeof Z == "object" && Object.assign(Wt, Z);
          } catch (de) {
            console.warn("Failed to collect preferences from Vue", de);
          }
        return Wt;
      }
      window.extraPreference = Pe;
      function Ie(et) {
        return Zt = et, Nt = et, !!(window.preferences && window.preferences.mode === "kanban" || window.preferences && window.preferences.mode && window.preferences.mode.startsWith("calendar"));
      }
      window.extraSearchUpdate = Ie;
      function on() {
        const et = window.jQuery;
        if (Et === "kanban" || String(Et).startsWith("calendar")) {
          Nt = Zt;
          return;
        }
        const Wt = et("#grid").getChangedCells("dirty");
        for (const Ot of Wt) {
          const de = et("#grid").jqGrid(
            "getCell",
            Ot.id,
            "operationplan__reference"
          );
          de && (Ot.operationplan__reference = de);
        }
        return Wt;
      }
      window.getDirtyData = on;
      function Qn(et, Wt) {
        const Ot = window.jQuery;
        Ot.ajax({
          url: at + "operationplan/",
          data: JSON.stringify(et),
          type: "POST",
          headers: { Authorization: "Bearer " + it },
          contentType: "application/json",
          success: function() {
            ce("triggerUndo", { execute: "undo" }), window.upload.undo(), Ot("#save i").addClass("hidden"), Ot(".ng-dirty").removeClass("ng-dirty"), typeof Wt < "u" && Wt(), window.isDataSaved = !0, Et === "table" && Ot("#grid").jqGrid("setGridParam", { datatype: "json" }).trigger("reloadGrid");
          },
          error: window.ajaxerror
        }), window.operationplanChanges = {};
      }
      window.saveData = Qn;
      function Vn() {
        const et = window.jQuery, Wt = Gt.editable && Gt.multiselect && !bt.is_popup && Bt.hasaddperm, Ot = {
          url: nt(),
          datatype: Et === "table" ? "json" : "local",
          jsonReader: { repeatitems: !1 },
          colModel: G(bt.colmodel, []),
          rowNum: bt.pagesize,
          rowList: [
            `${bt.pagesize}:${bt.pagesize}`,
            `${5 * bt.pagesize}:${5 * bt.pagesize}`,
            `${10 * bt.pagesize}:${10 * bt.pagesize}`,
            `9999999:${ke("All")}`
          ],
          autoencode: !0,
          pager: "#gridpager",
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
          sortorder: bt.sord,
          sortname: bt.sidx,
          page: bt.page,
          hidegrid: !1,
          scrollRows: !0,
          onSortCol: () => window.grid.saveColumnConfiguration(),
          onPaging: (de) => window.grid.saveColumnConfiguration(de),
          resizeStop: () => window.grid.saveColumnConfiguration(),
          autowidth: !0,
          shrinkToFit: !1,
          height: Gt.height ? Gt.height : Math.max(
            150,
            et(window).height() - et("#grid").offset().top - (Gt.heightmargin || 85)
          ),
          onSelectRow: function(de, Z) {
            const ft = et("#grid").getRowData(de), K = ft.operationplan__reference ? ft.operationplan__reference : de, Ht = (et("#grid").jqGrid("getGridParam", "selarrrow") || []).filter((re) => String(re) !== "cb"), Kt = Ht.map((re) => {
              const we = et("#grid").getRowData(re);
              return we && we.operationplan__reference ? we.operationplan__reference : re;
            });
            ce("singleSelect", {
              execute: "displayInfo",
              reference: K,
              status: Z,
              selectedRows: Ht,
              selectedReferences: Kt
            }), window.upload.selectedRows = Ht, window.upload.selectedReferences = Kt;
          },
          onSelectAll: function(de, Z) {
            ce("allSelect", {
              execute: "displayInfo",
              status: Z,
              selectedRows: de
            }), et("#actions1").prop("disabled", !Z);
            const ft = et("#grid").jqGrid("getGridParam", "selarrrow") || [];
            window.upload.selectedRows = ft.filter((K) => K.id !== "cb"), window.upload.selectedReferences = window.upload.selectedRows.map(
              (K) => et("#grid").getRowData(K).operationplan__reference || K
            );
          },
          afterSaveCell: function(de, Z, ft) {
            const K = et("#grid").getRowData(de), tt = K.operationplan__reference ? K.operationplan__reference : de;
            ce("displayonpanel", {
              rowid: de,
              reference: tt,
              field: Z,
              value: ft
            }), window.isDataSaved = !1;
          },
          multiboxonly: !1,
          loadComplete: function(de) {
            sr();
          }
        };
        return Ft && (Ot.cellEdit = !0, Ot.cellsubmit = "clientArray", Ot.editurl = Mt.path + Mt.prefix, Ot.afterEditCell = window.grid.afterEditCell, Ot.beforeSaveCell = window.upload.select), Wt && (Ot.multiselect = !0, Ot.noCellSelection = !0, Ot.formatCell = function(de, Z, ft, K, tt) {
          return window.editrow = K, window.editcol = tt, ft;
        }), bt.filters && (Ot.postData = { filters: JSON.stringify(bt.filters) }), Ot;
      }
      function sr(et) {
        const Wt = window.jQuery, Ot = St(), de = Object.keys(window.operationplanChanges || {});
        if (de.length > 0) {
          for (const K of de)
            if (Ot.includes(K))
              for (const tt of Object.keys(
                window.operationplanChanges[K]
              ))
                try {
                  const Ht = Wt("#grid").jqGrid("getGridParam", "selarrrow") || [];
                  let Kt = K;
                  const re = Ht.find(
                    (we) => String(we) === String(K) || Wt("#grid").jqGrid(
                      "getCell",
                      we,
                      "operationplan__reference"
                    ) === K
                  );
                  re && (Kt = re), Oe(
                    Kt,
                    tt,
                    window.operationplanChanges[K][tt]
                  );
                } catch {
                }
        }
        Wt("#curerror").html(""), St().forEach(
          (K) => Wt("#grid").jqGrid("setSelection", K, !1)
        );
        const Z = St()[0];
        Z && Wt("#" + Z).length && Wt("#grid").closest(".ui-jqgrid-bdiv").scrollTop(Wt("#" + Z).position().top);
        const ft = St()[0];
        if (St().length === 1) {
          const K = Wt("#grid").getRowData(ft), tt = K.operationplan__reference ? K.operationplan__reference : ft;
          ce("displayonpanel", K), ce("singleSelect", {
            execute: "displayInfo",
            reference: tt,
            selectedRows: [ft],
            selectedReferences: [tt]
          });
        } else if (St().length > 1) {
          const K = [];
          for (const tt of St())
            K.push(Wt("#grid").getRowData(tt));
          ce("processAggregatedInfo", {
            selectiondata: K,
            colModel: Wt("#grid").jqGrid("getGridParam", "colModel")
          });
        } else
          ce("allSelect", {
            execute: "displayInfo",
            status: !1,
            selectedRows: []
          });
      }
      function vn() {
        const et = window.jQuery;
        et("#grid").jqGrid(Vn()), Gt.frozenColumns > 0 && et("#grid").jqGrid("setFrozenColumns"), Ft && et("th").bindFirst("click", window.upload.validateSort), bt.filters && window.grid.getFilterGroup(
          et("#grid"),
          bt.filters,
          !0,
          et("#curfilter")
        ), et("#grid").jqGrid("setGridParam", { singleSelectClickMode: "selectonly" });
      }
      function Yt() {
        return window.kanban_card_template ? (window.kanban_card_template_promise = Promise.resolve(
          window.kanban_card_template
        ), window.kanban_card_template_promise) : (window.kanban_card_template_promise = fetch(
          `${ne.prefix}/input/kanbancard.html/`,
          {
            credentials: "same-origin"
          }
        ).then((et) => et.ok ? et.text() : "").then((et) => {
          const Wt = et.replace(/\{%\s*verbatim\s*%\}/g, "").replace(/\{%\s*endverbatim\s*%\}/g, "");
          return window.kanban_card_template = Wt, Wt;
        }).catch(() => ""), window.kanban_card_template_promise);
      }
      async function Lt() {
        const et = window.jQuery;
        if (Te || !et) return;
        Te = !0;
        const Wt = ++z;
        L(), await Yt(), ie.value = "loading", be.value = null;
        try {
          await Promise.all(
            n(ne).map((Ot) => i(Ot.src, Ot.module))
          );
        } catch (Ot) {
          if (Wt !== z) return;
          ie.value = "error", be.value = Ot && Ot.message || String(Ot), Te = !1;
          return;
        }
        if (Wt === z) {
          try {
            await hd(Hf, Vf, {
              target: document.getElementById("app")
            });
          } catch (Ot) {
            if (Wt !== z) return;
            ie.value = "error", be.value = Ot && Ot.message || "Detail panel failed to load", Te = !1;
            return;
          }
          if (Wt === z) {
            if (ie.value = "ready", be.value = null, Le(), vn(), window.preferences && window.preferences.height) {
              const Ot = Math.max(150, Math.floor(window.preferences.height));
              et("#content-main").css("height", Ot + "px"), yt.value = Ot, setTimeout(xe, 100);
            } else
              yt.value = Math.max(150, et("#content-main").height() || 220);
            Xe(), kt(
              Et === "table" ? "gridmode" : Et === "kanban" ? "kanbanmode" : "calendarmode"
            ), ae(Et);
            try {
              const Ot = document.getElementById("resize-handle"), de = document.getElementById("content-main");
              if (Ot && de) {
                let Z = !1, ft = 0, K = 0;
                const tt = (re) => {
                  if (!Z) return;
                  const we = Math.max(150, K + (re.clientY - ft));
                  de.style.height = we + "px", yt.value = we, xe();
                }, Ht = () => {
                  Z && (Z = !1, typeof window.preferences < "u" && (window.preferences.height = Math.floor(
                    de.getBoundingClientRect().height
                  )), yt.value = Math.floor(
                    de.getBoundingClientRect().height
                  ), window.grid && typeof window.grid.saveColumnConfiguration == "function" && window.grid.saveColumnConfiguration(), window.removeEventListener("pointermove", tt), window.removeEventListener("pointerup", Ht));
                }, Kt = (re) => {
                  Z = !0, ft = re.clientY, K = de.getBoundingClientRect().height;
                  try {
                    re.target.setPointerCapture(re.pointerId);
                  } catch {
                  }
                  window.addEventListener("pointermove", tt), window.addEventListener("pointerup", Ht);
                };
                Ot.addEventListener("pointerdown", Kt), window.__opPlanResizeCleanup = () => {
                  Ot.removeEventListener("pointerdown", Kt), window.removeEventListener("pointermove", tt), window.removeEventListener("pointerup", Ht);
                };
              }
            } catch (Ot) {
              console.warn("Failed to bind resizable", Ot);
            }
            window.addEventListener("resize", fn);
          }
        }
      }
      function oe(et) {
        return String(et).startsWith("calendar");
      }
      function Xe() {
        const et = window.jQuery;
        et("#gridmode").off("click").on(
          "click",
          () => me("table", () => gt("table", "gridmode"))
        ), et("#kanbanmode").off("click").on(
          "click",
          () => me("kanban", () => gt("kanban", "kanbanmode"))
        ), et("#calendarmonth").off("click").on(
          "click",
          () => me(
            "calendarmonth",
            () => gt("calendarmonth", "calendarmode")
          )
        ), et("#calendarweek").off("click").on(
          "click",
          () => me(
            "calendarweek",
            () => gt("calendarweek", "calendarmode")
          )
        ), et("#calendarday").off("click").on(
          "click",
          () => me(
            "calendarday",
            () => gt("calendarday", "calendarmode")
          )
        ), et("#save").off("click").on("click", (Wt) => {
          Wt.stopImmediatePropagation(), Et === "kanban" ? ce("triggerSave", { execute: "triggerSave" }) : oe(Et) ? pE() && (et("#save i").removeClass("d-none").addClass("d-inline"), window.saveData(dE(), () => {
            kp(), et("#save i").addClass("d-none"), et("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload"));
          })) : window.upload.save();
        }), et("#undo").off("click").on("click", () => {
          if (oe(Et)) {
            kp(), et("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload")), ce("triggerUndo", { execute: "undo" });
            return;
          }
          ce("triggerUndo", { execute: "undo" }), window.upload.undo();
        }), et("#actionsul li a, button#actions1").off("click").on("click", function(Wt) {
          let Ot = et(this).attr("name") || et(this).prop("name");
          Ot || (Ot = et(this).parent().attr("name") || et(this).parent().prop("name")), !Ot && et("#actions").length && (Ot = et("#actions").val()), (Et === "kanban" || String(Et).startsWith("calendar")) && Ot === "erp_incr_export" ? ce("triggerERPExport", { mode: Et }) : Ot && (ce("refreshStatus", {
            execute: "refreshStatus",
            status: Ot
          }), Et === "table" && (et("#actions1 span").text(et(this).text()), et("#actions").val(Ot), window.grid.runAction(Ot))), Wt.stopImmediatePropagation(), Wt.preventDefault();
        }), et("#zoomin").on("click", () => window.zoom && window.zoom(0.5)), et("#zoomout").on("click", () => window.zoom && window.zoom(2));
      }
      function fn() {
        const et = window.jQuery;
        if (Et === "kanban" || String(Et).startsWith("calendar")) {
          const Wt = et("#workarea").width() - et("#detailspanel").width() - et("#resize-handle").parent().width();
          et("#grid").setGridWidth(Wt), et("#kanban").css("width", Wt - 25);
        } else Et === "table" && et("#grid").setGridWidth(et("#content-main").width());
      }
      async function Ge() {
        const et = window.jQuery;
        if (++z, ie.value = "idle", ue = [], !!et) {
          window.removeEventListener("resize", fn), clearTimeout($e);
          try {
            await hd(Wf, Yf, {}, 2e3);
          } catch {
          }
          try {
            typeof window.__opPlanResizeCleanup == "function" && window.__opPlanResizeCleanup(), delete window.__opPlanResizeCleanup;
          } catch {
          }
          try {
            et("#content-main").off(".rsz");
          } catch {
          }
          try {
            et("#grid").data("jqGrid") && et("#grid").jqGrid("GridDestroy");
          } catch {
          }
          window.extraPreference && delete window.extraPreference, window.extraSearchUpdate && delete window.extraSearchUpdate, window.setHeights && delete window.setHeights, window.reportkey = void 0, Te = !1;
        }
      }
      return {
        init: Lt,
        destroy: Ge,
        mode: se,
        editable: Ft,
        getDirtyData: on,
        widgetStatus: ie,
        widgetError: be,
        contentHeight: yt
      };
    }
    const d = e, h = a0(), m = pa(), y = ye(0), v = zt(() => d.meta.report || {}), S = zt(() => d.meta.permissions || {}), C = zt(() => d.meta.actions || []), F = zt(
      () => !!(v.value.editable && S.value.haschangeperm)
    ), k = zt(() => h.path), j = s({
      meta: d.meta,
      origin: { path: d.origin, prefix: "", search: d.search },
      store: m,
      t: pe
    }), H = j.contentHeight, T = j.mode, V = j.widgetStatus, D = zt(
      () => String(T.value).startsWith("calendar")
    ), M = zt(() => T.value === "calendarweek" ? "week" : T.value === "calendarday" ? "day" : "month");
    Kn(
      () => Object.keys(zo.dirty).length,
      (bt) => {
        const Mt = document.getElementById("save"), ne = document.getElementById("undo");
        Mt && (bt > 0 ? (Mt.classList.remove("btn-primary"), Mt.classList.add("btn-danger"), Mt.disabled = !1, ne && (ne.classList.remove("btn-primary"), ne.classList.add("btn-danger"), ne.disabled = !1)) : (Mt.classList.add("btn-primary"), Mt.classList.remove("btn-danger"), Mt.disabled = !0, ne && (ne.classList.add("btn-primary"), ne.classList.remove("btn-danger"), ne.disabled = !0)));
      }
    );
    function Q() {
      y.value += 1;
    }
    function X(bt) {
      window.grid.showFieldList(bt.target);
    }
    function lt(bt) {
      window.grid.keyDownSearch(bt);
    }
    function vt() {
      window.grid.showFilter();
    }
    function J() {
      window.grid.resetFilter();
    }
    function $t() {
      window.grid.showBucket();
    }
    function _t() {
      window.grid.showExport(!0, d.meta.scenario_permissions);
    }
    function Tt() {
      window.grid.showCustomize(!1);
    }
    function jt() {
      j.init().catch(() => {
      });
    }
    function te() {
      window.import_show("", void 0, !0);
    }
    function ee() {
      const bt = d.meta.model;
      bt && (window.location.href = `${m.prefix}/data/${bt.app_label}/${bt.model_name}/add/`);
    }
    function pt() {
      const bt = document.getElementById("app");
      bt ? bt.dispatchEvent(new CustomEvent("triggerCopy")) : window.grid.showCopy();
    }
    function ve() {
      const bt = d.meta.model, Mt = bt ? `${m.prefix}/data/${bt.app_label}/${bt.model_name}/` : "", ne = document.getElementById("app");
      ne ? ne.dispatchEvent(new CustomEvent("triggerDelete", { detail: { url: Mt } })) : window.grid.showDelete(Mt);
    }
    return bo(async () => {
      await uo(), await j.init(), window.addEventListener("spa-board-reload", Q);
    }), $l(() => {
      window.removeEventListener("spa-board-reload", Q), j.destroy();
    }), (bt, Mt) => {
      const ne = ya("tooltip");
      return R(), A("div", null, [
        We(w(n0), { meta: e.meta }, {
          filter: an(() => [
            Mt[3] || (Mt[3] = Ut(" ", -1)),
            v.value.filterable ? (R(), A("span", vC, [
              Mt[1] || (Mt[1] = g("span", { id: "curfilter" }, null, -1)),
              Mt[2] || (Mt[2] = Ut("   ", -1)),
              g("div", wC, [
                g("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: w(pe)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: X,
                  onKeydown: lt
                }, null, 40, kC),
                Ce((R(), A("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: vt
                }, [...Mt[0] || (Mt[0] = [
                  g("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [ne, w(pe)("Filter editor")]
                ])
              ]),
              Ce((R(), A("div", xC, [
                g("div", { class: "ms-1" }, [
                  g("i", {
                    id: "resetfilter",
                    onClick: J,
                    class: "fa fa-times fs-6 d-none"
                  })
                ])
              ])), [
                [ne, w(Ve)(w(pe)("clear filters"))]
              ])
            ])) : dt("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        g("div", EC, [
          g("div", SC, [
            !e.meta.is_popup && v.value.editable && S.value.haschangeperm ? (R(), A(ge, { key: 0 }, [
              Ce((R(), A("span", CC, [
                g("button", OC, [
                  Mt[4] || (Mt[4] = g("i", { class: "fa fa-spinner fa-spin d-none" }, null, -1)),
                  Ut(" " + U(w(Ve)(w(pe)("Save"))), 1)
                ])
              ])), [
                [ne, w(Ve)(w(pe)("save changes"))]
              ]),
              Ce((R(), A("span", DC, [
                g("button", MC, U(w(Ve)(w(pe)("Undo"))), 1)
              ])), [
                [ne, w(Ve)(w(pe)("undo changes"))]
              ]),
              C.value.length ? (R(), A(ge, { key: 0 }, [
                C.value.length === 1 ? (R(), A(ge, { key: 0 }, [
                  g("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: C.value[0].name
                  }, null, 8, RC),
                  g("button", {
                    class: "btn btn-primary me-1",
                    disabled: "",
                    id: "actions1",
                    name: C.value[0].name
                  }, U(w(Ve)(C.value[0].label)), 9, TC)
                ], 64)) : (R(), A(ge, { key: 1 }, [
                  Mt[5] || (Mt[5] = g("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  g("div", LC, [
                    g("button", NC, [
                      g("span", null, U(w(Ve)(w(pe)("select action"))), 1)
                    ]),
                    g("ul", AC, [
                      (R(!0), A(ge, null, De(C.value, (ke) => (R(), A("li", {
                        key: ke.name
                      }, [
                        g("a", {
                          class: "dropdown-item",
                          name: ke.name
                        }, U(w(Ve)(ke.label)), 9, PC)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : dt("", !0)
            ], 64)) : dt("", !0)
          ]),
          g("div", $C, [
            g("div", IC, [
              Ce((R(), A("button", FC, [...Mt[6] || (Mt[6] = [
                g("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [ne, w(Ve)(w(pe)("display table"))]
              ]),
              Ce((R(), A("button", qC, [...Mt[7] || (Mt[7] = [
                g("span", {
                  class: "fa fa-columns fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [ne, w(Ve)(w(pe)("display kanban cards"))]
              ]),
              Ce((R(), A("div", zC, [
                Mt[8] || (Mt[8] = g("button", {
                  type: "button",
                  id: "calendarmode",
                  name: "mode",
                  class: "btn btn-sm btn-primary dropdown-toggle",
                  "data-bs-toggle": "dropdown",
                  "aria-haspopup": "true",
                  "aria-expanded": "false"
                }, [
                  g("span", { class: "fa fa-calendar-o" }),
                  g("span", { class: "caret" })
                ], -1)),
                g("ul", UC, [
                  g("li", jC, [
                    g("a", BC, U(w(Ve)(w(pe)("month"))), 1)
                  ]),
                  g("li", HC, [
                    g("a", VC, U(w(Ve)(w(pe)("week"))), 1)
                  ]),
                  g("li", WC, [
                    g("a", YC, U(w(Ve)(w(pe)("day"))), 1)
                  ])
                ])
              ])), [
                [ne, w(Ve)(w(pe)("display calendar"))]
              ])
            ]),
            S.value.hasaddperm ? Ce((R(), A("button", {
              key: 0,
              class: "btn btn-sm btn-primary me-1",
              onClick: ee,
              "data-bs-placement": "top"
            }, [...Mt[9] || (Mt[9] = [
              g("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [ne, w(pe)("Create new object")]
            ]) : dt("", !0),
            Ce((R(), A("span", GC, [
              S.value.hasaddperm && !e.meta.is_popup && v.value.canDuplicate ? (R(), A("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "copy_selected",
                onClick: pt,
                "data-bs-placement": "top"
              }, [...Mt[10] || (Mt[10] = [
                g("span", { class: "fa fa-copy" }, null, -1)
              ])])) : dt("", !0)
            ])), [
              [ne, w(Ve)(w(pe)("Copy selected objects"))]
            ]),
            Ce((R(), A("span", KC, [
              S.value.hasdeleteperm && !e.meta.is_popup ? (R(), A("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "delete_selected",
                onClick: ve,
                "data-bs-placement": "top"
              }, [...Mt[11] || (Mt[11] = [
                g("span", { class: "fa fa-minus" }, null, -1)
              ])])) : dt("", !0)
            ])), [
              [ne, w(Ve)(w(pe)("Delete selected objects"))]
            ]),
            v.value.hasTimeBuckets ? Ce((R(), A("button", {
              key: 1,
              class: "btn btn-sm btn-primary me-1",
              onClick: $t,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...Mt[12] || (Mt[12] = [
              g("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [ne, w(Ve)(w(pe)("set time horizon"))]
            ]) : dt("", !0),
            Ce((R(), A("button", XC, [...Mt[13] || (Mt[13] = [
              g("span", { class: "fa fa-search-plus" }, null, -1)
            ])])), [
              [ne, w(Ve)(w(pe)("Zoom in"))]
            ]),
            Ce((R(), A("button", QC, [...Mt[14] || (Mt[14] = [
              g("span", { class: "fa fa-search-minus" }, null, -1)
            ])])), [
              [ne, w(Ve)(w(pe)("Zoom out"))]
            ]),
            S.value.hasaddperm ? Ce((R(), A("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: te
            }, [...Mt[15] || (Mt[15] = [
              g("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [ne, w(Ve)(w(pe)("Import CSV or Excel file"))]
            ]) : dt("", !0),
            Ce((R(), A("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: _t,
              "data-bs-placement": "top"
            }, [...Mt[16] || (Mt[16] = [
              g("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [ne, w(Ve)(w(pe)("export as CSV or Excel file"))]
            ]),
            Ce((R(), A("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: Tt,
              "data-bs-placement": "top"
            }, [...Mt[17] || (Mt[17] = [
              g("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [ne, w(Ve)(w(pe)("customize"))]
            ])
          ])
        ]),
        g("div", null, [
          g("div", JC, [
            g("div", ZC, [
              g("div", {
                id: "tablemode",
                class: Se({ "d-none": w(T) !== "table" })
              }, [...Mt[18] || (Mt[18] = [
                g("table", {
                  id: "grid",
                  class: "table table-striped",
                  style: { "background-color": "white" }
                }, null, -1),
                g("div", { id: "gridpager" }, null, -1)
              ])], 2),
              g("div", {
                id: "calendar",
                class: Se(["col-md-12", { "d-none": !D.value }])
              }, [
                D.value ? (R(), zn(_C, {
                  key: "cal-" + y.value,
                  height: w(H),
                  "report-path": k.value,
                  search: e.search,
                  "calendar-mode": M.value,
                  "anchor-date": e.meta.current_date,
                  "default-calendarmode": v.value.calendarmode,
                  "horizon-start": e.meta.report_startdate,
                  "horizon-end": e.meta.report_enddate,
                  editable: F.value,
                  store: w(m)
                }, null, 8, ["height", "report-path", "search", "calendar-mode", "anchor-date", "default-calendarmode", "horizon-start", "horizon-end", "editable", "store"])) : dt("", !0)
              ], 2),
              g("div", {
                id: "kanban",
                class: Se(["row", { "d-none": w(T) !== "kanban" }])
              }, null, 2)
            ])
          ]),
          Mt[19] || (Mt[19] = Qg('<div class="row" style="text-align:center;"><div class="col"><span id="resize-handle" class="fa fa-bars handle" style="display:inline-block;touch-action:none;cursor:ns-resize;"></span></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
        ]),
        g("div", tO, [
          w(V) === "loading" ? (R(), A("div", eO, [...Mt[20] || (Mt[20] = [
            g("div", {
              class: "spinner-border",
              role: "status",
              "aria-hidden": "true"
            }, null, -1)
          ])])) : w(V) === "error" ? (R(), A("div", nO, [
            Mt[21] || (Mt[21] = Ut(" Detail panel failed to load ", -1)),
            g("button", {
              class: "btn btn-sm btn-outline-secondary ms-2",
              type: "button",
              onClick: jt
            }, " Retry ")
          ])) : dt("", !0),
          Mt[22] || (Mt[22] = g("div", { id: "app" }, null, -1))
        ]),
        Mt[23] || (Mt[23] = g("div", {
          id: "popup",
          class: "modal fade in",
          role: "dialog",
          style: { "z-index": "10000" }
        }, null, -1))
      ]);
    };
  }
}, oO = {
  key: 0,
  class: "text-center mt-5"
}, aO = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, iO = {
  __name: "OperationPlanReportView",
  setup(e) {
    const { meta: n, loading: i, error: s, isNotFound: d, reload: h, origin: m, search: y } = Fl(["operationplan"]);
    return (v, S) => (R(), A("div", null, [
      w(i) ? (R(), A("div", oO, [...S[1] || (S[1] = [
        g("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : w(d) ? (R(), zn(w(ql), { key: 1 })) : w(s) ? (R(), A("div", aO, [
        Ut(U(w(pe)("Failed to load this report.")) + " ", 1),
        g("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: S[0] || (S[0] = Ee((...C) => w(h) && w(h)(...C), ["prevent"]))
        }, U(w(pe)("Retry")), 1)
      ])) : w(n) ? (R(), zn(rO, {
        key: 3,
        meta: w(n),
        origin: w(m),
        search: w(y)
      }, null, 8, ["meta", "origin", "search"])) : dt("", !0)
    ]));
  }
}, sO = { class: "row" }, lO = { class: "row" }, uO = { key: 0 }, cO = {
  class: "row mt-1 gy-3 align-items-center flex-wrap justify-content-evenly",
  style: { "max-width": "1400px" }
}, dO = { class: "col-auto d-flex align-items-center" }, pO = { class: "d-inline-block me-3" }, fO = ["disabled"], hO = { class: "d-inline-block me-2" }, mO = { class: "mt-1 help-block" }, gO = { class: "d-inline-block me-2" }, bO = { class: "mt-1 help-block" }, yO = { class: "d-inline-block me-2" }, _O = { class: "mt-1 help-block" }, vO = { class: "col-auto d-flex align-items-center" }, wO = ["id", "onUpdate:modelValue"], kO = { class: "mt-1 help-block" }, xO = { class: "col-auto d-flex align-items-center" }, EO = { class: "d-inline-block ms-2 me-2" }, SO = { class: "mt-1 help-block" }, CO = { class: "d-inline-block" }, OO = { class: "mt-1 help-block" }, DO = {
  __name: "CalendarDetailView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    function n({
      t: _t = (ee) => ee,
      onViewChange: Tt = null,
      d3: jt = null,
      graph: te = null
    } = {}) {
      let ee = [], pt = /* @__PURE__ */ new Date(), ve = /* @__PURE__ */ new Date(), bt = /* @__PURE__ */ new Date(), Mt = /* @__PURE__ */ new Date(), ne = 0, ke = 0, Et = null, se = null, It = null, he = null, Me = null, $e = null, Te = null, ie = null, be = null;
      function yt(nt) {
        var ae, ue, ce;
        const kt = nt === "focus" ? ie : be;
        if (kt) {
          if (kt.nodeType === 1) {
            if ((ae = kt.matches) != null && ae.call(
              kt,
              "#focusgraph,#contextgraph,[data-d3-focus],[data-d3-context]"
            ))
              return kt;
            const Le = nt === "focus" ? "#focusgraph,[data-d3-focus]" : "#contextgraph,[data-d3-context]", me = (ue = kt.querySelector) == null ? void 0 : ue.call(kt, Le);
            return me || kt;
          }
          if (typeof kt == "object" && ((ce = kt.el) == null ? void 0 : ce.nodeType) === 1) return kt.el;
        }
        return typeof document < "u" ? document.getElementById(
          nt === "focus" ? "focusgraph" : "contextgraph"
        ) : null;
      }
      const z = () => yt("context"), at = () => yt("focus"), it = (nt) => nt ? nt.clientWidth : 0, Nt = (nt) => nt ? nt.clientHeight : 0, Zt = (nt) => {
        nt && (nt.innerHTML = "");
      };
      function Gt() {
        for (const nt of ee)
          nt[0] = new Date(nt[0]), nt[1] = new Date(nt[1]), Et || (Et = nt[0]), se = nt[1], nt[3] < ne && (ne = nt[3]), nt[3] > ke && (ke = nt[3]), nt[5] < ne && (ne = nt[5]), nt[5] > ke && (ke = nt[5]);
      }
      function Bt() {
        Tt && Tt(bt, Mt);
      }
      function Ft() {
        const nt = jt;
        if (!nt || !nt.scale || typeof nt.scale.linear != "function") return;
        const kt = z(), ae = it(kt), ue = Nt(kt);
        Zt(kt);
        const ce = nt.select(kt).append("svg").attr("width", ae).attr("height", ue), Le = nt.scale.linear().rangeRound([50, ae]).domain([Et, se]), me = nt.scale.linear().rangeRound([0, ue]).domain([ke, ne]), gt = [];
        let St = null, Oe = 0;
        for (const Ie of ee) {
          St === null && (gt.push([Le(bt), me(0)]), St = me(Ie[5]), gt.push([Le(bt), St]));
          const on = Le(Ie[1]);
          gt.push([on, St !== null ? St : me(ne)]), St = me(Ie[3]), gt.push([on, St]), Oe = on;
        }
        gt.push([Oe, me(0)]), gt.push([Le(pt), me(0)]);
        const xe = nt.svg.line().x((Ie) => Ie[0]).y((Ie) => Ie[1]);
        ce.append("svg:path").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("stroke-width", 0).attr("d", xe(gt)), It = nt.svg.brush().x(Le).extent([bt, Mt]).on("brush", function() {
          if (It.empty())
            bt = new Date(pt.getTime()), Mt = new Date(ve.getTime());
          else {
            const Ie = It.extent();
            bt = new Date(Ie[0]), Mt = new Date(Ie[1]);
          }
          Bt(), L();
        });
        const Pe = ce.append("g").call(It);
        Pe.selectAll(".extent").attr("x", Le(bt)).attr("width", Le(Mt) - Le(bt)).attr("y", ue / 4).attr("fill", "gray").attr("opacity", 0.4).attr("height", ue / 2), Pe.selectAll(".resize").append("rect").attr("width", 4).attr("fill", "gray").attr("transform", "translate(-2," + ue / 4 + ")").attr("rx", 2).attr("ry", 2).attr("height", ue / 2);
      }
      function L(nt = null) {
        const kt = jt;
        if (!kt || !kt.scale || typeof kt.scale.linear != "function") return;
        const ae = at(), ue = it(ae), ce = Nt(ae), Le = te;
        let me = nt;
        if (!me && typeof window < "u" && window.jQuery)
          try {
            me = window.jQuery("#grid").jqGrid("getGridParam", "selarrrow") || [];
          } catch {
            me = [];
          }
        me = me || [], Zt(ae);
        const gt = kt.select(ae).append("svg").attr("width", ue).attr("height", ce).append("g").attr("transform", "translate(50,10)");
        gt.append("defs").append("clipPath").attr("id", "clip").append("rect").attr("width", ue - 50).attr("height", ce);
        const St = kt.scale.linear().rangeRound([0, ue - 50]).domain([bt, Mt]), Oe = kt.scale.linear().rangeRound([0, ce - 30]).domain([ke, ne]), xe = [];
        let Pe = null, Ie = 0;
        for (const Lt of ee) {
          const oe = St(Lt[1]);
          Pe === null && (xe.push([St(bt), Oe(0)]), Pe = Oe(Lt[5]), xe.push([St(bt), Pe])), xe.push([oe, Pe !== null ? Pe : Oe(ne)]), Pe = Oe(Lt[3]), xe.push([oe, Pe]), Ie = oe;
        }
        xe.push([Ie, Oe(0)]), xe.push([St(bt), Oe(0)]);
        const on = kt.svg.line().x((Lt) => Lt[0]).y((Lt) => Lt[1]);
        gt.append("svg:path").attr("stroke", "#E68BBA00").attr("stroke-width", 0).attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("clip-path", "url(#clip)").attr("d", on(xe)), gt.selectAll("g").data(ee).enter().append("rect").filter((Lt) => Lt[1] >= bt && Lt[0] <= Mt).attr("x", (Lt) => St(Lt[0])).attr("width", (Lt) => St(Lt[1]) - St(Lt[0])).attr("y", 0).attr("fill", "black").attr("height", ce - 20).attr("opacity", (Lt) => me.includes("" + Lt[4]) ? 0.2 : 0).attr("clip-path", "url(#clip)").on("mouseenter", function(Lt) {
          if (typeof window < "u" && window.jQuery)
            try {
              window.jQuery("#grid").jqGrid("resetSelection"), Lt[4] && window.jQuery("#grid").jqGrid("setSelection", Lt[4], !1);
            } catch {
            }
          const oe = typeof window < "u" && window.gettext || ((Wt) => Wt), Xe = typeof window < "u" ? window.datetimeformat : void 0, fn = typeof window < "u" ? window.moment : null, Ge = (Wt) => fn ? fn(Wt).format(Xe) : String(Wt), et = typeof window < "u" && window.interpolate || ((Wt, Ot) => Ot.reduce((de, Z) => de.replace("%s", Z), Wt));
          Lt[4] ? Le && Le.showTooltip(
            et(
              oe(
                "Between %s<br>and %s<br>the entry %s<br>sets value %s"
              ),
              [Ge(Lt[0]), Ge(Lt[1]), Lt[4], Lt[5]]
            )
          ) : Le && Le.showTooltip(
            et(
              oe("Between %s<br>and %s<br>the default value %s is set"),
              [Ge(Lt[0]), Ge(Lt[1]), Lt[5]]
            )
          );
        }).on("mouseleave", () => Le && Le.hideTooltip()).on("mousemove", () => Le && Le.moveTooltip());
        const Qn = kt.svg.axis().scale(Oe).orient("left").ticks(4).tickFormat(kt.format("s"));
        gt.append("g").attr("class", "y axis").call(Qn);
        const Vn = [], sr = Math.max((Mt - bt) / 10, 864e5);
        let vn = new Date(bt.getTime() + 864e5);
        for (; vn < Mt; )
          vn = new Date(vn.getFullYear(), vn.getMonth(), vn.getDate()), Vn.push(vn), vn = new Date(vn.getTime() + sr);
        const Yt = kt.svg.axis().scale(St).orient("bottom").tickValues(Vn).tickFormat((Lt) => {
          const oe = typeof window < "u" ? window.moment : null;
          return oe ? oe(new Date(Lt)).format(
            typeof window < "u" ? window.dateformat : void 0
          ) : new Date(Lt).toLocaleDateString();
        });
        gt.append("g").attr("class", "x axis").attr("transform", "translate(0," + (ce - 30) + ")").call(Yt), he = kt.behavior.zoom().x(St).on("zoom", function() {
          const Lt = $e.getTime() - Me.getTime(), oe = Lt / kt.event.scale - Lt, Xe = 0;
          bt = new Date(
            Me.getTime() - oe / 2 + Xe
          ), Mt = new Date(
            $e.getTime() + oe / 2 + Xe
          ), bt < pt && (bt = new Date(pt.getTime())), Mt > ve && (Mt = new Date(ve.getTime())), It.extent([bt, Mt]), Bt(), Ft(), L();
        }).on("zoomstart", function() {
          Me = new Date(bt.getTime()), $e = new Date(Mt.getTime());
        }), gt.call(he);
      }
      function G() {
        Ft(), L();
      }
      return {
        // Vue-idiomatic mount: D3Chart passes the container element (or an object
        // { focus, context }). Classic pages keep calling init() with globals.
        mount(nt, kt = null, ae = null) {
          var ce, Le;
          const ue = ae || kt;
          if (nt && (nt.nodeType === 1 ? (ie = ((ce = nt.querySelector) == null ? void 0 : ce.call(nt, "[data-d3-focus],#focusgraph")) || nt, be = ((Le = nt.querySelector) == null ? void 0 : Le.call(nt, "[data-d3-context],#contextgraph")) || nt, ie === be && nt.childElementCount > 1 && (ie = nt.children[0], be = nt.children[1] || nt)) : typeof nt == "object" && (nt.focus && (ie = nt.focus), nt.context && (be = nt.context), nt.focusEl && (ie = nt.focusEl), nt.contextEl && (be = nt.contextEl))), ue && typeof ue == "object" && (ue.focus && (ie = ue.focus), ue.context && (be = ue.context), ue.events)) {
            this.setEvents(ue.events);
            return;
          }
          if (kt && kt.events) {
            this.setEvents(kt.events);
            return;
          }
          G();
        },
        update(nt) {
          nt && nt.events ? this.setEvents(nt.events) : G();
        },
        init(nt, kt, ae) {
          ee = nt || [], pt = kt, ve = ae, bt = new Date(pt.getTime()), Mt = new Date((pt.getTime() + ve.getTime()) / 2), ne = 0, ke = 0, Et = null, se = null, Gt(), G(), Bt(), Te = () => G();
          try {
            typeof window < "u" && window.jQuery ? window.jQuery(window).resize(Te) : typeof window < "u" && window.addEventListener("resize", Te);
          } catch {
          }
        },
        drawFocus: L,
        /** Replace the timeline after the data changed, keeping the view range. */
        setEvents(nt) {
          ee = nt || [], ne = 0, ke = 0, Et = null, se = null, Gt(), G();
        },
        destroy(nt = null) {
          if (Te) {
            try {
              typeof window < "u" && window.jQuery ? window.jQuery(window).off("resize", Te) : window.removeEventListener("resize", Te);
            } catch {
            }
            Te = null;
          }
          try {
            bi(nt || ie), bi(nt || be), nt || (bi(
              typeof document < "u" ? document.getElementById("focusgraph") : null
            ), bi(
              typeof document < "u" ? document.getElementById("contextgraph") : null
            ));
          } catch {
          }
          ie = null, be = null;
        }
      };
    }
    const i = e, s = pa(), d = ye(null), h = ye(null), m = ye(null), y = zt(
      () => !!(i.meta.permissions && i.meta.permissions.hasaddperm)
    ), v = [
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
      "sunday"
    ], S = ye(v.map(() => !0)), C = ye(""), F = ye(""), k = ye(""), j = ye("00:00:00"), H = ye("23:59:59");
    function T(_t, Tt) {
      if (!_t) return Tt;
      const jt = new Date(typeof _t == "string" ? _t.replace(" ", "T") : _t);
      return isNaN(jt.getTime()) ? Tt : jt;
    }
    function V(_t) {
      const Tt = (jt) => ("0" + jt).slice(-2);
      return `${_t.getFullYear()}-${Tt(_t.getMonth() + 1)}-${Tt(_t.getDate())}T00:00`;
    }
    function D(_t, Tt) {
      C.value = V(_t), F.value = V(Tt);
    }
    function M() {
      return {
        events: (i.meta.extra || {}).events || [],
        horizonStart: T(i.meta.report_startdate, /* @__PURE__ */ new Date()),
        horizonEnd: T(i.meta.report_enddate, /* @__PURE__ */ new Date())
      };
    }
    const { renderer: Q, mount: X } = r0({
      el: d,
      autoResize: !1,
      enabled: !1,
      factory: ({ d3: _t, graph: Tt }) => n({
        t: pe,
        onViewChange: D,
        d3: _t,
        graph: Tt
      }),
      mountArgs: () => ({
        focus: h.value,
        context: m.value
      }),
      prepare: (_t) => {
        const Tt = M();
        _t.init(Tt.events, Tt.horizonStart, Tt.horizonEnd);
      }
    });
    function lt() {
      X();
    }
    function vt() {
      var _t;
      (_t = Q.value) == null || _t.drawFocus();
    }
    async function J() {
      try {
        const _t = s.prefix || "", Tt = _t && i.origin.startsWith(_t) ? i.origin.slice(_t.length) : i.origin, jt = await md(`${Tt}?format=events`, {}, s);
        Q.value && jt && jt.events && Q.value.setEvents(jt.events);
      } catch (_t) {
        console.error("Failed to refresh calendar events", _t);
      }
      window.jQuery && window.jQuery("#grid").trigger("reloadGrid");
    }
    async function $t() {
      if (!Q.value) return;
      const _t = i.meta.extra || {}, Tt = [
        {
          calendar: _t.calendar,
          startdate: C.value,
          enddate: F.value,
          value: k.value,
          priority: _t.minpriority,
          monday: S.value[0],
          tuesday: S.value[1],
          wednesday: S.value[2],
          thursday: S.value[3],
          friday: S.value[4],
          saturday: S.value[5],
          sunday: S.value[6],
          starttime: j.value,
          endtime: H.value
        }
      ];
      try {
        await md(
          "/api/input/calendarbucket/",
          {
            method: "POST",
            body: JSON.stringify(Tt),
            headers: { "Content-Type": "application/json" }
          },
          s
        ), await J();
      } catch (jt) {
        console.error("Failed to add calendar bucket", jt);
      }
    }
    return (_t, Tt) => (R(), zn(w(Cp), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "post-title": w(pe)("detail"),
      "help-url": "user-interface/plan-analysis/calendar-detail.html",
      "save-callback": J,
      onGridReady: lt,
      onRowSelected: vt
    }, {
      "before-table": an(() => [
        g("div", {
          ref_key: "chartHostEl",
          ref: d
        }, [
          g("div", sO, [
            g("div", {
              ref_key: "focusGraphEl",
              ref: h,
              "data-d3-focus": "",
              id: "focusgraph",
              style: { clear: "both", height: "210px", padding: "10px" }
            }, null, 512)
          ]),
          g("div", lO, [
            g("div", {
              ref_key: "contextGraphEl",
              ref: m,
              "data-d3-context": "",
              id: "contextgraph",
              style: { clear: "both", height: "50px", padding: "10px" }
            }, null, 512)
          ])
        ], 512),
        y.value ? (R(), A("form", uO, [
          g("div", cO, [
            g("div", dO, [
              g("div", pO, [
                g("button", {
                  type: "button",
                  class: "btn btn-primary d-block",
                  id: "add_button",
                  disabled: !k.value,
                  onClick: $t
                }, U(w(Ve)(w(pe)("Add"))), 9, fO)
              ]),
              g("div", hO, [
                Ce(g("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_start_date",
                  "onUpdate:modelValue": Tt[0] || (Tt[0] = (jt) => C.value = jt)
                }, null, 512), [
                  [er, C.value]
                ]),
                g("div", mO, U(w(Ve)(w(pe)("start date"))), 1)
              ]),
              g("div", gO, [
                Ce(g("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_end_date",
                  "onUpdate:modelValue": Tt[1] || (Tt[1] = (jt) => F.value = jt)
                }, null, 512), [
                  [er, F.value]
                ]),
                g("div", bO, U(w(Ve)(w(pe)("end date"))), 1)
              ]),
              g("div", yO, [
                Ce(g("input", {
                  type: "number",
                  style: { width: "6em" },
                  class: "form-control d-inline",
                  id: "add_value",
                  "onUpdate:modelValue": Tt[2] || (Tt[2] = (jt) => k.value = jt)
                }, null, 512), [
                  [er, k.value]
                ]),
                g("div", _O, U(w(Ve)(w(pe)("value"))), 1)
              ])
            ]),
            g("div", vO, [
              (R(), A(ge, null, De(v, (jt, te) => g("div", {
                key: jt,
                class: "d-inline-block",
                style: { "text-align": "center" }
              }, [
                Ce(g("input", {
                  class: "form-check-input",
                  type: "checkbox",
                  id: "add_" + jt,
                  "onUpdate:modelValue": (ee) => S.value[te] = ee
                }, null, 8, wO), [
                  [Jg, S.value[te]]
                ]),
                g("div", kO, "  " + U(w(Ve)(w(pe)(jt))) + "  ", 1)
              ])), 64))
            ]),
            g("div", xO, [
              g("div", EO, [
                Ce(g("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_start_time",
                  "onUpdate:modelValue": Tt[3] || (Tt[3] = (jt) => j.value = jt)
                }, null, 512), [
                  [er, j.value]
                ]),
                g("div", SO, U(w(Ve)(w(pe)("start time"))), 1)
              ]),
              g("div", CO, [
                Ce(g("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_end_time",
                  "onUpdate:modelValue": Tt[4] || (Tt[4] = (jt) => H.value = jt)
                }, null, 512), [
                  [er, H.value]
                ]),
                g("div", OO, U(w(Ve)(w(pe)("end time"))), 1)
              ])
            ])
          ])
        ])) : dt("", !0)
      ]),
      _: 1
    }, 8, ["meta", "origin", "search", "post-title"]));
  }
}, MO = {
  key: 0,
  class: "text-center mt-5"
}, RO = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, TO = {
  __name: "CalendarDetailReportView",
  setup(e) {
    const { meta: n, loading: i, error: s, isNotFound: d, reload: h, origin: m, search: y } = Fl(["calendardetail"]);
    return (v, S) => (R(), A("div", null, [
      w(i) ? (R(), A("div", MO, [...S[1] || (S[1] = [
        g("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : w(d) ? (R(), zn(w(ql), { key: 1 })) : w(s) ? (R(), A("div", RO, [
        Ut(U(w(pe)("Failed to load this report.")) + " ", 1),
        g("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: S[0] || (S[0] = Ee((...C) => w(h) && w(h)(...C), ["prevent"]))
        }, U(w(pe)("Retry")), 1)
      ])) : w(n) ? (R(), zn(DO, {
        key: 3,
        meta: w(n),
        origin: w(m),
        search: w(y)
      }, null, 8, ["meta", "origin", "search"])) : dt("", !0)
    ]));
  }
}, LO = { style: { "text-align": "center" } }, hl = 150, NO = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const n = ye(null);
    function i() {
      return typeof window > "u" ? 345 : Math.max(hl, Math.min(345, window.innerHeight - 340));
    }
    function s() {
      return typeof window > "u" ? 1 / 0 : Math.max(hl, window.innerHeight - 150);
    }
    const d = ye(i());
    let h = !1, m = 0, y = 0;
    function v(k) {
      h = !0, m = k.clientY, y = d.value;
      try {
        k.target.setPointerCapture(k.pointerId);
      } catch {
      }
      k.preventDefault();
    }
    function S(k) {
      if (!h) return;
      const j = y + (k.clientY - m);
      d.value = Math.max(hl, Math.min(s(), j));
    }
    function C() {
      h = !1;
    }
    function F() {
      d.value > s() && (d.value = s());
    }
    return bo(() => {
      window.addEventListener("pointermove", S), window.addEventListener("pointerup", C), window.addEventListener("resize", F);
    }), $l(() => {
      window.removeEventListener("pointermove", S), window.removeEventListener("pointerup", C), window.removeEventListener("resize", F);
    }), (k, j) => (R(), zn(w(Cp), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "help-url": "user-interface/plan-analysis/supply-path-where-used.html"
    }, {
      "before-table": an(() => [
        g("div", {
          ref_key: "graphHost",
          ref: n,
          "data-d3-path": "",
          id: "svggraph",
          style: vr({
            clear: "both",
            height: d.value + "px",
            overflow: "hidden"
          })
        }, null, 4),
        g("div", LO, [
          g("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: v
          }, null, 32)
        ]),
        j[0] || (j[0] = g("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
};
function AO(e) {
  const n = e || (typeof document < "u" ? document : null);
  if (!(!n || typeof n.querySelectorAll != "function"))
    try {
      n.querySelectorAll("svg").forEach((i) => i.remove());
    } catch {
    }
}
const PO = {
  key: 0,
  class: "text-center mt-5"
}, $O = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, IO = {
  __name: "PathReportView",
  setup(e) {
    function n({
      prefix: S = "",
      t: C = (k) => k,
      d3: F = null
    } = {}) {
      let k = [], j = [], H = {}, T = {}, V = {}, D = {}, M = 0, Q = 0, X = 150, lt = null, vt = null, J = null, $t = null, _t = null, Tt = null, jt = null, te = null, ee = { translate: [0, 0], scale: 1 }, pt = null, ve = null, bt = null, Mt = null, ne = !1;
      const ke = {}, Et = {}, se = {};
      let It = null;
      function he() {
        if (typeof document > "u" || document.getElementById("frepple-path-styles")) return;
        const Z = document.createElement("style");
        Z.id = "frepple-path-styles", Z.textContent = `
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
`, document.head.appendChild(Z);
      }
      const Me = () => {
        var Z, ft;
        if (It) {
          if ((Z = It.matches) != null && Z.call(It, "#svggraph,[data-d3-single]")) return It;
          const K = (ft = It.querySelector) == null ? void 0 : ft.call(It, "#svggraph,[data-d3-path]");
          return K || It;
        }
        return typeof document < "u" ? document.getElementById("svggraph") : null;
      };
      function $e(Z) {
        return Z && [
          "operation",
          "operation_alternate",
          "routing",
          "split",
          "alternate",
          "itemsupplier",
          "itemdistribution",
          "itemdistribution_alternate"
        ].includes(Z.type);
      }
      function Te(Z) {
        switch (Z) {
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
      function ie(Z) {
        if (Z === void 0 || Z === "") return "";
        let ft = "";
        for (const K in Z) {
          const tt = Array.isArray(Z[K]) ? Z[K][0] : Z[K];
          ft += tt + `<a href="${S}/detail/input/resource/` + window.admin_escape(String(tt)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
        }
        return ft;
      }
      function be(Z) {
        return Z.type === "resource" ? "resource" : Z.type === "buffer" ? "buffer" : "operation";
      }
      function yt() {
        return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
      }
      function z(Z) {
        if (!Z || !Z.operation || typeof document > "u")
          return "";
        const ft = document.createElement("div");
        return ft.innerHTML = Z.operation, (ft.textContent || "").trim();
      }
      function at() {
        const Z = typeof window < "u" ? window.jQuery : null;
        if (!Z) return { jq: null, grid: null, ids: [] };
        const ft = Z("#grid");
        if (!ft.length) return { jq: Z, grid: null, ids: [] };
        try {
          return { jq: Z, grid: ft, ids: ft.jqGrid("getDataIDs") || [] };
        } catch {
          return { jq: Z, grid: null, ids: [] };
        }
      }
      function it() {
        const Z = typeof window < "u" ? window.jQuery : null;
        Z && Z("#grid").find(".table-success").removeClass("table-success");
      }
      function Nt(Z) {
        const { jq: ft, grid: K, ids: tt } = at();
        if (!ft || !K) return;
        let Ht = null;
        for (const Cn of tt) {
          const Ue = z(K.jqGrid("getRowData", Cn));
          if (Ue && Z.indexOf(Ue) >= 0) {
            const dn = K.find("#" + ft.escapeSelector(String(Cn)));
            dn.addClass("table-success"), Ht || (Ht = dn);
          }
        }
        if (!Ht) return;
        const Kt = Ht.closest(".ui-jqgrid-bdiv");
        if (!Kt.length) return;
        const re = Ht[0].offsetTop, we = Kt.scrollTop(), Qe = Kt.height(), cn = Ht.outerHeight();
        (re < we || re + cn > we + Qe) && Kt.stop().animate({ scrollTop: re - Qe / 2 + cn / 2 }, 200);
      }
      function Zt(Z) {
        const ft = yt();
        ft && (ft.textContent = Z.tooltip ? Z.tooltip.join(`
`) : Z.name, ft.style.display = "block"), Nt(Z.operationNames || [Z.name]);
      }
      function Gt() {
        const Z = yt(), ft = typeof window < "u" ? window.jQuery : null, K = F.event;
        if (!Z || !ft || !K) return;
        const tt = ft(Z).outerWidth(), Ht = ft(Z).outerHeight();
        let Kt = K.clientX + 10, re = K.clientY - 32;
        Kt + tt > window.innerWidth && (Kt = K.clientX - tt - 10), re + Ht > window.innerHeight && (re = K.clientY - Ht - 8), re < 0 && (re = K.clientY + 16), Z.style.left = Kt + "px", Z.style.top = re + "px";
      }
      function Bt() {
        const Z = yt();
        Z && (Z.style.display = "none"), it();
      }
      function Ft(Z) {
        if (!lt || !jt) return;
        const ft = lt.attr("viewBox");
        if (!ft) return;
        const [K, tt, Ht, Kt] = ft.split(/[\s,]+/).map(Number), re = ee.scale || 1, [we, Qe] = ee.translate || [0, 0], cn = Z.x * re + we, Cn = Z.y * re + Qe, Ue = 60;
        if (cn > K + Ue && cn < K + Ht - Ue && Cn > tt + Ue && Cn < tt + Kt - Ue)
          return;
        const dn = K + Ht / 2 - Z.x * re, On = tt + Kt / 2 - Z.y * re;
        jt.translate([dn, On]), ee = { translate: [dn, On], scale: re };
        const Wr = "translate(" + dn + "," + On + ") scale(" + re + ")";
        for (const Yr of [vt, te])
          Yr && Yr.transition().duration(300).attr("transform", Wr);
      }
      function L(Z, ft) {
        J && J.each(function(K) {
          if (!K || !(K.id === Z.id || K.operationNames && K.operationNames.indexOf(ft) >= 0)) return;
          const Ht = F.select(this);
          this.style.setProperty(
            "--node-translate",
            Ht.attr("transform") || "translate(0,0)"
          ), Ht.classed("path-node-highlight", !0);
        });
      }
      function G() {
        J && F.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
      }
      function nt(Z) {
        const ft = typeof window < "u" ? window.jQuery : null;
        if (!ft) return;
        const K = ft("#grid").jqGrid("getRowData", ft(Z).attr("id")), tt = z(K);
        if (!tt || !(tt in H)) return;
        const Ht = k[H[tt]];
        Ht && (Ft(Ht), L(Ht, tt));
      }
      function kt(Z) {
        const ft = Z.currentTarget;
        bt && clearTimeout(bt), Mt = ft, bt = setTimeout(() => {
          bt = null, Mt === ft && nt(ft);
        }, 1e3);
      }
      function ae() {
        bt && (clearTimeout(bt), bt = null), Mt = null, G();
      }
      function ue() {
        const Z = typeof window < "u" ? window.jQuery : null;
        !Z || ne || (Z(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", kt), Z(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", ae), ne = !0);
      }
      function ce() {
        const Z = typeof window < "u" ? window.jQuery : null;
        !Z || !ne || (Z(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), Z(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), ne = !1);
      }
      function Le() {
        const Z = Me();
        if (!Z) return null;
        const ft = typeof getComputedStyle == "function" ? getComputedStyle(Z) : null, K = ft ? (parseFloat(ft.paddingLeft) || 0) + (parseFloat(ft.paddingRight) || 0) : 0, tt = ft ? (parseFloat(ft.paddingTop) || 0) + (parseFloat(ft.paddingBottom) || 0) : 0;
        return {
          el: Z,
          width: Math.max(200, (Z.clientWidth || 800) - K),
          height: Math.max(150, (Z.clientHeight || 400) - tt)
        };
      }
      function me(Z) {
        let ft = Z.halfW || 52, K = Z.halfH || 14;
        return (Z.type === "routing" || Z.type === "alternate" || Z.type === "split") && Z.numsuboperations > 0 && (Z.type === "alternate" || Z.type === "split" ? K = 13 * (2 + Z.numsuboperations) : K = 13 * 1.4), [ft, K];
      }
      function gt() {
        if (!lt) return;
        const Z = Le();
        if (!Z) return;
        let ft = 1 / 0, K = -1 / 0, tt = 1 / 0, Ht = -1 / 0;
        for (const Ue of k) {
          if (!se[Ue.id]) continue;
          const [dn, On] = me(Ue);
          Ue.x - dn < ft && (ft = Ue.x - dn), Ue.x + dn > K && (K = Ue.x + dn), Ue.y - On < tt && (tt = Ue.y - On), Ue.y + On > Ht && (Ht = Ue.y + On);
        }
        if (!isFinite(ft) || !isFinite(tt)) return;
        tt -= 50;
        const Kt = 40;
        let re = ft - Kt, we = tt - Kt, Qe = K - ft + 2 * Kt, cn = Ht - tt + 2 * Kt;
        const Cn = Z.width / Z.height;
        if (Qe / cn < Cn) {
          const Ue = cn * Cn;
          re -= (Ue - Qe) / 2, Qe = Ue;
        } else {
          const Ue = Qe / Cn;
          we -= (Ue - cn) / 2, cn = Ue;
        }
        lt.attr("width", Z.width).attr("height", Z.height).attr("viewBox", re + " " + we + " " + Qe + " " + cn), Z.el.scrollTop = 0, Z.el.scrollLeft = 0;
      }
      function St() {
        if (!lt) return;
        const Z = Le();
        Z && (lt.attr("width", Z.width), gt());
      }
      function Oe() {
        if (ve && (clearTimeout(ve), ve = null), !!pt) {
          try {
            pt.disconnect();
          } catch {
          }
          pt = null;
        }
      }
      function xe() {
        Oe();
        const Z = Me();
        !Z || typeof ResizeObserver > "u" || (pt = new ResizeObserver(() => {
          ve && clearTimeout(ve), ve = setTimeout(() => {
            ve = null, St();
          }, 120);
        }), pt.observe(Z));
      }
      function Pe(Z, ft) {
        const K = {}, tt = [Z];
        for (K[Z] = !0; tt.length; ) {
          const Ht = tt.pop();
          for (const Kt of j) {
            const re = Kt.source.id, we = Kt.target.id;
            let Qe = -1;
            ft ? we === Ht && (Qe = re) : re === Ht && (Qe = we), Qe >= 0 && !K[Qe] && (K[Qe] = !0, tt.push(Qe));
          }
        }
        return K;
      }
      function Ie(Z) {
        const ft = {};
        for (const K of k) K.level === Z && (ft[K.id] = !0);
        return ft;
      }
      function on(Z, ft) {
        let K = !0;
        for (; K; ) {
          K = !1;
          for (const tt of k) {
            if (!Z[tt.id] || tt.parent < 0) continue;
            const Ht = k[tt.parent];
            if (!(!Ht || Ht.type !== "routing")) {
              Z[Ht.id] || (Z[Ht.id] = !0, K = !0);
              for (const Kt of k)
                if (Kt.parent === Ht.id) {
                  Z[Kt.id] || (Z[Kt.id] = !0, K = !0);
                  const re = Pe(Kt.id, ft);
                  for (const we in re)
                    Z[we] || (Z[we] = !0, K = !0);
                }
            }
          }
        }
        return Z;
      }
      function Qn(Z, ft) {
        let K = !0;
        for (; K; ) {
          K = !1;
          for (const tt of k) {
            if (!Z[tt.id] || tt.parent < 0) continue;
            const Ht = k[tt.parent];
            if (!Ht || Ht.type !== "routing") continue;
            const Kt = Pe(tt.id, !0);
            for (const re in Kt) {
              const we = k[parseInt(re)];
              we && we.type === "buffer" && !ft[re] && !Z[re] && (Z[re] = !0, K = !0);
            }
          }
        }
        return Z;
      }
      function Vn(Z, ft) {
        let K = !0;
        for (; K; ) {
          K = !1;
          for (const tt of k) {
            if (!Z[tt.id] || !$e(tt)) continue;
            const Ht = Pe(tt.id, !0);
            for (const Kt in Ht)
              !ft[Kt] && !Z[Kt] && (Z[Kt] = !0, K = !0);
          }
        }
        return Z;
      }
      function sr(Z, ft) {
        for (const K of k) {
          if (K.type !== "resource" || ft && ft[K.id]) continue;
          let tt = !0, Ht = !1;
          for (const Kt of j)
            if (Kt.type === "load" && Kt.target.id === K.id && (Ht = !0, !Z[Kt.source.id])) {
              tt = !1;
              break;
            }
          Ht && tt && (Z[K.id] = !0);
        }
        return Z;
      }
      function vn(Z, ft) {
        let K = !0;
        for (; K; ) {
          K = !1;
          for (const tt of k) {
            if (Z[tt.id] || ft && ft[tt.id] || !$e(tt)) continue;
            let Ht = !1, Kt = !0;
            for (const re of j) {
              if (re.type !== "flow") continue;
              let we = null;
              if (re.source.id === tt.id && re.target.type === "buffer" ? we = re.target : re.target.id === tt.id && re.source.type === "buffer" && (we = re.source), !!we && (Ht = !0, !Z[we.id])) {
                Kt = !1;
                break;
              }
            }
            Ht && Kt && (Z[tt.id] = !0, K = !0);
          }
        }
        return Z;
      }
      function Yt(Z, ft) {
        for (const K of k) {
          if (K.type !== "buffer" || ft[K.id]) continue;
          let tt = !1, Ht = !0;
          for (const Kt of j)
            if (Kt.type === "flow" && Kt.target.id === K.id && $e(Kt.source) && (tt = !0, !Z[Kt.source.id])) {
              Ht = !1;
              break;
            }
          tt && Ht && (Z[K.id] = !0);
        }
        return Z;
      }
      function Lt() {
        for (const tt of k) se[tt.id] = !0;
        const Z = {};
        let ft = null, K = null;
        for (const tt in ke)
          ke[tt] && (ft === null || parseFloat(tt) < ft) && (ft = parseFloat(tt));
        for (const tt in Et)
          Et[tt] && (K === null || parseFloat(tt) > K) && (K = parseFloat(tt));
        if (ft !== null) {
          let tt = {};
          const Ht = Ie(ft);
          for (const Kt in Ht) Z[Kt] = !0;
          for (const Kt in Ht) {
            const re = Pe(parseInt(Kt), !0);
            for (const we in re)
              Ht[we] || (tt[we] = !0);
          }
          tt = on(tt, !0), tt = Yt(
            tt,
            Z
          ), tt = vn(
            tt,
            Z
          ), tt = sr(
            tt,
            Z
          );
          for (const Kt in tt)
            Z[Kt] || (se[Kt] = !1);
        }
        if (K !== null) {
          let tt = {};
          const Ht = Ie(K), Kt = {};
          for (const re in Ht) {
            Z[re] = !0;
            const we = Pe(parseInt(re), !0);
            for (const Qe in we) Kt[Qe] = !0;
          }
          for (const re in Ht) {
            const we = Pe(parseInt(re), !1);
            for (const Qe in we)
              Ht[Qe] || (tt[Qe] = !0);
          }
          tt = on(
            tt,
            !1
          ), tt = Vn(
            tt,
            Kt
          ), tt = Qn(
            tt,
            Kt
          ), tt = Yt(
            tt,
            Z
          ), tt = vn(
            tt,
            Z
          ), tt = sr(
            tt,
            Z
          );
          for (const re in tt)
            Z[re] || (se[re] = !1);
        }
        J && J.style("display", (tt) => se[tt.id] ? null : "none"), $t && $t.style(
          "display",
          (tt) => se[tt.source.id] && se[tt.target.id] ? null : "none"
        ), _t && (_t.style("display", (tt) => {
          for (const Ht in ke)
            if (ke[Ht] && tt.level > parseFloat(Ht))
              return "none";
          for (const Ht in Et)
            if (Et[Ht] && tt.level < parseFloat(Ht))
              return "none";
          return null;
        }), _t.selectAll("line.level-upstream-vertical").style(
          "display",
          (tt) => tt.show_upstream && !ke[tt.level] ? null : "none"
        ), _t.selectAll("line.level-downstream-vertical").style(
          "display",
          (tt) => tt.show_downstream && !Et[tt.level] ? null : "none"
        )), Wt();
      }
      function oe(Z, ft) {
        const K = ft === "upstream" ? ke : Et;
        if (K[Z]) delete K[Z];
        else {
          for (const tt in K) K[tt] && delete K[tt];
          K[Z] = !0;
        }
        Lt();
      }
      function Xe(Z, ft) {
        F.event.stopPropagation(), oe(Z.level, ft);
      }
      function fn(Z) {
        if (Z.parent >= 0 && Z.suboperindex >= 0) {
          const ft = k[Z.parent], K = ft && ft.halfW ? 2 * ft.halfW : 105, tt = ft && ft.numsuboperations > 0 ? ft.numsuboperations : 1, Ht = 8, Kt = 4, re = (K - 2 * Ht) / tt;
          Z._subopW = re - 2 * Kt;
        }
        return "translate(" + Z.x + " " + Z.y + ")";
      }
      function Ge(Z) {
        const ft = 2 * Z.alpha / 10;
        J.attr("transform", (K) => {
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
          ].includes(K.type))
            if (K.parent >= 0)
              if (K.suboperindex < 0)
                K.x = k[K.parent].x, K.y = k[K.parent].y + (K.suboperindex + k[K.parent].numsuboperations + 1) * 30 - 5;
              else {
                const tt = k[K.parent], Ht = tt && tt.halfW ? 2 * tt.halfW : 105, Kt = Ht / 2, re = 8;
                K.y = k[K.parent].y, K.x = k[K.parent].x - Kt + re + (K.suboperindex - 0.5) * (Ht - 2 * re) / k[K.parent].numsuboperations;
              }
            else
              K.x = X * (0.5 + Q - K.level), K.type !== "buffer" && (K.y += (1e3 - K.y) * ft);
          else K.parent < 0 && (K.type !== "resource" && (K.x = X * (0.5 + Q - K.level)), K.y += (1e3 - K.y) * ft);
          return fn(K);
        }), et();
      }
      function et() {
        $t && $t.attr("d", function(Z) {
          const ft = Z.source, K = Z.target, tt = (ft.x + K.x) / 2;
          return `M${ft.x},${ft.y} C${tt},${ft.y} ${tt},${K.y} ${K.x},${K.y}`;
        });
      }
      function Wt() {
        if (!_t) return;
        let Z = 1 / 0;
        for (const K of k) {
          let tt = K.y;
          K.type === "resource" ? tt = K.y - (K.halfH || 14) : (K.type === "routing" || K.type === "alternate" || K.type === "split") && K.numsuboperations && (tt = K.type === "routing" ? K.y - 40 : K.y - 13), tt < Z && (Z = tt);
        }
        isFinite(Z) || (Z = 60);
        const ft = Z - 40;
        _t.attr(
          "transform",
          (K) => "translate(" + K.x + " " + ft + ")"
        );
      }
      function Ot(Z) {
        const ft = F, K = Me();
        if (!ft || !K) return;
        k = [], j = [], H = {}, T = {}, V = {}, D = {}, M = 0, Q = 0;
        for (const At in ke) delete ke[At];
        for (const At in Et) delete Et[At];
        const tt = Z && Z.rows || [];
        let Ht = -1;
        const Kt = {};
        for (const At of tt) {
          const Re = At.operation || At.item || At.id;
          if (!Re || Re in H && At.type !== "purchase") continue;
          const Ke = parseInt(At.realdepth) || 0;
          D[Ke] = !0, Ke < M && (M = Ke), Ke > Q && (Q = Ke);
          let lr = -1;
          At.parentoper != null && At.parentoper in H && (lr = H[At.parentoper]);
          let Dn = "operation";
          (At.alternate === "true" || At.alternate === !0) && (Dn = "operation_alternate"), ["alternate", "routing", "split"].includes(At.type) ? Dn = At.type : At.type === "purchase" ? Dn = "itemsupplier" : At.type === "distribution" && (Dn = At.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
          const $n = At.numsuboperations != null ? Math.abs(parseInt(At.numsuboperations)) : 0;
          let sn = -1;
          if (Dn === "itemsupplier" && Array.isArray(At.buffers)) {
            const je = At.buffers.map((Fe) => Fe[0]).sort().join("|");
            je && je in Kt && (sn = Kt[je]);
          }
          if (sn < 0)
            Ht += 1, sn = k.push({
              id: Ht,
              level: Ke,
              name: Re,
              operationNames: [Re],
              item: At.item || Re,
              tooltip: At.type === "purchase" ? [
                Re.replace(" from ", ` from:
`) + " (" + (At.priority || 1) + ")"
              ] : [Re],
              weight: 1,
              type: Dn,
              parent: lr,
              suboperindex: At.suboperation != null ? parseInt(At.suboperation) : 0,
              numsuboperations: $n,
              halfW: 52,
              halfH: 13,
              y: 1e3 + Ht,
              charge: lr > -1 ? 0 : -200
            }) - 1;
          else if (Dn === "itemsupplier") {
            const je = Re.split(" from "), Fe = (je.length > 1 ? je[1] : Re) + " (" + (At.priority || 1) + ")", Wn = k[sn];
            Wn.tooltip.indexOf(Fe) < 0 && Wn.tooltip.push(Fe), Wn.operationNames.indexOf(Re) < 0 && Wn.operationNames.push(Re);
          }
          if (H[Re] = k[sn].id, Array.isArray(At.blockedby))
            for (const je of At.blockedby)
              je && je[0] in H && j.push({
                source: k[H[je[0]]],
                target: k[sn],
                type: "depends"
              });
          if (Array.isArray(At.blocking))
            for (const je of At.blocking)
              je && je[0] in H && j.push({
                source: k[sn],
                target: k[H[je[0]]],
                type: "depends"
              });
          if (Array.isArray(At.resources))
            for (const je of At.resources) {
              const Fe = je && je[0];
              Fe && (Fe in T || (Ht += 1, T[Fe] = k.push({
                id: Ht,
                level: Ke,
                name: Fe,
                weight: 1,
                type: "resource",
                parent: -1,
                suboperindex: 0,
                numsuboperations: 0,
                halfW: 34,
                halfH: 14,
                y: 900 + Ht,
                charge: -200
              }) - 1), j.push({
                source: k[sn],
                target: k[T[Fe]],
                type: "load"
              }));
            }
          if (Array.isArray(At.buffers))
            for (const je of At.buffers) {
              const Fe = je && je[0];
              if (!Fe) continue;
              const Wn = je[1] > 0, Ho = je[2] === "infinite", fr = Wn ? Ke - 0.5 : Ke + 0.5;
              if (fr < M && (M = fr), fr > Q && (Q = fr), Fe in V) {
                const yo = k[V[Fe]];
                yo.level < fr && (yo.level = fr), Ho && (yo.infinite = !0), Wn ? j.push({
                  source: k[sn],
                  target: k[V[Fe]],
                  type: "flow"
                }) : j.push({
                  source: k[V[Fe]],
                  target: k[sn],
                  type: "flow"
                });
              } else
                Ht += 1, V[Fe] = k.push({
                  id: Ht,
                  level: fr,
                  name: Fe,
                  weight: 1,
                  type: "buffer",
                  infinite: Ho,
                  parent: -1,
                  suboperindex: 0,
                  numsuboperations: 0,
                  halfW: 30,
                  halfH: 10,
                  y: 1050,
                  charge: -200
                }) - 1, Wn ? j.push({
                  source: k[sn],
                  target: k[V[Fe]],
                  type: "flow"
                }) : j.push({
                  source: k[V[Fe]],
                  target: k[sn],
                  type: "flow"
                });
            }
        }
        if (!k.length) return;
        let re = !0, we = 50;
        for (; re && we-- > 0; ) {
          re = !1;
          for (const At of j) {
            if (At.type !== "flow" && At.type !== "depends") continue;
            const Re = At.source, Ke = At.target;
            if (At.type === "depends" && Re.parent >= 0 && Re.parent === Ke.parent)
              continue;
            let lr = Re.level;
            Re.parent >= 0 && k[Re.parent] && (lr = Math.max(lr, k[Re.parent].level));
            let Dn = Ke.level;
            if (Ke.parent >= 0 && k[Ke.parent] && (Dn = Math.max(Dn, k[Ke.parent].level)), lr > Dn) continue;
            const $n = Re.type === "buffer" || Ke.type === "buffer" ? 0.5 : 1, sn = Dn + $n;
            let je = Re;
            Re.parent >= 0 && k[Re.parent] && (je = k[Re.parent]), je.level < sn && (je.level = sn, sn > Q && (Q = sn), re = !0);
          }
        }
        const Qe = {};
        for (const At of k) Qe[At.level] = !0;
        const cn = Object.keys(Qe).map(parseFloat).sort((At, Re) => At - Re), Cn = {};
        for (let At = 0; At < cn.length; At++)
          Cn[cn[At]] = At * 0.5;
        for (const At of k) At.level = Cn[At.level];
        const Ue = {};
        for (const At in D) {
          const Re = parseFloat(At);
          Cn[Re] !== void 0 && (Ue[Cn[Re]] = !0);
        }
        D = Ue, M = cn.length > 0 ? 0 : M, Q = cn.length > 0 ? (cn.length - 1) * 0.5 : Q, K.innerHTML = "", he();
        const dn = Le(), On = dn ? dn.width : K.clientWidth || 800, Wr = 2e3;
        X = On / (Q - M + 1), X < 500 && (X = 500);
        for (const At of k) At.x = X * (0.5 + Q - At.level);
        Tt = ft.layout.force().charge((At) => At.charge || -200).linkDistance(70).size([On, Wr]).nodes(k).links(j).start(), lt = ft.select(K).append("svg").attr("width", On).attr("height", Wr).attr("preserveAspectRatio", "xMinYMin meet"), vt = lt.append("g");
        const Yr = lt.append("defs"), Gr = (At, Re) => {
          Yr.append("marker").attr("id", At).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", Re);
        };
        Gr("path-arrow", "#475569"), Gr("path-arrow-load", "#94a3b8"), $t = vt.selectAll("path.graphlink").data(j).enter().append("path").attr("class", (At) => "graphlink " + At.type).attr("fill", "none").attr(
          "stroke",
          (At) => At.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
        ).attr("stroke-width", (At) => At.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (At) => At.type === "load" ? "5,4" : null).attr(
          "marker-end",
          (At) => At.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
        ), J = vt.selectAll("g.path-node").data(k).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(At) {
          ft.event && ft.event.defaultPrevented || (window.location.href = `${S}/detail/input/${be(At)}/${window.admin_escape(At.name)}/`);
        }).on("mouseover", function(At) {
          Zt(At);
        }).on("mousemove", function() {
          Gt();
        }).on("mouseout", function() {
          const At = F.event;
          At && At.relatedTarget && this.contains(At.relatedTarget) || Bt();
        }).call(Tt.drag), J.filter((At) => At.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (At) => Te(At.type)), J.filter((At) => At.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (At) => Te(At.type)), J.filter((At) => At.type !== "resource" && At.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (At) => Te(At.type)), J.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text(
          (At) => At.name && At.name.length > 16 ? At.name.slice(0, 15) + "…" : At.name
        ), Tt.on("tick", Ge), de(), jt = ft.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
          ee = {
            translate: [ft.event.translate[0], ft.event.translate[1]],
            scale: ft.event.scale
          };
          const At = "translate(" + ee.translate + ") scale(" + ee.scale + ")";
          vt.attr("transform", At), te && te.attr("transform", At);
        }), lt.call(jt).on("dblclick.zoom", null), Lt(), ue(), xe(), gt();
      }
      function de(Z) {
        const ft = [];
        for (const tt in D) ft.push(parseFloat(tt));
        ft.sort((tt, Ht) => tt - Ht);
        const K = [];
        for (let tt = 0; tt < ft.length; tt++)
          K.push({
            level: ft[tt],
            x: X * (0.5 + Q - ft[tt]),
            y: 900,
            show_upstream: tt < ft.length - 1,
            show_downstream: tt > 0
          });
        te = lt.append("svg:g"), _t = te.selectAll("g.level-control").data(K).enter().append("svg:g").attr("class", "level-control").attr("transform", (tt) => "translate(" + tt.x + " " + tt.y + ")"), _t.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (tt) => tt.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (tt) => Xe(tt, "upstream")).append("svg:title").text(C("Collapse/expand upstream")), _t.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-upstream-horizontal"
        ).attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (tt) => tt.show_upstream ? null : "none").on("click", (tt) => Xe(tt, "upstream")), _t.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-upstream-vertical"
        ).attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (tt) => tt.show_upstream ? null : "none").on("click", (tt) => Xe(tt, "upstream")), _t.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (tt) => tt.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (tt) => Xe(tt, "downstream")).append("svg:title").text(C("Collapse/expand downstream")), _t.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-downstream-horizontal"
        ).attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (tt) => tt.show_downstream ? null : "none").on("click", (tt) => Xe(tt, "downstream")), _t.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-downstream-vertical"
        ).attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (tt) => tt.show_downstream ? null : "none").on("click", (tt) => Xe(tt, "downstream")), Wt();
      }
      return {
        id: "path",
        globals: { reslistfmt: ie },
        mount(Z, ft) {
          if (Z && (It = Z), ft)
            try {
              Ot(ft);
            } catch (K) {
              console.error("Failed to draw the supply path graph", K);
            }
        },
        update(Z) {
          if (Z)
            try {
              Ot(Z);
            } catch (ft) {
              console.error("Failed to draw the supply path graph", ft);
            }
        },
        resize: St,
        destroy(Z = null) {
          if (ce(), Oe(), bt && (clearTimeout(bt), bt = null), Mt = null, Bt(), G(), Tt && Tt.stop(), lt)
            try {
              lt.remove();
            } catch {
            }
          try {
            AO(Z || It);
          } catch {
          }
          J = null, $t = null, _t = null, te = null, lt = null, vt = null, ee = { translate: [0, 0], scale: 1 }, (!Z || Z === It) && (It = null);
        }
      };
    }
    Il(o0, n);
    const { meta: i, loading: s, error: d, isNotFound: h, reload: m, origin: y, search: v } = Fl(["path"]);
    return (S, C) => (R(), A("div", null, [
      w(s) ? (R(), A("div", PO, [...C[1] || (C[1] = [
        g("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : w(h) ? (R(), zn(w(ql), { key: 1 })) : w(d) ? (R(), A("div", $O, [
        Ut(U(w(pe)("Failed to load this report.")) + " ", 1),
        g("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: C[0] || (C[0] = Ee((...F) => w(m) && w(m)(...F), ["prevent"]))
        }, U(w(pe)("Retry")), 1)
      ])) : w(i) ? (R(), zn(NO, {
        key: 3,
        meta: w(i),
        origin: w(y),
        search: w(v)
      }, null, 8, ["meta", "origin", "search"])) : dt("", !0)
    ]));
  }
};
function FO(e) {
  const n = window.gettext ? window.gettext("days") : "days";
  let i = 0, s = 0, d, h = [], m = [];
  if (e === void 0 || e === "" || e === null)
    return "";
  if (typeof e == "number")
    s = e, d = Math.sign(s);
  else
    switch (d = e.indexOf("-") > -1 ? -1 : 1, h = e.replace(/ +/g, " ").split(" "), h.length === 1 ? (m = e.split(":"), i = 0) : (m = h[1].split(":"), i = h[0] !== "" ? parseFloat(h[0]) : 0), m.length) {
      case 0:
        s = Math.abs(i) * 86400;
        break;
      case 1:
        s = Math.abs(i) * 86400 + (m[0] !== "" ? Math.abs(parseFloat(m[0])) : 0);
        break;
      case 2:
        s = Math.abs(i) * 86400 + (m[0] !== "" ? Math.abs(parseFloat(m[0])) : 0) * 60 + (m[1] !== "" ? parseFloat(m[1]) : 0);
        break;
      default:
        s = Math.abs(i) * 86400 + (m[0] !== "" ? Math.abs(parseFloat(m[0])) : 0) * 3600 + (m[1] !== "" ? parseFloat(m[1]) : 0) * 60 + (m[2] !== "" ? parseFloat(m[2]) : 0);
    }
  s = Math.abs(s), i = d < 0 ? Math.floor(s / 86400) : Math.ceil(s / 86400);
  let y = "";
  const v = d * i;
  return v <= 0 ? y = '<div class="invStatus" style="background-color: #008000">' : v > 7 ? y = '<div class="invStatus" style="background-color: #f00">' : y = '<div class="invStatus" style="background-color: rgb(255,' + Math.round((1 - v / 7) * 255) + ',0)">', y + (d * i).toString() + " " + n + "</div>";
}
function qO(e, n, i) {
  const s = parseFloat(i.plannedquantity);
  return (isNaN(s) || parseFloat(i.quantity) - s > 0) && i.status !== "closed" && i.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(e) + "</div>" : window.grid.formatNumber(e);
}
function zO(e, n, i) {
  const s = parseFloat(i.delay);
  return isNaN(s) || i.status === "closed" || i.status === "canceled" ? "" : s <= 0 ? 'style="background-color: #008000"' : s > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - s / 7) * 255) + ',0)"';
}
function UO() {
  return { globals: { delayfmt: FO, plannedquantitycellattr: qO } };
}
function jO() {
  return { globals: { enddatecellattr: zO } };
}
const BO = {
  role: "group",
  class: "btn-group btn-group-justified"
}, HO = ["href"], VO = ["href"], WO = {
  __name: "DemandListView",
  setup(e) {
    const i = pa().prefix || "";
    return Il(Op, UO), (s, d) => (R(), zn(w(zl), {
      title: w(pe)("sales orders"),
      "help-url": "modeling-wizard/master-data/sales-orders.html"
    }, {
      save_undo_buttons: an((h) => [
        Nn(s.$slots, "save_undo_buttons", nr(rr(h)))
      ]),
      toolicons: an((h) => [
        Nn(s.$slots, "toolicons", nr(rr(h)))
      ]),
      "toolicons-extra": an((h) => [
        Nn(s.$slots, "toolicons-extra", nr(rr(h)))
      ]),
      after_table: an((h) => [
        Nn(s.$slots, "after_table", nr(rr(h)))
      ]),
      "empty-message": an(() => [
        g("h3", null, U(w(pe)("Define sales orders")), 1),
        d[2] || (d[2] = g("br", null, null, -1)),
        Ut(" " + U(w(pe)(
          "The sales orders table contains all the orders placed by your customers."
        )), 1),
        d[3] || (d[3] = g("br", null, null, -1)),
        d[4] || (d[4] = g("br", null, null, -1)),
        Ut(" " + U(w(pe)(
          'Orders in the status "open" are still be delivered and will be planned.'
        )), 1),
        d[5] || (d[5] = g("br", null, null, -1)),
        d[6] || (d[6] = g("br", null, null, -1)),
        Ut(" " + U(w(pe)(
          'Orders in the status "closed" represent the sales history, and are used to compute a statistical sales forecast for the future.'
        )), 1),
        d[7] || (d[7] = g("br", null, null, -1)),
        d[8] || (d[8] = g("br", null, null, -1)),
        d[9] || (d[9] = g("br", null, null, -1)),
        d[10] || (d[10] = g("br", null, null, -1)),
        g("div", BO, [
          g("a", {
            href: w(i) + "/data/input/demand/add/",
            class: "btn btn-primary"
          }, [
            Ut(U(w(pe)("Create a single sales order")), 1),
            d[0] || (d[0] = g("br", null, null, -1)),
            Ut(U(w(pe)("in a form")), 1)
          ], 8, HO),
          g("a", {
            href: w(i) + "/wizard/load/production/?currentstep=2",
            class: "btn btn-primary"
          }, [
            Ut(U(w(pe)("Wizard to upload sale orders")), 1),
            d[1] || (d[1] = g("br", null, null, -1)),
            Ut(U(w(pe)("from a spreadsheet")), 1)
          ], 8, VO)
        ]),
        d[11] || (d[11] = g("br", null, null, -1))
      ]),
      _: 3
    }, 8, ["title"]));
  }
}, YO = {
  __name: "DeliveryOrderListView",
  setup(e) {
    return Il(Op, jO), (n, i) => (R(), zn(w(zl), { "help-url": "model-reference/delivery-orders.html" }, {
      save_undo_buttons: an((s) => [
        Nn(n.$slots, "save_undo_buttons", nr(rr(s)))
      ]),
      toolicons: an((s) => [
        Nn(n.$slots, "toolicons", nr(rr(s)))
      ]),
      "toolicons-extra": an((s) => [
        Nn(n.$slots, "toolicons-extra", nr(rr(s)))
      ]),
      after_table: an((s) => [
        Nn(n.$slots, "after_table", nr(rr(s)))
      ]),
      _: 3
    }));
  }
}, GO = {
  __name: "InputGridReportView",
  setup(e) {
    return (n, i) => (R(), zn(w(zl), null, {
      save_undo_buttons: an((s) => [
        Nn(n.$slots, "save_undo_buttons", nr(rr(s)))
      ]),
      toolicons: an((s) => [
        Nn(n.$slots, "toolicons", nr(rr(s)))
      ]),
      "toolicons-extra": an((s) => [
        Nn(n.$slots, "toolicons-extra", nr(rr(s)))
      ]),
      after_table: an((s) => [
        Nn(n.$slots, "after_table", nr(rr(s)))
      ]),
      _: 3
    }));
  }
};
let Fo = null, Al = null;
function Xf(e) {
  const n = e instanceof HTMLElement ? e : document.getElementById("app");
  if (!n) throw new Error('operationplan widget host "#app" not found');
  if (Fo && Al === n) return Fo;
  Qf();
  const i = Zg(tE);
  return i.use(rE), i.use(e0()), i.directive("tooltip", lE), i.mount(n), Fo = i, Al = n, i;
}
function Qf() {
  if (Fo) {
    try {
      Fo.unmount();
    } catch {
    }
    Fo = null, Al = null;
  }
}
function KO(e) {
  const n = e && e.detail ? e.detail : {}, i = n.requestId, s = n.target;
  let d = !0, h = "";
  try {
    Xf(s);
  } catch (m) {
    d = !1, h = m && m.message || String(m);
  }
  document.dispatchEvent(
    new CustomEvent(Vf, { detail: { requestId: i, ok: d, error: h } })
  );
}
function XO(e) {
  const i = (e && e.detail ? e.detail : {}).requestId;
  let s = !0;
  try {
    Qf();
  } catch {
    s = !1;
  }
  document.dispatchEvent(
    new CustomEvent(Yf, { detail: { requestId: i, ok: s } })
  );
}
document.addEventListener(Hf, KO);
document.addEventListener(Wf, XO);
const Ep = () => {
  try {
    Xf();
  } catch {
  }
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Ep) : Ep();
const Ki = (e) => (n, i, s) => ({
  path: n,
  name: i,
  component: e,
  meta: { app: "input", reportKey: s }
}), gn = Ki(GO), QO = Ki(WO), ml = Ki(YO), qe = (e, n, i) => ({
  path: e,
  name: n,
  component: iO,
  meta: { app: "input", reportKey: i }
}), Or = Ki(IO), JO = [
  // Master data grids.
  gn(
    "/data/input/buffer/",
    "input-buffer-list",
    "freppledb.input.views.inventory.BufferList"
  ),
  gn(
    "/data/input/calendar/",
    "input-calendar-list",
    "freppledb.input.views.manufacturing.CalendarList"
  ),
  gn(
    "/data/input/calendarbucket/",
    "input-calendarbucket-list",
    "freppledb.input.views.manufacturing.CalendarBucketList"
  ),
  gn(
    "/data/input/customer/",
    "input-customer-list",
    "freppledb.input.views.sales.CustomerList"
  ),
  ml(
    "/data/input/deliveryorder/",
    "input-deliveryorder-list",
    "freppledb.input.views.sales.DeliveryOrderList"
  ),
  QO(
    "/data/input/demand/",
    "input-demand-list",
    "freppledb.input.views.sales.DemandList"
  ),
  gn(
    "/data/input/item/",
    "input-item-list",
    "freppledb.input.views.sales.ItemList"
  ),
  gn(
    "/data/input/itemdistribution/",
    "input-itemdistribution-list",
    "freppledb.input.views.inventory.ItemDistributionList"
  ),
  gn(
    "/data/input/itemsupplier/",
    "input-itemsupplier-list",
    "freppledb.input.views.purchasing.ItemSupplierList"
  ),
  gn(
    "/data/input/location/",
    "input-location-list",
    "freppledb.input.views.sales.LocationList"
  ),
  gn(
    "/data/input/operation/",
    "input-operation-list",
    "freppledb.input.views.manufacturing.OperationList"
  ),
  gn(
    "/data/input/operationdependency/",
    "input-operationdependency-list",
    "freppledb.input.views.manufacturing.OperationDependencyList"
  ),
  gn(
    "/data/input/operationmaterial/",
    "input-operationmaterial-list",
    "freppledb.input.views.manufacturing.OperationMaterialList"
  ),
  gn(
    "/data/input/operationresource/",
    "input-operationresource-list",
    "freppledb.input.views.manufacturing.OperationResourceList"
  ),
  gn(
    "/data/input/resourceskill/",
    "input-resourceskill-list",
    "freppledb.input.views.capacity.ResourceSkillList"
  ),
  gn(
    "/data/input/setupmatrix/",
    "input-setupmatrix-list",
    "freppledb.input.views.capacity.SetupMatrixList"
  ),
  gn(
    "/data/input/setuprule/",
    "input-setuprule-list",
    "freppledb.input.views.capacity.SetupRuleList"
  ),
  gn(
    "/data/input/skill/",
    "input-skill-list",
    "freppledb.input.views.capacity.SkillList"
  ),
  gn(
    "/data/input/supplier/",
    "input-supplier-list",
    "freppledb.input.views.purchasing.SupplierList"
  ),
  ml(
    "/data/input/deliveryorder/item/:name(.+)/",
    "input-deliveryorder-item",
    "freppledb.input.views.sales.DeliveryOrderList"
  ),
  ml(
    "/data/input/deliveryorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-deliveryorder-consumed",
    "freppledb.input.views.sales.DeliveryOrderList"
  ),
  gn(
    "/data/input/resource/",
    "input-resource-list",
    "freppledb.input.views.capacity.ResourceList"
  ),
  // Work orders.
  qe(
    "/data/input/workorder/",
    "input-workorder-list",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  qe(
    "/data/input/workorder/item/:name(.+)/",
    "input-workorder-item",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  qe(
    "/data/input/workorder/location/:name(.+)/",
    "input-workorder-location",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  qe(
    "/data/input/workorder/operation/:name(.+)/",
    "input-workorder-operation",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  qe(
    "/data/input/workorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-workorder-consumed",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  qe(
    "/data/input/workorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-workorder-produced",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  qe(
    "/data/input/workorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/",
    "input-workorder-operationplanmaterial",
    "freppledb.input.views.manufacturing.WorkOrderList"
  ),
  // Purchase orders.
  qe(
    "/data/input/purchaseorder/",
    "input-purchaseorder-list",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  qe(
    "/data/input/purchaseorder/item/:name(.+)/",
    "input-purchaseorder-item",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  qe(
    "/data/input/purchaseorder/location/:name(.+)/",
    "input-purchaseorder-location",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  qe(
    "/data/input/purchaseorder/supplier/:name(.+)/",
    "input-purchaseorder-supplier",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  qe(
    "/data/input/purchaseorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-purchaseorder-produced",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  qe(
    "/data/input/purchaseorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/",
    "input-purchaseorder-operationplanmaterial",
    "freppledb.input.views.purchasing.PurchaseOrderList"
  ),
  // Manufacturing orders.
  qe(
    "/data/input/manufacturingorder/",
    "input-manufacturingorder-list",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  qe(
    "/data/input/manufacturingorder/item/:name(.+)/",
    "input-manufacturingorder-item",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  qe(
    "/data/input/manufacturingorder/location/:name(.+)/",
    "input-manufacturingorder-location",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  qe(
    "/data/input/manufacturingorder/operation/:name(.+)/",
    "input-manufacturingorder-operation",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  qe(
    "/data/input/manufacturingorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-manufacturingorder-consumed",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  qe(
    "/data/input/manufacturingorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-manufacturingorder-produced",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  qe(
    "/data/input/manufacturingorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/",
    "input-manufacturingorder-operationplanmaterial",
    "freppledb.input.views.manufacturing.ManufacturingOrderList"
  ),
  // Distribution orders.
  qe(
    "/data/input/distributionorder/",
    "input-distributionorder-list",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  qe(
    "/data/input/distributionorder/item/:name(.+)/",
    "input-distributionorder-item",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  qe(
    "/data/input/distributionorder/location/:name(.+)/in/",
    "input-distributionorder-location-in",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  qe(
    "/data/input/distributionorder/location/:name(.+)/out/",
    "input-distributionorder-location-out",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  qe(
    "/data/input/distributionorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-distributionorder-consumed",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  qe(
    "/data/input/distributionorder/produced/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-distributionorder-produced",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  qe(
    "/data/input/distributionorder/operationplanmaterial/:a([^/]+)/:b([^/]+)/:name(.+)/",
    "input-distributionorder-operationplanmaterial",
    "freppledb.input.views.inventory.DistributionOrderList"
  ),
  // Operationplan detail screens.
  qe(
    "/data/input/operationplanmaterial/",
    "input-operationplanmaterial-list",
    "freppledb.input.views.inventory.InventoryDetail"
  ),
  qe(
    "/data/input/operationplanmaterial/buffer/:name(.+)/",
    "input-operationplanmaterial-buffer",
    "freppledb.input.views.inventory.InventoryDetail"
  ),
  qe(
    "/data/input/operationplanmaterial/item/:name(.+)/",
    "input-operationplanmaterial-item",
    "freppledb.input.views.inventory.InventoryDetail"
  ),
  qe(
    "/data/input/operationplanresource/",
    "input-operationplanresource-list",
    "freppledb.input.views.capacity.ResourceDetail"
  ),
  qe(
    "/data/input/operationplanresource/resource/:name(.+)/",
    "input-operationplanresource-resource",
    "freppledb.input.views.capacity.ResourceDetail"
  ),
  // The calendar detail screen.
  {
    path: "/data/input/calendardetail/:name(.+)/",
    name: "input-calendardetail",
    component: TO,
    meta: {
      app: "input",
      reportKey: "freppledb.input.views.manufacturing.CalendarDetail"
    }
  },
  // Supply path (upstream) and where-used (downstream) trees.
  // PathReportView imports the D3 path renderer.
  Or(
    "/supplypath/buffer/:name(.+)/",
    "input-supplypath-buffer",
    "freppledb.input.views.utils.UpstreamBufferPath"
  ),
  Or(
    "/supplypath/demand/:name(.+)/",
    "input-supplypath-demand",
    "freppledb.input.views.utils.UpstreamDemandPath"
  ),
  Or(
    "/supplypath/item/:name(.+)/",
    "input-supplypath-item",
    "freppledb.input.views.utils.UpstreamItemPath"
  ),
  Or(
    "/supplypath/operation/:name(.+)/",
    "input-supplypath-operation",
    "freppledb.input.views.utils.UpstreamOperationPath"
  ),
  Or(
    "/supplypath/resource/:name(.+)/",
    "input-supplypath-resource",
    "freppledb.input.views.utils.UpstreamResourcePath"
  ),
  Or(
    "/whereused/buffer/:name(.+)/",
    "input-whereused-buffer",
    "freppledb.input.views.utils.DownstreamBufferPath"
  ),
  Or(
    "/whereused/item/:name(.+)/",
    "input-whereused-item",
    "freppledb.input.views.utils.DownstreamItemPath"
  ),
  Or(
    "/whereused/operation/:name(.+)/",
    "input-whereused-operation",
    "freppledb.input.views.utils.DownstreamOperationPath"
  ),
  Or(
    "/whereused/resource/:name(.+)/",
    "input-whereused-resource",
    "freppledb.input.views.utils.DownstreamResourcePath"
  )
], ZO = "input", tD = 100, SD = { app: ZO, order: tD, routes: JO };
export {
  ZO as app,
  SD as default,
  Xf as mountWidget,
  tD as order,
  JO as routes,
  Qf as unmountWidget
};
