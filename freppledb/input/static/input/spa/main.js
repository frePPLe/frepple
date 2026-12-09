import { toValue as Sl, ref as ye, toRaw as pa, getCurrentScope as g0, onScopeDispose as jp, getCurrentInstance as b0, inject as y0, computed as jt, watch as Kn, onMounted as _o, shallowRef as _0, effectScope as v0, isRef as w0, defineComponent as fa, h as Ni, Fragment as me, createVNode as Ye, Text as x0, resolveDirective as va, openBlock as T, createElementBlock as A, createElementVNode as y, toDisplayString as j, unref as x, createCommentVNode as ut, normalizeClass as Se, createTextVNode as Wt, withModifiers as Ee, withDirectives as Oe, vModelText as nr, renderList as Me, nextTick as po, onUnmounted as Up, normalizeStyle as _r, createBlock as zn, Teleport as k0, Transition as wd, withCtx as ln, renderSlot as Ln, resolveDynamicComponent as E0, reactive as S0, onBeforeUnmount as Wl, vShow as xd, createStaticVNode as C0, vModelCheckbox as O0, provide as Yl, normalizeProps as rr, guardReactiveProps as or, createApp as D0 } from "vue";
import { defineStore as M0, createPinia as R0 } from "pinia";
import { useSpaStore as Pi, publishPreferences as Bp, t as ve, DetailHeader as T0, capfirst as We, callWidget as kd, useReportScreen as Gl, NotFound as Kl, useD3Chart as L0, FreppleGrid as Hp, clearScopedSvgs as _i, apiFetch as Ed, TreeCreatorKey as A0, FormatterCreatorKey as Vp, GridReportView as Xl } from "@spa";
import { useRoute as N0 } from "vue-router";
function Wp(e, n) {
  return function() {
    return e.apply(n, arguments);
  };
}
const { toString: P0 } = Object.prototype, { getPrototypeOf: Br } = Object, { iterator: wa, toStringTag: Yp } = Symbol, ha = (({ hasOwnProperty: e }) => (n, i) => e.call(n, i))(Object.prototype), Gp = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), Kp = (e, n, i) => e === Object.prototype || !i && n === null, $0 = (e) => {
  if (!Object.isExtensible(e))
    return !1;
  const n = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && n.push(...Object.getOwnPropertySymbols(e)), n.every((i) => {
    if (Gp(i))
      return !1;
    const s = Object.getOwnPropertyDescriptor(e, i);
    return !!s && s.configurable && s.writable === !0;
  });
}, ma = (e, n) => {
  let i = e;
  const s = [];
  for (; i != null; ) {
    if (s.indexOf(i) !== -1)
      return !1;
    s.push(i);
    const d = Br(i);
    if (Kp(i, d, i === e))
      return !1;
    if (ha(i, n))
      return !0;
    i = d;
  }
  return !1;
}, I0 = (e, n) => e != null && ma(e, n) ? e[n] : void 0, F0 = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const n = Br(e);
  if (n === null && $0(e))
    return e;
  const i = /* @__PURE__ */ Object.create(null), s = /* @__PURE__ */ Object.create(null), d = [];
  let h = e;
  for (; h != null && d.indexOf(h) === -1; ) {
    d.push(h);
    const m = h === e ? n : Br(h);
    if (Kp(h, m, h === e))
      break;
    const b = Object.getOwnPropertyNames(h);
    Object.getOwnPropertySymbols && b.push(...Object.getOwnPropertySymbols(h));
    for (const v of b)
      Gp(v) || ha(s, v) || (i[v] = e[v], s[v] = !0);
    h = m;
  }
  return i;
}, Ql = /* @__PURE__ */ ((e) => (n) => {
  const i = P0.call(n);
  return e[i] || (e[i] = i.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), ir = (e) => (e = e.toLowerCase(), (n) => Ql(n) === e), Vi = (e) => (n) => typeof n === e, { isArray: ho } = Array, mo = Vi("undefined");
function Bo(e) {
  return e !== null && !mo(e) && e.constructor !== null && !mo(e.constructor) && Hn(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Xp = ir("ArrayBuffer");
function q0(e) {
  let n;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? n = ArrayBuffer.isView(e) : n = e && e.buffer && Xp(e.buffer), n;
}
const z0 = Vi("string"), Hn = Vi("function"), Qp = Vi("number"), Ho = (e) => e !== null && typeof e == "object", j0 = (e) => e === !0 || e === !1, Di = (e) => {
  if (!Ho(e))
    return !1;
  const n = Br(e);
  return (n === null || n === Object.prototype || Br(n) === null) && // Treat safe own/inherited Symbol.toStringTag or Symbol.iterator members as
  // evidence the value is tagged/iterable, while ignoring members reachable
  // only through shared or terminal prototype boundaries.
  !ma(e, Yp) && !ma(e, wa);
}, U0 = (e) => {
  if (!Ho(e) || Bo(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, B0 = ir("Date"), H0 = ir("File"), V0 = (e) => !!(e && typeof e.uri < "u"), W0 = (e) => e && typeof e.getParts < "u", Y0 = ir("Blob"), G0 = ir("FileList"), K0 = ir("Set"), X0 = (e) => Ho(e) && Hn(e.pipe);
function Q0() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Sd = Q0(), Cd = typeof Sd.FormData < "u" ? Sd.FormData : void 0, J0 = (e) => {
  if (!e) return !1;
  if (Cd && e instanceof Cd) return !0;
  const n = Br(e);
  if (!n || n === Object.prototype || !Hn(e.append)) return !1;
  const i = Ql(e);
  return i === "formdata" || // detect form-data instance
  i === "object" && Hn(e.toString) && e.toString() === "[object FormData]";
}, Z0 = ir("URLSearchParams"), [tb, eb, nb, rb] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(ir), ob = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function xa(e, n, { allOwnKeys: i = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let s, d;
  if (typeof e != "object" && (e = [e]), ho(e))
    for (s = 0, d = e.length; s < d; s++)
      n.call(null, e[s], s, e);
  else {
    if (Bo(e))
      return;
    const h = i ? Object.getOwnPropertyNames(e) : Object.keys(e), m = h.length;
    let b;
    for (s = 0; s < m; s++)
      b = h[s], n.call(null, e[b], b, e);
  }
}
function Jp(e, n) {
  if (Bo(e))
    return null;
  n = n.toLowerCase();
  const i = Object.keys(e);
  let s = i.length, d;
  for (; s-- > 0; )
    if (d = i[s], n === d.toLowerCase())
      return d;
  return null;
}
const co = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Zp = (e) => !mo(e) && e !== co;
function Cl(...e) {
  const { caseless: n, skipUndefined: i } = Zp(this) && this || {}, s = {}, d = (h, m) => {
    if (m === "__proto__" || m === "constructor" || m === "prototype")
      return;
    const b = n && typeof m == "string" && Jp(s, m) || m, v = ha(s, b) ? s[b] : void 0;
    Di(v) && Di(h) ? s[b] = Cl(v, h) : Di(h) ? s[b] = Cl({}, h) : ho(h) ? s[b] = h.slice() : (!i || !mo(h)) && (s[b] = h);
  };
  for (let h = 0, m = e.length; h < m; h++) {
    const b = e[h];
    if (!b || Bo(b) || (xa(b, d), typeof b != "object" || ho(b)))
      continue;
    const v = Object.getOwnPropertySymbols(b);
    for (let E = 0; E < v.length; E++) {
      const C = v[E];
      gb.call(b, C) && d(b[C], C);
    }
  }
  return s;
}
const ab = (e, n, i, { allOwnKeys: s } = {}) => (xa(
  n,
  (d, h) => {
    i && Hn(d) ? Object.defineProperty(e, h, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: Wp(d, i),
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
), e), ib = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), sb = (e, n, i, s) => {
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
}, lb = (e, n, i, s) => {
  let d, h, m;
  const b = {};
  if (n = n || {}, e == null) return n;
  do {
    for (d = Object.getOwnPropertyNames(e), h = d.length; h-- > 0; )
      m = d[h], (!s || s(m, e, n)) && !b[m] && (n[m] = e[m], b[m] = !0);
    e = i !== !1 && Br(e);
  } while (e && (!i || i(e, n)) && e !== Object.prototype);
  return n;
}, ub = (e, n, i) => {
  e = String(e), (i === void 0 || i > e.length) && (i = e.length), i -= n.length;
  const s = e.indexOf(n, i);
  return s !== -1 && s === i;
}, cb = (e) => {
  if (!e) return null;
  if (ho(e)) return e;
  let n = e.length;
  if (!Qp(n)) return null;
  const i = new Array(n);
  for (; n-- > 0; )
    i[n] = e[n];
  return i;
}, db = /* @__PURE__ */ ((e) => (n) => e && n instanceof e)(typeof Uint8Array < "u" && Br(Uint8Array)), pb = (e, n) => {
  const s = (e && e[wa]).call(e);
  let d;
  for (; (d = s.next()) && !d.done; ) {
    const h = d.value;
    n.call(e, h[0], h[1]);
  }
}, fb = (e, n) => {
  let i;
  const s = [];
  for (; (i = e.exec(n)) !== null; )
    s.push(i);
  return s;
}, hb = ir("HTMLFormElement"), mb = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(i, s, d) {
  return s.toUpperCase() + d;
}), { propertyIsEnumerable: gb } = Object.prototype, bb = ir("RegExp"), tf = (e, n) => {
  const i = Object.getOwnPropertyDescriptors(e), s = {};
  xa(i, (d, h) => {
    let m;
    (m = n(d, h, e)) !== !1 && (s[h] = m || d);
  }), Object.defineProperties(e, s);
}, yb = (e) => {
  tf(e, (n, i) => {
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
}, _b = (e, n) => {
  const i = {}, s = (d) => {
    d.forEach((h) => {
      i[h] = !0;
    });
  };
  return ho(e) ? s(e) : s(String(e).split(n)), i;
}, vb = () => {
}, wb = (e, n) => e != null && Number.isFinite(e = +e) ? e : n;
function xb(e) {
  return !!(e && Hn(e.append) && e[Yp] === "FormData" && e[wa]);
}
const kb = (e) => {
  const n = /* @__PURE__ */ new WeakSet(), i = (s) => {
    if (Ho(s)) {
      if (n.has(s))
        return;
      if (Bo(s))
        return s;
      if (!("toJSON" in s)) {
        n.add(s);
        let d;
        if (K0(s)) {
          d = [];
          for (const h of s) {
            const m = i(h);
            !mo(m) && d.push(m);
          }
        } else
          d = ho(s) ? [] : {}, xa(s, (h, m) => {
            const b = i(h);
            !mo(b) && (d[m] = b);
          });
        return n.delete(s), d;
      }
    }
    return s;
  };
  return i(e);
}, Eb = ir("AsyncFunction"), Sb = (e) => e && (Ho(e) || Hn(e)) && Hn(e.then) && Hn(e.catch), ef = ((e, n) => e ? setImmediate : n ? ((i, s) => (co.addEventListener(
  "message",
  ({ source: d, data: h }) => {
    d === co && h === i && s.length && s.shift()();
  },
  !1
), (d) => {
  s.push(d), co.postMessage(i, "*");
}))(`axios@${Math.random()}`, []) : (i) => setTimeout(i))(typeof setImmediate == "function", Hn(co.postMessage)), Cb = typeof queueMicrotask < "u" ? queueMicrotask.bind(co) : typeof process < "u" && process.nextTick || ef, nf = (e) => e != null && Hn(e[wa]), Ob = (e) => e != null && ma(e, wa) && nf(e), rt = {
  isArray: ho,
  isArrayBuffer: Xp,
  isBuffer: Bo,
  isFormData: J0,
  isArrayBufferView: q0,
  isString: z0,
  isNumber: Qp,
  isBoolean: j0,
  isObject: Ho,
  isPlainObject: Di,
  isEmptyObject: U0,
  isReadableStream: tb,
  isRequest: eb,
  isResponse: nb,
  isHeaders: rb,
  isUndefined: mo,
  isDate: B0,
  isFile: H0,
  isReactNativeBlob: V0,
  isReactNative: W0,
  isBlob: Y0,
  isRegExp: bb,
  isFunction: Hn,
  isStream: X0,
  isURLSearchParams: Z0,
  isTypedArray: db,
  isFileList: G0,
  forEach: xa,
  merge: Cl,
  extend: ab,
  trim: ob,
  stripBOM: ib,
  inherits: sb,
  toFlatObject: lb,
  kindOf: Ql,
  kindOfTest: ir,
  endsWith: ub,
  toArray: cb,
  forEachEntry: pb,
  matchAll: fb,
  isHTMLForm: hb,
  hasOwnProperty: ha,
  hasOwnProp: ha,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: ma,
  getSafeProp: I0,
  toSafeFlatObject: F0,
  reduceDescriptors: tf,
  freezeMethods: yb,
  toObjectSet: _b,
  toCamelCase: mb,
  noop: vb,
  toFiniteNumber: wb,
  findKey: Jp,
  global: co,
  isContextDefined: Zp,
  isSpecCompliantForm: xb,
  toJSONObject: kb,
  isAsyncFn: Eb,
  isThenable: Sb,
  setImmediate: ef,
  asap: Cb,
  isIterable: nf,
  isSafeIterable: Ob
}, Db = rt.toObjectSet([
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
]), Mb = (e) => {
  const n = {};
  let i, s, d;
  return e && e.split(`
`).forEach(function(m) {
    d = m.indexOf(":"), i = m.substring(0, d).trim().toLowerCase(), s = m.substring(d + 1).trim();
    const b = rt.hasOwnProp(n, i);
    !i || b && rt.hasOwnProp(Db, i) || (i === "set-cookie" ? b ? n[i].push(s) : n[i] = [s] : n[i] = b ? n[i] + ", " + s : s);
  }), n;
};
function Rb(e) {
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
const Tb = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), Lb = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function Jl(e, n) {
  return rt.isArray(e) ? e.map((i) => Jl(i, n)) : Rb(String(e).replace(n, ""));
}
const Ab = (e) => Jl(e, Tb), Nb = (e) => Jl(e, Lb);
function rf(e) {
  const n = /* @__PURE__ */ Object.create(null);
  return rt.forEach(e.toJSON(), (i, s) => {
    n[s] = Nb(i);
  }), n;
}
const Od = Symbol("internals");
function sa(e) {
  return e && String(e).trim().toLowerCase();
}
function Mi(e) {
  return e === !1 || e == null ? e : rt.isArray(e) ? e.map(Mi) : Ab(String(e));
}
function Pb(e) {
  const n = /* @__PURE__ */ Object.create(null), i = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let s;
  for (; s = i.exec(e); )
    n[s[1]] = s[2];
  return n;
}
const $b = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function nl(e) {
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
function Ib(e) {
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
function Fb(e) {
  const n = /* @__PURE__ */ Object.create(null), i = String(e);
  let s = 0, d = !1, h = !1;
  function m(b) {
    const v = nl(i.slice(s, b)), E = v.indexOf("=");
    if (E < 1)
      return;
    const C = nl(v.slice(0, E));
    if (!$b.test(C))
      return;
    const N = C.toLowerCase();
    if (N === "__proto__" || N === "constructor" || N === "prototype")
      return;
    const w = nl(v.slice(E + 1));
    n[N] = Ib(w);
  }
  for (let b = 0; b < i.length; b++) {
    const v = i.charCodeAt(b);
    d ? h ? h = !1 : v === 92 ? h = !0 : v === 34 && (d = !1) : v === 34 ? d = !0 : (v === 44 || v === 59) && (m(b), s = b + 1);
  }
  return m(i.length), n;
}
const qb = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function rl(e, n, i, s, d) {
  if (rt.isFunction(s))
    return s.call(this, n, i);
  if (d && (n = i), !!rt.isString(n)) {
    if (rt.isString(s))
      return n.indexOf(s) !== -1;
    if (rt.isRegExp(s))
      return s.test(n);
  }
}
function zb(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (n, i, s) => i.toUpperCase() + s);
}
function jb(e, n) {
  const i = rt.toCamelCase(" " + n);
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
    function h(b, v, E) {
      const C = sa(v);
      if (!C)
        return;
      const N = rt.findKey(d, C);
      (!N || d[N] === void 0 || E === !0 || E === void 0 && d[N] !== !1) && (d[N || v] = Mi(b));
    }
    const m = (b, v) => rt.forEach(b, (E, C) => h(E, C, v));
    if (rt.isPlainObject(n) || n instanceof this.constructor)
      m(n, i);
    else if (rt.isString(n) && (n = n.trim()) && !qb(n))
      m(Mb(n), i);
    else if (rt.isObject(n) && rt.isSafeIterable(n)) {
      let b = /* @__PURE__ */ Object.create(null), v, E;
      for (const C of n) {
        if (!rt.isArray(C))
          throw new TypeError("Object iterator must return a key-value pair");
        E = C[0], rt.hasOwnProp(b, E) ? (v = b[E], b[E] = rt.isArray(v) ? [...v, C[1]] : [v, C[1]]) : b[E] = C[1];
      }
      m(b, i);
    } else
      n != null && h(i, n, s);
    return this;
  }
  get(n, i) {
    if (n = sa(n), n) {
      const s = rt.findKey(this, n);
      if (s) {
        const d = this[s];
        if (!i)
          return d;
        if (i === !0)
          return Pb(d);
        if (rt.isFunction(i))
          return i.call(this, d, s);
        if (rt.isRegExp(i))
          return i.exec(d);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(n, i) {
    if (n = sa(n), n) {
      const s = rt.findKey(this, n);
      return !!(s && this[s] !== void 0 && (!i || rl(this, this[s], s, i)));
    }
    return !1;
  }
  delete(n, i) {
    const s = this;
    let d = !1;
    function h(m) {
      if (m = sa(m), m) {
        const b = rt.findKey(s, m);
        b && (!i || rl(s, s[b], b, i)) && (delete s[b], d = !0);
      }
    }
    return rt.isArray(n) ? n.forEach(h) : h(n), d;
  }
  clear(n) {
    const i = Object.keys(this);
    let s = i.length, d = !1;
    for (; s--; ) {
      const h = i[s];
      (!n || rl(this, this[h], h, n, !0)) && (delete this[h], d = !0);
    }
    return d;
  }
  normalize(n) {
    const i = this, s = {};
    return rt.forEach(this, (d, h) => {
      const m = rt.findKey(s, h);
      if (m) {
        i[m] = Mi(d), delete i[h];
        return;
      }
      const b = n ? zb(h) : String(h).trim();
      b !== h && delete i[h], i[b] = Mi(d), s[b] = !0;
    }), this;
  }
  concat(...n) {
    return this.constructor.concat(this, ...n);
  }
  toJSON(n) {
    const i = /* @__PURE__ */ Object.create(null);
    return rt.forEach(this, (s, d) => {
      s != null && s !== !1 && (i[d] = n && rt.isArray(s) ? s.join(", ") : s);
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
    return rt.isArray(n) ? n : n == null || n === !1 ? [] : [n];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(n) {
    return n instanceof this ? n : new this(n);
  }
  static parseParameters(n) {
    return Fb(n);
  }
  static concat(n, ...i) {
    const s = new this(n);
    return i.forEach((d) => s.set(d)), s;
  }
  static accessor(n) {
    const s = (this[Od] = this[Od] = {
      accessors: {}
    }).accessors, d = this.prototype;
    function h(m) {
      const b = sa(m);
      s[b] || (jb(d, m), s[b] = !0);
    }
    return rt.isArray(n) ? n.forEach(h) : h(n), this;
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
rt.reduceDescriptors(An.prototype, ({ value: e }, n) => {
  let i = n[0].toUpperCase() + n.slice(1);
  return {
    get: () => e,
    set(s) {
      this[i] = s;
    }
  };
});
rt.freezeMethods(An);
const $i = "[REDACTED ****]";
function Ub(e) {
  if (rt.hasOwnProp(e, "toJSON"))
    return !0;
  let n = Object.getPrototypeOf(e);
  for (; n && n !== Object.prototype; ) {
    if (rt.hasOwnProp(n, "toJSON"))
      return !0;
    n = Object.getPrototypeOf(n);
  }
  return !1;
}
function Bb(e, n) {
  const i = new Set(n.map((h) => String(h).toLowerCase())), s = [], d = (h) => {
    if (h === null || typeof h != "object" || rt.isBuffer(h)) return h;
    if (s.indexOf(h) !== -1) return;
    h instanceof An && (h = h.toJSON()), s.push(h);
    let m;
    if (rt.isArray(h))
      m = [], h.forEach((b, v) => {
        const E = d(b);
        rt.isUndefined(E) || (m[v] = E);
      });
    else {
      if (!rt.isPlainObject(h) && Ub(h))
        return s.pop(), h;
      m = /* @__PURE__ */ Object.create(null);
      for (const [b, v] of Object.entries(h)) {
        const E = i.has(b.toLowerCase()) ? $i : d(v);
        rt.isUndefined(E) || (m[b] = E);
      }
    }
    return s.pop(), m;
  };
  return d(e);
}
function Dd(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function Hb(e) {
  return e.errors.map((i) => {
    try {
      return i && i.message ? Dd(i.message) : Dd(i);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
let Zt = class of extends Error {
  static from(n, i, s, d, h, m) {
    let b = n.message;
    !b && rt.isArray(n.errors) && n.errors.length && (b = Hb(n));
    const v = new of(b, i || n.code, s, d, h);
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
    const n = this.config, i = n && rt.hasOwnProp(n, "redact") ? n.redact : void 0, s = rt.isArray(i) && i.length > 0 ? Bb(n, i) : rt.toJSONObject(n);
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
Zt.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
Zt.ERR_BAD_OPTION = "ERR_BAD_OPTION";
Zt.ECONNABORTED = "ECONNABORTED";
Zt.ETIMEDOUT = "ETIMEDOUT";
Zt.ECONNREFUSED = "ECONNREFUSED";
Zt.ERR_NETWORK = "ERR_NETWORK";
Zt.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
Zt.ERR_DEPRECATED = "ERR_DEPRECATED";
Zt.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
Zt.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
Zt.ERR_CANCELED = "ERR_CANCELED";
Zt.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
Zt.ERR_INVALID_URL = "ERR_INVALID_URL";
Zt.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const Vb = null, af = 100;
function Ol(e) {
  return rt.isPlainObject(e) || rt.isArray(e);
}
function sf(e) {
  return rt.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function ol(e, n, i) {
  return e ? e.concat(n).map(function(d, h) {
    return d = sf(d), !i && h ? "[" + d + "]" : d;
  }).join(i ? "." : "") : n;
}
function Wb(e) {
  return rt.isArray(e) && !e.some(Ol);
}
const Yb = rt.toFlatObject(rt, {}, null, function(n) {
  return /^is[A-Z]/.test(n);
});
function Wi(e, n, i) {
  if (!rt.isObject(e))
    throw new TypeError("target must be an object");
  n = n || new FormData();
  const s = (D, Q) => {
    const X = rt.getSafeProp(i, D);
    return rt.isUndefined(X) ? Q : X;
  }, d = s("metaTokens", !0), h = s("visitor") || R, m = s("dots", !1), b = s("indexes", !1), v = s("Blob") || typeof Blob < "u" && Blob, E = s("maxDepth", af), C = v && rt.isSpecCompliantForm(n), N = [];
  if (!rt.isFunction(h))
    throw new TypeError("visitor must be a function");
  function w(D) {
    if (D === null) return "";
    if (rt.isDate(D))
      return D.toISOString();
    if (rt.isBoolean(D))
      return D.toString();
    if (!C && rt.isBlob(D))
      throw new Zt("Blob is not supported. Use a Buffer instead.");
    if (rt.isArrayBuffer(D) || rt.isTypedArray(D)) {
      if (C && typeof v == "function")
        return new v([D]);
      throw new Zt(
        "Blob is not supported. Use a Buffer instead.",
        Zt.ERR_NOT_SUPPORT
      );
    }
    return D;
  }
  function F(D) {
    if (D > E)
      throw new Zt(
        "Object is too deeply nested (" + D + " levels). Max depth: " + E,
        Zt.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function B(D, Q) {
    if (E === 1 / 0)
      return JSON.stringify(D);
    const X = [];
    return JSON.stringify(D, function(gt, J) {
      if (!rt.isObject(J))
        return J;
      for (; X.length && X[X.length - 1] !== this; )
        X.pop();
      return X.push(J), F(Q + X.length - 1), J;
    });
  }
  function R(D, Q, X) {
    let ct = D;
    if (rt.isReactNative(n) && rt.isReactNativeBlob(D))
      return n.append(ol(X, Q, m), w(D)), !1;
    if (D && !X && typeof D == "object") {
      if (rt.endsWith(Q, "{}"))
        Q = d ? Q : Q.slice(0, -2), D = B(D, 1);
      else if (rt.isArray(D) && Wb(D) || (rt.isFileList(D) || rt.endsWith(Q, "[]")) && (ct = rt.toArray(D)))
        return Q = sf(Q), ct.forEach(function(J, Rt) {
          !(rt.isUndefined(J) || J === null) && n.append(
            // eslint-disable-next-line no-nested-ternary
            b === !0 ? ol([Q], Rt, m) : b === null ? Q : Q + "[]",
            w(J)
          );
        }), !1;
    }
    return Ol(D) ? !0 : (n.append(ol(X, Q, m), w(D)), !1);
  }
  const V = Object.assign(Yb, {
    defaultVisitor: R,
    convertValue: w,
    isVisitable: Ol
  });
  function O(D, Q, X = 0) {
    if (!rt.isUndefined(D)) {
      if (F(X), N.indexOf(D) !== -1)
        throw new Error("Circular reference detected in " + Q.join("."));
      N.push(D), rt.forEach(D, function(gt, J) {
        (!(rt.isUndefined(gt) || gt === null) && h.call(n, gt, rt.isString(J) ? J.trim() : J, Q, V)) === !0 && O(gt, Q ? Q.concat(J) : [J], X + 1);
      }), N.pop();
    }
  }
  if (!rt.isObject(e))
    throw new TypeError("data must be an object");
  return O(e), n;
}
function Md(e) {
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
function Zl(e, n) {
  this._pairs = [], e && Wi(e, this, n);
}
const lf = Zl.prototype;
lf.append = function(n, i) {
  this._pairs.push([n, i]);
};
lf.toString = function(n) {
  const i = n ? (s) => n.call(this, s, Md) : Md;
  return this._pairs.map(function(d) {
    return i(d[0]) + "=" + i(d[1]);
  }, "").join("&");
};
function Gb(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function uf(e, n, i) {
  if (!n)
    return e;
  e = e || "";
  const s = rt.isFunction(i) ? {
    serialize: i
  } : i, d = rt.getSafeProp(s, "encode") || Gb, h = rt.getSafeProp(s, "serialize");
  let m;
  if (h ? m = h(n, s) : m = rt.isURLSearchParams(n) ? n.toString() : new Zl(n, s).toString(d), m) {
    const b = e.indexOf("#");
    b !== -1 && (e = e.slice(0, b)), e += (e.indexOf("?") === -1 ? "?" : "&") + m;
  }
  return e;
}
const la = Symbol("internals");
function cf(e) {
  return e ? e.length : 0;
}
function Rd(e) {
  if (e)
    for (; e.length && e[e.length - 1] === null; )
      e.pop();
}
function ua(e, n) {
  const i = e.handlers, s = cf(i);
  i !== n.handlersRef ? (n.handlersRef = i, n.handlerEntries.clear()) : s !== n.handlersLength && (s ? n.handlerEntries.forEach(function(h, m) {
    i[h.index] !== h.handler && n.handlerEntries.delete(m);
  }) : n.handlerEntries.clear()), n.handlersLength = s;
}
class Td {
  constructor() {
    this.handlers = [], this[la] = {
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
    }, h = this[la];
    this.handlers == null && (this.handlers = []), ua(this, h);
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
    const i = this[la];
    ua(this, i);
    const s = i.handlerEntries.get(n);
    if (s) {
      if (i.handlerEntries.delete(n), this.handlers[s.index] !== s.handler)
        return;
      this.handlers[s.index] = null, i.iterationDepth || (Rd(this.handlers), i.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], ua(this, this[la]));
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
    const i = this[la];
    ua(this, i), i.iterationDepth++;
    try {
      rt.forEach(this.handlers, function(d) {
        d !== null && n(d);
      });
    } finally {
      --i.iterationDepth || (ua(this, i), Rd(this.handlers), i.handlersLength = cf(this.handlers));
    }
  }
}
const tu = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0
}, Kb = typeof URLSearchParams < "u" ? URLSearchParams : Zl, Xb = typeof FormData < "u" ? FormData : null, Qb = typeof Blob < "u" ? Blob : null, Jb = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Kb,
    FormData: Xb,
    Blob: Qb
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, eu = typeof window < "u" && typeof document < "u", Dl = typeof navigator == "object" && navigator || void 0, Zb = eu && (!Dl || ["ReactNative", "NativeScript", "NS"].indexOf(Dl.product) < 0), ty = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", ey = eu && window.location.href || "http://localhost", ny = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: eu,
  hasStandardBrowserEnv: Zb,
  hasStandardBrowserWebWorkerEnv: ty,
  navigator: Dl,
  origin: ey
}, Symbol.toStringTag, { value: "Module" })), _n = {
  ...ny,
  ...Jb
};
function ry(e, n) {
  return Wi(e, new _n.classes.URLSearchParams(), {
    visitor: function(i, s, d, h) {
      return _n.isNode && rt.isBuffer(i) ? (this.append(s, i.toString("base64")), !1) : h.defaultVisitor.apply(this, arguments);
    },
    ...n
  });
}
const Ld = af;
function df(e) {
  if (e > Ld)
    throw new Zt(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + Ld,
      Zt.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function oy(e) {
  const n = [], i = /[^.[\]]+|\[([^.[\]]*)]/g;
  let s;
  for (; (s = i.exec(e)) !== null; )
    df(n.length), n.push(s[0] === "[]" ? "" : s[1] || s[0]);
  return n;
}
function ay(e) {
  const n = {}, i = Object.keys(e);
  let s;
  const d = i.length;
  let h;
  for (s = 0; s < d; s++)
    h = i[s], n[h] = e[h];
  return n;
}
function pf(e) {
  function n(i, s, d, h) {
    df(h);
    let m = i[h++];
    if (m === "__proto__") return !0;
    const b = Number.isFinite(+m), v = h >= i.length;
    return m = !m && rt.isArray(d) ? d.length : m, v ? (rt.hasOwnProp(d, m) ? d[m] = rt.isArray(d[m]) ? d[m].concat(s) : [d[m], s] : d[m] = s, !b) : ((!rt.hasOwnProp(d, m) || !rt.isObject(d[m])) && (d[m] = []), n(i, s, d[m], h) && rt.isArray(d[m]) && (d[m] = ay(d[m])), !b);
  }
  if (rt.isFormData(e) && rt.isFunction(e.entries)) {
    const i = {};
    return rt.forEachEntry(e, (s, d) => {
      n(oy(s), d, i, 0);
    }), i;
  }
  return null;
}
const ff = Object.freeze([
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
]), Po = (e, n) => e != null && rt.hasOwnProp(e, n) ? e[n] : void 0;
function iy(e, n, i) {
  if (rt.isString(e))
    try {
      return (n || JSON.parse)(e), rt.trim(e);
    } catch (s) {
      if (s.name !== "SyntaxError")
        throw s;
    }
  return (i || JSON.stringify)(e);
}
const ka = {
  transitional: tu,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(n, i) {
      const s = i.getContentType() || "", d = s.indexOf("application/json") > -1, h = rt.isObject(n);
      if (h && rt.isHTMLForm(n) && (n = new FormData(n)), rt.isFormData(n))
        return d ? JSON.stringify(pf(n)) : n;
      if (rt.isArrayBuffer(n) || rt.isBuffer(n) || rt.isStream(n) || rt.isFile(n) || rt.isBlob(n) || rt.isReadableStream(n))
        return n;
      if (rt.isArrayBufferView(n))
        return n.buffer;
      if (rt.isURLSearchParams(n))
        return i.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), n.toString();
      let b;
      if (h) {
        const v = Po(this, "formSerializer");
        if (s.indexOf("application/x-www-form-urlencoded") > -1)
          return ry(n, v).toString();
        if ((b = rt.isFileList(n)) || s.indexOf("multipart/form-data") > -1) {
          const E = Po(this, "env"), C = E && E.FormData;
          return Wi(
            b ? { "files[]": n } : n,
            C && new C(),
            v
          );
        }
      }
      return h || d ? (i.setContentType("application/json", !1), iy(n)) : n;
    }
  ],
  transformResponse: [
    function(n) {
      const i = Po(this, "transitional") || ka.transitional, s = i && i.forcedJSONParsing, d = Po(this, "responseType"), h = d === "json";
      if (rt.isResponse(n) || rt.isReadableStream(n))
        return n;
      if (n && rt.isString(n) && (s && !d || h)) {
        const b = !(i && i.silentJSONParsing) && h;
        try {
          return JSON.parse(n, Po(this, "parseReviver"));
        } catch (v) {
          if (b)
            throw v.name === "SyntaxError" ? Zt.from(v, Zt.ERR_BAD_RESPONSE, this, null, Po(this, "response")) : v;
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
    FormData: _n.classes.FormData,
    Blob: _n.classes.Blob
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
rt.forEach(ff, (e) => {
  ka.headers[e] = {};
});
function al(e, n) {
  const i = this || ka, s = n || i, d = An.from(s.headers);
  let h = s.data;
  return rt.forEach(e, function(b) {
    h = b.call(i, h, d.normalize(), n ? n.status : void 0);
  }), d.normalize(), h;
}
function hf(e) {
  return !!(e && e.__CANCEL__);
}
let Ea = class extends Zt {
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
    super(n ?? "canceled", Zt.ERR_CANCELED, i, s), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function mf(e, n, i) {
  const s = i.config.validateStatus;
  !i.status || !s || s(i.status) ? e(i) : n(new Zt(
    "Request failed with status code " + i.status,
    i.status >= 400 && i.status < 500 ? Zt.ERR_BAD_REQUEST : Zt.ERR_BAD_RESPONSE,
    i.config,
    i.request,
    i
  ));
}
const sy = /[\t\n\r]/g;
function gf(e) {
  if (typeof e != "string")
    return e;
  let n = 0;
  for (; n < e.length && e.charCodeAt(n) <= 32; )
    n++;
  return e.slice(n).replace(sy, "");
}
function il(e) {
  const n = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return n && n[1] || "";
}
function ly(e, n) {
  e = e || 10;
  const i = new Array(e), s = new Array(e);
  let d = 0, h = 0, m;
  return n = n !== void 0 ? n : 1e3, function(v) {
    const E = Date.now(), C = s[h];
    m || (m = E), i[d] = v, s[d] = E;
    let N = h, w = 0;
    for (; N !== d; )
      w += i[N++], N = N % e;
    if (d = (d + 1) % e, d === h && (h = (h + 1) % e), E - m < n)
      return;
    const F = C && E - C;
    return F ? Math.round(w * 1e3 / F) : void 0;
  };
}
function uy(e, n) {
  let i = 0, s = 1e3 / n, d, h;
  const m = (C, N = Date.now()) => {
    i = N, d = null, h && (clearTimeout(h), h = null), e(...C);
  };
  return [(...C) => {
    const N = Date.now(), w = N - i;
    w >= s ? m(C, N) : (d = C, h || (h = setTimeout(() => {
      h = null, m(d);
    }, s - w)));
  }, () => d && m(d), (...C) => m(C)];
}
const Ii = (e, n, i = 3) => {
  let s = 0;
  const d = ly(50, 250);
  return uy((h) => {
    if (!h || !rt.isNumber(h.loaded))
      return;
    const m = h.loaded, b = h.lengthComputable ? h.total : void 0, v = Math.max(0, b != null ? Math.min(m, b) : m), E = Math.max(0, v - s), C = d(E);
    s = Math.max(s, v);
    const N = {
      loaded: v,
      total: b,
      progress: b ? v / b : void 0,
      bytes: E,
      rate: C || void 0,
      estimated: C && b ? (b - v) / C : void 0,
      event: h,
      lengthComputable: b != null,
      [n ? "download" : "upload"]: !0
    };
    e(N);
  }, i);
}, Ad = (e, n) => {
  const i = e != null;
  return [
    (s) => n[0]({
      lengthComputable: i,
      total: e,
      loaded: s
    }),
    n[1]
  ];
}, Nd = (e, n = rt.asap) => (...i) => n(() => e(...i)), cy = _n.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, n) => (i) => (i = new URL(i, _n.origin), e.protocol === i.protocol && e.host === i.host && (n || e.port === i.port)))(
  new URL(_n.origin),
  _n.navigator && /(msie|trident)/i.test(_n.navigator.userAgent)
) : () => !0, dy = _n.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, n, i, s, d, h, m) {
      if (typeof document > "u") return;
      const b = [`${e}=${encodeURIComponent(n)}`];
      rt.isNumber(i) && b.push(`expires=${new Date(i).toUTCString()}`), rt.isString(s) && b.push(`path=${s}`), rt.isString(d) && b.push(`domain=${d}`), h === !0 && b.push("secure"), rt.isString(m) && b.push(`SameSite=${m}`), document.cookie = b.join("; ");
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
function py(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function fy(e, n) {
  if (!n)
    return e;
  let i = e.length;
  for (; i > 0 && e.charCodeAt(i - 1) === 47; )
    i--;
  return e.slice(0, i) + "/" + n.replace(/^\/+/, "");
}
const hy = /^https?:(?!\/\/)/i;
function my(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (n, i, s = "") => `${i}${s}${$i}`);
}
function gy(e) {
  const n = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${$i}@`), i = n.indexOf("#"), d = (i === -1 ? n : n.slice(0, i)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${$i}`
  );
  return i === -1 ? d : `${d}#${my(n.slice(i + 1))}`;
}
function Pd(e, n) {
  if (typeof e == "string") {
    const i = gf(e);
    if (hy.test(i))
      throw new Zt(
        `Invalid URL ${JSON.stringify(gy(i))}: missing "//" after protocol`,
        Zt.ERR_INVALID_URL,
        n
      );
  }
}
function bf(e, n, i, s) {
  Pd(n, s);
  let d = !py(n);
  return e && (d || i === !1) ? (Pd(e, s), fy(e, n)) : n;
}
const $d = (e) => e instanceof An ? { ...e } : e, by = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
  Object.getOwnPropertySymbols(e).filter(
    (n) => Object.getOwnPropertyDescriptor(e, n).enumerable
  )
) : Object.keys(e);
function go(e, n) {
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
  function s(C, N, w, F) {
    return rt.isPlainObject(C) && rt.isPlainObject(N) ? rt.merge.call({ caseless: F }, C, N) : rt.isPlainObject(N) ? rt.merge({}, N) : rt.isArray(N) ? N.slice() : N;
  }
  function d(C, N, w, F) {
    if (rt.isUndefined(N)) {
      if (!rt.isUndefined(C))
        return s(void 0, C, w, F);
    } else return s(C, N, w, F);
  }
  function h(C, N) {
    if (!rt.isUndefined(N))
      return s(void 0, N);
  }
  function m(C, N) {
    if (rt.isUndefined(N)) {
      if (!rt.isUndefined(C))
        return s(void 0, C);
    } else return s(void 0, N);
  }
  function b(C) {
    const N = rt.hasOwnProp(n, "transitional") ? n.transitional : void 0;
    if (!rt.isUndefined(N))
      if (rt.isPlainObject(N)) {
        if (rt.hasOwnProp(N, C))
          return N[C];
      } else
        return;
    const w = rt.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (rt.isPlainObject(w) && rt.hasOwnProp(w, C))
      return w[C];
  }
  function v(C, N, w) {
    if (rt.hasOwnProp(n, w))
      return s(C, N);
    if (rt.hasOwnProp(e, w))
      return s(void 0, C);
  }
  const E = {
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
    headers: (C, N, w) => d($d(C), $d(N), w, !0)
  };
  return rt.forEach(by({ ...e, ...n }), function(N) {
    if (N === "__proto__" || N === "constructor" || N === "prototype") return;
    const w = rt.hasOwnProp(E, N) ? E[N] : d, F = rt.hasOwnProp(e, N) ? e[N] : void 0, B = rt.hasOwnProp(n, N) ? n[N] : void 0, R = w(F, B, N);
    rt.isUndefined(R) && w !== v || (i[N] = R);
  }), rt.hasOwnProp(n, "validateStatus") && rt.isUndefined(n.validateStatus) && b("validateStatusUndefinedResolves") === !1 && (rt.hasOwnProp(e, "validateStatus") ? i.validateStatus = s(void 0, e.validateStatus) : delete i.validateStatus), i;
}
const yy = ["content-type", "content-length"];
function _y(e, n, i) {
  if (i !== "content-only") {
    e.set(n);
    return;
  }
  Object.entries(n || {}).forEach(([s, d]) => {
    yy.includes(s.toLowerCase()) && e.set(s, d);
  });
}
const vy = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (n, i) => String.fromCharCode(parseInt(i, 16))
);
function yf(e) {
  const n = go({}, e), i = (w) => rt.hasOwnProp(n, w) ? n[w] : void 0, s = i("data");
  let d = i("withXSRFToken");
  const h = i("xsrfHeaderName"), m = i("xsrfCookieName");
  let b = i("headers");
  const v = i("auth"), E = i("baseURL"), C = i("allowAbsoluteUrls"), N = i("url");
  if (n.headers = b = An.from(b), n.url = uf(
    bf(E, N, C, n),
    i("params"),
    i("paramsSerializer")
  ), v) {
    const w = rt.getSafeProp(v, "username") || "", F = rt.getSafeProp(v, "password") || "";
    try {
      b.set(
        "Authorization",
        "Basic " + btoa(w + ":" + (F ? vy(F) : ""))
      );
    } catch (B) {
      throw Zt.from(B, Zt.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (rt.isFormData(s)) {
    const w = rt.getSafeProp(s, "getHeaders");
    _n.hasStandardBrowserEnv || _n.hasStandardBrowserWebWorkerEnv || rt.isReactNative(s) ? b.setContentType(void 0) : rt.isFunction(w) && _y(b, w.call(s), i("formDataHeaderPolicy"));
  }
  if (_n.hasStandardBrowserEnv && (rt.isFunction(d) && (d = d(n)), d === !0 || d == null && cy(n.url))) {
    const F = h && m && dy.read(m);
    F && b.set(h, F);
  }
  return n;
}
const wy = typeof XMLHttpRequest < "u", xy = wy && function(e) {
  return new Promise(function(i, s) {
    const d = yf(e);
    let h = d.data;
    const m = An.from(d.headers).normalize();
    let { responseType: b, onUploadProgress: v, onDownloadProgress: E } = d, C, N, w, F, B, R;
    function V() {
      F && F(), B && B(), d.cancelToken && d.cancelToken.unsubscribe(C), d.signal && d.signal.removeEventListener("abort", C);
    }
    let O = new XMLHttpRequest();
    O.open(d.method.toUpperCase(), d.url, !0), O.timeout = d.timeout;
    function D(X) {
      if (!O)
        return;
      if (O.status === 0 && (il(gf(d.url)) || il(_n.origin)) !== "file" && !(O.responseURL && O.responseURL.startsWith("file:"))) {
        s(new Zt("Request aborted", Zt.ECONNABORTED, e, O)), V(), O = null;
        return;
      }
      try {
        X ? R && R(X) : B && B();
      } catch (Rt) {
        setTimeout(() => {
          throw Rt;
        });
      }
      if (!O)
        return;
      const ct = An.from(
        "getAllResponseHeaders" in O && O.getAllResponseHeaders()
      ), J = {
        data: !b || b === "text" || b === "json" ? O.responseText : O.response,
        status: O.status,
        statusText: O.statusText,
        headers: ct,
        config: e,
        request: O
      };
      mf(
        function(vt) {
          i(vt), V();
        },
        function(vt) {
          s(vt), V();
        },
        J
      ), O = null;
    }
    "onloadend" in O ? O.onloadend = D : O.onreadystatechange = function() {
      !O || O.readyState !== 4 || O.status === 0 && !(O.responseURL && O.responseURL.startsWith("file:")) || setTimeout(D);
    }, O.onabort = function() {
      O && (s(new Zt("Request aborted", Zt.ECONNABORTED, e, O)), V(), O = null);
    }, O.onerror = function(ct) {
      const gt = ct && ct.message ? ct.message : "Network Error", J = new Zt(gt, Zt.ERR_NETWORK, e, O);
      J.event = ct || null, s(J), V(), O = null;
    }, O.ontimeout = function() {
      let ct = d.timeout ? "timeout of " + d.timeout + "ms exceeded" : "timeout exceeded";
      const gt = d.transitional || tu;
      d.timeoutErrorMessage && (ct = d.timeoutErrorMessage), s(
        new Zt(
          ct,
          gt.clarifyTimeoutError ? Zt.ETIMEDOUT : Zt.ECONNABORTED,
          e,
          O
        )
      ), V(), O = null;
    }, h === void 0 && m.setContentType(null), "setRequestHeader" in O && rt.forEach(rf(m), function(ct, gt) {
      O.setRequestHeader(gt, ct);
    }), rt.isUndefined(d.withCredentials) || (O.withCredentials = !!d.withCredentials), b && b !== "json" && (O.responseType = d.responseType), E && ([w, B, R] = Ii(
      E,
      !0
    ), O.addEventListener("progress", w)), v && O.upload && ([N, F] = Ii(v), O.upload.addEventListener("progress", N), O.upload.addEventListener("loadend", F)), (d.cancelToken || d.signal) && (C = (X) => {
      O && (s(!X || X.type ? new Ea(null, e, O) : X), O.abort(), V(), O = null);
    }, d.cancelToken && d.cancelToken.subscribe(C), d.signal && (d.signal.aborted ? C() : d.signal.addEventListener("abort", C)));
    const Q = il(d.url);
    if (Q && !_n.protocols.includes(Q)) {
      s(
        new Zt(
          "Unsupported protocol " + Q + ":",
          Zt.ERR_BAD_REQUEST,
          e
        )
      ), V();
      return;
    }
    O.send(h || null);
  });
}, ky = (e, n) => {
  if (e = e ? e.filter(Boolean) : [], !n && !e.length)
    return;
  const i = new AbortController();
  let s = !1;
  const d = function(v) {
    if (!s) {
      s = !0, m();
      const E = v instanceof Error ? v : this.reason;
      i.abort(
        E instanceof Zt ? E : new Ea(E instanceof Error ? E.message : E)
      );
    }
  };
  let h = n && setTimeout(() => {
    h = null, d(new Zt(`timeout of ${n}ms exceeded`, Zt.ETIMEDOUT));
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
  const { signal: b } = i;
  return b.unsubscribe = () => rt.asap(m), b;
}, Ey = function* (e, n) {
  let i = e.byteLength;
  if (i < n) {
    yield e;
    return;
  }
  let s = 0, d;
  for (; s < i; )
    d = s + n, yield e.slice(s, d), s = d;
}, Sy = async function* (e, n) {
  for await (const i of Cy(e))
    yield* Ey(i, n);
}, Cy = async function* (e) {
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
}, Id = (e, n, i, s) => {
  const d = Sy(e, n);
  let h = 0, m, b = (v) => {
    m || (m = !0, s && s(v));
  };
  return new ReadableStream(
    {
      async pull(v) {
        try {
          const { done: E, value: C } = await d.next();
          if (E) {
            b(), v.close();
            return;
          }
          let N = C.byteLength;
          if (i) {
            let w = h += N;
            i(w);
          }
          v.enqueue(new Uint8Array(C));
        } catch (E) {
          throw b(E), E;
        }
      },
      cancel(v) {
        return b(v), d.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, Fd = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, _f = (e, n, i) => n + 2 < i && Fd(e.charCodeAt(n + 1)) && Fd(e.charCodeAt(n + 2)), qd = (e) => e <= 57 ? e - 48 : (e & 223) - 55, Oy = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, Dy = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, My = (e) => {
  const n = Math.floor(e / 4), i = e % 4;
  return n * 3 + (i === 2 ? 1 : i === 3 ? 2 : 0);
}, Ry = (e) => {
  const n = e.length;
  let i = 0;
  return n > 0 && e.charCodeAt(n - 1) === 61 && (i++, n > 1 && e.charCodeAt(n - 2) === 61 && i++), Math.floor((n - i) * 3 / 4);
}, Ty = (e) => {
  const n = e.length;
  let i = 0, s = 0, d = !1;
  for (let h = 0; h < n; h++) {
    let m = e.charCodeAt(h);
    if (m === 37 && _f(e, h, n) && (m = qd(e.charCodeAt(h + 1)) * 16 + qd(e.charCodeAt(h + 2)), h += 2), !Dy(m)) {
      if (m === 61) {
        s++;
        continue;
      }
      if (!Oy(m) || s > 0) {
        d = !0;
        continue;
      }
      i++;
    }
  }
  return d || s > 2 || s > 0 && (i + s) % 4 !== 0 || i % 4 === 1 ? Ry(e) : My(i);
}, Ly = (e, n) => {
  if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
  const i = e.indexOf(",");
  if (i < 0) return 0;
  const s = e.slice(5, i), d = e.slice(i + 1);
  if (/;base64/i.test(s))
    return n(d);
  let m = 0;
  for (let b = 0, v = d.length; b < v; b++) {
    const E = d.charCodeAt(b);
    if (E === 37 && _f(d, b, v))
      m += 1, b += 2;
    else if (E < 128)
      m += 1;
    else if (E < 2048)
      m += 2;
    else if (E >= 55296 && E <= 56319 && b + 1 < v) {
      const C = d.charCodeAt(b + 1);
      C >= 56320 && C <= 57343 ? (m += 4, b++) : m += 3;
    } else
      m += 3;
  }
  return m;
};
function Ay(e) {
  const n = typeof e == "string" ? e.indexOf("#") : -1;
  return Ly(
    n === -1 ? e : e.slice(0, n),
    Ty
  );
}
const nu = "1.20.0", zd = 64 * 1024, Ny = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: vi } = rt, Py = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (n, i) => String.fromCharCode(parseInt(i, 16))
), jd = (e) => {
  if (!rt.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, Ud = (e, ...n) => {
  try {
    return !!e(...n);
  } catch {
    return !1;
  }
}, $y = (e) => {
  const n = e.indexOf("://");
  let i = e;
  return n !== -1 && (i = i.slice(n + 3)), i.includes("@") || i.includes(":");
}, Iy = (e) => {
  const n = rt.global !== void 0 && rt.global !== null ? rt.global : globalThis, { ReadableStream: i, TextEncoder: s } = n;
  e = rt.merge.call(
    {
      skipUndefined: !0
    },
    {
      Request: n.Request,
      Response: n.Response
    },
    e
  );
  const { fetch: d, Request: h, Response: m } = e, b = d ? vi(d) : typeof fetch == "function", v = vi(h), E = vi(m);
  if (!b)
    return !1;
  const C = b && vi(i), N = b && (typeof s == "function" ? /* @__PURE__ */ ((O) => (D) => O.encode(D))(new s()) : async (O) => new Uint8Array(await new h(O).arrayBuffer())), w = v && C && Ud(() => {
    let O = !1;
    const D = new h(_n.origin, {
      body: new i(),
      method: "POST",
      get duplex() {
        return O = !0, "half";
      }
    }), Q = D.headers.has("Content-Type");
    return D.body != null && D.body.cancel(), O && !Q;
  }), F = E && C && Ud(() => rt.isReadableStream(new m("").body)), B = {
    stream: F && ((O) => O.body)
  };
  b && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((O) => {
    !B[O] && (B[O] = (D, Q) => {
      let X = D && D[O];
      if (X)
        return X.call(D);
      throw new Zt(
        `Response type '${O}' is not supported`,
        Zt.ERR_NOT_SUPPORT,
        Q
      );
    });
  });
  const R = async (O) => {
    if (O == null)
      return 0;
    if (rt.isBlob(O))
      return O.size;
    if (rt.isSpecCompliantForm(O))
      return (await new h(_n.origin, {
        method: "POST",
        body: O
      }).arrayBuffer()).byteLength;
    if (rt.isArrayBufferView(O) || rt.isArrayBuffer(O))
      return O.byteLength;
    if (rt.isURLSearchParams(O) && (O = O + ""), rt.isString(O))
      return (await N(O)).byteLength;
  }, V = async (O, D) => {
    const Q = rt.toFiniteNumber(O.getContentLength());
    return Q ?? R(D);
  };
  return async (O) => {
    let {
      url: D,
      method: Q,
      data: X,
      signal: ct,
      cancelToken: gt,
      timeout: J,
      onDownloadProgress: Rt,
      onUploadProgress: vt,
      responseType: At,
      headers: Ut,
      withCredentials: ee = "same-origin",
      fetchOptions: ne,
      maxContentLength: dt,
      maxBodyLength: ge,
      maxRedirects: yt
    } = yf(O);
    const Mt = rt.isNumber(dt) && dt > -1, re = rt.isNumber(ge) && ge > -1, xe = (le) => rt.hasOwnProp(O, le) ? O[le] : void 0;
    let Et = d || fetch;
    At = At ? (At + "").toLowerCase() : "text";
    let ce = ky(
      [ct, gt && gt.toAbortSignal()],
      J
    ), qt = null;
    const fe = ce && ce.unsubscribe && (() => {
      ce.unsubscribe();
    });
    let Re, $e = null;
    const Le = () => new Zt(
      "Request body larger than maxBodyLength limit",
      Zt.ERR_BAD_REQUEST,
      O,
      qt
    );
    try {
      let le;
      const be = xe("auth");
      if (be) {
        const wt = rt.getSafeProp(be, "username") || "", W = rt.getSafeProp(be, "password") || "";
        le = {
          username: wt,
          password: W
        };
      }
      if ($y(D)) {
        const wt = new URL(D, _n.origin);
        if (!le && (wt.username || wt.password)) {
          const W = jd(wt.username), U = jd(wt.password);
          le = {
            username: W,
            password: U
          };
        }
        (wt.username || wt.password) && (wt.username = "", wt.password = "", D = wt.href);
      }
      if (le && (Ut.delete("authorization"), Ut.set(
        "Authorization",
        "Basic " + btoa(Py((le.username || "") + ":" + (le.password || "")))
      )), Mt && typeof D == "string" && D.startsWith("data:") && Ay(D) > dt)
        throw new Zt(
          "maxContentLength size of " + dt + " exceeded",
          Zt.ERR_BAD_RESPONSE,
          O,
          qt
        );
      if (re && Q !== "get" && Q !== "head") {
        const wt = await R(X);
        if (typeof wt == "number" && isFinite(wt) && (Re = wt, wt > ge))
          throw Le();
      }
      const _t = re && (rt.isReadableStream(X) || rt.isStream(X)), z = (wt, W, U) => Id(
        wt,
        zd,
        (pt) => {
          if (re && pt > ge)
            throw $e = Le();
          W && W(pt);
        },
        U
      );
      if (w && Q !== "get" && Q !== "head" && (vt || _t)) {
        if (Re = Re ?? await V(Ut, X), Re !== 0 || _t) {
          let wt = new h(D, {
            method: "POST",
            body: X,
            duplex: "half"
          }), W;
          if (rt.isFormData(X) && (W = wt.headers.get("content-type")) && Ut.setContentType(W), wt.body) {
            const [U, pt] = vt && Ad(
              Re,
              Ii(Nd(vt))
            ) || [];
            X = z(wt.body, U, pt);
          }
        }
      } else if (_t && !v && C && Q !== "get" && Q !== "head")
        X = z(X);
      else if (_t && v && !w && Q !== "get" && Q !== "head")
        throw new Zt(
          "Stream request bodies are not supported by the current fetch implementation",
          Zt.ERR_NOT_SUPPORT,
          O,
          qt
        );
      rt.isString(ee) || (ee = ee ? "include" : "omit");
      const ot = v && "credentials" in h.prototype;
      if (rt.isFormData(X)) {
        const wt = Ut.getContentType();
        wt && /^multipart\/form-data/i.test(wt) && !/boundary=/i.test(wt) && Ut.delete("content-type");
      }
      Ut.set("User-Agent", "axios/" + nu, !1);
      const at = ne == null ? ne : Object.assign(/* @__PURE__ */ Object.create(null), ne);
      at && (delete at.body, delete at.headers, delete at.method, delete at.signal, delete at.duplex, delete at.credentials);
      const Ft = Object.assign(/* @__PURE__ */ Object.create(null), at, {
        signal: ce,
        method: Q.toUpperCase(),
        headers: rf(Ut.normalize()),
        body: X,
        duplex: "half",
        credentials: ot ? ee : void 0
      });
      v && (rt.forEach(Ny, (wt, W) => {
        Ft[W] === void 0 && (Ft[W] = wt);
      }), Ft.signal === void 0 && (Ft.signal = null), Ft.body === void 0 && (Ft.body = null)), yt === 0 && (Ft.redirect = "manual", at && (at.redirect = "manual")), qt = v && new h(D, Ft);
      let te = await (v ? Et(qt, at) : Et(D, Ft));
      const Qt = An.from(te.headers);
      if (Mt) {
        const wt = rt.toFiniteNumber(Qt.getContentLength());
        if (wt != null && wt > dt)
          throw new Zt(
            "maxContentLength size of " + dt + " exceeded",
            Zt.ERR_BAD_RESPONSE,
            O,
            qt
          );
      }
      const Bt = F && (At === "stream" || At === "response");
      if (F && te.body && (Rt || Mt || Bt && fe)) {
        const wt = {};
        ["status", "statusText", "headers"].forEach((ue) => {
          wt[ue] = te[ue];
        });
        const W = rt.toFiniteNumber(Qt.getContentLength()), [U, pt] = Rt && Ad(
          W,
          Ii(Nd(Rt), !0)
        ) || [];
        let It = 0;
        const ie = (ue) => {
          if (Mt && (It = ue, It > dt))
            throw new Zt(
              "maxContentLength size of " + dt + " exceeded",
              Zt.ERR_BAD_RESPONSE,
              O,
              qt
            );
          U && U(ue);
        };
        te = new m(
          Id(te.body, zd, ie, () => {
            pt && pt(), fe && fe();
          }),
          wt
        );
      }
      At = At || "text";
      let $t = await B[rt.findKey(B, At) || "text"](
        te,
        O
      );
      if (Mt && !F && !Bt) {
        let wt;
        if ($t != null && (typeof $t.byteLength == "number" ? wt = $t.byteLength : typeof $t.size == "number" ? wt = $t.size : typeof $t == "string" && (wt = typeof s == "function" ? new s().encode($t).byteLength : $t.length)), typeof wt == "number" && wt > dt)
          throw new Zt(
            "maxContentLength size of " + dt + " exceeded",
            Zt.ERR_BAD_RESPONSE,
            O,
            qt
          );
      }
      return !Bt && fe && fe(), await new Promise((wt, W) => {
        mf(wt, W, {
          data: $t,
          headers: An.from(te.headers),
          status: te.status,
          statusText: te.statusText,
          config: O,
          request: qt
        });
      });
    } catch (le) {
      if (fe && fe(), ce && ce.aborted && ce.reason instanceof Zt) {
        const be = ce.reason;
        throw be.config = O, qt && (be.request = qt), le !== be && Object.defineProperty(be, "cause", {
          __proto__: null,
          value: le,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), be;
      }
      if ($e)
        throw qt && !$e.request && ($e.request = qt), $e;
      if (le instanceof Zt)
        throw qt && !le.request && (le.request = qt), le;
      if (le && le.name === "TypeError" && /Load failed|fetch/i.test(le.message)) {
        const be = new Zt(
          "Network Error",
          Zt.ERR_NETWORK,
          O,
          qt,
          le && le.response
        );
        throw Object.defineProperty(be, "cause", {
          __proto__: null,
          value: le.cause || le,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), be;
      }
      throw Zt.from(le, le && le.code, O, qt, le && le.response);
    }
  };
}, Fy = /* @__PURE__ */ new Map(), vf = (e) => {
  let n = e && e.env || {};
  const { fetch: i, Request: s, Response: d } = n, h = [s, d, i];
  let m = h.length, b = m, v, E, C = Fy;
  for (; b--; )
    v = h[b], E = C.get(v), E === void 0 && C.set(v, E = b ? /* @__PURE__ */ new Map() : Iy(n)), C = E;
  return E;
};
vf();
const ru = {
  http: Vb,
  xhr: xy,
  fetch: {
    get: vf
  }
};
rt.forEach(ru, (e, n) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: n });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: n });
  }
});
const Bd = (e) => `- ${e}`, qy = (e) => rt.isFunction(e) || e === null || e === !1;
function zy(e, n) {
  e = rt.isArray(e) ? e : [e];
  const { length: i } = e;
  let s, d;
  const h = {};
  for (let m = 0; m < i; m++) {
    s = e[m];
    let b;
    if (d = s, !qy(s) && (d = ru[(b = String(s)).toLowerCase()], d === void 0))
      throw new Zt(`Unknown adapter '${b}'`);
    if (d && (rt.isFunction(d) || (d = d.get(n))))
      break;
    h[b || "#" + m] = d;
  }
  if (!d) {
    const m = Object.entries(h).map(
      ([v, E]) => `adapter ${v} ` + (E === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let b = i ? m.length > 1 ? `since :
` + m.map(Bd).join(`
`) : " " + Bd(m[0]) : "as no adapter specified";
    throw new Zt(
      "There is no suitable adapter to dispatch the request " + b,
      Zt.ERR_NOT_SUPPORT
    );
  }
  return d;
}
const wf = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: zy,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: ru
};
function sl(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Ea(null, e);
}
function ll(e) {
  const n = rt.toSafeFlatObject(e);
  return sl(n), n.headers = An.from(rt.getSafeProp(n, "headers")), n.data = al.call(n, n.transformRequest), ["post", "put", "patch"].indexOf(n.method) !== -1 && n.headers.setContentType("application/x-www-form-urlencoded", !1), wf.getAdapter(n.adapter || ka.adapter, n)(n).then(
    function(d) {
      sl(n), n.response = d;
      try {
        d.data = al.call(n, n.transformResponse, d);
      } finally {
        delete n.response;
      }
      return d.headers = An.from(d.headers), d;
    },
    function(d) {
      if (!hf(d) && (sl(n), d && d.response)) {
        n.response = d.response;
        try {
          d.response.data = al.call(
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
const Yi = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, n) => {
  Yi[e] = function(s) {
    return typeof s === e || "a" + (n < 1 ? "n " : " ") + e;
  };
});
const Hd = {};
Yi.transitional = function(n, i, s) {
  function d(h, m) {
    return "[Axios v" + nu + "] Transitional option '" + h + "'" + m + (s ? ". " + s : "");
  }
  return (h, m, b) => {
    if (n === !1)
      throw new Zt(
        d(m, " has been removed" + (i ? " in " + i : "")),
        Zt.ERR_DEPRECATED
      );
    return i && !Hd[m] && (Hd[m] = !0, console.warn(
      d(
        m,
        " has been deprecated since v" + i + " and will be removed in the near future"
      )
    )), n ? n(h, m, b) : !0;
  };
};
Yi.spelling = function(n) {
  return (i, s) => (console.warn(`${s} is likely a misspelling of ${n}`), !0);
};
function jy(e, n, i) {
  if (typeof e != "object" || e === null)
    throw new Zt("options must be an object", Zt.ERR_BAD_OPTION_VALUE);
  const s = Object.keys(e);
  let d = s.length;
  for (; d-- > 0; ) {
    const h = s[d], m = Object.prototype.hasOwnProperty.call(n, h) ? n[h] : void 0;
    if (m) {
      const b = e[h], v = b === void 0 || m(b, h, e);
      if (v !== !0)
        throw new Zt(
          "option " + h + " must be " + v,
          Zt.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (i !== !0)
      throw new Zt("Unknown option " + h, Zt.ERR_BAD_OPTION);
  }
}
const Ri = {
  assertOptions: jy,
  validators: Yi
}, Tn = Ri.validators;
let fo = class {
  constructor(n) {
    this.defaults = n || {}, this.interceptors = {
      request: new Td(),
      response: new Td()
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
            const b = h.indexOf(`
`);
            m = b === -1 ? "" : h.slice(b + 1);
          }
          if (!s.stack)
            s.stack = m;
          else if (m) {
            const b = m.indexOf(`
`), v = b === -1 ? -1 : m.indexOf(`
`, b + 1), E = v === -1 ? "" : m.slice(v + 1);
            String(s.stack).endsWith(E) || (s.stack += `
` + m);
          }
        } catch {
        }
      throw s;
    }
  }
  _request(n, i) {
    typeof n == "string" ? (i = i || {}, i.url = n) : i = n || {}, i = go(this.defaults, i);
    const { transitional: s, paramsSerializer: d, headers: h } = i;
    s !== void 0 && Ri.assertOptions(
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
    ), d != null && (rt.isFunction(d) ? i.paramsSerializer = {
      serialize: d
    } : Ri.assertOptions(
      d,
      {
        encode: Tn.function,
        serialize: Tn.function
      },
      !0
    )), i.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? i.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : i.allowAbsoluteUrls = !0), Ri.assertOptions(
      i,
      {
        baseUrl: Tn.spelling("baseURL"),
        withXsrfToken: Tn.spelling("withXSRFToken")
      },
      !0
    ), i.method = (rt.getSafeProp(i, "method") || rt.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    let m = h && rt.merge(h.common, h[i.method]);
    h && rt.forEach(ff.concat("common"), (B) => {
      delete h[B];
    }), i.headers = An.concat(m, h);
    const b = [];
    let v = !0;
    this.interceptors.request.forEach(function(R) {
      if (typeof R.runWhen == "function" && R.runWhen(i) === !1)
        return;
      v = v && R.synchronous;
      const V = i.transitional || tu;
      V && V.legacyInterceptorReqResOrdering ? b.unshift(R.fulfilled, R.rejected) : b.push(R.fulfilled, R.rejected);
    });
    const E = [];
    this.interceptors.response.forEach(function(R) {
      E.push(R.fulfilled, R.rejected);
    });
    let C, N = 0, w;
    if (!v) {
      const B = [ll.bind(this), void 0];
      for (B.unshift(...b), B.push(...E), w = B.length, C = Promise.resolve(i); N < w; )
        C = C.then(B[N++], B[N++]);
      return C;
    }
    w = b.length;
    let F = i;
    for (; N < w; ) {
      const B = b[N++], R = b[N++];
      try {
        F = B ? B(F) : F;
      } catch (V) {
        if (!R) {
          C = Promise.reject(V);
          break;
        }
        try {
          const O = R.call(this, V);
          rt.isThenable(O) && (C = Promise.resolve(O).then(
            () => ll.call(this, F)
          ));
        } catch (O) {
          C = Promise.reject(O);
        }
        break;
      }
    }
    if (!C)
      try {
        C = ll.call(this, F);
      } catch (B) {
        C = Promise.reject(B);
      }
    for (N = 0, w = E.length; N < w; )
      C = C.then(E[N++], E[N++]);
    return C;
  }
  getUri(n) {
    n = go(this.defaults, n);
    const i = bf(n.baseURL, n.url, n.allowAbsoluteUrls, n);
    return uf(i, n.params, n.paramsSerializer);
  }
};
rt.forEach(["delete", "get", "head", "options"], function(n) {
  fo.prototype[n] = function(i, s) {
    return this.request(
      go(s || {}, {
        method: n,
        url: i,
        data: s && rt.hasOwnProp(s, "data") ? s.data : void 0
      })
    );
  };
});
rt.forEach(["post", "put", "patch", "query"], function(n) {
  function i(s) {
    return function(h, m, b) {
      return this.request(
        go(b || {}, {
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
  fo.prototype[n] = i(), n !== "query" && (fo.prototype[n + "Form"] = i(!0));
});
let Uy = class xf {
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
      const m = new Promise((b) => {
        s.subscribe(b), h = b;
      }).then(d);
      return m.cancel = function() {
        s.unsubscribe(h);
      }, m;
    }, n(function(h, m, b) {
      s.reason || (s.reason = new Ea(h, m, b), i(s.reason));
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
      token: new xf(function(d) {
        n = d;
      }),
      cancel: n
    };
  }
};
function By(e) {
  return function(i) {
    return e.apply(null, i);
  };
}
function Hy(e) {
  return rt.isObject(e) && e.isAxiosError === !0;
}
const Ti = {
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
Object.entries(Ti).forEach(([e, n]) => {
  Ti[n] === void 0 && (Ti[n] = e);
});
function kf(e) {
  const n = new fo(e), i = Wp(fo.prototype.request, n);
  return rt.extend(i, fo.prototype, n, { allOwnKeys: !0 }), rt.extend(i, n, null, { allOwnKeys: !0 }), i.create = function(d) {
    return kf(go(e, d));
  }, i;
}
const un = kf(ka);
un.Axios = fo;
un.CanceledError = Ea;
un.CancelToken = Uy;
un.isCancel = hf;
un.VERSION = nu;
un.toFormData = Wi;
un.AxiosError = Zt;
un.Cancel = un.CanceledError;
un.all = function(n) {
  return Promise.all(n);
};
un.spread = By;
un.isAxiosError = Hy;
un.mergeConfig = go;
un.AxiosHeaders = An;
un.formToJSON = (e) => pf(rt.isHTMLForm(e) ? new FormData(e) : e);
un.getAdapter = wf.getAdapter;
un.HttpStatusCode = Ti;
un.default = un;
const {
  Axios: ZD,
  AxiosError: tM,
  CanceledError: eM,
  isCancel: nM,
  CancelToken: rM,
  VERSION: oM,
  all: aM,
  Cancel: iM,
  isAxiosError: sM,
  spread: lM,
  toFormData: uM,
  AxiosHeaders: cM,
  HttpStatusCode: dM,
  formToJSON: pM,
  getAdapter: fM,
  mergeConfig: hM,
  create: mM
} = un, Gi = un.create({
  withCredentials: !0,
  timeout: 18e4,
  // Add a timeout of 3 minutes
  headers: {
    "Content-Type": "application/json"
  }
});
function Vd() {
  const e = "csrftoken=", i = decodeURIComponent(document.cookie).split(";");
  for (let s of i)
    if (s = s.trim(), s.indexOf(e) === 0)
      return s.substring(e.length);
  return "";
}
Gi.interceptors.request.use(
  (e) => e,
  (e) => Promise.reject(e)
);
Gi.interceptors.response.use(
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
function Wd(e, n = {}) {
  const i = Sl(e), s = ye(null), d = ye(null), h = ye(!0), m = Gi.get(i, {
    headers: n
  }).then((b) => (d.value = b.data, h.value = !1, { loading: h, backendError: s, responseData: d })).catch((b) => (s.value = b, h.value = !1, { loading: h, backendError: s, responseData: d }));
  return {
    loading: h,
    backendError: s,
    responseData: d,
    then: (b, v) => m.then(b, v)
  };
}
function Ml(e, n, i = {}) {
  const s = Sl(e), d = ye(null), h = ye(null), m = ye(!0), b = Gi.post(s, Sl(n), {
    headers: i
  }).then((v) => (h.value = v.data, m.value = !1, { loading: m, backendError: d, responseData: h })).catch((v) => (d.value = v, m.value = !1, { loading: m, backendError: d, responseData: h }));
  return {
    loading: m,
    backendError: d,
    responseData: h,
    then: (v, E) => b.then(v, E)
  };
}
const $o = {
  async wspost(e, n, i = {}) {
    const s = {
      Authorization: "Bearer " + window.service_token
    }, { loading: d, backendError: h, responseData: m } = await Ml(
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
    }, { loading: s, backendError: d, responseData: h } = await Wd(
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
      "X-CSRFToken": Vd(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: d, backendError: h, responseData: m } = await Ml(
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
      "X-CSRFToken": Vd(),
      "Content-Type": "application/json;charset=utf-8"
    }, { loading: s, backendError: d, responseData: h } = await Wd(
      window.location.protocol + "//" + window.location.host + window.url_prefix + "/" + e,
      { ...i, ...n }
    );
    if (d.value)
      throw new Error(d.value);
    return { loading: s, responseData: h };
  }
}, vr = {
  async getOperationplanDetails(e) {
    return $o.get(
      "operationplan/?reference=" + encodeURIComponent(e.reference),
      {}
    );
  },
  async getOperationplanDetailsBatch(e) {
    const n = e.map((i) => "reference=" + encodeURIComponent(i)).join("&");
    return $o.get("operationplan/?" + n, {});
  },
  async postToEngine(e) {
    const n = {
      Authorization: "Bearer " + window.service_token
    }, { backendError: i } = await Ml(
      (window.svc_url || window.service_url) + "operationplan/",
      e,
      n
    );
    if (i.value)
      throw new Error(i.value);
  },
  async postOperationplanDetails(e) {
    return $o.wspost("operationplan/", e);
  },
  async exportToERP(e) {
    return $o.post("erp/upload/", JSON.stringify(e));
  },
  async getKanbanData(e) {
    const n = new URLSearchParams(e).toString(), i = (location.pathname.startsWith(window.url_prefix) ? location.pathname.substring(window.url_prefix.length) : location.pathname) + "?" + n;
    return $o.get(
      i.startsWith("/") ? i.substring(1) : i,
      {}
    );
  },
  async getCalendarData(e) {
    return $o.get(e, {});
  }
}, Yd = {
  id: -1
};
class yr {
  constructor(n = {}) {
    Object.assign(this, Yd), Object.assign(this, n);
  }
  // Convert to API format - includes all properties
  toJSON() {
    return { ...this };
  }
  // Create an Item instance from API data
  static fromJSON(n) {
    return new yr(n);
  }
  // Clone the item with all its properties
  clone() {
    return new yr({ ...this });
  }
  // Check if all required properties are present and valid
  isValid() {
    return Object.keys(Yd).every(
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
}, zr = (e, n) => {
  if (!e) return "";
  const i = new Date(e);
  return moment(i).format(n || window.datetimeformat);
}, Vy = (e, n) => {
  if (!e) return "";
  const i = new Date(e);
  return moment(i).format(n || window.dateformat);
}, wi = (e) => {
  if (!e) return "";
  if (e instanceof Date) return moment(e).format("YYYY-MM-DDTHH:mm:ss");
  const n = window.datetimeformat || "YYYY-MM-DDTHH:mm:ss", i = moment(e, n, !0);
  if (i.isValid()) return i.format("YYYY-MM-DDTHH:mm:ss");
  const s = window.dateformat || "YYYY-MM-DD", d = moment(e, s, !0);
  if (d.isValid()) return d.format("YYYY-MM-DDTHH:mm:ss");
  const h = moment(e);
  return h.isValid() ? h.format("YYYY-MM-DDTHH:mm:ss") : e;
};
function Wy(e, n = 300) {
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
    const b = jQuery("#grid").jqGrid(
      "getGridRes",
      "formatter.number.thousandsSeparator"
    ) || ",";
    if (d >= 1e3) {
      let v = h.lastIndexOf(m);
      v = v > -1 ? v : h.length;
      let E = m === void 0 ? "" : h.substring(v), C = -1, N;
      for (N = v; N > 0; N--)
        C++, C % 3 === 0 && N !== v && (!s || N > 1) && (E = b + E), E = h.charAt(N - 1) + E;
      h = E;
    }
    return h;
  }
  return (e ? e.toLocaleString() : null) || "0";
};
function Rl(e, n = 150) {
  let i;
  return (...s) => {
    clearTimeout(i), i = setTimeout(() => e(...s), n);
  };
}
function yn(e) {
  return e ? String(e).replace(/_/g, "_5F").replace(/:/g, "_3A").replace(/\//g, "_2F").replace(/#/g, "_23").replace(/\?/g, "_3F").replace(/;/g, "_3B").replace(/@/g, "_40").replace(/&/g, "_26").replace(/=/g, "_3D").replace(/\+/g, "_2B").replace(/\$/g, "_24").replace(/,/g, "_2C").replace(/"/g, "_22").replace(/</g, "_3C").replace(/>/g, "_3E").replace(/%/g, "_25").replace(/\\/g, "_5C").replace(/\t/g, "%09") : "";
}
function Yy(e) {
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
function En(e, n) {
  const i = { key: e, fallback: n };
  return document.dispatchEvent(new CustomEvent("preferences:get", { detail: i })), i.value;
}
function Sn(e) {
  document.dispatchEvent(
    new CustomEvent("preferences:set", { detail: { patch: e } })
  );
}
function Ef(e, n) {
  if (!(!e || typeof e != "object")) {
    try {
      if (e.preferences && n) {
        const i = Pi();
        i.preferences = {
          ...i.preferences || {},
          [n]: e.preferences
        }, Bp({
          preferences: e.preferences,
          favorites: e.preferences.favorites || {}
        });
      }
    } catch {
    }
    try {
      const i = Pi();
      i.syncMenu && i.syncMenu(e);
    } catch {
    }
  }
}
function Tl(e) {
  function n() {
    const h = [];
    for (const [m, b] of Object.entries(e.operationplanChanges))
      b.id = m, h.push(pa({ ...b, id: m }));
    return h;
  }
  function i(h) {
    return h.map((m) => {
      const b = { ...m };
      return delete b.end, delete b.start, b.startdate && (b.startdate = wi(b.startdate)), b.enddate && (b.enddate = wi(b.enddate)), b.operationplan__startdate && (b.operationplan__startdate = wi(b.operationplan__startdate)), b.operationplan__enddate && (b.operationplan__enddate = wi(b.operationplan__enddate)), b;
    });
  }
  async function s() {
    var E, C;
    const h = n();
    if (h.length === 0) return !1;
    const m = En("resolveConstraints", 1);
    Ur.isPlanningBoard && m ? await vr.postToEngine({
      resolveConstraints: m === 1,
      propagateFwd: !h.some(
        (N) => "end" in N || "enddate" in N || "operationplan__enddate" in N
      ),
      operationplans: i(h)
    }) : await vr.postToEngine(i(h)), e.operationplanChanges = {}, window.operationplanChanges = {};
    const b = document.getElementById("app"), v = ((E = e.operationplan) == null ? void 0 : E.reference) || ((C = e.operationplan) == null ? void 0 : C.operationplan__reference);
    return b && v && b.dispatchEvent(
      new CustomEvent("saved", { detail: { reference: v } })
    ), !0;
  }
  async function d() {
    const h = n();
    if (!(!h || h.length === 0))
      if (Ur.isPlanningBoard)
        await vr.postToEngine(h), e.undo();
      else {
        const m = i(h);
        try {
          await vr.postOperationplanDetails(m), e.undo();
        } catch (b) {
          e.setError({
            title: "Save failed",
            message: b.message || "Unknown error",
            type: "error"
          });
        }
      }
  }
  return { saveBatchChanges: s, savePendingChanges: d };
}
const ul = window.moment;
function Li(e) {
  const { saveBatchChanges: n } = Tl(e);
  function i(b, v) {
    ["status", "operationplan__status"].includes(b) ? e.operationplan.status = v : b === "startdate" || b === "operationplan__startdate" ? (e.operationplan.start = v, e.operationplan[b] = v) : b === "enddate" || b === "operationplan__enddate" ? (e.operationplan.end = v, e.operationplan[b] = v) : b === "quantity" || b === "operationplan__quantity" ? (e.operationplan.quantity = parseFloat(v), e.operationplan[b] = parseFloat(v)) : b === "quantity_completed" || b === "operationplan__quantity_completed" ? (e.operationplan.quantity_completed = parseFloat(v), e.operationplan[b] = parseFloat(v)) : ((b === "remark" || b === "operationplan__remark") && (e.operationplan.remark = v), e.operationplan[b] = v);
  }
  function s(b, v) {
    switch (e.mode) {
      case "table":
        if (typeof window.displayongrid == "function") {
          let E = [];
          if (window.jQuery && (E = (window.jQuery("#grid").jqGrid("getGridParam", "selarrrow") || []).filter(Boolean)), E.length === 0 && (E = e.selectedOperationplans.map(
            (C) => typeof C == "string" ? C : C.id || C.reference || C.operationplan__reference
          ).filter(Boolean)), E.length === 0) {
            const C = e.operationplan.reference || e.operationplan.id;
            C && C !== -1 && E.push(C);
          }
          E.forEach((C) => window.displayongrid(C, b, v));
        }
        break;
      case "kanban":
        e.setKanbanCardValue(
          e.operationplan.reference,
          b,
          e.operationplan.status,
          v
        );
        break;
    }
  }
  async function d(b, v) {
    s(b, v), e.editForm[b] = v;
    const E = e.operationplan.status;
    if (i(b, v), ["status", "operationplan__status"].includes(b) && e.mode === "kanban" && e.moveKanbanCard(e.operationplan.reference, E, v), e.selectedOperationplans.forEach((C) => {
      const N = typeof C == "string" ? C : C.id || C.reference || C.operationplan__reference;
      N && e.trackOperationplanChanges(N, b, v);
    }), e.selectedOperationplans.length === 0) {
      const C = e.operationplan.reference || e.operationplan.id;
      C && C !== -1 && e.trackOperationplanChanges(C, b, v);
    }
    Ur.isPlanningBoard && await n();
  }
  async function h(b) {
    return b === "no_action" || b === "erp_incr_export" ? !1 : (e.selectedOperationplans.forEach((v) => {
      const E = typeof v == "string" ? v : v.id || v.reference || v.operationplan__reference, C = typeof v == "object" && Object.prototype.hasOwnProperty.call(v, "operationplan__status") ? "operationplan__status" : "status";
      e.trackOperationplanChanges(E, C, b), typeof window.displayongrid == "function" && window.displayongrid(E, C, b);
    }), e.operationplan.status = b, e.selectedStatusCounts = {}, e.selectedOperationplans.forEach((v) => {
      var F;
      const E = typeof v == "string" ? v : v.reference || v.operationplan__reference, C = typeof v == "object" && Object.prototype.hasOwnProperty.call(v, "operationplan__status") ? "operationplan__status" : "status", N = typeof v == "string" ? void 0 : v[C], w = ((F = e.operationplanChanges[E]) == null ? void 0 : F[C]) || N || "proposed";
      e.selectedStatusCounts[w] = (e.selectedStatusCounts[w] || 0) + 1;
    }), Ur.isPlanningBoard ? await n() : !1);
  }
  async function m(b, v) {
    if (e.selectedOperationplans.length === 0 || !v) return !1;
    const E = b === "startdate" ? (F) => F.startdate || F.operationplan__startdate || F.start : (F) => F.enddate || F.operationplan__enddate || F.end;
    let C = null;
    if (e.selectedOperationplans.forEach((F) => {
      const B = E(F);
      if (!B) return;
      const R = new ul(B);
      R.isValid() && (C === null ? C = R : b === "startdate" ? R.isBefore(C) && (C = R) : R.isAfter(C) && (C = R));
    }), C === null) return !1;
    const N = new ul(v, "YYYY-MM-DDTHH:mm:ss");
    if (!N.isValid()) return !1;
    const w = N.diff(C);
    return e.selectedOperationplans.forEach((F) => {
      const B = typeof F == "string" ? F : F.reference || F.operationplan__reference, R = E(F);
      if (!R) return;
      const V = new ul(R);
      if (!V.isValid()) return;
      const D = V.clone().add(w, "milliseconds").format("YYYY-MM-DDTHH:mm:ss");
      e.trackOperationplanChanges(B, b, D);
    }), b === "startdate" ? (e.operationplan.start = v, e.operationplan.startdate = v, e.operationplan.operationplan__startdate = v) : (e.operationplan.end = v, e.operationplan.enddate = v, e.operationplan.operationplan__enddate = v), Ur.isPlanningBoard ? await n() : !1;
  }
  return { setEditFormValues: d, setStatus: h, shiftGroupDates: m };
}
const qr = window.moment, Nn = M0("operationplans", {
  state: () => ({
    // Data
    operationplan: new yr(),
    operationplans: {},
    selectedOperationplans: [],
    selectedStatusCounts: {},
    operationplanChanges: {},
    editForm: { quantity: null, startdate: "", enddate: "", remark: "" },
    mode: (() => {
      const e = En("mode") ?? window.mode ?? "table";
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
    dataRowHeight: En("height", null),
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
    kanbancolumns: En("columns") ?? [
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
      if (this.selectedOperationplans.length = 0, this.selectedOperationplans.push(...pa(i)), e.length === 0)
        this.operationplan = new yr();
      else if (n === !1)
        this.selectedOperationplans.length === 1 && await this.loadOperationplans(i, !0, i);
      else {
        const h = e[0];
        this.loading = !0, this.error.showError = !1;
        try {
          const m = await vr.getOperationplanDetails({
            reference: h
          }), b = pa(m.responseData.value), v = Array.isArray(b) ? b == null ? void 0 : b[0] : b;
          this.selectedOperationplans.length === 1 ? this.operationplan = v ? new yr(v) : new yr() : this.operationplan = new yr();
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
          const { responseData: m } = await vr.getKanbanData({
            ...n,
            filters: JSON.stringify(d)
          });
          this.kanbanoperationplans[s] = m.value, Ef(m.value, Ur.reportKey);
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
      return this._editComposable || (this._editComposable = Li(this)), this._editComposable.setStatus(e);
    },
    setKanbanStatus(e, n, i, s, d) {
      var m, b;
      if (!this.kanbancolumns.includes(i)) return;
      (((m = this.operationplan) == null ? void 0 : m.reference) || ((b = this.operationplan) == null ? void 0 : b.operationplan__reference)) === d && (this.operationplan.status = i, Object.prototype.hasOwnProperty.call(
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
      const h = (E) => E.reference == e || E.operationplan__reference == e || E.id == e, m = [];
      for (let E = d.rows.length - 1; E >= 0; E--)
        h(d.rows[E]) && m.unshift(d.rows.splice(E, 1)[0]);
      if (m.length === 0) return;
      for (const E of m)
        E.status = i, Object.prototype.hasOwnProperty.call(
          E,
          "operationplan__status"
        ) && (E.operationplan__status = i), E.dirty = !0;
      this.kanbanoperationplans[i] || (this.kanbanoperationplans[i] = { rows: [], records: 0 });
      const b = this.kanbanoperationplans[i];
      let v = s;
      (v === null || v < 0 || v > b.rows.length) && (v = v === null ? 0 : b.rows.length), b.rows.splice(v, 0, ...m), d.records -= m.length, b.records += m.length;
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
      const e = En("mode");
      e && (this.mode = e);
      const n = En("calendarmode");
      n && (this.calendarmode = n);
      const i = En("grouping");
      i && (this.grouping = i);
      const s = En("groupingdir");
      s && (this.groupingdir = s);
      const d = En("sidx");
      d && (this.sidx = d);
      const h = En("sord");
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
        const i = (location.pathname.startsWith(window.url_prefix) ? location.pathname.substring(window.url_prefix.length) : location.pathname) + "?" + new URLSearchParams(n).toString(), s = await vr.getCalendarData(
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
      this.operationplan = new yr(), this.editForm = {
        setQuantity: null,
        setStart: "",
        setEnd: "",
        setRemark: ""
      }, this.selectedOperationplans = [], this.selectedStatusCounts = {}, this.operationplanChanges = {}, this.multipleGanttSelectData = null, this.multiSelectOperationplans = {}, window.operationplanChanges = pa(this.operationplanChanges);
      const s = document.getElementById("app");
      !e && s && i && s.dispatchEvent(
        new CustomEvent("saved", { detail: { reference: i } })
      ), this.mode === "kanban" && n && this.loadKanbanData();
    },
    async saveOperationplanChanges() {
      return this._saveComposable || (this._saveComposable = Tl(this)), this._saveComposable.savePendingChanges();
    },
    async saveBatchChanges() {
      return this._saveComposable || (this._saveComposable = Tl(this)), this._saveComposable.saveBatchChanges();
    },
    async erpExport() {
      var e, n, i, s, d;
      try {
        const h = [], m = (v) => {
          var C;
          const E = v.operationplan || v;
          return {
            reference: v.reference || E.reference || v.operationplan__reference,
            type: v.type || E.type || v.operationplan__type || v.ordertype || E.ordertype || ((C = this.multiSelectOperationplans[v.reference || E.reference]) == null ? void 0 : C.type),
            quantity: v.quantity ?? E.quantity ?? v.operationplan__quantity,
            enddate: v.end || E.end || v.enddate || v.operationplan__enddate
          };
        };
        if (this.selectedOperationplans.length > 0)
          for (const v of this.selectedOperationplans)
            if (typeof v == "string") {
              const E = this.operationplans[v];
              E && h.push(m(E));
            } else
              h.push(m(v));
        if (h.length === 0 && ((e = this.operationplan) != null && e.reference) && h.push(m(this.operationplan)), h.length === 0) {
          this.exportError = "No records to export.";
          return;
        }
        const b = await vr.exportToERP(h);
        ((n = b.responseData) == null ? void 0 : n.value) === "OK" ? (this.exportError = null, this.exportSuccess = !0) : (s = (i = b.responseData) == null ? void 0 : i.value[0]) != null && s.messages ? this.exportError = b.responseData.value[0].messages.join(`
`) : (d = b.responseData) != null && d.value.messages ? this.exportError = b.responseData.value.messages.join(`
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
      if (this.selectedOperationplans = e, this.selectedStatusCounts = {}, e.forEach((b) => {
        const v = b.status || b.operationplan__status || "proposed";
        this.selectedStatusCounts[v] = (this.selectedStatusCounts[v] || 0) + 1;
      }), !n) return;
      const i = [], s = { colmodel: {} };
      let d;
      n.forEach((b, v) => {
        Object.prototype.hasOwnProperty.call(b, "summaryType") && (i.push([
          v,
          b.name,
          b.summaryType,
          b.formatter
        ]), s[b.name] = null, s.colmodel[b.name] = {
          type: b.summaryType,
          label: b.label,
          formatter: b.formatter
        });
      });
      const h = /* @__PURE__ */ new Set(["end", "start"]);
      e.forEach((b) => {
        i.forEach((v) => {
          if (v[2] === "sum")
            v[3] === "duration" ? (d = new qr.duration(b[v[1]]).asSeconds(), d._d !== "Invalid Date" && (s[v[1]] === null ? s[v[1]] = d : s[v[1]] += d)) : isNaN(parseFloat(b[v[1]])) || (s[v[1]] === null ? s[v[1]] = parseFloat(b[v[1]]) : s[v[1]] += parseFloat(b[v[1]]));
          else if (v[2] === "max")
            ["color", "number", "currency"].indexOf(v[3]) !== -1 && b[v[1]] !== "" ? parseFloat(b[v[1]]) && (s[v[1]] === null ? s[v[1]] = parseFloat(b[v[1]]) : s[v[1]] = Math.max(
              s[v[1]],
              parseFloat(b[v[1]])
            )) : v[3] === "duration" ? (d = new qr.duration(b[v[1]]).asSeconds(), d._d !== "Invalid Date" && (s[v[1]] === null ? s[v[1]] = d : s[v[1]] = Math.max(
              s[v[1]],
              d
            ))) : v[3] === "date" && (h.add(v[1]), d = new qr(b[v[1]], [
              window.datetimeformat,
              qr.ISO_8601
            ]), d._d !== "Invalid Date" && (s[v[1]] === null || d.isAfter(s[v[1]])) && (s[v[1]] = d));
          else if (v[2] === "min") {
            if (["color", "number"].indexOf(v[3]) !== -1 && b[v[1]] !== "")
              d = parseFloat(b[v[1]]), isNaN(d) || (s[v[1]] === null ? s[v[1]] = d : s[v[1]] = Math.min(
                s[v[1]],
                d
              ));
            else if (v[3] === "duration")
              d = new qr.duration(b[v[1]]).asSeconds(), d._d !== "Invalid Date" && (s[v[1]] === null ? s[v[1]] = d : s[v[1]] = Math.min(
                s[v[1]],
                d
              ));
            else if (v[3] === "date") {
              h.add(v[1]);
              const E = new qr(b[v[1]], [
                window.datetimeformat,
                qr.ISO_8601
              ]);
              E._d !== "Invalid Date" && (s[v[1]] === null ? s[v[1]] = E : s[v[1]] = qr.min(
                s[v[1]],
                E
              ));
            }
          }
        });
      }), s.start = s.startdate || s.operationplan__startdate, s.end = s.enddate || s.operationplan__enddate, h.forEach((b) => {
        s[b] != null && typeof s[b].format == "function" && (s[b] = s[b].format(
          "YYYY-MM-DD[T]HH:mm:ss"
        ));
      });
      const m = /* @__PURE__ */ new Map();
      e.forEach((b) => {
        (b.loadplans || []).forEach((E) => {
          var N;
          const C = (N = E.resource) == null ? void 0 : N.name;
          if (C)
            if (m.has(C)) {
              const w = m.get(C);
              (E.alternates || []).forEach(
                (F) => w.alternates.add(F.name)
              );
            } else {
              const w = /* @__PURE__ */ new Set();
              (E.alternates || []).forEach((F) => w.add(F.name)), m.set(C, {
                resource: E.resource,
                alternates: w
              });
            }
        });
        const v = b.resource || b.resources;
        v && Array.isArray(v) && v.forEach((E) => {
          if (!Array.isArray(E) || E.length < 2) return;
          const C = String(E[0]);
          !C || m.has(C) || m.set(C, {
            resource: { name: C },
            alternates: /* @__PURE__ */ new Set()
          });
        });
      }), s.loadplans = Array.from(m.entries()).sort((b, v) => b[0].localeCompare(v[0])).map(([, b]) => ({
        resource: b.resource,
        alternates: Array.from(b.alternates).map((v) => ({ name: v }))
      })), this.operationplan = new yr(s);
    },
    async fetchMultiSelectLoadplans(e) {
      var s;
      const i = e.map(
        (d) => typeof d == "string" ? d : d.reference || d.operationplan__reference
      ).filter(Boolean).filter((d) => !this.multiSelectLoadplans[d]);
      if (i.length !== 0)
        try {
          const d = await vr.getOperationplanDetailsBatch(i);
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
        h.rows.filter((b) => b.reference === e).forEach((b) => {
          let E = Object.keys(b).includes(n) ? n : n.includes("operationplan__") ? n.replace("operationplan__", "") : "operationplan__" + n;
          ["DO", "MO", "WO"].includes(b.type) && (E === "quantity" || E === "quantity_completed") && (["ResourceDetail", "InventoryDetail"].includes(
            Ur.reportKey.split(".").pop()
          ) || b.type === "DO") && (E = "operationplan__" + E.replace("operationplan__", "")), b[E] = s;
        });
      }
    },
    async setEditFormValues(e, n) {
      return this._editComposable || (this._editComposable = Li(this)), this._editComposable.setEditFormValues(e, n);
    },
    async shiftGroupDates(e, n) {
      return this._editComposable || (this._editComposable = Li(this)), this._editComposable.shiftGroupDates(e, n);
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
      window.operationplanChanges = pa(this.operationplanChanges);
    }
  }
});
/*!
  * shared v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const Fi = typeof window < "u", Hr = (e, n = !1) => n ? Symbol.for(e) : Symbol(e), Gy = (e, n, i) => Ky({ l: e, k: n, s: i }), Ky = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), fn = (e) => typeof e == "number" && isFinite(e), Sf = (e) => au(e) === "[object Date]", qi = (e) => au(e) === "[object RegExp]", ou = (e) => rn(e) && Object.keys(e).length === 0, hn = Object.assign, Xy = Object.create, Ve = (e = null) => Xy(e);
let Gd;
const Ki = () => Gd || (Gd = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : Ve()), Qy = Object.prototype.hasOwnProperty;
function pr(e, n) {
  return Qy.call(e, n);
}
function pn(e, n) {
  const i = e[n];
  return pr(e, n) ? i : void 0;
}
function Cf(e) {
  return pr(Object.prototype, e);
}
const nn = Array.isArray, Ze = (e) => typeof e == "function", se = (e) => typeof e == "string", en = (e) => typeof e == "boolean", Pe = (e) => e !== null && typeof e == "object", Jy = (e) => Pe(e) && Ze(e.then) && Ze(e.catch), Of = Object.prototype.toString, au = (e) => Of.call(e), rn = (e) => au(e) === "[object Object]", Df = (e) => e == null ? "" : nn(e) || rn(e) && e.toString === Of ? JSON.stringify(e, null, 2) : String(e);
function iu(e, n = "") {
  return e.reduce((i, s, d) => d === 0 ? i + s : i + n + s, "");
}
function Zy(e, n) {
  typeof console < "u" && (console.warn("[intlify] " + e), n && console.warn(n.stack));
}
function Xi(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function t_(e) {
  return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const Mf = /^javascript:/i, e_ = /^data:/i, n_ = /^(?:href|xlink:href|src|data|action|formaction)$/i, r_ = /^use$/i, o_ = /^(?:href|xlink:href)$/i, Rf = /&#(?:x([0-9a-f]+)|(\d+));?/gi, a_ = /&(?:Tab|NewLine);/g, i_ = /&colon;?/gi, s_ = /[\u0000-\u0020\u007f-\u009f]/g, l_ = /^on\w/i, u_ = /^srcdoc$/i, c_ = /^(?:base|animate|set|script|plaintext)$/i, d_ = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, cl = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, dl = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, xi = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function Tf(e, n, i) {
  const s = n || i;
  if (!s)
    return e;
  const d = Number.parseInt(s, n ? 16 : 10);
  return d <= 127 ? String.fromCharCode(d) : e;
}
function Lf(e) {
  return e.replace(Rf, Tf).replace(a_, "").replace(i_, ":").replace(s_, "");
}
function p_(e) {
  return Mf.test(Lf(e));
}
function f_(e) {
  const n = /url\s*\(/gi;
  let i = "", s = 0, d;
  for (; (d = n.exec(e)) !== null; ) {
    const h = d.index, m = n.lastIndex - 1;
    let b = m + 1, v = 1, E = null;
    for (; b < e.length; b++) {
      const w = e[b];
      if (E) {
        w === E && (E = null);
        continue;
      }
      if (w === '"' || w === "'")
        E = w;
      else if (w === "(")
        v++;
      else if (w === ")" && (v--, v === 0))
        break;
    }
    if (v !== 0)
      break;
    const C = e.slice(m + 1, b).trim(), N = C.startsWith('"') && C.endsWith('"') || C.startsWith("'") && C.endsWith("'") ? C.slice(1, -1).trim() : C;
    i += e.slice(s, h), i += p_(N) ? "url(about:blank)" : e.slice(h, b + 1), s = b + 1;
  }
  return i + e.slice(s);
}
function Af(e, n, i = "") {
  if (n_.test(e)) {
    const d = Lf(n);
    if (Mf.test(d) || e_.test(d) && o_.test(e) && r_.test(i))
      return "about:blank";
  }
  const s = e.toLowerCase() === "style" ? f_(n) : n;
  return t_(s);
}
function lo(e) {
  return e.replace(/</g, "&lt;");
}
function h_(e, n, i, s, d) {
  let h = n;
  if (l_.test(n) ? (d.eventHandler = !0, h = `&#111;n${n.slice(2)}`) : u_.test(n) && (d.srcdoc = !0, h = `&#115;${n.slice(1)}`), i === void 0)
    return h;
  const m = s || "";
  return `${h}=${m}${Af(n, i, e)}${m}`;
}
const wr = 0, Kd = 1, Xd = 2, m_ = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, g_ = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, b_ = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, y_ = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, __ = /^(?:foreignobject|desc|title)$/, v_ = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, Nf = /^(?:mi|mo|mn|ms|mtext)$/, w_ = /^(?:text\/html|application\/xhtml\+xml)$/i;
function Ll(e) {
  return e.replace(/[A-Z]+/g, (n) => n.toLowerCase());
}
function x_(e, n) {
  return !!e && e.namespace !== wr && (!e.integration || Nf.test(e.name) && (n === "mglyph" || n === "malignmark")) && !(e.name === "annotation-xml" && n === "svg");
}
function k_(e, n) {
  return g_.test(e) || e === "font" && (n.has("color") || n.has("face") || n.has("size"));
}
function su(e, n, i) {
  let s = "";
  for (let d = e.length - 1; d >= n; d--) {
    const h = e[d];
    h.namespace === wr && h.name === "form" ? i[h.part] = lo(i[h.part]) : s += `</${h.name}>`;
  }
  return e.length = n, s;
}
function Pf(e, n) {
  let i = e.length;
  for (; i > 0 && e[i - 1].namespace !== wr && !e[i - 1].integration; )
    i--;
  return su(e, i, n);
}
function E_(e, n, i, s, d, h) {
  const m = n.length + 1;
  let b = "";
  const v = e[e.length - 1];
  if (x_(v, i)) {
    if (!k_(i, s)) {
      const E = v.namespace === Xd && i === "annotation-xml" ? Af("encoding", s.get("encoding") || "").replace(Rf, Tf) : "";
      if (E.includes("&")) {
        h.encoding = !0;
        return;
      }
      return d || e.push({
        name: i,
        namespace: v.namespace,
        integration: v.namespace === Kd ? __.test(i) : Nf.test(i) || w_.test(E),
        part: m
      }), b;
    }
    b = Pf(e, n);
  }
  if (b_.test(i))
    for (let E = e.length - 1; E >= 0; E--) {
      const C = e[E];
      if (C.namespace === wr ? y_.test(C.name) : C.integration)
        break;
      if (C.namespace === wr && C.name === "p") {
        b += su(e, E, n);
        break;
      }
    }
  if (!v_.test(i))
    return i === "svg" || i === "math" ? d || e.push({
      name: i,
      namespace: i === "svg" ? Kd : Xd,
      integration: !1,
      part: m
    }) : m_.test(i) || e.push({ name: i, namespace: wr, integration: !1, part: m }), b;
}
function S_(e, n, i) {
  let s = "";
  (i === "p" || i === "br") && (s = Pf(e, n));
  let d = e.length - 1;
  for (; d >= 0 && e[d].namespace !== wr && e[d].name !== i; )
    d--;
  if (!(d >= 0 && e[d].namespace !== wr)) for (; d >= 0 && !(e[d].namespace === wr && e[d].name === i); )
    d--;
  return d < 0 ? i === "br" || i === "p" ? s : void 0 : (s += su(e, d + 1, n), e.length = d, s);
}
function $f(e, n, i) {
  cl.lastIndex = n;
  const s = cl.exec(e);
  if (!s)
    return;
  const [, d, h] = s;
  let m = s[0];
  const b = /* @__PURE__ */ new Map();
  let v;
  for (dl.lastIndex = cl.lastIndex; v = dl.exec(e); ) {
    const [E, C, N, w, F, B, R, V] = v;
    if (N) {
      const O = dl.lastIndex;
      return [
        d ? e.slice(n, O) : m + E,
        h,
        O,
        !d && C.endsWith("/"),
        b
      ];
    }
    if (F && !R)
      break;
    if (!d) {
      const O = F ? B : V, D = Ll(w);
      b.has(D) || b.set(D, O || ""), m += C + h_(h, w, O, F, i);
    }
  }
  return [m, h, -1, !1, b];
}
function C_(e, n, i) {
  for (let s = e.indexOf("</", n); s !== -1; s = e.indexOf("</", s + 2)) {
    const d = $f(e, s, {});
    if (d && d[1].toLowerCase() === i.toLowerCase())
      return d[2] === -1 ? -1 : s;
  }
  return -1;
}
function O_(e) {
  const n = {}, i = [], s = [];
  let d = 0, h;
  for (; (h = e.indexOf("<", d)) !== -1; ) {
    i.push(e.slice(d, h)), d = h + 1;
    const m = $f(e, h, n);
    if (m) {
      const [b, v, E, C, N] = m;
      if (E === -1) {
        n.unclosed = !0, i.push(lo(e.slice(h))), d = e.length;
        break;
      }
      if (d = E, b[1] === "/") {
        const w = S_(s, i, Ll(v));
        w === void 0 ? n.closed = !0 : (w && (n.closed = !0), i.push(w + b));
      } else if (c_.test(v))
        n.element = !0, i.push(lo(b));
      else {
        let w = "", F = b, B = C;
        if (d_.test(v)) {
          const V = C_(e, E, v);
          if (V === -1) {
            n.unclosed = !0, i.push(lo(b));
            continue;
          }
          w = lo(e.slice(E, V)), d = V, C && (n.selfClosing = !0, F = b.replace(/\/+>$/, ">"), B = !1);
        }
        const R = E_(s, i, Ll(v), N, B, n);
        R === void 0 ? (n.closed = !0, i.push(lo(b) + w)) : i.push(R, F + w);
      }
      continue;
    }
    if (xi.lastIndex = h, xi.test(e)) {
      i.push(e.slice(h, xi.lastIndex)), d = xi.lastIndex;
      continue;
    }
    e.startsWith("<!--", h) && (n.unclosed = !0), i.push("&lt;");
  }
  i.push(e.slice(d));
  for (let m = s.length - 1; m >= 0; m--) {
    const b = s[m];
    n.closed = !0, b.namespace === wr && b.name === "form" ? i[b.part] = lo(i[b.part]) : i.push(`</${b.name}>`);
  }
  return i.join("");
}
const Qd = (e) => !Pe(e) || nn(e);
function Ai(e, n) {
  if (Qd(e) || Qd(n) || n === Object.prototype)
    throw new Error("Invalid value");
  const i = [{ src: e, des: n }];
  for (; i.length; ) {
    const { src: s, des: d } = i.pop();
    Object.keys(s).forEach((h) => {
      if (h === "__proto__")
        return;
      const m = s[h];
      if (nn(m)) {
        const b = [];
        b.length = m.length, d[h] = b, i.push({ src: m, des: b });
      } else Pe(m) ? ((!Pe(d[h]) || nn(d[h])) && (d[h] = Ve()), i.push({ src: m, des: d[h] })) : d[h] = m;
    });
  }
}
/*!
  * message-compiler v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function D_(e, n, i) {
  return { line: e, column: n, offset: i };
}
function Al(e, n, i) {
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
}, M_ = 17;
function Qi(e, n, i = {}) {
  const { domain: s, messages: d, args: h } = i, m = e, b = new SyntaxError(String(m));
  return b.code = e, n && (b.location = n), b.domain = s, b;
}
function R_(e) {
  throw e;
}
const Cr = " ", T_ = "\r", qn = `
`, L_ = "\u2028", A_ = "\u2029";
function N_(e) {
  const n = e;
  let i = 0, s = 1, d = 1, h = 0;
  const m = (J) => n[J] === T_ && n[J + 1] === qn, b = (J) => n[J] === qn, v = (J) => n[J] === A_, E = (J) => n[J] === L_, C = (J) => m(J) || b(J) || v(J) || E(J), N = () => i, w = () => s, F = () => d, B = () => h, R = (J) => m(J) || v(J) || E(J) ? qn : n[J], V = () => R(i), O = () => R(i + h);
  function D() {
    return h = 0, C(i) && (s++, d = 0), m(i) && i++, i++, d++, n[i];
  }
  function Q() {
    return m(i + h) && h++, h++, n[i + h];
  }
  function X() {
    i = 0, s = 1, d = 1, h = 0;
  }
  function ct(J = 0) {
    h = J;
  }
  function gt() {
    const J = i + h;
    for (; J !== i; )
      D();
    h = 0;
  }
  return {
    index: N,
    line: w,
    column: F,
    peekOffset: B,
    charAt: R,
    currentChar: V,
    currentPeek: O,
    next: D,
    peek: Q,
    reset: X,
    resetPeek: ct,
    skipToPeek: gt
  };
}
const Or = void 0, Jd = "	", Zd = "'", P_ = "tokenizer";
function $_(e, n = {}) {
  const i = n.location !== !1, s = N_(e), d = () => s.index(), h = () => D_(s.line(), s.column(), s.index()), m = h(), b = d(), v = {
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
  }, E = () => v, { onError: C } = n;
  function N(W, U, pt, ...It) {
    const ie = E();
    if (U.column += pt, U.offset += pt, C) {
      const ue = i ? Al(ie.startLoc, U) : null, Ce = Qi(W, ue, {
        domain: P_,
        args: It
      });
      C(Ce);
    }
  }
  function w(W, U, pt) {
    W.endLoc = h(), W.currentType = U;
    const It = { type: U };
    return i && (It.loc = Al(W.startLoc, W.endLoc)), pt != null && (It.value = pt), It;
  }
  const F = (W) => w(
    W,
    13
    /* TokenTypes.EOF */
  );
  function B(W, U) {
    return W.currentChar() === U ? (W.next(), U) : (N(He.EXPECTED_TOKEN, h(), 0, U), "");
  }
  function R(W) {
    let U = "";
    for (; W.currentPeek() === Cr || W.currentPeek() === qn; )
      U += W.currentPeek(), W.peek();
    return U;
  }
  function V(W) {
    const U = R(W);
    return W.skipToPeek(), U;
  }
  function O(W) {
    if (W === Or)
      return !1;
    const U = W.charCodeAt(0);
    return U >= 97 && U <= 122 || // a-z
    U >= 65 && U <= 90 || // A-Z
    U === 95;
  }
  function D(W) {
    if (W === Or)
      return !1;
    const U = W.charCodeAt(0);
    return U >= 48 && U <= 57;
  }
  function Q(W, U) {
    const { currentType: pt } = U;
    if (pt !== 2)
      return !1;
    R(W);
    const It = O(W.currentPeek());
    return W.resetPeek(), It;
  }
  function X(W, U) {
    const { currentType: pt } = U;
    if (pt !== 2)
      return !1;
    R(W);
    const It = W.currentPeek() === "-" ? W.peek() : W.currentPeek(), ie = D(It);
    return W.resetPeek(), ie;
  }
  function ct(W, U) {
    const { currentType: pt } = U;
    if (pt !== 2)
      return !1;
    R(W);
    const It = W.currentPeek() === Zd;
    return W.resetPeek(), It;
  }
  function gt(W, U) {
    const { currentType: pt } = U;
    if (pt !== 7)
      return !1;
    R(W);
    const It = W.currentPeek() === ".";
    return W.resetPeek(), It;
  }
  function J(W, U) {
    const { currentType: pt } = U;
    if (pt !== 8)
      return !1;
    R(W);
    const It = O(W.currentPeek());
    return W.resetPeek(), It;
  }
  function Rt(W, U) {
    const { currentType: pt } = U;
    if (!(pt === 7 || pt === 11))
      return !1;
    R(W);
    const It = W.currentPeek() === ":";
    return W.resetPeek(), It;
  }
  function vt(W, U) {
    const { currentType: pt } = U;
    if (pt !== 9)
      return !1;
    const ie = (() => {
      for (; W.currentPeek() === qn; )
        W.peek();
      const ue = W.currentPeek();
      return ue === "{" ? O(W.peek()) : ue === "@" || ue === "|" || ue === ":" || ue === "." || ue === Cr || !ue ? !1 : Ut(W, !1);
    })();
    return W.resetPeek(), ie;
  }
  function At(W) {
    R(W);
    const U = W.currentPeek() === "|";
    return W.resetPeek(), U;
  }
  function Ut(W, U = !0) {
    let pt = !1, It = W.currentPeek();
    for (; It === Cr || It === qn; )
      pt = !0, W.peek(), It = W.currentPeek();
    let ie = !0;
    return It === "{" || It === "@" || !It ? ie = pt : It === "|" && (ie = !pt), U && W.resetPeek(), ie;
  }
  function ee(W, U) {
    const pt = W.currentChar();
    return pt === Or ? Or : U(pt) ? (W.next(), pt) : null;
  }
  function ne(W) {
    const U = W.charCodeAt(0);
    return U >= 97 && U <= 122 || // a-z
    U >= 65 && U <= 90 || // A-Z
    U >= 48 && U <= 57 || // 0-9
    U === 95 || // _
    U === 36;
  }
  function dt(W) {
    return ee(W, ne);
  }
  function ge(W) {
    const U = W.charCodeAt(0);
    return U >= 97 && U <= 122 || // a-z
    U >= 65 && U <= 90 || // A-Z
    U >= 48 && U <= 57 || // 0-9
    U === 95 || // _
    U === 36 || // $
    U === 45;
  }
  function yt(W) {
    return ee(W, ge);
  }
  function Mt(W) {
    const U = W.charCodeAt(0);
    return U >= 48 && U <= 57;
  }
  function re(W) {
    return ee(W, Mt);
  }
  function xe(W) {
    const U = W.charCodeAt(0);
    return U >= 48 && U <= 57 || // 0-9
    U >= 65 && U <= 70 || // A-F
    U >= 97 && U <= 102;
  }
  function Et(W) {
    return ee(W, xe);
  }
  function ce(W) {
    let U = "", pt = "";
    for (; U = re(W); )
      pt += U;
    return pt;
  }
  function qt(W) {
    let U = "";
    for (; ; ) {
      const pt = W.currentChar();
      if (pt === "\\") {
        const It = W.peek();
        It === "{" || It === "}" || It === "@" || It === "|" || It === "\\" ? (U += pt + It, W.next(), W.next()) : (W.resetPeek(), U += pt, W.next());
      } else {
        if (pt === "{" || pt === "}" || pt === "@" || pt === "|" || !pt)
          break;
        if (pt === Cr || pt === qn)
          if (Ut(W)) {
            let It = pt;
            do
              U += It, W.next(), It = W.currentChar();
            while (It === Cr || It === qn);
          } else {
            if (At(W))
              break;
            U += pt, W.next();
          }
        else
          U += pt, W.next();
      }
    }
    return U;
  }
  function fe(W) {
    V(W);
    let U = "", pt = "";
    for (; U = yt(W); )
      pt += U;
    const It = W.currentChar();
    if (It && It !== "}" && It !== Or && It !== Cr && It !== qn && It !== "　") {
      const ie = z(W);
      return N(He.INVALID_TOKEN_IN_PLACEHOLDER, h(), 0, pt + ie), pt + ie;
    }
    return W.currentChar() === Or && N(He.UNTERMINATED_CLOSING_BRACE, h(), 0), pt;
  }
  function Re(W) {
    V(W);
    let U = "";
    return W.currentChar() === "-" ? (W.next(), U += `-${ce(W)}`) : U += ce(W), W.currentChar() === Or && N(He.UNTERMINATED_CLOSING_BRACE, h(), 0), U;
  }
  function $e(W) {
    return W !== Zd && W !== qn;
  }
  function Le(W) {
    V(W), B(W, "'");
    let U = "", pt = "";
    for (; U = ee(W, $e); )
      U === "\\" ? pt += le(W) : pt += U;
    const It = W.currentChar();
    return It === qn || It === Or ? (N(He.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, h(), 0), It === qn && (W.next(), B(W, "'")), pt) : (B(W, "'"), pt);
  }
  function le(W) {
    const U = W.currentChar();
    switch (U) {
      case "\\":
      case "'":
        return W.next(), `\\${U}`;
      case "u":
        return be(W, U, 4);
      case "U":
        return be(W, U, 6);
      default:
        return N(He.UNKNOWN_ESCAPE_SEQUENCE, h(), 0, U), "";
    }
  }
  function be(W, U, pt) {
    B(W, U);
    let It = "";
    for (let ie = 0; ie < pt; ie++) {
      const ue = Et(W);
      if (!ue) {
        N(He.INVALID_UNICODE_ESCAPE_SEQUENCE, h(), 0, `\\${U}${It}${W.currentChar()}`);
        break;
      }
      It += ue;
    }
    return `\\${U}${It}`;
  }
  function _t(W) {
    return W !== "{" && W !== "}" && W !== Cr && W !== qn;
  }
  function z(W) {
    V(W);
    let U = "", pt = "";
    for (; U = ee(W, _t); )
      pt += U;
    return pt;
  }
  function ot(W) {
    let U = "", pt = "";
    for (; U = dt(W); )
      pt += U;
    return pt;
  }
  function at(W) {
    return !(W === "{" || W === "@" || W === "|" || W === "(" || W === ")" || W === Cr || W === Jd || W === qn);
  }
  function Ft(W) {
    for (; W.currentChar() === Jd; )
      W.next();
    let U = "", pt;
    for (; (pt = W.currentChar()) && at(pt); )
      U += pt, W.next();
    return U;
  }
  function te(W) {
    V(W);
    const U = B(
      W,
      "|"
      /* TokenChars.Pipe */
    );
    return V(W), U;
  }
  function Qt(W, U) {
    let pt = null;
    switch (W.currentChar()) {
      case "{":
        return U.braceNest >= 1 && N(He.NOT_ALLOW_NEST_PLACEHOLDER, h(), 0), W.next(), pt = w(
          U,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), V(W), U.braceNest++, pt;
      case "}":
        return U.braceNest > 0 && U.currentType === 2 && N(He.EMPTY_PLACEHOLDER, h(), 0), W.next(), pt = w(
          U,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), U.braceNest--, U.braceNest > 0 && V(W), U.inLinked && U.braceNest === 0 && (U.inLinked = !1), pt;
      case "@":
        return U.braceNest > 0 && N(He.UNTERMINATED_CLOSING_BRACE, h(), 0), pt = Bt(W, U) || F(U), U.braceNest = 0, pt;
      default: {
        let ie = !0, ue = !0, Ce = !0;
        if (At(W))
          return U.braceNest > 0 && N(He.UNTERMINATED_CLOSING_BRACE, h(), 0), pt = w(U, 1, te(W)), U.braceNest = 0, U.inLinked = !1, pt;
        if (U.braceNest > 0 && (U.currentType === 4 || U.currentType === 5 || U.currentType === 6))
          return N(He.UNTERMINATED_CLOSING_BRACE, h(), 0), U.braceNest = 0, $t(W, U);
        if (ie = Q(W, U))
          return pt = w(U, 4, fe(W)), V(W), pt;
        if (ue = X(W, U))
          return pt = w(U, 5, Re(W)), V(W), pt;
        if (Ce = ct(W, U))
          return pt = w(U, 6, Le(W)), V(W), pt;
        if (!ie && !ue && !Ce)
          return pt = w(U, 12, z(W)), N(He.INVALID_TOKEN_IN_PLACEHOLDER, h(), 0, pt.value), V(W), pt;
        break;
      }
    }
    return pt;
  }
  function Bt(W, U) {
    const { currentType: pt } = U;
    let It = null;
    const ie = W.currentChar();
    switch ((pt === 7 || pt === 8 || pt === 11 || pt === 9) && (ie === qn || ie === Cr) && N(He.INVALID_LINKED_FORMAT, h(), 0), ie) {
      case "@":
        return W.next(), It = w(
          U,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), U.inLinked = !0, It;
      case ".":
        return V(W), W.next(), w(
          U,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return V(W), W.next(), w(
          U,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return At(W) ? (It = w(U, 1, te(W)), U.braceNest = 0, U.inLinked = !1, It) : gt(W, U) || Rt(W, U) ? (V(W), Bt(W, U)) : J(W, U) ? (V(W), w(U, 11, ot(W))) : vt(W, U) ? (V(W), ie === "{" ? Qt(W, U) || It : w(U, 10, Ft(W))) : (pt === 7 && N(He.INVALID_LINKED_FORMAT, h(), 0), U.braceNest = 0, U.inLinked = !1, $t(W, U));
    }
  }
  function $t(W, U) {
    let pt = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (U.braceNest > 0)
      return Qt(W, U) || F(U);
    if (U.inLinked)
      return Bt(W, U) || F(U);
    switch (W.currentChar()) {
      case "{":
        return Qt(W, U) || F(U);
      case "}":
        return N(He.UNBALANCED_CLOSING_BRACE, h(), 0), W.next(), w(
          U,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return Bt(W, U) || F(U);
      default: {
        if (At(W))
          return pt = w(U, 1, te(W)), U.braceNest = 0, U.inLinked = !1, pt;
        if (Ut(W))
          return w(U, 0, qt(W));
        break;
      }
    }
    return pt;
  }
  function wt() {
    const { currentType: W, offset: U, startLoc: pt, endLoc: It } = v;
    return v.lastType = W, v.lastOffset = U, v.lastStartLoc = pt, v.lastEndLoc = It, v.offset = d(), v.startLoc = h(), s.currentChar() === Or ? w(
      v,
      13
      /* TokenTypes.EOF */
    ) : $t(s, v);
  }
  return {
    nextToken: wt,
    currentOffset: d,
    currentPosition: h,
    context: E
  };
}
const I_ = "parser", F_ = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, q_ = /\\([\\@{}|])/g;
function z_(e, n) {
  return n;
}
function j_(e, n, i) {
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
function U_(e = {}) {
  const n = e.location !== !1, { onError: i } = e;
  function s(O, D, Q, X, ...ct) {
    const gt = O.currentPosition();
    if (gt.offset += X, gt.column += X, i) {
      const J = n ? Al(Q, gt) : null, Rt = Qi(D, J, {
        domain: I_,
        args: ct
      });
      i(Rt);
    }
  }
  function d(O, D, Q) {
    const X = { type: O };
    return n && (X.start = D, X.end = D, X.loc = { start: Q, end: Q }), X;
  }
  function h(O, D, Q, X) {
    n && (O.end = D, O.loc && (O.loc.end = Q));
  }
  function m(O, D) {
    const Q = O.context(), X = d(3, Q.offset, Q.startLoc);
    return X.value = D.replace(q_, z_), h(X, O.currentOffset(), O.currentPosition()), X;
  }
  function b(O, D) {
    const Q = O.context(), { lastOffset: X, lastStartLoc: ct } = Q, gt = d(5, X, ct);
    return gt.index = parseInt(D, 10), O.nextToken(), h(gt, O.currentOffset(), O.currentPosition()), gt;
  }
  function v(O, D) {
    const Q = O.context(), { lastOffset: X, lastStartLoc: ct } = Q, gt = d(4, X, ct);
    return gt.key = D, O.nextToken(), h(gt, O.currentOffset(), O.currentPosition()), gt;
  }
  function E(O, D) {
    const Q = O.context(), { lastOffset: X, lastStartLoc: ct } = Q, gt = d(9, X, ct);
    return gt.value = D.replace(F_, j_), O.nextToken(), h(gt, O.currentOffset(), O.currentPosition()), gt;
  }
  function C(O) {
    const D = O.nextToken(), Q = O.context(), { lastOffset: X, lastStartLoc: ct } = Q, gt = d(8, X, ct);
    return D.type !== 11 ? (s(O, He.UNEXPECTED_EMPTY_LINKED_MODIFIER, Q.lastStartLoc, 0), gt.value = "", h(gt, X, ct), {
      nextConsumeToken: D,
      node: gt
    }) : (D.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, Q.lastStartLoc, 0, br(D)), gt.value = D.value || "", h(gt, O.currentOffset(), O.currentPosition()), {
      node: gt
    });
  }
  function N(O, D) {
    const Q = O.context(), X = d(7, Q.offset, Q.startLoc);
    return X.value = D, h(X, O.currentOffset(), O.currentPosition()), X;
  }
  function w(O) {
    const D = O.context(), Q = d(6, D.offset, D.startLoc);
    let X = O.nextToken();
    if (X.type === 8) {
      const ct = C(O);
      Q.modifier = ct.node, X = ct.nextConsumeToken || O.nextToken();
    }
    switch (X.type !== 9 && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(X)), X = O.nextToken(), X.type === 2 && (X = O.nextToken()), X.type) {
      case 10:
        X.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(X)), Q.key = N(O, X.value || "");
        break;
      case 4:
        X.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(X)), Q.key = v(O, X.value || "");
        break;
      case 5:
        X.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(X)), Q.key = b(O, X.value || "");
        break;
      case 6:
        X.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(X)), Q.key = E(O, X.value || "");
        break;
      default: {
        s(O, He.UNEXPECTED_EMPTY_LINKED_KEY, D.lastStartLoc, 0);
        const ct = O.context(), gt = d(7, ct.offset, ct.startLoc);
        return gt.value = "", h(gt, ct.offset, ct.startLoc), Q.key = gt, h(Q, ct.offset, ct.startLoc), {
          nextConsumeToken: X,
          node: Q
        };
      }
    }
    return h(Q, O.currentOffset(), O.currentPosition()), {
      node: Q
    };
  }
  function F(O) {
    const D = O.context(), Q = D.currentType === 1 ? O.currentOffset() : D.offset, X = D.currentType === 1 ? D.endLoc : D.startLoc, ct = d(2, Q, X);
    ct.items = [];
    let gt = null;
    do {
      const vt = gt || O.nextToken();
      switch (gt = null, vt.type) {
        case 0:
          vt.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(vt)), ct.items.push(m(O, vt.value || ""));
          break;
        case 5:
          vt.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(vt)), ct.items.push(b(O, vt.value || ""));
          break;
        case 4:
          vt.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(vt)), ct.items.push(v(O, vt.value || ""));
          break;
        case 6:
          vt.value == null && s(O, He.UNEXPECTED_LEXICAL_ANALYSIS, D.lastStartLoc, 0, br(vt)), ct.items.push(E(O, vt.value || ""));
          break;
        case 7: {
          const At = w(O);
          ct.items.push(At.node), gt = At.nextConsumeToken || null;
          break;
        }
      }
    } while (D.currentType !== 13 && D.currentType !== 1);
    const J = D.currentType === 1 ? D.lastOffset : O.currentOffset(), Rt = D.currentType === 1 ? D.lastEndLoc : O.currentPosition();
    return h(ct, J, Rt), ct;
  }
  function B(O, D, Q, X) {
    const ct = O.context();
    let gt = X.items.length === 0;
    const J = d(1, D, Q);
    J.cases = [], J.cases.push(X);
    do {
      const Rt = F(O);
      gt || (gt = Rt.items.length === 0), J.cases.push(Rt);
    } while (ct.currentType !== 13);
    return gt && s(O, He.MUST_HAVE_MESSAGES_IN_PLURAL, Q, 0), h(J, O.currentOffset(), O.currentPosition()), J;
  }
  function R(O) {
    const D = O.context(), { offset: Q, startLoc: X } = D, ct = F(O);
    return D.currentType === 13 ? ct : B(O, Q, X, ct);
  }
  function V(O) {
    const D = $_(O, hn({}, e)), Q = D.context(), X = d(0, Q.offset, Q.startLoc);
    return n && X.loc && (X.loc.source = O), X.body = R(D), e.onCacheKey && (X.cacheKey = e.onCacheKey(O)), Q.currentType !== 13 && s(D, He.UNEXPECTED_LEXICAL_ANALYSIS, Q.lastStartLoc, 0, O[Q.offset] || ""), h(X, D.currentOffset(), D.currentPosition()), X;
  }
  return { parse: V };
}
function br(e) {
  if (e.type === 13)
    return "EOF";
  const n = (e.value || "").replace(/\r?\n/gu, "\\n");
  return n.length > 10 ? n.slice(0, 9) + "…" : n;
}
function B_(e, n = {}) {
  const i = {
    ast: e,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => i, helper: (h) => (i.helpers.add(h), h) };
}
function tp(e, n) {
  for (let i = 0; i < e.length; i++)
    lu(e[i], n);
}
function lu(e, n) {
  switch (e.type) {
    case 1:
      tp(e.cases, n), n.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      tp(e.items, n);
      break;
    case 6: {
      lu(e.key, n), n.helper(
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
function H_(e, n = {}) {
  const i = B_(e);
  i.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), e.body && lu(e.body, i);
  const s = i.context();
  e.helpers = Array.from(s.helpers);
}
function V_(e) {
  const n = e.body;
  return n.type === 2 ? ep(n) : n.cases.forEach((i) => ep(i)), e;
}
function ep(e) {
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
      e.static = iu(n);
      for (let i = 0; i < e.items.length; i++) {
        const s = e.items[i];
        (s.type === 3 || s.type === 9) && delete s.value;
      }
    }
  }
}
function Io(e) {
  switch (e.t = e.type, e.type) {
    case 0: {
      const n = e;
      Io(n.body), n.b = n.body, delete n.body;
      break;
    }
    case 1: {
      const n = e, i = n.cases;
      for (let s = 0; s < i.length; s++)
        Io(i[s]);
      n.c = i, delete n.cases;
      break;
    }
    case 2: {
      const n = e, i = n.items;
      for (let s = 0; s < i.length; s++)
        Io(i[s]);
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
      Io(n.key), n.k = n.key, delete n.key, n.modifier && (Io(n.modifier), n.m = n.modifier, delete n.modifier);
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
function W_(e, n) {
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
  const b = () => m;
  function v(R, V) {
    m.code += R;
  }
  function E(R, V = !0) {
    const O = V ? s : "";
    v(d ? O + "  ".repeat(R) : O);
  }
  function C(R = !0) {
    const V = ++m.indentLevel;
    R && E(V);
  }
  function N(R = !0) {
    const V = --m.indentLevel;
    R && E(V);
  }
  function w() {
    E(m.indentLevel);
  }
  return {
    context: b,
    push: v,
    indent: C,
    deindent: N,
    newline: w,
    helper: (R) => `_${R}`,
    needIndent: () => m.needIndent
  };
}
function Y_(e, n) {
  const { helper: i } = e;
  e.push(`${i(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), jo(e, n.key), n.modifier ? (e.push(", "), jo(e, n.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function G_(e, n) {
  const { helper: i, needIndent: s } = e;
  e.push(`${i(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), e.indent(s());
  const d = n.items.length;
  for (let h = 0; h < d && (jo(e, n.items[h]), h !== d - 1); h++)
    e.push(", ");
  e.deindent(s()), e.push("])");
}
function K_(e, n) {
  const { helper: i, needIndent: s } = e;
  if (n.cases.length > 1) {
    e.push(`${i(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), e.indent(s());
    const d = n.cases.length;
    for (let h = 0; h < d && (jo(e, n.cases[h]), h !== d - 1); h++)
      e.push(", ");
    e.deindent(s()), e.push("])");
  }
}
function X_(e, n) {
  n.body ? jo(e, n.body) : e.push("null");
}
function jo(e, n) {
  const { helper: i } = e;
  switch (n.type) {
    case 0:
      X_(e, n);
      break;
    case 1:
      K_(e, n);
      break;
    case 2:
      G_(e, n);
      break;
    case 6:
      Y_(e, n);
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
const Q_ = (e, n = {}) => {
  const i = se(n.mode) ? n.mode : "normal", s = se(n.filename) ? n.filename : "message.intl";
  n.sourceMap;
  const d = n.breakLineCode != null ? n.breakLineCode : i === "arrow" ? ";" : `
`, h = n.needIndent ? n.needIndent : i !== "arrow", m = e.helpers || [], b = W_(e, {
    filename: s,
    breakLineCode: d,
    needIndent: h
  });
  b.push(i === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), b.indent(h), m.length > 0 && (b.push(`const { ${iu(m.map((C) => `${C}: _${C}`), ", ")} } = ctx`), b.newline()), b.push("return "), jo(b, e), b.deindent(h), b.push("}"), delete e.helpers;
  const { code: v, map: E } = b.context();
  return {
    ast: e,
    code: v,
    map: E ? E.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function J_(e, n = {}) {
  const i = hn({}, n), s = !!i.jit, d = !!i.minify, h = i.optimize == null ? !0 : i.optimize, b = U_(i).parse(e);
  return s ? (h && V_(b), d && Io(b), { ast: b, code: "" }) : (H_(b, i), Q_(b, i));
}
/*!
  * core-base v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function Z_() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Ki().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
function bo(e) {
  return Pe(e) && Ji(e) === 0 && (pr(e, "b") || pr(e, "body"));
}
const If = ["b", "body"];
function Ff(e) {
  return Vr(e, If);
}
const qf = ["c", "cases"];
function tv(e) {
  return Vr(e, qf, []);
}
const zf = ["s", "static"];
function jf(e) {
  return Vr(e, zf);
}
const Uf = ["i", "items"];
function ev(e) {
  return Vr(e, Uf, []);
}
const Bf = ["t", "type"];
function Ji(e) {
  return Vr(e, Bf);
}
const Hf = ["v", "value"];
function ki(e, n) {
  const i = Vr(e, Hf);
  if (i != null)
    return i;
  throw ga(n);
}
const Vf = ["m", "modifier"];
function nv(e) {
  return Vr(e, Vf);
}
const Wf = ["k", "key"];
function rv(e) {
  const n = Vr(e, Wf);
  if (n)
    return n;
  throw ga(
    6
    /* NodeTypes.Linked */
  );
}
function Vr(e, n, i) {
  for (let s = 0; s < n.length; s++) {
    const d = n[s];
    if (pr(e, d) && e[d] != null)
      return e[d];
  }
  return i;
}
const Yf = [
  ...If,
  ...qf,
  ...zf,
  ...Uf,
  ...Wf,
  ...Vf,
  ...Hf,
  ...Bf,
  // the props that a message AST can have besides those for the evaluation: the locations of an AST
  // compiled with `location` (such as in development), and the key to cache the compiled message
  "start",
  "end",
  "loc",
  "cacheKey"
];
function ga(e) {
  return new Error(`unhandled node type: ${e}`);
}
function pl(e) {
  return (i) => ov(i, e);
}
function ov(e, n) {
  const i = Ff(n);
  if (i == null)
    throw ga(
      0
      /* NodeTypes.Resource */
    );
  if (Ji(i) === 1) {
    const h = tv(i);
    return e.plural(h.reduce((m, b) => [
      ...m,
      np(e, b)
    ], []));
  } else
    return np(e, i);
}
function np(e, n) {
  const i = jf(n);
  if (i != null)
    return e.type === "text" ? i : e.normalize([i]);
  {
    const s = ev(n).reduce((d, h) => [...d, Nl(e, h)], []);
    return e.normalize(s);
  }
}
function Nl(e, n) {
  const i = Ji(n);
  switch (i) {
    case 3:
      return ki(n, i);
    case 9:
      return ki(n, i);
    case 4: {
      const s = n;
      if (pr(s, "k") && s.k)
        return e.interpolate(e.named(s.k));
      if (pr(s, "key") && s.key)
        return e.interpolate(e.named(s.key));
      throw ga(i);
    }
    case 5: {
      const s = n;
      if (pr(s, "i") && fn(s.i))
        return e.interpolate(e.list(s.i));
      if (pr(s, "index") && fn(s.index))
        return e.interpolate(e.list(s.index));
      throw ga(i);
    }
    case 6: {
      const s = n, d = nv(s), h = rv(s);
      return e.linked(Nl(e, h), d ? Nl(e, d) : void 0, e.type);
    }
    case 7:
      return ki(n, i);
    case 8:
      return ki(n, i);
    default:
      throw new Error(`unhandled node on format message part: ${i}`);
  }
}
const Gf = /* @__PURE__ */ Symbol("__staticMessage");
let rp = Ve(), op = /* @__PURE__ */ new Map(), fl = /* @__PURE__ */ new Map(), ap = [], Ei = 0;
const av = 1e4, iv = 256;
function ip(e, n) {
  const i = Ff(n);
  if (i != null && Ji(i) !== 1) {
    const s = jf(i);
    se(s) && (e[Gf] = s);
  }
  return e;
}
function sv(e, n = {}) {
  let i = !1;
  const s = n.onError || R_;
  return n.onError = (d) => {
    i = !0, s(d);
  }, { ...J_(e, n), detectError: i };
}
// @__NO_SIDE_EFFECTS__
function lv(e, n) {
  if (se(e)) {
    en(n.warnHtmlMessage) && n.warnHtmlMessage;
    const i = n.key === e, d = (i ? fl : op).get(e);
    if (d)
      return d;
    const { ast: h, detectError: m } = sv(e, {
      ...n,
      location: !1,
      jit: !0
    }), b = pl(h);
    if (!m) {
      const v = ip(b, h);
      if (!i)
        op.set(e, v);
      else if (e.length <= iv) {
        const E = ap[Ei];
        E !== void 0 && fl.delete(E), fl.set(e, v), ap[Ei] = e, Ei = (Ei + 1) % av;
      }
    }
    return b;
  } else {
    if (!bo(e))
      return (() => e);
    const i = e.cacheKey;
    if (i) {
      const s = rp[i];
      return s || (rp[i] = ip(pl(e), e));
    } else
      return pl(e);
  }
}
let ba = null;
function uv(e) {
  ba = e;
}
function cv(e, n, i) {
  ba && ba.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: e,
    version: n,
    meta: i
  });
}
const dv = /* @__PURE__ */ pv("function:translate");
function pv(e) {
  return (n) => ba && ba.emit(e, n);
}
const Mr = {
  INVALID_ARGUMENT: M_,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, fv = 24;
function Rr(e) {
  return Qi(e, null, void 0);
}
function uu(e, n) {
  return n.locale != null ? lp(n.locale) : lp(e.locale);
}
const sp = /* @__PURE__ */ new WeakMap();
function lp(e) {
  if (se(e))
    return e;
  if (Ze(e)) {
    const n = e.resolvedOnce ? sp.get(e) : void 0;
    if (n != null)
      return n;
    if (e.constructor.name === "Function") {
      const i = e();
      if (Jy(i))
        throw Rr(Mr.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return e.resolvedOnce && sp.set(e, i), i;
    } else
      throw Rr(Mr.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw Rr(Mr.NOT_SUPPORT_LOCALE_TYPE);
}
function hv(e, n, i) {
  return [.../* @__PURE__ */ new Set([
    i,
    ...nn(n) ? n : Pe(n) ? Object.keys(n).filter((s) => s !== "default") : se(n) ? [n] : [i]
  ])];
}
function mv(e, n, i) {
  const s = se(i) ? i : zi, d = e;
  let h;
  Pe(n) ? (d.__localeChainObjectCache || (d.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), h = d.__localeChainObjectCache.get(n), h || (h = /* @__PURE__ */ new Map(), d.__localeChainObjectCache.set(n, h))) : (d.__localeChainCache || (d.__localeChainCache = /* @__PURE__ */ new Map()), h = d.__localeChainCache.get(n), h || (h = /* @__PURE__ */ new Map(), d.__localeChainCache.set(n, h)));
  const m = h.get(s);
  if (m)
    return m;
  const b = [];
  let v = [i];
  for (; nn(v); )
    v = up(b, v, n);
  const E = nn(n) || !rn(n) ? n : n.default ? n.default : null;
  return v = se(E) ? [E] : E, nn(v) && up(b, v, !1), h.set(s, b), b;
}
function up(e, n, i) {
  let s = !0;
  for (let d = 0; d < n.length && en(s); d++) {
    const h = n[d];
    se(h) && (s = gv(e, n[d], i));
  }
  return s;
}
function gv(e, n, i) {
  let s;
  const d = n.split("-");
  do {
    const h = d.join("-");
    s = bv(e, h, i), d.splice(-1, 1);
  } while (d.length && s === !0);
  return s;
}
function bv(e, n, i) {
  let s = !1;
  if (!e.includes(n) && (s = !0, n)) {
    s = n[n.length - 1] !== "!";
    const d = n.replace(/!/g, "");
    e.push(d), (nn(i) || rn(i)) && i[d] && (s = i[d]);
  }
  return s;
}
const cp = /* @__PURE__ */ new Set(Yf), Wr = [];
Wr[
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
Wr[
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
Wr[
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
Wr[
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
Wr[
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
Wr[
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
Wr[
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
const yv = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function _v(e) {
  return yv.test(e);
}
function vv(e) {
  const n = e.charCodeAt(0), i = e.charCodeAt(e.length - 1);
  return n === i && (n === 34 || n === 39) ? e.slice(1, -1) : e;
}
function wv(e) {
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
function xv(e) {
  const n = e.trim();
  return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : _v(n) ? vv(n) : "*" + n;
}
function kv(e) {
  const n = [];
  let i = -1, s = 0, d = 0, h, m, b, v, E, C, N, w = 0;
  const F = [];
  F[
    0
    /* Actions.APPEND */
  ] = () => {
    m === void 0 ? m = b : m += b;
  }, F[
    1
    /* Actions.PUSH */
  ] = () => {
    m !== void 0 && (n.push(m), m = void 0);
  }, F[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    F[
      0
      /* Actions.APPEND */
    ](), d++;
  }, F[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (d > 0)
      d--, s = 4, F[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (d = 0, m === void 0 || (m = xv(m), m === !1))
        return !1;
      F[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function B() {
    const R = e[i + 1];
    if (s === 5 && R === "'" || s === 6 && R === '"')
      return i++, b = "\\" + R, F[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; s !== null; ) {
    if (i++, h = e[i], h === "\\" && B())
      continue;
    if (v = wv(h), N = Wr[s], E = N[v] || N.l || 8, E === 8)
      return;
    const R = s;
    if (s = E[0], s === 3 && R !== 3 && (w = i), E[1] !== void 0 && (C = F[E[1]], C)) {
      if (b = h, C() === !1)
        return;
      E[1] === 1 && R === 3 && (n[n.length - 1] = e.slice(w, i));
    }
    if (s === 7)
      return n;
  }
}
const hl = /* @__PURE__ */ new Map(), Ev = 1e4, Sv = 1e3, dp = [];
let Si = 0;
function Cv(e, n) {
  return Pe(e) ? pn(e, n) : null;
}
function Ov(e, n) {
  if (!Pe(e))
    return null;
  let i = hl.get(n);
  if (!i) {
    const v = kv(n);
    if (v && (i = { keys: v, ast: v.some((E) => cp.has(E)) }, n.length <= Sv)) {
      const E = dp[Si];
      E !== void 0 && hl.delete(E), hl.set(n, i), dp[Si] = n, Si = (Si + 1) % Ev;
    }
  }
  if (!i)
    return null;
  const { keys: s, ast: d } = i, h = s.length;
  let m = e, b = 0;
  for (; b < h; ) {
    const v = s[b];
    if (d && cp.has(v) && bo(m) || !Pe(m))
      return null;
    const E = pn(m, v);
    if (E === void 0 || Ze(m))
      return null;
    m = E, b++;
  }
  return m;
}
const Dv = "11.4.27", Zi = -1, zi = "en-US", ji = "", pp = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function Mv() {
  return {
    upper: (e, n) => n === "text" && se(e) ? e.toUpperCase() : n === "vnode" && Pe(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
    lower: (e, n) => n === "text" && se(e) ? e.toLowerCase() : n === "vnode" && Pe(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
    capitalize: (e, n) => n === "text" && se(e) ? pp(e) : n === "vnode" && Pe(e) && "__v_isVNode" in e ? pp(e.children) : e
  };
}
let Kf;
function Rv(e) {
  Kf = e;
}
let Xf;
function Tv(e) {
  Xf = e;
}
let Qf;
function Lv(e) {
  Qf = e;
}
let Jf = null;
const Av = /* @__NO_SIDE_EFFECTS__ */ (e) => {
  Jf = e;
}, Nv = /* @__NO_SIDE_EFFECTS__ */ () => Jf;
let Zf = null;
const fp = (e) => {
  Zf = e;
}, Pv = () => Zf;
let hp = 0;
function $v(e = {}) {
  const n = Ze(e.onWarn) ? e.onWarn : Zy, i = se(e.version) ? e.version : Dv, s = se(e.locale) || Ze(e.locale) ? e.locale : zi, d = Ze(s) ? zi : s, h = nn(e.fallbackLocale) || rn(e.fallbackLocale) || se(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : d, m = rn(e.messages) ? e.messages : ml(d), b = rn(e.datetimeFormats) ? e.datetimeFormats : ml(d), v = rn(e.numberFormats) ? e.numberFormats : ml(d), E = hn(Ve(), e.modifiers, Mv()), C = e.pluralRules || Ve(), N = Ze(e.missing) ? e.missing : null, w = en(e.missingWarn) || qi(e.missingWarn) ? e.missingWarn : !0, F = en(e.fallbackWarn) || qi(e.fallbackWarn) ? e.fallbackWarn : !0, B = !!e.fallbackFormat, R = !!e.unresolving, V = Ze(e.postTranslation) ? e.postTranslation : null, O = rn(e.processor) ? e.processor : null, D = en(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, Q = !!e.escapeParameter, X = Ze(e.messageCompiler) ? e.messageCompiler : Kf, ct = Ze(e.messageResolver) ? e.messageResolver : Xf || Cv, gt = Ze(e.localeFallbacker) ? e.localeFallbacker : Qf || hv, J = Pe(e.fallbackContext) ? e.fallbackContext : void 0, Rt = e, vt = Pe(Rt.__datetimeFormatters) ? Rt.__datetimeFormatters : /* @__PURE__ */ new Map(), At = Pe(Rt.__numberFormatters) ? Rt.__numberFormatters : /* @__PURE__ */ new Map(), Ut = Pe(Rt.__meta) ? Rt.__meta : {};
  hp++;
  const ee = {
    version: i,
    cid: hp,
    locale: s,
    fallbackLocale: h,
    messages: m,
    modifiers: E,
    pluralRules: C,
    missing: N,
    missingWarn: w,
    fallbackWarn: F,
    fallbackFormat: B,
    unresolving: R,
    postTranslation: V,
    processor: O,
    warnHtmlMessage: D,
    escapeParameter: Q,
    messageCompiler: X,
    messageResolver: ct,
    localeFallbacker: gt,
    fallbackContext: J,
    onWarn: n,
    __meta: Ut
  };
  return ee.datetimeFormats = b, ee.numberFormats = v, ee.__datetimeFormatters = vt, ee.__numberFormatters = At, __INTLIFY_PROD_DEVTOOLS__ && cv(ee, i, Ut), ee;
}
const ml = (e) => ({ [e]: Ve() });
function th(e, n, i, s, d) {
  const { missing: h, onWarn: m } = e;
  if (h !== null) {
    const b = h(e, i, n, d);
    return se(b) ? b : n;
  } else
    return n;
}
function mp(e, n) {
  var s, d;
  const i = e;
  Pe(n) ? (s = i.__localeChainObjectCache) == null || s.delete(n) : (d = i.__localeChainCache) == null || d.delete(n);
}
function Ci(e, n, i) {
  mp(e, i), e.fallbackContext && mp(e.fallbackContext, i), e.localeFallbacker(e, i, n);
}
function Iv(e, n) {
  return e === n ? !1 : e.split("-")[0] === n.split("-")[0];
}
function Fv(e, n) {
  const i = n.indexOf(e);
  if (i === -1)
    return !1;
  for (let s = i + 1; s < n.length; s++)
    if (Iv(e, n[s]))
      return !0;
  return !1;
}
function eh(e, n, i, s, d, h, m) {
  const { fallbackLocale: b, localeFallbacker: v, onWarn: E } = e, C = v(
    e,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    b,
    i
  );
  for (let N = 0; N < C.length; N++) {
    const w = C[N], F = pn(pn(s, w) || {}, n);
    if (rn(F) && se(w))
      return w;
    th(e, n, w, d, m);
  }
  return null;
}
function nh(e, n, i) {
  let s = `${e}__${n}`;
  return rn(i) && !ou(i) && (s = `${s}__${JSON.stringify(i)}`), s;
}
function rh(e, n, i) {
  for (const s in i) {
    const d = `${n}__${s}`;
    for (const h of e.keys())
      (h === d || h.startsWith(`${d}__`)) && e.delete(h);
  }
}
function oh(e, n, i, s) {
  const [, d, h, m] = e;
  let b = i;
  return se(d) ? n.key = d : rn(d) && Object.keys(d).forEach((v) => {
    s.includes(v) ? b[v] = d[v] : n[v] = d[v];
  }), se(h) ? n.locale = h : rn(h) && (b = h), rn(m) && (b = m), b;
}
function gp(e, ...n) {
  const { datetimeFormats: i, unresolving: s, onWarn: d } = e, { __datetimeFormatters: h } = e;
  if (!se(n[0]) && !Sf(n[0]) && !fn(n[0]))
    return ji;
  const [m, b, v, E] = Pl(...n), C = en(v.missingWarn) ? v.missingWarn : e.missingWarn, N = en(v.fallbackWarn) ? v.fallbackWarn : e.fallbackWarn, w = !!v.part, F = uu(e, v);
  if (!se(m) || m === "") {
    const D = new Intl.DateTimeFormat(F.replace(/!/g, ""), E);
    return w ? D.formatToParts(b) : D.format(b);
  }
  const B = eh(e, m, F, i, C, N, "datetime format");
  if (!se(B))
    return s ? Zi : m;
  const R = i[B][m], V = nh(B, m, E);
  let O = h.get(V);
  return O || (O = new Intl.DateTimeFormat(B, hn({}, R, E)), h.set(V, O)), w ? O.formatToParts(b) : O.format(b);
}
const ah = [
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
function Pl(...e) {
  const [n] = e, i = Ve(), s = Ve();
  let d;
  if (se(n)) {
    const m = n.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!m)
      throw Rr(Mr.INVALID_ISO_DATE_ARGUMENT);
    const b = m[3] ? m[3].trim().startsWith("T") ? `${m[1].trim()}${m[3].trim()}` : `${m[1].trim()}T${m[3].trim()}` : m[1].trim();
    d = new Date(b);
    try {
      d.toISOString();
    } catch {
      throw Rr(Mr.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (Sf(n)) {
    if (isNaN(n.getTime()))
      throw Rr(Mr.INVALID_DATE_ARGUMENT);
    d = n;
  } else if (fn(n))
    d = n;
  else
    throw Rr(Mr.INVALID_ARGUMENT);
  const h = oh(e, i, s, ah);
  return [i.key || "", d, i, h];
}
function bp(e, n, i) {
  rh(e.__datetimeFormatters, n, i);
}
function yp(e, ...n) {
  const { numberFormats: i, unresolving: s, onWarn: d } = e, { __numberFormatters: h } = e;
  if (!fn(n[0]))
    return ji;
  const [m, b, v, E] = $l(...n), C = en(v.missingWarn) ? v.missingWarn : e.missingWarn, N = en(v.fallbackWarn) ? v.fallbackWarn : e.fallbackWarn, w = !!v.part, F = uu(e, v);
  if (!se(m) || m === "") {
    const D = new Intl.NumberFormat(F.replace(/!/g, ""), E);
    return w ? D.formatToParts(b) : D.format(b);
  }
  const B = eh(e, m, F, i, C, N, "number format");
  if (!se(B))
    return s ? Zi : m;
  const R = i[B][m], V = nh(B, m, E);
  let O = h.get(V);
  return O || (O = new Intl.NumberFormat(B, hn({}, R, E)), h.set(V, O)), w ? O.formatToParts(b) : O.format(b);
}
const ih = [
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
function $l(...e) {
  const [n] = e, i = Ve(), s = Ve();
  if (!fn(n))
    throw Rr(Mr.INVALID_ARGUMENT);
  const d = n, h = oh(e, i, s, ih);
  return [i.key || "", d, i, h];
}
function _p(e, n, i) {
  rh(e.__numberFormatters, n, i);
}
const qv = (e) => e, zv = (e) => "", jv = "text", Uv = (e) => e.length === 0 ? "" : iu(e), Bv = Df;
function gl(e, n) {
  return e = Math.abs(e), n === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function Hv(e) {
  var i, s;
  const n = fn(e.pluralIndex) ? e.pluralIndex : -1;
  return fn((i = e.named) == null ? void 0 : i.count) ? e.named.count : fn((s = e.named) == null ? void 0 : s.n) ? e.named.n : n;
}
function Vv(e) {
  const n = Ve();
  for (const i of Object.keys(e)) {
    const s = e[i];
    n[i] = se(s) ? Xi(s) : s;
  }
  return n;
}
function Wv(e = {}) {
  var Q, X, ct;
  const n = e.locale, i = Hv(e), s = se(n) && e.pluralRules && Ze(pn(e.pluralRules, n)) ? e.pluralRules[n] : gl, d = s === gl ? void 0 : gl, h = (gt) => gt[s(i, gt.length, d)], m = e.list || [], b = (gt) => m[gt], v = e.named || Ve(), E = fn(e.pluralIndex), C = e.escapeNamed ? Vv(v) : null, N = (gt) => {
    let J;
    return C && gt in C ? J = C[gt] : (J = Cf(gt) ? pn(v, gt) : v[gt], C && se(J) && (J = Xi(J))), E && !J && (gt === "count" || gt === "n") ? e.pluralIndex : J;
  };
  function w(gt, J) {
    const Rt = Ze(e.messages) ? e.messages(gt, !!J) : Pe(e.messages) ? e.messages[gt] : !1;
    return Rt || (e.parent ? e.parent.message(gt) : zv);
  }
  const F = (gt) => e.modifiers ? pn(e.modifiers, gt) : qv, B = Ze((Q = e.processor) == null ? void 0 : Q.normalize) ? e.processor.normalize : Uv, R = Ze((X = e.processor) == null ? void 0 : X.interpolate) ? e.processor.interpolate : Bv, V = se((ct = e.processor) == null ? void 0 : ct.type) ? e.processor.type : jv, D = {
    list: b,
    named: N,
    plural: h,
    linked: (gt, ...J) => {
      const [Rt, vt] = J;
      let At = "text", Ut = "";
      J.length === 1 ? Pe(Rt) ? (Ut = Rt.modifier || Ut, At = Rt.type || At) : se(Rt) && (Ut = Rt || Ut) : J.length === 2 && (se(Rt) && (Ut = Rt || Ut), se(vt) && (At = vt || At));
      const ee = w(gt, !0)(D), ne = ee === "" || ee === void 0 ? gt : ee, dt = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        At === "vnode" && nn(ne) && Ut ? ne[0] : ne
      );
      if (!Ut)
        return dt;
      const ge = F(Ut);
      return Ze(ge) ? ge(dt, At) : dt;
    },
    message: w,
    type: V,
    interpolate: R,
    normalize: B,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: hn(Ve(), m, C || v, E ? { count: N("count"), n: N("n") } : {})
  };
  return D;
}
const vp = () => "", Yv = Object.freeze(Ve()), Tr = (e) => Ze(e), ya = (e) => se(e) || bo(e) || Tr(e);
function wp(e, ...n) {
  const { fallbackFormat: i, postTranslation: s, unresolving: d, messageCompiler: h, fallbackLocale: m, messages: b } = e, [v, E] = Fl(...n), C = en(E.missingWarn) ? E.missingWarn : e.missingWarn, N = en(E.fallbackWarn) ? E.fallbackWarn : e.fallbackWarn, w = en(E.escapeParameter) ? E.escapeParameter : e.escapeParameter, F = !!E.resolvedMessage, B = se(E.default) ? E.default : (en(E.default) ? E.default : i) ? h ? v : () => v : null, R = B != null && (se(B) || Ze(B)), V = uu(e, E);
  w && Gv(E);
  let [O, D, Q] = F ? [v, V, pn(b, V) || Ve()] : Il(e, v, V, m, N, C), X = O, ct = v;
  if (!F && !ya(X) && R && (X = B, ct = X), !F && (!ya(X) || !se(D)))
    return d ? Zi : v;
  let gt = !1;
  const J = () => {
    gt = !0;
  }, Rt = Tr(X) ? X : sh(e, v, D, X, ct, J);
  if (gt)
    return X;
  const vt = e.processor == null ? Rt[Gf] : void 0, At = vt === void 0 ? Wv(ew(e, D, Q, E, w)) : void 0, Ut = Qv(e, Rt, At, vt);
  let ee = s ? s(Ut, v) : Ut;
  if (w && se(ee) && (ee = O_(ee)), __INTLIFY_PROD_DEVTOOLS__) {
    const ne = {
      timestamp: Date.now(),
      key: se(v) ? v : Tr(X) ? X.key : "",
      locale: D || (Tr(X) ? X.locale : ""),
      format: se(X) ? X : Tr(X) ? X.source : "",
      message: ee
    };
    ne.meta = hn({}, e.__meta, /* @__PURE__ */ Nv() || {}), dv(ne);
  }
  return ee;
}
function Gv(e) {
  nn(e.list) && (e.list = e.list.map((n) => se(n) ? Xi(n) : n));
}
function Kv(e) {
  return se(e) ? e : Xi(Df(e));
}
function Xv(e, n) {
  return !n || Ze(e == null ? void 0 : e.interpolate) ? e : hn({}, e, {
    interpolate: Kv
  });
}
function Il(e, n, i, s, d, h) {
  const { messages: m, onWarn: b, messageResolver: v, localeFallbacker: E } = e, C = E(e, s, i);
  let N = Ve(), w, F = null;
  const B = "translate";
  for (let R = 0; R < C.length && (w = C[R], N = pn(m, w) || Ve(), (F = v(N, n)) === null && (F = pn(N, n)), !ya(F)); R++)
    if (!Fv(w, C)) {
      const V = th(
        e,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        n,
        w,
        h,
        B
      );
      V !== n && (F = V);
    }
  return [F, w, N];
}
function sh(e, n, i, s, d, h) {
  const { messageCompiler: m, warnHtmlMessage: b } = e;
  if (Tr(s)) {
    const E = s;
    return E.locale = E.locale || i, E.key = E.key || n, E;
  }
  if (m == null) {
    const E = (() => s);
    return E.locale = i, E.key = n, E;
  }
  const v = m(s, Zv(e, i, d, s, b, h));
  return v.locale = i, v.key = n, v.source = s, v;
}
function Qv(e, n, i, s) {
  return i ? n(i) : s;
}
function Jv(e) {
  const n = Object.getPrototypeOf(e);
  return n === Object.prototype || n === null;
}
function Fl(...e) {
  const [n, i, s] = e;
  if (!se(n) && !fn(n) && !Tr(n) && !bo(n))
    throw Rr(Mr.INVALID_ARGUMENT);
  const d = fn(n) ? String(n) : (Tr(n), n);
  if (i === void 0 && s === void 0)
    return [d, Yv];
  const h = Ve();
  return fn(i) ? h.plural = i : se(i) ? h.default = i : rn(i) && !(ou(i) && Jv(i)) ? h.named = i : nn(i) && (h.list = i), fn(s) ? h.plural = s : se(s) ? h.default = s : rn(s) && hn(h, s), [d, h];
}
function Zv(e, n, i, s, d, h) {
  return {
    locale: n,
    key: i,
    warnHtmlMessage: d,
    onError: (m) => {
      throw h && h(m), m;
    },
    onCacheKey: (m) => Gy(n, i, m)
  };
}
function tw(e, n, i, s, d) {
  const { messages: h, messageResolver: m, localeFallbacker: b } = e, v = b(e, s, i);
  for (let E = 0; E < v.length; E++) {
    const C = pn(h, v[E]);
    if (C == null)
      continue;
    let N = C === d ? null : m(C, n);
    if (N === null && (N = pn(C, n)), ya(N))
      return N;
  }
  return null;
}
function ew(e, n, i, s, d) {
  const { modifiers: h, pluralRules: m, messageResolver: b, fallbackLocale: v, fallbackContext: E } = e, C = en(s.fallbackWarn) ? s.fallbackWarn : e.fallbackWarn, N = en(s.missingWarn) ? s.missingWarn : e.missingWarn, F = {
    locale: n,
    modifiers: h,
    pluralRules: m,
    messages: (R, V) => {
      let O = b(i, R);
      if (O == null && V && E && tw(e, R, n, v, i) != null && (O = Il(e, R, n, v, C, N)[0]), O == null && (E || V)) {
        const [D, , Q] = Il(
          E || e,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          R,
          n,
          v,
          C,
          N
        );
        O = D ?? b(Q, R);
      }
      if (se(O) || bo(O)) {
        let D = !1;
        const X = sh(e, R, n, O, R, () => {
          D = !0;
        });
        return D ? vp : X;
      } else return Tr(O) ? O : vp;
    }
  }, B = Xv(e.processor, d);
  return B && (F.processor = B), s.list && (F.list = s.list), s.named && (F.named = s.named, d && (F.escapeNamed = !0)), fn(s.plural) && (F.pluralIndex = s.plural), F;
}
Z_();
/*!
  * vue-i18n v11.4.27
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const nw = "11.4.27";
function rw() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Ki().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const Xn = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: fv,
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
  return Qi(e, null, void 0);
}
const ql = /* @__PURE__ */ Hr("__translateVNode"), zl = /* @__PURE__ */ Hr("__datetimeParts"), jl = /* @__PURE__ */ Hr("__numberParts"), ow = Hr("__setPluralRules"), aw = /* @__PURE__ */ Hr("__injectWithOption"), Fo = /* @__PURE__ */ Hr("__dispose");
let lh = null;
{
  const e = Ki().__VUE_INSTANCE_SETTERS__;
  nn(e) && e.push((n) => {
    lh = n;
  });
}
function uo(e) {
  return !!Cf(e);
}
function _a(e) {
  if (!Pe(e) || bo(e))
    return e;
  for (const n in e)
    if (pr(e, n))
      if (!n.includes("."))
        Pe(e[n]) && _a(e[n]);
      else {
        const i = n.split("."), s = i.length - 1;
        let d = e, h = !1;
        for (let b = 0; b < s; b++) {
          if (i[b] === "__proto__")
            throw new Error(`unsafe key: ${i[b]}`);
          if (i[b] in d || (d[i[b]] = Ve()), !Pe(d[i[b]])) {
            h = !0;
            break;
          }
          if (bo(d[i[b]]) && Yf.includes(i[b + 1])) {
            h = !0;
            break;
          }
          d = d[i[b]];
        }
        h || (d[i[s]] = e[n], delete e[n]);
        const m = d[i[s]];
        Pe(m) && _a(m);
      }
  return e;
}
function uh(e, n) {
  const { messages: i, __i18n: s, messageResolver: d, flatJson: h } = n, m = rn(i) ? i : nn(s) ? Ve() : { [e]: Ve() };
  if (nn(s) && s.forEach((b) => {
    if ("locale" in b && "resource" in b) {
      const { locale: v, resource: E } = b;
      if (v) {
        if (uo(v))
          return;
        m[v] = pn(m, v) || Ve(), Ai(E, m[v]);
      } else
        Ai(E, m);
    } else
      se(b) && Ai(JSON.parse(b), m);
  }), d == null && h)
    for (const b in m)
      pr(m, b) && _a(m[b]);
  return m;
}
function ch(e) {
  return e.type;
}
function iw(e, n, i) {
  let s = Pe(n.messages) ? n.messages : Ve();
  "__i18nGlobal" in i && (s = uh(e.locale.value, {
    messages: s,
    __i18n: i.__i18nGlobal
  }));
  const d = Object.keys(s);
  d.length && d.forEach((h) => {
    e.mergeLocaleMessage(h, s[h]);
  });
  {
    if (Pe(n.datetimeFormats)) {
      const h = Object.keys(n.datetimeFormats);
      h.length && h.forEach((m) => {
        e.mergeDateTimeFormat(m, n.datetimeFormats[m]);
      });
    }
    if (Pe(n.numberFormats)) {
      const h = Object.keys(n.numberFormats);
      h.length && h.forEach((m) => {
        e.mergeNumberFormat(m, n.numberFormats[m]);
      });
    }
  }
}
function xp(e) {
  return Ye(x0, null, e, 0);
}
function cu() {
  return lh ?? b0();
}
function dh(e) {
  return e.scope;
}
function sw(e, n) {
  const i = dh(e);
  i.active ? i.run(() => jp(n)) : n();
}
const kp = "__INTLIFY_META__", Ep = () => [], lw = () => !1;
let Sp = 0;
function Cp(e) {
  return ((n, i, s, d) => e(i, s, cu() || void 0, d));
}
const uw = /* @__NO_SIDE_EFFECTS__ */ () => {
  const e = cu();
  let n = null;
  return e && (n = ch(e)[kp]) ? { [kp]: n } : null;
};
function Ul(e = {}) {
  const { __root: n, __injectWithOption: i } = e, s = n === void 0, d = e.flatJson, h = Fi ? ye : _0;
  let m = en(e.inheritLocale) ? e.inheritLocale : !0;
  const b = h(
    // prettier-ignore
    n && m ? n.locale.value : se(e.locale) ? e.locale : zi
  ), v = h(
    // prettier-ignore
    n && m ? n.fallbackLocale.value : se(e.fallbackLocale) || nn(e.fallbackLocale) || rn(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : b.value
  ), E = h(uh(b.value, e)), C = h(rn(e.datetimeFormats) ? e.datetimeFormats : { [b.value]: {} }), N = h(rn(e.numberFormats) ? e.numberFormats : { [b.value]: {} });
  let w = n ? n.missingWarn : en(e.missingWarn) || qi(e.missingWarn) ? e.missingWarn : !0, F = n ? n.fallbackWarn : en(e.fallbackWarn) || qi(e.fallbackWarn) ? e.fallbackWarn : !0, B = n ? n.fallbackRoot : en(e.fallbackRoot) ? e.fallbackRoot : !0, R = !!e.fallbackFormat, V = Ze(e.missing) ? e.missing : null, O = Ze(e.missing) ? Cp(e.missing) : null, D = Ze(e.postTranslation) ? e.postTranslation : null, Q = n ? n.warnHtmlMessage : en(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, X = !!e.escapeParameter;
  const ct = n ? n.modifiers : rn(e.modifiers) ? e.modifiers : {};
  let gt = e.pluralRules || n && n.pluralRules, J;
  J = (() => {
    s && fp(null);
    const bt = {
      version: nw,
      locale: b.value,
      fallbackLocale: v.value,
      messages: E.value,
      modifiers: ct,
      pluralRules: gt,
      missing: O === null ? void 0 : O,
      missingWarn: w,
      fallbackWarn: F,
      fallbackFormat: R,
      unresolving: !0,
      postTranslation: D === null ? void 0 : D,
      warnHtmlMessage: Q,
      escapeParameter: X,
      messageResolver: e.messageResolver,
      messageCompiler: e.messageCompiler,
      __meta: { framework: "vue" }
    };
    bt.datetimeFormats = C.value, bt.numberFormats = N.value;
    const St = $v(bt);
    return s && fp(St), St;
  })(), Ci(J, b.value, v.value);
  function vt() {
    return [
      b.value,
      v.value,
      E.value,
      C.value,
      N.value
    ];
  }
  const At = jt({
    get: () => b.value,
    set: (bt) => {
      J.locale = bt, b.value = bt;
    }
  });
  function Ut(bt) {
    s || (J.fallbackContext = Pv());
    try {
      return bt();
    } finally {
      s || (J.fallbackContext = void 0);
    }
  }
  function ee(bt) {
    Ut(() => Ci(J, b.value, bt));
  }
  const ne = jt({
    get: () => v.value,
    set: (bt) => {
      v.value = bt, J.fallbackLocale = v.value, ee(v.value);
    }
  }), dt = jt(() => E.value), ge = /* @__PURE__ */ jt(() => C.value), yt = /* @__PURE__ */ jt(() => N.value);
  function Mt() {
    return Ze(D) ? D : null;
  }
  function re(bt) {
    D = bt, J.postTranslation = bt;
  }
  function xe() {
    return V;
  }
  function Et(bt) {
    O = Ze(bt) ? Cp(bt) : null, V = Ze(bt) ? bt : null, J.missing = O;
  }
  const ce = (bt, St, De, ke, Ne, Ie) => {
    vt();
    let on;
    try {
      __INTLIFY_PROD_DEVTOOLS__, on = Ut(() => bt(J));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (De !== "translate exists" && // for not `te` (e.g `t`)
    fn(on) && on === Zi || De === "translate exists" && !on) {
      const [Qn, Vn, Jn] = St();
      return n && B ? ke(n) : Ne(Qn);
    } else {
      if (Ie(on))
        return on;
      throw ar(Xn.UNEXPECTED_RETURN_TYPE);
    }
  };
  function qt(...bt) {
    return ce((St) => Reflect.apply(wp, null, [St, ...bt]), () => Fl(...bt), "translate", (St) => Reflect.apply(St.t, St, [...bt]), (St) => St, (St) => se(St));
  }
  function fe(...bt) {
    const [St, De, ke] = bt;
    if (ke && !Pe(ke))
      throw ar(Xn.INVALID_ARGUMENT);
    return qt(St, De, hn({ resolvedMessage: !0 }, ke || {}));
  }
  function Re(...bt) {
    return ce((St) => Reflect.apply(gp, null, [St, ...bt]), () => Pl(...bt), "datetime format", (St) => Reflect.apply(St.d, St, [...bt]), () => ji, (St) => se(St) || nn(St));
  }
  function $e(...bt) {
    return ce((St) => Reflect.apply(yp, null, [St, ...bt]), () => $l(...bt), "number format", (St) => Reflect.apply(St.n, St, [...bt]), () => ji, (St) => se(St) || nn(St));
  }
  function Le(bt) {
    return bt.map((St) => se(St) || fn(St) || en(St) ? xp(String(St)) : St);
  }
  const be = {
    normalize: Le,
    interpolate: (bt) => bt,
    type: "vnode"
  };
  function _t(...bt) {
    return ce((St) => {
      let De;
      const ke = St;
      try {
        ke.processor = be, De = Reflect.apply(wp, null, [ke, ...bt]);
      } finally {
        ke.processor = null;
      }
      return De;
    }, () => Fl(...bt), "translate", (St) => St[ql](...bt), (St) => [xp(St)], (St) => nn(St));
  }
  function z(...bt) {
    return ce((St) => Reflect.apply(yp, null, [St, ...bt]), () => $l(...bt), "number format", (St) => St[jl](...bt), Ep, (St) => se(St) || nn(St));
  }
  function ot(...bt) {
    return ce((St) => Reflect.apply(gp, null, [St, ...bt]), () => Pl(...bt), "datetime format", (St) => St[zl](...bt), Ep, (St) => se(St) || nn(St));
  }
  function at(bt) {
    gt = bt, J.pluralRules = gt;
  }
  function Ft(bt, St) {
    const De = $t(bt), ke = J.messageResolver(De, St);
    return ke === null ? pn(De, St) : ke;
  }
  function te(bt, St) {
    return ce(() => {
      if (!bt)
        return !1;
      const De = se(St) ? St : b.value, ke = se(St) ? [De] : J.localeFallbacker(J, v.value, De);
      for (let Ne = 0; Ne < ke.length; Ne++)
        if (ya(Ft(ke[Ne], bt)))
          return !0;
      return !1;
    }, () => [bt], "translate exists", (De) => Reflect.apply(De.te, De, [bt, St]), lw, (De) => en(De));
  }
  function Qt(bt) {
    let St = null;
    const De = J.localeFallbacker(J, v.value, b.value);
    for (let ke = 0; ke < De.length; ke++) {
      const Ne = Ft(De[ke], bt);
      if (Ne != null) {
        St = Ne;
        break;
      }
    }
    return St;
  }
  function Bt(bt) {
    const St = Qt(bt);
    return St ?? (n && B ? n.tm(bt) || {} : {});
  }
  function $t(bt) {
    return pn(E.value, bt) || {};
  }
  function wt(bt, St) {
    uo(bt) || (d && _a(St), E.value[bt] = St, J.messages = E.value);
  }
  function W(bt, St) {
    uo(bt) || (E.value[bt] = pn(E.value, bt) || {}, d && _a(St), Ai(St, E.value[bt]), J.messages = E.value);
  }
  function U(bt) {
    return pn(C.value, bt) || {};
  }
  function pt(bt, St) {
    uo(bt) || (C.value[bt] = St, J.datetimeFormats = C.value, bp(J, bt, St));
  }
  function It(bt, St) {
    uo(bt) || (C.value[bt] = hn(pn(C.value, bt) || {}, St), J.datetimeFormats = C.value, bp(J, bt, St));
  }
  function ie(bt) {
    return pn(N.value, bt) || {};
  }
  function ue(bt, St) {
    uo(bt) || (N.value[bt] = St, J.numberFormats = N.value, _p(J, bt, St));
  }
  function Ce(bt, St) {
    uo(bt) || (N.value[bt] = hn(pn(N.value, bt) || {}, St), J.numberFormats = N.value, _p(J, bt, St));
  }
  Sp++, Kn(v, () => ee(v.value), { deep: !0, flush: "sync" }), n && Fi && (Kn(n.locale, (bt) => {
    m && (b.value = bt, J.locale = bt, Ci(J, b.value, v.value));
  }), Kn(n.fallbackLocale, (bt) => {
    m && (v.value = bt, J.fallbackLocale = v.value, Ci(J, b.value, v.value));
  }));
  const he = {
    id: Sp,
    locale: At,
    fallbackLocale: ne,
    get inheritLocale() {
      return m;
    },
    set inheritLocale(bt) {
      m = bt, bt && n && (At.value = n.locale.value, ne.value = n.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(E.value).sort();
    },
    messages: dt,
    get modifiers() {
      return ct;
    },
    get pluralRules() {
      return gt || {};
    },
    get isGlobal() {
      return s;
    },
    get missingWarn() {
      return w;
    },
    set missingWarn(bt) {
      w = bt, J.missingWarn = w;
    },
    get fallbackWarn() {
      return F;
    },
    set fallbackWarn(bt) {
      F = bt, J.fallbackWarn = F;
    },
    get fallbackRoot() {
      return B;
    },
    set fallbackRoot(bt) {
      B = bt;
    },
    get fallbackFormat() {
      return R;
    },
    set fallbackFormat(bt) {
      R = bt, J.fallbackFormat = R;
    },
    get warnHtmlMessage() {
      return Q;
    },
    set warnHtmlMessage(bt) {
      Q = bt, J.warnHtmlMessage = bt;
    },
    get escapeParameter() {
      return X;
    },
    set escapeParameter(bt) {
      X = bt, J.escapeParameter = bt;
    },
    t: qt,
    getLocaleMessage: $t,
    setLocaleMessage: wt,
    mergeLocaleMessage: W,
    getPostTranslationHandler: Mt,
    setPostTranslationHandler: re,
    getMissingHandler: xe,
    setMissingHandler: Et,
    [ow]: at
  };
  return he.datetimeFormats = ge, he.numberFormats = yt, he.rt = fe, he.te = te, he.tm = Bt, he.d = Re, he.n = $e, he.getDateTimeFormat = U, he.setDateTimeFormat = pt, he.mergeDateTimeFormat = It, he.getNumberFormat = ie, he.setNumberFormat = ue, he.mergeNumberFormat = Ce, he[aw] = i, he[ql] = _t, he[zl] = ot, he[jl] = z, he;
}
const du = {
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
function cw({ slots: e }, n) {
  return n.length === 1 && n[0] === "default" ? (e.default ? e.default() : []).reduce((s, d) => [
    ...s,
    // prettier-ignore
    ...d.type === me ? d.children : [d]
  ], []) : n.reduce((i, s) => {
    const d = e[s];
    return d && (i[s] = d()), i;
  }, Ve());
}
function ph() {
  return me;
}
const dw = /* @__PURE__ */ fa({
  /* eslint-disable */
  name: "i18n-t",
  props: hn({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (e) => fn(e) || !isNaN(e)
    }
  }, du),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const { slots: i, attrs: s } = n, d = e.i18n || vn({
      useScope: e.scope,
      __useComponent: !0
    });
    return () => {
      const h = () => {
        const v = Object.keys(i).filter((N) => N[0] !== "_"), E = Ve();
        e.locale && (E.locale = e.locale), e.plural !== void 0 && (E.plural = se(e.plural) ? +e.plural : e.plural);
        const C = cw(n, v);
        return d[ql](e.keypath, C, E);
      }, m = hn(Ve(), s), b = se(e.tag) || Pe(e.tag) ? e.tag : ph();
      return Pe(b) ? Ni(b, m, { default: h }) : Ni(b, m, h());
    };
  }
}), Op = dw;
function pw(e) {
  return nn(e) && !se(e[0]);
}
function fh(e, n, i, s) {
  const { slots: d, attrs: h } = n;
  return () => {
    const m = () => {
      const E = { part: !0 };
      let C = Ve();
      e.locale && (E.locale = e.locale), se(e.format) ? E.key = e.format : Pe(e.format) && (se(e.format.key) && (E.key = e.format.key), C = Object.keys(e.format).reduce((F, B) => i.includes(B) ? hn(Ve(), F, { [B]: e.format[B] }) : F, Ve()));
      const N = s(e.value, E, C);
      let w = [E.key];
      return nn(N) ? w = N.map((F, B) => {
        const R = d[F.type], V = R ? R({ [F.type]: F.value, index: B, parts: N }) : [F.value];
        return pw(V) && (V[0].key = `${F.type}-${B}`), V;
      }) : se(N) && (w = [N]), w;
    }, b = hn(Ve(), h), v = se(e.tag) || Pe(e.tag) ? e.tag : ph();
    return Pe(v) ? Ni(v, b, { default: m }) : Ni(v, b, m());
  };
}
const fw = /* @__PURE__ */ fa({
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
  }, du),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const i = e.i18n || vn({
      useScope: e.scope,
      __useComponent: !0
    });
    return fh(e, n, ih, (...s) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      i[jl](...s)
    ));
  }
}), Dp = fw;
function hw(e, n) {
  const i = e;
  if (e.mode === "composition")
    return i.__getInstance(n) || e.global;
  {
    const s = i.__getInstance(n);
    return s != null ? s.__composer : e.global.__composer;
  }
}
function mw(e) {
  const n = (m) => {
    const { instance: b, value: v } = m;
    if (!b || !b.$)
      throw ar(Xn.UNEXPECTED_ERROR);
    const E = hw(e, b.$), C = Mp(v);
    return [
      Reflect.apply(E.t, E, [...Rp(C)]),
      E
    ];
  };
  return {
    created: (m, b) => {
      const [v, E] = n(b);
      if (Fi) {
        const C = dh(b.instance.$);
        C.active && (m.__i18nWatcher = C.run(() => Kn(E.locale, () => {
          b.instance && b.instance.$forceUpdate();
        })));
      }
      m.__composer = E, m.textContent = v;
    },
    unmounted: (m) => {
      Fi && m.__i18nWatcher && (m.__i18nWatcher(), m.__i18nWatcher = void 0, delete m.__i18nWatcher), m.__composer && (m.__composer = void 0, delete m.__composer);
    },
    beforeUpdate: (m, { value: b }) => {
      if (m.__composer) {
        const v = m.__composer, E = Mp(b);
        m.textContent = Reflect.apply(v.t, v, [
          ...Rp(E)
        ]);
      }
    },
    getSSRProps: (m) => {
      const [b] = n(m);
      return { textContent: b };
    }
  };
}
function Mp(e) {
  if (se(e))
    return { path: e };
  if (rn(e)) {
    if (!("path" in e))
      throw ar(Xn.REQUIRED_VALUE, "path");
    return e;
  } else
    throw ar(Xn.INVALID_VALUE);
}
function Rp(e) {
  const { path: n, locale: i, args: s, choice: d, plural: h } = e, m = {}, b = s || {};
  return se(i) && (m.locale = i), fn(d) && (m.plural = d), fn(h) && (m.plural = h), [n, b, m];
}
function gw(e, n, ...i) {
  const s = rn(i[0]) ? i[0] : {};
  (en(s.globalInstall) ? s.globalInstall : !0) && ([Op.name, "I18nT"].forEach((h) => e.component(h, Op)), [Dp.name, "I18nN"].forEach((h) => e.component(h, Dp)), [Ap.name, "I18nD"].forEach((h) => e.component(h, Ap))), e.directive("t", mw(n));
}
const bw = /* @__PURE__ */ Hr("global-vue-i18n");
function yw(e = {}) {
  const n = en(e.globalInjection) ? e.globalInjection : !0, i = /* @__PURE__ */ new Map(), [s, d] = _w(e), h = /* @__PURE__ */ Hr("");
  function m(C) {
    return i.get(C) || null;
  }
  function b(C, N) {
    i.set(C, N);
  }
  function v(C) {
    i.delete(C);
  }
  const E = {
    // mode
    get mode() {
      return "composition";
    },
    // install plugin
    install(C, ...N) {
      if (C.__VUE_I18N_SYMBOL__ = h, C.provide(C.__VUE_I18N_SYMBOL__, E), rn(N[0])) {
        const B = N[0];
        E.__composerExtend = B.__composerExtend, E.__vueI18nExtend = B.__vueI18nExtend;
      }
      let w = null;
      n && (w = Cw(C, E.global)), gw(C, E, ...N);
      const F = C.unmount;
      C.unmount = () => {
        w && w(), E.dispose(), F();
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
    __setInstance: b,
    // @internal
    __deleteInstance: v
  };
  return E;
}
function vn(e = {}) {
  const n = cu();
  if (n == null)
    throw ar(Xn.MUST_BE_CALL_SETUP_TOP);
  if (!n.isCE && n.appContext.app != null && !n.appContext.app.__VUE_I18N_SYMBOL__)
    throw ar(Xn.NOT_INSTALLED);
  const i = vw(n), s = xw(i), d = ch(n), h = ww(e, d);
  if (h === "global")
    return iw(s, e, d), s;
  if (h === "parent") {
    let v = Tp(i, n, e.__useComponent);
    return v == null && (v = s), v;
  }
  if (h === "isolated") {
    if (i.mode !== "composition")
      throw ar(Xn.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const v = i, E = hn({}, e), C = Tp(i, n);
    E.__root = C || s;
    const N = Ul(E);
    return v.__composerExtend && (N[Fo] = v.__composerExtend(N)), g0() && jp(() => {
      const F = N[Fo];
      F && (F(), delete N[Fo]);
    }), N;
  }
  const m = i;
  let b = m.__getInstance(n);
  if (b == null) {
    const v = hn({}, e);
    "__i18n" in d && (v.__i18n = d.__i18n), s && (v.__root = s), b = Ul(v), m.__composerExtend && (b[Fo] = m.__composerExtend(b)), m.__setInstance(n, b), Ew(m, n, b);
  }
  return b;
}
function _w(e, n) {
  const i = v0(), s = i.run(() => Ul(e));
  if (s == null)
    throw ar(Xn.UNEXPECTED_ERROR);
  return [i, s];
}
function vw(e) {
  const n = y0(e.isCE ? bw : e.appContext.app.__VUE_I18N_SYMBOL__);
  if (!n)
    throw ar(e.isCE ? Xn.NOT_INSTALLED_WITH_PROVIDE : Xn.UNEXPECTED_ERROR);
  return n;
}
function ww(e, n) {
  return ou(e) ? "__i18n" in n ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function xw(e) {
  return e.mode === "composition" ? e.global : e.global.__composer;
}
function Tp(e, n, i = !1) {
  let s = null;
  const d = n.root;
  let h = kw(n, i);
  for (; h != null; ) {
    const m = e;
    if (e.mode === "composition" && (s = m.__getInstance(h)), s != null || d === h)
      break;
    h = h.parent;
  }
  return s;
}
function kw(e, n = !1) {
  return e == null ? null : n && e.vnode.ctx || e.parent;
}
function Ew(e, n, i) {
  _o(() => {
  }, n), sw(n, () => {
    const s = i;
    e.__deleteInstance(n);
    const d = s[Fo];
    d && (d(), delete s[Fo]);
  });
}
const Sw = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], Lp = ["t", "rt", "d", "n", "tm", "te"];
function Cw(e, n) {
  const i = /* @__PURE__ */ Object.create(null);
  return Sw.forEach((d) => {
    const h = Object.getOwnPropertyDescriptor(n, d);
    if (!h)
      throw ar(Xn.UNEXPECTED_ERROR);
    const m = w0(h.value) ? {
      get() {
        return h.value.value;
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      set(b) {
        h.value.value = b;
      }
    } : {
      get() {
        return h.get && h.get();
      }
    };
    Object.defineProperty(i, d, m);
  }), e.config.globalProperties.$i18n = i, Lp.forEach((d) => {
    const h = Object.getOwnPropertyDescriptor(n, d);
    if (!h || !h.value)
      throw ar(Xn.UNEXPECTED_ERROR);
    Object.defineProperty(e.config.globalProperties, `$${d}`, h);
  }), () => {
    delete e.config.globalProperties.$i18n, Lp.forEach((d) => {
      delete e.config.globalProperties[`$${d}`];
    });
  };
}
const Ow = /* @__PURE__ */ fa({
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
  }, du),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, n) {
    const i = e.i18n || vn({
      useScope: e.scope,
      __useComponent: !0
    });
    return fh(e, n, ah, (...s) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      i[zl](...s)
    ));
  }
}), Ap = Ow;
rw();
Rv(lv);
Tv(Ov);
Lv(mv);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const e = Ki();
  e.__INTLIFY__ = !0, uv(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const Dw = { class: "card" }, Mw = { class: "card-title text-capitalize me-auto" }, Rw = {
  key: 0,
  class: ""
}, Tw = {
  key: 1,
  class: "pl3 text-capitalize"
}, Lw = {
  style: { "table-layout": "fixed" },
  class: "table table-sm table-hover table-borderless",
  id: "opplan-attributes-drvtable"
}, Aw = { key: 0 }, Nw = { style: { width: "120px" } }, Pw = {
  id: "thead1",
  class: "text-capitalize"
}, $w = {
  key: 0,
  class: "text-capitalize"
}, Iw = ["href"], Fw = {
  key: 1,
  class: "text-capitalize"
}, qw = { key: 1 }, zw = { class: "text-capitalize" }, jw = { id: "referencerow" }, Uw = { key: 2 }, Bw = { class: "text-capitalize" }, Hw = { id: "ownerrow" }, Vw = ["href"], Ww = { key: 3 }, Yw = { class: "text-capitalize" }, Gw = { id: "itemrow" }, Kw = ["href"], Xw = { key: 4 }, Qw = { style: { "max-width": "100%", "white-space": "nowrap", overflow: "hidden" } }, Jw = { key: 5 }, Zw = { class: "text-capitalize" }, t1 = { id: "supplierrow" }, e1 = ["href"], n1 = { key: 6 }, r1 = { style: { "max-width": "calc(100% - 120px)", "white-space": "nowrap", overflow: "hidden" } }, o1 = { style: { "max-width": "100%", "white-space": "nowrap", overflow: "hidden" } }, a1 = { key: 7 }, i1 = { class: "text-capitalize" }, s1 = { id: "locationrow" }, l1 = ["href"], u1 = { key: 8 }, c1 = { class: "text-capitalize" }, d1 = { key: 9 }, p1 = { class: "text-capitalize" }, f1 = { id: "originrow" }, h1 = ["href"], m1 = { key: 10 }, g1 = {
  key: 0,
  class: "text-capitalize"
}, b1 = {
  key: 1,
  class: "text-capitalize"
}, y1 = { id: "destinationrow" }, _1 = ["href"], v1 = { key: 11 }, w1 = {
  key: 0,
  class: "text-capitalize"
}, x1 = {
  key: 1,
  class: "text-capitalize"
}, k1 = {
  key: 2,
  class: "text-capitalize"
}, E1 = {
  key: 3,
  class: "text-capitalize"
}, S1 = {
  key: 4,
  class: "text-capitalize"
}, C1 = { key: 5 }, O1 = { key: 6 }, D1 = ["value"], M1 = ["readonly"], R1 = ["readonly"], T1 = { key: 12 }, L1 = { class: "text-capitalize" }, A1 = { key: 13 }, N1 = {
  key: 0,
  class: "text-capitalize"
}, P1 = {
  key: 1,
  class: "text-capitalize"
}, $1 = {
  key: 2,
  class: "text-capitalize"
}, I1 = {
  key: 3,
  class: "text-capitalize"
}, F1 = {
  key: 4,
  class: "text-capitalize"
}, q1 = { key: 5 }, z1 = { key: 6 }, j1 = ["value"], U1 = ["readonly"], B1 = ["readonly"], H1 = { class: "text-capitalize" }, V1 = { key: 0 }, W1 = { key: 1 }, Y1 = { key: 0 }, G1 = ["readonly"], K1 = ["readonly"], X1 = { class: "text-capitalize" }, Q1 = { key: 0 }, J1 = { key: 1 }, Z1 = { key: 2 }, t3 = { key: 3 }, e3 = {
  key: 14,
  id: "statusrow"
}, n3 = { class: "text-capitalize" }, r3 = {
  key: 0,
  class: "btn-group",
  role: "group"
}, o3 = ["disabled", "onClick"], a3 = ["disabled"], i3 = {
  key: 1,
  class: "btn-group",
  role: "group"
}, s3 = ["disabled"], l3 = ["disabled"], u3 = ["disabled"], c3 = ["disabled"], d3 = ["disabled"], p3 = ["disabled"], f3 = { key: 15 }, h3 = { class: "text-capitalize" }, m3 = {
  __name: "OperationplanFormCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  emits: ["opplan-form-changed", "widget-toggle"],
  setup(e, { emit: n }) {
    const { t: i } = vn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), s = Nn(), d = Li(s), h = jt(() => s.exporting), m = e, b = n, v = jt(() => {
      var ne;
      return ((ne = m.widget[1]) == null ? void 0 : ne.collapsed) ?? !1;
    }), E = () => {
      var ne;
      (ne = m.widget) != null && ne[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: m.widget[0], state: !v.value }
        })
      );
    }, C = (ne) => Object.prototype.hasOwnProperty.call(s.operationplan, ne), N = jt(() => {
      if (window.debug && console.log("filteredColmodel:", s.operationplan.colmodel), !s.operationplan || !s.operationplan.colmodel)
        return [];
      const ne = [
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
        ([dt]) => !ne.includes(dt) && Object.prototype.hasOwnProperty.call(s.operationplan, dt) && s.operationplan[dt] != null
      ).sort().reverse();
    }), w = window.editable || !1, F = window.actions || {};
    function B() {
      const ne = document.getElementById("app");
      ne && ne.dispatchEvent(new CustomEvent("triggerERPExport"));
    }
    const R = {
      MO: i("manufacturing order"),
      WO: i("work order"),
      PO: i("purchase order"),
      DO: i("distribution order"),
      STCK: i("stock"),
      DLVR: i("delivery")
    }, V = jt(
      () => s.selectedOperationplans.length !== 1
    ), O = {
      proposed: "fa fa-unlock",
      approved: "fa fa-unlock-alt",
      confirmed: "fa fa-lock",
      completed: "fa fa-check",
      closed: "fa fa-times"
    }, D = ["proposed", "approved", "confirmed", "completed", "closed"], Q = jt(() => s.selectedStatusCounts), X = jt(() => s.selectedOperationplans.length), ct = jt(() => !!s.selectedStatusCounts.proposed), gt = Wy(async (ne, dt) => {
      if (dt !== "") {
        try {
          await d.setEditFormValues(ne, dt);
        } catch (ge) {
          console.error("Edit form save failed:", ge);
        }
        b("opplan-form-changed");
      }
    }, 300);
    function J(ne, dt) {
      gt(ne, dt);
    }
    async function Rt(ne) {
      try {
        await d.setStatus(ne) && b("opplan-form-changed");
      } catch (dt) {
        console.error("Batch status change failed:", dt);
      }
    }
    async function vt(ne, dt) {
      try {
        await d.shiftGroupDates(ne, dt) && b("opplan-form-changed");
      } catch (ge) {
        console.error("Batch date shift failed:", ge);
      }
    }
    const At = window.formatDuration, Ut = jt(() => window.url_prefix || "");
    function ee(ne, dt = null) {
      if (dt == null || dt === "")
        return `${Ut.value}${ne}`;
      const ge = encodeURIComponent(dt), yt = ne.endsWith("/") && !ne.includes("?") ? "/" : "";
      return `${Ut.value}${ne}${ge}${yt}`;
    }
    return (ne, dt) => {
      var yt, Mt, re, xe, Et, ce, qt, fe, Re, $e, Le, le, be, _t, z, ot, at, Ft, te, Qt, Bt, $t;
      const ge = va("tooltip");
      return T(), A("div", Dw, [
        y("div", {
          class: "card-header d-flex align-items-center",
          onClick: E,
          "data-bs-toggle": "collapse",
          "data-bs-target": "#widget_operationplanpanel",
          "aria-expanded": "false",
          "aria-controls": "widget_operationplanpanel"
        }, [
          y("h5", Mw, [
            V.value ? (T(), A("span", Rw, j(x(i)("selected")) + " " + j(x(s).selectedOperationplans.length), 1)) : ut("", !0),
            x(s).operationplan.type && !V.value ? (T(), A("span", Tw, j(R[x(s).operationplan.type]), 1)) : ut("", !0)
          ]),
          dt[31] || (dt[31] = y("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
        ]),
        ((yt = x(s).operationplan) == null ? void 0 : yt.quantity) !== void 0 ? (T(), A("div", {
          key: 0,
          class: Se(["card-body collapse", { show: !v.value }]),
          id: "widget_operationplanpanel",
          onShow: dt[30] || (dt[30] = (wt) => x(s).operationplan.reference || x(s).operationplan.operationplan__reference)
        }, [
          y("table", Lw, [
            y("tbody", null, [
              (Mt = x(s).operationplan.operation) != null && Mt.name || x(s).operationplan.name ? (T(), A("tr", Aw, [
                y("th", Nw, [
                  y("b", Pw, j(x(i)("name")) + " ", 1)
                ]),
                y("th", null, [
                  C("operation") ? (T(), A("b", $w, [
                    Wt(j(x(s).operationplan.operation.name) + " ", 1),
                    y("a", {
                      href: ee(
                        "/detail/input/operation/",
                        (re = x(s).operationplan.operation) == null ? void 0 : re.name
                      ),
                      "data-entity": "input/operation",
                      onClick: dt[0] || (dt[0] = Ee(() => {
                      }, ["stop"]))
                    }, [...dt[32] || (dt[32] = [
                      y("span", { class: "fa fa-caret-right" }, null, -1)
                    ])], 8, Iw)
                  ])) : ut("", !0),
                  C("operation") ? ut("", !0) : (T(), A("b", Fw, j(x(s).operationplan.name), 1))
                ])
              ])) : ut("", !0),
              !V.value && x(s).operationplan.type !== "STCK" ? (T(), A("tr", qw, [
                y("td", null, [
                  y("b", zw, j(x(i)("reference")), 1)
                ]),
                y("td", jw, j(x(s).operationplan.reference), 1)
              ])) : ut("", !0),
              x(s).operationplan.type === "MO" && x(s).operationplan.owner ? (T(), A("tr", Uw, [
                y("td", null, [
                  y("b", Bw, j(x(i)("owner")), 1)
                ]),
                y("td", Hw, [
                  Wt(j(x(s).operationplan.owner) + " ", 1),
                  y("a", {
                    href: ee(
                      "/detail/input/manufacturingorder/",
                      x(s).operationplan.reference
                    ),
                    "data-entity": "input/manufacturingorder",
                    onClick: dt[1] || (dt[1] = Ee(() => {
                    }, ["stop"]))
                  }, [...dt[33] || (dt[33] = [
                    y("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, Vw)
                ])
              ])) : ut("", !0),
              x(s).operationplan.item !== null && !V.value ? (T(), A("tr", Ww, [
                y("td", null, [
                  y("b", Yw, j(x(i)("item")), 1)
                ]),
                y("td", Gw, [
                  Wt(j(x(s).operationplan.item) + " ", 1),
                  y("a", {
                    href: ee(
                      "/detail/input/item/",
                      x(s).operationplan.item
                    ),
                    "data-entity": "input/item",
                    onClick: dt[2] || (dt[2] = Ee(() => {
                    }, ["stop"]))
                  }, [...dt[34] || (dt[34] = [
                    y("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, Kw)
                ])
              ])) : ut("", !0),
              x(s).operationplan.item__description !== null && !V.value ? (T(), A("tr", Xw, [
                dt[35] || (dt[35] = y("td", null, null, -1)),
                y("td", null, [
                  Oe((T(), A("div", Qw, [
                    Wt(j(x(s).operationplan.item__description), 1)
                  ])), [
                    [ge, x(s).operationplan.item__description]
                  ])
                ])
              ])) : ut("", !0),
              x(s).operationplan.type === "PO" ? (T(), A("tr", Jw, [
                y("td", null, [
                  y("b", Zw, j(x(i)("supplier")), 1)
                ]),
                y("td", t1, [
                  Wt(j(x(s).operationplan.supplier) + " ", 1),
                  y("a", {
                    href: ee(
                      "/detail/input/supplier/",
                      x(s).operationplan.supplier
                    ),
                    "data-entity": "input/supplier",
                    onClick: dt[3] || (dt[3] = Ee(() => {
                    }, ["stop"]))
                  }, [...dt[36] || (dt[36] = [
                    y("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, e1)
                ])
              ])) : ut("", !0),
              x(s).operationplan.supplier__description !== null && !V.value ? (T(), A("tr", n1, [
                dt[37] || (dt[37] = y("td", null, null, -1)),
                y("td", r1, [
                  Oe((T(), A("div", o1, [
                    Wt(j(x(s).operationplan.supplier__description), 1)
                  ])), [
                    [ge, x(s).operationplan.supplier__description]
                  ])
                ])
              ])) : ut("", !0),
              x(s).operationplan.location !== null && !V.value ? (T(), A("tr", a1, [
                y("td", null, [
                  y("b", i1, j(x(i)("location")), 1)
                ]),
                y("td", s1, [
                  Wt(j(x(s).operationplan.location) + " ", 1),
                  y("a", {
                    href: ee(
                      "/detail/input/location/",
                      x(s).operationplan.location
                    ),
                    "data-entity": "input/location",
                    onClick: dt[4] || (dt[4] = Ee(() => {
                    }, ["stop"]))
                  }, [...dt[38] || (dt[38] = [
                    y("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, l1)
                ])
              ])) : ut("", !0),
              x(s).operationplan.batch ? (T(), A("tr", u1, [
                y("td", null, [
                  y("b", c1, j(x(i)("batch")), 1)
                ]),
                y("td", null, j(x(s).operationplan.batch), 1)
              ])) : ut("", !0),
              x(s).operationplan.type === "DO" ? (T(), A("tr", d1, [
                y("td", null, [
                  y("b", p1, j(x(i)("origin")), 1)
                ]),
                y("td", f1, [
                  Wt(j(x(s).operationplan.origin) + " ", 1),
                  y("a", {
                    href: ee(
                      "/detail/input/location/",
                      x(s).operationplan.origin
                    ),
                    "data-entity": "input/location",
                    onClick: dt[5] || (dt[5] = Ee(() => {
                    }, ["stop"]))
                  }, [...dt[39] || (dt[39] = [
                    y("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, h1)
                ])
              ])) : ut("", !0),
              x(s).operationplan.type === "DO" ? (T(), A("tr", m1, [
                y("td", null, [
                  x(s).operationplan.type !== "STCK" ? (T(), A("b", g1, j(x(i)("destination")), 1)) : ut("", !0),
                  x(s).operationplan.type === "STCK" ? (T(), A("b", b1, j(x(i)("location")), 1)) : ut("", !0)
                ]),
                y("td", y1, [
                  Wt(j(x(s).operationplan.destination) + " ", 1),
                  y("a", {
                    href: ee(
                      "/detail/input/location/",
                      x(s).operationplan.destination
                    ),
                    "data-entity": "input/location",
                    onClick: dt[6] || (dt[6] = Ee(() => {
                    }, ["stop"]))
                  }, [...dt[40] || (dt[40] = [
                    y("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, _1)
                ])
              ])) : ut("", !0),
              x(s).operationplan.type !== "STCK" ? (T(), A("tr", v1, [
                y("td", null, [
                  (x(s).operationplan.type === "MO" || x(s).operationplan.type === "WO") && !x(s).operationplan.colmodel ? (T(), A("b", w1, j(x(i)("start date")), 1)) : ut("", !0),
                  x(s).operationplan.type === "PO" && !x(s).operationplan.colmodel ? (T(), A("b", x1, j(x(i)("ordering date")), 1)) : ut("", !0),
                  x(s).operationplan.type === "DO" && !x(s).operationplan.colmodel ? (T(), A("b", k1, j(x(i)("shipping date")), 1)) : ut("", !0),
                  (xe = x(s).operationplan.colmodel) != null && xe.operationplan__startdate ? (T(), A("b", E1, j(x(i)(
                    x(s).operationplan.colmodel.operationplan__startdate.label
                  )), 1)) : ut("", !0),
                  (Et = x(s).operationplan.colmodel) != null && Et.startdate && !((ce = x(s).operationplan.colmodel) != null && ce.operationplan__startdate) ? (T(), A("b", S1, j(x(i)(x(s).operationplan.colmodel.startdate.label)), 1)) : ut("", !0),
                  (qt = x(s).operationplan.colmodel) != null && qt.startdate && !((fe = x(s).operationplan.colmodel) != null && fe.operationplan__startdate) && ((Re = x(s).operationplan.colmodel) != null && Re.startdate || V.value) ? (T(), A("small", C1, "  (" + j(x(i)((($e = x(s).operationplan.colmodel) == null ? void 0 : $e.startdate.type) || "min")) + ") ", 1)) : ut("", !0),
                  (Le = x(s).operationplan.colmodel) != null && Le.operationplan__startdate ? (T(), A("small", O1, "  (" + j(x(i)(
                    (le = x(s).operationplan.colmodel) == null ? void 0 : le.operationplan__startdate.type
                  )) + ") ", 1)) : ut("", !0)
                ]),
                y("td", null, [
                  V.value ? (T(), A("input", {
                    key: 0,
                    class: "form-control border-0 bg-transparent",
                    type: "datetime-local",
                    value: x(s).operationplan.startdate || x(s).operationplan.start,
                    readonly: "",
                    onInput: dt[7] || (dt[7] = (wt) => vt("startdate", wt.target.value))
                  }, null, 40, D1)) : ut("", !0),
                  !V.value && !C("operationplan__startdate") ? Oe((T(), A("input", {
                    key: 1,
                    class: "form-control",
                    type: "datetime-local",
                    "onUpdate:modelValue": dt[8] || (dt[8] = (wt) => x(s).operationplan.start = wt),
                    onInput: dt[9] || (dt[9] = (wt) => J("startdate", wt.target.value)),
                    readonly: !x(w)
                  }, null, 40, M1)), [
                    [nr, x(s).operationplan.start]
                  ]) : ut("", !0),
                  !V.value && C("operationplan__startdate") ? Oe((T(), A("input", {
                    key: 2,
                    class: "form-control",
                    type: "datetime-local",
                    "onUpdate:modelValue": dt[10] || (dt[10] = (wt) => x(s).operationplan.operationplan__startdate = wt),
                    onInput: dt[11] || (dt[11] = (wt) => J("startdate", wt.target.value)),
                    readonly: !x(w)
                  }, null, 40, R1)), [
                    [nr, x(s).operationplan.operationplan__startdate]
                  ]) : ut("", !0)
                ])
              ])) : ut("", !0),
              x(s).operationplan.setupend && !V.value ? (T(), A("tr", T1, [
                y("td", null, [
                  y("b", L1, j(x(i)("setup end date")), 1)
                ]),
                y("td", null, j(x(zr)(
                  x(s).operationplan.setupend || x(s).operationplan.operationplan__setupend
                )), 1)
              ])) : ut("", !0),
              x(s).operationplan.type !== "STCK" ? (T(), A("tr", A1, [
                y("td", null, [
                  x(s).operationplan.type === "MO" && !x(s).operationplan.colmodel ? (T(), A("b", N1, j(x(i)("end date")), 1)) : ut("", !0),
                  x(s).operationplan.type === "PO" && !x(s).operationplan.colmodel ? (T(), A("b", P1, j(x(i)("receipt date")), 1)) : ut("", !0),
                  x(s).operationplan.type === "DO" && !x(s).operationplan.colmodel ? (T(), A("b", $1, j(x(i)("receipt date")), 1)) : ut("", !0),
                  (be = x(s).operationplan.colmodel) != null && be.enddate && !((_t = x(s).operationplan.colmodel) != null && _t.operationplan__enddate) ? (T(), A("b", I1, j(x(i)(x(s).operationplan.colmodel.enddate.label)), 1)) : ut("", !0),
                  (z = x(s).operationplan.colmodel) != null && z.operationplan__enddate ? (T(), A("b", F1, j(x(i)(x(s).operationplan.colmodel.operationplan__enddate.label)), 1)) : ut("", !0),
                  dt[41] || (dt[41] = Wt("  ", -1)),
                  (ot = x(s).operationplan.colmodel) != null && ot.enddate && !((at = x(s).operationplan.colmodel) != null && at.operationplan__enddate) && ((Ft = x(s).operationplan.colmodel) != null && Ft.enddate || V.value) ? (T(), A("small", q1, "  (" + j(x(i)(((te = x(s).operationplan.colmodel) == null ? void 0 : te.enddate.type) || "max")) + ") ", 1)) : ut("", !0),
                  (Qt = x(s).operationplan.colmodel) != null && Qt.operationplan__enddate ? (T(), A("small", z1, " (" + j(x(i)(
                    (Bt = x(s).operationplan.colmodel) == null ? void 0 : Bt.operationplan__enddate.type
                  )) + ") ", 1)) : ut("", !0)
                ]),
                y("td", null, [
                  V.value ? (T(), A("input", {
                    key: 0,
                    class: "form-control border-0 bg-transparent",
                    type: "datetime-local",
                    value: x(s).operationplan.enddate || x(s).operationplan.end,
                    readonly: "",
                    onInput: dt[12] || (dt[12] = (wt) => vt("enddate", wt.target.value))
                  }, null, 40, j1)) : ut("", !0),
                  !V.value && !C("operationplan__enddate") ? Oe((T(), A("input", {
                    key: 1,
                    class: "form-control",
                    type: "datetime-local",
                    "onUpdate:modelValue": dt[13] || (dt[13] = (wt) => x(s).operationplan.end = wt),
                    onInput: dt[14] || (dt[14] = (wt) => J("enddate", wt.target.value)),
                    readonly: !x(w)
                  }, null, 40, U1)), [
                    [nr, x(s).operationplan.end]
                  ]) : ut("", !0),
                  !V.value && C("operationplan__enddate") ? Oe((T(), A("input", {
                    key: 2,
                    class: "form-control",
                    type: "datetime-local",
                    "onUpdate:modelValue": dt[15] || (dt[15] = (wt) => x(s).operationplan.operationplan__enddate = wt),
                    onInput: dt[16] || (dt[16] = (wt) => J("enddate", wt.target.value)),
                    readonly: !x(w)
                  }, null, 40, B1)), [
                    [nr, x(s).operationplan.operationplan__enddate]
                  ]) : ut("", !0)
                ])
              ])) : ut("", !0),
              y("tr", null, [
                y("td", null, [
                  y("b", H1, j(x(i)("quantity")), 1),
                  dt[42] || (dt[42] = Wt("  ", -1)),
                  V.value && x(s).operationplan.colmodel && !x(s).operationplan.colmodel.operationplan__quantity ? (T(), A("small", V1, "(" + j(x(i)(x(s).operationplan.colmodel.quantity.type)) + ") ", 1)) : ut("", !0),
                  V.value && x(s).operationplan.colmodel && x(s).operationplan.colmodel.operationplan__quantity ? (T(), A("small", W1, "(" + j(x(i)(
                    x(s).operationplan.colmodel.operationplan__quantity.type
                  )) + ") ", 1)) : ut("", !0)
                ]),
                y("td", null, [
                  V.value || x(s).operationplan.type == "STCK" ? (T(), A("span", Y1, j(x(Je)(
                    x(s).operationplan.operationplan__quantity || x(s).operationplan.quantity || 0
                  )), 1)) : ut("", !0),
                  !V.value && !C("operationplan__quantity") && x(s).operationplan.type !== "STCK" ? Oe((T(), A("input", {
                    key: 1,
                    class: "form-control",
                    type: "number",
                    "onUpdate:modelValue": dt[17] || (dt[17] = (wt) => x(s).operationplan.quantity = wt),
                    onInput: dt[18] || (dt[18] = (wt) => J("quantity", wt.target.value)),
                    readonly: !x(w)
                  }, null, 40, G1)), [
                    [nr, x(s).operationplan.quantity]
                  ]) : ut("", !0),
                  !V.value && C("operationplan__quantity") && x(s).operationplan.type !== "STCK" ? Oe((T(), A("input", {
                    key: 2,
                    class: "form-control",
                    type: "number",
                    "onUpdate:modelValue": dt[19] || (dt[19] = (wt) => x(s).operationplan.operationplan__quantity = wt),
                    onInput: dt[20] || (dt[20] = (wt) => J("quantity", wt.target.value)),
                    readonly: !x(w)
                  }, null, 40, K1)), [
                    [nr, x(s).operationplan.operationplan__quantity]
                  ]) : ut("", !0)
                ])
              ]),
              (T(!0), A(me, null, Me(N.value, ([wt, W]) => (T(), A("tr", { key: wt }, [
                y("td", null, [
                  y("b", X1, j(x(i)(W.label)), 1),
                  dt[43] || (dt[43] = Wt("   ", -1)),
                  y("small", null, "(" + j(x(i)(W.type)) + ")", 1)
                ]),
                ["number", "color", "currency", "currencyWithBlanks"].includes(
                  W.formatter
                ) ? (T(), A("td", Q1, j(x(Je)(x(s).operationplan[wt])), 1)) : ut("", !0),
                W.formatter === "date" ? (T(), A("td", J1, j(x(zr)(x(s).operationplan[wt])), 1)) : ut("", !0),
                W.formatter === "duration" ? (T(), A("td", Z1, j(x(At)(x(s).operationplan[wt])), 1)) : ut("", !0),
                [
                  "date",
                  "number",
                  "color",
                  "currency",
                  "currencyWithBlanks",
                  "duration"
                ].includes(W.formatter) ? ut("", !0) : (T(), A("td", t3, j(x(s).operationplan[wt]), 1))
              ]))), 128)),
              x(s).operationplan.type !== "STCK" && x(s).selectedOperationplans.length > 0 ? (T(), A("tr", e3, [
                y("td", null, [
                  y("b", n3, j(x(i)("status")), 1)
                ]),
                y("td", null, [
                  V.value ? (T(), A("div", r3, [
                    (T(), A(me, null, Me(D, (wt) => Oe((T(), A("button", {
                      key: wt,
                      type: "button",
                      class: Se([
                        "btn btn-sm text-capitalize",
                        Q.value[wt] === X.value ? "btn-secondary" : "btn-primary"
                      ]),
                      disabled: x(F).hasOwnProperty("erp_incr_export") || Q.value[wt] === X.value,
                      onClick: (W) => Rt(wt)
                    }, [
                      y("i", {
                        class: Se(O[wt])
                      }, null, 2),
                      Wt(" " + j(Q.value[wt] || 0), 1)
                    ], 10, o3)), [
                      [ge, x(i)(wt)]
                    ])), 64)),
                    x(w) && x(F).hasOwnProperty("erp_incr_export") && ct.value ? (T(), A("button", {
                      key: 0,
                      id: "erp_incr_exportBtn",
                      type: "button",
                      class: "btn btn-primary text-capitalize",
                      disabled: h.value,
                      onClick: dt[21] || (dt[21] = (wt) => B())
                    }, [
                      h.value ? (T(), A(me, { key: 0 }, [
                        dt[44] || (dt[44] = y("span", { class: "spinner-border spinner-border-sm me-1" }, null, -1)),
                        Wt(" " + j(x(i)("Exporting...")), 1)
                      ], 64)) : (T(), A(me, { key: 1 }, [
                        Wt(j(x(i)("Export")), 1)
                      ], 64))
                    ], 8, a3)) : ut("", !0)
                  ])) : (T(), A("div", i3, [
                    !x(w) && x(s).operationplan.status === x(i)("proposed") || x(w) ? Oe((T(), A("button", {
                      key: 0,
                      id: "proposedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        x(s).operationplan.status === "proposed" ? "active" : "",
                        x(s).isChanged(x(s).operationplan.reference, "status") && x(s).operationplan.status === "proposed" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: dt[22] || (dt[22] = (wt) => J("status", "proposed")),
                      disabled: x(F).hasOwnProperty("erp_incr_export") || !x(w)
                    }, [...dt[45] || (dt[45] = [
                      y("i", { class: "fa fa-unlock" }, null, -1)
                    ])], 10, s3)), [
                      [ge, x(i)("proposed")]
                    ]) : ut("", !0),
                    !x(w) && x(s).operationplan.status === x(i)("approved") || x(w) ? Oe((T(), A("button", {
                      key: 1,
                      id: "approvedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        x(s).operationplan.status === "approved" ? "active" : "",
                        x(s).isChanged(x(s).operationplan.reference, "status") && x(s).operationplan.status === "approved" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: dt[23] || (dt[23] = (wt) => J("status", "approved")),
                      disabled: x(F).hasOwnProperty("erp_incr_export") || !x(w)
                    }, [...dt[46] || (dt[46] = [
                      y("i", { class: "fa fa-unlock-alt" }, null, -1)
                    ])], 10, l3)), [
                      [ge, x(i)("approved")]
                    ]) : ut("", !0),
                    !x(w) && x(s).operationplan.status === x(i)("confirmed") || x(w) ? Oe((T(), A("button", {
                      key: 2,
                      id: "confirmedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        x(s).operationplan.status === "confirmed" ? "active" : "",
                        x(s).isChanged(x(s).operationplan.reference, "status") && x(s).operationplan.status === "confirmed" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: dt[24] || (dt[24] = (wt) => J("status", "confirmed")),
                      disabled: x(F).hasOwnProperty("erp_incr_export") || !x(w)
                    }, [...dt[47] || (dt[47] = [
                      y("i", { class: "fa fa-lock" }, null, -1)
                    ])], 10, u3)), [
                      [ge, x(i)("confirmed")]
                    ]) : ut("", !0),
                    !x(w) && x(s).operationplan.status === x(i)("completed") || x(w) ? Oe((T(), A("button", {
                      key: 3,
                      id: "completedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        x(s).operationplan.status === "completed" ? "active" : "",
                        x(s).isChanged(x(s).operationplan.reference, "status") && x(s).operationplan.status === "completed" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: dt[25] || (dt[25] = (wt) => J("status", "completed")),
                      disabled: x(F).hasOwnProperty("erp_incr_export") || !x(w)
                    }, [...dt[48] || (dt[48] = [
                      y("i", { class: "fa fa-check" }, null, -1)
                    ])], 10, c3)), [
                      [ge, x(i)("completed")]
                    ]) : ut("", !0),
                    !x(w) && x(s).operationplan.status === x(i)("closed") || x(w) ? Oe((T(), A("button", {
                      key: 4,
                      id: "closedBtn",
                      type: "button",
                      class: Se(["btn btn-sm text-capitalize", [
                        x(s).operationplan.status === "closed" ? "active" : "",
                        x(s).isChanged(x(s).operationplan.reference, "status") && x(s).operationplan.status === "closed" ? "btn-danger" : "btn-primary"
                      ]]),
                      onClick: dt[26] || (dt[26] = (wt) => J("status", "closed")),
                      disabled: x(F).hasOwnProperty("erp_incr_export") || !x(w)
                    }, [...dt[49] || (dt[49] = [
                      y("i", { class: "fa fa-times" }, null, -1)
                    ])], 10, d3)), [
                      [ge, x(i)("closed")]
                    ]) : ut("", !0),
                    x(w) && x(F).hasOwnProperty("erp_incr_export") && (x(s).operationplan.status === "proposed" || x(s).operationplan.operationplan__status === "proposed") ? (T(), A("button", {
                      key: 5,
                      id: "erp_incr_exportBtn",
                      type: "button",
                      class: "btn btn-primary text-capitalize",
                      disabled: h.value || !(($t = x(s).operationplan) != null && $t.reference),
                      onClick: dt[27] || (dt[27] = (wt) => B())
                    }, [
                      h.value ? (T(), A(me, { key: 0 }, [
                        dt[50] || (dt[50] = y("span", { class: "spinner-border spinner-border-sm me-1" }, null, -1)),
                        Wt(" " + j(x(i)("Exporting...")), 1)
                      ], 64)) : (T(), A(me, { key: 1 }, [
                        Wt(j(x(i)("Export")), 1)
                      ], 64))
                    ], 8, p3)) : ut("", !0)
                  ]))
                ])
              ])) : ut("", !0),
              C("remark") && x(s).operationplan.type !== "STCK" ? (T(), A("tr", f3, [
                y("td", null, [
                  y("b", h3, j(x(i)("remark")), 1)
                ]),
                y("td", null, [
                  Oe(y("input", {
                    class: "form-control",
                    "onUpdate:modelValue": dt[28] || (dt[28] = (wt) => x(s).operationplan.remark = wt),
                    onInput: dt[29] || (dt[29] = (wt) => J("remark", wt.target.value))
                  }, null, 544), [
                    [nr, x(s).operationplan.remark]
                  ])
                ])
              ])) : ut("", !0)
            ])
          ])
        ], 34)) : ut("", !0)
      ]);
    };
  }
};
function g3(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var bl = { exports: {} }, Np;
function b3() {
  return Np || (Np = 1, (function(e) {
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
          var b = this.Element.prototype, v = b.setAttribute, E = b.setAttributeNS, C = this.CSSStyleDeclaration.prototype, N = C.setProperty;
          b.setAttribute = function(r, o) {
            v.call(this, r, o + "");
          }, b.setAttributeNS = function(r, o, a) {
            E.call(this, r, o, a + "");
          }, C.setProperty = function(r, o, a) {
            N.call(this, r, o + "", a);
          };
        }
      n.ascending = w;
      function w(t, r) {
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
      function F(t) {
        return t === null ? NaN : +t;
      }
      function B(t) {
        return !isNaN(t);
      }
      n.sum = function(t, r) {
        var o = 0, a = t.length, l, u = -1;
        if (arguments.length === 1)
          for (; ++u < a; ) B(l = +t[u]) && (o += l);
        else
          for (; ++u < a; ) B(l = +r.call(t, t[u], u)) && (o += l);
        return o;
      }, n.mean = function(t, r) {
        var o = 0, a = t.length, l, u = -1, p = a;
        if (arguments.length === 1)
          for (; ++u < a; ) B(l = F(t[u])) ? o += l : --p;
        else
          for (; ++u < a; ) B(l = F(r.call(t, t[u], u))) ? o += l : --p;
        if (p) return o / p;
      }, n.quantile = function(t, r) {
        var o = (t.length - 1) * r + 1, a = Math.floor(o), l = +t[a - 1], u = o - a;
        return u ? l + u * (t[a] - l) : l;
      }, n.median = function(t, r) {
        var o = [], a = t.length, l, u = -1;
        if (arguments.length === 1)
          for (; ++u < a; ) B(l = F(t[u])) && o.push(l);
        else
          for (; ++u < a; ) B(l = F(r.call(t, t[u], u))) && o.push(l);
        if (o.length) return n.quantile(o.sort(w), 0.5);
      }, n.variance = function(t, r) {
        var o = t.length, a = 0, l, u, p = 0, c = -1, f = 0;
        if (arguments.length === 1)
          for (; ++c < o; )
            B(l = F(t[c])) && (u = l - a, a += u / ++f, p += u * (l - a));
        else
          for (; ++c < o; )
            B(l = F(r.call(t, t[c], c))) && (u = l - a, a += u / ++f, p += u * (l - a));
        if (f > 1) return p / (f - 1);
      }, n.deviation = function() {
        var t = n.variance.apply(this, arguments);
        return t && Math.sqrt(t);
      };
      function R(t) {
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
      var V = R(w);
      n.bisectLeft = V.left, n.bisect = n.bisectRight = V.right, n.bisector = function(t) {
        return R(t.length === 1 ? function(r, o) {
          return w(t(r), o);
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
        for (var r = -1, o = n.min(t, O), a = new Array(o); ++r < o; )
          for (var l = -1, u, p = a[r] = new Array(u); ++l < u; )
            p[l] = t[l][r];
        return a;
      };
      function O(t) {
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
      var D = Math.abs;
      n.range = function(t, r, o) {
        if (arguments.length < 3 && (o = 1, arguments.length < 2 && (r = t, t = 0)), (r - t) / o === 1 / 0) throw new Error("infinite range");
        var a = [], l = Q(D(o)), u = -1, p;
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
        var o = new ct();
        if (t instanceof ct)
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
      function ct() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      var gt = "__proto__", J = "\0";
      X(ct, {
        has: At,
        get: function(t) {
          return this._[Rt(t)];
        },
        set: function(t, r) {
          return this._[Rt(t)] = r;
        },
        remove: Ut,
        keys: ee,
        values: function() {
          var t = [];
          for (var r in this._) t.push(this._[r]);
          return t;
        },
        entries: function() {
          var t = [];
          for (var r in this._) t.push({
            key: vt(r),
            value: this._[r]
          });
          return t;
        },
        size: ne,
        empty: dt,
        forEach: function(t) {
          for (var r in this._) t.call(this, vt(r), this._[r]);
        }
      });
      function Rt(t) {
        return (t += "") === gt || t[0] === J ? J + t : t;
      }
      function vt(t) {
        return (t += "")[0] === J ? t.slice(1) : t;
      }
      function At(t) {
        return Rt(t) in this._;
      }
      function Ut(t) {
        return (t = Rt(t)) in this._ && delete this._[t];
      }
      function ee() {
        var t = [];
        for (var r in this._) t.push(vt(r));
        return t;
      }
      function ne() {
        var t = 0;
        for (var r in this._) ++t;
        return t;
      }
      function dt() {
        for (var t in this._) return !1;
        return !0;
      }
      n.nest = function() {
        var t = {}, r = [], o = [], a, l;
        function u(c, f, g) {
          if (g >= r.length) return l ? l.call(t, f) : a ? f.sort(a) : f;
          for (var _ = -1, k = f.length, S = r[g++], P, Y, M, L = new ct(), I; ++_ < k; )
            (I = L.get(P = S(Y = f[_]))) ? I.push(Y) : L.set(P, [Y]);
          return c ? (Y = c(), M = function(G, q) {
            Y.set(G, u(c, q, g));
          }) : (Y = {}, M = function(G, q) {
            Y[G] = u(c, q, g);
          }), L.forEach(M), Y;
        }
        function p(c, f) {
          if (f >= r.length) return c;
          var g = [], _ = o[f++];
          return c.forEach(function(k, S) {
            g.push({
              key: k,
              values: p(S, f)
            });
          }), _ ? g.sort(function(k, S) {
            return _(k.key, S.key);
          }) : g;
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
        var r = new ge();
        if (t) for (var o = 0, a = t.length; o < a; ++o) r.add(t[o]);
        return r;
      };
      function ge() {
        this._ = /* @__PURE__ */ Object.create(null);
      }
      X(ge, {
        has: At,
        add: function(t) {
          return this._[Rt(t += "")] = !0, t;
        },
        remove: Ut,
        values: ee,
        size: ne,
        empty: dt,
        forEach: function(t) {
          for (var r in this._) t.call(this, vt(r));
        }
      }), n.behavior = {};
      function yt(t) {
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
      function re(t, r) {
        if (r in t) return r;
        r = r.charAt(0).toUpperCase() + r.slice(1);
        for (var o = 0, a = xe.length; o < a; ++o) {
          var l = xe[o] + r;
          if (l in t) return l;
        }
      }
      var xe = ["webkit", "ms", "moz", "Moz", "o", "O"];
      function Et() {
      }
      n.dispatch = function() {
        for (var t = new ce(), r = -1, o = arguments.length; ++r < o; ) t[arguments[r]] = qt(t);
        return t;
      };
      function ce() {
      }
      ce.prototype.on = function(t, r) {
        var o = t.indexOf("."), a = "";
        if (o >= 0 && (a = t.slice(o + 1), t = t.slice(0, o)), t) return arguments.length < 2 ? this[t].on(a) : this[t].on(a, r);
        if (arguments.length === 2) {
          if (r == null) for (t in this)
            this.hasOwnProperty(t) && this[t].on(a, null);
          return this;
        }
      };
      function qt(t) {
        var r = [], o = new ct();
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
      function fe() {
        n.event.preventDefault();
      }
      function Re() {
        for (var t = n.event, r; r = t.sourceEvent; ) t = r;
        return t;
      }
      function $e(t) {
        for (var r = new ce(), o = 0, a = arguments.length; ++o < a; ) r[arguments[o]] = qt(r);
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
        return t.replace(Le, "\\$&");
      };
      var Le = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, le = {}.__proto__ ? function(t, r) {
        t.__proto__ = r;
      } : function(t, r) {
        for (var o in r) t[o] = r[o];
      };
      function be(t) {
        return le(t, at), t;
      }
      var _t = function(t, r) {
        return r.querySelector(t);
      }, z = function(t, r) {
        return r.querySelectorAll(t);
      }, ot = function(t, r) {
        var o = t.matches || t[re(t, "matchesSelector")];
        return ot = function(a, l) {
          return o.call(a, l);
        }, ot(t, r);
      };
      typeof Sizzle == "function" && (_t = function(t, r) {
        return Sizzle(t, r)[0] || null;
      }, z = Sizzle, ot = Sizzle.matchesSelector), n.selection = function() {
        return n.select(d.documentElement);
      };
      var at = n.selection.prototype = [];
      at.select = function(t) {
        var r = [], o, a, l, u;
        t = Ft(t);
        for (var p = -1, c = this.length; ++p < c; ) {
          r.push(o = []), o.parentNode = (l = this[p]).parentNode;
          for (var f = -1, g = l.length; ++f < g; )
            (u = l[f]) ? (o.push(a = t.call(u, u.__data__, f, p)), a && "__data__" in u && (a.__data__ = u.__data__)) : o.push(null);
        }
        return be(r);
      };
      function Ft(t) {
        return typeof t == "function" ? t : function() {
          return _t(t, this);
        };
      }
      at.selectAll = function(t) {
        var r = [], o, a;
        t = te(t);
        for (var l = -1, u = this.length; ++l < u; )
          for (var p = this[l], c = -1, f = p.length; ++c < f; )
            (a = p[c]) && (r.push(o = s(t.call(a, a.__data__, c, l))), o.parentNode = a);
        return be(r);
      };
      function te(t) {
        return typeof t == "function" ? t : function() {
          return z(t, this);
        };
      }
      var Qt = "http://www.w3.org/1999/xhtml", Bt = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: Qt,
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
      }, at.attr = function(t, r) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var o = this.node();
            return t = n.ns.qualify(t), t.local ? o.getAttributeNS(t.space, t.local) : o.getAttribute(t);
          }
          for (r in t) this.each($t(r, t[r]));
          return this;
        }
        return this.each($t(t, r));
      };
      function $t(t, r) {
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
      function wt(t) {
        return t.trim().replace(/\s+/g, " ");
      }
      at.classed = function(t, r) {
        if (arguments.length < 2) {
          if (typeof t == "string") {
            var o = this.node(), a = (t = U(t)).length, l = -1;
            if (r = o.classList) {
              for (; ++l < a; ) if (!r.contains(t[l])) return !1;
            } else
              for (r = o.getAttribute("class"); ++l < a; ) if (!W(t[l]).test(r)) return !1;
            return !0;
          }
          for (r in t) this.each(pt(r, t[r]));
          return this;
        }
        return this.each(pt(t, r));
      };
      function W(t) {
        return new RegExp("(?:^|\\s+)" + n.requote(t) + "(?:\\s+|$)", "g");
      }
      function U(t) {
        return (t + "").trim().split(/^|\s+/);
      }
      function pt(t, r) {
        t = U(t).map(It);
        var o = t.length;
        function a() {
          for (var u = -1; ++u < o; ) t[u](this, r);
        }
        function l() {
          for (var u = -1, p = r.apply(this, arguments); ++u < o; ) t[u](this, p);
        }
        return typeof r == "function" ? l : a;
      }
      function It(t) {
        var r = W(t);
        return function(o, a) {
          if (l = o.classList) return a ? l.add(t) : l.remove(t);
          var l = o.getAttribute("class") || "";
          a ? (r.lastIndex = 0, r.test(l) || o.setAttribute("class", wt(l + " " + t))) : o.setAttribute("class", wt(l.replace(r, " ")));
        };
      }
      at.style = function(t, r, o) {
        var a = arguments.length;
        if (a < 3) {
          if (typeof t != "string") {
            a < 2 && (r = "");
            for (o in t) this.each(ie(o, t[o], r));
            return this;
          }
          if (a < 2) {
            var l = this.node();
            return m(l).getComputedStyle(l, null).getPropertyValue(t);
          }
          o = "";
        }
        return this.each(ie(t, r, o));
      };
      function ie(t, r, o) {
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
      at.property = function(t, r) {
        if (arguments.length < 2) {
          if (typeof t == "string") return this.node()[t];
          for (r in t) this.each(ue(r, t[r]));
          return this;
        }
        return this.each(ue(t, r));
      };
      function ue(t, r) {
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
      at.text = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var r = t.apply(this, arguments);
          this.textContent = r ?? "";
        } : t == null ? function() {
          this.textContent = "";
        } : function() {
          this.textContent = t;
        }) : this.node().textContent;
      }, at.html = function(t) {
        return arguments.length ? this.each(typeof t == "function" ? function() {
          var r = t.apply(this, arguments);
          this.innerHTML = r ?? "";
        } : t == null ? function() {
          this.innerHTML = "";
        } : function() {
          this.innerHTML = t;
        }) : this.node().innerHTML;
      }, at.append = function(t) {
        return t = Ce(t), this.select(function() {
          return this.appendChild(t.apply(this, arguments));
        });
      };
      function Ce(t) {
        function r() {
          var a = this.ownerDocument, l = this.namespaceURI;
          return l === Qt && a.documentElement.namespaceURI === Qt ? a.createElement(t) : a.createElementNS(l, t);
        }
        function o() {
          return this.ownerDocument.createElementNS(t.space, t.local);
        }
        return typeof t == "function" ? t : (t = n.ns.qualify(t)).local ? o : r;
      }
      at.insert = function(t, r) {
        return t = Ce(t), r = Ft(r), this.select(function() {
          return this.insertBefore(t.apply(this, arguments), r.apply(this, arguments) || null);
        });
      }, at.remove = function() {
        return this.each(he);
      };
      function he() {
        var t = this.parentNode;
        t && t.removeChild(this);
      }
      at.data = function(t, r) {
        var o = -1, a = this.length, l, u;
        if (!arguments.length) {
          for (t = new Array(a = (l = this[0]).length); ++o < a; )
            (u = l[o]) && (t[o] = u.__data__);
          return t;
        }
        function p(_, k) {
          var S, P = _.length, Y = k.length, M = Math.min(P, Y), L = new Array(Y), I = new Array(Y), G = new Array(P), q, H;
          if (r) {
            var lt = new ct(), st = new Array(P), it;
            for (S = -1; ++S < P; )
              (q = _[S]) && (lt.has(it = r.call(q, q.__data__, S)) ? G[S] = q : lt.set(it, q), st[S] = it);
            for (S = -1; ++S < Y; )
              (q = lt.get(it = r.call(k, H = k[S], S))) ? q !== !0 && (L[S] = q, q.__data__ = H) : I[S] = bt(H), lt.set(it, !0);
            for (S = -1; ++S < P; )
              S in st && lt.get(st[S]) !== !0 && (G[S] = _[S]);
          } else {
            for (S = -1; ++S < M; )
              q = _[S], H = k[S], q ? (q.__data__ = H, L[S] = q) : I[S] = bt(H);
            for (; S < Y; ++S)
              I[S] = bt(k[S]);
            for (; S < P; ++S)
              G[S] = _[S];
          }
          I.update = L, I.parentNode = L.parentNode = G.parentNode = _.parentNode, c.push(I), f.push(L), g.push(G);
        }
        var c = Ne([]), f = be([]), g = be([]);
        if (typeof t == "function")
          for (; ++o < a; )
            p(l = this[o], t.call(l, l.parentNode.__data__, o));
        else
          for (; ++o < a; )
            p(l = this[o], t);
        return f.enter = function() {
          return c;
        }, f.exit = function() {
          return g;
        }, f;
      };
      function bt(t) {
        return {
          __data__: t
        };
      }
      at.datum = function(t) {
        return arguments.length ? this.property("__data__", t) : this.property("__data__");
      }, at.filter = function(t) {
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
          return ot(this, t);
        };
      }
      at.order = function() {
        for (var t = -1, r = this.length; ++t < r; )
          for (var o = this[t], a = o.length - 1, l = o[a], u; --a >= 0; )
            (u = o[a]) && (l && l !== u.nextSibling && l.parentNode.insertBefore(u, l), l = u);
        return this;
      }, at.sort = function(t) {
        t = De.apply(this, arguments);
        for (var r = -1, o = this.length; ++r < o; ) this[r].sort(t);
        return this.order();
      };
      function De(t) {
        return arguments.length || (t = w), function(r, o) {
          return r && o ? t(r.__data__, o.__data__) : !r - !o;
        };
      }
      at.each = function(t) {
        return ke(this, function(r, o, a) {
          t.call(r, r.__data__, o, a);
        });
      };
      function ke(t, r) {
        for (var o = 0, a = t.length; o < a; o++)
          for (var l = t[o], u = 0, p = l.length, c; u < p; u++)
            (c = l[u]) && r(c, u, o);
        return t;
      }
      at.call = function(t) {
        var r = s(arguments);
        return t.apply(r[0] = this, r), this;
      }, at.empty = function() {
        return !this.node();
      }, at.node = function() {
        for (var t = 0, r = this.length; t < r; t++)
          for (var o = this[t], a = 0, l = o.length; a < l; a++) {
            var u = o[a];
            if (u) return u;
          }
        return null;
      }, at.size = function() {
        var t = 0;
        return ke(this, function() {
          ++t;
        }), t;
      };
      function Ne(t) {
        return le(t, Ie), t;
      }
      var Ie = [];
      n.selection.enter = Ne, n.selection.enter.prototype = Ie, Ie.append = at.append, Ie.empty = at.empty, Ie.node = at.node, Ie.call = at.call, Ie.size = at.size, Ie.select = function(t) {
        for (var r = [], o, a, l, u, p, c = -1, f = this.length; ++c < f; ) {
          l = (u = this[c]).update, r.push(o = []), o.parentNode = u.parentNode;
          for (var g = -1, _ = u.length; ++g < _; )
            (p = u[g]) ? (o.push(l[g] = a = t.call(u.parentNode, p.__data__, g, c)), a.__data__ = p.__data__) : o.push(null);
        }
        return be(r);
      }, Ie.insert = function(t, r) {
        return arguments.length < 2 && (r = on(this)), at.insert.call(this, t, r);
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
        return typeof t == "string" ? (r = [_t(t, d)], r.parentNode = d.documentElement) : (r = [t], r.parentNode = h(t)), be([r]);
      }, n.selectAll = function(t) {
        var r;
        return typeof t == "string" ? (r = s(z(t, d)), r.parentNode = d.documentElement) : (r = s(t), r.parentNode = null), be([r]);
      }, at.on = function(t, r, o) {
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
        var a = "__on" + t, l = t.indexOf("."), u = Jn;
        l > 0 && (t = t.slice(0, l));
        var p = Vn.get(t);
        p && (t = p, u = wn);
        function c() {
          var _ = this[a];
          _ && (this.removeEventListener(t, _, _.$), delete this[a]);
        }
        function f() {
          var _ = u(r, s(arguments));
          c.call(this), this.addEventListener(t, this[a] = _, _.$ = o), _._ = r;
        }
        function g() {
          var _ = new RegExp("^__on([^.]+)" + n.requote(t) + "$"), k;
          for (var S in this)
            if (k = S.match(_)) {
              var P = this[S];
              this.removeEventListener(k[1], P, P.$), delete this[S];
            }
        }
        return l ? r ? f : c : r ? Et : g;
      }
      var Vn = n.map({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
      });
      d && Vn.forEach(function(t) {
        "on" + t in d && Vn.remove(t);
      });
      function Jn(t, r) {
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
      function wn(t, r) {
        var o = Jn(t, r);
        return function(a) {
          var l = this, u = a.relatedTarget;
          (!u || u !== l && !(u.compareDocumentPosition(l) & 8)) && o.call(l, a);
        };
      }
      var Gt, Lt = 0;
      function ae(t) {
        var r = ".dragsuppress-" + ++Lt, o = "click" + r, a = n.select(m(t)).on("touchmove" + r, fe).on("dragstart" + r, fe).on("selectstart" + r, fe);
        if (Gt == null && (Gt = "onselectstart" in t ? !1 : re(t.style, "userSelect")), Gt) {
          var l = h(t).style, u = l[Gt];
          l[Gt] = "none";
        }
        return function(p) {
          if (a.on(r, null), Gt && (l[Gt] = u), p) {
            var c = function() {
              a.on(o, null);
            };
            a.on(o, function() {
              fe(), c();
            }, !0), setTimeout(c, 0);
          }
        };
      }
      n.mouse = function(t) {
        return mn(t, Re());
      };
      var Xe = this.navigator && /WebKit/.test(this.navigator.userAgent) ? -1 : 0;
      function mn(t, r) {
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
        if (arguments.length < 3 && (o = r, r = Re().changedTouches), r) {
          for (var a = 0, l = r.length, u; a < l; ++a)
            if ((u = r[a]).identifier === o)
              return mn(t, u);
        }
      }, n.behavior.drag = function() {
        var t = $e(l, "drag", "dragstart", "dragend"), r = null, o = u(Et, n.mouse, m, "mousemove", "mouseup"), a = u(Ge, n.touch, yt, "touchmove", "touchend");
        function l() {
          this.on("mousedown.drag", o).on("touchstart.drag", a);
        }
        function u(p, c, f, g, _) {
          return function() {
            var k = this, S = n.event.target.correspondingElement || n.event.target, P = k.parentNode, Y = t.of(k, arguments), M = 0, L = p(), I = ".drag" + (L == null ? "" : "-" + L), G, q = n.select(f(S)).on(g + I, st).on(_ + I, it), H = ae(S), lt = c(P, L);
            r ? (G = r.apply(k, arguments), G = [G.x - lt[0], G.y - lt[1]]) : G = [0, 0], Y({
              type: "dragstart"
            });
            function st() {
              var nt = c(P, L), xt, Ct;
              nt && (xt = nt[0] - lt[0], Ct = nt[1] - lt[1], M |= xt | Ct, lt = nt, Y({
                type: "drag",
                x: nt[0] + G[0],
                y: nt[1] + G[1],
                dx: xt,
                dy: Ct
              }));
            }
            function it() {
              c(P, L) && (q.on(g + I, null).on(_ + I, null), H(M), Y({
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
        return arguments.length < 2 && (r = Re().touches), r ? s(r).map(function(o) {
          var a = mn(t, o);
          return a.identifier = o.identifier, a;
        }) : [];
      };
      var et = 1e-6, Yt = et * et, Ot = Math.PI, de = 2 * Ot, Z = de - et, ft = Ot / 2, K = Ot / 180, tt = 180 / Ot;
      function Ht(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0;
      }
      function Kt(t, r, o) {
        return (r[0] - t[0]) * (o[1] - t[1]) - (r[1] - t[1]) * (o[0] - t[0]);
      }
      function oe(t) {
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
      function je(t) {
        return (t = Math.sin(t / 2)) * t;
      }
      var dn = Math.SQRT2, On = 2, Yr = 4;
      n.interpolateZoom = function(t, r) {
        var o = t[0], a = t[1], l = t[2], u = r[0], p = r[1], c = r[2], f = u - o, g = p - a, _ = f * f + g * g, k, S;
        if (_ < Yt)
          S = Math.log(c / l) / dn, k = function(G) {
            return [o + G * f, a + G * g, l * Math.exp(dn * G * S)];
          };
        else {
          var P = Math.sqrt(_), Y = (c * c - l * l + Yr * _) / (2 * l * On * P), M = (c * c - l * l - Yr * _) / (2 * c * On * P), L = Math.log(Math.sqrt(Y * Y + 1) - Y), I = Math.log(Math.sqrt(M * M + 1) - M);
          S = (I - L) / dn, k = function(G) {
            var q = G * S, H = cn(L), lt = l / (On * P) * (H * Cn(dn * q + L) - Qe(L));
            return [o + lt * f, a + lt * g, l * H / cn(dn * q + L)];
          };
        }
        return k.duration = S * 1e3, k;
      }, n.behavior.zoom = function() {
        var t = {
          x: 0,
          y: 0,
          k: 1
        }, r, o, a, l = [960, 500], u = Gr, p = 250, c = 0, f = "mousedown.zoom", g = "mousemove.zoom", _ = "mouseup.zoom", k, S = "touchstart.zoom", P, Y = $e(q, "zoomstart", "zoom", "zoomend"), M, L, I, G;
        Nt || (Nt = "onwheel" in d ? (Kr = function() {
          return -n.event.deltaY * (n.event.deltaMode ? 120 : 1);
        }, "wheel") : "onmousewheel" in d ? (Kr = function() {
          return n.event.wheelDelta;
        }, "mousewheel") : (Kr = function() {
          return -n.event.detail;
        }, "MozMousePixelScroll"));
        function q(mt) {
          mt.on(f, zt).on(Nt + ".zoom", kt).on("dblclick.zoom", Tt).on(S, ht);
        }
        q.event = function(mt) {
          mt.each(function() {
            var Dt = Y.of(this, arguments), Xt = t;
            oo ? n.select(this).transition().each("start.zoom", function() {
              t = this.__chart__ || {
                x: 0,
                y: 0,
                k: 1
              }, Ct(Dt);
            }).tween("zoom:zoom", function() {
              var pe = l[0], _e = l[1], Ae = o ? o[0] : pe / 2, Be = o ? o[1] : _e / 2, Mn = n.interpolateZoom([(Ae - t.x) / t.k, (Be - t.y) / t.k, pe / t.k], [(Ae - Xt.x) / Xt.k, (Be - Xt.y) / Xt.k, pe / Xt.k]);
              return function(In) {
                var Rn = Mn(In), Un = pe / Rn[2];
                this.__chart__ = t = {
                  x: Ae - Rn[0] * Un,
                  y: Be - Rn[1] * Un,
                  k: Un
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
          }, xt(), q) : [t.x, t.y];
        }, q.scale = function(mt) {
          return arguments.length ? (t = {
            x: t.x,
            y: t.y,
            k: null
          }, st(+mt), xt(), q) : t.k;
        }, q.scaleExtent = function(mt) {
          return arguments.length ? (u = mt == null ? Gr : [+mt[0], +mt[1]], q) : u;
        }, q.center = function(mt) {
          return arguments.length ? (a = mt && [+mt[0], +mt[1]], q) : a;
        }, q.size = function(mt) {
          return arguments.length ? (l = mt && [+mt[0], +mt[1]], q) : l;
        }, q.duration = function(mt) {
          return arguments.length ? (p = +mt, q) : p;
        }, q.x = function(mt) {
          return arguments.length ? (L = mt, M = mt.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, q) : L;
        }, q.y = function(mt) {
          return arguments.length ? (G = mt, I = mt.copy(), t = {
            x: 0,
            y: 0,
            k: 1
          }, q) : G;
        };
        function H(mt) {
          return [(mt[0] - t.x) / t.k, (mt[1] - t.y) / t.k];
        }
        function lt(mt) {
          return [mt[0] * t.k + t.x, mt[1] * t.k + t.y];
        }
        function st(mt) {
          t.k = Math.max(u[0], Math.min(u[1], mt));
        }
        function it(mt, Dt) {
          Dt = lt(Dt), t.x += mt[0] - Dt[0], t.y += mt[1] - Dt[1];
        }
        function nt(mt, Dt, Xt, pe) {
          mt.__chart__ = {
            x: t.x,
            y: t.y,
            k: t.k
          }, st(Math.pow(2, pe)), it(o = Dt, Xt), mt = n.select(mt), p > 0 && (mt = mt.transition().duration(p)), mt.call(q.event);
        }
        function xt() {
          L && L.domain(M.range().map(function(mt) {
            return (mt - t.x) / t.k;
          }).map(M.invert)), G && G.domain(I.range().map(function(mt) {
            return (mt - t.y) / t.k;
          }).map(I.invert));
        }
        function Ct(mt) {
          c++ || mt({
            type: "zoomstart"
          });
        }
        function Vt(mt) {
          xt(), mt({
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
        function zt() {
          var mt = this, Dt = Y.of(mt, arguments), Xt = 0, pe = n.select(m(mt)).on(g, Be).on(_, Mn), _e = H(n.mouse(mt)), Ae = ae(mt);
          hi.call(mt), Ct(Dt);
          function Be() {
            Xt = 1, it(n.mouse(mt), _e), Vt(Dt);
          }
          function Mn() {
            pe.on(g, null).on(_, null), Ae(Xt), Pt(Dt);
          }
        }
        function ht() {
          var mt = this, Dt = Y.of(mt, arguments), Xt = {}, pe = 0, _e, Ae = ".zoom-" + n.event.changedTouches[0].identifier, Be = "touchmove" + Ae, Mn = "touchend" + Ae, In = [], Rn = n.select(mt), Un = ae(mt);
          Bn(), Ct(Dt), Rn.on(f, null).on(S, Bn);
          function kn() {
            var dr = n.touches(mt);
            return _e = t.k, dr.forEach(function(gn) {
              gn.identifier in Xt && (Xt[gn.identifier] = H(gn));
            }), dr;
          }
          function Bn() {
            var dr = n.event.target;
            n.select(dr).on(Be, io).on(Mn, m0), In.push(dr);
            for (var gn = n.event.changedTouches, tr = 0, gr = gn.length; tr < gr; ++tr)
              Xt[gn[tr].identifier] = null;
            var er = kn(), No = Date.now();
            if (er.length === 1) {
              if (No - P < 500) {
                var so = er[0];
                nt(mt, so, Xt[so.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), fe();
              }
              P = No;
            } else if (er.length > 1) {
              var so = er[0], Fr = er[1], yi = so[0] - Fr[0], vd = so[1] - Fr[1];
              pe = yi * yi + vd * vd;
            }
          }
          function io() {
            var dr = n.touches(mt), gn, tr, gr, er;
            hi.call(mt);
            for (var No = 0, so = dr.length; No < so; ++No, er = null)
              if (gr = dr[No], er = Xt[gr.identifier]) {
                if (tr) break;
                gn = gr, tr = er;
              }
            if (er) {
              var Fr = (Fr = gr[0] - gn[0]) * Fr + (Fr = gr[1] - gn[1]) * Fr, yi = pe && Math.sqrt(Fr / pe);
              gn = [(gn[0] + gr[0]) / 2, (gn[1] + gr[1]) / 2], tr = [(tr[0] + er[0]) / 2, (tr[1] + er[1]) / 2], st(yi * _e);
            }
            P = null, it(gn, tr), Vt(Dt);
          }
          function m0() {
            if (n.event.touches.length) {
              for (var dr = n.event.changedTouches, gn = 0, tr = dr.length; gn < tr; ++gn)
                delete Xt[dr[gn].identifier];
              for (var gr in Xt)
                return void kn();
            }
            n.selectAll(In).on(Ae, null), Rn.on(f, zt).on(S, ht), Un(), Pt(Dt);
          }
        }
        function kt() {
          var mt = Y.of(this, arguments);
          k ? clearTimeout(k) : (hi.call(this), r = H(o = a || n.mouse(this)), Ct(mt)), k = setTimeout(function() {
            k = null, Pt(mt);
          }, 50), fe(), st(Math.pow(2, Kr() * 2e-3) * t.k), it(o, r), Vt(mt);
        }
        function Tt() {
          var mt = n.mouse(this), Dt = Math.log(t.k) / Math.LN2;
          nt(this, mt, H(mt), n.event.shiftKey ? Math.ceil(Dt) - 1 : Math.floor(Dt) + 1);
        }
        return n.rebind(q, Y, "on");
      };
      var Gr = [0, 1 / 0], Kr, Nt;
      n.color = Te;
      function Te() {
      }
      Te.prototype.toString = function() {
        return this.rgb() + "";
      }, n.hsl = Ke;
      function Ke(t, r, o) {
        return this instanceof Ke ? (this.h = +t, this.s = +r, void (this.l = +o)) : arguments.length < 2 ? t instanceof Ke ? new Ke(t.h, t.s, t.l) : mu("" + t, gu, Ke) : new Ke(t, r, o);
      }
      var sr = Ke.prototype = new Te();
      sr.brighter = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Ke(this.h, this.s, this.l / t);
      }, sr.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new Ke(this.h, this.s, t * this.l);
      }, sr.rgb = function() {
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
        return new jn(p(t + 120), p(t), p(t - 120));
      }
      n.hcl = Pn;
      function Pn(t, r, o) {
        return this instanceof Pn ? (this.h = +t, this.c = +r, void (this.l = +o)) : arguments.length < 2 ? t instanceof Pn ? new Pn(t.h, t.c, t.l) : t instanceof Fe ? fu(t.l, t.a, t.b) : fu((t = bu((t = n.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new Pn(t, r, o);
      }
      var an = Pn.prototype = new Te();
      an.brighter = function(t) {
        return new Pn(this.h, this.c, Math.min(100, this.l + Wn * (arguments.length ? t : 1)));
      }, an.darker = function(t) {
        return new Pn(this.h, this.c, Math.max(0, this.l - Wn * (arguments.length ? t : 1)));
      }, an.rgb = function() {
        return Ue(this.h, this.c, this.l).rgb();
      };
      function Ue(t, r, o) {
        return isNaN(t) && (t = 0), isNaN(r) && (r = 0), new Fe(o, Math.cos(t *= K) * r, Math.sin(t) * r);
      }
      n.lab = Fe;
      function Fe(t, r, o) {
        return this instanceof Fe ? (this.l = +t, this.a = +r, void (this.b = +o)) : arguments.length < 2 ? t instanceof Fe ? new Fe(t.l, t.a, t.b) : t instanceof Pn ? Ue(t.h, t.c, t.l) : bu((t = jn(t)).r, t.g, t.b) : new Fe(t, r, o);
      }
      var Wn = 18, Wo = 0.95047, fr = 1, vo = 1.08883, ns = Fe.prototype = new Te();
      ns.brighter = function(t) {
        return new Fe(Math.min(100, this.l + Wn * (arguments.length ? t : 1)), this.a, this.b);
      }, ns.darker = function(t) {
        return new Fe(Math.max(0, this.l - Wn * (arguments.length ? t : 1)), this.a, this.b);
      }, ns.rgb = function() {
        return pu(this.l, this.a, this.b);
      };
      function pu(t, r, o) {
        var a = (t + 16) / 116, l = a + r / 500, u = a - o / 200;
        return l = rs(l) * Wo, a = rs(a) * fr, u = rs(u) * vo, new jn(as(3.2404542 * l - 1.5371385 * a - 0.4985314 * u), as(-0.969266 * l + 1.8760108 * a + 0.041556 * u), as(0.0556434 * l - 0.2040259 * a + 1.0572252 * u));
      }
      function fu(t, r, o) {
        return t > 0 ? new Pn(Math.atan2(o, r) * tt, Math.sqrt(r * r + o * o), t) : new Pn(NaN, NaN, t);
      }
      function rs(t) {
        return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
      }
      function os(t) {
        return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
      }
      function as(t) {
        return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
      }
      n.rgb = jn;
      function jn(t, r, o) {
        return this instanceof jn ? (this.r = ~~t, this.g = ~~r, void (this.b = ~~o)) : arguments.length < 2 ? t instanceof jn ? new jn(t.r, t.g, t.b) : mu("" + t, jn, Dn) : new jn(t, r, o);
      }
      function hu(t) {
        return new jn(t >> 16, t >> 8 & 255, t & 255);
      }
      function Sa(t) {
        return hu(t) + "";
      }
      var Ca = jn.prototype = new Te();
      Ca.brighter = function(t) {
        t = Math.pow(0.7, arguments.length ? t : 1);
        var r = this.r, o = this.g, a = this.b, l = 30;
        return !r && !o && !a ? new jn(l, l, l) : (r && r < l && (r = l), o && o < l && (o = l), a && a < l && (a = l), new jn(Math.min(255, r / t), Math.min(255, o / t), Math.min(255, a / t)));
      }, Ca.darker = function(t) {
        return t = Math.pow(0.7, arguments.length ? t : 1), new jn(t * this.r, t * this.g, t * this.b);
      }, Ca.hsl = function() {
        return gu(this.r, this.g, this.b);
      }, Ca.toString = function() {
        return "#" + wo(this.r) + wo(this.g) + wo(this.b);
      };
      function wo(t) {
        return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
      }
      function mu(t, r, o) {
        var a = 0, l = 0, u = 0, p, c, f;
        if (p = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), p)
          switch (c = p[2].split(","), p[1]) {
            case "hsl":
              return o(parseFloat(c[0]), parseFloat(c[1]) / 100, parseFloat(c[2]) / 100);
            case "rgb":
              return r(ss(c[0]), ss(c[1]), ss(c[2]));
          }
        return (f = Oa.get(t)) ? r(f.r, f.g, f.b) : (t != null && t.charAt(0) === "#" && !isNaN(f = parseInt(t.slice(1), 16)) && (t.length === 4 ? (a = (f & 3840) >> 4, a = a >> 4 | a, l = f & 240, l = l >> 4 | l, u = f & 15, u = u << 4 | u) : t.length === 7 && (a = (f & 16711680) >> 16, l = (f & 65280) >> 8, u = f & 255)), r(a, l, u));
      }
      function gu(t, r, o) {
        var a = Math.min(t /= 255, r /= 255, o /= 255), l = Math.max(t, r, o), u = l - a, p, c, f = (l + a) / 2;
        return u ? (c = f < 0.5 ? u / (l + a) : u / (2 - l - a), t == l ? p = (r - o) / u + (r < o ? 6 : 0) : r == l ? p = (o - t) / u + 2 : p = (t - r) / u + 4, p *= 60) : (p = NaN, c = f > 0 && f < 1 ? 0 : p), new Ke(p, c, f);
      }
      function bu(t, r, o) {
        t = is(t), r = is(r), o = is(o);
        var a = os((0.4124564 * t + 0.3575761 * r + 0.1804375 * o) / Wo), l = os((0.2126729 * t + 0.7151522 * r + 0.072175 * o) / fr), u = os((0.0193339 * t + 0.119192 * r + 0.9503041 * o) / vo);
        return Fe(116 * l - 16, 500 * (a - l), 200 * (l - u));
      }
      function is(t) {
        return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
      }
      function ss(t) {
        var r = parseFloat(t);
        return t.charAt(t.length - 1) === "%" ? Math.round(r * 2.55) : r;
      }
      var Oa = n.map({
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
      Oa.forEach(function(t, r) {
        Oa.set(t, hu(r));
      });
      function ze(t) {
        return typeof t == "function" ? t : function() {
          return t;
        };
      }
      n.functor = ze, n.xhr = ls(yt);
      function ls(t) {
        return function(r, o, a) {
          return arguments.length === 2 && typeof o == "function" && (a = o, o = null), Da(r, o, t, a);
        };
      }
      function Da(t, r, o, a) {
        var l = {}, u = n.dispatch("beforesend", "progress", "load", "error"), p = {}, c = new XMLHttpRequest(), f = null;
        this.XDomainRequest && !("withCredentials" in c) && /^(http(s)?:)?\/\//.test(t) && (c = new XDomainRequest()), "onload" in c ? c.onload = c.onerror = g : c.onreadystatechange = function() {
          c.readyState > 3 && g();
        };
        function g() {
          var _ = c.status, k;
          if (!_ && Mh(c) || _ >= 200 && _ < 300 || _ === 304) {
            try {
              k = o.call(l, c);
            } catch (S) {
              u.error.call(l, S);
              return;
            }
            u.load.call(l, k);
          } else
            u.error.call(l, c);
        }
        return c.onprogress = function(_) {
          var k = n.event;
          n.event = _;
          try {
            u.progress.call(l, c);
          } finally {
            n.event = k;
          }
        }, l.header = function(_, k) {
          return _ = (_ + "").toLowerCase(), arguments.length < 2 ? p[_] : (k == null ? delete p[_] : p[_] = k + "", l);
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
        }), l.send = function(_, k, S) {
          if (arguments.length === 2 && typeof k == "function" && (S = k, k = null), c.open(_, t, !0), r != null && !("accept" in p) && (p.accept = r + ",*/*"), c.setRequestHeader) for (var P in p) c.setRequestHeader(P, p[P]);
          return r != null && c.overrideMimeType && c.overrideMimeType(r), f != null && (c.responseType = f), S != null && l.on("error", S).on("load", function(Y) {
            S(null, Y);
          }), u.beforesend.call(l, c), c.send(k ?? null), l;
        }, l.abort = function() {
          return c.abort(), l;
        }, n.rebind(l, u, "on"), a == null ? l : l.get(Dh(a));
      }
      function Dh(t) {
        return t.length === 1 ? function(r, o) {
          t(r == null ? o : null);
        } : t;
      }
      function Mh(t) {
        var r = t.responseType;
        return r && r !== "text" ? t.response : t.responseText;
      }
      n.dsv = function(t, r) {
        var o = new RegExp('["' + t + `
]`), a = t.charCodeAt(0);
        function l(g, _, k) {
          arguments.length < 3 && (k = _, _ = null);
          var S = Da(g, r, _ == null ? u : p(_), k);
          return S.row = function(P) {
            return arguments.length ? S.response((_ = P) == null ? u : p(P)) : _;
          }, S;
        }
        function u(g) {
          return l.parse(g.responseText);
        }
        function p(g) {
          return function(_) {
            return l.parse(_.responseText, g);
          };
        }
        l.parse = function(g, _) {
          var k;
          return l.parseRows(g, function(S, P) {
            if (k) return k(S, P - 1);
            var Y = new Function("d", "return {" + S.map(function(M, L) {
              return JSON.stringify(M) + ": d[" + L + "]";
            }).join(",") + "}");
            k = _ ? function(M, L) {
              return _(Y(M), L);
            } : Y;
          });
        }, l.parseRows = function(g, _) {
          var k = {}, S = {}, P = [], Y = g.length, M = 0, L = 0, I, G;
          function q() {
            if (M >= Y) return S;
            if (G) return G = !1, k;
            var lt = M;
            if (g.charCodeAt(lt) === 34) {
              for (var st = lt; st++ < Y; )
                if (g.charCodeAt(st) === 34) {
                  if (g.charCodeAt(st + 1) !== 34) break;
                  ++st;
                }
              M = st + 2;
              var it = g.charCodeAt(st + 1);
              return it === 13 ? (G = !0, g.charCodeAt(st + 2) === 10 && ++M) : it === 10 && (G = !0), g.slice(lt + 1, st).replace(/""/g, '"');
            }
            for (; M < Y; ) {
              var it = g.charCodeAt(M++), nt = 1;
              if (it === 10) G = !0;
              else if (it === 13)
                G = !0, g.charCodeAt(M) === 10 && (++M, ++nt);
              else if (it !== a) continue;
              return g.slice(lt, M - nt);
            }
            return g.slice(lt);
          }
          for (; (I = q()) !== S; ) {
            for (var H = []; I !== k && I !== S; )
              H.push(I), I = q();
            _ && (H = _(H, L++)) == null || P.push(H);
          }
          return P;
        }, l.format = function(g) {
          if (Array.isArray(g[0])) return l.formatRows(g);
          var _ = new ge(), k = [];
          return g.forEach(function(S) {
            for (var P in S)
              _.has(P) || k.push(_.add(P));
          }), [k.map(f).join(t)].concat(g.map(function(S) {
            return k.map(function(P) {
              return f(S[P]);
            }).join(t);
          })).join(`
`);
        }, l.formatRows = function(g) {
          return g.map(c).join(`
`);
        };
        function c(g) {
          return g.map(f).join(t);
        }
        function f(g) {
          return o.test(g) ? '"' + g.replace(/\"/g, '""') + '"' : g;
        }
        return l;
      }, n.csv = n.dsv(",", "text/csv"), n.tsv = n.dsv("	", "text/tab-separated-values");
      var Ma, Ra, Ta, La, yu = this[re(this, "requestAnimationFrame")] || function(t) {
        setTimeout(t, 17);
      };
      n.timer = function() {
        Aa.apply(this, arguments);
      };
      function Aa(t, r, o) {
        var a = arguments.length;
        a < 2 && (r = 0), a < 3 && (o = Date.now());
        var l = o + r, u = {
          c: t,
          t: l,
          n: null
        };
        return Ra ? Ra.n = u : Ma = u, Ra = u, Ta || (La = clearTimeout(La), Ta = 1, yu(us)), u;
      }
      function us() {
        var t = _u(), r = vu() - t;
        r > 24 ? (isFinite(r) && (clearTimeout(La), La = setTimeout(us, r)), Ta = 0) : (Ta = 1, yu(us));
      }
      n.timer.flush = function() {
        _u(), vu();
      };
      function _u() {
        for (var t = Date.now(), r = Ma; r; )
          t >= r.t && r.c(t - r.t) && (r.c = null), r = r.n;
        return t;
      }
      function vu() {
        for (var t, r = Ma, o = 1 / 0; r; )
          r.c ? (r.t < o && (o = r.t), r = (t = r).n) : r = t ? t.n = r.n : Ma = r.n;
        return Ra = t, o;
      }
      function cs(t, r) {
        return r - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
      }
      n.round = function(t, r) {
        return r ? Math.round(t * (r = Math.pow(10, r))) / r : Math.round(t);
      };
      var Rh = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Th);
      n.formatPrefix = function(t, r) {
        var o = 0;
        return (t = +t) && (t < 0 && (t *= -1), r && (t = n.round(t, cs(t, r))), o = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), o = Math.max(-24, Math.min(24, Math.floor((o - 1) / 3) * 3))), Rh[8 + o / 3];
      };
      function Th(t, r) {
        var o = Math.pow(10, D(8 - r) * 3);
        return {
          scale: r > 8 ? function(a) {
            return a / o;
          } : function(a) {
            return a * o;
          },
          symbol: t
        };
      }
      function Lh(t) {
        var r = t.decimal, o = t.thousands, a = t.grouping, l = t.currency, u = a && o ? function(p, c) {
          for (var f = p.length, g = [], _ = 0, k = a[0], S = 0; f > 0 && k > 0 && (S + k + 1 > c && (k = Math.max(1, c - S)), g.push(p.substring(f -= k, f + k)), !((S += k + 1) > c)); )
            k = a[_ = (_ + 1) % a.length];
          return g.reverse().join(o);
        } : yt;
        return function(p) {
          var c = wu.exec(p), f = c[1] || " ", g = c[2] || ">", _ = c[3] || "-", k = c[4] || "", S = c[5], P = +c[6], Y = c[7], M = c[8], L = c[9], I = 1, G = "", q = "", H = !1, lt = !0;
          switch (M && (M = +M.substring(1)), (S || f === "0" && g === "=") && (S = f = "0", g = "="), L) {
            case "n":
              Y = !0, L = "g";
              break;
            case "%":
              I = 100, q = "%", L = "f";
              break;
            case "p":
              I = 100, q = "%", L = "r";
              break;
            case "b":
            case "o":
            case "x":
            case "X":
              k === "#" && (G = "0" + L.toLowerCase());
            case "c":
              lt = !1;
            case "d":
              H = !0, M = 0;
              break;
            case "s":
              I = -1, L = "r";
              break;
          }
          k === "$" && (G = l[0], q = l[1]), L == "r" && !M && (L = "g"), M != null && (L == "g" ? M = Math.max(1, Math.min(21, M)) : (L == "e" || L == "f") && (M = Math.max(0, Math.min(20, M)))), L = Ah.get(L) || Nh;
          var st = S && Y;
          return function(it) {
            var nt = q;
            if (H && it % 1) return "";
            var xt = it < 0 || it === 0 && 1 / it < 0 ? (it = -it, "-") : _ === "-" ? "" : _;
            if (I < 0) {
              var Ct = n.formatPrefix(it, M);
              it = Ct.scale(it), nt = Ct.symbol + q;
            } else
              it *= I;
            it = L(it, M);
            var Vt = it.lastIndexOf("."), Pt, zt;
            if (Vt < 0) {
              var ht = lt ? it.lastIndexOf("e") : -1;
              ht < 0 ? (Pt = it, zt = "") : (Pt = it.substring(0, ht), zt = it.substring(ht));
            } else
              Pt = it.substring(0, Vt), zt = r + it.substring(Vt + 1);
            !S && Y && (Pt = u(Pt, 1 / 0));
            var kt = G.length + Pt.length + zt.length + (st ? 0 : xt.length), Tt = kt < P ? new Array(kt = P - kt + 1).join(f) : "";
            return st && (Pt = u(Tt + Pt, Tt.length ? P - zt.length : 1 / 0)), xt += G, it = Pt + zt, (g === "<" ? xt + it + Tt : g === ">" ? Tt + xt + it : g === "^" ? Tt.substring(0, kt >>= 1) + xt + it + Tt.substring(kt) : xt + (st ? it : Tt + it)) + nt;
          };
        };
      }
      var wu = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Ah = n.map({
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
          return (t = n.round(t, cs(t, r))).toFixed(Math.max(0, Math.min(20, cs(t * (1 + 1e-15), r))));
        }
      });
      function Nh(t) {
        return t + "";
      }
      var Jt = n.time = {}, xn = Date;
      function xr() {
        this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
      }
      xr.prototype = {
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
          kr.setUTCDate.apply(this._, arguments);
        },
        setDay: function() {
          kr.setUTCDay.apply(this._, arguments);
        },
        setFullYear: function() {
          kr.setUTCFullYear.apply(this._, arguments);
        },
        setHours: function() {
          kr.setUTCHours.apply(this._, arguments);
        },
        setMilliseconds: function() {
          kr.setUTCMilliseconds.apply(this._, arguments);
        },
        setMinutes: function() {
          kr.setUTCMinutes.apply(this._, arguments);
        },
        setMonth: function() {
          kr.setUTCMonth.apply(this._, arguments);
        },
        setSeconds: function() {
          kr.setUTCSeconds.apply(this._, arguments);
        },
        setTime: function() {
          kr.setTime.apply(this._, arguments);
        }
      };
      var kr = Date.prototype;
      function Xr(t, r, o) {
        function a(g) {
          var _ = t(g), k = u(_, 1);
          return g - _ < k - g ? _ : k;
        }
        function l(g) {
          return r(g = t(new xn(g - 1)), 1), g;
        }
        function u(g, _) {
          return r(g = new xn(+g), _), g;
        }
        function p(g, _, k) {
          var S = l(g), P = [];
          if (k > 1)
            for (; S < _; )
              o(S) % k || P.push(/* @__PURE__ */ new Date(+S)), r(S, 1);
          else
            for (; S < _; ) P.push(/* @__PURE__ */ new Date(+S)), r(S, 1);
          return P;
        }
        function c(g, _, k) {
          try {
            xn = xr;
            var S = new xr();
            return S._ = g, p(S, _, k);
          } finally {
            xn = Date;
          }
        }
        t.floor = t, t.round = a, t.ceil = l, t.offset = u, t.range = p;
        var f = t.utc = Na(t);
        return f.floor = f, f.round = Na(a), f.ceil = Na(l), f.offset = Na(u), f.range = c, t;
      }
      function Na(t) {
        return function(r, o) {
          try {
            xn = xr;
            var a = new xr();
            return a._ = r, t(a, o)._;
          } finally {
            xn = Date;
          }
        };
      }
      Jt.year = Xr(function(t) {
        return t = Jt.day(t), t.setMonth(0, 1), t;
      }, function(t, r) {
        t.setFullYear(t.getFullYear() + r);
      }, function(t) {
        return t.getFullYear();
      }), Jt.years = Jt.year.range, Jt.years.utc = Jt.year.utc.range, Jt.day = Xr(function(t) {
        var r = new xn(2e3, 0);
        return r.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), r;
      }, function(t, r) {
        t.setDate(t.getDate() + r);
      }, function(t) {
        return t.getDate() - 1;
      }), Jt.days = Jt.day.range, Jt.days.utc = Jt.day.utc.range, Jt.dayOfYear = function(t) {
        var r = Jt.year(t);
        return Math.floor((t - r - (t.getTimezoneOffset() - r.getTimezoneOffset()) * 6e4) / 864e5);
      }, ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, r) {
        r = 7 - r;
        var o = Jt[t] = Xr(function(a) {
          return (a = Jt.day(a)).setDate(a.getDate() - (a.getDay() + r) % 7), a;
        }, function(a, l) {
          a.setDate(a.getDate() + Math.floor(l) * 7);
        }, function(a) {
          var l = Jt.year(a).getDay();
          return Math.floor((Jt.dayOfYear(a) + (l + r) % 7) / 7) - (l !== r);
        });
        Jt[t + "s"] = o.range, Jt[t + "s"].utc = o.utc.range, Jt[t + "OfYear"] = function(a) {
          var l = Jt.year(a).getDay();
          return Math.floor((Jt.dayOfYear(a) + (l + r) % 7) / 7);
        };
      }), Jt.week = Jt.sunday, Jt.weeks = Jt.sunday.range, Jt.weeks.utc = Jt.sunday.utc.range, Jt.weekOfYear = Jt.sundayOfYear;
      function Ph(t) {
        var r = t.dateTime, o = t.date, a = t.time, l = t.periods, u = t.days, p = t.shortDays, c = t.months, f = t.shortMonths;
        function g(ht) {
          var kt = ht.length;
          function Tt(mt) {
            for (var Dt = [], Xt = -1, pe = 0, _e, Ae, Be; ++Xt < kt; )
              ht.charCodeAt(Xt) === 37 && (Dt.push(ht.slice(pe, Xt)), (Ae = xu[_e = ht.charAt(++Xt)]) != null && (_e = ht.charAt(++Xt)), (Be = H[_e]) && (_e = Be(mt, Ae ?? (_e === "e" ? " " : "0"))), Dt.push(_e), pe = Xt + 1);
            return Dt.push(ht.slice(pe, Xt)), Dt.join("");
          }
          return Tt.parse = function(mt) {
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
            var pe = Dt.Z != null && xn !== xr, _e = new (pe ? xr : xn)();
            return "j" in Dt ? _e.setFullYear(Dt.y, 0, Dt.j) : "W" in Dt || "U" in Dt ? ("w" in Dt || (Dt.w = "W" in Dt ? 1 : 0), _e.setFullYear(Dt.y, 0, 1), _e.setFullYear(Dt.y, 0, "W" in Dt ? (Dt.w + 6) % 7 + Dt.W * 7 - (_e.getDay() + 5) % 7 : Dt.w + Dt.U * 7 - (_e.getDay() + 6) % 7)) : _e.setFullYear(Dt.y, Dt.m, Dt.d), _e.setHours(Dt.H + (Dt.Z / 100 | 0), Dt.M + Dt.Z % 100, Dt.S, Dt.L), pe ? _e._ : _e;
          }, Tt.toString = function() {
            return ht;
          }, Tt;
        }
        function _(ht, kt, Tt, mt) {
          for (var Dt, Xt, pe, _e = 0, Ae = kt.length, Be = Tt.length; _e < Ae; ) {
            if (mt >= Be) return -1;
            if (Dt = kt.charCodeAt(_e++), Dt === 37) {
              if (pe = kt.charAt(_e++), Xt = lt[pe in xu ? kt.charAt(_e++) : pe], !Xt || (mt = Xt(ht, Tt, mt)) < 0) return -1;
            } else if (Dt != Tt.charCodeAt(mt++))
              return -1;
          }
          return mt;
        }
        g.utc = function(ht) {
          var kt = g(ht);
          function Tt(mt) {
            try {
              xn = xr;
              var Dt = new xn();
              return Dt._ = mt, kt(Dt);
            } finally {
              xn = Date;
            }
          }
          return Tt.parse = function(mt) {
            try {
              xn = xr;
              var Dt = kt.parse(mt);
              return Dt && Dt._;
            } finally {
              xn = Date;
            }
          }, Tt.toString = kt.toString, Tt;
        }, g.multi = g.utc.multi = Xh;
        var k = n.map(), S = Pa(u), P = $a(u), Y = Pa(p), M = $a(p), L = Pa(c), I = $a(c), G = Pa(f), q = $a(f);
        l.forEach(function(ht, kt) {
          k.set(ht.toLowerCase(), kt);
        });
        var H = {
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
          c: g(r),
          d: function(ht, kt) {
            return $n(ht.getDate(), kt, 2);
          },
          e: function(ht, kt) {
            return $n(ht.getDate(), kt, 2);
          },
          H: function(ht, kt) {
            return $n(ht.getHours(), kt, 2);
          },
          I: function(ht, kt) {
            return $n(ht.getHours() % 12 || 12, kt, 2);
          },
          j: function(ht, kt) {
            return $n(1 + Jt.dayOfYear(ht), kt, 3);
          },
          L: function(ht, kt) {
            return $n(ht.getMilliseconds(), kt, 3);
          },
          m: function(ht, kt) {
            return $n(ht.getMonth() + 1, kt, 2);
          },
          M: function(ht, kt) {
            return $n(ht.getMinutes(), kt, 2);
          },
          p: function(ht) {
            return l[+(ht.getHours() >= 12)];
          },
          S: function(ht, kt) {
            return $n(ht.getSeconds(), kt, 2);
          },
          U: function(ht, kt) {
            return $n(Jt.sundayOfYear(ht), kt, 2);
          },
          w: function(ht) {
            return ht.getDay();
          },
          W: function(ht, kt) {
            return $n(Jt.mondayOfYear(ht), kt, 2);
          },
          x: g(o),
          X: g(a),
          y: function(ht, kt) {
            return $n(ht.getFullYear() % 100, kt, 2);
          },
          Y: function(ht, kt) {
            return $n(ht.getFullYear() % 1e4, kt, 4);
          },
          Z: Gh,
          "%": function() {
            return "%";
          }
        }, lt = {
          a: st,
          A: it,
          b: nt,
          B: xt,
          c: Ct,
          d: Eu,
          e: Eu,
          H: Su,
          I: Su,
          j: Hh,
          L: Yh,
          m: Bh,
          M: Vh,
          p: zt,
          S: Wh,
          U: Ih,
          w: $h,
          W: Fh,
          x: Vt,
          X: Pt,
          y: zh,
          Y: qh,
          Z: jh,
          "%": Kh
        };
        function st(ht, kt, Tt) {
          Y.lastIndex = 0;
          var mt = Y.exec(kt.slice(Tt));
          return mt ? (ht.w = M.get(mt[0].toLowerCase()), Tt + mt[0].length) : -1;
        }
        function it(ht, kt, Tt) {
          S.lastIndex = 0;
          var mt = S.exec(kt.slice(Tt));
          return mt ? (ht.w = P.get(mt[0].toLowerCase()), Tt + mt[0].length) : -1;
        }
        function nt(ht, kt, Tt) {
          G.lastIndex = 0;
          var mt = G.exec(kt.slice(Tt));
          return mt ? (ht.m = q.get(mt[0].toLowerCase()), Tt + mt[0].length) : -1;
        }
        function xt(ht, kt, Tt) {
          L.lastIndex = 0;
          var mt = L.exec(kt.slice(Tt));
          return mt ? (ht.m = I.get(mt[0].toLowerCase()), Tt + mt[0].length) : -1;
        }
        function Ct(ht, kt, Tt) {
          return _(ht, H.c.toString(), kt, Tt);
        }
        function Vt(ht, kt, Tt) {
          return _(ht, H.x.toString(), kt, Tt);
        }
        function Pt(ht, kt, Tt) {
          return _(ht, H.X.toString(), kt, Tt);
        }
        function zt(ht, kt, Tt) {
          var mt = k.get(kt.slice(Tt, Tt += 2).toLowerCase());
          return mt == null ? -1 : (ht.p = mt, Tt);
        }
        return g;
      }
      var xu = {
        "-": "",
        _: " ",
        0: "0"
      }, tn = /^\s*\d+/, ku = /^%/;
      function $n(t, r, o) {
        var a = t < 0 ? "-" : "", l = (a ? -t : t) + "", u = l.length;
        return a + (u < o ? new Array(o - u + 1).join(r) + l : l);
      }
      function Pa(t) {
        return new RegExp("^(?:" + t.map(n.requote).join("|") + ")", "i");
      }
      function $a(t) {
        for (var r = new ct(), o = -1, a = t.length; ++o < a; ) r.set(t[o].toLowerCase(), o);
        return r;
      }
      function $h(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 1));
        return a ? (t.w = +a[0], o + a[0].length) : -1;
      }
      function Ih(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o));
        return a ? (t.U = +a[0], o + a[0].length) : -1;
      }
      function Fh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o));
        return a ? (t.W = +a[0], o + a[0].length) : -1;
      }
      function qh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 4));
        return a ? (t.y = +a[0], o + a[0].length) : -1;
      }
      function zh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 2));
        return a ? (t.y = Uh(+a[0]), o + a[0].length) : -1;
      }
      function jh(t, r, o) {
        return /^[+-]\d{4}$/.test(r = r.slice(o, o + 5)) ? (t.Z = -r, o + 5) : -1;
      }
      function Uh(t) {
        return t + (t > 68 ? 1900 : 2e3);
      }
      function Bh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 2));
        return a ? (t.m = a[0] - 1, o + a[0].length) : -1;
      }
      function Eu(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 2));
        return a ? (t.d = +a[0], o + a[0].length) : -1;
      }
      function Hh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 3));
        return a ? (t.j = +a[0], o + a[0].length) : -1;
      }
      function Su(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 2));
        return a ? (t.H = +a[0], o + a[0].length) : -1;
      }
      function Vh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 2));
        return a ? (t.M = +a[0], o + a[0].length) : -1;
      }
      function Wh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 2));
        return a ? (t.S = +a[0], o + a[0].length) : -1;
      }
      function Yh(t, r, o) {
        tn.lastIndex = 0;
        var a = tn.exec(r.slice(o, o + 3));
        return a ? (t.L = +a[0], o + a[0].length) : -1;
      }
      function Gh(t) {
        var r = t.getTimezoneOffset(), o = r > 0 ? "-" : "+", a = D(r) / 60 | 0, l = D(r) % 60;
        return o + $n(a, "0", 2) + $n(l, "0", 2);
      }
      function Kh(t, r, o) {
        ku.lastIndex = 0;
        var a = ku.exec(r.slice(o, o + 1));
        return a ? o + a[0].length : -1;
      }
      function Xh(t) {
        for (var r = t.length, o = -1; ++o < r; ) t[o][0] = this(t[o][0]);
        return function(a) {
          for (var l = 0, u = t[l]; !u[1](a); ) u = t[++l];
          return u[0](a);
        };
      }
      n.locale = function(t) {
        return {
          numberFormat: Lh(t),
          timeFormat: Ph(t)
        };
      };
      var Cu = n.locale({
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
      n.format = Cu.numberFormat, n.geo = {};
      function ds() {
      }
      ds.prototype = {
        s: 0,
        t: 0,
        add: function(t) {
          Ou(t, this.t, Ia), Ou(Ia.s, this.s, this), this.s ? this.t += Ia.t : this.s = Ia.t;
        },
        reset: function() {
          this.s = this.t = 0;
        },
        valueOf: function() {
          return this.s;
        }
      };
      var Ia = new ds();
      function Ou(t, r, o) {
        var a = o.s = t + r, l = a - t, u = a - l;
        o.t = t - u + (r - l);
      }
      n.geo.stream = function(t, r) {
        t && Du.hasOwnProperty(t.type) ? Du[t.type](t, r) : Fa(t, r);
      };
      function Fa(t, r) {
        t && Mu.hasOwnProperty(t.type) && Mu[t.type](t, r);
      }
      var Du = {
        Feature: function(t, r) {
          Fa(t.geometry, r);
        },
        FeatureCollection: function(t, r) {
          for (var o = t.features, a = -1, l = o.length; ++a < l; ) Fa(o[a].geometry, r);
        }
      }, Mu = {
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
          ps(t.coordinates, r, 0);
        },
        MultiLineString: function(t, r) {
          for (var o = t.coordinates, a = -1, l = o.length; ++a < l; ) ps(o[a], r, 0);
        },
        Polygon: function(t, r) {
          Ru(t.coordinates, r);
        },
        MultiPolygon: function(t, r) {
          for (var o = t.coordinates, a = -1, l = o.length; ++a < l; ) Ru(o[a], r);
        },
        GeometryCollection: function(t, r) {
          for (var o = t.geometries, a = -1, l = o.length; ++a < l; ) Fa(o[a], r);
        }
      };
      function ps(t, r, o) {
        var a = -1, l = t.length - o, u;
        for (r.lineStart(); ++a < l; ) u = t[a], r.point(u[0], u[1], u[2]);
        r.lineEnd();
      }
      function Ru(t, r) {
        var o = -1, a = t.length;
        for (r.polygonStart(); ++o < a; ) ps(t[o], r, 1);
        r.polygonEnd();
      }
      n.geo.area = function(t) {
        return qa = 0, n.geo.stream(t, Yn), qa;
      };
      var qa, Qr = new ds(), Yn = {
        sphere: function() {
          qa += 4 * Ot;
        },
        point: Et,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: function() {
          Qr.reset(), Yn.lineStart = Qh;
        },
        polygonEnd: function() {
          var t = 2 * Qr;
          qa += t < 0 ? 4 * Ot + t : t, Yn.lineStart = Yn.lineEnd = Yn.point = Et;
        }
      };
      function Qh() {
        var t, r, o, a, l;
        Yn.point = function(p, c) {
          Yn.point = u, o = (t = p) * K, a = Math.cos(c = (r = c) * K / 2 + Ot / 4), l = Math.sin(c);
        };
        function u(p, c) {
          p *= K, c = c * K / 2 + Ot / 4;
          var f = p - o, g = f >= 0 ? 1 : -1, _ = g * f, k = Math.cos(c), S = Math.sin(c), P = l * S, Y = a * k + P * Math.cos(_), M = P * g * Math.sin(_);
          Qr.add(Math.atan2(M, Y)), o = p, a = k, l = S;
        }
        Yn.lineEnd = function() {
          u(t, r);
        };
      }
      function Jr(t) {
        var r = t[0], o = t[1], a = Math.cos(o);
        return [a * Math.cos(r), a * Math.sin(r), Math.sin(o)];
      }
      function za(t, r) {
        return t[0] * r[0] + t[1] * r[1] + t[2] * r[2];
      }
      function xo(t, r) {
        return [t[1] * r[2] - t[2] * r[1], t[2] * r[0] - t[0] * r[2], t[0] * r[1] - t[1] * r[0]];
      }
      function fs(t, r) {
        t[0] += r[0], t[1] += r[1], t[2] += r[2];
      }
      function ja(t, r) {
        return [t[0] * r, t[1] * r, t[2] * r];
      }
      function Ua(t) {
        var r = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        t[0] /= r, t[1] /= r, t[2] /= r;
      }
      function Ba(t) {
        return [Math.atan2(t[1], t[0]), we(t[2])];
      }
      function Ha(t, r) {
        return D(t[0] - r[0]) < et && D(t[1] - r[1]) < et;
      }
      n.geo.bounds = /* @__PURE__ */ (function() {
        var t, r, o, a, l, u, p, c, f, g, _, k = {
          point: S,
          lineStart: Y,
          lineEnd: M,
          polygonStart: function() {
            k.point = L, k.lineStart = I, k.lineEnd = G, f = 0, Yn.polygonStart();
          },
          polygonEnd: function() {
            Yn.polygonEnd(), k.point = S, k.lineStart = Y, k.lineEnd = M, Qr < 0 ? (t = -(o = 180), r = -(a = 90)) : f > et ? a = 90 : f < -et && (r = -90), _[0] = t, _[1] = o;
          }
        };
        function S(st, it) {
          g.push(_ = [t = st, o = st]), it < r && (r = it), it > a && (a = it);
        }
        function P(st, it) {
          var nt = Jr([st * K, it * K]);
          if (c) {
            var xt = xo(c, nt), Ct = [xt[1], -xt[0], 0], Vt = xo(Ct, xt);
            Ua(Vt), Vt = Ba(Vt);
            var Pt = st - l, zt = Pt > 0 ? 1 : -1, ht = Vt[0] * tt * zt, kt = D(Pt) > 180;
            if (kt ^ (zt * l < ht && ht < zt * st)) {
              var Tt = Vt[1] * tt;
              Tt > a && (a = Tt);
            } else if (ht = (ht + 360) % 360 - 180, kt ^ (zt * l < ht && ht < zt * st)) {
              var Tt = -Vt[1] * tt;
              Tt < r && (r = Tt);
            } else
              it < r && (r = it), it > a && (a = it);
            kt ? st < l ? q(t, st) > q(t, o) && (o = st) : q(st, o) > q(t, o) && (t = st) : o >= t ? (st < t && (t = st), st > o && (o = st)) : st > l ? q(t, st) > q(t, o) && (o = st) : q(st, o) > q(t, o) && (t = st);
          } else
            S(st, it);
          c = nt, l = st;
        }
        function Y() {
          k.point = P;
        }
        function M() {
          _[0] = t, _[1] = o, k.point = S, c = null;
        }
        function L(st, it) {
          if (c) {
            var nt = st - l;
            f += D(nt) > 180 ? nt + (nt > 0 ? 360 : -360) : nt;
          } else u = st, p = it;
          Yn.point(st, it), P(st, it);
        }
        function I() {
          Yn.lineStart();
        }
        function G() {
          L(u, p), Yn.lineEnd(), D(f) > et && (t = -(o = 180)), _[0] = t, _[1] = o, c = null;
        }
        function q(st, it) {
          return (it -= st) < 0 ? it + 360 : it;
        }
        function H(st, it) {
          return st[0] - it[0];
        }
        function lt(st, it) {
          return it[0] <= it[1] ? it[0] <= st && st <= it[1] : st < it[0] || it[1] < st;
        }
        return function(st) {
          a = o = -(t = r = 1 / 0), g = [], n.geo.stream(st, k);
          var it = g.length;
          if (it) {
            g.sort(H);
            for (var nt = 1, xt = g[0], Ct, Vt = [xt]; nt < it; ++nt)
              Ct = g[nt], lt(Ct[0], xt) || lt(Ct[1], xt) ? (q(xt[0], Ct[1]) > q(xt[0], xt[1]) && (xt[1] = Ct[1]), q(Ct[0], xt[1]) > q(xt[0], xt[1]) && (xt[0] = Ct[0])) : Vt.push(xt = Ct);
            for (var Pt = -1 / 0, zt, it = Vt.length - 1, nt = 0, xt = Vt[it], Ct; nt <= it; xt = Ct, ++nt)
              Ct = Vt[nt], (zt = q(xt[1], Ct[0])) > Pt && (Pt = zt, t = Ct[0], o = xt[1]);
          }
          return g = _ = null, t === 1 / 0 || r === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, r], [o, a]];
        };
      })(), n.geo.centroid = function(t) {
        Yo = Va = Zr = to = Er = Lr = Ar = hr = ko = Eo = Nr = 0, n.geo.stream(t, lr);
        var r = ko, o = Eo, a = Nr, l = r * r + o * o + a * a;
        return l < Yt && (r = Lr, o = Ar, a = hr, Va < et && (r = Zr, o = to, a = Er), l = r * r + o * o + a * a, l < Yt) ? [NaN, NaN] : [Math.atan2(o, r) * tt, we(a / Math.sqrt(l)) * tt];
      };
      var Yo, Va, Zr, to, Er, Lr, Ar, hr, ko, Eo, Nr, lr = {
        sphere: Et,
        point: hs,
        lineStart: Tu,
        lineEnd: Lu,
        polygonStart: function() {
          lr.lineStart = Jh;
        },
        polygonEnd: function() {
          lr.lineStart = Tu;
        }
      };
      function hs(t, r) {
        t *= K;
        var o = Math.cos(r *= K);
        Go(o * Math.cos(t), o * Math.sin(t), Math.sin(r));
      }
      function Go(t, r, o) {
        ++Yo, Zr += (t - Zr) / Yo, to += (r - to) / Yo, Er += (o - Er) / Yo;
      }
      function Tu() {
        var t, r, o;
        lr.point = function(l, u) {
          l *= K;
          var p = Math.cos(u *= K);
          t = p * Math.cos(l), r = p * Math.sin(l), o = Math.sin(u), lr.point = a, Go(t, r, o);
        };
        function a(l, u) {
          l *= K;
          var p = Math.cos(u *= K), c = p * Math.cos(l), f = p * Math.sin(l), g = Math.sin(u), _ = Math.atan2(Math.sqrt((_ = r * g - o * f) * _ + (_ = o * c - t * g) * _ + (_ = t * f - r * c) * _), t * c + r * f + o * g);
          Va += _, Lr += _ * (t + (t = c)), Ar += _ * (r + (r = f)), hr += _ * (o + (o = g)), Go(t, r, o);
        }
      }
      function Lu() {
        lr.point = hs;
      }
      function Jh() {
        var t, r, o, a, l;
        lr.point = function(p, c) {
          t = p, r = c, lr.point = u, p *= K;
          var f = Math.cos(c *= K);
          o = f * Math.cos(p), a = f * Math.sin(p), l = Math.sin(c), Go(o, a, l);
        }, lr.lineEnd = function() {
          u(t, r), lr.lineEnd = Lu, lr.point = hs;
        };
        function u(p, c) {
          p *= K;
          var f = Math.cos(c *= K), g = f * Math.cos(p), _ = f * Math.sin(p), k = Math.sin(c), S = a * k - l * _, P = l * g - o * k, Y = o * _ - a * g, M = Math.sqrt(S * S + P * P + Y * Y), L = o * g + a * _ + l * k, I = M && -oe(L) / M, G = Math.atan2(M, L);
          ko += I * S, Eo += I * P, Nr += I * Y, Va += G, Lr += G * (o + (o = g)), Ar += G * (a + (a = _)), hr += G * (l + (l = k)), Go(o, a, l);
        }
      }
      function Au(t, r) {
        function o(a, l) {
          return a = t(a, l), r(a[0], a[1]);
        }
        return t.invert && r.invert && (o.invert = function(a, l) {
          return a = r.invert(a, l), a && t.invert(a[0], a[1]);
        }), o;
      }
      function Ko() {
        return !0;
      }
      function Nu(t, r, o, a, l) {
        var u = [], p = [];
        if (t.forEach(function(M) {
          if (!((L = M.length - 1) <= 0)) {
            var L, I = M[0], G = M[L];
            if (Ha(I, G)) {
              l.lineStart();
              for (var q = 0; q < L; ++q) l.point((I = M[q])[0], I[1]);
              l.lineEnd();
              return;
            }
            var H = new Wa(I, M, null, !0), lt = new Wa(I, null, H, !1);
            H.o = lt, u.push(H), p.push(lt), H = new Wa(G, M, null, !1), lt = new Wa(G, null, H, !0), H.o = lt, u.push(H), p.push(lt);
          }
        }), p.sort(r), Pu(u), Pu(p), !!u.length) {
          for (var c = 0, f = o, g = p.length; c < g; ++c)
            p[c].e = f = !f;
          for (var _ = u[0], k, S; ; ) {
            for (var P = _, Y = !0; P.v; ) if ((P = P.n) === _) return;
            k = P.z, l.lineStart();
            do {
              if (P.v = P.o.v = !0, P.e) {
                if (Y)
                  for (var c = 0, g = k.length; c < g; ++c) l.point((S = k[c])[0], S[1]);
                else
                  a(P.x, P.n.x, 1, l);
                P = P.n;
              } else {
                if (Y) {
                  k = P.p.z;
                  for (var c = k.length - 1; c >= 0; --c) l.point((S = k[c])[0], S[1]);
                } else
                  a(P.x, P.p.x, -1, l);
                P = P.p;
              }
              P = P.o, k = P.z, Y = !Y;
            } while (!P.v);
            l.lineEnd();
          }
        }
      }
      function Pu(t) {
        if (r = t.length) {
          for (var r, o = 0, a = t[0], l; ++o < r; )
            a.n = l = t[o], l.p = a, a = l;
          a.n = l = t[0], l.p = a;
        }
      }
      function Wa(t, r, o, a) {
        this.x = t, this.z = r, this.o = o, this.e = a, this.v = !1, this.n = this.p = null;
      }
      function $u(t, r, o, a) {
        return function(l, u) {
          var p = r(u), c = l.invert(a[0], a[1]), f = {
            point: g,
            lineStart: k,
            lineEnd: S,
            polygonStart: function() {
              f.point = q, f.lineStart = H, f.lineEnd = lt, P = [], I = [];
            },
            polygonEnd: function() {
              f.point = g, f.lineStart = k, f.lineEnd = S, P = n.merge(P);
              var st = om(c, I);
              P.length ? (L || (u.polygonStart(), L = !0), Nu(P, tm, st, o, u)) : st && (L || (u.polygonStart(), L = !0), u.lineStart(), o(null, null, 1, u), u.lineEnd()), L && (u.polygonEnd(), L = !1), P = I = null;
            },
            sphere: function() {
              u.polygonStart(), u.lineStart(), o(null, null, 1, u), u.lineEnd(), u.polygonEnd();
            }
          };
          function g(st, it) {
            var nt = l(st, it);
            t(st = nt[0], it = nt[1]) && u.point(st, it);
          }
          function _(st, it) {
            var nt = l(st, it);
            p.point(nt[0], nt[1]);
          }
          function k() {
            f.point = _, p.lineStart();
          }
          function S() {
            f.point = g, p.lineEnd();
          }
          var P, Y = Iu(), M = r(Y), L = !1, I, G;
          function q(st, it) {
            G.push([st, it]);
            var nt = l(st, it);
            M.point(nt[0], nt[1]);
          }
          function H() {
            M.lineStart(), G = [];
          }
          function lt() {
            q(G[0][0], G[0][1]), M.lineEnd();
            var st = M.clean(), it = Y.buffer(), nt, xt = it.length;
            if (G.pop(), I.push(G), G = null, !!xt) {
              if (st & 1) {
                nt = it[0];
                var xt = nt.length - 1, Ct = -1, Vt;
                if (xt > 0) {
                  for (L || (u.polygonStart(), L = !0), u.lineStart(); ++Ct < xt; ) u.point((Vt = nt[Ct])[0], Vt[1]);
                  u.lineEnd();
                }
                return;
              }
              xt > 1 && st & 2 && it.push(it.pop().concat(it.shift())), P.push(it.filter(Zh));
            }
          }
          return f;
        };
      }
      function Zh(t) {
        return t.length > 1;
      }
      function Iu() {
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
      function tm(t, r) {
        return ((t = t.x)[0] < 0 ? t[1] - ft - et : ft - t[1]) - ((r = r.x)[0] < 0 ? r[1] - ft - et : ft - r[1]);
      }
      var Fu = $u(Ko, em, rm, [-Ot, -Ot / 2]);
      function em(t) {
        var r = NaN, o = NaN, a = NaN, l;
        return {
          lineStart: function() {
            t.lineStart(), l = 1;
          },
          point: function(u, p) {
            var c = u > 0 ? Ot : -Ot, f = D(u - r);
            D(f - Ot) < et ? (t.point(r, o = (o + p) / 2 > 0 ? ft : -ft), t.point(a, o), t.lineEnd(), t.lineStart(), t.point(c, o), t.point(u, o), l = 0) : a !== c && f >= Ot && (D(r - a) < et && (r -= a * et), D(u - c) < et && (u -= c * et), o = nm(r, o, u, p), t.point(a, o), t.lineEnd(), t.lineStart(), t.point(c, o), l = 0), t.point(r = u, o = p), a = c;
          },
          lineEnd: function() {
            t.lineEnd(), r = o = NaN;
          },
          clean: function() {
            return 2 - l;
          }
        };
      }
      function nm(t, r, o, a) {
        var l, u, p = Math.sin(t - o);
        return D(p) > et ? Math.atan((Math.sin(r) * (u = Math.cos(a)) * Math.sin(o) - Math.sin(a) * (l = Math.cos(r)) * Math.sin(t)) / (l * u * p)) : (r + a) / 2;
      }
      function rm(t, r, o, a) {
        var l;
        if (t == null)
          l = o * ft, a.point(-Ot, l), a.point(0, l), a.point(Ot, l), a.point(Ot, 0), a.point(Ot, -l), a.point(0, -l), a.point(-Ot, -l), a.point(-Ot, 0), a.point(-Ot, l);
        else if (D(t[0] - r[0]) > et) {
          var u = t[0] < r[0] ? Ot : -Ot;
          l = o * u / 2, a.point(-u, l), a.point(0, l), a.point(u, l);
        } else
          a.point(r[0], r[1]);
      }
      function om(t, r) {
        var o = t[0], a = t[1], l = [Math.sin(o), -Math.cos(o), 0], u = 0, p = 0;
        Qr.reset();
        for (var c = 0, f = r.length; c < f; ++c) {
          var g = r[c], _ = g.length;
          if (_)
            for (var k = g[0], S = k[0], P = k[1] / 2 + Ot / 4, Y = Math.sin(P), M = Math.cos(P), L = 1; ; ) {
              L === _ && (L = 0), t = g[L];
              var I = t[0], G = t[1] / 2 + Ot / 4, q = Math.sin(G), H = Math.cos(G), lt = I - S, st = lt >= 0 ? 1 : -1, it = st * lt, nt = it > Ot, xt = Y * q;
              if (Qr.add(Math.atan2(xt * st * Math.sin(it), M * H + xt * Math.cos(it))), u += nt ? lt + st * de : lt, nt ^ S >= o ^ I >= o) {
                var Ct = xo(Jr(k), Jr(t));
                Ua(Ct);
                var Vt = xo(l, Ct);
                Ua(Vt);
                var Pt = (nt ^ lt >= 0 ? -1 : 1) * we(Vt[2]);
                (a > Pt || a === Pt && (Ct[0] || Ct[1])) && (p += nt ^ lt >= 0 ? 1 : -1);
              }
              if (!L++) break;
              S = I, Y = q, M = H, k = t;
            }
        }
        return (u < -et || u < et && Qr < -et) ^ p & 1;
      }
      function am(t) {
        var r = Math.cos(t), o = r > 0, a = D(r) > et, l = vs(t, 6 * K);
        return $u(u, p, l, o ? [0, -t] : [-Ot, t - Ot]);
        function u(g, _) {
          return Math.cos(g) * Math.cos(_) > r;
        }
        function p(g) {
          var _, k, S, P, Y;
          return {
            lineStart: function() {
              P = S = !1, Y = 1;
            },
            point: function(M, L) {
              var I = [M, L], G, q = u(M, L), H = o ? q ? 0 : f(M, L) : q ? f(M + (M < 0 ? Ot : -Ot), L) : 0;
              if (!_ && (P = S = q) && g.lineStart(), q !== S && (G = c(_, I), (Ha(_, G) || Ha(I, G)) && (I[0] += et, I[1] += et, q = u(I[0], I[1]))), q !== S)
                Y = 0, q ? (g.lineStart(), G = c(I, _), g.point(G[0], G[1])) : (G = c(_, I), g.point(G[0], G[1]), g.lineEnd()), _ = G;
              else if (a && _ && o ^ q) {
                var lt;
                !(H & k) && (lt = c(I, _, !0)) && (Y = 0, o ? (g.lineStart(), g.point(lt[0][0], lt[0][1]), g.point(lt[1][0], lt[1][1]), g.lineEnd()) : (g.point(lt[1][0], lt[1][1]), g.lineEnd(), g.lineStart(), g.point(lt[0][0], lt[0][1])));
              }
              q && (!_ || !Ha(_, I)) && g.point(I[0], I[1]), _ = I, S = q, k = H;
            },
            lineEnd: function() {
              S && g.lineEnd(), _ = null;
            },
            clean: function() {
              return Y | (P && S) << 1;
            }
          };
        }
        function c(g, _, k) {
          var S = Jr(g), P = Jr(_), Y = [1, 0, 0], M = xo(S, P), L = za(M, M), I = M[0], G = L - I * I;
          if (!G) return !k && g;
          var q = r * L / G, H = -r * I / G, lt = xo(Y, M), st = ja(Y, q), it = ja(M, H);
          fs(st, it);
          var nt = lt, xt = za(st, nt), Ct = za(nt, nt), Vt = xt * xt - Ct * (za(st, st) - 1);
          if (!(Vt < 0)) {
            var Pt = Math.sqrt(Vt), zt = ja(nt, (-xt - Pt) / Ct);
            if (fs(zt, st), zt = Ba(zt), !k) return zt;
            var ht = g[0], kt = _[0], Tt = g[1], mt = _[1], Dt;
            kt < ht && (Dt = ht, ht = kt, kt = Dt);
            var Xt = kt - ht, pe = D(Xt - Ot) < et, _e = pe || Xt < et;
            if (!pe && mt < Tt && (Dt = Tt, Tt = mt, mt = Dt), _e ? pe ? Tt + mt > 0 ^ zt[1] < (D(zt[0] - ht) < et ? Tt : mt) : Tt <= zt[1] && zt[1] <= mt : Xt > Ot ^ (ht <= zt[0] && zt[0] <= kt)) {
              var Ae = ja(nt, (-xt + Pt) / Ct);
              return fs(Ae, st), [zt, Ba(Ae)];
            }
          }
        }
        function f(g, _) {
          var k = o ? t : Ot - t, S = 0;
          return g < -k ? S |= 1 : g > k && (S |= 2), _ < -k ? S |= 4 : _ > k && (S |= 8), S;
        }
      }
      function qu(t, r, o, a) {
        return function(l) {
          var u = l.a, p = l.b, c = u.x, f = u.y, g = p.x, _ = p.y, k = 0, S = 1, P = g - c, Y = _ - f, M;
          if (M = t - c, !(!P && M > 0)) {
            if (M /= P, P < 0) {
              if (M < k) return;
              M < S && (S = M);
            } else if (P > 0) {
              if (M > S) return;
              M > k && (k = M);
            }
            if (M = o - c, !(!P && M < 0)) {
              if (M /= P, P < 0) {
                if (M > S) return;
                M > k && (k = M);
              } else if (P > 0) {
                if (M < k) return;
                M < S && (S = M);
              }
              if (M = r - f, !(!Y && M > 0)) {
                if (M /= Y, Y < 0) {
                  if (M < k) return;
                  M < S && (S = M);
                } else if (Y > 0) {
                  if (M > S) return;
                  M > k && (k = M);
                }
                if (M = a - f, !(!Y && M < 0)) {
                  if (M /= Y, Y < 0) {
                    if (M > S) return;
                    M > k && (k = M);
                  } else if (Y > 0) {
                    if (M < k) return;
                    M < S && (S = M);
                  }
                  return k > 0 && (l.a = {
                    x: c + k * P,
                    y: f + k * Y
                  }), S < 1 && (l.b = {
                    x: c + S * P,
                    y: f + S * Y
                  }), l;
                }
              }
            }
          }
        };
      }
      var Ya = 1e9;
      n.geo.clipExtent = function() {
        var t, r, o, a, l, u, p = {
          stream: function(c) {
            return l && (l.valid = !1), l = u(c), l.valid = !0, l;
          },
          extent: function(c) {
            return arguments.length ? (u = zu(t = +c[0][0], r = +c[0][1], o = +c[1][0], a = +c[1][1]), l && (l.valid = !1, l = null), p) : [[t, r], [o, a]];
          }
        };
        return p.extent([[0, 0], [960, 500]]);
      };
      function zu(t, r, o, a) {
        return function(c) {
          var f = c, g = Iu(), _ = qu(t, r, o, a), k, S, P, Y = {
            point: G,
            lineStart: Vt,
            lineEnd: Pt,
            polygonStart: function() {
              c = g, k = [], S = [], Ct = !0;
            },
            polygonEnd: function() {
              c = f, k = n.merge(k);
              var ht = M([t, a]), kt = Ct && ht, Tt = k.length;
              (kt || Tt) && (c.polygonStart(), kt && (c.lineStart(), L(null, null, 1, c), c.lineEnd()), Tt && Nu(k, u, ht, L, c), c.polygonEnd()), k = S = P = null;
            }
          };
          function M(ht) {
            for (var kt = 0, Tt = S.length, mt = ht[1], Dt = 0; Dt < Tt; ++Dt)
              for (var Xt = 1, pe = S[Dt], _e = pe.length, Ae = pe[0], Be; Xt < _e; ++Xt)
                Be = pe[Xt], Ae[1] <= mt ? Be[1] > mt && Kt(Ae, Be, ht) > 0 && ++kt : Be[1] <= mt && Kt(Ae, Be, ht) < 0 && --kt, Ae = Be;
            return kt !== 0;
          }
          function L(ht, kt, Tt, mt) {
            var Dt = 0, Xt = 0;
            if (ht == null || (Dt = l(ht, Tt)) !== (Xt = l(kt, Tt)) || p(ht, kt) < 0 ^ Tt > 0)
              do
                mt.point(Dt === 0 || Dt === 3 ? t : o, Dt > 1 ? a : r);
              while ((Dt = (Dt + Tt + 4) % 4) !== Xt);
            else
              mt.point(kt[0], kt[1]);
          }
          function I(ht, kt) {
            return t <= ht && ht <= o && r <= kt && kt <= a;
          }
          function G(ht, kt) {
            I(ht, kt) && c.point(ht, kt);
          }
          var q, H, lt, st, it, nt, xt, Ct;
          function Vt() {
            Y.point = zt, S && S.push(P = []), xt = !0, nt = !1, st = it = NaN;
          }
          function Pt() {
            k && (zt(q, H), lt && nt && g.rejoin(), k.push(g.buffer())), Y.point = G, nt && c.lineEnd();
          }
          function zt(ht, kt) {
            ht = Math.max(-Ya, Math.min(Ya, ht)), kt = Math.max(-Ya, Math.min(Ya, kt));
            var Tt = I(ht, kt);
            if (S && P.push([ht, kt]), xt)
              q = ht, H = kt, lt = Tt, xt = !1, Tt && (c.lineStart(), c.point(ht, kt));
            else if (Tt && nt) c.point(ht, kt);
            else {
              var mt = {
                a: {
                  x: st,
                  y: it
                },
                b: {
                  x: ht,
                  y: kt
                }
              };
              _(mt) ? (nt || (c.lineStart(), c.point(mt.a.x, mt.a.y)), c.point(mt.b.x, mt.b.y), Tt || c.lineEnd(), Ct = !1) : Tt && (c.lineStart(), c.point(ht, kt), Ct = !1);
            }
            st = ht, it = kt, nt = Tt;
          }
          return Y;
        };
        function l(c, f) {
          return D(c[0] - t) < et ? f > 0 ? 0 : 3 : D(c[0] - o) < et ? f > 0 ? 2 : 1 : D(c[1] - r) < et ? f > 0 ? 1 : 0 : f > 0 ? 3 : 2;
        }
        function u(c, f) {
          return p(c.x, f.x);
        }
        function p(c, f) {
          var g = l(c, 1), _ = l(f, 1);
          return g !== _ ? g - _ : g === 0 ? f[1] - c[1] : g === 1 ? c[0] - f[0] : g === 2 ? c[1] - f[1] : f[0] - c[0];
        }
      }
      function ms(t) {
        var r = 0, o = Ot / 3, a = ys(t), l = a(r, o);
        return l.parallels = function(u) {
          return arguments.length ? a(r = u[0] * Ot / 180, o = u[1] * Ot / 180) : [r / Ot * 180, o / Ot * 180];
        }, l;
      }
      function ju(t, r) {
        var o = Math.sin(t), a = (o + Math.sin(r)) / 2, l = 1 + o * (2 * a - o), u = Math.sqrt(l) / a;
        function p(c, f) {
          var g = Math.sqrt(l - 2 * a * Math.sin(f)) / a;
          return [g * Math.sin(c *= a), u - g * Math.cos(c)];
        }
        return p.invert = function(c, f) {
          var g = u - f;
          return [Math.atan2(c, g) / a, we((l - (c * c + g * g) * a * a) / (2 * a))];
        }, p;
      }
      (n.geo.conicEqualArea = function() {
        return ms(ju);
      }).raw = ju, n.geo.albers = function() {
        return n.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
      }, n.geo.albersUsa = function() {
        var t = n.geo.albers(), r = n.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), o = n.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), a, l = {
          point: function(g, _) {
            a = [g, _];
          }
        }, u, p, c;
        function f(g) {
          var _ = g[0], k = g[1];
          return a = null, u(_, k), a || (p(_, k), a) || c(_, k), a;
        }
        return f.invert = function(g) {
          var _ = t.scale(), k = t.translate(), S = (g[0] - k[0]) / _, P = (g[1] - k[1]) / _;
          return (P >= 0.12 && P < 0.234 && S >= -0.425 && S < -0.214 ? r : P >= 0.166 && P < 0.234 && S >= -0.214 && S < -0.115 ? o : t).invert(g);
        }, f.stream = function(g) {
          var _ = t.stream(g), k = r.stream(g), S = o.stream(g);
          return {
            point: function(P, Y) {
              _.point(P, Y), k.point(P, Y), S.point(P, Y);
            },
            sphere: function() {
              _.sphere(), k.sphere(), S.sphere();
            },
            lineStart: function() {
              _.lineStart(), k.lineStart(), S.lineStart();
            },
            lineEnd: function() {
              _.lineEnd(), k.lineEnd(), S.lineEnd();
            },
            polygonStart: function() {
              _.polygonStart(), k.polygonStart(), S.polygonStart();
            },
            polygonEnd: function() {
              _.polygonEnd(), k.polygonEnd(), S.polygonEnd();
            }
          };
        }, f.precision = function(g) {
          return arguments.length ? (t.precision(g), r.precision(g), o.precision(g), f) : t.precision();
        }, f.scale = function(g) {
          return arguments.length ? (t.scale(g), r.scale(g * 0.35), o.scale(g), f.translate(t.translate())) : t.scale();
        }, f.translate = function(g) {
          if (!arguments.length) return t.translate();
          var _ = t.scale(), k = +g[0], S = +g[1];
          return u = t.translate(g).clipExtent([[k - 0.455 * _, S - 0.238 * _], [k + 0.455 * _, S + 0.238 * _]]).stream(l).point, p = r.translate([k - 0.307 * _, S + 0.201 * _]).clipExtent([[k - 0.425 * _ + et, S + 0.12 * _ + et], [k - 0.214 * _ - et, S + 0.234 * _ - et]]).stream(l).point, c = o.translate([k - 0.205 * _, S + 0.212 * _]).clipExtent([[k - 0.214 * _ + et, S + 0.166 * _ + et], [k - 0.115 * _ - et, S + 0.234 * _ - et]]).stream(l).point, f;
        }, f.scale(1070);
      };
      var gs, bs, Pr = {
        point: Et,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: function() {
          bs = 0, Pr.lineStart = im;
        },
        polygonEnd: function() {
          Pr.lineStart = Pr.lineEnd = Pr.point = Et, gs += D(bs / 2);
        }
      };
      function im() {
        var t, r, o, a;
        Pr.point = function(u, p) {
          Pr.point = l, t = o = u, r = a = p;
        };
        function l(u, p) {
          bs += a * u - o * p, o = u, a = p;
        }
        Pr.lineEnd = function() {
          l(t, r);
        };
      }
      var Ga, Ka, Xa, Qa, sm = {
        point: lm,
        lineStart: Et,
        lineEnd: Et,
        polygonStart: Et,
        polygonEnd: Et
      };
      function lm(t, r) {
        t < Ga && (Ga = t), t > Xa && (Xa = t), r < Ka && (Ka = r), r > Qa && (Qa = r);
      }
      function um() {
        var t = Uu(4.5), r = [], o = {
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
            return t = Uu(f), o;
          },
          result: function() {
            if (r.length) {
              var f = r.join("");
              return r = [], f;
            }
          }
        };
        function a(f, g) {
          r.push("M", f, ",", g, t);
        }
        function l(f, g) {
          r.push("M", f, ",", g), o.point = u;
        }
        function u(f, g) {
          r.push("L", f, ",", g);
        }
        function p() {
          o.point = a;
        }
        function c() {
          r.push("Z");
        }
        return o;
      }
      function Uu(t) {
        return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
      }
      var ur = {
        point: eo,
        lineStart: Bu,
        lineEnd: Hu,
        polygonStart: function() {
          ur.lineStart = cm;
        },
        polygonEnd: function() {
          ur.point = eo, ur.lineStart = Bu, ur.lineEnd = Hu;
        }
      };
      function eo(t, r) {
        Zr += t, to += r, ++Er;
      }
      function Bu() {
        var t, r;
        ur.point = function(a, l) {
          ur.point = o, eo(t = a, r = l);
        };
        function o(a, l) {
          var u = a - t, p = l - r, c = Math.sqrt(u * u + p * p);
          Lr += c * (t + a) / 2, Ar += c * (r + l) / 2, hr += c, eo(t = a, r = l);
        }
      }
      function Hu() {
        ur.point = eo;
      }
      function cm() {
        var t, r, o, a;
        ur.point = function(u, p) {
          ur.point = l, eo(t = o = u, r = a = p);
        };
        function l(u, p) {
          var c = u - o, f = p - a, g = Math.sqrt(c * c + f * f);
          Lr += g * (o + u) / 2, Ar += g * (a + p) / 2, hr += g, g = a * u - o * p, ko += g * (o + u), Eo += g * (a + p), Nr += g * 3, eo(o = u, a = p);
        }
        ur.lineEnd = function() {
          l(t, r);
        };
      }
      function dm(t) {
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
        function a(f, g) {
          t.moveTo(f + r, g), t.arc(f, g, r, 0, de);
        }
        function l(f, g) {
          t.moveTo(f, g), o.point = u;
        }
        function u(f, g) {
          t.lineTo(f, g);
        }
        function p() {
          o.point = a;
        }
        function c() {
          t.closePath();
        }
        return o;
      }
      function Vu(t) {
        var r = 0.5, o = Math.cos(30 * K), a = 16;
        function l(f) {
          return (a ? p : u)(f);
        }
        function u(f) {
          return Yu(f, function(g, _) {
            g = t(g, _), f.point(g[0], g[1]);
          });
        }
        function p(f) {
          var g, _, k, S, P, Y, M, L, I, G, q, H, lt = {
            point: st,
            lineStart: it,
            lineEnd: xt,
            polygonStart: function() {
              f.polygonStart(), lt.lineStart = Ct;
            },
            polygonEnd: function() {
              f.polygonEnd(), lt.lineStart = it;
            }
          };
          function st(zt, ht) {
            zt = t(zt, ht), f.point(zt[0], zt[1]);
          }
          function it() {
            L = NaN, lt.point = nt, f.lineStart();
          }
          function nt(zt, ht) {
            var kt = Jr([zt, ht]), Tt = t(zt, ht);
            c(L, I, M, G, q, H, L = Tt[0], I = Tt[1], M = zt, G = kt[0], q = kt[1], H = kt[2], a, f), f.point(L, I);
          }
          function xt() {
            lt.point = st, f.lineEnd();
          }
          function Ct() {
            it(), lt.point = Vt, lt.lineEnd = Pt;
          }
          function Vt(zt, ht) {
            nt(g = zt, ht), _ = L, k = I, S = G, P = q, Y = H, lt.point = nt;
          }
          function Pt() {
            c(L, I, M, G, q, H, _, k, g, S, P, Y, a, f), lt.lineEnd = xt, xt();
          }
          return lt;
        }
        function c(f, g, _, k, S, P, Y, M, L, I, G, q, H, lt) {
          var st = Y - f, it = M - g, nt = st * st + it * it;
          if (nt > 4 * r && H--) {
            var xt = k + I, Ct = S + G, Vt = P + q, Pt = Math.sqrt(xt * xt + Ct * Ct + Vt * Vt), zt = Math.asin(Vt /= Pt), ht = D(D(Vt) - 1) < et || D(_ - L) < et ? (_ + L) / 2 : Math.atan2(Ct, xt), kt = t(ht, zt), Tt = kt[0], mt = kt[1], Dt = Tt - f, Xt = mt - g, pe = it * Dt - st * Xt;
            (pe * pe / nt > r || D((st * Dt + it * Xt) / nt - 0.5) > 0.3 || k * I + S * G + P * q < o) && (c(f, g, _, k, S, P, Tt, mt, ht, xt /= Pt, Ct /= Pt, Vt, H, lt), lt.point(Tt, mt), c(Tt, mt, ht, xt, Ct, Vt, Y, M, L, I, G, q, H, lt));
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
          return gs = 0, n.geo.stream(f, a(Pr)), gs;
        }, p.centroid = function(f) {
          return Zr = to = Er = Lr = Ar = hr = ko = Eo = Nr = 0, n.geo.stream(f, a(ur)), Nr ? [ko / Nr, Eo / Nr] : hr ? [Lr / hr, Ar / hr] : Er ? [Zr / Er, to / Er] : [NaN, NaN];
        }, p.bounds = function(f) {
          return Xa = Qa = -(Ga = Ka = 1 / 0), n.geo.stream(f, a(sm)), [[Ga, Ka], [Xa, Qa]];
        }, p.projection = function(f) {
          return arguments.length ? (a = (r = f) ? f.stream || pm(f) : yt, c()) : r;
        }, p.context = function(f) {
          return arguments.length ? (l = (o = f) == null ? new um() : new dm(f), typeof t != "function" && l.pointRadius(t), c()) : o;
        }, p.pointRadius = function(f) {
          return arguments.length ? (t = typeof f == "function" ? f : (l.pointRadius(+f), +f), p) : t;
        };
        function c() {
          return u = null, p;
        }
        return p.projection(n.geo.albersUsa()).context(null);
      };
      function pm(t) {
        var r = Vu(function(o, a) {
          return t([o * tt, a * tt]);
        });
        return function(o) {
          return Gu(r(o));
        };
      }
      n.geo.transform = function(t) {
        return {
          stream: function(r) {
            var o = new Wu(r);
            for (var a in t) o[a] = t[a];
            return o;
          }
        };
      };
      function Wu(t) {
        this.stream = t;
      }
      Wu.prototype = {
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
      function Yu(t, r) {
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
      n.geo.projection = $r, n.geo.projectionMutator = ys;
      function $r(t) {
        return ys(function() {
          return t;
        })();
      }
      function ys(t) {
        var r, o, a, l = Vu(function(nt, xt) {
          return nt = r(nt, xt), [nt[0] * u + P, Y - nt[1] * u];
        }), u = 150, p = 480, c = 250, f = 0, g = 0, _ = 0, k = 0, S = 0, P, Y, M = Fu, L = yt, I = null, G = null, q;
        function H(nt) {
          return nt = a(nt[0] * K, nt[1] * K), [nt[0] * u + P, Y - nt[1] * u];
        }
        function lt(nt) {
          return nt = a.invert((nt[0] - P) / u, (Y - nt[1]) / u), nt && [nt[0] * tt, nt[1] * tt];
        }
        H.stream = function(nt) {
          return q && (q.valid = !1), q = Gu(M(o, l(L(nt)))), q.valid = !0, q;
        }, H.clipAngle = function(nt) {
          return arguments.length ? (M = nt == null ? (I = nt, Fu) : am((I = +nt) * K), it()) : I;
        }, H.clipExtent = function(nt) {
          return arguments.length ? (G = nt, L = nt ? zu(nt[0][0], nt[0][1], nt[1][0], nt[1][1]) : yt, it()) : G;
        }, H.scale = function(nt) {
          return arguments.length ? (u = +nt, st()) : u;
        }, H.translate = function(nt) {
          return arguments.length ? (p = +nt[0], c = +nt[1], st()) : [p, c];
        }, H.center = function(nt) {
          return arguments.length ? (f = nt[0] % 360 * K, g = nt[1] % 360 * K, st()) : [f * tt, g * tt];
        }, H.rotate = function(nt) {
          return arguments.length ? (_ = nt[0] % 360 * K, k = nt[1] % 360 * K, S = nt.length > 2 ? nt[2] % 360 * K : 0, st()) : [_ * tt, k * tt, S * tt];
        }, n.rebind(H, l, "precision");
        function st() {
          a = Au(o = _s(_, k, S), r);
          var nt = r(f, g);
          return P = p - nt[0] * u, Y = c + nt[1] * u, it();
        }
        function it() {
          return q && (q.valid = !1, q = null), H;
        }
        return function() {
          return r = t.apply(this, arguments), H.invert = r.invert && lt, st();
        };
      }
      function Gu(t) {
        return Yu(t, function(r, o) {
          t.point(r * K, o * K);
        });
      }
      function Xo(t, r) {
        return [t, r];
      }
      (n.geo.equirectangular = function() {
        return $r(Xo);
      }).raw = Xo.invert = Xo, n.geo.rotation = function(t) {
        t = _s(t[0] % 360 * K, t[1] * K, t.length > 2 ? t[2] * K : 0);
        function r(o) {
          return o = t(o[0] * K, o[1] * K), o[0] *= tt, o[1] *= tt, o;
        }
        return r.invert = function(o) {
          return o = t.invert(o[0] * K, o[1] * K), o[0] *= tt, o[1] *= tt, o;
        }, r;
      };
      function Ku(t, r) {
        return [t > Ot ? t - de : t < -Ot ? t + de : t, r];
      }
      Ku.invert = Xo;
      function _s(t, r, o) {
        return t ? r || o ? Au(Qu(t), Ju(r, o)) : Qu(t) : r || o ? Ju(r, o) : Ku;
      }
      function Xu(t) {
        return function(r, o) {
          return r += t, [r > Ot ? r - de : r < -Ot ? r + de : r, o];
        };
      }
      function Qu(t) {
        var r = Xu(t);
        return r.invert = Xu(-t), r;
      }
      function Ju(t, r) {
        var o = Math.cos(t), a = Math.sin(t), l = Math.cos(r), u = Math.sin(r);
        function p(c, f) {
          var g = Math.cos(f), _ = Math.cos(c) * g, k = Math.sin(c) * g, S = Math.sin(f), P = S * o + _ * a;
          return [Math.atan2(k * l - P * u, _ * o - S * a), we(P * l + k * u)];
        }
        return p.invert = function(c, f) {
          var g = Math.cos(f), _ = Math.cos(c) * g, k = Math.sin(c) * g, S = Math.sin(f), P = S * l - k * u;
          return [Math.atan2(k * l + S * u, _ * o + P * a), we(P * o - _ * a)];
        }, p;
      }
      n.geo.circle = function() {
        var t = [0, 0], r, o = 6, a;
        function l() {
          var u = typeof t == "function" ? t.apply(this, arguments) : t, p = _s(-u[0] * K, -u[1] * K, 0).invert, c = [];
          return a(null, null, 1, {
            point: function(f, g) {
              c.push(f = p(f, g)), f[0] *= tt, f[1] *= tt;
            }
          }), {
            type: "Polygon",
            coordinates: [c]
          };
        }
        return l.origin = function(u) {
          return arguments.length ? (t = u, l) : t;
        }, l.angle = function(u) {
          return arguments.length ? (a = vs((r = +u) * K, o * K), l) : r;
        }, l.precision = function(u) {
          return arguments.length ? (a = vs(r * K, (o = +u) * K), l) : o;
        }, l.angle(90);
      };
      function vs(t, r) {
        var o = Math.cos(t), a = Math.sin(t);
        return function(l, u, p, c) {
          var f = p * r;
          l != null ? (l = Zu(o, l), u = Zu(o, u), (p > 0 ? l < u : l > u) && (l += p * de)) : (l = t + p * de, u = t - 0.5 * f);
          for (var g, _ = l; p > 0 ? _ > u : _ < u; _ -= f)
            c.point((g = Ba([o, -a * Math.cos(_), -a * Math.sin(_)]))[0], g[1]);
        };
      }
      function Zu(t, r) {
        var o = Jr(r);
        o[0] -= t, Ua(o);
        var a = oe(-o[1]);
        return ((-o[2] < 0 ? -a : a) + 2 * Math.PI - et) % (2 * Math.PI);
      }
      n.geo.distance = function(t, r) {
        var o = (r[0] - t[0]) * K, a = t[1] * K, l = r[1] * K, u = Math.sin(o), p = Math.cos(o), c = Math.sin(a), f = Math.cos(a), g = Math.sin(l), _ = Math.cos(l), k;
        return Math.atan2(Math.sqrt((k = _ * u) * k + (k = f * g - c * _ * p) * k), c * g + f * _ * p);
      }, n.geo.graticule = function() {
        var t, r, o, a, l, u, p, c, f = 10, g = f, _ = 90, k = 360, S, P, Y, M, L = 2.5;
        function I() {
          return {
            type: "MultiLineString",
            coordinates: G()
          };
        }
        function G() {
          return n.range(Math.ceil(a / _) * _, o, _).map(Y).concat(n.range(Math.ceil(c / k) * k, p, k).map(M)).concat(n.range(Math.ceil(r / f) * f, t, f).filter(function(q) {
            return D(q % _) > et;
          }).map(S)).concat(n.range(Math.ceil(u / g) * g, l, g).filter(function(q) {
            return D(q % k) > et;
          }).map(P));
        }
        return I.lines = function() {
          return G().map(function(q) {
            return {
              type: "LineString",
              coordinates: q
            };
          });
        }, I.outline = function() {
          return {
            type: "Polygon",
            coordinates: [Y(a).concat(M(p).slice(1), Y(o).reverse().slice(1), M(c).reverse().slice(1))]
          };
        }, I.extent = function(q) {
          return arguments.length ? I.majorExtent(q).minorExtent(q) : I.minorExtent();
        }, I.majorExtent = function(q) {
          return arguments.length ? (a = +q[0][0], o = +q[1][0], c = +q[0][1], p = +q[1][1], a > o && (q = a, a = o, o = q), c > p && (q = c, c = p, p = q), I.precision(L)) : [[a, c], [o, p]];
        }, I.minorExtent = function(q) {
          return arguments.length ? (r = +q[0][0], t = +q[1][0], u = +q[0][1], l = +q[1][1], r > t && (q = r, r = t, t = q), u > l && (q = u, u = l, l = q), I.precision(L)) : [[r, u], [t, l]];
        }, I.step = function(q) {
          return arguments.length ? I.majorStep(q).minorStep(q) : I.minorStep();
        }, I.majorStep = function(q) {
          return arguments.length ? (_ = +q[0], k = +q[1], I) : [_, k];
        }, I.minorStep = function(q) {
          return arguments.length ? (f = +q[0], g = +q[1], I) : [f, g];
        }, I.precision = function(q) {
          return arguments.length ? (L = +q, S = tc(u, l, 90), P = ec(r, t, L), Y = tc(c, p, 90), M = ec(a, o, L), I) : L;
        }, I.majorExtent([[-180, -90 + et], [180, 90 - et]]).minorExtent([[-180, -80 - et], [180, 80 + et]]);
      };
      function tc(t, r, o) {
        var a = n.range(t, r - et, o).concat(r);
        return function(l) {
          return a.map(function(u) {
            return [l, u];
          });
        };
      }
      function ec(t, r, o) {
        var a = n.range(t, r - et, o).concat(r);
        return function(l) {
          return a.map(function(u) {
            return [u, l];
          });
        };
      }
      function ws(t) {
        return t.source;
      }
      function xs(t) {
        return t.target;
      }
      n.geo.greatArc = function() {
        var t = ws, r, o = xs, a;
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
        return fm(t[0] * K, t[1] * K, r[0] * K, r[1] * K);
      };
      function fm(t, r, o, a) {
        var l = Math.cos(r), u = Math.sin(r), p = Math.cos(a), c = Math.sin(a), f = l * Math.cos(t), g = l * Math.sin(t), _ = p * Math.cos(o), k = p * Math.sin(o), S = 2 * Math.asin(Math.sqrt(je(a - r) + l * p * je(o - t))), P = 1 / Math.sin(S), Y = S ? function(M) {
          var L = Math.sin(M *= S) * P, I = Math.sin(S - M) * P, G = I * f + L * _, q = I * g + L * k, H = I * u + L * c;
          return [Math.atan2(q, G) * tt, Math.atan2(H, Math.sqrt(G * G + q * q)) * tt];
        } : function() {
          return [t * tt, r * tt];
        };
        return Y.distance = S, Y;
      }
      n.geo.length = function(t) {
        return ks = 0, n.geo.stream(t, So), ks;
      };
      var ks, So = {
        sphere: Et,
        point: Et,
        lineStart: hm,
        lineEnd: Et,
        polygonStart: Et,
        polygonEnd: Et
      };
      function hm() {
        var t, r, o;
        So.point = function(l, u) {
          t = l * K, r = Math.sin(u *= K), o = Math.cos(u), So.point = a;
        }, So.lineEnd = function() {
          So.point = So.lineEnd = Et;
        };
        function a(l, u) {
          var p = Math.sin(u *= K), c = Math.cos(u), f = D((l *= K) - t), g = Math.cos(f);
          ks += Math.atan2(Math.sqrt((f = c * Math.sin(f)) * f + (f = o * p - r * c * g) * f), r * p + o * c * g), t = l, r = p, o = c;
        }
      }
      function Qo(t, r) {
        function o(a, l) {
          var u = Math.cos(a), p = Math.cos(l), c = t(u * p);
          return [c * p * Math.sin(a), c * Math.sin(l)];
        }
        return o.invert = function(a, l) {
          var u = Math.sqrt(a * a + l * l), p = r(u), c = Math.sin(p), f = Math.cos(p);
          return [Math.atan2(a * c, u * f), Math.asin(u && l * c / u)];
        }, o;
      }
      var nc = Qo(function(t) {
        return Math.sqrt(2 / (1 + t));
      }, function(t) {
        return 2 * Math.asin(t / 2);
      });
      (n.geo.azimuthalEqualArea = function() {
        return $r(nc);
      }).raw = nc;
      var rc = Qo(function(t) {
        var r = Math.acos(t);
        return r && r / Math.sin(r);
      }, yt);
      (n.geo.azimuthalEquidistant = function() {
        return $r(rc);
      }).raw = rc;
      function oc(t, r) {
        var o = Math.cos(t), a = function(c) {
          return Math.tan(Ot / 4 + c / 2);
        }, l = t === r ? Math.sin(t) : Math.log(o / Math.cos(r)) / Math.log(a(r) / a(t)), u = o * Math.pow(a(t), l) / l;
        if (!l) return Ja;
        function p(c, f) {
          u > 0 ? f < -ft + et && (f = -ft + et) : f > ft - et && (f = ft - et);
          var g = u / Math.pow(a(f), l);
          return [g * Math.sin(l * c), u - g * Math.cos(l * c)];
        }
        return p.invert = function(c, f) {
          var g = u - f, _ = Ht(l) * Math.sqrt(c * c + g * g);
          return [Math.atan2(c, g) / l, 2 * Math.atan(Math.pow(u / _, 1 / l)) - ft];
        }, p;
      }
      (n.geo.conicConformal = function() {
        return ms(oc);
      }).raw = oc;
      function ac(t, r) {
        var o = Math.cos(t), a = t === r ? Math.sin(t) : (o - Math.cos(r)) / (r - t), l = o / a + t;
        if (D(a) < et) return Xo;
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
        return ms(ac);
      }).raw = ac;
      var ic = Qo(function(t) {
        return 1 / t;
      }, Math.atan);
      (n.geo.gnomonic = function() {
        return $r(ic);
      }).raw = ic;
      function Ja(t, r) {
        return [t, Math.log(Math.tan(Ot / 4 + r / 2))];
      }
      Ja.invert = function(t, r) {
        return [t, 2 * Math.atan(Math.exp(r)) - ft];
      };
      function sc(t) {
        var r = $r(t), o = r.scale, a = r.translate, l = r.clipExtent, u;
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
              var f = Ot * o(), g = a();
              l([[g[0] - f, g[1] - f], [g[0] + f, g[1] + f]]);
            }
          } else u && (c = null);
          return c;
        }, r.clipExtent(null);
      }
      (n.geo.mercator = function() {
        return sc(Ja);
      }).raw = Ja;
      var lc = Qo(function() {
        return 1;
      }, Math.asin);
      (n.geo.orthographic = function() {
        return $r(lc);
      }).raw = lc;
      var uc = Qo(function(t) {
        return 1 / (1 + t);
      }, function(t) {
        return 2 * Math.atan(t);
      });
      (n.geo.stereographic = function() {
        return $r(uc);
      }).raw = uc;
      function Es(t, r) {
        return [Math.log(Math.tan(Ot / 4 + r / 2)), -t];
      }
      Es.invert = function(t, r) {
        return [-r, 2 * Math.atan(Math.exp(t)) - ft];
      }, (n.geo.transverseMercator = function() {
        var t = sc(Es), r = t.center, o = t.rotate;
        return t.center = function(a) {
          return a ? r([-a[1], a[0]]) : (a = r(), [a[1], -a[0]]);
        }, t.rotate = function(a) {
          return a ? o([a[0], a[1], a.length > 2 ? a[2] + 90 : 90]) : (a = o(), [a[0], a[1], a[2] - 90]);
        }, o([0, 0, 90]);
      }).raw = Es, n.geom = {};
      function Co(t) {
        return t[0];
      }
      function Jo(t) {
        return t[1];
      }
      n.geom.hull = function(t) {
        var r = Co, o = Jo;
        if (arguments.length) return a(t);
        function a(l) {
          if (l.length < 3) return [];
          var u = ze(r), p = ze(o), c, f = l.length, g = [], _ = [];
          for (c = 0; c < f; c++)
            g.push([+u.call(this, l[c], c), +p.call(this, l[c], c), c]);
          for (g.sort(mm), c = 0; c < f; c++) _.push([g[c][0], -g[c][1]]);
          var k = cc(g), S = cc(_), P = S[0] === k[0], Y = S[S.length - 1] === k[k.length - 1], M = [];
          for (c = k.length - 1; c >= 0; --c) M.push(l[g[k[c]][2]]);
          for (c = +P; c < S.length - Y; ++c) M.push(l[g[S[c]][2]]);
          return M;
        }
        return a.x = function(l) {
          return arguments.length ? (r = l, a) : r;
        }, a.y = function(l) {
          return arguments.length ? (o = l, a) : o;
        }, a;
      };
      function cc(t) {
        for (var r = t.length, o = [0, 1], a = 2, l = 2; l < r; l++) {
          for (; a > 1 && Kt(t[o[a - 2]], t[o[a - 1]], t[l]) <= 0; ) --a;
          o[a++] = l;
        }
        return o.slice(0, a);
      }
      function mm(t, r) {
        return t[0] - r[0] || t[1] - r[1];
      }
      n.geom.polygon = function(t) {
        return le(t, Za), t;
      };
      var Za = n.geom.polygon.prototype = [];
      Za.area = function() {
        for (var t = -1, r = this.length, o, a = this[r - 1], l = 0; ++t < r; )
          o = a, a = this[t], l += o[1] * a[0] - o[0] * a[1];
        return l * 0.5;
      }, Za.centroid = function(t) {
        var r = -1, o = this.length, a = 0, l = 0, u, p = this[o - 1], c;
        for (arguments.length || (t = -1 / (6 * this.area())); ++r < o; )
          u = p, p = this[r], c = u[0] * p[1] - p[0] * u[1], a += (u[0] + p[0]) * c, l += (u[1] + p[1]) * c;
        return [a * t, l * t];
      }, Za.clip = function(t) {
        for (var r, o = dc(t), a = -1, l = this.length - dc(this), u, p, c = this[l - 1], f, g, _; ++a < l; ) {
          for (r = t.slice(), t.length = 0, f = this[a], g = r[(p = r.length - o) - 1], u = -1; ++u < p; )
            _ = r[u], Ss(_, c, f) ? (Ss(g, c, f) || t.push(Cs(g, _, c, f)), t.push(_)) : Ss(g, c, f) && t.push(Cs(g, _, c, f)), g = _;
          o && t.push(t[0]), c = f;
        }
        return t;
      };
      function Ss(t, r, o) {
        return (o[0] - r[0]) * (t[1] - r[1]) < (o[1] - r[1]) * (t[0] - r[0]);
      }
      function Cs(t, r, o, a) {
        var l = t[0], u = o[0], p = r[0] - l, c = a[0] - u, f = t[1], g = o[1], _ = r[1] - f, k = a[1] - g, S = (c * (f - g) - k * (l - u)) / (k * p - c * _);
        return [l + S * p, f + S * _];
      }
      function dc(t) {
        var r = t[0], o = t[t.length - 1];
        return !(r[0] - o[0] || r[1] - o[1]);
      }
      var Oo, no, Do, pc = [], Os, Zo, fc = [];
      function gm() {
        ni(this), this.edge = this.site = this.circle = null;
      }
      function hc(t) {
        var r = pc.pop() || new gm();
        return r.site = t, r;
      }
      function Ds(t) {
        Ro(t), Do.remove(t), pc.push(t), ni(t);
      }
      function bm(t) {
        var r = t.circle, o = r.x, a = r.cy, l = {
          x: o,
          y: a
        }, u = t.P, p = t.N, c = [t];
        Ds(t);
        for (var f = u; f.circle && D(o - f.circle.x) < et && D(a - f.circle.cy) < et; )
          u = f.P, c.unshift(f), Ds(f), f = u;
        c.unshift(f), Ro(f);
        for (var g = p; g.circle && D(o - g.circle.x) < et && D(a - g.circle.cy) < et; )
          p = g.N, c.push(g), Ds(g), g = p;
        c.push(g), Ro(g);
        var _ = c.length, k;
        for (k = 1; k < _; ++k)
          g = c[k], f = c[k - 1], ti(g.edge, f.site, g.site, l);
        f = c[0], g = c[_ - 1], g.edge = ta(f.site, g.site, null, l), Mo(f), Mo(g);
      }
      function ym(t) {
        for (var r = t.x, o = t.y, a, l, u, p, c = Do._; c; )
          if (u = mc(c, o) - r, u > et) c = c.L;
          else if (p = r - _m(c, o), p > et) {
            if (!c.R) {
              a = c;
              break;
            }
            c = c.R;
          } else {
            u > -et ? (a = c.P, l = c) : p > -et ? (a = c, l = c.N) : a = l = c;
            break;
          }
        var f = hc(t);
        if (Do.insert(a, f), !(!a && !l)) {
          if (a === l) {
            Ro(a), l = hc(a.site), Do.insert(f, l), f.edge = l.edge = ta(a.site, f.site), Mo(a), Mo(l);
            return;
          }
          if (!l) {
            f.edge = ta(a.site, f.site);
            return;
          }
          Ro(a), Ro(l);
          var g = a.site, _ = g.x, k = g.y, S = t.x - _, P = t.y - k, Y = l.site, M = Y.x - _, L = Y.y - k, I = 2 * (S * L - P * M), G = S * S + P * P, q = M * M + L * L, H = {
            x: (L * G - P * q) / I + _,
            y: (S * q - M * G) / I + k
          };
          ti(l.edge, g, Y, H), f.edge = ta(g, t, null, H), l.edge = ta(t, Y, null, H), Mo(a), Mo(l);
        }
      }
      function mc(t, r) {
        var o = t.site, a = o.x, l = o.y, u = l - r;
        if (!u) return a;
        var p = t.P;
        if (!p) return -1 / 0;
        o = p.site;
        var c = o.x, f = o.y, g = f - r;
        if (!g) return c;
        var _ = c - a, k = 1 / u - 1 / g, S = _ / g;
        return k ? (-S + Math.sqrt(S * S - 2 * k * (_ * _ / (-2 * g) - f + g / 2 + l - u / 2))) / k + a : (a + c) / 2;
      }
      function _m(t, r) {
        var o = t.N;
        if (o) return mc(o, r);
        var a = t.site;
        return a.y === r ? a.x : 1 / 0;
      }
      function gc(t) {
        this.site = t, this.edges = [];
      }
      gc.prototype.prepare = function() {
        for (var t = this.edges, r = t.length, o; r--; )
          o = t[r].edge, (!o.b || !o.a) && t.splice(r, 1);
        return t.sort(bc), t.length;
      };
      function vm(t) {
        for (var r = t[0][0], o = t[1][0], a = t[0][1], l = t[1][1], u, p, c, f, g = no, _ = g.length, k, S, P, Y, M, L; _--; )
          if (k = g[_], !(!k || !k.prepare()))
            for (P = k.edges, Y = P.length, S = 0; S < Y; )
              L = P[S].end(), c = L.x, f = L.y, M = P[++S % Y].start(), u = M.x, p = M.y, (D(c - u) > et || D(f - p) > et) && (P.splice(S, 0, new ei(Em(k.site, L, D(c - r) < et && l - f > et ? {
                x: r,
                y: D(u - r) < et ? p : l
              } : D(f - l) < et && o - c > et ? {
                x: D(p - l) < et ? u : o,
                y: l
              } : D(c - o) < et && f - a > et ? {
                x: o,
                y: D(u - o) < et ? p : a
              } : D(f - a) < et && c - r > et ? {
                x: D(p - a) < et ? u : r,
                y: a
              } : null), k.site, null)), ++Y);
      }
      function bc(t, r) {
        return r.angle - t.angle;
      }
      function wm() {
        ni(this), this.x = this.y = this.arc = this.site = this.cy = null;
      }
      function Mo(t) {
        var r = t.P, o = t.N;
        if (!(!r || !o)) {
          var a = r.site, l = t.site, u = o.site;
          if (a !== u) {
            var p = l.x, c = l.y, f = a.x - p, g = a.y - c, _ = u.x - p, L = u.y - c, k = 2 * (f * L - g * _);
            if (!(k >= -Yt)) {
              var S = f * f + g * g, P = _ * _ + L * L, Y = (L * S - g * P) / k, M = (f * P - _ * S) / k, L = M + c, I = fc.pop() || new wm();
              I.arc = t, I.site = l, I.x = Y + p, I.y = L + Math.sqrt(Y * Y + M * M), I.cy = L, t.circle = I;
              for (var G = null, q = Zo._; q; )
                if (I.y < q.y || I.y === q.y && I.x <= q.x)
                  if (q.L) q = q.L;
                  else {
                    G = q.P;
                    break;
                  }
                else if (q.R) q = q.R;
                else {
                  G = q;
                  break;
                }
              Zo.insert(G, I), G || (Os = I);
            }
          }
        }
      }
      function Ro(t) {
        var r = t.circle;
        r && (r.P || (Os = r.N), Zo.remove(r), fc.push(r), ni(r), t.circle = null);
      }
      function xm(t) {
        for (var r = Oo, o = qu(t[0][0], t[0][1], t[1][0], t[1][1]), a = r.length, l; a--; )
          l = r[a], (!km(l, t) || !o(l) || D(l.a.x - l.b.x) < et && D(l.a.y - l.b.y) < et) && (l.a = l.b = null, r.splice(a, 1));
      }
      function km(t, r) {
        var o = t.b;
        if (o) return !0;
        var a = t.a, l = r[0][0], u = r[1][0], p = r[0][1], c = r[1][1], f = t.l, g = t.r, _ = f.x, k = f.y, S = g.x, P = g.y, Y = (_ + S) / 2, M = (k + P) / 2, L, I;
        if (P === k) {
          if (Y < l || Y >= u) return;
          if (_ > S) {
            if (!a) a = {
              x: Y,
              y: p
            };
            else if (a.y >= c) return;
            o = {
              x: Y,
              y: c
            };
          } else {
            if (!a) a = {
              x: Y,
              y: c
            };
            else if (a.y < p) return;
            o = {
              x: Y,
              y: p
            };
          }
        } else if (L = (_ - S) / (P - k), I = M - L * Y, L < -1 || L > 1)
          if (_ > S) {
            if (!a) a = {
              x: (p - I) / L,
              y: p
            };
            else if (a.y >= c) return;
            o = {
              x: (c - I) / L,
              y: c
            };
          } else {
            if (!a) a = {
              x: (c - I) / L,
              y: c
            };
            else if (a.y < p) return;
            o = {
              x: (p - I) / L,
              y: p
            };
          }
        else if (k < P) {
          if (!a) a = {
            x: l,
            y: L * l + I
          };
          else if (a.x >= u) return;
          o = {
            x: u,
            y: L * u + I
          };
        } else {
          if (!a) a = {
            x: u,
            y: L * u + I
          };
          else if (a.x < l) return;
          o = {
            x: l,
            y: L * l + I
          };
        }
        return t.a = a, t.b = o, !0;
      }
      function yc(t, r) {
        this.l = t, this.r = r, this.a = this.b = null;
      }
      function ta(t, r, o, a) {
        var l = new yc(t, r);
        return Oo.push(l), o && ti(l, t, r, o), a && ti(l, r, t, a), no[t.i].edges.push(new ei(l, t, r)), no[r.i].edges.push(new ei(l, r, t)), l;
      }
      function Em(t, r, o) {
        var a = new yc(t, null);
        return a.a = r, a.b = o, Oo.push(a), a;
      }
      function ti(t, r, o, a) {
        !t.a && !t.b ? (t.a = a, t.l = r, t.r = o) : t.l === o ? t.b = a : t.a = a;
      }
      function ei(t, r, o) {
        var a = t.a, l = t.b;
        this.edge = t, this.site = r, this.angle = o ? Math.atan2(o.y - r.y, o.x - r.x) : t.l === r ? Math.atan2(l.x - a.x, a.y - l.y) : Math.atan2(a.x - l.x, l.y - a.y);
      }
      ei.prototype = {
        start: function() {
          return this.edge.l === this.site ? this.edge.a : this.edge.b;
        },
        end: function() {
          return this.edge.l === this.site ? this.edge.b : this.edge.a;
        }
      };
      function Ms() {
        this._ = null;
      }
      function ni(t) {
        t.U = t.C = t.L = t.R = t.P = t.N = null;
      }
      Ms.prototype = {
        insert: function(t, r) {
          var o, a, l;
          if (t) {
            if (r.P = t, r.N = t.N, t.N && (t.N.P = r), t.N = r, t.R) {
              for (t = t.R; t.L; ) t = t.L;
              t.L = r;
            } else
              t.R = r;
            o = t;
          } else this._ ? (t = _c(this._), r.P = null, r.N = t, t.P = t.L = r, o = t) : (r.P = r.N = null, this._ = r, o = null);
          for (r.L = r.R = null, r.U = o, r.C = !0, t = r; o && o.C; )
            a = o.U, o === a.L ? (l = a.R, l && l.C ? (o.C = l.C = !1, a.C = !0, t = a) : (t === o.R && (ea(this, o), t = o, o = t.U), o.C = !1, a.C = !0, na(this, a))) : (l = a.L, l && l.C ? (o.C = l.C = !1, a.C = !0, t = a) : (t === o.L && (na(this, o), t = o, o = t.U), o.C = !1, a.C = !0, ea(this, a))), o = t.U;
          this._.C = !1;
        },
        remove: function(t) {
          t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
          var r = t.U, o, a = t.L, l = t.R, u, p;
          if (a ? l ? u = _c(l) : u = a : u = l, r ? r.L === t ? r.L = u : r.R = u : this._ = u, a && l ? (p = u.C, u.C = t.C, u.L = a, a.U = u, u !== l ? (r = u.U, u.U = t.U, t = u.R, r.L = t, u.R = l, l.U = u) : (u.U = r, r = u, t = u.R)) : (p = t.C, t = u), t && (t.U = r), !p) {
            if (t && t.C) {
              t.C = !1;
              return;
            }
            do {
              if (t === this._) break;
              if (t === r.L) {
                if (o = r.R, o.C && (o.C = !1, r.C = !0, ea(this, r), o = r.R), o.L && o.L.C || o.R && o.R.C) {
                  (!o.R || !o.R.C) && (o.L.C = !1, o.C = !0, na(this, o), o = r.R), o.C = r.C, r.C = o.R.C = !1, ea(this, r), t = this._;
                  break;
                }
              } else if (o = r.L, o.C && (o.C = !1, r.C = !0, na(this, r), o = r.L), o.L && o.L.C || o.R && o.R.C) {
                (!o.L || !o.L.C) && (o.R.C = !1, o.C = !0, ea(this, o), o = r.L), o.C = r.C, r.C = o.L.C = !1, na(this, r), t = this._;
                break;
              }
              o.C = !0, t = r, r = r.U;
            } while (!t.C);
            t && (t.C = !1);
          }
        }
      };
      function ea(t, r) {
        var o = r, a = r.R, l = o.U;
        l ? l.L === o ? l.L = a : l.R = a : t._ = a, a.U = l, o.U = a, o.R = a.L, o.R && (o.R.U = o), a.L = o;
      }
      function na(t, r) {
        var o = r, a = r.L, l = o.U;
        l ? l.L === o ? l.L = a : l.R = a : t._ = a, a.U = l, o.U = a, o.L = a.R, o.L && (o.L.U = o), a.R = o;
      }
      function _c(t) {
        for (; t.L; ) t = t.L;
        return t;
      }
      function Rs(t, r) {
        var o = t.sort(Sm).pop(), a, l, u;
        for (Oo = [], no = new Array(t.length), Do = new Ms(), Zo = new Ms(); ; )
          if (u = Os, o && (!u || o.y < u.y || o.y === u.y && o.x < u.x))
            (o.x !== a || o.y !== l) && (no[o.i] = new gc(o), ym(o), a = o.x, l = o.y), o = t.pop();
          else if (u)
            bm(u.arc);
          else
            break;
        r && (xm(r), vm(r));
        var p = {
          cells: no,
          edges: Oo
        };
        return Do = Zo = Oo = no = null, p;
      }
      function Sm(t, r) {
        return r.y - t.y || r.x - t.x;
      }
      n.geom.voronoi = function(t) {
        var r = Co, o = Jo, a = r, l = o, u = ri;
        if (t) return p(t);
        function p(f) {
          var g = new Array(f.length), _ = u[0][0], k = u[0][1], S = u[1][0], P = u[1][1];
          return Rs(c(f), u).cells.forEach(function(Y, M) {
            var L = Y.edges, I = Y.site, G = g[M] = L.length ? L.map(function(q) {
              var H = q.start();
              return [H.x, H.y];
            }) : I.x >= _ && I.x <= S && I.y >= k && I.y <= P ? [[_, P], [S, P], [S, k], [_, k]] : [];
            G.point = f[M];
          }), g;
        }
        function c(f) {
          return f.map(function(g, _) {
            return {
              x: Math.round(a(g, _) / et) * et,
              y: Math.round(l(g, _) / et) * et,
              i: _
            };
          });
        }
        return p.links = function(f) {
          return Rs(c(f)).edges.filter(function(g) {
            return g.l && g.r;
          }).map(function(g) {
            return {
              source: f[g.l.i],
              target: f[g.r.i]
            };
          });
        }, p.triangles = function(f) {
          var g = [];
          return Rs(c(f)).cells.forEach(function(_, k) {
            for (var S = _.site, P = _.edges.sort(bc), Y = -1, M = P.length, L, I = P[M - 1].edge, G = I.l === S ? I.r : I.l; ++Y < M; )
              L = G, I = P[Y].edge, G = I.l === S ? I.r : I.l, k < L.i && k < G.i && Cm(S, L, G) < 0 && g.push([f[k], f[L.i], f[G.i]]);
          }), g;
        }, p.x = function(f) {
          return arguments.length ? (a = ze(r = f), p) : r;
        }, p.y = function(f) {
          return arguments.length ? (l = ze(o = f), p) : o;
        }, p.clipExtent = function(f) {
          return arguments.length ? (u = f ?? ri, p) : u === ri ? null : u;
        }, p.size = function(f) {
          return arguments.length ? p.clipExtent(f && [[0, 0], f]) : u === ri ? null : u && u[1];
        }, p;
      };
      var ri = [[-1e6, -1e6], [1e6, 1e6]];
      function Cm(t, r, o) {
        return (t.x - o.x) * (r.y - t.y) - (t.x - r.x) * (o.y - t.y);
      }
      n.geom.delaunay = function(t) {
        return n.geom.voronoi().triangles(t);
      }, n.geom.quadtree = function(t, r, o, a, l) {
        var u = Co, p = Jo, c;
        if (c = arguments.length)
          return u = Om, p = Dm, c === 3 && (l = o, a = r, o = r = 0), f(t);
        function f(g) {
          var _, k = ze(u), S = ze(p), P, Y, M, L, I, G, q, H;
          if (r != null)
            I = r, G = o, q = a, H = l;
          else if (q = H = -(I = G = 1 / 0), P = [], Y = [], L = g.length, c) for (M = 0; M < L; ++M)
            _ = g[M], _.x < I && (I = _.x), _.y < G && (G = _.y), _.x > q && (q = _.x), _.y > H && (H = _.y), P.push(_.x), Y.push(_.y);
          else for (M = 0; M < L; ++M) {
            var lt = +k(_ = g[M], M), st = +S(_, M);
            lt < I && (I = lt), st < G && (G = st), lt > q && (q = lt), st > H && (H = st), P.push(lt), Y.push(st);
          }
          var it = q - I, nt = H - G;
          it > nt ? H = G + it : q = I + nt;
          function xt(Pt, zt, ht, kt, Tt, mt, Dt, Xt) {
            if (!(isNaN(ht) || isNaN(kt)))
              if (Pt.leaf) {
                var pe = Pt.x, _e = Pt.y;
                if (pe != null)
                  if (D(pe - ht) + D(_e - kt) < 0.01)
                    Ct(Pt, zt, ht, kt, Tt, mt, Dt, Xt);
                  else {
                    var Ae = Pt.point;
                    Pt.x = Pt.y = Pt.point = null, Ct(Pt, Ae, pe, _e, Tt, mt, Dt, Xt), Ct(Pt, zt, ht, kt, Tt, mt, Dt, Xt);
                  }
                else
                  Pt.x = ht, Pt.y = kt, Pt.point = zt;
              } else
                Ct(Pt, zt, ht, kt, Tt, mt, Dt, Xt);
          }
          function Ct(Pt, zt, ht, kt, Tt, mt, Dt, Xt) {
            var pe = (Tt + Dt) * 0.5, _e = (mt + Xt) * 0.5, Ae = ht >= pe, Be = kt >= _e, Mn = Be << 1 | Ae;
            Pt.leaf = !1, Pt = Pt.nodes[Mn] || (Pt.nodes[Mn] = vc()), Ae ? Tt = pe : Dt = pe, Be ? mt = _e : Xt = _e, xt(Pt, zt, ht, kt, Tt, mt, Dt, Xt);
          }
          var Vt = vc();
          if (Vt.add = function(Pt) {
            xt(Vt, Pt, +k(Pt, ++M), +S(Pt, M), I, G, q, H);
          }, Vt.visit = function(Pt) {
            ra(Pt, Vt, I, G, q, H);
          }, Vt.find = function(Pt) {
            return Mm(Vt, Pt[0], Pt[1], I, G, q, H);
          }, M = -1, r == null) {
            for (; ++M < L; )
              xt(Vt, g[M], P[M], Y[M], I, G, q, H);
            --M;
          } else g.forEach(Vt.add);
          return P = Y = g = _ = null, Vt;
        }
        return f.x = function(g) {
          return arguments.length ? (u = g, f) : u;
        }, f.y = function(g) {
          return arguments.length ? (p = g, f) : p;
        }, f.extent = function(g) {
          return arguments.length ? (g == null ? r = o = a = l = null : (r = +g[0][0], o = +g[0][1], a = +g[1][0], l = +g[1][1]), f) : r == null ? null : [[r, o], [a, l]];
        }, f.size = function(g) {
          return arguments.length ? (g == null ? r = o = a = l = null : (r = o = 0, a = +g[0], l = +g[1]), f) : r == null ? null : [a - r, l - o];
        }, f;
      };
      function Om(t) {
        return t.x;
      }
      function Dm(t) {
        return t.y;
      }
      function vc() {
        return {
          leaf: !0,
          nodes: [],
          point: null,
          x: null,
          y: null
        };
      }
      function ra(t, r, o, a, l, u) {
        if (!t(r, o, a, l, u)) {
          var p = (o + l) * 0.5, c = (a + u) * 0.5, f = r.nodes;
          f[0] && ra(t, f[0], o, a, p, c), f[1] && ra(t, f[1], p, a, l, c), f[2] && ra(t, f[2], o, c, p, u), f[3] && ra(t, f[3], p, c, l, u);
        }
      }
      function Mm(t, r, o, a, l, u, p) {
        var c = 1 / 0, f;
        return (function g(_, k, S, P, Y) {
          if (!(k > u || S > p || P < a || Y < l)) {
            if (M = _.point) {
              var M, L = r - _.x, I = o - _.y, G = L * L + I * I;
              if (G < c) {
                var q = Math.sqrt(c = G);
                a = r - q, l = o - q, u = r + q, p = o + q, f = M;
              }
            }
            for (var H = _.nodes, lt = (k + P) * 0.5, st = (S + Y) * 0.5, it = r >= lt, nt = o >= st, xt = nt << 1 | it, Ct = xt + 4; xt < Ct; ++xt)
              if (_ = H[xt & 3]) switch (xt & 3) {
                case 0:
                  g(_, k, S, lt, st);
                  break;
                case 1:
                  g(_, lt, S, P, st);
                  break;
                case 2:
                  g(_, k, st, lt, Y);
                  break;
                case 3:
                  g(_, lt, st, P, Y);
                  break;
              }
          }
        })(t, a, l, u, p), f;
      }
      n.interpolateRgb = Ts;
      function Ts(t, r) {
        t = n.rgb(t), r = n.rgb(r);
        var o = t.r, a = t.g, l = t.b, u = r.r - o, p = r.g - a, c = r.b - l;
        return function(f) {
          return "#" + wo(Math.round(o + u * f)) + wo(Math.round(a + p * f)) + wo(Math.round(l + c * f));
        };
      }
      n.interpolateObject = wc;
      function wc(t, r) {
        var o = {}, a = {}, l;
        for (l in t)
          l in r ? o[l] = ro(t[l], r[l]) : a[l] = t[l];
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
      n.interpolateString = xc;
      function xc(t, r) {
        var o = Ls.lastIndex = As.lastIndex = 0, a, l, u, p = -1, c = [], f = [];
        for (t = t + "", r = r + ""; (a = Ls.exec(t)) && (l = As.exec(r)); )
          (u = l.index) > o && (u = r.slice(o, u), c[p] ? c[p] += u : c[++p] = u), (a = a[0]) === (l = l[0]) ? c[p] ? c[p] += l : c[++p] = l : (c[++p] = null, f.push({
            i: p,
            x: Sr(a, l)
          })), o = As.lastIndex;
        return o < r.length && (u = r.slice(o), c[p] ? c[p] += u : c[++p] = u), c.length < 2 ? f[0] ? (r = f[0].x, function(g) {
          return r(g) + "";
        }) : function() {
          return r;
        } : (r = f.length, function(g) {
          for (var _ = 0, k; _ < r; ++_) c[(k = f[_]).i] = k.x(g);
          return c.join("");
        });
      }
      var Ls = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, As = new RegExp(Ls.source, "g");
      n.interpolate = ro;
      function ro(t, r) {
        for (var o = n.interpolators.length, a; --o >= 0 && !(a = n.interpolators[o](t, r)); ) ;
        return a;
      }
      n.interpolators = [function(t, r) {
        var o = typeof r;
        return (o === "string" ? Oa.has(r.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(r) ? Ts : xc : r instanceof Te ? Ts : Array.isArray(r) ? oi : o === "object" && isNaN(r) ? wc : Sr)(t, r);
      }], n.interpolateArray = oi;
      function oi(t, r) {
        var o = [], a = [], l = t.length, u = r.length, p = Math.min(t.length, r.length), c;
        for (c = 0; c < p; ++c) o.push(ro(t[c], r[c]));
        for (; c < l; ++c) a[c] = t[c];
        for (; c < u; ++c) a[c] = r[c];
        return function(f) {
          for (c = 0; c < p; ++c) a[c] = o[c](f);
          return a;
        };
      }
      var kc = function() {
        return yt;
      }, Rm = n.map({
        linear: kc,
        poly: $m,
        quad: function() {
          return Am;
        },
        cubic: function() {
          return Nm;
        },
        sin: function() {
          return Im;
        },
        exp: function() {
          return Fm;
        },
        circle: function() {
          return qm;
        },
        elastic: zm,
        back: jm,
        bounce: function() {
          return Um;
        }
      }), Tm = n.map({
        in: yt,
        out: Ec,
        "in-out": Sc,
        "out-in": function(t) {
          return Sc(Ec(t));
        }
      });
      n.ease = function(t) {
        var r = t.indexOf("-"), o = r >= 0 ? t.slice(0, r) : t, a = r >= 0 ? t.slice(r + 1) : "in";
        return o = Rm.get(o) || kc, a = Tm.get(a) || yt, Lm(a(o.apply(null, i.call(arguments, 1))));
      };
      function Lm(t) {
        return function(r) {
          return r <= 0 ? 0 : r >= 1 ? 1 : t(r);
        };
      }
      function Ec(t) {
        return function(r) {
          return 1 - t(1 - r);
        };
      }
      function Sc(t) {
        return function(r) {
          return 0.5 * (r < 0.5 ? t(2 * r) : 2 - t(2 - 2 * r));
        };
      }
      function Am(t) {
        return t * t;
      }
      function Nm(t) {
        return t * t * t;
      }
      function Pm(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        var r = t * t, o = r * t;
        return 4 * (t < 0.5 ? o : 3 * (t - r) + o - 0.75);
      }
      function $m(t) {
        return function(r) {
          return Math.pow(r, t);
        };
      }
      function Im(t) {
        return 1 - Math.cos(t * ft);
      }
      function Fm(t) {
        return Math.pow(2, 10 * (t - 1));
      }
      function qm(t) {
        return 1 - Math.sqrt(1 - t * t);
      }
      function zm(t, r) {
        var o;
        return arguments.length < 2 && (r = 0.45), arguments.length ? o = r / de * Math.asin(1 / t) : (t = 1, o = r / 4), function(a) {
          return 1 + t * Math.pow(2, -10 * a) * Math.sin((a - o) * de / r);
        };
      }
      function jm(t) {
        return t || (t = 1.70158), function(r) {
          return r * r * ((t + 1) * r - t);
        };
      }
      function Um(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
      }
      n.interpolateHcl = Bm;
      function Bm(t, r) {
        t = n.hcl(t), r = n.hcl(r);
        var o = t.h, a = t.c, l = t.l, u = r.h - o, p = r.c - a, c = r.l - l;
        return isNaN(p) && (p = 0, a = isNaN(a) ? r.c : a), isNaN(u) ? (u = 0, o = isNaN(o) ? r.h : o) : u > 180 ? u -= 360 : u < -180 && (u += 360), function(f) {
          return Ue(o + u * f, a + p * f, l + c * f) + "";
        };
      }
      n.interpolateHsl = Hm;
      function Hm(t, r) {
        t = n.hsl(t), r = n.hsl(r);
        var o = t.h, a = t.s, l = t.l, u = r.h - o, p = r.s - a, c = r.l - l;
        return isNaN(p) && (p = 0, a = isNaN(a) ? r.s : a), isNaN(u) ? (u = 0, o = isNaN(o) ? r.h : o) : u > 180 ? u -= 360 : u < -180 && (u += 360), function(f) {
          return Dn(o + u * f, a + p * f, l + c * f) + "";
        };
      }
      n.interpolateLab = Vm;
      function Vm(t, r) {
        t = n.lab(t), r = n.lab(r);
        var o = t.l, a = t.a, l = t.b, u = r.l - o, p = r.a - a, c = r.b - l;
        return function(f) {
          return pu(o + u * f, a + p * f, l + c * f) + "";
        };
      }
      n.interpolateRound = Cc;
      function Cc(t, r) {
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
          return new Oc(a ? a.matrix : Ym);
        })(t);
      };
      function Oc(t) {
        var r = [t.a, t.b], o = [t.c, t.d], a = Mc(r), l = Dc(r, o), u = Mc(Wm(o, r, -l)) || 0;
        r[0] * o[1] < o[0] * r[1] && (r[0] *= -1, r[1] *= -1, a *= -1, l *= -1), this.rotate = (a ? Math.atan2(r[1], r[0]) : Math.atan2(-o[0], o[1])) * tt, this.translate = [t.e, t.f], this.scale = [a, u], this.skew = u ? Math.atan2(l, u) * tt : 0;
      }
      Oc.prototype.toString = function() {
        return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
      };
      function Dc(t, r) {
        return t[0] * r[0] + t[1] * r[1];
      }
      function Mc(t) {
        var r = Math.sqrt(Dc(t, t));
        return r && (t[0] /= r, t[1] /= r), r;
      }
      function Wm(t, r, o) {
        return t[0] += o * r[0], t[1] += o * r[1], t;
      }
      var Ym = {
        a: 1,
        b: 0,
        c: 0,
        d: 1,
        e: 0,
        f: 0
      };
      n.interpolateTransform = Rc;
      function To(t) {
        return t.length ? t.pop() + "," : "";
      }
      function Gm(t, r, o, a) {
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
      function Km(t, r, o, a) {
        t !== r ? (t - r > 180 ? r += 360 : r - t > 180 && (t += 360), a.push({
          i: o.push(To(o) + "rotate(", null, ")") - 2,
          x: Sr(t, r)
        })) : r && o.push(To(o) + "rotate(" + r + ")");
      }
      function Xm(t, r, o, a) {
        t !== r ? a.push({
          i: o.push(To(o) + "skewX(", null, ")") - 2,
          x: Sr(t, r)
        }) : r && o.push(To(o) + "skewX(" + r + ")");
      }
      function Qm(t, r, o, a) {
        if (t[0] !== r[0] || t[1] !== r[1]) {
          var l = o.push(To(o) + "scale(", null, ",", null, ")");
          a.push({
            i: l - 4,
            x: Sr(t[0], r[0])
          }, {
            i: l - 2,
            x: Sr(t[1], r[1])
          });
        } else (r[0] !== 1 || r[1] !== 1) && o.push(To(o) + "scale(" + r + ")");
      }
      function Rc(t, r) {
        var o = [], a = [];
        return t = n.transform(t), r = n.transform(r), Gm(t.translate, r.translate, o, a), Km(t.rotate, r.rotate, o, a), Xm(t.skew, r.skew, o, a), Qm(t.scale, r.scale, o, a), t = r = null, function(l) {
          for (var u = -1, p = a.length, c; ++u < p; ) o[(c = a[u]).i] = c.x(l);
          return o.join("");
        };
      }
      function Jm(t, r) {
        return r = (r -= t = +t) || 1 / r, function(o) {
          return (o - t) / r;
        };
      }
      function Zm(t, r) {
        return r = (r -= t = +t) || 1 / r, function(o) {
          return Math.max(0, Math.min(1, (o - t) / r));
        };
      }
      n.layout = {}, n.layout.bundle = function() {
        return function(t) {
          for (var r = [], o = -1, a = t.length; ++o < a; ) r.push(tg(t[o]));
          return r;
        };
      };
      function tg(t) {
        for (var r = t.source, o = t.target, a = eg(r, o), l = [r]; r !== a; )
          r = r.parent, l.push(r);
        for (var u = l.length; o !== a; )
          l.splice(u, 0, o), o = o.parent;
        return l;
      }
      function Tc(t) {
        for (var r = [], o = t.parent; o != null; )
          r.push(t), t = o, o = o.parent;
        return r.push(t), r;
      }
      function eg(t, r) {
        if (t === r) return t;
        for (var o = Tc(t), a = Tc(r), l = o.pop(), u = a.pop(), p = null; l === u; )
          p = l, l = o.pop(), u = a.pop();
        return p;
      }
      n.layout.chord = function() {
        var t = {}, r, o, a, l, u = 0, p, c, f;
        function g() {
          var k = {}, S = [], P = n.range(l), Y = [], M, L, I, G, q;
          for (r = [], o = [], M = 0, G = -1; ++G < l; ) {
            for (L = 0, q = -1; ++q < l; )
              L += a[G][q];
            S.push(L), Y.push(n.range(l)), M += L;
          }
          for (p && P.sort(function(Vt, Pt) {
            return p(S[Vt], S[Pt]);
          }), c && Y.forEach(function(Vt, Pt) {
            Vt.sort(function(zt, ht) {
              return c(a[Pt][zt], a[Pt][ht]);
            });
          }), M = (de - u * l) / M, L = 0, G = -1; ++G < l; ) {
            for (I = L, q = -1; ++q < l; ) {
              var H = P[G], lt = Y[H][q], st = a[H][lt], it = L, nt = L += st * M;
              k[H + "-" + lt] = {
                index: H,
                subindex: lt,
                startAngle: it,
                endAngle: nt,
                value: st
              };
            }
            o[H] = {
              index: H,
              startAngle: I,
              endAngle: L,
              value: S[H]
            }, L += u;
          }
          for (G = -1; ++G < l; )
            for (q = G - 1; ++q < l; ) {
              var xt = k[G + "-" + q], Ct = k[q + "-" + G];
              (xt.value || Ct.value) && r.push(xt.value < Ct.value ? {
                source: Ct,
                target: xt
              } : {
                source: xt,
                target: Ct
              });
            }
          f && _();
        }
        function _() {
          r.sort(function(k, S) {
            return f((k.source.value + k.target.value) / 2, (S.source.value + S.target.value) / 2);
          });
        }
        return t.matrix = function(k) {
          return arguments.length ? (l = (a = k) && a.length, r = o = null, t) : a;
        }, t.padding = function(k) {
          return arguments.length ? (u = k, r = o = null, t) : u;
        }, t.sortGroups = function(k) {
          return arguments.length ? (p = k, r = o = null, t) : p;
        }, t.sortSubgroups = function(k) {
          return arguments.length ? (c = k, r = null, t) : c;
        }, t.sortChords = function(k) {
          return arguments.length ? (f = k, r && _(), t) : f;
        }, t.chords = function() {
          return r || g(), r;
        }, t.groups = function() {
          return o || g(), o;
        }, t;
      }, n.layout.force = function() {
        var t = {}, r = n.dispatch("start", "tick", "end"), o, a = [1, 1], l, u, p = 0.9, c = ig, f = sg, g = -30, _ = lg, k = 0.1, S = 0.64, P = [], Y = [], M, L, I;
        function G(H) {
          return function(lt, st, it, nt) {
            if (lt.point !== H) {
              var xt = lt.cx - H.x, Ct = lt.cy - H.y, Vt = nt - st, Pt = xt * xt + Ct * Ct;
              if (Vt * Vt / S < Pt) {
                if (Pt < _) {
                  var zt = lt.charge / Pt;
                  H.px -= xt * zt, H.py -= Ct * zt;
                }
                return !0;
              }
              if (lt.point && Pt && Pt < _) {
                var zt = lt.pointCharge / Pt;
                H.px -= xt * zt, H.py -= Ct * zt;
              }
            }
            return !lt.charge;
          };
        }
        t.tick = function() {
          if ((u *= 0.99) < 5e-3)
            return o = null, r.end({
              type: "end",
              alpha: u = 0
            }), !0;
          var H = P.length, lt = Y.length, st, it, nt, xt, Ct, Vt, Pt, zt, ht;
          for (it = 0; it < lt; ++it)
            nt = Y[it], xt = nt.source, Ct = nt.target, zt = Ct.x - xt.x, ht = Ct.y - xt.y, (Vt = zt * zt + ht * ht) && (Vt = u * L[it] * ((Vt = Math.sqrt(Vt)) - M[it]) / Vt, zt *= Vt, ht *= Vt, Ct.x -= zt * (Pt = xt.weight + Ct.weight ? xt.weight / (xt.weight + Ct.weight) : 0.5), Ct.y -= ht * Pt, xt.x += zt * (Pt = 1 - Pt), xt.y += ht * Pt);
          if ((Pt = u * k) && (zt = a[0] / 2, ht = a[1] / 2, it = -1, Pt))
            for (; ++it < H; )
              nt = P[it], nt.x += (zt - nt.x) * Pt, nt.y += (ht - nt.y) * Pt;
          if (g)
            for (Lc(st = n.geom.quadtree(P), u, I), it = -1; ++it < H; )
              (nt = P[it]).fixed || st.visit(G(nt));
          for (it = -1; ++it < H; )
            nt = P[it], nt.fixed ? (nt.x = nt.px, nt.y = nt.py) : (nt.x -= (nt.px - (nt.px = nt.x)) * p, nt.y -= (nt.py - (nt.py = nt.y)) * p);
          r.tick({
            type: "tick",
            alpha: u
          });
        }, t.nodes = function(H) {
          return arguments.length ? (P = H, t) : P;
        }, t.links = function(H) {
          return arguments.length ? (Y = H, t) : Y;
        }, t.size = function(H) {
          return arguments.length ? (a = H, t) : a;
        }, t.linkDistance = function(H) {
          return arguments.length ? (c = typeof H == "function" ? H : +H, t) : c;
        }, t.distance = t.linkDistance, t.linkStrength = function(H) {
          return arguments.length ? (f = typeof H == "function" ? H : +H, t) : f;
        }, t.friction = function(H) {
          return arguments.length ? (p = +H, t) : p;
        }, t.charge = function(H) {
          return arguments.length ? (g = typeof H == "function" ? H : +H, t) : g;
        }, t.chargeDistance = function(H) {
          return arguments.length ? (_ = H * H, t) : Math.sqrt(_);
        }, t.gravity = function(H) {
          return arguments.length ? (k = +H, t) : k;
        }, t.theta = function(H) {
          return arguments.length ? (S = H * H, t) : Math.sqrt(S);
        }, t.alpha = function(H) {
          return arguments.length ? (H = +H, u ? H > 0 ? u = H : (o.c = null, o.t = NaN, o = null, r.end({
            type: "end",
            alpha: u = 0
          })) : H > 0 && (r.start({
            type: "start",
            alpha: u = H
          }), o = Aa(t.tick)), t) : u;
        }, t.start = function() {
          var H, lt = P.length, st = Y.length, it = a[0], nt = a[1], xt, Ct;
          for (H = 0; H < lt; ++H)
            (Ct = P[H]).index = H, Ct.weight = 0;
          for (H = 0; H < st; ++H)
            Ct = Y[H], typeof Ct.source == "number" && (Ct.source = P[Ct.source]), typeof Ct.target == "number" && (Ct.target = P[Ct.target]), ++Ct.source.weight, ++Ct.target.weight;
          for (H = 0; H < lt; ++H)
            Ct = P[H], isNaN(Ct.x) && (Ct.x = Vt("x", it)), isNaN(Ct.y) && (Ct.y = Vt("y", nt)), isNaN(Ct.px) && (Ct.px = Ct.x), isNaN(Ct.py) && (Ct.py = Ct.y);
          if (M = [], typeof c == "function") for (H = 0; H < st; ++H) M[H] = +c.call(this, Y[H], H);
          else for (H = 0; H < st; ++H) M[H] = c;
          if (L = [], typeof f == "function") for (H = 0; H < st; ++H) L[H] = +f.call(this, Y[H], H);
          else for (H = 0; H < st; ++H) L[H] = f;
          if (I = [], typeof g == "function") for (H = 0; H < lt; ++H) I[H] = +g.call(this, P[H], H);
          else for (H = 0; H < lt; ++H) I[H] = g;
          function Vt(Pt, zt) {
            if (!xt) {
              for (xt = new Array(lt), Tt = 0; Tt < lt; ++Tt)
                xt[Tt] = [];
              for (Tt = 0; Tt < st; ++Tt) {
                var ht = Y[Tt];
                xt[ht.source.index].push(ht.target), xt[ht.target.index].push(ht.source);
              }
            }
            for (var kt = xt[H], Tt = -1, mt = kt.length, Dt; ++Tt < mt; ) if (!isNaN(Dt = kt[Tt][Pt])) return Dt;
            return Math.random() * zt;
          }
          return t.resume();
        }, t.resume = function() {
          return t.alpha(0.1);
        }, t.stop = function() {
          return t.alpha(0);
        }, t.drag = function() {
          if (l || (l = n.behavior.drag().origin(yt).on("dragstart.force", ng).on("drag.force", q).on("dragend.force", rg)), !arguments.length) return l;
          this.on("mouseover.force", og).on("mouseout.force", ag).call(l);
        };
        function q(H) {
          H.px = n.event.x, H.py = n.event.y, t.resume();
        }
        return n.rebind(t, r, "on");
      };
      function ng(t) {
        t.fixed |= 2;
      }
      function rg(t) {
        t.fixed &= -7;
      }
      function og(t) {
        t.fixed |= 4, t.px = t.x, t.py = t.y;
      }
      function ag(t) {
        t.fixed &= -5;
      }
      function Lc(t, r, o) {
        var a = 0, l = 0;
        if (t.charge = 0, !t.leaf)
          for (var u = t.nodes, p = u.length, c = -1, f; ++c < p; )
            f = u[c], f != null && (Lc(f, r, o), t.charge += f.charge, a += f.charge * f.cx, l += f.charge * f.cy);
        if (t.point) {
          t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
          var g = r * o[t.point.index];
          t.charge += t.pointCharge = g, a += g * t.point.x, l += g * t.point.y;
        }
        t.cx = a / t.charge, t.cy = l / t.charge;
      }
      var ig = 20, sg = 1, lg = 1 / 0;
      n.layout.hierarchy = function() {
        var t = dg, r = ug, o = cg;
        function a(l) {
          var u = [l], p = [], c;
          for (l.depth = 0; (c = u.pop()) != null; )
            if (p.push(c), (g = r.call(a, c, c.depth)) && (f = g.length)) {
              for (var f, g, _; --f >= 0; )
                u.push(_ = g[f]), _.parent = c, _.depth = c.depth + 1;
              o && (c.value = 0), c.children = g;
            } else
              o && (c.value = +o.call(a, c, c.depth) || 0), delete c.children;
          return mr(l, function(k) {
            var S, P;
            t && (S = k.children) && S.sort(t), o && (P = k.parent) && (P.value += k.value);
          }), p;
        }
        return a.sort = function(l) {
          return arguments.length ? (t = l, a) : t;
        }, a.children = function(l) {
          return arguments.length ? (r = l, a) : r;
        }, a.value = function(l) {
          return arguments.length ? (o = l, a) : o;
        }, a.revalue = function(l) {
          return o && (aa(l, function(u) {
            u.children && (u.value = 0);
          }), mr(l, function(u) {
            var p;
            u.children || (u.value = +o.call(a, u, u.depth) || 0), (p = u.parent) && (p.value += u.value);
          })), l;
        }, a;
      };
      function oa(t, r) {
        return n.rebind(t, r, "sort", "children", "value"), t.nodes = t, t.links = pg, t;
      }
      function aa(t, r) {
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
      function ug(t) {
        return t.children;
      }
      function cg(t) {
        return t.value;
      }
      function dg(t, r) {
        return r.value - t.value;
      }
      function pg(t) {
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
          var g = u.children;
          if (u.x = p, u.y = u.depth * f, u.dx = c, u.dy = f, g && (k = g.length)) {
            var _ = -1, k, S, P;
            for (c = u.value ? c / u.value : 0; ++_ < k; )
              o(S = g[_], p, P = S.value * c, f), p += P;
          }
        }
        function a(u) {
          var p = u.children, c = 0;
          if (p && (g = p.length))
            for (var f = -1, g; ++f < g; ) c = Math.max(c, a(p[f]));
          return 1 + c;
        }
        function l(u, p) {
          var c = t.call(this, u, p);
          return o(c[0], 0, r[0], r[1] / a(c[0])), c;
        }
        return l.size = function(u) {
          return arguments.length ? (r = u, l) : r;
        }, oa(l, t);
      }, n.layout.pie = function() {
        var t = Number, r = Ac, o = 0, a = de, l = 0;
        function u(p) {
          var c = p.length, f = p.map(function(G, q) {
            return +t.call(u, G, q);
          }), g = +(typeof o == "function" ? o.apply(this, arguments) : o), _ = (typeof a == "function" ? a.apply(this, arguments) : a) - g, k = Math.min(Math.abs(_) / c, +(typeof l == "function" ? l.apply(this, arguments) : l)), S = k * (_ < 0 ? -1 : 1), P = n.sum(f), Y = P ? (_ - c * S) / P : 0, M = n.range(c), L = [], I;
          return r != null && M.sort(r === Ac ? function(G, q) {
            return f[q] - f[G];
          } : function(G, q) {
            return r(p[G], p[q]);
          }), M.forEach(function(G) {
            L[G] = {
              data: p[G],
              value: I = f[G],
              startAngle: g,
              endAngle: g += I * Y + S,
              padAngle: k
            };
          }), L;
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
      var Ac = {};
      n.layout.stack = function() {
        var t = yt, r = Ns, o = Ps, a = mg, l = fg, u = hg;
        function p(c, f) {
          if (!(Y = c.length)) return c;
          var g = c.map(function(G, q) {
            return t.call(p, G, q);
          }), _ = g.map(function(G) {
            return G.map(function(q, H) {
              return [l.call(p, q, H), u.call(p, q, H)];
            });
          }), k = r.call(p, _, f);
          g = n.permute(g, k), _ = n.permute(_, k);
          var S = o.call(p, _, f), P = g[0].length, Y, M, L, I;
          for (L = 0; L < P; ++L)
            for (a.call(p, g[0][L], I = S[L], _[0][L][1]), M = 1; M < Y; ++M)
              a.call(p, g[M][L], I += _[M - 1][L][1], _[M][L][1]);
          return c;
        }
        return p.values = function(c) {
          return arguments.length ? (t = c, p) : t;
        }, p.order = function(c) {
          return arguments.length ? (r = typeof c == "function" ? c : gg.get(c) || Ns, p) : r;
        }, p.offset = function(c) {
          return arguments.length ? (o = typeof c == "function" ? c : bg.get(c) || Ps, p) : o;
        }, p.x = function(c) {
          return arguments.length ? (l = c, p) : l;
        }, p.y = function(c) {
          return arguments.length ? (u = c, p) : u;
        }, p.out = function(c) {
          return arguments.length ? (a = c, p) : a;
        }, p;
      };
      function fg(t) {
        return t.x;
      }
      function hg(t) {
        return t.y;
      }
      function mg(t, r, o) {
        t.y0 = r, t.y = o;
      }
      var gg = n.map({
        "inside-out": function(t) {
          var r = t.length, o, a, l = t.map(yg), u = t.map(_g), p = n.range(r).sort(function(k, S) {
            return l[k] - l[S];
          }), c = 0, f = 0, g = [], _ = [];
          for (o = 0; o < r; ++o)
            a = p[o], c < f ? (c += u[a], g.push(a)) : (f += u[a], _.push(a));
          return _.reverse().concat(g);
        },
        reverse: function(t) {
          return n.range(t.length).reverse();
        },
        default: Ns
      }), bg = n.map({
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
          var r = t.length, o = t[0], a = o.length, l, u, p, c, f, g, _, k, S, P = [];
          for (P[0] = k = S = 0, u = 1; u < a; ++u) {
            for (l = 0, c = 0; l < r; ++l) c += t[l][u][1];
            for (l = 0, f = 0, _ = o[u][0] - o[u - 1][0]; l < r; ++l) {
              for (p = 0, g = (t[l][u][1] - t[l][u - 1][1]) / (2 * _); p < l; ++p)
                g += (t[p][u][1] - t[p][u - 1][1]) / _;
              f += g * t[l][u][1];
            }
            P[u] = k -= c ? f / c * _ : 0, k < S && (S = k);
          }
          for (u = 0; u < a; ++u) P[u] -= S;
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
        zero: Ps
      });
      function Ns(t) {
        return n.range(t.length);
      }
      function Ps(t) {
        for (var r = -1, o = t[0].length, a = []; ++r < o; ) a[r] = 0;
        return a;
      }
      function yg(t) {
        for (var r = 1, o = 0, a = t[0][1], l, u = t.length; r < u; ++r)
          (l = t[r][1]) > a && (o = r, a = l);
        return o;
      }
      function _g(t) {
        return t.reduce(vg, 0);
      }
      function vg(t, r) {
        return t + r[1];
      }
      n.layout.histogram = function() {
        var t = !0, r = Number, o = xg, a = wg;
        function l(u, S) {
          for (var c = [], f = u.map(r, this), g = o.call(this, f, S), _ = a.call(this, g, f, S), k, S = -1, P = f.length, Y = _.length - 1, M = t ? 1 : 1 / P, L; ++S < Y; )
            k = c[S] = [], k.dx = _[S + 1] - (k.x = _[S]), k.y = 0;
          if (Y > 0)
            for (S = -1; ++S < P; )
              L = f[S], L >= g[0] && L <= g[1] && (k = c[n.bisect(_, L, 1, Y) - 1], k.y += M, k.push(u[S]));
          return c;
        }
        return l.value = function(u) {
          return arguments.length ? (r = u, l) : r;
        }, l.range = function(u) {
          return arguments.length ? (o = ze(u), l) : o;
        }, l.bins = function(u) {
          return arguments.length ? (a = typeof u == "number" ? function(p) {
            return Nc(p, u);
          } : ze(u), l) : a;
        }, l.frequency = function(u) {
          return arguments.length ? (t = !!u, l) : t;
        }, l;
      };
      function wg(t, r) {
        return Nc(t, Math.ceil(Math.log(r.length) / Math.LN2 + 1));
      }
      function Nc(t, r) {
        for (var o = -1, a = +t[0], l = (t[1] - a) / r, u = []; ++o <= r; ) u[o] = l * o + a;
        return u;
      }
      function xg(t) {
        return [n.min(t), n.max(t)];
      }
      n.layout.pack = function() {
        var t = n.layout.hierarchy().sort(kg), r = 0, o = [1, 1], a;
        function l(u, p) {
          var c = t.call(this, u, p), f = c[0], g = o[0], _ = o[1], k = a == null ? Math.sqrt : typeof a == "function" ? a : function() {
            return a;
          };
          if (f.x = f.y = 0, mr(f, function(P) {
            P.r = +k(P.value);
          }), mr(f, Ic), r) {
            var S = r * (a ? 1 : Math.max(2 * f.r / g, 2 * f.r / _)) / 2;
            mr(f, function(P) {
              P.r += S;
            }), mr(f, Ic), mr(f, function(P) {
              P.r -= S;
            });
          }
          return Fc(f, g / 2, _ / 2, a ? 1 : 1 / Math.max(2 * f.r / g, 2 * f.r / _)), c;
        }
        return l.size = function(u) {
          return arguments.length ? (o = u, l) : o;
        }, l.radius = function(u) {
          return arguments.length ? (a = u == null || typeof u == "function" ? u : +u, l) : a;
        }, l.padding = function(u) {
          return arguments.length ? (r = +u, l) : r;
        }, oa(l, t);
      };
      function kg(t, r) {
        return t.value - r.value;
      }
      function $s(t, r) {
        var o = t._pack_next;
        t._pack_next = r, r._pack_prev = t, r._pack_next = o, o._pack_prev = r;
      }
      function Pc(t, r) {
        t._pack_next = r, r._pack_prev = t;
      }
      function $c(t, r) {
        var o = r.x - t.x, a = r.y - t.y, l = t.r + r.r;
        return 0.999 * l * l > o * o + a * a;
      }
      function Ic(t) {
        if (!(r = t.children) || !(S = r.length)) return;
        var r, o = 1 / 0, a = -1 / 0, l = 1 / 0, u = -1 / 0, p, c, f, g, _, k, S;
        function P(H) {
          o = Math.min(H.x - H.r, o), a = Math.max(H.x + H.r, a), l = Math.min(H.y - H.r, l), u = Math.max(H.y + H.r, u);
        }
        if (r.forEach(Eg), p = r[0], p.x = -p.r, p.y = 0, P(p), S > 1 && (c = r[1], c.x = c.r, c.y = 0, P(c), S > 2))
          for (f = r[2], qc(p, c, f), P(f), $s(p, f), p._pack_prev = f, $s(f, c), c = p._pack_next, g = 3; g < S; g++) {
            qc(p, c, f = r[g]);
            var Y = 0, M = 1, L = 1;
            for (_ = c._pack_next; _ !== c; _ = _._pack_next, M++)
              if ($c(_, f)) {
                Y = 1;
                break;
              }
            if (Y == 1)
              for (k = p._pack_prev; k !== _._pack_prev && !$c(k, f); k = k._pack_prev, L++)
                ;
            Y ? (M < L || M == L && c.r < p.r ? Pc(p, c = _) : Pc(p = k, c), g--) : ($s(p, f), c = f, P(f));
          }
        var I = (o + a) / 2, G = (l + u) / 2, q = 0;
        for (g = 0; g < S; g++)
          f = r[g], f.x -= I, f.y -= G, q = Math.max(q, f.r + Math.sqrt(f.x * f.x + f.y * f.y));
        t.r = q, r.forEach(Sg);
      }
      function Eg(t) {
        t._pack_next = t._pack_prev = t;
      }
      function Sg(t) {
        delete t._pack_next, delete t._pack_prev;
      }
      function Fc(t, r, o, a) {
        var l = t.children;
        if (t.x = r += a * t.x, t.y = o += a * t.y, t.r *= a, l)
          for (var u = -1, p = l.length; ++u < p; ) Fc(l[u], r, o, a);
      }
      function qc(t, r, o) {
        var a = t.r + o.r, l = r.x - t.x, u = r.y - t.y;
        if (a && (l || u)) {
          var p = r.r + o.r, c = l * l + u * u;
          p *= p, a *= a;
          var f = 0.5 + (a - p) / (2 * c), g = Math.sqrt(Math.max(0, 2 * p * (a + c) - (a -= c) * a - p * p)) / (2 * c);
          o.x = t.x + f * l + g * u, o.y = t.y + f * u - g * l;
        } else
          o.x = t.x + a, o.y = t.y;
      }
      n.layout.tree = function() {
        var t = n.layout.hierarchy().sort(null).value(null), r = zc, o = [1, 1], a = null;
        function l(_, k) {
          var S = t.call(this, _, k), P = S[0], Y = u(P);
          if (mr(Y, p), Y.parent.m = -Y.z, aa(Y, c), a) aa(P, g);
          else {
            var M = P, L = P, I = P;
            aa(P, function(lt) {
              lt.x < M.x && (M = lt), lt.x > L.x && (L = lt), lt.depth > I.depth && (I = lt);
            });
            var G = r(M, L) / 2 - M.x, q = o[0] / (L.x + r(L, M) / 2 + G), H = o[1] / (I.depth || 1);
            aa(P, function(lt) {
              lt.x = (lt.x + G) * q, lt.y = lt.depth * H;
            });
          }
          return S;
        }
        function u(_) {
          for (var k = {
            A: null,
            children: [_]
          }, S = [k], P; (P = S.pop()) != null; )
            for (var Y = P.children, M, L = 0, I = Y.length; L < I; ++L)
              S.push((Y[L] = M = {
                _: Y[L],
                parent: P,
                children: (M = Y[L].children) && M.slice() || [],
                A: null,
                a: null,
                z: 0,
                m: 0,
                c: 0,
                s: 0,
                t: null,
                i: L
              }).a = M);
          return k.children[0];
        }
        function p(_) {
          var k = _.children, S = _.parent.children, P = _.i ? S[_.i - 1] : null;
          if (k.length) {
            Og(_);
            var Y = (k[0].z + k[k.length - 1].z) / 2;
            P ? (_.z = P.z + r(_._, P._), _.m = _.z - Y) : _.z = Y;
          } else P && (_.z = P.z + r(_._, P._));
          _.parent.A = f(_, P, _.parent.A || S[0]);
        }
        function c(_) {
          _._.x = _.z + _.parent.m, _.m += _.parent.m;
        }
        function f(_, k, S) {
          if (k) {
            for (var P = _, Y = _, M = k, L = P.parent.children[0], I = P.m, G = Y.m, q = M.m, H = L.m, lt; M = Fs(M), P = Is(P), M && P; )
              L = Is(L), Y = Fs(Y), Y.a = _, lt = M.z + q - P.z - I + r(M._, P._), lt > 0 && (Cg(Dg(M, _, S), _, lt), I += lt, G += lt), q += M.m, I += P.m, H += L.m, G += Y.m;
            M && !Fs(Y) && (Y.t = M, Y.m += q - G), P && !Is(L) && (L.t = P, L.m += I - H, S = _);
          }
          return S;
        }
        function g(_) {
          _.x *= o[0], _.y = _.depth * o[1];
        }
        return l.separation = function(_) {
          return arguments.length ? (r = _, l) : r;
        }, l.size = function(_) {
          return arguments.length ? (a = (o = _) == null ? g : null, l) : a ? null : o;
        }, l.nodeSize = function(_) {
          return arguments.length ? (a = (o = _) == null ? null : g, l) : a ? o : null;
        }, oa(l, t);
      };
      function zc(t, r) {
        return t.parent == r.parent ? 1 : 2;
      }
      function Is(t) {
        var r = t.children;
        return r.length ? r[0] : t.t;
      }
      function Fs(t) {
        var r = t.children, o;
        return (o = r.length) ? r[o - 1] : t.t;
      }
      function Cg(t, r, o) {
        var a = o / (r.i - t.i);
        r.c -= a, r.s += o, t.c += a, r.z += o, r.m += o;
      }
      function Og(t) {
        for (var r = 0, o = 0, a = t.children, l = a.length, u; --l >= 0; )
          u = a[l], u.z += r, u.m += r, r += u.s + (o += u.c);
      }
      function Dg(t, r, o) {
        return t.a.parent === r.parent ? t.a : o;
      }
      n.layout.cluster = function() {
        var t = n.layout.hierarchy().sort(null).value(null), r = zc, o = [1, 1], a = !1;
        function l(u, p) {
          var c = t.call(this, u, p), f = c[0], g, _ = 0;
          mr(f, function(M) {
            var L = M.children;
            L && L.length ? (M.x = Rg(L), M.y = Mg(L)) : (M.x = g ? _ += r(M, g) : 0, M.y = 0, g = M);
          });
          var k = jc(f), S = Uc(f), P = k.x - r(k, S) / 2, Y = S.x + r(S, k) / 2;
          return mr(f, a ? function(M) {
            M.x = (M.x - f.x) * o[0], M.y = (f.y - M.y) * o[1];
          } : function(M) {
            M.x = (M.x - P) / (Y - P) * o[0], M.y = (1 - (f.y ? M.y / f.y : 1)) * o[1];
          }), c;
        }
        return l.separation = function(u) {
          return arguments.length ? (r = u, l) : r;
        }, l.size = function(u) {
          return arguments.length ? (a = (o = u) == null, l) : a ? null : o;
        }, l.nodeSize = function(u) {
          return arguments.length ? (a = (o = u) != null, l) : a ? o : null;
        }, oa(l, t);
      };
      function Mg(t) {
        return 1 + n.max(t, function(r) {
          return r.y;
        });
      }
      function Rg(t) {
        return t.reduce(function(r, o) {
          return r + o.x;
        }, 0) / t.length;
      }
      function jc(t) {
        var r = t.children;
        return r && r.length ? jc(r[0]) : t;
      }
      function Uc(t) {
        var r = t.children, o;
        return r && (o = r.length) ? Uc(r[o - 1]) : t;
      }
      n.layout.treemap = function() {
        var t = n.layout.hierarchy(), r = Math.round, o = [1, 1], a = null, l = qs, u = !1, p, c = "squarify", f = 0.5 * (1 + Math.sqrt(5));
        function g(M, L) {
          for (var I = -1, G = M.length, q, H; ++I < G; )
            H = (q = M[I]).value * (L < 0 ? 0 : L), q.area = isNaN(H) || H <= 0 ? 0 : H;
        }
        function _(M) {
          var L = M.children;
          if (L && L.length) {
            var I = l(M), G = [], q = L.slice(), H, lt = 1 / 0, st, it = c === "slice" ? I.dx : c === "dice" ? I.dy : c === "slice-dice" ? M.depth & 1 ? I.dy : I.dx : Math.min(I.dx, I.dy), nt;
            for (g(q, I.dx * I.dy / M.value), G.area = 0; (nt = q.length) > 0; )
              G.push(H = q[nt - 1]), G.area += H.area, c !== "squarify" || (st = S(G, it)) <= lt ? (q.pop(), lt = st) : (G.area -= G.pop().area, P(G, it, I, !1), it = Math.min(I.dx, I.dy), G.length = G.area = 0, lt = 1 / 0);
            G.length && (P(G, it, I, !0), G.length = G.area = 0), L.forEach(_);
          }
        }
        function k(M) {
          var L = M.children;
          if (L && L.length) {
            var I = l(M), G = L.slice(), q, H = [];
            for (g(G, I.dx * I.dy / M.value), H.area = 0; q = G.pop(); )
              H.push(q), H.area += q.area, q.z != null && (P(H, q.z ? I.dx : I.dy, I, !G.length), H.length = H.area = 0);
            L.forEach(k);
          }
        }
        function S(M, L) {
          for (var I = M.area, G, q = 0, H = 1 / 0, lt = -1, st = M.length; ++lt < st; )
            (G = M[lt].area) && (G < H && (H = G), G > q && (q = G));
          return I *= I, L *= L, I ? Math.max(L * q * f / I, I / (L * H * f)) : 1 / 0;
        }
        function P(M, L, I, G) {
          var q = -1, H = M.length, lt = I.x, st = I.y, it = L ? r(M.area / L) : 0, nt;
          if (L == I.dx) {
            for ((G || it > I.dy) && (it = I.dy); ++q < H; )
              nt = M[q], nt.x = lt, nt.y = st, nt.dy = it, lt += nt.dx = Math.min(I.x + I.dx - lt, it ? r(nt.area / it) : 0);
            nt.z = !0, nt.dx += I.x + I.dx - lt, I.y += it, I.dy -= it;
          } else {
            for ((G || it > I.dx) && (it = I.dx); ++q < H; )
              nt = M[q], nt.x = lt, nt.y = st, nt.dx = it, st += nt.dy = Math.min(I.y + I.dy - st, it ? r(nt.area / it) : 0);
            nt.z = !1, nt.dy += I.y + I.dy - st, I.x += it, I.dx -= it;
          }
        }
        function Y(M) {
          var L = p || t(M), I = L[0];
          return I.x = I.y = 0, I.value ? (I.dx = o[0], I.dy = o[1]) : I.dx = I.dy = 0, p && t.revalue(I), g([I], I.dx * I.dy / I.value), (p ? k : _)(I), u && (p = L), L;
        }
        return Y.size = function(M) {
          return arguments.length ? (o = M, Y) : o;
        }, Y.padding = function(M) {
          if (!arguments.length) return a;
          function L(q) {
            var H = M.call(Y, q, q.depth);
            return H == null ? qs(q) : Bc(q, typeof H == "number" ? [H, H, H, H] : H);
          }
          function I(q) {
            return Bc(q, M);
          }
          var G;
          return l = (a = M) == null ? qs : (G = typeof M) == "function" ? L : (G === "number" && (M = [M, M, M, M]), I), Y;
        }, Y.round = function(M) {
          return arguments.length ? (r = M ? Math.round : Number, Y) : r != Number;
        }, Y.sticky = function(M) {
          return arguments.length ? (u = M, p = null, Y) : u;
        }, Y.ratio = function(M) {
          return arguments.length ? (f = M, Y) : f;
        }, Y.mode = function(M) {
          return arguments.length ? (c = M + "", Y) : c;
        }, oa(Y, t);
      };
      function qs(t) {
        return {
          x: t.x,
          y: t.y,
          dx: t.dx,
          dy: t.dy
        };
      }
      function Bc(t, r) {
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
      function Lo(t) {
        var r = t[0], o = t[t.length - 1];
        return r < o ? [r, o] : [o, r];
      }
      function ai(t) {
        return t.rangeExtent ? t.rangeExtent() : Lo(t.range());
      }
      function Tg(t, r, o, a) {
        var l = o(t[0], t[1]), u = a(r[0], r[1]);
        return function(p) {
          return u(l(p));
        };
      }
      function ii(t, r) {
        var o = 0, a = t.length - 1, l = t[o], u = t[a], p;
        return u < l && (p = o, o = a, a = p, p = l, l = u, u = p), t[o] = r.floor(l), t[a] = r.ceil(u), t;
      }
      function Hc(t) {
        return t ? {
          floor: function(r) {
            return Math.floor(r / t) * t;
          },
          ceil: function(r) {
            return Math.ceil(r / t) * t;
          }
        } : Lg;
      }
      var Lg = {
        floor: yt,
        ceil: yt
      };
      function Ag(t, r, o, a) {
        var l = [], u = [], p = 0, c = Math.min(t.length, r.length) - 1;
        for (t[c] < t[0] && (t = t.slice().reverse(), r = r.slice().reverse()); ++p <= c; )
          l.push(o(t[p - 1], t[p])), u.push(a(r[p - 1], r[p]));
        return function(f) {
          var g = n.bisect(t, f, 1, c) - 1;
          return u[g](l[g](f));
        };
      }
      n.scale.linear = function() {
        return Vc([0, 1], [0, 1], ro, !1);
      };
      function Vc(t, r, o, a) {
        var l, u;
        function p() {
          var f = Math.min(t.length, r.length) > 2 ? Ag : Tg, g = a ? Zm : Jm;
          return l = f(t, r, g, o), u = f(r, t, g, ro), c;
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
          return c.range(f).interpolate(Cc);
        }, c.clamp = function(f) {
          return arguments.length ? (a = f, p()) : a;
        }, c.interpolate = function(f) {
          return arguments.length ? (o = f, p()) : o;
        }, c.ticks = function(f) {
          return js(t, f);
        }, c.tickFormat = function(f, g) {
          return Us(t, f, g);
        }, c.nice = function(f) {
          return Wc(t, f), p();
        }, c.copy = function() {
          return Vc(t, r, o, a);
        }, p();
      }
      function zs(t, r) {
        return n.rebind(t, r, "range", "rangeRound", "interpolate", "clamp");
      }
      function Wc(t, r) {
        return ii(t, Hc(Ao(t, r)[2])), ii(t, Hc(Ao(t, r)[2])), t;
      }
      function Ao(t, r) {
        r == null && (r = 10);
        var o = Lo(t), a = o[1] - o[0], l = Math.pow(10, Math.floor(Math.log(a / r) / Math.LN10)), u = r / a * l;
        return u <= 0.15 ? l *= 10 : u <= 0.35 ? l *= 5 : u <= 0.75 && (l *= 2), o[0] = Math.ceil(o[0] / l) * l, o[1] = Math.floor(o[1] / l) * l + l * 0.5, o[2] = l, o;
      }
      function js(t, r) {
        return n.range.apply(n, Ao(t, r));
      }
      function Us(t, r, o) {
        var a = Ao(t, r);
        if (o) {
          var l = wu.exec(o);
          if (l.shift(), l[8] === "s") {
            var u = n.formatPrefix(Math.max(D(a[0]), D(a[1])));
            return l[7] || (l[7] = "." + si(u.scale(a[2]))), l[8] = "f", o = n.format(l.join("")), function(p) {
              return o(u.scale(p)) + u.symbol;
            };
          }
          l[7] || (l[7] = "." + Pg(l[8], a)), o = l.join("");
        } else
          o = ",." + si(a[2]) + "f";
        return n.format(o);
      }
      var Ng = {
        s: 1,
        g: 1,
        p: 1,
        r: 1,
        e: 1
      };
      function si(t) {
        return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
      }
      function Pg(t, r) {
        var o = si(r[2]);
        return t in Ng ? Math.abs(o - si(Math.max(D(r[0]), D(r[1])))) + +(t !== "e") : o - (t === "%") * 2;
      }
      n.scale.log = function() {
        return Yc(n.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
      };
      function Yc(t, r, o, a) {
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
          var c = ii(a.map(l), o ? Math : $g);
          return t.domain(c), a = c.map(u), p;
        }, p.ticks = function() {
          var c = Lo(a), f = [], g = c[0], _ = c[1], k = Math.floor(l(g)), S = Math.ceil(l(_)), P = r % 1 ? 2 : r;
          if (isFinite(S - k)) {
            if (o) {
              for (; k < S; k++) for (var Y = 1; Y < P; Y++) f.push(u(k) * Y);
              f.push(u(k));
            } else
              for (f.push(u(k)); k++ < S; ) for (var Y = P - 1; Y > 0; Y--) f.push(u(k) * Y);
            for (k = 0; f[k] < g; k++)
              ;
            for (S = f.length; f[S - 1] > _; S--)
              ;
            f = f.slice(k, S);
          }
          return f;
        }, p.tickFormat = function(c, f) {
          if (!arguments.length) return Gc;
          arguments.length < 2 ? f = Gc : typeof f != "function" && (f = n.format(f));
          var g = Math.max(1, r * c / p.ticks().length);
          return function(_) {
            var k = _ / u(Math.round(l(_)));
            return k * r < r - 0.5 && (k *= r), k <= g ? f(_) : "";
          };
        }, p.copy = function() {
          return Yc(t.copy(), r, o, a);
        }, zs(p, t);
      }
      var Gc = n.format(".0e"), $g = {
        floor: function(t) {
          return -Math.ceil(-t);
        },
        ceil: function(t) {
          return -Math.floor(-t);
        }
      };
      n.scale.pow = function() {
        return Kc(n.scale.linear(), 1, [0, 1]);
      };
      function Kc(t, r, o) {
        var a = li(r), l = li(1 / r);
        function u(p) {
          return t(a(p));
        }
        return u.invert = function(p) {
          return l(t.invert(p));
        }, u.domain = function(p) {
          return arguments.length ? (t.domain((o = p.map(Number)).map(a)), u) : o;
        }, u.ticks = function(p) {
          return js(o, p);
        }, u.tickFormat = function(p, c) {
          return Us(o, p, c);
        }, u.nice = function(p) {
          return u.domain(Wc(o, p));
        }, u.exponent = function(p) {
          return arguments.length ? (a = li(r = p), l = li(1 / r), t.domain(o.map(a)), u) : r;
        }, u.copy = function() {
          return Kc(t.copy(), r, o);
        }, zs(u, t);
      }
      function li(t) {
        return function(r) {
          return r < 0 ? -Math.pow(-r, t) : Math.pow(r, t);
        };
      }
      n.scale.sqrt = function() {
        return n.scale.pow().exponent(0.5);
      }, n.scale.ordinal = function() {
        return Xc([], {
          t: "range",
          a: [[]]
        });
      };
      function Xc(t, r) {
        var o, a, l;
        function u(c) {
          return a[((o.get(c) || (r.t === "range" ? o.set(c, t.push(c)) : NaN)) - 1) % a.length];
        }
        function p(c, f) {
          return n.range(t.length).map(function(g) {
            return c + f * g;
          });
        }
        return u.domain = function(c) {
          if (!arguments.length) return t;
          t = [], o = new ct();
          for (var f = -1, g = c.length, _; ++f < g; ) o.has(_ = c[f]) || o.set(_, t.push(_));
          return u[r.t].apply(u, r.a);
        }, u.range = function(c) {
          return arguments.length ? (a = c, l = 0, r = {
            t: "range",
            a: arguments
          }, u) : a;
        }, u.rangePoints = function(c, f) {
          arguments.length < 2 && (f = 0);
          var g = c[0], _ = c[1], k = t.length < 2 ? (g = (g + _) / 2, 0) : (_ - g) / (t.length - 1 + f);
          return a = p(g + k * f / 2, k), l = 0, r = {
            t: "rangePoints",
            a: arguments
          }, u;
        }, u.rangeRoundPoints = function(c, f) {
          arguments.length < 2 && (f = 0);
          var g = c[0], _ = c[1], k = t.length < 2 ? (g = _ = Math.round((g + _) / 2), 0) : (_ - g) / (t.length - 1 + f) | 0;
          return a = p(g + Math.round(k * f / 2 + (_ - g - (t.length - 1 + f) * k) / 2), k), l = 0, r = {
            t: "rangeRoundPoints",
            a: arguments
          }, u;
        }, u.rangeBands = function(c, f, g) {
          arguments.length < 2 && (f = 0), arguments.length < 3 && (g = f);
          var _ = c[1] < c[0], k = c[_ - 0], S = c[1 - _], P = (S - k) / (t.length - f + 2 * g);
          return a = p(k + P * g, P), _ && a.reverse(), l = P * (1 - f), r = {
            t: "rangeBands",
            a: arguments
          }, u;
        }, u.rangeRoundBands = function(c, f, g) {
          arguments.length < 2 && (f = 0), arguments.length < 3 && (g = f);
          var _ = c[1] < c[0], k = c[_ - 0], S = c[1 - _], P = Math.floor((S - k) / (t.length - f + 2 * g));
          return a = p(k + Math.round((S - k - (t.length - f) * P) / 2), P), _ && a.reverse(), l = Math.round(P * (1 - f)), r = {
            t: "rangeRoundBands",
            a: arguments
          }, u;
        }, u.rangeBand = function() {
          return l;
        }, u.rangeExtent = function() {
          return Lo(r.a[0]);
        }, u.copy = function() {
          return Xc(t, r);
        }, u.domain(t);
      }
      n.scale.category10 = function() {
        return n.scale.ordinal().range(Ig);
      }, n.scale.category20 = function() {
        return n.scale.ordinal().range(Fg);
      }, n.scale.category20b = function() {
        return n.scale.ordinal().range(qg);
      }, n.scale.category20c = function() {
        return n.scale.ordinal().range(zg);
      };
      var Ig = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(Sa), Fg = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(Sa), qg = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(Sa), zg = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(Sa);
      n.scale.quantile = function() {
        return Qc([], []);
      };
      function Qc(t, r) {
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
          return arguments.length ? (t = u.map(F).filter(B).sort(w), a()) : t;
        }, l.range = function(u) {
          return arguments.length ? (r = u, a()) : r;
        }, l.quantiles = function() {
          return o;
        }, l.invertExtent = function(u) {
          return u = r.indexOf(u), u < 0 ? [NaN, NaN] : [u > 0 ? o[u - 1] : t[0], u < o.length ? o[u] : t[t.length - 1]];
        }, l.copy = function() {
          return Qc(t, r);
        }, a();
      }
      n.scale.quantize = function() {
        return Jc(0, 1, [0, 1]);
      };
      function Jc(t, r, o) {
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
          return Jc(t, r, o);
        }, p();
      }
      n.scale.threshold = function() {
        return Zc([0.5], [0, 1]);
      };
      function Zc(t, r) {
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
          return Zc(t, r);
        }, o;
      }
      n.scale.identity = function() {
        return td([0, 1]);
      };
      function td(t) {
        function r(o) {
          return +o;
        }
        return r.invert = r, r.domain = r.range = function(o) {
          return arguments.length ? (t = o.map(r), r) : t;
        }, r.ticks = function(o) {
          return js(t, o);
        }, r.tickFormat = function(o, a) {
          return Us(t, o, a);
        }, r.copy = function() {
          return td(t);
        }, r;
      }
      n.svg = {};
      function jg() {
        return 0;
      }
      n.svg.arc = function() {
        var t = Ug, r = Bg, o = jg, a = ui, l = ed, u = nd, p = Hg;
        function c() {
          var g = Math.max(0, +t.apply(this, arguments)), _ = Math.max(0, +r.apply(this, arguments)), k = l.apply(this, arguments) - ft, S = u.apply(this, arguments) - ft, P = Math.abs(S - k), Y = k > S ? 0 : 1;
          if (_ < g && (M = _, _ = g, g = M), P >= Z) return f(_, Y) + (g ? f(g, 1 - Y) : "") + "Z";
          var M, L, I, G, q = 0, H = 0, lt, st, it, nt, xt, Ct, Vt, Pt, zt = [];
          if ((G = (+p.apply(this, arguments) || 0) / 2) && (I = a === ui ? Math.sqrt(g * g + _ * _) : +a.apply(this, arguments), Y || (H *= -1), _ && (H = we(I / _ * Math.sin(G))), g && (q = we(I / g * Math.sin(G)))), _) {
            lt = _ * Math.cos(k + H), st = _ * Math.sin(k + H), it = _ * Math.cos(S - H), nt = _ * Math.sin(S - H);
            var ht = Math.abs(S - k - 2 * H) <= Ot ? 0 : 1;
            if (H && ci(lt, st, it, nt) === Y ^ ht) {
              var kt = (k + S) / 2;
              lt = _ * Math.cos(kt), st = _ * Math.sin(kt), it = nt = null;
            }
          } else
            lt = st = 0;
          if (g) {
            xt = g * Math.cos(S - q), Ct = g * Math.sin(S - q), Vt = g * Math.cos(k + q), Pt = g * Math.sin(k + q);
            var Tt = Math.abs(k - S + 2 * q) <= Ot ? 0 : 1;
            if (q && ci(xt, Ct, Vt, Pt) === 1 - Y ^ Tt) {
              var mt = (k + S) / 2;
              xt = g * Math.cos(mt), Ct = g * Math.sin(mt), Vt = Pt = null;
            }
          } else
            xt = Ct = 0;
          if (P > et && (M = Math.min(Math.abs(_ - g) / 2, +o.apply(this, arguments))) > 1e-3) {
            L = g < _ ^ Y ? 0 : 1;
            var Dt = M, Xt = M;
            if (P < Ot) {
              var pe = Vt == null ? [xt, Ct] : it == null ? [lt, st] : Cs([lt, st], [Vt, Pt], [it, nt], [xt, Ct]), _e = lt - pe[0], Ae = st - pe[1], Be = it - pe[0], Mn = nt - pe[1], In = 1 / Math.sin(Math.acos((_e * Be + Ae * Mn) / (Math.sqrt(_e * _e + Ae * Ae) * Math.sqrt(Be * Be + Mn * Mn))) / 2), Rn = Math.sqrt(pe[0] * pe[0] + pe[1] * pe[1]);
              Xt = Math.min(M, (g - Rn) / (In - 1)), Dt = Math.min(M, (_ - Rn) / (In + 1));
            }
            if (it != null) {
              var Un = di(Vt == null ? [xt, Ct] : [Vt, Pt], [lt, st], _, Dt, Y), kn = di([it, nt], [xt, Ct], _, Dt, Y);
              M === Dt ? zt.push("M", Un[0], "A", Dt, ",", Dt, " 0 0,", L, " ", Un[1], "A", _, ",", _, " 0 ", 1 - Y ^ ci(Un[1][0], Un[1][1], kn[1][0], kn[1][1]), ",", Y, " ", kn[1], "A", Dt, ",", Dt, " 0 0,", L, " ", kn[0]) : zt.push("M", Un[0], "A", Dt, ",", Dt, " 0 1,", L, " ", kn[0]);
            } else
              zt.push("M", lt, ",", st);
            if (Vt != null) {
              var Bn = di([lt, st], [Vt, Pt], g, -Xt, Y), io = di([xt, Ct], it == null ? [lt, st] : [it, nt], g, -Xt, Y);
              M === Xt ? zt.push("L", io[0], "A", Xt, ",", Xt, " 0 0,", L, " ", io[1], "A", g, ",", g, " 0 ", Y ^ ci(io[1][0], io[1][1], Bn[1][0], Bn[1][1]), ",", 1 - Y, " ", Bn[1], "A", Xt, ",", Xt, " 0 0,", L, " ", Bn[0]) : zt.push("L", io[0], "A", Xt, ",", Xt, " 0 0,", L, " ", Bn[0]);
            } else
              zt.push("L", xt, ",", Ct);
          } else
            zt.push("M", lt, ",", st), it != null && zt.push("A", _, ",", _, " 0 ", ht, ",", Y, " ", it, ",", nt), zt.push("L", xt, ",", Ct), Vt != null && zt.push("A", g, ",", g, " 0 ", Tt, ",", 1 - Y, " ", Vt, ",", Pt);
          return zt.push("Z"), zt.join("");
        }
        function f(g, _) {
          return "M0," + g + "A" + g + "," + g + " 0 1," + _ + " 0," + -g + "A" + g + "," + g + " 0 1," + _ + " 0," + g;
        }
        return c.innerRadius = function(g) {
          return arguments.length ? (t = ze(g), c) : t;
        }, c.outerRadius = function(g) {
          return arguments.length ? (r = ze(g), c) : r;
        }, c.cornerRadius = function(g) {
          return arguments.length ? (o = ze(g), c) : o;
        }, c.padRadius = function(g) {
          return arguments.length ? (a = g == ui ? ui : ze(g), c) : a;
        }, c.startAngle = function(g) {
          return arguments.length ? (l = ze(g), c) : l;
        }, c.endAngle = function(g) {
          return arguments.length ? (u = ze(g), c) : u;
        }, c.padAngle = function(g) {
          return arguments.length ? (p = ze(g), c) : p;
        }, c.centroid = function() {
          var g = (+t.apply(this, arguments) + +r.apply(this, arguments)) / 2, _ = (+l.apply(this, arguments) + +u.apply(this, arguments)) / 2 - ft;
          return [Math.cos(_) * g, Math.sin(_) * g];
        }, c;
      };
      var ui = "auto";
      function Ug(t) {
        return t.innerRadius;
      }
      function Bg(t) {
        return t.outerRadius;
      }
      function ed(t) {
        return t.startAngle;
      }
      function nd(t) {
        return t.endAngle;
      }
      function Hg(t) {
        return t && t.padAngle;
      }
      function ci(t, r, o, a) {
        return (t - o) * r - (r - a) * t > 0 ? 0 : 1;
      }
      function di(t, r, o, a, l) {
        var u = t[0] - r[0], p = t[1] - r[1], c = (l ? a : -a) / Math.sqrt(u * u + p * p), f = c * p, g = -c * u, _ = t[0] + f, k = t[1] + g, S = r[0] + f, P = r[1] + g, Y = (_ + S) / 2, M = (k + P) / 2, L = S - _, I = P - k, G = L * L + I * I, q = o - a, H = _ * P - S * k, lt = (I < 0 ? -1 : 1) * Math.sqrt(Math.max(0, q * q * G - H * H)), st = (H * I - L * lt) / G, it = (-H * L - I * lt) / G, nt = (H * I + L * lt) / G, xt = (-H * L + I * lt) / G, Ct = st - Y, Vt = it - M, Pt = nt - Y, zt = xt - M;
        return Ct * Ct + Vt * Vt > Pt * Pt + zt * zt && (st = nt, it = xt), [[st - f, it - g], [st * o / q, it * o / q]];
      }
      function rd(t) {
        var r = Co, o = Jo, a = Ko, l = cr, u = l.key, p = 0.7;
        function c(f) {
          var g = [], _ = [], k = -1, S = f.length, P, Y = ze(r), M = ze(o);
          function L() {
            g.push("M", l(t(_), p));
          }
          for (; ++k < S; )
            a.call(this, P = f[k], k) ? _.push([+Y.call(this, P, k), +M.call(this, P, k)]) : _.length && (L(), _ = []);
          return _.length && L(), g.length ? g.join("") : null;
        }
        return c.x = function(f) {
          return arguments.length ? (r = f, c) : r;
        }, c.y = function(f) {
          return arguments.length ? (o = f, c) : o;
        }, c.defined = function(f) {
          return arguments.length ? (a = f, c) : a;
        }, c.interpolate = function(f) {
          return arguments.length ? (typeof f == "function" ? u = l = f : u = (l = Bs.get(f) || cr).key, c) : u;
        }, c.tension = function(f) {
          return arguments.length ? (p = f, c) : p;
        }, c;
      }
      n.svg.line = function() {
        return rd(yt);
      };
      var Bs = n.map({
        linear: cr,
        "linear-closed": od,
        step: Vg,
        "step-before": Hs,
        "step-after": Vs,
        basis: ad,
        "basis-open": Kg,
        "basis-closed": Xg,
        bundle: Qg,
        cardinal: Gg,
        "cardinal-open": Wg,
        "cardinal-closed": Yg,
        monotone: t0
      });
      Bs.forEach(function(t, r) {
        r.key = t, r.closed = /-closed$/.test(t);
      });
      function cr(t) {
        return t.length > 1 ? t.join("L") : t + "Z";
      }
      function od(t) {
        return t.join("L") + "Z";
      }
      function Vg(t) {
        for (var r = 0, o = t.length, a = t[0], l = [a[0], ",", a[1]]; ++r < o; ) l.push("H", (a[0] + (a = t[r])[0]) / 2, "V", a[1]);
        return o > 1 && l.push("H", a[0]), l.join("");
      }
      function Hs(t) {
        for (var r = 0, o = t.length, a = t[0], l = [a[0], ",", a[1]]; ++r < o; ) l.push("V", (a = t[r])[1], "H", a[0]);
        return l.join("");
      }
      function Vs(t) {
        for (var r = 0, o = t.length, a = t[0], l = [a[0], ",", a[1]]; ++r < o; ) l.push("H", (a = t[r])[0], "V", a[1]);
        return l.join("");
      }
      function Wg(t, r) {
        return t.length < 4 ? cr(t) : t[1] + pi(t.slice(1, -1), Ws(t, r));
      }
      function Yg(t, r) {
        return t.length < 3 ? od(t) : t[0] + pi((t.push(t[0]), t), Ws([t[t.length - 2]].concat(t, [t[1]]), r));
      }
      function Gg(t, r) {
        return t.length < 3 ? cr(t) : t[0] + pi(t, Ws(t, r));
      }
      function pi(t, r) {
        if (r.length < 1 || t.length != r.length && t.length != r.length + 2)
          return cr(t);
        var o = t.length != r.length, a = "", l = t[0], u = t[1], p = r[0], c = p, f = 1;
        if (o && (a += "Q" + (u[0] - p[0] * 2 / 3) + "," + (u[1] - p[1] * 2 / 3) + "," + u[0] + "," + u[1], l = t[1], f = 2), r.length > 1) {
          c = r[1], u = t[f], f++, a += "C" + (l[0] + p[0]) + "," + (l[1] + p[1]) + "," + (u[0] - c[0]) + "," + (u[1] - c[1]) + "," + u[0] + "," + u[1];
          for (var g = 2; g < r.length; g++, f++)
            u = t[f], c = r[g], a += "S" + (u[0] - c[0]) + "," + (u[1] - c[1]) + "," + u[0] + "," + u[1];
        }
        if (o) {
          var _ = t[f];
          a += "Q" + (u[0] + c[0] * 2 / 3) + "," + (u[1] + c[1] * 2 / 3) + "," + _[0] + "," + _[1];
        }
        return a;
      }
      function Ws(t, r) {
        for (var o = [], a = (1 - r) / 2, l, u = t[0], p = t[1], c = 1, f = t.length; ++c < f; )
          l = u, u = p, p = t[c], o.push([a * (p[0] - l[0]), a * (p[1] - l[1])]);
        return o;
      }
      function ad(t) {
        if (t.length < 3) return cr(t);
        var r = 1, o = t.length, a = t[0], l = a[0], u = a[1], p = [l, l, l, (a = t[1])[0]], c = [u, u, u, a[1]], f = [l, ",", u, "L", Zn(Ir, p), ",", Zn(Ir, c)];
        for (t.push(t[o - 1]); ++r <= o; )
          a = t[r], p.shift(), p.push(a[0]), c.shift(), c.push(a[1]), Ys(f, p, c);
        return t.pop(), f.push("L", a), f.join("");
      }
      function Kg(t) {
        if (t.length < 4) return cr(t);
        for (var r = [], o = -1, a = t.length, l, u = [0], p = [0]; ++o < 3; )
          l = t[o], u.push(l[0]), p.push(l[1]);
        for (r.push(Zn(Ir, u) + "," + Zn(Ir, p)), --o; ++o < a; )
          l = t[o], u.shift(), u.push(l[0]), p.shift(), p.push(l[1]), Ys(r, u, p);
        return r.join("");
      }
      function Xg(t) {
        for (var r, o = -1, a = t.length, l = a + 4, u, p = [], c = []; ++o < 4; )
          u = t[o % a], p.push(u[0]), c.push(u[1]);
        for (r = [Zn(Ir, p), ",", Zn(Ir, c)], --o; ++o < l; )
          u = t[o % a], p.shift(), p.push(u[0]), c.shift(), c.push(u[1]), Ys(r, p, c);
        return r.join("");
      }
      function Qg(t, r) {
        var o = t.length - 1;
        if (o)
          for (var a = t[0][0], l = t[0][1], u = t[o][0] - a, p = t[o][1] - l, c = -1, f, g; ++c <= o; )
            f = t[c], g = c / o, f[0] = r * f[0] + (1 - r) * (a + g * u), f[1] = r * f[1] + (1 - r) * (l + g * p);
        return ad(t);
      }
      function Zn(t, r) {
        return t[0] * r[0] + t[1] * r[1] + t[2] * r[2] + t[3] * r[3];
      }
      var id = [0, 2 / 3, 1 / 3, 0], sd = [0, 1 / 3, 2 / 3, 0], Ir = [0, 1 / 6, 2 / 3, 1 / 6];
      function Ys(t, r, o) {
        t.push("C", Zn(id, r), ",", Zn(id, o), ",", Zn(sd, r), ",", Zn(sd, o), ",", Zn(Ir, r), ",", Zn(Ir, o));
      }
      function Gs(t, r) {
        return (r[1] - t[1]) / (r[0] - t[0]);
      }
      function Jg(t) {
        for (var r = 0, o = t.length - 1, a = [], l = t[0], u = t[1], p = a[0] = Gs(l, u); ++r < o; )
          a[r] = (p + (p = Gs(l = u, u = t[r + 1]))) / 2;
        return a[r] = p, a;
      }
      function Zg(t) {
        for (var r = [], o, a, l, u, p = Jg(t), c = -1, f = t.length - 1; ++c < f; )
          o = Gs(t[c], t[c + 1]), D(o) < et ? p[c] = p[c + 1] = 0 : (a = p[c] / o, l = p[c + 1] / o, u = a * a + l * l, u > 9 && (u = o * 3 / Math.sqrt(u), p[c] = u * a, p[c + 1] = u * l));
        for (c = -1; ++c <= f; )
          u = (t[Math.min(f, c + 1)][0] - t[Math.max(0, c - 1)][0]) / (6 * (1 + p[c] * p[c])), r.push([u || 0, p[c] * u || 0]);
        return r;
      }
      function t0(t) {
        return t.length < 3 ? cr(t) : t[0] + pi(t, Zg(t));
      }
      n.svg.line.radial = function() {
        var t = rd(ld);
        return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
      };
      function ld(t) {
        for (var r, o = -1, a = t.length, l, u; ++o < a; )
          r = t[o], l = r[0], u = r[1] - ft, r[0] = l * Math.cos(u), r[1] = l * Math.sin(u);
        return t;
      }
      function ud(t) {
        var r = Co, o = Co, a = 0, l = Jo, u = Ko, p = cr, c = p.key, f = p, g = "L", _ = 0.7;
        function k(S) {
          var P = [], Y = [], M = [], L = -1, I = S.length, G, q = ze(r), H = ze(a), lt = r === o ? function() {
            return it;
          } : ze(o), st = a === l ? function() {
            return nt;
          } : ze(l), it, nt;
          function xt() {
            P.push("M", p(t(M), _), g, f(t(Y.reverse()), _), "Z");
          }
          for (; ++L < I; )
            u.call(this, G = S[L], L) ? (Y.push([it = +q.call(this, G, L), nt = +H.call(this, G, L)]), M.push([+lt.call(this, G, L), +st.call(this, G, L)])) : Y.length && (xt(), Y = [], M = []);
          return Y.length && xt(), P.length ? P.join("") : null;
        }
        return k.x = function(S) {
          return arguments.length ? (r = o = S, k) : o;
        }, k.x0 = function(S) {
          return arguments.length ? (r = S, k) : r;
        }, k.x1 = function(S) {
          return arguments.length ? (o = S, k) : o;
        }, k.y = function(S) {
          return arguments.length ? (a = l = S, k) : l;
        }, k.y0 = function(S) {
          return arguments.length ? (a = S, k) : a;
        }, k.y1 = function(S) {
          return arguments.length ? (l = S, k) : l;
        }, k.defined = function(S) {
          return arguments.length ? (u = S, k) : u;
        }, k.interpolate = function(S) {
          return arguments.length ? (typeof S == "function" ? c = p = S : c = (p = Bs.get(S) || cr).key, f = p.reverse || p, g = p.closed ? "M" : "L", k) : c;
        }, k.tension = function(S) {
          return arguments.length ? (_ = S, k) : _;
        }, k;
      }
      Hs.reverse = Vs, Vs.reverse = Hs, n.svg.area = function() {
        return ud(yt);
      }, n.svg.area.radial = function() {
        var t = ud(ld);
        return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
      }, n.svg.chord = function() {
        var t = ws, r = xs, o = e0, a = ed, l = nd;
        function u(_, k) {
          var S = p(this, t, _, k), P = p(this, r, _, k);
          return "M" + S.p0 + f(S.r, S.p1, S.a1 - S.a0) + (c(S, P) ? g(S.r, S.p1, S.r, S.p0) : g(S.r, S.p1, P.r, P.p0) + f(P.r, P.p1, P.a1 - P.a0) + g(P.r, P.p1, S.r, S.p0)) + "Z";
        }
        function p(_, k, S, P) {
          var Y = k.call(_, S, P), M = o.call(_, Y, P), L = a.call(_, Y, P) - ft, I = l.call(_, Y, P) - ft;
          return {
            r: M,
            a0: L,
            a1: I,
            p0: [M * Math.cos(L), M * Math.sin(L)],
            p1: [M * Math.cos(I), M * Math.sin(I)]
          };
        }
        function c(_, k) {
          return _.a0 == k.a0 && _.a1 == k.a1;
        }
        function f(_, k, S) {
          return "A" + _ + "," + _ + " 0 " + +(S > Ot) + ",1 " + k;
        }
        function g(_, k, S, P) {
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
      function e0(t) {
        return t.radius;
      }
      n.svg.diagonal = function() {
        var t = ws, r = xs, o = cd;
        function a(l, u) {
          var p = t.call(this, l, u), c = r.call(this, l, u), f = (p.y + c.y) / 2, g = [p, {
            x: p.x,
            y: f
          }, {
            x: c.x,
            y: f
          }, c];
          return g = g.map(o), "M" + g[0] + "C" + g[1] + " " + g[2] + " " + g[3];
        }
        return a.source = function(l) {
          return arguments.length ? (t = ze(l), a) : t;
        }, a.target = function(l) {
          return arguments.length ? (r = ze(l), a) : r;
        }, a.projection = function(l) {
          return arguments.length ? (o = l, a) : o;
        }, a;
      };
      function cd(t) {
        return [t.x, t.y];
      }
      n.svg.diagonal.radial = function() {
        var t = n.svg.diagonal(), r = cd, o = t.projection;
        return t.projection = function(a) {
          return arguments.length ? o(n0(r = a)) : r;
        }, t;
      };
      function n0(t) {
        return function() {
          var r = t.apply(this, arguments), o = r[0], a = r[1] - ft;
          return [o * Math.cos(a), o * Math.sin(a)];
        };
      }
      n.svg.symbol = function() {
        var t = o0, r = r0;
        function o(a, l) {
          return (pd.get(t.call(this, a, l)) || dd)(r.call(this, a, l));
        }
        return o.type = function(a) {
          return arguments.length ? (t = ze(a), o) : t;
        }, o.size = function(a) {
          return arguments.length ? (r = ze(a), o) : r;
        }, o;
      };
      function r0() {
        return 64;
      }
      function o0() {
        return "circle";
      }
      function dd(t) {
        var r = Math.sqrt(t / Ot);
        return "M0," + r + "A" + r + "," + r + " 0 1,1 0," + -r + "A" + r + "," + r + " 0 1,1 0," + r + "Z";
      }
      var pd = n.map({
        circle: dd,
        cross: function(t) {
          var r = Math.sqrt(t / 5) / 2;
          return "M" + -3 * r + "," + -r + "H" + -r + "V" + -3 * r + "H" + r + "V" + -r + "H" + 3 * r + "V" + r + "H" + r + "V" + 3 * r + "H" + -r + "V" + r + "H" + -3 * r + "Z";
        },
        diamond: function(t) {
          var r = Math.sqrt(t / (2 * fd)), o = r * fd;
          return "M0," + -r + "L" + o + ",0 0," + r + " " + -o + ",0Z";
        },
        square: function(t) {
          var r = Math.sqrt(t) / 2;
          return "M" + -r + "," + -r + "L" + r + "," + -r + " " + r + "," + r + " " + -r + "," + r + "Z";
        },
        "triangle-down": function(t) {
          var r = Math.sqrt(t / fi), o = r * fi / 2;
          return "M0," + o + "L" + r + "," + -o + " " + -r + "," + -o + "Z";
        },
        "triangle-up": function(t) {
          var r = Math.sqrt(t / fi), o = r * fi / 2;
          return "M0," + -o + "L" + r + "," + o + " " + -r + "," + o + "Z";
        }
      });
      n.svg.symbolTypes = pd.keys();
      var fi = Math.sqrt(3), fd = Math.tan(30 * K);
      at.transition = function(t) {
        for (var r = oo || ++md, o = Xs(t), a = [], l, u, p = mi || {
          time: Date.now(),
          ease: Pm,
          delay: 0,
          duration: 250
        }, c = -1, f = this.length; ++c < f; ) {
          a.push(l = []);
          for (var g = this[c], _ = -1, k = g.length; ++_ < k; )
            (u = g[_]) && gi(u, _, o, r, p), l.push(u);
        }
        return ia(a, o, r);
      }, at.interrupt = function(t) {
        return this.each(t == null ? hi : hd(Xs(t)));
      };
      var hi = hd(Xs());
      function hd(t) {
        return function() {
          var r, o, a;
          (r = this[t]) && (a = r[o = r.active]) && (a.timer.c = null, a.timer.t = NaN, --r.count ? delete r[o] : delete this[t], r.active += 0.5, a.event && a.event.interrupt.call(this, this.__data__, a.index));
        };
      }
      function ia(t, r, o) {
        return le(t, sn), t.namespace = r, t.id = o, t;
      }
      var sn = [], md = 0, oo, mi;
      sn.call = at.call, sn.empty = at.empty, sn.node = at.node, sn.size = at.size, n.transition = function(t, r) {
        return t && t.transition ? oo ? t.transition(r) : t : n.selection().transition(t);
      }, n.transition.prototype = sn, sn.select = function(t) {
        var r = this.id, o = this.namespace, a = [], l, u, p;
        t = Ft(t);
        for (var c = -1, f = this.length; ++c < f; ) {
          a.push(l = []);
          for (var g = this[c], _ = -1, k = g.length; ++_ < k; )
            (p = g[_]) && (u = t.call(p, p.__data__, _, c)) ? ("__data__" in p && (u.__data__ = p.__data__), gi(u, _, o, r, p[o][r]), l.push(u)) : l.push(null);
        }
        return ia(a, o, r);
      }, sn.selectAll = function(t) {
        var r = this.id, o = this.namespace, a = [], l, u, p, c, f;
        t = te(t);
        for (var g = -1, _ = this.length; ++g < _; )
          for (var k = this[g], S = -1, P = k.length; ++S < P; )
            if (p = k[S]) {
              f = p[o][r], u = t.call(p, p.__data__, S, g), a.push(l = []);
              for (var Y = -1, M = u.length; ++Y < M; )
                (c = u[Y]) && gi(c, Y, o, r, f), l.push(c);
            }
        return ia(a, o, r);
      }, sn.filter = function(t) {
        var r = [], o, a, l;
        typeof t != "function" && (t = St(t));
        for (var u = 0, p = this.length; u < p; u++) {
          r.push(o = []);
          for (var a = this[u], c = 0, f = a.length; c < f; c++)
            (l = a[c]) && t.call(l, l.__data__, c, u) && o.push(l);
        }
        return ia(r, this.namespace, this.id);
      }, sn.tween = function(t, r) {
        var o = this.id, a = this.namespace;
        return arguments.length < 2 ? this.node()[a][o].tween.get(t) : ke(this, r == null ? function(l) {
          l[a][o].tween.remove(t);
        } : function(l) {
          l[a][o].tween.set(t, r);
        });
      };
      function Ks(t, r, o, a) {
        var l = t.id, u = t.namespace;
        return ke(t, typeof o == "function" ? function(p, c, f) {
          p[u][l].tween.set(r, a(o.call(p, p.__data__, c, f)));
        } : (o = a(o), function(p) {
          p[u][l].tween.set(r, o);
        }));
      }
      sn.attr = function(t, r) {
        if (arguments.length < 2) {
          for (r in t) this.attr(r, t[r]);
          return this;
        }
        var o = t == "transform" ? Rc : ro, a = n.ns.qualify(t);
        function l() {
          this.removeAttribute(a);
        }
        function u() {
          this.removeAttributeNS(a.space, a.local);
        }
        function p(f) {
          return f == null ? l : (f += "", function() {
            var g = this.getAttribute(a), _;
            return g !== f && (_ = o(g, f), function(k) {
              this.setAttribute(a, _(k));
            });
          });
        }
        function c(f) {
          return f == null ? u : (f += "", function() {
            var g = this.getAttributeNS(a.space, a.local), _;
            return g !== f && (_ = o(g, f), function(k) {
              this.setAttributeNS(a.space, a.local, _(k));
            });
          });
        }
        return Ks(this, "attr." + t, r, a.local ? c : p);
      }, sn.attrTween = function(t, r) {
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
      }, sn.style = function(t, r, o) {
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
            return c !== p && (f = ro(c, p), function(g) {
              this.style.setProperty(t, f(g), o);
            });
          });
        }
        return Ks(this, "style." + t, r, u);
      }, sn.styleTween = function(t, r, o) {
        arguments.length < 3 && (o = "");
        function a(l, u) {
          var p = r.call(this, l, u, m(this).getComputedStyle(this, null).getPropertyValue(t));
          return p && function(c) {
            this.style.setProperty(t, p(c), o);
          };
        }
        return this.tween("style." + t, a);
      }, sn.text = function(t) {
        return Ks(this, "text", t, a0);
      };
      function a0(t) {
        return t == null && (t = ""), function() {
          this.textContent = t;
        };
      }
      sn.remove = function() {
        var t = this.namespace;
        return this.each("end.transition", function() {
          var r;
          this[t].count < 2 && (r = this.parentNode) && r.removeChild(this);
        });
      }, sn.ease = function(t) {
        var r = this.id, o = this.namespace;
        return arguments.length < 1 ? this.node()[o][r].ease : (typeof t != "function" && (t = n.ease.apply(n, arguments)), ke(this, function(a) {
          a[o][r].ease = t;
        }));
      }, sn.delay = function(t) {
        var r = this.id, o = this.namespace;
        return arguments.length < 1 ? this.node()[o][r].delay : ke(this, typeof t == "function" ? function(a, l, u) {
          a[o][r].delay = +t.call(a, a.__data__, l, u);
        } : (t = +t, function(a) {
          a[o][r].delay = t;
        }));
      }, sn.duration = function(t) {
        var r = this.id, o = this.namespace;
        return arguments.length < 1 ? this.node()[o][r].duration : ke(this, typeof t == "function" ? function(a, l, u) {
          a[o][r].duration = Math.max(1, t.call(a, a.__data__, l, u));
        } : (t = Math.max(1, t), function(a) {
          a[o][r].duration = t;
        }));
      }, sn.each = function(t, r) {
        var o = this.id, a = this.namespace;
        if (arguments.length < 2) {
          var l = mi, u = oo;
          try {
            oo = o, ke(this, function(p, c, f) {
              mi = p[a][o], t.call(p, p.__data__, c, f);
            });
          } finally {
            mi = l, oo = u;
          }
        } else
          ke(this, function(p) {
            var c = p[a][o];
            (c.event || (c.event = n.dispatch("start", "end", "interrupt"))).on(t, r);
          });
        return this;
      }, sn.transition = function() {
        for (var t = this.id, r = ++md, o = this.namespace, a = [], l, u, p, c, f = 0, g = this.length; f < g; f++) {
          a.push(l = []);
          for (var u = this[f], _ = 0, k = u.length; _ < k; _++)
            (p = u[_]) && (c = p[o][t], gi(p, _, o, r, {
              time: c.time,
              ease: c.ease,
              delay: c.delay + c.duration,
              duration: c.duration
            })), l.push(p);
        }
        return ia(a, o, r);
      };
      function Xs(t) {
        return t == null ? "__transition__" : "__transition_" + t + "__";
      }
      function gi(t, r, o, a, l) {
        var u = t[o] || (t[o] = {
          active: 0,
          count: 0
        }), p = u[a], c, f, g, _, k;
        function S(M) {
          var L = p.delay;
          if (f.t = L + c, L <= M) return P(M - L);
          f.c = P;
        }
        function P(M) {
          var L = u.active, I = u[L];
          I && (I.timer.c = null, I.timer.t = NaN, --u.count, delete u[L], I.event && I.event.interrupt.call(t, t.__data__, I.index));
          for (var G in u)
            if (+G < a) {
              var q = u[G];
              q.timer.c = null, q.timer.t = NaN, --u.count, delete u[G];
            }
          f.c = Y, Aa(function() {
            return f.c && Y(M || 1) && (f.c = null, f.t = NaN), 1;
          }, 0, c), u.active = a, p.event && p.event.start.call(t, t.__data__, r), k = [], p.tween.forEach(function(H, lt) {
            (lt = lt.call(t, t.__data__, r)) && k.push(lt);
          }), _ = p.ease, g = p.duration;
        }
        function Y(M) {
          for (var L = M / g, I = _(L), G = k.length; G > 0; )
            k[--G].call(t, I);
          if (L >= 1)
            return p.event && p.event.end.call(t, t.__data__, r), --u.count ? delete u[a] : delete t[o], 1;
        }
        p || (c = l.time, f = Aa(S, 0, c), p = u[a] = {
          tween: new ct(),
          time: c,
          timer: f,
          delay: l.delay,
          duration: l.duration,
          ease: l.ease,
          index: r
        }, l = null, ++u.count);
      }
      n.svg.axis = function() {
        var t = n.scale.linear(), r = gd, o = 6, a = 6, l = 3, u = [10], p = null, c;
        function f(g) {
          g.each(function() {
            var _ = n.select(this), k = this.__chart__ || t, S = this.__chart__ = t.copy(), P = p ?? (S.ticks ? S.ticks.apply(S, u) : S.domain()), Y = c ?? (S.tickFormat ? S.tickFormat.apply(S, u) : yt), M = _.selectAll(".tick").data(P, S), L = M.enter().insert("g", ".domain").attr("class", "tick").style("opacity", et), I = n.transition(M.exit()).style("opacity", et).remove(), G = n.transition(M.order()).style("opacity", 1), q = Math.max(o, 0) + l, H, lt = ai(S), st = _.selectAll(".domain").data([0]), it = (st.enter().append("path").attr("class", "domain"), n.transition(st));
            L.append("line"), L.append("text");
            var nt = L.select("line"), xt = G.select("line"), Ct = M.select("text").text(Y), Vt = L.select("text"), Pt = G.select("text"), zt = r === "top" || r === "left" ? -1 : 1, ht, kt, Tt, mt;
            if (r === "bottom" || r === "top" ? (H = s0, ht = "x", Tt = "y", kt = "x2", mt = "y2", Ct.attr("dy", zt < 0 ? "0em" : ".71em").style("text-anchor", "middle"), it.attr("d", "M" + lt[0] + "," + zt * a + "V0H" + lt[1] + "V" + zt * a)) : (H = l0, ht = "y", Tt = "x", kt = "y2", mt = "x2", Ct.attr("dy", ".32em").style("text-anchor", zt < 0 ? "end" : "start"), it.attr("d", "M" + zt * a + "," + lt[0] + "H0V" + lt[1] + "H" + zt * a)), nt.attr(mt, zt * o), Vt.attr(Tt, zt * q), xt.attr(kt, 0).attr(mt, zt * o), Pt.attr(ht, 0).attr(Tt, zt * q), S.rangeBand) {
              var Dt = S, Xt = Dt.rangeBand() / 2;
              k = S = function(pe) {
                return Dt(pe) + Xt;
              };
            } else k.rangeBand ? k = S : I.call(H, S, k);
            L.call(H, k, S), G.call(H, S, S);
          });
        }
        return f.scale = function(g) {
          return arguments.length ? (t = g, f) : t;
        }, f.orient = function(g) {
          return arguments.length ? (r = g in i0 ? g + "" : gd, f) : r;
        }, f.ticks = function() {
          return arguments.length ? (u = s(arguments), f) : u;
        }, f.tickValues = function(g) {
          return arguments.length ? (p = g, f) : p;
        }, f.tickFormat = function(g) {
          return arguments.length ? (c = g, f) : c;
        }, f.tickSize = function(g) {
          var _ = arguments.length;
          return _ ? (o = +g, a = +arguments[_ - 1], f) : o;
        }, f.innerTickSize = function(g) {
          return arguments.length ? (o = +g, f) : o;
        }, f.outerTickSize = function(g) {
          return arguments.length ? (a = +g, f) : a;
        }, f.tickPadding = function(g) {
          return arguments.length ? (l = +g, f) : l;
        }, f.tickSubdivide = function() {
          return arguments.length && f;
        }, f;
      };
      var gd = "bottom", i0 = {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      };
      function s0(t, r, o) {
        t.attr("transform", function(a) {
          var l = r(a);
          return "translate(" + (isFinite(l) ? l : o(a)) + ",0)";
        });
      }
      function l0(t, r, o) {
        t.attr("transform", function(a) {
          var l = r(a);
          return "translate(0," + (isFinite(l) ? l : o(a)) + ")";
        });
      }
      n.svg.brush = function() {
        var t = $e(_, "brushstart", "brush", "brushend"), r = null, o = null, a = [0, 0], l = [0, 0], u, p, c = !0, f = !0, g = Qs[0];
        function _(M) {
          M.each(function() {
            var L = n.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", Y).on("touchstart.brush", Y), I = L.selectAll(".background").data([0]);
            I.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), L.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
            var G = L.selectAll(".resize").data(g, yt);
            G.exit().remove(), G.enter().append("g").attr("class", function(st) {
              return "resize " + st;
            }).style("cursor", function(st) {
              return u0[st];
            }).append("rect").attr("x", function(st) {
              return /[ew]$/.test(st) ? -3 : null;
            }).attr("y", function(st) {
              return /^[ns]/.test(st) ? -3 : null;
            }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), G.style("display", _.empty() ? "none" : null);
            var q = n.transition(L), H = n.transition(I), lt;
            r && (lt = ai(r), H.attr("x", lt[0]).attr("width", lt[1] - lt[0]), S(q)), o && (lt = ai(o), H.attr("y", lt[0]).attr("height", lt[1] - lt[0]), P(q)), k(q);
          });
        }
        _.event = function(M) {
          M.each(function() {
            var L = t.of(this, arguments), I = {
              x: a,
              y: l,
              i: u,
              j: p
            }, G = this.__chart__ || I;
            this.__chart__ = I, oo ? n.select(this).transition().each("start.brush", function() {
              u = G.i, p = G.j, a = G.x, l = G.y, L({
                type: "brushstart"
              });
            }).tween("brush:brush", function() {
              var q = oi(a, I.x), H = oi(l, I.y);
              return u = p = null, function(lt) {
                a = I.x = q(lt), l = I.y = H(lt), L({
                  type: "brush",
                  mode: "resize"
                });
              };
            }).each("end.brush", function() {
              u = I.i, p = I.j, L({
                type: "brush",
                mode: "resize"
              }), L({
                type: "brushend"
              });
            }) : (L({
              type: "brushstart"
            }), L({
              type: "brush",
              mode: "resize"
            }), L({
              type: "brushend"
            }));
          });
        };
        function k(M) {
          M.selectAll(".resize").attr("transform", function(L) {
            return "translate(" + a[+/e$/.test(L)] + "," + l[+/^s/.test(L)] + ")";
          });
        }
        function S(M) {
          M.select(".extent").attr("x", a[0]), M.selectAll(".extent,.n>rect,.s>rect").attr("width", a[1] - a[0]);
        }
        function P(M) {
          M.select(".extent").attr("y", l[0]), M.selectAll(".extent,.e>rect,.w>rect").attr("height", l[1] - l[0]);
        }
        function Y() {
          var M = this, L = n.select(n.event.target), I = t.of(M, arguments), G = n.select(M), q = L.datum(), H = !/^(n|s)$/.test(q) && r, lt = !/^(e|w)$/.test(q) && o, st = L.classed("extent"), it = ae(M), nt, xt = n.mouse(M), Ct, Vt = n.select(m(M)).on("keydown.brush", ht).on("keyup.brush", kt);
          if (n.event.changedTouches ? Vt.on("touchmove.brush", Tt).on("touchend.brush", Dt) : Vt.on("mousemove.brush", Tt).on("mouseup.brush", Dt), G.interrupt().selectAll("*").interrupt(), st)
            xt[0] = a[0] - xt[0], xt[1] = l[0] - xt[1];
          else if (q) {
            var Pt = +/w$/.test(q), zt = +/^n/.test(q);
            Ct = [a[1 - Pt] - xt[0], l[1 - zt] - xt[1]], xt[0] = a[Pt], xt[1] = l[zt];
          } else n.event.altKey && (nt = xt.slice());
          G.style("pointer-events", "none").selectAll(".resize").style("display", null), n.select("body").style("cursor", L.style("cursor")), I({
            type: "brushstart"
          }), Tt();
          function ht() {
            n.event.keyCode == 32 && (st || (nt = null, xt[0] -= a[1], xt[1] -= l[1], st = 2), fe());
          }
          function kt() {
            n.event.keyCode == 32 && st == 2 && (xt[0] += a[1], xt[1] += l[1], st = 0, fe());
          }
          function Tt() {
            var Xt = n.mouse(M), pe = !1;
            Ct && (Xt[0] += Ct[0], Xt[1] += Ct[1]), st || (n.event.altKey ? (nt || (nt = [(a[0] + a[1]) / 2, (l[0] + l[1]) / 2]), xt[0] = a[+(Xt[0] < nt[0])], xt[1] = l[+(Xt[1] < nt[1])]) : nt = null), H && mt(Xt, r, 0) && (S(G), pe = !0), lt && mt(Xt, o, 1) && (P(G), pe = !0), pe && (k(G), I({
              type: "brush",
              mode: st ? "move" : "resize"
            }));
          }
          function mt(Xt, pe, _e) {
            var Ae = ai(pe), Be = Ae[0], Mn = Ae[1], In = xt[_e], Rn = _e ? l : a, Un = Rn[1] - Rn[0], kn, Bn;
            if (st && (Be -= In, Mn -= Un + In), kn = (_e ? f : c) ? Math.max(Be, Math.min(Mn, Xt[_e])) : Xt[_e], st ? Bn = (kn += In) + Un : (nt && (In = Math.max(Be, Math.min(Mn, 2 * nt[_e] - kn))), In < kn ? (Bn = kn, kn = In) : Bn = In), Rn[0] != kn || Rn[1] != Bn)
              return _e ? p = null : u = null, Rn[0] = kn, Rn[1] = Bn, !0;
          }
          function Dt() {
            Tt(), G.style("pointer-events", "all").selectAll(".resize").style("display", _.empty() ? "none" : null), n.select("body").style("cursor", null), Vt.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), it(), I({
              type: "brushend"
            });
          }
        }
        return _.x = function(M) {
          return arguments.length ? (r = M, g = Qs[!r << 1 | !o], _) : r;
        }, _.y = function(M) {
          return arguments.length ? (o = M, g = Qs[!r << 1 | !o], _) : o;
        }, _.clamp = function(M) {
          return arguments.length ? (r && o ? (c = !!M[0], f = !!M[1]) : r ? c = !!M : o && (f = !!M), _) : r && o ? [c, f] : r ? c : o ? f : null;
        }, _.extent = function(M) {
          var L, I, G, q, H;
          return arguments.length ? (r && (L = M[0], I = M[1], o && (L = L[0], I = I[0]), u = [L, I], r.invert && (L = r(L), I = r(I)), I < L && (H = L, L = I, I = H), (L != a[0] || I != a[1]) && (a = [L, I])), o && (G = M[0], q = M[1], r && (G = G[1], q = q[1]), p = [G, q], o.invert && (G = o(G), q = o(q)), q < G && (H = G, G = q, q = H), (G != l[0] || q != l[1]) && (l = [G, q])), _) : (r && (u ? (L = u[0], I = u[1]) : (L = a[0], I = a[1], r.invert && (L = r.invert(L), I = r.invert(I)), I < L && (H = L, L = I, I = H))), o && (p ? (G = p[0], q = p[1]) : (G = l[0], q = l[1], o.invert && (G = o.invert(G), q = o.invert(q)), q < G && (H = G, G = q, q = H))), r && o ? [[L, G], [I, q]] : r ? [L, I] : o && [G, q]);
        }, _.clear = function() {
          return _.empty() || (a = [0, 0], l = [0, 0], u = p = null), _;
        }, _.empty = function() {
          return !!r && a[0] == a[1] || !!o && l[0] == l[1];
        }, n.rebind(_, t, "on");
      };
      var u0 = {
        n: "ns-resize",
        e: "ew-resize",
        s: "ns-resize",
        w: "ew-resize",
        nw: "nwse-resize",
        ne: "nesw-resize",
        se: "nwse-resize",
        sw: "nesw-resize"
      }, Qs = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], Js = Jt.format = Cu.timeFormat, bd = Js.utc, yd = bd("%Y-%m-%dT%H:%M:%S.%LZ");
      Js.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? Zs : yd;
      function Zs(t) {
        return t.toISOString();
      }
      Zs.parse = function(t) {
        var r = new Date(t);
        return isNaN(r) ? null : r;
      }, Zs.toString = yd.toString, Jt.second = Xr(function(t) {
        return new xn(Math.floor(t / 1e3) * 1e3);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 1e3);
      }, function(t) {
        return t.getSeconds();
      }), Jt.seconds = Jt.second.range, Jt.seconds.utc = Jt.second.utc.range, Jt.minute = Xr(function(t) {
        return new xn(Math.floor(t / 6e4) * 6e4);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 6e4);
      }, function(t) {
        return t.getMinutes();
      }), Jt.minutes = Jt.minute.range, Jt.minutes.utc = Jt.minute.utc.range, Jt.hour = Xr(function(t) {
        var r = t.getTimezoneOffset() / 60;
        return new xn((Math.floor(t / 36e5 - r) + r) * 36e5);
      }, function(t, r) {
        t.setTime(t.getTime() + Math.floor(r) * 36e5);
      }, function(t) {
        return t.getHours();
      }), Jt.hours = Jt.hour.range, Jt.hours.utc = Jt.hour.utc.range, Jt.month = Xr(function(t) {
        return t = Jt.day(t), t.setDate(1), t;
      }, function(t, r) {
        t.setMonth(t.getMonth() + r);
      }, function(t) {
        return t.getMonth();
      }), Jt.months = Jt.month.range, Jt.months.utc = Jt.month.utc.range;
      function tl(t, r, o) {
        function a(u) {
          return t(u);
        }
        a.invert = function(u) {
          return ao(t.invert(u));
        }, a.domain = function(u) {
          return arguments.length ? (t.domain(u), a) : t.domain().map(ao);
        };
        function l(u, p) {
          var c = u[1] - u[0], f = c / p, g = n.bisect(bi, f);
          return g == bi.length ? [r.year, Ao(u.map(function(_) {
            return _ / 31536e6;
          }), p)[2]] : g ? r[f / bi[g - 1] < bi[g] / f ? g - 1 : g] : [d0, Ao(u, p)[2]];
        }
        return a.nice = function(u, p) {
          var c = a.domain(), f = Lo(c), g = u == null ? l(f, 10) : typeof u == "number" && l(f, u);
          g && (u = g[0], p = g[1]);
          function _(k) {
            return !isNaN(k) && !u.range(k, ao(+k + 1), p).length;
          }
          return a.domain(ii(c, p > 1 ? {
            floor: function(k) {
              for (; _(k = u.floor(k)); ) k = ao(k - 1);
              return k;
            },
            ceil: function(k) {
              for (; _(k = u.ceil(k)); ) k = ao(+k + 1);
              return k;
            }
          } : u));
        }, a.ticks = function(u, p) {
          var c = Lo(a.domain()), f = u == null ? l(c, 10) : typeof u == "number" ? l(c, u) : !u.range && [{
            range: u
          }, p];
          return f && (u = f[0], p = f[1]), u.range(c[0], ao(+c[1] + 1), p < 1 ? 1 : p);
        }, a.tickFormat = function() {
          return o;
        }, a.copy = function() {
          return tl(t.copy(), r, o);
        }, zs(a, t);
      }
      function ao(t) {
        return new Date(t);
      }
      var bi = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], el = [[Jt.second, 1], [Jt.second, 5], [Jt.second, 15], [Jt.second, 30], [Jt.minute, 1], [Jt.minute, 5], [Jt.minute, 15], [Jt.minute, 30], [Jt.hour, 1], [Jt.hour, 3], [Jt.hour, 6], [Jt.hour, 12], [Jt.day, 1], [Jt.day, 2], [Jt.week, 1], [Jt.month, 1], [Jt.month, 3], [Jt.year, 1]], c0 = Js.multi([[".%L", function(t) {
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
      }], ["%Y", Ko]]), d0 = {
        range: function(t, r, o) {
          return n.range(Math.ceil(t / o) * o, +r, o).map(ao);
        },
        floor: yt,
        ceil: yt
      };
      el.year = Jt.year, Jt.scale = function() {
        return tl(n.scale.linear(), el, c0);
      };
      var _d = el.map(function(t) {
        return [t[0].utc, t[1]];
      }), p0 = bd.multi([[".%L", function(t) {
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
      }], ["%Y", Ko]]);
      _d.year = Jt.year.utc, Jt.scale.utc = function() {
        return tl(n.scale.linear(), _d, p0);
      }, n.text = ls(function(t) {
        return t.responseText;
      }), n.json = function(t, r) {
        return Da(t, "application/json", f0, r);
      };
      function f0(t) {
        return JSON.parse(t.responseText);
      }
      n.html = function(t, r) {
        return Da(t, "text/html", h0, r);
      };
      function h0(t) {
        var r = d.createRange();
        return r.selectNode(d.body), r.createContextualFragment(t.responseText);
      }
      n.xml = ls(function(t) {
        return t.responseXML;
      }), e.exports ? e.exports = n : this.d3 = n;
    }).call(globalThis);
  })(bl)), bl.exports;
}
var y3 = b3();
const Fn = /* @__PURE__ */ g3(y3), _3 = { id: "card_inventorygraph" }, v3 = { class: "card-title text-capitalize fs-5 me-auto" }, w3 = { class: "table table-sm table-borderless" }, x3 = {
  role: "gridcell",
  "aria-describedby": "grid_graph"
}, k3 = {
  __name: "InventoryGraphCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const n = Yy(Fn), { t: i } = vn({
      useScope: "global",
      inheritLocale: !0
    }), s = Nn(), d = e, h = ye(null);
    let m = null;
    const b = jt(() => {
      var B;
      return ((B = d.widget[1]) == null ? void 0 : B.collapsed) ?? !1;
    }), v = () => {
      var B;
      (B = d.widget) != null && B[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: d.widget[0], state: !b.value }
        })
      );
    }, E = jt(() => {
      var B;
      return ((B = s.operationplan) == null ? void 0 : B.inventoryreport) || [];
    }), C = jt(() => E.value.length > 0), N = jt(() => window.url_prefix || "");
    function w() {
      var xe;
      if (!h.value || (Fn.select(h.value).select("svg").remove(), !C.value)) return;
      const B = E.value, R = { top: 10, right: 10, bottom: 30, left: 40 }, V = h.value.getBoundingClientRect(), O = Math.max((V.width || 600) - R.left - R.right, 0), D = (V.height || 400) - R.top - R.bottom, Q = [];
      let X = 0;
      for (const Et of B)
        Q.push(Et[0]), X = Math.max(Et[0].length, X);
      const ct = Fn.scale.ordinal().domain(Q).rangeRoundBands([0, O], 0), gt = ct.rangeBand();
      let J = 0, Rt = 0;
      const vt = [];
      for (const Et of B) {
        vt.push({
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
          buffer: (xe = s.operationplan) == null ? void 0 : xe.buffer,
          startdate: Et[1],
          enddate: Et[2]
        });
        const ce = Et.slice(4), qt = Math.min(...ce), fe = Math.max(...ce);
        qt < Rt && (Rt = qt), fe > J && (J = fe);
      }
      const At = Fn.scale.linear().domain([Rt, J]).rangeRound([D, 0]), Ut = At(0), ee = Fn.select(h.value).append("svg").attr("class", "graphcell").attr("width", O + R.left + R.right).attr("height", D + R.top + R.bottom).append("g").attr("transform", `translate(${R.left},${R.top})`);
      ee.selectAll("g").data(vt).enter().append("g").attr("transform", (Et) => `translate(${ct(Et.bucket)},0)`).each(function(Et) {
        const ce = Fn.select(this);
        if (Et.produced_total > 0) {
          const qt = At(Et.produced_total), fe = At(Et.produced_confirmed);
          Et.produced_confirmed > 0 && ce.append("rect").attr("width", gt / 2).attr("height", Ut - fe).attr("x", gt / 2).attr("y", fe).style("fill", "var(--frepple-color-produced-confirmed, #113C5E)"), Et.produced_proposed > 0 && ce.append("rect").attr("width", gt / 2).attr("height", fe - qt).attr("x", gt / 2).attr("y", qt).style("fill", "var(--frepple-color-produced, #2B95EC)");
        }
        if (Et.consumed_total > 0) {
          const qt = At(Et.consumed_total), fe = At(Et.consumed_confirmed);
          Et.consumed_confirmed > 0 && ce.append("rect").attr("width", gt / 2).attr("height", Ut - fe).attr("y", fe).style("fill", "var(--frepple-color-consumed-confirmed, #7B5E08)"), Et.consumed_proposed > 0 && ce.append("rect").attr("width", gt / 2).attr("height", fe - qt).attr("y", qt).style("fill", "var(--frepple-color-consumed, #F6BD0F)");
        }
        ce.append("rect").attr("height", D).attr("width", gt).attr("fill-opacity", (qt) => qt.startinv >= 0 && (qt.startinv >= qt.safetystock || qt.safetystock === 0) ? 0 : 0.2).attr("fill", (qt) => {
          let fe;
          if (qt.startinv < 0)
            fe = 0;
          else {
            if (qt.startinv >= qt.safetystock || qt.safetystock === 0)
              return null;
            fe = Math.round(qt.startinv / qt.safetystock * 165);
          }
          const Re = `gradient_${fe}`;
          if (Fn.select(`#${Re}`).empty()) {
            const Le = Fn.select("#gradients").append("linearGradient").attr("id", Re).attr("x1", 0).attr("x2", 0).attr("y1", 0).attr("y2", 1);
            Le.append("stop").attr("offset", "0%").attr("stop-color", `rgb(255,${fe},0)`).attr("stop-opacity", 0), Le.append("stop").attr("offset", "40%").attr("stop-color", `rgb(255,${fe},0)`).attr("stop-opacity", 1), Le.append("stop").attr("offset", "60%").attr("stop-color", `rgb(255,${fe},0)`).attr("stop-opacity", 1), Le.append("stop").attr("offset", "100%").attr("stop-color", `rgb(255,${fe},0)`).attr("stop-opacity", 0);
          }
          return `url(#${Re})`;
        }).on("click", (qt) => {
          Fn.event.defaultPrevented || qt.produced_total === 0 && qt.consumed_total === 0 || (n.hideTooltip(), window.location = `${N.value}/data/input/operationplanmaterial/buffer/${yn(qt.buffer)}/?noautofilter&flowdate__gte=${qt.startdate}&flowdate__lt=${qt.enddate}`, Fn.event.stopPropagation());
        }).on("mouseenter", (qt) => {
          const fe = `
            <div style="text-align:center; font-weight:bold">${qt.bucket}</div>
            <table>
              <tr><td class="text-capitalize pe-3">${i("start inventory")}</td><td class="text-end">${Je(qt.startinv)}</td></tr>
              <tr><td class="text-capitalize pe-3">${i("produced total")}</td><td class="text-end">+&nbsp;${Je(qt.produced_total)}</td></tr>
              <tr><td class="text-capitalize pe-3 px-3">${i("produced proposed")}</td><td class="text-end">${Je(qt.produced_proposed)}</td></tr>
              <tr><td class="text-capitalize pe-3 px-3">${i("produced confirmed")}</td><td class="text-end">${Je(qt.produced_confirmed)}</td></tr>
              <tr><td class="text-capitalize pe-3">${i("consumed total")}</td><td class="text-end">-&nbsp;${Je(qt.consumed_total)}</td></tr>
              <tr><td class="text-capitalize pe-3 px-3">${i("consumed proposed")}</td><td class="text-end">${Je(qt.consumed_proposed)}</td></tr>
              <tr><td class="text-capitalize pe-3 px-3">${i("consumed confirmed")}</td><td class="text-end">${Je(qt.consumed_confirmed)}</td></tr>
              <tr><td class="text-capitalize pe-3">${i("end inventory")}</td><td class="text-end">=&nbsp;${Je(qt.endinv)}</td></tr>
              <tr><td class="text-capitalize pe-3">${i("safety stock")}</td><td class="text-end">${Je(qt.safetystock)}</td></tr>
            </table>
          `;
          n.showTooltip(fe);
        }).on("mouseleave", () => {
          n.hideTooltip();
        }).on("mousemove", () => {
          n.moveTooltip();
        });
      });
      const ne = Fn.svg.axis().scale(At).orient("left").tickFormat(Fn.format("s"));
      ee.append("g").attr("class", "y axis").call(ne), Rt < 0 && J > 0 && ee.append("line").attr("x1", 0).attr("x2", O).attr("y1", At(0)).attr("y2", At(0)).attr("stroke-width", 1).attr("stroke", "black").attr("shape-rendering", "crispEdges");
      const dt = Fn.svg.line().x((Et) => ct(Et.bucket) + gt / 2).y((Et) => At(Et.startinv));
      ee.append("path").attr("class", "graphline").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("d", dt(vt));
      const ge = Fn.svg.line().x((Et) => ct(Et.bucket) + gt / 2).y((Et) => At(Et.safetystock));
      ee.append("path").attr("class", "graphline").attr("stroke", "var(--frepple-color-safetystock, #FF0000)").attr("d", ge(vt));
      const yt = Math.ceil(B.length / O * X * 10), Mt = [];
      for (let Et = 0; Et < B.length; Et++)
        Et % yt === 0 && Mt.push(B[Et][0]);
      const re = Fn.svg.axis().scale(ct).tickValues(Mt).orient("bottom");
      ee.append("g").attr("class", "x axis").attr("transform", `translate(0,${D})`).call(re);
    }
    const F = Rl(w, 150);
    return Kn(
      () => {
        var B;
        return [(B = s.operationplan) == null ? void 0 : B.reference, E.value.length];
      },
      async () => {
        await po(), w();
      }
    ), _o(async () => {
      if (h.value) {
        const B = document.getElementById("widget_inventorygraph");
        B && (m = new ResizeObserver((R) => {
          const { width: V, height: O } = R[0].contentRect;
          V > 0 && O > 0 && F();
        }), m.observe(B)), await po(), w();
      }
    }), Up(() => {
      m && m.disconnect();
    }), (B, R) => (T(), A("div", _3, [
      y("div", {
        class: "card-header d-flex align-items-center",
        onClick: v,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_inventorygraph",
        "aria-expanded": "false",
        "aria-controls": "widget_inventorygraph"
      }, [
        y("h5", v3, j(x(i)("inventory")), 1),
        R[0] || (R[0] = y("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      y("div", {
        id: "widget_inventorygraph",
        class: Se(["card-body collapse overflow-hidden", { show: !b.value }])
      }, [
        y("table", w3, [
          y("tbody", null, [
            y("tr", null, [
              y("td", x3, [
                y("div", {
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
}, E3 = { class: "card-title text-capitalize fs-5 me-auto" }, S3 = {
  id: "inventory_table",
  class: "table-responsive"
}, C3 = { class: "table table-sm table-hover table-borderless" }, O3 = ["id"], D3 = { class: "text-nowrap" }, M3 = { class: "text-center" }, R3 = {
  key: 0,
  class: "text-capitalize"
}, T3 = {
  key: 1,
  class: "text-capitalize"
}, L3 = { style: { position: "sticky", left: "0px", background: "var(--bs-card-bg)" } }, A3 = { class: "text-capitalize text-nowrap" }, N3 = {
  __name: "InventoryDataCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = vn({
      useScope: "global",
      inheritLocale: !0
    }), i = Nn(), s = jt(() => i.operationplan || {}), d = jt(() => s.value.inventoryreport || []), h = [
      n("start inventory"),
      n("safety stock"),
      n("total consumed"),
      n("consumed proposed"),
      n("consumed confirmed"),
      n("total produced"),
      n("produced proposed"),
      n("produced confirmed"),
      n("end inventory")
    ], m = e, b = jt(() => {
      var N;
      return ((N = m.widget[1]) == null ? void 0 : N.collapsed) ?? !1;
    }), v = () => {
      var N;
      (N = m.widget) != null && N[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: m.widget[0], state: !b.value }
        })
      );
    }, E = jt(() => (d.value || []).map((N) => {
      const w = Array.isArray(N) ? N.slice(4).map((X) => X ?? "") : [], F = w[0] ?? 0, B = w[1] ?? 0;
      let R = !1;
      (F < B || F < 0) && (R = !0);
      let V = !1, O = null;
      R ? (O = 0, V = !0) : w[0] >= w[1] || w[1] === 0 ? V = !1 : (O = Math.round(w[0] / w[1] * 165), V = !0);
      const D = V ? `background: linear-gradient(white 0%, rgba(255,${O},0,0.2) 40%, rgba(255,${O},0,0.2) 60%, white 100%);` : "background: var(--bs-card-bg);", Q = `${N[1] ? N[1] : ""} - ${N[2] ? N[2] : ""}`;
      return {
        label: N[0] || "",
        italic: !!N[3],
        title: Q,
        values: w,
        style: D,
        isRed: R
      };
    }));
    function C(N, w) {
      if (N === "" || N === null || N === void 0) return "";
      const F = Number(N);
      return w !== 0 && w !== 8 && F === 0 ? "" : Je(F);
    }
    return (N, w) => {
      const F = va("tooltip");
      return T(), A("div", null, [
        y("div", {
          class: "card-header d-flex align-items-center",
          onClick: v,
          "data-bs-toggle": "collapse",
          "data-bs-target": "#widget_inventorydata",
          "aria-expanded": "false",
          "aria-controls": "widget_inventorydata"
        }, [
          y("h5", E3, j(x(n)("inventory")), 1),
          w[0] || (w[0] = y("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
        ]),
        y("div", {
          class: Se(["card-body collapse", b.value ? "" : "show"]),
          id: "widget_inventorydata"
        }, [
          y("div", S3, [
            y("table", C3, [
              y("colgroup", null, [
                w[1] || (w[1] = y("col", null, null, -1)),
                (T(!0), A(me, null, Me(E.value, (B, R) => (T(), A("col", {
                  key: R,
                  id: `col${R}`,
                  style: _r(B.style)
                }, null, 12, O3))), 128))
              ]),
              y("thead", D3, [
                y("tr", M3, [
                  w[2] || (w[2] = y("td", { style: { position: "sticky", left: "0px", background: "var(--bs-card-bg)" } }, null, -1)),
                  (T(!0), A(me, null, Me(E.value, (B, R) => Oe((T(), A("td", {
                    key: R,
                    "data-bs-placement": "top",
                    style: { background: "var(--bs-card-bg)" }
                  }, [
                    B.italic ? (T(), A("span", R3, j(B.label), 1)) : (T(), A("b", T3, j(B.label), 1))
                  ])), [
                    [F, B.title]
                  ])), 128))
                ])
              ]),
              y("tbody", null, [
                (T(), A(me, null, Me(h, (B, R) => y("tr", { key: R }, [
                  y("td", L3, [
                    y("span", A3, j(B), 1)
                  ]),
                  (T(!0), A(me, null, Me(E.value, (V, O) => {
                    var D;
                    return T(), A("td", {
                      key: O,
                      class: "text-center",
                      style: _r(
                        V.isRed && R === 0 ? "color: red; font-weight: bold;" : ""
                      )
                    }, j(C((D = V.values) == null ? void 0 : D[R], R)), 5);
                  }), 128))
                ])), 64))
              ])
            ])
          ])
        ], 2)
      ]);
    };
  }
}, P3 = { class: "card-title text-capitalize fs-5 me-auto" }, $3 = { class: "table table-sm table-hover table-borderless" }, I3 = { class: "text-capitalize" }, F3 = { class: "text-capitalize" }, q3 = { class: "text-capitalize" }, z3 = { key: 0 }, j3 = { colspan: "3" }, U3 = { colspan: "3" }, B3 = {
  __name: "ProblemsCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = vn({
      useScope: "global",
      inheritLocale: !0
    }), i = Nn(), s = e, d = jt(() => {
      var w;
      return ((w = s.widget[1]) == null ? void 0 : w.collapsed) ?? !1;
    }), h = () => {
      var w;
      (w = s.widget) != null && w[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !d.value }
        })
      );
    }, m = jt(() => {
      var w;
      return ((w = i.operationplan) == null ? void 0 : w.problems) || [];
    }), b = jt(() => m.value.length > 0), v = jt(() => {
      var w;
      return ((w = i.operationplan) == null ? void 0 : w.info) || "";
    }), E = jt(() => v.value ? v.value.split(`
`).filter((w) => w.trim() !== "") : []), C = jt(() => E.value.length > 0), N = jt(() => b.value || C.value);
    return (w, F) => (T(), A("div", null, [
      y("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_problems",
        "aria-expanded": "false",
        "aria-controls": "widget_problems"
      }, [
        y("h5", P3, j(x(n)("problems")), 1),
        F[0] || (F[0] = y("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      y("div", {
        id: "widget_problems",
        class: Se(["card-body collapse", { show: !d.value }])
      }, [
        y("table", $3, [
          y("thead", null, [
            y("tr", null, [
              y("td", null, [
                y("b", I3, j(x(n)("name")), 1)
              ]),
              y("td", null, [
                y("b", F3, j(x(n)("start")), 1)
              ]),
              y("td", null, [
                y("b", q3, j(x(n)("end")), 1)
              ])
            ])
          ]),
          y("tbody", null, [
            N.value ? ut("", !0) : (T(), A("tr", z3, [
              y("td", j3, j(x(n)("no problems")), 1)
            ])),
            (T(!0), A(me, null, Me(m.value, (B, R) => (T(), A("tr", {
              key: `problem-${R}`
            }, [
              y("td", null, j(B.description), 1),
              y("td", null, j(B.start), 1),
              y("td", null, j(B.end), 1)
            ]))), 128)),
            (T(!0), A(me, null, Me(E.value, (B, R) => (T(), A("tr", {
              key: `info-${R}`
            }, [
              y("td", U3, j(B), 1)
            ]))), 128))
          ])
        ])
      ], 2)
    ]));
  }
}, H3 = { class: "card-title text-capitalize fs-5 me-auto" }, V3 = { class: "table table-sm table-hover table-borderless" }, W3 = { class: "text-capitalize" }, Y3 = { key: 0 }, G3 = { class: "text-capitalize" }, K3 = { key: 0 }, X3 = ["colspan"], Q3 = { key: 0 }, J3 = ["href"], Z3 = {
  key: 1,
  style: { "white-space": "nowrap" }
}, t2 = { class: "dropdown d-inline-flex align-items-center" }, e2 = {
  class: "form-control w-auto dropdown-toggle",
  "data-bs-toggle": "dropdown",
  type: "button",
  style: { "min-width": "150px" }
}, n2 = { class: "dropdown-menu" }, r2 = ["onClick"], o2 = ["onClick"], a2 = ["href"], i2 = { key: 2 }, s2 = {
  __name: "ResourcesCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = vn({
      useScope: "global",
      inheritLocale: !0
    }), i = Nn(), s = e, d = jt(() => {
      var B;
      return ((B = s.widget[1]) == null ? void 0 : B.collapsed) ?? !1;
    }), h = () => {
      var B;
      (B = s.widget) != null && B[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !d.value }
        })
      );
    }, m = jt(() => i.selectedOperationplans.length > 1), b = jt(() => i.multiSelectLoadplans), v = jt(() => {
      var B;
      if (m.value && i.selectedOperationplans.length > 0) {
        const R = /* @__PURE__ */ new Map();
        return i.selectedOperationplans.forEach((V) => {
          var Q;
          const O = typeof V == "string" ? V : V.reference || V.operationplan__reference, D = ((Q = b.value) == null ? void 0 : Q[O]) || V.loadplans;
          D && D.forEach((X) => {
            var gt;
            const ct = (gt = X.resource) == null ? void 0 : gt.name;
            if (ct)
              if (R.has(ct)) {
                const J = R.get(ct);
                J.quantity += X.quantity || 0, J.references.push(X.reference || O), (X.alternates || []).forEach(
                  (Rt) => J.alternates.add(Rt.name)
                );
              } else
                R.set(ct, {
                  resource: X.resource,
                  quantity: X.quantity || 0,
                  references: [X.reference || O],
                  alternates: new Set((X.alternates || []).map((J) => J.name))
                });
          });
        }), Array.from(R.values()).map((V) => ({
          resource: V.resource,
          quantity: V.quantity,
          reference: V.references.join(", "),
          alternates: Array.from(V.alternates).map((O) => ({ name: O }))
        }));
      }
      return ((B = i.operationplan) == null ? void 0 : B.loadplans) || [];
    }), E = jt(() => v.value.length > 0);
    Kn(
      () => [m.value, i.selectedOperationplans],
      async ([B, R]) => {
        B && R && R.length > 0 && await i.fetchMultiSelectLoadplans(R);
      },
      { immediate: !0 }
    );
    const C = jt(() => window.url_prefix || "");
    function N(B, R) {
      var Q, X;
      const V = B.resource.name;
      if (R === V) return;
      const O = v.value.findIndex(
        (ct) => ct.resource.name === V
      );
      if (O === -1) return;
      const D = v.value[O];
      if (D.resource.name = R, D.alternates && (D.alternates = D.alternates.map((ct) => ct.name === R ? { ...ct, name: V } : ct)), s.mode && (s.mode.startsWith("calendar") || s.mode === "kanban")) {
        const ct = ((Q = i.operationplan) == null ? void 0 : Q.reference) || ((X = i.operationplan) == null ? void 0 : X.operationplan__reference);
        if (ct) {
          const gt = v.value.map((J) => {
            var Rt;
            return [
              (Rt = J.resource) == null ? void 0 : Rt.name,
              J.quantity,
              ct
            ];
          });
          i.trackOperationplanChanges(ct, "resource", gt), window.isDataSaved = !1;
        }
      } else
        w(V, R);
    }
    function w(B, R) {
      if (typeof window.jQuery > "u") return;
      const V = window.jQuery("#grid");
      if (!V.length) return;
      const O = V.jqGrid("getGridParam", "selarrrow");
      if (!O || O.length === 0) return;
      const D = V.jqGrid("getGridParam", "colModel");
      let Q = D == null ? void 0 : D.find((ct) => ct.name === "resources");
      Q || (Q = D == null ? void 0 : D.find((ct) => ct.name === "resource"));
      let X = D == null ? void 0 : D.find((ct) => ct.name === "reference");
      if (X || (X = D == null ? void 0 : D.find((ct) => ct.name === "operationplan__reference")), !(!Q || !X))
        for (const ct of O) {
          const gt = V.jqGrid("getCell", ct, Q.name);
          if (Q.formatter === "detail" && gt === B)
            V.jqGrid("setCell", ct, Q.name, R, "dirty-cell"), V.jqGrid("setRowData", ct, !1, "edited"), F();
          else if (Q.formatter === "listdetail") {
            const J = V.jqGrid("getCell", ct, X.name), Rt = gt.map((vt) => [
              vt[0] === B ? R : vt[0],
              vt[1],
              J
            ]);
            V.jqGrid("setCell", ct, Q.name, Rt, "dirty-cell"), V.jqGrid("setRowData", ct, !1, "edited"), F();
          }
        }
    }
    function F() {
      var R;
      window.jQuery("#save, #undo").removeClass("btn-primary btn-danger").addClass("btn-danger").prop("disabled", !1);
      const B = (R = window.upload) == null ? void 0 : R.warnUnsavedChanges;
      typeof B == "function" && (window.jQuery(window).off("beforeunload", B), window.jQuery(window).on("beforeunload", B));
    }
    return (B, R) => (T(), A("div", null, [
      y("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_resources",
        "aria-expanded": "false",
        "aria-controls": "widget_resources"
      }, [
        y("h5", H3, j(x(n)("resource")), 1),
        R[2] || (R[2] = y("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      y("div", {
        id: "widget_resources",
        class: Se(["card-body collapse", { show: !d.value }])
      }, [
        y("table", V3, [
          y("thead", null, [
            y("tr", null, [
              y("td", null, [
                y("b", W3, j(x(n)("name")), 1)
              ]),
              m.value ? ut("", !0) : (T(), A("td", Y3, [
                y("b", G3, j(x(n)("quantity")), 1)
              ]))
            ])
          ]),
          y("tbody", null, [
            E.value ? ut("", !0) : (T(), A("tr", K3, [
              y("td", {
                colspan: m.value ? 1 : 2
              }, j(x(n)("no resources")), 9, X3)
            ])),
            (T(!0), A(me, null, Me(v.value, (V, O) => {
              var D, Q, X, ct, gt;
              return T(), A("tr", { key: O }, [
                !V.alternates || V.alternates.length === 0 ? (T(), A("td", Q3, [
                  Wt(j((D = V.resource) == null ? void 0 : D.name) + " ", 1),
                  y("a", {
                    href: `${C.value}/detail/input/resource/${x(yn)((Q = V.resource) == null ? void 0 : Q.name)}/`,
                    onClick: R[0] || (R[0] = Ee(() => {
                    }, ["stop"]))
                  }, [...R[3] || (R[3] = [
                    y("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, J3)
                ])) : (T(), A("td", Z3, [
                  y("div", t2, [
                    y("button", e2, j((X = V.resource) == null ? void 0 : X.name), 1),
                    y("ul", n2, [
                      y("li", null, [
                        y("a", {
                          role: "menuitem",
                          class: "dropdown-item text-capitalize",
                          onClick: Ee((J) => {
                            var Rt;
                            return N(
                              V,
                              (Rt = V.resource) == null ? void 0 : Rt.name
                            );
                          }, ["prevent"])
                        }, j((ct = V.resource) == null ? void 0 : ct.name), 9, r2)
                      ]),
                      (T(!0), A(me, null, Me(V.alternates, (J, Rt) => (T(), A("li", { key: Rt }, [
                        y("a", {
                          role: "menuitem",
                          class: "dropdown-item text-capitalize",
                          onClick: Ee((vt) => N(V, J.name), ["prevent"])
                        }, j(J.name), 9, o2)
                      ]))), 128))
                    ]),
                    y("a", {
                      href: `${C.value}/detail/input/resource/${x(yn)((gt = V.resource) == null ? void 0 : gt.name)}/`,
                      onClick: R[1] || (R[1] = Ee(() => {
                      }, ["stop"]))
                    }, [...R[4] || (R[4] = [
                      y("span", { class: "fa fa-caret-right ps-1" }, null, -1)
                    ])], 8, a2)
                  ])
                ])),
                m.value ? ut("", !0) : (T(), A("td", i2, j(x(Je)(V.quantity || 0)), 1))
              ]);
            }), 128))
          ])
        ])
      ], 2)
    ]));
  }
}, l2 = { class: "card-title text-capitalize fs-5 me-auto" }, u2 = {
  class: "table table-sm table-hover table-borderless",
  style: { "table-layout": "auto", width: "100%" }
}, c2 = { key: 0 }, d2 = { style: { width: "100%", "max-width": "0", overflow: "hidden", "text-overflow": "ellipsis" } }, p2 = { class: "text-capitalize" }, f2 = { class: "w-auto text-center px-3" }, h2 = { class: "text-capitalize text-center" }, m2 = { class: "w-auto text-center px-3" }, g2 = { class: "text-capitalize text-center" }, b2 = { class: "w-auto text-center px-3" }, y2 = { class: "text-capitalize text-center" }, _2 = { class: "w-auto text-center px-3" }, v2 = { class: "text-capitalize text-center" }, w2 = { key: 1 }, x2 = { style: { width: "100%", "max-width": "0", overflow: "hidden", "text-overflow": "ellipsis" } }, k2 = { class: "text-capitalize" }, E2 = { class: "w-auto text-center px-3" }, S2 = { class: "text-capitalize" }, C2 = { class: "w-auto text-center px-3" }, O2 = { class: "text-capitalize" }, D2 = { class: "w-auto text-center px-3" }, M2 = { class: "text-capitalize" }, R2 = { key: 0 }, T2 = { colspan: "5" }, L2 = {
  key: 0,
  style: { width: "100%", "max-width": "0", overflow: "hidden", "text-overflow": "ellipsis" }
}, A2 = { class: "d-flex align-items-center" }, N2 = {
  key: 0,
  class: "text-truncate",
  style: { "min-width": "0", "padding-right": "3px" }
}, P2 = {
  key: 1,
  class: "text-truncate",
  style: { "min-width": "0", "padding-right": "3px" }
}, $2 = ["href"], I2 = {
  key: 1,
  style: { width: "100%", "max-width": "0", overflow: "hidden", "text-overflow": "ellipsis" }
}, F2 = { class: "dropdown d-flex w-100" }, q2 = {
  class: "btn btn-primary text-capitalize",
  "data-bs-toggle": "dropdown",
  type: "button",
  style: { "min-width": "150px" }
}, z2 = { class: "dropdown-menu" }, j2 = ["onClick"], U2 = ["onClick"], B2 = {
  key: 2,
  class: "w-auto text-center px-3"
}, H2 = { class: "w-auto text-center px-3" }, V2 = { class: "w-auto text-center px-3" }, W2 = {
  class: "w-auto text-center px-3",
  style: { "white-space": "nowrap" }
}, Y2 = {
  __name: "BuffersCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const n = jt(() => window.url_prefix || ""), { t: i } = vn({
      useScope: "global",
      inheritLocale: !0
    }), s = Nn(), d = e, h = jt(() => {
      var w;
      return ((w = d.widget[1]) == null ? void 0 : w.collapsed) ?? !1;
    }), m = () => {
      var w;
      (w = d.widget) != null && w[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: d.widget[0], state: !h.value }
        })
      );
    }, b = jt(() => {
      const w = s.operationplan;
      return w && w.flowplans && Array.isArray(w.flowplans) && w.flowplans.length > 0;
    }), v = jt(() => s.operationplan.flowplans || []);
    function E(w, F) {
      var R;
      const B = (R = w.buffer) == null ? void 0 : R.item;
      if (F !== B) {
        const V = s.operationplan;
        if (V && V.flowplans) {
          const O = V.flowplans.find(
            (D) => {
              var Q;
              return ((Q = D.buffer) == null ? void 0 : Q.item) === B;
            }
          );
          O && (O.buffer.item = F, C(B, F), N());
        }
      }
    }
    function C(w, F) {
      var Q;
      const B = document.querySelector("#grid");
      if (!B) return;
      const R = window.jQuery(B), V = R.jqGrid("getGridParam", "selarrrow"), O = (Q = R.jqGrid("getGridParam", "colModel")) == null ? void 0 : Q.find((X) => X.name === "material");
      if (!O || !V) return;
      const D = R.jqGrid("getCell", V, "material");
      if (O.formatter === "detail" && D === w)
        R.jqGrid("setCell", V, "material", F, "dirty-cell"), R.jqGrid("setRowData", V, !1, "edited");
      else if (O.formatter === "listdetail") {
        const X = [], ct = s.operationplan;
        ct && ct.flowplans && ct.flowplans.forEach((gt) => {
          var J;
          X.push([(J = gt.buffer) == null ? void 0 : J.item, gt.quantity]);
        }), R.jqGrid("setCell", V, "material", X, "dirty-cell"), R.jqGrid("setRowData", V, !1, "edited");
      }
    }
    function N() {
      const w = document.querySelector("#save"), F = document.querySelector("#undo");
      w && (w.classList.remove("btn-primary"), w.classList.add("btn-danger"), w.disabled = !1), F && (F.classList.remove("btn-primary"), F.classList.add("btn-danger"), F.disabled = !1);
    }
    return (w, F) => {
      const B = va("tooltip");
      return T(), A("div", null, [
        y("div", {
          class: "card-header d-flex align-items-center",
          onClick: m,
          "data-bs-toggle": "collapse",
          "data-bs-target": "#widget_bufferspanel",
          "aria-expanded": "false",
          "aria-controls": "widget_bufferspanel"
        }, [
          y("h5", l2, j(x(i)("items")), 1),
          F[1] || (F[1] = y("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
        ]),
        y("div", {
          id: "widget_bufferspanel",
          class: Se(["card-body collapse", { show: !h.value }]),
          style: { "max-height": "50vh", "overflow-y": "auto", "overflow-x": "hidden" }
        }, [
          y("table", u2, [
            y("thead", null, [
              x(s).operationplan.type === "DO" ? (T(), A("tr", c2, [
                y("th", d2, [
                  y("b", p2, j(x(i)("item")), 1)
                ]),
                y("th", f2, [
                  y("b", h2, j(x(i)("location")), 1)
                ]),
                y("th", m2, [
                  y("b", g2, j(x(i)("quantity")), 1)
                ]),
                y("th", b2, [
                  y("b", y2, j(x(i)("onhand")), 1)
                ]),
                y("th", _2, [
                  y("b", v2, j(x(i)("date")), 1)
                ])
              ])) : (T(), A("tr", w2, [
                y("th", x2, [
                  y("b", k2, j(x(i)("item")), 1)
                ]),
                y("th", E2, [
                  y("b", S2, j(x(i)("quantity")), 1)
                ]),
                y("th", C2, [
                  y("b", O2, j(x(i)("onhand")), 1)
                ]),
                y("th", D2, [
                  y("b", M2, j(x(i)("date")), 1)
                ])
              ]))
            ]),
            y("tbody", null, [
              b.value ? ut("", !0) : (T(), A("tr", R2, [
                y("td", T2, j(x(i)("no movements")), 1)
              ])),
              (T(!0), A(me, null, Me(v.value, (R, V) => {
                var O, D, Q, X, ct, gt, J, Rt;
                return T(), A("tr", {
                  key: V,
                  class: Se(V === 0 && R.quantity > 0 ? "border-top" : "")
                }, [
                  R.alternates ? (T(), A("td", I2, [
                    y("div", F2, [
                      y("button", q2, j((gt = R.buffer) == null ? void 0 : gt.item), 1),
                      y("ul", z2, [
                        y("li", null, [
                          y("a", {
                            role: "menuitem",
                            class: "dropdown-item text-capitalize",
                            onClick: Ee((vt) => {
                              var At;
                              return E(R, (At = R.buffer) == null ? void 0 : At.item);
                            }, ["prevent"])
                          }, j((J = R.buffer) == null ? void 0 : J.item), 9, j2)
                        ]),
                        (T(!0), A(me, null, Me(R.alternates, (vt, At) => (T(), A("li", { key: At }, [
                          y("a", {
                            role: "menuitem",
                            class: "dropdown-item text-capitalize",
                            onClick: Ee((Ut) => E(R, vt), ["prevent"])
                          }, j(vt), 9, U2)
                        ]))), 128))
                      ])
                    ])
                  ])) : (T(), A("td", L2, [
                    y("div", A2, [
                      (O = R.buffer) != null && O.description ? Oe((T(), A("span", N2, [
                        Wt(j((D = R.buffer) == null ? void 0 : D.item), 1)
                      ])), [
                        [B, R.buffer.description]
                      ]) : Oe((T(), A("span", P2, [
                        Wt(j((Q = R.buffer) == null ? void 0 : Q.item), 1)
                      ])), [
                        [B, (X = R.buffer) == null ? void 0 : X.item]
                      ]),
                      y("a", {
                        href: `${n.value}/detail/input/item/${x(yn)((ct = R.buffer) == null ? void 0 : ct.item)}/`,
                        onClick: F[0] || (F[0] = Ee(() => {
                        }, ["stop"])),
                        class: "flex-shrink-0"
                      }, [...F[2] || (F[2] = [
                        y("span", { class: "fa fa-caret-right" }, null, -1)
                      ])], 8, $2)
                    ])
                  ])),
                  x(s).operationplan.type === "DO" ? (T(), A("td", B2, j((Rt = R.buffer) == null ? void 0 : Rt.location), 1)) : ut("", !0),
                  y("td", H2, j(x(Je)(R.quantity)), 1),
                  y("td", V2, j(x(Je)(R.onhand)), 1),
                  y("td", W2, j(x(zr)(R.date)), 1)
                ], 2);
              }), 128))
            ])
          ])
        ], 2)
      ]);
    };
  }
}, G2 = { class: "card-title text-capitalize fs-5 me-auto" }, K2 = { key: 0 }, X2 = {
  key: 1,
  class: "table-responsive"
}, Q2 = { class: "table table-sm table-hover table-borderless" }, J2 = { class: "text-capitalize" }, Z2 = { class: "text-capitalize" }, tx = { class: "text-capitalize" }, ex = { class: "text-capitalize" }, nx = ["href"], rx = { key: 0 }, ox = {
  key: 1,
  style: { "padding-right": "3px" }
}, ax = ["href"], ix = {
  __name: "DemandPeggingCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = vn({
      useScope: "global",
      inheritLocale: !0
    }), i = Nn(), s = e, d = jt(() => {
      var E;
      return ((E = s.widget[1]) == null ? void 0 : E.collapsed) ?? !1;
    }), h = () => {
      var E;
      (E = s.widget) != null && E[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !d.value }
        })
      );
    }, m = jt(() => {
      var E;
      return ((E = i.operationplan) == null ? void 0 : E.pegging_demand) || [];
    }), b = jt(() => m.value.length > 0), v = jt(() => window.url_prefix || "");
    return (E, C) => {
      const N = va("tooltip");
      return T(), A("div", null, [
        y("div", {
          class: "card-header d-flex align-items-center",
          onClick: h,
          "data-bs-toggle": "collapse",
          "data-bs-target": "#widget_demandpegging",
          "aria-expanded": "false",
          "aria-controls": "widget_demandpegging"
        }, [
          y("h5", G2, j(x(n)("demand")), 1),
          C[2] || (C[2] = y("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
        ]),
        y("div", {
          id: "widget_demandpegging",
          class: Se(["card-body collapse mb-1", { show: !d.value }]),
          style: { "max-height": "15em", overflow: "auto" }
        }, [
          b.value ? (T(), A("div", X2, [
            y("table", Q2, [
              y("thead", null, [
                y("tr", null, [
                  y("td", null, [
                    y("b", J2, j(x(n)("name")), 1)
                  ]),
                  y("td", null, [
                    y("b", Z2, j(x(n)("item")), 1)
                  ]),
                  y("td", null, [
                    y("b", tx, j(x(n)("due")), 1)
                  ]),
                  y("td", null, [
                    y("b", ex, j(x(n)("quantity")), 1)
                  ])
                ])
              ]),
              y("tbody", null, [
                (T(!0), A(me, null, Me(m.value, (w, F) => {
                  var B, R, V, O, D, Q, X, ct, gt, J;
                  return T(), A("tr", { key: F }, [
                    y("td", null, [
                      Wt(j((B = w.demand) == null ? void 0 : B.name) + " ", 1),
                      y("a", {
                        href: `${v.value}${(R = w.demand) != null && R.forecast ? "/detail/forecast/forecast/" : "/detail/input/demand/"}${x(yn)((V = w.demand) == null ? void 0 : V.name)}/`,
                        onClick: C[0] || (C[0] = Ee(() => {
                        }, ["stop"]))
                      }, [...C[3] || (C[3] = [
                        y("span", { class: "fa fa-caret-right" }, null, -1)
                      ])], 8, nx)
                    ]),
                    y("td", null, [
                      (D = (O = w.demand) == null ? void 0 : O.item) != null && D.description ? Oe((T(), A("span", rx, [
                        Wt(j(w.demand.item.name), 1)
                      ])), [
                        [N, w.demand.item.description]
                      ]) : (T(), A("span", ox, j((X = (Q = w.demand) == null ? void 0 : Q.item) == null ? void 0 : X.name), 1)),
                      y("a", {
                        href: `${v.value}/detail/input/item/${x(yn)((gt = (ct = w.demand) == null ? void 0 : ct.item) == null ? void 0 : gt.name)}/`,
                        onClick: C[1] || (C[1] = Ee(() => {
                        }, ["stop"]))
                      }, [...C[4] || (C[4] = [
                        y("span", { class: "fa fa-caret-right" }, null, -1)
                      ])], 8, ax)
                    ]),
                    y("td", null, j((J = w.demand) == null ? void 0 : J.due), 1),
                    y("td", null, j(x(Je)(w.quantity)), 1)
                  ]);
                }), 128))
              ])
            ])
          ])) : (T(), A("div", K2, j(x(n)("There is no demand requiring this supply.")), 1))
        ], 2)
      ]);
    };
  }
}, sx = { class: "card-title text-capitalize fs-5 me-auto" }, lx = { class: "table table-sm table-hover table-borderless" }, ux = { class: "text-capitalize" }, cx = { key: 0 }, dx = { colspan: "8" }, px = ["href"], fx = { key: 0 }, hx = ["href"], mx = ["href"], gx = ["href"], bx = ["href"], yx = ["href"], _x = ["href"], vx = {
  __name: "NetworkStatusCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = vn({
      useScope: "global",
      inheritLocale: !0
    }), i = Nn(), s = e, d = jt(() => {
      var V;
      return ((V = s.widget[1]) == null ? void 0 : V.collapsed) ?? !1;
    }), h = () => {
      var V;
      (V = s.widget) != null && V[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !d.value }
        })
      );
    }, m = jt(() => {
      var V;
      return ((V = i.operationplan) == null ? void 0 : V.network) || [];
    }), b = jt(() => m.value.length > 0), v = jt(() => window.url_prefix || "");
    function E(V, O) {
      return `${v.value}/data/input/operationplanmaterial/buffer/${yn(V + " @ " + O)}/`;
    }
    function C(V, O) {
      return `${E(V, O)}?noautofilter&operationplan__status__in=approved,confirmed&operationplan__type=PO&quantity__gt=0`;
    }
    function N(V, O) {
      return `${E(V, O)}?noautofilter&operationplan__status__in=approved,confirmed&operationplan__type=DO`;
    }
    function w(V, O) {
      return `${E(V, O)}?noautofilter&operationplan__status__in=approved,confirmed&operationplan__type__in=WO,MO&quantity__gt=0`;
    }
    function F(V, O, D) {
      return `${v.value}/data/input/demand/?noautofilter&status__in=open,quote&item=${yn(V)}&location=${yn(O)}&due__lt=${yn(D)}`;
    }
    function B(V, O, D) {
      return `${v.value}/data/input/demand/?noautofilter&status__in=open,quote&item=${yn(V)}&location=${yn(O)}&due__gte=${yn(D)}`;
    }
    const R = [
      "item",
      "location",
      "onhand",
      "purchase orders",
      "distribution orders",
      "manufacturing orders",
      "overdue sales orders",
      "sales orders"
    ];
    return (V, O) => (T(), A("div", null, [
      y("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_networkstatus",
        "aria-expanded": "false",
        "aria-controls": "widget_networkstatus"
      }, [
        y("h5", sx, j(x(n)("network status")), 1),
        O[7] || (O[7] = y("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      y("div", {
        id: "widget_networkstatus",
        class: Se(["card-body collapse", { show: !d.value }])
      }, [
        y("table", lx, [
          y("thead", null, [
            y("tr", null, [
              (T(), A(me, null, Me(R, (D) => y("td", { key: D }, [
                y("b", ux, j(x(n)(D)), 1)
              ])), 64))
            ])
          ]),
          y("tbody", null, [
            b.value ? ut("", !0) : (T(), A("tr", cx, [
              y("td", dx, j(x(n)("no network information")), 1)
            ])),
            (T(!0), A(me, null, Me(m.value, (D, Q) => (T(), A("tr", { key: Q }, [
              y("td", null, [
                Wt(j(D[0]) + " ", 1),
                y("a", {
                  href: `${v.value}/detail/input/item/${x(yn)(D[0])}/`,
                  onClick: O[0] || (O[0] = Ee(() => {
                  }, ["stop"]))
                }, [...O[8] || (O[8] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, px),
                D[1] === !0 ? (T(), A("small", fx, j(x(n)("superseded")), 1)) : ut("", !0)
              ]),
              y("td", null, [
                Wt(j(D[2]) + " ", 1),
                y("a", {
                  href: `${v.value}/detail/input/location/${x(yn)(D[2])}/`,
                  onClick: O[1] || (O[1] = Ee(() => {
                  }, ["stop"]))
                }, [...O[9] || (O[9] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, hx)
              ]),
              y("td", null, j(x(Je)(D[3])), 1),
              y("td", null, [
                Wt(j(x(Je)(D[4])) + " ", 1),
                D[4] > 0 ? (T(), A("a", {
                  key: 0,
                  href: C(D[0], D[2]),
                  onClick: O[2] || (O[2] = Ee(() => {
                  }, ["stop"]))
                }, [...O[10] || (O[10] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, mx)) : ut("", !0)
              ]),
              y("td", null, [
                Wt(j(x(Je)(D[5])) + " ", 1),
                D[5] != 0 ? (T(), A("a", {
                  key: 0,
                  href: N(D[0], D[2]),
                  onClick: O[3] || (O[3] = Ee(() => {
                  }, ["stop"]))
                }, [...O[11] || (O[11] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, gx)) : ut("", !0)
              ]),
              y("td", null, [
                Wt(j(x(Je)(D[6])) + " ", 1),
                D[6] > 0 ? (T(), A("a", {
                  key: 0,
                  href: w(D[0], D[2]),
                  onClick: O[4] || (O[4] = Ee(() => {
                  }, ["stop"]))
                }, [...O[12] || (O[12] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, bx)) : ut("", !0)
              ]),
              y("td", null, [
                Wt(j(x(Je)(D[7])) + " ", 1),
                D[7] > 0 ? (T(), A("a", {
                  key: 0,
                  href: F(D[0], D[2], D[9]),
                  onClick: O[5] || (O[5] = Ee(() => {
                  }, ["stop"]))
                }, [...O[13] || (O[13] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, yx)) : ut("", !0)
              ]),
              y("td", null, [
                Wt(j(x(Je)(D[8])) + " ", 1),
                D[8] > 0 ? (T(), A("a", {
                  key: 0,
                  href: B(D[0], D[2], D[9]),
                  onClick: O[6] || (O[6] = Ee(() => {
                  }, ["stop"]))
                }, [...O[14] || (O[14] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, _x)) : ut("", !0)
              ])
            ]))), 128))
          ])
        ])
      ], 2)
    ]));
  }
}, wx = { class: "card-title text-capitalize fs-5 me-auto" }, xx = { class: "table table-sm table-hover table-borderless" }, kx = { class: "text-capitalize" }, Ex = { class: "text-capitalize" }, Sx = { class: "text-capitalize" }, Cx = { class: "text-capitalize" }, Ox = { class: "text-capitalize" }, Dx = { class: "text-capitalize" }, Mx = { class: "text-capitalize" }, Rx = { class: "text-capitalize" }, Tx = { class: "text-capitalize" }, Lx = { class: "text-capitalize" }, Ax = { key: 0 }, Nx = { colspan: "8" }, Px = ["onClick"], $x = ["onClick"], Ix = {
  key: 2,
  class: "fa fa-fw fa-circle-thin"
}, Fx = { key: 0 }, qx = ["href"], zx = { key: 1 }, jx = ["href"], Ux = { key: 2 }, Bx = ["href"], Hx = { key: 3 }, Vx = ["href"], Wx = { key: 4 }, Yx = ["href"], Gx = { key: 5 }, Kx = { key: 6 }, Xx = ["href"], Qx = { key: 7 }, Jx = ["href"], Zx = ["href"], tk = {
  __name: "DownstreamCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = vn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), i = Nn(), s = i.operationplan, d = e, h = jt(() => {
      var C;
      return ((C = d.widget[1]) == null ? void 0 : C.collapsed) ?? !1;
    }), m = () => {
      var C;
      (C = d.widget) != null && C[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: d.widget[0], state: !h.value }
        })
      );
    }, b = jt(() => i.operationplan.downstreamoperationplans ? i.operationplan.downstreamoperationplans.filter(
      (C) => C[11] != 2
    ) : []), v = jt(() => window.url_prefix || "");
    function E(C, N = null) {
      if (N == null || N === "")
        return `${v.value}${C}`;
      const w = encodeURIComponent(N), F = C.endsWith("/") && !C.includes("?") ? "/" : "";
      return `${v.value}${C}${w}${F}`;
    }
    return (C, N) => (T(), A("div", null, [
      y("div", {
        class: "card-header d-flex align-items-center",
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_downstream",
        "aria-expanded": "false",
        "aria-controls": "widget_downstream",
        onClick: m
      }, [
        y("h5", wx, j(x(n)("downstream operations")), 1),
        N[0] || (N[0] = y("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      y("div", {
        id: "widget_downstream",
        class: Se(["card-body collapse", { show: !h.value }]),
        style: { "max-height": "15em", "overflow-y": "auto", "overflow-x": "hidden" }
      }, [
        y("table", xx, [
          y("thead", null, [
            y("tr", null, [
              y("td", null, [
                y("b", kx, j(x(n)("level")), 1)
              ]),
              y("td", null, [
                y("b", Ex, j(x(n)("reference")), 1)
              ]),
              y("td", null, [
                y("b", Sx, j(x(n)("type")), 1)
              ]),
              y("td", null, [
                y("b", Cx, j(x(n)("operation")), 1)
              ]),
              y("td", null, [
                y("b", Ox, j(x(n)("status")), 1)
              ]),
              y("td", null, [
                y("b", Dx, j(x(n)("item")), 1)
              ]),
              y("td", null, [
                y("b", Mx, j(x(n)("location")), 1)
              ]),
              y("td", null, [
                y("b", Rx, j(x(n)("start date")), 1)
              ]),
              y("td", null, [
                y("b", Tx, j(x(n)("end date")), 1)
              ]),
              y("td", null, [
                y("b", Lx, j(x(n)("quantity")), 1)
              ])
            ])
          ]),
          y("tbody", null, [
            x(s).downstreamoperationplans ? (T(!0), A(me, { key: 1 }, Me(b.value, (w, F) => (T(), A("tr", { key: F }, [
              y("td", null, [
                w[11] == 0 ? (T(), A("span", {
                  key: 0,
                  class: "fa fa-fw fa-caret-right",
                  onClick: (B) => x(i).expandOrCollapse(F, "downstream")
                }, null, 8, Px)) : ut("", !0),
                w[11] == 1 ? (T(), A("span", {
                  key: 1,
                  class: "fa fa-fw fa-caret-down",
                  onClick: (B) => x(i).expandOrCollapse(F, "downstream")
                }, null, 8, $x)) : ut("", !0),
                w[11] == 3 ? (T(), A("span", Ix)) : ut("", !0),
                Wt("  " + j(w[0]), 1)
              ]),
              w[2] === "MO" ? (T(), A("td", Fx, [
                Wt(j(w[1]) + " ", 1),
                y("a", {
                  href: E(
                    "/data/input/manufacturingorder/?noautofilter&parentreference=",
                    w[1]
                  )
                }, [...N[1] || (N[1] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, qx)
              ])) : ut("", !0),
              w[2] === "WO" ? (T(), A("td", zx, [
                Wt(j(w[1]) + " ", 1),
                y("a", {
                  href: E(
                    "/data/input/workorder/?noautofilter&parentreference=",
                    w[1]
                  )
                }, [...N[2] || (N[2] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, jx)
              ])) : ut("", !0),
              w[2] === "DO" ? (T(), A("td", Ux, [
                Wt(j(w[1]) + " ", 1),
                y("a", {
                  href: E(
                    "/data/input/distributionorder/?noautofilter&parentreference=",
                    w[1]
                  )
                }, [...N[3] || (N[3] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Bx)
              ])) : ut("", !0),
              w[2] === "PO" ? (T(), A("td", Hx, [
                Wt(j(w[1]) + " ", 1),
                y("a", {
                  href: E(
                    "/data/input/purchaseorder/?noautofilter&parentreference=",
                    w[1]
                  )
                }, [...N[4] || (N[4] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Vx)
              ])) : ut("", !0),
              w[2] === "DLVR" ? (T(), A("td", Wx, [
                Wt(j(w[1]) + " ", 1),
                y("a", {
                  href: E(
                    "/data/input/deliveryorder/?noautofilter&parentreference=",
                    w[1]
                  )
                }, [...N[5] || (N[5] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Yx)
              ])) : ut("", !0),
              w[2] === "STCK" ? (T(), A("td", Gx, j(w[1]), 1)) : ut("", !0),
              y("td", null, j(w[2]), 1),
              ["MO", "WO"].includes(w[2]) ? (T(), A("td", Kx, [
                Wt(j(w[3]) + " ", 1),
                y("a", {
                  href: E("/detail/input/operation/", w[3]),
                  role: "input/operation"
                }, [...N[6] || (N[6] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Xx)
              ])) : ut("", !0),
              ["MO", "WO"].includes(w[2]) ? ut("", !0) : (T(), A("td", Qx, j(w[3]), 1)),
              y("td", null, j(w[4]), 1),
              y("td", null, [
                Wt(j(w[5]) + " ", 1),
                w[5] ? (T(), A("a", {
                  key: 0,
                  href: E("/detail/input/item/", w[5]),
                  role: "input/item"
                }, [...N[7] || (N[7] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Jx)) : ut("", !0)
              ]),
              y("td", null, [
                Wt(j(w[6]) + " ", 1),
                w[6] ? (T(), A("a", {
                  key: 0,
                  href: E("/detail/input/location/", w[6]),
                  role: "input/location"
                }, [...N[8] || (N[8] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Zx)) : ut("", !0)
              ]),
              y("td", null, j(w[7]), 1),
              y("td", null, j(w[8]), 1),
              y("td", null, j(x(Je)(w[9])) + " / " + j(x(Je)(w[10])), 1)
            ]))), 128)) : (T(), A("tr", Ax, [
              y("td", Nx, j(x(n)("no downstream information")), 1)
            ]))
          ])
        ])
      ], 2)
    ]));
  }
}, ek = { class: "card-title fs-5 me-auto text-capitalize" }, nk = { class: "table table-sm table-hover table-borderless" }, rk = { class: "text-capitalize" }, ok = { class: "text-capitalize" }, ak = { class: "text-capitalize" }, ik = { class: "text-capitalize" }, sk = { class: "text-capitalize" }, lk = { class: "text-capitalize" }, uk = { class: "text-capitalize" }, ck = { class: "text-capitalize" }, dk = { class: "text-capitalize" }, pk = { class: "text-capitalize" }, fk = { key: 0 }, hk = { colspan: "8" }, mk = ["onClick"], gk = ["onClick"], bk = {
  key: 2,
  class: "fa fa-fw fa-circle-thin"
}, yk = { key: 0 }, _k = ["href"], vk = { key: 1 }, wk = ["href"], xk = { key: 2 }, kk = ["href"], Ek = { key: 3 }, Sk = ["href"], Ck = { key: 4 }, Ok = { key: 5 }, Dk = ["href"], Mk = { key: 6 }, Rk = ["href"], Tk = ["href"], Lk = {
  __name: "UpstreamCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = vn({
      useScope: "global",
      // This is crucial for reactivity
      inheritLocale: !0
    }), i = Nn(), s = i.operationplan, d = e, h = jt(() => {
      var C;
      return ((C = d.widget[1]) == null ? void 0 : C.collapsed) ?? !1;
    }), m = () => {
      var C;
      (C = d.widget) != null && C[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: d.widget[0], state: !h.value }
        })
      );
    }, b = jt(() => i.operationplan.upstreamoperationplans ? i.operationplan.upstreamoperationplans.filter(
      (C) => C[11] !== 2
    ) : []), v = jt(() => window.url_prefix || "");
    function E(C, N = null) {
      if (N == null || N === "")
        return `${v.value}${C}`;
      const w = encodeURIComponent(N), F = C.endsWith("/") && !C.includes("?") ? "/" : "";
      return `${v.value}${C}${w}${F}`;
    }
    return (C, N) => (T(), A("div", null, [
      y("div", {
        class: "card-header d-flex align-items-center",
        "data-bs-toggle": "collapse",
        onClick: m,
        "data-bs-target": "#widget_upstream",
        "aria-expanded": "false",
        "aria-controls": "widget_upstream"
      }, [
        y("h5", ek, j(x(n)("upstream operations")), 1),
        N[2] || (N[2] = y("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      y("div", {
        id: "widget_upstream",
        class: Se(["card-body collapse", { show: !h.value }]),
        style: { "max-height": "15em", "overflow-y": "auto", "overflow-x": "hidden" }
      }, [
        y("table", nk, [
          y("thead", null, [
            y("tr", null, [
              y("td", null, [
                y("b", rk, j(x(n)("level")), 1)
              ]),
              y("td", null, [
                y("b", ok, j(x(n)("reference")), 1)
              ]),
              y("td", null, [
                y("b", ak, j(x(n)("type")), 1)
              ]),
              y("td", null, [
                y("b", ik, j(x(n)("operation")), 1)
              ]),
              y("td", null, [
                y("b", sk, j(x(n)("status")), 1)
              ]),
              y("td", null, [
                y("b", lk, j(x(n)("item")), 1)
              ]),
              y("td", null, [
                y("b", uk, j(x(n)("location")), 1)
              ]),
              y("td", null, [
                y("b", ck, j(x(n)("start date")), 1)
              ]),
              y("td", null, [
                y("b", dk, j(x(n)("end date")), 1)
              ]),
              y("td", null, [
                y("b", pk, j(x(n)("quantity")), 1)
              ])
            ])
          ]),
          y("tbody", null, [
            x(s).upstreamoperationplans ? ut("", !0) : (T(), A("tr", fk, [
              y("td", hk, j(x(n)("no upstream information")), 1)
            ])),
            (T(!0), A(me, null, Me(b.value, (w, F) => (T(), A("tr", { key: F }, [
              y("td", null, [
                w[11] == 0 ? (T(), A("span", {
                  key: 0,
                  class: "fa fa-fw fa-caret-right",
                  onClick: (B) => x(i).expandOrCollapse(F, "upstream")
                }, null, 8, mk)) : ut("", !0),
                w[11] == 1 ? (T(), A("span", {
                  key: 1,
                  class: "fa fa-fw fa-caret-down",
                  onClick: (B) => x(i).expandOrCollapse(F, "upstream")
                }, null, 8, gk)) : ut("", !0),
                w[11] == 3 ? (T(), A("span", bk)) : ut("", !0),
                Wt("  " + j(w[0]), 1)
              ]),
              w[2] === "MO" ? (T(), A("td", yk, [
                Wt(j(w[1]) + " ", 1),
                y("a", {
                  href: E(
                    "/data/input/manufacturingorder/?noautofilter&parentreference=",
                    w[1]
                  )
                }, [...N[3] || (N[3] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, _k)
              ])) : ut("", !0),
              w[2] === "WO" ? (T(), A("td", vk, [
                Wt(j(w[1]) + " ", 1),
                y("a", {
                  href: E(
                    "/data/input/workorder/?noautofilter&parentreference=",
                    w[1]
                  )
                }, [...N[4] || (N[4] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, wk)
              ])) : ut("", !0),
              w[2] === "DO" ? (T(), A("td", xk, [
                Wt(j(w[1]) + " ", 1),
                y("a", {
                  href: E(
                    "/data/input/distributionorder/?noautofilter&parentreference=",
                    w[1]
                  )
                }, [...N[5] || (N[5] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, kk)
              ])) : ut("", !0),
              w[2] === "PO" ? (T(), A("td", Ek, [
                Wt(j(w[1]) + " ", 1),
                y("a", {
                  href: E(
                    "/data/input/purchaseorder/?noautofilter&parentreference=",
                    w[1]
                  )
                }, [...N[6] || (N[6] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Sk)
              ])) : ut("", !0),
              w[2] === "STCK" ? (T(), A("td", Ck, j(w[1]), 1)) : ut("", !0),
              y("td", null, j(w[2]), 1),
              ["MO", "WO"].includes(w[2]) ? (T(), A("td", Ok, [
                Wt(j(w[3]) + " ", 1),
                y("a", {
                  href: E("/detail/input/operation/", w[3]),
                  role: "input/operation"
                }, [...N[7] || (N[7] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Dk)
              ])) : ut("", !0),
              ["MO", "WO"].includes(w[2]) ? ut("", !0) : (T(), A("td", Mk, j(w[3]), 1)),
              y("td", null, j(w[4]), 1),
              y("td", null, [
                Wt(j(w[5]) + " ", 1),
                w[5] ? (T(), A("a", {
                  key: 0,
                  href: E("/detail/input/item/", w[5]),
                  role: "input/item",
                  onClick: N[0] || (N[0] = (B) => x(i).opendetail(C.event))
                }, [...N[8] || (N[8] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Rk)) : ut("", !0)
              ]),
              y("td", null, [
                Wt(j(w[6]) + " ", 1),
                w[6] ? (T(), A("a", {
                  key: 0,
                  href: E("/detail/input/location/", w[6]),
                  role: "input/location",
                  onClick: N[1] || (N[1] = (B) => x(i).opendetail(C.event))
                }, [...N[9] || (N[9] = [
                  y("span", { class: "fa fa-caret-right" }, null, -1)
                ])], 8, Tk)) : ut("", !0)
              ]),
              y("td", null, j(w[7]), 1),
              y("td", null, j(w[8]), 1),
              y("td", null, j(x(Je)(w[9])) + " / " + j(x(Je)(w[10])), 1)
            ]))), 128))
          ])
        ])
      ], 2)
    ]));
  }
}, Ak = { class: "card-title text-capitalize fs-5 me-auto" }, Nk = { class: "table-responsive" }, Pk = { class: "table table-hover table-sm" }, $k = { class: "text-capitalize" }, Ik = { key: 0 }, Fk = { colspan: "9" }, qk = {
  __name: "SupplyInformationCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = vn({
      useScope: "global",
      inheritLocale: !0
    }), i = Nn(), s = e, d = jt(() => {
      var E;
      return ((E = s.widget[1]) == null ? void 0 : E.collapsed) ?? !1;
    }), h = () => {
      var E;
      (E = s.widget) != null && E[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !d.value }
        })
      );
    }, m = jt(() => {
      var E, C;
      return ((C = (E = i.operationplan) == null ? void 0 : E.attributes) == null ? void 0 : C.supply) || [];
    }), b = jt(() => m.value.length > 0), v = [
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
    return (E, C) => (T(), A("div", null, [
      y("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_supply",
        "aria-expanded": "false",
        "aria-controls": "widget_supply"
      }, [
        y("h5", Ak, j(x(n)("supply information")), 1),
        C[0] || (C[0] = y("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      y("div", {
        id: "widget_supply",
        class: Se(["card-body collapse", { show: !d.value }])
      }, [
        y("div", Nk, [
          y("table", Pk, [
            y("thead", null, [
              y("tr", null, [
                (T(), A(me, null, Me(v, (N) => y("td", { key: N }, [
                  y("b", $k, j(x(n)(N)), 1)
                ])), 64))
              ])
            ]),
            y("tbody", null, [
              b.value ? ut("", !0) : (T(), A("tr", Ik, [
                y("td", Fk, j(x(n)("no supply information")), 1)
              ])),
              (T(!0), A(me, null, Me(m.value, (N, w) => (T(), A("tr", { key: w }, [
                (T(!0), A(me, null, Me(N, (F, B) => (T(), A("td", { key: B }, j(F), 1))), 128))
              ]))), 128))
            ])
          ])
        ])
      ], 2)
    ]));
  }
}, zk = { key: 0 }, jk = { class: "card-title text-capitalize fs-5 me-auto" }, Uk = { class: "table-responsive" }, Bk = { class: "table table-hover table-sm table-borderless" }, Hk = { class: "text-capitalize" }, Vk = { class: "text-capitalize" }, Wk = { class: "text-capitalize" }, Yk = { key: 0 }, Gk = { class: "text-capitalize" }, Kk = { key: 1 }, Xk = { class: "text-capitalize" }, Qk = { key: 2 }, Jk = { class: "text-capitalize" }, Zk = { key: 3 }, tE = { class: "text-capitalize" }, eE = { key: 0 }, nE = ["colspan"], rE = ["href"], oE = ["href"], aE = { key: 0 }, iE = { key: 1 }, sE = { key: 2 }, lE = { key: 3 }, uE = {
  __name: "MultipleOperationplansCard",
  props: {
    widget: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const { t: n } = vn({
      useScope: "global",
      inheritLocale: !0
    }), i = Nn(), s = e, d = jt(() => {
      var J;
      return ((J = s.widget[1]) == null ? void 0 : J.collapsed) ?? !1;
    }), h = () => {
      var J;
      (J = s.widget) != null && J[0] && document.getElementById("app").dispatchEvent(
        new CustomEvent("widget-toggle", {
          detail: { widget: s.widget[0], state: !d.value }
        })
      );
    }, m = jt(() => i.multipleGanttSelectData), b = jt(() => {
      var J;
      return ((J = m.value) == null ? void 0 : J.entityType) || null;
    }), v = jt(() => b.value === "resource"), E = jt(() => b.value === "buffer"), C = jt(() => b.value === "demand"), N = jt(() => m.value ? v.value ? m.value.operationplans || [] : E.value ? m.value.flowplans || [] : C.value ? m.value.pegging || [] : [] : []), w = jt(() => N.value.length > 0);
    function F(J) {
      var Rt, vt;
      return v.value ? J.reference : E.value ? (Rt = J.operationplan) == null ? void 0 : Rt.reference : C.value ? (vt = J.operationplan) == null ? void 0 : vt.reference : "";
    }
    function B(J) {
      var Rt, vt, At, Ut, ee;
      return v.value ? (Rt = J.operation) == null ? void 0 : Rt.name : E.value ? (At = (vt = J.operationplan) == null ? void 0 : vt.operation) == null ? void 0 : At.name : C.value ? (ee = (Ut = J.operationplan) == null ? void 0 : Ut.operation) == null ? void 0 : ee.name : "";
    }
    function R(J) {
      return J.quantity;
    }
    function V(J) {
      return E.value ? J.onhand : "";
    }
    function O(J) {
      var Rt;
      return v.value ? zr(J.start) : C.value ? zr((Rt = J.operationplan) == null ? void 0 : Rt.start) : "";
    }
    function D(J) {
      var Rt;
      return v.value ? zr(J.end) : C.value ? zr((Rt = J.operationplan) == null ? void 0 : Rt.end) : "";
    }
    function Q(J) {
      return E.value ? J.date : "";
    }
    const X = window.url_prefix || "";
    function ct(J) {
      var Ut, ee;
      const Rt = F(J);
      if (!Rt) return "";
      let vt;
      if (v.value ? vt = J.ordertype : E.value ? vt = (Ut = J.operationplan) == null ? void 0 : Ut.ordertype : C.value && (vt = (ee = J.operationplan) == null ? void 0 : ee.ordertype), vt === "STCK") return "";
      const At = {
        PO: "purchaseorder",
        DO: "distributionorder",
        WO: "workorder"
      }[vt] || "manufacturingorder";
      return `${X}/detail/input/${At}/${yn(Rt)}/`;
    }
    function gt(J) {
      const Rt = B(J);
      return Rt ? `${X}/detail/input/operation/${yn(Rt)}/` : "";
    }
    return (J, Rt) => m.value ? (T(), A("div", zk, [
      y("div", {
        class: "card-header d-flex align-items-center",
        onClick: h,
        "data-bs-toggle": "collapse",
        "data-bs-target": "#widget_multiple_gantt",
        "aria-expanded": "false",
        "aria-controls": "widget_multiple_gantt"
      }, [
        y("h5", jk, j(x(n)("operationplans")), 1),
        Rt[0] || (Rt[0] = y("span", { class: "fa fa-arrows align-middle w-auto widget-handle" }, null, -1))
      ]),
      y("div", {
        id: "widget_multiple_gantt",
        class: Se(["card-body collapse", { show: !d.value }])
      }, [
        y("div", Uk, [
          y("table", Bk, [
            y("thead", null, [
              y("tr", null, [
                y("th", null, [
                  y("b", Hk, j(x(n)("reference")), 1)
                ]),
                y("th", null, [
                  y("b", Vk, j(x(n)("operation")), 1)
                ]),
                y("th", null, [
                  y("b", Wk, j(x(n)("quantity")), 1)
                ]),
                E.value ? (T(), A("th", Yk, [
                  y("b", Gk, j(x(n)("onhand")), 1)
                ])) : ut("", !0),
                E.value ? (T(), A("th", Kk, [
                  y("b", Xk, j(x(n)("date")), 1)
                ])) : ut("", !0),
                E.value ? ut("", !0) : (T(), A("th", Qk, [
                  y("b", Jk, j(x(n)("start")), 1)
                ])),
                E.value ? ut("", !0) : (T(), A("th", Zk, [
                  y("b", tE, j(x(n)("end")), 1)
                ]))
              ])
            ]),
            y("tbody", null, [
              w.value ? ut("", !0) : (T(), A("tr", eE, [
                y("td", {
                  colspan: (E.value, 5)
                }, j(x(n)("no operations planned")), 9, nE)
              ])),
              (T(!0), A(me, null, Me(N.value, (vt, At) => (T(), A("tr", { key: At }, [
                y("td", null, [
                  Wt(j(F(vt)) + " ", 1),
                  ct(vt) ? (T(), A("a", {
                    key: 0,
                    href: ct(vt)
                  }, [...Rt[1] || (Rt[1] = [
                    y("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, rE)) : ut("", !0)
                ]),
                y("td", null, [
                  Wt(j(B(vt)) + " ", 1),
                  gt(vt) ? (T(), A("a", {
                    key: 0,
                    href: gt(vt)
                  }, [...Rt[2] || (Rt[2] = [
                    y("span", { class: "fa fa-caret-right" }, null, -1)
                  ])], 8, oE)) : ut("", !0)
                ]),
                y("td", null, j(R(vt)), 1),
                E.value ? (T(), A("td", aE, j(V(vt)), 1)) : ut("", !0),
                E.value ? (T(), A("td", iE, j(Q(vt)), 1)) : ut("", !0),
                E.value ? ut("", !0) : (T(), A("td", sE, j(O(vt)), 1)),
                E.value ? ut("", !0) : (T(), A("td", lE, j(D(vt)), 1))
              ]))), 128))
            ])
          ])
        ])
      ], 2)
    ])) : ut("", !0);
  }
}, Ui = `<div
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
typeof window < "u" && !window.kanban_card_template && (window.kanban_card_template = Ui, window.kanban_card_template_promise = Promise.resolve(Ui));
const cE = fa({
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
    const n = jt(() => window.url_prefix || ""), { t: i } = vn({
      useScope: "global",
      inheritLocale: !0
    }), s = Nn(), d = ye(0);
    Kn(
      () => {
        var D, Q;
        return [(D = e.opplan) == null ? void 0 : D.quantity, (Q = e.opplan) == null ? void 0 : Q.operationplan__quantity];
      },
      () => {
        d.value++;
      },
      { deep: !0 }
    );
    const h = window.mode, m = Ur.reportKey.split(".").pop(), b = !0, v = window.actions, E = "duration";
    function C(D, Q) {
      const X = D.startdate || D.operationplan__startdate;
      return X ? Q instanceof Date ? X.getFullYear() === Q.getFullYear() && X.getMonth() === Q.getMonth() && X.getDate() === Q.getDate() : window.moment(X).isSame(Q.date, "day") : !1;
    }
    function N(D, Q) {
      let X = D.enddate || D.operationplan__enddate;
      return X ? (X > (D.startdate || D.operationplan__startdate) && (X = new Date(X - 1)), Q instanceof Date ? X.getFullYear() === Q.getFullYear() && X.getMonth() === Q.getMonth() && X.getDate() === Q.getDate() : window.moment(X).isSame(Q.date, "day")) : !1;
    }
    function w(D) {
      return D === void 0 ? !1 : D === s.operationplan.reference;
    }
    function F(D) {
      return D && Object.prototype.hasOwnProperty.call(D, "operationplan__status") ? D.operationplan__status : D == null ? void 0 : D.status;
    }
    function B(D, Q) {
      if (!D) return;
      const X = Object.hasOwn(D, "operationplan__status") ? "operationplan__status" : "status", ct = D[X], gt = D.reference || D.operationplan__reference;
      s.setEditFormValues(X, Q), s.trackOperationplanChanges(gt, X, Q), D[X] = Q, s.moveKanbanCard(gt, ct, Q);
    }
    function R(D, Q, X, ct) {
      if (!D) return;
      const gt = D.reference || D.operationplan__reference;
      D.type === "WO" && D.operationplan__status && (Q = Q === "operationplan__status" ? "status" : Q);
      const J = D.status || D.operationplan__status;
      s.setKanbanCardValue(gt, Q, J, ct), s.setEditFormValues(Q, ct), s.trackOperationplanChanges(gt, Q, ct), Q === "status" && J !== ct && s.moveKanbanCard(gt, J, ct);
    }
    function V(D) {
      switch (D) {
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
    function O(D) {
      return V(F(D));
    }
    return {
      props: e,
      urlPrefix: n,
      ttt: i,
      store: s,
      cardVersion: d,
      mode: h,
      reportKey: m,
      editable: b,
      actions: v,
      calendarmode: E,
      isStart: C,
      isEnd: N,
      isSelected: w,
      getStatus: F,
      setStatus: B,
      changeCard: R,
      getStatusIcon: V,
      displayStatusIcon: O,
      numberFormat: Je,
      dateTimeFormat: zr,
      adminEscape: yn,
      dateFormat: Vy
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
      return window.kanban_card_template || (window.kanban_card_template = Ui), fa({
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
        template: Ui
      });
    }
  }
}), dE = { class: "row kanban-columns" }, pE = ["data-column"], fE = {
  draggable: "true",
  class: "card-header"
}, hE = { class: "dropdown float-end" }, mE = {
  class: "dropdown-menu dropdown-menu-right",
  style: { "min-width": "0" }
}, gE = ["onClick"], bE = { class: "card-title text-capitalize" }, yE = { class: "badge" }, _E = {
  key: 0,
  style: { "font-size": "65%" }
}, vE = ["data-column"], wE = ["data-index", "onClick"], Pp = !0, xE = {
  __name: "KanbanBoard",
  setup(e) {
    const n = /* @__PURE__ */ new WeakMap(), { t: i } = vn({
      useScope: "global",
      inheritLocale: !0
    }), s = Nn(), d = window.actions;
    _o(async () => {
      window.setHeights();
      try {
        if (await s.loadKanbanData(), await po(), window.setHeights(), typeof window.Sortable < "u") {
          document.querySelectorAll(".column-body").forEach((B) => {
            const R = n.get(B);
            if (R && typeof R.destroy == "function")
              try {
                R.destroy();
              } catch {
              }
            const V = window.Sortable.create(B, {
              group: "kanban",
              draggable: ".card-kanban",
              ghostClass: "sortable-ghost",
              dragClass: "sortable-drag",
              animation: 150,
              onMove: () => !(Object.hasOwn(d, "erp_incr_export") || !Pp),
              onEnd: (O) => {
                var Rt, vt, At;
                const D = (vt = (Rt = O.item) == null ? void 0 : Rt.querySelector("[data-reference]")) == null ? void 0 : vt.getAttribute("data-reference"), Q = O.from.getAttribute("data-column"), X = O.item.parentElement.getAttribute("data-column");
                if (!D || !X || !Q || Object.hasOwn(d, "erp_incr_export") || !Pp) return;
                window.isDataSaved = !1;
                const ct = (At = s.kanbanoperationplans[Q]) == null ? void 0 : At.rows;
                if (!ct) return;
                const gt = ct.findIndex(
                  (Ut) => Ut.reference == D || Ut.operationplan__reference == D || Ut.id == D
                );
                if (gt === -1) {
                  console.error("Card not found in source column:", D);
                  return;
                }
                const J = ct[gt].reference || ct[gt].operationplan__reference || D;
                if (X !== Q) {
                  const Ut = Object.prototype.hasOwnProperty.call(
                    ct[gt],
                    "operationplan__status"
                  ) ? "operationplan__status" : "status";
                  s.trackOperationplanChanges(
                    J,
                    Ut,
                    X
                  ), s.setKanbanStatus(
                    Q,
                    O.oldIndex,
                    X,
                    O.newIndex,
                    J
                  ), s.moveKanbanCard(
                    J,
                    Q,
                    X,
                    O.newIndex
                  );
                } else {
                  const [Ut] = ct.splice(O.oldIndex, 1);
                  ct.splice(O.newIndex, 0, Ut);
                }
              }
            });
            n.set(B, V);
          });
          const F = document.querySelector(
            "#kanban .kanban-columns"
          );
          if (F) {
            const B = n.get(F);
            if (B && typeof B.destroy == "function")
              try {
                B.destroy();
              } catch {
              }
            const R = window.Sortable.create(F, {
              animation: 150,
              draggable: ".kanban-col",
              // direct children of the row
              handle: ".card-header",
              // drag columns by their header
              ghostClass: "sortable-ghost",
              dragClass: "sortable-drag",
              onEnd: (V) => {
                if (V.oldIndex === V.newIndex) return;
                const O = [...m.value], [D] = O.splice(V.oldIndex, 1);
                O.splice(V.newIndex, 0, D);
                const Q = s.kanbancolumns.filter(
                  (X) => b.value.includes(X) && !O.includes(X)
                );
                s.kanbancolumns = [...O, ...Q], Sn({ columns: [...O] });
              }
            });
            n.set(F, R);
          }
        }
      } catch (w) {
        console.error("Failed to load kanban data:", w);
      }
    });
    const h = jt(() => s.kanbancolumns), m = jt(() => h.value.filter(
      (w) => !b.value.includes(w)
    )), b = ye([]), v = jt(() => {
      const w = {};
      return h.value.forEach((F) => {
        const B = s.kanbanoperationplans[F];
        if (B && B.rows)
          for (const R of B.rows)
            R.type = R.operationplan__type || R.type || window.default_operationplan_type, R.reference = R.operationplan__reference || R.reference, Object.prototype.hasOwnProperty.call(R, "quantity") && (R.quantity = parseFloat(R.quantity)), Object.prototype.hasOwnProperty.call(R, "operationplan__quantity") && (R.operationplan__quantity = parseFloat(R.operationplan__quantity)), Object.prototype.hasOwnProperty.call(R, "quantity_completed") && (R.quantity_completed = parseFloat(R.quantity_completed)), Object.prototype.hasOwnProperty.call(
              R,
              "operationplan__quantity_completed"
            ) && (R.operationplan__quantity_completed = parseFloat(
              R.operationplan__quantity_completed
            )), Object.prototype.hasOwnProperty.call(R, "operationplan__status") && (R.status = R.operationplan__status), Object.prototype.hasOwnProperty.call(R, "operationplan__origin") && (R.origin = R.operationplan__origin), [R.color, R.inventory_status] = C(R);
        w[F] = B;
      }), w;
    });
    function E(w) {
      b.value.push(w), Sn({ columns: [...m.value] });
    }
    function C(w) {
      if (w.color === void 0 || w.color === "") return [void 0, ""];
      const F = parseInt(w.color);
      if (w.inventory_item || w.leadtime) {
        if (!isNaN(F))
          return F >= 100 && F < 999999 ? ["rgba(0,128,0,0.5)", Math.round(w.computed_color) + "%"] : F === 0 ? ["rgba(255,0,0,0.5)", Math.round(w.computed_color) + "%"] : F === 999999 ? [void 0, ""] : [
            "rgba(255," + Math.round(F / 100 * 255) + ",0,0.5)",
            Math.round(w.computed_color) + "%"
          ];
      } else {
        let B = Math.round(parseInt(w.delay) / 8640) / 10;
        if (isNaN(B) && (B = Math.round(parseInt(w.operationplan__delay) / 8640) / 10), parseInt(w.criticality) === 999 || parseInt(w.operationplan__criticality) === 999)
          return [void 0, ""];
        if (B < 0)
          return ["rgba(0,128,0,0.5)", -B + " " + i("days early")];
        if (B === 0) return ["rgba(0,128,0,0.5)", i("on time")];
        if (B > 0)
          return F > 100 || F < 0 ? ["rgba(255,0,0,0.5)", B + " " + i("days late")] : [
            "rgba(255," + Math.round(F / 100 * 255) + ",0,0.5)",
            B + " " + i("days late")
          ];
      }
      return [void 0, ""];
    }
    function N(w) {
      s.operationplan.reference && s.operationplan.reference == w.reference && w.selected || s.operationplan.operationplan__reference && s.operationplan.operationplan__reference == w.reference && w.selected || (w.selected = !0, s.loadOperationplans([w.reference], !0, [w.reference], !0));
    }
    return (w, F) => x(s).mode === "kanban" ? (T(), zn(k0, {
      key: 0,
      to: "#kanban"
    }, [
      y("div", dE, [
        (T(!0), A(me, null, Me(m.value, (B) => {
          var R, V, O, D;
          return T(), A("div", {
            key: B,
            "data-column": B,
            class: "col gy-3 kanban-col"
          }, [
            y("div", {
              class: Se(["card kanbancolumn", { hidden: b.value.includes(B) }])
            }, [
              y("div", fE, [
                y("div", hE, [
                  F[0] || (F[0] = y("a", {
                    class: "dropdown-toggle",
                    style: { cursor: "pointer" },
                    "data-bs-toggle": "dropdown",
                    "aria-haspopup": "true",
                    "aria-expanded": "true"
                  }, [
                    y("i", { class: "fa fa-ellipsis-h" })
                  ], -1)),
                  y("ul", mE, [
                    y("li", null, [
                      y("a", {
                        class: "dropdown-item text-capitalize",
                        onClick: (Q) => E(B)
                      }, j(x(i)("hide")), 9, gE)
                    ])
                  ])
                ]),
                y("h3", bE, [
                  Wt(j(B) + "   ", 1),
                  y("span", yE, [
                    Wt(j((R = v.value[B]) == null ? void 0 : R.records) + " ", 1),
                    ((V = v.value[B]) == null ? void 0 : V.records) > ((O = v.value[B]) == null ? void 0 : O.rows.length) ? (T(), A("span", _E, j((D = v.value[B]) == null ? void 0 : D.rows.length) + " " + j(x(i)("shown")), 1)) : ut("", !0)
                  ])
                ])
              ]),
              y("div", {
                class: "card-body column-body",
                style: { "overflow-y": "auto" },
                "data-column": B
              }, [
                v.value[B] ? (T(!0), A(me, { key: 0 }, Me(v.value[B].rows, (Q, X) => (T(), A("div", {
                  class: "card-kanban",
                  key: Q.id || Q.reference,
                  "data-index": X,
                  onClick: (ct) => N(Q)
                }, [
                  Ye(cE, {
                    opplan: Q,
                    opplan_index: X
                  }, null, 8, ["opplan", "opplan_index"])
                ], 8, wE))), 128)) : ut("", !0)
              ], 8, vE)
            ], 2)
          ], 8, pE);
        }), 128))
      ])
    ])) : ut("", !0);
  }
}, kE = (e, n) => {
  const i = e.__vccOpts || e;
  for (const [s, d] of n)
    i[s] = d;
  return i;
}, EE = { class: "modal-content" }, SE = { class: "modal-header" }, CE = { class: "modal-title" }, OE = {
  key: 0,
  class: "mb-3"
}, DE = { class: "mb-0" }, ME = {
  key: 1,
  class: "mt-3"
}, RE = { class: "modal-footer justify-content-between" }, TE = {
  key: 0,
  class: "modal-backdrop fade show"
}, LE = {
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
    const i = e, s = n, d = jt({
      get: () => i.modelValue,
      set: (b) => s("update:modelValue", b)
    }), h = () => {
      d.value = !1, s("close");
    }, m = (b) => {
      b.target === b.currentTarget && h();
    };
    return (b, v) => (T(), A("div", null, [
      Ye(wd, { name: "modal-fade" }, {
        default: ln(() => [
          d.value ? (T(), A("div", {
            key: 0,
            class: "modal fade show",
            style: { display: "block", "z-index": "10000" },
            tabindex: "-1",
            role: "dialog",
            onClick: m
          }, [
            y("div", {
              class: Se(["modal-dialog", { "modal-dialog-centered": e.centered }])
            }, [
              y("div", EE, [
                y("div", SE, [
                  y("h5", CE, j(e.title), 1),
                  e.closable ? (T(), A("button", {
                    key: 0,
                    type: "button",
                    class: "btn-close",
                    "aria-label": "Close",
                    onClick: h
                  })) : ut("", !0)
                ]),
                y("div", {
                  class: "modal-body",
                  style: _r(
                    e.scrollable ? { maxHeight: "350px", overflow: "auto" } : null
                  )
                }, [
                  e.message ? (T(), A("div", OE, [
                    y("p", DE, j(e.message), 1)
                  ])) : ut("", !0),
                  e.details ? (T(), A("div", ME, j(e.details), 1)) : ut("", !0),
                  Ln(b.$slots, "content", {}, void 0, !0)
                ], 4),
                y("div", RE, [
                  Ln(b.$slots, "actions", {}, () => [
                    v[0] || (v[0] = y("div", null, null, -1)),
                    y("button", {
                      type: "button",
                      class: "btn btn-primary",
                      onClick: h
                    }, " Close ")
                  ], !0)
                ])
              ])
            ], 2)
          ])) : ut("", !0)
        ]),
        _: 3
      }),
      Ye(wd, { name: "modal-backdrop-fade" }, {
        default: ln(() => [
          d.value ? (T(), A("div", TE)) : ut("", !0)
        ]),
        _: 1
      })
    ]));
  }
}, ca = /* @__PURE__ */ kE(LE, [["__scopeId", "data-v-c9af307b"]]), AE = { class: "modal-dialog modal-dialog-centered" }, NE = { class: "modal-content" }, PE = { class: "modal-header bg-danger" }, $E = { class: "modal-title" }, IE = {
  class: "modal-body",
  style: { "max-height": "350px", overflow: "auto" }
}, FE = {
  key: 0,
  class: "mb-3"
}, qE = { class: "mb-0" }, zE = {
  key: 1,
  class: "mt-3"
}, jE = { class: "modal-footer" }, UE = {
  key: 1,
  class: "modal-backdrop fade show"
}, hh = {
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
    const i = e, s = n, d = jt({
      get: () => i.modelValue,
      set: (b) => s("update:modelValue", b)
    }), h = () => {
      d.value = !1, s("close");
    }, m = (b) => {
      b.target === b.currentTarget && h();
    };
    return (b, v) => (T(), A("div", null, [
      d.value ? (T(), A("div", {
        key: 0,
        class: "modal fade show",
        style: { display: "block", "z-index": "10000" },
        tabindex: "-1",
        role: "dialog",
        onClick: m
      }, [
        y("div", AE, [
          y("div", NE, [
            y("div", PE, [
              y("h5", $E, j(e.title), 1),
              y("button", {
                type: "button",
                class: "btn-close",
                "data-bs-dismiss": "modal",
                onClick: h
              })
            ]),
            y("div", IE, [
              e.message ? (T(), A("div", FE, [
                y("p", qE, j(e.message), 1)
              ])) : ut("", !0),
              e.details ? (T(), A("div", zE, j(e.details), 1)) : ut("", !0),
              Ln(b.$slots, "content")
            ]),
            y("div", jE, [
              Ln(b.$slots, "actions", {}, () => [
                y("button", {
                  type: "button",
                  class: "btn btn-primary",
                  onClick: h
                }, " Close ")
              ])
            ])
          ])
        ])
      ])) : ut("", !0),
      d.value ? (T(), A("div", UE)) : ut("", !0)
    ]));
  }
}, BE = { class: "row" }, HE = ["data-widget", "data-widget-width"], VE = ["data-widget"], WE = {
  __name: "OperationplanDetails",
  emits: ["opplan-form-changed", "resource-changed"],
  setup(e, { emit: n }) {
    function i(z, ot = {}) {
      let at = [];
      function Ft(Bt, $t, wt) {
        Bt.addEventListener($t, wt), at.push({ el: Bt, event: $t, handler: wt });
      }
      function te(Bt) {
        const $t = (Gt) => {
          try {
            return window.jQuery("#grid").getRowData(Gt);
          } catch (Lt) {
            console.log("Cannot get row data for id", Gt, ":", Lt);
          }
          return null;
        }, wt = (Gt) => {
          const Lt = (Gt == null ? void 0 : Gt.detail) || {};
          if (z.setMultipleGanttSelectData(null), Lt.execute === "displayInfo") {
            if (Lt.selectedRows.length === 0)
              z.undo(!0);
            else if (Lt.selectedRows.length > 1)
              W(Gt, !0);
            else if (Lt.selectedRows.length < 2) {
              if (Lt.status !== !1 && !Lt.forceRefresh && Lt.reference == z.operationplan.reference)
                return;
              if (z._postSaveReference && z._postSaveReference === Lt.reference && !Lt.forceRefresh) {
                z._postSaveReference = null;
                return;
              }
              z._postSaveReference = null;
              const ae = Lt.selectedReferences || Lt.selectedRows;
              z.loadOperationplans(
                [Lt.reference],
                Lt.status,
                ae,
                window.savedData,
                Lt.forceRefresh || !1
              );
            }
          } else
            z.undo(!0);
        }, W = (Gt, Lt) => {
          const ae = (Gt == null ? void 0 : Gt.detail) || {};
          if (ae.status === !1 && !Lt) {
            if (z._postSaveReference) {
              z._postSaveReference = null;
              return;
            }
            z.undo(!0);
            return;
          }
          if (ae.operationplanData && ae.colModel) {
            z.processAggregatedInfo(ae.operationplanData, ae.colModel);
            return;
          }
          const Xe = ae.selectedRows || [], mn = [];
          try {
            for (const et of Xe) {
              const Yt = $t(et);
              Yt && mn.push(Yt);
            }
            const Ge = window.jQuery("#grid").jqGrid ? window.jQuery("#grid").jqGrid("getGridParam", "colModel") : void 0;
            z.processAggregatedInfo(mn, Ge);
          } catch (Ge) {
            console.error("Error in All Select Event Handler", Ge);
          }
        }, U = (Gt) => {
          const Lt = (Gt == null ? void 0 : Gt.detail) || {};
          Lt.selectiondata && z.processAggregatedInfo(Lt.selectiondata, Lt.colModel);
        }, pt = Rl(
          ({ reference: Gt, field: Lt, value: ae }) => {
            z.applyGridCellEdit({ reference: Gt, field: Lt, value: ae }), window.isDataSaved = !1;
          },
          10
        ), It = (Gt) => {
          const Lt = Gt == null ? void 0 : Gt.detail;
          if (Lt && Lt.field && typeof Lt.value < "u")
            try {
              pt({
                reference: Lt.reference,
                field: Lt.field,
                value: Lt.value
              });
            } catch (ae) {
              console.warn(
                "Failed to apply grid cell edit from displayonpanel event",
                ae
              );
            }
        }, ie = (Gt) => {
          const Lt = (Gt == null ? void 0 : Gt.detail) || {};
          Lt.field && (window.isDataSaved = !1, z.applyGridCellEdit({
            reference: Lt.reference,
            field: Lt.field,
            value: Lt.value
          }));
        }, ue = () => {
          var Gt;
          return (Gt = ot.onTriggerSave) == null ? void 0 : Gt.call(ot);
        }, Ce = () => {
          var Gt;
          return (Gt = ot.onTriggerCopy) == null ? void 0 : Gt.call(ot);
        }, he = (Gt) => {
          var Lt;
          return (Lt = ot.onTriggerDelete) == null ? void 0 : Lt.call(ot, Gt);
        }, bt = () => z.undo(), St = (Gt) => {
          const Lt = (Gt == null ? void 0 : Gt.detail) || {};
          Lt.mode && z.setMode(Lt.mode);
        }, De = (Gt) => {
          const Lt = (Gt == null ? void 0 : Gt.detail) || {};
          Lt.status && z.setStatus(Lt.status);
        }, ke = Rl(() => {
          try {
            z.dataRowHeight != null && Sn({ height: z.dataRowHeight });
          } catch (Gt) {
            console.warn("Failed to save row height preference", Gt);
          }
        }, 400), Ne = (Gt) => {
          ((Gt == null ? void 0 : Gt.detail) || {}).source === "dragend" && ke();
        }, Ie = (Gt) => {
          var ae;
          const Lt = (Gt == null ? void 0 : Gt.detail) || {};
          !Lt.mode || !Lt.modeChangeFunction || (z.hasChanges ? (ae = ot.onAttemptModeChange) == null || ae.call(ot, Lt) : Lt.modeChangeFunction());
        }, on = (Gt) => {
          const Lt = Gt == null ? void 0 : Gt.detail;
          Lt ? z.setMultipleGanttSelectData(Lt) : z.undo(!0);
        }, Qn = (Gt) => {
          var ae, Xe;
          const Lt = ((ae = Gt == null ? void 0 : Gt.detail) == null ? void 0 : ae.reference) || ((Xe = z.operationplan) == null ? void 0 : Xe.reference);
          if (Lt)
            if (z._postSaveReference = Lt, z.selectedOperationplans.length > 1) {
              const mn = z.selectedOperationplans.map(
                (Ge) => typeof Ge == "string" ? Ge : Ge.id || Ge.reference || Ge.operationplan__reference
              ).filter(Boolean);
              window.__pendingReselectionRefs = mn;
            } else
              z.loadOperationplans([Lt], !0, [Lt], !1, !0);
        }, Vn = (Gt) => {
          var Lt;
          return (Lt = ot.onTriggerERPExport) == null ? void 0 : Lt.call(ot, Gt);
        }, Jn = (Gt) => {
          var mn;
          const ae = ((Gt == null ? void 0 : Gt.detail) || {}).fav || {}, Xe = () => {
            var et;
            const Ge = {};
            if (ae.columns && Array.isArray(ae.columns) && (z.kanbancolumns = ae.columns, window.columns = ae.columns, Ge.columns = ae.columns), typeof ae.grouping < "u" && (z.setGrouping(ae.grouping), window.grouping = ae.grouping, typeof ae.groupingdir < "u" && (z.groupingdir = ae.groupingdir, window.groupingdir = ae.groupingdir, Ge.groupingdir = ae.groupingdir)), ae.widgets) {
              Ge.widgets = ae.widgets;
              try {
                (et = ot.onApplyFavoriteWidgets) == null || et.call(ot, ae.widgets);
              } catch (Yt) {
                console.warn("Failed to apply favorite widgets", Yt);
              }
            }
            Object.keys(Ge).length && Sn(Ge), typeof ae.filter < "u" && wn(ae.filter);
          };
          try {
            z.hasChanges ? (mn = ot.onAttemptModeChange) == null || mn.call(ot, {
              mode: z.mode,
              modeChangeFunction: Xe
            }) : Xe();
          } catch (Ge) {
            console.warn("Failed to apply favorite detail prefs", Ge);
          }
        }, wn = (Gt) => {
          try {
            const Lt = typeof Gt == "string" ? Gt : JSON.stringify(Gt);
            let ae = null;
            try {
              ae = Lt ? JSON.parse(Lt) : null;
            } catch (Xe) {
              console.warn(
                "Failed to parse favorite filter, keeping current filter",
                Xe
              );
              return;
            }
            window.initialfilter = ae, window.thefilter = ae, typeof z.setCurrentFilter == "function" ? z.setCurrentFilter(ae || "") : z.currentFilter = ae || "", z.mode === "kanban" ? z.loadKanbanData(ae) : z.mode && z.mode.startsWith("calendar") && z.loadCalendarData(ae);
          } catch (Lt) {
            console.warn("Failed to apply favorite filter", Lt);
          }
        };
        Ft(Bt, "singleSelect", wt), Ft(Bt, "allSelect", W), Ft(Bt, "processAggregatedInfo", U), Ft(Bt, "displayonpanel", It), Ft(Bt, "gridCellEdited", ie), Ft(Bt, "triggerSave", ue), Ft(Bt, "triggerCopy", Ce), Ft(Bt, "triggerDelete", he), Ft(Bt, "triggerUndo", bt), Ft(Bt, "setMode", St), Ft(Bt, "refreshStatus", De), Ft(Bt, "setRowHeight", Ne), Ft(Bt, "attemptModeChange", Ie), Ft(Bt, "multipleGanttSelect", on), Ft(Bt, "saved", Qn), Ft(Bt, "triggerERPExport", Vn), Ft(Bt, "favorite-apply", Jn);
      }
      function Qt() {
        for (const { el: Bt, event: $t, handler: wt } of at)
          Bt.removeEventListener($t, wt);
        at = [];
      }
      return { attach: te, detach: Qt };
    }
    const { t: s } = vn({
      useScope: "global",
      inheritLocale: !0
    }), d = n, h = ye(null), m = Nn(), b = ye(!1), v = ye([]), E = ye(""), C = ye(!1), N = ye([]), w = ye(""), F = ye(""), B = async () => {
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
            ), $(".cbox, #cb_grid.cbox").prop("checked", !1), b.value = !1, v.value = [], m.loadKanbanData();
          },
          error: function(ot) {
            if (ot.status == 401) {
              location.reload();
              return;
            }
            E.value = ot.responseText;
          }
        });
      } catch (ot) {
        E.value = ot.message || "Copy failed";
      }
    }, R = async () => {
      const z = N.value, ot = F.value;
      try {
        await $.ajax({
          url: ot,
          data: JSON.stringify([{ delete: z }]),
          type: "POST",
          contentType: "application/json",
          success: function() {
            $("#delete_selected, #copy_selected, #edit_selected").prop(
              "disabled",
              !0
            ), $(".cbox, #cb_grid.cbox").prop("checked", !1), C.value = !1, N.value = [], m.loadKanbanData();
          },
          error: function(at) {
            if (at.status == 401) {
              location.reload();
              return;
            }
            w.value = at.responseText;
          }
        });
      } catch (at) {
        console.error("Delete failed:", at), w.value = at.message || "Delete failed";
      }
    }, V = ye(0), O = ye({}), D = () => [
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
    ], Q = (z, ot) => (z && z.length > 0 ? z : D()).map((te) => ({
      ...te,
      cols: te.cols.map((Qt) => ({
        ...Qt,
        widgets: Qt.widgets.map(([Bt, $t]) => [
          Bt,
          { ...$t, collapsed: ot[Bt] ?? $t.collapsed ?? !1 }
        ])
      }))
    })), X = jt(() => (V.value, Q(En("widgets"), O.value))), ct = jt(() => m.isKanbanMode), gt = ye(!1), J = ye(!1), Rt = ye(!1), vt = ye(""), At = jt(() => m.exporting);
    let Ut = null;
    const ee = () => {
      gt.value = !1, Ut && m.saveOperationplanChanges().then(() => {
        m.hasChanges || Ut(), Ut = null;
      }).catch((z) => {
        console.error("Failed to save operation plan before mode change:", z), Ut = null;
      });
    }, ne = () => {
      gt.value = !1, Ut = null;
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
          const ot = z && z.length > 0;
          ["#actions1", "#actions2", "#copy_selected", "#delete_selected"].forEach(
            (at) => {
              const Ft = jQuery(at);
              Ft.length && Ft.prop("disabled", !ot);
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
    function dt(z) {
      return {
        operationplan: m3,
        inventorygraph: k3,
        inventorydata: N3,
        operationproblems: B3,
        operationresources: s2,
        operationflowplans: Y2,
        operationdemandpegging: ix,
        networkstatus: vx,
        downstreamoperationplans: tk,
        upstreamoperationplans: Lk,
        supplyinformation: qk,
        multipleGanttOperationplans: uE
      }[z] || null;
    }
    function ge(z) {
      d("opplan-form-changed", z);
    }
    function yt(z) {
      d("resource-changed", z);
    }
    function Mt(z) {
      var at, Ft, te, Qt;
      if (z === "multipleGanttOperationplans")
        return m.multipleGanttSelectData !== null;
      if (z === "operationresources") {
        if (((Ft = (at = m.operationplan) == null ? void 0 : at.loadplans) == null ? void 0 : Ft.length) > 0) return !0;
        if (((te = m.selectedOperationplans) == null ? void 0 : te.length) > 1) {
          for (const Bt of m.selectedOperationplans) {
            const $t = typeof Bt == "string" ? Bt : (Bt == null ? void 0 : Bt.reference) || (Bt == null ? void 0 : Bt.opplanerationplan__reference), wt = $t && ((Qt = m.multiSelectLoadplans) == null ? void 0 : Qt[$t]) || (Bt == null ? void 0 : Bt.loadplans);
            if ((wt == null ? void 0 : wt.length) > 0) return !0;
            const W = (Bt == null ? void 0 : Bt.resource) || (Bt == null ? void 0 : Bt.resources);
            if (Array.isArray(W) && W.some(
              (U) => Array.isArray(U) && U.length >= 2 && String(U[0])
            ))
              return !0;
          }
          return !1;
        }
        return !1;
      }
      if (!m.operationplan || m.operationplan.id === "-1") return !1;
      const ot = {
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
      return z === "operationplan" || ot[z] && ot[z]();
    }
    const re = async () => {
      vt.value = "", await m.erpExport(), m.exportError ? (m.exportError === "No response from server" ? vt.value = s("No response from server") : m.exportError === "No records with status proposed, approved or confirmed" ? vt.value = s(
        "No records with status proposed, approved or confirmed"
      ) : m.exportError.startsWith("Server error: ") ? vt.value = s("Server error: ") + m.exportError.split(": ")[1] : m.exportError === "Export failed: Unexpected response format from server" ? vt.value = s(
        "Export failed: Unexpected response format from server"
      ) : m.exportError === "Export failed: Unknown error" ? vt.value = s("Export failed: Unknown error") : vt.value = m.exportError, m.exportError = null, J.value = !1, Rt.value = !0) : J.value = !1;
    };
    function xe(z) {
      const ot = O.value || {};
      return (z || []).map((at) => ({
        ...at,
        cols: (at.cols || []).map((Ft) => ({
          ...Ft,
          widgets: (Ft.widgets || []).map(([te, Qt]) => [
            te,
            {
              ...Qt || {},
              collapsed: ot[te] ?? (Qt || {}).collapsed ?? !1
            }
          ])
        }))
      }));
    }
    function Et() {
      return xe(En("widgets") || D());
    }
    function ce() {
      var te, Qt, Bt, $t;
      const z = En("widgets") || [];
      if (typeof window.widget > "u" || typeof window.widget.getConfig != "function")
        return Et();
      const ot = window.widget.getConfig();
      if (!ot || !ot.length) return Et();
      const at = {};
      for (const wt of z)
        for (const [W, U] of ((Qt = (te = wt.cols) == null ? void 0 : te[0]) == null ? void 0 : Qt.widgets) || []) at[W] = U;
      const Ft = /* @__PURE__ */ new Set();
      for (const wt of ot)
        for (const [W] of (($t = (Bt = wt.cols) == null ? void 0 : Bt[0]) == null ? void 0 : $t.widgets) || []) Ft.add(W);
      return xe(
        ot.map((wt) => {
          var pt, It, ie, ue, Ce;
          const W = (((It = (pt = wt.cols) == null ? void 0 : pt[0]) == null ? void 0 : It.widgets) || []).filter(([he]) => at[he]).map(([he]) => [he, at[he]]), U = z.find((he) => he.name === wt.name);
          for (const [he, bt] of ((ue = (ie = U == null ? void 0 : U.cols) == null ? void 0 : ie[0]) == null ? void 0 : ue.widgets) || [])
            Ft.has(he) || W.push([he, bt]);
          return { ...wt, cols: [{ ...((Ce = wt.cols) == null ? void 0 : Ce[0]) || {}, widgets: W }] };
        })
      );
    }
    const qt = /* @__PURE__ */ new WeakMap();
    function fe(z) {
      try {
        const ot = z && ce();
        if (!ot) return;
        Sn({ widgets: ot }), V.value++, po(() => {
          try {
            Re();
          } catch (at) {
            console.warn("Failed to re-init widgets after reorder", at);
          }
        });
      } catch (ot) {
        console.warn("Failed to persist widget reorder", ot);
      }
    }
    function Re() {
      typeof window.Sortable > "u" || document.querySelectorAll(".widget-list").forEach((z) => {
        const ot = qt.get(z);
        if (ot && typeof ot.destroy == "function")
          try {
            ot.destroy();
          } catch {
          }
        try {
          qt.set(
            z,
            window.Sortable.create(z, {
              group: "widgets",
              draggable: ".widget",
              handle: ".widget-handle",
              animation: 100,
              onEnd: fe
            })
          );
        } catch (at) {
          console.warn("Failed to make widget column sortable", at);
        }
      });
    }
    function $e() {
      typeof document > "u" || document.querySelectorAll(".widget-list").forEach((z) => {
        const ot = qt.get(z);
        if (ot && typeof ot.destroy == "function")
          try {
            ot.destroy();
          } catch {
          }
        qt.delete(z);
      });
    }
    function Le(z) {
      if (!z || !z.length) return;
      const ot = { ...O.value };
      for (const at of z)
        for (const Ft of at.cols || [])
          for (const [te, Qt] of Ft.widgets || [])
            Qt && typeof Qt.collapsed < "u" && (ot[te] = Qt.collapsed);
      O.value = ot, Sn({ widgets: z }), V.value++, po(() => {
        try {
          Re();
        } catch (at) {
          console.warn("Failed to re-init widgets after favorite restore", at);
        }
      });
    }
    const le = i(m, {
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
        z.length > 0 && (v.value = z, E.value = "", b.value = !0);
      },
      onTriggerDelete: (z) => {
        var Ft;
        const ot = m.selectedOperationplans || [], at = ((Ft = z == null ? void 0 : z.detail) == null ? void 0 : Ft.url) || window.url_prefix + "/data/operationplan/operationplan/";
        F.value = at, ot.length === 1 ? location.href = at + encodeURIComponent(ot[0]) + "/delete/" : ot.length > 0 && (N.value = ot, w.value = "", C.value = !0);
      },
      onAttemptModeChange: (z) => {
        Ut = z.modeChangeFunction, gt.value = !0;
      },
      onTriggerERPExport: (z) => {
        var at;
        const ot = ((at = z == null ? void 0 : z.detail) == null ? void 0 : at.mode) === "kanban";
        if (J.value = !0, vt.value = "", ot) {
          const Ft = m.operationplan;
          if (!Ft || !Ft.reference) return;
          const te = (Ft == null ? void 0 : Ft.status) || (Ft == null ? void 0 : Ft.operationplan__status);
          ["proposed", "approved", "confirmed"].includes(te) || (vt.value = s(
            "No records with status proposed, approved or confirmed"
          ), m.setExporting(!1));
        }
      },
      onApplyFavoriteWidgets: (z) => Le(z)
    }), be = (z) => {
      const ot = (z == null ? void 0 : z.detail) || {};
      ot.widget && (O.value = {
        ...O.value,
        [ot.widget]: ot.state
      }, po(() => {
        Sn({ widgets: Et() });
      }));
    }, _t = (z) => {
      const ot = z == null ? void 0 : z.detail;
      if (ot) {
        try {
          m.kanbancolumns && (ot.columns = [...m.kanbancolumns]);
        } catch (at) {
          console.warn("Failed to collect kanban columns for preferences", at);
        }
        try {
          ot.widgets = Et();
        } catch (at) {
          console.warn("Failed to collect widgets for preferences", at);
        }
        try {
          if (m.mode && m.mode !== "table") {
            const at = m.currentFilter || window.thefilter || window.initialfilter;
            at && (ot.filter = typeof at == "string" ? at : JSON.stringify(at));
          }
        } catch (at) {
          console.warn("Failed to collect filter for preferences", at);
        }
      }
    };
    return _o(() => {
      var ot;
      const z = document.getElementById("app") || document;
      le.attach(z), h.value = z, z.addEventListener("widget-toggle", be), z.addEventListener("collect-preferences", _t), (ot = En("widgets")) != null && ot.length || Sn({ widgets: D() }), Re();
    }), Up(() => {
      le.detach(), $e(), h.value && (h.value.removeEventListener("widget-toggle", be), h.value.removeEventListener(
        "collect-preferences",
        _t
      ));
    }), (z, ot) => (T(), A("div", BE, [
      Ye(ca, {
        modelValue: gt.value,
        "onUpdate:modelValue": ot[0] || (ot[0] = (at) => gt.value = at),
        title: x(s)("Save or cancel your changes first"),
        message: x(s)("There are unsaved changes on this page."),
        type: "warning"
      }, {
        actions: ln(() => [
          y("button", {
            type: "button",
            class: "btn btn-primary",
            onClick: ne
          }, j(x(s)("Return to page")), 1),
          y("button", {
            type: "button",
            class: "btn btn-danger",
            onClick: ee
          }, j(x(s)("Save")), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "title", "message"]),
      Ye(ca, {
        modelValue: b.value,
        "onUpdate:modelValue": ot[2] || (ot[2] = (at) => b.value = at),
        title: x(s)("Copy data"),
        message: x(s)("You are about to duplicate %s objects").replace(
          "%s",
          v.value.length
        ),
        details: E.value,
        type: E.value ? "error" : "info"
      }, {
        actions: ln(() => [
          y("button", {
            type: "button",
            class: "btn btn-gray",
            onClick: ot[1] || (ot[1] = (at) => b.value = !1)
          }, j(x(s)("Cancel")), 1),
          y("button", {
            type: "button",
            class: "btn btn-primary",
            onClick: B
          }, j(x(s)("Confirm")), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "title", "message", "details", "type"]),
      Ye(ca, {
        modelValue: C.value,
        "onUpdate:modelValue": ot[4] || (ot[4] = (at) => C.value = at),
        title: x(s)("Delete data"),
        message: x(s)(
          "You are about to delete %s objects AND ALL RELATED RECORDS!"
        ).replace("%s", N.value.length),
        details: w.value,
        type: w.value ? "error" : "warning"
      }, {
        actions: ln(() => [
          y("button", {
            type: "button",
            class: "btn btn-gray",
            onClick: ot[3] || (ot[3] = (at) => C.value = !1)
          }, j(x(s)("Cancel")), 1),
          y("button", {
            type: "button",
            class: "btn btn-primary",
            onClick: R
          }, j(x(s)("Confirm")), 1)
        ]),
        _: 1
      }, 8, ["modelValue", "title", "message", "details", "type"]),
      Ye(ca, {
        modelValue: J.value,
        "onUpdate:modelValue": ot[6] || (ot[6] = (at) => J.value = at),
        title: x(s)("Export"),
        message: x(s)("Export selected records?")
      }, {
        actions: ln(() => [
          y("button", {
            type: "button",
            class: "btn btn-gray",
            onClick: ot[5] || (ot[5] = (at) => J.value = !1)
          }, j(At.value ? x(s)("Close") : x(s)("Cancel")), 1),
          At.value ? ut("", !0) : (T(), A("button", {
            key: 0,
            type: "button",
            class: "btn btn-primary",
            onClick: re
          }, j(x(s)("Confirm")), 1))
        ]),
        _: 1
      }, 8, ["modelValue", "title", "message"]),
      Ye(ca, {
        modelValue: x(m).exportSuccess,
        "onUpdate:modelValue": ot[7] || (ot[7] = (at) => x(m).exportSuccess = at),
        title: x(s)("Export successful"),
        message: x(s)("Export successful"),
        type: "info"
      }, null, 8, ["modelValue", "title", "message"]),
      Ye(hh, {
        modelValue: Rt.value,
        "onUpdate:modelValue": ot[8] || (ot[8] = (at) => Rt.value = at),
        title: x(s)("Export message"),
        details: vt.value
      }, null, 8, ["modelValue", "title", "details"]),
      ct.value ? (T(), zn(xE, { key: 0 })) : ut("", !0),
      (T(!0), A(me, null, Me(X.value, (at) => {
        var Ft, te, Qt;
        return T(), A("div", {
          key: V.value + ":" + at.name,
          class: Se(["widget-list col-12", "col-lg-" + (((Ft = at.cols) == null ? void 0 : Ft[0].width) || "6")]),
          "data-widget": at.name,
          "data-widget-width": ((te = at.cols) == null ? void 0 : te[0].width) || "6"
        }, [
          (Qt = at.cols) != null && Qt[0] ? (T(!0), A(me, { key: 0 }, Me(at.cols[0].widgets || [], (Bt, $t) => (T(), A(me, {
            key: Bt[0] || $t
          }, [
            Mt(Bt[0]) ? (T(), A("div", {
              key: 0,
              class: "card widget mb-3",
              "data-widget": Bt[0]
            }, [
              (T(), zn(E0(dt(Bt[0])), {
                widget: Bt,
                onOpplanFormChanged: ge,
                onResourceChanged: yt
              }, null, 40, ["widget"]))
            ], 8, VE)) : ut("", !0)
          ], 64))), 128)) : ut("", !0)
        ], 10, HE);
      }), 128))
    ]));
  }
}, YE = { class: "mb-3" }, GE = {
  __name: "App",
  setup(e) {
    const n = Nn(), i = jt({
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
      var h, m, b, v, E;
      return T(), A("main", null, [
        y("div", null, [
          y("div", YE, [
            Ye(WE)
          ]),
          Ye(hh, {
            modelValue: i.value,
            "onUpdate:modelValue": d[0] || (d[0] = (C) => i.value = C),
            title: ((h = x(n).error) == null ? void 0 : h.title) || "Error",
            message: ((m = x(n).error) == null ? void 0 : m.message) || "",
            details: ((b = x(n).error) == null ? void 0 : b.details) || "",
            type: ((v = x(n).error) == null ? void 0 : v.type) || "error",
            "show-details": !!((E = x(n).error) != null && E.details)
          }, null, 8, ["modelValue", "title", "message", "details", "type", "show-details"])
        ])
      ]);
    };
  }
}, yl = (e) => e && typeof e == "object" && !Array.isArray(e), Bl = (e, ...n) => {
  if (!n.length) return e;
  const i = n.shift();
  if (yl(e) && yl(i))
    for (const s in i)
      yl(i[s]) ? (e[s] || Object.assign(e, { [s]: {} }), Bl(e[s], i[s])) : Object.assign(e, { [s]: i[s] });
  return Bl(e, ...n);
}, KE = Bl(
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
function XE(e) {
  return yw({
    globalInjection: !0,
    locale: document.documentElement.lang,
    fallbackLocale: "en",
    messages: e,
    missingWarn: !1,
    fallbackWarn: !1
  });
}
const QE = XE(KE), JE = { show: 500, hide: 100 };
function mh(e) {
  return typeof e == "string" ? { title: e } : { ...e || {} };
}
function gh(e, n) {
  return n.title ?? e.getAttribute("data-bs-title") ?? e.getAttribute("title") ?? "";
}
function bh(e, n) {
  if (e.hasAttribute("data-bs-delay"))
    try {
      return JSON.parse(e.getAttribute("data-bs-delay"));
    } catch {
    }
  return n.delay !== void 0 ? n.delay : { ...JE };
}
function yh(e, n) {
  const i = mh(n);
  return JSON.stringify([
    gh(e, i),
    i.placement ?? e.getAttribute("data-bs-placement") ?? "top",
    i.trigger ?? "hover",
    bh(e, i),
    i.html ?? e.getAttribute("data-bs-html") ?? "false"
  ]);
}
function ZE(e, n) {
  const i = mh(n), s = gh(e, i);
  s && e.setAttribute("data-bs-title", s);
  const d = e.getAttribute("data-bs-html");
  return window.bootstrap.Tooltip.getOrCreateInstance(e, {
    container: "body",
    trigger: i.trigger ?? "hover",
    placement: i.placement ?? e.getAttribute("data-bs-placement") ?? "top",
    delay: bh(e, i),
    html: i.html ?? d === "true"
  });
}
function tS(e) {
  return e == null || e === !1 ? !1 : typeof e == "string" ? e !== "" : e.title !== null && e.title !== void 0 && e.title !== "";
}
function eS(e) {
  return _h(e).some(
    (n) => n.classList.contains("show") || n.getAttribute("aria-expanded") === "true"
  );
}
function $p(e, n) {
  var s;
  const i = window.bootstrap.Tooltip.getInstance(e);
  if (i && i.dispose(), e.removeAttribute("data-bs-original-title"), !tS(n)) {
    e._vTooltipSig = null;
    return;
  }
  ZE(e, n), eS(e) && ((s = window.bootstrap.Tooltip.getInstance(e)) == null || s.disable()), e._vTooltipSig = yh(e, n);
}
function _h(e) {
  var n;
  return (n = e.matches) != null && n.call(e, '[data-bs-toggle="dropdown"]') ? [e] : [...e.querySelectorAll('[data-bs-toggle="dropdown"]')];
}
function Ip(e) {
  const n = _h(e);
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
function _l(e) {
  typeof e._vTooltipDropdownCleanup == "function" && (e._vTooltipDropdownCleanup(), e._vTooltipDropdownCleanup = null);
}
const nS = {
  mounted(e, n) {
    window.bootstrap && ($p(e, n.value), _l(e), e._vTooltipDropdownCleanup = Ip(e));
  },
  updated(e, n) {
    window.bootstrap && (yh(e, n.value) !== e._vTooltipSig && $p(e, n.value), _l(e), e._vTooltipDropdownCleanup = Ip(e));
  },
  unmounted(e) {
    if (_l(e), !window.bootstrap) return;
    const n = window.bootstrap.Tooltip.getInstance(e);
    n && n.dispose(), e._vTooltipSig = null;
  }
}, vh = "operationplan:mount-request", wh = "operationplan:mounted", xh = "operationplan:unmount-request", kh = "operationplan:unmounted", Uo = S0({
  dirty: {}
});
function da(e) {
  return String(e).padStart(2, "0");
}
function rS(e) {
  const n = e instanceof Date ? e : new Date(e);
  return `${n.getFullYear()}-${da(n.getMonth() + 1)}-${da(n.getDate())} ${da(n.getHours())}:${da(n.getMinutes())}:${da(n.getSeconds())}`;
}
function oS(e, n, i, s = {}) {
  if (!e || !n) return;
  const d = i instanceof Date ? rS(i) : i, h = Uo.dirty[e] || { id: e };
  s.hasOperationplanReference && (h.operationplan__reference = e), h[n] = d, Uo.dirty[e] = h;
}
function Fp() {
  Uo.dirty = {};
}
function aS() {
  return Object.values(Uo.dirty);
}
function iS() {
  return Object.keys(Uo.dirty).length > 0;
}
const sS = 864e5;
function ts() {
  return typeof window < "u" ? window.moment : void 0;
}
function Vo(e) {
  const n = ts();
  if (!n) return null;
  const i = n(e);
  return typeof i.locale == "function" ? i.locale("en") : i;
}
function Bi(e) {
  return String(e).padStart(2, "0");
}
function qp(e) {
  const n = ts();
  return n ? n(e).format("YYYY-MM-DD HH:MM:SS") : `${e.getFullYear()}-${Bi(e.getMonth() + 1)}-${Bi(e.getDate())} 00:00:00`;
}
function qo(e) {
  const n = new Date(e);
  return n.setHours(0, 0, 0, 0), n;
}
function jr(e, n) {
  return e.getFullYear() === n.getFullYear() && e.getMonth() === n.getMonth() && e.getDate() === n.getDate();
}
function vl(e) {
  return `${e.getFullYear()}-${Bi(e.getMonth() + 1)}-${Bi(e.getDate())}`;
}
const lS = {
  calendarmonth: { months: 1 },
  calendarweek: { days: 7 },
  calendarday: { days: 1 }
};
function uS(e, n, i) {
  const s = lS[e] || { days: 1 }, d = new Date(n), h = d.getFullYear() + i * (s.years || 0), m = d.getMonth() + i * (s.months || 0), b = d.getDate() + i * (s.days || 0);
  if (d.setFullYear(h, m, b), e === "calendarmonth") {
    const v = new Date(h, m + 1, 1);
    if (v.getTime() <= d.getTime())
      return new Date(v - sS);
  }
  return d;
}
function cS(e) {
  const n = e.getFullYear(), i = e.getMonth(), s = new Date(n, i, 1), d = 1 - s.getDay(), h = d > 0 ? 7 - d : -d, m = new Date(s);
  h > 0 && m.setDate(-h + 1);
  const b = new Date(m);
  return b.setDate(b.getDate() + 42), { start: m, end: b };
}
function dS(e) {
  const n = e.getFullYear(), i = e.getMonth(), s = e.getDate(), d = e.getDay(), h = new Date(n, i, s - d), m = new Date(n, i, s - d + 7);
  return { start: h, end: m };
}
function pS(e) {
  const n = e.getFullYear(), i = e.getMonth(), s = e.getDate();
  return {
    start: new Date(n, i, s),
    end: new Date(n, i, s + 1)
  };
}
function fS(e, n) {
  return e === "calendarmonth" ? cS(n) : e === "calendarweek" ? dS(n) : pS(n);
}
function wl(e, n) {
  const i = new Array(n), s = new Date(e);
  s.setHours(12);
  let d = 0;
  for (; d < n; )
    i[d++] = new Date(s), s.setDate(s.getDate() + 1);
  return i;
}
function Eh(e) {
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
function hS(e) {
  const n = e.start, i = n.getDate(), s = (n.getMonth() + (i !== 1 ? 1 : 0)) % 12, d = n.getFullYear() + (i !== 1 && s === 0 ? 1 : 0), h = new Date(d, s, 1), m = Vo(h);
  return m ? m.format("MMMM YYYY") : h.toDateString();
}
function mS(e) {
  const n = Vo(e.start);
  return `${n ? n.format("MMMM YYYY") : e.start.toDateString()}, Week ${Eh(e.start)}`;
}
function gS(e) {
  const n = Vo(e.start);
  return n ? n.format("MMMM DD, YYYY") : e.start.toDateString();
}
function bS(e, n) {
  return e === "calendarmonth" ? hS(n) : e === "calendarweek" ? mS(n) : gS(n);
}
function yS(e) {
  const n = Vo(e);
  return n ? n.format("ddd") : e.toDateString().slice(0, 3);
}
function _S(e) {
  const n = Vo(e);
  return n ? n.format("D") : String(e.getDate());
}
function vS(e) {
  const n = Vo(e);
  return n ? n.format("ddd D") : e.toDateString();
}
function Sh(e) {
  if (!e) return "";
  const n = ts();
  return n ? n(e).format(window.dateformat || "YYYY-MM-DD") : new Date(e).toLocaleDateString();
}
function wS(e) {
  if (!e) return "";
  const n = ts();
  if (!n) return new Date(e).toLocaleString();
  const i = n(e);
  return i.year() > 1971 ? i.format(window.datetimeformat || "YYYY-MM-DD HH:mm:ss") : "";
}
function Hl(e, n = 6) {
  if (e == null || e === "") return "";
  const i = typeof window < "u" ? window.grid : void 0;
  if (i && typeof i.formatNumber == "function")
    return i.formatNumber(e, n);
  const s = Number(e);
  return Number.isNaN(s) ? String(e) : String(s);
}
function xS(e) {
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
      return ["rgba(0,128,0,0.5)", -i + " " + Oi("days early")];
    if (i === 0)
      return ["rgba(0,128,0,0.5)", Oi("on time")];
    if (i > 0)
      return n > 100 || n < 0 ? ["rgba(255,0,0,0.5)", i + " " + Oi("days late")] : [
        "rgba(255," + Math.round(n / 100 * 255) + ",0,0.5)",
        i + " " + Oi("days late")
      ];
  }
  return [void 0, ""];
}
function Oi(e) {
  try {
    if (typeof window < "u" && typeof window.gettext == "function")
      return window.gettext(e);
  } catch {
  }
  return e;
}
function yo(e) {
  return e.startdate || e.operationplan__startdate || null;
}
function Hi(e) {
  return e.enddate || e.operationplan__enddate || null;
}
function kS(e, n) {
  const i = yo(e);
  if (!i) return !1;
  const s = new Date(i);
  return n instanceof Date ? jr(s, n) : jr(s, n.date);
}
function ES(e, n) {
  let i = Hi(e);
  if (!i) return !1;
  i = new Date(i);
  const s = yo(e);
  return s && i > new Date(s) && (i = new Date(i - 1)), n instanceof Date ? jr(i, n) : jr(i, n.date);
}
function SS(e, n, i, s = null) {
  const d = n instanceof Date ? n : n.date, h = yo(e), m = Hi(e), b = () => {
    if (!m) return null;
    const v = new Date(m);
    return h && v > new Date(h) ? new Date(v - 1) : v;
  };
  switch (i) {
    case "start":
      return h ? jr(new Date(h), d) : !1;
    case "end": {
      const v = b();
      return v ? jr(v, d) : !1;
    }
    case "start_end": {
      const v = b();
      return (h ? jr(new Date(h), d) : !1) || (v ? jr(v, d) : !1);
    }
    case "duration": {
      const v = s && s.start ? new Date(s.start) : null, E = h ? new Date(h) : v ? new Date(v) : null;
      if (!E) return !1;
      const C = v && E < v ? new Date(v) : E, N = m ? new Date(m) : new Date(E);
      let w = N;
      N > E && (w = new Date(N.getTime() - 1));
      const F = qo(C), B = qo(w), R = qo(new Date(d));
      return R.getTime() >= F.getTime() && R.getTime() <= B.getTime();
    }
    default:
      return !0;
  }
}
function CS(e, n) {
  const i = yo(e) ? new Date(yo(e)) : null, s = Hi(e) ? new Date(Hi(e)) : null, d = n.start, h = n.end;
  return !((s || i) <= d || (i || s) >= h);
}
function OS(e, n) {
  const i = yo(e), s = yo(n);
  return (i ? new Date(i).getTime() : 0) - (s ? new Date(s).getTime() : 0);
}
const DS = ["value"], MS = ["value"], RS = ["value"], TS = ["value"], LS = { key: 1 }, Gn = {
  __name: "CardField",
  props: {
    opplan: { type: Object, required: !0 },
    field: { type: String, required: !0 },
    kind: { type: String, default: "quantity" },
    editable: { type: Boolean, default: !1 },
    changeCard: { type: Function, required: !0 }
  },
  setup(e) {
    const n = e, i = ye(void 0), s = jt(
      () => Object.prototype.hasOwnProperty.call(
        n.opplan,
        "operationplan__" + n.field
      ) ? "operationplan__" + n.field : n.field
    ), d = jt(() => !!n.opplan.selected), h = jt(
      () => !!(n.opplan.__dirty && n.opplan.__dirty[s.value])
    ), m = jt(() => n.opplan[s.value]), b = jt(() => n.kind !== "remark" ? !0 : !!(m.value || n.editable && d.value)), v = jt(() => n.kind === "quantity" ? Hl(m.value !== void 0 ? m.value : 0) : n.kind === "datetime" ? wS(m.value) : Sh(m.value));
    function E(w) {
      return String(w).padStart(2, "0");
    }
    function C(w) {
      if (!w) return "";
      const F = new Date(w);
      if (Number.isNaN(F.getTime())) return "";
      const B = `${F.getFullYear()}-${E(F.getMonth() + 1)}-${E(F.getDate())}`;
      return n.kind === "date" ? B : `${B}T${E(F.getHours())}:${E(F.getMinutes())}`;
    }
    function N(w) {
      n.changeCard(n.opplan, s.value, i.value, w);
    }
    return (w, F) => b.value ? (T(), A("p", {
      key: 0,
      class: Se({ dirty: h.value })
    }, [
      e.editable && d.value ? (T(), A(me, { key: 0 }, [
        e.kind === "quantity" ? (T(), A("input", {
          key: 0,
          class: "form-control",
          type: "number",
          step: "0",
          min: "0",
          value: m.value,
          onFocus: F[0] || (F[0] = (B) => i.value = m.value),
          onChange: F[1] || (F[1] = (B) => N(B.target.value))
        }, null, 40, DS)) : e.kind === "date" ? (T(), A("input", {
          key: 1,
          class: "form-control",
          type: "date",
          value: C(m.value),
          onFocus: F[2] || (F[2] = (B) => i.value = m.value),
          onChange: F[3] || (F[3] = (B) => N(B.target.value))
        }, null, 40, MS)) : e.kind === "datetime" ? (T(), A("input", {
          key: 2,
          class: "form-control",
          type: "datetime-local",
          value: C(m.value),
          onFocus: F[4] || (F[4] = (B) => i.value = m.value),
          onChange: F[5] || (F[5] = (B) => N(B.target.value))
        }, null, 40, RS)) : (T(), A("input", {
          key: 3,
          class: "form-control",
          value: m.value,
          onFocus: F[6] || (F[6] = (B) => i.value = m.value),
          onChange: F[7] || (F[7] = (B) => N(B.target.value))
        }, null, 40, TS))
      ], 64)) : (T(), A("span", LS, j(v.value), 1))
    ], 2)) : ut("", !0);
  }
}, AS = ["data-reference", "draggable"], NS = { key: 0 }, PS = {
  key: 0,
  class: "badge bg-danger float-end"
}, $S = {
  key: 1,
  class: "fa fa-step-backward"
}, IS = ["title"], FS = {
  key: 2,
  class: "fa fa-step-forward"
}, qS = {
  key: 4,
  class: "btn-group",
  role: "group"
}, zS = ["title", "onClick"], jS = ["title", "onClick"], US = ["href"], BS = { key: 0 }, HS = ["href"], VS = ["href"], WS = { key: 1 }, YS = {
  key: 0,
  class: "badge bg-danger float-end"
}, GS = {
  key: 1,
  class: "fa fa-step-backward"
}, KS = ["title"], XS = {
  key: 2,
  class: "fa fa-step-forward"
}, QS = {
  key: 4,
  class: "btn-group",
  role: "group"
}, JS = ["title", "onClick"], ZS = ["title", "onClick"], tC = ["href"], eC = { key: 0 }, nC = ["href"], rC = ["href"], oC = { key: 2 }, aC = {
  key: 0,
  class: "badge bg-danger float-end"
}, iC = {
  key: 1,
  class: "fa fa-step-backward"
}, sC = ["title"], lC = {
  key: 2,
  class: "fa fa-step-forward"
}, uC = {
  key: 4,
  class: "btn-group",
  role: "group"
}, cC = ["title", "onClick"], dC = ["title", "onClick"], pC = { key: 0 }, fC = ["href"], hC = { key: 1 }, mC = ["href"], gC = { key: 2 }, bC = {
  key: 3,
  "data-no-drag": ""
}, yC = ["title"], _C = ["href"], vC = { key: 0 }, wC = {
  key: 4,
  "data-no-drag": ""
}, xC = ["title"], kC = { key: 0 }, EC = ["href"], SC = { key: 1 }, CC = ["href"], xl = {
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
    const n = e, i = ["proposed", "approved", "confirmed", "completed", "closed"], s = jt(
      () => n.opplan.type || n.opplan.operationplan__type
    ), d = jt(
      () => Object.prototype.hasOwnProperty.call(n.opplan, "operationplan__status")
    ), h = jt(
      () => n.editable && !!n.opplan.selected
    );
    function m(B) {
      return ve(B);
    }
    function b(B, R) {
      return kS(B, R);
    }
    function v(B, R) {
      return ES(B, R);
    }
    function E(B) {
      switch (B) {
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
    const C = jt(
      () => E(n.opplan.status || n.opplan.operationplan__status)
    );
    function N(B) {
      return typeof window < "u" && typeof window.admin_escape == "function" ? window.admin_escape(B) : encodeURIComponent(B ?? "");
    }
    function w(B, R) {
      return `${typeof window < "u" && window.url_prefix || ""}/detail/input/${B}/${N(R)}/`;
    }
    function F(B, R, V) {
      n.changeCard(n.opplan, B, R, V);
    }
    return (B, R) => (T(), A("div", {
      class: Se(["card", {
        "calendar-event-inner": (e.mode === "calendarweek" || e.mode === "calendarday") && e.calendarmode === "duration",
        active: !!e.opplan.selected,
        dirty: !!e.opplan.dirty
      }]),
      style: _r({ "overflow-y": "hidden", "background-color": e.opplan.color }),
      "data-reference": e.opplan.id || e.opplan.reference,
      draggable: e.editable
    }, [
      s.value === "PO" ? (T(), A("div", NS, [
        y("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (T(), A("span", PS, j(m("unsaved")), 1)) : ut("", !0),
          b(e.opplan, e.dt) ? (T(), A("i", $S)) : ut("", !0),
          R[11] || (R[11] = Wt("  ", -1)),
          y("i", {
            class: "fa fa-shopping-cart",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Purchase Order")
          }, null, 8, IS),
          R[12] || (R[12] = Wt("  ", -1)),
          y("strong", null, j(e.opplan.operationplan__reference || e.opplan.reference), 1),
          R[13] || (R[13] = Wt("  ", -1)),
          v(e.opplan, e.dt) ? (T(), A("i", FS)) : ut("", !0),
          R[14] || (R[14] = Wt("  ", -1)),
          h.value ? ut("", !0) : (T(), A("i", {
            key: 3,
            class: Se(C.value),
            "aria-hidden": "true"
          }, null, 2)),
          h.value ? (T(), A("span", qS, [
            (T(), A(me, null, Me(i, (V) => (T(), A(me, { key: V }, [
              d.value ? (T(), A("button", {
                key: 1,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === V }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: m(V),
                onClick: Ee((O) => F(
                  "operationplan__status",
                  e.opplan.operationplan__status,
                  V
                ), ["stop"])
              }, [
                y("i", {
                  class: Se(E(V))
                }, null, 2)
              ], 10, jS)) : (T(), A("button", {
                key: 0,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.status === V }]),
                "data-bs-toggle": "tooltip",
                "data-bs-html": "true",
                title: m(V),
                onClick: Ee((O) => F("status", e.opplan.status, V), ["stop"])
              }, [
                y("i", {
                  class: Se(E(V))
                }, null, 2)
              ], 10, zS))
            ], 64))), 64))
          ])) : ut("", !0)
        ]),
        y("p", null, [
          Wt(j(e.opplan.item__name || e.opplan.item) + "  ", 1),
          y("a", {
            href: w("item", e.opplan.item__name || e.opplan.item),
            onClick: R[0] || (R[0] = Ee(() => {
            }, ["stop"]))
          }, [...R[15] || (R[15] = [
            y("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, US)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (T(), A("p", BS, j(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ut("", !0),
        y("p", null, [
          Wt(j(e.opplan.location) + "  ", 1),
          y("a", {
            href: w("location", e.opplan.location),
            onClick: R[1] || (R[1] = Ee(() => {
            }, ["stop"]))
          }, [...R[16] || (R[16] = [
            y("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, HS)
        ]),
        y("p", null, [
          Wt(j(e.opplan.operationplan__supplier || e.opplan.supplier) + "  ", 1),
          y("a", {
            href: w("supplier", e.opplan.supplier),
            onClick: R[2] || (R[2] = Ee(() => {
            }, ["stop"]))
          }, [...R[17] || (R[17] = [
            y("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, VS)
        ]),
        Ye(Gn, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ye(Gn, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ye(Gn, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ye(Gn, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : s.value === "DO" ? (T(), A("div", WS, [
        y("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (T(), A("span", YS, j(m("unsaved")), 1)) : ut("", !0),
          b(e.opplan, e.dt) ? (T(), A("i", GS)) : ut("", !0),
          R[18] || (R[18] = Wt("  ", -1)),
          y("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Distribution Order")
          }, null, 8, KS),
          R[19] || (R[19] = Wt("  ", -1)),
          y("strong", null, j(e.opplan.operationplan__reference || e.opplan.reference), 1),
          R[20] || (R[20] = Wt("  ", -1)),
          v(e.opplan, e.dt) ? (T(), A("i", XS)) : ut("", !0),
          R[21] || (R[21] = Wt("  ", -1)),
          h.value ? ut("", !0) : (T(), A("i", {
            key: 3,
            class: Se(C.value),
            "aria-hidden": "true"
          }, null, 2)),
          h.value ? (T(), A("span", QS, [
            (T(), A(me, null, Me(i, (V) => (T(), A(me, { key: V }, [
              d.value ? (T(), A("button", {
                key: 1,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === V }]),
                title: m(V),
                onClick: Ee((O) => F(
                  "operationplan__status",
                  e.opplan.operationplan__status,
                  V
                ), ["stop"])
              }, [
                y("i", {
                  class: Se(E(V))
                }, null, 2)
              ], 10, ZS)) : (T(), A("button", {
                key: 0,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.status === V }]),
                title: m(V),
                onClick: Ee((O) => F("status", e.opplan.status, V), ["stop"])
              }, [
                y("i", {
                  class: Se(E(V))
                }, null, 2)
              ], 10, JS))
            ], 64))), 64))
          ])) : ut("", !0)
        ]),
        y("p", null, [
          Wt(j(e.opplan.item__name || e.opplan.item) + "  ", 1),
          y("a", {
            href: w("item", e.opplan.item__name || e.opplan.item),
            onClick: R[3] || (R[3] = Ee(() => {
            }, ["stop"]))
          }, [...R[22] || (R[22] = [
            y("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, tC)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (T(), A("p", eC, j(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ut("", !0),
        y("p", null, [
          Wt(j(e.opplan.operationplan__origin || e.opplan.origin) + "  ", 1),
          y("a", {
            href: w("location", e.opplan.operationplan__origin || e.opplan.origin),
            onClick: R[4] || (R[4] = Ee(() => {
            }, ["stop"]))
          }, [...R[23] || (R[23] = [
            y("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, nC)
        ]),
        y("p", null, [
          Wt(j(e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location) + "  ", 1),
          y("a", {
            href: w(
              "location",
              e.opplan.destination || e.opplan.operationplan__destination || e.opplan.operationplan__location || e.opplan.location
            ),
            onClick: R[5] || (R[5] = Ee(() => {
            }, ["stop"]))
          }, [...R[24] || (R[24] = [
            y("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, rC)
        ]),
        Ye(Gn, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ye(Gn, {
          field: "startdate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ye(Gn, {
          field: "enddate",
          kind: "date",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ye(Gn, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : s.value === "MO" || s.value === "WO" ? (T(), A("div", oC, [
        y("p", null, [
          e.opplan.dirty && !e.opplan.selected ? (T(), A("span", aC, j(m("unsaved")), 1)) : ut("", !0),
          b(e.opplan, e.dt) ? (T(), A("i", iC)) : ut("", !0),
          R[25] || (R[25] = Wt("  ", -1)),
          y("i", {
            class: "fa fa-wrench",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Manufacturing Order")
          }, null, 8, sC),
          R[26] || (R[26] = Wt("  ", -1)),
          y("strong", null, j(e.opplan.operationplan__reference || e.opplan.reference), 1),
          R[27] || (R[27] = Wt("  ", -1)),
          v(e.opplan, e.dt) ? (T(), A("i", lC)) : ut("", !0),
          R[28] || (R[28] = Wt("  ", -1)),
          h.value ? ut("", !0) : (T(), A("i", {
            key: 3,
            class: Se(C.value),
            "aria-hidden": "true"
          }, null, 2)),
          h.value ? (T(), A("span", uC, [
            (T(), A(me, null, Me(i, (V) => (T(), A(me, { key: V }, [
              d.value ? (T(), A("button", {
                key: 1,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.operationplan__status === V }]),
                title: m(V),
                onClick: Ee((O) => F(
                  "operationplan__status",
                  e.opplan.operationplan__status,
                  V
                ), ["stop"])
              }, [
                y("i", {
                  class: Se(E(V))
                }, null, 2)
              ], 10, dC)) : (T(), A("button", {
                key: 0,
                type: "button",
                class: Se(["btn btn-sm btn-primary", { active: e.opplan.status === V }]),
                title: m(V),
                onClick: Ee((O) => F("status", e.opplan.status, V), ["stop"])
              }, [
                y("i", {
                  class: Se(E(V))
                }, null, 2)
              ], 10, cC))
            ], 64))), 64))
          ])) : ut("", !0)
        ]),
        e.opplan.item__name || e.opplan.operationplan__item__name ? (T(), A("p", pC, [
          Wt(j(e.opplan.item__name || e.opplan.operationplan__item__name) + "  ", 1),
          y("a", {
            href: w("item", e.opplan.item__name || e.opplan.operationplan__item__name),
            onClick: R[6] || (R[6] = Ee(() => {
            }, ["stop"]))
          }, [...R[29] || (R[29] = [
            y("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, fC)
        ])) : ut("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (T(), A("p", hC, j(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ut("", !0),
        y("p", null, [
          Wt(j(e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation) + "  ", 1),
          y("a", {
            href: w(
              "operation",
              e.opplan.operationplan__name || e.opplan.operationplan__operation__name || e.opplan.operation
            ),
            onClick: R[7] || (R[7] = Ee(() => {
            }, ["stop"]))
          }, [...R[30] || (R[30] = [
            y("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, mC)
        ]),
        e.opplan.operation__description || e.opplan.operationplan__operation__description ? (T(), A("p", gC, j(e.opplan.operation__description || e.opplan.operationplan__operation__description) + "  ", 1)) : ut("", !0),
        Ye(Gn, {
          field: "quantity",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ye(Gn, {
          field: "quantity_completed",
          kind: "quantity",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ye(Gn, {
          field: "startdate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ye(Gn, {
          field: "enddate",
          kind: "datetime",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"]),
        Ye(Gn, {
          field: "remark",
          kind: "remark",
          opplan: e.opplan,
          editable: e.editable,
          "change-card": e.changeCard
        }, null, 8, ["opplan", "editable", "change-card"])
      ])) : s.value === "STCK" ? (T(), A("div", bC, [
        y("p", null, [
          y("i", {
            class: "fa fa-box",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Stock")
          }, null, 8, yC),
          R[32] || (R[32] = Wt("  ", -1)),
          y("strong", null, j(e.opplan.item__name) + " @ " + j(e.opplan.location), 1),
          R[33] || (R[33] = Wt("  ", -1)),
          y("a", {
            href: w(
              "buffer",
              (e.opplan.item__name || e.opplan.item) + " @ " + e.opplan.location
            ),
            onClick: R[8] || (R[8] = Ee(() => {
            }, ["stop"]))
          }, [...R[31] || (R[31] = [
            y("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, _C)
        ]),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (T(), A("p", vC, j(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ut("", !0),
        y("p", null, j(x(Hl)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : s.value === "DLVR" ? (T(), A("div", wC, [
        y("p", null, [
          y("i", {
            class: "fa fa-truck",
            "data-bs-toggle": "tooltip",
            "data-bs-html": "true",
            title: m("Delivery")
          }, null, 8, xC),
          R[34] || (R[34] = Wt("  ", -1)),
          y("strong", null, j(e.opplan.demands && e.opplan.demands[0] ? e.opplan.demands[0][1] : ""), 1)
        ]),
        e.opplan.item__name ? (T(), A("p", kC, [
          Wt(j(e.opplan.item) + "  ", 1),
          y("a", {
            href: w("item", e.opplan.item__name),
            onClick: R[9] || (R[9] = Ee(() => {
            }, ["stop"]))
          }, [...R[35] || (R[35] = [
            y("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, EC)
        ])) : ut("", !0),
        e.opplan.item__description || e.opplan.operationplan__item__description ? (T(), A("p", SC, j(e.opplan.item__description || e.opplan.operationplan__item__description) + "  ", 1)) : ut("", !0),
        y("p", null, [
          Wt(j(e.opplan.location) + "  ", 1),
          y("a", {
            href: w("location", e.opplan.location),
            onClick: R[10] || (R[10] = Ee(() => {
            }, ["stop"]))
          }, [...R[36] || (R[36] = [
            y("i", { class: "fa fa-caret-right" }, null, -1)
          ])], 8, CC)
        ]),
        y("p", null, j(x(Sh)(e.opplan.operationplan__enddate || e.opplan.enddate)), 1),
        y("p", null, j(x(Hl)(e.opplan.operationplan__quantity || e.opplan.quantity)), 1)
      ])) : ut("", !0)
    ], 14, AS));
  }
}, OC = {
  key: 0,
  class: "text-center mt-3"
}, DC = {
  key: 1,
  class: "alert alert-danger m-3",
  role: "alert"
}, MC = { key: 2 }, RC = { class: "row calendar-navbar" }, TC = { class: "col-auto me-auto ver-align-middle" }, LC = { key: 0 }, AC = {
  class: "dropdown-toggle form-control",
  style: { width: "auto" },
  type: "button",
  name: "grouping",
  "data-bs-toggle": "dropdown"
}, NC = {
  class: "dropdown-menu",
  "aria-labelledby": "grouping"
}, PC = ["onClick"], $C = { class: "col-1 hor-align-right ver-align-middle" }, IC = { class: "calendar-header col-2" }, FC = { class: "badge bg-primary" }, qC = {
  key: 0,
  style: { "font-size": "65%" }
}, zC = { class: "col-1 alignleft ver-align-middle" }, jC = { class: "col-auto ms-auto ver-align-middle" }, UC = { class: "dropdown" }, BC = {
  class: "form-control dropdown-toggle w-auto",
  type: "button",
  "aria-expanded": "false",
  name: "calmode",
  "data-bs-toggle": "dropdown"
}, HC = {
  class: "dropdown-menu",
  "aria-labelledby": "calmode"
}, VC = { key: 0 }, WC = { class: "table table-bordered table-fixed monthview-datetable" }, YC = {
  class: "calendar-week-column text-center",
  title: "week number"
}, GC = { class: "table table-bordered table-fixed monthview-datetable" }, KC = ["data-row"], XC = ["rowspan"], QC = { class: "calendar-week-column text-center" }, JC = ["data-date", "onDrop"], ZC = ["onClick", "onDragstart"], tO = { key: 1 }, eO = { class: "table table-bordered table-fixed weekview-header" }, nO = { class: "table table-bordered table-fixed" }, rO = ["data-row"], oO = { key: 0 }, aO = ["data-date", "onDrop"], iO = ["onClick", "onDragstart"], sO = { key: 2 }, lO = { class: "table table-bordered table-fixed" }, uO = ["data-row"], cO = { key: 0 }, dO = ["data-date"], pO = ["onClick"], fO = {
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
    const n = e, i = jt(() => "calendar" + n.calendarMode), s = ye(!0), d = ye(null), h = ye([]), m = ye(0), b = ye(null), v = ye(ee()), E = ye(!0), C = ye({}), N = jt(() => Object.keys(C.value).length > 0), w = typeof window < "u" && window.preferences || {}, F = ye(
      w.grouping ?? En("grouping", null) ?? null
    ), B = ye(
      w.groupingdir || En("groupingdir", "asc") || "asc"
    ), R = ye(
      w.calendarmode || En("calendarmode", null) || n.defaultCalendarmode || "duration"
    ), V = jt(() => ({
      start: ve("View start events"),
      end: ve("View end events"),
      start_end: ve("View start and end events"),
      duration: ve("View full duration")
    }));
    function O() {
      if (n.anchorDate) {
        const _t = new Date(n.anchorDate);
        if (!Number.isNaN(_t.getTime())) return qo(_t);
      }
      if (typeof window < "u" && window.currentdate) {
        const _t = new Date(window.currentdate);
        if (!Number.isNaN(_t.getTime())) return qo(_t);
      }
      return qo(/* @__PURE__ */ new Date());
    }
    const D = ye(O()), Q = jt(
      () => fS(i.value, D.value)
    ), X = jt(() => bS(i.value, Q.value)), ct = jt(() => Q.value.start), gt = jt(
      () => wl(Q.value.start, 7).map((_t) => yS(_t))
    ), J = jt(
      () => wl(Q.value.start, 7).map((_t) => ({
        date: _t,
        key: vl(_t),
        label: vS(_t)
      }))
    ), Rt = jt(() => {
      const _t = wl(Q.value.start, 42), z = Q.value.start, ot = z.getDate(), at = (z.getMonth() + (ot !== 1 ? 1 : 0)) % 12, Ft = _t.map((Qt) => ({
        date: Qt,
        key: vl(Qt),
        label: _S(Qt),
        secondary: Qt.getMonth() !== at
      })), te = [];
      for (let Qt = 0; Qt < 6; Qt++) {
        const Bt = Ft.slice(Qt * 7, Qt * 7 + 7);
        te.push({ days: Bt, week: Eh(Bt[3].date) });
      }
      return te;
    }), vt = jt(
      () => h.value.filter((_t) => CS(_t, Q.value))
    ), At = jt(() => {
      if (!F.value) return ["dummy"];
      const _t = [];
      for (const z of vt.value) {
        const ot = z[F.value];
        ot !== void 0 && !_t.includes(ot) && _t.push(ot);
      }
      return B.value === "desc" ? _t.sort().reverse() : _t.sort();
    });
    function Ut(_t, z) {
      return _t instanceof Date ? vt.value.filter(
        (ot) => (!F.value || (ot[F.value] || "") === (z || "")) && SS(ot, _t, R.value, Q.value)
      ).sort(OS) : [];
    }
    function ee() {
      try {
        const _t = document.createElement("div");
        _t.style.visibility = "hidden", _t.style.width = "100px", _t.style.msOverflowStyle = "scrollbar", document.body.appendChild(_t);
        const z = _t.offsetWidth;
        _t.style.overflow = "scroll";
        const ot = document.createElement("div");
        ot.style.width = "100%", _t.appendChild(ot);
        const at = ot.offsetWidth;
        return _t.parentNode.removeChild(_t), z - at;
      } catch {
        return 0;
      }
    }
    function ne(_t) {
      if (n.height)
        return Math.max(150, n.height - _t);
      const z = typeof window < "u" && window.preferences || {}, ot = typeof window < "u" ? window.jQuery : void 0;
      if (z.details && z.details !== "bottom" && ot) {
        const at = ot("#content-main");
        return Math.max(
          150,
          ot(window).height() - at.offset().top - _t - 40
        );
      } else if (z && z.height)
        return z.height - _t;
      return 220 - _t;
    }
    function dt() {
      const _t = n.store && n.store.base || "/spa", z = n.store && n.store.prefix || "";
      return n.reportPath === _t || n.reportPath.startsWith(_t + "/") ? z + n.reportPath.slice(_t.length) : z + n.reportPath;
    }
    function ge(_t) {
      const z = { ..._t };
      return z.type = z.operationplan__type || z.type || (typeof window < "u" ? window.default_operationplan_type : void 0), Object.prototype.hasOwnProperty.call(z, "enddate") && (z.enddate = new Date(z.enddate)), Object.prototype.hasOwnProperty.call(z, "operationplan__enddate") && (z.operationplan__enddate = new Date(z.operationplan__enddate), z.enddate = z.operationplan__enddate), Object.prototype.hasOwnProperty.call(z, "startdate") && (z.startdate = new Date(z.startdate)), Object.prototype.hasOwnProperty.call(z, "operationplan__startdate") && (z.operationplan__startdate = new Date(z.operationplan__startdate), z.startdate = z.operationplan__startdate), Object.prototype.hasOwnProperty.call(z, "quantity") && (z.quantity = parseFloat(z.quantity)), Object.prototype.hasOwnProperty.call(z, "operationplan__quantity") && (z.operationplan__quantity = parseFloat(z.operationplan__quantity)), Object.prototype.hasOwnProperty.call(z, "quantity_completed") && (z.quantity_completed = parseFloat(z.quantity_completed)), Object.prototype.hasOwnProperty.call(
        z,
        "operationplan__quantity_completed"
      ) && (z.operationplan__quantity_completed = parseFloat(
        z.operationplan__quantity_completed
      )), Object.prototype.hasOwnProperty.call(z, "operationplan__status") && (z.status = z.operationplan__status), Object.prototype.hasOwnProperty.call(z, "operationplan__origin") && (z.origin = z.operationplan__origin), [z.color, z.inventory_status] = xS(z), z.id === void 0 && z.operationplan__reference !== void 0 && (z.id = z.operationplan__reference), z.reference === void 0 && z.operationplan__reference !== void 0 && (z.reference = z.operationplan__reference), z;
    }
    async function yt() {
      s.value = !0, d.value = null;
      try {
        const _t = n.search || "", z = new URLSearchParams(
          _t.startsWith("?") ? _t.slice(1) : _t
        );
        z.set("format", "calendar"), z.set("calendarstart", qp(Q.value.start)), z.set("calendarend", qp(Q.value.end));
        const ot = typeof window < "u" && window.preferences || {};
        if (!z.has("sidx") && ot.sidx && z.set("sidx", ot.sidx), !z.has("sord") && ot.sord && z.set("sord", ot.sord), !z.has("filters")) {
          const $t = typeof window < "u" && (window.thefilter || window.initialfilter) || null;
          $t && z.set("filters", typeof $t == "string" ? $t : JSON.stringify($t));
        }
        const at = `${dt()}?${z.toString()}`.replace(/^\//, ""), Ft = await vr.getCalendarData(at), te = Ft && Ft.responseData ? Ft.responseData : Ft, Qt = te && te.value !== void 0 ? te.value : te, Bt = Qt && Qt.rows || [];
        m.value = Qt && Qt.records || Bt.length, Ef(Qt, window.reportkey), h.value = Bt.map(ge).filter(($t) => $t.reference || $t.id), b.value && !h.value.some(($t) => $t === b.value) && (b.value = null);
      } catch (_t) {
        d.value = _t;
      } finally {
        s.value = !1;
      }
    }
    function Mt(_t) {
      D.value = uS(
        i.value,
        D.value,
        _t
      ), yt();
    }
    function re(_t) {
      F.value = _t, Sn({ grouping: _t }), yt();
    }
    function xe(_t) {
      B.value = _t, Sn({ groupingdir: _t });
    }
    function Et(_t) {
      R.value = _t, Sn({ calendarmode: _t });
    }
    function ce() {
      if (typeof document > "u") return;
      const _t = document.getElementById("save"), z = document.getElementById("undo");
      _t && (_t.classList.remove("btn-primary", "btn-danger"), _t.classList.add("btn-danger"), _t.disabled = !1), z && (z.classList.remove("btn-primary", "btn-danger"), z.classList.add("btn-danger"), z.disabled = !1);
    }
    function qt(_t, z, ot, at) {
      Object.prototype.hasOwnProperty.call(_t, z + "Original") || (_t[z + "Original"] = ot), _t.dirty = !0, _t.__dirty || (_t.__dirty = {}), _t.__dirty[z] = !0, at !== void 0 && (_t[z] = at);
      const Ft = _t.id || _t.reference;
      oS(Ft, z, at, {
        hasOperationplanReference: Object.prototype.hasOwnProperty.call(
          _t,
          "operationplan__reference"
        )
      }), ce();
    }
    function fe(_t) {
      if (b.value) {
        if (b.value.reference && b.value.reference === _t.reference && _t.selected || b.value.operationplan__reference && b.value.operationplan__reference === _t.reference && _t.selected)
          return;
        delete b.value.selected;
      }
      _t.selected = !0, b.value = _t;
      const z = _t.reference || _t.id, ot = typeof document < "u" ? document.getElementById("app") : null;
      ot && ot.dispatchEvent(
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
      for (const at of ["delete_selected", "copy_selected", "edit_selected"]) {
        const Ft = document.getElementById(at);
        Ft && (Ft.disabled = !1);
      }
    }
    function Re(_t, z, ot) {
      if (!n.editable || n.calendarMode === "day") {
        _t.preventDefault();
        return;
      }
      _t.dataTransfer.effectAllowed = "move", _t.dataTransfer.setData("dragstart", ot), _t.dataTransfer.setData(
        "dragreference",
        String(z.id || z.reference)
      );
      const at = _t.target && _t.target.closest ? _t.target.closest("[data-row]") : null;
      _t.dataTransfer.setData(
        "dragrow",
        at ? at.getAttribute("data-row") : ""
      ), _t.stopPropagation();
    }
    function $e(_t, z) {
      if (!n.editable || n.calendarMode === "day") return;
      const ot = new Date(_t.dataTransfer.getData("dragstart")), at = new Date(z), Ft = _t.dataTransfer.getData("dragreference"), te = _t.dataTransfer.getData("dragrow"), Qt = _t.target && _t.target.closest ? _t.target.closest("[data-row]") : null;
      let Bt = Qt ? Qt.getAttribute("data-row") : te;
      if (F.value === "resource" && te === Bt && ot.getTime() === at.getTime()) {
        _t.preventDefault();
        return;
      } else if (F.value !== "resource" && ot.getTime() === at.getTime()) {
        _t.preventDefault(), Bt = te;
        return;
      }
      for (const $t of h.value) {
        if (($t.id || $t.reference) != Ft) continue;
        const wt = (pt) => Object.prototype.hasOwnProperty.call($t, pt), W = Le($t, ot), U = le($t, ot);
        if (W)
          wt("operationplan__startdate") ? (qt(
            $t,
            "operationplan__startdate",
            $t.operationplan__startdate,
            at
          ), $t.operationplan__startdate = at, $t.startdate = at, $t.operationplan__enddate < at && ($t.operationplan__enddate = at)) : wt("startdate") && (qt($t, "startdate", $t.startdate, at), $t.startdate = at, $t.enddate < at && ($t.enddate = at));
        else if (U)
          wt("operationplan__enddate") ? (qt(
            $t,
            "operationplan__enddate",
            $t.operationplan__enddate,
            at
          ), $t.operationplan__enddate = at, $t.enddate = at, $t.operationplan__startdate > at && ($t.operationplan__startdate = at)) : wt("enddate") && (qt($t, "enddate", $t.enddate, at), $t.enddate = at, $t.startdate > at && ($t.startdate = at));
        else {
          const pt = (at - ot) / 864e5;
          if (wt("operationplan__startdate")) {
            const It = new Date($t.operationplan__startdate);
            It.setDate($t.operationplan__startdate.getDate() + pt), qt(
              $t,
              "operationplan__startdate",
              $t.operationplan__startdate,
              It
            ), $t.operationplan__startdate = It, $t.startdate = It, $t.operationplan__enddate < It && ($t.operationplan__enddate = at);
          } else if (wt("startdate")) {
            const It = new Date($t.startdate);
            It.setDate($t.startdate.getDate() + pt), qt($t, "startdate", $t.startdate, It), $t.startdate = It, $t.enddate < It && ($t.enddate = It);
          }
        }
        te !== Bt && $t.resource == te && (qt($t, "resource", $t.resource, Bt), $t.resource = Bt);
        break;
      }
      _t.preventDefault();
    }
    function Le(_t, z) {
      const ot = _t.startdate || _t.operationplan__startdate;
      if (!ot) return !1;
      const at = new Date(ot);
      return at.getFullYear() === z.getFullYear() && at.getMonth() === z.getMonth() && at.getDate() === z.getDate();
    }
    function le(_t, z) {
      let ot = _t.enddate || _t.operationplan__enddate;
      if (!ot) return !1;
      ot = new Date(ot);
      const at = _t.startdate || _t.operationplan__startdate;
      return at && ot > new Date(at) && (ot = new Date(ot - 1)), ot.getFullYear() === z.getFullYear() && ot.getMonth() === z.getMonth() && ot.getDate() === z.getDate();
    }
    function be() {
      yt();
    }
    return Kn(
      () => n.calendarMode,
      () => {
        D.value = O(), yt();
      }
    ), Kn(
      () => n.search,
      () => yt()
    ), _o(() => {
      C.value = typeof window < "u" && window.groupingcfg || {}, v.value = ee(), window.addEventListener("spa-board-reload", be), yt();
    }), Wl(() => {
      window.removeEventListener("spa-board-reload", be);
    }), (_t, z) => (T(), A("div", null, [
      s.value ? (T(), A("div", OC, [...z[13] || (z[13] = [
        y("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : d.value ? (T(), A("div", DC, [
        Wt(j(x(ve)("Failed to load calendar data.")) + " ", 1),
        y("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: Ee(yt, ["prevent"])
        }, j(x(ve)("Retry")), 1)
      ])) : (T(), A("div", MC, [
        y("div", RC, [
          y("div", TC, [
            N.value ? (T(), A("span", LC, [
              y("button", AC, [
                Wt(j(F.value ? x(ve)("Group by") + " " + C.value[F.value] : x(ve)("No grouping")) + "  ", 1),
                z[14] || (z[14] = y("i", { class: "caret" }, null, -1))
              ]),
              y("ul", NC, [
                y("li", null, [
                  y("a", {
                    class: "dropdown-item",
                    onClick: z[0] || (z[0] = (ot) => re(null))
                  }, j(x(ve)("No grouping")), 1)
                ]),
                (T(!0), A(me, null, Me(C.value, (ot, at) => (T(), A("li", { key: at }, [
                  y("a", {
                    class: "dropdown-item",
                    onClick: (Ft) => re(at)
                  }, j(x(ve)("Group by")) + " " + j(ot), 9, PC)
                ]))), 128))
              ])
            ])) : ut("", !0)
          ]),
          y("div", $C, [
            y("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: z[1] || (z[1] = (ot) => Mt(-1))
            }, [...z[15] || (z[15] = [
              y("i", { class: "fa fa-chevron-left" }, null, -1)
            ])])
          ]),
          y("div", IC, [
            Wt(j(X.value) + " ", 1),
            y("span", FC, [
              Wt(j(m.value) + " ", 1),
              m.value > h.value.length ? (T(), A("span", qC, j(h.value.length) + " " + j(x(ve)("shown")), 1)) : ut("", !0)
            ])
          ]),
          y("div", zC, [
            y("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: z[2] || (z[2] = (ot) => Mt(1))
            }, [...z[16] || (z[16] = [
              y("i", { class: "fa fa-chevron-right" }, null, -1)
            ])])
          ]),
          y("div", jC, [
            y("div", UC, [
              y("button", BC, [
                Wt(j(V.value[R.value]) + "  ", 1),
                z[17] || (z[17] = y("i", { class: "caret" }, null, -1))
              ]),
              y("ul", HC, [
                y("li", null, [
                  y("a", {
                    class: "dropdown-item",
                    onClick: z[3] || (z[3] = (ot) => Et("start"))
                  }, j(V.value.start), 1)
                ]),
                y("li", null, [
                  y("a", {
                    class: "dropdown-item",
                    onClick: z[4] || (z[4] = (ot) => Et("end"))
                  }, j(V.value.end), 1)
                ]),
                y("li", null, [
                  y("a", {
                    class: "dropdown-item",
                    onClick: z[5] || (z[5] = (ot) => Et("start_end"))
                  }, j(V.value.start_end), 1)
                ]),
                y("li", null, [
                  y("a", {
                    class: "dropdown-item",
                    onClick: z[6] || (z[6] = (ot) => Et("duration"))
                  }, j(V.value.duration), 1)
                ])
              ])
            ])
          ])
        ]),
        e.calendarMode === "month" ? (T(), A("div", VC, [
          y("div", null, [
            y("table", WC, [
              y("thead", null, [
                y("tr", null, [
                  F.value && B.value !== "desc" ? (T(), A("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: z[7] || (z[7] = (ot) => xe("desc"))
                  }, [
                    Wt(j(C.value[F.value]) + " ", 1),
                    z[18] || (z[18] = y("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : ut("", !0),
                  F.value && B.value === "desc" ? (T(), A("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: z[8] || (z[8] = (ot) => xe("asc"))
                  }, [
                    Wt(j(C.value[F.value]) + " ", 1),
                    z[19] || (z[19] = y("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : ut("", !0),
                  Oe(y("th", YC, " # ", 512), [
                    [xd, E.value]
                  ]),
                  (T(!0), A(me, null, Me(gt.value, (ot, at) => (T(), A("th", {
                    key: at,
                    class: "text-center"
                  }, [
                    y("small", null, j(ot), 1)
                  ]))), 128)),
                  y("th", {
                    class: "gutter-column",
                    style: _r({ width: v.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          y("div", {
            id: "scrollmonthview",
            class: "scrollable",
            style: _r({ height: ne(45) + "px" })
          }, [
            y("table", GC, [
              (T(!0), A(me, null, Me(At.value, (ot) => (T(), A("tbody", { key: ot }, [
                (T(!0), A(me, null, Me(Rt.value, (at, Ft) => (T(), A("tr", {
                  key: Ft,
                  "data-row": ot
                }, [
                  F.value && Ft === 0 ? (T(), A("td", {
                    key: 0,
                    rowspan: Rt.value.length
                  }, j(ot), 9, XC)) : ut("", !0),
                  Oe(y("td", QC, [
                    y("small", null, j(at.week), 1)
                  ], 512), [
                    [xd, E.value]
                  ]),
                  (T(!0), A(me, null, Me(at.days, (te) => (T(), A("td", {
                    key: te.key,
                    class: Se(["text-center datecell", { "calendar-outside": te.secondary }]),
                    "data-date": te.key,
                    onDragover: z[9] || (z[9] = Ee(() => {
                    }, ["prevent"])),
                    onDrop: (Qt) => $e(Qt, te.key)
                  }, [
                    y("div", null, [
                      y("p", null, [
                        y("strong", null, j(te.label), 1)
                      ]),
                      (T(!0), A(me, null, Me(Ut(te.date, ot), (Qt) => (T(), A("div", {
                        key: Qt.id || Qt.reference,
                        class: "card-month",
                        onClick: (Bt) => fe(Qt),
                        onDragstart: (Bt) => Re(Bt, Qt, te.key)
                      }, [
                        Ye(xl, {
                          opplan: Qt,
                          mode: i.value,
                          calendarmode: R.value,
                          editable: e.editable,
                          dt: te,
                          "change-card": qt
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 40, ZC))), 128))
                    ])
                  ], 42, JC))), 128))
                ], 8, KC))), 128))
              ]))), 128))
            ])
          ], 4)
        ])) : e.calendarMode === "week" ? (T(), A("div", tO, [
          y("div", null, [
            y("table", eO, [
              y("thead", null, [
                y("tr", null, [
                  F.value && B.value !== "desc" ? (T(), A("th", {
                    key: 0,
                    class: "calendar-sort-column",
                    onClick: z[10] || (z[10] = (ot) => xe("desc"))
                  }, [
                    Wt(j(C.value[F.value]) + " ", 1),
                    z[20] || (z[20] = y("i", { class: "fa fa-sort-asc" }, null, -1))
                  ])) : ut("", !0),
                  F.value && B.value === "desc" ? (T(), A("th", {
                    key: 1,
                    class: "calendar-sort-column",
                    onClick: z[11] || (z[11] = (ot) => xe("asc"))
                  }, [
                    Wt(j(C.value[F.value]) + " ", 1),
                    z[21] || (z[21] = y("i", { class: "fa fa-sort-desc" }, null, -1))
                  ])) : ut("", !0),
                  (T(!0), A(me, null, Me(J.value, (ot) => (T(), A("th", {
                    key: ot.key,
                    class: "text-center weekview-header-label"
                  }, j(ot.label), 1))), 128)),
                  y("th", {
                    class: "gutter-column",
                    style: _r({ width: v.value + "px" })
                  }, null, 4)
                ])
              ])
            ])
          ]),
          y("div", {
            id: "scrollweekview",
            class: "scrollable",
            style: _r({ height: ne(60) + "px" })
          }, [
            y("table", nO, [
              y("tbody", null, [
                (T(!0), A(me, null, Me(At.value, (ot) => (T(), A("tr", {
                  key: ot,
                  "data-row": ot
                }, [
                  F.value ? (T(), A("td", oO, j(ot), 1)) : ut("", !0),
                  (T(!0), A(me, null, Me(J.value, (at) => (T(), A("td", {
                    key: at.key,
                    class: "datecell",
                    "data-date": at.key,
                    onDragover: z[12] || (z[12] = Ee(() => {
                    }, ["prevent"])),
                    onDrop: (Ft) => $e(Ft, at.key)
                  }, [
                    (T(!0), A(me, null, Me(Ut(at.date, ot), (Ft) => (T(), A("div", {
                      key: Ft.id || Ft.reference,
                      class: "card-month",
                      onClick: (te) => fe(Ft),
                      onDragstart: (te) => Re(te, Ft, at.key)
                    }, [
                      Ye(xl, {
                        opplan: Ft,
                        mode: i.value,
                        calendarmode: R.value,
                        editable: e.editable,
                        dt: at,
                        "change-card": qt
                      }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                    ], 40, iO))), 128))
                  ], 40, aO))), 128))
                ], 8, rO))), 128))
              ])
            ])
          ], 4)
        ])) : (T(), A("div", sO, [
          y("div", {
            id: "scrolldayview",
            class: "scrollable",
            style: _r({ height: ne(25) + "px" })
          }, [
            y("table", lO, [
              y("tbody", null, [
                (T(!0), A(me, null, Me(At.value, (ot) => (T(), A("tr", {
                  key: ot,
                  "data-row": ot
                }, [
                  F.value ? (T(), A("td", cO, j(ot), 1)) : ut("", !0),
                  y("td", {
                    class: "datecell",
                    "data-date": x(vl)(ct.value)
                  }, [
                    y("div", null, [
                      (T(!0), A(me, null, Me(Ut(ct.value, ot), (at) => (T(), A("div", {
                        key: at.id || at.reference,
                        class: "card-month",
                        onClick: (Ft) => fe(at)
                      }, [
                        Ye(xl, {
                          opplan: at,
                          mode: i.value,
                          calendarmode: R.value,
                          editable: e.editable,
                          dt: { date: ct.value },
                          "change-card": qt
                        }, null, 8, ["opplan", "mode", "calendarmode", "editable", "dt"])
                      ], 8, pO))), 128))
                    ])
                  ], 8, dO)
                ], 8, uO))), 128))
              ])
            ])
          ], 4)
        ]))
      ]))
    ]));
  }
}, hO = {
  key: 0,
  id: "filterform"
}, mO = { class: "input-group d-inline-flex w-auto" }, gO = ["placeholder"], bO = {
  class: "align-middle d-inline-flex",
  "data-bs-placement": "top",
  "data-bs-offset": "0,5"
}, yO = { class: "row" }, _O = {
  id: "save_undo",
  class: "col-auto"
}, vO = { class: "d-inline-block me-1" }, wO = {
  class: "btn btn-primary",
  disabled: "",
  id: "save"
}, xO = { class: "d-inline-block me-1" }, kO = {
  class: "btn btn-primary",
  disabled: "",
  id: "undo"
}, EO = ["value"], SO = ["name"], CO = { class: "dropdown d-inline" }, OO = {
  disabled: "",
  class: "d-inline w-auto dropdown-toggle form-control",
  type: "button",
  name: "actions1",
  id: "actions1",
  "data-bs-toggle": "dropdown",
  "aria-expanded": "false"
}, DO = {
  class: "dropdown-menu",
  id: "actionsul"
}, MO = ["name"], RO = {
  id: "toolicons",
  class: "col-auto ver-align-middle ms-auto"
}, TO = {
  class: "btn-group me-1",
  role: "group"
}, LO = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "gridmode",
  name: "mode"
}, AO = {
  "data-bs-placement": "top",
  class: "btn btn-sm btn-primary",
  type: "button",
  id: "kanbanmode",
  name: "mode"
}, NO = {
  class: "btn-group dropdown",
  "data-bs-placement": "top"
}, PO = { class: "dropdown-menu" }, $O = {
  class: "dropdown-item",
  id: "calendarmonth"
}, IO = { href: "#" }, FO = {
  class: "dropdown-item",
  id: "calendarweek"
}, qO = { href: "#" }, zO = {
  class: "dropdown-item",
  id: "calendarday"
}, jO = { href: "#" }, UO = { class: "d-inline-block" }, BO = { class: "d-inline-block" }, HO = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomin",
  "data-bs-placement": "top"
}, VO = {
  class: "btn d-none btn-sm btn-primary me-1",
  id: "zoomout",
  "data-bs-placement": "top"
}, WO = { class: "row text-center" }, YO = {
  id: "content-main",
  class: "col-md-12",
  style: { "min-height": "150px", "margin-top": "0.7em", overflow: "hidden" }
}, GO = { style: { "min-height": "120px" } }, KO = {
  key: 0,
  class: "text-center py-4"
}, XO = {
  key: 1,
  class: "alert alert-warning py-2 mt-2"
}, QO = {
  __name: "OperationPlanView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const n = (yt) => {
      const Mt = yt && yt.ui && yt.ui.debug_js ? "" : ".min";
      return [
        { src: `/static/common/src/preferencesService${Mt}.js` },
        { src: `/static/common/src/favoritesService${Mt}.js` },
        // The widget is an ES module build: as a module it keeps its top-level
        // bindings private (a classic script leaks them as globals).
        { src: "/static/input/main.js", module: !0 },
        { src: "/static/js/frepple-favoritedetails.min.js" }
      ];
    };
    function i(yt, Mt = !1) {
      return new Promise((re, xe) => {
        if (document.querySelector(`script[data-spa-op="${yt}"]`)) {
          re();
          return;
        }
        const ce = document.createElement("script");
        Mt && (ce.type = "module"), ce.src = yt, ce.dataset.spaOp = yt, ce.onload = () => re(), ce.onerror = () => xe(new Error(`failed to load ${yt}`)), document.head.appendChild(ce);
      });
    }
    function s({ meta: yt, origin: Mt, store: re, t: xe }) {
      let Et = "table";
      const ce = ye("table");
      let qt = "duration", fe = "asc", Re = null, $e = null, Le = !1;
      const le = ye("idle"), be = ye(null), _t = ye(null);
      let z = 0;
      const ot = yt.extra && yt.extra.proxied ? `/svc/${re.database}/` : `${location.protocol}//${yt.extra && yt.extra.port}/`, at = yt.extra && yt.extra.token || "";
      let Ft = yt.filters || void 0, te = Ft;
      const Qt = yt.report || {}, Bt = yt.permissions || {}, $t = !!(Qt.editable && Bt.haschangeperm);
      function wt() {
        window.reportkey = yt.reportkey, Bp(yt), window.initialfilter = Ft, window.default_sort = yt.default_sort || "", window.currency = "", window.editable = $t, window.service_url = ot, window.svc_url = ot, window.operationplanChanges = {}, window.isDataSaved = !1, window.mode = Et, window.service_token = at, window.groupingcfg = yt.extra && yt.extra.groupingcfg || null, window.groupBy = yt.extra && yt.extra.groupBy || null, window.default_operationplan_type = yt.extra && yt.extra.default_operationplan_type || null, window.language = re.language, window.currentdate = yt.extra && yt.extra.currentdate, window.actions = {};
        for (const Yt of yt.actions || [])
          try {
            window.actions[Yt.name] = new Function(Yt.function);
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
        ].includes(et) ? Et = et : (Et = yt.preferences && yt.preferences.mode || "table", Et === "gantt" && (Et = "table")), qt = yt.preferences && yt.preferences.calendarmode || Qt.calendarmode || "duration", Re = yt.preferences && yt.preferences.grouping || null, fe = yt.preferences && yt.preferences.groupingdir || "asc", window.mode = Et, ce.value = Et;
      }
      function W(et, Yt) {
        return !et || !et.trim() ? Yt : new Function("return [" + et + "];")();
      }
      function U() {
        const et = Mt.search && Mt.search.length > 0;
        return Mt.path + Mt.prefix + (Mt.search || "") + (et ? "&format=json" : "?format=json");
      }
      function pt(et) {
        for (const Yt of ["#gridmode", "#kanbanmode", "#calendarmode"])
          window.jQuery(Yt).removeClass("active");
        window.jQuery(`#${et}`).addClass("active");
      }
      function It(et) {
        window.__spaOpMode = et;
      }
      let ie = [];
      function ue(et, Yt) {
        const Ot = document.getElementById("app"), de = { detail: Yt };
        if (le.value === "ready" && Ot) {
          Ot.dispatchEvent(new CustomEvent(et, de));
          return;
        }
        ie.push({ name: et, payload: de });
      }
      function Ce() {
        const et = document.getElementById("app");
        if (et)
          for (; ie.length; ) {
            const Yt = ie.shift();
            et.dispatchEvent(new CustomEvent(Yt.name, Yt.payload));
          }
      }
      function he(et, Yt) {
        ue("attemptModeChange", {
          mode: et,
          modeChangeFunction: Yt
        });
      }
      function bt(et, Yt) {
        window.preferences.height = Math.floor(
          window.jQuery("#content-main").height()
        ), Et = et, window.mode = et, window.preferences.mode = et, ce.value = et, ue("setMode", { mode: et }), It(et), pt(Yt), window.grid.saveColumnConfiguration();
      }
      function St() {
        const et = window.jQuery, Yt = et("#grid").jqGrid && et("#grid").jqGrid("getDataIDs") || [], Ot = window.upload.selectedReferences || [];
        return Ot.length === 0 ? window.upload.selectedRows = [] : window.upload.selectedRows = Yt.filter((de) => {
          const Z = et("#grid").getRowData(de);
          return Ot.includes(Z.operationplan__reference);
        }), window.upload.selectedRows;
      }
      window.getVisibleSelectedIds = St;
      function De(et, Yt, Ot) {
        const de = window.jQuery;
        de("#" + et).removeClass("edited").addClass("edited");
        const Z = Yt.includes("__") ? Yt.substring(Yt.lastIndexOf("__") + 2) : Yt;
        if (Z === "startdate" || Z === "enddate" || Z === "quantity" || Z === "quantity_completed" || Z === "remark" || Z === "status" && ["proposed", "approved", "confirmed", "completed", "closed"].indexOf(
          Ot
        ) > -1) {
          let ft = Z;
          const K = de("#grid").jqGrid("getGridParam", "colModel") || [];
          let tt = null;
          const Ht = "operationplan__" + Z;
          for (const Kt of K)
            if (Kt.name === Yt) {
              ft = Yt, tt = Yt;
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
      window.displayongrid = De;
      function ke(et, Yt) {
        const Ot = window.jQuery, de = Yt && Yt.height ? Yt.height() : Ot("#content-main").height();
        Ot("#grid").setGridWidth(Ot("#content-main").width()), Ot("#grid").setGridHeight(de - 60), Ot(".column-body").removeClass("d-none").css("height", de - 60);
      }
      window.setHeights = ke;
      function Ne() {
        const et = window.jQuery, Yt = {
          height: Math.floor(et("#content-main").height()),
          width: Math.floor(et("#fields").width() || 0),
          mode: Et,
          calendarmode: qt,
          columns: window.preferences && window.preferences.columns || void 0,
          grouping: Re,
          groupingdir: fe,
          detailwidth: Math.floor(et("#detailspanel").width() || 0),
          widgets: window.preferences && window.preferences.widgets !== void 0 ? window.preferences.widgets : void 0
        }, Ot = document.getElementById("app");
        if (Ot)
          try {
            const de = new CustomEvent("collect-preferences", { detail: Yt });
            Ot.dispatchEvent(de);
            const Z = de.detail;
            Z && typeof Z == "object" && Object.assign(Yt, Z);
          } catch (de) {
            console.warn("Failed to collect preferences from Vue", de);
          }
        return Yt;
      }
      window.extraPreference = Ne;
      function Ie(et) {
        return te = et, Ft = et, !!(window.preferences && window.preferences.mode === "kanban" || window.preferences && window.preferences.mode && window.preferences.mode.startsWith("calendar"));
      }
      window.extraSearchUpdate = Ie;
      function on() {
        const et = window.jQuery;
        if (Et === "kanban" || String(Et).startsWith("calendar")) {
          Ft = te;
          return;
        }
        const Yt = et("#grid").getChangedCells("dirty");
        for (const Ot of Yt) {
          const de = et("#grid").jqGrid(
            "getCell",
            Ot.id,
            "operationplan__reference"
          );
          de && (Ot.operationplan__reference = de);
        }
        return Yt;
      }
      window.getDirtyData = on;
      function Qn(et, Yt) {
        const Ot = window.jQuery;
        Ot.ajax({
          url: ot + "operationplan/",
          data: JSON.stringify(et),
          type: "POST",
          headers: { Authorization: "Bearer " + at },
          contentType: "application/json",
          success: function() {
            ue("triggerUndo", { execute: "undo" }), window.upload.undo(), Ot("#save i").addClass("hidden"), Ot(".ng-dirty").removeClass("ng-dirty"), typeof Yt < "u" && Yt(), window.isDataSaved = !0, Et === "table" && Ot("#grid").jqGrid("setGridParam", { datatype: "json" }).trigger("reloadGrid");
          },
          error: window.ajaxerror
        }), window.operationplanChanges = {};
      }
      window.saveData = Qn;
      function Vn() {
        const et = window.jQuery, Yt = Qt.editable && Qt.multiselect && !yt.is_popup && Bt.hasaddperm, Ot = {
          url: U(),
          datatype: Et === "table" ? "json" : "local",
          jsonReader: { repeatitems: !1 },
          colModel: W(yt.colmodel, []),
          rowNum: yt.pagesize,
          rowList: [
            `${yt.pagesize}:${yt.pagesize}`,
            `${5 * yt.pagesize}:${5 * yt.pagesize}`,
            `${10 * yt.pagesize}:${10 * yt.pagesize}`,
            `9999999:${xe("All")}`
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
          sortorder: yt.sord,
          sortname: yt.sidx,
          page: yt.page,
          hidegrid: !1,
          scrollRows: !0,
          onSortCol: () => window.grid.saveColumnConfiguration(),
          onPaging: (de) => window.grid.saveColumnConfiguration(de),
          resizeStop: () => window.grid.saveColumnConfiguration(),
          autowidth: !0,
          shrinkToFit: !1,
          height: Qt.height ? Qt.height : Math.max(
            150,
            et(window).height() - et("#grid").offset().top - (Qt.heightmargin || 85)
          ),
          onSelectRow: function(de, Z) {
            const ft = et("#grid").getRowData(de), K = ft.operationplan__reference ? ft.operationplan__reference : de, Ht = (et("#grid").jqGrid("getGridParam", "selarrrow") || []).filter((oe) => String(oe) !== "cb"), Kt = Ht.map((oe) => {
              const we = et("#grid").getRowData(oe);
              return we && we.operationplan__reference ? we.operationplan__reference : oe;
            });
            ue("singleSelect", {
              execute: "displayInfo",
              reference: K,
              status: Z,
              selectedRows: Ht,
              selectedReferences: Kt
            }), window.upload.selectedRows = Ht, window.upload.selectedReferences = Kt;
          },
          onSelectAll: function(de, Z) {
            ue("allSelect", {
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
            ue("displayonpanel", {
              rowid: de,
              reference: tt,
              field: Z,
              value: ft
            }), window.isDataSaved = !1;
          },
          multiboxonly: !1,
          loadComplete: function(de) {
            Jn();
          }
        };
        return $t && (Ot.cellEdit = !0, Ot.cellsubmit = "clientArray", Ot.editurl = Mt.path + Mt.prefix, Ot.afterEditCell = window.grid.afterEditCell, Ot.beforeSaveCell = window.upload.select), Yt && (Ot.multiselect = !0, Ot.noCellSelection = !0, Ot.formatCell = function(de, Z, ft, K, tt) {
          return window.editrow = K, window.editcol = tt, ft;
        }), yt.filters && (Ot.postData = { filters: JSON.stringify(yt.filters) }), Ot;
      }
      function Jn(et) {
        const Yt = window.jQuery, Ot = St(), de = Object.keys(window.operationplanChanges || {});
        if (de.length > 0) {
          for (const K of de)
            if (Ot.includes(K))
              for (const tt of Object.keys(
                window.operationplanChanges[K]
              ))
                try {
                  const Ht = Yt("#grid").jqGrid("getGridParam", "selarrrow") || [];
                  let Kt = K;
                  const oe = Ht.find(
                    (we) => String(we) === String(K) || Yt("#grid").jqGrid(
                      "getCell",
                      we,
                      "operationplan__reference"
                    ) === K
                  );
                  oe && (Kt = oe), De(
                    Kt,
                    tt,
                    window.operationplanChanges[K][tt]
                  );
                } catch {
                }
        }
        Yt("#curerror").html(""), St().forEach(
          (K) => Yt("#grid").jqGrid("setSelection", K, !1)
        );
        const Z = St()[0];
        Z && Yt("#" + Z).length && Yt("#grid").closest(".ui-jqgrid-bdiv").scrollTop(Yt("#" + Z).position().top);
        const ft = St()[0];
        if (St().length === 1) {
          const K = Yt("#grid").getRowData(ft), tt = K.operationplan__reference ? K.operationplan__reference : ft;
          ue("displayonpanel", K), ue("singleSelect", {
            execute: "displayInfo",
            reference: tt,
            selectedRows: [ft],
            selectedReferences: [tt]
          });
        } else if (St().length > 1) {
          const K = [];
          for (const tt of St())
            K.push(Yt("#grid").getRowData(tt));
          ue("processAggregatedInfo", {
            selectiondata: K,
            colModel: Yt("#grid").jqGrid("getGridParam", "colModel")
          });
        } else
          ue("allSelect", {
            execute: "displayInfo",
            status: !1,
            selectedRows: []
          });
      }
      function wn() {
        const et = window.jQuery;
        et("#grid").jqGrid(Vn()), Qt.frozenColumns > 0 && et("#grid").jqGrid("setFrozenColumns"), $t && et("th").bindFirst("click", window.upload.validateSort), yt.filters && window.grid.getFilterGroup(
          et("#grid"),
          yt.filters,
          !0,
          et("#curfilter")
        ), et("#grid").jqGrid("setGridParam", { singleSelectClickMode: "selectonly" });
      }
      function Gt() {
        return window.kanban_card_template ? (window.kanban_card_template_promise = Promise.resolve(
          window.kanban_card_template
        ), window.kanban_card_template_promise) : (window.kanban_card_template_promise = fetch(
          `${re.prefix}/input/kanbancard.html/`,
          {
            credentials: "same-origin"
          }
        ).then((et) => et.ok ? et.text() : "").then((et) => {
          const Yt = et.replace(/\{%\s*verbatim\s*%\}/g, "").replace(/\{%\s*endverbatim\s*%\}/g, "");
          return window.kanban_card_template = Yt, Yt;
        }).catch(() => ""), window.kanban_card_template_promise);
      }
      async function Lt() {
        const et = window.jQuery;
        if (Le || !et) return;
        Le = !0;
        const Yt = ++z;
        wt(), await Gt(), le.value = "loading", be.value = null;
        try {
          await Promise.all(
            n(re).map((Ot) => i(Ot.src, Ot.module))
          );
        } catch (Ot) {
          if (Yt !== z) return;
          le.value = "error", be.value = Ot && Ot.message || String(Ot), Le = !1;
          return;
        }
        if (Yt === z) {
          try {
            await kd(vh, wh, {
              target: document.getElementById("app")
            });
          } catch (Ot) {
            if (Yt !== z) return;
            le.value = "error", be.value = Ot && Ot.message || "Detail panel failed to load", Le = !1;
            return;
          }
          if (Yt === z) {
            if (le.value = "ready", be.value = null, Ce(), wn(), window.preferences && window.preferences.height) {
              const Ot = Math.max(150, Math.floor(window.preferences.height));
              et("#content-main").css("height", Ot + "px"), _t.value = Ot, setTimeout(ke, 100);
            } else
              _t.value = Math.max(150, et("#content-main").height() || 220);
            Xe(), pt(
              Et === "table" ? "gridmode" : Et === "kanban" ? "kanbanmode" : "calendarmode"
            ), It(Et);
            try {
              const Ot = document.getElementById("resize-handle"), de = document.getElementById("content-main");
              if (Ot && de) {
                let Z = !1, ft = 0, K = 0;
                const tt = (oe) => {
                  if (!Z) return;
                  const we = Math.max(150, K + (oe.clientY - ft));
                  de.style.height = we + "px", _t.value = we, ke();
                }, Ht = () => {
                  Z && (Z = !1, typeof window.preferences < "u" && (window.preferences.height = Math.floor(
                    de.getBoundingClientRect().height
                  )), _t.value = Math.floor(
                    de.getBoundingClientRect().height
                  ), window.grid && typeof window.grid.saveColumnConfiguration == "function" && window.grid.saveColumnConfiguration(), window.removeEventListener("pointermove", tt), window.removeEventListener("pointerup", Ht));
                }, Kt = (oe) => {
                  Z = !0, ft = oe.clientY, K = de.getBoundingClientRect().height;
                  try {
                    oe.target.setPointerCapture(oe.pointerId);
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
            window.addEventListener("resize", mn);
          }
        }
      }
      function ae(et) {
        return String(et).startsWith("calendar");
      }
      function Xe() {
        const et = window.jQuery;
        et("#gridmode").off("click").on(
          "click",
          () => he("table", () => bt("table", "gridmode"))
        ), et("#kanbanmode").off("click").on(
          "click",
          () => he("kanban", () => bt("kanban", "kanbanmode"))
        ), et("#calendarmonth").off("click").on(
          "click",
          () => he(
            "calendarmonth",
            () => bt("calendarmonth", "calendarmode")
          )
        ), et("#calendarweek").off("click").on(
          "click",
          () => he(
            "calendarweek",
            () => bt("calendarweek", "calendarmode")
          )
        ), et("#calendarday").off("click").on(
          "click",
          () => he(
            "calendarday",
            () => bt("calendarday", "calendarmode")
          )
        ), et("#save").off("click").on("click", (Yt) => {
          Yt.stopImmediatePropagation(), Et === "kanban" ? ue("triggerSave", { execute: "triggerSave" }) : ae(Et) ? iS() && (et("#save i").removeClass("d-none").addClass("d-inline"), window.saveData(aS(), () => {
            Fp(), et("#save i").addClass("d-none"), et("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload"));
          })) : window.upload.save();
        }), et("#undo").off("click").on("click", () => {
          if (ae(Et)) {
            Fp(), et("#save, #undo").addClass("btn-primary").removeClass("btn-danger").prop("disabled", !0), window.dispatchEvent(new CustomEvent("spa-board-reload")), ue("triggerUndo", { execute: "undo" });
            return;
          }
          ue("triggerUndo", { execute: "undo" }), window.upload.undo();
        }), et("#actionsul li a, button#actions1").off("click").on("click", function(Yt) {
          let Ot = et(this).attr("name") || et(this).prop("name");
          Ot || (Ot = et(this).parent().attr("name") || et(this).parent().prop("name")), !Ot && et("#actions").length && (Ot = et("#actions").val()), (Et === "kanban" || String(Et).startsWith("calendar")) && Ot === "erp_incr_export" ? ue("triggerERPExport", { mode: Et }) : Ot && (ue("refreshStatus", {
            execute: "refreshStatus",
            status: Ot
          }), Et === "table" && (et("#actions1 span").text(et(this).text()), et("#actions").val(Ot), window.grid.runAction(Ot))), Yt.stopImmediatePropagation(), Yt.preventDefault();
        }), et("#zoomin").on("click", () => window.zoom && window.zoom(0.5)), et("#zoomout").on("click", () => window.zoom && window.zoom(2));
      }
      function mn() {
        const et = window.jQuery;
        if (Et === "kanban" || String(Et).startsWith("calendar")) {
          const Yt = et("#workarea").width() - et("#detailspanel").width() - et("#resize-handle").parent().width();
          et("#grid").setGridWidth(Yt), et("#kanban").css("width", Yt - 25);
        } else Et === "table" && et("#grid").setGridWidth(et("#content-main").width());
      }
      async function Ge() {
        const et = window.jQuery;
        if (++z, le.value = "idle", ie = [], !!et) {
          window.removeEventListener("resize", mn), clearTimeout($e);
          try {
            await kd(xh, kh, {}, 2e3);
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
          window.extraPreference && delete window.extraPreference, window.extraSearchUpdate && delete window.extraSearchUpdate, window.setHeights && delete window.setHeights, window.reportkey = void 0, Le = !1;
        }
      }
      return {
        init: Lt,
        destroy: Ge,
        mode: ce,
        editable: $t,
        getDirtyData: on,
        widgetStatus: le,
        widgetError: be,
        contentHeight: _t
      };
    }
    const d = e, h = N0(), m = Pi(), b = ye(0), v = jt(() => d.meta.report || {}), E = jt(() => d.meta.permissions || {}), C = jt(() => d.meta.actions || []), N = jt(
      () => !!(v.value.editable && E.value.haschangeperm)
    ), w = jt(() => h.path), F = s({
      meta: d.meta,
      origin: { path: d.origin, prefix: "", search: d.search },
      store: m,
      t: ve
    }), B = F.contentHeight, R = F.mode, V = F.widgetStatus, O = jt(
      () => String(R.value).startsWith("calendar")
    ), D = jt(() => R.value === "calendarweek" ? "week" : R.value === "calendarday" ? "day" : "month");
    Kn(
      () => Object.keys(Uo.dirty).length,
      (yt) => {
        const Mt = document.getElementById("save"), re = document.getElementById("undo");
        Mt && (yt > 0 ? (Mt.classList.remove("btn-primary"), Mt.classList.add("btn-danger"), Mt.disabled = !1, re && (re.classList.remove("btn-primary"), re.classList.add("btn-danger"), re.disabled = !1)) : (Mt.classList.add("btn-primary"), Mt.classList.remove("btn-danger"), Mt.disabled = !0, re && (re.classList.add("btn-primary"), re.classList.remove("btn-danger"), re.disabled = !0)));
      }
    );
    function Q() {
      b.value += 1;
    }
    function X(yt) {
      window.grid.showFieldList(yt.target);
    }
    function ct(yt) {
      window.grid.keyDownSearch(yt);
    }
    function gt() {
      window.grid.showFilter();
    }
    function J() {
      window.grid.resetFilter();
    }
    function Rt() {
      window.grid.showBucket();
    }
    function vt() {
      window.grid.showExport(!0, d.meta.scenario_permissions);
    }
    function At() {
      window.grid.showCustomize(!1);
    }
    function Ut() {
      F.init().catch(() => {
      });
    }
    function ee() {
      window.import_show("", void 0, !0);
    }
    function ne() {
      const yt = d.meta.model;
      yt && (window.location.href = `${m.prefix}/data/${yt.app_label}/${yt.model_name}/add/`);
    }
    function dt() {
      const yt = document.getElementById("app");
      yt ? yt.dispatchEvent(new CustomEvent("triggerCopy")) : window.grid.showCopy();
    }
    function ge() {
      const yt = d.meta.model, Mt = yt ? `${m.prefix}/data/${yt.app_label}/${yt.model_name}/` : "", re = document.getElementById("app");
      re ? re.dispatchEvent(new CustomEvent("triggerDelete", { detail: { url: Mt } })) : window.grid.showDelete(Mt);
    }
    return _o(async () => {
      await po(), await F.init(), window.addEventListener("spa-board-reload", Q);
    }), Wl(() => {
      window.removeEventListener("spa-board-reload", Q), F.destroy();
    }), (yt, Mt) => {
      const re = va("tooltip");
      return T(), A("div", null, [
        Ye(x(T0), { meta: e.meta }, {
          filter: ln(() => [
            Mt[3] || (Mt[3] = Wt(" ", -1)),
            v.value.filterable ? (T(), A("span", hO, [
              Mt[1] || (Mt[1] = y("span", { id: "curfilter" }, null, -1)),
              Mt[2] || (Mt[2] = Wt("   ", -1)),
              y("div", mO, [
                y("input", {
                  id: "addsearch",
                  class: "form-control ps-2 pe-2",
                  placeholder: x(ve)("Filter"),
                  role: "searchbox",
                  type: "text",
                  size: "15",
                  onInput: X,
                  onKeydown: ct
                }, null, 40, gO),
                Oe((T(), A("button", {
                  class: "input-group-text",
                  type: "button",
                  "data-bs-placement": "top",
                  "data-bs-offset": "0,5",
                  onClick: gt
                }, [...Mt[0] || (Mt[0] = [
                  y("i", { class: "fa fa-filter" }, null, -1)
                ])])), [
                  [re, x(ve)("Filter editor")]
                ])
              ]),
              Oe((T(), A("div", bO, [
                y("div", null, [
                  y("i", {
                    id: "resetfilter",
                    onClick: J,
                    class: "fa fa-times fs-6"
                  })
                ])
              ])), [
                [re, x(We)(x(ve)("clear filters"))]
              ])
            ])) : ut("", !0)
          ]),
          _: 1
        }, 8, ["meta"]),
        y("div", yO, [
          y("div", _O, [
            !e.meta.is_popup && v.value.editable && E.value.haschangeperm ? (T(), A(me, { key: 0 }, [
              Oe((T(), A("span", vO, [
                y("button", wO, [
                  Mt[4] || (Mt[4] = y("i", { class: "fa fa-spinner fa-spin d-none" }, null, -1)),
                  Wt(" " + j(x(We)(x(ve)("Save"))), 1)
                ])
              ])), [
                [re, x(We)(x(ve)("save changes"))]
              ]),
              Oe((T(), A("span", xO, [
                y("button", kO, j(x(We)(x(ve)("Undo"))), 1)
              ])), [
                [re, x(We)(x(ve)("undo changes"))]
              ]),
              C.value.length ? (T(), A(me, { key: 0 }, [
                C.value.length === 1 ? (T(), A(me, { key: 0 }, [
                  y("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: C.value[0].name
                  }, null, 8, EO),
                  y("button", {
                    class: "btn btn-primary me-1",
                    disabled: "",
                    id: "actions1",
                    name: C.value[0].name
                  }, j(x(We)(C.value[0].label)), 9, SO)
                ], 64)) : (T(), A(me, { key: 1 }, [
                  Mt[5] || (Mt[5] = y("input", {
                    type: "hidden",
                    name: "actions",
                    id: "actions",
                    value: ""
                  }, null, -1)),
                  y("div", CO, [
                    y("button", OO, [
                      y("span", null, j(x(We)(x(ve)("select action"))), 1)
                    ]),
                    y("ul", DO, [
                      (T(!0), A(me, null, Me(C.value, (xe) => (T(), A("li", {
                        key: xe.name
                      }, [
                        y("a", {
                          class: "dropdown-item",
                          name: xe.name
                        }, j(x(We)(xe.label)), 9, MO)
                      ]))), 128))
                    ])
                  ])
                ], 64))
              ], 64)) : ut("", !0)
            ], 64)) : ut("", !0)
          ]),
          y("div", RO, [
            y("div", TO, [
              Oe((T(), A("button", LO, [...Mt[6] || (Mt[6] = [
                y("span", {
                  class: "fa fa-table fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [re, x(We)(x(ve)("display table"))]
              ]),
              Oe((T(), A("button", AO, [...Mt[7] || (Mt[7] = [
                y("span", {
                  class: "fa fa-columns fa-lg",
                  style: { margin: "2px 0 3px 0" }
                }, null, -1)
              ])])), [
                [re, x(We)(x(ve)("display kanban cards"))]
              ]),
              Oe((T(), A("div", NO, [
                Mt[8] || (Mt[8] = y("button", {
                  type: "button",
                  id: "calendarmode",
                  name: "mode",
                  class: "btn btn-sm btn-primary dropdown-toggle",
                  "data-bs-toggle": "dropdown",
                  "aria-haspopup": "true",
                  "aria-expanded": "false"
                }, [
                  y("span", { class: "fa fa-calendar-o" }),
                  y("span", { class: "caret" })
                ], -1)),
                y("ul", PO, [
                  y("li", $O, [
                    y("a", IO, j(x(We)(x(ve)("month"))), 1)
                  ]),
                  y("li", FO, [
                    y("a", qO, j(x(We)(x(ve)("week"))), 1)
                  ]),
                  y("li", zO, [
                    y("a", jO, j(x(We)(x(ve)("day"))), 1)
                  ])
                ])
              ])), [
                [re, x(We)(x(ve)("display calendar"))]
              ])
            ]),
            E.value.hasaddperm ? Oe((T(), A("button", {
              key: 0,
              class: "btn btn-sm btn-primary me-1",
              onClick: ne,
              "data-bs-placement": "top"
            }, [...Mt[9] || (Mt[9] = [
              y("span", { class: "fa fa-plus" }, null, -1)
            ])])), [
              [re, x(ve)("Create new object")]
            ]) : ut("", !0),
            Oe((T(), A("span", UO, [
              E.value.hasaddperm && !e.meta.is_popup && v.value.canDuplicate ? (T(), A("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "copy_selected",
                onClick: dt,
                "data-bs-placement": "top"
              }, [...Mt[10] || (Mt[10] = [
                y("span", { class: "fa fa-copy" }, null, -1)
              ])])) : ut("", !0)
            ])), [
              [re, x(We)(x(ve)("Copy selected objects"))]
            ]),
            Oe((T(), A("span", BO, [
              E.value.hasdeleteperm && !e.meta.is_popup ? (T(), A("button", {
                key: 0,
                class: "btn btn-sm btn-primary me-1",
                disabled: "",
                id: "delete_selected",
                onClick: ge,
                "data-bs-placement": "top"
              }, [...Mt[11] || (Mt[11] = [
                y("span", { class: "fa fa-minus" }, null, -1)
              ])])) : ut("", !0)
            ])), [
              [re, x(We)(x(ve)("Delete selected objects"))]
            ]),
            v.value.hasTimeBuckets ? Oe((T(), A("button", {
              key: 1,
              class: "btn btn-sm btn-primary me-1",
              onClick: Rt,
              "data-bs-placement": "top",
              id: "bucketconfig"
            }, [...Mt[12] || (Mt[12] = [
              y("span", { class: "fa fa-clock-o" }, null, -1)
            ])])), [
              [re, x(We)(x(ve)("set time horizon"))]
            ]) : ut("", !0),
            Oe((T(), A("button", HO, [...Mt[13] || (Mt[13] = [
              y("span", { class: "fa fa-search-plus" }, null, -1)
            ])])), [
              [re, x(We)(x(ve)("Zoom in"))]
            ]),
            Oe((T(), A("button", VO, [...Mt[14] || (Mt[14] = [
              y("span", { class: "fa fa-search-minus" }, null, -1)
            ])])), [
              [re, x(We)(x(ve)("Zoom out"))]
            ]),
            E.value.hasaddperm ? Oe((T(), A("button", {
              key: 2,
              class: "btn btn-sm d-none d-md-inline-block btn-primary me-1",
              id: "csvimport",
              "data-bs-placement": "top",
              onClick: ee
            }, [...Mt[15] || (Mt[15] = [
              y("span", { class: "fa fa-arrow-up" }, null, -1)
            ])])), [
              [re, x(We)(x(ve)("Import CSV or Excel file"))]
            ]) : ut("", !0),
            Oe((T(), A("button", {
              class: "btn btn-sm btn-primary me-1",
              onClick: vt,
              "data-bs-placement": "top"
            }, [...Mt[16] || (Mt[16] = [
              y("span", { class: "fa fa-arrow-down" }, null, -1)
            ])])), [
              [re, x(We)(x(ve)("export as CSV or Excel file"))]
            ]),
            Oe((T(), A("button", {
              id: "customize",
              class: "btn btn-sm btn-primary",
              onClick: At,
              "data-bs-placement": "top"
            }, [...Mt[17] || (Mt[17] = [
              y("span", { class: "fa fa-wrench" }, null, -1)
            ])])), [
              [re, x(We)(x(ve)("customize"))]
            ])
          ])
        ]),
        y("div", null, [
          y("div", WO, [
            y("div", YO, [
              y("div", {
                id: "tablemode",
                class: Se({ "d-none": x(R) !== "table" })
              }, [...Mt[18] || (Mt[18] = [
                y("table", {
                  id: "grid",
                  class: "table table-striped",
                  style: { "background-color": "white" }
                }, null, -1),
                y("div", { id: "gridpager" }, null, -1)
              ])], 2),
              y("div", {
                id: "calendar",
                class: Se(["col-md-12", { "d-none": !O.value }])
              }, [
                O.value ? (T(), zn(fO, {
                  key: "cal-" + b.value,
                  height: x(B),
                  "report-path": w.value,
                  search: e.search,
                  "calendar-mode": D.value,
                  "anchor-date": e.meta.current_date,
                  "default-calendarmode": v.value.calendarmode,
                  "horizon-start": e.meta.report_startdate,
                  "horizon-end": e.meta.report_enddate,
                  editable: N.value,
                  store: x(m)
                }, null, 8, ["height", "report-path", "search", "calendar-mode", "anchor-date", "default-calendarmode", "horizon-start", "horizon-end", "editable", "store"])) : ut("", !0)
              ], 2),
              y("div", {
                id: "kanban",
                class: Se(["row", { "d-none": x(R) !== "kanban" }])
              }, null, 2)
            ])
          ]),
          Mt[19] || (Mt[19] = C0('<div class="row" style="text-align:center;"><div class="col"><span id="resize-handle" class="fa fa-bars handle" style="display:inline-block;touch-action:none;cursor:ns-resize;"></span></div></div><svg width="0" height="0"><defs id="gradients"></defs></svg>', 2))
        ]),
        y("div", GO, [
          x(V) === "loading" ? (T(), A("div", KO, [...Mt[20] || (Mt[20] = [
            y("div", {
              class: "spinner-border",
              role: "status",
              "aria-hidden": "true"
            }, null, -1)
          ])])) : x(V) === "error" ? (T(), A("div", XO, [
            Mt[21] || (Mt[21] = Wt(" Detail panel failed to load ", -1)),
            y("button", {
              class: "btn btn-sm btn-outline-secondary ms-2",
              type: "button",
              onClick: Ut
            }, " Retry ")
          ])) : ut("", !0),
          Mt[22] || (Mt[22] = y("div", { id: "app" }, null, -1))
        ]),
        Mt[23] || (Mt[23] = y("div", {
          id: "popup",
          class: "modal fade in",
          role: "dialog",
          style: { "z-index": "10000" }
        }, null, -1))
      ]);
    };
  }
}, JO = {
  key: 0,
  class: "text-center mt-5"
}, ZO = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, tD = {
  __name: "OperationPlanReportView",
  setup(e) {
    const { meta: n, loading: i, error: s, isNotFound: d, reload: h, origin: m, search: b } = Gl(["operationplan"]);
    return (v, E) => (T(), A("div", null, [
      x(i) ? (T(), A("div", JO, [...E[1] || (E[1] = [
        y("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : x(d) ? (T(), zn(x(Kl), { key: 1 })) : x(s) ? (T(), A("div", ZO, [
        Wt(j(x(ve)("Failed to load this report.")) + " ", 1),
        y("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: E[0] || (E[0] = Ee((...C) => x(h) && x(h)(...C), ["prevent"]))
        }, j(x(ve)("Retry")), 1)
      ])) : x(n) ? (T(), zn(QO, {
        key: 3,
        meta: x(n),
        origin: x(m),
        search: x(b)
      }, null, 8, ["meta", "origin", "search"])) : ut("", !0)
    ]));
  }
}, eD = { class: "row" }, nD = { class: "row" }, rD = { key: 0 }, oD = {
  class: "row mt-1 gy-3 align-items-center flex-wrap justify-content-evenly",
  style: { "max-width": "1400px" }
}, aD = { class: "col-auto d-flex align-items-center" }, iD = { class: "d-inline-block me-3" }, sD = ["disabled"], lD = { class: "d-inline-block me-2" }, uD = { class: "mt-1 help-block" }, cD = { class: "d-inline-block me-2" }, dD = { class: "mt-1 help-block" }, pD = { class: "d-inline-block me-2" }, fD = { class: "mt-1 help-block" }, hD = { class: "col-auto d-flex align-items-center" }, mD = ["id", "onUpdate:modelValue"], gD = { class: "mt-1 help-block" }, bD = { class: "col-auto d-flex align-items-center" }, yD = { class: "d-inline-block ms-2 me-2" }, _D = { class: "mt-1 help-block" }, vD = { class: "d-inline-block" }, wD = { class: "mt-1 help-block" }, xD = {
  __name: "CalendarDetailView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    function n({
      t: vt = (ne) => ne,
      onViewChange: At = null,
      d3: Ut = null,
      graph: ee = null
    } = {}) {
      let ne = [], dt = /* @__PURE__ */ new Date(), ge = /* @__PURE__ */ new Date(), yt = /* @__PURE__ */ new Date(), Mt = /* @__PURE__ */ new Date(), re = 0, xe = 0, Et = null, ce = null, qt = null, fe = null, Re = null, $e = null, Le = null, le = null, be = null;
      function _t(U) {
        var It, ie, ue;
        const pt = U === "focus" ? le : be;
        if (pt) {
          if (pt.nodeType === 1) {
            if ((It = pt.matches) != null && It.call(
              pt,
              "#focusgraph,#contextgraph,[data-d3-focus],[data-d3-context]"
            ))
              return pt;
            const Ce = U === "focus" ? "#focusgraph,[data-d3-focus]" : "#contextgraph,[data-d3-context]", he = (ie = pt.querySelector) == null ? void 0 : ie.call(pt, Ce);
            return he || pt;
          }
          if (typeof pt == "object" && ((ue = pt.el) == null ? void 0 : ue.nodeType) === 1) return pt.el;
        }
        return typeof document < "u" ? document.getElementById(
          U === "focus" ? "focusgraph" : "contextgraph"
        ) : null;
      }
      const z = () => _t("context"), ot = () => _t("focus"), at = (U) => U ? U.clientWidth : 0, Ft = (U) => U ? U.clientHeight : 0, te = (U) => {
        U && (U.innerHTML = "");
      };
      function Qt() {
        for (const U of ne)
          U[0] = new Date(U[0]), U[1] = new Date(U[1]), Et || (Et = U[0]), ce = U[1], U[3] < re && (re = U[3]), U[3] > xe && (xe = U[3]), U[5] < re && (re = U[5]), U[5] > xe && (xe = U[5]);
      }
      function Bt() {
        At && At(yt, Mt);
      }
      function $t() {
        const U = Ut;
        if (!U || !U.scale || typeof U.scale.linear != "function") return;
        const pt = z(), It = at(pt), ie = Ft(pt);
        te(pt);
        const ue = U.select(pt).append("svg").attr("width", It).attr("height", ie), Ce = U.scale.linear().rangeRound([50, It]).domain([Et, ce]), he = U.scale.linear().rangeRound([0, ie]).domain([xe, re]), bt = [];
        let St = null, De = 0;
        for (const Ie of ne) {
          St === null && (bt.push([Ce(yt), he(0)]), St = he(Ie[5]), bt.push([Ce(yt), St]));
          const on = Ce(Ie[1]);
          bt.push([on, St !== null ? St : he(re)]), St = he(Ie[3]), bt.push([on, St]), De = on;
        }
        bt.push([De, he(0)]), bt.push([Ce(dt), he(0)]);
        const ke = U.svg.line().x((Ie) => Ie[0]).y((Ie) => Ie[1]);
        ue.append("svg:path").attr("stroke", "var(--frepple-color-inventory, #8BBA00)").attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("stroke-width", 0).attr("d", ke(bt)), qt = U.svg.brush().x(Ce).extent([yt, Mt]).on("brush", function() {
          if (qt.empty())
            yt = new Date(dt.getTime()), Mt = new Date(ge.getTime());
          else {
            const Ie = qt.extent();
            yt = new Date(Ie[0]), Mt = new Date(Ie[1]);
          }
          Bt(), wt();
        });
        const Ne = ue.append("g").call(qt);
        Ne.selectAll(".extent").attr("x", Ce(yt)).attr("width", Ce(Mt) - Ce(yt)).attr("y", ie / 4).attr("fill", "gray").attr("opacity", 0.4).attr("height", ie / 2), Ne.selectAll(".resize").append("rect").attr("width", 4).attr("fill", "gray").attr("transform", "translate(-2," + ie / 4 + ")").attr("rx", 2).attr("ry", 2).attr("height", ie / 2);
      }
      function wt(U = null) {
        const pt = Ut;
        if (!pt || !pt.scale || typeof pt.scale.linear != "function") return;
        const It = ot(), ie = at(It), ue = Ft(It), Ce = ee;
        let he = U;
        if (!he && typeof window < "u" && window.jQuery)
          try {
            he = window.jQuery("#grid").jqGrid("getGridParam", "selarrrow") || [];
          } catch {
            he = [];
          }
        he = he || [], te(It);
        const bt = pt.select(It).append("svg").attr("width", ie).attr("height", ue).append("g").attr("transform", "translate(50,10)");
        bt.append("defs").append("clipPath").attr("id", "clip").append("rect").attr("width", ie - 50).attr("height", ue);
        const St = pt.scale.linear().rangeRound([0, ie - 50]).domain([yt, Mt]), De = pt.scale.linear().rangeRound([0, ue - 30]).domain([xe, re]), ke = [];
        let Ne = null, Ie = 0;
        for (const Lt of ne) {
          const ae = St(Lt[1]);
          Ne === null && (ke.push([St(yt), De(0)]), Ne = De(Lt[5]), ke.push([St(yt), Ne])), ke.push([ae, Ne !== null ? Ne : De(re)]), Ne = De(Lt[3]), ke.push([ae, Ne]), Ie = ae;
        }
        ke.push([Ie, De(0)]), ke.push([St(yt), De(0)]);
        const on = pt.svg.line().x((Lt) => Lt[0]).y((Lt) => Lt[1]);
        bt.append("svg:path").attr("stroke", "#E68BBA00").attr("stroke-width", 0).attr("fill", "var(--frepple-color-inventory, #8BBA00)").attr("clip-path", "url(#clip)").attr("d", on(ke)), bt.selectAll("g").data(ne).enter().append("rect").filter((Lt) => Lt[1] >= yt && Lt[0] <= Mt).attr("x", (Lt) => St(Lt[0])).attr("width", (Lt) => St(Lt[1]) - St(Lt[0])).attr("y", 0).attr("fill", "black").attr("height", ue - 20).attr("opacity", (Lt) => he.includes("" + Lt[4]) ? 0.2 : 0).attr("clip-path", "url(#clip)").on("mouseenter", function(Lt) {
          if (typeof window < "u" && window.jQuery)
            try {
              window.jQuery("#grid").jqGrid("resetSelection"), Lt[4] && window.jQuery("#grid").jqGrid("setSelection", Lt[4], !1);
            } catch {
            }
          const ae = typeof window < "u" && window.gettext || ((Yt) => Yt), Xe = typeof window < "u" ? window.datetimeformat : void 0, mn = typeof window < "u" ? window.moment : null, Ge = (Yt) => mn ? mn(Yt).format(Xe) : String(Yt), et = typeof window < "u" && window.interpolate || ((Yt, Ot) => Ot.reduce((de, Z) => de.replace("%s", Z), Yt));
          Lt[4] ? Ce && Ce.showTooltip(
            et(
              ae(
                "Between %s<br>and %s<br>the entry %s<br>sets value %s"
              ),
              [Ge(Lt[0]), Ge(Lt[1]), Lt[4], Lt[5]]
            )
          ) : Ce && Ce.showTooltip(
            et(
              ae("Between %s<br>and %s<br>the default value %s is set"),
              [Ge(Lt[0]), Ge(Lt[1]), Lt[5]]
            )
          );
        }).on("mouseleave", () => Ce && Ce.hideTooltip()).on("mousemove", () => Ce && Ce.moveTooltip());
        const Qn = pt.svg.axis().scale(De).orient("left").ticks(4).tickFormat(pt.format("s"));
        bt.append("g").attr("class", "y axis").call(Qn);
        const Vn = [], Jn = Math.max((Mt - yt) / 10, 864e5);
        let wn = new Date(yt.getTime() + 864e5);
        for (; wn < Mt; )
          wn = new Date(wn.getFullYear(), wn.getMonth(), wn.getDate()), Vn.push(wn), wn = new Date(wn.getTime() + Jn);
        const Gt = pt.svg.axis().scale(St).orient("bottom").tickValues(Vn).tickFormat((Lt) => {
          const ae = typeof window < "u" ? window.moment : null;
          return ae ? ae(new Date(Lt)).format(
            typeof window < "u" ? window.dateformat : void 0
          ) : new Date(Lt).toLocaleDateString();
        });
        bt.append("g").attr("class", "x axis").attr("transform", "translate(0," + (ue - 30) + ")").call(Gt), fe = pt.behavior.zoom().x(St).on("zoom", function() {
          const Lt = $e.getTime() - Re.getTime(), ae = Lt / pt.event.scale - Lt, Xe = 0;
          yt = new Date(
            Re.getTime() - ae / 2 + Xe
          ), Mt = new Date(
            $e.getTime() + ae / 2 + Xe
          ), yt < dt && (yt = new Date(dt.getTime())), Mt > ge && (Mt = new Date(ge.getTime())), qt.extent([yt, Mt]), Bt(), $t(), wt();
        }).on("zoomstart", function() {
          Re = new Date(yt.getTime()), $e = new Date(Mt.getTime());
        }), bt.call(fe);
      }
      function W() {
        $t(), wt();
      }
      return {
        // Vue-idiomatic mount: D3Chart passes the container element (or an object
        // { focus, context }). Classic pages keep calling init() with globals.
        mount(U, pt = null, It = null) {
          var ue, Ce;
          const ie = It || pt;
          if (U && (U.nodeType === 1 ? (le = ((ue = U.querySelector) == null ? void 0 : ue.call(U, "[data-d3-focus],#focusgraph")) || U, be = ((Ce = U.querySelector) == null ? void 0 : Ce.call(U, "[data-d3-context],#contextgraph")) || U, le === be && U.childElementCount > 1 && (le = U.children[0], be = U.children[1] || U)) : typeof U == "object" && (U.focus && (le = U.focus), U.context && (be = U.context), U.focusEl && (le = U.focusEl), U.contextEl && (be = U.contextEl))), ie && typeof ie == "object" && (ie.focus && (le = ie.focus), ie.context && (be = ie.context), ie.events)) {
            this.setEvents(ie.events);
            return;
          }
          if (pt && pt.events) {
            this.setEvents(pt.events);
            return;
          }
          W();
        },
        update(U) {
          U && U.events ? this.setEvents(U.events) : W();
        },
        init(U, pt, It) {
          ne = U || [], dt = pt, ge = It, yt = new Date(dt.getTime()), Mt = new Date((dt.getTime() + ge.getTime()) / 2), re = 0, xe = 0, Et = null, ce = null, Qt(), W(), Bt(), Le = () => W();
          try {
            typeof window < "u" && window.jQuery ? window.jQuery(window).resize(Le) : typeof window < "u" && window.addEventListener("resize", Le);
          } catch {
          }
        },
        drawFocus: wt,
        /** Replace the timeline after the data changed, keeping the view range. */
        setEvents(U) {
          ne = U || [], re = 0, xe = 0, Et = null, ce = null, Qt(), W();
        },
        destroy(U = null) {
          if (Le) {
            try {
              typeof window < "u" && window.jQuery ? window.jQuery(window).off("resize", Le) : window.removeEventListener("resize", Le);
            } catch {
            }
            Le = null;
          }
          try {
            _i(U || le), _i(U || be), U || (_i(
              typeof document < "u" ? document.getElementById("focusgraph") : null
            ), _i(
              typeof document < "u" ? document.getElementById("contextgraph") : null
            ));
          } catch {
          }
          le = null, be = null;
        }
      };
    }
    const i = e, s = Pi(), d = ye(null), h = ye(null), m = ye(null), b = jt(
      () => !!(i.meta.permissions && i.meta.permissions.hasaddperm)
    ), v = [
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
      "sunday"
    ], E = ye(v.map(() => !0)), C = ye(""), N = ye(""), w = ye(""), F = ye("00:00:00"), B = ye("23:59:59");
    function R(vt, At) {
      if (!vt) return At;
      const Ut = new Date(typeof vt == "string" ? vt.replace(" ", "T") : vt);
      return isNaN(Ut.getTime()) ? At : Ut;
    }
    function V(vt) {
      const At = (Ut) => ("0" + Ut).slice(-2);
      return `${vt.getFullYear()}-${At(vt.getMonth() + 1)}-${At(vt.getDate())}T00:00`;
    }
    function O(vt, At) {
      C.value = V(vt), N.value = V(At);
    }
    function D() {
      return {
        events: (i.meta.extra || {}).events || [],
        horizonStart: R(i.meta.report_startdate, /* @__PURE__ */ new Date()),
        horizonEnd: R(i.meta.report_enddate, /* @__PURE__ */ new Date())
      };
    }
    const { renderer: Q, mount: X } = L0({
      el: d,
      autoResize: !1,
      enabled: !1,
      factory: ({ d3: vt, graph: At }) => n({
        t: ve,
        onViewChange: O,
        d3: vt,
        graph: At
      }),
      mountArgs: () => ({
        focus: h.value,
        context: m.value
      }),
      prepare: (vt) => {
        const At = D();
        vt.init(At.events, At.horizonStart, At.horizonEnd);
      }
    });
    function ct() {
      X();
    }
    function gt() {
      var vt;
      (vt = Q.value) == null || vt.drawFocus();
    }
    async function J() {
      try {
        const vt = s.prefix || "", At = vt && i.origin.startsWith(vt) ? i.origin.slice(vt.length) : i.origin, Ut = await Ed(`${At}?format=events`, {}, s);
        Q.value && Ut && Ut.events && Q.value.setEvents(Ut.events);
      } catch (vt) {
        console.error("Failed to refresh calendar events", vt);
      }
      window.jQuery && window.jQuery("#grid").trigger("reloadGrid");
    }
    async function Rt() {
      if (!Q.value) return;
      const vt = i.meta.extra || {}, At = [
        {
          calendar: vt.calendar,
          startdate: C.value,
          enddate: N.value,
          value: w.value,
          priority: vt.minpriority,
          monday: E.value[0],
          tuesday: E.value[1],
          wednesday: E.value[2],
          thursday: E.value[3],
          friday: E.value[4],
          saturday: E.value[5],
          sunday: E.value[6],
          starttime: F.value,
          endtime: B.value
        }
      ];
      try {
        await Ed(
          "/api/input/calendarbucket/",
          {
            method: "POST",
            body: JSON.stringify(At),
            headers: { "Content-Type": "application/json" }
          },
          s
        ), await J();
      } catch (Ut) {
        console.error("Failed to add calendar bucket", Ut);
      }
    }
    return (vt, At) => (T(), zn(x(Hp), {
      meta: e.meta,
      origin: e.origin,
      search: e.search,
      "save-callback": J,
      onGridReady: ct,
      onRowSelected: gt
    }, {
      "before-table": ln(() => [
        y("div", {
          ref_key: "chartHostEl",
          ref: d
        }, [
          y("div", eD, [
            y("div", {
              ref_key: "focusGraphEl",
              ref: h,
              "data-d3-focus": "",
              id: "focusgraph",
              style: { clear: "both", height: "210px", padding: "10px" }
            }, null, 512)
          ]),
          y("div", nD, [
            y("div", {
              ref_key: "contextGraphEl",
              ref: m,
              "data-d3-context": "",
              id: "contextgraph",
              style: { clear: "both", height: "50px", padding: "10px" }
            }, null, 512)
          ])
        ], 512),
        b.value ? (T(), A("form", rD, [
          y("div", oD, [
            y("div", aD, [
              y("div", iD, [
                y("button", {
                  type: "button",
                  class: "btn btn-primary d-block",
                  id: "add_button",
                  disabled: !w.value,
                  onClick: Rt
                }, j(x(We)(x(ve)("Add"))), 9, sD)
              ]),
              y("div", lD, [
                Oe(y("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_start_date",
                  "onUpdate:modelValue": At[0] || (At[0] = (Ut) => C.value = Ut)
                }, null, 512), [
                  [nr, C.value]
                ]),
                y("div", uD, j(x(We)(x(ve)("start date"))), 1)
              ]),
              y("div", cD, [
                Oe(y("input", {
                  type: "datetime-local",
                  class: "form-control w-auto",
                  id: "add_end_date",
                  "onUpdate:modelValue": At[1] || (At[1] = (Ut) => N.value = Ut)
                }, null, 512), [
                  [nr, N.value]
                ]),
                y("div", dD, j(x(We)(x(ve)("end date"))), 1)
              ]),
              y("div", pD, [
                Oe(y("input", {
                  type: "number",
                  style: { width: "6em" },
                  class: "form-control d-inline",
                  id: "add_value",
                  "onUpdate:modelValue": At[2] || (At[2] = (Ut) => w.value = Ut)
                }, null, 512), [
                  [nr, w.value]
                ]),
                y("div", fD, j(x(We)(x(ve)("value"))), 1)
              ])
            ]),
            y("div", hD, [
              (T(), A(me, null, Me(v, (Ut, ee) => y("div", {
                key: Ut,
                class: "d-inline-block",
                style: { "text-align": "center" }
              }, [
                Oe(y("input", {
                  class: "form-check-input",
                  type: "checkbox",
                  id: "add_" + Ut,
                  "onUpdate:modelValue": (ne) => E.value[ee] = ne
                }, null, 8, mD), [
                  [O0, E.value[ee]]
                ]),
                y("div", gD, "  " + j(x(We)(x(ve)(Ut))) + "  ", 1)
              ])), 64))
            ]),
            y("div", bD, [
              y("div", yD, [
                Oe(y("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_start_time",
                  "onUpdate:modelValue": At[3] || (At[3] = (Ut) => F.value = Ut)
                }, null, 512), [
                  [nr, F.value]
                ]),
                y("div", _D, j(x(We)(x(ve)("start time"))), 1)
              ]),
              y("div", vD, [
                Oe(y("input", {
                  type: "time",
                  class: "form-control",
                  id: "add_end_time",
                  "onUpdate:modelValue": At[4] || (At[4] = (Ut) => B.value = Ut)
                }, null, 512), [
                  [nr, B.value]
                ]),
                y("div", wD, j(x(We)(x(ve)("end time"))), 1)
              ])
            ])
          ])
        ])) : ut("", !0)
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
}, kD = {
  key: 0,
  class: "text-center mt-5"
}, ED = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, SD = {
  __name: "CalendarDetailReportView",
  setup(e) {
    const { meta: n, loading: i, error: s, isNotFound: d, reload: h, origin: m, search: b } = Gl(["calendardetail"]);
    return (v, E) => (T(), A("div", null, [
      x(i) ? (T(), A("div", kD, [...E[1] || (E[1] = [
        y("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : x(d) ? (T(), zn(x(Kl), { key: 1 })) : x(s) ? (T(), A("div", ED, [
        Wt(j(x(ve)("Failed to load this report.")) + " ", 1),
        y("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: E[0] || (E[0] = Ee((...C) => x(h) && x(h)(...C), ["prevent"]))
        }, j(x(ve)("Retry")), 1)
      ])) : x(n) ? (T(), zn(xD, {
        key: 3,
        meta: x(n),
        origin: x(m),
        search: x(b)
      }, null, 8, ["meta", "origin", "search"])) : ut("", !0)
    ]));
  }
}, CD = { style: { "text-align": "center" } }, kl = 150, OD = {
  __name: "PathView",
  props: {
    meta: { type: Object, required: !0 },
    origin: { type: String, required: !0 },
    search: { type: String, default: "" }
  },
  setup(e) {
    const n = ye(null);
    function i() {
      return typeof window > "u" ? 345 : Math.max(kl, Math.min(345, window.innerHeight - 340));
    }
    function s() {
      return typeof window > "u" ? 1 / 0 : Math.max(kl, window.innerHeight - 150);
    }
    const d = ye(i());
    let h = !1, m = 0, b = 0;
    function v(w) {
      h = !0, m = w.clientY, b = d.value;
      try {
        w.target.setPointerCapture(w.pointerId);
      } catch {
      }
      w.preventDefault();
    }
    function E(w) {
      if (!h) return;
      const F = b + (w.clientY - m);
      d.value = Math.max(kl, Math.min(s(), F));
    }
    function C() {
      h = !1;
    }
    function N() {
      d.value > s() && (d.value = s());
    }
    return _o(() => {
      window.addEventListener("pointermove", E), window.addEventListener("pointerup", C), window.addEventListener("resize", N);
    }), Wl(() => {
      window.removeEventListener("pointermove", E), window.removeEventListener("pointerup", C), window.removeEventListener("resize", N);
    }), (w, F) => (T(), zn(x(Hp), {
      meta: e.meta,
      origin: e.origin,
      search: e.search
    }, {
      "before-table": ln(() => [
        y("div", {
          ref_key: "graphHost",
          ref: n,
          "data-d3-path": "",
          id: "svggraph",
          style: _r({
            clear: "both",
            height: d.value + "px",
            overflow: "hidden"
          })
        }, null, 4),
        y("div", CD, [
          y("span", {
            id: "graph-resize-handle",
            class: "fa fa-bars handle",
            style: { "touch-action": "none" },
            onPointerdown: v
          }, null, 32)
        ]),
        F[0] || (F[0] = y("div", {
          id: "buffer-tooltip",
          class: "card p-2"
        }, null, -1))
      ]),
      _: 1
    }, 8, ["meta", "origin", "search"]));
  }
};
function DD(e) {
  const n = e || (typeof document < "u" ? document : null);
  if (!(!n || typeof n.querySelectorAll != "function"))
    try {
      n.querySelectorAll("svg").forEach((i) => i.remove());
    } catch {
    }
}
const MD = {
  key: 0,
  class: "text-center mt-5"
}, RD = {
  key: 2,
  class: "alert alert-danger m-3",
  role: "alert"
}, TD = {
  __name: "PathReportView",
  setup(e) {
    function n({
      prefix: E = "",
      t: C = (w) => w,
      d3: N = null
    } = {}) {
      let w = [], F = [], B = {}, R = {}, V = {}, O = {}, D = 0, Q = 0, X = 150, ct = null, gt = null, J = null, Rt = null, vt = null, At = null, Ut = null, ee = null, ne = { translate: [0, 0], scale: 1 }, dt = null, ge = null, yt = null, Mt = null, re = !1;
      const xe = {}, Et = {}, ce = {};
      let qt = null;
      function fe() {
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
      const Re = () => {
        var Z, ft;
        if (qt) {
          if ((Z = qt.matches) != null && Z.call(qt, "#svggraph,[data-d3-single]")) return qt;
          const K = (ft = qt.querySelector) == null ? void 0 : ft.call(qt, "#svggraph,[data-d3-path]");
          return K || qt;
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
      function Le(Z) {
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
      function le(Z) {
        if (Z === void 0 || Z === "") return "";
        let ft = "";
        for (const K in Z) {
          const tt = Array.isArray(Z[K]) ? Z[K][0] : Z[K];
          ft += tt + `<a href="${E}/detail/input/resource/` + window.admin_escape(String(tt)) + `/" onclick='event.stopPropagation()'><span class='ps-2 fa fa-caret-right'></span></a><br>`;
        }
        return ft;
      }
      function be(Z) {
        return Z.type === "resource" ? "resource" : Z.type === "buffer" ? "buffer" : "operation";
      }
      function _t() {
        return typeof document > "u" ? null : document.getElementById("buffer-tooltip");
      }
      function z(Z) {
        if (!Z || !Z.operation || typeof document > "u")
          return "";
        const ft = document.createElement("div");
        return ft.innerHTML = Z.operation, (ft.textContent || "").trim();
      }
      function ot() {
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
      function at() {
        const Z = typeof window < "u" ? window.jQuery : null;
        Z && Z("#grid").find(".table-success").removeClass("table-success");
      }
      function Ft(Z) {
        const { jq: ft, grid: K, ids: tt } = ot();
        if (!ft || !K) return;
        let Ht = null;
        for (const Cn of tt) {
          const je = z(K.jqGrid("getRowData", Cn));
          if (je && Z.indexOf(je) >= 0) {
            const dn = K.find("#" + ft.escapeSelector(String(Cn)));
            dn.addClass("table-success"), Ht || (Ht = dn);
          }
        }
        if (!Ht) return;
        const Kt = Ht.closest(".ui-jqgrid-bdiv");
        if (!Kt.length) return;
        const oe = Ht[0].offsetTop, we = Kt.scrollTop(), Qe = Kt.height(), cn = Ht.outerHeight();
        (oe < we || oe + cn > we + Qe) && Kt.stop().animate({ scrollTop: oe - Qe / 2 + cn / 2 }, 200);
      }
      function te(Z) {
        const ft = _t();
        ft && (ft.textContent = Z.tooltip ? Z.tooltip.join(`
`) : Z.name, ft.style.display = "block"), Ft(Z.operationNames || [Z.name]);
      }
      function Qt() {
        const Z = _t(), ft = typeof window < "u" ? window.jQuery : null, K = N.event;
        if (!Z || !ft || !K) return;
        const tt = ft(Z).outerWidth(), Ht = ft(Z).outerHeight();
        let Kt = K.clientX + 10, oe = K.clientY - 32;
        Kt + tt > window.innerWidth && (Kt = K.clientX - tt - 10), oe + Ht > window.innerHeight && (oe = K.clientY - Ht - 8), oe < 0 && (oe = K.clientY + 16), Z.style.left = Kt + "px", Z.style.top = oe + "px";
      }
      function Bt() {
        const Z = _t();
        Z && (Z.style.display = "none"), at();
      }
      function $t(Z) {
        if (!ct || !Ut) return;
        const ft = ct.attr("viewBox");
        if (!ft) return;
        const [K, tt, Ht, Kt] = ft.split(/[\s,]+/).map(Number), oe = ne.scale || 1, [we, Qe] = ne.translate || [0, 0], cn = Z.x * oe + we, Cn = Z.y * oe + Qe, je = 60;
        if (cn > K + je && cn < K + Ht - je && Cn > tt + je && Cn < tt + Kt - je)
          return;
        const dn = K + Ht / 2 - Z.x * oe, On = tt + Kt / 2 - Z.y * oe;
        Ut.translate([dn, On]), ne = { translate: [dn, On], scale: oe };
        const Yr = "translate(" + dn + "," + On + ") scale(" + oe + ")";
        for (const Gr of [gt, ee])
          Gr && Gr.transition().duration(300).attr("transform", Yr);
      }
      function wt(Z, ft) {
        J && J.each(function(K) {
          if (!K || !(K.id === Z.id || K.operationNames && K.operationNames.indexOf(ft) >= 0)) return;
          const Ht = N.select(this);
          this.style.setProperty(
            "--node-translate",
            Ht.attr("transform") || "translate(0,0)"
          ), Ht.classed("path-node-highlight", !0);
        });
      }
      function W() {
        J && N.selectAll("g.path-node-highlight").classed("path-node-highlight", !1);
      }
      function U(Z) {
        const ft = typeof window < "u" ? window.jQuery : null;
        if (!ft) return;
        const K = ft("#grid").jqGrid("getRowData", ft(Z).attr("id")), tt = z(K);
        if (!tt || !(tt in B)) return;
        const Ht = w[B[tt]];
        Ht && ($t(Ht), wt(Ht, tt));
      }
      function pt(Z) {
        const ft = Z.currentTarget;
        yt && clearTimeout(yt), Mt = ft, yt = setTimeout(() => {
          yt = null, Mt === ft && U(ft);
        }, 1e3);
      }
      function It() {
        yt && (clearTimeout(yt), yt = null), Mt = null, W();
      }
      function ie() {
        const Z = typeof window < "u" ? window.jQuery : null;
        !Z || re || (Z(document).on("mouseenter.pathRenderer", "#grid tr.jqgrow", pt), Z(document).on("mouseleave.pathRenderer", "#grid tr.jqgrow", It), re = !0);
      }
      function ue() {
        const Z = typeof window < "u" ? window.jQuery : null;
        !Z || !re || (Z(document).off("mouseenter.pathRenderer", "#grid tr.jqgrow"), Z(document).off("mouseleave.pathRenderer", "#grid tr.jqgrow"), re = !1);
      }
      function Ce() {
        const Z = Re();
        if (!Z) return null;
        const ft = typeof getComputedStyle == "function" ? getComputedStyle(Z) : null, K = ft ? (parseFloat(ft.paddingLeft) || 0) + (parseFloat(ft.paddingRight) || 0) : 0, tt = ft ? (parseFloat(ft.paddingTop) || 0) + (parseFloat(ft.paddingBottom) || 0) : 0;
        return {
          el: Z,
          width: Math.max(200, (Z.clientWidth || 800) - K),
          height: Math.max(150, (Z.clientHeight || 400) - tt)
        };
      }
      function he(Z) {
        let ft = Z.halfW || 52, K = Z.halfH || 14;
        return (Z.type === "routing" || Z.type === "alternate" || Z.type === "split") && Z.numsuboperations > 0 && (Z.type === "alternate" || Z.type === "split" ? K = 13 * (2 + Z.numsuboperations) : K = 13 * 1.4), [ft, K];
      }
      function bt() {
        if (!ct) return;
        const Z = Ce();
        if (!Z) return;
        let ft = 1 / 0, K = -1 / 0, tt = 1 / 0, Ht = -1 / 0;
        for (const je of w) {
          if (!ce[je.id]) continue;
          const [dn, On] = he(je);
          je.x - dn < ft && (ft = je.x - dn), je.x + dn > K && (K = je.x + dn), je.y - On < tt && (tt = je.y - On), je.y + On > Ht && (Ht = je.y + On);
        }
        if (!isFinite(ft) || !isFinite(tt)) return;
        tt -= 50;
        const Kt = 40;
        let oe = ft - Kt, we = tt - Kt, Qe = K - ft + 2 * Kt, cn = Ht - tt + 2 * Kt;
        const Cn = Z.width / Z.height;
        if (Qe / cn < Cn) {
          const je = cn * Cn;
          oe -= (je - Qe) / 2, Qe = je;
        } else {
          const je = Qe / Cn;
          we -= (je - cn) / 2, cn = je;
        }
        ct.attr("width", Z.width).attr("height", Z.height).attr("viewBox", oe + " " + we + " " + Qe + " " + cn), Z.el.scrollTop = 0, Z.el.scrollLeft = 0;
      }
      function St() {
        if (!ct) return;
        const Z = Ce();
        Z && (ct.attr("width", Z.width), bt());
      }
      function De() {
        if (ge && (clearTimeout(ge), ge = null), !!dt) {
          try {
            dt.disconnect();
          } catch {
          }
          dt = null;
        }
      }
      function ke() {
        De();
        const Z = Re();
        !Z || typeof ResizeObserver > "u" || (dt = new ResizeObserver(() => {
          ge && clearTimeout(ge), ge = setTimeout(() => {
            ge = null, St();
          }, 120);
        }), dt.observe(Z));
      }
      function Ne(Z, ft) {
        const K = {}, tt = [Z];
        for (K[Z] = !0; tt.length; ) {
          const Ht = tt.pop();
          for (const Kt of F) {
            const oe = Kt.source.id, we = Kt.target.id;
            let Qe = -1;
            ft ? we === Ht && (Qe = oe) : oe === Ht && (Qe = we), Qe >= 0 && !K[Qe] && (K[Qe] = !0, tt.push(Qe));
          }
        }
        return K;
      }
      function Ie(Z) {
        const ft = {};
        for (const K of w) K.level === Z && (ft[K.id] = !0);
        return ft;
      }
      function on(Z, ft) {
        let K = !0;
        for (; K; ) {
          K = !1;
          for (const tt of w) {
            if (!Z[tt.id] || tt.parent < 0) continue;
            const Ht = w[tt.parent];
            if (!(!Ht || Ht.type !== "routing")) {
              Z[Ht.id] || (Z[Ht.id] = !0, K = !0);
              for (const Kt of w)
                if (Kt.parent === Ht.id) {
                  Z[Kt.id] || (Z[Kt.id] = !0, K = !0);
                  const oe = Ne(Kt.id, ft);
                  for (const we in oe)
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
          for (const tt of w) {
            if (!Z[tt.id] || tt.parent < 0) continue;
            const Ht = w[tt.parent];
            if (!Ht || Ht.type !== "routing") continue;
            const Kt = Ne(tt.id, !0);
            for (const oe in Kt) {
              const we = w[parseInt(oe)];
              we && we.type === "buffer" && !ft[oe] && !Z[oe] && (Z[oe] = !0, K = !0);
            }
          }
        }
        return Z;
      }
      function Vn(Z, ft) {
        let K = !0;
        for (; K; ) {
          K = !1;
          for (const tt of w) {
            if (!Z[tt.id] || !$e(tt)) continue;
            const Ht = Ne(tt.id, !0);
            for (const Kt in Ht)
              !ft[Kt] && !Z[Kt] && (Z[Kt] = !0, K = !0);
          }
        }
        return Z;
      }
      function Jn(Z, ft) {
        for (const K of w) {
          if (K.type !== "resource" || ft && ft[K.id]) continue;
          let tt = !0, Ht = !1;
          for (const Kt of F)
            if (Kt.type === "load" && Kt.target.id === K.id && (Ht = !0, !Z[Kt.source.id])) {
              tt = !1;
              break;
            }
          Ht && tt && (Z[K.id] = !0);
        }
        return Z;
      }
      function wn(Z, ft) {
        let K = !0;
        for (; K; ) {
          K = !1;
          for (const tt of w) {
            if (Z[tt.id] || ft && ft[tt.id] || !$e(tt)) continue;
            let Ht = !1, Kt = !0;
            for (const oe of F) {
              if (oe.type !== "flow") continue;
              let we = null;
              if (oe.source.id === tt.id && oe.target.type === "buffer" ? we = oe.target : oe.target.id === tt.id && oe.source.type === "buffer" && (we = oe.source), !!we && (Ht = !0, !Z[we.id])) {
                Kt = !1;
                break;
              }
            }
            Ht && Kt && (Z[tt.id] = !0, K = !0);
          }
        }
        return Z;
      }
      function Gt(Z, ft) {
        for (const K of w) {
          if (K.type !== "buffer" || ft[K.id]) continue;
          let tt = !1, Ht = !0;
          for (const Kt of F)
            if (Kt.type === "flow" && Kt.target.id === K.id && $e(Kt.source) && (tt = !0, !Z[Kt.source.id])) {
              Ht = !1;
              break;
            }
          tt && Ht && (Z[K.id] = !0);
        }
        return Z;
      }
      function Lt() {
        for (const tt of w) ce[tt.id] = !0;
        const Z = {};
        let ft = null, K = null;
        for (const tt in xe)
          xe[tt] && (ft === null || parseFloat(tt) < ft) && (ft = parseFloat(tt));
        for (const tt in Et)
          Et[tt] && (K === null || parseFloat(tt) > K) && (K = parseFloat(tt));
        if (ft !== null) {
          let tt = {};
          const Ht = Ie(ft);
          for (const Kt in Ht) Z[Kt] = !0;
          for (const Kt in Ht) {
            const oe = Ne(parseInt(Kt), !0);
            for (const we in oe)
              Ht[we] || (tt[we] = !0);
          }
          tt = on(tt, !0), tt = Gt(
            tt,
            Z
          ), tt = wn(
            tt,
            Z
          ), tt = Jn(
            tt,
            Z
          );
          for (const Kt in tt)
            Z[Kt] || (ce[Kt] = !1);
        }
        if (K !== null) {
          let tt = {};
          const Ht = Ie(K), Kt = {};
          for (const oe in Ht) {
            Z[oe] = !0;
            const we = Ne(parseInt(oe), !0);
            for (const Qe in we) Kt[Qe] = !0;
          }
          for (const oe in Ht) {
            const we = Ne(parseInt(oe), !1);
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
          ), tt = Gt(
            tt,
            Z
          ), tt = wn(
            tt,
            Z
          ), tt = Jn(
            tt,
            Z
          );
          for (const oe in tt)
            Z[oe] || (ce[oe] = !1);
        }
        J && J.style("display", (tt) => ce[tt.id] ? null : "none"), Rt && Rt.style(
          "display",
          (tt) => ce[tt.source.id] && ce[tt.target.id] ? null : "none"
        ), vt && (vt.style("display", (tt) => {
          for (const Ht in xe)
            if (xe[Ht] && tt.level > parseFloat(Ht))
              return "none";
          for (const Ht in Et)
            if (Et[Ht] && tt.level < parseFloat(Ht))
              return "none";
          return null;
        }), vt.selectAll("line.level-upstream-vertical").style(
          "display",
          (tt) => tt.show_upstream && !xe[tt.level] ? null : "none"
        ), vt.selectAll("line.level-downstream-vertical").style(
          "display",
          (tt) => tt.show_downstream && !Et[tt.level] ? null : "none"
        )), Yt();
      }
      function ae(Z, ft) {
        const K = ft === "upstream" ? xe : Et;
        if (K[Z]) delete K[Z];
        else {
          for (const tt in K) K[tt] && delete K[tt];
          K[Z] = !0;
        }
        Lt();
      }
      function Xe(Z, ft) {
        N.event.stopPropagation(), ae(Z.level, ft);
      }
      function mn(Z) {
        if (Z.parent >= 0 && Z.suboperindex >= 0) {
          const ft = w[Z.parent], K = ft && ft.halfW ? 2 * ft.halfW : 105, tt = ft && ft.numsuboperations > 0 ? ft.numsuboperations : 1, Ht = 8, Kt = 4, oe = (K - 2 * Ht) / tt;
          Z._subopW = oe - 2 * Kt;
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
                K.x = w[K.parent].x, K.y = w[K.parent].y + (K.suboperindex + w[K.parent].numsuboperations + 1) * 30 - 5;
              else {
                const tt = w[K.parent], Ht = tt && tt.halfW ? 2 * tt.halfW : 105, Kt = Ht / 2, oe = 8;
                K.y = w[K.parent].y, K.x = w[K.parent].x - Kt + oe + (K.suboperindex - 0.5) * (Ht - 2 * oe) / w[K.parent].numsuboperations;
              }
            else
              K.x = X * (0.5 + Q - K.level), K.type !== "buffer" && (K.y += (1e3 - K.y) * ft);
          else K.parent < 0 && (K.type !== "resource" && (K.x = X * (0.5 + Q - K.level)), K.y += (1e3 - K.y) * ft);
          return mn(K);
        }), et();
      }
      function et() {
        Rt && Rt.attr("d", function(Z) {
          const ft = Z.source, K = Z.target, tt = (ft.x + K.x) / 2;
          return `M${ft.x},${ft.y} C${tt},${ft.y} ${tt},${K.y} ${K.x},${K.y}`;
        });
      }
      function Yt() {
        if (!vt) return;
        let Z = 1 / 0;
        for (const K of w) {
          let tt = K.y;
          K.type === "resource" ? tt = K.y - (K.halfH || 14) : (K.type === "routing" || K.type === "alternate" || K.type === "split") && K.numsuboperations && (tt = K.type === "routing" ? K.y - 40 : K.y - 13), tt < Z && (Z = tt);
        }
        isFinite(Z) || (Z = 60);
        const ft = Z - 40;
        vt.attr(
          "transform",
          (K) => "translate(" + K.x + " " + ft + ")"
        );
      }
      function Ot(Z) {
        const ft = N, K = Re();
        if (!ft || !K) return;
        w = [], F = [], B = {}, R = {}, V = {}, O = {}, D = 0, Q = 0;
        for (const Nt in xe) delete xe[Nt];
        for (const Nt in Et) delete Et[Nt];
        const tt = Z && Z.rows || [];
        let Ht = -1;
        const Kt = {};
        for (const Nt of tt) {
          const Te = Nt.operation || Nt.item || Nt.id;
          if (!Te || Te in B && Nt.type !== "purchase") continue;
          const Ke = parseInt(Nt.realdepth) || 0;
          O[Ke] = !0, Ke < D && (D = Ke), Ke > Q && (Q = Ke);
          let sr = -1;
          Nt.parentoper != null && Nt.parentoper in B && (sr = B[Nt.parentoper]);
          let Dn = "operation";
          (Nt.alternate === "true" || Nt.alternate === !0) && (Dn = "operation_alternate"), ["alternate", "routing", "split"].includes(Nt.type) ? Dn = Nt.type : Nt.type === "purchase" ? Dn = "itemsupplier" : Nt.type === "distribution" && (Dn = Nt.alternate === "true" ? "itemdistribution_alternate" : "itemdistribution");
          const Pn = Nt.numsuboperations != null ? Math.abs(parseInt(Nt.numsuboperations)) : 0;
          let an = -1;
          if (Dn === "itemsupplier" && Array.isArray(Nt.buffers)) {
            const Ue = Nt.buffers.map((Fe) => Fe[0]).sort().join("|");
            Ue && Ue in Kt && (an = Kt[Ue]);
          }
          if (an < 0)
            Ht += 1, an = w.push({
              id: Ht,
              level: Ke,
              name: Te,
              operationNames: [Te],
              item: Nt.item || Te,
              tooltip: Nt.type === "purchase" ? [
                Te.replace(" from ", ` from:
`) + " (" + (Nt.priority || 1) + ")"
              ] : [Te],
              weight: 1,
              type: Dn,
              parent: sr,
              suboperindex: Nt.suboperation != null ? parseInt(Nt.suboperation) : 0,
              numsuboperations: Pn,
              halfW: 52,
              halfH: 13,
              y: 1e3 + Ht,
              charge: sr > -1 ? 0 : -200
            }) - 1;
          else if (Dn === "itemsupplier") {
            const Ue = Te.split(" from "), Fe = (Ue.length > 1 ? Ue[1] : Te) + " (" + (Nt.priority || 1) + ")", Wn = w[an];
            Wn.tooltip.indexOf(Fe) < 0 && Wn.tooltip.push(Fe), Wn.operationNames.indexOf(Te) < 0 && Wn.operationNames.push(Te);
          }
          if (B[Te] = w[an].id, Array.isArray(Nt.blockedby))
            for (const Ue of Nt.blockedby)
              Ue && Ue[0] in B && F.push({
                source: w[B[Ue[0]]],
                target: w[an],
                type: "depends"
              });
          if (Array.isArray(Nt.blocking))
            for (const Ue of Nt.blocking)
              Ue && Ue[0] in B && F.push({
                source: w[an],
                target: w[B[Ue[0]]],
                type: "depends"
              });
          if (Array.isArray(Nt.resources))
            for (const Ue of Nt.resources) {
              const Fe = Ue && Ue[0];
              Fe && (Fe in R || (Ht += 1, R[Fe] = w.push({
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
              }) - 1), F.push({
                source: w[an],
                target: w[R[Fe]],
                type: "load"
              }));
            }
          if (Array.isArray(Nt.buffers))
            for (const Ue of Nt.buffers) {
              const Fe = Ue && Ue[0];
              if (!Fe) continue;
              const Wn = Ue[1] > 0, Wo = Ue[2] === "infinite", fr = Wn ? Ke - 0.5 : Ke + 0.5;
              if (fr < D && (D = fr), fr > Q && (Q = fr), Fe in V) {
                const vo = w[V[Fe]];
                vo.level < fr && (vo.level = fr), Wo && (vo.infinite = !0), Wn ? F.push({
                  source: w[an],
                  target: w[V[Fe]],
                  type: "flow"
                }) : F.push({
                  source: w[V[Fe]],
                  target: w[an],
                  type: "flow"
                });
              } else
                Ht += 1, V[Fe] = w.push({
                  id: Ht,
                  level: fr,
                  name: Fe,
                  weight: 1,
                  type: "buffer",
                  infinite: Wo,
                  parent: -1,
                  suboperindex: 0,
                  numsuboperations: 0,
                  halfW: 30,
                  halfH: 10,
                  y: 1050,
                  charge: -200
                }) - 1, Wn ? F.push({
                  source: w[an],
                  target: w[V[Fe]],
                  type: "flow"
                }) : F.push({
                  source: w[V[Fe]],
                  target: w[an],
                  type: "flow"
                });
            }
        }
        if (!w.length) return;
        let oe = !0, we = 50;
        for (; oe && we-- > 0; ) {
          oe = !1;
          for (const Nt of F) {
            if (Nt.type !== "flow" && Nt.type !== "depends") continue;
            const Te = Nt.source, Ke = Nt.target;
            if (Nt.type === "depends" && Te.parent >= 0 && Te.parent === Ke.parent)
              continue;
            let sr = Te.level;
            Te.parent >= 0 && w[Te.parent] && (sr = Math.max(sr, w[Te.parent].level));
            let Dn = Ke.level;
            if (Ke.parent >= 0 && w[Ke.parent] && (Dn = Math.max(Dn, w[Ke.parent].level)), sr > Dn) continue;
            const Pn = Te.type === "buffer" || Ke.type === "buffer" ? 0.5 : 1, an = Dn + Pn;
            let Ue = Te;
            Te.parent >= 0 && w[Te.parent] && (Ue = w[Te.parent]), Ue.level < an && (Ue.level = an, an > Q && (Q = an), oe = !0);
          }
        }
        const Qe = {};
        for (const Nt of w) Qe[Nt.level] = !0;
        const cn = Object.keys(Qe).map(parseFloat).sort((Nt, Te) => Nt - Te), Cn = {};
        for (let Nt = 0; Nt < cn.length; Nt++)
          Cn[cn[Nt]] = Nt * 0.5;
        for (const Nt of w) Nt.level = Cn[Nt.level];
        const je = {};
        for (const Nt in O) {
          const Te = parseFloat(Nt);
          Cn[Te] !== void 0 && (je[Cn[Te]] = !0);
        }
        O = je, D = cn.length > 0 ? 0 : D, Q = cn.length > 0 ? (cn.length - 1) * 0.5 : Q, K.innerHTML = "", fe();
        const dn = Ce(), On = dn ? dn.width : K.clientWidth || 800, Yr = 2e3;
        X = On / (Q - D + 1), X < 500 && (X = 500);
        for (const Nt of w) Nt.x = X * (0.5 + Q - Nt.level);
        At = ft.layout.force().charge((Nt) => Nt.charge || -200).linkDistance(70).size([On, Yr]).nodes(w).links(F).start(), ct = ft.select(K).append("svg").attr("width", On).attr("height", Yr).attr("preserveAspectRatio", "xMinYMin meet"), gt = ct.append("g");
        const Gr = ct.append("defs"), Kr = (Nt, Te) => {
          Gr.append("marker").attr("id", Nt).attr("viewBox", "0 -5 10 10").attr("refX", 10).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", Te);
        };
        Kr("path-arrow", "#475569"), Kr("path-arrow-load", "#94a3b8"), Rt = gt.selectAll("path.graphlink").data(F).enter().append("path").attr("class", (Nt) => "graphlink " + Nt.type).attr("fill", "none").attr(
          "stroke",
          (Nt) => Nt.type === "load" ? "var(--frepple-color-load, #94a3b8)" : "var(--frepple-color-flow, #475569)"
        ).attr("stroke-width", (Nt) => Nt.type === "load" ? 1.2 : 1.5).attr("stroke-dasharray", (Nt) => Nt.type === "load" ? "5,4" : null).attr(
          "marker-end",
          (Nt) => Nt.type === "load" ? "url(#path-arrow-load)" : "url(#path-arrow)"
        ), J = gt.selectAll("g.path-node").data(w).enter().append("g").attr("class", "path-node").style("cursor", "pointer").on("click", function(Nt) {
          ft.event && ft.event.defaultPrevented || (window.location.href = `${E}/detail/input/${be(Nt)}/${window.admin_escape(Nt.name)}/`);
        }).on("mouseover", function(Nt) {
          te(Nt);
        }).on("mousemove", function() {
          Qt();
        }).on("mouseout", function() {
          const Nt = N.event;
          Nt && Nt.relatedTarget && this.contains(Nt.relatedTarget) || Bt();
        }).call(At.drag), J.filter((Nt) => Nt.type === "resource").append("ellipse").attr("class", "bg-ellipse resource").attr("rx", 34).attr("ry", 14).style("fill", (Nt) => Le(Nt.type)), J.filter((Nt) => Nt.type === "buffer").append("rect").attr("class", "bg-rect").attr("x", -30).attr("y", -10).attr("width", 60).attr("height", 20).attr("rx", 3).style("fill", (Nt) => Le(Nt.type)), J.filter((Nt) => Nt.type !== "resource" && Nt.type !== "buffer").append("rect").attr("class", "bg-rect").attr("x", -52).attr("y", -13).attr("width", 104).attr("height", 26).attr("rx", 13).style("fill", (Nt) => Le(Nt.type)), J.append("text").attr("class", "id").attr("text-anchor", "middle").attr("dy", ".35em").style("fill", "#fff").style("font-size", "11px").text(
          (Nt) => Nt.name && Nt.name.length > 16 ? Nt.name.slice(0, 15) + "…" : Nt.name
        ), At.on("tick", Ge), de(), Ut = ft.behavior.zoom().scaleExtent([0.2, 4]).on("zoom", () => {
          ne = {
            translate: [ft.event.translate[0], ft.event.translate[1]],
            scale: ft.event.scale
          };
          const Nt = "translate(" + ne.translate + ") scale(" + ne.scale + ")";
          gt.attr("transform", Nt), ee && ee.attr("transform", Nt);
        }), ct.call(Ut).on("dblclick.zoom", null), Lt(), ie(), ke(), bt();
      }
      function de(Z) {
        const ft = [];
        for (const tt in O) ft.push(parseFloat(tt));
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
        ee = ct.append("svg:g"), vt = ee.selectAll("g.level-control").data(K).enter().append("svg:g").attr("class", "level-control").attr("transform", (tt) => "translate(" + tt.x + " " + tt.y + ")"), vt.append("svg:circle").attr("class", "collapse-control level-upstream").attr("cx", -12).attr("cy", 0).attr("r", 9).style("display", (tt) => tt.show_upstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (tt) => Xe(tt, "upstream")).append("svg:title").text(C("Collapse/expand upstream")), vt.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-upstream-horizontal"
        ).attr("x1", -16).attr("y1", 0).attr("x2", -8).attr("y2", 0).style("display", (tt) => tt.show_upstream ? null : "none").on("click", (tt) => Xe(tt, "upstream")), vt.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-upstream-vertical"
        ).attr("x1", -12).attr("y1", -4).attr("x2", -12).attr("y2", 4).style("display", (tt) => tt.show_upstream ? null : "none").on("click", (tt) => Xe(tt, "upstream")), vt.append("svg:circle").attr("class", "collapse-control level-downstream").attr("cx", 12).attr("cy", 0).attr("r", 9).style("display", (tt) => tt.show_downstream ? null : "none").style("fill", "#f1f5f9").style("stroke", "#94a3b8").style("stroke-width", "1.5").on("click", (tt) => Xe(tt, "downstream")).append("svg:title").text(C("Collapse/expand downstream")), vt.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-downstream-horizontal"
        ).attr("x1", 8).attr("y1", 0).attr("x2", 16).attr("y2", 0).style("display", (tt) => tt.show_downstream ? null : "none").on("click", (tt) => Xe(tt, "downstream")), vt.append("svg:line").attr(
          "class",
          "collapse-control collapse-control-icon level-downstream-vertical"
        ).attr("x1", 12).attr("y1", -4).attr("x2", 12).attr("y2", 4).style("display", (tt) => tt.show_downstream ? null : "none").on("click", (tt) => Xe(tt, "downstream")), Yt();
      }
      return {
        id: "path",
        globals: { reslistfmt: le },
        mount(Z, ft) {
          if (Z && (qt = Z), ft)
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
          if (ue(), De(), yt && (clearTimeout(yt), yt = null), Mt = null, Bt(), W(), At && At.stop(), ct)
            try {
              ct.remove();
            } catch {
            }
          try {
            DD(Z || qt);
          } catch {
          }
          J = null, Rt = null, vt = null, ee = null, ct = null, gt = null, ne = { translate: [0, 0], scale: 1 }, (!Z || Z === qt) && (qt = null);
        }
      };
    }
    Yl(A0, n);
    const { meta: i, loading: s, error: d, isNotFound: h, reload: m, origin: b, search: v } = Gl(["path"]);
    return (E, C) => (T(), A("div", null, [
      x(s) ? (T(), A("div", MD, [...C[1] || (C[1] = [
        y("div", {
          class: "spinner-border",
          role: "status",
          "aria-hidden": "true"
        }, null, -1)
      ])])) : x(h) ? (T(), zn(x(Kl), { key: 1 })) : x(d) ? (T(), A("div", RD, [
        Wt(j(x(ve)("Failed to load this report.")) + " ", 1),
        y("a", {
          href: "",
          class: "text-decoration-underline ms-2",
          onClick: C[0] || (C[0] = Ee((...N) => x(m) && x(m)(...N), ["prevent"]))
        }, j(x(ve)("Retry")), 1)
      ])) : x(i) ? (T(), zn(OD, {
        key: 3,
        meta: x(i),
        origin: x(b),
        search: x(v)
      }, null, 8, ["meta", "origin", "search"])) : ut("", !0)
    ]));
  }
};
function LD(e) {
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
  let b = "";
  const v = d * i;
  return v <= 0 ? b = '<div class="invStatus" style="background-color: #008000">' : v > 7 ? b = '<div class="invStatus" style="background-color: #f00">' : b = '<div class="invStatus" style="background-color: rgb(255,' + Math.round((1 - v / 7) * 255) + ',0)">', b + (d * i).toString() + " " + n + "</div>";
}
function AD(e, n, i) {
  const s = parseFloat(i.plannedquantity);
  return (isNaN(s) || parseFloat(i.quantity) - s > 0) && i.status !== "closed" && i.status !== "canceled" ? '<div class="invStatus" style="background-color: #f00">' + window.grid.formatNumber(e) + "</div>" : window.grid.formatNumber(e);
}
function ND(e, n, i) {
  const s = parseFloat(i.delay);
  return isNaN(s) || i.status === "closed" || i.status === "canceled" ? "" : s <= 0 ? 'style="background-color: #008000"' : s > 7 ? 'style="background-color: #f00"' : 'style="background-color: rgb(255,' + Math.round((1 - s / 7) * 255) + ',0)"';
}
function PD() {
  return { globals: { delayfmt: LD, plannedquantitycellattr: AD } };
}
function $D() {
  return { globals: { enddatecellattr: ND } };
}
const ID = {
  __name: "DemandListView",
  setup(e) {
    return Yl(Vp, PD), (n, i) => (T(), zn(x(Xl), null, {
      save_undo_buttons: ln((s) => [
        Ln(n.$slots, "save_undo_buttons", rr(or(s)))
      ]),
      toolicons: ln((s) => [
        Ln(n.$slots, "toolicons", rr(or(s)))
      ]),
      "toolicons-extra": ln((s) => [
        Ln(n.$slots, "toolicons-extra", rr(or(s)))
      ]),
      after_table: ln((s) => [
        Ln(n.$slots, "after_table", rr(or(s)))
      ]),
      _: 3
    }));
  }
}, FD = {
  __name: "DeliveryOrderListView",
  setup(e) {
    return Yl(Vp, $D), (n, i) => (T(), zn(x(Xl), null, {
      save_undo_buttons: ln((s) => [
        Ln(n.$slots, "save_undo_buttons", rr(or(s)))
      ]),
      toolicons: ln((s) => [
        Ln(n.$slots, "toolicons", rr(or(s)))
      ]),
      "toolicons-extra": ln((s) => [
        Ln(n.$slots, "toolicons-extra", rr(or(s)))
      ]),
      after_table: ln((s) => [
        Ln(n.$slots, "after_table", rr(or(s)))
      ]),
      _: 3
    }));
  }
}, qD = {
  __name: "InputGridReportView",
  setup(e) {
    return (n, i) => (T(), zn(x(Xl), null, {
      save_undo_buttons: ln((s) => [
        Ln(n.$slots, "save_undo_buttons", rr(or(s)))
      ]),
      toolicons: ln((s) => [
        Ln(n.$slots, "toolicons", rr(or(s)))
      ]),
      "toolicons-extra": ln((s) => [
        Ln(n.$slots, "toolicons-extra", rr(or(s)))
      ]),
      after_table: ln((s) => [
        Ln(n.$slots, "after_table", rr(or(s)))
      ]),
      _: 3
    }));
  }
};
let zo = null, Vl = null;
function Ch(e) {
  const n = e instanceof HTMLElement ? e : document.getElementById("app");
  if (!n) throw new Error('operationplan widget host "#app" not found');
  if (zo && Vl === n) return zo;
  Oh();
  const i = D0(GE);
  return i.use(QE), i.use(R0()), i.directive("tooltip", nS), i.mount(n), zo = i, Vl = n, i;
}
function Oh() {
  if (zo) {
    try {
      zo.unmount();
    } catch {
    }
    zo = null, Vl = null;
  }
}
function zD(e) {
  const n = e && e.detail ? e.detail : {}, i = n.requestId, s = n.target;
  let d = !0, h = "";
  try {
    Ch(s);
  } catch (m) {
    d = !1, h = m && m.message || String(m);
  }
  document.dispatchEvent(
    new CustomEvent(wh, { detail: { requestId: i, ok: d, error: h } })
  );
}
function jD(e) {
  const i = (e && e.detail ? e.detail : {}).requestId;
  let s = !0;
  try {
    Oh();
  } catch {
    s = !1;
  }
  document.dispatchEvent(
    new CustomEvent(kh, { detail: { requestId: i, ok: s } })
  );
}
document.addEventListener(vh, zD);
document.addEventListener(xh, jD);
const zp = () => {
  try {
    Ch();
  } catch {
  }
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", zp) : zp();
const es = (e) => (n, i, s) => ({
  path: n,
  name: i,
  component: e,
  meta: { app: "input", reportKey: s }
}), bn = es(qD), UD = es(ID), El = es(FD), qe = (e, n, i) => ({
  path: e,
  name: n,
  component: tD,
  meta: { app: "input", reportKey: i }
}), Dr = es(TD), BD = [
  // Master data grids.
  bn(
    "/data/input/buffer/",
    "input-buffer-list",
    "freppledb.input.views.inventory.BufferList"
  ),
  bn(
    "/data/input/calendar/",
    "input-calendar-list",
    "freppledb.input.views.manufacturing.CalendarList"
  ),
  bn(
    "/data/input/calendarbucket/",
    "input-calendarbucket-list",
    "freppledb.input.views.manufacturing.CalendarBucketList"
  ),
  bn(
    "/data/input/customer/",
    "input-customer-list",
    "freppledb.input.views.sales.CustomerList"
  ),
  El(
    "/data/input/deliveryorder/",
    "input-deliveryorder-list",
    "freppledb.input.views.sales.DeliveryOrderList"
  ),
  UD(
    "/data/input/demand/",
    "input-demand-list",
    "freppledb.input.views.sales.DemandList"
  ),
  bn(
    "/data/input/item/",
    "input-item-list",
    "freppledb.input.views.sales.ItemList"
  ),
  bn(
    "/data/input/itemdistribution/",
    "input-itemdistribution-list",
    "freppledb.input.views.inventory.ItemDistributionList"
  ),
  bn(
    "/data/input/itemsupplier/",
    "input-itemsupplier-list",
    "freppledb.input.views.purchasing.ItemSupplierList"
  ),
  bn(
    "/data/input/location/",
    "input-location-list",
    "freppledb.input.views.sales.LocationList"
  ),
  bn(
    "/data/input/operation/",
    "input-operation-list",
    "freppledb.input.views.manufacturing.OperationList"
  ),
  bn(
    "/data/input/operationdependency/",
    "input-operationdependency-list",
    "freppledb.input.views.manufacturing.OperationDependencyList"
  ),
  bn(
    "/data/input/operationmaterial/",
    "input-operationmaterial-list",
    "freppledb.input.views.manufacturing.OperationMaterialList"
  ),
  bn(
    "/data/input/operationresource/",
    "input-operationresource-list",
    "freppledb.input.views.manufacturing.OperationResourceList"
  ),
  bn(
    "/data/input/resourceskill/",
    "input-resourceskill-list",
    "freppledb.input.views.capacity.ResourceSkillList"
  ),
  bn(
    "/data/input/setupmatrix/",
    "input-setupmatrix-list",
    "freppledb.input.views.capacity.SetupMatrixList"
  ),
  bn(
    "/data/input/setuprule/",
    "input-setuprule-list",
    "freppledb.input.views.capacity.SetupRuleList"
  ),
  bn(
    "/data/input/skill/",
    "input-skill-list",
    "freppledb.input.views.capacity.SkillList"
  ),
  bn(
    "/data/input/supplier/",
    "input-supplier-list",
    "freppledb.input.views.purchasing.SupplierList"
  ),
  El(
    "/data/input/deliveryorder/item/:name(.+)/",
    "input-deliveryorder-item",
    "freppledb.input.views.sales.DeliveryOrderList"
  ),
  El(
    "/data/input/deliveryorder/consumed/:a([^/]+)/:b([^/]+)/:c([^/]+)/:name(.+)/",
    "input-deliveryorder-consumed",
    "freppledb.input.views.sales.DeliveryOrderList"
  ),
  bn(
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
    component: SD,
    meta: {
      app: "input",
      reportKey: "freppledb.input.views.manufacturing.CalendarDetail"
    }
  },
  // Supply path (upstream) and where-used (downstream) trees.
  // PathReportView imports the D3 path renderer.
  Dr(
    "/supplypath/buffer/:name(.+)/",
    "input-supplypath-buffer",
    "freppledb.input.views.utils.UpstreamBufferPath"
  ),
  Dr(
    "/supplypath/demand/:name(.+)/",
    "input-supplypath-demand",
    "freppledb.input.views.utils.UpstreamDemandPath"
  ),
  Dr(
    "/supplypath/item/:name(.+)/",
    "input-supplypath-item",
    "freppledb.input.views.utils.UpstreamItemPath"
  ),
  Dr(
    "/supplypath/operation/:name(.+)/",
    "input-supplypath-operation",
    "freppledb.input.views.utils.UpstreamOperationPath"
  ),
  Dr(
    "/supplypath/resource/:name(.+)/",
    "input-supplypath-resource",
    "freppledb.input.views.utils.UpstreamResourcePath"
  ),
  Dr(
    "/whereused/buffer/:name(.+)/",
    "input-whereused-buffer",
    "freppledb.input.views.utils.DownstreamBufferPath"
  ),
  Dr(
    "/whereused/item/:name(.+)/",
    "input-whereused-item",
    "freppledb.input.views.utils.DownstreamItemPath"
  ),
  Dr(
    "/whereused/operation/:name(.+)/",
    "input-whereused-operation",
    "freppledb.input.views.utils.DownstreamOperationPath"
  ),
  Dr(
    "/whereused/resource/:name(.+)/",
    "input-whereused-resource",
    "freppledb.input.views.utils.DownstreamResourcePath"
  )
], HD = "input", VD = 100, gM = { app: HD, order: VD, routes: BD };
export {
  HD as app,
  gM as default,
  Ch as mountWidget,
  VD as order,
  BD as routes,
  Oh as unmountWidget
};
